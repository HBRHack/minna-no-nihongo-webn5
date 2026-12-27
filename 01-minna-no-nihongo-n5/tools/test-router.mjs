#!/usr/bin/env node
/**
 * Uji kontrak router hash (web/router.js) tanpa browser.
 *
 *   node tools/test-router.mjs
 *
 * Yang diuji hanya perilaku murni: parse, build, canonical, same.
 * Pemetaan rute <-> state aplikasi ada di web/app.js (+ web/views/*.js) & web/mobile/mobile.js
 * dan diuji manual di browser (lihat .scratch/n5/url-routing-hash/spec.md).
 */
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const router = require("../web/router.js");

let passed = 0;
function check(name, fn) {
  fn();
  passed += 1;
  console.log(`  ok  ${name}`);
}

check("parse: hash bab + tab", () => {
  assert.deepEqual(router.parse("#/bab/12/kuis"), ["bab", "12", "kuis"]);
});

check("parse: kosong dan akar", () => {
  assert.deepEqual(router.parse(""), []);
  assert.deepEqual(router.parse("#/"), []);
  assert.deepEqual(router.parse("#"), []);
});

check("parse: tanpa tanda #", () => {
  assert.deepEqual(router.parse("/kana/aturan"), ["kana", "aturan"]);
});

check("parse: segmen kosong diabaikan", () => {
  assert.deepEqual(router.parse("#//bab//12//"), ["bab", "12"]);
});

check("build: array kosong menjadi #/", () => {
  assert.equal(router.build([]), "#/");
  assert.equal(router.build(null), "#/");
});

check("build: angka dinormalkan menjadi string", () => {
  assert.equal(router.build(["bab", 12, "kuis"]), "#/bab/12/kuis");
});

check("build: karakter khusus di-encode", () => {
  assert.equal(router.build(["ref", "nama kata"]), "#/ref/nama%20kata");
  assert.deepEqual(router.parse("#/ref/nama%20kata"), ["ref", "nama kata"]);
});

check("roundtrip: build -> parse", () => {
  const route = ["kotoba", "1-5", "recall"];
  assert.deepEqual(router.parse(router.build(route)), route);
});

check("canonical: bentuk baku", () => {
  assert.equal(router.canonical("#//bab/12/"), "#/bab/12");
  assert.equal(router.canonical(""), "#/");
  assert.equal(router.canonical("#/ref/mix/kuis"), "#/ref/mix/kuis");
});

check("same: mengabaikan slash berlebih", () => {
  assert.equal(router.same("#/bab/12", "/bab/12/"), true);
  assert.equal(router.same("#/bab/12", "#/bab/13"), false);
  assert.equal(router.same("", "#/"), true);
});

check("parse: query string di belakang hash tidak ikut jadi segmen", () => {
  assert.deepEqual(router.parse("#/ref/warna?x=1"), ["ref", "warna"]);
});

console.log(`\nSemua ${passed} pemeriksaan router lulus.`);
