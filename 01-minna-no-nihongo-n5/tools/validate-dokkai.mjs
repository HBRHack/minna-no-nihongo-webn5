/**
 * Validasi Dokkai (読解 / Membaca) N5 Bab 1–25 (25 bacaan, 4 soal/bab = 100 soal total).
 * Pakai: node 01-minna-no-nihongo-n5/tools/validate-dokkai.mjs
 */
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const dataDir = join(fileURLToPath(new URL("..", import.meta.url)), "web", "data");
const sandbox = { window: {} };
vm.createContext(sandbox);

const files = readdirSync(dataDir).filter((f) => /^dokkai-\d+-\d+\.js$/.test(f)).sort();
if (files.length === 0) {
  console.error("GAGAL: tidak ditemukan file dokkai-*.js di 01-minna-no-nihongo-n5/web/data/");
  process.exit(1);
}
files.forEach((f) => vm.runInContext(readFileSync(join(dataDir, f), "utf8"), sandbox, { filename: f }));

const dokkai = sandbox.window.MNN_DOKKAI || {};
const problems = [];
const ids = new Set();

const checkFurigana = (label, text) => {
  const rest = String(text || "").replace(/[\u4e00-\u9faf々ヶ]+\[[\u3040-\u309f\u30a0-\u30ffー・]+\]/g, "");
  const bad = rest.match(/[\u4e00-\u9faf々ヶ]+/g);
  if (bad) problems.push(`${label}: kanji tanpa furigana -> ${[...new Set(bad)].join(", ")}`);
};

let totalQ = 0;
for (let b = 1; b <= 25; b++) {
  const d = dokkai[String(b)];
  if (!d) {
    problems.push(`Dokkai Bab ${b} tidak ada`);
    continue;
  }
  if (d.bab !== b) problems.push(`Dokkai Bab ${b}: field bab (${d.bab}) tidak cocok`);
  if (!d.title || !d.grammarFocus) problems.push(`Dokkai Bab ${b}: title/grammarFocus kosong`);
  const p = Array.isArray(d.passage) ? d.passage : [];
  if (p.length < 6 || p.length > 8) problems.push(`Dokkai Bab ${b}: passage ${p.length} baris (harus 6-8)`);
  p.forEach((l, i) => {
    if (!l.jp || !l.id) problems.push(`Dokkai Bab ${b} baris ${i + 1}: jp/id kosong`);
    checkFurigana(`Dokkai Bab ${b} baris ${i + 1}`, l.jp || "");
  });
  const qs = Array.isArray(d.questions) ? d.questions : [];
  if (qs.length !== 4) problems.push(`Dokkai Bab ${b}: ${qs.length} soal (harus 4)`);
  totalQ += qs.length;

  const answers = qs.map((q) => q.answer);
  if (new Set(answers).size < 2) problems.push(`Dokkai Bab ${b}: jawaban tidak bervariasi`);

  qs.forEach((q, i) => {
    const expectedId = `d${b}_${i + 1}`;
    if (ids.has(q.id)) problems.push(`Dokkai id duplikat: ${q.id}`);
    ids.add(q.id);
    if (q.id !== expectedId) problems.push(`Dokkai Bab ${b} soal ${i + 1}: id ${q.id} != ${expectedId}`);
    if (!q.prompt || !q.promptId) problems.push(`${q.id}: prompt/promptId kosong`);
    checkFurigana(`${q.id} prompt`, q.prompt);

    if (!Array.isArray(q.options) || q.options.length !== 4 || q.options.some((o) => typeof o !== "string" || !o.trim())) {
      problems.push(`${q.id}: options harus 4 string`);
    } else {
      if (new Set(q.options).size !== 4) problems.push(`${q.id}: opsi duplikat`);
      q.options.forEach((o, oi) => checkFurigana(`${q.id} options[${oi}]`, o));
    }

    if (!Array.isArray(q.optionsId) || q.optionsId.length !== 4 || q.optionsId.some((o) => typeof o !== "string" || !o.trim())) {
      problems.push(`${q.id}: optionsId harus 4 string`);
    }
    if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer > 3) problems.push(`${q.id}: answer tidak valid`);
    if (!q.quickAnswer || !q.explain) problems.push(`${q.id}: quickAnswer/explain kosong`);
    if (!Array.isArray(q.optionExplains) || q.optionExplains.length !== 4 || q.optionExplains.some((o) => typeof o !== "string" || !o.trim())) {
      problems.push(`${q.id}: optionExplains harus 4 string`);
    }
  });
}

if (problems.length) {
  console.error(`GAGAL validasi Dokkai N5 (${problems.length} masalah):`);
  problems.slice(0, 40).forEach((p) => console.error(" - " + p));
  process.exit(1);
}
console.log(`OK: Dokkai N5 Bab 1-25 valid (${files.length} file, 25 bacaan, ${totalQ} soal lengkap, furigana & optionExplains bersih).`);
