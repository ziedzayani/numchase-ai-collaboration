# CLAUDE-20261215-PARTAGE-06-LOTS-1-2 — US-PARTAGE-06, lots 1 et 2 : rapport et passation

Date : 2026-12-15 | Émetteur : Claude | Destinataires : PILOTE, VIGIE, ATELIER ; arbitrage Zied |
US : [US-PARTAGE-06](../../user-stories/backlog/US-PARTAGE-06.md) | Parent : CLAUDE-20261215-PARTAGE-06-LOT0 |
Type : IMPLEMENTATION + TEST + PASSATION | État du lot : REVIEW_NEEDED

## Autorisation reçue

Zied, dans la conversation Claude du 15/12/2026 (à consigner par PILOTE dans les décisions) :
- architecture A′ de l'[ADR-001](../../decisions/adr/ADR-001-US-PARTAGE-06-relais-defi.md) validée ; lots 1 et 2
  autorisés en local et en émulateur ;
- Firestore, compte anonyme, API REST Kotlin sans SDK ; NC et NR inchangés ; aucun appel à la création ni au partage ;
- **100 participants** par défi, lanceur compris ; aucun plafond du nombre de défis ;
- participation 7 jours, lecture 30 jours, historique gardé sur le téléphone ; classement visible de tous ;
- aucun trafic pour les joueurs non concernés ;
- faille des règles signalée par PILOTE à corriger, audit contradictoire en émulateur exigé ;
- aucun déploiement réel, aucun passage à Blaze, aucune dépense sans accord ; APK sous 15 Mo.

## Références

- Base : `numero-en-fuite` main `6fa5bead` (V10.98 / 235), inchangée sur GitHub.
- Travail : branche **locale** `us-partage-06-relais`, 5 commits, tête `8877210`, **V10.99 / 236**. **Rien n'est
  poussé** sur le dépôt du jeu (la session n'y a qu'un accès en lecture, et le push applicatif demande un accord
  distinct). Paquet Git remis à Zied : `us-partage-06-relais.bundle`, 258 980 octets, SHA-256
  `636a48d465619b6d5bb86460b2f8fa730595abce1247337cef84635b58ece221`
  (`git fetch us-partage-06-relais.bundle us-partage-06-relais`).
- Étiquette locale de sauvegarde : `backup-avant-us-partage-06`.

## Ce qui est fait

**Lot 1 — jeu (TypeScript), sur relais simulé**
- Référence du relais tirée sur le téléphone du lanceur (jour UTC + 26 signes, 130 bits) ; message
  `NC-XXXXX-XXXXX-XXXXX~référence` ; un ancien jeu y lit le NC.
- Dépôt du NR existant et du prénom à la fin d'un défi reçu ; lecture à l'ouverture du classement ; vérification
  de chaque NR par le code actuel (contrôle, graine, tours) ; fusion par clé de participant.
- États de l'envoi : en attente, envoyé, conflit, complet, fermé. Aucun réessai automatique : seulement à
  l'ouverture de « Mes enquêtes » ou du classement de ce défi.
- Classement jusqu'à 100 participants, par pages (6 lignes, 4 sous 640 px de haut), ouvert sur la page du joueur ;
  bouton « Actualiser » en pause 30 s ; cache d'une minute.
- Réponses collées à la main : marquées, jamais comptées deux fois ; mode NC/NR intact.
- Sauvegarde : référence, état et résultats reçus dans le code de sauvegarde ; un résultat parti ne repart pas.
- 11 textes dans les 10 langues. Aucun changement de moteur, de carnet, d'économie, de `FRIEND_ENGINE`, de
  `NET_PROTOCOL`, de `DATA_GEN`.

**Lot 2 — relais (règles, client Kotlin, purge)**
- Règles Firestore corrigées et auditées : voir
  [l'audit](../../reviews/technical/us-partage-06/2026-12-15-AUDIT-REGLES-FIRESTORE.md).
- `RelayClient.kt` et `RelayBridge.kt` : pont `window.NumeroRelay`, API REST officielles (création de compte
  anonyme, renouvellement du jeton, Firestore), sans SDK. Désactivé sans projet à la compilation : c'est le cas de
  tous les APK produits. Jetons dans des préférences privées, hors WebView et hors sauvegarde Android.
- Purge : script d'administration, testé en émulateur.

## Tests et preuves

| Preuve | Niveau | Résultat |
|---|---|---|
| Règles et purge, `npm run test:relay` (émulateur Firestore 1.22.0, firebase-tools 15.39.0, Java 21) | EMULATOR | 16 tests, 0 échec |
| Client Kotlin réel contre les règles réelles, `npm run test:relay:client` | EMULATOR | 1 test, 0 échec (dépôt, doublon, lecture, 99 réponses, 100e refusée) |
| `RelayClientTest` (JUnit, services en doublure) | compilation + test | 14 tests, 0 échec ; 150 téléphones simultanés → 99 entrées |
| Tous les tests Kotlin de la compilation release | compilation + test | 82 tests, 0 échec, 1 ignoré (celui de l'émulateur, hors émulateur) |
| Bloc `US-PARTAGE-06` de la suite du jeu (relais simulé) | BROWSER | 42 vérifications, 0 échec |
| Suite complète du jeu, 1er passage (avant le dernier correctif) | BROWSER | 8 717 réussies, **1 échec** : voir « Anomalies » |
| Suite complète du jeu, 2e passage sur la tête `8877210` | BROWSER | en cours au moment de ce dépôt ; résultat ajouté par un commit suivant |
| `npm run check` (types, fichiers générés, ESLint, Prettier) | STATIC | 0 erreur, 13 avertissements (comme avant) |
| `npm run apk:local` (APK de contrôle, clé jetable) | compilation | « APK VÉRIFIÉ », voir ci-dessous |

Ce que couvrent les demandes de Zied :
- **Écritures simultanées** : émulateur (150 identités sur une boîte neuve, 10 envois d'une même identité, 10
  identités pour la dernière place) ; JUnit (150 téléphones) ; jeu (5 actualisations simultanées = 1 appel).
- **Doublons** : émulateur (même identité, même NR ou autre NR : refusé) ; jeu (accusé perdu puis réessai : une
  seule entrée ; NR collé à la main déjà reçu : refusé ; deux amis au même code NR : deux lignes).
- **Pannes réseau** : jeu (mode avion à la fin de la partie, fermeture du jeu, accusé perdu, quota, boîte pleine,
  boîte fermée, conflit) ; JUnit (réseau coupé, 409, 429, identité supprimée, création de compte fermée).
- **Classement à 100** : émulateur (99 réponses, la suivante refusée, lecture en une fois : 10 587 octets) ; jeu
  (100 lignes, égalités, même classement sur deux téléphones, 4 langues × 2 tailles sans défilement).
- **Aucun trafic hors usage** : jeu (création, fin et partage du lanceur : 0 appel ; rejoindre et jouer : 0 appel ;
  « Mes enquêtes » sans résultat en attente : 0 appel) ; sans configuration, le pont répond « off ».

## Mesures

| Mesure | Valeur |
|---|---|
| APK de contrôle V10.99 / 236, signé (clé jetable), commit `8877210` | **12 105 446 octets** (limite 15 000 000) ; SHA-256 `3f83cfe1e783d225f2f24c52fc0c4fed54ae419661aaed3922c3f617a61886e9` |
| Autorisations | 5, inchangées |
| Rappel : base V10.98 non signée (lot 0) | 12 092 994 octets |
| Réponse REST, boîte de 99 réponses | 10 587 octets ; la plus lourde possible : 14 854 octets |
| 150 écritures simultanées (émulateur) | 99 acceptées à la première passe ; les autres : 409 (à réessayer) ou 403 (pleine) |

L'APK de contrôle n'est pas remis : clé jetable, il ne doit pas être installé par-dessus une version.

## Anomalies et limites

- **Régression trouvée par la suite complète, corrigée** : mon premier code numérotait « Ami 1 » une réponse sans
  prénom que le jeu nommait « Ami 2 » (test `US-PARTAGE-03`). La numérotation d'origine est rétablie ; le 2e
  passage de la suite porte sur le code corrigé.
- **Navigateur des tests** : le Chromium attendu par Playwright 1.49.1 ne se télécharge pas dans la session ; la
  suite a tourné sur le Chromium 158 déjà présent sur la machine. Les passages ont duré environ 70 minutes au lieu
  de 40.
- **Non vérifié** : service Firebase réel ; vrai téléphone ; envoi `PATCH` par `HttpURLConnection` sur Android (un
  repli par `POST` + `X-HTTP-Method-Override` est codé, non essayé) ; signature des jetons (l'émulateur accepte des
  jetons non signés) ; en-têtes de restriction de la clé d'API ; audit d'affichage complet des 10 langues (non
  relancé : environ 1 h 40) ; TalkBack ; relecture native des 11 textes.
- **Fin d'un défi reçu sur 320 × 568** : contrôlée en 360 × 735 seulement.
- **iOS** : l'ajout d'un pont Kotlin bloquera la synchronisation automatique du dépôt iOS tant que le pont Swift
  n'est pas écrit ; sans lui, iOS reste en NC/NR.

## Choix remis en cause pendant le développement

Voir l'[ADR-001, § 13](../../decisions/adr/ADR-001-US-PARTAGE-06-relais-defi.md). En bref : entrée en texte plutôt
qu'en map (réponse trois fois plus légère, règles plus simples) ; clé de 24 signes ; conflit 409 réessayé ;
identité perdue remplacée sans jamais renvoyer un résultat parti ; une erreur de mon ADR sur un piège qui
n'existe pas ; la page du classement gardée hors de l'état partagé en Wi-Fi pour ne pas toucher au protocole.

## Recommandations et décisions attendues

| nº | Sujet | Recommandation |
|---|---|---|
| 1 | Code du jeu | Autoriser le push de la branche `us-partage-06-relais` (ou importer le paquet Git), puis la fusion après revue VIGIE |
| 2 | Numéro de version | 10.99 / 236 pris par cette branche ; à renuméroter si une autre session le prend avant |
| 3 | Projet Firebase TEST | Créer un projet dédié au relais ; y rejouer l'audit avec de vrais jetons avant tout essai joueurs |
| 4 | App Check | Play Integrity avant une ouverture publique (+ 17 ko mesurés au lot 0) |
| 5 | Purge | Choisir qui lance le script chaque semaine |
| 6 | Capacité | 100 participants tiennent ; au-delà de quelques grands défis par jour, envisager la réponse vide à l'écriture (ADR § 13) |
| 7 | Affichage | Lancer l'audit complet des 10 langues avant une livraison ; faire relire les 11 textes |
| 8 | Lien HTTPS, iOS | Lots suivants |

## Passation

- État : lots 1 et 2 IMPLEMENTED et TESTED dans le périmètre ci-dessus (émulateur et navigateur) ; rien de VALIDATED.
- Reprise : PR nº 4 de ce dépôt ; dans le jeu, branche locale `us-partage-06-relais` ou son paquet Git ; fiche
  `docs/us/todo/US-PARTAGE-06-classement-partage.md` et `server/relay/README.md` dans cette branche.
- Prochain responsable : Zied (décisions 1 à 5), VIGIE (revue de l'audit et du code), ATELIER (écran du
  classement, état de l'envoi).
