#!/usr/bin/env node
/**
 * Uji status ganda Can-do Irodori A1:
 * Klaim Diri (☆/☆☆/☆☆☆ manual) vs ✅ Teruji (lulus Uji Can-do tanpa hint),
 * reset Teruji (per Can-do / bab / global), log aktivitas, pencapaian, & backup.
 *
 *   node tools/test-cando-verified.mjs
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

const ctx = { console };
ctx.window = ctx;
ctx.globalThis = ctx;
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(new URL("../web/shared-core.js", import.meta.url), "utf8"), ctx);
vm.runInContext(fs.readFileSync(new URL("../web/irodori/irodori-tools.js", import.meta.url), "utf8"), ctx);
vm.runInContext(fs.readFileSync(new URL("../web/irodori/data/irodori-meta.js", import.meta.url), "utf8"), ctx);
for (const rel of [
  "../web/irodori/data/irodori-cando-tests-01-06.js",
  "../web/irodori/data/irodori-cando-tests-07-12.js",
  "../web/irodori/data/irodori-cando-tests-13-18.js"
]) {
  vm.runInContext(fs.readFileSync(new URL(rel, import.meta.url), "utf8"), ctx);
}
const T = ctx.MNN_IRODORI_TOOLS;
const META = ctx.MNN_IRODORI_A1_META;
const BANK = ctx.MNN_IRODORI_A1_CANDO_TESTS;
const ALL_NOS = META.candos.map((c) => c.no);

let passed = 0;
function check(name, fn) {
  fn();
  passed += 1;
  console.log(`  ok  ${name}`);
}
const clone = (v) => JSON.parse(JSON.stringify(v));
const plain = (v) => JSON.parse(JSON.stringify(v));

check("store baru punya 3 field dual-status dan normalisasi store lama tetap aman", () => {
  for (const key of ["candoVerified", "candoTestLog", "achievements"]) {
    assert.ok(T.EXPECTED_STORE_KEYS.includes(key), `EXPECTED_STORE_KEYS harus memuat ${key}`);
  }
  // Store lama (hanya candoDone) -> migrasi ke candoLevels, field baru kosong.
  const legacy = T.normalizeStore({ candoDone: { "01": true, "02": true }, streak: 3 });
  assert.equal(legacy.candoLevels["01"], 3);
  assert.equal(legacy.candoDone["01"], true);
  assert.deepEqual(plain(legacy.candoVerified), {});
  assert.deepEqual(plain(legacy.candoTestLog), []);
  assert.deepEqual(plain(legacy.achievements), {});
  assert.equal(legacy.streak, 3);
  for (const key of T.EXPECTED_STORE_KEYS) assert.ok(key in legacy, `normalizeStore harus punya ${key}`);

  // Normalisasi data baru: boolean true pada verified/achievements jadi bentuk valid.
  const messy = T.normalizeStore({
    candoVerified: {
      "01": true,
      "02": { at: 1700000000000, score: " 2/2 " },
      "03": { at: "bukan-tanggal", score: "" },
      "04": "salah"
    },
    candoTestLog: [
      { at: 1700000001000, type: "test_pass", candoNo: "02", label: "Lulus", detail: " detail " },
      { type: "test_fail", candoNo: 3, label: "Gagal" },
      null,
      { at: 1, type: "", label: "tanpa tipe" }
    ],
    achievements: { "teruji-pertama": true, "teruji-5": 1700000002000, "rusak": "x" }
  });
  assert.deepEqual(plain(messy.candoVerified["01"]), { at: 0, score: "" });
  assert.deepEqual(plain(messy.candoVerified["02"]), { at: 1700000000000, score: "2/2" });
  assert.equal("03" in messy.candoVerified, false);
  assert.equal("04" in messy.candoVerified, false);
  assert.equal(messy.candoTestLog.length, 2);
  assert.equal(messy.candoTestLog[0].type, "test_pass");
  assert.equal(messy.candoTestLog[0].detail, "detail");
  assert.equal(messy.candoTestLog[1].candoNo, "3");
  assert.equal(messy.achievements["teruji-pertama"], 0);
  assert.equal(messy.achievements["teruji-5"], 1700000002000);
  assert.equal("rusak" in messy.achievements, false);
});

check("log aktivitas dibatasi 200 entri, terbaru di depan, dan entri invalid diabaikan", () => {
  const store = T.normalizeStore({});
  assert.equal(T.appendCandoLog(store, { type: "" }), null);
  assert.equal(T.appendCandoLog(store, null), null);
  for (let i = 1; i <= 205; i++) {
    T.appendCandoLog(store, { at: 1700000000000 + i, type: "test_fail", candoNo: "01", label: `gagal ${i}` });
  }
  assert.equal(store.candoTestLog.length, T.MAX_CANDO_LOG);
  assert.equal(store.candoTestLog[0].label, "gagal 205");
  assert.equal(store.candoTestLog[199].label, "gagal 6");
  const normalized = T.normalizeStore({ ...store, candoTestLog: store.candoTestLog.concat([{ type: "x" }]) });
  assert.equal(normalized.candoTestLog.length, T.MAX_CANDO_LOG);
});

check("status Klaim Diri dan Teruji terpisah di store maupun summarizeStats", () => {
  const store = T.normalizeStore({});
  T.setCandoLevel(store, "01", 3);
  assert.equal(T.getCandoVerified(store, "01"), null, "klaim 3 bintang tidak boleh men-set Teruji");
  assert.equal(T.getCandoLevel(store, "01"), 3);

  T.setCandoVerified(store, "02", { at: 1700000000000, score: "2/2" });
  assert.equal(T.getCandoLevel(store, "02"), 0, "Teruji tidak boleh mengubah klaim bintang");
  assert.deepEqual(plain(T.getCandoVerified(store, "02")), { at: 1700000000000, score: "2/2" });

  T.setCandoLevel(store, "03", 2);
  T.setCandoLevel(store, "04", 1);
  T.setCandoVerified(store, "05", "2/2");
  const stats = T.summarizeStats(store, META, {}, {});
  assert.equal(stats.cando.total, 79);
  assert.equal(stats.cando.lvl3, 1);
  assert.equal(stats.cando.verified, 2);
  assert.equal(stats.cando.pctDone, Math.round((1 / 79) * 100));
  assert.equal(stats.cando.pctVerified, Math.round((2 / 79) * 100));
  assert.equal(stats.cando.lvl2, 1);
  assert.equal(stats.cando.lvl1, 1);
  assert.equal(stats.cando.lvl0, 76);
});

check("reset Teruji per Can-do, per bab, dan global tidak menghapus klaim/log/prestasi", () => {
  const store = T.normalizeStore({});
  T.setCandoLevel(store, "01", 3);
  T.setCandoLevel(store, "05", 3);
  T.setCandoVerified(store, "01", { at: 1, score: "2/2" });
  T.setCandoVerified(store, "05", { at: 2, score: "2/2" });
  T.setCandoVerified(store, "08", { at: 3, score: "2/2" });
  store.achievements["teruji-pertama"] = 100;
  T.appendCandoLog(store, { at: 10, type: "test_pass", candoNo: "01", label: "lulus" });

  // per Can-do
  assert.equal(T.resetCandoVerified(store, "01"), true);
  assert.equal(T.resetCandoVerified(store, "01"), false, "reset kedua harus false");
  assert.equal(T.getCandoVerified(store, "01"), null);
  assert.equal(T.getCandoLevel(store, "01"), 3, "klaim bintang tetap");
  assert.equal(store.achievements["teruji-pertama"], 100, "prestasi tetap");
  assert.equal(store.candoTestLog.length, 1, "log tetap");

  // per bab: Bab 2 memuat Can-do 05-07; 05 terverifikasi, 08 (Bab 3) tidak boleh ikut terhapus.
  const removed = T.resetLessonVerified(store, 2, META);
  assert.equal(removed, 1);
  assert.equal(T.getCandoVerified(store, "05"), null);
  assert.equal(T.getCandoLevel(store, "05"), 3);
  assert.ok(T.getCandoVerified(store, "08"), "Can-do bab lain tetap teruji");
  assert.equal(T.resetLessonVerified(store, 2, META), 0);

  // global
  assert.equal(T.resetAllVerified(store), 1);
  assert.deepEqual(plain(store.candoVerified), {});
  assert.equal(T.getCandoLevel(store, "05"), 3);
  assert.equal(store.achievements["teruji-pertama"], 100);
  assert.equal(store.candoTestLog.length, 1);
});

check("pencapaian: klaim, ambang Teruji, gelombang, comeback, uji ulang, tanpa duplikasi", () => {
  const store = T.normalizeStore({});
  assert.deepEqual(plain(T.evaluateCandoAchievements(store, META)), [], "store kosong belum unlock apa pun");

  // Klaim pertama
  T.setCandoLevel(store, "01", 3);
  let unlocked = plain(T.evaluateCandoAchievements(store, META)).map((a) => a.id);
  assert.deepEqual(unlocked, ["klaim-pertama"]);
  assert.ok(store.achievements["klaim-pertama"] > 0);
  assert.ok(store.candoTestLog.some((e) => e.type === "achievement" && e.label.includes("Klaim Pertama")));
  const logAfterFirst = store.candoTestLog.length;
  const atFirst = store.achievements["klaim-pertama"];
  assert.deepEqual(plain(T.evaluateCandoAchievements(store, META)), [], "evaluasi ulang tidak unlock ganda");
  assert.equal(store.candoTestLog.length, logAfterFirst, "evaluasi ulang tidak menambah log");
  assert.equal(store.achievements["klaim-pertama"], atFirst);

  // Gagal lalu lulus di Can-do yang sama -> comeback
  T.appendCandoLog(store, { type: "test_fail", candoNo: "10", label: "gagal" });
  T.appendCandoLog(store, { type: "test_pass", candoNo: "10", label: "lulus" });
  T.setCandoVerified(store, "10", { at: 500, score: "2/2" });
  unlocked = plain(T.evaluateCandoAchievements(store, META)).map((a) => a.id);
  assert.ok(unlocked.includes("teruji-pertama"));
  assert.ok(unlocked.includes("comeback"));
  assert.ok(!unlocked.includes("uji-ulang"));

  // Lulus kedua kali untuk Can-do yang sama -> uji-ulang (tanpa comeback kedua)
  T.appendCandoLog(store, { type: "test_pass", candoNo: "10", label: "lulus lagi" });
  unlocked = plain(T.evaluateCandoAchievements(store, META)).map((a) => a.id);
  assert.deepEqual(unlocked, ["uji-ulang"]);

  // Gelombang 1 (01-25) + ambang 5/10/25
  for (const no of ALL_NOS.slice(0, 25)) T.setCandoVerified(store, no, { at: 1000, score: "2/2" });
  T.setCandoLevel(store, "02", 3);
  unlocked = plain(T.evaluateCandoAchievements(store, META)).map((a) => a.id);
  assert.deepEqual(plain(unlocked).sort(), ["gelombang-1", "teruji-10", "teruji-25", "teruji-5"]);

  // Gelombang 2 (26-51)
  for (const no of ALL_NOS.slice(25, 51)) T.setCandoVerified(store, no, { at: 1000, score: "2/2" });
  unlocked = plain(T.evaluateCandoAchievements(store, META)).map((a) => a.id);
  assert.deepEqual(plain(unlocked).sort(), ["gelombang-2", "teruji-50"]);

  // Gelombang 3 (52-79) + semua 79 + semua klaim
  for (const no of ALL_NOS.slice(51)) T.setCandoVerified(store, no, { at: 1000, score: "2/2" });
  for (let i = 2; i < ALL_NOS.length; i++) T.setCandoLevel(store, ALL_NOS[i], 3);
  unlocked = plain(T.evaluateCandoAchievements(store, META)).map((a) => a.id);
  assert.deepEqual(plain(unlocked).sort(), ["gelombang-3", "klaim-10", "klaim-semua", "teruji-79"]);
  assert.equal(Object.keys(store.achievements).length, 14, "seluruh 14 prestasi Can-do terbuka");

  // Reset Teruji tidak menghapus pencapaian
  T.resetAllVerified(store);
  assert.equal(Object.keys(store.achievements).length, 14);
});

check("pencapaian Kuis Bab & Kuis Gabungan terbuka sesuai skor/jumlah tanpa duplikasi", () => {
  const store = T.normalizeStore({});
  assert.equal(T.CANDO_ACHIEVEMENTS.length, 25, "14 Can-do + 4 Kuis Bab + 3 Kuis Gabungan + 4 Latihan Ketik");

  // 1 Kuis Bab skor 75%
  store.quizScores["1"] = { correct: 3, total: 4, bestPct: 75 };
  let unlocked = plain(T.evaluateCandoAchievements(store, META)).map((a) => a.id);
  assert.deepEqual(unlocked, ["kuis-pertama"]);
  assert.deepEqual(plain(T.evaluateCandoAchievements(store, META)), [], "evaluasi ulang tidak duplikat");

  // 9 Kuis Bab (salah satu 100%)
  for (let b = 2; b <= 9; b++) store.quizScores[String(b)] = { correct: 4, total: 4, bestPct: b === 9 ? 100 : 80 };
  unlocked = plain(T.evaluateCandoAchievements(store, META)).map((a) => a.id).sort();
  assert.deepEqual(unlocked, ["kuis-9-bab", "kuis-sempurna"]);

  // Semua 18 Kuis Bab
  for (let b = 10; b <= 18; b++) store.quizScores[String(b)] = { correct: 3, total: 4, bestPct: 75 };
  unlocked = plain(T.evaluateCandoAchievements(store, META)).map((a) => a.id);
  assert.deepEqual(unlocked, ["kuis-semua-bab"]);

  // Kuis Gabungan: selesai 1x skor 60% -> gabungan-pertama saja
  store.quizScores["all-10"] = { correct: 6, total: 10, bestPct: 60 };
  unlocked = plain(T.evaluateCandoAchievements(store, META)).map((a) => a.id);
  assert.deepEqual(unlocked, ["gabungan-pertama"]);

  // Kuis Gabungan: skor 80% -> gabungan-lulus
  store.quizScores["wave-1"] = { correct: 8, total: 10, bestPct: 80 };
  unlocked = plain(T.evaluateCandoAchievements(store, META)).map((a) => a.id);
  assert.deepEqual(unlocked, ["gabungan-lulus"]);

  // Kuis Gabungan: skor 100% -> gabungan-sempurna
  store.quizScores["wave-2"] = { correct: 10, total: 10, bestPct: 100 };
  unlocked = plain(T.evaluateCandoAchievements(store, META)).map((a) => a.id);
  assert.deepEqual(unlocked, ["gabungan-sempurna"]);
});

check("pencapaian Latihan Ketik Kana (#/drill) terbuka sesuai skor & gelombang tanpa duplikasi", () => {
  const store = T.normalizeStore({});

  // Sesi pertama wave-1 skor 70% -> drill-pertama saja
  store.drillBest["wave-1-10"] = { correct: 7, total: 10, bestPct: 70 };
  let unlocked = plain(T.evaluateCandoAchievements(store, META)).map((a) => a.id);
  assert.deepEqual(unlocked, ["drill-pertama"]);
  assert.deepEqual(plain(T.evaluateCandoAchievements(store, META)), [], "evaluasi ulang tidak duplikat");

  // Wave-2 skor 80% -> drill-lulus
  store.drillBest["wave-2-10"] = { correct: 8, total: 10, bestPct: 80 };
  unlocked = plain(T.evaluateCandoAchievements(store, META)).map((a) => a.id);
  assert.deepEqual(unlocked, ["drill-lulus"]);

  // Wave-3 skor 100% -> drill-sempurna + drill-semua-wave
  store.drillBest["wave-3-10"] = { correct: 10, total: 10, bestPct: 100 };
  unlocked = plain(T.evaluateCandoAchievements(store, META)).map((a) => a.id).sort();
  assert.deepEqual(unlocked, ["drill-sempurna", "drill-semua-wave"]);
});

check("backup JSON menyimpan/memulihkan verified, log, dan achievements (termasuk backup lama)", () => {
  const store = T.normalizeStore({ streak: 4 });
  T.setCandoLevel(store, "01", 3);
  T.setCandoVerified(store, "01", { at: 1700000000000, score: "2/2" });
  T.appendCandoLog(store, { at: 1700000000000, type: "test_pass", candoNo: "01", label: "Lulus" });
  store.achievements["teruji-pertama"] = 1700000000001;
  const json = T.buildBackupJson(store);
  const parsed = T.parseBackupJson(json);
  assert.equal(parsed.ok, true);
  const restored = T.normalizeStore(parsed.data);
  assert.equal(T.getCandoLevel(restored, "01"), 3);
  assert.deepEqual(plain(T.getCandoVerified(restored, "01")), { at: 1700000000000, score: "2/2" });
  assert.equal(restored.candoTestLog.length, 1);
  assert.equal(restored.candoTestLog[0].label, "Lulus");
  assert.equal(restored.achievements["teruji-pertama"], 1700000000001);

  // Backup lama tanpa field baru tetap bisa dipulihkan.
  const oldParsed = T.parseBackupJson(JSON.stringify({ app: "Irodori A1", version: 1, data: { candoDone: { "03": true }, streak: 2 } }));
  assert.equal(oldParsed.ok, true);
  const oldRestored = T.normalizeStore(oldParsed.data);
  assert.equal(oldRestored.candoLevels["03"], 3);
  assert.deepEqual(plain(oldRestored.candoVerified), {});
  assert.deepEqual(plain(oldRestored.candoTestLog), []);
  assert.deepEqual(plain(oldRestored.achievements), {});
  assert.equal(T.parseBackupJson("{rusak").ok, false);
});

check("bank uji 79 Can-do cocok dengan engine: opsi acak & blok kana bisa menyusun jawaban", () => {
  assert.equal(Object.keys(BANK).length, 79);
  for (const no of ALL_NOS) {
    const entry = BANK[no];
    assert.ok(entry, `Can-do ${no} wajib punya bank uji`);
    assert.ok(Array.isArray(entry.items) && entry.items.length >= 2, `Can-do ${no} minimal 2 item`);
  }
  const stripPunct = (s) => String(s).replace(/[\s。、．，！？!?「」『』（）()・…〜～—\-‘’“”,.:;/\\~]+/g, "");
  let typeAnswer = 0;
  let choice = 0;
  for (const c of Object.values(BANK)) {
    for (const item of c.items) {
      if (item.type === "type-answer") {
        typeAnswer += 1;
        const built = T.buildPhraseKanaBlocks(item.answer);
        assert.ok(Array.isArray(built.blocks) && built.blocks.length > 0, `${item.id} harus punya blok kana`);
        assert.equal(stripPunct(built.chunks.join("")), stripPunct(item.answer), `${item.id} blok harus bisa menyusun jawaban`);
        assert.ok(item.accepted.includes(item.answer), `${item.id} answer harus ada di accepted`);
      } else {
        choice += 1;
        const prepared = T.prepareQuizQuestion(clone(item));
        assert.equal(prepared.options.length, 4, `${item.id} tetap 4 opsi`);
        assert.ok(prepared.options[prepared.answer] === item.options[item.answer], `${item.id} indeks jawaban benar ikut teracak`);
        assert.equal(prepared.optionRomajis[prepared.answer], item.optionRomajis[item.answer], `${item.id} romaji ikut teracak`);
      }
    }
  }
  assert.equal(typeAnswer, 59, "output/type-answer sesuai bank 59 item");
  assert.equal(choice, 99, "pilihan ganda (dengar + baca) sesuai bank 99 item");
});

check("engine & PWA terhubung: script bank dimuat sebelum irodori.js dan masuk precache sw.js", () => {
  const html = fs.readFileSync(new URL("../web/irodori/index.html", import.meta.url), "utf8");
  const sw = fs.readFileSync(new URL("../web/sw.js", import.meta.url), "utf8");
  const engine = fs.readFileSync(new URL("../web/irodori/irodori.js", import.meta.url), "utf8");
  const scripts = [
    "irodori-cando-tests-01-06.js",
    "irodori-cando-tests-07-12.js",
    "irodori-cando-tests-13-18.js"
  ];
  const enginePos = html.indexOf("irodori.js");
  let lastBankPos = -1;
  for (const s of scripts) {
    const pos = html.indexOf(s);
    assert.ok(pos > -1, `index.html harus memuat ${s}`);
    assert.ok(pos < enginePos, `${s} harus dimuat sebelum irodori.js`);
    lastBankPos = Math.max(lastBankPos, pos);
    assert.ok(sw.includes(s), `sw.js precache harus memuat ${s}`);
  }
  assert.ok(lastBankPos < enginePos);

  for (const token of [
    "MNN_IRODORI_A1_CANDO_TESTS",
    "candoVerified",
    "candoTestLog",
    "appendCandoLog",
    "evaluateCandoAchievements",
    "finalizeCandoTestPass",
    "resetLessonVerified",
    "resetAllVerified",
    "data-reset-cando-verified",
    "btnResetLessonVerified",
    "btnResetVerifiedConfirm"
  ]) {
    assert.ok(engine.includes(token), `irodori.js harus memuat ${token}`);
  }
  assert.ok(engine.includes("test_fail"), "uji gagal harus dicatat ke log");
  assert.ok(engine.includes("test_pass"), "uji lulus harus dicatat ke log");
  // Transkrip audio & arti bacaan tidak boleh tampil sebelum feedback (hanya setelah `fb`).
  assert.ok(engine.includes("${fb && item.audio ?"), "teks audio hanya direveal setelah feedback");
  assert.ok(engine.includes("${fb && ln && ln.id ?"), "arti Indonesia reading-choice hanya direveal setelah feedback");
  assert.ok(engine.includes("${fb && store.showRomaji && ln && ln.romaji ?"), "romaji reading-choice hanya direveal setelah feedback");
  assert.ok(engine.includes("data-fc-vocab-kind"), "filter jenis vocab harus ada di Studio Flashcards");
  assert.ok(engine.includes('kind: "quiz-hub"'), "riwayat quiz-hub harus memakai kind quiz-hub");
});

console.log(`\n${passed} pemeriksaan lulus.`);
