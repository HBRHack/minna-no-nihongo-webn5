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

const appJs = fs.readFileSync(new URL("../web/app.js", import.meta.url), "utf8");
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

check("Seluruh 400 opsi Choukai Bab 1–25 menghasilkan romaji bersih tanpa sisa kana/kanji", () => {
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
    assert.ok(ch && Array.isArray(ch.questions));
    for (const q of ch.questions) {
      for (const opt of q.options) {
        const rom = S.jpFuriganaToRomaji(opt);
        assert.ok(rom && rom.length > 0, `Romaji kosong untuk ${q.id}: ${opt}`);
        assert.equal(/[\u3040-\u30ff\u4e00-\u9faf]/.test(rom), false, `Sisa huruf Jepang di ${q.id}: ${rom}`);
        totalOpts += 1;
      }
    }
  }
  assert.equal(totalOpts, 400);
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
