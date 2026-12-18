# Registre anomalies (preuve et suivi)
| ID | Anomalie | Gravité proposée | État | Référence / test restant |
|---|---|---|---|---|
| BUG-001 | Tutoriel trop long, charge mentale, premier raté | élevée UX | correction rapportée | US04F V10.87/89 ; novices requis |
| BUG-002 | Réduction animations bloquait étape3 | élevée | corrigé rapporté | 6d50b88 ; tester physique |
| BUG-003 | Raté suggérait élimination permanente | moyenne | corrigé rapporté | V10.89, mouvement réel seulement |
| BUG-004 | Pastilles 32 px serrées, 2/10 touchers erronés | moyenne | corrigé rapporté | 792ad1b 36px/6px, 165 touchers 0 ; Android/TalkBack |
| BUG-005 | Échec intermittent US04A 6–7 joueur3 sans preuve | moyenne | test déterministe rapporté | 0d4744d, cas rare légitime gardé séparément, recette cumulative |
| BUG-006 | Intermittent US04A 8–9 Wi-Fi | moyenne | ouvert/non reproduit | 4/4 après échec, reproduire sans masquer |
| BUG-007 | Génie question rare peu informative | moyenne à confirmer | différé | moteur/FRIEND_ENGINE3, preuve source nécessaire |
| BUG-008 | Ancien test boutique instable | inconnue | historique à vérifier | H V7, cause inconnue ; ne pas déclarer encore actif sans test |
| BUG-009 | PT mélange registres, JA/KO tournures | faible | 5 chaînes corrigées rapportées | 792ad1b, relecture native restante |
| BUG-010 | Logo THE NUMBER HUNT | moyenne UX | ouvert | remplacer texte sur original après accord |
| BUG-011 | Cadres, fond général illustré, grands blancs, raccourcis omis dans maquettes | moyenne UX | US04G en cours | vrais écrans et CSS à auditer |
| BUG-012 | Confort sans compte payé non accordé | élevée | corrigé rapporté | a4f0090, propriété Play, achat test et remboursement |
| BUG-013 | Confort durée non rachetable | élevée | corrigé rapporté | 2fb56ad, consommation temporaire vs ack permanent |
| BUG-014 | Économie : reprise, double droit/crédit, changements détenteur, historique | élevée | corrections rapportées | audits S2, tests simulés ; Firestore réel non testé ; détails sensibles privés |
| BUG-015 | Réserve restaurée après consommation offline perdue | limite produit | ouvert/assumé selon R | téléphone perdu avant sync ; pas promesse absolue, arbitrage |
| BUG-016 | SDK et consentement/âge avant réseau | élevée à vérifier | non testé réel | FAMILY_READY false, vérifier traffic et SDK |
| BUG-017 | Chargement natif Skills privés | faible projet | ouvert | secours fichier ; pas un bug jeu |
| BUG-018 | Ancien cadre fill exception contraste | faible à confirmer | documentée R | vérifier rendu et WCAG réel |
| BUG-019 | Lettre/preuve redevient question OUI/NON sur familles non déclaratives, dont double intervalle | élevée UX/game design | constat physique rapporté + cause statique confirmée Git et APK V10.89 ; correction à faire | [US04A-CORR-01](../user-stories/approved/US04A-CORR-01.md), [audit](../reviews/game-design/2026-12-14-US04A-CORR-01.md) ; version du téléphone à confirmer |
| BUG-020 | Chronomètre Solo classique repart pendant le film ouvert depuis Pause ; timeout/déplacement intempestifs | élevée, P0 proposé | signalement physique et cause statique confirmée Git/APK V10.89 | [US-PAUSE-01-CORR-01](../user-stories/backlog/US-PAUSE-01-CORR-01.md), [audit](../reviews/technical/2026-12-14-US-PAUSE-01-CORR-01.md) ; fermeture et autres chronos à tester |
Les sévérités PILOTE sont indicatives ; VIGIE confirme reproduction, attendu/observé, version et preuves. Ne pas publier recette d'exploitation d'une vulnérabilité ouverte. Les corrections rapportées restent à reproduire.
Sources : C = contexte commun NUMCHASE-STUDIO-CONTEXTE.md (13/12/2026) ; H = dossier maître V7 (12/12/2026, avant V10.80), notamment registres V6/V7 et prompts ; R = rapports Claude transmis le 13/12/2026 dans PILOTE ; D = décisions explicites dans les échanges avec le propriétaire. Voir collaboration/contributions/2026-12-13-PILOTE.md. Les rapports ne sont pas des tests reproduits.

Observation du 15/12/2026 (Claude, branche locale `us-partage-06-relais`, tête `a9f2cec`, suite complète sur Chromium 158) : deux échecs en un passage, non reproduits en rejouant chaque bloc seul 3 fois — `US-04A-LOT67` (Course et Points, proposition au même tour de table) et `US-TECH-03-WIFI` (champ inconnu dans une structure imbriquée, restes « zz6cp »). À surveiller avec O-010 ; voir [le rapport](../collaboration/contributions/2026-12-15-CLAUDE-US-PARTAGE-06-LOTS-1-2.md).
