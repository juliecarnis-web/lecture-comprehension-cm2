// QCM de la leçon (mode Réviser) : ce qu'il faut savoir sur la stratégie, pas son application à un texte.
// Chaque question : [énoncé, bonne réponse, [3 mauvaises réponses], explication « À retenir »].
// Pour ajouter une question : ajouter une ligne dans la notion concernée (réponses toutes différentes).
// Questions rédigées à partir des slides de méthode : toutes À VALIDER par l'enseignante.
import { shuffle } from '../lib.js';

export const QCM = {
  '01': [
    ['Combien d’étapes compte le schéma narratif ?', '5', ['3', '4', '6'], 'Situation initiale, élément perturbateur, péripéties, résolution, situation finale : <b>5 étapes</b>, toujours dans le même ordre.'],
    ['La situation initiale présente…', 'les personnages, le lieu et le début de l’histoire', ['le problème qui vient tout changer', 'la façon dont le problème est résolu', 'la fin de l’histoire'], 'Situation initiale : <b>qui ? où ? que font-ils ?</b>'],
    ['L’élément perturbateur, c’est…', 'un problème qui vient troubler la situation', ['la présentation des personnages', 'les actions pour trouver une solution', 'la fin de l’histoire'], 'Élément perturbateur : <b>quel est le problème ?</b>'],
    ['Pendant les péripéties, les personnages…', 'cherchent une solution : plusieurs actions se passent', ['sont présentés pour la première fois', 'retrouvent le calme', 'découvrent le problème'], 'Péripéties : <b>que font les personnages ? quelles solutions essaient-ils ?</b>'],
    ['Dans la résolution…', 'le problème est résolu', ['le problème apparaît', 'on présente les personnages', 'on décrit le lieu de l’histoire'], 'Résolution : <b>comment le problème est-il résolu ?</b>'],
    ['La situation finale montre…', 'comment se termine l’histoire', ['le problème qui commence', 'les premières recherches des personnages', 'le lieu où tout commence'], 'Situation finale : l’histoire se termine, la situation est <b>revenue au calme</b>.'],
    ['Quel est le bon ordre ?', 'situation initiale → élément perturbateur → péripéties → résolution → situation finale', ['élément perturbateur → situation initiale → péripéties → résolution → situation finale', 'situation initiale → péripéties → élément perturbateur → résolution → situation finale', 'situation initiale → élément perturbateur → résolution → péripéties → situation finale'], 'Les 5 étapes se déroulent <b>toujours dans le même ordre</b>.'],
    ['Pour trouver la situation initiale, je me demande…', 'Qui sont les personnages ? Où se passe l’histoire ?', ['Quel est le problème ?', 'Comment le problème est-il résolu ?', 'Comment se termine l’histoire ?'], 'Situation initiale : <b>qui ? où ? que font-ils ?</b>'],
    ['Quel petit mot annonce souvent l’élément perturbateur ?', 'Soudain', ['Il était une fois', 'Finalement', 'Depuis ce jour'], '<b>Un jour, soudain, mais…</b> annoncent souvent un changement, donc le problème.'],
    ['Pour remettre une histoire dans l’ordre, je commence par chercher…', 'la situation initiale', ['la situation finale', 'le passage le plus long', 'le passage le plus court'], 'Je commence par le début : <b>qui sont les personnages, où sont-ils ?</b>'],
  ],
  '02': [
    ['Quand je rencontre un mot inconnu, je fais comme un archéologue : je…', 'cherche des indices dans le texte', ['saute le mot et je continue', 'invente un sens au hasard', 'arrête de lire'], 'L’archéologue <b>cherche des indices</b> dans le texte pour découvrir le sens du mot.'],
    ['Où se trouvent les indices ?', 'dans les mots qui entourent le mot inconnu', ['seulement dans le titre', 'dans le nombre de lettres du mot', 'dans la première lettre du mot'], 'Les indices sont <b>autour du mot</b> : dans la phrase, avant et après.'],
    ['Quelles informations peuvent m’aider ?', 'la situation, les explications et les exemples du texte', ['la longueur du mot', 'la couleur de la page', 'le nombre de pages du livre'], 'Je cherche <b>la situation</b>, <b>les explications</b> et <b>les exemples</b>.'],
    ['Après avoir repéré les indices, je…', 'fais une hypothèse sur le sens du mot', ['recopie le mot trois fois', 'compte ses syllabes', 'passe au texte suivant'], 'Étape 3 : <b>je fais une hypothèse</b>.'],
    ['Pour faire une hypothèse, je me demande…', 'Quel sens est le plus logique ?', ['Combien de syllabes a ce mot ?', 'Qui a écrit ce texte ?', 'Ce mot est-il long ?'], '<b>À quoi ce mot pourrait-il servir ? Quel sens est le plus logique ?</b>'],
    ['Pour vérifier mon hypothèse, je…', 'remplace le mot par mon explication et je relis la phrase', ['cherche un mot qui rime', 'relis seulement le titre', 'choisis le sens le plus long'], 'Je vérifie dans le texte : <b>la phrase doit garder son sens</b>.'],
    ['« Les branches bougeaient dans tous les sens. Emma referma sa veste pour se protéger des rafales. » Une rafale, c’est…', 'une forte bourrasque de vent', ['une averse de pluie', 'une branche cassée', 'une veste chaude'], 'Les branches bougent, Emma se protège : <b>il y a du vent</b>.'],
    ['« Le château était protégé par de profondes douves. Ces larges fossés remplis d’eau… » Les mots « ces larges fossés »…', 'expliquent le mot « douves »', ['désignent le château', 'désignent les ennemis', 'n’ont aucun lien avec les douves'], 'Une explication qui suit le mot est un <b>indice précieux</b>.'],
    ['Si la phrase ne veut plus rien dire avec mon explication, je…', 'cherche d’autres indices et je fais une nouvelle hypothèse', ['garde quand même ma réponse', 'arrête de lire', 'change le mot du texte'], 'Une hypothèse <b>se vérifie</b> ; si elle ne marche pas, j’en cherche une autre.'],
    ['La stratégie de l’archéologue sert à…', 'comprendre un mot inconnu grâce au texte', ['trouver de qui on parle', 'remettre une histoire dans l’ordre', 'imaginer le film de l’histoire'], 'Archéologue = <b>le sens des mots</b>.'],
  ],
  '03': [
    ['Quand je lis comme un détective, je cherche…', 'de qui on parle', ['le sens d’un mot inconnu', 'l’ordre des événements', 'la fin de l’histoire'], 'Le détective cherche les indices pour <b>trouver de qui on parle</b>.'],
    ['Pour ne pas répéter le nom d’un personnage, l’auteur le remplace par…', 'un pronom ou un autre groupe nominal', ['un verbe', 'un signe de ponctuation', 'un adverbe de temps'], 'Ce sont des <b>reprises</b> : <i>Yanis → il → le garçon</i>.'],
    ['« Yanis se promène avec son grand-père. Le vieil homme l’emmène au parc. » « Le vieil homme » désigne…', 'le grand-père', ['Yanis', 'un passant du parc', 'le père de Yanis'], '« vieil homme » = un homme âgé : c’est <b>le grand-père</b>.'],
    ['« … et il lui raconte des histoires. » « lui » désigne…', 'Yanis', ['le grand-père', 'le parc', 'les histoires'], 'Le grand-père raconte des histoires <b>à Yanis</b>.'],
    ['Quels indices m’aident à trouver de qui on parle ?', 'l’âge, le métier, les liens avec les autres', ['la longueur de la phrase', 'la couleur des mots', 'le numéro de la page'], 'Les mots qui donnent des <b>informations sur la personne</b>.'],
    ['Lequel de ces mots est un pronom qui peut remplacer un nom ?', 'elle', ['jardin', 'rapide', 'chantait'], '<b>il, elle, lui, le, la, les…</b> sont des pronoms.'],
    ['« La commissaire arriva. L’enquêtrice observa la salle. » « L’enquêtrice » désigne…', 'la commissaire', ['une autre policière', 'un témoin', 'la voleuse'], 'Une commissaire mène l’enquête : c’est <b>la même personne</b>.'],
    ['Pour vérifier ma réponse, je…', 'remplace le mot par le personnage trouvé et je relis', ['relis seulement la première phrase', 'choisis le personnage le plus important', 'prends le dernier nom lu'], 'L’histoire doit <b>garder son sens</b>.'],
    ['Pourquoi ne faut-il pas choisir automatiquement le dernier nom lu ?', 'Parce que le pronom peut désigner un autre personnage', ['Parce que le dernier nom est toujours faux', 'Parce que les pronoms ne désignent personne', 'Parce qu’il faut toujours choisir le premier nom'], 'Je vérifie <b>le sens de la phrase</b>, pas seulement la place du nom.'],
    ['« Zoé et Hugo jouent. Elle marque un but. » Comment sait-on que « Elle » désigne Zoé ?', '« Elle » est féminin singulier, comme Zoé', ['Zoé est nommée en premier', 'Hugo ne sait pas jouer', 'Zoé est la plus grande'], 'Le <b>genre et le nombre</b> du pronom sont des indices.'],
  ],
  '04': [
    ['Quand je lis comme un architecte, je…', 'construis les liens entre les événements', ['cherche le sens d’un mot inconnu', 'cherche de qui on parle', 'imagine le film de l’histoire'], 'L’architecte <b>construit les liens entre les événements</b>.'],
    ['La cause, c’est…', 'ce qui explique pourquoi cela arrive', ['ce qui arrive ensuite', 'l’ordre des événements', 'la fin de l’histoire'], 'La cause répond à la question <b>pourquoi ?</b>'],
    ['La conséquence, c’est…', 'ce qui arrive à cause de cela', ['ce qui explique pourquoi cela arrive', 'le début de l’histoire', 'le nom du personnage'], 'La conséquence répond à : <b>qu’est-ce qui arrive à cause de cela ?</b>'],
    ['Quel mot annonce une cause ?', 'parce que', ['donc', 'ensuite', 'finalement'], 'Cause : <b>parce que, car, grâce à, à cause de</b>.'],
    ['Quel mot annonce une conséquence ?', 'donc', ['parce que', 'car', 'd’abord'], 'Conséquence : <b>donc, alors, c’est pourquoi, à la suite de</b>.'],
    ['Quels mots indiquent la chronologie ?', 'd’abord, ensuite, puis, finalement', ['parce que, car, grâce à', 'donc, alors, c’est pourquoi', 'il, elle, lui, son'], 'La chronologie donne <b>l’ordre des événements</b>.'],
    ['« Le vent souffle violemment. Les branches se cassent. » Le vent qui souffle, c’est…', 'la cause', ['la conséquence', 'la chronologie', 'la situation finale'], 'Le vent souffle <b>donc</b> les branches se cassent : le vent est la <b>cause</b>.'],
    ['Pour trouver une cause, je me demande…', 'Pourquoi ? Quelle est la cause ?', ['Qu’est-ce qui arrive à cause de cela ?', 'Qui parle ?', 'Où se passe l’histoire ?'], 'Cause : <b>pourquoi ?</b>'],
    ['Pour trouver une conséquence, je me demande…', 'Qu’est-ce qui arrive à cause de cela ?', ['Pourquoi cela arrive-t-il ?', 'Que s’est-il passé avant ?', 'Quel est le titre ?'], 'Conséquence : <b>qu’est-ce qui arrive à cause de cela ?</b>'],
    ['Un événement qui arrive juste après un autre en est-il toujours la conséquence ?', 'Non : il faut vérifier le lien dans le texte', ['Oui, toujours', 'Oui, si la phrase est courte', 'Non, jamais'], 'Ce qui vient <b>après</b> n’est pas forcément une <b>conséquence</b> : je vérifie.'],
  ],
  '05': [
    ['Quand je lis comme un maçon, je…', 'assemble les informations importantes pour comprendre l’histoire', ['cherche de qui on parle', 'remets des passages dans l’ordre', 'cherche le sens d’un mot inconnu'], 'Le maçon <b>assemble les informations</b> comme des briques.'],
    ['Quelles informations je repère ?', 'les personnages, le lieu et le moment, ce qu’ils font et ressentent', ['seulement les mots difficiles', 'seulement le titre', 'la longueur des phrases'], '<b>Qui ? Où ? Quand ? Que se passe-t-il ?</b>'],
    ['Pour trouver les personnages, je me demande…', 'Qui sont-ils ?', ['Où et quand ?', 'Que se passe-t-il ?', 'Pourquoi ?'], 'Les personnages : <b>qui sont-ils ?</b>'],
    ['Pour trouver le lieu et le moment, je me demande…', 'Où et quand ?', ['Qui sont-ils ?', 'Que ressentent-ils ?', 'Quelle est la cause ?'], 'Le lieu et le moment : <b>où et quand ?</b>'],
    ['Les informations importantes, c’est…', 'ce qu’il faut retenir pour comprendre', ['tous les détails du texte', 'les mots que je ne connais pas', 'seulement les dialogues'], 'Je garde <b>ce qu’il faut retenir</b>.'],
    ['« Emma a oublié son manteau. Elle est sortie ce matin. Il fait très froid. » Que comprend-on en assemblant ces informations ?', 'Emma risque d’avoir froid', ['Emma a trop chaud', 'Emma est restée à la maison', 'Emma a perdu son cartable'], 'En assemblant les informations, je comprends : <b>elle risque d’avoir froid</b>.'],
    ['Un bon résumé…', 'garde les informations importantes dans le bon ordre', ['raconte tous les détails', 'change la fin de l’histoire', 'ne parle que du début'], 'Un résumé garde <b>l’essentiel, dans l’ordre</b>.'],
    ['Pourquoi faut-il lire le texte jusqu’au bout avant de résumer ?', 'Parce que la fin peut changer ce que l’on a compris', ['Parce que le titre est à la fin', 'Parce que le début n’est jamais important', 'Parce que les mots sont plus faciles à la fin'], 'La fin peut <b>tout changer</b> : je lis jusqu’au bout.'],
    ['Si une information de la fin contredit ce que je croyais au début, je…', 'reprends toutes les informations pour comprendre la vraie situation', ['garde ma première idée', 'ne tiens pas compte de la fin', 'invente une autre fin'], 'Je <b>rassemble à nouveau</b> les informations.'],
    ['La stratégie du maçon sert à…', 'rassembler les informations pour comprendre et résumer', ['trouver le sens d’un mot', 'trouver de qui on parle', 'imaginer le film de l’histoire'], 'Maçon = <b>assembler les informations</b>.'],
  ],
  '06': [
    ['Quand je fais comme un cinéaste, je…', 'fais le film de l’histoire dans ma tête', ['cherche le sens d’un mot inconnu', 'compte les phrases du texte', 'recopie le texte'], 'Le cinéaste <b>fait le film de l’histoire dans sa tête</b>.'],
    ['Dans mon film, je vois…', 'les personnages, les lieux, les actions et les émotions', ['seulement le titre du texte', 'le nombre de mots du texte', 'seulement la première phrase'], 'Je vois <b>les personnages, les lieux, les actions et les émotions</b>.'],
    ['Pour faire le film, je repère d’abord…', 'les personnages, les lieux, les actions, les objets et les décors', ['les mots les plus longs', 'les signes de ponctuation', 'les verbes à l’infinitif'], 'Étape 2 : <b>je repère ce que je vois dans ma tête</b>.'],
    ['« À gauche, un grand pommier est couvert de pommes rouges. » Cette phrase m’aide à imaginer…', 'un lieu et un décor', ['une émotion', 'le nom du personnage', 'la fin de l’histoire'], 'Le pommier, sa place, ses pommes rouges : <b>des détails du décor</b>.'],
    ['« Le chien court vers un ballon. » Cette phrase décrit…', 'une action', ['un lieu', 'une émotion', 'un objet seul'], '« Court » : le chien <b>fait quelque chose</b>, c’est une action.'],
    ['Pour savoir si une illustration correspond au texte, je…', 'compare ses détails avec ceux du texte', ['choisis la plus colorée', 'choisis celle qui a le plus de personnages', 'regarde seulement le titre'], 'Je compare <b>les détails</b> : qui fait quoi, où sont les objets, quelles couleurs.'],
    ['Les mots « à gauche », « à droite », « au fond », « au premier plan » m’indiquent…', 'où se trouvent les éléments', ['ce que ressentent les personnages', 'à quel moment se passe l’histoire', 'qui raconte l’histoire'], 'Ces mots servent à <b>placer les éléments</b> dans mon film.'],
    ['Pourquoi fait-on le film de l’histoire dans sa tête ?', 'pour mieux comprendre et choisir la bonne réponse', ['pour lire plus vite sans comprendre', 'pour éviter de lire la fin', 'pour inventer une autre histoire'], 'En faisant le film, <b>je comprends mieux l’histoire</b>.'],
    ['Si un détail de l’image ne correspond pas au texte, je…', 'relis le passage du texte qui en parle', ['garde l’image quand même', 'change le texte', 'choisis une autre image au hasard'], 'Le texte a toujours raison : <b>je relis le passage</b> qui en parle.'],
    ['Le point de vue, c’est…', 'la manière dont l’auteur choisit de raconter l’histoire', ['l’endroit où se passe l’histoire', 'le titre du livre', 'le dessin de la couverture'], 'Point de vue : <b>qui voit, qui parle, ce qu’il sait</b>.'],
  ],
  '07': [
    ['Pour comprendre une image, je…', 'j’observe, je cherche des indices et je me pose des questions', ['regarde seulement les couleurs', 'invente tout de suite une histoire', 'lis seulement le titre'], 'J’<b>observe</b>, je <b>cherche des indices</b>, je <b>me pose des questions</b>.'],
    ['Quand j’observe l’image, je…', 'décris ce que je vois, sans imaginer l’histoire', ['raconte ce qui va se passer', 'dis ce que pensent les personnages', 'donne tout de suite mon avis'], 'Étape 2 : <b>je décris ce que je vois</b>, sans inventer.'],
    ['Que dois-je repérer en observant ?', 'les personnages, le lieu, les objets, les couleurs et les détails importants', ['seulement le personnage le plus grand', 'le nom de l’illustrateur', 'le nombre de pages du livre'], 'Je repère <b>les personnages, le lieu, les objets, les couleurs, les détails</b>.'],
    ['Quelle phrase décrit une image sans rien inventer ?', 'Deux oiseaux sont assis dans des fauteuils rouges.', ['Les deux oiseaux sont de vieux amis.', 'L’oiseau gris va bientôt s’endormir.', 'Les oiseaux ont payé leur place très cher.'], 'Une description dit <b>ce que l’on voit</b>, pas ce que l’on imagine.'],
    ['Quand j’interprète l’image, je me demande…', 'Que se passe-t-il ? Que ressentent-ils ? Pourquoi ?', ['Combien de couleurs y a-t-il ?', 'Qui a dessiné l’image ?', 'Quelle est la taille de l’image ?'], 'Étape 3 : <b>je cherche ce qui se passe</b> et j’explique pourquoi.'],
    ['Une hypothèse sur une image doit…', 's’appuyer sur des indices de l’image', ['être la plus drôle possible', 'ne pas tenir compte de l’image', 'être toujours la même'], 'J’explique mon hypothèse grâce aux <b>indices</b> : gestes, regards, objets.'],
    ['L’oiseau vert a les yeux grands ouverts et renverse son pop-corn. Je peux en déduire qu’il…', 'est surpris', ['s’endort', 'est très calme', 'a faim'], 'Les yeux grands ouverts et le geste brusque sont des <b>indices de surprise</b>.'],
    ['Pour donner mon avis sur une image, je…', 'dis ce que je pense et j’explique pourquoi', ['dis seulement « j’aime »', 'recopie la description', 'répète l’avis de mon voisin'], 'Étape 4 : <b>je donne mon avis et je l’explique</b> (« parce que… »).'],
    ['Quelle phrase est un avis expliqué ?', 'Cette image me fait rire parce que l’oiseau vert a très peur.', ['Il y a deux oiseaux.', 'Les fauteuils sont rouges.', 'L’oiseau vert tient du pop-corn.'], 'Un avis expliqué : <b>ce que je pense + parce que…</b>'],
    ['Dans quel ordre comprend-on une image ?', 'j’observe → j’interprète → je donne mon avis', ['je donne mon avis → j’observe → j’interprète', 'j’interprète → je donne mon avis → j’observe', 'j’observe → je donne mon avis → j’interprète'], 'D’abord <b>observer</b>, puis <b>interpréter</b>, enfin <b>donner son avis</b>.'],
  ],
  '08': [
    ['Que signifient les lettres DRAS ?', 'Déplacer, Remplacer, Ajouter, Supprimer', ['Dessiner, Relire, Apprendre, Souligner', 'Décrire, Raconter, Analyser, Signer', 'Dire, Répéter, Arrêter, Sauter'], '<b>D</b>éplacer, <b>R</b>emplacer, <b>A</b>jouter, <b>S</b>upprimer.'],
    ['Déplacer, c’est…', 'changer la place d’un mot ou d’un groupe de mots', ['enlever un mot inutile', 'ajouter une information', 'choisir un mot plus précis'], 'Je déplace et <b>j’ajuste la ponctuation</b> ; le sens est gardé.'],
    ['Remplacer, c’est…', 'choisir un mot ou une expression plus précis', ['changer la place d’un mot', 'enlever ce qui est répété', 'ajouter un détail'], 'Je choisis <b>le mot qui correspond à mon idée</b>.'],
    ['Ajouter, c’est…', 'ajouter une information utile pour le lecteur', ['enlever un mot répété', 'déplacer un groupe de mots', 'recopier la phrase deux fois'], 'Je précise <b>le lieu, le personnage ou l’action</b>.'],
    ['Supprimer, c’est…', 'enlever ce qui est inutile ou répété', ['ajouter un adjectif', 'changer la place d’un mot', 'choisir un synonyme'], 'Je garde <b>les informations nécessaires</b>.'],
    ['« Le garçon voit un grand château. » → « Le garçon voit un immense château. » Quelle action ?', 'Remplacer', ['Déplacer', 'Ajouter', 'Supprimer'], '« grand » est remplacé par « immense », <b>plus précis</b>.'],
    ['« Puis ensuite, le garçon entre. » → « Ensuite, le garçon entre. » Quelle action ?', 'Supprimer', ['Déplacer', 'Remplacer', 'Ajouter'], '« Puis » et « ensuite » disent la même chose : <b>je supprime</b> la répétition.'],
    ['« Le garçon entre dans le château. » → « Le garçon entre dans le vieux château de pierre. » Quelle action ?', 'Ajouter', ['Déplacer', 'Remplacer', 'Supprimer'], '« vieux » et « de pierre » sont <b>des informations ajoutées</b>.'],
    ['Quand je révise mon texte avec le DRAS, le sens…', 'doit rester le même', ['doit changer complètement', 'n’a aucune importance', 'doit devenir le contraire'], 'Le DRAS améliore le texte <b>sans changer son sens</b>.'],
    ['« Les explorateurs avancent. Les explorateurs observent. » Pour éviter la répétition, j’écris…', '« Les explorateurs avancent. Ils observent. »', ['« Les explorateurs avancent. Il observe. »', '« Les explorateurs avancent. Elles observent. »', '« Les explorateurs avancent. Eux observent. »'], 'Je remplace le groupe répété par un <b>pronom du même genre et du même nombre</b> : « Ils ».'],
  ],
};

export const conceptTotal = (ids) => ids.reduce((a, id) => a + (QCM[id]?.length || 0), 0);

/** Une question de concepts sous forme d'« exercice » (même forme que les générateurs : kind 'choice'). */
export function buildConcept(id, idx, rng = Math.random) {
  const [q, ok, bad, why] = QCM[id][idx];
  const opts = shuffle(rng, [ok, ...bad]);
  return {
    notion: id, level: 0, concept: true, kind: 'choice', key: `qcm|${id}|${idx}`,
    instr: 'Choisis la bonne réponse.', q, why, stack: true,
    choices: opts, correct: [opts.indexOf(ok)], choiceMsgs: opts.map(() => null),
    answerHtml: ok, solution: [why], solTitle: 'À retenir', viz: [],
    hint: 'Relis la leçon : « Je retiens ».',
  };
}

/** Série de questions : notions mélangées (ou l'une après l'autre), sans répétition, au plus `count`. */
export function buildConceptSet({ ids, count, spread = 'mix', rng = Math.random }) {
  const pools = ids.filter((id) => QCM[id]).map((id) => shuffle(rng, QCM[id].map((_, i) => i)).map((i) => [id, i]));
  const out = [];
  if (spread === 'block') {
    for (const p of pools) for (const [id, i] of p) { if (out.length < count) out.push(buildConcept(id, i, rng)); }
    return out;
  }
  while (out.length < count && pools.some((p) => p.length)) {
    for (const p of shuffle(rng, pools)) {
      if (out.length >= count) break;
      const next = p.pop();
      if (next) out.push(buildConcept(next[0], next[1], rng));
    }
  }
  return out;
}
