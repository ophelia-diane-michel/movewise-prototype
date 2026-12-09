# 03 — Story map MVP (résumé)

Parcours de Derek : **découvrir le trajet → examiner la correspondance → décider si le trajet convient**.

| EPIC | User story | Fonctionnalités du MVP | Évolutions possibles |
| --- | --- | --- | --- |
| 1. Découvrir le trajet | En tant que voyageur, je veux voir les étapes de mon trajet afin de comprendre quels transports je prends et où je change. | Départ, destination, deux segments, modes de transport, horaires ; étape de changement visible | Rechercher et comparer plusieurs trajets |
| 2. Examiner la correspondance | En tant que voyageur, je veux connaître le temps disponible entre mes deux transports afin de juger si la correspondance me convient. | Heure d'arrivée, heure de départ, temps disponible clairement associé au changement | Lieux d'arrivée et de départ, déplacement entre les deux (H2, H3) |
| 3. Décider | En tant que voyageur, je veux indiquer si je poursuis avec ce trajet afin d'avancer ou de l'écarter. | Trois boutons : « Réserver cette correspondance » (intention, sans achat), « Choisir un autre trajet », « Contacter SAV » (doute ou information manquante ; confirmé à l'oral par « Pourquoi ce choix ? ») ; suite simulée | Réservation réelle |

## Hors périmètre du MVP

Moteur de recherche complet, paiement réel, réservation effective, garantie de correspondance, réacheminement.

## Hypothèses du Lean UX Canvas

- **H1 (prioritaire)** : afficher le temps entre deux transports aide Derek à juger si une correspondance lui convient.
- **H2, H3** : lieux du changement et déplacement entre les deux. Pistes à explorer, non testées dans ce prototype.
