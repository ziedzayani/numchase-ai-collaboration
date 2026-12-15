# US04G-CORR-01 — La Grande Traque : rendre chaque victoire visible sur la carte
15/12/2026 — PROPOSED, P1 proposée avant bêta. Parent US04G ; dépendances US04F et US05A-AMEL-01. Demande propriétaire : enchaîner les enquêtes donne l'impression de répéter la même partie ; montrer Digo avancer après victoire. Voir [revue V10.93](../../reviews/game-design/2026-12-15-V10.93-PROGRESSION.md).

État au 15/12 (Claude) : lancée par Zied à 9 h 17 ; IMPLEMENTED sur 309cdc3 (BROWSER), non poussée — [rapport](../../collaboration/contributions/2026-12-15-CLAUDE-US04G-CORR-01.md).

## Objectif
En tant que joueur, voir l'avancement réel après chaque victoire ordinaire et identifier l'enquête suivante. Préserver la rapidité du parcours et la célébration actuelle.

## Proposition
- Après victoire sur l'enquête courante non rejouée : conserver le résultat/les récompenses existants ; le bouton principal ramène au quartier, au lieu de lancer directement une nouvelle partie. Afficher l'enquête gagnée (étoiles réelles), l'enquête suivante déverrouillée et le compteur réel. Le bouton « Enquête n » reste disponible immédiatement. Ce choix ajoute potentiellement un appui par victoire ; à valider avec le propriétaire/novices. Pas de lancement automatique par défaut.
- Déclencher le déplacement à partir de la transition réelle de victoire, pas de la dernière carte visitée. Utiliser le chemin SVG existant et les positions des deux enquêtes ; cadrer les deux étapes autant que possible, garantir accès au coffre et à toutes les étapes par défilement. Animation 1–1,5 s maximum proposée, interruptible, une seule fois ; état final immédiat si animations réduites, fermeture/reprise sûre. Aucun temps de jeu décompté, pas de fausse animation de marche si aucun sprite animé.
- Remplacer le buste hunter-main par une illustration existante en pied (gc-digo-hi ou gc-digo-file, choix visuel ATELIER), mise à l'échelle contain, sans coupe ni chevauchement des chiffres, étoiles, cadenas, coffre ou fugitifs. Respecter les ressources originales, ne pas les régénérer. Pas de refonte des cadres/couleurs/carte.
- Défaite/rejeu, abandon, reprise, replay historique, opérations spéciales, événements, autres modes : ne pas avancer la carte ni inventer de récompense. Enquête 10 : conserver intégralement cérémonie, coffre, bilan et arrivée quartier suivant (pas de doublon).
- Traiter le risque de sauvegarde identifié dans l'audit US05A-AMEL-01 séparément ; le passage par carte ne doit pas retarder, dupliquer ou faire perdre les cadeaux existants, ni les réattribuer.

## AC
AC01 — Enchaîner enquêtes 1→2→3→4→5, depuis démarrage direct et carte non visitée : chaque vraie victoire, étoiles et déplacement exacts, état 1/10 etc. ; CTA immédiatement utilisable, pas de nouveau score ni gain.
AC02 — Animation non bloquante, répétition/rotation/redimensionnement/retour rapide/relance, animations réduites et TalkBack : état réel lisible et accessible. Pas de marche sur défaite ou replay.
AC03 — Enquête 9→10→11, élite, coffre, cérémonie/chapitre/quartier ; aucune duplication de droits, cadeaux, XP, missions ou chapeaux, reprise correcte.
AC04 — 5 tailles ×10 langues, RTL, gros texte, capture réelle : Digo entier et identifiable, chemin et étapes accessibles, pas de contrôle couvert, carte exploitable et centrée ; carnet inchangé pixel/HTML/styles/interactions/historique.
AC05 — Régression moteur à graines/actions fixes, règles, économie, sauvegardes, tous modes et US récentes ; pas d'animation obligatoire ni retouche générale du thème. Comparaison durée et nombre d'appuis, 5–10 novices : comprennent-ils qu'ils avancent ?
AC06 — Commit et tests ciblés séparés, une recette cumulative et APK final sur autorisation ; rapport GitHub, preuves et limites. Pas de push applicatif/CI/Firebase/commerce/publication sans accord distinct. Taille <15M.

Statut : proposition de correction sur demande utilisateur ; le propriétaire autorise le lancement et valide l'ergonomie. PILOTE, référentiel de secours. Aucun code applicatif modifié.
