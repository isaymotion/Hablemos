#!/usr/bin/env node
/* Test of review_apply.js. Usage: node tests/review_apply_test.js [app folder] [--seed n] [--per n] [--keep]
   Copies js, data, tools and index.html of the app (no audio) to a new temp folder, makes a workbook with --per synthetic
   fixes (default 1) on random rows of every key form plus special rows, runs the tool (dry, then --write) on the COPY, and
   checks with a fresh run of review_collect.js and a leaf-by-leaf comparison of the data. The app folder is only read.
   Prints: REVIEW APPLY TEST OK <counts per key form>   (exit 1 with the problems otherwise). */
'use strict';
const fs = require('fs'), os = require('os'), path = require('path'), cp = require('child_process'), vm = require('vm');
const arg = process.argv.slice(2), opt = (n, d) => { const k = arg.indexOf(n); return k < 0 ? d : +arg.splice(k, 2)[1]; };
const seed0 = opt('--seed', Date.now() % 1e6), per = opt('--per', 1), keep = arg.includes('--keep'), app = path.resolve(arg.find((a) => a[0] !== '-') || '/home/claude/hablemos');
let seed = seed0; const rnd = () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const errs = [], ok = (c, m) => { if (!c) errs.push(m); return c; };
const T = require('./review_apply.js');

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'review-apply-')), copy = path.join(tmp, 'app');
fs.mkdirSync(copy); ['js', 'data', 'tools', 'index.html'].forEach((f) => fs.cpSync(path.join(app, f), path.join(copy, f), { recursive: true }));
const collect = () => { const r = cp.spawnSync(process.execPath, [path.join(__dirname, 'review_collect.js'), copy], { encoding: 'utf8', maxBuffer: 1 << 29 }); if (r.status) throw new Error(r.stderr); return JSON.parse(r.stdout); };
const before = collect(), A = T.openApp(copy), ctx = T.load(A.files, A.src);
const all = []; Object.entries(before).forEach(([sheet, rows]) => { if (Array.isArray(rows)) rows.forEach((r) => all.push({ sheet, r, key: r.Where || r.Key })); });
const COLS = ['Usted', 'Spanish', 'Spanish draft', 'Text', 'Word A'];
const col = (r) => (String(r.Where).startsWith('lq:') ? 'English' : COLS.find((c) => r[c])) || (r.Kind && /^note/.test(r.Kind) ? 'English' : 'Note');

/* key forms */
const form = (x) => {
  const p = x.key.split(':'), k = p[0];
  if (x.sheet === 'Strings') return 'strings'; if (x.sheet === 'Tools') return 'tools.' + /^\w+/.exec(x.key)[0];
  if (k === 'a') return p[1] === 'common' ? 'a:common' : 'a';
  if (k === 'c') return p[3] === 'line' ? 'c:line' : 'c'; if (k === 'dc' || k === 'ec') return k + (p[3] === 'quote' ? ':quote' : '');
  if (k === 'mc') return p[2] === 'cc' ? (p[3] ? 'mc:cc:opt' : 'mc:cc') : p[3] === 'ev' ? 'mc:ev' : p[3] === 'quote' ? 'mc:quote' : 'mc';
  if (k === 'l' || k === 'lx') return k + ':' + p[2]; if (k === 'r') return 'r:' + p[2].replace(/\d+$/, '');
  if (k === 'lr') return 'lr:' + p[2]; if (k === 'v') return p[2] ? 'v:ex' : 'v'; if (k === 'fa') return 'fa:' + p[1];
  if (k === 'pic') return p[1] === 'bodymap' ? 'pic:bodymap:' + p[2] : p[2] === 'say' ? 'pic:say' : 'pic';
  if (k === 'num') return p[1] === 'clinic' ? 'num:clinic' : p[2] === 'note' ? 'num:note' : 'num'; if (k === 'sp') return p[1] === 'guide' ? 'sp:guide' : 'sp';
  return k;
};
const NEVER = new Set(['fv', 'fa:ustedes', 'v']);
const refs = new Set(); A.files.forEach((f) => T.literals(A.src[f]).forEach((L) => { if (/^[^|\n]+\|[^|\n]+$/.test(L.text)) refs.add(L.text); }));
const bodyOf = new Map(ctx.LESSONS.map((l) => [l.id, l.body]));
const words = (s) => [...s.matchAll(/(?<![{\p{L}])\p{L}{3,}(?![}\p{L}])/gu)];
// change one word: w → w + "ñé"
function synth(x) {
  const c = col(x.r), t = x.r[c]; if (!t) return null; let w = words(t);
  if (x.key.startsWith('cz:')) { const i = x.r['With the blank'].indexOf('\uFF3F'); w = w.filter((m) => m.index + m[0].length < i || m.index >= i + x.r.Answer.length); }
  if (x.key.startsWith('ex:')) { const need = (/appears as: (.*)$/.exec(x.r.Note) || [0, x.r.Headword])[1].toLowerCase(), i = t.toLowerCase().indexOf(need); w = w.filter((m) => m.index + m[0].length <= i || m.index >= i + need.length); }
  if (x.key.startsWith('dict:') && refs.has(x.r.Spanish + '|' + x.r.English)) return null;
  if (!w.length) return null;
  const m = w[Math.floor(rnd() * w.length)], one = t.slice(0, m.index) + m[0] + 'ñé' + t.slice(m.index + m[0].length);
  const fix = c === 'Word A' ? one + ' / ' + x.r['Word B'] : one;
  const exp = { [c]: one }; if (x.key.startsWith('ge:')) { const b = x.r['Wrong version'], n = (s) => words(s).filter((y) => y[0] === m[0]); if (n(t).length !== 1 || n(b).length > 1) return null; const at = n(b)[0]; if (at) exp['Wrong version'] = [b, b.slice(0, at.index) + m[0] + 'ñé' + b.slice(at.index + m[0].length)]; }
  return { fix, exp, old: t, neu: one };
}
const groups = {}; all.forEach((x) => (groups[form(x)] = groups[form(x)] || []).push(x));
const used = new Set(), rows = [], put = (x, extra, want) => { used.add(x.sheet + x.key); rows.push({ sheet: x.sheet, r: Object.assign({}, x.r, extra), x, want }); };
const count = {};
Object.entries(groups).forEach(([f, list]) => {
  if (NEVER.has(f)) { const x = list[Math.floor(rnd() * list.length)]; return put(x, { Fix: x.r.Spanish + 'ñé' }, { to: 'byHand' }); }
  let got = 0;
  for (let n = 0; n < 60 * per && got < per; n++) {
    const x = list[Math.floor(rnd() * list.length)]; if (used.has(x.sheet + x.key)) continue;
    if (f === 'p' && /^p:(sud|mi|wd|cannabis|opioid)/.test(x.key)) continue; // may be built from a template: covered by the tools rows
    if (list.length > 400 && f === 'dict' && list.filter((y) => y.key === x.key).length > 1) continue;
    const s = synth(x); if (!s) continue; put(x, { Fix: s.fix }, Object.assign({ to: 'done', key: x.key }, s)); got++;
  }
  count[f] = got; ok(got, 'no usable row for the form ' + f);
});

/* special rows */
const pick = (f, test) => groups[f].find((x) => !used.has(x.sheet + x.key) && test(x)) || (ok(false, 'no row for a special case of ' + f), null);
const sp = (f, test, make) => { const x = pick(f, test); if (x) make(x); };
const whole = (t) => (x) => put(x, { Fix: t }, { to: 'done', exp: { [col(x.r)]: t }, old: x.r[col(x.r)], neu: t });
const NASTY = 'El niño dijo: "¡Órale, ñandú!" y O\'Brien `anotó` \\ $' + '{ & ya';
sp('i', () => true, whole(NASTY)); sp('c', () => true, whole(NASTY)); sp('d', (x) => !x.r['Tú variant'], whole(NASTY));
sp('l:ex', () => true, whole('El niño dijo: "¡Órale!" y O\'Brien rió & ya'));
sp('p', (x) => x.r['Tú'] && x.r['Tú'] !== x.r.Usted && !/\//.test(x.r.Usted + x.r['Tú']) && !/^p:(sud|mi|wd)/.test(x.key), (x) => put(x, { Fix: '¿Uno, señora? / ¿Dos, señor?' }, { to: 'done', exp: { Usted: '¿Uno, señora?', 'Tú': '¿Dos, señor?' }, old: x.r.Usted, neu: '¿Uno, señora?', old2: x.r['Tú'], neu2: '¿Dos, señor?' }));
sp('p', (x) => x.r['Tú'] && /\ble\b/.test(x.r.Usted) && x.r['Tú'] !== x.r.Usted, (x) => put(x, { Fix: x.r['Tú'] }, { to: 'byHand' }));
sp('c', () => true, (x) => put(x, { Spanish: x.r.Spanish + ' (antes)', Fix: 'Otra cosa.' }, { to: 'stale' }));
sp('a', () => true, (x) => put(x, { Comment: '=HYPERLINK("http://x")\n# <b>muy</b> formal' }, { to: 'comments' }));
sp('a', () => true, (x) => put(x, { Comment: 'Pre-flagged by the drafting agent' }, { to: 'nothing' }));
sp('a', () => true, (x) => put(x, { Fix: x.r.Spanish }, { to: 'noop' }));
sp('i', (x) => x.r.Spanish.length > 20, (x) => put(x, { Fix: 'OK' }, { to: 'byHand' }));
sp('i', () => true, (x) => put(x, { Fix: '<img src=x onerror=alert(1)>' }, { to: 'byHand' }));
sp('i', () => true, (x) => put(x, { Fix: '=1+1' }, { to: 'byHand' }));
sp('tf', (x) => x.r['Wrong options'], (x) => put(x, { Fix: x.r['Wrong options'].split(' | ')[0] }, { to: 'byHand' }));
sp('cz', (x) => x.r.Spanish.split(x.r.Answer).length === 2, (x) => put(x, { Fix: x.r.Spanish.replace(x.r.Answer, 'equis') }, { to: 'byHand' }));
sp('dict', (x) => refs.has(x.r.Spanish + '|' + x.r.English), (x) => put(x, { Fix: x.r.Spanish + 'ñé' }, { to: 'byHand' }));
{ // lesson text: a change across <b>/<i> is refused, a change inside one is applied
  const f = groups.lt.map((x) => { const m = used.has(x.sheet + x.key) || x.r.Kind !== 'paragraph' ? null : /(\p{L}{3,}) <(b|i)>(\p{L}{3,})<\/\2>/u.exec(bodyOf.get(x.key.split(':')[1])); return m && x.r.Text.split(m[1] + ' ' + m[3]).length === 2 ? { x, m } : null; }).filter(Boolean);
  if (ok(f.length > 1, 'no lesson text with formatting')) {
    put(f[0].x, { Fix: f[0].x.r.Text.replace(f[0].m[1] + ' ' + f[0].m[3], 'unasolapalabra') }, { to: 'byHand' });
    const n = f.find((y) => y.x.key.split(':')[1] !== f[0].x.key.split(':')[1]); whole(n.x.r.Text.replace(n.m[1] + ' ' + n.m[3], n.m[1] + ' ' + n.m[3] + 'ñé'))(n.x);
  }
}
rows.push({ sheet: 'Interp', r: { Where: 'i:99999', Spanish: 'x', Fix: 'y', Comment: '' }, x: { key: 'i:99999', sheet: 'Interp' }, want: { to: 'byHand' } });
rows.push({ sheet: 'Interp', r: { Where: '__proto__:constructor', Spanish: 'x', Fix: 'y', Comment: '' }, x: { key: '__proto__:constructor', sheet: 'Interp' }, want: { to: 'byHand' } });

const book = path.join(tmp, 'book.xlsx'), bySheet = {}; rows.forEach((w) => (bySheet[w.sheet] = bySheet[w.sheet] || []).push(w.r));
const mk = cp.spawnSync('python3', ['-I', '-c', `
import sys, json, openpyxl
wb = openpyxl.Workbook(); wb.active.title = 'How to use'
for name, rows in json.load(sys.stdin).items():
    ws = wb.create_sheet(name); h = list(dict.fromkeys(k for r in rows for k in r)); h.insert(1, 'Status'); ws.append(h)
    for r in rows: ws.append([r.get(k, '') for k in h])
wb.save(sys.argv[1])`, book], { input: JSON.stringify(bySheet), encoding: 'utf8' });
if (mk.status) throw new Error(mk.stderr);

const snap = () => { const o = {}; const go = (d) => fs.readdirSync(d, { withFileTypes: true }).forEach((e) => { const p = path.join(d, e.name); if (e.isDirectory()) go(p); else o[path.relative(copy, p)] = fs.readFileSync(p, 'utf8'); }); go(copy); return o; };
const tool = (...a) => cp.spawnSync(process.execPath, [path.join(__dirname, 'review_apply.js'), copy, book, ...a], { encoding: 'utf8', maxBuffer: 1 << 28 });
const s0 = snap(), dry = tool('--json', path.join(tmp, 'dry.json')), s1 = snap();
ok(dry.status === 0, 'dry run failed: ' + dry.stderr); ok(JSON.stringify(s0) === JSON.stringify(s1), 'the dry run changed files');
const wr = tool('--write', '--json', path.join(tmp, 'out.json'), '--report', path.join(tmp, 'out.md')), s2 = snap();
ok(wr.status === 0, 'write run failed: ' + wr.stderr);
if (wr.status === 0) {
  const out = JSON.parse(fs.readFileSync(path.join(tmp, 'out.json'))), where = {};
  ['done', 'stale', 'byHand', 'comments', 'noop'].forEach((k) => out[k].forEach((it) => { where[it.sheet + it.key] = [k, it.why || '']; }));
  rows.forEach((w) => { const g = where[w.sheet + w.x.key] || ['nothing', '']; ok(g[0] === w.want.to, w.x.key + ': expected ' + w.want.to + ', got ' + g.join(': ') + (w.want.to === 'done' ? ' [' + w.want.old + '] → [' + w.r.Fix + ']' : '')); });
  const done = rows.filter((w) => w.want.to === 'done');
  // 1. the collector sees the new texts, and no other text moved
  const after = collect(), exp = new Map(done.map((w) => [w.x.r, w.want])), derived = (o, n) => done.some(({ want: v }) => [[v.old, v.neu], [v.old2, v.neu2], v.exp['Wrong version'] || []].some(([a, b]) => a && o.includes(a) && n === o.split(a).join(b)) || (/^(sud|mood|wd)\./.test(v.key || '') && n !== o && n.replace(/ñé/g, '') === o));
  Object.entries(before).forEach(([sheet, list]) => {
    if (!Array.isArray(list)) return;
    if (sheet === 'Tools') { // the collector leaves out Tools rows whose text is already on another sheet, so rows can come and go
      const by = new Map(after.Tools.map((r) => [r.Where, r])); after.Tools = list.map((r) => by.get(r.Where) || (ok(!exp.get(r) || after.Phrases.some((q) => Object.values(q).includes(exp.get(r).neu)), r.Where + ' is gone'), Object.assign({}, r, exp.get(r) ? exp.get(r).exp : {})));
    }
    if (!ok(after[sheet].length === list.length, sheet + ': number of rows changed')) return;
    list.forEach((r, i) => { const n = after[sheet][i], e = exp.get(r); Object.keys(r).forEach((c) => {
      const x = e && e.exp[c]; if (x !== undefined) { ok(n[c] === (Array.isArray(x) ? x[1] : x), (r.Where || r.Key) + ' ' + c + ': ' + n[c] + ' instead of ' + x); return; }
      if (n[c] === r[c]) return;
      const mine = e && (c === 'With the blank' || (c === 'Where' && sheet === 'Dictionary'));
      ok(mine || derived(String(r[c]), String(n[c])), (r.Where || r.Key) + ' ' + c + ' changed: ' + r[c] + ' → ' + n[c]);
    }); });
  });
  // 2. files: only the reported ones changed, every file still parses, no more lines touched than fixes
  const ch = Object.keys(s2).filter((f) => s2[f] !== s0[f]); ok(ch.sort().join() === out.files.slice().sort().join(), 'changed files differ from the report: ' + ch); ok(Object.keys(s0).length === Object.keys(s2).length, 'files added or removed');
  let lines = 0;
  ch.forEach((f) => {
    const c = cp.spawnSync(process.execPath, ['--check', path.join(copy, f)], { encoding: 'utf8' }); ok(c.status === 0, 'node --check ' + f + ': ' + c.stderr);
    const a = s0[f].split('\n'), b = s2[f].split('\n'); if (ok(a.length === b.length, f + ': number of lines changed')) a.forEach((l, i) => { if (l !== b[i]) lines++; });
  });
  const max = done.reduce((n, w) => n + Object.keys(w.want.exp).length, 0); ok(lines <= max, lines + ' lines changed for ' + max + ' edits');
  // 3. every changed value of the loaded data belongs to a fix
  const B = T.openApp(copy), d = T.diff(ctx, T.load(B.files, B.src)); ok(d.length >= Math.min(300, done.length) && d.every((x) => typeof x.was === 'string' && typeof x.now === 'string'), 'shape of the data changed');
  d.forEach((x) => { const bits = done.some(({ want: v }) => x.now.includes(v.neu) || (v.neu2 && x.now.includes(v.neu2))) || x.now.includes('ñé') || x.now.includes('O\'Brien'); ok(bits, x.at + ' changed without a fix: ' + x.was.slice(0, 80)); });
  // 4. a second run finds nothing left to apply
  const again = tool('--json', path.join(tmp, 'again.json')); ok(again.status === 0, 'second run: ' + again.stderr);
  if (!again.status) { const j = JSON.parse(fs.readFileSync(path.join(tmp, 'again.json'))); ok(j.done.length === 0, 'the second run would apply again: ' + j.done.map((x) => x.key)); }
  const sum = wr.stdout.trim().split('\n').slice(-2)[0]; ok(/^REVIEW APPLY: \d+ fixes, \d+ applied, \d+ stale, \d+ by hand, \d+ comments$/.test(sum), 'summary line: ' + sum);
  console.log(sum);
}
if (!keep && !errs.length) fs.rmSync(tmp, { recursive: true, force: true }); else console.log('kept: ' + tmp);
if (errs.length) { errs.slice(0, 60).forEach((e) => console.log(e.slice(0, 500))); console.log('REVIEW APPLY TEST FAILED: ' + errs.length + ' problem(s), seed ' + seed0); process.exit(1); }
console.log('REVIEW APPLY TEST OK ' + Object.entries(count).map(([f, n]) => f + '=' + n).join(' ') + ' (seed ' + seed0 + ')');
