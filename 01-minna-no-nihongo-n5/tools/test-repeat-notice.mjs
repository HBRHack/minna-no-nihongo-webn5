#!/usr/bin/env node
/**
 * Uji peringatan "soal diulang" + rotasi ronde (0/50 → ronde 2) untuk Kotoba & Bank Modul.
 *
 *   node tools/test-repeat-notice.mjs
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

const ctx = { console };
ctx.window = ctx;
ctx.globalThis = ctx;
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(new URL("../web/shared-core.js", import.meta.url), "utf8"), ctx);
vm.runInContext(fs.readFileSync(new URL("../web/data/kotoba-1-25.js", import.meta.url), "utf8"), ctx);
const S = ctx.MNN_SHARED;
const all = Object.values(ctx.MNN_KOTOBA).flat();

let passed = 0;
function check(name, fn) {
  fn();
  passed += 1;
  console.log(`  ok  ${name}`);
}

check("buildKotobaMcqOptions selalu 4 opsi unik dan correctIdx menunjuk kartu aktif", () => {
  const sample = all.filter((c) => c.bab === 1 && S.isKotobaEd2(c));
  const sameBab = sample.slice(0, 30);
  const wider = all.filter(S.isKotobaEd2);
  sample.slice(0, 40).forEach((card) => {
    const built = S.buildKotobaMcqOptions(card, sameBab, wider, { allowEd1: false });
    assert.equal(built.options.length, 4, `${card.id} harus punya 4 opsi`);
    assert.equal(built.options[built.correctIdx].id, card.id);
    const ids = new Set(built.options.map((o) => o.id));
    assert.equal(ids.size, 4, `${card.id} opsi harus unik`);
    const kana = new Set(built.options.map((o) => S.stripKotobaMeta(String(o.kana || "")).replace(/\s+/g, "").trim().toLowerCase()));
    assert.equal(kana.size, 4, `${card.id} kana opsi harus unik`);
    assert.ok(S.isKotobaMcqOptionsValidForCard(built.options, built.correctIdx, card));
  });
});

check("isKotobaMcqOptionsValidForCard menolak opsi basi / duplikat / kurang", () => {
  const [a, b, c, d, e] = all.filter(S.isKotobaEd2).slice(0, 5);
  assert.equal(S.isKotobaMcqOptionsValidForCard([a, b, c, d], 0, a), true);
  assert.equal(S.isKotobaMcqOptionsValidForCard([a, b, c, d], 1, a), false, "correctIdx harus menunjuk kartu");
  assert.equal(S.isKotobaMcqOptionsValidForCard([a, a, c, d], 0, a), false, "duplikat id ditolak");
  assert.equal(S.isKotobaMcqOptionsValidForCard([a, b, c], 0, a), false, "kurang dari 4 ditolak");
  assert.equal(S.isKotobaMcqOptionsValidForCard([b, c, d, e], 0, a), false, "opsi milik kartu lain ditolak");
});

check("buildRepeatNotice membedakan alasan salah, hint, bantuan, target ulang, dan sesi ulang", () => {
  const wrong = S.buildRepeatNotice({ isRetry: true, retryReason: "wrong" });
  assert.match(wrong.label, /belum tepat/i);
  const hint = S.buildRepeatNotice({ isRetry: true, retryReason: "hint" });
  assert.match(hint.label, /petunjuk/i);
  const bridge = S.buildRepeatNotice({ isRetry: true, retryReason: "bridge" });
  assert.match(bridge.label, /tanpa bantuan/i);
  const plain = S.buildRepeatNotice({ isRetry: true });
  assert.match(plain.label, /diulang/i);
  const target = S.buildRepeatNotice({ targetRetry: true });
  assert.match(target.label, /Target Ulang/i);
  const session = S.buildRepeatNotice({ sessionRepeat: true });
  assert.match(session.label, /Sesi ulang soal salah/i);
  assert.equal(S.buildRepeatNotice({}), null);
});

check("orderSeenLeastFirst wajib merata sebelum mengulang item", () => {
  const pool = Array.from({ length: 10 }, (_, i) => ({ id: `q${i}` }));
  const counts = {};
  const firstRound = S.orderSeenLeastFirst(pool, counts);
  assert.equal(firstRound.length, 10);
  assert.equal(new Set(firstRound.map((x) => x.id)).size, 10);
});

check("summarizeSeenCounts: ronde 1 sisa penuh → ronde 2 sisa penuh setelah tuntas", () => {
  const pool = Array.from({ length: 5 }, (_, i) => ({ id: `q${i}` }));
  const round1 = S.summarizeSeenCounts(pool, {});
  assert.equal(round1.round, 1);
  assert.equal(round1.remainingInRound, 5);
  assert.equal(round1.seenInRound, 0);
  const partial = S.summarizeSeenCounts(pool, { q0: 1, q1: 1 });
  assert.equal(partial.round, 1);
  assert.equal(partial.remainingInRound, 3);
  assert.equal(partial.seenInRound, 2);
  const complete = S.summarizeSeenCounts(pool, { q0: 1, q1: 1, q2: 1, q3: 1, q4: 1 });
  assert.equal(complete.round, 2);
  assert.equal(complete.remainingInRound, 5);
  assert.equal(complete.seenInRound, 0);
  assert.equal(complete.completedRounds, 1);
  const round2partial = S.summarizeSeenCounts(pool, { q0: 2, q1: 1, q2: 1, q3: 1, q4: 1 });
  assert.equal(round2partial.round, 2);
  assert.equal(round2partial.remainingInRound, 4);
  assert.equal(round2partial.seenInRound, 1);
});

check("shared-core mengekspor helper yang dipakai desktop & mobile", () => {
  ["orderSeenLeastFirst", "summarizeSeenCounts", "buildRepeatNotice", "buildKotobaMcqOptions", "isKotobaMcqOptionsValidForCard"].forEach((name) => {
    assert.equal(typeof S[name], "function", `${name} harus diekspor`);
  });
});

check("app.js & mobile.js memakai builder shared-core dan tidak lagi memfilter duplikat manual", () => {
  const app = fs.readFileSync(new URL("../web/app.js", import.meta.url), "utf8");
  const mobile = fs.readFileSync(new URL("../web/mobile/mobile.js", import.meta.url), "utf8");
  assert.match(app, /buildKotobaMcqOptions\(card/);
  assert.match(mobile, /buildKotobaMcqOptions\(card/);
  assert.match(app, /isKotobaMcqOptionsValidForCard/);
  assert.match(mobile, /isKotobaMcqOptionsValidForCard/);
  assert.match(app, /seenBankCounts/);
  assert.match(mobile, /seenBankCounts/);
});

check("versi cache PWA konsisten: sw.js = ASSET_VERSION, dan tidak ada v57 tersisa", () => {
  const sw = fs.readFileSync(new URL("../web/sw.js", import.meta.url), "utf8");
  const swVersion = (sw.match(/CACHE_VERSION = "([^"]+)"/) || [])[1];
  assert.equal(swVersion, S.ASSET_VERSION);
  const files = ["../web/index.html", "../web/mobile/index.html", "../web/mobile/mobile.js", "../web/sw.js"];
  files.forEach((rel) => {
    const text = fs.readFileSync(new URL(rel, import.meta.url), "utf8");
    assert.doesNotMatch(text, /20261207-v57/, `${rel} masih memakai versi lama`);
  });
});

console.log(`\n${passed} pemeriksaan lulus.`);
