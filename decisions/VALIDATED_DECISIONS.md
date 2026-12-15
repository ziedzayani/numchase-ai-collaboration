# Registre des décisions — import PILOTE
Date de consolidation 13/12/2026 ; dates d'origine souvent inconnues (H antérieur au 12/12 ; D et R récents). APPROVED signifie que la décision est rapportée comme explicitement validée dans les sources disponibles, non qu'elle a été implémentée/testée. REQUESTED et PROPOSED sont conservés dans le même index pour éviter confusion ; seuls APPROVED font foi. Source D = échanges propriétaire, H = dossier maître V7, C = contexte commun, R = rapports Claude. Les impacts sont les contrats et périmètres indiqués ; voir fichiers context correspondants. Remplacements détaillés dans DECISION_HISTORY. Toute décision doit être confirmée par propriétaire en cas de contradiction.

| ID | Sujet | Décision / impact | Justification | Source | Statut | Version/périmètre |
|---|---|---|---|---|---|---|
|D-001|Gouvernance|Propriétaire arbitre ; pas de push/code/CI/dépense/publication/clé sans accord|Préserver contrôle et données|H,C,D|APPROVED|Toutes|
|D-002|Carnet|Carnet intouchable directement et indirectement, manuel|Préserver stratégie et acquis|H,C,D|APPROVED|US03–US04G|
|D-003|Moteur|Conserver règles, 23 pouvoirs, 14 opérations, 3 filets, 11 quartiers, 355 images, 10 langues, pas de fuite ni déduction automatique en partie scorée|Équité et identité|H,C,D|APPROVED|Toutes|
|D-004|Hors ligne|Jeu gratuit autonome, pas de serveur dédié ; Firebase minimum|Coûts et accès|C,D|APPROVED|US05|
|D-005|Poids|Objectif <15 000 000 octets ; 16M non approuvé|Qualité sans surpoids|C,D|APPROVED|Android|
|D-006|Économie|B+ gains 20/30/40/50 et 5/5/10/10 ; prix inchangés, quatre packs garantis capacité 5 atomique|Gratuit viable et transactions sûres|C,D|APPROVED|V10.84|
|D-007|Sauvegarde|NEF2 progression uniquement, lecture NEF1 ; pas de monnaie/pouvoirs|Préserver acquis et sécurité|H V7,C|APPROVED|V10.77+|
|D-008|Thème|#111D31/#F5F6F8/#FFD447 ; bleu menus, lecture claire, pas fond général illustré ; icônes originales|Moderniser sans dénaturer|D,C|APPROVED|US04G|
|D-009|Accueil|GT compacte Carte/QG/Bureau ; Entre amis Multi/DvF/Atelier/Défie un ami ; Jouer seul Solo/Défis/quotidien ; Événements distinct|Accès directs, moins cadres|D,C|APPROVED|US04G|
|D-010|Grilles|9=3×3,15=5×3,30=8+8+8+6 centrée, cellules égales ; 50 à étudier|Lisibilité et densité|D,C|APPROVED|US04G|
|D-011|Pédagogie|Tutoriel court, boucle dans les deux sens, capture manuelle fictive sans gain, rappel public avant déplacement|Moins de charge mentale|D,C,R|REQUESTED|US04F|
|D-012|Prototype|Tour normal 5 appuis ; 4 appuis désactivé jusqu'à essai TEST|Ne pas imposer rythme sans preuve|D,R|APPROVED|V10.89|
|D-013|Gel|US04F et US05 gelées ; session3 exclusive thème ; recette cumulative unique|Éviter extensions et conflits|D,R|APPROVED|13/12/2026|
|D-014|Commerce|Vente chapeaux coupée, FAMILY_READY=false, US05F différée, pas de hasard payé|Protection des joueurs et conformité|C,R,D|APPROVED|US05|
|D-015|Portefeuille|Transfert ponctuel, manuel, synchro régulière off ; pas fusion max/somme, baisse à reconnexion|Coûts/consommables|R,C|REQUESTED|US05E|
|D-016|Certificats|Neuf seuils et honneur distinct ; preuves, aucun achat/pub|Prestige réel|H V6|APPROVED|US04C|
|D-017|Dépôt collaboration|Public autorisé uniquement pour ce référentiel ; aucun code, secret ni APK|Mémoire collective|D 13/12/2026|APPROVED|Documentation|
|D-018|Tests tactiles|Pastilles min36 px et 6 px d'écart, inventaire accessible ; recette physique encore due|Éviter erreurs de sélection|R,C|REQUESTED|792ad1b|
|D-019|PT|PT-BR orientation future sans chantier traduction immédiat|Cohérence linguistique|R,C|PROPOSED|Post stabilisation|
|D-020|Signature|Ne pas écraser/désinstaller version personnelle, préserver clé permanente|Conserver données|C,D|APPROVED|Android|
|D-021|Questionnaire|Règles tours/chronos/score existantes ; aucune hausse difficulté pour vendre|Équité|H,D|APPROVED|US05|
|D-022|US04D|Répliques/animations élites d'après faits publics ; arrestation prouvée distincte dossier|Immersion sans fuite|H V6/V7|APPROVED|V10.77+|
|D-023|Défie un ami|NC conservé ; relais temporaire automatique des résultats équivalents NR ; classement calculé et conservé localement sur chaque téléphone ; tous les participants y accèdent ; aucun trafic relais hors usage concerné ; mode manuel préservé. Firestore/Auth hypothèse à challenger par Claude avant développement, aucune activation autorisée.|Simplicité, confidentialité, coûts, jeu autonome|D 15/12/2026|APPROVED (principes uniquement)|US-PARTAGE-06, lot 0 avant arbitrage|
