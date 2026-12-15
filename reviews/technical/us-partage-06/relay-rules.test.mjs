// US-PARTAGE-06 — règles du relais « Défie un ami », exécutées dans l'ÉMULATEUR Firestore (npm run test:relay).
// Les appels passent par l'API REST, comme le pont Kotlin (PATCH avec updateMask, jeton d'identité) : ce sont les
// requêtes exactes du jeu. Données synthétiques ; aucun service réel.
import assert from 'node:assert/strict';
import { createHash, randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { after, before, test } from 'node:test';
import { initializeTestEnvironment } from '@firebase/rules-unit-testing';

const PROJECT = 'demo-numchase-relay';
const HOST = process.env.FIRESTORE_EMULATOR_HOST || '127.0.0.1:8086';
const DOCS = `http://${HOST}/v1/projects/${PROJECT}/databases/(default)/documents`;
const COMPACT = 'prettyPrint=false'; // réponse sans mise en page, comme le pont Kotlin
const ALPHA = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const rnd = n => [...randomBytes(n)].map(b => ALPHA[b % 32]).join('');
const DAY = 86400000;
const today = () => Math.floor(Date.now() / DAY);
const newId = (day = today()) => String(day).padStart(5, '0') + '-' + rnd(26);
const key = (uid, id) => 'k' + createHash('sha256').update(uid + ':' + id).digest('hex').slice(0, 24);
const nr = () => rnd(14);
const b64 = o => Buffer.from(JSON.stringify(o)).toString('base64url');
/** Jeton d'identité non signé, accepté par l'émulateur seulement (jamais par Firebase). */
const token = uid =>
  `${b64({ alg: 'none', typ: 'JWT' })}.${b64({ sub: uid, user_id: uid, aud: PROJECT, iss: `https://securetoken.google.com/${PROJECT}`, iat: 1, exp: 4102444800, firebase: { sign_in_provider: 'anonymous' } })}.`;
const entry = (c, n) => ({ stringValue: n === undefined ? c : c + ' ' + n });
const stats = { bytes: 0, calls: 0, max: 0 };
async function call(method, path, uid, body) {
  const r = await fetch(DOCS + path + (path.includes('?') ? '&' : '?') + COMPACT, {
    method,
    headers: { ...(uid ? { Authorization: 'Bearer ' + token(uid) } : {}), 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined
  });
  const text = await r.text();
  stats.calls++;
  stats.bytes += text.length;
  stats.max = Math.max(stats.max, text.length);
  let json = null;
  try {
    json = JSON.parse(text);
  } catch {
    /* corps vide */
  }
  return { status: r.status, json, size: text.length };
}
/** L'écriture du jeu : ajoute MON entrée, et rien d'autre (updateMask sur ma seule clé). */
const put = (uid, id, c = nr(), n) =>
  call('PATCH', `/relay/${id}?updateMask.fieldPaths=r.${key(uid, id)}`, uid, {
    fields: { r: { mapValue: { fields: { [key(uid, id)]: entry(c, n) } } } }
  });
const get = (uid, id) => call('GET', `/relay/${id}`, uid);
const keys = r => Object.keys(r.json?.fields?.r?.mapValue?.fields || {});
const snapshot = async (uid, id) => JSON.stringify((await get(uid, id)).json?.fields);

let env;
before(async () => {
  env = await initializeTestEnvironment({
    projectId: PROJECT,
    firestore: { rules: readFileSync(new URL('../relay/firestore.rules', import.meta.url), 'utf8') }
  });
});
after(async () => {
  console.log(`# trafic : ${stats.calls} appels, ${stats.bytes} octets de réponses, plus grosse réponse ${stats.max} octets`);
  await env?.cleanup();
});

test('la première réponse crée la boîte ; les suivantes ajoutent chacune leur entrée ; la réponse rend tout le document', async () => {
  const id = newId();
  const a = await put('alice', id, nr(), 'Alice');
  assert.equal(a.status, 200);
  assert.deepEqual(keys(a), [key('alice', id)]);
  const b = await put('bob', id, nr());
  assert.equal(b.status, 200);
  assert.deepEqual(keys(b).sort(), [key('alice', id), key('bob', id)].sort());
  const g = await get('carol', id); // tout détenteur de l'invitation lit le classement, même sans avoir joué
  assert.equal(g.status, 200);
  assert.equal(keys(g).length, 2);
  assert.deepEqual(Object.keys(g.json.fields), ['r']);
});

test('une boîte qui n’existe pas encore se lit (404 : classement vide)', async () => {
  assert.equal((await get('alice', newId())).status, 404);
});

test('sans identité : ni lecture ni écriture', async () => {
  const id = newId();
  await put('alice', id);
  assert.equal((await get(null, id)).status, 403);
  const r = await call('PATCH', `/relay/${id}?updateMask.fieldPaths=r.kxx`, null, { fields: { r: { mapValue: { fields: { kxx: entry(nr()) } } } } });
  assert.equal(r.status, 403);
});

test('PILOTE : un participant déjà inscrit ne peut ni modifier ni supprimer le résultat d’un autre, ni le sien', async () => {
  const id = newId(),
    ka = key('alice', id),
    kb = key('bob', id);
  await put('alice', id, nr(), 'Alice');
  await put('bob', id, nr(), 'Bob');
  const avant = await snapshot('alice', id);
  const tries = {
    'modifier l’entrée d’un autre': ['PATCH', `?updateMask.fieldPaths=r.${ka}`, { fields: { r: { mapValue: { fields: { [ka]: entry(nr(), 'Pirate') } } } } }],
    'supprimer l’entrée d’un autre': ['PATCH', `?updateMask.fieldPaths=r.${ka}`, { fields: { r: { mapValue: { fields: {} } } } }],
    'modifier sa propre entrée': ['PATCH', `?updateMask.fieldPaths=r.${kb}`, { fields: { r: { mapValue: { fields: { [kb]: entry(nr(), 'Bob') } } } } }],
    'supprimer sa propre entrée': ['PATCH', `?updateMask.fieldPaths=r.${kb}`, { fields: { r: { mapValue: { fields: {} } } } }],
    'remplacer toute la map': ['PATCH', `?updateMask.fieldPaths=r`, { fields: { r: { mapValue: { fields: { [kb]: entry(nr()) } } } } }],
    'remplacer tout le document': ['PATCH', ``, { fields: { r: { mapValue: { fields: { [kb]: entry(nr()) } } } } }],
    'vider le document': ['PATCH', ``, { fields: {} }],
    'supprimer le document': ['DELETE', ``, undefined]
  };
  for (const [what, [method, query, body]] of Object.entries(tries)) {
    const r = await call(method, `/relay/${id}${query}`, 'bob', body);
    assert.equal(r.status, 403, what);
    assert.equal(await snapshot('alice', id), avant, what + ' : boîte intacte');
  }
  // un nouveau venu qui ajoute son entrée ET touche celle d'un autre dans la même écriture
  const kc = key('carol', id);
  for (const [what, fields] of [
    ['ajouter la sienne et modifier celle d’un autre', { [kc]: entry(nr()), [ka]: entry(nr(), 'Pirate') }],
    ['ajouter la sienne et supprimer celle d’un autre', { [kc]: entry(nr()) }]
  ]) {
    const r = await call('PATCH', `/relay/${id}?updateMask.fieldPaths=r.${kc}&updateMask.fieldPaths=r.${ka}`, 'carol', { fields: { r: { mapValue: { fields } } } });
    assert.equal(r.status, 403, what);
    assert.equal(await snapshot('alice', id), avant, what + ' : boîte intacte');
  }
});

test('on n’écrit que sous sa propre clé, une seule entrée, de forme exacte', async () => {
  const id = newId(),
    kd = key('dave', id),
    other = key('quelquun', id);
  await put('alice', id);
  const avant = await snapshot('alice', id);
  const bad = {
    'clé d’un autre': [`r.${other}`, { [other]: entry(nr()) }],
    'clé libre': ['r.kzz', { kzz: entry(nr()) }],
    'deux entrées d’un coup': [`r.${kd}&updateMask.fieldPaths=r.kzz`, { [kd]: entry(nr()), kzz: entry(nr()) }],
    'NR de 13 signes': [`r.${kd}`, { [kd]: entry(rnd(13)) }],
    'NR avec un signe interdit': [`r.${kd}`, { [kd]: entry('<b>AAAAAAAAAAA') }],
    'NR en minuscules': [`r.${kd}`, { [kd]: entry(nr().toLowerCase().replace(/[0-9]/g, 'a')) }],
    'entrée qui n’est pas un texte': [`r.${kd}`, { [kd]: { integerValue: '12345678901234' } }],
    'entrée en map (champs en trop)': [`r.${kd}`, { [kd]: { mapValue: { fields: { c: { stringValue: nr() }, score: { integerValue: '999' } } } } }],
    'prénom sans NR': [`r.${kd}`, { [kd]: { stringValue: 'Dave' } }],
    'prénom de 25 signes': [`r.${kd}`, { [kd]: entry(nr(), 'x'.repeat(25)) }],
    'prénom vide': [`r.${kd}`, { [kd]: entry(nr(), '') }],
    'prénom sur deux lignes': [`r.${kd}`, { [kd]: entry(nr(), 'Da\nve') }],
    'texte après le NR sans espace': [`r.${kd}`, { [kd]: { stringValue: nr() + 'X' } }]
  };
  for (const [what, [mask, fields]] of Object.entries(bad)) {
    const r = await call('PATCH', `/relay/${id}?updateMask.fieldPaths=${mask}`, 'dave', { fields: { r: { mapValue: { fields } } } });
    assert.equal(r.status, 403, what);
  }
  // champ en trop à la racine du document
  const extra = await call('PATCH', `/relay/${id}?updateMask.fieldPaths=r.${kd}&updateMask.fieldPaths=owner`, 'dave', {
    fields: { owner: { stringValue: 'dave' }, r: { mapValue: { fields: { [kd]: entry(nr()) } } } }
  });
  assert.equal(extra.status, 403, 'champ en trop à la racine');
  assert.equal(await snapshot('alice', id), avant);
  // les mêmes refus à la création
  const fresh = newId(),
    kf = key('dave', fresh);
  for (const [what, fields] of [
    ['création avec deux entrées', { [kf]: entry(nr()), kzz: entry(nr()) }],
    ['création sous la clé d’un autre', { [key('x', fresh)]: entry(nr()) }],
    ['création avec un NR mal formé', { [kf]: entry('NR-AAAAA-AAAAA') }]
  ]) {
    const r = await call('PATCH', `/relay/${fresh}`, 'dave', { fields: { r: { mapValue: { fields } } } });
    assert.equal(r.status, 403, what);
  }
  assert.equal((await get('dave', fresh)).status, 404);
  // et les écritures valables passent : prénom de 12 signes, de 12 émojis, sans prénom
  assert.equal((await put('dave', id, nr(), 'Bérénice-Zoé')).status, 200);
  assert.equal((await put('emoji', id, nr(), '🕵️'.repeat(6))).status, 200);
  assert.equal((await put('sans-nom', id)).status, 200);
});

test('doublons : le deuxième envoi d’une même identité est refusé, la boîte garde le premier', async () => {
  const id = newId(),
    c = nr();
  assert.equal((await put('alice', id, c, 'Alice')).status, 200);
  assert.equal((await put('alice', id, c, 'Alice')).status, 403); // réessai après un accusé perdu
  assert.equal((await put('alice', id, nr(), 'Alice')).status, 403); // autre résultat
  const g = await get('alice', id);
  assert.deepEqual(keys(g), [key('alice', id)]);
  assert.equal(g.json.fields.r.mapValue.fields[key('alice', id)].stringValue, c + ' Alice');
});

test('fenêtres : écriture 8 jours calendaires, lecture 30 jours, identifiants hors format', async () => {
  const d = today();
  assert.equal((await put('alice', newId(d + 1))).status, 200, 'lanceur en avance d’un fuseau');
  assert.equal((await put('alice', newId(d + 2))).status, 403, 'identifiant postdaté de 2 jours');
  assert.equal((await put('alice', newId(d - 7))).status, 200, 'J+7 : encore ouvert');
  assert.equal((await put('alice', newId(d - 8))).status, 403, 'J+8 : fermé à l’écriture');
  // une boîte ancienne (écrite hors règles) : lisible jusqu'à J+30, fermée à l'écriture
  const old = newId(d - 29),
    dead = newId(d - 30);
  await env.withSecurityRulesDisabled(async ctx => {
    await ctx.firestore().doc('relay/' + old).set({ r: { [key('x', old)]: nr() } });
    await ctx.firestore().doc('relay/' + dead).set({ r: { [key('x', dead)]: nr() } });
  });
  assert.equal((await get('alice', old)).status, 200, 'J+29 : lisible');
  assert.equal((await put('alice', old)).status, 403, 'J+29 : plus d’écriture');
  assert.equal((await get('alice', dead)).status, 403, 'J+30 : fermé à la lecture');
  for (const bad of ['FABCDEF', 'NC-AAAAA-AAAAA-AAAAA', `${d}-${rnd(25)}`, `${d}-${rnd(27)}`, `${d}-${'0'.repeat(26)}`, `abcde-${rnd(26)}`]) {
    assert.equal((await get('alice', bad)).status, 403, 'lecture ' + bad);
    assert.equal((await call('PATCH', `/relay/${bad}`, 'alice', { fields: { r: { mapValue: { fields: { [key('alice', bad)]: entry(nr()) } } } } })).status, 403, 'écriture ' + bad);
  }
});

test('aucune liste, aucune suppression, reste de la base fermé', async () => {
  const id = newId();
  await put('alice', id);
  assert.equal((await call('GET', '/relay', 'alice')).status, 403, 'liste des défis');
  assert.equal((await call('DELETE', `/relay/${id}`, 'alice')).status, 403, 'suppression');
  const q = await fetch(`${DOCS}:runQuery`, {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + token('alice'), 'Content-Type': 'application/json' },
    body: JSON.stringify({ structuredQuery: { from: [{ collectionId: 'relay' }], limit: 5 } })
  });
  assert.ok(q.status === 403 || JSON.stringify(await q.json()).includes('PERMISSION_DENIED'), 'requête sur la collection');
  for (const p of ['/accounts/x', '/ops/x', '/holders/x', `/relay/${id}/sub/x`, '/autre/x']) {
    assert.equal((await call('GET', p, 'alice')).status, 403, 'lecture ' + p);
    assert.equal((await call('PATCH', p, 'alice', { fields: { a: { stringValue: 'b' } } })).status, 403, 'écriture ' + p);
  }
});

test('100 participants : 99 réponses acceptées une par une, la suivante refusée, classement lu en une fois', async () => {
  const id = newId();
  for (let i = 0; i < 99; i++) assert.equal((await put('p' + i, id, nr(), 'Ami' + i)).status, 200, 'réponse ' + (i + 1));
  const avant = await snapshot('p0', id);
  assert.equal((await put('de-trop', id)).status, 403);
  assert.equal(await snapshot('p0', id), avant);
  const g = await get('lanceur', id);
  assert.equal(keys(g).length, 99);
  console.log(`# classement à 100 participants : réponse REST de ${g.size} octets`);
});

test('écritures simultanées : 150 identités sur une boîte neuve → exactement 99 entrées, aucune perdue ni écrasée', async () => {
  const id = newId(),
    sent = new Map(),
    who = Array.from({ length: 150 }, (_, i) => 's' + i);
  who.forEach(u => sent.set(key(u, id), nr()));
  // comme le client : 409 (écritures concurrentes sur le même document) = à réessayer ; 403 = refus définitif
  let left = who,
    round = 0;
  const final = new Map();
  while (left.length && round++ < 12) {
    const res = await Promise.all(left.map(u => put(u, id, sent.get(key(u, id))).then(r => [u, r.status])));
    const count = res.reduce((m, [, s]) => ((m[s] = (m[s] || 0) + 1), m), {});
    console.log(`# passe ${round} : ${left.length} écritures simultanées → ${JSON.stringify(count)}`);
    for (const [u, st] of res) if (st !== 409) final.set(u, st);
    left = res.filter(([, st]) => st === 409).map(([u]) => u);
  }
  assert.equal(left.length, 0, 'plus aucune écriture en conflit');
  const g = await get('lanceur', id),
    f = g.json.fields.r.mapValue.fields;
  assert.equal(Object.keys(f).length, 99);
  for (const [k, v] of Object.entries(f)) assert.equal(v.stringValue, sent.get(k), 'entrée intacte');
  // chaque identité connaît son sort : présente dans la boîte (200, ou 403 après un 409 déjà appliqué), ou refusée
  const inBox = who.filter(u => key(u, id) in f),
    ok = who.filter(u => final.get(u) === 200);
  assert.equal(inBox.length, 99);
  assert.ok(ok.every(u => key(u, id) in f), 'aucun succès annoncé n’est absent de la boîte');
  console.log(`# ${ok.length} succès annoncés, ${inBox.length - ok.length} entrée(s) présente(s) après une réponse 409 puis 403`);
});

test('écritures simultanées : la même identité 10 fois → une seule entrée ; dernière place disputée par 10', async () => {
  const id = newId();
  const same = await Promise.all(Array.from({ length: 10 }, () => put('alice', id).then(r => r.status)));
  assert.equal(same.filter(s => s === 200).length, 1);
  assert.equal(keys(await get('alice', id)).length, 1);
  for (let i = 0; i < 97; i++) await put('q' + i, id);
  const last = await Promise.all(Array.from({ length: 10 }, (_, i) => put('z' + i, id).then(r => r.status)));
  assert.equal(last.filter(s => s === 200).length, 1, 'une seule dernière place');
  assert.equal(keys(await get('alice', id)).length, 99);
});

// ---------- Audit contradictoire : contournements par les autres appels de l'API, usurpation, bornes ----------
const ROOT = `http://${HOST}/v1/projects/${PROJECT}/databases/(default)/documents`;
const NAME = id => `projects/${PROJECT}/databases/(default)/documents/relay/${id}`;
async function rpc(verb, uid, body) {
  const r = await fetch(`${ROOT}:${verb}`, {
    method: 'POST',
    headers: { ...(uid ? { Authorization: 'Bearer ' + token(uid) } : {}), 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });
  const text = await r.text();
  return { status: r.status, text };
}
const refused = r => r.status === 403 || /PERMISSION_DENIED/.test(r.text);
const mineWrite = (uid, id, c = nr()) => ({
  update: { name: NAME(id), fields: { r: { mapValue: { fields: { [key(uid, id)]: entry(c) } } } } },
  updateMask: { fieldPaths: ['r.' + key(uid, id)] }
});

test('audit : commit et batchWrite ne contournent rien (écritures groupées, transformations, préconditions)', async () => {
  const id = newId(),
    ka = key('alice', id),
    km = key('mallory', id);
  await put('alice', id, nr(), 'Alice');
  await put('bob', id);
  const avant = await snapshot('alice', id);
  const attacks = {
    'ajouter la mienne puis modifier celle d’Alice, même commit': [
      mineWrite('mallory', id),
      { update: { name: NAME(id), fields: { r: { mapValue: { fields: { [ka]: entry(nr(), 'Pirate') } } } } }, updateMask: { fieldPaths: ['r.' + ka] } }
    ],
    'ajouter la mienne puis supprimer celle d’Alice, même commit': [
      mineWrite('mallory', id),
      { update: { name: NAME(id), fields: {} }, updateMask: { fieldPaths: ['r.' + ka] } }
    ],
    'ajouter la mienne puis supprimer la boîte, même commit': [mineWrite('mallory', id), { delete: NAME(id) }],
    'ajouter la mienne avec une transformation sur celle d’Alice': [
      { ...mineWrite('mallory', id), updateTransforms: [{ fieldPath: 'r.' + ka, setToServerValue: 'REQUEST_TIME' }] }
    ],
    'ajouter la mienne avec un champ ajouté par transformation': [
      { ...mineWrite('mallory', id), updateTransforms: [{ fieldPath: 'admin', setToServerValue: 'REQUEST_TIME' }] }
    ],
    'transformer ma propre entrée en horodatage': [
      { ...mineWrite('mallory', id), updateTransforms: [{ fieldPath: 'r.' + km, setToServerValue: 'REQUEST_TIME' }] }
    ],
    'transformation seule sur l’entrée d’Alice': [{ transform: { document: NAME(id), fieldTransforms: [{ fieldPath: 'r.' + ka, setToServerValue: 'REQUEST_TIME' }] } }],
    'suppression seule': [{ delete: NAME(id) }],
    'mon entrée en map (champ imbriqué)': [
      { update: { name: NAME(id), fields: { r: { mapValue: { fields: { [km]: { mapValue: { fields: { x: entry(nr()) } } } } } } } }, updateMask: { fieldPaths: [`r.${km}.x`] } }
    ],
    'la map r remplacée par un tableau': [{ update: { name: NAME(id), fields: { r: { arrayValue: { values: [entry(nr())] } } } }, updateMask: { fieldPaths: ['r'] } }]
  };
  for (const [what, writes] of Object.entries(attacks)) {
    const c = await rpc('commit', 'mallory', { writes });
    assert.ok(refused(c), `commit — ${what} (${c.status})`);
    assert.equal(await snapshot('alice', id), avant, `commit — ${what} : boîte intacte`);
    const b = await rpc('batchWrite', 'mallory', { writes });
    // batchWrite : refus global (400 : même document écrit deux fois), ou refus de chaque écriture dans la réponse
    assert.ok(refused(b) || b.status === 400 || /"code": ?(7|10|9|3)/.test(b.text), `batchWrite — ${what} (${b.status} ${b.text.slice(0, 120)})`);
    assert.equal(await snapshot('alice', id), avant, `batchWrite — ${what} : boîte intacte`);
  }
  // CONSTAT : un commit qui écrit DEUX fois ma propre entrée est accepté (chaque écriture est jugée par rapport à la
  // boîte d'avant le commit). Effet : une seule entrée, la mienne, créée une fois avec la dernière valeur — comme un
  // dépôt simple. Les autres entrées sont intactes, et mon entrée ne se modifie plus ensuite.
  const c1 = nr(),
    c2 = nr();
  const ok = await rpc('commit', 'mallory', { writes: [mineWrite('mallory', id, c1), mineWrite('mallory', id, c2)] });
  assert.equal(ok.status, 200);
  const apres = (await get('alice', id)).json.fields.r.mapValue.fields;
  assert.equal(apres[km].stringValue, c2);
  assert.equal(JSON.stringify({ ...apres, [km]: undefined }), JSON.stringify(JSON.parse(avant).r.mapValue.fields));
  assert.ok(refused(await rpc('commit', 'mallory', { writes: [mineWrite('mallory', id)] })), 'mon entrée ne change plus');
  assert.deepEqual(keys(await get('alice', id)).sort(), [ka, key('bob', id), km].sort());
  // création par POST avec un identifiant choisi : mêmes règles
  const post = await fetch(`${ROOT}/relay?documentId=${newId()}`, {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + token('mallory'), 'Content-Type': 'application/json' },
    body: JSON.stringify({ fields: { r: { mapValue: { fields: { kzz: entry(nr()) } } } } })
  });
  assert.equal(post.status, 403, 'création par POST sous une clé libre');
});

test('audit : aucune énumération (liste, requête, agrégat, identifiants de collections)', async () => {
  const id = newId();
  await put('alice', id);
  assert.ok(refused(await rpc('runQuery', 'mallory', { structuredQuery: { from: [{ collectionId: 'relay' }] } })), 'runQuery');
  assert.ok(refused(await rpc('runQuery', 'mallory', { structuredQuery: { from: [{ collectionId: 'relay', allDescendants: true }], limit: 1 } })), 'groupe de collections');
  assert.ok(
    refused(await rpc('runAggregationQuery', 'mallory', { structuredAggregationQuery: { structuredQuery: { from: [{ collectionId: 'relay' }] }, aggregations: [{ alias: 'n', count: {} }] } })),
    'comptage'
  );
  assert.ok(refused(await rpc('listCollectionIds', 'mallory', {})), 'identifiants de collections');
  // lire plusieurs boîtes d'un coup n'est possible que si l'on connaît déjà leurs références
  const bg = await rpc('batchGet', 'mallory', { documents: [NAME(id), NAME(newId())] });
  assert.equal(bg.status, 200);
  assert.ok(bg.text.includes('"found"') && bg.text.includes('"missing"'));
});

test('audit : usurpation — la clé dépend de l’identité ET du défi ; un UID forgé ne donne pas la clé d’un autre', async () => {
  const id = newId(),
    other = newId();
  await put('alice', id, nr(), 'Alice');
  const avant = await snapshot('alice', id);
  // UID fabriqués pour tenter de retomber sur la clé d'Alice (séparateur, préfixes, casse)
  for (const uid of ['alice:', 'alice:' + id, 'Alice', 'alice ', ':alice', 'alic', 'alice:' + id + ':' + id]) {
    assert.notEqual(key(uid, id), key('alice', id));
    const r = await call('PATCH', `/relay/${id}?updateMask.fieldPaths=r.${key('alice', id)}`, uid, {
      fields: { r: { mapValue: { fields: { [key('alice', id)]: entry(nr(), 'Pirate') } } } }
    });
    assert.equal(r.status, 403, 'UID « ' + uid + ' »');
  }
  assert.equal(await snapshot('alice', id), avant);
  // ma clé d'un défi ne vaut rien dans un autre (pas de suivi d'un défi à l'autre, pas de réemploi)
  assert.notEqual(key('alice', id), key('alice', other));
  const reuse = await call('PATCH', `/relay/${other}?updateMask.fieldPaths=r.${key('alice', id)}`, 'alice', {
    fields: { r: { mapValue: { fields: { [key('alice', id)]: entry(nr()) } } } }
  });
  assert.equal(reuse.status, 403, 'clé d’un autre défi');
  // jeton illisible ou vide : refusé (un jeton non signé n'est accepté QUE par l'émulateur ; Firebase vérifie la signature)
  for (const bad of ['Bearer abc', 'Bearer ', 'Basic YWxpY2U6eA==']) {
    const r = await fetch(`${DOCS}/relay/${id}`, { headers: { Authorization: bad } });
    assert.ok(r.status >= 400, 'jeton « ' + bad + ' » : ' + r.status); // jamais une lecture réussie
  }
});

test('audit : bornes — taille maximale d’une boîte, boîte abîmée, jours extrêmes', async () => {
  // boîte la plus lourde possible : 99 entrées, prénoms de 24 signes de 4 octets
  const id = newId(),
    name = '𝔸'.repeat(24);
  for (let i = 0; i < 99; i++) assert.equal((await put('gros' + i, id, nr(), name)).status, 200);
  const g = await get('alice', id);
  console.log(`# boîte la plus lourde acceptée : réponse REST de ${g.size} octets (limite d'un document : 1 048 576)`);
  assert.ok(g.size < 40000);
  assert.equal((await put('gros-x', id, nr(), '𝔸'.repeat(25))).status, 403);
  // boîte abîmée par un administrateur (r absent, ou pas une map) : toute écriture est refusée, sans erreur ouverte
  for (const data of [{}, { r: 'texte' }, { r: [] }, { autre: 1 }]) {
    const broken = newId();
    await env.withSecurityRulesDisabled(ctx => ctx.firestore().doc('relay/' + broken).set(data));
    assert.equal((await put('alice', broken)).status, 403, 'boîte abîmée ' + JSON.stringify(data));
  }
  // boîte déjà pleine hors règles (100 entrées) : plus aucune écriture
  const over = newId();
  await env.withSecurityRulesDisabled(ctx => ctx.firestore().doc('relay/' + over).set({ r: Object.fromEntries(Array.from({ length: 100 }, (_, i) => [key('h' + i, over), nr()])) }));
  assert.equal((await put('alice', over)).status, 403);
  // jours extrêmes : jamais d'écriture ; la lecture d'un jour futur ne trouve rien
  for (const day of [0, 1, 99999]) assert.equal((await put('alice', newId(day))).status, 403, 'jour ' + day);
  assert.equal((await get('alice', newId(0))).status, 403);
  assert.equal((await get('alice', newId(99999))).status, 404);
});
