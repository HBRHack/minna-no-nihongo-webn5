import assert from "node:assert/strict";
import test from "node:test";
import { build, canonical, parse, same } from "../web/core/router.js";

/*
 * Uji kontrak router hash tanpa browser. Pemetaan rute <-> state aplikasi ada
 * di web/app.js & web/mobile/mobile.js dan diuji manual di browser
 * (lihat .scratch/n4/url-routing-hash/spec.md).
 */

test("parse: hash bab + tab", () => {
  assert.deepEqual(parse("#/bab/26/kuis"), ["bab", "26", "kuis"]);
});

test("parse: kosong dan akar", () => {
  assert.deepEqual(parse(""), []);
  assert.deepEqual(parse("#/"), []);
  assert.deepEqual(parse("#"), []);
});

test("parse: tanpa tanda #", () => {
  assert.deepEqual(parse("/refs/rambu"), ["refs", "rambu"]);
});

test("parse: segmen kosong diabaikan", () => {
  assert.deepEqual(parse("#//bab//26//"), ["bab", "26"]);
});

test("build: array kosong menjadi #/", () => {
  assert.equal(build([]), "#/");
  assert.equal(build(null), "#/");
});

test("build: angka dinormalkan menjadi string", () => {
  assert.equal(build(["bab", 26, "kaiwa"]), "#/bab/26/kaiwa");
});

test("build: karakter khusus di-encode", () => {
  assert.equal(build(["refs", "nama kata"]), "#/refs/nama%20kata");
  assert.deepEqual(parse("#/refs/nama%20kata"), ["refs", "nama kata"]);
});

test("roundtrip: build -> parse", () => {
  const route = ["kanji", "26"];
  assert.deepEqual(parse(build(route)), route);
});

test("canonical: bentuk baku", () => {
  assert.equal(canonical("#//bab/26/"), "#/bab/26");
  assert.equal(canonical(""), "#/");
  assert.equal(canonical("#/modul/50"), "#/modul/50");
});

test("same: mengabaikan slash berlebih", () => {
  assert.equal(same("#/bab/26", "/bab/26/"), true);
  assert.equal(same("#/bab/26", "#/bab/27"), false);
  assert.equal(same("", "#/"), true);
});

test("parse: query string di belakang hash tidak ikut jadi segmen", () => {
  assert.deepEqual(parse("#/refs/rambu?x=1"), ["refs", "rambu"]);
});
