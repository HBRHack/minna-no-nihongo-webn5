#!/usr/bin/env node
/**
 * Suite uji v67: Kana Town & Kuis Kanji N5
 * - Opsi pengecoh ketat dari pool/huruf terpilih (0 kebocoran)
 * - Pemisahan tegas mode ABCD vs Isian Murni vs Campur
 * - Normalizer input Kana Town (kana2rom / rom2kana / pair / audio)
 * - Mekanisme retry-until-mastered (2x benar beruntun setelah salah + batas maxRequeues)
 * - Kuis Kanji strict pool_first, length-bucketed distractors, & input grading
 * - Paritas wiring Desktop (app.js) & Mobile (mobile.js)
 *
 *   node tools/test-kana-kanji-quiz.mjs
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
vm.runInContext(fs.readFileSync(new URL("../web/data/kanji-n5-deck.js", import.meta.url), "utf8"), ctx);

const S = ctx.MNN_SHARED;
const townData = JSON.parse(fs.readFileSync(new URL("../web/data/kana-town-reading.json", import.meta.url), "utf8"));
const kotobaKanji = JSON.parse(fs.readFileSync(new URL("../web/data/kanji-kotoba-n5.json", import.meta.url), "utf8"));
const catalog = S.buildCombinedN5KanjiCatalog(ctx.MNN_N5_KANJI_DECK, kotobaKanji);

let passed = 0;
function check(name, fn) {
  fn();
  passed += 1;
  console.log(`  ok  ${name}`);
}

check("Kana Town: opsi pengecoh ketat hanya dari selectedPool (5, 3, 2, dan 1 huruf)", () => {
  const dists = townData.districts;
  const hira1 = dists.find((d) => d.id === "hira-1");
  const pool5 = hira1.items.slice(0, 5).map((it) => ({ ...it, _distGroup: hira1.group, _distId: hira1.id }));
  const allowed5R = new Set(pool5.map((x) => x.r));
  const allowed5K = new Set(pool5.map((x) => x.k));

  for (let i = 0; i < 50; i += 1) {
    const target = pool5[i % pool5.length];
    const qR = S.buildKanaTownQuestion(hira1, target, "kana2rom", dists, { selectedPool: pool5, answerFormat: "mcq" });
    assert.equal(qR.options.length, 4);
    assert.equal(qR.showMcq, true);
    assert.equal(qR.showInput, false);
    assert.ok(qR.options.every((o) => allowed5R.has(o)), `Bocor romaji di luar pool5: ${qR.options.join(",")}`);

    const qK = S.buildKanaTownQuestion(hira1, target, "rom2kana", dists, { selectedPool: pool5, answerFormat: "mcq" });
    assert.equal(qK.options.length, 4);
    assert.ok(qK.options.every((o) => allowed5K.has(o)), `Bocor kana di luar pool5: ${qK.options.join(",")}`);
  }

  // 3 huruf -> tepat 3 opsi ketat
  const pool3 = pool5.slice(0, 3);
  const allowed3R = new Set(pool3.map((x) => x.r));
  const q3 = S.buildKanaTownQuestion(hira1, pool3[0], "kana2rom", dists, { selectedPool: pool3, answerFormat: "mcq" });
  assert.equal(q3.options.length, 3);
  assert.ok(q3.options.every((o) => allowed3R.has(o)));

  // 2 huruf -> tepat 2 opsi ketat
  const pool2 = pool5.slice(0, 2);
  const allowed2R = new Set(pool2.map((x) => x.r));
  const q2 = S.buildKanaTownQuestion(hira1, pool2[0], "kana2rom", dists, { selectedPool: pool2, answerFormat: "mcq" });
  assert.equal(q2.options.length, 2);
  assert.ok(q2.options.every((o) => allowed2R.has(o)));

  // 1 huruf -> paksa mode Isian Murni
  const pool1 = pool5.slice(0, 1);
  const q1 = S.buildKanaTownQuestion(hira1, pool1[0], "kana2rom", dists, { selectedPool: pool1, answerFormat: "mcq" });
  assert.equal(q1.effectiveFormat, "input");
  assert.equal(q1.showInput, true);
  assert.equal(q1.showMcq, false);
});

check("Kana Town: pemisahan tegas ABCD vs Isian Murni vs Campur", () => {
  const dists = townData.districts;
  const hira1 = dists.find((d) => d.id === "hira-1");
  const pool = hira1.items.map((it) => ({ ...it, _distGroup: hira1.group, _distId: hira1.id }));

  const qMcq = S.buildKanaTownQuestion(hira1, pool[0], "kana2rom", dists, { selectedPool: pool, answerFormat: "mcq" });
  assert.equal(qMcq.showMcq, true);
  assert.equal(qMcq.showInput, false);

  const qInp = S.buildKanaTownQuestion(hira1, pool[0], "kana2rom", dists, { selectedPool: pool, answerFormat: "input" });
  assert.equal(qInp.showMcq, false);
  assert.equal(qInp.showInput, true);

  const qMix0 = S.buildKanaTownQuestion(hira1, pool[0], "kana2rom", dists, { selectedPool: pool, answerFormat: "mix", itemIdx: 0 });
  const qMix1 = S.buildKanaTownQuestion(hira1, pool[1], "kana2rom", dists, { selectedPool: pool, answerFormat: "mix", itemIdx: 1 });
  assert.equal(qMix0.effectiveFormat, "mcq");
  assert.equal(qMix1.effectiveFormat, "input");
  assert.notEqual(qMix0.showMcq, qMix0.showInput);
  assert.notEqual(qMix1.showMcq, qMix1.showInput);
});

check("isKanaTownInputMatch akurat untuk kana2rom, rom2kana (tolak Latin), pair, & audio", () => {
  const shi = { k: "し", r: "shi", altR: ["si"], pair: "シ" };
  assert.equal(S.isKanaTownInputMatch("shi", shi, "kana2rom"), true);
  assert.equal(S.isKanaTownInputMatch("si", shi, "kana2rom"), true);
  assert.equal(S.isKanaTownInputMatch("sa", shi, "kana2rom"), false);

  assert.equal(S.isKanaTownInputMatch("し", shi, "rom2kana"), true);
  assert.equal(S.isKanaTownInputMatch("shi", shi, "rom2kana"), false, "rom2kana harus menolak salinan Latin");

  assert.equal(S.isKanaTownInputMatch("シ", shi, "pair"), true);
  assert.equal(S.isKanaTownInputMatch("し", shi, "pair"), false, "pair harus pasangan aksara lawan");

  assert.equal(S.isKanaTownInputMatch("し", shi, "audio"), true);
  assert.equal(S.isKanaTownInputMatch("shi", shi, "audio"), true);
  assert.equal(S.isKanaTownInputMatch("シ", shi, "audio"), true);
  assert.equal(S.isKanaTownInputMatch("か", shi, "audio"), false);
});

check("evaluateMasteryRetry: salah -> requeue gap 2 -> benar ke-1 confirm gap 3 -> benar ke-2 graduated", () => {
  const map = {};
  // Benar pertama kali tanpa pernah salah -> langsung lolos
  const firstOk = S.evaluateMasteryRetry(map, "あ", true, { needClean: 2, maxRequeues: 5 });
  assert.equal(firstOk.shouldRequeue, false);
  assert.equal(firstOk.stage, "first_try_ok");

  // Salah pada item "い" -> requeue gap 2
  const w1 = S.evaluateMasteryRetry(map, "い", false, { needClean: 2, maxRequeues: 5 });
  assert.equal(w1.shouldRequeue, true);
  assert.equal(w1.gap, 2);
  assert.equal(w1.stage, "wrong_retry");

  // Benar 1x -> confirm_retry gap 3
  const c1 = S.evaluateMasteryRetry(map, "い", true, { needClean: 2, maxRequeues: 5 });
  assert.equal(c1.shouldRequeue, true);
  assert.equal(c1.gap, 3);
  assert.equal(c1.stage, "confirm_retry");
  assert.equal(c1.cleanCount, 1);

  // Salah lagi -> reset hitungan bersih ke 0
  const w2 = S.evaluateMasteryRetry(map, "い", false, { needClean: 2, maxRequeues: 5 });
  assert.equal(w2.shouldRequeue, true);
  assert.equal(w2.cleanCount, 0);

  // Benar 2x beruntun -> lulus matang!
  const c2 = S.evaluateMasteryRetry(map, "い", true, { needClean: 2, maxRequeues: 5 });
  assert.equal(c2.shouldRequeue, true);
  assert.equal(c2.stage, "confirm_retry");
  const grad = S.evaluateMasteryRetry(map, "い", true, { needClean: 2, maxRequeues: 5 });
  assert.equal(grad.shouldRequeue, false);
  assert.equal(grad.stage, "graduated");

  // Respects maxRequeues cap
  const capMap = {};
  let res = null;
  for (let i = 0; i < 4; i += 1) {
    res = S.evaluateMasteryRetry(capMap, "う", false, { needClean: 2, maxRequeues: 2 });
  }
  assert.equal(res.shouldRequeue, false);
  assert.equal(res.stage, "capped");
});

check("Kuis Kanji: pool_first ketat (Bab 1 Core, 3 manual, 1 manual -> input) & isN5KanjiQuizInputCorrect", () => {
  const bab1Core = S.filterN5KanjiQuizPool(catalog, { scope: "core", babFilter: 1 });
  assert.ok(bab1Core.length >= 4);
  const allowedMeanings = new Set(bab1Core.map((x) => x.arti));
  const deckBab1 = S.buildN5KanjiQuizDeck(bab1Core, catalog, "meaning", "all", {
    distractorMode: "pool_first",
    answerFormat: "mcq"
  });
  deckBab1.forEach((q) => {
    assert.equal(q.qFormat, "mcq");
    assert.equal(q.options.length, 4);
    assert.ok(q.options.every((o) => allowedMeanings.has(o)), `Pengecoh bocor di luar Bab 1: ${q.options.join(",")}`);
  });

  // 3 kanji pilihan manual -> tepat 3 opsi ketat
  const pick3 = bab1Core.slice(0, 3);
  const allowed3 = new Set(pick3.map((x) => x.arti));
  const deck3 = S.buildN5KanjiQuizDeck(pick3, catalog, "meaning", "all", {
    distractorMode: "pool_first",
    answerFormat: "mcq"
  });
  assert.equal(deck3[0].options.length, 3);
  assert.ok(deck3[0].options.every((o) => allowed3.has(o)));

  // 1 kanji pilihan manual -> paksa input murni
  const pick1 = bab1Core.slice(0, 1);
  const deck1 = S.buildN5KanjiQuizDeck(pick1, catalog, "meaning", "all", {
    distractorMode: "pool_first",
    answerFormat: "mcq"
  });
  assert.equal(deck1[0].qFormat, "input");

  // Mix format alternating mcq & input
  const deckMix = S.buildN5KanjiQuizDeck(bab1Core, catalog, "read", "4", {
    distractorMode: "pool_first",
    answerFormat: "mix"
  });
  assert.equal(deckMix[0].qFormat, "mcq");
  assert.equal(deckMix[1].qFormat, "input");

  // Grading isian bacaan (kana, romaji, okurigana dalam kurung) & arti
  const nich = { kanji: "日", on: "ニチ・ジツ", kun: "ひ・か", arti: "hari, matahari" };
  const readQ = { qType: "read", acceptedReadings: S.extractKanjiAcceptedReadings(nich), displayAnswer: "ニチ・ジツ / ひ・か" };
  assert.equal(S.isN5KanjiQuizInputCorrect(readQ, "にち"), true);
  assert.equal(S.isN5KanjiQuizInputCorrect(readQ, "nichi"), true);
  assert.equal(S.isN5KanjiQuizInputCorrect(readQ, "hi"), true);
  assert.equal(S.isN5KanjiQuizInputCorrect(readQ, "mizu"), false);

  const taberu = { kanji: "食", on: "ショク", kun: "た(べる)" };
  const taberuQ = { qType: "read", acceptedReadings: S.extractKanjiAcceptedReadings(taberu) };
  assert.equal(S.isN5KanjiQuizInputCorrect(taberuQ, "taberu"), true);
  assert.equal(S.isN5KanjiQuizInputCorrect(taberuQ, "たべる"), true);
  assert.equal(S.isN5KanjiQuizInputCorrect(taberuQ, "shoku"), true);

  const meanQ = { qType: "meaning", meaningRaw: "hari, matahari", displayAnswer: "hari, matahari" };
  assert.equal(S.isN5KanjiQuizInputCorrect(meanQ, "matahari"), true);
  assert.equal(S.isN5KanjiQuizInputCorrect(meanQ, "hari"), true);
  assert.equal(S.isN5KanjiQuizInputCorrect(meanQ, "kucing"), false);
});

check("Paritas wiring PC (app.js) & Mobile (mobile.js) untuk v67", () => {
  const appCode = readDesktopSrc();
  const mobCode = fs.readFileSync(new URL("../web/mobile/mobile.js", import.meta.url), "utf8");

  [appCode, mobCode].forEach((code, i) => {
    const label = i === 0 ? "app.js" : "mobile.js";
    assert.match(code, /selectedPool:\s*customInfo\.pool/, `${label} wajib meneruskan selectedPool`);
    assert.match(code, /isKanaTownInputMatch\(/, `${label} wajib memakai isKanaTownInputMatch`);
    assert.match(code, /evaluateMasteryRetry\(/, `${label} wajib memakai evaluateMasteryRetry`);
    assert.match(code, /isN5KanjiQuizInputCorrect\(/, `${label} wajib memakai isN5KanjiQuizInputCorrect`);
    assert.match(code, /distractorMode:\s*state\.kanjiQuizDistractorMode/, `${label} wajib meneruskan distractorMode`);
    assert.match(code, /answerFormat:\s*state\.kanjiQuizFormat/, `${label} wajib meneruskan answerFormat`);
    assert.match(code, /qObj\.showInput/, `${label} wajib memisahkan render showInput`);
  });

  assert.match(appCode, /id="btnTownRetryWrong"/);
  assert.match(appCode, /id="btnKanjiQuizRetryWrong"/);
  assert.match(mobCode, /id="btnMobTownRetryWrong"/);
  assert.match(mobCode, /id="btnMobKjRetryWrong"/);
});

check("Kana Town 32 baris Gojuuon terkategori + Layar Tes Fokus Anti-Clue (Desktop & Mobile)", () => {
  const dists = townData.districts;
  assert.equal(dists.length, 32, `Kana Town wajib tepat 32 blok Gojuuon, dapat ${dists.length}`);
  const byGrp = {};
  dists.forEach((d) => { byGrp[d.group] = (byGrp[d.group] || 0) + 1; });
  assert.deepEqual(byGrp, {
    hiragana: 10,
    katakana: 10,
    dakuten_hira: 5,
    dakuten_kata: 5,
    yoon: 1,
    lookalike: 1
  });
  ["hira-8", "kata-2", "kata-3", "kata-4", "dakuten-hira", "dakuten-kata"].forEach((oldId) => {
    assert.ok(!dists.some((d) => d.id === oldId), `Blok gabungan lama ${oldId} tidak boleh tersisa`);
  });

  const appCode = readDesktopSrc();
  const mobCode = fs.readFileSync(new URL("../web/mobile/mobile.js", import.meta.url), "utf8");
  for (const tok of [
    "townActive",
    "writerQuizActive",
    'id="btnTownStart"',
    'id="btnTownBackSetup"',
    'id="btnWriterStartQuiz"',
    'id="btnWriterBackSetup"',
    "town-cat-heading"
  ]) {
    assert.ok(appCode.includes(tok), `Desktop wajib memiliki ${tok}`);
  }
  for (const tok of [
    "townActive",
    "writerQuizActive",
    'id="btnMobTownStart"',
    'id="btnMobTownBackSetup"',
    'id="btnMobWriterStartQuiz"',
    'id="btnMobWriterBackSetup"',
    "m-town-cat-heading"
  ]) {
    assert.ok(mobCode.includes(tok), `Mobile wajib memiliki ${tok}`);
  }
});

check("Boot Loading Screen N5 (Desktop & Mobile) terpasang dengan progress bar & watchdog", () => {
  const deskHtml = fs.readFileSync(new URL("../web/index.html", import.meta.url), "utf8");
  const mobHtml = fs.readFileSync(new URL("../web/mobile/index.html", import.meta.url), "utf8");
  const deskApp = fs.readFileSync(new URL("../web/app.js", import.meta.url), "utf8");
  const mobApp = fs.readFileSync(new URL("../web/mobile/mobile.js", import.meta.url), "utf8");

  for (const [label, html] of [["web/index.html", deskHtml], ["web/mobile/index.html", mobHtml]]) {
    for (const tok of ['id="mnnBootLoader"', "__mnnLoadStep", "__mnnHideBootLoader", 'id="mnnBootRetry"']) {
      assert.ok(html.includes(tok), `${label} wajib memuat ${tok}`);
    }
  }
  assert.ok(deskApp.includes("__mnnHideBootLoader()"), "web/app.js wajib memanggil __mnnHideBootLoader()");
  assert.ok(mobApp.includes("__mnnHideBootLoader()"), "web/mobile/mobile.js wajib memanggil __mnnHideBootLoader()");
});

check("Kelengkapan akhir N5: Fondasi 11 pilar (5 kategori + jembatan N4) + Referensi 26 topik (260 soal unik valid)", () => {
  const dataCtx = { window: {} };
  vm.createContext(dataCtx);
  vm.runInContext(fs.readFileSync(new URL("../web/data/fondasi-dasar.js", import.meta.url), "utf8"), dataCtx);
  vm.runInContext(fs.readFileSync(new URL("../web/data/referensi-minna.js", import.meta.url), "utf8"), dataCtx);

  const fd = dataCtx.window.MNN_FONDASI;
  assert.equal(fd.sections.length, 11, "Fondasi wajib 11 pilar (Bab 0 + Kit Kalimat + Perubahan + 5W1H + Angka/Satuan + Jembatan N4)");
  assert.ok(Array.isArray(fd.categories) && fd.categories.length === 5, "Fondasi wajib 5 kategori tab");
  const validCatIds = new Set(fd.categories.map((c) => c.id));
  fd.sections.forEach((s) => {
    assert.ok(validCatIds.has(s.category), `Pilar ${s.id} category '${s.category}' tidak valid`);
  });
  const secIds = new Set(fd.sections.map((s) => s.id));
  ["fondasi-transforms", "fondasi-5w1h", "fondasi-counters", "fondasi-bridge-n4"].forEach((id) => {
    assert.ok(secIds.has(id), `Pilar Fondasi ${id} wajib ada`);
  });
  const trRaw = JSON.stringify(fd.sections.find((s) => s.id === "fondasi-transforms"));
  ["ませんでした", "くなかった", "じゃありませんでした", "なかった"].forEach((pat) => {
    assert.ok(trRaw.includes(pat), `Matriks negatif lampau wajib memuat ${pat}`);
  });
  const appCode = readDesktopSrc();
  const mobCode = fs.readFileSync(new URL("../web/mobile/mobile.js", import.meta.url), "utf8");
  assert.match(appCode, /data-fdcat=/);
  assert.match(mobCode, /data-mfdcat=/);
  assert.match(appCode, /data-refgroup=/);
  assert.match(mobCode, /data-mrefgroup=/);
  const mobHtml = fs.readFileSync(new URL("../web/mobile/index.html", import.meta.url), "utf8");
  assert.match(mobHtml, /data-mtab="fondasi"/, "Mobile main tabbar wajib memuat tab Fondasi");
  fd.sections.forEach((sec) => {
    assert.ok(sec.id && sec.why && sec.analogy && sec.microChunk, `Pilar ${sec.id} kurang 5-step fields`);
    assert.ok(Array.isArray(sec.nonExamples) && sec.nonExamples.length >= 2, `Pilar ${sec.id} butuh >= 2 nonExamples`);
    assert.ok(Array.isArray(sec.miniCheck) && sec.miniCheck.length >= 2, `Pilar ${sec.id} butuh >= 2 miniCheck`);
    sec.miniCheck.forEach((mc) => {
      assert.ok(Number.isInteger(mc.answer) && mc.answer >= 0 && mc.answer < mc.options.length, `miniCheck ${mc.id} answer invalid`);
    });
  });

  const refs = dataCtx.window.MNN_REFERENCES;
  assert.equal(refs.length, 26, "Referensi Minna I wajib 26 topik lengkap");
  const pronoRef = refs.find((r) => r.id === "pronomina_kosoado");
  const pronoBlob = JSON.stringify(pronoRef.groups);
  ["わたしの", "わたしの もの", "だれの", "じぶんで"].forEach((must) => {
    assert.ok(pronoBlob.includes(must), `pronomina_kosoado wajib memuat kepemilikan/refleksif: ${must}`);
  });
  ["pronomina_kosoado", "konjungsi_n5", "imbuhan_dasar_n5", "antonim_doushi", "sinonim_n5"].forEach((reqId) => {
    const found = refs.find((r) => r.id === reqId);
    assert.ok(found, `Topik referensi baru ${reqId} wajib ada`);
    assert.equal(found.questions.length, 10, `Topik ${reqId} wajib tepat 10 soal`);
    assert.ok(found.questions.every((q) => q.type === "mcq"), `Semua soal ${reqId} wajib bertipe mcq`);
    assert.ok(appCode.includes(`"${reqId}"`), `app.js REF_GROUPS wajib mendaftarkan ${reqId}`);
    assert.ok(mobCode.includes(`"${reqId}"`), `mobile.js REF_GROUPS wajib mendaftarkan ${reqId}`);
  });
  const seenRefIds = new Set();
  const seenQIds = new Set();
  refs.forEach((ref) => {
    assert.ok(ref.id && !seenRefIds.has(ref.id), `Ref id kosong/duplikat: ${ref.id}`);
    seenRefIds.add(ref.id);
    assert.ok(Array.isArray(ref.groups) && ref.groups.length > 0, `Ref ${ref.id} groups kosong`);
    assert.equal(ref.questions.length, 10, `Ref ${ref.id} wajib tepat 10 soal`);
    ref.questions.forEach((q) => {
      assert.ok(q.id && !seenQIds.has(q.id), `Question id kosong/duplikat: ${q.id}`);
      seenQIds.add(q.id);
      if (q.type === "mcq") {
        assert.equal(q.options.length, 4, `MCQ ${q.id} wajib 4 opsi`);
        assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer <= 3, `MCQ ${q.id} answer invalid`);
      }
    });
  });
});

console.log(`ALL PASSED (${passed} checks)`);
