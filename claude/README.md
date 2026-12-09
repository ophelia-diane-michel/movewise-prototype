# Claude dans ce projet

Ce dossier garde la trace de la démarche avec Claude : prompts, modèles utilisés et décisions.

## Journal des itérations

| Date | Étape | Modèle / outil | Ce qui a été fait |
| --- | --- | --- | --- |
| 2026-12-04 | Mise en place du dépôt | Claude Code | Lecture de la documentation Notion, création du dépôt, structure et README |
| 2026-12-09 | Rédaction du prompt | Claude Code (Sonnet 5.5) | Lecture des pages Notion « Informations pour Claude » et « Prototype », du logo et des images d'inspiration ; prompt v1 dans `prompt.md`, validé par Ophelia (code pilote P00) |
| 2026-12-09 | Construction du prototype | Claude Code (Sonnet 5.5) | HTML/CSS/JS sans dépendance, 26 vérifications Node, parcours complet vérifié dans le navigateur (contrastes AA, ordre aléatoire, verrouillage, CSV, reprise après rechargement, aucun appel réseau). Confirmé en `file://` sur l'ordinateur d'Ophelia lors de la session pilote P00 |
| 2026-12-09 | Scénario S1 | Claude Code (Sonnet 5.5) | S1 passe de 20 à 15 min (second train 9 h 30 → 10 h 40), pour tester la durée de 15 min évoquée par Marc dans le P6 ; vérifications Node mises à jour (26/26) |

## À renseigner au fil du projet

- Quel modèle pour quelle tâche, et pourquoi
- Les prompts clés (`prompt.md`) et leurs versions
- Ce qui a bien ou mal fonctionné, et les corrections apportées
