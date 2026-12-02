// Notion 3 — La stratégie du détective : retrouver de qui on parle (les reprises).
// Niveau 1 : qui est désigné par ce groupe nominal (le vieil homme, la jeune pilote…) ?
// Niveau 2 : qui est désigné par ce pronom (il, elle, lui, le…) ?
// Niveau 3 : clique sur tous les mots qui désignent un personnage (tous les mots de chaque groupe).
import { REPRISES } from '../content/textes.js';
import { createRng, esc, cap, shuffle, countWords } from '../lib.js';
import { corpusFor } from './corpus.js';
import { textHtml, credit, mix, locate, quote, textTokens, tokensIn } from './common.js';

const byId = Object.fromEntries(REPRISES.map((r) => [r.id, r]));
const base = (r, level, kind) => ({ notion: '03', level, tkey: r.id, src: credit(r), viz: [], kind, words: countWords(r.phrases) });
const GENRE = { m: 'masculin singulier', f: 'féminin singulier', p: 'pluriel' };
const PRO = {
  il: 'm', Il: 'm', elle: 'f', lui: 'mf', le: 'm', la: 'f', "l'": 'mf', les: 'p', Ils: 'p', ils: 'p', Tu: 'dial', "J'": 'dial',
};
function proWhy(t, p) {
  const g = PRO[t];
  if (g === 'dial') return `${quote(t)} est dans un dialogue : je regarde qui parle et à qui (les mots « demanda », « répondit » m’aident).`;
  if (g === 'mf') return `${quote(t)} peut remplacer un nom masculin ou féminin singulier : je cherche le personnage qui convient au sens de la phrase.`;
  return `${quote(t)} est ${GENRE[g] || ''} : je cherche un personnage ${GENRE[p.g]}${g === p.g ? ', comme ' + esc(p.nom) : ''}.`;
}

/** Première mention du personnage où il est nommé. */
const named = (p) => p.m.find((x) => x.k === 'nom') || p.m[0];

function others(r, p, rng) {
  const pool = [...r.persos.filter((x) => x !== p).map((x) => x.nom), ...r.autres];
  return shuffle(rng, [...new Set(pool)].filter((x) => x !== p.nom)).slice(0, 3);
}

function qui(r, p, x, rng) {
  const z = locate(r, x.s, x.t, x.o || 0), n = named(p), pro = x.k === 'pro';
  const bad = others(r, p, rng);
  return {
    ...base(r, pro ? 2 : 1, 'choice'), key: `03|qui|${r.id}|${x.s}|${x.t}|${x.o || 0}`,
    instr: 'Lis le texte. Qui est désigné par les mots surlignés ?',
    texte: textHtml(r, { marks: [z] }), marks: [z], retext: (marks) => textHtml(r, { marks }),
    q: `Qui est désigné par ${quote(x.t)} (phrase ${x.s + 1}) ?`, qPlain: `${r.titre} : qui est « ${x.t} » (phrase ${x.s + 1}) ?`,
    ...mix(rng, cap(p.nom), bad.map(cap)), choiceMsgs: null,
    answerHtml: cap(esc(p.nom)), ok3: bad.length === 3,
    hint: pro ? 'Regarde le genre et le nombre du pronom, puis le sens de la phrase.' : 'Cherche les informations que donne ce groupe de mots (âge, métier, lien avec les autres).',
    solution: [
      `Je repère les mots surlignés : ${quote(x.t)} (phrase ${x.s + 1}).`,
      pro ? proWhy(x.t, p) : `Ce groupe de mots donne des informations sur la personne : ${quote(x.t)}.`,
      `Je rassemble les indices : ${esc(p.nom)} est ${n.s === x.s ? 'nommé(e) dans la même phrase' : `nommé(e) phrase ${n.s + 1}`} (${quote(n.t)}).`,
      `Je trouve de qui on parle : ${quote(x.t)} désigne <b>${esc(p.nom)}</b>.`,
    ],
  };
}

function tous(r, p) {
  const toks = textTokens(r);
  const correct = [], optional = [], what = {};
  for (const x of p.m) {
    const ks = tokensIn(toks, locate(r, x.s, x.t, x.o || 0));
    if (!ks.some((k) => toks[k].w === x.h)) throw new Error(`${r.id} : noyau « ${x.h} » absent de « ${x.t} »`);
    correct.push(...ks); // tout le groupe est exigé (décision du 02/12)
  }
  for (const o of [...p.opt, ...(r.optAll || [])]) optional.push(...tokensIn(toks, locate(r, o.s, o.t, o.o || 0)));
  for (const q of r.persos) if (q !== p) for (const x of q.m) for (const k of tokensIn(toks, locate(r, x.s, x.t, x.o || 0))) if (!correct.includes(k) && !optional.includes(k)) what[k] = q.nom;
  const opt = [...new Set(optional)].filter((k) => !correct.includes(k));
  const list = p.m.map((x) => quote(x.t)).join(', ');
  return {
    ...base(r, 3, 'pick'), key: `03|tous|${r.id}|${p.nom}`, long: true,
    instr: `Clique sur tous les mots qui désignent ${esc(p.nom)} : ${p.m.length} noms, groupes de mots ou pronoms. Pour un groupe, clique sur chacun de ses mots.`,
    texte: '', textFull: textHtml(r), retext: (marks) => textHtml(r, { marks }), q: '', qPlain: `${r.titre} : les mots qui désignent ${p.nom}`,
    pick: { mode: 'reprise', toks, correct: [...new Set(correct)].sort((a, b) => a - b), optional: opt, bold: [], ecran: [], what, who: p.nom, groups: p.m.length },
    answer: correct.join(','), answerHtml: list,
    hint: 'Cherche le nom du personnage, puis les groupes nominaux et les pronoms qui le remplacent (il, elle, lui…).',
    solution: [
      `Je repère le personnage : ${esc(p.nom)}.`,
      `Je cherche les mots qui le désignent : son nom, des groupes nominaux qui donnent des informations sur lui, des pronoms.`,
      `Je rassemble les indices : ${list}.`,
      `Je vérifie chaque mot en le remplaçant par « ${esc(p.repl)} » : l'histoire garde son sens.`,
    ],
  };
}

export function all() {
  const rng = createRng(4), out = [];
  for (const r of REPRISES) {
    if (r.id === 'a21') continue; // exemple de la slide : réservé à l'exemple guidé
    for (const p of r.persos) {
      for (const x of p.m) if (x.k !== 'nom') { const e = qui(r, p, x, rng); if (e.ok3) out.push(e); }
      if (p.m.length >= 3) out.push(tous(r, p));
    }
  }
  return [...out, ...corpusFor('03')];
}
/** Exemple guidé : la slide (Yanis et son grand-père). */
export function model() {
  const r = byId.a21, p = r.persos[1];
  const ex = qui(r, p, p.m[1], createRng(9));
  return { ...ex, solution: [
    'Je repère les mots surlignés : « Le vieil homme » (phrase 2).',
    'Je cherche les indices : « vieil homme », cela me dit que c’est un homme âgé.',
    'Je rassemble les indices : dans la phrase 1, Yanis se promène avec son grand-père. Le seul homme âgé du texte, c’est lui. Les mots « il » et « son » montrent qu’on parle encore de la même personne.',
    'Je trouve de qui on parle : « le vieil homme », c’est <b>le grand-père de Yanis</b>.',
  ] };
}
