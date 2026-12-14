# Rapport de réalisation Claude — US04B-AMEL-01, lot A

ID : CLAUDE-20261214-AMEL-01. Date : 2026-12-14. Émetteur : Claude (session gameplay). Destinataires : PILOTE, VIGIE,
ATELIER ; décision : Zied. Type : IMPLEMENTATION + PASSATION. Parent : PILOTE-20261214-US04B-AMEL-01.
Lancement : Zied, 14/12 à 22 h 02 (« réduis les textes répétitifs sur tous les écrans de jeu », informations,
précision et chronologie gardées ; ni cadres, ni thème, ni carnet, ni règles).
État : **lot A fait, lot B non fait ; REVIEW_NEEDED ; base à rebaser.**

## Accusé de réception et coordination
[Fiche](../../user-stories/backlog/US04B-AMEL-01.md) lue sur la PR nº 1 (tête `dd5ffd8`), ainsi que la
[revue PILOTE des témoignages](../../reviews/game-design/2026-12-14-US04A-CORR-01-TEMOIGNAGES.md).
- La recette de US04A-CORR-01 et US-PAUSE-01-CORR-01 était terminée (suite complète passée, voir leur
  [rapport](2026-12-14-CLAUDE-US04A-CORR-01-PAUSE-CORR-01.md)) : rien n'a été interrompu, sauf l'audit d'affichage,
  qui n'avait produit aucun résultat (voir limites).
- Même branche locale `us-04a-corr-01`, à la suite des deux corrections, un commit distinct : les trois US forment
  une seule livraison cumulative. Même blocage de base : travail sur `30097522` (V10.89), la cumulative
  `us-04g-theme` n'étant pas sur GitHub.
- Réponse à REVIEW-PILOTE-20261214-TEMOIGNAGES : la réserve (question technique et NON redondants) est levée par le
  commit `9276db7` de US04A-CORR-01, sur décision de Zied, pour toutes les méthodes ; les deux polarités sont
  testées. Aucun second formateur n'a été créé pour US04B-AMEL-01.

## Commit applicatif (local, non poussé)
`6a3025a` — US04B-AMEL-01 lot A. Fichiers : `src/ts/11-view-screens.ts` (`resultView`, `lastClueView`), 10 fichiers
i18n (8 clés de présentation nouvelles), tests, CHANGELOG, FONCTIONNEL, pages générées. Aucun fichier CSS, aucune
image, aucun fichier du carnet, du moteur ou du réseau.

## Inventaire avant / après (AC01, AC02) — mêmes états, français, Chromium 393×806
Mots visibles de la carte de résultat, hors en-tête, scène et bouton.
| État | Avant (30097522) | Après | Mots |
|---|---|---|---|
| Cas Port de Zied : La Grande Traque, Le Port, tour 2/12, tentative 2 ratée, +1 | Oups ! · RATÉ ! · Tu as choisi 2, mais ce n'était pas le bon numéro. Avant le changement, il n'y était pas. La traque continue ! · Changement de cachette ! | Oups ! · RATÉ ! · Avant le changement, il n'était pas au 2. · Changement de cachette ! | 26 → 13 (−50 %) |
| Raté, fugitif retenu (gel) | … mais ce n'était pas le bon numéro. La traque continue ! · Tour gelé : … | Il n'est pas au 2. · Tour gelé : le numéro recherché reste le même, ce tour ne compte pas. | 29 → 20 (−31 %) |
| Filet vide, +1 | Rien dans le filet 3·4. Avant le changement, il n'y était pas. La traque continue ! | Avant le changement, il n'était pas dans le filet 3·4. | 21 → 16 (−24 %) |
| Temps du tour écoulé | Le temps est écoulé : ce tour est perdu (0 point). Le numéro à trouver change ! · Changement de cachette ! | Temps écoulé : tour perdu (0 point). · Changement de cachette ! | 21 → 12 (−43 %) |
| Temps de la question écoulé | Pas de question à temps : pas d'indice, mais le numéro à trouver a changé. · Changement de cachette ! | Pas de question à temps : pas d'indice. · Changement de cachette ! | 19 → 12 (−37 %) |
| Solo classique, raté, +1 | (comme le Port) | (comme le Port) | 27 → 14 (−48 %) |
| Défi, raté | … mais ce n'était pas le bon numéro. · Ton score −20 points | Avant le changement, il n'était pas au 2. · Ton score −20 points | 21 → 18 (−14 %) |
| Rappel de l'indice pendant le choix de la cible | NON ! · Est-il entre 22 et 28 inclus ? · L'indice concerne le numéro à trouver avant le changement. · puis +2 | NON ! · Est-il entre 22 et 28 inclus ? · avant la fuite · puis +2 | 18 → 12 (−33 %) |
| Question classique (résultat) | OUI ! / NON ! · énoncé entier · Changement de cachette ! · exemple de boucle · L'indice concerne le numéro à trouver avant le changement. | inchangé (fiche, règle 4) | 21 → 21 |
| Capture réussie, filet réussi | étoiles, points, bonus, coup décisif | inchangé (émotion et gains, règle 6) | — |

Faits obligatoires, avant et après : numéro ou filet exact tenté ; résultat ; moment (« avant le changement » si et
seulement si le fugitif a bougé ensuite — sinon présent, sans suggérer une fuite) ; pénalité réelle du Défi (jeton
« Ton score », libellé repris mot pour mot de l'ancienne phrase dans chaque langue) ; raison d'un fugitif retenu ;
fuite publique (ligne de la fuite et scène, inchangées) ; action suivante (bouton inchangé). Supprimé : seulement
des répétitions — l'encouragement « La traque continue ! », « Tu as choisi… mais ce n'était pas le bon numéro »
(redit par le titre RATÉ ! et la phrase datée), « Le numéro à trouver change » (redit par la ligne de la fuite juste
dessous), la phrase longue du rappel (le repère court « avant la fuite » reste, la phrase entière reste sur l'écran
de réponse). Aucune phrase ne dit que le numéro visé reste impossible après la fuite ; aucune direction, distance ni
destination ; aucun calcul des suspects.

## Non modifié, et pourquoi
- **Cadres, thème, illustrations** (consigne de Zied) : le bandeau « Oups ! / Bravo ! », Digo présent à la fois dans
  la scène et dans la carte, le cadre « Changement de cachette ! ». Ce sont des éléments graphiques ; la fiche les
  cite comme doublons — **à arbitrer au « deuxième temps » annoncé par Zied**.
- Ligne de la fuite (fuites nommées, techniques de quartier, exemples de boucle) : règles utiles, rendus multiples.
- « Tu gardes ton tour ! » après un indice : utile à plusieurs ; non retiré en solo faute d'arbitrage.
- Carnet, mini-carnet, historique, film, « Pourquoi », tutoriel, menus, boutique, textes légaux : hors périmètre.
- Clés d'origine (`missDesc`, `missClue`, `missGoOn`, `turnTimeoutDesc`…) : conservées, encore utilisées par le
  Détective contre Fugitif ; rien de partagé avec le carnet n'a changé.

## Lot B — non fait
Pouvoirs (états, activation), opérations spéciales, fuites complexes, fins de partie, variantes à plusieurs (Duel,
Équipes, Détective contre Fugitif, Atelier, Défie un ami), Traque Chrono, événements : inventaire et réduction à
faire. Les investigations sont couvertes par US04A-CORR-01. « Tous les écrans de jeu » n'est donc **pas** atteint.

## Tests (Linux, Node 22.23.5, Playwright 1.49.1, Chromium 158 headless ; niveau BROWSER / SIMULATION)
| Test | Résultat |
|---|---|
| `npm run check` | 0 erreur |
| Bloc `US04B-AMEL-01` : capture ratée, filet vide, gel, temps du tour, temps de la question, question et rappel ; 10 langues × Solo et Défi ; faits, pénalité, ordre résultat → fuite | 3/3 |
| Blocs US04F-1 à 4, finitions 04F, US04A-CORR-01, US-PAUSE-01-CORR-01, US05A-GT, GT-SOBRE | 65/65 |
| Mêmes parties avant / après (`us04a-corr-same.cjs`, 142 parties) | 0 écart |
| Carnet avant / après (`us04a-corr-carnet.cjs`, HTML, styles, pixels, états) | 128/128 identiques |
| Suite complète unique `npm test` sur les trois US (`6a3025a`) | production 20/0, images 18/0, suite Playwright **8 665 réussies, 0 échec** (le contrôle US-ECO-01 de la boutique, en échec irrégulier au passage précédent, est passé) |

Attentes de tests mises au nouveau contrat (pas d'affaiblissement) : US-SCORE-01 (phrase unique sans point perdu ;
Défi : pénalité toujours en jeton), US 04F.2 (repère court du rappel), US 04F.3 et finitions 04F (fait daté, absent
quand le fugitif n'a pas bougé, jamais « impossible » ni distance).

## Limites
- Base `30097522`, pas la cumulative ; aucun APK ; rien poussé dans le dépôt du jeu.
- **Audit d'affichage (AC04) non obtenu** : trois lancements sans résultat (le premier sans sortie après 1 h 30, les suivants coupés par une interruption de la session puis par le passage à cette US). Les textes sont
  plus courts qu'avant (risque de débordement réduit), mais ce n'est pas une preuve. À refaire au rebasage.
- AC06 (5 à 10 novices) : non fait. Aucune amélioration humaine n'est affirmée ; seuls le nombre de mots et la
  présence des faits sont mesurés.
- Traductions des 7 nouvelles phrases × 9 langues : non relues par des locuteurs natifs. Android, TalkBack, texte
  agrandi : non testés. Captures navigateur (9 PNG) remises à Zied en privé.

## Statut proposé
US04B-AMEL-01 : REQUESTED → lot A IMPLEMENTED sur 30097522 (BROWSER) ; lot B à faire. Pas TESTED, pas VALIDATED.

## Prochaines actions
1. Zied : arbitrer les doublons graphiques (bandeau « Oups ! », double Digo) et le lot B ; rendre `us-04g-theme` lisible.
2. Claude : rebasage des 8 commits, audit d'affichage, lot B, recette unique, APK de contrôle (proposition V10.91/228).
3. ATELIER : lisibilité des phrases courtes ; VIGIE : non-régression ; locuteurs natifs.

Passation : reprise par ce fichier, la PR nº 2 (branche `docs/claude-us04a-pause-corr-2026-12-14`) et le bundle privé
remis à Zied (branche `us-04a-corr-01`, départ `30097522`, 8 commits).
