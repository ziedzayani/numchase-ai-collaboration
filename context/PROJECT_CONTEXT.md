# Contexte projet — état au 13/12/2026
NumChase est un jeu indépendant mobile de déduction, mémoire, anticipation et stratégie, dans un univers de détective et d'aventure. Le propriétaire décide. L'aventure motive, les mathématiques servent le raisonnement. Jouable gratuitement et hors ligne ; pas de serveur dédié. Firebase limité aux besoins indispensables, non activé en production selon les rapports.
## Invariants
Carnet du détective strictement intouchable (UI, grille, commandes, historique, marques, déplacements manuels, accès et héritage CSS). Préserver moteur et RNG, règles, 23 pouvoirs, 14 opérations, 3 filets, 11 quartiers/élites, 355 images sans recompression, FR EN AR ES IT DE PT ZH JA KO (RTL), sauvegardes et portefeuille. Aucune révélation d'informations secrètes ni aide automatique en partie scorée ; exceptions pédagogiques fictives et entraînement non comptabilisé. Les effets historiques des pouvoirs restent préservés.
## État des livraisons (rapporté, sauf mesures statiques dans reviews/technical)
- origin/main e893a4d, V10.89/226, contient les travaux V10.88 jusqu'à 59ec317 selon relevé session 1.
- Session 1 us-04f-stabilisation : 792ad1b (toucher/traductions), 0d4744d (test intermittent). Gelée, bundle et patchs annoncés, à importer.
- Session 2 us-05-socle-serveur : a4f0090 (clôture, fusion 665cada de V10.89 signalée), non poussée selon rapport ; US05 gelée. Auth complète seulement prototype.
- Session 3 us-04g-theme : 341311c sur V10.87 puis travail ultérieur, tête et fusion réelle à confirmer. Session 3 seule responsable CSS US04G.
- V10.90/227 proposée ; des captures V10.90 existaient déjà côté thème, numéro cumulatif à confirmer. Aucun résultat de fusion finale ni nouvel APK cumulatif fourni.
## Portes de validation
Intégrer toutes les têtes, reconstruire les pages, finir thème, compiler une seule version coordonnée, audit indépendant, deux téléphones, 5–10 novices, corrections ciblées, bêta fermée après accord. Aucun test physique, TalkBack réel ni validation Firebase réelle attestés. Pas d'extension de gameplay ou de commerce avant retours.
## Sources et priorité
Décisions récentes explicites > décisions historiques non contredites > rapports datés > hypothèses. Les documents historiques peuvent décrire un ancien état (minSdk23, objectif 10 Mo, ancien accueil, ancien cloud). Voir DECISION_HISTORY et OPEN_QUESTIONS. Ne pas reproduire une fonctionnalité déjà développée. Contexte partagé et plugins personnels : voir NUMCHASE_STUDIO.
Sources : C = contexte commun NUMCHASE-STUDIO-CONTEXTE.md (13/12/2026) ; H = dossier maître V7 (12/12/2026, avant V10.80), notamment registres V6/V7 et prompts ; R = rapports Claude transmis le 13/12/2026 dans PILOTE ; D = décisions explicites dans les échanges avec le propriétaire. Voir collaboration/contributions/2026-12-13-PILOTE.md. Les rapports ne sont pas des tests reproduits.
