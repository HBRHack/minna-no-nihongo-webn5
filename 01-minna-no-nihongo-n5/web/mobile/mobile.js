/* Dedicated Mobile App — Minna no Nihongo I (Bab 1–25)
 * 6 Tab Fokus Mobile (tanpa Modul Pembahasan Tata Bahasa & tanpa Tes Akhir Gabungan 1–25):
 * 1. Kotoba: Swipe Tinder, Tabel Buku, & Flip Kartu Multi-Grid (hafalan)
 * 2. Kuis Kotoba: Kuis Kotoba (1–50), Tes Hafalan Ketik, & Tes Akhir Kotoba (Edisi 2)
 * 3. Kuis Modul: Kuis soal bank Bab 1–25 (on-demand JSON) + pintasan Materi Pembahasan di Versi PC
 * 4. Kaiwa: Kontrol lengkap PC (Putar Dialog, Intro CD, Mode Tirukan, Sembunyikan Arti, Tukar/Atur/Bisukan Suara)
 * 5. Referensi (11 Kategori): Materi + Lab Angka/Kalender + Mode Flashcard + Kuis 10 Soal & Acak 20 Soal
 * 6. Kana Dasar: Swipe, Tebak Huruf Pintar, & Papan 5 Kolom
 */
(function () {
  "use strict";

  const {
    ASSET_VERSION,
    N5_AUDIO_STARTUP_WATCHDOG_MS,
    filterJapaneseVoices,
    assessN5AudioSupport,
    calcN5SpeechSafetyTimeoutMs,
    detectDeviceProfile,
    esc,
    norm,
    hasJapaneseText,
    cleanJpSpeech,
    extractSpeakablePrompt,
    formatJpHtml,
    formatPromptHtml,
    stripFuriganaMarkup,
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
    isKanaTownRomajiMatch,
    isKanaTownInputMatch,
    evaluateMasteryRetry,
    isN5KanjiQuizInputCorrect,
    loadVendorScriptOnce,
    createStrokeWriterSession,
    recordKanaWriteProgress,
    summarizeKanaProgress,
    getKanaWriterItems,
    buildKanaTownQuestion,
    buildMensetsuQuizDeck,
    sanitizeLoopTarget,
    buildCustomTownPool,
    buildLoopedDeck,
    queueRequeueItem,
    getKanaRowGroups,
    buildCombinedN5KanjiCatalog,
    recordKanjiReadProgress,
    buildN5KanjiQuizDeck,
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
  const STORAGE_THEME = "mnn_theme_mode_v1";
  const STORAGE_UI_MODE = "mnn_ui_mode";
  const BANK_VERSION = ASSET_VERSION || "20261228-v77";

  const KOTOBA_DATA = window.MNN_KOTOBA || {};
  const KAIWA_DATA = window.MNN_KAIWA || {};
  const KAIWA_CASUAL = Array.isArray(window.MNN_KAIWA_CASUAL) ? window.MNN_KAIWA_CASUAL : [];
  const KAIWA_BOOK_QUIZ = window.MNN_KAIWA_BOOK_QUIZ || {};
  const CHOUKAI_DATA = window.MNN_CHOUKAI || {};
  const DOKKAI_DATA = window.MNN_DOKKAI || {};
  const KANJI_CORE_DECK = Array.isArray(window.MNN_N5_KANJI_DECK) ? window.MNN_N5_KANJI_DECK : [];
  const MENSETSU_DATA = window.MNN_MENSETSU || { meta: {}, categories: [], questions: [] };
  const FONDASI_DATA = window.MNN_FONDASI || { sections: [], tricks: [] };
  const KANA_DATA = window.MNN_KANA_DATA || { hiraganaRows: [], katakanaRows: [] };
  const REFERENCES = Array.isArray(window.MNN_REFERENCES) ? window.MNN_REFERENCES : [];

  const CHAPTER_TITLES = {
    1: "Perkenalan Diri & Kalimat Nominal (は・です・も・の)",
    2: "Kata Tunjuk Benda (これ・この), Kepemilikan の, & Pilihan ～か、～か",
    3: "Kata Tunjuk Tempat (ここ・こちら), Asal Produk, & Angka Harga",
    4: "Jam, Hari, 4 Bentuk Kata Kerja ます, & Partikel に / から～まで",
    5: "Perpindahan (へ・で・と), Waktu せん/こん/らい, & Tanggal Khusus",
    6: "Objek (を), Tempat Aksi (で), Bertemu (に), & Ajakan (～ませんか・～ましょう)",
    7: "Alat & Bahasa (で), Memberi-Menerima Dasar (あげます・もらいます), & もう／まだ",
    8: "Kata Sifat-い & Kata Sifat-な, とても／あまり, どう／どんな, & が (Tetapi)",
    9: "Partikel が (Suka, Pandai, Mengerti), Adverbia Tingkat, & Alasan から",
    10: "Keberadaan (あります・います), 11 Kata Posisi, & や～など",
    11: "Kata Bantu Bilangan (～つ・～にん・～まい・～だい), Durasi, & だけ",
    12: "Kala Lampau Kata Sifat/Benda & Perbandingan (より・どちら・いちばん)",
    13: "Keinginan Benda (がほしい), Keinginan Aksi (V-たい), & Tujuan Pergi",
    14: "3 Kelompok Kata Kerja, Bentuk-て, ～てください, ～ています, & ～ましょうか",
    15: "Izin (～てもいいですか), Larangan (～てはいけません), & Status Keadaan (～ています)",
    16: "Urutan Aksi (V1-て、V2 / てから), Gabung Kata Sifat (～くて・～で), & Ciri (N1はN2が)",
    17: "Bentuk -Nai (ない形), Larangan, Keharusan, & Tidak Perlu",
    18: "Bentuk Kamus (辞書形), ことができます, しゅみは～ことです, & まえに",
    19: "Bentuk -Ta (た形), Pengalaman (～たことがあります), ～たり～たり, & なります",
    20: "Bentuk Biasa / Kasual (普通形 / Plain Form) & Percakapan Akrab",
    21: "Pendapat (と思います), Kutipan (と言いました), でしょう？, & Acara (で…があります)",
    22: "Anak Kalimat Penjelas Kata Benda (名詞修飾) & Kata Kerja Memakai Pakaian",
    23: "Klausa Waktu (～とき), Kondisi Pasti (～と), & Partikel Gerak を",
    24: "くれます & Memberi-Menerima Jasa (～てあげます・～てもらいます・～てくれます)",
    25: "Pengandaian & Urutan Masa Depan (～たら) serta Kontradiksi (～ても)"
  };

  const BAB17_SECTIONS = [
    "all",
    "A · V-ない",
    "B · ～ないでください",
    "C · ～なければなりません",
    "D · ～なくてもいいです"
  ];

  const ALL_KOTOBA = Object.keys(KOTOBA_DATA)
    .map(Number)
    .sort((a, b) => a - b)
    .flatMap((b) => KOTOBA_DATA[b] || []);

  const KANA_CONFUSABLE_GROUPS = [
    ["あ", "お", "ぬ", "め"], ["い", "り", "こ"], ["う", "ら", "ろ", "る"], ["え", "ん"],
    ["か", "が", "や"], ["き", "さ", "ち", "ら"], ["く", "へ", "し"], ["け", "は", "ほ", "に", "た"],
    ["す", "む", "ま"], ["そ", "て", "ろ"], ["つ", "し", "の"], ["な", "た", "は"],
    ["ぬ", "め", "ね", "れ", "わ"], ["は", "ほ", "ま", "よ"], ["ひ", "み", "ん"], ["ふ", "う"],
    ["ゆ", "や", "よ"], ["シ", "ツ", "ミ"], ["ソ", "ン", "ノ", "リ"], ["ア", "マ", "ヤ"],
    ["ウ", "ワ", "フ", "ラ", "ヲ"], ["カ", "ク", "タ", "ケ", "ヌ"], ["コ", "ユ", "ヨ", "ニ"],
    ["サ", "セ", "ヒ"], ["チ", "テ", "ナ", "メ"], ["ト", "イ", "レ", "ル"],
    ["ハ", "ホ", "ネ"], ["ロ", "ム", "モ"]
  ];

  function mKotobaEdBadge(w) {
    return kotobaEditionBadgeHtml(w, "m-ed-pill");
  }

  // ===== SHARED STORAGE SYNC =====
  function readJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function writeJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {}
  }

  function ensureProfileShapes(prof) {
    if (!prof.chapters || typeof prof.chapters !== "object") prof.chapters = {};
    if (!prof.seenBankIds || typeof prof.seenBankIds !== "object") prof.seenBankIds = {};
    if (!prof.seenBankCounts || typeof prof.seenBankCounts !== "object") prof.seenBankCounts = {};
    // Migrasi daftar "sudah keluar" lama (boolean) menjadi counter agar rotasi ronde bisa jalan.
    Object.keys(prof.seenBankIds).forEach((bab) => {
      if (prof.seenBankCounts[bab] && typeof prof.seenBankCounts[bab] === "object") return;
      const ids = Array.isArray(prof.seenBankIds[bab]) ? prof.seenBankIds[bab] : [];
      const map = {};
      ids.forEach((id) => { if (id) map[id] = 1; });
      prof.seenBankCounts[bab] = map;
    });
    if (!prof.kotoba || typeof prof.kotoba !== "object") {
      prof.kotoba = {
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
    if (!Array.isArray(prof.kotoba.masteredIds)) prof.kotoba.masteredIds = [];
    if (!Array.isArray(prof.kotoba.reviewIds)) prof.kotoba.reviewIds = [];
    if (!prof.kotoba.chapterScores || typeof prof.kotoba.chapterScores !== "object") prof.kotoba.chapterScores = {};
    if (!prof.kotoba.wrongIdsByScope || typeof prof.kotoba.wrongIdsByScope !== "object") prof.kotoba.wrongIdsByScope = {};
    if (!prof.kotoba.seenCounts || typeof prof.kotoba.seenCounts !== "object") prof.kotoba.seenCounts = {};
    if (!prof.kotoba.seenCounts.quiz || typeof prof.kotoba.seenCounts.quiz !== "object") prof.kotoba.seenCounts.quiz = {};
    if (!prof.kotoba.seenCounts.recall || typeof prof.kotoba.seenCounts.recall !== "object") prof.kotoba.seenCounts.recall = {};
    if (!prof.kotoba.seenCounts.final || typeof prof.kotoba.seenCounts.final !== "object") prof.kotoba.seenCounts.final = {};
    if (!Array.isArray(prof.kotoba.recallMasteredIds)) prof.kotoba.recallMasteredIds = [];
    if (!prof.kotoba.recallChapterScores || typeof prof.kotoba.recallChapterScores !== "object") prof.kotoba.recallChapterScores = {};
    if (typeof prof.kotoba.recallBestStreak !== "number") prof.kotoba.recallBestStreak = 0;
    if (typeof prof.kotoba.recallTotalClean !== "number") prof.kotoba.recallTotalClean = 0;
    if (typeof prof.kotoba.bestStreak !== "number") prof.kotoba.bestStreak = 0;
    if (typeof prof.kotoba.totalPlayed !== "number") prof.kotoba.totalPlayed = 0;
    if (!prof.refs || typeof prof.refs !== "object") prof.refs = {};
    if (typeof ensureExtendedProfileFields === "function") ensureExtendedProfileFields(prof);
  }

  function loadProfileStore() {
    try {
      const parsed = readJson(STORAGE_PROFILES_V3, null);
      if (parsed && parsed.profiles && typeof parsed.profiles === "object" && !Array.isArray(parsed.profiles)) {
        const cleanProfiles = {};
        Object.keys(parsed.profiles).forEach((id) => {
          const p = parsed.profiles[id];
          if (p && typeof p === "object" && !Array.isArray(p)) {
            ensureProfileShapes(p);
            cleanProfiles[id] = p;
          }
        });
        const validIds = Object.keys(cleanProfiles);
        if (validIds.length > 0) {
          const activeId = cleanProfiles[parsed.activeId] ? parsed.activeId : validIds[0];
          return { activeId, profiles: cleanProfiles };
        }
      }
    } catch {}
    return {
      activeId: "teman",
      profiles: {
        teman: {
          id: "teman",
          name: "Mode Belajar",
          userMode: "teman",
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
        }
      }
    };
  }

  let profileStore = loadProfileStore();
  const savedPrefs = readJson(STORAGE_PREFS_V3, {});

  function activeProfile() {
    const p = profileStore.profiles[profileStore.activeId] || Object.values(profileStore.profiles)[0];
    ensureProfileShapes(p);
    return p;
  }

  function persistProfile() {
    writeJson(STORAGE_PROFILES_V3, profileStore);
  }

  function loadTheme() {
    try {
      return localStorage.getItem(STORAGE_THEME) === "light" ? "light" : "dark";
    } catch {
      return "dark";
    }
  }

  function applyTheme(mode) {
    state.theme = mode === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", state.theme);
    try { localStorage.setItem(STORAGE_THEME, state.theme); } catch {}
  }

  function persistPrefs() {
    const latest = readJson(STORAGE_PREFS_V3, {});
    writeJson(STORAGE_PREFS_V3, {
      ...latest,
      showRomaji: Boolean(state.showRomaji),
      speechRate: state.speechRate === 0.75 ? 0.75 : 1.0,
      kotobaEmojiSize: state.kotobaEmojiSize,
      kotobaRomajiMode: state.kotobaRomajiMode,
      kotobaQuizCount: clampKotobaQuizCount(state.kotobaQuizCount),
      kotobaQuizEmojiOnId2Jp: Boolean(state.kotobaQuizEmojiOnId2Jp),
      kotobaBatchSize: sanitizeKotobaBatchSize(state.kotobaBatchSize),
      kotobaBatchByScope: sanitizeKotobaBatchByScope(state.kotobaBatchByScope),
      kotobaAutoRequeue: Boolean(state.kotobaAutoRequeue),
      kotobaAutoAudio: Boolean(state.kotobaAutoAudio),
      kotobaRecallDir: sanitizeKotobaRecallDir(state.kotobaRecallDir),
      kotobaRecallCopyLock: Boolean(state.kotobaRecallCopyLock),
      kotobaRecallAutoKana: Boolean(state.kotobaRecallAutoKana),
      kotobaRecallBatch: ["5", "10"].includes(String(state.kotobaRecallBatch)) ? String(state.kotobaRecallBatch) : "10",
      kotobaRecallCount: sanitizeKotobaRecallCount(state.kotobaRecallCount),
      kotobaPreferRare: Boolean(state.kotobaPreferRare),
      showEd1Archive: Boolean(state.showEd1Archive),
      voiceSwapGender: Boolean(state.voiceSwapGender),
      voiceMaleURI: state.voiceMaleURI || "",
      voiceFemaleURI: state.voiceFemaleURI || ""
    });
  }

  // ===== AUDIO ENGINE (3-LAYER VOICE ROUTER + MULTI-SPEAKER) =====
  let jaVoices = [];
  let speakDelayTimer = null;
  let speakWatchdogTimer = null;
  let speakSafetyTimer = null;
  let repeatPauseTimer = null;
  let ttsSpeakToken = 0;
  let activeAudioBtn = null;

  function clearAudioBtn() {
    if (activeAudioBtn) {
      activeAudioBtn.classList.remove("is-speaking");
      activeAudioBtn = null;
    }
  }

  function clearSpeechTimers() {
    clearTimeout(speakDelayTimer);
    speakDelayTimer = null;
    clearTimeout(speakWatchdogTimer);
    speakWatchdogTimer = null;
    clearTimeout(speakSafetyTimer);
    speakSafetyTimer = null;
  }

  function detectJaVoices() {
    if (typeof window === "undefined" || !("speechSynthesis" in window) || typeof window.speechSynthesis.getVoices !== "function") {
      jaVoices = [];
      return;
    }
    let voices = [];
    try {
      voices = window.speechSynthesis.getVoices() || [];
    } catch {
      voices = [];
    }
    jaVoices = filterJapaneseVoices(voices);
  }

  function pickVoiceForGender(gender) {
    detectJaVoices();
    if (!jaVoices.length) return { voice: null, pitch: 1.0, layer: 3 };
    const wantMale = state.voiceSwapGender ? gender === "female" : gender === "male";
    const wantFemale = !wantMale && (gender === "female" || gender === "male");
    const manualURI = wantMale ? state.voiceMaleURI : wantFemale ? state.voiceFemaleURI : "";
    if (manualURI) {
      const m = jaVoices.find((v) => v.voiceURI === manualURI || v.name === manualURI);
      if (m) return { voice: m, pitch: 1.0, layer: 1 };
    }
    const isGoogle = (v) => /google/i.test(v.name || "");
    const maleMatch = jaVoices.find((v) => !isGoogle(v) && /\b(keita|ichiro|otoya|hattori|takumi|daichi|kenji|naoki|male)\b/i.test(v.name));
    const femaleMatch = jaVoices.find((v) => /\b(nanami|haruka|ayumi|sayaka|kyoko|o-ren|mizuki|mayu|aoi|shiori|female)\b/i.test(v.name));
    if (wantMale && maleMatch) return { voice: maleMatch, pitch: 1.0, layer: 1 };
    if (wantFemale && femaleMatch) return { voice: femaleMatch, pitch: 1.0, layer: 1 };
    if (jaVoices.length >= 2) {
      const nonGoogle = jaVoices.find((v) => !isGoogle(v));
      const gVoice = jaVoices.find((v) => isGoogle(v));
      if (wantMale) return { voice: nonGoogle || jaVoices[0], pitch: 0.92, layer: 2 };
      if (wantFemale) return { voice: gVoice || jaVoices.find((v) => v !== nonGoogle) || jaVoices[0], pitch: 1.08, layer: 2 };
    }
    const base = jaVoices[0];
    return { voice: base, pitch: wantMale ? 0.85 : wantFemale ? 1.12 : 1.0, layer: 3 };
  }

  function speakText(text, opts = {}) {
    const clean = cleanJpSpeech(text);
    const audioSupport = assessN5AudioSupport(typeof window !== "undefined" ? window : null);
    if (!clean) return;
    if (!audioSupport.supported) {
      if (typeof opts.onerror === "function") opts.onerror("unsupported");
      else if (typeof opts.onend === "function") opts.onend();
      return;
    }
    try {
      const synth = window.speechSynthesis;
      clearSpeechTimers();
      const token = ++ttsSpeakToken;
      const wasBusy = Boolean(synth.speaking || synth.pending);
      if (wasBusy && synth.cancel) {
        try { synth.cancel(); } catch {}
      }
      clearAudioBtn();
      if (opts.btn) {
        activeAudioBtn = opts.btn;
        activeAudioBtn.classList.add("is-speaking");
      }

      const startSpeech = () => {
        if (token !== ttsSpeakToken) return;
        const utter = new SpeechSynthesisUtterance(clean);
        utter.lang = "ja-JP";
        const pick = opts.gender ? pickVoiceForGender(opts.gender) : { voice: jaVoices[0] || null, pitch: 1.0, layer: 3 };
        if (pick.voice) utter.voice = pick.voice;
        const roleRate = Number(opts.tempo) || 1.0;
        const clampedRate = Math.max(0.65, Math.min(1.4, (state.speechRate || 1.0) * roleRate));
        utter.rate = Number(clampedRate.toFixed(2));
        const slot = Number(opts.slot) || 0;
        let pitch = pick.pitch || 1.0;
        if (slot > 0 && opts.gender === "male") pitch = Math.max(0.68, pitch - 0.14);
        if (slot > 0 && opts.gender === "female") pitch = Math.min(1.32, pitch + 0.12);
        utter.pitch = Number(pitch.toFixed(2));

        window.__mnnActiveUtter = utter;
        let finished = false;
        let started = false;
        const finish = (errCode) => {
          if (finished) return;
          finished = true;
          clearSpeechTimers();
          if (window.__mnnActiveUtter === utter) window.__mnnActiveUtter = null;
          if (activeAudioBtn === opts.btn) clearAudioBtn();
          if (token !== ttsSpeakToken) return;
          if (errCode && typeof opts.onerror === "function") opts.onerror(errCode);
          else if (typeof opts.onend === "function") opts.onend();
        };

        utter.onstart = () => {
          started = true;
          clearTimeout(speakWatchdogTimer);
          speakWatchdogTimer = null;
          if (token === ttsSpeakToken && typeof opts.onstart === "function") opts.onstart();
        };
        utter.onend = () => finish("");
        utter.onerror = (ev) => {
          const errCode = ev && ev.error ? String(ev.error) : "";
          if (errCode === "canceled" || errCode === "interrupted") {
            finished = true;
            clearSpeechTimers();
            if (window.__mnnActiveUtter === utter) window.__mnnActiveUtter = null;
            if (activeAudioBtn === opts.btn) clearAudioBtn();
            return;
          }
          finish(errCode || "error");
        };

        if (opts.watchdog) {
          speakWatchdogTimer = setTimeout(() => {
            speakWatchdogTimer = null;
            if (!started && !synth.speaking && token === ttsSpeakToken && !finished) {
              try { if (synth.cancel) synth.cancel(); } catch {}
              finish("timeout");
            }
          }, N5_AUDIO_STARTUP_WATCHDOG_MS);
        }
        speakSafetyTimer = setTimeout(() => {
          if (!finished && token === ttsSpeakToken) finish("");
        }, calcN5SpeechSafetyTimeoutMs(clean, utter.rate));

        if (synth.resume) {
          try { synth.resume(); } catch {}
        }
        synth.speak(utter);
      };

      if (wasBusy) speakDelayTimer = setTimeout(() => { speakDelayTimer = null; startSpeech(); }, 45);
      else startSpeech();
    } catch (err) {
      clearSpeechTimers();
      clearAudioBtn();
      if (typeof opts.onerror === "function") opts.onerror((err && err.message) || "exception");
      else if (typeof opts.onend === "function") opts.onend();
    }
  }

  function stopKaiwaPlayback() {
    ttsSpeakToken += 1;
    clearSpeechTimers();
    clearTimeout(repeatPauseTimer);
    repeatPauseTimer = null;
    if (typeof window !== "undefined") {
      window.__mnnActiveUtter = null;
      if ("speechSynthesis" in window && window.speechSynthesis && window.speechSynthesis.cancel) {
        try { window.speechSynthesis.cancel(); } catch {}
      }
    }
    clearAudioBtn();
    state.kaiwaPlaying = false;
    state.kaiwaLineIdx = -1;
    state.choukaiPlaying = false;
    state.dokkaiPlaying = false;
    state.choukaiPlayToken = (state.choukaiPlayToken || 0) + 1;
  }

  function playMobileAudioLines(lines, onDone, kind) {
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
      const line = lines[idx];
      speakText((line && (line.tts || line.jp)) || "", {
        gender: (line && line.gender) || "female",
        slot: Number(line && line.slot) || 0,
        tempo: 1.0,
        watchdog: true,
        onend: () => {
          if (token !== state.choukaiPlayToken) return;
          repeatPauseTimer = setTimeout(() => step(idx + 1), 300);
        },
        onerror: () => {
          if (token !== state.choukaiPlayToken) return;
          stopKaiwaPlayback();
          if (typeof onDone === "function") onDone();
        }
      });
    };
    step(0);
  }

  // ===== APP STATE =====
  const state = {
    tab: "kotoba", // 'kotoba' | 'kquiz' | 'mquiz' | 'kaiwa' | 'refs' | 'kana'
    theme: loadTheme(),
    showRomaji: typeof savedPrefs.showRomaji === "boolean" ? savedPrefs.showRomaji : true,
    speechRate: savedPrefs.speechRate === 0.75 ? 0.75 : 1.0,
    kotobaEmojiSize: ["large", "normal", "off"].includes(savedPrefs.kotobaEmojiSize) ? savedPrefs.kotobaEmojiSize : "large",
    kotobaEmojiLastSize: savedPrefs.kotobaEmojiSize === "normal" ? "normal" : "large",
    kotobaRomajiMode: ["on", "back", "off"].includes(savedPrefs.kotobaRomajiMode) ? savedPrefs.kotobaRomajiMode : "on",
    kotobaQuizCount: savedPrefs.kotobaQuizCount ? clampKotobaQuizCount(savedPrefs.kotobaQuizCount) : 20,
    kotobaQuizEmojiOnId2Jp: typeof savedPrefs.kotobaQuizEmojiOnId2Jp === "boolean" ? savedPrefs.kotobaQuizEmojiOnId2Jp : false,
    kotobaBatchSize: sanitizeKotobaBatchSize(savedPrefs.kotobaBatchSize),
    kotobaBatchByScope: sanitizeKotobaBatchByScope(savedPrefs.kotobaBatchByScope),
    kotobaAutoAudio: typeof savedPrefs.kotobaAutoAudio === "boolean" ? savedPrefs.kotobaAutoAudio : false,
    kotobaAutoRequeue: typeof savedPrefs.kotobaAutoRequeue === "boolean" ? savedPrefs.kotobaAutoRequeue : true,
    kotobaRecallDir: sanitizeKotobaRecallDir(savedPrefs.kotobaRecallDir),
    kotobaRecallCopyLock: typeof savedPrefs.kotobaRecallCopyLock === "boolean" ? savedPrefs.kotobaRecallCopyLock : true,
    kotobaRecallAutoKana: typeof savedPrefs.kotobaRecallAutoKana === "boolean" ? savedPrefs.kotobaRecallAutoKana : false,
    kotobaRecallBatch: ["5", "10"].includes(String(savedPrefs.kotobaRecallBatch)) ? String(savedPrefs.kotobaRecallBatch) : "10",
    kotobaRecallCount: sanitizeKotobaRecallCount(savedPrefs.kotobaRecallCount !== undefined ? savedPrefs.kotobaRecallCount : savedPrefs.kotobaRecallBatch),
    kotobaPreferRare: typeof savedPrefs.kotobaPreferRare === "boolean" ? savedPrefs.kotobaPreferRare : true,
    showEd1Archive: typeof savedPrefs.showEd1Archive === "boolean" ? savedPrefs.showEd1Archive : false,
    voiceSwapGender: Boolean(savedPrefs.voiceSwapGender),
    voiceMaleURI: typeof savedPrefs.voiceMaleURI === "string" ? savedPrefs.voiceMaleURI : "",
    voiceFemaleURI: typeof savedPrefs.voiceFemaleURI === "string" ? savedPrefs.voiceFemaleURI : "",

    // Shared Kotoba Deck & Mode split across Tab 1 (Hafalan) & Tab 2 (Kuis)
    kotobaMemMode: "swipe", // 'swipe' | 'table' | 'flip'
    kquizMode: "quiz", // 'quiz' | 'recall' | 'final'
    kotobaScope: "1", // '1'..'25' | '1-5'..'21-25' | 'review' | 'all'
    kotobaPoolFilter: "all", // 'all' | 'unmastered' | 'review'
    kotobaDir: "jp2id", // 'jp2id' | 'id2jp' | 'emoji'
    kotobaMemSettingsOpen: false,
    kquizSettingsOpen: false,
    kotobaFullPool: [],
    kotobaDeck: [],
    kotobaFinalKinds: [], // 'mcq' | 'recall'
    kotobaIdx: 0,
    kotobaFlipped: false,
    kotobaHistory: [],
    kotobaStreak: 0,
    kotobaSearch: "",
    kotobaSearchDir: "all",
    kotobaSearchGlobal: false,
    kotobaFocusId: "",
    globalPanelOpen: false,
    globalQuery: "",
    globalDir: "all",
    globalSrcMinna: true,
    globalSrcIrodori: false,
    globalShowAll: false,
    irodoriVocabLoading: false,
    irodoriVocabError: false,
    kotobaMaskArti: false,
    kotobaRevealedRowIds: {},
    kotobaFlippedMap: {},
    kotobaGridPage: 0,
    kotobaGridFilter: "all",
    kotobaMcqOptions: [],
    kotobaMcqCorrectIdx: 0,
    kotobaMcqPicked: null,
    kotobaMcqForKey: "",
    kotobaRoundNotice: null,
    kotobaNewRecallAch: [],
    kotobaRecallInput: "",
    kotobaRecallAnswered: false,
    kotobaRecallOk: false,
    kotobaRecallHintClicks: 0,
    kotobaRecallHintUsed: false,
    kotobaRecallCopyLockPending: false,
    kotobaRecallCopyLockInput: "",
    kotobaRecallCopyLockOk: false,
    kotobaRecallBridgeUsed: false,
    kotobaRecallBridge: "type",
    kotobaBlockForId: "",
    kotobaBlockPool: [],
    kotobaBlockPicked: [],
    kotobaRetryState: {},
    kotobaConsecutiveWrong: {},
    kotobaSessionTouchedIds: [],
    kotobaSessionCleanIds: [],
    kotobaSessionKnown: 0,
    kotobaSessionWrongIds: [],
    kotobaIsWrongRetry: false,

    // Tab 3: Kuis Modul Bab 1-25 (Bank JSON on-demand) + Dokkai Bab 1-25
    mquizBab: 1,
    mquizSubTab: "quiz", // 'quiz' | 'dokkai'
    dokkaiHideId: true,
    dokkaiSession: 1,
    dokkaiAnswers: {},
    dokkaiPlaying: false,
    mquizSection: "all", // Bab 17 filter
    bankCache: {},
    bankLoading: false,
    bankError: "",
    mquizDeck: [],
    mquizIdx: 0,
    mquizPicked: null,
    mquizDetailOpen: false,
    mquizCorrectCount: 0,
    mquizWrongList: [],
    mquizModeTag: "flash", // 'flash' (10-15) | 'rapid' (20-25) | 'retry'
    mquizFlashCount: 10,
    mquizRapidCount: 20,

    // Tab 4: Kaiwa Full Parity + Kasual & Kuis
    kaiwaBab: 1,
    kaiwaSource: "buku", // 'buku' | 'kasual'
    kaiwaCasualId: "kasual-01",
    kaiwaQuizActive: false,
    kaiwaQuizDeck: [],
    kaiwaQuizIdx: 0,
    kaiwaQuizPicked: null,
    kaiwaQuizCorrect: 0,
    kaiwaQuizLabel: "",
    kaiwaQuizScopeKey: "",
    kaiwaPlaying: false,
    kaiwaLineIdx: -1,
    kaiwaWithIntro: true,
    kaiwaRepeatMode: false,
    kaiwaHideId: false,
    kaiwaMuteGender: "none",
    kaiwaVoicePanelOpen: false,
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
    kanjiSubMode: "cards",
    kanjiPriorityFilter: "core",
    kanjiBabFilter: "all",
    kanjiSearch: "",
    kanjiSelectedChars: [],
    kanjiQuizScope: "core",
    kanjiQuizBabFilter: "all",
    kanjiQuizDistractorMode: "pool_first",
    kanjiQuizFormat: "mcq",
    kanjiQuizRetryWrong: true,
    kanjiQuizType: "mix",
    kanjiQuizCount: "10",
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

    // Quick Strips Tabs: Fondasi, Mensetsu 33, Statistik
    fondasiCategory: "dasar",
    mensetsuCat: "all",
    mensetsuOnlyRed: false,
    mensetsuMode: "list", // 'list' | 'quiz'
    mensetsuQuizDeck: [],
    mensetsuQuizIdx: 0,
    mensetsuQuizPicked: null,
    mensetsuQuizCorrect: 0,
    statsFilterKind: "all",

    // Tab 5: Referensi (21 Kategori + Mensetsu)
    refId: REFERENCES[0] ? REFERENCES[0].id : "warna",
    refGroupFilter: "all",
    refTab: "materi",
    refFlashcardMode: false,
    refConverterVal: 3800,
    refSelectedDate: 1,
    refQuizIsMix: false,
    refQuizDeck: [],
    refQuizIdx: 0,
    refQuizAnswered: false,
    refQuizPicked: null,
    refQuizInput: "",
    refQuizOk: false,
    refQuizCorrectCount: 0,

    // Tab 6: Kana Practice
    kanaSet: "hiragana",
    kanaMode: "swipe",
    kanaDir: "jp2rom",
    kanaDeck: [],
    kanaIdx: 0,
    kanaFlipped: false,
    kanaHistory: [],
    kanaMastered: new Set(),
    kanaReview: new Set(),
    kanaSpotChar: null,
    kanaQuizDeck: [],
    kanaQuizIdx: 0,
    kanaQuizOptions: [],
    kanaQuizCorrectIdx: 0,
    kanaQuizPickedIdx: null,
    kanaQuizCorrect: 0,

    // Kana Town, Koreksi Tulis, Baca 10, & Kanji Kotoba (v36 lazy-load)
    lazyKanaTown: null,
    lazyKanaStrokes: null,
    lazyKanjiKotoba: null,
    lazyKanjiStrokes: null,
    lazyErrorMsg: "",
    townGroup: "all",
    townActive: false,
    townPosId: "hira-1",
    townSelectedPosIds: ["hira-1"],
    townSelectedChars: [],
    townGoal: "loop",
    townLoopTarget: 1,
    townMode: "kana2rom",
    townAnswerFormat: "mcq",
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
    kanaGuessGoal: "test",
    kanaGuessLoopTarget: 1,
    kanaGuessTotalDone: 0,
    kanaGuessStreak: 0,
    kanaGuessFinished: false,
    writerScript: "hira",
    writerChar: "あ",
    writerOutline: true,
    writerMode: "practice",
    writerQuizActive: false,
    writerGoal: "loop",
    writerLoopTarget: 1,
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
    readingId: "read-01",
    readingSpaced: true,
    readingHideHelp: false,
    readingViewMode: "lines",
    readingQuizAns: {},
    readingQuizSubmitted: false,
    kanjiBab: 1,
    kanjiWordId: "",
    kanjiChar: "先",
    kanjiOutline: true,
    kanjiWriteMode: "core_playlist",
    kanjiCoreBabFilter: "all",
    kanjiCoreAutoNext: true
  };

  // ===== URL ROUTING (hash) =====
  // Rute Mobile:
  //   #/kotoba · #/kquiz · #/modul/12 · #/kaiwa/12 · #/ref/warna[/kuis] · #/kana
  // Rute PC (#/bab/12/kuis, #/kotoba/12/quiz, #/tes-akhir) tetap diterima dan
  // dipetakan ke tab terdekat, supaya deep link yang dibuka di HP tidak nyasar.
  const ROUTER = window.MNN_ROUTER || null;
  let applyingRoute = true;

  function clampBabRoute(value) {
    const num = Number(value);
    if (!Number.isFinite(num) || num < 1 || num > 25) return 1;
    return Math.round(num);
  }

  function buildRouteFromState() {
    if (!ROUTER) return "";
    if (state.tab === "mquiz") return ROUTER.build(["modul", state.mquizBab || 1]);
    if (state.tab === "kaiwa") {
      if (state.kaiwaSource === "kasual") return ROUTER.build(["kaiwa", "kasual", state.kaiwaCasualId || "kasual-01"]);
      return ROUTER.build(["kaiwa", state.kaiwaBab || 1]);
    }
    if (state.tab === "refs") {
      const refId = state.refId || (REFERENCES[0] && REFERENCES[0].id) || "warna";
      const parts = ["ref", refId];
      if (refId === "mensetsu") {
        if (state.mensetsuMode === "quiz" || state.refTab === "kuis") parts.push("kuis");
      } else if (state.refTab === "kuis") {
        parts.push("kuis");
      }
      return ROUTER.build(parts);
    }
    if (state.tab === "kquiz") return ROUTER.build(["kquiz"]);
    if (state.tab === "kana") {
      const sub = ["town", "tulis", "baca", "kanji"].includes(state.kanaMode) ? state.kanaMode : "";
      return ROUTER.build(sub ? ["kana", sub] : ["kana"]);
    }
    if (state.tab === "fondasi") return ROUTER.build(["fondasi"]);
    if (state.tab === "mensetsu") return ROUTER.build(["ref", "mensetsu"]);
    if (state.tab === "stats") return ROUTER.build(["statistik"]);
    return ROUTER.build(["kotoba"]);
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

  /** Pindah tab tanpa membangun ulang sesi bila tab-nya sudah aktif. */
  function goTab(tab) {
    const needsSession = (tab === "kotoba" || tab === "kquiz") && state.kotobaDeck.length === 0;
    if (state.tab === tab && !needsSession) {
      renderCurrentTab();
      return;
    }
    switchTab(tab);
  }

  function applyRoute(parts) {
    const p = Array.isArray(parts) ? parts : [];
    const head = String(p[0] || "").toLowerCase();
    applyingRoute = true;
    try {
      if (head === "modul" || head === "bab") {
        const num = clampBabRoute(p[1]);
        if (p[2] === "kaiwa") {
          state.tab = "kaiwa";
          state.kaiwaBab = num;
          renderCurrentTab();
        } else {
          state.tab = "mquiz";
          if (state.mquizBab === num && state.mquizDeck.length > 0) renderCurrentTab();
          else loadModulBank(num, state.mquizModeTag);
        }
      } else if (head === "kaiwa") {
        state.tab = "kaiwa";
        if (String(p[1] || "").toLowerCase() === "kasual") {
          state.kaiwaSource = "kasual";
          if (p[2] && KAIWA_CASUAL.some((k) => k.id === p[2])) state.kaiwaCasualId = p[2];
        } else {
          state.kaiwaSource = "buku";
          state.kaiwaBab = clampBabRoute(p[1]);
        }
        renderCurrentTab();
      } else if (head === "fondasi") {
        goTab("fondasi");
      } else if (head === "mensetsu") {
        state.tab = "refs";
        state.refId = "mensetsu";
        state.refTab = p[1] === "kuis" ? "kuis" : "materi";
        state.mensetsuMode = state.refTab === "kuis" ? "quiz" : "list";
        if (state.mensetsuMode === "quiz" && state.mensetsuQuizDeck.length === 0) {
          state.mensetsuQuizDeck = buildMensetsuQuizDeck(MENSETSU_DATA.questions);
          state.mensetsuQuizIdx = 0;
          state.mensetsuQuizPicked = null;
          state.mensetsuQuizCorrect = 0;
        }
        renderCurrentTab();
      } else if (head === "statistik") {
        goTab("stats");
      } else if (head === "ref") {
        if (p[1] === "mensetsu") {
          state.tab = "refs";
          state.refId = "mensetsu";
          state.refTab = p[2] === "kuis" ? "kuis" : "materi";
          state.mensetsuMode = state.refTab === "kuis" ? "quiz" : "list";
          if (state.mensetsuMode === "quiz" && state.mensetsuQuizDeck.length === 0) {
            state.mensetsuQuizDeck = buildMensetsuQuizDeck(MENSETSU_DATA.questions);
            state.mensetsuQuizIdx = 0;
            state.mensetsuQuizPicked = null;
            state.mensetsuQuizCorrect = 0;
          }
          renderCurrentTab();
        } else {
          const wantMix = p[1] === "mix";
          const cat = (wantMix ? null : REFERENCES.find((r) => r.id === p[1])) || REFERENCES.find((r) => r.id === state.refId) || REFERENCES[0];
          const wantQuiz = p[2] === "kuis";
          const sameRef = state.tab === "refs" && state.refId === cat.id;
          state.tab = "refs";
          state.refId = cat.id;
          if (wantQuiz) {
            if (!sameRef || state.refTab !== "kuis" || state.refQuizIsMix !== wantMix || state.refQuizDeck.length === 0) {
              startRefQuiz(cat, wantMix);
            }
          } else {
            state.refTab = "materi";
          }
          renderCurrentTab();
        }
      } else if (head === "kana") {
        if (["town", "tulis", "baca", "kanji"].includes(String(p[1] || "").toLowerCase())) {
          state.kanaMode = String(p[1]).toLowerCase();
        }
        goTab("kana");
      } else if (head === "kquiz") {
        goTab("kquiz");
      } else if (head === "kotoba") {
        goTab("kotoba");
      } else {
        // Termasuk #/tes-akhir (tidak tersedia di Mode Mobile) -> tab Kotoba.
        goTab("kotoba");
      }
    } finally {
      applyingRoute = false;
      syncRoute({ replace: true });
    }
  }

  // ===== SHARED UI BUILDERS (DRY INTERNAL HELPERS) =====
  function getDeviceInfo() {
    return typeof detectDeviceProfile === "function"
      ? detectDeviceProfile()
      : { isHardPhone: false, isTablet: false, isMobileOrTablet: false, isStandalone: false, isIos: false };
  }

  function goPcDesktop() {
    if (getDeviceInfo().isHardPhone) return;
    stopKaiwaPlayback();
    try { localStorage.setItem(STORAGE_UI_MODE, "desktop"); } catch {}
    window.location.href = `../?mode=desktop${window.location.hash || ""}`;
  }

  function renderMcqOptionsHtml(items, answered, pickedIdx, correctIdx, dataAttr, optMapper) {
    return `
      <div class="m-quiz-options">
        ${items.map((rawOpt, idx) => {
          let cls = "";
          if (answered) {
            if (idx === correctIdx) cls = "is-correct";
            else if (idx === pickedIdx) cls = "is-wrong";
          }
          const mapped = optMapper(rawOpt, idx);
          return `
            <button type="button" class="m-opt-btn ${cls}" ${dataAttr}="${idx}" ${answered ? "disabled" : ""}>
              <span class="m-opt-key">${idx + 1}</span>
              <div class="m-opt-text">
                <span class="m-opt-main">${mapped.mainHtml}</span>
                ${mapped.subHtml ? `<span class="m-opt-sub m-romaji">${mapped.subHtml}</span>` : ""}
                ${mapped.noteHtml ? `<span class="m-opt-sub">${mapped.noteHtml}</span>` : ""}
              </div>
            </button>
          `;
        }).join("")}
      </div>
    `;
  }

  function renderQuizResultCardHtml({ eyebrow, score, total, subtitle, extraHtml = "", actionsHtml = "" }) {
    const pct = total > 0 ? Math.round((score / total) * 100) : 0;
    return `
      <div class="m-result-card">
        <p class="m-eyebrow">${eyebrow}</p>
        <div class="m-result-score">${score} / ${total}</div>
        <p style="margin:0; font-weight:700; color:var(--color-ink-muted);">${subtitle || `${pct}% Tepat`}</p>
        ${extraHtml}
        ${actionsHtml ? `<div style="display:flex; gap:8px; flex-wrap:wrap; width:100%; margin-top:6px;">${actionsHtml}</div>` : ""}
      </div>
    `;
  }

  function renderTopBarSync() {
    const bTheme = document.getElementById("btnMobTheme");
    const bRom = document.getElementById("btnMobRomaji");
    const subEl = document.getElementById("mHeaderSub");
    if (bTheme) bTheme.textContent = state.theme === "dark" ? "🌙" : "☀️";
    if (bRom) {
      bRom.textContent = state.showRomaji ? "R:ON" : "R:OFF";
      bRom.classList.toggle("is-active", state.showRomaji);
    }
    const scopeLbl = state.kotobaScope === "all" ? "1–25" : state.kotobaScope;
    const subMap = {
      kotoba: `Kotoba · Bab ${scopeLbl} (Hafalan)`,
      kquiz: `Kuis Kotoba · Bab ${scopeLbl}`,
      mquiz: `Kuis Modul · Bab ${state.mquizBab}`,
      kaiwa: state.kaiwaSource === "kasual" ? "Kaiwa Kasual (Luar Buku)" : `Kaiwa · Bab ${state.kaiwaBab}`,
      refs: `Referensi (${REFERENCES.length} Kategori)`,
      kana: "Kana · Swipe, Tebak, & Papan",
      fondasi: "Fondasi N5 · 10 Pilar, Perubahan, 5W1H, & 5 Trik",
      mensetsu: "Simulasi Mensetsu · 33 Pertanyaan",
      stats: "Statistik Per-Bab & Riwayat"
    };
    if (subEl) subEl.textContent = subMap[state.tab] || "Mode Mobile";
    document.querySelectorAll("#mTabbar [data-mtab]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.mtab === state.tab);
    });
    document.querySelectorAll("[data-mquick]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.mquick === state.tab);
    });
    const app = document.getElementById("mApp");
    if (app) app.classList.toggle("m-romaji-off", !state.showRomaji);
  }

  function renderBabRailHtml(activeVal, attrName, modeType = "none") {
    const prof = activeProfile();
    const mSet = new Set(prof.kotoba.masteredIds);
    const pills = [];
    if (modeType === "kotoba") {
      pills.push(`<button type="button" class="m-rail-pill ${activeVal === "all" ? "is-active" : ""}" data-${attrName}="all">Semua</button>`);
      pills.push(`<button type="button" class="m-rail-pill ${activeVal === "review" ? "is-active" : ""}" data-${attrName}="review">🔁 Ulang (${prof.kotoba.reviewIds.length})</button>`);
    }
    const allowEd1 = Boolean(state.showEd1Archive) && !(state.tab === "kquiz" && state.kquizMode === "final");
    for (let b = 1; b <= 25; b++) {
      let done = false;
      if (modeType === "kotoba") {
        const list = (KOTOBA_DATA[b] || []).filter((w) => allowEd1 || isKotobaEd2(w));
        if (state.tab === "kquiz" && state.kquizMode === "recall") {
          const ed2List = (KOTOBA_DATA[b] || []).filter(isKotobaEd2);
          done = getKotobaRecallBabStatus(b, prof.kotoba, ed2List).isTuntas;
        } else {
          const allKnown = list.length > 0 && list.every((w) => mSet.has(w.id));
          const sc = prof.kotoba.chapterScores[b];
          done = allKnown || !!(sc && sc.bestPct >= 80);
        }
      } else if (modeType === "mquiz") {
        const sc = prof.chapters[b];
        done = !!(sc && sc.bestPct >= 80);
      }
      pills.push(
        `<button type="button" class="m-rail-pill ${String(activeVal) === String(b) ? "is-active" : ""} ${done ? "is-done" : ""}" data-${attrName}="${b}">${done ? "✓ " : ""}Bab ${b}</button>`
      );
    }
    return `<div class="m-pill-rail" role="tablist">${pills.join("")}</div>`;
  }

  // ===== KOTOBA SHARED ENGINE (USED BY TAB 1 HAFALAN & TAB 2 KUIS KOTOBA) =====
  function getMobEd2KotobaByBab() {
    const map = {};
    for (let b = 1; b <= 25; b++) {
      map[b] = Array.isArray(KOTOBA_DATA[b]) ? KOTOBA_DATA[b].filter(isKotobaEd2) : [];
    }
    return map;
  }

  function getMobRecallAchSummary(prof) {
    const p = prof || activeProfile();
    ensureProfileShapes(p);
    return summarizeKotobaRecallAchievements(p.kotoba, ALL_KOTOBA.filter(isKotobaEd2), getMobEd2KotobaByBab());
  }

  function getKotobaMcqCardKey(card, idx) {
    return card ? `${Number(idx) || 0}:${card.id}:${card._retry ? 1 : 0}:${card._requeued ? 1 : 0}` : "";
  }

  function getActiveKotobaBatchSize(scope) {
    const key = String(scope || state.kotobaScope || "1");
    if (state.kotobaBatchByScope && ["5", "10", "15", "all"].includes(state.kotobaBatchByScope[key])) {
      return state.kotobaBatchByScope[key];
    }
    return sanitizeKotobaBatchSize(state.kotobaBatchSize);
  }

  function getKotobaPool(scope, includeEd1 = false) {
    const prof = activeProfile();
    const baseAll = includeEd1 ? ALL_KOTOBA : ALL_KOTOBA.filter(isKotobaEd2);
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
    const babList = (KOTOBA_DATA[bNum] || []).filter((w) => includeEd1 || isKotobaEd2(w));
    return shuffleCopy(babList.length > 0 ? babList : baseAll.slice(0, 40));
  }

  function getActiveKotobaMode() {
    return state.tab === "kquiz" ? state.kquizMode : state.kotobaMemMode;
  }

  function isFinalKotobaActive() {
    return state.tab === "kquiz" && state.kquizMode === "final";
  }

  function getActiveKotobaQuestionKind() {
    if (state.kquizMode === "recall") return "recall";
    if (state.kquizMode === "quiz") return state.kotobaDir === "emoji" ? "emoji" : "mcq";
    if (state.kquizMode === "final") return state.kotobaFinalKinds[state.kotobaIdx] || "mcq";
    return "mcq";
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
    const allowEd1 = !isFinalKotobaActive() && Boolean(state.showEd1Archive);
    const sameBab = (KOTOBA_DATA[card.bab] || []).filter((w) => w.id !== card.id && (allowEd1 || isKotobaEd2(w)));
    const wider = ALL_KOTOBA.filter((w) => w.id !== card.id && (allowEd1 || isKotobaEd2(w)));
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
    return `<span class="m-chip is-warn" style="pointer-events:none;">${esc(notice.label)}</span><span class="kbd-hint">${esc(notice.detail)}</span>`;
  }

  function startKotobaSession(scope, mode, customIds, targetTab) {
    const useTab = targetTab || (["quiz", "recall", "final"].includes(mode) ? "kquiz" : "kotoba");
    if (scope) state.kotobaScope = String(scope);
    if (mode) {
      if (useTab === "kquiz") state.kquizMode = mode;
      else state.kotobaMemMode = mode;
    }

    const activeMode = useTab === "kquiz" ? state.kquizMode : state.kotobaMemMode;
    const isFinal = useTab === "kquiz" && activeMode === "final";
    const isRecallMode = useTab === "kquiz" && activeMode === "recall";
    const prof = activeProfile();
    const mSet = new Set(prof.kotoba.masteredIds);
    const filterMasteredSet = new Set(isRecallMode ? prof.kotoba.recallMasteredIds : prof.kotoba.masteredIds);
    const rSet = new Set(prof.kotoba.reviewIds);
    const allowEd1 = !isFinal && Boolean(state.showEd1Archive);
    let pool;

    if (Array.isArray(customIds) && customIds.length > 0) {
      const idSet = new Set(customIds);
      pool = shuffleCopy(ALL_KOTOBA.filter((w) => idSet.has(w.id) && (allowEd1 || isKotobaEd2(w))));
      state.kotobaIsWrongRetry = true;
    } else {
      pool = getKotobaPool(state.kotobaScope, allowEd1);
      if (isFinal) pool = pool.filter(isKotobaEd2);
      if (state.kotobaScope !== "review" && typeof filterKotobaPool === "function") {
        pool = filterKotobaPool(pool, state.kotobaPoolFilter, filterMasteredSet, rSet).filtered;
      }
      state.kotobaIsWrongRetry = false;
    }

    if (useTab === "kquiz" && activeMode === "quiz" && state.kotobaDir === "emoji" && !state.kotobaIsWrongRetry) {
      const emojiCards = pool.filter((w) => !!w.emoji);
      if (emojiCards.length >= 4) pool = emojiCards;
    } else if (useTab === "kquiz" && activeMode === "recall" && !state.kotobaIsWrongRetry) {
      const recallable = pool.filter((w) => !(/[。？?]/.test(w.kana) && /[～~]/.test(w.kana)));
      if (recallable.length >= 5) pool = recallable;
    }

    if (useTab === "kotoba" && (activeMode === "flip" || activeMode === "swipe") && !state.kotobaIsWrongRetry) {
      const ed2 = pool.filter(isKotobaEd2);
      const ed1 = pool.filter((w) => !isKotobaEd2(w));
      pool = [
        ...ed2.filter((w) => !mSet.has(w.id)),
        ...ed2.filter((w) => mSet.has(w.id)),
        ...ed1.filter((w) => !mSet.has(w.id)),
        ...ed1.filter((w) => mSet.has(w.id))
      ];
    } else if (!state.kotobaIsWrongRetry) {
      if (useTab === "kquiz" && (activeMode === "quiz" || activeMode === "recall" || activeMode === "final") && state.kotobaPreferRare) {
        const seenMap = (prof.kotoba.seenCounts && prof.kotoba.seenCounts[activeMode]) || {};
        pool = orderKotobaLeastSeen(pool, seenMap);
      } else {
        pool = orderKotobaEd2First(pool);
      }
    }

    state.kotobaFullPool = pool;
    state.kotobaFlippedMap = {};
    state.kotobaGridPage = 0;
    state.kotobaGridFilter = "all";
    state.kotobaHistory = [];
    state.kotobaFlipped = false;

    if (useTab === "kotoba") {
      state.kotobaDeck = pool;
    } else {
      const maxQ = activeMode === "recall"
        ? (state.kotobaRecallCount === "all" ? pool.length : sanitizeKotobaRecallCount(state.kotobaRecallCount))
        : clampKotobaQuizCount(state.kotobaQuizCount);
      if (activeMode !== "recall") state.kotobaQuizCount = maxQ;
      state.kotobaDeck = state.kotobaIsWrongRetry ? pool : pool.slice(0, Math.min(pool.length, maxQ));
    }

    if (useTab === "kquiz" && activeMode === "recall") {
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
    if (isFinal) state.kotobaDeck = finalDeck;

    state.kotobaIdx = 0;
    state.kotobaStreak = 0;
    state.kotobaSessionKnown = 0;
    state.kotobaSessionWrongIds = [];
    state.kotobaSessionTouchedIds = [];
    state.kotobaSessionCleanIds = [];
    state.kotobaRetryState = {};
    state.kotobaConsecutiveWrong = {};
    state.kotobaMcqPicked = null;
    state.kotobaMcqForKey = "";
    state.kotobaRoundNotice = null;
    state.kotobaNewRecallAch = [];
    resetMobKotobaRecallState();

    if (useTab === "kquiz" && state.kotobaDeck.length > 0 && (activeMode === "quiz" || activeMode === "final")) {
      prepareKotobaMcqOptions();
    }
    if (targetTab && state.tab !== targetTab) state.tab = targetTab;
    renderCurrentTab();
  }

  function recordKotobaWrongBank(cardId, ok) {
    const prof = activeProfile();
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
    if (total <= 0 || state.tab !== "kquiz") return;
    const prof = activeProfile();
    ensureProfileShapes(prof);
    const pct = Math.round((correct / total) * 100);
    const modeLabel = state.kquizMode === "recall" ? "Isian (Ketik)" : state.kquizMode === "final" ? "Kuis Akhir" : "ABCD";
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
    if (!state.kotobaIsWrongRetry && /^\d+$/.test(state.kotobaScope)) {
      const bab = Number(state.kotobaScope);
      if (state.kquizMode === "recall") {
        const beforeUnlocked = new Set(getMobRecallAchSummary(prof).unlockedIds);
        const prev = prof.kotoba.recallChapterScores[bab];
        prof.kotoba.recallChapterScores[bab] = {
          correct: !prev || pct >= prev.bestPct ? correct : prev.correct,
          total: !prev || pct >= prev.bestPct ? total : prev.total,
          bestPct: prev ? Math.max(prev.bestPct, pct) : pct,
          attempts: (prev && prev.attempts ? prev.attempts : 0) + 1
        };
        const afterAch = getMobRecallAchSummary(prof);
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
    persistProfile();
  }

  function markKotobaStatus(card, known, advanceQuiz, opts) {
    if (!card) return;
    const options = opts || {};
    const prof = activeProfile();
    ensureProfileShapes(prof);
    const isRecallMode = advanceQuiz && state.tab === "kquiz" && state.kquizMode === "recall";
    const mSet = new Set(prof.kotoba.masteredIds);
    const rMasterSet = new Set(prof.kotoba.recallMasteredIds);
    const rSet = new Set(prof.kotoba.reviewIds);
    prof.kotoba.totalPlayed += 1;

    const isFinal = isFinalKotobaActive();
    if (advanceQuiz && (state.kquizMode === "quiz" || state.kquizMode === "recall" || state.kquizMode === "final") && !card._retry && !state.kotobaIsWrongRetry) {
      if (!prof.kotoba.seenCounts || typeof prof.kotoba.seenCounts !== "object") prof.kotoba.seenCounts = { quiz: {}, recall: {}, final: {} };
      const modeKey = state.kquizMode;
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
    const dir = options.dir || getMobKotobaRecallDir(card);
    const hintUsed = !!options.hintUsed;
    const bridgeUsed = !!options.bridgeUsed;
    let retryEval = null;

    if (!isFinal && advanceQuiz && (state.kquizMode === "recall" || state.kquizMode === "quiz") && state.kotobaAutoRequeue) {
      const key = card.id;
      const record = state.kotobaRetryState[key] || createKotobaRetryRecord();
      retryEval = evaluateKotobaAttempt(record, {
        correct: known && !hintUsed && !bridgeUsed,
        usedHint: hintUsed,
        requiredCleanPasses: getMobKotobaRetryRequiredPasses(),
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
          requeued._bridgeNext = consec >= 2 && state.kquizMode === "recall";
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
        const beforeUnlocked = new Set(getMobRecallAchSummary(prof).unlockedIds);
        rMasterSet.add(card.id);
        prof.kotoba.recallMasteredIds = [...rMasterSet];
        prof.kotoba.recallTotalClean = (Number(prof.kotoba.recallTotalClean) || 0) + 1;
        state.kotobaStreak += 1;
        if (state.kotobaStreak > prof.kotoba.recallBestStreak) prof.kotoba.recallBestStreak = state.kotobaStreak;
        const afterAch = getMobRecallAchSummary(prof);
        const newly = afterAch.achievements.filter((a) => a.unlocked && !beforeUnlocked.has(a.id));
        if (newly.length > 0) {
          const existingIds = new Set((state.kotobaNewRecallAch || []).map((a) => a.id));
          state.kotobaNewRecallAch = [...(state.kotobaNewRecallAch || []), ...newly.filter((a) => !existingIds.has(a.id))];
        }
      } else {
        mSet.add(card.id);
        state.kotobaStreak += 1;
        if (state.kotobaStreak > prof.kotoba.bestStreak) prof.kotoba.bestStreak = state.kotobaStreak;
      }
      rSet.delete(card.id);
    } else {
      if (!isRecallMode) mSet.delete(card.id);
      rSet.add(card.id);
      state.kotobaStreak = 0;
    }
    if (advanceQuiz) {
      if (effectiveKnown) state.kotobaSessionKnown += 1;
      else if (!state.kotobaSessionWrongIds.includes(card.id)) state.kotobaSessionWrongIds.push(card.id);
      recordKotobaWrongBank(card.id, effectiveKnown);
      if (!state.kotobaSessionTouchedIds.includes(card.id)) state.kotobaSessionTouchedIds.push(card.id);
      if (effectiveKnown && !state.kotobaSessionCleanIds.includes(card.id)) state.kotobaSessionCleanIds.push(card.id);
    }
    prof.kotoba.masteredIds = [...mSet];
    prof.kotoba.recallMasteredIds = [...rMasterSet];
    prof.kotoba.reviewIds = [...rSet];
    persistProfile();
  }

  function getKotobaEmojiHtml(card, cls) {
    if (!card || !card.emoji || state.kotobaEmojiSize === "off") return "";
    const sz = state.kotobaEmojiSize === "large" ? "font-size:56px;" : "font-size:34px;";
    return `<div class="${cls || ""}" style="line-height:1.05; ${sz}" aria-hidden="true">${card.emoji}</div>`;
  }

  function setMobKotobaEmojiSize(next) {
    if (!["large", "normal", "off"].includes(next)) return;
    if (next !== "off") state.kotobaEmojiLastSize = next;
    state.kotobaEmojiSize = next;
    persistPrefs();
  }

  function toggleMobKotobaEmojiVisibility() {
    setMobKotobaEmojiSize(state.kotobaEmojiSize === "off" ? (state.kotobaEmojiLastSize || "large") : "off");
  }

  function getMobKotobaPromptEmojiHtml(card, qKind) {
    const show = shouldShowKotobaPromptEmoji({
      hasEmoji: Boolean(card && card.emoji),
      emojiSize: state.kotobaEmojiSize,
      mode: state.kquizMode,
      dir: state.kotobaDir,
      qKind,
      emojiOnId2Jp: state.kotobaQuizEmojiOnId2Jp
    });
    return show ? getKotobaEmojiHtml(card) : "";
  }

  function getMobKotobaRecallDir(card) {
    if (card && (card._recallDir === "id2jp" || card._recallDir === "jp2id")) return card._recallDir;
    return sanitizeKotobaRecallDir(state.kotobaRecallDir);
  }

  function isMobKotobaRecallAnswerCorrect(raw, card, dir) {
    return isKotobaRecallAnswerCorrect(raw, card, dir);
  }

  function resetMobKotobaRecallState() {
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

  function finalizeMobKotobaRecallAnswer(correct, opts) {
    if (state.kotobaRecallAnswered) return;
    const card = state.kotobaDeck[state.kotobaIdx];
    if (!card) return;
    const options = opts || {};
    state.kotobaRecallAnswered = true;
    state.kotobaRecallOk = !!correct;
    state.kotobaRecallBridgeUsed = !!options.bridge;
    if (state.kotobaRecallBridgeUsed) state.kotobaRecallHintUsed = false;
    const needsCopyLock = !isFinalKotobaActive()
      && state.kquizMode === "recall"
      && state.kotobaRecallCopyLock
      && !correct
      && !options.bridge;
    state.kotobaRecallCopyLockPending = needsCopyLock;
    state.kotobaRecallCopyLockInput = "";
    state.kotobaRecallCopyLockOk = false;
    if (state.kotobaAutoAudio && card) speakText(card.kana);
  }

  function submitMobKotobaRecallCopy(raw) {
    if (!state.kotobaRecallCopyLockPending) return;
    const card = state.kotobaDeck[state.kotobaIdx];
    if (!card) return;
    const dir = getMobKotobaRecallDir(card);
    const typed = String(raw || "").trim();
    if (!typed) return;
    const ok = dir === "jp2id" ? isKotobaMeaningMatch(typed, card) : isMobKotobaRecallAnswerCorrect(typed, card, dir);
    state.kotobaRecallCopyLockInput = typed;
    state.kotobaRecallCopyLockOk = ok;
    if (ok) state.kotobaRecallCopyLockPending = false;
  }

  function getMobKotobaRetryRequiredPasses() {
    return state.kquizMode === "recall" ? 2 : 1;
  }

  function renderKotobaDeckHeader(isQuizTab) {
    const prof = activeProfile();
    const allowEd1 = !(isQuizTab && state.kquizMode === "final") && Boolean(state.showEd1Archive);
    const activeAll = allowEd1 ? ALL_KOTOBA : ALL_KOTOBA.filter(isKotobaEd2);
    const isSingleBab = /^\d+$/.test(state.kotobaScope);
    const curBabNum = isSingleBab ? Number(state.kotobaScope) : null;
    const savedWrongForScope = prof.kotoba.wrongIdsByScope[state.kotobaScope] || [];
    const activeBatch = getActiveKotobaBatchSize(state.kotobaScope);
    const settingsOpen = isQuizTab ? state.kquizSettingsOpen : state.kotobaMemSettingsOpen;
    const isRecallModeHeader = isQuizTab && state.kquizMode === "recall";
    const mSet = new Set(isRecallModeHeader ? prof.kotoba.recallMasteredIds : prof.kotoba.masteredIds);
    const rSet = new Set(prof.kotoba.reviewIds);
    const scopeRawWords = state.kotobaScope === "all"
      ? activeAll
      : state.kotobaScope === "review"
      ? activeAll.filter((w) => rSet.has(w.id))
      : /^\d+-\d+$/.test(state.kotobaScope)
      ? (() => { const [a, b] = state.kotobaScope.split("-").map(Number); return activeAll.filter((w) => w.bab >= a && w.bab <= b); })()
      : (KOTOBA_DATA[curBabNum || 1] || []).filter((w) => allowEd1 || isKotobaEd2(w));
    const poolCounts = typeof filterKotobaPool === "function"
      ? filterKotobaPool(scopeRawWords, state.kotobaPoolFilter, mSet, rSet).counts
      : { all: scopeRawWords.length, unmastered: 0, review: 0 };
    const scopeShort = isSingleBab ? `Bab ${curBabNum}` : state.kotobaScope === "all" ? "Semua" : `Bab ${state.kotobaScope}`;
    const seenInfo = isQuizTab && (state.kquizMode === "quiz" || state.kquizMode === "recall" || state.kquizMode === "final")
      ? summarizeKotobaSeen((state.kotobaFullPool && state.kotobaFullPool.length > 0 ? state.kotobaFullPool : scopeRawWords), (prof.kotoba.seenCounts && prof.kotoba.seenCounts[state.kquizMode]) || {})
      : null;

    const scopeOptions = [
      `<option value="all" ${state.kotobaScope === "all" ? "selected" : ""}>Semua Bab 1–25 (${activeAll.length} kata)</option>`,
      `<option value="1-5" ${state.kotobaScope === "1-5" ? "selected" : ""}>Bab 1–5 (Dasar)</option>`,
      `<option value="6-10" ${state.kotobaScope === "6-10" ? "selected" : ""}>Bab 6–10 (Aksi &amp; Sifat)</option>`,
      `<option value="11-15" ${state.kotobaScope === "11-15" ? "selected" : ""}>Bab 11–15 (Bentuk-て)</option>`,
      `<option value="16-20" ${state.kotobaScope === "16-20" ? "selected" : ""}>Bab 16–20 (-Nai &amp; Biasa)</option>`,
      `<option value="21-25" ${state.kotobaScope === "21-25" ? "selected" : ""}>Bab 21–25 (Majemuk)</option>`,
      `<option value="review" ${state.kotobaScope === "review" ? "selected" : ""}>🔁 Belum Hafal (${prof.kotoba.reviewIds.length} kata)</option>`,
      ...Array.from({ length: 25 }, (_, i) => i + 1).map((b) => {
        const len = (KOTOBA_DATA[b] || []).filter((w) => allowEd1 || isKotobaEd2(w)).length;
        const sc = isRecallModeHeader ? prof.kotoba.recallChapterScores[b] : prof.kotoba.chapterScores[b];
        return `<option value="${b}" ${state.kotobaScope === String(b) ? "selected" : ""}>Bab ${b} (${len} kata${sc ? ` · ${isRecallModeHeader ? "✍️ " : ""}${sc.bestPct}%` : ""})</option>`;
      })
    ].join("");

    const modeButtonsHtml = isQuizTab
      ? `
        <div class="m-mode-rail" role="tablist" aria-label="Mode Kuis Kotoba">
          <button type="button" class="m-mode-btn ${state.kquizMode === "quiz" ? "is-active" : ""}" data-kqmode="quiz">⚡ Kuis (1–50)</button>
          <button type="button" class="m-mode-btn ${state.kquizMode === "recall" ? "is-active" : ""}" data-kqmode="recall">✍️ Tes Ketik</button>
          <button type="button" class="m-mode-btn ${state.kquizMode === "final" ? "is-active" : ""}" data-kqmode="final">🏆 Tes Akhir${isSingleBab ? ` B${curBabNum}` : " Ktb"}</button>
        </div>
      `
      : `
        <div class="m-mode-rail" role="tablist" aria-label="Mode Hafalan Kotoba">
          <button type="button" class="m-mode-btn ${state.kotobaMemMode === "swipe" ? "is-active" : ""}" data-kmode="swipe">👆 Swipe</button>
          <button type="button" class="m-mode-btn ${state.kotobaMemMode === "table" ? "is-active" : ""}" data-kmode="table">📋 Tabel</button>
          <button type="button" class="m-mode-btn ${state.kotobaMemMode === "flip" ? "is-active" : ""}" data-kmode="flip">🃏 Flip Kartu</button>
        </div>
      `;

    const settingsBodyHtml = settingsOpen
      ? `
        <div class="m-settings-grid">
          <div class="m-setting-group">
            <span class="m-setting-label">Emot Visual (Kata Konkret)</span>
            <div class="m-chip-row">
              <button type="button" class="m-chip ${state.kotobaEmojiSize === "large" ? "is-active" : ""}" data-kemoji="large">Gede (Biar Hafal!)</button>
              <button type="button" class="m-chip ${state.kotobaEmojiSize === "normal" ? "is-active" : ""}" data-kemoji="normal">Normal</button>
              <button type="button" class="m-chip ${state.kotobaEmojiSize === "off" ? "is-active" : ""}" data-kemoji="off">OFF</button>
            </div>
          </div>
          <div class="m-setting-group">
            <span class="m-setting-label">Setingan Romaji di Kotoba</span>
            <div class="m-chip-row">
              <button type="button" class="m-chip ${state.kotobaRomajiMode === "on" ? "is-active" : ""}" data-krom="on">Romaji: ON</button>
              <button type="button" class="m-chip ${state.kotobaRomajiMode === "back" ? "is-active" : ""}" data-krom="back">Intip di Jawaban</button>
              <button type="button" class="m-chip ${state.kotobaRomajiMode === "off" ? "is-active" : ""}" data-krom="off">OFF (Murni Kana)</button>
            </div>
          </div>
          ${isQuizTab ? `
            <div class="m-setting-group">
              ${state.kquizMode === "recall" ? `
                <span class="m-setting-label">Jumlah Soal Isian (Custom)</span>
                <div class="m-chip-row">
                  ${[5, 10, 20, 30, 50].map((n) => `<button type="button" class="m-chip ${state.kotobaRecallCount === n ? "is-active" : ""}" data-krecall-count="${n}">${n}</button>`).join("")}
                  <button type="button" class="m-chip ${state.kotobaRecallCount === "all" ? "is-active" : ""}" data-krecall-count="all">🗂️ Semua</button>
                  <input type="number" min="1" max="50" id="mInpKotobaRecallCount" class="m-count-input" value="${state.kotobaRecallCount === "all" ? "" : state.kotobaRecallCount}" placeholder="Semua" aria-label="Jumlah soal isian custom">
                </div>
              ` : `
                <span class="m-setting-label">Jumlah Soal Kuis (Maks 50)</span>
                <div class="m-chip-row">
                  ${[10, 20, 30, 50].map((n) => `<button type="button" class="m-chip ${state.kotobaQuizCount === n ? "is-active" : ""}" data-kcount="${n}">${n}</button>`).join("")}
                  <input type="number" min="1" max="50" id="mInpKotobaCount" class="m-count-input" value="${state.kotobaQuizCount}" aria-label="Jumlah soal kuis">
                </div>
              `}
            </div>
            <div class="m-setting-group">
              <span class="m-setting-label">${state.kquizMode === "recall" ? "Arah Tes Hafalan Ketik" : "Arah Uji &amp; Audio"}</span>
              <div class="m-chip-row">
                ${state.kquizMode === "recall" ? `
                  <button type="button" class="m-chip ${state.kotobaRecallDir === "id2jp" ? "is-active" : ""}" data-krecall-dir="id2jp">🇮🇩→🇯🇵</button>
                  <button type="button" class="m-chip ${state.kotobaRecallDir === "jp2id" ? "is-active" : ""}" data-krecall-dir="jp2id">🇯🇵→🇮🇩</button>
                  <button type="button" class="m-chip ${state.kotobaRecallDir === "mixed" ? "is-active" : ""}" data-krecall-dir="mixed">🔀 Campur</button>
                ` : `
                  <button type="button" class="m-chip ${state.kotobaDir === "jp2id" ? "is-active" : ""}" data-kdir="jp2id">🇯🇵→🇮🇩</button>
                  <button type="button" class="m-chip ${state.kotobaDir === "id2jp" ? "is-active" : ""}" data-kdir="id2jp">🇮🇩→🇯🇵</button>
                  <button type="button" class="m-chip ${state.kotobaDir === "emoji" ? "is-active" : ""}" data-kdir="emoji">😀 Tebak Emot</button>
                `}
                ${state.kquizMode === "quiz" ? `
                  <button type="button" class="m-chip ${state.kotobaQuizEmojiOnId2Jp ? "is-active" : ""}" id="btnMobQuizEmojiId2Jp" title="Tampilkan emot visual saat soal arah 🇮🇩→🇯🇵">🖼️ Gambar 🇮🇩→🇯🇵: ${state.kotobaQuizEmojiOnId2Jp ? "ON" : "OFF"}</button>
                  <button type="button" class="m-chip ${state.kotobaAutoRequeue ? "is-active" : ""}" id="btnMobAutoRequeue">🔁 Auto-Retry: ${state.kotobaAutoRequeue ? "ON" : "OFF"}</button>
                ` : ""}
                <button type="button" class="m-chip ${state.kotobaAutoAudio ? "is-active" : ""}" id="btnMobAutoAudio">🔊 Auto: ${state.kotobaAutoAudio ? "ON" : "OFF"}</button>
              </div>
            </div>
            ${(state.kquizMode === "quiz" || state.kquizMode === "recall" || state.kquizMode === "final") && seenInfo ? `
              <div class="m-setting-group">
                <span class="m-setting-label">🔁 Ronde ${seenInfo.round} · Sudah keluar ${seenInfo.seenInRound}/${seenInfo.total} · Sisa ${seenInfo.remainingInRound} (belum pernah: ${seenInfo.unseenCount})</span>
                <div class="m-chip-row">
                  <button type="button" class="m-chip ${state.kotobaPreferRare ? "is-active" : ""}" id="btnMobPreferRare">🎯 Jarang Keluar: ${state.kotobaPreferRare ? "ON" : "OFF"}</button>
                  ${seenInfo.totalSeen > 0 ? `<button type="button" class="m-chip" id="btnMobResetSeen">🔄 Reset Riwayat</button>` : ""}
                </div>
              </div>
            ` : ""}
            ${state.kquizMode === "recall" ? `
              <div class="m-setting-group">
                <span class="m-setting-label">Pendamping Hafalan Ketik</span>
                <div class="m-chip-row">
                  <button type="button" class="m-chip ${state.kotobaAutoRequeue ? "is-active" : ""}" id="btnMobAutoRequeue">🔁 Auto-Retry: ${state.kotobaAutoRequeue ? "ON" : "OFF"}</button>
                  <button type="button" class="m-chip ${state.kotobaRecallCopyLock ? "is-active" : ""}" id="btnMobRecallCopyLock">🔒 Copy-Lock: ${state.kotobaRecallCopyLock ? "ON" : "OFF"}</button>
                  <button type="button" class="m-chip ${state.kotobaRecallAutoKana ? "is-active" : ""}" id="btnMobRecallAutoKana">⌨️ Auto-Kana: ${state.kotobaRecallAutoKana ? "ON" : "OFF"}</button>
                </div>
              </div>
            ` : ""}
          ` : `
            <div class="m-setting-group">
              <span class="m-setting-label">Arah Flip, Audio, &amp; Arsip</span>
              <div class="m-chip-row">
                <button type="button" class="m-chip ${state.kotobaDir !== "id2jp" ? "is-active" : ""}" data-kdir="jp2id">🇯🇵 Depan</button>
                <button type="button" class="m-chip ${state.kotobaDir === "id2jp" ? "is-active" : ""}" data-kdir="id2jp">🇮🇩 Depan</button>
                <button type="button" class="m-chip ${state.kotobaAutoAudio ? "is-active" : ""}" id="btnMobAutoAudio">🔊 Auto: ${state.kotobaAutoAudio ? "ON" : "OFF"}</button>
                <button type="button" class="m-chip ${state.showEd1Archive ? "is-active" : ""}" id="btnMobToggleEd1">📚 Arsip Ed. 1: ${state.showEd1Archive ? "ON" : "OFF"}</button>
              </div>
            </div>
            <div class="m-setting-group">
              <span class="m-setting-label">Tampil Kartu (${isSingleBab ? `Bab ${curBabNum}` : "Dek Ini"}) &amp; Reset</span>
              <div class="m-chip-row">
                ${[["5", "🎯 5 Fokus"], ["10", "10 Kartu"], ["15", "15 Kartu"], ["all", "🗂️ Semua"]].map(([v, l]) => `
                  <button type="button" class="m-chip ${activeBatch === v ? "is-active" : ""}" data-kbatch="${v}">${l}</button>
                `).join("")}
                <button type="button" class="m-chip is-warn" id="btnMobResetDeck">🔄 Reset Hafal Dek Ini</button>
              </div>
            </div>
          `}
        </div>
      `
      : "";

    return `
      <section class="m-controls-card">
        <div class="m-deck-row">
          <select class="m-select" id="mSelKotobaScope" aria-label="Pilih Dek Bab">${scopeOptions}</select>
          <button type="button" class="m-btn-soft" id="btnMobReshuffle" style="min-height:38px; padding:6px 10px;">🔀 Acak</button>
          <button type="button" class="m-btn-soft ${settingsOpen ? "is-active" : ""}" id="btnToggleKotobaSettings" style="min-height:38px; padding:6px 10px;">⚙️ Setingan</button>
        </div>
        ${savedWrongForScope.length > 0 ? `
          <div class="m-deck-row">
            <button type="button" class="m-chip is-warn" id="btnMobWrongSaved">🔁 Salah Tersimpan (${savedWrongForScope.length})</button>
          </div>
        ` : ""}
        ${renderBabRailHtml(state.kotobaScope, "kbab", "kotoba")}
        ${state.kotobaScope !== "review" ? `
          <div class="m-chip-row" aria-label="Filter Hafalan Per Bab">
            <button type="button" class="m-chip ${state.kotobaPoolFilter === "all" ? "is-active" : ""}" data-kpool="all">Semua (${poolCounts.all})</button>
            <button type="button" class="m-chip ${state.kotobaPoolFilter === "unmastered" ? "is-active" : ""}" data-kpool="unmastered">🎯 Belum Hafal (${poolCounts.unmastered})</button>
            <button type="button" class="m-chip ${state.kotobaPoolFilter === "review" ? "is-active" : ""}" data-kpool="review">🔁 Ulang (${poolCounts.review})</button>
          </div>
        ` : ""}
        ${modeButtonsHtml}
        ${isQuizTab && state.kquizMode === "final" ? `<div class="m-desktop-note">🏆 <strong>Tes Akhir Kotoba Edisi 2:</strong> Menguji kosakata aktif Edisi 2 saja (Arsip Ed. 1 otomatis dikecualikan).</div>` : ""}
        ${settingsBodyHtml}
      </section>
    `;
  }

  function wireKotobaDeckHeader(app, isQuizTab) {
    const prof = activeProfile();
    const targetMode = getActiveKotobaMode();
    const savedWrongForScope = prof.kotoba.wrongIdsByScope[state.kotobaScope] || [];

    const selScope = document.getElementById("mSelKotobaScope");
    if (selScope) selScope.addEventListener("change", () => startKotobaSession(selScope.value, targetMode, null, isQuizTab ? "kquiz" : "kotoba"));
    const btnReshuffle = document.getElementById("btnMobReshuffle");
    if (btnReshuffle) btnReshuffle.addEventListener("click", () => startKotobaSession(state.kotobaScope, targetMode, null, isQuizTab ? "kquiz" : "kotoba"));
    const btnToggleSet = document.getElementById("btnToggleKotobaSettings");
    if (btnToggleSet) {
      btnToggleSet.addEventListener("click", () => {
        if (isQuizTab) state.kquizSettingsOpen = !state.kquizSettingsOpen;
        else state.kotobaMemSettingsOpen = !state.kotobaMemSettingsOpen;
        renderCurrentTab();
      });
    }
    const btnWrongSaved = document.getElementById("btnMobWrongSaved");
    if (btnWrongSaved) {
      btnWrongSaved.addEventListener("click", () => {
        const qMode = isQuizTab ? state.kquizMode : "final";
        startKotobaSession(state.kotobaScope, qMode, savedWrongForScope, "kquiz");
      });
    }

    app.querySelectorAll("[data-kbab]").forEach((b) => b.addEventListener("click", () => startKotobaSession(b.dataset.kbab, targetMode, null, isQuizTab ? "kquiz" : "kotoba")));
    app.querySelectorAll("[data-kpool]").forEach((b) => b.addEventListener("click", () => {
      state.kotobaPoolFilter = sanitizeKotobaPoolFilter(b.dataset.kpool);
      startKotobaSession(state.kotobaScope, targetMode, null, isQuizTab ? "kquiz" : "kotoba");
    }));
    app.querySelectorAll("[data-kmode]").forEach((b) => b.addEventListener("click", () => startKotobaSession(state.kotobaScope, b.dataset.kmode, null, "kotoba")));
    app.querySelectorAll("[data-kqmode]").forEach((b) => b.addEventListener("click", () => startKotobaSession(state.kotobaScope, b.dataset.kqmode, null, "kquiz")));
    app.querySelectorAll("[data-kemoji]").forEach((b) => b.addEventListener("click", () => { setMobKotobaEmojiSize(b.dataset.kemoji); renderCurrentTab(); }));
    app.querySelectorAll("[data-krom]").forEach((b) => b.addEventListener("click", () => { state.kotobaRomajiMode = b.dataset.krom; persistPrefs(); renderCurrentTab(); }));
    app.querySelectorAll("[data-kcount]").forEach((b) => b.addEventListener("click", () => {
      state.kotobaQuizCount = clampKotobaQuizCount(b.dataset.kcount);
      persistPrefs();
      startKotobaSession(state.kotobaScope, targetMode, null, isQuizTab ? "kquiz" : "kotoba");
    }));
    const inpCnt = document.getElementById("mInpKotobaCount");
    if (inpCnt) {
      inpCnt.addEventListener("change", () => {
        state.kotobaQuizCount = clampKotobaQuizCount(inpCnt.value);
        persistPrefs();
        startKotobaSession(state.kotobaScope, targetMode, null, isQuizTab ? "kquiz" : "kotoba");
      });
    }
    app.querySelectorAll("[data-kdir]").forEach((b) => b.addEventListener("click", () => {
      state.kotobaDir = b.dataset.kdir;
      startKotobaSession(state.kotobaScope, targetMode, null, isQuizTab ? "kquiz" : "kotoba");
    }));
    app.querySelectorAll("[data-krecall-dir]").forEach((b) => b.addEventListener("click", () => {
      state.kotobaRecallDir = sanitizeKotobaRecallDir(b.dataset.krecallDir);
      persistPrefs();
      startKotobaSession(state.kotobaScope, "recall", null, "kquiz");
    }));
    app.querySelectorAll("[data-krecall-count]").forEach((b) => b.addEventListener("click", () => {
      state.kotobaRecallCount = sanitizeKotobaRecallCount(b.dataset.krecallCount);
      persistPrefs();
      startKotobaSession(state.kotobaScope, "recall", null, "kquiz");
    }));
    const inpRecCnt = document.getElementById("mInpKotobaRecallCount");
    if (inpRecCnt) {
      inpRecCnt.addEventListener("change", () => {
        state.kotobaRecallCount = sanitizeKotobaRecallCount(inpRecCnt.value);
        persistPrefs();
        startKotobaSession(state.kotobaScope, "recall", null, "kquiz");
      });
    }
    const btnPreferRareMob = document.getElementById("btnMobPreferRare");
    if (btnPreferRareMob) {
      btnPreferRareMob.addEventListener("click", () => {
        state.kotobaPreferRare = !state.kotobaPreferRare;
        persistPrefs();
        startKotobaSession(state.kotobaScope, targetMode, null, "kquiz");
      });
    }
    const btnResetSeenMob = document.getElementById("btnMobResetSeen");
    if (btnResetSeenMob) {
      btnResetSeenMob.addEventListener("click", () => {
        ensureProfileShapes(prof);
        const modeKey = state.kquizMode;
        if (modeKey === "quiz" || modeKey === "recall" || modeKey === "final") {
          const seenMap = prof.kotoba.seenCounts[modeKey] || {};
          (state.kotobaFullPool || []).forEach((w) => {
            if (w && w.id) delete seenMap[w.id];
          });
          state.kotobaRoundNotice = null;
          persistProfile();
          startKotobaSession(state.kotobaScope, modeKey, null, "kquiz");
        }
      });
    }
    const btnAutoRetryMob = document.getElementById("btnMobAutoRequeue");
    if (btnAutoRetryMob) btnAutoRetryMob.addEventListener("click", () => { state.kotobaAutoRequeue = !state.kotobaAutoRequeue; persistPrefs(); renderCurrentTab(); });
    const btnCopyLockMob = document.getElementById("btnMobRecallCopyLock");
    if (btnCopyLockMob) btnCopyLockMob.addEventListener("click", () => { state.kotobaRecallCopyLock = !state.kotobaRecallCopyLock; persistPrefs(); renderCurrentTab(); });
    const btnAutoKanaMob = document.getElementById("btnMobRecallAutoKana");
    if (btnAutoKanaMob) btnAutoKanaMob.addEventListener("click", () => { state.kotobaRecallAutoKana = !state.kotobaRecallAutoKana; persistPrefs(); renderCurrentTab(); });
    const btnAuto = document.getElementById("btnMobAutoAudio");
    if (btnAuto) btnAuto.addEventListener("click", () => { state.kotobaAutoAudio = !state.kotobaAutoAudio; persistPrefs(); renderCurrentTab(); });
    const btnMobQuizEmojiId2Jp = document.getElementById("btnMobQuizEmojiId2Jp");
    if (btnMobQuizEmojiId2Jp) btnMobQuizEmojiId2Jp.addEventListener("click", () => { state.kotobaQuizEmojiOnId2Jp = !state.kotobaQuizEmojiOnId2Jp; persistPrefs(); renderCurrentTab(); });
    const btnEd1 = document.getElementById("btnMobToggleEd1");
    if (btnEd1) btnEd1.addEventListener("click", () => {
      state.showEd1Archive = !state.showEd1Archive;
      persistPrefs();
      startKotobaSession(state.kotobaScope, targetMode, null, isQuizTab ? "kquiz" : "kotoba");
    });
    app.querySelectorAll("[data-kbatch]").forEach((b) => b.addEventListener("click", () => {
      state.kotobaBatchByScope[state.kotobaScope] = sanitizeKotobaBatchSize(b.dataset.kbatch);
      state.kotobaGridPage = 0;
      persistPrefs();
      renderCurrentTab();
    }));
    const btnResetDeck = document.getElementById("btnMobResetDeck");
    if (btnResetDeck) {
      btnResetDeck.addEventListener("click", () => {
        const ids = new Set((state.kotobaFullPool || []).map((w) => w.id));
        prof.kotoba.masteredIds = prof.kotoba.masteredIds.filter((id) => !ids.has(id));
        prof.kotoba.reviewIds = prof.kotoba.reviewIds.filter((id) => !ids.has(id));
        persistProfile();
        startKotobaSession(state.kotobaScope, targetMode, null, isQuizTab ? "kquiz" : "kotoba");
      });
    }
  }

  // ===== TAB 1: KOTOBA HAFALAN (SWIPE · TABEL · FLIP KARTU) =====
  function renderKotobaTab(app) {
    const prof = activeProfile();
    const mSet = new Set(prof.kotoba.masteredIds);
    const rSet = new Set(prof.kotoba.reviewIds);
    const activeBatch = getActiveKotobaBatchSize(state.kotobaScope);
    const showFrontRomaji = state.showRomaji && state.kotobaRomajiMode === "on";
    const showBackRomaji = state.showRomaji && state.kotobaRomajiMode !== "off";
    const controlsHtml = renderKotobaDeckHeader(false);
    let stageHtml = "";

    if (state.kotobaMemMode === "table") {
      const qRaw = state.kotobaSearch.trim();
      const baseAll = orderKotobaEd2First(state.showEd1Archive ? ALL_KOTOBA : ALL_KOTOBA.filter(isKotobaEd2));
      let ordered = state.kotobaScope === "all"
        ? ALL_KOTOBA
        : state.kotobaScope === "review"
        ? ALL_KOTOBA.filter((w) => rSet.has(w.id))
        : /^\d+-\d+$/.test(state.kotobaScope)
        ? (() => { const [a, b] = state.kotobaScope.split("-").map(Number); return ALL_KOTOBA.filter((w) => w.bab >= a && w.bab <= b); })()
        : (KOTOBA_DATA[Number(state.kotobaScope) || 1] || []);
      ordered = orderKotobaEd2First(state.showEd1Archive ? ordered : ordered.filter(isKotobaEd2));
      if (state.kotobaScope !== "review" && typeof filterKotobaPool === "function") {
        ordered = filterKotobaPool(ordered, state.kotobaPoolFilter, mSet, rSet).filtered;
      }
      const searchSource = (state.kotobaSearchGlobal && qRaw) ? baseAll : ordered;
      const filtered = qRaw
        ? (typeof searchGlobalKotoba === "function"
            ? searchGlobalKotoba(searchSource, qRaw, { dir: state.kotobaSearchDir, limit: 0 }).results
            : searchSource.filter((w) =>
                w.kana.toLowerCase().includes(qRaw.toLowerCase()) || (w.kanji || "").toLowerCase().includes(qRaw.toLowerCase()) ||
                w.romaji.toLowerCase().includes(qRaw.toLowerCase()) || w.arti.toLowerCase().includes(qRaw.toLowerCase())
              ))
        : ordered;
      const crossBabHits = (filtered.length === 0 && qRaw && !state.kotobaSearchGlobal && state.kotobaScope !== "all" && typeof searchGlobalKotoba === "function")
        ? searchGlobalKotoba(baseAll, qRaw, { dir: state.kotobaSearchDir, limit: 0 }).total
        : 0;
      const ed2Rows = filtered.filter(isKotobaEd2);
      const ed1Rows = state.showEd1Archive ? filtered.filter((w) => !isKotobaEd2(w)) : [];
      const rowHtml = (w, isEd1) => {
        const known = mSet.has(w.id);
        const masked = state.kotobaMaskArti && !state.kotobaRevealedRowIds[w.id];
        const isFocus = state.kotobaFocusId && state.kotobaFocusId === w.id;
        return `
          <div class="m-book-row ${known ? "is-mastered" : ""} ${isEd1 ? "is-ed1-row" : ""} ${isFocus ? "is-search-highlight" : ""}" data-brow="${esc(w.id)}">
            <div class="m-book-main">
              <div class="m-book-jp">
                ${w.emoji && state.kotobaEmojiSize !== "off" ? `<span aria-hidden="true">${w.emoji}</span>` : ""}
                <span>${esc(w.kana)}</span>
                ${w.kanji ? `<span class="m-book-kanji">(${esc(w.kanji)})</span>` : ""}
                ${(state.kotobaSearchGlobal || state.kotobaScope === "all" || /^\d+-\d+$/.test(state.kotobaScope) || state.kotobaScope === "review") ? `<span class="m-gkb-badge m-gkb-minna">Bab ${w.bab}</span>` : ""}
                ${mKotobaEdBadge(w)}
              </div>
              ${showBackRomaji ? `<div class="m-book-romaji m-romaji">${esc(w.romaji)}</div>` : ""}
              <div class="m-book-arti ${masked ? "is-masked" : ""}">${esc(w.arti)}</div>
            </div>
            <div class="m-book-actions">
              <button type="button" class="m-tts-btn" data-mspeak="${esc(w.kana)}" aria-label="Putar audio">🔊</button>
              <button type="button" class="m-know-chip ${known ? "is-on" : ""}" data-bknow="${esc(w.id)}" aria-label="Tandai hafal">${known ? "✓" : "○"}</button>
            </div>
          </div>
        `;
      };
      stageHtml = `
        <div class="m-hud-row">
          <span>Edisi 2: ${ed2Rows.length}${ed1Rows.length ? ` · Arsip Ed. 1: ${ed1Rows.length}` : ""} kata</span>
          <span>Hafal: ${ordered.filter((w) => mSet.has(w.id)).length}/${ordered.length}</span>
        </div>
        <div class="m-table-tools">
          <input type="search" class="m-search" id="mKotobaSearch" value="${esc(state.kotobaSearch)}" placeholder="🔍 Cari kana / kanji / romaji / arti...">
          <button type="button" class="m-btn-soft" id="btnToggleMaskArti">${state.kotobaMaskArti ? "👁️ Buka Arti" : "🙈 Tutup Arti"}</button>
          <button type="button" class="m-btn-soft" id="btnMobToggleKotobaEmoji">${state.kotobaEmojiSize === "off" ? "🖼️ Gambar" : "🙈 Gambar"}</button>
        </div>
        <div class="m-chip-row m-search-tool-row">
          <button type="button" class="m-chip ${state.kotobaSearchGlobal ? "is-active" : ""}" id="btnMobKotobaGlobal" aria-pressed="${state.kotobaSearchGlobal}">🌐 Semua Bab</button>
          <button type="button" class="m-chip ${state.kotobaSearchDir === "all" ? "is-active" : ""}" data-mksearch-dir="all">Semua</button>
          <button type="button" class="m-chip ${state.kotobaSearchDir === "jp-id" ? "is-active" : ""}" data-mksearch-dir="jp-id">JP → ID</button>
          <button type="button" class="m-chip ${state.kotobaSearchDir === "id-jp" ? "is-active" : ""}" data-mksearch-dir="id-jp">ID → JP</button>
        </div>
        <div class="m-book-list">
          ${ed2Rows.map((w) => rowHtml(w, false)).join("")}
          ${ed1Rows.length > 0 ? `<div class="m-archive-divider">📚 Arsip &amp; Referensi · Edisi 1 (${ed1Rows.length} kata — tidak masuk Tes Akhir)</div>` : ""}
          ${ed1Rows.map((w) => rowHtml(w, true)).join("")}
          ${ed2Rows.length === 0 && ed1Rows.length === 0 ? `<div class="m-result-card"><p>Tidak ada kosakata cocok.</p>${crossBabHits > 0 ? `<button type="button" class="m-btn-primary" id="btnMobEnableGlobalSearch">🌐 Tampilkan ${crossBabHits} Hasil Lintas Bab</button>` : ""}</div>` : ""}
        </div>
      `;
    } else if (state.kotobaMemMode === "flip") {
      const pool = state.kotobaFullPool || [];
      const masteredHere = pool.filter((w) => mSet.has(w.id)).length;
      const qRaw = state.kotobaSearch.trim();
      const baseAll = orderKotobaEd2First(state.showEd1Archive ? ALL_KOTOBA : ALL_KOTOBA.filter(isKotobaEd2));
      const searchBase = (state.kotobaSearchGlobal && qRaw) ? baseAll : pool;
      const searched = qRaw
        ? (typeof searchGlobalKotoba === "function"
            ? searchGlobalKotoba(searchBase, qRaw, { dir: state.kotobaSearchDir, limit: 0 }).results
            : searchBase.filter((w) => `${w.kana} ${w.kanji || ""} ${w.romaji} ${w.arti}`.toLowerCase().includes(qRaw.toLowerCase())))
        : searchBase;
      const filtered = searched.filter((w) => {
        if (state.kotobaGridFilter === "unmastered" && mSet.has(w.id)) return false;
        if (state.kotobaGridFilter === "mastered" && !mSet.has(w.id)) return false;
        return true;
      });
      const crossBabHits = (filtered.length === 0 && qRaw && !state.kotobaSearchGlobal && state.kotobaScope !== "all" && typeof searchGlobalKotoba === "function")
        ? searchGlobalKotoba(baseAll, qRaw, { dir: state.kotobaSearchDir, limit: 0 }).total
        : 0;
      const perPage = activeBatch === "all" ? Math.max(1, Math.min(filtered.length, 60)) : Math.max(5, Number(activeBatch) || 5);
      const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
      const page = Math.max(0, Math.min(totalPages - 1, state.kotobaGridPage || 0));
      state.kotobaGridPage = page;
      const visible = filtered.slice(page * perPage, page * perPage + perPage);
      const frontIsJp = state.kotobaDir !== "id2jp";

      stageHtml = `
        <div class="m-hud-row">
          <span id="mKotobaFlipBadge">Hafal: ${masteredHere}/${pool.length} kata · Tampil: ${visible.length} kartu</span>
          <span>🔥 Streak: ${state.kotobaStreak}</span>
        </div>
        <div class="m-progress-track"><div class="m-progress-fill" style="width:${pool.length ? Math.round((masteredHere / pool.length) * 100) : 0}%"></div></div>
        <div class="m-chip-row">
          <button type="button" class="m-chip" id="btnMobFlipOpenAll">👀 Buka Semua</button>
          <button type="button" class="m-chip" id="btnMobFlipCloseAll">🙈 Tutup Semua</button>
          <button type="button" class="m-chip ${state.kotobaEmojiSize === "off" ? "" : "is-active"}" id="btnMobFlipEmoji">${state.kotobaEmojiSize === "off" ? "🖼️ Gambar" : "🙈 Gambar"}</button>
          <button type="button" class="m-chip ${state.kotobaGridFilter === "all" ? "is-active" : ""}" data-kgridfilter="all">Semua</button>
          <button type="button" class="m-chip ${state.kotobaGridFilter === "unmastered" ? "is-active" : ""}" data-kgridfilter="unmastered">Belum Hafal</button>
          <button type="button" class="m-chip ${state.kotobaGridFilter === "mastered" ? "is-active" : ""}" data-kgridfilter="mastered">Sudah Hafal</button>
        </div>
        <input type="search" class="m-search" id="mKotobaSearch" value="${esc(state.kotobaSearch)}" placeholder="🔍 Cari kana / kanji / romaji / arti...">
        <div class="m-chip-row m-search-tool-row">
          <button type="button" class="m-chip ${state.kotobaSearchGlobal ? "is-active" : ""}" id="btnMobKotobaGlobal" aria-pressed="${state.kotobaSearchGlobal}">🌐 Semua Bab</button>
          <button type="button" class="m-chip ${state.kotobaSearchDir === "all" ? "is-active" : ""}" data-mksearch-dir="all">Semua</button>
          <button type="button" class="m-chip ${state.kotobaSearchDir === "jp-id" ? "is-active" : ""}" data-mksearch-dir="jp-id">JP → ID</button>
          <button type="button" class="m-chip ${state.kotobaSearchDir === "id-jp" ? "is-active" : ""}" data-mksearch-dir="id-jp">ID → JP</button>
        </div>
        ${filtered.length === 0 && crossBabHits > 0 ? `<div class="m-result-card"><p>Tidak ditemukan di bab aktif. Ditemukan <strong>${crossBabHits} kata</strong> di bab lain.</p><button type="button" class="m-btn-primary" id="btnMobEnableGlobalSearch">🌐 Tampilkan ${crossBabHits} Hasil Lintas Bab</button></div>` : ""}
        <div class="m-multi-grid" id="mKotobaMultiGrid">
          ${visible.map((w) => {
            const flipped = !!state.kotobaFlippedMap[w.id];
            const known = mSet.has(w.id);
            const rev = !known && rSet.has(w.id);
            const ed1 = !isKotobaEd2(w);
            const isFocus = state.kotobaFocusId && state.kotobaFocusId === w.id;
            return `
              <article data-mcard-wrap="${esc(w.id)}" class="m-multi-card ${flipped ? "is-flipped" : ""} ${known ? "is-mastered" : rev ? "is-review" : ""} ${ed1 ? "is-ed1-archive" : ""} ${isFocus ? "is-search-highlight" : ""}">
                <div class="m-multi-face" role="button" tabindex="0" data-mcardflip="${esc(w.id)}">
                  <div class="m-swipe-top">
                    <span>${known ? "✅ Hafal" : rev ? "🔁 Ulang" : `Bab ${w.bab}`} ${mKotobaEdBadge(w)}</span>
                    <button type="button" class="m-tts-btn" data-mspeak="${esc(w.kana)}" aria-label="Audio">🔊</button>
                  </div>
                  ${getKotobaEmojiHtml(w)}
                  ${!flipped ? (
                    frontIsJp ? `
                      <div class="m-swipe-jp" style="font-size:24px;">${esc(w.kana)}</div>
                      ${w.kanji ? `<div class="m-swipe-kanji">${esc(w.kanji)}</div>` : ""}
                      ${showFrontRomaji ? `<div class="m-swipe-romaji m-romaji">${esc(w.romaji)}</div>` : ""}
                    ` : `<div class="m-swipe-arti">${esc(w.arti)}</div>`
                  ) : `
                    <div class="m-swipe-jp" style="font-size:24px;">${esc(w.kana)}</div>
                    ${w.kanji ? `<div class="m-swipe-kanji">${esc(w.kanji)}</div>` : ""}
                    ${showBackRomaji ? `<div class="m-swipe-romaji m-romaji">${esc(w.romaji)}</div>` : ""}
                    <div class="m-swipe-arti">${esc(w.arti)}</div>
                  `}
                  <div class="m-swipe-bottom-hint">${flipped ? "Ketuk untuk tutup" : "Ketuk kartu untuk flip"}</div>
                </div>
                <div class="m-multi-actions">
                  <button type="button" class="m-multi-act is-known ${known ? "is-active" : ""}" data-mcardknown="${esc(w.id)}">✅ Sudah Hafal</button>
                  <button type="button" class="m-multi-act is-review ${rev ? "is-active" : ""}" data-mcardrev="${esc(w.id)}">🔁 Belum</button>
                </div>
              </article>
            `;
          }).join("")}
        </div>
        ${totalPages > 1 ? `
          <div class="m-hud-row">
            <button type="button" class="m-btn-soft" id="btnMobPrevWave" ${page <= 0 ? "disabled" : ""}>← Sebelumnya</button>
            <span>Hal ${page + 1}/${totalPages}</span>
            <button type="button" class="m-btn-soft" id="btnMobNextWave" ${page + 1 >= totalPages ? "disabled" : ""}>Berikutnya →</button>
          </div>
        ` : ""}
      `;
    } else {
      const deck = state.kotobaDeck;
      const total = deck.length;
      const cur = deck[state.kotobaIdx];
      const masteredHere = deck.filter((w) => mSet.has(w.id)).length;
      const unmasteredHere = Math.max(0, total - masteredHere);
      if (!cur) {
        stageHtml = `
          <div class="m-result-card">
            <div style="font-size:42px;">${total === 0 ? "📭" : "🎉"}</div>
            <div class="m-result-score" style="font-size:24px;">${total === 0 ? "Tidak Ada Kata Di Filter Ini" : "Putaran Swipe Selesai!"}</div>
            <p style="margin:0; font-size:13.5px; color:var(--color-ink-muted);">${total === 0 ? "Hebat! Belum ada / tidak ada kata tersisa di filter ini." : `Hafal ${masteredHere} dari ${total} kata di dek ini.`}</p>
            <div style="display:flex; gap:8px; width:100%; margin-top:6px; flex-wrap:wrap;">
              <button type="button" class="m-btn-primary" id="btnSwipeRestart" style="flex:1;">🔄 Ulangi</button>
              <button type="button" class="m-btn-soft" id="btnSwipeGoQuiz" style="flex:1;">⚡ Uji di Kuis Kotoba</button>
              ${unmasteredHere > 0 ? `<button type="button" class="m-btn-primary" id="btnSwipeQuizUnmastered" style="width:100%;">🎯 Uji ${unmasteredHere} Kata Belum Hafal Bab Ini</button>` : ""}
            </div>
          </div>
        `;
      } else {
        const flip = state.kotobaFlipped;
        const pct = total > 0 ? Math.round((state.kotobaIdx / total) * 100) : 0;
        stageHtml = `
          <div class="m-hud-row">
            <span>Kartu ${state.kotobaIdx + 1} / ${total}</span>
            <span>Hafal: ${masteredHere}/${total} · 🔥 ${state.kotobaStreak}</span>
          </div>
          <div class="m-progress-track"><div class="m-progress-fill" style="width:${pct}%"></div></div>
          <div class="m-swipe-deck-wrap">
            <div class="m-swipe-stage">
              ${state.kotobaIdx + 1 < total ? `<div class="m-swipe-ghost" aria-hidden="true"></div>` : ""}
              <article class="m-swipe-card ${flip ? "is-flipped" : ""}" id="mKotobaCard">
                <span class="m-stamp m-stamp-ok" aria-hidden="true">✅ HAFAL</span>
                <span class="m-stamp m-stamp-again" aria-hidden="true">🔁 ULANG</span>
                <div class="m-swipe-top">
                  <span>Bab ${cur.bab} ${mKotobaEdBadge(cur)}</span>
                  <button type="button" class="m-tts-btn" data-mspeak="${esc(cur.kana)}" aria-label="Audio">🔊</button>
                </div>
                <div class="m-swipe-center">
                  ${getKotobaEmojiHtml(cur)}
                  <div class="m-swipe-jp">${esc(cur.kana)}</div>
                  ${cur.kanji ? `<div class="m-swipe-kanji">${esc(cur.kanji)}</div>` : ""}
                  ${(flip ? showBackRomaji : showFrontRomaji) ? `<div class="m-swipe-romaji m-romaji">${esc(cur.romaji)}</div>` : ""}
                  ${flip ? `<div class="m-swipe-arti">${esc(cur.arti)}</div>` : ""}
                </div>
                <div class="m-swipe-bottom-hint">${flip ? "← Geser kiri: Ulang · Geser kanan: Hafal →" : "Ketuk kartu untuk balik arti &amp; audio"}</div>
              </article>
            </div>
            <div class="m-swipe-actions">
              <button type="button" class="m-act-round" id="btnSwipeUndo" ${state.kotobaHistory.length === 0 ? "disabled" : ""} aria-label="Urungkan">↩</button>
              <button type="button" class="m-act-again" id="btnSwipeAgain">🔁 Ulang</button>
              <button type="button" class="m-act-round" data-mspeak="${esc(cur.kana)}" aria-label="Audio">🔊</button>
              <button type="button" class="m-act-know" id="btnSwipeKnow">✓ Hafal</button>
            </div>
          </div>
        `;
      }
    }

    app.innerHTML = `${controlsHtml}${stageHtml}`;
    wireKotobaDeckHeader(app, false);

    // Table & Flip Search listeners
    const sInput = document.getElementById("mKotobaSearch");
    if (sInput) {
      sInput.addEventListener("input", () => {
        state.kotobaSearch = sInput.value;
        state.kotobaFocusId = "";
        state.kotobaGridPage = 0;
        renderKotobaTab(app);
        const nx = document.getElementById("mKotobaSearch");
        if (nx) { nx.focus(); if (typeof nx.setSelectionRange === "function") nx.setSelectionRange(state.kotobaSearch.length, state.kotobaSearch.length); }
      });
    }
    const btnMobGlobal = document.getElementById("btnMobKotobaGlobal");
    if (btnMobGlobal) {
      btnMobGlobal.addEventListener("click", () => {
        state.kotobaSearchGlobal = !state.kotobaSearchGlobal;
        state.kotobaGridPage = 0;
        renderKotobaTab(app);
      });
    }
    app.querySelectorAll("[data-mksearch-dir]").forEach((b) => {
      b.addEventListener("click", () => {
        state.kotobaSearchDir = sanitizeKotobaSearchDir(b.dataset.mksearchDir);
        state.kotobaGridPage = 0;
        renderKotobaTab(app);
      });
    });
    const btnMobEnGlobal = document.getElementById("btnMobEnableGlobalSearch");
    if (btnMobEnGlobal) {
      btnMobEnGlobal.addEventListener("click", () => {
        state.kotobaSearchGlobal = true;
        state.kotobaGridPage = 0;
        renderKotobaTab(app);
      });
    }
    const btnMask = document.getElementById("btnToggleMaskArti");
    if (btnMask) btnMask.addEventListener("click", () => { state.kotobaMaskArti = !state.kotobaMaskArti; state.kotobaRevealedRowIds = {}; renderKotobaTab(app); });
    const btnTableEmoji = document.getElementById("btnMobToggleKotobaEmoji");
    if (btnTableEmoji) btnTableEmoji.addEventListener("click", () => { toggleMobKotobaEmojiVisibility(); renderKotobaTab(app); });
    app.querySelectorAll("[data-brow]").forEach((r) => r.addEventListener("click", (e) => {
      if (e.target.closest && e.target.closest("button")) return;
      if (!state.kotobaMaskArti) return;
      state.kotobaRevealedRowIds[r.dataset.brow] = !state.kotobaRevealedRowIds[r.dataset.brow];
      renderKotobaTab(app);
    }));
    app.querySelectorAll("[data-bknow]").forEach((b) => b.addEventListener("click", () => {
      const card = ALL_KOTOBA.find((x) => x.id === b.dataset.bknow);
      if (card) { markKotobaStatus(card, !mSet.has(card.id), false); renderKotobaTab(app); }
    }));

    // Flip grid listeners
    const btnOpenAll = document.getElementById("btnMobFlipOpenAll");
    if (btnOpenAll) btnOpenAll.addEventListener("click", () => { (state.kotobaFullPool || []).forEach((w) => { state.kotobaFlippedMap[w.id] = true; }); renderKotobaTab(app); });
    const btnCloseAll = document.getElementById("btnMobFlipCloseAll");
    if (btnCloseAll) btnCloseAll.addEventListener("click", () => { state.kotobaFlippedMap = {}; renderKotobaTab(app); });
    const btnFlipEmoji = document.getElementById("btnMobFlipEmoji");
    if (btnFlipEmoji) btnFlipEmoji.addEventListener("click", () => { toggleMobKotobaEmojiVisibility(); renderKotobaTab(app); });
    app.querySelectorAll("[data-kgridfilter]").forEach((b) => b.addEventListener("click", () => { state.kotobaGridFilter = b.dataset.kgridfilter; state.kotobaGridPage = 0; renderKotobaTab(app); }));
    app.querySelectorAll("[data-mcardflip]").forEach((el) => el.addEventListener("click", (e) => {
      if (e.target.closest && e.target.closest("button")) return;
      const id = el.dataset.mcardflip;
      state.kotobaFlippedMap[id] = !state.kotobaFlippedMap[id];
      if (state.kotobaFlippedMap[id] && state.kotobaAutoAudio) {
        const w = ALL_KOTOBA.find((x) => x.id === id);
        if (w) speakText(w.kana);
      }
      renderKotobaTab(app);
    }));
    app.querySelectorAll("[data-mcardknown]").forEach((b) => b.addEventListener("click", () => {
      const w = ALL_KOTOBA.find((x) => x.id === b.dataset.mcardknown);
      if (w) { markKotobaStatus(w, true, false); renderKotobaTab(app); }
    }));
    app.querySelectorAll("[data-mcardrev]").forEach((b) => b.addEventListener("click", () => {
      const w = ALL_KOTOBA.find((x) => x.id === b.dataset.mcardrev);
      if (w) { markKotobaStatus(w, false, false); renderKotobaTab(app); }
    }));
    const btnPrevW = document.getElementById("btnMobPrevWave");
    if (btnPrevW) btnPrevW.addEventListener("click", () => { state.kotobaGridPage = Math.max(0, state.kotobaGridPage - 1); renderKotobaTab(app); });
    const btnNextW = document.getElementById("btnMobNextWave");
    if (btnNextW) btnNextW.addEventListener("click", () => { state.kotobaGridPage += 1; renderKotobaTab(app); });

    // Swipe listeners
    const swipeCardEl = document.getElementById("mKotobaCard");
    if (swipeCardEl) {
      const cur = state.kotobaDeck[state.kotobaIdx];
      const commitSwipe = (known) => {
        state.kotobaHistory.push(state.kotobaIdx);
        markKotobaStatus(cur, known, false);
        state.kotobaIdx += 1;
        state.kotobaFlipped = false;
        renderKotobaTab(app);
      };
      attachSwipeHandlers(swipeCardEl, commitSwipe, () => {
        state.kotobaFlipped = !state.kotobaFlipped;
        if (state.kotobaFlipped && state.kotobaAutoAudio && cur) speakText(cur.kana);
        renderKotobaTab(app);
      });
      document.getElementById("btnSwipeKnow").addEventListener("click", () => commitSwipe(true));
      document.getElementById("btnSwipeAgain").addEventListener("click", () => commitSwipe(false));
      document.getElementById("btnSwipeUndo").addEventListener("click", () => {
        const prev = state.kotobaHistory.pop();
        if (prev !== undefined) { state.kotobaIdx = prev; state.kotobaFlipped = false; renderKotobaTab(app); }
      });
    }
    const btnSwRest = document.getElementById("btnSwipeRestart");
    if (btnSwRest) btnSwRest.addEventListener("click", () => startKotobaSession(state.kotobaScope, "swipe", null, "kotoba"));
    const btnSwQuiz = document.getElementById("btnSwipeGoQuiz");
    if (btnSwQuiz) btnSwQuiz.addEventListener("click", () => startKotobaSession(state.kotobaScope, "quiz", null, "kquiz"));
    const btnSwUnm = document.getElementById("btnSwipeQuizUnmastered");
    if (btnSwUnm) btnSwUnm.addEventListener("click", () => {
      state.kotobaPoolFilter = "unmastered";
      startKotobaSession(state.kotobaScope, "quiz", null, "kquiz");
    });
  }

  // ===== TAB 2: KUIS KOTOBA & TES AKHIR KOTOBA (TERPISAH DARI HAFALAN) =====
  function renderKotobaQuizTab(app) {
    const showFrontRomaji = state.showRomaji && state.kotobaRomajiMode === "on";
    const showBackRomaji = state.showRomaji && state.kotobaRomajiMode !== "off";
    const controlsHtml = renderKotobaDeckHeader(true);
    const deck = state.kotobaDeck;
    const total = deck.length;
    const cur = deck[state.kotobaIdx];
    const prof = activeProfile();
    const roundSeenInfo = summarizeKotobaSeen(
      (state.kotobaFullPool && state.kotobaFullPool.length > 0 ? state.kotobaFullPool : deck),
      (prof.kotoba.seenCounts && prof.kotoba.seenCounts[state.kquizMode]) || {}
    );
    const activeRoundNotice = (
      state.kotobaRoundNotice
      && state.kotobaRoundNotice.mode === state.kquizMode
      && state.kotobaRoundNotice.scope === state.kotobaScope
    ) ? state.kotobaRoundNotice : null;
    const roundNoticeHtml = activeRoundNotice ? `
      <div class="m-feedback is-ok" style="margin-bottom:8px;">
        🎉 <strong>Ronde ${activeRoundNotice.completedRound} Tuntas (${activeRoundNotice.total}/${activeRoundNotice.total} kata keluar semua)!</strong><br>
        Hitungan otomatis reset ke <strong>${activeRoundNotice.total}/${activeRoundNotice.total}</strong> → lanjut <strong>Ronde ${activeRoundNotice.nextRound}</strong>!
      </div>
    ` : "";
    const recallAch = state.kquizMode === "recall" ? getMobRecallAchSummary(prof) : null;
    const recallAchStripHtml = recallAch ? `
      <div class="m-desktop-note" style="margin-bottom:8px;">
        <strong>🏅 Achievement Khusus Isian (${recallAch.unlockedCount}/${recallAch.totalAchievements}):</strong>
        ${recallAch.babTuntasCount}/25 Bab Tuntas · Ketik Hafal ${recallAch.masteredCount}/${recallAch.totalCards} kata
        <div class="m-chip-row" style="margin-top:6px;">
          ${recallAch.achievements.map((a) => `<span class="m-chip ${a.unlocked ? "is-active" : ""}" style="pointer-events:none; font-size:11px;">${a.icon} ${esc(a.title)} (${a.unlocked ? "✓" : esc(a.progressText)})</span>`).join("")}
        </div>
      </div>
    ` : "";
    const roundPillHtml = `<span class="m-chip" style="pointer-events:none;">🔁 Ronde ${roundSeenInfo.round} · ${roundSeenInfo.seenInRound}/${roundSeenInfo.total} · sisa ${roundSeenInfo.remainingInRound}</span>`;
    let stageHtml = "";

    if (!cur) {
      const replayLabel = state.kotobaPreferRare && !state.kotobaIsWrongRetry
        ? (roundSeenInfo.completedRounds > 0 && roundSeenInfo.seenInRound === 0
          ? `🔄 Mulai Ronde ${roundSeenInfo.round} (${roundSeenInfo.total}/${roundSeenInfo.total})`
          : `🎯 Lanjut Ronde ${roundSeenInfo.round} (Sisa ${roundSeenInfo.remainingInRound}/${roundSeenInfo.total})`)
        : "🔀 Main Lagi";
      const actions = [
        state.kotobaSessionWrongIds.length > 0 ? `<button type="button" class="m-btn-primary" id="btnMobRetryWrong" style="flex:1;">🔁 Ulangi ${state.kotobaSessionWrongIds.length} Salah</button>` : "",
        `<button type="button" class="m-btn-soft" id="btnMobReplay" style="flex:1;">${replayLabel}</button>`
      ].filter(Boolean).join("");
      const newAchExtraHtml = state.kquizMode === "recall" && Array.isArray(state.kotobaNewRecallAch) && state.kotobaNewRecallAch.length > 0
        ? `<div class="m-feedback is-ok" style="margin-top:6px;">🎉 <strong>Achievement Isian Baru Terbuka:</strong><br>${state.kotobaNewRecallAch.map((a) => `${a.icon} ${esc(a.title)}`).join(" · ")}</div>`
        : "";
      stageHtml = `
        ${roundNoticeHtml}
        ${renderQuizResultCardHtml({
          eyebrow: state.kquizMode === "final" ? "HASIL TES AKHIR KOTOBA" : state.kquizMode === "recall" ? "HASIL TES HAFALAN KETIK (ISIAN)" : "HASIL KUIS KOTOBA",
          score: state.kotobaSessionKnown,
          total,
          subtitle: `${total > 0 ? Math.round((state.kotobaSessionKnown / total) * 100) : 0}% · Benar ${state.kotobaSessionKnown}, Salah ${state.kotobaSessionWrongIds.length} · 🔁 Ronde ${roundSeenInfo.round} (${roundSeenInfo.seenInRound}/${roundSeenInfo.total} keluar)${recallAch ? ` · 🏅 Ach Isian ${recallAch.unlockedCount}/${recallAch.totalAchievements}` : ""}`,
          extraHtml: `${newAchExtraHtml}${recallAchStripHtml}`,
          actionsHtml: actions
        })}
      `;
    } else {
      const qKind = getActiveKotobaQuestionKind();
      if (qKind === "recall") {
        // TES HAFALAN KETIK (2 ARAH)
        const recallDir = getMobKotobaRecallDir(cur);
        const isRecallFinal = isFinalKotobaActive();
        const allowAids = state.kquizMode === "recall";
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
          ? `<span class="m-chip is-warn" style="pointer-events:none;">💡 Pernah Dibantu</span>`
          : "";
        const dirLabel = recallDir === "jp2id" ? "🇯🇵→🇮🇩" : "🇮🇩→🇯🇵";
        const showAnswerTts = recallDir === "jp2id" || state.kotobaRecallAnswered;
        const hintHtml = allowAids && recallDir === "id2jp" && hintState.canHint ? `
          <div class="m-chip-row" style="margin:8px 0;">
            <button type="button" class="m-chip" id="btnMobRecallHint" ${hintState.isMax ? "disabled" : ""}>💡 Petunjuk ${hintState.clicks}/${hintState.maxReveal}</button>
            ${hintState.clicks > 0 ? `<span class="m-chip" style="pointer-events:none;">${esc(hintState.text)} <small>(${hintState.length} huruf)</small></span>` : ""}
          </div>
        ` : "";

        let bridgeToggleHtml = "";
        if (allowAids) {
          if (recallDir === "id2jp") {
            bridgeToggleHtml = `<button type="button" class="m-chip ${state.kotobaRecallBridge === "blocks" ? "is-active" : ""}" data-mkbridge="${state.kotobaRecallBridge === "blocks" ? "type" : "blocks"}">${state.kotobaRecallBridge === "blocks" ? "⌨️ Kembali Ketik" : "🧩 Susun Blok Kana"}</button>`;
          } else {
            bridgeToggleHtml = `<button type="button" class="m-chip ${state.kotobaRecallBridge === "mcq" ? "is-active" : ""}" data-mkbridge="${state.kotobaRecallBridge === "mcq" ? "type" : "mcq"}">${state.kotobaRecallBridge === "mcq" ? "⌨️ Kembali Ketik" : "🔤 Bantuan ABCD"}</button>`;
          }
        }

        let answerAreaHtml = "";
        if (allowAids && state.kotobaRecallBridge === "blocks" && recallDir === "id2jp" && !state.kotobaRecallAnswered) {
          const pickedText = state.kotobaBlockPicked.map((i) => (state.kotobaBlockPool[i] ? state.kotobaBlockPool[i].text : "")).join("");
          answerAreaHtml = `
            <div style="margin-top:10px;">
              <div style="min-height:44px; padding:8px; border:1px dashed var(--border); border-radius:10px; display:flex; flex-wrap:wrap; gap:6px;">
                ${state.kotobaBlockPicked.length ? state.kotobaBlockPicked.map((i) => `<button type="button" class="m-chip is-active" data-mkblock-remove="${i}">${esc(state.kotobaBlockPool[i] ? state.kotobaBlockPool[i].text : "")}</button>`).join("") : `<span class="kbd-hint">Ketuk blok kana di bawah…</span>`}
              </div>
              <div class="m-chip-row" style="margin-top:8px;">
                ${state.kotobaBlockPool.map((b, i) => `<button type="button" class="m-chip" data-mkblock="${i}" ${state.kotobaBlockPicked.includes(i) ? "disabled" : ""}>${esc(b.text)}</button>`).join("")}
              </div>
              <div class="m-chip-row" style="margin-top:8px;">
                <button type="button" class="m-btn-soft" id="btnMobBlockUndo" ${state.kotobaBlockPicked.length ? "" : "disabled"}>↩ Hapus</button>
                <button type="button" class="m-btn-primary" id="btnMobBlockSubmit" ${pickedText ? "" : "disabled"}>Cek Susunan</button>
              </div>
            </div>
          `;
        } else if (allowAids && state.kotobaRecallBridge === "mcq" && recallDir === "jp2id" && !state.kotobaRecallAnswered) {
          answerAreaHtml = `
            <div style="margin-top:10px;">
              ${renderMcqOptionsHtml(state.kotobaMcqOptions, false, null, state.kotobaMcqCorrectIdx, "data-mkrecall-mcq", (opt) => ({ mainHtml: esc(opt.arti) }))}
            </div>
          `;
        } else if (!state.kotobaRecallAnswered) {
          answerAreaHtml = `
            <form class="m-recall-form" id="mKotobaRecallForm">
              <input type="text" class="m-text-input" id="mKotobaRecallInput" value="${esc(state.kotobaRecallInput)}" placeholder="${recallDir === "jp2id" ? "Ketik arti bahasa Indonesia…" : "Ketik Romaji atau Kana…"}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done">
              <button type="submit" class="m-btn-primary" style="width:100%;">Cek Hafalan</button>
            </form>
          `;
        }

        const copyLockHtml = state.kotobaRecallCopyLockPending ? `
          <div class="m-feedback is-bad" style="margin-top:10px;">
            <div><strong>🔒 Kunci Ketik Ulang</strong></div>
            <p style="margin:6px 0;">Ketik ulang jawaban benar di bawah untuk membuka tombol Lanjut.</p>
            <form class="m-recall-form" id="mKotobaRecallCopyForm">
              <input type="text" class="m-text-input ${state.kotobaRecallCopyLockOk ? "is-correct" : ""}" id="mKotobaRecallCopyInput" value="${esc(state.kotobaRecallCopyLockInput)}" placeholder="${recallDir === "jp2id" ? "Ketik ulang arti yang benar…" : "Ketik ulang kata Jepang yang benar…"}" autocomplete="off" spellcheck="false">
              <button type="submit" class="m-btn-primary" style="width:100%;">Buka Lanjut</button>
            </form>
          </div>
        ` : "";

        stageHtml = `
          ${roundNoticeHtml}
          <div class="m-hud-row">
            <span>Soal ${state.kotobaIdx + 1} / ${total} (Bab ${cur.bab})</span>
            <span>🔥 Streak: ${state.kotobaStreak}</span>
          </div>
          ${roundPillHtml ? `<div class="m-chip-row" style="margin-top:4px;">${roundPillHtml}</div>` : ""}
          <div class="m-progress-track"><div class="m-progress-fill" style="width:${Math.round(((state.kotobaIdx + (state.kotobaRecallAnswered ? 1 : 0)) / total) * 100)}%"></div></div>
          <article class="m-quiz-card">
            <div class="m-hud-row">
              <span>${isRecallFinal ? "🏆 Kuis Akhir" : "✍️ Tes Hafalan Ketik"} · ${dirLabel} · Bab ${cur.bab} ${mKotobaEdBadge(cur)}</span>
              ${showAnswerTts ? `<button type="button" class="m-tts-btn" data-mspeak="${esc(cur.kana)}" aria-label="Audio">🔊</button>` : ""}
            </div>
            ${(retryBadge || hintBadge) ? `<div class="m-chip-row" style="margin-bottom:6px;">${retryBadge}${hintBadge}</div>` : ""}
            ${recallDir === "jp2id" ? `
              <div class="m-quiz-prompt">${esc(cur.kana)} ${shouldShowKotobaQuizKanji(cur) ? `<span class="m-book-kanji">(${esc(cur.kanji)})</span>` : ""}</div>
              <p class="kbd-hint" style="margin:4px 0 8px;">Ketik arti bahasa Indonesia dari ingatan:</p>
            ` : `
              <div class="m-quiz-prompt" style="font-family:var(--font-body);">${esc(cur.arti)}</div>
              <p class="kbd-hint" style="margin:4px 0 8px;">Ketik bahasa Jepangnya dari ingatan (boleh <strong>Romaji</strong> maupun <strong>Kana/Kanji</strong>):</p>
            `}
            ${allowAids ? `<div class="m-chip-row" style="margin-bottom:4px;">${bridgeToggleHtml}${recallDir === "id2jp" ? "" : `<span class="kbd-hint">Tanpa hint huruf untuk arah ini.</span>`}</div>` : ""}
            ${hintHtml}
            ${answerAreaHtml}
            ${state.kotobaRecallAnswered ? `
              <div class="m-feedback ${state.kotobaRecallOk ? "is-ok" : "is-bad"}">
                ${state.kotobaRecallOk ? "✓ Hafalan Tepat!" : "✕ Belum tepat — catat jawabannya:"}<br>
                ${cur.emoji && state.kotobaEmojiSize !== "off" ? `${cur.emoji} ` : ""}<strong>${esc(cur.kana)}</strong> ${cur.kanji ? `(${esc(cur.kanji)})` : ""} · <span class="m-romaji">${esc(cur.romaji)}</span> = <strong>${esc(cur.arti)}</strong>
              </div>
              ${state.kotobaRecallHintUsed ? `<p class="kbd-hint" style="margin:6px 0;">Kartu ini masuk daftar Target Ulang (perlu bersih tanpa hint).</p>` : ""}
              ${copyLockHtml}
              ${!state.kotobaRecallCopyLockPending ? `<button type="button" class="m-btn-primary" id="btnMobRecallNext" style="width:100%; margin-top:8px;">${state.kotobaIdx + 1 < total ? "Lanjut →" : "Lihat Hasil →"}</button>` : ""}
            ` : ""}
          </article>
        `;
      } else {
        ensureKotobaMcqOptionsForCard(cur);
        const isEmoji = qKind === "emoji" && !!cur.emoji;
        const askJp = !isEmoji && state.kotobaDir !== "id2jp";
        const answered = state.kotobaMcqPicked !== null;
        const isOk = answered && state.kotobaMcqPicked === state.kotobaMcqCorrectIdx;
        const pct = Math.round(((state.kotobaIdx + (answered ? 1 : 0)) / total) * 100);
        const optJp = isEmoji || !askJp;
        const mcqRepeatNotice = kotobaRepeatNoticeHtml(cur, {
          sessionRepeat: state.kotobaIsWrongRetry && !cur._retry
        });
        stageHtml = `
          ${roundNoticeHtml}
          <div class="m-hud-row">
            <span>Soal ${state.kotobaIdx + 1} / ${total} (Bab ${cur.bab})</span>
            <span>Benar: ${state.kotobaSessionKnown} · 🔥 ${state.kotobaStreak}</span>
          </div>
          ${roundPillHtml ? `<div class="m-chip-row" style="margin-top:4px;">${roundPillHtml}</div>` : ""}
          <div class="m-progress-track"><div class="m-progress-fill" style="width:${pct}%"></div></div>
          <article class="m-quiz-card">
            <div class="m-hud-row">
              <span>${isEmoji ? "😀 Tebak Emot" : state.kquizMode === "final" ? "🏆 Tes Akhir Kotoba" : "⚡ Kuis Kotoba"} ${mKotobaEdBadge(cur)}</span>
              ${askJp || isEmoji ? `<button type="button" class="m-tts-btn" data-mspeak="${esc(cur.kana)}" aria-label="Audio">🔊</button>` : ""}
            </div>
            ${mcqRepeatNotice ? `<div class="m-chip-row" style="margin-bottom:6px;">${mcqRepeatNotice}</div>` : ""}
            ${isEmoji ? `
              <div style="font-size:56px; text-align:center;">${cur.emoji}</div>
              <div class="m-quiz-prompt" style="font-family:var(--font-body); font-size:19px;">Apa bahasa Jepang untuk "${esc(cur.arti)}"?</div>
            ` : askJp ? `
              <div class="m-quiz-prompt">${esc(cur.kana)} ${shouldShowKotobaQuizKanji(cur) ? `<span class="m-book-kanji">(${esc(cur.kanji)})</span>` : ""}</div>
              ${showFrontRomaji ? `<div class="m-book-romaji m-romaji">${esc(cur.romaji)}</div>` : ""}
            ` : `
              ${getMobKotobaPromptEmojiHtml(cur, "mcq")}
              <div class="m-quiz-prompt" style="font-family:var(--font-body);">${esc(cur.arti)}</div>
            `}
            ${renderMcqOptionsHtml(state.kotobaMcqOptions, answered, state.kotobaMcqPicked, state.kotobaMcqCorrectIdx, "data-kmcq", (opt) => ({
              mainHtml: esc(optJp ? `${opt.kana}${shouldShowKotobaQuizKanji(opt) ? ` (${opt.kanji})` : ""}` : opt.arti),
              subHtml: optJp && showBackRomaji ? esc(opt.romaji) : ""
            }))}
            ${answered ? `
              <div class="m-feedback ${isOk ? "is-ok" : "is-bad"}">${cur.emoji && state.kotobaEmojiSize !== "off" ? `${cur.emoji} ` : ""}${isOk ? "✓ Tepat!" : `✕ Jawaban: ${esc(cur.kana)} — ${esc(cur.arti)}`}</div>
              <button type="button" class="m-btn-primary" id="btnMobMcqNext" style="width:100%;">${state.kotobaIdx + 1 < total ? "Lanjut →" : "Lihat Hasil →"}</button>
            ` : ""}
          </article>
        `;
      }
    }

    app.innerHTML = `${controlsHtml}${stageHtml}`;
    wireKotobaDeckHeader(app, true);

    app.querySelectorAll("[data-kmcq]").forEach((b) => b.addEventListener("click", () => {
      if (state.kotobaMcqPicked !== null) return;
      const item = state.kotobaDeck[state.kotobaIdx];
      const pick = Number(b.dataset.kmcq);
      state.kotobaMcqPicked = pick;
      if (state.kotobaAutoAudio && item) speakText(item.kana);
      renderKotobaQuizTab(app);
    }));
    const btnMcqNext = document.getElementById("btnMobMcqNext");
    if (btnMcqNext) btnMcqNext.addEventListener("click", () => {
      const item = state.kotobaDeck[state.kotobaIdx];
      if (item && state.kotobaMcqPicked !== null) {
        markKotobaStatus(item, state.kotobaMcqPicked === state.kotobaMcqCorrectIdx, true);
      }
      state.kotobaIdx += 1;
      state.kotobaMcqPicked = null;
      state.kotobaMcqForKey = "";
      resetMobKotobaRecallState();
      if (state.kotobaIdx >= state.kotobaDeck.length) saveKotobaChapterQuizScore(state.kotobaSessionKnown, state.kotobaDeck.length);
      else if (["mcq", "emoji"].includes(getActiveKotobaQuestionKind())) prepareKotobaMcqOptions();
      renderKotobaQuizTab(app);
    });
    const recForm = document.getElementById("mKotobaRecallForm");
    if (recForm) recForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (state.kotobaRecallAnswered) return;
      const inp = document.getElementById("mKotobaRecallInput");
      const raw = inp ? inp.value : "";
      const text = String(raw || "").trim();
      if (!text) return;
      const item = state.kotobaDeck[state.kotobaIdx];
      if (!item) return;
      const dir = getMobKotobaRecallDir(item);
      const ok = isMobKotobaRecallAnswerCorrect(text, item, dir);
      state.kotobaRecallInput = text;
      finalizeMobKotobaRecallAnswer(ok);
      renderKotobaQuizTab(app);
    });
    const recInput = document.getElementById("mKotobaRecallInput");
    if (recInput) {
      recInput.addEventListener("input", () => {
        const item = state.kotobaDeck[state.kotobaIdx];
        const dir = getMobKotobaRecallDir(item);
        let next = recInput.value;
        if (state.kotobaRecallAutoKana && dir === "id2jp") {
          next = convertLiveRomajiInput(next);
          if (next !== recInput.value) {
            recInput.value = next;
            try { recInput.setSelectionRange(next.length, next.length); } catch {}
          }
        }
        state.kotobaRecallInput = next;
      });
    }
    const btnHint = document.getElementById("btnMobRecallHint");
    if (btnHint) btnHint.addEventListener("click", () => {
      const item = state.kotobaDeck[state.kotobaIdx];
      const hint = buildKotobaHintState(item, state.kotobaRecallHintClicks + 1);
      state.kotobaRecallHintClicks = hint.clicks;
      if (hint.clicks > 0) state.kotobaRecallHintUsed = true;
      renderKotobaQuizTab(app);
    });
    app.querySelectorAll("[data-mkbridge]").forEach((b) => b.addEventListener("click", () => {
      const bridge = b.dataset.mkbridge === "blocks" || b.dataset.mkbridge === "mcq" ? b.dataset.mkbridge : "type";
      state.kotobaRecallBridge = bridge;
      state.kotobaBlockForId = "";
      state.kotobaBlockPicked = [];
      if (bridge === "mcq") prepareKotobaMcqOptions();
      renderKotobaQuizTab(app);
    }));
    app.querySelectorAll("[data-mkblock]").forEach((b) => b.addEventListener("click", () => {
      const idx = Number(b.dataset.mkblock);
      if (!Number.isFinite(idx) || state.kotobaBlockPicked.includes(idx)) return;
      state.kotobaBlockPicked.push(idx);
      renderKotobaQuizTab(app);
    }));
    app.querySelectorAll("[data-mkblock-remove]").forEach((b) => b.addEventListener("click", () => {
      const idx = Number(b.dataset.mkblockRemove);
      state.kotobaBlockPicked = state.kotobaBlockPicked.filter((x) => x !== idx);
      renderKotobaQuizTab(app);
    }));
    const btnBlockUndo = document.getElementById("btnMobBlockUndo");
    if (btnBlockUndo) btnBlockUndo.addEventListener("click", () => {
      state.kotobaBlockPicked.pop();
      renderKotobaQuizTab(app);
    });
    const btnBlockSubmit = document.getElementById("btnMobBlockSubmit");
    if (btnBlockSubmit) btnBlockSubmit.addEventListener("click", () => {
      const item = state.kotobaDeck[state.kotobaIdx];
      if (!item) return;
      const dir = getMobKotobaRecallDir(item);
      const assembled = state.kotobaBlockPicked.map((i) => (state.kotobaBlockPool[i] ? state.kotobaBlockPool[i].text : "")).join("");
      const ok = isMobKotobaRecallAnswerCorrect(assembled, item, dir);
      state.kotobaRecallInput = assembled;
      finalizeMobKotobaRecallAnswer(ok, { bridge: true });
      renderKotobaQuizTab(app);
    });
    app.querySelectorAll("[data-mkrecall-mcq]").forEach((b) => b.addEventListener("click", () => {
      if (state.kotobaRecallAnswered) return;
      const item = state.kotobaDeck[state.kotobaIdx];
      if (!item) return;
      const pick = Number(b.dataset.mkrecallMcq);
      const ok = pick === state.kotobaMcqCorrectIdx;
      state.kotobaMcqPicked = pick;
      finalizeMobKotobaRecallAnswer(ok, { bridge: true });
      renderKotobaQuizTab(app);
    }));
    const recCopyForm = document.getElementById("mKotobaRecallCopyForm");
    if (recCopyForm) {
      const copyInput = document.getElementById("mKotobaRecallCopyInput");
      if (copyInput) {
        copyInput.focus();
        copyInput.addEventListener("input", () => {
          const item = state.kotobaDeck[state.kotobaIdx];
          const dir = getMobKotobaRecallDir(item);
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
      recCopyForm.addEventListener("submit", (e) => {
        e.preventDefault();
        submitMobKotobaRecallCopy(copyInput ? copyInput.value : "");
        renderKotobaQuizTab(app);
      });
    }
    const btnRecNext = document.getElementById("btnMobRecallNext");
    if (btnRecNext) btnRecNext.addEventListener("click", () => {
      const item = state.kotobaDeck[state.kotobaIdx];
      if (item) {
        markKotobaStatus(item, state.kotobaRecallOk, true, {
          dir: getMobKotobaRecallDir(item),
          hintUsed: state.kotobaRecallHintUsed,
          bridgeUsed: state.kotobaRecallBridgeUsed
        });
      }
      state.kotobaIdx += 1;
      state.kotobaMcqForKey = "";
      resetMobKotobaRecallState();
      if (state.kotobaIdx >= state.kotobaDeck.length) saveKotobaChapterQuizScore(state.kotobaSessionKnown, state.kotobaDeck.length);
      else if (["mcq", "emoji"].includes(getActiveKotobaQuestionKind())) prepareKotobaMcqOptions();
      renderKotobaQuizTab(app);
    });
    const btnRetryW = document.getElementById("btnMobRetryWrong");
    if (btnRetryW) btnRetryW.addEventListener("click", () => startKotobaSession(state.kotobaScope, state.kquizMode, [...state.kotobaSessionWrongIds], "kquiz"));
    const btnRep = document.getElementById("btnMobReplay");
    if (btnRep) btnRep.addEventListener("click", () => startKotobaSession(state.kotobaScope, state.kquizMode, null, "kquiz"));
  }

  // ===== TAB 3: KUIS MODUL BAB 1–25 (BANK JSON ON-DEMAND + NOTICE MATERI PC) =====
  function filterModulPoolBySection(bab, rawPool) {
    const arr = Array.isArray(rawPool) ? rawPool : [];
    if (Number(bab) !== 17 || state.mquizSection === "all") return arr;
    return arr.filter((q) => q.section === state.mquizSection);
  }

  function getActiveModulTargetCount() {
    if (state.mquizModeTag === "rapid") return state.mquizRapidCount === 25 ? 25 : 20;
    return state.mquizFlashCount === 15 ? 15 : 10;
  }

  function getSeenBankCounts(bab) {
    const prof = activeProfile();
    ensureProfileShapes(prof);
    const map = prof.seenBankCounts[bab];
    if (map && typeof map === "object") return map;
    prof.seenBankCounts[bab] = {};
    return prof.seenBankCounts[bab];
  }

  function startModulQuizSession(bab, modeTag, wrongPool) {
    const rawPool = filterModulPoolBySection(bab, state.bankCache[bab] || []);
    const activeMode = modeTag === "rapid" || modeTag === "retry" ? modeTag : "flash";
    state.mquizModeTag = activeMode;
    const seenMap = getSeenBankCounts(bab);
    let picked = [];

    if (activeMode === "retry" && Array.isArray(wrongPool) && wrongPool.length > 0) {
      picked = shuffleCopy(wrongPool);
    } else {
      const targetCount = getActiveModulTargetCount();
      const ordered = orderSeenLeastFirst(rawPool, seenMap);
      picked = ordered.slice(0, Math.min(rawPool.length, targetCount));
    }

    state.mquizDeck = picked.map((q) => shuffleQuestionOptions(q, bab));
    state.mquizIdx = 0;
    state.mquizPicked = null;
    state.mquizDetailOpen = false;
    state.mquizCorrectCount = 0;
    state.mquizWrongList = [];
  }

  function loadModulBank(bab, autoStartMode) {
    const targetBab = Number(bab) || 1;
    state.mquizBab = targetBab;
    if (targetBab !== 17) state.mquizSection = "all";
    state.bankError = "";
    const modeToUse = autoStartMode === "rapid" ? "rapid" : "flash";

    if (Array.isArray(state.bankCache[targetBab])) {
      state.bankLoading = false;
      startModulQuizSession(targetBab, modeToUse);
      renderCurrentTab();
      return;
    }

    state.bankLoading = true;
    renderCurrentTab();
    const fileUrl = `../data/bank/bab-${String(targetBab).padStart(2, "0")}.json?v=${BANK_VERSION}`;
    fetch(fileUrl)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((arr) => {
        state.bankCache[targetBab] = Array.isArray(arr) ? arr : [];
        state.bankLoading = false;
        if (state.mquizBab === targetBab) {
          startModulQuizSession(targetBab, modeToUse);
          if (state.tab === "mquiz") renderCurrentTab();
        }
      })
      .catch(() => {
        state.bankLoading = false;
        state.bankError = `Gagal memuat bank soal Bab ${targetBab}. Pastikan koneksi aktif atau buka offline cache.`;
        if (state.tab === "mquiz") renderCurrentTab();
      });
  }

  function markModulBankSeenAndSave(bab, qId, finished, correct, total) {
    const prof = activeProfile();
    const isRetryRun = state.mquizModeTag === "retry";
    if (qId && !isRetryRun) {
      const counts = getSeenBankCounts(bab);
      counts[qId] = (Number(counts[qId]) || 0) + 1;
      const list = Array.isArray(prof.seenBankIds[bab]) ? prof.seenBankIds[bab] : [];
      if (!list.includes(qId)) {
        list.push(qId);
        prof.seenBankIds[bab] = list;
      }
    }
    if (finished && total > 0 && state.mquizModeTag !== "retry") {
      const pct = Math.round((correct / total) * 100);
      if (typeof recordProfileHistory === "function") {
        recordProfileHistory(prof, {
          kind: "modul",
          scope: String(bab),
          label: `Kuis Modul Bab ${bab}`,
          correct,
          total,
          pct
        });
      }
      const prev = prof.chapters[bab];
      if (!prev || total >= 10) {
        prof.chapters[bab] = {
          correct: !prev || pct >= prev.bestPct ? correct : prev.correct,
          total: !prev || pct >= prev.bestPct ? total : prev.total,
          bestPct: prev ? Math.max(prev.bestPct, pct) : pct,
          attempts: (prev && prev.attempts ? prev.attempts : 0) + 1
        };
      }
    }
    persistProfile();
  }

  function renderModulQuizTab(app) {
    const bab = state.mquizBab;
    const prof = activeProfile();
    ensureExtendedProfileFields(prof);
    const isDokkai = state.mquizSubTab === "dokkai";
    const subSwitcherHtml = `
      <div class="m-seg" role="tablist" aria-label="Mode Modul & Dokkai">
        <button type="button" class="m-seg-btn ${!isDokkai ? "is-active" : ""}" data-mqsub="quiz">⚡ Kuis Bab (1–25)</button>
        <button type="button" class="m-seg-btn ${isDokkai ? "is-active" : ""}" data-mqsub="dokkai">📖 Dokkai Bacaan (25)</button>
      </div>
    `;

    if (isDokkai) {
      const dok = DOKKAI_DATA[String(bab)] || DOKKAI_DATA[bab];
      const sessions = dok ? getSkillSessions(dok) : [];
      const activeSes = sessions.find((s) => s.session === state.dokkaiSession) || sessions[0] || null;
      if (activeSes) state.dokkaiSession = activeSes.session;
      const nextSes = activeSes ? (sessions.find((s) => s.session > activeSes.session) || null) : null;
      const sum = summarizeSkillBabProgress(prof.dokkai[bab], sessions);
      const sesProg = activeSes ? sum.bySession[String(activeSes.session)] : null;
      const qs = (activeSes && activeSes.questions) || [];
      const passage = (activeSes && Array.isArray(activeSes.passage)) ? activeSes.passage : [];
      const ansMap = state.dokkaiAnswers || {};
      const answeredCnt = qs.filter((q) => Number.isInteger(ansMap[q.id])).length;
      const rightCnt = qs.filter((q) => ansMap[q.id] === q.answer).length;
      const allDone = qs.length > 0 && answeredCnt === qs.length;
      const mobSesLabel = (s) => s.session === 1 ? "Sesi 1 · Dasar" : s.session === 2 ? "Sesi 2 · Kerja/Harian" : s.session === 3 ? "Sesi 3 · Tantangan" : `Sesi ${s.session}`;
      const sessionChipsHtml = sessions.length > 1 ? `
        <div class="m-chip-row" style="margin-bottom:8px;" role="tablist" aria-label="Pilih Sesi Dokkai">
          ${sessions.map((s) => {
            const sp = sum.bySession[String(s.session)];
            const isAct = activeSes && s.session === activeSes.session;
            const badge = sp && sp.done ? `✓ ${sp.bestPct}%` : `${(s.questions || []).length} soal`;
            return `<button type="button" class="m-chip ${isAct ? "is-active" : ""}" data-mdkses="${s.session}" role="tab" aria-selected="${isAct}">${esc(mobSesLabel(s))} (${esc(badge)})</button>`;
          }).join("")}
        </div>
      ` : "";

      app.innerHTML = `
        ${subSwitcherHtml}
        ${renderBabRailHtml(String(bab), "mdkbab", "none")}
        ${!dok || !activeSes ? `<div class="m-result-card"><p>Dokkai Bab ${bab} belum tersedia.</p></div>` : `
          <section class="m-controls-card">
            ${sessionChipsHtml}
            <div class="m-hud-row">
              <span class="m-modul-status-pill">📖 DOKKAI BAB ${bab} · SESI ${activeSes.session}</span>
              <span class="m-modul-status-pill">Total: ${sum.totalCorrect}/${sum.totalQuestions} · ${sum.totalPct}% · ${sum.doneSessions}/${sum.sessionCount}</span>
            </div>
            <div style="font-size:15px; font-weight:800;">${esc(activeSes.title || dok.title)}</div>
            <div style="font-size:12px; color:var(--color-ink-muted);">Fokus: ${formatJpHtml(activeSes.grammarFocus || dok.grammarFocus)}${sesProg && sesProg.done ? ` · Terbaik Sesi ${activeSes.session}: ${sesProg.bestPct}%` : ""}</div>
            <div class="m-chip-row">
              <button type="button" class="m-btn-primary" id="btnMobDokkaiPlay" style="flex:1;">
                ${state.dokkaiPlaying ? "⏹️ Hentikan Audio" : "▶️ Bacakan Teks"}
              </button>
              <button type="button" class="m-chip ${state.dokkaiHideId ? "is-active" : ""}" id="btnMobDokkaiHideId">
                ${state.dokkaiHideId ? "👁️ Tampilkan Arti" : "🙈 Sembunyikan Arti"}
              </button>
            </div>
            <div class="m-dokkai-passage">
              ${passage.map((l, li) => `
                <div class="m-dokkai-row">
                  <span class="m-dokkai-num">${li + 1}</span>
                  <div style="flex:1; min-width:0;">
                    <div class="m-kaiwa-jp" style="font-size:15px;">${formatJpHtml(l.jp)}</div>
                    ${!state.dokkaiHideId ? `<div class="m-kaiwa-id" style="margin-top:2px;">${esc(l.id)}</div>` : ""}
                  </div>
                  <button type="button" class="m-tts-btn" data-mspeak="${esc(l.jp)}" data-mgender="female" aria-label="Audio kalimat">🔊</button>
                </div>
              `).join("")}
            </div>
          </section>

          ${qs.map((q, qi) => {
            const picked = ansMap[q.id];
            const isAns = Number.isInteger(picked);
            const isOk = isAns && picked === q.answer;
            const optsId = Array.isArray(q.optionsId) ? q.optionsId : [];
            const qaText = typeof getQuestionQuickAnswer === "function" ? getQuestionQuickAnswer(q) : q.quickAnswer;
            return `
              <article class="m-quiz-card">
                <div class="m-hud-row">
                  <span>Soal ${qi + 1} / ${qs.length}</span>
                  <button type="button" class="m-tts-btn" data-mspeak="${esc(q.prompt)}">🔊</button>
                </div>
                <div class="m-quiz-prompt" style="font-size:16.5px;">${formatPromptHtml(q.prompt)}</div>
                ${isAns && q.promptId ? `<div class="m-kaiwa-id" style="margin-bottom:6px;">Arti: ${esc(q.promptId)}</div>` : ""}
                ${renderMcqOptionsHtml(q.options || [], isAns, picked, q.answer, `data-mdkq="${esc(q.id)}" data-mdkopt`, (opt, oi) => ({
                  mainHtml: formatJpHtml(opt),
                  subHtml: isAns && optsId[oi] ? esc(optsId[oi]) : ""
                }))}
                ${isAns ? `
                  <div class="m-feedback ${isOk ? "is-ok" : "is-bad"}">${isOk ? "✓ Jawaban Tepat!" : `✕ Jawaban Benar: ${"ABCD"[q.answer]}`}</div>
                  ${qaText ? `<div class="m-quick-answer"><strong>⚡ Jawaban Cepat:</strong> ${formatJpHtml(qaText)}</div>` : ""}
                  ${renderOptionBreakdownHtml ? renderOptionBreakdownHtml(q, picked, { clsPrefix: "m-opt-exp", showRomaji: state.showRomaji }) : ""}
                ` : ""}
              </article>
            `;
          }).join("")}

          ${allDone ? renderQuizResultCardHtml({
            eyebrow: `HASIL DOKKAI BAB ${bab} · SESI ${activeSes.session}`,
            score: rightCnt,
            total: qs.length,
            subtitle: `${Math.round((rightCnt / qs.length) * 100)}% · Total Bab ${sum.totalCorrect}/${sum.totalQuestions} (${sum.totalPct}% · ${sum.doneSessions}/${sum.sessionCount} sesi)`,
            actionsHtml: `
              ${nextSes ? `<button type="button" class="m-btn-primary" id="btnMobDokkaiNextSes" style="width:100%; margin-bottom:8px;">Lanjut ke Sesi ${nextSes.session} →</button>` : ""}
              <button type="button" class="${nextSes ? "m-btn-soft" : "m-btn-primary"}" id="btnMobDokkaiReset" style="width:100%;">🔄 Ulangi Sesi ${activeSes.session}</button>
            `
          }) : ""}
        `}
      `;

      app.querySelectorAll("[data-mqsub]").forEach((b) => b.addEventListener("click", () => {
        stopKaiwaPlayback();
        state.mquizSubTab = b.dataset.mqsub;
        renderModulQuizTab(app);
      }));
      app.querySelectorAll("[data-mdkbab]").forEach((b) => b.addEventListener("click", () => {
        stopKaiwaPlayback();
        state.mquizBab = Number(b.dataset.mdkbab) || 1;
        state.dokkaiSession = 1;
        state.dokkaiAnswers = {};
        renderModulQuizTab(app);
      }));
      app.querySelectorAll("[data-mdkses]").forEach((b) => b.addEventListener("click", () => {
        stopKaiwaPlayback();
        state.dokkaiSession = Number(b.dataset.mdkses) || 1;
        renderModulQuizTab(app);
      }));
      const bPlay = document.getElementById("btnMobDokkaiPlay");
      if (bPlay && activeSes) bPlay.addEventListener("click", () => {
        if (state.dokkaiPlaying) { stopKaiwaPlayback(); renderModulQuizTab(app); }
        else {
          playMobileAudioLines(passage.map((l) => ({ jp: l.jp, gender: "female", slot: 0 })), () => {
            if (state.tab === "mquiz" && state.mquizSubTab === "dokkai") renderModulQuizTab(app);
          }, "dokkai");
          renderModulQuizTab(app);
        }
      });
      const bHide = document.getElementById("btnMobDokkaiHideId");
      if (bHide) bHide.addEventListener("click", () => { state.dokkaiHideId = !state.dokkaiHideId; renderModulQuizTab(app); });
      app.querySelectorAll("[data-mdkq]").forEach((b) => b.addEventListener("click", () => {
        const qId = b.dataset.mdkq;
        if (Number.isInteger(state.dokkaiAnswers[qId])) return;
        state.dokkaiAnswers[qId] = Number(b.dataset.mdkopt);
        if (qs.every((q) => Number.isInteger(state.dokkaiAnswers[q.id]))) {
          const right = qs.filter((q) => state.dokkaiAnswers[q.id] === q.answer).length;
          const pct = Math.round((right / Math.max(1, qs.length)) * 100);
          prof.dokkai[bab] = recordSkillSessionScore(prof.dokkai[bab], activeSes.session, right, qs.length, sessions);
          if (typeof recordProfileHistory === "function") {
            recordProfileHistory(prof, {
              kind: "dokkai",
              scope: `bab-${bab}-sesi-${activeSes.session}`,
              label: `Dokkai Bab ${bab} Sesi ${activeSes.session}`,
              correct: right,
              total: qs.length,
              pct
            });
          }
          persistProfile();
        }
        renderModulQuizTab(app);
      }));
      const bNextSes = document.getElementById("btnMobDokkaiNextSes");
      if (bNextSes && nextSes) bNextSes.addEventListener("click", () => {
        stopKaiwaPlayback();
        state.dokkaiSession = nextSes.session;
        renderModulQuizTab(app);
      });
      const bRes = document.getElementById("btnMobDokkaiReset");
      if (bRes) bRes.addEventListener("click", () => {
        qs.forEach((q) => delete state.dokkaiAnswers[q.id]);
        renderModulQuizTab(app);
      });
      return;
    }

    const pool = state.bankCache[bab] || [];
    const bankSeenMap = getSeenBankCounts(bab);
    const bankRoundInfo = summarizeSeenCounts(pool, bankSeenMap);
    const unseenCount = bankRoundInfo.unseenCount;
    const hasBankHistory = bankRoundInfo.totalSeen > 0;
    const isModulRetryRun = state.mquizModeTag === "retry";
    const saved = prof.chapters[bab];
    const title = CHAPTER_TITLES[bab] || `Bab ${bab}`;
    const isRapid = state.mquizModeTag === "rapid";
    const activeCount = getActiveModulTargetCount();
    const countChoices = isRapid ? [20, 25] : [10, 15];

    const topHtml = `
      ${renderBabRailHtml(String(bab), "mqbab", "mquiz")}
      <section class="m-controls-card">
        <div class="m-hud-row">
          <span class="m-modul-status-pill">Bab ${bab} · ${pool.length || "…"} soal bank</span>
          <span class="m-modul-status-pill">${saved ? `Rekor: ${saved.bestPct}%` : "Belum dicoba"} · Baru: ${unseenCount}/${pool.length}</span>
        </div>
        <div class="m-hud-row">
          <span class="m-modul-status-pill" title="Semua soal keluar merata sebelum ronde berikutnya">🔁 Ronde ${bankRoundInfo.round} · ${bankRoundInfo.seenInRound}/${bankRoundInfo.total} keluar · sisa ${bankRoundInfo.remainingInRound}</span>
        </div>
        <div style="font-size:14.5px; font-weight:800; line-height:1.35;">${esc(title)}</div>
        <div class="m-modul-pc-callout">
          <p><strong>📖 Materi Pembahasan &amp; Rumus Cepat Bab ${bab}:</strong> Pembahasan tata bahasa, tabel konjugasi, &amp; Tes Akhir Gabungan 1–25 dibuka khusus di <strong>Versi PC / Tablet</strong> agar fokus belajar tanpa distraksi layar kecil.</p>
          ${!getDeviceInfo().isHardPhone ? `<button type="button" class="m-btn-soft" id="btnModulGoPc" style="width:100%;">💻 Buka Materi Pembahasan Bab ${bab} di Versi PC</button>` : ""}
        </div>
        ${bab === 17 ? `
          <div class="m-chip-row" aria-label="Filter Tema Bab 17">
            ${BAB17_SECTIONS.map((sec) => `
              <button type="button" class="m-chip ${state.mquizSection === sec ? "is-active" : ""}" data-mqsec="${esc(sec)}">${sec === "all" ? "Semua Tema (A–D)" : esc(sec)}</button>
            `).join("")}
          </div>
        ` : ""}
        <div class="m-seg" role="tablist" aria-label="Mode Kuis Modul">
          <button type="button" class="m-seg-btn ${!isRapid ? "is-active" : ""}" data-mqmode="flash">⚡ Flash (10–15)</button>
          <button type="button" class="m-seg-btn ${isRapid ? "is-active" : ""}" data-mqmode="rapid">🚀 Rapid Menengah (20–25)</button>
        </div>
        <div class="m-chip-row">
          <span class="m-setting-label" style="margin-right:4px;">Jumlah Soal:</span>
          ${countChoices.map((cnt) => `
            <button type="button" class="m-chip ${activeCount === cnt ? "is-active" : ""}" data-mqcount="${cnt}">${cnt} Soal</button>
          `).join("")}
        </div>
      </section>
    `;

    let stageHtml = "";
    if (state.bankLoading) {
      stageHtml = `<div class="m-result-card"><p style="margin:0; font-weight:700;">⏳ Memuat bank soal Bab ${bab}...</p></div>`;
    } else if (state.bankError) {
      stageHtml = `
        <div class="m-result-card">
          <p style="margin:0; color:var(--zone-red-fg); font-weight:700;">${esc(state.bankError)}</p>
          <button type="button" class="m-btn-primary" id="btnModulRetryFetch" style="width:100%;">🔄 Coba Muat Lagi</button>
        </div>
      `;
    } else {
      const deck = state.mquizDeck;
      const total = deck.length;
      const cur = deck[state.mquizIdx];
      if (!cur) {
        const actions = [
          state.mquizWrongList.length > 0 ? `<button type="button" class="m-btn-primary" id="btnModulRetryWrong" style="flex:1;">🔁 Ulangi ${state.mquizWrongList.length} Salah</button>` : "",
          `<button type="button" class="m-btn-soft" id="btnModulReplayNew" style="flex:1;">🎯 Lanjut ${activeCount} Soal Baru</button>`,
          hasBankHistory ? `<button type="button" class="m-btn-soft" id="btnModulResetSeen" style="width:100%;">🔄 Reset Riwayat Soal Bab ${bab}</button>` : ""
        ].filter(Boolean).join("");
        stageHtml = renderQuizResultCardHtml({
          eyebrow: `HASIL KUIS MODUL BAB ${bab}`,
          score: state.mquizCorrectCount,
          total,
          subtitle: `${total > 0 ? Math.round((state.mquizCorrectCount / total) * 100) : 0}% · Benar ${state.mquizCorrectCount}, Salah ${state.mquizWrongList.length} · 🔁 Ronde ${bankRoundInfo.round} (${bankRoundInfo.seenInRound}/${bankRoundInfo.total} keluar)`,
          actionsHtml: actions
        });
      } else {
        const answered = state.mquizPicked !== null;
        const isOk = answered && state.mquizPicked === cur.answer;
        const pct = Math.round(((state.mquizIdx + (answered ? 1 : 0)) / Math.max(1, total)) * 100);
        const speakTxt = extractSpeakablePrompt(cur.prompt);
        stageHtml = `
          <div class="m-hud-row">
            <span>Soal ${state.mquizIdx + 1} / ${total}</span>
            <span>Benar: ${state.mquizCorrectCount}</span>
          </div>
          <div class="m-progress-track"><div class="m-progress-fill" style="width:${pct}%"></div></div>
          <article class="m-quiz-card">
            <div class="m-hud-row">
              <span>${esc(cur.badge || `Bab ${bab}`)}</span>
              ${speakTxt ? `<button type="button" class="m-tts-btn" data-mspeak="${esc(speakTxt)}" aria-label="Audio soal">🔊</button>` : ""}
            </div>
            ${isModulRetryRun ? `<div class="m-chip-row" style="margin-bottom:6px;"><span class="m-chip is-warn" style="pointer-events:none;">🔁 Sesi ulang soal salah</span><span class="kbd-hint">Soal ini berasal dari daftar yang pernah kamu lewatkan.</span></div>` : ""}
            <div class="m-quiz-prompt" style="font-size:clamp(18px, 5vw, 22px);">${formatPromptHtml(cur.prompt)}</div>
            ${cur.promptRomaji ? `<div class="m-book-romaji m-romaji">${formatRomajiHtml(cur.promptRomaji)}</div>` : ""}
            ${cur.sub ? `<p class="m-quiz-sub">${esc(cur.sub)}</p>` : ""}
            ${renderMcqOptionsHtml(cur.options || [], answered, state.mquizPicked, cur.answer, "data-mqopt", (opt) => ({
              mainHtml: formatJpHtml(opt.jp),
              subHtml: opt.romaji ? esc(opt.romaji) : ""
            }))}
            ${answered ? (() => {
              const qaText = typeof getQuestionQuickAnswer === "function" ? getQuestionQuickAnswer(cur) : "";
              const autoExpand = !isOk;
              const showBreakdown = autoExpand || state.mquizDetailOpen;
              const breakdownHtml = showBreakdown && typeof renderOptionBreakdownHtml === "function"
                ? renderOptionBreakdownHtml(cur, state.mquizPicked, { clsPrefix: "m-opt-exp", showRomaji: state.showRomaji })
                : "";
              return `
                <div class="m-feedback ${isOk ? "is-ok" : "is-bad"}">${isOk ? "✓ Jawaban Tepat!" : `✕ Jawaban Benar: ${formatJpHtml((cur.options[cur.answer] || {}).jp || "")}`}</div>
                ${qaText ? `<div class="m-quick-answer"><strong>⚡ Jawaban Cepat:</strong> ${formatJpHtml(qaText)}</div>` : ""}
                ${isOk
                  ? `<button type="button" class="m-detail-toggle" id="btnMobToggleOptDetail">${state.mquizDetailOpen ? "📖 Sembunyikan Detail A/B/C/D ▴" : "📖 Lihat Detail A/B/C/D ▾"}</button>`
                  : `<div class="m-setting-label" style="margin-top:2px;">📖 Pembahasan Lengkap · Mengapa Salah &amp; Benar (Otomatis Terbuka):</div>`
                }
                ${showBreakdown && cur.explain && (!cur.optionExplains || !isOk) ? `<div class="m-explain-box">${formatJpHtml(cur.explain)}</div>` : ""}
                ${breakdownHtml}
                <button type="button" class="m-btn-primary" id="btnModulNext" style="width:100%;">${state.mquizIdx + 1 < total ? "Lanjut →" : "Lihat Hasil →"}</button>
              `;
            })() : ""}
          </article>
        `;
      }
    }

    app.innerHTML = `${subSwitcherHtml}${topHtml}${stageHtml}`;

    app.querySelectorAll("[data-mqsub]").forEach((b) => b.addEventListener("click", () => {
      stopKaiwaPlayback();
      state.mquizSubTab = b.dataset.mqsub;
      renderModulQuizTab(app);
    }));
    const btnPc = document.getElementById("btnModulGoPc");
    if (btnPc) btnPc.addEventListener("click", goPcDesktop);
    app.querySelectorAll("[data-mqbab]").forEach((b) => b.addEventListener("click", () => loadModulBank(Number(b.dataset.mqbab), state.mquizModeTag)));
    app.querySelectorAll("[data-mqsec]").forEach((b) => b.addEventListener("click", () => {
      state.mquizSection = b.dataset.mqsec;
      startModulQuizSession(bab, state.mquizModeTag);
      renderModulQuizTab(app);
    }));
    app.querySelectorAll("[data-mqmode]").forEach((b) => b.addEventListener("click", () => {
      const nextMode = b.dataset.mqmode === "rapid" ? "rapid" : "flash";
      if (!Array.isArray(state.bankCache[bab])) loadModulBank(bab, nextMode);
      else {
        startModulQuizSession(bab, nextMode);
        renderModulQuizTab(app);
      }
    }));
    app.querySelectorAll("[data-mqcount]").forEach((b) => b.addEventListener("click", () => {
      const val = Number(b.dataset.mqcount);
      if (state.mquizModeTag === "rapid") state.mquizRapidCount = val === 25 ? 25 : 20;
      else state.mquizFlashCount = val === 15 ? 15 : 10;
      startModulQuizSession(bab, state.mquizModeTag === "rapid" ? "rapid" : "flash");
      renderModulQuizTab(app);
    }));
    const btnRetryFetch = document.getElementById("btnModulRetryFetch");
    if (btnRetryFetch) btnRetryFetch.addEventListener("click", () => loadModulBank(bab, state.mquizModeTag));

    app.querySelectorAll("[data-mqopt]").forEach((b) => b.addEventListener("click", () => {
      if (state.mquizPicked !== null) return;
      const item = state.mquizDeck[state.mquizIdx];
      const pick = Number(b.dataset.mqopt);
      const ok = pick === item.answer;
      state.mquizPicked = pick;
      if (ok) state.mquizCorrectCount += 1;
      else state.mquizWrongList.push(item);
      const isLast = state.mquizIdx + 1 >= state.mquizDeck.length;
      markModulBankSeenAndSave(bab, item.id, isLast, state.mquizCorrectCount, state.mquizDeck.length);
      renderModulQuizTab(app);
    }));
    const btnToggleDetail = document.getElementById("btnMobToggleOptDetail");
    if (btnToggleDetail) {
      btnToggleDetail.addEventListener("click", () => {
        state.mquizDetailOpen = !state.mquizDetailOpen;
        renderModulQuizTab(app);
      });
    }
    const btnNext = document.getElementById("btnModulNext");
    if (btnNext) btnNext.addEventListener("click", () => {
      state.mquizIdx += 1;
      state.mquizPicked = null;
      state.mquizDetailOpen = false;
      renderModulQuizTab(app);
    });
    const btnRetryW = document.getElementById("btnModulRetryWrong");
    if (btnRetryW) btnRetryW.addEventListener("click", () => {
      startModulQuizSession(bab, "retry", [...state.mquizWrongList]);
      renderModulQuizTab(app);
    });
    const btnRepNew = document.getElementById("btnModulReplayNew");
    if (btnRepNew) btnRepNew.addEventListener("click", () => {
      startModulQuizSession(bab, state.mquizModeTag === "rapid" ? "rapid" : "flash");
      renderModulQuizTab(app);
    });
    const btnResetSeen = document.getElementById("btnModulResetSeen");
    if (btnResetSeen) btnResetSeen.addEventListener("click", () => {
      if (prof.seenBankIds) delete prof.seenBankIds[bab];
      if (prof.seenBankCounts) delete prof.seenBankCounts[bab];
      persistProfile();
      startModulQuizSession(bab, state.mquizModeTag === "rapid" ? "rapid" : "flash");
      renderModulQuizTab(app);
    });
  }

  // ===== TAB 4: KAIWA (FULL PC PARITY CONTROLS) =====
  function getActiveMobileKaiwaDialog() {
    if (state.kaiwaSource === "kasual") {
      return KAIWA_CASUAL.find((k) => k.id === state.kaiwaCasualId) || KAIWA_CASUAL[0] || null;
    }
    return KAIWA_DATA[state.kaiwaBab] || KAIWA_DATA[1] || null;
  }

  function resolveMobileKaiwaTempo(role) {
    if (!role) return 1.0;
    if (role.rateBias !== undefined) return role.rateBias;
    if (role.tempo === "tenang") return 0.9;
    if (role.tempo === "lincah") return 1.13;
    return 1.0;
  }

  function playKaiwaSequence(idx) {
    if (state.tab !== "kaiwa" || state.kaiwaQuizActive) return;
    const dialog = getActiveMobileKaiwaDialog();
    if (!dialog || !Array.isArray(dialog.lines) || dialog.lines.length === 0) return;
    if (idx === -2) {
      state.kaiwaPlaying = true;
      state.kaiwaLineIdx = -2;
      renderKaiwaTab(document.getElementById("mApp"));
      if (dialog.intro && state.kaiwaWithIntro) {
        speakText(dialog.intro.tts || dialog.intro.jp, {
          gender: dialog.intro.gender || "female",
          tempo: 0.88,
          onend: () => {
            if (!state.kaiwaPlaying || state.tab !== "kaiwa") return;
            repeatPauseTimer = setTimeout(() => { if (state.kaiwaPlaying) playKaiwaSequence(0); }, 350);
          }
        });
      } else {
        playKaiwaSequence(0);
      }
      return;
    }

    if (idx >= dialog.lines.length) {
      state.kaiwaPlaying = false;
      state.kaiwaLineIdx = -1;
      renderKaiwaTab(document.getElementById("mApp"));
      return;
    }

    state.kaiwaPlaying = true;
    state.kaiwaLineIdx = idx;
    renderKaiwaTab(document.getElementById("mApp"));
    const el = typeof document !== "undefined" && typeof document.querySelector === "function"
      ? document.querySelector(`[data-kline="${idx}"]`)
      : null;
    if (el && typeof el.scrollIntoView === "function") el.scrollIntoView({ behavior: "smooth", block: "center" });

    const line = dialog.lines[idx];
    const role = (dialog.roles || []).find((r) => r.id === line.speakerId) || {};
    const tempo = resolveMobileKaiwaTempo(role);
    const slot = (dialog.roles || []).filter((r) => r.gender === role.gender).findIndex((r) => r.id === role.id);

    const advanceNext = () => {
      if (!state.kaiwaPlaying || state.tab !== "kaiwa") return;
      repeatPauseTimer = setTimeout(() => { if (state.kaiwaPlaying) playKaiwaSequence(idx + 1); }, state.kaiwaRepeatMode ? 1800 : 280);
    };

    if (state.kaiwaMuteGender !== "none" && line.gender === state.kaiwaMuteGender) {
      repeatPauseTimer = setTimeout(advanceNext, 1600);
      return;
    }

    speakText(line.tts || line.jp, {
      gender: line.gender || role.gender || "female",
      tempo,
      slot: Math.max(0, slot),
      onend: advanceNext
    });
  }

  function startMobKaiwaQuiz(questions, label, scopeKey) {
    const arr = Array.isArray(questions) ? questions : [];
    state.kaiwaQuizDeck = arr.map((q) => shuffleQuestionOptions({ ...q, type: "mcq" }, 0));
    state.kaiwaQuizIdx = 0;
    state.kaiwaQuizPicked = null;
    state.kaiwaQuizCorrect = 0;
    state.kaiwaQuizLabel = label || "Kuis Kaiwa";
    state.kaiwaQuizScopeKey = scopeKey || "kaiwa";
    state.kaiwaQuizActive = true;
  }

  function buildMobileKaiwaControlsHtml(dialog, opts) {
    const hasIntro = Boolean(dialog && dialog.intro);
    const quizBtnHtml = (opts && opts.quizBtnHtml) || "";
    const voiceOptionsHtml = (selectedUri) => [
      `<option value="">Otomatis (Router 3-Lapis)</option>`,
      ...jaVoices.map((v) => `<option value="${esc(v.voiceURI)}" ${selectedUri === v.voiceURI ? "selected" : ""}>${esc(v.name)}</option>`)
    ].join("");
    const playLabel = state.kaiwaPlaying
      ? "⏹️ Hentikan Dialog"
      : (hasIntro && state.kaiwaWithIntro ? "▶️ Putar Seluruh Dialog" : "▶️ Putar Dialog dari Awal (0)");

    return `
      <section class="m-kaiwa-controls" aria-label="Kontrol Audio Kaiwa">
        <div class="m-chip-row">
          <button type="button" class="m-btn-primary" id="btnKaiwaPlayToggle" style="flex:1; min-height:42px;">
            ${playLabel}
          </button>
          ${quizBtnHtml}
          ${hasIntro && state.kaiwaWithIntro && !state.kaiwaPlaying ? `<button type="button" class="m-chip" id="btnKaiwaPlayFromZero">⏮️ Baris 1 (0)</button>` : ""}
          ${hasIntro ? `<button type="button" class="m-chip ${state.kaiwaWithIntro ? "is-active" : ""}" id="btnKaiwaIntro">🎙️ Intro CD: ${state.kaiwaWithIntro ? "ON" : "OFF"}</button>` : ""}
          <button type="button" class="m-chip ${state.kaiwaRepeatMode ? "is-active" : ""}" id="btnKaiwaTirukan">🔁 Mode Tirukan: ${state.kaiwaRepeatMode ? "ON" : "OFF"}</button>
          <button type="button" class="m-chip ${state.kaiwaHideId ? "is-active" : ""}" id="btnKaiwaHideArti">${state.kaiwaHideId ? "👁️ Tampilkan Arti" : "🙈 Sembunyikan Arti"}</button>
          <button type="button" class="m-chip ${state.voiceSwapGender ? "is-active" : ""}" id="btnKaiwaSwapVoice">⇄ Tukar Suara Pria ↔ Wanita</button>
          <button type="button" class="m-chip ${state.kaiwaVoicePanelOpen ? "is-active" : ""}" id="btnKaiwaVoicePanel">⚙️ Atur Suara</button>
        </div>
        <div class="m-chip-row">
          <button type="button" class="m-chip ${state.kaiwaMuteGender === "none" ? "is-active" : ""}" data-kmute="none">🔊 Semua Suara</button>
          <button type="button" class="m-chip ${state.kaiwaMuteGender === "male" ? "is-active" : ""}" data-kmute="male">🎭 Bisukan Pria</button>
          <button type="button" class="m-chip ${state.kaiwaMuteGender === "female" ? "is-active" : ""}" data-kmute="female">🎭 Bisukan Wanita</button>
        </div>
        ${state.kaiwaVoicePanelOpen ? `
          <div class="m-voice-panel">
            <div class="m-setting-group">
              <span class="m-setting-label">Kecepatan Audio Jepang</span>
              <div class="m-chip-row">
                <button type="button" class="m-chip ${state.speechRate === 1.0 ? "is-active" : ""}" data-krate="1">🔊 1.0× Normal</button>
                <button type="button" class="m-chip ${state.speechRate === 0.75 ? "is-active" : ""}" data-krate="0.75">🐢 0.75× Pelan</button>
              </div>
            </div>
            <div class="m-setting-group">
              <span class="m-setting-label">Suara Pria</span>
              <select class="m-select" id="mSelVoiceMale">${voiceOptionsHtml(state.voiceMaleURI)}</select>
            </div>
            <div class="m-setting-group">
              <span class="m-setting-label">Suara Wanita</span>
              <select class="m-select" id="mSelVoiceFemale">${voiceOptionsHtml(state.voiceFemaleURI)}</select>
            </div>
          </div>
        ` : ""}
      </section>
    `;
  }

  function buildMobileKaiwaLinesHtml(dialog, opts) {
    const showPolite = Boolean(opts && opts.showPolite);
    const rolesById = Object.fromEntries((dialog.roles || []).map((r) => [r.id, r]));
    return `
      <div class="m-kaiwa-list">
        ${dialog.intro ? `
          <article class="m-kaiwa-bubble ${!state.kaiwaWithIntro ? "is-muted-intro" : ""} ${state.kaiwaLineIdx === -2 ? "is-active-line" : ""}">
            <div class="m-kaiwa-head">
              <span>💿 ${esc(dialog.intro.speaker)}</span>
              <button type="button" class="m-tts-btn" data-mspeak="${esc(dialog.intro.tts || dialog.intro.jp)}" data-mgender="female" data-mtempo="0.88" aria-label="Audio intro">🔊</button>
            </div>
            <div class="m-kaiwa-jp">${formatJpHtml(dialog.intro.jp)}</div>
            <div class="m-book-romaji m-romaji">${esc(dialog.intro.romaji)}</div>
            ${!state.kaiwaHideId ? `<div class="m-kaiwa-id">${esc(dialog.intro.id)}</div>` : ""}
          </article>
        ` : ""}
        ${(dialog.lines || []).map((line, i) => {
          const role = rolesById[line.speakerId] || {};
          const tempo = resolveMobileKaiwaTempo(role);
          const muted = state.kaiwaMuteGender !== "none" && line.gender === state.kaiwaMuteGender;
          const g = line.gender === "female" ? "female" : "male";
          const slot = Math.max(0, (dialog.roles || []).filter((r) => r.gender === role.gender).findIndex((r) => r.id === role.id));
          return `
            <article class="m-kaiwa-bubble ${g === "female" ? "is-female" : ""} ${state.kaiwaLineIdx === i ? "is-active-line" : ""} ${muted ? "is-role-muted" : ""}" data-kline="${i}">
              <div class="m-kaiwa-head">
                <span>${role.avatar || "💬"} ${formatJpHtml(line.speaker)}${muted ? " (Bisukan)" : ""}</span>
                <button type="button" class="m-tts-btn" data-mspeak="${esc(line.tts || line.jp)}" data-mgender="${esc(g)}" data-mtempo="${tempo}" data-mslot="${slot}" aria-label="Audio baris">🔊</button>
              </div>
              <div class="m-kaiwa-jp">${formatJpHtml(line.jp)}</div>
              <div class="m-book-romaji m-romaji">${esc(line.romaji)}</div>
              ${!state.kaiwaHideId ? `<div class="m-kaiwa-id">${esc(line.id)}</div>` : ""}
              ${showPolite && line.politeJp ? `<div class="m-kaiwa-note">Sopan buku: ${formatJpHtml(line.politeJp)}</div>` : ""}
              ${line.note ? `<div class="m-kaiwa-note">${formatJpHtml(line.note)}</div>` : ""}
            </article>
          `;
        }).join("")}
      </div>
    `;
  }

  function wireMobileKaiwaControls(app, opts) {
    const isCasual = Boolean(opts && opts.isCasual);
    const btnPlay = document.getElementById("btnKaiwaPlayToggle");
    if (btnPlay) {
      btnPlay.addEventListener("click", () => {
        if (state.kaiwaPlaying) { stopKaiwaPlayback(); renderKaiwaTab(app); }
        else playKaiwaSequence(isCasual ? 0 : -2);
      });
    }
    const btnFromZero = document.getElementById("btnKaiwaPlayFromZero");
    if (btnFromZero) {
      btnFromZero.addEventListener("click", () => {
        if (state.kaiwaPlaying) { stopKaiwaPlayback(); renderKaiwaTab(app); }
        else playKaiwaSequence(0);
      });
    }
    const btnIntro = document.getElementById("btnKaiwaIntro");
    if (btnIntro) btnIntro.addEventListener("click", () => { state.kaiwaWithIntro = !state.kaiwaWithIntro; renderKaiwaTab(app); });
    document.getElementById("btnKaiwaTirukan").addEventListener("click", () => { state.kaiwaRepeatMode = !state.kaiwaRepeatMode; renderKaiwaTab(app); });
    document.getElementById("btnKaiwaHideArti").addEventListener("click", () => { state.kaiwaHideId = !state.kaiwaHideId; renderKaiwaTab(app); });
    document.getElementById("btnKaiwaSwapVoice").addEventListener("click", () => { state.voiceSwapGender = !state.voiceSwapGender; persistPrefs(); renderKaiwaTab(app); });
    document.getElementById("btnKaiwaVoicePanel").addEventListener("click", () => { state.kaiwaVoicePanelOpen = !state.kaiwaVoicePanelOpen; renderKaiwaTab(app); });
    app.querySelectorAll("[data-kmute]").forEach((b) => b.addEventListener("click", () => { state.kaiwaMuteGender = b.dataset.kmute; renderKaiwaTab(app); }));
    app.querySelectorAll("[data-krate]").forEach((b) => b.addEventListener("click", () => { state.speechRate = Number(b.dataset.krate) === 0.75 ? 0.75 : 1.0; persistPrefs(); renderKaiwaTab(app); }));
    const mSelM = document.getElementById("mSelVoiceMale");
    if (mSelM) mSelM.addEventListener("change", () => { state.voiceMaleURI = mSelM.value; persistPrefs(); });
    const mSelF = document.getElementById("mSelVoiceFemale");
    if (mSelF) mSelF.addEventListener("change", () => { state.voiceFemaleURI = mSelF.value; persistPrefs(); });
  }

  let mobileChoukaiVoicesBound = false;

  function bindMobileChoukaiVoicesChanged(app) {
    if (mobileChoukaiVoicesBound) return;
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    mobileChoukaiVoicesBound = true;
    const handler = () => {
      const prevCount = jaVoices.length;
      detectJaVoices();
      if (jaVoices.length === prevCount) return;
      if (state.tab === "kaiwa" && state.kaiwaSource === "choukai" && !state.choukaiAudioVerified && !state.choukaiAudioTested) {
        renderKaiwaTab(app);
      }
    };
    if (typeof window.speechSynthesis.addEventListener === "function") {
      window.speechSynthesis.addEventListener("voiceschanged", handler);
    } else {
      window.speechSynthesis.onvoiceschanged = handler;
    }
  }

  function renderMobileChoukaiGate(app, sourceToggleHtml, bab, cho, qs) {
    bindMobileChoukaiVoicesChanged(app);
    detectJaVoices();
    const support = assessN5AudioSupport(window);
    const supported = support.supported;
    const hardWarn = Boolean(state.choukaiAudioWarned) || support.hardWarn;
    const voiceLabel = support.voiceLabel;
    const confirmVisible = Boolean(state.choukaiAudioTested);

    app.innerHTML = `
      ${sourceToggleHtml}
      ${renderBabRailHtml(String(bab), "mckbab", "none")}
      <section class="m-kaiwa-meta">
        <div class="m-hud-row"><span>🎧 CHOUKAI BAB ${bab} · TES AUDIO</span><span>${qs.length} soal</span></div>
        <h2 class="m-kaiwa-title">Pastikan Suara Jepang Terdengar Dulu</h2>
        <p style="margin:0; font-size:12.5px; color:var(--color-ink-muted);">Choukai adalah uji dengar murni tanpa teks. Kalau audio tidak berbunyi, latihan ini tidak akan efektif.</p>
      </section>

      <div class="m-choukai-gate-card">
        <div class="m-choukai-gate-status ${hardWarn ? "is-bad" : support.hasJaVoice ? "is-ok" : "is-pending"}">
          <span>Status audio</span>
          <strong>${esc(voiceLabel)}</strong>
        </div>

        ${hardWarn ? `
          <div class="m-choukai-gate-warn" role="alert">
            <strong>⚠️ Audio Tidak Terdeteksi — Choukai Tidak Disarankan</strong>
            <p>Choukai dirancang untuk melatih pendengaran tanpa bantuan teks. Tanpa suara Jepang, kamu hanya akan menebak dari tulisan.</p>
            <ul>
              <li>Cek volume tab dan volume perangkat.</li>
              <li>Aktifkan paket suara TTS Jepang (ja-JP), misalnya Google TTS.</li>
              <li>Coba Chrome di Android/Windows/macOS yang mendukung suara Jepang.</li>
            </ul>
          </div>
        ` : ""}

        <button type="button" class="m-btn-primary" id="btnMobChoukaiTestAudio" style="width:100%;" ${supported ? "" : "disabled"}>🔊 Tes Bunyi Audio Sekarang</button>
        <div class="m-choukai-gate-status-text" id="mobChoukaiTestStatus">Contoh: 「こんにちは。テストです。」</div>

        <div id="mobChoukaiConfirmRow" style="${confirmVisible ? "" : "display:none;"}">
          <button type="button" class="m-btn-primary" id="btnMobChoukaiAudioOk" style="width:100%;">✓ Suara Terdengar Jelas → Masuk Choukai</button>
          <button type="button" class="m-btn-soft" id="btnMobChoukaiAudioFail" style="width:100%;">✕ Tidak Bunyi / Patah-Patah</button>
        </div>

        <div class="m-choukai-gate-fallback">
          <button type="button" class="m-chip" id="btnMobChoukaiGoDokkai">📖 Dokkai Bab ${bab}</button>
          <button type="button" class="m-chip" id="btnMobChoukaiGoKaiwa">💬 Kaiwa Teks</button>
          <button type="button" class="m-chip" id="btnMobChoukaiForceTranscript">📜 Mode Transkrip</button>
          ${hardWarn ? `<button type="button" class="m-chip" id="btnMobChoukaiRetryAudio">🔄 Tes Ulang</button>` : ""}
        </div>
      </div>
    `;

    const testBtn = document.getElementById("btnMobChoukaiTestAudio");
    if (testBtn) testBtn.addEventListener("click", () => {
      if (!supported) return;
      state.choukaiAudioTested = true;
      const statusEl = document.getElementById("mobChoukaiTestStatus");
      if (statusEl) statusEl.textContent = "Memutar contoh audio…";
      const confirmRow = document.getElementById("mobChoukaiConfirmRow");
      if (confirmRow) confirmRow.style.display = "";
      speakText("こんにちは。テストです。", {
        btn: testBtn,
        gender: "female",
        watchdog: true,
        onstart: () => {
          const el = document.getElementById("mobChoukaiTestStatus");
          if (el) el.textContent = "🔊 Sedang memutar suara Jepang…";
        },
        onend: () => {
          const el = document.getElementById("mobChoukaiTestStatus");
          if (el) el.textContent = "Selesai. Apakah kamu mendengar suara Jepang dengan jelas?";
        },
        onerror: () => {
          state.choukaiAudioWarned = true;
          renderKaiwaTab(app);
        }
      });
    });
    const okBtn = document.getElementById("btnMobChoukaiAudioOk");
    if (okBtn) okBtn.addEventListener("click", () => {
      state.choukaiAudioVerified = true;
      state.choukaiAudioWarned = false;
      state.choukaiForceTranscript = false;
      renderKaiwaTab(app);
    });
    const failBtn = document.getElementById("btnMobChoukaiAudioFail");
    if (failBtn) failBtn.addEventListener("click", () => {
      state.choukaiAudioWarned = true;
      stopKaiwaPlayback();
      renderKaiwaTab(app);
    });
    const dokkaiBtn = document.getElementById("btnMobChoukaiGoDokkai");
    if (dokkaiBtn) dokkaiBtn.addEventListener("click", () => {
      stopKaiwaPlayback();
      state.tab = "mquiz";
      state.mquizSubTab = "dokkai";
      state.mquizBab = bab;
      renderCurrentTab();
    });
    const kaiwaBtn = document.getElementById("btnMobChoukaiGoKaiwa");
    if (kaiwaBtn) kaiwaBtn.addEventListener("click", () => {
      stopKaiwaPlayback();
      state.tab = "kaiwa";
      state.kaiwaSource = "buku";
      state.kaiwaBab = bab;
      renderCurrentTab();
    });
    const transcriptBtn = document.getElementById("btnMobChoukaiForceTranscript");
    if (transcriptBtn) transcriptBtn.addEventListener("click", () => {
      state.choukaiAudioVerified = true;
      state.choukaiForceTranscript = true;
      renderKaiwaTab(app);
    });
    const retryBtn = document.getElementById("btnMobChoukaiRetryAudio");
    if (retryBtn) retryBtn.addEventListener("click", () => {
      state.choukaiAudioWarned = false;
      state.choukaiAudioTested = false;
      renderKaiwaTab(app);
    });
  }

  function renderKaiwaTab(app) {
    syncRoute();
    const isCasual = state.kaiwaSource === "kasual";
    const isChoukai = state.kaiwaSource === "choukai";
    const sourceToggleHtml = `
      <div class="m-seg" role="tablist" aria-label="Sumber Kaiwa">
        <button type="button" class="m-seg-btn ${!isCasual && !isChoukai ? "is-active" : ""}" data-kwsrc="buku">📖 Buku (1–25)</button>
        <button type="button" class="m-seg-btn ${isCasual ? "is-active" : ""}" data-kwsrc="kasual">💬 Kasual (${KAIWA_CASUAL.length})</button>
        <button type="button" class="m-seg-btn ${isChoukai ? "is-active" : ""}" data-kwsrc="choukai">🎧 Choukai (25)</button>
      </div>
    `;

    if (state.kaiwaQuizActive) {
      const deck = state.kaiwaQuizDeck || [];
      const total = deck.length;
      if (total === 0 || state.kaiwaQuizIdx >= total) {
        app.innerHTML = `${sourceToggleHtml}${renderQuizResultCardHtml({
          eyebrow: `HASIL · ${esc(state.kaiwaQuizLabel.toUpperCase())}`,
          score: state.kaiwaQuizCorrect,
          total,
          actionsHtml: `
            <button type="button" class="m-btn-primary" id="btnMobKwQuizRetry" style="flex:1;">🔁 Ulangi</button>
            <button type="button" class="m-btn-soft" id="btnMobKwQuizBack" style="flex:1;">← Kembali ke Dialog</button>
          `
        })}`;
        const br = document.getElementById("btnMobKwQuizRetry");
        if (br) br.addEventListener("click", () => { startMobKaiwaQuiz(state.kaiwaQuizDeck, state.kaiwaQuizLabel, state.kaiwaQuizScopeKey); renderKaiwaTab(app); });
        const bb = document.getElementById("btnMobKwQuizBack");
        if (bb) bb.addEventListener("click", () => { state.kaiwaQuizActive = false; renderKaiwaTab(app); });
      } else {
        const q = deck[state.kaiwaQuizIdx];
        const answered = state.kaiwaQuizPicked !== null;
        const isOk = answered && state.kaiwaQuizPicked === q.answer;
        const qaText = typeof getQuestionQuickAnswer === "function" ? getQuestionQuickAnswer(q) : "";
        const breakdownHtml = answered && !isOk && typeof renderOptionBreakdownHtml === "function"
          ? renderOptionBreakdownHtml(q, state.kaiwaQuizPicked, { clsPrefix: "m-opt-exp", showRomaji: state.showRomaji })
          : "";
        app.innerHTML = `
          ${sourceToggleHtml}
          <div class="m-hud-row"><span>${esc(state.kaiwaQuizLabel)}</span><span>Soal ${state.kaiwaQuizIdx + 1}/${total}</span></div>
          <article class="m-quiz-card">
            <div class="m-hud-row">
              <button type="button" class="m-chip" id="btnMobKwQuizBack">← Dialog</button>
              ${q.speakText ? `<button type="button" class="m-tts-btn" data-mspeak="${esc(q.speakText)}">🔊</button>` : ""}
            </div>
            <div class="m-quiz-prompt" style="font-size:17px;">${formatPromptHtml(q.prompt)}</div>
            ${renderMcqOptionsHtml(q.options || [], answered, state.kaiwaQuizPicked, q.answer, "data-mkwq", (opt) => ({
              mainHtml: formatJpHtml(opt.jp),
              subHtml: opt.romaji ? esc(opt.romaji) : ""
            }))}
            ${answered ? `
              <div class="m-feedback ${isOk ? "is-ok" : "is-bad"}">${isOk ? "✓ Tepat!" : "✕ Belum tepat:"}</div>
              ${qaText ? `<div class="m-quick-answer"><strong>⚡ Jawaban Cepat:</strong> ${formatJpHtml(qaText)}</div>` : ""}
              ${breakdownHtml}
              <button type="button" class="m-btn-primary" id="btnMobKwQuizNext" style="width:100%;">${state.kaiwaQuizIdx + 1 < total ? "Lanjut →" : "Lihat Hasil →"}</button>
            ` : ""}
          </article>
        `;
        app.querySelectorAll("[data-mkwq]").forEach((b) => b.addEventListener("click", () => {
          if (state.kaiwaQuizPicked !== null) return;
          const idx = Number(b.dataset.mkwq);
          state.kaiwaQuizPicked = idx;
          if (idx === q.answer) state.kaiwaQuizCorrect += 1;
          if (state.kaiwaQuizIdx + 1 >= state.kaiwaQuizDeck.length) {
            const prof = activeProfile();
            const pct = total > 0 ? Math.round((state.kaiwaQuizCorrect / total) * 100) : 0;
            const prev = prof.kaiwa[state.kaiwaQuizScopeKey];
            prof.kaiwa[state.kaiwaQuizScopeKey] = {
              correct: !prev || pct >= prev.bestPct ? state.kaiwaQuizCorrect : prev.correct,
              total,
              bestPct: prev ? Math.max(prev.bestPct, pct) : pct,
              attempts: (prev && prev.attempts ? prev.attempts : 0) + 1
            };
            if (typeof recordProfileHistory === "function") {
              recordProfileHistory(prof, { kind: "kaiwa", scope: state.kaiwaQuizScopeKey, label: state.kaiwaQuizLabel, correct: state.kaiwaQuizCorrect, total, pct });
            }
            persistProfile();
          }
          renderKaiwaTab(app);
        }));
        const bn = document.getElementById("btnMobKwQuizNext");
        if (bn) bn.addEventListener("click", () => { state.kaiwaQuizIdx += 1; state.kaiwaQuizPicked = null; renderKaiwaTab(app); });
        const bk = document.getElementById("btnMobKwQuizBack");
        if (bk) bk.addEventListener("click", () => { state.kaiwaQuizActive = false; renderKaiwaTab(app); });
      }
      app.querySelectorAll("[data-kwsrc]").forEach((b) => b.addEventListener("click", () => {
        state.kaiwaSource = b.dataset.kwsrc;
        state.kaiwaQuizActive = false;
        renderKaiwaTab(app);
      }));
      return;
    }

    if (isChoukai) {
      const bab = state.kaiwaBab || 1;
      const prof = activeProfile();
      ensureExtendedProfileFields(prof);
      const cho = CHOUKAI_DATA[String(bab)] || CHOUKAI_DATA[bab];
      const sessions = cho ? getSkillSessions(cho) : [];
      const activeSes = sessions.find((s) => s.session === state.choukaiSession) || sessions[0] || null;
      if (activeSes) state.choukaiSession = activeSes.session;
      const nextSes = activeSes ? (sessions.find((s) => s.session > activeSes.session) || null) : null;
      const sum = summarizeSkillBabProgress(prof.choukai[bab], sessions);
      const sesProg = activeSes ? sum.bySession[String(activeSes.session)] : null;
      const qs = (activeSes && activeSes.questions) || [];
      const mobSesLabel = (s) => s.session === 1 ? "Sesi 1 · Dasar" : s.session === 2 ? "Sesi 2 · Kerja/Harian" : s.session === 3 ? "Sesi 3 · Tantangan" : `Sesi ${s.session}`;
      const sessionChipsHtml = sessions.length > 1 ? `
        <div class="m-chip-row" style="margin:6px 0;" role="tablist" aria-label="Pilih Sesi Choukai">
          ${sessions.map((s) => {
            const sp = sum.bySession[String(s.session)];
            const isAct = activeSes && s.session === activeSes.session;
            const badge = sp && sp.done ? `✓ ${sp.bestPct}%` : `${(s.questions || []).length} soal`;
            return `<button type="button" class="m-chip ${isAct ? "is-active" : ""}" data-mckses="${s.session}" role="tab" aria-selected="${isAct}">${esc(mobSesLabel(s))} (${esc(badge)})</button>`;
          }).join("")}
        </div>
      ` : "";

      if (!cho || !activeSes || !qs.length) {
        app.innerHTML = `${sourceToggleHtml}${renderBabRailHtml(String(bab), "mckbab", "none")}<div class="m-result-card"><p>Choukai Bab ${bab} belum tersedia.</p></div>`;
      } else if (state.choukaiIdx >= qs.length) {
        const right = qs.filter((q) => state.choukaiAnswers[q.id] === q.answer).length;
        app.innerHTML = `
          ${sourceToggleHtml}
          ${renderBabRailHtml(String(bab), "mckbab", "none")}
          ${sessionChipsHtml ? `<section class="m-controls-card" style="padding:10px 12px;">${sessionChipsHtml}</section>` : ""}
          ${renderQuizResultCardHtml({
            eyebrow: `HASIL CHOUKAI BAB ${bab} · SESI ${activeSes.session}`,
            score: right,
            total: qs.length,
            subtitle: `${Math.round((right / qs.length) * 100)}% · Total Bab ${sum.totalCorrect}/${sum.totalQuestions} (${sum.totalPct}% · ${sum.doneSessions}/${sum.sessionCount} sesi)`,
            actionsHtml: `
              ${nextSes ? `<button type="button" class="m-btn-primary" id="btnMobChoukaiNextSes" style="width:100%; margin-bottom:8px;">Lanjut ke Sesi ${nextSes.session} →</button>` : ""}
              <button type="button" class="${nextSes ? "m-btn-soft" : "m-btn-primary"}" id="btnMobChoukaiRestart" style="width:100%;">🔄 Ulangi Sesi ${activeSes.session}</button>
            `
          })}
        `;
        const bNextSes = document.getElementById("btnMobChoukaiNextSes");
        if (bNextSes && nextSes) bNextSes.addEventListener("click", () => {
          stopKaiwaPlayback();
          state.choukaiSession = nextSes.session;
          state.choukaiIdx = 0;
          renderKaiwaTab(app);
        });
        document.getElementById("btnMobChoukaiRestart").addEventListener("click", () => {
          stopKaiwaPlayback();
          state.choukaiIdx = 0;
          qs.forEach((q) => {
            delete state.choukaiAnswers[q.id];
            delete state.choukaiShowTranscript[q.id];
          });
          renderKaiwaTab(app);
        });
      } else if (!state.choukaiAudioVerified) {
        renderMobileChoukaiGate(app, sourceToggleHtml, bab, cho, qs);
      } else {
        const q = qs[state.choukaiIdx];
        const picked = state.choukaiAnswers[q.id];
        const isAns = Number.isInteger(picked);
        const isOk = isAns && picked === q.answer;
        const revealQuestion = isAns || Boolean(state.choukaiForceTranscript);
        const optsId = Array.isArray(q.optionsId) ? q.optionsId : [];
        const qaText = typeof getQuestionQuickAnswer === "function" ? getQuestionQuickAnswer(q) : q.quickAnswer;
        const showTrans = Boolean(revealQuestion && state.choukaiShowTranscript[q.id] !== false);

        app.innerHTML = `
          ${sourceToggleHtml}
          ${renderBabRailHtml(String(bab), "mckbab", "none")}
          <section class="m-kaiwa-meta">
            ${sessionChipsHtml}
            <div class="m-hud-row">
              <span>🎧 CHOUKAI BAB ${bab} · SESI ${activeSes.session} · ${state.choukaiIdx + 1}/${qs.length}</span>
              <span>Total: ${sum.totalCorrect}/${sum.totalQuestions} · ${sum.totalPct}% · ${sum.doneSessions}/${sum.sessionCount}</span>
            </div>
            <h2 class="m-kaiwa-title">${formatJpHtml(activeSes.title || cho.title)}</h2>
            <p style="margin:0; font-size:12.5px; color:var(--color-ink-muted);">${revealQuestion ? `Situasi: ${esc(q.situation)}` : "🎧 Situasi & pertanyaan dibacakan lewat audio — teksnya terbuka setelah kamu menjawab."}${sesProg && sesProg.done ? ` · Terbaik Sesi ${activeSes.session}: ${sesProg.bestPct}%` : ""}</p>
          </section>

          <section class="m-choukai-box">
            <div style="font-size:13px; font-weight:700;">${state.choukaiPlaying ? "🔊 Audio Percakapan Berjalan..." : "🎧 Dengarkan Audio Soal (Tanpa Teks)"}</div>
            <div style="font-size:12px; color:var(--color-ink-muted);">${isAns ? "Sudah dijawab — transkrip terbuka di bawah." : "Dengarkan dulu sebelum menjawab. Transkrip terbuka setelah menjawab."}</div>
            <div class="m-chip-row">
              <button type="button" class="m-btn-primary" id="btnMobChoukaiPlay" style="flex:1;">${state.choukaiPlaying ? "⏹️ Hentikan Audio" : "🎧 Putar Audio Soal"}</button>
              <button type="button" class="m-chip ${state.speechRate === 1.0 ? "is-active" : ""}" data-mckrate="1">🔊 1.0×</button>
              <button type="button" class="m-chip ${state.speechRate === 0.75 ? "is-active" : ""}" data-mckrate="0.75">🐢 0.75×</button>
              <button type="button" class="m-chip ${state.voiceSwapGender ? "is-active" : ""}" id="btnMobChoukaiSwap">⇄ Tukar</button>
              <button type="button" class="m-chip" id="btnMobChoukaiOpenGate">${state.choukaiForceTranscript ? "🎧 Mode Dengar" : "🎧 Tes Audio"}</button>
            </div>
          </section>

          <article class="m-quiz-card">
            <div class="m-hud-row">
              <span>${esc(q.mondaiLabel)}${state.choukaiForceTranscript ? " · 📜 Mode Transkrip" : ""}</span>
              ${revealQuestion ? `<button type="button" class="m-tts-btn" data-mspeak="${esc(q.prompt)}">🔊</button>` : ""}
            </div>
            ${revealQuestion ? `
              <div class="m-quiz-prompt" style="font-size:16.5px;">${formatPromptHtml(q.prompt)}</div>
              <div class="m-book-romaji m-romaji" style="margin-bottom:4px;">${esc(q.promptRomaji || jpFuriganaToRomaji(q.prompt))}</div>
              ${q.promptId ? `<div class="m-kaiwa-id" style="margin-bottom:6px;">Arti: ${esc(q.promptId)}</div>` : ""}
            ` : `
              <div class="m-choukai-listen-card">
                <div style="font-size:22px;" aria-hidden="true">🎧</div>
                <div>
                  <strong>Pertanyaan dibacakan melalui audio</strong>
                  <p>Dengarkan percakapan dan pertanyaan sebelum memilih A/B/C/D. Teks pertanyaan &amp; situasi terbuka setelah kamu menjawab.</p>
                </div>
                <button type="button" class="m-chip" id="btnMobChoukaiReplayPrompt">🔊 Putar Ulang Pertanyaan</button>
              </div>
            `}
            ${renderMcqOptionsHtml(q.options || [], isAns, picked, q.answer, "data-mckopt", (opt, oi) => {
              const optRomaji = (Array.isArray(q.optionsRomaji) && q.optionsRomaji[oi]) || jpFuriganaToRomaji(opt);
              return {
                mainHtml: formatJpHtml(opt),
                subHtml: optRomaji ? esc(optRomaji) : "",
                noteHtml: isAns && optsId[oi] ? esc(optsId[oi]) : ""
              };
            })}
            ${isAns ? `
              <div class="m-feedback ${isOk ? "is-ok" : "is-bad"}">${isOk ? "✓ Jawaban Tepat!" : `✕ Jawaban Benar: ${"ABCD"[q.answer]}`}</div>
              ${qaText ? `<div class="m-quick-answer"><strong>⚡ Jawaban Cepat:</strong> ${formatJpHtml(qaText)}</div>` : ""}
              ${renderOptionBreakdownHtml ? renderOptionBreakdownHtml(q, picked, { clsPrefix: "m-opt-exp", showRomaji: state.showRomaji }) : ""}
            ` : ""}
            ${revealQuestion ? `
              <div class="m-choukai-trans">
                <div class="m-hud-row"><strong>📜 Transkrip Audio</strong><button type="button" class="m-chip" id="btnMobChoukaiTrans">${showTrans ? "Sembunyikan" : "Tampilkan"}</button></div>
                ${showTrans ? (q.audioLines || []).map((l) => `
                  <div class="m-dokkai-row">
                    <div style="flex:1; min-width:0;">
                      <div style="font-size:11.5px; font-weight:700; color:var(--color-ink-muted);">${formatJpHtml(l.speaker)}</div>
                      <div class="m-kaiwa-jp" style="font-size:14.5px;">${formatJpHtml(l.jp)}</div>
                      <div class="m-book-romaji m-romaji">${esc(l.romaji || jpFuriganaToRomaji(l.jp))}</div>
                      <div class="m-kaiwa-id">${esc(l.id)}</div>
                    </div>
                    <button type="button" class="m-tts-btn" data-mspeak="${esc(l.jp)}" data-mgender="${esc(l.gender || "female")}">🔊</button>
                  </div>
                `).join("") : ""}
              </div>
            ` : ""}
            ${isAns ? `<button type="button" class="m-btn-primary" id="btnMobChoukaiNext" style="width:100%;">${state.choukaiIdx + 1 < qs.length ? "Soal Berikutnya →" : "Lihat Hasil Choukai →"}</button>` : ""}
          </article>
        `;

        const choukaiQueue = () => {
          const lines = (q.audioLines || []).slice();
          if (!revealQuestion) lines.push({ jp: q.prompt, tts: q.prompt, gender: "female", slot: 2 });
          return lines;
        };
        const bPlay = document.getElementById("btnMobChoukaiPlay");
        if (bPlay) bPlay.addEventListener("click", () => {
          if (state.choukaiPlaying) { stopKaiwaPlayback(); renderKaiwaTab(app); }
          else {
            playMobileAudioLines(choukaiQueue(), () => {
              if (state.tab === "kaiwa" && state.kaiwaSource === "choukai") renderKaiwaTab(app);
            }, "choukai");
            renderKaiwaTab(app);
          }
        });
        const bOpenGate = document.getElementById("btnMobChoukaiOpenGate");
        if (bOpenGate) bOpenGate.addEventListener("click", () => {
          stopKaiwaPlayback();
          state.choukaiAudioVerified = false;
          state.choukaiForceTranscript = false;
          state.choukaiAudioTested = false;
          renderKaiwaTab(app);
        });
        app.querySelectorAll("[data-mckrate]").forEach((b) => b.addEventListener("click", () => {
          state.speechRate = Number(b.dataset.mckrate) === 0.75 ? 0.75 : 1.0;
          persistPrefs();
          renderKaiwaTab(app);
        }));
        const bReplay = document.getElementById("btnMobChoukaiReplayPrompt");
        if (bReplay) bReplay.addEventListener("click", () => {
          speakText(q.prompt, { btn: bReplay, gender: "female", slot: 2, tempo: 0.95 });
        });
        const bSwap = document.getElementById("btnMobChoukaiSwap");
        if (bSwap) bSwap.addEventListener("click", () => { state.voiceSwapGender = !state.voiceSwapGender; persistPrefs(); renderKaiwaTab(app); });
        app.querySelectorAll("[data-mckopt]").forEach((b) => b.addEventListener("click", () => {
          if (Number.isInteger(state.choukaiAnswers[q.id])) return;
          stopKaiwaPlayback();
          state.choukaiAnswers[q.id] = Number(b.dataset.mckopt);
          if (qs.every((item) => Number.isInteger(state.choukaiAnswers[item.id]))) {
            const right = qs.filter((item) => state.choukaiAnswers[item.id] === item.answer).length;
            const pct = Math.round((right / Math.max(1, qs.length)) * 100);
            prof.choukai[bab] = recordSkillSessionScore(prof.choukai[bab], activeSes.session, right, qs.length, sessions);
            if (typeof recordProfileHistory === "function") {
              recordProfileHistory(prof, {
                kind: "choukai",
                scope: `bab-${bab}-sesi-${activeSes.session}`,
                label: `Choukai Bab ${bab} Sesi ${activeSes.session}`,
                correct: right,
                total: qs.length,
                pct
              });
            }
            persistProfile();
          }
          renderKaiwaTab(app);
        }));
        const bTr = document.getElementById("btnMobChoukaiTrans");
        if (bTr) bTr.addEventListener("click", () => { state.choukaiShowTranscript[q.id] = !showTrans; renderKaiwaTab(app); });
        const bNx = document.getElementById("btnMobChoukaiNext");
        if (bNx) bNx.addEventListener("click", () => { stopKaiwaPlayback(); state.choukaiIdx += 1; renderKaiwaTab(app); });
      }

      app.querySelectorAll("[data-kwsrc]").forEach((b) => b.addEventListener("click", () => {
        stopKaiwaPlayback();
        state.kaiwaSource = b.dataset.kwsrc;
        state.kaiwaQuizActive = false;
        renderKaiwaTab(app);
      }));
      app.querySelectorAll("[data-mckbab]").forEach((b) => b.addEventListener("click", () => {
        stopKaiwaPlayback();
        state.kaiwaBab = Number(b.dataset.mckbab) || 1;
        state.choukaiSession = 1;
        state.choukaiIdx = 0;
        state.choukaiAnswers = {};
        state.choukaiShowTranscript = {};
        renderKaiwaTab(app);
      }));
      app.querySelectorAll("[data-mckses]").forEach((b) => b.addEventListener("click", () => {
        stopKaiwaPlayback();
        state.choukaiSession = Number(b.dataset.mckses) || 1;
        state.choukaiIdx = 0;
        renderKaiwaTab(app);
      }));
      return;
    }

    if (isCasual) {
      const sc = KAIWA_CASUAL.find((k) => k.id === state.kaiwaCasualId) || KAIWA_CASUAL[0];
      if (!sc) {
        app.innerHTML = `${sourceToggleHtml}<div class="m-result-card"><p>Data Kaiwa Kasual belum dimuat.</p></div>`;
        return;
      }
      detectJaVoices();
      const prof = activeProfile();
      const savedScore = prof.kaiwa[sc.id];
      const casualQuizBtn = Array.isArray(sc.quiz) && sc.quiz.length > 0
        ? `<button type="button" class="m-btn-soft" id="btnMobStartCasualQuiz">⚡ Kuis (${sc.quiz.length})</button>`
        : "";
      app.innerHTML = `
        ${sourceToggleHtml}
        <div class="m-pill-rail" role="tablist">
          ${KAIWA_CASUAL.map((item) => `
            <button type="button" class="m-rail-pill ${item.id === sc.id ? "is-active" : ""} ${prof.kaiwa[item.id] && prof.kaiwa[item.id].bestPct >= 80 ? "is-done" : ""}" data-mkwcas="${esc(item.id)}">${item.no}. ${esc(item.category)}</button>
          `).join("")}
        </div>
        <section class="m-kaiwa-meta">
          <div class="m-hud-row"><span>KAIWA KASUAL #${sc.no}</span><span>${savedScore ? `Kuis: ${savedScore.bestPct}%` : `${sc.lines.length} baris`}</span></div>
          <h2 class="m-kaiwa-title">${formatJpHtml(sc.title)}</h2>
          <p style="margin:0; font-size:12.5px; color:var(--color-ink-muted);">${esc(sc.scene)}</p>
        </section>
        <div class="m-desktop-note">💡 ${formatJpHtml(sc.levelNote || "")}</div>
        ${buildMobileKaiwaControlsHtml(sc, { quizBtnHtml: casualQuizBtn })}
        ${buildMobileKaiwaLinesHtml(sc, { showPolite: true })}
        ${Array.isArray(sc.tips) && sc.tips.length > 0 ? `
          <div class="m-desktop-note" style="margin-top:10px;">
            <strong>💡 Tips Kasual:</strong>
            <ul style="margin:6px 0 0 18px; padding:0;">${sc.tips.map((t) => `<li>${formatJpHtml(t)}</li>`).join("")}</ul>
          </div>
        ` : ""}
      `;
      app.querySelectorAll("[data-kwsrc]").forEach((b) => b.addEventListener("click", () => {
        stopKaiwaPlayback();
        state.kaiwaSource = b.dataset.kwsrc;
        state.kaiwaQuizActive = false;
        renderKaiwaTab(app);
      }));
      app.querySelectorAll("[data-mkwcas]").forEach((b) => b.addEventListener("click", () => {
        stopKaiwaPlayback();
        state.kaiwaCasualId = b.dataset.mkwcas;
        renderKaiwaTab(app);
      }));
      const bq = document.getElementById("btnMobStartCasualQuiz");
      if (bq) bq.addEventListener("click", () => {
        stopKaiwaPlayback();
        startMobKaiwaQuiz(sc.quiz, `Kuis Kasual · ${sc.category}`, sc.id);
        renderKaiwaTab(app);
      });
      wireMobileKaiwaControls(app, { isCasual: true });
      return;
    }

    const dialog = KAIWA_DATA[state.kaiwaBab] || KAIWA_DATA[1];
    const bookQuizItems = KAIWA_BOOK_QUIZ[String(dialog.bab)] || KAIWA_BOOK_QUIZ[dialog.bab] || [];
    detectJaVoices();
    const bookQuizBtn = bookQuizItems.length > 0
      ? `<button type="button" class="m-btn-soft" id="btnMobStartBookKaiwaQuiz">⚡ Kuis (${bookQuizItems.length})</button>`
      : "";

    app.innerHTML = `
      ${sourceToggleHtml}
      ${renderBabRailHtml(String(state.kaiwaBab), "kwbab", "none")}
      <section class="m-kaiwa-meta">
        <div class="m-hud-row"><span>DIALOG BAB ${dialog.bab}</span><span>${dialog.lines.length} baris</span></div>
        <h2 class="m-kaiwa-title">${formatJpHtml(dialog.title)}</h2>
        <p style="margin:0; font-size:12.5px; color:var(--color-ink-muted);">${esc(dialog.scene)}</p>
      </section>

      ${buildMobileKaiwaControlsHtml(dialog, { quizBtnHtml: bookQuizBtn })}
      ${buildMobileKaiwaLinesHtml(dialog, { showPolite: false })}
    `;

    app.querySelectorAll("[data-kwsrc]").forEach((b) => b.addEventListener("click", () => {
      stopKaiwaPlayback();
      state.kaiwaSource = b.dataset.kwsrc;
      state.kaiwaQuizActive = false;
      renderKaiwaTab(app);
    }));
    const btnStartBookQ = document.getElementById("btnMobStartBookKaiwaQuiz");
    if (btnStartBookQ) {
      btnStartBookQ.addEventListener("click", () => {
        stopKaiwaPlayback();
        startMobKaiwaQuiz(bookQuizItems, `Kuis Kaiwa Bab ${dialog.bab}`, `buku-${dialog.bab}`);
        renderKaiwaTab(app);
      });
    }
    app.querySelectorAll("[data-kwbab]").forEach((b) => b.addEventListener("click", () => {
      stopKaiwaPlayback();
      state.kaiwaBab = Number(b.dataset.kwbab) || 1;
      renderCurrentTab();
    }));
    wireMobileKaiwaControls(app, { isCasual: false });
  }

  // ===== TAB 5: REFERENSI (11 KATEGORI + INTERACTIVE WIDGETS + KUIS) =====
  function startRefQuiz(cat, isMix) {
    const pool = isMix ? shuffleCopy(REFERENCES.flatMap((r) => r.questions)).slice(0, 20) : [...(cat.questions || [])];
    state.refTab = "kuis";
    state.refQuizIsMix = Boolean(isMix);
    state.refQuizDeck = pool;
    state.refQuizIdx = 0;
    state.refQuizAnswered = false;
    state.refQuizPicked = null;
    state.refQuizInput = "";
    state.refQuizOk = false;
    state.refQuizCorrectCount = 0;
  }

  const REF_GROUPS = [
    { id: "waktu_angka", label: "🔢 Angka, Waktu & Tata Bahasa", ids: ["angka", "tanggal", "tanya_adverbia", "antonim", "antonim_doushi", "sinonim_n5", "imbuhan_dasar_n5", "konjugasi_partikel", "pronomina_kosoado", "konjungsi_n5"] },
    { id: "keseharian", label: "🏠 Rumah, Makanan & Tubuh", ids: ["warna", "makanan", "keluarga", "tubuh", "olahraga", "rumah"] },
    { id: "kota_kerja", label: "🚉 Kota, Transpor & Profesi", ids: ["stasiun", "kota", "profesi", "atm_pos", "lalu_lintas", "depato_libur"] },
    { id: "budaya_mensetsu", label: "🎭 Salam, Budaya & Mensetsu", ids: ["budaya", "aisatsu", "survival", "aksi_sapaan", "mensetsu"] }
  ];

  function renderRefsTab(app) {
    syncRoute();
    const isMensetsu = state.refId === "mensetsu";
    const cat = REFERENCES.find((r) => r.id === state.refId) || REFERENCES[0];
    if (!cat && !isMensetsu) { app.innerHTML = `<div class="m-result-card"><p>Data Referensi tidak tersedia.</p></div>`; return; }
    const prof = activeProfile();
    const practicedSet = new Set((prof.mensetsu && prof.mensetsu.practicedIds) || []);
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

    const groupTabsHtml = `
      <div class="m-chip-row" style="margin-bottom:8px;">
        <button type="button" class="m-chip ${activeGroupId === "all" ? "is-active" : ""}" data-mrefgroup="all">📚 Semua (${REFERENCES.length + 1})</button>
        ${REF_GROUPS.map((g) => `
          <button type="button" class="m-chip ${activeGroupId === g.id ? "is-active" : ""}" data-mrefgroup="${esc(g.id)}">${esc(g.label)} (${countForGroup(g)})</button>
        `).join("")}
      </div>
    `;

    const gridHtml = `
      ${groupTabsHtml}
      <div class="m-ref-grid">
        ${visibleRefs.map((r) => {
          const sc = prof.refs[r.id];
          return `
            <button type="button" class="m-ref-cat-btn ${!isMensetsu && r.id === cat.id ? "is-active" : ""}" data-refid="${esc(r.id)}">
              <div style="font-size:20px;">${r.icon}</div>
              <div class="m-ref-cat-title">${esc(r.title)}</div>
              <div class="m-ref-cat-meta">${sc ? `Skor ${sc.bestPct}% · ` : ""}${r.questions.length} soal kuis</div>
            </button>
          `;
        }).join("")}
        ${showMensetsuCard ? `
        <button type="button" class="m-ref-cat-btn ${isMensetsu ? "is-active" : ""}" data-refid="mensetsu">
          <div style="font-size:20px;">🎤</div>
          <div class="m-ref-cat-title">Mensetsu (33)</div>
          <div class="m-ref-cat-meta">${practicedSet.size}/33 dilatih · 10 kuis</div>
        </button>
        ` : ""}
      </div>
      <div class="m-mode-rail">
        ${isMensetsu ? `
          <button type="button" class="m-mode-btn ${state.mensetsuMode === "list" && !state.refQuizIsMix ? "is-active" : ""}" id="tabMobRefMateri">1. Daftar 33</button>
          <button type="button" class="m-mode-btn ${state.mensetsuMode === "quiz" && !state.refQuizIsMix ? "is-active" : ""}" id="tabMobRefKuis">2. Kuis (10)</button>
        ` : `
          <button type="button" class="m-mode-btn ${state.refTab === "materi" ? "is-active" : ""}" id="tabMobRefMateri">1. Materi &amp; Kartu</button>
          <button type="button" class="m-mode-btn ${state.refTab === "kuis" && !state.refQuizIsMix ? "is-active" : ""}" id="tabMobRefKuis">2. Kuis (${cat.questions.length} Soal)</button>
        `}
        <button type="button" class="m-mode-btn ${state.refTab === "kuis" && state.refQuizIsMix ? "is-active" : ""}" id="btnMobRefMix">🎲 Acak (20 Soal)</button>
      </div>
    `;

    let bodyHtml = "";
    if (isMensetsu && !(state.refTab === "kuis" && state.refQuizIsMix)) {
      bodyHtml = getMobMensetsuHtml(prof, practicedSet);
    } else if (state.refTab === "materi") {
      let widgetHtml = "";
      if (cat.interactiveWidget === "number_converter") {
        const res = numberToJapanese(state.refConverterVal);
        widgetHtml = `
          <section class="m-widget-box">
            <strong style="font-size:13.5px;">🔢 Konverter Angka (0–99.999)</strong>
            <input type="number" min="0" max="99999" class="m-text-input" id="mRefNumInput" value="${state.refConverterVal}">
            <div class="m-chip-row">
              ${[300, 600, 800, 3000, 3800, 8600, 10000].map((v) => `<button type="button" class="m-chip" data-rpreset="${v}">${v}</button>`).join("")}
            </div>
            <div class="m-hud-row" id="mRefNumResult">
              <div>
                <div style="font-family:var(--font-jp); font-size:18px; font-weight:800;">${esc(res.jp)}</div>
                <div class="m-book-romaji m-romaji">${esc(res.romaji)} · ${esc(res.note)}</div>
              </div>
              <button type="button" class="m-tts-btn" data-mspeak="${esc(res.jp)}">🔊</button>
            </div>
          </section>
        `;
      } else if (cat.interactiveWidget === "date_picker") {
        const [dJp, dRom, isSpec] = DATE_READINGS[state.refSelectedDate];
        widgetHtml = `
          <section class="m-widget-box">
            <strong style="font-size:13.5px;">📅 Kalender Tanggal 1–31 (Oranye = Pengecualian)</strong>
            <div class="m-date-grid">
              ${Array.from({ length: 31 }, (_, i) => i + 1).map((d) => `
                <button type="button" class="m-date-btn ${DATE_READINGS[d][2] ? "is-special" : ""} ${d === state.refSelectedDate ? "is-selected" : ""}" data-rdate="${d}">${d}日</button>
              `).join("")}
            </div>
            <div class="m-hud-row">
              <div>
                <div style="font-family:var(--font-jp); font-size:17px; font-weight:800;">${state.refSelectedDate}日 = ${esc(dJp)}</div>
                <div class="m-book-romaji m-romaji">${esc(dRom)} ${isSpec ? "(Pengecualian!)" : "(Normal)"}</div>
              </div>
              <button type="button" class="m-tts-btn" data-mspeak="${esc(dJp)}">🔊</button>
            </div>
          </section>
        `;
      }

      bodyHtml = `
        <div class="m-desktop-note">💡 <strong>Tips:</strong> ${esc(cat.tip)}</div>
        ${widgetHtml}
        <button type="button" class="m-btn-soft ${state.refFlashcardMode ? "is-active" : ""}" id="btnMobRefFlash">
          ${state.refFlashcardMode ? "🙈 Mode Flashcard: ON (Ketuk kartu untuk intip)" : "🃏 Sembunyikan Arti (Latihan Hafalan)"}
        </button>
        ${(cat.groups || []).map((grp) => `
          <div class="m-setting-group">
            <span class="m-setting-label">${esc(grp.name)}</span>
            <div class="m-book-list">
              ${(grp.items || []).map((it) => `
                <div class="m-ref-card ${state.refFlashcardMode ? "is-flash-hidden" : ""}" data-rflip="1">
                  ${grp.isColor && it.hex ? `<span class="m-color-swatch" style="background:${it.hex};" aria-hidden="true"></span>` : ""}
                  <div class="m-book-main">
                    <div class="m-book-jp">${esc(it.jp)} ${it.kanji && it.kanji !== "—" ? `<span class="m-book-kanji">(${esc(it.kanji)})</span>` : ""}</div>
                    <div class="m-book-romaji m-romaji">${esc(it.romaji)}</div>
                    <div class="m-book-arti m-ref-arti">${esc(it.arti)}</div>
                  </div>
                  <button type="button" class="m-tts-btn" data-mspeak="${esc(it.jp)}" aria-label="Audio">🔊</button>
                </div>
              `).join("")}
            </div>
          </div>
        `).join("")}
      `;
    } else {
      const deck = state.refQuizDeck;
      const total = deck.length;
      const cur = deck[state.refQuizIdx];
      if (!cur) {
        const pct = total > 0 ? Math.round((state.refQuizCorrectCount / total) * 100) : 0;
        if (!state.refQuizIsMix && total > 0) {
          const prev = prof.refs[cat.id];
          prof.refs[cat.id] = {
            correct: !prev || pct >= prev.bestPct ? state.refQuizCorrectCount : prev.correct,
            total,
            bestPct: prev ? Math.max(prev.bestPct, pct) : pct
          };
          persistProfile();
        }
        bodyHtml = renderQuizResultCardHtml({
          eyebrow: state.refQuizIsMix ? "HASIL KUIS ACAK REFERENSI" : `HASIL KUIS ${esc(cat.title.toUpperCase())}`,
          score: state.refQuizCorrectCount,
          total,
          actionsHtml: `<button type="button" class="m-btn-primary" id="btnMobRefReplay" style="width:100%;">🎲 Ulangi Kuis</button>`
        });
      } else {
        const answered = state.refQuizAnswered;
        const pctBar = Math.round(((state.refQuizIdx + (answered ? 1 : 0)) / total) * 100);
        bodyHtml = `
          <div class="m-hud-row"><span>Soal ${state.refQuizIdx + 1} / ${total}</span><span>Benar: ${state.refQuizCorrectCount}</span></div>
          <div class="m-progress-track"><div class="m-progress-fill" style="width:${pctBar}%"></div></div>
          <article class="m-quiz-card">
            <div class="m-hud-row">
              <span>${esc(cur.badge || cat.title)}</span>
              ${hasJapaneseText(cur.prompt) ? `<button type="button" class="m-tts-btn" data-mspeak="${esc(cur.prompt)}">🔊</button>` : ""}
            </div>
            <div class="m-quiz-prompt" style="font-size:19px;">${formatJpHtml(cur.prompt)}</div>
            ${cur.promptRomaji ? `<div class="m-book-romaji m-romaji">${esc(cur.promptRomaji)}</div>` : ""}
            <p style="margin:0; font-size:13px; color:var(--color-ink-muted);">${esc(cur.sub || "")}</p>
            ${cur.type === "mcq"
              ? renderMcqOptionsHtml(cur.options, answered, state.refQuizPicked, cur.answer, "data-ropt", (opt) => ({
                  mainHtml: formatJpHtml(opt.jp),
                  subHtml: opt.romaji ? esc(opt.romaji) : ""
                }))
              : `
                <form class="m-recall-form" id="mRefInputForm">
                  <input type="text" class="m-text-input ${answered ? (state.refQuizOk ? "is-correct" : "is-wrong") : ""}" id="mRefTextInput" value="${esc(state.refQuizInput)}" placeholder="${esc(sanitizeInputPlaceholder(cur))}" autocomplete="off" ${answered ? "disabled" : ""}>
                  ${!answered ? `<button type="submit" class="m-btn-primary" style="width:100%;">Cek Jawaban</button>` : ""}
                </form>
              `}
            ${answered ? `
              <div class="m-feedback ${state.refQuizOk ? "is-ok" : "is-bad"}">${esc(cur.explain || (state.refQuizOk ? "✓ Tepat!" : `✕ Jawaban: ${cur.displayAnswer || ""}`))}</div>
              <button type="button" class="m-btn-primary" id="btnMobRefNext" style="width:100%;">${state.refQuizIdx + 1 < total ? "Lanjut →" : "Lihat Hasil →"}</button>
            ` : ""}
          </article>
        `;
      }
    }

    app.innerHTML = `${gridHtml}${bodyHtml}`;

    app.querySelectorAll("[data-mrefgroup]").forEach((b) => b.addEventListener("click", () => {
      state.refGroupFilter = b.dataset.mrefgroup || "all";
      renderRefsTab(app);
    }));
    app.querySelectorAll("[data-refid]").forEach((b) => b.addEventListener("click", () => {
      state.refId = b.dataset.refid;
      state.refTab = "materi";
      state.refQuizIsMix = false;
      if (state.refId === "mensetsu") state.mensetsuMode = "list";
      renderRefsTab(app);
    }));
    document.getElementById("tabMobRefMateri").addEventListener("click", () => {
      state.refTab = "materi";
      state.refQuizIsMix = false;
      if (isMensetsu) state.mensetsuMode = "list";
      renderRefsTab(app);
    });
    document.getElementById("tabMobRefKuis").addEventListener("click", () => {
      if (isMensetsu) {
        state.refTab = "kuis";
        state.refQuizIsMix = false;
        state.mensetsuMode = "quiz";
        state.mensetsuQuizDeck = buildMensetsuQuizDeck(MENSETSU_DATA.questions);
        state.mensetsuQuizIdx = 0;
        state.mensetsuQuizPicked = null;
        state.mensetsuQuizCorrect = 0;
      } else {
        startRefQuiz(cat, false);
      }
      renderRefsTab(app);
    });
    document.getElementById("btnMobRefMix").addEventListener("click", () => { startRefQuiz(cat, true); renderRefsTab(app); });
    if (isMensetsu && !(state.refTab === "kuis" && state.refQuizIsMix)) {
      bindMobMensetsuEvents(app, prof);
    }

    const btnFlash = document.getElementById("btnMobRefFlash");
    if (btnFlash) btnFlash.addEventListener("click", () => { state.refFlashcardMode = !state.refFlashcardMode; renderRefsTab(app); });
    app.querySelectorAll("[data-rflip]").forEach((c) => c.addEventListener("click", (e) => {
      if (e.target.closest && e.target.closest("button")) return;
      if (state.refFlashcardMode) c.classList.toggle("is-flash-hidden");
    }));

    const numIn = document.getElementById("mRefNumInput");
    if (numIn) numIn.addEventListener("input", () => { state.refConverterVal = Number(numIn.value) || 0; renderRefsTab(app); });
    app.querySelectorAll("[data-rpreset]").forEach((b) => b.addEventListener("click", () => { state.refConverterVal = Number(b.dataset.rpreset) || 0; renderRefsTab(app); }));
    app.querySelectorAll("[data-rdate]").forEach((b) => b.addEventListener("click", () => {
      state.refSelectedDate = Number(b.dataset.rdate) || 1;
      speakText(DATE_READINGS[state.refSelectedDate][0]);
      renderRefsTab(app);
    }));

    app.querySelectorAll("[data-ropt]").forEach((b) => b.addEventListener("click", () => {
      if (state.refQuizAnswered) return;
      const cur = state.refQuizDeck[state.refQuizIdx];
      const pick = Number(b.dataset.ropt);
      const ok = pick === cur.answer;
      state.refQuizPicked = pick;
      state.refQuizOk = ok;
      state.refQuizAnswered = true;
      if (ok) state.refQuizCorrectCount += 1;
      renderRefsTab(app);
    }));
    const refForm = document.getElementById("mRefInputForm");
    if (refForm) refForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (state.refQuizAnswered) return;
      const val = (document.getElementById("mRefTextInput") || {}).value || "";
      const cleaned = norm(val);
      if (!cleaned) return;
      const cur = state.refQuizDeck[state.refQuizIdx];
      const ok = Array.isArray(cur.accepted) && cur.accepted.some((a) => norm(a) === cleaned);
      state.refQuizInput = val;
      state.refQuizOk = ok;
      state.refQuizAnswered = true;
      if (ok) state.refQuizCorrectCount += 1;
      renderRefsTab(app);
    });
    const btnRefNext = document.getElementById("btnMobRefNext");
    if (btnRefNext) btnRefNext.addEventListener("click", () => {
      state.refQuizIdx += 1;
      state.refQuizAnswered = false;
      state.refQuizPicked = null;
      state.refQuizInput = "";
      state.refQuizOk = false;
      if (state.refQuizIdx >= state.refQuizDeck.length && typeof recordProfileHistory === "function") {
        recordProfileHistory(activeProfile(), {
          kind: "refs",
          scope: state.refQuizIsMix ? "mix" : cat.id,
          label: state.refQuizIsMix ? "Referensi Acak (20)" : `Referensi · ${cat.title}`,
          correct: state.refQuizCorrectCount,
          total: state.refQuizDeck.length
        });
        persistProfile();
      }
      renderRefsTab(app);
    });
    const btnRefRep = document.getElementById("btnMobRefReplay");
    if (btnRefRep) btnRefRep.addEventListener("click", () => { startRefQuiz(cat, state.refQuizIsMix); renderRefsTab(app); });
  }

  // ===== TAB 6: KANA PRACTICE =====
  function getKanaPool(setKey) {
    const extract = (rows, script) => (rows || []).flatMap((r) => (r.cells || []).filter(Boolean).map((c) => ({ ...c, script })));
    const hira = extract(KANA_DATA.hiraganaRows, "Hiragana");
    const kata = extract(KANA_DATA.katakanaRows, "Katakana");
    if (setKey === "katakana") return kata;
    if (setKey === "mix") return shuffleCopy([...hira, ...kata]);
    return hira;
  }

  function rebuildKanaDeck() {
    const raw = getKanaPool(state.kanaSet);
    state.kanaDeck = shuffleCopy(raw);
    state.kanaIdx = 0;
    state.kanaFlipped = false;
    state.kanaHistory = [];
    if (!state.kanaSpotChar && raw.length > 0) state.kanaSpotChar = raw[0];
  }

  function startKanaGuessQuiz() {
    const basePool = getKanaPool(state.kanaSet);
    if (state.kanaGuessGoal === "loop") {
      state.kanaQuizDeck = buildLoopedDeck(basePool, sanitizeLoopTarget(state.kanaGuessLoopTarget));
    } else {
      const raw = shuffleCopy(basePool);
      state.kanaQuizDeck = raw.slice(0, Math.min(15, raw.length));
    }
    state.kanaQuizIdx = 0;
    state.kanaQuizCorrect = 0;
    state.kanaQuizPickedIdx = null;
    state.kanaGuessTotalDone = 0;
    state.kanaGuessStreak = 0;
    state.kanaGuessFinished = false;
    prepareKanaGuessOptions();
  }

  function prepareKanaGuessOptions() {
    const item = state.kanaQuizDeck[state.kanaQuizIdx];
    if (!item) return;
    const pool = getKanaPool(state.kanaSet);
    const confSet = new Set();
    KANA_CONFUSABLE_GROUPS.forEach((grp) => { if (grp.includes(item.k)) grp.forEach((ch) => confSet.add(ch)); });
    const priority = shuffleCopy(pool.filter((x) => x.k !== item.k && x.r !== item.r && confSet.has(x.k)));
    const others = shuffleCopy(pool.filter((x) => x.k !== item.k && x.r !== item.r && !confSet.has(x.k)));
    const picks = [];
    const seenR = new Set([item.r]);
    for (const c of priority.concat(others)) {
      if (picks.length >= 3) break;
      if (!seenR.has(c.r)) { seenR.add(c.r); picks.push(c); }
    }
    const four = shuffleCopy([item, ...picks]);
    state.kanaQuizOptions = four;
    state.kanaQuizCorrectIdx = four.findIndex((x) => x.k === item.k);
    state.kanaQuizPickedIdx = null;
  }

  function fetchLazyMobAsset(cacheField, relPath, rerenderFn) {
    if (state[cacheField]) return Promise.resolve(state[cacheField]);
    state.lazyErrorMsg = "";
    return fetch(`../data/${relPath}?v=${BANK_VERSION}`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        state[cacheField] = data;
        if (typeof rerenderFn === "function") rerenderFn();
        return data;
      })
      .catch((err) => {
        state.lazyErrorMsg = `Gagal memuat ${relPath} (${err && err.message ? err.message : "offline"}).`;
        if (typeof rerenderFn === "function") rerenderFn();
        return null;
      });
  }

  function prepareMobTownDeck(districts, overridePool) {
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
    state.townMcqOpts = [];
  }

  function prepareMobWriterDeck(chars) {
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

  function mountMobileStrokeWriter({ stageId, statusId, char, charData, outline, kind, leniency, hintAfter, silentMode, onMastered }) {
    const stageEl = document.getElementById(stageId);
    const statusEl = document.getElementById(statusId);
    const setStatus = (txt) => { if (statusEl) statusEl.textContent = txt; };
    if (!stageEl || !charData) {
      setStatus("Data goresan huruf tidak tersedia.");
      return null;
    }
    const writer = createStrokeWriterSession(stageEl, char, charData, {
      size: 240,
      showOutline: outline,
      drawingWidth: 18,
      leniency: Number(leniency) || 1.3,
      showHintAfterMisses: Number(hintAfter) || 3
    });
    if (!writer) {
      setStatus("Engine koreksi goresan sedang disiapkan...");
      return null;
    }
    const startQuiz = () => {
      setStatus(silentMode
        ? `⚡ Tulis dari ingatan (${charData.strokes.length} goresan · 3× salah baru petunjuk).`
        : `✍️ Gambar "${char}" di kotak (${charData.strokes.length} goresan).`);
      writer.quiz({
        onMistake: (sd) => {
          setStatus(`⚠️ Goresan ke-${(sd.strokeNum || 0) + 1} meleset (${sd.totalMistakes || 1} salah · 3× baru petunjuk).`);
        },
        onCorrectStroke: (sd) => {
          const total = (sd.strokeNum || 0) + (sd.strokesRemaining || 0) + 1;
          setStatus(`✓ Goresan ${sd.strokeNum + 1}/${total} tepat!`);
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
          persistProfile();
          setStatus(res && res.mastered
            ? `🎉 Mantap! "${char}" (${mistakes} salah) ditandai Dikuasai!`
            : `✓ Selesai "${char}" (${mistakes} salah).`);
          if (typeof onMastered === "function") onMastered(res, mistakes);
        }
      });
    };
    return { writer, startQuiz, setStatus };
  }

  function renderKanaTab(app) {
    syncRoute();
    const isBasicMode = state.kanaMode === "swipe" || state.kanaMode === "guess" || state.kanaMode === "chart";
    const setRail = isBasicMode ? `
      <div class="m-pill-rail" role="tablist">
        <button type="button" class="m-rail-pill ${state.kanaSet === "hiragana" ? "is-active" : ""}" data-knset="hiragana">あ Hiragana (46)</button>
        <button type="button" class="m-rail-pill ${state.kanaSet === "katakana" ? "is-active" : ""}" data-knset="katakana">ア Katakana (46)</button>
        <button type="button" class="m-rail-pill ${state.kanaSet === "mix" ? "is-active" : ""}" data-knset="mix">✨ Campur (92)</button>
      </div>
    ` : "";
    const modeRail = `
      <div class="m-pill-rail" role="tablist">
        <button type="button" class="m-rail-pill ${state.kanaMode === "swipe" ? "is-active" : ""}" data-knmode="swipe">👆 Swipe</button>
        <button type="button" class="m-rail-pill ${state.kanaMode === "guess" ? "is-active" : ""}" data-knmode="guess">🎯 Tebak</button>
        <button type="button" class="m-rail-pill ${state.kanaMode === "chart" ? "is-active" : ""}" data-knmode="chart">🔤 Papan</button>
        <button type="button" class="m-rail-pill ${state.kanaMode === "town" ? "is-active" : ""}" data-knmode="town">🏘️ Town</button>
        <button type="button" class="m-rail-pill ${state.kanaMode === "tulis" ? "is-active" : ""}" data-knmode="tulis">✍️ Tulis</button>
        <button type="button" class="m-rail-pill ${state.kanaMode === "baca" ? "is-active" : ""}" data-knmode="baca">📖 Baca 10</button>
        <button type="button" class="m-rail-pill ${state.kanaMode === "kanji" ? "is-active" : ""}" data-knmode="kanji">🈯 Kanji Bab 1–25</button>
      </div>
    `;
    const isMobKanaFocus = (state.kanaMode === "town" && state.townActive) || (state.kanaMode === "tulis" && state.writerMode === "quiz" && state.writerQuizActive);
    const topBar = isMobKanaFocus ? "" : `${modeRail}${setRail}`;

    if (state.kanaMode === "swipe") {
      const deck = state.kanaDeck;
      const total = deck.length;
      const cur = deck[state.kanaIdx];
      if (!cur) {
        app.innerHTML = `${topBar}<div class="m-result-card"><div class="m-result-score" style="font-size:24px;">Semua ${total} Huruf Selesai!</div><button type="button" class="m-btn-primary" id="btnKanaSwipeReset" style="width:100%;">🔄 Acak Ulang</button></div>`;
        document.getElementById("btnKanaSwipeReset").addEventListener("click", () => { rebuildKanaDeck(); renderKanaTab(app); });
      } else {
        const flip = state.kanaFlipped;
        app.innerHTML = `
          ${topBar}
          <div class="m-hud-row"><span>Huruf ${state.kanaIdx + 1} / ${total} (${cur.script})</span><span>Hafal: ${state.kanaMastered.size}</span></div>
          <div class="m-progress-track"><div class="m-progress-fill" style="width:${Math.round((state.kanaIdx / Math.max(1, total)) * 100)}%"></div></div>
          <div class="m-swipe-deck-wrap">
            <div class="m-swipe-stage">
              <article class="m-swipe-card ${flip ? "is-flipped" : ""}" id="mKanaCard">
                <span class="m-stamp m-stamp-ok" aria-hidden="true">✅ HAFAL</span>
                <span class="m-stamp m-stamp-again" aria-hidden="true">🔁 ULANG</span>
                <div class="m-swipe-top"><span>${cur.script}</span><button type="button" class="m-tts-btn" data-mspeak="${esc(cur.k)}">🔊</button></div>
                <div class="m-swipe-center">
                  <div class="m-kana-glyph-xl">${esc(cur.k)}</div>
                  ${flip ? `<div class="m-swipe-arti" style="font-size:26px;">"${esc(cur.r)}"</div><div class="m-swipe-kanji">${esc(cur.w)} (${esc(cur.wr)}) — ${esc(cur.wa)}</div>` : ""}
                </div>
                <div class="m-swipe-bottom-hint">${flip ? "← Ulang · Hafal →" : "Ketuk huruf untuk cek bacaan"}</div>
              </article>
            </div>
            <div class="m-swipe-actions">
              <button type="button" class="m-act-round" id="btnKanaUndo" ${state.kanaHistory.length === 0 ? "disabled" : ""}>↩</button>
              <button type="button" class="m-act-again" id="btnKanaAgain">🔁 Ulang</button>
              <button type="button" class="m-act-round" data-mspeak="${esc(cur.w)}">🔊</button>
              <button type="button" class="m-act-know" id="btnKanaKnow">✓ Hafal</button>
            </div>
          </div>
        `;
        const commitKana = (known) => {
          state.kanaHistory.push(state.kanaIdx);
          if (known) { state.kanaMastered.add(cur.k); state.kanaReview.delete(cur.k); }
          else { state.kanaMastered.delete(cur.k); state.kanaReview.add(cur.k); }
          state.kanaIdx += 1;
          state.kanaFlipped = false;
          renderKanaTab(app);
        };
        attachSwipeHandlers(document.getElementById("mKanaCard"), commitKana, () => {
          state.kanaFlipped = !state.kanaFlipped;
          if (state.kanaFlipped && state.kotobaAutoAudio) speakText(cur.k);
          renderKanaTab(app);
        });
        document.getElementById("btnKanaKnow").addEventListener("click", () => commitKana(true));
        document.getElementById("btnKanaAgain").addEventListener("click", () => commitKana(false));
        document.getElementById("btnKanaUndo").addEventListener("click", () => {
          const p = state.kanaHistory.pop();
          if (p !== undefined) { state.kanaIdx = p; state.kanaFlipped = false; renderKanaTab(app); }
        });
      }
    } else if (state.kanaMode === "guess") {
      const isGuessLoop = state.kanaGuessGoal === "loop";
      const guessLoopVal = sanitizeLoopTarget(state.kanaGuessLoopTarget);
      const isGuessInf = isGuessLoop && guessLoopVal === 0;
      const deckTotal = state.kanaQuizDeck.length;
      const cur = !state.kanaGuessFinished && state.kanaQuizIdx < deckTotal ? state.kanaQuizDeck[state.kanaQuizIdx] : null;
      const dirRow = `
        <div class="m-pill-rail">
          <button type="button" class="m-rail-pill ${state.kanaDir === "jp2rom" ? "is-active" : ""}" data-kndir="jp2rom">あ → abc</button>
          <button type="button" class="m-rail-pill ${state.kanaDir === "rom2jp" ? "is-active" : ""}" data-kndir="rom2jp">abc → あ</button>
          <button type="button" class="m-rail-pill ${!isGuessLoop ? "is-active" : ""}" data-kngoal="test">📝 Testing (15)</button>
          <button type="button" class="m-rail-pill ${isGuessLoop ? "is-active" : ""}" data-kngoal="loop">🔁 Hafalan Loop</button>
        </div>
        ${isGuessLoop ? `
          <div class="m-custom-box">
            <div class="m-loop-row">
              <span style="font-size:12px; color:var(--color-ink-muted);">Loop:</span>
              ${[[1,"1×"],[2,"2×"],[3,"3×"],[5,"5×"],[0,"♾️"]].map(([lv, lbl]) => `
                <button type="button" class="m-chip ${guessLoopVal === lv ? "is-active" : ""}" data-knloop="${lv}">${esc(lbl)}</button>
              `).join("")}
              <input type="number" min="1" max="20" id="mobGuessLoopInput" class="m-loop-input" value="${guessLoopVal > 0 ? guessLoopVal : ""}" placeholder="N×" />
              ${isGuessInf && state.kanaGuessTotalDone > 0 ? `<button type="button" class="m-chip is-warn" id="btnMobGuessFinishInf">🏁 Selesai</button>` : ""}
            </div>
          </div>
        ` : ""}
      `;
      if (!cur) {
        const resTotal = isGuessLoop ? state.kanaGuessTotalDone : deckTotal;
        app.innerHTML = `${topBar}${dirRow}${renderQuizResultCardHtml({
          eyebrow: isGuessLoop ? "HASIL HAFALAN LOOP KANA" : "HASIL TEBAK HURUF",
          score: state.kanaQuizCorrect,
          total: resTotal,
          actionsHtml: `<button type="button" class="m-btn-primary" id="btnKanaQuizReplay" style="width:100%;">🎲 Ulangi Sesi Ini</button>`
        })}`;
        document.getElementById("btnKanaQuizReplay").addEventListener("click", () => { startKanaGuessQuiz(); renderKanaTab(app); });
      } else {
        const answered = state.kanaQuizPickedIdx !== null;
        const isOk = answered && state.kanaQuizPickedIdx === state.kanaQuizCorrectIdx;
        const askGlyph = state.kanaDir !== "rom2jp";
        app.innerHTML = `
          ${topBar}${dirRow}
          <div class="m-hud-row">
            <span>${isGuessInf ? `♾️ Dijawab: ${state.kanaGuessTotalDone} · 🔥 ${state.kanaGuessStreak}` : `Soal ${state.kanaQuizIdx + 1} / ${deckTotal}`}</span>
            <span>Benar: ${state.kanaQuizCorrect}</span>
          </div>
          <article class="m-quiz-card">
            <div class="m-hud-row"><span>${askGlyph ? "Huruf apa ini?" : "Pilih huruf:"}</span>${!askGlyph || answered ? `<button type="button" class="m-tts-btn" data-mspeak="${esc(cur.k)}">🔊</button>` : ""}</div>
            <div style="text-align:center;">${askGlyph ? `<div class="m-kana-glyph-xl">${esc(cur.k)}</div>` : `<div class="m-kana-glyph-xl" style="font-size:48px;">"${esc(cur.r)}"</div>`}</div>
            ${renderMcqOptionsHtml(state.kanaQuizOptions, answered, state.kanaQuizPickedIdx, state.kanaQuizCorrectIdx, "data-knopt", (opt) => ({
              mainHtml: esc(askGlyph ? opt.r : opt.k),
              subHtml: ""
            }))}
            ${answered ? `<div class="m-feedback ${isOk ? "is-ok" : "is-bad"}">${esc(cur.k)} = "${esc(cur.r)}" (${esc(cur.w)})</div><button type="button" class="m-btn-primary" id="btnKanaGuessNext" style="width:100%;">Lanjut →</button>` : ""}
          </article>
        `;
        app.querySelectorAll("[data-knopt]").forEach((b) => b.addEventListener("click", () => {
          if (state.kanaQuizPickedIdx !== null) return;
          const idx = Number(b.dataset.knopt);
          state.kanaQuizPickedIdx = idx;
          state.kanaGuessTotalDone += 1;
          if (idx === state.kanaQuizCorrectIdx) {
            state.kanaQuizCorrect += 1;
            state.kanaGuessStreak += 1;
          } else {
            state.kanaGuessStreak = 0;
            if (isGuessLoop) queueRequeueItem(state.kanaQuizDeck, state.kanaQuizIdx, cur, 2);
          }
          if (state.kotobaAutoAudio) speakText(cur.k);
          renderKanaTab(app);
        }));
        const nextBtn = document.getElementById("btnKanaGuessNext");
        if (nextBtn) nextBtn.addEventListener("click", () => {
          state.kanaQuizIdx += 1;
          if (isGuessInf && state.kanaQuizIdx >= state.kanaQuizDeck.length) {
            state.kanaQuizDeck.push(...shuffleCopy(getKanaPool(state.kanaSet)));
          }
          if (state.kanaQuizIdx < state.kanaQuizDeck.length) prepareKanaGuessOptions();
          else if (typeof recordProfileHistory === "function") {
            recordProfileHistory(activeProfile(), {
              kind: "kana",
              scope: state.kanaSet,
              label: `Tebak Kana (${state.kanaSet})`,
              correct: state.kanaQuizCorrect,
              total: isGuessLoop ? state.kanaGuessTotalDone : state.kanaQuizDeck.length
            });
            persistProfile();
          }
          renderKanaTab(app);
        });
      }
      app.querySelectorAll("[data-kngoal]").forEach((b) => b.addEventListener("click", () => {
        state.kanaGuessGoal = b.dataset.kngoal;
        startKanaGuessQuiz();
        renderKanaTab(app);
      }));
      app.querySelectorAll("[data-knloop]").forEach((b) => b.addEventListener("click", () => {
        state.kanaGuessLoopTarget = sanitizeLoopTarget(b.dataset.knloop);
        startKanaGuessQuiz();
        renderKanaTab(app);
      }));
      const gLoopIn = document.getElementById("mobGuessLoopInput");
      if (gLoopIn) gLoopIn.addEventListener("change", () => {
        state.kanaGuessLoopTarget = sanitizeLoopTarget(gLoopIn.value);
        startKanaGuessQuiz();
        renderKanaTab(app);
      });
      const bFinG = document.getElementById("btnMobGuessFinishInf");
      if (bFinG) bFinG.addEventListener("click", () => {
        state.kanaGuessFinished = true;
        if (typeof recordProfileHistory === "function" && state.kanaGuessTotalDone > 0) {
          recordProfileHistory(activeProfile(), {
            kind: "kana",
            scope: state.kanaSet,
            label: `Tebak Kana Infinite (${state.kanaSet})`,
            correct: state.kanaQuizCorrect,
            total: state.kanaGuessTotalDone
          });
          persistProfile();
        }
        renderKanaTab(app);
      });
    } else if (state.kanaMode === "chart") {
      const rows = state.kanaSet === "katakana" ? KANA_DATA.katakanaRows : state.kanaSet === "mix" ? [...KANA_DATA.hiraganaRows, ...KANA_DATA.katakanaRows] : KANA_DATA.hiraganaRows;
      const flat = rows.flatMap((r) => r.cells || []).filter(Boolean);
      const spot = state.kanaSpotChar && flat.some((c) => c.k === state.kanaSpotChar.k) ? state.kanaSpotChar : flat[0];
      state.kanaSpotChar = spot;
      app.innerHTML = `
        ${topBar}
        ${spot ? `<div class="m-kana-spotlight"><div style="display:flex; align-items:center; gap:12px;"><div class="m-kana-spot-char">${esc(spot.k)}</div><div><strong>"${esc(spot.r)}"</strong><div style="font-size:12.5px; color:var(--color-ink-muted);">${esc(spot.w)} (${esc(spot.wr)}) = ${esc(spot.wa)}</div></div></div><div style="display:flex; gap:6px;"><button type="button" class="m-chip" id="btnMobChartWrite">✍️</button><button type="button" class="m-tts-btn" data-mspeak="${esc(spot.w)}">🔊</button></div></div>` : ""}
        <div class="m-kana-grid-5">
          ${rows.flatMap((r) => r.cells || []).map((c) => c ? `<button type="button" class="m-kana-cell ${spot && spot.k === c.k ? "is-selected" : ""}" data-kncell="${esc(c.k)}"><span class="m-kana-cell-ch">${esc(c.k)}</span><span class="m-kana-cell-r">${esc(c.r)}</span></button>` : `<div></div>`).join("")}
        </div>
      `;
      const btnSpotWr = document.getElementById("btnMobChartWrite");
      if (btnSpotWr && spot) {
        btnSpotWr.addEventListener("click", () => {
          state.writerScript = state.kanaSet === "katakana" ? "kata" : "hira";
          state.writerChar = spot.k;
          state.kanaMode = "tulis";
          renderKanaTab(app);
        });
      }
      app.querySelectorAll("[data-kncell]").forEach((b) => b.addEventListener("click", () => {
        const f = flat.find((x) => x.k === b.dataset.kncell);
        if (f) { state.kanaSpotChar = f; speakText(f.k); renderKanaTab(app); }
      }));
    } else if (state.kanaMode === "town") {
      const data = state.lazyKanaTown;
      if (!data) {
        fetchLazyMobAsset("lazyKanaTown", "kana-town-reading.json", () => { if (state.tab === "kana" && state.kanaMode === "town") renderKanaTab(app); });
        app.innerHTML = `${topBar}<section class="m-fondasi-card"><p style="margin:0;">${esc(state.lazyErrorMsg || "⏳ Memuat 32 Baris Gojuuon Kana Town...")}</p></section>`;
      } else {
        const prof = activeProfile();
        ensureProfileShapes(prof);
        const districts = Array.isArray(data.districts) ? data.districts : [];
        const TOWN_CATEGORIES = [
          { id: "hiragana", tab: "あ Hira", heading: "あ Hiragana Murni (10 Baris)" },
          { id: "katakana", tab: "ア Kata", heading: "ア Katakana Murni (10 Baris)" },
          { id: "dakuten_hira", tab: "が Dak Hira", heading: "が Dakuten & Handakuten Hiragana (5 Baris)" },
          { id: "dakuten_kata", tab: "ガ Dak Kata", heading: "ガ Dakuten & Handakuten Katakana (5 Baris)" },
          { id: "yoon", tab: "ゃ Yoon", heading: "ゃ Yoon / Bunyi Gabung" },
          { id: "lookalike", tab: "👀 Kembar", heading: "👀 Huruf Kembar, Sokuon & Chouon" }
        ];
        const groups = [
          ["all", `Semua (${districts.length})`],
          ...TOWN_CATEGORIES.map((c) => [c.id, `${c.tab} (${districts.filter((d) => d.group === c.id).length})`])
        ];
        const validIds = new Set(districts.map((d) => d.id));
        state.townSelectedPosIds = (Array.isArray(state.townSelectedPosIds) ? state.townSelectedPosIds : []).filter((id) => validIds.has(id));
        if (state.townSelectedPosIds.length === 0) {
          state.townSelectedPosIds = [districts[0] ? districts[0].id : "hira-1"];
        }
        const customInfo = buildCustomTownPool(districts, state.townSelectedPosIds, state.townSelectedChars);
        const activeLoopVal = sanitizeLoopTarget(state.townLoopTarget);
        const savedPos = prof.kanaProgress.townPos || {};
        const selPosSet = new Set(state.townSelectedPosIds);
        const selCharSet = new Set(state.townSelectedChars || []);

        if (!state.townActive) {
          const catsToRender = state.townGroup === "all"
            ? TOWN_CATEGORIES
            : TOWN_CATEGORIES.filter((c) => c.id === state.townGroup);
          const goalLabel = state.townGoal === "test" ? "Tes" : "Hafalan";

          app.innerHTML = `
            ${topBar}
            <div class="m-chip-row">
              ${groups.map(([k, lbl]) => `<button type="button" class="m-chip ${state.townGroup === k ? "is-active" : ""}" data-mtgrp="${k}">${esc(lbl)}</button>`).join("")}
            </div>
            <div class="m-chip-row">
              ${[["kana2rom","Kana→Rom"],["rom2kana","Rom→Kana"],["pair","あ↔ア"],["audio","🔊 Audio"]].map(([k, lbl]) => `<button type="button" class="m-chip ${state.townMode === k ? "is-active" : ""}" data-mtmode="${k}">${esc(lbl)}</button>`).join("")}
            </div>
            <div class="m-town-start-bar">
              <div style="font-size:12.5px;"><strong>🎯 Siap: ${customInfo.selectedDistricts.length} Baris · ${customInfo.pool.length} Huruf</strong><div style="font-size:11.5px; color:var(--color-ink-muted); margin-top:2px;">Saat mulai, tab atas &amp; daftar baris disembunyikan agar bebas clue.</div></div>
              <button type="button" class="m-btn-primary" id="btnMobTownStart" style="width:100%;" ${customInfo.pool.length ? "" : "disabled"}>▶️ Mulai ${esc(goalLabel)} (${customInfo.pool.length} Huruf)</button>
            </div>
            <div class="m-custom-box">
              <div class="m-hud-row"><strong>Pilih Cepat Kategori</strong></div>
              <div class="m-chip-row">
                <button type="button" class="m-chip" id="btnMobTownAllPos">Semua</button>
                <button type="button" class="m-chip" id="btnMobTownHiraPos">Hira Murni</button>
                <button type="button" class="m-chip" id="btnMobTownKataPos">Kata Murni</button>
                <button type="button" class="m-chip" id="btnMobTownDakHiraPos">Dak Hira</button>
                <button type="button" class="m-chip" id="btnMobTownDakKataPos">Dak Kata</button>
                <button type="button" class="m-chip" id="btnMobTownResetPos">Reset</button>
              </div>
              <div class="m-loop-row">
                <button type="button" class="m-chip ${state.townGoal === "loop" ? "is-active" : ""}" data-mtgoal="loop">🔁 Hafalan</button>
                <button type="button" class="m-chip ${state.townGoal === "test" ? "is-active" : ""}" data-mtgoal="test">📝 Testing</button>
                ${state.townGoal === "loop" ? `
                  <button type="button" class="m-chip ${state.townRetryWrong ? "is-warn is-active" : ""}" id="btnMobTownRetryToggle">🔁 2×: ${state.townRetryWrong ? "ON" : "OFF"}</button>
                  ${[[1,"1×"],[2,"2×"],[3,"3×"],[5,"5×"],[0,"♾️"]].map(([lv, lbl]) => `<button type="button" class="m-chip ${activeLoopVal === lv ? "is-active" : ""}" data-mtloop="${lv}">${esc(lbl)}</button>`).join("")}
                  <input type="number" min="1" max="20" id="mobTownLoopInput" class="m-loop-input" value="${activeLoopVal > 0 ? activeLoopVal : ""}" placeholder="N×" />
                ` : ""}
              </div>
              <div class="m-chip-row">
                ${[["mcq","🔤 ABCD"],["input","⌨️ Isian"],["mix","🔀 Campur"]].map(([fk, fl]) => `<button type="button" class="m-chip ${state.townAnswerFormat === fk ? "is-active" : ""}" data-mtformat="${fk}">${esc(fl)}</button>`).join("")}
                <span style="font-size:11px; color:var(--zone-green-fg); font-weight:700; align-self:center;">🎯 Ketat ${customInfo.pool.length} huruf</span>
              </div>
              <div class="m-hud-row"><span style="font-size:11.5px; color:var(--color-ink-muted);">Huruf satuan (${selCharSet.size || "Semua"}):</span><button type="button" class="m-chip" id="btnMobTownClearChars">Semua</button></div>
              <div class="m-char-grid">
                ${customInfo.allPosItems.map((it) => `<button type="button" class="m-char-btn ${selCharSet.has(it.k) ? "is-picked" : ""}" data-mtchar="${esc(it.k)}">${esc(it.k)}</button>`).join("")}
              </div>
            </div>
            ${catsToRender.map((cat) => {
              const itemsInCat = districts.filter((d) => d.group === cat.id);
              if (!itemsInCat.length) return "";
              return `
                <div class="m-town-cat-section">
                  <div class="m-town-cat-heading">${esc(cat.heading)}</div>
                  <div class="m-town-grid">
                    ${itemsInCat.map((d) => {
                      const st = savedPos[d.id];
                      const ok = st && st.bestPct >= 80;
                      const isP = selPosSet.has(d.id);
                      return `<button type="button" class="m-town-card ${isP ? "is-active" : ""} ${ok ? "is-done" : ""}" data-mtpos="${esc(d.id)}"><strong>${isP ? "✓ " : ""}${esc(d.title)}</strong><span>${st ? `${st.bestPct}%` : `${d.items.length} huruf`}</span></button>`;
                    }).join("")}
                  </div>
                </div>
              `;
            }).join("")}
          `;

          app.querySelectorAll("[data-mtgrp]").forEach((b) => b.addEventListener("click", () => { state.townGroup = b.dataset.mtgrp; renderKanaTab(app); }));
          app.querySelectorAll("[data-mtmode]").forEach((b) => b.addEventListener("click", () => { state.townMode = b.dataset.mtmode; renderKanaTab(app); }));
          app.querySelectorAll("[data-mtformat]").forEach((b) => b.addEventListener("click", () => { state.townAnswerFormat = b.dataset.mtformat; state.townMcqOpts = []; state.townInput = ""; renderKanaTab(app); }));
          const bMtRetryTog = document.getElementById("btnMobTownRetryToggle");
          if (bMtRetryTog) bMtRetryTog.addEventListener("click", () => { state.townRetryWrong = !state.townRetryWrong; renderKanaTab(app); });
          app.querySelectorAll("[data-mtgoal]").forEach((b) => b.addEventListener("click", () => { state.townGoal = b.dataset.mtgoal; renderKanaTab(app); }));
          app.querySelectorAll("[data-mtloop]").forEach((b) => b.addEventListener("click", () => { state.townLoopTarget = sanitizeLoopTarget(b.dataset.mtloop); renderKanaTab(app); }));
          const mtLoopIn = document.getElementById("mobTownLoopInput");
          if (mtLoopIn) mtLoopIn.addEventListener("change", () => { state.townLoopTarget = sanitizeLoopTarget(mtLoopIn.value); renderKanaTab(app); });
          app.querySelectorAll("[data-mtpos]").forEach((b) => b.addEventListener("click", () => {
            const id = b.dataset.mtpos;
            const s = new Set(state.townSelectedPosIds);
            if (s.has(id)) { if (s.size > 1) s.delete(id); } else s.add(id);
            state.townSelectedPosIds = [...s];
            state.townSelectedChars = [];
            renderKanaTab(app);
          }));
          app.querySelectorAll("[data-mtchar]").forEach((b) => b.addEventListener("click", () => {
            const ch = b.dataset.mtchar;
            const s = new Set(state.townSelectedChars);
            if (s.has(ch)) s.delete(ch); else s.add(ch);
            state.townSelectedChars = [...s];
            renderKanaTab(app);
          }));
          document.getElementById("btnMobTownAllPos").addEventListener("click", () => { state.townSelectedPosIds = districts.map((d) => d.id); state.townSelectedChars = []; renderKanaTab(app); });
          document.getElementById("btnMobTownHiraPos").addEventListener("click", () => { state.townSelectedPosIds = districts.filter((d) => d.group === "hiragana").map((d) => d.id); state.townSelectedChars = []; renderKanaTab(app); });
          document.getElementById("btnMobTownKataPos").addEventListener("click", () => { state.townSelectedPosIds = districts.filter((d) => d.group === "katakana").map((d) => d.id); state.townSelectedChars = []; renderKanaTab(app); });
          document.getElementById("btnMobTownDakHiraPos").addEventListener("click", () => { state.townSelectedPosIds = districts.filter((d) => d.group === "dakuten_hira").map((d) => d.id); state.townSelectedChars = []; renderKanaTab(app); });
          document.getElementById("btnMobTownDakKataPos").addEventListener("click", () => { state.townSelectedPosIds = districts.filter((d) => d.group === "dakuten_kata").map((d) => d.id); state.townSelectedChars = []; renderKanaTab(app); });
          document.getElementById("btnMobTownResetPos").addEventListener("click", () => { state.townSelectedPosIds = [districts[0] ? districts[0].id : "hira-1"]; state.townSelectedChars = []; renderKanaTab(app); });
          document.getElementById("btnMobTownClearChars").addEventListener("click", () => { state.townSelectedChars = []; renderKanaTab(app); });
          const bMtStart = document.getElementById("btnMobTownStart");
          if (bMtStart) bMtStart.addEventListener("click", () => {
            if (!customInfo.pool.length) return;
            prepareMobTownDeck(districts);
            state.townActive = true;
            renderKanaTab(app);
            window.scrollTo({ top: 0, behavior: "smooth" });
          });
        } else {
          // ===== LAYAR TES FOKUS STERIL MOBILE (0% CLUE) =====
          if (!state.townDeck.length && customInfo.pool.length) prepareMobTownDeck(districts);
          const isInf = state.townGoal === "loop" && activeLoopVal === 0;
          const totalDeck = state.townDeck.length;
          const donePos = state.townFinishedManually || (!isInf && totalDeck > 0 && state.townIdx >= totalDeck);
          const curItem = !donePos && totalDeck > 0 ? state.townDeck[state.townIdx] : null;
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

          const handleMobTownBack = () => {
            if (!donePos && state.townTotalAnswered > 0) {
              if (!window.confirm("Yakin kembali ke pengaturan? Progres sesi ini belum disimpan.")) return;
            }
            stopKaiwaPlayback();
            state.townActive = false;
            renderKanaTab(app);
            window.scrollTo({ top: 0, behavior: "smooth" });
          };

          app.innerHTML = `
            <div class="m-kana-focus-bar">
              <button type="button" class="m-chip" id="btnMobTownBackSetup">← Kembali</button>
              <strong class="m-kana-focus-title">🏘️ Sesi ${state.townGoal === "test" ? "Tes" : "Hafalan"} · ${customInfo.selectedDistricts.length} Baris (${customInfo.pool.length} Huruf)</strong>
            </div>
            ${customInfo.pool.length ? (donePos ? renderQuizResultCardHtml({
              eyebrow: `HASIL ${customInfo.selectedDistricts.length} BARIS KANA`,
              score: state.townCorrect,
              total: Math.max(1, state.townTotalAnswered),
              subtitle: `Baris diuji: ${customInfo.selectedDistricts.map((d) => d.title).join(" · ")}${state.townGraduatedCount > 0 ? ` · ${state.townGraduatedCount} huruf sempat salah berhasil matang!` : ""}`,
              actionsHtml: `${state.townWrongItems.length > 0 ? `<button type="button" class="m-btn-primary" id="btnMobTownRetryWrong" style="width:100%;">🔁 Latih Ulang ${state.townWrongItems.length} Salah</button>` : ""}<button type="button" class="m-btn-soft" id="btnMobTownReplay" style="width:100%;">↻ Ulangi</button><button type="button" class="m-btn-primary" id="btnMobTownNextPos" style="width:100%;">Baris Berikutnya →</button><button type="button" class="m-btn-soft" id="btnMobTownBackSetupDone" style="width:100%;">← Kembali ke Pengaturan</button>`
            }) : qObj ? `
              <article class="m-quiz-card">
                <div class="m-hud-row">
                  <span>${isInf ? `♾️ ${state.townTotalAnswered} · 🔥 ${state.townStreak}` : `Soal ${state.townIdx + 1}/${totalDeck}`}</span>
                  <div style="display:flex; gap:6px; align-items:center;"><span>Benar: ${state.townCorrect}</span>${isInf && state.townTotalAnswered > 0 ? `<button type="button" class="m-chip is-warn" id="btnMobTownFinishInf">🏁</button>` : ""}</div>
                </div>
                ${curItem._retryConfirm ? `<div style="text-align:center; font-size:11.5px; font-weight:700; color:var(--zone-green-fg); background:var(--zone-green-bg); padding:4px 8px; border-radius:8px; margin-bottom:6px;">🔁 Konfirmasi Matang (2/2 Benar Beruntun)</div>` : curItem._requeued ? `<div style="text-align:center; font-size:11.5px; font-weight:700; color:var(--zone-amber-fg); background:var(--zone-amber-bg); padding:4px 8px; border-radius:8px; margin-bottom:6px;">🔁 Ulangi Yang Salah (Wajib 2× Benar)</div>` : ""}
                <div class="m-town-prompt">
                  <div class="${qObj.effectiveMode === "rom2kana" ? "m-romaji" : "m-kana-glyph-xl"}" style="font-size:48px;">${esc(qObj.promptMain)}</div>
                  ${qObj.effectiveMode === "audio" || state.townAnswered ? `<button type="button" class="m-tts-btn" style="margin-top:8px;" data-mspeak="${esc(qObj.speakText)}">🔊</button>` : ""}
                </div>
                ${qObj.showInput
                  ? `<form class="m-town-form" id="mobTownForm"><input type="text" id="mobTownInput" class="m-town-input" placeholder="${esc(qObj.inputPlaceholder || "Ketik jawaban...")}" value="${esc(state.townInput)}" ${state.townAnswered ? "disabled" : ""} autocomplete="off" /><button type="submit" class="m-btn-primary" ${state.townAnswered ? "disabled" : ""}>Cek</button></form>`
                  : renderMcqOptionsHtml(state.townMcqOpts, state.townAnswered, state.townMcqOpts.indexOf(state.townPicked), state.townMcqOpts.findIndex((o) => o === qObj.answerVal || (qObj.effectiveMode === "kana2rom" && isKanaTownRomajiMatch(o, qObj.answerVal, qObj.altAnswers))), "data-mtopt", (opt) => ({ mainHtml: esc(opt), subHtml: "" }))
                }
                ${state.townAnswered ? `<div class="m-feedback ${state.townOk ? "is-ok" : "is-bad"}">${state.townOk ? "✓ Tepat!" : "✕ Belum tepat."} ${esc(curItem.k)} = "${esc(curItem.r)}"${state.townLastRetryMsg ? `<div style="margin-top:4px; font-weight:700;">${esc(state.townLastRetryMsg)}</div>` : ""}</div><button type="button" class="m-btn-primary" id="btnMobTownNext" style="width:100%;">Lanjut →</button>` : ""}
              </article>
            ` : "") : ""}
          `;

          const finishMobTownSession = () => {
            const tot = Math.max(1, state.townTotalAnswered);
            const pct = Math.round((state.townCorrect / tot) * 100);
            if (customInfo.selectedDistricts.length === 1 && !state.townSelectedChars.length) {
              const oid = customInfo.selectedDistricts[0].id;
              const prev = prof.kanaProgress.townPos[oid];
              prof.kanaProgress.townPos[oid] = { attempts: (prev && prev.attempts ? prev.attempts : 0) + 1, bestPct: prev ? Math.max(prev.bestPct || 0, pct) : pct, lastPct: pct };
            }
            recordProfileHistory(prof, { kind: "kana", scope: customInfo.selectedDistricts.length === 1 ? `town-${customInfo.selectedDistricts[0].id}` : "town-custom", label: `Kana Town (${state.townGoal === "test" ? "Testing" : "Loop"}): ${customInfo.selectedDistricts.length} Baris`, correct: state.townCorrect, total: state.townTotalAnswered });
            persistProfile();
          };

          const submitMobTown = (okVal, picked) => {
            if (state.townAnswered || !qObj) return;
            state.townAnswered = true;
            state.townOk = !!okVal;
            state.townPicked = picked;
            state.townTotalAnswered += 1;
            state.townLastRetryMsg = "";
            if (state.townOk) { state.townCorrect += 1; state.townStreak += 1; }
            else {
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
                  ? "🔁 Huruf ini akan muncul lagi sampai 2× benar beruntun!"
                  : `✓ Lolos ${retryRes.cleanCount}/${retryRes.needClean} — muncul 1× lagi biar matang!`;
              } else if (retryRes.stage === "graduated") {
                state.townGraduatedCount += 1;
                state.townLastRetryMsg = "🌟 Matang! 2× benar beruntun.";
              }
            }
            if (!isInf && state.townIdx + 1 >= state.townDeck.length) finishMobTownSession();
            renderKanaTab(app);
          };

          const bMtBack = document.getElementById("btnMobTownBackSetup");
          if (bMtBack) bMtBack.addEventListener("click", handleMobTownBack);
          const bMtBackDone = document.getElementById("btnMobTownBackSetupDone");
          if (bMtBackDone) bMtBackDone.addEventListener("click", handleMobTownBack);
          const mForm = document.getElementById("mobTownForm");
          if (mForm && qObj) mForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const inp = document.getElementById("mobTownInput");
            const val = inp ? inp.value : "";
            state.townInput = val;
            submitMobTown(isKanaTownInputMatch(val, curItem, qObj.effectiveMode), val);
          });
          app.querySelectorAll("[data-mtopt]").forEach((b) => b.addEventListener("click", () => {
            if (!qObj) return;
            const val = state.townMcqOpts[Number(b.dataset.mtopt)];
            const ok = qObj.effectiveMode === "kana2rom" ? isKanaTownRomajiMatch(val, qObj.answerVal, qObj.altAnswers) : val === qObj.answerVal;
            submitMobTown(ok, val);
          }));
          const bNext = document.getElementById("btnMobTownNext");
          if (bNext) bNext.addEventListener("click", () => {
            state.townIdx += 1;
            if (isInf && state.townIdx >= state.townDeck.length) state.townDeck.push(...shuffleCopy(customInfo.pool));
            state.townAnswered = false; state.townOk = false; state.townInput = ""; state.townPicked = null; state.townLastRetryMsg = ""; state.townMcqOpts = [];
            renderKanaTab(app);
          });
          const bMtRetryWrong = document.getElementById("btnMobTownRetryWrong");
          if (bMtRetryWrong) bMtRetryWrong.addEventListener("click", () => {
            const retryPool = state.townWrongItems.slice();
            if (!retryPool.length) return;
            state.townGoal = "loop";
            state.townRetryWrong = true;
            prepareMobTownDeck(districts, retryPool);
            renderKanaTab(app);
          });
          const bFinMt = document.getElementById("btnMobTownFinishInf");
          if (bFinMt) bFinMt.addEventListener("click", () => { finishMobTownSession(); state.townFinishedManually = true; renderKanaTab(app); });
          const bRep = document.getElementById("btnMobTownReplay");
          if (bRep) bRep.addEventListener("click", () => { prepareMobTownDeck(districts); renderKanaTab(app); });
          const bNpos = document.getElementById("btnMobTownNextPos");
          if (bNpos && activeDist) bNpos.addEventListener("click", () => {
            const idx = districts.findIndex((d) => d.id === activeDist.id);
            const nxt = districts[(idx + 1) % districts.length];
            if (nxt) { state.townSelectedPosIds = [nxt.id]; state.townSelectedChars = []; state.townGroup = "all"; prepareMobTownDeck(districts); renderKanaTab(app); }
          });
        }
      }
    } else if (state.kanaMode === "tulis") {
      const strokes = state.lazyKanaStrokes;
      const hasEngine = typeof window !== "undefined" && !!window.HanziWriter;
      if (!strokes || !hasEngine) {
        if (!hasEngine) loadVendorScriptOnce(`../vendor/hanzi-writer.min.js?v=${BANK_VERSION}`, "HanziWriter").then(() => { if (state.tab === "kana" && state.kanaMode === "tulis" && state.lazyKanaStrokes) renderKanaTab(app); }).catch((e) => { state.lazyErrorMsg = e && e.message ? e.message : "Gagal memuat hanzi-writer"; renderKanaTab(app); });
        if (!strokes) fetchLazyMobAsset("lazyKanaStrokes", "kana-strokes.json", () => { if (state.tab === "kana" && state.kanaMode === "tulis" && typeof window !== "undefined" && window.HanziWriter) renderKanaTab(app); });
        app.innerHTML = `${topBar}<section class="m-fondasi-card"><p style="margin:0;">${esc(state.lazyErrorMsg || "⏳ Memuat Koreksi Goresan & dataset Kana...")}</p></section>`;
      } else {
        const prof = activeProfile();
        ensureProfileShapes(prof);
        const chars = getKanaWriterItems(state.writerScript, KANA_DATA, strokes);
        const rowGroups = getKanaRowGroups(state.writerScript, KANA_DATA, strokes);
        const pickedSet = new Set(state.writerSelectedChars || []);
        const activePool = pickedSet.size > 0 ? chars.filter((c) => pickedSet.has(c.k)) : chars;
        const wk = prof.kanaProgress.writtenKana || {};
        const doneCnt = chars.filter((c) => wk[c.k] && wk[c.k].mastered).length;
        const isQuizMode = state.writerMode === "quiz";
        const activeLoopVal = sanitizeLoopTarget(state.writerLoopTarget);
        const isInf = state.writerGoal === "loop" && activeLoopVal === 0;

        if (isQuizMode && !state.writerQuizActive) {
          // ===== SETUP KUIS TULIS MOBILE (ANTI-CLUE) =====
          app.innerHTML = `
            ${topBar}
            <div class="m-chip-row">
              ${[["hira","あ Hiragana"],["kata","ア Katakana"],["dakuten","が/パ Dakuten"]].map(([k, lbl]) => `<button type="button" class="m-chip ${state.writerScript === k ? "is-active" : ""}" data-mwscript="${k}">${esc(lbl)}</button>`).join("")}
              <span class="m-chip is-active">Hafal ${doneCnt}/${chars.length}</span>
            </div>
            <div class="m-chip-row">
              <button type="button" class="m-chip" data-mwmode="practice">✍️ Latihan</button>
              <button type="button" class="m-chip is-active" data-mwmode="quiz">⚡ Kuis Tulis</button>
              <button type="button" class="m-chip" id="btnMobWriterLeniency">${state.writerLeniency >= 1.2 ? "🎯 Toleran 1.3" : "📏 Ketat 1.0"}</button>
            </div>
            <div class="m-town-start-bar">
              <div style="font-size:12.5px;"><strong>🎯 Siap Kuis Tulis: ${activePool.length} Huruf</strong><div style="font-size:11.5px; color:var(--color-ink-muted); margin-top:2px;">Tab atas &amp; daftar huruf disembunyikan saat kuis berjalan.</div></div>
              <button type="button" class="m-btn-primary" id="btnMobWriterStartQuiz" style="width:100%;" ${activePool.length ? "" : "disabled"}>▶️ Mulai Kuis Tulis (${activePool.length} Huruf)</button>
            </div>
            <div class="m-custom-box">
              <div class="m-loop-row">
                <button type="button" class="m-chip ${state.writerGoal === "loop" ? "is-active" : ""}" data-mwgoal="loop">🔁 Hafalan</button>
                <button type="button" class="m-chip ${state.writerGoal === "test" ? "is-active" : ""}" data-mwgoal="test">📝 Testing</button>
                ${state.writerGoal === "loop" ? `
                  ${[[1,"1×"],[2,"2×"],[3,"3×"],[5,"5×"],[0,"♾️"]].map(([lv, lbl]) => `<button type="button" class="m-chip ${activeLoopVal === lv ? "is-active" : ""}" data-mwloop="${lv}">${esc(lbl)}</button>`).join("")}
                  <input type="number" min="1" max="20" id="mobWriterLoopInput" class="m-loop-input" value="${activeLoopVal > 0 ? activeLoopVal : ""}" placeholder="N×" />
                ` : ""}
              </div>
              <div class="m-chip-row">
                ${rowGroups.map((rg, ri) => `<button type="button" class="m-chip" data-mwrow="${ri}">${esc(rg.label)}</button>`).join("")}
                <button type="button" class="m-chip" id="btnMobWriterPickAll">Semua</button>
                <button type="button" class="m-chip" id="btnMobWriterClearPick">Reset</button>
              </div>
            </div>
            <div class="m-fondasi-card">
              <strong style="font-size:13px;">Centang Huruf Satuan (${pickedSet.size || "Semua"})</strong>
              <div class="m-char-grid">
                ${chars.map((c) => `<button type="button" class="m-char-btn ${pickedSet.has(c.k) ? "is-picked" : ""} ${wk[c.k] && wk[c.k].mastered ? "is-mastered" : ""}" data-mwchar="${esc(c.k)}">${esc(c.k)}</button>`).join("")}
              </div>
            </div>
          `;
          const bStartW = document.getElementById("btnMobWriterStartQuiz");
          if (bStartW) bStartW.addEventListener("click", () => {
            if (!activePool.length) return;
            prepareMobWriterDeck(chars);
            state.writerQuizActive = true;
            renderKanaTab(app);
            window.scrollTo({ top: 0, behavior: "smooth" });
          });
          const bLenS = document.getElementById("btnMobWriterLeniency");
          if (bLenS) bLenS.addEventListener("click", () => { state.writerLeniency = state.writerLeniency >= 1.2 ? 1.0 : 1.3; renderKanaTab(app); });
          app.querySelectorAll("[data-mwscript]").forEach((b) => b.addEventListener("click", () => {
            state.writerScript = b.dataset.mwscript;
            state.writerSelectedChars = [];
            const list = getKanaWriterItems(state.writerScript, KANA_DATA, strokes);
            if (list[0]) state.writerChar = list[0].k;
            renderKanaTab(app);
          }));
          app.querySelectorAll("[data-mwmode]").forEach((b) => b.addEventListener("click", () => {
            state.writerMode = b.dataset.mwmode;
            state.writerQuizActive = false;
            renderKanaTab(app);
          }));
          app.querySelectorAll("[data-mwgoal]").forEach((b) => b.addEventListener("click", () => { state.writerGoal = b.dataset.mwgoal; renderKanaTab(app); }));
          app.querySelectorAll("[data-mwloop]").forEach((b) => b.addEventListener("click", () => { state.writerLoopTarget = sanitizeLoopTarget(b.dataset.mwloop); renderKanaTab(app); }));
          const mwLoopS = document.getElementById("mobWriterLoopInput");
          if (mwLoopS) mwLoopS.addEventListener("change", () => { state.writerLoopTarget = sanitizeLoopTarget(mwLoopS.value); renderKanaTab(app); });
          app.querySelectorAll("[data-mwrow]").forEach((b) => b.addEventListener("click", () => {
            const grp = rowGroups[Number(b.dataset.mwrow)];
            if (!grp) return;
            const s = new Set(state.writerSelectedChars);
            const allIn = grp.chars.every((ch) => s.has(ch));
            grp.chars.forEach((ch) => (allIn ? s.delete(ch) : s.add(ch)));
            state.writerSelectedChars = [...s];
            renderKanaTab(app);
          }));
          document.getElementById("btnMobWriterPickAll").addEventListener("click", () => { state.writerSelectedChars = chars.map((c) => c.k); renderKanaTab(app); });
          document.getElementById("btnMobWriterClearPick").addEventListener("click", () => { state.writerSelectedChars = []; renderKanaTab(app); });
          app.querySelectorAll("[data-mwchar]").forEach((b) => b.addEventListener("click", () => {
            const ch = b.dataset.mwchar;
            const s = new Set(state.writerSelectedChars);
            if (s.has(ch)) s.delete(ch); else s.add(ch);
            state.writerSelectedChars = [...s];
            renderKanaTab(app);
          }));
        } else {
          if (isQuizMode && !state.writerDeck.length && !state.writerFinished) prepareMobWriterDeck(chars);
          const quizTotal = state.writerDeck.length;
          const activeItem = isQuizMode
            ? (state.writerIdx < quizTotal ? state.writerDeck[state.writerIdx] : null)
            : (chars.find((c) => c.k === state.writerChar) || chars[0]);
          if (!isQuizMode && activeItem) state.writerChar = activeItem.k;

          const handleMobWriterBack = () => {
            if (!state.writerFinished && state.writerTotalDone > 0) {
              if (!window.confirm("Yakin kembali ke pengaturan? Progres sesi ini belum disimpan.")) return;
            }
            stopKaiwaPlayback();
            state.writerQuizActive = false;
            renderKanaTab(app);
            window.scrollTo({ top: 0, behavior: "smooth" });
          };

          if (isQuizMode && state.writerQuizActive) {
            app.innerHTML = `
              <div class="m-kana-focus-bar">
                <button type="button" class="m-chip" id="btnMobWriterBackSetup">← Kembali</button>
                <strong class="m-kana-focus-title">✍️ Kuis Tulis · ${activePool.length} Huruf</strong>
              </div>
              ${state.writerFinished ? renderQuizResultCardHtml({
                eyebrow: "HASIL KUIS TULIS KANA",
                score: state.writerCorrectCount,
                total: Math.max(1, state.writerTotalDone),
                actionsHtml: `<button type="button" class="m-btn-primary" id="btnMobWQuizReplay" style="width:100%;">↻ Ulangi Kuis Tulis</button><button type="button" class="m-btn-soft" id="btnMobWriterBackSetupDone" style="width:100%;">← Kembali ke Pengaturan</button>`
              }) : activeItem ? `
                <div class="m-writer-card">
                  <div class="m-blind-prompt">
                    <div style="font-size:11.5px; color:var(--color-ink-muted);">${isInf ? `♾️ ${state.writerTotalDone} · 🔥 ${state.writerStreak}` : `Soal ${state.writerIdx + 1}/${quizTotal} · Lulus: ${state.writerCorrectCount}`}</div>
                    <strong style="font-size:22px;">Tulis: "${esc(activeItem.r)}"</strong>
                    ${state.writerAnswered ? `<div style="font-size:30px; font-weight:800; color:var(--color-accent);">${esc(activeItem.k)} (${state.writerLastMistakes} salah)</div>` : ""}
                  </div>
                  <div class="m-writer-stage" id="mobKanaWriterStage"></div>
                  <div class="m-writer-actions">
                    <button type="button" class="m-btn-primary" id="btnMobWriterQuiz">↻ Ulang</button>
                    <button type="button" class="m-tts-btn" data-mspeak="${esc(activeItem.k)}">🔊</button>
                    ${state.writerAnswered ? `<button type="button" class="m-btn-primary" id="btnMobWNextQ">Lanjut →</button>` : ""}
                    ${isInf && state.writerTotalDone > 0 ? `<button type="button" class="m-chip is-warn" id="btnMobWFinishInf">🏁</button>` : ""}
                  </div>
                  <p class="m-writer-status" id="mobKanaWriterStatus">Tulis huruf di kotak (3× salah baru muncul petunjuk).</p>
                </div>
              ` : ""}
            `;
          } else {
            app.innerHTML = `
              ${topBar}
              <div class="m-chip-row">
                ${[["hira","あ Hiragana"],["kata","ア Katakana"],["dakuten","が/パ Dakuten"]].map(([k, lbl]) => `<button type="button" class="m-chip ${state.writerScript === k ? "is-active" : ""}" data-mwscript="${k}">${esc(lbl)}</button>`).join("")}
                <span class="m-chip is-active">Hafal ${doneCnt}/${chars.length}</span>
              </div>
              <div class="m-chip-row">
                <button type="button" class="m-chip is-active" data-mwmode="practice">✍️ Latihan</button>
                <button type="button" class="m-chip" data-mwmode="quiz">⚡ Kuis Tulis</button>
                <button type="button" class="m-chip" id="btnMobWriterLeniency">${state.writerLeniency >= 1.2 ? "🎯 Toleran 1.3" : "📏 Ketat 1.0"}</button>
              </div>
              ${activeItem ? `
                <div class="m-writer-card">
                  <div><strong style="font-size:24px;">${esc(activeItem.k)}</strong> <span class="m-romaji">"${esc(activeItem.r)}"</span></div>
                  <div class="m-writer-stage" id="mobKanaWriterStage"></div>
                  <div class="m-writer-actions">
                    <button type="button" class="m-btn-soft" id="btnMobWriterAnim">▶️</button>
                    <button type="button" class="m-btn-primary" id="btnMobWriterQuiz">✍️ Koreksi</button>
                    <button type="button" class="m-btn-soft" id="btnMobWriterOutline">${state.writerOutline ? "👁️ ON" : "👁️ OFF"}</button>
                    <button type="button" class="m-tts-btn" data-mspeak="${esc(activeItem.k)}">🔊</button>
                  </div>
                  <p class="m-writer-status" id="mobKanaWriterStatus">Sentuh &amp; tarik di kotak mengikuti urutan goresan.</p>
                </div>
              ` : ""}
              <div class="m-fondasi-card">
                <strong style="font-size:13px;">Pilih Huruf</strong>
                <div class="m-char-grid">
                  ${chars.map((c) => `<button type="button" class="m-char-btn ${activeItem && c.k === activeItem.k ? "is-active" : ""} ${wk[c.k] && wk[c.k].mastered ? "is-mastered" : ""}" data-mwchar="${esc(c.k)}">${esc(c.k)}</button>`).join("")}
                </div>
              </div>
            `;
          }

          const bWBack = document.getElementById("btnMobWriterBackSetup");
          if (bWBack) bWBack.addEventListener("click", handleMobWriterBack);
          const bWBackDone = document.getElementById("btnMobWriterBackSetupDone");
          if (bWBackDone) bWBackDone.addEventListener("click", handleMobWriterBack);

          const shouldShowOutline = isQuizMode ? state.writerAnswered : state.writerOutline;
          const ctrl = activeItem && !state.writerFinished ? mountMobileStrokeWriter({
            stageId: "mobKanaWriterStage",
            statusId: "mobKanaWriterStatus",
            char: activeItem.k,
            charData: strokes[activeItem.k],
            outline: shouldShowOutline,
            kind: "kana",
            leniency: state.writerLeniency,
            hintAfter: 3,
            silentMode: isQuizMode,
            onMastered: (_res, mistakes) => {
              const btn = app.querySelector(`[data-mwchar="${activeItem.k}"]`);
              if (btn && mistakes <= 1) btn.classList.add("is-mastered");
              if (isQuizMode && !state.writerAnswered) {
                state.writerAnswered = true;
                state.writerLastMistakes = mistakes;
                state.writerTotalDone += 1;
                if (mistakes <= 3) { state.writerCorrectCount += 1; state.writerStreak += 1; }
                else { state.writerStreak = 0; }
                if (state.writerGoal === "loop" && mistakes > 1) queueRequeueItem(state.writerDeck, state.writerIdx, activeItem, 2);
                renderKanaTab(app);
              }
            }
          }) : null;
          if (ctrl && (!isQuizMode || !state.writerAnswered)) ctrl.startQuiz();
          const bAnim = document.getElementById("btnMobWriterAnim");
          if (bAnim && ctrl && ctrl.writer) bAnim.addEventListener("click", () => ctrl.writer.animateCharacter({ onComplete: () => ctrl.startQuiz() }));
          const bQ = document.getElementById("btnMobWriterQuiz");
          if (bQ && ctrl) bQ.addEventListener("click", () => {
            if (isQuizMode && state.writerAnswered) { state.writerAnswered = false; renderKanaTab(app); }
            else ctrl.startQuiz();
          });
          const bO = document.getElementById("btnMobWriterOutline");
          if (bO) bO.addEventListener("click", () => { state.writerOutline = !state.writerOutline; renderKanaTab(app); });
          const bLen = document.getElementById("btnMobWriterLeniency");
          if (bLen) bLen.addEventListener("click", () => { state.writerLeniency = state.writerLeniency >= 1.2 ? 1.0 : 1.3; renderKanaTab(app); });
          const bWNext = document.getElementById("btnMobWNextQ");
          if (bWNext) bWNext.addEventListener("click", () => {
            state.writerIdx += 1;
            if (isInf && state.writerIdx >= state.writerDeck.length) state.writerDeck.push(...shuffleCopy(activePool));
            else if (!isInf && state.writerIdx >= state.writerDeck.length) state.writerFinished = true;
            state.writerAnswered = false;
            renderKanaTab(app);
          });
          const bWFin = document.getElementById("btnMobWFinishInf");
          if (bWFin) bWFin.addEventListener("click", () => { state.writerFinished = true; renderKanaTab(app); });
          const bWRep = document.getElementById("btnMobWQuizReplay");
          if (bWRep) bWRep.addEventListener("click", () => { prepareMobWriterDeck(chars); renderKanaTab(app); });
          app.querySelectorAll("[data-mwscript]").forEach((b) => b.addEventListener("click", () => {
            state.writerScript = b.dataset.mwscript;
            state.writerSelectedChars = [];
            const list = getKanaWriterItems(state.writerScript, KANA_DATA, strokes);
            if (list[0]) state.writerChar = list[0].k;
            renderKanaTab(app);
          }));
          app.querySelectorAll("[data-mwmode]").forEach((b) => b.addEventListener("click", () => {
            state.writerMode = b.dataset.mwmode;
            state.writerQuizActive = false;
            renderKanaTab(app);
          }));
          app.querySelectorAll("[data-mwchar]").forEach((b) => b.addEventListener("click", () => {
            state.writerChar = b.dataset.mwchar;
            renderKanaTab(app);
          }));
        }
      }
    } else if (state.kanaMode === "baca") {
      const data = state.lazyKanaTown;
      if (!data) {
        fetchLazyMobAsset("lazyKanaTown", "kana-town-reading.json", () => { if (state.tab === "kana" && state.kanaMode === "baca") renderKanaTab(app); });
        app.innerHTML = `${topBar}<section class="m-fondasi-card"><p style="margin:0;">${esc(state.lazyErrorMsg || "⏳ Memuat Latihan Baca 10 Kalimat...")}</p></section>`;
      } else {
        const prof = activeProfile();
        ensureProfileShapes(prof);
        const readings = Array.isArray(data.readings) ? data.readings : [];
        const activeRead = readings.find((r) => r.id === state.readingId) || readings[0];
        if (activeRead) state.readingId = activeRead.id;
        const savedRead = prof.kanaProgress.readingDone || {};
        const fullSpk = activeRead ? activeRead.sentences.map((s) => s.jp).join("。") : "";
        app.innerHTML = `
          ${topBar}
          <div class="m-pill-rail">
            ${readings.map((r) => `<button type="button" class="m-rail-pill ${activeRead && r.id === activeRead.id ? "is-active" : ""}" data-mreadid="${esc(r.id)}">${esc(r.title)} ${savedRead[r.id] && savedRead[r.id].bestPct >= 80 ? "✓" : ""}</button>`).join("")}
          </div>
          <div class="m-chip-row">
            <button type="button" class="m-chip ${state.readingViewMode === "para" ? "is-active" : ""}" id="btnMobReadView">${state.readingViewMode === "para" ? "📄 Baris" : "📃 Paragraf"}</button>
            <button type="button" class="m-chip ${state.readingSpaced ? "is-active" : ""}" id="btnMobReadSpace">Spasi ${state.readingSpaced ? "ON" : "OFF"}</button>
            <button type="button" class="m-chip ${state.readingHideHelp ? "is-active" : ""}" id="btnMobReadHide">${state.readingHideHelp ? "👁️ Tampilkan" : "🙈 Murni"}</button>
            <button type="button" class="m-tts-btn" data-mspeak="${esc(fullSpk)}">🔊 Baca 10</button>
          </div>
          ${activeRead ? `
            ${state.readingViewMode === "para" ? `
              <div class="m-reading-para">${activeRead.sentences.map((s) => `<span>${esc(state.readingSpaced ? (s.jpSpaced || s.jp) : s.jp)}</span> `).join("")}</div>
            ` : activeRead.sentences.map((s, idx) => `
              <div class="m-reading-line">
                <div>
                  <div style="font-size:11px; color:var(--color-ink-muted); font-weight:700;">#${idx + 1}</div>
                  <div style="font-size:17px; font-weight:600;">${esc(state.readingSpaced ? (s.jpSpaced || s.jp) : s.jp)}</div>
                  ${!state.readingHideHelp ? `<div class="m-romaji" style="font-size:12px;">${esc(s.romaji)}</div><div style="font-size:12.5px; color:var(--color-ink-muted);">${esc(s.id)}</div>` : ""}
                </div>
                <button type="button" class="m-tts-btn" data-mspeak="${esc(s.jp)}">🔊</button>
              </div>
            `).join("")}
            <section class="m-quiz-card">
              <strong style="font-size:14px;">📝 Kuis Pemahaman (${(activeRead.quiz || []).length} Soal)</strong>
              ${(activeRead.quiz || []).map((q, qi) => {
                const chosen = state.readingQuizAns[qi];
                const sub = state.readingQuizSubmitted;
                return `
                  <div style="margin-top:8px;">
                    <div style="font-size:13.5px; font-weight:700; margin-bottom:6px;">${qi + 1}. ${esc(q.prompt)}</div>
                    ${renderMcqOptionsHtml(q.options, sub, chosen, q.answer, `data-mrq="${qi}" data-mropt`, (opt) => ({ mainHtml: esc(opt.jp), subHtml: !state.readingHideHelp ? esc(opt.romaji || "") : "" }))}
                    ${sub ? `<div class="m-feedback ${chosen === q.answer ? "is-ok" : "is-bad"}">${esc(q.quickAnswer || "")} — ${esc(q.explain || "")}</div>` : ""}
                  </div>
                `;
              }).join("")}
              ${!state.readingQuizSubmitted ? `<button type="button" class="m-btn-primary" id="btnMobReadSubmit" style="width:100%; margin-top:8px;">Periksa Jawaban</button>` : `<button type="button" class="m-btn-soft" id="btnMobReadReset" style="width:100%; margin-top:8px;">↻ Ulangi Kuis</button>`}
            </section>
          ` : ""}
        `;
        app.querySelectorAll("[data-mreadid]").forEach((b) => b.addEventListener("click", () => { state.readingId = b.dataset.mreadid; state.readingQuizAns = {}; state.readingQuizSubmitted = false; renderKanaTab(app); }));
        document.getElementById("btnMobReadView").addEventListener("click", () => { state.readingViewMode = state.readingViewMode === "para" ? "lines" : "para"; renderKanaTab(app); });
        document.getElementById("btnMobReadSpace").addEventListener("click", () => { state.readingSpaced = !state.readingSpaced; renderKanaTab(app); });
        document.getElementById("btnMobReadHide").addEventListener("click", () => { state.readingHideHelp = !state.readingHideHelp; renderKanaTab(app); });
        app.querySelectorAll("[data-mrq]").forEach((b) => b.addEventListener("click", () => {
          state.readingQuizAns[Number(b.dataset.mrq)] = Number(b.dataset.mropt);
          renderKanaTab(app);
        }));
        const bSub = document.getElementById("btnMobReadSubmit");
        if (bSub && activeRead) bSub.addEventListener("click", () => {
          state.readingQuizSubmitted = true;
          const qs = activeRead.quiz || [];
          const correct = qs.filter((q, i) => state.readingQuizAns[i] === q.answer).length;
          const pct = qs.length > 0 ? Math.round((correct / qs.length) * 100) : 100;
          const prev = prof.kanaProgress.readingDone[activeRead.id];
          prof.kanaProgress.readingDone[activeRead.id] = { attempts: (prev && prev.attempts ? prev.attempts : 0) + 1, bestPct: prev ? Math.max(prev.bestPct || 0, pct) : pct, lastPct: pct };
          recordProfileHistory(prof, { kind: "kana", scope: activeRead.id, label: `Baca: ${activeRead.title}`, correct, total: qs.length });
          persistProfile();
          renderKanaTab(app);
        });
        const bRes = document.getElementById("btnMobReadReset");
        if (bRes) bRes.addEventListener("click", () => { state.readingQuizAns = {}; state.readingQuizSubmitted = false; renderKanaTab(app); });
      }
    } else if (state.kanaMode === "kanji") {
      const kData = state.lazyKanjiKotoba;
      const kStrokes = state.lazyKanjiStrokes;
      const hasEngine = typeof window !== "undefined" && !!window.HanziWriter;
      if (!kData || !kStrokes || !hasEngine) {
        if (!hasEngine) loadVendorScriptOnce(`../vendor/hanzi-writer.min.js?v=${BANK_VERSION}`, "HanziWriter").then(() => { if (state.tab === "kana" && state.kanaMode === "kanji" && state.lazyKanjiKotoba && state.lazyKanjiStrokes) renderKanaTab(app); }).catch((e) => { state.lazyErrorMsg = e && e.message ? e.message : "Gagal memuat hanzi-writer"; renderKanaTab(app); });
        if (!kData) fetchLazyMobAsset("lazyKanjiKotoba", "kanji-kotoba-n5.json", () => { if (state.tab === "kana" && state.kanaMode === "kanji" && state.lazyKanjiStrokes && typeof window !== "undefined" && window.HanziWriter) renderKanaTab(app); });
        if (!kStrokes) fetchLazyMobAsset("lazyKanjiStrokes", "kanji-strokes-n5.json", () => { if (state.tab === "kana" && state.kanaMode === "kanji" && state.lazyKanjiKotoba && typeof window !== "undefined" && window.HanziWriter) renderKanaTab(app); });
        app.innerHTML = `${topBar}<section class="m-fondasi-card"><p style="margin:0;">${esc(state.lazyErrorMsg || "⏳ Memuat Kanji Kotoba Bab 1–25 (530 Kanji)...")}</p></section>`;
      } else {
        const prof = activeProfile();
        ensureProfileShapes(prof);
        ensureExtendedProfileFields(prof);
        const catalog = buildCombinedN5KanjiCatalog(KANJI_CORE_DECK, kData);
        const coreCount = catalog.filter((x) => x.priority === "core").length;
        const extraCount = catalog.filter((x) => x.priority === "extra").length;
        const kanjiReadMap = prof.kanaProgress.kanjiRead || {};
        const pickedSet = new Set(Array.isArray(state.kanjiSelectedChars) ? state.kanjiSelectedChars : []);

        const kanjiSubBar = `
          <div class="m-chip-row">
            <button type="button" class="m-chip ${state.kanjiSubMode === "cards" ? "is-active" : ""}" data-mkjmode="cards">🎴 Kartu &amp; Ref (${catalog.length})</button>
            <button type="button" class="m-chip ${state.kanjiSubMode === "quiz" ? "is-active" : ""}" data-mkjmode="quiz">⚡ Kuis Baca</button>
            <button type="button" class="m-chip ${state.kanjiSubMode === "write" ? "is-active" : ""}" data-mkjmode="write">✍️ Goresan (${catalog.length})</button>
          </div>
        `;

        const bindCommonMobKanjiSub = () => {
          app.querySelectorAll("[data-mkjmode]").forEach((b) => b.addEventListener("click", () => {
            state.kanjiSubMode = b.dataset.mkjmode;
            if (state.kanjiSubMode !== "quiz") state.kanjiQuizActive = false;
            renderKanaTab(app);
          }));
        };

        const getMobFilteredCatalog = () => catalog.filter((it) => {
          if (state.kanjiPriorityFilter === "core" && it.priority !== "core") return false;
          if (state.kanjiPriorityFilter === "extra" && it.priority !== "extra") return false;
          if (state.kanjiBabFilter !== "all") {
            const bNum = Number(state.kanjiBabFilter);
            if (!Array.isArray(it.babs) ? it.bab !== bNum : !it.babs.includes(bNum)) return false;
          }
          if (state.kanjiSearch.trim()) {
            const q = state.kanjiSearch.trim().toLowerCase();
            if (!`${it.kanji} ${it.on} ${it.kun} ${it.arti} ${it.primaryWord} ${it.primaryReading}`.toLowerCase().includes(q)) return false;
          }
          return true;
        });

        const launchMobKanjiQuiz = (poolItems) => {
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
          renderKanaTab(app);
        };

        if (state.kanjiSubMode === "cards") {
          const filtered = getMobFilteredCatalog();
          app.innerHTML = `
            ${topBar}
            ${kanjiSubBar}
            <section class="m-controls-card">
              <div class="m-chip-row">
                <button type="button" class="m-chip ${state.kanjiPriorityFilter === "core" ? "is-active" : ""}" data-mkjprio="core">🎯 Inti N5 (${coreCount})</button>
                <button type="button" class="m-chip ${state.kanjiPriorityFilter === "extra" ? "is-active" : ""}" data-mkjprio="extra">📚 Ref Non-Prioritas (${extraCount})</button>
                <button type="button" class="m-chip ${state.kanjiPriorityFilter === "all" ? "is-active" : ""}" data-mkjprio="all">🌐 Semua (${catalog.length})</button>
              </div>
              <div style="display:flex; gap:6px; align-items:center;">
                <select class="m-select" id="mSelKanjiBab" style="flex:1;">
                  <option value="all" ${state.kanjiBabFilter === "all" ? "selected" : ""}>Semua Bab (1–25)</option>
                  ${Array.from({ length: 25 }, (_, i) => i + 1).map((n) => `<option value="${n}" ${String(state.kanjiBabFilter) === String(n) ? "selected" : ""}>Bab ${n}</option>`).join("")}
                </select>
                <input type="text" class="m-text-input" id="mInpKanjiSearch" placeholder="Cari kanji/arti..." value="${esc(state.kanjiSearch)}" style="flex:1; min-width:0;">
              </div>
              <div class="m-kanji-pick-tray">
                <div style="font-size:12px;"><strong>Dipilih untuk Kuis:</strong> ${pickedSet.size} kanji ${pickedSet.size > 0 ? `(${Array.from(pickedSet).slice(0, 8).join(" ")})` : ""}</div>
                <div class="m-chip-row">
                  ${pickedSet.size > 0 ? `<button type="button" class="m-btn-primary" id="btnMobKanjiStartCustom" style="flex:1;">⚡ Uji Terpilih (${pickedSet.size})</button>` : ""}
                  ${filtered.length > 0 ? `<button type="button" class="m-btn-soft" id="btnMobKanjiStartFilt" style="flex:1;">🎯 Uji Filter (${filtered.length})</button>` : ""}
                  ${pickedSet.size > 0 ? `<button type="button" class="m-chip" id="btnMobKanjiClearPick">✕</button>` : ""}
                </div>
              </div>
            </section>
            <div class="m-kanji-list">
              ${filtered.length === 0 ? `<section class="m-fondasi-card"><p style="margin:0;">Tidak ada Kanji cocok dengan filter ini.</p></section>` : filtered.map((it) => {
                const isPicked = pickedSet.has(it.kanji);
                const isDone = kanjiReadMap[it.kanji] && kanjiReadMap[it.kanji].mastered;
                return `
                  <article class="m-kanji-card ${isPicked ? "is-active" : ""}">
                    <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">
                      <div style="display:flex; gap:10px; align-items:center;">
                        <span style="font-size:28px; font-weight:800; line-height:1;">${esc(it.kanji)}</span>
                        <div>
                          <div style="font-size:11.5px; color:var(--color-ink-muted);">
                            ${it.priority === "core" ? "🎯 Inti N5" : "📚 Ref Opsional"} · Bab ${it.bab}${isDone ? " · ✓ Hafal" : ""}
                          </div>
                          <div style="font-size:13.5px; font-weight:700;">${esc(it.arti)}</div>
                        </div>
                      </div>
                      <button type="button" class="m-tts-btn" data-mspeak="${esc(it.primaryReading || it.kanji)}">🔊</button>
                    </div>
                    <div style="font-size:12px; color:var(--color-ink-muted);">
                      ${it.priority === "core"
                        ? `On: ${esc(it.on || "—")} · Kun: ${esc(it.kun || "—")}`
                        : `Baca: ${esc(it.primaryWord)} (${esc(it.primaryReading)})`
                      }
                    </div>
                    <div class="m-chip-row">
                      <button type="button" class="m-chip ${isPicked ? "is-active" : ""}" style="flex:1;" data-mkjpick="${esc(it.kanji)}">${isPicked ? "✓ Dipilih" : "+ Pilih Kuis"}</button>
                      <button type="button" class="m-chip" data-mkjwrite="${esc(it.kanji)}">✍️ Goresan</button>
                    </div>
                  </article>
                `;
              }).join("")}
            </div>
          `;

          bindCommonMobKanjiSub();
          app.querySelectorAll("[data-mkjprio]").forEach((b) => b.addEventListener("click", () => { state.kanjiPriorityFilter = b.dataset.mkjprio; renderKanaTab(app); }));
          const mSel = document.getElementById("mSelKanjiBab");
          if (mSel) mSel.addEventListener("change", () => { state.kanjiBabFilter = mSel.value; renderKanaTab(app); });
          const mInp = document.getElementById("mInpKanjiSearch");
          if (mInp) mInp.addEventListener("input", () => { state.kanjiSearch = mInp.value; renderKanaTab(app); });
          app.querySelectorAll("[data-mkjpick]").forEach((b) => b.addEventListener("click", () => {
            const ch = b.dataset.mkjpick;
            const cur = new Set(Array.isArray(state.kanjiSelectedChars) ? state.kanjiSelectedChars : []);
            if (cur.has(ch)) cur.delete(ch);
            else cur.add(ch);
            state.kanjiSelectedChars = Array.from(cur);
            renderKanaTab(app);
          }));
          app.querySelectorAll("[data-mkjwrite]").forEach((b) => b.addEventListener("click", () => {
            const ch = b.dataset.mkjwrite;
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
            renderKanaTab(app);
          }));
          const bCus = document.getElementById("btnMobKanjiStartCustom");
          if (bCus) bCus.addEventListener("click", () => {
            state.kanjiQuizScope = "custom";
            state.kanjiQuizBabFilter = "all";
            launchMobKanjiQuiz(catalog.filter((it) => pickedSet.has(it.kanji)));
          });
          const bFlt = document.getElementById("btnMobKanjiStartFilt");
          if (bFlt) bFlt.addEventListener("click", () => {
            state.kanjiQuizScope = state.kanjiPriorityFilter;
            state.kanjiQuizBabFilter = state.kanjiBabFilter || "all";
            launchMobKanjiQuiz(filtered);
          });
          const bClr = document.getElementById("btnMobKanjiClearPick");
          if (bClr) bClr.addEventListener("click", () => { state.kanjiSelectedChars = []; renderKanaTab(app); });
        } else if (state.kanjiSubMode === "quiz") {
          if (!state.kanjiQuizActive) {
            const scopeItems = filterN5KanjiQuizPool(catalog, {
              scope: state.kanjiQuizScope,
              babFilter: state.kanjiQuizBabFilter,
              selectedChars: state.kanjiSelectedChars
            });
            const customBrowsePool = getMobFilteredCatalog();

            app.innerHTML = `
              ${topBar}
              ${kanjiSubBar}
              <section class="m-controls-card">
                <strong style="font-size:15px;">⚡ Kuis Baca &amp; Arti Kanji N5</strong>
                <div class="m-chip-row">
                  <button type="button" class="m-chip ${state.kanjiQuizScope === "core" ? "is-active" : ""}" data-mkjscope="core">🎯 Inti · Mudah (${coreCount})</button>
                  <button type="button" class="m-chip ${state.kanjiQuizScope === "extra" ? "is-active" : ""}" data-mkjscope="extra">📚 Ref (${extraCount})</button>
                  <button type="button" class="m-chip ${state.kanjiQuizScope === "all" ? "is-active" : ""}" data-mkjscope="all">🌐 Semua (${catalog.length})</button>
                  <button type="button" class="m-chip ${state.kanjiQuizScope === "custom" ? "is-active" : ""}" data-mkjscope="custom">✅ Pilihan (${pickedSet.size})</button>
                </div>
                <div style="display:flex; gap:6px; align-items:center;">
                  <select class="m-select" id="mSelKanjiQuizBab" style="flex:1;" aria-label="Filter Bab Kuis Kanji">
                    <option value="all" ${state.kanjiQuizBabFilter === "all" ? "selected" : ""}>Semua Bab (1–25)</option>
                    ${Array.from({ length: 25 }, (_, i) => i + 1).map((n) => {
                      const cnt = filterN5KanjiQuizPool(catalog, {
                        scope: state.kanjiQuizScope,
                        babFilter: String(n),
                        selectedChars: state.kanjiSelectedChars
                      }).length;
                      return `<option value="${n}" ${String(state.kanjiQuizBabFilter) === String(n) ? "selected" : ""}>Bab ${n} (${cnt} Kanji)</option>`;
                    }).join("")}
                  </select>
                </div>
                ${state.kanjiQuizScope === "core" && state.kanjiQuizBabFilter !== "all" && scopeItems.length === 0 ? `
                  <div style="font-size:12px; color:var(--zone-amber-fg); background:var(--zone-amber-bg); padding:6px 8px; border-radius:8px;">
                    Bab ${esc(state.kanjiQuizBabFilter)} tidak memiliki Kanji Inti (Core). Pilih "Semua" untuk kanji referensi bab ini, atau pilih "Semua Bab".
                  </div>
                ` : ""}
                ${state.kanjiQuizScope === "custom" ? `
                  <div class="m-custom-box">
                    <div class="m-chip-row">
                      <button type="button" class="m-chip ${state.kanjiPriorityFilter === "core" ? "is-active" : ""}" data-mkjprio="core">Inti (${coreCount})</button>
                      <button type="button" class="m-chip ${state.kanjiPriorityFilter === "extra" ? "is-active" : ""}" data-mkjprio="extra">Ref (${extraCount})</button>
                      <button type="button" class="m-chip ${state.kanjiPriorityFilter === "all" ? "is-active" : ""}" data-mkjprio="all">Semua</button>
                    </div>
                    <div class="m-char-grid" style="max-height:150px; overflow:auto;">
                      ${customBrowsePool.map((it) => `<button type="button" class="m-char-btn ${pickedSet.has(it.kanji) ? "is-picked" : ""}" data-mkjpick="${esc(it.kanji)}">${esc(it.kanji)}</button>`).join("")}
                    </div>
                  </div>
                ` : ""}
                <div class="m-chip-row">
                  <button type="button" class="m-chip ${state.kanjiQuizDistractorMode === "pool_first" ? "is-active" : ""}" data-mkjdist="pool_first">🎯 Ketat (${scopeItems.length})</button>
                  <button type="button" class="m-chip ${state.kanjiQuizDistractorMode === "catalog" ? "is-active" : ""}" data-mkjdist="catalog">🌐 Acak Luas</button>
                </div>
                <div class="m-chip-row">
                  <button type="button" class="m-chip ${state.kanjiQuizFormat === "mcq" ? "is-active" : ""}" data-mkjfmt="mcq">🔤 ABCD</button>
                  <button type="button" class="m-chip ${state.kanjiQuizFormat === "input" ? "is-active" : ""}" data-mkjfmt="input">⌨️ Isian</button>
                  <button type="button" class="m-chip ${state.kanjiQuizFormat === "mix" ? "is-active" : ""}" data-mkjfmt="mix">🔀 Campur</button>
                  <button type="button" class="m-chip ${state.kanjiQuizRetryWrong ? "is-warn is-active" : ""}" id="btnMobKjRetryToggle">🔁 2×: ${state.kanjiQuizRetryWrong ? "ON" : "OFF"}</button>
                </div>
                <div class="m-chip-row">
                  <button type="button" class="m-chip ${state.kanjiQuizType === "mix" ? "is-active" : ""}" data-mkjtype="mix">🔀 Campur</button>
                  <button type="button" class="m-chip ${state.kanjiQuizType === "read" ? "is-active" : ""}" data-mkjtype="read">🗣️ Baca Kanji</button>
                  <button type="button" class="m-chip ${state.kanjiQuizType === "meaning" ? "is-active" : ""}" data-mkjtype="meaning">📖 Arti</button>
                  <button type="button" class="m-chip ${state.kanjiQuizType === "jukugo" ? "is-active" : ""}" data-mkjtype="jukugo">🧩 Jukugo</button>
                </div>
                <div class="m-chip-row">
                  <button type="button" class="m-chip ${state.kanjiQuizCount === "10" ? "is-active" : ""}" data-mkjcnt="10">10 Soal</button>
                  <button type="button" class="m-chip ${state.kanjiQuizCount === "20" ? "is-active" : ""}" data-mkjcnt="20">20 Soal</button>
                  <button type="button" class="m-chip ${state.kanjiQuizCount === "all" ? "is-active" : ""}" data-mkjcnt="all">Semua (${scopeItems.length})</button>
                </div>
                <button type="button" class="m-btn-primary" id="btnMobKanjiQuizLaunch" ${scopeItems.length === 0 ? "disabled" : ""} style="width:100%;">
                  🚀 Mulai Kuis (${scopeItems.length === 0 ? "Pilih Kanji Dulu" : `${state.kanjiQuizCount === "all" ? scopeItems.length : Math.min(Number(state.kanjiQuizCount), scopeItems.length)} Soal`})
                </button>
              </section>
            `;
            bindCommonMobKanjiSub();
            app.querySelectorAll("[data-mkjscope]").forEach((b) => b.addEventListener("click", () => { state.kanjiQuizScope = b.dataset.mkjscope; renderKanaTab(app); }));
            const mQBab = document.getElementById("mSelKanjiQuizBab");
            if (mQBab) mQBab.addEventListener("change", () => { state.kanjiQuizBabFilter = mQBab.value; renderKanaTab(app); });
            app.querySelectorAll("[data-mkjprio]").forEach((b) => b.addEventListener("click", () => { state.kanjiPriorityFilter = b.dataset.mkjprio; renderKanaTab(app); }));
            app.querySelectorAll("[data-mkjpick]").forEach((b) => b.addEventListener("click", () => {
              const ch = b.dataset.mkjpick;
              const cur = new Set(Array.isArray(state.kanjiSelectedChars) ? state.kanjiSelectedChars : []);
              if (cur.has(ch)) cur.delete(ch);
              else cur.add(ch);
              state.kanjiSelectedChars = Array.from(cur);
              renderKanaTab(app);
            }));
            app.querySelectorAll("[data-mkjdist]").forEach((b) => b.addEventListener("click", () => { state.kanjiQuizDistractorMode = b.dataset.mkjdist; renderKanaTab(app); }));
            app.querySelectorAll("[data-mkjfmt]").forEach((b) => b.addEventListener("click", () => { state.kanjiQuizFormat = b.dataset.mkjfmt; renderKanaTab(app); }));
            const bMobKjRT = document.getElementById("btnMobKjRetryToggle");
            if (bMobKjRT) bMobKjRT.addEventListener("click", () => { state.kanjiQuizRetryWrong = !state.kanjiQuizRetryWrong; renderKanaTab(app); });
            app.querySelectorAll("[data-mkjtype]").forEach((b) => b.addEventListener("click", () => { state.kanjiQuizType = b.dataset.mkjtype; renderKanaTab(app); }));
            app.querySelectorAll("[data-mkjcnt]").forEach((b) => b.addEventListener("click", () => { state.kanjiQuizCount = b.dataset.mkjcnt; renderKanaTab(app); }));
            document.getElementById("btnMobKanjiQuizLaunch").addEventListener("click", () => launchMobKanjiQuiz(scopeItems));
          } else {
            const deck = state.kanjiQuizDeck || [];
            const total = deck.length;
            if (state.kanjiQuizIdx >= total) {
              const initTotal = Math.max(1, state.kanjiQuizInitialTotal || total);
              const firstTry = state.kanjiQuizFirstTryCorrect || 0;
              app.innerHTML = `
                ${topBar}
                ${kanjiSubBar}
                ${renderQuizResultCardHtml({
                  eyebrow: "HASIL KUIS KANJI",
                  score: firstTry,
                  total: initTotal,
                  subtitle: `Skor Awal ${Math.round((firstTry / initTotal) * 100)}%${state.kanjiQuizGraduatedCount > 0 ? ` · ${state.kanjiQuizGraduatedCount} matang (2× benar)` : ""} · Tersimpan`,
                  actionsHtml: `
                    ${state.kanjiQuizWrongItems.length > 0 ? `<button type="button" class="m-btn-primary" id="btnMobKjRetryWrong" style="width:100%;">🔁 Latih Ulang ${state.kanjiQuizWrongItems.length} Salah</button>` : ""}
                    <button type="button" class="${state.kanjiQuizWrongItems.length > 0 ? "m-btn-soft" : "m-btn-primary"}" id="btnMobKjAgain" style="flex:1;">🔄 Ulangi</button>
                    <button type="button" class="m-btn-soft" id="btnMobKjBack" style="flex:1;">⚙️ Pengaturan</button>
                  `
                })}
              `;
              bindCommonMobKanjiSub();
              const bMobKjRW = document.getElementById("btnMobKjRetryWrong");
              if (bMobKjRW) bMobKjRW.addEventListener("click", () => {
                const wrongPool = state.kanjiQuizWrongItems.slice();
                if (!wrongPool.length) return;
                launchMobKanjiQuiz(wrongPool);
              });
              document.getElementById("btnMobKjAgain").addEventListener("click", () => {
                const pool = filterN5KanjiQuizPool(catalog, {
                  scope: state.kanjiQuizScope,
                  babFilter: state.kanjiQuizBabFilter,
                  selectedChars: state.kanjiSelectedChars
                });
                launchMobKanjiQuiz(pool.length > 0 ? pool : catalog);
              });
              document.getElementById("btnMobKjBack").addEventListener("click", () => { state.kanjiQuizActive = false; renderKanaTab(app); });
            } else {
              const q = deck[state.kanjiQuizIdx];
              const answered = Boolean(state.kanjiQuizAnswered);
              const isOk = answered && Boolean(state.kanjiQuizLastOk);
              const isInputQ = q.qFormat === "input";
              const inputPlaceholder = q.qType === "meaning" ? "Ketik arti Indonesia..." : "Ketik Hiragana / Romaji...";
              app.innerHTML = `
                ${topBar}
                ${kanjiSubBar}
                <article class="m-quiz-card">
                  <div class="m-hud-row">
                    <span>Soal ${state.kanjiQuizIdx + 1}/${total} · Awal ${state.kanjiQuizFirstTryCorrect}/${state.kanjiQuizInitialTotal || total}</span>
                    <button type="button" class="m-chip" id="btnMobKjExit">← Keluar</button>
                  </div>
                  ${q._retryConfirm ? `<div style="text-align:center; font-size:11.5px; font-weight:700; color:var(--zone-green-fg); background:var(--zone-green-bg); padding:4px 8px; border-radius:8px; margin-bottom:6px;">🔁 Konfirmasi Matang (2/2 Benar Beruntun)</div>` : q._requeued ? `<div style="text-align:center; font-size:11.5px; font-weight:700; color:var(--zone-amber-fg); background:var(--zone-amber-bg); padding:4px 8px; border-radius:8px; margin-bottom:6px;">🔁 Ulangi Yang Salah (Wajib 2× Benar)</div>` : ""}
                  <div style="text-align:center; padding:10px 4px;">
                    <div style="font-size:11.5px; color:var(--color-ink-muted);">${esc(q.priorityLabel)}</div>
                    <div style="font-size:40px; font-weight:800;">${esc(q.promptJp)}</div>
                    <div style="font-size:12.5px; color:var(--color-ink-muted);">${esc(q.promptSub)}</div>
                    ${answered ? `<button type="button" class="m-tts-btn" style="margin-top:6px;" data-mspeak="${esc(q.speakText || q.kanji)}">🔊</button>` : ""}
                  </div>
                  ${isInputQ
                    ? `<form class="m-town-form" id="mobKanjiInputForm"><input type="text" id="mobKanjiTextInput" class="m-town-input" placeholder="${esc(inputPlaceholder)}" value="${esc(state.kanjiQuizInput)}" ${answered ? "disabled" : ""} autocomplete="off" /><button type="submit" class="m-btn-primary" ${answered ? "disabled" : ""}>Cek</button></form>`
                    : renderMcqOptionsHtml(q.options || [], answered, state.kanjiQuizPicked, q.answer, "data-mkjqopt", (opt) => ({
                        mainHtml: esc(opt),
                        subHtml: ""
                      }))
                  }
                  ${answered ? `
                    <div class="m-feedback ${isOk ? "is-ok" : "is-bad"}">${isOk ? "✓ Tepat!" : `✕ Jawaban: ${esc(q.displayAnswer || (q.options && q.options[q.answer]) || "")}`}${state.kanjiQuizLastRetryMsg ? `<div style="margin-top:4px; font-weight:700;">${esc(state.kanjiQuizLastRetryMsg)}</div>` : ""}</div>
                    <div class="m-quick-answer">💡 ${esc(q.explain)}</div>
                    <button type="button" class="m-btn-primary" id="btnMobKjNext" style="width:100%;">${state.kanjiQuizIdx + 1 < total ? "Lanjut →" : "Lihat Hasil →"}</button>
                  ` : ""}
                </article>
              `;
              bindCommonMobKanjiSub();
              document.getElementById("btnMobKjExit").addEventListener("click", () => { state.kanjiQuizActive = false; renderKanaTab(app); });

              const submitMobKanjiAnswer = (ok, pickedIdxOrNull) => {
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
                      ? "🔁 Kanji ini akan muncul lagi sampai 2× benar beruntun!"
                      : `✓ Lolos ${retryRes.cleanCount}/${retryRes.needClean} — muncul 1× lagi biar matang!`;
                  } else if (retryRes.stage === "graduated") {
                    state.kanjiQuizGraduatedCount += 1;
                    state.kanjiQuizLastRetryMsg = "🌟 Matang! 2× benar beruntun.";
                  }
                }
                if (state.kanjiQuizIdx + 1 >= state.kanjiQuizDeck.length && typeof recordProfileHistory === "function") {
                  const babLbl = state.kanjiQuizBabFilter !== "all" ? ` Bab ${state.kanjiQuizBabFilter}` : "";
                  recordProfileHistory(prof, { kind: "kanji_read", scope: state.kanjiQuizScope, label: `Kuis Kanji Mobile${babLbl}`, correct: state.kanjiQuizFirstTryCorrect, total: Math.max(1, state.kanjiQuizInitialTotal || total) });
                }
                persistProfile();
                renderKanaTab(app);
              };

              const mKjForm = document.getElementById("mobKanjiInputForm");
              if (mKjForm) mKjForm.addEventListener("submit", (e) => {
                e.preventDefault();
                const inp = document.getElementById("mobKanjiTextInput");
                const val = inp ? inp.value : "";
                state.kanjiQuizInput = val;
                submitMobKanjiAnswer(isN5KanjiQuizInputCorrect(q, val), null);
              });
              app.querySelectorAll("[data-mkjqopt]").forEach((b) => b.addEventListener("click", () => {
                const pick = Number(b.dataset.mkjqopt);
                submitMobKanjiAnswer(pick === q.answer, pick);
              }));
              const bNx = document.getElementById("btnMobKjNext");
              if (bNx) bNx.addEventListener("click", () => { state.kanjiQuizIdx += 1; state.kanjiQuizPicked = null; state.kanjiQuizInput = ""; state.kanjiQuizAnswered = false; state.kanjiQuizLastOk = false; state.kanjiQuizLastRetryMsg = ""; renderKanaTab(app); });
            }
          }
        } else {
        const wKanji = prof.kanaProgress.writtenKanji || {};
        const writeModePills = `
          <div class="m-chip-row">
            <button type="button" class="m-chip ${state.kanjiWriteMode === "core_playlist" ? "is-active" : ""}" data-mkjwmode="core_playlist">🎯 Core Playlist (${coreCount})</button>
            <button type="button" class="m-chip ${state.kanjiWriteMode === "per_bab" ? "is-active" : ""}" data-mkjwmode="per_bab">📚 Per-Bab Kosakata</button>
          </div>
        `;

        if (state.kanjiWriteMode === "core_playlist") {
          const playlist = buildCoreKanjiWritePlaylist(catalog, state.kanjiCoreBabFilter, kStrokes);
          let activeItem = playlist.find((x) => x.kanji === state.kanjiChar) || playlist[0] || null;
          if (activeItem) state.kanjiChar = activeItem.kanji;
          const activeIdx = activeItem ? playlist.findIndex((x) => x.kanji === activeItem.kanji) : -1;

          app.innerHTML = `
            ${topBar}
            ${kanjiSubBar}
            <section class="m-controls-card">
              ${writeModePills}
              <div style="display:flex; gap:6px; align-items:center; flex-wrap:wrap;">
                <select class="m-select" id="mSelKanjiCoreBab" style="flex:1;">
                  <option value="all" ${state.kanjiCoreBabFilter === "all" ? "selected" : ""}>Semua Core (${buildCoreKanjiWritePlaylist(catalog, "all", kStrokes).length} Kanji)</option>
                  ${Array.from({ length: 25 }, (_, i) => i + 1).map((n) => {
                    const cnt = buildCoreKanjiWritePlaylist(catalog, String(n), kStrokes).length;
                    return `<option value="${n}" ${String(state.kanjiCoreBabFilter) === String(n) ? "selected" : ""}>Bab ${n} (${cnt} Core)</option>`;
                  }).join("")}
                </select>
                <label style="font-size:12px; font-weight:700; display:inline-flex; align-items:center; gap:4px;">
                  <input type="checkbox" id="chkMobCoreAutoNext" ${state.kanjiCoreAutoNext ? "checked" : ""}> Auto-lanjut
                </label>
              </div>
            </section>
            ${activeItem ? `
              <div class="m-writer-card">
                <div style="text-align:center;">
                  <span style="font-size:11.5px; font-weight:700; color:var(--color-accent);">🎯 Core #${activeIdx + 1}/${playlist.length} · Bab ${activeItem.bab} (0 Extra)</span>
                  <div><strong style="font-size:28px;">${esc(activeItem.kanji)}</strong></div>
                  <div style="font-size:12.5px; color:var(--color-ink-muted);">On: ${esc(activeItem.on || "—")} · Kun: ${esc(activeItem.kun || "—")}</div>
                  <div style="font-size:13px; font-weight:700;">${esc(activeItem.arti)}</div>
                </div>
                <div class="m-writer-stage" id="mobKanjiWriterStage"></div>
                <div class="m-writer-actions">
                  <button type="button" class="m-btn-soft" id="btnMobCorePrev" ${activeIdx <= 0 ? "disabled" : ""}>←</button>
                  <button type="button" class="m-btn-soft" id="btnMobKanjiAnim">▶️</button>
                  <button type="button" class="m-btn-primary" id="btnMobKanjiQuiz">✍️ Koreksi</button>
                  <button type="button" class="m-btn-soft" id="btnMobKanjiOutline">${state.kanjiOutline ? "👁️ ON" : "👁️ OFF"}</button>
                  <button type="button" class="m-tts-btn" data-mspeak="${esc(activeItem.primaryReading || activeItem.kanji)}">🔊</button>
                  <button type="button" class="m-btn-soft" id="btnMobCoreNext" ${activeIdx >= playlist.length - 1 ? "disabled" : ""}>→</button>
                </div>
                <p class="m-writer-status" id="mobKanjiWriterStatus">Tulis Kanji Core JLPT N5 secara berurutan.</p>
              </div>
              <section class="m-controls-card">
                <strong style="font-size:13px;">Daftar Core Playlist (${playlist.length})</strong>
                <div class="m-char-grid">
                  ${playlist.map((it, idx) => `<button type="button" class="m-char-btn ${idx === activeIdx ? "is-active" : ""} ${wKanji[it.kanji] && wKanji[it.kanji].mastered ? "is-mastered" : ""}" data-mcorechar="${esc(it.kanji)}">${esc(it.kanji)}</button>`).join("")}
                </div>
              </section>
            ` : `
              <section class="m-fondasi-card">
                <p style="margin:0 0 8px;">Bab ${esc(state.kanjiCoreBabFilter)} tidak memiliki Kanji Core khusus.</p>
                <button type="button" class="m-btn-primary" id="btnMobCoreAll">Lihat Semua Core (110)</button>
              </section>
            `}
          `;
          const ctrl = activeItem && kStrokes[state.kanjiChar] ? mountMobileStrokeWriter({
            stageId: "mobKanjiWriterStage",
            statusId: "mobKanjiWriterStatus",
            char: state.kanjiChar,
            charData: kStrokes[state.kanjiChar],
            outline: state.kanjiOutline,
            kind: "kanji",
            onMastered: () => {
              const btn = app.querySelector(`[data-mcorechar="${state.kanjiChar}"]`);
              if (btn) btn.classList.add("is-mastered");
              if (state.kanjiCoreAutoNext && activeIdx >= 0 && activeIdx + 1 < playlist.length) {
                const nextChar = playlist[activeIdx + 1].kanji;
                setTimeout(() => {
                  if (state.tab === "kana" && state.kanaMode === "kanji" && state.kanjiSubMode === "write" && state.kanjiWriteMode === "core_playlist") {
                    state.kanjiChar = nextChar;
                    renderKanaTab(app);
                  }
                }, 750);
              }
            }
          }) : null;
          if (ctrl) ctrl.startQuiz();
          const bAnim = document.getElementById("btnMobKanjiAnim");
          if (bAnim && ctrl && ctrl.writer) bAnim.addEventListener("click", () => ctrl.writer.animateCharacter({ onComplete: () => ctrl.startQuiz() }));
          const bQ = document.getElementById("btnMobKanjiQuiz");
          if (bQ && ctrl) bQ.addEventListener("click", () => ctrl.startQuiz());
          const bO = document.getElementById("btnMobKanjiOutline");
          if (bO) bO.addEventListener("click", () => { state.kanjiOutline = !state.kanjiOutline; renderKanaTab(app); });
          const bPrev = document.getElementById("btnMobCorePrev");
          if (bPrev && activeIdx > 0) bPrev.addEventListener("click", () => { state.kanjiChar = playlist[activeIdx - 1].kanji; renderKanaTab(app); });
          const bNext = document.getElementById("btnMobCoreNext");
          if (bNext && activeIdx >= 0 && activeIdx + 1 < playlist.length) bNext.addEventListener("click", () => { state.kanjiChar = playlist[activeIdx + 1].kanji; renderKanaTab(app); });
          const selCB = document.getElementById("mSelKanjiCoreBab");
          if (selCB) selCB.addEventListener("change", () => { state.kanjiCoreBabFilter = selCB.value; state.kanjiChar = ""; renderKanaTab(app); });
          const chkMA = document.getElementById("chkMobCoreAutoNext");
          if (chkMA) chkMA.addEventListener("change", () => { state.kanjiCoreAutoNext = chkMA.checked; });
          const bAllM = document.getElementById("btnMobCoreAll");
          if (bAllM) bAllM.addEventListener("click", () => { state.kanjiCoreBabFilter = "all"; state.kanjiChar = ""; renderKanaTab(app); });
          app.querySelectorAll("[data-mcorechar]").forEach((b) => b.addEventListener("click", () => { state.kanjiChar = b.dataset.mcorechar; renderKanaTab(app); }));
          app.querySelectorAll("[data-mkjwmode]").forEach((b) => b.addEventListener("click", () => { state.kanjiWriteMode = b.dataset.mkjwmode; renderKanaTab(app); }));
          bindCommonMobKanjiSub();
        } else {
        const words = (kData.byBab && kData.byBab[String(state.kanjiBab)]) || [];
        let activeWord = words.find((w) => w.id === state.kanjiWordId) || words[0] || null;
        if (activeWord) {
          state.kanjiWordId = activeWord.id;
          const validChars = (activeWord.chars || []).filter((c) => kStrokes[c]);
          if (!validChars.includes(state.kanjiChar) && validChars[0]) state.kanjiChar = validChars[0];
        }
        app.innerHTML = `
          ${topBar}
          ${kanjiSubBar}
          <section class="m-controls-card" style="padding:10px 12px;">${writeModePills}</section>
          <div class="m-pill-rail">
            ${Array.from({ length: 25 }, (_, i) => i + 1).map((n) => `<button type="button" class="m-rail-pill ${state.kanjiBab === n ? "is-active" : ""}" data-mkbab="${n}">Bab ${n}</button>`).join("")}
          </div>
          ${activeWord ? `
            <div class="m-writer-card">
              <div style="text-align:center;">
                <strong style="font-size:22px;">${esc(activeWord.kanji)}</strong>
                <div style="font-size:12.5px; color:var(--color-ink-muted);">${esc(activeWord.kana)} · ${esc(activeWord.arti)}</div>
              </div>
              <div class="m-char-grid" style="justify-content:center;">
                ${(activeWord.chars || []).filter((c) => kStrokes[c]).map((ch) => `<button type="button" class="m-char-btn ${state.kanjiChar === ch ? "is-active" : ""} ${wKanji[ch] && wKanji[ch].mastered ? "is-mastered" : ""}" data-mkchar="${esc(ch)}">${esc(ch)}</button>`).join("")}
              </div>
              <div class="m-writer-stage" id="mobKanjiWriterStage"></div>
              <div class="m-writer-actions">
                <button type="button" class="m-btn-soft" id="btnMobKanjiAnim">▶️</button>
                <button type="button" class="m-btn-primary" id="btnMobKanjiQuiz">✍️ Koreksi</button>
                <button type="button" class="m-btn-soft" id="btnMobKanjiOutline">${state.kanjiOutline ? "👁️ ON" : "👁️ OFF"}</button>
                <button type="button" class="m-tts-btn" data-mspeak="${esc(activeWord.kana)}">🔊</button>
              </div>
              <p class="m-writer-status" id="mobKanjiWriterStatus">Tulis tiap Kanji dari kata Kotoba di atas.</p>
            </div>
            <div class="m-kanji-list">
              ${words.map((w) => `
                <div class="m-kanji-card ${activeWord && w.id === activeWord.id ? "is-active" : ""}">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                    <div><strong style="font-size:17px;">${esc(w.kanji)}</strong> <span style="font-size:12.5px; color:var(--color-ink-muted);">(${esc(w.kana)})</span><div style="font-size:12.5px;">${esc(w.arti)}</div></div>
                    <button type="button" class="m-chip" data-mkword="${esc(w.id)}">Latih</button>
                  </div>
                </div>
              `).join("")}
            </div>
          ` : `<section class="m-fondasi-card"><p style="margin:0;">Tidak ada Kotoba berkanji khusus di Bab ${state.kanjiBab}.</p></section>`}
        `;
        const ctrl = activeWord && kStrokes[state.kanjiChar] ? mountMobileStrokeWriter({
          stageId: "mobKanjiWriterStage",
          statusId: "mobKanjiWriterStatus",
          char: state.kanjiChar,
          charData: kStrokes[state.kanjiChar],
          outline: state.kanjiOutline,
          kind: "kanji",
          onMastered: () => { const btn = app.querySelector(`[data-mkchar="${state.kanjiChar}"]`); if (btn) btn.classList.add("is-mastered"); }
        }) : null;
        if (ctrl) ctrl.startQuiz();
        const bAnim = document.getElementById("btnMobKanjiAnim");
        if (bAnim && ctrl && ctrl.writer) bAnim.addEventListener("click", () => ctrl.writer.animateCharacter({ onComplete: () => ctrl.startQuiz() }));
        const bQ = document.getElementById("btnMobKanjiQuiz");
        if (bQ && ctrl) bQ.addEventListener("click", () => ctrl.startQuiz());
        const bO = document.getElementById("btnMobKanjiOutline");
        if (bO) bO.addEventListener("click", () => { state.kanjiOutline = !state.kanjiOutline; renderKanaTab(app); });
        bindCommonMobKanjiSub();
        app.querySelectorAll("[data-mkjwmode]").forEach((b) => b.addEventListener("click", () => { state.kanjiWriteMode = b.dataset.mkjwmode; renderKanaTab(app); }));
        app.querySelectorAll("[data-mkbab]").forEach((b) => b.addEventListener("click", () => {
          state.kanjiBab = Number(b.dataset.mkbab) || 1;
          const list = (kData.byBab && kData.byBab[String(state.kanjiBab)]) || [];
          if (list[0]) { state.kanjiWordId = list[0].id; state.kanjiChar = (list[0].chars && list[0].chars[0]) || ""; }
          renderKanaTab(app);
        }));
        app.querySelectorAll("[data-mkchar]").forEach((b) => b.addEventListener("click", () => { state.kanjiChar = b.dataset.mkchar; renderKanaTab(app); }));
        app.querySelectorAll("[data-mkword]").forEach((b) => b.addEventListener("click", () => {
          const target = words.find((w) => w.id === b.dataset.mkword);
          if (target) { state.kanjiWordId = target.id; state.kanjiChar = (target.chars && target.chars.find((c) => kStrokes[c])) || state.kanjiChar; renderKanaTab(app); }
        }));
        }
        }
      }
    }

    app.querySelectorAll("[data-knset]").forEach((b) => b.addEventListener("click", () => {
      state.kanaSet = b.dataset.knset;
      rebuildKanaDeck();
      if (state.kanaMode === "guess") startKanaGuessQuiz();
      renderKanaTab(app);
    }));
    app.querySelectorAll("[data-knmode]").forEach((b) => b.addEventListener("click", () => {
      state.kanaMode = b.dataset.knmode;
      state.townActive = false;
      state.writerQuizActive = false;
      if (state.kanaMode === "guess" && state.kanaQuizDeck.length === 0) startKanaGuessQuiz();
      renderKanaTab(app);
    }));
    app.querySelectorAll("[data-kndir]").forEach((b) => b.addEventListener("click", () => {
      state.kanaDir = b.dataset.kndir;
      startKanaGuessQuiz();
      renderKanaTab(app);
    }));
  }

  // ===== SWIPE GESTURE BINDER =====
  function attachSwipeHandlers(cardEl, onCommit, onTap) {
    if (!cardEl) return;
    let startX = 0, startY = 0, lastX = 0, lastTime = 0, vx = 0, dragging = false, lockedHorizontal = false, pid = null;
    const okStamp = cardEl.querySelector(".m-stamp-ok");
    const agStamp = cardEl.querySelector(".m-stamp-again");
    cardEl.addEventListener("pointerdown", (e) => {
      if (e.target && e.target.closest && e.target.closest("button")) return;
      pid = e.pointerId; startX = lastX = e.clientX; startY = e.clientY; lastTime = Date.now(); vx = 0; dragging = true; lockedHorizontal = false;
      if (typeof cardEl.setPointerCapture === "function") { try { cardEl.setPointerCapture(e.pointerId); } catch {} }
    });
    cardEl.addEventListener("pointermove", (e) => {
      if (!dragging || e.pointerId !== pid) return;
      const dx = e.clientX - startX, dy = e.clientY - startY;
      if (!lockedHorizontal) {
        if (Math.abs(dx) < 9 && Math.abs(dy) < 9) return;
        if (Math.abs(dy) > Math.abs(dx) * 1.15) { dragging = false; return; }
        lockedHorizontal = true; cardEl.classList.add("is-dragging");
      }
      const now = Date.now(), dt = Math.max(1, now - lastTime);
      vx = (e.clientX - lastX) / dt; lastX = e.clientX; lastTime = now;
      cardEl.style.transform = `translate3d(${dx}px, ${dy * 0.14}px, 0) rotate(${dx * 0.045}deg)`;
      const s = Math.min(1, Math.abs(dx) / 95);
      if (okStamp) okStamp.style.opacity = dx > 12 ? String(s) : "0";
      if (agStamp) agStamp.style.opacity = dx < -12 ? String(s) : "0";
    });
    const end = (e) => {
      if (!dragging || e.pointerId !== pid) return;
      dragging = false; cardEl.classList.remove("is-dragging");
      const dx = e.clientX - startX, dy = e.clientY - startY;
      if (!lockedHorizontal && Math.hypot(dx, dy) < 10) { onTap(); return; }
      if (dx > 82 || vx > 0.55) {
        cardEl.style.transform = "translate3d(130%, 24px, 0) rotate(14deg)"; cardEl.style.opacity = "0";
        setTimeout(() => onCommit(true), 170);
      } else if (dx < -82 || vx < -0.55) {
        cardEl.style.transform = "translate3d(-130%, 24px, 0) rotate(-14deg)"; cardEl.style.opacity = "0";
        setTimeout(() => onCommit(false), 170);
      } else {
        cardEl.style.transform = "";
        if (okStamp) okStamp.style.opacity = "0";
        if (agStamp) agStamp.style.opacity = "0";
      }
    };
    cardEl.addEventListener("pointerup", end);
    cardEl.addEventListener("pointercancel", end);
  }

  // ===== ROUTER & INIT =====
  function switchTab(nextTab) {
    if (state.tab !== nextTab) {
      stopKaiwaPlayback();
      state.townActive = false;
      state.writerQuizActive = false;
    }
    state.tab = nextTab;
    if (nextTab === "kotoba") {
      startKotobaSession(state.kotobaScope, state.kotobaMemMode, null, "kotoba");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    if (nextTab === "kquiz") {
      startKotobaSession(state.kotobaScope, state.kquizMode, null, "kquiz");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    if (nextTab === "mquiz") {
      loadModulBank(state.mquizBab, state.mquizModeTag);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    if (nextTab === "kana" && state.kanaDeck.length === 0) rebuildKanaDeck();
    renderCurrentTab();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ===== FONDASI, MENSETSU 33, & STATISTIK (QUICK STRIP VIEWS) =====
  function renderFondasiTab(app) {
    const fd = FONDASI_DATA;
    const cats = Array.isArray(fd.categories) && fd.categories.length > 0
      ? fd.categories
      : [{ id: "dasar", label: "📚 Semua", desc: "" }];
    const allSecs = Array.isArray(fd.sections) ? fd.sections : [];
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
    const countForCat = (cid) => cid === "trik" ? (fd.tricks || []).length : allSecs.filter((s) => s.category === cid).length;

    app.innerHTML = `
      <section class="m-fondasi-card">
        <div class="m-hud-row"><span>🧱 PONDASI NOL &amp; TRIK N5</span></div>
        <h2 style="margin:0; font-size:17px;">${formatJpHtml(fd.title || "Fondasi Dasar N5")}</h2>
        <p style="margin:0; font-size:12.5px; color:var(--color-ink-muted);">${formatJpHtml(fd.subtitle || "")}</p>
        <div class="m-chip-row" style="margin-top:8px;">
          ${cats.map((c) => `
            <button type="button" class="m-chip ${resolvedCat === c.id ? "is-active" : ""}" data-mfdcat="${esc(c.id)}">${esc(c.label)} (${countForCat(c.id)})</button>
          `).join("")}
          <button type="button" class="m-chip ${resolvedCat === "all" ? "is-active" : ""}" data-mfdcat="all">📚 Semua (${allSecs.length})</button>
        </div>
        ${activeCatMeta && activeCatMeta.desc ? `<div style="font-size:11.5px; color:var(--color-ink-muted); margin-top:4px;">${esc(activeCatMeta.desc)}</div>` : ""}
        ${visibleSecs.length > 1 ? `
          <div class="m-chip-row" style="margin-top:6px;">
            ${visibleSecs.map((sec) => `
              <button type="button" class="m-chip" data-mfdjump="mfondasi-${esc(sec.id)}">${esc((sec.badge || sec.title).replace(/^Pilar\s+\d+\s*·\s*/i, ""))}</button>
            `).join("")}
          </div>
        ` : ""}
      </section>
      ${visibleSecs.map((sec) => `
        <section class="m-fondasi-card" id="mfondasi-${esc(sec.id)}">
          <span class="m-eyebrow">${esc(sec.badge || "")}</span>
          <h3 style="margin:0; font-size:15px;">${formatJpHtml(sec.title || "")}</h3>
          <p style="margin:0; font-size:12.5px; color:var(--color-ink-muted);">${formatJpHtml(sec.summary || "")}</p>
          ${sec.why ? `
            <div class="m-human-step">
              <div class="m-human-step-lbl">1 · Konteks &amp; Alasan</div>
              <div>${formatJpHtml(sec.why)}</div>
            </div>
          ` : ""}
          ${sec.analogy ? `
            <div class="m-human-step is-analogy">
              <div class="m-human-step-lbl">2 · Analogi &amp; Cara Bayangkan</div>
              <div>${formatJpHtml(sec.analogy)}</div>
            </div>
          ` : ""}
          ${sec.microChunk ? `
            <div class="m-formula-box">
              <div class="m-human-step-lbl">3 · ${esc(sec.microChunk.label || "Rumus Inti")}</div>
              <div class="m-formula-jp"><strong>${formatJpHtml(sec.microChunk.jp)}</strong></div>
              ${sec.microChunk.romaji ? `<div class="m-book-romaji m-romaji">${esc(sec.microChunk.romaji)}</div>` : ""}
              ${sec.microChunk.id ? `<div style="font-size:12px; color:var(--color-ink-muted); margin-top:2px;">${esc(sec.microChunk.id)}</div>` : ""}
            </div>
          ` : ""}
          ${Array.isArray(sec.points) ? sec.points.map((pt) => `
            <div class="m-ms-template">
              <div class="m-hud-row"><strong>${esc(pt.label)}</strong><button type="button" class="m-tts-btn" data-mspeak="${esc(pt.jp)}">🔊</button></div>
              <div style="font-family:var(--font-jp); font-weight:800; margin-top:4px;"><strong>${formatJpHtml(pt.jp)}</strong></div>
              <div class="m-book-romaji m-romaji">${esc(pt.romaji)}</div>
              <div style="font-size:12px; color:var(--color-ink-muted);">${formatJpHtml(pt.id)}</div>
            </div>
          `).join("") : ""}
          ${Array.isArray(sec.scripts) ? sec.scripts.map((s) => `
            <div class="m-ms-template">
              <div class="m-hud-row"><strong>${formatJpHtml(s.name)}</strong><button type="button" class="m-tts-btn" data-mspeak="${esc(s.sentenceJp || s.example)}">🔊</button></div>
              <div style="font-size:12px; color:var(--color-ink-muted);">${formatJpHtml(s.use)}</div>
              <div style="font-family:var(--font-jp); font-weight:700; margin-top:4px;">${formatJpHtml(s.example)}</div>
              ${s.exampleRomaji ? `<div class="m-book-romaji m-romaji">${esc(s.exampleRomaji)}</div>` : ""}
              ${s.sentenceJp ? `
                <div style="margin-top:4px; padding-top:4px; border-top:1px dashed var(--color-border);">
                  <div style="font-family:var(--font-jp); font-weight:600;">${formatJpHtml(s.sentenceJp)}</div>
                  ${s.sentenceRomaji ? `<div class="m-book-romaji m-romaji">${esc(s.sentenceRomaji)}</div>` : ""}
                  ${s.sentenceId ? `<div style="font-size:11.5px; color:var(--color-ink-muted);">${esc(s.sentenceId)}</div>` : ""}
                </div>
              ` : ""}
            </div>
          `).join("") : ""}
          ${Array.isArray(sec.particles) ? sec.particles.map((pt) => `
            <div class="m-ms-template">
              <div class="m-hud-row"><strong>${esc(pt.p)} (${esc(pt.romaji)}) · ${esc(pt.role)}</strong><button type="button" class="m-tts-btn" data-mspeak="${esc(pt.jp)}">🔊</button></div>
              ${pt.formula ? `
                <div class="m-formula-box" style="margin:4px 0;">
                  <div class="m-formula-jp"><strong>${formatJpHtml(pt.formula)}</strong></div>
                  ${pt.formulaRomaji ? `<div class="m-book-romaji m-romaji">${esc(pt.formulaRomaji)}</div>` : ""}
                </div>
              ` : ""}
              <div style="font-size:12px; color:var(--color-ink-muted);">${formatJpHtml(pt.rule)}</div>
              <div style="font-family:var(--font-jp); font-weight:700; margin-top:4px;">${formatJpHtml(pt.jp)}</div>
              ${pt.exampleRomaji ? `<div class="m-book-romaji m-romaji">${esc(pt.exampleRomaji)}</div>` : ""}
              ${pt.id ? `<div style="font-size:11.5px; color:var(--color-ink-muted);">${esc(pt.id)}</div>` : ""}
            </div>
          `).join("") : ""}
          ${Array.isArray(sec.groups) ? sec.groups.map((grp) => `
            <div style="margin-top:4px;">
              <div style="font-size:13px; font-weight:700; margin-bottom:4px;">${formatJpHtml(grp.label)}</div>
              ${grp.rows.map((r) => `
                <div class="m-ms-template" style="margin-bottom:6px;">
                  <div class="m-hud-row"><strong>${formatJpHtml(r.form)} (${esc(r.romaji)})</strong><button type="button" class="m-tts-btn" data-mspeak="${esc(r.example)}">🔊</button></div>
                  ${r.formula ? `
                    <div class="m-formula-box" style="margin:4px 0;">
                      <div class="m-formula-jp"><strong>${formatJpHtml(r.formula)}</strong></div>
                      ${r.formulaRomaji ? `<div class="m-book-romaji m-romaji">${esc(r.formulaRomaji)}</div>` : ""}
                    </div>
                  ` : ""}
                  <div style="font-size:12px; color:var(--color-ink-muted);">${formatJpHtml(r.meaning)}</div>
                  <div style="font-family:var(--font-jp); font-weight:700; margin-top:4px;">${formatJpHtml(r.example)}</div>
                  ${r.exampleRomaji ? `<div class="m-book-romaji m-romaji">${esc(r.exampleRomaji)}</div>` : ""}
                  ${r.exampleId ? `<div style="font-size:11.5px; color:var(--color-ink-muted);">${esc(r.exampleId)}</div>` : ""}
                </div>
              `).join("")}
            </div>
          `).join("") : ""}
          ${Array.isArray(sec.nonExamples) && sec.nonExamples.length ? `
            <div class="m-human-step-lbl" style="margin-top:4px;">4 · Kontras Benar vs Salah</div>
            ${sec.nonExamples.map((nx) => `
              <div class="m-nonexample">
                <div class="m-nonexample-right">
                  <strong>✓ Benar:</strong> <span class="jp">${formatJpHtml(nx.rightJp)}</span>
                  ${nx.rightRomaji ? `<div class="m-book-romaji m-romaji">${esc(nx.rightRomaji)}</div>` : ""}
                  ${nx.rightId ? `<div style="font-size:11.5px; color:var(--color-ink-muted);">${esc(nx.rightId)}</div>` : ""}
                </div>
                <div class="m-nonexample-wrong">
                  <strong>❌ Salah:</strong> <span class="jp">${formatJpHtml(nx.wrongJp)}</span>
                  ${nx.wrongRomaji ? `<div class="m-book-romaji m-romaji">${esc(nx.wrongRomaji)}</div>` : ""}
                </div>
                ${nx.why ? `<div style="font-size:12px; color:var(--color-ink-muted); margin-top:4px;">${formatJpHtml(nx.why)}</div>` : ""}
              </div>
            `).join("")}
          ` : ""}
          ${Array.isArray(sec.miniCheck) && sec.miniCheck.length ? `
            <div class="m-minicheck-box">
              <div class="m-human-step-lbl">⚡ 5 · Aksi Langsung (Cek Kilat · Bebas Nilai)</div>
              ${sec.miniCheck.map((mc) => `
                <div class="m-minicheck-item" data-mc-ans="${Number(mc.answer)}">
                  <div style="font-size:12.5px; font-weight:600;">${formatJpHtml(mc.prompt)}</div>
                  ${mc.promptJp ? `
                    <div class="m-ms-template" style="margin-top:4px;">
                      <div style="font-family:var(--font-jp); font-weight:700;">${formatJpHtml(mc.promptJp)}</div>
                      ${mc.promptRomaji ? `<div class="m-book-romaji m-romaji">${esc(mc.promptRomaji)}</div>` : ""}
                    </div>
                  ` : ""}
                  <div class="m-minicheck-opts">
                    ${(mc.options || []).map((opt, oi) => `
                      <button type="button" class="m-minicheck-opt" data-mc-opt="${oi}">
                        <span style="font-family:var(--font-jp); font-weight:700;">${formatJpHtml(opt.jp)}</span>
                        ${opt.romaji ? `<span class="m-book-romaji m-romaji">${esc(opt.romaji)}</span>` : ""}
                      </button>
                    `).join("")}
                  </div>
                  <div class="m-minicheck-fb" hidden></div>
                  <div class="m-minicheck-store" hidden data-right="${esc(mc.feedbackRight || "Tepat!")}" data-wrong="${esc(mc.feedbackWrong || "Coba lagi.")}"></div>
                  <button type="button" class="m-minicheck-reset" hidden>↻ Coba lagi</button>
                </div>
              `).join("")}
            </div>
          ` : ""}
        </section>
      `).join("")}
      ${showTricks ? `
      <h3 id="mfondasi-tricks" style="margin:4px 0 0; font-size:15px;">⚡ 5 Trik Cepat Jawab Soal MCQ N5</h3>
      ${(fd.tricks || []).map((tr) => `
        <article class="m-trick-card">
          <div class="m-hud-row"><strong>Trik #${tr.no}: ${formatJpHtml(tr.title)}</strong><button type="button" class="m-tts-btn" data-mspeak="${esc(tr.exampleJp)}">🔊</button></div>
          ${tr.formula ? `
            <div class="m-formula-box">
              <div class="m-formula-jp"><strong>${formatJpHtml(tr.formula)}</strong></div>
              ${tr.formulaRomaji ? `<div class="m-book-romaji m-romaji">${esc(tr.formulaRomaji)}</div>` : ""}
            </div>
          ` : ""}
          <p style="margin:0; font-size:12.5px;">${formatJpHtml(tr.rule)}</p>
          <div class="m-ms-template">
            <div style="font-family:var(--font-jp); font-weight:700;">${formatJpHtml(tr.exampleJp)}</div>
            <div class="m-book-romaji m-romaji">${esc(tr.exampleRomaji)}</div>
            <div style="font-size:12px;">${esc(tr.exampleId)}</div>
          </div>
          <div class="m-quick-answer">💡 ${formatJpHtml(tr.takeaway)}</div>
        </article>
      `).join("")}
      ` : ""}
    `;
    app.querySelectorAll("[data-mfdcat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.fondasiCategory = btn.dataset.mfdcat;
        renderFondasiTab(app);
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });
    app.querySelectorAll("[data-mfdjump]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = document.getElementById(btn.dataset.mfdjump);
        if (target && typeof target.scrollIntoView === "function") {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });
    app.querySelectorAll(".m-minicheck-box").forEach((box) => {
      box.addEventListener("click", (e) => {
        const optBtn = e.target.closest(".m-minicheck-opt");
        if (optBtn) {
          const item = optBtn.closest(".m-minicheck-item");
          if (!item || item.dataset.answered === "1") return;
          const picked = Number(optBtn.dataset.mcOpt);
          const ans = Number(item.dataset.mcAns);
          const isOk = picked === ans;
          item.dataset.answered = "1";
          item.querySelectorAll(".m-minicheck-opt").forEach((btn, idx) => {
            btn.disabled = true;
            if (idx === ans) btn.classList.add("is-correct");
            else if (idx === picked && !isOk) btn.classList.add("is-wrong");
          });
          const store = item.querySelector(".m-minicheck-store");
          const msg = isOk ? (store ? store.dataset.right : "Tepat!") : (store ? store.dataset.wrong : "Kurang tepat.");
          const fb = item.querySelector(".m-minicheck-fb");
          if (fb) {
            fb.hidden = false;
            fb.className = `m-minicheck-fb ${isOk ? "is-correct" : "is-wrong"}`;
            fb.innerHTML = `<strong>${isOk ? "✓ Tepat!" : "❌ Belum tepat:"}</strong> ${formatJpHtml(msg)}`;
          }
          const resetBtn = item.querySelector(".m-minicheck-reset");
          if (resetBtn) resetBtn.hidden = false;
          return;
        }
        const resetBtn = e.target.closest(".m-minicheck-reset");
        if (resetBtn) {
          const item = resetBtn.closest(".m-minicheck-item");
          if (!item) return;
          delete item.dataset.answered;
          item.querySelectorAll(".m-minicheck-opt").forEach((btn) => {
            btn.disabled = false;
            btn.classList.remove("is-correct", "is-wrong");
          });
          const fb = item.querySelector(".m-minicheck-fb");
          if (fb) {
            fb.hidden = true;
            fb.innerHTML = "";
          }
          resetBtn.hidden = true;
        }
      });
    });
  }

  function getMobMensetsuHtml(prof, practicedSet) {
    const allQs = Array.isArray(MENSETSU_DATA.questions) ? MENSETSU_DATA.questions : [];
    const filtered = allQs.filter((q) => {
      if (state.mensetsuOnlyRed && !q.isCriticalRedFlag) return false;
      if (state.mensetsuCat !== "all" && q.category !== state.mensetsuCat) return false;
      return true;
    });

    const headerHtml = `
      <section class="m-fondasi-card">
        <div class="m-hud-row"><span>🎤 SIMULASI MENSETSU</span><span>Terlatih: ${practicedSet.size}/33</span></div>
        <h2 style="margin:0; font-size:16.5px;">33 Pertanyaan Wajib &amp; Anti-Diskualifikasi</h2>
      </section>
      ${((MENSETSU_DATA.meta && MENSETSU_DATA.meta.criticalWarnings) || []).map((w) => `
        <div class="m-ms-alert"><strong>${esc(w.title)}</strong><div>${formatJpHtml(w.detail)}</div></div>
      `).join("")}
    `;

    let bodyHtml = "";
    if (state.mensetsuMode === "quiz") {
      const deck = state.mensetsuQuizDeck || [];
      const total = deck.length;
      if (total === 0 || state.mensetsuQuizIdx >= total) {
        bodyHtml = renderQuizResultCardHtml({
          eyebrow: "HASIL KUIS MENSETSU 33",
          score: state.mensetsuQuizCorrect,
          total,
          actionsHtml: `
            <button type="button" class="m-btn-primary" id="btnMobMsRetry" style="flex:1;">🔁 Ulangi</button>
            <button type="button" class="m-btn-soft" id="btnMobMsBackList" style="flex:1;">📋 Daftar 33</button>
          `
        });
      } else {
        const item = deck[state.mensetsuQuizIdx];
        const q = item.shuffledQuiz;
        const answered = state.mensetsuQuizPicked !== null;
        const isOk = answered && state.mensetsuQuizPicked === q.answer;
        const breakdownHtml = answered && !isOk
          ? renderOptionBreakdownHtml(q, state.mensetsuQuizPicked, { clsPrefix: "m-opt-exp", showRomaji: state.showRomaji })
          : "";
        bodyHtml = `
          <div class="m-hud-row"><span>Simulasi #${item.no} · Soal ${state.mensetsuQuizIdx + 1}/${total}</span>${item.isCriticalRedFlag ? `<span>🚨 RED FLAG</span>` : ""}</div>
          <article class="m-quiz-card">
            <div class="m-hud-row"><span>Pertanyaan Wawancara</span><button type="button" class="m-tts-btn" data-mspeak="${esc(item.jp)}">🔊</button></div>
            <div class="m-quiz-prompt" style="font-size:16.5px;">${formatJpHtml(q.prompt)}</div>
            ${renderMcqOptionsHtml(q.options, answered, state.mensetsuQuizPicked, q.answer, "data-mmsopt", (opt) => ({
              mainHtml: formatJpHtml(opt.jp),
              subHtml: opt.romaji ? esc(opt.romaji) : ""
            }))}
            ${answered ? `
              <div class="m-feedback ${isOk ? "is-ok" : "is-bad"}">${isOk ? "✓ Respon Tepat!" : "✕ Berisiko gagal / kurang tepat:"}</div>
              <div class="m-quick-answer"><strong>⚡ Kunci:</strong> ${formatJpHtml(q.quickAnswer || "")}</div>
              ${breakdownHtml}
              <button type="button" class="m-btn-primary" id="btnMobMsNext" style="width:100%;">${state.mensetsuQuizIdx + 1 < total ? "Lanjut →" : "Lihat Hasil →"}</button>
            ` : ""}
          </article>
        `;
      }
    } else {
      bodyHtml = `
        <div class="m-chip-row">
          ${(MENSETSU_DATA.categories || []).map((c) => `
            <button type="button" class="m-chip ${state.mensetsuCat === c.id && !state.mensetsuOnlyRed ? "is-active" : ""}" data-mmscat="${esc(c.id)}">${esc(c.label)}</button>
          `).join("")}
          <button type="button" class="m-chip is-warn ${state.mensetsuOnlyRed ? "is-active" : ""}" id="btnMobMsRed">🚨 Red Flag (5)</button>
        </div>
        ${filtered.map((q) => {
          const done = practicedSet.has(q.id);
          return `
            <article class="m-ms-card ${q.isCriticalRedFlag ? "is-critical" : ""}">
              <div class="m-hud-row">
                <span>No. ${q.no}${q.isBonus ? " (+)" : ""}${q.isCriticalRedFlag ? " · 🚨 RED FLAG" : ""}</span>
                <button type="button" class="m-chip ${done ? "is-active" : ""}" data-mmsprac="${esc(q.id)}">${done ? "✓ Terlatih" : "Tandai"}</button>
              </div>
              <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">
                <div>
                  <div style="font-family:var(--font-jp); font-size:15.5px; font-weight:700;">${formatJpHtml(q.jp)}</div>
                  <div class="m-book-romaji m-romaji">${esc(q.romaji)}</div>
                  <div style="font-size:13px; font-weight:700; margin-top:2px;">${esc(q.idText)}</div>
                </div>
                <button type="button" class="m-tts-btn" data-mspeak="${esc(q.jp)}">🔊</button>
              </div>
              <div class="m-ms-template">
                <div class="m-hud-row"><strong>💬 Template Jawaban</strong><button type="button" class="m-tts-btn" data-mspeak="${esc(q.templateJp)}">🔊</button></div>
                <div style="font-family:var(--font-jp); font-weight:700; margin-top:4px;">${formatJpHtml(q.templateJp)}</div>
                <div class="m-book-romaji m-romaji">${esc(q.templateRomaji)}</div>
                <div style="font-size:12px; color:var(--color-ink-muted); margin-top:3px;">${esc(q.templateId)}</div>
              </div>
              <div class="m-explain-box" style="white-space:pre-line;"><strong>Saran:</strong> ${formatJpHtml(q.tips)}</div>
              <div class="m-ms-redflag">${formatJpHtml(q.redFlag)}</div>
            </article>
          `;
        }).join("")}
      `;
    }

    return `${headerHtml}${bodyHtml}`;
  }

  function bindMobMensetsuEvents(app, prof) {
    app.querySelectorAll("[data-mmscat]").forEach((b) => b.addEventListener("click", () => {
      state.mensetsuCat = b.dataset.mmscat;
      state.mensetsuOnlyRed = false;
      renderRefsTab(app);
    }));
    const bRed = document.getElementById("btnMobMsRed");
    if (bRed) bRed.addEventListener("click", () => { state.mensetsuOnlyRed = !state.mensetsuOnlyRed; renderRefsTab(app); });
    app.querySelectorAll("[data-mmsprac]").forEach((b) => b.addEventListener("click", () => {
      const id = b.dataset.mmsprac;
      const s = new Set(prof.mensetsu.practicedIds);
      if (s.has(id)) s.delete(id); else s.add(id);
      prof.mensetsu.practicedIds = [...s];
      persistProfile();
      renderRefsTab(app);
    }));
    app.querySelectorAll("[data-mmsopt]").forEach((b) => b.addEventListener("click", () => {
      if (state.mensetsuQuizPicked !== null) return;
      const idx = Number(b.dataset.mmsopt);
      const cur = state.mensetsuQuizDeck[state.mensetsuQuizIdx];
      state.mensetsuQuizPicked = idx;
      if (idx === cur.shuffledQuiz.answer) state.mensetsuQuizCorrect += 1;
      if (state.mensetsuQuizIdx + 1 >= state.mensetsuQuizDeck.length) {
        const total = state.mensetsuQuizDeck.length;
        const pct = total > 0 ? Math.round((state.mensetsuQuizCorrect / total) * 100) : 0;
        const prev = prof.mensetsu.quizBest;
        prof.mensetsu.quizBest = {
          correct: !prev || pct >= prev.bestPct ? state.mensetsuQuizCorrect : prev.correct,
          total,
          bestPct: prev ? Math.max(prev.bestPct, pct) : pct,
          attempts: (prev && prev.attempts ? prev.attempts : 0) + 1
        };
        if (typeof recordProfileHistory === "function") {
          recordProfileHistory(prof, { kind: "mensetsu", scope: "simulasi", label: "Simulasi Mensetsu 33", correct: state.mensetsuQuizCorrect, total, pct });
        }
        persistProfile();
      }
      renderRefsTab(app);
    }));
    const bMn = document.getElementById("btnMobMsNext");
    if (bMn) bMn.addEventListener("click", () => { state.mensetsuQuizIdx += 1; state.mensetsuQuizPicked = null; renderRefsTab(app); });
    const bMr = document.getElementById("btnMobMsRetry");
    if (bMr) bMr.addEventListener("click", () => {
      state.mensetsuQuizDeck = buildMensetsuQuizDeck(MENSETSU_DATA.questions);
      state.mensetsuQuizIdx = 0;
      state.mensetsuQuizPicked = null;
      state.mensetsuQuizCorrect = 0;
      renderRefsTab(app);
    });
    const bMb = document.getElementById("btnMobMsBackList");
    if (bMb) bMb.addEventListener("click", () => { state.refTab = "materi"; state.mensetsuMode = "list"; renderRefsTab(app); });
  }

  function renderMensetsuTab(app) {
    state.tab = "refs";
    state.refId = "mensetsu";
    renderRefsTab(app);
  }

  function renderStatsTab(app) {
    const prof = activeProfile();
    const history = Array.isArray(prof.history) ? prof.history : [];
    const totalSes = history.length;
    const avgPct = totalSes > 0 ? Math.round(history.reduce((s, h) => s + (Number(h.pct) || 0), 0) / totalSes) : 0;
    const modulDone = Object.values(prof.chapters || {}).filter((c) => c && c.bestPct >= 80).length;
    const ed2 = ALL_KOTOBA.filter(isKotobaEd2);
    const mSet = new Set(prof.kotoba.masteredIds);
    const ed2Done = ed2.filter((w) => mSet.has(w.id)).length;
    const ed2ByBab = getMobEd2KotobaByBab();
    const recallAch = summarizeKotobaRecallAchievements(prof.kotoba, ed2, ed2ByBab);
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
      const dEntry = DOKKAI_DATA[String(b)] || DOKKAI_DATA[b];
      const dSes = dEntry ? getSkillSessions(dEntry) : [];
      const dSum = summarizeSkillBabProgress(prof.dokkai && (prof.dokkai[b] || prof.dokkai[String(b)]), dSes);
      if (dSum.isTuntas && dSum.totalQuestions > 0) dokkaiDone += 1;
      dokkaiSessionsDone += dSum.doneSessions;
      dokkaiSessionsTotal += dSum.sessionCount;

      const cEntry = CHOUKAI_DATA[String(b)] || CHOUKAI_DATA[b];
      const cSes = cEntry ? getSkillSessions(cEntry) : [];
      const cSum = summarizeSkillBabProgress(prof.choukai && (prof.choukai[b] || prof.choukai[String(b)]), cSes);
      if (cSum.isTuntas && cSum.totalQuestions > 0) choukaiDone += 1;
      choukaiSessionsDone += cSum.doneSessions;
      choukaiSessionsTotal += cSum.sessionCount;
    }
    const filteredHistory = state.statsFilterKind === "all"
      ? history
      : history.filter((h) => h.kind === state.statsFilterKind);

    app.innerHTML = `
      <section class="m-fondasi-card">
        <div class="m-hud-row"><span>📊 STATISTIK USER</span><span>Profil: ${esc(prof.name)}</span></div>
        <h2 style="margin:0; font-size:17px;">Progres Per-Bab (1–25) &amp; Riwayat</h2>
      </section>

      <div class="m-kpi-grid">
        <div class="m-kpi-card"><div class="m-kpi-val">${totalSes}</div><div class="m-kpi-lbl">Total Sesi</div></div>
        <div class="m-kpi-card"><div class="m-kpi-val">${avgPct}%</div><div class="m-kpi-lbl">Rata Akurasi</div></div>
        <div class="m-kpi-card"><div class="m-kpi-val">${modulDone}/25</div><div class="m-kpi-lbl">Modul ≥80%</div></div>
        <div class="m-kpi-card"><div class="m-kpi-val">${ed2Done}/${ed2.length}</div><div class="m-kpi-lbl">Kotoba ABCD</div></div>
        <div class="m-kpi-card"><div class="m-kpi-val">${recallAch.masteredCount}/${ed2.length}</div><div class="m-kpi-lbl">Kotoba Isian (Ketik)</div></div>
        <div class="m-kpi-card"><div class="m-kpi-val">🏅 ${recallAch.unlockedCount}/${recallAch.totalAchievements}</div><div class="m-kpi-lbl">Ach Isian (${recallAch.babTuntasCount}/25 Bab)</div></div>
        <div class="m-kpi-card"><div class="m-kpi-val">${kanaSum.hiraMastered}/46 · ${kanaSum.kataMastered}/46</div><div class="m-kpi-lbl">Tulis Hira · Kata</div></div>
        <div class="m-kpi-card"><div class="m-kpi-val">${kanaSum.townDone}/16 · ${kanaSum.kanjiMastered}</div><div class="m-kpi-lbl">Town · Kanji</div></div>
        <div class="m-kpi-card"><div class="m-kpi-val">${dokkaiDone}/25</div><div class="m-kpi-lbl">Dokkai ≥75% (${dokkaiSessionsDone}/${dokkaiSessionsTotal || 25} sesi)</div></div>
        <div class="m-kpi-card"><div class="m-kpi-val">${choukaiDone}/25</div><div class="m-kpi-lbl">Choukai ≥75% (${choukaiSessionsDone}/${choukaiSessionsTotal || 25} sesi)</div></div>
      </div>

      <section class="m-fondasi-card">
        <strong style="font-size:14px;">🏅 Achievement Khusus Kotoba Isian (${recallAch.unlockedCount}/${recallAch.totalAchievements})</strong>
        <p style="margin:2px 0 8px; font-size:12px; color:var(--color-ink-muted);">Terpisah dari ABCD — hanya dihitung dari Tes Hafalan Ketik murni tanpa bantuan. Rekor Streak: 🔥 ${recallAch.bestStreak} · Bersih: ${recallAch.totalClean}×</p>
        <div class="m-chip-row">
          ${recallAch.achievements.map((a) => `
            <span class="m-chip ${a.unlocked ? "is-active" : ""}" style="pointer-events:none; font-size:11.5px;">
              ${a.icon} ${esc(a.title)} (${a.unlocked ? "✓ Terbuka" : esc(a.progressText)})
            </span>
          `).join("")}
        </div>
      </section>

      <section class="m-fondasi-card">
        <strong style="font-size:14px;">🕒 Riwayat Latihan (${filteredHistory.length})</strong>
        <div class="m-chip-row">
          ${[["all","Semua"],["modul","Modul"],["kotoba","Kotoba"],["kaiwa","Kaiwa"],["mensetsu","Mensetsu"],["kana","Kana"]].map(([k, lbl]) => `
            <button type="button" class="m-chip ${state.statsFilterKind === k ? "is-active" : ""}" data-mstkind="${k}">${lbl}</button>
          `).join("")}
        </div>
        ${filteredHistory.length === 0 ? `<p style="margin:0; font-size:12.5px; color:var(--color-ink-muted);">Belum ada riwayat pada filter ini.</p>` : filteredHistory.slice(0, 25).map((h) => `
          <div class="m-hist-row">
            <div><strong>${esc(h && h.label ? h.label : "")}</strong><div style="font-size:11px; color:var(--color-ink-muted);">${esc(String((h && h.ts) || "").slice(0, 16).replace("T", " "))}</div></div>
            <span class="m-chip is-active">${Number(h && h.correct) || 0}/${Number(h && h.total) || 0} (${Number(h && h.pct) || 0}%)</span>
          </div>
        `).join("")}
      </section>

      <section class="m-fondasi-card">
        <strong style="font-size:14px;">📘 Progres Per-Bab (1–25)</strong>
        ${Array.from({ length: 25 }, (_, i) => i + 1).map((b) => {
          const mod = prof.chapters[b];
          const kList = (KOTOBA_DATA[b] || []).filter(isKotobaEd2);
          const kDone = kList.filter((w) => mSet.has(w.id)).length;
          const recSt = getKotobaRecallBabStatus(b, prof.kotoba, kList);
          return `
            <div class="m-stat-bab-row">
              <div><strong>Bab ${b}</strong><div style="font-size:11px; color:var(--color-ink-muted);">ABCD ${kDone}/${kList.length} · ✍️ Isian ${recSt.masteredInBab}/${recSt.totalInBab}${recSt.score ? ` (${Number(recSt.score.bestPct) || 0}%)` : ""}</div></div>
              <div style="display:flex; gap:6px; align-items:center;">
                <span>${mod ? `Modul ${Number(mod.bestPct) || 0}%` : "Modul -"}</span>
                <button type="button" class="m-chip" data-mstbab="${b}">Uji</button>
              </div>
            </div>
          `;
        }).join("")}
      </section>
    `;

    app.querySelectorAll("[data-mstkind]").forEach((b) => b.addEventListener("click", () => { state.statsFilterKind = b.dataset.mstkind; renderStatsTab(app); }));
    app.querySelectorAll("[data-mstbab]").forEach((b) => b.addEventListener("click", () => {
      state.tab = "mquiz";
      loadModulBank(Number(b.dataset.mstbab) || 1, state.mquizModeTag);
    }));
  }

  function renderCurrentTab() {
    syncRoute();
    renderTopBarSync();
    const app = document.getElementById("mApp");
    if (!app) return;
    if (state.tab === "kotoba") renderKotobaTab(app);
    else if (state.tab === "kquiz") renderKotobaQuizTab(app);
    else if (state.tab === "mquiz") renderModulQuizTab(app);
    else if (state.tab === "kaiwa") renderKaiwaTab(app);
    else if (state.tab === "refs") renderRefsTab(app);
    else if (state.tab === "kana") renderKanaTab(app);
    else if (state.tab === "fondasi") renderFondasiTab(app);
    else if (state.tab === "mensetsu") renderMensetsuTab(app);
    else if (state.tab === "stats") renderStatsTab(app);
  }

  function initMobilePwa() {
    let deferredPrompt = null;
    const btnInstall = document.getElementById("btnMobInstallPwa");
    const hintEl = document.getElementById("mInstallHint");
    const dev = getDeviceInfo();

    if (btnInstall && dev.isStandalone) btnInstall.hidden = true;

    const renderHint = (msgHtml) => {
      if (!hintEl) return;
      hintEl.innerHTML = `<div>${msgHtml}</div><button type="button" class="m-top-pill" id="btnCloseInstallHint" aria-label="Tutup">✕</button>`;
      hintEl.hidden = false;
      const closeBtn = document.getElementById("btnCloseInstallHint");
      if (closeBtn) closeBtn.addEventListener("click", () => { hintEl.hidden = true; });
    };

    if (typeof window !== "undefined" && window.addEventListener) {
      window.addEventListener("beforeinstallprompt", (e) => {
        if (e && e.preventDefault) e.preventDefault();
        deferredPrompt = e;
        if (btnInstall && !dev.isStandalone) btnInstall.hidden = false;
      });
      window.addEventListener("appinstalled", () => {
        deferredPrompt = null;
        if (btnInstall) btnInstall.hidden = true;
        if (hintEl) hintEl.hidden = true;
      });
    }

    if (btnInstall) {
      btnInstall.addEventListener("click", async () => {
        if (deferredPrompt) {
          try {
            deferredPrompt.prompt();
            if (deferredPrompt.userChoice) await deferredPrompt.userChoice;
          } catch {}
          deferredPrompt = null;
          btnInstall.hidden = true;
          if (hintEl) hintEl.hidden = true;
          return;
        }
        if (hintEl && !hintEl.hidden) {
          hintEl.hidden = true;
          return;
        }
        const iosTip = "<strong>Pasang Aplikasi Mode Mobile (iOS Safari):</strong> Ketuk ikon <strong>Bagikan (⬆️)</strong> lalu pilih <strong>\"Tambah ke Layar Utama\"</strong>.";
        const chromeTip = "<strong>Pasang Aplikasi Mode Mobile:</strong> Ketuk menu browser (<strong>⋮</strong>) di kanan atas lalu pilih <strong>\"Install aplikasi\"</strong> atau <strong>\"Tambahkan ke layar utama\"</strong> agar Mode Mobile terbuka offline.";
        renderHint(dev.isIos ? iosTip : chromeTip);
      });
    }

    if (typeof navigator !== "undefined" && "serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
      navigator.serviceWorker.register(`../sw.js?v=${BANK_VERSION}`, { scope: "../" }).catch(() => {});
    }
  }

  // ===== MOBILE PROFILE MANAGER (UBAH NAMA · GANTI · TAMBAH · BACKUP) =====
  let mobProfileMsg = "";

  function createEmptyMobileProfile(id, name) {
    return {
      id,
      name,
      userMode: "teman",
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
  }

  function openMobileProfileModal() {
    const modal = document.getElementById("mProfileModal");
    if (!modal) return;
    mobProfileMsg = "";
    modal.hidden = false;
    renderMobileProfileModal();
  }

  function closeMobileProfileModal() {
    const modal = document.getElementById("mProfileModal");
    if (modal) modal.hidden = true;
  }

  function renderMobileProfileModal() {
    const body = document.getElementById("mProfileBody");
    if (!body) return;
    const prof = activeProfile();
    const allProfiles = Object.values(profileStore.profiles);
    const modulDone = Object.keys(prof.chapters || {}).filter((k) => prof.chapters[k] && prof.chapters[k].bestPct >= 80).length;
    const refDone = REFERENCES.filter((r) => prof.refs[r.id] && prof.refs[r.id].bestPct >= 80).length;
    const recallAchModal = getMobRecallAchSummary(prof);

    body.innerHTML = `
      ${mobProfileMsg ? `<div class="m-feedback is-ok">${esc(mobProfileMsg)}</div>` : ""}
      <div class="m-desktop-note">
        <strong>Profil Aktif:</strong> ${esc(prof.name)} · Modul Tuntas: <strong>${modulDone}/25</strong> · Kotoba ABCD: <strong>${prof.kotoba.masteredIds.length}</strong> · ✍️ Isian: <strong>${recallAchModal.babTuntasCount}/25 Bab (🏅 ${recallAchModal.unlockedCount}/${recallAchModal.totalAchievements})</strong> · Referensi: <strong>${refDone}/${REFERENCES.length}</strong>
      </div>
      <button type="button" class="m-btn-primary" id="btnMobOpenStatsFromModal" style="width:100%;">📊 Lihat Statistik Per-Bab &amp; Riwayat Lengkap</button>

      <div class="m-setting-group">
        <span class="m-setting-label">✏️ Ubah Nama Profil Aktif</span>
        <form class="m-recall-form" id="mRenameProfileForm">
          <input type="text" class="m-text-input" id="mRenameProfileInput" maxlength="30" value="${esc(prof.name)}" placeholder="Nama profil baru...">
          <button type="submit" class="m-btn-soft" style="width:100%;">✏️ Simpan Nama Profil</button>
        </form>
      </div>

      <div class="m-setting-group">
        <span class="m-setting-label">🔄 Ganti / Hapus Profil</span>
        ${allProfiles.map((p) => {
          const isAct = p.id === prof.id;
          const bCnt = Object.keys(p.chapters || {}).length;
          return `
            <div class="m-prof-row ${isAct ? "is-active" : ""}">
              <div style="min-width:0;">
                <strong style="font-size:13.5px;">${esc(p.name)}</strong>
                <div style="font-size:11.5px; color:var(--color-ink-muted);">${isAct ? "Aktif sekarang · " : ""}${bCnt} bab tersimpan · ${((p.kotoba && p.kotoba.masteredIds) || []).length} kata</div>
              </div>
              <div style="display:flex; gap:5px; flex-shrink:0;">
                ${!isAct ? `<button type="button" class="m-chip is-active" data-mswitch="${esc(p.id)}">Pakai</button>` : ""}
                ${allProfiles.length > 1 && !isAct ? `<button type="button" class="m-chip is-warn" data-mdel="${esc(p.id)}">Hapus</button>` : ""}
              </div>
            </div>
          `;
        }).join("")}
      </div>

      <div class="m-setting-group">
        <span class="m-setting-label">➕ Buat Profil Baru (0% Bersih)</span>
        <form class="m-recall-form" id="mCreateProfileForm">
          <input type="text" class="m-text-input" id="mNewProfileName" maxlength="30" placeholder="Nama profil baru (mis. Budi)">
          <button type="submit" class="m-btn-primary" style="width:100%;">+ Buat &amp; Pakai Profil</button>
        </form>
      </div>

      <div class="m-setting-group">
        <span class="m-setting-label">💾 Cadangan Skor (.json)</span>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button type="button" class="m-btn-soft" id="btnMobExportJson" style="flex:1;">⬇️ Download</button>
          <button type="button" class="m-btn-soft" id="btnMobImportJson" style="flex:1;">⬆️ Import</button>
          <input type="file" id="mImportJsonInput" accept=".json,application/json" hidden>
        </div>
      </div>
    `;

    const bOpenStats = document.getElementById("btnMobOpenStatsFromModal");
    if (bOpenStats) {
      bOpenStats.addEventListener("click", () => {
        closeMobileProfileModal();
        switchTab("stats");
      });
    }

    const renameForm = document.getElementById("mRenameProfileForm");
    if (renameForm) {
      renameForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const inp = document.getElementById("mRenameProfileInput");
        const nextName = (inp && inp.value ? inp.value : "").trim();
        if (!nextName || nextName === activeProfile().name) return;
        activeProfile().name = nextName;
        persistProfile();
        mobProfileMsg = `✓ Nama profil diubah menjadi "${nextName}".`;
        renderMobileProfileModal();
      });
    }

    body.querySelectorAll("[data-mswitch]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.mswitch;
        if (!profileStore.profiles[id]) return;
        profileStore.activeId = id;
        persistProfile();
        mobProfileMsg = `✓ Beralih ke profil "${activeProfile().name}".`;
        renderCurrentTab();
        renderMobileProfileModal();
      });
    });

    body.querySelectorAll("[data-mdel]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.mdel;
        if (id === profileStore.activeId || !profileStore.profiles[id]) return;
        const removed = profileStore.profiles[id].name;
        delete profileStore.profiles[id];
        persistProfile();
        mobProfileMsg = `Profil "${removed}" dihapus.`;
        renderMobileProfileModal();
      });
    });

    const createForm = document.getElementById("mCreateProfileForm");
    if (createForm) {
      createForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const inp = document.getElementById("mNewProfileName");
        const name = (inp && inp.value ? inp.value : "").trim();
        if (!name) return;
        const newId = `p_${Date.now()}`;
        profileStore.profiles[newId] = createEmptyMobileProfile(newId, name);
        profileStore.activeId = newId;
        persistProfile();
        mobProfileMsg = `✓ Profil baru "${name}" dibuat & diaktifkan!`;
        renderCurrentTab();
        renderMobileProfileModal();
      });
    }

    const btnExp = document.getElementById("btnMobExportJson");
    if (btnExp && typeof Blob !== "undefined" && typeof URL !== "undefined" && typeof URL.createObjectURL === "function") {
      btnExp.addEventListener("click", () => {
        const payload = { app: "minna-no-nihongo-n5", version: 3, exportedAt: new Date().toISOString(), profile: activeProfile() };
        const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `minna-n5-${activeProfile().name.toLowerCase().replace(/[^a-z0-9]+/g, "-") || "backup"}.json`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
      });
    }

    const btnImp = document.getElementById("btnMobImportJson");
    const impIn = document.getElementById("mImportJsonInput");
    if (btnImp && impIn) {
      btnImp.addEventListener("click", () => impIn.click());
      impIn.addEventListener("change", () => {
        const file = impIn.files && impIn.files[0];
        if (!file || typeof FileReader === "undefined") return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const parsed = JSON.parse(String(reader.result || ""));
            const clean = typeof validateAndSanitizeN5Import === "function"
              ? validateAndSanitizeN5Import(parsed)
              : null;
            if (!clean) throw new Error("Format backup tidak valid");
            const cur = activeProfile();
            cur.chapters = clean.chapters;
            cur.kana = clean.kana;
            cur.refs = clean.refs;
            cur.kotoba = clean.kotoba;
            cur.finalExam = clean.finalExam;
            cur.wrongBank = clean.wrongBank;
            cur.seenBankIds = clean.seenBankIds;
            cur.seenBankCounts = clean.seenBankCounts;
            cur.history = clean.history;
            cur.kaiwa = clean.kaiwa;
            cur.choukai = clean.choukai;
            cur.dokkai = clean.dokkai;
            cur.jftHistory = clean.jftHistory;
            cur.jftSeenCounts = clean.jftSeenCounts;
            cur.finalSeenCounts = clean.finalSeenCounts;
            cur.mensetsu = clean.mensetsu;
            cur.kanaProgress = clean.kanaProgress;
            if (clean.userMode === "perbaikan" || clean.userMode === "teman") {
              cur.userMode = clean.userMode;
            }
            ensureProfileShapes(cur);
            persistProfile();
            mobProfileMsg = `✓ Backup berhasil di-import ke "${cur.name}".`;
            renderCurrentTab();
            renderMobileProfileModal();
          } catch (err) {
            mobProfileMsg = err && err.message ? err.message : "File backup JSON tidak valid.";
            renderMobileProfileModal();
          }
        };
        reader.readAsText(file);
      });
    }
  }

  function flattenMobIrodoriA1Vocab() {
    const raw = window.MNN_IRODORI_A1_VOCAB;
    if (!raw || typeof raw !== "object") return [];
    const out = [];
    for (let bab = 1; bab <= 18; bab++) {
      const groups = Array.isArray(raw[bab]) ? raw[bab] : [];
      groups.forEach((g, gi) => {
        const items = Array.isArray(g && g.items) ? g.items : [];
        items.forEach((it, ii) => {
          if (!it || !it.jp) return;
          out.push({
            uid: `ir-a1-${bab}-${gi}-${ii}`,
            bab,
            jp: String(it.jp),
            kana: String(it.jp),
            romaji: String(it.romaji || ""),
            arti: String(it.id || ""),
            audio: String(it.audio || it.jp),
            emoji: String(it.emoji || ""),
            kind: it.kind === "statement" ? "Ungkapan" : "Kata"
          });
        });
      });
    }
    return out;
  }

  function ensureMobIrodoriVocab() {
    if (window.MNN_IRODORI_A1_VOCAB) {
      state.irodoriVocabLoading = false;
      state.irodoriVocabError = false;
      return;
    }
    if (state.irodoriVocabLoading) return;
    state.irodoriVocabLoading = true;
    state.irodoriVocabError = false;
    loadVendorScriptOnce(
      `../irodori/data/irodori-vocab.js?v=${encodeURIComponent(ASSET_VERSION || "")}`,
      () => Boolean(window.MNN_IRODORI_A1_VOCAB)
    )
      .then((ok) => {
        state.irodoriVocabLoading = false;
        state.irodoriVocabError = !ok && !window.MNN_IRODORI_A1_VOCAB;
        renderMobGlobalSearchResults();
      })
      .catch(() => {
        state.irodoriVocabLoading = false;
        state.irodoriVocabError = true;
        renderMobGlobalSearchResults();
      });
  }

  function renderMobGlobalSearchResults() {
    const box = document.getElementById("mGlobalKotobaResults");
    if (!box) return;
    const q = (state.globalQuery || "").trim();
    const dir = sanitizeKotobaSearchDir(state.globalDir);
    const limitVal = state.globalShowAll ? 0 : 15;
    if (!q) {
      if (state.globalSrcIrodori && state.irodoriVocabLoading) {
        box.innerHTML = `<div class="m-gkb-status">⏳ Memuat kosakata Irodori A1…</div>`;
      } else if (state.globalSrcIrodori && state.irodoriVocabError) {
        box.innerHTML = `<div class="m-gkb-status is-err">⚠️ Gagal memuat Irodori A1.</div>`;
      } else {
        box.innerHTML = `<div class="m-gkb-status">Ketik kata Jepang, romaji, atau arti Indonesia.</div>`;
      }
      return;
    }
    const parts = [];
    let totalAll = 0;
    let anyMore = false;
    if (state.globalSrcMinna) {
      const pool = state.showEd1Archive ? ALL_KOTOBA : ALL_KOTOBA.filter(isKotobaEd2);
      const res = searchGlobalKotoba(pool, q, { dir, limit: limitVal });
      totalAll += res.total;
      if (res.hasMore) anyMore = true;
      parts.push(`
        <div class="m-gkb-group">
          <div class="m-gkb-group-head"><span>📘 Minna N5 (1–25)</span><span>${res.total}</span></div>
          ${res.total === 0 ? `<div class="m-gkb-status">Tidak ada di Minna N5.</div>` : res.results.map((w) => `
            <div class="m-gkb-card">
              <div class="m-gkb-top">
                <span class="m-gkb-badge m-gkb-minna">📘 Minna · Bab ${w.bab}</span>
                <button type="button" class="m-tts-btn" data-mspeak="${esc(w.kana)}" aria-label="Audio">🔊</button>
              </div>
              <div class="m-gkb-jp">${w.emoji && state.kotobaEmojiSize !== "off" ? `${w.emoji} ` : ""}${esc(w.kana)}${w.kanji ? ` <span class="m-book-kanji">(${esc(w.kanji)})</span>` : ""}</div>
              ${state.showRomaji && w.romaji ? `<div class="m-gkb-romaji">${esc(w.romaji)}</div>` : ""}
              <div class="m-gkb-arti">${esc(w.arti)}</div>
              <button type="button" class="m-gkb-link" data-mgk-open-minna="${w.bab}" data-mgk-word-id="${esc(w.id)}">Buka di Kotoba Bab ${w.bab} →</button>
            </div>
          `).join("")}
        </div>
      `);
    }
    if (state.globalSrcIrodori) {
      if (state.irodoriVocabLoading) {
        parts.push(`<div class="m-gkb-status">⏳ Memuat kosakata Irodori A1…</div>`);
      } else if (state.irodoriVocabError) {
        parts.push(`<div class="m-gkb-status is-err">⚠️ Gagal memuat Irodori A1.</div>`);
      } else {
        const res = searchGlobalKotoba(flattenMobIrodoriA1Vocab(), q, { dir, limit: limitVal });
        totalAll += res.total;
        if (res.hasMore) anyMore = true;
        parts.push(`
          <div class="m-gkb-group">
            <div class="m-gkb-group-head"><span>🎨 Irodori A1 (01–18)</span><span>${res.total}</span></div>
            ${res.total === 0 ? `<div class="m-gkb-status">Tidak ada di Irodori A1.</div>` : res.results.map((it) => `
              <div class="m-gkb-card is-irodori">
                <div class="m-gkb-top">
                  <span class="m-gkb-badge m-gkb-irodori">🎨 Irodori A1 · Bab ${String(it.bab).padStart(2, "0")}</span>
                  <button type="button" class="m-tts-btn" data-mspeak="${esc(it.audio || it.jp)}" aria-label="Audio">🔊</button>
                </div>
                <div class="m-gkb-jp">${it.emoji && state.kotobaEmojiSize !== "off" ? `${it.emoji} ` : ""}${esc(it.jp)}</div>
                ${state.showRomaji && it.romaji ? `<div class="m-gkb-romaji">${esc(it.romaji)}</div>` : ""}
                <div class="m-gkb-arti">${esc(it.arti)}</div>
                <a class="m-gkb-link" href="../irodori/#/bab/${it.bab}/vocab">Buka Irodori Bab ${it.bab} →</a>
              </div>
            `).join("")}
          </div>
        `);
      }
    }
    box.innerHTML = parts.join("") + (anyMore && !state.globalShowAll
      ? `<button type="button" class="m-btn-soft" id="btnMobGlobalShowAll" style="width:100%;margin-top:8px;">Tampilkan semua (${totalAll} hasil)</button>`
      : "");
    box.querySelectorAll("[data-mgk-open-minna]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const bab = String(Number(btn.dataset.mgkOpenMinna) || 1);
        const wid = btn.dataset.mgkWordId || "";
        state.globalPanelOpen = false;
        const panel = document.getElementById("mGlobalSearchPanel");
        const trig = document.getElementById("btnMobGlobalSearch");
        if (panel) panel.hidden = true;
        if (trig) { trig.classList.remove("is-active"); trig.setAttribute("aria-expanded", "false"); }
        state.tab = "kotoba";
        state.kotobaScope = bab;
        state.kotobaPoolFilter = "all";
        state.kotobaSearch = "";
        state.kotobaSearchGlobal = false;
        state.kotobaFocusId = wid;
        if (state.kotobaMemMode === "swipe") state.kotobaMemMode = "table";
        startKotobaSession(bab, state.kotobaMemMode, null, "kotoba");
        renderCurrentTab();
        setTimeout(() => {
          const sel = `[data-brow="${CSS && CSS.escape ? CSS.escape(wid) : wid}"], [data-mcard-wrap="${CSS && CSS.escape ? CSS.escape(wid) : wid}"]`;
          const el = document.querySelector(sel);
          if (el && typeof el.scrollIntoView === "function") el.scrollIntoView({ behavior: "smooth", block: "center" });
        }, 50);
      });
    });
    const btnMore = document.getElementById("btnMobGlobalShowAll");
    if (btnMore) btnMore.addEventListener("click", () => { state.globalShowAll = true; renderMobGlobalSearchResults(); });
  }

  function renderMobGlobalSearchPanel() {
    const panel = document.getElementById("mGlobalSearchPanel");
    if (!panel) return;
    panel.hidden = !state.globalPanelOpen;
    const trig = document.getElementById("btnMobGlobalSearch");
    if (trig) {
      trig.classList.toggle("is-active", state.globalPanelOpen);
      trig.setAttribute("aria-expanded", String(state.globalPanelOpen));
    }
    if (!state.globalPanelOpen) return;
    panel.innerHTML = `
      <div class="m-gkb-panel-head">
        <strong>🔍 Global Search Kotoba</strong>
        <button type="button" class="m-top-pill" id="btnCloseMobGlobalSearch" aria-label="Tutup">✕</button>
      </div>
      <div class="m-chip-row">
        <button type="button" class="m-chip ${state.globalSrcMinna ? "is-active" : ""}" id="btnMobGlobalSrcMinna">📘 Minna (1–25)</button>
        <button type="button" class="m-chip m-chip-irodori ${state.globalSrcIrodori ? "is-active" : ""}" id="btnMobGlobalSrcIrodori">🎨 + Irodori A1</button>
      </div>
      <div class="m-gkb-input-wrap">
        <input type="search" class="m-search" id="mGlobalKotobaInput" value="${esc(state.globalQuery)}" placeholder="🔍 Cari kanji / kana / romaji / arti...">
        <button type="button" class="m-gkb-clear" id="btnMobGlobalClear" ${state.globalQuery ? "" : "hidden"}>×</button>
      </div>
      <div class="m-chip-row">
        <button type="button" class="m-chip ${state.globalDir === "all" ? "is-active" : ""}" data-mgk-dir="all">Semua</button>
        <button type="button" class="m-chip ${state.globalDir === "jp-id" ? "is-active" : ""}" data-mgk-dir="jp-id">JP → ID</button>
        <button type="button" class="m-chip ${state.globalDir === "id-jp" ? "is-active" : ""}" data-mgk-dir="id-jp">ID → JP</button>
      </div>
      <div id="mGlobalKotobaResults"></div>
    `;
    renderMobGlobalSearchResults();
    const closeBtn = document.getElementById("btnCloseMobGlobalSearch");
    if (closeBtn) closeBtn.addEventListener("click", () => { state.globalPanelOpen = false; renderMobGlobalSearchPanel(); });
    const srcM = document.getElementById("btnMobGlobalSrcMinna");
    if (srcM) srcM.addEventListener("click", () => {
      if (state.globalSrcMinna && !state.globalSrcIrodori) { state.globalSrcMinna = false; state.globalSrcIrodori = true; ensureMobIrodoriVocab(); }
      else state.globalSrcMinna = !state.globalSrcMinna;
      renderMobGlobalSearchPanel();
    });
    const srcI = document.getElementById("btnMobGlobalSrcIrodori");
    if (srcI) srcI.addEventListener("click", () => {
      if (state.globalSrcIrodori && !state.globalSrcMinna) { state.globalSrcIrodori = false; state.globalSrcMinna = true; }
      else state.globalSrcIrodori = !state.globalSrcIrodori;
      if (state.globalSrcIrodori) ensureMobIrodoriVocab();
      renderMobGlobalSearchPanel();
    });
    const inp = document.getElementById("mGlobalKotobaInput");
    const clr = document.getElementById("btnMobGlobalClear");
    if (inp) {
      inp.addEventListener("input", () => {
        state.globalQuery = inp.value;
        state.globalShowAll = false;
        if (clr) clr.hidden = !state.globalQuery;
        renderMobGlobalSearchResults();
      });
    }
    if (clr) clr.addEventListener("click", () => {
      state.globalQuery = "";
      state.globalShowAll = false;
      if (inp) { inp.value = ""; inp.focus(); }
      clr.hidden = true;
      renderMobGlobalSearchResults();
    });
    panel.querySelectorAll("[data-mgk-dir]").forEach((b) => b.addEventListener("click", () => {
      state.globalDir = sanitizeKotobaSearchDir(b.dataset.mgkDir);
      panel.querySelectorAll("[data-mgk-dir]").forEach((x) => x.classList.toggle("is-active", x.dataset.mgkDir === state.globalDir));
      renderMobGlobalSearchResults();
    }));
  }

  function init() {
    applyTheme(state.theme);
    detectJaVoices();
    if ("speechSynthesis" in window && typeof window.speechSynthesis.addEventListener === "function") {
      window.speechSynthesis.addEventListener("voiceschanged", detectJaVoices);
    }

    rebuildKanaDeck();
    if (ROUTER) {
      ROUTER.init("#/kotoba");
      ROUTER.onChange((parts) => applyRoute(parts));
      applyRoute(ROUTER.current());
    } else {
      startKotobaSession("1", "swipe", null, "kotoba");
      renderCurrentTab();
    }

    document.querySelectorAll("#mTabbar [data-mtab]").forEach((btn) => btn.addEventListener("click", () => switchTab(btn.dataset.mtab)));
    document.querySelectorAll("[data-mquick]").forEach((btn) => btn.addEventListener("click", () => switchTab(btn.dataset.mquick)));
    const bGlobal = document.getElementById("btnMobGlobalSearch");
    if (bGlobal) {
      bGlobal.addEventListener("click", () => {
        state.globalPanelOpen = !state.globalPanelOpen;
        renderMobGlobalSearchPanel();
        if (state.globalPanelOpen) {
          const inp = document.getElementById("mGlobalKotobaInput");
          if (inp) inp.focus();
        }
      });
    }

    const dev = getDeviceInfo();
    const bProf = document.getElementById("btnMobProfile");
    if (bProf) bProf.addEventListener("click", openMobileProfileModal);
    const bCloseProf = document.getElementById("btnCloseMobProfile");
    if (bCloseProf) bCloseProf.addEventListener("click", closeMobileProfileModal);
    const mProfModal = document.getElementById("mProfileModal");
    if (mProfModal) mProfModal.addEventListener("click", (e) => { if (e.target === mProfModal) closeMobileProfileModal(); });
    const bTheme = document.getElementById("btnMobTheme");
    if (bTheme) bTheme.addEventListener("click", () => { applyTheme(state.theme === "dark" ? "light" : "dark"); renderTopBarSync(); });
    const bRom = document.getElementById("btnMobRomaji");
    if (bRom) bRom.addEventListener("click", () => { state.showRomaji = !state.showRomaji; persistPrefs(); renderCurrentTab(); });
    const bPc = document.getElementById("btnMobPcMode");
    if (bPc) {
      bPc.hidden = Boolean(dev.isHardPhone);
      bPc.addEventListener("click", goPcDesktop);
    }

    document.addEventListener("click", (e) => {
      const spBtn = e.target && e.target.closest ? e.target.closest("[data-mspeak]") : null;
      if (!spBtn) return;
      e.stopPropagation();
      if (state.kaiwaPlaying) {
        stopKaiwaPlayback();
        document.querySelectorAll(".m-kaiwa-bubble.is-active-line").forEach((el) => el.classList.remove("is-active-line"));
        const pt = document.getElementById("btnKaiwaPlayToggle");
        if (pt) {
          const d = getActiveMobileKaiwaDialog();
          pt.textContent = d && d.intro && state.kaiwaWithIntro ? "▶️ Putar Seluruh Dialog" : "▶️ Putar Dialog dari Awal (0)";
        }
      }
      speakText(spBtn.dataset.mspeak, {
        btn: spBtn,
        gender: spBtn.dataset.mgender || "",
        tempo: spBtn.dataset.mtempo ? Number(spBtn.dataset.mtempo) : 1.0,
        slot: spBtn.dataset.mslot ? Number(spBtn.dataset.mslot) : 0
      });
    });

    initMobilePwa();
    if (typeof window !== "undefined" && typeof window.__mnnHideBootLoader === "function") {
      window.__mnnHideBootLoader();
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
