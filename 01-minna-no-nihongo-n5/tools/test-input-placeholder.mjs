#!/usr/bin/env node
/**
 * Uji kebersihan placeholder soal ketik (input) N5 tanpa browser.
 *
 *   node tools/test-input-placeholder.mjs
 *
 * Fokus: Issue 02 — tidak ada placeholder yang membocorkan `accepted`,
 * klu Tanggal/Referensi dibersihkan, dan sanitizeInputPlaceholder bekerja.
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

const questions = collectQuestions();
const inputs = questions.filter((q) => q.type === "input");
const byId = new Map(questions.map((q) => [q.id, q]));

let passed = 0;
function check(name, fn) {
  fn();
  passed += 1;
  console.log(`  ok  ${name}`);
}

check("jumlah soal input N5 adalah 88", () => {
  assert.equal(inputs.length, 88);
});

check("semua placeholder input memakai teks netral", () => {
  const bad = inputs.filter((q) => q.placeholder !== "Ketik jawaban…");
  assert.deepEqual(bad.map((q) => q.id), []);
});

check("tidak ada placeholder yang mengandung jawaban accepted", () => {
  const bad = inputs.filter((q) => {
    const ph = S.norm(q.placeholder);
    return (q.accepted || []).some((answer) => {
      const target = S.norm(answer);
      if (!target) return false;
      if (/[\u3040-\u30ff\u4e00-\u9faf]/.test(target)) return ph.includes(target);
      const escaped = target.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      return new RegExp(`(^|[^a-z0-9])${escaped}([^a-z0-9]|$)`, "i").test(ph);
    });
  });
  assert.deepEqual(bad.map((q) => q.id), []);
});

check("klu Tanggal 10 (rt_10) tidak bocor", () => {
  const q = byId.get("rt_10");
  assert.ok(q, "rt_10 harus ada");
  assert.ok(!/とおか|tooka/i.test(q.placeholder));
});

check("klu bocor Tanggal rt_3..rt_8 dibersihkan", () => {
  const rt3 = byId.get("rt_3");
  const rt4 = byId.get("rt_4");
  const rt5 = byId.get("rt_5");
  const rt7 = byId.get("rt_7");
  const rt8 = byId.get("rt_8");
  [rt3, rt4, rt5, rt7, rt8].forEach((q) => assert.ok(q, "soal Tanggal harus ada"));
  assert.ok(!/ようか/.test(rt3.sub));
  assert.ok(!/よっか/.test(rt4.sub));
  assert.ok(!/ここのか|くにち/.test(rt5.promptRomaji + " " + rt5.sub));
  assert.ok(!/Selasa|Sabtu/.test(rt7.sub));
  assert.ok(!/よじ|はっぷん/.test(rt8.sub));
});

check("klu rc_10 dan rsur_10 dibersihkan", () => {
  const rc10 = byId.get("rc_10");
  const rsur10 = byId.get("rsur_10");
  assert.ok(rc10 && rsur10, "rc_10 dan rsur_10 harus ada");
  assert.ok(!/おつかれさまでした/.test(rc10.prompt));
  assert.ok(!/otsukaresama/i.test(rc10.promptRomaji));
  assert.ok(!/gratis/i.test(rsur10.prompt));
});

check("sanitizeInputPlaceholder mengekspor fungsi", () => {
  assert.equal(typeof S.sanitizeInputPlaceholder, "function");
});

check("placeholder bocor diganti netral", () => {
  assert.equal(
    S.sanitizeInputPlaceholder({ type: "input", placeholder: "Ketik: はたち atau hatachi", accepted: ["はたち", "hatachi"] }),
    "Ketik jawaban…"
  );
  assert.equal(
    S.sanitizeInputPlaceholder({ type: "input", placeholder: "Ketik: no", accepted: ["no"] }),
    "Ketik jawaban…"
  );
});

check("placeholder aman dipertahankan", () => {
  assert.equal(
    S.sanitizeInputPlaceholder({ type: "input", placeholder: "Ketik jawaban…", accepted: ["の", "no"] }),
    "Ketik jawaban…"
  );
  assert.equal(
    S.sanitizeInputPlaceholder({ type: "input", placeholder: "Ketik nomor rumah", accepted: ["no"] }),
    "Ketik nomor rumah"
  );
});

check("placeholder kosong / non-input memakai netral", () => {
  assert.equal(S.sanitizeInputPlaceholder({ type: "input", placeholder: "", accepted: ["x"] }), "Ketik jawaban…");
  assert.equal(S.sanitizeInputPlaceholder({ type: "mcq", placeholder: "bebas" }), "Ketik jawaban…");
  assert.equal(S.sanitizeInputPlaceholder(null), "Ketik jawaban…");
});

console.log(`\n${passed} pemeriksaan lulus.`);
