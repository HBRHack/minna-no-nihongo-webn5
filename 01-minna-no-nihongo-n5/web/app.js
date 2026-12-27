/* Studio Lengkap Minna no Nihongo I (Bab 1 – 25) + Kana + 21 Referensi + Audio + Multi-Profil localStorage
 * - Menggabungkan Bab 17 ASLI (bab-17.js) secara utuh tanpa membuat ulang
 * - Penyimpanan lokal penuh per perangkat & per profil (Bab 1–25, Kana, Referensi, Tes Akhir, Wrong Bank, Preferensi Audio/Romaji)
 * - Mode Teman/Pemula (0% bersih) vs Mode Diagnostik Tes Lama (47/100)
 * - Audio pelafalan Jepang (Web Speech API ja-JP, 0.75x & 1.0x)
 * - 100% Tanpa Batas Waktu (No Timer)
 */
(function () {
  "use strict";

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
    summarizeSkillBabProgress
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

  // ===== JAPANESE AUDIO (WEB SPEECH API ja-JP) =====
  function ttsBtnHtml(jpText, extraCls, gender, roleSlot, roleTempo) {
    const cleaned = cleanJpSpeech(jpText);
    if (!cleaned || !hasJapaneseText(cleaned)) return "";
    const gAttr = gender ? ` data-speak-gender="${esc(gender)}"` : "";
    const sAttr = Number.isFinite(Number(roleSlot)) && Number(roleSlot) >= 0 ? ` data-speak-slot="${Number(roleSlot)}"` : "";
    const tAttr = roleTempo !== undefined && roleTempo !== null && roleTempo !== "" ? ` data-speak-tempo="${esc(String(roleTempo))}"` : "";
    return `<button type="button" class="tts-btn ${extraCls || ""}" data-speak="${esc(cleaned)}"${gAttr}${sAttr}${tAttr} aria-label="Dengarkan audio Jepang" title="Putar pelafalan Jepang (🔊)">🔊</button>`;
  }

  const MALE_VOICE_RE = /keita|ichiro|otoya|takumi|daichi|naoki|kenji|\bmale\b|ja-jp-x-jab|ja-jp-x-jad|\bjab\b|\bjad\b/i;
  const FEMALE_VOICE_RE = /nanami|haruka|ayumi|kyoko|mizuki|kaho|mayu|o-ren|\bfemale\b|ja-jp-x-jac|ja-jp-x-htm|\bjac\b|\bhtm\b/i;
  const GOOGLE_FEMALE_DEFAULT_RE = /google\s*(?:日本語|japanese)/i;
  const CLOUD_VOICE_RE = /online|natural|google/i;
  const KAIWA_TEMPO_FACTORS = {
    berwibawa: 0.76,
    tenang: 0.80,
    normal: 1.0,
    lincah: 1.15
  };
  const FEMALE_TEMPO_FACTORS = {
    berwibawa: 0.74,
    tenang: 0.74,
    normal: 1.0,
    lincah: 1.18
  };

  function resolveTempoFactor(roleTempo, slot, singleVoiceShared, effectiveGender) {
    if (typeof roleTempo === "number" && Number.isFinite(roleTempo)) {
      return Math.min(1.35, Math.max(0.65, roleTempo));
    }
    if (typeof roleTempo === "string" && roleTempo.trim()) {
      const key = roleTempo.trim().toLowerCase();
      const map = effectiveGender === "female" ? FEMALE_TEMPO_FACTORS : KAIWA_TEMPO_FACTORS;
      if (Object.prototype.hasOwnProperty.call(map, key)) {
        return map[key];
      }
      const parsed = Number(key);
      if (Number.isFinite(parsed) && parsed > 0) {
        return Math.min(1.35, Math.max(0.65, parsed));
      }
    }
    if (singleVoiceShared && slot > 0) {
      return slot === 1 ? 0.86 : 1.10;
    }
    return 1.0;
  }

  function isCloudNeuralVoice(v) {
    if (!v) return false;
    if (v.localService === false) return true;
    const vTag = `${v.name || ""} ${v.voiceURI || ""}`;
    return CLOUD_VOICE_RE.test(vTag);
  }

  function voiceKeyOf(v) {
    return v ? (v.voiceURI || v.name || "") : "";
  }

  function detectJaVoices() {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      state.hasJaVoice = false;
      return [];
    }
    const voices = window.speechSynthesis.getVoices() || [];
    if (voices.length > 0) {
      state.hasJaVoice = filterJapaneseVoices(voices).length > 0;
    }
    return voices;
  }

  function getJapaneseVoiceList() {
    return filterJapaneseVoices(detectJaVoices());
  }

  function applySlotPitchRate(voice, effectiveGender, slot, baseRate, tier, forcedSingleFallback, allowAutoPitchFix, roleTempo) {
    const vTag = `${(voice && voice.name) || ""} ${(voice && voice.voiceURI) || ""}`;
    const isFemaleSoundingMale = allowAutoPitchFix
      && effectiveGender === "male"
      && voice
      && !MALE_VOICE_RE.test(vTag)
      && (FEMALE_VOICE_RE.test(vTag) || GOOGLE_FEMALE_DEFAULT_RE.test(vTag));

    const hasExplicitTempo = roleTempo !== undefined && roleTempo !== null && String(roleTempo).trim() !== "";
    const tempoFactor = resolveTempoFactor(roleTempo, slot, true, effectiveGender);
    const calcRate = (fallbackFactor) => {
      const f = hasExplicitTempo ? tempoFactor : (slot > 0 ? tempoFactor : fallbackFactor);
      return Number(Math.min(1.5, Math.max(0.55, baseRate * f)).toFixed(2));
    };

    if (forcedSingleFallback || isFemaleSoundingMale) {
      if (effectiveGender === "male") {
        const pitch = slot > 0 ? 0.72 : 0.85;
        const rate = calcRate(0.95);
        return {
          voice,
          pitch,
          rate,
          tier,
          label: voice ? `${voice.name} (Pitch ${pitch} · ${rate}×)` : `Fallback Pria (Pitch ${pitch})`
        };
      }
      if (effectiveGender === "female") {
        const pitch = slot > 0 ? 1.24 : 1.12;
        const rate = calcRate(1.0);
        return {
          voice,
          pitch,
          rate,
          tier,
          label: voice ? `${voice.name} (Pitch ${pitch} · ${rate}×)` : `Fallback Wanita (Pitch ${pitch})`
        };
      }
    }

    if (slot > 0 && effectiveGender === "male") {
      const rate = calcRate(0.86);
      return {
        voice,
        pitch: 0.82,
        rate,
        tier,
        label: voice ? `${voice.name} (${rate}×)` : `Pria #${slot + 1} (${rate}×)`
      };
    }
    if (slot > 0 && effectiveGender === "female") {
      const rate = calcRate(0.86);
      return {
        voice,
        pitch: 1.16,
        rate,
        tier,
        label: voice ? `${voice.name} (${rate}×)` : `Wanita #${slot + 1} (${rate}×)`
      };
    }
    const rate = calcRate(1.0);
    return {
      voice,
      pitch: 1.0,
      rate,
      tier,
      label: (voice && voice.name) || "Default ja-JP"
    };
  }

  function resolveJapaneseVoice(gender, roleSlot, roleTempo) {
    const baseRate = state.speechRate || 1.0;
    const slot = Math.max(0, Number(roleSlot) || 0);
    const normGender = gender === "male" || gender === "female" ? gender : "neutral";
    const effectiveGender = normGender === "neutral"
      ? "neutral"
      : (state.voiceSwapGender ? (normGender === "male" ? "female" : "male") : normGender);

    const jpVoices = getJapaneseVoiceList();
    const tagOf = (v) => `${(v && v.name) || ""} ${(v && v.voiceURI) || ""}`;

    // Manual override via Pengaturan Audio
    const manualURI = effectiveGender === "male"
      ? state.voiceMaleURI
      : effectiveGender === "female"
        ? state.voiceFemaleURI
        : "";
    if (manualURI) {
      const manualVoice = jpVoices.find((v) => voiceKeyOf(v) === manualURI);
      if (manualVoice) {
        return applySlotPitchRate(manualVoice, effectiveGender, slot, baseRate, 1, false, false, roleTempo);
      }
    }

    const malePool = jpVoices.filter((v) => MALE_VOICE_RE.test(tagOf(v)));
    const femalePool = jpVoices.filter((v) => FEMALE_VOICE_RE.test(tagOf(v)));
    const googleFemale = jpVoices.find((v) => GOOGLE_FEMALE_DEFAULT_RE.test(tagOf(v))) || null;

    // Prioritas 1: Deteksi nama suara spesifik pria vs wanita
    if (effectiveGender === "male" && malePool.length > 0) {
      const chosen = malePool[slot % malePool.length];
      const needPitchSplit = malePool.length === 1 ? slot : (slot >= malePool.length ? slot : 0);
      return applySlotPitchRate(chosen, "male", needPitchSplit, baseRate, 1, false, true, roleTempo);
    }
    if (effectiveGender === "female" && femalePool.length > 0) {
      const chosen = femalePool[slot % femalePool.length];
      const needPitchSplit = femalePool.length === 1 ? slot : (slot >= femalePool.length ? slot : 0);
      return applySlotPitchRate(chosen, "female", needPitchSplit, baseRate, 1, false, true, roleTempo);
    }

    // Prioritas 2: 2+ suara ja-JP tanpa label gender lengkap -> pasangkan suara berbeda (Google 日本語 cenderung wanita)
    if (jpVoices.length >= 2 && (effectiveGender === "male" || effectiveGender === "female")) {
      let vMale = malePool[0] || null;
      let vFemale = femalePool[0] || (!vMale || googleFemale !== vMale ? googleFemale : null) || null;
      if (!vMale) {
        vMale = jpVoices.find((v) => v !== vFemale && !GOOGLE_FEMALE_DEFAULT_RE.test(tagOf(v)))
          || jpVoices.find((v) => v !== vFemale)
          || jpVoices[0];
      }
      if (!vFemale || vFemale === vMale) {
        vFemale = jpVoices.find((v) => v !== vMale) || jpVoices[1];
      }
      const chosen = effectiveGender === "male" ? vMale : vFemale;
      return applySlotPitchRate(chosen, effectiveGender, slot, baseRate, 2, false, true, roleTempo);
    }

    // Prioritas 3: Fallback tunggal via pitch & rate
    const single = jpVoices[0] || null;
    if (effectiveGender === "male" || effectiveGender === "female") {
      return applySlotPitchRate(single, effectiveGender, slot, baseRate, 3, true, true, roleTempo);
    }
    return {
      voice: single,
      pitch: 1.0,
      rate: baseRate,
      tier: single ? 1 : 3,
      label: (single && single.name) || "Default ja-JP"
    };
  }

  function describeVoiceRouterStatus() {
    const jpVoices = getJapaneseVoiceList();
    const m0 = resolveJapaneseVoice("male", 0);
    const m1 = resolveJapaneseVoice("male", 1);
    const f0 = resolveJapaneseVoice("female", 0);
    const swapTag = state.voiceSwapGender ? " [Mode Tukar Pria↔Wanita Aktif]" : "";
    if (jpVoices.length === 0) {
      return `⚠️ Suara ja-JP belum terdeteksi; Fallback Prioritas 3 aktif (Pria #1 pitch 0.85 · Pria #2 pitch 0.72 · Wanita pitch 1.12)${swapTag}.`;
    }
    const cloudNote = isCloudNeuralVoice(m0.voice) || isCloudNeuralVoice(f0.voice)
      ? " · Cloud/Edge Neural: pembeda multi-tokoh via tempo bicara"
      : "";
    const multiMale = m1.pitch !== m0.pitch || m1.rate !== m0.rate || voiceKeyOf(m1.voice) !== voiceKeyOf(m0.voice)
      ? ` · Pria #2: ${m1.label}`
      : "";
    return `✓ ${jpVoices.length} suara ja-JP${swapTag} · Pria #1: [P${m0.tier}] ${m0.label}${multiMale} · Wanita: [P${f0.tier}] ${f0.label}${cloudNote}`;
  }

  function updateKaiwaErrorBannerDom() {
    const banner = document.getElementById("kaiwaErrorBanner");
    if (!banner) return;
    if (state.kaiwaLastError) {
      banner.hidden = false;
      banner.textContent = `⚠️ ${state.kaiwaLastError}`;
    } else {
      banner.hidden = true;
      banner.textContent = "";
    }
  }

  let kaiwaTimerId = null;
  let kaiwaRunToken = 0;
  let ttsSpeakTimerId = null;
  let ttsWatchdogTimerId = null;
  let ttsSpeakToken = 0;
  let activeSpeakBtn = null;

  function stopKaiwaPlayback(rerender) {
    kaiwaRunToken += 1;
    ttsSpeakToken += 1;
    if (kaiwaTimerId !== null) {
      clearTimeout(kaiwaTimerId);
      kaiwaTimerId = null;
    }
    if (ttsSpeakTimerId !== null) {
      clearTimeout(ttsSpeakTimerId);
      ttsSpeakTimerId = null;
    }
    if (ttsWatchdogTimerId !== null) {
      clearTimeout(ttsWatchdogTimerId);
      ttsWatchdogTimerId = null;
    }
    if (activeSpeakBtn) {
      activeSpeakBtn.classList.remove("is-speaking");
      activeSpeakBtn = null;
    }
    if (typeof window !== "undefined") {
      window.__mnnActiveUtter = null;
      if ("speechSynthesis" in window && window.speechSynthesis.cancel) {
        try { window.speechSynthesis.cancel(); } catch {}
      }
    }
    const wasPlaying = state.kaiwaPlaying || state.kaiwaLineIdx !== -1 || state.choukaiPlaying || state.dokkaiPlaying;
    state.kaiwaPlaying = false;
    state.kaiwaLineIdx = -1;
    state.kaiwaRepeatPause = false;
    state.choukaiPlaying = false;
    state.dokkaiPlaying = false;
    state.choukaiPlayToken += 1;
    if (rerender && wasPlaying) {
      if (state.view === "chapter" && state.activeTab === "kaiwa") {
        const ch = getChapter(state.selectedNum);
        if (ch) renderChapterKaiwa(ch);
      } else if (state.view === "chapter" && state.activeTab === "dokkai") {
        const ch = getChapter(state.selectedNum);
        if (ch) renderChapterDokkai(ch);
      } else if (state.view === "chapter" && state.activeTab === "choukai") {
        const ch = getChapter(state.selectedNum);
        if (ch) renderChapterChoukai(ch);
      } else if (state.view === "kaiwa_casual") {
        renderKaiwaCasualView();
      }
    }
  }

  function speakJapanese(rawText, triggerEl, opts) {
    const text = cleanJpSpeech(rawText);
    if (!text) return;
    const options = opts && typeof opts === "object" ? opts : {};
    const audioSupport = assessN5AudioSupport(typeof window !== "undefined" ? window : null);
    if (!audioSupport.supported) {
      if (typeof options.onError === "function") options.onError("unsupported");
      else if (typeof options.onEnd === "function") options.onEnd();
      else openProfileModal("Browser kamu belum mendukung Web Speech API untuk audio teks-ke-suara.");
      return;
    }
    try {
      const synth = window.speechSynthesis;
      if (ttsSpeakTimerId !== null) {
        clearTimeout(ttsSpeakTimerId);
        ttsSpeakTimerId = null;
      }
      if (ttsWatchdogTimerId !== null) {
        clearTimeout(ttsWatchdogTimerId);
        ttsWatchdogTimerId = null;
      }
      if (activeSpeakBtn && activeSpeakBtn !== triggerEl) {
        activeSpeakBtn.classList.remove("is-speaking");
      }
      const speakToken = ++ttsSpeakToken;
      const wasActive = Boolean(synth.speaking || synth.pending);
      if (wasActive && synth.cancel) {
        try { synth.cancel(); } catch {}
      }

      const startSpeak = () => {
        if (speakToken !== ttsSpeakToken) return;
        const utter = new SpeechSynthesisUtterance(text);
        const cfg = resolveJapaneseVoice(options.gender, options.roleSlot, options.roleTempo);
        utter.lang = "ja-JP";
        utter.rate = cfg.rate;
        utter.pitch = cfg.pitch;
        if (cfg.voice) utter.voice = cfg.voice;

        // Cegah Chromium garbage-collect utterance saat audio belum selesai
        window.__mnnActiveUtter = utter;
        activeSpeakBtn = triggerEl || null;
        if (triggerEl) triggerEl.classList.add("is-speaking");

        let finished = false;
        let started = false;
        const clearWatchdog = () => {
          if (ttsWatchdogTimerId !== null) {
            clearTimeout(ttsWatchdogTimerId);
            ttsWatchdogTimerId = null;
          }
        };
        const done = () => {
          if (finished) return;
          finished = true;
          clearWatchdog();
          if (window.__mnnActiveUtter === utter) window.__mnnActiveUtter = null;
          if (triggerEl) triggerEl.classList.remove("is-speaking");
          if (activeSpeakBtn === triggerEl) activeSpeakBtn = null;
          if (speakToken === ttsSpeakToken && typeof options.onEnd === "function") options.onEnd();
        };

        utter.onstart = () => {
          started = true;
          clearWatchdog();
          if (state.kaiwaLastError) {
            state.kaiwaLastError = "";
            updateKaiwaErrorBannerDom();
          }
          if (speakToken === ttsSpeakToken && typeof options.onStart === "function") options.onStart();
        };
        utter.onend = done;
        utter.onerror = (ev) => {
          const errCode = ev && ev.error ? String(ev.error) : "";
          const isCancel = errCode === "canceled" || errCode === "interrupted";
          clearWatchdog();
          if (!isCancel && errCode) {
            const vLabel = cfg.voice ? ` (${cfg.voice.name})` : "";
            state.kaiwaLastError = `Audio browser error (${errCode})${vLabel}. Coba klik "⇄ Tukar Suara" atau ganti suara di Pengaturan Audio.`;
            updateKaiwaErrorBannerDom();
            if (speakToken === ttsSpeakToken && typeof options.onError === "function") {
              finished = true;
              if (window.__mnnActiveUtter === utter) window.__mnnActiveUtter = null;
              if (triggerEl) triggerEl.classList.remove("is-speaking");
              if (activeSpeakBtn === triggerEl) activeSpeakBtn = null;
              options.onError(errCode);
              return;
            }
          }
          done();
        };

        if (options.watchdog) {
          ttsWatchdogTimerId = setTimeout(() => {
            ttsWatchdogTimerId = null;
            if (!started && !synth.speaking && speakToken === ttsSpeakToken && !finished) {
              finished = true;
              try { if (synth.cancel) synth.cancel(); } catch {}
              if (window.__mnnActiveUtter === utter) window.__mnnActiveUtter = null;
              if (triggerEl) triggerEl.classList.remove("is-speaking");
              if (activeSpeakBtn === triggerEl) activeSpeakBtn = null;
              if (typeof options.onError === "function") options.onError("timeout");
              else if (typeof options.onEnd === "function") options.onEnd();
            }
          }, N5_AUDIO_STARTUP_WATCHDOG_MS);
        }

        if (synth.resume) {
          try { synth.resume(); } catch {}
        }
        synth.speak(utter);
      };

      if (wasActive) {
        ttsSpeakTimerId = setTimeout(() => {
          ttsSpeakTimerId = null;
          startSpeak();
        }, 50);
      } else {
        startSpeak();
      }
    } catch (err) {
      state.kaiwaLastError = `Gagal memulai audio browser (${err && err.message ? err.message : "unknown"}).`;
      updateKaiwaErrorBannerDom();
      if (triggerEl) triggerEl.classList.remove("is-speaking");
      if (typeof options.onError === "function") options.onError("exception");
      else if (typeof options.onEnd === "function") options.onEnd();
    }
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

  // ===== OVERVIEW PETA BAB 1–25 =====
  function renderOverview() {
    stopKaiwaPlayback();
    state.view = "overview";
    state.selectedNum = null;
    updateCheatButtonLabel();
    syncRoute();
    updateTopProfileLabel();
    renderSidebar();

    const ws = document.getElementById("workspace");
    const prof = activeProfile();
    const teman = isTemanMode();
    const masteredCount = ALL_CHAPTERS.filter((c) => isMastered(c.num)).length;
    const totalPerBabQ = ALL_CHAPTERS.reduce((s, c) => s + c.questions.length, 0);
    const totalRefQ = REFERENCES.reduce((s, r) => s + r.questions.length, 0);
    const grandTotalQ = totalPerBabQ + KANA_DATA.questions.length + totalRefQ + FINAL_EXAM.length;
    const nextTarget = getSortedChapters().find((c) => !isMastered(c.num)) || getChapter(17);

    const groups = teman
      ? [
          { key: "b1-5",   range: [1, 5],   title: "Bagian 1 · Bab 1 – 5 — Fondasi Kalimat, Benda, Tempat, Waktu, & Arah" },
          { key: "b6-10",  range: [6, 10],  title: "Bagian 2 · Bab 6 – 10 — Aktivitas, Memberi-Menerima, Kata Sifat, & Keberadaan" },
          { key: "b11-15", range: [11, 15], title: "Bagian 3 · Bab 11 – 15 — Satuan Hitung, Perbandingan, Keinginan, Bentuk -Te, & Izin" },
          { key: "b16-20", range: [16, 20], title: "Bagian 4 · Bab 16 – 20 — Urutan Aksi, Bentuk -Nai, Kamus, Bentuk -Ta, & Bentuk Biasa" },
          { key: "b21-25", range: [21, 25], title: "Bagian 5 · Bab 21 – 25 — Pendapat, Anak Kalimat, Klausa Waktu/Syarat, & Pengandaian" }
        ]
      : [
          { key: "red",    title: "1. Zona Merah — Skor Tes Lama 0/4 (Prioritas Utama)" },
          { key: "orange", title: "2. Zona Oranye — Skor Tes Lama 1/4 (Termasuk Bab 17 Lengkap + Lab Konjugasi)" },
          { key: "amber",  title: "3. Zona Kuning — Skor Tes Lama 2/4 (Rapikan Detail Konjugasi & Partikel)" },
          { key: "green",  title: "4. Zona Hijau — Skor Tes Lama 3/4–4/4 (Materi Lengkap & Review)" }
        ];

    const groupsHtml = groups.map((g) => {
      const items = teman && g.range
        ? ALL_CHAPTERS.filter((c) => c.num >= g.range[0] && c.num <= g.range[1]).sort((a, b) => a.num - b.num)
        : ALL_CHAPTERS.filter((c) => c.zone === g.key).sort((a, b) => a.num - b.num);
      return `
        <section class="zone-section">
          <div class="zone-section-head">
            <h2>${esc(g.title)}</h2>
            <span class="zone-pill ${teman ? "zone-neutral" : ZONE_META[g.key].cls}">${items.length} bab</span>
          </div>
          <div class="zone-grid">
            ${items.map((ch) => {
              const saved = prof.chapters[ch.num];
              const done = isMastered(ch.num);
              ensureProfileKotoba(prof);
              const kSc = prof.kotoba.chapterScores[ch.num];
              const kRecSc = prof.kotoba.recallChapterScores[ch.num];
              const kDone = !!(kSc && kSc.bestPct >= 80);
              const pillCls = done ? "zone-green" : teman && !saved ? "zone-neutral" : saved && teman ? "zone-amber" : ZONE_META[ch.zone].cls;
              const pillTxt = done
                ? `✓ Tuntas (${saved.bestPct}%)`
                : saved
                ? `Skor terbaik: ${saved.bestPct}%`
                : teman
                ? "Belum dikerjakan"
                : `Tes lama: ${ch.oldScore}`;
              return `
                <button type="button" class="chapter-card" data-open-ch="${ch.num}">
                  <div class="chapter-card-top">
                    <span class="zone-pill ${pillCls}">${pillTxt}</span>
                    <span class="zone-pill ${kDone ? "zone-green" : "zone-neutral"}">
                      ${kSc ? `🃏 ABCD ${kSc.bestPct}%` : `${ch.questions.length} soal`}${kRecSc ? ` · ✍️ ${kRecSc.bestPct}%` : ""}
                    </span>
                  </div>
                  <h3>Bab ${ch.num}: ${esc(ch.title)}</h3>
                  ${!teman ? `<p class="chapter-card-bug">${esc(ch.shortBug)}</p>` : ""}
                  <div class="chapter-card-foot">
                    <span>Materi + Kotoba + Audio 🔊</span>
                    <span>Buka Bab ${ch.num} →</span>
                  </div>
                </button>
              `;
            }).join("")}
          </div>
        </section>
      `;
    }).join("");

    const kanaBest = prof.kana && prof.kana.all ? `${prof.kana.all.bestPct}%` : "40 soal";
    const finalBest = prof.finalExam ? `${prof.finalExam.bestPct}%` : `${FINAL_EXAM.length} soal`;
    const totalKotoba = getAllKotoba().length;
    ensureProfileKotoba(prof);
    const kotobaHafal = prof.kotoba.masteredIds.length;
    const kotobaBabTuntas = ALL_CHAPTERS.filter((c) => prof.kotoba.chapterScores[c.num] && prof.kotoba.chapterScores[c.num].bestPct >= 80).length;
    const recallAch = getRecallAchSummary(prof);
    let irodoriDoneCount = 0;
    let irodoriVerifiedCount = 0;
    const validCandoKeyRe = /^(?:0[1-9]|[1-6][0-9]|7[0-9])$/;
    try {
      const irRaw = JSON.parse(localStorage.getItem("mnn_irodori_a1_v1") || "{}");
      if (irRaw && irRaw.candoDone && typeof irRaw.candoDone === "object" && !Array.isArray(irRaw.candoDone)) {
        irodoriDoneCount = Object.keys(irRaw.candoDone).filter((k) => validCandoKeyRe.test(k) && Boolean(irRaw.candoDone[k])).length;
      }
      if (irRaw && irRaw.candoVerified && typeof irRaw.candoVerified === "object" && !Array.isArray(irRaw.candoVerified)) {
        irodoriVerifiedCount = Object.keys(irRaw.candoVerified).filter((k) => validCandoKeyRe.test(k) && Boolean(irRaw.candoVerified[k])).length;
      }
    } catch {}

    ws.innerHTML = `
      <p class="eyebrow">MINNA NO NIHONGO I · KANA + ${totalKotoba} KOTOBA + BAB 1–25 + ${REFERENCES.length} REFERENSI</p>
      <h1 class="page-title">Studio Belajar Jepang Lengkap, Flashcard Kotoba, Audio 🔊, &amp; Kuis</h1>
      <p class="page-lead">
        Tersimpan otomatis per browser/HP di <code>localStorage</code> (${esc(prof.name)}). Dilengkapi <strong>${totalKotoba} Kotoba Flashcard &amp; Kuis Akhir Kotoba Bab 1–25</strong>, <strong>Hiragana &amp; Katakana</strong>, <strong>25 Rumus Cepat unik</strong>, serta <strong>${grandTotalQ} soal tata bahasa</strong> tanpa batas waktu.
      </p>

      <div class="mode-switch-bar">
        <div class="mode-switch-info">
          <strong>Profil Aktif: ${esc(prof.name)}${!teman ? " · 🩺 Mode Diagnostik Pribadi" : ""}</strong>
          <span class="mode-switch-sub">
            ${teman
              ? "Progres kuis, Flashcard Kotoba, & riwayat 50 soal tersimpan lokal otomatis di browser perangkat ini."
              : "Menampilkan zona prioritas & catatan diagnostik pribadi."}
          </span>
        </div>
        <div class="mode-switch-btns">
          ${isDiagnosticUnlocked() ? `
            <button type="button" class="pill-btn ${teman ? "pill-btn-accent" : ""}" id="btnQuickSwitchMode">
              ${teman ? "Aktifkan Mode Diagnostik" : "Kembali ke Tampilan Normal"}
            </button>
          ` : ""}
          <button type="button" class="pill-btn" id="btnOverviewProfile">
            👤 Profil, Audio (${state.speechRate}×), &amp; Backup
          </button>
        </div>
      </div>

      <div class="dashboard-summary">
        <div class="summary-card">
          <span class="summary-num">${masteredCount}/${ALL_CHAPTERS.length}</span>
          <span class="summary-label">Bab Tata Bahasa (≥80%)</span>
          <span class="summary-note">25 Rumus Cepat unik</span>
        </div>
        <div class="summary-card">
          <span class="summary-num">${kotobaBabTuntas}/25</span>
          <span class="summary-label">Kuis Kotoba ABCD Tuntas</span>
          <span class="summary-note">Hafal ABCD ${kotobaHafal}/${totalKotoba} kata · 🔥${prof.kotoba.bestStreak}</span>
        </div>
        <div class="summary-card">
          <span class="summary-num">${recallAch.babTuntasCount}/25</span>
          <span class="summary-label">Kotoba Isian (Ketik) · 🏅 ${recallAch.unlockedCount}/${recallAch.totalAchievements}</span>
          <span class="summary-note">Ketik Hafal ${recallAch.masteredCount}/${recallAch.totalCards} kata · Achievement terpisah</span>
        </div>
        <div class="summary-card">
          <span class="summary-num">${grandTotalQ}</span>
          <span class="summary-label">Total Soal Tanpa Timer</span>
          <span class="summary-note">${totalPerBabQ} Bab · ${KANA_DATA.questions.length} Kana · ${totalRefQ} Ref · ${FINAL_EXAM.length} Tes</span>
        </div>
        <div class="summary-card">
          <span class="summary-num">${esc(finalBest)}</span>
          <span class="summary-label">Tes Akhir (Bab 1–25)</span>
          <span class="summary-note">Atur Bab, Timer &amp; Koreksi</span>
        </div>
      </div>

      <div class="cta-banner">
        <div>
          <h2>Lanjut Belajar: Bab ${nextTarget.num} — ${esc(nextTarget.title)}</h2>
          <p>${teman ? "Mainkan Flashcard Kotoba (1.174 kata), kuasai Kana dasar, lanjut Bab 1–25, atau cek 11 Referensi kosakata harian." : esc(nextTarget.shortBug)}</p>
        </div>
        <div style="display: flex; gap: 10px; flex-wrap: wrap;">
          <button type="button" class="btn-primary" id="btnOverviewKotoba">
            🃏 Main Kotoba Flashcard (${totalKotoba} Kata) →
          </button>
          <button type="button" class="btn-secondary" id="btnOverviewFinalExam">
            🎯 Atur Tes Akhir (1–25)
          </button>
          <button type="button" class="btn-secondary" id="btnOverviewKana">
            あ/ア Kana Dasar
          </button>
          <button type="button" class="btn-secondary" id="btnQuickBab17">
            Bab 17 (+ Lab Konjugasi)
          </button>
          <button type="button" class="btn-secondary" id="btnStartNext">
            Lanjut Bab ${nextTarget.num}
          </button>
          <button type="button" class="btn-secondary" id="btnOverviewRefs">
            ${REFERENCES.length} Referensi N5
          </button>
        </div>
      </div>

      <a class="irodori-entry-card" id="cardOverviewIrodori" href="./irodori/">
        <div class="irodori-entry-info">
          <strong>🎨 Irodori A1 · Hidup di Jepang (18 Bab · 79 Can-do)</strong>
          <span>Jalur pendamping praktis berbasis situasi nyata hidup &amp; kerja — penyimpanan progres terpisah dari JLPT Minna N5.</span>
        </div>
        <div class="irodori-entry-right">
          <span class="irodori-entry-badge">${irodoriVerifiedCount > 0 ? `✅ ${irodoriVerifiedCount} Teruji · ` : ""}${irodoriDoneCount} / 79 Can-do</span>
          <span class="irodori-entry-cta">Buka Irodori A1 →</span>
        </div>
      </a>

      ${groupsHtml}
    `;

    const btnQuickSwitch = document.getElementById("btnQuickSwitchMode");
    if (btnQuickSwitch) {
      btnQuickSwitch.addEventListener("click", () => {
        activeProfile().userMode = isTemanMode() ? "perbaikan" : "teman";
        state.sortMode = isTemanMode() ? "book" : "priority";
        persistProfiles();
        persistPrefs();
        renderOverview();
      });
    }
    document.getElementById("btnOverviewProfile").addEventListener("click", () => openProfileModal());
    document.getElementById("btnOverviewKotoba").addEventListener("click", () => openKotobaFlashcard(String(nextTarget.num || 1)));
    document.getElementById("btnOverviewFinalExam").addEventListener("click", () => openFinalExam());
    document.getElementById("btnOverviewKana").addEventListener("click", () => openKana("hiragana"));
    document.getElementById("btnQuickBab17").addEventListener("click", () => openChapter(17, "materi"));
    document.getElementById("btnStartNext").addEventListener("click", () => openChapter(nextTarget.num, "materi"));
    document.getElementById("btnOverviewRefs").addEventListener("click", () => openReferences(state.selectedRefId, "materi"));
    ws.querySelectorAll("[data-open-ch]").forEach((btn) => {
      btn.addEventListener("click", () => openChapter(Number(btn.dataset.openCh), "materi"));
    });
  }

  // ===== BUKA SATU BAB =====
  function openChapter(num, tab, opts) {
    stopKaiwaPlayback();
    const ch = getChapter(num);
    if (!ch) return;
    const fromHistory = !!(opts && opts.fromHistory);
    const sameChapter = state.view === "chapter" && state.selectedNum === num;
    state.view = "chapter";
    state.selectedNum = num;
    state.activeTab = tab || "materi";
    state.kaiwaQuizActive = false;
    state.labIndex = 0;
    // Saat Back/Forward ke bab yang sama, jangan acak ulang soal & hapus progres.
    if (!(fromHistory && sameChapter)) {
      const isBank = !!ch.bankSize;
      const indices = isBank ? pickSampleIndices(ch) : ch.questions.map((_, i) => i);
      const quizLabel = isBank
        ? `${indices.length} Soal Acak dari Bank ${ch.bankSize} Bab ${ch.num}`
        : `Semua ${ch.questions.length} Soal Murni Bab ${ch.num}`;
      resetQuiz(indices, quizLabel, false);
      state.dokkaiSession = 1;
      state.dokkaiAnswers = {};
      state.choukaiSession = 1;
      state.choukaiIdx = 0;
      state.choukaiAnswers = {};
      state.choukaiShowTranscript = {};
    }
    updateCheatButtonLabel();
    renderSidebar();
    renderChapterView();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function resetQuiz(indices, label, isWrongRetry) {
    state.quizIndices = indices;
    state.quizModeLabel = label;
    state.quizIsWrongRetry = !!isWrongRetry;
    state.currentStep = 0;
    state.answered = false;
    state.selectedOption = null;
    state.inputValue = "";
    state.isCorrectCurrent = false;
    state.results = {};
    state.wrongIds = [];
  }

  function renderChapterView() {
    const ch = getChapter(state.selectedNum);
    if (!ch) return;
    syncRoute();
    const ws = document.getElementById("workspace");
    const prof = activeProfile();
    ensureProfileKotoba(prof);
    const saved = prof.chapters[ch.num];
    const kSaved = prof.kotoba.chapterScores[ch.num];
    const kRecSaved = prof.kotoba.recallChapterScores[ch.num];
    const done = isMastered(ch.num);
    const kDone = !!(kSaved && kSaved.bestPct >= 80);
    const kRecDone = !!(kRecSaved && kRecSaved.bestPct >= 80);
    const teman = isTemanMode();
    const quizInfo = ch.bankSize
      ? `bank ${ch.bankSize} soal murni Bab ${ch.num} (${ch.quizSampleMin}–${ch.quizSampleMax} soal acak per sesi)`
      : `${ch.questions.length} soal latihan murni Bab ${ch.num}`;
    const quizTabLabel = ch.bankSize
      ? `${ch.quizSampleMin}–${ch.quizSampleMax} Acak dari ${ch.bankSize} Soal`
      : `${ch.questions.length} Soal`;

    const dokSessions = DOKKAI_BY_BAB[ch.num] ? getSkillSessions(DOKKAI_BY_BAB[ch.num]) : [];
    const dokTotalQ = dokSessions.reduce((s, x) => s + (x.questions || []).length, 0);
    const dokTabMeta = dokSessions.length > 1 ? `${dokSessions.length} Sesi · ${dokTotalQ} Soal` : dokTotalQ > 0 ? `${dokTotalQ} Soal` : "-";
    const choSessions = CHOUKAI_BY_BAB[ch.num] ? getSkillSessions(CHOUKAI_BY_BAB[ch.num]) : [];
    const choTotalQ = choSessions.reduce((s, x) => s + (x.questions || []).length, 0);
    const choTabMeta = choSessions.length > 1 ? `${choSessions.length} Sesi · ${choTotalQ} Soal` : choTotalQ > 0 ? `${choTotalQ} Soal` : "-";

    ws.innerHTML = `
      <section class="chapter-header">
        <div class="chapter-header-top">
          <span class="zone-pill ${teman ? "zone-neutral" : ZONE_META[ch.zone].cls}">
            ${teman ? `Minna no Nihongo I · Bab ${ch.num}` : `${esc(ZONE_META[ch.zone].label)} · Tes Lama ${esc(ch.oldScore)}`}
          </span>
          ${done ? `<span class="zone-pill zone-green">✓ Tata Bahasa (${saved.bestPct}%)</span>` : saved ? `<span class="zone-pill zone-amber">Tata Bahasa: ${saved.bestPct}%</span>` : ""}
          ${kDone ? `<span class="zone-pill zone-green">✓ Kotoba ABCD (${kSaved.bestPct}%)</span>` : kSaved ? `<span class="zone-pill zone-amber">Kotoba ABCD: ${kSaved.bestPct}%</span>` : ""}
          ${kRecDone ? `<span class="zone-pill zone-green">✓ Kotoba Isian (${kRecSaved.bestPct}%)</span>` : kRecSaved ? `<span class="zone-pill zone-amber">Kotoba Isian: ${kRecSaved.bestPct}%</span>` : ""}
          <span class="zone-pill zone-neutral">Rumus Cepat + Audio 🔊 Bab ${ch.num}</span>
        </div>
        <h1 class="page-title">Bab ${ch.num}: ${formatJpHtml(ch.title)}</h1>
        <p class="page-lead">${teman ? `Materi tata bahasa lengkap, kosakata ber-audio, dan ${quizInfo}.` : formatJpHtml(ch.shortBug)}</p>

        <div class="mode-tabs" role="tablist">
          <button type="button" class="mode-tab ${state.activeTab === "materi" ? "is-active" : ""}" id="tabMateri" role="tab" aria-selected="${state.activeTab === "materi"}">
            1. Rumus Cepat &amp; Materi Bab ${ch.num}
          </button>
          <button type="button" class="mode-tab ${state.activeTab === "kuis" ? "is-active" : ""}" id="tabKuis" role="tab" aria-selected="${state.activeTab === "kuis"}">
            2. Kuis Bab ${ch.num} (${quizTabLabel})
          </button>
          <button type="button" class="mode-tab" id="tabKotobaFlash" role="tab">
            3. 🃏 Flashcard Kotoba (${(KOTOBA_BY_BAB[ch.num] || []).length} Kata)
          </button>
          <button type="button" class="mode-tab" id="tabKotobaFinal" role="tab">
            4. 🏆 Kuis Akhir Kotoba Bab ${ch.num}${kSaved ? ` (${kSaved.bestPct}%)` : ""}
          </button>
          <button type="button" class="mode-tab ${state.activeTab === "kaiwa" ? "is-active" : ""}" id="tabKaiwa" role="tab" aria-selected="${state.activeTab === "kaiwa"}">
            5. 💬 Kaiwa (${KAIWA_BY_BAB[ch.num] ? `${KAIWA_BY_BAB[ch.num].lines.length} Baris` : "Belum Tersedia"})
          </button>
          <button type="button" class="mode-tab ${state.activeTab === "dokkai" ? "is-active" : ""}" id="tabDokkai" role="tab" aria-selected="${state.activeTab === "dokkai"}">
            6. 📖 Dokkai (${dokTabMeta})
          </button>
          <button type="button" class="mode-tab ${state.activeTab === "choukai" ? "is-active" : ""}" id="tabChoukai" role="tab" aria-selected="${state.activeTab === "choukai"}">
            7. 🎧 Choukai (${choTabMeta})
          </button>
        </div>
      </section>

      <div id="chapterBody"></div>
    `;

    document.getElementById("tabMateri").addEventListener("click", () => {
      stopKaiwaPlayback();
      state.activeTab = "materi";
      renderChapterView();
    });
    document.getElementById("tabKuis").addEventListener("click", () => {
      stopKaiwaPlayback();
      state.activeTab = "kuis";
      renderChapterView();
    });
    document.getElementById("tabKotobaFlash").addEventListener("click", () => {
      stopKaiwaPlayback();
      openKotobaFlashcard(String(ch.num), "flip");
    });
    document.getElementById("tabKotobaFinal").addEventListener("click", () => {
      stopKaiwaPlayback();
      openKotobaFlashcard(String(ch.num), "final");
    });
    document.getElementById("tabKaiwa").addEventListener("click", () => {
      stopKaiwaPlayback();
      state.activeTab = "kaiwa";
      renderChapterView();
    });
    document.getElementById("tabDokkai").addEventListener("click", () => {
      stopKaiwaPlayback();
      state.activeTab = "dokkai";
      renderChapterView();
    });
    document.getElementById("tabChoukai").addEventListener("click", () => {
      stopKaiwaPlayback();
      state.activeTab = "choukai";
      renderChapterView();
    });

    if (state.activeTab === "materi") {
      renderChapterMateri(ch);
    } else if (state.activeTab === "kaiwa") {
      renderChapterKaiwa(ch);
    } else if (state.activeTab === "dokkai") {
      renderChapterDokkai(ch);
    } else if (state.activeTab === "choukai") {
      renderChapterChoukai(ch);
    } else {
      renderQuizBody(ch);
    }
  }

  function calcSpeechSafetyTimeoutMs(text, rate) {
    const len = String(text || "").length;
    const effRate = Math.max(0.5, Number(rate) || 1.0);
    return Math.min(45000, Math.max(15000, Math.round((len * 320) / effRate) + 8000));
  }

  function startKaiwaAutoPlay(target, opts) {
    const options = opts && typeof opts === "object" ? opts : {};
    const isCasual = Boolean(options.isCasual);
    const kaiwa = isCasual
      ? (typeof target === "object" && target ? target : KAIWA_CASUAL.find((k) => k.id === state.kaiwaCasualId))
      : KAIWA_BY_BAB[target];
    if (!kaiwa || !Array.isArray(kaiwa.lines) || kaiwa.lines.length === 0) return;

    const startIdx = Number.isInteger(options.startIdx) && options.startIdx >= 0 ? options.startIdx : 0;
    const fromZero = Boolean(options.fromZero) || startIdx > 0 || isCasual;

    stopKaiwaPlayback();
    const token = kaiwaRunToken;
    state.kaiwaPlaying = true;
    state.kaiwaRepeatPause = false;

    const isViewActive = () => {
      if (isCasual) {
        return state.view === "kaiwa_casual" && state.kaiwaCasualId === kaiwa.id && !state.kaiwaQuizActive;
      }
      return state.view === "chapter" && state.selectedNum === target && state.activeTab === "kaiwa" && !state.kaiwaQuizActive;
    };

    const refreshKaiwaView = () => {
      if (isCasual) {
        renderKaiwaCasualView();
      } else {
        const ch = getChapter(target);
        if (ch) renderChapterKaiwa(ch);
      }
    };

    const finishPlayback = () => {
      if (token !== kaiwaRunToken) return;
      state.kaiwaPlaying = false;
      state.kaiwaLineIdx = -1;
      state.kaiwaRepeatPause = false;
      refreshKaiwaView();
    };

    const playNarrator = (narObj, sentinelIdx, onDone) => {
      if (token !== kaiwaRunToken || !isViewActive()) return;
      if (!narObj || !narObj.jp) {
        onDone();
        return;
      }
      state.kaiwaLineIdx = sentinelIdx;
      state.kaiwaRepeatPause = false;
      refreshKaiwaView();

      let doneFlag = false;
      const doneFn = () => {
        if (doneFlag || token !== kaiwaRunToken) return;
        doneFlag = true;
        if (kaiwaTimerId !== null) {
          clearTimeout(kaiwaTimerId);
          kaiwaTimerId = null;
        }
        onDone();
      };

      const narTempo = narObj.rateBias !== undefined ? narObj.rateBias : 0.88;
      const narText = narObj.tts || narObj.jp;
      const narCfg = resolveJapaneseVoice(narObj.gender || "female", 0, narTempo);
      kaiwaTimerId = setTimeout(doneFn, calcSpeechSafetyTimeoutMs(narText, narCfg.rate));
      speakJapanese(narText, null, {
        gender: narObj.gender || "female",
        roleSlot: 0,
        roleTempo: narTempo,
        onEnd: doneFn
      });
    };

    const playStep = (idx) => {
      if (token !== kaiwaRunToken || !isViewActive()) return;
      if (idx >= kaiwa.lines.length) {
        if (!fromZero && state.kaiwaWithIntro && kaiwa.outro) {
          playNarrator(kaiwa.outro, -3, finishPlayback);
        } else {
          finishPlayback();
        }
        return;
      }
      state.kaiwaLineIdx = idx;
      state.kaiwaRepeatPause = false;
      refreshKaiwaView();
      const activeRow = typeof document !== "undefined" && typeof document.querySelector === "function"
        ? document.querySelector(`[data-kline="${idx}"]`)
        : null;
      if (activeRow && typeof activeRow.scrollIntoView === "function") {
        try { activeRow.scrollIntoView({ behavior: "smooth", block: "nearest" }); } catch {}
      }

      const line = kaiwa.lines[idx];
      const isMuted = state.kaiwaMuteGender === line.gender;
      if (isMuted) {
        kaiwaTimerId = setTimeout(() => {
          if (token === kaiwaRunToken) playStep(idx + 1);
        }, 2600);
        return;
      }

      let advanced = false;
      const advance = () => {
        if (advanced || token !== kaiwaRunToken) return;
        advanced = true;
        if (kaiwaTimerId !== null) {
          clearTimeout(kaiwaTimerId);
          kaiwaTimerId = null;
        }
        if (state.kaiwaRepeatMode) {
          state.kaiwaRepeatPause = true;
          refreshKaiwaView();
          kaiwaTimerId = setTimeout(() => {
            if (token === kaiwaRunToken) {
              state.kaiwaRepeatPause = false;
              playStep(idx + 1);
            }
          }, 4000);
        } else {
          kaiwaTimerId = setTimeout(() => {
            if (token === kaiwaRunToken) playStep(idx + 1);
          }, 420);
        }
      };

      // Safety fallback jika browser gagal memicu utterance.onend
      const roleSlots = buildKaiwaRoleSlots(kaiwa);
      const roleSlot = Object.prototype.hasOwnProperty.call(roleSlots, line.speakerId) ? roleSlots[line.speakerId] : 0;
      const roleObj = (kaiwa.roles || []).find((r) => r.id === line.speakerId) || {};
      const roleTempo = roleObj.rateBias !== undefined ? roleObj.rateBias : roleObj.tempo;
      const speechText = line.tts || line.jp;
      const lineCfg = resolveJapaneseVoice(line.gender, roleSlot, roleTempo);
      kaiwaTimerId = setTimeout(advance, calcSpeechSafetyTimeoutMs(speechText, lineCfg.rate));
      speakJapanese(speechText, null, { gender: line.gender, roleSlot, roleTempo, onEnd: advance });
    };

    if (!fromZero && state.kaiwaWithIntro && kaiwa.intro) {
      playNarrator(kaiwa.intro, -2, () => {
        kaiwaTimerId = setTimeout(() => {
          if (token === kaiwaRunToken) playStep(startIdx);
        }, 650);
      });
    } else {
      playStep(startIdx);
    }
  }

  function buildKaiwaRoleSlots(kaiwa) {
    const map = {};
    const counts = { male: 0, female: 0, neutral: 0 };
    ((kaiwa && kaiwa.roles) || []).forEach((r) => {
      const g = r.gender === "female" ? "female" : r.gender === "male" ? "male" : "neutral";
      map[r.id] = counts[g];
      counts[g] += 1;
    });
    return map;
  }

  function buildKaiwaPanelParts(kaiwa, opts) {
    const options = opts && typeof opts === "object" ? opts : {};
    const showPolite = Boolean(options.showPolite);
    const hasIntro = Boolean(kaiwa.intro);
    const routerSummary = describeVoiceRouterStatus();
    const roleSlots = buildKaiwaRoleSlots(kaiwa);
    const genderTotal = { male: 0, female: 0, neutral: 0 };
    (kaiwa.roles || []).forEach((r) => {
      const g = r.gender === "female" ? "female" : r.gender === "male" ? "male" : "neutral";
      genderTotal[g] += 1;
    });

    const rolesHtml = (kaiwa.roles || []).map((r) => {
      const g = r.gender === "female" ? "female" : "male";
      const slot = roleSlots[r.id] || 0;
      const gText = g === "female" ? "Wanita" : "Pria";
      const slotSuffix = genderTotal[g] > 1 ? ` #${slot + 1}` : "";
      return `
        <span class="kaiwa-role-chip ${g === "female" ? "is-female" : "is-male"}">
          <span>${r.avatar || (g === "female" ? "👩" : "👨")}</span>
          <strong>${formatJpHtml(r.name)}</strong>
          <span class="kaiwa-role-gender">${gText}${slotSuffix}</span>
        </span>
      `;
    }).join("");

    const linesHtml = (kaiwa.lines || []).map((line, idx) => {
      const isSpeaking = state.kaiwaPlaying && state.kaiwaLineIdx === idx;
      const g = line.gender === "female" ? "female" : "male";
      const isMuted = state.kaiwaMuteGender === g;
      const roleObj = (kaiwa.roles || []).find((r) => r.id === line.speakerId) || {};
      const slot = Object.prototype.hasOwnProperty.call(roleSlots, line.speakerId) ? roleSlots[line.speakerId] : 0;
      const roleTempo = roleObj.rateBias !== undefined ? roleObj.rateBias : roleObj.tempo;
      const genderLabel = `${g === "female" ? "Wanita" : "Pria"}${genderTotal[g] > 1 ? ` #${slot + 1}` : ""}`;
      return `
        <article class="kaiwa-row ${g === "female" ? "is-female" : "is-male"} ${isSpeaking ? "is-speaking-line" : ""} ${isMuted ? "is-role-muted" : ""}" data-kline="${idx}">
          <div class="kaiwa-bubble">
            <div class="kaiwa-head">
              <div class="kaiwa-speaker">
                <span aria-hidden="true">${roleObj.avatar || (g === "female" ? "👩" : "👨")}</span>
                <strong>${formatJpHtml(line.speaker)}</strong>
                <span class="zone-pill ${g === "female" ? "zone-orange" : "zone-neutral"}">${genderLabel}</span>
                ${isSpeaking ? `<span class="zone-pill zone-green">${isMuted ? "🎙️ Giliranmu Baca" : state.kaiwaRepeatPause ? "🎙️ Tirukan Sekarang..." : "🔊 Sedang Bicara"}</span>` : ""}
              </div>
              ${ttsBtnHtml(line.tts || line.jp, "tts-btn-sm", g, slot, roleTempo)}
            </div>
            <div class="kaiwa-jp">${formatJpHtml(line.jp)}</div>
            <div class="romaji">${esc(line.romaji)}</div>
            ${!state.kaiwaHideId ? `<div class="kaiwa-id">${esc(line.id)}</div>` : ""}
            ${showPolite && line.politeJp ? `<div class="kaiwa-note">Versi sopan buku: <span class="jp">${formatJpHtml(line.politeJp)}</span></div>` : ""}
            ${line.note ? `<div class="kaiwa-note">💡 ${formatJpHtml(line.note)}</div>` : ""}
          </div>
        </article>
      `;
    }).join("");

    const playLabel = state.kaiwaPlaying
      ? "⏹️ Hentikan Dialog"
      : (hasIntro && state.kaiwaWithIntro ? "▶️ Putar Seluruh Dialog" : "▶️ Putar Dialog dari Awal (0)");

    const toolbarHtml = `
      <div class="kaiwa-toolbar">
        <div class="kotoba-setting-pills">
          <button type="button" class="${state.kaiwaPlaying ? "btn-danger-soft" : "btn-primary"}" id="btnKaiwaPlayAll">
            ${playLabel}
          </button>
          ${hasIntro && state.kaiwaWithIntro && !state.kaiwaPlaying ? `
            <button type="button" class="pill-btn" id="btnKaiwaPlayFromZero" title="Lewati intro CD dan langsung putar percakapan dari baris pertama (0)">
              ⏮️ Putar dari Baris 1 (0)
            </button>
          ` : ""}
          ${hasIntro ? `
            <button type="button" class="pill-btn ${state.kaiwaWithIntro ? "pill-btn-accent" : ""}" id="btnKaiwaToggleIntro" title="Nyalakan/matikan pengantar & penutup Narator CD saat Putar Seluruh Dialog">
              🎙️ Intro CD: ${state.kaiwaWithIntro ? "ON" : "OFF"}
            </button>
          ` : ""}
          <button type="button" class="pill-btn ${state.kaiwaRepeatMode ? "pill-btn-accent" : ""}" id="btnKaiwaToggleRepeat" title="Beri jeda 4 detik setelah tiap baris untuk menirukan (Listen & Repeat)">
            🔁 Mode Tirukan: ${state.kaiwaRepeatMode ? "ON" : "OFF"}
          </button>
          <button type="button" class="pill-btn ${state.kaiwaHideId ? "pill-btn-accent" : ""}" id="btnKaiwaToggleId">
            ${state.kaiwaHideId ? "👀 Tampilkan Arti" : "🙈 Sembunyikan Arti"}
          </button>
          <button type="button" class="pill-btn ${state.speechRate === 1.0 ? "pill-btn-accent" : ""}" data-krate="1" title="Kecepatan suara normal 1.0×">
            🔊 1.0×
          </button>
          <button type="button" class="pill-btn ${state.speechRate === 0.75 ? "pill-btn-accent" : ""}" data-krate="0.75" title="Kecepatan suara pelan 0.75×">
            🐢 0.75×
          </button>
          <button type="button" class="pill-btn ${state.voiceSwapGender ? "pill-btn-accent" : ""}" id="btnKaiwaSwapVoice" title="Tukar suara Pria dan Wanita jika suara browser tertukar">
            ${state.voiceSwapGender ? "⇄ Suara Ditukar (Aktif)" : "⇄ Tukar Suara Pria ↔ Wanita"}
          </button>
          <button type="button" class="pill-btn" id="btnKaiwaAudioSettings" title="Pilih suara Pria/Wanita secara manual">
            ⚙️ Atur Suara
          </button>
        </div>
        <div class="kotoba-setting-pills">
          <button type="button" class="filter-chip ${state.kaiwaMuteGender === "none" ? "is-active" : ""}" data-kmute="none">🔊 Semua Suara</button>
          <button type="button" class="filter-chip ${state.kaiwaMuteGender === "male" ? "is-active" : ""}" data-kmute="male">🎭 Bisukan Pria</button>
          <button type="button" class="filter-chip ${state.kaiwaMuteGender === "female" ? "is-active" : ""}" data-kmute="female">🎭 Bisukan Wanita</button>
        </div>
      </div>
    `;

    return { routerSummary, rolesHtml, linesHtml, toolbarHtml };
  }

  function wireKaiwaPanelControls(rootEl, opts) {
    const btnPlay = document.getElementById("btnKaiwaPlayAll");
    if (btnPlay) {
      btnPlay.addEventListener("click", () => {
        if (state.kaiwaPlaying) stopKaiwaPlayback(true);
        else opts.onPlayAll();
      });
    }
    const btnPlayZero = document.getElementById("btnKaiwaPlayFromZero");
    if (btnPlayZero && typeof opts.onPlayFromZero === "function") {
      btnPlayZero.addEventListener("click", () => {
        if (state.kaiwaPlaying) stopKaiwaPlayback(true);
        opts.onPlayFromZero();
      });
    }
    const btnIntro = document.getElementById("btnKaiwaToggleIntro");
    if (btnIntro) {
      btnIntro.addEventListener("click", () => {
        state.kaiwaWithIntro = !state.kaiwaWithIntro;
        opts.rerender();
      });
    }
    const btnRep = document.getElementById("btnKaiwaToggleRepeat");
    if (btnRep) {
      btnRep.addEventListener("click", () => {
        state.kaiwaRepeatMode = !state.kaiwaRepeatMode;
        opts.rerender();
      });
    }
    const btnHide = document.getElementById("btnKaiwaToggleId");
    if (btnHide) {
      btnHide.addEventListener("click", () => {
        state.kaiwaHideId = !state.kaiwaHideId;
        opts.rerender();
      });
    }
    rootEl.querySelectorAll("[data-krate]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.speechRate = Number(btn.dataset.krate) === 0.75 ? 0.75 : 1.0;
        persistPrefs();
        opts.rerender();
      });
    });
    const btnSwap = document.getElementById("btnKaiwaSwapVoice");
    if (btnSwap) {
      btnSwap.addEventListener("click", () => {
        state.voiceSwapGender = !state.voiceSwapGender;
        state.kaiwaLastError = "";
        persistPrefs();
        opts.rerender();
      });
    }
    const btnSettings = document.getElementById("btnKaiwaAudioSettings");
    if (btnSettings) {
      btnSettings.addEventListener("click", () => openProfileModal());
    }
    rootEl.querySelectorAll("[data-kmute]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.kaiwaMuteGender = btn.dataset.kmute;
        opts.rerender();
      });
    });
  }

  function renderChapterKaiwa(ch) {
    const body = document.getElementById("chapterBody");
    if (!body) return;
    const kaiwa = KAIWA_BY_BAB[ch.num];

    if (!kaiwa) {
      body.innerHTML = `
        <section class="study-section">
          <div class="result-card">
            <p class="eyebrow">KAIWA INTERAKTIF BAB 1–25</p>
            <div class="result-score" style="font-size:24px;">Kaiwa Bab ${ch.num} Belum Ditambahkan</div>
            <p class="result-msg">
              Dialog percakapan interaktif beserta <strong>3-Layer Voice Router (Pria/Wanita)</strong> saat ini tersedia untuk <strong>Bab 1–25</strong>.
            </p>
            <div class="result-actions">
              <button type="button" class="btn-primary" id="btnGoTrialKaiwaBab1">💬 Buka Kaiwa Bab 1 →</button>
              <button type="button" class="btn-secondary" id="btnBackMateriFromKaiwa">← Kembali ke Materi Bab ${ch.num}</button>
            </div>
          </div>
        </section>
      `;
      document.getElementById("btnGoTrialKaiwaBab1").addEventListener("click", () => openChapter(1, "kaiwa"));
      document.getElementById("btnBackMateriFromKaiwa").addEventListener("click", () => {
        state.activeTab = "materi";
        renderChapterView();
      });
      return;
    }

    const { routerSummary, rolesHtml, linesHtml, toolbarHtml } = buildKaiwaPanelParts(kaiwa, { showPolite: false });

    const isIntroSpeaking = state.kaiwaPlaying && state.kaiwaLineIdx === -2;
    const isOutroSpeaking = state.kaiwaPlaying && state.kaiwaLineIdx === -3;
    const activeNar = isOutroSpeaking && kaiwa.outro ? kaiwa.outro : kaiwa.intro;
    const narratorHtml = kaiwa.intro ? `
      <div class="kaiwa-narrator-card ${isIntroSpeaking || isOutroSpeaking ? "is-speaking-line" : ""} ${!state.kaiwaWithIntro ? "is-muted-intro" : ""}">
        <div class="kaiwa-head">
          <div class="kaiwa-speaker">
            <span aria-hidden="true">🎙️</span>
            <strong>${formatJpHtml(activeNar.speaker || "ナレーター (Narator CD)")}</strong>
            <span class="zone-pill zone-orange">Wanita · Pengantar CD</span>
            ${isIntroSpeaking ? `<span class="zone-pill zone-green">🔊 Intro CD Berjalan</span>` : isOutroSpeaking ? `<span class="zone-pill zone-green">🔊 Penutup CD</span>` : `<span class="zone-pill zone-neutral">${state.kaiwaWithIntro ? "Aktif di Awal" : "Dilewati"}</span>`}
          </div>
          ${ttsBtnHtml(activeNar.tts || activeNar.jp, "tts-btn-sm", activeNar.gender || "female", 0, activeNar.rateBias !== undefined ? activeNar.rateBias : 0.88)}
        </div>
        <div class="kaiwa-jp">${formatJpHtml(activeNar.jp)}</div>
        <div class="romaji">${esc(activeNar.romaji)}</div>
        ${!state.kaiwaHideId ? `<div class="kaiwa-id">${esc(activeNar.id)}</div>` : ""}
      </div>
    ` : "";

    const tipsHtml = Array.isArray(kaiwa.tips) && kaiwa.tips.length > 0 ? `
      <div class="cheatsheet-takeaway" style="margin-top: 16px;">
        <strong>Catatan Percakapan Bab ${ch.num}:</strong>
        <ul style="margin:6px 0 0 18px; padding:0;">
          ${kaiwa.tips.map((t) => `<li>${formatJpHtml(t)}</li>`).join("")}
        </ul>
      </div>
    ` : "";

    const bookQuizItems = Array.isArray(KAIWA_BOOK_QUIZ[String(ch.num)] || KAIWA_BOOK_QUIZ[ch.num])
      ? (KAIWA_BOOK_QUIZ[String(ch.num)] || KAIWA_BOOK_QUIZ[ch.num])
      : [];
    const quizBoxHtml = state.kaiwaQuizActive
      ? renderDesktopKaiwaQuizHtml(ch.num)
      : `
        <div class="kaiwa-source-bar">
          <div class="kotoba-setting-pills">
            <button type="button" class="filter-chip is-active" data-kwsource="buku">📖 Kaiwa Buku (Bab ${ch.num})</button>
            <button type="button" class="filter-chip" data-kwsource="kasual">💬 Kaiwa Kasual (${KAIWA_CASUAL.length} Skenario Luar Buku)</button>
          </div>
          ${bookQuizItems.length > 0 ? `<button type="button" class="btn-primary" id="btnStartBookKaiwaQuiz">⚡ Mulai Kuis Kaiwa Bab ${ch.num} (${bookQuizItems.length} Soal)</button>` : ""}
        </div>
      `;

    body.innerHTML = `
      <section class="study-section">
        ${quizBoxHtml}
        ${state.kaiwaQuizActive ? "" : `
        <div class="kaiwa-card">
          <div class="kaiwa-meta-top">
            <div>
              <h2 class="study-section-title" style="margin:0;">💬 ${formatJpHtml(kaiwa.title)}</h2>
              <p class="section-sub" style="margin:4px 0 0;">${esc(kaiwa.scene)}</p>
            </div>
          </div>

          <div class="kaiwa-roles-bar">${rolesHtml}</div>

          <div class="kaiwa-voice-status">${esc(routerSummary)}</div>
          <div class="kaiwa-error-banner" id="kaiwaErrorBanner"${state.kaiwaLastError ? "" : " hidden"}>${state.kaiwaLastError ? `⚠️ ${esc(state.kaiwaLastError)}` : ""}</div>

          ${toolbarHtml}

          ${narratorHtml}
          <div class="kaiwa-stage">${linesHtml}</div>
          ${tipsHtml}
        </div>
        `}
      </section>
    `;

    body.querySelectorAll("[data-kwsource]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.dataset.kwsource === "kasual") {
          openKaiwaCasual(state.kaiwaCasualId);
        }
      });
    });
    const btnStartBq = document.getElementById("btnStartBookKaiwaQuiz");
    if (btnStartBq) {
      btnStartBq.addEventListener("click", () => {
        startDesktopKaiwaQuiz(bookQuizItems, `Kuis Kaiwa Buku Bab ${ch.num}`, `buku-${ch.num}`);
        renderChapterKaiwa(ch);
      });
    }
    if (state.kaiwaQuizActive) {
      wireDesktopKaiwaQuiz(body, () => renderChapterKaiwa(ch));
      return;
    }

    wireKaiwaPanelControls(body, {
      rerender: () => renderChapterKaiwa(ch),
      onPlayAll: () => startKaiwaAutoPlay(ch.num),
      onPlayFromZero: () => startKaiwaAutoPlay(ch.num, { fromZero: true })
    });
  }

  function playDesktopAudioLines(lines, onDone, kind) {
    if (!Array.isArray(lines) || lines.length === 0) return;
    stopKaiwaPlayback();
    if (kind === "choukai") state.choukaiPlaying = true;
    else if (kind === "dokkai") state.dokkaiPlaying = true;
    const token = ++state.choukaiPlayToken;
    const step = (idx) => {
      if (token !== state.choukaiPlayToken) return;
      if (idx >= lines.length) {
        state.choukaiPlaying = false;
        state.dokkaiPlaying = false;
        if (typeof onDone === "function") onDone();
        return;
      }
      const l = lines[idx];
      const text = (l && (l.tts || l.jp)) || "";
      const gender = (l && l.gender) || "female";
      const roleSlot = Number(l && l.slot) || 0;
      const cfg = resolveJapaneseVoice(gender, roleSlot);
      let advanced = false;
      const next = () => {
        if (advanced || token !== state.choukaiPlayToken) return;
        advanced = true;
        if (kaiwaTimerId !== null) {
          clearTimeout(kaiwaTimerId);
          kaiwaTimerId = null;
        }
        kaiwaTimerId = setTimeout(() => step(idx + 1), 320);
      };
      kaiwaTimerId = setTimeout(next, calcN5SpeechSafetyTimeoutMs(text, cfg.rate));
      speakJapanese(text, null, { gender, roleSlot, onEnd: next });
    };
    step(0);
  }

  function skillSessionShortLabel(ses) {
    const no = Number(ses && ses.session) || 1;
    if (no === 1) return "Sesi 1 · Dasar";
    if (no === 2) return "Sesi 2 · Sehari-hari/Kerja";
    if (no === 3) return "Sesi 3 · Tantangan";
    return `Sesi ${no} · ${(ses && ses.label) || ""}`.trim();
  }

  function renderChapterDokkai(ch) {
    const body = document.getElementById("chapterBody");
    if (!body) return;
    const dok = DOKKAI_BY_BAB[String(ch.num)] || DOKKAI_BY_BAB[ch.num];
    const sessions = dok ? getSkillSessions(dok) : [];
    if (!dok || sessions.length === 0) {
      body.innerHTML = `<section class="study-section"><div class="result-card"><p>Dokkai Bab ${ch.num} belum tersedia.</p></div></section>`;
      return;
    }

    const prof = activeProfile();
    ensureExtendedProfileFields(prof);
    const activeSes = sessions.find((s) => s.session === state.dokkaiSession) || sessions[0];
    state.dokkaiSession = activeSes.session;
    const nextSes = sessions.find((s) => s.session > activeSes.session) || null;
    const sum = summarizeSkillBabProgress(prof.dokkai[ch.num], sessions);
    const sesProg = sum.bySession[String(activeSes.session)];
    const qs = activeSes.questions || [];
    const passage = Array.isArray(activeSes.passage) ? activeSes.passage : [];
    const ansMap = state.dokkaiAnswers || {};
    const answeredCount = qs.filter((q) => Number.isInteger(ansMap[q.id])).length;
    const correctCount = qs.filter((q) => ansMap[q.id] === q.answer).length;
    const allDone = qs.length > 0 && answeredCount === qs.length;

    const sessionPillsHtml = sessions.length > 1 ? `
      <div class="kotoba-setting-pills" style="margin-bottom:12px;" role="tablist" aria-label="Pilih Sesi Dokkai">
        ${sessions.map((s) => {
          const sp = sum.bySession[String(s.session)];
          const isAct = s.session === activeSes.session;
          const badge = sp && sp.done ? `✓ ${sp.bestPct}%` : `${(s.questions || []).length} soal`;
          return `<button type="button" class="pill-btn ${isAct ? "pill-btn-accent" : ""}" data-dkses="${s.session}" role="tab" aria-selected="${isAct}">${esc(skillSessionShortLabel(s))} (${esc(badge)})</button>`;
        }).join("")}
      </div>
    ` : "";

    body.innerHTML = `
      <section class="study-section">
        <div class="grammar-card dokkai-card">
          ${sessionPillsHtml}
          <div class="chapter-header-top" style="margin-bottom:8px;">
            <span class="zone-pill zone-green">📖 DOKKAI BAB ${ch.num} · SESI ${activeSes.session} · ${qs.length} SOAL</span>
            <span class="zone-pill zone-neutral">Fokus: ${formatJpHtml(activeSes.grammarFocus || dok.grammarFocus)}</span>
            <span class="zone-pill ${sum.isTuntas ? "zone-green" : sum.doneSessions > 0 ? "zone-amber" : "zone-neutral"}">Total: ${sum.totalCorrect}/${sum.totalQuestions} (${sum.totalPct}%) · ${sum.doneSessions}/${sum.sessionCount} sesi</span>
            ${sesProg && sesProg.done ? `<span class="zone-pill ${sesProg.bestPct >= 80 ? "zone-green" : "zone-amber"}">Terbaik Sesi ${activeSes.session}: ${sesProg.bestPct}%</span>` : ""}
          </div>
          <h2 class="study-section-title" style="margin:0 0 10px;">${esc(activeSes.title || dok.title)}</h2>

          <div class="kaiwa-toolbar" style="margin-bottom:14px;">
            <div class="kotoba-setting-pills">
              <button type="button" class="${state.dokkaiPlaying ? "btn-danger-soft" : "btn-primary"}" id="btnDokkaiPlayAll">
                ${state.dokkaiPlaying ? "⏹️ Hentikan Audio Teks" : "▶️ Bacakan Seluruh Teks"}
              </button>
              <button type="button" class="pill-btn ${state.dokkaiHideId ? "pill-btn-accent" : ""}" id="btnDokkaiToggleId">
                ${state.dokkaiHideId ? "👀 Tampilkan Terjemahan Bacaan" : "🙈 Sembunyikan Terjemahan Bacaan"}
              </button>
              <button type="button" class="pill-btn ${state.speechRate === 1.0 ? "pill-btn-accent" : ""}" data-dkrate="1">🔊 1.0×</button>
              <button type="button" class="pill-btn ${state.speechRate === 0.75 ? "pill-btn-accent" : ""}" data-dkrate="0.75">🐢 0.75×</button>
            </div>
          </div>

          <div class="dokkai-passage-box">
            ${passage.map((line, li) => `
              <div class="dokkai-line-row">
                <div class="dokkai-line-num">${li + 1}</div>
                <div style="flex:1; min-width:0;">
                  <div class="kaiwa-jp">${formatJpHtml(line.jp)}</div>
                  ${!state.dokkaiHideId ? `<div class="kaiwa-id" style="margin-top:3px;">${esc(line.id)}</div>` : ""}
                </div>
                ${ttsBtnHtml(line.jp, "tts-btn-sm", "female", 0, 0.94)}
              </div>
            `).join("")}
          </div>
        </div>

        <div class="dokkai-q-list">
          ${qs.map((q, qi) => {
            const picked = ansMap[q.id];
            const isAns = Number.isInteger(picked);
            const isOk = isAns && picked === q.answer;
            const optsId = Array.isArray(q.optionsId) ? q.optionsId : [];
            const qaText = typeof getQuestionQuickAnswer === "function" ? getQuestionQuickAnswer(q) : q.quickAnswer;
            return `
              <article class="quiz-card" style="margin-bottom:14px;">
                <div class="quiz-progress-row" style="margin-bottom:8px;">
                  <span>Soal ${qi + 1} / ${qs.length}</span>
                  ${ttsBtnHtml(q.prompt, "tts-btn-sm", "female", 0, 0.96)}
                </div>
                <div class="quiz-prompt">${formatPromptHtml(q.prompt)}</div>
                ${isAns && q.promptId ? `<div class="kaiwa-id" style="margin-bottom:10px;">Arti soal: ${esc(q.promptId)}</div>` : ""}
                <div class="options-grid">
                  ${(q.options || []).map((opt, oi) => {
                    let cls = "option-btn";
                    if (isAns) {
                      if (oi === q.answer) cls += " is-correct";
                      else if (oi === picked) cls += " is-wrong";
                    }
                    return `
                      <button type="button" class="${cls}" data-dkq="${esc(q.id)}" data-dkopt="${oi}" ${isAns ? "disabled" : ""}>
                        <span class="opt-letter">${"ABCD"[oi]}</span>
                        <div>
                          <div class="jp">${formatJpHtml(opt)}</div>
                          ${isAns && optsId[oi] ? `<div style="font-size:12px; color:var(--color-ink-muted); margin-top:2px;">${esc(optsId[oi])}</div>` : ""}
                        </div>
                      </button>
                    `;
                  }).join("")}
                </div>
                ${isAns ? `
                  <div class="feedback-banner ${isOk ? "is-ok" : "is-bad"}" style="margin-top:12px;">
                    ${isOk ? "✓ Jawaban Tepat!" : `✕ Jawaban Benar: ${"ABCD"[q.answer]}`}
                  </div>
                  ${qaText ? `<div class="quick-answer-box" style="margin-top:8px;"><strong>⚡ Jawaban Cepat:</strong> ${formatJpHtml(qaText)}</div>` : ""}
                  ${renderOptionBreakdownHtml ? renderOptionBreakdownHtml(q, picked, { clsPrefix: "opt-exp", showRomaji: state.showRomaji }) : ""}
                ` : ""}
              </article>
            `;
          }).join("")}
        </div>

        ${allDone ? `
          <div class="result-card">
            <p class="eyebrow">HASIL DOKKAI BAB ${ch.num} · SESI ${activeSes.session}</p>
            <div class="result-score">${correctCount} / ${qs.length} (${Math.round((correctCount / qs.length) * 100)}%)</div>
            <p class="result-msg">Total Bab ${ch.num}: <strong>${sum.totalCorrect}/${sum.totalQuestions} (${sum.totalPct}%)</strong> · ${sum.doneSessions}/${sum.sessionCount} sesi tersimpan di Statistik.</p>
            <div class="result-actions">
              ${nextSes ? `<button type="button" class="btn-primary" id="btnDokkaiNextSes">Lanjut ke Sesi ${nextSes.session} →</button>` : ""}
              <button type="button" class="${nextSes ? "btn-secondary" : "btn-primary"}" id="btnDokkaiReset">🔄 Ulangi Sesi ${activeSes.session}</button>
            </div>
          </div>
        ` : ""}
      </section>
    `;

    body.querySelectorAll("[data-dkses]").forEach((b) => b.addEventListener("click", () => {
      stopKaiwaPlayback();
      state.dokkaiSession = Number(b.dataset.dkses) || 1;
      renderChapterDokkai(ch);
    }));
    document.getElementById("btnDokkaiPlayAll").addEventListener("click", () => {
      if (state.dokkaiPlaying) {
        stopKaiwaPlayback(true);
      } else {
        playDesktopAudioLines(passage.map((l) => ({ jp: l.jp, gender: "female", slot: 0 })), () => {
          if (state.view === "chapter" && state.selectedNum === ch.num && state.activeTab === "dokkai") renderChapterDokkai(ch);
        }, "dokkai");
        renderChapterDokkai(ch);
      }
    });
    document.getElementById("btnDokkaiToggleId").addEventListener("click", () => {
      state.dokkaiHideId = !state.dokkaiHideId;
      renderChapterDokkai(ch);
    });
    body.querySelectorAll("[data-dkrate]").forEach((b) => b.addEventListener("click", () => {
      state.speechRate = Number(b.dataset.dkrate) === 0.75 ? 0.75 : 1.0;
      persistPrefs();
      renderChapterDokkai(ch);
    }));
    body.querySelectorAll("[data-dkq]").forEach((btn) => btn.addEventListener("click", () => {
      const qId = btn.dataset.dkq;
      const oi = Number(btn.dataset.dkopt);
      if (Number.isInteger(state.dokkaiAnswers[qId])) return;
      state.dokkaiAnswers[qId] = oi;
      const doneNow = qs.every((q) => Number.isInteger(state.dokkaiAnswers[q.id]));
      if (doneNow) {
        const right = qs.filter((q) => state.dokkaiAnswers[q.id] === q.answer).length;
        const pct = Math.round((right / Math.max(1, qs.length)) * 100);
        prof.dokkai[ch.num] = recordSkillSessionScore(prof.dokkai[ch.num], activeSes.session, right, qs.length, sessions);
        recordProfileHistory(prof, {
          kind: "dokkai",
          scope: `bab-${ch.num}-sesi-${activeSes.session}`,
          label: `Dokkai Bab ${ch.num} Sesi ${activeSes.session}`,
          correct: right,
          total: qs.length,
          pct
        });
        persistProfiles();
        renderSidebar();
      }
      renderChapterDokkai(ch);
    }));
    const btnNextSes = document.getElementById("btnDokkaiNextSes");
    if (btnNextSes && nextSes) btnNextSes.addEventListener("click", () => {
      stopKaiwaPlayback();
      state.dokkaiSession = nextSes.session;
      renderChapterDokkai(ch);
    });
    const btnR = document.getElementById("btnDokkaiReset");
    if (btnR) btnR.addEventListener("click", () => {
      qs.forEach((q) => delete state.dokkaiAnswers[q.id]);
      renderChapterDokkai(ch);
    });
  }

  let choukaiVoicesBound = false;

  function bindChoukaiVoicesChanged() {
    if (choukaiVoicesBound) return;
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    choukaiVoicesBound = true;
    const handler = () => {
      const prev = state.hasJaVoice;
      detectJaVoices();
      if (state.hasJaVoice === prev) return;
      if (state.view === "chapter" && state.activeTab === "choukai" && !state.choukaiAudioVerified && !state.choukaiAudioTested) {
        const cur = getChapter(state.selectedNum);
        if (cur) renderChapterChoukai(cur);
      }
    };
    if (typeof window.speechSynthesis.addEventListener === "function") {
      window.speechSynthesis.addEventListener("voiceschanged", handler);
    } else {
      window.speechSynthesis.onvoiceschanged = handler;
    }
  }

  function renderChoukaiAudioGate(ch, cho, qs) {
    const body = document.getElementById("chapterBody");
    if (!body) return;
    bindChoukaiVoicesChanged();
    detectJaVoices();
    const support = assessN5AudioSupport(window);
    const supported = support.supported;
    const hardWarn = Boolean(state.choukaiAudioWarned) || support.hardWarn;
    const voiceLabel = support.voiceLabel;
    const confirmVisible = Boolean(state.choukaiAudioTested);

    body.innerHTML = `
      <section class="study-section">
        <div class="grammar-card choukai-gate-card">
          <div class="choukai-gate-head">
            <div class="choukai-gate-icon" aria-hidden="true">🎧</div>
            <div>
              <p class="eyebrow">CHOUKAI BAB ${ch.num} · TES AUDIO</p>
              <h2 class="study-section-title" style="margin:0 0 4px;">Pastikan Suara Jepang Terdengar Dulu</h2>
              <p class="section-sub" style="margin:0;">Choukai adalah uji dengar murni tanpa teks. Kalau audio tidak berbunyi, latihan ini tidak akan efektif.</p>
            </div>
          </div>

          <div class="choukai-gate-status ${hardWarn ? "is-bad" : support.hasJaVoice ? "is-ok" : "is-pending"}">
            <span>Status audio</span>
            <strong>${esc(voiceLabel)}</strong>
          </div>

          ${hardWarn ? `
            <div class="choukai-gate-warn" role="alert">
              <strong>⚠️ Audio Tidak Terdeteksi — Choukai Tidak Disarankan</strong>
              <p>Choukai dirancang untuk melatih pendengaran tanpa bantuan teks. Tanpa suara Jepang, kamu hanya akan menebak dari tulisan.</p>
              <ul>
                <li>Cek volume tab dan volume perangkat.</li>
                <li>Aktifkan paket suara TTS Jepang (ja-JP), misalnya Google TTS.</li>
                <li>Coba Chrome di Android/Windows/macOS yang mendukung suara Jepang.</li>
              </ul>
            </div>
          ` : ""}

          <div class="choukai-gate-test">
            <button type="button" class="btn-primary" id="btnChoukaiTestAudio" ${supported ? "" : "disabled"}>🔊 Tes Bunyi Audio Sekarang</button>
            <span class="choukai-gate-test-status" id="choukaiTestStatus">Memutar contoh kalimat Jepang singkat: 「こんにちは。テストです。」</span>
          </div>

          <div class="choukai-gate-actions" id="choukaiConfirmRow" style="${confirmVisible ? "" : "display:none;"}">
            <button type="button" class="btn-primary" id="btnChoukaiAudioOk">✓ Suara Terdengar Jelas → Masuk Choukai</button>
            <button type="button" class="btn-secondary" id="btnChoukaiAudioFail">✕ Tidak Bunyi / Patah-Patah</button>
          </div>

          <div class="choukai-gate-fallback">
            <button type="button" class="pill-btn" id="btnChoukaiGoDokkai">📖 Buka Dokkai Bab ${ch.num}</button>
            <button type="button" class="pill-btn" id="btnChoukaiGoKaiwa">💬 Buka Kaiwa (Dengan Teks)</button>
            <button type="button" class="pill-btn" id="btnChoukaiForceTranscript">📜 Tetap Lanjut Mode Transkrip</button>
            ${hardWarn ? `<button type="button" class="pill-btn" id="btnChoukaiRetryAudio">🔄 Tes Ulang Deteksi Audio</button>` : ""}
          </div>

          <p class="choukai-gate-note">Bab ${ch.num} · ${qs.length} soal dengar. Tes ini cukup sekali per sesi browser.</p>
        </div>
      </section>
    `;

    const testBtn = document.getElementById("btnChoukaiTestAudio");
    if (testBtn) testBtn.addEventListener("click", () => {
      if (!supported) return;
      state.choukaiAudioTested = true;
      const statusEl = document.getElementById("choukaiTestStatus");
      if (statusEl) statusEl.textContent = "Memutar contoh audio…";
      const confirmRow = document.getElementById("choukaiConfirmRow");
      if (confirmRow) confirmRow.style.display = "";
      speakJapanese("こんにちは。テストです。", testBtn, {
        gender: "female",
        roleSlot: 0,
        watchdog: true,
        onStart: () => {
          const el = document.getElementById("choukaiTestStatus");
          if (el) el.textContent = "🔊 Sedang memutar suara Jepang…";
        },
        onEnd: () => {
          const el = document.getElementById("choukaiTestStatus");
          if (el) el.textContent = "Selesai. Apakah kamu mendengar suara Jepang dengan jelas?";
        },
        onError: () => {
          state.choukaiAudioWarned = true;
          renderChoukaiAudioGate(ch, cho, qs);
        }
      });
    });
    const okBtn = document.getElementById("btnChoukaiAudioOk");
    if (okBtn) okBtn.addEventListener("click", () => {
      state.choukaiAudioVerified = true;
      state.choukaiAudioWarned = false;
      state.choukaiForceTranscript = false;
      renderChapterChoukai(ch);
    });
    const failBtn = document.getElementById("btnChoukaiAudioFail");
    if (failBtn) failBtn.addEventListener("click", () => {
      state.choukaiAudioWarned = true;
      stopKaiwaPlayback();
      renderChoukaiAudioGate(ch, cho, qs);
    });
    const dokkaiBtn = document.getElementById("btnChoukaiGoDokkai");
    if (dokkaiBtn) dokkaiBtn.addEventListener("click", () => {
      stopKaiwaPlayback();
      state.activeTab = "dokkai";
      renderChapterView();
    });
    const kaiwaBtn = document.getElementById("btnChoukaiGoKaiwa");
    if (kaiwaBtn) kaiwaBtn.addEventListener("click", () => {
      stopKaiwaPlayback();
      state.activeTab = "kaiwa";
      renderChapterView();
    });
    const transcriptBtn = document.getElementById("btnChoukaiForceTranscript");
    if (transcriptBtn) transcriptBtn.addEventListener("click", () => {
      state.choukaiAudioVerified = true;
      state.choukaiForceTranscript = true;
      renderChapterChoukai(ch);
    });
    const retryBtn = document.getElementById("btnChoukaiRetryAudio");
    if (retryBtn) retryBtn.addEventListener("click", () => {
      state.choukaiAudioWarned = false;
      state.choukaiAudioTested = false;
      renderChoukaiAudioGate(ch, cho, qs);
    });
  }

  function renderChapterChoukai(ch) {
    const body = document.getElementById("chapterBody");
    if (!body) return;
    const cho = CHOUKAI_BY_BAB[String(ch.num)] || CHOUKAI_BY_BAB[ch.num];
    const sessions = cho ? getSkillSessions(cho) : [];
    if (!cho || sessions.length === 0 || sessions.every((s) => !s.questions || s.questions.length === 0)) {
      body.innerHTML = `<section class="study-section"><div class="result-card"><p>Choukai Bab ${ch.num} belum tersedia.</p></div></section>`;
      return;
    }

    const prof = activeProfile();
    ensureExtendedProfileFields(prof);
    const activeSes = sessions.find((s) => s.session === state.choukaiSession) || sessions[0];
    state.choukaiSession = activeSes.session;
    const nextSes = sessions.find((s) => s.session > activeSes.session) || null;
    const sum = summarizeSkillBabProgress(prof.choukai[ch.num], sessions);
    const sesProg = sum.bySession[String(activeSes.session)];
    const qs = activeSes.questions || [];

    const sessionPillsHtml = sessions.length > 1 ? `
      <div class="kotoba-setting-pills" style="margin-bottom:12px;" role="tablist" aria-label="Pilih Sesi Choukai">
        ${sessions.map((s) => {
          const sp = sum.bySession[String(s.session)];
          const isAct = s.session === activeSes.session;
          const badge = sp && sp.done ? `✓ ${sp.bestPct}%` : `${(s.questions || []).length} soal`;
          return `<button type="button" class="pill-btn ${isAct ? "pill-btn-accent" : ""}" data-ckses="${s.session}" role="tab" aria-selected="${isAct}">${esc(skillSessionShortLabel(s))} (${esc(badge)})</button>`;
        }).join("")}
      </div>
    ` : "";

    const bindSessionPills = () => {
      body.querySelectorAll("[data-ckses]").forEach((b) => b.addEventListener("click", () => {
        stopKaiwaPlayback();
        state.choukaiSession = Number(b.dataset.ckses) || 1;
        state.choukaiIdx = 0;
        renderChapterChoukai(ch);
      }));
    };

    if (state.choukaiIdx >= qs.length) {
      const right = qs.filter((q) => state.choukaiAnswers[q.id] === q.answer).length;
      const pct = Math.round((right / qs.length) * 100);
      body.innerHTML = `
        <section class="study-section">
          ${sessionPillsHtml ? `<div class="grammar-card" style="margin-bottom:12px; padding:12px 16px;">${sessionPillsHtml}</div>` : ""}
          <div class="result-card">
            <p class="eyebrow">HASIL CHOUKAI BAB ${ch.num} · SESI ${activeSes.session}</p>
            <div class="result-score">${right} / ${qs.length} (${pct}%)</div>
            <p class="result-msg">${pct >= 75 ? "Mantap! Daya simak audio Sesi " + activeSes.session + " sudah kuat." : "Coba ulangi dengarkan audio & periksa transkrip soal yang salah."} Total Bab ${ch.num}: <strong>${sum.totalCorrect}/${sum.totalQuestions} (${sum.totalPct}%)</strong> · ${sum.doneSessions}/${sum.sessionCount} sesi.</p>
            <div class="result-actions">
              ${nextSes ? `<button type="button" class="btn-primary" id="btnChoukaiNextSes">Lanjut ke Sesi ${nextSes.session} →</button>` : ""}
              <button type="button" class="${nextSes ? "btn-secondary" : "btn-primary"}" id="btnChoukaiRestart">🔄 Ulangi Sesi ${activeSes.session}</button>
            </div>
          </div>
        </section>
      `;
      bindSessionPills();
      const btnNextSes = document.getElementById("btnChoukaiNextSes");
      if (btnNextSes && nextSes) btnNextSes.addEventListener("click", () => {
        stopKaiwaPlayback();
        state.choukaiSession = nextSes.session;
        state.choukaiIdx = 0;
        renderChapterChoukai(ch);
      });
      document.getElementById("btnChoukaiRestart").addEventListener("click", () => {
        stopKaiwaPlayback();
        state.choukaiIdx = 0;
        qs.forEach((q) => {
          delete state.choukaiAnswers[q.id];
          delete state.choukaiShowTranscript[q.id];
        });
        renderChapterChoukai(ch);
      });
      return;
    }

    if (!state.choukaiAudioVerified) {
      renderChoukaiAudioGate(ch, cho, qs);
      return;
    }

    const q = qs[state.choukaiIdx];
    const picked = state.choukaiAnswers[q.id];
    const isAns = Number.isInteger(picked);
    const isOk = isAns && picked === q.answer;
    const revealQuestion = isAns || Boolean(state.choukaiForceTranscript);
    const optsId = Array.isArray(q.optionsId) ? q.optionsId : [];
    const qaText = typeof getQuestionQuickAnswer === "function" ? getQuestionQuickAnswer(q) : q.quickAnswer;
    const showTrans = Boolean(revealQuestion && state.choukaiShowTranscript[q.id] !== false);

    body.innerHTML = `
      <section class="study-section">
        <div class="grammar-card">
          ${sessionPillsHtml}
          <div class="chapter-header-top" style="margin-bottom:8px;">
            <span class="zone-pill zone-green">🎧 CHOUKAI BAB ${ch.num} · SESI ${activeSes.session} · SOAL ${state.choukaiIdx + 1}/${qs.length}</span>
            <span class="zone-pill zone-neutral">${esc(q.mondaiLabel)}</span>
            <span class="zone-pill zone-neutral">${formatJpHtml(activeSes.grammarFocus || cho.grammarFocus)}</span>
            <span class="zone-pill ${sum.isTuntas ? "zone-green" : sum.doneSessions > 0 ? "zone-amber" : "zone-neutral"}">Total: ${sum.totalCorrect}/${sum.totalQuestions} (${sum.totalPct}%) · ${sum.doneSessions}/${sum.sessionCount} sesi</span>
            ${sesProg && sesProg.done ? `<span class="zone-pill ${sesProg.bestPct >= 80 ? "zone-green" : "zone-amber"}">Terbaik Sesi ${activeSes.session}: ${sesProg.bestPct}%</span>` : ""}
            ${state.choukaiForceTranscript ? `<span class="zone-pill zone-amber">📜 Mode Transkrip</span>` : ""}
          </div>
          <h2 class="study-section-title" style="margin:0 0 6px;">${formatJpHtml(activeSes.title || cho.title)}</h2>
          <p class="section-sub" style="margin:0 0 12px;">${revealQuestion ? `Situasi: ${esc(q.situation)}` : "🎧 Situasi &amp; pertanyaan dibacakan lewat audio — teksnya terbuka setelah kamu menjawab."}</p>

          <div class="choukai-audio-box">
            <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px;">
              <div>
                <strong>${state.choukaiPlaying ? "🔊 Audio Percakapan Sedang Diputar..." : "🎧 Mode Uji Dengar Murni (Tanpa Teks)"}</strong>
                <div style="font-size:12.5px; color:var(--color-ink-muted); margin-top:2px;">
                  ${isAns ? "Kamu sudah menjawab — transkrip tersedia di bawah." : "Dengarkan percakapan lebih dulu sebelum memilih jawaban. Transkrip otomatis terbuka setelah menjawab."}
                </div>
              </div>
              <div class="kotoba-setting-pills">
                <button type="button" class="${state.choukaiPlaying ? "btn-danger-soft" : "btn-primary"}" id="btnChoukaiPlayAudio">
                  ${state.choukaiPlaying ? "⏹️ Hentikan Audio" : "🎧 Putar Audio Soal"}
                </button>
                <button type="button" class="pill-btn ${state.speechRate === 1.0 ? "pill-btn-accent" : ""}" data-ckrate="1">🔊 1.0×</button>
                <button type="button" class="pill-btn ${state.speechRate === 0.75 ? "pill-btn-accent" : ""}" data-ckrate="0.75">🐢 0.75×</button>
                <button type="button" class="pill-btn ${state.voiceSwapGender ? "pill-btn-accent" : ""}" id="btnChoukaiSwapVoice">⇄ Tukar Suara</button>
                <button type="button" class="pill-btn" id="btnChoukaiOpenGate">${state.choukaiForceTranscript ? "🎧 Kembali ke Mode Dengar" : "🎧 Tes Audio"}</button>
              </div>
            </div>
          </div>

          ${revealQuestion ? `
            <div class="quiz-prompt" style="margin-top:14px;">
              <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
                <span>${formatPromptHtml(q.prompt)}</span>
                ${ttsBtnHtml(q.prompt, "tts-btn-sm", "female", 0, 0.95)}
              </div>
              <div class="romaji" style="font-size:13px; margin-top:3px;">${esc(q.promptRomaji || jpFuriganaToRomaji(q.prompt))}</div>
              ${q.promptId ? `<div class="kaiwa-id" style="margin-top:4px;">Arti pertanyaan: ${esc(q.promptId)}</div>` : ""}
            </div>
          ` : `
            <div class="choukai-listen-card">
              <div class="choukai-listen-icon" aria-hidden="true">🎧</div>
              <div class="choukai-listen-body">
                <strong>Pertanyaan dibacakan melalui audio</strong>
                <p>Dengarkan percakapan dan pertanyaan sebelum memilih A/B/C/D. Teks pertanyaan &amp; situasi terbuka setelah kamu menjawab.</p>
              </div>
              <button type="button" class="pill-btn" id="btnChoukaiReplayPrompt">🔊 Putar Ulang Pertanyaan</button>
            </div>
          `}

          <div class="options-grid" style="margin-top:12px;">
            ${(q.options || []).map((opt, oi) => {
              let cls = "option-btn";
              if (isAns) {
                if (oi === q.answer) cls += " is-correct";
                else if (oi === picked) cls += " is-wrong";
              }
              const optRomaji = (Array.isArray(q.optionsRomaji) && q.optionsRomaji[oi]) || jpFuriganaToRomaji(opt);
              return `
                <button type="button" class="${cls}" data-ckopt="${oi}" ${isAns ? "disabled" : ""}>
                  <span class="opt-letter">${"ABCD"[oi]}</span>
                  <div>
                    <div class="jp">${formatJpHtml(opt)}</div>
                    ${optRomaji ? `<div class="romaji" style="font-size:12.5px; margin-top:2px;">${esc(optRomaji)}</div>` : ""}
                    ${isAns && optsId[oi] ? `<div style="font-size:12px; color:var(--color-ink-muted); margin-top:2px;">${esc(optsId[oi])}</div>` : ""}
                  </div>
                </button>
              `;
            }).join("")}
          </div>

          ${isAns ? `
            <div class="feedback-banner ${isOk ? "is-ok" : "is-bad"}" style="margin-top:12px;">
              ${isOk ? "✓ Jawaban Tepat!" : `✕ Jawaban Benar: ${"ABCD"[q.answer]}`}
            </div>
            ${qaText ? `<div class="quick-answer-box" style="margin-top:8px;"><strong>⚡ Jawaban Cepat:</strong> ${formatJpHtml(qaText)}</div>` : ""}
            ${renderOptionBreakdownHtml ? renderOptionBreakdownHtml(q, picked, { clsPrefix: "opt-exp", showRomaji: state.showRomaji }) : ""}
          ` : ""}

          ${revealQuestion ? `
            <div class="choukai-transcript-box">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                <strong>📜 Transkrip &amp; Terjemahan Audio</strong>
                <button type="button" class="pill-btn" id="btnChoukaiToggleTrans">${showTrans ? "Sembunyikan" : "Tampilkan"}</button>
              </div>
              ${showTrans ? `
                <div style="margin-top:8px; display:flex; flex-direction:column; gap:8px;">
                  ${(q.audioLines || []).map((line) => `
                    <div class="dokkai-line-row">
                      <div style="flex:1;">
                        <div style="font-size:12px; font-weight:700; color:var(--color-ink-muted);">${formatJpHtml(line.speaker)}</div>
                        <div class="kaiwa-jp">${formatJpHtml(line.jp)}</div>
                        <div class="romaji" style="font-size:12.5px;">${esc(line.romaji || jpFuriganaToRomaji(line.jp))}</div>
                        <div class="kaiwa-id">${esc(line.id)}</div>
                      </div>
                      ${ttsBtnHtml(line.jp, "tts-btn-sm", line.gender || "female", line.slot || 0, 1.0)}
                    </div>
                  `).join("")}
                </div>
              ` : ""}
            </div>
          ` : ""}

          <div style="margin-top:14px; display:flex; justify-content:space-between; gap:8px;">
            ${state.choukaiIdx > 0 ? `<button type="button" class="btn-secondary" id="btnChoukaiPrev">← Sebelumnya</button>` : `<span></span>`}
            ${isAns ? `<button type="button" class="btn-primary" id="btnChoukaiNext">${state.choukaiIdx + 1 < qs.length ? "Soal Berikutnya →" : "Lihat Hasil Choukai →"}</button>` : ""}
          </div>
        </div>
      </section>
    `;

    bindSessionPills();
    const choukaiQueue = () => {
      const lines = (q.audioLines || []).slice();
      if (!revealQuestion) lines.push({ jp: q.prompt, tts: q.prompt, gender: "female", slot: 2 });
      return lines;
    };
    document.getElementById("btnChoukaiPlayAudio").addEventListener("click", () => {
      if (state.choukaiPlaying) {
        stopKaiwaPlayback(true);
      } else {
        playDesktopAudioLines(choukaiQueue(), () => {
          if (state.view === "chapter" && state.selectedNum === ch.num && state.activeTab === "choukai") renderChapterChoukai(ch);
        }, "choukai");
        renderChapterChoukai(ch);
      }
    });
    const btnOpenGate = document.getElementById("btnChoukaiOpenGate");
    if (btnOpenGate) btnOpenGate.addEventListener("click", () => {
      stopKaiwaPlayback();
      state.choukaiAudioVerified = false;
      state.choukaiForceTranscript = false;
      state.choukaiAudioTested = false;
      renderChapterChoukai(ch);
    });
    const btnReplayPrompt = document.getElementById("btnChoukaiReplayPrompt");
    if (btnReplayPrompt) btnReplayPrompt.addEventListener("click", () => {
      speakJapanese(q.prompt, btnReplayPrompt, { gender: "female", roleSlot: 2 });
    });
    body.querySelectorAll("[data-ckrate]").forEach((b) => b.addEventListener("click", () => {
      state.speechRate = Number(b.dataset.ckrate) === 0.75 ? 0.75 : 1.0;
      persistPrefs();
      renderChapterChoukai(ch);
    }));
    document.getElementById("btnChoukaiSwapVoice").addEventListener("click", () => {
      state.voiceSwapGender = !state.voiceSwapGender;
      persistPrefs();
      renderChapterChoukai(ch);
    });
    body.querySelectorAll("[data-ckopt]").forEach((btn) => btn.addEventListener("click", () => {
      if (Number.isInteger(state.choukaiAnswers[q.id])) return;
      stopKaiwaPlayback();
      state.choukaiAnswers[q.id] = Number(btn.dataset.ckopt);
      const doneNow = qs.every((item) => Number.isInteger(state.choukaiAnswers[item.id]));
      if (doneNow) {
        const right = qs.filter((item) => state.choukaiAnswers[item.id] === item.answer).length;
        const pct = Math.round((right / Math.max(1, qs.length)) * 100);
        prof.choukai[ch.num] = recordSkillSessionScore(prof.choukai[ch.num], activeSes.session, right, qs.length, sessions);
        recordProfileHistory(prof, {
          kind: "choukai",
          scope: `bab-${ch.num}-sesi-${activeSes.session}`,
          label: `Choukai Bab ${ch.num} Sesi ${activeSes.session}`,
          correct: right,
          total: qs.length,
          pct
        });
        persistProfiles();
        renderSidebar();
      }
      renderChapterChoukai(ch);
    }));
    const btnTrans = document.getElementById("btnChoukaiToggleTrans");
    if (btnTrans) btnTrans.addEventListener("click", () => {
      state.choukaiShowTranscript[q.id] = !showTrans;
      renderChapterChoukai(ch);
    });
    const btnPrev = document.getElementById("btnChoukaiPrev");
    if (btnPrev) btnPrev.addEventListener("click", () => {
      stopKaiwaPlayback();
      state.choukaiIdx = Math.max(0, state.choukaiIdx - 1);
      renderChapterChoukai(ch);
    });
    const btnNext = document.getElementById("btnChoukaiNext");
    if (btnNext) btnNext.addEventListener("click", () => {
      stopKaiwaPlayback();
      state.choukaiIdx += 1;
      renderChapterChoukai(ch);
    });
  }

  // ===== HELPER KONTRAS & AKSI LANGSUNG (5 URUTAN MANUSIAWI) =====
  function renderNonExamplesHtml(list) {
    if (!Array.isArray(list) || list.length === 0) return "";
    return `
      <div class="nonexample-list">
        <div class="human-step-label">4 · Kontras Benar vs Salah</div>
        ${list.map((nx) => `
          <div class="nonexample-item">
            <div class="nonexample-pair">
              <div class="nonexample-right">
                <span class="nonexample-badge is-right">✓ Benar</span>
                <div class="jp">${formatJpHtml(nx.rightJp)}</div>
                ${nx.rightRomaji ? `<div class="romaji">${esc(nx.rightRomaji)}</div>` : ""}
                ${nx.rightId ? `<div class="nonexample-id">${esc(nx.rightId)}</div>` : ""}
              </div>
              <div class="nonexample-wrong">
                <span class="nonexample-badge is-wrong">❌ Salah</span>
                <div class="jp">${formatJpHtml(nx.wrongJp)}</div>
                ${nx.wrongRomaji ? `<div class="romaji">${esc(nx.wrongRomaji)}</div>` : ""}
              </div>
            </div>
            ${nx.why ? `<div class="nonexample-why">${formatJpHtml(nx.why)}</div>` : ""}
          </div>
        `).join("")}
      </div>
    `;
  }

  function renderMiniCheckHtml(items, scopePrefix) {
    if (!Array.isArray(items) || items.length === 0) return "";
    return `
      <div class="minicheck-box" data-mc-scope="${esc(scopePrefix || "mc")}">
        <div class="minicheck-head">
          <span>⚡ 5 · Aksi Langsung (Cek Kilat · Bebas Nilai)</span>
        </div>
        ${items.map((mc, idx) => `
          <div class="minicheck-item" data-mc-idx="${idx}" data-mc-ans="${Number(mc.answer)}">
            <div class="minicheck-prompt">${formatJpHtml(mc.prompt)}</div>
            ${mc.promptJp ? `
              <div class="minicheck-prompt-jp">
                <div class="jp">${formatJpHtml(mc.promptJp)}</div>
                ${mc.promptRomaji ? `<div class="romaji">${esc(mc.promptRomaji)}</div>` : ""}
              </div>
            ` : ""}
            <div class="minicheck-opts">
              ${(mc.options || []).map((opt, oi) => `
                <button type="button" class="minicheck-opt" data-mc-opt="${oi}">
                  <span class="jp">${formatJpHtml(opt.jp)}</span>
                  ${opt.romaji ? `<span class="romaji">${esc(opt.romaji)}</span>` : ""}
                </button>
              `).join("")}
            </div>
            <div class="minicheck-feedback" hidden></div>
            <div class="minicheck-meta-store" hidden data-right="${esc(mc.feedbackRight || "Tepat!")}" data-wrong="${esc(mc.feedbackWrong || "Coba cek rumusnya lagi ya.")}"></div>
            <button type="button" class="minicheck-reset" hidden>↻ Coba lagi</button>
          </div>
        `).join("")}
      </div>
    `;
  }

  function bindMiniCheckHandlers(container) {
    if (!container) return;
    container.querySelectorAll(".minicheck-box").forEach((box) => {
      box.addEventListener("click", (e) => {
        const optBtn = e.target.closest(".minicheck-opt");
        if (optBtn) {
          const item = optBtn.closest(".minicheck-item");
          if (!item || item.dataset.answered === "1") return;
          const picked = Number(optBtn.dataset.mcOpt);
          const ans = Number(item.dataset.mcAns);
          const isOk = picked === ans;
          item.dataset.answered = "1";
          item.querySelectorAll(".minicheck-opt").forEach((btn, idx) => {
            btn.disabled = true;
            if (idx === ans) btn.classList.add("is-correct");
            else if (idx === picked && !isOk) btn.classList.add("is-wrong");
          });
          const store = item.querySelector(".minicheck-meta-store");
          const msg = isOk
            ? (store ? store.dataset.right : "Tepat!")
            : (store ? store.dataset.wrong : "Kurang tepat.");
          const fb = item.querySelector(".minicheck-feedback");
          if (fb) {
            fb.hidden = false;
            fb.className = `minicheck-feedback ${isOk ? "is-correct" : "is-wrong"}`;
            fb.innerHTML = `<strong>${isOk ? "✓ Tepat!" : "❌ Belum tepat:"}</strong> ${formatJpHtml(msg)}`;
          }
          const resetBtn = item.querySelector(".minicheck-reset");
          if (resetBtn) resetBtn.hidden = false;
          return;
        }
        const resetBtn = e.target.closest(".minicheck-reset");
        if (resetBtn) {
          const item = resetBtn.closest(".minicheck-item");
          if (!item) return;
          delete item.dataset.answered;
          item.querySelectorAll(".minicheck-opt").forEach((btn) => {
            btn.disabled = false;
            btn.classList.remove("is-correct", "is-wrong");
          });
          const fb = item.querySelector(".minicheck-feedback");
          if (fb) {
            fb.hidden = true;
            fb.innerHTML = "";
          }
          resetBtn.hidden = true;
        }
      });
    });
  }

  // ===== MATERI PER BAB (TERMASUK MERGED BAB 17 UTUH + AUDIO TTS!) =====
  function renderChapterMateri(ch) {
    const body = document.getElementById("chapterBody");
    const teman = isTemanMode();
    const quizFooterText = ch.bankSize
      ? `Bank ${ch.bankSize} soal murni Bab ${ch.num}; setiap sesi menampilkan ${ch.quizSampleMin}–${ch.quizSampleMax} soal acak, tanpa batas waktu.`
      : `${ch.questions.length} soal fokus murni materi Bab ${ch.num} (tidak kecampur bab lain, tanpa batas waktu).`;
    const quizButtonLabel = ch.bankSize
      ? `Acak ${ch.quizSampleMin}–${ch.quizSampleMax} Soal`
      : `${ch.questions.length} Soal`;

    const bugsHtml = ch.bugs.map((b) => `
      <li>
        <strong>${esc(b.soal)}:</strong>
        <span class="bug-wrong">${formatJpHtml(b.salah)}</span> →
        <span class="bug-right">${formatJpHtml(b.benar)}</span>
        <div class="bug-why">${formatJpHtml(b.kenapa)}</div>
      </li>
    `).join("");

    let grammarHtml = "";
    let vocabHtml = "";
    let extraLabHtml = "";

    const renderExamples = (examples) => `
      <div class="example-list">
        ${examples.map((ex) => `
          <div class="example-item">
            <div class="jp-audio-row">
              <div>
                <div class="example-jp">${formatPromptHtml(ex.jp)}</div>
                <span class="romaji example-romaji">${formatRomajiHtml(ex.romaji)}</span>
              </div>
              ${ttsBtnHtml(ex.jp)}
            </div>
            <span class="example-id">${formatJpHtml(ex.id)}</span>
          </div>
        `).join("")}
      </div>
    `;

    const renderFormulaBox = (g) => `
      <div class="formula-box">
        <div class="formula-jp"><strong>${formatJpHtml(g.formula)}</strong></div>
        ${g.formulaRomaji ? `<div class="romaji formula-romaji">${esc(g.formulaRomaji)}</div>` : ""}
        ${g.formulaId ? `<div class="formula-id">${esc(g.formulaId)}</div>` : ""}
        ${Array.isArray(g.subFormulas) && g.subFormulas.length ? `
          <div class="subformula-list">
            ${g.subFormulas.map((sf) => `
              <div class="subformula-item">
                ${sf.label ? `<span class="subformula-label">${esc(sf.label)}</span>` : ""}
                <div class="subformula-jp"><strong>${formatJpHtml(sf.jp)}</strong></div>
                ${sf.romaji ? `<div class="romaji">${esc(sf.romaji)}</div>` : ""}
                ${sf.id ? `<div class="subformula-id">${esc(sf.id)}</div>` : ""}
              </div>
            `).join("")}
          </div>
        ` : ""}
      </div>
    `;

    const renderGrammarTable = (g) => g.table ? `
      <div class="table-wrap" style="margin-bottom: 14px;">
        <table class="vocab-table">
          <thead><tr><th>Kelompok</th><th>Aturan Perubahan</th><th>Contoh</th></tr></thead>
          <tbody>
            ${g.table.map((r) => `<tr><td><strong>${esc(r.k)}</strong></td><td>${formatJpHtml(r.aturan)}</td><td class="jp">${formatJpHtml(r.contoh)}</td></tr>`).join("")}
          </tbody>
        </table>
      </div>
    ` : "";

    const renderGrammarCardHtml = (g, babNum, gIdx) => {
      const hasHumanFlow = Boolean(g.why || g.analogy);
      if (hasHumanFlow) {
        return `
          <article class="grammar-card">
            <span class="grammar-num">${esc(g.num)}</span>
            <h3 class="grammar-title">${formatJpHtml(g.title)}</h3>
            ${g.why ? `
              <div class="human-step-box human-step-why">
                <div class="human-step-label">1 · Konteks &amp; Alasan</div>
                <p>${formatJpHtml(g.why)}</p>
              </div>
            ` : ""}
            ${g.analogy ? `
              <div class="human-step-box human-step-analogy">
                <div class="human-step-label">2 · Analogi &amp; Cara Bayangkan</div>
                <p>${formatJpHtml(g.analogy)}</p>
              </div>
            ` : ""}
            <div class="human-step-label" style="margin-top: 10px;">3 · Rumus Inti &amp; Aturan</div>
            ${renderFormulaBox(g)}
            ${g.explain ? `<p class="grammar-explain">${formatJpHtml(g.explain)}</p>` : ""}
            ${renderGrammarTable(g)}
            ${renderExamples(g.examples)}
            ${renderNonExamplesHtml(g.nonExamples)}
            ${g.trap ? `<div class="trap-note"><strong>Catatan Penting:</strong> ${formatJpHtml(g.trap)}</div>` : ""}
            ${renderMiniCheckHtml(g.miniCheck, `bab${babNum}_g${gIdx}`)}
          </article>
        `;
      }
      return `
        <article class="grammar-card">
          <span class="grammar-num">${esc(g.num)}</span>
          <h3 class="grammar-title">${formatJpHtml(g.title)}</h3>
          ${renderFormulaBox(g)}
          <p class="grammar-explain">${formatJpHtml(g.explain)}</p>
          ${renderGrammarTable(g)}
          ${renderExamples(g.examples)}
          ${renderNonExamplesHtml(g.nonExamples)}
          <div class="trap-note"><strong>Catatan Jebakan:</strong> ${formatJpHtml(g.trap)}</div>
          ${renderMiniCheckHtml(g.miniCheck, `bab${babNum}_g${gIdx}`)}
        </article>
      `;
    };

    if (ch.isMergedBab17) {
      extraLabHtml = `
        <section class="study-section">
          <h2 class="study-section-title">Lab Konjugasi Interaktif Bab 17: Klik Kata Kerja, Lihat Rumus Turunannya</h2>
          <p class="section-sub">Pilih satu dari 14 kata kerja di bawah untuk melihat perubahan <code><ruby>ます形<rt>けい</rt></ruby> → <ruby>ない形<rt>けい</rt></ruby> → 3 rumus Bab 17</code> sekaligus mendengar audionya.</p>
          <div class="lab-shell">
            <div class="lab-chips" id="labChips"></div>
            <div class="lab-stage" id="labStage"></div>
          </div>
        </section>
      `;

      grammarHtml = ch.grammarPointsRaw.map((g, gi) => renderGrammarCardHtml(g, ch.num, gi)).join("");

      vocabHtml = `
        <div class="vocab-stack">
          ${ch.vocabGroupsRaw.map((vg) => `
            <div>
              <h3 class="vocab-group-title">${esc(vg.title)}</h3>
              <div class="table-wrap">
                <table class="vocab-table">
                  <thead><tr><th>Jepang (Kanji)</th><th>Kelompok</th><th>Bentuk -Nai</th><th>Arti Indonesia</th><th>Audio</th></tr></thead>
                  <tbody>
                    ${vg.items.map((v) => `
                      <tr>
                        <td>
                          <div class="jp">${esc(v.jp)} <span class="kanji-inline">(${esc(v.kanji)})</span></div>
                          <div class="romaji">${esc(v.romaji)}</div>
                        </td>
                        <td><span class="group-badge">${esc(v.group)}</span></td>
                        <td class="jp">${esc(v.nai)}</td>
                        <td>${esc(v.arti)}</td>
                        <td>${ttsBtnHtml(v.jp)}</td>
                      </tr>
                    `).join("")}
                  </tbody>
                </table>
              </div>
            </div>
          `).join("")}
        </div>
      `;
    } else {
      grammarHtml = ch.grammar.map((g, gi) => renderGrammarCardHtml(g, ch.num, gi)).join("");

      const rawKotoba = Array.isArray(KOTOBA_BY_BAB[ch.num]) && KOTOBA_BY_BAB[ch.num].length > 0
        ? KOTOBA_BY_BAB[ch.num]
        : (ch.vocab || []).map((v, idx) => ({ id: `v${ch.num}_${idx}`, kana: v.jp, kanji: "", romaji: v.romaji, arti: v.arti }));
      const fullKotoba = orderKotobaEd2First(rawKotoba);

      const chKotobaArrPre = Array.isArray(KOTOBA_BY_BAB[ch.num]) ? KOTOBA_BY_BAB[ch.num] : (ch.vocab || []);
      const chEd1TotalPre = chKotobaArrPre.filter(isKotobaArchiveEd1).length;
      const chEd2TotalPre = chKotobaArrPre.filter(isKotobaEd2).length;
      const includeEd1Materi = Boolean(state.showEd1Archive);

      const renderChapterKotobaRows = (list, showArchiveEd1) => {
        const ed2List = (list || []).filter(isKotobaEd2);
        const ed1List = (list || []).filter(isKotobaArchiveEd1);
        const rowHtml = (v, isEd1) => `
          <tr class="${isEd1 ? "is-ed1-row" : ""}">
            <td>
              <div class="jp">${v.emoji && state.kotobaEmojiSize !== "off" ? `<span class="kotoba-emoji-inline" aria-hidden="true">${v.emoji}</span>` : ""}${esc(v.kana)} ${v.kanji ? `<span class="kanji-inline">(${esc(v.kanji)})</span>` : ""}${kotobaEditionBadgeHtml(v)}</div>
            </td>
            <td><div class="romaji">${esc(v.romaji)}</div></td>
            <td>${esc(v.arti)}</td>
            <td>${ttsBtnHtml(v.kana)}</td>
          </tr>
        `;
        const parts = ed2List.map((v) => rowHtml(v, false));
        if (showArchiveEd1 && ed1List.length > 0) {
          parts.push(`
            <tr class="vocab-archive-divider">
              <td colspan="4">📚 Arsip &amp; Referensi · Edisi 1 (${ed1List.length} kata — penambah kosakata di Kuis, tidak masuk Tes Akhir)</td>
            </tr>
          `);
          parts.push(...ed1List.map((v) => rowHtml(v, true)));
        }
        return parts.join("");
      };

      const toggleArchiveHtml = chEd1TotalPre > 0 ? `
        <div class="vocab-archive-toggle-wrap">
          <button type="button" class="pill-btn ${includeEd1Materi ? "is-active" : ""}" id="btnToggleChapterEd1">
            ${includeEd1Materi
              ? `📚 Sembunyikan Arsip Edisi 1 (${chEd1TotalPre} Kata) ▴`
              : `📚 Tampilkan Arsip &amp; Referensi Edisi 1 (${chEd1TotalPre} Kata) ▾`}
          </button>
        </div>
      ` : "";

      vocabHtml = `
        <div class="kotoba-search-row">
          <input type="search" class="profile-input" id="chapterKotobaSearch" placeholder="Cari kosakata Bab ${ch.num} (kana / kanji / romaji / arti)..." style="max-width: 340px;">
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button type="button" class="btn-secondary" id="btnChapterKotobaEmoji">
              ${state.kotobaEmojiSize === "off" ? "🖼️ Tampilkan Gambar" : "🙈 Sembunyikan Gambar"}
            </button>
            <button type="button" class="btn-secondary" id="btnChapterKotobaFlash">
              🃏 Flashcard Kotoba (${includeEd1Materi ? fullKotoba.length : chEd2TotalPre})
            </button>
            <button type="button" class="btn-primary" id="btnChapterKotobaFinal">
              🏆 Kuis Akhir Kotoba Bab ${ch.num} →
            </button>
          </div>
        </div>
        <div class="table-wrap">
          <table class="vocab-table">
            <thead><tr><th>Kana &amp; Kanji</th><th>Romaji</th><th>Arti Indonesia</th><th>Audio</th></tr></thead>
            <tbody id="chapterKotobaTbody">
              ${renderChapterKotobaRows(fullKotoba, includeEd1Materi)}
            </tbody>
          </table>
        </div>
        ${toggleArchiveHtml}
      `;
    }

    const chKotobaArr = Array.isArray(KOTOBA_BY_BAB[ch.num]) ? KOTOBA_BY_BAB[ch.num] : (ch.vocab || []);
    const chKotobaCount = chKotobaArr.length;
    const chKotobaEd2Count = chKotobaArr.filter(isKotobaEd2).length;
    const chKotobaEd1Count = chKotobaArr.filter(isKotobaArchiveEd1).length;
    const chKotobaHeadingMeta = chKotobaEd1Count > 0
      ? (state.showEd1Archive
        ? `Edisi 2: ${chKotobaEd2Count} Kata · Arsip Ed. 1: ${chKotobaEd1Count} Kata`
        : `Edisi 2 · ${chKotobaEd2Count} Kata`)
      : `Kotoba · ${chKotobaCount} Kata`;

    body.innerHTML = `
      <section class="inline-cheatsheet">
        <div class="inline-cheatsheet-head">
          <div>
            <p class="eyebrow">CHEAT SHEET KHUSUS BAB ${ch.num}</p>
            <h2 class="inline-cheatsheet-title">${formatJpHtml(ch.cheatSheet.title)}</h2>
          </div>
        </div>
        ${buildCheatSheetTablesHtml(ch.cheatSheet)}
      </section>

      ${!teman ? `
        <section class="bug-callout ${ZONE_META[ch.zone].callout}">
          <div class="bug-callout-title">Catatan Hasil Tes 100 Soal di Bab ${ch.num}</div>
          <ul class="bug-list">${bugsHtml}</ul>
        </section>
      ` : ""}

      ${extraLabHtml}

      <section class="study-section">
        <h2 class="study-section-title">Penjelasan Tata Bahasa Lengkap Bab ${ch.num}</h2>
        <div class="grammar-stack">${grammarHtml}</div>
      </section>

      <section class="study-section">
        <h2 class="study-section-title">Kosakata Lengkap Bab ${ch.num} (${chKotobaHeadingMeta})</h2>
        ${ch.isMergedBab17 ? `
          <div style="margin-bottom: 12px; display:flex; gap:8px; flex-wrap:wrap;">
            <button type="button" class="btn-secondary" id="btnChapterKotobaFlash">
              🃏 Flashcard Kotoba Bab 17 (${chKotobaCount} Kata)
            </button>
            <button type="button" class="btn-primary" id="btnChapterKotobaFinal">
              🏆 Kuis Akhir Kotoba Bab 17 →
            </button>
          </div>
        ` : ""}
        ${vocabHtml}
      </section>

      <div class="study-footer-cta">
        <div>
          <h3>Siap latihan murni Bab ${ch.num}?</h3>
          <p style="font-size: 14px; color: var(--color-ink-muted); margin-top: 4px;">
            ${quizFooterText}
          </p>
        </div>
        <button type="button" class="btn-primary" id="btnGoChapterQuiz">
          Mulai Kuis Bab ${ch.num} (${quizButtonLabel}) →
        </button>
      </div>
    `;

    if (ch.isMergedBab17) {
      renderBab17Lab(ch);
    }

    const btnFlash = document.getElementById("btnChapterKotobaFlash");
    if (btnFlash) {
      btnFlash.addEventListener("click", () => openKotobaFlashcard(String(ch.num), "flip"));
    }
    const btnChapterEmoji = document.getElementById("btnChapterKotobaEmoji");
    if (btnChapterEmoji) {
      btnChapterEmoji.addEventListener("click", () => {
        const searchEl = document.getElementById("chapterKotobaSearch");
        const q = searchEl ? searchEl.value : "";
        toggleKotobaEmojiVisibility();
        renderChapterMateri(ch);
        if (q) {
          const nextSearch = document.getElementById("chapterKotobaSearch");
          if (nextSearch) {
            nextSearch.value = q;
            nextSearch.dispatchEvent(new Event("input"));
          }
        }
      });
    }
    const btnKotobaFinal = document.getElementById("btnChapterKotobaFinal");
    if (btnKotobaFinal) {
      btnKotobaFinal.addEventListener("click", () => openKotobaFlashcard(String(ch.num), "final"));
    }
    const btnToggleEd1 = document.getElementById("btnToggleChapterEd1");
    if (btnToggleEd1) {
      btnToggleEd1.addEventListener("click", () => {
        state.showEd1Archive = !state.showEd1Archive;
        persistPrefs();
        renderChapterMateri(ch);
      });
    }
    const chSearch = document.getElementById("chapterKotobaSearch");
    if (chSearch) {
      chSearch.addEventListener("input", () => {
        const q = chSearch.value.trim().toLowerCase();
        const fullList = KOTOBA_BY_BAB[ch.num] || [];
        const filtered = q
          ? fullList.filter((v) =>
              v.kana.toLowerCase().includes(q) ||
              (v.kanji || "").toLowerCase().includes(q) ||
              v.romaji.toLowerCase().includes(q) ||
              v.arti.toLowerCase().includes(q)
            )
          : fullList;
        const tbody = document.getElementById("chapterKotobaTbody");
        if (tbody) {
          const ordered = orderKotobaEd2First(filtered);
          const ed2Filtered = ordered.filter(isKotobaEd2);
          const ed1Filtered = ordered.filter(isKotobaArchiveEd1);
          const renderRow = (v, isEd1) => `
            <tr class="${isEd1 ? "is-ed1-row" : ""}">
              <td><div class="jp">${v.emoji && state.kotobaEmojiSize !== "off" ? `<span class="kotoba-emoji-inline" aria-hidden="true">${v.emoji}</span>` : ""}${esc(v.kana)} ${v.kanji ? `<span class="kanji-inline">(${esc(v.kanji)})</span>` : ""}${kotobaEditionBadgeHtml(v)}</div></td>
              <td><div class="romaji">${esc(v.romaji)}</div></td>
              <td>${esc(v.arti)}</td>
              <td>${ttsBtnHtml(v.kana)}</td>
            </tr>
          `;
          const rows = ed2Filtered.map((v) => renderRow(v, false));
          if (state.showEd1Archive && ed1Filtered.length > 0) {
            rows.push(`
              <tr class="vocab-archive-divider">
                <td colspan="4">📚 Arsip &amp; Referensi · Edisi 1 (${ed1Filtered.length} kata — penambah kosakata di Kuis, tidak masuk Tes Akhir)</td>
              </tr>
            `);
            rows.push(...ed1Filtered.map((v) => renderRow(v, true)));
          }
          tbody.innerHTML = rows.join("") || `<tr><td colspan="4" style="text-align:center; color:var(--color-ink-subtle);">Tidak ada kata yang cocok dengan "${esc(q)}".</td></tr>`;
        }
      });
    }

    bindMiniCheckHandlers(body);

    document.getElementById("btnGoChapterQuiz").addEventListener("click", () => {
      state.activeTab = "kuis";
      renderChapterView();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  function renderBab17Lab(ch) {
    const chipsEl = document.getElementById("labChips");
    const stageEl = document.getElementById("labStage");
    if (!chipsEl || !stageEl) return;

    chipsEl.innerHTML = ch.conjugationLab.map((item, idx) => `
      <button type="button" class="lab-chip ${idx === state.labIndex ? "is-active" : ""}" data-lab-idx="${idx}">
        <span class="jp">${esc(item.masu)}</span>
        <span class="lab-chip-arti">${esc(item.arti)}</span>
      </button>
    `).join("");

    chipsEl.querySelectorAll(".lab-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.labIndex = Number(btn.dataset.labIdx);
        renderBab17Lab(ch);
      });
    });

    const cur = ch.conjugationLab[state.labIndex];
    const naiStem = cur.nai.slice(0, -1);
    const naiStemRomaji = cur.naiRomaji.slice(0, -1);

    stageEl.innerHTML = `
      <div class="jp-audio-row-center">
        <div>
          <span class="group-badge">Kelompok ${esc(cur.group)}</span>
          <h3 class="lab-word"><span class="jp">${esc(cur.masu)}</span> <span class="romaji">(${esc(cur.romaji)})</span> — ${esc(cur.arti)}</h3>
        </div>
        ${ttsBtnHtml(cur.masu)}
      </div>

      <div class="lab-pipeline">
        <div class="pipe-step">
          <span class="pipe-label">1. Bentuk ます</span>
          <div class="jp-audio-row-center">
            <strong class="jp">${esc(cur.masu)}</strong>
            ${ttsBtnHtml(cur.masu)}
          </div>
        </div>
        <span class="pipe-arrow" aria-hidden="true">→</span>
        <div class="pipe-step pipe-step-accent">
          <span class="pipe-label">2. Perubahan</span>
          <strong>${esc(cur.changeFrom)} → ${esc(cur.changeTo)}</strong>
        </div>
        <span class="pipe-arrow" aria-hidden="true">→</span>
        <div class="pipe-step pipe-step-result">
          <span class="pipe-label">3. Bentuk -Nai</span>
          <div class="jp-audio-row-center">
            <strong class="jp">${esc(cur.nai)}</strong>
            ${ttsBtnHtml(cur.nai)}
          </div>
          <span class="romaji">${esc(cur.naiRomaji)}</span>
        </div>
      </div>

      <p class="lab-rule"><strong>Aturan:</strong> ${esc(cur.rule)}</p>

      <div class="lab-derived-grid">
        <div class="derived-box">
          <div class="jp-audio-row-center">
            <span class="derived-label">Tolong jangan ~</span>
            ${ttsBtnHtml(`${cur.nai}で ください`)}
          </div>
          <div class="jp">${esc(cur.nai)}で ください</div>
          <div class="romaji">${esc(cur.naiRomaji)}de kudasai</div>
        </div>
        <div class="derived-box">
          <div class="jp-audio-row-center">
            <span class="derived-label">HARUS ~ (coret い)</span>
            ${ttsBtnHtml(`${naiStem}ければ なりません`)}
          </div>
          <div class="jp">${esc(naiStem)}ければ なりません</div>
          <div class="romaji">${esc(naiStemRomaji)}kereba narimasen</div>
        </div>
        <div class="derived-box">
          <div class="jp-audio-row-center">
            <span class="derived-label">TIDAK PERLU ~ (coret い)</span>
            ${ttsBtnHtml(`${naiStem}くても いいです`)}
          </div>
          <div class="jp">${esc(naiStem)}くても いいです</div>
          <div class="romaji">${esc(naiStemRomaji)}kute mo ii desu</div>
        </div>
      </div>

      <div class="trap-note" style="margin-top: 12px;"><strong>Tips:</strong> ${esc(cur.trap)}</div>
    `;
  }

  // ===== MODUL HIRAGANA & KATAKANA INTERAKTIF =====
  function startKanaQuiz(setKey) {
    const chosenSet = setKey || "all";
    state.kanaQuizSet = chosenSet;
    const pool = chosenSet === "all"
      ? KANA_DATA.questions
      : KANA_DATA.questions.filter((q) => q.set === chosenSet);
    const labelMap = {
      all: `Semua ${pool.length} Soal Kana`,
      hiragana: `Kuis Hiragana (${pool.length} Soal)`,
      katakana: `Kuis Katakana (${pool.length} Soal)`,
      kembar: `Kuis Huruf Kembar (${pool.length} Soal)`,
      kata: `Kuis Baca Kata N5 (${pool.length} Soal)`
    };
    state.activeKanaQuizObj = {
      num: "Kana",
      isFinalExam: true,
      isKanaQuiz: true,
      kanaSet: chosenSet,
      title: labelMap[chosenSet] || "Kuis Kana",
      questions: pool
    };
    resetQuiz(pool.map((_, i) => i), state.activeKanaQuizObj.title, false);
  }

  function openKana(subTab, opts) {
    stopKaiwaPlayback();
    const fromHistory = !!(opts && opts.fromHistory);
    state.view = "kana";
    state.selectedNum = null;
    state.kanaTab = subTab || "hiragana";
    state.activeTab = state.kanaTab === "kuis" ? "kuis" : "materi";
    if (state.kanaTab === "hiragana") {
      state.selectedKana = KANA_DATA.hiraganaRows[0] && KANA_DATA.hiraganaRows[0].cells[0];
    } else if (state.kanaTab === "katakana") {
      state.selectedKana = KANA_DATA.katakanaRows[0] && KANA_DATA.katakanaRows[0].cells[0];
    } else if (state.kanaTab === "kuis" && (!fromHistory || !state.activeKanaQuizObj)) {
      startKanaQuiz(state.kanaQuizSet || "all");
    }
    updateCheatButtonLabel();
    renderSidebar();
    renderKanaView();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function fetchLazyAsset(cacheField, urlPath, rerenderFn) {
    if (state[cacheField]) return Promise.resolve(state[cacheField]);
    const ver = ASSET_VERSION || "20261205-v43";
    state.lazyLoadingKey = cacheField;
    state.lazyErrorMsg = "";
    return fetch(`${urlPath}?v=${ver}`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        state[cacheField] = data;
        state.lazyLoadingKey = "";
        if (typeof rerenderFn === "function") rerenderFn();
        return data;
      })
      .catch((err) => {
        state.lazyLoadingKey = "";
        state.lazyErrorMsg = `Gagal memuat ${urlPath} (${err && err.message ? err.message : "offline"}).`;
        if (typeof rerenderFn === "function") rerenderFn();
        return null;
      });
  }

  function renderKanaView() {
    syncRoute();
    const ws = document.getElementById("workspace");
    const prof = activeProfile();
    const savedAll = prof.kana && prof.kana.all;
    const kanaSum = typeof summarizeKanaProgress === "function" ? summarizeKanaProgress(prof) : { kanaMasteredTotal: 0, kanjiMastered: 0, townDone: 0, readingDone: 0 };

    ws.innerHTML = `
      <section class="chapter-header">
        <div class="chapter-header-top">
          <span class="zone-pill zone-green">MODUL AKSARA · KANA TOWN, KOREKSI TULIS, BACA 10, &amp; KANJI KOTOBA</span>
          <span class="zone-pill zone-neutral">Hafal Tulis: ${kanaSum.kanaMasteredTotal}/92 Kana · ${kanaSum.kanjiMastered} Kanji</span>
          <span class="zone-pill zone-neutral">Pos Town: ${kanaSum.townDone}/16 · Baca 10: ${kanaSum.readingDone}/5</span>
          ${savedAll ? `<span class="zone-pill zone-green">Kuis Kana: ${savedAll.bestPct}%</span>` : ""}
        </div>
        <h1 class="page-title">${esc(KANA_DATA.title)}</h1>
        <p class="page-lead">${esc(KANA_DATA.subtitle)}</p>

        <div class="mode-tabs" role="tablist" aria-label="Tab modul Kana">
          <button type="button" class="mode-tab ${state.kanaTab === "hiragana" ? "is-active" : ""}" data-ktab="hiragana">あ Hiragana (46)</button>
          <button type="button" class="mode-tab ${state.kanaTab === "katakana" ? "is-active" : ""}" data-ktab="katakana">ア Katakana (46)</button>
          <button type="button" class="mode-tab ${state.kanaTab === "town" ? "is-active" : ""}" data-ktab="town">🏘️ Kana Town</button>
          <button type="button" class="mode-tab ${state.kanaTab === "tulis" ? "is-active" : ""}" data-ktab="tulis">✍️ Koreksi Tulis</button>
          <button type="button" class="mode-tab ${state.kanaTab === "baca" ? "is-active" : ""}" data-ktab="baca">📖 Baca 10 Kalimat</button>
          <button type="button" class="mode-tab ${state.kanaTab === "kanji" ? "is-active" : ""}" data-ktab="kanji">🈯 Kanji Bab 1–25</button>
          <button type="button" class="mode-tab ${state.kanaTab === "aturan" ? "is-active" : ""}" data-ktab="aturan">゛ Aturan Bunyi</button>
          <button type="button" class="mode-tab ${state.kanaTab === "kembar" ? "is-active" : ""}" data-ktab="kembar">👀 Kembar</button>
          <button type="button" class="mode-tab ${state.kanaTab === "kuis" ? "is-active" : ""}" data-ktab="kuis">📝 Kuis (${KANA_DATA.questions.length})</button>
        </div>
      </section>

      <div id="chapterBody"></div>
    `;

    ws.querySelectorAll("[data-ktab]").forEach((btn) => {
      btn.addEventListener("click", () => openKana(btn.dataset.ktab));
    });

    const body = document.getElementById("chapterBody");
    if (state.kanaTab === "hiragana" || state.kanaTab === "katakana") {
      renderKanaChartBody(body, state.kanaTab === "hiragana" ? KANA_DATA.hiraganaRows : KANA_DATA.katakanaRows);
    } else if (state.kanaTab === "aturan") {
      renderKanaRulesBody(body);
    } else if (state.kanaTab === "kembar") {
      renderKanaLookalikeBody(body);
    } else if (state.kanaTab === "town") {
      renderKanaTownBody(body);
    } else if (state.kanaTab === "tulis") {
      renderKanaWriterBody(body);
    } else if (state.kanaTab === "baca") {
      renderKanaReadingBody(body);
    } else if (state.kanaTab === "kanji") {
      renderKanjiKotobaBody(body);
    } else {
      if (!state.activeKanaQuizObj) startKanaQuiz(state.kanaQuizSet || "all");
      renderQuizBody(state.activeKanaQuizObj);
    }
  }

  function renderKanaChartBody(body, rows) {
    const flatCells = rows.flatMap((r) => r.cells).filter(Boolean);
    const cur = state.selectedKana && flatCells.some((c) => c.k === state.selectedKana.k)
      ? state.selectedKana
      : flatCells[0];
    state.selectedKana = cur;

    body.innerHTML = `
      <section class="kana-spotlight" id="kanaSpotlight">
        ${cur ? `
          <div class="kana-spot-left">
            <div class="kana-spot-glyph">${esc(cur.k)}</div>
            <div class="kana-spot-info">
              <div class="kana-spot-romaji">Romaji: "${esc(cur.r)}"</div>
              <div class="kana-spot-word">
                Contoh kata: <strong class="jp">${esc(cur.w)}</strong>
                <span class="romaji">(${esc(cur.wr)})</span> — ${esc(cur.wa)}
              </div>
            </div>
          </div>
          <div class="kana-spot-actions">
            <button type="button" class="btn-secondary" data-speak="${esc(cur.k)}">🔊 Bunyi Huruf</button>
            <button type="button" class="btn-secondary" id="btnChartToWriter">✍️ Tulis Huruf Ini</button>
            <button type="button" class="btn-primary" data-speak="${esc(cur.w)}">🔊 Bunyi Kata (${esc(cur.w)})</button>
          </div>
        ` : ""}
      </section>

      <div class="kana-col-heads" aria-hidden="true">
        <span>a</span><span>i</span><span>u</span><span>e</span><span>o</span>
      </div>

      <div class="kana-grid-rows">
        ${rows.map((rowObj) => `
          <div class="kana-grid" role="group" aria-label="${esc(rowObj.row)}">
            ${rowObj.cells.map((c) => {
              if (!c) return `<div class="kana-cell-empty" aria-hidden="true"></div>`;
              const sel = cur && cur.k === c.k;
              return `
                <button type="button" class="kana-cell ${sel ? "is-selected" : ""}" data-kana-char="${esc(c.k)}">
                  <span class="kana-char">${esc(c.k)}</span>
                  <span class="kana-rom">${esc(c.r)}</span>
                  <span class="kana-word-mini">${esc(c.w)}</span>
                </button>
              `;
            }).join("")}
          </div>
        `).join("")}
      </div>

      <div class="study-footer-cta">
        <div>
          <h3>Sudah kenal 46 huruf ${state.kanaTab === "hiragana" ? "Hiragana" : "Katakana"}?</h3>
          <p style="font-size: 14px; color: var(--color-ink-muted); margin-top: 4px;">
            Langsung uji dengan Kuis Huruf &amp; Kata (tanpa batas waktu, skor tersimpan otomatis)!
          </p>
        </div>
        <button type="button" class="btn-primary" id="btnStartKanaFromChart">
          Mulai Kuis ${state.kanaTab === "hiragana" ? "Hiragana" : "Katakana"} →
        </button>
      </div>
    `;

    body.querySelectorAll("[data-kana-char]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const found = flatCells.find((c) => c.k === btn.dataset.kanaChar);
        if (found) {
          state.selectedKana = found;
          speakJapanese(found.k, btn);
          renderKanaChartBody(body, rows);
        }
      });
    });
    const btnSpotWrite = document.getElementById("btnChartToWriter");
    if (btnSpotWrite && cur) {
      btnSpotWrite.addEventListener("click", () => {
        state.writerScript = state.kanaTab === "katakana" ? "kata" : "hira";
        state.writerChar = cur.k;
        openKana("tulis");
      });
    }
    document.getElementById("btnStartKanaFromChart").addEventListener("click", () => {
      state.kanaQuizSet = state.kanaTab === "hiragana" ? "hiragana" : "katakana";
      openKana("kuis");
    });
  }

  function renderKanaRulesBody(body) {
    body.innerHTML = `
      <div class="grammar-stack" style="margin-top: 20px;">
        ${KANA_DATA.specialRules.map((sec) => `
          <article class="grammar-card">
            <h2 class="grammar-title">${esc(sec.title)}</h2>
            <p class="grammar-explain">${esc(sec.desc)}</p>
            <div class="table-wrap">
              <table class="vocab-table">
                <thead><tr><th>Deret Huruf</th><th>Bacaan Romaji</th><th>Contoh Kata Wajib</th><th>Audio</th></tr></thead>
                <tbody>
                  ${sec.rows.map((r) => `
                    <tr>
                      <td class="jp">${esc(r.k)}</td>
                      <td><span class="romaji">${esc(r.r)}</span></td>
                      <td>${esc(r.ex)}</td>
                      <td>${ttsBtnHtml(r.ex)}</td>
                    </tr>
                  `).join("")}
                </tbody>
              </table>
            </div>
            <div class="trap-note">${esc(sec.note)}</div>
          </article>
        `).join("")}
      </div>
    `;
  }

  function renderKanaLookalikeBody(body) {
    body.innerHTML = `
      <div class="cheatsheet-takeaway" style="margin-top: 20px;">
        💡 Trik Anti-Ketukar: Fokus pada <strong>arah tarikan titik/garis</strong> dan ada-tidaknya <strong>simpul melingkar di ujung</strong>. Klik kata contoh untuk mendengar pelafalannya!
      </div>
      <div class="lookalike-grid">
        ${KANA_DATA.lookalikes.map((item) => `
          <article class="lookalike-card">
            <div class="lookalike-top">
              <span class="lookalike-pair-big">${esc(item.pair)}</span>
              <span class="lookalike-names">${esc(item.names)}</span>
            </div>
            <div class="lookalike-examples">
              <button type="button" class="lookalike-ex-pill" data-speak="${esc(cleanJpSpeech(item.wordA))}">
                🔊 <span class="jp" style="font-size:13.5px;">${esc(item.wordA)}</span>
              </button>
              <button type="button" class="lookalike-ex-pill" data-speak="${esc(cleanJpSpeech(item.wordB))}">
                🔊 <span class="jp" style="font-size:13.5px;">${esc(item.wordB)}</span>
              </button>
            </div>
            <p class="lookalike-tip">${esc(item.tip)}</p>
          </article>
        `).join("")}
      </div>
      <div class="study-footer-cta">
        <div>
          <h3>Tes ketajaman mata membaca Huruf Kembar!</h3>
          <p style="font-size: 14px; color: var(--color-ink-muted); margin-top: 4px;">
            10 soal khusus membedakan シ vs ツ, ソ vs ン, ぬ vs め, わ vs れ vs ね, る vs ろ.
          </p>
        </div>
        <button type="button" class="btn-primary" id="btnStartKembarQuiz">
          Latihan 10 Soal Huruf Kembar →
        </button>
      </div>
    `;
    document.getElementById("btnStartKembarQuiz").addEventListener("click", () => {
      state.kanaQuizSet = "kembar";
      openKana("kuis");
    });
  }

  function prepareTownDeck(districts, mode, overridePool) {
    const custom = buildCustomTownPool(districts || [], state.townSelectedPosIds, state.townSelectedChars);
    const basePool = Array.isArray(overridePool) && overridePool.length > 0 ? overridePool : custom.pool;
    const effectiveLoop = state.townGoal === "test" ? 1 : sanitizeLoopTarget(state.townLoopTarget);
    state.townDeck = buildLoopedDeck(basePool, effectiveLoop);
    state.townIdx = 0;
    state.townInput = "";
    state.townAnswered = false;
    state.townOk = false;
    state.townCorrect = 0;
    state.townTotalAnswered = 0;
    state.townStreak = 0;
    state.townFinishedManually = false;
    state.townPicked = null;
    state.townRetryMap = {};
    state.townWrongItems = [];
    state.townLastRetryMsg = "";
    state.townGraduatedCount = 0;
    if (mode) state.townMode = mode;
    state.townMcqOpts = [];
  }

  function renderKanaTownBody(body) {
    const data = state.lazyKanaTown;
    if (!data) {
      fetchLazyAsset("lazyKanaTown", "./data/kana-town-reading.json", () => {
        if (state.kanaTab === "town") renderKanaView();
      });
      body.innerHTML = `<section class="grammar-card" style="margin-top:16px;"><p>${esc(state.lazyErrorMsg || "⏳ Memuat 16 Pos Kana Town...")}</p></section>`;
      return;
    }

    const prof = activeProfile();
    ensureExtendedProfileFields(prof);
    const districts = Array.isArray(data.districts) ? data.districts : [];
    const groups = [
      ["all", `Semua Pos (${districts.length})`],
      ["hiragana", "Hiragana (8)"],
      ["katakana", "Katakana (4)"],
      ["dakuten", "Dakuten ゛゜ (2)"],
      ["yoon", "Yoon ゃゅょ (1)"],
      ["lookalike", "Kembar & Sokuon (1)"]
    ];
    const filtered = state.townGroup === "all" ? districts : districts.filter((d) => d.group === state.townGroup);
    if (!Array.isArray(state.townSelectedPosIds) || state.townSelectedPosIds.length === 0) {
      state.townSelectedPosIds = [districts[0] ? districts[0].id : "hira-1"];
    }
    const customInfo = buildCustomTownPool(districts, state.townSelectedPosIds, state.townSelectedChars);
    if (!state.townDeck.length && customInfo.pool.length) {
      prepareTownDeck(districts);
    }

    const isInf = state.townGoal === "loop" && sanitizeLoopTarget(state.townLoopTarget) === 0;
    const totalDeck = state.townDeck.length;
    const isFinished = state.townFinishedManually || (!isInf && totalDeck > 0 && state.townIdx >= totalDeck);
    const curItem = !isFinished && totalDeck > 0 ? state.townDeck[state.townIdx] : null;
    const activeDist = (curItem && districts.find((d) => d.id === curItem._distId)) || customInfo.selectedDistricts[0] || districts[0];
    const qObj = curItem
      ? buildKanaTownQuestion(activeDist, curItem, state.townMode, districts, {
          selectedPool: customInfo.pool,
          answerFormat: state.townAnswerFormat,
          itemIdx: state.townIdx
        })
      : null;
    if (qObj && qObj.showMcq && (!state.townMcqOpts.length || !state.townMcqOpts.includes(qObj.answerVal))) {
      state.townMcqOpts = qObj.options;
    }

    const savedPos = prof.kanaProgress.townPos || {};
    const selPosSet = new Set(state.townSelectedPosIds);
    const selCharSet = new Set(state.townSelectedChars || []);
    const activeLoopVal = sanitizeLoopTarget(state.townLoopTarget);
    const pctDone = state.townTotalAnswered > 0 ? Math.round((state.townCorrect / state.townTotalAnswered) * 100) : 0;

    body.innerHTML = `
      <div class="kotoba-filter-row" style="margin-top:16px;">
        <div class="kotoba-setting-pills">
          ${groups.map(([gKey, gLabel]) => `
            <button type="button" class="filter-chip ${state.townGroup === gKey ? "is-active" : ""}" data-tgroup="${gKey}">${esc(gLabel)}</button>
          `).join("")}
        </div>
        <div class="kotoba-setting-pills">
          ${[["kana2rom","Kana → Romaji"],["rom2kana","Romaji → Kana"],["pair","あ ↔ ア"],["audio","🔊 Audio → Kana"]].map(([mKey, mLbl]) => `
            <button type="button" class="filter-chip ${state.townMode === mKey ? "is-active" : ""}" data-tmode="${mKey}">${esc(mLbl)}</button>
          `).join("")}
        </div>
      </div>

      <div class="town-custom-panel">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
          <strong style="font-size:13.5px;">🎯 Multi-Pilih Pos &amp; Satuan (${customInfo.selectedDistricts.length} Pos · ${customInfo.pool.length} huruf aktif)</strong>
          <div class="kotoba-setting-pills">
            <button type="button" class="pill-btn" id="btnTownPickAllPos">Pilih Semua Pos</button>
            <button type="button" class="pill-btn" id="btnTownPickHiraPos">Semua Hira</button>
            <button type="button" class="pill-btn" id="btnTownPickKataPos">Semua Kata</button>
            <button type="button" class="pill-btn" id="btnTownResetPos1">Reset Pos 1</button>
          </div>
        </div>
        <div class="loop-bar">
          <button type="button" class="filter-chip ${state.townGoal === "loop" ? "is-active" : ""}" data-tgoal="loop">🔁 Mode Hafalan (Loop)</button>
          <button type="button" class="filter-chip ${state.townGoal === "test" ? "is-active" : ""}" data-tgoal="test">📝 Mode Testing (Ujian 1×)</button>
          ${state.townGoal === "loop" ? `
            <button type="button" class="filter-chip ${state.townRetryWrong ? "chip-amber is-active" : ""}" id="btnTownRetryToggle" title="Huruf yang salah akan diulang sampai 2× benar beruntun">
              🔁 Ulangi Salah (2× Benar): ${state.townRetryWrong ? "ON" : "OFF"}
            </button>
            <span style="font-size:12.5px; color:var(--color-ink-muted); margin-left:6px;">Loop:</span>
            ${[[1,"1×"],[2,"2×"],[3,"3×"],[5,"5×"],[0,"♾️ Infinite"]].map(([lv, lbl]) => `
              <button type="button" class="filter-chip ${activeLoopVal === lv ? "is-active" : ""}" data-tloop="${lv}">${esc(lbl)}</button>
            `).join("")}
            <input type="number" min="1" max="20" id="townLoopInput" class="loop-input" value="${activeLoopVal > 0 ? activeLoopVal : ""}" placeholder="N×" title="Atur jumlah putaran bebas (1–20)" />
          ` : `<span class="zone-pill zone-amber">Setiap huruf diuji tepat 1× tanpa pengulangan</span>`}
        </div>
        <div class="loop-bar" style="margin-top:6px;">
          <span style="font-size:12.5px; font-weight:700;">Format Jawab:</span>
          ${[["mcq","🔤 ABCD"],["input","⌨️ Isian Murni"],["mix","🔀 Campur"]].map(([fk, fl]) => `
            <button type="button" class="filter-chip ${state.townAnswerFormat === fk ? "is-active" : ""}" data-tformat="${fk}">${esc(fl)}</button>
          `).join("")}
          <span class="zone-pill zone-green">🎯 Opsi ketat dari ${customInfo.pool.length} huruf terpilih</span>
          ${customInfo.pool.length === 1 ? `<span class="zone-pill zone-amber">1 huruf → otomatis Isian Murni</span>` : ""}
        </div>
        <div>
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px; margin-bottom:6px;">
            <span style="font-size:12.5px; color:var(--color-ink-muted);">Pilih huruf satu per satu (${selCharSet.size > 0 ? `${selCharSet.size} dipilih` : "Semua huruf dari Pos tercentang"}):</span>
            <div style="display:flex; gap:6px;">
              <button type="button" class="pill-btn" id="btnTownAllChars">Centang Semua</button>
              <button type="button" class="pill-btn" id="btnTownClearChars">Semua (Default)</button>
            </div>
          </div>
          <div class="town-char-chips">
            ${customInfo.allPosItems.map((it) => `
              <button type="button" class="town-char-chip ${selCharSet.has(it.k) ? "is-picked" : ""}" data-tchar="${esc(it.k)}">${esc(it.k)}</button>
            `).join("")}
          </div>
        </div>
      </div>

      <div class="town-grid">
        ${filtered.map((d) => {
          const st = savedPos[d.id];
          const done = st && st.bestPct >= 80;
          const isPicked = selPosSet.has(d.id);
          return `
            <button type="button" class="town-card ${isPicked ? "is-active" : ""} ${done ? "is-done" : ""}" data-tpos="${esc(d.id)}">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; width:100%;">
                <strong>${isPicked ? "✓ " : ""}${esc(d.title)}</strong>
                ${st ? `<span class="zone-pill ${done ? "zone-green" : "zone-amber"}">${st.bestPct}%</span>` : `<span class="zone-pill zone-neutral">${d.items.length}</span>`}
              </div>
              <span style="font-size:12px; color:var(--color-ink-muted);">${esc(d.subtitle)}</span>
              <span class="jp" style="font-size:13px;">${esc(d.items.slice(0, 6).map((x) => x.k).join(" · "))}</span>
            </button>
          `;
        }).join("")}
      </div>

      ${customInfo.pool.length ? `
        <section class="grammar-card" style="margin-top:16px;">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:12px;">
            <div>
              <h2 class="grammar-title" style="margin:0;">${customInfo.selectedDistricts.length > 1 ? `Gabungan ${customInfo.selectedDistricts.length} Pos (${customInfo.pool.length} Huruf)` : esc(activeDist.title)}</h2>
              <p class="grammar-explain" style="margin:4px 0 0;">${state.townGoal === "loop" ? (isInf ? "♾️ Mode Infinite aktif (salah otomatis diulang)" : `🔁 Mode Hafalan ${activeLoopVal}× putaran (${totalDeck} kartu total)`) : `📝 Mode Testing Resmi (${totalDeck} soal)`}</p>
            </div>
            <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
              <span class="zone-pill zone-neutral">${isInf ? `Dijawab: ${state.townTotalAnswered} · 🔥 ${state.townStreak}` : `${Math.min(state.townIdx + (isFinished ? 0 : 1), totalDeck)} / ${totalDeck} · Benar: ${state.townCorrect}`}</span>
              ${isInf && !isFinished && state.townTotalAnswered > 0 ? `<button type="button" class="pill-btn" id="btnTownFinishInf">🏁 Selesai &amp; Simpan</button>` : ""}
            </div>
          </div>

          ${isFinished ? `
            <div style="text-align:center; padding:18px 10px;">
              <div style="font-size:42px; font-weight:800; color:var(--color-accent);">${pctDone}%</div>
              <p style="margin:8px 0 16px;">Selesai! <strong>${state.townCorrect}/${state.townTotalAnswered}</strong> jawaban tepat (${state.townGoal === "loop" ? "Mode Hafalan Loop" : "Mode Testing Resmi"})${state.townGraduatedCount > 0 ? ` · <strong>${state.townGraduatedCount}</strong> huruf yang sempat salah berhasil matang!` : ""}.</p>
              <div style="display:flex; justify-content:center; gap:10px; flex-wrap:wrap;">
                ${state.townWrongItems.length > 0 ? `<button type="button" class="btn-primary" id="btnTownRetryWrong">🔁 Latih Ulang ${state.townWrongItems.length} Huruf Salah</button>` : ""}
                <button type="button" class="btn-secondary" id="btnTownRestart">↻ Ulangi Sesi Ini</button>
                <button type="button" class="btn-secondary" id="btnTownNextPos">Pos Berikutnya →</button>
              </div>
            </div>
          ` : qObj ? `
            <div style="text-align:center; padding:14px 10px; background:var(--color-paper); border-radius:14px; border:1px solid var(--color-border);">
              ${curItem._retryConfirm ? `<div class="zone-pill zone-green" style="margin-bottom:6px;">🔁 Konfirmasi Matang (2/2 Benar Beruntun)</div>` : curItem._requeued ? `<div class="zone-pill zone-amber" style="margin-bottom:6px;">🔁 Ulangi Yang Salah (Wajib 2× Benar)</div>` : curItem._loopRound && activeLoopVal > 1 ? `<div class="zone-pill zone-neutral" style="margin-bottom:6px;">Putaran ke-${curItem._loopRound}/${activeLoopVal}</div>` : ""}
              <div class="${qObj.effectiveMode === "rom2kana" ? "romaji" : "jp"}" style="font-size:58px; font-weight:800; line-height:1.15;">${esc(qObj.promptMain)}</div>
              ${qObj.effectiveMode === "audio" || state.townAnswered ? `<div style="margin-top:10px;"><button type="button" class="pill-btn" data-speak="${esc(qObj.speakText)}">🔊 Putar Audio Huruf</button></div>` : ""}
            </div>

            ${qObj.showInput ? `
              <form id="townRomajiForm" style="display:flex; gap:8px; margin-top:12px; flex-wrap:wrap;">
                <input type="text" id="townRomajiInput" class="search-input" style="flex:1; min-width:180px;" placeholder="${esc(qObj.inputPlaceholder || "Ketik jawaban...")}" value="${esc(state.townInput)}" ${state.townAnswered ? "disabled" : ""} autocomplete="off" />
                <button type="submit" class="btn-primary" ${state.townAnswered ? "disabled" : ""}>Cek Jawaban</button>
              </form>
            ` : `
              <div class="quiz-options" style="margin-top:12px; display:grid; grid-template-columns:repeat(auto-fit, minmax(150px, 1fr)); gap:8px;">
                ${state.townMcqOpts.map((opt) => {
                  const isSel = state.townPicked === opt;
                  const isRight = state.townAnswered && (opt === qObj.answerVal || (qObj.effectiveMode === "kana2rom" && isKanaTownRomajiMatch(opt, qObj.answerVal, qObj.altAnswers)));
                  const cls = state.townAnswered ? (isRight ? "is-correct" : isSel ? "is-wrong" : "") : "";
                  return `<button type="button" class="quiz-option ${cls}" data-townopt="${esc(opt)}" ${state.townAnswered ? "disabled" : ""}><span class="jp" style="font-size:20px;">${esc(opt)}</span></button>`;
                }).join("")}
              </div>
            `}

            ${state.townAnswered ? `
              <div class="trap-note" style="margin-top:12px; border-left:4px solid ${state.townOk ? "#16a34a" : "#dc2626"};">
                <strong>${state.townOk ? "✓ Tepat!" : "✕ Belum tepat."}</strong>
                Jawaban: <strong class="jp">${esc(curItem.k)}</strong> = <span class="romaji">${esc(curItem.r)}</span>
                ${curItem.altR && curItem.altR.length ? `(atau ${esc(curItem.altR.join(", "))})` : ""}
                ${curItem.pair ? ` · Pasangan: <span class="jp">${esc(curItem.pair)}</span>` : ""}
                ${curItem.example ? ` · Contoh: <span class="jp">${esc(curItem.example)}</span> (${esc(curItem.arti || "")})` : ""}
                ${state.townLastRetryMsg ? `<div style="margin-top:6px; font-size:12.5px; font-weight:700;">${esc(state.townLastRetryMsg)}</div>` : ""}
                <div style="margin-top:10px;">
                  <button type="button" class="btn-primary" id="btnTownNextCard">Lanjut Soal Berikutnya →</button>
                </div>
              </div>
            ` : ""}
          ` : ""}
        </section>
      ` : ""}
    `;

    const finishTownSession = () => {
      const answeredTotal = Math.max(1, state.townTotalAnswered);
      const pct = Math.round((state.townCorrect / answeredTotal) * 100);
      if (customInfo.selectedDistricts.length === 1 && !state.townSelectedChars.length) {
        const onlyId = customInfo.selectedDistricts[0].id;
        const prev = prof.kanaProgress.townPos[onlyId];
        prof.kanaProgress.townPos[onlyId] = {
          attempts: (prev && prev.attempts ? prev.attempts : 0) + 1,
          bestPct: prev ? Math.max(prev.bestPct || 0, pct) : pct,
          lastPct: pct
        };
      }
      recordProfileHistory(prof, {
        kind: "kana",
        scope: customInfo.selectedDistricts.length === 1 ? `town-${customInfo.selectedDistricts[0].id}` : "town-custom",
        label: `Kana Town (${state.townGoal === "test" ? "Testing" : "Loop"}): ${customInfo.selectedDistricts.length} Pos`,
        correct: state.townCorrect,
        total: state.townTotalAnswered
      });
      persistProfiles();
    };

    const submitTownAnswer = (okVal, pickedLabel) => {
      if (state.townAnswered || !qObj) return;
      state.townAnswered = true;
      state.townOk = !!okVal;
      state.townPicked = pickedLabel;
      state.townTotalAnswered += 1;
      state.townLastRetryMsg = "";
      if (state.townOk) {
        state.townCorrect += 1;
        state.townStreak += 1;
      } else {
        state.townStreak = 0;
        if (curItem && !state.townWrongItems.some((w) => w.k === curItem.k)) {
          state.townWrongItems.push({ ...curItem, _requeued: false, _retryConfirm: false });
        }
      }
      if (state.townGoal === "loop" && state.townRetryWrong && curItem) {
        const retryRes = evaluateMasteryRetry(state.townRetryMap, curItem.k, state.townOk, { needClean: 2, maxRequeues: 5 });
        if (retryRes.shouldRequeue) {
          queueRequeueItem(state.townDeck, state.townIdx, { ...curItem, _retryConfirm: retryRes.stage === "confirm_retry" }, retryRes.gap);
          state.townLastRetryMsg = retryRes.stage === "wrong_retry"
            ? "🔁 Huruf ini akan muncul lagi sampai 2× benar beruntun biar matang!"
            : `✓ Lolos ${retryRes.cleanCount}/${retryRes.needClean} — muncul 1× lagi untuk konfirmasi matang!`;
        } else if (retryRes.stage === "graduated") {
          state.townGraduatedCount += 1;
          state.townLastRetryMsg = "🌟 Matang! Berhasil 2× benar beruntun.";
        }
      }
      if (!isInf && state.townIdx + 1 >= state.townDeck.length) finishTownSession();
      renderKanaView();
    };

    body.querySelectorAll("[data-tgroup]").forEach((btn) => btn.addEventListener("click", () => {
      state.townGroup = btn.dataset.tgroup;
      renderKanaView();
    }));
    body.querySelectorAll("[data-tmode]").forEach((btn) => btn.addEventListener("click", () => {
      state.townMode = btn.dataset.tmode;
      prepareTownDeck(districts);
      renderKanaView();
    }));
    body.querySelectorAll("[data-tgoal]").forEach((btn) => btn.addEventListener("click", () => {
      state.townGoal = btn.dataset.tgoal;
      prepareTownDeck(districts);
      renderKanaView();
    }));
    body.querySelectorAll("[data-tloop]").forEach((btn) => btn.addEventListener("click", () => {
      state.townLoopTarget = sanitizeLoopTarget(btn.dataset.tloop);
      prepareTownDeck(districts);
      renderKanaView();
    }));
    const loopInp = document.getElementById("townLoopInput");
    if (loopInp) loopInp.addEventListener("change", () => {
      state.townLoopTarget = sanitizeLoopTarget(loopInp.value);
      prepareTownDeck(districts);
      renderKanaView();
    });
    body.querySelectorAll("[data-tpos]").forEach((btn) => btn.addEventListener("click", () => {
      const id = btn.dataset.tpos;
      const curSet = new Set(state.townSelectedPosIds);
      if (curSet.has(id)) {
        if (curSet.size > 1) curSet.delete(id);
      } else {
        curSet.add(id);
      }
      state.townSelectedPosIds = [...curSet];
      state.townSelectedChars = [];
      prepareTownDeck(districts);
      renderKanaView();
    }));
    body.querySelectorAll("[data-tchar]").forEach((btn) => btn.addEventListener("click", () => {
      const ch = btn.dataset.tchar;
      const set = new Set(state.townSelectedChars);
      if (set.has(ch)) set.delete(ch);
      else set.add(ch);
      state.townSelectedChars = [...set];
      prepareTownDeck(districts);
      renderKanaView();
    }));
    document.getElementById("btnTownPickAllPos").addEventListener("click", () => {
      state.townSelectedPosIds = districts.map((d) => d.id);
      state.townSelectedChars = [];
      prepareTownDeck(districts);
      renderKanaView();
    });
    document.getElementById("btnTownPickHiraPos").addEventListener("click", () => {
      state.townSelectedPosIds = districts.filter((d) => d.group === "hiragana").map((d) => d.id);
      state.townSelectedChars = [];
      prepareTownDeck(districts);
      renderKanaView();
    });
    document.getElementById("btnTownPickKataPos").addEventListener("click", () => {
      state.townSelectedPosIds = districts.filter((d) => d.group === "katakana").map((d) => d.id);
      state.townSelectedChars = [];
      prepareTownDeck(districts);
      renderKanaView();
    });
    document.getElementById("btnTownResetPos1").addEventListener("click", () => {
      state.townSelectedPosIds = [districts[0] ? districts[0].id : "hira-1"];
      state.townSelectedChars = [];
      prepareTownDeck(districts);
      renderKanaView();
    });
    document.getElementById("btnTownAllChars").addEventListener("click", () => {
      state.townSelectedChars = customInfo.allPosItems.map((it) => it.k);
      prepareTownDeck(districts);
      renderKanaView();
    });
    document.getElementById("btnTownClearChars").addEventListener("click", () => {
      state.townSelectedChars = [];
      prepareTownDeck(districts);
      renderKanaView();
    });

    body.querySelectorAll("[data-tformat]").forEach((btn) => btn.addEventListener("click", () => {
      state.townAnswerFormat = btn.dataset.tformat;
      state.townMcqOpts = [];
      state.townInput = "";
      renderKanaView();
    }));
    const btnTownRetryTog = document.getElementById("btnTownRetryToggle");
    if (btnTownRetryTog) btnTownRetryTog.addEventListener("click", () => {
      state.townRetryWrong = !state.townRetryWrong;
      renderKanaView();
    });
    const romForm = document.getElementById("townRomajiForm");
    if (romForm && qObj) {
      romForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const inp = document.getElementById("townRomajiInput");
        const val = inp ? inp.value : "";
        state.townInput = val;
        submitTownAnswer(isKanaTownInputMatch(val, curItem, qObj.effectiveMode), val);
      });
    }
    body.querySelectorAll("[data-townopt]").forEach((btn) => btn.addEventListener("click", () => {
      if (!qObj) return;
      const val = btn.dataset.townopt;
      const ok = qObj.effectiveMode === "kana2rom"
        ? isKanaTownRomajiMatch(val, qObj.answerVal, qObj.altAnswers)
        : val === qObj.answerVal;
      submitTownAnswer(ok, val);
    }));
    const btnNext = document.getElementById("btnTownNextCard");
    if (btnNext) btnNext.addEventListener("click", () => {
      state.townIdx += 1;
      if (isInf && state.townIdx >= state.townDeck.length) {
        state.townDeck.push(...shuffleCopy(customInfo.pool));
      }
      state.townAnswered = false;
      state.townOk = false;
      state.townInput = "";
      state.townPicked = null;
      state.townLastRetryMsg = "";
      state.townMcqOpts = [];
      renderKanaView();
    });
    const btnTownRetryWrong = document.getElementById("btnTownRetryWrong");
    if (btnTownRetryWrong) btnTownRetryWrong.addEventListener("click", () => {
      const retryPool = state.townWrongItems.slice();
      if (!retryPool.length) return;
      state.townGoal = "loop";
      state.townRetryWrong = true;
      prepareTownDeck(districts, null, retryPool);
      renderKanaView();
    });
    const btnFinInf = document.getElementById("btnTownFinishInf");
    if (btnFinInf) btnFinInf.addEventListener("click", () => {
      finishTownSession();
      state.townFinishedManually = true;
      renderKanaView();
    });
    const btnRestart = document.getElementById("btnTownRestart");
    if (btnRestart) btnRestart.addEventListener("click", () => {
      prepareTownDeck(districts);
      renderKanaView();
    });
    const btnNextPos = document.getElementById("btnTownNextPos");
    if (btnNextPos && activeDist) btnNextPos.addEventListener("click", () => {
      const idx = districts.findIndex((d) => d.id === activeDist.id);
      const nxt = districts[(idx + 1) % districts.length];
      if (nxt) {
        state.townSelectedPosIds = [nxt.id];
        state.townSelectedChars = [];
        state.townGroup = "all";
        prepareTownDeck(districts);
        renderKanaView();
      }
    });
  }

  function mountDesktopStrokeWriter({ stageId, statusId, char, charData, outline, kind, leniency, hintAfter, silentMode, onProgressSaved }) {
    const stageEl = document.getElementById(stageId);
    const statusEl = document.getElementById(statusId);
    const setStatus = (txt) => { if (statusEl) statusEl.textContent = txt; };
    if (!stageEl || !charData) {
      setStatus("Data goresan huruf tidak tersedia.");
      return null;
    }
    const writer = createStrokeWriterSession(stageEl, char, charData, {
      size: 260,
      showOutline: outline,
      drawingWidth: 18,
      leniency: Number(leniency) || 1.3,
      showHintAfterMisses: Number(hintAfter) || 3
    });
    state.writerActiveInstance = writer;
    if (!writer) {
      setStatus("Engine koreksi goresan sedang disiapkan...");
      return null;
    }
    const startQuiz = () => {
      setStatus(silentMode
        ? `⚡ Tulis huruf dari ingatan (${charData.strokes.length} goresan · 3× salah baru petunjuk).`
        : `✍️ Tulis "${char}" pada kotak di atas sesuai urutan goresan (${charData.strokes.length} goresan).`);
      writer.quiz({
        onMistake: (sd) => {
          const miss = sd.totalMistakes || 1;
          setStatus(`⚠️ Goresan ke-${(sd.strokeNum || 0) + 1} belum tepat (${miss} salah · petunjuk otomatis muncul setelah 3× meleset).`);
        },
        onCorrectStroke: (sd) => {
          const total = (sd.strokeNum || 0) + (sd.strokesRemaining || 0) + 1;
          setStatus(`✓ Goresan ${sd.strokeNum + 1}/${total} tepat! Lanjutkan...`);
        },
        onComplete: (summary) => {
          const mistakes = summary && typeof summary.totalMistakes === "number" ? summary.totalMistakes : 0;
          const prof = activeProfile();
          const res = recordKanaWriteProgress(prof, kind, char, mistakes);
          recordProfileHistory(prof, {
            kind: "kana",
            scope: `tulis-${kind}-${char}`,
            label: `${silentMode ? "Kuis Tulis" : "Tulis"} ${kind === "kanji" ? "Kanji" : "Kana"}: ${char}`,
            correct: mistakes <= (silentMode ? 3 : 1) ? 1 : 0,
            total: 1,
            pct: Math.max(0, 100 - mistakes * 20)
          });
          persistProfiles();
          setStatus(res && res.mastered
            ? `🎉 Mantap! "${char}" selesai (${mistakes} salah) & ditandai Dikuasai!`
            : `✓ Selesai menulis "${char}" (${mistakes} salah).`);
          if (typeof onProgressSaved === "function") onProgressSaved(res, mistakes);
        }
      });
    };
    return { writer, startQuiz, setStatus };
  }

  function prepareWriterQuizDeck(chars) {
    const picked = new Set(state.writerSelectedChars || []);
    const pool = picked.size > 0 ? chars.filter((c) => picked.has(c.k)) : chars;
    const base = pool.length ? pool : chars;
    const effectiveLoop = state.writerGoal === "test" ? 1 : sanitizeLoopTarget(state.writerLoopTarget);
    state.writerDeck = buildLoopedDeck(base, effectiveLoop);
    state.writerIdx = 0;
    state.writerAnswered = false;
    state.writerLastMistakes = 0;
    state.writerCorrectCount = 0;
    state.writerTotalDone = 0;
    state.writerStreak = 0;
    state.writerFinished = false;
  }

  function renderKanaWriterBody(body) {
    const strokes = state.lazyKanaStrokes;
    const hasEngine = typeof window !== "undefined" && !!window.HanziWriter;
    if (!strokes || !hasEngine) {
      if (!hasEngine) {
        loadVendorScriptOnce(`./vendor/hanzi-writer.min.js?v=${ASSET_VERSION || "20261205-v43"}`, "HanziWriter")
          .then(() => { if (state.kanaTab === "tulis" && state.lazyKanaStrokes) renderKanaView(); })
          .catch((err) => { state.lazyErrorMsg = err && err.message ? err.message : "Gagal memuat hanzi-writer"; renderKanaView(); });
      }
      if (!strokes) {
        fetchLazyAsset("lazyKanaStrokes", "./data/kana-strokes.json", () => {
          if (state.kanaTab === "tulis" && typeof window !== "undefined" && window.HanziWriter) renderKanaView();
        });
      }
      body.innerHTML = `<section class="grammar-card" style="margin-top:16px;"><p>${esc(state.lazyErrorMsg || "⏳ Memuat engine Koreksi Tulis & dataset goresan Kana...")}</p></section>`;
      return;
    }

    const prof = activeProfile();
    ensureExtendedProfileFields(prof);
    const chars = getKanaWriterItems(state.writerScript, KANA_DATA, strokes);
    const rowGroups = getKanaRowGroups(state.writerScript, KANA_DATA, strokes);
    const pickedSet = new Set(state.writerSelectedChars || []);
    const activePool = pickedSet.size > 0 ? chars.filter((c) => pickedSet.has(c.k)) : chars;
    const masteredMap = prof.kanaProgress.writtenKana || {};
    const masteredCount = chars.filter((c) => masteredMap[c.k] && masteredMap[c.k].mastered).length;
    const isQuizMode = state.writerMode === "quiz";
    const isInf = state.writerGoal === "loop" && sanitizeLoopTarget(state.writerLoopTarget) === 0;
    const activeLoopVal = sanitizeLoopTarget(state.writerLoopTarget);

    if (isQuizMode && !state.writerDeck.length && !state.writerFinished) {
      prepareWriterQuizDeck(chars);
    }

    const quizTotal = state.writerDeck.length;
    const activeItem = isQuizMode
      ? (state.writerIdx < quizTotal ? state.writerDeck[state.writerIdx] : null)
      : (chars.find((c) => c.k === state.writerChar) || chars[0]);
    if (!isQuizMode && activeItem) state.writerChar = activeItem.k;

    body.innerHTML = `
      <div class="kotoba-filter-row" style="margin-top:16px;">
        <div class="kotoba-setting-pills">
          ${[["hira","あ Hiragana (46)"],["kata","ア Katakana (46)"],["dakuten","が/パ Dakuten"]].map(([k, lbl]) => `
            <button type="button" class="filter-chip ${state.writerScript === k ? "is-active" : ""}" data-wscript="${k}">${esc(lbl)}</button>
          `).join("")}
        </div>
        <div class="kotoba-setting-pills">
          <button type="button" class="filter-chip ${!isQuizMode ? "is-active" : ""}" data-wmode="practice">✍️ Latihan (Panduan)</button>
          <button type="button" class="filter-chip ${isQuizMode ? "is-active" : ""}" data-wmode="quiz">⚡ Kuis Tulis (Tanpa Contekan)</button>
          <button type="button" class="pill-btn" id="btnWriterLeniency">${state.writerLeniency >= 1.2 ? "🎯 Toleran Mirip (1.3)" : "📏 Ketat (1.0)"}</button>
          <span class="zone-pill zone-green">Dikuasai: ${masteredCount}/${chars.length}</span>
        </div>
      </div>

      ${isQuizMode ? `
        <div class="town-custom-panel">
          <div class="loop-bar">
            <button type="button" class="filter-chip ${state.writerGoal === "loop" ? "is-active" : ""}" data-wgoal="loop">🔁 Hafalan (Loop)</button>
            <button type="button" class="filter-chip ${state.writerGoal === "test" ? "is-active" : ""}" data-wgoal="test">📝 Testing (1× Ujian)</button>
            ${state.writerGoal === "loop" ? `
              <span style="font-size:12.5px; color:var(--color-ink-muted); margin-left:4px;">Loop:</span>
              ${[[1,"1×"],[2,"2×"],[3,"3×"],[5,"5×"],[0,"♾️ Infinite"]].map(([lv, lbl]) => `
                <button type="button" class="filter-chip ${activeLoopVal === lv ? "is-active" : ""}" data-wloop="${lv}">${esc(lbl)}</button>
              `).join("")}
              <input type="number" min="1" max="20" id="writerLoopInput" class="loop-input" value="${activeLoopVal > 0 ? activeLoopVal : ""}" placeholder="N×" />
            ` : ""}
            <span class="zone-pill zone-neutral">Aktif: ${activePool.length} huruf · 3× salah baru petunjuk</span>
          </div>
          <div style="display:flex; flex-wrap:wrap; gap:6px; align-items:center;">
            <span style="font-size:12.5px; color:var(--color-ink-muted);">Blok cepat:</span>
            ${rowGroups.map((rg, ri) => `<button type="button" class="pill-btn" data-wrow="${ri}">${esc(rg.label)}</button>`).join("")}
            <button type="button" class="pill-btn" id="btnWriterPickAll">Semua</button>
            <button type="button" class="pill-btn" id="btnWriterClearPick">Reset</button>
            <button type="button" class="pill-btn" id="btnToggleWriterPicker">${state.writerShowPicker ? "🙈 Tutup Pilihan Huruf" : "⚙️ Pilih Huruf Satuan"}</button>
          </div>
        </div>
      ` : ""}

      <div class="writer-layout">
        <div class="writer-panel">
          ${isQuizMode && state.writerFinished ? `
            <div style="text-align:center; padding:14px 8px;">
              <div style="font-size:38px; font-weight:800; color:var(--color-accent);">${state.writerTotalDone > 0 ? Math.round((state.writerCorrectCount / state.writerTotalDone) * 100) : 0}%</div>
              <p style="margin:6px 0 14px;">Selesai Kuis Tulis! <strong>${state.writerCorrectCount}/${state.writerTotalDone}</strong> huruf lulus (≤3 salah).</p>
              <button type="button" class="btn-primary" id="btnWriterQuizReplay">↻ Mulai Kuis Tulis Lagi</button>
            </div>
          ` : activeItem ? `
            ${isQuizMode ? `
              <div class="writer-blind-prompt">
                <div style="font-size:12px; color:var(--color-ink-muted); font-weight:700;">
                  ${isInf ? `♾️ Dijawab: ${state.writerTotalDone} · 🔥 ${state.writerStreak}` : `Soal ${state.writerIdx + 1}/${quizTotal} · Lulus: ${state.writerCorrectCount}`}
                </div>
                <div style="font-size:26px; font-weight:800; margin-top:4px;">Tulis huruf: <span class="romaji">"${esc(activeItem.r)}"</span></div>
                ${state.writerAnswered ? `<div class="jp" style="font-size:34px; font-weight:800; color:var(--color-accent); margin-top:4px;">${esc(activeItem.k)} (${state.writerLastMistakes} salah)</div>` : ""}
              </div>
            ` : `
              <div style="text-align:center;">
                <span class="jp" style="font-size:28px; font-weight:800;">${esc(activeItem.k)}</span>
                <span class="romaji" style="font-size:15px; margin-left:6px;">"${esc(activeItem.r)}"</span>
                <div style="font-size:12px; color:var(--color-ink-muted); margin-top:2px;">
                  ${strokes[activeItem.k] ? `${strokes[activeItem.k].strokes.length} goresan resmi` : ""}
                </div>
              </div>
            `}
            <div class="writer-stage" id="kanaWriterStage" aria-label="Area tulis huruf Jepang"></div>
            <div style="display:flex; flex-wrap:wrap; gap:6px; justify-content:center;">
              ${!isQuizMode ? `<button type="button" class="btn-secondary" id="btnWriterAnimate">▶️ Contoh</button>` : ""}
              <button type="button" class="btn-primary" id="btnWriterQuiz">${isQuizMode ? "↻ Coba Tulis Ulang" : "✍️ Koreksi Goresan"}</button>
              ${!isQuizMode ? `<button type="button" class="pill-btn" id="btnWriterOutline">${state.writerOutline ? "👁️ Sembunyikan Panduan" : "👁️ Tampilkan Panduan"}</button>` : ""}
              <button type="button" class="pill-btn" data-speak="${esc(activeItem.k)}">🔊 Audio</button>
              ${isQuizMode && state.writerAnswered ? `<button type="button" class="btn-primary" id="btnWriterNextQ">Lanjut Soal →</button>` : ""}
              ${isQuizMode && isInf && state.writerTotalDone > 0 ? `<button type="button" class="pill-btn" id="btnWriterFinishInf">🏁 Selesai</button>` : ""}
            </div>
            <p id="kanaWriterStatus" style="font-size:13px; text-align:center; color:var(--color-ink-muted); margin:0;">${esc(state.writerMsg)}</p>
          ` : `<p>Tidak ada huruf dipilih.</p>`}
        </div>

        ${!isQuizMode || state.writerShowPicker ? `
          <div class="grammar-card" style="margin:0;">
            <h3 class="grammar-title" style="margin-bottom:8px;">${isQuizMode ? "Centang Huruf Satuan untuk Kuis / Loop" : "Pilih Huruf untuk Dilatih"}</h3>
            <div class="writer-char-picker">
              ${chars.map((c) => {
                const isAct = activeItem && c.k === activeItem.k && !isQuizMode;
                const isPicked = isQuizMode && pickedSet.has(c.k);
                const isMast = masteredMap[c.k] && masteredMap[c.k].mastered;
                return `
                  <button type="button" class="writer-char-btn ${isAct ? "is-active" : ""} ${isPicked ? "is-picked" : ""} ${isMast ? "is-mastered" : ""}" data-wchar="${esc(c.k)}" ${isQuizMode ? "" : `title="${esc(c.r)}"`}>
                    <div>${esc(c.k)}</div>
                    ${isQuizMode ? "" : `<div style="font-size:10px; font-weight:500; color:var(--color-ink-muted);">${esc(c.r)}</div>`}
                  </button>
                `;
              }).join("")}
            </div>
          </div>
        ` : `<div class="grammar-card" style="margin:0;"><p style="margin:0; font-size:13px; color:var(--color-ink-muted);">Daftar huruf disembunyikan selama Kuis Tulis agar tidak menjadi contekan. Klik <strong>⚙️ Pilih Huruf Satuan</strong> di atas jika ingin mengganti daftar huruf.</p></div>`}
      </div>
    `;

    const shouldShowOutline = isQuizMode ? state.writerAnswered : state.writerOutline;
    const ctrl = activeItem && !state.writerFinished ? mountDesktopStrokeWriter({
      stageId: "kanaWriterStage",
      statusId: "kanaWriterStatus",
      char: activeItem.k,
      charData: strokes[activeItem.k],
      outline: shouldShowOutline,
      kind: "kana",
      leniency: state.writerLeniency,
      hintAfter: 3,
      silentMode: isQuizMode,
      onProgressSaved: (_res, mistakes) => {
        const pickerBtn = body.querySelector(`[data-wchar="${activeItem.k}"]`);
        if (pickerBtn && mistakes <= 1) pickerBtn.classList.add("is-mastered");
        if (isQuizMode && !state.writerAnswered) {
          state.writerAnswered = true;
          state.writerLastMistakes = mistakes;
          state.writerTotalDone += 1;
          if (mistakes <= 3) {
            state.writerCorrectCount += 1;
            state.writerStreak += 1;
          } else {
            state.writerStreak = 0;
          }
          if (state.writerGoal === "loop" && mistakes > 1) {
            queueRequeueItem(state.writerDeck, state.writerIdx, activeItem, 2);
          }
          renderKanaView();
        }
      }
    }) : null;
    if (ctrl && (!isQuizMode || !state.writerAnswered)) ctrl.startQuiz();

    const btnAnim = document.getElementById("btnWriterAnimate");
    if (btnAnim && ctrl && ctrl.writer) {
      btnAnim.addEventListener("click", () => {
        ctrl.setStatus("▶️ Menampilkan animasi urutan goresan...");
        ctrl.writer.animateCharacter({ onComplete: () => ctrl.startQuiz() });
      });
    }
    const btnQuiz = document.getElementById("btnWriterQuiz");
    if (btnQuiz && ctrl) btnQuiz.addEventListener("click", () => {
      if (isQuizMode && state.writerAnswered) {
        state.writerAnswered = false;
        renderKanaView();
      } else {
        ctrl.startQuiz();
      }
    });
    const btnOut = document.getElementById("btnWriterOutline");
    if (btnOut) btnOut.addEventListener("click", () => {
      state.writerOutline = !state.writerOutline;
      renderKanaView();
    });
    const btnLen = document.getElementById("btnWriterLeniency");
    if (btnLen) btnLen.addEventListener("click", () => {
      state.writerLeniency = state.writerLeniency >= 1.2 ? 1.0 : 1.3;
      renderKanaView();
    });
    const btnNextQ = document.getElementById("btnWriterNextQ");
    if (btnNextQ) btnNextQ.addEventListener("click", () => {
      state.writerIdx += 1;
      if (isInf && state.writerIdx >= state.writerDeck.length) {
        state.writerDeck.push(...shuffleCopy(activePool));
      } else if (!isInf && state.writerIdx >= state.writerDeck.length) {
        state.writerFinished = true;
      }
      state.writerAnswered = false;
      renderKanaView();
    });
    const btnFinInfW = document.getElementById("btnWriterFinishInf");
    if (btnFinInfW) btnFinInfW.addEventListener("click", () => {
      state.writerFinished = true;
      renderKanaView();
    });
    const btnWReplay = document.getElementById("btnWriterQuizReplay");
    if (btnWReplay) btnWReplay.addEventListener("click", () => {
      prepareWriterQuizDeck(chars);
      renderKanaView();
    });

    body.querySelectorAll("[data-wscript]").forEach((btn) => btn.addEventListener("click", () => {
      state.writerScript = btn.dataset.wscript;
      state.writerSelectedChars = [];
      const list = getKanaWriterItems(state.writerScript, KANA_DATA, strokes);
      if (list[0]) state.writerChar = list[0].k;
      if (isQuizMode) prepareWriterQuizDeck(list);
      renderKanaView();
    }));
    body.querySelectorAll("[data-wmode]").forEach((btn) => btn.addEventListener("click", () => {
      state.writerMode = btn.dataset.wmode;
      if (state.writerMode === "quiz") prepareWriterQuizDeck(chars);
      renderKanaView();
    }));
    body.querySelectorAll("[data-wgoal]").forEach((btn) => btn.addEventListener("click", () => {
      state.writerGoal = btn.dataset.wgoal;
      prepareWriterQuizDeck(chars);
      renderKanaView();
    }));
    body.querySelectorAll("[data-wloop]").forEach((btn) => btn.addEventListener("click", () => {
      state.writerLoopTarget = sanitizeLoopTarget(btn.dataset.wloop);
      prepareWriterQuizDeck(chars);
      renderKanaView();
    }));
    const wLoopInp = document.getElementById("writerLoopInput");
    if (wLoopInp) wLoopInp.addEventListener("change", () => {
      state.writerLoopTarget = sanitizeLoopTarget(wLoopInp.value);
      prepareWriterQuizDeck(chars);
      renderKanaView();
    });
    body.querySelectorAll("[data-wrow]").forEach((btn) => btn.addEventListener("click", () => {
      const grp = rowGroups[Number(btn.dataset.wrow)];
      if (!grp) return;
      const cur = new Set(state.writerSelectedChars);
      const allIn = grp.chars.every((ch) => cur.has(ch));
      grp.chars.forEach((ch) => (allIn ? cur.delete(ch) : cur.add(ch)));
      state.writerSelectedChars = [...cur];
      prepareWriterQuizDeck(chars);
      renderKanaView();
    }));
    const btnToggleWP = document.getElementById("btnToggleWriterPicker");
    if (btnToggleWP) btnToggleWP.addEventListener("click", () => {
      state.writerShowPicker = !state.writerShowPicker;
      renderKanaView();
    });
    const btnPickAll = document.getElementById("btnWriterPickAll");
    if (btnPickAll) btnPickAll.addEventListener("click", () => {
      state.writerSelectedChars = chars.map((c) => c.k);
      prepareWriterQuizDeck(chars);
      renderKanaView();
    });
    const btnClearPick = document.getElementById("btnWriterClearPick");
    if (btnClearPick) btnClearPick.addEventListener("click", () => {
      state.writerSelectedChars = [];
      prepareWriterQuizDeck(chars);
      renderKanaView();
    });
    body.querySelectorAll("[data-wchar]").forEach((btn) => btn.addEventListener("click", () => {
      const ch = btn.dataset.wchar;
      if (isQuizMode) {
        const cur = new Set(state.writerSelectedChars);
        if (cur.has(ch)) cur.delete(ch);
        else cur.add(ch);
        state.writerSelectedChars = [...cur];
        prepareWriterQuizDeck(chars);
      } else {
        state.writerChar = ch;
      }
      renderKanaView();
    }));
  }

  function renderKanaReadingBody(body) {
    const data = state.lazyKanaTown;
    if (!data) {
      fetchLazyAsset("lazyKanaTown", "./data/kana-town-reading.json", () => {
        if (state.kanaTab === "baca") renderKanaView();
      });
      body.innerHTML = `<section class="grammar-card" style="margin-top:16px;"><p>${esc(state.lazyErrorMsg || "⏳ Memuat 5 Tema Latihan Baca 10 Kalimat...")}</p></section>`;
      return;
    }

    const prof = activeProfile();
    ensureExtendedProfileFields(prof);
    const readings = Array.isArray(data.readings) ? data.readings : [];
    const activeRead = readings.find((r) => r.id === state.readingId) || readings[0];
    if (activeRead) state.readingId = activeRead.id;
    const savedRead = prof.kanaProgress.readingDone || {};
    const fullSpeech = activeRead ? activeRead.sentences.map((s) => s.jp).join("。") : "";

    body.innerHTML = `
      <div class="kotoba-filter-row" style="margin-top:16px;">
        <div class="kotoba-setting-pills">
          ${readings.map((r) => {
            const st = savedRead[r.id];
            const done = st && st.bestPct >= 80;
            return `<button type="button" class="filter-chip ${activeRead && r.id === activeRead.id ? "is-active" : ""}" data-readid="${esc(r.id)}">${esc(r.title)} ${done ? "✓" : ""}</button>`;
          }).join("")}
        </div>
        <div class="kotoba-setting-pills">
          <button type="button" class="pill-btn" id="btnToggleReadView">${state.readingViewMode === "para" ? "📄 Mode Baris (10)" : "📃 Mode Paragraf"}</button>
          <button type="button" class="pill-btn" id="btnToggleReadSpace">${state.readingSpaced ? "Spasi Kata: ON" : "Spasi Kata: OFF"}</button>
          <button type="button" class="pill-btn" id="btnToggleReadHelp">${state.readingHideHelp ? "👁️ Tampilkan Romaji & Arti" : "🙈 Mode Uji Baca Murni"}</button>
          <button type="button" class="btn-primary" data-speak="${esc(fullSpeech)}">🔊 Baca 10 Kalimat</button>
        </div>
      </div>

      ${activeRead ? `
        <section class="grammar-card" style="margin-top:14px;">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:12px;">
            <div>
              <h2 class="grammar-title" style="margin:0;">${esc(activeRead.title)}</h2>
              <p class="grammar-explain" style="margin:4px 0 0;">${esc(activeRead.level || "Kana Dasar")} · 10 Kalimat Murni Hiragana/Katakana</p>
            </div>
            ${savedRead[activeRead.id] ? `<span class="zone-pill zone-green">Skor Baca: ${savedRead[activeRead.id].bestPct}%</span>` : ""}
          </div>

          ${state.readingViewMode === "para" ? `
            <div class="reading-para-box">
              ${activeRead.sentences.map((s) => `<span>${esc(state.readingSpaced ? (s.jpSpaced || s.jp) : s.jp)}</span> `).join("")}
            </div>
            ${!state.readingHideHelp ? `
              <div style="margin-top:12px; display:grid; gap:6px; font-size:13.5px; color:var(--color-ink-muted);">
                ${activeRead.sentences.map((s, idx) => `<div><strong>${idx + 1}.</strong> <span class="romaji">${esc(s.romaji)}</span> — ${esc(s.id)}</div>`).join("")}
              </div>
            ` : ""}
          ` : `
            <div style="display:grid; gap:8px;">
              ${activeRead.sentences.map((s, idx) => `
                <div class="reading-line-card">
                  <div>
                    <div style="font-size:12px; color:var(--color-ink-muted); font-weight:700;">Kalimat ${idx + 1}</div>
                    <div class="jp" style="font-size:19px; font-weight:600; margin:2px 0;">${esc(state.readingSpaced ? (s.jpSpaced || s.jp) : s.jp)}</div>
                    ${!state.readingHideHelp ? `
                      <div class="romaji" style="font-size:13px;">${esc(s.romaji)}</div>
                      <div style="font-size:13.5px; color:var(--color-ink-muted); margin-top:2px;">${esc(s.id)}</div>
                    ` : ""}
                  </div>
                  <button type="button" class="pill-btn" data-speak="${esc(s.jp)}">🔊</button>
                </div>
              `).join("")}
            </div>
          `}
        </section>

        <section class="grammar-card" style="margin-top:14px;">
          <h3 class="grammar-title">📝 Pemahaman Bacaan (${(activeRead.quiz || []).length} Soal)</h3>
          <div style="display:grid; gap:14px;">
            ${(activeRead.quiz || []).map((q, qIdx) => {
              const chosen = state.readingQuizAns[qIdx];
              const sub = state.readingQuizSubmitted;
              return `
                <div style="padding:12px; border:1px solid var(--color-border); border-radius:12px;">
                  <div style="font-weight:700; margin-bottom:8px;">${qIdx + 1}. ${esc(q.prompt)}</div>
                  <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(170px, 1fr)); gap:8px;">
                    ${q.options.map((opt, oIdx) => {
                      const cls = sub ? (oIdx === q.answer ? "is-correct" : chosen === oIdx ? "is-wrong" : "") : (chosen === oIdx ? "is-selected" : "");
                      return `
                        <button type="button" class="quiz-option ${cls}" data-rq="${qIdx}" data-ropt="${oIdx}" ${sub ? "disabled" : ""}>
                          <span class="jp">${esc(opt.jp)}</span>
                          ${!state.readingHideHelp && opt.romaji ? `<span class="romaji" style="display:block; font-size:11.5px;">${esc(opt.romaji)}</span>` : ""}
                        </button>
                      `;
                    }).join("")}
                  </div>
                  ${sub ? `
                    <div class="trap-note" style="margin-top:8px;">
                      <strong>${chosen === q.answer ? "✓ Benar!" : "✕ Belum tepat."}</strong>
                      ${esc(q.quickAnswer || "")} — ${esc(q.explain || "")}
                      ${Array.isArray(q.optionExplains) ? `<ul style="margin:6px 0 0 18px; font-size:12.5px;">${q.optionExplains.map((ex, i) => `<li><strong>${"ABCD"[i]}.</strong> ${esc(ex)}</li>`).join("")}</ul>` : ""}
                    </div>
                  ` : ""}
                </div>
              `;
            }).join("")}
          </div>
          <div style="margin-top:12px; display:flex; gap:10px; flex-wrap:wrap;">
            ${!state.readingQuizSubmitted ? `<button type="button" class="btn-primary" id="btnSubmitReadQuiz">Periksa Jawaban Bacaan</button>` : `<button type="button" class="btn-secondary" id="btnResetReadQuiz">↻ Ulangi Kuis Baca</button>`}
          </div>
        </section>
      ` : ""}
    `;

    body.querySelectorAll("[data-readid]").forEach((btn) => btn.addEventListener("click", () => {
      state.readingId = btn.dataset.readid;
      state.readingQuizAns = {};
      state.readingQuizSubmitted = false;
      renderKanaView();
    }));
    document.getElementById("btnToggleReadView").addEventListener("click", () => {
      state.readingViewMode = state.readingViewMode === "para" ? "lines" : "para";
      renderKanaView();
    });
    document.getElementById("btnToggleReadSpace").addEventListener("click", () => {
      state.readingSpaced = !state.readingSpaced;
      renderKanaView();
    });
    document.getElementById("btnToggleReadHelp").addEventListener("click", () => {
      state.readingHideHelp = !state.readingHideHelp;
      renderKanaView();
    });
    body.querySelectorAll("[data-rq]").forEach((btn) => btn.addEventListener("click", () => {
      state.readingQuizAns[Number(btn.dataset.rq)] = Number(btn.dataset.ropt);
      renderKanaView();
    }));
    const btnSub = document.getElementById("btnSubmitReadQuiz");
    if (btnSub && activeRead) btnSub.addEventListener("click", () => {
      state.readingQuizSubmitted = true;
      const qs = activeRead.quiz || [];
      const correct = qs.filter((q, i) => state.readingQuizAns[i] === q.answer).length;
      const pct = qs.length > 0 ? Math.round((correct / qs.length) * 100) : 100;
      const prev = prof.kanaProgress.readingDone[activeRead.id];
      prof.kanaProgress.readingDone[activeRead.id] = {
        attempts: (prev && prev.attempts ? prev.attempts : 0) + 1,
        bestPct: prev ? Math.max(prev.bestPct || 0, pct) : pct,
        lastPct: pct
      };
      recordProfileHistory(prof, {
        kind: "kana",
        scope: activeRead.id,
        label: `Baca: ${activeRead.title}`,
        correct,
        total: qs.length
      });
      persistProfiles();
      renderKanaView();
    });
    const btnRes = document.getElementById("btnResetReadQuiz");
    if (btnRes) btnRes.addEventListener("click", () => {
      state.readingQuizAns = {};
      state.readingQuizSubmitted = false;
      renderKanaView();
    });
  }

  function renderKanjiKotobaBody(body) {
    const kData = state.lazyKanjiKotoba;
    const kStrokes = state.lazyKanjiStrokes;
    const hasEngine = typeof window !== "undefined" && !!window.HanziWriter;
    if (!kData || !kStrokes || !hasEngine) {
      if (!hasEngine) {
        loadVendorScriptOnce(`./vendor/hanzi-writer.min.js?v=${ASSET_VERSION || "20261205-v43"}`, "HanziWriter")
          .then(() => { if (state.kanaTab === "kanji" && state.lazyKanjiKotoba && state.lazyKanjiStrokes) renderKanaView(); })
          .catch((err) => { state.lazyErrorMsg = err && err.message ? err.message : "Gagal memuat hanzi-writer"; renderKanaView(); });
      }
      if (!kData) {
        fetchLazyAsset("lazyKanjiKotoba", "./data/kanji-kotoba-n5.json", () => {
          if (state.kanaTab === "kanji" && state.lazyKanjiStrokes && typeof window !== "undefined" && window.HanziWriter) renderKanaView();
        });
      }
      if (!kStrokes) {
        fetchLazyAsset("lazyKanjiStrokes", "./data/kanji-strokes-n5.json", () => {
          if (state.kanaTab === "kanji" && state.lazyKanjiKotoba && typeof window !== "undefined" && window.HanziWriter) renderKanaView();
        });
      }
      body.innerHTML = `<section class="grammar-card" style="margin-top:16px;"><p>${esc(state.lazyErrorMsg || "⏳ Memuat Kanji Kotoba Bab 1–25 & dataset goresan (530 Kanji N5)...")}</p></section>`;
      return;
    }

    const prof = activeProfile();
    ensureExtendedProfileFields(prof);
    const catalog = buildCombinedN5KanjiCatalog(KANJI_CORE_DECK, kData);
    const coreCount = catalog.filter((x) => x.priority === "core").length;
    const extraCount = catalog.filter((x) => x.priority === "extra").length;
    const kanjiReadMap = prof.kanaProgress.kanjiRead || {};
    const readMasteredCount = Object.values(kanjiReadMap).filter((x) => x && x.mastered).length;
    const kanjiSum = summarizeKanaProgress(prof);
    const pickedSet = new Set(Array.isArray(state.kanjiSelectedChars) ? state.kanjiSelectedChars : []);

    const subTabsHtml = `
      <div class="kotoba-filter-row" style="margin-top:16px;">
        <div class="kotoba-setting-pills">
          <button type="button" class="filter-chip ${state.kanjiSubMode === "cards" ? "is-active" : ""}" data-kjmode="cards">
            🎴 Kartu &amp; Referensi (${coreCount} Inti + ${extraCount} Opsional)
          </button>
          <button type="button" class="filter-chip ${state.kanjiSubMode === "quiz" ? "is-active" : ""}" data-kjmode="quiz">
            ⚡ Kuis Baca &amp; Arti Kanji
          </button>
          <button type="button" class="filter-chip ${state.kanjiSubMode === "write" ? "is-active" : ""}" data-kjmode="write">
            ✍️ Latihan Goresan (${catalog.length})
          </button>
        </div>
        <div style="display:flex; gap:6px; flex-wrap:wrap;">
          <span class="zone-pill zone-green">Tulis: ${kanjiSum.kanjiMastered}/${kData.totalUniqueKanji || catalog.length}</span>
          <span class="zone-pill zone-neutral">Baca Hafal: ${readMasteredCount}</span>
        </div>
      </div>
    `;

    const bindCommonKanjiMode = () => {
      body.querySelectorAll("[data-kjmode]").forEach((btn) => btn.addEventListener("click", () => {
        state.kanjiSubMode = btn.dataset.kjmode;
        if (state.kanjiSubMode !== "quiz") state.kanjiQuizActive = false;
        renderKanaView();
      }));
    };

    const getFilteredCatalog = () => catalog.filter((it) => {
      if (state.kanjiPriorityFilter === "core" && it.priority !== "core") return false;
      if (state.kanjiPriorityFilter === "extra" && it.priority !== "extra") return false;
      if (state.kanjiBabFilter !== "all") {
        const bNum = Number(state.kanjiBabFilter);
        if (!Array.isArray(it.babs) ? it.bab !== bNum : !it.babs.includes(bNum)) return false;
      }
      if (state.kanjiSearch.trim()) {
        const q = state.kanjiSearch.trim().toLowerCase();
        const hay = `${it.kanji} ${it.on} ${it.kun} ${it.arti} ${it.primaryWord} ${it.primaryReading}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const launchDesktopKanjiQuiz = (poolItems) => {
      const distCatalog = state.kanjiQuizScope === "core" ? catalog.filter((x) => x.priority === "core") : catalog;
      const generated = buildN5KanjiQuizDeck(poolItems, distCatalog, state.kanjiQuizType, state.kanjiQuizCount, {
        distractorMode: state.kanjiQuizDistractorMode,
        answerFormat: state.kanjiQuizFormat
      });
      if (!generated.length) return;
      state.kanjiSubMode = "quiz";
      state.kanjiQuizDeck = generated;
      state.kanjiQuizIdx = 0;
      state.kanjiQuizPicked = null;
      state.kanjiQuizInput = "";
      state.kanjiQuizAnswered = false;
      state.kanjiQuizLastOk = false;
      state.kanjiQuizRetryMap = {};
      state.kanjiQuizWrongItems = [];
      state.kanjiQuizInitialTotal = generated.length;
      state.kanjiQuizFirstTryCorrect = 0;
      state.kanjiQuizLastRetryMsg = "";
      state.kanjiQuizGraduatedCount = 0;
      state.kanjiQuizCorrect = 0;
      state.kanjiQuizActive = true;
      renderKanaView();
    };

    if (state.kanjiSubMode === "cards") {
      const filtered = getFilteredCatalog();
      body.innerHTML = `
        ${subTabsHtml}
        <section class="grammar-card" style="margin-top:12px;">
          <div class="kotoba-filter-row" style="margin-top:0;">
            <div class="kotoba-setting-pills">
              <button type="button" class="filter-chip ${state.kanjiPriorityFilter === "core" ? "is-active" : ""}" data-kjprio="core">
                🎯 Inti JLPT N5 (${coreCount})
              </button>
              <button type="button" class="filter-chip ${state.kanjiPriorityFilter === "extra" ? "is-active" : ""}" data-kjprio="extra">
                📚 Referensi Opsional · Non-Prioritas N5 (${extraCount} · Bantu N4)
              </button>
              <button type="button" class="filter-chip ${state.kanjiPriorityFilter === "all" ? "is-active" : ""}" data-kjprio="all">
                🌐 Semua (${catalog.length})
              </button>
            </div>
            <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
              <select class="select-input" id="selKanjiBabFilter" aria-label="Filter Bab Kanji">
                <option value="all" ${state.kanjiBabFilter === "all" ? "selected" : ""}>Semua Bab (1–25)</option>
                ${Array.from({ length: 25 }, (_, i) => i + 1).map((n) => `<option value="${n}" ${String(state.kanjiBabFilter) === String(n) ? "selected" : ""}>Bab ${n}</option>`).join("")}
              </select>
              <input type="text" class="text-input" id="inpKanjiSearch" placeholder="Cari kanji / arti / bacaan..." value="${esc(state.kanjiSearch)}" style="min-width:190px;">
            </div>
          </div>

          <div class="kanji-pick-tray">
            <span>
              <strong>Pilihan Kuis Manual:</strong> ${pickedSet.size} kanji dipilih
              ${pickedSet.size > 0 ? `(${Array.from(pickedSet).slice(0, 12).join(" ")}${pickedSet.size > 12 ? "…" : ""})` : "— centang kanji di bawah (termasuk Referensi Non-Prioritas N5) bila ingin diuji khusus"}
            </span>
            <div style="display:flex; gap:6px; flex-wrap:wrap;">
              ${pickedSet.size > 0 ? `<button type="button" class="btn-primary" id="btnKanjiStartCustomQuiz">⚡ Uji ${pickedSet.size} Kanji Terpilih</button>` : ""}
              ${filtered.length > 0 ? `<button type="button" class="btn-secondary" id="btnKanjiStartFilteredQuiz">🎯 Uji Filter Ini (${filtered.length})</button>` : ""}
              ${pickedSet.size > 0 ? `<button type="button" class="pill-btn" id="btnKanjiClearPick">✕ Bersihkan</button>` : ""}
            </div>
          </div>

          <div class="kanji-deck-grid">
            ${filtered.length === 0 ? `<p style="margin:8px 0;">Tidak ada Kanji yang cocok dengan filter ini.</p>` : filtered.map((it) => {
              const isPicked = pickedSet.has(it.kanji);
              const isReadDone = kanjiReadMap[it.kanji] && kanjiReadMap[it.kanji].mastered;
              return `
                <article class="kanji-deck-card ${isPicked ? "is-picked" : ""}">
                  <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">
                    <div style="display:flex; gap:10px; align-items:center;">
                      <span class="jp" style="font-size:32px; font-weight:800; line-height:1;">${esc(it.kanji)}</span>
                      <div>
                        <div style="display:flex; gap:4px; flex-wrap:wrap;">
                          <span class="zone-pill ${it.priority === "core" ? "zone-green" : "zone-amber"}">${it.priority === "core" ? "🎯 Inti N5" : "📚 Referensi Opsional"}</span>
                          <span class="zone-pill zone-neutral">Bab ${it.bab}</span>
                          ${isReadDone ? `<span class="zone-pill zone-green">✓ Hafal</span>` : ""}
                        </div>
                        <div style="font-size:13.5px; font-weight:700; margin-top:4px;">${esc(it.arti)}</div>
                      </div>
                    </div>
                    <button type="button" class="pill-btn" data-speak="${esc(it.primaryReading || it.kanji)}">🔊</button>
                  </div>

                  <div style="font-size:12.5px; color:var(--color-ink-muted);">
                    ${it.priority === "core"
                      ? `<strong>On:</strong> <span class="jp">${esc(it.on || "—")}</span> · <strong>Kun:</strong> <span class="jp">${esc(it.kun || "—")}</span>`
                      : `<strong>Bacaan Utama:</strong> <span class="jp">${esc(it.primaryWord)} (${esc(it.primaryReading)})</span>`
                    }
                  </div>

                  ${(it.examples || []).slice(0, 2).map((ex) => `
                    <div style="font-size:12.5px; display:flex; justify-content:space-between; gap:6px; align-items:center; background:var(--color-paper); padding:4px 8px; border-radius:8px;">
                      <span><strong class="jp">${formatJpHtml(ex.jp)}</strong> · ${esc(ex.romaji || "")} = ${esc(ex.arti || "")}</span>
                      <button type="button" class="pill-btn" style="padding:2px 6px; font-size:11px;" data-speak="${esc(ex.jp || ex.kana || "")}">🔊</button>
                    </div>
                  `).join("")}

                  <div style="display:flex; gap:6px; margin-top:auto; padding-top:4px;">
                    <button type="button" class="pill-btn ${isPicked ? "pill-btn-accent" : ""}" style="flex:1;" data-kjpick="${esc(it.kanji)}">
                      ${isPicked ? "✓ Dipilih untuk Kuis" : "+ Pilih Kuis"}
                    </button>
                    <button type="button" class="pill-btn" data-kjwrite="${esc(it.kanji)}">✍️ Goresan</button>
                  </div>
                </article>
              `;
            }).join("")}
          </div>
        </section>
      `;

      bindCommonKanjiMode();
    body.querySelectorAll("[data-kjwmode]").forEach((btn) => btn.addEventListener("click", () => {
      state.kanjiWriteMode = btn.dataset.kjwmode;
      renderKanaView();
    }));
      body.querySelectorAll("[data-kjprio]").forEach((btn) => btn.addEventListener("click", () => {
        state.kanjiPriorityFilter = btn.dataset.kjprio;
        renderKanaView();
      }));
      const selBab = document.getElementById("selKanjiBabFilter");
      if (selBab) selBab.addEventListener("change", () => {
        state.kanjiBabFilter = selBab.value;
        renderKanaView();
      });
      const inpS = document.getElementById("inpKanjiSearch");
      if (inpS) inpS.addEventListener("input", () => {
        state.kanjiSearch = inpS.value;
        renderKanaView();
      });
      body.querySelectorAll("[data-kjpick]").forEach((btn) => btn.addEventListener("click", () => {
        const ch = btn.dataset.kjpick;
        const cur = new Set(Array.isArray(state.kanjiSelectedChars) ? state.kanjiSelectedChars : []);
        if (cur.has(ch)) cur.delete(ch);
        else cur.add(ch);
        state.kanjiSelectedChars = Array.from(cur);
        renderKanaView();
      }));
      body.querySelectorAll("[data-kjwrite]").forEach((btn) => btn.addEventListener("click", () => {
        const ch = btn.dataset.kjwrite;
        const entry = catalog.find((x) => x.kanji === ch);
        if (entry && entry.priority === "core") {
          state.kanjiWriteMode = "core_playlist";
          state.kanjiCoreBabFilter = state.kanjiBabFilter !== "all" ? String(state.kanjiBabFilter) : "all";
        } else {
          state.kanjiWriteMode = "per_bab";
          if (entry) {
            state.kanjiBab = entry.bab || 1;
            const bWords = (kData.byBab && kData.byBab[String(state.kanjiBab)]) || [];
            const matchW = bWords.find((w) => Array.isArray(w.chars) && w.chars.includes(ch));
            if (matchW) state.kanjiWordId = matchW.id;
          }
        }
        state.kanjiChar = ch;
        state.kanjiSubMode = "write";
        renderKanaView();
      }));
      const btnCustomQ = document.getElementById("btnKanjiStartCustomQuiz");
      if (btnCustomQ) btnCustomQ.addEventListener("click", () => {
        state.kanjiQuizScope = "custom";
        state.kanjiQuizBabFilter = "all";
        launchDesktopKanjiQuiz(catalog.filter((it) => pickedSet.has(it.kanji)));
      });
      const btnFiltQ = document.getElementById("btnKanjiStartFilteredQuiz");
      if (btnFiltQ) btnFiltQ.addEventListener("click", () => {
        state.kanjiQuizScope = state.kanjiPriorityFilter;
        state.kanjiQuizBabFilter = state.kanjiBabFilter || "all";
        launchDesktopKanjiQuiz(filtered);
      });
      const btnClr = document.getElementById("btnKanjiClearPick");
      if (btnClr) btnClr.addEventListener("click", () => {
        state.kanjiSelectedChars = [];
        renderKanaView();
      });
      return;
    }

    if (state.kanjiSubMode === "quiz") {
      if (!state.kanjiQuizActive) {
        const scopeItems = filterN5KanjiQuizPool(catalog, {
          scope: state.kanjiQuizScope,
          babFilter: state.kanjiQuizBabFilter,
          selectedChars: state.kanjiSelectedChars
        });
        const customBrowsePool = getFilteredCatalog();

        body.innerHTML = `
          ${subTabsHtml}
          <section class="grammar-card" style="margin-top:12px;">
            <h2 class="study-section-title" style="margin:0 0 8px;">⚡ Konfigurasi Kuis Baca &amp; Arti Kanji N5</h2>
            <p class="section-sub" style="margin:0 0 12px;">
              Uji <strong>${coreCount} Kanji Inti JLPT N5</strong> (opsi ramah/mudah) atau pilih <strong>Per-Bab 1–25</strong> agar soal hanya keluar dari bab yang dipilih.
            </p>

            <div style="display:flex; flex-direction:column; gap:10px;">
              <div>
                <div style="font-size:12.5px; font-weight:700; margin-bottom:6px;">1. Sumber Pool Kanji:</div>
                <div class="kotoba-setting-pills">
                  <button type="button" class="filter-chip ${state.kanjiQuizScope === "core" ? "is-active" : ""}" data-kjscope="core">🎯 Inti JLPT N5 · Mudah (${coreCount})</button>
                  <button type="button" class="filter-chip ${state.kanjiQuizScope === "extra" ? "is-active" : ""}" data-kjscope="extra">📚 Referensi Non-Prioritas (${extraCount})</button>
                  <button type="button" class="filter-chip ${state.kanjiQuizScope === "all" ? "is-active" : ""}" data-kjscope="all">🌐 Semua (${catalog.length})</button>
                  <button type="button" class="filter-chip ${state.kanjiQuizScope === "custom" ? "is-active" : ""}" data-kjscope="custom">✅ Pilihan Manual (${pickedSet.size})</button>
                </div>
              </div>

              <div>
                <div style="font-size:12.5px; font-weight:700; margin-bottom:6px;">2. Filter Bab (Wajib Per-Bab jika dipilih):</div>
                <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
                  <select class="select-input" id="selKanjiQuizBab" aria-label="Filter Bab Kuis Kanji">
                    <option value="all" ${state.kanjiQuizBabFilter === "all" ? "selected" : ""}>Semua Bab (1–25)</option>
                    ${Array.from({ length: 25 }, (_, i) => i + 1).map((n) => {
                      const babCnt = filterN5KanjiQuizPool(catalog, {
                        scope: state.kanjiQuizScope,
                        babFilter: String(n),
                        selectedChars: state.kanjiSelectedChars
                      }).length;
                      return `<option value="${n}" ${String(state.kanjiQuizBabFilter) === String(n) ? "selected" : ""}>Bab ${n} (${babCnt} Kanji)</option>`;
                    }).join("")}
                  </select>
                  ${state.kanjiQuizScope === "core" && state.kanjiQuizBabFilter !== "all" && scopeItems.length === 0 ? `
                    <span class="zone-pill zone-amber">Bab ${esc(state.kanjiQuizBabFilter)} tidak memiliki Kanji Inti (Core). Pilih "Semua" untuk kanji referensi bab ini, atau pilih "Semua Bab".</span>
                  ` : ""}
                </div>
              </div>

              ${state.kanjiQuizScope === "custom" ? `
                <div class="kanji-pick-tray" style="flex-direction:column; align-items:stretch;">
                  <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
                    <strong>Centang Kanji yang Ingin Diuji (${pickedSet.size} dipilih):</strong>
                    <div class="kotoba-setting-pills">
                      <button type="button" class="pill-btn ${state.kanjiPriorityFilter === "core" ? "pill-btn-accent" : ""}" data-kjprio="core">Inti (${coreCount})</button>
                      <button type="button" class="pill-btn ${state.kanjiPriorityFilter === "extra" ? "pill-btn-accent" : ""}" data-kjprio="extra">Referensi (${extraCount})</button>
                      <button type="button" class="pill-btn ${state.kanjiPriorityFilter === "all" ? "pill-btn-accent" : ""}" data-kjprio="all">Semua</button>
                      ${pickedSet.size > 0 ? `<button type="button" class="pill-btn" id="btnKanjiQuizClearPick">✕ Bersihkan</button>` : ""}
                    </div>
                  </div>
                  <div class="town-char-chips" style="max-height:190px; overflow:auto; padding:4px 0;">
                    ${customBrowsePool.map((it) => `
                      <button type="button" class="town-char-chip ${pickedSet.has(it.kanji) ? "is-picked" : ""}" data-kjpick="${esc(it.kanji)}" title="${esc(it.arti)} (${it.priorityLabel})">
                        ${esc(it.kanji)}
                      </button>
                    `).join("")}
                  </div>
                </div>
              ` : ""}

              <div>
                <div style="font-size:12.5px; font-weight:700; margin-bottom:6px;">3. Sumber Opsi &amp; Format Jawab:</div>
                <div class="kotoba-setting-pills" style="margin-bottom:6px;">
                  <button type="button" class="filter-chip ${state.kanjiQuizDistractorMode === "pool_first" ? "is-active" : ""}" data-kjdist="pool_first">🎯 Dari Pilihan (Ketat · ${scopeItems.length} Kanji)</button>
                  <button type="button" class="filter-chip ${state.kanjiQuizDistractorMode === "catalog" ? "is-active" : ""}" data-kjdist="catalog">🌐 Acak Katalog Luas</button>
                </div>
                <div class="kotoba-setting-pills">
                  <button type="button" class="filter-chip ${state.kanjiQuizFormat === "mcq" ? "is-active" : ""}" data-kjfmt="mcq">🔤 ABCD</button>
                  <button type="button" class="filter-chip ${state.kanjiQuizFormat === "input" ? "is-active" : ""}" data-kjfmt="input">⌨️ Isian Murni</button>
                  <button type="button" class="filter-chip ${state.kanjiQuizFormat === "mix" ? "is-active" : ""}" data-kjfmt="mix">🔀 Campur</button>
                  <button type="button" class="filter-chip ${state.kanjiQuizRetryWrong ? "chip-amber is-active" : ""}" id="btnKanjiRetryToggle">
                    🔁 Ulangi Salah (2× Benar): ${state.kanjiQuizRetryWrong ? "ON" : "OFF"}
                  </button>
                </div>
              </div>

              <div>
                <div style="font-size:12.5px; font-weight:700; margin-bottom:6px;">4. Tipe Pertanyaan:</div>
                <div class="kotoba-setting-pills">
                  <button type="button" class="filter-chip ${state.kanjiQuizType === "mix" ? "is-active" : ""}" data-kjtype="mix">🔀 Campur</button>
                  <button type="button" class="filter-chip ${state.kanjiQuizType === "read" ? "is-active" : ""}" data-kjtype="read">🗣️ Baca Kanji (On/Kun)</button>
                  <button type="button" class="filter-chip ${state.kanjiQuizType === "meaning" ? "is-active" : ""}" data-kjtype="meaning">📖 Arti Kanji</button>
                  <button type="button" class="filter-chip ${state.kanjiQuizType === "jukugo" ? "is-active" : ""}" data-kjtype="jukugo">🧩 Baca Kata / Jukugo</button>
                </div>
              </div>

              <div>
                <div style="font-size:12.5px; font-weight:700; margin-bottom:6px;">5. Jumlah Soal (Pool Aktif: ${scopeItems.length} Kanji):</div>
                <div class="kotoba-setting-pills">
                  <button type="button" class="filter-chip ${state.kanjiQuizCount === "10" ? "is-active" : ""}" data-kjcnt="10">10 Soal</button>
                  <button type="button" class="filter-chip ${state.kanjiQuizCount === "20" ? "is-active" : ""}" data-kjcnt="20">20 Soal</button>
                  <button type="button" class="filter-chip ${state.kanjiQuizCount === "all" ? "is-active" : ""}" data-kjcnt="all">Semua (${scopeItems.length})</button>
                </div>
              </div>

              <div>
                <button type="button" class="btn-primary" id="btnKanjiQuizLaunch" ${scopeItems.length === 0 ? "disabled" : ""}>
                  🚀 Mulai Kuis Kanji (${scopeItems.length === 0 ? "Pilih Minimal 1 Kanji" : `${state.kanjiQuizCount === "all" ? scopeItems.length : Math.min(Number(state.kanjiQuizCount), scopeItems.length)} Soal`})
                </button>
              </div>
            </div>
          </section>
        `;

        bindCommonKanjiMode();
    body.querySelectorAll("[data-kjwmode]").forEach((btn) => btn.addEventListener("click", () => {
      state.kanjiWriteMode = btn.dataset.kjwmode;
      renderKanaView();
    }));
        body.querySelectorAll("[data-kjscope]").forEach((btn) => btn.addEventListener("click", () => {
          state.kanjiQuizScope = btn.dataset.kjscope;
          renderKanaView();
        }));
        const selQBab = document.getElementById("selKanjiQuizBab");
        if (selQBab) selQBab.addEventListener("change", () => {
          state.kanjiQuizBabFilter = selQBab.value;
          renderKanaView();
        });
        body.querySelectorAll("[data-kjprio]").forEach((btn) => btn.addEventListener("click", () => {
          state.kanjiPriorityFilter = btn.dataset.kjprio;
          renderKanaView();
        }));
        body.querySelectorAll("[data-kjpick]").forEach((btn) => btn.addEventListener("click", () => {
          const ch = btn.dataset.kjpick;
          const cur = new Set(Array.isArray(state.kanjiSelectedChars) ? state.kanjiSelectedChars : []);
          if (cur.has(ch)) cur.delete(ch);
          else cur.add(ch);
          state.kanjiSelectedChars = Array.from(cur);
          renderKanaView();
        }));
        const btnQClr = document.getElementById("btnKanjiQuizClearPick");
        if (btnQClr) btnQClr.addEventListener("click", () => { state.kanjiSelectedChars = []; renderKanaView(); });
        body.querySelectorAll("[data-kjdist]").forEach((btn) => btn.addEventListener("click", () => {
          state.kanjiQuizDistractorMode = btn.dataset.kjdist;
          renderKanaView();
        }));
        body.querySelectorAll("[data-kjfmt]").forEach((btn) => btn.addEventListener("click", () => {
          state.kanjiQuizFormat = btn.dataset.kjfmt;
          renderKanaView();
        }));
        const btnKjRetry = document.getElementById("btnKanjiRetryToggle");
        if (btnKjRetry) btnKjRetry.addEventListener("click", () => {
          state.kanjiQuizRetryWrong = !state.kanjiQuizRetryWrong;
          renderKanaView();
        });
        body.querySelectorAll("[data-kjtype]").forEach((btn) => btn.addEventListener("click", () => {
          state.kanjiQuizType = btn.dataset.kjtype;
          renderKanaView();
        }));
        body.querySelectorAll("[data-kjcnt]").forEach((btn) => btn.addEventListener("click", () => {
          state.kanjiQuizCount = btn.dataset.kjcnt;
          renderKanaView();
        }));
        document.getElementById("btnKanjiQuizLaunch").addEventListener("click", () => launchDesktopKanjiQuiz(scopeItems));
        return;
      }

      const deck = state.kanjiQuizDeck || [];
      const total = deck.length;
      if (state.kanjiQuizIdx >= total) {
        const initTotal = Math.max(1, state.kanjiQuizInitialTotal || total);
        const firstTry = state.kanjiQuizFirstTryCorrect || 0;
        const pct = Math.round((firstTry / initTotal) * 100);
        body.innerHTML = `
          ${subTabsHtml}
          <div class="result-card" style="margin-top:12px;">
            <p class="eyebrow">HASIL KUIS BACA &amp; ARTI KANJI</p>
            <div class="result-score">${firstTry} / ${initTotal} (${pct}%)</div>
            <p class="result-msg">
              Skor Percobaan Pertama: <strong>${firstTry}/${initTotal}</strong>${state.kanjiQuizGraduatedCount > 0 ? ` · <strong>${state.kanjiQuizGraduatedCount}</strong> kanji yang sempat salah berhasil matang (2× benar beruntun)!` : ""}. Progres dicatat ke profil &amp; Statistik.
            </p>
            <div class="result-actions">
              ${state.kanjiQuizWrongItems.length > 0 ? `<button type="button" class="btn-primary" id="btnKanjiQuizRetryWrong">🔁 Latih Ulang ${state.kanjiQuizWrongItems.length} Kanji Salah</button>` : ""}
              <button type="button" class="${state.kanjiQuizWrongItems.length > 0 ? "btn-secondary" : "btn-primary"}" id="btnKanjiQuizAgain">🔄 Kuis Ulang</button>
              <button type="button" class="btn-secondary" id="btnKanjiQuizBackCfg">⚙️ Ubah Pool / Pengaturan</button>
            </div>
          </div>
        `;
        bindCommonKanjiMode();
        body.querySelectorAll("[data-kjwmode]").forEach((btn) => btn.addEventListener("click", () => {
          state.kanjiWriteMode = btn.dataset.kjwmode;
          renderKanaView();
        }));
        const btnKjRW = document.getElementById("btnKanjiQuizRetryWrong");
        if (btnKjRW) btnKjRW.addEventListener("click", () => {
          const wrongPool = state.kanjiQuizWrongItems.slice();
          if (!wrongPool.length) return;
          launchDesktopKanjiQuiz(wrongPool);
        });
        document.getElementById("btnKanjiQuizAgain").addEventListener("click", () => {
          state.kanjiQuizActive = false;
          const pool = filterN5KanjiQuizPool(catalog, {
            scope: state.kanjiQuizScope,
            babFilter: state.kanjiQuizBabFilter,
            selectedChars: state.kanjiSelectedChars
          });
          launchDesktopKanjiQuiz(pool.length > 0 ? pool : catalog);
        });
        document.getElementById("btnKanjiQuizBackCfg").addEventListener("click", () => {
          state.kanjiQuizActive = false;
          renderKanaView();
        });
        return;
      }

      const q = deck[state.kanjiQuizIdx];
      const answered = Boolean(state.kanjiQuizAnswered);
      const isOk = answered && Boolean(state.kanjiQuizLastOk);
      const isInputQ = q.qFormat === "input";
      const inputPlaceholder = q.qType === "meaning"
        ? "Ketik arti bahasa Indonesia..."
        : "Ketik bacaan Hiragana / Romaji...";

      body.innerHTML = `
        ${subTabsHtml}
        <article class="quiz-card" style="margin-top:12px;">
          <div class="quiz-progress-row">
            <span>Soal ${state.kanjiQuizIdx + 1} / ${total} · Skor Awal: ${state.kanjiQuizFirstTryCorrect}/${state.kanjiQuizInitialTotal || total}</span>
            <div style="display:flex; gap:6px; align-items:center; flex-wrap:wrap;">
              ${q._retryConfirm ? `<span class="zone-pill zone-green">🔁 Konfirmasi Matang (2/2)</span>` : q._requeued ? `<span class="zone-pill zone-amber">🔁 Diulang (Salah)</span>` : ""}
              <span class="zone-pill ${q.priority === "core" ? "zone-green" : "zone-amber"}">${esc(q.priorityLabel)}</span>
              <button type="button" class="pill-btn" id="btnKanjiQuizExit">← Kembali</button>
            </div>
          </div>
          <div style="text-align:center; padding:18px 8px;">
            <div class="jp" style="font-size:48px; font-weight:800; line-height:1.15;">${esc(q.promptJp)}</div>
            <p class="section-sub" style="margin:6px 0 0;">${esc(q.promptSub)}</p>
            ${answered ? `<button type="button" class="pill-btn" style="margin-top:8px;" data-speak="${esc(q.speakText || q.kanji)}">🔊 Dengarkan</button>` : ""}
          </div>
          ${isInputQ ? `
            <form id="kanjiQuizInputForm" style="display:flex; gap:8px; flex-wrap:wrap; margin-top:8px;">
              <input type="text" id="kanjiQuizTextInput" class="search-input" style="flex:1; min-width:200px;" placeholder="${esc(inputPlaceholder)}" value="${esc(state.kanjiQuizInput)}" ${answered ? "disabled" : ""} autocomplete="off" />
              <button type="submit" class="btn-primary" ${answered ? "disabled" : ""}>Cek Jawaban</button>
            </form>
          ` : `
            <div class="options-grid">
              ${(q.options || []).map((opt, oi) => {
                let cls = "option-btn";
                if (answered) {
                  if (oi === q.answer) cls += " is-correct";
                  else if (oi === state.kanjiQuizPicked) cls += " is-wrong";
                }
                return `<button type="button" class="${cls}" data-kjqopt="${oi}" ${answered ? "disabled" : ""}><span class="opt-letter">${"ABCD"[oi] || oi + 1}</span><span class="jp">${esc(opt)}</span></button>`;
              }).join("")}
            </div>
          `}
          ${answered ? `
            <div class="feedback-banner ${isOk ? "is-ok" : "is-bad"}" style="margin-top:12px;">
              ${isOk ? "✓ Tepat!" : `✕ Kurang tepat · Jawaban: ${esc(q.displayAnswer || (q.options && q.options[q.answer]) || "")}`}
            </div>
            <div class="quick-answer-box" style="margin-top:8px;">💡 ${esc(q.explain)}</div>
            ${state.kanjiQuizLastRetryMsg ? `<div style="margin-top:8px; font-size:12.5px; font-weight:700;">${esc(state.kanjiQuizLastRetryMsg)}</div>` : ""}
            <div style="margin-top:12px; display:flex; justify-content:flex-end;">
              <button type="button" class="btn-primary" id="btnKanjiQuizNext">${state.kanjiQuizIdx + 1 < total ? "Soal Berikutnya →" : "Lihat Hasil →"}</button>
            </div>
          ` : ""}
        </article>
      `;

      bindCommonKanjiMode();
      body.querySelectorAll("[data-kjwmode]").forEach((btn) => btn.addEventListener("click", () => {
        state.kanjiWriteMode = btn.dataset.kjwmode;
        renderKanaView();
      }));
      document.getElementById("btnKanjiQuizExit").addEventListener("click", () => {
        state.kanjiQuizActive = false;
        renderKanaView();
      });

      const submitDesktopKanjiAnswer = (ok, pickedIdxOrNull) => {
        if (state.kanjiQuizAnswered) return;
        state.kanjiQuizAnswered = true;
        state.kanjiQuizLastOk = Boolean(ok);
        state.kanjiQuizPicked = pickedIdxOrNull;
        state.kanjiQuizLastRetryMsg = "";
        if (ok) {
          state.kanjiQuizCorrect += 1;
          if (!q._requeued) state.kanjiQuizFirstTryCorrect += 1;
        } else {
          const origItem = catalog.find((x) => x.kanji === q.kanji);
          if (origItem && !state.kanjiQuizWrongItems.some((w) => w.kanji === origItem.kanji)) {
            state.kanjiQuizWrongItems.push(origItem);
          }
        }
        recordKanjiReadProgress(prof, q.kanji, Boolean(ok));
        if (state.kanjiQuizRetryWrong) {
          const retryRes = evaluateMasteryRetry(state.kanjiQuizRetryMap, q.itemKey || q.kanji, Boolean(ok), { needClean: 2, maxRequeues: 5 });
          if (retryRes.shouldRequeue) {
            queueRequeueItem(state.kanjiQuizDeck, state.kanjiQuizIdx, { ...q, _retryConfirm: retryRes.stage === "confirm_retry" }, retryRes.gap);
            state.kanjiQuizLastRetryMsg = retryRes.stage === "wrong_retry"
              ? "🔁 Kanji ini akan muncul lagi sampai 2× benar beruntun biar matang!"
              : `✓ Lolos ${retryRes.cleanCount}/${retryRes.needClean} — muncul 1× lagi untuk konfirmasi matang!`;
          } else if (retryRes.stage === "graduated") {
            state.kanjiQuizGraduatedCount += 1;
            state.kanjiQuizLastRetryMsg = "🌟 Matang! Berhasil 2× benar beruntun.";
          }
        }
        if (state.kanjiQuizIdx + 1 >= state.kanjiQuizDeck.length) {
          const babLbl = state.kanjiQuizBabFilter !== "all" ? ` · Bab ${state.kanjiQuizBabFilter}` : "";
          recordProfileHistory(prof, {
            kind: "kanji_read",
            scope: state.kanjiQuizScope,
            label: `Kuis Kanji (${state.kanjiQuizScope === "extra" ? "Referensi" : state.kanjiQuizScope === "custom" ? "Pilihan" : "Inti"}${babLbl})`,
            correct: state.kanjiQuizFirstTryCorrect,
            total: Math.max(1, state.kanjiQuizInitialTotal || total)
          });
        }
        persistProfiles();
        renderKanaView();
      };

      const kjForm = document.getElementById("kanjiQuizInputForm");
      if (kjForm) {
        kjForm.addEventListener("submit", (e) => {
          e.preventDefault();
          const inp = document.getElementById("kanjiQuizTextInput");
          const val = inp ? inp.value : "";
          state.kanjiQuizInput = val;
          submitDesktopKanjiAnswer(isN5KanjiQuizInputCorrect(q, val), null);
        });
      }
      body.querySelectorAll("[data-kjqopt]").forEach((btn) => btn.addEventListener("click", () => {
        const pick = Number(btn.dataset.kjqopt);
        submitDesktopKanjiAnswer(pick === q.answer, pick);
      }));
      const btnNext = document.getElementById("btnKanjiQuizNext");
      if (btnNext) btnNext.addEventListener("click", () => {
        state.kanjiQuizIdx += 1;
        state.kanjiQuizPicked = null;
        state.kanjiQuizInput = "";
        state.kanjiQuizAnswered = false;
        state.kanjiQuizLastOk = false;
        state.kanjiQuizLastRetryMsg = "";
        renderKanaView();
      });
      return;
    }

    const masteredKanji = prof.kanaProgress.writtenKanji || {};
    const writeModeBar = `
      ${subTabsHtml}
      <div class="kotoba-filter-row" style="margin-top:12px;">
        <div class="kotoba-setting-pills">
          <button type="button" class="filter-chip ${state.kanjiWriteMode === "core_playlist" ? "is-active" : ""}" data-kjwmode="core_playlist">🎯 Core Playlist (${coreCount} Inti N5)</button>
          <button type="button" class="filter-chip ${state.kanjiWriteMode === "per_bab" ? "is-active" : ""}" data-kjwmode="per_bab">📚 Per-Bab (Semua Kosakata)</button>
        </div>
        <span class="zone-pill zone-green">Kanji Dikuasai: ${kanjiSum.kanjiMastered} / ${kData.totalUniqueKanji || 530}</span>
      </div>
    `;

    if (state.kanjiWriteMode === "core_playlist") {
      const playlist = buildCoreKanjiWritePlaylist(catalog, state.kanjiCoreBabFilter, kStrokes);
      let activeItem = playlist.find((x) => x.kanji === state.kanjiChar) || playlist[0] || null;
      if (activeItem) state.kanjiChar = activeItem.kanji;
      const activeIdx = activeItem ? playlist.findIndex((x) => x.kanji === activeItem.kanji) : -1;

      body.innerHTML = `
        ${writeModeBar}
        <div class="kotoba-filter-row" style="margin-top:8px;">
          <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
            <label for="selKanjiCoreBab" style="font-size:12.5px; font-weight:700;">Filter Core Playlist:</label>
            <select class="select-input" id="selKanjiCoreBab">
              <option value="all" ${state.kanjiCoreBabFilter === "all" ? "selected" : ""}>Semua Core (${buildCoreKanjiWritePlaylist(catalog, "all", kStrokes).length} Kanji)</option>
              ${Array.from({ length: 25 }, (_, i) => i + 1).map((n) => {
                const cnt = buildCoreKanjiWritePlaylist(catalog, String(n), kStrokes).length;
                return `<option value="${n}" ${String(state.kanjiCoreBabFilter) === String(n) ? "selected" : ""}>Bab ${n} (${cnt} Core)</option>`;
              }).join("")}
            </select>
            <label style="display:inline-flex; align-items:center; gap:5px; font-size:12.5px; font-weight:600; cursor:pointer;">
              <input type="checkbox" id="chkKanjiCoreAutoNext" ${state.kanjiCoreAutoNext ? "checked" : ""}> Auto-lanjut setelah lulus
            </label>
          </div>
          <span class="zone-pill zone-neutral">Hanya Kanji Inti JLPT N5 (0 Extra)</span>
        </div>

        ${activeItem ? `
          <div class="writer-layout">
            <div class="writer-panel">
              <div style="text-align:center;">
                <span class="zone-pill zone-green">Playlist #${activeIdx + 1} / ${playlist.length} · Bab ${activeItem.bab}</span>
                <div class="jp" style="font-size:32px; font-weight:800; margin-top:4px;">${esc(activeItem.kanji)}</div>
                <div style="font-size:13px; color:var(--color-ink-muted);">
                  On: <span class="jp">${esc(activeItem.on || "—")}</span> · Kun: <span class="jp">${esc(activeItem.kun || "—")}</span>
                </div>
                <div style="font-size:13.5px; font-weight:700; margin-top:2px;">${esc(activeItem.arti)}</div>
                ${activeItem.primaryWord ? `<div style="font-size:12.5px; color:var(--color-ink-muted);">Contoh: <span class="jp">${esc(activeItem.primaryWord)}</span> (${esc(activeItem.primaryReading || "")})</div>` : ""}
              </div>
              <div class="writer-stage" id="kanjiWriterStage" aria-label="Area tulis Kanji Core Playlist"></div>
              <div style="display:flex; flex-wrap:wrap; gap:6px; justify-content:center;">
                <button type="button" class="pill-btn" id="btnCoreKjPrev" ${activeIdx <= 0 ? "disabled" : ""}>← Sebelumnya</button>
                <button type="button" class="btn-secondary" id="btnKanjiAnimate">▶️ Contoh</button>
                <button type="button" class="btn-primary" id="btnKanjiQuiz">✍️ Koreksi</button>
                <button type="button" class="pill-btn" id="btnKanjiOutline">${state.kanjiOutline ? "👁️ Sembunyikan" : "👁️ Panduan"}</button>
                <button type="button" class="pill-btn" data-speak="${esc(activeItem.primaryReading || activeItem.kanji)}">🔊</button>
                <button type="button" class="pill-btn" id="btnCoreKjNext" ${activeIdx >= playlist.length - 1 ? "disabled" : ""}>Berikutnya →</button>
              </div>
              <p id="kanjiWriterStatus" style="font-size:13px; text-align:center; color:var(--color-ink-muted); margin:0;">${esc(state.kanjiWriterMsg)}</p>
            </div>

            <div class="grammar-card" style="margin:0;">
              <h3 class="grammar-title" style="margin-bottom:4px;">Daftar 🎯 Core Playlist (${playlist.length} Kanji)</h3>
              <p class="grammar-explain" style="margin-top:0;"> playlist ini dikunci hanya menampilkan Kanji Core JLPT N5. Klik huruf untuk langsung berlatih.</p>
              <div class="writer-char-picker" style="gap:6px;">
                ${playlist.map((it, idx) => {
                  const done = masteredKanji[it.kanji] && masteredKanji[it.kanji].mastered;
                  const isCur = idx === activeIdx;
                  return `<button type="button" class="writer-char-btn ${isCur ? "is-active" : ""} ${done ? "is-mastered" : ""}" style="min-width:44px; min-height:44px;" data-corechar="${esc(it.kanji)}" title="Bab ${it.bab}: ${esc(it.arti)}">${esc(it.kanji)}${done ? "✓" : ""}</button>`;
                }).join("")}
              </div>
            </div>
          </div>
        ` : `
          <section class="grammar-card" style="margin-top:14px;">
            <p style="margin:0 0 10px;">Bab ${esc(state.kanjiCoreBabFilter)} tidak memiliki Kanji Core khusus. Gunakan filter "Semua Core (110)" atau pindah ke mode "Per-Bab (Semua Kosakata)".</p>
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              <button type="button" class="btn-primary" id="btnCoreShowAll">Lihat Semua Core (110)</button>
              <button type="button" class="btn-secondary" id="btnCoreGoPerBab">Buka Mode Per-Bab</button>
            </div>
          </section>
        `}
      `;

      const ctrl = activeItem && kStrokes[state.kanjiChar] ? mountDesktopStrokeWriter({
        stageId: "kanjiWriterStage",
        statusId: "kanjiWriterStatus",
        char: state.kanjiChar,
        charData: kStrokes[state.kanjiChar],
        outline: state.kanjiOutline,
        kind: "kanji",
        onProgressSaved: () => {
          body.querySelectorAll(`[data-corechar="${state.kanjiChar}"]`).forEach((el) => el.classList.add("is-mastered"));
          if (state.kanjiCoreAutoNext && activeIdx >= 0 && activeIdx + 1 < playlist.length) {
            const nextChar = playlist[activeIdx + 1].kanji;
            setTimeout(() => {
              if (state.view === "kana" && state.kanaTab === "kanji" && state.kanjiSubMode === "write" && state.kanjiWriteMode === "core_playlist") {
                state.kanjiChar = nextChar;
                renderKanaView();
              }
            }, 750);
          }
        }
      }) : null;
      if (ctrl) ctrl.startQuiz();

      const btnAnim = document.getElementById("btnKanjiAnimate");
      if (btnAnim && ctrl && ctrl.writer) btnAnim.addEventListener("click", () => {
        ctrl.setStatus("▶️ Menampilkan animasi urutan goresan Kanji...");
        ctrl.writer.animateCharacter({ onComplete: () => ctrl.startQuiz() });
      });
      const btnQuiz = document.getElementById("btnKanjiQuiz");
      if (btnQuiz && ctrl) btnQuiz.addEventListener("click", () => ctrl.startQuiz());
      const btnOut = document.getElementById("btnKanjiOutline");
      if (btnOut) btnOut.addEventListener("click", () => { state.kanjiOutline = !state.kanjiOutline; renderKanaView(); });
      const btnPrev = document.getElementById("btnCoreKjPrev");
      if (btnPrev && activeIdx > 0) btnPrev.addEventListener("click", () => { state.kanjiChar = playlist[activeIdx - 1].kanji; renderKanaView(); });
      const btnNext = document.getElementById("btnCoreKjNext");
      if (btnNext && activeIdx >= 0 && activeIdx + 1 < playlist.length) btnNext.addEventListener("click", () => { state.kanjiChar = playlist[activeIdx + 1].kanji; renderKanaView(); });
      const selCoreBab = document.getElementById("selKanjiCoreBab");
      if (selCoreBab) selCoreBab.addEventListener("change", () => { state.kanjiCoreBabFilter = selCoreBab.value; state.kanjiChar = ""; renderKanaView(); });
      const chkAuto = document.getElementById("chkKanjiCoreAutoNext");
      if (chkAuto) chkAuto.addEventListener("change", () => { state.kanjiCoreAutoNext = chkAuto.checked; });
      const bAllC = document.getElementById("btnCoreShowAll");
      if (bAllC) bAllC.addEventListener("click", () => { state.kanjiCoreBabFilter = "all"; state.kanjiChar = ""; renderKanaView(); });
      const bGoPb = document.getElementById("btnCoreGoPerBab");
      if (bGoPb) bGoPb.addEventListener("click", () => { state.kanjiWriteMode = "per_bab"; renderKanaView(); });
      body.querySelectorAll("[data-corechar]").forEach((btn) => btn.addEventListener("click", () => {
        state.kanjiChar = btn.dataset.corechar;
        renderKanaView();
      }));
      body.querySelectorAll("[data-kjwmode]").forEach((btn) => btn.addEventListener("click", () => {
        state.kanjiWriteMode = btn.dataset.kjwmode;
        renderKanaView();
      }));
      bindCommonKanjiMode();
      return;
    }

    const words = (kData.byBab && kData.byBab[String(state.kanjiBab)]) || [];
    let activeWord = words.find((w) => w.id === state.kanjiWordId) || words[0] || null;
    if (activeWord) {
      state.kanjiWordId = activeWord.id;
      const charsInWord = Array.isArray(activeWord.chars) ? activeWord.chars.filter((c) => kStrokes[c]) : [];
      if (!charsInWord.includes(state.kanjiChar) && charsInWord[0]) {
        state.kanjiChar = charsInWord[0];
      }
    }

    body.innerHTML = `
      ${writeModeBar}
      <div class="kotoba-filter-row" style="margin-top:8px;">
        <div class="kotoba-setting-pills" style="flex-wrap:wrap;">
          ${Array.from({ length: 25 }, (_, i) => i + 1).map((n) => `
            <button type="button" class="filter-chip ${state.kanjiBab === n ? "is-active" : ""}" data-kbab="${n}">Bab ${n}</button>
          `).join("")}
        </div>
      </div>

      ${activeWord ? `
        <div class="writer-layout">
          <div class="writer-panel">
            <div style="text-align:center;">
              <div class="jp" style="font-size:26px; font-weight:800;">${esc(activeWord.kanji)}</div>
              <div style="font-size:13px; color:var(--color-ink-muted);"><span class="jp">${esc(activeWord.kana)}</span> · <span class="romaji">${esc(activeWord.romaji)}</span></div>
              <div style="font-size:13.5px; font-weight:600; margin-top:2px;">${esc(activeWord.arti)}</div>
            </div>
            <div class="writer-char-picker" style="justify-content:center;">
              ${(activeWord.chars || []).filter((c) => kStrokes[c]).map((ch) => `
                <button type="button" class="writer-char-btn ${state.kanjiChar === ch ? "is-active" : ""} ${masteredKanji[ch] && masteredKanji[ch].mastered ? "is-mastered" : ""}" data-kchar="${esc(ch)}">${esc(ch)}</button>
              `).join("")}
            </div>
            <div class="writer-stage" id="kanjiWriterStage" aria-label="Area tulis Kanji Kotoba"></div>
            <div style="display:flex; flex-wrap:wrap; gap:6px; justify-content:center;">
              <button type="button" class="btn-secondary" id="btnKanjiAnimate">▶️ Contoh</button>
              <button type="button" class="btn-primary" id="btnKanjiQuiz">✍️ Koreksi Goresan</button>
              <button type="button" class="pill-btn" id="btnKanjiOutline">${state.kanjiOutline ? "👁️ Sembunyikan Panduan" : "👁️ Panduan"}</button>
              <button type="button" class="pill-btn" data-speak="${esc(activeWord.kana)}">🔊 Audio</button>
            </div>
            <p id="kanjiWriterStatus" style="font-size:13px; text-align:center; color:var(--color-ink-muted); margin:0;">${esc(state.kanjiWriterMsg)}</p>
          </div>

          <div class="grammar-card" style="margin:0;">
            <h3 class="grammar-title" style="margin-bottom:4px;">Kotoba Berkanji · Bab ${state.kanjiBab} (${words.length} kata)</h3>
            <p class="grammar-explain" style="margin-top:0;">Klik kata atau tiap huruf Kanji untuk langsung berlatih urutan goresan.</p>
            <div class="kanji-word-grid">
              ${words.map((w) => {
                const isCur = activeWord && w.id === activeWord.id;
                return `
                  <div class="kanji-word-card" style="${isCur ? "border-color:var(--color-accent); background:var(--color-accent-soft);" : ""}">
                    <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:6px;">
                      <div>
                        <div class="jp" style="font-size:19px; font-weight:800;">${esc(w.kanji)}</div>
                        <div style="font-size:12.5px; color:var(--color-ink-muted);"><span class="jp">${esc(w.kana)}</span> · <span class="romaji">${esc(w.romaji)}</span></div>
                      </div>
                      <button type="button" class="pill-btn" data-kword="${esc(w.id)}">Pilih</button>
                    </div>
                    <div style="font-size:13px;">${esc(w.arti)}</div>
                    <div style="display:flex; flex-wrap:wrap; gap:4px;">
                      ${(w.chars || []).filter((c) => kStrokes[c]).map((ch) => {
                        const done = masteredKanji[ch] && masteredKanji[ch].mastered;
                        return `<button type="button" class="writer-char-btn ${done ? "is-mastered" : ""}" style="min-width:34px; min-height:34px; font-size:15px;" data-kwordchar="${esc(w.id)}|${esc(ch)}">${esc(ch)}${done ? "✓" : ""}</button>`;
                      }).join("")}
                    </div>
                  </div>
                `;
              }).join("")}
            </div>
          </div>
        </div>
      ` : `<section class="grammar-card" style="margin-top:14px;"><p>Tidak ada Kotoba berkanji khusus pada Bab ${state.kanjiBab}.</p></section>`}
    `;

    const ctrl = activeWord && kStrokes[state.kanjiChar] ? mountDesktopStrokeWriter({
      stageId: "kanjiWriterStage",
      statusId: "kanjiWriterStatus",
      char: state.kanjiChar,
      charData: kStrokes[state.kanjiChar],
      outline: state.kanjiOutline,
      kind: "kanji",
      onProgressSaved: () => {
        body.querySelectorAll(`[data-kchar="${state.kanjiChar}"], [data-kwordchar$="|${state.kanjiChar}"]`).forEach((el) => {
          el.classList.add("is-mastered");
        });
      }
    }) : null;
    if (ctrl) ctrl.startQuiz();

    const btnAnim = document.getElementById("btnKanjiAnimate");
    if (btnAnim && ctrl && ctrl.writer) {
      btnAnim.addEventListener("click", () => {
        ctrl.setStatus("▶️ Menampilkan animasi urutan goresan Kanji...");
        ctrl.writer.animateCharacter({ onComplete: () => ctrl.startQuiz() });
      });
    }
    const btnQuiz = document.getElementById("btnKanjiQuiz");
    if (btnQuiz && ctrl) btnQuiz.addEventListener("click", () => ctrl.startQuiz());
    const btnOut = document.getElementById("btnKanjiOutline");
    if (btnOut) btnOut.addEventListener("click", () => {
      state.kanjiOutline = !state.kanjiOutline;
      renderKanaView();
    });
    bindCommonKanjiMode();
    body.querySelectorAll("[data-kjwmode]").forEach((btn) => btn.addEventListener("click", () => {
      state.kanjiWriteMode = btn.dataset.kjwmode;
      renderKanaView();
    }));

    body.querySelectorAll("[data-kbab]").forEach((btn) => btn.addEventListener("click", () => {
      state.kanjiBab = Number(btn.dataset.kbab) || 1;
      const list = (kData.byBab && kData.byBab[String(state.kanjiBab)]) || [];
      if (list[0]) {
        state.kanjiWordId = list[0].id;
        state.kanjiChar = (list[0].chars && list[0].chars[0]) || "";
      }
      renderKanaView();
    }));
    body.querySelectorAll("[data-kchar]").forEach((btn) => btn.addEventListener("click", () => {
      state.kanjiChar = btn.dataset.kchar;
      renderKanaView();
    }));
    body.querySelectorAll("[data-kword]").forEach((btn) => btn.addEventListener("click", () => {
      const target = words.find((w) => w.id === btn.dataset.kword);
      if (target) {
        state.kanjiWordId = target.id;
        state.kanjiChar = (target.chars && target.chars.find((c) => kStrokes[c])) || state.kanjiChar;
        renderKanaView();
      }
    }));
    body.querySelectorAll("[data-kwordchar]").forEach((btn) => btn.addEventListener("click", () => {
      const [wid, ch] = String(btn.dataset.kwordchar || "").split("|");
      if (wid) state.kanjiWordId = wid;
      if (ch) state.kanjiChar = ch;
      renderKanaView();
    }));
  }

  // ===== KOTOBA FLASHCARD, TES HAFALAN KETIK, & KUIS AKHIR KOTOBA PER BAB (1.174 KATA) =====
  function getKotobaPool(scope, includeEd1 = false) {
    const prof = activeProfile();
    ensureProfileKotoba(prof);
    const all = getAllKotoba();
    const baseAll = includeEd1 ? all : all.filter(isKotobaEd2);
    if (scope === "all") return shuffleCopy(baseAll);
    if (scope === "review") {
      const revSet = new Set(prof.kotoba.reviewIds);
      return shuffleCopy(baseAll.filter((w) => revSet.has(w.id)));
    }
    if (/^\d+-\d+$/.test(scope)) {
      const [a, b] = scope.split("-").map(Number);
      return shuffleCopy(baseAll.filter((w) => w.bab >= a && w.bab <= b));
    }
    const bNum = Number(scope) || 1;
    const babList = (KOTOBA_BY_BAB[bNum] || []).filter((w) => includeEd1 || isKotobaEd2(w));
    return shuffleCopy(babList.length > 0 ? babList : baseAll.slice(0, 40));
  }

  function renderKotobaEmojiHtml(card, cls) {
    if (!card || !card.emoji || state.kotobaEmojiSize === "off") return "";
    const sizeCls = cls || (state.kotobaEmojiSize === "large" ? "fc-emoji fc-emoji-lg" : "fc-emoji fc-emoji-md");
    return `<div class="${sizeCls}" aria-hidden="true">${card.emoji}</div>`;
  }

  function setKotobaEmojiSize(next) {
    if (!["large", "normal", "off"].includes(next)) return;
    if (next !== "off") state.kotobaEmojiLastSize = next;
    state.kotobaEmojiSize = next;
    persistPrefs();
  }

  function toggleKotobaEmojiVisibility() {
    setKotobaEmojiSize(state.kotobaEmojiSize === "off" ? (state.kotobaEmojiLastSize || "large") : "off");
  }

  function getKotobaPromptEmojiHtml(card, qKind) {
    const show = shouldShowKotobaPromptEmoji({
      hasEmoji: Boolean(card && card.emoji),
      emojiSize: state.kotobaEmojiSize,
      mode: state.kotobaMode,
      dir: state.kotobaDir,
      qKind,
      emojiOnId2Jp: state.kotobaQuizEmojiOnId2Jp
    });
    return show ? renderKotobaEmojiHtml(card, "fc-quiz-emoji") : "";
  }

  function getKotobaRecallDirForCard(card) {
    if (card && (card._recallDir === "id2jp" || card._recallDir === "jp2id")) return card._recallDir;
    return sanitizeKotobaRecallDir(state.kotobaRecallDir);
  }

  function isKotobaFinalMode() {
    return state.kotobaMode === "final";
  }

  function getKotobaRecallAcceptedList(card, dir) {
    if (dir === "jp2id") return getAcceptedKotobaMeanings(card);
    return getAcceptedKotobaForms(card);
  }

  function resetKotobaRecallQuestionState() {
    state.kotobaRecallInput = "";
    state.kotobaRecallAnswered = false;
    state.kotobaRecallOk = false;
    state.kotobaRecallHintClicks = 0;
    state.kotobaRecallHintUsed = false;
    state.kotobaRecallCopyLockPending = false;
    state.kotobaRecallCopyLockInput = "";
    state.kotobaRecallCopyLockOk = false;
    state.kotobaRecallBridgeUsed = false;
    state.kotobaRecallBridge = "type";
    state.kotobaBlockForId = "";
    state.kotobaBlockPool = [];
    state.kotobaBlockPicked = [];
  }

  function finalizeKotobaRecallAnswer(correct, opts) {
    if (state.kotobaRecallAnswered) return;
    const card = state.kotobaDeck[state.kotobaIdx];
    if (!card) return;
    const options = opts || {};
    state.kotobaRecallAnswered = true;
    state.kotobaRecallOk = !!correct;
    state.kotobaRecallBridgeUsed = !!options.bridge;
    if (state.kotobaRecallBridgeUsed) state.kotobaRecallHintUsed = false;
    const needsCopyLock = !isKotobaFinalMode()
      && state.kotobaMode === "recall"
      && state.kotobaRecallCopyLock
      && !correct
      && !options.bridge;
    state.kotobaRecallCopyLockPending = needsCopyLock;
    state.kotobaRecallCopyLockInput = "";
    state.kotobaRecallCopyLockOk = false;
    if (state.kotobaAutoAudio && card) speakJapanese(card.kana);
    renderKotobaView();
  }

  function submitKotobaRecallCopy(raw) {
    if (!state.kotobaRecallCopyLockPending) return;
    const card = state.kotobaDeck[state.kotobaIdx];
    if (!card) return;
    const dir = getKotobaRecallDirForCard(card);
    const typed = String(raw || "").trim();
    if (!typed) return;
    const ok = dir === "jp2id" ? isKotobaMeaningMatch(typed, card) : isKotobaRecallAnswerCorrect(typed, card, dir);
    state.kotobaRecallCopyLockInput = typed;
    state.kotobaRecallCopyLockOk = ok;
    if (ok) state.kotobaRecallCopyLockPending = false;
    renderKotobaView();
  }

  function getKotobaRetryRequiredPasses() {
    return state.kotobaMode === "recall" ? 2 : 1;
  }

  function getActiveKotobaQuestionKind() {
    if (state.kotobaMode === "recall") return "recall";
    if (state.kotobaMode === "quiz") return state.kotobaDir === "emoji" ? "emoji" : "mcq";
    if (state.kotobaMode === "final") {
      return state.kotobaFinalKinds[state.kotobaIdx] || "mcq";
    }
    return "flip";
  }

  function getKotobaMcqCardKey(card, idx) {
    return card ? `${Number(idx) || 0}:${card.id}:${card._retry ? 1 : 0}:${card._requeued ? 1 : 0}` : "";
  }

  function prepareKotobaMcqOptions() {
    const card = state.kotobaDeck[state.kotobaIdx];
    if (!card) {
      state.kotobaMcqOptions = [];
      state.kotobaMcqCorrectIdx = 0;
      state.kotobaMcqPicked = null;
      state.kotobaMcqForKey = "";
      return;
    }
    const allowEd1 = state.kotobaMode !== "final" && Boolean(state.showEd1Archive);
    const sameBab = (KOTOBA_BY_BAB[card.bab] || []).filter((w) => w.id !== card.id && (allowEd1 || isKotobaEd2(w)));
    const wider = getAllKotoba().filter((w) => w.id !== card.id && (allowEd1 || isKotobaEd2(w)));
    const built = buildKotobaMcqOptions(card, sameBab, wider, { allowEd1 });
    state.kotobaMcqOptions = built.options;
    state.kotobaMcqCorrectIdx = built.correctIdx;
    state.kotobaMcqPicked = null;
    state.kotobaMcqForKey = getKotobaMcqCardKey(card, state.kotobaIdx);
  }

  function ensureKotobaMcqOptionsForCard(card) {
    if (!card) return;
    const key = getKotobaMcqCardKey(card, state.kotobaIdx);
    if (
      state.kotobaMcqForKey !== key
      || !isKotobaMcqOptionsValidForCard(state.kotobaMcqOptions, state.kotobaMcqCorrectIdx, card)
    ) {
      prepareKotobaMcqOptions();
    }
  }

  function getKotobaRepeatNotice(card, opts) {
    const o = opts || {};
    return buildRepeatNotice({
      isRetry: !!card._retry,
      requeued: !!card._requeued,
      retryReason: card._retryReason,
      targetRetry: !!o.targetRetry,
      sessionRepeat: !!o.sessionRepeat
    });
  }

  function kotobaRepeatNoticeHtml(card, opts) {
    const notice = getKotobaRepeatNotice(card, opts);
    if (!notice) return "";
    return `<span class="zone-pill zone-amber">${esc(notice.label)}</span><span class="kbd-hint">${esc(notice.detail)}</span>`;
  }

  function getActiveKotobaBatchSize(scope) {
    const key = String(scope || state.kotobaScope || "1");
    if (state.kotobaBatchByScope && ["5", "10", "15", "all"].includes(state.kotobaBatchByScope[key])) {
      return state.kotobaBatchByScope[key];
    }
    return sanitizeKotobaBatchSize(state.kotobaBatchSize);
  }

  function sliceKotobaBatch() {
    const pool = state.kotobaFullPool;
    const activeBatch = getActiveKotobaBatchSize(state.kotobaScope);
    if (activeBatch === "all" || state.kotobaIsWrongRetry) {
      return pool;
    }
    const size = Math.max(5, Number(activeBatch) || 5);
    const start = state.kotobaBatchOffset >= pool.length ? 0 : state.kotobaBatchOffset;
    state.kotobaBatchOffset = start;
    return pool.slice(start, start + size);
  }

  function openKotobaFlashcard(scope, mode, customIds, opts) {
    stopKaiwaPlayback();
    const fromHistory = !!(opts && opts.fromHistory);
    const hasCustom = Array.isArray(customIds) && customIds.length > 0;
    const sameTarget = state.view === "kotoba"
      && state.kotobaDeck.length > 0
      && !hasCustom
      && (!scope || String(state.kotobaScope) === String(scope))
      && (!mode || state.kotobaMode === mode);
    state.view = "kotoba";
    state.selectedNum = null;
    if (scope) state.kotobaScope = String(scope);
    if (mode) state.kotobaMode = mode;
    if (fromHistory && sameTarget) {
      updateCheatButtonLabel();
      renderSidebar();
      renderKotobaView();
      return;
    }

    const prof = activeProfile();
    ensureProfileKotoba(prof);
    const activeMasteredSet = new Set(state.kotobaMode === "recall" ? prof.kotoba.recallMasteredIds : prof.kotoba.masteredIds);

    const all = getAllKotoba();
    const allowEd1 = state.kotobaMode !== "final" && Boolean(state.showEd1Archive);
    const reviewSet = new Set(prof.kotoba.reviewIds);
    let pool;
    if (Array.isArray(customIds) && customIds.length > 0) {
      const idSet = new Set(customIds);
      pool = shuffleCopy(all.filter((w) => idSet.has(w.id) && (allowEd1 || isKotobaEd2(w))));
      state.kotobaIsWrongRetry = true;
    } else {
      pool = getKotobaPool(state.kotobaScope, allowEd1);
      if (state.kotobaMode === "final") {
        // Kuis Akhir Kotoba khusus Edisi 2 (Arsip Edisi 1 tidak masuk Tes/Kuis Akhir)
        pool = pool.filter(isKotobaEd2);
      }
      if (state.kotobaScope !== "review" && typeof filterKotobaPool === "function") {
        pool = filterKotobaPool(pool, state.kotobaPoolFilter, activeMasteredSet, reviewSet).filtered;
      }
      state.kotobaIsWrongRetry = false;
    }

    if (state.kotobaMode === "quiz" && state.kotobaDir === "emoji" && !state.kotobaIsWrongRetry) {
      const emojiCards = pool.filter((w) => !!w.emoji);
      if (emojiCards.length >= 4) pool = emojiCards;
    } else if (state.kotobaMode === "recall" && !state.kotobaIsWrongRetry) {
      const recallable = pool.filter((w) => !(/[。？?]/.test(w.kana) && /[～~]/.test(w.kana)));
      if (recallable.length >= 5) pool = recallable;
    }

    if (state.kotobaMode === "flip" && !state.kotobaIsWrongRetry) {
      // Edisi 2 selalu tampil paling atas; Arsip Edisi 1 selalu di paling bawah
      const ed2 = pool.filter(isKotobaEd2);
      const ed1 = pool.filter(isKotobaArchiveEd1);
      pool = [
        ...ed2.filter((w) => !activeMasteredSet.has(w.id)),
        ...ed2.filter((w) => activeMasteredSet.has(w.id)),
        ...ed1.filter((w) => !activeMasteredSet.has(w.id)),
        ...ed1.filter((w) => activeMasteredSet.has(w.id))
      ];
    } else if (!state.kotobaIsWrongRetry) {
      if ((state.kotobaMode === "quiz" || state.kotobaMode === "recall" || state.kotobaMode === "final") && state.kotobaPreferRare) {
        const seenMap = (prof.kotoba.seenCounts && prof.kotoba.seenCounts[state.kotobaMode]) || {};
        pool = orderKotobaLeastSeen(pool, seenMap);
      } else {
        pool = orderKotobaEd2First(pool);
      }
    }

    state.kotobaFullPool = pool;
    state.kotobaBatchOffset = 0;
    state.kotobaFlippedMap = {};
    state.kotobaGridPage = 0;
    state.kotobaGridFilter = "all";
    state.kotobaSearch = "";

    if (state.kotobaMode === "flip") {
      state.kotobaDeck = sliceKotobaBatch();
    } else {
      const maxQ = state.kotobaMode === "recall"
        ? (state.kotobaRecallCount === "all" ? pool.length : sanitizeKotobaRecallCount(state.kotobaRecallCount))
        : clampKotobaQuizCount(state.kotobaQuizCount);
      if (state.kotobaMode !== "recall") state.kotobaQuizCount = maxQ;
      state.kotobaDeck = state.kotobaIsWrongRetry ? pool : pool.slice(0, Math.min(pool.length, maxQ));
    }

    if (state.kotobaMode === "recall") {
      const startWith = Math.random() < 0.5 ? "id2jp" : "jp2id";
      state.kotobaDeck = state.kotobaDeck.map((c, idx) => ({
        ...c,
        _recallDir: pickKotobaRecallDir(state.kotobaRecallDir, idx, startWith)
      }));
    }

    let recallSeq = 0;
    const finalStart = Math.random() < 0.5 ? "id2jp" : "jp2id";
    const finalDeck = [];
    state.kotobaFinalKinds = state.kotobaDeck.map((c, idx) => {
      const cleanForRecall = !/[。？?～~－]/.test(c.kana);
      let kind = "mcq";
      if (idx % 3 === 2 && cleanForRecall) kind = "recall";
      if (kind === "recall") {
        finalDeck.push({ ...c, _recallDir: pickKotobaRecallDir("mixed", recallSeq, finalStart) });
        recallSeq += 1;
      } else {
        finalDeck.push(c);
      }
      return kind;
    });
    if (state.kotobaMode === "final") state.kotobaDeck = finalDeck;

    state.kotobaIdx = 0;
    state.kotobaFlipped = false;
    state.kotobaStreak = 0;
    state.kotobaSessionKnown = 0;
    state.kotobaSessionReview = 0;
    state.kotobaSessionWrongIds = [];
    state.kotobaSessionTouchedIds = [];
    state.kotobaSessionCleanIds = [];
    state.kotobaRequeueCounts = {};
    state.kotobaRetryState = {};
    state.kotobaConsecutiveWrong = {};
    state.kotobaMcqPicked = null;
    state.kotobaMcqForKey = "";
    state.kotobaRoundNotice = null;
    state.kotobaNewRecallAch = [];
    resetKotobaRecallQuestionState();

    if (state.kotobaDeck.length > 0 && (state.kotobaMode === "quiz" || state.kotobaMode === "final")) {
      prepareKotobaMcqOptions();
    }
    updateCheatButtonLabel();
    renderSidebar();
    renderKotobaView();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function recordKotobaWrongBank(cardId, ok) {
    const prof = activeProfile();
    ensureProfileKotoba(prof);
    const key = state.kotobaScope;
    const list = Array.isArray(prof.kotoba.wrongIdsByScope[key]) ? [...prof.kotoba.wrongIdsByScope[key]] : [];
    const idx = list.indexOf(cardId);
    if (!ok && idx === -1) {
      list.push(cardId);
      prof.kotoba.wrongIdsByScope[key] = list;
    } else if (ok && idx !== -1) {
      list.splice(idx, 1);
      if (list.length > 0) prof.kotoba.wrongIdsByScope[key] = list;
      else delete prof.kotoba.wrongIdsByScope[key];
    }
  }

  function saveKotobaChapterQuizScore(correct, total) {
    if (total <= 0) return;
    const prof = activeProfile();
    ensureProfileKotoba(prof);
    if (typeof ensureExtendedProfileFields === "function") ensureExtendedProfileFields(prof);
    const pct = Math.round((correct / total) * 100);
    const modeLabel = state.kotobaMode === "recall" ? "Isian (Ketik)" : state.kotobaMode === "final" ? "Kuis Akhir" : "ABCD";
    if (typeof recordProfileHistory === "function") {
      recordProfileHistory(prof, {
        kind: "kotoba",
        scope: String(state.kotobaScope),
        label: `Kotoba ${/^\d+$/.test(state.kotobaScope) ? `Bab ${state.kotobaScope}` : state.kotobaScope} (${modeLabel})`,
        correct,
        total,
        pct
      });
    }
    if (!state.kotobaIsWrongRetry && /^\d+$/.test(state.kotobaScope) && state.kotobaMode !== "flip") {
      const bab = Number(state.kotobaScope);
      if (state.kotobaMode === "recall") {
        const beforeUnlocked = new Set(getRecallAchSummary(prof).unlockedIds);
        const prev = prof.kotoba.recallChapterScores[bab];
        prof.kotoba.recallChapterScores[bab] = {
          correct: !prev || pct >= prev.bestPct ? correct : prev.correct,
          total: !prev || pct >= prev.bestPct ? total : prev.total,
          bestPct: prev ? Math.max(prev.bestPct, pct) : pct,
          attempts: (prev && prev.attempts ? prev.attempts : 0) + 1
        };
        const afterAch = getRecallAchSummary(prof);
        const newly = afterAch.achievements.filter((a) => a.unlocked && !beforeUnlocked.has(a.id));
        if (newly.length > 0) {
          const existingIds = new Set((state.kotobaNewRecallAch || []).map((a) => a.id));
          state.kotobaNewRecallAch = [...(state.kotobaNewRecallAch || []), ...newly.filter((a) => !existingIds.has(a.id))];
        }
      } else {
        const prev = prof.kotoba.chapterScores[bab];
        prof.kotoba.chapterScores[bab] = {
          correct: !prev || pct >= prev.bestPct ? correct : prev.correct,
          total: !prev || pct >= prev.bestPct ? total : prev.total,
          bestPct: prev ? Math.max(prev.bestPct, pct) : pct,
          attempts: (prev && prev.attempts ? prev.attempts : 0) + 1
        };
      }
    }
    persistProfiles();
    renderSidebar();
  }

  function markKotobaCard(known, opts) {
    const options = opts || {};
    const card = state.kotobaDeck[state.kotobaIdx];
    if (!card) return;
    const prof = activeProfile();
    ensureProfileKotoba(prof);
    const isRecallMode = state.kotobaMode === "recall";
    const mSet = new Set(prof.kotoba.masteredIds);
    const rMasterSet = new Set(prof.kotoba.recallMasteredIds);
    const rSet = new Set(prof.kotoba.reviewIds);
    prof.kotoba.totalPlayed += 1;

    const isFinal = isKotobaFinalMode();
    if ((state.kotobaMode === "quiz" || state.kotobaMode === "recall" || state.kotobaMode === "final") && !card._retry && !state.kotobaIsWrongRetry) {
      const modeKey = state.kotobaMode;
      const seenMap = prof.kotoba.seenCounts[modeKey] || (prof.kotoba.seenCounts[modeKey] = {});
      const loopPool = (state.kotobaFullPool && state.kotobaFullPool.length > 0) ? state.kotobaFullPool : [card];
      const beforeSeen = summarizeSeenCounts(loopPool, seenMap);
      seenMap[card.id] = (Number(seenMap[card.id]) || 0) + 1;
      const afterSeen = summarizeSeenCounts(loopPool, seenMap);
      if (afterSeen.total > 0 && afterSeen.round > beforeSeen.round) {
        state.kotobaRoundNotice = {
          completedRound: beforeSeen.round,
          nextRound: afterSeen.round,
          total: afterSeen.total,
          mode: modeKey,
          scope: state.kotobaScope
        };
      }
    }
    const dir = options.dir || getKotobaRecallDirForCard(card);
    const hintUsed = !!options.hintUsed;
    const bridgeUsed = !!options.bridgeUsed;
    let retryEval = null;

    if (!isFinal && (state.kotobaMode === "recall" || state.kotobaMode === "quiz") && state.kotobaAutoRequeue) {
      const key = card.id;
      const record = state.kotobaRetryState[key] || createKotobaRetryRecord();
      retryEval = evaluateKotobaAttempt(record, {
        correct: known && !hintUsed && !bridgeUsed,
        usedHint: hintUsed,
        requiredCleanPasses: getKotobaRetryRequiredPasses(),
        maxRequeues: 3
      });
      state.kotobaRetryState[key] = retryEval;
      if (retryEval.shouldRequeue) {
        const gap = 3 + Math.floor(Math.random() * 3);
        const retryReason = bridgeUsed ? "bridge" : (!known ? "wrong" : (hintUsed ? "hint" : "retry"));
        const requeued = { ...card, _retry: true, _retryReason: retryReason, _recallDir: dir };
        if (!known && !bridgeUsed) {
          const consec = (state.kotobaConsecutiveWrong[key] || 0) + 1;
          state.kotobaConsecutiveWrong[key] = consec;
          requeued._bridgeNext = consec >= 2 && state.kotobaMode === "recall";
        } else if (known) {
          state.kotobaConsecutiveWrong[key] = 0;
        }
        queueRequeueItem(state.kotobaDeck, state.kotobaIdx, requeued, gap);
      } else if (!retryEval.needsRetry) {
        state.kotobaConsecutiveWrong[key] = 0;
      }
    }

    const effectiveKnown = known && !hintUsed && !bridgeUsed && !(retryEval && retryEval.needsRetry);
    if (effectiveKnown) {
      if (isRecallMode) {
        const beforeUnlocked = new Set(getRecallAchSummary(prof).unlockedIds);
        rMasterSet.add(card.id);
        prof.kotoba.recallMasteredIds = [...rMasterSet];
        prof.kotoba.recallTotalClean = (Number(prof.kotoba.recallTotalClean) || 0) + 1;
        state.kotobaStreak += 1;
        if (state.kotobaStreak > prof.kotoba.recallBestStreak) {
          prof.kotoba.recallBestStreak = state.kotobaStreak;
        }
        const afterAch = getRecallAchSummary(prof);
        const newly = afterAch.achievements.filter((a) => a.unlocked && !beforeUnlocked.has(a.id));
        if (newly.length > 0) {
          const existingIds = new Set((state.kotobaNewRecallAch || []).map((a) => a.id));
          state.kotobaNewRecallAch = [...(state.kotobaNewRecallAch || []), ...newly.filter((a) => !existingIds.has(a.id))];
        }
      } else {
        mSet.add(card.id);
        state.kotobaStreak += 1;
        if (state.kotobaStreak > prof.kotoba.bestStreak) {
          prof.kotoba.bestStreak = state.kotobaStreak;
        }
      }
      rSet.delete(card.id);
      state.kotobaSessionKnown += 1;
    } else {
      if (!isRecallMode) mSet.delete(card.id);
      rSet.add(card.id);
      state.kotobaSessionReview += 1;
      state.kotobaStreak = 0;
      if (!state.kotobaSessionWrongIds.includes(card.id)) {
        state.kotobaSessionWrongIds.push(card.id);
      }
      if (state.kotobaMode === "flip" && state.kotobaAutoRequeue) {
        const cnt = state.kotobaRequeueCounts[card.id] || 0;
        if (cnt < 2) {
          state.kotobaRequeueCounts[card.id] = cnt + 1;
          const insertPos = Math.min(state.kotobaDeck.length, state.kotobaIdx + 4);
          state.kotobaDeck.splice(insertPos, 0, card);
        }
      }
    }

    if (!state.kotobaSessionTouchedIds.includes(card.id)) state.kotobaSessionTouchedIds.push(card.id);
    if (effectiveKnown && !state.kotobaSessionCleanIds.includes(card.id)) state.kotobaSessionCleanIds.push(card.id);

    if (state.kotobaMode !== "flip") {
      recordKotobaWrongBank(card.id, effectiveKnown);
    }

    prof.kotoba.masteredIds = [...mSet];
    prof.kotoba.recallMasteredIds = [...rMasterSet];
    prof.kotoba.reviewIds = [...rSet];
    persistProfiles();

    state.kotobaIdx += 1;
    state.kotobaFlipped = false;
    state.kotobaMcqPicked = null;
    state.kotobaMcqForKey = "";
    resetKotobaRecallQuestionState();

    if (state.kotobaIdx >= state.kotobaDeck.length) {
      saveKotobaChapterQuizScore(state.kotobaSessionKnown, state.kotobaSessionKnown + state.kotobaSessionReview);
    } else if (state.kotobaMode === "quiz" || state.kotobaMode === "final") {
      prepareKotobaMcqOptions();
    }

    renderKotobaView();
    if (state.kotobaAutoAudio && state.kotobaMode === "flip" && state.kotobaDeck[state.kotobaIdx]) {
      speakJapanese(state.kotobaDeck[state.kotobaIdx].kana);
    }
  }

  function submitKotobaRecall(raw) {
    if (state.kotobaRecallAnswered) return;
    const card = state.kotobaDeck[state.kotobaIdx];
    if (!card) return;
    const text = String(raw || "").trim();
    if (!text) return;
    const dir = getKotobaRecallDirForCard(card);
    const ok = isKotobaRecallAnswerCorrect(text, card, dir);
    state.kotobaRecallInput = text;
    finalizeKotobaRecallAnswer(ok);
  }

  function getFilteredKotobaFlipPool() {
    const prof = activeProfile();
    ensureProfileKotoba(prof);
    const masteredSet = new Set(prof.kotoba.masteredIds);
    const q = (state.kotobaSearch || "").trim().toLowerCase();
    return (state.kotobaFullPool || []).filter((w) => {
      if (state.kotobaGridFilter === "unmastered" && masteredSet.has(w.id)) return false;
      if (state.kotobaGridFilter === "mastered" && !masteredSet.has(w.id)) return false;
      if (q) {
        const hay = `${w.kana} ${w.kanji || ""} ${w.romaji || ""} ${w.arti || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function getKotobaGridPageInfo(filtered) {
    const activeBatch = getActiveKotobaBatchSize(state.kotobaScope);
    if (activeBatch === "all") {
      const perPage = filtered.length <= 80 ? Math.max(1, filtered.length) : 60;
      const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
      const page = Math.max(0, Math.min(totalPages - 1, state.kotobaGridPage || 0));
      state.kotobaGridPage = page;
      const start = page * perPage;
      return { activeBatch, perPage, page, totalPages, visible: filtered.slice(start, start + perPage) };
    }
    const perPage = Math.max(5, Number(activeBatch) || 5);
    const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
    const page = Math.max(0, Math.min(totalPages - 1, state.kotobaGridPage || 0));
    state.kotobaGridPage = page;
    const start = page * perPage;
    return { activeBatch, perPage, page, totalPages, visible: filtered.slice(start, start + perPage) };
  }

  function setKotobaCardStatus(cardId, known) {
    const prof = activeProfile();
    ensureProfileKotoba(prof);
    const mSet = new Set(prof.kotoba.masteredIds);
    const rSet = new Set(prof.kotoba.reviewIds);
    prof.kotoba.totalPlayed = (prof.kotoba.totalPlayed || 0) + 1;
    if (known) {
      mSet.add(cardId);
      rSet.delete(cardId);
      state.kotobaStreak += 1;
      if (state.kotobaStreak > prof.kotoba.bestStreak) prof.kotoba.bestStreak = state.kotobaStreak;
    } else {
      mSet.delete(cardId);
      rSet.add(cardId);
      state.kotobaStreak = 0;
    }
    prof.kotoba.masteredIds = [...mSet];
    prof.kotoba.reviewIds = [...rSet];
    persistProfiles();
    renderKotobaFlipGrid();
  }

  function renderKotobaFlipGrid() {
    const container = document.getElementById("kotobaGridContainer");
    if (!container) return;
    const prof = activeProfile();
    ensureProfileKotoba(prof);
    const masteredSet = new Set(prof.kotoba.masteredIds);
    const reviewSet = new Set(prof.kotoba.reviewIds);
    const pool = state.kotobaFullPool || [];
    const poolMasteredCount = pool.filter((w) => masteredSet.has(w.id)).length;
    const filtered = getFilteredKotobaFlipPool();
    const { activeBatch, perPage, page, totalPages, visible } = getKotobaGridPageInfo(filtered);

    const hudCountEl = document.getElementById("kotobaFlipProgressBadge");
    if (hudCountEl) {
      hudCountEl.textContent = `Hafal: ${poolMasteredCount}/${pool.length} kata · Tampil: ${visible.length} kartu`;
    }
    const barEl = document.getElementById("kotobaFlipProgressBar");
    if (barEl) {
      const pct = pool.length > 0 ? Math.round((poolMasteredCount / pool.length) * 100) : 0;
      barEl.style.width = `${pct}%`;
    }

    const frontIsJp = state.kotobaDir !== "id2jp";
    const showFrontRomaji = state.kotobaRomajiMode === "on";
    const showBackRomaji = state.kotobaRomajiMode !== "off";

    const waveAllDone = activeBatch !== "all" && visible.length > 0 && visible.every((w) => masteredSet.has(w.id));
    const waveBannerHtml = waveAllDone ? `
      <div class="kotoba-wave-banner">
        <span>🎉 Mantap! Semua <strong>${visible.length} kartu</strong> di kelompok ini sudah ditandai hafal.</span>
        ${page + 1 < totalPages
          ? `<button type="button" class="btn-primary" id="btnKotobaNextWaveBanner">⏭️ Lanjut ${Math.min(perPage, filtered.length - (page + 1) * perPage)} Kartu Berikutnya →</button>`
          : `<button type="button" class="btn-primary" id="btnKotobaDoneGoQuiz">🏆 Uji di Kuis Akhir Kotoba →</button>`}
      </div>
    ` : "";

    const cardsHtml = visible.length === 0 ? `
      <div class="result-card" style="margin-top: 14px;">
        <p class="eyebrow">TIDAK ADA KARTU</p>
        <div class="result-score" style="font-size:22px;">Belum ada kata yang cocok</div>
        <p class="result-msg">Ubah filter status di atas atau kosongkan kata pencarian.</p>
        <button type="button" class="btn-secondary" id="btnKotobaResetFilter">Tampilkan Semua Kartu</button>
      </div>
    ` : `
      <div class="kotoba-multi-grid">
        ${visible.map((w) => {
          const isFlipped = !!state.kotobaFlippedMap[w.id];
          const isMastered = masteredSet.has(w.id);
          const isReview = !isMastered && reviewSet.has(w.id);
          const emojiCls = state.kotobaEmojiSize === "large" ? "fc-emoji kotoba-card-emoji-lg" : "fc-emoji kotoba-card-emoji-md";
          const emojiHtml = w.emoji && state.kotobaEmojiSize !== "off" ? `<div class="${emojiCls}" aria-hidden="true">${w.emoji}</div>` : "";
          const badgeStatus = isMastered ? "✅ Hafal" : isReview ? "🔁 Ulang" : `Bab ${w.bab}`;
          const edBadge = kotobaEditionBadgeHtml(w);
          const isEd1Card = isKotobaArchiveEd1(w);
          return `
            <article class="kotoba-multi-card ${isFlipped ? "is-flipped" : ""} ${isMastered ? "is-mastered" : isReview ? "is-review" : ""} ${isEd1Card ? "is-ed1-archive" : ""}">
              <div class="kotoba-card-face" role="button" tabindex="0" data-kcard-flip="${esc(w.id)}" aria-pressed="${isFlipped}">
                <div class="kotoba-card-top">
                  <span class="kotoba-card-badge">${badgeStatus}${edBadge}</span>
                  <span>${isFlipped ? "JAWABAN" : (frontIsJp ? "🇯🇵→🇮🇩" : "🇮🇩→🇯🇵")}</span>
                </div>
                <div class="kotoba-card-body">
                  ${emojiHtml}
                  ${!isFlipped ? (
                    frontIsJp ? `
                      <div class="kotoba-card-jp">${esc(w.kana)}</div>
                      ${w.kanji ? `<div class="kotoba-card-kanji">${esc(w.kanji)}</div>` : ""}
                      ${showFrontRomaji ? `<div class="romaji">${esc(w.romaji)}</div>` : ""}
                      ${ttsBtnHtml(w.kana, "tts-btn-sm")}
                    ` : `
                      <div class="kotoba-card-arti">${esc(w.arti)}</div>
                    `
                  ) : `
                    <div class="kotoba-card-jp">${esc(w.kana)}</div>
                    ${w.kanji ? `<div class="kotoba-card-kanji">${esc(w.kanji)}</div>` : ""}
                    ${showBackRomaji ? `<div class="romaji">${esc(w.romaji)}</div>` : ""}
                    <div class="kotoba-card-arti">${esc(w.arti)}</div>
                    ${ttsBtnHtml(w.kana, "tts-btn-sm")}
                  `}
                </div>
                <div class="kotoba-card-hint">${isFlipped ? "Klik untuk tutup kembali" : "Klik kartu untuk flip"}</div>
              </div>
              <div class="kotoba-card-actions">
                <button type="button" class="kotoba-act-btn is-known ${isMastered ? "is-active" : ""}" data-kcard-known="${esc(w.id)}">✅ Sudah Hafal</button>
                <button type="button" class="kotoba-act-btn is-review ${isReview ? "is-active" : ""}" data-kcard-review="${esc(w.id)}">🔁 Belum</button>
              </div>
            </article>
          `;
        }).join("")}
      </div>
    `;

    const waveNavHtml = totalPages > 1 ? `
      <div class="kotoba-wave-nav">
        <button type="button" class="btn-secondary" id="btnKotobaPrevWave" ${page <= 0 ? "disabled" : ""}>← Sebelumnya</button>
        <span class="kotoba-wave-info">Gelombang <strong>${page + 1}</strong> / ${totalPages} (${filtered.length} kata)</span>
        <button type="button" class="btn-secondary" id="btnKotobaNextWave" ${page + 1 >= totalPages ? "disabled" : ""}>Berikutnya →</button>
      </div>
    ` : "";

    container.innerHTML = `${waveBannerHtml}${cardsHtml}${waveNavHtml}`;

    container.querySelectorAll("[data-kcard-flip]").forEach((el) => {
      const toggle = () => {
        const id = el.dataset.kcardFlip;
        state.kotobaFlippedMap[id] = !state.kotobaFlippedMap[id];
        if (state.kotobaAutoAudio && state.kotobaFlippedMap[id]) {
          const found = pool.find((x) => x.id === id);
          if (found) speakJapanese(found.kana);
        }
        renderKotobaFlipGrid();
      };
      el.addEventListener("click", toggle);
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggle();
        }
      });
    });

    container.querySelectorAll("[data-kcard-known]").forEach((btn) => {
      btn.addEventListener("click", () => setKotobaCardStatus(btn.dataset.kcardKnown, true));
    });
    container.querySelectorAll("[data-kcard-review]").forEach((btn) => {
      btn.addEventListener("click", () => setKotobaCardStatus(btn.dataset.kcardReview, false));
    });

    const btnPrev = document.getElementById("btnKotobaPrevWave");
    if (btnPrev) btnPrev.addEventListener("click", () => { state.kotobaGridPage = Math.max(0, state.kotobaGridPage - 1); state.kotobaFlippedMap = {}; renderKotobaFlipGrid(); });
    const btnNext = document.getElementById("btnKotobaNextWave");
    if (btnNext) btnNext.addEventListener("click", () => { state.kotobaGridPage = Math.min(totalPages - 1, state.kotobaGridPage + 1); state.kotobaFlippedMap = {}; renderKotobaFlipGrid(); });
    const btnNextBanner = document.getElementById("btnKotobaNextWaveBanner");
    if (btnNextBanner) btnNextBanner.addEventListener("click", () => { state.kotobaGridPage = Math.min(totalPages - 1, state.kotobaGridPage + 1); state.kotobaFlippedMap = {}; renderKotobaFlipGrid(); });
    const btnDoneQuiz = document.getElementById("btnKotobaDoneGoQuiz");
    if (btnDoneQuiz) btnDoneQuiz.addEventListener("click", () => openKotobaFlashcard(state.kotobaScope, "final"));
    const btnResetFilter = document.getElementById("btnKotobaResetFilter");
    if (btnResetFilter) {
      btnResetFilter.addEventListener("click", () => {
        state.kotobaGridFilter = "all";
        state.kotobaSearch = "";
        state.kotobaGridPage = 0;
        renderKotobaView();
      });
    }
  }

  function renderKotobaView() {
    syncRoute();
    const ws = document.getElementById("workspace");
    const prof = activeProfile();
    ensureProfileKotoba(prof);
    const allowEd1 = state.kotobaMode !== "final" && Boolean(state.showEd1Archive);
    const activeAllKotoba = allowEd1 ? getAllKotoba() : getAllKotoba().filter(isKotobaEd2);
    const allCount = activeAllKotoba.length;
    const deck = state.kotobaDeck;
    const total = deck.length;
    const cur = deck[state.kotobaIdx];
    const seenInfo = (state.kotobaMode === "quiz" || state.kotobaMode === "recall" || state.kotobaMode === "final")
      ? summarizeKotobaSeen(state.kotobaFullPool || [], (prof.kotoba.seenCounts && prof.kotoba.seenCounts[state.kotobaMode]) || {})
      : null;
    const activeRoundNotice = (
      state.kotobaRoundNotice
      && state.kotobaRoundNotice.mode === state.kotobaMode
      && state.kotobaRoundNotice.scope === state.kotobaScope
    ) ? state.kotobaRoundNotice : null;
    const roundNoticeHtml = activeRoundNotice ? `
      <div class="cheatsheet-takeaway" style="margin-bottom:12px;">
        🎉 <strong>Ronde ${activeRoundNotice.completedRound} Tuntas (${activeRoundNotice.total}/${activeRoundNotice.total} kata keluar semua)!</strong>
        Hitungan otomatis reset ke <strong>${activeRoundNotice.total}/${activeRoundNotice.total}</strong> untuk <strong>Ronde ${activeRoundNotice.nextRound}</strong>!
      </div>
    ` : "";
    const roundPillHtml = seenInfo
      ? `<span class="zone-pill ${seenInfo.completedRounds > 0 ? "zone-green" : "zone-neutral"}" title="Siklus wajib merata: semua kata muncul sebelum ronde berikutnya">🔁 Ronde ${seenInfo.round} · ${seenInfo.seenInRound}/${seenInfo.total} sudah keluar · sisa ${seenInfo.remainingInRound}</span>`
      : "";
    const isRecallModeView = state.kotobaMode === "recall";
    const masteredSet = new Set(prof.kotoba.masteredIds);
    const recallMasteredSet = new Set(prof.kotoba.recallMasteredIds);
    const filterMasteredSet = isRecallModeView ? recallMasteredSet : masteredSet;
    const activeMasteredCount = activeAllKotoba.filter((w) => masteredSet.has(w.id)).length;
    const ed2ByBab = getAllEd2KotobaByBab();
    const recallAch = summarizeKotobaRecallAchievements(prof.kotoba, getAllKotoba().filter(isKotobaEd2), ed2ByBab);
    const isSingleBab = /^\d+$/.test(state.kotobaScope);
    const curBabNum = isSingleBab ? Number(state.kotobaScope) : null;
    const curBabScore = curBabNum ? prof.kotoba.chapterScores[curBabNum] : null;
    const curBabRecallScore = curBabNum ? prof.kotoba.recallChapterScores[curBabNum] : null;
    const savedWrongForScope = prof.kotoba.wrongIdsByScope[state.kotobaScope] || [];
    const romajiOffCls = state.kotobaRomajiMode === "off" ? "kotoba-romaji-off" : "";
    const reviewSet = new Set(prof.kotoba.reviewIds);
    const scopeBaseWords = (() => {
      const baseAll = allowEd1 ? getAllKotoba() : getAllKotoba().filter(isKotobaEd2);
      if (state.kotobaScope === "all") return baseAll;
      if (state.kotobaScope === "review") return baseAll.filter((w) => reviewSet.has(w.id));
      if (/^\d+-\d+$/.test(state.kotobaScope)) {
        const [a, b] = state.kotobaScope.split("-").map(Number);
        return baseAll.filter((w) => w.bab >= a && w.bab <= b);
      }
      const bNum = Number(state.kotobaScope) || 1;
      return (KOTOBA_BY_BAB[bNum] || []).filter((w) => allowEd1 || isKotobaEd2(w));
    })();
    const poolMeta = typeof filterKotobaPool === "function"
      ? filterKotobaPool(scopeBaseWords, state.kotobaPoolFilter, filterMasteredSet, reviewSet)
      : { counts: { all: scopeBaseWords.length, unmastered: 0, review: 0 } };
    const poolCounts = poolMeta.counts;
    const scopeTitleShort = isSingleBab ? `Bab ${curBabNum}` : state.kotobaScope === "all" ? "Semua" : `Bab ${state.kotobaScope}`;

    const scopeOptions = [
      `<option value="all" ${state.kotobaScope === "all" ? "selected" : ""}>Semua Bab 1–25 (${allCount} kata)</option>`,
      `<option value="1-5" ${state.kotobaScope === "1-5" ? "selected" : ""}>Bab 1–5 (Dasar)</option>`,
      `<option value="6-10" ${state.kotobaScope === "6-10" ? "selected" : ""}>Bab 6–10 (Aksi &amp; Sifat)</option>`,
      `<option value="11-15" ${state.kotobaScope === "11-15" ? "selected" : ""}>Bab 11–15 (Bentuk-て)</option>`,
      `<option value="16-20" ${state.kotobaScope === "16-20" ? "selected" : ""}>Bab 16–20 (-Nai &amp; Biasa)</option>`,
      `<option value="21-25" ${state.kotobaScope === "21-25" ? "selected" : ""}>Bab 21–25 (Kalimat Majemuk)</option>`,
      `<option value="review" ${state.kotobaScope === "review" ? "selected" : ""}>🔁 Belum Hafal Tersimpan (${prof.kotoba.reviewIds.length} kata)</option>`,
      ...Array.from({ length: 25 }, (_, i) => i + 1).map((b) => {
        const len = (KOTOBA_BY_BAB[b] || []).filter((w) => allowEd1 || isKotobaEd2(w)).length;
        const sc = isRecallModeView ? prof.kotoba.recallChapterScores[b] : prof.kotoba.chapterScores[b];
        return `<option value="${b}" ${state.kotobaScope === String(b) ? "selected" : ""}>Bab ${b} (${len} kata${sc ? ` · ${isRecallModeView ? "✍️ " : ""}${sc.bestPct}%` : ""})</option>`;
      })
    ].join("");

    let stageHtml = "";
    if (total === 0 && state.kotobaFullPool.length === 0) {
      const isPoolEmpty = state.kotobaScope !== "review" && state.kotobaPoolFilter !== "all";
      stageHtml = `
        <div class="result-card" style="margin-top: 20px;">
          <p class="eyebrow">${isPoolEmpty ? "FILTER KOTOBA BERSIH" : "DEK KOTOBA KOSONG"}</p>
          <div class="result-score" style="font-size:26px;">${
            isPoolEmpty && state.kotobaPoolFilter === "unmastered"
              ? `Semua kata di ${esc(scopeTitleShort)} sudah hafal!`
              : isPoolEmpty && state.kotobaPoolFilter === "review"
              ? `Tidak ada kata ditandai ulang di ${esc(scopeTitleShort)}!`
              : "Belum ada kartu di dek ini!"
          }</div>
          <p class="result-msg">${
            isPoolEmpty
              ? "Hebat! Kembalikan filter ke 'Semua Kata' untuk meninjau ulang seluruh kata pada bab ini."
              : "Pilih salah satu Bab (1–25) atau \"Semua Bab\" di atas untuk mulai belajar dan tes Kotoba."
          }</p>
          ${isPoolEmpty
            ? `<button type="button" class="btn-primary" id="btnKotobaShowAllPool">Tampilkan Semua Kata (${poolCounts.all})</button>`
            : `<button type="button" class="btn-primary" id="btnKotobaStartBab1">Buka Kotoba Bab 1 →</button>`}
        </div>
      `;
    } else if (state.kotobaMode === "flip") {
      const pool = state.kotobaFullPool || [];
      const poolMasteredCount = pool.filter((w) => masteredSet.has(w.id)).length;
      const pct = pool.length > 0 ? Math.round((poolMasteredCount / pool.length) * 100) : 0;
      stageHtml = `
        <div class="kotoba-hud">
          <span id="kotobaFlipProgressBadge">Hafal: ${poolMasteredCount}/${pool.length} kata</span>
          <span class="streak-pill">🔥 Streak: ${state.kotobaStreak}</span>
        </div>
        <div class="progress-track" style="margin-top: 8px;">
          <div class="progress-fill" id="kotobaFlipProgressBar" style="width: ${pct}%"></div>
        </div>

        <div class="kotoba-grid-toolbar">
          <div class="kotoba-setting-pills">
            <button type="button" class="pill-btn" id="btnKotobaFlipAllOpen">👀 Buka Semua</button>
            <button type="button" class="pill-btn" id="btnKotobaFlipAllClose">🙈 Tutup Semua</button>
            <button type="button" class="pill-btn ${state.kotobaEmojiSize === "off" ? "" : "is-active"}" id="btnKotobaFlipEmoji">${state.kotobaEmojiSize === "off" ? "🖼️ Gambar" : "🙈 Gambar"}</button>
          </div>
          <div class="kotoba-setting-pills">
            <button type="button" class="filter-chip ${state.kotobaGridFilter === "all" ? "is-active" : ""}" data-kgrid-filter="all">Semua</button>
            <button type="button" class="filter-chip ${state.kotobaGridFilter === "unmastered" ? "is-active" : ""}" data-kgrid-filter="unmastered">Belum Hafal</button>
            <button type="button" class="filter-chip chip-green ${state.kotobaGridFilter === "mastered" ? "is-active" : ""}" data-kgrid-filter="mastered">Sudah Hafal</button>
          </div>
          <input type="search" class="kotoba-search-input" id="inpKotobaSearch" value="${esc(state.kotobaSearch)}" placeholder="🔍 Cari kana / romaji / arti..." aria-label="Cari kosakata">
        </div>

        <div id="kotobaGridContainer"></div>
      `;
    } else if (state.kotobaIdx >= total) {
      const sesTotal = state.kotobaSessionKnown + state.kotobaSessionReview;
      const pct = sesTotal > 0 ? Math.round((state.kotobaSessionKnown / sesTotal) * 100) : 100;
      const hasNextBatch = state.kotobaMode === "flip" && !state.kotobaIsWrongRetry && state.kotobaBatchSize !== "all" && (state.kotobaBatchOffset + total) < state.kotobaFullPool.length;
      const tuntasBanner = isSingleBab && state.kotobaMode !== "flip" && !state.kotobaIsWrongRetry
        ? (pct >= 80
          ? `<div class="cheatsheet-takeaway" style="margin-bottom:14px;">🏆 Selamat! ${state.kotobaMode === "recall" ? `Tes Hafalan Ketik (Isian) Bab ${curBabNum}` : `Kuis Akhir Kotoba Bab ${curBabNum}`} <strong>TUNTAS (${pct}%)</strong> dan tersimpan di pencapaian ${state.kotobaMode === "recall" ? "<strong>Achievement Isian (terpisah dari ABCD)</strong>" : "profil ABCD"}!</div>`
          : `<div class="cheatsheet-takeaway" style="margin-bottom:14px;">Skor ${state.kotobaMode === "recall" ? "Isian (Ketik)" : "Kuis Kotoba"} Bab ${curBabNum}: <strong>${pct}%</strong> (target tuntas ≥80%). Ulangi kata yang masih salah saja di bawah!</div>`)
        : "";
      const newAchBanner = state.kotobaMode === "recall" && Array.isArray(state.kotobaNewRecallAch) && state.kotobaNewRecallAch.length > 0
        ? `<div class="cheatsheet-takeaway" style="margin-bottom:14px;">🎉 <strong>Achievement Isian Baru Terbuka (${state.kotobaNewRecallAch.length}):</strong><div style="display:flex; flex-wrap:wrap; gap:6px; margin-top:6px;">${state.kotobaNewRecallAch.map((a) => `<span class="zone-pill zone-green">${a.icon} ${esc(a.title)}</span>`).join("")}</div></div>`
        : "";
      const replayBtnLabel = seenInfo && state.kotobaPreferRare && !state.kotobaIsWrongRetry
        ? (seenInfo.completedRounds > 0 && seenInfo.seenInRound === 0
          ? `🔄 Mulai Ronde ${seenInfo.round} (${seenInfo.total}/${seenInfo.total})`
          : `🎯 Lanjut Ronde ${seenInfo.round} (Sisa ${seenInfo.remainingInRound}/${seenInfo.total})`)
        : "🔀 Main Dek Ini Lagi";

      stageHtml = `
        <div class="result-card" style="margin-top: 20px;">
          ${tuntasBanner}
          ${newAchBanner}
          ${roundNoticeHtml}
          <p class="eyebrow">HASIL ${state.kotobaMode === "flip" ? "SESI FLASHCARD" : state.kotobaMode === "recall" ? "TES HAFALAN KETIK (ISIAN)" : state.kotobaMode === "final" ? "KUIS AKHIR KOTOBA" : "KUIS KOTOBA"}</p>
          <div class="result-score">${state.kotobaSessionKnown} / ${sesTotal} <span class="result-pct">(${pct}%)</span></div>
          <p class="result-msg">
            Benar/Hafal: <strong>${state.kotobaSessionKnown} kata</strong> · Salah/Ulang: <strong>${state.kotobaSessionReview} kata</strong> · Rekor Streak ${state.kotobaMode === "recall" ? "Isian" : "ABCD"}: <strong>🔥 ${state.kotobaMode === "recall" ? prof.kotoba.recallBestStreak : prof.kotoba.bestStreak}</strong>
          </p>
          ${seenInfo ? `<p class="result-msg" style="margin-top:4px;">🔁 Ronde ${seenInfo.round} · ${seenInfo.seenInRound}/${seenInfo.total} kata sudah keluar · Sisa ${seenInfo.remainingInRound}${seenInfo.completedRounds > 0 ? ` · 🏆 ${seenInfo.completedRounds} ronde sudah tuntas — lanjut ronde ${seenInfo.round}` : ""}</p>` : ""}
          ${state.kotobaMode === "recall" ? `
            <p class="result-msg" style="margin-top:4px;">Kartu unik bersih: <strong>${state.kotobaSessionCleanIds.length}</strong> / ${state.kotobaSessionTouchedIds.length} · Pencapaian Isian: <strong>🏅 ${recallAch.unlockedCount}/${recallAch.totalAchievements}</strong> · Bab Isian Tuntas: <strong>${recallAch.babTuntasCount}/25</strong></p>
          ` : ""}
          <div class="result-actions">
            ${state.kotobaSessionWrongIds.length > 0 ? `
              <button type="button" class="btn-primary" id="btnKotobaRetrySessionWrong">
                🔁 Ulangi ${state.kotobaSessionWrongIds.length} Kata Salah Saja
              </button>
            ` : ""}
            <button type="button" class="btn-secondary" id="btnKotobaReplay">${replayBtnLabel}</button>
            ${savedWrongForScope.length > 0 ? `
              <button type="button" class="btn-secondary" id="btnKotobaDrillSavedWrong">
                📌 Latih ${savedWrongForScope.length} Salah Tersimpan
              </button>
            ` : ""}
          </div>
        </div>
      `;
    } else {
      const qKind = getActiveKotobaQuestionKind();
      const showPromptRomaji = state.kotobaRomajiMode === "on";
      const showOptionRomaji = state.kotobaRomajiMode !== "off";

      if (qKind === "recall") {
        // TES HAFALAN KETIK (RECALL MURNI, 2 ARAH)
        const recallDir = getKotobaRecallDirForCard(cur);
        const isRecallFinal = isKotobaFinalMode();
        const allowAids = state.kotobaMode === "recall";
        if (allowAids && cur._bridgeNext) {
          state.kotobaRecallBridge = recallDir === "jp2id" ? "mcq" : "blocks";
          cur._bridgeNext = false;
        }
        if (allowAids && state.kotobaRecallBridge === "blocks" && recallDir === "id2jp" && state.kotobaBlockForId !== cur.id) {
          const built = buildKotobaKanaBlocks(cur);
          state.kotobaBlockForId = cur.id;
          state.kotobaBlockPool = built.blocks;
          state.kotobaBlockPicked = [];
        }
        if (allowAids && state.kotobaRecallBridge === "mcq" && recallDir === "jp2id") {
          ensureKotobaMcqOptionsForCard(cur);
        }
        const hintState = buildKotobaHintState(cur, state.kotobaRecallHintClicks);
        const retryInfo = state.kotobaRetryState[cur.id];
        const retryBadge = kotobaRepeatNoticeHtml(cur, {
          targetRetry: !!(retryInfo && retryInfo.needsRetry && !cur._retry),
          sessionRepeat: state.kotobaIsWrongRetry && !cur._retry
        });
        const hintBadge = state.kotobaRecallHintUsed
          ? `<span class="zone-pill zone-amber">💡 Pernah Dibantu</span>`
          : "";
        const dirLabel = recallDir === "jp2id" ? "🇯🇵→🇮🇩" : "🇮🇩→🇯🇵";
        const showAnswerTts = recallDir === "jp2id" || state.kotobaRecallAnswered;
        const hintHtml = allowAids && recallDir === "id2jp" && hintState.canHint ? `
          <div class="kotoba-recall-hint-row">
            <button type="button" class="pill-btn" id="btnKotobaRecallHint" ${hintState.isMax ? "disabled" : ""}>
              💡 Petunjuk ${hintState.clicks}/${hintState.maxReveal}
            </button>
            ${hintState.clicks > 0 ? `<span class="kotoba-hint-text">${esc(hintState.text)} <small>(${hintState.length} huruf)</small></span>` : ""}
          </div>
        ` : "";

        let bridgeToggleHtml = "";
        if (allowAids) {
          if (recallDir === "id2jp") {
            bridgeToggleHtml = `
              <button type="button" class="filter-chip ${state.kotobaRecallBridge === "blocks" ? "is-active" : ""}" data-kbridge="${state.kotobaRecallBridge === "blocks" ? "type" : "blocks"}">
                ${state.kotobaRecallBridge === "blocks" ? "⌨️ Kembali Ketik" : "🧩 Susun Blok Kana"}
              </button>
            `;
          } else {
            bridgeToggleHtml = `
              <button type="button" class="filter-chip ${state.kotobaRecallBridge === "mcq" ? "is-active" : ""}" data-kbridge="${state.kotobaRecallBridge === "mcq" ? "type" : "mcq"}">
                ${state.kotobaRecallBridge === "mcq" ? "⌨️ Kembali Ketik" : "🔤 Bantuan ABCD"}
              </button>
            `;
          }
        }

        let answerAreaHtml = "";
        if (allowAids && state.kotobaRecallBridge === "blocks" && recallDir === "id2jp" && !state.kotobaRecallAnswered) {
          const pickedText = state.kotobaBlockPicked.map((i) => (state.kotobaBlockPool[i] ? state.kotobaBlockPool[i].text : "")).join("");
          answerAreaHtml = `
            <div class="kotoba-blocks-card">
              <div class="kotoba-block-answer" aria-live="polite">${pickedText ? state.kotobaBlockPicked.map((i) => `<button type="button" class="kotoba-block is-picked" data-kblock-remove="${i}">${esc(state.kotobaBlockPool[i] ? state.kotobaBlockPool[i].text : "")}</button>`).join("") : `<span class="kotoba-block-placeholder">Ketuk blok kana di bawah…</span>`}</div>
              <div class="kotoba-block-pool">
                ${state.kotobaBlockPool.map((b, i) => `<button type="button" class="kotoba-block" data-kblock="${i}" ${state.kotobaBlockPicked.includes(i) ? "disabled" : ""}>${esc(b.text)}</button>`).join("")}
              </div>
              <div class="quiz-nav-row">
                <button type="button" class="btn-secondary" id="btnKotobaBlockUndo" ${state.kotobaBlockPicked.length ? "" : "disabled"}>↩ Hapus</button>
                <button type="button" class="btn-primary" id="btnKotobaBlockSubmit" ${pickedText ? "" : "disabled"}>Cek Susunan</button>
              </div>
            </div>
          `;
        } else if (allowAids && state.kotobaRecallBridge === "mcq" && recallDir === "jp2id" && !state.kotobaRecallAnswered) {
          answerAreaHtml = `
            <div class="options-grid">
              ${state.kotobaMcqOptions.map((opt, idx) => `
                <div class="option-row">
                  <button type="button" class="option-btn" data-krecall-mcq="${idx}">
                    <span class="option-key">${idx + 1}</span>
                    <div class="option-content"><span>${esc(opt.arti)}</span></div>
                  </button>
                </div>
              `).join("")}
            </div>
          `;
        } else if (!state.kotobaRecallAnswered) {
          answerAreaHtml = `
            <form class="input-quiz-form" id="kotobaRecallForm">
              <input
                type="text"
                class="quiz-text-input"
                id="kotobaRecallInput"
                value="${esc(state.kotobaRecallInput)}"
                placeholder="${recallDir === "jp2id" ? "Ketik arti bahasa Indonesia…" : "Ketik Romaji atau Kana…"}"
                autocomplete="off"
                autocapitalize="off"
                autocorrect="off"
                spellcheck="false"
                enterkeyhint="done"
              >
              <button type="submit" class="btn-primary">Cek Hafalan</button>
            </form>
          `;
        }

        const copyLockHtml = state.kotobaRecallCopyLockPending ? `
          <div class="feedback-box is-wrong" style="margin-top:10px;">
            <div class="feedback-title">🔒 Kunci Ketik Ulang</div>
            <p class="feedback-explain">Ketik ulang jawaban benar di bawah untuk membuka tombol Lanjut.</p>
            <form class="input-quiz-form" id="kotobaRecallCopyForm">
              <input
                type="text"
                class="quiz-text-input ${state.kotobaRecallCopyLockOk ? "is-correct" : ""}"
                id="kotobaRecallCopyInput"
                value="${esc(state.kotobaRecallCopyLockInput)}"
                placeholder="${recallDir === "jp2id" ? "Ketik ulang arti yang benar…" : "Ketik ulang kata Jepang yang benar…"}"
                autocomplete="off"
                spellcheck="false"
              >
              <button type="submit" class="btn-primary">Buka Lanjut</button>
            </form>
          </div>
        ` : "";

        stageHtml = `
          <div class="kotoba-hud">
            <span>Soal <strong>${state.kotobaIdx + 1}</strong> dari <strong>${total}</strong> (Bab ${cur.bab})</span>
            ${roundPillHtml}
            <span class="streak-pill">🔥 Streak: ${state.kotobaStreak}</span>
          </div>
          <div class="progress-track" style="margin-top: 8px; margin-bottom: 14px;">
            <div class="progress-fill" style="width: ${Math.round(((state.kotobaIdx + (state.kotobaRecallAnswered ? 1 : 0)) / total) * 100)}%"></div>
          </div>
          ${roundNoticeHtml}

          <div class="quiz-card">
            <div class="quiz-tag-row">
              <span class="quiz-type-badge">${isRecallFinal ? "🏆 Kuis Akhir" : "✍️ Tes Hafalan Ketik"} · ${dirLabel} · Bab ${cur.bab}${kotobaEditionBadgeHtml(cur)}</span>
              ${showAnswerTts ? ttsBtnHtml(cur.kana) : ""}
            </div>
            <div class="kotoba-recall-badges">${retryBadge}${hintBadge}</div>
            ${recallDir === "jp2id" ? `
              <div class="quiz-prompt">${esc(cur.kana)} ${shouldShowKotobaQuizKanji(cur) ? `(${esc(cur.kanji)})` : ""}</div>
              <p class="quiz-sub">Ketik arti bahasa Indonesia dari ingatan:</p>
            ` : `
              <div class="quiz-prompt" style="font-family:var(--font-body);">${esc(cur.arti)}</div>
              <p class="quiz-sub">Ketik bahasa Jepangnya dari ingatan (boleh <strong>Romaji</strong> maupun <strong>Kana/Kanji</strong>):</p>
            `}

            ${allowAids ? `<div class="kotoba-recall-tools">${bridgeToggleHtml}${recallDir === "id2jp" ? "" : `<span class="kbd-hint">Tanpa hint huruf untuk arah ini.</span>`}</div>` : ""}
            ${hintHtml}
            ${answerAreaHtml}

            ${state.kotobaRecallAnswered ? `
              <div class="feedback-box ${state.kotobaRecallOk ? "is-correct" : "is-wrong"}">
                <div class="feedback-title">${state.kotobaRecallOk ? "✓ Hafalan Tepat!" : "✕ Belum tepat — catat jawabannya:"}</div>
                <p class="feedback-explain">
                  ${cur.emoji && state.kotobaEmojiSize !== "off" ? `${cur.emoji} ` : ""}<strong class="jp">${esc(cur.kana)}</strong> ${cur.kanji ? `(${esc(cur.kanji)})` : ""} · <span class="romaji">${esc(cur.romaji)}</span> = <strong>${esc(cur.arti)}</strong>
                </p>
                ${state.kotobaRecallHintUsed ? `<p class="kbd-hint">Kartu ini masuk daftar Target Ulang (perlu bersih tanpa hint).</p>` : ""}
              </div>
              ${copyLockHtml}
              ${!state.kotobaRecallCopyLockPending ? `
                <div class="quiz-nav-row">
                  <span class="kbd-hint">Tekan Enter untuk lanjut</span>
                  <button type="button" class="btn-primary" id="btnNextKotobaRecall">
                    ${state.kotobaIdx + 1 < total ? "Soal Berikutnya →" : "Lihat Hasil Akhir →"}
                  </button>
                </div>
              ` : ""}
            ` : ""}
          </div>
        `;
      } else {
        // MCQ or EMOJI GUESS
        ensureKotobaMcqOptionsForCard(cur);
        const isEmojiMode = qKind === "emoji" && !!cur.emoji;
        const askJp = !isEmojiMode && state.kotobaDir !== "id2jp";
        const answered = state.kotobaMcqPicked !== null;
        const isRight = answered && state.kotobaMcqPicked === state.kotobaMcqCorrectIdx;
        const repeatNoticeHtml = kotobaRepeatNoticeHtml(cur, {
          sessionRepeat: state.kotobaIsWrongRetry && !cur._retry
        });
        stageHtml = `
          <div class="kotoba-hud">
            <span>Soal <strong>${state.kotobaIdx + 1}</strong> dari <strong>${total}</strong> (Bab ${cur.bab})</span>
            ${roundPillHtml}
            <span class="streak-pill">🔥 Streak: ${state.kotobaStreak}</span>
          </div>
          <div class="progress-track" style="margin-top: 8px; margin-bottom: 14px;">
            <div class="progress-fill" style="width: ${Math.round(((state.kotobaIdx + (answered ? 1 : 0)) / total) * 100)}%"></div>
          </div>
          ${roundNoticeHtml}

          <div class="quiz-card">
            <div class="quiz-tag-row">
              <span class="quiz-type-badge">${isEmojiMode ? `😀 Tebak dari Emot · Bab ${cur.bab}` : `${state.kotobaMode === "final" ? "🏆 Kuis Akhir Kotoba" : "⚡ Kuis Kotoba"} · Bab ${cur.bab}`}${kotobaEditionBadgeHtml(cur)}</span>
              ${askJp || isEmojiMode ? ttsBtnHtml(cur.kana) : ""}
            </div>
            ${repeatNoticeHtml ? `<div class="kotoba-recall-badges kotoba-repeat-notice">${repeatNoticeHtml}</div>` : ""}

            ${isEmojiMode ? `
              <div class="fc-quiz-emoji" aria-hidden="true">${cur.emoji}</div>
              <div class="quiz-prompt" style="font-family:var(--font-body);">Apa bahasa Jepang untuk emot &amp; arti "${esc(cur.arti)}"?</div>
              <p class="quiz-sub">Pilih kata Jepang yang paling tepat (klik 🔊 untuk dengar audio petunjuk):</p>
            ` : askJp ? `
              <div class="quiz-prompt">${esc(cur.kana)} ${shouldShowKotobaQuizKanji(cur) ? `(${esc(cur.kanji)})` : ""}</div>
              ${showPromptRomaji ? `<span class="romaji quiz-prompt-romaji">${esc(cur.romaji)}</span>` : ""}
              <p class="quiz-sub">Pilih arti bahasa Indonesia yang tepat:</p>
            ` : `
              ${getKotobaPromptEmojiHtml(cur, "mcq")}
              <div class="quiz-prompt" style="font-family:var(--font-body);">${esc(cur.arti)}</div>
              <p class="quiz-sub">Pilih kata bahasa Jepang yang tepat:</p>
            `}

            <div class="options-grid">
              ${state.kotobaMcqOptions.map((opt, idx) => {
                let cls = "";
                if (answered) {
                  if (idx === state.kotobaMcqCorrectIdx) cls = "is-correct";
                  else if (idx === state.kotobaMcqPicked) cls = "is-wrong";
                }
                const optShowsJp = isEmojiMode || !askJp;
                return `
                  <div class="option-row">
                    <button type="button" class="option-btn ${cls}" data-kmcq="${idx}" ${answered ? "disabled" : ""}>
                      <span class="option-key">${idx + 1}</span>
                      <div class="option-content">
                        <span class="option-jp">${esc(optShowsJp ? `${opt.kana}${shouldShowKotobaQuizKanji(opt) ? ` (${opt.kanji})` : ""}` : opt.arti)}</span>
                        ${optShowsJp && showOptionRomaji ? `<span class="romaji">${esc(opt.romaji)}</span>` : ""}
                      </div>
                    </button>
                    ${optShowsJp ? ttsBtnHtml(opt.kana, "tts-btn-opt") : ""}
                  </div>
                `;
              }).join("")}
            </div>

            ${answered ? `
              <div class="feedback-box ${isRight ? "is-correct" : "is-wrong"}">
                <div class="feedback-title">${isRight ? "✓ Tepat sekali!" : "✕ Belum tepat:"}</div>
                <p class="feedback-explain">
                  ${cur.emoji && state.kotobaEmojiSize !== "off" ? `${cur.emoji} ` : ""}<strong class="jp">${esc(cur.kana)}</strong> ${cur.kanji ? `(${esc(cur.kanji)})` : ""} [${esc(cur.romaji)}] = <strong>${esc(cur.arti)}</strong> (Bab ${cur.bab}).
                </p>
              </div>
              <div class="quiz-nav-row">
                <span class="kbd-hint">Pintasan: 1–4 pilih · Enter lanjut</span>
                <button type="button" class="btn-primary" id="btnNextKotobaMcq">
                  ${state.kotobaIdx + 1 < total ? "Soal Berikutnya →" : "Lihat Hasil Akhir →"}
                </button>
              </div>
            ` : ""}
          </div>
        `;
      }
    }

    const babTuntasCnt = ALL_CHAPTERS.filter((c) => prof.kotoba.chapterScores[c.num] && prof.kotoba.chapterScores[c.num].bestPct >= 80).length;
    const recallAchStripHtml = isRecallModeView ? `
      <div class="kotoba-setting-group" style="margin-top:10px; grid-column:1 / -1;">
        <span class="kotoba-setting-label">🏅 Achievement Khusus Kotoba Isian (Terpisah dari ABCD) · ${recallAch.unlockedCount}/${recallAch.totalAchievements} Terbuka · ${recallAch.babTuntasCount}/25 Bab Tuntas · Ketik Hafal: ${recallAch.masteredCount}/${recallAch.totalCards}</span>
        <div class="kotoba-setting-pills">
          ${recallAch.achievements.map((a) => `
            <span class="zone-pill ${a.unlocked ? "zone-green" : "zone-neutral"}" title="${esc(a.desc)} (${esc(a.progressText)})">
              ${a.icon} ${esc(a.title)} · ${a.unlocked ? "✓" : esc(a.progressText)}
            </span>
          `).join("")}
        </div>
      </div>
    ` : "";

    ws.innerHTML = `
      <section class="chapter-header ${romajiOffCls}">
        <div class="chapter-header-top">
          <span class="zone-pill zone-green">KOTOBA ARENA · BAB 1–25 (${allCount} KATA)</span>
          ${curBabScore ? `<span class="zone-pill ${curBabScore.bestPct >= 80 ? "zone-green" : "zone-amber"}">${curBabScore.bestPct >= 80 ? "✓ ABCD Tuntas" : "Skor ABCD"} Bab ${curBabNum}: ${curBabScore.bestPct}%</span>` : ""}
          ${curBabRecallScore ? `<span class="zone-pill ${curBabRecallScore.bestPct >= 80 ? "zone-green" : "zone-amber"}">${curBabRecallScore.bestPct >= 80 ? "✓ Isian Tuntas" : "Skor Isian"} Bab ${curBabNum}: ${curBabRecallScore.bestPct}%</span>` : ""}
          <span class="zone-pill zone-neutral">ABCD: ${babTuntasCnt}/25 Bab · Hafal ${activeMasteredCount}/${allCount}</span>
          <span class="zone-pill ${recallAch.unlockedCount > 0 ? "zone-green" : "zone-neutral"}">✍️ Isian: ${recallAch.babTuntasCount}/25 Bab · 🏅 ${recallAch.unlockedCount}/${recallAch.totalAchievements} Ach · ${recallAch.masteredCount}/${recallAch.totalCards}</span>
        </div>
        <h1 class="page-title">🃏 Kotoba Flashcard, Emot Visual, Tes Hafalan Ketik, &amp; Kuis Akhir</h1>
        <p class="page-lead">
          ${state.showEd1Archive && state.kotobaMode !== "final"
            ? `Menampilkan <strong>${allCount} kosakata Bab 1–25</strong>: <strong>Edisi 2 di paling atas</strong> + <strong>Arsip Edisi 1 di bawah</strong> (khusus referensi/latihan tambahan, tidak pernah masuk Kuis Akhir).`
            : `Fokus penuh pada <strong>${allCount} kosakata resmi Edisi 2 (Bab 1–25)</strong> yang masuk Tes Akhir. Istilah usang Edisi 1 disembunyikan (bisa dibuka lewat tombol <em>Arsip Ed. 1</em> bila diperlukan).`}
        </p>

        <div class="kotoba-controls-card">
          <div class="kotoba-filter-row">
            <label style="font-size:13px; font-weight:700; display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
              <span>Pilih Dek Bab:</span>
              <select class="kotoba-select" id="selKotobaScope">${scopeOptions}</select>
            </label>
            <div class="mode-switch-btns">
              ${savedWrongForScope.length > 0 ? `<button type="button" class="pill-btn chip-red" id="btnKotobaHeaderWrong">🔁 Salah Tersimpan (${savedWrongForScope.length})</button>` : ""}
              <button type="button" class="pill-btn" id="btnKotobaReshuffle">🔀 Acak Dek</button>
            </div>
          </div>

          <div class="kotoba-bab-strip" aria-label="Pilih cepat per Bab 1 sampai 25">
            <button type="button" class="kotoba-bab-pill ${state.kotobaScope === "all" ? "is-active" : ""}" data-kbab-pick="all">Semua</button>
            <button type="button" class="kotoba-bab-pill ${state.kotobaScope === "review" ? "is-active" : ""}" data-kbab-pick="review">🔁 Ulang (${prof.kotoba.reviewIds.length})</button>
            ${Array.from({ length: 25 }, (_, i) => i + 1).map((b) => {
              const list = (KOTOBA_BY_BAB[b] || []).filter((w) => allowEd1 || isKotobaEd2(w));
              let isDone = false;
              if (isRecallModeView) {
                isDone = getKotobaRecallBabStatus(b, prof.kotoba, ed2ByBab[b] || []).isTuntas;
              } else {
                const allKnown = list.length > 0 && list.every((w) => masteredSet.has(w.id));
                const sc = prof.kotoba.chapterScores[b];
                isDone = allKnown || !!(sc && sc.bestPct >= 80);
              }
              return `<button type="button" class="kotoba-bab-pill ${state.kotobaScope === String(b) ? "is-active" : ""} ${isDone ? "is-done" : ""}" data-kbab-pick="${b}">${isDone ? "✓ " : ""}Bab ${b}</button>`;
            }).join("")}
          </div>

          ${state.kotobaScope !== "review" ? `
            <div class="kotoba-pool-strip" aria-label="Filter Hafalan Per-Bab">
              <span class="kotoba-setting-label" style="margin-right:4px;">Filter ${esc(scopeTitleShort)}:</span>
              <button type="button" class="filter-chip ${state.kotobaPoolFilter === "all" ? "is-active" : ""}" data-kpool="all">Semua (${poolCounts.all})</button>
              <button type="button" class="filter-chip ${state.kotobaPoolFilter === "unmastered" ? "is-active" : ""}" data-kpool="unmastered">🎯 Belum Hafal (${poolCounts.unmastered})</button>
              <button type="button" class="filter-chip ${state.kotobaPoolFilter === "review" ? "is-active" : ""}" data-kpool="review">🔁 Ditandai Ulang (${poolCounts.review})</button>
            </div>
          ` : ""}

          <div class="mode-tabs" style="margin-top:0;" role="tablist">
            <button type="button" class="mode-tab ${state.kotobaMode === "flip" ? "is-active" : ""}" data-kmode="flip">🃏 Flip Kartu</button>
            <button type="button" class="mode-tab ${state.kotobaMode === "quiz" ? "is-active" : ""}" data-kmode="quiz">⚡ Kuis Kotoba (1–50)</button>
            <button type="button" class="mode-tab ${state.kotobaMode === "recall" ? "is-active" : ""}" data-kmode="recall">✍️ Tes Hafalan Ketik</button>
            <button type="button" class="mode-tab ${state.kotobaMode === "final" ? "is-active" : ""}" data-kmode="final">🏆 Kuis Akhir Kotoba${isSingleBab ? ` Bab ${curBabNum}` : ""}</button>
          </div>

          <div class="kotoba-settings-grid">
            <div class="kotoba-setting-group">
              <span class="kotoba-setting-label">Emot Visual (Kata Konkret)</span>
              <div class="kotoba-setting-pills">
                <button type="button" class="filter-chip ${state.kotobaEmojiSize === "large" ? "is-active" : ""}" data-kemoji="large">Gede (Biar Hafal!)</button>
                <button type="button" class="filter-chip ${state.kotobaEmojiSize === "normal" ? "is-active" : ""}" data-kemoji="normal">Normal</button>
                <button type="button" class="filter-chip ${state.kotobaEmojiSize === "off" ? "is-active" : ""}" data-kemoji="off">OFF</button>
              </div>
            </div>

            <div class="kotoba-setting-group">
              <span class="kotoba-setting-label">Setingan Romaji di Kotoba</span>
              <div class="kotoba-setting-pills">
                <button type="button" class="filter-chip ${state.kotobaRomajiMode === "on" ? "is-active" : ""}" data-krom="on">Romaji: ON</button>
                <button type="button" class="filter-chip ${state.kotobaRomajiMode === "back" ? "is-active" : ""}" data-krom="back">Intip di Jawaban</button>
                <button type="button" class="filter-chip ${state.kotobaRomajiMode === "off" ? "is-active" : ""}" data-krom="off">OFF (Murni Kana)</button>
              </div>
            </div>

            <div class="kotoba-setting-group">
              ${state.kotobaMode === "recall" ? `
                <span class="kotoba-setting-label">Jumlah Soal Isian (Custom)</span>
                <div class="kotoba-setting-pills">
                  ${[5, 10, 20, 30, 50].map((n) => `
                    <button type="button" class="filter-chip ${state.kotobaRecallCount === n ? "is-active" : ""}" data-krecall-count="${n}">${n}</button>
                  `).join("")}
                  <button type="button" class="filter-chip ${state.kotobaRecallCount === "all" ? "is-active" : ""}" data-krecall-count="all">🗂️ Semua</button>
                  <input type="number" min="1" max="50" id="inpKotobaRecallCount" class="kotoba-count-input" value="${state.kotobaRecallCount === "all" ? "" : state.kotobaRecallCount}" placeholder="Semua" title="Set jumlah soal isian custom (1–50)">
                </div>
              ` : `
                <span class="kotoba-setting-label">Jumlah Soal Kuis (Maks 50)</span>
                <div class="kotoba-setting-pills">
                  ${[10, 20, 30, 50].map((n) => `
                    <button type="button" class="filter-chip ${state.kotobaQuizCount === n ? "is-active" : ""}" data-kcount="${n}">${n}</button>
                  `).join("")}
                  <input type="number" min="1" max="50" id="inpKotobaQuizCount" class="kotoba-count-input" value="${state.kotobaQuizCount}" title="Set jumlah soal (1–50, maks 50)">
                </div>
              `}
            </div>

            <div class="kotoba-setting-group">
              <span class="kotoba-setting-label">${state.kotobaMode === "recall" ? "Arah Tes Hafalan Ketik" : "Arah Uji &amp; Setingan Sesi"}</span>
              <div class="kotoba-setting-pills">
                ${state.kotobaMode === "recall" ? `
                  <button type="button" class="filter-chip ${state.kotobaRecallDir === "id2jp" ? "is-active" : ""}" data-krecall-dir="id2jp">🇮🇩→🇯🇵</button>
                  <button type="button" class="filter-chip ${state.kotobaRecallDir === "jp2id" ? "is-active" : ""}" data-krecall-dir="jp2id">🇯🇵→🇮🇩</button>
                  <button type="button" class="filter-chip ${state.kotobaRecallDir === "mixed" ? "is-active" : ""}" data-krecall-dir="mixed">🔀 Campur 2 Arah</button>
                ` : `
                  <button type="button" class="filter-chip ${state.kotobaDir === "jp2id" ? "is-active" : ""}" data-kdir="jp2id">🇯🇵→🇮🇩</button>
                  <button type="button" class="filter-chip ${state.kotobaDir === "id2jp" ? "is-active" : ""}" data-kdir="id2jp">🇮🇩→🇯🇵</button>
                  <button type="button" class="filter-chip ${state.kotobaDir === "emoji" ? "is-active" : ""}" data-kdir="emoji">😀 Tebak Emot</button>
                `}
                ${state.kotobaMode === "quiz" ? `
                  <button type="button" class="filter-chip ${state.kotobaQuizEmojiOnId2Jp ? "is-active" : ""}" id="btnKotobaQuizEmojiId2Jp" title="Tampilkan emot visual saat soal arah 🇮🇩→🇯🇵">🖼️ Gambar 🇮🇩→🇯🇵: ${state.kotobaQuizEmojiOnId2Jp ? "ON" : "OFF"}</button>
                  <button type="button" class="filter-chip ${state.kotobaAutoRequeue ? "is-active" : ""}" id="btnKotobaAutoRequeue" title="Ulangi otomatis kata yang salah dijawab di sesi ini">🔁 Auto-Retry: ${state.kotobaAutoRequeue ? "ON" : "OFF"}</button>
                ` : ""}
                <button type="button" class="filter-chip ${state.kotobaAutoAudio ? "is-active" : ""}" id="btnKotobaAutoAudio">🔊 Auto: ${state.kotobaAutoAudio ? "ON" : "OFF"}</button>
                <button type="button" class="filter-chip ${state.showEd1Archive ? "is-active" : ""}" id="btnToggleKotobaEd1" title="Tampilkan kosakata arsip Edisi 1 di paling bawah (tidak pernah masuk Kuis Akhir)">📚 Arsip Ed. 1: ${state.showEd1Archive ? "ON" : "OFF"}</button>
              </div>
            </div>

            ${(state.kotobaMode === "quiz" || state.kotobaMode === "recall" || state.kotobaMode === "final") && seenInfo ? `
              <div class="kotoba-setting-group">
                <span class="kotoba-setting-label">🔁 Ronde ${seenInfo.round} · Sudah keluar ${seenInfo.seenInRound}/${seenInfo.total} · Sisa ${seenInfo.remainingInRound} (belum pernah keluar: ${seenInfo.unseenCount})</span>
                <div class="kotoba-setting-pills">
                  <button type="button" class="filter-chip ${state.kotobaPreferRare ? "is-active" : ""}" id="btnKotobaPreferRare" title="Prioritaskan kata yang paling jarang atau belum pernah keluar di mode ini">🎯 Jarang Keluar: ${state.kotobaPreferRare ? "ON" : "OFF"}</button>
                  ${seenInfo.totalSeen > 0 ? `<button type="button" class="filter-chip" id="btnKotobaResetSeen" title="Reset hitungan keluar untuk dek & mode ini">🔄 Reset Riwayat Keluar</button>` : ""}
                </div>
              </div>
            ` : ""}

            ${state.kotobaMode === "recall" ? `
              <div class="kotoba-setting-group">
                <span class="kotoba-setting-label">Pendamping Hafalan Ketik</span>
                <div class="kotoba-setting-pills">
                  <button type="button" class="filter-chip ${state.kotobaAutoRequeue ? "is-active" : ""}" id="btnKotobaAutoRequeue">🔁 Auto-Retry: ${state.kotobaAutoRequeue ? "ON" : "OFF"}</button>
                  <button type="button" class="filter-chip ${state.kotobaRecallCopyLock ? "is-active" : ""}" id="btnKotobaRecallCopyLock">🔒 Copy-Lock: ${state.kotobaRecallCopyLock ? "ON" : "OFF"}</button>
                  <button type="button" class="filter-chip ${state.kotobaRecallAutoKana ? "is-active" : ""}" id="btnKotobaRecallAutoKana">⌨️ Auto-Kana: ${state.kotobaRecallAutoKana ? "ON" : "OFF"}</button>
                </div>
              </div>
            ` : ""}

            ${state.kotobaMode === "flip" ? `
              <div class="kotoba-setting-group">
                <span class="kotoba-setting-label">Tampil Kartu (${isSingleBab ? `Bab ${curBabNum}` : "Dek Ini"})</span>
                <div class="kotoba-setting-pills">
                  ${[["5","🎯 5 Fokus"],["10","10 Kartu"],["15","15 Kartu"],["all","🗂️ Semua"]].map(([val, lbl]) => `
                    <button type="button" class="filter-chip ${getActiveKotobaBatchSize(state.kotobaScope) === val ? "is-active" : ""}" data-kbatch="${val}">${lbl}</button>
                  `).join("")}
                </div>
              </div>
              <div class="kotoba-setting-group">
                <span class="kotoba-setting-label">Reset Hafalan Dek Ini</span>
                <div class="kotoba-setting-pills">
                  <button type="button" class="filter-chip chip-red" id="btnKotobaResetDeckMastery">🔄 Reset Hafal Dek Ini</button>
                </div>
              </div>
            ` : ""}
            ${recallAchStripHtml}
          </div>
        </div>
      </section>

      <div id="chapterBody" class="${romajiOffCls}">${stageHtml}</div>
    `;

    document.getElementById("selKotobaScope").addEventListener("change", (e) => {
      openKotobaFlashcard(e.target.value, state.kotobaMode);
    });
    ws.querySelectorAll("[data-kbab-pick]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openKotobaFlashcard(btn.dataset.kbabPick, state.kotobaMode);
      });
    });
    ws.querySelectorAll("[data-kmode]").forEach((btn) => {
      btn.addEventListener("click", () => openKotobaFlashcard(state.kotobaScope, btn.dataset.kmode));
    });
    ws.querySelectorAll("[data-kemoji]").forEach((btn) => {
      btn.addEventListener("click", () => {
        setKotobaEmojiSize(btn.dataset.kemoji);
        renderKotobaView();
      });
    });
    ws.querySelectorAll("[data-krom]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.kotobaRomajiMode = btn.dataset.krom;
        persistPrefs();
        renderKotobaView();
      });
    });
    ws.querySelectorAll("[data-kcount]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.kotobaQuizCount = clampKotobaQuizCount(btn.dataset.kcount);
        persistPrefs();
        if (state.kotobaMode !== "flip") openKotobaFlashcard(state.kotobaScope, state.kotobaMode);
        else renderKotobaView();
      });
    });
    const inpCount = document.getElementById("inpKotobaQuizCount");
    if (inpCount) {
      inpCount.addEventListener("change", () => {
        state.kotobaQuizCount = clampKotobaQuizCount(inpCount.value);
        inpCount.value = String(state.kotobaQuizCount);
        persistPrefs();
        if (state.kotobaMode !== "flip") openKotobaFlashcard(state.kotobaScope, state.kotobaMode);
        else renderKotobaView();
      });
    }
    ws.querySelectorAll("[data-kdir]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.kotobaDir = btn.dataset.kdir;
        persistPrefs();
        if (state.kotobaMode === "quiz") openKotobaFlashcard(state.kotobaScope, "quiz");
        else { state.kotobaFlipped = false; renderKotobaView(); }
      });
    });
    ws.querySelectorAll("[data-krecall-dir]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.kotobaRecallDir = sanitizeKotobaRecallDir(btn.dataset.krecallDir);
        persistPrefs();
        openKotobaFlashcard(state.kotobaScope, "recall");
      });
    });
    ws.querySelectorAll("[data-krecall-count]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.kotobaRecallCount = sanitizeKotobaRecallCount(btn.dataset.krecallCount);
        persistPrefs();
        openKotobaFlashcard(state.kotobaScope, "recall");
      });
    });
    const inpRecallCount = document.getElementById("inpKotobaRecallCount");
    if (inpRecallCount) {
      inpRecallCount.addEventListener("change", () => {
        state.kotobaRecallCount = sanitizeKotobaRecallCount(inpRecallCount.value);
        inpRecallCount.value = state.kotobaRecallCount === "all" ? "" : String(state.kotobaRecallCount);
        persistPrefs();
        openKotobaFlashcard(state.kotobaScope, "recall");
      });
    }
    const btnPreferRare = document.getElementById("btnKotobaPreferRare");
    if (btnPreferRare) {
      btnPreferRare.addEventListener("click", () => {
        state.kotobaPreferRare = !state.kotobaPreferRare;
        persistPrefs();
        openKotobaFlashcard(state.kotobaScope, state.kotobaMode);
      });
    }
    const btnResetSeen = document.getElementById("btnKotobaResetSeen");
    if (btnResetSeen) {
      btnResetSeen.addEventListener("click", () => {
        const p = activeProfile();
        ensureProfileKotoba(p);
        const modeKey = state.kotobaMode;
        if (modeKey === "quiz" || modeKey === "recall" || modeKey === "final") {
          const seenMap = p.kotoba.seenCounts[modeKey] || {};
          (state.kotobaFullPool || []).forEach((w) => {
            if (w && w.id) delete seenMap[w.id];
          });
          state.kotobaRoundNotice = null;
          persistProfiles();
          openKotobaFlashcard(state.kotobaScope, state.kotobaMode);
        }
      });
    }
    ws.querySelectorAll("[data-kbatch]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const val = sanitizeKotobaBatchSize(btn.dataset.kbatch);
        state.kotobaBatchByScope[state.kotobaScope] = val;
        state.kotobaGridPage = 0;
        state.kotobaFlippedMap = {};
        persistPrefs();
        renderKotobaView();
      });
    });
    const btnResetDeck = document.getElementById("btnKotobaResetDeckMastery");
    if (btnResetDeck) {
      btnResetDeck.addEventListener("click", () => {
        const p = activeProfile();
        ensureProfileKotoba(p);
        const deckIds = new Set((state.kotobaFullPool || []).map((w) => w.id));
        p.kotoba.masteredIds = p.kotoba.masteredIds.filter((id) => !deckIds.has(id));
        p.kotoba.reviewIds = p.kotoba.reviewIds.filter((id) => !deckIds.has(id));
        persistProfiles();
        openKotobaFlashcard(state.kotobaScope, "flip");
      });
    }
    document.getElementById("btnKotobaAutoAudio").addEventListener("click", () => {
      state.kotobaAutoAudio = !state.kotobaAutoAudio;
      persistPrefs();
      renderKotobaView();
    });
    const btnQuizEmojiId2Jp = document.getElementById("btnKotobaQuizEmojiId2Jp");
    if (btnQuizEmojiId2Jp) {
      btnQuizEmojiId2Jp.addEventListener("click", () => {
        state.kotobaQuizEmojiOnId2Jp = !state.kotobaQuizEmojiOnId2Jp;
        persistPrefs();
        renderKotobaView();
      });
    }
    const btnAutoRetry = document.getElementById("btnKotobaAutoRequeue");
    if (btnAutoRetry) {
      btnAutoRetry.addEventListener("click", () => {
        state.kotobaAutoRequeue = !state.kotobaAutoRequeue;
        persistPrefs();
        renderKotobaView();
      });
    }
    const btnRecallCopyLock = document.getElementById("btnKotobaRecallCopyLock");
    if (btnRecallCopyLock) {
      btnRecallCopyLock.addEventListener("click", () => {
        state.kotobaRecallCopyLock = !state.kotobaRecallCopyLock;
        persistPrefs();
        renderKotobaView();
      });
    }
    const btnRecallAutoKana = document.getElementById("btnKotobaRecallAutoKana");
    if (btnRecallAutoKana) {
      btnRecallAutoKana.addEventListener("click", () => {
        state.kotobaRecallAutoKana = !state.kotobaRecallAutoKana;
        persistPrefs();
        renderKotobaView();
      });
    }
    const btnToggleKotobaEd1 = document.getElementById("btnToggleKotobaEd1");
    if (btnToggleKotobaEd1) {
      btnToggleKotobaEd1.addEventListener("click", () => {
        state.showEd1Archive = !state.showEd1Archive;
        persistPrefs();
        openKotobaFlashcard(state.kotobaScope, state.kotobaMode);
      });
    }
    document.getElementById("btnKotobaReshuffle").addEventListener("click", () => {
      openKotobaFlashcard(state.kotobaScope, state.kotobaMode);
    });
    const btnHeadWrong = document.getElementById("btnKotobaHeaderWrong");
    if (btnHeadWrong) {
      btnHeadWrong.addEventListener("click", () => {
        openKotobaFlashcard(state.kotobaScope, state.kotobaMode === "flip" ? "final" : state.kotobaMode, savedWrongForScope);
      });
    }

    const btnStartBab1 = document.getElementById("btnKotobaStartBab1");
    if (btnStartBab1) btnStartBab1.addEventListener("click", () => openKotobaFlashcard("1", state.kotobaMode));
    const btnShowAllPool = document.getElementById("btnKotobaShowAllPool");
    if (btnShowAllPool) {
      btnShowAllPool.addEventListener("click", () => {
        state.kotobaPoolFilter = "all";
        openKotobaFlashcard(state.kotobaScope, state.kotobaMode);
      });
    }
    ws.querySelectorAll("[data-kpool]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.kotobaPoolFilter = sanitizeKotobaPoolFilter(btn.dataset.kpool);
        openKotobaFlashcard(state.kotobaScope, state.kotobaMode);
      });
    });
    const btnRetrySesWrong = document.getElementById("btnKotobaRetrySessionWrong");
    if (btnRetrySesWrong) {
      btnRetrySesWrong.addEventListener("click", () => {
        openKotobaFlashcard(state.kotobaScope, state.kotobaMode, state.kotobaSessionWrongIds);
      });
    }
    const btnNextBatch = document.getElementById("btnKotobaNextBatch");
    if (btnNextBatch) {
      btnNextBatch.addEventListener("click", () => {
        state.kotobaBatchOffset += deck.length;
        state.kotobaDeck = sliceKotobaBatch();
        state.kotobaIdx = 0;
        state.kotobaFlipped = false;
        state.kotobaSessionKnown = 0;
        state.kotobaSessionReview = 0;
        state.kotobaSessionWrongIds = [];
        state.kotobaRequeueCounts = {};
        state.kotobaRetryState = {};
        state.kotobaConsecutiveWrong = {};
        resetKotobaRecallQuestionState();
        renderKotobaView();
      });
    }
    const btnGoFinalFinish = document.getElementById("btnKotobaGoFinalFromFinish");
    if (btnGoFinalFinish) btnGoFinalFinish.addEventListener("click", () => openKotobaFlashcard(state.kotobaScope, "final"));
    const btnReplay = document.getElementById("btnKotobaReplay");
    if (btnReplay) btnReplay.addEventListener("click", () => openKotobaFlashcard(state.kotobaScope, state.kotobaMode));
    const btnDrillSaved = document.getElementById("btnKotobaDrillSavedWrong");
    if (btnDrillSaved) {
      btnDrillSaved.addEventListener("click", () => openKotobaFlashcard(state.kotobaScope, "final", savedWrongForScope));
    }

    if (state.kotobaMode === "flip") {
      renderKotobaFlipGrid();
      const btnOpenAll = document.getElementById("btnKotobaFlipAllOpen");
      if (btnOpenAll) {
        btnOpenAll.addEventListener("click", () => {
          const { visible } = getKotobaGridPageInfo(getFilteredKotobaFlipPool());
          visible.forEach((w) => { state.kotobaFlippedMap[w.id] = true; });
          renderKotobaFlipGrid();
        });
      }
      const btnCloseAll = document.getElementById("btnKotobaFlipAllClose");
      if (btnCloseAll) {
        btnCloseAll.addEventListener("click", () => {
          const { visible } = getKotobaGridPageInfo(getFilteredKotobaFlipPool());
          visible.forEach((w) => { state.kotobaFlippedMap[w.id] = false; });
          renderKotobaFlipGrid();
        });
      }
      const btnFlipEmoji = document.getElementById("btnKotobaFlipEmoji");
      if (btnFlipEmoji) {
        btnFlipEmoji.addEventListener("click", () => {
          toggleKotobaEmojiVisibility();
          renderKotobaView();
        });
      }
      ws.querySelectorAll("[data-kgrid-filter]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.kotobaGridFilter = btn.dataset.kgridFilter;
          state.kotobaGridPage = 0;
          renderKotobaView();
        });
      });
      const inpSearch = document.getElementById("inpKotobaSearch");
      if (inpSearch) {
        inpSearch.addEventListener("input", () => {
          state.kotobaSearch = inpSearch.value;
          state.kotobaGridPage = 0;
          renderKotobaFlipGrid();
        });
      }
    }

    const btnRev = document.getElementById("btnJudgeReview");
    if (btnRev) btnRev.addEventListener("click", () => markKotobaCard(false));
    const btnKwn = document.getElementById("btnJudgeKnown");
    if (btnKwn) btnKwn.addEventListener("click", () => markKotobaCard(true));

    ws.querySelectorAll("[data-kmcq]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (state.kotobaMcqPicked !== null) return;
        state.kotobaMcqPicked = Number(btn.dataset.kmcq);
        if (state.kotobaAutoAudio && cur) speakJapanese(cur.kana);
        renderKotobaView();
      });
    });
    const btnNextMcq = document.getElementById("btnNextKotobaMcq");
    if (btnNextMcq) {
      btnNextMcq.addEventListener("click", () => {
        markKotobaCard(state.kotobaMcqPicked === state.kotobaMcqCorrectIdx);
      });
    }

    const recallForm = document.getElementById("kotobaRecallForm");
    const recallInput = document.getElementById("kotobaRecallInput");
    if (recallInput && !state.kotobaRecallAnswered && window.innerWidth > 820) recallInput.focus();
    if (recallForm) {
      recallForm.addEventListener("submit", (e) => {
        e.preventDefault();
        if (!state.kotobaRecallAnswered) submitKotobaRecall(recallInput.value);
      });
    }
    if (recallInput) {
      recallInput.addEventListener("input", () => {
        const card = state.kotobaDeck[state.kotobaIdx];
        const dir = getKotobaRecallDirForCard(card);
        let next = recallInput.value;
        if (state.kotobaRecallAutoKana && dir === "id2jp") {
          next = convertLiveRomajiInput(next);
          if (next !== recallInput.value) {
            recallInput.value = next;
            try { recallInput.setSelectionRange(next.length, next.length); } catch {}
          }
        }
        state.kotobaRecallInput = next;
      });
    }
    const btnHint = document.getElementById("btnKotobaRecallHint");
    if (btnHint) {
      btnHint.addEventListener("click", () => {
        const card = state.kotobaDeck[state.kotobaIdx];
        const hint = buildKotobaHintState(card, state.kotobaRecallHintClicks + 1);
        state.kotobaRecallHintClicks = hint.clicks;
        if (hint.clicks > 0) state.kotobaRecallHintUsed = true;
        renderKotobaView();
      });
    }
    ws.querySelectorAll("[data-kbridge]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const bridge = btn.dataset.kbridge === "blocks" || btn.dataset.kbridge === "mcq" ? btn.dataset.kbridge : "type";
        state.kotobaRecallBridge = bridge;
        state.kotobaBlockForId = "";
        state.kotobaBlockPicked = [];
        if (bridge === "mcq") prepareKotobaMcqOptions();
        renderKotobaView();
      });
    });
    ws.querySelectorAll("[data-kblock]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.kblock);
        if (!Number.isFinite(idx) || state.kotobaBlockPicked.includes(idx)) return;
        state.kotobaBlockPicked.push(idx);
        renderKotobaView();
      });
    });
    ws.querySelectorAll("[data-kblock-remove]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.kblockRemove);
        state.kotobaBlockPicked = state.kotobaBlockPicked.filter((x) => x !== idx);
        renderKotobaView();
      });
    });
    const btnBlockUndo = document.getElementById("btnKotobaBlockUndo");
    if (btnBlockUndo) {
      btnBlockUndo.addEventListener("click", () => {
        state.kotobaBlockPicked.pop();
        renderKotobaView();
      });
    }
    const btnBlockSubmit = document.getElementById("btnKotobaBlockSubmit");
    if (btnBlockSubmit) {
      btnBlockSubmit.addEventListener("click", () => {
        const card = state.kotobaDeck[state.kotobaIdx];
        const dir = getKotobaRecallDirForCard(card);
        const assembled = state.kotobaBlockPicked.map((i) => (state.kotobaBlockPool[i] ? state.kotobaBlockPool[i].text : "")).join("");
        const ok = isKotobaRecallAnswerCorrect(assembled, card, dir);
        state.kotobaRecallInput = assembled;
        finalizeKotobaRecallAnswer(ok, { bridge: true });
      });
    }
    ws.querySelectorAll("[data-krecall-mcq]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (state.kotobaRecallAnswered) return;
        const pick = Number(btn.dataset.krecallMcq);
        const ok = pick === state.kotobaMcqCorrectIdx;
        state.kotobaMcqPicked = pick;
        finalizeKotobaRecallAnswer(ok, { bridge: true });
      });
    });
    const recallCopyForm = document.getElementById("kotobaRecallCopyForm");
    if (recallCopyForm) {
      const copyInput = document.getElementById("kotobaRecallCopyInput");
      if (copyInput) {
        copyInput.focus();
        copyInput.addEventListener("input", () => {
          const card = state.kotobaDeck[state.kotobaIdx];
          const dir = getKotobaRecallDirForCard(card);
          let next = copyInput.value;
          if (state.kotobaRecallAutoKana && dir === "id2jp") {
            next = convertLiveRomajiInput(next);
            if (next !== copyInput.value) {
              copyInput.value = next;
              try { copyInput.setSelectionRange(next.length, next.length); } catch {}
            }
          }
          state.kotobaRecallCopyLockInput = next;
        });
      }
      recallCopyForm.addEventListener("submit", (e) => {
        e.preventDefault();
        submitKotobaRecallCopy(copyInput ? copyInput.value : "");
      });
    }
    const btnNextRecall = document.getElementById("btnNextKotobaRecall");
    if (btnNextRecall) {
      btnNextRecall.addEventListener("click", () => {
        const card = state.kotobaDeck[state.kotobaIdx];
        markKotobaCard(state.kotobaRecallOk, {
          dir: getKotobaRecallDirForCard(card),
          hintUsed: state.kotobaRecallHintUsed,
          bridgeUsed: state.kotobaRecallBridgeUsed
        });
      });
    }
  }

  // ===== REFERENSI MINNA NO NIHONGO (11 KATEGORI) =====
  function getRefCategory(id) {
    return REFERENCES.find((r) => r.id === id) || REFERENCES[0];
  }

  function openReferences(refId, tab, opts) {
    stopKaiwaPlayback();
    const fromHistory = !!(opts && opts.fromHistory);
    const nextId = refId || state.selectedRefId;
    const nextTab = tab || "materi";
    if (nextId === "mensetsu") {
      state.view = "references";
      state.selectedNum = null;
      state.selectedRefId = "mensetsu";
      state.refTab = nextTab;
      state.activeTab = nextTab === "kuis" ? "kuis" : "materi";
      state.activeRefQuizObj = null;
      state.mensetsuMode = nextTab === "kuis" ? "quiz" : "list";
      if (state.mensetsuMode === "quiz" && (!fromHistory || !state.mensetsuQuizDeck.length)) {
        state.mensetsuQuizDeck = buildMensetsuQuizDeck(MENSETSU_DATA.questions);
        state.mensetsuQuizIdx = 0;
        state.mensetsuQuizPicked = null;
        state.mensetsuQuizCorrect = 0;
      }
      updateCheatButtonLabel();
      renderSidebar();
      renderReferencesView();
      if (!fromHistory) window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const sameTarget = state.view === "references"
      && state.selectedRefId === nextId
      && state.refTab === nextTab
      && state.activeRefQuizObj
      && state.activeRefQuizObj.refId !== "mix";
    state.view = "references";
    state.selectedNum = null;
    if (refId) state.selectedRefId = refId;
    state.refTab = nextTab;
    state.activeTab = state.refTab === "kuis" ? "kuis" : "materi";
    if (fromHistory && sameTarget) {
      updateCheatButtonLabel();
      renderSidebar();
      renderReferencesView();
      return;
    }
    const refCat = getRefCategory(state.selectedRefId);
    state.activeRefQuizObj = {
      num: "Ref",
      isFinalExam: true,
      isRefQuiz: true,
      refId: refCat.id,
      title: `Kuis Referensi: ${refCat.title}`,
      questions: refCat.questions
    };
    resetQuiz(refCat.questions.map((_, i) => i), `Kuis ${refCat.title} (${refCat.questions.length} Soal)`, false);
    updateCheatButtonLabel();
    renderSidebar();
    renderReferencesView();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Kuis acak gabungan semua kategori referensi (dipakai tombol & rute #/ref/mix/kuis).
  function openRefMixQuiz() {
    stopKaiwaPlayback();
    const pool = REFERENCES.flatMap((r) => r.questions);
    const shuffled = [...pool].sort(() => Math.random() - 0.5).slice(0, 20);
    state.view = "references";
    state.selectedNum = null;
    state.refTab = "kuis";
    state.activeTab = "kuis";
    state.activeRefQuizObj = {
      num: "Ref",
      isFinalExam: true,
      isRefQuiz: true,
      refId: "mix",
      title: "Kuis Acak Semua Referensi (20 Soal)",
      questions: shuffled
    };
    resetQuiz(shuffled.map((_, i) => i), "Kuis Acak Semua Referensi (20 Soal)", false);
    updateCheatButtonLabel();
    renderSidebar();
    renderReferencesView();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const REF_GROUPS = [
    { id: "waktu_angka", label: "🔢 Angka, Waktu & Tata Bahasa", ids: ["angka", "tanggal", "tanya_adverbia", "antonim", "konjugasi_partikel"] },
    { id: "keseharian", label: "🏠 Rumah, Makanan & Tubuh", ids: ["warna", "makanan", "keluarga", "tubuh", "olahraga", "rumah"] },
    { id: "kota_kerja", label: "🚉 Kota, Transpor & Profesi", ids: ["stasiun", "kota", "profesi", "atm_pos", "lalu_lintas", "depato_libur"] },
    { id: "budaya_mensetsu", label: "🎭 Salam, Budaya & Mensetsu", ids: ["budaya", "aisatsu", "survival", "aksi_sapaan", "mensetsu"] }
  ];

  function renderReferencesView() {
    syncRoute();
    const ws = document.getElementById("workspace");
    const isMixQuizActive = state.refTab === "kuis" && !!(state.activeRefQuizObj && state.activeRefQuizObj.refId === "mix");
    const isMensetsu = state.selectedRefId === "mensetsu" && !isMixQuizActive;
    const cat = getRefCategory(isMensetsu ? null : state.selectedRefId);
    const totalRefQ = REFERENCES.reduce((s, r) => s + r.questions.length, 0);
    const prof = activeProfile();
    ensureExtendedProfileFields(prof);
    const refScores = prof.refs || {};
    const msPracticedCount = (prof.mensetsu && Array.isArray(prof.mensetsu.practicedIds)) ? prof.mensetsu.practicedIds.length : 0;

    const activeGroupId = REF_GROUPS.some((g) => g.id === state.refGroupFilter) ? state.refGroupFilter : "all";
    state.refGroupFilter = activeGroupId;
    const activeGroup = REF_GROUPS.find((g) => g.id === activeGroupId) || null;
    const groupSet = activeGroup ? new Set(activeGroup.ids) : null;
    const activeId = isMensetsu ? "mensetsu" : cat.id;
    const visibleRefs = groupSet ? REFERENCES.filter((r) => groupSet.has(r.id) || r.id === activeId) : REFERENCES;
    const showMensetsuCard = !groupSet || groupSet.has("mensetsu") || activeId === "mensetsu";
    const countForGroup = (g) => g.ids.reduce((acc, id) => {
      if (id === "mensetsu") return acc + 1;
      return acc + (REFERENCES.some((r) => r.id === id) ? 1 : 0);
    }, 0);

    const groupFilterHtml = `
      <div class="mode-tabs" role="tablist" aria-label="Filter kelompok referensi" style="margin-bottom:10px; flex-wrap:wrap;">
        <button type="button" class="mode-tab ${activeGroupId === "all" ? "is-active" : ""}" data-refgroup="all" role="tab">
          📚 Semua (${REFERENCES.length + 1})
        </button>
        ${REF_GROUPS.map((g) => `
          <button type="button" class="mode-tab ${activeGroupId === g.id ? "is-active" : ""}" data-refgroup="${esc(g.id)}" role="tab">
            ${esc(g.label)} (${countForGroup(g)})
          </button>
        `).join("")}
      </div>
    `;

    const catGridHtml = `
      ${groupFilterHtml}
      <div class="ref-cat-grid" role="tablist" aria-label="Pilih kategori referensi">
        ${visibleRefs.map((r) => {
          const sc = refScores[r.id];
          return `
            <button type="button" class="ref-cat-btn ${!isMensetsu && r.id === cat.id ? "is-active" : ""}" data-ref-id="${esc(r.id)}">
              <span class="ref-cat-icon" aria-hidden="true">${r.icon}</span>
              <span class="ref-cat-name">${esc(r.title)}</span>
              <span class="ref-cat-count">${sc ? `Skor ${sc.bestPct}% · ` : ""}${r.questions.length} soal kuis</span>
            </button>
          `;
        }).join("")}
        ${showMensetsuCard ? `
        <button type="button" class="ref-cat-btn ${isMensetsu ? "is-active" : ""}" data-ref-id="mensetsu">
          <span class="ref-cat-icon" aria-hidden="true">🎤</span>
          <span class="ref-cat-name">Mensetsu Wajib (33)</span>
          <span class="ref-cat-count">${msPracticedCount}/33 dilatih · ${prof.mensetsu && prof.mensetsu.quizBest ? `Best ${prof.mensetsu.quizBest.bestPct}%` : "10 soal kuis"}</span>
        </button>
        ` : ""}
      </div>
    `;

    ws.innerHTML = `
      <section class="chapter-header">
        <div class="chapter-header-top">
          <span class="zone-pill zone-green">REFERENSI LENGKAP MINNA NO NIHONGO I &amp; MENSETSU (参考語彙)</span>
          <span class="zone-pill zone-neutral">${REFERENCES.length + 1} Kategori · ${totalRefQ + 10} Soal Interaktif · Audio 🔊</span>
        </div>
        <h1 class="page-title">${isMensetsu ? `🎤 ${esc((MENSETSU_DATA.meta && MENSETSU_DATA.meta.title) || "Simulasi Mensetsu 33 Pertanyaan")}` : `${cat.icon} ${esc(cat.title)}`}</h1>
        <p class="page-lead">${isMensetsu ? esc((MENSETSU_DATA.meta && MENSETSU_DATA.meta.subtitle) || "") : `${esc(cat.summary)} <span style="opacity:0.8">(${esc(cat.refSource)})</span>`}</p>

        ${catGridHtml}

        <div class="mode-tabs" role="tablist">
          ${isMensetsu ? `
            <button type="button" class="mode-tab ${state.mensetsuMode === "list" ? "is-active" : ""}" id="tabRefMateri" role="tab">
              1. Daftar 33 Pertanyaan &amp; Template (${msPracticedCount}/33)
            </button>
            <button type="button" class="mode-tab ${state.mensetsuMode === "quiz" ? "is-active" : ""}" id="tabRefKuis" role="tab">
              2. Kuis Respon Mensetsu (10 Soal)
            </button>
          ` : `
            <button type="button" class="mode-tab ${state.refTab === "materi" ? "is-active" : ""}" id="tabRefMateri" role="tab">
              1. Materi &amp; Kartu Interaktif
            </button>
            <button type="button" class="mode-tab ${state.refTab === "kuis" ? "is-active" : ""}" id="tabRefKuis" role="tab">
              2. Kuis ${esc(cat.title.split(" (")[0])} (${cat.questions.length} Soal)
            </button>
          `}
          <button type="button" class="mode-tab" id="btnRefMixQuiz" role="tab">
            🎲 Kuis Acak Semua Referensi (20 Soal)
          </button>
        </div>
      </section>

      <div id="chapterBody"></div>
    `;

    ws.querySelectorAll("[data-refgroup]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.refGroupFilter = btn.dataset.refgroup || "all";
        renderReferencesView();
      });
    });
    ws.querySelectorAll("[data-ref-id]").forEach((btn) => {
      btn.addEventListener("click", () => openReferences(btn.dataset.refId, "materi"));
    });
    document.getElementById("tabRefMateri").addEventListener("click", () => {
      openReferences(isMensetsu ? "mensetsu" : cat.id, "materi");
    });
    document.getElementById("tabRefKuis").addEventListener("click", () => {
      openReferences(isMensetsu ? "mensetsu" : cat.id, "kuis");
    });
    document.getElementById("btnRefMixQuiz").addEventListener("click", () => {
      openRefMixQuiz();
    });

    const bodyEl = document.getElementById("chapterBody");
    if (isMensetsu) {
      renderMensetsuBody(bodyEl);
    } else if (state.refTab === "materi") {
      renderRefMateriBody(cat);
    } else {
      renderQuizBody(state.activeRefQuizObj);
    }
  }

  function renderRefMateriBody(cat) {
    const body = document.getElementById("chapterBody");

    let widgetHtml = "";
    if (cat.interactiveWidget === "number_converter") {
      const res = numberToJapanese(state.converterVal);
      widgetHtml = `
        <section class="widget-box">
          <div class="widget-head">
            <h3>🔢 Lab Interaktif: Ketik Angka (0 – 99.999) → Bacaan Jepang + Audio</h3>
            <span class="zone-pill zone-orange">Cek Pengecualian 300/600/800/3000/8000/10000!</span>
          </div>
          <div class="num-controls">
            <input type="number" min="0" max="99999" id="numConvInput" class="num-input" value="${state.converterVal}">
            <div class="preset-chips">
              ${[300, 600, 800, 3000, 3800, 8600, 10000, 25600].map((v) => `
                <button type="button" class="filter-chip" data-preset-num="${v}">${v.toLocaleString("id-ID")}</button>
              `).join("")}
            </div>
          </div>
          <div class="num-result-box" id="numResultBox">
            <div class="jp-audio-row-center">
              <div class="num-result-jp">${esc(res.jp)}</div>
              ${ttsBtnHtml(res.jp)}
            </div>
            <div class="romaji">${esc(res.romaji)}</div>
            <div style="font-size:13px; color: var(--color-ink-muted); margin-top:4px;">${esc(res.note)}</div>
          </div>
        </section>
      `;
    } else if (cat.interactiveWidget === "date_picker") {
      const [dJp, dRom, isSpec] = DATE_READINGS[state.selectedDate];
      widgetHtml = `
        <section class="widget-box">
          <div class="widget-head">
            <h3>📅 Kalender Interaktif Tanggal 1–31 (Klik Tanggal Mana Saja!)</h3>
            <span class="zone-pill zone-orange">Warna Oranye = Bacaan Pengecualian!</span>
          </div>
          <div class="date-grid">
            ${Array.from({ length: 31 }, (_, i) => i + 1).map((d) => {
              const sp = DATE_READINGS[d][2];
              const sel = d === state.selectedDate;
              return `<button type="button" class="date-btn ${sp ? "is-special" : ""} ${sel ? "is-selected" : ""}" data-pick-date="${d}">${d}日</button>`;
            }).join("")}
          </div>
          <div class="num-result-box" id="dateReadout">
            <div class="jp-audio-row-center">
              <div class="num-result-jp">Tanggal ${state.selectedDate} (${state.selectedDate}日) = ${esc(dJp)}</div>
              ${ttsBtnHtml(dJp)}
            </div>
            <div class="romaji">${esc(dRom)}</div>
            <div style="font-size:13px; color: var(--color-ink-muted); margin-top:4px;">
              ${isSpec ? "⚠️ Termasuk tanggal PENGECUALIAN — wajib dihafal!" : "✓ Aturan normal (Angka + にち)."}
            </div>
          </div>
        </section>
      `;
    }

    const groupsHtml = cat.groups.map((grp) => `
      <section class="study-section">
        <h2 class="study-section-title">${esc(grp.name)}</h2>
        <div class="ref-word-grid">
          ${grp.items.map((it) => `
            <div class="ref-word-card ${state.flashcardMode ? "is-flash-hidden" : ""}" role="button" tabindex="0" data-flip-card="1">
              ${grp.isColor && it.hex ? `<span class="color-swatch" style="background:${it.hex};" aria-hidden="true"></span>` : ""}
              <div class="ref-word-body">
                <div class="jp">${esc(it.jp)} ${it.kanji && it.kanji !== "—" ? `<span class="kanji-inline">(${esc(it.kanji)})</span>` : ""}</div>
                <div class="romaji">${esc(it.romaji)}</div>
                <div class="ref-word-arti">${esc(it.arti)}</div>
              </div>
              ${ttsBtnHtml(it.jp)}
            </div>
          `).join("")}
        </div>
      </section>
    `).join("");

    body.innerHTML = `
      <div class="cheatsheet-takeaway" style="margin-top: 20px;">💡 Catatan Penting: ${esc(cat.tip)}</div>

      ${widgetHtml}

      <div class="ref-toolbar">
        <button type="button" class="pill-btn ${state.flashcardMode ? "pill-btn-accent" : ""}" id="btnToggleFlashcard">
          ${state.flashcardMode ? "🙈 Mode Flashcard: AKTIF (Klik kartu untuk intip arti)" : "🃏 Aktifkan Mode Flashcard (Sembunyikan Arti)"}
        </button>
        <button type="button" class="btn-primary" id="btnStartThisRefQuiz">
          Mulai Kuis ${esc(cat.title.split(" (")[0])} (${cat.questions.length} Soal) →
        </button>
      </div>

      ${groupsHtml}
    `;

    document.getElementById("btnToggleFlashcard").addEventListener("click", () => {
      state.flashcardMode = !state.flashcardMode;
      renderRefMateriBody(cat);
    });
    body.querySelectorAll("[data-flip-card]").forEach((card) => {
      const toggleCard = () => {
        if (state.flashcardMode) card.classList.toggle("is-flash-hidden");
      };
      card.addEventListener("click", toggleCard);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggleCard();
        }
      });
    });
    document.getElementById("btnStartThisRefQuiz").addEventListener("click", () => openReferences(cat.id, "kuis"));

    const numInput = document.getElementById("numConvInput");
    if (numInput) {
      const updateNum = (val) => {
        state.converterVal = Math.max(0, Math.min(99999, Number(val) || 0));
        const r = numberToJapanese(state.converterVal);
        document.getElementById("numResultBox").innerHTML = `
          <div class="jp-audio-row-center">
            <div class="num-result-jp">${esc(r.jp)}</div>
            ${ttsBtnHtml(r.jp)}
          </div>
          <div class="romaji">${esc(r.romaji)}</div>
          <div style="font-size:13px; color: var(--color-ink-muted); margin-top:4px;">${esc(r.note)}</div>
        `;
      };
      numInput.addEventListener("input", (e) => updateNum(e.target.value));
      body.querySelectorAll("[data-preset-num]").forEach((b) => {
        b.addEventListener("click", () => {
          numInput.value = b.dataset.presetNum;
          updateNum(b.dataset.presetNum);
        });
      });
    }

    body.querySelectorAll("[data-pick-date]").forEach((b) => {
      b.addEventListener("click", () => {
        state.selectedDate = Number(b.dataset.pickDate);
        const [pickedJp] = DATE_READINGS[state.selectedDate];
        speakJapanese(pickedJp);
        renderRefMateriBody(cat);
      });
    });
  }

  // ===== KUIS INTERAKTIF (PER BAB, KANA, REFERENSI, MAUPUN TES AKHIR) =====
  const finalExamObj = {
    num: "1–25",
    isFinalExam: true,
    title: "Tes Akhir Komprehensif Bab 1–25",
    questions: FINAL_EXAM
  };

  let finalTimerId = null;
  let pendingExitAction = null;

  function pad2(n) {
    return String(n).padStart(2, "0");
  }

  const fisherYates = shuffleCopy;

  function formatCountdown(sec) {
    const s = Math.max(0, Math.floor(Number(sec) || 0));
    const mm = Math.floor(s / 60);
    const ss = s % 60;
    return `${String(mm).padStart(2, "0")}:${String(ss).padStart(2, "0")}`;
  }

  function isFinalExamActive() {
    return state.view === "final_exam" && state.finalPhase === "running" && !!state.finalSession;
  }

  function clearFinalTimer() {
    if (finalTimerId !== null) {
      clearInterval(finalTimerId);
      finalTimerId = null;
    }
  }

  function openExitExamModal(actionFn) {
    pendingExitAction = typeof actionFn === "function" ? actionFn : null;
    const modal = document.getElementById("exitExamModal");
    if (modal) modal.hidden = false;
  }

  function closeExitExamModal() {
    pendingExitAction = null;
    const modal = document.getElementById("exitExamModal");
    if (modal) modal.hidden = true;
  }

  function guardFinalExamExit(actionFn) {
    if (isFinalExamActive()) {
      openExitExamModal(actionFn);
      return;
    }
    clearFinalTimer();
    if (typeof actionFn === "function") actionFn();
  }

  function normalizeBankQuestions(list, babNum) {
    return (Array.isArray(list) ? list : []).map((q, idx) => ({
      ...q,
      id: q.id || `b${babNum}-${String(idx + 1).padStart(2, "0")}`,
      bab: Number(q.bab) || babNum
    }));
  }

  function getKnownChapterPool(babNum) {
    if (Array.isArray(FINAL_BANK_CACHE[babNum]) && FINAL_BANK_CACHE[babNum].length > 0) {
      return FINAL_BANK_CACHE[babNum];
    }
    if (Array.isArray(BANK_Q[babNum]) && BANK_Q[babNum].length > 0) {
      return normalizeBankQuestions(BANK_Q[babNum], babNum);
    }
    const ch = getChapter(babNum);
    return normalizeBankQuestions(ch ? ch.questions : [], babNum);
  }

  async function loadChapterBankPool(babNum) {
    if (Array.isArray(FINAL_BANK_CACHE[babNum]) && FINAL_BANK_CACHE[babNum].length > 0) {
      return FINAL_BANK_CACHE[babNum];
    }
    const numStr = pad2(babNum);
    const canFetch = typeof fetch === "function" && (typeof location === "undefined" || location.protocol !== "file:");
    if (canFetch) {
      const urls = [
        `./data/bank/bab-${numStr}.json?v=${ASSET_VERSION}`,
        `./data/bab-${numStr}.json?v=${ASSET_VERSION}`
      ];
      for (const url of urls) {
        try {
          const res = await fetch(url, { cache: "no-store" });
          if (res && res.ok) {
            const data = await res.json();
            if (Array.isArray(data) && data.length > 0) {
              const normalized = normalizeBankQuestions(data, babNum);
              FINAL_BANK_CACHE[babNum] = normalized;
              FINAL_BANK_SOURCE[babNum] = "json";
              return normalized;
            }
          }
        } catch {
          // Lanjut ke path atau fallback lokal
        }
      }
    }
    const fallback = getKnownChapterPool(babNum);
    FINAL_BANK_CACHE[babNum] = fallback;
    FINAL_BANK_SOURCE[babNum] = Array.isArray(BANK_Q[babNum]) && BANK_Q[babNum].length > 0 ? "bank_js" : "modul";
    return fallback;
  }

  function allocateFinalExamCounts(selectedBabs, totalDesired, poolsByBab) {
    const babs = [...selectedBabs];
    const counts = {};
    if (babs.length === 0 || totalDesired <= 0) return counts;

    const k = babs.length;
    const base = Math.floor(totalDesired / k);
    const rem = totalDesired % k;
    const order = fisherYates(babs);

    let assigned = 0;
    order.forEach((bab, idx) => {
      const rawPool = Array.isArray(poolsByBab[bab]) ? poolsByBab[bab].filter((q) => !q.archiveEd1) : [];
      const poolLen = Array.isArray(poolsByBab[bab]) ? rawPool.length : FINAL_MAX_PER_BAB;
      const cap = Math.min(FINAL_MAX_PER_BAB, poolLen);
      const want = base + (idx < rem ? 1 : 0);
      const take = Math.max(0, Math.min(cap, want));
      counts[bab] = take;
      assigned += take;
    });

    // Jika ada bab berkapasitas lebih kecil daripada jatah rata, distribusikan sisa secara acak tanpa melewati cap 10/bab
    let safety = totalDesired + 10;
    while (assigned < totalDesired && safety > 0) {
      safety--;
      const candidates = fisherYates(babs).filter((bab) => {
        const rawPool = Array.isArray(poolsByBab[bab]) ? poolsByBab[bab].filter((q) => !q.archiveEd1) : [];
        const poolLen = Array.isArray(poolsByBab[bab]) ? rawPool.length : FINAL_MAX_PER_BAB;
        return (counts[bab] || 0) < Math.min(FINAL_MAX_PER_BAB, poolLen);
      });
      if (candidates.length === 0) break;
      for (const bab of candidates) {
        if (assigned >= totalDesired) break;
        counts[bab] = (counts[bab] || 0) + 1;
        assigned++;
      }
    }

    return counts;
  }

  function buildFinalExamSet(selectedBabs, totalDesired, poolsByBab) {
    const ed2Pools = {};
    selectedBabs.forEach((bab) => {
      const raw = Array.isArray(poolsByBab[bab]) ? poolsByBab[bab] : [];
      ed2Pools[bab] = raw.filter((q) => !q.archiveEd1);
    });
    const counts = allocateFinalExamCounts(selectedBabs, totalDesired, ed2Pools);
    const picked = [];
    selectedBabs.forEach((bab) => {
      const take = counts[bab] || 0;
      if (take <= 0) return;
      const pool = ed2Pools[bab] || [];
      const sampled = fisherYates(pool).slice(0, take);
      sampled.forEach((q) => picked.push({ q, bab }));
    });
    const shuffledCombined = fisherYates(picked);
    const questions = shuffledCombined.map(({ q, bab }) => shuffleQuestionOptions(q, bab));
    return { questions, counts };
  }

  function validateFinalSetup(setup) {
    const errors = [];
    const selectedBabs = Array.isArray(setup.selectedBabs) ? setup.selectedBabs : [];
    const k = selectedBabs.length;
    const maxForSelected = Math.min(FINAL_HARD_CAP, k * FINAL_MAX_PER_BAB);

    const quotaStr = String(setup.quotaInput !== undefined ? setup.quotaInput : setup.quotaPerBab).trim();
    const totalStr = String(setup.totalInput !== undefined ? setup.totalInput : setup.totalDesired).trim();
    const secStr = String(setup.perQSecondsInput !== undefined ? setup.perQSecondsInput : setup.perQSeconds).trim();
    const minStr = String(setup.totalMinutesInput !== undefined ? setup.totalMinutesInput : setup.totalMinutes).trim();

    const quota = quotaStr === "" ? NaN : Number(quotaStr);
    const total = totalStr === "" ? NaN : Number(totalStr);
    const perQSeconds = secStr === "" ? NaN : Number(secStr);
    const totalMinutes = minStr === "" ? NaN : Number(minStr);

    if (k === 0) {
      errors.push("Belum ada bab yang dicentang. Pilih minimal 1 bab dari Bab 1–25.");
    }
    if (setup.syncMode === "quota") {
      if (!Number.isInteger(quota) || quota < 1) {
        errors.push("Kuota Soal per Bab harus berupa bilangan bulat minimal 1.");
      } else if (quota > FINAL_MAX_PER_BAB) {
        errors.push(`Kuota Soal per Bab (${quota}) melebihi batas maksimal ${FINAL_MAX_PER_BAB} soal/bab.`);
      }
    } else if (Number.isFinite(quota) && quota > FINAL_MAX_PER_BAB) {
      errors.push(`Kuota Soal per Bab (${quota}) melebihi batas maksimal ${FINAL_MAX_PER_BAB} soal/bab.`);
    }

    if (!Number.isInteger(total) || total <= 0) {
      errors.push("Total Soal yang Diinginkan harus lebih dari 0 (minimal 1 soal).");
    } else {
      if (total > FINAL_HARD_CAP) {
        errors.push(`Total soal (${total}) melebihi batas maksimal keras ${FINAL_HARD_CAP} soal.`);
      }
      if (k > 0 && total > k * FINAL_MAX_PER_BAB) {
        errors.push(`Total soal (${total}) melebihi batas maksimal ${k * FINAL_MAX_PER_BAB} soal untuk ${k} bab terpilih (maks ${FINAL_MAX_PER_BAB} soal/bab).`);
      }
    }

    if (setup.timerMode === "per_q") {
      if (!Number.isInteger(perQSeconds) || perQSeconds < 5 || perQSeconds > 300) {
        errors.push("Waktu per soal harus bilangan bulat antara 5 hingga 300 detik.");
      }
    }
    if (setup.timerMode === "total_min" || setup.timerMode === "total_60") {
      if (!Number.isInteger(totalMinutes) || totalMinutes < 1 || totalMinutes > 180) {
        errors.push("Total waktu ujian harus bilangan bulat antara 1 hingga 180 menit.");
      }
    }

    return {
      valid: errors.length === 0,
      errors,
      k,
      maxForSelected,
      quota,
      total,
      perQSeconds: Number.isInteger(perQSeconds) ? perQSeconds : 30,
      totalMinutes: Number.isInteger(totalMinutes) ? totalMinutes : 60
    };
  }

  function renderFinalExamHeader() {
    const prevFinal = activeProfile().finalExam;
    const header = document.getElementById("finalExamHeader");
    if (!header) return;
    let statusBadge = "Atur Bab, Kuota, Timer &amp; Koreksi";
    if (state.finalPhase === "running" && state.finalSession) {
      const s = state.finalSession;
      statusBadge = `${s.questions.length} Soal · ${s.correctionMode === "drill" ? "Langsung Koreksi" : "Simulasi Ujian"}`;
    } else if (state.finalPhase === "result") {
      statusBadge = "Hasil &amp; Pembahasan Tes Akhir";
    }
    header.innerHTML = `
      <div class="chapter-header-top">
        <span class="zone-pill zone-red">TES AKHIR GABUNGAN · BAB 1 – 25</span>
        <span class="zone-pill zone-neutral">${statusBadge}</span>
        ${prevFinal ? `<span class="zone-pill zone-green">Skor Terbaik: ${prevFinal.bestPct}% (${prevFinal.correct}/${prevFinal.total})</span>` : ""}
      </div>
      <h1 class="page-title">Evaluasi Akhir Komprehensif: Bab 1 – 25</h1>
      <p class="page-lead">
        Seluruh Bab 1–25 memanfaatkan bank <strong>50–100 soal JSON/bab</strong> (<code>data/bank/bab-01..25.json</code>, total 2.125 soal): Bab 1–6 (50 soal), Bab 8·9·13 (75 soal), dan Bab 7·10–12·14–25 (100 soal).
      </p>
    `;
  }

  function openFinalExam(opts) {
    stopKaiwaPlayback();
    if (opts && opts.fromHistory && state.view === "final_exam") {
      renderFinalExamView();
      return;
    }
    clearFinalTimer();
    state.view = "final_exam";
    state.selectedNum = null;
    state.activeTab = "kuis";
    state.finalPhase = "setup";
    state.finalSession = null;
    state.finalConfirmOpen = false;
    state.finalReviewFilter = "all";
    updateCheatButtonLabel();
    renderSidebar();
    const ws = document.getElementById("workspace");
    ws.innerHTML = `
      <section class="chapter-header" id="finalExamHeader"></section>
      <div id="chapterBody"></div>
    `;
    renderFinalExamView();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderFinalExamView() {
    syncRoute();
    renderFinalExamHeader();
    if (state.finalPhase === "running" && state.finalSession) {
      renderFinalExamRunning();
    } else if (state.finalPhase === "result" && state.finalSession) {
      renderFinalExamResult();
    } else {
      renderFinalExamSetup();
    }
  }

  function buildDistributionNote(setup, check) {
    if (!check.valid) {
      return `Perbaiki peringatan di bawah sebelum memulai tes. Batas maksimal saat ini: <strong>${check.k * FINAL_MAX_PER_BAB} soal</strong> (${check.k} bab × ${FINAL_MAX_PER_BAB} soal/bab, hard cap ${FINAL_HARD_CAP}).`;
    }
    const base = Math.floor(check.total / check.k);
    const rem = check.total % check.k;
    if (rem === 0) {
      return `Distribusi soal: tiap bab dari <strong>${check.k} bab terpilih</strong> mendapat tepat <strong>${base} soal</strong> (diacak Fisher-Yates).`;
    }
    return `Distribusi rata + sisa acak: <strong>${check.k - rem} bab</strong> mendapat <strong>${base} soal</strong> dan <strong>${rem} bab acak</strong> mendapat <strong>${base + 1} soal</strong> (total tepat ${check.total} soal, tidak ada bab melebihi ${FINAL_MAX_PER_BAB} soal).`;
  }

  function updateFinalSetupLiveUI() {
    const setup = state.finalSetup;
    const check = validateFinalSetup(setup);
    const countBadge = document.getElementById("finalBabCountBadge");
    if (countBadge) {
      countBadge.textContent = `${check.k} / 25 bab dipilih (maks ${check.k * FINAL_MAX_PER_BAB} soal)`;
    }
    const maxHint = document.getElementById("finalTotalMaxHint");
    if (maxHint) {
      maxHint.textContent = `Maksimal: ${check.k} × 10 = ${check.k * FINAL_MAX_PER_BAB} soal (hard cap 250)`;
    }
    const distNote = document.getElementById("finalDistNote");
    if (distNote) {
      distNote.innerHTML = buildDistributionNote(setup, check);
    }
    const qInput = document.getElementById("inputFinalQuota");
    if (qInput) {
      const qBad = Number.isFinite(check.quota) && check.quota > FINAL_MAX_PER_BAB || (setup.syncMode === "quota" && (!Number.isInteger(check.quota) || check.quota < 1));
      qInput.classList.toggle("is-invalid", !!qBad);
    }
    const tInput = document.getElementById("inputFinalTotal");
    if (tInput) {
      const tBad = !Number.isInteger(check.total) || check.total <= 0 || check.total > FINAL_HARD_CAP || (check.k > 0 && check.total > check.k * FINAL_MAX_PER_BAB);
      tInput.classList.toggle("is-invalid", !!tBad);
    }
    const sInput = document.getElementById("inputPerQSeconds");
    if (sInput) {
      const sRaw = Number(String(setup.perQSecondsInput ?? setup.perQSeconds).trim());
      const sBad = setup.timerMode === "per_q" && (!Number.isInteger(sRaw) || sRaw < 5 || sRaw > 300);
      sInput.classList.toggle("is-invalid", !!sBad);
    }

    const warnBox = document.getElementById("finalSetupWarnings");
    if (warnBox) {
      if (check.errors.length > 0) {
        warnBox.hidden = false;
        warnBox.innerHTML = `
          <strong>⚠️ Pengaturan belum valid — tombol Mulai dikunci:</strong>
          <ul>${check.errors.map((err) => `<li>${esc(err)}</li>`).join("")}</ul>
        `;
      } else {
        warnBox.hidden = true;
        warnBox.innerHTML = "";
      }
    }

    const launchBtn = document.getElementById("btnLaunchFinalExam");
    if (launchBtn) {
      launchBtn.disabled = !check.valid;
      const modeText = setup.correctionMode === "drill" ? "Langsung Koreksi" : "Simulasi Ujian";
      launchBtn.textContent = check.valid
        ? `Mulai Tes Akhir (${check.total} Soal · ${modeText}) →`
        : "Perbaiki Pengaturan untuk Memulai";
    }
  }

  function renderFinalExamSetup() {
    const body = document.getElementById("chapterBody");
    if (!body) return;
    const setup = state.finalSetup;
    const selectedSet = new Set(setup.selectedBabs || []);
    const check = validateFinalSetup(setup);

    const babGridHtml = ALL_CHAPTERS.slice()
      .sort((a, b) => a.num - b.num)
      .map((ch) => {
        const pool = getKnownChapterPool(ch.num);
        const isChecked = selectedSet.has(ch.num);
        const is50 = pool.length >= 50;
        const poolLabel = is50 ? `${pool.length} soal · JSON` : `${pool.length} soal · Modul`;
        return `
          <label class="bab-check-card ${isChecked ? "is-checked" : ""}" for="finalBabCheck_${ch.num}">
            <input type="checkbox" id="finalBabCheck_${ch.num}" data-final-bab="${ch.num}" ${isChecked ? "checked" : ""}>
            <span class="bab-check-meta">
              <span class="bab-check-name">Bab ${ch.num}</span>
              <span class="bab-pool-tag ${is50 ? "is-bank50" : ""}">${poolLabel}</span>
            </span>
          </label>
        `;
      })
      .join("");

    const timerCustomHtml = setup.timerMode === "per_q" ? `
      <div class="final-timer-custom-row">
        <label for="inputPerQSeconds" style="font-size:13px; font-weight:700;">Atur Detik per Soal (5–300 detik):</label>
        <input type="number" class="final-num-input" id="inputPerQSeconds" min="5" max="300" value="${esc(setup.perQSecondsInput ?? setup.perQSeconds)}">
        <div class="kotoba-setting-pills">
          ${[15, 20, 30, 45, 60].map((sec) => `
            <button type="button" class="filter-chip ${Number(setup.perQSecondsInput ?? setup.perQSeconds) === sec ? "is-active" : ""}" data-preset-sec="${sec}">${sec}d</button>
          `).join("")}
        </div>
      </div>
    ` : setup.timerMode === "total_min" || setup.timerMode === "total_60" ? `
      <div class="final-timer-custom-row">
        <label for="inputFinalTotalMin" style="font-size:13px; font-weight:700;">Atur Total Waktu Ujian (1–180 menit):</label>
        <input type="number" class="final-num-input" id="inputFinalTotalMin" min="1" max="180" value="${esc(setup.totalMinutesInput ?? setup.totalMinutes)}">
        <div class="kotoba-setting-pills">
          ${[15, 30, 45, 60, 90].map((m) => `
            <button type="button" class="filter-chip ${Number(setup.totalMinutesInput ?? setup.totalMinutes) === m ? "is-active" : ""}" data-preset-min="${m}">${m}m</button>
          `).join("")}
        </div>
      </div>
    ` : "";

    body.innerHTML = `
      <div class="final-setup-shell">
        <div class="final-setup-card">
          <!-- 1. Checklist Bab 1-25 & Preset -->
          <section class="final-setup-section">
            <div class="final-setup-head">
              <div>
                <h2 class="final-setup-title">1. Pilih Bab yang Diujikan (Custom Bab 1–25)</h2>
                <p class="final-setup-sub">Centang bab mana saja sesuai keinginan, atau pakai preset cepat. Tes Akhir 1–25 khusus menguji materi &amp; kosakata <strong>Edisi 2</strong> (soal Arsip Edisi 1 dikecualikan).</p>
              </div>
              <span class="zone-pill zone-neutral" id="finalBabCountBadge">${check.k} / 25 bab dipilih (maks ${check.k * FINAL_MAX_PER_BAB} soal)</span>
            </div>
            <div class="final-preset-row">
              <button type="button" class="pill-btn" data-bab-preset="all">Semua Bab (1–25)</button>
              <button type="button" class="pill-btn" data-bab-preset="1-12">Bab 1–12</button>
              <button type="button" class="pill-btn" data-bab-preset="13-25">Bab 13–25</button>
              <button type="button" class="pill-btn chip-red" data-bab-preset="reset">Reset</button>
            </div>
            <div class="final-bab-grid">${babGridHtml}</div>
          </section>

          <!-- 2 & 3. Kuota per Bab & Total Soal -->
          <section class="final-setup-section">
            <div class="final-setup-head">
              <div>
                <h2 class="final-setup-title">2 &amp; 3. Kuota per Bab &amp; Total Soal Diinginkan</h2>
                <p class="final-setup-sub">Ubah kuota untuk hitung otomatis, atau ketik total bebas untuk dibagi rata + sisa acak.</p>
              </div>
            </div>
            <div class="final-num-grid">
              <div class="final-num-field">
                <label for="inputFinalQuota">Kuota Soal per Bab (Maks 10 soal/bab)</label>
                <input type="number" class="final-num-input" id="inputFinalQuota" min="1" max="10" value="${esc(setup.quotaInput ?? setup.quotaPerBab)}">
                <span class="final-field-hint">Mengubah angka ini otomatis mengisi Total = Jumlah Bab × Kuota.</span>
              </div>
              <div class="final-num-field">
                <label for="inputFinalTotal">Total Soal yang Diinginkan (Hard Cap 250)</label>
                <input type="number" class="final-num-input" id="inputFinalTotal" min="1" max="250" value="${esc(setup.totalInput ?? setup.totalDesired)}">
                <span class="final-field-hint" id="finalTotalMaxHint">Maksimal: ${check.k} × 10 = ${check.k * FINAL_MAX_PER_BAB} soal (hard cap 250)</span>
              </div>
            </div>
            <div class="final-dist-note" id="finalDistNote">${buildDistributionNote(setup, check)}</div>
          </section>

          <!-- 4. Pilihan Timer -->
          <section class="final-setup-section">
            <div class="final-setup-head">
              <div>
                <h2 class="final-setup-title">4. Pilihan Timer (Khusus Tes Akhir)</h2>
                <p class="final-setup-sub">Kuis per bab, Kana, Kotoba, dan Referensi tetap santai tanpa timer.</p>
              </div>
            </div>
            <div class="final-choice-grid" role="radiogroup" aria-label="Pilihan timer Tes Akhir">
              <button type="button" class="final-choice-card ${setup.timerMode === "none" ? "is-selected" : ""}" data-final-timer="none">
                <span class="final-choice-title">🌿 Santai (Stopwatch Berjalan)</span>
                <span class="final-choice-desc">Tanpa batas mundur — jam stopwatch tetap tampil agar waktu pengerjaan tercatat.</span>
              </button>
              <button type="button" class="final-choice-card ${setup.timerMode === "per_q" ? "is-selected" : ""}" data-final-timer="per_q">
                <span class="final-choice-title">⏱ Waktu Per Soal (Detik Bebas)</span>
                <span class="final-choice-desc">Atur detik/soal bebas (mis. 15, 30, 45, atau 60 detik).</span>
              </button>
              <button type="button" class="final-choice-card ${setup.timerMode === "total_min" || setup.timerMode === "total_60" ? "is-selected" : ""}" data-final-timer="total_min">
                <span class="final-choice-title">⌛ Total Menit Bebas (${Number(setup.totalMinutes) || 60} Menit)</span>
                <span class="final-choice-desc">Atur batas total waktu ujian sendiri dari 1 sampai 180 menit.</span>
              </button>
            </div>
            ${timerCustomHtml}
          </section>

          <!-- 5. Toggle Mode Koreksi -->
          <section class="final-setup-section">
            <div class="final-setup-head">
              <div>
                <h2 class="final-setup-title">5. Mode Koreksi Jawaban</h2>
                <p class="final-setup-sub">Pilih koreksi langsung per soal atau simulasi ujian dengan pembahasan di akhir.</p>
              </div>
            </div>
            <div class="final-choice-grid" role="radiogroup" aria-label="Mode koreksi Tes Akhir">
              <button type="button" class="final-choice-card ${setup.correctionMode === "drill" ? "is-selected" : ""}" data-final-corr="drill">
                <span class="final-choice-title">⚡ Langsung Koreksi (Drill)</span>
                <span class="final-choice-desc">Begitu menjawab, langsung tampil benar/salah + penjelasan lengkap.</span>
              </button>
              <button type="button" class="final-choice-card ${setup.correctionMode === "end" ? "is-selected" : ""}" data-final-corr="end">
                <span class="final-choice-title">📝 Koreksi di Akhir (Simulasi Ujian)</span>
                <span class="final-choice-desc">Bebas pindah nomor &amp; ubah jawaban. Skor &amp; pembahasan terbuka setelah dikumpulkan.</span>
              </button>
            </div>
          </section>

          <div class="final-warning-box" id="finalSetupWarnings" ${check.errors.length > 0 ? "" : "hidden"}></div>

          <div class="final-launch-bar">
            <span style="font-size:12.5px; color: var(--color-ink-muted);">
              🎲 Soal tiap bab, urutan tes akhir, dan urutan opsi A–D diacak otomatis dengan <strong>Fisher-Yates Shuffle</strong>.
            </span>
            <button type="button" class="btn-primary" id="btnLaunchFinalExam">
              Mulai Tes Akhir →
            </button>
          </div>
        </div>
      </div>
    `;

    updateFinalSetupLiveUI();

    const syncTotalFromQuota = () => {
      const qVal = Math.floor(Number(setup.quotaInput));
      if (Number.isFinite(qVal) && qVal >= 0) {
        const calc = setup.selectedBabs.length * qVal;
        setup.quotaPerBab = qVal;
        setup.totalDesired = calc;
        setup.totalInput = String(calc);
        const totalEl = document.getElementById("inputFinalTotal");
        if (totalEl) totalEl.value = setup.totalInput;
      }
    };

    body.querySelectorAll("[data-final-bab]").forEach((cb) => {
      cb.addEventListener("change", () => {
        const bab = Number(cb.dataset.finalBab);
        const nextSet = new Set(setup.selectedBabs);
        if (cb.checked) nextSet.add(bab);
        else nextSet.delete(bab);
        setup.selectedBabs = [...nextSet].sort((a, b) => a - b);
        const label = cb.closest(".bab-check-card");
        if (label) label.classList.toggle("is-checked", cb.checked);
        if (setup.syncMode === "quota") syncTotalFromQuota();
        persistPrefs();
        updateFinalSetupLiveUI();
      });
    });

    body.querySelectorAll("[data-bab-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const preset = btn.dataset.babPreset;
        if (preset === "all") setup.selectedBabs = Array.from({ length: 25 }, (_, i) => i + 1);
        else if (preset === "1-12") setup.selectedBabs = Array.from({ length: 12 }, (_, i) => i + 1);
        else if (preset === "13-25") setup.selectedBabs = Array.from({ length: 13 }, (_, i) => i + 13);
        else if (preset === "reset") setup.selectedBabs = [];
        if (setup.syncMode === "quota") syncTotalFromQuota();
        persistPrefs();
        renderFinalExamSetup();
      });
    });

    const quotaInput = document.getElementById("inputFinalQuota");
    if (quotaInput) {
      quotaInput.addEventListener("input", () => {
        setup.syncMode = "quota";
        setup.quotaInput = quotaInput.value;
        syncTotalFromQuota();
        persistPrefs();
        updateFinalSetupLiveUI();
      });
    }

    const totalInput = document.getElementById("inputFinalTotal");
    if (totalInput) {
      totalInput.addEventListener("input", () => {
        setup.syncMode = "custom_total";
        setup.totalInput = totalInput.value;
        const parsed = Math.floor(Number(totalInput.value));
        if (Number.isFinite(parsed)) setup.totalDesired = parsed;
        persistPrefs();
        updateFinalSetupLiveUI();
      });
    }

    body.querySelectorAll("[data-final-timer]").forEach((btn) => {
      btn.addEventListener("click", () => {
        setup.timerMode = btn.dataset.finalTimer;
        persistPrefs();
        renderFinalExamSetup();
      });
    });

    const secInput = document.getElementById("inputPerQSeconds");
    if (secInput) {
      secInput.addEventListener("input", () => {
        setup.perQSecondsInput = secInput.value;
        const parsed = Math.floor(Number(secInput.value));
        if (Number.isFinite(parsed)) setup.perQSeconds = parsed;
        persistPrefs();
        updateFinalSetupLiveUI();
      });
    }

    body.querySelectorAll("[data-preset-sec]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const sec = Number(btn.dataset.presetSec);
        setup.perQSeconds = sec;
        setup.perQSecondsInput = String(sec);
        persistPrefs();
        renderFinalExamSetup();
      });
    });

    const minInput = document.getElementById("inputFinalTotalMin");
    if (minInput) {
      minInput.addEventListener("input", () => {
        setup.totalMinutesInput = minInput.value;
        const parsed = Math.floor(Number(minInput.value));
        if (Number.isFinite(parsed)) setup.totalMinutes = parsed;
        persistPrefs();
        updateFinalSetupLiveUI();
      });
    }

    body.querySelectorAll("[data-preset-min]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const mins = Number(btn.dataset.presetMin);
        setup.totalMinutes = mins;
        setup.totalMinutesInput = String(mins);
        persistPrefs();
        renderFinalExamSetup();
      });
    });

    body.querySelectorAll("[data-final-corr]").forEach((btn) => {
      btn.addEventListener("click", () => {
        setup.correctionMode = btn.dataset.finalCorr;
        persistPrefs();
        renderFinalExamSetup();
      });
    });

    const launchBtn = document.getElementById("btnLaunchFinalExam");
    if (launchBtn) {
      launchBtn.addEventListener("click", () => startFinalExamFromSetup());
    }
  }

  async function startFinalExamFromSetup() {
    const setup = state.finalSetup;
    const check = validateFinalSetup(setup);
    if (!check.valid) {
      updateFinalSetupLiveUI();
      return;
    }

    const launchBtn = document.getElementById("btnLaunchFinalExam");
    if (launchBtn) {
      launchBtn.disabled = true;
      launchBtn.textContent = "Memuat bank soal JSON...";
    }

    const selectedBabs = [...setup.selectedBabs].sort((a, b) => a - b);
    const entries = await Promise.all(selectedBabs.map(async (bab) => [bab, await loadChapterBankPool(bab)]));
    const poolsByBab = Object.fromEntries(entries);

    const { questions, counts } = buildFinalExamSet(selectedBabs, check.total, poolsByBab);
    if (questions.length === 0) {
      updateFinalSetupLiveUI();
      return;
    }

    beginFinalExamSession({
      questions,
      counts,
      selectedBabs,
      timerMode: setup.timerMode,
      perQSeconds: check.perQSeconds,
      totalMinutes: check.totalMinutes,
      correctionMode: setup.correctionMode,
      isWrongRetry: false
    });
  }

  function beginFinalExamSession(cfg) {
    clearFinalTimer();
    const rawTm = cfg.timerMode === "total_60" ? "total_min" : cfg.timerMode;
    const timerMode = ["none", "per_q", "total_min"].includes(rawTm) ? rawTm : "none";
    const perQSeconds = Math.max(5, Math.min(300, Number(cfg.perQSeconds) || 30));
    const totalMinutes = Math.max(1, Math.min(180, Number(cfg.totalMinutes) || 60));
    const timeLeftSec = timerMode === "total_min" ? totalMinutes * 60 : timerMode === "per_q" ? perQSeconds : 0;

    state.finalSession = {
      questions: cfg.questions,
      counts: cfg.counts || {},
      selectedBabs: cfg.selectedBabs || [],
      timerMode,
      perQSeconds,
      totalMinutes,
      elapsedSec: 0,
      remainingSec: null,
      timeLeftSec,
      correctionMode: cfg.correctionMode || "drill",
      isWrongRetry: !!cfg.isWrongRetry,
      step: 0,
      answers: {}, // { [q.id]: { selectedOption, inputValue, ok, timedOut } }
      flagged: {}, // { [q.id]: true } (Simulasi Akhir)
      finishReason: "manual",
      savedToProfile: false
    };
    state.finalPhase = "running";
    state.finalConfirmOpen = false;
    state.finalReviewFilter = "all";
    renderFinalExamView();
    startFinalTimer();
  }

  function refreshFinalTimerDom() {
    const s = state.finalSession;
    if (!s) return;
    const valEl = document.getElementById("finalTimerValue");
    const pillEl = document.getElementById("finalTimerPill");
    if (valEl) {
      valEl.textContent = s.timerMode === "none" ? formatCountdown(s.elapsedSec) : formatCountdown(s.timeLeftSec);
    }
    if (pillEl) {
      const urgent = s.timerMode === "per_q"
        ? s.timeLeftSec <= 10
        : s.timerMode === "total_min"
        ? s.timeLeftSec <= Math.min(300, Math.round(s.totalMinutes * 60 * 0.2))
        : false;
      pillEl.classList.toggle("is-urgent", urgent);
    }
  }

  function startFinalTimer() {
    clearFinalTimer();
    const s = state.finalSession;
    if (!isFinalExamActive() || !s) return;

    finalTimerId = setInterval(() => {
      if (!isFinalExamActive() || !state.finalSession) {
        clearFinalTimer();
        return;
      }
      const curS = state.finalSession;
      curS.elapsedSec = (Number(curS.elapsedSec) || 0) + 1;
      const curQ = curS.questions[curS.step];
      const perQPaused = curS.correctionMode === "drill" && curS.timerMode === "per_q" && curQ && Boolean(curS.answers[curQ.id]);

      if (curS.timerMode !== "none" && !perQPaused) {
        curS.timeLeftSec = Math.max(0, curS.timeLeftSec - 1);
      }
      refreshFinalTimerDom();

      if (curS.timerMode !== "none" && !perQPaused && curS.timeLeftSec <= 0) {
        if (curS.timerMode === "total_min") {
          finishFinalExam("time_up");
        } else if (curS.timerMode === "per_q") {
          handlePerQuestionTimeout();
        }
      }
    }, 1000);
  }

  function handlePerQuestionTimeout() {
    const s = state.finalSession;
    if (!s || s.timerMode !== "per_q") return;
    const q = s.questions[s.step];
    if (!q) {
      finishFinalExam("time_up");
      return;
    }

    if (s.correctionMode === "drill") {
      if (!s.answers[q.id]) {
        s.answers[q.id] = { selectedOption: null, inputValue: "", ok: false, timedOut: true };
        recordAnswerToWrongBank(finalExamObj, q.id, false);
      }
      renderFinalExamRunning();
      return;
    }

    // Mode Simulasi (end): nilai pilihan yang mungkin sudah diisi, atau tandai timeout
    if (!s.answers[q.id]) {
      s.answers[q.id] = { selectedOption: null, inputValue: "", ok: false, timedOut: true };
    }
    if (s.step + 1 < s.questions.length) {
      s.step += 1;
      s.timeLeftSec = s.perQSeconds;
      renderFinalExamRunning();
    } else {
      finishFinalExam("time_up");
    }
  }

  function evaluateFinalQuestionAnswer(q, rec) {
    if (!rec) return false;
    if (q.type === "mcq") {
      return rec.selectedOption !== null && rec.selectedOption !== undefined && rec.selectedOption === q.answer;
    }
    const cleaned = norm(rec.inputValue || "");
    if (!cleaned || !Array.isArray(q.accepted)) return false;
    return q.accepted.some((a) => norm(a) === cleaned);
  }

  function submitFinalMcq(optIdx) {
    const s = state.finalSession;
    if (!isFinalExamActive() || !s) return;
    const q = s.questions[s.step];
    if (!q || q.type !== "mcq") return;

    if (s.correctionMode === "drill") {
      if (s.answers[q.id]) return;
      const ok = optIdx === q.answer;
      s.answers[q.id] = { selectedOption: optIdx, inputValue: "", ok, timedOut: false };
      recordAnswerToWrongBank(finalExamObj, q.id, ok);
      renderFinalExamRunning();
      return;
    }

    // Simulasi Ujian (end): boleh ganti pilihan sebelum dikumpulkan
    const ok = optIdx === q.answer;
    s.answers[q.id] = { selectedOption: optIdx, inputValue: "", ok, timedOut: false };
    renderFinalExamRunning();
  }

  function submitFinalInput(raw) {
    const s = state.finalSession;
    if (!isFinalExamActive() || !s) return;
    const q = s.questions[s.step];
    if (!q || q.type === "mcq") return;
    const cleaned = norm(raw);
    if (!cleaned) return;
    const ok = Array.isArray(q.accepted) && q.accepted.some((a) => norm(a) === cleaned);

    if (s.correctionMode === "drill") {
      if (s.answers[q.id]) return;
      s.answers[q.id] = { selectedOption: null, inputValue: raw, ok, timedOut: false };
      recordAnswerToWrongBank(finalExamObj, q.id, ok);
      renderFinalExamRunning();
      return;
    }

    s.answers[q.id] = { selectedOption: null, inputValue: raw, ok, timedOut: false };
    if (s.step + 1 < s.questions.length) {
      nextFinalQ();
    } else {
      renderFinalExamRunning();
    }
  }

  function isFinalQuestionAnswered(item, rec) {
    if (!item || !rec) return false;
    if (item.type === "mcq") return rec.selectedOption !== null && rec.selectedOption !== undefined;
    return norm(rec.inputValue || "") !== "" || Boolean(rec.timedOut);
  }

  function getFinalExamStatusSummary(s) {
    const questions = Array.isArray(s && s.questions) ? s.questions : [];
    const total = questions.length;
    const answers = (s && s.answers) || {};
    const flagged = (s && s.flagged) || {};
    let answeredCount = 0;
    let flaggedCount = 0;
    let firstUnansweredIdx = -1;
    let firstFlaggedIdx = -1;
    questions.forEach((item, idx) => {
      const answered = isFinalQuestionAnswered(item, answers[item.id]);
      if (answered) answeredCount += 1;
      else if (firstUnansweredIdx < 0) firstUnansweredIdx = idx;
      if (flagged[item.id]) {
        flaggedCount += 1;
        if (firstFlaggedIdx < 0) firstFlaggedIdx = idx;
      }
    });
    return {
      total,
      answeredCount,
      unansweredCount: Math.max(0, total - answeredCount),
      flaggedCount,
      firstUnansweredIdx,
      firstFlaggedIdx
    };
  }

  function nextFinalQ() {
    const s = state.finalSession;
    if (!isFinalExamActive() || !s) return;
    if (s.step + 1 >= s.questions.length) {
      state.finalConfirmOpen = true;
      renderFinalExamRunning();
      return;
    }
    s.step += 1;
    if (s.timerMode === "per_q") {
      s.timeLeftSec = s.perQSeconds;
      startFinalTimer();
    }
    renderFinalExamRunning();
  }

  function finishFinalExam(reason) {
    clearFinalTimer();
    state.finalConfirmOpen = false;
    const s = state.finalSession;
    if (!s) return;
    s.finishReason = reason || "manual";
    s.elapsedSec = Math.max(0, Number(s.elapsedSec) || 0);
    s.remainingSec = s.timerMode === "none" ? null : Math.max(0, Number(s.timeLeftSec) || 0);

    let correctCount = 0;
    s.questions.forEach((q) => {
      const rec = s.answers[q.id];
      const ok = evaluateFinalQuestionAnswer(q, rec);
      if (rec) {
        rec.ok = ok;
      } else {
        s.answers[q.id] = { selectedOption: null, inputValue: "", ok: false, timedOut: reason === "time_up" };
      }
      if (ok) correctCount += 1;
      recordAnswerToWrongBank(finalExamObj, q.id, ok);
    });

    if (!s.savedToProfile && !s.isWrongRetry) {
      saveQuizScore(finalExamObj, correctCount, s.questions.length);
      s.savedToProfile = true;
    }

    state.finalPhase = "result";
    renderFinalExamView();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderFinalExamRunning() {
    const body = document.getElementById("chapterBody");
    const s = state.finalSession;
    if (!body || !s) return;
    if (!s.flagged || typeof s.flagged !== "object") s.flagged = {};
    const total = s.questions.length;
    const q = s.questions[s.step];
    const rec = s.answers[q.id] || null;
    const isDrill = s.correctionMode === "drill";
    const locked = isDrill && !!rec;

    const summary = getFinalExamStatusSummary(s);
    const { answeredCount, unansweredCount, flaggedCount, firstUnansweredIdx, firstFlaggedIdx } = summary;
    const correctSoFar = s.questions.filter((item) => s.answers[item.id] && s.answers[item.id].ok).length;
    const pctBar = Math.round(((s.step + (locked ? 1 : 0)) / total) * 100);
    const isFlaggedCurrent = !isDrill && Boolean(s.flagged[q.id]);

    const timerUrgent = s.timerMode === "per_q"
      ? s.timeLeftSec <= 10
      : s.timerMode === "total_min"
      ? s.timeLeftSec <= Math.min(300, Math.round((s.totalMinutes || 60) * 60 * 0.2))
      : false;
    const timerPillHtml = s.timerMode === "none"
      ? `<span class="final-timer-pill" id="finalTimerPill">⏱ <span id="finalTimerValue">${formatCountdown(s.elapsedSec)}</span> · Santai</span>`
      : `<span class="final-timer-pill ${timerUrgent ? "is-urgent" : ""}" id="finalTimerPill">⏱ <span id="finalTimerValue">${formatCountdown(s.timeLeftSec)}</span>${s.timerMode === "per_q" ? " / soal" : ""}</span>`;

    const nextFlaggedIdx = !isDrill
      ? s.questions.findIndex((item, idx) => idx > s.step && s.flagged[item.id])
      : -1;
    const targetNextFlagIdx = nextFlaggedIdx >= 0 ? nextFlaggedIdx : firstFlaggedIdx;

    const simStripHtml = !isDrill && s.timerMode !== "per_q" ? `
      <div class="sim-nav-strip" aria-label="Navigasi nomor soal">
        <div class="sim-nav-legend">
          <span class="zone-pill zone-green">✓ Terjawab: ${answeredCount}/${total}</span>
          <span class="zone-pill ${flaggedCount > 0 ? "zone-amber" : "zone-neutral"}">🚩 Ragu-ragu: ${flaggedCount}</span>
          <span class="zone-pill zone-neutral">Belum: ${unansweredCount}</span>
          ${flaggedCount > 0 && targetNextFlagIdx >= 0 ? `<button type="button" class="link-btn" id="btnJumpNextFlagged">🚩 Lompat ke Ragu #${targetNextFlagIdx + 1}</button>` : ""}
        </div>
        <div class="sim-nav-nums">
          ${s.questions.map((item, idx) => {
            const isAns = isFinalQuestionAnswered(item, s.answers[item.id]);
            const isFlag = Boolean(s.flagged[item.id]);
            return `<button type="button" class="sim-num-btn ${isAns ? "is-answered" : ""} ${isFlag ? "is-flagged" : ""} ${idx === s.step ? "is-current" : ""}" data-sim-jump="${idx}" title="${isFlag ? "Ditandai Ragu-ragu" : isAns ? "Sudah dijawab" : "Belum dijawab"}">${idx + 1}</button>`;
          }).join("")}
        </div>
      </div>
    ` : "";

    const speakPrompt = extractSpeakablePrompt(q.prompt);
    let interactionHtml = "";
    if (q.type === "mcq") {
      interactionHtml = `
        <div class="options-grid">
          ${q.options.map((opt, idx) => {
            let cls = "";
            if (isDrill && rec) {
              if (idx === q.answer) cls = "is-correct";
              else if (idx === rec.selectedOption) cls = "is-wrong";
            } else if (!isDrill && rec && rec.selectedOption === idx) {
              cls = "is-picked";
            }
            const optAudio = hasJapaneseText(opt.jp) ? ttsBtnHtml(opt.jp, "tts-btn-opt") : "";
            return `
              <div class="option-row">
                <button type="button" class="option-btn ${cls}" data-opt="${idx}" ${locked ? "disabled" : ""}>
                  <span class="option-key">${idx + 1}</span>
                  <div class="option-content">
                    <span class="option-jp">${formatJpHtml(opt.jp)}</span>
                    ${opt.romaji ? `<span class="romaji">${esc(opt.romaji)}</span>` : ""}
                  </div>
                </button>
                ${optAudio}
              </div>
            `;
          }).join("")}
        </div>
      `;
    } else {
      const val = rec ? (rec.inputValue || "") : "";
      const inputCls = isDrill && rec ? (rec.ok ? "is-correct" : "is-wrong") : "";
      interactionHtml = `
        <form class="input-quiz-form" id="finalInputForm">
          <input
            type="text"
            class="quiz-text-input ${inputCls}"
            id="finalTextInput"
            value="${esc(val)}"
            placeholder="${esc(sanitizeInputPlaceholder(q))}"
            autocomplete="off"
            autocapitalize="off"
            autocorrect="off"
            spellcheck="false"
            enterkeyhint="done"
            ${locked ? "disabled" : ""}
          >
          ${isDrill && !rec ? `<button type="submit" class="btn-primary">Cek Jawaban</button>` : ""}
        </form>
        ${isDrill && rec && !rec.ok ? `
          <div class="expected-answer-line">Jawaban benar: <strong class="jp">${formatJpHtml(q.displayAnswer)}</strong></div>
        ` : ""}
      `;
    }

    const navRightHtml = isDrill
      ? (rec ? `<button type="button" class="btn-primary" id="btnFinalNext">${s.step + 1 < total ? "Soal Berikutnya →" : "✓ Selesai & Lihat Skor"}</button>` : "")
      : `
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          ${s.timerMode !== "per_q" && s.step > 0 ? `<button type="button" class="btn-secondary" id="btnFinalPrev">← Sebelumnya</button>` : ""}
          ${s.step + 1 < total
            ? `<button type="button" class="btn-secondary" id="btnFinalNext">Berikutnya →</button>`
            : `<button type="button" class="btn-primary" id="btnFinalLastFinish">✓ Selesai &amp; Lihat Skor</button>`}
        </div>
      `;

    const confirmModalHtml = state.finalConfirmOpen ? `
      <div class="exam-confirm-overlay" id="finalConfirmModal" role="dialog" aria-modal="true" aria-labelledby="finalConfirmTitle">
        <div class="exam-confirm-dialog">
          <div class="exam-confirm-head">
            <span class="zone-pill zone-amber">KONFIRMASI SELESAI UJIAN</span>
            <h2 id="finalConfirmTitle" style="margin:8px 0 4px; font-size:18px;">Apakah kamu yakin ingin menyelesaikan ujian?</h2>
            <p style="margin:0; font-size:13px; color:var(--color-ink-muted);">Periksa kembali status pengerjaan sebelum skor dikunci &amp; ditampilkan.</p>
          </div>
          <div class="exam-confirm-summary">
            <div class="exam-confirm-stat"><strong>Terjawab:</strong> ${answeredCount} / ${total} soal</div>
            ${unansweredCount > 0
              ? `<div class="exam-confirm-warn">⚠️ Masih ada <strong>${unansweredCount} soal</strong> yang belum dijawab.${!isDrill && s.timerMode !== "per_q" && firstUnansweredIdx >= 0 ? ` <button type="button" class="link-btn" id="btnFinalConfirmJumpEmpty">Cek Soal Kosong #${firstUnansweredIdx + 1}</button>` : ""}</div>`
              : `<div class="exam-confirm-ok">✓ Semua ${total} soal sudah terjawab.</div>`}
            ${!isDrill && flaggedCount > 0
              ? `<div class="exam-confirm-warn is-flag">🚩 Masih ada <strong>${flaggedCount} soal</strong> ditandai Ragu-ragu.${s.timerMode !== "per_q" && firstFlaggedIdx >= 0 ? ` <button type="button" class="link-btn" id="btnFinalConfirmJumpFlag">Cek Soal Ragu #${firstFlaggedIdx + 1}</button>` : ""}</div>`
              : ""}
          </div>
          <div class="exam-confirm-actions">
            <button type="button" class="btn-secondary" id="btnFinalConfirmCancel">← Lanjut Kerjakan</button>
            <button type="button" class="btn-primary" id="btnFinalConfirmOk">✓ Ya, Selesai &amp; Lihat Skor</button>
          </div>
        </div>
      </div>
    ` : "";

    body.innerHTML = `
      <div class="quiz-shell">
        <div class="quiz-mode-bar">
          <div class="quiz-mode-left">
            ${timerPillHtml}
            <span style="font-size: 13px; font-weight: 700;">
              ${isDrill ? "⚡ Langsung Koreksi (Drill)" : "📝 Simulasi Ujian (Koreksi di Akhir)"} · ${s.selectedBabs.length} Bab
            </span>
          </div>
          <div class="quiz-filter-btns" style="gap:10px;">
            ${!isDrill ? `<button type="button" class="pill-btn chip-green" id="btnSubmitAllFinal" title="Kumpulkan ujian dari bar atas (jauh dari tombol lanjut)">✓ Selesai / Kumpulkan (${answeredCount}/${total})</button>` : ""}
            <button type="button" class="pill-btn chip-red final-exit-btn" id="btnExitFinalExam">✕ Keluar Tes</button>
          </div>
        </div>

        ${simStripHtml}
        ${s.isWrongRetry ? `<div class="kotoba-recall-badges kotoba-repeat-notice" style="margin-bottom:10px;"><span class="zone-pill zone-amber">🔁 Sesi ulang soal salah</span><span class="kbd-hint">Soal-soal ini diambil dari jawaban yang pernah salah di tes sebelumnya.</span></div>` : ""}

        <div class="quiz-progress-head">
          <span>Soal ${s.step + 1} dari ${total} ${q.bab ? `(Bab ${q.bab})` : ""}</span>
          <span>${isDrill ? `Benar sejauh ini: <strong>${correctSoFar} / ${answeredCount}</strong>` : `Terjawab: <strong>${answeredCount} / ${total}</strong>${flaggedCount > 0 ? ` · <span style="color:var(--zone-amber-fg); font-weight:700;">🚩 ${flaggedCount} Ragu</span>` : ""}`}</span>
        </div>
        <div class="progress-track" style="margin-bottom: 16px;">
          <div class="progress-fill" style="width: ${pctBar}%"></div>
        </div>

        <div class="quiz-card">
          <div class="quiz-tag-row">
            <span class="quiz-type-badge">${formatJpHtml(q.badge || `Bab ${q.bab || ""}`)}</span>
            ${s.isWrongRetry ? `<span class="zone-pill zone-amber">🔁 Diulang dari daftar salah</span>` : ""}
            ${!isDrill ? `<button type="button" class="pill-btn ${isFlaggedCurrent ? "chip-amber is-flagged" : ""}" id="btnFinalFlag">${isFlaggedCurrent ? "🚩 Ditandai Ragu" : "🏳️ Tandai Ragu-ragu"}</button>` : ""}
            <button type="button" class="link-btn" id="btnPeekCheat">${q.bab ? `Intip Rumus Cepat Bab ${q.bab}` : "Intip Master Rumus Cepat"}</button>
          </div>

          <div class="quiz-prompt-row">
            <div class="quiz-prompt">${formatPromptHtml(q.prompt)}</div>
            ${speakPrompt ? ttsBtnHtml(speakPrompt) : ""}
          </div>
          ${q.promptRomaji ? `<span class="romaji quiz-prompt-romaji">${formatRomajiHtml(q.promptRomaji)}</span>` : ""}
          <p class="quiz-sub">${esc(q.sub || "")}</p>

          ${interactionHtml}

          ${isDrill && rec ? `
            <div class="feedback-box ${rec.ok ? "is-correct" : "is-wrong"}">
              <div class="feedback-title">${rec.ok ? "✓ Benar!" : rec.timedOut ? "⏱ Waktu soal habis — pelajari penjelasannya:" : "✕ Belum tepat — pelajari penjelasannya:"}</div>
              ${getQuestionQuickAnswer(q) ? `<div class="quick-answer-banner"><strong>⚡ Kunci Cepat:</strong> ${formatJpHtml(getQuestionQuickAnswer(q))}</div>` : ""}
              <p class="feedback-explain">${formatJpHtml(q.explain || "")}</p>
              ${q.type === "mcq" && typeof renderOptionBreakdownHtml === "function"
                ? `<div class="opt-exp-heading">📋 Rincian Pilihan A / B / C / D</div>${renderOptionBreakdownHtml(q, rec.selectedOption, { showRomaji: state.showRomaji })}`
                : ""}
            </div>
          ` : ""}

          <div class="quiz-nav-row">
            <span class="kbd-hint">${q.type === "mcq" ? (isDrill ? "Pintasan: angka 1–4 pilih · Enter lanjut" : "Pilih jawaban lalu lanjut · Selesai ada di kanan atas") : "Ketik Hiragana atau Romaji"}</span>
            ${navRightHtml}
          </div>
        </div>
      </div>
      ${confirmModalHtml}
    `;

    document.getElementById("btnExitFinalExam").addEventListener("click", () => {
      guardFinalExamExit(() => openFinalExam());
    });

    const btnFlag = document.getElementById("btnFinalFlag");
    if (btnFlag && !isDrill) {
      btnFlag.addEventListener("click", () => {
        if (s.flagged[q.id]) delete s.flagged[q.id];
        else s.flagged[q.id] = true;
        renderFinalExamRunning();
      });
    }

    const btnJumpFlagTop = document.getElementById("btnJumpNextFlagged");
    if (btnJumpFlagTop && targetNextFlagIdx >= 0) {
      btnJumpFlagTop.addEventListener("click", () => {
        s.step = targetNextFlagIdx;
        renderFinalExamRunning();
      });
    }

    document.getElementById("btnPeekCheat").addEventListener("click", () => {
      if (q.bab) openCheatModalForChapter(q.bab);
      else openMasterCheatModal();
    });

    if (q.type === "mcq") {
      body.querySelectorAll(".option-btn").forEach((btn) => {
        btn.addEventListener("click", () => submitFinalMcq(Number(btn.dataset.opt)));
      });
    } else {
      const form = document.getElementById("finalInputForm");
      const input = document.getElementById("finalTextInput");
      if (input && !locked && window.innerWidth > 820) input.focus();
      if (input && !isDrill) {
        input.addEventListener("input", () => {
          const val = input.value;
          const ok = norm(val) !== "" && Array.isArray(q.accepted) && q.accepted.some((a) => norm(a) === norm(val));
          s.answers[q.id] = { selectedOption: null, inputValue: val, ok, timedOut: false };
          const submitBtn = document.getElementById("btnSubmitAllFinal");
          if (submitBtn) {
            const cnt = s.questions.filter((item) => isFinalQuestionAnswered(item, s.answers[item.id])).length;
            submitBtn.textContent = `✓ Selesai / Kumpulkan (${cnt}/${total})`;
          }
        });
      }
      if (form) {
        form.addEventListener("submit", (e) => {
          e.preventDefault();
          if (!locked && input) submitFinalInput(input.value);
        });
      }
    }

    body.querySelectorAll("[data-sim-jump]").forEach((btn) => {
      btn.addEventListener("click", () => {
        s.step = Number(btn.dataset.simJump);
        renderFinalExamRunning();
      });
    });

    const prevBtn = document.getElementById("btnFinalPrev");
    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        if (s.step > 0) {
          s.step -= 1;
          renderFinalExamRunning();
        }
      });
    }
    const nextBtn = document.getElementById("btnFinalNext");
    if (nextBtn) nextBtn.addEventListener("click", () => nextFinalQ());

    const submitAllBtn = document.getElementById("btnSubmitAllFinal");
    if (submitAllBtn) submitAllBtn.addEventListener("click", () => {
      state.finalConfirmOpen = true;
      renderFinalExamRunning();
    });

    const lastFinishBtn = document.getElementById("btnFinalLastFinish");
    if (lastFinishBtn) lastFinishBtn.addEventListener("click", () => {
      state.finalConfirmOpen = true;
      renderFinalExamRunning();
    });

    const confirmOverlay = document.getElementById("finalConfirmModal");
    if (confirmOverlay) {
      confirmOverlay.addEventListener("click", (e) => {
        if (e.target === confirmOverlay) {
          state.finalConfirmOpen = false;
          renderFinalExamRunning();
        }
      });
      const btnCancel = document.getElementById("btnFinalConfirmCancel");
      if (btnCancel) btnCancel.addEventListener("click", () => {
        state.finalConfirmOpen = false;
        renderFinalExamRunning();
      });
      const btnOk = document.getElementById("btnFinalConfirmOk");
      if (btnOk) btnOk.addEventListener("click", () => {
        state.finalConfirmOpen = false;
        finishFinalExam("manual");
      });
      const btnJumpEmpty = document.getElementById("btnFinalConfirmJumpEmpty");
      if (btnJumpEmpty && firstUnansweredIdx >= 0) {
        btnJumpEmpty.addEventListener("click", () => {
          state.finalConfirmOpen = false;
          s.step = firstUnansweredIdx;
          renderFinalExamRunning();
        });
      }
      const btnJumpFlag = document.getElementById("btnFinalConfirmJumpFlag");
      if (btnJumpFlag && firstFlaggedIdx >= 0) {
        btnJumpFlag.addEventListener("click", () => {
          state.finalConfirmOpen = false;
          s.step = firstFlaggedIdx;
          renderFinalExamRunning();
        });
      }
    }
  }

  function renderFinalExamResult() {
    const body = document.getElementById("chapterBody");
    const s = state.finalSession;
    if (!body || !s) return;

    const total = s.questions.length;
    const correctCount = s.questions.filter((q) => s.answers[q.id] && s.answers[q.id].ok).length;
    const wrongQuestions = s.questions.filter((q) => !(s.answers[q.id] && s.answers[q.id].ok));
    const pct = total > 0 ? Math.round((correctCount / total) * 100) : 0;

    const msg = s.finishReason === "time_up"
      ? `⏱ Waktu habis! Dari ${total} soal, kamu berhasil menjawab benar ${correctCount} soal (${pct}%).`
      : pct >= 80
      ? `Luar biasa! Skor Tes Akhir ${pct}% (${correctCount}/${total}) dan tersimpan di browser.`
      : `Skor ${pct}% (${correctCount}/${total}). Periksa pembahasan di bawah atau ulangi khusus soal yang masih meleset.`;

    const filter = state.finalReviewFilter || "all";
    const flaggedMap = (s.flagged && typeof s.flagged === "object") ? s.flagged : {};
    const flaggedQuestions = s.questions.filter((q) => Boolean(flaggedMap[q.id]));
    const reviewItems = s.questions
      .map((q, idx) => ({ q, idx, rec: s.answers[q.id] || { ok: false }, isFlagged: Boolean(flaggedMap[q.id]) }))
      .filter(({ rec, isFlagged }) => (
        filter === "wrong" ? !rec.ok
        : filter === "correct" ? rec.ok
        : filter === "flagged" ? isFlagged
        : true
      ));

    const reviewHtml = reviewItems.map(({ q, idx, rec, isFlagged }) => {
      let userAnsText = "(Tidak dijawab)";
      let correctAnsText = "";
      if (q.type === "mcq") {
        if (rec.selectedOption !== null && rec.selectedOption !== undefined && q.options[rec.selectedOption]) {
          userAnsText = q.options[rec.selectedOption].jp;
        }
        correctAnsText = q.options[q.answer] ? q.options[q.answer].jp : "";
      } else {
        if (rec.inputValue && rec.inputValue.trim()) userAnsText = rec.inputValue;
        correctAnsText = q.displayAnswer || (q.accepted && q.accepted[0]) || "";
      }

      return `
        <article class="final-review-item ${rec.ok ? "is-correct" : "is-wrong"}">
          <div class="final-review-meta">
            <span><strong>No. ${idx + 1}</strong> · ${q.bab ? `Bab ${q.bab}` : "Lintas Bab"} · ${formatJpHtml(q.badge || "")}</span>
            <span style="display:flex; gap:6px; align-items:center; flex-wrap:wrap;">
              ${isFlagged ? `<span class="zone-pill zone-amber">🚩 Ditandai Ragu</span>` : ""}
              <span class="zone-pill ${rec.ok ? "zone-green" : "zone-red"}">${rec.ok ? "✓ Benar" : rec.timedOut ? "⏱ Waktu Habis" : "✕ Salah"}</span>
            </span>
          </div>
          <div class="final-review-prompt">${formatPromptHtml(q.prompt)}</div>
          <div class="final-review-ans">
            <span>Jawaban kamu: <strong class="jp">${formatJpHtml(userAnsText)}</strong></span>
            ${!rec.ok ? `<span>Jawaban benar: <strong class="jp">${formatJpHtml(correctAnsText)}</strong></span>` : ""}
          </div>
          ${getQuestionQuickAnswer(q) ? `<div class="quick-answer-banner"><strong>⚡ Kunci Cepat:</strong> ${formatJpHtml(getQuestionQuickAnswer(q))}</div>` : ""}
          ${q.explain ? `<p class="final-review-explain">${formatJpHtml(q.explain)}</p>` : ""}
          ${q.type === "mcq" && typeof renderOptionBreakdownHtml === "function"
            ? `<div class="opt-exp-heading">📋 Rincian Pilihan A / B / C / D</div>${renderOptionBreakdownHtml(q, rec.selectedOption, { showRomaji: state.showRomaji })}`
            : ""}
        </article>
      `;
    }).join("");

    body.innerHTML = `
      <div class="quiz-shell">
        <div class="result-card">
          <p class="eyebrow">HASIL TES AKHIR · ${s.correctionMode === "drill" ? "LANGSUNG KOREKSI" : "SIMULASI UJIAN"}</p>
          <div class="result-score">${correctCount} / ${total} <span class="result-pct">(${pct}%)</span></div>
          <p class="result-msg">${esc(msg)}</p>
          <div style="display:flex; gap:8px; flex-wrap:wrap; margin:0 0 14px;">
            <span class="zone-pill zone-neutral">⏱ Waktu Mengerjakan: ${esc(typeof formatExamDurationLabel === "function" ? formatExamDurationLabel(s.elapsedSec) : `${s.elapsedSec || 0} detik`)}</span>
            <span class="zone-pill ${s.timerMode === "none" ? "zone-green" : "zone-amber"}">${s.timerMode === "none" ? "⌛ Waktu Sisa: Mode Santai (Stopwatch)" : `⌛ Waktu Sisa: ${esc(typeof formatExamDurationLabel === "function" ? formatExamDurationLabel(s.remainingSec) : `${s.remainingSec || 0} detik`)}`}</span>
          </div>
          <div class="result-actions">
            ${wrongQuestions.length > 0 ? `
              <button type="button" class="btn-primary" id="btnFinalRetryWrong">
                Ulangi ${wrongQuestions.length} Soal Salah Saja
              </button>
            ` : ""}
            <button type="button" class="btn-secondary" id="btnFinalReconfigure">⚙️ Atur Ulang Tes Akhir</button>
            ${!s.isWrongRetry ? `<button type="button" class="btn-secondary" id="btnFinalRerunSame">🎲 Acak Paket Baru (Setelan Sama)</button>` : ""}
            <button type="button" class="btn-secondary" id="btnFinalBackOverview">← Kembali ke Peta Bab</button>
          </div>
        </div>

        <div class="final-review-header">
          <h2 style="margin:0; font-size:17px;">Pembahasan Lengkap (${s.questions.length} Soal)</h2>
          <div class="final-review-filters">
            <button type="button" class="filter-chip ${filter === "all" ? "is-active" : ""}" data-rev-filter="all">Semua (${total})</button>
            <button type="button" class="filter-chip chip-red ${filter === "wrong" ? "is-active" : ""}" data-rev-filter="wrong">Salah (${wrongQuestions.length})</button>
            <button type="button" class="filter-chip chip-green ${filter === "correct" ? "is-active" : ""}" data-rev-filter="correct">Benar (${correctCount})</button>
            ${s.correctionMode !== "drill" || flaggedQuestions.length > 0 ? `<button type="button" class="filter-chip chip-amber ${filter === "flagged" ? "is-active" : ""}" data-rev-filter="flagged">🚩 Ragu-ragu (${flaggedQuestions.length})</button>` : ""}
          </div>
        </div>

        <div class="final-review-list">${reviewHtml || '<p style="color:var(--color-ink-muted);">Tidak ada soal pada filter ini.</p>'}</div>
      </div>
    `;

    const btnWrong = document.getElementById("btnFinalRetryWrong");
    if (btnWrong) {
      btnWrong.addEventListener("click", () => {
        const mixedWrong = fisherYates(wrongQuestions).map((q) => shuffleQuestionOptions(q, q.bab));
        beginFinalExamSession({
          questions: mixedWrong,
          selectedBabs: s.selectedBabs,
          timerMode: s.timerMode,
          perQSeconds: s.perQSeconds,
          totalMinutes: s.totalMinutes,
          correctionMode: s.correctionMode,
          isWrongRetry: true
        });
      });
    }

    document.getElementById("btnFinalReconfigure").addEventListener("click", () => openFinalExam());

    const btnRerun = document.getElementById("btnFinalRerunSame");
    if (btnRerun) btnRerun.addEventListener("click", () => startFinalExamFromSetup());

    document.getElementById("btnFinalBackOverview").addEventListener("click", () => renderOverview());

    body.querySelectorAll("[data-rev-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.finalReviewFilter = btn.dataset.revFilter;
        renderFinalExamResult();
      });
    });
  }

  function renderQuizBody(ch) {
    const body = document.getElementById("chapterBody");
    const total = state.quizIndices.length;
    const savedWrongCount = getSavedWrongCount(ch);

    const b17Count = (prefix) => ch.questions.filter((q) => q.section && q.section.startsWith(prefix)).length;
    const bab17FilterHtml = ch.isMergedBab17 ? `
      <div class="quiz-filter-btns">
        <button type="button" class="filter-chip ${state.quizModeLabel.startsWith("Semua") ? "is-active" : ""}" data-b17set="all">Semua (${ch.questions.length})</button>
        <button type="button" class="filter-chip ${state.quizModeLabel.startsWith("Tema A") ? "is-active" : ""}" data-b17set="A">A: [Kata Kerja]-ない (${b17Count("A")})</button>
        <button type="button" class="filter-chip ${state.quizModeLabel.startsWith("Tema B") ? "is-active" : ""}" data-b17set="B">B: ～ないでください (${b17Count("B")})</button>
        <button type="button" class="filter-chip ${state.quizModeLabel.startsWith("Tema C") ? "is-active" : ""}" data-b17set="C">C: ～なければなりません (${b17Count("C")})</button>
        <button type="button" class="filter-chip ${state.quizModeLabel.startsWith("Tema D") ? "is-active" : ""}" data-b17set="D">D: ～なくてもいいです (${b17Count("D")})</button>
      </div>
    ` : "";

    const kanaFilterHtml = ch.isKanaQuiz ? `
      <div class="quiz-filter-btns">
        <button type="button" class="filter-chip ${state.kanaQuizSet === "all" ? "is-active" : ""}" data-kset="all">Semua (40)</button>
        <button type="button" class="filter-chip ${state.kanaQuizSet === "hiragana" ? "is-active" : ""}" data-kset="hiragana">Hiragana (10)</button>
        <button type="button" class="filter-chip ${state.kanaQuizSet === "katakana" ? "is-active" : ""}" data-kset="katakana">Katakana (10)</button>
        <button type="button" class="filter-chip ${state.kanaQuizSet === "kembar" ? "is-active" : ""}" data-kset="kembar">Huruf Kembar (10)</button>
        <button type="button" class="filter-chip ${state.kanaQuizSet === "kata" ? "is-active" : ""}" data-kset="kata">Baca Kata (10)</button>
      </div>
    ` : "";

    const savedWrongBtnHtml = savedWrongCount > 0 && !state.quizIsWrongRetry ? `
      <button type="button" class="filter-chip chip-red" id="btnDrillSavedWrong">
        🔁 Latih ${savedWrongCount} Soal Salah Tersimpan
      </button>
    ` : "";

    let bankDrillHtml = "";
    if (ch.bankSize && !ch.isFinalExam && !ch.isKanaQuiz && !ch.isRefQuiz) {
      const seenSet = new Set(getSeenChapterIds(ch.num));
      const seenCount = ch.questions.filter((q) => seenSet.has(q.id)).length;
      const bankRound = summarizeSeenCounts(ch.questions, getSeenBankCounts(ch.num));
      bankDrillHtml = `
        <span class="zone-pill ${bankRound.completedRounds > 0 ? "zone-green" : "zone-neutral"}" id="bankSeenBadge" title="Rotasi wajib merata: semua soal keluar dulu sebelum ronde berikutnya">
          🔁 Ronde ${bankRound.round} · ${bankRound.seenInRound}/${bankRound.total} keluar · sisa ${bankRound.remainingInRound}
        </span>
        ${bankRound.remainingInRound > 0 && bankRound.remainingInRound < bankRound.total ? `<button type="button" class="filter-chip" id="btnDrillUnseen">🎯 Kuras Sisa Ronde ${bankRound.round} (${bankRound.remainingInRound} sisa)</button>` : ""}
        <button type="button" class="filter-chip ${total === ch.questions.length ? "is-active" : ""}" id="btnDrillAll50">📚 Semua ${ch.questions.length} Soal (Acak)</button>
        ${(bankRound.totalSeen > 0 || seenCount > 0) ? `<button type="button" class="filter-chip" id="btnResetSeenBank">🔄 Reset Riwayat</button>` : ""}
      `;
    }

    const retryBannerHtml = state.quizIsWrongRetry ? `
      <div class="kotoba-recall-badges kotoba-repeat-notice" style="margin-bottom:10px;">
        <span class="zone-pill zone-amber">🔁 Sesi ulang soal salah</span>
        <span class="kbd-hint">Soal-soal ini berasal dari daftar yang pernah kamu lewatkan.</span>
      </div>
    ` : "";

    const topBarHtml = `
      <div class="quiz-mode-bar">
        <div class="quiz-mode-left">
          <span class="no-timer-pill">Tanpa Batas Waktu</span>
          <span style="font-size: 13px; font-weight: 700;">${esc(state.quizModeLabel)}</span>
        </div>
        <div class="quiz-filter-btns">
          ${bankDrillHtml}
          ${savedWrongBtnHtml}
          ${bab17FilterHtml}
          ${kanaFilterHtml}
        </div>
      </div>
    `;

    // Hasil Kuis
    if (state.currentStep >= total) {
      const correctCount = Object.values(state.results).filter(Boolean).length;
      const pct = total > 0 ? Math.round((correctCount / total) * 100) : 0;
      saveQuizScore(ch, correctCount, total);

      const nextCh = !ch.isFinalExam && !ch.isKanaQuiz && !ch.isRefQuiz ? getNextChapter(ch.num) : null;
      const msg = pct >= 80
        ? `Mantap sekali! Skor kamu ${pct}% — materi ini sudah dikuasai dan tersimpan di browser.`
        : `Tidak masalah, tidak ada batas waktu! Intip lagi Rumus Cepat atau ulangi khusus soal yang meleset.`;

      const backLabel = ch.isKanaQuiz
        ? "← Kembali ke Tabel Kana"
        : ch.isRefQuiz
        ? "← Kembali ke Materi Referensi"
        : ch.isFinalExam
        ? "← Kembali ke Peta Bab"
        : `← Lihat Materi Bab ${ch.num}`;

      body.innerHTML = `
        <div class="quiz-shell">
          ${topBarHtml}
          <div class="result-card">
            <p class="eyebrow">HASIL LATIHAN · ${esc(state.quizModeLabel)}</p>
            <div class="result-score">${correctCount} / ${total} <span class="result-pct">(${pct}%)</span></div>
            <p class="result-msg">${esc(msg)}</p>
            <div class="result-actions">
              ${state.wrongIds.length > 0 ? `
                <button type="button" class="btn-primary" id="btnRetryWrong">
                  Ulangi ${state.wrongIds.length} Soal Salah Saja
                </button>
              ` : ""}
              <button type="button" class="btn-secondary" id="btnRetrySet">Ulangi Paket Ini</button>
              ${ch.bankSize ? `<button type="button" class="btn-secondary" id="btnNewSample">🎲 Acak Soal Baru</button>` : ""}
              <button type="button" class="btn-secondary" id="btnBackMateri">${esc(backLabel)}</button>
              ${nextCh ? `
                <button type="button" class="btn-primary" id="btnGoNextCh">
                  Lanjut ke Bab ${nextCh.num} →
                </button>
              ` : ""}
            </div>
          </div>
        </div>
      `;

      bindQuizTopActions(body, ch);
      const btnWrong = document.getElementById("btnRetryWrong");
      if (btnWrong) {
        btnWrong.addEventListener("click", () => {
          const idxs = state.wrongIds.map((id) => ch.questions.findIndex((q) => q.id === id)).filter((i) => i >= 0);
          resetQuiz(idxs, `Ulangi ${idxs.length} Soal Salah`, true);
          renderQuizBody(ch);
        });
      }
      document.getElementById("btnRetrySet").addEventListener("click", () => {
        resetQuiz([...state.quizIndices], state.quizModeLabel, state.quizIsWrongRetry);
        renderQuizBody(ch);
      });
      const btnNewSample = document.getElementById("btnNewSample");
      if (btnNewSample) {
        btnNewSample.addEventListener("click", () => {
          const idxs = pickSampleIndices(ch);
          resetQuiz(idxs, `${idxs.length} Soal Acak dari Bank ${ch.bankSize} Bab ${ch.num}`, false);
          renderQuizBody(ch);
        });
      }
      document.getElementById("btnBackMateri").addEventListener("click", () => {
        if (ch.isKanaQuiz) {
          openKana("hiragana");
        } else if (ch.isRefQuiz) {
          state.refTab = "materi";
          state.activeTab = "materi";
          renderReferencesView();
        } else if (ch.isFinalExam) {
          renderOverview();
        } else {
          state.activeTab = "materi";
          renderChapterView();
        }
      });
      const btnNextCh = document.getElementById("btnGoNextCh");
      if (btnNextCh && nextCh) {
        btnNextCh.addEventListener("click", () => openChapter(nextCh.num, "materi"));
      }
      return;
    }

    const q = ch.questions[state.quizIndices[state.currentStep]];
    const answeredCount = Object.keys(state.results).length;
    const correctCount = Object.values(state.results).filter(Boolean).length;
    const pctBar = Math.round(((state.currentStep + (state.answered ? 1 : 0)) / total) * 100);
    const speakPrompt = extractSpeakablePrompt(q.prompt);

    let interactionHtml = "";
    if (q.type === "mcq") {
      interactionHtml = `
        <div class="options-grid">
          ${q.options.map((opt, idx) => {
            let cls = "";
            if (state.answered) {
              if (idx === q.answer) cls = "is-correct";
              else if (idx === state.selectedOption) cls = "is-wrong";
            }
            const optAudio = !ch.isKanaQuiz && hasJapaneseText(opt.jp) ? ttsBtnHtml(opt.jp, "tts-btn-opt") : "";
            return `
              <div class="option-row">
                <button type="button" class="option-btn ${cls}" data-opt="${idx}" ${state.answered ? "disabled" : ""}>
                  <span class="option-key">${idx + 1}</span>
                  <div class="option-content">
                    <span class="option-jp">${formatJpHtml(opt.jp)}</span>
                    ${opt.romaji ? `<span class="romaji">${esc(opt.romaji)}</span>` : ""}
                  </div>
                </button>
                ${optAudio}
              </div>
            `;
          }).join("")}
        </div>
      `;
    } else {
      interactionHtml = `
        <form class="input-quiz-form" id="inputQuizForm">
          <input
            type="text"
            class="quiz-text-input ${state.answered ? (state.isCorrectCurrent ? "is-correct" : "is-wrong") : ""}"
            id="quizTextInput"
            value="${esc(state.inputValue)}"
            placeholder="${esc(sanitizeInputPlaceholder(q))}"
            autocomplete="off"
            autocapitalize="off"
            autocorrect="off"
            spellcheck="false"
            enterkeyhint="done"
            ${state.answered ? "disabled" : ""}
          >
          ${!state.answered ? `<button type="submit" class="btn-primary">Cek Jawaban</button>` : ""}
        </form>
        ${state.answered && !state.isCorrectCurrent ? `
          <div class="expected-answer-line">Jawaban benar: <strong class="jp">${formatJpHtml(q.displayAnswer)}</strong></div>
        ` : ""}
      `;
    }

    const peekText = ch.isKanaQuiz
      ? "Intip Huruf Kana"
      : ch.isRefQuiz
      ? "Intip Materi Referensi"
      : ch.isFinalExam
      ? (q.bab ? `Intip Rumus Cepat Bab ${q.bab}` : "Intip Master Rumus Cepat")
      : `Intip Rumus Cepat Bab ${ch.num}`;

    body.innerHTML = `
      <div class="quiz-shell">
        ${topBarHtml}
        ${retryBannerHtml}

        <div class="quiz-progress-head">
          <span>Soal ${state.currentStep + 1} dari ${total}</span>
          <span>Benar sejauh ini: <strong>${correctCount} / ${answeredCount}</strong></span>
        </div>
        <div class="progress-track" style="margin-bottom: 16px;">
          <div class="progress-fill" style="width: ${pctBar}%"></div>
        </div>

        <div class="quiz-card">
          <div class="quiz-tag-row">
            <span class="quiz-type-badge">${formatJpHtml(q.badge)}${q.archiveEd1 ? `<span class="kotoba-ed-pill is-ed1">Arsip Ed. 1 · Penambah Kosakata</span>` : ""}</span>
            ${state.quizIsWrongRetry ? `<span class="zone-pill zone-amber">🔁 Diulang dari daftar salah</span>` : ""}
            <button type="button" class="link-btn" id="btnPeekCheat">${esc(peekText)}</button>
          </div>

          <div class="quiz-prompt-row">
            <div class="quiz-prompt">${formatPromptHtml(q.prompt)}</div>
            ${!ch.isKanaQuiz && speakPrompt ? ttsBtnHtml(speakPrompt) : ""}
          </div>
          ${q.promptRomaji ? `<span class="romaji quiz-prompt-romaji">${formatRomajiHtml(q.promptRomaji)}</span>` : ""}
          ${!(ch && ch.isKanaQuiz) && q.sub ? `<p class="quiz-sub">${esc(q.sub)}</p>` : ""}

          ${interactionHtml}

          ${state.answered ? (() => {
            const qaText = typeof getQuestionQuickAnswer === "function" ? getQuestionQuickAnswer(q) : "";
            const breakdownHtml = q.type === "mcq" && typeof renderOptionBreakdownHtml === "function"
              ? renderOptionBreakdownHtml(q, state.selectedOption, { clsPrefix: "opt-exp", showRomaji: state.showRomaji })
              : "";
            return `
              <div class="feedback-box ${state.isCorrectCurrent ? "is-correct" : "is-wrong"}">
                <div class="feedback-title">${state.isCorrectCurrent ? "✓ Benar!" : "✕ Belum tepat — pelajari pembahasannya:"}</div>
                ${qaText ? `<div class="quick-answer-banner"><strong>⚡ Jawaban Cepat:</strong> ${formatJpHtml(qaText)}</div>` : ""}
                <p class="feedback-explain">${formatJpHtml(q.explain)}</p>
                ${breakdownHtml ? `<div class="opt-exp-heading">📖 Pembahasan Lengkap · Analisis Opsi A / B / C / D</div>${breakdownHtml}` : ""}
              </div>
            `;
          })() : ""}

          <div class="quiz-nav-row">
            <span class="kbd-hint">${q.type === "mcq" ? "Pintasan: angka 1–4 pilih · Enter lanjut" : "Ketik Hiragana atau Romaji lalu Enter"}</span>
            ${state.answered ? `
              <button type="button" class="btn-primary" id="btnNextQ">
                ${state.currentStep + 1 < total ? "Soal Berikutnya →" : "Lihat Hasil →"}
              </button>
            ` : ""}
          </div>
        </div>
      </div>
    `;

    bindQuizTopActions(body, ch);

    document.getElementById("btnPeekCheat").addEventListener("click", () => {
      if (ch.isKanaQuiz) {
        openKana("kembar");
      } else if (ch.isRefQuiz) {
        state.refTab = "materi";
        state.activeTab = "materi";
        renderReferencesView();
      } else if (ch.isFinalExam && q.bab) {
        openCheatModalForChapter(q.bab);
      } else if (!ch.isFinalExam) {
        openCheatModalForChapter(ch.num);
      } else {
        openMasterCheatModal();
      }
    });

    if (q.type === "mcq") {
      body.querySelectorAll(".option-btn").forEach((btn) => {
        btn.addEventListener("click", () => submitMcq(ch, Number(btn.dataset.opt)));
      });
    } else {
      const form = document.getElementById("inputQuizForm");
      const input = document.getElementById("quizTextInput");
      if (input && !state.answered && window.innerWidth > 820) input.focus();
      if (form) {
        form.addEventListener("submit", (e) => {
          e.preventDefault();
          if (!state.answered) submitInput(ch, input.value);
        });
      }
    }

    const nextBtn = document.getElementById("btnNextQ");
    if (nextBtn) nextBtn.addEventListener("click", () => nextQ(ch));
  }

  function bindQuizTopActions(container, ch) {
    const drillWrong = container.querySelector("#btnDrillSavedWrong");
    if (drillWrong) {
      drillWrong.addEventListener("click", () => {
        const key = quizScopeKey(ch);
        const ids = activeProfile().wrongBank[key] || [];
        const idxs = ids.map((id) => ch.questions.findIndex((q) => q.id === id)).filter((i) => i >= 0);
        if (idxs.length > 0) {
          resetQuiz(idxs, `Latih ${idxs.length} Soal Salah Tersimpan`, true);
          renderQuizBody(ch);
        }
      });
    }

    if (ch.bankSize && !ch.isFinalExam && !ch.isKanaQuiz && !ch.isRefQuiz) {
      const btnUnseen = container.querySelector("#btnDrillUnseen");
      if (btnUnseen) {
        btnUnseen.addEventListener("click", () => {
          const idxs = pickSampleIndices(ch, "unseen");
          resetQuiz(idxs, `Kuras ${idxs.length} Soal Baru Bab ${ch.num}`, false);
          renderQuizBody(ch);
        });
      }
      const btnAll50 = container.querySelector("#btnDrillAll50");
      if (btnAll50) {
        btnAll50.addEventListener("click", () => {
          const idxs = pickSampleIndices(ch, "all");
          resetQuiz(idxs, `Semua ${idxs.length} Soal Acak Bab ${ch.num}`, false);
          renderQuizBody(ch);
        });
      }
      const btnResetSeen = container.querySelector("#btnResetSeenBank");
      if (btnResetSeen) {
        btnResetSeen.addEventListener("click", () => {
          const prof = activeProfile();
          if (prof.seenBankIds) delete prof.seenBankIds[ch.num];
          if (prof.seenBankCounts) delete prof.seenBankCounts[ch.num];
          persistProfiles();
          const idxs = pickSampleIndices(ch);
          resetQuiz(idxs, `${idxs.length} Soal Acak dari Bank ${ch.bankSize} Bab ${ch.num}`, false);
          renderQuizBody(ch);
        });
      }
    }

    if (ch.isMergedBab17) {
      container.querySelectorAll("[data-b17set]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const s = btn.dataset.b17set;
          if (s === "all") resetQuiz(ch.questions.map((_, i) => i), `Semua ${ch.questions.length} Soal Bab 17`, false);
          else if (s === "A") resetQuiz(ch.questions.map((q, i) => (q.section && q.section.startsWith("A") ? i : -1)).filter((i) => i >= 0), "Tema A · [Kata Kerja]-ない", true);
          else if (s === "B") resetQuiz(ch.questions.map((q, i) => (q.section && q.section.startsWith("B") ? i : -1)).filter((i) => i >= 0), "Tema B · ～ないでください", true);
          else if (s === "C") resetQuiz(ch.questions.map((q, i) => (q.section && q.section.startsWith("C") ? i : -1)).filter((i) => i >= 0), "Tema C · ～なければなりません", true);
          else if (s === "D") resetQuiz(ch.questions.map((q, i) => (q.section && q.section.startsWith("D") ? i : -1)).filter((i) => i >= 0), "Tema D · ～なくてもいいです", true);
          renderQuizBody(ch);
        });
      });
    }

    if (ch.isKanaQuiz) {
      container.querySelectorAll("[data-kset]").forEach((btn) => {
        btn.addEventListener("click", () => {
          startKanaQuiz(btn.dataset.kset);
          renderQuizBody(state.activeKanaQuizObj);
        });
      });
    }
  }

  function submitMcq(ch, optIdx) {
    if (state.answered) return;
    const q = ch.questions[state.quizIndices[state.currentStep]];
    const ok = optIdx === q.answer;
    state.answered = true;
    state.selectedOption = optIdx;
    state.isCorrectCurrent = ok;
    state.results[q.id] = ok;
    if (!ok && !state.wrongIds.includes(q.id)) state.wrongIds.push(q.id);
    recordAnswerToWrongBank(ch, q.id, ok);
    markChapterQuestionSeen(ch, q.id);
    renderQuizBody(ch);
  }

  function submitInput(ch, raw) {
    if (state.answered) return;
    const cleaned = norm(raw);
    if (!cleaned) return;
    const q = ch.questions[state.quizIndices[state.currentStep]];
    const ok = q.accepted.some((a) => norm(a) === cleaned);
    state.answered = true;
    state.inputValue = raw;
    state.isCorrectCurrent = ok;
    state.results[q.id] = ok;
    if (!ok && !state.wrongIds.includes(q.id)) state.wrongIds.push(q.id);
    recordAnswerToWrongBank(ch, q.id, ok);
    markChapterQuestionSeen(ch, q.id);
    renderQuizBody(ch);
  }

  function nextQ(ch) {
    if (!state.answered) return;
    state.currentStep += 1;
    state.answered = false;
    state.selectedOption = null;
    state.inputValue = "";
    state.isCorrectCurrent = false;
    renderQuizBody(ch);
  }

  // ===== MODAL RUMUS CEPAT =====
  function openCheatModalForChapter(num) {
    const ch = getChapter(num);
    if (!ch || !ch.cheatSheet) return;
    document.getElementById("cheatModalEyebrow").textContent = `RUMUS CEPAT KHUSUS · BAB ${ch.num}`;
    document.getElementById("cheatModalTitle").innerHTML = formatJpHtml(ch.cheatSheet.title);
    document.getElementById("cheatModalBody").innerHTML = buildCheatSheetTablesHtml(ch.cheatSheet);
    document.getElementById("cheatModal").hidden = false;
  }

  function openMasterCheatModal() {
    document.getElementById("cheatModalEyebrow").textContent = "MASTER CHEAT SHEET · BAB 1 – 25";
    document.getElementById("cheatModalTitle").textContent = "Master Rumus Cepat N5: Partikel, Konjugasi 6 Bentuk, & Pola Kritis";
    const masterCs = {
      takeaway: "Peta lengkap partikel inti, 6 bentuk konjugasi kata kerja (ます形[けい]・て形[けい]・ない形[けい]・辞書形[じしょけい]・た形[けい]・普通形[ふつうけい]), dan pola kritis Bab 1–25. Buka Rumus Cepat tiap bab untuk rincian khusus bab tersebut.",
      tables: [
        {
          heading: "1. Peta Partikel Inti Bab 1–25",
          headers: ["Partikel", "Rumus", "Fungsi Utama", "Contoh & Romaji"],
          rows: [
            [
              "は (wa)",
              "[Topik / Subjek] ＋ は ＋ [Keterangan / Predikat]",
              "Penanda topik kalimat; juga dipakai untuk menekankan objek atau kontras.",
              "わたしは 学生[がくせい]です。 (Watashi wa gakusei desu. = Saya adalah pelajar.)"
            ],
            [
              "が (ga)",
              "[Objek Suka / Bisa / Ada] ＋ が ＋ 好[す]きです・できます・あります・います",
              "Penanda objek perasaan/kemampuan/keberadaan dan subjek pada anak kalimat.",
              "音楽[おんがく]が 好[す]きです。 (Ongaku ga suki desu. = Suka musik.) · 会議室[かいぎしつ]に 机[つくえ]が あります。 (Kaigishitsu ni tsukue ga arimasu. = Di ruang rapat ada meja.)"
            ],
            [
              "を (o)",
              "[Objek Langsung] ＋ を ＋ [Kata Kerja Aksi] · [Tempat Keluar/Lewat] ＋ を ＋ 出[で]ます",
              "Penanda objek langsung kata kerja transitif serta titik keluar atau tempat yang dilalui.",
              "ご飯[はん]を 食[た]べます。 (Gohan o tabemasu. = Makan nasi.) · 部屋[へや]を 出[で]ます。 (Heya o demasu. = Keluar dari kamar.)"
            ],
            [
              "に (ni)",
              "[Jam / Tanggal Spesifik] ＋ に · [Lokasi Keberadaan / Tujuan Masuk / Penerima] ＋ に",
              "Titik waktu pasti, tempat keberadaan (あります/います), tujuan masuk, dan penerima.",
              "6時[ろくじ]に 起[お]きます。 (Roku-ji ni okimasu. = Bangun jam 6.) · 友[とも]だちに 本[ほん]を あげます。 (Tomodachi ni hon o agemasu. = Memberi buku kepada teman.)"
            ],
            [
              "で (de)",
              "[Tempat Aksi] ＋ で · [Alat / Transportasi / Bahasa] ＋ で",
              "Lokasi terjadinya aksi aktif, sarana transportasi, alat bantu, dan bahasa yang digunakan.",
              "食堂[しょくどう]で 昼[ひる]ごはんを 食[た]べます。 (Shokudou de hirugohan o tabemasu. = Makan siang di kantin.) · 電車[でんしゃ]で 行[い]きます。 (Densha de ikimasu. = Pergi naik kereta.)"
            ],
            [
              "へ (e)",
              "[Tempat Tujuan] ＋ へ ＋ 行[い]きます・来[き]ます・帰[かえ]ります",
              "Penanda arah pergerakan menuju tempat tujuan.",
              "日本[にほん]へ 行[い]きます。 (Nihon e ikimasu. = Pergi ke Jepang.) · うちへ 帰[かえ]ります。 (Uchi e kaerimasu. = Pulang ke rumah.)"
            ],
            [
              "と (to)",
              "[Kata Benda] ＋ と ＋ [Kata Benda] · [Orang] ＋ と ＋ [Kata Kerja] · [Kalimat] ＋ と ＋ 思[おも]います・言[い]います",
              "Penghubung benda lengkap (dan), partner aksi (bersama), serta penanda isi pikiran/kutipan.",
              "友[とも]だちと 映画[えいが]を 見[み]ます。 (Tomodachi to eiga o mimasu. = Menonton film bersama teman.) · 明日[あした]は 雨[あめ]だと 思[おも]います。 (Ashita wa ame da to omoimasu. = Saya rasa besok hujan.)"
            ],
            [
              "から・まで・までに",
              "[Titik Awal] ＋ から ＋ [Titik Akhir] ＋ まで · [Batas Waktu] ＋ までに ＋ [Aksi Selesai]",
              "から (mulai dari), まで (berlangsung terus sampai), までに (paling lambat sebelum batas waktu).",
              "9時[くじ]から 5時[ごじ]まで 働[はたら]きます。 (Ku-ji kara go-ji made hatarakimasu. = Bekerja dari jam 9 sampai jam 5.) · 金曜日[きんようび]までに レポートを 出[だ]します。 (Kinyoubi made ni repooto o dashimasu. = Mengumpulkan laporan paling lambat Jumat.)"
            ]
          ]
        },
        {
          heading: "2. Peta Lengkap 6 Bentuk Kata Kerja N5",
          headers: [
            "Bentuk Kata Kerja",
            "Rumus Konjugasi (Golongan 1 · Golongan 2 · Golongan 3)",
            "Contoh Golongan 1 (Normal · い → わ · 行[い]って · あります)",
            "Contoh Golongan 2 & Golongan 3 (食[た]べます · します · 来[き]ます)"
          ],
          rows: [
            [
              "ます形[けい] (Bentuk Sopan)",
              "Golongan 1: [Akar bunyi -i] ＋ ます\nGolongan 2: [Akar bunyi -e / khusus -i] ＋ ます\nGolongan 3: します · 来[き]ます",
              "書[か]きます (kakimasu) · 飲[の]みます (nomimasu) · 買[か]います (kaimasu) · 行[い]きます (ikimasu) · あります (arimasu)",
              "Golongan 2: 食[た]べます (tabemasu) · 見[み]ます (mimasu)\nGolongan 3: します (shimasu) · 来[き]ます (kimasu)"
            ],
            [
              "て形[けい] (Bentuk -Te)",
              "Golongan 1: い・ち・り → って · み・び・に → んで · き → いて · ぎ → いで · し → して (khusus 行[い]きます → 行[い]って)\nGolongan 2: [Akar buang ます] ＋ て\nGolongan 3: し ＋ て · 来[き] ＋ て",
              "書[か]いて (kaite) · 飲[の]んで (nonde) · 買[か]って (katte) · 行[い]って (itte) · あって (atte)",
              "Golongan 2: 食[た]べて (tabete) · 見[み]て (mite)\nGolongan 3: して (shite) · 来[き]て (kite)"
            ],
            [
              "ない形[けい] (Bentuk -Nai)",
              "Golongan 1: [Bunyi -i → -a] ＋ ない (khusus い → わ ＋ ない · あります → ない)\nGolongan 2: [Akar buang ます] ＋ ない\nGolongan 3: し ＋ ない · 来[こ] ＋ ない",
              "書[か]かない (kakanai) · 飲[の]まない (nomanai) · 買[か]わない (kawanai) · 行[い]かない (ikanai) · ない (nai)",
              "Golongan 2: 食[た]べない (tabenai) · 見[み]ない (minai)\nGolongan 3: しない (shinai) · 来[こ]ない (konai)"
            ],
            [
              "辞書形[じしょけい] (Bentuk Kamus)",
              "Golongan 1: [Bunyi -i → -u]\nGolongan 2: [Akar buang ます] ＋ る\nGolongan 3: する · 来[く]る",
              "書[か]く (kaku) · 飲[の]む (nomu) · 買[か]う (kau) · 行[い]く (iku) · ある (aru)",
              "Golongan 2: 食[た]べる (taberu) · 見[み]る (miru)\nGolongan 3: する (suru) · 来[く]る (kuru)"
            ],
            [
              "た形[けい] (Bentuk -Ta)",
              "Golongan 1: Ikuti pola て形[けい], ganti て → た · で → だ (khusus 行[い]きます → 行[い]った)\nGolongan 2: [Akar buang ます] ＋ た\nGolongan 3: し ＋ た · 来[き] ＋ た",
              "書[か]いた (kaita) · 飲[の]んだ (nonda) · 買[か]った (katta) · 行[い]った (itta) · あった (atta)",
              "Golongan 2: 食[た]べた (tabeta) · 見[み]た (mita)\nGolongan 3: した (shita) · 来[き]た (kita)"
            ],
            [
              "普通形[ふつうけい] (Bentuk Biasa)",
              "Positif Kini: 辞書形[じしょけい] · Negatif Kini: ない形[けい]\nPositif Lampau: た形[けい] · Negatif Lampau: [Akar bentuk ない buang い] ＋ かった",
              "買[か]う・買[か]わない・買[か]った・買[か]わなかった (kau / kawanai / katta / kawanakatta) · ある・ない・あった・なかった (aru / nai / atta / nakatta)",
              "Golongan 2: 食[た]べる・食[た]べない・食[た]べた・食[た]べなかった (taberu / tabenai / tabeta / tabenakatta)\nGolongan 3: する・しない・した・しなかった (suru / shinai / shita / shinakatta) · 来[く]る・来[こ]ない・来[き]た・来[こ]なかった (kuru / konai / kita / konakatta)"
            ]
          ]
        },
        {
          heading: "3. Pola Kritis & Pembeda Utama Bab 11–25",
          headers: ["Pola & Bab", "Rumus", "Fungsi & Pembeda Utama", "Contoh & Romaji"],
          rows: [
            [
              "ほしい ／ ～たい (Bab 13)",
              "[Kata Benda] ＋ が ＋ ほしいです\n[Kata Kerja tanpa ます] ＋ たいです",
              "ほしい menyatakan ingin benda (partikel が). ～たい menyatakan ingin melakukan aksi (partikel を atau が; bentuk negatif ～たくないです).",
              "車[くるま]が ほしいです。 (Kuruma ga hoshii desu. = Saya ingin mobil.) · 日本[にほん]へ 行[い]きたいです。 (Nihon e ikitai desu. = Saya ingin pergi ke Jepang.)"
            ],
            [
              "～ても いい ／ ～ては いけない (Bab 15)",
              "[Kata Kerja bentuk て] ＋ も ＋ いいです\n[Kata Kerja bentuk て] ＋ は ＋ いけません",
              "～ても いいです = boleh atau meminta izin. ～ては いけません = dilarang atau tidak boleh dilakukan.",
              "写真[しゃしん]を 撮[と]っても いいですか。 (Shashin o totte mo ii desu ka. = Bolehkah saya memotret?) · ここで 吸[す]っては いけません。 (Koko de sutte wa ikemasen. = Dilarang merokok di sini.)"
            ],
            [
              "～なければ なりません ／ ～なくても いいです (Bab 17)",
              "[Kata Kerja bentuk ない buang い] ＋ ければ ＋ なりません\n[Kata Kerja bentuk ない buang い] ＋ くても ＋ いいです",
              "～なければ なりません = harus dilakukan. ～なくても いいです = tidak perlu dilakukan (jawaban negatif untuk pertanyaan keharusan).",
              "薬[くすり]を 飲[の]まなければ なりません。 (Kusuri o nomanakereba narimasen. = Harus minum obat.) · 明日[あした] 来[こ]なくても いいです。 (Ashita konakute mo ii desu. = Besok tidak perlu datang.)"
            ],
            [
              "あげます ／ もらいます ／ くれます (Bab 7 & 24)",
              "[Penerima] ＋ に ＋ あげます\n[Pemberi] ＋ に／から ＋ もらいます\n[Orang] ＋ は／が ＋ わたしに ＋ くれます",
              "あげます = memberi kepada orang lain. もらいます = menerima dari orang lain. くれます = orang lain memberi kepada saya atau keluarga saya (juga pada ～て くれます).",
              "友[とも]だちに 花[はな]を あげました。 (Tomodachi ni hana o agemashita. = Saya memberi bunga kepada teman.) · 母[はは]が わたしに セーターを くれました。 (Haha ga watashi ni seetaa o kuremashita. = Ibu memberi saya sweter.) · 佐藤[さとう]さんが 教[おし]えて くれました。 (Satou-san ga oshiete kuremashita. = Saudara Satou mengajari saya.)"
            ],
            [
              "辞書形[じしょけい] ／ た形[けい] ＋ とき (Bab 23)",
              "[Kata Kerja bentuk kamus] ＋ とき ＋ [Kalimat Utama]\n[Kata Kerja bentuk た] ＋ とき ＋ [Kalimat Utama]",
              "辞書形[じしょけい] ＋ とき = sebelum aksi selesai atau saat hendak melakukan. た形[けい] ＋ とき = sesudah aksi selesai atau setelah tiba.",
              "国[くに]へ 帰[かえ]る とき、お土産[みやげ]を 買[か]います。 (Kuni e kaeru toki, omiyage o kaimasu. = Saat hendak pulang ke negara asal, saya membeli oleh-oleh.) · 国[くに]へ 帰[かえ]った とき、写真[しゃしん]を 見[み]せます。 (Kuni e kaetta toki, shashin o misemasu. = Setelah pulang ke negara asal, saya memperlihatkan foto.)"
            ],
            [
              "～と ／ ～たら ／ ～ても (Bab 23 & 25)",
              "[Kata Kerja bentuk kamus / bentuk ない] ＋ と\n[Kata Kerja bentuk た] ＋ ら\n[Kata Kerja bentuk て] ＋ も",
              "～と = akibat pasti/alami/mesin/arah jalan (tanpa perintah atau ajakan). ～たら = pengandaian umum kalau/jika/setelah (bebas perintah/ajakan). ～ても = kontras walaupun/meskipun.",
              "右[みぎ]へ 曲[ま]がると、駅[えき]が あります。 (Migi e magaru to, eki ga arimasu. = Kalau belok kanan, ada stasiun.) · 雨[あめ]が 降[ふ]ったら、出[で]かけません。 (Ame ga futtara, dekakemasen. = Kalau hujan turun, saya tidak keluar.) · 高[たか]くても、買[か]います。 (Takakute mo, kaimasu. = Walaupun mahal, saya akan beli.)"
            ]
          ]
        }
      ]
    };
    document.getElementById("cheatModalBody").innerHTML = buildCheatSheetTablesHtml(masterCs);
    document.getElementById("cheatModal").hidden = false;
  }

  function closeCheatModal() {
    document.getElementById("cheatModal").hidden = true;
  }

  // ===== MODAL PROFIL, AUDIO JEPANG, MODE, & BACKUP JSON =====
  function openProfileModal(noticeMsg) {
    if (typeof noticeMsg === "string") state.profileFeedbackMsg = noticeMsg;
    else state.profileFeedbackMsg = "";
    state.confirmResetArmed = false;
    detectJaVoices();
    document.getElementById("profileModal").hidden = false;
    renderProfileModalBody();
  }

  function closeProfileModal() {
    document.getElementById("profileModal").hidden = true;
    state.confirmResetArmed = false;
  }

  function refreshActiveView() {
    updateTopProfileLabel();
    applyRomajiState();
    renderSidebar();
    if (state.view === "overview") renderOverview();
    else if (state.view === "chapter") renderChapterView();
    else if (state.view === "kana") renderKanaView();
    else if (state.view === "kotoba") renderKotobaView();
    else if (state.view === "references") renderReferencesView();
    else if (state.view === "final_exam") renderFinalExamView();
    else if (state.view === "fondasi") renderFondasiView();
    else if (state.view === "mensetsu") openReferences("mensetsu", "materi", { fromHistory: true });
    else if (state.view === "stats") renderStatsView();
    else if (state.view === "kaiwa_casual") renderKaiwaCasualView();
  }

  function renderProfileModalBody() {
    const body = document.getElementById("profileModalBody");
    const prof = activeProfile();
    ensureProfileKotoba(prof);
    const teman = isTemanMode();
    const masteredBab = ALL_CHAPTERS.filter((c) => isMastered(c.num)).length;
    const doneRef = REFERENCES.filter((r) => prof.refs[r.id] && prof.refs[r.id].bestPct >= 80).length;
    const kanaBest = prof.kana && prof.kana.all ? `${prof.kana.all.bestPct}%` : "0%";
    const finalBest = prof.finalExam ? `${prof.finalExam.bestPct}%` : "-";
    const wrongTotal = getTotalWrongCount();
    const allKotobaCount = getAllKotoba().length;
    const kotobaBabTuntas = ALL_CHAPTERS.filter((c) => prof.kotoba.chapterScores[c.num] && prof.kotoba.chapterScores[c.num].bestPct >= 80).length;
    const recallAchModal = getRecallAchSummary(prof);
    const allProfiles = Object.values(profileStore.profiles);

    const voiceNote = state.hasJaVoice === false
      ? "⚠️ Sistem perangkat ini belum melaporkan paket suara Jepang (`ja-JP`). Coba aktifkan Google Text-to-Speech Bahasa Jepang atau buka di Chrome Android / HP / Windows / macOS."
      : "✓ Web Speech API (`ja-JP`) siap dipakai langsung tanpa mengunduh audio eksternal.";

    body.innerHTML = `
      ${state.profileFeedbackMsg ? `<div class="cheatsheet-takeaway">${esc(state.profileFeedbackMsg)}</div>` : ""}

      <section class="profile-section">
        <h3>1. Ringkasan Skor Tersimpan (${esc(prof.name)})</h3>
        <div class="stat-mini-grid">
          <div class="stat-mini-box">
            <span class="stat-mini-val">${masteredBab}/25</span>
            <span class="stat-mini-lbl">Bab Tuntas (≥80%)</span>
          </div>
          <div class="stat-mini-box">
            <span class="stat-mini-val">${kotobaBabTuntas}/25 · ✍️ ${recallAchModal.babTuntasCount}/25</span>
            <span class="stat-mini-lbl">ABCD (${prof.kotoba.masteredIds.length}/${allKotobaCount}) · Isian 🏅 ${recallAchModal.unlockedCount}/${recallAchModal.totalAchievements}</span>
          </div>
          <div class="stat-mini-box">
            <span class="stat-mini-val">${esc(kanaBest)} · ${doneRef}/${REFERENCES.length}</span>
            <span class="stat-mini-lbl">Kana &amp; Ref Tuntas</span>
          </div>
          <div class="stat-mini-box">
            <span class="stat-mini-val">${esc(finalBest)}</span>
            <span class="stat-mini-lbl">Tes Akhir · ${wrongTotal} Salah</span>
          </div>
        </div>
        <p style="font-size: 12.5px; color: var(--color-ink-muted);">
          Saat web ini dibuka lewat Netlify/browser masing-masing, setiap HP atau laptop teman otomatis punya ruang <code>localStorage</code> sendiri — skor tidak akan saling tercampur!
        </p>
      </section>

      <section class="profile-section">
        <h3>2. Ubah Nama, Ganti, &amp; Tambah Profil Lokal</h3>
        <form class="profile-create-row" id="renameProfileForm" style="margin-bottom:10px;">
          <input type="text" class="profile-input" id="renameProfileInput" maxlength="30" value="${esc(prof.name)}" placeholder="Ubah nama profil aktif...">
          <button type="submit" class="btn-secondary">✏️ Ubah Nama</button>
        </form>
        <div class="profile-list">
          ${allProfiles.map((p) => {
            const isAct = p.id === prof.id;
            const babCnt = Object.keys(p.chapters || {}).length;
            return `
              <div class="profile-item ${isAct ? "is-active" : ""}">
                <div>
                  <strong>${esc(p.name)}</strong> ${isAct ? '<span class="zone-pill zone-green">Aktif</span>' : ""}
                  <div style="font-size: 12px; color: var(--color-ink-muted);">
                    ${isDiagnosticUnlocked() && p.userMode === "perbaikan" ? "Mode Diagnostik Pribadi · " : ""}${babCnt} bab tersimpan
                  </div>
                </div>
                <div style="display:flex; gap:6px;">
                  ${!isAct ? `<button type="button" class="pill-btn pill-btn-accent" data-switch-prof="${esc(p.id)}">Pakai Profil Ini</button>` : ""}
                  ${allProfiles.length > 1 && !isAct ? `<button type="button" class="pill-btn" data-del-prof="${esc(p.id)}">Hapus</button>` : ""}
                </div>
              </div>
            `;
          }).join("")}
        </div>
        <form class="profile-create-row" id="createProfileForm">
          <input type="text" class="profile-input" id="newProfileName" maxlength="30" placeholder="Nama teman / profil baru (mis. Budi)">
          <button type="submit" class="btn-primary">+ Buat Profil (0% Bersih)</button>
        </form>
      </section>

      <section class="profile-section">
        <h3>3. Pengaturan Audio Jepang (🔊), Suara Pria/Wanita, &amp; Romaji</h3>
        <div class="mode-switch-btns">
          <button type="button" class="pill-btn ${state.speechRate === 0.75 ? "pill-btn-accent" : ""}" data-rate="0.75">
            🐢 0.75× Lambat (Pemula)
          </button>
          <button type="button" class="pill-btn ${state.speechRate === 1.0 ? "pill-btn-accent" : ""}" data-rate="1.0">
            🐇 1.0× Normal Jepang
          </button>
          <button type="button" class="pill-btn ${state.voiceSwapGender ? "pill-btn-accent" : ""}" id="btnSwapVoiceGender">
            ${state.voiceSwapGender ? "⇄ Suara Ditukar (Aktif)" : "⇄ Tukar Suara Pria ↔ Wanita"}
          </button>
          <button type="button" class="btn-secondary" id="btnTestVoiceMale">
            👨🔊 Tes Pria #1
          </button>
          <button type="button" class="btn-secondary" id="btnTestVoiceMale2">
            👨🔊 Tes Pria #2
          </button>
          <button type="button" class="btn-secondary" id="btnTestVoiceFemale">
            👩🔊 Tes Wanita
          </button>
          <button type="button" class="pill-btn ${state.showRomaji ? "pill-btn-accent" : ""}" id="btnModalRomaji">
            Romaji: ${state.showRomaji ? "ON" : "OFF"}
          </button>
        </div>
        ${(() => {
          const jaVoices = getJapaneseVoiceList();
          const buildOpts = (curUri) => [
            `<option value=""${!curUri ? " selected" : ""}>Otomatis (3-Layer Router)</option>`,
            ...jaVoices.map((v) => {
              const key = voiceKeyOf(v);
              return `<option value="${esc(key)}"${curUri === key ? " selected" : ""}>${esc(v.name || key)}${v.lang ? ` (${esc(v.lang)})` : ""}</option>`;
            })
          ].join("");
          return `
            <div class="voice-select-grid">
              <label class="voice-select-field">
                <span>Pilih Suara Pria (Opsional)</span>
                <select class="voice-select" id="selVoiceMale">${buildOpts(state.voiceMaleURI)}</select>
              </label>
              <label class="voice-select-field">
                <span>Pilih Suara Wanita (Opsional)</span>
                <select class="voice-select" id="selVoiceFemale">${buildOpts(state.voiceFemaleURI)}</select>
              </label>
            </div>
          `;
        })()}
        <p style="font-size: 12.5px; color: var(--color-ink-muted); margin-top:8px;">${esc(voiceNote)}</p>
        <p style="font-size: 12px; color: var(--color-ink-subtle); margin-top:4px;">${esc(describeVoiceRouterStatus())}</p>
      </section>

      <section class="profile-section">
        <h3>4. ${isDiagnosticUnlocked() ? "Mode Belajar &amp; " : ""}Cadangan Data (.json)</h3>
        ${isDiagnosticUnlocked() ? `
          <div class="mode-switch-btns">
            <button type="button" class="pill-btn ${teman ? "pill-btn-accent" : ""}" data-set-mode="teman">
              🌱 Tampilan Normal (Bab 1–25)
            </button>
            <button type="button" class="pill-btn ${!teman ? "pill-btn-accent" : ""}" data-set-mode="perbaikan">
              🩺 Mode Diagnostik Pribadi
            </button>
          </div>
        ` : ""}
        <div class="mode-switch-btns">
          <button type="button" class="btn-secondary" id="btnExportJson">⬇️ Download Backup Skor (.json)</button>
          <button type="button" class="btn-secondary" id="btnImportJsonTrigger">⬆️ Import Backup Skor (.json)</button>
          <input type="file" id="importJsonInput" accept=".json,application/json" hidden>
          ${!state.confirmResetArmed
            ? `<button type="button" class="pill-btn chip-red" id="btnArmReset">🗑️ Reset Skor Profil Ini</button>`
            : `<button type="button" class="btn-primary" id="btnConfirmReset">⚠️ Klik Lagi: Konfirmasi Hapus Skor ${esc(prof.name)}</button>`
          }
        </div>
      </section>
    `;

    body.querySelectorAll("[data-switch-prof]").forEach((btn) => {
      btn.addEventListener("click", () => {
        profileStore.activeId = btn.dataset.switchProf;
        state.sortMode = isTemanMode() ? "book" : "priority";
        persistProfiles();
        persistPrefs();
        state.profileFeedbackMsg = `✓ Beralih ke profil "${activeProfile().name}".`;
        refreshActiveView();
        renderProfileModalBody();
      });
    });

    body.querySelectorAll("[data-del-prof]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.delProf;
        if (id !== profileStore.activeId && profileStore.profiles[id]) {
          const removedName = profileStore.profiles[id].name;
          delete profileStore.profiles[id];
          persistProfiles();
          state.profileFeedbackMsg = `Profil "${removedName}" dihapus.`;
          renderProfileModalBody();
        }
      });
    });

    const renameForm = document.getElementById("renameProfileForm");
    if (renameForm) {
      renameForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const input = document.getElementById("renameProfileInput");
        const nextName = (input && input.value ? input.value : "").trim();
        if (!nextName || nextName === activeProfile().name) return;
        activeProfile().name = nextName;
        persistProfiles();
        updateTopProfileLabel();
        state.profileFeedbackMsg = `✓ Nama profil diubah menjadi "${nextName}".`;
        refreshActiveView();
        renderProfileModalBody();
      });
    }

    document.getElementById("createProfileForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const input = document.getElementById("newProfileName");
      const name = (input.value || "").trim();
      if (!name) return;
      const newId = `p_${Date.now()}`;
      profileStore.profiles[newId] = createEmptyProfile(newId, name, "teman");
      profileStore.activeId = newId;
      state.sortMode = "book";
      persistProfiles();
      persistPrefs();
      state.profileFeedbackMsg = `✓ Profil baru "${name}" (0% bersih) dibuat & diaktifkan!`;
      refreshActiveView();
      renderProfileModalBody();
    });

    body.querySelectorAll("[data-rate]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.speechRate = Number(btn.dataset.rate) === 0.75 ? 0.75 : 1.0;
        persistPrefs();
        state.profileFeedbackMsg = `✓ Kecepatan audio disetel ke ${state.speechRate}×.`;
        refreshActiveView();
        renderProfileModalBody();
      });
    });

    const btnSwapGender = document.getElementById("btnSwapVoiceGender");
    if (btnSwapGender) {
      btnSwapGender.addEventListener("click", () => {
        state.voiceSwapGender = !state.voiceSwapGender;
        state.kaiwaLastError = "";
        persistPrefs();
        state.profileFeedbackMsg = state.voiceSwapGender
          ? "✓ Suara Pria ↔ Wanita ditukar."
          : "✓ Pengaturan tukar suara dikembalikan normal.";
        refreshActiveView();
        renderProfileModalBody();
      });
    }

    const selMale = document.getElementById("selVoiceMale");
    if (selMale) {
      selMale.addEventListener("change", () => {
        state.voiceMaleURI = selMale.value || "";
        state.kaiwaLastError = "";
        persistPrefs();
        state.profileFeedbackMsg = state.voiceMaleURI
          ? "✓ Suara Pria diatur secara manual."
          : "✓ Suara Pria dikembalikan ke Otomatis.";
        refreshActiveView();
        renderProfileModalBody();
      });
    }

    const selFemale = document.getElementById("selVoiceFemale");
    if (selFemale) {
      selFemale.addEventListener("change", () => {
        state.voiceFemaleURI = selFemale.value || "";
        state.kaiwaLastError = "";
        persistPrefs();
        state.profileFeedbackMsg = state.voiceFemaleURI
          ? "✓ Suara Wanita diatur secara manual."
          : "✓ Suara Wanita dikembalikan ke Otomatis.";
        refreshActiveView();
        renderProfileModalBody();
      });
    }

    const btnTestMale = document.getElementById("btnTestVoiceMale");
    if (btnTestMale) {
      btnTestMale.addEventListener("click", (e) => {
        speakJapanese("はじめまして。山田です。よろしく おねがいします。", e.currentTarget, { gender: "male", roleSlot: 0 });
      });
    }
    const btnTestMale2 = document.getElementById("btnTestVoiceMale2");
    if (btnTestMale2) {
      btnTestMale2.addEventListener("click", (e) => {
        speakJapanese("はじめまして。マイク・ミラーです。アメリカから 来ました。", e.currentTarget, { gender: "male", roleSlot: 1 });
      });
    }
    const btnTestFemale = document.getElementById("btnTestVoiceFemale");
    if (btnTestFemale) {
      btnTestFemale.addEventListener("click", (e) => {
        speakJapanese("おはよう ございます。佐藤 けい子です。どうぞ よろしく。", e.currentTarget, { gender: "female", roleSlot: 0 });
      });
    }

    document.getElementById("btnModalRomaji").addEventListener("click", () => {
      state.showRomaji = !state.showRomaji;
      applyRomajiState();
      persistPrefs();
      renderProfileModalBody();
    });

    body.querySelectorAll("[data-set-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeProfile().userMode = btn.dataset.setMode;
        state.sortMode = isTemanMode() ? "book" : "priority";
        persistProfiles();
        persistPrefs();
        state.profileFeedbackMsg = `✓ Mode tampilan diubah ke ${isTemanMode() ? "Mode Teman (Bersih)" : "Mode Diagnostik 47/100"}.`;
        refreshActiveView();
        renderProfileModalBody();
      });
    });

    document.getElementById("btnExportJson").addEventListener("click", () => {
      const payload = {
        app: "Minna no Nihongo I Studio",
        version: 3,
        exportedAt: new Date().toISOString(),
        profile: activeProfile(),
        prefs: {
          showRomaji: state.showRomaji,
          speechRate: state.speechRate,
          sortMode: state.sortMode,
          kotobaEmojiSize: state.kotobaEmojiSize,
          kotobaRomajiMode: state.kotobaRomajiMode,
          kotobaQuizCount: state.kotobaQuizCount,
          kotobaRecallCount: sanitizeKotobaRecallCount(state.kotobaRecallCount),
          kotobaPreferRare: Boolean(state.kotobaPreferRare),
          kotobaQuizEmojiOnId2Jp: Boolean(state.kotobaQuizEmojiOnId2Jp),
          kotobaBatchSize: state.kotobaBatchSize,
          kotobaBatchByScope: state.kotobaBatchByScope,
          kotobaAutoRequeue: state.kotobaAutoRequeue,
          kotobaAutoAudio: state.kotobaAutoAudio,
          voiceSwapGender: Boolean(state.voiceSwapGender),
          voiceMaleURI: state.voiceMaleURI || "",
          voiceFemaleURI: state.voiceFemaleURI || "",
          finalSetup: sanitizeFinalSetup(state.finalSetup)
        }
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `minna-progres-${activeProfile().name.toLowerCase().replace(/[^a-z0-9]+/g, "-") || "backup"}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      state.profileFeedbackMsg = "✓ File cadangan .json berhasil diunduh.";
      renderProfileModalBody();
    });

    const importInput = document.getElementById("importJsonInput");
    document.getElementById("btnImportJsonTrigger").addEventListener("click", () => importInput.click());
    importInput.addEventListener("change", () => {
      const file = importInput.files && importInput.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const data = JSON.parse(String(reader.result || "{}"));
          const clean = typeof validateAndSanitizeN5Import === "function"
            ? validateAndSanitizeN5Import(data)
            : null;
          if (!clean) {
            throw new Error("Format tidak valid");
          }
          const cur = activeProfile();
          cur.chapters = clean.chapters;
          cur.kana = clean.kana;
          cur.refs = clean.refs;
          cur.kotoba = clean.kotoba;
          ensureProfileKotoba(cur);
          cur.finalExam = clean.finalExam;
          cur.wrongBank = clean.wrongBank;
          cur.seenBankIds = clean.seenBankIds;
          cur.seenBankCounts = clean.seenBankCounts;
          ensureSeenBankCounts(cur);
          cur.history = clean.history;
          cur.kaiwa = clean.kaiwa;
          cur.choukai = clean.choukai;
          cur.dokkai = clean.dokkai;
          cur.jftHistory = clean.jftHistory;
          cur.jftSeenCounts = clean.jftSeenCounts;
          cur.finalSeenCounts = clean.finalSeenCounts;
          cur.mensetsu = clean.mensetsu;
          cur.kanaProgress = clean.kanaProgress;
          if (typeof ensureExtendedProfileFields === "function") ensureExtendedProfileFields(cur);
          if (clean.userMode === "perbaikan" || clean.userMode === "teman") {
            cur.userMode = clean.userMode;
          }
          if (data.prefs && typeof data.prefs === "object") {
            if (typeof data.prefs.showRomaji === "boolean") state.showRomaji = data.prefs.showRomaji;
            if (data.prefs.speechRate === 0.75 || data.prefs.speechRate === 1.0) state.speechRate = data.prefs.speechRate;
            if (["large", "normal", "off"].includes(data.prefs.kotobaEmojiSize)) state.kotobaEmojiSize = data.prefs.kotobaEmojiSize;
            if (["on", "back", "off"].includes(data.prefs.kotobaRomajiMode)) state.kotobaRomajiMode = data.prefs.kotobaRomajiMode;
            if (data.prefs.kotobaQuizCount) state.kotobaQuizCount = clampKotobaQuizCount(data.prefs.kotobaQuizCount);
            if (data.prefs.kotobaRecallCount !== undefined) state.kotobaRecallCount = sanitizeKotobaRecallCount(data.prefs.kotobaRecallCount);
            if (typeof data.prefs.kotobaPreferRare === "boolean") state.kotobaPreferRare = data.prefs.kotobaPreferRare;
            if (typeof data.prefs.kotobaQuizEmojiOnId2Jp === "boolean") state.kotobaQuizEmojiOnId2Jp = data.prefs.kotobaQuizEmojiOnId2Jp;
            if (data.prefs.kotobaBatchSize) state.kotobaBatchSize = sanitizeKotobaBatchSize(data.prefs.kotobaBatchSize);
            if (data.prefs.kotobaBatchByScope) state.kotobaBatchByScope = sanitizeKotobaBatchByScope(data.prefs.kotobaBatchByScope);
            if (typeof data.prefs.kotobaAutoRequeue === "boolean") state.kotobaAutoRequeue = data.prefs.kotobaAutoRequeue;
            if (typeof data.prefs.kotobaAutoAudio === "boolean") state.kotobaAutoAudio = data.prefs.kotobaAutoAudio;
            if (typeof data.prefs.voiceSwapGender === "boolean") state.voiceSwapGender = data.prefs.voiceSwapGender;
            if (typeof data.prefs.voiceMaleURI === "string") state.voiceMaleURI = data.prefs.voiceMaleURI;
            if (typeof data.prefs.voiceFemaleURI === "string") state.voiceFemaleURI = data.prefs.voiceFemaleURI;
            if (data.prefs.finalSetup) state.finalSetup = sanitizeFinalSetup(data.prefs.finalSetup);
            persistPrefs();
          }
          persistProfiles();
          state.profileFeedbackMsg = `✓ Progres berhasil di-import ke profil "${cur.name}"!`;
          refreshActiveView();
          renderProfileModalBody();
        } catch {
          state.profileFeedbackMsg = "✕ Gagal membaca file backup .json. Pastikan file berasal dari tombol Download Backup.";
          renderProfileModalBody();
        }
      };
      reader.readAsText(file);
    });

    const btnArm = document.getElementById("btnArmReset");
    if (btnArm) {
      btnArm.addEventListener("click", () => {
        state.confirmResetArmed = true;
        renderProfileModalBody();
      });
    }
    const btnConfirm = document.getElementById("btnConfirmReset");
    if (btnConfirm) {
      btnConfirm.addEventListener("click", () => {
        const cur = activeProfile();
        cur.chapters = {};
        cur.kana = {};
        cur.refs = {};
        cur.kotoba = {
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
        cur.finalExam = null;
        cur.wrongBank = {};
        cur.seenBankIds = {};
        cur.seenBankCounts = {};
        cur.history = [];
        cur.kaiwa = {};
        cur.choukai = {};
        cur.dokkai = {};
        cur.jftHistory = [];
        cur.jftSeenCounts = {};
        cur.finalSeenCounts = {};
        cur.mensetsu = { practicedIds: [], quizBest: null };
        cur.kanaProgress = { writtenKana: {}, writtenKanji: {}, kanjiRead: {}, townPos: {}, readingDone: {} };
        state.confirmResetArmed = false;
        persistProfiles();
        state.profileFeedbackMsg = `✓ Semua skor pada profil "${cur.name}" telah di-reset ke 0%.`;
        refreshActiveView();
        renderProfileModalBody();
      });
    }
  }

  // ===== KAIWA QUIZ (BUKU & KASUAL), KAIWA KASUAL, FONDASI, MENSETSU 33, & STATISTIK =====
  function startDesktopKaiwaQuiz(questions, label, scopeKey) {
    const arr = Array.isArray(questions) ? questions : [];
    state.kaiwaQuizDeck = arr.map((q) => shuffleQuestionOptions({ ...q, type: "mcq" }, 0));
    state.kaiwaQuizIdx = 0;
    state.kaiwaQuizPicked = null;
    state.kaiwaQuizCorrect = 0;
    state.kaiwaQuizLabel = label || "Kuis Kaiwa";
    state.kaiwaQuizScopeKey = scopeKey || "kaiwa";
    state.kaiwaQuizActive = true;
  }

  function renderDesktopKaiwaQuizHtml() {
    const deck = state.kaiwaQuizDeck || [];
    const total = deck.length;
    if (total === 0 || state.kaiwaQuizIdx >= total) {
      const pct = total > 0 ? Math.round((state.kaiwaQuizCorrect / total) * 100) : 0;
      return `
        <div class="result-card">
          <p class="eyebrow">HASIL · ${esc(state.kaiwaQuizLabel)}</p>
          <div class="result-score">${state.kaiwaQuizCorrect} / ${total} <span class="result-pct">(${pct}%)</span></div>
          <p class="result-msg">${pct >= 80 ? "Mantap! Pemahaman dialog Kaiwa ini sudah sangat kuat." : "Bagus! Ulangi audio dialog lalu coba kuisnya sekali lagi."}</p>
          <div class="result-actions">
            <button type="button" class="btn-primary" id="btnKwQuizRetry">🔁 Ulangi Kuis</button>
            <button type="button" class="btn-secondary" id="btnKwQuizClose">← Kembali ke Dialog</button>
          </div>
        </div>
      `;
    }
    const q = deck[state.kaiwaQuizIdx];
    const answered = state.kaiwaQuizPicked !== null;
    const isOk = answered && state.kaiwaQuizPicked === q.answer;
    const qaText = typeof getQuestionQuickAnswer === "function" ? getQuestionQuickAnswer(q) : "";
    const breakdownHtml = typeof renderOptionBreakdownHtml === "function"
      ? renderOptionBreakdownHtml(q, state.kaiwaQuizPicked, { clsPrefix: "opt-exp", showRomaji: state.showRomaji })
      : "";
    return `
      <div class="quiz-card">
        <div class="quiz-tag-row">
          <span class="quiz-type-badge">${esc(state.kaiwaQuizLabel)} · Soal ${state.kaiwaQuizIdx + 1}/${total}</span>
          <button type="button" class="link-btn" id="btnKwQuizClose">← Tutup Kuis</button>
        </div>
        <div class="quiz-prompt-row">
          <div class="quiz-prompt">${formatPromptHtml(q.prompt)}</div>
          ${q.speakText ? ttsBtnHtml(q.speakText) : ""}
        </div>
        ${q.promptRomaji ? `<span class="romaji quiz-prompt-romaji">${esc(q.promptRomaji)}</span>` : ""}
        <div class="options-grid">
          ${(q.options || []).map((opt, idx) => {
            let cls = "";
            if (answered) {
              if (idx === q.answer) cls = "is-correct";
              else if (idx === state.kaiwaQuizPicked) cls = "is-wrong";
            }
            return `
              <div class="option-row">
                <button type="button" class="option-btn ${cls}" data-kwqopt="${idx}" ${answered ? "disabled" : ""}>
                  <span class="option-key">${idx + 1}</span>
                  <div class="option-content">
                    <span class="option-jp">${formatJpHtml(opt.jp)}</span>
                    ${opt.romaji ? `<span class="romaji">${esc(opt.romaji)}</span>` : ""}
                  </div>
                </button>
              </div>
            `;
          }).join("")}
        </div>
        ${answered ? `
          <div class="feedback-box ${isOk ? "is-correct" : "is-wrong"}">
            <div class="feedback-title">${isOk ? "✓ Tepat!" : "✕ Belum tepat:"}</div>
            ${qaText ? `<div class="quick-answer-banner"><strong>⚡ Jawaban Cepat:</strong> ${formatJpHtml(qaText)}</div>` : ""}
            <p class="feedback-explain">${formatJpHtml(q.explain || "")}</p>
            ${breakdownHtml ? `<div class="opt-exp-heading">📖 Analisis Opsi A / B / C / D</div>${breakdownHtml}` : ""}
          </div>
          <div class="quiz-nav-row">
            <span></span>
            <button type="button" class="btn-primary" id="btnKwQuizNext">${state.kaiwaQuizIdx + 1 < total ? "Soal Berikutnya →" : "Lihat Hasil →"}</button>
          </div>
        ` : ""}
      </div>
    `;
  }

  function wireDesktopKaiwaQuiz(container, rerender) {
    const btnClose = container.querySelector("#btnKwQuizClose");
    if (btnClose) btnClose.addEventListener("click", () => { state.kaiwaQuizActive = false; rerender(); });
    const btnRetry = container.querySelector("#btnKwQuizRetry");
    if (btnRetry) btnRetry.addEventListener("click", () => {
      startDesktopKaiwaQuiz(state.kaiwaQuizDeck, state.kaiwaQuizLabel, state.kaiwaQuizScopeKey);
      rerender();
    });
    container.querySelectorAll("[data-kwqopt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (state.kaiwaQuizPicked !== null) return;
        const idx = Number(btn.dataset.kwqopt);
        const cur = state.kaiwaQuizDeck[state.kaiwaQuizIdx];
        state.kaiwaQuizPicked = idx;
        if (idx === cur.answer) state.kaiwaQuizCorrect += 1;
        if (state.kaiwaQuizIdx + 1 >= state.kaiwaQuizDeck.length) {
          const prof = activeProfile();
          ensureExtendedProfileFields(prof);
          const total = state.kaiwaQuizDeck.length;
          const pct = total > 0 ? Math.round((state.kaiwaQuizCorrect / total) * 100) : 0;
          const prev = prof.kaiwa[state.kaiwaQuizScopeKey];
          prof.kaiwa[state.kaiwaQuizScopeKey] = {
            correct: !prev || pct >= prev.bestPct ? state.kaiwaQuizCorrect : prev.correct,
            total,
            bestPct: prev ? Math.max(prev.bestPct, pct) : pct,
            attempts: (prev && prev.attempts ? prev.attempts : 0) + 1
          };
          recordProfileHistory(prof, {
            kind: "kaiwa",
            scope: state.kaiwaQuizScopeKey,
            label: state.kaiwaQuizLabel,
            correct: state.kaiwaQuizCorrect,
            total,
            pct
          });
          persistProfiles();
        }
        rerender();
      });
    });
    const btnNext = container.querySelector("#btnKwQuizNext");
    if (btnNext) btnNext.addEventListener("click", () => {
      state.kaiwaQuizIdx += 1;
      state.kaiwaQuizPicked = null;
      rerender();
    });
  }

  function openKaiwaCasual(id, opts) {
    stopKaiwaPlayback();
    state.view = "kaiwa_casual";
    state.selectedNum = null;
    if (id && KAIWA_CASUAL.some((k) => k.id === id)) state.kaiwaCasualId = id;
    else if (!KAIWA_CASUAL.some((k) => k.id === state.kaiwaCasualId) && KAIWA_CASUAL[0]) state.kaiwaCasualId = KAIWA_CASUAL[0].id;
    state.kaiwaQuizActive = false;
    updateCheatButtonLabel();
    renderSidebar();
    renderKaiwaCasualView();
    if (!(opts && opts.fromHistory)) window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderKaiwaCasualView() {
    syncRoute();
    const ws = document.getElementById("workspace");
    const sc = KAIWA_CASUAL.find((k) => k.id === state.kaiwaCasualId) || KAIWA_CASUAL[0];
    if (!sc) {
      ws.innerHTML = `<div class="result-card"><p>Data Kaiwa Kasual belum dimuat.</p></div>`;
      return;
    }
    const prof = activeProfile();
    ensureExtendedProfileFields(prof);
    const savedQuiz = prof.kaiwa[sc.id];
    const { routerSummary, rolesHtml, linesHtml, toolbarHtml } = buildKaiwaPanelParts(sc, { showPolite: true });

    ws.innerHTML = `
      <section class="chapter-header">
        <div class="chapter-header-top">
          <span class="zone-pill zone-green">💬 KAIWA KASUAL · LUAR BUKU MINNA NO NIHONGO</span>
          ${savedQuiz ? `<span class="zone-pill ${savedQuiz.bestPct >= 80 ? "zone-green" : "zone-amber"}">Skor Kuis: ${savedQuiz.bestPct}%</span>` : ""}
        </div>
        <h1 class="page-title">${formatJpHtml(sc.title)}</h1>
        <p class="page-lead">${esc(sc.scene)}</p>
        <div class="kaiwa-source-bar">
          <div class="kotoba-setting-pills">
            <button type="button" class="filter-chip" id="btnBackKaiwaBuku">📖 Kaiwa Buku (Bab 1–25)</button>
            <button type="button" class="filter-chip is-active">💬 Kaiwa Kasual (${KAIWA_CASUAL.length} Skenario)</button>
          </div>
          ${Array.isArray(sc.quiz) && sc.quiz.length > 0 && !state.kaiwaQuizActive
            ? `<button type="button" class="btn-primary" id="btnStartCasualQuiz">⚡ Kuis Skenario Ini (${sc.quiz.length} Soal)</button>`
            : ""}
        </div>
        <div class="kotoba-bab-strip">
          ${KAIWA_CASUAL.map((item) => `
            <button type="button" class="kotoba-bab-pill ${item.id === sc.id ? "is-active" : ""} ${prof.kaiwa[item.id] && prof.kaiwa[item.id].bestPct >= 80 ? "is-done" : ""}" data-kcas="${esc(item.id)}">
              ${item.no}. ${esc(item.category)}
            </button>
          `).join("")}
        </div>
      </section>

      <div id="kaiwaCasualBody">
        ${state.kaiwaQuizActive ? renderDesktopKaiwaQuizHtml() : `
          <div class="cheatsheet-takeaway" style="margin-bottom: 16px;">💡 ${formatJpHtml(sc.levelNote || "")}</div>
          <div class="kaiwa-card">
            <div class="kaiwa-roles-bar">${rolesHtml}</div>
            <div class="kaiwa-voice-status">${esc(routerSummary)}</div>
            <div class="kaiwa-error-banner" id="kaiwaErrorBanner"${state.kaiwaLastError ? "" : " hidden"}>${state.kaiwaLastError ? `⚠️ ${esc(state.kaiwaLastError)}` : ""}</div>
            ${toolbarHtml}
            <div class="kaiwa-stage">${linesHtml}</div>
            ${Array.isArray(sc.tips) && sc.tips.length > 0 ? `
              <div class="cheatsheet-takeaway" style="margin-top:16px;">
                <strong>Tips Kasual:</strong>
                <ul style="margin:6px 0 0 18px; padding:0;">${sc.tips.map((t) => `<li>${formatJpHtml(t)}</li>`).join("")}</ul>
              </div>
            ` : ""}
          </div>
        `}
      </div>
    `;

    ws.querySelectorAll("[data-kcas]").forEach((btn) => btn.addEventListener("click", () => openKaiwaCasual(btn.dataset.kcas)));
    const btnBuku = document.getElementById("btnBackKaiwaBuku");
    if (btnBuku) btnBuku.addEventListener("click", () => openChapter(20, "kaiwa"));
    const btnStartQ = document.getElementById("btnStartCasualQuiz");
    if (btnStartQ) btnStartQ.addEventListener("click", () => {
      stopKaiwaPlayback();
      startDesktopKaiwaQuiz(sc.quiz, `Kuis Kaiwa Kasual · ${sc.category}`, sc.id);
      renderKaiwaCasualView();
    });
    if (state.kaiwaQuizActive) {
      wireDesktopKaiwaQuiz(ws, renderKaiwaCasualView);
      return;
    }
    wireKaiwaPanelControls(ws, {
      rerender: renderKaiwaCasualView,
      onPlayAll: () => startKaiwaAutoPlay(sc, { isCasual: true, fromZero: true }),
      onPlayFromZero: () => startKaiwaAutoPlay(sc, { isCasual: true, fromZero: true })
    });
  }

  function openFondasi(opts) {
    stopKaiwaPlayback();
    state.view = "fondasi";
    state.selectedNum = null;
    updateCheatButtonLabel();
    renderSidebar();
    renderFondasiView();
    if (!(opts && opts.fromHistory)) window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderFondasiView() {
    syncRoute();
    const ws = document.getElementById("workspace");
    const fd = FONDASI_DATA;
    const cats = Array.isArray(fd.categories) && fd.categories.length > 0
      ? fd.categories
      : [{ id: "dasar", label: "🧱 Dasar", desc: "" }];
    const allSecs = Array.isArray(fd.sections) ? fd.sections : [];
    const tricks = Array.isArray(fd.tricks) ? fd.tricks : [];
    const validCatIds = new Set([...cats.map((c) => c.id), "all"]);
    const resolvedCat = validCatIds.has(state.fondasiCategory) ? state.fondasiCategory : cats[0].id;
    state.fondasiCategory = resolvedCat;
    const activeCatMeta = cats.find((c) => c.id === resolvedCat) || null;
    const visibleSecs = resolvedCat === "all"
      ? allSecs
      : resolvedCat === "trik"
      ? []
      : allSecs.filter((s) => s.category === resolvedCat);
    const showTricks = resolvedCat === "trik" || resolvedCat === "all";
    const countForCat = (cid) => cid === "trik" ? tricks.length : allSecs.filter((s) => s.category === cid).length;

    ws.innerHTML = `
      <section class="feature-hero">
        <div class="chapter-header-top">
          <span class="zone-pill zone-green">🧱 BAB 0 · PONDASI NOL BAHASA JEPANG</span>
          <span class="zone-pill zone-neutral">${allSecs.length} Pilar · ${tricks.length} Trik Jitu</span>
        </div>
        <h1 class="page-title">${formatJpHtml(fd.title || "Fondasi Dasar N5 & Trik Cepat")}</h1>
        <p class="page-lead">${formatJpHtml(fd.subtitle || "")}</p>
        <div class="mode-tabs" role="tablist" aria-label="Kategori fondasi N5" style="margin-top:12px; flex-wrap:wrap;">
          ${cats.map((c) => `
            <button type="button" class="mode-tab ${resolvedCat === c.id ? "is-active" : ""}" data-fdcat="${esc(c.id)}" role="tab">${esc(c.label)} (${countForCat(c.id)})</button>
          `).join("")}
          <button type="button" class="mode-tab ${resolvedCat === "all" ? "is-active" : ""}" data-fdcat="all" role="tab">📚 Semua (${allSecs.length})</button>
        </div>
        ${activeCatMeta && activeCatMeta.desc ? `<p style="margin:8px 0 0; font-size:13px; color:var(--color-ink-muted);">${esc(activeCatMeta.desc)}</p>` : ""}
        ${visibleSecs.length > 1 ? `
          <div style="display:flex; flex-wrap:wrap; gap:6px; margin-top:10px;">
            ${visibleSecs.map((sec) => `
              <button type="button" class="btn-secondary btn-sm" data-fdjump="fondasi-${esc(sec.id)}">${esc((sec.badge || sec.title).replace(/^Pilar\s+\d+\s*·\s*/i, ""))}</button>
            `).join("")}
          </div>
        ` : ""}
      </section>

      <div class="fondasi-grid">
        ${visibleSecs.map((sec) => `
          <article class="grammar-card" id="fondasi-${esc(sec.id)}">
            <span class="zone-pill zone-neutral">${esc(sec.badge || "")}</span>
            <h2 class="grammar-title" style="margin-top:8px;">${formatJpHtml(sec.title || "")}</h2>
            <p class="grammar-explain">${formatJpHtml(sec.summary || "")}</p>
            ${sec.why ? `
              <div class="human-step-box human-step-why">
                <div class="human-step-label">1 · Konteks &amp; Alasan</div>
                <p>${formatJpHtml(sec.why)}</p>
              </div>
            ` : ""}
            ${sec.analogy ? `
              <div class="human-step-box human-step-analogy">
                <div class="human-step-label">2 · Analogi &amp; Cara Bayangkan</div>
                <p>${formatJpHtml(sec.analogy)}</p>
              </div>
            ` : ""}
            ${sec.microChunk ? `
              <div class="human-step-label" style="margin-top: 10px;">3 · ${esc(sec.microChunk.label || "Rumus Inti")}</div>
              <div class="formula-box">
                <div class="formula-jp"><strong>${formatJpHtml(sec.microChunk.jp)}</strong></div>
                ${sec.microChunk.romaji ? `<div class="romaji formula-romaji">${esc(sec.microChunk.romaji)}</div>` : ""}
                ${sec.microChunk.id ? `<div class="formula-id">${esc(sec.microChunk.id)}</div>` : ""}
              </div>
            ` : ""}
            ${Array.isArray(sec.points) ? sec.points.map((pt) => `
              <div class="mensetsu-template-box">
                <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                  <strong>${esc(pt.label)}</strong>
                  ${ttsBtnHtml(pt.jp, "tts-btn-sm")}
                </div>
                <div class="example-jp fondasi-formula-jp" style="margin-top:6px;"><strong>${formatJpHtml(pt.jp)}</strong></div>
                <div class="romaji">${esc(pt.romaji)}</div>
                <div style="font-size:13px; color:var(--color-ink-muted); margin-top:4px;">${formatJpHtml(pt.id)}</div>
              </div>
            `).join("") : ""}
            ${Array.isArray(sec.scripts) ? `
              <div class="table-wrap" style="margin-top:12px;">
                <table class="vocab-table">
                  <thead><tr><th>Aksara</th><th>Fungsi Utama</th><th>Contoh &amp; Kalimat Nyata</th><th>Audio</th></tr></thead>
                  <tbody>${sec.scripts.map((s) => `
                    <tr>
                      <td><strong>${formatJpHtml(s.name)}</strong></td>
                      <td>${formatJpHtml(s.use)}</td>
                      <td>
                        <div class="jp"><strong>${formatJpHtml(s.example)}</strong></div>
                        ${s.exampleRomaji ? `<div class="romaji">${esc(s.exampleRomaji)}</div>` : ""}
                        ${s.sentenceJp ? `
                          <div style="margin-top:6px; padding-top:6px; border-top:1px dashed var(--color-border);">
                            <div class="jp">${formatJpHtml(s.sentenceJp)}</div>
                            ${s.sentenceRomaji ? `<div class="romaji">${esc(s.sentenceRomaji)}</div>` : ""}
                            ${s.sentenceId ? `<div style="font-size:12px; color:var(--color-ink-muted);">${esc(s.sentenceId)}</div>` : ""}
                          </div>
                        ` : ""}
                      </td>
                      <td>${ttsBtnHtml(s.sentenceJp || s.example, "tts-btn-sm")}</td>
                    </tr>
                  `).join("")}</tbody>
                </table>
              </div>
            ` : ""}
            ${Array.isArray(sec.particles) ? `
              <div class="table-wrap" style="margin-top:12px;">
                <table class="vocab-table">
                  <thead><tr><th>Partikel</th><th>Rumus &amp; Fungsi</th><th>Contoh Kalimat</th><th>Audio</th></tr></thead>
                  <tbody>
                    ${sec.particles.map((pt) => `
                      <tr>
                        <td class="jp" style="font-size:18px; font-weight:800;">${esc(pt.p)} <span class="romaji">(${esc(pt.romaji)})</span></td>
                        <td>
                          <strong>${esc(pt.role)}</strong>
                          ${pt.formula ? `
                            <div class="fondasi-inline-formula">
                              <strong>${formatJpHtml(pt.formula)}</strong>
                              ${pt.formulaRomaji ? `<div class="romaji">${esc(pt.formulaRomaji)}</div>` : ""}
                            </div>
                          ` : ""}
                          <div style="font-size:12.5px; color:var(--color-ink-muted); margin-top:4px;">${formatJpHtml(pt.rule)}</div>
                        </td>
                        <td><div class="jp">${formatJpHtml(pt.jp)}</div><div class="romaji">${esc(pt.exampleRomaji)}</div><div style="font-size:12.5px;">${esc(pt.id)}</div></td>
                        <td>${ttsBtnHtml(pt.jp, "tts-btn-sm")}</td>
                      </tr>
                    `).join("")}
                  </tbody>
                </table>
              </div>
            ` : ""}
            ${Array.isArray(sec.groups) ? sec.groups.map((grp) => `
              <h3 style="margin:14px 0 8px; font-size:15px;">${formatJpHtml(grp.label)}</h3>
              <div class="table-wrap">
                <table class="vocab-table">
                  <thead><tr><th>Bentuk</th><th>Rumus &amp; Makna</th><th>Contoh Lengkap</th><th>Audio</th></tr></thead>
                  <tbody>
                    ${grp.rows.map((r) => `
                      <tr>
                        <td class="jp"><strong>${formatJpHtml(r.form)}</strong> <span class="romaji">(${esc(r.romaji)})</span></td>
                        <td>
                          ${r.formula ? `
                            <div class="fondasi-inline-formula">
                              <strong>${formatJpHtml(r.formula)}</strong>
                              ${r.formulaRomaji ? `<div class="romaji">${esc(r.formulaRomaji)}</div>` : ""}
                            </div>
                          ` : ""}
                          <div style="margin-top:4px;">${formatJpHtml(r.meaning)}</div>
                        </td>
                        <td>
                          <div class="jp">${formatJpHtml(r.example)}</div>
                          ${r.exampleRomaji ? `<div class="romaji">${esc(r.exampleRomaji)}</div>` : ""}
                          ${r.exampleId ? `<div style="font-size:12px; color:var(--color-ink-muted);">${esc(r.exampleId)}</div>` : ""}
                        </td>
                        <td>${ttsBtnHtml(r.example, "tts-btn-sm")}</td>
                      </tr>
                    `).join("")}
                  </tbody>
                </table>
              </div>
            `).join("") : ""}
            ${renderNonExamplesHtml(sec.nonExamples)}
            ${renderMiniCheckHtml(sec.miniCheck, `fondasi_${sec.id}`)}
          </article>
        `).join("")}

        ${showTricks ? `
        <section class="study-section">
          <h2 class="study-section-title">⚡ ${tricks.length} Trik Jitu Mengerjakan Soal Pilihan Ganda N5</h2>
          <div class="fondasi-grid">
            ${tricks.map((tr) => `
              <article class="trick-card">
                <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                  <h3 style="margin:0; font-size:16px;">Trik #${tr.no}: ${formatJpHtml(tr.title)}</h3>
                  ${ttsBtnHtml(tr.exampleJp, "tts-btn-sm")}
                </div>
                ${tr.formula ? `
                  <div class="formula-box" style="margin-top:10px; margin-bottom:8px;">
                    <div class="formula-jp"><strong>${formatJpHtml(tr.formula)}</strong></div>
                    ${tr.formulaRomaji ? `<div class="romaji formula-romaji">${esc(tr.formulaRomaji)}</div>` : ""}
                  </div>
                ` : ""}
                <p style="margin:8px 0; font-size:13.5px; line-height:1.6;">${formatJpHtml(tr.rule)}</p>
                <div class="mensetsu-template-box">
                  <div class="example-jp">${formatJpHtml(tr.exampleJp)}</div>
                  <div class="romaji">${esc(tr.exampleRomaji)}</div>
                  <div style="font-size:13px; color:var(--color-ink-muted);">${esc(tr.exampleId)}</div>
                </div>
                <div class="cheatsheet-takeaway" style="margin-top:10px;">💡 ${formatJpHtml(tr.takeaway)}</div>
              </article>
            `).join("")}
          </div>
        </section>
        ` : ""}
      </div>
    `;
    ws.querySelectorAll("[data-fdcat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.fondasiCategory = btn.dataset.fdcat || cats[0].id;
        renderFondasiView();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });
    ws.querySelectorAll("[data-fdjump]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = document.getElementById(btn.dataset.fdjump);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
    bindMiniCheckHandlers(ws);
  }

  function openMensetsu(opts) {
    openReferences("mensetsu", opts && opts.tab ? opts.tab : "materi", opts);
  }

  function renderMensetsuBody(body) {
    if (!body) return;
    const prof = activeProfile();
    ensureExtendedProfileFields(prof);
    const practicedSet = new Set(prof.mensetsu.practicedIds);
    const msQuestions = Array.isArray(MENSETSU_DATA.questions) ? MENSETSU_DATA.questions : [];
    const qFilter = state.mensetsuSearch.trim().toLowerCase();

    const filtered = msQuestions.filter((q) => {
      if (state.mensetsuOnlyRed && !q.isCriticalRedFlag) return false;
      if (state.mensetsuCat !== "all" && q.category !== state.mensetsuCat) return false;
      if (qFilter) {
        const hay = `${q.no} ${q.jp} ${q.romaji} ${q.idText} ${q.tips} ${q.redFlag}`.toLowerCase();
        if (!hay.includes(qFilter)) return false;
      }
      return true;
    });

    let stageHtml = "";
    if (state.mensetsuMode === "quiz") {
      const deck = state.mensetsuQuizDeck || [];
      const total = deck.length;
      if (total === 0 || state.mensetsuQuizIdx >= total) {
        const pct = total > 0 ? Math.round((state.mensetsuQuizCorrect / total) * 100) : 0;
        stageHtml = `
          <div class="result-card">
            <p class="eyebrow">HASIL SIMULASI KUIS MENSETSU</p>
            <div class="result-score">${state.mensetsuQuizCorrect} / ${total} <span class="result-pct">(${pct}%)</span></div>
            <p class="result-msg">${pct >= 80 ? "Siap tempur! Respon wawancara sudah aman dari jebakan Red Flag." : "Tinjau ulang No. 18 (Min Bab 20) & No. 29 (HRD vs Manajer), lalu coba lagi!"}</p>
            <div class="result-actions">
              <button type="button" class="btn-primary" id="btnMsQuizRestart">🔁 Ulangi Kuis 10 Soal</button>
              <button type="button" class="btn-secondary" id="btnMsBackList">← Lihat 33 Pertanyaan</button>
            </div>
          </div>
        `;
      } else {
        const item = deck[state.mensetsuQuizIdx];
        const q = item.shuffledQuiz;
        const answered = state.mensetsuQuizPicked !== null;
        const isOk = answered && state.mensetsuQuizPicked === q.answer;
        const breakdownHtml = renderOptionBreakdownHtml(q, state.mensetsuQuizPicked, { clsPrefix: "opt-exp", showRomaji: state.showRomaji });
        stageHtml = `
          <div class="quiz-card">
            <div class="quiz-tag-row">
              <span class="quiz-type-badge">🎤 Simulasi #${item.no} · Soal ${state.mensetsuQuizIdx + 1}/${total}</span>
              ${item.isCriticalRedFlag ? `<span class="zone-pill zone-red">⚠️ RED FLAG WAJIB</span>` : ""}
            </div>
            <div class="quiz-prompt-row">
              <div class="quiz-prompt" style="font-size:18px;">${formatJpHtml(q.prompt)}</div>
              ${ttsBtnHtml(item.jp)}
            </div>
            <div class="options-grid">
              ${q.options.map((opt, idx) => `
                <div class="option-row">
                  <button type="button" class="option-btn ${answered ? (idx === q.answer ? "is-correct" : idx === state.mensetsuQuizPicked ? "is-wrong" : "") : ""}" data-msopt="${idx}" ${answered ? "disabled" : ""}>
                    <span class="option-key">${idx + 1}</span>
                    <div class="option-content">
                      <span class="option-jp">${formatJpHtml(opt.jp)}</span>
                      ${opt.romaji ? `<span class="romaji">${esc(opt.romaji)}</span>` : ""}
                    </div>
                  </button>
                </div>
              `).join("")}
            </div>
            ${answered ? `
              <div class="feedback-box ${isOk ? "is-correct" : "is-wrong"}">
                <div class="feedback-title">${isOk ? "✓ Respon Tepat!" : "✕ Hati-hati — jawaban ini berisiko gagal!"}</div>
                <div class="quick-answer-banner"><strong>⚡ Inti Kunci:</strong> ${formatJpHtml(q.quickAnswer || "")}</div>
                <p class="feedback-explain">${formatJpHtml(q.explain || "")}</p>
                ${breakdownHtml}
              </div>
              <div class="quiz-nav-row"><span></span><button type="button" class="btn-primary" id="btnMsQuizNext">${state.mensetsuQuizIdx + 1 < total ? "Lanjut →" : "Lihat Hasil →"}</button></div>
            ` : ""}
          </div>
        `;
      }
    } else {
      stageHtml = `
        <div class="mensetsu-list">
          ${filtered.map((q) => {
            const done = practicedSet.has(q.id);
            return `
              <article class="mensetsu-card ${q.isCriticalRedFlag ? "is-critical" : ""}">
                <div class="mensetsu-card-top">
                  <div style="display:flex; gap:6px; flex-wrap:wrap; align-items:center;">
                    <span class="zone-pill ${q.isCriticalRedFlag ? "zone-red" : "zone-neutral"}">No. ${q.no}${q.isBonus ? " (Wajib Pelengkap)" : ""}</span>
                    ${q.isCriticalRedFlag ? `<span class="zone-pill zone-red">🚨 RAWAN DISKUALIFIKASI</span>` : ""}
                    ${done ? `<span class="zone-pill zone-green">✓ Sudah Dilatih</span>` : ""}
                  </div>
                  <button type="button" class="filter-chip ${done ? "chip-green is-active" : ""}" data-mspractice="${esc(q.id)}">
                    ${done ? "✓ Terlatih" : "Tandai Latihan"}
                  </button>
                </div>
                <div class="mensetsu-q-row">
                  <div>
                    <div class="example-jp" style="font-size:17px; font-weight:700;">${formatJpHtml(q.jp)}</div>
                    <div class="romaji">${esc(q.romaji)}</div>
                    <div style="font-weight:700; margin-top:4px;">${esc(q.idText)}</div>
                  </div>
                  ${ttsBtnHtml(q.jp)}
                </div>
                <div class="mensetsu-template-box">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:4px;">
                    <strong style="font-size:12.5px; color:var(--color-accent);">💬 Template Jawaban Siap Baca:</strong>
                    ${ttsBtnHtml(q.templateJp, "tts-btn-sm")}
                  </div>
                  <div class="jp">${formatJpHtml(q.templateJp)}</div>
                  <div class="romaji">${esc(q.templateRomaji)}</div>
                  <div style="font-size:13px; color:var(--color-ink-muted); margin-top:4px;">${esc(q.templateId)}</div>
                </div>
                <div class="cheatsheet-takeaway" style="margin-top:10px; white-space:pre-line;">
                  <strong>Cara Menjawab &amp; Saran:</strong> ${formatJpHtml(q.tips)}
                </div>
                <div class="mensetsu-redflag-box">${formatJpHtml(q.redFlag)}</div>
              </article>
            `;
          }).join("")}
        </div>
      `;
    }

    body.innerHTML = `
      ${state.mensetsuMode === "list" ? `
        <div class="kotoba-filter-row" style="margin-top:16px;">
          <div class="kotoba-setting-pills">
            ${(MENSETSU_DATA.categories || []).map((c) => `
              <button type="button" class="filter-chip ${state.mensetsuCat === c.id && !state.mensetsuOnlyRed ? "is-active" : ""}" data-mscat="${esc(c.id)}">${esc(c.label)}</button>
            `).join("")}
            <button type="button" class="filter-chip chip-red ${state.mensetsuOnlyRed ? "is-active" : ""}" id="btnMsOnlyRed">🚨 Red Flag Wajib (5)</button>
          </div>
          <input type="search" class="kotoba-search-input" id="inpMsSearch" value="${esc(state.mensetsuSearch)}" placeholder="🔍 Cari pertanyaan / kata kunci...">
        </div>
      ` : ""}

      <div class="mensetsu-warning-grid" style="margin-top:14px;">
        ${((MENSETSU_DATA.meta && MENSETSU_DATA.meta.criticalWarnings) || []).map((w) => `
          <div class="mensetsu-alert-card">
            <h3>${esc(w.title)}</h3>
            <p>${formatJpHtml(w.detail)}</p>
          </div>
        `).join("")}
      </div>

      ${stageHtml}
    `;

    body.querySelectorAll("[data-mscat]").forEach((btn) => {
      btn.addEventListener("click", () => { state.mensetsuCat = btn.dataset.mscat; state.mensetsuOnlyRed = false; renderReferencesView(); });
    });
    const btnRed = document.getElementById("btnMsOnlyRed");
    if (btnRed) btnRed.addEventListener("click", () => { state.mensetsuOnlyRed = !state.mensetsuOnlyRed; renderReferencesView(); });
    const inpSearch = document.getElementById("inpMsSearch");
    if (inpSearch) inpSearch.addEventListener("input", () => { state.mensetsuSearch = inpSearch.value; renderMensetsuBody(body); });
    body.querySelectorAll("[data-mspractice]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.mspractice;
        const p = activeProfile();
        ensureExtendedProfileFields(p);
        const set = new Set(p.mensetsu.practicedIds);
        if (set.has(id)) set.delete(id);
        else set.add(id);
        p.mensetsu.practicedIds = [...set];
        persistProfiles();
        renderReferencesView();
      });
    });
    body.querySelectorAll("[data-msopt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (state.mensetsuQuizPicked !== null) return;
        const idx = Number(btn.dataset.msopt);
        const cur = state.mensetsuQuizDeck[state.mensetsuQuizIdx];
        state.mensetsuQuizPicked = idx;
        if (idx === cur.shuffledQuiz.answer) state.mensetsuQuizCorrect += 1;
        if (state.mensetsuQuizIdx + 1 >= state.mensetsuQuizDeck.length) {
          const p = activeProfile();
          ensureExtendedProfileFields(p);
          const total = state.mensetsuQuizDeck.length;
          const pct = Math.round((state.mensetsuQuizCorrect / total) * 100);
          const prev = p.mensetsu.quizBest;
          p.mensetsu.quizBest = {
            correct: !prev || pct >= prev.bestPct ? state.mensetsuQuizCorrect : prev.correct,
            total,
            bestPct: prev ? Math.max(prev.bestPct, pct) : pct,
            attempts: (prev && prev.attempts ? prev.attempts : 0) + 1
          };
          recordProfileHistory(p, { kind: "mensetsu", scope: "simulasi", label: "Simulasi Mensetsu 33", correct: state.mensetsuQuizCorrect, total, pct });
          persistProfiles();
        }
        renderMensetsuBody(body);
      });
    });
    const btnMsNext = document.getElementById("btnMsQuizNext");
    if (btnMsNext) btnMsNext.addEventListener("click", () => { state.mensetsuQuizIdx += 1; state.mensetsuQuizPicked = null; renderMensetsuBody(body); });
    const btnMsRestart = document.getElementById("btnMsQuizRestart");
    if (btnMsRestart) btnMsRestart.addEventListener("click", () => {
      openReferences("mensetsu", "kuis");
    });
    const btnMsBack = document.getElementById("btnMsBackList");
    if (btnMsBack) btnMsBack.addEventListener("click", () => { openReferences("mensetsu", "materi"); });
  }

  function openStats(opts) {
    stopKaiwaPlayback();
    state.view = "stats";
    state.selectedNum = null;
    updateCheatButtonLabel();
    renderSidebar();
    renderStatsView();
    if (!(opts && opts.fromHistory)) window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderStatsView() {
    syncRoute();
    const ws = document.getElementById("workspace");
    const prof = activeProfile();
    ensureProfileKotoba(prof);
    ensureExtendedProfileFields(prof);

    const history = Array.isArray(prof.history) ? prof.history : [];
    const totalSessions = history.length;
    const avgPct = totalSessions > 0 ? Math.round(history.reduce((s, h) => s + (Number(h.pct) || 0), 0) / totalSessions) : 0;
    const totalItemsDone = history.reduce((s, h) => s + (Number(h.total) || 0), 0);
    const babTuntas = ALL_CHAPTERS.filter((c) => isMastered(c.num)).length;
    const allEd2 = getAllKotoba().filter(isKotobaEd2);
    const masteredSet = new Set(prof.kotoba.masteredIds);
    const kotobaHafal = allEd2.filter((w) => masteredSet.has(w.id)).length;
    const recallAchStats = summarizeKotobaRecallAchievements(prof.kotoba, allEd2, getAllEd2KotobaByBab());
    const kanaSum = typeof summarizeKanaProgress === "function"
      ? summarizeKanaProgress(prof)
      : { hiraMastered: 0, kataMastered: 0, kanaMasteredTotal: 0, kanjiMastered: 0, townDone: 0, readingDone: 0 };
    let dokkaiDone = 0;
    let dokkaiSessionsDone = 0;
    let dokkaiSessionsTotal = 0;
    let choukaiDone = 0;
    let choukaiSessionsDone = 0;
    let choukaiSessionsTotal = 0;
    for (let b = 1; b <= 25; b += 1) {
      const dEntry = DOKKAI_BY_BAB[String(b)] || DOKKAI_BY_BAB[b];
      const dSes = dEntry ? getSkillSessions(dEntry) : [];
      const dSum = summarizeSkillBabProgress(prof.dokkai && (prof.dokkai[b] || prof.dokkai[String(b)]), dSes);
      if (dSum.isTuntas && dSum.totalQuestions > 0) dokkaiDone += 1;
      dokkaiSessionsDone += dSum.doneSessions;
      dokkaiSessionsTotal += dSum.sessionCount;

      const cEntry = CHOUKAI_BY_BAB[String(b)] || CHOUKAI_BY_BAB[b];
      const cSes = cEntry ? getSkillSessions(cEntry) : [];
      const cSum = summarizeSkillBabProgress(prof.choukai && (prof.choukai[b] || prof.choukai[String(b)]), cSes);
      if (cSum.isTuntas && cSum.totalQuestions > 0) choukaiDone += 1;
      choukaiSessionsDone += cSum.doneSessions;
      choukaiSessionsTotal += cSum.sessionCount;
    }
    const kanjiReadMastered = Object.values((prof.kanaProgress && prof.kanaProgress.kanjiRead) || {}).filter((x) => x && x.mastered).length;
    const filteredHistory = state.statsFilterKind === "all"
      ? history
      : history.filter((h) => h.kind === state.statsFilterKind);

    ws.innerHTML = `
      <section class="feature-hero">
        <div class="chapter-header-top">
          <span class="zone-pill zone-green">📊 STATISTIK USER · PROFIL ${esc(prof.name)}</span>
        </div>
        <h1 class="page-title">Statistik Progres Per-Bab &amp; Riwayat Belajar Lengkap</h1>
        <p class="page-lead">Rekap akurasi keseluruhan, penguasaan Modul &amp; Kotoba per Bab (1–25), jumlah soal salah tersimpan, serta kronologi riwayat latihan.</p>
      </section>

      <div class="stats-kpi-grid">
        <div class="stats-kpi-card"><div class="stats-kpi-val">${totalSessions}</div><div class="stats-kpi-lbl">Total Sesi Tersimpan</div></div>
        <div class="stats-kpi-card"><div class="stats-kpi-val">${avgPct}%</div><div class="stats-kpi-lbl">Rata-Rata Akurasi</div></div>
        <div class="stats-kpi-card"><div class="stats-kpi-val">${totalItemsDone}</div><div class="stats-kpi-lbl">Total Soal/Kata Dikerjakan</div></div>
        <div class="stats-kpi-card"><div class="stats-kpi-val">${babTuntas}/25</div><div class="stats-kpi-lbl">Modul Tuntas (≥80%)</div></div>
        <div class="stats-kpi-card"><div class="stats-kpi-val">${kotobaHafal}/${allEd2.length}</div><div class="stats-kpi-lbl">Kotoba ABCD Hafal</div></div>
        <div class="stats-kpi-card"><div class="stats-kpi-val">${recallAchStats.masteredCount}/${allEd2.length}</div><div class="stats-kpi-lbl">Kotoba Isian Hafal (Ketik)</div></div>
        <div class="stats-kpi-card"><div class="stats-kpi-val">🏅 ${recallAchStats.unlockedCount}/${recallAchStats.totalAchievements}</div><div class="stats-kpi-lbl">Achievement Isian (${recallAchStats.babTuntasCount}/25 Bab)</div></div>
        <div class="stats-kpi-card"><div class="stats-kpi-val">${(prof.mensetsu.practicedIds || []).length}/33</div><div class="stats-kpi-lbl">Mensetsu Dilatih</div></div>
        <div class="stats-kpi-card"><div class="stats-kpi-val">${kanaSum.hiraMastered}/46 · ${kanaSum.kataMastered}/46</div><div class="stats-kpi-lbl">Tulis Hira · Kata Hafal</div></div>
        <div class="stats-kpi-card"><div class="stats-kpi-val">${kanaSum.townDone}/16 · Baca ${kanaSum.readingDone}/5</div><div class="stats-kpi-lbl">Kana Town · Baca 10</div></div>
        <div class="stats-kpi-card"><div class="stats-kpi-val">${kanaSum.kanjiMastered} · Baca ${kanjiReadMastered}</div><div class="stats-kpi-lbl">Kanji Kotoba Dikuasai</div></div>
        <div class="stats-kpi-card"><div class="stats-kpi-val">${dokkaiDone}/25</div><div class="stats-kpi-lbl">Dokkai Tuntas ≥75% (${dokkaiSessionsDone}/${dokkaiSessionsTotal || 25} sesi)</div></div>
        <div class="stats-kpi-card"><div class="stats-kpi-val">${choukaiDone}/25</div><div class="stats-kpi-lbl">Choukai Tuntas ≥75% (${choukaiSessionsDone}/${choukaiSessionsTotal || 25} sesi)</div></div>
      </div>

      <article class="grammar-card" style="margin-bottom:18px;">
        <h2 class="grammar-title">🏅 Achievement Khusus Kotoba Isian (Terpisah dari ABCD) · ${recallAchStats.unlockedCount}/${recallAchStats.totalAchievements}</h2>
        <p class="grammar-explain" style="margin-bottom:12px;">
          Hafal pilihan ganda ABCD belum tentu hafal ketik murni. Pencapaian ini hanya dihitung dari mode <strong>✍️ Tes Hafalan Ketik (Isian)</strong> tanpa petunjuk/bantuan · Rekor Streak Isian: <strong>🔥 ${recallAchStats.bestStreak}</strong> · Total Lulus Ketik Bersih: <strong>${recallAchStats.totalClean}×</strong>.
        </p>
        <div class="stats-kpi-grid">
          ${recallAchStats.achievements.map((a) => `
            <div class="stats-kpi-card" style="text-align:left; border-left:4px solid ${a.unlocked ? "#16a34a" : "var(--color-border)"};">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
                <strong style="font-size:14px;">${a.icon} ${esc(a.title)}</strong>
                <span class="zone-pill ${a.unlocked ? "zone-green" : "zone-neutral"}">${a.unlocked ? "✓ Terbuka" : esc(a.progressText)}</span>
              </div>
              <div class="stats-kpi-lbl" style="margin-top:6px;">${esc(a.desc)}</div>
            </div>
          `).join("")}
        </div>
      </article>

      <article class="grammar-card" style="margin-bottom:18px;">
        <h2 class="grammar-title">📘 Statistik Per-Bab (Bab 1–25)</h2>
        <div class="table-wrap">
          <table class="vocab-table">
            <thead>
              <tr><th>Bab</th><th>Skor Modul</th><th>Kotoba ABCD</th><th>Skor ABCD</th><th>Isian (Ketik)</th><th>Salah Bank</th><th>Percobaan</th><th>Aksi</th></tr>
            </thead>
            <tbody>
              ${ALL_CHAPTERS.map((ch) => {
                const mod = prof.chapters[ch.num];
                const kList = (KOTOBA_BY_BAB[ch.num] || []).filter(isKotobaEd2);
                const kDone = kList.filter((w) => masteredSet.has(w.id)).length;
                const kPct = kList.length > 0 ? Math.round((kDone / kList.length) * 100) : 0;
                const kQuiz = prof.kotoba.chapterScores[ch.num];
                const recSt = getKotobaRecallBabStatus(ch.num, prof.kotoba, kList);
                const wrongCnt = Array.isArray(prof.wrongBank[`bab-${ch.num}`]) ? prof.wrongBank[`bab-${ch.num}`].length : 0;
                const attempts = (mod && mod.attempts ? mod.attempts : 0) + (kQuiz && kQuiz.attempts ? kQuiz.attempts : 0) + (recSt.score && recSt.score.attempts ? recSt.score.attempts : 0);
                return `
                  <tr>
                    <td><strong>Bab ${ch.num}</strong><div style="font-size:11.5px; color:var(--color-ink-muted);">${esc(ch.title)}</div></td>
                    <td>${mod ? `<span class="zone-pill ${(Number(mod.bestPct) || 0) >= 80 ? "zone-green" : "zone-amber"}">${Number(mod.bestPct) || 0}%</span>` : "-"}</td>
                    <td>${kDone}/${kList.length} (${kPct}%)</td>
                    <td>${kQuiz ? `${Number(kQuiz.bestPct) || 0}%` : "-"}</td>
                    <td>${recSt.score ? `<span class="zone-pill ${recSt.isTuntas ? "zone-green" : "zone-amber"}">${Number(recSt.score.bestPct) || 0}%</span>` : "-"} <small>(${recSt.masteredInBab}/${recSt.totalInBab})</small></td>
                    <td>${wrongCnt > 0 ? `<span class="zone-pill zone-red">${wrongCnt}</span>` : "0"}</td>
                    <td>${Number(attempts) || 0}×</td>
                    <td><button type="button" class="pill-btn" data-statbab="${ch.num}">Buka Bab</button></td>
                  </tr>
                `;
              }).join("")}
            </tbody>
          </table>
        </div>
      </article>

      <article class="grammar-card">
        <div class="kotoba-filter-row" style="margin-bottom:12px;">
          <h2 class="grammar-title" style="margin:0;">🕒 Riwayat History Terbaru (${filteredHistory.length})</h2>
          <div class="kotoba-setting-pills">
            ${[["all","Semua"],["modul","Modul"],["kotoba","Kotoba"],["kaiwa","Kaiwa"],["mensetsu","Mensetsu"],["refs","Referensi"],["kana","Kana"]].map(([k, lbl]) => `
              <button type="button" class="filter-chip ${state.statsFilterKind === k ? "is-active" : ""}" data-stkind="${k}">${lbl}</button>
            `).join("")}
          </div>
        </div>
        ${filteredHistory.length === 0 ? `<p class="grammar-explain">Belum ada riwayat latihan pada filter ini. Selesaikan satu kuis untuk mencatat log otomatis!</p>` : `
          <div class="history-timeline">
            ${filteredHistory.slice(0, 60).map((h) => {
              const hKind = String(h && h.kind ? h.kind : "sesi").toUpperCase();
              const hCorrect = Number(h && h.correct) || 0;
              const hTotal = Number(h && h.total) || 0;
              const hPct = Number(h && h.pct) || 0;
              return `
              <div class="history-row">
                <div>
                  <span class="zone-pill zone-neutral">${esc(hKind)}</span>
                  <strong style="margin-left:6px;">${esc(h && h.label ? h.label : "")}</strong>
                </div>
                <div style="display:flex; gap:10px; align-items:center;">
                  <span>${hCorrect}/${hTotal}</span>
                  <span class="zone-pill ${hPct >= 80 ? "zone-green" : hPct >= 60 ? "zone-amber" : "zone-red"}">${hPct}%</span>
                  <span style="font-size:11.5px; color:var(--color-ink-muted);">${esc(String((h && h.ts) || "").slice(0, 16).replace("T", " "))}</span>
                </div>
              </div>
              `;
            }).join("")}
          </div>
        `}
      </article>
    `;

    ws.querySelectorAll("[data-statbab]").forEach((btn) => btn.addEventListener("click", () => openChapter(Number(btn.dataset.statbab), "materi")));
    ws.querySelectorAll("[data-stkind]").forEach((btn) => btn.addEventListener("click", () => { state.statsFilterKind = btn.dataset.stkind; renderStatsView(); }));
  }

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
    if (btnConfirmExit) {
      btnConfirmExit.addEventListener("click", () => {
        const nextAction = pendingExitAction;
        clearFinalTimer();
        state.finalPhase = "setup";
        state.finalSession = null;
        closeExitExamModal();
        if (typeof nextAction === "function") nextAction();
      });
    }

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
        navigator.serviceWorker.register(`./sw.js?v=${ASSET_VERSION || "20261227-v75"}`).catch(() => {});
      });
    }
  }

  document.addEventListener("DOMContentLoaded", init);
})();
