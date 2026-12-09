# 05 — Protocole de test

**Statut : rédigé avant les tests** (2026-12-09). Le document de référence est [`protocole-de-test.docx`](protocole-de-test.docx), construit sur le template de la formation (7 pages de rédaction maximum). Les sections « Résultats » et « Après le test » seront complétées après les sessions.

## Résumé

- **Hypothèse testée (H1)** : afficher le temps disponible entre deux transports aide un voyageur prudent (persona Derek) à juger si une correspondance lui convient. H2 et H3 (lieux, déplacement) restent exploratoires.
- **Format** : test utilisateur modéré, individuel, en présentiel sur l'ordinateur d'Ophelia, environ 30 minutes.
- **Participants** : 3 (P01 à P03), personnes habituées aux voyages multimodaux. La session pilote P00 est exclue de l'analyse.
- **Support** : prototype web local, six scénarios dans un ordre aléatoire, trois boutons, question orale « Pourquoi ce choix ? », export CSV par session.
- **Critères** (exploratoires, 3 participants ne valident rien statistiquement) :
  - A : décisions (sur 18) où la durée est citée spontanément. Validation ≥ 12 sur 18, dont ≥ 4 sur 6 par participant ; invalidation ≤ 8.
  - B : participants (sur 3) dont le choix change entre temps court et temps long dans au moins une paire. Validation ≥ 2.
- « Contacter SAV » est lu comme un doute ou une information manquante, confirmé à l'oral par « Pourquoi ce choix ? ».
- Une intention déclarée n'est pas une réservation réelle.

## Cadre

- Enregistrement écran et audio avec consentement signé (droit à l'image)
- Briefing identique pour tous : trois boutons (choisir le trajet, en prendre un autre, contacter le SAV en cas de doute ou d'information manquante), choix définitif, pas de questions pendant le test
- Pas d'observateur distinct : l'enregistrement audio et écran sert de référence (limite à signaler : l'animatrice est aussi l'analyste)
- Pas d'autre explication du prototype avant ou pendant le test
- Participants identifiés uniquement par un code

## Dans ce dépôt

Seules des **synthèses anonymisées** peuvent être versées dans `tests/`. Les enregistrements, les consentements et les CSV de session n'y sont jamais déposés (voir `.gitignore`).
