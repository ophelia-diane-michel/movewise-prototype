# 04 — Spécification du prototype

Résumé aligné sur les pages Notion « Prototype low-code/no-code » et « Informations pour Claude » (décisions du 2026-12-09). **Notion fait foi.** Le code est dans `prototype/` ; le prompt, dans `claude/prompt.md`.

## Idée : six trajets fictifs avec des durées de correspondance variables

- **Pourquoi** : observer comment une même personne utilise le temps de correspondance dans plusieurs situations comparables.
- **Pour qui** : voyageurs proches du besoin de Derek (préparent des trajets avec correspondance).
- **Fonctionnement** : chaque participant voit **six trajets**, une fois chacun, dans un **ordre aléatoire** propre à sa session. Pour chacun, il voit les deux transports, leurs horaires et le temps de changement, puis choisit parmi trois boutons : « Réserver cette correspondance », « Choisir un autre trajet », « Contacter SAV ». Aucun achat ni contact SAV réel.
- **Question orale** : après chaque choix et avant le scénario suivant, « Pourquoi ce choix ? ». Les raisons sont recueillies à part, pas saisies dans l'outil.

## Les six scénarios (fictifs)

| ID | Trajet | Premier transport | Second transport | Correspondance |
| --- | --- | --- | --- | --- |
| S1 | Paris → Lille → Dunkerque (train → train) | 8 h 00 → 9 h 15 | 9 h 30 → 10 h 40 | 15 min |
| S2 | Paris → Lille → Dunkerque (train → train) | 8 h 00 → 9 h 15 | 10 h 10 → 11 h 20 | 55 min |
| S3 | Paris → Lyon → Grenoble (train → bus) | 8 h 30 → 10 h 30 | 10 h 55 → 12 h 25 | 25 min |
| S4 | Paris → Lyon → Grenoble (train → bus) | 8 h 30 → 10 h 30 | 11 h 15 → 12 h 45 | 45 min |
| S5 | Nantes → Rennes → Saint-Malo (train → covoiturage) | 8 h 50 → 10 h 00 | 10 h 30 → 11 h 30 | 30 min |
| S6 | Nantes → Rennes → Saint-Malo (train → covoiturage) | 8 h 50 → 10 h 00 | 11 h 00 → 12 h 00 | 1 h |

Plage de durées retenue : de 15 minutes à 1 heure, de 15 min (S1, durée évoquée par Marc dans le P6) à 1 h (S6). Les valeurs sont fictives : ce ne sont ni des horaires vérifiés ni des seuils de sécurité. Les quais, lieux d'arrivée et de départ et le déplacement entre les deux sont affichés comme « non précisés ».

## Test envisagé

- Trois participants prévus (`P01` à `P03`), identifiants acceptés jusqu'à `P10` si le nombre évolue, et une session pilote (`P00`).
- Export CSV par session : `participant_id`, `ordre`, `scenario_id`, `choix`. Fichier `P01 - AAAA-MM-JJ - Projet Movewise.csv`, téléchargé sur l'ordinateur, jamais envoyé automatiquement.
- Le stockage des réponses (y compris sur GitHub) reste soumis aux règles et autorisations applicables.

## Ce qu'on relève

Repérage et compréhension du temps ; pour chaque scénario, durée et décision ; raisons et informations manquantes (à l'oral) ; hésitations, changements de raisonnement, fatigue éventuelle.

## Limites connues

- Les modes de transport et les durées diffèrent d'une paire à l'autre : on ne peut pas attribuer toutes les différences de décision à la durée seule.
- Les horaires du second segment et l'heure d'arrivée finale changent avec la correspondance et peuvent peser sur la décision.
- Une attente longue peut être refusée parce qu'elle paraît excessive, pas parce que la correspondance semble irréalisable.
- Le temps est affiché partout : l'effet de son affichage n'est pas isolé.
- Répétition et fatigue possibles ; six situations par personne ne font pas six participants ; trois participants ne permettent pas d'établir un seuil valable pour tous.
- Lecture du choix « Contacter SAV » : il vaut doute ou information manquante (briefing avant le test), confirmé à l'oral par « Pourquoi ce choix ? ».
- Ordre fixe des trois boutons : un biais de position est possible.

## Exigences transverses

- Lisibilité, contrastes suffisants, navigation compréhensible sans explication orale sur le fonctionnement.
- Données fictives clairement identifiées comme telles ; aucune promesse de garantie, de réacheminement ou de chauffeur prévenu.
- Pas de fonctionnalité d'IA dans ce prototype : elle alourdirait le test sans apporter d'information supplémentaire sur H1.
