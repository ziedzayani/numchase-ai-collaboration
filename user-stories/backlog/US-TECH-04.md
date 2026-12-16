# US-TECH-04 — Migration définitive de l'identité Android

**Statut :** PROPOSED (cible explicitement demandée par le propriétaire le 16/12/2026 ; réalisation non autorisée par cette fiche). **Priorité proposée :** haute, avant bêta/publication et configuration définitive des services. **Version cible :** à réserver avec PILOTE. **Responsable proposé :** Claude Android/cumulative ; revue indépendante VIGIE, coordination PILOTE.

## Contexte et objectif
En tant que propriétaire, je souhaite donner à NumChase son identité Android définitive et éviter les désinstallations répétées dues aux signatures incompatibles. Identifiant historique constaté sur l'APK V10.90/227 : `com.atelier.numeroenfuite`. Nouvel applicationId demandé : **`com.asya.numchase`**. Nom commercial NumChase inchangé. Namespace Android principal et packages Java/Kotlin propres au jeu à migrer vers le nouveau namespace ; ne pas renommer les bibliothèques tierces ni les contrats historiques sans nécessité. La nouvelle identité constitue une application distincte : coexistence possible, données privées non transférées automatiquement.

Derniers états documentaires concurrents : PR #4 rapporte V11.00/237, main applicatif ced7be7 ; PR #5 rapporte V11.02/239, 83ece2f, avec suite complète V11.02 non terminée. Ces rapports ne sont pas un contrôle indépendant de Git applicatif. Claude doit vérifier la tête réelle et les variantes avant de proposer sa base ; ne pas repartir automatiquement de V10.90.

## Cahier de réalisation autonome

### Lot 0 — Étude seule
Inventorier applicationId/namespace/packages réels, variantes TEST/PROD, manifeste fusionné, Gradle, imports R/BuildConfig, composants Android, autorités de providers/URI, règles R8/ProGuard, JNI/reflection, scripts/tests/build-info, stockage WebView/DataStore, sauvegardes/Keystore, liens profonds et identifiants externes. Identifier les chaînes historiques à conserver (protocoles, formats, identifiants de données), sans remplacement global aveugle. Cartographier Play Games, Google Play App Signing, Billing, OAuth, Firebase/App Check, règles/configurations et relais US-PARTAGE-06, sans modifier les services distants. Vérifier les conséquences pour coexistence et future publication (identifiant unique, disponibilité à confirmer par voie autorisée).
Proposer une stratégie de signature permanente : même applicationId, certificat compatible et versionCode croissant pour les futures mises à jour. Inventorier uniquement les empreintes publiques et les usages de clés existantes ; aucune nouvelle clé ni secret publié. Séparer clé d'envoi et clé de signature Play si applicable. Respecter les variantes existantes ; aucun nouveau suffixe TEST/BETA imposé par cette US.
Analyser migration des données : conserver l'ancienne application et son sandbox. NEF2/NEF1 transfèrent uniquement la progression selon leur contrat ; pas de monnaie/pouvoirs. Pour portefeuille, pouvoirs, droits et sauvegardes non exportables, documenter options, risques de duplication et limites ; tout mécanisme supplémentaire fait l'objet d'un arbitrage séparé. Aucun accès forcé au sandbox ni effacement.
Livrer plan, liste de fichiers, impacts, dépendances, critères, propositions de base/version/signature et risques. **Arrêt pour autorisation explicite avant modification applicative, création de clé ou compilation.**

### Lot 1 — Migration minimale (après autorisation distincte)
Modifier applicationId, namespace et packages internes ; adapter imports, manifestes, tests, références nécessaires et automatisation de build. Préserver contrats réseau, schémas de stockage et formats ; inventorier et justifier chaque occurrence historique restante. Aucun changement de fonctionnalité ni activation distante. Faire des commits applicatifs distincts en local, reconstruire uniquement ce qui est nécessaire. Compilation/signature seulement sur accord distinct ; aucun push applicatif/CI distante.

### Lot 2 — Recette (après autorisation distincte)
Valider l'APK exact et les deux scénarios : installation parallèle ancienne/nouvelle identité ; mise à jour A vers B sous la nouvelle identité avec la même signature compatible, sans effacement, versionCode augmenté. Utiliser uniquement des appareils/profils de test autorisés et des données fictives. Ne jamais désinstaller ni écraser la version personnelle.

## Contraintes / invariants
Carnet strictement intouchable (HTML, styles calculés/hérités, pixels, grille, commandes, historique, marques, déplacements). Préserver règles/moteur, 23 pouvoirs, 14 opérations, 3 filets, 11 quartiers, 355 originaux sans recompression, 10 langues et RTL, thème US04G, correctifs et économie, autonomie gratuite hors ligne, NET_PROTOCOL 26, FRIEND_ENGINE 3, DATA_GEN, NEF2/NEF1 progression uniquement, relais et mode manuel selon état autorisé. APK <15 000 000 octets, exception non approuvée. Pas de vente de chapeaux, FAMILY_READY=false, US05F différée. Pas de changement de protocole ou droit économique non autorisé. Aucune dépense, nouvelle clé, activation Firebase/Blaze, monétisation, publication, déploiement, CI distante ou push applicatif sans accord distinct. Pas de code, APK, ressources non autorisées ni secrets dans le dépôt documentaire public.

## Critères d'acceptation
| ID | Attendu observable |
|---|---|
| PKG-01 | applicationId APK final com.asya.numchase, namespace et packages internes conformes ; manifestes fusionnés/variantes contrôlés |
| PKG-02 | compilation locale autorisée sans erreur ; imports, providers, R8, ponts natifs et démarrage opérationnels |
| PKG-03 | coexistence avec com.atelier.numeroenfuite ; données de l'ancienne app intactes |
| PKG-04 | deux builds du nouvel ID signés de façon compatible, versionCode croissant, mise à jour sans désinstallation ni perte de progression, portefeuille, pouvoirs, préférences et historique |
| PKG-05 | NEF2/NEF1 conformes (progression uniquement) ; aucune duplication ou perte silencieuse ; pas de migration économique promise sans preuve |
| PKG-06 | sauvegardes, restauration, partage, liens/URI, WebView, Play Games et interfaces natives vérifiés ou limite explicitée ; services distants non activés |
| PKG-07 | multijoueur Wi-Fi et partage, confidentialité et relais compatibles dans le périmètre autorisé |
| PKG-08 | aucun changement du carnet (comparaison avant/après), des règles, de l'économie, du thème ou des ressources ; 10 langues/RTL préservés |
| PKG-09 | inventaire des anciennes références restantes et justification, aucun secret embarqué, permissions/SDK inchangés sauf autorisation |
| PKG-10 | taille exacte <15 000 000 octets, SHA-256, certificat/apksigner, manifeste, build-info et correspondance Git/source/APK |
| PKG-11 | suite de non-régression exécutée, résultats bruts et intermittents documentés ; validation physique séparée |
| PKG-12 | signature permanente sous contrôle propriétaire, procédure sécurisée pour mises à jour et Play App Signing ; aucun nouveau service actif |

## Cas limites et tests
Tester installation parallèle, mise à jour avec bon certificat et rejet avec certificat incompatible (sur appareils de test), arrêt brutal, restauration, stockage indépendant, export/import, absence de réseau, partage ancien/nouveau, doublons et reprises, permissions/providers/URI, accès WebView et données natives. Comparer ressources individuelles et carnet à la base réelle. Distinguer statique, simulation, navigateur, émulateur et téléphone. Aucun test non réalisé annoncé réussi. Conserver preuves privées si non publiables.

## Livrables, reprise et décision
Lot 0 : inventaire, plan et arbitrages, base Git et versions vérifiées, risques, stratégie de données/signature, proposition de recette. Lots suivants seulement après accord : diff ciblé, résultats bruts, rapport de compatibilité, métadonnées APK exactes, preuves de mise à jour et coexistence, rapport de passation et revue VIGIE. Inscrire rapports dans le dépôt de coordination avec références, pas de binaires ou code.
Demande : [VIGIE-20261216-US-TECH-04](../../collaboration/contributions/2026-12-16-VIGIE-US-TECH-04.md). Références : [contexte Android](../../context/ANDROID.md), [décisions](../../decisions/VALIDATED_DECISIONS.md), [flux](../../collaboration/WORKFLOW_US.md), [US-TECH-03](../implemented/US-TECH-03.md).
Identité demandée par le propriétaire ; priorité, responsable, version cible, stratégie de clé, migration de données et lancement restent à confirmer. Statut PROPOSED ; aucun développement démarré.

**Lot 0 livré (16/12/2026) :** [rapport Claude](../../collaboration/contributions/2026-12-16-CLAUDE-US-TECH-04-LOT0.md) ; statut inchangé (PROPOSED), arbitrages D1-D8 en attente.

**Lot 1 réalisé en local (16/12/2026) :** [rapport Claude](../../collaboration/contributions/2026-12-16-CLAUDE-US-TECH-04-LOT1.md) ; branche applicative non poussée, aucune compilation. Statut inchangé (PROPOSED).
