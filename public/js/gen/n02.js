// Notion 2 — La stratégie de l'archéologue : comprendre un mot inconnu grâce aux indices du texte.
// Niveau 1 : que signifie le mot ?  Niveau 2 : clique sur la phrase qui t'aide le plus (la preuve).
// Niveau 3 : dans quelle phrase le mot est-il bien employé ? (réemploi dans un autre contexte)
import { MOTS } from '../content/textes.js';
import { createRng, esc, countWords } from '../lib.js';
import { corpusFor } from './corpus.js';
import { textHtml, credit, mix, locate, quote } from './common.js';

const byId = Object.fromEntries(MOTS.map((m) => [m.id, m]));
/** Phrase (n°) et position du mot inconnu. */
export function wordAt(m) {
  for (let s = 0; s < m.phrases.length; s++) {
    try { return locate(m, s, m.mot); } catch { /* phrase suivante */ }
  }
  throw new Error(`${m.id} : le mot « ${m.mot} » n'est pas dans le texte`);
}
const base = (m, level, kind) => ({ notion: '02', level, tkey: m.id, src: credit(m), viz: [], kind, words: countWords(m.phrases) });
const W = (m) => `<b>${esc(m.mot)}</b>`;

function sens(m, rng) {
  const at = wordAt(m);
  return {
    ...base(m, 1, 'choice'), key: `02|sens|${m.id}`,
    instr: 'Lis le texte. Aide-toi des indices pour comprendre le mot en gras.',
    texte: textHtml(m, { bold: [at] }),
    q: `Que signifie le mot ${quote(m.mot)} ?`, qPlain: `${m.titre} : que signifie « ${m.mot} » ?`,
    ...mix(rng, m.sens, m.pieges), stack: true, choiceMsgs: null,
    answerHtml: m.sens,
    hint: `Relis la phrase ${m.indices[0] + 1} : elle contient un indice.`,
    solution: solution(m, at),
  };
}

function solution(m, at) {
  const best = m.indices[0];
  return [
    `Je repère le mot inconnu : ${W(m)} (phrase ${at.s + 1}).`,
    `Je cherche les indices autour du mot : phrase ${best + 1}, ${quote(m.phrases[best])}`,
    `Je fais une hypothèse : ${W(m)}, c'est <b>${esc(m.sens)}</b>.`,
    `Je vérifie dans le texte en remplaçant le mot : ${quote(m.verif)} La phrase garde son sens.`,
  ];
}

function preuve(m) {
  const at = wordAt(m);
  // une phrase par jeton cliquable
  const toks = m.phrases.map((p, s) => ({ w: p, word: true, sp: s > 0, s }));
  const best = m.indices[0];
  return {
    ...base(m, 2, 'pick'), key: `02|preuve|${m.id}`, long: true, sentences: true,
    instr: `Clique sur la phrase qui t’aide le plus à comprendre le mot ${quote(m.mot)}.`,
    texte: textHtml(m, { bold: [at] }), textInPick: true,
    q: '', qPlain: `${m.titre} : quelle phrase aide à comprendre « ${m.mot} » ?`,
    pick: { mode: 'preuve', toks, correct: [best], optional: m.indices.slice(1), accept: m.indices, bold: [], ecran: [], what: {}, word: m.mot, boldAt: at },
    answer: String(best), answerHtml: `phrase ${best + 1}${m.indices.length > 1 ? ` (ou ${m.indices.slice(1).map((i) => `la phrase ${i + 1}`).join(', ')})` : ''}`,
    hint: 'Cherche une phrase qui explique le mot, qui en donne un exemple ou qui décrit la situation.',
    solution: solution(m, at),
  };
}

function emploi(m, rng) {
  const [good, ...bad] = m.emploi;
  return {
    ...base(m, 3, 'choice'), key: `02|emploi|${m.id}`,
    instr: `Tu as compris le mot ${quote(m.mot)} : ${esc(m.sens)}.`,
    texte: '', q: `Dans quelle phrase le mot ${quote(m.mot)} est-il bien employé ?`, qPlain: `« ${m.mot} » : quelle phrase l’emploie bien ?`,
    ...mix(rng, good, bad), stack: true, choiceMsgs: null,
    answerHtml: esc(good),
    hint: `Remplace le mot par son sens : « ${esc(m.sens)} ». La phrase doit garder du sens.`,
    solution: [
      `Je rappelle le sens du mot : ${W(m)}, c'est ${esc(m.sens)}.`,
      `Dans chaque phrase, je remplace le mot par son sens.`,
      `Seule une phrase garde du sens : ${quote(good)}`,
      `Dans les autres phrases, le mot remplacé par son sens ne veut plus rien dire : elles emploient mal le mot.`,
    ],
  };
}

export function all() {
  const rng = createRng(2), out = [];
  for (const m of MOTS) out.push(sens(m, rng), preuve(m), emploi(m, rng));
  return [...out, ...corpusFor('02')];
}
/** Exemple guidé : la slide (Emma et les rafales). */
export function model() {
  const m = {
    id: 'slide-rafales', src: 'slide', titre: 'Les rafales', ex: null,
    phrases: ['Les branches bougeaient dans tous les sens et les feuilles s’envolaient.', 'Emma referma vite sa veste pour se protéger des rafales.'],
    mot: 'rafales', sens: 'de fortes bourrasques de vent', pieges: ['de grosses gouttes de pluie', 'des branches cassées', 'des vestes chaudes'], indices: [0],
    verif: 'Emma referma vite sa veste pour se protéger des fortes bourrasques de vent.',
  };
  const ex = sens(m, createRng(5));
  return { ...ex, solution: [
    'Je repère le mot inconnu : <b>rafales</b> (phrase 2).',
    'Je cherche les indices autour du mot : « Les branches bougeaient dans tous les sens et les feuilles s’envolaient » ; Emma referme sa veste pour se protéger.',
    'Je fais une hypothèse : les indices me montrent qu’il y a du vent. Une rafale est donc <b>une forte bourrasque de vent</b>.',
    'Je vérifie : « Emma referma vite sa veste pour se protéger des fortes bourrasques de vent. » La phrase garde son sens.',
  ] };
}
