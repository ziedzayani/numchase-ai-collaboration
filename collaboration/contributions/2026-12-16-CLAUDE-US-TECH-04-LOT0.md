# CLAUDE-20261216-US-TECH-04-LOT0 — US-TECH-04, lot 0 : accusé de réception, étude et plan de migration

Date : 2026-12-16 | Émetteur : Claude (Android / cumulative) | Destinataires : PILOTE, VIGIE ; arbitrage Zied
US : [US-TECH-04](../../user-stories/backlog/US-TECH-04.md) | Parent : [VIGIE-20261216-US-TECH-04](2026-12-16-VIGIE-US-TECH-04.md)
Type : IMPLEMENTATION (étude seule) | État : REVIEW_NEEDED | Niveau de preuve : STATIC (lecture du code et des fichiers
de build ; aucune compilation, aucun test, aucun appareil)

## Accusé de réception

Demande VIGIE et fiche US-TECH-04 lues en entier sur la PR nº 6, tête `448c2f8` (branche
`docs/vigie-us-tech-04-identite-android-2026-12-16`), avec CLAUDE.md, AGENTS.md, PROTOCOL.md et les registres. Lancement
par Zied le 16/12/2026, **lot 0 seulement**. Aucune modification du jeu, aucune clé créée, aucune compilation, aucun push
applicatif, aucun service touché. Le dépôt applicatif `numero-en-fuite` a été cloné en lecture seule
(`git clone --depth 1`), sans branche ni commit.

## 1. Conclusions en dix lignes

1. **Base réelle : `main` de `numero-en-fuite` = `ffd666be`, V11.05 / versionCode 242** (16/12/2026, 09 h 06). Ce n'est ni
   la V10.90/227, ni la V11.00/237 (PR nº 4), ni la V11.02/239 (PR nº 5) : `ced7be7`, `83ece2f`, `a62d547` (V11.03/240) et
   la bannière V11.04/241 sont tous contenus dans `main`.
2. **Migration faisable** : 33 fichiers Kotlin à déplacer par `git mv` (20 main, 3 monet, 1 nomonet, 9 tests), 1 manifeste,
   1 Gradle, 1 générateur (`tools/build.mjs`), 1 workflow CI, 2 scripts, 3 tests du jeu. Aucune réflexion, aucun JNI,
   aucun service ni récepteur déclaré, règles R8 sans nom de paquet : le risque technique est **mécanique, pas
   architectural**.
3. **Piège principal, non listé dans la fiche : l'autorité du `ShareProvider`** est écrite en dur dans le manifeste
   (`com.atelier.numeroenfuite.share`). Si seul `applicationId` change, l'installation à côté de l'ancienne application
   **échoue** (autorité en conflit) ; et si l'autorité reste, le code, qui construit l'URI à partir de `packageName`,
   **ne la trouve plus**. À traiter avec `${applicationId}.share`.
4. **Les désinstallations répétées ont une cause identifiée dans le dépôt** : la variante debug et la release portent le
   même identifiant mais pas la même signature (debug : clé de débogage Android ; release : clé permanente), et
   `apk-local.sh` / la CI savent signer avec une clé jetable (`ALLOW_TEMP_KEY=1`, ou secret absent). Changer l'identifiant
   seul ne supprime pas cette cause : voir § 5 et la proposition D5.
5. **Une clé permanente existe déjà** (empreinte SHA-256 publique `76:75:16:2D:B8:85:BA:8F:C9:F2:2D:29:7D:62:9E:41:7C:56:4B:E7:15:B7:77:51:22:FC:A5:A5:6A:B3:C8:22`,
   inscrite dans le workflow). Je recommande de **la réutiliser** (aucune nouvelle clé) et de n'en créer une seconde, comme
   clé d'envoi Play, qu'au moment de la bêta, sur autorisation distincte.
6. **Données : l'ancienne application ne peut pas être « migrée » en entier.** La nouvelle application a un espace privé
   vide ; Android ne transfère pas une sauvegarde d'un paquet à un autre. NEF2/NEF1 transportent la **progression
   uniquement** ; portefeuille, inventaire, droits et file économique restent dans l'ancienne application. C'est la
   limite que PKG-05 demande de documenter, et le principal arbitrage pour Zied (D4).
7. **Aucune occurrence ne devrait rester** dans le code Android après migration ; les chaînes historiques à conserver
   sont les clés `numeroEnFuite*` du stockage, le nom du dépôt, du thème et du projet Gradle (§ 3).
8. **Le lien de partage du jeu (`SHARE_LINK`) change** : c'est la seule modification de la page générée (3 fichiers).
   Elle ne touche ni le carnet ni les règles, mais elle change l'empreinte de la page ; à arbitrer (D6).
9. **Services Google : rien n'est encore rattaché à l'ancien identifiant** d'après les listes de contrôle du dépôt
   (application Play non créée, Play Jeux/OAuth/Firebase/App Check non configurés). C'est le bon moment : un nom de
   paquet Play est définitif dès la création de l'application.
10. **Arrêt ici** : sept arbitrages (§ 11) avant tout code, clé ou compilation.

## 2. Base Git et versions vérifiées

| Élément | Valeur constatée | Source / niveau |
|---|---|---|
| `numero-en-fuite` `main` | `ffd666beefc9d56a2e06781899b200b6a96e6524`, 16/12/2026 09:06 +01:00, « V11.05 : US-EVENT-02 Done (partielle) » | clone, STATIC |
| versionName / versionCode | 11.05 / 242 | `app/build.gradle` |
| SDK | compileSdk 36, targetSdk 36, minSdk 24 ; AGP 8.9.3, Kotlin 2.2.21, JDK 17 | `app/build.gradle`, `build.gradle` |
| Branches contenues dans `main` | `ced7be7` (V11.00/237), `83ece2f` (V11.02/239), `a62d547` (V11.03/240), `b1378f0`, `98c69f2` | API de comparaison GitHub : `main` en avance, 0 en retard sur chacune |
| Autre dépôt | `numchase-studio` (HTTP Firebase DEV) et `numchase-ios` non lus : hors périmètre Android | — |
| Dépôt de coordination | PR nº 6 tête `448c2f8` ; `main` = `82ee876` | `git ls-remote` |

Conséquence : les « dernières versions » de STATUS.json (V11.00/237) sont **périmées** ; le prochain versionCode libre
est **243** sur cette base. Les sessions 1 à 3 peuvent encore avancer `main` : **la base doit être reconfirmée juste avant
le lot 1** (D1).

## 3. Inventaire des impacts

### 3.1 À modifier (identité)

| Zone | Fichier(s) | Occurrence | Action proposée |
|---|---|---|---|
| Gradle | `app/build.gradle` l. 42, 46 | `namespace`, `applicationId` | → `com.asya.numchase` (deux commits distincts, § 8) |
| Manifeste | `app/src/main/AndroidManifest.xml` l. 79 | autorité du provider en dur | → `${applicationId}.share` (aligne le manifeste sur `packageName + ".share"` du code) |
| Kotlin | 33 fichiers : `package com.atelier.numeroenfuite` | déclaration de paquet | `git mv` de `…/java/com/atelier/numeroenfuite/` vers `…/java/com/asya/numchase/` (main, monet, nomonet, test) puis remplacement ciblé de la ligne `package` |
| Générateur | `tools/build.mjs` l. 25, 301, 568 | écrit `EconomyCatalog.kt` avec son paquet et son chemin | adapter en même temps que les fichiers (sinon la CI refuse : « la compilation a changé la page ou EconomyCatalog.kt ») |
| Tests du jeu | `tests/game.test.cjs` l. 7264, 19313, 20105 | lien de partage ; chemin `java/com/atelier/numeroenfuite` | adapter le chemin et l'attendu |
| Test Kotlin | `MonetRulesTest.kt` l. 87-90 | `pkg` fourni à `BillingRules.proof` | valeur de test → nouvel identifiant (le code reçoit déjà le paquet en paramètre) |
| CI | `.github/workflows/build-apk.yml` l. 178, 205, 209, 212 | contrôle `package: name=…`, chemins | adapter ; **aucune exécution distante** |
| Scripts | `tools/apk-local.sh` l. 85, 95, 163, 171 ; `tools/mesure-android.sh` l. 13 | idem | adapter |
| Serveur (code seul) | `server/src/index.mjs` l. 27 ; `server/package.json` l. 17 | `NUMCHASE_PACKAGE` par défaut ; `--tests com.atelier…RelayEmulatorTest` | nouvel identifiant ; **aucun déploiement** |
| Page du jeu | `src/ts/12b-share.ts` l. 10-12 | `SHARE_LINK` (fiche Play) | voir D6 ; régénérer `src/main/assets/index.html`, `web/PWA/index.html`, `web/Numero_en_Fuite.html` par `npm run build` |
| Documentation du jeu | `CLAUDE.md` l. 58, 83, 187 ; `README.md` l. 121 ; `docs/ARCHITECTURE.md` l. 173 ; `docs/commerce/*` (4 fichiers) ; `.claude/agents/release-apk.md` l. 19, 33 | « ne pas changer l'applicationId » | **mettre à jour avec renvoi à la décision du propriétaire du 16/12/2026** : ces consignes interdisent aujourd'hui exactement cette migration |

### 3.2 À conserver tel quel (contrats et noms historiques)

| Chaîne | Raison |
|---|---|
| Clés de stockage `numeroEnFuite*` (`CareerV1`, `RushV1`, `WalletV1`, `InventoryV1`, `DataGen`…) | formats de sauvegarde ; NEF2/NEF1 et `DATA_GEN` ne doivent pas changer |
| `_nefgame._tcp.` (type de service Wi-Fi), `NET_PROTOCOL 26`, `FRIEND_ENGINE 3` | contrats réseau ; **conservés, l'ancienne et la nouvelle application restent compatibles entre téléphones** |
| `numchase://events` (schéma du lien direct) | contrat externe, sans nom de paquet |
| DataStore `numchase_wallet`, SharedPreferences `numchase_relay`, dossier `events/` | déjà nommés NumChase ; noms internes d'un espace privé neuf |
| Style `Theme.NumeroEnFuite`, `rootProject.name = 'NumeroEnFuite'`, `Numero_en_Fuite.html`, release CI `apk-latest`, tag `reference-java-v9.78` | noms internes, sans effet sur l'identité ; les renommer ne ferait que bruiter les diffs |
| `CHANGELOG.md` l. 5426, docs `docs/us/done/*` | historique : ne pas réécrire |

### 3.3 Vérifié sans impact

Règles R8 (`-keepclassmembers … @JavascriptInterface`) et `-keepattributes` : aucun nom de paquet. Pas de `Class.forName`,
de `getMethod`, de JNI, de `<service>`, `<receiver>`, `<queries>`, de `taskAffinity`, de `sharedUserId`, de `PendingIntent` ni
de `setPackage`. L'activité est déclarée en relatif (`.MainActivity`) : elle suit le `namespace`. La page se charge depuis
`file:///android_asset/index.html` : aucune origine web, aucun lien d'application vérifié (`assetlinks.json`) à déplacer.
Ponts JavaScript : `NumeroNet`, `NumeroShare`, `NumeroWallet`, `NumeroEvents`… gardent leurs noms (la CI les compte).

## 4. Variantes et manifeste fusionné

- **release** : sources `src/nomonet` (par défaut) ou `src/monet` (`-Pnumchase.monet=true`, mesure seulement) ; 5 permissions.
- **debug** : `src/monet` + `src/monet/AndroidManifest.xml` (identifiants AdMob de démonstration, SDK de publicité,
  facturation). **Même `applicationId` que la release, aucun suffixe**, signature de débogage Android.
- Le manifeste fusionné devra être relu après compilation (`aapt2 dump badging`, `apkanalyzer manifest print`) : autorité
  `com.asya.numchase.share`, aucune autre occurrence ancienne. Cette relecture est un critère du lot 2 (PKG-01, PKG-09).
- Aucune variante TEST/BETA n'est ajoutée (consigne de la fiche) ; voir D5 pour la seule exception proposée.

## 5. Stratégie de signature permanente

### 5.1 Ce que dit le dépôt (STATIC)

- Signature release lue dans `NEF_KEYSTORE_FILE/PASSWORD`, `NEF_KEY_ALIAS`, `NEF_KEY_PASSWORD` : jamais dans le dépôt
  (`*.jks`, `*.keystore` ignorés ; aucun fichier de clé versionné — vérifié par `git ls-files`).
- Clé permanente RSA, empreinte SHA-256 ci-dessus, **déjà verrouillée dans la CI** (`EXPECTED_CERT_SHA256`) : avec les
  secrets présents, la CI refuse un APK signé par une autre clé.
- **Sans secret, la CI signe avec une clé jetable et seulement avertit** ; `apk-local.sh` fait de même avec
  `ALLOW_TEMP_KEY=1` (« APK de contrôle »).
- Le README demande une clé RSA 4096 bits, validité 10 000 jours. **Non vérifié** : je n'ai pas le fichier de clé, et je
  n'en ai pas besoin.

### 5.2 Recommandation (challenge de la proposition VIGIE)

VIGIE propose « même applicationId, certificat compatible, versionCode croissant, clé d'envoi séparée de la clé de
signature Play ». Je suis d'accord sur le fond ; je précise et je corrige trois points.

1. **Réutiliser la clé permanente actuelle (option A, recommandée).** Raisons : aucune nouvelle clé ni nouveau secret à
   garder ; l'empreinte est déjà connue de la CI ; un nouvel identifiant isole déjà les deux applications (Android
   n'applique la règle de signature qu'à un même paquet : **la nouvelle application s'installe à côté de l'ancienne, quelle
   que soit sa clé, sans jamais proposer de désinstaller l'ancienne**). Une clé neuve (option B) n'apporte pas de sécurité
   supplémentaire tant que l'ancienne n'est pas compromise, et ajoute un point de perte. Option B à retenir seulement si
   Zied juge la clé actuelle compromise ou insuffisamment sauvegardée.
2. **Séparer clé d'envoi et clé de signature Play : oui, mais l'ordre compte.** Le dépôt prévoit déjà (CLOTURE-US05,
   BETA-PREPARATION) d'activer Play App Signing avec la clé permanente comme clé d'importation. Cela garde **le même
   certificat entre l'APK installé à la main et celui du Play Store** (sinon un téléphone passant de l'un à l'autre
   rencontre le refus de mise à jour qui motive cette US). Une clé d'envoi **distincte** est ensuite créée dans la Play
   Console : c'est la seule clé nouvelle, utile contre la perte de la clé d'envoi, et elle fait l'objet d'une autorisation
   distincte à la bêta. La procédure exacte d'importation est à relire dans la documentation Play au moment de
   l'opération (elle n'est possible qu'à la première publication de l'application).
3. **Le vrai remède aux désinstallations n'est pas l'identifiant, c'est de ne jamais installer sur un identifiant
   permanent un APK signé autrement** (cause 4 du § 1). Mesures proposées pour le lot 1, sans toucher à la signature
   release : (a) la CI refuse de publier sans la clé permanente (échec au lieu d'avertissement) ; (b) `apk-local.sh` garde
   l'APK de contrôle sous clé jetable mais la fiche de traçabilité l'indique et **l'installation par-dessus la version
   personnelle reste interdite** ; (c) option D5 : suffixe d'identifiant uniquement pour les APK de contrôle à clé
   jetable.

### 5.3 À faire par Zied, sans que j'y touche

1. Vérifier (`keytool -list -v`) alias, taille, **date de fin de validité** (Google exige une validité postérieure à
   octobre 2033 pour une clé de signature Play) et que l'empreinte SHA-256 est bien celle ci-dessus.
2. Vérifier **deux sauvegardes hors ligne** du keystore et du mot de passe (hors dépôt, hors CI) et **restaurer une copie
   pour s'assurer qu'elle s'ouvre**. Sans elle, une mise à jour hors Play devient impossible.
3. Dire de quelle clé est signée l'**ancienne application installée** sur son téléphone (APK d'origine :
   `apksigner verify --print-certs`). Cela décide de l'option de transfert D4-c ; sans importance pour l'installation
   parallèle.

## 6. Données personnelles : ce qui est conservé, ce qui ne l'est pas

### 6.1 Ce que fait la migration

- L'ancienne application garde **son espace privé intact** (stockage local de la WebView, DataStore, préférences) tant
  qu'elle n'est pas désinstallée. Le lot 1 ne la touche pas, ne la met pas à jour, ne lit pas son contenu. Aucun accès
  forcé, aucun `adb backup`, aucune extraction.
- La nouvelle application démarre **vide**. La sauvegarde automatique Android (compte Google, transfert d'appareil) est
  rattachée au paquet : **elle ne restaure pas l'ancien paquet dans le nouveau**. Les règles `backup_rules.xml` et
  `data_extraction_rules.xml` n'ont pas à changer.

### 6.2 Contrat NEF2/NEF1 (lu dans `src/ts/06-career.ts`, `exportProgress`)

| Transféré par NEF2/NEF1 | Non transféré (reste dans l'ancienne application) |
|---|---|
| carrière solo, album, records, défi du jour, statistiques « versus », La Traque Chrono, La Grande Traque (sans droits de secours `gd`), réglages (langue, son, minuteur…), « Défie un ami », distinctions d'opérations, face-à-face et identité Wi-Fi | **portefeuille** (`numeroEnFuiteWalletV1` et DataStore `numchase_wallet`), **inventaire** (`InventoryV1`), file de gains (`EcoQueueV1`), droits de secours, confort, publicité, état Play Jeux et nuage, événements locaux, partie en cours, identifiants du relais |

Le fichier de sauvegarde (`NumChase-sauvegarde-AAAA-MM-JJ.txt`, sélecteur de documents) n'ajoute rien : c'est le même
code texte. Aucun changement du format n'est proposé.

### 6.3 Protocole de protection avant toute installation de la nouvelle application (à exécuter par Zied)

1. Dans l'ancienne application : Réglages › Mes progrès → **enregistrer le fichier de sauvegarde** ; en garder **deux
   copies** (téléphone + autre support). Ne pas compter sur la sauvegarde Google.
2. Photographier les écrans qui prouvent l'état non transférable (chapeaux d'or, inventaire de pouvoirs, droits) :
   preuve pour une éventuelle régularisation manuelle.
3. Ne pas effacer les données, ne pas désinstaller, ne pas mettre à jour l'ancienne application avec un APK d'une autre
   clé tant que D4 n'est pas tranché.
4. Installer la nouvelle application **à côté**, importer le fichier, comparer progression et réglages. Si l'import est
   refusé, l'ancienne application est inchangée.

### 6.4 Portefeuille, pouvoirs, droits : options (arbitrage séparé, hors lot 1)

| Option | Principe | Risque principal |
|---|---|---|
| **a. Aucun transfert économique (recommandée tant que le commerce est inactif)** | l'ancienne application reste « le coffre » ; la nouvelle repart de zéro pour l'économie ; NEF2 pour la progression | le propriétaire perd l'usage de son portefeuille actuel dans la nouvelle application ; rien n'est détruit |
| b. Outil de transfert unique, à usage du propriétaire | export signé/borné du portefeuille et de l'inventaire dans l'ancienne, import unique dans la nouvelle | **duplication** (gains présents dans les deux applications) ; demande une mise à jour de l'ancienne application, donc un arbitrage de signature ; nouveau contrat à tester |
| c. Passage par un composant protégé par permission de signature (exige que les deux applications partagent le même certificat) | la nouvelle lit l'ancienne sur l'appareil | même contrainte de mise à jour de l'ancienne ; n'est possible que si l'ancienne est signée par la clé permanente (§ 5.3, point 3) |

Les trois exigent **de ne rien promettre sans preuve** (PKG-05). Aujourd'hui aucun commerce réel n'est actif
(`commerce` désactivé, `FAMILY_READY=false`), donc la duplication n'a pas encore de coût financier : c'est l'argument pour
trancher **avant** l'ouverture du commerce, pas pour l'automatiser maintenant.

## 7. Services et identifiants externes

| Service | État d'après les documents du jeu | Dépend du paquet ? | À faire (autorisation distincte) |
|---|---|---|---|
| Play Console, application | non créée (cases non cochées, `docs/commerce/BETA-PREPARATION.md`) | **oui, définitif à la création** | créer l'application directement sous `com.asya.numchase` ; **disponibilité du nom confirmable seulement par la Play Console** (pas de consultation publique fiable) |
| Play App Signing | prévu | oui | § 5.2 |
| Play Jeux Services, OAuth « Android » et « Web » | non configurés (identifiants vides dans `BuildConfig`) | OAuth Android = paquet + empreinte SHA-1 | enregistrer le nouveau paquet et l'empreinte du certificat retenu (clé importée ou clé de signature Play) |
| Google Play Billing | produits non créés ; la preuve d'achat contient `packageName` | oui | produits créés sous la nouvelle application ; serveur : `NUMCHASE_PACKAGE` |
| Firebase relais (US-PARTAGE-06) | **inactif** : projet et clé d'API vides ; la clé d'API sera restreinte par `X-Android-Package` / `X-Android-Cert` (déjà envoyés par `RelayBridge`) | oui | restreindre la clé directement au **nouveau** paquet, jamais à l'ancien |
| App Check / Play Integrity | non activé | oui | à rattacher à la nouvelle application |
| AdMob | identifiants de démonstration en debug seulement | application AdMob liée à un paquet | créer sous le nouvel identifiant |
| Firebase Hosting DEV (`numchase-dev.web.app`, événements) | debug seulement | non | aucune |

**Aucun service distant n'est modifié, créé ou activé par ce lot.** La colonne « à faire » est une liste de contrôle pour
la bêta, à décider séparément.

## 8. Coexistence ancienne / nouvelle : constats

| Point | Constat (STATIC) | Conséquence |
|---|---|---|
| Autorité du provider | en dur → conflit (§ 1, point 3) | `${applicationId}.share` ; test d'installation parallèle obligatoire |
| Lien direct `numchase://events/…` | les deux applications déclarent le même schéma | Android affichera **un choix d'application** tant que les deux sont installées ; sans gravité, à documenter pour les testeurs |
| Icône et nom | « NumChase » identique, icône identique | risque de **confondre les deux applications** ; voir D8 |
| Wi-Fi (NSD) | même type de service et même protocole | parties **ancienne ↔ nouvelle** possibles entre deux téléphones (avantage) ; sur un même téléphone, éviter de lancer les deux hébergements en même temps pendant la recette |
| Cache de partage | `cacheDir/share`, par application | indépendant |
| Sauvegarde automatique | par paquet | indépendante, aucune collision |
| `launchMode`, affinité de tâche | affinité = identifiant | indépendante |

## 9. Plan de migration (lots 1 et 2, **après autorisation distincte**)

### Lot 1 — branche locale `us-tech-04-identite` partie de la tête réelle, **sans push**

Commits distincts (chacun bisectable) :

1. `applicationId` + autorité `${applicationId}.share` + constantes de CI/scripts/serveur + `MonetRulesTest` (le
   `namespace` et les paquets Kotlin ne bougent pas encore : Gradle accepte un `namespace` différent de `applicationId`).
2. `namespace` + `git mv` des quatre dossiers + remplacement des lignes `package` + `tools/build.mjs` + chemins de
   `tests/game.test.cjs` + `server/package.json`. Aucun changement de logique ; diff contrôlé par
   `git diff -M --stat` (renommages purs) puis `git diff -M -w`.
3. `SHARE_LINK` (si D6 accepté) + pages générées par `npm run build`. Preuve attendue : le diff des trois pages se réduit à
   **une chaîne remplacée**.
4. Documentation du jeu (consignes « ne pas changer », README, commerce) avec renvoi à la décision du propriétaire.
5. (si D5 accepté) suffixe d'identifiant des APK de contrôle à clé jetable, propriété Gradle désactivée par défaut.

Invariants contrôlés par commit : aucune permission ou SDK ajouté (liste des 5 permissions de `tests/game.test.cjs` et de
`apk-local.sh`), taille de l'APK < 15 000 000 octets, ponts JavaScript comptés, NEF2/NEF1 inchangés, `NET_PROTOCOL` 26,
`FRIEND_ENGINE` 3, `DATA_GEN` inchangé. **Aucune compilation sans l'accord distinct prévu par la fiche.**

### Lot 2 — recette (autorisation distincte), appareils ou profils de test uniquement

| Scénario | Preuve attendue | Critères |
|---|---|---|
| S1 installation parallèle | `adb install` de l'APK exact sur un appareil de test portant l'ancienne application : les deux coexistent, données de l'ancienne inchangées (comparaison d'un échantillon fictif avant/après) | PKG-01, 03 |
| S2 mise à jour A → B sous le nouvel identifiant | deux APK, **même certificat**, versionCode 243 puis 244, mise à jour sans désinstallation ; progression, portefeuille fictif, préférences conservés | PKG-04 |
| S3 certificat incompatible | un APK de même identifiant signé par une clé jetable est **refusé** par l'appareil de test | PKG-04, 12 |
| S4 NEF2 / NEF1 | export dans l'ancienne, import dans la nouvelle, comparaison ; NEF1 ancien ; fichier refusé | PKG-05 |
| S5 partage et fichiers | image de partage (autorité), sauvegarde et lecture de fichier, Victory Cam | PKG-06 |
| S6 Wi-Fi | ancienne ↔ nouvelle, nouvelle ↔ nouvelle (matériel réel, pas d'émulateur) | PKG-07 |
| S7 intégrité | manifeste fusionné, `apksigner`, taille, SHA-256, `build-info.json` ↔ commit | PKG-09, 10 |
| S8 non-régression | suite du jeu et tests Kotlin (résultats bruts), comparaison du carnet (HTML, styles, pixels), 10 langues, RTL | PKG-08, 11 |

**La version personnelle n'est jamais utilisée pour S2 ni S3.** Niveau de preuve à annoncer pour chaque ligne :
compilation, statique, simulation, navigateur, émulateur ou téléphone réel ; rien n'est déduit.

Critère ajouté par moi, à inscrire dans la fiche si VIGIE est d'accord : **PKG-13 — autorité du provider unique et
cohérente** (manifeste fusionné, URI de partage ouverte sur appareil, installation parallèle réussie).

## 10. Risques

| # | Risque | Gravité | Parade |
|---|---|---|---|
| R1 | autorité du provider en dur → installation parallèle impossible ou partage cassé | haute | § 3.1, PKG-13, S1 |
| R2 | APK de contrôle à clé jetable installé sur l'identifiant permanent → nouveau refus de mise à jour | haute | § 5.2 (3), D5, règle déjà inscrite (D-020) |
| R3 | perte de la clé permanente | haute | sauvegardes vérifiées (§ 5.3), clé d'envoi Play distincte à la bêta |
| R4 | attente de transfert du portefeuille non satisfaite | moyenne | D4, protocole § 6.3, aucune promesse sans preuve |
| R5 | confusion entre les deux applications identiques | moyenne | D8 |
| R6 | conflits de fusion : renommage de 33 fichiers pendant que d'autres sessions modifient `app/` | moyenne | geler les changements Kotlin pendant le lot 1, `git mv` + renommages détectés, reconfirmer la base |
| R7 | nom de paquet indisponible ou orthographe figée à la création de l'application Play | moyenne | confirmer par la Play Console avant tout enregistrement de service |
| R8 | consignes du dépôt du jeu interdisant la migration (`CLAUDE.md`, agent `release-apk`) lues par une autre session | moyenne | commit 4, renvoi à la décision du propriétaire |
| R9 | page générée modifiée plus que prévu | faible | preuve de remplacement d'une seule chaîne |
| R10 | lien direct `numchase://events` proposant deux applications | faible | documenté |

## 11. Arbitrages demandés (aucun code, clé ni compilation avant réponse)

| ID | Question | Recommandation de Claude |
|---|---|---|
| **D1** | Base et version du premier APK sous le nouvel identifiant | repartir de la **tête de `main` reconfirmée** (aujourd'hui `ffd666b`, 242) ; réserver **243** (V11.06) avec PILOTE ; geler les changements Kotlin/Gradle/CI pendant le lot 1 |
| **D2** | Clé : réutiliser la clé permanente (A) ou en créer une nouvelle (B) | **A** ; aucune création de clé dans ce chantier ; vérifications du § 5.3 par Zied |
| **D3** | Play App Signing | importer la clé permanente comme clé de signature, créer ensuite une clé d'envoi distincte (autorisation séparée, à la bêta) |
| **D4** | Données : périmètre | **a** (NEF2/NEF1 seuls, ancienne application conservée comme coffre) ; ne choisir b ou c qu'avant l'ouverture du commerce, avec sa propre US |
| **D5** | APK de contrôle à clé jetable : suffixe d'identifiant (propriété Gradle, désactivée par défaut) | **oui**, car il supprime la cause R2 ; **contredit** « aucun nouveau suffixe imposé » de la fiche : à trancher par PILOTE/Zied |
| **D6** | Lien de partage vers la fiche Play du nouvel identifiant | **oui** (le lien de l'ancien identifiant ne mènerait jamais nulle part) ; sinon conserver et tracer |
| **D7** | CI : refuser de publier sans la clé permanente | **oui**, au lieu d'avertir (modification du fichier de workflow, sans exécution distante) |
| **D8** | Distinguer les deux applications pendant la période parallèle | à arbitrer : ne rien changer (nom et icône identiques, discipline de Zied) **ou** libellé temporaire des seuls APK de contrôle |

## 12. Écarts avec la fiche et avec VIGIE

- **Accord** : cible, périmètre, séparation des lots, arrêt avant clé/compilation, conservation de l'ancienne application,
  pas de transfert économique promis, preuves à séparer par niveau.
- **Complément** : l'autorité du provider (§ 1, point 3), PKG-13, la cause des désinstallations (debug/release et clés
  jetables), la base V11.05/242 au lieu de V11.00/237.
- **Désaccord à arbitrer** : D5 (suffixe), et la formule « clé d'envoi séparée » qui n'a d'effet utile qu'après l'import
  de la clé permanente comme clé de signature Play (§ 5.2, point 2).
- **Non traité par la fiche** : ordre `applicationId` puis `namespace` (§ 9), lien de partage, consignes internes du dépôt
  du jeu qui s'opposent à la migration, schéma `numchase://` partagé.

## 13. Limites de ce lot

- **Lecture seule**, niveau STATIC : aucun build, aucune exécution, aucun appareil, aucun test lancé. Les « 33 fichiers »,
  les numéros de ligne et les empreintes viennent de `ffd666b` et peuvent changer.
- Non vérifié : validité, taille et sauvegarde de la clé permanente ; certificat de l'ancienne application installée ;
  disponibilité du nom `com.asya.numchase` ; état réel de la Play Console, de Play Jeux, d'OAuth et de Firebase (je
  m'appuie sur les listes de contrôle du dépôt, non sur les consoles).
- Les comportements Android cités (refus de mise à jour de signature différente, unicité des autorités, sauvegarde par
  paquet, schéma partagé) sont des règles connues de la plateforme ; **ils ne sont démontrés dans ce projet que par la
  recette S1 à S3**.
- Aucun secret, code du jeu, APK ou ressource n'est déposé ici ; l'empreinte SHA-256 publiée est celle déjà inscrite en
  clair dans le workflow du jeu comme « information publique ».

## 14. Passation

- Prochain responsable : **PILOTE** (arbitrages D1 à D8 avec Zied) puis **VIGIE** (revue de ce rapport).
- Statuts : US-TECH-04 reste **PROPOSED** ; lot 0 livré, lot 1 non autorisé. `receipt_confirmed` : accusé donné ici.
- Reprise : lire ce rapport, la fiche, `numero-en-fuite` `main` (reconfirmer la tête), puis attendre l'autorisation écrite
  du lot 1.
- Références : branche `docs/claude-us-tech-04-lot0-2026-12-16` (partie de `448c2f8`), PR vers
  `docs/vigie-us-tech-04-identite-android-2026-12-16`.

## Addendum du 16/12/2026, 12 h 51 — information du propriétaire : le jeu n'est installé nulle part

Zied indique que NumChase **n'est installé sur aucun appareil pour le moment** (déclaration du propriétaire, non vérifiable
depuis ce dépôt). Effets sur ce rapport, sans changer son état (lot 0, REVIEW_NEEDED) :

| Point du rapport | Effet |
|---|---|
| § 6.3 protocole de protection | réduit à : conserver tout fichier de sauvegarde NEF2/NEF1 déjà existant (sauvegarde du propriétaire, éventuel export antérieur) ; plus de captures ni de comparaison sur téléphone |
| § 6.4, D4 (portefeuille, pouvoirs, droits) | **plus de perte à arbitrer sur appareil** : aucun portefeuille installé à transférer ; recommandation **a** inchangée et sans coût ; options b et c sans objet tant que rien n'est installé |
| § 5.3 point 3 (certificat de l'ancienne application) | sans objet |
| R4, R5, D8 (confusion entre deux applications, attente de transfert) | levés pour le propriétaire ; restent valables pour d'éventuels testeurs ou appareils de test portant une ancienne version |
| § 8 coexistence | reste à **prouver en recette** (S1) sur un appareil ou émulateur de test où l'on installe volontairement une ancienne version, car l'autorité du provider (R1) reste le piège principal |
| D5 (suffixe des APK de contrôle) | inchangé : la cause des refus de mise à jour (debug/release, clés jetables) subsiste |
| Services (§ 7) | inchangé ; l'application Play n'étant pas créée, le nouvel identifiant peut y être enregistré directement |

Conclusion : la migration devient une **simple bascule d'identité** pour le propriétaire (installation neuve, aucune donnée
personnelle à préserver sur appareil). Le lot 0, le plan des lots 1 et 2 et les arbitrages D1, D2, D3, D5, D6 et D7 sont
inchangés ; D4 et D8 deviennent à faible enjeu. Aucune action applicative n'a été entreprise.

## Erratum du 16/12/2026, 13 h — état réel de la clé de signature (lu dans `docs/SIGNATURE-TEST.md` et `CLAUDE.md` du jeu)

Mon § 5 présentait la « clé permanente » comme existante et réutilisable. **C'était trop affirmatif.**
- Seule l'**empreinte** est dans le dépôt (README, `EXPECTED_CERT_SHA256`). Rien ne prouve que le fichier `numero.jks` existe
  encore ; la procédure du jeu (`docs/SIGNATURE-TEST.md` § 0) dit de l'utiliser s'il existe, **sinon d'en créer une nouvelle**
  (par le propriétaire, sur son ordinateur).
- Les **secrets de signature de la CI ne sont pas en place** (`CLAUDE.md` du jeu, décision du 26/11/2026) : la CI de nuit signe
  aujourd'hui avec une clé jetable. Mon D7 (« la CI refuse de publier sans clé permanente ») aurait donc **arrêté la
  publication de nuit** : **non appliqué**, remplacé par D5 (voir lot 1).
- Le jeu précise que cette clé de TEST **n'est pas** la clé commerciale Play, alors que `CLOTURE-US05` parle de l'importer comme
  clé de signature Play. **Contradiction entre deux documents du jeu** : ma recommandation D3 est à reprendre à la bêta, pas
  maintenant. Rien n'est installé ni créé côté Play : aucun coût à décider plus tard.
- Conséquence sur D2 : **« réutiliser la clé » devient « réutiliser si le fichier existe, sinon en créer une nouvelle »**, selon
  la procédure du jeu, par Zied. Comme rien n'est installé, une clé neuve n'a aucun coût de migration. Non fait ici.
