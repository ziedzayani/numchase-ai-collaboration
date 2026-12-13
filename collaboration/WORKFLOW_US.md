# Flux de travail par US — GitHub d'abord

Date : 2026-12-13. Orientation explicitée par Zied : préparer les US directement dans le référentiel GitHub ; ne plus transmettre leurs prompts ni leurs rapports par copier-coller entre les IA. Les conversations sont des espaces de travail renouvelables, pas des archives de référence.

## 1. Source de vérité et accès
- Le dépôt documentaire ziedzayani/numchase-ai-collaboration et son main après revue constituent la source de référence. Une PR ouverte contient des propositions, pas des décisions acquises. Si une mission vise une PR précise, relever son numéro/ref et sa tête ; ne pas la confondre avec main.
- L'identifiant original de l'US est la clé stable. Résoudre son emplacement via user-stories/INDEX.md, même si sa fiche change de dossier. Ne jamais fabriquer une US concurrente pour la même évolution. Un ticket GitHub Issues peut servir de pointeur et de suivi si utile, sans dupliquer la spécification Markdown.
- Une conversation doit pouvoir lire la version récente du dépôt ; pour écrire, elle doit disposer d'un accès GitHub autorisé. Vérifier ces capacités au début de la mission. La simple sélection d'un plugin de rôle ou la présence de mémoire ne donne pas accès à GitHub. Si écriture bloquée, le signaler et ne pas annoncer un commit.
- Le dépôt est public : aucune clé, donnée personnelle, URL privée de conversation, code du jeu, APK ou ressource graphique non autorisée. Les artefacts de test non publiables restent dans un emplacement privé autorisé et sont référencés par métadonnées.

## 2. Préparer une US (PILOTE / ATELIER)
Lire contexte, décisions, index, anomalies et état courant. Chercher doublons et dépendances. Rédiger ou enrichir la fiche existante avec le modèle templates/USER_STORY_TEMPLATE.md. Y inscrire un cahier de réalisation autonome : pourquoi, quoi, règles, exclusions, critères mesurables, base/version, cas limites, tests, livrables et responsable. Inscrire les arbitrages et leur statut ; ne pas décider à la place du propriétaire. Créer une branche documentaire, commit et PR ; mettre à jour l'index avec les références. Une US préparée reste PROPOSED tant que Zied ne l'a pas approuvée ; elle ne déclenche aucun travail automatiquement.
Après approbation, enregistrer la décision et la référence exacte de la spécification autorisée. Utiliser APPROVED puis REQUESTED uniquement lorsque les conditions correspondantes sont réunies. Publier le lien vers la fiche/PR et son ID, pas un long prompt à recopier.

## 3. Ouvrir une conversation de travail
Zied ouvre une conversation ChatGPT ou Claude, dans l'environnement adapté au rôle, et indique uniquement l'ID d'US (ou son lien GitHub ; préciser la ref/PR si elle n'est pas dans main).
Exemples de commandes courtes :
- « Claude, reprends US04G depuis numchase-ai-collaboration. »
- « VIGIE, audite la livraison US04G référencée sur GitHub. »
- « PILOTE, prépare l'US suivante et enregistre-la sur GitHub. »
Ce sont des exemples, pas des ordres d'exécuter actuellement ces US.

L'agent lit AGENTS.md ou CLAUDE.md, l'index, la fiche et les décisions/rapports liés, et annonce ID, ref/commit, rôle, portée et éléments manquants. Il vérifie l'autorisation distincte d'implémenter dans le dépôt applicatif avant tout changement de code. Il ne demande pas à Zied de copier la fiche. Si GitHub est indisponible, déclarer le blocage ; ne pas prétendre avoir repris le dernier état.

Nom conseillé : « Claude — US04G » ou « VIGIE — US04G ». Il s'agit d'une liaison logique par ID, pas d'une intégration native entre conversations ChatGPT et Claude. Aucune conversation n'est ouverte ou supprimée automatiquement.

## 4. Ajouter des US à une conversation existante
Autorisé pour deux ou trois US compatibles, ou une suite logique de corrections. L'agent lit chaque nouvelle fiche et vérifie priorité, approbation, dépendances, conflits et fichiers partagés ; il inscrit les IDs dans son lot et dans le rapport. Conserver un statut, des commits et des tests propres à chaque US. Une conversation n'est pas une autorisation de développer tout le backlog. Les gels US04F et US05 restent applicables.

## 5. Implémenter, transmettre et revoir sans copier-coller
Claude travaille selon le mandat technique autorisé et enregistre ses résultats documentaires dans ce dépôt : rapport daté, ID(s) US et échanges, commits applicatifs et version déclarés, preuves de tests, anomalies, limitations, ressources autorisées, actions restantes. Utiliser collaboration/CLAUDE_TO_CHATGPT.md et templates/PASSATION_TEMPLATE.md. Pour chaque lot, un rapport distinct dans collaboration/contributions/ (ou une revue dans reviews/), avec liens depuis la fiche US et l'index si nécessaire. Une branche/PR documentaire sépare les contributions concurrentes. Pas de secrets, pas de copie du code.
VIGIE et ATELIER ouvrent ou reprennent une conversation en donnant le même ID. Ils lisent la fiche et le rapport de livraison à la ref indiquée, exécutent les contrôles réellement accessibles et enregistrent leurs revues sur GitHub. PILOTE consolide et sollicite Zied pour les décisions, puis enregistre leur résultat. Les corrections font l'objet de nouveaux échanges liés, jamais d'un effacement du rapport précédent. Les agents ne se lancent pas mutuellement automatiquement ; chacun intervient quand sa conversation est sollicitée.

## 6. Clôturer une US ou un lot et libérer la conversation
Avant suppression, consigner :
- état réel de chaque US (PROPOSED, APPROVED, REQUESTED, IMPLEMENTED, TESTED, VALIDATED, REJECTED, DEFERRED ou UNKNOWN) et état du lot ; VALIDATED requiert preuves et validation du propriétaire ;
- version, commits, liens vers rapports, tests, décisions, preuves et anomalies ; mettre à jour INDEX.md, les registres et STATUS.json uniquement sur les changements pertinents ;
- éléments restant à faire, propriétaire, blocages et point précis de reprise ; aucun travail en cours ne doit rester uniquement dans le chat ;
- références des pièces utiles et vérification qu'elles sont conservées dans un emplacement autorisé indépendant de la conversation ;
- commit distant et PR relus. Pour les données de référence, vérifier leur intégration dans main ou, si revue en attente, leur présence durable dans une branche/PR identifiée et leur statut non approuvé. Ne pas supprimer la branche de passation avant intégration.

Une US terminée au sens technique n'est pas nécessairement VALIDATED. Une session peut aussi être arrêtée ou bloquée avec une passation complète. Lorsque le dossier durable permet la reprise, l'agent remet un bilan bref et le lien GitHub ; Zied peut supprimer manuellement la conversation ou l'archiver. Ne jamais supprimer une conversation, une PR, des données ou un fichier privé sans autorisation. La suppression d'un chat ne doit pas servir à supprimer des preuves ou à effacer l'historique Git. Une prochaine conversation peut reprendre uniquement à partir de GitHub, même si la mémoire ChatGPT est indisponible.

## 7. Limite de l'automatisation
Ce protocole est utilisable avec les accès GitHub existants ; aucune liaison native, notification automatique, orchestration, lancement de Claude, suppression de chat ou serveur MCP n'a été créée. Une application d'orchestration future est un chantier distinct. Le propriétaire conserve les validations et l'ouverture des missions. Aucun push applicatif, publication, dépense ou activation de service n'est autorisé par le simple fait d'avoir une US dans GitHub.
