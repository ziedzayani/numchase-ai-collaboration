# Demandes ChatGPT → Claude
Utiliser ID stable, émetteur PILOTE/ATELIER/VIGIE, destinataire Claude session, date, statut, US et décisions, commit base, portée autorisée, objectifs, critères, tests ciblés, contraintes, livrables, interdictions et points à arbitrer. Grouper 2–3 tâches compatibles, commits indépendants, une recette cumulative.
## Dernière consigne (reconstitution, pas nouvelle autorisation)
ID PILOTE-20261213-INTEGRATION ; statut IN_PROGRESS selon échanges ; destinataire S3 avec S1/S2. Références US04G/US04F/US05, D-013, O-001.
Fusionner main e893a4d et clôtures S1 792ad1b/0d4744d, S2 a4f0090, tête thème réelle ; vérifier disponibilité et historiques, résoudre conflits sans écrasement, régénérer pages. S3 seule centralise CSS ; carnet intouché. Confirmer versionCode, fournir preuves, une recette complète finale. Aucun push applicatif ou nouveau chantier sans accord distinct. Pas de décision de sortie.

## Transmission par référence
Inscrire les consignes complètes dans la fiche US approuvée ou dans un échange versionné lié, avec ID et ref. Remettre à Zied le lien et une commande courte identifiant la mission, pas un prompt à recopier. Ne pas envoyer de nouvelle demande automatique. Voir [WORKFLOW_US.md](WORKFLOW_US.md).

## PILOTE-20261214-US04A-CORR-01 — Demande de correction ciblée
Date : 2026-12-14 ; émetteur PILOTE ; destinataire Claude gameplay (session de la cumulative réelle, coordination US04G) ; type CORRECTION ; état OPEN / prête à lancer par Zied. US : [US04A-CORR-01](../user-stories/approved/US04A-CORR-01.md) ; parent US04A ; anomalie BUG-019 ; preuve [audit](../reviews/game-design/2026-12-14-US04A-CORR-01.md). Référence code auditée 30097522be07a44cfbca4c3c55299b672edda221, vérifier tête effective. Lire fiche complète, exécuter uniquement après lancement autorisé, rapport et revue directement dans GitHub. Pas de push applicatif/publication, pas de code ni APK dans dépôt public. Accusé de réception et rapport liés à cet ID. Aucun lancement automatique.

## PILOTE-20261214-PAUSE-CORR-01
Date 2026-12-14 ; PILOTE → Claude gameplay/cumulative ; CORRECTION ; OPEN, à lancer par Zied. [US-PAUSE-01-CORR-01](../user-stories/backlog/US-PAUSE-01-CORR-01.md), BUG-020, [audit](../reviews/technical/2026-12-14-US-PAUSE-01-CORR-01.md). Compatible avec US04A-CORR-01, priorité P0 proposée, commits/tests ciblés séparés, recette cumulative unique. Ne pas modifier le moteur, le carnet ou les règles Wi-Fi. Attendre autorisation de lancement, rapport directement sur GitHub.

## PILOTE-20261214-US04B-AMEL-01
Date 2026-12-14 ; PILOTE → Claude gameplay/cumulative ; REQUEST ; OPEN, à lancer par Zied. [US04B-AMEL-01](../user-stories/backlog/US04B-AMEL-01.md) : réduire le texte sans perdre d'information, respecter la chronologie et les effets réels, ne pas toucher aux cadres, au thème ni au carnet. Priorité P1 proposée, après P0 Pause et coordination US04A. Ne pas interrompre recette en cours. Rapport directement sur GitHub. Aucun lancement automatique.

## PILOTE-20261215-US05A-AMEL-01
15/12/2026 ; PILOTE → Claude cumulative ; OPEN, lancement par Zied. [US05A-AMEL-01](../user-stories/backlog/US05A-AMEL-01.md). Lot A découverte ; lot B deux cadeaux déterministes sous autorisation explicite, sécurité économique préalable. Préserver US05B, carnet, moteur, thème. Rapport direct GitHub.

## PILOTE-20261215-PROGRESSION
Proposition US04G-CORR-01 : [fiche](../user-stories/backlog/US04G-CORR-01.md) ; [revue V10.93](../reviews/game-design/2026-12-15-V10.93-PROGRESSION.md). À lancer par Zied, coordonner correction de sauvegarde AC03 US05A-AMEL-01 et lot B US04B-AMEL-01 restant à confirmer. Aucun développement automatique ni nouveau build autorisé ici.

## PILOTE-20261215-PARTAGE-06
[US-PARTAGE-06](../user-stories/backlog/US-PARTAGE-06.md) : préparer classement partagé à coût minimal, mode NC/NR préservé. Lot 0 audit et prototype local ; aucun service Firebase réel activé, Hosting événements inchangé. Lancement par Zied, arbitrages avant intégration réelle.

## PILOTE-20261215-PARTAGE-06-ARCHI
Révision D-023 de [US-PARTAGE-06](../user-stories/backlog/US-PARTAGE-06.md). Mission Claude architecte indépendant : challenger Firestore/Auth anonyme, comparer alternatives (dont RTDB et Play Jeux), mesurer coûts/poids/sécurité/maintenance, proposer mieux si justifié. NC intact, relais NR temporaire, classement local de tous les participants. Lot 0 uniquement sur lancement par Zied ; ADR et recommandation, arrêt pour arbitrage avant tout développement produit ou activation Firebase. Cette consigne remplace le cadrage précédent.

## VIGIE-20261216-US-TECH-04
16/12/2026 ; VIGIE → PILOTE / Claude Android cumulative ; REQUEST ; OPEN ; réception non confirmée. [US-TECH-04](../user-stories/backlog/US-TECH-04.md) — migration vers com.asya.numchase. [Passation](../collaboration/contributions/2026-12-16-VIGIE-US-TECH-04.md). Lot 0 étude seulement sur lancement par le propriétaire, puis arrêt pour arbitrage ; aucune modification applicative, nouvelle clé ou compilation autorisée ici.
