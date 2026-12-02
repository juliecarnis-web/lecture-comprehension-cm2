// Notion 4 — La stratégie de l'architecte : construire les liens entre les événements (cause, conséquence, chronologie).
// Niveau 1 : pourquoi ? (la cause)  Niveau 2 : quelle est la conséquence ? que se passe-t-il juste après ?
// Niveau 3 : la frise — remettre les 5 événements dans l'ordre.
import { ARCHI } from '../content/textes.js';
import { createRng, countWords, esc, shuffle } from '../lib.js';
import { textHtml, credit, mix } from './common.js';
import { corpusFor } from './corpus.js';

const L5 = ['A', 'B', 'C', 'D', 'E'];
const base = (t, level, kind) => ({ notion: '04', level, tkey: t.id, src: credit(t), viz: [], kind, words: countWords(t.phrases), texte: textHtml(t) });
const proof = (t, s) => s.map((i) => `phrase ${i + 1}`).join(' et ');

function lien(t, l, i, rng) {
  const cause = l.type === 'cause';
  return {
    ...base(t, cause ? 1 : 2, 'choice'), key: `04|lien|${t.id}|${i}`,
    instr: 'Lis le texte. Cherche le lien entre les événements.',
    q: esc(l.q), qPlain: `${t.titre} : ${l.q}`,
    ...mix(rng, l.ok, l.bad), stack: true, choiceMsgs: null,
    answerHtml: esc(l.ok),
    hint: cause ? 'Cherche ce qui explique pourquoi cela arrive (parce que, car, grâce à, pour…).' : 'Cherche ce qui arrive à cause de cela (donc, alors, c’est pourquoi…).',
    solution: [
      `Je lis la question : je cherche ${cause ? 'la <b>cause</b> (pourquoi ?)' : 'la <b>conséquence</b> (qu’est-ce qui arrive à cause de cela ?)'}.`,
      `Je repère les indices dans le texte : ${proof(t, l.s)}${l.conn ? `, avec le mot de liaison « ${esc(l.conn)} »` : ''}.`,
      `Je relie les événements : <b>${esc(l.ok)}</b>`,
      `Je vérifie : un événement qui arrive juste après n’est pas toujours une conséquence ; ici, le texte montre bien le lien.`,
    ],
  };
}

function apres(t, i, rng) {
  const good = t.ev[i + 1], bad = t.ev.filter((_, j) => j !== i + 1 && j !== i);
  return {
    ...base(t, 2, 'choice'), key: `04|apres|${t.id}|${i}`,
    instr: 'Lis le texte. Retrouve l’ordre des événements.',
    q: `Que se passe-t-il juste après cet événement : « ${esc(t.ev[i])} » ?`, qPlain: `${t.titre} : que se passe-t-il juste après « ${t.ev[i]} » ?`,
    ...mix(rng, good, bad), stack: true, choiceMsgs: null,
    answerHtml: esc(good),
    hint: 'Cherche les mots qui indiquent l’ordre : d’abord, ensuite, puis, quelques minutes plus tard, finalement…',
    solution: [
      `Je repère l’événement dans le texte : « ${esc(t.ev[i])} ».`,
      'Je cherche ce qui vient juste après, en suivant les mots de la chronologie.',
      `L’événement suivant est : <b>${esc(good)}</b>`,
      `Je vérifie avec la frise : ${t.ev.map((e, j) => `${j + 1}. ${esc(e)}`).join(' → ')}`,
    ],
  };
}

function frise(t, rng) {
  // les 5 événements, mélangés et notés A à E
  const order = shuffle(rng, [0, 1, 2, 3, 4]);
  const lab = Object.fromEntries(order.map((k, j) => [k, L5[j]]));
  const list = `<ol class="events">${order.map((k, j) => `<li><b class="pl" aria-hidden="true">${L5[j]}</b><span class="sr-only">${L5[j]} : </span>${esc(t.ev[k])}</li>`).join('')}</ol>`;
  return {
    ...base(t, 3, 'order'), key: `04|frise|${t.id}`, noun: 'événements',
    instr: 'Lis le texte. Construis la frise : remets les 5 événements dans l’ordre.',
    q: `${list}<span class="qsub">Clique sur les lettres dans l’ordre de l’histoire.</span>`, qPlain: `${t.titre} : la frise des événements`,
    items: [...L5], order: [0, 1, 2, 3, 4].map((k) => lab[k]),
    answerHtml: [0, 1, 2, 3, 4].map((k) => `${lab[k]} (${esc(t.ev[k])})`).join(' → '),
    hint: 'Commence par ce qui se passe en premier dans le texte, puis suis les mots de liaison.',
    solution: [
      'Je relis le texte en repérant les mots de la chronologie (d’abord, ensuite, puis, finalement…).',
      `Je cherche le premier événement : ${lab[0]}.`,
      'Je relie chaque événement au suivant : cause → conséquence → ce qui se passe après.',
      `La frise : <b>${[0, 1, 2, 3, 4].map((k) => lab[k]).join(' → ')}</b>`,
    ],
  };
}

export function all() {
  const rng = createRng(40), out = [];
  for (const t of ARCHI) {
    t.liens.forEach((l, i) => out.push(lien(t, l, i, rng)));
    for (let i = 0; i < 4; i++) out.push(apres(t, i, rng));
    out.push(frise(t, rng));
  }
  return [...out, ...corpusFor('04')];
}

/** Exemple guidé : la slide (le vent, les branches, les voitures). */
export function model() {
  const t = { id: 'slide-vent', src: 'slide', titre: 'Coup de vent', ex: null, phrases: ['Le vent souffle violemment.', 'Les branches se cassent.', 'Les voitures roulent lentement.'] };
  const l = { type: 'cause', q: 'Pourquoi les branches se cassent-elles ?', ok: 'Parce que le vent souffle violemment.', bad: ['Parce que les voitures roulent lentement.', 'Parce que les arbres sont trop vieux.', 'Parce qu’il neige.'], s: [0] };
  return { ...lien(t, l, 0, createRng(5)), solution: [
    'Je lis la question : « Pourquoi ? » → je cherche la <b>cause</b>.',
    'Je repère les événements : le vent souffle violemment ; les branches se cassent ; les voitures roulent lentement.',
    'Je relie : le vent souffle (la cause) → les branches se cassent (la conséquence) → les voitures roulent lentement (ce qui se passe après).',
    'Je réponds : les branches se cassent <b>parce que le vent souffle violemment</b>. Les voitures, elles, viennent après : elles ne sont pas la cause.',
  ] };
}
