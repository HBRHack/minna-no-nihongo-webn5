/* Studio Lengkap Minna no Nihongo I (Bab 1 – 25) + Kana + 21 Referensi + Audio + Multi-Profil localStorage
 * - Menggabungkan Bab 17 ASLI (bab-17.js) secara utuh tanpa membuat ulang
 * - Penyimpanan lokal penuh per perangkat & per profil (Bab 1–25, Kana, Referensi, Tes Akhir, Wrong Bank, Preferensi Audio/Romaji)
 * - Mode Teman/Pemula (0% bersih) vs Mode Diagnostik Tes Lama (47/100)
 * - Audio pelafalan Jepang (Web Speech API ja-JP, 0.75x & 1.0x)
 * - 100% Tanpa Batas Waktu (No Timer)
 */
import { createAudioTts } from "./core/audio-tts.js";
import { createOverviewView } from "./views/overview.js";
import { createKanaKanjiView } from "./views/kana-kanji.js";
import { createKotobaView } from "./views/kotoba.js";
import { createFinalExamView } from "./views/final-exam.js";
import { createChapterView } from "./views/chapter.js";
import { createRefsFondasiStatsView } from "./views/refs-fondasi-stats.js";
import { createModalsView } from "./views/modals.js";


  const {
    FURIGANA_PAIR_RE,
    N5_AUDIO_STARTUP_WATCHDOG_MS,
    filterJapaneseVoices,
    assessN5AudioSupport,
    calcN5SpeechSafetyTimeoutMs,
    detectDeviceProfile,
    esc,
    stripFuriganaMarkup,
    norm,
    hasJapaneseText,
    cleanJpSpeech,
    extractSpeakablePrompt,
    formatJpHtml,
    formatPromptHtml,
    formatRomajiHtml,
    jpFuriganaToRomaji,
    shuffleCopy,
    shuffleQuestionOptions,
    ensureExtendedProfileFields,
    recordProfileHistory,
    getQuestionQuickAnswer,
    renderOptionBreakdownHtml,
    sanitizeInputPlaceholder,
    sanitizeKotobaPoolFilter,
    filterKotobaPool,
    isKotobaEd2,
    isKotobaEd2New,
    isKotobaArchiveEd1,
    orderKotobaEd2First,
    kotobaEditionBadgeHtml,
    clampKotobaQuizCount,
    sanitizeKotobaRecallCount,
    orderSeenLeastFirst,
    orderKotobaLeastSeen,
    summarizeSeenCounts,
    summarizeKotobaSeen,
    buildRepeatNotice,
    buildKotobaMcqOptions,
    isKotobaMcqOptionsValidForCard,
    getKotobaRecallBabStatus,
    summarizeKotobaRecallAchievements,
    sanitizeKotobaBatchSize,
    sanitizeKotobaBatchByScope,
    stripKotobaMeta,
    getAcceptedKotobaForms,
    isKotobaMeaningMatch,
    getAcceptedKotobaMeanings,
    convertMixedRomajiToKana,
    convertLiveRomajiInput,
    isKotobaRecallAnswerCorrect,
    buildKotobaHintState,
    buildKotobaKanaBlocks,
    sanitizeKotobaRecallDir,
    pickKotobaRecallDir,
    createKotobaRetryRecord,
    evaluateKotobaAttempt,
    shouldShowKotobaPromptEmoji,
    shouldShowKotobaQuizKanji,
    numberToJapanese,
    DATE_READINGS,
    ASSET_VERSION,
    isKanaTownRomajiMatch,
    loadVendorScriptOnce,
    createStrokeWriterSession,
    recordKanaWriteProgress,
    summarizeKanaProgress,
    getKanaWriterItems,
    isKanaTownInputMatch,
    evaluateMasteryRetry,
    isN5KanjiQuizInputCorrect,
    buildKanaTownQuestion,
    buildMensetsuQuizDeck,
    sanitizeLoopTarget,
    buildCustomTownPool,
    buildLoopedDeck,
    queueRequeueItem,
    getKanaRowGroups,
    stripFuriganaBracketWords,
    buildCombinedN5KanjiCatalog,
    recordKanjiReadProgress,
    buildN5KanjiQuizDeck,
    formatExamDurationLabel,
    buildCoreKanjiWritePlaylist,
    filterN5KanjiQuizPool,
    validateAndSanitizeN5Import,
    getSkillSessions,
    recordSkillSessionScore,
    summarizeSkillBabProgress,
    sanitizeKotobaSearchDir,
    searchGlobalKotoba
  } = window.MNN_SHARED || {};

  const STORAGE_PROFILES_V3 = "mnn_profiles_v3";
  const STORAGE_PREFS_V3 = "mnn_prefs_v3";
  const STORAGE_PROGRESS = "mnn_unified_progress_v2";
  const STORAGE_THEME = "mnn_theme_mode_v1";
  const LEGACY_BAB17_KEY = "mnn_bab17_progress_v1";
  const LEGACY_EROR_KEY = "mnn_klinik_eror_progress_v1";

  const ZONE_META = {
    red:    { rank: 1, label: "Zona Merah (0/4)",   temanLabel: "Prioritas 1 · Inti",     cls: "zone-red",    callout: "" },
    orange: { rank: 2, label: "Zona Oranye (1/4)",  temanLabel: "Prioritas 2 · Konjugasi", cls: "zone-orange", callout: "is-orange" },
    amber:  { rank: 3, label: "Zona Kuning (2/4)",  temanLabel: "Prioritas 3 · Pelengkap", cls: "zone-amber",  callout: "is-amber" },
    green:  { rank: 4, label: "Zona Hijau (3–4/4)", temanLabel: "Prioritas 4 · Fondasi",   cls: "zone-green",  callout: "is-green" }
  };

  // Menggabungkan Bab 17 ASLI dari window.BAB17_DATA tanpa menulis ulang isinya!
  function mergeBab17FromOriginal(raw17) {
    return {
      num: 17,
      zone: "orange",
      oldScore: "1/4",
      title: "Bentuk -Nai (ない形), Larangan, Keharusan, & Tidak Perlu",
      shortBug: "Digabung utuh dari modul Bab 17 asli: Lab Konjugasi 14 kata kerja, Rumus Cepat Bab 17, 5 poin lengkap, & 20 soal 4-tema.",
      isMergedBab17: true,
      bugs: raw17.bugs,
      conjugationLab: raw17.conjugationLab,
      grammarPointsRaw: raw17.grammarPoints,
      vocabGroupsRaw: raw17.vocabGroups,
      questions: raw17.questions,
      cheatSheet: {
        title: "Rumus Cepat Bab 17: Peta Bentuk -ない, 3 Pola Inti, Matriks Kontras N5, & Batas Waktu までに",
        takeaway: "Kelompok I geser vokal -i ke baris -a (khusus い → わ seperti 買[か]います → 買[か]わない, dan あります → ない). Di 3 rumus inti: ないで ください (naide kudasai) mempertahankan い (i), sedangkan なければ なりません (nakereba narimasen 'harus', lampau なりませんでした narimasen deshita) dan なくても いいです (nakute mo ii desu 'tidak perlu') wajib membuang い (i)!",
        tables: [
          {
            heading: "1. Peta Konjugasi Bentuk -ない (ない形[けい] nai-kei)",
            headers: ["Kelompok & Ciri", "Rumus Perubahan", "Contoh ＋ Romaji"],
            rows: [
              ["Golongan 1 (Reguler -i → -a)", "[Bunyi baris -i → baris -a] ＋ ない", "飲[の]みます → 飲[の]まない (nomanai) · 出[だ]します → 出[だ]さない (dasanai) · 脱[ぬ]ぎます → 脱[ぬ]がない (nuganai) · 行[い]きます → 行[い]かない (ikanai)"],
              ["Golongan 1 (Khusus い → わ)", "[Akar い → わ] ＋ ない (bukan あ!)", "払[はら]います → 払[はら]わない (harawanai) · 買[か]います → 買[か]わない (kawanai) · 吸[す]います → 吸[す]わない (suwanai)"],
              ["Golongan 1 (あります → ない)", "[Kata Benda] ＋ が ＋ あります → [Kata Benda] ＋ が ＋ ない", "お金[かね]が あります → お金[かね]が ない (okane ga nai) · 時間[じかん]が あります → 時間[じかん]が ない (jikan ga nai)"],
              ["Golongan 2 (Bunyi -e)", "[Akar buang ます] ＋ ない", "食[た]べます → 食[た]べない (tabenai) · 忘[わす]れます → 忘[わす]れない (wasurenai) · 覚[おぼ]えます → 覚[おぼ]えない (oboenai)"],
              ["Golongan 2 (Khusus -i)", "[Akar -i khusus buang ます] ＋ ない", "見[み]ます → 見[み]ない (minai) · 借[か]ります → 借[か]りない (karinai) · 起[お]きます → 起[お]きない (okinai) · います → いない (inai)"],
              ["Golongan 3 (Tidak Beraturan)", "し ＋ ない ・ 来[こ] ＋ ない", "します → しない (shinai) · 残業[ざんぎょう]します → 残業[ざんぎょう]しない (zangyou shinai) · 来[き]ます → 来[こ]ない (konai) · 持[も]って 来[き]ます → 持[も]って 来[こ]ない (motte konai)"]
            ]
          },
          {
            heading: "2. Tiga Rumus Inti Bentuk -ない, Lampau, & Pola Tanya-Jawab",
            headers: ["Fungsi & Waktu", "Rumus", "Arti, Contoh & Romaji"],
            rows: [
              ["Meminta Tidak Melakukan", "[Kata Kerja Bentuk ない] ＋ で ＋ ください", "Tolong jangan ~ (い tetap ada): ここで タバコを 吸[す]わないで ください。 (Koko de tabako o suwanaide kudasai. = Tolong jangan merokok di sini.)"],
              ["Keharusan / Wajib (Kini/Depan)", "[Kata Kerja Bentuk ない (buang い)] ＋ ければ ＋ なりません", "Harus ~ : 毎日[まいにち] 薬[くすり]を 飲[の]まなければ なりません。 (Mainichi kusuri o nomanakereba narimasen. = Setiap hari harus minum obat.)"],
              ["Tidak Perlu / Bebas", "[Kata Kerja Bentuk ない (buang い)] ＋ くても ＋ いいです", "Tidak perlu ~ : カードで 払[はら]わなくても いいです。 (Kaado de harawanakute mo ii desu. = Tidak perlu membayar dengan kartu.)"],
              ["Lampau Keharusan (Dulu Harus)", "[Kata Kerja Bentuk ない (buang い)] ＋ ければ ＋ なりませんでした", "Dulu harus ~ : 昨日[きのう] レポートを 書[か]かなければ なりませんでした。 (Kinou repooto o kakanakereba narimasen deshita. = Kemarin saya harus menulis laporan.)"],
              ["Tanya-Jawab Keharusan (はい／いいえ)", "A: [Kata Kerja Bentuk ない (buang い)] ＋ ければ ＋ なりませんか   |   B (+): はい、～なければ ＋ なりません   |   B (-): いいえ、～なくても ＋ いいです", "Apakah harus ~? → Ya: はい、飲[の]まなければ なりません (Hai, nomanakereba narimasen) / Tidak: いいえ、飲[の]まなくても いいです (Iie, nomanakute mo ii desu)"]
            ]
          },
          {
            heading: "3. Matriks Kontras 5 Pola Permintaan, Larangan, & Kewajiban N5 (Bab 14, 15, 17)",
            headers: ["Pola & Bab", "Rumus & Nuansa", "Contoh ＋ Romaji"],
            rows: [
              ["～て ください (Bab 14)", "[Kata Kerja Bentuk て] ＋ ください (Meminta tolong sopan)", "パスポートを 見[み]せて ください。 (Pasupooto o misete kudasai. = Tolong perlihatkan paspor Anda.)"],
              ["～ないで ください (Bab 17)", "[Kata Kerja Bentuk ない] ＋ で ＋ ください (Imbauan sopan: tolong jangan)", "ここで 写真[しゃしん]を 撮[と]らないで ください。 (Koko de shashin o toranaide kudasai. = Tolong jangan mengambil foto di sini.)"],
              ["～ては いけません (Bab 15)", "[Kata Kerja Bentuk て] ＋ は ＋ いけません (Larangan keras / aturan mutlak)", "教室[きょうしつ]で タバコを 吸[す]っては いけません。 (Kyoushitsu de tabako o sutte wa ikemasen. = Dilarang keras merokok di ruang kelas.)"],
              ["～なければ なりません (Bab 17)", "[Kata Kerja Bentuk ない (buang い)] ＋ ければ ＋ なりません (Kewajiban / harus)", "金曜日[きんようび]までに レポートを 出[だ]さなければ なりません。 (Kinyoubi made ni repooto o dasanakereba narimasen. = Paling lambat Jumat harus mengumpulkan laporan.)"],
              ["～なくても いいです (Bab 17)", "[Kata Kerja Bentuk ない (buang い)] ＋ くても ＋ いいです (Bebas kewajiban / tidak perlu)", "あしたは 会社[かいしゃ]へ 来[こ]なくても いいです。 (Ashita wa kaisha e konakute mo ii desu. = Besok tidak perlu datang ke kantor.)"]
            ]
          },
          {
            heading: "4. Pergeseran Partikel [Objek] は, Batas Akhir までに vs まで, & Ungkapan Penting Bab 17",
            headers: ["Pola / Ungkapan", "Rumus", "Fungsi, Contoh & Romaji"],
            rows: [
              ["Sorot Objek jadi Topik (は)", "[Objek] ＋ は ＋ [Keterangan] ＋ [Kata Kerja] (gantikan を)", "Menekankan objek sebagai topik (tanpa を): パスポートは 忘[わす]れないで ください。 (Pasupooto wa wasurenaide kudasai. = Kalau paspor, tolong jangan lupa.)"],
              ["Batas Akhir までに (Bab 17) vs Durasi まで (Bab 4)", "[Batas Waktu] ＋ までに ＋ [Aksi selesai sekali]   |   [Waktu] ＋ まで ＋ [Aksi terus-menerus]", "Paling lambat (tenggat): 金曜日[きんようび]までに レポートを 出[だ]します。 (Kinyoubi made ni repooto o dashimasu.) · Terus sampai: 5時[ごじ]まで 働[はたら]きます。 (Go-ji made hatarakimasu.)"],
              ["Ungkapan Penting Bab 17 (Kesehatan)", "どう しましたか ・ 大丈夫[だいじょうぶ]です ・ お大事[だいじ]に", "どう しましたか (Dou shimashita ka = Ada keluhan apa?) · もう 大丈夫[だいじょうぶ]です (Mou daijoubu desu = Sudah tidak apa-apa) · お大事[だいじ]に (Odaiji ni = Semoga lekas sembuh!)"]
            ]
          }
        ]
      }
    };
  }

  const ALL_CHAPTERS = [...(window.MNN_MODULES || [])];
  if (window.BAB17_DATA) {
    ALL_CHAPTERS.push(mergeBab17FromOriginal(window.BAB17_DATA));
  }
  const KAIWA_CASUAL = Array.isArray(window.MNN_KAIWA_CASUAL) ? window.MNN_KAIWA_CASUAL : [];
  const KAIWA_BOOK_QUIZ = window.MNN_KAIWA_BOOK_QUIZ || {};
  const CHOUKAI_BY_BAB = window.MNN_CHOUKAI || {};
  const DOKKAI_BY_BAB = window.MNN_DOKKAI || {};
  const KANJI_CORE_DECK = Array.isArray(window.MNN_N5_KANJI_DECK) ? window.MNN_N5_KANJI_DECK : [];
  const MENSETSU_DATA = window.MNN_MENSETSU || { meta: {}, categories: [], questions: [] };
  const FONDASI_DATA = window.MNN_FONDASI || { sections: [], tricks: [] };
  const EXTRA_Q = window.MNN_EXTRA_QUESTIONS || {};
  const BANK_Q = window.MNN_BANK || {};
  ALL_CHAPTERS.forEach((ch) => {
    const bank = BANK_Q[ch.num];
    if (Array.isArray(bank) && bank.length > 0) {
      ch.questions = bank;
      ch.bankSize = bank.length;
      ch.quizSampleMin = 15;
      ch.quizSampleMax = 25;
    } else if (Array.isArray(EXTRA_Q[ch.num]) && EXTRA_Q[ch.num].length > 0) {
      ch.questions = [...ch.questions, ...EXTRA_Q[ch.num]];
    }
  });

  const QUIZ_SAMPLE_MIN = 15;
  const QUIZ_SAMPLE_MAX = 25;

  const fisherYates = shuffleCopy;

  function pickSampleIndices(ch, mode) {
    const total = ch.questions.length;
    const allIndices = ch.questions.map((_, i) => i);
    const seenMap = getSeenBankCounts(ch.num);
    const bankRound = summarizeSeenCounts(ch.questions, seenMap);
    const remainingIds = new Set(
      ch.questions
        .filter((q) => Math.max(0, Math.floor(Number(seenMap[q.id]) || 0)) === bankRound.minSeen)
        .map((q) => q.id)
    );
    // Rotasi wajib merata: counter terkecil dulu, ronde baru dibuka setelah semua soal keluar.
    const orderedIds = orderSeenLeastFirst(ch.questions, seenMap).map((q) => q.id);
    const idxById = new Map(ch.questions.map((q, i) => [q.id, i]));
    const orderedIdx = orderedIds.map((id) => idxById.get(id)).filter((i) => i !== undefined);
    const remainingIdx = orderedIdx.filter((i) => remainingIds.has(ch.questions[i].id));

    if (mode === "all") {
      return fisherYates(allIndices);
    }
    if (mode === "unseen") {
      if (remainingIdx.length > 0) return remainingIdx.slice(0, Math.min(20, remainingIdx.length));
      return orderedIdx.slice(0, Math.min(total, ch.quizSampleMax || QUIZ_SAMPLE_MAX));
    }

    const min = ch.quizSampleMin || QUIZ_SAMPLE_MIN;
    const max = ch.quizSampleMax || QUIZ_SAMPLE_MAX;
    if (total <= min) return orderedIdx;
    const count = Math.min(total, min + Math.floor(Math.random() * (max - min + 1)));
    return orderedIdx.slice(0, count);
  }
  const KANA_DATA = window.MNN_KANA_DATA || {
    hiraganaRows: [],
    katakanaRows: [],
    specialRules: [],
    lookalikes: [],
    questions: []
  };
  const KOTOBA_BY_BAB = window.MNN_KOTOBA || {};
  function getAllKotoba() {
    const out = [];
    for (let b = 1; b <= 25; b++) {
      if (Array.isArray(KOTOBA_BY_BAB[b])) out.push(...orderKotobaEd2First(KOTOBA_BY_BAB[b]));
    }
    return out;
  }
  function getAllEd2KotobaByBab() {
    const map = {};
    for (let b = 1; b <= 25; b++) {
      map[b] = Array.isArray(KOTOBA_BY_BAB[b]) ? KOTOBA_BY_BAB[b].filter(isKotobaEd2) : [];
    }
    return map;
  }
  function getRecallAchSummary(prof) {
    const p = prof || activeProfile();
    ensureProfileKotoba(p);
    return summarizeKotobaRecallAchievements(p.kotoba, getAllKotoba().filter(isKotobaEd2), getAllEd2KotobaByBab());
  }
  const REFERENCES = window.MNN_REFERENCES || [];
  const KAIWA_BY_BAB = window.MNN_KAIWA || {};
  const FINAL_EXAM = window.FINAL_EXAM_1_25 || [];
  const FINAL_MAX_PER_BAB = 10;
  const FINAL_HARD_CAP = 250;
  const FINAL_BANK_CACHE = {};
  const FINAL_BANK_SOURCE = {};

  function defaultFinalSetup() {
    return {
      selectedBabs: Array.from({ length: 25 }, (_, i) => i + 1),
      quotaPerBab: 2,
      totalDesired: 50,
      quotaInput: "2",
      totalInput: "50",
      syncMode: "quota", // "quota" | "custom_total"
      timerMode: "none", // "none" | "per_q" | "total_min"
      perQSeconds: 30,
      perQSecondsInput: "30",
      totalMinutes: 60,
      totalMinutesInput: "60",
      correctionMode: "drill" // "drill" | "end"
    };
  }

  function sanitizeFinalSetup(raw) {
    const def = defaultFinalSetup();
    if (!raw || typeof raw !== "object") return def;
    const rawBabs = Array.isArray(raw.selectedBabs) ? raw.selectedBabs : def.selectedBabs;
    const seen = new Set();
    const selectedBabs = [];
    rawBabs.forEach((b) => {
      const n = Math.floor(Number(b));
      if (n >= 1 && n <= 25 && !seen.has(n)) {
        seen.add(n);
        selectedBabs.push(n);
      }
    });
    selectedBabs.sort((a, b) => a - b);

    const quotaNum = Math.floor(Number(raw.quotaPerBab));
    const quotaPerBab = Number.isFinite(quotaNum) ? Math.max(1, Math.min(FINAL_MAX_PER_BAB, quotaNum)) : def.quotaPerBab;
    const syncMode = raw.syncMode === "custom_total" ? "custom_total" : "quota";

    const maxAllowed = Math.min(FINAL_HARD_CAP, Math.max(1, selectedBabs.length * FINAL_MAX_PER_BAB));
    const rawTotal = Math.floor(Number(raw.totalDesired));
    let totalDesired = Number.isFinite(rawTotal) && rawTotal >= 1 ? Math.min(maxAllowed, rawTotal) : Math.min(FINAL_HARD_CAP, selectedBabs.length * quotaPerBab);
    if (selectedBabs.length === 0) totalDesired = 0;

    const rawTm = raw.timerMode === "total_60" ? "total_min" : raw.timerMode;
    const timerMode = ["none", "per_q", "total_min"].includes(rawTm) ? rawTm : "none";
    const secNum = Math.floor(Number(raw.perQSeconds));
    const perQSeconds = Number.isFinite(secNum) ? Math.max(5, Math.min(300, secNum)) : 30;
    const minNum = Math.floor(Number(raw.totalMinutes));
    const totalMinutes = raw.timerMode === "total_60" && !Number.isFinite(minNum)
      ? 60
      : Number.isFinite(minNum)
      ? Math.max(1, Math.min(180, minNum))
      : 60;
    const correctionMode = raw.correctionMode === "end" ? "end" : "drill";

    return {
      selectedBabs,
      quotaPerBab,
      totalDesired,
      quotaInput: String(quotaPerBab),
      totalInput: String(totalDesired),
      syncMode,
      timerMode,
      perQSeconds,
      perQSecondsInput: String(perQSeconds),
      totalMinutes,
      totalMinutesInput: String(totalMinutes),
      correctionMode
    };
  }

  function loadPrefs() {
    const defaults = {
      showRomaji: true,
      speechRate: 1.0,
      sortMode: null,
      kotobaEmojiSize: "large",
      kotobaRomajiMode: "on",
      kotobaQuizCount: 20,
      kotobaQuizEmojiOnId2Jp: false,
      kotobaBatchSize: "5",
      kotobaBatchByScope: {},
      kotobaAutoRequeue: true,
      kotobaAutoAudio: false,
      kotobaRecallDir: "id2jp",
      kotobaRecallCopyLock: true,
      kotobaRecallAutoKana: false,
      kotobaRecallBatch: "10",
      kotobaRecallCount: 10,
      kotobaPreferRare: true,
      voiceSwapGender: false,
      voiceMaleURI: "",
      voiceFemaleURI: "",
      showEd1Archive: false,
      finalSetup: defaultFinalSetup()
    };
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_PREFS_V3) || "{}");
      return {
        showRomaji: typeof saved.showRomaji === "boolean" ? saved.showRomaji : defaults.showRomaji,
        speechRate: saved.speechRate === 0.75 ? 0.75 : 1.0,
        sortMode: saved.sortMode === "book" || saved.sortMode === "priority" ? saved.sortMode : null,
        kotobaEmojiSize: ["large", "normal", "off"].includes(saved.kotobaEmojiSize) ? saved.kotobaEmojiSize : "large",
        kotobaRomajiMode: ["on", "back", "off"].includes(saved.kotobaRomajiMode) ? saved.kotobaRomajiMode : "on",
        kotobaQuizCount: saved.kotobaQuizCount ? clampKotobaQuizCount(saved.kotobaQuizCount) : 20,
        kotobaQuizEmojiOnId2Jp: typeof saved.kotobaQuizEmojiOnId2Jp === "boolean" ? saved.kotobaQuizEmojiOnId2Jp : false,
        kotobaBatchSize: sanitizeKotobaBatchSize(saved.kotobaBatchSize),
        kotobaBatchByScope: sanitizeKotobaBatchByScope(saved.kotobaBatchByScope),
        kotobaAutoRequeue: typeof saved.kotobaAutoRequeue === "boolean" ? saved.kotobaAutoRequeue : true,
        kotobaAutoAudio: typeof saved.kotobaAutoAudio === "boolean" ? saved.kotobaAutoAudio : false,
        kotobaRecallDir: sanitizeKotobaRecallDir(saved.kotobaRecallDir),
        kotobaRecallCopyLock: typeof saved.kotobaRecallCopyLock === "boolean" ? saved.kotobaRecallCopyLock : true,
        kotobaRecallAutoKana: typeof saved.kotobaRecallAutoKana === "boolean" ? saved.kotobaRecallAutoKana : false,
        kotobaRecallBatch: ["5", "10"].includes(String(saved.kotobaRecallBatch)) ? String(saved.kotobaRecallBatch) : "10",
        kotobaRecallCount: sanitizeKotobaRecallCount(saved.kotobaRecallCount !== undefined ? saved.kotobaRecallCount : saved.kotobaRecallBatch),
        kotobaPreferRare: typeof saved.kotobaPreferRare === "boolean" ? saved.kotobaPreferRare : true,
        voiceSwapGender: typeof saved.voiceSwapGender === "boolean" ? saved.voiceSwapGender : false,
        voiceMaleURI: typeof saved.voiceMaleURI === "string" ? saved.voiceMaleURI : "",
        voiceFemaleURI: typeof saved.voiceFemaleURI === "string" ? saved.voiceFemaleURI : "",
        showEd1Archive: typeof saved.showEd1Archive === "boolean" ? saved.showEd1Archive : false,
        finalSetup: sanitizeFinalSetup(saved.finalSetup)
      };
    } catch {
      return defaults;
    }
  }

  function createEmptyProfile(id, name, userMode) {
    const prof = {
      id,
      name: String(name || "Profil Belajar").slice(0, 32),
      userMode: userMode === "perbaikan" ? "perbaikan" : "teman",
      chapters: {},
      kana: {},
      refs: {},
      kotoba: {
        masteredIds: [],
        reviewIds: [],
        bestStreak: 0,
        totalPlayed: 0,
        chapterScores: {},
        wrongIdsByScope: {},
        seenCounts: { quiz: {}, recall: {}, final: {} },
        recallMasteredIds: [],
        recallChapterScores: {},
        recallBestStreak: 0,
        recallTotalClean: 0
      },
      finalExam: null,
      wrongBank: {},
      seenBankIds: {},
      seenBankCounts: {}
    };
    return typeof ensureExtendedProfileFields === "function" ? ensureExtendedProfileFields(prof) : prof;
  }

  function loadLegacyChapters() {
    const merged = {};
    try {
      const oldEror = JSON.parse(localStorage.getItem(LEGACY_EROR_KEY) || "{}");
      if (oldEror && typeof oldEror === "object") Object.assign(merged, oldEror);
      const old17 = JSON.parse(localStorage.getItem(LEGACY_BAB17_KEY) || "null");
      if (old17 && typeof old17.bestPct === "number") merged[17] = old17;
      const cur = JSON.parse(localStorage.getItem(STORAGE_PROGRESS) || "{}");
      if (cur && typeof cur === "object") Object.assign(merged, cur);
    } catch {
      // Ignore corrupt legacy storage
    }
    return merged;
  }

  function ensureProfileKotoba(p) {
    if (!p.kotoba || typeof p.kotoba !== "object") {
      p.kotoba = {
        masteredIds: [],
        reviewIds: [],
        bestStreak: 0,
        totalPlayed: 0,
        chapterScores: {},
        wrongIdsByScope: {},
        seenCounts: { quiz: {}, recall: {}, final: {} },
        recallMasteredIds: [],
        recallChapterScores: {},
        recallBestStreak: 0,
        recallTotalClean: 0
      };
    }
    if (!Array.isArray(p.kotoba.masteredIds)) p.kotoba.masteredIds = [];
    if (!Array.isArray(p.kotoba.reviewIds)) p.kotoba.reviewIds = [];
    if (typeof p.kotoba.bestStreak !== "number") p.kotoba.bestStreak = 0;
    if (typeof p.kotoba.totalPlayed !== "number") p.kotoba.totalPlayed = 0;
    if (!p.kotoba.chapterScores || typeof p.kotoba.chapterScores !== "object") p.kotoba.chapterScores = {};
    if (!p.kotoba.wrongIdsByScope || typeof p.kotoba.wrongIdsByScope !== "object") p.kotoba.wrongIdsByScope = {};
    if (!p.kotoba.seenCounts || typeof p.kotoba.seenCounts !== "object") p.kotoba.seenCounts = {};
    if (!p.kotoba.seenCounts.quiz || typeof p.kotoba.seenCounts.quiz !== "object") p.kotoba.seenCounts.quiz = {};
    if (!p.kotoba.seenCounts.recall || typeof p.kotoba.seenCounts.recall !== "object") p.kotoba.seenCounts.recall = {};
    if (!p.kotoba.seenCounts.final || typeof p.kotoba.seenCounts.final !== "object") p.kotoba.seenCounts.final = {};
    if (!Array.isArray(p.kotoba.recallMasteredIds)) p.kotoba.recallMasteredIds = [];
    if (!p.kotoba.recallChapterScores || typeof p.kotoba.recallChapterScores !== "object") p.kotoba.recallChapterScores = {};
    if (typeof p.kotoba.recallBestStreak !== "number") p.kotoba.recallBestStreak = 0;
    if (typeof p.kotoba.recallTotalClean !== "number") p.kotoba.recallTotalClean = 0;
  }

  function loadProfileStore() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_PROFILES_V3) || "null");
      if (raw && raw.profiles && typeof raw.profiles === "object") {
        const ids = Object.keys(raw.profiles);
        if (ids.length > 0) {
          const activeId = raw.profiles[raw.activeId] ? raw.activeId : ids[0];
          ids.forEach((id) => {
            const p = raw.profiles[id];
            if (!p.chapters) p.chapters = {};
            if (!p.kana) p.kana = {};
            if (!p.refs) p.refs = {};
            if (!p.wrongBank) p.wrongBank = {};
            if (!p.seenBankIds || typeof p.seenBankIds !== "object") p.seenBankIds = {};
            if (!p.seenBankCounts || typeof p.seenBankCounts !== "object") p.seenBankCounts = {};
            ensureProfileKotoba(p);
            if (typeof ensureExtendedProfileFields === "function") ensureExtendedProfileFields(p);
            if (p.userMode !== "perbaikan" && p.userMode !== "teman") p.userMode = "teman";
          });
          return { activeId, profiles: raw.profiles };
        }
      }
    } catch {
      // Fall back to fresh/migrated store
    }

    const legacyChapters = loadLegacyChapters();
    const hasLegacy = Object.keys(legacyChapters).length > 0;
    const def = createEmptyProfile("default", hasLegacy ? "Profil Utama" : "Belajar Saya", hasLegacy ? "perbaikan" : "teman");
    def.chapters = legacyChapters;
    const initial = { activeId: "default", profiles: { default: def } };
    try {
      localStorage.setItem(STORAGE_PROFILES_V3, JSON.stringify(initial));
    } catch {
      // Ignore storage quota errors
    }
    return initial;
  }

  const initialPrefs = loadPrefs();
  const profileStore = loadProfileStore();
  const activeModeDefault = (profileStore.profiles[profileStore.activeId] && profileStore.profiles[profileStore.activeId].userMode) || "teman";

  const state = {
    theme: loadTheme(),
    showRomaji: initialPrefs.showRomaji,
    speechRate: initialPrefs.speechRate,
    sortMode: initialPrefs.sortMode || (activeModeDefault === "teman" ? "book" : "priority"),
    zoneFilter: "all",
    view: "overview", // 'overview' | 'chapter' | 'kana' | 'kotoba' | 'references' | 'final_exam'
    selectedNum: null,
    activeTab: "materi", // 'materi' | 'kuis'
    labIndex: 0,
    // Kana state
    kanaTab: "hiragana", // 'hiragana' | 'katakana' | 'aturan' | 'kembar' | 'kuis' | 'town' | 'tulis' | 'baca' | 'kanji'
    selectedKana: (KANA_DATA.hiraganaRows[0] && KANA_DATA.hiraganaRows[0].cells[0]) || null,
    kanaQuizSet: "all",
    activeKanaQuizObj: null,
    // Kana Town, Stroke Writer, Latihan Baca 10 Kalimat, & Kanji Kotoba Bab 1-25 (lazy-loaded)
    lazyKanaTown: null,
    lazyKanaStrokes: null,
    lazyKanjiKotoba: null,
    lazyKanjiStrokes: null,
    lazyLoadingKey: "",
    lazyErrorMsg: "",
    townGroup: "all",
    townActive: false,
    townPosId: "hira-1",
    townSelectedPosIds: ["hira-1"],
    townSelectedChars: [],
    townGoal: "loop", // 'loop' | 'test'
    townLoopTarget: 1, // 0 = Infinite, 1..20 = custom loop count
    townMode: "kana2rom", // 'kana2rom' | 'rom2kana' | 'pair' | 'audio'
    townAnswerFormat: "mcq", // 'mcq' | 'input' | 'mix'
    townRetryWrong: true,
    townRetryMap: {},
    townWrongItems: [],
    townLastRetryMsg: "",
    townGraduatedCount: 0,
    townDeck: [],
    townIdx: 0,
    townInput: "",
    townAnswered: false,
    townOk: false,
    townCorrect: 0,
    townTotalAnswered: 0,
    townStreak: 0,
    townFinishedManually: false,
    townPicked: null,
    townMcqOpts: [],
    writerScript: "hira", // 'hira' | 'kata' | 'dakuten'
    writerChar: "あ",
    writerOutline: true,
    writerMode: "practice", // 'practice' | 'quiz'
    writerQuizActive: false,
    writerGoal: "loop", // 'loop' | 'test'
    writerLoopTarget: 1, // 0 = Infinite, 1..20
    writerLeniency: 1.3,
    writerShowPicker: false,
    writerSelectedChars: [],
    writerDeck: [],
    writerIdx: 0,
    writerAnswered: false,
    writerLastMistakes: 0,
    writerCorrectCount: 0,
    writerTotalDone: 0,
    writerStreak: 0,
    writerFinished: false,
    writerMsg: "Klik ▶️ Contoh untuk lihat urutan tarikan, atau ✍️ Mulai Koreksi Goresan.",
    writerActiveInstance: null,
    readingId: "read-01",
    readingSpaced: true,
    readingHideHelp: false,
    readingViewMode: "lines", // 'lines' | 'para'
    readingQuizAns: {},
    readingQuizSubmitted: false,
    kanjiBab: 1,
    kanjiWordId: "",
    kanjiChar: "先",
    kanjiOutline: true,
    kanjiWriteMode: "core_playlist", // 'core_playlist' | 'per_bab'
    kanjiCoreBabFilter: "all",
    kanjiCoreAutoNext: true,
    kanjiWriterMsg: "Pilih kata Kotoba berkanji lalu tulis tiap Kanji sesuai urutan goresan.",
    kanjiSubMode: "cards", // 'cards' | 'quiz' | 'write'
    kanjiPriorityFilter: "core", // 'core' | 'extra' | 'all'
    kanjiBabFilter: "all",
    kanjiSearch: "",
    kanjiSelectedChars: [],
    kanjiQuizScope: "core", // 'core' | 'extra' | 'all' | 'custom'
    kanjiQuizBabFilter: "all", // 'all' | '1'..'25'
    kanjiQuizDistractorMode: "pool_first", // 'pool_first' | 'catalog'
    kanjiQuizFormat: "mcq", // 'mcq' | 'input' | 'mix'
    kanjiQuizRetryWrong: true,
    kanjiQuizType: "mix", // 'read' | 'meaning' | 'jukugo' | 'mix'
    kanjiQuizCount: "10", // '10' | '20' | 'all'
    kanjiQuizDeck: [],
    kanjiQuizIdx: 0,
    kanjiQuizPicked: null,
    kanjiQuizInput: "",
    kanjiQuizAnswered: false,
    kanjiQuizLastOk: false,
    kanjiQuizRetryMap: {},
    kanjiQuizWrongItems: [],
    kanjiQuizInitialTotal: 0,
    kanjiQuizFirstTryCorrect: 0,
    kanjiQuizLastRetryMsg: "",
    kanjiQuizGraduatedCount: 0,
    kanjiQuizCorrect: 0,
    kanjiQuizActive: false,
    dokkaiHideId: true,
    dokkaiSession: 1,
    dokkaiAnswers: {},
    dokkaiPlaying: false,
    choukaiSession: 1,
    choukaiIdx: 0,
    choukaiAnswers: {},
    choukaiShowTranscript: {},
    choukaiPlaying: false,
    choukaiPlayToken: 0,
    choukaiAudioVerified: false,
    choukaiAudioWarned: false,
    choukaiAudioTested: false,
    choukaiForceTranscript: false,
    // Kotoba Flashcard & Kuis Akhir Kotoba state
    kotobaScope: "1",
    kotobaPoolFilter: "all", // 'all' | 'unmastered' | 'review'
    kotobaMode: "flip", // 'flip' | 'quiz' | 'recall' | 'final'
    kotobaDir: "jp2id", // 'jp2id' | 'id2jp' | 'emoji'
    kotobaEmojiSize: initialPrefs.kotobaEmojiSize,
    kotobaEmojiLastSize: initialPrefs.kotobaEmojiSize === "off" ? "large" : initialPrefs.kotobaEmojiSize,
    kotobaRomajiMode: initialPrefs.kotobaRomajiMode,
    kotobaQuizCount: initialPrefs.kotobaQuizCount,
    kotobaQuizEmojiOnId2Jp: initialPrefs.kotobaQuizEmojiOnId2Jp,
    kotobaBatchSize: initialPrefs.kotobaBatchSize,
    kotobaBatchByScope: initialPrefs.kotobaBatchByScope,
    kotobaAutoRequeue: initialPrefs.kotobaAutoRequeue,
    kotobaAutoAudio: initialPrefs.kotobaAutoAudio,
    kotobaRecallDir: initialPrefs.kotobaRecallDir,
    kotobaRecallCopyLock: initialPrefs.kotobaRecallCopyLock,
    kotobaRecallAutoKana: initialPrefs.kotobaRecallAutoKana,
    kotobaRecallBatch: initialPrefs.kotobaRecallBatch,
    kotobaRecallCount: initialPrefs.kotobaRecallCount,
    kotobaPreferRare: initialPrefs.kotobaPreferRare,
    kotobaFlippedMap: {},
    kotobaGridFilter: "all", // 'all' | 'unmastered' | 'mastered'
    kotobaGridPage: 0,
    kotobaFullPool: [],
    kotobaBatchOffset: 0,
    kotobaDeck: [],
    kotobaIdx: 0,
    kotobaFlipped: false,
    kotobaStreak: 0,
    kotobaSessionKnown: 0,
    kotobaSessionReview: 0,
    kotobaSessionWrongIds: [],
    kotobaRequeueCounts: {},
    kotobaIsWrongRetry: false,
    kotobaMcqOptions: [],
    kotobaMcqPicked: null,
    kotobaMcqCorrectIdx: 0,
    kotobaMcqForKey: "",
    kotobaRoundNotice: null,
    kotobaNewRecallAch: [],
    kotobaFinalKinds: [], // 'mcq' | 'recall'
    kotobaRecallInput: "",
    kotobaRecallAnswered: false,
    kotobaRecallOk: false,
    kotobaRecallHintClicks: 0,
    kotobaRecallHintUsed: false,
    kotobaRecallCopyLockPending: false,
    kotobaRecallCopyLockInput: "",
    kotobaRecallCopyLockOk: false,
    kotobaRecallBridgeUsed: false,
    kotobaRecallBridge: "type", // 'type' | 'blocks' | 'mcq'
    kotobaBlockForId: "",
    kotobaBlockPool: [],
    kotobaBlockPicked: [],
    kotobaRetryState: {},
    kotobaConsecutiveWrong: {},
    kotobaSessionTouchedIds: [],
    kotobaSessionCleanIds: [],
    kotobaSearch: "",
    kotobaSearchDir: "all",
    kotobaSearchGlobal: false,
    kotobaFocusId: "",
    overviewKotobaQuery: "",
    overviewKotobaDir: "all",
    overviewSrcMinna: true,
    overviewSrcIrodori: false,
    overviewKotobaShowAll: false,
    irodoriVocabLoading: false,
    irodoriVocabError: false,
    // Referensi state
    selectedRefId: (REFERENCES[0] && REFERENCES[0].id) || "warna",
    refGroupFilter: "all",
    refTab: "materi",
    flashcardMode: false,
    converterVal: 3800,
    selectedDate: 24,
    activeRefQuizObj: null,
    // Audio state
    hasJaVoice: null,
    voiceSwapGender: initialPrefs.voiceSwapGender,
    voiceMaleURI: initialPrefs.voiceMaleURI,
    voiceFemaleURI: initialPrefs.voiceFemaleURI,
    kaiwaPlaying: false,
    kaiwaLineIdx: -1,
    kaiwaHideId: false,
    kaiwaMuteGender: "none", // 'none' | 'male' | 'female'
    kaiwaWithIntro: true,
    kaiwaRepeatMode: false,
    kaiwaRepeatPause: false,
    kaiwaLastError: "",
    kaiwaCasualId: "kasual-01",
    kaiwaQuizActive: false,
    kaiwaQuizDeck: [],
    kaiwaQuizIdx: 0,
    kaiwaQuizPicked: null,
    kaiwaQuizCorrect: 0,
    kaiwaQuizLabel: "",
    kaiwaQuizScopeKey: "",
    // Mensetsu 33, Fondasi, & Statistik
    fondasiCategory: "dasar",
    mensetsuCat: "all",
    mensetsuOnlyRed: false,
    mensetsuSearch: "",
    mensetsuMode: "list", // 'list' | 'quiz'
    mensetsuQuizDeck: [],
    mensetsuQuizIdx: 0,
    mensetsuQuizPicked: null,
    mensetsuQuizCorrect: 0,
    statsFilterKind: "all",
    profileFeedbackMsg: "",
    confirmResetArmed: false,
    // Quiz state (NO TIMER!)
    quizIndices: [],
    currentStep: 0,
    answered: false,
    selectedOption: null,
    inputValue: "",
    isCorrectCurrent: false,
    results: {},
    wrongIds: [],
    quizModeLabel: "",
    quizIsWrongRetry: false,
    // Pengaturan & Sesi Tes Akhir Bab 1-25
    showEd1Archive: Boolean(initialPrefs.showEd1Archive),
    finalSetup: initialPrefs.finalSetup,
    finalPhase: "setup", // 'setup' | 'running' | 'result'
    finalSession: null,
    finalConfirmOpen: false,
    finalReviewFilter: "all" // 'all' | 'wrong' | 'correct' | 'flagged'
  };

  // ===== URL ROUTING (hash) =====
  // Rute PC:
  //   #/                    Peta Bab
  //   #/bab/12              Bab 12 · materi
  //   #/bab/12/kuis         Bab 12 · kuis
  //   #/bab/12/kaiwa        Bab 12 · kaiwa
  //   #/kana[/aturan…]      Modul Kana
  //   #/kotoba/12/flip      Kotoba (scope + mode)
  //   #/ref/warna[/kuis]    Referensi
  //   #/tes-akhir           Tes Akhir
  // Rute milik Mode Mobile (#/modul/12, #/kquiz) tetap diterima, supaya deep
  // link dari HP tidak berakhir di halaman kosong.
  const ROUTER = window.MNN_ROUTER || null;
  const KANA_TABS = ["hiragana", "katakana", "aturan", "kembar", "kuis", "town", "tulis", "baca", "kanji"];
  const KOTOBA_ROUTE_MODES = ["flip", "quiz", "recall", "final"];
  // Selama render awal / popstate, perubahan state tidak boleh menambah entri history.
  let applyingRoute = true;

  function buildRouteFromState() {
    if (!ROUTER) return "";
    if (state.view === "chapter" && state.selectedNum) {
      const parts = ["bab", state.selectedNum];
      if (state.activeTab === "kuis" || state.activeTab === "kaiwa" || state.activeTab === "dokkai" || state.activeTab === "choukai") parts.push(state.activeTab);
      return ROUTER.build(parts);
    }
    if (state.view === "kana") {
      const sub = state.kanaTab || "hiragana";
      return ROUTER.build(sub === "hiragana" ? ["kana"] : ["kana", sub]);
    }
    if (state.view === "kotoba") {
      return ROUTER.build(["kotoba", String(state.kotobaScope || "1"), state.kotobaMode || "flip"]);
    }
    if (state.view === "references") {
      const isMix = !!(state.activeRefQuizObj && state.activeRefQuizObj.refId === "mix");
      const refId = isMix ? "mix" : state.selectedRefId || (REFERENCES[0] && REFERENCES[0].id) || "warna";
      const parts = ["ref", refId];
      if (refId === "mensetsu") {
        if (state.mensetsuMode === "quiz" || state.refTab === "kuis") parts.push("kuis");
      } else if (state.refTab === "kuis") {
        parts.push("kuis");
      }
      return ROUTER.build(parts);
    }
    if (state.view === "final_exam") return ROUTER.build(["tes-akhir"]);
    if (state.view === "fondasi") return ROUTER.build(["fondasi"]);
    if (state.view === "stats") return ROUTER.build(["statistik"]);
    if (state.view === "kaiwa_casual") return ROUTER.build(["kaiwa", "kasual", state.kaiwaCasualId || "kasual-01"]);
    return ROUTER.build([]);
  }

  function syncRoute(opts) {
    if (!ROUTER) return;
    const hash = buildRouteFromState();
    if (!hash) return;
    if (applyingRoute) {
      ROUTER.replace(hash);
      return;
    }
    if (opts && opts.replace) ROUTER.replace(hash);
    else ROUTER.push(hash);
  }

  function applyRoute(parts) {
    const p = Array.isArray(parts) ? parts : [];
    const head = String(p[0] || "").toLowerCase();
    applyingRoute = true;
    try {
      if (head === "bab") {
        const num = Number(p[1]);
        const tab = ["kuis", "kaiwa", "dokkai", "choukai"].includes(p[2]) ? p[2] : "materi";
        if (getChapter(num)) openChapter(num, tab, { fromHistory: true });
        else renderOverview();
      } else if (head === "kana") {
        openKana(KANA_TABS.includes(p[1]) ? p[1] : "hiragana", { fromHistory: true });
      } else if (head === "kotoba") {
        // #/kotoba · #/kotoba/quiz · #/kotoba/12 · #/kotoba/12/quiz
        let scope = null;
        let mode = "flip";
        if (KOTOBA_ROUTE_MODES.includes(p[1])) mode = p[1];
        else if (p[1]) {
          scope = p[1];
          if (KOTOBA_ROUTE_MODES.includes(p[2])) mode = p[2];
        }
        openKotobaFlashcard(scope, mode, null, { fromHistory: true });
      } else if (head === "ref") {
        const tab = p[2] === "kuis" ? "kuis" : "materi";
        if (p[1] === "mix" && tab === "kuis") openRefMixQuiz();
        else openReferences(p[1], tab, { fromHistory: true });
      } else if (head === "tes-akhir") {
        openFinalExam({ fromHistory: true });
      } else if (head === "fondasi") {
        openFondasi({ fromHistory: true });
      } else if (head === "mensetsu") {
        openReferences("mensetsu", p[1] === "kuis" ? "kuis" : "materi", { fromHistory: true });
      } else if (head === "statistik") {
        openStats({ fromHistory: true });
      } else if (head === "kaiwa") {
        if (String(p[1] || "").toLowerCase() === "kasual") {
          openKaiwaCasual(p[2] || state.kaiwaCasualId, { fromHistory: true });
        } else {
          const num = Number(p[1]) || 1;
          if (getChapter(num)) openChapter(num, "kaiwa", { fromHistory: true });
          else openKaiwaCasual(state.kaiwaCasualId, { fromHistory: true });
        }
      } else if (head === "modul") {
        // Padanan rute Mode Mobile bila link PC dibuka tanpa gate HP.
        const num = Number(p[1]);
        if (getChapter(num)) openChapter(num, "kuis", { fromHistory: true });
        else renderOverview();
      } else if (head === "kquiz") {
        openKotobaFlashcard(null, "quiz", null, { fromHistory: true });
      } else {
        renderOverview();
      }
    } finally {
      applyingRoute = false;
      syncRoute({ replace: true });
    }
  }

  function activeProfile() {
    const p = profileStore.profiles[profileStore.activeId];
    if (p) {
      if (typeof ensureExtendedProfileFields === "function") ensureExtendedProfileFields(p);
      return p;
    }
    const firstId = Object.keys(profileStore.profiles)[0];
    if (firstId) {
      profileStore.activeId = firstId;
      if (typeof ensureExtendedProfileFields === "function") ensureExtendedProfileFields(profileStore.profiles[firstId]);
      return profileStore.profiles[firstId];
    }
    const fallback = createEmptyProfile("default", "Belajar Saya", "teman");
    profileStore.profiles.default = fallback;
    profileStore.activeId = "default";
    return fallback;
  }

  const DIAG_URL_FLAG = typeof location !== "undefined" && /(?:^|[?&])diagnostik=1(?:&|$)/.test(location.search || "");
  let diagnosticUnlocked = DIAG_URL_FLAG;
  let profileTitleTapCount = 0;

  function isDiagnosticUnlocked() {
    return diagnosticUnlocked;
  }

  function isTemanMode() {
    if (!isDiagnosticUnlocked()) return true;
    return activeProfile().userMode !== "perbaikan";
  }

  function persistProfiles() {
    try {
      localStorage.setItem(STORAGE_PROFILES_V3, JSON.stringify(profileStore));
      localStorage.setItem(STORAGE_PROGRESS, JSON.stringify(activeProfile().chapters || {}));
    } catch {
      // Ignore storage error
    }
  }

  function persistPrefs() {
    try {
      localStorage.setItem(STORAGE_PREFS_V3, JSON.stringify({
        showRomaji: state.showRomaji,
        speechRate: state.speechRate,
        sortMode: state.sortMode,
        kotobaEmojiSize: state.kotobaEmojiSize,
        kotobaRomajiMode: state.kotobaRomajiMode,
        kotobaQuizCount: state.kotobaQuizCount,
        kotobaQuizEmojiOnId2Jp: Boolean(state.kotobaQuizEmojiOnId2Jp),
        kotobaBatchSize: state.kotobaBatchSize,
        kotobaBatchByScope: state.kotobaBatchByScope,
        kotobaAutoRequeue: state.kotobaAutoRequeue,
        kotobaAutoAudio: state.kotobaAutoAudio,
        kotobaRecallDir: sanitizeKotobaRecallDir(state.kotobaRecallDir),
        kotobaRecallCopyLock: Boolean(state.kotobaRecallCopyLock),
        kotobaRecallAutoKana: Boolean(state.kotobaRecallAutoKana),
        kotobaRecallBatch: ["5", "10"].includes(String(state.kotobaRecallBatch)) ? String(state.kotobaRecallBatch) : "10",
        kotobaRecallCount: sanitizeKotobaRecallCount(state.kotobaRecallCount),
        kotobaPreferRare: Boolean(state.kotobaPreferRare),
        voiceSwapGender: Boolean(state.voiceSwapGender),
        voiceMaleURI: state.voiceMaleURI || "",
        voiceFemaleURI: state.voiceFemaleURI || "",
        showEd1Archive: Boolean(state.showEd1Archive),
        finalSetup: sanitizeFinalSetup(state.finalSetup)
      }));
    } catch {
      // Ignore storage error
    }
  }

  function loadTheme() {
    try {
      const saved = localStorage.getItem(STORAGE_THEME);
      return saved === "light" ? "light" : "dark";
    } catch {
      return "dark";
    }
  }

  function applyTheme(mode) {
    state.theme = mode;
    document.documentElement.setAttribute("data-theme", mode);
    const isDark = mode === "dark";
    const btn = document.getElementById("btnToggleTheme");
    const icon = document.getElementById("themeIcon");
    const label = document.getElementById("themeLabel");
    if (btn) btn.setAttribute("aria-pressed", String(isDark));
    if (icon) icon.textContent = isDark ? "🌙" : "☀️";
    if (label) label.textContent = isDark ? "Gelap" : "Terang";
    if (typeof document.querySelector === "function") {
      const metaTheme = document.querySelector('meta[name="theme-color"]');
      if (metaTheme) metaTheme.setAttribute("content", isDark ? "#141923" : "#f6f4ef");
    }
    try {
      localStorage.setItem(STORAGE_THEME, mode);
    } catch {
      // Ignore
    }
  }

  function applyRomajiState() {
    document.body.classList.toggle("hide-romaji", !state.showRomaji);
    const btn = document.getElementById("btnToggleRomaji");
    const lbl = document.getElementById("romajiLabel");
    if (btn) btn.setAttribute("aria-pressed", String(state.showRomaji));
    if (lbl) lbl.textContent = state.showRomaji ? "Romaji: ON" : "Romaji: OFF";
  }

  function updateTopProfileLabel() {
    const lbl = document.getElementById("topProfileLabel");
    if (lbl) lbl.textContent = activeProfile().name;
  }

  function isMastered(num) {
    const saved = activeProfile().chapters[num];
    return !!(saved && saved.bestPct >= 80);
  }


  // ===== QUIZ SCORE & WRONG BANK PERSISTENCE =====
  function quizScopeKey(ch) {
    if (!ch) return "unknown";
    if (ch.isKanaQuiz) return `kana_${ch.kanaSet || "all"}`;
    if (ch.isRefQuiz) return `ref_${ch.refId || "mix"}`;
    if (ch.isFinalExam) return "final_exam";
    return `ch_${ch.num}`;
  }

  function recordAnswerToWrongBank(ch, qId, ok) {
    const prof = activeProfile();
    const key = quizScopeKey(ch);
    const list = Array.isArray(prof.wrongBank[key]) ? [...prof.wrongBank[key]] : [];
    const idx = list.indexOf(qId);
    if (!ok && idx === -1) {
      list.push(qId);
      prof.wrongBank[key] = list;
      persistProfiles();
    } else if (ok && idx !== -1) {
      list.splice(idx, 1);
      if (list.length > 0) prof.wrongBank[key] = list;
      else delete prof.wrongBank[key];
      persistProfiles();
    }
  }

  function saveQuizScore(ch, correct, total) {
    if (!ch || total <= 0 || state.quizIsWrongRetry) return;
    const prof = activeProfile();
    const pct = Math.round((correct / total) * 100);

    if (ch.isKanaQuiz) {
      const kKey = ch.kanaSet || "all";
      const prev = prof.kana[kKey];
      prof.kana[kKey] = {
        correct: !prev || pct >= prev.bestPct ? correct : prev.correct,
        total: !prev || pct >= prev.bestPct ? total : prev.total,
        bestPct: prev ? Math.max(prev.bestPct, pct) : pct,
        attempts: (prev && prev.attempts ? prev.attempts : 0) + 1
      };
      if (typeof recordProfileHistory === "function") {
        recordProfileHistory(prof, { kind: "kana", scope: kKey, label: `Kuis Kana (${kKey})`, correct, total, pct });
      }
      persistProfiles();
      return;
    }

    if (ch.isRefQuiz) {
      const rKey = ch.refId || "mix";
      const prev = prof.refs[rKey];
      prof.refs[rKey] = {
        correct: !prev || pct >= prev.bestPct ? correct : prev.correct,
        total: !prev || pct >= prev.bestPct ? total : prev.total,
        bestPct: prev ? Math.max(prev.bestPct, pct) : pct,
        attempts: (prev && prev.attempts ? prev.attempts : 0) + 1
      };
      if (typeof recordProfileHistory === "function") {
        recordProfileHistory(prof, { kind: "refs", scope: rKey, label: ch.title || `Referensi (${rKey})`, correct, total, pct });
      }
      persistProfiles();
      return;
    }

    if (ch.isFinalExam) {
      const prev = prof.finalExam;
      prof.finalExam = {
        correct: !prev || pct >= prev.bestPct ? correct : prev.correct,
        total: !prev || pct >= prev.bestPct ? total : prev.total,
        bestPct: prev ? Math.max(prev.bestPct, pct) : pct,
        attempts: (prev && prev.attempts ? prev.attempts : 0) + 1
      };
      if (typeof recordProfileHistory === "function") {
        recordProfileHistory(prof, { kind: "exam", scope: "final", label: "Tes Akhir Gabungan (Bab 1–25)", correct, total, pct });
      }
      persistProfiles();
      return;
    }

    // Chapter quiz: simpan untuk set penuh atau sesi sampling dari bank.
    const isFullSet = total === ch.questions.length;
    const isSampledSet = !!ch.bankSize
      && total >= (ch.quizSampleMin || QUIZ_SAMPLE_MIN)
      && total <= (ch.quizSampleMax || QUIZ_SAMPLE_MAX);
    if (isFullSet || isSampledSet) {
      const prev = prof.chapters[ch.num];
      prof.chapters[ch.num] = {
        correct: !prev || pct >= prev.bestPct ? correct : prev.correct,
        total: !prev || pct >= prev.bestPct ? total : prev.total,
        bestPct: prev ? Math.max(prev.bestPct, pct) : pct,
        attempts: (prev && prev.attempts ? prev.attempts : 0) + 1
      };
      if (typeof recordProfileHistory === "function") {
        recordProfileHistory(prof, { kind: "modul", scope: String(ch.num), label: `Kuis Modul Bab ${ch.num}`, correct, total, pct });
      }
      persistProfiles();
      renderSidebar();
    }
  }

  function getSavedWrongCount(ch) {
    const key = quizScopeKey(ch);
    const list = activeProfile().wrongBank[key];
    return Array.isArray(list) ? list.length : 0;
  }

  function getSeenChapterIds(babNum) {
    const prof = activeProfile();
    if (!prof.seenBankIds || typeof prof.seenBankIds !== "object") prof.seenBankIds = {};
    const list = prof.seenBankIds[babNum];
    return Array.isArray(list) ? list : [];
  }

  function ensureSeenBankCounts(prof) {
    const p = prof || activeProfile();
    if (!p.seenBankIds || typeof p.seenBankIds !== "object") p.seenBankIds = {};
    if (!p.seenBankCounts || typeof p.seenBankCounts !== "object") p.seenBankCounts = {};
    Object.keys(p.seenBankIds).forEach((bab) => {
      if (p.seenBankCounts[bab] && typeof p.seenBankCounts[bab] === "object") return;
      const ids = Array.isArray(p.seenBankIds[bab]) ? p.seenBankIds[bab] : [];
      const map = {};
      ids.forEach((id) => { if (id) map[id] = 1; });
      p.seenBankCounts[bab] = map;
    });
    return p.seenBankCounts;
  }

  function getSeenBankCounts(babNum) {
    const prof = activeProfile();
    ensureSeenBankCounts(prof);
    const map = prof.seenBankCounts[babNum];
    if (map && typeof map === "object") return map;
    prof.seenBankCounts[babNum] = {};
    return prof.seenBankCounts[babNum];
  }

  function markChapterQuestionSeen(ch, qId) {
    if (!ch || !ch.bankSize || ch.isFinalExam || ch.isKanaQuiz || ch.isRefQuiz) return;
    if (state.quizIsWrongRetry) return;
    const prof = activeProfile();
    if (!prof.seenBankIds || typeof prof.seenBankIds !== "object") prof.seenBankIds = {};
    const counts = getSeenBankCounts(ch.num);
    counts[qId] = (Number(counts[qId]) || 0) + 1;
    const list = Array.isArray(prof.seenBankIds[ch.num]) ? [...prof.seenBankIds[ch.num]] : [];
    if (!list.includes(qId)) {
      list.push(qId);
      prof.seenBankIds[ch.num] = list;
    }
    persistProfiles();
  }

  // Buang ID soal lama yang sudah tidak ada di bank baru (mis. b1_1 -> b1-01).
  function pruneBankWrongBank() {
    const prof = activeProfile();
    let changed = false;
    Object.keys(prof.wrongBank || {}).forEach((key) => {
      const match = /^ch_(\d+)$/.exec(key);
      if (!match) return;
      const ch = getChapter(Number(match[1]));
      if (!ch || !ch.bankSize) return;
      const valid = new Set(ch.questions.map((q) => q.id));
      const list = Array.isArray(prof.wrongBank[key]) ? prof.wrongBank[key] : [];
      const next = list.filter((id) => valid.has(id));
      if (next.length !== list.length) {
        changed = true;
        if (next.length > 0) prof.wrongBank[key] = next;
        else delete prof.wrongBank[key];
      }
    });
    if (changed) persistProfiles();
  }

  function getTotalWrongCount() {
    const wb = activeProfile().wrongBank || {};
    return Object.values(wb).reduce((s, arr) => s + (Array.isArray(arr) ? arr.length : 0), 0);
  }

  function getSortedChapters() {
    const copy = [...ALL_CHAPTERS];
    if (isTemanMode() || state.sortMode === "book") {
      return copy.sort((a, b) => a.num - b.num);
    }
    return copy.sort((a, b) => {
      const rDiff = ZONE_META[a.zone].rank - ZONE_META[b.zone].rank;
      if (rDiff !== 0) return rDiff;
      if (a.num === 17) return -1;
      if (b.num === 17) return 1;
      return a.num - b.num;
    });
  }

  function getChapter(num) {
    return ALL_CHAPTERS.find((c) => c.num === num);
  }

  function getNextChapter(afterNum) {
    const ordered = getSortedChapters();
    const idx = ordered.findIndex((c) => c.num === afterNum);
    for (let i = idx + 1; i < ordered.length; i++) {
      if (!isMastered(ordered[i].num)) return ordered[i];
    }
    return ordered[(idx + 1) % ordered.length];
  }

  function updateCheatButtonLabel() {
    const lbl = document.getElementById("cheatBtnLabel");
    if (!lbl) return;
    if (state.view === "chapter" && state.selectedNum) {
      lbl.textContent = `Rumus Bab ${state.selectedNum}`;
    } else {
      lbl.textContent = "Rumus Cepat";
    }
  }

  // ===== RENDER CHEAT SHEET HTML =====
  function buildCheatSheetTablesHtml(cs) {
    return `
      ${cs.takeaway ? `<div class="cheatsheet-takeaway">💡 Kunci Utama: ${formatJpHtml(cs.takeaway)}</div>` : ""}
      <div class="cheatsheet-tables">
        ${cs.tables.map((t) => {
          const formulaCols = new Set(
            (t.headers || [])
              .map((h, idx) => (/rumus|pola|partikel|positif|negatif|konjugasi|perubahan/i.test(String(h || "")) ? idx : -1))
              .filter((idx) => idx >= 0)
          );
          return `
          <div>
            <div class="cheatsheet-subhead">${formatJpHtml(t.heading)}</div>
            <div class="table-wrap">
              <table class="vocab-table">
                <thead>
                  <tr>${t.headers.map((h) => `<th>${formatJpHtml(h)}</th>`).join("")}</tr>
                </thead>
                <tbody>
                  ${t.rows.map((r) => `
                    <tr>${r.map((cell, ci) => {
                      const cls = [ci === 0 ? "jp" : "", formulaCols.has(ci) ? "formula-cell" : ""].filter(Boolean).join(" ");
                      return `<td class="${cls}">${formatJpHtml(cell)}</td>`;
                    }).join("")}</tr>
                  `).join("")}
                </tbody>
              </table>
            </div>
          </div>
        `;
        }).join("")}
      </div>
    `;
  }

  // ===== SIDEBAR =====
  function renderSidebar() {
    const prof = activeProfile();
    const teman = isTemanMode();
    const masteredCount = ALL_CHAPTERS.filter((c) => isMastered(c.num)).length;
    const pct = Math.round((masteredCount / ALL_CHAPTERS.length) * 100);

    document.getElementById("sidebarProgressText").textContent = `${masteredCount} / ${ALL_CHAPTERS.length} bab`;
    document.getElementById("sidebarProgressFill").style.width = `${pct}%`;
    document.getElementById("sidebarProgressBar").setAttribute("aria-valuenow", String(masteredCount));

    const sortToggle = document.getElementById("sidebarSortToggle");
    if (sortToggle) sortToggle.hidden = teman;

    const sortPrioBtn = document.getElementById("btnSortPriority");
    if (sortPrioBtn) sortPrioBtn.textContent = "Prioritas Bug";
    document.querySelectorAll(".sort-btn").forEach((b) => {
      const active = b.dataset.sort === (teman ? "book" : state.sortMode);
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-selected", String(active));
    });

    const filterBox = document.getElementById("sidebarZoneFilters");
    if (filterBox) {
      const wantMode = teman ? "public" : "diag";
      if (filterBox.dataset.mode !== wantMode) {
        filterBox.dataset.mode = wantMode;
        state.zoneFilter = "all";
        filterBox.innerHTML = teman
          ? `
            <button type="button" class="filter-chip is-active" data-zone="all">Semua (25)</button>
            <button type="button" class="filter-chip" data-zone="1-12">Bab 1–12</button>
            <button type="button" class="filter-chip" data-zone="13-25">Bab 13–25</button>
            <button type="button" class="filter-chip chip-green" data-zone="done">Tuntas (≥80%)</button>
            <button type="button" class="filter-chip" data-zone="todo">Belum Tuntas</button>
          `
          : `
            <button type="button" class="filter-chip is-active" data-zone="all">Semua (25)</button>
            <button type="button" class="filter-chip chip-red" data-zone="errors">Khusus Eror (18)</button>
            <button type="button" class="filter-chip chip-red" data-zone="red">Merah (4)</button>
            <button type="button" class="filter-chip chip-orange" data-zone="orange">Oranye (3)</button>
            <button type="button" class="filter-chip chip-amber" data-zone="amber">Kuning (11)</button>
            <button type="button" class="filter-chip chip-green" data-zone="green">Hijau (7)</button>
          `;
        filterBox.querySelectorAll(".filter-chip").forEach((chip) => {
          chip.addEventListener("click", () => {
            state.zoneFilter = chip.dataset.zone;
            filterBox.querySelectorAll(".filter-chip").forEach((c) => c.classList.remove("is-active"));
            chip.classList.add("is-active");
            renderSidebar();
          });
        });
      }
    }

    const ordered = getSortedChapters();
    const filtered = state.zoneFilter === "all"
      ? ordered
      : state.zoneFilter === "1-12"
      ? ordered.filter((c) => c.num <= 12)
      : state.zoneFilter === "13-25"
      ? ordered.filter((c) => c.num >= 13)
      : state.zoneFilter === "done"
      ? ordered.filter((c) => isMastered(c.num))
      : state.zoneFilter === "todo"
      ? ordered.filter((c) => !isMastered(c.num))
      : state.zoneFilter === "errors"
      ? ordered.filter((c) => c.zone !== "green")
      : ordered.filter((c) => c.zone === state.zoneFilter);

    const listEl = document.getElementById("chapterList");
    listEl.innerHTML = filtered.map((ch) => {
      const selected = state.view === "chapter" && state.selectedNum === ch.num;
      const done = isMastered(ch.num);
      const saved = prof.chapters[ch.num];
      const badgeLabel = saved
        ? `${saved.bestPct}%`
        : teman
        ? `${ch.questions.length} soal`
        : esc(ch.oldScore);
      const badgeCls = done ? "zone-green" : teman && !saved ? "zone-neutral" : ZONE_META[ch.zone].cls;
      return `
        <button type="button" class="chapter-item ${selected ? "is-selected" : ""}" data-open-ch="${ch.num}">
          <div class="chapter-item-main">
            <div class="chapter-item-top">
              <span class="chapter-num">Bab ${ch.num}</span>
              ${done ? '<span class="mastered-badge" title="Tuntas ≥80%">✓</span>' : ""}
            </div>
            <span class="chapter-title-sm">${esc(ch.title)}</span>
          </div>
          <div class="chapter-meta-right">
            <span class="zone-pill ${badgeCls}">${badgeLabel}</span>
          </div>
        </button>
      `;
    }).join("");

    listEl.querySelectorAll("[data-open-ch]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const chNum = Number(btn.dataset.openCh);
        guardFinalExamExit(() => {
          openChapter(chNum, "materi");
          closeDrawer();
        });
      });
    });

    const navStateMap = {
      btnShowOverview: state.view === "overview",
      btnOpenKana: state.view === "kana",
      btnOpenKotoba: state.view === "kotoba",
      btnOpenRefs: state.view === "references",
      btnOpenFondasi: state.view === "fondasi",
      btnOpenStats: state.view === "stats",
      btnStartFinalExam: state.view === "final_exam"
    };
    Object.entries(navStateMap).forEach(([elId, isAct]) => {
      const el = document.getElementById(elId);
      if (el) el.classList.toggle("is-active", Boolean(isAct));
    });
  }


  // ===== KONTRAK KONTEKS ARSITEKTUR (ctx) & VIEW MODULES (ESM) =====
  // Antarmuka tunggal menuju modul fitur di web/core/*.js dan web/views/*.js (0 circular import).
  const ctx = {
    state,
    data: {
      ALL_CHAPTERS,
      ZONE_META,
      KAIWA_CASUAL,
      KAIWA_BOOK_QUIZ,
      CHOUKAI_BY_BAB,
      DOKKAI_BY_BAB,
      KANJI_CORE_DECK,
      MENSETSU_DATA,
      FONDASI_DATA,
      KANA_DATA,
      KOTOBA_BY_BAB,
      REFERENCES,
      KAIWA_BY_BAB,
      FINAL_EXAM,
      BANK_Q,
      FINAL_MAX_PER_BAB,
      FINAL_HARD_CAP,
      FINAL_BANK_CACHE,
      FINAL_BANK_SOURCE,
      pickSampleIndices,
      getAllKotoba,
      getAllEd2KotobaByBab,
      getRecallAchSummary,
      getSortedChapters,
      getChapter,
      getNextChapter
    },
    storage: {
      profileStore,
      sanitizeFinalSetup,
      createEmptyProfile,
      activeProfile,
      isDiagnosticUnlocked,
      isTemanMode,
      persistProfiles,
      persistPrefs,
      ensureProfileKotoba,
      isMastered,
      quizScopeKey,
      recordAnswerToWrongBank,
      saveQuizScore,
      getSavedWrongCount,
      getSeenChapterIds,
      getSeenBankCounts,
      markChapterQuestionSeen,
      ensureSeenBankCounts,
      getTotalWrongCount
    },
    audio: {},
    nav: {
      syncRoute,
      buildRouteFromState,
      applyRoute,
      renderOverview: (...args) => renderOverview(...args),
      openChapter: (...args) => openChapter(...args),
      openKana: (...args) => openKana(...args),
      openKotobaFlashcard: (...args) => openKotobaFlashcard(...args),
      openFinalExam: (...args) => openFinalExam(...args),
      guardFinalExamExit: (...args) => guardFinalExamExit(...args),
      openKaiwaCasual: (...args) => openKaiwaCasual(...args),
      openReferences: (...args) => openReferences(...args),
      openRefMixQuiz: (...args) => openRefMixQuiz(...args),
      openFondasi: (...args) => openFondasi(...args),
      openStats: (...args) => openStats(...args)
    },
    ui: {
      applyRomajiState,
      updateTopProfileLabel,
      updateCheatButtonLabel,
      buildCheatSheetTablesHtml,
      renderSidebar,
      resetQuiz: (...args) => resetQuiz(...args),
      renderQuizBody: (...args) => renderQuizBody(...args),
      startKanaQuiz: (...args) => startKanaQuiz(...args),
      fetchLazyAsset: (...args) => fetchLazyAsset(...args),
      toggleKotobaEmojiVisibility: (...args) => toggleKotobaEmojiVisibility(...args),
      getFilteredKotobaFlipPool: (...args) => getFilteredKotobaFlipPool(...args),
      getKotobaGridPageInfo: (...args) => getKotobaGridPageInfo(...args),
      renderKotobaFlipGrid: (...args) => renderKotobaFlipGrid(...args),
      renderChapterView: (...args) => renderChapterView(...args),
      renderChapterKaiwa: (...args) => renderChapterKaiwa(...args),
      renderChapterDokkai: (...args) => renderChapterDokkai(...args),
      renderChapterChoukai: (...args) => renderChapterChoukai(...args),
      renderKanaView: (...args) => renderKanaView(...args),
      renderKotobaView: (...args) => renderKotobaView(...args),
      renderFinalExamView: (...args) => renderFinalExamView(...args),
      renderReferencesView: (...args) => renderReferencesView(...args),
      renderKaiwaCasualView: (...args) => renderKaiwaCasualView(...args),
      renderFondasiView: (...args) => renderFondasiView(...args),
      renderStatsView: (...args) => renderStatsView(...args),
      openCheatModalForChapter: (...args) => openCheatModalForChapter(...args),
      openMasterCheatModal: (...args) => openMasterCheatModal(...args),
      openProfileModal: (...args) => openProfileModal(...args),
      startKaiwaAutoPlay: (...args) => startKaiwaAutoPlay(...args),
      buildKaiwaPanelParts: (...args) => buildKaiwaPanelParts(...args),
      wireKaiwaPanelControls: (...args) => wireKaiwaPanelControls(...args),
      renderNonExamplesHtml: (...args) => renderNonExamplesHtml(...args),
      renderMiniCheckHtml: (...args) => renderMiniCheckHtml(...args),
      bindMiniCheckHandlers: (...args) => bindMiniCheckHandlers(...args),
      startDesktopKaiwaQuiz: (...args) => startDesktopKaiwaQuiz(...args),
      renderDesktopKaiwaQuizHtml: (...args) => renderDesktopKaiwaQuizHtml(...args),
      wireDesktopKaiwaQuiz: (...args) => wireDesktopKaiwaQuiz(...args)
    }
  };

  // Fase 6A: Core Audio TTS ja-JP (diinisialisasi paling awal agar siap di seluruh view)
  const audioTts = createAudioTts(ctx);
  Object.assign(ctx.audio, audioTts);
  const {
    ttsBtnHtml,
    voiceKeyOf,
    detectJaVoices,
    getJapaneseVoiceList,
    resolveJapaneseVoice,
    describeVoiceRouterStatus,
    stopKaiwaPlayback,
    speakJapanese,
    kaiwaPlayback
  } = audioTts;

  // Fase 1: Modul View Kana & Kanji (Kana Town, Kana Writer, Kana Reading, Kanji Kotoba)
  const kanaKanjiView = createKanaKanjiView(ctx);
  const { startKanaQuiz, openKana, fetchLazyAsset, renderKanaView } = kanaKanjiView;

  // Fase 2: Modul View Kotoba (flip, search, quiz MCQ, recall ketik, & final kotoba)
  const kotobaView = createKotobaView(ctx);
  const {
    toggleKotobaEmojiVisibility,
    getKotobaRecallDirForCard,
    getActiveKotobaQuestionKind,
    openKotobaFlashcard,
    markKotobaCard,
    getFilteredKotobaFlipPool,
    getKotobaGridPageInfo,
    renderKotobaFlipGrid,
    renderKotobaView
  } = kotobaView;

  // Fase 3: Modul View Tes Akhir & Renderer Kuis Bersama
  const finalExamView = createFinalExamView(ctx);
  const {
    isFinalExamActive,
    clearFinalTimer,
    openExitExamModal,
    closeExitExamModal,
    confirmExitExam,
    guardFinalExamExit,
    openFinalExam,
    renderFinalExamView,
    submitFinalMcq,
    nextFinalQ,
    renderFinalExamRunning,
    renderQuizBody,
    submitMcq,
    nextQ
  } = finalExamView;

  // Fase 4: Modul View Bab (Materi, Lab Bab 17, Kaiwa, Dokkai, Choukai + AudioGate)
  const chapterView = createChapterView(ctx);
  const {
    openChapter,
    resetQuiz,
    renderChapterView,
    startKaiwaAutoPlay,
    buildKaiwaPanelParts,
    wireKaiwaPanelControls,
    renderChapterKaiwa,
    renderChapterDokkai,
    renderChapterChoukai,
    renderNonExamplesHtml,
    renderMiniCheckHtml,
    bindMiniCheckHandlers
  } = chapterView;

  // Fase 5A: Modul View Referensi, Kaiwa Kasual, Fondasi, Mensetsu 33, & Statistik
  const refsFondasiStatsView = createRefsFondasiStatsView(ctx);
  const {
    openReferences,
    openRefMixQuiz,
    renderReferencesView,
    startDesktopKaiwaQuiz,
    renderDesktopKaiwaQuizHtml,
    wireDesktopKaiwaQuiz,
    openKaiwaCasual,
    renderKaiwaCasualView,
    openFondasi,
    renderFondasiView,
    openStats,
    renderStatsView
  } = refsFondasiStatsView;

  // Fase 5B: Modul View Modals (Rumus Cepat, Profil/Audio/Backup JSON, & refreshActiveView)
  const modalsView = createModalsView(ctx);
  const {
    openCheatModalForChapter,
    openMasterCheatModal,
    closeCheatModal,
    openProfileModal,
    closeProfileModal,
    refreshActiveView,
    renderProfileModalBody
  } = modalsView;

  // Fase 6B: Modul View Overview / Peta Bab 1–25 & Global Kotoba Search
  const overviewView = createOverviewView(ctx);
  const { renderOverview } = overviewView;



  function closeDrawer() {
    document.getElementById("sidebar").classList.remove("is-open");
    document.getElementById("sidebarBackdrop").hidden = true;
    document.getElementById("btnToggleSidebar").setAttribute("aria-expanded", "false");
  }

  // ===== INIT =====
  function init() {
    applyTheme(state.theme);
    applyRomajiState();
    detectJaVoices();
    pruneBankWrongBank();
    if (typeof window !== "undefined" && "speechSynthesis" in window && window.speechSynthesis.addEventListener) {
      window.speechSynthesis.addEventListener("voiceschanged", () => {
        detectJaVoices();
        if (!state.kaiwaPlaying && state.view === "chapter" && state.activeTab === "kaiwa") {
          const ch = getChapter(state.selectedNum);
          if (ch && KAIWA_BY_BAB[ch.num]) renderChapterKaiwa(ch);
        } else if (!state.kaiwaPlaying && state.view === "kaiwa_casual") {
          renderKaiwaCasualView();
        }
      });
    }

    // URL routing: baca hash lebih dulu, baru render.
    if (ROUTER) {
      ROUTER.init("#/");
      ROUTER.onChange((parts) => {
        if (isFinalExamActive()) {
          // Tes Akhir sedang berjalan: Back tidak boleh jadi jalan pintas keluar.
          // push (bukan replace) agar entri tujuan Back tidak ikut tertimpa.
          ROUTER.push(buildRouteFromState());
          guardFinalExamExit(() => applyRoute(parts));
          return;
        }
        applyRoute(parts);
      });
      applyRoute(ROUTER.current());
    } else {
      renderOverview();
    }

    // Delegated TTS Audio handler (stops propagation so parent cards don't flip/trigger)
    document.addEventListener("click", (e) => {
      const speakBtn = e.target.closest("[data-speak]");
      if (speakBtn) {
        e.stopPropagation();
        const text = speakBtn.dataset.speak;
        const gender = speakBtn.dataset.speakGender || "neutral";
        const roleSlot = Number(speakBtn.dataset.speakSlot || 0);
        const roleTempo = speakBtn.dataset.speakTempo || "";
        if (state.kaiwaPlaying) stopKaiwaPlayback(true);
        speakJapanese(text, speakBtn, { gender, roleSlot, roleTempo });
      }
    });

    // Theme toggle
    document.getElementById("btnToggleTheme").addEventListener("click", () => {
      applyTheme(state.theme === "dark" ? "light" : "dark");
    });

    // Romaji toggle
    document.getElementById("btnToggleRomaji").addEventListener("click", () => {
      state.showRomaji = !state.showRomaji;
      applyRomajiState();
      persistPrefs();
    });

    // Dynamic Cheat Sheet button
    document.getElementById("btnOpenCheatSheet").addEventListener("click", () => {
      if (state.view === "chapter" && state.selectedNum) {
        openCheatModalForChapter(state.selectedNum);
      } else {
        openMasterCheatModal();
      }
    });
    document.getElementById("btnCloseCheatSheet").addEventListener("click", closeCheatModal);
    document.getElementById("cheatModal").addEventListener("click", (e) => {
      if (e.target.id === "cheatModal") closeCheatModal();
    });

    // Profile Modal
    document.getElementById("btnOpenProfile").addEventListener("click", () => {
      openProfileModal();
      closeDrawer();
    });
    const profTitleEl = document.getElementById("profileModalTitle");
    if (profTitleEl) {
      profTitleEl.addEventListener("click", () => {
        profileTitleTapCount += 1;
        if (profileTitleTapCount >= 5) {
          profileTitleTapCount = 0;
          diagnosticUnlocked = !diagnosticUnlocked;
          state.profileFeedbackMsg = diagnosticUnlocked
            ? "🔓 Mode Diagnostik Pribadi terbuka khusus di sesi ini."
            : "🔒 Mode Diagnostik Pribadi disembunyikan kembali.";
          refreshActiveView();
          renderProfileModalBody();
        }
      });
    }
    document.getElementById("btnCloseProfile").addEventListener("click", closeProfileModal);
    document.getElementById("profileModal").addEventListener("click", (e) => {
      if (e.target.id === "profileModal") closeProfileModal();
    });

    // Exit Exam Confirmation Modal + beforeunload Guardrail
    window.addEventListener("beforeunload", (e) => {
      if (isFinalExamActive()) {
        e.preventDefault();
        e.returnValue = "";
      }
    });
    const exitModal = document.getElementById("exitExamModal");
    const btnCloseExit = document.getElementById("btnCloseExitExam");
    const btnStayExam = document.getElementById("btnStayExam");
    const btnConfirmExit = document.getElementById("btnConfirmExitExam");
    if (btnCloseExit) btnCloseExit.addEventListener("click", closeExitExamModal);
    if (btnStayExam) btnStayExam.addEventListener("click", closeExitExamModal);
    if (exitModal) {
      exitModal.addEventListener("click", (e) => {
        if (e.target.id === "exitExamModal") closeExitExamModal();
      });
    }
    if (btnConfirmExit) btnConfirmExit.addEventListener("click", confirmExitExam);

    // Primary navigation buttons (dilindungi guardFinalExamExit saat Tes Akhir berjalan)
    document.getElementById("btnShowOverview").addEventListener("click", () => {
      guardFinalExamExit(() => {
        renderOverview();
        closeDrawer();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });
    document.getElementById("brandHome").addEventListener("click", () => {
      guardFinalExamExit(() => {
        renderOverview();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });
    document.getElementById("btnOpenKana").addEventListener("click", () => {
      guardFinalExamExit(() => {
        openKana(state.kanaTab || "hiragana");
        closeDrawer();
      });
    });
    const btnKotobaTop = document.getElementById("btnOpenKotoba");
    if (btnKotobaTop) {
      btnKotobaTop.addEventListener("click", () => {
        guardFinalExamExit(() => {
          openKotobaFlashcard(state.kotobaScope || "1", state.kotobaMode);
          closeDrawer();
        });
      });
    }
    document.getElementById("btnStartFinalExam").addEventListener("click", () => {
      guardFinalExamExit(() => {
        openFinalExam();
        closeDrawer();
      });
    });
    const btnSideFinal = document.getElementById("btnSidebarFinalExam");
    if (btnSideFinal) {
      btnSideFinal.addEventListener("click", () => {
        guardFinalExamExit(() => {
          openFinalExam();
          closeDrawer();
        });
      });
    }
    document.getElementById("btnOpenRefs").addEventListener("click", () => {
      guardFinalExamExit(() => {
        openReferences(state.selectedRefId, "materi");
        closeDrawer();
      });
    });
    const btnFondasi = document.getElementById("btnOpenFondasi");
    if (btnFondasi) {
      btnFondasi.addEventListener("click", () => {
        guardFinalExamExit(() => {
          openFondasi();
          closeDrawer();
        });
      });
    }
    const btnStats = document.getElementById("btnOpenStats");
    if (btnStats) {
      btnStats.addEventListener("click", () => {
        guardFinalExamExit(() => {
          openStats();
          closeDrawer();
        });
      });
    }

    const btnSwitchMobile = document.getElementById("btnSwitchToMobile");
    if (btnSwitchMobile) {
      btnSwitchMobile.addEventListener("click", () => {
        guardFinalExamExit(() => {
          try { localStorage.setItem("mnn_ui_mode", "mobile"); } catch {}
          window.location.href = "./mobile/";
        });
      });
    }

    // Sort buttons
    document.querySelectorAll(".sort-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.sortMode = btn.dataset.sort;
        persistPrefs();
        renderSidebar();
      });
    });

    // Zone filter chips
    document.querySelectorAll(".zone-filters .filter-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        state.zoneFilter = chip.dataset.zone;
        document.querySelectorAll(".zone-filters .filter-chip").forEach((c) => c.classList.remove("is-active"));
        chip.classList.add("is-active");
        renderSidebar();
      });
    });

    // Mobile drawer
    document.getElementById("btnToggleSidebar").addEventListener("click", () => {
      const sb = document.getElementById("sidebar");
      const open = !sb.classList.contains("is-open");
      sb.classList.toggle("is-open", open);
      document.getElementById("sidebarBackdrop").hidden = !open;
      document.getElementById("btnToggleSidebar").setAttribute("aria-expanded", String(open));
    });
    document.getElementById("sidebarBackdrop").addEventListener("click", closeDrawer);

    // Keyboard shortcuts
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (state.finalConfirmOpen && isFinalExamActive()) {
          state.finalConfirmOpen = false;
          renderFinalExamRunning();
          return;
        }
        closeExitExamModal();
        closeCheatModal();
        closeProfileModal();
        closeDrawer();
        return;
      }
      const exitModalEl = document.getElementById("exitExamModal");
      if ((exitModalEl && !exitModalEl.hidden) || state.finalConfirmOpen || !document.getElementById("cheatModal").hidden || !document.getElementById("profileModal").hidden) return;
      const tag = (e.target && e.target.tagName || "").toLowerCase();
      if (tag === "input" || tag === "select" || tag === "textarea") return;

      if (isFinalExamActive()) {
        const s = state.finalSession;
        const q = s.questions[s.step];
        if (!q) return;
        const rec = s.answers[q.id];
        if (q.type === "mcq" && ["1", "2", "3", "4"].includes(e.key)) {
          const idx = Number(e.key) - 1;
          if (idx < q.options.length && (s.correctionMode === "end" || !rec)) {
            submitFinalMcq(idx);
          }
        } else if (e.key === "Enter") {
          if (s.correctionMode === "drill" && rec) {
            e.preventDefault();
            nextFinalQ();
          } else if (s.correctionMode === "end" && s.timerMode !== "per_q" && s.step + 1 < s.questions.length) {
            e.preventDefault();
            nextFinalQ();
          }
        }
        return;
      }

      if (state.view === "kotoba" && (state.kotobaMode === "flip" || state.kotobaIdx < state.kotobaDeck.length)) {
        const cur = state.kotobaDeck[state.kotobaIdx];
        const qKind = getActiveKotobaQuestionKind();
        if (qKind === "flip") {
          if (e.key === " ") {
            e.preventDefault();
            const { visible } = getKotobaGridPageInfo(getFilteredKotobaFlipPool());
            const allOpen = visible.length > 0 && visible.every((w) => !!state.kotobaFlippedMap[w.id]);
            visible.forEach((w) => { state.kotobaFlippedMap[w.id] = !allOpen; });
            renderKotobaFlipGrid();
          }
        } else if (qKind === "recall") {
          if (e.key === "Enter" && state.kotobaRecallAnswered && !state.kotobaRecallCopyLockPending) {
            e.preventDefault();
            markKotobaCard(state.kotobaRecallOk, {
              dir: getKotobaRecallDirForCard(cur),
              hintUsed: state.kotobaRecallHintUsed,
              bridgeUsed: state.kotobaRecallBridgeUsed
            });
          }
        } else {
          if (state.kotobaMcqPicked === null && ["1", "2", "3", "4"].includes(e.key)) {
            const idx = Number(e.key) - 1;
            if (idx < state.kotobaMcqOptions.length) {
              state.kotobaMcqPicked = idx;
              if (state.kotobaAutoAudio && cur) speakJapanese(cur.kana);
              renderKotobaView();
            }
          } else if (e.key === "Enter" && state.kotobaMcqPicked !== null) {
            e.preventDefault();
            markKotobaCard(state.kotobaMcqPicked === state.kotobaMcqCorrectIdx);
          }
        }
        return;
      }

      const inQuiz = (state.view === "chapter" || state.view === "references" || state.view === "kana") && state.activeTab === "kuis";
      if (!inQuiz) return;
      const ch = state.view === "references"
        ? state.activeRefQuizObj
        : state.view === "kana"
        ? state.activeKanaQuizObj
        : getChapter(state.selectedNum);
      if (!ch || state.currentStep >= state.quizIndices.length) return;
      const q = ch.questions[state.quizIndices[state.currentStep]];
      if (q.type === "mcq" && !state.answered && ["1", "2", "3", "4"].includes(e.key)) {
        const idx = Number(e.key) - 1;
        if (idx < q.options.length) submitMcq(ch, idx);
      } else if (e.key === "Enter" && state.answered) {
        e.preventDefault();
        nextQ(ch);
      }
    });

    initPwa();
    if (typeof window !== "undefined" && typeof window.__mnnHideBootLoader === "function") {
      window.__mnnHideBootLoader();
    }
  }

  function initPwa() {
    let deferredPrompt = null;
    const installBtn = document.getElementById("btnInstallPwa");
    const dev = typeof detectDeviceProfile === "function" ? detectDeviceProfile() : { isHardPhone: false };

    if (installBtn && dev.isHardPhone) installBtn.hidden = true;

    if (typeof window !== "undefined" && window.addEventListener) {
      window.addEventListener("beforeinstallprompt", (e) => {
        if (e && e.preventDefault) e.preventDefault();
        if (dev.isHardPhone) return;
        deferredPrompt = e;
        if (installBtn) installBtn.hidden = false;
      });
      window.addEventListener("appinstalled", () => {
        deferredPrompt = null;
        if (installBtn) installBtn.hidden = true;
      });
    }

    if (installBtn) {
      installBtn.addEventListener("click", async () => {
        if (!deferredPrompt) return;
        try {
          deferredPrompt.prompt();
          if (deferredPrompt.userChoice) await deferredPrompt.userChoice;
        } catch {}
        deferredPrompt = null;
        installBtn.hidden = true;
      });
    }

    if (
      typeof navigator !== "undefined"
      && "serviceWorker" in navigator
      && navigator.serviceWorker
      && typeof navigator.serviceWorker.register === "function"
      && typeof window !== "undefined"
      && window.location
      && (window.location.protocol === "https:" || window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1")
    ) {
      window.addEventListener("load", () => {
        navigator.serviceWorker.register(`./sw.js?v=${ASSET_VERSION || "20261228-v77"}`).catch(() => {});
      });
    }
  }

  if (document.readyState === "complete" || document.readyState === "interactive") {
    init();
  } else {
    document.addEventListener("DOMContentLoaded", init);
  }
