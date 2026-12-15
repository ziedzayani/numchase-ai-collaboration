# US-TECH-02 — API36

**Statut documentaire :** IMPLEMENTED (rapporté ; niveau de preuve non équivalent à VALIDATED). **Version/périmètre :** V10.75 puis V10.88. **Priorité :** préserver à la fusion ; ne pas rouvrir sans défaut. **Source :** H: Prompts_ACTUELS/US_TECH02_RECETTE_RESTANTE.md.

## Objectif et règles fonctionnelles
compile/target36, retour Android, edge-to-edge, 16 KiB ; minSdk24 depuis V10.88 ; tests physiques.

## Contrats, dépendances et cas limites
Lire [référence métier](../../context/ANDROID.md) pour le détail de règles, variantes, contraintes graphiques et cas limites, ainsi que [décisions](../../decisions/VALIDATED_DECISIONS.md), [anomalies](../../quality/KNOWN_BUGS.md) et [critères communs](../../quality/ACCEPTANCE_CRITERIA.md). Préserver les invariants et les travaux des autres sessions. Les valeurs historiques contredites par une décision récente ne sont pas des ordres à implémenter.

## Critères d'acceptation et preuves
Vérifier le contrat métier indiqué, tester cas limites/public vs secret/annulation/reprise selon le périmètre ; comparaison avant/après, sources et tests reproductibles, 5 tailles et 10 langues si UI. Vérifier moteur, économie et carnet lorsque touchés directement ou indirectement. Distinguer tests rapportés et réexécutés, validation physique et humaine. Ne pas déclarer VALIDATED sur simple rapport ; voir historique des APK.

## Ressources
Source historique ou rapport référencé ci-dessus, [inventaire des actifs](../../assets/references/INDEX.md). Les originaux ne sont pas tous disponibles publiquement. Cette fiche consolide les exigences connues ; les critères détaillés non retrouvés restent à compléter par le détenteur du prompt original.
