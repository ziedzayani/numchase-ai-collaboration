# Rapport de réalisation Claude — US04G-CORR-01, correctif US05A-AMEL-01, lot B US04B-AMEL-01

ID : CLAUDE-20261215-US04G-CORR-01. Date : 2026-12-15. Émetteur : Claude (session gameplay). Destinataires : PILOTE,
VIGIE, ATELIER ; décision : Zied. Type : IMPLEMENTATION + PASSATION. Parent : PILOTE-20261215-PROGRESSION
([fiche](../../user-stories/backlog/US04G-CORR-01.md), [revue V10.93](../../reviews/game-design/2026-12-15-V10.93-PROGRESSION.md)).
Lancement : Zied, 15/12 à 9 h 17 — progression réelle sur la carte après chaque victoire, Digo en pied
(illustration d'origine), correction du risque de perte des cadeaux, vérification du lot B de US04B-AMEL-01 ;
carnet, moteur, règles, ressources et économie préservés ; commits et tests séparés, une recette cumulative.
État : **REVIEW_NEEDED ; trois commits locaux, non poussés ; aucun APK.**

## Base
`main` de numero-en-fuite = `309cdc3` (V10.95/232, vérifié par `git ls-remote` au début). Branche locale
`us-04g-corr-01`. Version inchangée.
| Commit | Objet |
|---|---|
| `de0aac8d52114905d330d6a96205147056bee593` | Correctif US05A-AMEL-01 (droit durable) |
| `68ebb3db8b40eada345341ba657f167beabcf463` | US04G-CORR-01 (carte après victoire, Digo en pied) |
| `acc8e100992f85f6d86850e82163d852383103f9` | US04B-AMEL-01 lot B (Détective contre Fugitif) |

## 1. Correctif US05A-AMEL-01 — constat 4 de la revue V10.93
Confirmé à la lecture : `invGiftEarn` ne regardait pas le résultat de l'écriture ; progression enregistrée puis arrêt
de l'application = droit perdu. Correction : deux essais d'écriture de la réserve ; en cas d'échec, l'identifiant du
droit est **aussi** noté avec la progression (champ `gd` de `numeroEnFuiteTraqueV1`), enregistrée juste après. À
l'enquête suivante (`invGiftReclaim`, avant la livraison) il rejoint la réserve par écriture vérifiée, puis est
retiré de la progression. Garde-fous : identifiants connus seulement ; jamais ajouté s'il est déjà dû ou livré ;
**jamais exporté** (code de sauvegarde et carrière en ligne écrivent `gd` vide) ; **jamais importé** (`gtMerge` ne
garde que celui de ce téléphone). Aucun bonus rétroactif. Gains, prix, limites, format NEF2, transfert : inchangés.
Si les deux écritures (réserve et progression) échouent, rien n'est enregistré du tout : l'enquête se rejoue et le
droit naît alors — pas de perte, pas de doublon.
Tests ajoutés au bloc `US05A-AMEL-01` : écriture de la réserve refusée à la victoire, progression enregistrée,
rechargement de la page, puis livraison unique et annonce ; restauration portant un faux droit : ignoré ; code
exporté puis restauré : aucun droit. Contrat multi-appareils : toujours non couvert (réserve locale au téléphone).

## 2. US04G-CORR-01 — chaque victoire visible sur la carte
- **Après une vraie victoire** (enquête en cours, ni rejouée, ni opération) : le bouton principal de fin devient
  « Suite de l'aventure » (texte existant `gtToMap`, déjà utilisé après l'enquête 10) et ramène au quartier au lieu
  de lancer l'enquête suivante. Résultat, étoiles, récompenses et cadeaux de fin inchangés. Sur la carte : enquête
  gagnée, suivante déverrouillée, compteur réel (1/10…), « ▶ Enquête n » immédiatement utilisable. Rien n'est lancé
  automatiquement. **Coût : un appui de plus par victoire** (1 → 2), à valider par Zied et des novices.
- **Marche** : déclenchée par la progression **enregistrée** (`seen` < enquête en cours − 1, même dossier), lue
  avant que la carte note « vu » — plus par la dernière carte visitée en mémoire. Elle se joue donc après des
  enquêtes enchaînées, une carte jamais ouverte, ou une fermeture de l'application ; une seule fois. Chemin SVG
  existant, 1,5 s, non bloquante ; un nouvel affichage montre l'état final ; « réduire les animations » : Digo est
  déjà arrivé. Pas de marche après une défaite, une enquête rejouée, une simple visite, ni au changement de dossier.
- **Digo en pied** : `gc-digo-file.webp` (226 × 456, illustration d'origine, non modifiée, déjà dans l'APK), affichée
  entière (`contain`, 32 × 64 px), sans arrondi ni recadrage, à gauche de la case. L'autre illustration en pied
  (`gc-digo-hi.webp`) est interchangeable : choix visuel laissé à ATELIER. `hunter-main.webp` reste utilisée ailleurs.
- **Enquête 10** : cérémonie « Affaire classée », coffre, bilan et arrivée dans le quartier suivant inchangés, sans
  marche en double. Défaite : le bouton rejoue l'enquête comme avant.
- Seule règle CSS touchée : `.gt-walker` (taille, image, marge). Aucun cadre, couleur ni carte modifiés.

## 3. US04B-AMEL-01 — vérification du lot B
Inventaire des autres retours de jeu : messages des pouvoirs (`pkMsg_*`, `pkStay_*`, `pkNext_*`), noms des fuites
(`gtMv_*`), gel : déjà en une ligne, sans répétition — rien à réduire. Textes longs restants = règles et
présentations d'opérations, d'événements et de modes, lues une fois : laissées (information utile). Seule répétition
trouvée : la capture ratée du **Détective contre Fugitif** (« Tu as choisi 25, mais ce n'était pas le bon numéro »
sous « RATÉ ! »), alignée sur la phrase unique du lot A (« Avant le changement, il n'était pas au 25. » ; sans
« avant » si le fugitif n'a pas fui). Fuites, rôles et règles de ce mode inchangés. Non revus un à un : écrans de fin
de chaque mode multijoueur et de la Traque Chrono (aucune répétition relevée dans les textes, pas de capture d'écran
systématique) — le lot B reste à valider par ATELIER, je ne le déclare pas clos.

## Tests (Linux, Node 22, Playwright 1.49.1, Chromium headless ; BROWSER / SIMULATION)
| Test | Résultat |
|---|---|
| `npm run check` à chaque commit | 0 erreur |
| Bloc `US04G-CORR-01` : enquêtes 1 à 4 gagnées à la suite (carte, marche unique, compteur, CTA, aucun gain en double) ; marche après rechargement ; rien après défaite, rejeu, visite ; animations réduites ; illustration 226 × 456 entière ; enquête 10 | 5/5 |
| Bloc `US05A-AMEL-01` (avec les 2 vérifications du correctif) | 8/8 |
| Bloc `US04B-AMEL-01` | 3/3 |
| Carnet avant / après (base `309cdc3`) | 128/128 identiques |
| Mêmes parties avant / après (142) | 0 écart |
| **Recette cumulative unique** `npm test` sur les trois commits | production 20/0, images 18/0 ; suite : **8 670 réussies, 6 échecs — aucun dû à ces commits** (détail ci-dessous) |

Les 6 échecs de la recette cumulative :
- **5 échecs présents sur `main` `309cdc3` sans mes commits** (reproduits sur une copie de `main`) : « Mission : À moi
  de jouer ! ouvre l'écran Mode Solo… », le récapitulatif « V8.4… » qui en dépend, « US-ONBOARD-02 : après le
  tutoriel, la première partie est en Facile », et deux « Finitions US 04F, boucle… ». Cause observée pour les trois
  premiers : depuis la V10.94/V10.95 (tutoriel, autre session), JOUER ouvre la fenêtre des prénoms au lieu de lancer
  la partie dans ces scénarios ; cause des deux « Finitions US 04F » non analysée. À traiter par la session qui a livré V10.94/95 ; je n'ai pas touché
  à ces tests.
- **2 échecs Wi-Fi « US 04A lots 8-9 »** : l'intermittent déjà signalé le 14/12 ; bloc relancé seul : 0 échec.
Tests anciens mis au nouveau contrat (pas d'affaiblissement) : US-TRAQUE-02 et US 04 parcours (victoire → carte →
« ▶ Enquête n » au lieu de « Enquête suivante » qui lançait la partie) ; deux attentes du Détective contre Fugitif
(phrase unique).

## Limites
- Rien poussé, aucun APK, version inchangée (10.95/232).
- AC04 non obtenu : pas d'audit 5 tailles × 10 langues. Vérifié seulement par captures et mesures : Digo entier et
  dans la carte en 320×568, 360×640 (arabe), 393×806, 412×870 ; il touche le bord du cercle d'une case voisine en
  320 px (enquêtes 4-5), sans couvrir chiffre, étoiles, cadenas, coffre ni bouton.
- AC05 (5 à 10 novices, durée) et TalkBack, rotation, téléphone : non faits. L'appui supplémentaire est un choix
  d'ergonomie à valider.
- Pas de nouvelle animation de marche image par image (aucun sprite) : Digo glisse le long du chemin avec le léger
  rebond existant.
- Captures navigateur remises à Zied en privé.

## Statut proposé
US04G-CORR-01 : IMPLEMENTED sur `309cdc3` (BROWSER). Correctif US05A-AMEL-01 : IMPLEMENTED. US04B-AMEL-01 lot B :
vérifié avec une correction, non clos. Rien n'est TESTED au sens de la recette physique ni VALIDATED.
Prochaines actions : Zied — autoriser le push, valider l'appui supplémentaire ; session tutoriel — 5 échecs de
`main` ; ATELIER — choix de l'illustration et lot B ; VIGIE — droit durable ; audit d'affichage et APK unique.
Passation : ce fichier, la PR nº 2 du dépôt collaboratif, le bundle privé (branche `us-04g-corr-01`, départ `309cdc3`).
