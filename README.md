# Lecture-compréhension CM2

Application web d'entraînement en lecture-compréhension pour le CM2, jumelle de « Étude de la langue CM2 » et « Orthographe CM2 » : même architecture, mêmes modes, même charte. Seuls l'icône et la couleur changent (orange **#c4520a** ; l'orange vif du logo, #dd722c, ne sert qu'au décor). Elle suit la progression de compréhension de la classe (notions 1 à 8), les slides « savoir-faire en 4 étapes », le cahier « Dans mon cahier — Compréhension CM2 » et, pour transférer chaque stratégie sur des textes plus résistants, des **extraits des tapuscrits « Une histoire par semaine »** lus en classe, avec les QCM et le corrigé de la classe.

**État : étape 3 — les 8 notions sont prêtes** : **1** Schéma narratif, **2** Stratégie de l'archéologue, **3** Stratégie du détective, **4** Stratégie de l'architecte, **5** Stratégie du maçon, **6** Stratégie du cinéaste, **7** Comprendre des images, **8** DRAS.

- **Apprendre** : choix d'une ou plusieurs notions → *Je retiens* → *Ma méthode* (les 4 slides de la classe) → *Exemple guidé* (l'exemple de la slide) → *À toi de jouer* (5 exercices, coup de pouce, 2 essais, correction en 4 étapes).
- **Réviser** : QCM sur la leçon (étapes, mots importants, questions à se poser), 10 questions par notion, « À retenir » après chaque réponse, bilan.
- **S'entraîner** : séries adaptatives (≥ 80 % → niveau suivant, < 50 % → niveau précédent), **longueur du texte** (courts, moyens, longs, toutes), chrono facultatif, bilan, « Refaire mes erreurs ».
- **En classe (TNI)** : plein écran. Le **texte s'affiche une seule fois, en grand**, et les questions des niveaux 1, 2 et 3 sont côte à côte en dessous, sur le **même texte**. Réglage de la **longueur du texte**. Mode « QCM de la leçon ». Minuteur (30 s à 3 min, ou sans limite), auto-réponse, son, lien de séance, récapitulatif imprimable.

Application 100 % statique : pas de serveur, pas de compte, aucune donnée envoyée. La progression reste dans le navigateur (`localStorage`, clé `cm2-comprehension-v1`, différente de celles des autres applications).

## Exercices par notion

Deux réglages indépendants : le **niveau** (1, 2, 3) règle la difficulté de la question ; la **longueur du texte** règle la quantité à lire.

| Longueur | Nombre de mots | Textes |
|---|---|---|
| Courts | jusqu’à 80 | cahier de la classe (un passage, un petit texte), extraits courts |
| Moyens | 80 à 200 | histoires complètes du cahier (schéma narratif), extraits |
| Longs | plus de 200 | extraits des tapuscrits, quelques histoires du cahier |

Exercices différents (niveau 1 / 2 / 3) :

| Notion | Toutes longueurs | Courts | Moyens | Longs | QCM Réviser |
|---|---|---|---|---|---|
| 1 Schéma narratif | 73 / 100 / 12 | 67 / 6 / 0 | 5 / 48 / 6 | 1 / 46 / 6 | 10 |
| 2 Archéologue | 41 / 17 / 14 | 33 / 14 / 14 | 3 / 3 / 0 | 5 / 0 / 0 | 10 |
| 3 Détective | 31 / 50 / 11 | 29 / 27 / 11 | 0 / 10 / 0 | 2 / 13 / 0 | 10 |
| 4 Architecte | 56 / 52 / 10 | 26 / 26 / 5 | 21 / 26 / 5 | 9 / 0 / 0 | 10 |
| 5 Maçon | 10 / 35 / 10 | 1 / 6 / 1 | 9 / 22 / 9 | 0 / 7 / 0 | 10 |
| 6 Cinéaste | 30 / 10 / 31 | 0 / 1 / 0 | 30 / 9 / 31 | 0 / 0 / 0 | 10 |
| 7 Images | 14 / 12 / 10 | (toutes longueurs : une image n’a pas de longueur) | | | 10 |
| 8 DRAS | 34 / 20 / 8 | 34 / 15 / 8 | 0 / 5 / 0 | 0 / 0 / 0 | 10 |

- **Notion 1** : niveau 1 « à quelle étape correspond ce passage ? » ; niveau 2 « quel passage vient juste après ? quel passage est le début, la fin, le problème ? » et les questions des tapuscrits (élément perturbateur, résolution, situation finale) ; niveau 3 « remets les 5 passages dans l’ordre ».
- **Notion 2** : niveau 1 « que signifie le mot ? » ; niveau 2 « clique sur la phrase qui t’aide le plus » et « quel indice… ? » ; niveau 3 « dans quelle phrase le mot est-il bien employé ? ».
- **Notion 3** : niveau 1 « qui est désigné par ce groupe nominal ? » ; niveau 2 « qui est désigné par ce pronom ? » ; niveau 3 « clique sur tous les mots qui désignent ce personnage ».
- **Notion 4** : niveau 1 « pourquoi… ? » (la cause) ; niveau 2 « quelle est la conséquence ? » et « que se passe-t-il juste après… ? » ; niveau 3 « construis la frise : remets les 5 événements dans l’ordre ». La correction cite les phrases-preuves et le mot de liaison (parce que, donc, alors…).
- **Notion 5** : niveau 1 « que se passe-t-il vraiment ? » ; niveau 2 « comment la situation évolue-t-elle ? » et « quelle proposition résume le mieux ? » ; niveau 3 « clique sur la phrase qui te fait comprendre la vraie situation ».
- **Notion 6** (textes 50 à 59 du cahier et leurs 4 illustrations) : niveau 1 « je repère » (qui ? où ? que fait… ?) ; niveau 2 « quelle illustration correspond le mieux au texte ? » (4 images cliquables) et les questions des tapuscrits ; niveau 3 « quel élément de l’illustration n ne correspond pas au texte ? ».
- **Notion 7** (illustrations du cahier et images des slides) : niveau 1 « j’observe » (personnages, lieu, objets, détails) ; niveau 2 « j’interprète » (que se passe-t-il ? que ressent-il ? pourquoi ? avec l’indice) ; niveau 3 « quelle phrase décrit l’image sans inventer d’histoire ? ».
- **Notion 8** (textes 70 à 79 du cahier) : niveau 1 « quelle action du DRAS a-t-on utilisée ? » (avant → après) et « quel groupe de mots est répété ? » ; niveau 2 « par quoi remplacer… ? » (pronom, synonyme, ajout, déplacement) et les questions des tapuscrits ; niveau 3 « quelle version révisée garde le sens et évite les répétitions ? ».
- **Tapuscrits** : 81 extraits de 10 œuvres, 168 questions : 100 pour les notions 1 à 3, 56 pour les notions 4 et 5, 3 pour la notion 6 et 9 pour la notion 8 (12 du QCM de la classe).

Quand un niveau n’existe pas dans la longueur choisie, l’appli propose le niveau le plus proche dans cette longueur. Au TNI, avec plusieurs niveaux côte à côte, l’appli choisit le texte qui a des questions pour le plus de niveaux ; un niveau sans question sur ce texte est sauté.

## Numérotation des chapitres

Depuis décembre 2026, l’appli numérote les chapitres **comme le manuel : de 0 à 7** (0 · Schéma narratif … 7 · DRAS), partout : appli des élèves, TNI, Espace enseignant, et listes envoyées à « Je révise, je mémorise » et à « Dans ma classe ! ». Le code d’un chapitre est son numéro (`id` de `content/notions.js` = `'0'` à `'7'`) ; les exercices du chapitre 3 sont les n° 30 à 39.
- **Anciens codes** (`01` à `08`) : toujours reconnus dans les adresses (`#classe?n=04` ouvre le chapitre 3), grâce à `ANCIENS` / `codeDe` dans `content/notions.js`. Les deux séries ne se recouvrent pas, donc aucune adresse ne peut ouvrir le mauvais chapitre.
- **Progression des élèves** : convertie automatiquement au premier lancement (`migrer` dans `store.js`), sans rien perdre.
- **Menus déjà enregistrés dans « Dans ma classe ! »** avec des exercices de Compréhension : affichés « Introuvable dans l’appli : à remplacer », à choisir de nouveau une fois.
- Les images des slides (`assets/slides/n01-1.jpg`…) et les fichiers `gen/n01.js` … `n08.js` gardent leurs noms d’origine : n01 = chapitre 0, … n08 = chapitre 7.
- Dans les sections plus anciennes de ce README (contenus, cas litigieux, journal), « notion N » désigne l’ancienne numérotation, c’est-à-dire le **chapitre N − 1**.

## Déployer (GitHub + Vercel)

1. Créez un dépôt GitHub (par exemple `comprehension-cm2`) et envoyez-y le contenu de ce dossier :
   ```bash
   git init && git add . && git commit -m "Lecture-compréhension CM2"
   git branch -M main
   git remote add origin https://github.com/VOTRE-COMPTE/comprehension-cm2.git
   git push -u origin main
   ```
2. Sur [vercel.com](https://vercel.com) : **Add New… → Project**, puis importez le dépôt.
3. Laissez les réglages par défaut : `vercel.json` indique déjà **Output Directory = `public`**, sans commande de build. Cliquez sur **Deploy**.
4. Chaque `git push` sur `main` redéploie le site.

Pour tester en local : `npm start` (ou `python3 -m http.server -d public 8080`), puis ouvrez http://localhost:8080. `npm run apercu` fabrique `dist/apercu.html`, toute l'application dans un seul fichier (images comprises).

## Espace enseignant (🔒, mot de passe)

Lien discret « 🔒 Espace enseignant » en bas de chaque page (adresse : `#prof`). Après le mot de passe :
- **Le manuel d’exercices complet** (« Dans mon cahier — Compréhension CM2 », PDF) : l’ouvrir dans un nouvel onglet, ou le télécharger.
- **Les exercices du manuel, un par un, avec leur correction** : choisissez des exercices de n’importe quels chapitres en tapant « 00, 13, 25 », une plage « 20-25 » ou un chapitre « ch1 », ou en cliquant dans la liste. Un numéro inconnu est signalé. L’ordre suit votre sélection ou les numéros.
- **Projeter au TNI** : le texte du manuel en grand, la consigne du chapitre, puis les questions une par une (Espace) ou toutes d’un coup (A). **C** affiche ou masque la correction. ← → pour changer d’exercice, F plein écran, Échap pour revenir. Au détective (chapitre 2), les mots surlignés sont tous de la même couleur ; avec la correction, chaque personnage prend sa couleur.
- **Préparer le PDF** : aperçu A4 avec le logo et une ligne « Prénom / Date », exercices à la suite (aucun n’est coupé entre deux pages) ou un par page, lignes pour répondre en option. Case **« Ajouter la correction au verso »** : chaque exercice est au recto et sa correction sur la page suivante ; imprimez en recto verso, la correction reste invisible pendant la passation. Cliquez sur « Imprimer / Enregistrer en PDF », puis choisissez « Enregistrer au format PDF ».
- **Banque d’exercices (BEX)** : troisième mise en page de « Préparer le PDF ». Chaque exercice est imprimé en grand sur une page **A4 paysage** (logo, « Compréhension CM2 · Banque d’exercices », chapitre, numéro ; pas de ligne « Prénom / Date », les fiches sont faites pour resservir). Le texte du manuel est à gauche, la consigne et les questions à droite ; au chapitre 5, les 4 illustrations sont en grille 2 × 2 sous les questions ; au chapitre 6, la BD occupe la plus grande place. Le texte s’agrandit tout seul pour remplir la page, **jamais sous 14 pt** (80 exercices vérifiés : de 14 pt pour les longues histoires du chapitre 0 à près de 29 pt pour les BD), et aucun exercice ne passe sur deux pages. Au **verso**, la correction est écrite comme dans le cahier : **cursive scolaire bleue** (Playwrite FR Moderne) sur **papier Seyès** dessiné en SVG, chaque ligne d’écriture posée sur une grande ligne, les numéros des questions dans la marge. Pour être lisible par toute la classe, **le cahier est agrandi** (carreaux et écriture ensemble, comme un zoom) **autant que la correction le permet, jusqu’à ×4**, sans jamais déborder du verso : les corrections courtes passent à ×3 ou ×4, les plus longues (schémas narratifs du chapitre 0) restent vers ×1,5. Le calcul se fait à l’ouverture, avec la police réellement chargée. **Première ligne** : le titre de la leçon tel qu’il s’écrit dans le cahier, **en rouge, souligné en rouge, en cursive** : « Lecture-Compréhension : Le schéma narratif (00) ». Elle ne garde que ce que l’élève écrit, sans les remarques pour l’enseignant (champ `cahier` de `prive/exercices.mjs`). Imprimez en **recto verso, retournement sur le bord court**, orientation « Paysage ». Le papier Seyès et le logo sont dessinés comme du contenu, pas comme des fonds : ils s’impriment même quand l’option « Imprimer les arrière-plans » est décochée (Safari par défaut).
- Les lignes pour répondre sont des traits pleins sur fond blanc opaque (aucune transparence) : elles s’impriment de la même façon dans Safari, Chrome, Edge et Firefox, et restent blanches quand le PDF est ouvert dans une autre application.

**Exercices disponibles** : les 80 exercices du manuel, chapitres 0 à 7 (00 à 79). Chapitre 5 : le texte et les 4 illustrations. Chapitre 6 : les bandes dessinées, projetées en grand avec leurs questions.

Au TNI, la taille du texte s’ajuste pour que tout tienne sans défilement, correction comprise (vérifié pour chaque exercice en 1920 × 1080). Le texte ne descend jamais sous 16 px : sur un petit écran, la colonne des questions s’élargit, puis défile.

Numérotation : l’appli compte les chapitres de 0 à 7, comme le manuel (voir « Numérotation des chapitres »).

### Protection : comment ça marche

Le dépôt GitHub est public : tout ce qui est dans `public/` peut être lu par n’importe qui. Le contenu de l’espace enseignant est donc **chiffré** (AES-256-GCM, clé tirée de votre mot de passe par PBKDF2) :
- `prive/` contient les originaux : `manuel.pdf`, `exercices.mjs` (textes, questions et corrections), `img/` (images de titre, illustrations du chapitre 5 et bandes dessinées du chapitre 6, recadrées depuis le manuel). **Ce dossier n’est jamais envoyé sur GitHub** (il est dans `.gitignore`).
- `npm run chiffrer` fabrique `public/prof/` (`cle.json`, `exos.bin`, `manuel.bin`) : ces fichiers sont publiés, mais illisibles sans le mot de passe.
- Le mot de passe n’est écrit nulle part : ni dans le code, ni sur GitHub, ni sur Vercel. Il est oublié quand vous fermez l’onglet, sauf si vous cochez « Rester connectée sur cet ordinateur » (à éviter sur un ordinateur partagé ; « 🔒 Verrouiller » l’oublie à nouveau).

**Première mise en place** (une seule fois, dans le terminal de VS Code, dans le dossier du projet) :
1. Vérifiez que Node est installé : `node -v` doit afficher v18 ou plus. Sinon, installez la version « LTS » depuis nodejs.org.
2. `npm run chiffrer` : tapez votre mot de passe (au moins 10 caractères ; une petite phrase est idéale). Il s’affiche en clair avec son nombre de caractères, pour que vous voyiez exactement ce qui est enregistré ; répondez `o` s’il est exact. Le script vérifie ensuite lui-même que ce mot de passe ouvre bien l’espace. Notez-le, puis tapez `clear`.
3. `git status` : `public/prof/` doit apparaître, `prive/` jamais. Puis `git add .`, `git commit -m "Espace enseignant"`, `git push`.

**Vérifier un mot de passe** : `npm run verifier`.

**Changer de mot de passe, ou après une mise à jour des exercices** : relancez `npm run chiffrer`, puis `git add .`, `git commit`, `git push`. Si vous oubliez le mot de passe, rien n’est perdu : les originaux sont dans `prive/`, il suffit de rechiffrer.

**Attention** : si vous supprimez le dossier `prive/` de votre ordinateur, vous perdez les originaux. Gardez une copie du zip.

**Bandes dessinées (chapitre 6)** : ce sont des œuvres protégées (Minions, Piou, Schtroumpfs, Katz, Boule et Bill, Cédric…). Elles ne sont publiées que chiffrées, dans votre espace enseignant, pour être projetées en classe. Elles ne sont pas dans l’aperçu de claude.ai (le script de l’aperçu les retire : `APERCU=1 npm run chiffrer`), ni dans l’appli des élèves.

L’aperçu publié sur claude.ai utilise un mot de passe de test (`apercu-test-2026`), et le manuel complet n’y est pas inclus (fichier trop lourd). Le zip ne contient pas `public/prof/` : c’est votre commande `npm run chiffrer` qui le crée, avec votre mot de passe.

## Utilisation en classe (TNI)

| Touche | Action |
|---|---|
| Espace / Entrée | Montrer la réponse, puis écran suivant |
| ← / → | Écran précédent / suivant |
| P | Pause du chronomètre |
| + / − (ou ↑ / ↓) | Ajouter / retirer 5 s |
| M | Voir / masquer la méthode (après la réponse) |
| F | Plein écran |
| Échap | Quitter |

**Longueur du texte** : courts, moyens, longs ou toutes, dans les réglages (et dans le lien de séance).

**Affichage** : le texte occupe le haut de l'écran, en grand, avec les phrases numérotées (« phrase 2 ») ou les passages A à E ; les questions et les propositions sont plus petites, en bas. La taille s'ajuste pour que tout tienne sans défilement sur le TNI. Sur téléphone, le texte ne descend pas sous 17 px environ et la page défile. Avec plusieurs niveaux, l'app choisit un texte qui a des questions pour chacun des niveaux cochés (en notion 3, le niveau 2 « pronoms » n'existe que pour 6 textes). En notion 3, les mots ciblés par les questions des niveaux 1 et 2 sont surlignés dans le texte commun.

## Structure du code

```
public/
  index.html, css/theme.css (couleur + icône), css/style.css (charte commune + styles de lecture), assets/logo.png, favicon.png, assets/slides/*.jpg
  js/app.js            routeur (#accueil, #apprendre, #reviser, #entrainer, #classe, #prof) + écrans
  js/prof.js           espace enseignant (sélection, projection, impression) ; js/coffre.js : déchiffrement
  prof/                contenu chiffré de l’espace enseignant (créé par npm run chiffrer)
prive/                 originaux de l’espace enseignant (manuel.pdf, exercices.mjs, img/) — JAMAIS publié
tools/chiffrer.mjs, tools/verifier.mjs   chiffrer / vérifier le mot de passe
  js/classroom.js      mode En classe (texte commun + cartes de niveaux)
  js/exercise.js       un exercice : choix, clic dans le texte (mots ou phrases), remise en ordre
  js/content/textes.js le corpus du cahier : récits (notion 1), mots inconnus (2), reprises (3), avec leurs annotations
  js/content/corpus.js extraits des tapuscrits + questions (QCM de la classe, corrigé, stratégie)
  js/content/notions.js  leçons (Je retiens) + méthodes en 4 étapes (avec les slides)
  js/content/qcm.js      QCM de la leçon
  js/content/images.js   notions 6 à 8 : textes 50-59 et leurs illustrations, images de la notion 7, DRAS (paires avant/après, textes 70-79)
  assets/images/*.jpg    illustrations du cahier (c50-1 … c59-4) et images extraites des slides
  js/gen/n01.js … n08.js  un générateur par notion ; gen/corpus.js (questions sur les extraits) ; gen/common.js (affichage des textes) ;
                       gen/index.js (registre, choix par niveau et par longueur, vérification)
  js/session.js, store.js, ui.js, viz.js, lib.js
tools/  bundle.mjs (aperçu en un seul fichier)
tests/  run.mjs (Node), e2e.py (navigateur)
```

### Ajouter un texte
Dans `content/textes.js`, ajouter une entrée dans `RECITS`, `MOTS` ou `REPRISES` (le format est décrit en tête du fichier), puis `npm test`. Les tests refusent un texte dont l'annotation ne correspond pas au texte (mot introuvable, ordre impossible, piège identique à la réponse…).

### Ajouter une notion
1. Créer `public/js/gen/nXX.js` sur le modèle de `n02.js` : il exporte `all()` (tous les exercices, chacun avec `level`, `words` et `tkey`, plus `corpusFor('XX')` pour les extraits) et `model()` (l'exemple guidé). Chaque exercice a une consigne, un texte, une question, une réponse justifiée dans le texte et une correction en 4 étapes.
2. L'inscrire dans `public/js/gen/index.js` (`GENS`).
3. Ajouter sa leçon et sa méthode dans `content/notions.js`, ses slides dans `assets/slides/`, ses questions dans `content/qcm.js`.
4. `npm test`, puis `npm run test:navigateur`.

### Tests
`npm test` (Node) contrôle :
- **le corpus** : 5 passages par récit, ordre et étapes cohérents (le 1er passage est la situation initiale, chaque histoire a ses 5 étapes, une fois chacune, dans l'ordre du schéma) ; chaque mot inconnu est dans son texte, ses indices existent, sens et pièges sont distincts, les 4 phrases d'emploi contiennent le mot ; chaque reprise est retrouvée dans sa phrase, avec son mot noyau, et aucun mot n'est attribué à deux personnages ;
- **tous les exercices possibles** : la bonne réponse est acceptée, chaque mauvaise réponse est refusée, une seule bonne proposition, 4 propositions distinctes (notions 2 et 3) ; en notion 3, chaque groupe de mots est exigé en entier ; chaque question de la notion 3 cite sa phrase, méthode en 4 étapes ;
- **les extraits des tapuscrits** : chaque épisode n’est repris qu’**au plus pour un tiers**, la moitié au-delà de 1 000 mots (mots comptés), chaque extrait est crédité ; chaque question a 4 propositions distinctes ; **chaque citation de l’énoncé (« … ») se retrouve mot pour mot dans l’extrait** et chaque « phrase n » existe ;
- **la longueur** : chaque exercice connaît le nombre de mots de son texte ; chaque longueur donne un exercice pour chaque notion ;
- **les QCM** : 4 options distinctes, une seule bonne réponse, explication non vide ;
- les leçons, les images des slides, les séances, et le TNI (3 niveaux côte à côte sur le même texte).

Dernier passage (étape 3) : **19 491 contrôles, 0 échec**. En plus pour les notions 4 et 5 : chaque lien cause/conséquence renvoie à des phrases existantes, chaque frise a 5 événements distincts, chaque « vraie situation » a sa phrase-preuve dans le texte.

`npm run test:navigateur` (Python + Playwright) parcourt les 4 modes dans Chrome sur téléphone (390 px), portable (1280 px) et TNI (1920 px) : Apprendre pour chaque notion, Réviser, S'entraîner (niveau mélangé, niveau 3, textes longs, textes courts, « Refaire mes erreurs »), En classe (niveaux 1-2-3 côte à côte, niveau 3 seul, niveaux 1-2, textes longs, textes moyens, QCM). Il vérifie qu'aucune bonne réponse n'est refusée, qu'il n'y a ni erreur JavaScript, ni débordement, ni défilement sur le TNI, que le texte reste lisible sur téléphone (≥ 16,5 px), que le focus est visible et que les contrastes atteignent 4,5:1. Dernier passage (étape 3) : **1 489 contrôles, 0 problème**.

## Droits d'auteur

- **Affichés en entier** : les textes du cahier de la classe, les exemples des slides et les textes ajoutés (rédigés par Claude).
- **Tapuscrits « Une histoire par semaine »** (œuvres protégées : Plénard, Tanaka, Thiéry, Mourlevat, Olive, Andersen adapté par Bézu, Kerloc’h, Le Thanh, Fouré-Selter, Grela) : **extraits ciblés seulement**, au plus **un tiers de chaque épisode**, **la moitié pour les épisodes de plus de 1 000 mots** (*La montagne aux trois questions*, *L’homme qui levait les pierres*, *Riquet à la loupe* ; décision du 02/12), vérifié par `npm test`, chacun crédité (auteur, titre, éditeur, année) et accompagné de questions. Les épisodes entiers ne sont ni dans l’appli ni dans le dépôt.
- **Images** : seules les illustrations du cahier de la classe (exercices 50 à 59) et les images des slides sont reprises. Les bandes dessinées des exercices 60 à 69 (Minions, Schtroumpfs, Piou, Katz…) et les illustrations des livres (questions « 07 » du QCM, pages 44 à 76 des tapuscrits) sont des œuvres protégées : elles ne sont ni dans l’appli ni dans le dépôt.
- Décision de l’enseignante (02/12) : usage de classe, sans diffusion commerciale, **sans code d’accès**. Pour rappel, les accords sur l’exception pédagogique visent une mise en ligne sur un intranet ou un ENT ; déposer l’appli sur l’ENT de l’école reste possible à tout moment.

## Polices (RGPD)

Titres et verso de la Banque d’exercices en cursive scolaire (*Playwrite FR Moderne*), texte en *Andika*, chargés depuis Google Fonts, comme les applications jumelles. Google reçoit donc l’adresse IP des visiteurs au chargement des polices. **Intégration locale prévue** : dès que les fichiers de la police (zip Google Fonts) sont fournis, ils iront dans `public/fonts/` avec un `@font-face`, et la cursive s’affichera aussi dans l’aperçu claude.ai, sans rien demander à Google. Pour un site sans service tiers : placer les `.woff2` dans `public/fonts/`, supprimer les `<link>` Google Fonts de `index.html` et ajouter les `@font-face` en tête de `style.css` (mêmes noms de familles).

## À valider par l'enseignante

- **Banque d’exercices** : les versos « cahier » (champ `cahier`), en particulier les phrases de liens du chapitre 3 et les lignes courtes du chapitre 5.
- **Espace enseignant** : toutes les corrections des 80 exercices du manuel (00 à 79), dans `prive/exercices.mjs` (non publié) : ordre et étapes (ch. 0), sens et indices (ch. 1), personnages (ch. 2), frises et liens de cause (ch. 3), résumés et évolutions (ch. 4), choix d’illustration et justification (ch. 5), lecture des BD (ch. 6), textes révisés (ch. 7).

Tout ce qui suit a été rédigé ou décidé par Claude.

**Extraits des tapuscrits (étape 1 bis)**
- Le choix des 58 extraits (début, fin, passages), dans la limite d’un tiers par épisode.
- Un **4ᵉ piège** ajouté à chacune des 86 questions du QCM de la classe.
- 13 questions ajoutées sur les 5 extraits longs (`derived: true`).
- Énoncés adaptés quand la question portait sur tout l’épisode : « Voici la fin de l’épisode 1. À quelle étape… ? ».
- Niveaux attribués : notion 1 → situation finale niveau 1, autres étapes niveau 2 ; notion 2 → « que signifie » niveau 1, « quel indice » niveau 2 ; notion 3 → groupe nominal niveau 1, pronom niveau 2.

**Textes ajoutés** (crédités « Texte ajouté pour l'entraînement »)
- Notion 1 : *Le concours de gâteaux* et *Le chiot perdu* (5 étapes nettes chacun).
- Notion 2 : *La rivière* (gué), *Au sommet* (cime), *Nina* (intrépide), *Coup de vent* (bourrasque).
- Repris des slides : *Le ballon dans le chêne* (exemple guidé, notion 1), *Les rafales* (exemple guidé, notion 2), *Yanis et son grand-père* (exemple guidé, notion 3).

**Contenus rédigés**
- « Je retiens » des notions 1, 2, 3 (d'après les slides) ; les 30 questions de QCM.
- Titres des histoires du cahier 00 à 09 (le cahier n'en a pas) et des textes 20 à 29.
- Notion 1 : l'ordre et l'étape de chaque passage (cahier 00 à 09).
- Notion 2 : pour chaque mot, le sens, 3 pièges, les phrases-indices, la phrase de vérification et les 4 phrases d'emploi.
- Notion 3 : les personnages et tous les mots qui les désignent ; les pièges extérieurs au texte (« un bûcheron de la forêt », « le chasseur »…).
- Messages d'erreur et corrections en 4 étapes (titres repris des slides).

**Corrections et réécritures du cahier** (décidées le 02/12 ; le texte réécrit est À VALIDER)
- 22 : « le benjamin félicita son cadet » → « **l'aîné** félicita son cadet ».
- Notion 1 : passages réécrits pour que chaque histoire ait **5 étapes nettes**, une par passage. Le crédit sous le texte indique les passages réécrits.
  - 00 *Jack* : A (montée + premiers trésors = péripéties), **C = résolution** (la harpe, la poursuite, la tige coupée), D = situation finale.
  - 01 *Le Petit Poucet* : A = résolution (retour des frères, récompense du roi), D = situation finale.
  - 03 *Hamelin* : tout le récit est réorganisé (D ville tranquille, B les rats arrivent, C les essais puis l'arrivée du musicien, A les rats noyés, E la récompense payée). **La fin du conte change** : les habitants paient, les enfants ne partent pas.
  - 06 *Poudlard* : C = le Cognard heurte le balai de Harry et le Vif d'or disparaît (élément perturbateur), D = Harry reprend le contrôle et cherche (péripéties).
  - 07 *Phileas Fogg* : B = situation initiale sans le pari ; **E réécrit** = le pari et le départ (élément perturbateur) ; D = arrestation, journée gagnée, pari gagné (résolution) ; A = mariage avec Aouda (situation finale).
  - 08 *Le phare* : B sans la décision d'enquêter ; D = la carte mystérieuse (élément perturbateur).
  - 09 *Robinson* : B sans la tempête ; D = tempête et naufrage (élément perturbateur).

**Gardé tel quel** (validé) : 06 *Le match de Poudlard* (personnages de Harry Potter).

## Cas litigieux — étape 1 bis (longueur et tapuscrits)

1. **Peu de textes longs en notions 2 et 3.** Avec un tiers par épisode, seuls 5 extraits dépassent 200 mots. En longueur « Longs » : 5 questions en notion 2 (niveau 1 seulement), 15 en notion 3. *Mon choix* : garder le tiers et ajouter des questions sur ces extraits longs à chaque étape. *Autre option* : monter à la moitié de l’épisode pour les épisodes longs (montagne, pierres, riquet).
2. **6 questions du QCM non reprises**, car leur passage ne tenait pas dans le tiers : montagne 1 n° 9 (ordre des trois rencontres, sur tout l’épisode), bufflon 1 n° 11, dix soleils 1 n° 9, 10, 11, vilain petit canard 1 n° 12. *Autre option* : les reprendre en changeant d’extrait (au prix d’autres questions).
3. **Erreurs des tapuscrits.** *L’homme qui levait les pierres* 1 : un passage est tapé deux fois (de « Il arrivait toujours en fin d’après-midi » à « il la soulevait ») ; je ne l’ai pas repris. *Le bufflon blanc* 1 : « Un jour et une nuit après, **Li** parvient en haut de la montagne » (c’est Lu) ; passage non repris. *Riquet* 2 : « ni tout à **faire** la même » → corrigé en « tout à **fait** » dans l’extrait.
4. **Cyrano 2, question 12** : la proposition C est coupée dans votre PDF (« Christian revient de ») ; je l’ai complétée : « Christian revient de la guerre et retrouve Roxanne. »
5. **Questions au niveau 1 ou 2 seulement** pour les tapuscrits : le niveau 3 reste celui du cahier (remise en ordre, réemploi, tous les mots d’un personnage).

**Étape 2 (notions 4 et 5)**
- Titres des textes 30 à 49 (le cahier n'en a pas).
- Notion 4 : pour chaque texte 30–39, les 5 événements de la frise, les liens cause/conséquence, les pièges et le mot de liaison.
- Notion 5 : pour chaque texte 40–49, la vraie situation, l'évolution, les résumés, les pièges et la phrase-preuve.
- « Je retiens » des notions 4 et 5 (d'après les slides) ; les 20 questions de QCM.
- Tapuscrits : 5 extraits ajoutés, 7 questions ajoutées (`derived: true`), 4ᵉ piège ajouté aux 33 questions reprises ; niveaux attribués (notion 4 : « pourquoi » niveau 1, sinon niveau 2 ; notion 5 : niveau 2).
- **Épisodes longs (moitié)** : les 14 extraits ajoutés et le 4ᵉ piège des 17 questions reprises (*La montagne* 1 et 2, *Les pierres* 1 et 2, *Riquet* 1 et 2) ; énoncés adaptés « dans ces extraits ».
- Texte 45 : « Madame Roulette » → « **Madame Bidouille** » (le prénom change en cours de texte).

## Cas litigieux — étape 2 (notions 4 et 5)

1. **Texte 45** : le personnage change de nom (Madame Bidouille / Madame Roulette). *Mon choix* : « Madame Bidouille » partout. *Autre option* : « Madame Roulette » partout.
2. **Texte 49** : le robot devient un microscope en fin de texte. *Mon choix* : garder tel quel, c'est le ressort de la chute (aucune question ne porte dessus). *Autre option* : réécrire pour un seul objet.
3. **Questions 04/05 du QCM de la classe** : 33 reprises au départ. **Réglé** : la moitié est permise pour les 6 épisodes de plus de 1 000 mots ; 14 extraits ajoutés, 17 questions de plus (16 en notions 4-5, plus « l’ordre des rencontres » de *La montagne* 1 en notion 1), soit 49 questions 04/05.
4. **Extraits combinés** (« b » + « d » du même épisode, avec « […] » entre les deux) pour les questions de résumé, sans dépasser le tiers. *Autre option* : ne garder que les questions à un seul passage.
5. **7 questions ajoutées** sur les extraits des tapuscrits (À valider). *Autre option* : les retirer.
6. **Niveaux des questions du corpus** : notion 4 « pourquoi » = niveau 1, conséquence/suite = niveau 2 ; notion 5 = niveau 2. *Autre option* : tout au niveau 2.
7. **Contenus rédigés** pour les textes 30–49 (événements, liens, situations, résumés, pièges) : à relire.

**Étape 3 (notions 6, 7 et 8)** — tout est rédigé par Claude
- « Je retiens » des notions 6, 7, 8 (d’après les slides) ; les 30 questions de QCM.
- Notion 6 : 30 questions « je repère » ; pour chaque illustration fausse, l’élément qui ne correspond pas et les 3 éléments conformes (31 questions) ; la bonne illustration de 51 (4), 52 (3), 53 (2), 54 (4), 55 (1), 56 (4), 58 (1).
- Notion 7 : 36 questions sur 12 images (9 illustrations du cahier, 3 images des slides).
- Notion 8 : 26 paires avant/après (4 des slides, 3 tirées du cahier, 19 rédigées) ; questions et versions révisées des textes 70 à 79 ; titres des textes 70 à 79.
- Tapuscrits : 4 extraits ajoutés et 12 questions 06/08 reprises (4ᵉ piège ajouté), niveau 2.

## Cas litigieux — étape 3 (notions 6 à 8)

1. **Illustrations du cahier sans bonne réponse nette** : en 50 (jardin de Tom), 57 (musée) et 59 (campement), chacune des 4 illustrations a au moins un détail faux (par exemple en 50 : pommes jaunes et balançoire qui bouge sur la 1, oiseau dans le pommier sur la 2, Tom regarde le chien sur la 3, le chien a déjà le ballon sur la 4). *Mon choix* : pas de question « quelle illustration correspond ? » pour ces trois textes, seulement « quel élément ne correspond pas ? ». *Autre option* : vous me donnez la réponse attendue et je l’ajoute.
2. **Bonnes illustrations retenues** : 51 → 4 (la balançoire se balance), 52 → 3, 53 → 2, 54 → 4, 55 → 1, 56 → 4, 58 → 1. À vérifier avec votre corrigé.
3. **Bandes dessinées 60 à 69 non reprises** (personnages protégés). *Mon choix* : la notion 7 utilise les illustrations du cahier et les images des slides. *Autre option* : vous ajoutez vous-même vos images dans votre copie (dossier `assets/images/`), sans les publier.
4. **Questions « 07 » du QCM des tapuscrits** (illustrations des livres) non reprises, pour la même raison.
5. **Notion 7 et longueur du texte** : une image n’a pas de longueur ; les exercices d’images sont proposés quelle que soit la longueur choisie.
6. **Notion 8, niveau 1** : j’y ai mis « quelle action du DRAS ? » et « quel groupe est répété ? » (repérer), le niveau 2 étant le remplacement et le niveau 3 la version révisée complète. *Autre option* : tout « repérer » au niveau 2.
7. **Textes longs** : peu d’exercices longs en notions 6 et 8 (textes du cahier de 60 à 130 mots). Au TNI, les extraits longs s’affichent maintenant en continu (répliques à la suite) pour tenir sans défilement.
8. **Extraits retouchés pour tenir dans la moitié** : *La montagne* 1 (le passage de l’huissier commence à « Pas question… », la carpe à « Pourrais-tu en poser une aussi… »), *Les pierres* 2 (la tristesse de Ruper : un seul paragraphe).

## Cas litigieux — espace enseignant, étape 1 (chapitres 0 à 2)

1. **Schéma narratif, 5 passages pour 5 étapes** : dans plusieurs histoires du manuel, un passage ne correspond pas à une seule étape (00 Jack, 03 Hamelin, 06 Quidditch, 07 Fogg, 08 le phare, 09 Robinson). *Mon choix* : la correction donne l’étape la plus juste pour chaque passage (par exemple « péripéties » pour deux passages, « dénouement et situation finale » pour le dernier), avec une phrase d’explication et, quand c’est défendable, les deux réponses acceptées. *Autre option* : imposer une étape différente par passage (correction plus simple, mais discutable sur ces histoires).
2. **Textes du manuel recopiés tels quels**, sans les réécritures faites pour l’appli (passages de 00, 01, 03, 06, 07, 08, 09) : les élèves ont le manuel sous les yeux. *Autre option* : projeter les versions réécrites.
3. **Exercice 21** : dans le manuel, « J’arrive » n’est pas surligné ; je ne l’ai pas ajouté. Les couleurs du manuel ne sont pas reprises au TNI (tous les mots sont surlignés de la même couleur) : en 21, « Tu » (Zoé) a la couleur de « son camarade » (Hugo), et en 29 « la jeune actrice » (Emma) celle de « son partenaire » (Lucas). *Mon choix* : couleurs par personnage seulement dans la correction. *Autre option* : reprendre les couleurs du manuel.
4. **Exercice 22** : « le benjamin félicita son cadet » ne fonctionne pas (le benjamin est le Petit Poucet lui-même). La correction le signale et propose « l’aîné ». *Autre option* : corriger le texte projeté.
5. **Exercices 23 et 29** : « chevreuil » et « La foule » sont surlignés mais ne reprennent aucun personnage ; la correction l’explique.
6. **Exercices 12 et 19** : dans le manuel, des indices sont à la fois surlignés et en gras (alors que la consigne dit « le mot en gras ») ; seul le mot cherché est en gras dans l’espace. **Exercice 26** : les mots à observer sont en gras, pas surlignés ; ils sont surlignés dans l’espace.
7. **Toutes les corrections** (ordre, étapes, résumés, sens des mots, indices, personnages) sont rédigées par moi : à valider.
8. **Images de titre** (bandeaux des histoires 00 à 09) recadrées depuis le manuel, dans `prive/img/` (non publiées).

*Décision du 03/12 : BD du chapitre 6 projetables en classe, uniquement dans l’espace chiffré.*

## Cas litigieux — espace enseignant, étape 2 (chapitres 3 à 7)

1. **Chapitre 3 (frises)** : les cinq événements et les liens de cause à conséquence sont les miens (les mêmes que dans l’appli, notion 4). Le manuel ne demande pas de mots précis : toute formulation fidèle au texte est juste.
2. **Exercice 45** : la dentiste s’appelle « Madame Bidouille », puis « Madame Roulette » dans le manuel. Le texte projeté reste celui du manuel ; une remarque le signale. *Autre option* : corriger le texte projeté (« Madame Bidouille » partout, comme dans l’appli).
3. **Exercice 49** : le « robot » qui explore une cellule au microscope peut gêner ; remarque ajoutée, texte inchangé.
4. **Chapitre 5, exercices 50, 57 et 59** : aucune illustration ne respecte tous les détails du texte. La correction liste l’erreur de chaque illustration et propose d’accepter la moins fausse si l’élève justifie. *Autre option* : vous me donnez la réponse attendue.
5. **Chapitre 5, bonnes illustrations retenues** : 51 → 4, 52 → 3, 53 → 2, 54 → 4, 55 → 1, 56 → 4, 58 → 1.
6. **Chapitre 6, exercice 65 (Katz)** : la BD ne montre pas ce qui s’est passé dans les chaussures. *Mon choix* : Katz a été malade (il a mal au cœur après avoir léché les cheveux de son maître). *Autre option acceptée dans la remarque* : il a senti les chaussures, qui sentaient mauvais.
7. **Chapitre 6, exercice 67** : la chute du grand-père n’est pas dessinée ; la correction dit « sans doute » et s’appuie sur les indices (pelle à neige, plâtre, idées noires).
8. **Chapitre 6, exercice 60** : la question propose « le laboratoire de Gru ou une île » ; réponse : le laboratoire (les Minions sont sur des tapis roulants, casque sur les yeux).
9. **Chapitre 7** : 74 n’a aucune répétition et 76 une seule (« repas ») : j’ai proposé des déplacements et des ajouts. Pour tous les textes, d’autres révisions sont possibles si le sens reste intact (remarque affichée avec la correction).
10. **Typographie** : espace insécable avant « ? ! : ; » dans les textes et les questions projetés (un « ? » ne se retrouve jamais seul en début de ligne).

## Cas litigieux — Banque d’exercices (BEX)

1. **Police cursive** : le zip de Playwrite FR Moderne n’a pas été fourni ; la cursive vient pour l’instant de Google Fonts (comme dans Orthographe), ce qui fonctionne sur le site. *À faire* : fournir le zip Google Fonts pour l’intégrer dans `public/fonts/`, vérifier la taille de la cursive sur la vraie police et faire le zoom demandé.
2. **Chapitre 0** : les longues histoires (5 passages) sont imprimées à 14 pt, le minimum ; le texte prend 70 % de la largeur. Dans Safari, la coupure des lignes peut différer légèrement : si l’alerte « dépasse une page » apparaît, décochez les lignes pour répondre.
3. **Chapitre 0, verso** : réponse 1 (l’ordre) puis une ligne par étape qui réunit les questions 2 et 3 (« B — situation initiale : … »), numérotée « 2-3) » dans la marge.
4. **Chapitre 2, verso** : un personnage par ligne, tout en bleu, sans les couleurs du manuel (« Le Petit Poucet : « le petit garçon », … »).
5. **Chapitre 3, verso** : les 5 événements, puis les liens en phrases avec le mot de liaison souligné (« … <u>parce que</u> … »), rédigés pour la BEX.
6. **Chapitre 5** : au recto, les 4 illustrations viennent des images de l’appli (une par illustration, en grille 2 × 2) plutôt que de la bande du manuel. Au verso, « C’est l’illustration 4. » puis une ligne courte par illustration écartée (rédigées pour la BEX).
7. **Chapitre 7, verso** : le texte révisé, avec les mots changés soulignés en vert, puis la liste D / R / A / S.
8. **Lignes pour répondre** : 5 au plus sur la BEX (2 au chapitre 5, pour laisser la place aux illustrations).
9. **Agrandissement du verso** : choisi fiche par fiche (crans ×4, ×3,5, ×3, ×2,5, ×2, ×1,75, ×1,5, ×1,25, ×1), le plus grand qui tient sur une page. *Autre option* : un agrandissement unique pour toutes les fiches (il serait alors limité par la plus longue, ≈ ×1,5).
10. **Titre au verso** : même taille que l’écriture, comme dans le cahier ; aux forts agrandissements, il tient sur deux lignes. *Autre option* : titre plus petit que la correction, sur une seule ligne, pour laisser agrandir un peu plus la réponse. Le numéro entre parenthèses est celui de l’exercice (00 à 79).
11. **Marge du verso** : elle grandit avec le cahier mais plafonne à 32 mm, pour laisser la largeur à l’écriture ; les numéros des questions restent dans la marge.

## Décisions prises (02/12)

- Étape 2 : « Madame Bidouille » partout (45) ; texte 49 gardé ; **moitié de l’épisode pour les épisodes de plus de 1 000 mots** ; extraits combinés gardés ; 7 questions ajoutées validées ; niveaux des questions du corpus inchangés ; contenus rédigés des textes 30–49 validés.

- Notion 1 : les passages discutables sont **réécrits** (voir plus haut) ; il n'y a plus de passage « douteux », toutes les étapes sont demandées. Étapes numérotées 1 à 5, comme sur la slide.
- Notion 2 : niveau 3 = réemployer le mot dans une autre phrase.
- Notion 3 : dans « clique sur tous les mots », **tout le groupe est exigé** (« Le vieil homme », « la jeune pilote ») ; les possessifs hors groupe (son atelier) restent acceptés sans être exigés. « Tu » et « J' » des dialogues comptent.

## Pont avec « Dans ma classe ! »
Trois changements seulement : `public/js/pont-prof.js` (commun à toutes les applis), `public/js/pont-appli.js` (propre à cette appli) et une ligne d'import dans `public/js/app.js`.
Le pont est inactif quand l'appli est ouverte normalement. Il n'obéit qu'à l'adresse écrite dans `ORIGINES` (`pont-prof.js`), et ne donne les exercices qu'avec le mot de passe de l'espace enseignant, qui n'est enregistré nulle part.
La fiche (PDF, modelage) et la projection d'un exercice sont celles de l'appli : le pont utilise ses boutons « Préparer le PDF » et « Projeter au TNI » (`#pprint`, `#pplay`) et la classe `.xex`. Garder ces noms si `prof.js` change.
Dans « Dans ma classe ! » seulement, « En classe » présente le document à gauche et les questions en grand à droite.
Tests : `node tests/pont.mjs`.
