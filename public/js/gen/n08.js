// Notion 8 — Écrire avec le DRAS : Déplacer, Remplacer, Ajouter, Supprimer.
// Niveau 1 : quelle action du DRAS a-t-on utilisée ? (avant → après)
// Niveau 1 aussi : dans un texte du cahier (70 à 79), repérer la répétition.
// Niveau 2 : choisir le bon remplacement (pronom, synonyme), le bon ajout ou le bon déplacement.
// Niveau 3 : choisir la meilleure version révisée (le sens reste intact, les répétitions disparaissent).
import { PAIRS, DRAS } from '../content/images.js';
import { createRng, countWords, esc } from '../lib.js';
import { textHtml, mix } from './common.js';
import { corpusFor } from './corpus.js';

export const ACT = { D: ['Déplacer', 'Je change la place d’un mot ou d’un groupe de mots.'], R: ['Remplacer', 'Je choisis un mot ou une expression plus précis, ou j’évite une répétition.'], A: ['Ajouter', 'J’ajoute une information utile pour le lecteur.'], S: ['Supprimer', 'J’enlève ce qui est inutile ou répété.'] };
const LETTERS = ['D', 'R', 'A', 'S'];
const pairHtml = (av, ap) => `<div class="texte dras"><p><span class="tag">Avant</span>${esc(av)}</p><p><span class="tag">Après</span>${esc(ap)}</p></div>`;
const srcOf = (s) => (s === 'slide' ? 'Exemple de la slide de méthode' : s ? `D’après le cahier de compréhension de la classe, exercice ${s}` : 'Phrase ajoutée pour l’entraînement');

function action([a, av, ap, s], i) {
  return {
    notion: '08', level: 1, kind: 'choice', key: `08|act|${i}`, tkey: `p${i}`, words: countWords([av, ap]),
    instr: 'Compare les deux phrases.', texte: pairHtml(av, ap), src: srcOf(s), viz: [],
    q: 'Quelle action du DRAS a-t-on utilisée ?', qPlain: `« ${av} » → « ${ap} » : quelle action du DRAS ?`,
    choices: LETTERS.map((L) => `<b class="dl d${L}">${L}</b> ${ACT[L][0]}`), correct: [LETTERS.indexOf(a)], noShuffle: true, noLetters: true, choiceMsgs: null,
    answerHtml: `${a} — ${ACT[a][0]}`,
    hint: 'Qu’est-ce qui a changé ? Un mot a bougé, a été changé, ajouté ou enlevé ?',
    solution: ['Je lis la phrase « avant », puis la phrase « après ».', 'Je cherche ce qui a changé entre les deux.', `${ACT[a][1]}`, `C’est l’action <b>${a} — ${ACT[a][0]}</b>. Le sens de la phrase est gardé.`],
  };
}

const base = (t, level) => ({ notion: '08', level, kind: 'choice', tkey: `c${t.id}`, words: countWords(t.phrases), texte: textHtml({ ...t }), src: `${esc(t.titre)} · Cahier de compréhension de la classe, exercice ${t.id}`, viz: [] });

function n2(t, [a, q, ok, bad, expl], i, rng) {
  return {
    ...base(t, a === 'S' ? 1 : 2), key: `08|n2|${t.id}|${i}`,
    instr: 'Lis le texte. Repère ce que tu peux améliorer.',
    q: esc(q), qPlain: `${t.titre} : ${q}`,
    ...mix(rng, ok, bad), stack: true, choiceMsgs: null, answerHtml: esc(ok),
    hint: a === 'R' ? 'Le mot qui remplace doit avoir le même genre (masculin, féminin) et le même nombre (singulier, pluriel).' : 'Relis le texte à voix basse : qu’est-ce qui revient plusieurs fois ou sonne mal ?',
    solution: ['Je lis tout le texte.', 'Je repère ce qui est répété ou ce qui peut être plus clair.', `${ACT[a][0]} : ${esc(expl)}`, `Je vérifie que le sens est intact : <b>${esc(ok)}</b>`],
  };
}

function n3(t, [ok, bad, expl], rng) {
  return {
    ...base(t, 3), key: `08|n3|${t.id}`,
    instr: 'Lis le texte. Choisis la meilleure version révisée.',
    q: 'Quelle version garde le même sens et évite les répétitions ?', qPlain: `${t.titre} : la meilleure version révisée`,
    ...mix(rng, ok, bad), stack: true, choiceMsgs: null, answerHtml: esc(ok),
    hint: 'Élimine la version qui garde les répétitions, celle qui change le sens, et celle dont le pronom ne convient pas.',
    solution: ['Je lis le texte et je repère les répétitions.', 'J’élimine la version qui garde les répétitions et celle qui change le sens de l’histoire.', `Je vérifie les mots qui remplacent : ${esc(expl)}`, `La meilleure version : <b>${esc(ok)}</b>`],
  };
}

export function all() {
  const rng = createRng(80), out = PAIRS.map(action);
  for (const t of DRAS) {
    t.n2.forEach((x, i) => out.push(n2(t, x, i, rng)));
    if (t.n3) out.push(n3(t, t.n3, rng));
  }
  return [...out, ...corpusFor('08')];
}

/** Exemple guidé : la slide « Remplacer ». */
export function model() {
  return { ...action(PAIRS[1], 1), solution: [
    'Je lis la phrase avant : « Le garçon voit un <b>grand</b> château. »',
    'Je lis la phrase après : « Le garçon voit un <b>immense</b> château. » Seul un mot a changé.',
    '« Immense » est plus précis que « grand » : il correspond mieux à mon idée.',
    'C’est l’action <b>R — Remplacer</b> : je choisis le mot qui correspond à mon idée, et le sens est gardé.',
  ] };
}
