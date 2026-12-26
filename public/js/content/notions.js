// Contenus pédagogiques : leçon (« Je retiens »), méthode en 4 étapes.
// À modifier librement : le texte est du HTML simple (<b>, <i>, <br>).
// Sources : slides « savoir-faire en 4 étapes » de la classe (images dans assets/slides/).
// « Je retiens » : rédigé à partir des slides — À VALIDER.
// Une notion sans contenu est affichée « Bientôt » (ready: false).

// Progression de la classe : les chapitres du manuel, numérotés de 0 à 7 (code = numéro affiché).
// Les images des slides et les fichiers gen/n01.js… gardent leurs noms d'origine (n01 = chapitre 0, … n08 = chapitre 7).
const PROG = [
  ['0', 'Je comprends le schéma narratif', 'Schéma narratif'],
  ['1', 'La stratégie de l’archéologue : je comprends un mot inconnu', 'Stratégie de l’archéologue'],
  ['2', 'La stratégie du détective : je trouve de qui on parle', 'Stratégie du détective'],
  ['3', 'La stratégie de l’architecte : je relie les événements', 'Stratégie de l’architecte'],
  ['4', 'La stratégie du maçon : j’assemble les informations', 'Stratégie du maçon'],
  ['5', 'La stratégie du cinéaste : je fais le film de l’histoire', 'Stratégie du cinéaste'],
  ['6', 'Je comprends des images', 'Comprendre des images'],
  ['7', 'J’écris avec le DRAS', 'DRAS'],
];

const slide = (id, k, alt) => ({ t: 'html', html: `<figure class="slide"><img src="assets/slides/${id}-${k}.jpg" alt="${alt}" loading="lazy" width="880" height="587"></figure>` });

const SCHEMA = `<ol class="schema" aria-label="Les 5 étapes du schéma narratif">
  <li class="e1"><b>Situation initiale</b><span>On présente les personnages, le lieu et le début de l’histoire.</span></li>
  <li class="e2"><b>Élément perturbateur</b><span>Un problème vient troubler la situation.</span></li>
  <li class="e3"><b>Péripéties</b><span>Les personnages cherchent une solution : plusieurs actions se passent.</span></li>
  <li class="e4"><b>Résolution</b><span>Le problème est résolu.</span></li>
  <li class="e5"><b>Situation finale</b><span>L’histoire se termine. La situation est revenue au calme.</span></li></ol>`;

const CONTENT = {
  // ───────────────────────── 1
  '0': {
    retiens: {
      points: [
        `Une histoire est composée de <b>5 grandes étapes</b> qui se déroulent toujours dans le même ordre : c’est le <b>schéma narratif</b>.`,
        `<b>Situation initiale</b> : on présente les personnages, le lieu et le début de l’histoire. <b>Élément perturbateur</b> : un problème vient troubler la situation.`,
        `<b>Péripéties</b> : les personnages cherchent une solution, plusieurs actions se passent. <b>Résolution</b> : le problème est résolu.`,
        `<b>Situation finale</b> : l’histoire se termine, la situation est revenue au calme.`,
        `Pour retrouver une étape, je me pose des questions : <i>Qui ? Où ? Quel est le problème ? Que font les personnages ? Comment se termine l’histoire ?</i>`,
      ],
      idea: `Avant le problème → <b>situation initiale</b>. Le problème → <b>élément perturbateur</b>. On cherche → <b>péripéties</b>. On trouve → <b>résolution</b>. Tout est calme → <b>situation finale</b>.`,
      traps: [
        `Un passage peut contenir plusieurs actions : je cherche ce qui est le plus important (un problème ? une solution ?).`,
        `De petits mots aident : <i>un jour, soudain, mais</i> annoncent souvent le problème ; <i>finalement, enfin</i> annoncent la résolution ou la fin.`,
      ],
      viz: [{ t: 'html', html: SCHEMA }],
    },
    procedure: [
      { title: 'Je connais les 5 étapes', text: `Une histoire est composée de 5 grandes étapes qui se déroulent toujours dans le même ordre : situation initiale, élément perturbateur, péripéties, résolution, situation finale.`, viz: [slide('n01', 1, 'Slide 1 : les 5 étapes du schéma narratif illustrées par l’histoire du ballon coincé dans un arbre.')] },
      { title: 'J’identifie les étapes', text: `Je lis chaque passage et je cherche à quelle étape il correspond. Je repère les indices dans le texte en me posant les questions : <i>Qui sont les personnages ? Quel est le problème ? Que font les personnages ? Comment le problème est-il résolu ? Comment se termine l’histoire ?</i>`, viz: [slide('n01', 2, 'Slide 2 : les questions à se poser pour chaque étape.')] },
      { title: 'Je remets l’histoire dans l’ordre', text: `Je commence par la situation initiale, puis je cherche le problème, les actions des personnages, la résolution et la fin. Les mots de liaison (<i>mais, finalement…</i>) m’aident.`, viz: [slide('n01', 3, 'Slide 3 : cinq passages A à E à remettre dans l’ordre.')] },
      { title: 'Je vérifie avec des images', text: `Je fais défiler l’histoire dans ma tête, comme une suite d’images : chaque passage doit suivre logiquement le précédent.`, viz: [slide('n01', 4, 'Slide 4 : cinq images de l’histoire à numéroter.')] },
    ],
  },
  // ───────────────────────── 2
  '1': {
    retiens: {
      points: [
        `Quand je rencontre un <b>mot que je ne connais pas</b>, je fais comme un archéologue : je cherche des <b>indices dans le texte</b> pour découvrir son sens.`,
        `Les indices se trouvent dans <b>les mots qui entourent</b> le mot inconnu, dans <b>les informations sur la situation</b>, et dans <b>les mots qui donnent des explications ou des exemples</b>.`,
        `Je fais une <b>hypothèse</b> : à quoi ce mot pourrait-il servir ? Quel sens est le plus logique ?`,
        `Je <b>vérifie dans le texte</b> : je remplace le mot par mon explication. Si la phrase garde son sens, mon hypothèse est bonne.`,
      ],
      idea: `Un mot inconnu n’arrête pas ma lecture : <b>indices → hypothèse → vérification</b>.`,
      traps: [
        `Un seul indice ne suffit pas toujours : je relis aussi la phrase d’avant et la phrase d’après.`,
        `Je vérifie toujours : si la phrase ne veut plus rien dire avec mon explication, je cherche une autre hypothèse.`,
      ],
      viz: [],
    },
    procedure: [
      { title: 'Je fais comme un archéologue', text: `Quand je rencontre un mot que je ne connais pas, je cherche des indices dans le texte pour découvrir son sens.`, viz: [slide('n02', 1, 'Slide 1 : l’archéologue cherche des indices pour découvrir le sens d’un mot.')] },
      { title: 'Je repère les indices', text: `Dans le texte, je cherche : les mots qui entourent le mot inconnu, les informations sur la situation, les mots qui donnent des explications ou des exemples.`, viz: [slide('n02', 2, 'Slide 2 : où chercher les indices.')] },
      { title: 'Je réfléchis et je fais une hypothèse', text: `Je me demande : à quoi ce mot pourrait-il servir ? Quel sens est le plus logique ?`, viz: [slide('n02', 3, 'Slide 3 : je fais une hypothèse.')] },
      { title: 'Je vérifie dans le texte', text: `Je remplace le mot par mon explication et je relis : la phrase doit garder son sens. <i>Les branches bougeaient dans tous les sens… Emma referma sa veste pour se protéger des rafales → des fortes bourrasques de vent.</i>`, viz: [slide('n02', 4, 'Slide 4 : vérification dans le texte avec le mot « rafales ».')] },
    ],
  },
  // ───────────────────────── 3
  '2': {
    retiens: {
      points: [
        `Pour ne pas répéter le nom d’un personnage, l’auteur le <b>remplace</b> par d’autres mots : ce sont des <b>reprises</b>.`,
        `Un personnage peut être désigné par son <b>nom</b> (<i>Yanis</i>), par un <b>groupe nominal</b> qui donne des informations sur lui (<i>le vieil homme, la jeune pilote</i>) ou par un <b>pronom</b> (<i>il, elle, lui, le, la…</i>).`,
        `Je fais comme un détective : je cherche les <b>indices</b> cachés dans le texte pour trouver de qui on parle (âge, métier, liens avec les autres, genre et nombre).`,
        `Je <b>vérifie</b> en remplaçant le mot par le personnage trouvé : l’histoire doit garder son sens.`,
      ],
      idea: `Nom → groupe nominal → pronom : <b>tous ces mots peuvent désigner la même personne</b>.`,
      traps: [
        `Le pronom ne désigne pas toujours le dernier nom lu : je vérifie le sens de la phrase.`,
        `Dans un dialogue, <i>je</i> et <i>tu</i> désignent celui qui parle et celui à qui l’on parle : je regarde « demanda », « répondit »…`,
      ],
      viz: [],
    },
    procedure: [
      { title: 'Je fais comme un détective', text: `Quand je lis un texte, je cherche les indices cachés dans le texte pour trouver de qui on parle.`, viz: [slide('n03', 1, 'Slide 1 : le détective cherche les indices pour trouver de qui on parle.')] },
      { title: 'Je repère les indices', text: `Dans le texte, je cherche : les mots qui désignent la personne, les mots qui donnent des informations sur elle (âge, métier, relations, actions…), les mots qui remplacent son nom (il, elle, lui, son, sa…).`, viz: [slide('n03', 2, 'Slide 2 : les indices à repérer.')] },
      { title: 'Je rassemble les indices', text: `<i>Dès qu’il fait beau, Yanis adore se promener avec son grand-père. Le vieil homme l’emmène souvent au parc, et il lui raconte des histoires étonnantes sur son enfance.</i><br>« Le vieil homme » me dit que c’est un homme âgé ; « il » le remplace ; « son » montre qu’il s’agit de la même personne.`, viz: [slide('n03', 3, 'Slide 3 : les indices rassemblés dans le texte de Yanis.')] },
      { title: 'Je trouve de qui on parle', text: `Tous les indices me montrent qu’on parle du grand-père de Yanis : le vieil homme. Je vérifie en remplaçant les mots par le personnage.`, viz: [slide('n03', 4, 'Slide 4 : on parle du grand-père de Yanis.')] },
    ],
  },
  // ───────────────────────── 4
  '3': {
    retiens: {
      points: [
        `Quand je lis, je fais comme un architecte : <b>je construis les liens entre les événements</b> pour comprendre l’histoire.`,
        `La <b>cause</b> explique <b>pourquoi</b> cela arrive. Mots indices : <i>parce que, car, grâce à, à cause de…</i>`,
        `La <b>conséquence</b> indique <b>ce qui arrive ensuite, à cause de cela</b>. Mots indices : <i>donc, alors, c’est pourquoi, à la suite de…</i>`,
        `La <b>chronologie</b> indique <b>l’ordre des événements</b>. Mots indices : <i>d’abord, ensuite, puis, finalement…</i>`,
      ],
      idea: `Le vent souffle violemment (<b>cause</b>) → les branches se cassent (<b>conséquence</b>) → les voitures roulent lentement (<b>ce qui se passe après</b>).`,
      traps: [
        `Un événement qui arrive juste après un autre n’en est pas toujours la conséquence : je vérifie le lien dans le texte.`,
        `Le lien n’est pas toujours écrit avec un mot de liaison : je me demande « pourquoi ? » et « qu’est-ce qui arrive à cause de cela ? ».`,
      ],
      viz: [{ t: 'html', html: `<ol class="schema chain" aria-label="Cause, conséquence, chronologie"><li class="e1"><b>La cause</b><span>Pourquoi cela arrive ? <i>parce que, car, grâce à…</i></span></li><li class="e4"><b>La conséquence</b><span>Qu’est-ce qui arrive à cause de cela ? <i>donc, alors, c’est pourquoi…</i></span></li><li class="e3"><b>La chronologie</b><span>Dans quel ordre ? <i>d’abord, ensuite, puis, finalement…</i></span></li></ol>` }],
    },
    procedure: [
      { title: 'Je fais comme un architecte', text: `Quand je lis un texte, je construis les liens entre les événements pour comprendre l’histoire.`, viz: [slide('n04', 1, 'Slide 1 : l’architecte construit les liens entre les événements.')] },
      { title: 'Je cherche les liens logiques', text: `Je me pose les questions : <i>Pourquoi ? Quelle est la cause ? Que s’est-il passé avant ? Que va-t-il se passer après ? Quelle est la conséquence ?</i>`, viz: [slide('n04', 2, 'Slide 2 : les questions à se poser.')] },
      { title: 'J’observe les indices', text: `Je repère les mots qui montrent un lien entre les événements : la cause (<i>parce que, car, grâce à, à cause de</i>), la conséquence (<i>donc, alors, c’est pourquoi, à la suite de</i>), la chronologie (<i>d’abord, ensuite, puis, finalement</i>).`, viz: [slide('n04', 3, 'Slide 3 : les mots indices de la cause, de la conséquence et de la chronologie.')] },
      { title: 'Je comprends l’enchaînement', text: `Le vent souffle violemment : c’est la cause. Les branches se cassent : c’est la conséquence. Les voitures roulent lentement : c’est ce qui se passe après.`, viz: [slide('n04', 4, 'Slide 4 : trois images qui s’enchaînent.')] },
    ],
  },
  // ───────────────────────── 5
  '4': {
    retiens: {
      points: [
        `Quand je lis, je fais comme un maçon : <b>j’assemble toutes les informations importantes</b> pour bien comprendre l’histoire.`,
        `Je repère <b>les personnages</b> (qui sont-ils ?), <b>le lieu et le moment</b> (où ? quand ?), <b>ce qu’ils font et ce qu’ils ressentent</b> (que se passe-t-il ?).`,
        `Je garde <b>les informations importantes</b> (que faut-il retenir ?) et je les rassemble, dans l’ordre.`,
        `Je lis <b>jusqu’au bout</b> : une information de la fin peut changer ce que je croyais comprendre.`,
      ],
      idea: `Emma a oublié son manteau + elle est sortie ce matin + il fait très froid → <b>elle risque d’avoir froid sur le chemin de l’école</b>.`,
      traps: [
        `Un résumé ne raconte pas tous les détails : il garde l’essentiel.`,
        `Si la fin contredit ce que je croyais, je reprends toutes les informations pour comprendre la vraie situation.`,
      ],
      viz: [],
    },
    procedure: [
      { title: 'Je fais comme un maçon', text: `Quand je lis un texte, j’assemble toutes les informations importantes pour bien comprendre l’histoire.`, viz: [slide('n05', 1, 'Slide 1 : le maçon assemble les informations comme des briques.')] },
      { title: 'Je repère les informations utiles', text: `Dans le texte, je repère : les personnages (qui sont-ils ?), le lieu et le moment (où et quand ?), ce qu’ils font, ce qu’ils ressentent (que se passe-t-il ?), les informations importantes (que faut-il retenir ?).`, viz: [slide('n05', 2, 'Slide 2 : les informations à repérer.')] },
      { title: 'Je rassemble les éléments', text: `<i>Emma a oublié son manteau. Elle est sortie ce matin. Il fait très froid et elle a peur d’avoir froid sur le chemin de l’école.</i><br>Personnage : Emma. Moment et lieu : ce matin, le chemin de l’école. Actions et ressentis : elle a oublié son manteau, elle a peur d’avoir froid.`, viz: [slide('n05', 3, 'Slide 3 : les éléments rassemblés dans le texte d’Emma.')] },
      { title: 'Je comprends l’histoire', text: `En assemblant toutes les informations, je comprends mieux ce qui se passe : Emma est sortie sans son manteau, il fait très froid, elle risque d’avoir froid sur le chemin de l’école.`, viz: [slide('n05', 4, 'Slide 4 : ce que l’on comprend en assemblant les informations.')] },
    ],
  },
  // ───────────────────────── 6
  '5': {
    retiens: {
      points: [
        `Quand je lis un texte, je fais comme un cinéaste : <b>je fais le film de l’histoire dans ma tête</b>.`,
        `Je vois <b>les personnages</b>, <b>les lieux</b>, <b>les actions</b>, <b>les objets et les décors</b>, et <b>les émotions</b>.`,
        `Les mots qui placent les éléments m’aident : <i>à gauche, à droite, au fond, au premier plan, derrière, près de…</i>`,
        `En faisant le film dans ma tête, je comprends mieux l’histoire et je peux choisir la bonne réponse.`,
      ],
      idea: `<i>Tom entre dans le jardin avec son chien. À gauche, un grand pommier…</i> → je vois Tom, son chien, le jardin, le pommier à gauche, la balançoire à droite.`,
      traps: [
        `Pour choisir une illustration, je compare <b>chaque détail</b> avec le texte : qui regarde quoi, où sont les objets, quelles couleurs.`,
        `Si un seul détail ne correspond pas, l’illustration ne convient pas : le texte a toujours raison.`,
      ],
      viz: [],
    },
    procedure: [
      { title: 'Je fais comme un cinéaste', text: `Quand je lis un texte, je fais le film de l’histoire dans ma tête. Je vois les personnages, les lieux, les actions et les émotions.`, viz: [slide('n06', 1, 'Slide 1 : le cinéaste fait le film de l’histoire dans sa tête.')] },
      { title: 'Je repère ce que je vois dans ma tête', text: `Je repère les personnages, les lieux, les actions, les objets et les décors.`, viz: [slide('n06', 2, 'Slide 2 : personnages, lieux, actions, objets et décors.')] },
      { title: 'Je lis et je me fais le film', text: `<i>Tom entre dans le jardin avec son chien. À gauche, un grand pommier est couvert de pommes rouges. À droite, une balançoire est suspendue à un arbre. Le chien court vers un ballon posé sous le pommier, pendant que Tom regarde un oiseau posé sur la clôture.</i>`, viz: [slide('n06', 3, 'Slide 3 : le texte de Tom et le film imaginé.')] },
      { title: 'Je comprends le texte', text: `En faisant le film dans ma tête, je comprends mieux l’histoire et je peux choisir la bonne réponse.`, viz: [slide('n06', 4, 'Slide 4 : le film de l’histoire de Tom.')] },
    ],
  },
  // ───────────────────────── 7
  '6': {
    retiens: {
      points: [
        `Pour comprendre une image, <b>j’observe, je cherche des indices et je me pose des questions</b>.`,
        `<b>J’observe</b> : je décris ce que je vois, sans imaginer l’histoire (les personnages, le lieu, les objets, les couleurs, les détails importants).`,
        `<b>J’interprète</b> : je cherche ce qui se passe, je fais des hypothèses et j’explique pourquoi les personnages font ou ressentent cela.`,
        `<b>Je donne mon avis</b> et j’explique : ce que je pense, et pourquoi (« parce que… »).`,
      ],
      idea: `J’observe : deux oiseaux au cinéma, l’oiseau vert renverse son pop-corn. J’interprète : <b>il est surpris</b>, car l’oiseau gris lui fait peur.`,
      traps: [
        `Décrire, ce n’est pas inventer : je ne dis pas ce que pensent les personnages ni ce qui va arriver.`,
        `Une hypothèse s’appuie sur un indice de l’image : un geste, un regard, un objet, une expression du visage.`,
      ],
      viz: [],
    },
    procedure: [
      { title: 'Je comprends des images', text: `Pour comprendre une image, j’observe, je cherche des indices et je me pose des questions.`, viz: [slide('n07', 1, 'Slide 1 : j’observe, je cherche des indices, je me pose des questions.')] },
      { title: 'J’observe l’image', text: `Je regarde attentivement et je décris ce que je vois, sans imaginer l’histoire. Je repère les personnages, le lieu, les objets, les couleurs et les détails importants.`, viz: [slide('n07', 2, 'Slide 2 : deux oiseaux dans une salle de cinéma.')] },
      { title: 'J’interprète et je comprends', text: `Je cherche ce qui se passe. Je fais des hypothèses et j’explique pourquoi les personnages font ou ressentent cela : que se passe-t-il ? que ressentent-ils ? pourquoi ? Ici, l’oiseau vert est surpris car l’oiseau gris lui fait peur.`, viz: [slide('n07', 3, 'Slide 3 : l’oiseau vert est surpris.')] },
      { title: 'Je donne mon avis et j’explique', text: `Je peux dire ce que je pense et expliquer pourquoi cette image me plaît, me fait rire, me fait peur ou me pose une question. Par exemple : « Cette image me fait rire parce que l’oiseau vert a très peur. »`, viz: [slide('n07', 4, 'Slide 4 : exemples d’avis expliqués.')] },
    ],
  },
  // ───────────────────────── 8
  '7': {
    retiens: {
      points: [
        `Pour améliorer mes phrases, j’utilise le <b>DRAS</b> : <b>D</b>éplacer, <b>R</b>emplacer, <b>A</b>jouter, <b>S</b>upprimer.`,
        `<b>Déplacer</b> : je change la place d’un mot ou d’un groupe de mots ; je garde le sens et j’ajuste la ponctuation.`,
        `<b>Remplacer</b> : je choisis un mot ou une expression plus précis. <b>Ajouter</b> : j’ajoute une information utile pour le lecteur.`,
        `<b>Supprimer</b> : j’enlève ce qui est inutile ou répété ; je garde les informations nécessaires.`,
      ],
      idea: `« Le garçon voit un <b>grand</b> château. » → « Le garçon voit un <b>immense</b> château. » : j’ai <b>remplacé</b> un mot par un mot plus précis.`,
      traps: [
        `Quand je remplace un groupe répété par un pronom, il doit avoir <b>le même genre et le même nombre</b> : <i>les explorateurs → ils</i>, <i>la famille → elle</i>.`,
        `Le DRAS améliore le texte <b>sans changer son sens</b>.`,
      ],
      viz: [],
    },
    procedure: [
      { title: 'D — Déplacer', text: `Je change la place d’un mot ou d’un groupe de mots. <i>Le matin, le garçon entre dans le château.</i> → <i>Le garçon entre dans le château le matin.</i> Je garde le sens et j’ajuste la ponctuation.`, viz: [slide('n08', 1, 'Slide D : déplacer.')] },
      { title: 'R — Remplacer', text: `Je choisis un mot ou une expression plus précis. <i>Le garçon voit un grand château.</i> → <i>Le garçon voit un immense château.</i>`, viz: [slide('n08', 2, 'Slide R : remplacer.')] },
      { title: 'A — Ajouter', text: `J’ajoute une information utile pour le lecteur. <i>Le garçon entre dans le château.</i> → <i>Le garçon entre dans le vieux château de pierre.</i> Je précise le lieu, le personnage ou l’action.`, viz: [slide('n08', 3, 'Slide A : ajouter.')] },
      { title: 'S — Supprimer', text: `J’enlève ce qui est inutile ou répété. <i>Puis ensuite, le garçon entre dans le château.</i> → <i>Ensuite, le garçon entre dans le château.</i> Ces quatre actions m’aident à écrire un texte plus précis, plus intéressant et plus agréable à lire.`, viz: [slide('n08', 4, 'Slide S : supprimer.')] },
    ],
  },
};

export const NOTIONS = PROG.map(([id, title, short]) => ({ id, n: Number(id), title, short, ready: !!CONTENT[id], ...CONTENT[id] }));
/** Anciens codes (01 à 08, jusqu'en décembre 2026) → codes actuels (0 à 7). Les deux séries ne se recouvrent pas :
 *  un lien de séance ou une adresse d'avant le changement ouvre toujours le bon chapitre. */
export const ANCIENS = Object.fromEntries(PROG.map(([id]) => [String(Number(id) + 1).padStart(2, '0'), id]));
export const codeDe = (c) => ANCIENS[c] ?? c;
export const READY = NOTIONS.filter((n) => n.ready);
export const byId = Object.fromEntries(NOTIONS.map((n) => [n.id, n]));
