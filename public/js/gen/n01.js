// Notion 1 — Le schéma narratif.
// Niveau 1 : à quelle étape correspond un passage ?  (passages dont l'étape ne se discute pas)
// Niveau 2 : quel passage vient juste après ? quel passage est le début, la fin, l'élément perturbateur ?
// Niveau 3 : remettre les 5 passages dans l'ordre.
import { RECITS } from '../content/textes.js';
import { createRng, countWords } from '../lib.js';
import { corpusFor } from './corpus.js';
import { passagesHtml, credit } from './common.js';

export const ETAPES = {
  si: { nom: 'Situation initiale', q: 'Qui sont les personnages ? Où se passe l’histoire ? Que font-ils ?', def: 'on présente les personnages, le lieu et le début de l’histoire' },
  ep: { nom: 'Élément perturbateur', q: 'Quel est le problème ? Qu’est-ce qui se passe ?', def: 'un problème vient troubler la situation' },
  per: { nom: 'Péripéties', q: 'Que font les personnages ? Quelles solutions essaient-ils ?', def: 'les personnages cherchent une solution : plusieurs actions se passent' },
  res: { nom: 'Résolution', q: 'Comment le problème est-il résolu ? Quelle action permet de trouver la solution ?', def: 'le problème est résolu' },
  sf: { nom: 'Situation finale', q: 'Comment se termine l’histoire ? Que font les personnages à la fin ?', def: 'l’histoire se termine, la situation est revenue au calme' },
};
const ORDER = ['si', 'ep', 'per', 'res', 'sf'];
const NUM = ['1re', '2e', '3e', '4e', '5e'];
const byId = Object.fromEntries(RECITS.map((r) => [r.id, r]));
const pos = (r, L) => r.ordre.indexOf(L);
const flow = (r) => [...r.ordre].join(' → ');

function base(r, level, kind) {
  return { notion: '01', level, tkey: r.id, src: credit(r), viz: [], kind, words: countWords(Object.values(r.passages)) };
}

// ───── Niveau 1 : l'étape d'un passage
function etape(r, L, rng) {
  const e = r.etapes[L], E = ETAPES[e];
  const choices = ORDER.map((k, i) => `${i + 1}. ${ETAPES[k].nom}`);
  return {
    ...base(r, 1, 'choice'), key: `01|etape|${r.id}|${L}`, letter: L, words: countWords(r.passages[L]), noShuffle: true,
    instr: 'Lis le passage. À quelle étape du schéma narratif correspond-il ?',
    texte: passagesHtml(r, L), textFull: passagesHtml(r),
    q: `À quelle étape correspond le passage ${L} ?`, qPlain: `${r.titre} — passage ${L} : quelle étape ?`,
    choices, correct: [ORDER.indexOf(e)], stack: true, noLetters: true, // numéros 1 à 5 (comme sur la slide) : pas de lettres, pour ne pas confondre avec les passages A à E
    choiceMsgs: ORDER.map((k) => (k === e ? null : `Dans « ${ETAPES[k].nom} », ${ETAPES[k].def}. Ici, ${E.def}.`)),
    answerHtml: `${ORDER.indexOf(e) + 1}. ${E.nom}`,
    hint: `Pose-toi les questions de chaque étape. ${E.q}`,
    solution: [
      `Je lis le passage ${L} en entier.`,
      `Je me pose les questions des étapes. Pour « ${E.nom} » : ${E.q}`,
      `Dans ce passage, ${E.def} → c'est <b>${E.nom.toLowerCase()}</b>.`,
      `Je vérifie avec l'ordre de l'histoire (${flow(r)}) : le passage ${L} est le ${NUM[pos(r, L)]} sur 5.`,
    ],
  };
}

// ───── Niveau 2 : passages de l'histoire
function apres(r, i, rng) {
  const L = r.ordre[i], N = r.ordre[i + 1];
  const others = [...'ABCDE'].filter((x) => x !== L);
  const choices = others.map((x) => `Passage ${x}`);
  return {
    ...base(r, 2, 'choice'), key: `01|apres|${r.id}|${L}`, noLetters: true, noShuffle: true,
    instr: 'Lis toute l’histoire. Retrouve l’ordre des passages.',
    texte: passagesHtml(r),
    q: `Quel passage vient juste après le passage ${L} ?`, qPlain: `${r.titre} : quel passage après ${L} ?`,
    choices, correct: [others.indexOf(N)], choiceMsgs: others.map((x) => (x === N ? null : `Le passage ${x} est le ${NUM[pos(r, x)]} de l’histoire, et le passage ${L} est le ${NUM[i]}.`)),
    answerHtml: `Passage ${N}`,
    hint: 'Cherche le passage qui continue l’action. Les mots de liaison (un jour, mais, finalement…) sont des indices.',
    solution: [
      `Je relis le passage ${L} : c'est le ${NUM[i]} de l'histoire (${ETAPES[r.etapes[L]].nom.toLowerCase()}).`,
      `Je me demande : que se passe-t-il ensuite ?`,
      `Le passage ${N} continue l'histoire.`,
      `Je vérifie avec l'ordre complet : ${flow(r)}.`,
    ],
  };
}

function bout(r, which, rng) {
  const L = which === 'debut' ? r.ordre[0] : which === 'fin' ? r.ordre[4] : Object.keys(r.etapes).find((x) => r.etapes[x] === 'ep');
  const label = { debut: 'le début de l’histoire (la situation initiale)', fin: 'la fin de l’histoire (la situation finale)', ep: 'l’élément perturbateur (le problème)' }[which];
  const choices = [...'ABCDE'].map((x) => `Passage ${x}`);
  const e = which === 'debut' ? 'si' : which === 'fin' ? 'sf' : 'ep';
  return {
    ...base(r, 2, 'choice'), key: `01|${which}|${r.id}`, noLetters: true, noShuffle: true,
    instr: 'Lis toute l’histoire. Les passages ont été mélangés.',
    texte: passagesHtml(r),
    q: `Quel passage raconte ${label} ?`, qPlain: `${r.titre} : ${label} ?`,
    choices, correct: [choices.indexOf(`Passage ${L}`)], choiceMsgs: choices.map(() => null),
    answerHtml: `Passage ${L}`,
    hint: ETAPES[e].q,
    solution: [
      `Je lis tous les passages.`,
      `Je me pose les questions : ${ETAPES[e].q}`,
      `Le passage ${L} : ${ETAPES[e].def}.`,
      `Je vérifie avec l'ordre complet : ${flow(r)}.`,
    ],
  };
}

// ───── Niveau 3 : tout l'ordre
function ordre(r) {
  return {
    ...base(r, 3, 'order'), key: `01|ordre|${r.id}`,
    instr: 'Remets les passages dans l’ordre de l’histoire.',
    texte: passagesHtml(r),
    q: 'Clique sur les lettres dans l’ordre de l’histoire.', qPlain: `${r.titre} : remets les passages dans l’ordre.`,
    items: [...'ABCDE'], order: [...r.ordre],
    answer: [...r.ordre], answerHtml: flow(r),
    hint: 'Commence par la situation initiale : qui sont les personnages, où sont-ils ?',
    solution: [
      `Je cherche la situation initiale : passage ${r.ordre[0]}.`,
      `Je cherche le problème qui arrive${r.etapes[r.ordre[1]] === 'ep' ? ` : passage ${r.ordre[1]}` : ''}.`,
      `Je place les actions, puis la résolution et la fin.`,
      `Ordre de l'histoire : <b>${flow(r)}</b>.`,
    ],
  };
}

export const SURE = (r) => Object.keys(r.etapes).filter((L) => !r.doute.includes(L));

export function all() {
  const rng = createRng(1), out = [];
  for (const r of RECITS) {
    if (r.id === 'a01') continue; // exemple de la slide : réservé à l'exemple guidé
    for (const L of SURE(r)) out.push(etape(r, L, rng));
    for (let i = 0; i < 4; i++) out.push(apres(r, i, rng));
    out.push(bout(r, 'debut', rng), bout(r, 'fin', rng));
    const ep = Object.keys(r.etapes).find((x) => r.etapes[x] === 'ep');
    if (ep && !r.doute.includes(ep)) out.push(bout(r, 'ep', rng));
    out.push(ordre(r));
  }
  return [...out, ...corpusFor('01')];
}
/** Exemple guidé : l'histoire de la slide (Léo, Emma et le ballon). */
export function model() {
  const r = byId.a01;
  const ex = etape(r, 'E', createRng(3));
  return {
    ...ex,
    instr: 'Voici un passage de l’histoire de Léo et Emma. À quelle étape correspond-il ?',
    solution: [
      'Je lis le passage E : « Mais un tir trop puissant envoya le ballon tout en haut du vieux chêne. Impossible de le faire redescendre. »',
      'Je me pose les questions : quel est le problème ? Qu’est-ce qui se passe ? → Le ballon est coincé dans l’arbre.',
      'Le petit mot « Mais » annonce un changement : la partie tranquille est troublée. C’est l’<b>élément perturbateur</b>.',
      'Je vérifie avec l’ordre de l’histoire (C → E → A → D → B) : avant, les enfants jouaient tranquillement (C) ; après, ils cherchent une solution (A).',
    ],
  };
}
