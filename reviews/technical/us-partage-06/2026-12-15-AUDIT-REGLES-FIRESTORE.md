# Audit contradictoire des règles Firestore du relais — US-PARTAGE-06

| | |
|---|---|
| Échange | CLAUDE-20261215-PARTAGE-06-AUDIT-REGLES (parent : CLAUDE-20261215-PARTAGE-06-LOT0 ; demande de Zied du 15/12/2026, faille signalée par PILOTE) |
| Auteur, date | Claude, 2026-12-15 |
| Objet | [`firestore.rules`](firestore.rules) (copie de `numero-en-fuite`, `server/relay/firestore.rules`, branche locale `us-partage-06-relais`) |
| Niveau de preuve | **EMULATOR** : émulateur Firestore 1.22.0, firebase-tools 15.39.0, Java 21 ; 16 tests, 0 échec |
| Tests | [`relay-rules.test.mjs`](relay-rules.test.mjs) (copie) ; purge : `relay-purge.test.mjs` dans le dépôt du jeu |
| Statut | PROPOSED — aucun service réel ; à revoir par VIGIE avant toute activation |

## 1. La faille (brouillon de l'ADR-001, § 6)

Le brouillon acceptait une modification si :

```
r.diff(ancien).addedKeys().hasOnly([maClé])  &&  r.diff(ancien).affectedKeys().size() == 1
```

`hasOnly` est vrai pour un ensemble **vide**. Un participant déjà inscrit (sa clé existe, donc rien n'est « ajouté »)
pouvait alors modifier ou supprimer **une entrée quelconque** par écriture : celle d'un autre, ou la sienne.
La simulation du lot 0 ne le voyait pas : elle transposait l'intention, pas le texte des règles.

## 2. La correction

Une modification doit maintenant satisfaire tout ceci, sur le document tel qu'il serait après l'écriture :

```
request.resource.data.keys().hasOnly(['r'])                       // un seul champ
request.resource.data.r is map  &&  resource.data.r is map
request.resource.data.r.size() <= 99                              // 100 participants avec le lanceur
key(id) in request.resource.data.r  &&  entry(r[key(id)])         // mon entrée, de forme exacte
request.resource.data.r.size() == resource.data.r.size() + 1      // exactement une entrée de plus
r.diff(ancien).addedKeys()    == [key(id)].toSet()                // l'entrée ajoutée est la mienne
r.diff(ancien).affectedKeys() == [key(id)].toSet()                // rien d'autre n'est ajouté, modifié ni retiré
```

`key(id)` = `'k'` + les 24 premiers signes hexadécimaux de `SHA-256(uid + ':' + id)`. Une entrée est un texte :
les 14 signes du NR, puis au besoin un espace et le prénom (24 signes au plus, sur une ligne). `delete` et `list`
sont interdits ; tout le reste de la base est fermé.

Deux changements par rapport à l'ADR, décidés pendant l'audit et mesurés en émulateur :
- l'entrée est un **texte** et non une map `{c, n}` : il n'y a plus de « champ en trop » possible, et la réponse à
  100 participants passe de 34 941 à 10 587 octets ;
- la clé est **tronquée à 24 signes** (96 bits) : même garantie pour 99 entrées, réponse plus légère.

## 3. Ce qui a été attaqué, et le résultat

Tous les appels passent par l'API REST, comme le pont Kotlin. « Refusé » = HTTP 403 (ou refus explicite dans la
réponse) **et** boîte relue identique après la tentative.

| Famille | Tentatives | Résultat |
|---|---|---|
| Faille de PILOTE | Modifier l'entrée d'un autre ; la supprimer ; modifier la sienne ; supprimer la sienne ; remplacer toute la map ; remplacer ou vider le document ; supprimer le document | Refusé (8 cas) |
| Ajout + atteinte dans la même écriture | Ajouter la sienne **et** modifier celle d'un autre ; ajouter la sienne et supprimer celle d'un autre | Refusé |
| Clé | Clé d'un autre ; clé libre ; deux entrées d'un coup ; clé d'un autre défi | Refusé |
| Forme | NR de 13 signes, avec signe interdit, en minuscules ; entrée non textuelle ; entrée en map ; prénom seul ; prénom de 25 signes, vide, sur deux lignes ; texte collé au NR ; champ en trop à la racine | Refusé (11 cas) ; prénom de 12 signes, 6 émojis, sans prénom : accepté |
| Autres appels de l'API | `commit` et `batchWrite` à plusieurs écritures ; transformation de champ sur l'entrée d'un autre, sur la sienne, sur un champ nouveau ; transformation seule ; suppression par `commit` ; entrée en map imbriquée ; `r` en tableau ; création par `POST` | Refusé (10 cas × 2 appels) |
| Énumération | Liste de la collection, `runQuery`, groupe de collections, comptage, identifiants de collections | Refusé ; `batchGet` ne rend que des boîtes dont on connaît déjà la référence |
| Usurpation | UID fabriqués pour retomber sur la clé d'un autre (`alice:`, `alice:<id>`, casse, espace, préfixe) ; jeton illisible, vide, d'un autre type | Refusé ; aucune lecture réussie sans jeton valable |
| Sans identité | Lecture, écriture | Refusé |
| Doublons | Même identité, même NR (accusé perdu) ; même identité, autre NR | Refusé ; la première entrée reste |
| Expiration | Écriture à J+7 : acceptée ; J+8 : refusée ; identifiant postdaté d'un jour : accepté ; de deux : refusé ; lecture à J+29 : acceptée ; J+30 : refusée ; jours 0, 1, 99999 | Conforme |
| Identifiants | Graine du NC, code NC, 25 ou 27 signes, signes interdits, jour non numérique | Refusé en lecture et en écriture |
| Capacité | 99 réponses une par une, puis une 100e | 99 acceptées, la suivante refusée |
| Écritures simultanées | 150 identités sur une boîte neuve | 99 entrées exactement, toutes intactes ; 99 succès annoncés, aucun succès absent de la boîte |
| Écritures simultanées | Une identité, 10 envois à la fois ; 10 identités pour la dernière place | 1 seul succès dans chaque cas |
| Bornes | Boîte la plus lourde (99 prénoms de 24 signes sur 4 octets) | 14 854 octets (limite d'un document : 1 048 576) |
| Boîte abîmée | `r` absent, texte, tableau ; boîte de 100 entrées écrite hors règles | Toute écriture refusée |
| Reste de la base | Chemins du commerce, sous-collections, autre collection | Refusé |

## 4. Constats à connaître

1. **Écritures simultanées : HTTP 409.** Sur 150 écritures lancées ensemble, 99 réussissent à la première passe ; les
   autres reçoivent 409 (conflit sur le document) ou 403 (boîte pleine). Le 409 n'est pas un refus : il faut
   réessayer. Le client Kotlin réessaie 3 fois avec une attente au hasard, puis laisse le résultat « en attente »
   dans le jeu. Aucune entrée n'est perdue ni écrasée. À revérifier sur un vrai projet : l'émulateur ne reproduit pas
   forcément les délais de Firestore.
2. **Un `commit` qui écrit deux fois ma propre entrée est accepté.** Chaque écriture est jugée par rapport à la boîte
   d'avant le commit. Effet : une seule entrée, la mienne, créée une fois, avec la dernière valeur. Les autres entrées
   sont intactes, et la mienne ne se modifie plus ensuite. Ce n'est pas une atteinte aux garanties ; c'est consigné
   dans le test.
3. **L'émulateur accepte des jetons non signés.** La vérification de la signature du jeton par Firebase n'est donc pas
   prouvée ici : elle ne peut l'être que sur un vrai projet.
4. **La purge** (script d'administration, hors règles) est testée en émulateur : seules les boîtes de plus de 30 jours
   partent, comptage d'abord, suppression sur demande, par lots, document au nom inattendu signalé et non supprimé.

## 5. Risques résiduels (inchangés par les règles)

| Risque | Pourquoi les règles n'y peuvent rien | Parade |
|---|---|---|
| Score falsifié | Le NR est fabriqué par le téléphone | Classement amical, sans aucun gain |
| Boîte remplie par un détenteur de l'invitation (comptes anonymes multiples) | Chaque compte est une identité valable | App Check en production, limite de création de comptes ; secours NR |
| Création de boîtes en masse | Créer une boîte est le geste normal de la première réponse | App Check ; quota gratuit comme disjoncteur (reprise le lendemain) |
| Lecture du classement par qui détient l'invitation | Voulu : tous les participants consultent | Référence de 130 bits, jamais listée |
| Prénom déplacé | Texte libre de 24 signes | Affiché en texte, 12 signes gardés par le jeu |

## 6. Avant toute activation réelle

- Faire relire ce dossier par VIGIE ; rejouer `npm run test:relay` sur un poste.
- Déployer les règles dans un projet **TEST dédié**, puis rejouer les mêmes attaques avec de vrais jetons.
- Vérifier sur ce projet : signature des jetons, comportement du 409, compteurs de lectures et d'écritures facturés
  pour un `PATCH` refusé et pour un `PATCH` qui rend le document.
