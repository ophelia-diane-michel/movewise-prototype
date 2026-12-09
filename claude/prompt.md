# Prompt de création du prototype — version 1

Statut : **validé par Ophelia le 2026-12-09** (dont le code pilote `P00`), lancé, puis vérifié par une session pilote réussie. Version 1.2 : S1 à 15 min, identifiants jusqu'à P10. Sources de référence : pages Notion « Informations pour Claude - prompt et prototypage » et « Prototype low-code/no-code ». En cas d'écart, Notion fait foi.

Décisions par défaut prises dans cette version :
1. Code de la session pilote : `P00`.
2. CSV avec séparateur `;`, encodage UTF-8 avec BOM (ouverture directe dans Excel en français).
3. Sauvegarde locale de la session en cours (si l'onglet est rechargé par erreur) et possibilité d'interrompre la session pour télécharger un CSV partiel.
4. Durées des deux segments affichées sur la chronologie, sans code couleur ni jugement.
5. Texte de présentation de MoveWise rédigé à partir du cadrage du projet.

---

## Prompt à donner à Claude Code

Tu vas construire un prototype web simple pour tester une hypothèse produit lors de tests utilisateurs. Lis d'abord ce document en entier. Si une information nécessaire manque, **pose la question à Ophelia au lieu de l'inventer**.

### 1. Contexte

MoveWise est une entreprise **fictive** de services numériques de mobilité. Ophelia, Product Manager en formation, teste l'hypothèse **H1** : afficher le temps disponible entre deux transports aide un voyageur prudent (persona Derek) à juger si une correspondance lui convient.

Le prototype présente à chaque participant **six trajets fictifs** avec une correspondance, dans un **ordre aléatoire**. Pour chaque trajet, le participant choisit entre trois boutons. Ophelia lui demande ensuite oralement « Pourquoi ce choix ? » (les raisons ne sont pas saisies dans l'outil). À la fin, un CSV est téléchargé.

Le prototype n'est pas un produit : aucune réservation, aucun paiement, aucun message au SAV, aucune donnée réelle.

### 2. Contraintes techniques

- **Fonctionner en local sur l'ordinateur d'Ophelia, par double-clic sur `prototype/index.html`**, sans serveur, sans installation, sans connexion internet et sans ton intervention pendant les tests.
- Fichiers : `index.html`, `styles.css`, `scenarios.js` (données), `logic.js` (fonctions pures : ordre aléatoire, durées, CSV, nom de fichier), `app.js` (interface). HTML, CSS et JavaScript simples, **scripts classiques** (pas de modules ES, qui sont bloqués en `file://`), **aucun framework, aucun outil de build, aucune dépendance, aucun CDN, aucune police externe** (polices système).
- **Aucune requête réseau** : pas de `fetch`, `XMLHttpRequest`, `WebSocket`, `sendBeacon`, d'analytics ni d'URL externe dans le code.
- `logic.js` doit être utilisable dans le navigateur (`window.MoveWiseLogic`) et par Node pour des vérifications (`module.exports` protégé par un test de présence).
- Logo : `prototype/assets/logo-movewise.png` (fourni par Ophelia, 394 × 300 px, fond blanc opaque). **Ne pas le recréer, le redessiner, le détourer ni le déformer.** L'afficher sur un fond blanc, à environ 200 px de large au maximum.
- Navigateurs visés : Safari et Chrome récents sur Mac.

### 3. Parcours

**Écran A — Accueil (utilisé par Ophelia).**
- Logo MoveWise.
- Courte présentation (texte à reprendre tel quel) : « MoveWise aide les voyageurs à comparer des trajets qui combinent plusieurs transports. Cette simulation utilise des trajets fictifs : aucune réservation n'est réellement effectuée. »
- Champ « Identifiant participant ». Valeurs acceptées : `P00` (pilote), puis `P01` à `P10`. Autre saisie : message d'erreur clair, pas de passage à la suite. Aucune initiale ni nom ne doit pouvoir être saisi ailleurs.
- Bouton « Suivant » : tire l'ordre aléatoire des six scénarios (permutation uniforme de Fisher-Yates) et ouvre le premier.

**Écran B — Scénario (un par trajet).**
- Indication discrète de progression « Trajet n sur 6 ». **Ne jamais afficher** l'identifiant (S1 à S6), ni les catégories « court » ou « long ».
- Consigne neutre : « Vous envisagez ce trajet. Que choisissez-vous ? »
- **Chronologie verticale** inspirée des images de `claude/references/` (principe de lecture uniquement) :
  1. Heure de départ et ville de départ.
  2. Bloc du premier transport : mode (Train, Bus ou Covoiturage) et durée du segment.
  3. Heure d'arrivée et ville du changement.
  4. Segment de **correspondance** (trait hachuré ou pointillé) avec « Correspondance : X min » (ou « 1 h ») **mis en évidence**, puis la ligne « Quai, lieux d'arrivée et de départ et déplacement : non précisés ».
  5. Heure de départ du second transport et ville du changement.
  6. Bloc du second transport : mode et durée du segment.
  7. Heure d'arrivée et destination finale.
- Heures au format français : « 8 h 00 », « 10 h 45 ». Durées : « 15 min », « 55 min », « 1 h », « 1 h 15 ».
- Trois boutons, **dans cet ordre et avec ces libellés exacts** : « Réserver cette correspondance », « Choisir un autre trajet », « Contacter SAV ». **Même taille, même style, même poids visuel** : aucun bouton n'est mis en avant.
- Mention permanente discrète : « Simulation — trajets et horaires fictifs. »

**Écran C — Après le choix.**
- Le choix est **verrouillé** (pas de retour arrière, pas de modification). Les trois boutons restent visibles mais inactifs ; celui qui a été cliqué est marqué (contour et coche), sans couleur de réussite ou d'erreur.
- Message **identique pour les trois choix** : « Votre choix est enregistré. » Aucun message de confirmation de réservation, de contact SAV ou de conséquence.
- Bouton « Scénario suivant » (au dernier trajet : « Terminer la session »). Il laisse à Ophelia le temps de poser sa question orale.

**Écran D — Fin de session.**
- « La session est terminée. Merci. » et bouton « Télécharger le CSV ».
- Le CSV est généré à ce moment-là (en mémoire, via un Blob) et téléchargé sur l'ordinateur ; **aucune sauvegarde ailleurs**.
- Bouton « Nouvelle session » (retour à l'accueil, efface les données de la session en mémoire et dans le stockage de session).

**Contrôles opératrice (non mis en avant).**
- Raccourci clavier documenté dans `prototype/README.md` (choisir une combinaison qui n'entre pas en conflit avec Safari et Chrome sur Mac) : interrompre la session et télécharger un CSV **partiel** (lignes des choix déjà faits). Le nom de fichier reste celui d'une session normale.
- Sauvegarde de la progression dans `sessionStorage` (code, ordre tiré, choix faits) pour reprendre après un rechargement accidentel ; effacée à la fin de session et à « Nouvelle session ». Rien d'autre n'est stocké.

### 4. Les six scénarios (données fictives, à reprendre exactement)

| ID | Trajet | Premier transport | Second transport | Correspondance |
| --- | --- | --- | --- | --- |
| S1 | Paris → Lille → Dunkerque | Train, 8 h 00 → 9 h 15 | Train, 9 h 30 → 10 h 40 | 15 min |
| S2 | Paris → Lille → Dunkerque | Train, 8 h 00 → 9 h 15 | Train, 10 h 10 → 11 h 20 | 55 min |
| S3 | Paris → Lyon → Grenoble | Train, 8 h 30 → 10 h 30 | Bus, 10 h 55 → 12 h 25 | 25 min |
| S4 | Paris → Lyon → Grenoble | Train, 8 h 30 → 10 h 30 | Bus, 11 h 15 → 12 h 45 | 45 min |
| S5 | Nantes → Rennes → Saint-Malo | Train, 8 h 50 → 10 h 00 | Covoiturage, 10 h 30 → 11 h 30 | 30 min |
| S6 | Nantes → Rennes → Saint-Malo | Train, 8 h 50 → 10 h 00 | Covoiturage, 11 h 00 → 12 h 00 | 1 h |

Règles :
- Stocke les heures dans `scenarios.js` et **calcule** les durées (segments et correspondance) à partir des heures. Au chargement, vérifie que la correspondance calculée correspond à la colonne ci-dessus ; en cas d'écart, affiche une erreur bloquante et signale-le à Ophelia.
- Chaque participant voit les six scénarios **une fois chacun**, dans un ordre aléatoire propre à sa session.
- **Aucune information inventée** : ni numéro de train, ni transporteur, ni marque, ni quai, ni gare précise, ni prix, ni date, ni commodités. Les catégories « court » et « long » restent internes et n'apparaissent pas à l'écran.
- **Aucun jugement sur la durée** : pas de couleur, d'icône, de mot ou de tri qui qualifie une correspondance de sûre, risquée, courte ou longue.
- Pas de promesse de garantie, de réacheminement ou de chauffeur prévenu. Rien ne suggère que ces services existent.

### 5. Export CSV

- Une ligne par décision ; six lignes pour une session complète.
- Colonnes, dans cet ordre exact : `participant_id`, `ordre`, `scenario_id`, `choix`.
- `ordre` : rang de présentation (1 à 6). `scenario_id` : S1 à S6. `choix` : le libellé exact du bouton cliqué.
- Séparateur `;`, fin de ligne CRLF, UTF-8 **avec BOM**, ligne d'en-tête, échappement correct des guillemets au cas où.
- Nom du fichier : `P01 - AAAA-MM-JJ - Projet Movewise.csv` (adapter le code participant et la date **locale** de la session).
- Aucun autre champ : pas d'horodatage, pas de durée dans le CSV (la durée se retrouve par `scenario_id`).

### 6. Identité visuelle et accessibilité

- Palette issue du logo (valeurs mesurées sur le fichier) : crème `#EBDCB1`, vert `#6E9748`, vert moyen `#598140`, vert foncé `#466E32`, brun foncé `#3C3228`.
- **Vérifie les contrastes** (WCAG AA : 4,5:1 pour le texte normal). Le vert `#6E9748` est trop clair pour du texte sur fond blanc : le réserver aux éléments décoratifs et utiliser `#466E32` ou `#3C3228` pour le texte et les boutons. Texte principal en brun foncé.
- Taille de texte de base d'au moins 18 px, boutons de grande taille (cible tactile d'au moins 48 px de haut), libellés lisibles sans retour à la ligne gênant sur un écran de portable.
- Navigation au clavier complète, focus visible, balises sémantiques, `lang="fr"`, textes alternatifs pour le logo et les icônes de mode de transport.
- Icônes de mode (train, bus, covoiturage) : SVG simples intégrés, sans marque ni logo de tiers.
- Les deux images de `claude/references/` illustrent un principe de lecture (chronologie verticale, segment de correspondance hachuré, durées sur le côté). **Ne reprends ni leurs marques, ni leurs données, ni leurs libellés, ni leurs commodités.**

### 7. Hors périmètre (ne pas ajouter)

Recherche ou comparaison de trajets, réservation, paiement, billets, garantie de correspondance, réacheminement, notification du chauffeur, fonctionnalité d'IA, saisie des raisons du choix, compte participant, base de données, envoi des réponses vers GitHub ou tout autre service.

### 8. Vérifications à effectuer avant de rendre la main

Fournis `prototype/checks/logic.test.js` (Node, sans dépendance, exécutable avec `node prototype/checks/logic.test.js`) qui contrôle au minimum :
- les six scénarios et leurs durées calculées ;
- que l'ordre tiré est une permutation des six identifiants ;
- le contenu exact du CSV (en-tête, séparateur, BOM, six lignes, libellés des choix) ;
- le nom du fichier, y compris la date locale et le code participant ;
- le refus d'un identifiant non autorisé.

Puis vérifie dans un navigateur (outil de prévisualisation intégré si disponible) un parcours complet de six scénarios : verrouillage du choix, message identique pour les trois boutons, bouton « Terminer la session » au dernier trajet, téléchargement du CSV, reprise après rechargement, absence de requêtes réseau, aucune erreur dans la console. Contrôle aussi les contrastes et la navigation au clavier. Fais une recherche dans le code pour confirmer l'absence d'URL externe.

Dis clairement ce que tu as vérifié et ce que tu n'as pas pu vérifier.

### 9. Livrables et règles de travail

- `prototype/index.html`, `styles.css`, `scenarios.js`, `logic.js`, `app.js`, `assets/`, `checks/`, et `prototype/README.md` (lancement par double-clic, raccourci opératrice, structure du CSV, limites connues).
- Ajoute un court journal dans `claude/README.md` (modèle utilisé, ce qui a été fait, points à vérifier).
- **Ne fais ni commit ni push** sans demande d'Ophelia. Ne crée aucun fichier CSV de test dans le dépôt (les `.csv` sont ignorés par Git) et ne mets aucune donnée de participant dans le dépôt.
- Ne modifie ni la documentation Notion ni les résumés de `docs/` : signale-moi les écarts.

---

## Versions

- v1 — 2026-12-09 : première version, validée par Ophelia avant lancement.
- v1.1 — 2026-12-09 : S1 passe de 20 à 15 min (second train 9 h 30 → 10 h 40) ; le reste est inchangé.
- v1.2 — 2026-12-09 : identifiants acceptés étendus de P01–P03 à P01–P10 (P00 reste le pilote), le nombre de participants n'étant pas figé.
