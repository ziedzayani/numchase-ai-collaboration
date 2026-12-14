# US04A-CORR-01 — matrice de couverture des phrases de preuve

Date 2026-12-14. Produite par `tools/us04a-corr-audit.cjs` (dépôt du jeu, commit `2655d55`, relancée sur `9276db7`), page de test Chromium, base 30097522 + corrections. Niveau de preuve : SIMULATION/BROWSER. Oracle hors interface : jamais affiché au joueur. Rapport : [CLAUDE-20261214-CORR-01](../../collaboration/contributions/2026-12-14-CLAUDE-US04A-CORR-01-PAUSE-CORR-01.md).

Lecture des colonnes : instances = questions distinctes (paramètres) cumulées sur toutes les plages (9, 15, 30, 50, 100) ; configurations = niveau/mode/plage où la clé existe ; méthodes = éligibilité selon la logique de sélection de 09j-investigation.ts (message et fouille : toutes familles du niveau ; observation : familles de zone ; témoignages : pxor et one, Génie). Contrôles : oracle indépendant contre le prédicat du jeu pour chaque nombre de la plage, sens des phrases françaises OUI et NON (NON = contraire exact de OUI avec les paramètres tirés), nombres identiques à la question, absence de clé brute et de point d'interrogation final, 10 langues × 3 méthodes ; témoignages = OU exclusif exact des deux affirmations.

Clés actives relevées : 30 ; couvertes : 30 ; contrôles : 1431030 ; écarts : 0.
Anciennes clés (qLegacy) trouvées dans un tirage : aucune (10 clés vérifiées).

| Clé | Phrase | Familles | Instances (toutes plages) | Configurations | Message | Fouille | Observation | Témoignages |
|---|---|---|---|---|---|---|---|---|
| qBetween | lot 5 (aff_) | range, span | 119 | expert/challenge/100 ; expert/normal/30 ; genius/normal/50 ; junior/challenge/100 ; junior/normal/9 ; malin/challenge/100 ; malin/normal/15 | oui | oui | oui | non |
| qBetween2 | CORR-01 (claim_) | rr | 93 | expert/challenge/100 ; expert/normal/30 ; genius/normal/50 ; junior/challenge/100 ; junior/normal/9 ; malin/challenge/100 ; malin/normal/15 | oui | oui | oui | non |
| qCommonDigit | CORR-01 (claim_) | com | 23 | expert/challenge/100 ; genius/normal/50 | oui | oui | non | non |
| qDigitNot | CORR-01 (claim_) | hdn | 24 | expert/challenge/100 ; expert/normal/30 ; genius/normal/50 | oui | oui | non | non |
| qDigitsDown | CORR-01 (claim_) | decr | 3 | expert/challenge/100 ; expert/normal/30 ; genius/normal/50 | oui | oui | non | non |
| qDigitsSameParity | CORR-01 (claim_) | sp | 3 | expert/challenge/100 ; expert/normal/30 ; genius/normal/50 | oui | oui | non | non |
| qDigitsUp | CORR-01 (claim_) | inc | 3 | expert/challenge/100 ; expert/normal/30 ; genius/normal/50 | oui | oui | non | non |
| qEndsWith | CORR-01 (claim_) | end | 24 | expert/challenge/100 ; expert/normal/30 ; genius/normal/50 | oui | oui | non | non |
| qEven | lot 5 (aff_) | even | 5 | expert/challenge/100 ; expert/normal/30 ; genius/normal/50 ; junior/challenge/100 ; junior/normal/9 ; malin/challenge/100 ; malin/normal/15 | oui | oui | non | non |
| qEvenAbove | CORR-01 (claim_) | pgt | 53 | expert/challenge/100 ; expert/normal/30 ; genius/normal/50 ; junior/challenge/100 ; junior/normal/9 ; malin/challenge/100 ; malin/normal/15 | oui | oui | non | non |
| qEvenBetween | CORR-01 (claim_) | pin | 26 | expert/challenge/100 ; expert/normal/30 ; genius/normal/50 ; malin/challenge/100 ; malin/normal/15 | oui | oui | non | non |
| qEvenXorAbove | CORR-01 (claim_) | pxor | 8 | expert/challenge/100 ; genius/normal/50 | oui | oui | non | oui (Génie) |
| qFib | CORR-01 (claim_) | fib | 2 | expert/normal/30 ; genius/normal/50 | oui | oui | non | non |
| qGreater | lot 5 (aff_) | above | 194 | expert/challenge/100 ; expert/normal/30 ; genius/normal/50 ; junior/challenge/100 ; junior/normal/9 ; malin/challenge/100 ; malin/normal/15 | oui | oui | oui | non |
| qHasDigit | CORR-01 (claim_) | hd | 29 | expert/challenge/100 ; expert/normal/30 ; genius/normal/50 | oui | oui | non | non |
| qInSet | CORR-01 (claim_) | set | 77 | expert/challenge/100 ; expert/normal/30 ; genius/normal/50 ; junior/challenge/100 ; junior/normal/9 ; malin/challenge/100 ; malin/normal/15 | oui | oui | non | non |
| qInSetNear | CORR-01 (claim_) | setn | 42 | expert/challenge/100 ; genius/normal/50 | oui | oui | non | non |
| qLess | lot 5 (aff_) | below | 194 | expert/challenge/100 ; expert/normal/30 ; genius/normal/50 ; junior/challenge/100 ; junior/normal/9 ; malin/challenge/100 ; malin/normal/15 | oui | oui | oui | non |
| qMult3 | CORR-01 (claim_) | mult | 4 | expert/challenge/100 ; expert/normal/30 ; genius/normal/50 ; malin/challenge/100 ; malin/normal/15 | oui | oui | non | non |
| qMultNot | CORR-01 (claim_) | tnot | 28 | expert/challenge/100 ; expert/normal/30 ; genius/normal/50 | oui | oui | non | non |
| qMultOr | CORR-01 (claim_) | tor | 34 | expert/challenge/100 ; expert/normal/30 ; genius/normal/50 ; junior/challenge/100 ; junior/normal/9 ; malin/challenge/100 ; malin/normal/15 | oui | oui | non | non |
| qMultiple | lot 5 (aff_) | mult | 15 | expert/challenge/100 ; expert/normal/30 ; genius/normal/50 | oui | oui | non | non |
| qOdd | lot 5 (aff_) | odd | 5 | expert/challenge/100 ; expert/normal/30 ; genius/normal/50 ; junior/challenge/100 ; junior/normal/9 ; malin/challenge/100 ; malin/normal/15 | oui | oui | non | non |
| qOddBelow | CORR-01 (claim_) | ilt | 53 | expert/challenge/100 ; expert/normal/30 ; genius/normal/50 ; junior/challenge/100 ; junior/normal/9 ; malin/challenge/100 ; malin/normal/15 | oui | oui | non | non |
| qOddExcept | CORR-01 (claim_) | oddx | 90 | expert/challenge/100 ; expert/normal/30 ; genius/normal/50 ; malin/challenge/100 ; malin/normal/15 | oui | oui | non | non |
| qOneCommon | CORR-01 (claim_) | one | 23 | expert/challenge/100 ; genius/normal/50 | oui | oui | non | oui (Génie) |
| qPrime | CORR-01 (claim_) | prime | 2 | expert/normal/30 ; genius/normal/50 | oui | oui | non | non |
| qStartsWith | CORR-01 (claim_) | st | 18 | expert/challenge/100 ; expert/normal/30 ; genius/normal/50 | oui | oui | non | non |
| qTwinDigits | CORR-01 (claim_) | rep | 2 | expert/challenge/100 ; genius/normal/50 | oui | oui | non | non |
| qTwinNear | CORR-01 (claim_) | rpn | 2 | expert/challenge/100 ; genius/normal/50 | oui | oui | non | non |

## Cas reproduit (capture de Zied)
Question : Est-il entre 1 et 3, ou entre 22 et 24 ?
NON → Le numéro n’est ni entre 1 et 3, ni entre 22 et 24 (bornes incluses).
OUI → Le numéro est entre 1 et 3 ou entre 22 et 24 (bornes incluses).
Oracle hors interface (jamais affiché) : exclus avant 1,2,3,22,23,24 ; après +5 6,7,8,27,28,29.

## Par langue (NON)
- fr : Le numéro n’est ni entre 1 et 3, ni entre 22 et 24 (bornes incluses).
- en : The number is neither between 1 and 3 nor between 22 and 24 (inclusive).
- ar : الرقم لا يقع بين 1 و 3 ولا بين 22 و 24 شاملًا الطرفين.
- es : El número no está ni entre 1 y 3 ni entre 22 y 24 (extremos incluidos).
- it : Il numero non è né tra 1 e 3 né tra 22 e 24 (estremi compresi).
- de : Die Zahl liegt weder zwischen 1 und 3 noch zwischen 22 und 24 (jeweils einschließlich).
- zh : 这个数既不在 1 到 3 之间，也不在 22 到 24 之间（含两端）。
- ja : その数は 1〜3 にも 22〜24 にもありません（両端をふくむ）。
- pt : O número não está nem entre 1 e 3 nem entre 22 e 24 (extremos incluídos).
- ko : 그 수는 1~3 사이도 22~24 사이도 아니에요(양 끝 포함).

## Écarts
aucun

Remarque : les phrases des langues autres que le français ne sont pas relues par des locuteurs natifs.
