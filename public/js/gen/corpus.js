// Questions sur les extraits des tapuscrits (lecture suivie), pour chaque stratégie.
// Transfert : appliquer la stratégie apprise sur un texte plus résistant.
import { EXTRAITS, OEUVRES, QUESTIONS } from '../content/corpus.js';
import { createRng, esc } from '../lib.js';
import { extraitHtml, extraitCredit, mix } from './common.js';

const X1 = Object.fromEntries(EXTRAITS.map((x) => [x.id, x]));
/** Un extrait, ou plusieurs extraits du même épisode réunis (« a+c ») et séparés par « […] ». */
export function extraitOf(id) {
  const parts = id.split('+').map((k) => X1[k]);
  if (parts.length === 1) return parts[0];
  return { ...parts[0], id, words: parts.reduce((a, x) => a + x.words, 0), paras: parts.flatMap((x, i) => (i ? [null, ...x.paras] : x.paras)) };
}
const STEPS = {
  '01': (q) => ['Je lis tout l’extrait.', 'Je me pose les questions des étapes : quel est le problème ? que font les personnages ? comment le problème est-il résolu ? comment se termine l’histoire ?', q.info || 'Je repère les indices dans l’extrait.', `Je réponds : <b>${esc(q.ok)}</b>`],
  '02': (q) => ['Je repère le mot ou l’expression dans l’extrait.', 'Je cherche les indices autour : la phrase d’avant, la phrase d’après, la situation.', q.info || 'Je fais une hypothèse sur le sens.', `Je vérifie en remplaçant dans la phrase : <b>${esc(q.ok)}</b> La phrase garde son sens.`],
  '04': (q) => ['Je lis tout l’extrait.', 'Je cherche les liens logiques : pourquoi ? que s’est-il passé avant ? quelle est la conséquence ?', q.info || 'Je repère les mots qui montrent un lien : parce que, car, donc, alors, grâce à…', `Je comprends l’enchaînement : <b>${esc(q.ok)}</b>`],
  '05': (q) => ['Je lis l’extrait jusqu’au bout.', 'Je repère les informations utiles : les personnages, le lieu et le moment, ce qu’ils font et ressentent.', q.info || 'Je rassemble les informations importantes, dans l’ordre.', `Je comprends l’histoire : <b>${esc(q.ok)}</b>`],
  '03': (q) => ['Je repère le mot qui désigne quelqu’un ou quelque chose.', 'Je cherche les indices : genre et nombre du mot, sens de la phrase, ce qui est dit juste avant.', q.info || 'Je rassemble les indices.', `Je vérifie en remplaçant le mot : <b>${esc(q.ok)}</b>`],
};
STEPS['06'] = (q) => ['Je lis l’extrait et je fais le film de l’histoire dans ma tête.', 'Je repère ce que je vois : les personnages, le lieu, les actions, les objets et les décors.', q.info || 'Je compare chaque proposition avec les détails du texte.', `Je choisis la représentation fidèle : <b>${esc(q.ok)}</b>`];
STEPS['08'] = (q) => ['Je repère le mot ou le groupe de mots à remplacer.', 'Je cherche son sens grâce à la phrase et à l’extrait.', q.info || 'J’essaie chaque proposition à sa place dans la phrase.', `Je garde celle qui conserve le sens : <b>${esc(q.ok)}</b>`];
const HINT = { '06': 'Fais le film dans ta tête : qui ? où ? que se passe-t-il ? Compare avec chaque proposition.', '08': 'Remplace le mot par chaque proposition : le sens de la phrase doit rester le même.', '04': 'Cherche les mots qui montrent un lien : parce que, car, donc, alors, grâce à…', '05': 'Rassemble les informations importantes : qui ? où ? quand ? que se passe-t-il ?', '01': 'Demande-toi où en est l’histoire : problème, actions, solution, fin ?', '02': 'Relis la phrase d’avant et celle d’après : elles contiennent un indice.', '03': 'Regarde le genre et le nombre du mot, puis ce qui est dit juste avant.' };

export function corpusExercise(q, rng = Math.random) {
  const x = extraitOf(q.x), o = OEUVRES[x.oeuvre];
  return {
    notion: q.notion, level: q.level, kind: 'choice', key: `${q.notion}|corpus|${q.id}`, tkey: x.id, corpus: true, words: x.words,
    instr: 'Lis l’extrait, puis réponds à la question.',
    texte: extraitHtml(x, o), src: extraitCredit(x, o), viz: [],
    q: esc(q.q), qPlain: `${o.titre} : ${q.q}`,
    ...mix(rng, q.ok, q.bad), stack: true, choiceMsgs: null,
    answerHtml: esc(q.ok), hint: HINT[q.notion], solution: STEPS[q.notion](q),
  };
}

/** Tous les exercices d'une notion sur les extraits. */
export const corpusFor = (notion) => { const rng = createRng(11); return QUESTIONS.filter((q) => q.notion === notion).map((q) => corpusExercise(q, rng)); };
