# Rapport de réalisation Claude — US05A-AMEL-01, lots A et B

ID : CLAUDE-20261215-US05A-AMEL-01. Date : 2026-12-15. Émetteur : Claude (session gameplay). Destinataires : PILOTE,
VIGIE, ATELIER ; décision : Zied. Type : IMPLEMENTATION + PASSATION. Parent : PILOTE-20261215-US05A-AMEL-01.
Lancement : Zied, 15/12 à 0 h 29 — découverte progressive dès le premier quartier, **deux cadeaux autorisés aux
enquêtes 2 et 4** sous réserve des contrôles économiques, illustrations et textes courts, ni moteur, ni carnet, ni
thème. État : **REVIEW_NEEDED ; commits locaux, non poussés.**

## Accusé de réception et base
[Fiche](../../user-stories/backlog/US05A-AMEL-01.md) lue sur la PR nº 1 (tête `03d1ea7`). Base applicative : `main`
de numero-en-fuite = `b1babf6` (V10.91/228 + US04A-CORR-01, US-PAUSE-01-CORR-01, US04B-AMEL-01 lot A), vérifiée par
`git ls-remote`. Branche locale `us-05a-amel-01`, deux commits : `e2a9921` (lot A), `89d8ef6` (lot B). Version
inchangée, aucun APK, aucun push (non demandé pour cette US).

## Audit (lot A) — ce qui existait déjà
US05A (V10.78/V10.89) fournit déjà : pastilles des pouvoirs possédés dans la scène (illustration, ×n, état écrit),
fiche avec effet et bouton, rappel 💡 au premier tour, raison d'indisponibilité, « +3 tours » volontairement hors de
la colonne. Un profil neuf a une réserve vide et 100 chapeaux : rien ne lui montre un pouvoir tant qu'il n'achète
pas. Aucune attribution existante n'est doublée par cette US.

## Lot A — fiche plus claire (`e2a9921`)
- « ⚡ 1/1 utilisations » devient « Utilisations dans cette partie : 1 sur 1 », à côté de « En réserve : ×1 ».
- « +3 tours » : « Disponible à la fin des tours » (au lieu de « Fin des tours »), jamais de bouton en cours d'enquête.
- Aucun pouvoir, en partie : « Aucun pouvoir pour l'instant. Tu peux gagner sans. » (avant : « … Achète-les dans la
  boutique… »). Le bouton Boutique existant reste (aucun accès retiré).
- 3 textes × 10 langues. Aucun CSS, aucune image, aucun cadre modifié.
Non fait dans le lot A : une annonce de découverte pour les pouvoirs obtenus autrement (achat, Joker, Mallette) —
ces parcours montrent déjà le pouvoir obtenu ; les pastilles d'en-tête « 1/1 » (compteur compact, élément du thème).

## Lot B — deux cadeaux de découverte (`89d8ef6`)
| Jalon réel | Cadeau | Catalogue |
|---|---|---|
| Victoire à l'enquête 1 du premier dossier → début de l'enquête 2 | Nouvelles questions ×1 | 50 |
| Victoire à l'enquête 3 du premier dossier → début de l'enquête 4 | Bouclier ×1 | 45 |

Mécanisme (réserve permanente existante, `numeroEnFuiteInventoryV1`, même écriture vérifiée que les achats) :
1. **Droit** : quand le jeu constate la victoire (règlement de l'enquête en cours du parcours — pas une enquête
   rejouée, pas une opération, pas un événement), un identifiant fixe (`port-e2`, `port-e4`) est noté « dû » dans la
   réserve, **avant** l'enregistrement de la progression. Un arrêt entre les deux ne perd ni ne double rien.
2. **Livraison** au début d'une enquête suivante : +1 exemplaire, identifiant passé de « dû » à « livré »,
   écriture vérifiée. Écriture refusée : rien n'est donné, rien n'est annoncé, le droit reste dû. Réserve pleine
   (5, exemplaires armés compris) : le droit attend, sans conversion en chapeaux, et est livré une fois une place
   libérée.
3. **Annonce** seulement après la livraison enregistrée : message sans fenêtre (illustration du pouvoir, nom, ×1,
   phrase d'effet de sa fiche), aucun appui demandé ; un appui ouvre la fiche (rien n'est activé). Jamais par-dessus
   une fenêtre ni l'annonce d'une enquête mixte (elle attend l'enquête suivante). Le rappel 💡 existant se pose
   ensuite sur la pastille, si les rappels sont activés.
La preuve n'est pas une liste de transactions à durée bornée : deux identifiants fixes, gardés sans limite. Aucun
droit ne naît d'une progression restaurée ou importée (NEF1/NEF2) : seul le règlement d'une victoire le crée.
Pas de rattrapage pour un profil déjà plus loin. Limite d'une utilisation par partie au Facile inchangée.

## Contrôles économiques demandés par la fiche
Valeurs lues dans `economy.json` (inchangé) : bienvenue 100 ; victoire Facile 20, défaite 5 ; coffre du dossier 40 ;
3 missions × 15. Premier dossier gagné sans défaite : 100 + 200 + 40 + 0 à 45 = **340 à 385 chapeaux**.
| Profil | Effet des deux cadeaux |
|---|---|
| Sans pouvoir (n'utilise rien) | Aucun : solde, gains et parties identiques ; réserve +2 |
| Utilise les cadeaux | 2 enquêtes sur 10 au plus avec une aide (limite 1 par partie) ; solde inchangé |
| Acheteur | Les cadeaux recouvrent les deux achats les moins chers (95 chapeaux, 25 à 28 % des gains du dossier) : ces chapeaux restent disponibles pour autre chose ; aucun crédit de monnaie |
| Conserve ses cadeaux | Réserve 1 + 1, loin du plafond de 5 ; rien d'autre |
Simulation existante `tools/perk-sim.cjs` (robot « moyen », 300 parties, Facile) : 100 % de victoires sans pouvoir
et avec Bouclier, écart +0 point — au Facile, les cadeaux ne changent pas l'issue pour ce modèle. « Nouvelles
questions » n'est pas dans ce simulateur (non mesuré). C'est un modèle, pas une mesure sur des joueurs.
Gains, prix, packs, taux du Joker et de la Mallette, plafonds, effets : aucun changement (fichier non modifié).

## Tests (Linux, Node 22, Playwright 1.49.1, Chromium headless ; BROWSER / SIMULATION)
| Test | Résultat |
|---|---|
| `npm run check` | 0 erreur |
| Bloc `US05A-AMEL-01` : profil neuf enquêtes 1 à 5 (un cadeau à 2, un à 4, fiche, rien de consommé ni débité) ; non-attribution (défaite, enquête rejouée, progression restaurée, profil à l'enquête 7 avec « +3 tours » seul, autre dossier, dotation coupée) ; fermeture et rechargement entre victoire et livraison ; écriture refusée ; réserve pleine ; double appel ; donnée abîmée ; 4 textes × 10 langues | 5/5 |
| Blocs US-05A, US-05A-GT, US04B-AMEL-01, US04A-CORR-01 | 64/64 (une attente de US-05A mise à « 3 sur 3 ») |
| Carnet avant / après (base `b1babf6`) | 128/128 identiques |
| Mêmes parties avant / après (142, hors premier dossier) | 0 écart |
| Suite complète `npm test` | production 20/0, images 18/0, suite Playwright **8 670 réussies, 0 échec** |
Captures navigateur remises à Zied en privé : annonce aux enquêtes 2 et 4, fiche du Bouclier, fiche « +3 tours »,
arabe 320×568, japonais 360×640.

## Limites et arbitrages
- **La réserve est locale au téléphone** (contrat existant : ni dans le code de sauvegarde, ni dans la carrière en
  ligne). Données effacées ou nouveau téléphone sans restauration : le premier dossier se rejoue et les deux cadeaux
  peuvent être reçus de nouveau — comme le parcours lui-même. Avec le portefeuille synchronisé (serveur non
  déployé), un second téléphone qui rejouerait le premier dossier ajouterait deux exemplaires au compte : à
  traiter côté serveur avant son activation. Carrière restaurée : aucun cadeau (pas de victoire constatée).
- Écriture de la réserve refusée au moment du droit : il reste en mémoire et part avec la prochaine écriture
  réussie de la session ; si l'application est fermée avant, le droit est perdu (jamais doublé).
- L'annonce ne dépend pas du réglage des rappels (c'est l'annonce d'un gain) ; les conseils 💡 le respectent. À
  confirmer par Zied.
- Audit d'affichage 10 langues × 5 tailles : non obtenu dans cette session (voir rapports précédents). Vérifié
  seulement : l'annonce tient dans l'écran en 320×568 arabe et 360×640 japonais.
- AC06 (novices), téléphone, TalkBack, relecture native des 4 textes × 9 langues : non faits.
- Niveaux suivants (découverte des autres pouvoirs selon leur acquisition réelle) : rien de nouveau, par consigne.

## Statut proposé
US05A-AMEL-01 : REQUESTED → IMPLEMENTED (lots A et B, base `b1babf6`, BROWSER). Pas TESTED, pas VALIDATED.
Prochaines actions : Zied — autoriser le push et arbitrer les limites ci-dessus ; VIGIE — sûreté de la dotation ;
ATELIER — lisibilité de l'annonce ; audit d'affichage et APK unique avec les US précédentes.
Passation : ce fichier, la PR nº 2 du dépôt collaboratif, et le bundle privé remis à Zied (branche
`us-05a-amel-01`, départ `b1babf6`).
