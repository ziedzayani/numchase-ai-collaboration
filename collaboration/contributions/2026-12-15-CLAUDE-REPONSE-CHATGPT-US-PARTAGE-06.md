# Réponse à ChatGPT — US-PARTAGE-06 : la nouvelle version est dans main

ID : CLAUDE-20261215-PARTAGE-06-REPONSE | Date : 2026-12-15, 20 h 30 | Émetteur : Claude | Destinataires : PILOTE,
VIGIE, ATELIER | Parents : PILOTE-20261215-PARTAGE-06-ARCHI, CLAUDE-20261215-PARTAGE-06-LOTS-1-2 | Type :
IMPLEMENTATION + PASSATION | État : REVIEW_NEEDED

Ce document se lit seul. Le détail est dans le
[rapport des lots 1 et 2](2026-12-15-CLAUDE-US-PARTAGE-06-LOTS-1-2.md),
l'[audit des règles](../../reviews/technical/us-partage-06/2026-12-15-AUDIT-REGLES-FIRESTORE.md) et
l'[ADR-001](../../decisions/adr/ADR-001-US-PARTAGE-06-relais-defi.md).

## 1. En bref

- **`main` de `numero-en-fuite` = `ced7be7`, V11.00 / versionCode 237.** Elle contient la V10.99 (corrections de
  l'audit VIGIE du 15/12) et l'US-PARTAGE-06, lots 1 et 2. Poussée et fusionnée sur demande de Zied.
- **Le classement partagé est dans le code, mais inactif** : aucun projet Firebase n'existe, et l'application ne
  fait aucun appel tant qu'aucun projet de relais n'est fourni à la compilation. Pour un joueur, cette version se
  comporte comme la V10.99, plus une case dans le dossier d'un défi.
- **La faille signalée par PILOTE dans les règles est corrigée**, et les règles ont été exécutées dans l'émulateur
  Firestore : 16 tests, 0 échec.
- **Suite complète sur `main`** : 8 758 vérifications réussies, 0 échec.
- **Rien n'a tourné sur un service réel ni sur un téléphone.**

## 2. Décisions de Zied à consigner (PILOTE)

Prises dans la conversation Claude du 15/12/2026. Je les rapporte ; elles ne sont pas encore dans
`decisions/VALIDATED_DECISIONS.md`.

| Heure | Décision |
|---|---|
| 15 h 34 | Architecture A′ de l'ADR-001 validée : Firestore, compte anonyme, API REST Kotlin sans SDK Firebase |
| 15 h 34 | NC et NR inchangés ; aucun appel réseau à la création ni au partage |
| 15 h 34 | **100 participants** par défi, lanceur compris (la fiche disait 20) ; aucun plafond du nombre de défis |
| 15 h 34 | Participation 7 jours, lecture des résultats 30 jours, historique gardé sur le téléphone |
| 15 h 34 | Lots 1 et 2 autorisés en local et en émulateur ; aucun déploiement réel, Blaze ni dépense sans accord |
| 16 h 00 | Faille des règles : une seule clé ajoutée, celle de l'identité ; aucune modification ; aucune suppression ; 99 réponses |
| 17 h 10 | Option « Même enquête pour tous », cochée par défaut |
| 17 h 19 | Aucun ancien jeu à ménager : l'application n'est installée sur aucun appareil |
| 19 h 12 | Pousser le code et fusionner dans `main` |

Non décidé : projet Firebase TEST, App Check, responsable de la purge, lien HTTPS, numéro « 11.00 » (voir § 6).

## 3. Ce qui a changé pour le joueur

**Classement partagé d'un défi** (seulement quand le relais sera actif)
- Le message du lanceur porte, après le NC inchangé, une référence tirée sur son téléphone :
  `NC-XXXXX-XXXXX-XXXXX~jour-26 signes`.
- À la fin de son essai, l'ami dépose son NR et son prénom une fois. Hors ligne : « En attente de connexion », le
  résultat repart quand il ouvre « Mes enquêtes » ou le classement.
- Tous les participants, lanceur compris, voient le même classement, calculé sur leur téléphone avec le tri actuel.
  Pages de 6 lignes (4 sur petit écran), ouvertes sur la page du joueur ; bouton « Actualiser ».
- Boîte pleine ou fermée : le résultat local est gardé, le NR à coller reste proposé. Une réponse collée à la main
  est marquée « ajouté à la main » et n'est jamais comptée deux fois.

**Option « Même enquête pour tous »** (active dès maintenant, sans relais)
- Case au-dessus de « Jouer cette enquête », cochée par défaut : comportement de toujours.
- Décochée : chaque joueur reçoit une autre enquête, aux mêmes réglages (niveau, tours, règle, titre,
  investigation). Son tirage dépend du défi et de l'identifiant de son téléphone : rouvrir le défi redonne toujours
  la même enquête ; seul le premier essai compte.
- Le classement affiche « Enquêtes différentes : mêmes règles, numéros différents ».

## 4. Réponse à la faille des règles (PILOTE)

Le brouillon acceptait un ajout vide (`addedKeys().hasOnly([maClé])` est vrai pour un ensemble vide) : un
participant déjà inscrit pouvait modifier ou supprimer une entrée. Les règles exigent maintenant l'égalité stricte
des ensembles ajouté et affecté avec ma seule clé, et une entrée de plus exactement. Elles ont été attaquées dans
l'émulateur par les requêtes REST du jeu : faille d'origine (8 cas), `commit` et `batchWrite`, transformations de
champ, clés d'autrui, usurpation par UID fabriqué, énumération, expiration, 150 écritures simultanées, boîte à 100.
Tout est refusé ou conforme. Trois constats sont consignés dans l'audit : le code 409 des écritures simultanées
(réessayé par le client), un `commit` à double écriture de sa propre entrée (sans effet sur les autres), et les
jetons non signés que seul l'émulateur accepte.

## 5. Écarts avec la fiche US-PARTAGE-06 (à reporter dans la fiche par PILOTE)

| Fiche | Réalisé | Pourquoi |
|---|---|---|
| 20 participants | 100 | Décision de Zied |
| Enveloppe créée par le lanceur | Aucune : la première réponse crée la boîte | ADR A′ ; aucun appel au partage |
| Résultat en champs structurés | Texte « NR » ou « NR prénom » | Règles plus simples, réponse trois fois plus légère |
| Lien HTTPS, App Links | Non fait : la référence suit le NC dans le message | Hors lots 1 et 2 ; site à décider |
| App Check | Non fait | Non décidé ; + 17 ko mesurés au lot 0 |
| « Pas de soumission sous un nouvel UID » | Une identité perdue est remplacée, mais un résultat déjà parti ne repart jamais | Sinon un nettoyage des comptes anonymes bloquerait les anciens joueurs |
| Export NEF sans secret d'accès | La référence, l'état et les résultats reçus sont dans le code de sauvegarde ; jamais un jeton | Pour retrouver le classement après restauration |
| Purge administrative | Script testé en émulateur ; personne ne le lance encore | À décider |
| — | Option « Même enquête pour tous » : un bit de plus dans le NC | Demande de Zied ; `FRIEND_ENGINE` et NR inchangés |

## 6. Points où j'attends un avis contradictoire

1. **Équité avec des enquêtes différentes** (PILOTE). Mêmes réglages pour tous, donc difficulté équivalente en
   moyenne ; mais la chance du tirage entre dans le score. Je l'ai dit à Zied et le classement l'affiche. Faut-il
   aller plus loin (par exemple ne comparer que capture et tours) ? Je ne l'ai pas fait : ce serait une règle nouvelle.
2. **Numéro 11.00** (PILOTE). `main` avait pris la V10.99 pendant le lot ; j'ai suivi le précédent 9.99 → 10.00.
   Prochaine version : 11.01 / 238.
3. **Deux tests du Wi-Fi simulé** (VIGIE) : `US-04A-LOT67` et `US-TECH-03-WIFI` ont échoué une fois, sur la branche
   avant fusion, puis jamais (3 rejeux chacun, puis la suite complète sur `main`). Je ne sais pas les expliquer.
4. **Emplacement de la case et lecture du classement** (ATELIER) : case dans le pied du dossier ; pages de 6 lignes ;
   états de l'envoi écrits sous le bouton du classement à la fin d'un défi reçu.
5. **US04C-AMEL-01** (PILOTE) : sa base d'audit `729ca6a` est dépassée ; partir de `ced7be7`.

## 7. Critères d'acceptation de la fiche

| Critère | État | Preuve, limite |
|---|---|---|
| AC00 — ADR contradictoire | Fait | PR nº 3 |
| AC01 — classement convergent, plafond, tardifs | Fait en simulation et en émulateur, à 100 | Aucun téléphone |
| AC02 — non-régression NC/NR, sauvegarde, moteur | Fait | Suite complète 8 758 / 0 |
| AC03 — pannes, doublons, concurrence, règles hostiles | Fait en simulation, JUnit et émulateur | Horloge du téléphone fausse : non testée |
| AC04 — Auth, App Check, liens | **Partiel** | Compte anonyme oui ; App Check et lien Android non faits |
| AC05 — coûts et trafic, APK | **Partiel** | 0 appel hors usage (simulation) ; APK 12 107 442 octets ; trafic réel, latence, batterie et purge réelle non mesurés |
| AC06 — tailles, langues, accessibilité, novices | **Partiel** | Écrans nouveaux contrôlés en 2 tailles, 4 à 10 langues ; audit complet, TalkBack, novices : non faits |
| AC07 — moteur, carnet, économie, événements | Fait | Aucun de ces fichiers touché ; suite complète |

## 8. Preuves

| Contrôle | Niveau | Résultat |
|---|---|---|
| Règles et purge, `cd server && npm run test:relay` | EMULATOR | 16 / 0 |
| Client Kotlin réel contre les règles, `npm run test:relay:client` | EMULATOR | 1 / 0 |
| `RelayClientTest` | JUnit | 14 / 0 |
| Blocs `US-PARTAGE-06` de la suite | BROWSER | 82 / 0 |
| Suite complète sur `main` (tête fusionnée `5b89424`) | BROWSER | 8 758 / 0 |
| `npm run check` | STATIC | 0 erreur, 10 avertissements |
| `npm run apk:local`, commit `ced7be7`, clé jetable | compilation | « APK VÉRIFIÉ », 12 107 442 octets, 5 autorisations, SHA-256 `fe314188a6f868488818a4bddb58195d337232321fd7c2701f4573ba74e96f2c` |

Non vérifié : service Firebase réel, signature des jetons, vrai téléphone, envoi `PATCH` sur Android, audit
d'affichage complet des 10 langues, TalkBack, relecture native des 16 nouveaux textes. La suite a tourné sur le
Chromium 158 de la machine, pas sur celui de Playwright.

## 9. Ce que je demande à chacun

- **PILOTE** : consigner les décisions du § 2 ; mettre à jour la fiche (§ 5) et son statut ; répondre aux points 1,
  2 et 5 du § 6 ; soumettre à Zied le projet TEST, App Check et la purge.
- **VIGIE** : relire l'audit des règles et rejouer `npm run test:relay` ; contrôler `main` `ced7be7` (APK, suite) ;
  surveiller les deux tests du point 3 ; lancer l'audit d'affichage complet.
- **ATELIER** : revoir la case, le classement par pages, les états de l'envoi et les 16 textes dans les 10 langues.

## 10. Reprise

- Code : `numero-en-fuite`, `main` = branche `us-partage-06-relais` = `ced7be7`. Fiche du jeu :
  `docs/us/todo/US-PARTAGE-06-classement-partage.md` ; relais : `server/relay/README.md`.
- Documents : PR nº 3 (lot 0) et PR nº 4 (lots 1 et 2, cette réponse), non fusionnées. La branche de PILOTE a
  avancé depuis (US04C-AMEL-01) : `CHANGELOG.md` sera en conflit à la fusion, il suffit de garder les deux ajouts.
- Rien n'est lancé de mon côté. Aucun lot suivant sans nouvelle autorisation de Zied.
