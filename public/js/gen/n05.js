// Notion 5 — La stratégie du maçon : assembler les informations importantes pour comprendre (et résumer) l'histoire.
// Les textes du cahier ont une chute : la fin change ce que l'on croyait comprendre.
// Niveau 1 : que se passe-t-il vraiment ?  Niveau 2 : en quoi la situation évolue-t-elle ? quel est le meilleur résumé ?
// Niveau 3 : clique sur la phrase qui révèle la vraie situation.
import { MACON } from '../content/textes.js';
import { createRng, countWords, esc } from '../lib.js';
import { textHtml, credit, mix, quote } from './common.js';
import { corpusFor } from './corpus.js';

const base = (t, level, kind) => ({ notion: '05', level, tkey: t.id, src: credit(t), viz: [], kind, words: countWords(t.phrases), texte: textHtml(t) });
const STEPS = (t, ok) => [
  'Je lis le texte <b>jusqu’au bout</b> : la fin peut changer ce que je croyais.',
  'Je repère les informations utiles : les personnages (qui ?), le lieu et le moment (où ? quand ?), ce qu’ils font et ressentent.',
  `Je rassemble les éléments, surtout la phrase ${t.preuve[0] + 1} : ${quote(t.phrases[t.preuve[0]])}`,
  `Je comprends l’histoire : <b>${esc(ok)}</b>`,
];

function vrai(t, rng) {
  return {
    ...base(t, 1, 'choice'), key: `05|vrai|${t.id}`,
    instr: 'Lis le texte jusqu’au bout. Assemble les informations.',
    q: esc(t.vrai.q), qPlain: `${t.titre} : ${t.vrai.q}`,
    ...mix(rng, t.vrai.ok, t.vrai.bad), stack: true, choiceMsgs: null,
    answerHtml: esc(t.vrai.ok), hint: 'Relis bien la fin du texte : elle révèle la vraie situation.',
    solution: STEPS(t, t.vrai.ok),
  };
}
function evol(t, rng) {
  return {
    ...base(t, 2, 'choice'), key: `05|evol|${t.id}`,
    instr: 'Lis le texte jusqu’au bout. Compare le début et la fin.',
    q: 'En quoi la situation a-t-elle évolué ?', qPlain: `${t.titre} : en quoi la situation a-t-elle évolué ?`,
    ...mix(rng, t.evol.ok, t.evol.bad), stack: true, choiceMsgs: null,
    answerHtml: esc(t.evol.ok), hint: 'Que croyait-on au début ? Que comprend-on à la fin ?',
    solution: STEPS(t, t.evol.ok),
  };
}
function resume(t, rng) {
  return {
    ...base(t, 2, 'choice'), key: `05|resume|${t.id}`,
    instr: 'Lis le texte jusqu’au bout. Rassemble les informations importantes.',
    q: 'Quelle proposition résume le mieux la situation ?', qPlain: `${t.titre} : le meilleur résumé`,
    ...mix(rng, t.resume.ok, t.resume.bad), stack: true, choiceMsgs: null,
    answerHtml: esc(t.resume.ok), hint: 'Un bon résumé garde les informations importantes, dans l’ordre, et tient compte de la fin.',
    solution: STEPS(t, t.resume.ok),
  };
}
function preuve(t) {
  const best = t.preuve[0];
  return {
    ...base(t, 3, 'pick'), key: `05|preuve|${t.id}`, long: true, sentences: true, textInPick: true,
    instr: 'Clique sur la phrase qui te fait comprendre la vraie situation.',
    q: '', qPlain: `${t.titre} : la phrase qui révèle la vraie situation`,
    pick: { mode: 'preuve', toks: t.phrases.map((p, s) => ({ w: p, word: true, sp: s > 0, s })), correct: [best], optional: t.preuve.slice(1), accept: t.preuve, bold: [], ecran: [], what: {}, word: 'la vraie situation' },
    answer: String(best), answerHtml: `phrase ${best + 1}${t.preuve.length > 1 ? ` (ou ${t.preuve.slice(1).map((i) => `la phrase ${i + 1}`).join(', ')})` : ''}`,
    hint: 'La phrase qui change tout se trouve souvent vers la fin du texte.',
    solution: STEPS(t, t.vrai.ok),
  };
}

export function all() {
  const rng = createRng(50), out = [];
  for (const t of MACON) out.push(vrai(t, rng), evol(t, rng), resume(t, rng), preuve(t));
  return [...out, ...corpusFor('05')];
}

/** Exemple guidé : la slide (Emma a oublié son manteau). */
export function model() {
  const t = { id: 'slide-emma', src: 'slide', titre: 'Emma', ex: null, phrases: ['Emma a oublié son manteau.', 'Elle est sortie ce matin.', 'Il fait très froid et elle a peur d’avoir froid sur le chemin de l’école.'], preuve: [2],
    resume: { ok: 'Emma est sortie sans son manteau, il fait très froid : elle risque d’avoir froid sur le chemin de l’école.', bad: ['Emma est sortie avec son manteau et elle a chaud.', 'Emma est restée à la maison parce qu’il fait froid.', 'Emma a oublié son cartable sur le chemin de l’école.'] } };
  return { ...resume(t, createRng(6)), solution: [
    'Je lis tout le texte.',
    'Je repère les informations utiles : le personnage (<b>Emma</b>), le moment (<b>ce matin</b>), ce qu’elle fait (<b>elle a oublié son manteau, elle est sortie</b>), la situation (<b>il fait très froid</b>), ce qu’elle ressent (<b>elle a peur d’avoir froid</b>).',
    'Je rassemble les éléments, comme un maçon assemble ses briques.',
    'Je comprends l’histoire : <b>Emma est sortie sans son manteau, il fait très froid, elle risque d’avoir froid sur le chemin de l’école.</b>',
  ] };
}
