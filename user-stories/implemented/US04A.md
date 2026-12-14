# US04A — La Grande Diversité

**Statut documentaire :** IMPLEMENTED (rapporté ; niveau de preuve non équivalent à VALIDATED). **Version/périmètre :** V10.77 développement, tests 0d4744d ; audit Wi-Fi réel restant. **Priorité :** préserver à la fusion ; ne pas rouvrir sans défaut. **Source :** H: Prompts/US04A_La_Grande_Diversite_originale.md et clôture V7.

## Objectif et règles fonctionnelles
Investigations ponctuelles, réutiliser 14 opérations, coût question, public uniquement, classique/mixte et déterminisme ; cas rare aucune preuve, multi équité.

## Contrats, dépendances et cas limites
Lire [référence métier](../../context/GAME_RULES.md) pour le détail de règles, variantes, contraintes graphiques et cas limites, ainsi que [décisions](../../decisions/VALIDATED_DECISIONS.md), [anomalies](../../quality/KNOWN_BUGS.md) et [critères communs](../../quality/ACCEPTANCE_CRITERIA.md). Préserver les invariants et les travaux des autres sessions. Les valeurs historiques contredites par une décision récente ne sont pas des ordres à implémenter.

## Critères d'acceptation et preuves
Vérifier le contrat métier indiqué, tester cas limites/public vs secret/annulation/reprise selon le périmètre ; comparaison avant/après, sources et tests reproductibles, 5 tailles et 10 langues si UI. Vérifier moteur, économie et carnet lorsque touchés directement ou indirectement. Distinguer tests rapportés et réexécutés, validation physique et humaine. Ne pas déclarer VALIDATED sur simple rapport ; voir historique des APK.

## Ressources
Source historique ou rapport référencé ci-dessus, [inventaire des actifs](../../assets/references/INDEX.md). Les originaux ne sont pas tous disponibles publiquement. Cette fiche consolide les exigences connues ; les critères détaillés non retrouvés restent à compléter par le détenteur du prompt original.

## Correction ciblée demandée le 14/12/2026
Le test physique de Zied révèle une lettre affichée comme une question classique pour un double intervalle. Audit statique Git + APK V10.89 confirme couverture déclarative historiquement partielle. Voir [US04A-CORR-01](../approved/US04A-CORR-01.md) et [audit](../../reviews/game-design/2026-12-14-US04A-CORR-01.md). Ne pas rouvrir les règles, plans, moteur ni carnet ; pas de validation globale déduite.
