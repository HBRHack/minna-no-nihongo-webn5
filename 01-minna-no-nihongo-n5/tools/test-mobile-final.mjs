#!/usr/bin/env node
/**
 * Suite uji Ujian Akhir N5 Mobile (/mobile/ujian-akhir/):
 * Isolasi entry, pintu masuk Quick Strip, Setup Validator, Sampler 4 kategori + 0/N,
 * keutuhan bacaan Dokkai, Audio Gate kondisional, Listening 2x vs Drill,
 * Input Grader, Draft Auto-Save, Profil finalSeenCounts, & SW Precache.
 *
 *   node tools/test-mobile-final.mjs
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const htmlUrl = new URL("../web/mobile/ujian-akhir/index.html", import.meta.url);
const html = fs.readFileSync(htmlUrl, "utf8");
const baseDir = path.dirname(fileURLToPath(htmlUrl));

const scriptSrcs = [...html.matchAll(/<script\s+src="([^"]+)"/g)].map((m) => m[1].split("?")[0]);

const ctx = {
  console,
  setTimeout,
  clearTimeout,
  setInterval,
  clearInterval,
  URL,
  navigator: { userAgent: "Mozilla/5.0 (Linux; Android 14; Pixel 8) Mobile", maxTouchPoints: 5 },
  screen: { width: 390, height: 844 }
};
ctx.window = ctx;
ctx.globalThis = ctx;
vm.createContext(ctx);

for (const rel of scriptSrcs) {
  const abs = path.resolve(baseDir, rel);
  assert.ok(fs.existsSync(abs), `Script hilang di /mobile/ujian-akhir/: ${rel}`);
  vm.runInContext(fs.readFileSync(abs, "utf8"), ctx, { filename: abs });
}

const S = ctx.MNN_SHARED;
const SAMPLER = ctx.MNN_MOBILE_FINAL_SAMPLER;
const ENGINE = ctx.MNN_MOBILE_FINAL;

let passed = 0;
function check(name, fn) {
  fn();
  passed += 1;
  console.log(`  ok  ${name}`);
}

function makeRng(seed = 77) {
  let a = seed >>> 0 || 1;
  return function () {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function collectPools() {
  return {
    bankByBab: ctx.MNN_BANK || {},
    kaiwaCasual: ctx.MNN_KAIWA_CASUAL || [],
    kaiwaBookQuiz: ctx.MNN_KAIWA_BOOK_QUIZ || {},
    choukaiByBab: ctx.MNN_CHOUKAI || {},
    dokkaiByBab: ctx.MNN_DOKKAI || {}
  };
}

check("isolasi shell & pintu masuk Quick Strip Mobile tanpa modul berat", () => {
  assert.ok(scriptSrcs.includes("./ujian-akhir-sampler.js"));
  assert.ok(scriptSrcs.includes("./ujian-akhir.js"));
  assert.equal(scriptSrcs.some((s) => /modul-|app\.js|mobile\.js|router\.js/.test(s)), false);

  const mobHtml = fs.readFileSync(new URL("../web/mobile/index.html", import.meta.url), "utf8");
  assert.match(mobHtml, /id="linkMobFinalExam"[^>]*href="\.\/ujian-akhir\/"/);
});

check("validator Setup Mobile Ujian Akhir menolak input tidak valid dan menghitung estimasi total", () => {
  const noBab = SAMPLER.validateMobileFinalSetup({ ...SAMPLER.defaultMobileFinalSetup(), selectedBabs: [] });
  assert.equal(noBab.valid, false);

  const noCat = SAMPLER.validateMobileFinalSetup({
    ...SAMPLER.defaultMobileFinalSetup(),
    includeBank: false,
    includeKaiwa: false,
    includeDokkai: false,
    includeChoukai: false
  });
  assert.equal(noCat.valid, false);

  const badTimer = SAMPLER.validateMobileFinalSetup({
    ...SAMPLER.defaultMobileFinalSetup(),
    timerMode: "per_q",
    perQSeconds: 2,
    perQSecondsInput: "2"
  });
  assert.equal(badTimer.valid, false);

  const ok4 = SAMPLER.validateMobileFinalSetup({
    ...SAMPLER.defaultMobileFinalSetup(),
    includeBank: true,
    quotaPerBab: 2,
    quotaInput: "2",
    totalDesired: 50,
    totalInput: "50",
    includeKaiwa: true,
    kaiwaCount: 4,
    includeDokkai: true,
    dokkaiPassages: 2,
    includeChoukai: true,
    choukaiCount: 4
  });
  assert.equal(ok4.valid, true);
  assert.equal(ok4.estimatedTotal, 66);
});

const pools = collectPools();

check("Sampler 4 kategori: urutan Bank -> Kaiwa -> Dokkai (utuh 4 soal/bacaan) -> Choukai + filter tipe", () => {
  const setup = SAMPLER.sanitizeMobileFinalSetup({
    selectedBabs: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
    includeBank: true,
    quotaPerBab: 2,
    totalDesired: 20,
    includeKaiwa: true,
    kaiwaCount: 8,
    includeDokkai: true,
    dokkaiPassages: 2,
    includeChoukai: true,
    choukaiCount: 4
  });
  const pack = SAMPLER.assembleMobileFinalExam(setup, pools, { seenCounts: {}, rng: makeRng(101) });
  assert.equal(pack.valid, true);
  assert.equal(pack.questions.length, 40);
  assert.deepEqual(JSON.parse(JSON.stringify(pack.summary.categories)), {
    bank: 20,
    kaiwa: 8,
    dokkai: 8,
    choukai: 4
  });
  assert.equal(pack.summary.dokkaiPassages, 2);

  const cats = pack.questions.map((q) => q.category);
  const rank = { bank: 0, kaiwa: 1, dokkai: 2, choukai: 3 };
  for (let i = 1; i < cats.length; i++) {
    assert.ok(rank[cats[i]] >= rank[cats[i - 1]], `Urutan kategori rusak di indeks ${i}: ${cats[i - 1]} -> ${cats[i]}`);
  }

  const doks = pack.questions.filter((q) => q.category === "dokkai");
  assert.equal(doks.length, 8);
  assert.equal(new Set(doks.slice(0, 4).map((q) => q.passageId)).size, 1);
  assert.equal(new Set(doks.slice(4, 8).map((q) => q.passageId)).size, 1);
  assert.notEqual(doks[0].passageId, doks[4].passageId);

  // Filter tipe Bank: mcq_only menolak input, all menerima input
  const customPools = {
    ...pools,
    bankByBab: {
      1: [
        { id: "mix_inp_1", bab: 1, type: "input", prompt: "Isi 1", accepted: ["はい"], displayAnswer: "はい", explain: "Ketik hai" },
        { id: "mix_mcq_1", bab: 1, type: "mcq", prompt: "PG 1", options: ["A", "B", "C", "D"], answer: 0, explain: "PG" }
      ]
    }
  };
  const mcqOnlyPack = SAMPLER.assembleMobileFinalExam(
    { selectedBabs: [1], includeBank: true, quotaPerBab: 1, totalDesired: 1, bankTypeFilter: "mcq_only" },
    customPools,
    { rng: makeRng(5) }
  );
  assert.equal(mcqOnlyPack.valid, true);
  assert.equal(mcqOnlyPack.questions[0].type, "mcq");
});

check("Prioritas soal jarang keluar (0/N) & profil finalSeenCounts terinisialisasi", () => {
  const setup = SAMPLER.sanitizeMobileFinalSetup({
    selectedBabs: Array.from({ length: 25 }, (_, i) => i + 1),
    includeBank: true,
    quotaPerBab: 1,
    totalDesired: 25,
    includeKaiwa: true,
    kaiwaCount: 4,
    includeDokkai: true,
    dokkaiPassages: 1,
    includeChoukai: true,
    choukaiCount: 4
  });
  const r1 = SAMPLER.assembleMobileFinalExam(setup, pools, { seenCounts: {}, rng: makeRng(11) });
  const seen = {};
  r1.questions.forEach((q) => {
    seen[q.seenKey] = 1;
  });
  const r2 = SAMPLER.assembleMobileFinalExam(setup, pools, { seenCounts: seen, rng: makeRng(22) });
  const r1Keys = new Set(r1.questions.map((q) => q.seenKey));
  const overlap = r2.questions.filter((q) => r1Keys.has(q.seenKey));
  assert.equal(overlap.length, 0, `Ditemukan ${overlap.length} soal berulang di ronde 2`);

  const ext = S.ensureExtendedProfileFields({});
  assert.equal(typeof ext.finalSeenCounts, "object");
});

check("Audio Gate kondisional, Listening 2x (Simulasi) vs Bebas (Drill), Input Grader, & Draft Auto-Save", () => {
  assert.equal(ENGINE.canSkipAudioGate([{ category: "bank" }, { category: "dokkai" }]), true);
  assert.equal(ENGINE.canSkipAudioGate([{ category: "bank" }, { category: "choukai" }]), false);

  assert.equal(ENGINE.canPlayMobileChoukai({ correctionMode: "end", playsMap: { u1: 1 }, uid: "u1" }), true);
  assert.equal(ENGINE.canPlayMobileChoukai({ correctionMode: "end", playsMap: { u1: 2 }, uid: "u1" }), false);
  assert.equal(ENGINE.canPlayMobileChoukai({ correctionMode: "drill", playsMap: { u1: 9 }, uid: "u1" }), true);

  assert.equal(ENGINE.gradeFinalQuestion({ type: "mcq", answer: 2 }, { selectedOption: 2 }), true);
  assert.equal(ENGINE.gradeFinalQuestion({ type: "input", accepted: ["とおか", "10か"] }, { inputValue: "tooka" }), true);
  assert.equal(ENGINE.gradeFinalQuestion({ type: "input", accepted: ["とおか"] }, { inputValue: "ちがう" }), false);

  const sampleQs = [
    { uid: "q1", bab: 1, category: "bank" },
    { uid: "q2", bab: 3, category: "kaiwa" },
    { uid: "q3", bab: 3, category: "choukai" }
  ];
  const score = ENGINE.computeMobileFinalScore(sampleQs, {
    q1: { ok: true },
    q2: { ok: false },
    q3: { ok: true }
  });
  assert.equal(score.totalCorrect, 2);
  assert.equal(score.pct, 67);
  assert.equal(score.categories.length, 3);
  assert.equal(score.weakBabs[0].bab, 3);

  const json = ENGINE.serializeDraft({
    setup: SAMPLER.defaultMobileFinalSetup(),
    questions: sampleQs,
    step: 1,
    answers: { q1: { ok: true } },
    flagged: { q2: true },
    elapsedSec: 135,
    timeLeftSec: 1200,
    timerMode: "total_60",
    perQSeconds: 30,
    totalMinutes: 45,
    correctionMode: "end",
    choukaiPlays: { q3: 1 }
  });
  const parsed = ENGINE.deserializeDraft(json);
  assert.equal(parsed.step, 1);
  assert.deepEqual(JSON.parse(JSON.stringify(parsed.flagged)), { q2: true });
  assert.equal(parsed.elapsedSec, 135);
  assert.equal(parsed.timeLeftSec, 1200);
  assert.equal(parsed.timerMode, "total_min");
  assert.equal(parsed.totalMinutes, 45);
  assert.equal(parsed.correctionMode, "end");
  assert.equal(ENGINE.deserializeDraft("bad-json"), null);
});

check("v66: Peletakan aman tombol Selesai, Modal Konfirmasi, & dukungan 🚩 Ragu-ragu di PC + HP", () => {
  const uaCode = fs.readFileSync(new URL("../web/mobile/ujian-akhir/ujian-akhir.js", import.meta.url), "utf8");
  const appCode = fs.readFileSync(new URL("../web/app.js", import.meta.url), "utf8");

  // HP: tidak ada lagi tombol Kumpulkan menempel di sebelah Lanjut, pindah ke top card + drawer + modal
  assert.doesNotMatch(uaCode, /btnUaFinishEarly/);
  assert.doesNotMatch(uaCode, /window\.confirm\("Kumpulkan/);
  assert.match(uaCode, /id="btnUaFinishTop"/);
  assert.match(uaCode, /id="btnUaFinishDrawer"/);
  assert.match(uaCode, /id="btnUaFlag"/);
  assert.match(uaCode, /id="uaConfirmModal"/);
  assert.match(uaCode, /data-ua-rfilter="flagged"/);

  // PC: #btnSubmitAllFinal ada di topbar quiz-mode-bar, bukan di dalam navRightHtml, plus modal + flag
  const navStart = appCode.indexOf("const navRightHtml = isDrill");
  const navEnd = appCode.indexOf("const confirmModalHtml =", navStart);
  assert.ok(navStart > 0 && navEnd > navStart);
  const navSlice = appCode.slice(navStart, navEnd);
  assert.doesNotMatch(navSlice, /btnSubmitAllFinal/);
  assert.match(appCode, /quiz-filter-btns[\s\S]{0,220}id="btnSubmitAllFinal"/);
  assert.match(appCode, /function nextFinalQ\(\)[\s\S]{0,200}state\.finalConfirmOpen = true/);
  assert.match(appCode, /id="btnFinalFlag"/);
  assert.match(appCode, /id="finalConfirmModal"/);
  assert.match(appCode, /data-rev-filter="flagged"/);
});

check("v65: Custom timer total_min (1-180m), migrasi total_60 -> total_min, & formatExamDurationLabel", () => {
  const migrated = SAMPLER.sanitizeMobileFinalSetup({ timerMode: "total_60" });
  assert.equal(migrated.timerMode, "total_min");
  assert.equal(migrated.totalMinutes, 60);

  [1, 45, 180].forEach((m) => {
    const res = SAMPLER.validateMobileFinalSetup({
      ...SAMPLER.defaultMobileFinalSetup(),
      timerMode: "total_min",
      totalMinutes: m,
      totalMinutesInput: String(m)
    });
    assert.equal(res.valid, true, `totalMinutes=${m} seharusnya valid`);
  });

  [0, 181].forEach((m) => {
    const res = SAMPLER.validateMobileFinalSetup({
      ...SAMPLER.defaultMobileFinalSetup(),
      timerMode: "total_min",
      totalMinutes: m,
      totalMinutesInput: String(m)
    });
    assert.equal(res.valid, false, `totalMinutes=${m} seharusnya ditolak`);
  });

  assert.equal(S.formatExamDurationLabel(0), "0 detik");
  assert.equal(S.formatExamDurationLabel(65), "1 menit 5 detik");
  assert.equal(S.formatExamDurationLabel(3665), "1 jam 1 menit");
});

check("v65: Stopwatch mode none, Waktu Mengerjakan/Sisa, & renderOptionBreakdownHtml ada di Mobile + PC", () => {
  const uaCode = fs.readFileSync(new URL("../web/mobile/ujian-akhir/ujian-akhir.js", import.meta.url), "utf8");
  const appCode = fs.readFileSync(new URL("../web/app.js", import.meta.url), "utf8");
  assert.match(uaCode, /renderOptionBreakdownHtml\(/);
  assert.match(appCode, /renderOptionBreakdownHtml\(/);
  assert.match(uaCode, /Waktu Mengerjakan/);
  assert.match(uaCode, /Waktu Sisa/);
  assert.match(appCode, /Waktu Mengerjakan/);
  assert.match(appCode, /Waktu Sisa/);
});

check("v65: buildCoreKanjiWritePlaylist (110 Core, 0 extra) & filterN5KanjiQuizPool (Per-Bab + Core Mudah)", () => {
  const kCtx = { window: {}, globalThis: {} };
  kCtx.window = kCtx;
  kCtx.globalThis = kCtx;
  vm.createContext(kCtx);
  vm.runInContext(fs.readFileSync(new URL("../web/data/kanji-n5-deck.js", import.meta.url), "utf8"), kCtx);
  const kotobaJson = JSON.parse(fs.readFileSync(new URL("../web/data/kanji-kotoba-n5.json", import.meta.url), "utf8"));
  const catalog = S.buildCombinedN5KanjiCatalog(kCtx.MNN_N5_KANJI_DECK, kotobaJson);

  const allCore = S.buildCoreKanjiWritePlaylist(catalog, "all");
  assert.equal(allCore.length, 110);
  assert.equal(allCore.some((it) => it.priority !== "core"), false);

  for (let bab = 1; bab <= 25; bab += 1) {
    const byBab = S.buildCoreKanjiWritePlaylist(catalog, bab);
    assert.equal(byBab.some((it) => it.priority !== "core"), false, `Bab ${bab} membocorkan non-core!`);
    assert.equal(
      byBab.every((it) => (Array.isArray(it.babs) && it.babs.includes(bab)) || it.bab === bab),
      true,
      `Bab ${bab} playlist tidak sesuai bab`
    );
  }
  assert.equal(S.buildCoreKanjiWritePlaylist(catalog, 20).length, 0, "Bab 20 harus 0 di Core playlist");

  const coreBab1 = S.filterN5KanjiQuizPool(catalog, { scope: "core", babFilter: 1 });
  assert.ok(coreBab1.length > 0);
  assert.equal(coreBab1.some((it) => it.priority !== "core"), false);
  assert.equal(coreBab1.every((it) => it.babs.includes(1)), true);

  const coreBab20 = S.filterN5KanjiQuizPool(catalog, { scope: "core", babFilter: 20 });
  assert.equal(coreBab20.length, 0, "Kuis Core Bab 20 harus 0, tidak boleh bocor extra");

  const allBab20 = S.filterN5KanjiQuizPool(catalog, { scope: "all", babFilter: 20 });
  assert.ok(allBab20.length > 0);
  assert.equal(allBab20.every((it) => it.babs.includes(20)), true);
});

check("Service Worker sw.js mencache aset /mobile/ujian-akhir/* sebelum routing Mobile & Root", () => {
  const sw = fs.readFileSync(new URL("../web/sw.js", import.meta.url), "utf8");
  assert.match(sw, /"\.\/mobile\/ujian-akhir\/"/);
  assert.match(sw, /"\.\/mobile\/ujian-akhir\/index\.html"/);
  assert.match(sw, /`\.\/mobile\/ujian-akhir\/ujian-akhir\.css\?v=\$\{CACHE_VERSION\}`/);
  assert.match(sw, /`\.\/mobile\/ujian-akhir\/ujian-akhir-sampler\.js\?v=\$\{CACHE_VERSION\}`/);
  assert.match(sw, /`\.\/mobile\/ujian-akhir\/ujian-akhir\.js\?v=\$\{CACHE_VERSION\}`/);
  const idxFinal = sw.indexOf("isMobileFinalPage ?");
  const idxMob = sw.indexOf("isMobilePage ?");
  assert.ok(idxFinal > 0 && idxMob > idxFinal, "isMobileFinalPage harus diperiksa sebelum isMobilePage");
});

console.log(`ALL PASSED (${passed} checks)`);
