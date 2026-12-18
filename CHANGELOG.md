# Journal documentaire
## 2026-12-13 — contribution PILOTE
- Initialisation du référentiel public explicitement autorisé.
- Base produit, historique et US, arbitrages, recette, modèles et protocole de collaboration.
- Inventaire des APK disponibles : tailles et SHA-256 recalculés ; aucun APK publié.
- Index d'actifs sans diffusion des originaux ; vérification graphique détaillée réservée à ATELIER.
- État des sessions 1/2 gelées, session 3 en cours ; fusion et bêta non validées.
- Les futures contributions ajoutent leur propre entrée, sans réécrire l'historique.

## 2026-12-13 — Flux opérationnel US / conversations
- Ajout du protocole GitHub d'abord : spécification et consignes versionnées, reprise par ID ou lien, rapports et revues directs, passation avant suppression manuelle du chat.
- Mise à jour des instructions communes, guide Claude, index et modèle US ; ajout d'un modèle de passation.
- Aucun changement des US, de la version du jeu ou des autorisations techniques. Pas d'orchestration MCP ni automatisation de création/suppression de conversations.

## 2026-12-14 — Communication explicite dans les instructions des agents
- AGENTS.md et CLAUDE.md : lecture des échanges entrants, transmission directe sur GitHub, accusés de réception, questions bloquantes, rapports et passation par ID US/ref.
- PROTOCOL.md : rôle des registres, réception et liens vers les documents distincts. Aucune automatisation ni changement des droits applicatifs.

## 2026-12-14 — Recette physique cumulative
- Ajout des cas de test sur téléphones, du protocole novices et du modèle de résultats, liés à la stratégie QA. Aucun test déclaré exécuté ni release validée ; commerce conditionnel sans activation.

## 2026-12-14 — US04A-CORR-01
- Audit statique Git privé et APK V10.89 : couverture déclarative historiquement limitée, double intervalle non couvert, Duel et carnet à isoler.
- Ajout US de correction ciblée, BUG-019, matrice des clés, consigne Claude et complément recette. Aucun changement de code ni test de correction exécuté.

## 2026-12-14 — BUG-020
- Audit statique Git et APK : la suspension locale ne couvre pas le parcours du numéro depuis Pause ni sa fermeture.
- US-PAUSE-01-CORR-01 proposée, recette et échange Claude ajoutés. Pas de correction ni de test physique exécuté ici.

## 2026-12-14 — US04B-AMEL-01
- Proposition PILOTE de simplification des textes de jeu, avec inventaire des faits obligatoires, exemples FR, contrôle sémantique et recette humaine. Cadres, thème, carnet, moteur et règles exclus. Aucun développement lancé.

## 2026-12-15 — US05A-AMEL-01
- Proposition de découverte progressive des pouvoirs au Port, deux cadeaux limités à autoriser, contrôles d'idempotence et recette humaine. Aucun développement lancé.

## 2026-12-15 — Revue PILOTE V10.93
- Vérification statique APK 10.93/230, ref 4dfc253 ; proposition US04G-CORR-01 ; risque AC03 US05A-AMEL-01 ; lot A US04B-AMEL-01 présent. Voir reviews/game-design/2026-12-15-V10.93-PROGRESSION.md. Aucun test physique ni modification applicative.

## 2026-12-15 — US-PARTAGE-06
- Proposition classement partagé facultatif, document borné, coûts Spark et contrôle sécurité ; Hosting seul actuellement utilisé pour événements selon propriétaire. Aucun service supplémentaire activé.

## 2026-12-15 — US-PARTAGE-06, révision D-023
- Principes approuvés : NC conservé, relais temporaire NR, classement et historique locaux, accès à tous les participants, trafic ciblé. Firestore/Auth reste une hypothèse ; contre-expertise Claude obligatoire avec ADR et arrêt avant développement. Aucun service activé.

## 2026-12-15 — US-PARTAGE-06, lot 0 (Claude)
- ADR-001 déposé : six candidats comparés, alternative recommandée (Firestore sans enveloppe, REST natif), poids d'APK mesurés, protocole simulé, 12 décisions à arbitrer. Règles non exécutées en émulateur. Aucun service activé, aucun dépôt du jeu modifié.

## 2026-12-15 — US-PARTAGE-06, lots 1 et 2 (Claude)
- Audit contradictoire des règles Firestore (faille signalée par PILOTE corrigée), exécuté en émulateur. Rapport des lots 1 et 2, révision § 13 de l'ADR-001. Code du jeu en branche locale, non poussé. Aucun service réel.

## 2026-12-16 — US-TECH-04, lot 0 (Claude)
- Étude seule de la migration vers com.asya.numchase : base V11.05/242, inventaire des impacts, signature, données, plan et risques. Aucun code, clé, compilation ni service touché.
- US-TECH-04, lot 1 (Claude) : migration minimale en branche locale (applicationId, namespace, 33 fichiers Kotlin, lien de partage, documentation). Rien de poussé, rien compilé.
- US-TECH-04, lot 1 : compilation de contrôle réussie (clé jetable, `com.asya.numchase.ctl`, 12 441 630 octets, 83 tests Kotlin sans échec). Aucun appareil, aucune clé durable.
- US-TECH-04 : migration `com.asya.numchase` fusionnée dans `main` du jeu (V11.10 / 247, `96ae469`). Suite navigateur, CI, clé durable et recette sur appareil restent à faire.
