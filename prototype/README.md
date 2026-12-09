# Prototype MoveWise — simulation « temps de correspondance »

Simulation de six trajets fictifs avec une correspondance. Elle sert à tester l'hypothèse H1 : le temps affiché aide-t-il le voyageur à juger si la correspondance lui convient ? Aucune réservation, aucun paiement, aucun message au SAV : tout est fictif.

## Lancer le prototype

1. Ouvrir le dossier `prototype/`.
2. Double-cliquer sur `index.html` (Safari ou Chrome).

Aucune installation, aucun serveur, aucune connexion internet. Aucune requête réseau n'est émise.

## Déroulé d'une session

1. **Accueil** : saisir l'identifiant participant (`P01`, `P02`, `P03`, ou `P00` pour la session pilote), puis « Suivant ». L'ordre des six scénarios est tiré au hasard à ce moment-là.
2. **Chaque trajet** : le participant choisit « Réserver cette correspondance », « Choisir un autre trajet » ou « Contacter SAV ». Le choix est verrouillé et le message est le même pour les trois (« Votre choix est enregistré. »).
3. **Question orale** : poser « Pourquoi ce choix ? », puis cliquer sur « Scénario suivant ».
4. **Fin** : après le sixième choix, « Terminer la session » puis « Télécharger le CSV ».

## Fichier CSV

- Nom : `P01 - AAAA-MM-JJ - Projet Movewise.csv` (code participant et date locale de la session).
- Colonnes : `participant_id;ordre;scenario_id;choix`. Une ligne par décision.
- Séparateur `;`, encodage UTF-8 avec BOM : il s'ouvre directement dans Excel en français.
- `scenario_id` (S1 à S6) renvoie à la table ci-dessous.

| scenario_id | Trajet | Correspondance |
| --- | --- | --- |
| S1 | Paris → Lille → Dunkerque, train → train | 15 min |
| S2 | Paris → Lille → Dunkerque, train → train | 55 min |
| S3 | Paris → Lyon → Grenoble, train → bus | 25 min |
| S4 | Paris → Lyon → Grenoble, train → bus | 45 min |
| S5 | Nantes → Rennes → Saint-Malo, train → covoiturage | 30 min |
| S6 | Nantes → Rennes → Saint-Malo, train → covoiturage | 1 h |

Le CSV n'est **jamais** envoyé automatiquement : il est téléchargé sur l'ordinateur. Les fichiers `.csv` sont ignorés par Git pour éviter un dépôt accidentel de réponses.

## Contrôles opératrice

- **Interrompre la session** (participant qui s'arrête en cours de route) : `Ctrl` + `Option` (Alt) + `E`. Le CSV partiel (choix déjà faits) est téléchargé et l'écran de fin s'affiche.
- **Rechargement accidentel de la page** : la progression est conservée dans le navigateur (stockage de session) et reprise automatiquement. Elle est effacée par « Nouvelle session » ou à la fermeture de l'onglet. Seuls le code participant, l'ordre tiré et les choix sont conservés.
- Après la fin d'une session, les réponses restent disponibles dans l'onglet jusqu'à « Nouvelle session » : si le téléchargement a échoué, le bouton « Télécharger le CSV » peut être utilisé à nouveau.

## Vérifier le code

```bash
node prototype/checks/logic.test.js
```

Contrôle les six scénarios et leurs durées, l'ordre aléatoire, le format du CSV, le nom du fichier, les codes participants et l'absence d'URL ou d'appel réseau dans le code.

## Fichiers

| Fichier | Rôle |
| --- | --- |
| `index.html` | Page unique |
| `styles.css` | Mise en forme (palette du logo, contrastes vérifiés) |
| `scenarios.js` | Les six scénarios fictifs |
| `logic.js` | Durées, ordre aléatoire, CSV, nom de fichier |
| `app.js` | Interface et parcours |
| `assets/logo-movewise.png` | Logo fourni par Ophelia (capture, fond blanc) |
| `checks/logic.test.js` | Vérifications Node |

## Limites connues

- Le logo est une capture de 394 × 300 px : il est affiché à 200 px au maximum pour rester net.
- L'ordre des trois boutons est fixe : un éventuel biais de position est à prendre en compte dans l'analyse.
- Six décisions d'une personne ne font pas six participants, et trois participants ne permettent pas d'établir un seuil de durée valable pour tous.
- Les durées de segments sont affichées sur la chronologie ; elles peuvent aussi influencer les choix.
- Vérifié dans le navigateur intégré de Claude Code (via un petit serveur local) : le double-clic sur `index.html` (adresse `file://`) et le téléchargement du CSV ont été confirmés sur l'ordinateur d'Ophelia lors de la session pilote (P00, 2026-12-09).
