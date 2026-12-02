/**
 * Generator dataset goresan Kanji N4 offline (669 Kanji unik: 250 Dek Kanji + Kotoba Bab 26–50)
 * dari `/tmp/animcjk_ja.txt` ke file lazy-loaded JS (`web/data/kanji-strokes-n4.js`)
 * agar 100% offline tanpa melanggar aturan zero-JSON precache pada `sw.js`.
 */

import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const root = fileURLToPath(new URL("..", import.meta.url));
const dataDir = join(root, "web", "data");
const animcjkPath = "/tmp/animcjk_ja.txt";

const sb = { window: { MNN_N4_KANJI: [], MNN_N4_KOTOBA: {} } };
vm.createContext(sb);

const kanjiFiles = readdirSync(dataDir)
  .filter((f) => /^kanji-\d/.test(f) && f.endsWith(".js"))
  .sort();
for (const f of kanjiFiles) {
  vm.runInContext(readFileSync(join(dataDir, f), "utf8"), sb, { filename: f });
}

const kotobaFiles = readdirSync(dataDir)
  .filter((f) => /^kotoba-/.test(f) && f.endsWith(".js"))
  .sort((a, b) => Number(a.includes("tambahan")) - Number(b.includes("tambahan")) || a.localeCompare(b));
for (const f of kotobaFiles) {
  vm.runInContext(readFileSync(join(dataDir, f), "utf8"), sb, { filename: f });
}

const stripFurigana = (s) =>
  String(s || "")
    .replace(/\[[^\]]*\]/g, "")
    .replace(/\{([^|{}]+)\|[^|{}]+\}/g, "$1")
    .trim();

const extractKanjiChars = (s) => {
  const clean = stripFurigana(s);
  const out = [];
  const seen = new Set();
  for (const m of clean.matchAll(/[\u4e00-\u9faf]/g)) {
    const ch = m[0];
    if (!seen.has(ch)) {
      seen.add(ch);
      out.push(ch);
    }
  }
  return out;
};

const neededChars = new Set();
for (const k of sb.window.MNN_N4_KANJI) {
  if (k?.kanji) {
    for (const ch of extractKanjiChars(k.kanji)) neededChars.add(ch);
  }
}

const byBab = {};
for (let bab = 26; bab <= 50; bab++) {
  const list = sb.window.MNN_N4_KOTOBA[String(bab)] || [];
  const words = [];
  for (const w of list) {
    const chars = extractKanjiChars(w.kanji || "");
    if (!chars.length) continue;
    chars.forEach((c) => neededChars.add(c));
    if (w.legacyOnly || (Array.isArray(w.ed) && !w.ed.includes(2))) continue;
    words.push({
      id: w.id,
      bab,
      kanji: stripFurigana(w.kanji),
      furigana: w.kanji,
      kana: w.kana,
      romaji: w.romaji || "",
      arti: w.arti || "",
      chars
    });
  }
  byBab[String(bab)] = words;
}

const strokeMap = {};
const lines = readFileSync(animcjkPath, "utf8").split("\n");
for (const line of lines) {
  if (!line.trim()) continue;
  let obj;
  try {
    obj = JSON.parse(line);
  } catch {
    continue;
  }
  if (!obj?.character || !neededChars.has(obj.character)) continue;
  strokeMap[obj.character] = {
    strokes: obj.strokes,
    medians: obj.medians
  };
}

const missing = [...neededChars].filter((c) => !strokeMap[c]);
if (missing.length > 0) {
  console.error(`GAGAL: ${missing.length} kanji N4 belum ada data goresan: ${missing.join(" ")}`);
  process.exit(1);
}

const meta = {
  totalUniqueKanji: Object.keys(strokeMap).length,
  deckKanjiCount: sb.window.MNN_N4_KANJI.length,
  byBab
};

const outPath = join(dataDir, "kanji-strokes-n4.js");
const output =
  `/* AUTO-GENERATED dari /tmp/animcjk_ja.txt + Dek Kanji & Kotoba N4 Bab 26-50 (${meta.totalUniqueKanji} Kanji unik) */\n` +
  `window.MNN_N4_KANJI_STROKES = ${JSON.stringify(strokeMap)};\n` +
  `window.MNN_N4_KANJI_KOTOBA = ${JSON.stringify(meta)};\n`;

writeFileSync(outPath, output, "utf8");
console.log(
  `OK: ${outPath} dibangun (${meta.totalUniqueKanji} Kanji unik, ${meta.deckKanjiCount} Dek Kanji, ${(output.length / 1024).toFixed(1)} KB).`
);
