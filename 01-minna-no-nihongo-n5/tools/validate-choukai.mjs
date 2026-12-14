/**
 * Validasi Choukai (聴解 / Uji Dengar) N5 Bab 1–25 × 3 sesi (75 sesi, 4 soal/sesi = 300 soal total).
 * Pakai: node 01-minna-no-nihongo-n5/tools/validate-choukai.mjs
 */
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const dataDir = join(fileURLToPath(new URL("..", import.meta.url)), "web", "data");
const sandbox = { window: {} };
vm.createContext(sandbox);

const files = readdirSync(dataDir).filter((f) => /^choukai-\d+-\d+\.js$/.test(f)).sort();
if (files.length === 0) {
  console.error("GAGAL: tidak ditemukan file choukai-*.js di 01-minna-no-nihongo-n5/web/data/");
  process.exit(1);
}
files.forEach((f) => vm.runInContext(readFileSync(join(dataDir, f), "utf8"), sandbox, { filename: f }));

const choukai = sandbox.window.MNN_CHOUKAI || {};
const problems = [];
const ids = new Set();
const VALID_TYPES = new Set(["quick_response", "task", "point", "nuance"]);

const checkFurigana = (label, text) => {
  const rest = String(text || "").replace(/[\u4e00-\u9faf々ヶ]+\[[\u3040-\u309f\u30a0-\u30ffー・]+\]/g, "");
  const bad = rest.match(/[\u4e00-\u9faf々ヶ]+/g);
  if (bad) problems.push(`${label}: kanji tanpa furigana -> ${[...new Set(bad)].join(", ")}`);
};

let totalQ = 0;
let totalSessions = 0;
for (let b = 1; b <= 25; b++) {
  const ch = choukai[String(b)];
  if (!ch) {
    problems.push(`Choukai Bab ${b} tidak ada`);
    continue;
  }
  if (ch.bab !== b) problems.push(`Choukai Bab ${b}: field bab (${ch.bab}) tidak cocok`);
  if (!ch.title || !ch.grammarFocus) problems.push(`Choukai Bab ${b}: title/grammarFocus kosong`);

  const extra = Array.isArray(ch.extraSessions) ? ch.extraSessions : [];
  if (extra.length !== 2) {
    problems.push(`Choukai Bab ${b}: extraSessions harus berisi 2 sesi tambahan (ditemukan ${extra.length})`);
  }

  const sessions = [
    { session: 1, title: ch.title, grammarFocus: ch.grammarFocus, questions: ch.questions, isExtra: false },
    ...extra.map((s) => ({ ...s, isExtra: true }))
  ];

  [1, 2, 3].forEach((expectedSes, idx) => {
    const s = sessions[idx];
    if (!s) {
      problems.push(`Choukai Bab ${b} Sesi ${expectedSes} tidak ada`);
      return;
    }
    if (s.isExtra) {
      if (s.session !== expectedSes) problems.push(`Choukai Bab ${b}: extraSessions[${idx - 1}].session (${s.session}) != ${expectedSes}`);
      if (!s.label || !s.title || !s.grammarFocus) problems.push(`Choukai Bab ${b} Sesi ${expectedSes}: label/title/grammarFocus kosong`);
    }

    const qs = Array.isArray(s.questions) ? s.questions : [];
    if (qs.length !== 4) problems.push(`Choukai Bab ${b} Sesi ${expectedSes}: ${qs.length} soal (harus 4)`);
    totalQ += qs.length;
    totalSessions += 1;

    const answers = qs.map((q) => q.answer);
    if (new Set(answers).size < 2) problems.push(`Choukai Bab ${b} Sesi ${expectedSes}: variasi indeks jawaban terlalu sedikit`);

    qs.forEach((q, i) => {
      const expectedId = expectedSes === 1 ? `ch${b}_${i + 1}` : `ch${b}_s${expectedSes}_${i + 1}`;
      if (ids.has(q.id)) problems.push(`Choukai id duplikat: ${q.id}`);
      ids.add(q.id);
      if (q.id !== expectedId) problems.push(`Choukai Bab ${b} Sesi ${expectedSes} soal ${i + 1}: id ${q.id} != ${expectedId}`);
      if (!VALID_TYPES.has(q.mondaiType)) problems.push(`${q.id}: mondaiType tidak valid (${q.mondaiType})`);
      if (!q.mondaiLabel || !q.situation) problems.push(`${q.id}: mondaiLabel/situation kosong`);

      const lines = Array.isArray(q.audioLines) ? q.audioLines : [];
      if (lines.length < 1 || lines.length > 5) {
        problems.push(`${q.id}: audioLines harus 1-5 baris (ditemukan ${lines.length})`);
      }
      lines.forEach((l, li) => {
        if (!l.speaker || !l.jp || !l.id) problems.push(`${q.id} audioLines[${li}]: speaker/jp/id kosong`);
        if (l.gender !== "male" && l.gender !== "female") problems.push(`${q.id} audioLines[${li}]: gender harus male/female`);
        if (!Number.isInteger(l.slot) || l.slot < 0) problems.push(`${q.id} audioLines[${li}]: slot harus integer >= 0`);
        checkFurigana(`${q.id} audioLines[${li}] speaker`, l.speaker);
        checkFurigana(`${q.id} audioLines[${li}] jp`, l.jp);
      });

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
  });
}

if (totalQ !== 300) {
  problems.push(`Total soal Choukai harus 300 (ditemukan ${totalQ})`);
}

if (problems.length) {
  console.error(`GAGAL validasi Choukai N5 (${problems.length} masalah):`);
  problems.slice(0, 40).forEach((p) => console.error(" - " + p));
  process.exit(1);
}
console.log(`OK: Choukai N5 Bab 1-25 valid (${files.length} file, ${totalSessions} sesi [25×3], ${totalQ} soal lengkap, furigana & optionExplains bersih).`);
