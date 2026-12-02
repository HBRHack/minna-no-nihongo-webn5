import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const root = fileURLToPath(new URL("..", import.meta.url));
const webDir = join(root, "web");
const dataDir = join(webDir, "data");

const kanaSrc = process.env.ANIMCJK_KANA_FILE || "/tmp/animcjk_kana.txt";
const jaSrc = process.env.ANIMCJK_JA_FILE || "/tmp/animcjk_ja.txt";

if (!existsSync(kanaSrc) || !existsSync(jaSrc)) {
  throw new Error(`Sumber AnimCJK tidak ditemukan (${kanaSrc}, ${jaSrc}). Unduh graphicsJaKana.txt & graphicsJa.txt terlebih dahulu.`);
}

function cleanAnimCjkEntry(raw) {
  const strokes = [];
  const medians = [];
  const rawStrokes = Array.isArray(raw.strokes) ? raw.strokes : [];
  const rawMedians = Array.isArray(raw.medians) ? raw.medians : [];
  for (let i = 0; i < rawStrokes.length; i++) {
    const s = rawStrokes[i];
    const m = rawMedians[i];
    if (!s || !Array.isArray(m) || m.length === 0) continue;
    // AnimCJK memakai median x < 0 pada goresan duplikat pembantu kurva (ぁ, あ, ゑ).
    // Gabungkan path SVG-nya ke goresan sebelumnya sambil menjaga median utama tetap valid.
    if (m[0][0] < 0 && strokes.length > 0) {
      strokes[strokes.length - 1] = `${strokes[strokes.length - 1]} ${s}`;
      continue;
    }
    strokes.push(s);
    medians.push(m);
  }
  return { strokes, medians };
}

// 1. Build kana-strokes.json (all standard Kana chars from AnimCJK graphicsJaKana.txt)
const kanaOut = {};
for (const line of readFileSync(kanaSrc, "utf8").split(/\r?\n/)) {
  if (!line.trim()) continue;
  const obj = JSON.parse(line);
  if (!obj.character) continue;
  kanaOut[obj.character] = cleanAnimCjkEntry(obj);
}
const kanaOutPath = join(dataDir, "kana-strokes.json");
writeFileSync(kanaOutPath, JSON.stringify(kanaOut), "utf8");

// 2. Build kanji-kotoba-n5.json from kotoba-1-25.js (Edisi 2 active only)
const sandbox = { window: {} };
vm.runInNewContext(readFileSync(join(dataDir, "kotoba-1-25.js"), "utf8"), sandbox, { filename: "kotoba-1-25.js" });
const MNN_KOTOBA = sandbox.window.MNN_KOTOBA || {};

const byBab = {};
const uniqueKanjiSet = new Set();
let totalWords = 0;

for (let b = 1; b <= 25; b++) {
  const list = Array.isArray(MNN_KOTOBA[b]) ? MNN_KOTOBA[b] : [];
  const entries = [];
  for (const w of list) {
    if (Array.isArray(w.ed) && !w.ed.includes(2)) continue;
    const kanjiRaw = String(w.kanji || "").trim();
    const chars = [...new Set((kanjiRaw.match(/[\u4e00-\u9faf]/g) || []))];
    if (chars.length === 0) continue;
    chars.forEach((c) => uniqueKanjiSet.add(c));
    entries.push({
      id: w.id,
      bab: b,
      kana: w.kana,
      kanji: kanjiRaw,
      romaji: w.romaji,
      arti: w.arti,
      chars
    });
    totalWords++;
  }
  byBab[String(b)] = entries;
}

const kanjiKotobaOut = {
  totalWords,
  totalUniqueKanji: uniqueKanjiSet.size,
  uniqueKanji: [...uniqueKanjiSet],
  byBab
};
writeFileSync(join(dataDir, "kanji-kotoba-n5.json"), JSON.stringify(kanjiKotobaOut), "utf8");

// 3. Build kanji-strokes-n5.json for the exact unique Kanji in Bab 1-25 Kotoba
const kanjiStrokesOut = {};
for (const line of readFileSync(jaSrc, "utf8").split(/\r?\n/)) {
  if (!line.trim()) continue;
  const obj = JSON.parse(line);
  if (obj.character && uniqueKanjiSet.has(obj.character)) {
    kanjiStrokesOut[obj.character] = cleanAnimCjkEntry(obj);
  }
}
const kanjiStrokesPath = join(dataDir, "kanji-strokes-n5.json");
writeFileSync(kanjiStrokesPath, JSON.stringify(kanjiStrokesOut), "utf8");

console.log(`Built kana-strokes.json (${Object.keys(kanaOut).length} chars)`);
console.log(`Built kanji-kotoba-n5.json (${totalWords} words, ${uniqueKanjiSet.size} unique Kanji)`);
console.log(`Built kanji-strokes-n5.json (${Object.keys(kanjiStrokesOut).length}/${uniqueKanjiSet.size} Kanji strokes)`);
