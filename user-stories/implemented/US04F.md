# US04F — Le Premier Pas

**Statut documentaire :** IMPLEMENTED (rapporté ; niveau de preuve non équivalent à VALIDATED). **Version/périmètre :** V10.89 + 792ad1b ; gel, humains non testés. **Priorité :** préserver à la fusion ; ne pas rouvrir sans défaut. **Source :** R V10.87, V10.89, stabilisation 792ad1b.

## Objectif et règles fonctionnelles
Tutoriel court, rappel avant mouvement, cible distincte, première victoire et feedback exact ; boucles deux sens, aucun gain fictif, carnet inchangé. Objectifs <10 s et 60–90 s à mesurer.

## Contrats, dépendances et cas limites
Lire [référence métier](../../context/ONBOARDING.md) pour le détail de règles, variantes, contraintes graphiques et cas limites, ainsi que [décisions](../../decisions/VALIDATED_DECISIONS.md), [anomalies](../../quality/KNOWN_BUGS.md) et [critères communs](../../quality/ACCEPTANCE_CRITERIA.md). Préserver les invariants et les travaux des autres sessions. Les valeurs historiques contredites par une décision récente ne sont pas des ordres à implémenter.

## Critères d'acceptation et preuves
Vérifier le contrat métier indiqué, tester cas limites/public vs secret/annulation/reprise selon le périmètre ; comparaison avant/après, sources et tests reproductibles, 5 tailles et 10 langues si UI. Vérifier moteur, économie et carnet lorsque touchés directement ou indirectement. Distinguer tests rapportés et réexécutés, validation physique et humaine. Ne pas déclarer VALIDATED sur simple rapport ; voir historique des APK.

## Ressources
Source historique ou rapport référencé ci-dessus, [inventaire des actifs](../../assets/references/INDEX.md). Les originaux ne sont pas tous disponibles publiquement. Cette fiche consolide les exigences connues ; les critères détaillés non retrouvés restent à compléter par le détenteur du prompt original.
