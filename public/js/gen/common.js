// Outils communs aux générateurs : affichage des textes, crédits, choix, mots cliquables.
import { esc, shuffle, tokenize, findWords } from '../lib.js';
import { SOURCES } from '../content/textes.js';

/** Crédit affiché sous le texte. */
export const credit = (t) => `${esc(t.titre)} · ${SOURCES[t.src](t.ex, t)}`;

/**
 * Texte en phrases numérotées. marks : [{ s, a, b }] → passage surligné (mot ou groupe ciblé).
 * bold : idem en gras (mot inconnu).
 */
export function textHtml(t, { marks = [], bold = [], title = true } = {}) {
  const one = (p, s) => {
    const cuts = [...marks.filter((m) => m.s === s).map((m) => ({ ...m, tag: 'mark' })), ...bold.filter((m) => m.s === s).map((m) => ({ ...m, tag: 'b' }))].sort((x, y) => x.a - y.a);
    let html = '', at = 0;
    for (const c of cuts) { html += esc(p.slice(at, c.a)) + `<${c.tag}${c.tag === 'mark' ? ' class="cible"' : ''}>${esc(p.slice(c.a, c.b))}</${c.tag}>`; at = c.b; }
    html += esc(p.slice(at));
    return `<span class="ph"><span class="pn" aria-hidden="true">${s + 1}</span><span class="sr-only">Phrase ${s + 1} : </span>${html.replace(/'/g, '’')}</span>`;
  };
  // Texte en paragraphes (dialogues) : numérotation continue des phrases.
  let body;
  if (t.paras) { let k = 0; body = t.paras.map((p) => `<p class="tpara">${p.map(() => one(t.phrases[k], k++)).join(' ')}</p>`).join(''); }
  else body = `<p class="tbody">${t.phrases.map(one).join(' ')}</p>`;
  return `<div class="texte${t.paras ? ' extrait' : ''}">${title ? `<p class="ttitle">${esc(t.titre)}</p>` : ''}${body}</div>`;
}

/** Récit en passages A à E (letters : passages à montrer, dans l'ordre alphabétique). */
export function passagesHtml(r, letters = 'ABCDE', { mark = null } = {}) {
  const items = [...letters].map((L) => `<li${L === mark ? ' class="cible"' : ''}><b class="pl" aria-hidden="true">${L}</b><span class="sr-only">Passage ${L} : </span><span>${esc(r.passages[L]).replace(/'/g, '’')}</span></li>`).join('');
  return `<div class="texte"><p class="ttitle">${esc(r.titre)}</p><ol class="passages">${items}</ol></div>`;
}

/** Choix mélangés : { choices, correct }. */
export function mix(rng, good, bad) {
  const choices = shuffle(rng, [good, ...bad]);
  return { choices, correct: [choices.indexOf(good)] };
}

/** Repère un groupe de mots dans une phrase → { s, a, b } (ou lève une erreur, vue par les tests). */
export function locate(t, s, words, o = 0) {
  const r = findWords(t.phrases[s], words, o);
  if (!r) throw new Error(`${t.id} : « ${words} » introuvable dans la phrase ${s + 1}`);
  return { s, a: r[0], b: r[1] };
}

/** Jetons cliquables de tout le texte : [{ w, word, sp, s, a, b }]. */
export function textTokens(t) {
  const out = [];
  t.phrases.forEach((p, s) => tokenize(p).forEach((tk, j) => out.push({ ...tk, s, sp: j === 0 ? s > 0 : tk.sp })));
  return out;
}
/** Indices des jetons compris dans la zone { s, a, b }. */
export const tokensIn = (toks, z) => toks.map((tk, k) => (tk.s === z.s && tk.word && tk.a >= z.a && tk.b <= z.b ? k : -1)).filter((k) => k >= 0);

export const quote = (s) => `« ${String(s).replace(/'/g, '’')} »`;

/** Extrait d'un tapuscrit : paragraphes, phrases numérotées à la suite, « […] » pour un passage coupé. */
export function extraitHtml(x, oeuvre, { marks = [], title = true } = {}) {
  let n = 0;
  const body = x.paras.map((p) => {
    if (!p) return '<p class="tgap" aria-label="passage coupé">[…]</p>';
    return `<p class="tpara">${p.map((s) => { n++; const ms = marks.filter((m) => m.s === n - 1); let h = esc(s); for (const m of ms) h = h.replace(esc(m.t), `<mark class="cible">${esc(m.t)}</mark>`); return `<span class="ph"><span class="pn" aria-hidden="true">${n}</span><span class="sr-only">Phrase ${n} : </span>${h}</span>`; }).join(' ')}</p>`;
  }).join('');
  const ep = x.n ? ` — épisode ${x.n}` : '';
  return `<div class="texte extrait">${title ? `<p class="ttitle">${esc(oeuvre.titre)}${ep} <span class="tx-kind">(extrait)</span></p>` : ''}${body}</div>`;
}
export const extraitCredit = (x, o) => `Extrait : ${esc(o.auteur)}, ${esc(o.ref)}.`;
