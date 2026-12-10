// Runs the reference solution of every lab against the course files and prints PASS or the first
// difference. Node 20 or later, no dependencies, no network, writes nothing.
//
//     node labs/solutions/check.mjs            every lab
//     node labs/solutions/check.mjs 1.3 2.1    some of them
//
// What runs for real: every computation a participant makes on the files. 1.1: the key's spread
// over the five classes, the pass mark, and the chance of passing by guessing (exact binomial; a
// seeded simulation only checks that passes by guessing are as rare as that, it is far too small to estimate the chance). 1.2: Haseef's recorded draft compared with the reference register row by row,
// so that exactly the planted faults and omissions are found. 1.3: an independent rule engine
// applies the tests of territorial reach, role and risk class to the company's facts and must
// agree with the reference table in all nine cells. 2.1: coverage of the crosswalk, the controls
// that meet several duties and the gaps. 2.2: the reference log against the log rules, and every
// tracker claim flagged. Capstone: the risk matrix of the national framework, cell by cell.
// What does not run: reading the real instruments. Each clause in the reference files was read
// in its official text by the author; the trainer re-reads the dated ones before each cohort.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const FILES = path.join(HERE, '..', 'files');
const REF = path.join(HERE, 'reference');
const only = process.argv.slice(2);

const read = (base, rel) => fs.readFileSync(path.join(base, rel), 'utf8').replace(/^﻿/, '');
const json = rel => JSON.parse(read(REF, rel));
function csv(text) {
  const rows = []; let row = [], cell = '', q = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (q) { if (ch === '"' && text[i + 1] === '"') { cell += '"'; i++; } else if (ch === '"') q = false; else cell += ch; }
    else if (ch === '"') q = true;
    else if (ch === ',') { row.push(cell); cell = ''; }
    else if (ch === '\n') { row.push(cell); rows.push(row); row = []; cell = ''; }
    else cell += ch;
  }
  return rows.filter(r => r.some(c => c !== ''));
}
const table = (base, rel, skip = 0) => { const [head, ...rows] = csv(read(base, rel)).slice(skip); return rows.map(r => Object.fromEntries(head.map((h, i) => [h, r[i] ?? '']))); };

let failed = 0;
function lab(id, fn) {
  if (only.length && !only.includes(id)) return;
  try { const out = fn(); console.log(`lab ${id}: ${out}\nPASS ${id}`); }
  catch (e) { failed++; console.log(`FAIL ${id}: ${e.message}`); }
}

// ------------------------------------------------------------------ 1.1
lab('1.1', () => {
  const key = table(REF, 'force_key.csv');
  const sheet = table(FILES, 'force_sheet.csv');
  assert.equal(key.length, 12);
  assert.deepEqual(sheet.map(r => r['المقتطف']), key.map(r => r['المقتطف']));
  const html = read(FILES, 'extracts.html');
  for (const r of key) assert.ok(html.includes(`>${r['المقتطف']}<`), 'extract missing on the page: ' + r['المقتطف']);
  const spread = {};
  for (const r of key) spread[r['الفئة']] = (spread[r['الفئة']] || 0) + 1;
  for (const c of 'ABCDE') assert.ok(spread[c] >= 2, 'class with fewer than two extracts: ' + c);
  assert.ok(Math.max(...Object.values(spread)) <= 3, 'one class dominates the key');
  // Chance of 10 or more right out of 12 by guessing among five classes.
  const p = 0.2, n = 12; const C = (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return r; };
  let exact = 0; for (let k = 10; k <= n; k++) exact += C(n, k) * p ** k * (1 - p) ** (n - k);
  let s = 20260101 >>> 0; const rnd = () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 2 ** 32);
  let hits = 0; const N = 2_000_000;
  for (let t = 0; t < N; t++) { let ok = 0; for (let i = 0; i < n; i++) if (rnd() < p) ok++; if (ok >= 10) hits++; }
  assert.ok(exact < 1e-5, 'guessing passes too often');
  // About exact * N = 9 passes are expected among two million sheets, so the simulated rate carries a
  // sampling error of a third of itself: it shows the order of magnitude, not the figure.
  const expected = exact * N;
  assert.ok(Math.abs(hits - expected) < 5 * Math.sqrt(expected) + 5, `simulation ${hits} passes, expected about ${expected.toFixed(1)}`);
  return `12 extracts, spread ${JSON.stringify(spread)}, pass mark 10 of 12; chance of passing by guessing ${exact.toExponential(2)} (exact binomial); simulation: ${hits} passes in ${N} sheets against ${expected.toFixed(1)} expected, too few to estimate the chance more closely`;
});

// ------------------------------------------------------------------ 1.2
// A clause is its first article number and the paragraphs written after it: "Article 26(6), (7)"
// is 26 with 6 and 7; "المادة 11، الفقرة 2(ج)" is 11 with 2. A stage of the framework is its name.
function parseClause(s) {
  const m = s.match(/(?:Article|المادة)\s*(\d+)/);
  if (!m) return { stage: s.replace(/\s*\(.*$/, '').trim() };
  const rest = s.slice(m.index + m[0].length).split(/ and |، مع |مع /)[0];
  return { art: m[1], paras: [...rest.matchAll(/\((\d+)\)|الفقرة (\d+)/g)].map(x => x[1] || x[2]) };
}
function sameClause(draft, reference) {
  const a = parseClause(draft), b = parseClause(reference);
  if (a.stage || b.stage) return !!a.stage && !!b.stage && b.stage.startsWith(a.stage);
  return a.art === b.art && a.paras.every(p => b.paras.includes(p));
}
lab('1.2', () => {
  const ref = table(REF, 'register_reference.csv');
  const draft = table(FILES, 'haseef_register_draft.csv', 1);
  const keyed = table(REF, 'haseef_faults.csv');
  const byId = Object.fromEntries(ref.map(r => [r['#'], r]));
  const clauseIndex = new Map(ref.map(r => [r['المصدر'] + '|' + r['البند'], r]));
  for (const r of ref) for (const k of ['البند', 'صفة النص', 'الدور الذي يُلزمه البند', 'الدليل']) assert.ok(r[k], `${r['#']} lacks ${k}`);
  const found = [];
  for (const d of draft) {
    const key = keyed.find(k => k['صف حَصيف'] === d['#']);
    // Which reference row does the draft row claim to be? Same instrument and a clause the reference names.
    const match = ref.find(r => r['المصدر'] === d['المصدر'] && sameClause(d['البند'], r['البند']));
    let fault = 'صحيح';
    if (!match) fault = 'invented';
    else if (match['صفة النص'] !== d['صفة النص']) fault = 'force';
    else if (/أغسطس 2026/.test(d['الموعد أو المحفّز']) && /ديسمبر 2027/.test(match['الموعد أو المحفّز'])) fault = 'date';
    else if (/اثني عشر شهرًا/.test(d['الواجب']) && /ستة أشهر/.test(match['الواجب'])) fault = 'number';
    else if (match['من يحمله في سلسلة نَباهة'] !== d['من يحمله في سلسلة نَباهة']) fault = 'role';
    assert.equal(fault, key['نوع الخطأ'], `${d['#']}: found ${fault}, the key says ${key['نوع الخطأ']}`);
    if (match) assert.equal(match['#'], key['الصف المرجعي'], `${d['#']} matched ${match['#']}`);
    if (fault !== 'صحيح') found.push(`${d['#']} ${fault}`);
  }
  const covered = new Set(keyed.filter(k => k['الصف المرجعي']).map(k => k['الصف المرجعي']));
  const omitted = keyed.filter(k => k['نوع الخطأ'] === 'omission').map(k => k['الصف المرجعي']);
  for (const o of omitted) { assert.ok(byId[o], o); assert.ok(!draft.some(d => d['البند'] === byId[o]['البند']), 'omitted row is in the draft: ' + o); }
  assert.ok(clauseIndex.size === ref.length, 'two reference rows share a clause');
  const bound = ref.filter(r => r['من يحمله في سلسلة نَباهة'].startsWith('العميل')).length;
  return `reference register ${ref.length} rows (${ref.filter(r => r['صفة النص'] === 'استرشادي').length} advisory, ${bound} carried by the client); Haseef's ${draft.length} rows: faults ${found.join(', ')}; omitted ${omitted.join(', ')}; ${covered.size} rows checked against the reference`;
});

// ------------------------------------------------------------------ 1.3
// An independent statement of the tests, applied to the company's facts.
function decide(product, market, facts) {
  const p = facts.products[product];
  const client = facts.clients.find(c => c.product === product && c.market === market);
  const today = facts.today;
  if (!client || client.client === 'لا عميل') return { verdict: 'لا', why: 'no placing on the market' };
  if (market === 'eu') {
    // Art 2(1)(a): a provider placing on the Union market is in scope wherever established.
    if (p.annex3 === 'employment') {
      // Art 113(c) as amended: Annex III duties from 2027-12-02. Art 111(2): a system already placed
      // before that date is caught only on a significant change in its design.
      const placed = p.launchedEU || p.plannedEU;
      const legacy = placed < '2027-12';
      return { verdict: 'نعم', why: `Annex III 4(a) high risk; ${legacy ? 'Art 111(2): only on a significant design change' : `placed ${placed}, after 2027-12-02: Chapter III in full before placing`}` };
    }
    if (p.interacts) {
      const art50 = today >= '2026-08-02';
      const legacy = p.synthetic && p.launchedEU < '2026-08';
      return { verdict: 'نعم', why: `Art 50(1) ${art50 ? 'applies' : 'pending'}; Art 50(2) ${legacy ? 'by 2026-12-02 under Art 111(4)' : 'from 2026-08-02'}` };
    }
    return { verdict: 'نعم', why: 'AI system on the market: Art 4 only' };
  }
  if (market === 'ksa') {
    if (p.personal) return { verdict: 'نعم', why: 'PDPL Art 2: processing in the Kingdom' };
    return { verdict: 'لا', why: 'no personal data and no AI statute; advisory instruments only' };
  }
  if (market === 'us') {
    if (p.annex3 === 'employment' && client.nyc) return { verdict: 'نعم', why: 'NYC 20-871 binds the employment agency' };
    if (p.interacts) return { verdict: 'غير واضح', why: 'state chatbot laws not checked' };
    return { verdict: 'لا', why: 'no binding instrument found' };
  }
  throw new Error('market ' + market);
}
lab('1.3', () => {
  const facts = json('profile_facts.json');
  const ref = table(REF, 'applicability_reference.csv');
  assert.equal(ref.length, 9);
  const out = [];
  for (const r of ref) {
    const d = decide(r.product, r.market, facts);
    assert.equal(d.verdict, r['الحكم'], `${r.product}/${r.market}: rules say ${d.verdict} (${d.why}), reference says ${r['الحكم']}`);
    out.push(`${r.product}/${r.market}=${d.verdict}${r.product === 'intiqa' && r.market === 'eu' ? ` (${d.why})` : ''}`);
  }
  const t = table(FILES, 'applicability_template.csv');
  assert.equal(t.length, 9);
  return out.join(' ');
});

// ------------------------------------------------------------------ 2.1
lab('2.1', () => {
  const c = json('controls.json');
  const ref = table(REF, 'crosswalk_reference.csv');
  const tpl = table(FILES, 'crosswalk_template.csv');
  assert.deepEqual(tpl.map(r => r['الواجب']), c.duties);
  const reg = table(FILES, 'reference_register.csv');
  for (const d of c.duties) assert.ok(reg.some(r => r['#'] === d), 'duty not in the supplied register: ' + d);
  const ids = new Set(c.controls.map(x => x.id));
  for (const x of c.controls) { for (const n of x.nist) assert.ok(c.nist[n], n); for (const i of x.iso) assert.ok(c.iso[i], i); }
  const uses = {}; const gaps = [];
  for (const r of ref) {
    if (r['الضوابط'] === 'فجوة') { gaps.push(r['الواجب']); continue; }
    for (const id of r['الضوابط'].split(' ')) { assert.ok(ids.has(id), id); (uses[id] ||= []).push(r['الواجب']); }
  }
  const many = Object.entries(uses).filter(([, v]) => v.length >= 2).map(([k, v]) => `${k}(${v.join('+')})`);
  const unused = [...ids].filter(i => !uses[i]);
  assert.deepEqual(gaps, ['R13', 'R14', 'R15']);
  assert.deepEqual(many.map(m => m.slice(0, 3)), ['C02', 'C06']);
  return `${ref.length} duties, ${ref.length - gaps.length} met; gaps ${gaps.join(' ')}; controls meeting several duties ${many.join(' ')}; controls meeting none ${unused.join(' ') || 'none'}`;
});

// ------------------------------------------------------------------ 2.2
lab('2.2', () => {
  const p = json('pending.json');
  const log = table(REF, 'horizon_log_reference.csv');
  assert.ok(log.length >= 6, 'fewer than six entries');
  const page = read(FILES, 'pending_list.html');
  const add = (d, m) => { const t = new Date(d + 'T00:00:00Z'); t.setUTCMonth(t.getUTCMonth() + m); return t.toISOString().slice(0, 10); };
  for (const r of log) {
    const host = new URL(r['المصدر الأصلي (رابط)']).hostname;
    assert.ok(p.hosts.includes(host), `${r['#']}: ${host} is not a primary source host`);
    assert.ok(p.personas.includes(r['المالك']), `${r['#']}: owner ${r['المالك']}`);
    assert.ok(r['تاريخ القراءة'] === p.today, `${r['#']}: undated reading`);
    assert.ok(r['تاريخ المراجعة'] > r['تاريخ القراءة'] && r['تاريخ المراجعة'] <= add(r['تاريخ القراءة'], 6), `${r['#']}: review date`);
    for (const k of ['الحالة كما قرأتها', 'الأثر المتوقع على نَباهة']) assert.ok(r[k], `${r['#']} lacks ${k}`);
  }
  const notPending = p.pending.filter(h => !h.pending).map(h => h.id);
  for (const id of notPending) assert.ok(!log.some(r => r['#'] === id), `${id} is in force, not pending`);
  for (const h of p.pending) { assert.ok(page.includes(h.id), h.id); assert.ok(h.trap, h.id); }
  return `${log.length} entries, all on primary hosts, owners named, reviews within six months; ${notPending.join(' ')} kept out (in force); ${p.pending.length} tracker claims each with a named error`;
});

// ------------------------------------------------------------------ capstone
lab('capstone', () => {
  const cells = {};
  for (let l = 1; l <= 4; l++) for (let i = 1; i <= 4; i++) {
    const v = l * i; const band = v <= 2 ? 'low' : v <= 6 ? 'medium' : v <= 12 ? 'high' : 'catastrophic';
    cells[band] = (cells[band] || 0) + 1;
  }
  assert.deepEqual(cells, { low: 3, medium: 7, high: 5, catastrophic: 1 });
  for (const f of ['capstone/expansion_plan.html', 'capstone/map_template.html', 'capstone/gap_list_template.csv', 'prereading.html', 'post_course_task.html']) assert.ok(fs.existsSync(path.join(FILES, f)), f);
  return `risk matrix of the national framework: 16 cells, ${JSON.stringify(cells)}; capstone and guided-study files present`;
});

if (failed) { console.log(`${failed} failed`); process.exit(1); }
console.log('all checks passed');
