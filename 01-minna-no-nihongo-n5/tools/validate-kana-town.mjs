import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const dataDir = join(root, "web", "data");

const problems = [];

const kanaStrokes = JSON.parse(readFileSync(join(dataDir, "kana-strokes.json"), "utf8"));
const kanjiKotoba = JSON.parse(readFileSync(join(dataDir, "kanji-kotoba-n5.json"), "utf8"));
const kanjiStrokes = JSON.parse(readFileSync(join(dataDir, "kanji-strokes-n5.json"), "utf8"));
const townReading = JSON.parse(readFileSync(join(dataDir, "kana-town-reading.json"), "utf8"));

const BASE_HIRA = "あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん";
const BASE_KATA = "アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン";
const DAKUTEN = "がぎぐげござじずぜぞだぢづでどばびぶべぼぱぴぷぺぽガギグゲゴザジズゼゾダヂヅデドバビブベボパピプペポ";

for (const ch of [...BASE_HIRA, ...BASE_KATA, ...DAKUTEN]) {
  const entry = kanaStrokes[ch];
  if (!entry || !Array.isArray(entry.strokes) || !Array.isArray(entry.medians) || entry.strokes.length === 0) {
    problems.push(`kana-strokes.json: huruf '${ch}' hilang/kosong`);
  } else if (entry.strokes.length !== entry.medians.length) {
    problems.push(`kana-strokes.json: '${ch}' jumlah strokes (${entry.strokes.length}) != medians (${entry.medians.length})`);
  } else if (entry.medians.some((m) => !Array.isArray(m) || m.length === 0 || m[0][0] < 0)) {
    problems.push(`kana-strokes.json: '${ch}' masih punya median x < 0`);
  }
}

if (kanaStrokes["あ"] && kanaStrokes["あ"].strokes.length !== 3) {
  problems.push(`kana-strokes.json: 'あ' harus tepat 3 goresan (dapat ${kanaStrokes["あ"].strokes.length})`);
}

// Verify all 530 unique N5 Kanji from Kotoba exist in kanji-strokes-n5.json
const uniqueKanji = Array.isArray(kanjiKotoba.uniqueKanji) ? kanjiKotoba.uniqueKanji : [];
if (uniqueKanji.length < 500) {
  problems.push(`kanji-kotoba-n5.json: uniqueKanji terlalu sedikit (${uniqueKanji.length})`);
}
for (const k of uniqueKanji) {
  const s = kanjiStrokes[k];
  if (!s || !Array.isArray(s.strokes) || s.strokes.length === 0 || s.strokes.length !== s.medians.length) {
    problems.push(`kanji-strokes-n5.json: data stroke untuk Kanji '${k}' tidak valid/hilang`);
  }
}

// Verify Kana Town districts (32 Gojuuon blocks) & 5 x 10-sentence Reading passages
const districts = Array.isArray(townReading.districts) ? townReading.districts : [];
if (districts.length < 32) problems.push(`kana-town-reading.json: minimal 32 districts (Gojuuon rows), dapat ${districts.length}`);
districts.forEach((d) => {
  if (!d.id || !d.title || !Array.isArray(d.items) || d.items.length < 3) {
    problems.push(`District '${d && d.id}': struktur atau jumlah item tidak valid (min 3 huruf)`);
  }
});

const readings = Array.isArray(townReading.readings) ? townReading.readings : [];
if (readings.length < 5) problems.push(`kana-town-reading.json: minimal 5 tema bacaan`);
readings.forEach((r) => {
  if (!Array.isArray(r.sentences) || r.sentences.length !== 10) {
    problems.push(`Reading '${r && r.id}': harus tepat 10 kalimat (dapat ${r && r.sentences && r.sentences.length})`);
  }
  if (!Array.isArray(r.quiz) || r.quiz.length < 2) {
    problems.push(`Reading '${r && r.id}': minimal 2 soal kuis`);
  }
});

if (problems.length) {
  console.error(`GAGAL (${problems.length} masalah):`);
  problems.slice(0, 40).forEach((p) => console.error(`  - ${p}`));
  process.exit(1);
}

console.log(
  `OK: kana-strokes (${Object.keys(kanaStrokes).length} huruf, あ=3 goresan), ` +
  `kanji-kotoba (${kanjiKotoba.totalWords} kata / ${uniqueKanji.length} Kanji unik), ` +
  `kana-town (${districts.length} pos, ${readings.length}x10 kalimat bacaan) valid.`
);
