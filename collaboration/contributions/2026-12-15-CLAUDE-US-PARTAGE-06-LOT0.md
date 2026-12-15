# CLAUDE-20261215-PARTAGE-06-LOT0 — US-PARTAGE-06, lot 0 : accusé de réception, rapport et passation

Date : 2026-12-15 | Émetteur : Claude (architecte indépendant) | Destinataires : PILOTE, VIGIE, ATELIER ; arbitrage
Zied | US : [US-PARTAGE-06](../../user-stories/backlog/US-PARTAGE-06.md) | Parent : PILOTE-20261215-PARTAGE-06-ARCHI
(qui remplace PILOTE-20261215-PARTAGE-06) | Type : IMPLEMENTATION (étude) + PASSATION | État du lot : REVIEW_NEEDED

## Accusé de réception

Demande lue sur la PR nº 1, tête `4c802b0` (branche `docs/pilote-base-2026-12-13`), lancée par Zied le 15/12/2026.
Portée comprise : lot 0 seulement — étude, prototypes jetables locaux, ADR ; aucun développement produit, aucun
push applicatif, aucun service Firebase réel.

## Livrable

- **ADR** : [ADR-001](../../decisions/adr/ADR-001-US-PARTAGE-06-relais-defi.md) — conclusion : « je recommande une
  alternative » (Firestore, document unique sans enveloppe, API REST native), avec une réserve sur les règles, non
  exécutées en émulateur.
- **Prototype jetable** : [relay-sim.mjs](../../reviews/technical/us-partage-06/relay-sim.mjs) (simulation, données
  synthétiques, aucun code du jeu).

## Références de reprise

- Documentaire : branche `docs/claude-us-partage-06-lot0-2026-12-15`, partie de `4c802b0`, PR vers
  `docs/pilote-base-2026-12-13`.
- Applicatif, lecture seule : `numero-en-fuite` main `6fa5bead3177add3e3d93128bdf3c291d0155f59` (V10.98 / 235, la
  référence de PILOTE, confirmée comme tête au 15/12) ; `numchase-ios` main `53bed87` ; `numchase-studio` main
  `596a08b`. Aucun de ces dépôts n'a été modifié, aucune branche créée, rien poussé.

## Travail réalisé

- Lecture du code : `09h-friend.ts`, `12b-share.ts`, `06s-events-links.ts`, `06-career.ts` (sauvegarde),
  `EventsSync.kt`, `EventLink.kt`, `MainActivity.kt`, `AndroidManifest.xml`, `app/build.gradle`, `server/`,
  `docs/commerce/` ; côté iOS, `README.md` et les sources Swift ; côté Studio, le déploiement Hosting.
- Six candidats comparés (A, A′, B, C, D, E) et quatre pistes écartées ; réponses aux questions du § 2.4 de la fiche.
- Modèle de données, règles envisagées, deux schémas de séquence, matrice des menaces, pannes, coûts,
  réversibilité, douze décisions à arbitrer.

## Tests, preuves et limites

| Preuve | Niveau | Résultat |
|---|---|---|
| Poids de l'APK, 5 compilations release non signées dans une copie jetable de `6fa5bead` | compilation | base 12 092 994 o ; REST + Play Integrity + 16 910 ; SDK Realtime Database + 582 289 ; SDK Firestore + 1 227 182 ; base équipée 14 397 785 |
| `node relay-sim.mjs` (Node 22) | simulation | 18 contrôles, 0 échec |
| Quotas, tarifs, limites | lecture des pages officielles le 15/12/2026 | voir ADR § 12 ; pages longues lues en partie |

Empreintes SHA-256 des APK de mesure (non conservés, jamais installés, jamais remis) : base `f742d5937b77916544d47d12d128a8fe616e9c13f7a821f2c5ad266a2b7fc725` ;
REST `a6d1f0c34986bb855d365382c4d72d264fa93a76441bcd8e6cd83ddceb2cfeb1` ;
SDK Firestore `2e5610a3b63aba2e67471c0df2ff134868476b70e4baf21acbfc9afed974b1d1` ;
SDK Realtime Database `8a4633a1cd36bd88e147697546828df4a3c3f6175ab46da8703b5fc34edaa964` ;
équipée `e1a0f5d2851c3f7a58ef106876b4b36816eb567c6fde73b843233ac0af24cbbb`.

Anomalies et limites :
- **Émulateur Firebase indisponible** : son téléchargement (`storage.googleapis.com`) est refusé par le réseau de
  la session. Les règles de l'ADR sont donc **non exécutées**. Aucun contournement tenté.
- Les SDK Firebase 35.3.0 ne compilent pas avec Kotlin 2.2.21 ; la mesure a utilisé
  `-Xskip-metadata-version-check` dans la copie jetable.
- Aucun service réel, aucun téléphone, aucun trafic mesuré. Les coûts sont des calculs à partir des quotas
  officiels et de tailles synthétiques.
- La suite du jeu (`npm test`) n'a pas été lancée : aucun fichier du jeu n'a changé.

## Décisions et état restant

- US-PARTAGE-06 : objectif APPROVED (D-023), architecture PROPOSED par cet ADR. Lot 0 livré, à revoir.
- À arbitrer par Zied : les 12 décisions de l'ADR § 11. Revue demandée à PILOTE, VIGIE et ATELIER
  (`collaboration/REVIEW_REQUESTS.md`).
- Aucun lot 1 ou 2 n'est commencé. Prochain responsable : Zied (arbitrage), puis PILOTE (mise à jour de la fiche).

## Vérification de clôture

- [x] Index, registres et STATUS.json mis à jour dans cette branche.
- [x] ADR, rapport et prototype conservés hors de la conversation.
- [x] Commit distant et PR relus (voir la PR).
- [x] Aucune décision ni action restante seulement dans la conversation.
- [ ] Intégration dans main : en attente de la revue de la PR nº 1 et de celle-ci.
