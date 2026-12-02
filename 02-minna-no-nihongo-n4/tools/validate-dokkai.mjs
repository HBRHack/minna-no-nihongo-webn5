/**
 * Validasi Dokkai (読解) Bab 26–50 & kuota Kotoba aktif Edisi 2 per bab.
 * Pakai: node tools/validate-dokkai.mjs
 */
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const dataDir = join(fileURLToPath(new URL("..", import.meta.url)), "web", "data");
const sandbox = { window: {} };
vm.createContext(sandbox);
const load = (f) => vm.runInContext(readFileSync(join(dataDir, f), "utf8"), sandbox, { filename: f });

const kotobaFiles = readdirSync(dataDir).filter((f) => /^kotoba-/.test(f) && f.endsWith(".js")).sort();
const orderedKotoba = [
  ...kotobaFiles.filter((f) => !f.includes("tambahan")),
  ...kotobaFiles.filter((f) => f.includes("tambahan"))
];
orderedKotoba.forEach(load);
readdirSync(dataDir).filter((f) => /^dokkai-/.test(f)).sort().forEach(load);

const problems = [];
const KANJI_RE = /[\u4e00-\u9faf々]+(?!\[)/g;
const dokkai = sandbox.window.MNN_N4_DOKKAI || {};
const ids = new Set();

const checkFurigana = (label, text) => {
  // Hapus pasangan 漢字[かな] valid, lalu sisa kanji = tanpa furigana
  const rest = String(text).replace(/[\u4e00-\u9faf々]+\[[\u3040-\u309f\u30a0-\u30ffー・]+\]/g, "");
  const bad = rest.match(/[\u4e00-\u9faf々]+/g);
  if (bad) problems.push(`${label}: kanji tanpa furigana → ${[...new Set(bad)].join(", ")}`);
};

for (let b = 26; b <= 50; b++) {
  const d = dokkai[String(b)];
  if (!d) { problems.push(`Dokkai Bab ${b} tidak ada`); continue; }
  if (d.bab !== b) problems.push(`Dokkai Bab ${b}: field bab tidak cocok`);
  if (!d.title) problems.push(`Dokkai Bab ${b}: title kosong`);
  const p = d.passage || [];
  if (p.length < 6 || p.length > 8) problems.push(`Dokkai Bab ${b}: passage ${p.length} baris (harus 6–8)`);
  p.forEach((l, i) => {
    if (!l.jp || !l.id) problems.push(`Dokkai Bab ${b} baris ${i + 1}: jp/id kosong`);
    checkFurigana(`Dokkai Bab ${b} baris ${i + 1}`, l.jp || "");
  });
  const qs = d.questions || [];
  if (qs.length !== 4) problems.push(`Dokkai Bab ${b}: ${qs.length} soal (harus 4)`);
  const answers = qs.map((q) => q.answer);
  if (new Set(answers).size < 2) problems.push(`Dokkai Bab ${b}: jawaban tidak bervariasi`);
  qs.forEach((q, i) => {
    if (ids.has(q.id)) problems.push(`Dokkai id duplikat: ${q.id}`);
    ids.add(q.id);
    if (q.id !== `d${b}_${i + 1}`) problems.push(`Dokkai Bab ${b} soal ${i + 1}: id ${q.id} ≠ d${b}_${i + 1}`);
    if (!Array.isArray(q.options) || q.options.length !== 4 || q.options.some((o) => typeof o !== "string" || !o.trim())) problems.push(`${q.id}: options harus 4 string`);
    else if (new Set(q.options).size !== 4) problems.push(`${q.id}: opsi duplikat`);
    if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer > 3) problems.push(`${q.id}: answer tidak valid`);
    if (!q.prompt || !q.promptId || !q.explain || !q.quickAnswer) {
      problems.push(`${q.id}: prompt/promptId/explain/quickAnswer kosong`);
    }
    if (!Array.isArray(q.optionsId) || q.optionsId.length !== 4 || q.optionsId.some((o) => typeof o !== "string" || !o.trim())) {
      problems.push(`${q.id}: optionsId harus 4 string terjemahan Indonesia`);
    }
    if (!Array.isArray(q.optionExplains) || q.optionExplains.length !== 4 || q.optionExplains.some((o) => typeof o !== "string" || !o.trim())) {
      problems.push(`${q.id}: optionExplains harus 4 string analisis opsi`);
    }
    checkFurigana(`${q.id} prompt`, q.prompt || "");
    (q.options || []).forEach((o, oi) => checkFurigana(`${q.id} opsi ${oi + 1}`, o));
  });
}

const kotoba = sandbox.window.MNN_N4_KOTOBA || {};
const MIN_ACTIVE = 38;
const counts = [];
for (let b = 26; b <= 50; b++) {
  const list = kotoba[String(b)] || [];
  const kids = new Set();
  const kanas = new Set();
  let active = 0;
  for (const k of list) {
    if (kids.has(k.id)) problems.push(`Kotoba id duplikat: ${k.id}`);
    kids.add(k.id);
    if (!k.kana || !k.arti || !k.romaji) problems.push(`Kotoba ${k.id}: kana/romaji/arti kosong`);
    if (k.bab !== b) problems.push(`Kotoba ${k.id}: bab ${k.bab} ≠ ${b}`);
    if (kanas.has(k.kana)) problems.push(`Kotoba Bab ${b}: kana duplikat "${k.kana}"`);
    kanas.add(k.kana);
    if (!k.legacyOnly && (!k.ed || k.ed.includes(2))) active++;
  }
  counts.push(`${b}:${active}`);
  const minForBab = b >= 42 ? 40 : 32;
  if (active < minForBab) problems.push(`Kotoba Bab ${b}: hanya ${active} aktif Ed.2 (minimal ${minForBab})`);
}

if (problems.length) {
  console.error("GAGAL validate-dokkai:");
  problems.slice(0, 80).forEach((p) => console.error("  - " + p));
  if (problems.length > 80) console.error(`  ... +${problems.length - 80} masalah lain`);
  process.exit(1);
}
console.log(`OK: Dokkai 25 bab (${ids.size} soal) valid. Kotoba aktif Ed.2/bab → ${counts.join(" ")}`);
