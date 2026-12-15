// Prototype JETABLE du lot 0 (US-PARTAGE-06) — SIMULATION locale, données synthétiques.
// Ce n'est PAS le moteur de règles Firebase : la logique des règles proposées est transposée en JavaScript pour
// vérifier le protocole (idempotence, plafond, expiration, concurrence) et compter les opérations facturables.
// Lancer : node relay-sim.mjs
import { createHash, randomBytes } from 'node:crypto';
const ALPHA = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const rnd = n => [...randomBytes(n)].map(b => ALPHA[b % 32]).join('');
const DAY = 86400000, CAP = 19, OPEN_DAYS = 8, READ_DAYS = 30;
const sha = s => createHash('sha256').update(s).digest('hex');

class Relay {
  constructor() { this.docs = new Map(); this.ops = { read: 0, write: 0, denied: 0, calls: 0 }; this.now = Date.UTC(2026, 11, 15, 12); }
  static id(now) { return String(Math.floor(now / DAY)).padStart(5, '0') + '-' + rnd(26); }
  #ok(id) { return /^[0-9]{5}-[A-HJ-NP-Z2-9]{26}$/.test(id); }
  #start(id) { return Number(id.split('-')[0]) * DAY; }
  // « patch » : upsert d'une seule entrée r[k] ; renvoie le document entier (comme l'API REST), ou un refus.
  patch(uid, id, key, entry) {
    this.ops.calls++;
    const deny = why => { this.ops.denied++; return { ok: false, why }; };
    if (!uid) return deny('auth');
    if (!this.#ok(id)) return deny('id');
    const s = this.#start(id);
    if (this.now < s - DAY || this.now >= s + OPEN_DAYS * DAY) return deny('closed');
    if (key !== 'k' + sha(uid + ':' + id)) return deny('key');
    const ks = Object.keys(entry);
    if (!ks.every(k => k === 'c' || k === 'n') || !/^[A-HJ-NP-Z2-9]{14}$/.test(entry.c ?? '')) return deny('shape');
    if ('n' in entry && (typeof entry.n !== 'string' || [...entry.n].length > 12)) return deny('shape');
    const cur = this.docs.get(id) ?? { r: {} };
    if (key in cur.r) return deny('exists'); // un premier envoi par identité, jamais d'écrasement
    if (Object.keys(cur.r).length >= CAP) return deny('full');
    this.docs.set(id, { r: { ...cur.r, [key]: entry } });
    this.ops.write++;
    return { ok: true, doc: this.docs.get(id) };
  }
  get(uid, id) {
    this.ops.calls++;
    if (!uid || !this.#ok(id) || this.now >= this.#start(id) + READ_DAYS * DAY) { this.ops.denied++; return { ok: false }; }
    this.ops.read++; // un document absent compte aussi pour une lecture
    return { ok: true, doc: this.docs.get(id) ?? null };
  }
}
// Client : file locale idempotente d'un seul défi (état : pending → sent | conflict | full | closed)
function submit(relay, me, id, nr, { loseAck = false } = {}) {
  const key = 'k' + sha(me.uid + ':' + id), entry = { c: nr, n: me.name };
  let r = relay.patch(me.uid, id, key, entry);
  if (r.ok && !loseAck) return { state: 'sent', doc: r.doc };
  if (r.ok && loseAck) r = relay.patch(me.uid, id, key, entry); // réessai après accusé perdu → refus « exists »
  const g = relay.get(me.uid, id); // tout refus est classé par UNE lecture, jamais par une boucle
  if (!g.ok) return { state: 'closed' };
  const mine = g.doc?.r[key];
  if (mine) return { state: mine.c === nr ? 'sent' : 'conflict', doc: g.doc };
  if (r.why === 'full' || Object.keys(g.doc?.r ?? {}).length >= CAP) return { state: 'full', doc: g.doc };
  return { state: r.why === 'closed' ? 'closed' : 'pending', doc: g.doc };
}
const player = i => ({ uid: 'u' + rnd(27), name: 'Ami' + i });
const nr = () => rnd(14);
const out = [];
const check = (name, cond, extra = '') => { out.push(`${cond ? 'OK  ' : 'ÉCHEC'} ${name}${extra ? ' — ' + extra : ''}`); if (!cond) process.exitCode = 1; };

// 1. Défis nominaux de 2, 5, 10, 20 joueurs (lanceur compris : son résultat est dans le NC, 0 écriture)
for (const n of [2, 5, 10, 20]) {
  const R = new Relay(), id = Relay.id(R.now);
  let last;
  for (let i = 1; i < n; i++) last = submit(R, player(i), id, nr());
  const launcher = player(0); R.get(launcher.uid, id); R.get(launcher.uid, id); // deux consultations du lanceur
  check(`nominal ${n} joueurs`, Object.keys(last.doc.r).length === n - 1 && R.ops.write === n - 1 && R.ops.read === 2,
    `écritures ${R.ops.write}, lectures ${R.ops.read}, appels ${R.ops.calls}, refus ${R.ops.denied}`);
}
// 2. 21e joueur (20e réponse) refusé, résultat local intact, une lecture de classement
{ const R = new Relay(), id = Relay.id(R.now); for (let i = 1; i <= CAP; i++) submit(R, player(i), id, nr());
  const s = submit(R, player(99), id, nr()); check('plafond : réponse de trop', s.state === 'full' && Object.keys(s.doc.r).length === CAP); }
// 3. Accusé perdu puis réessai : une seule entrée, état « sent »
{ const R = new Relay(), id = Relay.id(R.now), p = player(1), s = submit(R, p, id, nr(), { loseAck: true });
  check('accusé perdu, réessai idempotent', s.state === 'sent' && Object.keys(R.docs.get(id).r).length === 1, `écritures ${R.ops.write}, lectures ${R.ops.read}`); }
// 4. Même identité, résultat différent : conflit, rien d'écrasé
{ const R = new Relay(), id = Relay.id(R.now), p = player(1), a = nr(); submit(R, p, id, a); const s = submit(R, p, id, nr());
  check('résultat divergent : conflit sans écrasement', s.state === 'conflict' && Object.values(R.docs.get(id).r)[0].c === a); }
// 5. Clé d'un autre, champ en trop, code mal formé, sans authentification
{ const R = new Relay(), id = Relay.id(R.now), a = player(1), b = player(2);
  check('clé d’un autre refusée', !R.patch(a.uid, id, 'k' + sha(b.uid + ':' + id), { c: nr() }).ok);
  check('champ en trop refusé', !R.patch(a.uid, id, 'k' + sha(a.uid + ':' + id), { c: nr(), x: 1 }).ok);
  check('code mal formé refusé', !R.patch(a.uid, id, 'k' + sha(a.uid + ':' + id), { c: '<b>x</b>' }).ok);
  check('prénom de 13 signes refusé', !R.patch(a.uid, id, 'k' + sha(a.uid + ':' + id), { c: nr(), n: 'x'.repeat(13) }).ok);
  check('sans authentification refusé', !R.patch(null, id, 'k', { c: nr() }).ok && !R.get(null, id).ok);
  check('identifiant deviné (graine NC) refusé', !R.get(a.uid, 'FABCDEF').ok); }
// 6. Fenêtres : écriture fermée à J+8, lecture jusqu'à J+30, identifiant antidaté ou postdaté
{ const R = new Relay(), id = Relay.id(R.now), p = player(1); submit(R, p, id, nr());
  R.now += 8 * DAY; check('J+8 : écriture fermée, résultat local gardé', submit(R, player(2), id, nr()).state === 'closed' && Object.keys(R.docs.get(id).r).length === 1);
  check('J+8 : lecture encore ouverte (participant tardif)', R.get(p.uid, id).ok);
  R.now += 22 * DAY; check('J+30 : lecture fermée', !R.get(p.uid, id).ok);
  const R2 = new Relay(); check('identifiant postdaté de 3 jours refusé', !R2.patch(p.uid, Relay.id(R2.now + 3 * DAY), 'k' + sha(p.uid), { c: nr() }).ok); }
// 7. Concurrence sur la dernière place : 5 écritures « simultanées » pour 1 place (Firestore sérialise par document)
{ const R = new Relay(), id = Relay.id(R.now); for (let i = 1; i < CAP; i++) submit(R, player(i), id, nr());
  const res = [1, 2, 3, 4, 5].map(i => submit(R, player(100 + i), id, nr()).state);
  check('dernière place : 1 accepté, 4 « full »', res.filter(x => x === 'sent').length === 1 && res.filter(x => x === 'full').length === 4); }
// 8. Tailles (octets JSON de l'API REST Firestore, hors en-têtes HTTP et TLS)
const fsDoc = (n, id) => ({ name: `projects/p/databases/(default)/documents/relay/${id}`, fields: { r: { mapValue: { fields:
  Object.fromEntries(Array.from({ length: n }, (_, i) => ['k' + sha('u' + i), { mapValue: { fields: { c: { stringValue: nr() }, n: { stringValue: 'Prénom' + i } } } }])) } } },
  createTime: '2026-12-15T12:00:00.000000Z', updateTime: '2026-12-15T12:00:00.000000Z' });
const id0 = Relay.id(Date.now());
const sizes = [1, 4, 9, 19].map(n => `${n} résultat(s) : ${Buffer.byteLength(JSON.stringify(fsDoc(n, id0)))} o`);
const rt = n => Buffer.byteLength(JSON.stringify(Object.fromEntries(Array.from({ length: n }, (_, i) => ['k' + sha('u' + i).slice(0, 20), { c: nr(), n: 'Prénom' + i }]))));
console.log(out.join('\n'));
console.log('\nRéponse REST Firestore (document entier) — ' + sizes.join(' ; '));
console.log('Corps d’une écriture REST Firestore (1 entrée) : ' + Buffer.byteLength(JSON.stringify({ fields: fsDoc(1, id0).fields })) + ' o');
console.log('Équivalent Realtime Database (JSON brut) — ' + [1, 4, 9, 19].map(n => `${n} : ${rt(n)} o`).join(' ; '));
console.log('Identifiant du relais : ' + id0 + ` (${id0.length} signes, 130 bits aléatoires)`);
