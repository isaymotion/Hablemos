#!/usr/bin/env node
/* Hablemos native-speaker review: apply the corrections of a returned workbook to the data files.
   Usage: node tests/review_apply.js <app folder> <workbook.xlsx> [--write] [--report out.md] [--json out.json]
   Default = DRY RUN (nothing is changed); --write edits the files. Works with any of the workbooks (same Where keys).
   Needs python3 + openpyxl (only to read the xlsx) and tests/review_collect.js next to this file.

   How a fix is applied: the collector gives the CURRENT text of every Where key; if the workbook's Spanish differs, the row
   is stale and left alone. Otherwise the key is resolved to one value in the loaded data, every string literal in the source
   with that text is tried, and an edit is kept only if, after reloading ALL data files, the targeted value (and copies the
   app builds from the same literal) changed and nothing else did. Only the differing words inside the literal are rewritten,
   so quotes, escapes, comments and layout stay byte for byte. Anything not provably safe is reported "by hand".
   Never edited: Bible text, the vosotros table (fv:), reworded verses (fa:ustedes:), verb headwords (v:<inf>), dictionary headwords that
   examples or topic sets refer to. No line, phrase or item is ever added, removed or moved.
   Key forms: header of review_collect.js. The workbook is untrusted: cell text is only ever data.
   Exit 0 when the run finished (also with stale / by-hand rows), 1 on a tool error. */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm'), cp = require('child_process');

const PY = `
import sys, json, openpyxl
wb = openpyxl.load_workbook(sys.argv[1], read_only=True, data_only=False)
out = {'rows': [], 'sheets': [], 'skipped': []}
for ws in wb.worksheets:
    head = None; seen = 0
    for n, row in enumerate(ws.iter_rows(values_only=True), 1):
        cells = ['' if v is None else (v if isinstance(v, str) else str(v)) for v in row]
        if head is None:
            low = [c.strip().lower() for c in cells]
            if 'fix' in low and ('where' in low or 'key' in low): head = [c.strip() for c in cells]
            elif n >= 10: break
            continue
        r = {h: c for h, c in zip(head, cells) if h}
        fix = next((v for k, v in r.items() if k.lower() == 'fix'), '')
        com = next((v for k, v in r.items() if k.lower() == 'comment'), '')
        seen += 1
        if fix.strip() or com.strip(): out['rows'].append({'sheet': ws.title, 'n': n, 'r': r})
    (out['sheets'] if head else out['skipped']).append(ws.title)
json.dump(out, sys.stdout)
`;
const PREFLAG = 'Pre-flagged by the drafting agent'; // FLAG_COMMENT in review_build.py
const BLANK = '\uFF3F';

class Hand extends Error {}
const hand = (m) => { throw new Hand(m); };
const own = (o, k) => (o != null && Object.prototype.hasOwnProperty.call(o, k) ? o[k] : undefined);
const byId = (list, id) => (Array.isArray(list) ? list.find((x) => x && x.id === id) : undefined);
const norm = (s) => String(s == null ? '' : s).normalize('NFC').replace(/_x000D_/g, '').replace(/\r\n?/g, '\n').trim();
const tokens = (s) => s.match(/\s+|[\p{L}\p{N}\p{M}]+|[^]/gu) || [];
const wordsOf = (s) => (s.toLowerCase().match(/[\p{L}\p{N}]+/gu) || []);
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const hasWord = (hay, w) => new RegExp('(?<![\\p{L}\\p{N}])' + esc(w) + '(?![\\p{L}\\p{N}])', 'iu').test(hay);
const sim = (a, b) => { const x = wordsOf(a), y = wordsOf(b); if (!x.length || !y.length) return a === b ? 1 : 0; const pool = y.slice(); let hit = 0; x.forEach((w) => { const k = pool.indexOf(w); if (k >= 0) { pool.splice(k, 1); hit++; } }); return 2 * hit / (x.length + y.length); };

/* ---------- string literals of a JS source ---------- */
// → [{ q, start, end (inside the quotes), text (cooked), s[], e[] }]: s/e = source range of each cooked UTF-16 unit
function literals(src) {
  const out = [], stack = []; let i = 0, prev = '', word = '';
  const n = src.length;
  function chunk(q) { // i is on the first char of the content; stops on the closing quote or on ${
    const L = { q, start: i, end: i, text: '', s: [], e: [] }; const buf = [];
    const push = (t, a, b) => { buf.push(t); for (let k = 0; k < t.length; k++) { L.s.push(a); L.e.push(b); } };
    let closed = 'end';
    while (i < n) {
      const c = src[i];
      if (c === q) { closed = 'q'; break; }
      if (q === '`' && c === '$' && src[i + 1] === '{') { closed = 'x'; break; }
      if (c === '\\') {
        const a = i, d = src[i + 1]; let m;
        if (d === 'u' && (m = /^\\u\{([0-9a-fA-F]+)\}|^\\u([0-9a-fA-F]{4})/.exec(src.slice(i, i + 12)))) { i += m[0].length; push(m[1] ? String.fromCodePoint(parseInt(m[1], 16)) : String.fromCharCode(parseInt(m[2], 16)), a, i); continue; }
        if (d === 'x') { i += 4; push(String.fromCharCode(parseInt(src.slice(a + 2, a + 4), 16)), a, i); continue; }
        if (d === '\r' && src[i + 2] === '\n') { i += 3; continue; }
        i += 2;
        if (d === '\n' || d === '\r' || d === '\u2028' || d === '\u2029') continue;
        push({ n: '\n', r: '\r', t: '\t', b: '\b', f: '\f', v: '\v', 0: '\0' }[d] || d, a, i); continue;
      }
      if (q !== '`' && c === '\n') { closed = 'bad'; break; }
      push(c, i, i + 1); i++;
    }
    L.end = i; L.text = buf.join(''); out.push(L);
    return closed;
  }
  const template = () => { if (chunk('`') === 'x') { i += 2; stack.push('`'); prev = '{'; } else { i++; prev = '`'; } word = ''; };
  while (i < n) {
    const c = src[i];
    if (/\s/.test(c)) { i++; continue; }
    if (c === '/' && src[i + 1] === '/') { while (i < n && src[i] !== '\n') i++; continue; }
    if (c === '/' && src[i + 1] === '*') { const k = src.indexOf('*/', i + 2); i = k < 0 ? n : k + 2; continue; }
    if (c === '\'' || c === '"') { i++; chunk(c); i++; prev = c; word = ''; continue; }
    if (c === '`') { i++; template(); continue; }
    if (c === '/' && (!prev || '(,=:[!&|?{};+-*%~^<>'.includes(prev) || /^(return|typeof|case|in|of)$/.test(word))) {
      let cls = false; i++;
      while (i < n && (src[i] !== '/' || cls) && src[i] !== '\n') { if (src[i] === '\\') i++; else if (src[i] === '[') cls = true; else if (src[i] === ']') cls = false; i++; }
      i++; prev = '/'; word = ''; continue;
    }
    if (c === '{') stack.push('{');
    if (c === '}') { if (stack.pop() === '`') { i++; template(); continue; } }
    if (/[\w$]/.test(c)) { const m = /^[\w$]+/.exec(src.slice(i, i + 200)); word = m[0]; i += m[0].length; prev = 'a'; continue; }
    prev = c; word = ''; i++;
  }
  return out;
}
const litCache = new Map(); // source text -> literals
const litsOf = (src) => { let l = litCache.get(src); if (!l) litCache.set(src, l = literals(src)); return l; };
const encode = (t, q) => {
  t = t.replace(/\\/g, '\\\\').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029').split(q).join('\\' + q);
  return q === '`' ? t.replace(/\$\{/g, '\\${') : t.replace(/\n/g, '\\n');
};
// hunks = [{ a, b, t }] in cooked offsets, ascending
function patchLiteral(src, L, hunks) {
  let out = src;
  for (const h of hunks.slice().reverse()) {
    const a = h.a < L.s.length ? L.s[h.a] : L.end, b = h.b > h.a ? L.e[h.b - 1] : a;
    out = out.slice(0, a) + encode(h.t, L.q) + out.slice(b);
  }
  return out;
}

/* ---------- the app data ---------- */
function openApp(root) {
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const files = [...html.matchAll(/<script src="((?:js\/data|data|js\/lang|js\/audio-key)[^"]+)"/g)].map((m) => m[1]); // as review_collect.js
  const src = {};
  files.forEach((f) => {
    const abs = path.resolve(root, f);
    if (!abs.startsWith(path.resolve(root) + path.sep)) throw new Error('script outside the app folder: ' + f);
    const buf = fs.readFileSync(abs); src[f] = buf.toString('utf8');
    if (!Buffer.from(src[f], 'utf8').equals(buf)) throw new Error(f + ' is not valid UTF-8');
  });
  return { root, html, files, src, dictFiles: [...html.matchAll(/<script src="js\/data\/(dict-[^"]+)\.js"/g)].map((m) => m[1]).filter((f) => f !== 'dict-ids') };
}
const scripts = new Map();
const HOST = new Set(['console', 'TextEncoder', 'Buffer', 'navigator', 'location', 'document', 'window']);
function load(files, src) {
  const ctx = { console: { log() {}, warn() {}, error() {}, info() {} }, TextEncoder, Buffer, navigator: {}, location: { hash: '' }, document: null };
  ctx.window = ctx; vm.createContext(ctx);
  for (const f of files) {
    let s = scripts.get(f);
    if (!s || s.text !== src[f]) { s = { text: src[f], script: new vm.Script(src[f], { filename: f }) }; if (!scripts.has(f)) scripts.set(f, s); }
    s.script.runInContext(ctx, { timeout: 20000 });
  }
  return ctx;
}
// every leaf that differs between two loaded contexts: [{ at, was, now }]
function diff(A, B) {
  const out = [], seen = new Map();
  const walk = (a, b, at) => {
    if (out.length > 300 || a === b) return;
    const ta = typeof a;
    if (ta !== typeof b || a === null || b === null || (ta !== 'object' && ta !== 'function')) { if (!(a !== a && b !== b)) out.push({ at, was: a, now: b }); return; }
    if (seen.get(a) === b) return; seen.set(a, b);
    if (ta === 'function' && String(a) !== String(b)) { out.push({ at, was: 'function', now: 'function' }); return; }
    if (a instanceof Map || Object.prototype.toString.call(a) === '[object Map]') { walk([...a], [...b], at + '<map>'); return; }
    if (Object.prototype.toString.call(a) === '[object Set]') { walk([...a], [...b], at + '<set>'); return; }
    if (Object.prototype.toString.call(a) === '[object RegExp]') { walk(String(a), String(b), at); return; }
    const ka = Object.keys(a), kb = Object.keys(b);
    if (ka.length !== kb.length || ka.some((k, i) => k !== kb[i])) { out.push({ at: at + ' (keys)', was: null, now: null }); return; }
    for (const k of ka) walk(a[k], b[k], at ? at + '.' + k : k);
  };
  const ka = Object.keys(A).filter((k) => !HOST.has(k)), kb = Object.keys(B).filter((k) => !HOST.has(k));
  if (ka.join() !== kb.join()) return [{ at: 'globals', was: null, now: null }];
  ka.forEach((k) => walk(A[k], B[k], k));
  return out;
}

/* ---------- views: what the reviewer saw, mapped back to offsets in the data string ---------- */
// view = { base, text, s[], e[] (offsets in base per unit of text), lo, hi, html, lock:[a,b] of text }
const rawView = (base, lo = 0, hi = base.length) => { const s = [], e = []; for (let k = lo; k < hi; k++) { s.push(k); e.push(k + 1); } return { base, text: base.slice(lo, hi), s, e, lo, hi }; };
// same result as unesc() in review_collect.js for base[lo, hi); pos = optional offset map when `from` is a reduced copy of base
function htmlView(base, lo, hi, from, pos) {
  const x = from == null ? base : from, at = pos || null;
  let t = ''; const s = [], e = [];
  const re = /<[^>]+>|&#39;|&quot;|&amp;|&nbsp;|[^]/g; re.lastIndex = lo; let m;
  while (re.lastIndex < hi && (m = re.exec(x))) {
    if (m[0].length > 1 && m[0][0] === '<') continue;
    const a = at ? at[m.index] : m.index, b = at ? at[m.index + m[0].length - 1] + 1 : m.index + m[0].length;
    t += { '&#39;': '\'', '&quot;': '"', '&amp;': '&', '&nbsp;': ' ' }[m[0]] || m[0]; s.push(a); e.push(b);
  }
  let i = 0, j = t.length; while (i < j && /\s/.test(t[i])) i++; while (j > i && /\s/.test(t[j - 1])) j--;
  return { base, text: t.slice(i, j), s: s.slice(i, j), e: e.slice(i, j), lo: at ? at[lo] : lo, hi: at ? (hi > lo ? at[hi - 1] + 1 : at[lo]) : hi, html: true };
}
const EXRE = /<div class="ex">[\s\S]*?<\/div>/g, MISRE = /<p>\s*<s>[\s\S]*?<\/p>/g;
function lessonBlock(body, idx) { // the lt: rows
  let t = body, pos = Array.from({ length: body.length + 1 }, (_, k) => k);
  [EXRE, MISRE].forEach((re) => {
    let o = ''; const p = []; let last = 0, m; re.lastIndex = 0;
    const keep = (a, b) => { o += t.slice(a, b); for (let k = a; k < b; k++) p.push(pos[k]); };
    while ((m = re.exec(t))) { keep(last, m.index); last = m.index + m[0].length; }
    keep(last, t.length); p.push(pos[t.length]); t = o; pos = p;
  });
  const re = /<(p|li|tr|h3|h4|dt|dd)\b[^>]*>([\s\S]*?)<\/\1>/dg; let m, i = 0;
  while ((m = re.exec(t))) { if (i++ === idx) break; }
  if (!m) return null;
  const [lo] = m.indices[2];
  if (m[1] !== 'tr') return htmlView(body, lo, m.indices[2][1], t, pos);
  const cells = []; let off = lo;
  m[2].split(/(<\/t[dh]>)/).forEach((c) => { if (!/^<\/t[dh]>$/.test(c)) { const v = htmlView(body, off, off + c.length, t, pos); if (v.text) cells.push(v); } off += c.length; });
  return { base: body, text: cells.map((c) => c.text).join(' | '), cells, html: true };
}
function nth(body, re, idx, group) { const r = new RegExp(re.source, 'dg'); let m, i = 0; while ((m = r.exec(body))) if (i++ === idx) { const g = typeof group === 'function' ? group(m) : m.indices[group]; return htmlView(body, g[0], g[1]); } return null; }

/* ---------- Where key -> values ---------- */
// → { f: { column: getter(ctx) → view }, two: 'pair' | 'tu', ... } or throws Hand. Getters are re-run on every reload.
const FAITH_NO = 'verse text (the Bible, the vosotros table and the reworded verses) is never edited by this tool';
function resolve(sheet, key, row, app) {
  const P = key.split(':'), k = P[0], num = (x) => (/^\d+$/.test(x || '') ? +x : -1);
  const raw = (g) => (c) => { const v = g(c); return typeof v === 'string' ? rawView(v) : null; };
  const htm = (g) => (c) => { const v = g(c); return typeof v === 'string' ? htmlView(v, 0, v.length) : null; };
  const one = (g, x) => Object.assign({ f: { Spanish: raw(g) }, main: 'Spanish' }, x);
  const sec = (c, id) => byId(c.PSYCH_SECTIONS, id);
  if (sheet === 'Strings') return { f: { 'Spanish draft': raw((c) => own(c.STRINGS.es, key)) }, main: 'Spanish draft' };
  switch (k) {
    case 'p': { const at = (c) => own((sec(c, P[1]) || {}).phrases, num(P[2])); return { f: { Usted: raw((c) => at(c).f), 'Tú': raw((c) => at(c).c) }, main: 'Usted', tu: 'Tú' }; }
    case 'pa': return one((c) => sec(c, P[1]).phrases[num(P[2])].answers[num(P[3])][0]);
    case 'a': return P[1] === 'common' && P.length === 4 ? one((c) => byId(c.PSYCH_ANSWERS.common, P[2]).items[num(P[3])][0]) : one((c) => own(c.PSYCH_ANSWERS.sections, P[1])[num(P[2])][0]);
    case 'nt': { const at = (c) => own(c.PSYCH_NURSE_TOOLS, P[1]).steps[num(P[2])].lines[num(P[3])]; return { f: { Spanish: raw((c) => at(c).tl), 'Tú': raw((c) => at(c).c) }, main: 'Spanish', tu: 'Tú' }; }
    case 'c': { const at = (c) => byId(c.PSYCH_CASES, P[1]).steps[num(P[2])]; return P[3] === 'line' ? one((c) => at(c).line[0]) : one((c) => at(c).choices[num(P[3])].tl); }
    case 'i': return one((c) => c.PSYCH_INTERP[num(P[1])][0]);
    case 'dc': case 'ec': { const at = (c) => own(byId(k === 'dc' ? c.PSYCH_DISCHARGE_CASES : c.PSYCH_EOT_CASES, P[1]).fields, P[2]); return P[3] === 'quote' ? one((c) => at(c).quote) : one((c) => own(at(c).ans, P[3])[0]); }
    case 'mc': {
      const at = (c) => byId(c.PSYCH_MSE_CASES, P[1]); let m;
      if (P[2] === 'cc' && P.length === 3) return one((c) => at(c).cc.ans[0]);
      if (P[2] === 'cc' && (m = /^opt(\d+)$/.exec(P[3]))) return one((c) => at(c).cc.opts[+m[1]][0]);
      if (P[3] === 'ev') return one((c) => own(at(c).domains, P[2]).ev.opts[num(P[4])][0]);
      if (P[3] === 'quote') return one((c) => own(at(c).domains, P[2]).quote);
      return one((c) => own(own(at(c).domains, P[2]).ans, P[3])[0]);
    }
    case 'l': {
      const l = (c) => byId(c.LESSONS, P[1]), n = num(P[3]);
      if (P[2] === 'quiz') return one(null, { f: { Spanish: htm((c) => l(c).quiz[n][0]) }, quiz: true });
      if (P[2] === 'ex') return one(null, { f: { Spanish: (c) => nth(l(c).body, /<div class="ex">([\s\S]*?)<\/div>/, n, (m) => { const b = /<b>([\s\S]*?)<\/b>/d.exec(m[1]); const o = m.indices[1][0]; return b ? [o + b.indices[1][0], o + b.indices[1][1]] : m.indices[1]; }) } });
      if (P[2] === 'mistake') return one(null, { f: { Spanish: (c) => nth(l(c).body, /<p>\s*<s>([\s\S]*?)<\/s>\s*(?:→|&rarr;)\s*<b>([\s\S]*?)<\/b>([\s\S]*?)<\/p>/, n, 2) }, why: true });
      break;
    }
    case 'lt': return { f: { Text: (c) => lessonBlock(byId(c.LESSONS, P[1]).body, num(P[2])) }, main: 'Text', english: 'lesson prose (English with Spanish words)' };
    case 'placement': return one(null, { f: { Spanish: htm((c) => c.PLACEMENT[num(P[1])][1]) }, quiz: true });
    case 'lx': {
      const x = (c) => own(c.LESSON_EXTRA, P[1]), n = num(P[3]);
      if (P[2] === 'mistake') return one((c) => x(c).mistakes[n][1], { why: true });
      if (P[2] === 'more') return one((c) => x(c).more[n][0]);
      if (P[2] === 'quiz') return one(null, { f: { Spanish: htm((c) => x(c).quiz[n][0]) }, quiz: true });
      break;
    }
    case 'r': {
      const r = (c) => byId(c.READING, P[1]); let m;
      if (P[2] === 'title') return one((c) => r(c).title);
      if ((m = /^p(\d+)$/.exec(P[2]))) return one((c) => r(c).tl[+m[1]], { gloss: (c) => r(c).gloss });
      if (P[2] === 'gloss') return one((c) => r(c).gloss[num(P[3])][0]);
      if (P[2] === 'q') return one((c) => r(c).q[num(P[3])][0], { quiz: true });
      break;
    }
    case 'd': { const at = (c) => byId(c.DIALOGUES, P[1]).lines[num(P[2])]; return { f: { Spanish: raw((c) => at(c)[1]), 'Tú variant': raw((c) => at(c)[3]) }, main: 'Spanish', tu: 'Tú variant' }; }
    case 'dict': {
      const fi = app.dictFiles.indexOf(P[1]), head = P.slice(2).join(':'), en = norm(row.English);
      const find = (c, h) => {
        const b = c.DICT_RAW[fi]; let off = 0; const hit = [];
        b.split('\n').forEach((line) => { const f = line.split('|'); if (f.length > 1 && !line.trim().startsWith('#') && f[0].trim() === h && f[1].trim() === en) { const a = off + line.length - line.trimStart().length; hit.push([a, a + h.length]); } off += line.length + 1; });
        return hit.length === 1 ? rawView(b, ...hit[0]) : null;
      };
      return { f: { Spanish: (c) => find(c, head) }, main: 'Spanish', dict: { fi, head, en, find } };
    }
    case 'cz': return { f: { Spanish: (c) => {
      const x = byId(c.GRAMMAR_CLOZE, P[1]), b = String(x.s).indexOf(BLANK); if (b < 0) return null;
      const v = rawView(x.s); const n = x.a.length;
      v.text = x.s.slice(0, b) + x.a + x.s.slice(b + 1); v.s.splice(b, 1, ...Array(n).fill(b)); v.e.splice(b, 1, ...Array(n).fill(b + 1)); v.lock = [b, b + n]; return v;
    } }, main: 'Spanish', item: (c) => byId(c.GRAMMAR_CLOZE, P[1]) };
    case 'tf': return one((c) => byId(c.GRAMMAR_TRANSFORM, P[1]).to, { item: (c) => byId(c.GRAMMAR_TRANSFORM, P[1]) });
    case 'ge': return one((c) => byId(c.GRAMMAR_ERRORS, P[1]).fix, { item: (c) => byId(c.GRAMMAR_ERRORS, P[1]), bad: raw((c) => byId(c.GRAMMAR_ERRORS, P[1]).bad) });
    case 'lr': { const r = (c) => byId(c.LISTEN_REPLY, P[1]); return P[2] === 'say' ? one((c) => r(c).say) : one((c) => r(c).opts[num(P[3])].es, { among: (c) => r(c).opts.map((o) => o.es) }); }
    case 'v': { if (P.length < 4) hand('the verb itself is the id that the conjugator, the drills and saved scores use; rename it by hand if it is really wrong'); return one((c) => c.ES_VERBS.find((v) => v.inf === P[1]).ex[num(P[3])][0]); }
    case 'pic': {
      if (P[1] === 'bodymap') return one((c) => own(c.PICTURE_BODYMAP, P[2] === 'ask' ? 'ask' : 'words')[num(P[3])].es);
      const s = (c) => byId(c.PICTURE_SETS, P[1]);
      return P[2] === 'say' ? one((c) => s(c).say[num(P[3])].es) : one((c) => byId(s(c).parts, P[2]).w);
    }
    case 'wp': { const p = (c) => byId(c.WORD_PAIRS, P[1]); return { f: { 'Word A': raw((c) => p(c).a), 'Word B': raw((c) => p(c).b) }, main: 'Word A', pair: true }; }
    case 'sp': {
      if (P[1] === 'guide') return { f: { Note: raw((c) => c.SOUND_PAIRS.guide.find((g) => g[0] === P[2])[2]) }, main: 'Note', english: 'explanation (English)' };
      const p = (c) => c.SOUND_PAIRS.items[num(P[1])]; return { f: { 'Word A': raw((c) => p(c)[1]), 'Word B': raw((c) => p(c)[3]) }, main: 'Word A', pair: true };
    }
    case 'num': {
      if (P[1] === 'clinic') return one((c) => c.ES_NUMBERS.clinical[num(P[2])][0], { quiz: true });
      const g = (c) => byId(c.ES_NUMBERS.groups, P[1]);
      if (P[2] === 'note') return { f: { English: htm((c) => g(c).note) }, main: 'English', english: 'note (English)' };
      return one((c) => g(c).rows[num(P[2])][1]);
    }
    case 'ex': {
      const dk = P.slice(2).join(':'), row2 = (c) => { const h = c.DICT_EX.filter((e) => e[0] === dk); return h.length === 1 ? h[0] : null; };
      return one((c) => row2(c)[1], { example: row2 });
    }
    case 'lq': return { f: { English: raw((c) => own(c.LISTEN_Q, P[1])[num(P[2])][0]) }, main: 'English', english: 'listening question (English)' };
    case 'fv': hand(FAITH_NO); break;
    case 'fa':
      if (P[1] === 'ustedes') hand(FAITH_NO);
      if (P[1] === 'prayer') return one((c) => byId(c.FAITH.prayers, P[2]).lines[num(P[3])][0]);
      if (P[1] === 'ask') return { f: { Spanish: raw((c) => c.FAITH.ask[num(P[2])].f), 'Tú': raw((c) => c.FAITH.ask[num(P[2])].c) }, main: 'Spanish', tu: 'Tú' };
      if (P[1] === 'vos') return one((c) => c.FAITH.vosGuide[num(P[2])][2]);
      break;
    default: {
      const g = toolPath(key); if (g) return one(g, { tool: true });
    }
  }
  return hand('this kind of key is not supported');
}
function toolPath(key) { // mood.* sud.* wd.* deesc.* discharge.* : the paths written by review_collect.js
  const m = /^(mood|sud|wd|deesc|discharge)\.(.+)$/.exec(key); if (!m) return null;
  const steps = m[2].split('.').flatMap((x) => { const y = /^([^[\]]+)((?:\[\d+\])*)$/.exec(x); return y ? [y[1], ...[...y[2].matchAll(/\d+/g)].map((z) => +z[0])] : [null]; });
  if (steps.includes(null)) return null;
  const go = (o, st) => st.reduce((x, y) => own(x, String(y)), o), leaf = (v) => (Array.isArray(v) ? v[0] : v);
  return (c) => {
    const M = c.PSYCH_MOOD, S = c.PSYCH_SUD, W = c.PSYCH_WD, [a, b, ...rest] = steps;
    if (m[1] === 'mood') { if (a === 'criteria') { const x = [].concat(M.mde, M.manic, M.manicGate, M.extra.mde, M.extra.manic)[b]; return go(x.q || x, rest); } return leaf(go(M, steps)); }
    if (m[1] === 'sud') {
      if (a === 'templates') return go([].concat(S.open || [], S.criteria || [], S.gambling || [], S.remission || [])[b], rest);
      if (['screens', 'mi', 'nurse'].includes(a)) return leaf(go(S, steps));
      return go(byId(S.substances, a), [b, ...rest]);
    }
    if (m[1] === 'wd') { if (a === 'CIWA' || a === 'COWS') return go(W[a].items.find((x) => x.k === b), rest); return go(W, steps); }
    if (m[1] === 'deesc') return go(c.PSYCH_DEESC, steps);
    if (a === 'answers') { const v = own(c.PSYCH_DISCHARGE.answers, b); return leaf(rest.length ? [].concat(v)[rest[0]] : v); }
    return go(byId(c.PSYCH_DISCHARGE.fields, a), [b, ...rest]);
  };
}
const viewOf = (get, ctx) => { try { return get(ctx) || null; } catch (e) { return null; } };

/* ---------- old text -> new text, as edits of the data string ---------- */
function wordDiff(a, b) { // hunks { i, j, t } in units of a
  const x = tokens(a), y = tokens(b); let p = 0, s = 0;
  while (p < x.length && p < y.length && x[p] === y[p]) p++;
  while (s < x.length - p && s < y.length - p && x[x.length - 1 - s] === y[y.length - 1 - s]) s++;
  const A = x.slice(p, x.length - s), B = y.slice(p, y.length - s), n = A.length, m = B.length;
  let off = x.slice(0, p).join('').length;
  if (!n || !m || n * m > 4e6) return n || m ? [{ i: off, j: off + A.join('').length, t: B.join('') }] : [];
  const T = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) T[i][j] = A[i] === B[j] ? T[i + 1][j + 1] + 1 : Math.max(T[i + 1][j], T[i][j + 1]);
  const out = []; let i = 0, j = 0, cur = null;
  while (i < n || j < m) {
    if (i < n && j < m && A[i] === B[j]) { off += A[i].length; i++; j++; cur = null; continue; }
    if (!cur) out.push(cur = { i: off, j: off, t: '' });
    if (j >= m || (i < n && T[i + 1][j] >= T[i][j + 1])) { off += A[i].length; cur.j = off; i++; } else cur.t += B[j++];
  }
  return out;
}
function hunksFor(v, now) { // → hunks in v.base { a, b, t }
  if (v.cells) {
    const parts = now.split(' | ');
    if (parts.length !== v.cells.length) hand('the number of table cells (separated by " | ") changed');
    return v.cells.flatMap((c, k) => (parts[k] === c.text ? [] : hunksFor(c, parts[k])));
  }
  const at = (k) => { // offset in base between text units k-1 and k, or null when a tag sits there
    const L = k > 0 ? v.e[k - 1] : v.lo, R = k < v.s.length ? v.s[k] : v.hi;
    if (L === R || (!v.html && (k === 0 || k === v.s.length))) return k > 0 ? L : R;
    return /[<]/.test(v.base.slice(L, R)) ? null : (k > 0 ? L : R);
  };
  const text = v.text;
  return wordDiff(text, now).map((h) => {
    if (v.lock && h.i < v.lock[1] && h.j > v.lock[0]) hand('the fix changes the answer that goes in the blank: s, a, opts and why must be edited together');
    let t = h.t;
    const conv = (x) => (v.html ? x.replace(/&/g, '&amp;') : x);
    if (h.j > h.i) {
      for (let k = h.i; k < h.j - 1; k++) if (v.e[k] !== v.s[k + 1] && v.s[k] !== v.s[k + 1]) hand('the changed words cross HTML formatting (bold, italics) in the lesson text');
      return { a: v.s[h.i], b: v.e[h.j - 1], t: conv(t) };
    }
    let k = h.i, p = at(k); // a pure insertion may slide along equal text until it is not next to a tag
    const slide = (dir) => { let kk = h.i, tt = h.t, q = null; while (q == null) { if (dir < 0) { if (kk === 0 || text[kk - 1] !== tt[tt.length - 1]) return; tt = tt[tt.length - 1] + tt.slice(0, -1); kk--; } else { if (kk === text.length || text[kk] !== tt[0]) return; tt = tt.slice(1) + tt[0]; kk++; } q = at(kk); } p = q; t = tt; k = kk; };
    if (p == null) slide(-1); if (p == null) slide(1);
    if (p == null) hand('words are added right next to HTML formatting (bold, italics): it is unclear on which side they belong');
    if (v.lock && k > v.lock[0] && k < v.lock[1]) hand('the fix changes the answer in the blank');
    return { a: p, b: p, t: conv(t) };
  }).sort((x, y) => x.a - y.a);
}
const splice = (base, hs) => hs.slice().reverse().reduce((s, h) => s.slice(0, h.a) + h.t + s.slice(h.b), base);

/* ---------- locate + patch + verify ---------- */
class State {
  constructor(app) { this.app = app; this.src = Object.assign({}, app.src); this.ctx = load(app.files, this.src); }
  // edits = [{ get(ctx) → view, now }]; all or nothing. extraOk(was, now) accepts values the app derives from the literal.
  apply(edits, extraOk) {
    const keep = { src: this.src, ctx: this.ctx }, places = [], also = [];
    try {
      for (const ed of edits) {
        const v = ed.get(this.ctx); if (!v) hand('value not found after the previous edit');
        if (v.text === ed.now) continue;
        const hs = hunksFor(v, ed.now), want = splice(v.base, hs);
        const r = this.place(ed.get, v, hs, want, ed.now, extraOk);
        places.push(r.where); also.push(...r.also);
      }
      for (const ed of edits) { const v = viewOf(ed.get, this.ctx); if (!v || v.text !== ed.now) hand('the two corrections of this row share one string in the source'); }
      return { places, also };
    } catch (e) { this.src = keep.src; this.ctx = keep.ctx; throw e; }
  }
  place(get, v, hs, want, now, extraOk) {
    const cand = [];
    for (const f of this.app.files) for (const L of litsOf(this.src[f])) {
      if (!L.text || (L.text !== v.base && (L.text.length < 6 || L.text.length >= v.base.length))) continue;
      for (let k = v.base.indexOf(L.text); k >= 0; k = v.base.indexOf(L.text, k + 1)) if (hs.every((h) => h.a >= k && h.b <= k + L.text.length)) cand.push({ f, L, hs: hs.map((h) => ({ a: h.a - k, b: h.b - k, t: h.t })) });
    }
    if (!cand.length) hand('no single string in the source holds this text (it is put together by code, e.g. from a template or a shared line)');
    let list = cand;
    if (cand.length > 1) { // mark every candidate, reload once, and read which mark reaches the target
      try {
        const src = Object.assign({}, this.src), per = {};
        cand.forEach((c, n) => { if (!cand.slice(0, n).some((d) => d.L === c.L)) (per[c.f] = per[c.f] || []).push({ L: c.L, n }); });
        Object.entries(per).forEach(([f, l]) => { l.sort((a, b) => b.L.end - a.L.end).forEach(({ L, n }) => { src[f] = src[f].slice(0, L.end) + '\uE000' + n + '\uE001' + src[f].slice(L.end); }); });
        const t = get(load(this.app.files, src)); const ids = [...t.base.matchAll(/\uE000(\d+)\uE001/g)].map((m) => cand[+m[1]].L);
        if (ids.length) list = cand.filter((c) => ids.includes(c.L));
      } catch (e) { /* the marks broke something (a string used as a key): try one by one */ }
    }
    if (list.length > 80) hand('this text is in ' + list.length + ' places and the right one could not be told apart');
    let why = '';
    for (const c of list) {
      const src = Object.assign({}, this.src, { [c.f]: patchLiteral(this.src[c.f], c.L, c.hs) }); let ctx, nv;
      try { ctx = load(this.app.files, src); } catch (e) { why = why || 'the file no longer loads after the edit'; continue; }
      nv = viewOf(get, ctx);
      if (!nv || nv.base !== want || nv.text !== now) continue;
      const ds = diff(this.ctx, ctx), same = (d) => d.was === v.base && d.now === want;
      const bad = ds.filter((d) => !same(d) && !(typeof d.was === 'string' && typeof d.now === 'string' && extraOk(d.was, d.now)));
      if (!ds.some(same) || bad.length) { why = 'the same source string also feeds other values that would change differently (' + bad.slice(0, 3).map((d) => d.at).join(', ') + ')'; continue; }
      this.src = src; this.ctx = ctx; scripts.set(c.f, { text: src[c.f], script: new vm.Script(src[c.f], { filename: c.f }) });
      return { where: c.f + ':' + src[c.f].slice(0, c.L.s[c.hs[0].a] || c.L.start).split('\n').length, also: ds.filter((d) => !same(d)).map((d) => d.at).concat(ds.filter(same).slice(1).map((d) => d.at)) };
    }
    return hand(why || 'the string in the source could not be identified');
  }
  find(text, limit = 6) { const out = []; for (const f of this.app.files) for (const L of litsOf(this.src[f])) if (L.text.includes(text)) { out.push(f + ':' + this.src[f].slice(0, L.start + (L.s[L.text.indexOf(text)] - L.start)).split('\n').length); if (out.length >= limit) return out; } return out; }
}

/* ---------- one row ---------- */
const MARKS = /^(ok|okay|yes|sí|si|good|fine|bien|correct|correcto|correcta|igual|same|x|no|n\/?a|-+|✓|✔|\?+)[.!]?$/i;
const ENG = /\b(the|should|shouldn't|instead|replace|delete|remove|wrong|better|sounds|maybe|use|means|change)\b/i;
const shown = (key, r) => (key.startsWith('lq:') ? r.English : r.Usted || r.Spanish || r['Spanish draft'] || r.Text || (r['Word A'] && r['Word A'] + ' / ' + r['Word B']) || (/^(num|str)/.test(key) ? r.English : r.Note) || r.English || '');
const placeholders = (s) => (s.match(/\{\w+\}|_{2,}/g) || []).sort().join(' ');
const tagsIn = (s) => (s.match(/<[^>]*>/g) || []).join('');
function split2(fix, a, b) { // "x / y" where a and b may contain " / " themselves → [x, y] | [x] | null
  const p = fix.split(/\s+\/\s+/), na = a.split(/\s+\/\s+/).length, nb = b.split(/\s+\/\s+/).length;
  if (p.length === na + nb) return [p.slice(0, na).join(' / '), p.slice(na).join(' / ')];
  return p.length === na ? [fix] : null;
}
function clean(fix, cur, notes) {
  let t = norm(fix).replace(/\u00A0/g, ' ');
  if (!/[“”]/.test(cur) && /[“”]/.test(t)) { t = t.replace(/[“”]/g, '"'); notes.push('curly double quotes in the Fix were made straight, as in the current text'); }
  if (!/[‘’]/.test(cur) && /[‘’]/.test(t)) { t = t.replace(/[‘’]/g, '\''); notes.push('curly apostrophes in the Fix were made straight'); }
  return t;
}
function check(t, cur, R, what) {
  if (!t) hand('empty correction');
  if (/[\u0000-\u0009\u000B-\u001F\u007F\uE000-\uF8FF\uFFFD]/.test(t)) hand('the Fix has control characters');
  if (/\n/.test(t) && !/\n/.test(cur)) hand('the Fix has a line break');
  if (MARKS.test(t) && !(wordsOf(cur).length <= 2 && t.length >= cur.length / 3)) hand('the Fix looks like a mark ("' + t + '"), not a corrected text');
  if (/^=/.test(t) && !/^=/.test(cur)) hand('the Fix is a spreadsheet formula');
  if (/&#?\w+;/.test(t) && !/&#?\w+;/.test(cur)) hand('the Fix has an HTML entity');
  if (/[<>]/.test(t) && (R.f[what] && tagsIn(t) !== tagsIn(cur) || t.replace(/<[^>]*>/g, '').match(/[<>]/g)?.length !== cur.replace(/<[^>]*>/g, '').match(/[<>]/g)?.length)) hand('the Fix has < or > (HTML) that the current text does not have');
  if (placeholders(t) !== placeholders(cur)) hand('the placeholders ({name} or ___) of the current text must stay as they are');
  if (t.includes(BLANK)) hand('the Fix has a blank ' + BLANK + '; it must be the full sentence');
  if (!R.english) {
    if (ENG.test(t) && !ENG.test(cur)) hand('the Fix looks like a remark in English, not a corrected text');
    if (/ \/ /.test(t) && !/ \/ /.test(cur)) hand('the Fix has " / ": two alternatives? Choose one');
    if (/^(tú|tu|usted|ud\.?)\s*:/i.test(t)) hand('the Fix is labelled (usted: / tú:)');
  }
}

function applyRow(st, item, cur, R) {
  const { row, key } = item, notes = [], edits = [];
  const V = {}; Object.entries(R.f).forEach(([col, get]) => { V[col] = viewOf(get, st.ctx); });
  const main = V[R.main]; if (!main) hand('the value behind this key could not be read');
  Object.entries(V).forEach(([col, v]) => { if (v && v.text !== String(cur[col] == null ? '' : cur[col])) hand('the text behind this key could not be matched to the workbook row (' + col + ')'); });
  const second = R.tu || (R.pair ? 'Word B' : null), old2 = second && V[second] ? V[second].text : '';
  let now = clean(row.Fix, main.text + old2, notes), now2 = null;
  if (R.pair) {
    const p = split2(now, main.text, old2); if (!p || p.length !== 2) hand('a pair needs both words in Fix, as "a / b"');
    [now, now2] = p;
  } else if (R.tu) {
    const p = split2(now, main.text, old2 || main.text); if (!p) hand('the Fix has " / " in an unclear place (expected: usted, or usted / tú)');
    now = p[0]; if (p.length === 2) { now2 = p[1]; if (!old2) hand('this line has no tú version in the data, but the Fix gives two'); }
    if (now2 == null && old2 && old2 !== main.text && sim(now, old2) > sim(now, main.text) && now !== main.text) hand('the single Fix looks like the tú line, not the usted line');
  }
  check(now, main.text, R, R.main); if (now2 != null) check(now2, old2, R, second);
  item.old = main.text + (now2 != null ? ' / ' + old2 : ''); item.now = now + (now2 != null ? ' / ' + now2 : '');
  if (now === main.text && (now2 == null || now2 === old2)) return { noop: true };
  if (now !== main.text) edits.push({ get: R.f[R.main], now });
  if (now2 != null && now2 !== old2) edits.push({ get: R.f[second], now: now2 });
  if (R.tu && now2 == null && old2) notes.push(old2 === main.text ? 'the tú line has the same text and was NOT changed: "' + old2 + '"' : 'only the usted line was corrected; check the tú line: "' + old2 + '"');
  if (!R.english && !R.pair && wordsOf(main.text).length >= 5 && sim(now, main.text) < 0.25) notes.push('CHECK: very different from the current text (is it a correction, or a remark?)');
  if (R.english) notes.push('English-only row: ' + R.english);

  const removed = () => wordsOf(main.text).filter((w) => w.length > 2 && !wordsOf(now).includes(w));
  const mentions = (t, what) => { const w = removed().filter((x) => hasWord(String(t || ''), x)); if (w.length) notes.push(what + ' still mentions: ' + w.join(', ')); };
  if (R.dict) {
    if (/[|#\n]/.test(now)) hand('| and # are separators in the dictionary');
    const ref = R.dict.head + '|' + R.dict.en, uses = [];
    for (const f of st.app.files) for (const L of litsOf(st.src[f])) if (L.text === ref) uses.push(f + ':' + st.src[f].slice(0, L.start).split('\n').length);
    if (uses.length) hand('the headword is a key: change it together with its references "' + ref + '" in ' + uses.join(', '));
    if (st.ctx.DICT_RAW.some((b) => b.split('\n').some((l) => { const x = l.split('|'); return x.length > 1 && x[0].trim() === now && x[1].trim() === R.dict.en; }))) hand('the dictionary already has "' + now + '|' + R.dict.en + '"');
    const { fi, head } = R.dict;
    edits[0].get = (c) => (c === st.ctx && R.f.Spanish(c)) || R.dict.find(c, now) || R.f.Spanish(c);
    const roots = st.ctx.DICT_RAW.join('\n').split('\n').filter((l) => (l.split('|')[4] || '').trim() === head).length;
    notes.push('dictionary headword changed in ' + st.app.dictFiles[fi] + ' (line kept in place)' + (roots ? '; ' + roots + ' line(s) still have the root "' + head + '"' : ''));
  }
  if (R.example) {
    const e = R.example(st.ctx), need = e[4] || String(e[0]).split('|')[0];
    if ((now.match(new RegExp('(?<![\\p{L}\\p{N}])' + esc(need).replace(/\s+/g, '\\s+') + '(?![\\p{L}\\p{N}])', 'giu')) || []).length !== 1) hand('the example must contain "' + need + '" exactly once (5th element of the row = the form of the headword); edit both together');
    const n = now.split(/\s+/).length; if (n < 4 || n > 12) notes.push('examples_check wants 4 to 12 words; this has ' + n);
  }
  if (key.startsWith('cz:')) {
    const x = R.item(st.ctx), b = x.s.indexOf(BLANK), s2 = splice(x.s, hunksFor(main, now)), b2 = s2.indexOf(BLANK);
    if ((x.s[b - 1] || '') !== (s2[b2 - 1] || '') || (x.s[b + 1] || '') !== (s2[b2 + 1] || '')) hand('the fix changes what touches the blank: edit s by hand');
    notes.push('cloze sentence: check that the other options (' + x.opts.filter((o) => o !== x.a).join(', ') + ') are still wrong'); mentions(x.why, 'why');
  }
  if (key.startsWith('tf:')) {
    const x = R.item(st.ctx);
    if ([].concat(x.alt || []).includes(now)) hand('the fix is already an accepted alternative: swap `to` and `alt` by hand');
    if ([].concat(x.wrong || []).includes(now)) hand('the fix is one of the `wrong` options: edit the item by hand');
    if ([].concat(x.from || []).includes(now)) hand('the fix is the same as `from`');
    notes.push('ANSWER CHANGED (the model answer): check alt, wrong and en of this item');
  }
  if (key.startsWith('ge:')) {
    const x = R.item(st.ctx), w = (s) => s.trim().split(/ +/), a = w(x.bad), b = w(x.fix), sp = (u, v) => { let p = 0, s = 0; while (p < u.length && p < v.length && u[p] === v[p]) p++; while (s < u.length - p && s < v.length - p && u[u.length - 1 - s] === v[v.length - 1 - s]) s++; return [p, s]; };
    const [p, s] = sp(a, b), lo = b.slice(0, p).join(' ').length, hi = x.fix.length - b.slice(b.length - s).join(' ').length;
    const hs = hunksFor(main, now), outside = hs.every((h) => h.b <= lo || (s && h.a >= hi));
    let bad = x.bad;
    if (outside) {
      const d = x.bad.length - x.fix.length;
      bad = splice(x.bad, hs.map((h) => (h.b <= lo ? h : { a: h.a + d, b: h.b + d, t: h.t })));
      edits.push({ get: R.bad, now: bad }); notes.push('the same words were corrected in the wrong version too: "' + bad + '"');
    } else notes.push('ANSWER CHANGED: check why ("' + x.why + '")');
    const A = w(bad), B = w(now), [p2, s2] = sp(A, B), end = A.length - s2;
    const okI = end > p2 ? x.i >= p2 && x.i < end : x.i === p2 - 1 || x.i === p2;
    if (bad === now || !okI || end - p2 > 3 || B.length - s2 - p2 > 3) hand('after this fix the wrong version ("' + x.bad + '") no longer differs from the right one only at the marked word: edit bad, fix and i together');
    mentions(x.why, 'why');
  }
  if (R.among && R.among(st.ctx).includes(now)) hand('another option of this item already has this text');
  if (R.quiz) notes.push('quiz question: check that the options and the answer still fit' + (row.Options ? ' (' + norm(row.Options).slice(0, 120) + ')' : ''));
  if (R.why) mentions(row.English, 'the explanation');
  if (R.gloss) { const lost = (R.gloss(st.ctx) || []).map((g) => g[0]).filter((g) => hasWord(main.text, g) && !hasWord(now, g)); if (lost.length) notes.push('gloss words no longer in the paragraph: ' + lost.join(', ')); }

  const c0 = st.ctx, alc = c0.PSYCH_SUD && c0.PSYCH_SUD.substances[0];
  const extraOk = (was, neu) => edits.some((ed, i) => {
    const o = i === 0 && now !== main.text ? main.text : old2;
    if (R.dict || !o || o.length < 3) return false;
    if (was === o && neu === ed.now) return true;
    if (was.split(' / ').includes(o) && neu === was.split(' / ').map((z) => (z === o ? ed.now : z)).join(' / ')) return true; // option lists in notes
    if (!R.tool || !alc) return false;
    if (was === c0.PSYCH_SUD.fill(o, alc) && neu === c0.PSYCH_SUD.fill(ed.now, alc)) return true; // alcohol version of a template
    if (!Object.values(alc).includes(o)) return false; // {s} {sa} {w} {u} of the alcohol version; de + el = del, a + el = al
    const cut = o.startsWith('el ') && ed.now.startsWith('el ') ? 1 : 0, x = o.slice(cut), y = ed.now.slice(cut);
    return was.includes(x) && neu === was.split(x).join(y);
  });
  const r = st.apply(edits, extraOk);
  if (r.also.length) notes.push('the same source string also feeds: ' + [...new Set(r.also)].slice(0, 5).join(', '));
  item.places = r.places; item.pairs = edits.map((ed, i) => [i === 0 && now !== main.text ? main.text : (R.bad && i ? R.bad(c0).text : old2), ed.now]);
  return { notes };
}

/* the old text elsewhere, looked up after all edits */
function elsewhere(st, engines, old, now) {
  const same = [], inside = [], quoted = [], n = wordsOf(old).length, long = n >= 3 && old.length >= 12, core = old.replace(/^["“¿¡\s]+|["”.\s]+$/g, '');
  for (const f of st.app.files) {
    const src = st.src[f], at = (L, k) => f + ':' + src.slice(0, L.s[k] || L.start).split('\n').length;
    for (const L of litsOf(src)) {
      if (L.text === old) same.push(at(L, 0));
      else if (long && L.text.length > core.length && L.text.includes(core) && !L.text.includes(now)) inside.push(at(L, L.text.indexOf(core)));
      else if (long && L.text.length >= 15 && L.text.length < old.length) { if (L.core === undefined) { L.core = L.text.replace(/^["“\s]+|["”.\s]+$/g, ''); if (wordsOf(L.core).length < 4) L.core = ''; } if (L.core && old.includes(L.core) && !now.includes(L.core)) quoted.push(at(L, 0)); }
    }
  }
  if (long) engines.forEach(([f, t]) => { if (t.includes(old)) same.push(f); });
  const show = (l) => l.slice(0, 8).join(', ') + (l.length > 8 ? ' and ' + (l.length - 8) + ' more' : ''), out = [];
  if (same.length) out.push('SAME TEXT elsewhere, still uncorrected: ' + show(same));
  if (inside.length) out.push('old text is part of longer text: ' + show(inside));
  if (quoted.length) out.push('a quote of the old line may need the same change: ' + show(quoted));
  return out;
}

/* ---------- main ---------- */
function main(argv) {
  const pos = []; let write = false, report = null, json = null;
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--write') write = true; else if (argv[i] === '--report') report = argv[++i]; else if (argv[i] === '--json') json = argv[++i];
    else if (argv[i].startsWith('--')) throw new Error('unknown option ' + argv[i]); else pos.push(argv[i]);
  }
  if (pos.length !== 2 || report === undefined || json === undefined) throw new Error('usage: node review_apply.js <app folder> <workbook.xlsx> [--write] [--report out.md] [--json out.json]');
  const root = path.resolve(pos[0]), book = path.resolve(pos[1]);
  if (!fs.existsSync(path.join(root, 'index.html'))) throw new Error('no index.html in ' + root);
  if (!fs.statSync(book).isFile()) throw new Error('not a file: ' + book);
  const run = (cmd, args) => { const r = cp.spawnSync(cmd, args, { encoding: 'utf8', maxBuffer: 1 << 29, timeout: 300000 }); if (r.error || r.status !== 0) throw new Error(cmd + ' failed: ' + (r.error ? r.error.message : String(r.stderr).trim().split('\n').slice(-2).join(' '))); return JSON.parse(r.stdout); };
  const wb = run('python3', ['-I', '-c', PY, book]);
  if (!wb.sheets.length) throw new Error('no sheet with a Where (or Key) and a Fix column');
  const now = run(process.execPath, [path.join(__dirname, 'review_collect.js'), root]);

  const index = new Map(); // sheet kind + key → current rows
  const id = (sheet, key) => (sheet === 'Strings' ? 'str\n' : 'w\n') + key;
  Object.entries(now).forEach(([sheet, rows]) => { if (Array.isArray(rows)) rows.forEach((r) => { const k = id(sheet, r.Where || r.Key); if (!index.has(k)) index.set(k, []); index.get(k).push({ sheet, r }); }); });

  const app = openApp(root), st = new State(app);
  const engines = fs.readdirSync(path.join(root, 'js')).filter((f) => f.endsWith('.js') && !app.files.includes('js/' + f)).map((f) => ['js/' + f, fs.readFileSync(path.join(root, 'js', f), 'utf8')]);
  const done = [], stale = [], byHand = [], comments = [], noop = [];
  for (const x of wb.rows) {
    const r = {}; Object.keys(x.r).forEach((k) => { r[k] = x.r[k]; if (/^(fix|comment|where|key)$/i.test(k)) r[k[0].toUpperCase() + k.slice(1).toLowerCase()] = x.r[k]; });
    const key = norm(r.Where || r.Key), fix = norm(r.Fix);
    const comment = norm(r.Comment).split(PREFLAG).join('').replace(/^[;\s]+|[;\s]+$/g, '');
    const sheet = r.Where === undefined ? 'Strings' : x.sheet, item = { sheet: x.sheet, n: x.n, key, row: r, fix, comment, notes: [] };
    if (!fix) { if (comment) { const c = (index.get(id(sheet, key)) || [])[0]; item.old = c ? shown(key, c.r) : ''; comments.push(item); } continue; }
    let R = null;
    try {
      const hits = index.get(id(sheet, key)) || [];
      let hit = hits.filter((h) => !key.startsWith('dict:') || norm(h.r.English) === norm(r.English));
      item.old = hit.length ? norm(shown(key, hit[0].r)) : norm(shown(key, r));
      if (!hit.length) hand(hits.length ? 'several meanings have this headword and none has this English' : 'this key is not in the app any more');
      if (hit.length > 1) hand('this key and English are on ' + hit.length + ' lines');
      const cur = hit[0].r; R = resolve(sheet, key, r, app);
      const cols = Object.keys(R.f).filter((c) => r[c] !== undefined);
      const changed = cols.filter((c) => norm(r[c]) !== norm(cur[c]));
      const both = R.pair || (R.tu && split2(fix, norm(r[R.main]), norm(r[R.tu]) || norm(r[R.main]))?.length === 2);
      if (!cols.includes(R.main)) hand('the column "' + R.main + '" is missing in the workbook');
      if (changed.includes(R.main) || (changed.length && both)) {
        const target = [cur[R.main], both ? cur[R.tu || 'Word B'] : null].filter((z) => z != null).join(' / ');
        if (norm(target) === fix) { noop.push(item); continue; }
        item.was = changed.map((c) => r[c]).join(' / '); item.old = changed.map((c) => cur[c]).join(' / '); stale.push(item); continue;
      }
      const res = applyRow(st, item, cur, R);
      if (res.noop) { noop.push(item); continue; }
      item.notes = res.notes; if (changed.length) item.notes.push('the ' + changed.join(', ') + ' column changed since the workbook was made');
      done.push(item);
      // the collector rows of the same key follow the edit, so a second row for the key is seen as stale
      if (R.pair || R.tu) { Object.entries(R.f).forEach(([c, g]) => { const v = viewOf(g, st.ctx); if (v) cur[c] = v.text; }); } else cur[R.main] = item.now;
    } catch (e) {
      if (!(e instanceof Hand)) { if (!(e instanceof TypeError || e instanceof RangeError)) throw e; e.message = 'the key could not be resolved (' + e.message + ')'; }
      item.why = e.message; const t = String(item.old || '');
      item.places = t.length > 3 ? st.find(t, 4) : [];
      if (!item.places.length) { const g = originOf(now.__origin, key, app); item.places = g ? [g] : /^(cz|tf|wp):[\w-]{4,}$/.test(key) ? st.find(key.slice(3), 1) : []; }
      byHand.push(item);
    }
  }
  done.forEach((it) => { it.pairs.forEach(([o, n]) => { if (o) it.notes.push(...elsewhere(st, engines, o, n)); }); });

  const files = app.files.filter((f) => st.src[f] !== app.src[f]);
  if (files.length) load(app.files, st.src);
  if (write) {
    files.forEach((f) => { if (fs.readFileSync(path.join(root, f), 'utf8') !== app.src[f]) throw new Error(f + ' changed on disk while the tool ran; nothing was written'); });
    files.forEach((f) => fs.writeFileSync(path.join(root, f), st.src[f]));
  }

  const q = (s) => String(s == null ? '' : s).replace(/[\u0000-\u001F\u007F-\u009F\u200E\u200F\u202A-\u202E\u2066-\u2069]+/g, ' ').slice(0, 700);
  const T = [], head = (t) => T.push('', '## ' + t), li = (it) => '- ' + q(it.key) + ' (' + q(it.sheet) + ' row ' + it.n + ')' + ((it.places || []).length ? ' in ' + it.places.join(', ') : '');
  const add = (it, l) => { T.push(li(it)); l.filter((y) => y[1]).forEach(([k, v]) => T.push('    ' + k + ': ' + q(v))); it.notes.forEach((n) => T.push('    note: ' + q(n))); };
  T.push('# Review apply: ' + (write ? 'WRITTEN' : 'DRY RUN, nothing changed'), '', 'App: ' + q(root), 'Workbook: ' + q(book));
  if (done.length) { head((write ? 'Applied' : 'Would apply') + ' (' + done.length + ')'); done.forEach((it) => add(it, [['old', it.old], ['new', it.now], ['comment', it.comment]])); }
  if (stale.length) { head('Stale: text changed since the workbook was made (' + stale.length + ')'); stale.forEach((it) => add(it, [['in the workbook', it.was], ['in the app now', it.old], ['fix', it.fix], ['comment', it.comment]])); }
  if (byHand.length) { head('By hand (' + byHand.length + ')'); byHand.forEach((it) => add(it, [['why', it.why], ['current', it.old], ['fix', it.fix], ['comment', it.comment]])); }
  if (comments.length) { head('Comments to read, no Fix (' + comments.length + ')'); comments.forEach((it) => add(it, [['text', it.old], ['comment', it.comment]])); }
  if (noop.length) T.push('', 'Nothing to do on ' + noop.length + ' row(s): the Fix is what the app already says.');
  const odd = wb.skipped.filter((s) => !/^how to use$/i.test(s)); if (odd.length) T.push('', 'WARNING: sheets without a Where and a Fix column were not read: ' + odd.map(q).join(', '));
  T.push('', (write ? 'Files changed: ' : 'Files that would change: ') + (files.join(', ') || 'none'), '');
  const sum = 'REVIEW APPLY: ' + (done.length + stale.length + byHand.length) + ' fixes, ' + done.length + (write ? ' applied, ' : ' would apply, ') + stale.length + ' stale, ' + byHand.length + ' by hand, ' + comments.length + ' comments';
  const next = write ? 'Next: node tools/collect-texts.js (new clips are recorded after the push), tests/data_check.js and the other *_check.js (tests/suite.sh <app> <port> <label> fast), make_offline_list.py, check_sw.py; then clear `draft` / REVIEWED for the files she signed off.'
    : 'Next: read the report, then run again with --write; after that tools/collect-texts.js, data_check (and the other *_check.js), make_offline_list.py.';
  if (report) fs.writeFileSync(report, T.concat(sum, next, '').join('\n'));
  if (json) fs.writeFileSync(json, JSON.stringify({ files, done, stale, byHand, comments, noop }, (k, v) => (k === 'row' ? undefined : v), 1));
  process.stdout.write(T.concat(sum, next, '').join('\n'));
}
function originOf(o, key, app) {
  const p = key.split(':'), m = { l: 'lesson', lt: 'lesson', r: 'reading', d: 'dialogue', c: 'case', dc: 'discharge', mc: 'mse', ec: 'eot', ge: 'error', lr: 'reply', lx: 'extra', nt: 'nurseTools', p: 'section', pa: 'section' }[p[0]];
  if (m) { const f = own((o || {})[m], p[1]); return f ? 'js/data/' + f + '.js' : ''; }
  if (p[0] === 'fv') return 'js/bible-vosotros.js'; if (p[0] === 'fa') return 'js/data/faith.js';
  if ((p[0] === 'dict' || p[0] === 'ex') && app.files.includes('js/data/' + p[1] + '.js')) return 'js/data/' + p[1] + '.js';
  return '';
}

if (require.main === module) {
  try { main(process.argv.slice(2)); } catch (e) { process.stderr.write('REVIEW APPLY ERROR: ' + (process.env.DEBUG ? e.stack : e.message) + '\n'); process.exitCode = 1; }
}
module.exports = { literals, load, openApp, diff, resolve, viewOf };
