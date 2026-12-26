// Progression de l'élève : stockée UNIQUEMENT dans le navigateur (localStorage).
// Aucune donnée personnelle, aucun compte, rien n'est envoyé.
const KEY = 'cm2-comprehension-v1'; // propre à cette application (orthographe, étude de la langue et calcul mental ont leur propre clé)

function load() {
  try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; }
}
let data = migrer(load());

/** Décembre 2026 : les chapitres passent des codes 01 à 08 aux codes 0 à 7 (ceux du manuel).
 *  La progression et les choix enregistrés avant le changement sont convertis une fois, au premier lancement. */
function migrer(d) {
  if (d.v >= 2) return d;
  const neuf = (c) => (/^0[1-8]$/.test(c) ? String(Number(c) - 1) : c);
  if (d.notions) d.notions = Object.fromEntries(Object.entries(d.notions).map(([k, v]) => [neuf(k), v]));
  for (const k of ['learnSel', 'reviseSel', 'trainSel']) if (Array.isArray(d.prefs?.[k])) d.prefs[k] = d.prefs[k].map(neuf);
  if (Array.isArray(d.prefs?.classCfg?.ids)) d.prefs.classCfg.ids = d.prefs.classCfg.ids.map(neuf);
  d.v = 2;
  try { localStorage.setItem(KEY, JSON.stringify(d)); } catch { /* navigation privée */ }
  return d;
}
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(data)); } catch { /* navigation privée : on continue sans sauvegarde */ }
}

export function stats(id) {
  const n = data.notions?.[id] || {};
  return { level: n.level || 1, hist: n.hist || [], learned: !!n.learned };
}

function touch(id) {
  data.notions ??= {};
  data.notions[id] ??= { level: 1, hist: [], learned: false };
  return data.notions[id];
}

export function recordResult(id, ok) {
  const n = touch(id);
  n.hist.push(ok ? 1 : 0);
  if (n.hist.length > 20) n.hist.shift();
  save();
}

/** QCM de concepts : historique séparé de celui des procédures. */
export function recordConcept(id, ok) {
  const n = touch(id);
  n.concept ??= [];
  n.concept.push(ok ? 1 : 0);
  if (n.concept.length > 20) n.concept.shift();
  save();
}

export function setLearned(id) { touch(id).learned = true; save(); }

/** Après une série : monte ou descend le niveau selon la réussite. */
export function adjustLevel(id, ok, total) {
  if (total < 3) return;
  const n = touch(id), acc = ok / total;
  if (acc >= 0.8) n.level = Math.min(3, n.level + 1);
  else if (acc < 0.5) n.level = Math.max(1, n.level - 1);
  save();
}

export function level(id) { return stats(id).level; }

/** { label, cls } pour l'étiquette d'une notion. */
export function status(id, kind = 'proc') {
  const s = stats(id);
  const hist = kind === 'concept' ? data.notions?.[id]?.concept || [] : s.hist;
  const last = hist.slice(-10);
  if (!last.length) return kind === 'concept' ? { label: 'À réviser', cls: '' } : s.learned ? { label: 'Leçon vue', cls: 'doing' } : { label: 'À découvrir', cls: '' };
  const acc = last.reduce((a, b) => a + b, 0) / last.length;
  if (last.length >= 6 && acc >= 0.8) return { label: 'Solide', cls: 'solid' };
  if (last.length >= 4 && acc < 0.5) return { label: 'À revoir', cls: 'redo' };
  return { label: 'En cours', cls: 'doing' };
}

export function getPref(key, def) {
  const v = data.prefs?.[key];
  return v === undefined ? def : v;
}
export function setPref(key, value) {
  data.prefs ??= {};
  data.prefs[key] = value;
  save();
}

export function resetAll() { data = { v: 2 }; save(); }
