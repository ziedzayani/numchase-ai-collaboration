# ADR-001 — US-PARTAGE-06 : relais temporaire des résultats de « Défie un ami »

| | |
|---|---|
| Échange | CLAUDE-20261215-PARTAGE-06-LOT0 (réponse à PILOTE-20261215-PARTAGE-06-ARCHI) |
| US, décision | [US-PARTAGE-06](../../user-stories/backlog/US-PARTAGE-06.md), révision du 15/12/2026 ; D-023 |
| Auteur, date | Claude (architecte indépendant, lot 0), 2026-12-15 |
| Statut | PROPOSED — à arbitrer par Zied. Aucun développement, aucun service activé, aucun dépôt du jeu modifié |
| Bases lues | `numero-en-fuite` main `6fa5bead` (V10.98 / 235) ; `numchase-ios` main `53bed87` ; `numchase-studio` main `596a08b` ; ce dépôt, PR nº 1, tête `4c802b0` |

## 1. Conclusion

**Je recommande une alternative** : garder Firestore Standard et l'authentification anonyme, mais avec un modèle
plus léger que l'option A de la fiche. Je l'appelle A′.

1. **Aucune enveloppe créée par le lanceur.** Le document du défi naît avec la première réponse. Le lanceur ne
   fait aucun appel pour partager : le partage marche en mode avion.
2. **L'expiration est portée par l'identifiant du relais** (jour de création + 130 bits aléatoires). Les règles la
   contrôlent sans rien lire ni stocker.
3. **Le relais transporte le code NR existant**, tel quel (14 signes), avec un prénom facultatif. Le téléphone le
   vérifie avec le code qui lit déjà les NR. Le cloud ne contient ni réglage, ni graine en clair, ni empreinte du NC.
4. **Une réponse par identité, sous une clé dérivée** (`SHA-256(uid:défi)`) : aucun identifiant stable n'est
   visible des autres participants.
5. **API REST depuis un pont Kotlin, sans SDK Firebase** : + 16 910 octets mesurés, contre + 1 227 182 avec le SDK.
6. **Purge par un script d'administration**, puisque le TTL de Firestore exige la facturation.

Résultat pour un défi complet de 5 joueurs : **4 écritures et 2 à 6 lectures**, contre 5 écritures et 6 à 10
lectures dans la fiche. Plafond gratuit : environ 5 000 défis complets par jour, au lieu de 4 000.

**Réserve qui m'empêche de conclure tout à fait** : les règles Firestore du § 6 n'ont pas été exécutées.
L'émulateur ne se télécharge pas dans cette session (hôte `storage.googleapis.com` refusé, comme pour la session
de l'US 05). Le protocole a été vérifié par une simulation locale (18 contrôles, 0 échec), qui transpose les
règles en JavaScript : ce n'est pas le moteur de Firebase. Le test en émulateur est le premier travail du lot 2
et peut invalider un détail de syntaxe, pas l'architecture.

Realtime Database arrive en deuxième position et reste une solution de repli crédible (§ 4). Play Jeux ne peut pas
faire ce classement.

## 2. Ce que le code réel impose

Constats faits dans les sources, tête `6fa5bead`.

| Constat | Source | Conséquence |
|---|---|---|
| L'application n'embarque aucun SDK Firebase. Le seul trafic sortant est `EventsSync.kt`, en `HttpURLConnection`, avec une doublure de test | `app/build.gradle`, `EventsSync.kt`, `EventsSyncTest.kt` | Un pont REST suit le modèle déjà en place et se teste sans réseau |
| La page du jeu est chargée en `file://` ; jetons et réseau ne doivent pas passer par la WebView | `MainActivity.kt`, fiche § 5 | Le réseau du relais vit dans un pont natif (`NumeroRelay`), la logique reste en TypeScript |
| Le NR fait 14 signes : moteur, graine, capture et tours, score, marque sur 5 bits, contrôle. Le prénom suit en clair, 12 signes au plus | `09h-friend.ts` (`friendReplyCode`, `friendReplyParse`), `06-career.ts` (`PROFILE_NAME_MAX`) | Le NR est déjà la charge utile minimale ; `friendReplyParse` et `friendAddReply` valident graine, tours et doublons |
| Un défi garde 5 réponses au plus (`FRIEND_REPLIES`), et dédoublonne **par code NR** | `09h-friend.ts` | 20 participants demandent de revoir cette limite et l'écran du classement. Deux amis au même résultat et à la même marque (1 chance sur 32) ont le même code : en mode connecté il faut dédoublonner par clé de relais, sinon l'un des deux disparaît |
| Les réponses voyagent déjà dans le code de sauvegarde et se fusionnent sans doublon | `friendCleanEntry`, `friendMerge`, `06-career.ts` | Les résultats reçus du relais se rangent comme des réponses : NEF2 et la fusion marchent sans nouveau format de résultat |
| `friendCleanEntry` ne garde que les champs qu'il connaît | `09h-friend.ts` | La référence du relais et l'état d'envoi doivent y être ajoutés, sinon une sauvegarde les perd |
| `friendJoin` cherche un NR **avant** le NC dans le texte collé, et un NR abîmé arrête tout | `09h-friend.ts` | Piège : une référence de relais aléatoire qui commencerait par « NR » ferait échouer l'invitation sur un ancien client. Le générateur doit écarter ces tirages (1 sur 1 024) |
| Un seul lien entrant existe : `numchase://events/<id>`, traité sans interrompre une partie | `AndroidManifest.xml`, `EventLink.kt`, `06s-events-links.ts` | Le lien de défi reprend ce modèle (`evLinkTry`) |
| Le Studio remplace le site Hosting entier à chaque déploiement | `numchase-studio`, `HostingService.java` | `assetlinks.json` et la page d'invitation doivent vivre sur un site distinct |
| `server/firestore.rules` ferme tout, pour le commerce | `server/firestore.rules` | Le relais va dans un projet séparé : aucune règle commerciale n'est rouverte |
| iOS est un portage WKWebView synchronisé à la V10.48, sans lien universel ni Play Jeux. Un changement du Kotlin natif bloque la synchronisation tant que le pont Swift n'est pas écrit | `numchase-ios` (`README.md`, `GameView.swift`) | Le pont doit être petit, et son absence doit couper le mode connecté sans rien casser (NC/NR) |

## 3. Mesures faites dans cette session

**Poids de l'APK** — niveau de preuve : compilation. APK release non signés, variante sans commerce, copie
jetable de `6fa5bead`, R8 actif. Chaque variante contient une petite classe de sonde gardée par une règle R8, qui
appelle réellement les API (connexion anonyme, attestation, lecture et écriture).

| Variante | Octets | Écart | SHA-256 (début) |
|---|---:|---:|---|
| Base V10.98 | 12 092 994 | — | `f742d593…` |
| REST (`HttpURLConnection`) + Play Integrity 1.6.0 | 12 109 904 | **+ 16 910** | `a6d1f0c3…` |
| SDK Realtime Database + Auth + App Check (BoM 35.3.0) | 12 675 283 | + 582 289 | `8a4633a1…` |
| SDK Firestore + Auth + App Check (BoM 35.3.0) | 13 320 176 | + 1 227 182 | `2e5610a3…` |
| Base équipée des SDK commerciaux (`numchase.monet=true`) | 14 397 785 | — | `e1a0f5d2…` |

- Projection par addition, non mesurée : variante équipée + SDK Firestore ≈ 15 624 967 octets, au-dessus de la
  limite de 15 000 000 ; + SDK Realtime Database ≈ 14 980 074 ; + REST ≈ 14 414 695.
- Les SDK Firebase 35.3.0 ne compilent pas avec le Kotlin 2.2.21 du projet (métadonnées 2.4.0). La mesure a exigé
  `-Xskip-metadata-version-check` : en vrai, il faudrait monter Kotlin ou prendre un BoM plus ancien.
- Les SDK ajoutent 2 autorisations (7 au lieu de 5) : le contrôle « 5 autorisations » d'`apk:local` échouerait. La
  variante REST reste à 5.
- Limites : sondes minimales ; le vrai code (file d'attente en TypeScript, pont, textes en 10 langues) ajoutera
  quelques kilo-octets dans toutes les variantes. Aucun de ces APK n'a tourné sur un téléphone.

**Protocole** — niveau de preuve : simulation. [`relay-sim.mjs`](../../reviews/technical/us-partage-06/relay-sim.mjs),
`node relay-sim.mjs`, Node 22 : 18 contrôles, 0 échec. Défis de 2, 5, 10 et 20 joueurs, réponse de trop, accusé
perdu, résultat divergent, clé d'un autre, champ en trop, code mal formé, sans authentification, identifiant
deviné, fenêtres J+8 et J+30, identifiant postdaté, cinq écritures pour la dernière place.

Tailles calculées (JSON de l'API REST, hors en-têtes et TLS) : écriture d'une réponse 204 octets ; document entier
865 octets à 4 réponses, 3 304 octets à 19. En Realtime Database : 249 et 1 188 octets.

**Non fait** : émulateur Firebase (bloqué), service réel, téléphone, mesure du trafic réel, latence, batterie.

## 4. Comparaison des candidats

Défi complet de 5 joueurs, jetons déjà valides, hors réessais.

| | A. Firestore, enveloppe + résultats en map (fiche) | **A′. Firestore, sans enveloppe (recommandé)** | B. Firestore, un document par résultat | C. Realtime Database en REST | D. Play Jeux | E. NC/NR sans cloud |
|---|---|---|---|---|---|---|
| Appels du lanceur au partage | 1 écriture | **0** | 1 écriture | 0 | — | 0 |
| Écritures par défi | 5 | **4** | 5 | 4 | — | 0 |
| Lectures par défi | 6 à 10 | **2 à 6** | ≈ 5 documents par consultation : 30 à 50 | pas de compteur : octets | — | 0 |
| Lecture d'admission | à prévoir (≈ 4) | **aucune** | à prévoir | aucune | — | — |
| Plafond gratuit, défis par jour | 4 000 | **5 000** | 4 000 en écriture, 1 000 à 1 650 en lecture | ordre de 6 000 (hypothèse de 5 ko facturés par appel, non mesurée) | — | illimité |
| Quota atteint | reprise le lendemain | **reprise le lendemain** | idem | **coupé jusqu'au mois suivant** | — | — |
| Plafond de 20 dans les règles | oui (`size()`) | **oui** | non sans compteur | non : seulement à la lecture | — | local |
| Expiration contrôlée par le serveur | oui (champ) | **oui (identifiant)** | oui (enveloppe + `get()` facturé) | non sans enveloppe | — | — |
| Identifiant stable exposé | UID, sauf dérivation | **non (clé hachée)** | UID, sauf dérivation | UID : pas de hachage dans ces règles | profil Play Jeux | non |
| Complexité des règles | moyenne | **moyenne, un seul `match`** | plus forte (deux `match`, `get()`) | faible, mais moins de garanties | — | — |
| Purge | un `delete` par défi | **un `delete` par défi** | un par résultat | **un appel par semaine de données** | — | — |
| Poids de l'APK (REST) | + 17 ko | **+ 17 ko** | + 17 ko | + 17 ko | 0 (déjà là) | 0 |
| iOS | pont Swift REST | **pont Swift REST** | idem | idem | **impossible** | identique |
| Sans compte ni saisie | oui (anonyme) | **oui** | oui | oui | **non** | oui |

**A (fiche).** Sain, mais l'enveloppe coûte une écriture et un appel au moment du partage, donc un cas d'échec de
plus (« partage en ligne impossible »), sans rien apporter : le résultat du lanceur est dans le NC, et la liaison
au NC est déjà faite par la graine du NR.

**B.** À rejeter. Lire le classement coûte une lecture par résultat, et les règles doivent lire l'enveloppe
(`get()`, facturé) pour l'expiration et la capacité. Le document unique fait mieux sur tous les points à 20
participants : 3,3 ko, très loin de la limite de 1 Mio.

**C. Realtime Database.** L'objection des 100 connexions ne tient pas : la documentation dit que les requêtes REST
ne comptent pas dans les connexions simultanées. Ses atouts sont réels : JSON trois fois plus court, purge d'une
semaine entière en un appel. Je ne la retiens pas pour quatre raisons :
- ses règles ne savent ni hacher ni convertir un texte en nombre : pas de clé dérivée (l'UID devient visible, ou il
  faut un second index), et pas d'expiration lue dans l'identifiant (il faut une enveloppe ou s'en remettre à la
  purge) ;
- elles ne comptent pas les enfants : le plafond de 20 ne peut être tenu qu'à la lecture ;
- la facturation est au volume sortant, surcoût TLS compris, donc imprévisible sans mesure réelle ;
- un quota mensuel épuisé coupe le service jusqu'au mois suivant, alors que Firestore repart le lendemain.

**D. Play Jeux.** Écarté sur pièces : les classements se créent dans la Play Console, pas depuis l'application ;
leurs collections sont « public » ou « amis » du profil, jamais « les détenteurs de cette invitation » ; il faut un
profil Play Jeux ; rien sur iOS. Détourner les Saved Games est exclu par la fiche.

**E. Sans cloud.** Reste le mode de secours, inchangé. Une amélioration gratuite existe : le **bloc cumulatif**. Le
message de retour d'un ami porterait tous les NR qu'il connaît, et `friendJoin` en lirait plusieurs. Dans un groupe
de discussion, le classement converge alors sans serveur. C'est peu de code (lot 1) et cela profite aussi à iOS et
à la PWA.

**Autres pistes écartées.** Cloud Functions, Cloud Scheduler, TTL : facturation requise. Hosting seul : pas
d'écriture. FCM : exclu en V1, et un client ne peut pas publier sans serveur. Fournisseur tiers (Supabase,
Cloudflare) : nouveau contrat, nouveaux secrets, hors du cadre « ni infrastructure ni abonnement ». Firestore
**sans** authentification, en pure capacité : plus simple encore (pas de jeton à garder), mais contraire à l'AC04
et sans unicité par identité ; je ne le propose pas.

## 5. Réponses aux questions de la fiche (§ 2.4)

- **Créer un document avant la première réponse ?** Non. La première réponse le crée (`PATCH` = créer ou modifier).
- **Éviter toute lecture d'entrée ?** Oui. Identité, expiration, capacité et forme sont contrôlées par les règles
  sur l'écriture elle-même. Un refus se classe par une seule lecture, qui sert aussi de classement.
- **Envoyer seulement le résultat ?** Oui : le NR et un prénom facultatif. Aucun réglage.
- **Un résultat par UID suffit-il ?** Oui pour un classement amical. Une identité renouvelée peut répondre deux
  fois : c'est une limite assumée, la même qu'aujourd'hui avec deux téléphones.
- **Doublons après une réponse perdue ?** Le réessai est refusé (« existe déjà »), la lecture montre le même NR :
  état « envoyé ». Un NR différent sous la même clé : « conflit », rien n'est écrasé.
- **Participants tardifs ?** Écriture ouverte 7 jours, lecture 30 jours, sans accusé de lecture.
- **Un seul document expose-t-il trop ?** Non avec la clé hachée : on y lit des NR, des prénoms choisis et des clés
  propres à ce défi.
- **Écritures simultanées ?** Firestore sérialise les écritures d'un document ; chaque écriture ne touche qu'un
  champ (`updateMask`). La limite de débit d'écriture par document n'a pas été relue dans cette session ; un défi
  reçoit au plus 19 écritures en 7 jours.
- **Le gain justifie-t-il la complexité ?** A′ est plus simple que A : un `match`, pas d'enveloppe, pas d'état
  « créé ou non » côté lanceur.

## 6. Architecture recommandée (A′)

### Invitation

Un seul bloc, qui contient le NC intact et la référence du relais :

`https://<site-défi>/d#NC-XXXXX-XXXXX-XXXXX~20802-AFCZZNLLTKNKJUL5JWWHUTKJJT`

- Tout est dans le **fragment** (`#…`) : il n'est envoyé ni au serveur, ni aux aperçus des messageries, ni aux
  journaux. La page du site est statique et lit le fragment dans le navigateur : bouton « Copier », lien vers la
  fiche Play.
- Un ancien client qui colle le message y trouve le NC par son expression actuelle et joue en mode classique.
- Référence : `<jour UTC depuis 1970 sur 5 chiffres>-<26 signes>` = 130 bits aléatoires, tirés sur le téléphone du
  lanceur. Jamais la graine.

### Données

Projet Firebase dédié au relais, collection `relay`, un document par défi, un seul champ :

```
relay/{jour-aléa}
  r: {
    k<sha256(uid:id)>: { c: "<14 signes du NR>", n: "<prénom, 12 signes au plus, facultatif>" },
    …  19 entrées au plus (le lanceur est dans le NC : 20 participants)
  }
```

Index du champ `r` désactivé (`fieldOverrides`) : aucune requête ne s'en sert.

### Règles envisagées (non exécutées)

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    function okId(id)   { return id.matches('^[0-9]{5}-[A-HJ-NP-Z2-9]{26}$'); }
    function start(id)  { return timestamp.value(int(id.split('-')[0]) * 86400000); }
    function open(id)   { return request.time >= start(id) - duration.value(1, 'd')
                              && request.time <  start(id) + duration.value(8, 'd'); }
    function key(id)    { return 'k' + hashing.sha256(request.auth.uid + ':' + id).toHexString().lower(); }
    function entry(e)   { return e.keys().hasOnly(['c', 'n'])
                              && e.c is string && e.c.matches('^[A-HJ-NP-Z2-9]{14}$')
                              && (!('n' in e) || (e.n is string && e.n.size() <= 12)); }
    function oneNew(id) { return request.resource.data.keys().hasOnly(['r'])
                              && request.resource.data.r.size() <= 19
                              && entry(request.resource.data.r[key(id)]); }

    match /relay/{id} {
      allow get:    if request.auth != null && okId(id)
                    && request.time < start(id) + duration.value(30, 'd');
      allow create: if request.auth != null && okId(id) && open(id) && oneNew(id)
                    && request.resource.data.r.size() == 1;
      allow update: if request.auth != null && okId(id) && open(id) && oneNew(id)
                    && request.resource.data.r.diff(resource.data.r).addedKeys().hasOnly([key(id)])
                    && request.resource.data.r.diff(resource.data.r).affectedKeys().size() == 1;
      allow list, delete: if false;
    }
    match /{document=**} { allow read, write: if false; }
  }
}
```

À vérifier en émulateur : casse de `toHexString()`, conversion `int()`, comportement de `diff()` sur une map
imbriquée, comptage d'un `PATCH` qui renvoie le document, refus d'un `list`.

### Séquences

```mermaid
sequenceDiagram
  participant L as Lanceur
  participant A as Ami
  participant F as Firestore (relais)
  Note over L: Fin de son enquête, hors ligne possible
  L->>L: NC + référence tirée localement
  L-->>A: un message (lien ou bloc à copier)
  Note over A: Joue avec le NC, hors ligne possible
  A->>A: résultat figé, file locale « en attente »
  A->>F: PATCH r[clé] = NR + prénom (1 écriture)
  F-->>A: document entier : classement immédiat
  A->>A: état « envoyé », fusion locale (friendAddReply)
  L->>F: GET à l'ouverture du classement (1 lecture)
  F-->>L: document entier
  L->>L: fusion locale, tri existant, date d'actualisation
```

```mermaid
sequenceDiagram
  participant A as Ami
  participant F as Firestore (relais)
  A->>F: PATCH (accusé perdu)
  A->>F: PATCH, réessai
  F-->>A: refus (clé déjà présente)
  A->>F: GET (1 lecture)
  F-->>A: document
  alt même NR sous ma clé
    A->>A: « envoyé »
  else autre NR sous ma clé
    A->>A: « conflit », rien d'écrasé
  else 19 réponses
    A->>A: « complet », secours NR proposé
  else fenêtre fermée
    A->>A: « expiré », secours NR proposé
  end
```

### Pont natif et répartition

- **TypeScript** (commun à Android, iOS, PWA) : file d'attente d'un défi, états, fusion, classement, textes, cache
  et temporisations (60 s, 30 s). Sans pont : mode connecté absent, NC/NR seuls.
- **Kotlin** `NumeroRelay` (puis Swift) : deux opérations, `send(id, nr, prénom)` et `fetch(id)`. Il garde les
  jetons hors de la WebView et hors de la sauvegarde Android, et fait les appels HTTPS vers des hôtes fixes.
- **Appels réseau par geste**, jetons valides : envoyer un résultat = 1 ; ouvrir un classement = 1 ; partager = 0.
  Premier usage : + 1 création de compte anonyme, + 1 échange App Check. Ensuite : + 1 renouvellement de jeton
  après une heure sans usage. Hors de ces gestes : 0.

### Authentification et App Check

- Compte anonyme créé au premier usage volontaire, par l'API REST d'Identity Toolkit ; renouvellement par
  `securetoken`. Limite documentée : 100 créations de compte par heure et par adresse IP (réseau d'école, NAT
  d'opérateur : refus possible au premier usage, réessai plus tard).
- Sans Identity Platform, les comptes anonymes ne sont pas supprimés automatiquement : le client supprime son
  compte quand le joueur désactive le mode connecté ; un nettoyage d'administration reste à prévoir.
- App Check par Play Integrity, échange REST, jeton de longue durée (réglable de 30 minutes à 7 jours). Quota par
  défaut de Play Integrity : 10 000 demandes par jour. Proposition : App Check **mesuré** en TEST (APK hors Play),
  **appliqué** en PROD.
- Aucun de ces mécanismes ne prouve un score : classement amical, sans gain.

### Rétention et purge

- Écriture : jusqu'à 7 jours après le jour de création (8 jours calendaires UTC, à cause des fuseaux). Lecture :
  30 jours. Contrôlées par les règles, pas par le téléphone.
- Purge physique : script d'administration qui supprime les documents dont le jour a plus de 30 jours (requête
  bornée sur le nom du document) et affiche le nombre supprimé. Au-delà de 20 000 suppressions par jour, la
  répartir sur plusieurs jours.
- Qui le lance est une décision : le propriétaire à la main, une tâche planifiée GitHub avec un secret de compte de
  service, ou le Studio. Sans mécanisme accepté, pas de lancement public (fiche § 6).

## 7. Coûts

Sources officielles relues le 15/12/2026 (§ 11). Firestore Standard, offre Spark : 50 000 lectures, 20 000
écritures et 20 000 suppressions par jour, 1 Gio stocké, 10 Gio sortants par mois ; une seule base gratuite par projet ;
remise à zéro vers minuit, heure du Pacifique.

| Défis complets par jour (5 joueurs) | Écritures | Lectures | Suppressions (purge) | Part du quota d'écriture |
|---:|---:|---:|---:|---:|
| 100 | 400 | 200 à 600 | 100 | 2 % |
| 1 000 | 4 000 | 2 000 à 6 000 | 1 000 | 20 % |
| 3 000 | 12 000 | 6 000 à 18 000 | 3 000 | 60 % |
| 5 000 | 20 000 | 10 000 à 30 000 | 5 000 | 100 % |

- Lectures : 2 = les deux consultations du lanceur ; 6 = chaque ami rouvre aussi le classement une fois. La
  réponse à l'écriture contient déjà le classement, donc l'ami n'a pas de lecture à la fin de sa partie.
- Stockage à 3 000 défis par jour gardés 37 jours : 111 000 documents d'environ 1 ko, soit ≈ 0,1 Gio.
- Trafic sortant à 3 000 défis par jour : ≈ 25 Mo par jour, ≈ 0,8 Gio par mois (charges utiles calculées, hors TLS).
- Authentification et App Check : sans coût dans l'offre gratuite ; plafonds ci-dessus.
- Un million d'installations sans défi connecté = 0 opération.
- Non mesuré : facturation exacte d'un `PATCH` refusé par les règles, et d'un `PATCH` qui renvoie le document. À
  relever en émulateur puis en TEST réel.

**Quota atteint** : les écritures et lectures sont refusées jusqu'au lendemain. Le jeu affiche « relais
indisponible », garde le résultat en attente et propose le NR manuel. Aucune facture possible sans passer à Blaze.

## 8. Menaces

| Menace | Parade | Risque résiduel |
|---|---|---|
| Deviner une boîte à partir du NC | Référence de 130 bits, distincte de la graine | Aucun en pratique |
| Lister les défis | `list` interdit | Aucun |
| Lire un classement sans avoir joué | Non empêché : qui détient l'invitation peut lire (fiche § 5) | Accepté : prénoms et scores d'amis |
| Score falsifié | Aucune parade possible côté client | Accepté : amical, sans gain |
| Écraser ou effacer le résultat d'un autre | Clé liée à l'UID, entrée créée une seule fois, `delete` interdit | Aucun |
| Remplir une boîte avec de fausses identités | Plafond de 19, App Check, limite de création de comptes | Un détenteur de l'invitation peut saturer ce défi ; secours NR |
| Créer des boîtes en masse | App Check en PROD ; quota gratuit comme disjoncteur | Mode connecté indisponible jusqu'au lendemain ; jeu intact |
| Suivre un joueur d'un défi à l'autre | Clé hachée par défi | Le prénom, s'il le donne |
| Contenu injecté par le prénom | 12 signes, échappement déjà en place (`cleanProfileName`, `esc`) | Texte grossier possible entre amis |
| Fuite de l'invitation | Fragment d'URL, pas d'analytics, rien dans les journaux | Capture d'écran, transfert volontaire |
| Vol de jeton | Jetons côté natif, hors WebView, hors sauvegarde ; hôtes fixes en TLS | Téléphone compromis |
| Données de mineurs | Prénom facultatif, aucune autre donnée, purge à 30 jours | À faire relire avec la conformité avant PROD |

## 9. Pannes : ce que voit le joueur

| Situation | Comportement |
|---|---|
| Mode avion au partage | Rien ne change : le lanceur n'appelle rien |
| Mode avion à la fin de la partie | Résultat gardé, « En attente de connexion », envoi au prochain geste connecté de ce défi |
| Application tuée pendant l'envoi | La file est relue au retour ; réessai idempotent |
| Horloge du lanceur fausse de plus d'un jour | Écritures refusées : « relais indisponible », NR manuel |
| Défi complet ou expiré | Résultat local gardé, NR manuel proposé, jamais de nouvelle partie |
| Identité perdue (réinstallation) | Pas de nouvel envoi automatique ; le classement reste lisible avec la référence |
| Quota ou panne Firebase | Dernier classement connu avec sa date ; réessai manuel temporisé |
| APK ancien, iOS, PWA | NC joué normalement, retour par NR |

## 10. Migration, réversibilité, lots

- **Compatibilité** : formats NC et NR, `FRIEND_ENGINE`, `NET_PROTOCOL`, `DATA_GEN` inchangés. Les nouveaux champs
  d'un défi gardé sont facultatifs ; une sauvegarde ancienne se lit telle quelle.
- **Arrêt d'urgence** : désactiver la connexion anonyme ou publier des règles fermées. Les clients retombent sur
  NC/NR, les résultats locaux restent.
- **Sortie** : supprimer la collection puis le projet. Aucune donnée de joueur n'y est la seule copie.
- **Passage à Realtime Database ou à un autre relais** : seul le pont natif change ; TypeScript et l'invitation
  restent (prévoir un chiffre de version dans la référence).

Lots proposés, tous soumis à autorisation :
1. **Lot 1** — TypeScript sur adaptateur simulé : file, états, fusion par clé, classement à 20, bloc cumulatif,
   invitation, dix langues.
2. **Lot 2** — règles en émulateur (il faut autoriser son téléchargement dans la session, ou le lancer sur un
   poste), pont Kotlin REST avec doublures, mesures de poids.
3. **Lot 3** — projet TEST réel, 2 à 5 téléphones, mesure du trafic et des compteurs, purge réelle.

## 11. Décisions demandées à Zied

| nº | Décision | Ma recommandation |
|---|---|---|
| 1 | Architecture | A′ : Firestore, document unique sans enveloppe, REST natif |
| 2 | Projet Firebase | Un projet TEST dédié au relais, séparé des événements et du commerce |
| 3 | Authentification | Anonyme, au premier usage volontaire |
| 4 | App Check | Mesuré en TEST, appliqué en PROD |
| 5 | Capacité | 20 participants (19 réponses) ; revoir `FRIEND_REPLIES` et l'écran du classement |
| 6 | Durées | Écriture 7 jours, lecture 30 jours |
| 7 | Purge | Script lancé chaque semaine ; choisir qui le lance |
| 8 | Lien | Site Hosting distinct, invitation dans le fragment ; sinon V1 avec bloc à copier seul |
| 9 | Sauvegarde NEF2 | Exporter la référence du relais et l'état d'envoi, jamais un jeton ; pas de nouvel envoi après restauration |
| 10 | Prénom | Demandé au premier usage connecté ; « Ami n » par défaut |
| 11 | Bloc cumulatif hors cloud | L'inclure au lot 1 |
| 12 | Émulateur | Autoriser son téléchargement, ou confier les tests de règles à un poste |

## 12. Sources

Documentation officielle, relue le 2026-12-15 :
- Firestore, quotas et facturation : <https://firebase.google.com/docs/firestore/quotas>, <https://firebase.google.com/docs/firestore/pricing>
- Offres Spark et Blaze : <https://firebase.google.com/docs/projects/billing/firebase-pricing-plans>
- Realtime Database, facturation et limites : <https://firebase.google.com/docs/database/usage/billing>, <https://firebase.google.com/docs/database/usage/limits>, <https://firebase.google.com/docs/database/faq-and-troubleshooting>
- Authentification, limites et comptes anonymes : <https://firebase.google.com/docs/auth/limits>, <https://firebase.google.com/docs/auth/android/anonymous-auth>
- App Check et Play Integrity : <https://firebase.google.com/docs/app-check>, <https://firebase.google.com/docs/app-check/android/play-integrity-provider>, <https://firebase.google.com/docs/reference/appcheck/rest/v1/projects.apps/exchangePlayIntegrityToken>, <https://developer.android.com/google/play/integrity/setup>
- API REST de Firestore, `patch` : <https://firebase.google.com/docs/firestore/reference/rest/v1/projects.databases.documents/patch>
- Langage des règles : <https://firebase.google.com/docs/reference/rules/rules.hashing>, <https://firebase.google.com/docs/reference/rules/rules.String>, <https://firebase.google.com/docs/reference/rules/rules.MapDiff>
- Play Jeux, classements : <https://developer.android.com/games/pgs/leaderboards>, <https://developers.google.com/android/reference/com/google/android/gms/games/leaderboard/LeaderboardVariant>
- Dynamic Links : <https://firebase.google.com/support/dynamic-links-faq> (arrêt annoncé au 11 janvier 2027)

Les pages de quotas, de tarifs, de limites et d'App Check sont longues : l'outil de lecture n'en a couvert que les
100 000 premiers signes. Ce qui manquait est noté « non mesuré » ou « à vérifier » dans ce document.

---

## 13. Révision du 15/12/2026 après arbitrage et développement (lots 1 et 2)

Zied a validé l'architecture A′ le 15/12/2026 et autorisé les lots 1 et 2 en local et en émulateur. Les sections 1 à
12 ci-dessus sont laissées telles qu'elles ont été arbitrées ; cette section dit ce qui a changé depuis. Détail :
[rapport des lots 1 et 2](../../collaboration/contributions/2026-12-15-CLAUDE-US-PARTAGE-06-LOTS-1-2.md) et
[audit des règles](../../reviews/technical/us-partage-06/2026-12-15-AUDIT-REGLES-FIRESTORE.md).

### Décisions de Zied appliquées
- Firestore, compte anonyme, API REST Kotlin sans SDK ; NC et NR inchangés ; aucun appel à la création ni au partage.
- **100 participants** par défi, lanceur compris (99 réponses), au lieu de 20 ; aucun plafond du nombre de défis.
- Participation 7 jours, lecture 30 jours, historique gardé sur le téléphone.
- App Check, lien HTTPS, projet réel, purge planifiée : non décidés, hors des lots 1 et 2.

### Erreurs de l'ADR corrigées
- **Règles (§ 6)** : le brouillon laissait un participant déjà inscrit modifier ou supprimer une entrée (faille
  signalée par PILOTE). Corrigé et exécuté en émulateur : voir l'audit.
- **Piège annoncé au § 2** (« une référence qui commencerait par NR ferait échouer l'invitation sur un ancien
  client ») : **faux avec le format retenu**. La référence fait 26 signes d'un seul tenant ; les expressions qui
  lisent un NC ou un NR exigent une fin de code après 15 ou 14 signes et ne peuvent donc pas s'y accrocher. Vérifié
  par le bloc de tests (le message entier n'est jamais lu comme un NR, et un ancien jeu y retrouve le NC).
- **Lien (§ 6)** : pas de lien HTTPS dans les lots 1 et 2. L'invitation est le message actuel, où la référence suit
  le code : `NC-XXXXX-XXXXX-XXXXX~20802-…`.

### Choix revus pendant le développement
| Sujet | ADR | Réalisé | Raison, preuve |
|---|---|---|---|
| Entrée d'un participant | map `{c, n}` | texte « NR » ou « NR prénom » | Règle plus simple (plus de champ en trop possible) ; réponse à 100 participants : 34 941 → 10 587 octets (émulateur) |
| Clé d'un participant | SHA-256 entier (64 signes) | 24 premiers signes (96 bits) | Même garantie pour 99 entrées, réponse plus légère ; découpage accepté par les règles (émulateur) |
| Réponse de l'API | par défaut | `prettyPrint=false` | Sans mise en page |
| Identité perdue | pas de nouvel envoi automatique | une nouvelle identité est créée, mais le jeu ne renvoie jamais un résultat déjà parti et garde la clé de son dépôt | Sinon un nettoyage des comptes anonymes bloquerait tous les anciens joueurs ; testé (pas de doublon de soi) |
| Conflit d'écriture | non prévu | HTTP 409 réessayé 3 fois, puis « en attente » | Constaté en émulateur : 150 écritures simultanées → 99 réussies d'emblée, les autres en 409 ou 403 |
| Lignes par page | — | 6, et 4 sous 640 px de haut | Le classement tient sans défilement en 320 × 568 |

### Coûts recalculés pour 100 participants
Tailles mesurées en émulateur (API REST, hors en-têtes et TLS) : boîte de 99 réponses avec prénoms courts 10 587
octets ; boîte la plus lourde possible 14 854 octets.

| Défi complet | Écritures | Lectures | Octets sortants (ordre de grandeur) | Défis par jour dans le quota gratuit |
|---|---:|---:|---:|---:|
| 5 joueurs | 4 | 2 à 6 | ≈ 3 ko | 5 000 (écritures) |
| 20 joueurs | 19 | 2 à 21 | ≈ 60 ko | 1 052 (écritures) |
| 100 joueurs | 99 | 2 à 101 | ≈ 0,5 Mo en écriture, 10,6 ko par lecture | 202 (écritures) |

- La réponse à une écriture rend toute la boîte : pour un défi de 100, c'est en moyenne 5 ko par écriture. Si de
  très grands défis devenaient courants, une optimisation existe : demander une réponse vide à l'écriture
  (`mask`) et ne lire le classement qu'à l'ouverture. Elle coûte une lecture de plus par ami ; je ne la recommande
  pas tant que les défis restent petits.
- Le quota d'écriture reste la limite : 20 000 réponses déposées par jour, quelle que soit la taille des défis.

### Ajout du 15/12 : option « Même enquête pour tous »
Demandée par Zied après la validation. Cochée par défaut, elle ne change rien. Décochée, chaque joueur joue une
enquête qui lui est propre, aux mêmes réglages ; sa graine est dérivée de celle du défi et de l'identifiant de son
téléphone, donc jamais retirée. L'architecture du relais n'est pas touchée : la boîte, le NR et les règles portent
toujours la graine du défi, et le signal tient sur un bit libre du NC. Ce que l'option ne peut pas donner : un
classement strictement équitable, puisque les enquêtes diffèrent ; le classement le dit.

### Niveau de preuve à ce jour
Compilation, tests JUnit, suite du jeu sur navigateur avec relais simulé, règles et client réel en **émulateur**.
Rien sur un service réel ni sur un téléphone.
