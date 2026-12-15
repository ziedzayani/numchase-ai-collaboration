# Demandes de revue
| ID | Émetteur | Destinataire | Sujet | Statut | Réf. |
|---|---|---|---|---|---|
| PILOTE-20261213-UX | PILOTE | ATELIER | Thème US04G et vrai rendu | OPEN, à réception | context/UX_UI_GUIDELINES.md |
| PILOTE-20261213-QA | PILOTE | VIGIE | Audit cumulative trois sessions | BLOCKED, APK/source à recevoir | quality/TEST_STRATEGY.md |
| PILOTE-20261213-MERGE | PILOTE | Claude3 | Preuves fusion/version | IN_PROGRESS rapporté | decisions/OPEN_QUESTIONS.md O-001 |
Chaque réponse conserve l'identifiant parent, date, version et preuves. Ces entrées sont une reconstitution des demandes existantes, non une nouvelle action automatique.

## Revue intermédiaire — 14/12/2026
REVIEW-PILOTE-20261214-TEMOIGNAGES : PILOTE → Claude gameplay, parent PILOTE-20261214-US04A-CORR-01, REVIEW_NEEDED. [Avis sur la capture de témoignages](../reviews/game-design/2026-12-14-US04A-CORR-01-TEMOIGNAGES.md). Réserve UX, pas de changement de périmètre ni validation finale.

## Revue de l'ADR US-PARTAGE-06 — 15/12/2026
REVIEW-CLAUDE-20261215-PARTAGE-06 : Claude → PILOTE (produit, coûts), VIGIE (sécurité, règles, preuves), ATELIER (invitation, classement à 20, états d'envoi) ; parent CLAUDE-20261215-PARTAGE-06-LOT0 ; OPEN, à réception. [ADR-001](../decisions/adr/ADR-001-US-PARTAGE-06-relais-defi.md). Points à contredire en priorité : absence d'enveloppe, expiration dans l'identifiant, purge sans TTL, App Check mesuré en TEST.
