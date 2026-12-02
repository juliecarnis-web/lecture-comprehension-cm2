// Notion 6 — La stratégie du cinéaste : je fais le film de l'histoire dans ma tête.
// Textes 50 à 59 du cahier et leurs 4 illustrations.
// Niveau 1 : je repère (personnages, lieux, actions, objets).  Niveau 2 : quelle illustration correspond au texte ?
// Niveau 3 : quel élément de cette illustration ne correspond pas au texte ?
import { CINE } from '../content/images.js';
import { createRng, countWords, esc, imgSrc } from '../lib.js';
import { textHtml, mix } from './common.js';
import { corpusFor } from './corpus.js';

const src = (t, n) => `${esc(t.titre)} · Cahier de compréhension de la classe, exercice ${t.id}${n ? ` (texte et illustration ${n})` : ''}`;
const base = (t, level, kind, n) => ({ notion: '06', level, tkey: `c${t.id}`, src: src(t, n), viz: [], kind, words: countWords(t.phrases), texte: textHtml(t) });
export const ill = (t, n, cls = 'illu') => `<img class="${cls}" src="${imgSrc(`c${t.id}-${n}`)}" alt="Illustration ${n}" width="360" height="480">`;

function repere(t, [q, ok, bad], i, rng) {
  return {
    ...base(t, 1, 'choice'), key: `06|rep|${t.id}|${i}`,
    instr: 'Lis le texte et fais le film dans ta tête.',
    q: esc(q), qPlain: `${t.titre} : ${q}`,
    ...mix(rng, ok, bad), stack: true, choiceMsgs: null, answerHtml: esc(ok),
    hint: 'Ferme les yeux et imagine la scène : qui est là ? où ? que fait chacun ?',
    solution: [
      'Je lis le texte et je fais le film de l’histoire dans ma tête.',
      'Je repère ce que je vois : les personnages, les lieux, les actions, les objets et les décors.',
      'Je retrouve dans le texte le passage qui répond à la question.',
      `Je réponds : <b>${esc(ok)}</b>`,
    ],
  };
}

function laBonne(t) {
  const why = Object.entries(t.dfx).map(([n, d]) => `Illustration ${n} : ${esc(d[1])}`);
  return {
    ...base(t, 2, 'choice'), key: `06|ill|${t.id}`,
    instr: 'Lis le texte et fais le film dans ta tête.',
    q: 'Quelle illustration correspond le mieux au texte ?', qPlain: `${t.titre} : quelle illustration correspond le mieux au texte ?`,
    choices: [1, 2, 3, 4].map((n) => `<span class="sr-only">Illustration ${n}</span>${ill(t, n)}`), correct: [t.best - 1],
    noShuffle: true, noLetters: true, imgChoices: true, choiceMsgs: [1, 2, 3, 4].map((n) => (t.dfx[n] ? esc(t.dfx[n][1]) : null)),
    answerHtml: `l’illustration ${t.best}`,
    hint: 'Compare chaque illustration avec les détails du texte : qui regarde quoi ? où sont les objets ? que fait chacun ?',
    solution: [
      'Je lis le texte et je fais le film de l’histoire dans ma tête.',
      'Je repère les détails importants : les personnages, ce qu’ils font, les objets, les lieux, les couleurs.',
      `J’élimine les illustrations qui ne correspondent pas. ${why.join(' ')}`,
      `L’illustration qui correspond au texte est <b>l’illustration ${t.best}</b>.`,
    ],
  };
}

function defaut(t, n, [okEl, expl, others], rng) {
  return {
    ...base(t, 3, 'choice', n), key: `06|def|${t.id}|${n}`,
    instr: `Lis le texte, puis observe l’illustration ${n}.`,
    q: `${ill(t, n, 'illu one')}<span class="qline2">Quel élément de l’illustration ${n} ne correspond pas au texte ?</span>`,
    qPlain: `${t.titre} : quel élément de l’illustration ${n} ne correspond pas au texte ?`,
    ...mix(rng, okEl, others), stack: true, choiceMsgs: null, answerHtml: esc(okEl),
    hint: 'Pour chaque élément proposé, retrouve la phrase du texte qui en parle et compare avec l’illustration.',
    solution: [
      'Je lis le texte et je fais le film dans ma tête.',
      `J’observe l’illustration ${n} et je la compare au film que j’ai imaginé.`,
      `Je vérifie chaque élément proposé dans le texte. ${esc(expl)}`,
      `L’élément qui ne correspond pas : <b>${esc(okEl)}</b>.`,
    ],
  };
}

export function all() {
  const rng = createRng(60), out = [];
  for (const t of CINE) {
    t.rep.forEach((r, i) => out.push(repere(t, r, i, rng)));
    if (t.best) out.push(laBonne(t));
    for (const [n, d] of Object.entries(t.dfx)) out.push(defaut(t, Number(n), d, rng));
  }
  return [...out, ...corpusFor('06')];
}

/** Exemple guidé : la slide (Tom dans le jardin). */
export function model() {
  const t = { id: 'slide-tom', titre: 'Dans le jardin', phrases: ['Tom entre dans le jardin avec son chien.', 'À gauche, un grand pommier est couvert de pommes rouges.', 'À droite, une balançoire est suspendue à un arbre.', 'Le chien court vers un ballon posé sous le pommier, pendant que Tom regarde un oiseau posé sur la clôture.'] };
  const ex = repere(t, ['Que regarde Tom ?', 'Un oiseau posé sur la clôture.', ['Son chien qui court.', 'Le ballon sous le pommier.', 'Les pommes rouges.']], 0, createRng(6));
  return { ...ex, src: 'Exemple de la slide de méthode', solution: [
    'Quand je lis, je fais le film de l’histoire dans ma tête, comme un réalisateur.',
    'Je repère ce que je vois : le personnage (<b>Tom</b>, son chien), les lieux (<b>le jardin</b>), les objets et les décors (<b>le pommier à gauche, la balançoire à droite, le ballon, la clôture</b>), les actions (<b>le chien court, Tom regarde</b>).',
    'Je lis et je me fais le film : <img class="illu inl" src="' + imgSrc('slide-jardin') + '" alt="Le film de la slide : Tom regarde l’oiseau sur la clôture, le chien court vers le ballon.">',
    'En faisant le film dans ma tête, je comprends mieux et je choisis la bonne réponse : Tom regarde <b>un oiseau posé sur la clôture</b>.',
  ] };
}
