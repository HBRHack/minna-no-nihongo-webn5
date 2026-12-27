#!/usr/bin/env node
/**
 * Suite uji terpadu JFT-Basic N5 Tryout (Desktop-only, Mobile isolation, Pre-flight,
 * Sampler 51 soal, CAT lock & skoring 10-250, serta HTML/CSS Dokumen PDF A4).
 *
 *   node tools/test-jft.mjs
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";
import { buildDesktopVmBundle, readDesktopSrc } from "./lib/read-desktop-src.mjs";

const jftHtmlPath = new URL("../web/jft/index.html", import.meta.url);
const jftHtml = fs.readFileSync(jftHtmlPath, "utf8");
const jftDir = path.dirname(fileURLToPath(jftHtmlPath));

const scriptSrcs = [...jftHtml.matchAll(/<script\s+src="([^"]+)"/g)].map((m) =>
  m[1].split("?")[0]
);

const ctx = {
  console,
  setTimeout,
  clearTimeout,
  setInterval,
  clearInterval,
  URL,
  navigator: { userAgent: "Mozilla/5.0 (X11; Linux x86_64)", maxTouchPoints: 0 },
  screen: { width: 1440, height: 900 }
};
ctx.window = ctx;
ctx.globalThis = ctx;
vm.createContext(ctx);

for (const rel of scriptSrcs) {
  const abs = path.resolve(jftDir, rel);
  assert.ok(fs.existsSync(abs), `Script yang dirujuk web/jft/index.html tidak ada: ${rel}`);
  vm.runInContext(fs.readFileSync(abs, "utf8"), ctx, { filename: abs });
}

const S = ctx.MNN_SHARED;
const SAMPLER = ctx.MNN_JFT_SAMPLER;
const SHELL = ctx.MNN_JFT_SHELL;
const PDF = ctx.MNN_JFT_PDF;

let passed = 0;
function check(name, fn) {
  fn();
  passed += 1;
  console.log(`  ok  ${name}`);
}

function collectPoolsFromCtx() {
  return {
    bankByBab: ctx.MNN_BANK || {},
    kotobaByBab: ctx.MNN_KOTOBA || {},
    kanjiDeck: ctx.MNN_N5_KANJI_DECK || [],
    kaiwaCasual: ctx.MNN_KAIWA_CASUAL || [],
    kaiwaBookQuiz: ctx.MNN_KAIWA_BOOK_QUIZ || {},
    choukaiByBab: ctx.MNN_CHOUKAI || {},
    dokkaiByBab: ctx.MNN_DOKKAI || {}
  };
}

check("isolasi entry /jft/index.html: tidak memuat app.js/router/modul belajar utama", () => {
  assert.ok(scriptSrcs.includes("./jft-sampler.js"));
  assert.ok(scriptSrcs.includes("./jft-pdf.js"));
  assert.ok(scriptSrcs.includes("./jft.js"));
  assert.equal(scriptSrcs.some((s) => /app\.js|router\.js|modul-|fondasi-dasar|referensi-minna/.test(s)), false);
});

check("Desktop-only guard & Mobile zero-JFT isolation", () => {
  assert.equal(SHELL.isJftDesktopAllowed({ isHardPhone: true }, 1280), false);
  assert.equal(SHELL.isJftDesktopAllowed({ isHardPhone: false }, 420), false);
  assert.equal(SHELL.isJftDesktopAllowed({ isHardPhone: false }, 1024), true);

  const mobileHtml = fs.readFileSync(new URL("../web/mobile/index.html", import.meta.url), "utf8");
  const mobileJs = fs.readFileSync(new URL("../web/mobile/mobile.js", import.meta.url), "utf8");
  assert.doesNotMatch(mobileHtml, /\bjft\b|linkJftN5/i);
  assert.doesNotMatch(mobileJs, /\bjft\b|linkJftN5/i);

  const desktopHtml = fs.readFileSync(new URL("../web/index.html", import.meta.url), "utf8");
  assert.match(desktopHtml, /id="linkJftN5"[^>]*href="\.\/jft\/"/);
});

check("Pre-flight locks: paket terkunci & konfirmasi tes audio wajib sebelum ujian", () => {
  const validPack = { validation: { valid: true } };
  assert.equal(SHELL.canEnterAudioGate({ selectedPackId: "pack_1", packLocked: false, assembledPack: validPack }), false);
  assert.equal(SHELL.canEnterAudioGate({ selectedPackId: "pack_1", packLocked: true, assembledPack: { validation: { valid: false } } }), false);
  assert.equal(SHELL.canEnterAudioGate({ selectedPackId: "pack_1", packLocked: true, assembledPack: validPack }), true);

  assert.equal(SHELL.canStartJftExam({ selectedPackId: "pack_1", packLocked: true, assembledPack: validPack, audioTested: false, audioConfirmed: true }), false);
  assert.equal(SHELL.canStartJftExam({ selectedPackId: "pack_1", packLocked: true, assembledPack: validPack, audioTested: true, audioConfirmed: false }), false);
  assert.equal(SHELL.canStartJftExam({ selectedPackId: "pack_1", packLocked: true, assembledPack: validPack, audioTested: true, audioConfirmed: true }), true);
});

const pools = collectPoolsFromCtx();
const presets = SHELL.JFT_PACK_PRESETS;
let samplePack1 = null;

check("Sampler deterministic seeded (Paket TO 1/2/3): 51 soal valid, komposisi 15+12+12+12, identik antar pemanggilan", () => {
  for (const pid of ["pack_1", "pack_2", "pack_3"]) {
    const preset = presets.find((p) => p.id === pid);
    const a = SAMPLER.assembleJftPack(preset, pools, { seenCounts: {} });
    const b = SAMPLER.assembleJftPack(preset, pools, { seenCounts: {} });
    assert.equal(a.validation.valid, true, `${pid} invalid: ${a.validation.errors.join("; ")}`);
    assert.equal(a.questions.length, 51);
    assert.deepEqual(JSON.parse(JSON.stringify(a.summary.sections)), { 1: 15, 2: 12, 3: 12, 4: 12 });
    assert.equal(a.summary.readingPassages, 3);
    assert.deepEqual(
      a.questions.map((q) => q.sourceId).join(","),
      b.questions.map((q) => q.sourceId).join(","),
      `${pid} harus deterministik`
    );
    const seenIds = new Set();
    a.questions.forEach((q) => {
      assert.equal(seenIds.has(q.sourceId), false, `Duplikat sourceId: ${q.sourceId}`);
      seenIds.add(q.sourceId);
      assert.equal(q.options.length, 4);
      assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer <= 3);
      assert.ok(String(q.quickAnswer || "").trim().length > 0);
      assert.ok(String(q.explain || "").trim().length > 0);
      assert.equal(q.optionExplains.length, 4);
      if (q.section === 3) {
        assert.ok(Array.isArray(q.audioLines) && q.audioLines.length > 0);
      }
      if (q.hidePromptFuriganaInExam) {
        assert.doesNotMatch(S.stripFuriganaMarkup(q.prompt), /\[[\u3040-\u309f\u30a0-\u30ffー]+\]/);
      }
    });
    if (pid === "pack_1") samplePack1 = a;
  }
});

check("Sampler Acak Pintar (smart_rare): putaran kedua memprioritaskan 0/N dengan 0 overlap", () => {
  const smartPreset = presets.find((p) => p.id === "smart_rare");
  const r1 = SAMPLER.assembleJftPack(smartPreset, pools, { seenCounts: {}, rng: SAMPLER.createSeededRng(111) });
  assert.equal(r1.validation.valid, true);
  const counts = {};
  r1.questions.forEach((q) => {
    counts[q.sourceId] = 1;
  });
  const r2 = SAMPLER.assembleJftPack(smartPreset, pools, { seenCounts: counts, rng: SAMPLER.createSeededRng(222) });
  assert.equal(r2.validation.valid, true);
  const r1Set = new Set(r1.questions.map((q) => q.sourceId));
  const overlap = r2.questions.filter((q) => r1Set.has(q.sourceId));
  assert.equal(overlap.length, 0, `Ditemukan ${overlap.length} soal terulang pada ronde 2`);
});

check("CAT lock, batas Listening 2x, jam 60:00, & skoring skala 10-250 + weakBabs", () => {
  assert.equal(SHELL.canNavigateToQuestion(1, 2), false);
  assert.equal(SHELL.canNavigateToQuestion(3, 2), false);
  assert.equal(SHELL.canNavigateToQuestion(2, 2), true);

  assert.equal(SHELL.canPlayListeningQuestion({ q_1: 0 }, "q_1", 2), true);
  assert.equal(SHELL.canPlayListeningQuestion({ q_1: 1 }, "q_1", 2), true);
  assert.equal(SHELL.canPlayListeningQuestion({ q_1: 2 }, "q_1", 2), false);

  assert.equal(SHELL.formatJftClock(3600), "60:00");
  assert.equal(SHELL.formatJftClock(65), "01:05");
  assert.equal(SHELL.formatJftClock(0), "00:00");

  const qs = samplePack1.questions;
  const allWrong = SHELL.computeJftScore(qs, {});
  assert.equal(allWrong.scaledScore, 10);
  assert.equal(allWrong.passed, false);
  assert.ok(allWrong.weakBabs.length > 0);

  const allAns = {};
  qs.forEach((q) => { allAns[q.uid] = q.answer; });
  const allRight = SHELL.computeJftScore(qs, allAns);
  assert.equal(allRight.scaledScore, 250);
  assert.equal(allRight.passed, true);
  assert.equal(allRight.weakBabs.length, 0);

  const ext = S.ensureExtendedProfileFields({});
  assert.ok(Array.isArray(ext.jftHistory));
  assert.equal(typeof ext.jftSeenCounts, "object");
});

check("Renderer PDF A4 (jft-pdf.js): aturan anti-jelek, ruby spacing, deduplikasi bacaan S4, & filter salah", () => {
  const qs = samplePack1.questions;
  const answers = {};
  qs.forEach((q, idx) => {
    answers[q.uid] = idx < 2 ? (q.answer + 1) % 4 : q.answer;
  });
  const score = SHELL.computeJftScore(qs, answers);
  const examResult = { score, durationSec: 1845, finishReason: "Diselesaikan peserta" };

  const htmlAll = PDF.renderJftPrintableReportHtml(samplePack1, examResult, answers, {
    filterMode: "all",
    showFurigana: true,
    showRomaji: true,
    profileName: "Budi N5"
  });
  assert.match(htmlAll, /@page\s*\{\s*size:\s*A4 portrait;\s*margin:\s*14mm 14mm 16mm 14mm;/);
  assert.match(htmlAll, /color-scheme:\s*light only;/);
  assert.match(htmlAll, /break-inside:\s*avoid;/);
  assert.match(htmlAll, /ruby-position:\s*over;/);
  assert.match(htmlAll, /line-height:\s*2\.08;/);
  assert.match(htmlAll, /\[✓ KUNCI BENAR\]/);
  assert.match(htmlAll, /\[✗ JAWABAN ANDA\]/);
  assert.match(htmlAll, /Budi N5/);

  const cardMatches = htmlAll.match(/<article class="pdf-q-card /g) || [];
  assert.equal(cardMatches.length, 51);
  const passageBoxMatches = htmlAll.match(/<div class="pdf-passage-box">/g) || [];
  assert.equal(passageBoxMatches.length, 3, "Bacaan Seksi 4 harus dideduplikasi sekali per bacaan (3 box untuk 12 soal)");

  const htmlWrong = PDF.renderJftPrintableReportHtml(samplePack1, examResult, answers, {
    filterMode: "wrong",
    showFurigana: false,
    showRomaji: false
  });
  const wrongCards = htmlWrong.match(/<article class="pdf-q-card /g) || [];
  assert.equal(wrongCards.length, 2);
  assert.doesNotMatch(htmlWrong, /<ruby>/);

  const perfectAns = {};
  qs.forEach((q) => { perfectAns[q.uid] = q.answer; });
  const perfectHtml = PDF.renderJftPrintableReportHtml(
    samplePack1,
    { score: SHELL.computeJftScore(qs, perfectAns), durationSec: 900, finishReason: "Sempurna" },
    perfectAns,
    { filterMode: "wrong" }
  );
  assert.match(perfectHtml, /Tidak ada soal yang salah!/);
});

check("Service Worker sw.js mencache seluruh aset /jft/* dan fallback offline halaman JFT", () => {
  const sw = fs.readFileSync(new URL("../web/sw.js", import.meta.url), "utf8");
  assert.match(sw, /"\.\/jft\/"/);
  assert.match(sw, /"\.\/jft\/index\.html"/);
  assert.match(sw, /`\.\/jft\/jft\.css\?v=\$\{CACHE_VERSION\}`/);
  assert.match(sw, /`\.\/jft\/jft-sampler\.js\?v=\$\{CACHE_VERSION\}`/);
  assert.match(sw, /`\.\/jft\/jft-pdf\.js\?v=\$\{CACHE_VERSION\}`/);
  assert.match(sw, /`\.\/jft\/jft\.js\?v=\$\{CACHE_VERSION\}`/);
  assert.match(sw, /isJftPage/);
});

check("Tombol JFT berbeda warna & tanpa garis bawah, link kembali ke Peta Bab #/, & boot Desktop bebas crash", () => {
  const desktopHtml = fs.readFileSync(new URL("../web/index.html", import.meta.url), "utf8");
  const stylesCss = fs.readFileSync(new URL("../web/styles.css", import.meta.url), "utf8");
  assert.match(desktopHtml, /class="pill-btn pill-btn-jft"[^>]*id="linkJftN5"/);
  assert.match(stylesCss, /\.pill-btn\s*\{[^}]*text-decoration:\s*none;/s);
  assert.match(stylesCss, /\.pill-btn-jft\s*\{/);
  assert.match(jftHtml, /id="jftExitLink"[^>]*href="\.\.\/#\/"/);

  const appJs = readDesktopSrc();
  const dokMatches = appJs.match(/const dokSessions = DOKKAI_BY_BAB/g) || [];
  assert.equal(dokMatches.length, 1, `dokSessions seharusnya hanya muncul 1x di renderChapter, ditemukan ${dokMatches.length}x`);

  const desktopSrcs = [...desktopHtml.matchAll(/<script\s+src="([^"]+)"/g)].map((m) => m[1].split("?")[0]);
  const desktopIds = [...desktopHtml.matchAll(/id="([^"]+)"/g)].map((m) => m[1]);
  const makeEl = (id) => ({
    id, hidden: false, innerHTML: "", textContent: "", value: "", style: {}, dataset: {},
    classList: { toggle() {}, add() {}, remove() {}, contains() { return false; } },
    setAttribute() {}, getAttribute() { return ""; },
    addEventListener() {},
    querySelectorAll() { return []; },
    querySelector() { return null; },
    closest() { return null; }
  });
  const elMap = new Map(desktopIds.map((id) => [id, makeEl(id)]));
  const bootCtx = {
    console, setTimeout, clearTimeout, setInterval, clearInterval, URL, URLSearchParams,
    navigator: { userAgent: "Mozilla/5.0 (X11; Linux x86_64)", maxTouchPoints: 0 },
    screen: { width: 1440, height: 900 },
    location: { pathname: "/", search: "", hash: "#/", protocol: "https:", hostname: "minna-no-nihongo-n5.netlify.app", replace() {}, href: "https://minna-no-nihongo-n5.netlify.app/#/" },
    history: { pushState() {}, replaceState() {} },
    localStorage: { _m: {}, getItem(k) { return this._m[k] || null; }, setItem(k, v) { this._m[k] = String(v); }, removeItem(k) { delete this._m[k]; } },
    document: {
      documentElement: makeEl("html"),
      body: makeEl("body"),
      addEventListener(ev, fn) { if (ev === "DOMContentLoaded") this._domReady = fn; },
      getElementById(id) {
        if (elMap.has(id)) return elMap.get(id);
        const wsHtml = (elMap.get("workspace") && elMap.get("workspace").innerHTML) || "";
        if (wsHtml.includes(`id="${id}"`)) {
          const el = makeEl(id);
          elMap.set(id, el);
          return el;
        }
        return null;
      },
      querySelectorAll() { return []; },
      querySelector() { return null; }
    },
    addEventListener() {},
    matchMedia() { return { matches: false }; },
    MNN_MODULES: [], MNN_EXTRA_QUESTIONS: {}, MNN_BANK: {}
  };
  bootCtx.window = bootCtx;
  bootCtx.globalThis = bootCtx;
  vm.createContext(bootCtx);
  const webRoot = path.resolve(jftDir, "..");
  for (const rel of desktopSrcs) {
    const abs = path.resolve(webRoot, rel);
    vm.runInContext(fs.readFileSync(abs, "utf8"), bootCtx, { filename: abs });
  }
  assert.match(
    desktopHtml,
    /<script\s+type="module"\s+src="\.\/app\.js(?:\?[^"]*)?"\s*><\/script>/,
    "index.html harus memuat ./app.js sebagai Native ES Module"
  );
  vm.runInContext(buildDesktopVmBundle(), bootCtx, { filename: path.resolve(webRoot, "./app.bundle.vm.js") });
  bootCtx.document._domReady();
  const ws = elMap.get("workspace");
  assert.ok(ws && ws.innerHTML.length > 500, "Workspace Peta Bab harus terisi setelah boot");
  assert.match(ws.innerHTML, /Studio Belajar Jepang Lengkap/);
});

check("v66: JFT PC memakai modal konfirmasi terpusat, jump ragu-ragu, & filter hasil Ragu-ragu", () => {
  const jftCode = fs.readFileSync(new URL("../web/jft/jft.js", import.meta.url), "utf8");
  assert.match(jftCode, /id="jftConfirmModal"/);
  assert.match(jftCode, /id="btnJftConfirmJumpFlag"/);
  assert.match(jftCode, /state\.reviewFilter === "flagged"/);
  assert.match(jftCode, /\["flagged", `🚩 Ragu-ragu/);
});

console.log(`ALL PASSED (${passed} checks)`);
