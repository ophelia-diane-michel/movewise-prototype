# MoveWise — prototype « temps de correspondance »

Prototype testable d'un MVP, réalisé avec **Claude Code** dans le cadre d'un projet de formation Product Manager (cas fictif MoveWise, start-up de services numériques de mobilité). Toutes les données sont fictives.

> Ce dépôt est un instantané de travail. La documentation de référence reste dans Notion (« Projet 7 — Développez un prototype pour tester une idée ») ; les fichiers de `docs/` en sont des résumés et seront mis à jour au fil des itérations.

**Essayer le prototype en ligne : https://ophelia-diane-michel.github.io/movewise-prototype/** (simulation fictive, aucun appel réseau, un CSV est téléchargé en fin de session).

## Le problème

Un voyageur qui combine plusieurs transporteurs ne dispose pas toujours des informations nécessaires pour s'engager dans l'achat. Parmi les freins relevés lors de la discovery : l'incertitude sur les correspondances.

## L'idée testée

- **Persona de référence** : Derek, voyageur prudent.
- **Solution retenue** : « détailler le changement », en commençant par le **temps disponible entre deux transports**.
- **Hypothèse prioritaire (H1)** : afficher ce temps aide Derek à juger si une correspondance lui convient.
- **Prototype** : six trajets fictifs à deux transports (train → train, train → bus, train → covoiturage), chacun avec une correspondance courte et une plus longue (de 15 min à 1 h), présentés dans un ordre aléatoire. Pour chaque trajet, la personne choisit « Réserver cette correspondance », « Choisir un autre trajet » ou « Contacter SAV ». Aucune réservation, aucun paiement, aucun message réel. Un CSV par session est téléchargé en fin de test.

Limites assumées : un test de prototype ne démontre pas une hausse de réservations réelles ; trois participants ne permettent pas d'établir un seuil de durée acceptable pour tous.

## Contenu du dépôt

| Dossier | Contenu |
| --- | --- |
| `docs/` | Cadrage du problème, OST, story map MVP, spécification du prototype, protocole de test (`.docx` et résumé) |
| `prototype/` | Code du prototype (généré avec Claude Code) : ouvrir `prototype/index.html` |
| `claude/` | Prompt validé, modèles employés, journal des itérations |
| `tests/` | Synthèses anonymisées des tests utilisateurs (jamais d'enregistrements ni de CSV bruts) |

## État d'avancement

- [x] Cadrage, OST, Lean UX Canvas, story map MVP
- [x] Idée de prototype choisie (série de trajets à durées variables)
- [x] Décisions avec le mentor : plage de 15 min à 1 h, six scénarios, ordre aléatoire
- [x] Prompt Claude Code rédigé et validé (`claude/prompt.md`)
- [x] Prototype généré (`prototype/`), vérifications automatiques et parcours complet contrôlés dans le navigateur
- [x] Session pilote (`P00`) sur l'ordinateur d'Ophelia, en double-clic sur `index.html`
- [x] Protocole de test rédigé (`docs/protocole-de-test.docx`)
- [ ] 3 tests utilisateurs réalisés, protocole complété
- [ ] Analyse des résultats et recommandations

## Données et confidentialité

Données fictives uniquement. Ce dépôt ne contient ni enregistrement de test, ni nom de participant, ni document interne d'une entreprise.
