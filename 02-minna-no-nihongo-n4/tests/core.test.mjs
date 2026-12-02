import assert from "node:assert/strict";
import test from "node:test";
import { BAB_RANGE, DESKTOP_ONLY_FEATURES, MOBILE_ALLOWED_TABS, N5_PREREQ_URL, STORAGE_KEYS } from "../web/core/config.js";
import { acceptN5Prereq, hasAcceptedN5Prereq } from "../web/core/prereq-gate.js";
import {
  canSwitchToDesktop,
  detectDeviceProfile,
  isMobileTabAllowed,
  resolveDesktopEntryRedirect
} from "../web/core/device.js";
import { filterTestablePool, isEdition2Item, isLegacyOnlyItem, isTestableItem } from "../web/core/edition.js";
import { editionBadgeHtml, renderFuriganaHtml, stripFuriganaForTts } from "../web/core/furigana.js";
import {
  CHAPTER_FILTER_MODES,
  N4_CONJUGATION_LABS,
  filterAndSortChapters,
  getLabByBab,
  getNextRecommendedChapter,
  isChapterMastered
} from "../web/core/navigation-lab.js";
import {
  MAX_FLASHCARD_REQUEUE,
  buildKanjiQuizQuestions,
  buildKotobaQuizQuestions,
  clampKotobaQuizCount,
  createFlashcardSession,
  gradeFlashcard,
  isRecallAnswerCorrect,
  norm
} from "../web/core/study-engines.js";
import {
  KAIWA_TIMING,
  computeSafetyTimeoutMs,
  extractKaiwaTtsText,
  resolveJapaneseVoice
} from "../web/core/voice-router.js";
import {
  createEmptyProfile,
  generateProfileId,
  loadPrefs,
  loadProfileStore,
  persistPrefs,
  persistProfileStore,
  recordKanjiWriteProgress,
  recordProfileHistory,
  sanitizeFinalSetup,
  upsertBestScore,
  validateImportPayload
} from "../web/core/store.js";
import { shuffleOptionsAndRemapAnswer } from "../web/core/final-exam.js";
import {
  buildConjugationDrillPool,
  buildConjugationDrillQuestion,
  buildKanjiDrillQuestion,
  buildLoopedDeck,
  filterKotobaPool,
  queueRequeueItem,
  sanitizeLoopTarget
} from "../web/core/drill-engine.js";
import { getQuestionQuickAnswer, renderOptionBreakdownHtml } from "../web/core/question-explain.js";

function createMemoryStorage() {
  const map = new Map();
  return {
    _map: map,
    getItem(k) {
      return map.has(k) ? map.get(k) : null;
    },
    setItem(k, v) {
      map.set(k, String(v));
    },
    removeItem(k) {
      map.delete(k);
    }
  };
}

test("Store & Profile happy path: namespace terisolasi mnn_n4_*, ID unik, & upsertBestScore", () => {
  const storage = createMemoryStorage();
  storage.setItem("mnn_profiles_v3", JSON.stringify({ activeId: "n5", profiles: { n5: { name: "N5" } } }));

  const store = loadProfileStore(storage);
  assert.equal(store.activeId, "default");
  assert.equal(store.profiles.default.name, "Belajar N4");
  assert.ok(storage.getItem(STORAGE_KEYS.PROFILES), "Harus menulis ke mnn_n4_profiles_v1");

  const ids = new Set(Array.from({ length: 50 }, () => generateProfileId()));
  assert.equal(ids.size, 50, "Semua ID profil baru harus unik");

  const prefs = loadPrefs(storage);
  assert.equal(prefs.readingAid, "furigana");
  assert.equal(prefs.includeLegacyEdition, false);

  prefs.readingAid = "kanji_only";
  const savePrefRes = persistPrefs(storage, prefs);
  assert.equal(savePrefRes.ok, true);
  assert.equal(loadPrefs(storage).readingAid, "kanji_only");

  const first = upsertBestScore(null, 18, 20);
  assert.deepEqual(first, { correct: 18, total: 20, bestPct: 90, attempts: 1 });
  const lower = upsertBestScore(first, 12, 20);
  assert.deepEqual(lower, { correct: 18, total: 20, bestPct: 90, attempts: 2 });
  const higher = upsertBestScore(lower, 19, 20);
  assert.deepEqual(higher, { correct: 19, total: 20, bestPct: 95, attempts: 3 });

  const clamped = sanitizeFinalSetup({ selectedBabs: [1, 26, 50, 99], quotaPerBab: 25, totalDesired: 999, perQSeconds: 2 });
  assert.deepEqual(clamped.selectedBabs, [BAB_RANGE.MIN, BAB_RANGE.MAX]);
  assert.equal(clamped.quotaPerBab, 10);
  assert.equal(clamped.totalDesired, 20);
  assert.equal(clamped.perQSeconds, 5);
});

test("Store error path: QuotaExceededError dan validasi Import JSON ketat", () => {
  const fullStorage = {
    getItem: () => null,
    setItem: () => {
      const err = new Error("Storage quota exceeded");
      err.name = "QuotaExceededError";
      throw err;
    }
  };

  const res = persistProfileStore(fullStorage, { activeId: "default", profiles: {} });
  assert.equal(res.ok, false);
  assert.equal(res.errorCode, "QUOTA_EXCEEDED");
  assert.match(res.message, /Backup JSON/i);

  assert.equal(validateImportPayload(null).ok, false);
  assert.equal(validateImportPayload("invalid").ok, false);
  assert.equal(validateImportPayload({ profile: { chapters: [] } }).ok, false);
  assert.equal(validateImportPayload({ profile: { chapters: {}, wrongBank: "bad" } }).ok, false);

  const valid = validateImportPayload({
    app: "Minna no Nihongo II Studio",
    version: 1,
    profile: { id: "p_1", name: "Budi N4", chapters: { 26: { correct: 90, total: 100, bestPct: 90, attempts: 1 } } },
    prefs: { readingAid: "romaji", includeLegacyEdition: false }
  });
  assert.equal(valid.ok, true);
  assert.equal(valid.profile.name, "Budi N4");
  assert.equal(valid.prefs.readingAid, "romaji");
  assert.equal(valid.prefs.includeLegacyEdition, false);
});

test("Edition 2 Policy: Wajib Edisi 2; materi khusus Edisi 1 hanya referensi kecuali ditrigger", () => {
  const pool = [
    { id: "q-ed2-only", ed: [2] },
    { id: "q-both", ed: [1, 2] },
    { id: "q-ed1-ref", ed: [1] },
    { id: "q-ed1-flag", ed: [1, 2], legacyOnly: true },
    { id: "q-untagged" }
  ];

  assert.equal(isEdition2Item(pool[0]), true);
  assert.equal(isLegacyOnlyItem(pool[2]), true);
  assert.equal(isLegacyOnlyItem(pool[3]), true);
  assert.equal(isTestableItem(pool[4], true), false, "Item tanpa tag ed wajib ditolak (fail-closed)");

  const defaultIds = filterTestablePool(pool).map((x) => x.id);
  assert.deepEqual(defaultIds, ["q-ed2-only", "q-both"]);

  const withLegacyIds = filterTestablePool(pool, { includeLegacyEdition: true }).map((x) => x.id);
  assert.deepEqual(withLegacyIds, ["q-ed2-only", "q-both", "q-ed1-ref", "q-ed1-flag"]);

  assert.match(editionBadgeHtml(pool[0]), /Ed\. 2/);
  assert.match(editionBadgeHtml(pool[2]), /Ref\. Ed\. 1/);
  assert.equal(editionBadgeHtml(pool[1]), "");
});

test("Furigana & TTS: dukung sintaks N5 v30 漢字[かな] + {漢字|かな}, XSS-safe & strip sebelum speech", () => {
  const rendered = renderFuriganaHtml('日本語[にほんご]と {東京|とうきょう}<img src=x onerror="alert(1)">');
  assert.equal(
    rendered,
    "<ruby>日本語<rt>にほんご</rt></ruby>と <ruby>東京<rt>とうきょう</rt></ruby>&lt;img src=x onerror=&quot;alert(1)&quot;&gt;"
  );

  const cleanTts = stripFuriganaForTts("学校[がっこう]へ {行|い}きます。<ruby>先生<rt>せんせい</rt></ruby>");
  assert.equal(cleanTts, "学校へ 行きます。先生");
});

test("Device Routing & Strict /mobile/ Policy: Hard-Phone wajib /mobile/, Tablet/PC 2 mode, & limitasi 6 tab", () => {
  const iphone = detectDeviceProfile({
    userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148",
    isCoarse: true,
    screenWidth: 390,
    screenHeight: 844
  });
  assert.equal(iphone.isHardPhone, true);
  assert.equal(iphone.isIos, true);
  assert.equal(canSwitchToDesktop(iphone), false);
  assert.deepEqual(
    resolveDesktopEntryRedirect({ device: iphone, search: "?mode=desktop", storedMode: "desktop" }),
    { redirect: "./mobile/", saveMode: "mobile" },
    "HP tetap dipaksa ke /mobile/ meski Desktop Site atau ?mode=desktop aktif"
  );

  const coarseSmallPhone = detectDeviceProfile({
    userAgent: "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36", // e.g. Android Desktop Site
    isCoarse: true,
    screenWidth: 412,
    screenHeight: 915
  });
  assert.equal(coarseSmallPhone.isHardPhone, true);
  assert.equal(canSwitchToDesktop(coarseSmallPhone), false);

  const ipad = detectDeviceProfile({
    userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)",
    maxTouchPoints: 5,
    isCoarse: true,
    screenWidth: 820,
    screenHeight: 1180
  });
  assert.equal(ipad.isHardPhone, false);
  assert.equal(ipad.isTablet, true);
  assert.equal(canSwitchToDesktop(ipad), true);
  assert.deepEqual(resolveDesktopEntryRedirect({ device: ipad }), { redirect: "./mobile/", saveMode: null });
  assert.deepEqual(
    resolveDesktopEntryRedirect({ device: ipad, search: "?mode=desktop" }),
    { redirect: null, saveMode: "desktop" }
  );

  const desktop = detectDeviceProfile({
    userAgent: "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/128.0.0.0 Safari/537.36",
    isCoarse: false,
    screenWidth: 1920,
    screenHeight: 1080
  });
  assert.equal(desktop.isHardPhone, false);
  assert.equal(desktop.isTablet, false);
  assert.deepEqual(resolveDesktopEntryRedirect({ device: desktop }), { redirect: null, saveMode: null });
  assert.deepEqual(
    resolveDesktopEntryRedirect({ device: desktop, search: "?mode=mobile" }),
    { redirect: "./mobile/", saveMode: "mobile" }
  );

  for (const tab of MOBILE_ALLOWED_TABS) {
    assert.equal(isMobileTabAllowed(tab), true);
  }
  for (const feat of DESKTOP_ONLY_FEATURES) {
    assert.equal(isMobileTabAllowed(feat), false, `Fitur berat ${feat} wajib dibatasi dari /mobile/`);
  }
});

test("N5 Prerequisite Gate: tampil sekali saja di awal & mengarah ke minna-no-nihongo-n5.netlify.app", () => {
  const storage = createMemoryStorage();
  assert.equal(N5_PREREQ_URL, "https://minna-no-nihongo-n5.netlify.app");
  assert.equal(hasAcceptedN5Prereq(storage), false);

  const res = acceptN5Prereq(storage);
  assert.equal(res.ok, true);
  assert.equal(storage.getItem(STORAGE_KEYS.PREREQ_ACK), "1");
  assert.equal(hasAcceptedN5Prereq(storage), true);
});

test("Furigana Parser lanjutan: tahan XSS bersarang di dalam {Kanji|kana} & kutip tunggal/ganda", () => {
  const nested = renderFuriganaHtml('{<b>漢字</b>|<script>alert(1)</script>}と "tes" \'ok\'');
  assert.equal(
    nested,
    "<ruby>&lt;b&gt;漢字&lt;/b&gt;<rt>&lt;script&gt;alert(1)&lt;/script&gt;</rt></ruby>と &quot;tes&quot; &#39;ok&#39;"
  );
  assert.equal(nested.includes("<script>"), false);
  assert.equal(nested.includes("<b>"), false);
});

test("Peta Bab 26–50 & Lab Konjugasi N4: filter blok, threshold >=80%, rekomendasi, & 7 lab lengkap", () => {
  assert.deepEqual(CHAPTER_FILTER_MODES, ["all", "26-37", "38-50", "done", "todo"]);

  const mods = Array.from({ length: BAB_RANGE.TOTAL }, (_, i) => ({
    num: BAB_RANGE.MIN + i,
    title: `Bab ${BAB_RANGE.MIN + i}`
  }));
  const scores = {
    26: { bestPct: 80 },
    27: { bestPct: 79 },
    40: { bestPct: 95 },
    50: { bestPct: 100 }
  };

  assert.equal(isChapterMastered(scores, 26), true);
  assert.equal(isChapterMastered(scores, 27), false, "Batas tuntas wajib >= 80%");
  assert.equal(filterAndSortChapters(mods, { filter: "all", chapterScores: scores }).length, 25);
  assert.equal(filterAndSortChapters(mods, { filter: "26-37", chapterScores: scores }).length, 12);
  assert.equal(filterAndSortChapters(mods, { filter: "38-50", chapterScores: scores }).length, 13);
  assert.deepEqual(
    filterAndSortChapters(mods, { filter: "done", chapterScores: scores }).map((m) => m.num),
    [26, 40, 50]
  );

  const todoFirst = filterAndSortChapters(mods, {
    filter: "all",
    sort: "todo_first",
    chapterScores: scores
  }).map((m) => m.num);
  assert.deepEqual(todoFirst.slice(-3), [26, 40, 50], "Bab yang sudah tuntas harus berada di urutan akhir");
  assert.equal(todoFirst[0], 28, "Bab belum dicoba harus muncul lebih dulu daripada yang sudah ada skor <80%");

  const nextAfter25 = getNextRecommendedChapter(mods, scores, 25);
  assert.equal(nextAfter25?.num, 27, "Harus melewati Bab 26 (80%) menuju Bab 27 (79%)");

  assert.equal(N4_CONJUGATION_LABS.length, 7);
  for (const bab of [27, 31, 33, 35, 37, 48, 49, 50]) {
    const lab = getLabByBab(bab);
    assert.ok(lab, `Bab ${bab} wajib memiliki Lab Konjugasi N4`);
    assert.ok(lab.items.length >= 8, `Lab Bab ${bab} minimal 8 kata kerja`);
    for (const item of lab.items) {
      assert.ok(Array.isArray(item.derived) && item.derived.length >= 2);
      assert.ok(stripFuriganaForTts(item.targetForm).length > 0);
    }
  }
});

test("Kotoba Flashcard & Kuis Engine: norm(), batas auto-requeue maks 2x, kuota 1..50, & isolasi Ref Ed. 1", () => {
  assert.equal(norm("  Shinkansen! "), "shinkansen");
  assert.equal(norm("とどきます。"), "とどきます");

  const cards = [
    { id: "k26_1", bab: 26, ed: [1, 2], kana: "みます［～を］", kanji: "見[み]ます", romaji: "mimasu", arti: "melihat" },
    { id: "k26_2", bab: 26, ed: [2], kana: "チャレンジします", kanji: "", romaji: "charenji shimasu", arti: "mencoba tantangan baru" },
    { id: "k26_3", bab: 26, ed: [1, 2], kana: "おきます", kanji: "起[お]きます", romaji: "okimasu", arti: "bangun" },
    { id: "k26_4", bab: 26, ed: [1, 2], kana: "ねます", kanji: "寝[ね]ます", romaji: "nemasu", arti: "tidur" },
    { id: "k26_ed1", bab: 26, ed: [1], legacyOnly: true, kana: "ワープロ", kanji: "", romaji: "waapuro", arti: "pengolah kata (Ref. Ed. 1)" }
  ];

  assert.equal(isRecallAnswerCorrect(cards[0], "みます。"), true);
  assert.equal(isRecallAnswerCorrect(cards[0], "見ます"), true);
  assert.equal(isRecallAnswerCorrect(cards[0], "MIMASU!"), true);
  assert.equal(isRecallAnswerCorrect(cards[0], "たべます"), false);

  assert.equal(clampKotobaQuizCount(0), 1);
  assert.equal(clampKotobaQuizCount(-10), 1);
  assert.equal(clampKotobaQuizCount(25), 25);
  assert.equal(clampKotobaQuizCount(120), 50);

  let sess = createFlashcardSession(cards, { waveSize: "all", includeLegacyEdition: false });
  assert.equal(sess.queue.length, 4, "Item legacyOnly wajib dikecualikan secara default");
  const firstId = sess.queue[0].id;
  sess = gradeFlashcard(sess, false); // requeue #1
  assert.equal(sess.requeueCounts[firstId], 1);
  assert.equal(sess.queue.length, 5);
  // Paksa lewat sampai ketemu ulang ke-2 dan ke-3 untuk kartu yang sama:
  let guard = 0;
  while (!sess.finished && guard < 20) {
    guard++;
    const cur = sess.queue[sess.cursor];
    sess = gradeFlashcard(sess, cur.id !== firstId ? true : false);
  }
  assert.equal(sess.requeueCounts[firstId], MAX_FLASHCARD_REQUEUE, "Maksimal auto-requeue tepat 2 kali");

  const defaultQuiz = buildKotobaQuizQuestions(cards, { count: 10, mode: "mixed", includeLegacyEdition: false });
  assert.equal(defaultQuiz.length, 4);
  assert.equal(defaultQuiz.some((q) => q.card.id === "k26_ed1"), false);

  const legacyQuiz = buildKotobaQuizQuestions(cards, { count: 10, mode: "mcq", includeLegacyEdition: true });
  assert.equal(legacyQuiz.length, 5);

  const kanjiQs = buildKanjiQuizQuestions(
    [
      { id: "c1", bab: 26, ed: [1, 2], kanji: "届", on: "トド", kun: "とど(く)", arti: "sampai" },
      { id: "c2", bab: 26, ed: [1, 2], kanji: "貯", on: "チョ", kun: "", arti: "menabung" },
      { id: "c3", bab: 26, ed: [1, 2], kanji: "太", on: "タイ", kun: "ふと(る)", arti: "gemuk" },
      { id: "c4", bab: 26, ed: [1, 2], kanji: "慣", on: "カン", kun: "な(れる)", arti: "terbiasa" }
    ],
    { count: 10 }
  );
  assert.equal(kanjiQs.length, 4);
});

test("Voice Router & TTS Cleanup: prioritas tts field, 3-Layer Tier resolution, swapGender, & safety timeout", () => {
  assert.equal(KAIWA_TIMING.LISTEN_REPEAT_PAUSE_MS, 4000);
  assert.equal(KAIWA_TIMING.MUTED_GENDER_SILENCE_MS, 2600);

  assert.equal(
    extractKaiwaTtsText({
      jp: "第[だい]26課[か]、会話[かいわ]。",
      tts: "だいにじゅうろっか、<ruby>会話<rt>かいわ</rt></ruby>。"
    }),
    "だいにじゅうろっか、会話。"
  );
  assert.equal(extractKaiwaTtsText({ jp: "{今日|きょう}は 休[やす]みです。" }), "今日は 休みです。");

  assert.equal(computeSafetyTimeoutMs("あ", 1.0), 15000);
  assert.equal(computeSafetyTimeoutMs("あ".repeat(1000), 0.6), 45000);

  // Tier 1: named voices & slot fallback
  const namedVoices = [
    { name: "Microsoft Ichiro - Japanese", voiceURI: "ichiro", lang: "ja-JP" },
    { name: "Microsoft Haruka - Japanese", voiceURI: "haruka", lang: "ja-JP" }
  ];
  const m0 = resolveJapaneseVoice(namedVoices, { gender: "male", slot: 0 });
  const m1 = resolveJapaneseVoice(namedVoices, { gender: "male", slot: 1 });
  const f0 = resolveJapaneseVoice(namedVoices, { gender: "female", slot: 0 });
  assert.equal(m0.tier, 1);
  assert.equal(m0.voice.voiceURI, "ichiro");
  assert.equal(m1.pitch, 0.82);
  assert.equal(f0.voice.voiceURI, "haruka");

  // Swap gender
  const swapped = resolveJapaneseVoice(namedVoices, { gender: "male", swapGender: true });
  assert.equal(swapped.voice.voiceURI, "haruka");

  // Manual override
  const manual = resolveJapaneseVoice(namedVoices, { gender: "male", manualMaleURI: "haruka" });
  assert.equal(manual.voice.voiceURI, "haruka");

  // Tier 2: generic multi ja-JP voices
  const genericDual = [
    { name: "Japanese Voice A", voiceURI: "jp-a", lang: "ja-JP" },
    { name: "Google 日本語", voiceURI: "google-jp", lang: "ja-JP" }
  ];
  const gMale = resolveJapaneseVoice(genericDual, { gender: "male" });
  const gFemale = resolveJapaneseVoice(genericDual, { gender: "female" });
  assert.equal(gMale.tier, 2);
  assert.equal(gFemale.tier, 2);
  assert.notEqual(gMale.voice.voiceURI, gFemale.voice.voiceURI);

  // Tier 3: empty/single fallback pitch
  const emptyM0 = resolveJapaneseVoice([], { gender: "male", slot: 0 });
  const emptyM1 = resolveJapaneseVoice([], { gender: "male", slot: 1 });
  const emptyF0 = resolveJapaneseVoice([], { gender: "female", slot: 0 });
  assert.equal(emptyM0.tier, 3);
  assert.equal(emptyM0.pitch, 0.85);
  assert.equal(emptyM1.pitch, 0.72);
  assert.equal(emptyF0.pitch, 1.12);
});

test("Isu 08 & 11: Unseen-First Chapter Sampling, Final Exam Validation/Allocation, & Backup JSON v1 Strict Import", async () => {
  const {
    allocateFinalExamCounts,
    buildFinalExamQuestions,
    buildProfileBackupJson,
    sampleChapterQuizQuestions,
    validateFinalSetup
  } = await import("../web/core/final-exam.js");
  const { createEmptyProfile, defaultPrefs, validateImportPayload } = await import("../web/core/store.js");

  // 1. Unseen-First Sampling + option remapping
  const mockPool = [
    { id: "q26-001", options: [{ jp: "A" }, { jp: "B" }, { jp: "C" }, { jp: "D" }], answer: 1, ed: [2] },
    { id: "q26-002", options: [{ jp: "E" }, { jp: "F" }, { jp: "G" }, { jp: "H" }], answer: 2, ed: [2] },
    { id: "q26-003", options: [{ jp: "I" }, { jp: "J" }, { jp: "K" }, { jp: "L" }], answer: 0, ed: [2] },
    { id: "q26-004", options: [{ jp: "M" }, { jp: "N" }, { jp: "O" }, { jp: "P" }], answer: 3, ed: [2] }
  ];
  const sampleFirst = sampleChapterQuizQuestions(mockPool, ["q26-001", "q26-003"], 2, { shuffleOptions: true });
  assert.deepEqual(
    sampleFirst.map((q) => q.id).sort(),
    ["q26-002", "q26-004"],
    "Unseen-first harus memilih soal yang belum dilihat sebelum mengulang soal lama"
  );
  // Check backfill when count exceeds unseen
  const sampleBackfill = sampleChapterQuizQuestions(mockPool, ["q26-001", "q26-003"], 3);
  assert.equal(sampleBackfill.length, 3);
  assert.ok(sampleBackfill.some((q) => q.id === "q26-002") && sampleBackfill.some((q) => q.id === "q26-004"));
  // Verify correct option text stays consistent with remapped .answer
  const q1Out = sampleChapterQuizQuestions([mockPool[0]], [], 1)[0];
  assert.equal(q1Out.options[q1Out.answer].jp, "B");

  // 2. Final Exam validation boundaries
  assert.equal(validateFinalSetup({ selectedBabs: [], syncMode: "quota", quotaPerBab: 2, totalDesired: 0, timerMode: "none", correctionMode: "drill" }).ok, false);
  assert.equal(validateFinalSetup({ selectedBabs: [25], syncMode: "quota", quotaPerBab: 2, totalDesired: 2, timerMode: "none", correctionMode: "drill" }).ok, false);
  assert.equal(validateFinalSetup({ selectedBabs: [26, 27], syncMode: "quota", quotaPerBab: 11, totalDesired: 22, timerMode: "none", correctionMode: "drill" }).ok, false);
  assert.equal(validateFinalSetup({ selectedBabs: [26, 27], syncMode: "custom_total", totalInput: "21", timerMode: "none", correctionMode: "drill" }).ok, false);
  assert.equal(validateFinalSetup({ selectedBabs: [26], syncMode: "quota", quotaPerBab: 2, totalDesired: 2, timerMode: "per_q", perQSecondsInput: "4", correctionMode: "end" }).ok, false);

  const valid25 = validateFinalSetup({
    selectedBabs: Array.from({ length: 25 }, (_, i) => 26 + i),
    syncMode: "quota",
    quotaInput: "10",
    timerMode: "total_60",
    correctionMode: "end"
  });
  assert.equal(valid25.ok, true);
  assert.equal(valid25.normalized.totalDesired, 250);

  // 3. Final Exam allocation (max 10/bab & Ed.2 policy respected)
  const fakePools = {
    26: Array.from({ length: 12 }, (_, i) => ({ id: `f26-${i}`, ed: [2], options: [{ jp: "X" }, { jp: "Y" }], answer: 0 })),
    27: Array.from({ length: 12 }, (_, i) => ({ id: `f27-${i}`, ed: i < 4 ? [1] : [2], legacyOnly: i < 4, options: [{ jp: "X" }, { jp: "Y" }], answer: 0 })),
    28: Array.from({ length: 15 }, (_, i) => ({ id: `f28-${i}`, ed: [2], options: [{ jp: "X" }, { jp: "Y" }], answer: 0 }))
  };
  const allocDefault = allocateFinalExamCounts([26, 27, 28], 25, fakePools, { includeLegacyEdition: false });
  assert.equal(allocDefault[26] <= 10 && allocDefault[27] <= 8 && allocDefault[28] <= 10, true);
  assert.equal(allocDefault[26] + allocDefault[27] + allocDefault[28], 25);

  const built = buildFinalExamQuestions([26, 27], 15, fakePools, { includeLegacyEdition: false });
  assert.equal(built.length, 15);
  assert.ok(built.every((q) => !q.legacyOnly && (q.bab === 26 || q.bab === 27)));

  // 4. Export Backup JSON v1 -> validateImportPayload round-trip & invalid rejection
  const prof = createEmptyProfile("p_test", "Tester N4", "teman");
  prof.chapters["26"] = { correct: 9, total: 10, bestPct: 90, attempts: 1 };
  prof.seenBankIds["26"] = ["b26-001", "b26-002"];
  const backup = buildProfileBackupJson(prof, defaultPrefs());
  assert.equal(backup.app, "Minna no Nihongo II Studio");
  assert.equal(backup.version, 1);

  const roundTrip = validateImportPayload(backup);
  assert.equal(roundTrip.ok, true);
  assert.equal(roundTrip.profile.chapters["26"].bestPct, 90);
  assert.deepEqual(roundTrip.profile.seenBankIds["26"], ["b26-001", "b26-002"]);

  assert.equal(validateImportPayload(null).ok, false);
  assert.equal(validateImportPayload({ profile: { chapters: "broken" } }).ok, false);
  assert.equal(validateImportPayload({ profile: { chapters: {}, seenBankIds: [] } }).ok, false);
});

test("N5 Parity Updates: Quiz <=25 Cap, Final Exam Live Notes, Kaiwa Intro CD Pref, & Referensi + Persiapan ke Jepang", async () => {
  const fs = await import("node:fs");
  const vm = await import("node:vm");
  const { fileURLToPath } = await import("node:url");
  const {
    buildFinalDistributionNote,
    clampChapterQuizCount,
    sampleChapterQuizQuestions,
    validateFinalSetup
  } = await import("../web/core/final-exam.js");
  const { defaultPrefs, sanitizePrefs } = await import("../web/core/store.js");

  // 1. Kuis per bab wajib maksimal 25 soal (tidak boleh 50/100)
  assert.equal(clampChapterQuizCount(15), 15);
  assert.equal(clampChapterQuizCount(25), 25);
  assert.equal(clampChapterQuizCount(50), 25);
  assert.equal(clampChapterQuizCount(100), 25);

  const bigPool = Array.from({ length: 60 }, (_, i) => ({
    id: `q-${i + 1}`,
    ed: [2],
    options: [{ jp: "A" }, { jp: "B" }],
    answer: 0
  }));
  const sampled100 = sampleChapterQuizQuestions(bigPool, [], 100);
  assert.equal(sampled100.length, 25, "sampleChapterQuizQuestions tidak boleh mengembalikan lebih dari 25 soal");

  // 2. Final exam errors[] & distribution note
  const multiErr = validateFinalSetup({
    selectedBabs: [26, 27],
    syncMode: "custom_total",
    quotaInput: "12",
    totalInput: "25",
    timerMode: "per_q",
    perQSecondsInput: "2",
    correctionMode: "end"
  });
  assert.equal(multiErr.valid, false);
  assert.ok(multiErr.errors.length >= 3);

  const validSpread = validateFinalSetup({
    selectedBabs: [26, 27, 28],
    syncMode: "custom_total",
    quotaInput: "2",
    totalInput: "10",
    timerMode: "none",
    correctionMode: "end"
  });
  assert.equal(validSpread.valid, true);
  assert.match(buildFinalDistributionNote({}, validSpread), /3 soal/);

  // 3. Pref kaiwaWithIntro default true + toggle false
  assert.equal(defaultPrefs().kaiwaWithIntro, true);
  assert.equal(sanitizePrefs({ kaiwaWithIntro: false }).kaiwaWithIntro, false);
  assert.equal(sanitizePrefs({}).kaiwaWithIntro, true);

  // 4. Referensi Reset -> 10 Panduan Survive Jepang (Tanpa Kuis) + Kaiwa Casual Bab 26–50
  const refPath = fileURLToPath(new URL("../web/data/referensi-n4.js", import.meta.url));
  const refSandbox = { window: {} };
  vm.runInNewContext(fs.readFileSync(refPath, "utf8"), refSandbox);
  const refs = refSandbox.window.MNN_N4_REFERENCES;
  assert.equal(refs.length, 11, `Expected 11 survival guide modules, got ${refs.length}`);
  assert.ok(Array.isArray(refSandbox.window.MNN_N4_REFERENSI) && refSandbox.window.MNN_N4_REFERENSI.length === 11);
  for (const keyId of [
    "rambu_publik_jepang",
    "baca_alamat_dan_pos_jepang",
    "baca_slip_gaji_pajak_bank",
    "dokumen_imigrasi_dan_shiyakusho",
    "komunikasi_dan_memahami_orang_jepang",
    "kerja_hourenso_5s_dan_budaya_kantor",
    "internet_sim_wifi_dan_nhk",
    "survive_sampah_apartemen_dan_etiket",
    "survive_kereta_konbini_dan_belanja",
    "klinik_apotek_dan_darurat_gempa",
    "aisatsu_salam_dan_ucapan_wajib"
  ]) {
    assert.ok(refs.some((r) => r.id === keyId), `Missing survival guide id: ${keyId}`);
  }
  assert.deepEqual(
    [...new Set(refs.map((r) => r.category))].sort(),
    ["administrasi", "komunikasi", "rambu", "survive"]
  );
  assert.ok(refs.every((r) => Array.isArray(r.items) && r.items.length >= 7));
  assert.ok(refs.every((r) => !r.questions || r.questions.length === 0), "Referensi wajib bebas kuis (tanpa field questions)");

  const casualPath = fileURLToPath(new URL("../web/data/kaiwa-casual-26-50.js", import.meta.url));
  const casualSandbox = { window: {} };
  vm.runInNewContext(fs.readFileSync(casualPath, "utf8"), casualSandbox);
  const casualMap = casualSandbox.window.MNN_N4_KAIWA_CASUAL;
  assert.ok(casualMap && typeof casualMap === "object");
  for (let b = 26; b <= 50; b++) {
    const k = casualMap[String(b)];
    assert.ok(k, `Missing casual kaiwa Bab ${b}`);
    assert.ok(Array.isArray(k.roles) && k.roles.length >= 2);
    assert.ok(k.intro && k.outro);
    assert.ok(Array.isArray(k.lines) && k.lines.length >= 4);
  }

  // 5. Dokkai Bab 26–50 (25 bacaan, 100 soal) + Kotoba Bab 42–50 >= 40 aktif Ed.2
  const dkSandbox = { window: {} };
  for (const r of ["26-30", "31-35", "36-40", "41-45", "46-50"]) {
    const p = fileURLToPath(new URL(`../web/data/dokkai-${r}.js`, import.meta.url));
    vm.runInNewContext(fs.readFileSync(p, "utf8"), dkSandbox);
  }
  const dkMap = dkSandbox.window.MNN_N4_DOKKAI;
  assert.ok(dkMap && typeof dkMap === "object");
  for (let b = 26; b <= 50; b++) {
    const d = dkMap[String(b)];
    assert.ok(d, `Missing dokkai Bab ${b}`);
    assert.ok(Array.isArray(d.passage) && d.passage.length >= 6);
    assert.equal(d.questions?.length, 4, `Dokkai Bab ${b} wajib 4 soal`);
  }

  const kbSandbox = { window: {} };
  for (const f of ["26-30", "31-35", "36-40", "41-45", "46-50", "tambahan-42-46", "tambahan-47-50"]) {
    const p = fileURLToPath(new URL(`../web/data/kotoba-${f}.js`, import.meta.url));
    vm.runInNewContext(fs.readFileSync(p, "utf8"), kbSandbox);
  }
  for (let b = 42; b <= 50; b++) {
    const active = filterTestablePool(kbSandbox.window.MNN_N4_KOTOBA[String(b)] || [], { includeLegacyEdition: false });
    assert.ok(active.length >= 40, `Kotoba Bab ${b} aktif Ed.2 harus >=40, dapat ${active.length}`);
  }

  // 5. Emot Visual & speechRate 0.75 / 1.0 / 1.15 pref sync
  const { inferKotobaEmoji, sanitizeEmojiSize } = await import("../web/core/emot-visual.js");
  assert.equal(inferKotobaEmoji({ kana: "きぶんが わるい", arti: "tidak enak badan" }), "🤢");
  assert.equal(inferKotobaEmoji({ kana: "くるま", arti: "mobil" }), "🚗");
  assert.equal(sanitizeEmojiSize("off"), "off");
  assert.equal(sanitizeEmojiSize("invalid"), "large");
  assert.equal(sanitizePrefs({ speechRate: 1.15, kotobaEmojiSize: "normal" }).speechRate, 1.15);
  assert.equal(sanitizePrefs({ speechRate: 1.15, kotobaEmojiSize: "normal" }).kotobaEmojiSize, "normal");
});

test("N4 Upgrade Engines: shuffle optionExplains lockstep, drill-engine, question-explain, store history & kanjiWrite", async () => {
  // 1. shuffleOptionsAndRemapAnswer remaps optionExplains together with options
  const sampleQ = {
    id: "q_shuffle",
    options: [{ jp: "A" }, { jp: "B" }, { jp: "C" }, { jp: "D" }],
    optionExplains: ["Exp-A", "Exp-B", "Exp-C", "Exp-D"],
    answer: 2
  };
  for (let i = 0; i < 15; i++) {
    const sh = shuffleOptionsAndRemapAnswer(sampleQ);
    assert.equal(sh.options[sh.answer].jp, "C");
    assert.equal(sh.optionExplains[sh.answer], "Exp-C");
    for (let k = 0; k < 4; k++) {
      assert.equal(sh.optionExplains[k], `Exp-${sh.options[k].jp}`);
    }
  }

  // 2. drill-engine: loop target, looped deck, requeue, kotoba filter, kanji & conjugation drills
  assert.equal(sanitizeLoopTarget(0), 0);
  assert.equal(sanitizeLoopTarget("inf"), 0);
  assert.equal(sanitizeLoopTarget(99), 20);
  assert.equal(sanitizeLoopTarget(-3), 1);

  const deck = buildLoopedDeck([{ id: 1 }, { id: 2 }], 3);
  assert.equal(deck.length, 6);
  const infDeck = buildLoopedDeck([{ id: 1 }, { id: 2 }], 0);
  assert.equal(infDeck.length, 2);
  queueRequeueItem(infDeck, 0, infDeck[0], 2);
  assert.equal(infDeck.length, 3);
  assert.equal(infDeck[2]._requeued, true);

  const kw = [{ id: "w1" }, { id: "w2" }, { id: "w3" }];
  assert.deepEqual(filterKotobaPool(kw, "unmastered", ["w1"], ["w2"]).filtered.map((x) => x.id), ["w2", "w3"]);
  assert.deepEqual(filterKotobaPool(kw, "mastered", ["w1"], ["w2"]).filtered.map((x) => x.id), ["w1"]);
  assert.deepEqual(filterKotobaPool(kw, "review", ["w1"], ["w2"]).filtered.map((x) => x.id), ["w2"]);

  const kanjiSample = [
    { id: "k1", bab: 26, kanji: "見", on: "ケン", kun: "み", arti: "melihat" },
    { id: "k2", bab: 26, kanji: "聞", on: "ブン", kun: "き", arti: "mendengar" },
    { id: "k3", bab: 27, kanji: "話", on: "ワ", kun: "はな", arti: "berbicara" },
    { id: "k4", bab: 27, kanji: "書", on: "ショ", kun: "か", arti: "menulis" }
  ];
  const kdQ = buildKanjiDrillQuestion(kanjiSample[0], kanjiSample, { mode: "kanji2arti", hideClue: true });
  assert.equal(kdQ.sub, "");
  assert.equal(kdQ.options.length, 4);
  assert.equal(kdQ.optionExplains.length, 4);

  const conjPool = buildConjugationDrillPool([N4_CONJUGATION_LABS[0].id]);
  assert.ok(conjPool.length >= 8);
  const conjQ = buildConjugationDrillQuestion(conjPool[0], conjPool, { hideClue: false });
  assert.equal(conjQ.options.length, 4);
  assert.equal(conjQ.optionExplains.length, 4);

  // 3. question-explain helper
  assert.equal(getQuestionQuickAnswer({ quickAnswer: "Ringkas!", explain: "Panjang." }), "Ringkas!");
  const brk = renderOptionBreakdownHtml(
    {
      options: [{ jp: "X" }, { jp: "Y" }],
      optionsId: ["Arti X", "Arti Y"],
      answer: 1,
      optionExplains: ["Alasan X", "Alasan Y"]
    },
    0,
    { clsPrefix: "opt-exp" }
  );
  assert.match(brk, /is-picked-wrong/);
  assert.match(brk, /is-correct/);
  assert.match(brk, /Alasan X/);
  assert.match(brk, /Arti X/);

  // Dokkai: analisis opsi tetap Jepang (tanpa duplikat terjemahan opsi).
  const brkNoId = renderOptionBreakdownHtml(
    {
      options: [{ jp: "X" }, { jp: "Y" }],
      optionsId: ["Arti X", "Arti Y"],
      answer: 1,
      optionExplains: ["Alasan X", "Alasan Y"]
    },
    0,
    { clsPrefix: "opt-exp", showOptionId: false }
  );
  assert.doesNotMatch(brkNoId, /Arti X/);
  assert.match(brkNoId, /Alasan X/);

  // 4. store history cap & kanjiWrite progress + backward-compat import
  const p = createEmptyProfile({ id: "u_hist", name: "Tester" });
  recordKanjiWriteProgress(p, "漢", 2);
  recordKanjiWriteProgress(p, "漢", 0);
  assert.equal(p.kanjiWrite["漢"].attempts, 2);
  assert.equal(p.kanjiWrite["漢"].mastered, true);
  assert.equal(p.kanjiWrite["漢"].bestMistakes, 0);
  for (let i = 0; i < 215; i++) {
    recordProfileHistory(p, { kind: "modul", scope: "26", label: `Sesi ${i}`, correct: 8, total: 10 });
  }
  assert.equal(p.history.length, 200);
  const legacyPayload = {
    version: 1,
    prefs: { readingAid: "furigana" },
    profile: {
      id: "p1",
      name: "Old User",
      chapters: { "26": { bestPct: 90, correct: 9, total: 10, attempts: 1 } }
    }
  };
  const imp = validateImportPayload(legacyPayload);
  assert.equal(imp.ok, true);
  assert.deepEqual(imp.profile.history, []);
  assert.deepEqual(imp.profile.kanjiWrite, {});
});

test("N4 Upgrade Data Modules: 663 Kanji Strokes (250 Dek + Kotoba), Fondasi N4, Mensetsu N4, Situasi Nyata 10, & Kaiwa Quiz 125", async () => {
  const vm = await import("node:vm");
  const fs = await import("node:fs");
  const { fileURLToPath } = await import("node:url");

  // 1. Kanji strokes covers all 250 Dek Kanji + >= 669 unique total (including archive Kotoba Kanji)
  const strokeSandbox = { window: {} };
  for (const kFile of ["26-30", "31-35", "36-40", "41-45", "46-50"]) {
    const p = fileURLToPath(new URL(`../web/data/kanji-${kFile}.js`, import.meta.url));
    vm.runInNewContext(fs.readFileSync(p, "utf8"), strokeSandbox);
  }
  const strokeDataPath = fileURLToPath(new URL("../web/data/kanji-strokes-n4.js", import.meta.url));
  vm.runInNewContext(fs.readFileSync(strokeDataPath, "utf8"), strokeSandbox);
  const strokes = strokeSandbox.window.MNN_N4_KANJI_STROKES;
  const deckKanji = strokeSandbox.window.MNN_N4_KANJI || [];
  assert.equal(deckKanji.length, 250);
  assert.ok(Object.keys(strokes).length >= 669, `Expected >= 669 strokes, got ${Object.keys(strokes).length}`);
  for (const dk of deckKanji) {
    assert.ok(strokes[dk.kanji] && Array.isArray(strokes[dk.kanji].strokes) && strokes[dk.kanji].strokes.length > 0, `Missing stroke for ${dk.kanji}`);
  }
  for (const archChar of ["辺", "販", "加", "篤", "閣", "寺"]) {
    assert.ok(strokes[archChar]?.strokes?.length > 0, `Missing kotoba archive Kanji stroke for ${archChar}`);
  }
  const vendorWriterPath = fileURLToPath(new URL("../web/vendor/hanzi-writer.min.js", import.meta.url));
  assert.ok(fs.existsSync(vendorWriterPath) && fs.statSync(vendorWriterPath).size > 10000);

  // 2. Fondasi, Mensetsu, Situasi Nyata 10, Kaiwa Quiz 26-50
  const sb = { window: {} };
  for (const rel of [
    "../web/data/fondasi-n4.js",
    "../web/data/mensetsu-n4.js",
    "../web/data/kaiwa-situasi-n4.js",
    "../web/data/kaiwa-quiz-26-50.js"
  ]) {
    vm.runInNewContext(fs.readFileSync(fileURLToPath(new URL(rel, import.meta.url)), "utf8"), sb);
  }
  assert.equal(sb.window.MNN_N4_FONDASI.cards.length, 4);
  assert.equal(sb.window.MNN_N4_MENSETSU.questions.length, 20);
  assert.equal(sb.window.MNN_N4_KAIWA_SITUASI.length, 10);
  const sitQuizCount = sb.window.MNN_N4_KAIWA_SITUASI.reduce((s, it) => s + (it.quiz?.length || 0), 0);
  assert.equal(sitQuizCount, 30);

  let formalQ = 0;
  let casualQ = 0;
  for (let b = 26; b <= 50; b++) {
    formalQ += (sb.window.MNN_N4_KAIWA_QUIZ.formal[String(b)] || []).length;
    casualQ += (sb.window.MNN_N4_KAIWA_QUIZ.casual[String(b)] || []).length;
  }
  assert.equal(formalQ, 75);
  assert.equal(casualQ, 50);
});
