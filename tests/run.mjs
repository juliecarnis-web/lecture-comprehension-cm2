// Tests : node tests/run.mjs  (ou npm test)
// 1. Corpus : chaque récit, mot et reprise est cohérent avec son texte (relu ici, sans passer par les générateurs).
// 2. Chaque exercice possible : une seule bonne réponse, acceptée ; une mauvaise réponse refusée ; justification présente dans le texte.
// 3. QCM de la leçon : 4 options distinctes, une seule bonne réponse, explication non vide.
// 4. Contenus des notions, images des slides, séances (S'entraîner, TNI multi-niveaux), nombre d'exercices par notion.
import { readFileSync, existsSync } from 'node:fs';
import { RECITS, MOTS, REPRISES } from '../public/js/content/textes.js';
import { GENS, check, makeExercise, makeModel, counts, poolOf } from '../public/js/gen/index.js';
import { EXTRAITS, EPISODES, QUESTIONS as CQ, OEUVRES } from '../public/js/content/corpus.js';
import { countWords, BANDS } from '../public/js/lib.js';
import { createHash } from 'node:crypto';
import { QCM, buildConcept, buildConceptSet } from '../public/js/content/qcm.js';
import { NOTIONS, READY } from '../public/js/content/notions.js';
import { buildGroups, buildSession } from '../public/js/session.js';
import { createRng, findWords, tokenize } from '../public/js/lib.js';
import { ETAPES, SURE } from '../public/js/gen/n01.js';
import { extraitOf } from '../public/js/gen/corpus.js';
import { ARCHI, MACON } from '../public/js/content/textes.js';
import { wordAt } from '../public/js/gen/n02.js';
import { parseSelection } from '../public/js/prof.js';

let failures = 0, total = 0;
const fail = (where, msg) => { failures++; if (failures < 40) console.error(`✗ ${where} — ${msg}`); };
const ok = (cond, where, msg) => { total++; if (!cond) fail(where, msg); };
const strip = (s) => String(s).replace(/<[^>]+>/g, '').trim();

// ───── 1. Corpus ─────
const ORDER = ['si', 'ep', 'per', 'res', 'sf'];
for (const r of RECITS) {
  const w = `récit ${r.id}`;
  ok(Object.keys(r.passages).sort().join('') === 'ABCDE', w, 'il faut 5 passages A à E');
  ok(Object.values(r.passages).every((p) => p.length > 40), w, 'passage vide ou trop court');
  ok([...r.ordre].sort().join('') === 'ABCDE', w, `ordre « ${r.ordre} » invalide`);
  ok(Object.keys(r.etapes).sort().join('') === 'ABCDE' && Object.values(r.etapes).every((e) => ETAPES[e]), w, 'étapes invalides');
  ok(r.etapes[r.ordre[0]] === 'si', w, 'le premier passage doit être la situation initiale');
  ok(r.doute.every((L) => r.etapes[L]), w, 'passage « doute » inconnu');
  // les étapes sûres respectent l'ordre du schéma narratif
  const sure = [...r.ordre].filter((L) => !r.doute.includes(L)).map((L) => ORDER.indexOf(r.etapes[L]));
  ok(sure.every((v, i) => !i || v >= sure[i - 1]), w, `étapes sûres dans le désordre (${sure})`);
  ok(r.titre && r.src, w, 'titre ou source manquant');
  if (!r.doute.length) ok(new Set(Object.values(r.etapes)).size === 5, w, 'les 5 étapes doivent être présentes une fois chacune');
  ok(!r.doute.length, w, 'toutes les étapes doivent être nettes (décision du 02/12)');
}
for (const m of MOTS) {
  const w = `mot ${m.id} (${m.mot})`;
  ok(m.phrases.some((p) => findWords(p, m.mot)), w, 'le mot n\'est pas dans le texte');
  ok(m.indices.length && m.indices.every((i) => Number.isInteger(i) && m.phrases[i]) && new Set(m.indices).size === m.indices.length, w, 'indices invalides');
  ok(m.pieges.length === 3 && new Set([m.sens, ...m.pieges]).size === 4, w, 'il faut 3 pièges distincts du sens');
  ok(m.emploi.length === 4 && new Set(m.emploi).size === 4, w, 'il faut 4 phrases d\'emploi distinctes');
  ok(m.emploi.every((e) => e.toLowerCase().includes(m.mot.toLowerCase())), w, 'chaque phrase d\'emploi doit contenir le mot');
  ok(!m.verif.includes(m.mot) && m.verif.length > 10, w, 'la phrase de vérification doit remplacer le mot');
  ok(m.phrases.every((p) => /[.!?»…]$/.test(p)), w, 'phrase sans ponctuation finale');
}
for (const r of REPRISES) {
  const w = `reprises ${r.id}`;
  const heads = new Map();
  for (const p of r.persos) {
    ok(p.m.some((x) => x.k === 'nom'), w, `${p.nom} : aucune mention « nom »`);
    for (const x of p.m) {
      const z = findWords(r.phrases[x.s] || '', x.t, x.o || 0);
      ok(!!z, w, `« ${x.t} » introuvable phrase ${x.s + 1}`);
      if (!z) continue;
      const toks = tokenize(r.phrases[x.s]).filter((t) => t.word && t.a >= z[0] && t.b <= z[1]);
      const h = toks.find((t) => t.w === x.h);
      ok(!!h, w, `noyau « ${x.h} » absent de « ${x.t} »`);
      if (h) { const key = `${x.s}:${h.a}`; ok(!heads.has(key), w, `« ${x.h} » (phrase ${x.s + 1}) attribué à deux personnages`); heads.set(key, p.nom); }
      ok(['nom', 'gn', 'pro'].includes(x.k), w, `type « ${x.k} » inconnu`);
    }
    for (const o of p.opt) ok(!!findWords(r.phrases[o.s] || '', o.t, o.o || 0), w, `mot facultatif « ${o.t} » introuvable phrase ${o.s + 1}`);
  }
  const noms = r.persos.map((p) => p.nom);
  ok(new Set([...noms, ...r.autres]).size === noms.length + r.autres.length, w, 'un piège extérieur porte le nom d\'un personnage');
}
// Notion 4 : événements et liens
for (const t of ARCHI) {
  const w = `architecte ${t.id}`;
  ok(t.ev.length === 5 && new Set(t.ev).size === 5, w, '5 événements distincts attendus');
  for (const l of t.liens) {
    ok(['cause', 'csq'].includes(l.type) && l.bad.length === 3 && new Set([l.ok, ...l.bad]).size === 4, w, `lien « ${l.q} » : 4 propositions distinctes`);
    ok(l.s.length && l.s.every((i) => t.phrases[i]), w, `lien « ${l.q} » : phrase-preuve inexistante`);
    if (l.conn) ok(l.s.some((i) => t.phrases[i].toLowerCase().includes(l.conn.toLowerCase())), w, `mot de liaison « ${l.conn} » absent des phrases-preuves`);
  }
}
// Notion 5 : vraie situation, évolution, résumé, preuve
for (const t of MACON) {
  const w = `maçon ${t.id}`;
  for (const k of ['vrai', 'evol', 'resume']) ok(t[k].bad.length === 3 && new Set([t[k].ok, ...t[k].bad]).size === 4, w, `${k} : 4 propositions distinctes`);
  ok(t.preuve.length && t.preuve.every((i) => t.phrases[i]), w, 'phrase-preuve inexistante');
  ok(t.preuve[0] >= t.phrases.length / 2, w, 'la phrase qui révèle la vraie situation devrait être dans la seconde moitié du texte');
  ok(t.paras.flat().length === t.phrases.length, w, 'paragraphes et phrases incohérents');
}
ok(MACON.find((t) => t.ex === '45').phrases.at(-1).startsWith('Madame Bidouille'), 'maçon c45', 'correction « Madame Bidouille » absente');
// Correction de la classe : exercice 22
ok(REPRISES.find((r) => r.ex === '22').phrases[3].includes('l’aîné félicita son cadet'), 'reprises c22', 'correction « l’aîné » absente');
// Notion 3 niveau 3 : tout le groupe est exigé
for (const ex of GENS['2'].all().filter((e) => e.kind === 'pick')) {
  const words = (t) => ex.pick.correct.map((k) => ex.pick.toks[k].w).join(' ');
  ok(ex.pick.correct.length >= ex.pick.groups, ex.key, 'il faut au moins un mot par groupe');
  if (ex.key.includes('c20|le grand-père')) ok(/Le vieil homme/.test(words()), ex.key, `« Le vieil homme » doit être exigé en entier (${words()})`);
}

// ───── 1 bis. Extraits des tapuscrits ─────
const norm = (t) => String(t).toLowerCase().replace(/['’]/g, '’').replace(/\s+/g, ' ').replace(/…/g, '...').trim();
const usedBy = {};
for (const x of EXTRAITS) {
  const w = `extrait ${x.id}`;
  ok(OEUVRES[x.oeuvre], w, 'œuvre inconnue');
  const sents = x.paras.filter(Boolean).flat();
  ok(x.paras[0] && x.paras.at(-1) && sents.length, w, 'extrait vide ou commençant par « […] »');
  ok(countWords(sents) === x.words, w, `nombre de mots faux (${countWords(sents)} ≠ ${x.words})`);
  const ep = `${x.oeuvre}${x.ep}`;
  usedBy[ep] = (usedBy[ep] || 0) + x.words;
}
for (const [ep, e] of Object.entries(EPISODES)) {
  ok((usedBy[ep] || 0) === e.used, `épisode ${ep}`, `mots utilisés incohérents (${usedBy[ep]} / ${e.used})`);
  const max = e.total > 1000 ? Math.floor(e.total / 2) : Math.floor(e.total / 3);
  ok(e.max === max, `épisode ${ep}`, `plafond incohérent (${e.max} ≠ ${max})`);
  ok((usedBy[ep] || 0) <= max, `épisode ${ep}`, `les extraits dépassent ${e.total > 1000 ? 'la moitié' : 'le tiers'} de l’épisode (${usedBy[ep]} mots sur ${e.total})`);
}
for (const q of CQ) {
  const w = `question ${q.id}`, x = q.x.split('+').every((k) => EXTRAITS.some((e) => e.id === k)) ? extraitOf(q.x) : null;
  ok(!q.x.includes('+') || new Set(q.x.split('+').map((k) => k.replace(/[a-z]$/, ''))).size === 1, w, 'extraits réunis de deux épisodes différents');
  ok(!!x, w, 'extrait introuvable');
  if (!x) continue;
  ok(q.bad.length === 3 && new Set([q.ok, ...q.bad].map(norm)).size === 4, w, '4 propositions distinctes attendues');
  ok(Object.keys(GENS).includes(q.notion) && [1, 2].includes(q.level), w, 'notion ou niveau invalide');
  const text = norm(x.paras.filter(Boolean).flat().join(' '));
  // chaque citation de l'énoncé (« … » de 3 mots ou plus) doit se trouver dans l'extrait
  for (const m of q.q.matchAll(/«\s*([^»]+?)\s*»/g)) {
    for (const part of m[1].split(/\[…\]|\[\.\.\.\]/)) {
      const c = norm(part).replace(/^[–-]\s*/, '').replace(/[.…]+$/, '');
      // (le QCM remplace parfois un pronom par le nom du personnage : on tolère un 1er mot différent)
      if (c.split(' ').length >= 3) ok(text.includes(c) || text.includes(c.split(' ').slice(1).join(' ')), w, `citation absente de l’extrait : « ${c} »`);
    }
  }
  const nph = x.paras.filter(Boolean).flat().length;
  for (const m of q.q.matchAll(/phrase (\d+)/g)) ok(Number(m[1]) <= nph, w, `phrase ${m[1]} inexistante (${nph} phrases)`);
  for (const m of (q.info || '').matchAll(/Phrase (\d+)/g)) ok(Number(m[1]) <= nph, w, `indice : phrase ${m[1]} inexistante`);
}
ok(CQ.length >= 90, 'corpus', `au moins 90 questions sur les extraits (${CQ.length})`);

// ───── 2. Tous les exercices possibles ─────
const perNotion = {};
for (const [id, G] of Object.entries(GENS)) {
  const all = G.all();
  perNotion[id] = counts(id);
  const keys = new Set();
  for (const ex of all) {
    const w = `${ex.key}`;
    ok(!keys.has(ex.key), w, 'clé en double'); keys.add(ex.key);
    ok(ex.notion === id && [1, 2, 3].includes(ex.level), w, 'notion ou niveau invalide');
    ok(ex.instr && ex.solution?.length === 4 && ex.solution.every((s) => strip(s).length > 5), w, 'consigne ou méthode en 4 étapes manquante');
    ok(ex.answerHtml && strip(ex.answerHtml).length, w, 'réponse vide');
    ok(ex.src && ex.qPlain, w, 'source ou énoncé texte manquant');
    ok(ex.texte || ex.kind === 'pick' || (id === '1' && ex.level === 3), w, 'texte support manquant');
    if (ex.kind === 'choice') {
      ok(ex.choices.length >= 4 && new Set(ex.choices.map(strip)).size === ex.choices.length, w, `choix en double ou trop peu de choix (${ex.choices.length})`);
      ok(ex.correct.length === 1 && ex.choices[ex.correct[0]] !== undefined, w, 'il faut une seule bonne réponse');
      ok(check(ex, ex.correct[0]).ok, w, 'bonne réponse refusée');
      ok(ex.choices.every((_, i) => i === ex.correct[0] || !check(ex, i).ok), w, 'une mauvaise réponse est acceptée');
      if (id !== '0') ok(ex.choices.length === 4, w, 'il faut 4 propositions');
    } else if (ex.kind === 'pick') {
      const P = ex.pick;
      ok(P.correct.length && P.correct.every((k) => P.toks[k]), w, 'mots à trouver invalides');
      ok(check(ex, P.correct).ok, w, 'bonne réponse refusée');
      const wrong = P.toks.findIndex((t, k) => t.word && !P.correct.includes(k) && !(P.optional || []).includes(k) && !(P.accept || []).includes(k));
      if (wrong >= 0) ok(!check(ex, P.mode === 'preuve' ? [wrong] : [...P.correct, wrong]).ok, w, 'un mauvais clic est accepté');
      if (P.mode === 'reprise') ok(P.correct.every((k) => !(P.optional || []).includes(k)), w, 'mot à la fois exigé et facultatif');
    } else if (ex.kind === 'order') {
      ok(check(ex, ex.order).ok && !check(ex, [...ex.order].reverse()).ok, w, 'ordre mal vérifié');
      ok(!check(ex, ex.order.slice(0, 3)).valid, w, 'un ordre incomplet doit être refusé');
    } else fail(w, `type inconnu ${ex.kind}`);
  }
  // justification dans le texte
  if (id === '0') for (const ex of all.filter((e) => e.key.startsWith('0|etape'))) {
    const r = RECITS.find((x) => x.id === ex.tkey), L = ex.key.split('|')[3];
    ok(!r.doute.includes(L), ex.key, 'passage douteux utilisé pour « quelle étape »');
    ok(SURE(r).includes(L), ex.key, 'étape non sûre');
  }
  if (id === '1') for (const m of MOTS) { const at = wordAt(m); ok(at && m.indices.length, `mot ${m.id}`, 'aucune phrase-preuve'); }
  if (id === '2') for (const ex of all.filter((e) => e.kind === 'choice' && !e.corpus)) {
    const [, , rid, s, t] = ex.key.split('|');
    ok(ex.q.includes(`phrase ${Number(s) + 1}`), ex.key, 'la question doit citer la phrase');
    ok(REPRISES.find((r) => r.id === rid).phrases[s].includes(t), ex.key, 'mot cité absent de la phrase');
  }
  // exemples guidés + tirages au hasard
  const m = makeModel(id);
  ok(m.solution.length === 4 && check(m, m.correct[0]).ok, `exemple guidé ${id}`, 'exemple invalide');
  const rng = createRng(7);
  for (let i = 0; i < 600; i++) {
    const lv = 1 + (i % 3), ex = makeExercise(id, lv, rng);
    ok(ex.level === lv && ex.notion === id, `tirage ${id}`, `niveau ${lv} attendu, ${ex.level} obtenu`);
    if (ex.kind === 'choice') ok(check(ex, ex.correct[0]).ok, `tirage ${ex.key}`, 'bonne réponse refusée');
  }
}

// ───── 3. QCM de la leçon ─────
for (const [id, list] of Object.entries(QCM)) {
  list.forEach(([q, good, bad, why], i) => {
    const w = `QCM ${id}#${i + 1}`;
    ok(q && good && why && strip(why).length > 5, w, 'question, réponse ou explication vide');
    ok(bad.length === 3 && new Set([good, ...bad]).size === 4, w, '4 options distinctes attendues');
    const ex = buildConcept(id, i, createRng(i));
    ok(ex.choices.length === 4 && ex.correct.length === 1 && ex.choices[ex.correct[0]] === good, w, 'une seule bonne réponse');
  });
  ok(list.length >= 40, `QCM ${id}`, `au moins 40 questions (${list.length})`);
}
{
  // Les 10 premières questions de chaque chapitre = la version en ligne du 10/12, inchangées et dans le même ordre.
  // (empreinte des questions seules, chapitre après chapitre : les codes des chapitres sont passés de 01-08 à 0-7 en décembre 2026)
  const first = Object.values(QCM).map((v) => v.slice(0, 10));
  ok(Object.keys(QCM).join(',') === '0,1,2,3,4,5,6,7' && createHash('sha256').update(JSON.stringify(first)).digest('hex') === '8e8c619356ac7848cc2b526050f9b1d1e64f073a872634660a4202bff15b3a04', 'QCM', 'questions existantes modifiées, déplacées ou supprimées');
  // Deux textes « identiques » si seuls changent la casse, les espaces, la ponctuation ou l'apostrophe.
  const same = (t) => strip(t).normalize('NFC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '');
  const words = (t) => strip(t).split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
  const STOP = new Set('le la les l un une des de du d a au aux et ou en dans sur je j me m tu il elle ils elles on se s ce c est qu que qui quoi quel quelle quels quelles pour par avec sans ne pas n plus mot mots y t son sa ses leur cette cet ces'.split(' '));
  const bag = (t) => new Set(strip(t).toLowerCase().replace(/’/g, "'").normalize('NFD').replace(/\p{Mn}/gu, '').match(/[a-z0-9]+/g)?.filter((w) => !STOP.has(w)) || []);
  const jac = (a, b) => { let n = 0; for (const x of a) if (b.has(x)) n++; return n / Math.max(1, a.size + b.size - n); };
  const all = [];
  for (const [id, list] of Object.entries(QCM)) list.forEach(([q, good, bad, why], i) => {
    const w = `QCM ${id}-${String(i + 1).padStart(2, '0')}`;
    all.push({ w, q, good, bad, isNew: i >= 10, bq: bag(q), bt: bag([q, good, ...bad].join(' ')) });
    ok(new Set([good, ...bad].map(same)).size === 4, w, 'deux propositions identiques (casse, espaces, ponctuation ou apostrophe mises à part)');
    if (i < 10) return; // typographie et longueur : vérifiées sur les nouvelles questions
    for (const t of [q, good, ...bad, why]) {
      ok(!/'/.test(t), w, `apostrophe droite : ${strip(t)}`);
      ok(!/[^  ][?!:;]/.test(strip(t).replace(/^[?!:;]/, '')), w, `espace insécable manquante avant ? ! : ; — ${strip(t)}`);
      ok(!/«[^  ]/.test(t) && !/[^  ]»/.test(t), w, `espace insécable manquante dans les guillemets — ${strip(t)}`);
    }
    // Phrases (exemples entre guillemets, propositions rédigées) : majuscule et point final.
    for (const m of strip(q).matchAll(/« (.+?) »/g)) {
      if (/^\p{Lu}/u.test(m[1]) && words(m[1]) >= 4) ok(/[.!?…”]$/.test(m[1]), w, `exemple sans point final : ${m[1]}`);
    }
    for (const o of [good, ...bad]) {
      if (/^(Parce|Pour que|Oui|Non|Je |J’|Il |Elle |Ils |Elles |On |C’est|Ce |Cela)/.test(o)) ok(/[.!?…»]$/.test(o), w, `phrase sans point final : ${o}`);
    }
    ok(words(q) <= 45, w, `énoncé trop long (${words(q)} mots)`);
    for (const o of [good, ...bad]) ok(words(o) <= 18, w, `proposition trop longue (${words(o)} mots) : ${o}`);
  });
  // Aucune question en double, ni presque identique (même exemple à un mot près, même formulation), dans toute la banque.
  const seen = new Map();
  for (const a of all) { const k = same(a.q) + '|' + same(a.good); ok(!seen.has(k), a.w, `question en double avec ${seen.get(k)}`); seen.set(k, a.w); }
  for (let i = 0; i < all.length; i++) for (let j = i + 1; j < all.length; j++) {
    const a = all[i], b = all[j];
    const st = jac(a.bt, b.bt), sq = jac(a.bq, b.bq);
    ok(st < 0.65 && !(sq >= 0.8 && Math.min(a.bq.size, b.bq.size) >= 4), a.w, `question trop proche de ${b.w} (${st.toFixed(2)} / ${sq.toFixed(2)})`);
  }
}
{
  // Chapitres numérotés comme le manuel : codes = numéros affichés = 0 à 7 ; anciens codes (01 à 08) reconnus.
  const { ANCIENS, codeDe } = await import('../public/js/content/notions.js');
  ok(NOTIONS.map((n) => `${n.id}:${n.n}`).join(',') === '0:0,1:1,2:2,3:3,4:4,5:5,6:6,7:7', 'chapitres', 'codes et numéros affichés : 0 à 7, comme le manuel');
  ok(Object.entries(ANCIENS).map(([a, b]) => a + '>' + b).join(',') === '01>0,02>1,03>2,04>3,05>4,06>5,07>6,08>7' && codeDe('04') === '3' && codeDe('3') === '3', 'chapitres', 'anciens codes 01 à 08 → 0 à 7');
  ok(Object.keys(GENS).join(',') === '0,1,2,3,4,5,6,7', 'chapitres', 'générateurs rangés sous les nouveaux codes');
  ok([...EXTRAITS, ...CQ].every((x) => !('notion' in x) || /^[0-7]$/.test(x.notion)), 'chapitres', 'corpus : codes de chapitre 0 à 7');
  // Progression enregistrée avant le changement : convertie une seule fois, sans rien perdre.
  const mem = { 'cm2-comprehension-v1': JSON.stringify({ notions: { '01': { level: 3, hist: [1, 1], learned: true }, '04': { level: 2, hist: [0], learned: false, concept: [1] } },
    prefs: { learnSel: ['01', '04'], reviseSel: ['08'], trainSel: ['02'], classCfg: { ids: ['06', '07'], count: 12 }, trainCount: 15 } }) };
  const avant = globalThis.localStorage;
  globalThis.localStorage = { getItem: (k) => mem[k] ?? null, setItem: (k, v) => { mem[k] = v; }, removeItem: (k) => { delete mem[k]; } };
  const S = await import('../public/js/store.js?migration');
  ok(S.level('0') === 3 && S.stats('0').learned && S.stats('3').hist.join() === '0' && S.level('3') === 2, 'progression', 'ancienne progression retrouvée sous les nouveaux codes');
  ok(S.getPref('learnSel').join() === '0,3' && S.getPref('reviseSel').join() === '7' && S.getPref('trainSel').join() === '1' && S.getPref('classCfg').ids.join() === '5,6' && S.getPref('classCfg').count === 12 && S.getPref('trainCount') === 15, 'progression', 'anciens choix convertis, autres réglages intacts');
  const apres = JSON.parse(mem['cm2-comprehension-v1']);
  ok(apres.v === 2 && !Object.keys(apres.notions).some((k) => k.length === 2), 'progression', 'conversion enregistrée une fois pour toutes');
  globalThis.localStorage = avant;
}
ok(buildConceptSet({ ids: Object.keys(QCM), count: 20, rng: createRng(3) }).length === 20, 'QCM', 'série de 20');

// ───── 4. Notions, slides, séances ─────
for (const n of READY) {
  ok(n.retiens.points.length >= 3 && n.retiens.idea && n.retiens.traps.length, `notion ${n.id}`, 'leçon incomplète');
  ok(n.procedure.length === 4, `notion ${n.id}`, 'méthode en 4 étapes attendue');
  for (const st of n.procedure) for (const v of st.viz || []) {
    const src = v.html.match(/src="([^"]+)"/)?.[1];
    if (src) ok(existsSync(new URL(`../public/${src}`, import.meta.url)), `notion ${n.id}`, `image absente ${src}`);
  }
  ok(GENS[n.id] && QCM[n.id], `notion ${n.id}`, 'générateur ou QCM manquant');
}
ok(NOTIONS.length === 8, 'progression', '8 notions attendues');
ok(READY.length === Object.keys(GENS).length, 'progression', 'chaque notion prête a son générateur');
for (let i = 0; i < 40; i++) {
  const g = buildGroups({ ids: Object.keys(GENS), count: 6, levels: [1, 2, 3], rng: createRng(i) });
  for (const grp of g) {
    ok(grp.cards.length === 3 && grp.cards.map((c) => c.level).join('') === '123', 'séance TNI', 'niveaux 1, 2, 3 côte à côte attendus');
    ok(new Set(grp.cards.map((c) => c.tkey)).size === 1, 'séance TNI', `même texte attendu pour les 3 niveaux (${grp.cards.map((c) => c.tkey)})`);
  }
  ok(buildSession({ ids: Object.keys(GENS), count: 15, level: 'mix', rng: createRng(i) }).length === 15, 'séance', '15 exercices');
}

// ───── Espace enseignant : données privées (prive/, absentes du dépôt public) et fichiers chiffrés (public/prof/)
ok(/^prive\/$/m.test(readFileSync(new URL('../.gitignore', import.meta.url), 'utf8')), '.gitignore', 'le dossier prive/ doit être ignoré par git');
if (existsSync(new URL('../prive/exercices.mjs', import.meta.url))) {
  const { EXERCICES: EX, CHAPITRES: CH } = await import('../prive/exercices.mjs');
  const strip = (h) => h.replace(/<[^>]+>/g, '');
  ok(new Set(EX.map((e) => e.n)).size === EX.length, 'exercices du manuel', 'numéros en double');
  ok(Object.keys(CH).join() === '0,1,2,3,4,5,6,7' && Object.values(CH).every((c) => c.titre && c.consigne), 'chapitres du manuel', '8 chapitres (0 à 7) avec titre et consigne');
  for (const e of EX) {
    const w = `manuel ${e.n}`;
    ok(/^[0-7][0-9]$/.test(e.n) && CH[e.n[0]], w, 'numéro ou chapitre');
    ok((e.texte && strip(e.texte).length > 40) || e.img, w, 'support absent');
    for (const f of [e.banner, e.img].filter(Boolean)) ok(existsSync(new URL(`../prive/img/${f}`, import.meta.url)), w, `image ${f} absente de prive/img/`);
    ok(e.items.length > 0 && e.items.every((it) => strip(it.q).length > 1 && strip(it.c).length > 1), w, 'chaque question doit avoir sa correction');
    if (e.n[0] === '0') {
      const L = [...e.texte.matchAll(/<b class="pl">([A-E])<\/b>/g)].map((m) => m[1]).join('');
      const ord = e.items[0].c.replace(/[^A-E]/g, '');
      ok(L === 'ABCDE' && [...ord].sort().join('') === 'ABCDE', w, `passages A à E et ordre complet (${ord})`);
      ok([...'ABCDE'].every((x) => e.items[1].c.includes(`<b>${x}</b>`) && e.items[2].c.includes(`(${x})`)), w, 'étape et résumé pour chaque passage');
    }
    if (e.n[0] === '1') {
      const mots = [...e.texte.matchAll(/<b class="mot">(.+?)<\/b>/g)].map((m) => m[1]);
      ok(mots.length === 1 && e.items[0].q.includes(mots[0]) && /<mark class="ind">/.test(e.texte), w, 'un mot en gras (celui de la question) et des indices surlignés');
      ok(/« .+ »/.test(e.items[1].c) && [...e.items[1].c.matchAll(/« (.+?) »/g)].every((m) => strip(e.texte).replace(/'/g, '’').includes(m[1].replace(/…/g, '').trim().split(' (')[0].slice(0, 25))), w, 'l’indice cité doit être dans le texte');
    }
    if (e.n[0] === '2') {
      const marks = [...e.texte.matchAll(/<mark class="ref" data-r="(\d)">(.+?)<\/mark>/g)];
      ok(marks.length === e.items.length && marks.every((m, k) => e.items[k].q === `« ${m[2]} »` && e.items[k].r === Number(m[1])), w, 'une question par mot surligné, dans l’ordre du texte');
    }
  }
  // Le manuel complet : 80 exercices (00 à 79), 10 par chapitre.
  ok(EX.length === 80 && [...'01234567'].every((c) => EX.filter((e) => e.n[0] === c).length === 10), 'exercices du manuel', `80 exercices attendus, 10 par chapitre (${EX.length})`);
  for (const e of EX) {
    const w = `manuel ${e.n}`;
    if ('3457'.includes(e.n[0])) ok(e.texte && e.items.length === 2, w, 'texte du manuel et 2 questions');
    if (e.n[0] === '5') ok(e.img && /Illustration [1-4]/.test(e.items[1].c), w, 'les 4 illustrations et la justification');
    if (e.n[0] === '6') ok(e.img && e.bd && !e.texte, w, 'bande dessinée (image privée) sans texte');
    // Banque d'exercices : le verso « cahier » contient seulement ce que l'élève écrit.
    ok(Array.isArray(e.cahier) && e.cahier.length && e.cahier.every((l) => l.h && l.h.replace(/<[^>]+>/g, '').trim()), w, 'verso BEX (cahier) vide');
    ok(e.cahier.every((l) => !/<i>|Remarque|on accepte|Dans le manuel|voir la remarque/i.test(l.h)), w, 'verso BEX : pas de remarque pour l’enseignant');
  }
  const sel = parseSelection('00, 13 25 ; 20-21 ch1 99 x 45', EX);
  ok(JSON.stringify(sel.list) === JSON.stringify(['00', '13', '25', '20', '21', '10', '11', '12', '14', '15', '16', '17', '18', '19', '45']) && sel.unknown.join() === '99,x' && !sel.later.length, 'sélection', `lecture de « 00, 13 25 ; 20-21 ch1 99 x 45 » : ${JSON.stringify(sel)}`);
  const s2 = parseSelection('00, 13, 25', EX);
  ok(s2.list.join() === '00,13,25' && !s2.unknown.length, 'sélection', 'lecture de « 00, 13, 25 »');
}
for (const f of ['exos.bin', 'manuel.bin', 'cle.json']) {
  const u = new URL(`../public/prof/${f}`, import.meta.url);
  if (!existsSync(u)) continue;
  const head = readFileSync(u).subarray(0, 6000).toString('latin1');
  ok(!/%PDF|Consigne|consigne|COMPR|surlign|Jack|<mark/.test(head), `public/prof/${f}`, 'fichier publié en clair : il doit être chiffré');
}
const pub = readFileSync(new URL('../public/index.html', import.meta.url), 'utf8');
ok(pub.includes('href="#prof"'), 'index.html', 'lien « Espace enseignant » en bas de page');
{ // Banque d'exercices : police cursive intégrée, page paysage, Seyès en SVG.
  const css = readFileSync(new URL('../public/css/style.css', import.meta.url), 'utf8'), pj = readFileSync(new URL('../public/js/prof.js', import.meta.url), 'utf8');
  ok(css.includes("--f-title: 'Playwrite FR Moderne'") && pub.includes('Playwrite+FR+Moderne'), 'style.css', 'police cursive Playwrite FR Moderne pour les titres et le verso de la BEX');
  ok(pj.includes('@page { size: A4 landscape; margin: 0; }') && pj.includes('<rect width=') && pj.includes('fill="#ffffff"'), 'prof.js', 'BEX : page paysage et Seyès en SVG à fond blanc');
  ok(/const ZOOMS = \[4,/.test(pj) && pj.includes('Lecture-Compréhension : ${esc(chap(ex).titre)} (${ex.n})'), 'prof.js', 'BEX : verso agrandi jusqu’à ×4 et titre de la leçon');
}

const html = readFileSync(new URL('../public/index.html', import.meta.url), 'utf8');
ok(html.includes('Lecture-compréhension CM2') && html.includes('#c4520a'), 'index.html', 'titre ou couleur');

// ───── Longueur des textes ─────
for (const id of Object.keys(GENS)) {
  ok(poolOf(id).every((e) => e.anyLen || (Number.isFinite(e.words) && e.words > 0 && e.band)), `longueur ${id}`, 'chaque exercice doit connaître la longueur de son texte');
  for (const b of BANDS) for (let i = 0; i < 30; i++) { const e = makeExercise(id, 1 + (i % 3), createRng(i), { len: b.id }); ok(e && e.notion === id, `longueur ${id}/${b.id}`, 'aucun exercice'); }
}
console.log('\nExercices différents par notion et par longueur (niveau 1 / 2 / 3) :');
for (const id of Object.keys(GENS)) console.log(`  ${id}  ` + ['toutes', ...BANDS.map((b) => b.id)].map((l) => `${l} ${counts(id, l).join('/')}`).join(' · '));
console.log(`  Extraits des tapuscrits : ${EXTRAITS.length} extraits, ${CQ.length} questions.`);
console.log('\nExercices différents par notion (niveau 1 / 2 / 3) :');
for (const [id, c] of Object.entries(perNotion)) console.log(`  ${id}  ${c.join(' / ')}  (total ${c.reduce((a, b) => a + b, 0)}) · QCM : ${QCM[id].length}`);
console.log(`\n${failures ? '✗' : '✓'} ${total} contrôles, ${failures} échec(s).`);
process.exit(failures ? 1 : 0);
