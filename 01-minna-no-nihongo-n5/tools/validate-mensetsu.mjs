import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const root = fileURLToPath(new URL("..", import.meta.url));
const dataDir = join(root, "web", "data");

const JP_RE = /[\u3040-\u309f\u30a0-\u30ff\u4e00-\u9faf]/;
const FURIGANA_PAIR_RE = /([0-9０-９,]*[\u4e00-\u9faf々ヶ]+)\[([\u3040-\u309f\u30a0-\u30ffー]+)\]/g;

function findBareKanji(str) {
  const s = String(str || "").replace(FURIGANA_PAIR_RE, "");
  if (/[\u4e00-\u9faf々ヶ]\s*\[/.test(s)) return "format furigana [...] tidak valid";
  const bare = s.match(/[\u4e00-\u9faf]+/g);
  return bare ? `kanji tanpa furigana (${bare.join(", ")})` : null;
}

const problems = [];
const sandbox = { window: {} };
vm.createContext(sandbox);

try {
  vm.runInContext(readFileSync(join(dataDir, "mensetsu-32.js"), "utf8"), sandbox, { filename: "mensetsu-32.js" });
  vm.runInContext(readFileSync(join(dataDir, "fondasi-dasar.js"), "utf8"), sandbox, { filename: "fondasi-dasar.js" });
} catch (err) {
  console.error(`GAGAL memuat file: ${err.message}`);
  process.exit(1);
}

const ms = sandbox.window.MNN_MENSETSU;
if (!ms || !Array.isArray(ms.questions)) {
  problems.push("window.MNN_MENSETSU.questions tidak valid");
} else {
  if (ms.questions.length !== 33) {
    problems.push(`MENSETSU: jumlah pertanyaan ${ms.questions.length}, harus tepat 33`);
  }
  const seenNo = new Set();
  ms.questions.forEach((q, idx) => {
    const w = `Mensetsu #${idx + 1}`;
    if (q.no !== idx + 1) problems.push(`${w}: nomor ${q.no} harus ${idx + 1}`);
    if (seenNo.has(q.no)) problems.push(`${w}: nomor duplikat`);
    seenNo.add(q.no);

    for (const f of ["id", "category", "jp", "romaji", "idText", "templateJp", "templateRomaji", "templateId", "tips", "redFlag"]) {
      if (typeof q[f] !== "string" || !q[f].trim()) {
        problems.push(`${w}: field ${f} kosong`);
      } else if (["jp", "templateJp", "tips", "redFlag"].includes(f)) {
        const err = findBareKanji(q[f]);
        if (err) problems.push(`${w} (${f}): ${err}`);
      }
    }
    if (!JP_RE.test(q.jp || "")) problems.push(`${w}: jp tidak mengandung teks Jepang`);
    if (!JP_RE.test(q.templateJp || "")) problems.push(`${w}: templateJp tidak mengandung teks Jepang`);

    if (!q.quiz || !Array.isArray(q.quiz.options) || q.quiz.options.length !== 4) {
      problems.push(`${w}: quiz.options harus 4`);
    } else {
      if (!Number.isInteger(q.quiz.answer) || q.quiz.answer < 0 || q.quiz.answer > 3) {
        problems.push(`${w}: quiz.answer harus 0..3`);
      }
      q.quiz.options.forEach((o, oi) => {
        const kErr = findBareKanji(o && o.jp);
        if (kErr) problems.push(`${w} (quiz opsi ${oi + 1}): ${kErr}`);
      });
      if (!Array.isArray(q.quiz.optionExplains) || q.quiz.optionExplains.length !== 4) {
        problems.push(`${w}: quiz.optionExplains harus 4`);
      } else {
        q.quiz.optionExplains.forEach((ex, ei) => {
          const exErr = findBareKanji(ex);
          if (exErr) problems.push(`${w} (quiz optionExplains[${ei}]): ${exErr}`);
        });
      }
    }
  });

  const q18 = ms.questions.find((q) => q.no === 18);
  if (!q18 || !q18.isCriticalRedFlag || !/20/.test(q18.tips + q18.redFlag)) {
    problems.push("Mensetsu #18 harus menandai critical red flag minimal Bab 20");
  }
  const q29 = ms.questions.find((q) => q.no === 29);
  if (!q29 || !q29.isCriticalRedFlag || !/HRD/i.test(q29.tips) || !/Manajer/i.test(q29.tips)) {
    problems.push("Mensetsu #29 harus membedakan pertanyaan HRD/Kumiai vs Manajer/Lapangan");
  }
}

const fd = sandbox.window.MNN_FONDASI;
if (!fd || !Array.isArray(fd.sections) || fd.sections.length < 3) {
  problems.push("window.MNN_FONDASI.sections minimal 3");
} else {
  fd.sections.forEach((sec, si) => {
    const err = findBareKanji(JSON.stringify(sec));
    if (err) problems.push(`Fondasi section #${si + 1}: ${err}`);
  });
}
if (!fd || !Array.isArray(fd.tricks) || fd.tricks.length !== 5) {
  problems.push("window.MNN_FONDASI.tricks harus tepat 5");
} else {
  fd.tricks.forEach((tr, ti) => {
    const err = findBareKanji(JSON.stringify(tr));
    if (err) problems.push(`Fondasi trick #${ti + 1}: ${err}`);
  });
}

if (problems.length) {
  console.error(`GAGAL (${problems.length} masalah):`);
  problems.forEach((p) => console.error(`  - ${p}`));
  process.exit(1);
}

console.log(`OK: Mensetsu (${ms.questions.length} pertanyaan + Q18/Q29 verified) & Fondasi (${fd.sections.length} pilar, ${fd.tricks.length} trik) valid.`);
