/* Bible reader (0.18.0): Spanish with the English beside it. Routes: #/immersion/bible (?tab=read|passages|prayers|ask),
   #/immersion/bible/<file>/<chapter>[?v=from-to]. Books: window.BIBLE_BOOKS (js/bible-index.js); verses are fetched one book
   at a time from immersion/bible/<file>.json { es: [[…]], en: [[…]] } (made by tools/make_bible.py). Prayers, interview
   questions and passage lists: window.FAITH (js/data/faith.js). Settings: bibleMode side | stack | hide.
   State: state.bible = { last: 'PSA/23', fav: ['PSA 23:1'] }.
   0.19.0: the verses of the listed passages have recorded clips (App.speakAsync plays them; other verses use the device voice);
   vosotros helper (window.BIBLE_VOS, js/bible-vosotros.js: word -> form with ustedes; settings.bibleVos; tab=vos is the guide);
   questions on ten passages (FAITH.questions, best score in state.done.bible); prayer card #/immersion/bible/card. */
(function () {
  const { esc, icons } = App;
  const V = App.views, S = () => App.state;
  const BOOKS = () => window.BIBLE_BOOKS || [];
  const GROUPS = ['Pentateuch', 'History', 'Psalms and wisdom', 'Prophets', 'Gospels and Acts', 'Letters', 'Revelation'];
  const MODES = [['side', 'Side by side'], ['stack', 'English below'], ['hide', 'Spanish only']];
  const book = (id) => BOOKS().find((b) => b[0] === id);
  const store = () => { const s = S(); if (!s.bible || typeof s.bible !== 'object') s.bible = {}; if (!Array.isArray(s.bible.fav)) s.bible.fav = []; return s.bible; };
  const scores = () => { const d = S().done; if (!d.bible || typeof d.bible !== 'object') d.bible = {}; return d.bible; };
  const mode = () => (MODES.some((m) => m[0] === S().settings.bibleMode) ? S().settings.bibleMode : 'side');
  const crumb = (items) => '<div class="breadcrumb">' + items.map(([t, h]) => (h ? '<a href="' + h + '">' + esc(t) + '</a>' : esc(t))).join(' / ') + '</div>';
  const cache = {};
  const load = (id) => cache[id] || (cache[id] = fetch('immersion/bible/' + id + '.json').then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); }).catch((e) => { delete cache[id]; throw e; }));
  const parseRef = (r) => { const m = /^(\w{3}) (\d+):(\d+)(?:-(\d+))?$/.exec(r); return m && { id: m[1], ch: +m[2], from: +m[3], to: +(m[4] || m[3]) }; };
  const refText = (id, ch, v) => { const b = book(id); return b ? (id === 'PSA' ? 'Salmo' : b[1].replace(/ \(.*/, '')) + ' ' + ch + (v ? ':' + v : '') : ''; };
  const refEn = (id, ch, v) => { const b = book(id); return b ? (id === 'PSA' ? 'Psalm' : b[2].replace(/ \(.*/, '')) + ' ' + ch + (v ? ':' + v : '') : ''; };
  const href = (id, ch, v) => '#/immersion/bible/' + id + '/' + ch + (v ? '?v=' + v : '');

  /* "Salmo 23", "Juan 3:16", "1 cor 13,4-7", in Spanish or English */
  const flat = (s) => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]/g, '');
  const ALIAS = { ps: 'PSA', jn: 'JHN', lc: 'LUK', mt: 'MAT', mc: 'MRK', mk: 'MRK', siracides: 'SIR', eclesiastico: 'SIR', sirach: 'SIR', songofsolomon: 'SNG', hechos: 'ACT', apocalipsis: 'REV', ex: 'EXO', jud: 'JUD', judas: 'JUD', juan: 'JHN', john: 'JHN', hebreos: 'HEB', job: 'JOB' };
  App.bibleRef = (text) => {
    const m = /^\s*((?:[123]\s*)?[^\d]+?)\.?\s*(\d+)?(?:\s*[:.,]\s*(\d+)(?:\s*[-–]\s*(\d+))?)?\s*$/.exec(String(text || ''));
    if (!m) return null;
    const k = flat(m[1]); if (!k) return null;
    const names = (b) => [flat(b[1].replace(/ \(.*/, '')), flat(b[2].replace(/ \(.*/, ''))];
    const b = (ALIAS[k] && book(ALIAS[k])) || BOOKS().find((x) => names(x).includes(k)) || (k.length > 1 && BOOKS().find((x) => names(x).some((n) => n.startsWith(k))));
    if (!b) return null;
    const ch = Math.min(Math.max(1, +(m[2] || 1)), b[5].length), max = b[5][ch - 1];
    const from = m[3] ? Math.min(Math.max(1, +m[3]), max) : 0, to = m[4] ? Math.min(Math.max(from, +m[4]), max) : 0;
    return { id: b[0], ch, v: from ? from + (to > from ? '-' + to : '') : '' };
  };

  const about = () => '<details class="notice info" style="margin:12px 0"><summary><b>About this text: not a Church-approved edition</b></summary>' +
    '<p>Spanish: <i>Santa Biblia libre para el mundo</i>. English: <i>World English Bible Updated</i>. Both are public domain, and the Spanish was made from the World English Bible, so the verses line up. The Spanish is a draft its publishers are still correcting.</p>' +
    '<p>It is set out in Catholic order with Tobit, Judith, Esther with its additions, Wisdom, Sirach, Baruch and Maccabees. Three parts are missing from the source: Baruch 6 (the Letter of Jeremiah), the longer Daniel 3, and Daniel 13 and 14.</p>' +
    '<p>It uses <i>vosotros</i> and prints <i>Yahvé</i>. Most Latin American patients say <i>ustedes</i> and <i>el Señor</i>, so their wording will differ. <a href="#/immersion/bible?tab=vos">Vosotros guide</a>.</p>' +
    '<p style="margin-bottom:0">For approved Catholic wording: <a href="https://www.vatican.va/archive/ESL0506/_INDEX.HTM" target="_blank" rel="noopener noreferrer">El Libro del Pueblo de Dios on vatican.va</a> or <a href="https://bible.usccb.org/es" target="_blank" rel="noopener noreferrer">the daily readings from the US bishops</a>.</p></details>';

  /* ---------- Word look-up: tap a Spanish word ---------- */
  const closeWord = () => document.querySelectorAll('.bb-word').forEach((x) => x.remove());
  const wordAt = (ev) => {
    let node, off;
    if (document.caretPositionFromPoint) { const p = document.caretPositionFromPoint(ev.clientX, ev.clientY); if (p) { node = p.offsetNode; off = p.offset; } }
    else if (document.caretRangeFromPoint) { const p = document.caretRangeFromPoint(ev.clientX, ev.clientY); if (p) { node = p.startContainer; off = p.startOffset; } }
    if (!node || node.nodeType !== 3) return '';
    const t = node.data, L = /[\p{L}]/u; let a = off, z = off;
    while (a > 0 && L.test(t[a - 1])) a--; while (z < t.length && L.test(t[z])) z++;
    return t.slice(a, z);
  };
  const showWord = (w) => {
    closeWord();
    const hits = App.searchDict(w, 'tl').filter((r) => r.s >= 60).slice(0, 4);
    const site = (window.IMMERSION || {}).lookup;
    const box = document.createElement('div');
    box.className = 'card bb-word'; box.setAttribute('role', 'status');
    box.innerHTML = '<div class="spread"><b class="tl">' + esc(w) + '</b><div class="row">' + App.sayBtn(w, w) + '<button type="button" class="btn sm" data-x>Close</button></div></div>' +
      (vosOf(w) ? '<p style="margin:8px 0">A <i>vosotros</i> form. In Latin America, with <i>ustedes</i>: <b class="tl">' + esc(vosOf(w)) + '</b>. <a href="#/immersion/bible?tab=vos">Guide</a></p>' : '') +
      (hits.length ? hits.map((r) => '<div class="bb-line"><a class="tl" href="#/dict/' + esc(r.e.id) + '">' + esc(r.e.tl) + '</a> <span class="muted">' + esc(r.e.en) + '</span></div>').join('') : vosOf(w) ? '' : '<p class="muted" style="margin:8px 0">Not in this app’s dictionary.</p>') +
      (site ? '<a class="btn sm" style="margin-top:8px" href="' + esc(site.url + encodeURIComponent(w.toLowerCase())) + '" target="_blank" rel="noopener noreferrer">Search ' + esc(site.label) + '</a>' : '');
    document.body.appendChild(box);
    box.querySelector('[data-x]').onclick = closeWord;
  };
  window.addEventListener('hashchange', closeWord);
  const bindWords = (box) => box.addEventListener('click', (ev) => { if (ev.target.closest('.bb-es')) { const w = wordAt(ev); if (w.length > 1) showWord(w); } });

  const modeSeg = () => '<div class="seg" role="group" aria-label="English">' + MODES.map(([k, t]) => '<button type="button" data-mode="' + k + '" aria-pressed="' + (mode() === k) + '" class="' + (mode() === k ? 'on' : '') + '">' + t + '</button>').join('') + '</div>';
  const bindMode = (root, boxes) => {
    const paint = () => { boxes().forEach((b) => { b.classList.remove('bb-side', 'bb-stack', 'bb-hide'); b.classList.add('bb-' + mode()); b.querySelectorAll('[data-showen]').forEach((x) => (x.hidden = mode() !== 'hide')); });
      root.querySelectorAll('[data-mode]').forEach((b) => { const on = b.dataset.mode === mode(); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }); };
    root.querySelectorAll('[data-mode]').forEach((b) => (b.onclick = () => { S().settings.bibleMode = b.dataset.mode; App.save(); paint(); }));
    boxes().forEach((b) => b.addEventListener('click', (ev) => { const x = ev.target.closest('[data-showen]'); if (x) { const on = x.closest('.bb-v').classList.toggle('open'); x.textContent = on ? 'Hide English' : 'English'; } }));
    paint();
  };
  const VOS = () => window.BIBLE_VOS || {};
  const vosOf = (w) => (Object.prototype.hasOwnProperty.call(VOS(), w.toLowerCase()) ? VOS()[w.toLowerCase()] : '');
  const markVos = (t) => t.split(/([\p{L}]+)/u).map((x, i) => (i % 2 && vosOf(x) ? '<span class="bb-vos">' + esc(x) + '</span>' : esc(x))).join('');
  const row = (head, es, en, cls, attrs, ust) => '<div class="bb-v' + (cls || '') + '"' + (attrs || '') + '><div class="bb-head"><span>' + head + '</span><button type="button" class="btn sm" data-showen hidden>English</button>' + App.sayBtn(es) + '</div><p class="bb-es tl" lang="es">' + markVos(es) + '</p><p class="bb-en" lang="en">' + esc(en) + '</p>' +
    (ust ? '<div class="bb-ust"><div><span class="small muted">With ustedes (reworded by the app)</span><p class="tl" lang="es">' + esc(ust) + '</p></div>' + App.sayBtn(ust) + '</div>' : '') + '</div>';

  /* ---------- Start page ---------- */
  V.bible = (el, prm, q) => {
    const tab = ['read', 'passages', 'prayers', 'ask', 'vos'].includes((q || {}).tab) ? q.tab : 'read';
    const F = window.FAITH || {}, st = store();
    let body = '';
    if (tab === 'read') {
      const last = /^(\w{3})\/(\d+)$/.exec(st.last || '');
      body = (last && book(last[1]) ? '<a class="btn primary" href="' + href(last[1], last[2]) + '">Continue: ' + esc(refText(last[1], last[2])) + '</a>' : '') +
        '<form class="card stack" id="bbgo"><label for="bbq"><b>Go to a passage</b></label><div class="row" style="flex-wrap:nowrap"><input id="bbq" class="input" style="min-width:0" autocomplete="off" placeholder="Salmo 23 or Juan 3:16"><button class="btn primary">Go</button></div><p id="bbmsg" class="small muted" role="status" style="margin:0">Spanish or English book names both work.</p></form>' +
        GROUPS.map((g, gi) => { const list = BOOKS().filter((b) => b[3] === gi); return '<details class="card bb-grp"' + (gi === 2 || gi === 4 ? ' open' : '') + '><summary>' + g + ' <span class="muted small">' + list.length + '</span></summary><div class="bb-books">' +
          list.map((b) => '<a href="' + href(b[0], 1) + '"><b>' + esc(b[1]) + '</b><span class="small muted">' + esc(b[2]) + (b[4] ? ' · deuterocanonical' : '') + '</span></a>').join('') + '</div></details>'; }).join('') +
        (st.fav.length ? '<h2>Starred verses</h2><div class="row">' + st.fav.map((r) => { const p = parseRef(r); return p && book(p.id) ? '<a class="btn sm" href="' + href(p.id, p.ch, p.from) + '">' + esc(refText(p.id, p.ch, p.from)) + '</a>' : ''; }).join('') + '</div>' : '');
    } else if (tab === 'passages') {
      body = '<p>Passages patients and families often name, by theme. Let the patient bring them up: ask what helps, do not prescribe scripture.</p>' +
        '<div class="notice" style="margin-bottom:12px"><b>Listen for risk.</b> If a patient speaks of heaven, of resting, or of joining someone who died, ask about suicide directly. <a href="#/psych/s/suicide">Suicide questions</a></div>' +
        (F.passages || []).map((g) => '<h2>' + esc(g.title) + '</h2>' + g.items.map((x) => { const p = parseRef(x.ref), v = p.from + (p.to > p.from ? '-' + p.to : ''); return '<a class="tile" style="margin-bottom:8px" href="' + href(p.id, p.ch, v) + '"><h3>' + esc(refText(p.id, p.ch, v)) + ' <span class="muted small">' + esc(refEn(p.id, p.ch, v)) + '</span></h3><p>' + esc(x.why) + '</p>' + ((F.questions || {})[x.ref] ? '<span class="pill' + (scores()[x.ref] >= 80 ? ' good' : '') + '" style="margin-top:6px">' + F.questions[x.ref].length + ' questions' + (x.ref in scores() ? ' · best ' + scores()[x.ref] + '%' : '') + '</span>' : '') + '</a>'; }).join('')).join('');
    } else if (tab === 'prayers') {
      body = '<p>Prayers Catholic patients often know by heart. Wording varies a little by country and family.</p><div class="bb-tools">' + modeSeg() + '<div><a class="btn" href="#/immersion/bible/card">Print a prayer card</a></div></div>' +
        (F.prayers || []).map((p) => '<section class="card" style="margin-bottom:12px"><div class="spread"><h2 class="tl" style="margin:0">' + esc(p.title) + '</h2><button type="button" class="btn sm" data-pray="' + esc(p.id) + '">Play all</button></div><p class="small muted" style="margin:4px 0">' + esc(p.en) + (p.note ? '. ' + esc(p.note) : '') + '</p><div class="bb-verses" data-box>' + p.lines.map((l) => row('', l[0], l[1])).join('') + '</div></section>').join('');
    } else if (tab === 'vos') {
      body = '<p>This Bible text is written for Spain, where <i>vosotros</i> means “you all”. Latin American patients say <i>ustedes</i>, in church too, except in fixed prayers. Learn to recognize <i>vosotros</i>; speak with <i>ustedes</i>.</p>' +
        '<p>While you read, <i>vosotros</i> words have a <span class="bb-vos">dotted line</span>. Tap one to see the <i>ustedes</i> form. The passages with <i>vosotros</i> also show the whole verse with <i>ustedes</i>.</p>' +
        '<div class="card">' + (F.vosGuide || []).map((x) => '<div class="bb-line bb-vrow"><span class="small muted">' + esc(x[0]) + ' · ' + esc(x[3]) + '</span><span class="row" style="flex-wrap:nowrap">' + App.sayBtn(x[1]) + '<span class="tl">' + esc(x[1]) + '</span></span><span class="row" style="flex-wrap:nowrap">' + App.sayBtn(x[2]) + '<b class="tl">' + esc(x[2]) + '</b></span></div>').join('') + '</div>' +
        '<p><b><i>Os</i> has no single match.</b> It becomes <i>les</i> (to you all), <i>los</i> or <i>las</i> (you all, as the object), or <i>se</i> (yourselves): “os digo” is “les digo”, “os amo” is “los amo”, “os levantáis” is “se levantan”.</p>' +
        '<p>Do not mix this up with <i>vos</i>, one person, in Argentina and much of Central America: “vos tenés”.</p>';
    } else {
      body = '<p>Questions for when faith comes up in the interview. Belief is not a symptom. Look for a change from the person’s usual faith, distress, loss of function, commands, and meanings their own community does not share.</p>' +
        (F.ask || []).map((x) => '<div class="card" style="margin-bottom:10px"><p class="muted" style="margin:0 0 6px">' + esc(x.en) + '</p><div class="row" style="flex-wrap:nowrap"><b class="tl" style="flex:1 1 auto;min-width:0">' + esc(x.f) + '</b>' + App.sayBtn(x.f) + '</div><p class="small muted" style="margin:6px 0 0">' + esc(LANG.registers && LANG.registers.c ? 'tú: ' : '') + '<span class="tl">' + esc(x.c) + '</span></p>' + (x.n ? '<p class="small" style="margin:6px 0 0">' + esc(x.n) + '</p>' : '') + '</div>').join('') +
        '<p><a class="btn" href="#/psych/s/delusions">Delusions questions</a> <a class="btn" href="#/lessons/faith-folk">Lesson: faith and folk beliefs</a></p>';
    }
    el.innerHTML = crumb([['Immersion', '#/immersion'], ['Bible']]) + '<h1>Bible in Spanish and English</h1>' +
      '<p class="muted">A public-domain text in Catholic order, not a Church-approved edition.</p>' +
      '<div class="cz-tabs row" style="gap:6px">' + [['read', 'Read'], ['passages', 'Passages'], ['prayers', 'Prayers'], ['ask', 'In the interview'], ['vos', 'Vosotros']].map(([k, t]) => '<a href="#/immersion/bible?tab=' + k + '" class="' + (tab === k ? 'on' : '') + '"' + (tab === k ? ' aria-current="page"' : '') + '>' + t + '</a>').join('') + '</div>' +
      (tab === 'prayers' || tab === 'ask' || tab === 'vos' ? (F.REVIEWED ? '' : '<div class="notice" style="margin-bottom:12px">Draft: waiting for review by a native speaker.</div>') : '') + body + (tab === 'read' || tab === 'passages' ? about() : '');
    const go = el.querySelector('#bbgo');
    if (go) go.onsubmit = (ev) => { ev.preventDefault(); const r = App.bibleRef(el.querySelector('#bbq').value); if (r) location.hash = href(r.id, r.ch, r.v); else el.querySelector('#bbmsg').textContent = 'No book by that name. Try “Salmo 23” or “Mateo 5”.'; };
    if (tab === 'prayers') {
      bindMode(el, () => [...el.querySelectorAll('[data-box]')]);
      el.querySelectorAll('[data-box]').forEach(bindWords);
      el.querySelectorAll('[data-pray]').forEach((b) => (b.onclick = () => { const p = F.prayers.find((x) => x.id === b.dataset.pray); App.speakAll(p.lines.map((l) => l[0]), 250); }));
    }
    App.onLeave = closeWord;
  };

  /* ---------- One chapter ---------- */
  V.bibleChapter = (el, prm, q) => {
    const b = book(prm.book), ch = +prm.ch;
    if (!b || ch < 1 || ch > b[5].length) { el.innerHTML = '<h1>Passage not found</h1><p><a class="btn" href="#/immersion/bible">All books</a></p>'; return; }
    const at = /^(\d+)(?:-(\d+))?$/.exec((q || {}).v || ''), from = at ? +at[1] : 0, to = at ? +(at[2] || at[1]) : 0;
    const i = BOOKS().indexOf(b);
    const prev = ch > 1 ? [b[0], ch - 1] : i ? [BOOKS()[i - 1][0], BOOKS()[i - 1][5].length] : null, next = ch < b[5].length ? [b[0], ch + 1] : BOOKS()[i + 1] ? [BOOKS()[i + 1][0], 1] : null;
    const nav = '<div class="bb-nav">' + (prev ? '<a class="btn" href="' + href(...prev) + '">‹ ' + esc(refText(...prev)) + '</a>' : '<span></span>') + (next ? '<a class="btn" href="' + href(...next) + '">' + esc(refText(...next)) + ' ›</a>' : '') + '</div>';
    el.innerHTML = crumb([['Immersion', '#/immersion'], ['Bible', '#/immersion/bible'], [refText(b[0], ch)]]) + '<h1 class="tl">' + esc(refText(b[0], ch)) + '</h1><p class="muted" style="margin-top:-6px">' + esc(refEn(b[0], ch)) + '</p>' +
      '<div class="bb-tools"><div class="bb-pick"><label class="small muted">Book<select class="input" id="bbbook">' + BOOKS().map((x) => '<option value="' + x[0] + '"' + (x === b ? ' selected' : '') + '>' + esc(x[1]) + '</option>').join('') + '</select></label>' +
      '<label class="small muted">Chapter<select class="input" id="bbch">' + b[5].map((_, k) => '<option' + (k + 1 === ch ? ' selected' : '') + '>' + (k + 1) + '</option>').join('') + '</select></label></div>' + modeSeg() +
      '<div class="row"><button type="button" class="btn" id="bbplay">' + icons.sound + ' ' + (from ? 'Listen to this passage' : 'Listen') + '</button><button type="button" class="btn" id="bbstop" hidden>Stop</button></div>' +
      '<label class="bb-check"><input type="checkbox" id="bbvos"' + (S().settings.bibleVos === false ? '' : ' checked') + '> Mark <i>vosotros</i> words</label>' +
      '<p class="small muted" style="margin:0">Tap a Spanish word to look it up. <span id="bbvoice"></span></p></div><div id="bbbody" class="bb-verses"><p class="muted">Loading…</p></div><div id="bbq2"></div>' + nav + about();
    el.querySelector('#bbbook').onchange = (ev) => (location.hash = href(ev.target.value, 1));
    el.querySelector('#bbch').onchange = (ev) => (location.hash = href(b[0], ev.target.value));
    const vosBox = el.querySelector('#bbvos'), paintVos = () => el.querySelector('#bbbody').classList.toggle('bb-novos', !vosBox.checked);
    vosBox.onchange = () => { S().settings.bibleVos = vosBox.checked; App.save(); paintVos(); };
    paintVos();
    let alive = true;
    App.onLeave = () => { alive = false; closeWord(); };
    const box = el.querySelector('#bbbody'), h = location.hash;
    load(b[0]).then((d) => {
      if (!alive || location.hash !== h) return;
      const es = d.es[ch - 1], en = d.en[ch - 1], key = (v) => b[0] + ' ' + ch + ':' + v;
      const star = (v) => { const on = store().fav.includes(key(v)); return '<button type="button" class="bb-star' + (on ? ' on' : '') + '" data-star="' + v + '" aria-pressed="' + on + '" aria-label="Star verse ' + v + '">' + (on ? icons.starOn : icons.star) + '</button>'; };
      box.innerHTML = es.map((t, k) => (t || en[k] ? row(k + 1, t, en[k], from && k + 1 >= from && k + 1 <= to ? ' hit' : '', ' data-v="' + (k + 1) + '"', ((window.FAITH || {}).ustedes || {})[key(k + 1)]).replace('</span><button', '</span>' + star(k + 1) + '<button') : '')).join('');
      const span = es.slice((from || 1) - 1, to || es.length).filter(Boolean), clips = span.filter((x) => App.hasClip(x)).length;
      el.querySelector('#bbvoice').textContent = clips === span.length ? 'This passage has a recorded voice.' : clips ? 'Some verses have a recorded voice; the rest use your device’s Spanish voice.' : 'Verses use your device’s Spanish voice.';
      const QS = (window.FAITH || {}).questions || {}, qref = from ? key(from) + (to > from ? '-' + to : '') : '', qb = el.querySelector('#bbq2');
      if (QS[qref]) {
        qb.innerHTML = '<h2>Questions on this passage</h2><p class="muted">Read or listen to the Spanish first, with the English hidden if you can.</p><div id="bbquiz"></div>';
        App.runQuiz(qb.querySelector('#bbquiz'), QS[qref].map(([qq, opts, a, exp]) => ({ q: qq, opts, a, exp })), { onDone: (rt, n) => { App.activity(5); scores()[qref] = Math.max(scores()[qref] || 0, Math.round((100 * rt) / n)); App.save(); } });
      } else {
        const here = Object.keys(QS).filter((k) => k.startsWith(b[0] + ' ' + ch + ':'));
        qb.innerHTML = here.map((k) => { const p = parseRef(k), v = p.from + (p.to > p.from ? '-' + p.to : ''); return '<a class="btn" href="' + href(p.id, p.ch, v) + '">Questions on ' + esc(refText(p.id, p.ch, v)) + '</a>'; }).join(' ');
      }
      store().last = b[0] + '/' + ch; App.save();
      bindMode(el, () => [box]); bindWords(box);
      box.querySelectorAll('[data-star]').forEach((s) => (s.onclick = () => { const f = store().fav, k = key(s.dataset.star), at = f.indexOf(k); if (at < 0) f.push(k); else f.splice(at, 1); App.save(); const on = at < 0; s.classList.toggle('on', on); s.setAttribute('aria-pressed', on); s.innerHTML = on ? icons.starOn : icons.star; App.toast(on ? 'Verse starred. It is on the Bible start page.' : 'Star removed.'); }));
      if (from) setTimeout(() => { const x = box.querySelector('[data-v="' + from + '"]'); if (alive && x) x.scrollIntoView({ block: 'center' }); }, 80);
      const play = el.querySelector('#bbplay'), stop = el.querySelector('#bbstop'); let run = 0;
      const mark = (v) => box.querySelectorAll('.bb-v').forEach((x) => x.classList.toggle('now', v && x.dataset.v === String(v)));
      const end = () => { run++; mark(0); stop.hidden = true; };
      play.onclick = async () => {
        App.stopSpeech(); const me = ++run, seq = App._seq; stop.hidden = false;
        for (let v = from || 1; v <= (to || es.length); v++) {
          if (!alive || run !== me || App._seq !== seq) break;
          if (!es[v - 1]) continue;
          mark(v); await App.speakAsync(es[v - 1]);
        }
        if (run === me && alive) end();
      };
      stop.onclick = () => { App.stopSpeech(); end(); };
    }).catch(() => { if (alive) box.innerHTML = '<div class="notice">This book is not saved on this device and could not be loaded. Connect to the internet, or use “Download for offline” at the bottom of the page while you have signal.</div>'; });
  };

  /* ---------- Printable prayer card ---------- */
  V.bibleCard = (el) => {
    const F = window.FAITH || {}, all = F.prayers || [], st = S().settings;
    const o = Object.assign({ ids: ['padre-nuestro', 'ave-maria', 'gloria', 'angel'], size: 'pocket', en: true, paper: 'LETTER' }, st.prayerCard && typeof st.prayerCard === 'object' ? st.prayerCard : {});
    const seg = (k, items) => '<div class="seg" role="group" aria-label="' + k + '">' + items.map(([v, t]) => '<button type="button" data-k="' + k + '" data-v="' + v + '" class="' + (String(o[k]) === v ? 'on' : '') + '" aria-pressed="' + (String(o[k]) === v) + '">' + t + '</button>').join('') + '</div>';
    const card = (p) => '<article class="pc-card"><h3 lang="es">' + esc(p.title) + '</h3><p class="pc-es" lang="es">' + p.lines.map((l) => esc(l[0])).join('<br>') + '</p>' + (o.en ? '<p class="pc-en"><b>' + esc(p.en) + '.</b> ' + p.lines.map((l) => esc(l[1])).join(' ') + '</p>' : '') + '</article>';
    const draw = () => {
      const list = all.filter((p) => o.ids.includes(p.id));
      el.innerHTML = crumb([['Immersion', '#/immersion'], ['Bible', '#/immersion/bible'], ['Prayers', '#/immersion/bible?tab=prayers'], ['Card']]) + '<h1>Prayer card</h1>' +
        '<p>For a patient who asks for one. Ask which prayer they want, and check the wording with them or the chaplain.</p>' +
        '<div class="card stack"><b>Prayers</b>' + all.map((p) => '<label class="bb-check"><input type="checkbox" data-p="' + esc(p.id) + '"' + (o.ids.includes(p.id) ? ' checked' : '') + '> <span><span class="tl">' + esc(p.title) + '</span> <span class="small muted">' + esc(p.en) + '</span></span></label>').join('') +
        '<b>Size</b>' + seg('size', [['pocket', 'Pocket cards'], ['large', 'Large print']]) + '<b>English</b>' + seg('en', [['true', 'Show'], ['false', 'Hide']]) + '<b>Paper</b>' + seg('paper', [['LETTER', 'Letter'], ['A4', 'A4']]) +
        '<div class="row"><button type="button" class="btn primary" id="pcprint"' + (list.length ? '' : ' disabled') + '>Print or save as PDF</button></div></div>' +
        '<h2>Preview</h2><div class="pp-paper pc-paper pc-' + o.size + '">' + (list.length ? '<div class="pc-grid">' + list.map(card).join('') + '</div>' : '<p>Choose at least one prayer.</p>') +
        '<footer class="pp-foot">' + esc((window.APP_META || {}).attribution || '') + ' Draft Spanish: not yet reviewed by a native speaker.</footer></div>';
      const save = () => { S().settings.prayerCard = o; App.save(); const y = scrollY; draw(); scrollTo(0, y); };
      el.querySelectorAll('[data-p]').forEach((c) => (c.onchange = () => { o.ids = c.checked ? o.ids.concat(c.dataset.p) : o.ids.filter((x) => x !== c.dataset.p); save(); }));
      el.querySelectorAll('[data-k]').forEach((b) => (b.onclick = () => { o[b.dataset.k] = b.dataset.k === 'en' ? b.dataset.v === 'true' : b.dataset.v; save(); }));
      el.querySelector('#pcprint').onclick = () => App.picturePrint.printNow(o.paper, '12mm');
    };
    draw();
  };
})();
