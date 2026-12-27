#!/usr/bin/env node
/**
 * Uji peringatan "soal diulang" + rotasi ronde (0/50 → ronde 2) untuk Kotoba & Bank Modul.
 *
 *   node tools/test-repeat-notice.mjs
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import { listDesktopModuleFiles, readDesktopSrc } from "./lib/read-desktop-src.mjs";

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
  [
    "orderSeenLeastFirst",
    "summarizeSeenCounts",
    "buildRepeatNotice",
    "buildKotobaMcqOptions",
    "isKotobaMcqOptionsValidForCard",
    "getKotobaRecallBabStatus",
    "summarizeKotobaRecallAchievements"
  ].forEach((name) => {
    assert.equal(typeof S[name], "function", `${name} harus diekspor`);
  });
});

check("app.js & mobile.js memakai builder shared-core, guard ABCD bridge, & memperbaiki semua bug logika", () => {
  const app = readDesktopSrc();
  const mobile = fs.readFileSync(new URL("../web/mobile/mobile.js", import.meta.url), "utf8");
  assert.match(app, /buildKotobaMcqOptions\(card/);
  assert.match(mobile, /buildKotobaMcqOptions\(card/);
  assert.match(app, /isKotobaMcqOptionsValidForCard/);
  assert.match(mobile, /isKotobaMcqOptionsValidForCard/);
  assert.match(app, /seenBankCounts/);
  assert.match(mobile, /seenBankCounts/);

  // 1. Recall ABCD bridge tidak boleh pakai !optionIds.includes(cur.id) lagi
  assert.doesNotMatch(app, /optionIds\.includes\(cur\.id\)/);
  assert.doesNotMatch(mobile, /optionIds\.includes\(cur\.id\)/);

  // 2. Di mobile MCQ, ensureKotobaMcqOptionsForCard(cur) harus dipanggil sebelum membaca answered
  const mMcqBlock = mobile.slice(mobile.indexOf("ensureKotobaMcqOptionsForCard(cur);"));
  assert.ok(mobile.indexOf("ensureKotobaMcqOptionsForCard(cur);") < mobile.lastIndexOf("const answered = state.kotobaMcqPicked !== null;"));
  assert.ok(mMcqBlock.length > 0);

  // 3. retryReason bridge harus dicek sebelum !known
  assert.match(app, /const retryReason = bridgeUsed \? "bridge" :/);
  assert.match(mobile, /const retryReason = bridgeUsed \? "bridge" :/);

  // 4. Wrong retry tidak boleh menambah seenCounts / seenBankCounts; reset & import harus mencakup seenBankCounts
  assert.match(app, /if \(state\.quizIsWrongRetry\) return;/);
  assert.match(app, /!card\._retry && !state\.kotobaIsWrongRetry/);
  assert.match(mobile, /!card\._retry && !state\.kotobaIsWrongRetry/);
  assert.match(app, /cur\.seenBankCounts = \{\};/);
  assert.match(app, /clean\.seenBankCounts/);
  assert.match(mobile, /clean\.seenBankCounts/);

  // 5. Kana Town guard menyertakan includes(qObj.answerVal)
  assert.match(app, /!state\.townMcqOpts\.includes\(qObj\.answerVal\)/);
  assert.match(mobile, /!state\.townMcqOpts\.includes\(qObj\.answerVal\)/);

  // 6. Toggle Auto-Retry ada di mode quiz dan Recall terpisah ke recallMasteredIds / recallChapterScores
  assert.match(app, /recallMasteredIds/);
  assert.match(app, /recallChapterScores/);
  assert.match(mobile, /recallMasteredIds/);
  assert.match(mobile, /recallChapterScores/);
});

check("summarizeKotobaRecallAchievements & getKotobaRecallBabStatus terpisah total dari ABCD", () => {
  const ed2All = all.filter(S.isKotobaEd2);
  const byBab = {};
  for (let b = 1; b <= 25; b += 1) {
    byBab[b] = ed2All.filter((w) => w.bab === b);
  }

  // Profil dengan ABCD 100% penuh tetapi Isian masih 0 -> harus tetap 0 achievement Isian!
  const abcdOnlyProf = {
    masteredIds: ed2All.map((w) => w.id),
    chapterScores: Object.fromEntries(Array.from({ length: 25 }, (_, i) => [i + 1, { correct: 10, total: 10, bestPct: 100, attempts: 1 }])),
    bestStreak: 99,
    recallMasteredIds: [],
    recallChapterScores: {},
    recallBestStreak: 0,
    recallTotalClean: 0
  };
  const zeroRecall = S.summarizeKotobaRecallAchievements(abcdOnlyProf, ed2All, byBab);
  assert.equal(zeroRecall.masteredCount, 0);
  assert.equal(zeroRecall.babTuntasCount, 0);
  assert.equal(zeroRecall.unlockedCount, 0);
  assert.deepEqual([...zeroRecall.unlockedIds], []);
  assert.equal(S.getKotobaRecallBabStatus(1, abcdOnlyProf, byBab[1]).isTuntas, false);

  // Lulus ketik 1 kata + tuntas 1 bab (85%) -> unlock recall_first_clean & recall_first_bab
  const step1Prof = {
    ...abcdOnlyProf,
    recallMasteredIds: [ed2All[0].id],
    recallChapterScores: { 1: { correct: 17, total: 20, bestPct: 85, attempts: 1 } },
    recallBestStreak: 1,
    recallTotalClean: 1
  };
  const step1 = S.summarizeKotobaRecallAchievements(step1Prof, ed2All, byBab);
  assert.equal(step1.masteredCount, 1);
  assert.equal(step1.babTuntasCount, 1);
  assert.deepEqual([...step1.unlockedIds].sort(), ["recall_first_bab", "recall_first_clean"]);

  // Lulus ketik 300 kata, 5 bab tuntas + 1 bab 100% -> unlock 7 dari 8 achievement
  const midProf = {
    ...abcdOnlyProf,
    recallMasteredIds: ed2All.slice(0, 300).map((w) => w.id),
    recallChapterScores: {
      1: { bestPct: 100 },
      2: { bestPct: 85 },
      3: { bestPct: 90 },
      4: { bestPct: 80 },
      5: { bestPct: 82 }
    }
  };
  const mid = S.summarizeKotobaRecallAchievements(midProf, ed2All, byBab);
  assert.equal(mid.unlockedCount, 7);
  assert.equal(mid.unlockedIds.includes("recall_all_25_bab"), false);

  // Semua 25 bab tuntas -> 8/8 achievement terbuka!
  const fullProf = {
    ...midProf,
    recallChapterScores: Object.fromEntries(Array.from({ length: 25 }, (_, i) => [i + 1, { bestPct: i === 0 ? 100 : 85 }]))
  };
  const full = S.summarizeKotobaRecallAchievements(fullProf, ed2All, byBab);
  assert.equal(full.babTuntasCount, 25);
  assert.equal(full.unlockedCount, 8);
});

check("versi cache PWA konsisten: sw.js = ASSET_VERSION (v75), dan tidak ada versi lama tersisa", () => {
  const sw = fs.readFileSync(new URL("../web/sw.js", import.meta.url), "utf8");
  const swVersion = (sw.match(/CACHE_VERSION = "([^"]+)"/) || [])[1];
  assert.equal(swVersion, S.ASSET_VERSION);
  assert.equal(S.ASSET_VERSION, "20261227-v75");
  const files = [
    "../web/index.html",
    "../web/jft/index.html",
    "../web/irodori/index.html",
    "../web/mobile/index.html",
    "../web/mobile/ujian-akhir/index.html",
    "../web/mobile/mobile.js",
    "../web/app.js",
    ...listDesktopModuleFiles().map((rel) => `../web/${rel.replace(/^\.\//, "")}`),
    "../web/sw.js"
  ];
  files.forEach((rel) => {
    const text = fs.readFileSync(new URL(rel, import.meta.url), "utf8");
    assert.doesNotMatch(
      text,
      /20261207-v57|20261208-v58|20261213-v59|20261214-v60|20261214-v61|20261214-v62|20261214-v63|20261214-v64|20261214-v65|20261214-v66|20261214-v68|20261222-v69|20261222-v70|20261222-v71|20261222-v72|20261222-v73/,
      `${rel} masih memakai versi lama`
    );
  });
});

console.log(`\n${passed} pemeriksaan lulus.`);
