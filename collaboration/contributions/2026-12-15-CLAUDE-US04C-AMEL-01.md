# CLAUDE-20261215-PRESTIGE-CHAPEAUX — US04C-AMEL-01 : rapport et passation

Date : 2026-12-15 | Émetteur : Claude (gameplay / UX) | Destinataires : PILOTE, ATELIER, VIGIE ; arbitrage Zied |
US : [US04C-AMEL-01](../../user-stories/backlog/US04C-AMEL-01.md) | Parent : PILOTE-20261215-PRESTIGE-CHAPEAUX |
Type : IMPLEMENTATION + TEST + PASSATION | État du lot : REVIEW_NEEDED (dans main V11.02 le 15/12, non validé ; suite complète de la V11.02 à relancer)

## Autorisation reçue

Zied, conversation Claude du 15/12/2026, 18 h 08 : réaliser l'US, challenger les propositions de PILOTE sans
surcharger l'interface, préserver seuils, illustrations d'origine, moteur, carnet et économie, se coordonner avec
US-PARTAGE-06, tester, déposer le rapport sur GitHub. La demande dit « réalise » : l'avis préalable est donc donné
ici, sans attendre un accord séparé.

## Références

- Base de départ : `numero-en-fuite` main `4600957` (V10.99 / 236). PILOTE avait audité `729ca6a` ; la tête avait
  un commit de plus (numéro de version et titre de mission en 320 px), sans effet sur les chapeaux.
- **Main a avancé pendant le travail** (Zied, 20 h 16) : `ced7be7`, **V11.00 / 237**, US-PARTAGE-06 fusionnée. Je
  l'ai fusionnée dans la branche ; tous les résultats finaux ci-dessous sont ceux de la tête fusionnée.
- Travail : branche **locale** `us-04c-amel-01-prestige-chapeaux`, 4 commits et la fusion, tête `553ceb8`. **Rien
  n'est poussé** sur le dépôt du jeu (le push applicatif demande un accord distinct). Paquet Git remis à Zied dans
  la conversation : `us-04c-amel-01-prestige-chapeaux.bundle`, 612 249 octets, SHA-256
  `24dd7a4c498aead505a13a939d1dc7d834a5d2c3ff3e5c95af29f80a3b32477e` (il demande `ced7be7`, donc main à jour).
- **Pas de numéro de version, pas d'APK** : la fiche demande une seule recette cumulative. La branche est « après
  la V11.00 » ; le numéro (11.01 / 238 si rien d'autre n'arrive) sera donné à l'intégration dans main.
- Étiquette locale de sauvegarde : `backup-avant-us04c-amel-01` (`4600957`).

| Commit | Contenu |
|---|---|
| `93a8518` | Lot A : objectif exact (accueil, fin de partie, Bureau, cérémonie), 13 textes × 10 langues |
| `de04589` | Lot B : rang figé sur le certificat (cartouche du nom, Portrait et Story) |
| `4b28674` | Lot C : libellé d'accessibilité de l'accueil, documents du dépôt du jeu |
| `3aed020` | Correctif trouvé par la suite complète (accueil en 320 px), nom de rang très long, écrans d'audit |
| `553ceb8` | Fusion de main `ced7be7` (V11.00) ; pages générées reconstruites |

## Mise à jour du 15/12, 22 h 50 — V11.02 dans main (décisions de Zied)

Décisions de Zied (22 h 04) : règle de La Grande Traque **gardée**, texte corrigé ; les deux défauts d'affichage
corrigés ; rang d'un ami dans le classement partagé : après la bêta. **`numero-en-fuite` main = `83ece2f`,
V11.02 / 239** (avance rapide depuis `2f5d2ef`, push demandé par Zied à 22 h 49).

- Bureau : « Gagné par tes victoires (Solo, La Grande Traque) » dans les 10 langues (relecture native à faire).
- Accueil au dernier rang en 320 px : nom du rang en 13 px, barre d'XP qui cède la place ; la pastille ne dépasse
  plus la barre du haut (arabe, portugais).
- « Défie un ami », étape 4/4 : 8 px entre « Même enquête pour tous » et « Jouer cette enquête » (fichier
  `40-nc-components.css`, une ligne ; chantier US-PARTAGE-06 prévenu par ce rapport).

| Contrôle sur `83ece2f` | Résultat |
|---|---|
| Bloc `US04C-AMEL-01` | 33 vérifications, 0 échec |
| `npm run check` | 0 erreur, 10 avertissements (comme main) |
| Audit d'affichage ciblé (rang, accueil, fins Solo, certificats, Défie un ami), 10 langues × 5 tailles | 2 150 écrans, **0 défaut** (les 50 défauts de « Même enquête pour tous » ont disparu) |
| **Suite complète** | **Non terminée** : arrêtée à la demande de Zied à 22 h 39 après 73 blocs, 0 échec à ce moment ; poussée sans elle sur sa demande. À relancer par la prochaine session. |

## Mise à jour du 15/12, 22 h — fusionné dans main

Accord de Zied (21 h 11 : « fusionne et pousse »). La branche a été numérotée **V11.01 / 238** (commit `2f5d2ef` :
numéro de version, CHANGELOG, fiche, pages générées), la suite complète relancée sur cette tête
(**8 790 vérifications, 0 échec**, page de production 21 / 0, images 18 / 0), puis poussée. **`numero-en-fuite`
main = `2f5d2ef`** (avance rapide depuis `ced7be7` : main est exactement le commit testé). La branche
`us-04c-amel-01-prestige-chapeaux` est aussi sur GitHub. Pas d'APK compilé dans la session, CI non lancée : la
compilation de nuit publiera l'APK de main. Le paquet Git n'est plus nécessaire. Ce qui suit décrit l'état avant
cette fusion ; les réserves (téléphone, TalkBack, joueurs, relecture native) et les décisions 2 à 5 restent ouvertes.

## Avis

- **Utilité** : réelle pour la fidélisation. Le rang était déjà visible, mais l'objectif affiché était un rapport
  (« 14/15 ») qui pouvait être faux comme promesse : il montrait la condition la moins avancée, pas ce qu'il reste
  à faire. Dire « Plus qu'une victoire pour devenir Pisteur ! » est plus motivant et vrai.
- **Avantages** : presque tout existait (règles, vitrine, cérémonie, images, carte de partage). L'US ajoute une
  fonction de calcul, une phrase et un champ facultatif sur le certificat.
- **Risques** : une phrase fausse (pire qu'aucune phrase) ; dix langues à relire ; place sur l'accueil en 320 px.
  Les deux premiers sont traités par des tests, le troisième a effectivement cassé puis a été corrigé (voir Tests).
- **Effet attendu limité** pour un joueur loin du rang suivant : « Encore 85 victoires » n'encourage personne. La
  mise en valeur est donc réservée à une ou deux victoires.

## Ce que le code réel montre (constats faits sur `4600957`)

L'audit statique de PILOTE est exact sur les fonctions. Compléments après lecture et exécution :

| Constat | Détail |
|---|---|
| La barre pouvait afficher 100 % avant le rang | `hatProgress` fait la moyenne de cinq rapports arrondie : tout atteint et Génie 49/50 donnait 99,6 → 100 %. |
| Le compteur affiché n'était pas l'objectif | Accueil et fin de partie montraient la condition la moins avancée (`slow`). Avec 14/15 victoires et Moyen 4/5, le joueur lisait un rapport sans savoir qu'une victoire en Facile ne suffirait pas. |
| Mon bureau › Rang élargissait la page | Avec trois conditions restantes (vers les rangs 7 et 8), les pastilles restaient sur une ligne : page de 401 px sur un écran de 360 px. |
| « Investigador experimentado » élargissait l'accueil | Espagnol, rang 4 : 27 px de trop en 320 px, 13 px en 360 px. |
| Le dernier rang dépasse de la barre du haut en 320 px | Arabe 4,8 px, portugais 1,5 px. **Non corrigé** (hors périmètre : pastille sans objectif, non modifiée). |
| La Grande Traque compte pour les chapeaux | `hatEligible` accepte la première victoire d'une enquête (hors rejeu et opération). Les commentaires et le texte « Gagné par tes victoires en Solo » disent Solo classique. **Non modifié**, vérifié par une vraie enquête et gardé par un test. |
| Le code de sauvegarde n'emporte pas les certificats | `exportProgress` envoie les compteurs de l'album, pas les instantanés (`last`). Ajouter le rang ne change donc aucun format NEF. |
| La carte de partage Solo porte déjà le chapeau et le rang | `drawSoloCard` (12b) ; le texte partagé dit déjà « Nouveau chapeau ». |

## Propositions de PILOTE : ce que j'ai gardé, changé, écarté

| Proposition | Décision | Raison |
|---|---|---|
| Minimum de victoires = plus grand manque | **Gardé**, complété | La fiche donne le nombre ; il fallait aussi dire à quel niveau. `hatGoal` renvoie une chaîne du plus large au plus strict ; un compteur couvert par un plus strict n'est pas répété. Vérifié sur 600 carrières tirées au hasard : `n` victoires au bon niveau suffisent, `n − 1` jamais. |
| « Encore 2 victoires en Génie, dont 1 sans filet. » | **Gardé** | Une phrase et, seulement si besoin, une précision entre parenthèses. |
| Composant commun de rang et d'objectif | **Gardé, réduit** | Deux fonctions (`hatGoalText`, `hatGoalHtml`), pas de nouveau cadre. |
| Accueil : rang et chapeau près du prénom | **Écarté en partie** | L'accueil n'affiche pas le prénom ; l'ajouter chargerait la barre du haut (déjà pleine en 320 px). Le nom du rang et le chapeau y sont l'identité. Seul le compteur change : « Encore 2 ». |
| Fin de victoire : remplacer plutôt qu'ajouter | **Gardé** | La phrase prend la place de « Prochain chapeau : … » et de l'ancien compteur, sur la même ligne. Aucun élément ajouté. |
| Défaite : encouragement optionnel | **Gardé, borné** | Seulement si la partie aurait compté et qu'il manque une ou deux victoires. Sinon rien. |
| Cérémonie : prochain objectif exact | **Changé** | Juste après une promotion le prochain rang est loin (« Encore 20 victoires ») : démotivant dans une fête. La cérémonie garde « Prochain chapeau : … » et ses compteurs, et gagne « Rang 3/8 » et une félicitation. |
| Partage spécifique de la promotion | **Écarté** | Le partage de l'écran de fin porte déjà le nouveau chapeau (texte et carte). Un bouton de plus dans la cérémonie ferait doublon. |
| Sceau de grade « près du prénom » sur le certificat | **Gardé, placé dans le cartouche existant** | Le certificat est plein : un sceau de plus aurait recouvert le médaillon de la photo ou les lauriers. Le chapeau et « Maître détective · Rang 5/8 » tiennent dans le cartouche du nom ; rien d'autre ne bouge (prouvé pixel par pixel). |
| Provenance historique sur le certificat | **Écarté** | Le rang porté suffit ; « historique » est une information du Bureau. |
| Rang des autres joueurs sur un même téléphone | **Écarté** | Inconnu : rien n'est affiché. Seule la place du joueur du téléphone, reconnue par sa clé, reçoit son rang. |
| Rang dans « Défie un ami » | **Reporté** | Chantier US-PARTAGE-06 : aucun fichier touché (voir Coordination). |

## Ce qui est fait

**Lot A — objectif exact**
- `hatGoal(p)` (`06d-hats.ts`) : présentation seulement, lit `nextHat` ; aucun seuil n'y est écrit.
- Accueil : « Encore 2 » à côté du chapeau à gagner ; la phrase complète pour les lecteurs d'écran.
- Fin d'une victoire comptée : « Plus qu'une victoire pour devenir Pisteur ! », « Encore 1 victoire en Moyen ou plus
  pour devenir Pisteur ! », « Encore 2 victoires en Génie pour devenir Inspecteur en chef ! (dont 1 en Génie sans
  filet) ». À une ou deux victoires : phrase dorée, barre qui brille doucement (rien en animations réduites).
- Victoire non comptée (aide, Défi du jour, Défis, à plusieurs) : aucun encouragement, comme avant.
- Mon bureau › Rang : « Rang 2/8 », la phrase en titre de la carte, tous les compteurs restants dessous.
- Cérémonie : « Rang 3/8 », « Ce chapeau te va à merveille, détective ! ». Dernier rang : félicitation existante,
  aucun objectif ensuite.
- La barre ne dépasse plus 99 % tant qu'une condition reste.

**Lot B — certificats**
- `hat` (1 à 8, facultatif) dans `VcModel` et `CertSnap`. Valeur : le rang noté par `settleSolo` à la fin de la
  partie (après une promotion, le nouveau rang) ; Défis, Traque Chrono et Défi entre amis : rang du joueur du
  téléphone ; à plusieurs : seulement la place du joueur du téléphone.
- `certGrade` (`12d-certificates.ts`) dessine le chapeau d'origine (`hat-r1` … `hat-r8`, déjà intégrés pour le
  canevas) et le libellé dans le cartouche. Portrait 1080 × 1350 et Story 1080 × 1920.
- Ancien certificat, rang invalide, autre joueur : dessin identique à avant, au pixel près.
- Aucune image ajoutée, aucune recompression. Aucune photo dans les données (inchangé).

**Lot C — diffusion**

| Écran | Avant | Après |
|---|---|---|
| Accueil | chapeau, nom du rang, barre, « 13/15 » | « Encore 2 » ; libellé « Rang 2/8 » pour TalkBack |
| Mon bureau › Rang | « Rang 2 », « Prochain chapeau », compteurs | « Rang 2/8 », phrase exacte, compteurs |
| Vitrine des 8 chapeaux | « Rang 3 — Pisteur » | « Rang 3/8 — Pisteur » |
| Fin Solo et Grande Traque | « Prochain chapeau », compteur le moins avancé | phrase exacte |
| Cérémonie | « Rang 3 » | « Rang 3/8 », félicitation |
| Certificats (9 catégories) | aucun rang | chapeau et rang dans le cartouche |
| Scène du détective, QG, salon Wi-Fi, tableaux à plusieurs, Détective contre Fugitif | chapeau déjà présent | inchangé |
| Carte de partage Solo, texte partagé, résumé de sauvegarde | rang déjà présent | inchangé |
| Même téléphone, autres joueurs | rien | rien (rang inconnu) |
| « Défie un ami », classement | rien | rien (US-PARTAGE-06) |

## Critères d'acceptation

| AC | État | Preuve |
|---|---|---|
| AC01 seuils | Tenu | Table de la fiche comparée à `hatReq` ; 39 cas avant, au seuil, après ; rang historique ; vraies parties (promotion une fois, partie réglée deux fois, aidée, perdue, filet). |
| AC02 objectifs | Tenu | Cas de la fiche mot pour mot ; propriété sur 600 carrières ; jamais 100 % ; écrans de fin gagnée, aidée, perdue proche et lointaine. |
| AC03 certificats | Tenu en automatique | Promotion et certificat dans la même partie ; album après montée de rang ; langue ; sauvegarde ; même téléphone ; 117 dessins comparés. **Export réel vers la galerie et partage Android : non essayés.** |
| AC04 audit des écrans | Tenu | Tableau ci-dessus ; omissions justifiées. |
| AC05 cérémonie | Tenu en automatique | Une fois, fermée d'un appui, pas rejouée après fermeture du jeu ; dernier rang. **Test avec 5 à 10 nouveaux joueurs : non fait.** |
| AC06 affichage | Tenu en automatique | Voir Tests. **TalkBack et téléphone : non essayés.** Contraste AA : non mesuré par outil sur ces écrans. |
| AC07 rien d'autre | Tenu | Fichiers non modifiés listés ci-dessous. **Pas d'APK compilé** (pas de version). |

## Tests réellement exécutés

Environnement : session Claude, Node 22.23, Chromium sans écran, page de test `web/test/index.html`.

| Contrôle | Résultat |
|---|---|
| `npm run check` (types, fichiers générés, ESLint, Prettier) | 0 erreur |
| Bloc `US04C-AMEL-01`, seul, sur la tête | 32 vérifications, 0 échec |
| Bloc seul après le lot A, puis après le lot B | 25 puis 31 vérifications, 0 échec |
| Suite complète, 1er passage (avant le correctif) | 8 708 réussies, **1 échec** : accueil en 320 × 568, « Encore 5 » poussait les réglages hors de la barre du haut dans six langues. Régression de cette US, corrigée. |
| Audit d'affichage ciblé avant la fusion (écrans du rang, tous les écrans d'accueil, fins Solo, certificats), 10 langues × 5 tailles, tête `3aed020` | 1 600 écrans, 0 défaut ; 190 défilent pour la lecture, commandes en vue (règle existante sous 700 px de haut) |
| `npm run check` sur la tête fusionnée `553ceb8` | 0 erreur, 10 avertissements (comme main) |
| **Suite complète sur la tête fusionnée `553ceb8`** (`npm test`) | page de production 21 / 0 ; images 18 / 0 ; **8 790 vérifications réussies, 0 échec** (main annonçait 8 758 ; plus les 32 de cette US) |
| Audit ciblé sur la tête fusionnée, avec les écrans « Défie un ami » | 2 150 écrans, **50 défauts, tous sur un écran de main V11.00** qui n'est pas de cette US (voir Anomalies) ; 0 défaut sur les écrans de cette US |

Trois passages de la suite ont été interrompus par moi avant leur fin (page reconstruite entre-temps après un
correctif, puis arrivée de la V11.00) : ils ne comptent pas. Un seul passage complet compte : le dernier.

L'audit complet des 490 écrans par langue (1 h 40) n'a pas été lancé : seuls les écrans touchés et tous les écrans
d'accueil l'ont été. Dix écrans des chapeaux ont été ajoutés à l'outil d'audit.

Écart de poids de la page de l'application par rapport à main V11.00 : + 9 709 octets (5 006 495 → 5 016 204),
+ 2 633 octets compressée. Aucune image ajoutée.

## Fichiers

Modifiés : `06d-hats.ts`, `06-career.ts` (un champ d'affichage `hatGame`, l'instantané `hat`), `11-view-screens.ts`,
`11b-menus.ts`, `12c-victory-cam.ts`, `12d-certificates.ts`, `17-boot.ts` (outils de test), dix `i18n/*.json`,
`43-hat-prestige.css` (nouveau), `tests/game.test.cjs`, `tools/layout-audit.cjs`, documents, pages générées.

Non modifiés (vérifié par `git diff --stat` contre l'étiquette de sauvegarde, puis contre main `ced7be7` après la
fusion : aucun écart) : `09h-friend.ts`, `15-net.ts`,
questions, déplacements, `src/economy/`, `21-carnet.css`, `00b-nbk-freeze.css`, `10-theme.css`, `src/assets/img/`,
`app/` hors page générée, `server/`. `NET_PROTOCOL` 26, `FRIEND_ENGINE` 3, `DATA_GEN` 1, `HAT_RULES` : inchangés.

## Coordination avec US-PARTAGE-06

- US-PARTAGE-06 est arrivée dans main (V11.00 / 237, `ced7be7`) pendant ce travail. Fusion faite ici, dans le sens
  main → branche : main n'est pas touchée.
- Conflits réels, ceux annoncés : fin de `tests/game.test.cjs` (les deux blocs balisés gardés, US-PARTAGE-06 puis
  US04C-AMEL-01), tête de `CHANGELOG.md` (les deux entrées gardées), trois pages générées (reconstruites par
  `npm run build`). Les dix fichiers de langue ont fusionné seuls : mes 13 clés sont après `hatAllDone`, pas en fin
  de fichier. `17-boot.ts` et les documents ont fusionné seuls.
- Aucun fichier du relais n'est modifié par cette branche : `09h-friend.ts`, `09ha-friend-relay.ts`,
  `RelayClient.kt`, `RelayBridge.kt`, `server/relay/`, formats NC et NR, règles Firestore. Les deux blocs
  `US-PARTAGE-06` de la suite passent sur la tête fusionnée.
- Le certificat du Défi entre amis reçoit le rang du joueur du téléphone (fonction `vcModelHat`, hors
  `09h-friend.ts`). Le classement partagé n'affiche aucun rang.
- **Extension possible, non faite, à arbitrer** : un chiffre de rang (1 à 8) à côté du prénom dans l'entrée du
  relais. Il serait déclaré par le joueur, non vérifiable à distance, et changerait le format de l'entrée et les
  règles Firestore. Je ne le recommande pas avant la bêta.

## Anomalies relevées hors de cette US

| Anomalie | Où | État |
|---|---|---|
| « Défie un ami », étape 4/4 : la case « Même enquête pour tous » est à 6 px du bouton « Jouer cette enquête » (règle : 8 px) | main V11.00, `#atwSame` ; 10 langues × 5 tailles ; vérifié sur main seule | **Non corrigé** (chantier US-PARTAGE-06) |
| Accueil au dernier rang en 320 px : la pastille dépasse la barre du haut de 4,8 px en arabe, 1,5 px en portugais | existant avant cette US | **Non corrigé** |
| La Grande Traque compte pour les chapeaux, le texte dit « Solo » | existant | **Non modifié**, à arbitrer |

## Limites et non vérifié

- Aucun téléphone, aucun TalkBack, aucun test avec de nouveaux joueurs.
- Textes : écrits par moi dans les dix langues, **sans relecture native** (9 langues). Arabe : le pluriel au-delà
  de dix suit la forme « autres » déjà utilisée par les certificats.
- Export réel d'un certificat (galerie, partage Android) non essayé ; le canevas est vérifié.
- Captures avant et après, et planche des neuf certificats : remises à Zied dans la conversation, non publiées ici
  (dépôt public, illustrations d'origine).

## Décisions attendues de Zied

1. Accord pour pousser la branche du jeu et la fusionner dans main (elle est à jour de la V11.00), avec son
   numéro de version.
2. La Grande Traque doit-elle compter pour les chapeaux ? Aujourd'hui oui. Si oui, corriger le texte « Gagné par
   tes victoires en Solo » (10 langues) ; si non, c'est un changement de règle, à part.
3. Corriger le dépassement du dernier rang en 320 px (arabe, portugais) et les 6 px de « Même enquête pour tous » :
   ici, ou dans leurs chantiers.
4. Rang d'un ami dans le classement partagé : oui, non, ou après la bêta.
5. Relecture native des 13 textes.

## Reprise

Dans un clone à jour de main : `git fetch us-04c-amel-01-prestige-chapeaux.bundle
us-04c-amel-01-prestige-chapeaux:us-04c-amel-01-prestige-chapeaux`, puis `npm ci`,
`npm run build`, `npm test`. Fiche du dépôt du jeu : `docs/us/done/US04C-AMEL-01-prestige-huit-chapeaux.md`.
