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
- aucun déploiement réel, aucun passage à Blaze, aucune dépense sans accord ; APK sous 15 Mo ;
- **option « Même enquête pour tous »**, cochée par défaut (demande de 17 h 10, après mon avis ; Zied a précisé
  qu'aucun ancien jeu n'existe sur un appareil).

## Références

- Base : `numero-en-fuite` main `6fa5bead` (V10.98 / 235), inchangée sur GitHub.
- Travail : branche **locale** `us-partage-06-relais`, 7 commits, tête `a9f2cec`, **V10.99 / 236**. **Rien n'est
  poussé** sur le dépôt du jeu (la session n'y a qu'un accès en lecture, et le push applicatif demande un accord
  distinct). Paquet Git remis à Zied : `us-partage-06-relais.bundle`, 384 586 octets, SHA-256
  `ae60f273853c912232e97cc088f0d8170ee0b2451007856f42b10d069eccfd39`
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

**Option « Même enquête pour tous »** (ajoutée le 15/12 à la demande de Zied)
- Case au-dessus du bouton « Jouer cette enquête » du dossier du défi, cochée par défaut : comportement de toujours.
- Décochée : chaque joueur reçoit une autre enquête (autre numéro, autre déroulement) avec les mêmes réglages —
  niveau, tours, règle, titre, investigation. Le lanceur joue la sienne avant d'envoyer.
- **Pas de second tirage** : la graine d'un joueur est calculée à partir de la graine du défi et de l'identifiant
  de son téléphone (celui du Wi-Fi, gardé par le code de sauvegarde). Rouvrir le défi redonne la même enquête, même
  si la liste des défis joués est perdue ; le défi reste noté « joué » dès le départ.
- **Compatibilité** : le choix tient sur un bit libre du NC (16 du 4e signe). Un code créé avant ne l'a jamais et se
  rejoue tel quel ; le NR, `FRIEND_ENGINE`, le relais et les règles Firestore ne changent pas. Le défi gardé, le NR
  et la boîte du relais portent toujours la graine du défi.
- **Équité** : le classement affiche « Enquêtes différentes : mêmes règles, numéros différents ». Limite dite à
  Zied : la difficulté est équivalente en moyenne (mêmes réglages), pas partie par partie ; la chance du tirage
  entre dans le score. Un joueur qui efface les données du jeu change d'identifiant, donc de tirage — comme il peut
  déjà rejouer un défi aujourd'hui.
- 5 textes dans les 10 langues.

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
| Blocs `US-PARTAGE-06` de la suite du jeu (relais simulé ; option « Même enquête pour tous ») | BROWSER | 82 vérifications, 0 échec (42 + 40) |
| Suite complète du jeu, 1er passage (avant le dernier correctif) | BROWSER | 8 717 réussies, **1 échec** : voir « Anomalies » |
| Suite complète du jeu, 2e passage, commit `8877210` (lots 1 et 2, avant l'option) | BROWSER | **8 718 réussies, 0 échec** |
| Suite complète du jeu, 3e passage, tête `a9f2cec` (avec l'option) | BROWSER | **8 756 réussies, 2 échecs**, hors du défi : voir « Anomalies » |
| `npm run check` (types, fichiers générés, ESLint, Prettier) | STATIC | 0 erreur, 10 avertissements (aucun ajouté) |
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
| APK de contrôle V10.99 / 236, signé (clé jetable), commit `a9f2cec` | **12 107 354 octets** (limite 15 000 000) ; SHA-256 `cd42b12e68e51fec14ddd3956410b21d3df3b1568016f401df54f585043e8549` |
| Autorisations | 5, inchangées |
| Rappel : base V10.98 non signée (lot 0) | 12 092 994 octets |
| Réponse REST, boîte de 99 réponses | 10 587 octets ; la plus lourde possible : 14 854 octets |
| 150 écritures simultanées (émulateur) | 99 acceptées à la première passe ; les autres : 409 (à réessayer) ou 403 (pleine) |

L'APK de contrôle n'est pas remis : clé jetable, il ne doit pas être installé par-dessus une version.

## Anomalies et limites

- **Deux échecs au 3e passage de la suite (tête `a9f2cec`), non reproduits** :
  - `US 04A lots 6-7 : Course et Points — chaque joueur a sa proposition au même tour de table…` (bloc
    `US-04A-LOT67`) ;
  - `US-TECH-03 Wi-Fi : champ inconnu dans une structure imbriquée jamais envoyé (restes : « zz6cp,zz6cp »…)`
    (bloc `US-TECH-03-WIFI`).
  Les deux blocs, rejoués seuls trois fois chacun sur le même code, passent (21/0 et 22/0 à chaque fois). Ils
  passaient aussi aux deux passages précédents. Ce sont des tests du Wi-Fi simulé ; le premier touche une zone déjà
  suivie comme intermittente (O-010). Mes changements ne modifient ni l'état envoyé en Wi-Fi ni `NET_PROTOCOL`
  (`friendPrefs` est une préférence locale, jamais envoyée). Je n'ai pas de preuve que ces échecs sont sans lien
  avec la branche : **je ne déclare donc pas la suite verte sur la tête finale**. À faire rejouer par VIGIE.

- **Régression trouvée par la suite complète, corrigée** : mon premier code numérotait « Ami 1 » une réponse sans
  prénom que le jeu nommait « Ami 2 » (test `US-PARTAGE-03`). La numérotation d'origine est rétablie ; le 2e
  passage de la suite, sur le code corrigé, ne compte aucun échec.
- **Option, premier emplacement abandonné** : la case était d'abord dans le dossier, où le bouton du bas la
  recouvrait sur les petits écrans (constaté par capture). Elle est maintenant au-dessus du bouton, visible dans
  les 10 langues en 360 × 640 et 320 × 568 (20 contrôles).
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
- Option « Même enquête pour tous » : à faire relire par PILOTE (équité, libellés) et ATELIER (emplacement de la case).
- Reprise : PR nº 4 de ce dépôt ; dans le jeu, branche locale `us-partage-06-relais` ou son paquet Git ; fiche
  `docs/us/todo/US-PARTAGE-06-classement-partage.md` et `server/relay/README.md` dans cette branche.
- Prochain responsable : Zied (décisions 1 à 5), VIGIE (revue de l'audit et du code), ATELIER (écran du
  classement, état de l'envoi).

## Mise à jour du 15/12/2026 au soir — poussé et fusionné dans main

Sur demande de Zied (« pousse le code et merge vers main ») :
- `main` avait avancé pendant le lot (4 commits d'une autre session, `4600957`, V10.99 / 236, corrections de l'audit
  VIGIE du 15/12). Fusion de `main` dans la branche ; conflits : journal des versions (les deux entrées gardées) et
  pages générées (reconstruites). La branche est renumérotée **V11.00 / 237**.
- Recette sur la tête fusionnée `5b89424` : `npm run check` 0 erreur, 10 avertissements ; page de production 21/0 ;
  images 18/0 ; **suite complète 8 758 réussies, 0 échec** (les deux échecs du passage précédent n'apparaissent pas).
- `main` de `numero-en-fuite` avancé en avance rapide de `4600957` à `5b89424`, puis à **`ced7be7`** (statut de la
  fiche). Branche `us-partage-06-relais` poussée au même commit.
- APK de contrôle V11.00 / 237, clé jetable, commit `ced7be7` : « APK VÉRIFIÉ », **12 107 442 octets**, 5
  autorisations, SHA-256 `fe314188a6f868488818a4bddb58195d337232321fd7c2701f4573ba74e96f2c`. Non remis.
- Le relais reste inactif dans main : aucun projet Firebase n'existe et aucune compilation ne reçoit de projet de
  relais. Les décisions 3 à 5 du tableau ci-dessus restent à prendre.
- Non rejoué après la fusion : les tests en émulateur et JUnit du relais (ni les règles ni le Kotlin n'ont changé ;
  les tests Kotlin de la compilation release sont passés dans `apk:local`).
