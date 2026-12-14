# Rapport de réalisation Claude — US04A-CORR-01 et US-PAUSE-01-CORR-01

ID : CLAUDE-20261214-CORR-01. Date : 2026-12-14. Émetteur : Claude (session gameplay, mission lancée par Zied).
Destinataires : PILOTE, VIGIE, ATELIER ; décision : Zied. Type : IMPLEMENTATION + PASSATION.
Demandes parentes : [PILOTE-20261214-US04A-CORR-01](../CHATGPT_TO_CLAUDE.md) (BUG-019) et
[PILOTE-20261214-PAUSE-CORR-01](../CHATGPT_TO_CLAUDE.md) (BUG-020). Lancements : Zied, 14/12 à 14 h 29 (US04A-CORR-01)
et 15 h 09 (US-PAUSE-01-CORR-01, prioritaire, même livraison cumulative).
État du lot : **REVIEW_NEEDED, base à rebaser** (voir « Blocage de base »).

## Accusé de réception
Fiches lues sur la PR nº 1, branche `docs/pilote-base-2026-12-13` (têtes `d921aa1` puis `16e76bf`) :
[US04A-CORR-01](../../user-stories/approved/US04A-CORR-01.md), [audit PILOTE](../../reviews/game-design/2026-12-14-US04A-CORR-01.md),
[US-PAUSE-01-CORR-01](../../user-stories/backlog/US-PAUSE-01-CORR-01.md), [audit PILOTE](../../reviews/technical/2026-12-14-US-PAUSE-01-CORR-01.md),
AGENTS, CLAUDE, PROTOCOL, WORKFLOW_US, STATUS.json, registres. Portée respectée : aucun push applicatif, aucune CI,
aucune publication, aucun APK publié, carnet non modifié, moteur et règles non modifiés.

## Blocage de base (à arbitrer)
La « dernière base cumulative réelle » est la branche locale `us-04g-theme` de la session 3 (V10.90/227 `e317684`,
puis correctifs ATELIER), **jamais poussée** : le dépôt `numero-en-fuite` ne contient que `main` = `30097522` (V10.89,
226), la référence auditée par PILOTE. L'ordinateur de Zied n'était pas relié à cette conversation. Les deux
corrections sont donc faites sur `30097522`, en commits séparés et conçues pour se replacer facilement : formateur
dans un fichier nouveau (`src/ts/09l-inv-claims.ts`), clés i18n regroupées après `aff_qMultiple_n`, retouches courtes
de `11-view-screens.ts`, `09j-investigation.ts`, `09b-duel.ts`, `07-timers.ts`. US04G touche surtout le CSS et trois
clés i18n : conflits attendus faibles, à vérifier au rebasage. **Statut : IMPLEMENTED sur 30097522, pas sur la
cumulative.**

## Commits applicatifs (locaux, non poussés ; branche `us-04a-corr-01`, départ `30097522`)
| Commit | US | Contenu |
|---|---|---|
| `2655d55f6df7841869487b89519ec317ef6b4744` | US04A-CORR-01 lot A | formateur `invClaim`, 24 clés × OUI/NON + témoignages, 10 langues ; résultat immédiat ; outil d'audit |
| `922fc028d9f608d2c8b5320a21fd66e17fbf4375` | US04A-CORR-01 lot B | rappel de cible (US04F.2), Duel express, témoignages ; bloc de tests `US04A-CORR-01` |
| `334b6f1413ba8a1f498e6095868de0ebe55194fb` | US04A-CORR-01 tests | outils avant / après (mêmes parties ; carnet) |
| `865d6f676c2afa49a7b1b7fe5af32387d3e1bca3` | US-PAUSE-01-CORR-01 | `pauseFlowHeld()` ; bloc de tests `US-PAUSE-01-CORR-01` |
| `698d03c6867c59bf359b76605d61e2605bd2076e` | les deux | fiches internes, FONCTIONNEL, CHANGELOG |
| `9276db7186c8ffc4dd8dd0fbf190e30add62d162` | US04A-CORR-01 lot B, complément | décision de Zied : plus de question ni de OUI/NON sous la preuve |
| `45ccd8505c2efe9d42a88b01ba3ec814ae75951a` | US04A-CORR-01 | documentation de cette décision |

Les fichiers générés (page Android, page autonome, PWA) sont régénérés par `npm run build` dans chaque commit. Version, `NET_PROTOCOL` 26, `FRIEND_ENGINE` 3, `DATA_GEN`,
sauvegardes : inchangés. Bundle git (7 commits) et captures remis à Zied en privé (bundle SHA256
`bf1e5208e3936a63a74865cadbc5736eac0f33fe2a30d6302f159dc45c167429`), aucun code ici.

## US04A-CORR-01 (BUG-019)
**Constat reproduit** (navigateur, base 30097522, Génie 1–50, Lettre secrète, `rr3_1_22`) : titre « NON ! », source,
« Est-il entre 1 et 3, ou entre 22 et 24 ? » ; même chose au rappel de cible (pastille NON). Couverture historique
partielle (6 clés sur 30), pas une régression.

**Correction** : formateur de présentation distinct (`invClaim` / `invClaimOf`) qui ne lit que l'identifiant de la
question (`q.key`, `q.vals`) et la réponse booléenne déjà donnée ; jamais le secret, les possibles ni le texte traduit.
Rien pour une réponse cachée (équipe adverse, copie Wi-Fi), hors investigation, ou pour une ancienne question
(`qLegacy`, format historique conservé). Le formateur du carnet `invAff` est **inchangé** : carnet, mini-carnet,
historique, rejeu (film) et « Pourquoi » gardent leur texte.
- Résultat d'un message, d'une preuve, d'une observation : source « · avant la fuite », puis la phrase seule. Le
  changement de cachette suit, inchangé. **Décision de Zied (14/12, 15 h 27)** après la présentation des témoignages :
  supprimer la question classique et le OUI/NON redondants sous le constat, pour toutes les méthodes ; illustrations,
  logique, déplacement et carnet inchangés ; cadres et thème graphique non touchés (traités plus tard). Fait
  (`9276db7`).
  Exemple : NON → « Le numéro n’est ni entre 1 et 3, ni entre 22 et 24 (bornes incluses). » ; OUI → « Le numéro est
  entre 1 et 3 ou entre 22 et 24 (bornes incluses). »
- Rappel pendant le choix de la cible : « Lettre secrète : <phrase> », sans pastille OUI/NON, « avant » puis « +5 ».
- Témoignages : les deux affirmations, puis « Un seul des deux témoins dit vrai. » ou « Les deux témoins disent vrai,
  ou les deux se trompent. » ; la question « Un seul des deux dit vrai ? » n'est plus écrite ; jamais lequel.
- Duel express : même phrase pour tous les téléphones ; indice classique inchangé (question + pastille).
- Filature, fouille (choix réel, contenu caché, une seule preuve dévoilée), observation (scène + phrase) : contrats
  existants vérifiés, aucune mécanique nouvelle. Tournures : « Le numéro … » (neutre, pas de première personne).
  Négations d'un ET dites par une condition (« Si le numéro est pair, il est inférieur ou égal à k. ») : jamais deux
  conditions fausses imposées.

**Inventaire (AC02)** : 30 clés actives confirmées sur 30097522 (même nombre que l'audit), 10 clés historiques jamais
tirées. Matrice clé × familles × instances × plages × méthodes : [matrice](../../reviews/technical/2026-12-14-US04A-CORR-01-matrice.md).
Éligibilité : message et fouille = toutes les familles du niveau ; observation = zones (`qGreater`, `qLess`,
`qBetween`, `qBetween2`) ; témoignages = `qEvenXorAbove`, `qOneCommon` (Génie) ; les deux clés XOR sont aussi
éligibles en message et fouille et sont couvertes.

## US-PAUSE-01-CORR-01 (BUG-020)
**Constat reproduit** (navigateur, horloge contrôlée, base 30097522, Solo classique Grand, chrono normal) : Pause
90 s = rien ; Pause → film 90 s = fin de temps du tour, fuite (historique +1), **film fermé par l'expiration**, la
partie reste jouable alors que le numéro a été vu (`quitSeen`) ; Défi du jour : sa durée compte pendant le film.
**Correction** : `pauseFlowHeld()` (hors Wi-Fi : film `rpFromQuit` ouvert depuis Pause/Quitter, fenêtre `quit` qui le
suit) ajoutée à `clockHeld()` et à la durée du Défi du jour. `CLOCK_HOLD_MODALS` (partagée avec le réseau) n'est pas
élargie. Le film garde sa propre horloge (`rpSchedule`). Défi chronométré / sans limite et Traque Chrono suspendaient
déjà (règles propres, inchangées) ; Détective contre Fugitif et Duel s'arrêtent déjà sur toute fenêtre. Délai déjà
engagé (capture lancée, fin de temps échue avant la Pause) : appliqué une seule fois, non annulé.

## Tests (environnement : conteneur Linux, Node 22.23.5, Playwright 1.49.1 avec Chromium 158 headless — version
## différente de la 1148 attendue par le paquet, mappée localement ; niveau de preuve BROWSER / SIMULATION)
| Test | Résultat |
|---|---|
| `npm run check` (tsc, fichiers générés, ESLint, Prettier) | 0 erreur, 10 avertissements anciens |
| `tools/us04a-corr-audit.cjs` (couverture, oracle, sens OUI/NON, nombres, langues) | 30/30 clés, 1 431 030 contrôles, 0 écart ; échoue sur la base (formateur absent) |
| Bloc `US04A-CORR-01` (AC01 cas exact OUI/NON +5 et rappel de cible, AC03 méthodes, confidentialité, Duel, AR 320×568, FR 320×568, JA 360×640) | 10/10 |
| Blocs US04A lots 1-2, 3-4, 5-6, 6-7, 8-9, clôture, US04F-2, US03A (ensemble) | 144/144 au 2ᵉ passage ; 1ᵉʳ passage : 2 échecs Wi-Fi lots 8-9 (voir anomalies). Après `9276db7` : lots 3-4, 5-6 et CORR-01 43/43, puis tous repris dans la suite complète (0 échec) |
| `tools/us04a-corr-same.cjs` base vs correction (142 parties, même hasard et horloge ; 31 avec investigations jouées : msg 10, fouille 9, témoins 6, observation 6) | 0 écart (historique, fuites, tours, scores, filets, secret, possibles) |
| `tools/us04a-corr-carnet.cjs` base vs correction (carnet 3 onglets, mini-carnet, journal ; fr, ar, en, ja ; 320×568, 393×806 ; HTML, styles calculés, pixels, états des boutons) | 128/128 identiques (×2 passages) |
| Bloc `US-PAUSE-01-CORR-01` (AC01–AC07, horloge contrôlée) | 6/6 ; **3 échecs sur la base** (preuve que le test détecte BUG-020) |
| Suite complète `npm test` sur `9276db7` (refaite ensuite avec US04B-AMEL-01, voir [son rapport](2026-12-14-CLAUDE-US04B-AMEL-01.md)) : production 20/0, images 18/0, suite Playwright | **8 661 réussies, 1 échec** : US-ECO-01, boutique en 320×568 fr/es, bouton « Acheter » dépassant de 1 px (contrôle déjà signalé intermittent depuis V10.70). Isolé : correction 4 passages sur 5 réussis, base 4/4 ; aucun code ni style de la boutique modifié — à surveiller par VIGIE |
| Audit d'affichage `tools/layout-audit.cjs` | **Non obtenu** : trois lancements sans résultat (10 langues × 5 tailles sans sortie après 1 h 30 ; lancements réduits coupés par une interruption de la session, puis par le passage à US04B-AMEL-01). À refaire au rebasage |

Captures navigateur avant/après (Chromium, pas Android ; les « après » refaites sur le code final) : lettre NON/OUI, rappel de cible, fouille avant choix et
preuve ouverte, observation, témoignages et rappel, arabe 320×568, français 320×568, japonais 360×640 — remises à
Zied en privé (16 PNG, contiennent les illustrations du jeu ; non publiées ici).

## Anomalies, limites et écarts aux critères
- **Base** : pas la cumulative réelle (ci-dessus). Recette finale à refaire après rebasage.
- **APK** : aucun compilé. Un APK sur 30097522 ne serait pas l'APK cumulatif demandé et la V10.90/227 est déjà
  prise par S3. Proposition : versionCode 228 / V10.91 après rebasage sur `us-04g-theme`, sur accord de Zied.
- **Intermittent** : lors d'un passage groupé, 2 vérifications Wi-Fi des lots 8-9 ont échoué (demandes invalides et
  synchronisation des tours) ; non reproduit ensuite (2 passages isolés, 1 groupé sur la correction ; 2 + 1 sur la
  base). Simulation Wi-Fi sensible au temps ; aucun code Wi-Fi modifié. Cas conservé ici pour VIGIE.
- Attentes de tests mises aux nouveaux contrats, sans affaiblissement : lots 3-4 témoignages (constat au lieu de
  « Un seul des deux dit vrai ? », sans la question pxor/one), lots 3-4 observation (texte accessible = phrase de
  preuve, scène toujours décorative et exacte), lot 5-6 (phrase présente, question absente) ; décisions de la fiche
  et de Zied.
- Traductions des 50 nouvelles phrases : relues par Claude seulement, **aucune relecture par locuteur natif** (EN, AR,
  ES, IT, DE, PT, ZH, JA, KO). Les tests prouvent les nombres et le sens logique de la version française, pas le sens
  de chaque langue.
- Filature : présentation vérifiée sur une entrée construite ; aucune filature réelle obtenue dans les parties
  rejouées (fuite cachée rare). Couverture moteur existante (lots 3-4, 5-6).
- Non harmonisés (hors périmètre, à arbitrer) : texte du carnet et de son historique (Q/R pour les 24 clés), « Indice
  clé » de l'écran de capture (ne se présente pas comme une preuve), film (texte du carnet).
- Non fait : Android émulateur ou physique, TalkBack, deux téléphones, humains ; agrandissement et mouvement réduit
  seulement via la suite existante.

## Statuts proposés (pas de validation)
US04A-CORR-01 : REQUESTED → IMPLEMENTED (base 30097522, BROWSER). US-PAUSE-01-CORR-01 : REQUESTED → IMPLEMENTED
(base 30097522, BROWSER). BUG-019 / BUG-020 : corrigés sur 30097522, à confirmer sur la cumulative et sur téléphone.
Aucune des deux n'est TESTED au sens de la recette cumulative ni VALIDATED.

## Prochaines actions
1. Zied : pousser (ou rendre lisible) `us-04g-theme` ; décider de la version (proposition V10.91/228).
2. Claude : rebaser les 5 commits sur la cumulative, relancer audit, blocs ciblés, comparaisons, suite complète,
   audit d'affichage, puis `apk:local` (APK de contrôle unique).
3. VIGIE : revue indépendante ([demande](../REVIEW_REQUESTS.md)) ; ATELIER : rendu des phrases (longueur, hiérarchie,
   RTL) ; locuteurs natifs pour les 9 langues.
4. Recette physique PHY-A07 et cas lettre/preuves sur téléphone de test.

## Passation
Reprise : ce fichier, la branche documentaire `docs/claude-us04a-pause-corr-2026-12-14` (PR vers
`docs/pilote-base-2026-12-13`), et le bundle privé remis à Zied (branche `us-04a-corr-01`, départ `30097522`).
Aucune décision ni travail restant uniquement dans la conversation. La suppression du chat appartient à Zied.
