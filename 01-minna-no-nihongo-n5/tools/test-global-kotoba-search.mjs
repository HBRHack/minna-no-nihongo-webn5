import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");

let passed = 0;
function check(name, fn) {
  fn();
  passed += 1;
  console.log(`  PASS: ${name}`);
}

const sharedCtx = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(rootDir, "web/shared-core.js"), "utf8"), sharedCtx);
const { sanitizeKotobaSearchDir, searchGlobalKotoba } = sharedCtx.window.MNN_SHARED;

const sampleMinna = [
  { id: "b1_01", bab: 1, kana: "わたし", kanji: "私", romaji: "watashi", arti: "saya" },
  { id: "b2_05", bab: 2, kana: "くるま", kanji: "車", romaji: "kuruma", arti: "mobil" },
  { id: "b3_10", bab: 3, kana: "コーヒー", kanji: "", romaji: "koohii", arti: "kopi" },
  { id: "b4_02", bab: 4, kana: "みる", kanji: "見る", romaji: "miru", arti: "melihat" },
  { id: "b10_01", bab: 10, kana: "はいる", kanji: "入る", romaji: "hairu", arti: "masuk; mobil kecil" },
  { id: "b12_03", bab: 12, kana: "くるまや", kanji: "車屋", romaji: "kurumaya", arti: "toko mobil" }
];

check("sanitizeKotobaSearchDir menerima all/jp-id/id-jp dan fallback ke all", () => {
  assert.equal(sanitizeKotobaSearchDir("jp-id"), "jp-id");
  assert.equal(sanitizeKotobaSearchDir("id-jp"), "id-jp");
  assert.equal(sanitizeKotobaSearchDir("all"), "all");
  assert.equal(sanitizeKotobaSearchDir("invalid"), "all");
  assert.equal(sanitizeKotobaSearchDir(undefined), "all");
});

check("Query kosong/spasi mengembalikan hasil kosong", () => {
  const res = searchGlobalKotoba(sampleMinna, "   ", { dir: "all" });
  assert.equal(res.total, 0);
  assert.equal(res.results.length, 0);
  assert.equal(res.hasMore, false);
});

check("Mode all mencocokkan Kanji, Hiragana, Katakana<->Hiragana, Romaji, dan Arti ID", () => {
  assert.equal(searchGlobalKotoba(sampleMinna, "私", { dir: "all" }).results[0].id, "b1_01");
  assert.equal(searchGlobalKotoba(sampleMinna, "わたし", { dir: "all" }).results[0].id, "b1_01");
  assert.equal(searchGlobalKotoba(sampleMinna, "こーひー", { dir: "all" }).results[0].id, "b3_10");
  assert.equal(searchGlobalKotoba(sampleMinna, "kuruma", { dir: "all" }).results[0].id, "b2_05");
  assert.equal(searchGlobalKotoba(sampleMinna, "kopi", { dir: "all" }).results[0].id, "b3_10");
});

check("Mode jp-id TIDAK bocor ke arti Indonesia dan TIDAK mencocokkan item.id internal", () => {
  assert.equal(searchGlobalKotoba(sampleMinna, "mobil", { dir: "jp-id" }).total, 0);
  assert.equal(searchGlobalKotoba(sampleMinna, "b1_01", { dir: "jp-id" }).total, 0);
  assert.equal(searchGlobalKotoba(sampleMinna, "b1_01", { dir: "id-jp" }).total, 0);
  assert.equal(searchGlobalKotoba(sampleMinna, "b1_01", { dir: "all" }).total, 0);
  assert.equal(searchGlobalKotoba(sampleMinna, "kuruma", { dir: "jp-id" }).total, 2);
});

check("Mode id-jp hanya mencocokkan arti Indonesia (TIDAK bocor ke Kana/Romaji)", () => {
  assert.equal(searchGlobalKotoba(sampleMinna, "kuruma", { dir: "id-jp" }).total, 0);
  assert.equal(searchGlobalKotoba(sampleMinna, "くるま", { dir: "id-jp" }).total, 0);
  assert.equal(searchGlobalKotoba(sampleMinna, "mobil", { dir: "id-jp" }).total, 3);
});

check("Ranking mengutamakan exact > prefix > substring lalu nomor Bab naik", () => {
  const res = searchGlobalKotoba(sampleMinna, "mobil", { dir: "id-jp" });
  assert.equal(res.results[0].id, "b2_05");
  assert.equal(res.results[1].id, "b10_01");
  assert.equal(res.results[2].id, "b12_03");
});

check("limit & hasMore bekerja akurat", () => {
  const res = searchGlobalKotoba(sampleMinna, "mobil", { dir: "id-jp", limit: 2 });
  assert.equal(res.total, 3);
  assert.equal(res.results.length, 2);
  assert.equal(res.hasMore, true);
  const allRes = searchGlobalKotoba(sampleMinna, "mobil", { dir: "id-jp", limit: 0 });
  assert.equal(allRes.results.length, 3);
  assert.equal(allRes.hasMore, false);
});

check("Data Irodori A1 (18 bab) memakai field id sebagai arti Indonesia secara benar", () => {
  const irCtx = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(rootDir, "web/irodori/data/irodori-vocab.js"), "utf8"), irCtx);
  const raw = irCtx.window.MNN_IRODORI_A1_VOCAB;
  assert.ok(raw && typeof raw === "object");
  const flat = [];
  for (let b = 1; b <= 18; b++) {
    const groups = Array.isArray(raw[b]) ? raw[b] : [];
    groups.forEach((g) => {
      (g.items || []).forEach((it) => flat.push({ ...it, bab: b }));
    });
  }
  assert.ok(flat.length >= 600, `Expected >=600 Irodori A1 vocab items, got ${flat.length}`);
  const idRes = searchGlobalKotoba(flat, "selamat pagi", { dir: "id-jp", limit: 10 });
  assert.ok(idRes.total >= 1, "Harus menemukan 'selamat pagi' di arah id-jp");
  const noLeak = searchGlobalKotoba(flat, "ohayou", { dir: "id-jp" });
  assert.equal(noLeak.total, 0, "Romaji 'ohayou' tidak boleh cocok pada arah id-jp");
  const jpRes = searchGlobalKotoba(flat, "おはよう", { dir: "jp-id" });
  assert.ok(jpRes.total >= 1, "Harus menemukan 'おはよう' di arah jp-id");
});

check("Mobile Zero-JFT Policy: 0 match /\\bjft\\b|linkJftN5/i di seluruh web/mobile/", () => {
  const mobDir = path.join(rootDir, "web/mobile");
  const walk = (dir) => {
    const out = [];
    for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, ent.name);
      if (ent.isDirectory()) out.push(...walk(full));
      else if (/\.(html|js|css|json|webmanifest)$/i.test(ent.name)) out.push(full);
    }
    return out;
  };
  for (const file of walk(mobDir)) {
    const txt = fs.readFileSync(file, "utf8");
    const m = txt.match(/\bjft\b|linkJftN5/i);
    assert.equal(m, null, `Ditemukan referensi JFT di ${path.relative(rootDir, file)}: ${m && m[0]}`);
  }
});

console.log(`\nALL ${passed} GLOBAL KOTOBA SEARCH CHECKS PASSED.`);
