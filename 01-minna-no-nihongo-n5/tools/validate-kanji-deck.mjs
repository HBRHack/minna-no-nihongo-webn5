/**
 * Validasi Kanji Inti N5 (kanji-n5-deck.js) + Gabungan Katalog 530 Kanji & Kuis Opsional di shared-core.js.
 * Pakai: node 01-minna-no-nihongo-n5/tools/validate-kanji-deck.mjs
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const webDir = join(fileURLToPath(new URL("..", import.meta.url)), "web");
const sandbox = { window: {} };
vm.createContext(sandbox);

vm.runInContext(readFileSync(join(webDir, "data", "kanji-n5-deck.js"), "utf8"), sandbox, { filename: "kanji-n5-deck.js" });
vm.runInContext(readFileSync(join(webDir, "shared-core.js"), "utf8"), sandbox, { filename: "shared-core.js" });

const deck = sandbox.window.MNN_N5_KANJI_DECK || [];
const kk = JSON.parse(readFileSync(join(webDir, "data", "kanji-kotoba-n5.json"), "utf8"));
const ks = JSON.parse(readFileSync(join(webDir, "data", "kanji-strokes-n5.json"), "utf8"));

const problems = [];
const seenKanji = new Set();
const seenIds = new Set();

const checkFurigana = (label, text) => {
  const rest = String(text || "").replace(/[\u4e00-\u9faf々ヶ]+\[[\u3040-\u309f\u30a0-\u30ffー・]+\]/g, "");
  const bad = rest.match(/[\u4e00-\u9faf々ヶ]+/g);
  if (bad) problems.push(`${label}: kanji tanpa furigana -> ${[...new Set(bad)].join(", ")}`);
};

if (!Array.isArray(deck) || deck.length < 100) {
  problems.push(`MNN_N5_KANJI_DECK harus >= 100 kanji inti (ditemukan ${deck.length})`);
}

deck.forEach((it, idx) => {
  if (!it.id || seenIds.has(it.id)) problems.push(`Index ${idx}: id kosong/duplikat (${it.id})`);
  seenIds.add(it.id);
  if (!it.kanji || it.kanji.length !== 1 || !/[\u4e00-\u9faf]/.test(it.kanji)) {
    problems.push(`${it.id}: kanji harus 1 huruf CJK (${it.kanji})`);
  } else if (seenKanji.has(it.kanji)) {
    problems.push(`${it.id}: kanji duplikat (${it.kanji})`);
  } else {
    seenKanji.add(it.kanji);
    if (!ks[it.kanji]) problems.push(`${it.id} (${it.kanji}): tidak ada data goresan di kanji-strokes-n5.json`);
  }
  if (!Number.isInteger(it.bab) || it.bab < 1 || it.bab > 25) problems.push(`${it.id}: bab tidak valid (${it.bab})`);
  if (it.priority !== "core") problems.push(`${it.id}: priority harus "core"`);
  if (!it.arti || (!it.on && !it.kun)) problems.push(`${it.id}: arti atau on/kun kosong`);
  if (!Array.isArray(it.examples) || it.examples.length === 0) {
    problems.push(`${it.id}: minimal 1 example jukugo`);
  } else {
    it.examples.forEach((ex, ei) => {
      if (!ex.jp || !ex.romaji || !ex.arti) problems.push(`${it.id} ex[${ei}]: jp/romaji/arti kosong`);
      checkFurigana(`${it.id} ex[${ei}]`, ex.jp);
    });
  }
});

// Verify shared-core combined catalog & quiz generator
const shared = sandbox.window.MNN_SHARED;
const catalog = shared.buildCombinedN5KanjiCatalog(deck, kk);
const coreItems = catalog.filter((x) => x.priority === "core");
const extraItems = catalog.filter((x) => x.priority === "extra");

if (catalog.length !== kk.uniqueKanji.length) {
  problems.push(`Katalog gabungan harus memuat tepat ${kk.uniqueKanji.length} kanji unik (ditemukan ${catalog.length})`);
}
if (coreItems.length !== deck.length) {
  problems.push(`Core items mismatch (${coreItems.length} != ${deck.length})`);
}
if (extraItems.length !== kk.uniqueKanji.length - deck.length) {
  problems.push(`Extra reference items mismatch (${extraItems.length})`);
}

for (const [label, subset] of [["core", coreItems], ["extra", extraItems], ["all", catalog]]) {
  const qDeck = shared.buildN5KanjiQuizDeck(subset, catalog, "mix", 10);
  if (qDeck.length !== 10) problems.push(`Quiz deck (${label}) gagal menghasilkan 10 soal`);
  qDeck.forEach((q) => {
    if (!Array.isArray(q.options) || q.options.length !== 4 || new Set(q.options).size !== 4) {
      problems.push(`Quiz ${label} ${q.kanji}: opsi tidak 4 unik`);
    }
    if (q.answer < 0 || q.answer > 3) problems.push(`Quiz ${label} ${q.kanji}: answer invalid (${q.answer})`);
  });
}

if (problems.length) {
  console.error(`GAGAL validasi Kanji Deck N5 (${problems.length} masalah):`);
  problems.slice(0, 40).forEach((p) => console.error(" - " + p));
  process.exit(1);
}
console.log(`OK: Kanji N5 valid (${coreItems.length} Inti N5 + ${extraItems.length} Referensi Opsional = ${catalog.length} Kanji total, 100% cocok kanji-strokes-n5.json).`);
