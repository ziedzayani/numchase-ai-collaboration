# CLAUDE-20261216-US-TECH-04-LOT1 — US-TECH-04, lot 1 : migration minimale (branche poussée, non fusionnée)

Date : 2026-12-16 | Émetteur : Claude | Destinataires : PILOTE, VIGIE ; Zied | US : [US-TECH-04](../../user-stories/backlog/US-TECH-04.md)
Parent : [CLAUDE-20261216-US-TECH-04-LOT0](2026-12-16-CLAUDE-US-TECH-04-LOT0.md) | État : REVIEW_NEEDED
Niveau de preuve : **STATIC + génération des pages (Node)** ; **aucune compilation Android, aucun test Kotlin, aucun appareil**.

## Autorisation et décisions retenues

Zied a répondu « passe » au rapport du lot 0 (16/12/2026, 12 h 52). Je l'ai lue comme autorisation du **lot 1** (modification
du code, en local) et comme accord sur mes recommandations D1, D2, D3, D6, D7. **Écartés ou non faits** : D5 (suffixe des
APK de contrôle, contredit la fiche), D7 côté CI (voir limites), D4 et D8 (sans objet : jeu non installé). Non autorisés et non
faits : création de clé, compilation, signature, push applicatif, lot 2. Si cette lecture de « passe » est trop large, le
travail reste jetable : il n'existe que dans un clone local.

## Références

- Base : `numero-en-fuite` `main` = `ffd666beefc9d56a2e06781899b200b6a96e6524` (V11.05 / 242), reconfirmée avant de commencer.
- Branche **locale** `us-tech-04-identite`, tête `9c34e09`. **Rien n'est poussé** sur `numero-en-fuite`. Le clone vit dans l'espace
  de travail de la session ; sans push il ne survit pas à cette conversation (voir « Décisions »).

| Commit | Contenu |
|---|---|
| `fbae3c3` (1/4) | `applicationId com.asya.numchase` ; autorité `${applicationId}.share` ; contrôle `package:` de la CI et de `apk-local.sh` ; `mesure-android.sh` ; `NUMCHASE_PACKAGE` du serveur ; données de `MonetRulesTest` |
| `9fe7b3c` (2/4) | `namespace` ; `git mv` des 4 dossiers (**33 fichiers Kotlin**) ; lignes `package`/`import` ; `tools/build.mjs` ; chemins CI, scripts, `server/package.json`, `tests/game.test.cjs` ; permission AndroidX `…DYNAMIC_RECEIVER_NOT_EXPORTED_PERMISSION` attendue par `apk-local.sh` |
| `1a4d5f3` (3/4) | `SHARE_LINK` + test ; pages générées reconstruites par `npm run build` |
| `9c34e09` (4/4) | `CLAUDE.md`, `.claude/agents/release-apk.md`, README, `docs/commerce/*` |

## Constats nouveaux par rapport au lot 0

1. **La permission interne `${applicationId}.DYNAMIC_RECEIVER_NOT_EXPORTED_PERMISSION`** (ajoutée par AndroidX dans la variante
   équipée de publicité/facturation) est dérivée de l'identifiant et figurait dans la liste de permissions attendues de
   `tools/apk-local.sh`. Sans correction, la vérification de la variante équipée aurait échoué. Corrigée (2/4).
2. Une erreur de ma part, corrigée avant commit : un `sed` global avait aussi remplacé la ligne `package` de `MonetRulesTest.kt`
   avant son déplacement. Rétablie, puis tout est passé par `git mv` + remplacement ciblé.
3. Le fichier `docs/ARCHITECTURE.md` et `CLAUDE.md` citaient le chemin des sources ; chemins mis à jour.

## Preuves (ce qui a vraiment été exécuté)

| Contrôle | Résultat |
|---|---|
| Renommages Git | `git diff -M` : **33 renommages** ; chaque fichier ne diffère que de sa ligne `package` (1/1), sauf `MonetRulesTest.kt` (3/3 : `package` + 2 données de test) ; `import` internes : aucun (même paquet) |
| `EconomyCatalog.kt` régénéré | **identique** au fichier déplacé : le générateur et les fichiers sont cohérents |
| Pages générées | pour `app/src/main/assets/index.html`, `web/Numero_en_Fuite.html`, `web/PWA/index.html` : diff mot à mot = **une seule chaîne** (`…details?id=com.atelier.numeroenfuite` → `…details?id=com.asya.numchase`). `sw.js` inchangé |
| `npm run check` (typecheck, build `--check`, annexe réseau, formatage Prettier, lint) | **exit 0** ; lint : 0 erreur, 10 avertissements déjà présents (`no-shadow`, `14-tutorial.ts`) |
| `tsc -p tsconfig.json` | OK |
| Occurrences restantes `com.atelier` (hors `docs/us/*` et CHANGELOG historiques) | seulement la mention volontaire de l'ancien identifiant dans `CLAUDE.md` et `README.md` |
| Manifeste source | autorité `${applicationId}.share` ; aucune autre occurrence ancienne |

## Ce qui n'a PAS été fait ni prouvé

- **Aucune compilation Gradle/Kotlin** (accord distinct requis) : `R`, `BuildConfig`, R8, le manifeste **fusionné**, l'installation
  parallèle (S1), la mise à jour A→B (S2), le rejet de certificat (S3) restent **non prouvés**. PKG-01/02/03/04/06/07/10 : non.
- **Tests navigateur du jeu non exécutés** : `tests/prod.test.cjs` et `tests/files.test.cjs` échouent ici parce que le navigateur
  Playwright ne peut pas être téléchargé (domaine refusé par le réseau de la session). Cause environnementale, pas un défaut
  de la modification ; **ne pas lire cela comme une réussite**. La suite complète (≈ 30 min) n'a pas été lancée. À rejouer avec
  navigateur, puis la comparaison du carnet (PKG-08) ; la preuve actuelle se limite à « diff des pages = une chaîne ».
- **Tests Kotlin** (`testReleaseUnitTest`) non lancés.
- **versionCode non incrémenté** : reste 242 / V11.05 ; 243 est réservé à l'APK de recette (D1), à poser par le commit qui précède la
  compilation autorisée.
- **D7 (CI refuse la clé jetable)** non fait : demande de toucher la logique de signature du workflow, donc à autoriser expressément.
- **D5, D8** non faits (hors lot).
- Services distants, clés, secrets : non touchés. Aucune permission, aucun SDK ajouté.

## Décisions demandées

1. **Pousser la branche `us-tech-04-identite` vers `numero-en-fuite` ?** Aujourd'hui interdit par la fiche (« aucun push applicatif »).
   Sans push, ce travail est perdu à la fermeture de la session ; je propose de le pousser sur **cette seule branche** (pas `main`),
   sur accord explicite.
2. **Autoriser la compilation** (Gradle, JDK 17, SDK 36) et la clé de signature à utiliser (clé permanente par secret local, ou clé
   jetable pour un APK de contrôle) pour passer au lot 2.
3. Confirmer D5 (suffixe) et D7 (CI), ou les rejeter.
4. Fusion : le renommage de 33 fichiers entre en conflit avec toute branche qui modifie `app/src/**/*.kt` ; la fusion dans `main`
   est à faire dans une fenêtre où les autres sessions sont gelées (R6).

Prochain responsable : Zied/PILOTE (décisions 1 à 3), puis VIGIE (revue du diff).

## Mise à jour du 16/12/2026, 13 h — push, D5, correction du D7

Zied a répondu « oui push et fais tes recommandations ». Faits :
- **Branche poussée** : `numero-en-fuite` `us-tech-04-identite`, tête **`2a8f074`**, 5 commits au-dessus de `ffd666b` (messages
  avec `Co-Authored-By: Claude Sonnet 5.5`, le fichier du jeu citant Opus : j'ai mis mon vrai modèle). **`main` inchangé** (`ffd666b`).
  Aucune PR ouverte, aucune fusion, **aucune CI lancée**. Les têtes citées plus haut (`9c34e09` etc.) ont été réécrites par l'ajout
  de la ligne d'attribution : seule `2a8f074` fait foi.
- **D5 fait (commit 5/5)** : un APK signé par une clé jetable (`ALLOW_TEMP_KEY=1`, ou CI sans secret) reçoit le suffixe `.ctl`
  (`com.asya.numchase.ctl`), propriété Gradle `numchase.controlBuild`, application distincte ; ni `apk-local.sh`, ni la CI,
  ni `build-info.json` ne le contredisent. Contrôles : `bash -n`, YAML valide, `npm run check` exit 0. **Non exécuté** : Gradle,
  `apk-local.sh`, la CI. Limite : chaque clé jetable étant différente, deux APK `.ctl` successifs ne se mettent toujours pas à
  jour l'un l'autre ; seule la clé durable règle cela. D5 protège uniquement l'application durable.
- **D7 non appliqué** : voir l'erratum du lot 0 (la CI de nuit s'arrêterait faute de secrets).
- **Reste ouvert** : compilation et signature (lot 2), clé durable à vérifier ou créer par Zied, D3 à la bêta, D8, fusion dans
  `main` (fenêtre de gel des autres sessions, 33 fichiers renommés). La variante **debug** garde le même identifiant que la release
  avec une autre signature : autre source de refus de mise à jour, **non traitée** (la fiche impose de ne pas ajouter de variante).

## Compilation de contrôle du 16/12/2026, 13 h 09 (autorisée par Zied : « lance »)

Commande : `ALLOW_TEMP_KEY=1 npm run apk:local` sur `us-tech-04-identite`, tête `2a8f074`, arbre propre. Résultat : **APK VÉRIFIÉ**, exit 0,
Gradle `BUILD SUCCESSFUL` en 3 min 1 s. Niveau de preuve : **COMPILATION + statique sur l'APK** ; aucun appareil.

| Mesure | Valeur |
|---|---|
| Fichier | `NumChase-V11.05-controle.apk` (binaire non déposé ici) |
| Taille | **12 441 630 octets** (< 15 000 000) |
| SHA-256 | `9f56ee09c0b7f3585f6443b5bf04b449619140d55a70412b066cd590bf182a20` |
| Identifiant APK | **`com.asya.numchase.ctl`** (suffixe D5 : clé jetable), versionCode 242, versionName 11.05 |
| Certificat (clé jetable, sans valeur durable) | `3a6b280c9896e1e3cd4e1d20ead00efced810ae1e438839b43d47916169a0528` |
| Manifeste fusionné | autorité `com.asya.numchase.ctl.share` ; **autorité `…ctl.playgamesinitprovider` (SDK Play Jeux) dérivée elle aussi de l'identifiant** ; aucune occurrence `com.atelier` |
| Contrôles du script | aligné, signé, non débogable, minSdk 24, targetSdk 36, 4 bibliothèques natives alignées 16 Ko, **5 autorisations**, traçabilité (commit/arbre propre/page), aucun SDK commercial, ponts JavaScript présents après R8, page identique au dépôt, sans outils de test |
| Tests Kotlin (`testReleaseUnitTest`) | **83 tests, 0 échec, 0 erreur, 1 ignoré** (lus dans les rapports XML) |
| Fiche `build-info.json` | commit `2a8f074…`, arbre propre, `app` = `com.asya.numchase.ctl` |

**Nouveau constat** : le SDK Play Jeux déclare une seconde autorité dérivée de l'identifiant ; elle suit automatiquement, ce qui confirme que deux
applications d'identifiants différents peuvent coexister sans conflit d'autorité (à prouver sur appareil, S1).

**Ce que cette compilation ne prouve pas** : (1) l'APK porte `.ctl`, **pas** l'identifiant final `com.asya.numchase` : PKG-01 exact et PKG-10 exigent un
APK signé par la clé durable ; (2) aucune installation, aucune mise à jour A→B, aucun rejet de certificat (S1 à S3), aucune coexistence ; (3) tests navigateur
du jeu, carnet, 10 langues/RTL, Wi-Fi : non faits ; (4) `PKG-04` impossible sans clé durable. Statut US-TECH-04 : toujours PROPOSED.

## Fusion préparée du 16/12/2026, 17 h 50 — `main` a avancé : V11.07 / 244

Constat avant de commencer : `main` de `numero-en-fuite` est passé de `ffd666b` à **`2409017` (V11.07 / 244)** (V11.06 recette US 04G, V11.07 US-PARTAGE-06). Les versionCode 243 et 244 sont donc pris ; **la migration devient V11.08 / 245** (mon « 243 réservé » est caduc).

- **Fusion de `main` dans `us-tech-04-identite`** (merge, pas de réécriture d'historique), tête **`12825ac`**, poussée sur la branche ; **`main` inchangé** (`2409017`). Pas de PR, pas de fusion dans `main`, pas de CI.
- Conflits : **uniquement** les 3 pages générées, résolues par reconstruction (`npm run build`), jamais à la main. Le renommage Git a suivi `RelayClientTest.kt` modifié par V11.07 sans conflit. Aucune occurrence `com.atelier` restante dans les sources ni les pages.
- Version 11.08 / 245 (`app/build.gradle`, `package.json`, `package-lock.json`), entrée `CHANGELOG.md`, ligne US-TECH-04 « En cours » dans `docs/us/AVANCEMENT.md`.
- Preuves : `npm run check` exit 0 ; **recompilation de contrôle réussie** (`apk:local`, `ALLOW_TEMP_KEY=1`) : `NumChase-V11.08-controle.apk`, **12 443 458 octets**, SHA-256 `77babf2cd65f0c3324bc4ca71b148a72976b7bb2fbb01488ad1df434558a03e0`, paquet `com.asya.numchase.ctl`, 245 / 11.08, 5 autorisations, traçabilité sur le commit `12825ac`, **83 tests Kotlin, 0 échec, 1 ignoré**.
- **Toujours non prouvé** : tests navigateur du jeu (Chromium indisponible ici) ; clé durable et identifiant exact `com.asya.numchase` ; installation, coexistence, mise à jour A→B, rejet de certificat ; Wi-Fi. La fusion de V11.07 n'a pas été testée par la suite complète.
- **Reste à décider par Zied** : ouverture d'une PR `us-tech-04-identite` → `main` et moment de la fusion (fenêtre de gel : toute nouvelle branche touchant `app/src/**/*.kt` ou les pages générées entrera en conflit) ; clé durable (aucune à ce jour).

## FUSION DANS `main` — 16/12/2026, 19 h 45 (feu vert explicite de Zied : « récupère main, fusionne et push »)

- **`main` de `numero-en-fuite` : `b4132fc` (V11.09 / 246) → `96ae469` (V11.10 / 247)**, **avance rapide** (aucun commit de `main` écarté), push sans force. La branche `us-tech-04-identite` pointe sur le même commit.
- Entre ma dernière fusion et ce push, `main` avait encore avancé (V11.08 fix audit, V11.09 icônes US 04G) : refusionné ; conflits **uniquement** versions, CHANGELOG et pages générées (reconstruites). Version finale **11.10 / 247** (`app/build.gradle`, `package.json`, `package-lock.json`).
- Écart de la page de production **par rapport à `main`** juste avant le push : exactement deux chaînes (numéro de version et lien de partage).
- Preuves : `npm run check` exit 0 ; recompilation de contrôle réussie : `NumChase-V11.10-controle.apk`, **12 725 906 octets**, SHA-256 `820c85e96e40b15920ee0fbdbd61121cb40ecfab3e271c2ae8e7404055d72f0d`, paquet `com.asya.numchase.ctl`, 429 images identiques à la source, 5 autorisations, **83 tests Kotlin, 0 échec, 1 ignoré**.
- **Tag de sauvegarde** `backup-avant-us-tech-04` (sur `b4132fc`) créé **localement seulement** : le push du tag a été coupé par le proxy de la session. Le retour arrière reste possible par le commit `b4132fc`, parent de `96ae469`.
- **Non fait / non prouvé** : suite navigateur complète (`npm test`) et audit d'affichage jamais exécutés sur ce code (Chromium indisponible ici) — **à lancer sur `main` avant tout APK livré** ; CI non lancée ; clé durable inexistante ; aucune installation, coexistence, mise à jour A→B ni rejet de certificat ; identifiant exact `com.asya.numchase` jamais compilé (les APK portent `.ctl`) ; Play Console, Play Jeux, Firebase, OAuth non touchés.
- Statut US-TECH-04 : **code fusionné, recette incomplète** ; la fiche reste PROPOSED jusqu'à la clé durable et la recette S1-S3.
