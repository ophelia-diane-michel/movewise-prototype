# 01 — Cadrage du problème

Résumé du cadrage issu de la discovery du projet précédent (7 entretiens déclaratifs). Les chiffres décrivent ce corpus, pas l'ensemble des voyageurs.

## Problème

Les voyageurs qui combinent plusieurs transporteurs trouvent des itinéraires sur MoveWise, mais manquent d'informations et de réassurance pour s'engager : correspondances, coût total, continuité de la réservation, accessibilité. Ils vérifient ailleurs, réservent autrement ou renoncent.

## Personas

| Persona | Besoin central |
| --- | --- |
| Derek, voyageur prudent | Réserver sans risque excessif, savoir quoi faire en cas d'imprévu |
| Marine, voyageuse à mobilité réduite | Vérifier que tout le trajet est compatible avec ses besoins |
| Frank, parent de famille nombreuse | Réserver le groupe de façon cohérente, avec les bonnes réductions |

Persona de référence pour ce projet : **Derek**.

## Job à accomplir

> Quand je prépare un voyage avec plusieurs transporteurs, je veux vérifier que le trajet complet correspond à mes contraintes et comprendre ce qui est prévu en cas d'imprévu, afin de réserver en confiance.

## Résultat souhaité

- Pour MoveWise : plus de voyageurs qui sélectionnent un trajet multimodal le réservent sur la plateforme (à mesurer en production, pas avec un prototype).
- Pour le voyageur : décider et réserver de façon éclairée, sans compenser seul les informations manquantes.

## Garde-fous

- Ne pas présenter une information inconnue comme garantie.
- Ne pas promettre de garantie de correspondance ou de réacheminement qui n'existe pas ; tout service simulé est documenté comme tel.
- Ne pas confondre un problème d'expérience avec un incident technique supposé (paiements).
