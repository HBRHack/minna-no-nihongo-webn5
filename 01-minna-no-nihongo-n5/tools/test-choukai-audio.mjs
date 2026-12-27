#!/usr/bin/env node
/**
 * Uji dukungan audio N5 & perbaikan bug Choukai Desktop + Mobile (tanpa browser).
 *
 *   node tools/test-choukai-audio.mjs
 *
 * Fokus: filterJapaneseVoices, assessN5AudioSupport, calcN5SpeechSafetyTimeoutMs,
 * serta pemeriksaan statis Desktop & Mobile (play state, stop saat jawab,
 * keluar dari Mode Transkrip, escaping voiceLabel, dan watchdog + resume di Mobile).
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import { readDesktopSrc } from "./lib/read-desktop-src.mjs";

const ctx = { console };
ctx.window = ctx;
ctx.globalThis = ctx;
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(new URL("../web/shared-core.js", import.meta.url), "utf8"), ctx);
const S = ctx.MNN_SHARED;

let passed = 0;
function check(name, fn) {
  fn();
  passed += 1;
  console.log(`  ok  ${name}`);
}

check("helper audio diekspor lengkap", () => {
  assert.equal(typeof S.filterJapaneseVoices, "function");
  assert.equal(typeof S.assessN5AudioSupport, "function");
  assert.equal(typeof S.calcN5SpeechSafetyTimeoutMs, "function");
  assert.equal(S.N5_AUDIO_STARTUP_WATCHDOG_MS, 3800);
});

check("filterJapaneseVoices memprioritaskan ja-JP dan menolak jam/non-ja", () => {
  const res = S.filterJapaneseVoices([
    { lang: "en-US", name: "English" },
    { lang: "jam", name: "Jamaican" },
    { lang: "ja", name: "Generic JA" },
    { lang: "id-ID", name: "Indonesian" },
    { lang: "ja-JP", name: "Google 日本語" },
    { lang: "ja_JP", name: "Kyoko" }
  ]);
  assert.equal(res.length, 3);
  assert.equal(res[0].name, "Google 日本語");
  assert.equal(res[1].name, "Kyoko");
  assert.equal(res[2].name, "Generic JA");
});

check("assessN5AudioSupport menangani 4 status dengan akurat", () => {
  const unsupported = S.assessN5AudioSupport({});
  assert.equal(unsupported.supported, false);
  assert.equal(unsupported.status, "unsupported");
  assert.equal(unsupported.hardWarn, true);

  const pending = S.assessN5AudioSupport({
    speechSynthesis: { speak() {}, getVoices: () => [] },
    SpeechSynthesisUtterance: function () {}
  });
  assert.equal(pending.supported, true);
  assert.equal(pending.status, "pending");
  assert.equal(pending.hardWarn, false);
  assert.equal(pending.hasJaVoice, false);

  const noJp = S.assessN5AudioSupport({
    speechSynthesis: { speak() {}, getVoices: () => [{ lang: "en-US", name: "Samantha" }] },
    SpeechSynthesisUtterance: function () {}
  });
  assert.equal(noJp.supported, true);
  assert.equal(noJp.status, "no_jp_voice");
  assert.equal(noJp.hardWarn, true);
  assert.equal(noJp.totalVoices, 1);

  const ready = S.assessN5AudioSupport({
    speechSynthesis: {
      speak() {},
      getVoices: () => [{ lang: "en-US", name: "Samantha" }, { lang: "ja-JP", name: "Kyoko" }]
    },
    SpeechSynthesisUtterance: function () {}
  });
  assert.equal(ready.supported, true);
  assert.equal(ready.status, "ready");
  assert.equal(ready.hardWarn, false);
  assert.equal(ready.hasJaVoice, true);
  assert.ok(ready.voiceLabel.includes("Kyoko"));
});

check("calcN5SpeechSafetyTimeoutMs berada pada rentang 4500..18000 ms", () => {
  assert.equal(S.calcN5SpeechSafetyTimeoutMs("あ", 1.0), 4500);
  const slow = S.calcN5SpeechSafetyTimeoutMs("こんにちはテストです", 0.75);
  const fast = S.calcN5SpeechSafetyTimeoutMs("こんにちはテストです", 1.0);
  assert.ok(slow > fast);
  assert.equal(S.calcN5SpeechSafetyTimeoutMs("あ".repeat(500), 0.75), 18000);
});

const appJs = readDesktopSrc();
const mobileJs = fs.readFileSync(new URL("../web/mobile/mobile.js", import.meta.url), "utf8");

check("Desktop & Mobile menjaga flag choukaiPlaying/dokkaiPlaying sesudah stopKaiwaPlayback", () => {
  const deskMatch = appJs.match(/function playDesktopAudioLines[\s\S]{0,300}/);
  assert.ok(deskMatch);
  const dIdxStop = deskMatch[0].indexOf("stopKaiwaPlayback()");
  const dIdxSet = deskMatch[0].indexOf("state.choukaiPlaying = true");
  assert.ok(dIdxStop !== -1 && dIdxSet > dIdxStop);

  const mobMatch = mobileJs.match(/function playMobileAudioLines[\s\S]{0,300}/);
  assert.ok(mobMatch);
  const mIdxStop = mobMatch[0].indexOf("stopKaiwaPlayback()");
  const mIdxSet = mobMatch[0].indexOf("state.choukaiPlaying = true");
  assert.ok(mIdxStop !== -1 && mIdxSet > mIdxStop);
});

check("Desktop & Mobile menghentikan audio saat opsi Choukai dipilih", () => {
  const dOpt = appJs.match(/body\.querySelectorAll\("\[data-ckopt\]"\)[\s\S]{0,220}/);
  assert.ok(dOpt && dOpt[0].includes("stopKaiwaPlayback()"));
  const mOpt = mobileJs.match(/app\.querySelectorAll\("\[data-mckopt\]"\)[\s\S]{0,220}/);
  assert.ok(mOpt && mOpt[0].includes("stopKaiwaPlayback()"));
});

check("Desktop & Mobile menyediakan tombol keluar Mode Transkrip dan escape voiceLabel", () => {
  assert.ok(appJs.includes('id="btnChoukaiOpenGate"'));
  assert.ok(appJs.includes("esc(voiceLabel)"));
  assert.ok(mobileJs.includes('id="btnMobChoukaiOpenGate"'));
  assert.ok(mobileJs.includes("esc(voiceLabel)"));
});

check("Mobile audio engine selaras (active utter, resume, watchdog, safety timeout)", () => {
  assert.ok(mobileJs.includes("window.__mnnActiveUtter = utter"));
  assert.ok(mobileJs.includes("synth.resume"));
  assert.ok(mobileJs.includes("N5_AUDIO_STARTUP_WATCHDOG_MS"));
  assert.ok(mobileJs.includes("calcN5SpeechSafetyTimeoutMs"));
});

check("jpFuriganaToRomaji mengonversi partikel, kanji berfurigana, angka, & Katakana dengan akurat", () => {
  assert.equal(typeof S.jpFuriganaToRomaji, "function");
  assert.equal(S.jpFuriganaToRomaji("いいえ、IMCの 社員[しゃいん]です。"), "Iie, IMC no shain desu.");
  assert.equal(S.jpFuriganaToRomaji("どこへも 行[い]きません。"), "Doko e mo ikimasen.");
  assert.equal(S.jpFuriganaToRomaji("北海道[ほっかいどう]へは 行[い]きません。"), "Hokkaidou e wa ikimasen.");
  assert.equal(S.jpFuriganaToRomaji("母[はは]と 部屋[へや]に います。"), "Haha to heya ni imasu.");
  assert.equal(S.jpFuriganaToRomaji("27歳[さい]で、コーヒーを のみます。"), "27-sai de, koohii o nomimasu.");
  assert.equal(S.jpFuriganaToRomaji("4日[よっか]に 2人[ふたり]で 会[あ]います。"), "Yokka ni futari de aimasu.");
});

check("Seluruh 1200 opsi Choukai Bab 1–25 × 3 sesi menghasilkan romaji bersih tanpa sisa kana/kanji", () => {
  const dataDir = new URL("../web/data/", import.meta.url);
  const ckSandbox = { window: {} };
  vm.createContext(ckSandbox);
  fs.readdirSync(dataDir)
    .filter((f) => /^choukai-\d+-\d+\.js$/.test(f))
    .sort()
    .forEach((f) => vm.runInContext(fs.readFileSync(new URL(f, dataDir), "utf8"), ckSandbox));

  let totalOpts = 0;
  for (let b = 1; b <= 25; b++) {
    const ch = ckSandbox.window.MNN_CHOUKAI[String(b)];
    const sessions = S.getSkillSessions(ch);
    assert.equal(sessions.length, 3, `Choukai Bab ${b} harus punya 3 sesi (ditemukan ${sessions.length})`);
    for (const ses of sessions) {
      assert.ok(Array.isArray(ses.questions) && ses.questions.length === 4, `Bab ${b} Sesi ${ses.session} harus 4 soal`);
      for (const q of ses.questions) {
        for (const opt of q.options) {
          const rom = S.jpFuriganaToRomaji(opt);
          assert.ok(rom && rom.length > 0, `Romaji kosong untuk ${q.id}: ${opt}`);
          assert.equal(/[\u3040-\u30ff\u4e00-\u9faf]/.test(rom), false, `Sisa huruf Jepang di ${q.id}: ${rom}`);
          totalOpts += 1;
        }
      }
    }
  }
  assert.equal(totalOpts, 1200);
});

check("getSkillSessions menormalkan format 1-sesi lama & format 3-sesi dengan label default", () => {
  const emptySes = S.getSkillSessions(null);
  assert.equal(Array.isArray(emptySes) || emptySes.length === 0, true);
  assert.equal(emptySes.length, 0);
  const legacyOnly = S.getSkillSessions({
    bab: 1,
    title: "Dasar",
    grammarFocus: "N1 は N2 です",
    passage: [{ jp: "a", id: "a" }],
    questions: [{ id: "d1_1" }, { id: "d1_2" }, { id: "d1_3" }, { id: "d1_4" }]
  });
  assert.equal(legacyOnly.length, 1);
  assert.equal(legacyOnly[0].session, 1);
  assert.equal(legacyOnly[0].label, "Dasar Buku");
  assert.equal(legacyOnly[0].questions.length, 4);

  const threeSessions = S.getSkillSessions({
    bab: 1,
    title: "Judul Sesi 1",
    grammarFocus: "Fokus 1",
    questions: [{ id: "ch1_1" }, { id: "ch1_2" }, { id: "ch1_3" }, { id: "ch1_4" }],
    extraSessions: [
      {
        session: 3,
        title: "Judul Sesi 3",
        grammarFocus: "Fokus 3",
        questions: [{ id: "ch1_s3_1" }, { id: "ch1_s3_2" }, { id: "ch1_s3_3" }, { id: "ch1_s3_4" }]
      },
      {
        session: 2,
        title: "Judul Sesi 2",
        grammarFocus: "Fokus 2",
        questions: [{ id: "ch1_s2_1" }, { id: "ch1_s2_2" }, { id: "ch1_s2_3" }, { id: "ch1_s2_4" }]
      }
    ]
  });
  assert.equal(threeSessions.length, 3);
  assert.deepEqual([...threeSessions.map((s) => s.session)], [1, 2, 3]);
  assert.equal(threeSessions[0].label, "Dasar Buku");
  assert.equal(threeSessions[1].label, "Situasi Sehari-hari / Kerja");
  assert.equal(threeSessions[2].label, "Tantangan Gaya Ujian");
});

check("recordSkillSessionScore memigrasi profil lama ke Sesi 1 dan mengakumulasi total 3 sesi", () => {
  const allSessions = S.getSkillSessions({
    bab: 1,
    title: "S1",
    grammarFocus: "G1",
    questions: [{ id: "d1_1" }, { id: "d1_2" }, { id: "d1_3" }, { id: "d1_4" }],
    extraSessions: [
      { session: 2, title: "S2", grammarFocus: "G2", questions: [{ id: "d1_s2_1" }, { id: "d1_s2_2" }, { id: "d1_s2_3" }, { id: "d1_s2_4" }] },
      { session: 3, title: "S3", grammarFocus: "G3", questions: [{ id: "d1_s3_1" }, { id: "d1_s3_2" }, { id: "d1_s3_3" }, { id: "d1_s3_4" }] }
    ]
  });

  const legacyProf = { correct: 3, total: 4, bestPct: 75, attempts: 2 };
  const afterS2 = S.recordSkillSessionScore(legacyProf, 2, 4, 4, allSessions);
  assert.equal(afterS2.sessions["1"].bestCorrect, 3);
  assert.equal(afterS2.sessions["1"].bestPct, 75);
  assert.equal(afterS2.sessions["1"].attempts, 2);
  assert.equal(afterS2.sessions["2"].bestCorrect, 4);
  assert.equal(afterS2.sessions["2"].bestPct, 100);
  assert.equal(afterS2.correct, 7);
  assert.equal(afterS2.total, 12);
  assert.equal(afterS2.bestPct, 58);
  assert.equal(afterS2.doneSessions, 2);
  assert.equal(afterS2.sessionCount, 3);
  assert.equal(afterS2.attempts, 3);

  const afterS3 = S.recordSkillSessionScore(afterS2, 3, 2, 4, allSessions);
  assert.equal(afterS3.correct, 9);
  assert.equal(afterS3.total, 12);
  assert.equal(afterS3.bestPct, 75);
  assert.equal(afterS3.doneSessions, 3);

  const afterS3Lower = S.recordSkillSessionScore(afterS3, 3, 1, 4, allSessions);
  assert.equal(afterS3Lower.sessions["3"].bestCorrect, 2);
  assert.equal(afterS3Lower.sessions["3"].attempts, 2);
  assert.equal(afterS3Lower.correct, 9);
  assert.equal(afterS3Lower.bestPct, 75);

  const afterS3Higher = S.recordSkillSessionScore(afterS3Lower, 3, 4, 4, allSessions);
  assert.equal(afterS3Higher.sessions["3"].bestCorrect, 4);
  assert.equal(afterS3Higher.correct, 11);
  assert.equal(afterS3Higher.bestPct, 92);
});

check("summarizeSkillBabProgress read-only dan memetakan profil lama ke Sesi 1 secara akurat", () => {
  const allSessions = S.getSkillSessions({
    bab: 2,
    title: "S1",
    grammarFocus: "G1",
    questions: [{ id: "c2_1" }, { id: "c2_2" }, { id: "c2_3" }, { id: "c2_4" }],
    extraSessions: [
      { session: 2, title: "S2", grammarFocus: "G2", questions: [{ id: "c2_s2_1" }, { id: "c2_s2_2" }, { id: "c2_s2_3" }, { id: "c2_s2_4" }] },
      { session: 3, title: "S3", grammarFocus: "G3", questions: [{ id: "c2_s3_1" }, { id: "c2_s3_2" }, { id: "c2_s3_3" }, { id: "c2_s3_4" }] }
    ]
  });

  const emptySum = S.summarizeSkillBabProgress(undefined, allSessions);
  assert.equal(emptySum.totalCorrect, 0);
  assert.equal(emptySum.totalQuestions, 12);
  assert.equal(emptySum.totalPct, 0);
  assert.equal(emptySum.doneSessions, 0);
  assert.equal(emptySum.sessionCount, 3);
  assert.equal(emptySum.isTuntas, false);

  const legacySaved = { correct: 4, total: 4, bestPct: 100, attempts: 1 };
  const legacySum = S.summarizeSkillBabProgress(legacySaved, allSessions);
  assert.equal("sessions" in legacySaved, false);
  assert.equal(legacySum.totalCorrect, 4);
  assert.equal(legacySum.totalQuestions, 12);
  assert.equal(legacySum.totalPct, 33);
  assert.equal(legacySum.doneSessions, 1);
  assert.equal(legacySum.isTuntas, false);
  assert.equal(legacySum.bySession["1"].bestPct, 100);
  assert.equal(legacySum.bySession["2"].done, false);

  const fullSaved = S.recordSkillSessionScore(
    S.recordSkillSessionScore(legacySaved, 2, 3, 4, allSessions),
    3, 2, 4, allSessions
  );
  const fullSum = S.summarizeSkillBabProgress(fullSaved, allSessions);
  assert.equal(fullSum.totalCorrect, 9);
  assert.equal(fullSum.totalQuestions, 12);
  assert.equal(fullSum.totalPct, 75);
  assert.equal(fullSum.doneSessions, 3);
  assert.equal(fullSum.isTuntas, true);
});

check("renderOptionBreakdownHtml menampilkan romaji & furigana untuk opsi Choukai bertipe string", () => {
  const html = S.renderOptionBreakdownHtml(
    {
      options: ["いいえ、IMCの 社員[しゃいん]です。", "はい、学生[がくせい]です。"],
      answer: 0,
      optionExplains: ["Bukan, karyawan IMC.", "Ya, mahasiswa."]
    },
    1,
    { clsPrefix: "opt-exp", showRomaji: true }
  );
  assert.ok(html.includes("<ruby>社員<rt>しゃいん</rt></ruby>"));
  assert.ok(html.includes("(Iie, IMC no shain desu.)"));
});

check("Choukai Desktop & Mobile merender opsi A/B/C/D dengan furigana penuh & romaji", () => {
  assert.ok(!appJs.includes("stripFuriganaMarkup(opt)"), "Desktop masih menyembunyikan furigana opsi");
  assert.ok(appJs.includes("jpFuriganaToRomaji(opt)"), "Desktop belum merender romaji opsi Choukai");
  assert.ok(!mobileJs.includes("stripFuriganaMarkup(opt)"), "Mobile masih menyembunyikan furigana opsi");
  assert.ok(mobileJs.includes("jpFuriganaToRomaji(opt)"), "Mobile belum merender romaji opsi Choukai");
});

console.log(`\n${passed} cek audio/Choukai lulus.`);
