# US05B — Économie Chapeaux / B+

**Statut documentaire :** IMPLEMENTED (rapporté ; niveau de preuve non équivalent à VALIDATED). **Version/périmètre :** V10.84/88 ; gel. **Priorité :** préserver à la fusion ; ne pas rouvrir sans défaut. **Source :** H: Prompts/06_US05B_Economie_Chapeaux.md, addendum ; C,R V10.84.

## Objectif et règles fonctionnelles
Gains fixes et quatre packs, prix conservés, transactions atomiques/idempotentes, offline, capacité 5, pas monétisation punitive.

## Contrats, dépendances et cas limites
Lire [référence métier](../../context/MONETIZATION.md) pour le détail de règles, variantes, contraintes graphiques et cas limites, ainsi que [décisions](../../decisions/VALIDATED_DECISIONS.md), [anomalies](../../quality/KNOWN_BUGS.md) et [critères communs](../../quality/ACCEPTANCE_CRITERIA.md). Préserver les invariants et les travaux des autres sessions. Les valeurs historiques contredites par une décision récente ne sont pas des ordres à implémenter.

## Critères d'acceptation et preuves
Vérifier le contrat métier indiqué, tester cas limites/public vs secret/annulation/reprise selon le périmètre ; comparaison avant/après, sources et tests reproductibles, 5 tailles et 10 langues si UI. Vérifier moteur, économie et carnet lorsque touchés directement ou indirectement. Distinguer tests rapportés et réexécutés, validation physique et humaine. Ne pas déclarer VALIDATED sur simple rapport ; voir historique des APK.

## Ressources
Source historique ou rapport référencé ci-dessus, [inventaire des actifs](../../assets/references/INDEX.md). Les originaux ne sont pas tous disponibles publiquement. Cette fiche consolide les exigences connues ; les critères détaillés non retrouvés restent à compléter par le détenteur du prompt original.
