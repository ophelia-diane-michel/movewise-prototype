# 04 — Spécification du prototype

**Statut : brouillon.** Plusieurs points sont à valider avec le mentor avant de rédiger le prompt Claude Code.

## Idée : une série de trajets avec des durées variables

- **Pourquoi** : observer comment une même personne utilise le temps de correspondance dans plusieurs situations comparables.
- **Pour qui** : voyageurs proches du besoin de Derek (préparent des trajets avec correspondance).
- **Fonctionnement** : une série de trajets fictifs comparables. Pour chacun, la personne voit les deux transports, leurs horaires et le temps de changement, puis choisit : poursuivre, ne pas retenir, ou signaler qu'elle ne peut pas décider. Elle passe ensuite au scénario suivant. Aucun achat réel.
- **Variable principale** : la durée de correspondance. Les autres informations restent aussi constantes que possible.
- **Informations non fournies** (lieux, déplacement) : affichées comme « non précisées », jamais masquées.

## Ce qu'on relève

Repérage et compréhension du temps ; pour chaque scénario, durée et décision ; raisons et informations manquantes ; hésitations, changements de raisonnement, fatigue éventuelle.

## Limites connues

- La durée est affichée partout : l'effet de son affichage n'est pas isolé.
- Une attente longue peut être refusée parce qu'elle paraît excessive, pas parce que la correspondance semble irréalisable.
- Répétition et fatigue possibles ; dix situations par personne ne font pas dix participants.
- Trois participants ne permettent pas d'établir un seuil valable pour tous.

## Points à trancher avec le mentor

- [ ] Plage de durées (15 min à 1 h, 1 h 30 ou 2 h)
- [ ] Intérêt d'inclure des attentes longues
- [ ] Nombre de situations par participant (5 ou 10) et ordre aléatoire

## Exigences transverses

- Lisibilité, contrastes suffisants, navigation compréhensible sans explication orale.
- Données fictives clairement identifiables comme telles.
- Pas de promesse de garantie ni de réservation réelle.
- Pas de fonctionnalité d'IA dans ce prototype : elle alourdirait le test sans apporter d'information supplémentaire sur H1.
