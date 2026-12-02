// Notion 7 — Je comprends des images : j'observe, j'interprète, je donne mon avis.
// Images : illustrations du cahier (exercices 51 à 59) et images des slides de la classe.
// Niveau 1 : j'observe (personnages, lieu, objets, couleurs, détails).  Niveau 2 : j'interprète (que se passe-t-il ? que ressentent-ils ? pourquoi ?).
// Niveau 3 : je distingue ce que je vois de ce que j'imagine (décrire sans inventer).
import { IMAGES } from '../content/images.js';
import { createRng, esc, imgSrc } from '../lib.js';
import { mix } from './common.js';

const credit = (im) => `${esc(im.titre)} · ${im.id.startsWith('slide') ? 'Image de la slide de méthode' : `Cahier de compréhension de la classe, illustration de l’exercice ${im.id.slice(1, 3)}`}`;
export const figure = (im) => `<figure class="texte image"><img src="${imgSrc(im.id)}" alt="${esc(im.titre)}"></figure>`;
const STEP = {
  1: ['J’observe l’image attentivement.', 'Je repère les personnages, le lieu, les objets, les couleurs et les détails importants.'],
  2: ['J’observe l’image et je repère les détails.', 'Je cherche ce qui se passe : je fais une hypothèse et je l’appuie sur des indices.'],
  3: ['J’observe l’image et je décris ce que je vois, sans imaginer l’histoire.', 'J’écarte les phrases qui inventent : des pensées, des raisons ou une suite que l’image ne montre pas.'],
};
const HINT = { 1: 'Regarde bien chaque partie de l’image : au premier plan, au fond, à gauche, à droite.', 2: 'Cherche un indice sur l’image : un geste, un regard, un objet, une expression du visage.', 3: 'Une description dit ce que l’on voit. Elle ne dit pas ce que les personnages pensent ni ce qui va arriver.' };

function question(im, [level, q, ok, bad, indice], i, rng) {
  return {
    notion: '07', level, kind: 'choice', key: `07|${im.id}|${i}`, tkey: im.id, words: 0, anyLen: true, image: true,
    instr: 'Observe l’image, puis réponds.', texte: figure(im), src: credit(im), viz: [],
    q: esc(q), qPlain: `${im.titre} : ${q}`,
    ...mix(rng, ok, bad), stack: true, choiceMsgs: null, answerHtml: esc(ok), hint: HINT[level],
    solution: [...STEP[level], `Indice : ${esc(indice)}`, `Je réponds : <b>${esc(ok)}</b>`],
  };
}

export function all() {
  const rng = createRng(70), out = [];
  for (const im of IMAGES) im.q.forEach((x, i) => out.push(question(im, x, i, rng)));
  return out;
}

/** Exemple guidé : la slide (les deux oiseaux au cinéma). */
export function model() {
  const im = IMAGES.find((x) => x.id === 'slide-cinema2');
  return { ...question(im, im.q[0], 0, createRng(7)), solution: [
    'J’observe l’image : deux oiseaux sont assis dans des fauteuils rouges de cinéma ; l’oiseau vert tient un pot de pop-corn.',
    'Je repère les détails importants : les yeux grands ouverts de l’oiseau vert, les petits traits au-dessus de sa tête, le pop-corn qui tombe.',
    'J’interprète : l’oiseau vert est <b>surpris</b>, car l’oiseau gris lui fait peur.',
    'Je donne mon avis et j’explique : « Cette image me fait rire parce que l’oiseau vert a très peur. »',
  ] };
}
