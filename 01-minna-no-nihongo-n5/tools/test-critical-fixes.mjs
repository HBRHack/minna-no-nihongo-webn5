/**
 * Test regresi untuk perbaikan CRITICAL & REQUIRED v75 (Minna N5 + Irodori A1):
 * - Stored XSS & data-loss backup JSON (N5 & Irodori)
 * - Auto-Kana Live char-by-char typing pada 59 Uji Can-do & 149 Drill frasa
 * - Kana murni (item.audio) untuk frasa berangka/Latin & tanggal c11-b
 * - Registrasi SW Irodori, penghapusan raw card.html sink, & reset #/flashcards
 * - Guard h.kind di Statistik Desktop & validasi profil korup di Mobile
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import { readDesktopSrc } from "./lib/read-desktop-src.mjs";

const rootDir = fileURLToPath(new URL("..", import.meta.url));
const webDir = path.join(rootDir, "web");
let passed = 0;

function check(name, fn) {
  fn();
  passed += 1;
  console.log(`  ok  ${name}`);
}

function loadShared() {
  const ctx = { window: {}, globalThis: {} };
  ctx.window = ctx;
  ctx.globalThis = ctx;
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(webDir, "shared-core.js"), "utf8"), ctx);
  return ctx.MNN_SHARED;
}

function loadIrodoriTools() {
  const ctx = { window: {}, globalThis: {} };
  ctx.window = ctx;
  ctx.globalThis = ctx;
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(webDir, "irodori/irodori-tools.js"), "utf8"), ctx);
  return ctx.MNN_IRODORI_TOOLS;
}

const S = loadShared();
const T = loadIrodoriTools();

check("N5 validateAndSanitizeN5Import menolak Irodori, {}, [], chapters:null", () => {
  assert.throws(() => S.validateAndSanitizeN5Import({ app: "Irodori A1", storageKey: "mnn_irodori_a1_v1", data: {} }));
  assert.throws(() => S.validateAndSanitizeN5Import({}));
  assert.throws(() => S.validateAndSanitizeN5Import([]));
  assert.throws(() => S.validateAndSanitizeN5Import({ chapters: null }));
});

check("N5 validateAndSanitizeN5Import menetralkan XSS skor/history & mempertahankan field lengkap", () => {
  const clean = S.validateAndSanitizeN5Import({
    profile: {
      chapters: { 1: { bestPct: "<img src=x>", correct: "99", total: 100, attempts: 2 } },
      kana: {},
      refs: {},
      kotoba: { chapterScores: { 1: { bestPct: "<script>1</script>", correct: 5, total: 10 } }, masteredIds: ["k1", 123] },
      finalExam: { bestPct: 88, correct: 44, total: 50, attempts: 1 },
      wrongBank: { "bab-1": ["q1"] },
      dokkai: { 1: { bestPct: 90, total: 4, bestCorrect: 3 } },
      choukai: { 1: { bestPct: 75, total: 4, bestCorrect: 3 } },
      jftHistory: [{ packId: "to1", score: 210, passed: true }],
      jftSeenCounts: { b1: 2 },
      finalSeenCounts: { b2: 1 },
      history: [{ label: "Tes", correct: "<svg>", total: 10, pct: "<script>" }]
    }
  });
  assert.equal(clean.chapters["1"].bestPct, 0);
  assert.equal(clean.chapters["1"].correct, 99);
  assert.equal(clean.kotoba.chapterScores["1"].bestPct, 0);
  assert.deepEqual([...clean.kotoba.masteredIds], ["k1"]);
  assert.equal(clean.finalExam.bestPct, 88);
  assert.deepEqual([...clean.wrongBank["bab-1"]], ["q1"]);
  assert.equal(clean.dokkai["1"].bestPct, 90);
  assert.equal(clean.choukai["1"].bestPct, 75);
  assert.equal(clean.jftHistory.length, 1);
  assert.equal(clean.jftSeenCounts.b1, 2);
  assert.equal(clean.finalSeenCounts.b2, 1);
  assert.equal(clean.history[0].kind, "modul");
  assert.equal(clean.history[0].correct, 0);
  assert.equal(clean.history[0].pct, 0);
});

check("Irodori parseBackupJson menetralkan XSS pada quizScores/drillBest & menolak backup N5", () => {
  const xssJson = JSON.stringify({
    app: "Irodori A1",
    storageKey: "mnn_irodori_a1_v1",
    data: {
      quizScores: { "1": { correct: "<img src=x>", total: 5, bestPct: "<script>alert(1)</script>" } },
      drillBest: { "all-10": { correct: 8, total: 10, bestPct: "<b>100</b>" } }
    }
  });
  const res = T.parseBackupJson(xssJson);
  assert.equal(res.ok, true);
  assert.equal(res.data.quizScores["1"].correct, 0);
  assert.equal(res.data.quizScores["1"].bestPct, 0);
  assert.equal(res.data.drillBest["all-10"].correct, 8);
  assert.equal(res.data.drillBest["all-10"].bestPct, 0);

  const n5Json = JSON.stringify({ app: "Minna no Nihongo I Studio", profile: { chapters: {} } });
  const n5Res = T.parseBackupJson(n5Json);
  assert.equal(n5Res.ok, false);
});

check("Irodori grader Auto-Kana Live + Kana murni lulus 59/59 Uji Can-do & 149/149 Drill", () => {
  const ctx = { window: { MNN_IRODORI_A1_LESSONS: {}, MNN_IRODORI_A1_CANDO_TESTS: {} } };
  ctx.window.MNN_SHARED = S;
  ctx.globalThis = ctx;
  vm.createContext(ctx);
  for (const rel of [
    "irodori/data/bab-01-06.js",
    "irodori/data/bab-07-12.js",
    "irodori/data/bab-13-18.js",
    "irodori/data/irodori-cando-tests-01-06.js",
    "irodori/data/irodori-cando-tests-07-12.js",
    "irodori/data/irodori-cando-tests-13-18.js"
  ]) {
    vm.runInContext(fs.readFileSync(path.join(webDir, rel), "utf8"), ctx);
  }

  const stripDrillPunct = (str) => String(str || "").normalize("NFKC").toLowerCase().replace(/[\s。．、，,!！?？・…「」『』()（）〜~：:／/'"’“”ー\-_]+/g, "");
  const normKana = (str) => stripDrillPunct(S.katakanaToHiragana(String(str || "")));
  const convKana = (raw) => String(raw || "").normalize("NFKC").replace(/[a-zA-Z']+/g, (run) => S.romajiToKana(run));
  const simLive = (raw) => {
    let buf = "";
    for (let i = 0; i < raw.length; i++) buf = S.convertLiveRomajiInput(buf + raw[i]);
    return buf;
  };
  const normRom = (str) => stripDrillPunct(str).replace(/ō/g, "ou").replace(/ū/g, "uu").replace(/ē/g, "ee").replace(/ā/g, "aa").replace(/ī/g, "ii");

  const isDrillOk = (rawInput, item) => {
    const rawClean = stripDrillPunct(rawInput);
    if (!rawClean) return false;
    const rawNorm = normKana(rawClean);
    const convNorm = normKana(convKana(rawInput));
    const targets = [S.cleanJpSpeech(item.jp || "")];
    if (item.audio) targets.push(S.cleanJpSpeech(item.audio));
    for (const t of targets) {
      const tr = stripDrillPunct(t);
      if (!tr) continue;
      if (rawClean === tr) return true;
      const tn = normKana(tr);
      if (tn && (rawNorm === tn || convNorm === tn)) return true;
    }
    if (item.romaji) {
      if (normRom(rawInput) === normRom(item.romaji)) return true;
      if (normKana(convKana(item.romaji)) === rawNorm || normKana(convKana(item.romaji)) === convNorm) return true;
      if (normKana(simLive(item.romaji)) === rawNorm || normKana(simLive(item.romaji)) === convNorm) return true;
    }
    return false;
  };

  const isCandoOk = (rawInput, item) => {
    const raw = String(rawInput || "").trim();
    if (!raw) return false;
    const targets = [...(item.accepted || [])];
    if (item.answer) targets.push(item.answer);
    if (item.audio) targets.push(item.audio);
    const rawNorm = normKana(raw);
    const convNorm = normKana(convKana(raw));
    for (const t of targets) {
      const tn = normKana(t);
      if (tn && (rawNorm === tn || convNorm === tn)) return true;
    }
    if (item.answerRomaji) {
      if (normRom(raw) === normRom(item.answerRomaji)) return true;
      if (normKana(convKana(item.answerRomaji)) === rawNorm || normKana(convKana(item.answerRomaji)) === convNorm) return true;
      if (normKana(simLive(item.answerRomaji)) === rawNorm || normKana(simLive(item.answerRomaji)) === convNorm) return true;
    }
    return false;
  };

  let phraseCount = 0;
  for (const lesson of Object.values(ctx.window.MNN_IRODORI_A1_LESSONS)) {
    for (const p of lesson.phrases || []) {
      phraseCount += 1;
      assert.equal(isDrillOk(simLive(p.romaji), p), true, `Drill live-romaji gagal: ${p.id} (${p.romaji})`);
      if (p.audio) {
        assert.equal(isDrillOk(p.audio, p), true, `Drill kana audio gagal: ${p.id} (${p.audio})`);
      }
      assert.equal(isDrillOk("ぜんぜんちがうこたえ", p), false, `Drill meloloskan jawaban salah: ${p.id}`);
    }
  }
  assert.equal(phraseCount, 149);

  let typeCount = 0;
  for (const entry of Object.values(ctx.window.MNN_IRODORI_A1_CANDO_TESTS)) {
    for (const it of entry.items || []) {
      if (it.type !== "type-answer") continue;
      typeCount += 1;
      assert.equal(isCandoOk(simLive(it.answerRomaji), it), true, `Uji Can-do live-romaji gagal: ${it.id} (${it.answerRomaji})`);
      if (it.id === "c11-b") {
        assert.equal(isCandoOk("にせんいちねんごがつじゅうににち", it), true, "c11-b kana murni gagal");
      }
      assert.equal(isCandoOk("ぜんぜんちがうこたえ", it), false, `Uji Can-do meloloskan jawaban salah: ${it.id}`);
    }
  }
  assert.equal(typeCount, 158);
});

check("Pemeriksaan source statis: SW Irodori, no card.html, Auto-Kana toggle, reset #/flashcards, guard h.kind & Mobile profile", () => {
  const iro = fs.readFileSync(path.join(webDir, "irodori/irodori.js"), "utf8");
  const app = readDesktopSrc();
  const mob = fs.readFileSync(path.join(webDir, "mobile/mobile.js"), "utf8");
  assert.match(iro, /navigator\.serviceWorker\.register\(`\.\.\/sw\.js\?v=/);
  assert.doesNotMatch(iro, /card\.html/);
  assert.match(iro, /id="btnCandoAutoKana"/);
  assert.match(iro, /ui\.flashcards\.source === "vocab"/);
  assert.match(app, /irodoriVerifiedCount/);
  assert.match(app, /String\(h && h\.kind \? h\.kind : "sesi"\)\.toUpperCase\(\)/);
  assert.match(app, /validateAndSanitizeN5Import/);
  assert.match(mob, /validateAndSanitizeN5Import/);
  assert.match(mob, /!Array\.isArray\(parsed\.profiles\)/);
});

console.log(`\n${passed} pemeriksaan regresi kritis lulus.`);
