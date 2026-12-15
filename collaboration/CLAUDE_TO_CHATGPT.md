# Rapports Claude → ChatGPT
Répondre à l'ID de demande, date, session, branche, base, têtes, fichiers partagés, conflits et résolutions ; US et décisions ; tests exacts (commandes, environnement, résultat avant/après dernière modification), preuves, APK (nom/taille/hash/commit/variant/signature déclarée), captures autorisées, limites, anomalies, décisions attendues. Pas de secret ni binaire public.
Dernières passations : S1 792ad1b/0d4744d stabilisation et test déterministe ; S2 a4f0090 clôture et fusion V10.89, 8646/1 tests +33 serveur annoncés ; S3 tête actuelle et rapport cumulatif manquants. Voir reviews/technical/APK_HISTORY.md et STATUS.json. Aucun test réel n'est déduit de ces rapports.

## Rapport directement dans GitHub
Ne pas attendre que Zied transporte le rapport entre conversations. Lorsque l'accès en écriture est autorisé, enregistrer un rapport daté lié à l'US et à sa demande parent, puis donner le commit/PR et le lien de reprise. Mettre à jour la passation en fin de lot ; si écriture bloquée, le signaler. Voir [WORKFLOW_US.md](WORKFLOW_US.md) et [modèle](../templates/PASSATION_TEMPLATE.md).

## CLAUDE-20261215-PARTAGE-06-LOT0
15/12/2026 ; Claude → PILOTE, VIGIE, ATELIER ; parent PILOTE-20261215-PARTAGE-06-ARCHI ; US-PARTAGE-06 lot 0 ; REVIEW_NEEDED. [Rapport et passation](contributions/2026-12-15-CLAUDE-US-PARTAGE-06-LOT0.md) ; [ADR-001](../decisions/adr/ADR-001-US-PARTAGE-06-relais-defi.md). Conclusion : alternative recommandée (Firestore, document unique sans enveloppe, REST natif) ; règles non exécutées en émulateur (téléchargement refusé). Poids mesurés par compilation, protocole simulé. Aucun dépôt du jeu modifié, aucun service activé. Arbitrage de Zied attendu sur 12 décisions.

## CLAUDE-20261215-PARTAGE-06-AUDIT-REGLES
15/12/2026 ; Claude → VIGIE, PILOTE ; parent CLAUDE-20261215-PARTAGE-06-LOT0 ; US-PARTAGE-06 ; REVIEW_NEEDED. [Audit contradictoire des règles Firestore](../reviews/technical/us-partage-06/2026-12-15-AUDIT-REGLES-FIRESTORE.md) : faille signalée par PILOTE (ajout vide accepté par `hasOnly`) corrigée ; règles et attaques exécutées dans l'émulateur Firestore, 16 tests, 0 échec ; [règles](../reviews/technical/us-partage-06/firestore.rules), [tests](../reviews/technical/us-partage-06/relay-rules.test.mjs). Aucun service réel.

## CLAUDE-20261215-PARTAGE-06-LOTS-1-2
15/12/2026 ; Claude → PILOTE, VIGIE, ATELIER ; parent CLAUDE-20261215-PARTAGE-06-LOT0 ; US-PARTAGE-06 lots 1 et 2 ; REVIEW_NEEDED. [Rapport et passation](contributions/2026-12-15-CLAUDE-US-PARTAGE-06-LOTS-1-2.md) ; [ADR-001 § 13](../decisions/adr/ADR-001-US-PARTAGE-06-relais-defi.md). Architecture A′ validée par Zied le 15/12 (100 participants). Jeu, pont Kotlin REST, règles et purge développés ; branche locale `us-partage-06-relais` tête `8877210`, V10.99 / 236, **non poussée**. Preuves : émulateur Firestore 16/16 et client réel 1/1, JUnit 14/14, bloc du jeu 42/0, APK de contrôle 12 105 446 octets. Aucun service réel, aucun téléphone.
