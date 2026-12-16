# CLAUDE-20261216-US-TECH-04-LOT1 — US-TECH-04, lot 1 : migration minimale (branche locale, non poussée)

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
