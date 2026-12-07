#!/usr/bin/env node
/**
 * Uji bacaan tanggal Jepang 1–31 dan kebersihan klu soal tanggal.
 *
 *   node tools/test-tanggal-jepang.mjs
 *
 * Fokus: memastikan DATE_READINGS sesuai standar (termasuk 10日 = とおか),
 * soal tanggal menerima Hiragana + Romaji, dan tidak ada klu yang membocorkan.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

const ctx = { console };
ctx.window = ctx;
ctx.globalThis = ctx;
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(new URL("../web/shared-core.js", import.meta.url), "utf8"), ctx);

const DATA_FILES = [
  "modul-01-05.js",
  "modul-06-10.js",
  "modul-11-16.js",
  "bab-17.js",
  "modul-18-25.js",
  "soal-ekstra-merah-oranye.js",
  "soal-ekstra-hijau.js",
  "soal-ekstra-kuning-a.js",
  "soal-ekstra-kuning-b.js",
  "kana-dasar.js",
  "referensi-minna.js"
];

for (const file of DATA_FILES) {
  vm.runInContext(
    fs.readFileSync(new URL(`../web/data/${file}`, import.meta.url), "utf8"),
    ctx,
    { filename: file }
  );
}

const S = ctx.MNN_SHARED;

const EXPECTED = {
  1: ["ついたち", "tsuitachi", true],
  2: ["ふつか", "futsuka", true],
  3: ["みっか", "mikka", true],
  4: ["よっか", "yokka", true],
  5: ["いつか", "itsuka", true],
  6: ["むいか", "muika", true],
  7: ["なのか", "nanoka", true],
  8: ["ようか", "youka", true],
  9: ["ここのか", "kokonoka", true],
  10: ["とおか", "tooka", true],
  11: ["じゅういちにち", "juuichinichi", false],
  12: ["じゅうににち", "juuninichi", false],
  13: ["じゅうさんにち", "juusannichi", false],
  14: ["じゅうよっか", "juuyokka", true],
  15: ["じゅうごにち", "juugonichi", false],
  16: ["じゅうろくにち", "juurokunichi", false],
  17: ["じゅうしちにち", "juushichinichi", false],
  18: ["じゅうはちにち", "juuhachinichi", false],
  19: ["じゅうくにち", "juukunichi", true],
  20: ["はつか", "hatsuka", true],
  21: ["にじゅういちにち", "nijuuichinichi", false],
  22: ["にじゅうににち", "nijuuninichi", false],
  23: ["にじゅうさんにち", "nijuusannichi", false],
  24: ["にじゅうよっか", "nijuuyokka", true],
  25: ["にじゅうごにち", "nijuugonichi", false],
  26: ["にじゅうろくにち", "nijuurokunichi", false],
  27: ["にじゅうしちにち", "nijuushichinichi", false],
  28: ["にじゅうはちにち", "nijuuhachinichi", false],
  29: ["にじゅうくにち", "nijuukunichi", true],
  30: ["さんじゅうにち", "sanjuunichi", false],
  31: ["さんじゅういちにち", "sanjuuichinichi", false]
};

function collectQuestions() {
  const seen = new Set();
  const questions = [];
  function walk(value) {
    if (!value || typeof value !== "object" || seen.has(value)) return;
    seen.add(value);
    if (Array.isArray(value)) {
      value.forEach(walk);
      return;
    }
    if ((value.type === "input" || value.type === "mcq") && value.id) questions.push(value);
    Object.values(value).forEach(walk);
  }
  for (const key of Object.keys(ctx)) {
    if (["window", "globalThis", "console", "MNN_SHARED"].includes(key)) continue;
    walk(ctx[key]);
  }
  return questions;
}

const byId = new Map(collectQuestions().map((q) => [q.id, q]));

let passed = 0;
function check(name, fn) {
  fn();
  passed += 1;
  console.log(`  ok  ${name}`);
}

check("DATE_READINGS lengkap 1–31 dan sesuai standar", () => {
  assert.deepEqual(Object.keys(S.DATE_READINGS).map(Number).sort((a, b) => a - b), Object.keys(EXPECTED).map(Number));
  for (const [day, expected] of Object.entries(EXPECTED)) {
    assert.deepEqual(Array.from(S.DATE_READINGS[day]), expected, `tanggal ${day}`);
  }
});

check("10日 = とおか / tooka (bukan とっか / とうか)", () => {
  assert.deepEqual(Array.from(S.DATE_READINGS[10]), ["とおか", "tooka", true]);
  assert.ok(!S.DATE_READINGS[10].includes("tokka"));
  assert.ok(!S.DATE_READINGS[10].includes("とうか"));
});

check("soal ketik tanggal menerima Hiragana dan Romaji", () => {
  const cases = [
    ["rt_10", "とおか", "tooka"],
    ["b5_6", "はつか", "hatsuka"],
    ["b5_23", "にじゅうよっか", "nijuuyokka"]
  ];
  for (const [id, kana, romaji] of cases) {
    const q = byId.get(id);
    assert.ok(q, `${id} harus ada`);
    assert.ok(q.accepted.includes(kana), `${id} harus menerima ${kana}`);
    assert.ok(q.accepted.includes(romaji), `${id} harus menerima ${romaji}`);
    assert.ok(!q.accepted.includes("tokka"), `${id} tidak boleh menerima tokka`);
  }
});

check("klu soal tanggal tidak membocorkan bacaan", () => {
  const rt1 = byId.get("rt_1");
  const rt2 = byId.get("rt_2");
  const rt3 = byId.get("rt_3");
  const rt4 = byId.get("rt_4");
  const rt5 = byId.get("rt_5");
  const rt7 = byId.get("rt_7");
  const rt8 = byId.get("rt_8");
  const rt9 = byId.get("rt_9");
  const b518 = byId.get("b5_18");
  const b519 = byId.get("b5_19");
  [rt1, rt2, rt3, rt4, rt5, rt7, rt8, rt9, b518, b519].forEach((q) => assert.ok(q, "soal tanggal harus ada"));
  assert.ok(!/ついたち|よっか|いつか/.test(rt1.sub));
  assert.ok(!/みっか/.test(rt2.sub));
  assert.ok(!/ようか/.test(rt3.sub));
  assert.ok(!/よっか/.test(rt4.sub));
  assert.ok(!/ここのか|くにち/.test(rt5.promptRomaji + " " + rt5.sub));
  assert.ok(!/Selasa|Sabtu/.test(rt7.sub));
  assert.ok(!/よじ|はっぷん/.test(rt8.sub));
  assert.ok(!/durasi 24 jam|titik tanggal/i.test(rt9.sub));
  assert.ok(!/よっか/.test(b518.sub));
  assert.ok(!/ようか|いつか/.test(b519.sub));
});

console.log(`\n${passed} pemeriksaan lulus.`);
