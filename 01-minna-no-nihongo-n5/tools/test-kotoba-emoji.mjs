#!/usr/bin/env node
/**
 * Uji matriks visibilitas emot di prompt Kotoba N5 (tanpa browser).
 *
 *   node tools/test-kotoba-emoji.mjs
 *
 * Fokus: Issue 01 — gambar tidak boleh bocor di prompt kuis/recall,
 * kecuali mode "Tebak Emot" atau toggle khusus arah 🇮🇩→🇯🇵.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

const ctx = { console };
ctx.window = ctx;
ctx.globalThis = ctx;
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(new URL("../web/shared-core.js", import.meta.url), "utf8"), ctx);
const S = ctx.MNN_SHARED;

function show(overrides) {
  return S.shouldShowKotobaPromptEmoji({
    hasEmoji: true,
    emojiSize: "large",
    mode: "quiz",
    dir: "id2jp",
    qKind: "mcq",
    emojiOnId2Jp: false,
    ...overrides
  });
}

let passed = 0;
function check(name, fn) {
  fn();
  passed += 1;
  console.log(`  ok  ${name}`);
}

check("helper diekspor", () => {
  assert.equal(typeof S.shouldShowKotobaPromptEmoji, "function");
});

check("kartu tanpa emoji selalu sembunyi", () => {
  assert.equal(show({ hasEmoji: false, qKind: "emoji" }), false);
});

check("global OFF selalu sembunyi", () => {
  assert.equal(show({ emojiSize: "off", qKind: "emoji" }), false);
  assert.equal(show({ emojiSize: "off", mode: "quiz", dir: "id2jp", emojiOnId2Jp: true }), false);
});

check("mode Tebak Emot tetap menampilkan gambar", () => {
  assert.equal(show({ qKind: "emoji", emojiSize: "normal" }), true);
});

check("kuis jp2id terkunci tanpa gambar walau toggle ON", () => {
  assert.equal(show({ mode: "quiz", dir: "jp2id", emojiOnId2Jp: true }), false);
});

check("kuis id2jp default tanpa gambar", () => {
  assert.equal(show({ mode: "quiz", dir: "id2jp", emojiOnId2Jp: false }), false);
});

check("kuis id2jp menampilkan gambar saat toggle ON", () => {
  assert.equal(show({ mode: "quiz", dir: "id2jp", emojiOnId2Jp: true }), true);
});

check("Kuis Akhir terkunci tanpa gambar walau id2jp + toggle ON", () => {
  assert.equal(show({ mode: "final", dir: "id2jp", emojiOnId2Jp: true }), false);
  assert.equal(show({ mode: "final", dir: "jp2id", emojiOnId2Jp: true }), false);
});

check("Recall tanpa gambar walau id2jp + toggle ON", () => {
  assert.equal(show({ mode: "recall", dir: "id2jp", emojiOnId2Jp: true }), false);
});

check("arah tidak dikenal default sembunyi", () => {
  assert.equal(show({ dir: "emoji", emojiOnId2Jp: true }), false);
});

check("matriks lengkap konsisten", () => {
  const rows = [
    ["quiz", "jp2id", false, false],
    ["quiz", "jp2id", true, false],
    ["quiz", "id2jp", false, false],
    ["quiz", "id2jp", true, true],
    ["final", "id2jp", true, false],
    ["recall", "id2jp", true, false]
  ];
  rows.forEach(([mode, dir, toggle, expected]) => {
    assert.equal(show({ mode, dir, emojiOnId2Jp: toggle }), expected, `${mode}/${dir}/toggle=${toggle}`);
  });
});

console.log(`\n${passed} pemeriksaan lulus.`);
