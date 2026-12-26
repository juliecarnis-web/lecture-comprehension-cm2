#!/usr/bin/env python3
"""Tests dans un vrai navigateur (Playwright) : les 4 modes, plusieurs tailles d'écran.

    python3 tests/e2e.py            (sert le dossier public/ sur un port local)

Vérifie : aucune erreur JavaScript, aucun débordement horizontal, chaque bonne réponse acceptée,
le clavier (Tab → focus visible, Entrée), et le contraste des textes principaux.
Prérequis : pip install playwright && playwright install chromium (ou Chrome installé).
"""
import functools, http.server, os, shutil, socketserver, sys, threading
from playwright.sync_api import sync_playwright

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'public')
PORT = 8766
SIZES = {'mobile': (390, 844), 'portable': (1280, 800), 'tni': (1920, 1080)}
errors, checks = [], [0]


def serve():
    class Quiet(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a):
            pass
    h = functools.partial(Quiet, directory=ROOT)
    socketserver.TCPServer.allow_reuse_address = True
    srv = socketserver.TCPServer(('127.0.0.1', PORT), h)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv


def ok(cond, where, msg):
    checks[0] += 1
    if not cond:
        errors.append(f'{where} : {msg}')
        print('  ✗', where, msg)


# Répond à l'exercice affiché (juste, ou faux si wrong=True) en lisant l'objet exercice attaché au DOM.
ANSWER_JS = r"""
([wrong]) => {
  const root = document.querySelector('.ex'); if (!root) return 'pas d\'exercice';
  const ex = root.__ex;
  if (ex.kind === 'order') {
    const seq = wrong ? [...ex.order].reverse() : ex.order;
    seq.forEach((L) => root.querySelector(`button.olet[data-l="${L}"]`).click()); root.querySelector('[data-validate]').click(); return ex.kind; }
  if (ex.kind === 'pick') {
    const ks = wrong ? [ex.pick.toks.findIndex((t, k) => t.word && !ex.pick.correct.includes(k) && !(ex.pick.optional || []).includes(k) && !(ex.pick.accept || []).includes(k))] : ex.pick.correct;
    ks.forEach((k) => root.querySelector(`button.tok[data-k="${k}"]`).click()); root.querySelector('[data-validate]').click(); return ex.kind; }
  const i = wrong ? ex.choices.findIndex((_, j) => !ex.correct.includes(j)) : ex.correct[0];
  const b = root.querySelector(`button.choice[data-i="${i}"]`); if (b.disabled) { root.querySelector(`button.choice[data-i="${ex.correct[0]}"]`).click(); } else b.click(); return ex.kind;
}"""


def nav(page, hash_):
    """Change d'écran (même si l'adresse est déjà la bonne)."""
    page.evaluate("(h) => { location.hash = '#accueil'; setTimeout(() => { location.hash = h; }, 30); }", hash_)
    page.wait_for_timeout(150)


READY = []


def select(page, ids, scope=''):
    for nid in [str(i) for i in range(8)]:
        if page.locator(f'{scope}.ncard[data-id="{nid}"]').count() == 0:
            continue
        on = page.locator(f'{scope}.ncard[data-id="{nid}"][aria-pressed="true"]').count() > 0
        if on != (nid in ids):
            page.click(f'{scope}.ncard[data-id="{nid}"]')


def no_overflow(page, where):
    w = page.evaluate('() => [document.documentElement.scrollWidth, window.innerWidth]')
    if w[0] > w[1] + 1:
        culprit = page.evaluate('''() => [...document.querySelectorAll('body *')].filter((e) => e.getBoundingClientRect().right > innerWidth + 1).map((e) => e.tagName + '.' + e.className + ' ' + Math.round(e.getBoundingClientRect().right) + ' ' + (e.textContent || '').slice(0, 40)).slice(-4).join(' | ')''')
        ok(False, where, f'débordement horizontal ({w[0]} px > {w[1]} px) : {culprit}')
    else:
        ok(True, where, '')


def answer_until_next(page, where, wrong=False):
    """Répond, puis clique sur « suivant » quand il apparaît."""
    kind = page.evaluate(ANSWER_JS, [wrong])
    if wrong:  # 2e essai éventuel (Apprendre : 2 essais) → bonne réponse
        if page.locator('[data-next]').count() == 0:
            page.evaluate(ANSWER_JS, [False])
    page.wait_for_selector('[data-next]', timeout=4000)
    fb = page.locator('.ex-fb .fb').first
    ok(fb.count() > 0, where, f'pas de retour après la réponse ({kind})')
    if not wrong:
        ok('ok' in (fb.get_attribute('class') or ''), where, f'bonne réponse refusée ({kind}) : {fb.inner_text()[:120]}')
    no_overflow(page, where)
    page.click('[data-next]')
    return kind


def flow_learn(page, size, nid):
    where = f'[{size}] Apprendre {nid}'
    nav(page, f'#apprendre?n={nid}')
    page.wait_for_selector('#go:not([disabled])')
    page.click('#go')
    page.wait_for_selector('.lesson')
    no_overflow(page, where + ' leçon')
    page.click('#next')
    for _ in range(4):
        no_overflow(page, where + ' méthode')
        page.click('#next')
    for _ in range(4):
        page.click('#step')
    no_overflow(page, where + ' exemple guidé')
    page.click('#next')
    kinds = set()
    for k in range(5):
        page.wait_for_selector('.ex')
        kinds.add(answer_until_next(page, f'{where} ex{k + 1}', wrong=(k == 2)))
    page.wait_for_selector('.score')
    ok(page.locator('.score').inner_text().endswith('/ 5'), where, 'bilan absent')
    return kinds


def flow_revise(page, size):
    where = f'[{size}] Réviser'
    nav(page, '#reviser')
    page.wait_for_selector('#go')
    select(page, tuple(READY))
    page.click('.chip[data-g="count"][data-v="10"]')
    page.click('#go')
    for k in range(10):
        page.wait_for_selector('.ex')
        answer_until_next(page, f'{where} q{k + 1}', wrong=(k % 4 == 1))
    page.wait_for_selector('.score')
    ok(page.locator('.why, .score').count() > 0, where, 'bilan absent')
    no_overflow(page, where + ' bilan')


def flow_train(page, size, level='mix', length='toutes'):
    where = f'[{size}] S\'entraîner (niveau {level}, textes {length})'
    nav(page, '#entrainer')
    page.wait_for_selector('#go')
    select(page, tuple(READY))
    page.click('.chip[data-g="count"][data-v="10"]')
    page.click(f'.chip[data-g="level"][data-v="{level}"]')
    page.click(f'.chip[data-g="len"][data-v="{length}"]')
    no_overflow(page, where + ' réglages')
    page.click('#go')
    for k in range(10):
        page.wait_for_selector('.ex')
        answer_until_next(page, f'{where} ex{k + 1}', wrong=(k in (1, 6)))
    page.wait_for_selector('#redo-wrong')
    page.click('#redo-wrong')
    page.wait_for_selector('.ex')
    answer_until_next(page, f'{where} refaire')


def flow_class(page, size, mode='calcul', levels=(1, 2, 3), length='toutes'):
    where = f'[{size}] En classe ({mode}, niveaux {levels}, textes {length})'
    nav(page, '#classe')
    page.wait_for_selector('#launch')
    select(page, tuple(READY), '#pk ')
    if page.locator(f'.chip[data-g="mode"][data-v="{mode}"]').count():
        page.click(f'.chip[data-g="mode"][data-v="{mode}"]')
    if mode != 'qcm':
        for lv in (1, 2, 3):
            on = page.locator(f'[data-lv="{lv}"][aria-pressed="true"]').count() > 0
            if on != (lv in levels):
                page.click(f'[data-lv="{lv}"]')
        if len(levels) > 1 and not page.locator('[data-t="side"]').is_checked():
            page.click('[data-t="side"]')
        page.click(f'.chip[data-g="len"][data-v="{length}"]')
    no_overflow(page, where + ' réglages')
    page.click('#launch')
    page.wait_for_selector('.flash')
    for k in range(6):
        no_overflow(page, f'{where} écran {k + 1}')
        if size == 'tni':  # le zoom doit remplir l'écran sans défilement vertical
            h = page.evaluate('() => [document.documentElement.scrollHeight, window.innerHeight]')
            ok(h[0] <= h[1] + 2, f'{where} écran {k + 1}', f'défilement vertical ({h[0]} > {h[1]})')
            inner = page.evaluate("() => { const m = document.querySelector('.fmain'); return [m.scrollHeight, m.clientHeight, getComputedStyle(m).getPropertyValue('--z')]; }")
            ok(inner[0] <= inner[1] + 2, f'{where} écran {k + 1}', f'le contenu déborde de l’écran TNI ({inner})')
        if size == 'mobile':  # texte lisible sur téléphone
            fs = page.evaluate("() => { const t = document.querySelector('.ftexte .texte'); return t ? parseFloat(getComputedStyle(t).fontSize) : 99; }")
            ok(fs >= 16.5, f'{where} écran {k + 1}', f'texte trop petit sur téléphone ({fs} px)')
        page.keyboard.press('Space')
        page.wait_for_selector('.fans')
        no_overflow(page, f'{where} réponse {k + 1}')
        page.keyboard.press('ArrowRight')
    # aller à la fin
    for _ in range(30):
        if page.locator('.fend').count():
            break
        page.keyboard.press('ArrowRight')
    page.wait_for_selector('.recap', timeout=5000)
    ok(page.locator('.recap > div').count() >= 4, where, 'récapitulatif incomplet')


def keyboard_and_contrast(page, size):
    where = f'[{size}] clavier / contraste'
    nav(page, '#accueil')
    page.wait_for_selector('.modes')
    page.keyboard.press('Tab')
    page.keyboard.press('Tab')
    outline = page.evaluate('() => { const e = document.activeElement; const s = getComputedStyle(e); return [e.tagName, s.outlineStyle, s.outlineWidth, s.boxShadow]; }')
    ok(outline[0] in ('A', 'BUTTON') and (outline[1] != 'none' or outline[3] != 'none'), where, f'focus non visible {outline}')
    # contraste des textes et boutons principaux
    ratios = page.evaluate(r"""() => {
      const lum = (c) => { const m = c.match(/\d+(\.\d+)?/g).map(Number); const v = m.slice(0, 3).map((x) => { x /= 255; return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; }); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; };
      const bgOf = (e) => { while (e) { const b = getComputedStyle(e).backgroundColor; if (b && !/rgba\(0, 0, 0, 0\)|transparent/.test(b)) return b; e = e.parentElement; } return 'rgb(255,255,255)'; };
      return [...document.querySelectorAll('h1, h2, p, .btn, .mode .go, .nstate, .ntitle, .nnum, .brand span, .nav a')].filter((e) => e.offsetParent).slice(0, 80).map((e) => {
        const a = lum(getComputedStyle(e).color), b = lum(bgOf(e)); const r = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
        return [e.tagName + '.' + e.className, Math.round(r * 100) / 100, parseFloat(getComputedStyle(e).fontSize)];
      });
    }""")
    for tag, r, fs in ratios:
        need = 3 if fs >= 24 else 4.5
        ok(r >= need, where, f'contraste {r} < {need} pour {tag}')


def prof_check(page, size):
    """Espace enseignant : mot de passe, sélection, projection (question par question, correction), impression, verrouillage."""
    import os
    where = f'[{size}] espace enseignant'
    if not os.path.exists(os.path.join(os.path.dirname(__file__), '..', 'public', 'prof', 'cle.json')):
        print(f'  {where} : pas encore chiffré, test sauté'); return
    nav(page, '#accueil')
    ok(page.locator('.site-foot a[href="#prof"]').count() == 1, where, 'lien « Espace enseignant » absent du bas de page')
    nav(page, '#prof')
    page.wait_for_selector('#pw')
    page.fill('#pw', 'pas-le-bon-mot-de-passe'); page.click('#pweye')
    ok(page.get_attribute('#pw', 'type') == 'text', where, 'le bouton 👁 n’affiche pas le mot de passe')
    page.click('#pweye'); page.click('#pgo')
    page.wait_for_function("document.querySelector('#pmsg').textContent.includes('incorrect')", timeout=20000)
    ok(page.locator('#pnums').count() == 0, where, 'un mauvais mot de passe ne doit pas ouvrir l’espace')
    page.fill('#pw', os.environ.get('PROF_MDP', 'apercu-test-2026')); page.click('#pgo')
    try:
        page.wait_for_selector('#pnums', timeout=20000)
    except Exception:
        print(f'  {where} : mot de passe de test refusé (coffre chiffré avec votre mot de passe), test sauté'); return
    no_overflow(page, where)
    n_all = page.locator('.pex').count()
    page.click('#pclear')
    page.fill('#pnums', '00, 13, 25, 99'); page.click('#psel button')
    ok(page.locator('#pcart li').count() == 3, where, 'sélection « 00, 13, 25 » non prise en compte')
    ok('99' in page.inner_text('#punk'), where, 'numéro inconnu non signalé')
    page.click('[data-g="order"][data-v="num"]')
    ok([t.strip()[:2] for t in page.locator('#pcart li b').all_inner_texts()] == ['00', '13', '25'], where, 'ordre des numéros')
    page.click('#pplay'); page.wait_for_selector('.pplay')
    ok(page.locator('.pql li').count() == 0, where, 'les questions doivent apparaître une par une')
    page.keyboard.press(' '); page.wait_for_timeout(80)
    ok(page.locator('.pql li').count() == 1, where, 'Espace n’affiche pas la première question')
    page.keyboard.press('c'); page.wait_for_timeout(80)
    ok(page.locator('.pcorr').count() >= 1, where, 'C n’affiche pas la correction')
    page.keyboard.press('Escape'); page.wait_for_selector('#pprint')
    # Tous les exercices, toutes les corrections : aucun défilement au TNI, texte jamais sous 16 px.
    page.click('#pclear'); page.fill('#pnums', '0-79'); page.click('#psel button')
    page.click('#pplay'); page.wait_for_selector('.pplay')
    for i in range(n_all):
        page.keyboard.press('c'); page.wait_for_timeout(120)
        r = page.evaluate("""() => { const q = document.querySelector('.pq'), d = document.querySelector('.pdocs');
            const fs = Math.min(...[...document.querySelectorAll('.psup p, .pqq, .pcorr')].map((e) => parseFloat(getComputedStyle(e).fontSize)));
            return [document.querySelector('.fnotion b').textContent, Math.max(q.scrollHeight - q.clientHeight, d.scrollHeight - d.clientHeight, document.documentElement.scrollHeight - innerHeight), fs, document.querySelectorAll('.pcorr').length]; }""")
        ok(r[3] >= 1, where, f'correction absente sur l’exercice {r[0]}')
        ok(r[2] >= 15.9, where, f'texte trop petit ({r[2]} px) sur l’exercice {r[0]}')
        if size == 'tni':
            ok(r[1] <= 2, where, f'défilement au TNI ({r[1]} px) sur l’exercice {r[0]} avec sa correction')
        page.keyboard.press('ArrowRight'); page.wait_for_timeout(60)
    page.keyboard.press('Escape'); page.wait_for_selector('#pprint')
    # Impression : sans correction, puis avec la correction au verso ; lignes à fond blanc (pas de transparence).
    page.click('#pclear'); page.fill('#pnums', '00, 13, 25'); page.click('#psel button')
    page.click('#pprint'); page.wait_for_selector('#xpaper')
    if page.is_checked('#xcorr'): page.click('#xcorr'); page.wait_for_selector('#xpaper')
    if not page.is_checked('#xlines'): page.click('#xlines'); page.wait_for_selector('#xpaper')
    ok(page.locator('.xex').count() == 3 and page.locator('.xcorr').count() == 0, where, 'impression : 3 exercices, sans correction')
    ok(page.locator('.xtop .logo-img').count() == 1 and 'Prénom' in page.inner_text('.xtop'), where, 'impression : logo (en image) et ligne « Prénom / Date »')
    bg = page.evaluate("() => [...document.querySelectorAll('.xline, .xlines, .xex, .xpaper')].map((e) => getComputedStyle(e).backgroundColor)")
    ok(len(bg) > 3 and all(b == 'rgb(255, 255, 255)' for b in bg), where, f'lignes : fond blanc opaque attendu ({set(bg)})')
    page.click('#xcorr'); page.wait_for_selector('.xcorr')
    ok(page.locator('.xcorr').count() == 3 and page.locator('.xverso').count() == 3, where, 'impression : une correction au verso de chaque exercice')
    page.emulate_media(media='print')
    ok(page.locator('.pbar').is_hidden() and page.locator('.site-foot').is_hidden(), where, 'impression : les réglages ne doivent pas être imprimés')
    page.emulate_media(media='screen')
    page.click('#xcorr'); page.wait_for_selector('#xpaper')
    if size == 'portable': bex_check(page, where)
    page.click('#xback'); page.wait_for_selector('#plock')
    page.click('#plock'); page.wait_for_timeout(100)
    nav(page, '#prof'); page.wait_for_selector('#pw')
    page.reload(); page.wait_for_selector('#pw')
    ok(page.evaluate("() => !localStorage.getItem('cm2-comprehension-prof') && !sessionStorage.getItem('cm2-comprehension-prof')"), where, 'Verrouiller doit oublier le mot de passe')


def bex_check(page, where):
    # Banque d'exercices sur les 80 exercices : A4 paysage, recto + verso par exercice, rien ne déborde.
    page.click('#xback'); page.wait_for_selector('#pprint')
    page.click('#pclear'); page.fill('#pnums', 'ch0 ch1 ch2 ch3 ch4 ch5 ch6 ch7'); page.click('#psel button')
    page.click('#pprint'); page.wait_for_selector('#xpaper')
    page.click('[data-g="layout"][data-v="bex"]'); page.wait_for_selector('.bsheet')
    page.wait_for_timeout(2500)
    r = page.evaluate('''() => {
      const MM = 96 / 25.4, rec = [...document.querySelectorAll('.brecto')], ver = [...document.querySelectorAll('.bverso')];
      const t = document.querySelector('.btext'), cs = getComputedStyle(t);
      return { rec: rec.length, ver: ver.length, sheets: document.querySelectorAll('.bsheet').length,
        alt: [...document.querySelectorAll('.bsheet')].every((s, i) => s.classList.contains(i % 2 ? 'bverso' : 'brecto')),
        page: document.getElementById('xpagesize').textContent, over: !document.getElementById('xover').hidden,
        minpt: Math.min(...rec.map((x) => +x.dataset.pt)), small: rec.filter((x) => +x.dataset.pt < 14).map((x) => x.dataset.n),
        recOver: rec.filter((x) => [...x.querySelectorAll('.bcol, .bbody')].some((c) => c.scrollHeight > c.clientHeight + 1)).map((x) => x.dataset.n),
        verOver: ver.filter((v) => v.querySelector('.btext').scrollHeight > 170 * MM + 1).map((v) => v.dataset.c),
        sheetH: [...document.querySelectorAll('.bsheet')].every((s) => Math.abs(s.getBoundingClientRect().height / (parseFloat(getComputedStyle(document.getElementById('xpaper')).zoom) || 1) - 209 * MM) < 2),
        svg: ver.every((v) => v.querySelector('svg.bsvg rect')?.getAttribute('fill') === '#ffffff' && v.querySelectorAll('svg.bsvg line').length > 20),
        color: cs.color, font: cs.fontFamily, logos: document.querySelectorAll('.btop .logo-img').length,
        empty: ver.filter((v) => !v.querySelector('.bline')).map((v) => v.dataset.c),
        remarks: ver.filter((v) => /Remarque|on accepte|Dans le manuel/i.test(v.textContent)).map((v) => v.dataset.c),
        prenom: rec.some((x) => /Prénom/.test(x.textContent)),
        zs: ver.map((v) => +v.dataset.z),
        titres: ver.filter((v) => { const f = v.querySelector('.btext').firstElementChild, c = getComputedStyle(f);
          return !(f.classList.contains('btitre') && /^Lecture-Compréhension : .+ \\(\\d\\d\\)$/.test(f.textContent.trim()) && f.textContent.includes('(' + v.dataset.c + ')')
            && c.color === 'rgb(198, 40, 40)' && c.textDecorationLine.includes('underline') && c.textDecorationColor === 'rgb(198, 40, 40)' && /Playwrite FR Moderne/.test(c.fontFamily)); }).map((v) => v.dataset.c) };
    }''')
    ok(r['rec'] == 80 and r['ver'] == 80 and r['sheets'] == 160 and r['alt'], where, f"BEX : 80 rectos et 80 versos en alternance ({r['rec']}, {r['ver']})")
    ok('landscape' in r['page'], where, 'BEX : page A4 paysage')
    ok(not r['over'] and not r['recOver'] and not r['verOver'], where, f"BEX : dépassement ({r['recOver']} / {r['verOver']})")
    ok(r['minpt'] >= 14 and not r['small'], where, f"BEX : texte du recto sous 14 pt ({r['small']})")
    ok(r['sheetH'], where, 'BEX : chaque page fait exactement 209 mm de haut')
    ok(r['svg'], where, 'BEX : papier Seyès en SVG à fond blanc')
    ok(r['color'] == 'rgb(29, 63, 166)' and 'Playwrite FR Moderne' in r['font'], where, f"BEX : correction en bleu et en cursive ({r['color']}, {r['font']})")
    ok(r['logos'] == 80, where, f"BEX : logo en image sur chaque recto ({r['logos']})")
    ok(not r['empty'] and not r['remarks'], where, f"BEX : verso vide ou remarque pour l’enseignant ({r['empty']}, {r['remarks']})")
    ok(not r['prenom'], where, 'BEX : pas de ligne Prénom / Date')
    ok(all(1 <= z <= 4 for z in r['zs']), where, f"BEX : agrandissement du cahier entre ×1 et ×4 ({sorted(set(r['zs']))})")
    ok(max(r['zs']) >= 3, where, f"BEX : les corrections courtes sont agrandies au moins ×3 ({max(r['zs'])})")
    ok(not r['titres'], where, f"BEX : titre rouge souligné « Lecture-Compréhension : … (n°) » en 1re ligne ({r['titres'][:5]})")
    print('  BEX agrandissements :', {z: r['zs'].count(z) for z in sorted(set(r['zs']))})
    # Alignement : chaque ligne d'écriture est posée sur une grande ligne du Seyès (tous les 8 mm × agrandissement).
    al = page.evaluate('''() => { const MM = 96 / 25.4; const bad = [];
      document.querySelectorAll('.bverso').forEach((v) => { const t = v.querySelector('.btext'), top = v.querySelector('.bseyes').getBoundingClientRect().top;
        const z = parseFloat(getComputedStyle(document.getElementById('xpaper')).zoom) || 1;
        t.querySelectorAll('.bline').forEach((l) => { const p = document.createElement('span'); p.className = 'bprobe'; l.prepend(p);
          const y = (p.getBoundingClientRect().top - top) / z / MM; p.remove(); const g = 8 * (+v.dataset.z || 1); const d = Math.abs(y / g - Math.round(y / g)) * g; if (d > 0.3) bad.push(v.dataset.c + ':' + y.toFixed(2)); }); });
      return bad; }''')
    ok(not al, where, f'BEX : ligne d’écriture hors d’une grande ligne ({al[:5]})')
    page.emulate_media(media='print')
    ok(page.locator('.pbar').is_hidden(), where, 'BEX : les réglages ne doivent pas être imprimés')
    page.emulate_media(media='screen')
    page.click('[data-g="layout"][data-v="page"]'); page.wait_for_selector('.xsheet')
    ok('portrait' in page.evaluate("() => document.getElementById('xpagesize').textContent") and page.locator('.bsheet').count() == 0, where, 'BEX : retour en A4 portrait')


def numbering_check(page, size):
    """Chapitres numérotés comme le manuel : 0 à 7. Les anciennes adresses (n=01 à 08) ouvrent le bon chapitre."""
    where = f'[{size}] numérotation des chapitres'
    nav(page, '#accueil')
    page.wait_for_selector('.ncard .nnum')
    nums = page.evaluate("() => [...document.querySelectorAll('.ncard .nnum')].map((e) => e.textContent.trim())")
    ok(nums[:8] == [str(i) for i in range(8)], where, f'accueil : {nums[:8]}')
    for adresse in ('#apprendre?n=3', '#apprendre?n=04'):
        nav(page, adresse)
        page.wait_for_selector('#go')
        page.click('#go')
        page.wait_for_timeout(300)
        h1 = page.evaluate("() => document.querySelector('h1')?.textContent.trim() || ''")
        ok(h1.startswith('3 · ') and 'architecte' in h1, where, f'{adresse} : titre « {h1} »')
    nav(page, '#classe?n=04&m=qcm&c=5&t=0')
    page.wait_for_selector('#launch')
    page.click('#launch')
    page.wait_for_selector('.flash')
    ok(page.locator('.fnotion b').inner_text().strip() == '3', where, 'ancien lien de séance (n=04) : chapitre 3 au TNI')
    page.keyboard.press('Escape')
    page.wait_for_timeout(150)


def qcm_tni_all(page, size):
    """Au TNI (1920 x 1080), TOUTES les questions du QCM, une par une, en mode « En classe » :
    question puis réponse avec l'explication, sans défilement, texte d'au moins 16 px.
    Lancé en dernier : l'écran de réglages garde ensuite le nombre d'écrans choisi (60)."""
    total = page.evaluate("async () => { const m = await import('./js/content/qcm.js'); return Object.fromEntries(Object.entries(m.QCM).map(([k, v]) => [k, v.length])); }")
    measure = """() => {
      const m = document.querySelector('.fmain');
      const els = [...document.querySelectorAll('.fmain .fq, .fmain .fchoices span, .fmain .fans .val, .fmain .fwhy')];
      const vis = els.filter((e) => e.textContent.trim());
      return { inner: [m.scrollHeight, m.clientHeight, m.scrollWidth, m.clientWidth],
        page: [document.documentElement.scrollHeight, innerHeight, document.documentElement.scrollWidth, innerWidth],
        minfs: Math.min(...vis.map((e) => parseFloat(getComputedStyle(e).fontSize))),
        q: document.querySelector('.fmain .fq')?.textContent.trim() || '' };
    }"""
    n = 0
    for nid in READY:
        where = f'[{size}] QCM au TNI, chapitre {nid}'
        nav(page, f'#classe?n={nid}&m=qcm&c=60&t=0')
        page.wait_for_selector('#launch')
        ok(page.locator('.stepper output').first.inner_text().strip() == '60', where, 'le réglage « 60 écrans » de l’adresse n’est pas repris')
        page.click('#launch')
        page.wait_for_selector('.flash')
        ok(page.locator('.fnotion b').inner_text().strip() == nid, where, 'numéro du chapitre dans le bandeau (comme dans le manuel)')
        seen = set()
        for k in range(total[nid]):
            for state in ('question', 'réponse'):
                if state == 'réponse':
                    page.keyboard.press('Space')
                    page.wait_for_selector('.fans .fwhy')
                page.wait_for_timeout(90)
                r = page.evaluate(measure)
                w = f'{where} n° {k + 1} ({state}) « {r["q"][:50]} »'
                ok(r['inner'][0] <= r['inner'][1] + 2 and r['inner'][2] <= r['inner'][3] + 2, w, f'le contenu déborde de l’écran ({r["inner"]})')
                ok(r['page'][0] <= r['page'][1] + 2 and r['page'][2] <= r['page'][3] + 1, w, f'défilement de la page ({r["page"]})')
                ok(r['minfs'] >= 16, w, f'texte trop petit ({r["minfs"]:.1f} px)')
            seen.add(r['q'])
            n += 1
            page.keyboard.press('ArrowRight')
            page.wait_for_timeout(60)
        ok(len(seen) == total[nid], where, f'{len(seen)} questions différentes vues sur {total[nid]}')
        page.keyboard.press('Escape')
        page.wait_for_timeout(150)
    print(f'  {size} : QCM au TNI, {n} questions vérifiées (question puis réponse)')


def main():
    srv = serve()
    exe = shutil.which('google-chrome') or shutil.which('chromium')
    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path=exe) if exe else p.chromium.launch()
        for size, (w, h) in SIZES.items():
            ctx = browser.new_context(viewport={'width': w, 'height': h}, locale='fr-FR')
            page = ctx.new_page()
            page.on('pageerror', lambda e, s=size: errors.append(f'[{s}] erreur JS : {e}'))
            page.on('console', lambda m, s=size: m.type == 'error' and 'fonts.g' not in m.text and errors.append(f'[{s}] console : {m.text}'))
            page.goto(f'http://127.0.0.1:{PORT}/#accueil')
            page.wait_for_selector('.modes')
            READY[:] = page.evaluate("async () => (await import('./js/content/notions.js')).READY.map((n) => n.id)")
            ok(page.locator('.picker .ncard:not(.soon)').count() == len(READY), f'[{size}] accueil', f'il faut {len(READY)} notions prêtes')
            ok(page.locator('.picker .ncard.soon').count() == 8 - len(READY), f'[{size}] accueil', 'notions « Bientôt »')
            no_overflow(page, f'[{size}] accueil')
            keyboard_and_contrast(page, size)
            kinds = set()
            for nid in READY:
                kinds |= flow_learn(page, size, nid)
            flow_revise(page, size)
            flow_train(page, size)
            flow_train(page, size, level=3)
            flow_train(page, size, level='mix', length='long')
            flow_train(page, size, level='mix', length='court')
            flow_class(page, size)
            flow_class(page, size, levels=(3,))
            flow_class(page, size, levels=(1, 2))
            flow_class(page, size, length='long')
            flow_class(page, size, length='moyen')
            flow_class(page, size, mode='qcm')
            numbering_check(page, size)
            prof_check(page, size)
            if size == 'tni':
                qcm_tni_all(page, size)  # en dernier : il enregistre « 60 écrans » dans les réglages
            print(f'  {size} : parcours terminés (types vus en Apprendre : {", ".join(sorted(kinds))})')
            ctx.close()
        browser.close()
    srv.shutdown()
    print(f"\n{'✗' if errors else '✓'} {checks[0]} contrôles dans le navigateur, {len(errors)} problème(s).")
    for e in errors[:40]:
        print('  •', e)
    sys.exit(1 if errors else 0)


if __name__ == '__main__':
    main()
