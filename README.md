# MoveWise — prototype « temps de correspondance »

Prototype testable d'un MVP, réalisé avec **Claude Code** dans le cadre d'un projet de formation Product Manager (cas fictif MoveWise, start-up de services numériques de mobilité). Toutes les données sont fictives.

> Ce dépôt est un instantané de travail. La documentation de référence reste dans Notion (« Projet 7 — Développez un prototype pour tester une idée ») ; les fichiers de `docs/` en sont des résumés et seront mis à jour au fil des itérations.

## Le problème

Un voyageur qui combine plusieurs transporteurs ne dispose pas toujours des informations nécessaires pour s'engager dans l'achat. Parmi les freins relevés lors de la discovery : l'incertitude sur les correspondances.

## L'idée testée

- **Persona de référence** : Derek, voyageur prudent.
- **Solution retenue** : « détailler le changement », en commençant par le **temps disponible entre deux transports**.
- **Hypothèse prioritaire (H1)** : afficher ce temps aide Derek à juger si une correspondance lui convient.
- **Prototype** : une série de trajets fictifs à deux transports, avec des durées de correspondance variables. Pour chaque trajet, la personne choisit de poursuivre, de ne pas retenir le trajet, ou d'indiquer qu'il lui manque des informations. Aucune réservation ni paiement réel.

Limites assumées : un test de prototype ne démontre pas une hausse de réservations réelles ; trois participants ne permettent pas d'établir un seuil de durée acceptable pour tous.

## Contenu du dépôt

| Dossier | Contenu |
| --- | --- |
| `docs/` | Cadrage du problème, OST, story map MVP, spécification du prototype, squelette du protocole de test |
| `prototype/` | Code du prototype (généré avec Claude Code) |
| `claude/` | Prompts utilisés, modèles employés, journal des itérations |
| `tests/` | Synthèses anonymisées des tests utilisateurs (jamais d'enregistrements) |

## État d'avancement

- [x] Cadrage, OST, Lean UX Canvas, story map MVP
- [x] Idée de prototype choisie (série de trajets à durées variables)
- [ ] Décisions à valider avec le mentor (plage de durées, nombre de scénarios, ordre aléatoire)
- [ ] Prompt Claude Code rédigé
- [ ] Prototype généré et testé en interne
- [ ] Protocole de test complété, 3 tests utilisateurs réalisés
- [ ] Analyse des résultats et recommandations

## Données et confidentialité

Données fictives uniquement. Ce dépôt ne contient ni enregistrement de test, ni nom de participant, ni document interne d'une entreprise.
