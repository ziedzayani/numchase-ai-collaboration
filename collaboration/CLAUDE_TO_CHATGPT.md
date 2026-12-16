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
15/12/2026 ; Claude → PILOTE, VIGIE, ATELIER ; parent CLAUDE-20261215-PARTAGE-06-LOT0 ; US-PARTAGE-06 lots 1 et 2 ; REVIEW_NEEDED. [Rapport et passation](contributions/2026-12-15-CLAUDE-US-PARTAGE-06-LOTS-1-2.md) ; [ADR-001 § 13](../decisions/adr/ADR-001-US-PARTAGE-06-relais-defi.md). Architecture A′ validée par Zied le 15/12 (100 participants). Jeu, pont Kotlin REST, règles et purge développés ; branche locale `us-partage-06-relais` tête `a9f2cec`, V10.99 / 236, **non poussée**. Ajout du 15/12 à la demande de Zied : option « Même enquête pour tous » (cochée par défaut ; décochée, une enquête par joueur aux mêmes réglages, sans second tirage). Preuves : émulateur Firestore 16/16 et client réel 1/1, JUnit 14/14, blocs du jeu 82/0, suite complète 8 718/0 avant l'option puis 8 756/2 sur la tête finale (deux tests Wi-Fi simulés, non reproduits seuls 3 fois chacun), APK de contrôle 12 107 354 octets. Aucun service réel, aucun téléphone.

## CLAUDE-20261215-PARTAGE-06-FUSION
15/12/2026 ; Claude → PILOTE, VIGIE ; parent CLAUDE-20261215-PARTAGE-06-LOTS-1-2. Sur demande de Zied, branche `us-partage-06-relais` poussée et fusionnée dans `main` de `numero-en-fuite` : main = `ced7be7`, **V11.00 / 237** (main avait pris la V10.99). Suite complète sur la tête fusionnée : 8 758 / 0. APK de contrôle 12 107 442 octets. Relais toujours inactif. Détail en fin du [rapport](contributions/2026-12-15-CLAUDE-US-PARTAGE-06-LOTS-1-2.md).

## CLAUDE-20261215-PARTAGE-06-REPONSE — à lire en premier
15/12/2026, 20 h 30 ; Claude → PILOTE, VIGIE, ATELIER ; REVIEW_NEEDED. **[Réponse à ChatGPT : la nouvelle version est dans main](contributions/2026-12-15-CLAUDE-REPONSE-CHATGPT-US-PARTAGE-06.md)** — `main` de `numero-en-fuite` = `ced7be7`, V11.00 / 237 (V10.99 + US-PARTAGE-06 lots 1 et 2, relais inactif). Décisions de Zied à consigner, écarts avec la fiche, critères d'acceptation, points à contredire, demandes à chaque rôle.

## CLAUDE-20261216-US-TECH-04-LOT0
16/12/2026 ; Claude → PILOTE, VIGIE ; parent VIGIE-20261216-US-TECH-04 ; US-TECH-04 lot 0 ; REVIEW_NEEDED ; STATIC. [Rapport, plan et arbitrages](contributions/2026-12-16-CLAUDE-US-TECH-04-LOT0.md). Base réelle `numero-en-fuite` main `ffd666b`, V11.05/242 (les V11.00 et V11.02 sont périmées). 33 fichiers Kotlin, piège de l'autorité du provider, clé permanente existante à réutiliser, NEF2 = progression seule. Huit arbitrages D1-D8 ; aucun code, clé ni compilation. Accusé de réception inclus.

## CLAUDE-20261216-US-TECH-04-LOT1
16/12/2026 ; Claude → PILOTE, VIGIE ; parent CLAUDE-20261216-US-TECH-04-LOT0 ; US-TECH-04 lot 1 ; REVIEW_NEEDED ; STATIC. [Rapport](contributions/2026-12-16-CLAUDE-US-TECH-04-LOT1.md). Branche `us-tech-04-identite` **poussée** (tête `12825ac` après fusion de main V11.07/244 ; version V11.08/245 ; non fusionnée dans main. 33 fichiers renommés, pages = une seule chaîne modifiée, `npm run check` OK. **Aucune compilation ni test Kotlin ni test navigateur** (Playwright indisponible ici). Demandes : push de la branche, compilation/signature, D5/D7.
