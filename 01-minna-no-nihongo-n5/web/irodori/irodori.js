/* Irodori A1 (にゅうもん) — Shell Engine Mandiri (Mode Percakapan Kana Murni: 0 Kanji)
 * Storage terisolasi: mnn_irodori_a1_v1 (tidak menyentuh data atau skor Minna N5).
 * Memakai utilitas window.MNN_SHARED, window.MNN_IRODORI_AUDIO, window.MNN_IRODORI_TOOLS,
 * dan window.MNN_IRODORI_A1_POCKET bila tersedia (dengan fallback aman).
 */
(function () {
  "use strict";

  const STORAGE_KEY = "mnn_irodori_a1_v1";
  const STORAGE_THEME = "mnn_theme_mode_v1";
  const VALID_TABS = ["cando", "vocab", "dialog", "cards", "grammar", "tips", "quiz"];
  const VALID_POCKET_TABS = ["emergency", "numbers", "signs", "tasks"];

  const QUIZ_HUB_MODES = [
    { key: "wave-1", label: "Gelombang 1 (Bab 1–6)", wave: "1", limit: null },
    { key: "wave-2", label: "Gelombang 2 (Bab 7–12)", wave: "2", limit: null },
    { key: "wave-3", label: "Gelombang 3 (Bab 13–18)", wave: "3", limit: null },
    { key: "all-10", label: "Acak Semua (10 soal)", wave: "all", limit: 10 },
    { key: "all-20", label: "Acak Semua (20 soal)", wave: "all", limit: 20 },
    { key: "wrong", label: "🔁 Soal Salah Saja", wave: "wrong", limit: null }
  ];

  const TAB_META = [
    { id: "cando", label: "✅ Can-do" },
    { id: "vocab", label: "📚 ことば" },
    { id: "dialog", label: "💬 Dialog & Frasa" },
    { id: "cards", label: "🪪 Kartu Situasi" },
    { id: "grammar", label: "📘 ぶんぽうノート" },
    { id: "tips", label: "🇯🇵 せいかつ TIPS" },
    { id: "quiz", label: "🎯 Kuis" }
  ];

  const POCKET_TABS = [
    { id: "emergency", label: "🆘 Frasa Darurat" },
    { id: "numbers", label: "🔢 Angka, Jam & Hitungan" },
    { id: "signs", label: "🪧 Papan & Rambu Jepang" },
    { id: "tasks", label: "✍️ Simulasi Praktik" }
  ];

  const CANDO_LEVELS = [
    { level: 0, label: "Belum", cls: "" },
    { level: 1, label: "☆ Bantuan", cls: "is-help" },
    { level: 2, label: "☆☆ Hampir", cls: "is-almost" },
    { level: 3, label: "☆☆☆ Mandiri", cls: "is-done" }
  ];

  const S = window.MNN_SHARED || {};
  const AUDIO = window.MNN_IRODORI_AUDIO || null;
  const T = window.MNN_IRODORI_TOOLS || null;
  const EMOJI = window.MNN_IRODORI_A1_EMOJI || null;
  const META = window.MNN_IRODORI_A1_META || { topics: [], lessons: [], candos: [] };
  const LESSONS_DATA = window.MNN_IRODORI_A1_LESSONS || {};
  const VOCAB_DATA = window.MNN_IRODORI_A1_VOCAB || {};
  const POCKET = window.MNN_IRODORI_A1_POCKET || {
    emergencyPhrases: [],
    numbersAndCounters: [],
    signboardGlossary: [],
    miniTasks: []
  };

  const candoByNo = new Map();
  (META.candos || []).forEach((c) => candoByNo.set(String(c.no), c));

  const lessonByNum = new Map();
  (META.lessons || []).forEach((l) => lessonByNum.set(Number(l.num), l));

  const topicById = new Map();
  (META.topics || []).forEach((t) => topicById.set(String(t.id), t));

  const FURIGANA_PAIR_RE = /([0-9０-９,]*[\u4e00-\u9faf\u3005\u30f6]+)\[([\u3040-\u309f\u30a0-\u30ffー]+)\]/g;
  const MAX_CANDO_LOG_FALLBACK = 200;
  const FALLBACK_CANDO_ACHIEVEMENTS = [
    { id: "klaim-pertama", icon: "☆", title: "Klaim Pertama", desc: "Pertama kali menandai satu Can-do sebagai ☆☆☆ Mandiri." },
    { id: "klaim-10", icon: "✍️", title: "10 Can-do Mandiri", desc: "Menandai 10 Can-do sebagai ☆☆☆ Mandiri." },
    { id: "klaim-semua", icon: "🏅", title: "Semua Can-do Mandiri", desc: "Menandai seluruh 79 Can-do sebagai ☆☆☆ Mandiri." },
    { id: "teruji-pertama", icon: "✅", title: "Lulus Uji Pertama", desc: "Lulus Uji Can-do pertamamu tanpa hint." },
    { id: "teruji-5", icon: "🧪", title: "Teruji 5 Can-do", desc: "5 Can-do sudah berstatus ✅ Teruji." },
    { id: "teruji-10", icon: "🔬", title: "Teruji 10 Can-do", desc: "10 Can-do sudah berstatus ✅ Teruji." },
    { id: "teruji-25", icon: "🎯", title: "Teruji 25 Can-do", desc: "25 Can-do sudah berstatus ✅ Teruji." },
    { id: "teruji-50", icon: "🚀", title: "Teruji 50 Can-do", desc: "50 Can-do sudah berstatus ✅ Teruji." },
    { id: "teruji-79", icon: "👑", title: "Teruji 79 Can-do", desc: "Seluruh 79 Can-do sudah berstatus ✅ Teruji." },
    { id: "gelombang-1", icon: "🌊", title: "Gelombang 1 Teruji", desc: "Semua Can-do Bab 1–6 (01–25) lulus uji." },
    { id: "gelombang-2", icon: "🌊", title: "Gelombang 2 Teruji", desc: "Semua Can-do Bab 7–12 (26–51) lulus uji." },
    { id: "gelombang-3", icon: "🌊", title: "Gelombang 3 Teruji", desc: "Semua Can-do Bab 13–18 (52–79) lulus uji." },
    { id: "comeback", icon: "💪", title: "Bangkit Kembali", desc: "Lulus uji sebuah Can-do setelah sebelumnya gagal di Can-do yang sama." },
    { id: "uji-ulang", icon: "🔁", title: "Tuntas Ulang", desc: "Lulus uji untuk kedua kalinya pada Can-do yang sama." },
    { id: "kuis-pertama", icon: "🎯", title: "Kuis Bab Pertama", desc: "Menyelesaikan Kuis pada 1 Bab." },
    { id: "kuis-9-bab", icon: "📘", title: "Separuh Kuis Bab", desc: "Menyelesaikan Kuis pada 9 Bab berbeda." },
    { id: "kuis-semua-bab", icon: "🏆", title: "Semua Kuis Bab", desc: "Menyelesaikan Kuis pada seluruh 18 Bab." },
    { id: "kuis-sempurna", icon: "💯", title: "Kuis Bab Sempurna", desc: "Meraih skor 100% pada salah satu Kuis Bab." },
    { id: "gabungan-pertama", icon: "🧩", title: "Kuis Gabungan Pertama", desc: "Menyelesaikan 1 sesi Kuis Skenario Gabungan." },
    { id: "gabungan-lulus", icon: "🔥", title: "Skenario Mantap (80%+)", desc: "Meraih skor minimal 80% pada Kuis Skenario Gabungan." },
    { id: "gabungan-sempurna", icon: "🌟", title: "Kuis Gabungan Sempurna", desc: "Meraih skor 100% pada Kuis Skenario Gabungan." },
    { id: "drill-pertama", icon: "🎧", title: "Latihan Ketik Pertama", desc: "Menyelesaikan 1 sesi Latihan Ketik Kana." },
    { id: "drill-lulus", icon: "⌨️", title: "Ketik Kana Mantap (80%+)", desc: "Meraih skor minimal 80% pada Latihan Ketik Kana." },
    { id: "drill-sempurna", icon: "💎", title: "Ketik Kana Sempurna", desc: "Meraih skor 100% pada Latihan Ketik Kana." },
    { id: "drill-semua-wave", icon: "🗺️", title: "3 Gelombang Ketik", desc: "Menyelesaikan Latihan Ketik Kana di semua gelombang (Bab 1–6, 7–12, 13–18)." }
  ];

  function fbToEpochMs(val) {
    if (typeof val === "number" && Number.isFinite(val) && val > 0) return Math.floor(val);
    if (typeof val === "string" && val.trim()) {
      const n = Number(val);
      if (Number.isFinite(n) && n > 0) return Math.floor(n);
      const parsed = Date.parse(val);
      if (Number.isFinite(parsed) && parsed > 0) return Math.floor(parsed);
    }
    return 0;
  }

  function fbNormalizeCandoVerified(raw) {
    const out = {};
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return out;
    Object.keys(raw).forEach((k) => {
      const key = String(k).trim();
      if (!key) return;
      const val = raw[k];
      if (val === true) {
        out[key] = { at: 0, score: "" };
        return;
      }
      if (!val || typeof val !== "object" || Array.isArray(val)) return;
      const at = fbToEpochMs(val.at);
      let score = "";
      if (typeof val.score === "string") score = val.score.trim();
      else if (val.score !== undefined && val.score !== null && Number.isFinite(Number(val.score))) score = String(val.score);
      if (!at && !score) return;
      out[key] = { at, score };
    });
    return out;
  }

  function fbNormalizeCandoLogEntry(entry) {
    if (!entry || typeof entry !== "object" || Array.isArray(entry)) return null;
    const type = typeof entry.type === "string" ? entry.type.trim() : "";
    if (!type) return null;
    const out = { at: fbToEpochMs(entry.at), type };
    const noRaw = entry.candoNo;
    const no = typeof noRaw === "string" || typeof noRaw === "number" ? String(noRaw).trim() : "";
    if (no) out.candoNo = no;
    out.label = typeof entry.label === "string" ? entry.label.trim() : "";
    if (typeof entry.detail === "string" && entry.detail.trim()) out.detail = entry.detail.trim();
    return out;
  }

  function fbNormalizeCandoLog(raw) {
    const out = [];
    if (!Array.isArray(raw)) return out;
    for (let i = 0; i < raw.length && out.length < MAX_CANDO_LOG_FALLBACK; i++) {
      const entry = fbNormalizeCandoLogEntry(raw[i]);
      if (entry) out.push(entry);
    }
    return out;
  }

  function fbNormalizeAchievements(raw) {
    const out = {};
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return out;
    Object.keys(raw).forEach((k) => {
      const key = String(k).trim();
      if (!key) return;
      const val = raw[k];
      if (val === true) {
        out[key] = 0;
        return;
      }
      const at = fbToEpochMs(val);
      if (at > 0) out[key] = at;
    });
    return out;
  }

  /* =========================================================================
   * Store & Tools Helpers (isolated mnn_irodori_a1_v1)
   * ========================================================================= */
  function fallbackNormalizeStore(raw) {
    const src = raw && typeof raw === "object" && !Array.isArray(raw) ? raw : {};
    const candoDone = src.candoDone && typeof src.candoDone === "object" && !Array.isArray(src.candoDone) ? { ...src.candoDone } : {};
    const candoLevels = src.candoLevels && typeof src.candoLevels === "object" && !Array.isArray(src.candoLevels) ? { ...src.candoLevels } : {};
    Object.keys(candoDone).forEach((k) => {
      if (candoDone[k] === true && !(k in candoLevels)) candoLevels[k] = 3;
    });
    Object.keys(candoLevels).forEach((k) => {
      if (Number(candoLevels[k]) >= 3) candoDone[k] = true;
    });
    const safeScoreMap = (rawMap) => {
      const out = {};
      if (!rawMap || typeof rawMap !== "object" || Array.isArray(rawMap)) return out;
      Object.keys(rawMap).forEach((k) => {
        const v = rawMap[k];
        if (!v || typeof v !== "object" || Array.isArray(v)) return;
        const tot = Math.max(0, Math.floor(Number(v.total) || 0));
        const cor = Math.max(0, Math.floor(Number(v.correct) || 0));
        const pct = Math.min(100, Math.max(0, Math.floor(Number(v.bestPct) || 0)));
        out[k] = { correct: cor, total: tot, bestPct: pct, attempts: Math.max(0, Math.floor(Number(v.attempts) || 0)) };
      });
      return out;
    };
    const seenRaw = src.seenCounts && typeof src.seenCounts === "object" ? src.seenCounts : {};
    return {
      candoDone,
      candoLevels,
      candoVerified: fbNormalizeCandoVerified(src.candoVerified),
      candoTestLog: fbNormalizeCandoLog(src.candoTestLog),
      achievements: fbNormalizeAchievements(src.achievements),
      cardMastered: Array.isArray(src.cardMastered) ? src.cardMastered.filter((x) => typeof x === "string") : [],
      vocabMastered: Array.isArray(src.vocabMastered) ? src.vocabMastered.filter((x) => typeof x === "string") : [],
      quizScores: safeScoreMap(src.quizScores),
      drillBest: safeScoreMap(src.drillBest),
      wrongQuizIds: Array.isArray(src.wrongQuizIds) ? src.wrongQuizIds.filter((x) => typeof x === "string") : [],
      wrongDrillIds: Array.isArray(src.wrongDrillIds) ? src.wrongDrillIds.filter((x) => typeof x === "string") : [],
      seenCounts: {
        quiz: seenRaw.quiz && typeof seenRaw.quiz === "object" ? { ...seenRaw.quiz } : {},
        drill: seenRaw.drill && typeof seenRaw.drill === "object" ? { ...seenRaw.drill } : {}
      },
      streak: Math.max(0, Math.floor(Number(src.streak) || 0)),
      bestStreak: Math.max(0, Math.floor(Number(src.bestStreak) || 0)),
      history: Array.isArray(src.history) ? src.history.slice(0, 30) : [],
      speechRate: Number(src.speechRate) === 0.75 ? 0.75 : 1.0,
      voiceSwapGender: Boolean(src.voiceSwapGender),
      voiceMaleURI: typeof src.voiceMaleURI === "string" ? src.voiceMaleURI.trim() : "",
      voiceFemaleURI: typeof src.voiceFemaleURI === "string" ? src.voiceFemaleURI.trim() : "",
      autoKanaLive: typeof src.autoKanaLive === "boolean" ? src.autoKanaLive : true,
      showRomaji: typeof src.showRomaji === "boolean" ? src.showRomaji : true,
      showEmoji: typeof src.showEmoji === "boolean" ? src.showEmoji : true,
      emojiSize: src.emojiSize === "md" || src.emojiSize === "lg" ? src.emojiSize : "lg",
      autoAudio: typeof src.autoAudio === "boolean" ? src.autoAudio : false
    };
  }

  function getPhraseEmoji(itemId, babNum) {
    const api = EMOJI || window.MNN_IRODORI_A1_EMOJI;
    if (api && typeof api.getPhraseEmoji === "function") {
      return api.getPhraseEmoji(itemId, babNum) || "💬";
    }
    return "💬";
  }

  function getVoicePrefs() {
    return {
      rate: Number(store.speechRate) === 0.75 ? 0.75 : 1.0,
      voiceSwapGender: Boolean(store.voiceSwapGender),
      voiceMaleURI: String(store.voiceMaleURI || ""),
      voiceFemaleURI: String(store.voiceFemaleURI || "")
    };
  }

  function normalizeStore(raw) {
    return T && typeof T.normalizeStore === "function"
      ? T.normalizeStore(raw)
      : fallbackNormalizeStore(raw);
  }

  function getCandoLevel(st, no) {
    if (T && typeof T.getCandoLevel === "function") return T.getCandoLevel(st, no);
    const key = String(no == null ? "" : no).trim();
    if (st.candoLevels && Object.prototype.hasOwnProperty.call(st.candoLevels, key)) {
      return Math.max(0, Math.min(3, Math.round(Number(st.candoLevels[key]) || 0)));
    }
    return st.candoDone && st.candoDone[key] ? 3 : 0;
  }

  function setCandoLevel(st, no, lvl) {
    if (T && typeof T.setCandoLevel === "function") return T.setCandoLevel(st, no, lvl);
    const key = String(no == null ? "" : no).trim();
    const clamped = Math.max(0, Math.min(3, Math.round(Number(lvl) || 0)));
    if (!st.candoLevels) st.candoLevels = {};
    if (!st.candoDone) st.candoDone = {};
    st.candoLevels[key] = clamped;
    if (clamped >= 3) st.candoDone[key] = true;
    else delete st.candoDone[key];
    return clamped;
  }

  function getCandoVerified(st, no) {
    if (T && typeof T.getCandoVerified === "function") return T.getCandoVerified(st, no);
    if (!st || typeof st !== "object" || !st.candoVerified || typeof st.candoVerified !== "object") return null;
    const key = String(no == null ? "" : no).trim();
    if (!key) return null;
    const val = st.candoVerified[key];
    if (!val || typeof val !== "object" || Array.isArray(val)) return null;
    return { at: fbToEpochMs(val.at), score: typeof val.score === "string" ? val.score : "" };
  }

  function setCandoVerified(st, no, info) {
    if (T && typeof T.setCandoVerified === "function") return T.setCandoVerified(st, no, info);
    if (!st || typeof st !== "object") return null;
    const key = String(no == null ? "" : no).trim();
    if (!key) return null;
    let at = 0;
    let score = "";
    if (info && typeof info === "object" && !Array.isArray(info)) {
      at = fbToEpochMs(info.at);
      if (typeof info.score === "string") score = info.score.trim();
      else if (info.score != null && Number.isFinite(Number(info.score))) score = String(info.score);
    } else if (typeof info === "string") {
      score = info.trim();
    } else if (typeof info === "number") {
      at = fbToEpochMs(info);
    }
    if (!at) at = Date.now();
    if (!st.candoVerified || typeof st.candoVerified !== "object" || Array.isArray(st.candoVerified)) st.candoVerified = {};
    st.candoVerified[key] = { at, score };
    return { at, score };
  }

  function resetCandoVerified(st, no) {
    if (T && typeof T.resetCandoVerified === "function") return T.resetCandoVerified(st, no);
    if (!st || typeof st !== "object" || !st.candoVerified || typeof st.candoVerified !== "object") return false;
    const key = String(no == null ? "" : no).trim();
    if (!key || !Object.prototype.hasOwnProperty.call(st.candoVerified, key)) return false;
    delete st.candoVerified[key];
    return true;
  }

  function resetLessonVerified(st, lessonNo, metaObj) {
    if (T && typeof T.resetLessonVerified === "function") return T.resetLessonVerified(st, lessonNo, metaObj);
    if (!st || typeof st !== "object" || !st.candoVerified || typeof st.candoVerified !== "object") return 0;
    const num = Number(lessonNo);
    if (!Number.isFinite(num)) return 0;
    const m = metaObj && typeof metaObj === "object" ? metaObj : META;
    const ids = new Set();
    (Array.isArray(m.lessons) ? m.lessons : []).forEach((l) => {
      if (l && Number(l.num) === num && Array.isArray(l.candoIds)) l.candoIds.forEach((id) => ids.add(String(id).trim()));
    });
    (Array.isArray(m.candos) ? m.candos : []).forEach((c) => {
      if (c && Number(c.lesson) === num) ids.add(String(c.no).trim());
    });
    let removed = 0;
    ids.forEach((key) => {
      if (key && Object.prototype.hasOwnProperty.call(st.candoVerified, key)) {
        delete st.candoVerified[key];
        removed += 1;
      }
    });
    return removed;
  }

  function resetAllVerified(st) {
    if (T && typeof T.resetAllVerified === "function") return T.resetAllVerified(st);
    if (!st || typeof st !== "object") return 0;
    const count = st.candoVerified && typeof st.candoVerified === "object" ? Object.keys(st.candoVerified).length : 0;
    st.candoVerified = {};
    return count;
  }

  function appendCandoLog(st, evt) {
    if (T && typeof T.appendCandoLog === "function") return T.appendCandoLog(st, evt);
    if (!st || typeof st !== "object") return null;
    const src = evt && typeof evt === "object" ? { ...evt } : {};
    if (!fbToEpochMs(src.at)) src.at = Date.now();
    const entry = fbNormalizeCandoLogEntry(src);
    if (!entry) return null;
    if (!Array.isArray(st.candoTestLog)) st.candoTestLog = [];
    st.candoTestLog.unshift(entry);
    if (st.candoTestLog.length > MAX_CANDO_LOG_FALLBACK) st.candoTestLog = st.candoTestLog.slice(0, MAX_CANDO_LOG_FALLBACK);
    return entry;
  }

  function getAchievementDefs() {
    if (T && Array.isArray(T.CANDO_ACHIEVEMENTS) && T.CANDO_ACHIEVEMENTS.length) return T.CANDO_ACHIEVEMENTS;
    return FALLBACK_CANDO_ACHIEVEMENTS;
  }

  function fbIsCandoWaveVerified(metaCandos, from, to, verifiedMap) {
    const keys = [];
    (Array.isArray(metaCandos) ? metaCandos : []).forEach((c) => {
      if (!c || typeof c !== "object") return;
      const noStr = String(c.no == null ? "" : c.no).trim();
      const n = Number(noStr);
      if (Number.isFinite(n) && n >= from && n <= to) keys.push(noStr);
    });
    if (keys.length < to - from + 1) {
      for (let n = from; n <= to; n++) {
        const padded = n < 10 ? "0" + n : String(n);
        if (keys.indexOf(padded) < 0) keys.push(padded);
      }
    }
    if (keys.length < to - from + 1) return false;
    for (let i = 0; i < keys.length; i++) {
      if (!Object.prototype.hasOwnProperty.call(verifiedMap, keys[i])) return false;
    }
    return true;
  }

  function evaluateCandoAchievements(st, metaObj) {
    if (T && typeof T.evaluateCandoAchievements === "function") return T.evaluateCandoAchievements(st, metaObj);
    if (!st || typeof st !== "object") return [];
    if (!st.achievements || typeof st.achievements !== "object" || Array.isArray(st.achievements)) st.achievements = {};
    if (!st.candoVerified || typeof st.candoVerified !== "object" || Array.isArray(st.candoVerified)) st.candoVerified = {};
    const m = metaObj && typeof metaObj === "object" ? metaObj : META;
    const metaCandos = (Array.isArray(m.candos) ? m.candos : []).filter((c) => c && typeof c === "object");
    const verifiedMap = {};
    if (metaCandos.length > 0) {
      metaCandos.forEach((c) => {
        const key = String(c.no == null ? "" : c.no).trim();
        if (key && st.candoVerified[key] && typeof st.candoVerified[key] === "object") verifiedMap[key] = true;
      });
    } else {
      Object.keys(st.candoVerified).forEach((k) => {
        if (st.candoVerified[k] && typeof st.candoVerified[k] === "object") verifiedMap[k] = true;
      });
    }
    const verifiedCount = Object.keys(verifiedMap).length;
    let claimedCount = 0;
    const levels = st.candoLevels && typeof st.candoLevels === "object" ? st.candoLevels : {};
    if (metaCandos.length > 0) {
      metaCandos.forEach((c) => {
        const key = String(c.no == null ? "" : c.no).trim();
        if (key && Math.round(Number(levels[key]) || 0) >= 3) claimedCount += 1;
      });
    } else {
      Object.keys(levels).forEach((k) => {
        if (Math.round(Number(levels[k]) || 0) >= 3) claimedCount += 1;
      });
    }
    const totalCandos = metaCandos.length > 0 ? metaCandos.length : 79;
    let cameBack = false;
    let repeatedPass = false;
    if (Array.isArray(st.candoTestLog)) {
      const failedSet = new Set();
      const passCounts = {};
      for (let i = st.candoTestLog.length - 1; i >= 0; i--) {
        const ev = st.candoTestLog[i];
        if (!ev || typeof ev !== "object") continue;
        const no = typeof ev.candoNo === "string" ? ev.candoNo : "";
        if (ev.type === "test_fail" && no) failedSet.add(no);
        else if (ev.type === "test_pass" && no) {
          if (failedSet.has(no)) cameBack = true;
          passCounts[no] = (passCounts[no] || 0) + 1;
          if (passCounts[no] >= 2) repeatedPass = true;
        }
      }
    }
    const defs = getAchievementDefs();
    const unlocked = [];
    const now = Date.now();
    const unlockIf = (id, condition) => {
      if (!condition || Object.prototype.hasOwnProperty.call(st.achievements, id)) return;
      const def = defs.find((d) => d && d.id === id);
      if (!def) return;
      st.achievements[id] = now;
      appendCandoLog(st, { at: now, type: "achievement", label: "Pencapaian terbuka: " + def.title, detail: def.desc });
      unlocked.push({ ...def });
    };
    unlockIf("klaim-pertama", claimedCount >= 1);
    unlockIf("klaim-10", claimedCount >= 10);
    unlockIf("klaim-semua", claimedCount >= totalCandos);
    unlockIf("teruji-pertama", verifiedCount >= 1);
    unlockIf("teruji-5", verifiedCount >= 5);
    unlockIf("teruji-10", verifiedCount >= 10);
    unlockIf("teruji-25", verifiedCount >= 25);
    unlockIf("teruji-50", verifiedCount >= 50);
    unlockIf("teruji-79", verifiedCount >= 79);
    unlockIf("gelombang-1", fbIsCandoWaveVerified(metaCandos, 1, 25, verifiedMap));
    unlockIf("gelombang-2", fbIsCandoWaveVerified(metaCandos, 26, 51, verifiedMap));
    unlockIf("gelombang-3", fbIsCandoWaveVerified(metaCandos, 52, 79, verifiedMap));
    let lessonQuizCount = 0;
    let lessonQuizPerfect = false;
    let hubQuizCount = 0;
    let hubQuizPass80 = false;
    let hubQuizPerfect = false;
    const totalLessons = Array.isArray(m.lessons) && m.lessons.length > 0 ? m.lessons.length : 18;
    const hubKeys = QUIZ_HUB_MODES.map((mode) => mode.key);
    const scores = st.quizScores && typeof st.quizScores === "object" && !Array.isArray(st.quizScores) ? st.quizScores : {};
    Object.keys(scores).forEach((k) => {
      const entry = scores[k];
      if (!entry || typeof entry !== "object" || Array.isArray(entry)) return;
      const pct = Number(entry.bestPct);
      const total = Number(entry.total);
      if (!Number.isFinite(pct) && !(Number.isFinite(total) && total > 0)) return;
      const safePct = Number.isFinite(pct) ? pct : 0;
      if (/^\d+$/.test(k)) {
        const babNum = Number(k);
        if (babNum >= 1 && babNum <= totalLessons) {
          lessonQuizCount += 1;
          if (safePct >= 100) lessonQuizPerfect = true;
        }
      } else if (hubKeys.indexOf(k) >= 0 || /^custom-/.test(k)) {
        hubQuizCount += 1;
        if (safePct >= 80) hubQuizPass80 = true;
        if (safePct >= 100) hubQuizPerfect = true;
      }
    });

    unlockIf("comeback", cameBack);
    unlockIf("uji-ulang", repeatedPass);
    unlockIf("kuis-pertama", lessonQuizCount >= 1);
    unlockIf("kuis-9-bab", lessonQuizCount >= Math.ceil(totalLessons / 2));
    unlockIf("kuis-semua-bab", lessonQuizCount >= totalLessons);
    unlockIf("kuis-sempurna", lessonQuizPerfect);
    let drillSessionCount = 0;
    let drillPass80 = false;
    let drillPerfect = false;
    const drillWaves = new Set();
    const drills = st.drillBest && typeof st.drillBest === "object" && !Array.isArray(st.drillBest) ? st.drillBest : {};
    Object.keys(drills).forEach((k) => {
      const entry = drills[k];
      if (!entry || typeof entry !== "object" || Array.isArray(entry)) return;
      const pct = Number(entry.bestPct);
      const total = Number(entry.total);
      if (!Number.isFinite(pct) && !(Number.isFinite(total) && total > 0)) return;
      const safePct = Number.isFinite(pct) ? pct : 0;
      drillSessionCount += 1;
      if (safePct >= 80) drillPass80 = true;
      if (safePct >= 100) drillPerfect = true;
      if (/^wave-1-/.test(k)) drillWaves.add(1);
      else if (/^wave-2-/.test(k)) drillWaves.add(2);
      else if (/^wave-3-/.test(k)) drillWaves.add(3);
    });

    unlockIf("gabungan-pertama", hubQuizCount >= 1);
    unlockIf("gabungan-lulus", hubQuizPass80);
    unlockIf("gabungan-sempurna", hubQuizPerfect);
    unlockIf("drill-pertama", drillSessionCount >= 1);
    unlockIf("drill-lulus", drillPass80);
    unlockIf("drill-sempurna", drillPerfect);
    unlockIf("drill-semua-wave", drillWaves.size >= 3);
    return unlocked;
  }

  function prepareQuizQuestion(q) {
    if (T && typeof T.prepareQuizQuestion === "function") return T.prepareQuizQuestion(q);
    const opts = Array.isArray(q.options) ? q.options.slice() : [];
    const roms = Array.isArray(q.optionRomajis) ? q.optionRomajis.slice() : [];
    const indices = opts.map((_, i) => i);
    for (let i = indices.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = indices[i];
      indices[i] = indices[j];
      indices[j] = tmp;
    }
    return {
      ...q,
      options: indices.map((i) => opts[i]),
      optionRomajis: roms.length ? indices.map((i) => roms[i] || "") : [],
      answer: indices.indexOf(Number(q.answer)) >= 0 ? indices.indexOf(Number(q.answer)) : 0
    };
  }

  function orderLeastSeen(items, idFn, seenMap) {
    if (T && typeof T.orderLeastSeen === "function") return T.orderLeastSeen(items, idFn, seenMap);
    return shuffleList(items);
  }

  function evaluateCandoTestScore(correct, total) {
    if (T && typeof T.evaluateCandoTestScore === "function") return T.evaluateCandoTestScore(correct, total);
    const safeTotal = Math.max(0, Math.floor(Number(total) || 0));
    const safeCorrect = Math.min(safeTotal, Math.max(0, Math.floor(Number(correct) || 0)));
    const pct = safeTotal > 0 ? Math.round((safeCorrect / safeTotal) * 100) : 0;
    return {
      correct: safeCorrect,
      total: safeTotal,
      pct,
      passed: safeTotal > 0 && pct >= 80,
      perfect: safeTotal > 0 && safeCorrect === safeTotal
    };
  }

  function parseCandoScore(scoreStr) {
    if (T && typeof T.parseCandoScore === "function") return T.parseCandoScore(scoreStr);
    if (typeof scoreStr !== "string") return null;
    const m = /^\s*(\d+)\s*\/\s*(\d+)\s*$/.exec(scoreStr);
    if (!m) return null;
    const correct = Math.max(0, Math.floor(Number(m[1]) || 0));
    const total = Math.max(0, Math.floor(Number(m[2]) || 0));
    if (total <= 0 || correct > total) return null;
    const ev = evaluateCandoTestScore(correct, total);
    return {
      ...ev,
      isFivePerfect: ev.total >= 5 && ev.correct === ev.total
    };
  }

  function buildCustomQuizPool(options) {
    if (T && typeof T.buildCustomQuizPool === "function") return T.buildCustomQuizPool(options);
    const opts = options && typeof options === "object" ? options : {};
    const babs = Array.isArray(opts.selectedBabs) ? opts.selectedBabs : [];
    const seenMap = opts.seenMap && typeof opts.seenMap === "object" ? opts.seenMap : {};
    const lessonsData = opts.lessonsData && typeof opts.lessonsData === "object" ? opts.lessonsData : {};
    const pool = [];
    babs.forEach((babNum) => {
      const d = lessonsData[babNum] || lessonsData[String(babNum)];
      if (!d || !Array.isArray(d.quiz)) return;
      d.quiz.forEach((q, qi) => {
        if (!q || !Array.isArray(q.options) || q.options.length < 2) return;
        pool.push({
          itemId: `b${babNum}-q${qi}`,
          babNum: Number(babNum),
          quizIdx: qi,
          sourceKind: "scenario",
          prompt: String(q.prompt || ""),
          audio: String(q.audio || ""),
          options: q.options.slice(),
          optionRomajis: Array.isArray(q.optionRomajis) ? q.optionRomajis.slice() : [],
          answer: Number(q.answer),
          explain: String(q.explain || "")
        });
      });
    });
    const ordered = orderLeastSeen(pool, (it) => it.itemId, seenMap);
    const lim = opts.limit;
    if (lim === null || lim === undefined || lim === "all" || !Number.isFinite(Number(lim)) || Number(lim) <= 0) {
      return ordered;
    }
    return ordered.slice(0, Math.min(Math.floor(Number(lim)), ordered.length));
  }

  function scoreSimulationSession(items, answersMap, flaggedMap) {
    if (T && typeof T.scoreSimulationSession === "function") return T.scoreSimulationSession(items, answersMap, flaggedMap);
    const list = Array.isArray(items) ? items : [];
    const answers = answersMap && typeof answersMap === "object" ? answersMap : {};
    const flagged = flaggedMap && typeof flaggedMap === "object" ? flaggedMap : {};
    let answered = 0;
    let unanswered = 0;
    let flaggedCount = 0;
    let correct = 0;
    const results = list.map((item, idx) => {
      const raw = Object.prototype.hasOwnProperty.call(answers, idx) ? answers[idx] : answers[String(idx)];
      const hasPicked = raw !== undefined && raw !== null && raw !== "" && Number.isInteger(Number(raw));
      const picked = hasPicked ? Number(raw) : null;
      const isFlagged = Boolean(flagged[idx] || flagged[String(idx)]);
      const isCorrect = hasPicked && item && picked === Number(item.answer);
      if (hasPicked) answered += 1;
      else unanswered += 1;
      if (isFlagged) flaggedCount += 1;
      if (isCorrect) correct += 1;
      return { item, picked, correct: isCorrect, flagged: isFlagged, unanswered: !hasPicked };
    });
    const total = list.length;
    const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
    return { total, answered, unanswered, flaggedCount, correct, pct, results };
  }

  function recordAttempt(st, kind, itemId, isCorrect) {
    if (T && typeof T.recordAttempt === "function") return T.recordAttempt(st, kind, itemId, isCorrect);
    const safeKind = kind === "drill" ? "drill" : "quiz";
    if (!st.seenCounts) st.seenCounts = { quiz: {}, drill: {} };
    st.seenCounts[safeKind][itemId] = (Number(st.seenCounts[safeKind][itemId]) || 0) + 1;
    const wrongKey = safeKind === "drill" ? "wrongDrillIds" : "wrongQuizIds";
    const idx = st[wrongKey].indexOf(itemId);
    if (isCorrect) {
      if (idx >= 0) st[wrongKey].splice(idx, 1);
      st.streak = (Number(st.streak) || 0) + 1;
    } else {
      if (idx < 0) st[wrongKey].push(itemId);
      st.streak = 0;
    }
    st.bestStreak = Math.max(Number(st.bestStreak) || 0, st.streak);
    return st;
  }

  function recordSessionHistory(st, entry) {
    if (T && typeof T.recordSessionHistory === "function") return T.recordSessionHistory(st, entry);
    const clean = {
      at: entry.at || new Date().toISOString(),
      kind: entry.kind || "quiz",
      label: entry.label || "",
      correct: Number(entry.correct) || 0,
      total: Number(entry.total) || 0,
      pct: entry.total > 0 ? Math.round((entry.correct / entry.total) * 100) : 0
    };
    st.history = [clean].concat(Array.isArray(st.history) ? st.history : []).slice(0, 30);
    return clean;
  }

  function summarizeStats(st) {
    if (T && typeof T.summarizeStats === "function") return T.summarizeStats(st, META, LESSONS_DATA, VOCAB_DATA);
    const candos = Array.isArray(META.candos) ? META.candos : [];
    let lvl0 = 0;
    let lvl1 = 0;
    let lvl2 = 0;
    let lvl3 = 0;
    candos.forEach((c) => {
      const l = getCandoLevel(st, c.no);
      if (l >= 3) lvl3 += 1;
      else if (l === 2) lvl2 += 1;
      else if (l === 1) lvl1 += 1;
      else lvl0 += 1;
    });
    const total = candos.length;
    let verified = 0;
    candos.forEach((c) => {
      if (getCandoVerified(st, c.no)) verified += 1;
    });
    const totalPhrases = getTotalPhrasesCount();
    const totalVocab = getTotalVocabCount();
    return {
      cando: {
        total,
        lvl3,
        lvl2,
        lvl1,
        lvl0,
        pctDone: total > 0 ? Math.round((lvl3 / total) * 100) : 0,
        verified,
        pctVerified: total > 0 ? Math.round((verified / total) * 100) : 0
      },
      phrases: { mastered: (st.cardMastered || []).length, total: totalPhrases },
      vocab: { mastered: (st.vocabMastered || []).length, total: totalVocab },
      wrong: {
        quiz: (st.wrongQuizIds || []).length,
        drill: (st.wrongDrillIds || []).length,
        total: (st.wrongQuizIds || []).length + (st.wrongDrillIds || []).length
      },
      streak: Number(st.streak) || 0,
      bestStreak: Number(st.bestStreak) || 0,
      weakLessons: [],
      history: Array.isArray(st.history) ? st.history : []
    };
  }

  function buildBackupJson(st) {
    if (T && typeof T.buildBackupJson === "function") return T.buildBackupJson(st);
    return JSON.stringify({ app: "Irodori A1", storageKey: STORAGE_KEY, version: 2, exportedAt: new Date().toISOString(), data: normalizeStore(st) }, null, 2);
  }

  function parseBackupJson(text) {
    if (T && typeof T.parseBackupJson === "function") return T.parseBackupJson(text);
    try {
      const parsed = JSON.parse(text);
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
        return { ok: false, error: "Format backup tidak valid." };
      }
      if (parsed.storageKey && parsed.storageKey !== STORAGE_KEY) {
        return { ok: false, error: "File ini bukan backup Irodori A1." };
      }
      if (parsed.app && parsed.app !== "Irodori A1") {
        return { ok: false, error: "File ini bukan backup Irodori A1." };
      }
      const data = parsed.data && typeof parsed.data === "object" && !Array.isArray(parsed.data) ? parsed.data : parsed;
      if (!data || typeof data !== "object" || Array.isArray(data)) {
        return { ok: false, error: "Isi data backup tidak valid." };
      }
      return { ok: true, data: normalizeStore(data) };
    } catch {
      return { ok: false, error: "Format JSON tidak valid." };
    }
  }

  function loadStore() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return normalizeStore({});
      const parsed = JSON.parse(raw);
      return normalizeStore(parsed);
    } catch {
      return normalizeStore({});
    }
  }

  function saveStore() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch {
      // Abaikan error quota / private mode agar UI tetap berjalan lancar.
    }
  }

  let store = loadStore();

  const ui = {
    view: "map", // "map" | "lesson" | "flashcards" | "drill" | "quiz-hub" | "pocket" | "stats"
    lessonNum: 1,
    tab: "cando",
    waveFilter: "all", // "all" | "1" | "2" | "3"
    statusFilter: "all", // "all" | "todo" | "done"
    searchQuery: "",
    theme: document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark",
    deferredInstallPrompt: null,
    lessonQuizSize: 10,
    quizState: {}, // per bab: { size, poolTotal, deck: [...], answers: { idx: optIdx }, submitted: bool, unlocked: [] }
    dialogState: {}, // per key `bN-dI`: { hideScript: bool, revealedLines: {}, skipSpeaker: "" }
    activeDialogKey: null,
    activeDialogLineIdx: -1,
    activeDialogIsUserTurn: false,
    vocab: {
      viewMode: "cards", // "cards" | "table"
      kindFilter: "all", // "all" | "statement" | "word"
      search: ""
    },
    globalKotoba: {
      query: "",
      dir: "all", // "all" | "jp-id" | "id-jp"
      showAll: false
    },
    flashcards: {
      source: "phrases", // "phrases" | "vocab"
      vocabKind: "all", // "all" | "statement" | "word"
      scope: "all", // "all" | "1" | "2" | "3" | "bab-N"
      selectedBabs: [], // array angka 1..18; kosong = ikut preset scope
      status: "all", // "all" | "todo"
      front: "id2jp", // "id2jp" | "jp2id"
      viewMode: "card", // "card" | "grid" | "table"
      search: "",
      searchDir: "all", // "all" | "jp-id" | "id-jp"
      gridFlipped: {}, // itemId -> bool
      pickerOpen: true,
      deck: [],
      index: 0,
      flipped: false
    },
    drill: {
      wave: "all", // "all" | "1" | "2" | "3" | "wrong"
      size: "10",
      inputMode: "type", // "type" | "blocks"
      scopeKey: "all-10",
      items: [],
      index: 0,
      input: "",
      currentBlocks: null,
      selectedBlockIndices: [],
      hintKana: false,
      hintRomaji: false,
      feedback: null,
      results: [],
      done: false,
      unlocked: []
    },
    quizHub: {
      modeKey: null,
      modeLabel: "",
      sessionKind: "preset", // "preset" | "custom"
      sessionMode: "relax", // "relax" | "sim"
      items: [],
      index: 0,
      picked: null,
      answers: {}, // idx -> optIdx (sim mode)
      flagged: {}, // idx -> bool (sim mode)
      timerMin: 0,
      remainingSec: 0,
      confirmFinishOpen: false,
      reviewFilter: "all", // "all" | "wrong" | "flagged"
      results: [],
      done: false,
      unlocked: []
    },
    quizHubConfig: {
      viewTab: "presets", // "presets" | "custom"
      selectedBabs: Array.from({ length: 18 }, (_, i) => i + 1),
      source: "mixed", // "scenario" | "cando-choice" | "mixed" | "wrong"
      limit: 20, // 10 | 20 | 30 | 50 | "all"
      mode: "relax", // "relax" | "sim"
      timerMin: 0 // 0 | 10 | 20 | 30
    },
    pocket: {
      tab: "emergency", // "emergency" | "numbers" | "signs" | "tasks"
      signCategory: "all",
      signQuery: "",
      taskValues: {} // per taskId: { fieldKey: value }
    },
    stats: {
      notice: null, // { type: "ok" | "error", text: string }
      resetArmed: false,
      resetVerifiedArmed: false
    },
    candoTest: {
      active: false,
      unavailable: false,
      candoNo: "",
      lessonNum: 1,
      items: [],
      index: 0,
      picked: null,
      inputMode: "type", // "type" | "blocks"
      input: "",
      blockSelected: [],
      feedback: null,
      results: [],
      reviewFilter: "all",
      passed: false,
      perfect: false,
      done: false,
      unlocked: []
    },
    candoResetArmNo: "",
    candoResetArmLesson: 0,
    activeSpeechBtn: null,
    speechTimer: null
  };

  /* =========================================================================
   * Formatting & Audio Helpers
   * ========================================================================= */
  function esc(val) {
    if (typeof S.esc === "function") return S.esc(val);
    return String(val == null ? "" : val)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatJp(val) {
    const kanaOnly = String(val == null ? "" : val).replace(FURIGANA_PAIR_RE, "$2");
    return esc(kanaOnly).replace(/\r?\n/g, "<br>");
  }

  function formatSignJp(val) {
    if (typeof S.formatJpHtml === "function") return S.formatJpHtml(val);
    return esc(String(val == null ? "" : val))
      .replace(FURIGANA_PAIR_RE, "<ruby>$1<rt>$2</rt></ruby>")
      .replace(/\r?\n/g, "<br>");
  }

  function toSpeechText(val) {
    if (typeof S.cleanJpSpeech === "function") return S.cleanJpSpeech(val);
    return String(val || "").replace(FURIGANA_PAIR_RE, "$2").trim();
  }

  function clearDialogHighlights() {
    ui.activeDialogKey = null;
    ui.activeDialogLineIdx = -1;
    ui.activeDialogIsUserTurn = false;
    document.querySelectorAll(".ir-dialog-line.is-speaking, .ir-dialog-line.is-user-turn").forEach((el) => {
      el.classList.remove("is-speaking", "is-user-turn");
    });
    document.querySelectorAll("[data-play-dialog]").forEach((btn) => {
      btn.classList.remove("is-playing");
      btn.setAttribute("aria-pressed", "false");
      if (btn.dataset.idleLabel) btn.textContent = btn.dataset.idleLabel;
    });
  }

  function stopSpeech() {
    if (ui.speechTimer) {
      clearTimeout(ui.speechTimer);
      ui.speechTimer = null;
    }
    if (ui.activeSpeechBtn) {
      ui.activeSpeechBtn.classList.remove("is-playing");
      ui.activeSpeechBtn.textContent = ui.activeSpeechBtn.dataset.idleLabel || "🔊 Dengar";
      ui.activeSpeechBtn = null;
    }
    if (AUDIO && typeof AUDIO.stop === "function") {
      AUDIO.stop();
    } else {
      try {
        if (window.speechSynthesis && typeof window.speechSynthesis.cancel === "function") {
          window.speechSynthesis.cancel();
        }
      } catch {}
    }
    clearDialogHighlights();
  }

  function speakJp(rawText, btnEl, speakerIndex, gender, slot) {
    const vp = getVoicePrefs();
    const rate = vp.rate;
    if (AUDIO && typeof AUDIO.speakLine === "function") {
      clearDialogHighlights();
      return AUDIO.speakLine(rawText, {
        speakerIndex: Number(speakerIndex) || 0,
        gender: gender === "male" || gender === "female" ? gender : "",
        slot: Number.isFinite(Number(slot)) ? Number(slot) : (Number(speakerIndex) || 0),
        rate,
        voicePrefs: vp,
        btnEl: btnEl || null
      });
    }
    const text = toSpeechText(rawText);
    if (!text) return false;
    if (btnEl && ui.activeSpeechBtn === btnEl) {
      stopSpeech();
      return false;
    }
    stopSpeech();
    if (!window.speechSynthesis || typeof window.SpeechSynthesisUtterance !== "function") {
      return false;
    }
    try {
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = "ja-JP";
      utter.rate = rate;
      const voices = typeof window.speechSynthesis.getVoices === "function"
        ? window.speechSynthesis.getVoices() || []
        : [];
      const jaVoices = typeof S.filterJapaneseVoices === "function"
        ? S.filterJapaneseVoices(voices)
        : voices.filter((v) => v && /^ja(?:[-_]|$)/i.test(String(v.lang || "")));
      if (jaVoices.length > 0) utter.voice = jaVoices[0];

      if (btnEl) {
        btnEl.dataset.idleLabel = btnEl.dataset.idleLabel || btnEl.textContent || "🔊 Dengar";
        btnEl.classList.add("is-playing");
        btnEl.textContent = "⏹ Stop";
        ui.activeSpeechBtn = btnEl;
      }

      const timeoutMs = typeof S.calcN5SpeechSafetyTimeoutMs === "function"
        ? S.calcN5SpeechSafetyTimeoutMs(text, utter.rate)
        : 8000;
      ui.speechTimer = setTimeout(() => stopSpeech(), timeoutMs);

      utter.onend = () => stopSpeech();
      utter.onerror = () => stopSpeech();
      window.speechSynthesis.speak(utter);
      return true;
    } catch {
      stopSpeech();
      return false;
    }
  }

  function applyDialogLineHighlight(dKey, lineIdx, isUserTurn) {
    document.querySelectorAll(".ir-dialog-line.is-speaking, .ir-dialog-line.is-user-turn").forEach((el) => {
      el.classList.remove("is-speaking", "is-user-turn");
    });
    const el = document.querySelector(`[data-dialog-line="${dKey}:${lineIdx}"]`);
    if (el) {
      el.classList.add("is-speaking");
      if (isUserTurn) el.classList.add("is-user-turn");
    }
  }

  function playDialogSequence(dKey, rawLines, btnEl) {
    const ds = getDialogState(dKey);
    const rate = Number(store.speechRate) === 0.75 ? 0.75 : 1.0;
    const isSamePlaying = ui.activeDialogKey === dKey && AUDIO && typeof AUDIO.isPlaying === "function" && AUDIO.isPlaying();
    if (isSamePlaying) {
      stopSpeech();
      return;
    }
    stopSpeech();

    const lines = (rawLines || []).map((ln) => ({
      speaker: String(ln.speaker || ""),
      gender: ln.gender === "male" || ln.gender === "female" ? ln.gender : "",
      text: String(ln.audio || ln.jp || "")
    }));
    if (!lines.length) return;

    ui.activeDialogKey = dKey;

    if (AUDIO && typeof AUDIO.playDialog === "function") {
      if (btnEl && !btnEl.dataset.idleLabel) {
        btnEl.dataset.idleLabel = "▶ Putar Dialog Penuh";
      }
      AUDIO.playDialog(lines, {
        rate,
        voicePrefs: getVoicePrefs(),
        btnEl: btnEl || null,
        skipSpeaker: ds.skipSpeaker || "",
        onLineStart: (idx, meta) => {
          ui.activeDialogKey = dKey;
          ui.activeDialogLineIdx = idx;
          ui.activeDialogIsUserTurn = Boolean(meta && meta.isUserTurn);
          applyDialogLineHighlight(dKey, idx, ui.activeDialogIsUserTurn);
        },
        onDone: () => {
          if (ui.activeDialogKey === dKey) {
            clearDialogHighlights();
          }
        }
      });
      return;
    }

    // Fallback tanpa irodori-audio.js: putar baris pertama
    applyDialogLineHighlight(dKey, 0, false);
    speakJp(lines[0].text, btnEl, 0);
  }

  /* =========================================================================
   * Theme, Romaji, Rate & Install Chrome
   * ========================================================================= */
  function applyTheme(next) {
    ui.theme = next === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", ui.theme);
    try { localStorage.setItem(STORAGE_THEME, ui.theme); } catch {}
    const btn = document.getElementById("btnIrodoriTheme");
    if (btn) {
      btn.setAttribute("aria-pressed", ui.theme === "dark" ? "true" : "false");
      btn.textContent = ui.theme === "dark" ? "🌙 Gelap" : "☀️ Terang";
    }
  }

  function syncRomajiBtn() {
    const btn = document.getElementById("btnIrodoriRomaji");
    if (btn) {
      btn.setAttribute("aria-pressed", store.showRomaji ? "true" : "false");
      btn.textContent = store.showRomaji ? "R: ON" : "R: OFF";
    }
  }

  function syncRateBtn() {
    const btn = document.getElementById("btnIrodoriRate");
    if (btn) {
      const slow = Number(store.speechRate) === 0.75;
      btn.setAttribute("aria-pressed", slow ? "true" : "false");
      btn.textContent = slow ? "0.75×" : "1.0×";
      btn.title = slow ? "Kecepatan lambat aktif (ketuk untuk 1.0×)" : "Kecepatan normal (ketuk untuk 0.75×)";
    }
  }

  function syncTopNavActive() {
    const pocketLink = document.getElementById("linkIrodoriPocket");
    const statsLink = document.getElementById("linkIrodoriStats");
    if (pocketLink) pocketLink.classList.toggle("is-nav-active", ui.view === "pocket");
    if (statsLink) statsLink.classList.toggle("is-nav-active", ui.view === "stats");
  }

  /* =========================================================================
   * Progress Helpers
   * ========================================================================= */
  function getLessonProgress(lesson) {
    const ids = Array.isArray(lesson.candoIds) ? lesson.candoIds : [];
    const done = ids.filter((id) => getCandoLevel(store, id) >= 3).length;
    const verified = ids.filter((id) => Boolean(getCandoVerified(store, id))).length;
    const total = ids.length;
    return { done, verified, total, isComplete: total > 0 && done === total };
  }

  function getGlobalProgress() {
    const all = Array.isArray(META.candos) ? META.candos : [];
    let lvl3 = 0;
    let lvl2 = 0;
    let lvl1 = 0;
    let verified = 0;
    all.forEach((c) => {
      const lvl = getCandoLevel(store, c.no);
      if (lvl >= 3) lvl3 += 1;
      else if (lvl === 2) lvl2 += 1;
      else if (lvl === 1) lvl1 += 1;
      if (getCandoVerified(store, c.no)) verified += 1;
    });
    const total = all.length;
    const pct = total > 0 ? Math.round((lvl3 / total) * 100) : 0;
    const pctVerified = total > 0 ? Math.round((verified / total) * 100) : 0;
    const lessonsDone = (META.lessons || []).filter((l) => getLessonProgress(l).isComplete).length;
    const lessonsReady = (META.lessons || []).filter((l) => hasLessonContent(l.num)).length;
    return {
      done: lvl3,
      verified,
      lvl3,
      lvl2,
      lvl1,
      lvl0: Math.max(0, total - lvl3 - lvl2 - lvl1),
      total,
      pct,
      pctVerified,
      lessonsDone,
      totalLessons: (META.lessons || []).length,
      lessonsReady
    };
  }

  function hasLessonContent(num) {
    const d = LESSONS_DATA[num];
    if (!d || typeof d !== "object") return false;
    return Boolean(
      (Array.isArray(d.dialogs) && d.dialogs.length) ||
      (Array.isArray(d.phrases) && d.phrases.length) ||
      (Array.isArray(d.realWorldCards) && d.realWorldCards.length) ||
      (Array.isArray(d.grammarNotes) && d.grammarNotes.length) ||
      (Array.isArray(d.lifeTips) && d.lifeTips.length) ||
      (Array.isArray(d.quiz) && d.quiz.length)
    );
  }

  function renderAudioBannerHtml() {
    if (typeof S.assessN5AudioSupport !== "function") return "";
    const status = S.assessN5AudioSupport(window);
    if (!status || !status.hardWarn) return "";
    return `
      <div class="ir-audio-banner" role="status">
        <span>🔇 ${esc(status.voiceLabel || "Suara Jepang (ja-JP) belum terdeteksi di browser ini.")}</span>
        <span>Checklist &amp; teks tetap bisa dipakai penuh.</span>
      </div>
    `;
  }

  function lessonMatchesSearch(lesson, topic, q) {
    if (!q) return true;
    const haystack = [
      `bab ${lesson.num}`,
      topic ? topic.titleId : "",
      topic ? topic.titleEn : "",
      topic ? topic.titleRomaji : "",
      lesson.titleJp || "",
      lesson.titleRomaji || "",
      lesson.titleId || "",
      lesson.themeId || "",
      ...(lesson.candoIds || []).map((id) => {
        const c = candoByNo.get(id);
        return c ? `${c.no} ${c.titleJp} ${c.titleRomaji} ${c.descId}` : "";
      })
    ].join(" ").toLowerCase();
    return haystack.includes(q);
  }

  /* =========================================================================
   * View 1: Peta 9 Topik (#/)
   * ========================================================================= */
  function renderMapView() {
    const root = document.getElementById("irodoriRoot");
    if (!root) return;
    const prog = getGlobalProgress();
    const wrongTotal = (store.wrongQuizIds || []).length + (store.wrongDrillIds || []).length;
    const q = ui.searchQuery.trim().toLowerCase();

    const waveChips = [
      ["all", `Semua (${prog.totalLessons})`],
      ["1", "Bab 1–6"],
      ["2", "Bab 7–12"],
      ["3", "Bab 13–18"]
    ];
    const statusChips = [
      ["all", "Semua"],
      ["todo", "Belum Tuntas"],
      ["done", "Tuntas"]
    ];

    let visibleCount = 0;
    const topicsHtml = (META.topics || []).map((topic) => {
      if (ui.waveFilter !== "all" && String(topic.wave) !== ui.waveFilter) return "";
      const cards = (topic.babIds || []).map((babNum) => {
        const lesson = lessonByNum.get(Number(babNum));
        if (!lesson) return "";
        const lp = getLessonProgress(lesson);
        if (ui.statusFilter === "done" && !lp.isComplete) return "";
        if (ui.statusFilter === "todo" && lp.isComplete) return "";
        if (!lessonMatchesSearch(lesson, topic, q)) return "";
        visibleCount += 1;
        const pct = lp.total > 0 ? Math.round((lp.done / lp.total) * 100) : 0;
        const ready = hasLessonContent(lesson.num);
        const rangeTxt = lesson.candoIds.length > 0
          ? `Can-do ${lesson.candoIds[0]}–${lesson.candoIds[lesson.candoIds.length - 1]}`
          : "";
        return `
          <a class="ir-lesson-card" href="#/bab/${lesson.num}">
            <div class="ir-lesson-top">
              <span class="ir-lesson-num">BAB ${String(lesson.num).padStart(2, "0")} · ${esc(rangeTxt)}</span>
              <span style="display:flex;gap:4px;flex-wrap:wrap;justify-content:flex-end;">
                <span class="ir-badge ${lp.isComplete ? "ir-badge-ok" : "ir-badge-accent"}">${lp.isComplete ? "✓ " : ""}${lp.done}/${lp.total} Klaim</span>
                <span class="ir-badge ${lp.verified > 0 ? "ir-badge-verified" : "ir-badge-unverified"}">✅ ${lp.verified}/${lp.total} Teruji</span>
              </span>
            </div>
            ${lesson.highlightBadge ? `<div><span class="ir-badge ir-badge-warn">${esc(lesson.highlightBadge)}</span></div>` : ""}
            <h3 class="ir-lesson-jp">${formatJp(lesson.titleJp)}</h3>
            ${store.showRomaji ? `<div class="ir-lesson-romaji">${esc(lesson.titleRomaji)}</div>` : ""}
            <div class="ir-lesson-id">${esc(lesson.titleId)}</div>
            <p class="ir-lesson-desc">${esc(lesson.themeId)}</p>
            <div class="ir-mini-bar" aria-hidden="true"><span style="width:${pct}%"></span></div>
            <div class="ir-lesson-foot">
              <span>${ready ? "📘 Materi lengkap siap" : `🗓️ Gelombang ${lesson.wave} · Checklist aktif`}</span>
              <span>Buka →</span>
            </div>
          </a>
        `;
      }).join("");

      if (!cards) return "";
      return `
        <section class="ir-topic-section">
          <div class="ir-topic-head">
            <div class="ir-topic-title-wrap">
              <span class="ir-topic-icon" aria-hidden="true">${esc(topic.icon || "📘")}</span>
              <div>
                <h2>Topik ${topic.num}: ${formatJp(topic.titleJp)}</h2>
                <div class="ir-topic-sub">
                  ${store.showRomaji ? `<em>${esc(topic.titleRomaji)}</em> · ` : ""}${esc(topic.titleId)} · ${esc(topic.titleEn)}
                </div>
              </div>
            </div>
            <span class="ir-badge">Gelombang ${topic.wave}</span>
          </div>
          <div class="ir-lesson-grid">${cards}</div>
        </section>
      `;
    }).join("");

    const streakChip = (store.streak > 0 || store.bestStreak > 0)
      ? `<span class="ir-badge ir-badge-warn">🔥 Streak: ${store.streak}${store.bestStreak > store.streak ? ` (Terbaik ${store.bestStreak})` : ""}</span>`
      : "";
    const wrongChip = wrongTotal > 0
      ? `<a class="ir-badge ir-badge-danger ir-badge-link" href="#/stats">🔁 Bank Salah: ${wrongTotal}</a>`
      : "";

    root.innerHTML = `
      ${renderAudioBannerHtml()}
      <section class="ir-hero">
        <p class="ir-eyebrow">IRODORI · JAPANESE FOR LIFE IN JAPAN (A1 / にゅうもん · KANA ONLY)</p>
        <h1>Peta 9 Topik × 18 Bab · 79 Target Can-do</h1>
        <p class="ir-hero-lead">
          Jalur percakapan praktis <strong>Hiragana &amp; Katakana saja (tanpa Kanji)</strong> untuk situasi nyata hidup dan bekerja di Jepang — mendampingi Minna no Nihongo N5 tanpa mencampur bank soal maupun progres JLPT.
        </p>
        <div class="ir-stats-row">
          <div class="ir-stat-box">
            <span class="ir-stat-num">${prog.done}/${prog.total}</span>
            <span class="ir-stat-lbl">Klaim Diri (${prog.pct}%)</span>
          </div>
          <div class="ir-stat-box is-verified">
            <span class="ir-stat-num">${prog.verified}/${prog.total}</span>
            <span class="ir-stat-lbl">✅ Teruji (${prog.pctVerified}%)</span>
          </div>
          <div class="ir-stat-box">
            <span class="ir-stat-num">${prog.lessonsDone}/${prog.totalLessons}</span>
            <span class="ir-stat-lbl">Bab Tuntas (Semua Can-do ✓)</span>
          </div>
          <div class="ir-stat-box">
            <span class="ir-stat-num">${prog.lessonsReady}/${prog.totalLessons}</span>
            <span class="ir-stat-lbl">Bab Konten Lengkap Siap</span>
          </div>
        </div>
        <div class="ir-progress-wrap">
          <div class="ir-progress-meta">
            <span>Progres Klaim Mandiri (bintang manual)</span>
            <span>${prog.done} / ${prog.total} Mandiri</span>
          </div>
          <div class="ir-progress-track" role="progressbar" aria-label="Progres Klaim Mandiri" aria-valuemin="0" aria-valuemax="${prog.total}" aria-valuenow="${prog.done}">
            <div class="ir-progress-fill" style="width:${prog.pct}%"></div>
          </div>
          <div class="ir-progress-meta" style="margin-top:6px;">
            <span>Progres Teruji (lulus 🧪 Uji Can-do tanpa hint)</span>
            <span>${prog.verified} / ${prog.total} Teruji</span>
          </div>
          <div class="ir-progress-track" role="progressbar" aria-label="Progres Teruji" aria-valuemin="0" aria-valuemax="${prog.total}" aria-valuenow="${prog.verified}">
            <div class="ir-progress-fill is-verified" style="width:${prog.pctVerified}%"></div>
          </div>
          <div class="ir-cando-breakdown">
            <span class="ir-bd-item is-done">☆☆☆ Mandiri: <strong>${prog.lvl3}</strong></span>
            <span class="ir-bd-item is-almost">☆☆ Hampir: <strong>${prog.lvl2}</strong></span>
            <span class="ir-bd-item is-help">☆ Bantuan: <strong>${prog.lvl1}</strong></span>
            <span class="ir-bd-item">Belum: <strong>${prog.lvl0}</strong></span>
            <span class="ir-bd-item is-verified">✅ Teruji: <strong>${prog.verified}</strong></span>
          </div>
        </div>
        <div class="ir-quick-actions">
          <a class="ir-btn ir-btn-primary" href="#/flashcards">🃏 Flashcard Frasa</a>
          <a class="ir-btn ir-btn-accent" href="#/drill">🎧 Latihan Ketik Kana</a>
          <a class="ir-btn ir-btn-accent" href="#/quiz-hub">🎯 Kuis Skenario</a>
          <a class="ir-btn" href="#/pocket">⚡ Buku Saku &amp; Rambu</a>
          ${streakChip}
          ${wrongChip}
        </div>
      </section>

      <section class="ir-panel ir-gkb-panel" aria-label="Global Search Kotoba Irodori A1">
        <div class="ir-gkb-head">
          <div>
            <strong>🔍 Global Search Kotoba &amp; Ungkapan Irodori A1</strong>
            <div class="ir-gkb-sub">Cari cepat di seluruh <strong>Bab 01–18</strong> (kosakata buku &amp; frasa dialog) dengan filter arah pencarian.</div>
          </div>
          <div class="ir-chip-group" role="group" aria-label="Arah pencarian kotoba">
            <button type="button" class="ir-chip ${ui.globalKotoba.dir === "all" ? "is-active" : ""}" data-ir-gkdir="all">Semua</button>
            <button type="button" class="ir-chip ${ui.globalKotoba.dir === "jp-id" ? "is-active" : ""}" data-ir-gkdir="jp-id">JP → ID</button>
            <button type="button" class="ir-chip ${ui.globalKotoba.dir === "id-jp" ? "is-active" : ""}" data-ir-gkdir="id-jp">ID → JP</button>
          </div>
        </div>
        <div class="ir-gkb-input-wrap">
          <input type="search" class="ir-search" id="irGlobalKotobaInput" value="${esc(ui.globalKotoba.query)}" placeholder="🔍 Cari kana, romaji, atau arti Indonesia (Bab 01–18)…" aria-label="Cari global kotoba Irodori A1">
          <button type="button" class="ir-gkb-clear" id="btnIrGlobalKotobaClear" title="Hapus pencarian" ${ui.globalKotoba.query ? "" : "hidden"}>×</button>
        </div>
        <div id="irGlobalKotobaResults"></div>
      </section>

      <div class="ir-toolbar">
        <div class="ir-chip-group" role="group" aria-label="Filter Gelombang">
          ${waveChips.map(([id, lbl]) => `
            <button type="button" class="ir-chip ${ui.waveFilter === id ? "is-active" : ""}" data-wave="${id}">${esc(lbl)}</button>
          `).join("")}
        </div>
        <div class="ir-chip-group" role="group" aria-label="Filter Status">
          ${statusChips.map(([id, lbl]) => `
            <button type="button" class="ir-chip ${ui.statusFilter === id ? "is-active" : ""}" data-status="${id}">${esc(lbl)}</button>
          `).join("")}
        </div>
        <input type="search" class="ir-search" id="irSearchInput" value="${esc(ui.searchQuery)}" placeholder="Cari topik, bab, atau Can-do…" aria-label="Cari topik, bab, atau Can-do">
      </div>

      ${visibleCount > 0 ? topicsHtml : `
        <div class="ir-panel ir-placeholder">
          <div class="ir-placeholder-icon" aria-hidden="true">🔍</div>
          <h3>Tidak ada bab yang cocok</h3>
          <p>Coba ubah filter gelombang, status, atau kata kunci pencarian.</p>
          <button type="button" class="ir-btn ir-btn-primary" id="btnResetFilters">Reset Filter</button>
        </div>
      `}
    `;

    root.querySelectorAll("[data-wave]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ui.waveFilter = btn.dataset.wave || "all";
        renderMapView();
      });
    });
    root.querySelectorAll("[data-status]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ui.statusFilter = btn.dataset.status || "all";
        renderMapView();
      });
    });
    const searchEl = document.getElementById("irSearchInput");
    if (searchEl) {
      searchEl.addEventListener("input", () => {
        ui.searchQuery = searchEl.value;
        const pos = searchEl.selectionStart;
        renderMapView();
        const nextEl = document.getElementById("irSearchInput");
        if (nextEl) {
          nextEl.focus();
          try { nextEl.setSelectionRange(pos, pos); } catch {}
        }
      });
    }
    const resetBtn = document.getElementById("btnResetFilters");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        ui.waveFilter = "all";
        ui.statusFilter = "all";
        ui.searchQuery = "";
        renderMapView();
      });
    }

    renderGlobalKotobaResults();
    const gkInput = document.getElementById("irGlobalKotobaInput");
    const gkClear = document.getElementById("btnIrGlobalKotobaClear");
    if (gkInput) {
      gkInput.addEventListener("input", () => {
        ui.globalKotoba.query = gkInput.value;
        ui.globalKotoba.showAll = false;
        if (gkClear) gkClear.hidden = !ui.globalKotoba.query;
        renderGlobalKotobaResults();
      });
    }
    if (gkClear) {
      gkClear.addEventListener("click", () => {
        ui.globalKotoba.query = "";
        ui.globalKotoba.showAll = false;
        if (gkInput) { gkInput.value = ""; gkInput.focus(); }
        gkClear.hidden = true;
        renderGlobalKotobaResults();
      });
    }
    root.querySelectorAll("[data-ir-gkdir]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ui.globalKotoba.dir = btn.dataset.irGkdir === "jp-id" || btn.dataset.irGkdir === "id-jp" ? btn.dataset.irGkdir : "all";
        ui.globalKotoba.showAll = false;
        root.querySelectorAll("[data-ir-gkdir]").forEach((b) => {
          b.classList.toggle("is-active", b.dataset.irGkdir === ui.globalKotoba.dir);
        });
        renderGlobalKotobaResults();
      });
    });
  }

  function getAllIrodoriGlobalPool() {
    const allBabs = Array.from({ length: (META.lessons || []).length || 18 }, (_, i) => i + 1);
    const vocabItems = getSelectedBabsVocabPool(allBabs).map((it) => ({
      ...it,
      isPhrase: false,
      kindLabel: it.kind === "statement" ? "Ungkapan" : "Kata"
    }));
    const seenKeys = new Set(vocabItems.map((it) => `${it.babNum}::${it.jp}`));
    const phraseItems = getSelectedBabsPool(allBabs)
      .filter((it) => !seenKeys.has(`${it.babNum}::${it.jp}`))
      .map((it) => ({
        ...it,
        isPhrase: true,
        kindLabel: "Frasa"
      }));
    return [...vocabItems, ...phraseItems];
  }

  function renderGlobalKotobaResults() {
    const box = document.getElementById("irGlobalKotobaResults");
    if (!box) return;
    const q = String(ui.globalKotoba.query || "").trim();
    const dir = ui.globalKotoba.dir === "jp-id" || ui.globalKotoba.dir === "id-jp" ? ui.globalKotoba.dir : "all";
    if (!q) {
      box.innerHTML = "";
      return;
    }
    const pool = getAllIrodoriGlobalPool();
    const allMatched = filterFlashcardsBySearch(pool, q, dir);
    const limit = ui.globalKotoba.showAll ? allMatched.length : 20;
    const visible = allMatched.slice(0, limit);
    const hasMore = allMatched.length > visible.length;

    if (!allMatched.length) {
      const dirLbl = dir === "jp-id" ? "JP → ID" : dir === "id-jp" ? "ID → JP" : "Semua";
      box.innerHTML = `<div class="ir-gkb-empty">Tidak ditemukan hasil di Irodori A1 untuk "<strong>${esc(q)}</strong>" (${esc(dirLbl)}).</div>`;
      return;
    }

    box.innerHTML = `
      <div class="ir-gkb-meta">
        <span>Ditemukan <strong>${allMatched.length}</strong> hasil lintas Bab 01–18</span>
      </div>
      <div class="ir-gkb-grid">
        ${visible.map((it) => `
          <article class="ir-gkb-card">
            <div class="ir-gkb-card-top">
              <span class="ir-badge ir-badge-warn">🎨 Irodori A1 · Bab ${String(it.babNum).padStart(2, "0")}</span>
              <span class="ir-badge">${esc(it.kindLabel)}</span>
              <button type="button" class="ir-btn-audio" data-ir-gk-speak="${esc(it.audio || it.jp)}" title="Dengar audio">🔊</button>
            </div>
            <div class="ir-gkb-jp">${formatJp(it.jp)}</div>
            ${store.showRomaji && it.romaji ? `<div class="ir-gkb-romaji">${esc(it.romaji)}</div>` : ""}
            <div class="ir-gkb-id">${esc(it.id)}</div>
            ${it.group ? `<div class="ir-gkb-group">${esc(it.group)}</div>` : ""}
            <div class="ir-gkb-actions">
              <a class="ir-btn ir-btn-ghost ir-btn-sm" href="#/bab/${it.babNum}/${it.isPhrase ? "dialog" : "vocab"}">Buka Bab ${it.babNum} →</a>
              <a class="ir-btn ir-btn-primary ir-btn-sm" href="#/${it.isPhrase ? `flashcards/bab/${it.babNum}` : `flashcards/vocab/bab/${it.babNum}`}">🃏 Flashcard</a>
            </div>
          </article>
        `).join("")}
      </div>
      ${hasMore ? `<div class="ir-gkb-more"><button type="button" class="ir-btn" id="btnIrGkShowAll">Tampilkan semua (${allMatched.length} hasil)</button></div>` : ""}
    `;

    box.querySelectorAll("[data-ir-gk-speak]").forEach((btn) => {
      btn.addEventListener("click", () => {
        stopSpeech();
        speakJp(btn.dataset.irGkSpeak, btn, 0);
      });
    });
    const showAllBtn = document.getElementById("btnIrGkShowAll");
    if (showAllBtn) {
      showAllBtn.addEventListener("click", () => {
        ui.globalKotoba.showAll = true;
        renderGlobalKotobaResults();
      });
    }
  }

  /* =========================================================================
   * View 2: Detail Bab (#/bab/<N>/<tab>)
   * ========================================================================= */
  function getDialogState(dKey) {
    if (!ui.dialogState[dKey]) {
      ui.dialogState[dKey] = {
        hideScript: false,
        revealedLines: {},
        skipSpeaker: ""
      };
    }
    return ui.dialogState[dKey];
  }

  function ensureLessonQuizState(lessonNum, rawQuiz, requestedSize) {
    const targetSize = Number(requestedSize) || Number(ui.lessonQuizSize) || 10;
    const expectedLen = Math.min(targetSize, rawQuiz.length);
    const existing = ui.quizState[lessonNum];
    if (
      existing &&
      existing.size === targetSize &&
      existing.poolTotal === rawQuiz.length &&
      Array.isArray(existing.deck) &&
      existing.deck.length === expectedLen
    ) {
      return existing;
    }
    const seenMap = store.seenCounts && store.seenCounts.quiz ? store.seenCounts.quiz : {};
    const indexed = rawQuiz.map((q, origIdx) => ({ q, origIdx, itemId: `b${lessonNum}-q${origIdx}` }));
    const ordered = orderLeastSeen(indexed, (it) => it.itemId, seenMap);
    const deck = ordered.slice(0, expectedLen).map((it) => {
      const prepared = prepareQuizQuestion(it.q);
      prepared.origIdx = it.origIdx;
      prepared.itemId = it.itemId;
      return prepared;
    });
    const state = { size: targetSize, poolTotal: rawQuiz.length, deck, answers: {}, submitted: false, unlocked: [] };
    ui.quizState[lessonNum] = state;
    return state;
  }

  function getLessonVocabGroups(babNum) {
    const groups = VOCAB_DATA[babNum] || VOCAB_DATA[String(babNum)];
    return Array.isArray(groups) ? groups : [];
  }

  function getTotalPhrasesCount() {
    let total = 0;
    Object.values(LESSONS_DATA).forEach((d) => {
      if (d && Array.isArray(d.phrases)) total += d.phrases.length;
    });
    return total;
  }

  function getTotalVocabCount() {
    let total = 0;
    Object.keys(VOCAB_DATA).forEach((k) => {
      const groups = VOCAB_DATA[k];
      if (!Array.isArray(groups)) return;
      groups.forEach((g) => {
        if (g && Array.isArray(g.items)) total += g.items.length;
      });
    });
    return total;
  }

  function getMasteredArray(source) {
    if (source === "vocab") {
      if (!Array.isArray(store.vocabMastered)) store.vocabMastered = [];
      return store.vocabMastered;
    }
    if (!Array.isArray(store.cardMastered)) store.cardMastered = [];
    return store.cardMastered;
  }

  function getStudioItemEmoji(item) {
    if (item && item.emoji) return String(item.emoji);
    return getPhraseEmoji(item ? item.itemId : "", item ? item.babNum : 0);
  }

  function renderGrammarTableHtml(table) {
    if (!Array.isArray(table) || !table.length) return "";
    const extractCells = (row) => {
      if (Array.isArray(row)) return row;
      if (row && typeof row === "object") {
        const keys = Object.keys(row);
        if (!keys.length) return [];
        const hasColKeys = keys.every((k) => /^col\d+$/.test(k));
        const ordered = hasColKeys
          ? keys.slice().sort((a, b) => Number(a.slice(3)) - Number(b.slice(3)))
          : keys;
        return ordered.map((k) => row[k]);
      }
      return [row];
    };
    const headerCells = extractCells(table[0]);
    if (!headerCells.length) return "";
    const bodyRows = table.slice(1).map((r) => extractCells(r)).filter((r) => r.length > 0);
    return `
      <div class="ir-gram-table-wrap">
        <table class="ir-gram-table">
          <thead>
            <tr>
              ${headerCells.map((cell) => `<th>${formatJp(cell == null ? "" : String(cell))}</th>`).join("")}
            </tr>
          </thead>
          ${bodyRows.length ? `
            <tbody>
              ${bodyRows.map((cells) => `
                <tr>
                  ${headerCells.map((_, ci) => `<td>${formatJp(cells[ci] == null ? "" : String(cells[ci]))}</td>`).join("")}
                </tr>
              `).join("")}
            </tbody>
          ` : ""}
        </table>
      </div>
    `;
  }

  function renderPlaceholder(lesson, tabLabel) {
    return `
      <div class="ir-panel ir-placeholder">
        <div class="ir-placeholder-icon" aria-hidden="true">🧩</div>
        <h3>${esc(tabLabel)} — Segera Hadir (Gelombang ${lesson.wave})</h3>
        <p>
          Struktur shell untuk <strong>Bab ${lesson.num}</strong> sudah siap dipakai. Konten lengkap (dialog audio, kartu situasi nyata, <code>ぶんぽうノート</code>, <code>せいかつ TIPS</code>, &amp; kuis skenario) akan diisi pada paket konten Gelombang ${lesson.wave}.
        </p>
        <button type="button" class="ir-btn ir-btn-primary" data-jump-tab="cando">← Buka Checklist Can-do Bab ${lesson.num}</button>
      </div>
    `;
  }

  function renderLessonTabBody(lesson, data) {
    if (ui.tab === "cando") {
      const candoIds = Array.isArray(lesson.candoIds) ? lesson.candoIds : [];
      let claimCount = 0;
      let verifiedCount = 0;
      candoIds.forEach((id) => {
        if (getCandoLevel(store, id) >= 3) claimCount += 1;
        if (getCandoVerified(store, id)) verifiedCount += 1;
      });
      const armCando = String(ui.candoResetArmNo || "");
      const lessonArmed = Number(ui.candoResetArmLesson) === Number(lesson.num) && Number(lesson.num) > 0;
      const itemsHtml = candoIds.map((id) => {
        const c = candoByNo.get(String(id));
        if (!c) return "";
        const lvl = getCandoLevel(store, c.no);
        const verified = getCandoVerified(store, c.no);
        const hasTest = Boolean(getCandoTestData(c.no));
        const lvlCls = lvl >= 3 ? "is-done" : lvl === 2 ? "is-almost" : lvl === 1 ? "is-help" : "";
        const badgeHtml = lvl >= 3
          ? `<span class="ir-badge ir-badge-ok">☆☆☆ Mandiri</span>`
          : lvl === 2
          ? `<span class="ir-badge ir-badge-accent">☆☆ Hampir</span>`
          : lvl === 1
          ? `<span class="ir-badge ir-badge-warn">☆ Bantuan</span>`
          : `<span class="ir-badge">Belum dinilai</span>`;
        const parsedScore = verified ? parseCandoScore(verified.score) : null;
        const verifiedBadge = verified
          ? (parsedScore && parsedScore.isFivePerfect
            ? `<span class="ir-badge ir-badge-perfect">🌟 Teruji ${esc(verified.score)}</span>`
            : `<span class="ir-badge ir-badge-verified">✅ Teruji${verified.score ? ` · ${esc(verified.score)}` : ""}</span>`)
          : `<span class="ir-badge ir-badge-unverified">Belum teruji</span>`;
        const isArmed = armCando === String(c.no);
        const resetHtml = verified
          ? (isArmed
            ? `<button type="button" class="ir-btn ir-btn-danger-solid ir-btn-sm" data-reset-cando-verified="${esc(c.no)}">Yakin? Reset Teruji</button>
               <button type="button" class="ir-btn ir-btn-ghost ir-btn-sm" data-cancel-reset-cando="${esc(c.no)}">Batal</button>`
            : `<button type="button" class="ir-btn ir-btn-danger ir-btn-sm" data-reset-cando-verified="${esc(c.no)}" title="Hapus status Teruji Can-do ini (klaim bintang tetap)">↻ Reset Teruji</button>`)
          : "";
        return `
          <div class="ir-cando-item ${lvlCls} ${verified ? "is-verified" : ""}" data-cando-wrap="${esc(c.no)}">
            <div class="ir-cando-body">
              <div class="ir-cando-head">
                <span class="ir-cando-no">Can-do ${esc(c.no)}</span>
                ${badgeHtml}
                ${verifiedBadge}
              </div>
              <div class="ir-cando-jp">${formatJp(c.titleJp)}</div>
              ${store.showRomaji ? `<div class="ir-cando-romaji">${esc(c.titleRomaji)}</div>` : ""}
              <p class="ir-cando-desc">${esc(c.descId)}</p>
              <div class="ir-cando-levels" role="group" aria-label="Klaim mandiri Can-do ${esc(c.no)}">
                ${CANDO_LEVELS.map((lv) => `
                  <button type="button" class="ir-lvl-btn ${lv.cls} ${lvl === lv.level ? "is-active" : ""}" data-cando-no="${esc(c.no)}" data-cando-lvl="${lv.level}" aria-pressed="${lvl === lv.level ? "true" : "false"}">${esc(lv.label)}</button>
                `).join("")}
              </div>
              <div class="ir-cando-test-row">
                <button type="button" class="ir-btn ${verified ? "ir-btn-ok" : "ir-btn-primary"} ir-btn-sm" data-cando-test="${esc(c.no)}" ${hasTest ? "" : "disabled"} title="${hasTest ? "Uji tanpa hint: lulus semua soal untuk status Teruji" : "Bank soal uji belum tersedia"}">🧪 ${verified ? "Uji Ulang" : "Uji Can-do"}</button>
                ${hasTest ? "" : `<span class="ir-cando-test-unavailable">Bank soal uji belum tersedia</span>`}
                ${resetHtml}
              </div>
            </div>
            <button type="button" class="ir-btn-audio" data-speak="${esc(c.audio || c.titleJp)}" title="Putar audio Jepang">🔊 Dengar</button>
          </div>
        `;
      }).join("");
      return `
        <div class="ir-cando-dual-head">
          <div class="ir-cando-dual-progress" aria-label="Progres ganda bab ini">
            <span class="ir-badge ir-badge-ok">Klaim Mandiri: ${claimCount}/${candoIds.length}</span>
            <span class="ir-badge ir-badge-verified">✅ Teruji: ${verifiedCount}/${candoIds.length}</span>
            <span class="ir-badge ir-badge-unverified">Uji tanpa hint</span>
          </div>
          <div class="ir-cando-dual-actions">
            <button type="button" class="ir-btn ${lessonArmed ? "ir-btn-danger-solid" : "ir-btn-danger"} ir-btn-sm" id="btnResetLessonVerified" data-reset-lesson-verified="${esc(lesson.num)}" ${verifiedCount === 0 ? "disabled" : ""}>${lessonArmed ? "Yakin? Reset Teruji Bab Ini" : "↻ Reset Teruji Bab Ini"}</button>
            ${lessonArmed ? `<button type="button" class="ir-btn ir-btn-ghost ir-btn-sm" id="btnCancelLessonVerified">Batal</button>` : ""}
          </div>
        </div>
        <div class="ir-cando-legend">
          <span><strong>Dua status terpisah:</strong></span>
          <span>☆ Bantuan · ☆☆ Hampir · ☆☆☆ Mandiri = klaim bintang manual</span>
          <span>✅ Teruji = terkunci, hanya terbuka setelah lulus ≥80% soal 🧪 Uji Can-do tanpa hint (4/5 lulus, 5/5 sempurna)</span>
          <span>Reset Teruji tidak menghapus klaim bintang</span>
        </div>
        <div class="ir-panel ir-cando-honest-note">
          Uji tanpa hint — Teruji berarti lulus simulasi web, bukan penilaian resmi/ujian lisan.
        </div>
        <div class="ir-cando-list">${itemsHtml}</div>
      `;
    }

    if (ui.tab === "vocab") {
      const groups = getLessonVocabGroups(lesson.num);
      if (!groups.length) return renderPlaceholder(lesson, "📚 ことば");
      if (!Array.isArray(store.vocabMastered)) store.vocabMastered = [];
      const masteredSet = new Set(store.vocabMastered);
      const rawQuery = String(ui.vocab.search || "").trim();
      const q = rawQuery.toLowerCase();
      const kindFilter = ui.vocab.kindFilter === "statement" || ui.vocab.kindFilter === "word"
        ? ui.vocab.kindFilter
        : "all";
      let totalCount = 0;
      let masteredCount = 0;
      let statementCount = 0;
      let wordCount = 0;
      let matchedCount = 0;

      const filteredGroups = groups.map((g, gi) => {
        const rawItems = Array.isArray(g && g.items) ? g.items : [];
        const groupName = String((g && g.group) || `Kelompok ${gi + 1}`);
        const mapped = [];
        rawItems.forEach((it, ii) => {
          if (!it || !it.jp) return;
          const itemId = `v${lesson.num}-${gi}-${ii}`;
          const kind = it.kind === "statement" ? "statement" : "word";
          totalCount += 1;
          if (kind === "statement") statementCount += 1;
          else wordCount += 1;
          const isMastered = masteredSet.has(itemId);
          if (isMastered) masteredCount += 1;
          if (kindFilter !== "all" && kind !== kindFilter) return;
          if (q) {
            const hay = `${it.jp} ${it.romaji || ""} ${it.id || ""} ${groupName}`.toLowerCase();
            if (!hay.includes(q)) return;
          }
          matchedCount += 1;
          mapped.push({
            itemId,
            kind,
            jp: String(it.jp),
            romaji: String(it.romaji || ""),
            id: String(it.id || ""),
            audio: String(it.audio || it.jp),
            emoji: String(it.emoji || "📝"),
            isMastered
          });
        });
        const kindBlocks = [
          { kind: "statement", label: "💬 Ungkapan", items: mapped.filter((it) => it.kind === "statement") },
          { kind: "word", label: "📖 Kata", items: mapped.filter((it) => it.kind === "word") }
        ].filter((block) => block.items.length > 0);
        return { groupName, items: mapped, kindBlocks };
      }).filter((g) => g.items.length > 0);

      const viewMode = ui.vocab.viewMode === "table" ? "table" : "cards";
      const filterActive = q || kindFilter !== "all";
      const toolbarHtml = `
        <div class="ir-panel ir-vocab-toolbar">
          <div class="ir-vocab-toolbar-top">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <h3 style="margin:0;">📚 Kosakata Buku Bab ${lesson.num}</h3>
              <span class="ir-badge ir-badge-ok">Hafal: ${masteredCount} / ${totalCount} butir</span>
              <span class="ir-badge ir-badge-accent">💬 ${statementCount} ungkapan</span>
              <span class="ir-badge">📖 ${wordCount} kata</span>
              ${filterActive ? `<span class="ir-badge ir-badge-accent">Cocok: ${matchedCount}</span>` : ""}
            </div>
            <div class="ir-vocab-toolbar-actions">
              <div class="ir-chip-group" role="group" aria-label="Filter Jenis Kosakata">
                <button type="button" class="ir-chip ${kindFilter === "all" ? "is-active" : ""}" data-vocab-kind="all" aria-pressed="${kindFilter === "all" ? "true" : "false"}">Semua</button>
                <button type="button" class="ir-chip ${kindFilter === "statement" ? "is-active" : ""}" data-vocab-kind="statement" aria-pressed="${kindFilter === "statement" ? "true" : "false"}">💬 Ungkapan</button>
                <button type="button" class="ir-chip ${kindFilter === "word" ? "is-active" : ""}" data-vocab-kind="word" aria-pressed="${kindFilter === "word" ? "true" : "false"}">📖 Kata</button>
              </div>
              <div class="ir-chip-group" role="group" aria-label="Tampilan Kosakata">
                <button type="button" class="ir-chip ${viewMode === "cards" ? "is-active" : ""}" data-vocab-view="cards" aria-pressed="${viewMode === "cards" ? "true" : "false"}">🗂️ Kartu</button>
                <button type="button" class="ir-chip ${viewMode === "table" ? "is-active" : ""}" data-vocab-view="table" aria-pressed="${viewMode === "table" ? "true" : "false"}">📋 Tabel</button>
              </div>
              <button type="button" class="ir-chip ${store.showEmoji ? "is-active" : ""}" id="btnVocabToggleEmoji" aria-pressed="${store.showEmoji ? "true" : "false"}">🎨 Emoji: ${store.showEmoji ? "ON" : "OFF"}</button>
              <a class="ir-btn ir-btn-accent ir-btn-sm" href="#/flashcards/vocab/bab/${lesson.num}">🃏 Flashcard Kosakata Bab ${lesson.num}</a>
            </div>
          </div>
          <input type="search" class="ir-search" id="irVocabSearch" value="${esc(ui.vocab.search)}" placeholder="Cari kosakata kana, romaji, arti, atau kategori…" aria-label="Cari kosakata Bab ${lesson.num}">
        </div>
      `;

      if (!filteredGroups.length) {
        const filterBits = [];
        if (kindFilter !== "all") {
          filterBits.push(`jenis <strong>${kindFilter === "statement" ? "💬 Ungkapan" : "📖 Kata"}</strong>`);
        }
        if (q) filterBits.push(`kata kunci <strong>${esc(ui.vocab.search)}</strong>`);
        const filterDesc = filterBits.length ? filterBits.join(" dan ") : "filter atau pencarian yang aktif";
        return toolbarHtml + `
          <div class="ir-panel ir-placeholder">
            <p style="margin:0;">Tidak ada kosakata yang cocok dengan ${filterDesc}.</p>
          </div>
        `;
      }

      const renderKindHead = (block) => `<div class="ir-vocab-kind-head">${block.label} (${block.items.length})</div>`;

      const renderKindCards = (block) => `
        <div class="ir-vocab-kind-block" data-vocab-kind-block="${block.kind}">
          ${renderKindHead(block)}
          <div class="ir-vocab-grid">
            ${block.items.map((it) => `
              <div class="ir-vocab-card ${it.isMastered ? "is-mastered" : ""}">
                <div class="ir-vocab-card-top">
                  <div class="ir-vocab-jp-wrap">
                    ${store.showEmoji ? `<span class="ir-phrase-emoji" aria-hidden="true">${esc(it.emoji)}</span>` : ""}
                    <div class="ir-vocab-jp">${formatJp(it.jp)}</div>
                  </div>
                  <button type="button" class="ir-btn-audio" data-speak="${esc(it.audio)}" title="Dengar ${esc(it.romaji || it.jp)}">🔊</button>
                </div>
                ${store.showRomaji && it.romaji ? `<div class="ir-vocab-romaji">${esc(it.romaji)}</div>` : ""}
                <div class="ir-vocab-id">${esc(it.id)}</div>
                <div class="ir-vocab-card-foot">
                  <button type="button" class="ir-chip ${it.isMastered ? "is-active" : ""}" data-master-vocab="${esc(it.itemId)}">${it.isMastered ? "✓ Hafal" : "Tandai Hafal"}</button>
                </div>
              </div>
            `).join("")}
          </div>
        </div>
      `;

      const renderKindTable = (block) => `
        <div class="ir-vocab-kind-block" data-vocab-kind-block="${block.kind}">
          ${renderKindHead(block)}
          <div class="ir-fc-table-wrap">
            <table class="ir-fc-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Jenis</th>
                  ${store.showEmoji ? `<th>Emoji</th>` : ""}
                  <th>Bahasa Jepang (Kana)</th>
                  ${store.showRomaji ? `<th>Romaji</th>` : ""}
                  <th>Arti Indonesia</th>
                  <th>Audio</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                ${block.items.map((it, idx) => `
                  <tr class="ir-fc-table-row ${it.isMastered ? "is-mastered" : ""}">
                    <td>${idx + 1}</td>
                    <td><span class="ir-badge ${it.kind === "statement" ? "ir-badge-accent" : ""}">${it.kind === "statement" ? "Ungkapan" : "Kata"}</span></td>
                    ${store.showEmoji ? `<td><span class="ir-table-emoji" aria-hidden="true">${esc(it.emoji)}</span></td>` : ""}
                    <td class="ir-fc-table-jp">${formatJp(it.jp)}</td>
                    ${store.showRomaji ? `<td class="ir-fc-table-romaji">${esc(it.romaji)}</td>` : ""}
                    <td>${esc(it.id)}</td>
                    <td><button type="button" class="ir-btn-audio" data-speak="${esc(it.audio)}" title="Dengar">🔊</button></td>
                    <td><button type="button" class="ir-chip ${it.isMastered ? "is-active" : ""}" data-master-vocab="${esc(it.itemId)}">${it.isMastered ? "✓ Hafal" : "Hafal"}</button></td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </div>
      `;

      const contentHtml = filteredGroups.map((grp) => `
        <div class="ir-panel">
          <div class="ir-vocab-group-head">
            <h3 style="margin:0;">${esc(grp.groupName)}</h3>
            <span class="ir-badge ir-badge-accent">${grp.items.length} butir</span>
          </div>
          ${grp.kindBlocks.map((block) => viewMode === "table" ? renderKindTable(block) : renderKindCards(block)).join("")}
        </div>
      `).join("");

      return toolbarHtml + contentHtml;
    }

    if (!data || typeof data !== "object") {
      const meta = TAB_META.find((t) => t.id === ui.tab);
      return renderPlaceholder(lesson, meta ? meta.label : ui.tab);
    }

    if (ui.tab === "dialog") {
      const dialogs = Array.isArray(data.dialogs) ? data.dialogs : [];
      const phrases = Array.isArray(data.phrases) ? data.phrases : [];
      if (!dialogs.length && !phrases.length) return renderPlaceholder(lesson, "💬 Dialog & Frasa");
      const dialogsHtml = dialogs.map((d, di) => {
        const dKey = `b${lesson.num}-d${di}`;
        const ds = getDialogState(dKey);
        const lines = Array.isArray(d.lines) ? d.lines : [];
        const uniqueSpeakers = [];
        lines.forEach((ln) => {
          const spk = String((ln && ln.speaker) || "").trim();
          if (spk && !uniqueSpeakers.includes(spk)) uniqueSpeakers.push(spk);
        });
        const speakerMap = AUDIO && typeof AUDIO.buildDialogSpeakerMap === "function"
          ? AUDIO.buildDialogSpeakerMap(lines)
          : {};
        const speakerIdxMap = new Map();
        uniqueSpeakers.forEach((s, idx) => speakerIdxMap.set(s, idx));

        return `
          <div class="ir-panel" data-dialog-panel="${esc(dKey)}">
            <h3 style="margin:0 0 4px;">${esc(d.title || `Dialog ${di + 1}`)}</h3>
            ${d.context ? `<p style="margin:0 0 10px;font-size:12.5px;color:var(--ir-ink-muted);">${esc(d.context)}</p>` : ""}
            <div class="ir-dialog-controls">
              <button type="button" class="ir-btn ir-btn-primary ir-btn-sm" data-play-dialog="${esc(dKey)}" data-dialog-index="${di}" data-idle-label="▶ Putar Dialog Penuh" aria-pressed="false">▶ Putar Dialog Penuh</button>
              <button type="button" class="ir-chip ${ds.hideScript ? "is-active" : ""}" data-toggle-listen="${esc(dKey)}">${ds.hideScript ? "👁 Tampilkan Semua Skrip" : "🙈 Mode Listening (Tutup Skrip)"}</button>
              <label class="ir-roleplay-wrap">
                <span class="ir-roleplay-lbl">🎭 Roleplay</span>
                <select class="ir-select-sm" data-roleplay-select="${esc(dKey)}" aria-label="Pilih peran roleplay">
                  <option value="" ${!ds.skipSpeaker ? "selected" : ""}>Semua Pembicara</option>
                  ${uniqueSpeakers.map((spk) => `
                    <option value="${esc(spk)}" ${ds.skipSpeaker === spk ? "selected" : ""}>Saya: ${esc(spk)}</option>
                  `).join("")}
                </select>
              </label>
              <a class="ir-chip" href="#/stats" title="Atur suara Pria &amp; Wanita">🎙️ Atur Suara ♂/♀</a>
            </div>
            ${ds.skipSpeaker ? `<div class="ir-roleplay-note">🎭 Mode Roleplay aktif: giliran <strong>${esc(ds.skipSpeaker)}</strong> akan dijeda sejenak supaya kamu bisa mengucapkan dialognya.</div>` : ""}
            ${lines.map((ln, li) => {
              const spk = String(ln.speaker || "");
              const spkInfo = speakerMap[spk] || { gender: li % 2 === 0 ? "male" : "female", slot: 0, index: speakerIdxMap.has(spk) ? speakerIdxMap.get(spk) : 0 };
              const spkIdx = Number.isFinite(Number(spkInfo.index)) ? Number(spkInfo.index) : 0;
              const isFemale = spkInfo.gender === "female";
              const isHidden = ds.hideScript && !ds.revealedLines[li];
              const isSpeaking = ui.activeDialogKey === dKey && ui.activeDialogLineIdx === li;
              const isUserTurn = isSpeaking && ui.activeDialogIsUserTurn;
              return `
                <div class="ir-dialog-line ${isSpeaking ? "is-speaking" : ""} ${isUserTurn ? "is-user-turn" : ""}" data-dialog-line="${esc(dKey)}:${li}">
                  <div style="min-width:0;flex:1;">
                    <div class="ir-dialog-spk-row">
                      <span class="ir-gender-badge ${isFemale ? "is-female" : "is-male"}" title="${isFemale ? "Suara Perempuan" : "Suara Laki-laki"}">${isFemale ? "♀" : "♂"}</span>
                      <span class="ir-dialog-spk">${esc(spk)}</span>
                      ${ds.skipSpeaker === spk ? `<span class="ir-badge ir-badge-warn">Giliran Kamu</span>` : ""}
                    </div>
                    ${isHidden ? `
                      <div class="ir-listen-mask">
                        <span>🎧 Skrip ditutup — dengarkan audionya dulu</span>
                        <button type="button" class="ir-chip" data-reveal-line="${esc(dKey)}" data-line-idx="${li}">👁 Intip</button>
                      </div>
                    ` : `
                      <div style="font-size:15px;line-height:1.75;">${formatJp(ln.jp || "")}</div>
                      ${store.showRomaji && ln.romaji ? `<div style="font-size:12px;color:var(--ir-accent-strong);font-style:italic;">${esc(ln.romaji)}</div>` : ""}
                      ${ln.id ? `<div style="font-size:12.5px;color:var(--ir-ink-muted);">${esc(ln.id)}</div>` : ""}
                    `}
                  </div>
                  <button type="button" class="ir-btn-audio" data-speak="${esc(ln.audio || ln.jp || "")}" data-speaker-idx="${spkIdx}" data-speak-gender="${esc(spkInfo.gender)}" data-speak-slot="${esc(spkInfo.slot)}" title="Dengar baris ini (${isFemale ? "Wanita" : "Pria"})">🔊</button>
                </div>
              `;
            }).join("")}
            ${d.note ? `<div class="ir-dialog-note">💡 <strong>Catatan Ekspresi &amp; Nuansa:</strong> ${formatJp(d.note)}</div>` : ""}
          </div>
        `;
      }).join("");

      const phrasesHtml = phrases.length ? `
        <div class="ir-panel">
          <div class="ir-panel-head-row">
            <h3 style="margin:0;">Frasa Kunci (${phrases.length})</h3>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
              <button type="button" class="ir-chip ${store.showEmoji ? "is-active" : ""}" id="btnLessonToggleEmoji" aria-pressed="${store.showEmoji ? "true" : "false"}">🎨 Emoji: ${store.showEmoji ? "ON" : "OFF"}</button>
              <a class="ir-btn ir-btn-accent ir-btn-sm" href="#/flashcards/bab/${lesson.num}">🃏 Flashcard Bab ${lesson.num}</a>
            </div>
          </div>
          <div class="ir-phrase-grid">
            ${phrases.map((p, pi) => {
              const pKey = `b${lesson.num}-p${pi}`;
              const mastered = store.cardMastered.includes(pKey);
              return `
                <div class="ir-phrase-card" style="${mastered ? "border-color:var(--ir-ok);" : ""}">
                  <div style="display:flex;justify-content:space-between;gap:8px;align-items:flex-start;">
                    <div style="display:flex;align-items:flex-start;gap:8px;min-width:0;flex:1;">
                      ${store.showEmoji ? `<span class="ir-phrase-emoji" aria-hidden="true">${esc(getPhraseEmoji(pKey, lesson.num))}</span>` : ""}
                      <div style="font-size:15.5px;font-weight:700;line-height:1.7;min-width:0;">${formatJp(p.jp || "")}</div>
                    </div>
                    <button type="button" class="ir-btn-audio" data-speak="${esc(p.audio || p.jp || "")}">🔊</button>
                  </div>
                  ${store.showRomaji && p.romaji ? `<div style="font-size:12px;color:var(--ir-accent-strong);font-style:italic;">${esc(p.romaji)}</div>` : ""}
                  <div style="font-size:12.5px;color:var(--ir-ink-muted);margin:4px 0 8px;">${esc(p.id || "")}</div>
                  <button type="button" class="ir-chip ${mastered ? "is-active" : ""}" data-master-card="${esc(pKey)}">${mastered ? "✓ Hafal" : "Tandai Hafal"}</button>
                </div>
              `;
            }).join("")}
          </div>
        </div>
      ` : "";
      return dialogsHtml + phrasesHtml;
    }

    if (ui.tab === "cards") {
      const cards = Array.isArray(data.realWorldCards) ? data.realWorldCards : [];
      if (!cards.length) return renderPlaceholder(lesson, "🪪 Kartu Situasi");
      return cards.map((card) => {
        const layout = String(card.layout || "list").replace(/[^a-z0-9_-]/gi, "");
        const fmt = card.keepKanji ? formatSignJp : formatJp;
        const linesHtml = (card.lines || []).map((ln) => `
          <div class="ir-rw-item">
            <div class="ir-rw-item-main">
              ${(ln.tag || ln.badge) ? `
                <div class="ir-rw-meta">
                  ${ln.tag ? `<span class="ir-rw-tag">${fmt(ln.tag)}</span>` : ""}
                  ${ln.badge ? `<span class="ir-rw-price">${esc(ln.badge)}</span>` : ""}
                </div>
              ` : ""}
              <div class="ir-rw-jp">${fmt(ln.jp || "")}</div>
              ${store.showRomaji && ln.romaji ? `<div class="ir-rw-romaji">${esc(ln.romaji)}</div>` : ""}
              ${ln.id ? `<div class="ir-rw-id">${fmt(ln.id)}</div>` : ""}
            </div>
            ${ln.audio ? `<button type="button" class="ir-btn-audio" data-speak="${esc(ln.audio)}" title="Dengar audio">🔊</button>` : ""}
          </div>
        `).join("");
        return `
          <div class="ir-panel">
            <div style="display:flex;justify-content:space-between;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:8px;">
              <h3 style="margin:0;">${fmt(card.title || "Kartu Situasi Nyata")}</h3>
              <div style="display:flex;gap:6px;flex-wrap:wrap;">
                ${card.keepKanji ? `<span class="ir-badge ir-badge-warn">Kanji + Furigana</span>` : ""}
                ${card.kind ? `<span class="ir-badge ir-badge-accent">${esc(card.kind)}</span>` : ""}
              </div>
            </div>
            ${card.note ? `<p style="margin:0 0 12px;font-size:12.5px;color:var(--ir-ink-muted);">${fmt(card.note)}</p>` : ""}
            <div class="ir-rw-grid ir-rw-${esc(layout)}">${linesHtml}</div>
          </div>
        `;
      }).join("");
    }

    if (ui.tab === "grammar") {
      const notes = Array.isArray(data.grammarNotes) ? data.grammarNotes : [];
      if (!notes.length) return renderPlaceholder(lesson, "📘 ぶんぽうノート");
      return notes.map((n) => `
        <div class="ir-panel">
          <h3 style="margin:0 0 6px;">${formatJp(n.title || "")}</h3>
          ${n.formula ? `<div style="padding:8px 12px;border-radius:9px;background:var(--ir-accent-soft);border:1px solid var(--ir-accent-border);font-weight:700;margin-bottom:8px;">${formatJp(n.formula)}</div>` : ""}
          ${n.explain ? `<p style="margin:0 0 8px;font-size:13.5px;">${formatJp(n.explain)}</p>` : ""}
          ${(n.examples || []).map((ex) => `
            <div class="ir-dialog-line">
              <div>
                <div>${formatJp(ex.jp || "")}</div>
                ${store.showRomaji && ex.romaji ? `<div style="font-size:12px;color:var(--ir-accent-strong);font-style:italic;">${esc(ex.romaji)}</div>` : ""}
                <div style="font-size:12.5px;color:var(--ir-ink-muted);">${esc(ex.id || "")}</div>
              </div>
              <button type="button" class="ir-btn-audio" data-speak="${esc(ex.audio || ex.jp || "")}">🔊</button>
            </div>
          `).join("")}
          ${renderGrammarTableHtml(n.table)}
          ${n.pitfall ? `<div class="ir-gram-pitfall">⚠️ <strong>Jebakan Umum &amp; Tips:</strong> ${formatJp(n.pitfall)}</div>` : ""}
        </div>
      `).join("");
    }

    if (ui.tab === "tips") {
      const tips = Array.isArray(data.lifeTips) ? data.lifeTips : [];
      if (!tips.length) return renderPlaceholder(lesson, "🇯🇵 せいかつ TIPS");
      return tips.map((t) => `
        <div class="ir-panel">
          <h3 style="margin:0 0 6px;">🇯🇵 ${formatJp(t.title || "")}</h3>
          <p style="margin:0;font-size:13.5px;color:var(--ir-ink-muted);">${formatJp(t.body || "")}</p>
        </div>
      `).join("");
    }

    if (ui.tab === "quiz") {
      const rawQs = Array.isArray(data.quiz) ? data.quiz : [];
      if (!rawQs.length) return renderPlaceholder(lesson, "🎯 Kuis");
      const activeSize = Number(ui.lessonQuizSize) === 20 ? 20 : 10;
      const qsState = ensureLessonQuizState(lesson.num, rawQs, activeSize);
      const deck = qsState.deck;
      const best = store.quizScores[String(lesson.num)];
      const seenMap = store.seenCounts && store.seenCounts.quiz ? store.seenCounts.quiz : {};
      let seenCount = 0;
      for (let i = 0; i < rawQs.length; i++) {
        if ((Number(seenMap[`b${lesson.num}-q${i}`]) || 0) > 0) seenCount += 1;
      }
      const sizeSwitcherHtml = `
        <div class="ir-lesson-quiz-bar">
          <div class="ir-chip-group" role="group" aria-label="Pilih jumlah soal kuis bab">
            <button type="button" class="ir-chip ${activeSize === 10 ? "is-active" : ""}" data-lesson-quiz-size="10">10 soal (Default)${rawQs.length < 10 ? ` · tersedia ${rawQs.length}` : ""}</button>
            <button type="button" class="ir-chip ${activeSize === 20 ? "is-active" : ""}" data-lesson-quiz-size="20">20 soal (Lengkap)${rawQs.length < 20 ? ` · tersedia ${rawQs.length}` : ""}</button>
          </div>
          <span class="ir-badge ir-badge-accent">Cakupan bank: ${seenCount}/${rawQs.length} dilihat</span>
        </div>
      `;
      const cardsHtml = deck.map((q, qi) => {
        const picked = qsState.answers[qi];
        const optRomajis = Array.isArray(q.optionRomajis) ? q.optionRomajis : [];
        const isCorrectAns = qsState.submitted && picked === q.answer;
        return `
          <div class="ir-panel ${qsState.submitted ? (isCorrectAns ? "ir-review-card-ok" : "ir-review-card-wrong") : ""}">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                <span style="font-size:11.5px;font-weight:800;color:var(--ir-accent);">SOAL ${qi + 1} / ${deck.length}</span>
                ${qsState.submitted ? `<span class="ir-badge ${isCorrectAns ? "ir-badge-ok" : "ir-badge-danger"}">${isCorrectAns ? "✓ Benar" : "✕ Salah"}</span>` : ""}
              </div>
              ${q.audio ? `<button type="button" class="ir-btn-audio" data-speak="${esc(q.audio)}" title="Dengar skenario soal">🔊 Dengar Skenario</button>` : ""}
            </div>
            <div style="font-size:14.5px;font-weight:700;line-height:1.7;">${formatJp(q.prompt || "")}</div>
            ${(q.options || []).map((opt, oi) => {
              let cls = "ir-quiz-opt";
              const markers = [];
              if (qsState.submitted) {
                if (oi === q.answer) {
                  cls += " is-correct";
                  markers.push(`<span class="ir-opt-tag is-correct">✓ Jawaban Benar</span>`);
                }
                if (picked === oi && oi !== q.answer) {
                  cls += " is-wrong is-picked";
                  markers.push(`<span class="ir-opt-tag is-wrong">✕ Pilihanmu</span>`);
                } else if (picked === oi && oi === q.answer) {
                  cls += " is-picked";
                  markers.push(`<span class="ir-opt-tag is-picked">Pilihanmu</span>`);
                }
              } else if (picked === oi) {
                cls += " is-selected";
              }
              const rText = optRomajis[oi] || "";
              return `
                <button type="button" class="${cls}" data-quiz-q="${qi}" data-quiz-opt="${oi}" ${qsState.submitted ? "disabled" : ""}>
                  <strong>${String.fromCharCode(65 + oi)}.</strong>
                  <span style="display:flex;flex-direction:column;gap:2px;min-width:0;flex:1;">
                    <span style="line-height:1.65;">${formatJp(opt)}</span>
                    ${store.showRomaji && rText ? `<span style="font-size:11.5px;color:var(--ir-accent-strong);font-style:italic;">${esc(rText)}</span>` : ""}
                  </span>
                  ${markers.length ? `<span class="ir-opt-tags">${markers.join("")}</span>` : ""}
                </button>
              `;
            }).join("")}
            ${qsState.submitted && q.explain ? `<p style="margin:10px 0 0;font-size:12.5px;color:var(--ir-ink-muted);line-height:1.7;">${formatJp(q.explain)}</p>` : ""}
          </div>
        `;
      }).join("");
      const answeredCount = Object.keys(qsState.answers).length;
      const scoreNow = qsState.submitted
        ? deck.reduce((acc, q, i) => acc + (qsState.answers[i] === q.answer ? 1 : 0), 0)
        : 0;
      const quizUnlocked = qsState.submitted && Array.isArray(qsState.unlocked) ? qsState.unlocked : [];
      const quizUnlockedHtml = quizUnlocked.length
        ? `
          <div class="ir-ach-new-wrap" style="margin-bottom:14px;">
            <div class="ir-eyebrow" style="margin-bottom:6px;">🏆 PENCAPAIAN BARU</div>
            <div class="ir-achievement-grid">
              ${quizUnlocked.map((a) => `
                <div class="ir-achievement-card is-unlocked">
                  <span class="ir-ach-icon" aria-hidden="true">${esc(a.icon || "🏆")}</span>
                  <div style="min-width:0;">
                    <div class="ir-ach-title">${esc(a.title || "")}</div>
                    <div class="ir-ach-desc">${esc(a.desc || "")}</div>
                  </div>
                </div>
              `).join("")}
            </div>
          </div>
        `
        : "";
      return `
        ${best ? `<div style="margin-bottom:10px;"><span class="ir-badge ir-badge-ok">Skor terbaik bab ini: ${Number(best.bestPct) || 0}% (${Number(best.correct) || 0}/${Number(best.total) || 0})</span></div>` : ""}
        ${sizeSwitcherHtml}
        ${quizUnlockedHtml}
        ${cardsHtml}
        <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;">
          ${!qsState.submitted
            ? `<button type="button" class="ir-btn ir-btn-primary" id="btnSubmitQuiz" ${answeredCount < deck.length ? "disabled" : ""}>Periksa Jawaban (${answeredCount}/${deck.length})</button>`
            : `<span class="ir-badge ir-badge-accent">Hasil: ${scoreNow}/${deck.length} (${Math.round((scoreNow / deck.length) * 100)}%)</span>
               <button type="button" class="ir-btn" id="btnRetryQuiz">↻ Ulangi Kuis (Acak Opsi)</button>`}
        </div>
      `;
    }

    return "";
  }

  function renderLessonView() {
    const root = document.getElementById("irodoriRoot");
    if (!root) return;
    const lesson = lessonByNum.get(Number(ui.lessonNum)) || lessonByNum.get(1);
    if (!lesson) {
      renderMapView();
      return;
    }
    const topic = topicById.get(String(lesson.topicId));
    const lp = getLessonProgress(lesson);
    const data = LESSONS_DATA[lesson.num];
    const prev = lesson.num > 1 ? lesson.num - 1 : null;
    const next = lesson.num < (META.lessons || []).length ? lesson.num + 1 : null;

    root.innerHTML = `
      ${renderAudioBannerHtml()}
      <div class="ir-breadcrumb">
        <a class="ir-btn ir-btn-ghost" href="#/">← Peta 9 Topik</a>
        <span class="ir-badge ${lp.total > 0 && lp.verified >= lp.total ? "ir-badge-verified" : "ir-badge-accent"}" id="irLessonBadge">Klaim ${lp.done}/${lp.total} · ✅ Teruji ${lp.verified}/${lp.total}</span>
      </div>

      <section class="ir-detail-hero">
        <div class="ir-detail-title-row">
          <div style="min-width:0;flex:1;">
            <p class="ir-eyebrow">TOPIK ${topic ? topic.num : ""} · BAB ${String(lesson.num).padStart(2, "0")} · GELOMBANG ${lesson.wave}</p>
            <h1 class="ir-detail-jp">${formatJp(lesson.titleJp)}</h1>
            ${store.showRomaji ? `<div class="ir-lesson-romaji">${esc(lesson.titleRomaji)}</div>` : ""}
            <div style="font-size:14.5px;font-weight:700;margin-top:4px;">${esc(lesson.titleId)}</div>
            <p class="ir-hero-lead" style="margin:6px 0 0;">${esc(lesson.themeId)}</p>
            ${lesson.highlightBadge ? `<div style="margin-top:8px;"><span class="ir-badge ir-badge-warn">${esc(lesson.highlightBadge)}</span></div>` : ""}
          </div>
          <button type="button" class="ir-btn-audio" data-speak="${esc(lesson.titleJp)}" title="Dengar judul bab">🔊 Judul Bab</button>
        </div>
      </section>

      <nav class="ir-tabs" role="tablist" aria-label="Bagian Bab ${lesson.num}">
        ${TAB_META.map((t) => `
          <button type="button" role="tab" aria-selected="${ui.tab === t.id ? "true" : "false"}" class="ir-tab ${ui.tab === t.id ? "is-active" : ""}" data-tab="${t.id}">${esc(t.label)}</button>
        `).join("")}
      </nav>

      <div id="irTabContent">${renderLessonTabBody(lesson, data)}</div>

      <div class="ir-lesson-nav">
        ${prev ? `<a class="ir-btn" href="#/bab/${prev}/${ui.tab}">← Bab ${prev}</a>` : `<span></span>`}
        ${next ? `<a class="ir-btn ir-btn-primary" href="#/bab/${next}/${ui.tab}">Bab ${next} →</a>` : `<a class="ir-btn ir-btn-primary" href="#/">Selesai · Peta 9 Topik →</a>`}
      </div>
    `;

    root.querySelectorAll("[data-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextTab = btn.dataset.tab || "cando";
        window.location.hash = `#/bab/${lesson.num}/${nextTab}`;
      });
    });

    root.querySelectorAll("[data-jump-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        window.location.hash = `#/bab/${lesson.num}/${btn.dataset.jumpTab || "cando"}`;
      });
    });

    root.querySelectorAll("[data-cando-lvl]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const no = String(btn.dataset.candoNo || "");
        const lvl = Number(btn.dataset.candoLvl);
        if (!no) return;
        const prevLvl = getCandoLevel(store, no);
        setCandoLevel(store, no, lvl);
        if (lvl >= 3 && prevLvl < 3) {
          appendCandoLog(store, {
            at: Date.now(),
            type: "claim",
            candoNo: no,
            label: `Klaim ☆☆☆ Mandiri Can-do ${no}`,
            detail: "Klaim bintang manual"
          });
          evaluateCandoAchievements(store, META);
        }
        ui.candoResetArmNo = "";
        saveStore();
        renderLessonView();
      });
    });

    root.querySelectorAll("[data-cando-test]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const no = String(btn.dataset.candoTest || "");
        if (!no || !getCandoTestData(no)) return;
        stopSpeech();
        const nextHash = `#/uji/${no}`;
        if (window.location.hash === nextHash) {
          startCandoTest(no);
          ui.view = "cando-test";
          renderCurrentView();
        } else {
          window.location.hash = nextHash;
        }
      });
    });

    root.querySelectorAll("[data-reset-cando-verified]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const no = String(btn.dataset.resetCandoVerified || "");
        if (!no) return;
        if (ui.candoResetArmNo !== no) {
          ui.candoResetArmNo = no;
          renderLessonView();
          return;
        }
        const removed = resetCandoVerified(store, no);
        if (removed) {
          appendCandoLog(store, {
            at: Date.now(),
            type: "reset_verified",
            candoNo: no,
            label: `Reset status Teruji Can-do ${no}`,
            detail: "Klaim bintang & prestasi tetap tersimpan"
          });
        }
        ui.candoResetArmNo = "";
        saveStore();
        renderLessonView();
      });
    });

    root.querySelectorAll("[data-cancel-reset-cando]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ui.candoResetArmNo = "";
        renderLessonView();
      });
    });

    const resetLessonVerifiedBtn = document.getElementById("btnResetLessonVerified");
    if (resetLessonVerifiedBtn) {
      resetLessonVerifiedBtn.addEventListener("click", () => {
        const lessonNumNow = Number(lesson.num);
        if (Number(ui.candoResetArmLesson) !== lessonNumNow) {
          ui.candoResetArmLesson = lessonNumNow;
          ui.candoResetArmNo = "";
          renderLessonView();
          return;
        }
        const removed = resetLessonVerified(store, lessonNumNow, META);
        if (removed > 0) {
          appendCandoLog(store, {
            at: Date.now(),
            type: "reset_verified",
            label: `Reset status Teruji Bab ${lessonNumNow}`,
            detail: `${removed} Can-do · klaim bintang tetap`
          });
        }
        ui.candoResetArmLesson = 0;
        saveStore();
        renderLessonView();
      });
    }
    const cancelLessonVerifiedBtn = document.getElementById("btnCancelLessonVerified");
    if (cancelLessonVerifiedBtn) {
      cancelLessonVerifiedBtn.addEventListener("click", () => {
        ui.candoResetArmLesson = 0;
        renderLessonView();
      });
    }

    root.querySelectorAll("[data-play-dialog]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const dKey = btn.dataset.playDialog;
        const di = Number(btn.dataset.dialogIndex);
        const dialogObj = data && Array.isArray(data.dialogs) ? data.dialogs[di] : null;
        if (!dialogObj) return;
        playDialogSequence(dKey, dialogObj.lines || [], btn);
      });
    });

    root.querySelectorAll("[data-toggle-listen]").forEach((btn) => {
      btn.addEventListener("click", () => {
        stopSpeech();
        const dKey = btn.dataset.toggleListen;
        const ds = getDialogState(dKey);
        ds.hideScript = !ds.hideScript;
        if (!ds.hideScript) ds.revealedLines = {};
        renderLessonView();
      });
    });

    root.querySelectorAll("[data-reveal-line]").forEach((btn) => {
      btn.addEventListener("click", () => {
        stopSpeech();
        const dKey = btn.dataset.revealLine;
        const li = Number(btn.dataset.lineIdx);
        const ds = getDialogState(dKey);
        ds.revealedLines[li] = true;
        renderLessonView();
      });
    });

    root.querySelectorAll("[data-roleplay-select]").forEach((sel) => {
      sel.addEventListener("change", () => {
        stopSpeech();
        const dKey = sel.dataset.roleplaySelect;
        const ds = getDialogState(dKey);
        ds.skipSpeaker = sel.value || "";
        renderLessonView();
      });
    });

    root.querySelectorAll("[data-speak]").forEach((btn) => {
      btn.addEventListener("click", () => {
        speakJp(
          btn.dataset.speak,
          btn,
          Number(btn.dataset.speakerIdx) || 0,
          btn.dataset.speakGender || "",
          btn.dataset.speakSlot
        );
      });
    });

    const lessonEmojiBtn = document.getElementById("btnLessonToggleEmoji");
    if (lessonEmojiBtn) {
      lessonEmojiBtn.addEventListener("click", () => {
        store.showEmoji = !store.showEmoji;
        saveStore();
        renderLessonView();
      });
    }

    const vocabEmojiBtn = document.getElementById("btnVocabToggleEmoji");
    if (vocabEmojiBtn) {
      vocabEmojiBtn.addEventListener("click", () => {
        store.showEmoji = !store.showEmoji;
        saveStore();
        renderLessonView();
      });
    }

    root.querySelectorAll("[data-vocab-view]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ui.vocab.viewMode = btn.dataset.vocabView === "table" ? "table" : "cards";
        renderLessonView();
      });
    });

    root.querySelectorAll("[data-vocab-kind]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextKind = btn.dataset.vocabKind;
        ui.vocab.kindFilter = nextKind === "statement" || nextKind === "word" ? nextKind : "all";
        renderLessonView();
      });
    });

    const vocabSearchEl = document.getElementById("irVocabSearch");
    if (vocabSearchEl) {
      vocabSearchEl.addEventListener("input", () => {
        ui.vocab.search = vocabSearchEl.value;
        const pos = vocabSearchEl.selectionStart;
        renderLessonView();
        const nextEl = document.getElementById("irVocabSearch");
        if (nextEl) {
          nextEl.focus();
          try { nextEl.setSelectionRange(pos, pos); } catch {}
        }
      });
    }

    root.querySelectorAll("[data-master-vocab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.masterVocab;
        if (!key) return;
        const list = getMasteredArray("vocab");
        const idx = list.indexOf(key);
        if (idx >= 0) list.splice(idx, 1);
        else list.push(key);
        saveStore();
        renderLessonView();
      });
    });

    root.querySelectorAll("[data-master-card]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.masterCard;
        const idx = store.cardMastered.indexOf(key);
        if (idx >= 0) store.cardMastered.splice(idx, 1);
        else store.cardMastered.push(key);
        saveStore();
        renderLessonView();
      });
    });

    root.querySelectorAll("[data-lesson-quiz-size]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (!data || !Array.isArray(data.quiz)) return;
        const nextSize = Number(btn.dataset.lessonQuizSize) === 20 ? 20 : 10;
        if (ui.lessonQuizSize === nextSize && ui.quizState[lesson.num] && ui.quizState[lesson.num].size === nextSize) return;
        stopSpeech();
        ui.lessonQuizSize = nextSize;
        delete ui.quizState[lesson.num];
        ensureLessonQuizState(lesson.num, data.quiz, nextSize);
        renderLessonView();
      });
    });

    root.querySelectorAll("[data-quiz-opt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qi = Number(btn.dataset.quizQ);
        const oi = Number(btn.dataset.quizOpt);
        const cur = ui.quizState[lesson.num];
        if (!cur || cur.submitted) return;
        cur.answers[qi] = oi;
        renderLessonView();
      });
    });

    const submitQuiz = document.getElementById("btnSubmitQuiz");
    if (submitQuiz && data && Array.isArray(data.quiz)) {
      submitQuiz.addEventListener("click", () => {
        const cur = ensureLessonQuizState(lesson.num, data.quiz, ui.lessonQuizSize);
        cur.submitted = true;
        const deck = cur.deck;
        const total = deck.length;
        let correct = 0;
        deck.forEach((q, i) => {
          const isOk = cur.answers[i] === q.answer;
          if (isOk) correct += 1;
          const origIdx = Number.isInteger(q.origIdx) ? q.origIdx : i;
          recordAttempt(store, "quiz", `b${lesson.num}-q${origIdx}`, isOk);
        });
        const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
        recordSessionHistory(store, {
          kind: "quiz",
          label: `Kuis Bab ${lesson.num}`,
          correct,
          total,
          pct
        });
        const prevBest = store.quizScores[String(lesson.num)];
        if (!prevBest || pct >= Number(prevBest.bestPct || 0)) {
          store.quizScores[String(lesson.num)] = { correct, total, bestPct: pct };
        }
        const unlocked = evaluateCandoAchievements(store, META);
        cur.unlocked = Array.isArray(unlocked) ? unlocked : [];
        saveStore();
        renderLessonView();
      });
    }

    const retryQuiz = document.getElementById("btnRetryQuiz");
    if (retryQuiz && data && Array.isArray(data.quiz)) {
      retryQuiz.addEventListener("click", () => {
        stopSpeech();
        delete ui.quizState[lesson.num];
        ensureLessonQuizState(lesson.num, data.quiz, ui.lessonQuizSize);
        renderLessonView();
      });
    }
  }

  /* =========================================================================
   * Shared Pool Helpers (Shuffle, Phrases, Quiz)
   * ========================================================================= */
  function shuffleList(arr) {
    if (typeof S.shuffleCopy === "function") return S.shuffleCopy(arr);
    const out = Array.isArray(arr) ? arr.slice() : [];
    for (let i = out.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = out[i];
      out[i] = out[j];
      out[j] = tmp;
    }
    return out;
  }

  function getLessonNumsForWave(wave) {
    const lessons = (META.lessons || []).slice().sort((a, b) => Number(a.num) - Number(b.num));
    if (wave === "all" || wave === "wrong") return lessons.map((l) => Number(l.num));
    if (/^bab-(\d+)$/.test(String(wave))) {
      const num = Number(String(wave).slice(4));
      return Number.isFinite(num) ? [num] : [];
    }
    return lessons.filter((l) => String(l.wave) === String(wave)).map((l) => Number(l.num));
  }

  function getDrillPool(wave) {
    const nums = getLessonNumsForWave(wave);
    const wrongSet = new Set(store.wrongDrillIds || []);
    const pool = [];
    nums.forEach((babNum) => {
      const d = LESSONS_DATA[babNum];
      if (!d || !Array.isArray(d.phrases)) return;
      d.phrases.forEach((p, phraseIdx) => {
        if (!p || !p.jp || !p.id) return;
        const itemId = `b${babNum}-p${phraseIdx}`;
        if (wave === "wrong" && !wrongSet.has(itemId)) return;
        pool.push({
          babNum,
          phraseIdx,
          itemId,
          jp: String(p.jp),
          romaji: String(p.romaji || ""),
          id: String(p.id),
          audio: String(p.audio || p.jp)
        });
      });
    });
    return pool;
  }

  function getQuizPool(wave) {
    const nums = getLessonNumsForWave(wave);
    const wrongSet = new Set(store.wrongQuizIds || []);
    const pool = [];
    nums.forEach((babNum) => {
      const d = LESSONS_DATA[babNum];
      if (!d || !Array.isArray(d.quiz)) return;
      d.quiz.forEach((q, quizIdx) => {
        if (!q || !Array.isArray(q.options) || q.options.length < 2) return;
        const itemId = `b${babNum}-q${quizIdx}`;
        if (wave === "wrong" && !wrongSet.has(itemId)) return;
        pool.push({
          babNum,
          quizIdx,
          itemId,
          prompt: String(q.prompt || ""),
          audio: String(q.audio || ""),
          options: q.options.slice(),
          optionRomajis: Array.isArray(q.optionRomajis) ? q.optionRomajis.slice() : [],
          answer: Number(q.answer),
          explain: String(q.explain || "")
        });
      });
    });
    return pool;
  }

  /* =========================================================================
   * View 3: Kotoba & Ucapan Studio (#/flashcards & #/flashcards/bab/<N>)
   * ========================================================================= */
  let lastFcSwipeAt = 0;

  function normalizeSelectedBabs(list) {
    if (!Array.isArray(list)) return [];
    const set = new Set();
    list.forEach((n) => {
      const num = Number(n);
      if (Number.isInteger(num) && num >= 1 && num <= ((META.lessons || []).length || 18)) {
        set.add(num);
      }
    });
    return Array.from(set).sort((a, b) => a - b);
  }

  function getSelectedBabsPool(selectedBabs) {
    const nums = normalizeSelectedBabs(selectedBabs);
    const pool = [];
    nums.forEach((babNum) => {
      const d = LESSONS_DATA[babNum];
      if (!d || !Array.isArray(d.phrases)) return;
      d.phrases.forEach((p, phraseIdx) => {
        if (!p || !p.jp || !p.id) return;
        pool.push({
          babNum,
          phraseIdx,
          itemId: `b${babNum}-p${phraseIdx}`,
          jp: String(p.jp),
          romaji: String(p.romaji || ""),
          id: String(p.id),
          audio: String(p.audio || p.jp)
        });
      });
    });
    return pool;
  }

  function getSelectedBabsVocabPool(selectedBabs) {
    const nums = normalizeSelectedBabs(selectedBabs);
    const pool = [];
    nums.forEach((babNum) => {
      const groups = getLessonVocabGroups(babNum);
      groups.forEach((g, groupIdx) => {
        const items = Array.isArray(g && g.items) ? g.items : [];
        const groupName = String((g && g.group) || "");
        items.forEach((it, itemIdx) => {
          if (!it || !it.jp || !it.id) return;
          pool.push({
            babNum,
            groupIdx,
            itemIdx,
            group: groupName,
            itemId: `v${babNum}-${groupIdx}-${itemIdx}`,
            kind: it.kind === "statement" ? "statement" : "word",
            jp: String(it.jp),
            romaji: String(it.romaji || ""),
            id: String(it.id),
            audio: String(it.audio || it.jp),
            emoji: String(it.emoji || "📝")
          });
        });
      });
    });
    return pool;
  }

  function getFlashcardsBasePool(scope, selectedBabs, source) {
    const activeSource = source === "vocab" ? "vocab" : "phrases";
    const normBabs = normalizeSelectedBabs(selectedBabs);
    if (activeSource === "vocab") {
      const nums = normBabs.length > 0 ? normBabs : getLessonNumsForWave(scope || "all");
      return getSelectedBabsVocabPool(nums);
    }
    if (normBabs.length > 0) return getSelectedBabsPool(normBabs);
    return getDrillPool(scope || "all");
  }

  function _localKataToHira(s) {
    return String(s || "").replace(/[\u30a1-\u30f6]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) - 0x60));
  }

  function filterFlashcardsBySearch(items, query, dir) {
    const q = String(query || "").trim();
    if (!q) return items;
    const safeDir = dir === "jp-id" || dir === "id-jp" ? dir : "all";
    if (typeof window !== "undefined" && window.MNN_SHARED && typeof window.MNN_SHARED.searchGlobalKotoba === "function") {
      return window.MNN_SHARED.searchGlobalKotoba(items, q, { dir: safeDir, limit: 0 }).results;
    }
    const qLow = q.toLowerCase();
    const qHira = _localKataToHira(q).toLowerCase().replace(/\s+/g, "");
    return items.filter((it) => {
      const jpLow = String(it.jp || "").toLowerCase();
      const jpHira = _localKataToHira(it.jp || "").toLowerCase().replace(/\s+/g, "");
      const romLow = String(it.romaji || "").toLowerCase();
      const idLow = String(it.id || "").toLowerCase();
      const hitJp = jpLow.includes(qLow) || jpHira.includes(qHira) || romLow.includes(qLow);
      const hitId = idLow.includes(qLow);
      if (safeDir === "jp-id") return hitJp;
      if (safeDir === "id-jp") return hitId;
      return hitJp || hitId;
    });
  }

  function buildFlashcardDeck(scope, status, selectedBabs, source, vocabKind) {
    const activeSource = source === "vocab" ? "vocab" : "phrases";
    const safeKind = vocabKind === "statement" || vocabKind === "word" ? vocabKind : "all";
    let rawPool = getFlashcardsBasePool(scope, selectedBabs, activeSource);
    if (activeSource === "vocab" && safeKind !== "all") {
      rawPool = rawPool.filter((it) => it.kind === safeKind);
    }
    const masteredSet = new Set(getMasteredArray(activeSource));
    return status === "todo"
      ? rawPool.filter((it) => !masteredSet.has(it.itemId))
      : rawPool;
  }

  function resetFlashcards(scope, status, shouldShuffle, nextSelectedBabs, nextSource, nextVocabKind) {
    const safeSource = nextSource === "vocab" || nextSource === "phrases"
      ? nextSource
      : (ui.flashcards.source === "vocab" ? "vocab" : "phrases");
    const safeKind = nextVocabKind === "all" || nextVocabKind === "statement" || nextVocabKind === "word"
      ? nextVocabKind
      : (ui.flashcards.vocabKind === "statement" || ui.flashcards.vocabKind === "word" ? ui.flashcards.vocabKind : "all");
    const safeScope = scope || "all";
    const safeStatus = status === "todo" ? "todo" : "all";
    let babs;
    if (Array.isArray(nextSelectedBabs)) {
      babs = normalizeSelectedBabs(nextSelectedBabs);
    } else if (/^bab-(\d+)$/.test(safeScope)) {
      babs = normalizeSelectedBabs([Number(safeScope.slice(4))]);
    } else {
      babs = [];
    }
    const deck = buildFlashcardDeck(safeScope, safeStatus, babs, safeSource, safeKind);
    ui.flashcards.source = safeSource;
    ui.flashcards.vocabKind = safeKind;
    ui.flashcards.scope = safeScope;
    ui.flashcards.selectedBabs = babs;
    ui.flashcards.status = safeStatus;
    ui.flashcards.gridFlipped = {};
    ui.flashcards.deck = shouldShuffle ? shuffleList(deck) : deck;
    ui.flashcards.index = 0;
    ui.flashcards.flipped = false;
  }

  function getFlashcardScopeLabel(fc) {
    const babs = normalizeSelectedBabs(fc.selectedBabs);
    if (babs.length === 1) return `Bab ${babs[0]}`;
    if (babs.length > 1) return `${babs.length} Bab Dipilih`;
    if (fc.scope === "1") return "Bab 1–6";
    if (fc.scope === "2") return "Bab 7–12";
    if (fc.scope === "3") return "Bab 13–18";
    return "Semua 18 Bab";
  }

  function maybeAutoPlayFlashcardAudio(item) {
    if (!store.autoAudio || ui.flashcards.viewMode !== "card" || !item) return;
    if (window.speechSynthesis) {
      speakJp(item.audio || item.jp, null, 0);
    }
  }

  function flipFlashcard() {
    if (!ui.flashcards.deck.length || ui.flashcards.viewMode !== "card") return;
    ui.flashcards.flipped = !ui.flashcards.flipped;
    const cardEl = document.getElementById("irFlashcardInner");
    if (cardEl) {
      cardEl.classList.toggle("is-flipped", ui.flashcards.flipped);
    } else {
      renderFlashcardsView();
    }
  }

  function moveFlashcard(delta) {
    const len = ui.flashcards.deck.length;
    if (!len) return;
    stopSpeech();
    ui.flashcards.index = (ui.flashcards.index + delta + len) % len;
    ui.flashcards.flipped = false;
    renderFlashcardsView();
    maybeAutoPlayFlashcardAudio(ui.flashcards.deck[ui.flashcards.index]);
  }

  function toggleCardMasteredInStudio(itemId) {
    const masteredArr = getMasteredArray(ui.flashcards.source);
    const idx = masteredArr.indexOf(itemId);
    if (idx >= 0) {
      masteredArr.splice(idx, 1);
      saveStore();
    } else {
      masteredArr.push(itemId);
      saveStore();
      if (ui.flashcards.status === "todo") {
        const deckIdx = ui.flashcards.deck.findIndex((it) => it.itemId === itemId);
        if (deckIdx >= 0) {
          ui.flashcards.deck.splice(deckIdx, 1);
          if (ui.flashcards.index >= ui.flashcards.deck.length) {
            ui.flashcards.index = 0;
          }
          ui.flashcards.flipped = false;
        }
      }
    }
    renderFlashcardsView();
  }

  function renderFlashcardsView() {
    const root = document.getElementById("irodoriRoot");
    if (!root) return;
    const fc = ui.flashcards;
    const activeSource = fc.source === "vocab" ? "vocab" : "phrases";
    const isVocab = activeSource === "vocab";
    const unitLabel = isVocab ? "kata" : "frasa";
    const backTab = isVocab ? "vocab" : "dialog";
    const masteredArr = getMasteredArray(activeSource);
    const totalPhrasesCount = getTotalPhrasesCount();
    const totalVocabCount = getTotalVocabCount();
    const normBabs = normalizeSelectedBabs(fc.selectedBabs);
    const basePool = getFlashcardsBasePool(fc.scope, normBabs, activeSource);
    const activeVocabKind = isVocab && (fc.vocabKind === "statement" || fc.vocabKind === "word") ? fc.vocabKind : "all";
    const vocabStmtCount = isVocab ? basePool.filter((it) => it.kind === "statement").length : 0;
    const vocabWordCount = isVocab ? basePool.filter((it) => it.kind === "word").length : 0;
    const allPool = isVocab && activeVocabKind !== "all"
      ? basePool.filter((it) => it.kind === activeVocabKind)
      : basePool;
    const masteredInScope = allPool.filter((it) => masteredArr.includes(it.itemId)).length;
    const lessonsList = (META.lessons || []).slice().sort((a, b) => Number(a.num) - Number(b.num));
    const current = fc.deck[fc.index] || null;
    const singleBabNum = normBabs.length === 1 ? normBabs[0] : (/^bab-(\d+)$/.test(fc.scope) ? Number(fc.scope.slice(4)) : 0);
    const emojiSizeCls = store.emojiSize === "md" ? "is-md" : "is-lg";
    const filteredList = (fc.viewMode === "grid" || fc.viewMode === "table")
      ? filterFlashcardsBySearch(fc.deck, fc.search, fc.searchDir || "all")
      : fc.deck;

    const waveChips = [
      ["all", "Semua 18"],
      ["1", "Bab 1–6"],
      ["2", "Bab 7–12"],
      ["3", "Bab 13–18"]
    ];

    const viewChips = [
      ["card", "🃏 Kartu Gede"],
      ["grid", "🗂️ Grid Kartu"],
      ["table", "📋 Tabel Hafalan"]
    ];

    let bodyHtml = "";
    if (!fc.deck.length) {
      const hasEmptyKind = isVocab && activeVocabKind !== "all" && allPool.length === 0;
      bodyHtml = `
        <div class="ir-panel ir-placeholder">
          <div class="ir-placeholder-icon" aria-hidden="true">${hasEmptyKind ? "📭" : "🎉"}</div>
          <h3>${hasEmptyKind ? `Tidak ada ${activeVocabKind === "statement" ? "ungkapan" : "kata"} di cakupan ini` : (fc.status === "todo" ? `Semua ${unitLabel} di filter ini sudah hafal!` : `Belum ada kartu ${unitLabel} di filter ini`)}</h3>
          <p>${hasEmptyKind ? "Coba pilih \"Semua\" jenis atau tambahkan bab lain." : (fc.status === "todo" ? "Luar biasa! Ubah status ke \"Semua\" untuk meninjau ulang kartu." : "Pilih gelombang atau bab lain.")}</p>
          ${hasEmptyKind ? `<button type="button" class="ir-btn ir-btn-primary" id="btnFcShowAllKind">Tampilkan Semua Jenis</button>` : (fc.status === "todo" ? `<button type="button" class="ir-btn ir-btn-primary" id="btnFcShowAll">Tampilkan Semua Kartu</button>` : "")}
        </div>
      `;
    } else if (fc.viewMode === "card" && current) {
      const isMastered = masteredArr.includes(current.itemId);
      const isIdFront = fc.front === "id2jp";
      const emojiHtml = store.showEmoji
        ? `<div class="ir-fc-emoji ${emojiSizeCls}" aria-hidden="true">${esc(getStudioItemEmoji(current))}</div>`
        : "";
      const frontContent = isIdFront
        ? `${emojiHtml}
           <div class="ir-fc-eyebrow">${isVocab && current.group ? `${esc(current.group.toUpperCase())} · ` : ""}ARTI INDONESIA</div>
           <div class="ir-fc-meaning">${esc(current.id)}</div>
           <div class="ir-fc-hint">Ketuk / geser kiri–kanan · tekan Space untuk balik</div>`
        : `${emojiHtml}
           <div class="ir-fc-eyebrow">${isVocab && current.group ? `${esc(current.group.toUpperCase())} · ` : ""}BAHASA JEPANG (KANA)</div>
           <div class="ir-fc-jp">${formatJp(current.jp)}</div>
           ${store.showRomaji && current.romaji ? `<div class="ir-fc-romaji">${esc(current.romaji)}</div>` : ""}
           <div class="ir-fc-hint">Ketuk / geser kiri–kanan · tekan Space untuk balik</div>`;
      const backContent = isIdFront
        ? `${emojiHtml}
           <div class="ir-fc-eyebrow">${isVocab && current.group ? `${esc(current.group.toUpperCase())} · ` : ""}BAHASA JEPANG (KANA)</div>
           <div class="ir-fc-jp">${formatJp(current.jp)}</div>
           ${store.showRomaji && current.romaji ? `<div class="ir-fc-romaji">${esc(current.romaji)}</div>` : ""}
           <div class="ir-fc-sub">${esc(current.id)}</div>`
        : `${emojiHtml}
           <div class="ir-fc-eyebrow">${isVocab && current.group ? `${esc(current.group.toUpperCase())} · ` : ""}ARTI INDONESIA</div>
           <div class="ir-fc-meaning">${esc(current.id)}</div>
           <div class="ir-fc-sub">${formatJp(current.jp)}</div>`;

      bodyHtml = `
        <div class="ir-fc-meta-row">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span class="ir-badge ir-badge-accent">KARTU ${fc.index + 1} / ${fc.deck.length}</span>
            <a class="ir-badge ir-badge-link" href="#/bab/${current.babNum}/${backTab}">Bab ${String(current.babNum).padStart(2, "0")}</a>
            ${isVocab && current.group ? `<span class="ir-badge">${esc(current.group)}</span>` : ""}
            ${isVocab && current.kind ? `<span class="ir-badge ${current.kind === "statement" ? "ir-badge-accent" : ""}">${current.kind === "statement" ? "💬 Ungkapan" : "📖 Kata"}</span>` : ""}
            ${isMastered ? `<span class="ir-badge ir-badge-ok">✓ Hafal</span>` : `<span class="ir-badge">Belum hafal</span>`}
          </div>
          <span class="ir-badge ir-badge-ok">Hafal di cakupan ini: ${masteredInScope}/${allPool.length}</span>
        </div>

        <div class="ir-fc-scene">
          <div class="ir-fc-card ${fc.flipped ? "is-flipped" : ""}" id="irFlashcardInner" role="button" tabindex="0" aria-label="Balik kartu flashcard">
            <div class="ir-fc-face ir-fc-front">${frontContent}</div>
            <div class="ir-fc-face ir-fc-back">${backContent}</div>
          </div>
        </div>

        <div class="ir-fc-controls">
          <button type="button" class="ir-btn ir-btn-primary" data-speak="${esc(current.audio || current.jp)}" data-idle-label="🔊 Dengar">🔊 Dengar</button>
          <button type="button" class="ir-btn" id="btnFcFlip">🔄 Balik Kartu</button>
          <button type="button" class="ir-btn ${isMastered ? "ir-btn-ok" : "ir-btn-accent"}" id="btnFcMaster">${isMastered ? "✓ Sudah Hafal" : "✓ Hafal"}</button>
          <button type="button" class="ir-btn ir-btn-ghost" id="btnFcLater">↻ Ulangi Nanti</button>
        </div>

        <div class="ir-fc-nav">
          <button type="button" class="ir-btn" id="btnFcPrev" ${fc.deck.length <= 1 ? "disabled" : ""}>← Sebelumnya</button>
          <span class="ir-fc-kbd-hint">Pintasan: <code>Space</code> balik · <code>←</code>/<code>→</code> pindah · Geser layar di HP</span>
          <button type="button" class="ir-btn ir-btn-primary" id="btnFcNext" ${fc.deck.length <= 1 ? "disabled" : ""}>Berikutnya →</button>
        </div>
      `;
    } else if (fc.viewMode === "grid") {
      const isIdFront = fc.front === "id2jp";
      bodyHtml = `
        <div class="ir-fc-search-row">
          <input type="search" class="ir-search" id="irFcSearch" value="${esc(fc.search)}" placeholder="Cari ${unitLabel} kana, romaji, atau arti…" aria-label="Cari ${unitLabel} di Grid Kartu">
          <div class="ir-chip-group" role="group" aria-label="Arah pencarian">
            <button type="button" class="ir-chip ${(fc.searchDir || "all") === "all" ? "is-active" : ""}" data-fc-sdir="all">Semua</button>
            <button type="button" class="ir-chip ${fc.searchDir === "jp-id" ? "is-active" : ""}" data-fc-sdir="jp-id">JP → ID</button>
            <button type="button" class="ir-chip ${fc.searchDir === "id-jp" ? "is-active" : ""}" data-fc-sdir="id-jp">ID → JP</button>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
            <span class="ir-badge ir-badge-accent">Menampilkan ${filteredList.length} / ${fc.deck.length} kartu</span>
            <span class="ir-badge ir-badge-ok">Hafal: ${masteredInScope}/${allPool.length}</span>
          </div>
        </div>
        ${filteredList.length ? `
          <div class="ir-fc-grid">
            ${filteredList.map((it) => {
              const isMastered = masteredArr.includes(it.itemId);
              const isFlipped = Boolean(fc.gridFlipped && fc.gridFlipped[it.itemId]);
              const emojiHtml = store.showEmoji
                ? `<div class="ir-fc-emoji ir-fc-grid-emoji ${emojiSizeCls}" aria-hidden="true">${esc(getStudioItemEmoji(it))}</div>`
                : "";
              const frontHtml = isIdFront
                ? `${emojiHtml}
                   <div class="ir-fc-eyebrow">BAB ${String(it.babNum).padStart(2, "0")} · ${isVocab && it.group ? esc(it.group.toUpperCase()) : "ARTI"}</div>
                   <div class="ir-fc-grid-meaning">${esc(it.id)}</div>`
                : `${emojiHtml}
                   <div class="ir-fc-eyebrow">BAB ${String(it.babNum).padStart(2, "0")} · ${isVocab && it.group ? esc(it.group.toUpperCase()) : "KANA"}</div>
                   <div class="ir-fc-grid-jp">${formatJp(it.jp)}</div>
                   ${store.showRomaji && it.romaji ? `<div class="ir-fc-grid-romaji">${esc(it.romaji)}</div>` : ""}`;
              const backHtml = isIdFront
                ? `${emojiHtml}
                   <div class="ir-fc-grid-jp">${formatJp(it.jp)}</div>
                   ${store.showRomaji && it.romaji ? `<div class="ir-fc-grid-romaji">${esc(it.romaji)}</div>` : ""}
                   <div style="font-size:12px;color:var(--ir-ink-muted);">${esc(it.id)}</div>`
                : `${emojiHtml}
                   <div class="ir-fc-grid-meaning">${esc(it.id)}</div>
                   <div class="ir-fc-grid-jp" style="font-size:14px;">${formatJp(it.jp)}</div>`;
              return `
                <div class="ir-fc-grid-item ${isMastered ? "is-mastered" : ""}">
                  <div class="ir-fc-grid-scene">
                    <div class="ir-fc-grid-card ${isFlipped ? "is-flipped" : ""}" data-fc-grid-flip="${esc(it.itemId)}" role="button" tabindex="0" aria-label="Balik kartu ${esc(it.id)}">
                      <div class="ir-fc-grid-face ir-fc-grid-front">${frontHtml}</div>
                      <div class="ir-fc-grid-face ir-fc-grid-back">${backHtml}</div>
                    </div>
                  </div>
                  <div class="ir-fc-grid-foot">
                    <button type="button" class="ir-btn-audio" data-speak="${esc(it.audio || it.jp)}" title="Dengar ${unitLabel}">🔊</button>
                    ${isVocab && it.kind ? `<span class="ir-badge ${it.kind === "statement" ? "ir-badge-accent" : ""}">${it.kind === "statement" ? "Ungkapan" : "Kata"}</span>` : ""}
                    <button type="button" class="ir-chip ${isMastered ? "is-active" : ""}" data-fc-master-id="${esc(it.itemId)}">${isMastered ? "✓ Hafal" : "Hafal"}</button>
                  </div>
                </div>
              `;
            }).join("")}
          </div>
        ` : `
          <div class="ir-panel ir-placeholder">
            <p style="margin:0;">Tidak ada ${unitLabel} yang cocok dengan kata kunci <strong>${esc(fc.search)}</strong>.</p>
          </div>
        `}
      `;
    } else if (fc.viewMode === "table") {
      bodyHtml = `
        <div class="ir-fc-search-row">
          <input type="search" class="ir-search" id="irFcSearch" value="${esc(fc.search)}" placeholder="Cari ${unitLabel} kana, romaji, atau arti…" aria-label="Cari ${unitLabel} di Tabel Hafalan">
          <div class="ir-chip-group" role="group" aria-label="Arah pencarian">
            <button type="button" class="ir-chip ${(fc.searchDir || "all") === "all" ? "is-active" : ""}" data-fc-sdir="all">Semua</button>
            <button type="button" class="ir-chip ${fc.searchDir === "jp-id" ? "is-active" : ""}" data-fc-sdir="jp-id">JP → ID</button>
            <button type="button" class="ir-chip ${fc.searchDir === "id-jp" ? "is-active" : ""}" data-fc-sdir="id-jp">ID → JP</button>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
            <span class="ir-badge ir-badge-accent">Menampilkan ${filteredList.length} / ${fc.deck.length} ${unitLabel}</span>
            <span class="ir-badge ir-badge-ok">Hafal: ${masteredInScope}/${allPool.length}</span>
          </div>
        </div>
        ${filteredList.length ? `
          <div class="ir-fc-table-wrap">
            <table class="ir-fc-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Bab</th>
                  ${isVocab ? `<th>Jenis</th>` : ""}
                  ${isVocab ? `<th>Kelompok</th>` : ""}
                  ${store.showEmoji ? `<th>Emoji</th>` : ""}
                  <th>Bahasa Jepang (Kana)</th>
                  ${store.showRomaji ? `<th>Romaji</th>` : ""}
                  <th>Arti Indonesia</th>
                  <th>Audio</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                ${filteredList.map((it, idx) => {
                  const isMastered = masteredArr.includes(it.itemId);
                  return `
                    <tr class="ir-fc-table-row ${isMastered ? "is-mastered" : ""}">
                      <td>${idx + 1}</td>
                      <td><a class="ir-badge ir-badge-link" href="#/bab/${it.babNum}/${backTab}">${String(it.babNum).padStart(2, "0")}</a></td>
                      ${isVocab ? `<td><span class="ir-badge ${it.kind === "statement" ? "ir-badge-accent" : ""}">${it.kind === "statement" ? "Ungkapan" : "Kata"}</span></td>` : ""}
                      ${isVocab ? `<td style="font-size:12px;color:var(--ir-ink-muted);">${esc(it.group || "")}</td>` : ""}
                      ${store.showEmoji ? `<td><span class="ir-table-emoji" aria-hidden="true">${esc(getStudioItemEmoji(it))}</span></td>` : ""}
                      <td class="ir-fc-table-jp">${formatJp(it.jp)}</td>
                      ${store.showRomaji ? `<td class="ir-fc-table-romaji">${esc(it.romaji)}</td>` : ""}
                      <td>${esc(it.id)}</td>
                      <td><button type="button" class="ir-btn-audio" data-speak="${esc(it.audio || it.jp)}" title="Dengar">🔊</button></td>
                      <td><button type="button" class="ir-chip ${isMastered ? "is-active" : ""}" data-fc-master-id="${esc(it.itemId)}">${isMastered ? "✓ Hafal" : "Hafal"}</button></td>
                    </tr>
                  `;
                }).join("")}
              </tbody>
            </table>
          </div>
        ` : `
          <div class="ir-panel ir-placeholder">
            <p style="margin:0;">Tidak ada ${unitLabel} yang cocok dengan kata kunci <strong>${esc(fc.search)}</strong>.</p>
          </div>
        `}
      `;
    }

    root.innerHTML = `
      ${renderAudioBannerHtml()}
      <div class="ir-breadcrumb">
        <a class="ir-btn ir-btn-ghost" href="#/">← Peta 9 Topik</a>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
          ${singleBabNum ? `<a class="ir-btn ir-btn-ghost" href="#/bab/${singleBabNum}/${backTab}">← Kembali ke Bab ${singleBabNum}</a>` : ""}
          <a class="ir-btn ir-btn-ghost" href="#/drill">🎧 Latihan Ketik</a>
        </div>
      </div>

      <section class="ir-detail-hero">
        <p class="ir-eyebrow">KOTOBA &amp; UCAPAN STUDIO · HAFALAN CEPAT KANA</p>
        <h1 class="ir-detail-jp" style="font-size:clamp(20px,3vw,25px);">🃏 Studio Frasa &amp; Kosakata</h1>
        <p class="ir-hero-lead" style="margin:4px 0 0;">
          Ganti sumber antara <strong>Frasa Kunci (${totalPhrasesCount})</strong> dan <strong>Kosakata Buku (${totalVocabCount})</strong>, pilih multi-bab bebas (misal Bab 1 + 10), dan gunakan tampilan <strong>Kartu Gede</strong>, <strong>Grid Kartu</strong>, atau <strong>Tabel Hafalan</strong>.
        </p>
      </section>

      <div class="ir-panel ir-drill-controls">
        <div class="ir-drill-control-row">
          <span class="ir-control-lbl">Sumber:</span>
          <div class="ir-fc-source-row" role="group" aria-label="Pilih Sumber Kartu">
            <button type="button" class="ir-chip ir-fc-source-chip ${!isVocab ? "is-active" : ""}" data-fc-source="phrases" aria-pressed="${!isVocab ? "true" : "false"}">💬 Frasa Kunci (${totalPhrasesCount})</button>
            <button type="button" class="ir-chip ir-fc-source-chip ${isVocab ? "is-active" : ""}" data-fc-source="vocab" aria-pressed="${isVocab ? "true" : "false"}">📚 Kosakata Buku (${totalVocabCount})</button>
          </div>
        </div>

        ${isVocab ? `
          <div class="ir-drill-control-row">
            <span class="ir-control-lbl">Jenis:</span>
            <div class="ir-chip-group" role="group" aria-label="Filter Jenis Kosakata">
              <button type="button" class="ir-chip ${activeVocabKind === "all" ? "is-active" : ""}" data-fc-vocab-kind="all" aria-pressed="${activeVocabKind === "all" ? "true" : "false"}">Semua (${basePool.length})</button>
              <button type="button" class="ir-chip ${activeVocabKind === "statement" ? "is-active" : ""}" data-fc-vocab-kind="statement" aria-pressed="${activeVocabKind === "statement" ? "true" : "false"}">💬 Ungkapan (${vocabStmtCount})</button>
              <button type="button" class="ir-chip ${activeVocabKind === "word" ? "is-active" : ""}" data-fc-vocab-kind="word" aria-pressed="${activeVocabKind === "word" ? "true" : "false"}">📖 Kata (${vocabWordCount})</button>
            </div>
          </div>
        ` : ""}

        <div class="ir-drill-control-row">
          <span class="ir-control-lbl">Cakupan:</span>
          <div class="ir-chip-group" role="group" aria-label="Filter Gelombang Flashcard">
            ${waveChips.map(([id, lbl]) => `
              <button type="button" class="ir-chip ${normBabs.length === 0 && fc.scope === id ? "is-active" : ""}" data-fc-scope="${id}">${esc(lbl)}</button>
            `).join("")}
            <button type="button" class="ir-chip ${fc.pickerOpen || normBabs.length > 0 ? "is-active" : ""}" id="btnFcTogglePicker" aria-expanded="${fc.pickerOpen ? "true" : "false"}">
              ${normBabs.length > 0 ? `🎯 Bab Dipilih (${normBabs.length})` : "🎯 Multi-Bab"}
            </button>
          </div>
          <span class="ir-badge ir-badge-accent">${esc(getFlashcardScopeLabel(fc))} · ${allPool.length} ${unitLabel}</span>
        </div>

        <div class="ir-fc-bab-picker" id="irFcBabPicker" ${fc.pickerOpen ? "" : "hidden"}>
          <div class="ir-fc-bab-picker-head">
            <span>Pilih satu atau beberapa bab sekaligus:</span>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button type="button" class="ir-chip" id="btnFcBabAll">Pilih Semua</button>
              <button type="button" class="ir-chip" id="btnFcBabReset">Reset</button>
            </div>
          </div>
          <div class="ir-fc-bab-pills" role="group" aria-label="Pilih Bab 1 sampai 18">
            ${lessonsList.map((l) => {
              const isPicked = normBabs.includes(Number(l.num));
              return `<button type="button" class="ir-bab-pill ${isPicked ? "is-active" : ""}" data-fc-bab-toggle="${l.num}" aria-pressed="${isPicked ? "true" : "false"}" title="Bab ${l.num}: ${esc(l.titleId)}">${l.num}</button>`;
            }).join("")}
          </div>
        </div>

        <div class="ir-drill-control-row">
          <span class="ir-control-lbl">Tampilan:</span>
          <div class="ir-chip-group" role="group" aria-label="Mode Tampilan Studio">
            ${viewChips.map(([id, lbl]) => `
              <button type="button" class="ir-chip ${fc.viewMode === id ? "is-active" : ""}" data-fc-view="${id}">${esc(lbl)}</button>
            `).join("")}
          </div>
        </div>

        <div class="ir-drill-control-row">
          <span class="ir-control-lbl">Status:</span>
          <div class="ir-chip-group" role="group" aria-label="Filter Status Hafal">
            <button type="button" class="ir-chip ${fc.status === "all" ? "is-active" : ""}" data-fc-status="all">Semua</button>
            <button type="button" class="ir-chip ${fc.status === "todo" ? "is-active" : ""}" data-fc-status="todo">Belum Hafal</button>
          </div>
          ${fc.viewMode !== "table" ? `
            <span class="ir-control-lbl">Depan:</span>
            <div class="ir-chip-group" role="group" aria-label="Arah Kartu">
              <button type="button" class="ir-chip ${fc.front === "id2jp" ? "is-active" : ""}" data-fc-front="id2jp">Arti → Kana</button>
              <button type="button" class="ir-chip ${fc.front === "jp2id" ? "is-active" : ""}" data-fc-front="jp2id">Kana → Arti</button>
            </div>
          ` : ""}
        </div>

        <div class="ir-drill-control-row">
          <span class="ir-control-lbl">Opsi:</span>
          <div class="ir-chip-group">
            <button type="button" class="ir-chip ${store.showEmoji ? "is-active" : ""}" id="btnFcEmoji" aria-pressed="${store.showEmoji ? "true" : "false"}">🎨 Emoji: ${store.showEmoji ? "ON" : "OFF"}</button>
            ${store.showEmoji ? `
              <button type="button" class="ir-chip ${store.emojiSize === "md" ? "is-active" : ""}" data-fc-emoji-size="md" aria-pressed="${store.emojiSize === "md" ? "true" : "false"}">M</button>
              <button type="button" class="ir-chip ${store.emojiSize === "lg" ? "is-active" : ""}" data-fc-emoji-size="lg" aria-pressed="${store.emojiSize === "lg" ? "true" : "false"}">L</button>
            ` : ""}
            <button type="button" class="ir-chip ${store.autoAudio ? "is-active" : ""}" id="btnFcAutoAudio" aria-pressed="${store.autoAudio ? "true" : "false"}">🔊 Auto-Audio: ${store.autoAudio ? "ON" : "OFF"}</button>
            <button type="button" class="ir-btn ir-btn-ghost ir-btn-sm" id="btnFcShuffle">🔀 Acak</button>
          </div>
        </div>
      </div>

      ${bodyHtml}
    `;

    root.querySelectorAll("[data-fc-source]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextSource = btn.dataset.fcSource === "vocab" ? "vocab" : "phrases";
        ui.flashcards.search = "";
        resetFlashcards(ui.flashcards.scope, ui.flashcards.status, false, ui.flashcards.selectedBabs, nextSource);
        renderFlashcardsView();
      });
    });

    root.querySelectorAll("[data-fc-vocab-kind]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextKind = btn.dataset.fcVocabKind === "statement" || btn.dataset.fcVocabKind === "word"
          ? btn.dataset.fcVocabKind
          : "all";
        resetFlashcards(ui.flashcards.scope, ui.flashcards.status, false, ui.flashcards.selectedBabs, "vocab", nextKind);
        renderFlashcardsView();
      });
    });

    const showAllKindBtn = document.getElementById("btnFcShowAllKind");
    if (showAllKindBtn) {
      showAllKindBtn.addEventListener("click", () => {
        resetFlashcards(ui.flashcards.scope, ui.flashcards.status, false, ui.flashcards.selectedBabs, "vocab", "all");
        renderFlashcardsView();
      });
    }

    root.querySelectorAll("[data-fc-scope]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextScope = btn.dataset.fcScope || "all";
        resetFlashcards(nextScope, ui.flashcards.status, false, []);
        if (/^#\/flashcards\/(?:vocab\/)?bab\//i.test(window.location.hash || "")) {
          window.location.hash = ui.flashcards.source === "vocab" ? "#/flashcards/vocab" : "#/flashcards";
        }
        renderFlashcardsView();
      });
    });

    const togglePickerBtn = document.getElementById("btnFcTogglePicker");
    if (togglePickerBtn) {
      togglePickerBtn.addEventListener("click", () => {
        ui.flashcards.pickerOpen = !ui.flashcards.pickerOpen;
        renderFlashcardsView();
      });
    }

    root.querySelectorAll("[data-fc-bab-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const num = Number(btn.dataset.fcBabToggle);
        if (!Number.isInteger(num)) return;
        const currentSet = new Set(normalizeSelectedBabs(ui.flashcards.selectedBabs));
        if (currentSet.has(num)) currentSet.delete(num);
        else currentSet.add(num);
        const nextBabs = Array.from(currentSet).sort((a, b) => a - b);
        const nextScope = nextBabs.length === 0 ? "all" : (nextBabs.length === 1 ? `bab-${nextBabs[0]}` : "custom");
        resetFlashcards(nextScope, ui.flashcards.status, false, nextBabs);
        renderFlashcardsView();
      });
    });

    const babAllBtn = document.getElementById("btnFcBabAll");
    if (babAllBtn) {
      babAllBtn.addEventListener("click", () => {
        const allNums = lessonsList.map((l) => Number(l.num));
        resetFlashcards("custom", ui.flashcards.status, false, allNums);
        renderFlashcardsView();
      });
    }

    const babResetBtn = document.getElementById("btnFcBabReset");
    if (babResetBtn) {
      babResetBtn.addEventListener("click", () => {
        resetFlashcards("all", ui.flashcards.status, false, []);
        if (/^#\/flashcards\/(?:vocab\/)?bab\//i.test(window.location.hash || "")) {
          window.location.hash = ui.flashcards.source === "vocab" ? "#/flashcards/vocab" : "#/flashcards";
        }
        renderFlashcardsView();
      });
    }

    root.querySelectorAll("[data-fc-view]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const mode = btn.dataset.fcView;
        ui.flashcards.viewMode = mode === "grid" || mode === "table" ? mode : "card";
        renderFlashcardsView();
      });
    });

    root.querySelectorAll("[data-fc-status]").forEach((btn) => {
      btn.addEventListener("click", () => {
        resetFlashcards(ui.flashcards.scope, btn.dataset.fcStatus || "all", false, ui.flashcards.selectedBabs);
        renderFlashcardsView();
      });
    });

    root.querySelectorAll("[data-fc-front]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ui.flashcards.front = btn.dataset.fcFront === "jp2id" ? "jp2id" : "id2jp";
        ui.flashcards.flipped = false;
        ui.flashcards.gridFlipped = {};
        renderFlashcardsView();
      });
    });

    const emojiBtn = document.getElementById("btnFcEmoji");
    if (emojiBtn) {
      emojiBtn.addEventListener("click", () => {
        store.showEmoji = !store.showEmoji;
        saveStore();
        renderFlashcardsView();
      });
    }

    root.querySelectorAll("[data-fc-emoji-size]").forEach((btn) => {
      btn.addEventListener("click", () => {
        store.emojiSize = btn.dataset.fcEmojiSize === "md" ? "md" : "lg";
        saveStore();
        renderFlashcardsView();
      });
    });

    const autoAudioBtn = document.getElementById("btnFcAutoAudio");
    if (autoAudioBtn) {
      autoAudioBtn.addEventListener("click", () => {
        store.autoAudio = !store.autoAudio;
        saveStore();
        renderFlashcardsView();
      });
    }

    const shuffleBtn = document.getElementById("btnFcShuffle");
    if (shuffleBtn) {
      shuffleBtn.addEventListener("click", () => {
        resetFlashcards(ui.flashcards.scope, ui.flashcards.status, true, ui.flashcards.selectedBabs);
        renderFlashcardsView();
      });
    }

    const showAllBtn = document.getElementById("btnFcShowAll");
    if (showAllBtn) {
      showAllBtn.addEventListener("click", () => {
        resetFlashcards(ui.flashcards.scope, "all", false, ui.flashcards.selectedBabs);
        renderFlashcardsView();
      });
    }

    const fcSearch = document.getElementById("irFcSearch");
    if (fcSearch) {
      fcSearch.addEventListener("input", () => {
        ui.flashcards.search = fcSearch.value;
        const pos = fcSearch.selectionStart;
        renderFlashcardsView();
        const nextEl = document.getElementById("irFcSearch");
        if (nextEl) {
          nextEl.focus();
          try { nextEl.setSelectionRange(pos, pos); } catch {}
        }
      });
    }
    root.querySelectorAll("[data-fc-sdir]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ui.flashcards.searchDir = btn.dataset.fcSdir === "jp-id" || btn.dataset.fcSdir === "id-jp" ? btn.dataset.fcSdir : "all";
        renderFlashcardsView();
      });
    });

    const cardEl = document.getElementById("irFlashcardInner");
    if (cardEl) {
      let touchStartX = 0;
      let touchStartY = 0;
      cardEl.addEventListener("touchstart", (ev) => {
        const t = ev.touches && ev.touches[0];
        if (!t) return;
        touchStartX = t.clientX;
        touchStartY = t.clientY;
      }, { passive: true });
      cardEl.addEventListener("touchend", (ev) => {
        const t = ev.changedTouches && ev.changedTouches[0];
        if (!t) return;
        const dx = t.clientX - touchStartX;
        const dy = t.clientY - touchStartY;
        if (Math.abs(dx) >= 48 && Math.abs(dx) > Math.abs(dy) * 1.2) {
          lastFcSwipeAt = Date.now();
          if (dx < 0) moveFlashcard(1);
          else moveFlashcard(-1);
        }
      }, { passive: true });
      cardEl.addEventListener("click", () => {
        if (Date.now() - lastFcSwipeAt < 400) return;
        flipFlashcard();
      });
      cardEl.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter") {
          ev.preventDefault();
          flipFlashcard();
        }
      });
    }

    root.querySelectorAll("[data-fc-grid-flip]").forEach((el) => {
      const doFlip = () => {
        const id = el.dataset.fcGridFlip;
        if (!id) return;
        if (!ui.flashcards.gridFlipped) ui.flashcards.gridFlipped = {};
        const next = !ui.flashcards.gridFlipped[id];
        ui.flashcards.gridFlipped[id] = next;
        el.classList.toggle("is-flipped", next);
      };
      el.addEventListener("click", doFlip);
      el.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          doFlip();
        }
      });
    });

    root.querySelectorAll("[data-fc-master-id]").forEach((btn) => {
      btn.addEventListener("click", (ev) => {
        ev.stopPropagation();
        const id = btn.dataset.fcMasterId;
        if (!id) return;
        toggleCardMasteredInStudio(id);
      });
    });

    const flipBtn = document.getElementById("btnFcFlip");
    if (flipBtn) flipBtn.addEventListener("click", () => flipFlashcard());

    const masterBtn = document.getElementById("btnFcMaster");
    if (masterBtn && current) {
      masterBtn.addEventListener("click", () => toggleCardMasteredInStudio(current.itemId));
    }

    const laterBtn = document.getElementById("btnFcLater");
    if (laterBtn && current && ui.flashcards.deck.length > 1) {
      laterBtn.addEventListener("click", () => {
        stopSpeech();
        const [moved] = ui.flashcards.deck.splice(ui.flashcards.index, 1);
        const insertAt = Math.min(ui.flashcards.deck.length, ui.flashcards.index + 3);
        ui.flashcards.deck.splice(insertAt, 0, moved);
        if (ui.flashcards.index >= ui.flashcards.deck.length) {
          ui.flashcards.index = 0;
        }
        ui.flashcards.flipped = false;
        renderFlashcardsView();
        maybeAutoPlayFlashcardAudio(ui.flashcards.deck[ui.flashcards.index]);
      });
    }

    const prevBtn = document.getElementById("btnFcPrev");
    if (prevBtn) prevBtn.addEventListener("click", () => moveFlashcard(-1));
    const nextBtn = document.getElementById("btnFcNext");
    if (nextBtn) nextBtn.addEventListener("click", () => moveFlashcard(1));

    root.querySelectorAll("[data-speak]").forEach((btn) => {
      btn.addEventListener("click", (ev) => {
        ev.stopPropagation();
        speakJp(btn.dataset.speak, btn, 0);
      });
    });
  }

  /* =========================================================================
   * View 4: Latihan Ketik & Listening Kana (#/drill)
   * ========================================================================= */
  const FALLBACK_ROMAJI_MAP = {
    kya: "きゃ", kyu: "きゅ", kyo: "きょ", sha: "しゃ", shu: "しゅ", sho: "しょ",
    cha: "ちゃ", chu: "ちゅ", cho: "ちょ", nya: "にゃ", nyu: "にゅ", nyo: "にょ",
    hya: "ひゃ", hyu: "ひゅ", hyo: "ひょ", mya: "みゃ", myu: "みゅ", myo: "みょ",
    rya: "りゃ", ryu: "りゅ", ryo: "りょ", gya: "ぎゃ", gyu: "ぎゅ", gyo: "ぎょ",
    bya: "びゃ", byu: "びゅ", byo: "びょ", pya: "ぴゃ", pyu: "ぴゅ", pyo: "ぴょ",
    ja: "じゃ", ju: "じゅ", jo: "じょ", jya: "じゃ", jyu: "じゅ", jyo: "じょ",
    shi: "し", chi: "ち", tsu: "つ", fu: "ふ", ji: "じ",
    ka: "か", ki: "き", ku: "く", ke: "け", ko: "こ",
    sa: "さ", si: "し", su: "す", se: "せ", so: "そ",
    ta: "た", ti: "ち", tu: "つ", te: "て", to: "と",
    na: "な", ni: "に", nu: "ぬ", ne: "ね", no: "の",
    ha: "は", hi: "ひ", hu: "ふ", he: "へ", ho: "ほ",
    ma: "ま", mi: "み", mu: "む", me: "め", mo: "も",
    ya: "や", yu: "ゆ", yo: "よ",
    ra: "ら", ri: "り", ru: "る", re: "れ", ro: "ろ",
    wa: "わ", wo: "を", nn: "ん",
    ga: "が", gi: "ぎ", gu: "ぐ", ge: "げ", go: "ご",
    za: "ざ", zi: "じ", zu: "ず", ze: "ぜ", zo: "ぞ",
    da: "だ", di: "ぢ", du: "づ", de: "で", do: "ど",
    ba: "ば", bi: "び", bu: "ぶ", be: "べ", bo: "ぼ",
    pa: "ぱ", pi: "ぴ", pu: "ぷ", pe: "ぺ", po: "ぽ",
    a: "あ", i: "い", u: "う", e: "え", o: "お", n: "ん"
  };
  const FALLBACK_ROMAJI_KEYS = Object.keys(FALLBACK_ROMAJI_MAP).sort((a, b) => b.length - a.length);

  function localRomajiToKana(raw) {
    const s = String(raw || "").toLowerCase();
    let out = "";
    let i = 0;
    while (i < s.length) {
      const rest = s.slice(i);
      if (rest.startsWith("n'")) { out += "ん"; i += 2; continue; }
      if (rest.startsWith("tch")) { out += "っ"; i += 1; continue; }
      if (s[i] === s[i + 1] && /[bcdfghjklmpqrstvwxyz]/.test(s[i]) && s[i] !== "n") {
        out += "っ";
        i += 1;
        continue;
      }
      let matched = false;
      for (let k = 0; k < FALLBACK_ROMAJI_KEYS.length; k += 1) {
        const key = FALLBACK_ROMAJI_KEYS[k];
        if (rest.startsWith(key)) {
          out += FALLBACK_ROMAJI_MAP[key];
          i += key.length;
          matched = true;
          break;
        }
      }
      if (!matched) {
        out += s[i];
        i += 1;
      }
    }
    return out;
  }

  function stripDrillPunct(str) {
    let s = String(str == null ? "" : str);
    if (typeof s.normalize === "function") s = s.normalize("NFKC");
    return s
      .toLowerCase()
      .replace(/[\s\u3000。、．，！？!?「」『』（）()・…〜～—\-'"‘’“”,.:;/\\~]+/g, "");
  }

  function localNormalizeKana(str) {
    const base = stripDrillPunct(str).replace(/[\u30a1-\u30f6]/g, (ch) =>
      String.fromCharCode(ch.charCodeAt(0) - 0x60)
    );
    let out = "";
    for (const ch of base) {
      if (ch === "ー" && out.length > 0) {
        const prev = out[out.length - 1];
        if ("あかさたなはまやらわがざだばぱぁゃゎ".includes(prev)) out += "あ";
        else if ("いきしちにひみりゐぎじぢびぴぃ".includes(prev)) out += "い";
        else if ("うくすつぬふむゆるぐずづぶぷぅゅゔ".includes(prev)) out += "う";
        else if ("えけせてねへめれゑげぜでべぺぇ".includes(prev)) out += "え";
        else if ("おこそとのほもよろをごぞどぼぽぉょ".includes(prev)) out += "お";
        else out += ch;
      } else {
        out += ch;
      }
    }
    return out;
  }

  function normalizeKanaForDrill(str) {
    const clean = stripDrillPunct(str);
    if (typeof S.normalizeKanaCompare === "function") {
      return stripDrillPunct(S.normalizeKanaCompare(clean));
    }
    return localNormalizeKana(clean);
  }

  function convertDrillInputToKana(raw) {
    const base = String(raw == null ? "" : raw);
    const norm = typeof base.normalize === "function" ? base.normalize("NFKC") : base;
    const fn = typeof S.romajiToKana === "function" ? S.romajiToKana : localRomajiToKana;
    return norm.replace(/[a-zA-Z']+/g, (run) => fn(run));
  }

  function normalizeRomajiLoose(str) {
    return stripDrillPunct(str)
      .replace(/ō/g, "ou")
      .replace(/ū/g, "uu")
      .replace(/ē/g, "ee")
      .replace(/ā/g, "aa")
      .replace(/ī/g, "ii");
  }

  function simulateLiveRomaji(raw) {
    const str = String(raw == null ? "" : raw);
    if (!str || typeof S.convertLiveRomajiInput !== "function") return str;
    let buf = "";
    for (let i = 0; i < str.length; i++) {
      buf = S.convertLiveRomajiInput(buf + str[i]);
    }
    return buf;
  }

  function isDrillAnswerCorrect(rawInput, item) {
    if (!item) return false;
    const rawClean = stripDrillPunct(rawInput);
    if (!rawClean) return false;

    const rawNormKana = normalizeKanaForDrill(rawClean);
    const convertedNormKana = normalizeKanaForDrill(convertDrillInputToKana(rawInput));

    const targetStrings = [toSpeechText(item.jp || "")];
    if (item.audio) targetStrings.push(toSpeechText(item.audio));

    for (let i = 0; i < targetStrings.length; i++) {
      const tRaw = stripDrillPunct(targetStrings[i]);
      if (!tRaw) continue;
      if (rawClean === tRaw) return true;
      const tNorm = normalizeKanaForDrill(tRaw);
      if (tNorm && (rawNormKana === tNorm || convertedNormKana === tNorm)) return true;
    }

    if (item.romaji) {
      const inputRomaji = normalizeRomajiLoose(rawInput);
      const targetRomaji = normalizeRomajiLoose(item.romaji);
      if (targetRomaji && inputRomaji === targetRomaji) return true;

      const targetRomConv = normalizeKanaForDrill(convertDrillInputToKana(item.romaji));
      if (targetRomConv && (rawNormKana === targetRomConv || convertedNormKana === targetRomConv)) return true;

      const targetLive = normalizeKanaForDrill(simulateLiveRomaji(item.romaji));
      if (targetLive && (rawNormKana === targetLive || convertedNormKana === targetLive)) return true;
    }

    return false;
  }

  function buildDrillScopeKey(wave, size) {
    if (wave === "wrong") return `wrong-${size}`;
    return `${wave === "all" ? "all" : `wave-${wave}`}-${size}`;
  }

  function getDrillScopeLabel(wave) {
    if (wave === "1") return "Ketik Bab 1–6";
    if (wave === "2") return "Ketik Bab 7–12";
    if (wave === "3") return "Ketik Bab 13–18";
    if (wave === "wrong") return "Ketik Soal Salah";
    return "Ketik Semua Bab";
  }

  function maybeAutoPlayDrillAudio(item) {
    if (!store.autoAudio || !item) return;
    if (window.speechSynthesis) {
      speakJp(item.audio || item.jp, null, 0);
    }
  }

  function ensureDrillBlocks(item) {
    if (!item) return { itemId: "", chunks: [], answer: "", blocks: [], distractors: [] };
    if (ui.drill.currentBlocks && ui.drill.currentBlocks.itemId === item.itemId) {
      return ui.drill.currentBlocks;
    }
    let built;
    if (T && typeof T.buildPhraseKanaBlocks === "function") {
      built = T.buildPhraseKanaBlocks(item.jp);
    } else {
      const clean = stripDrillPunct(toSpeechText(item.jp));
      const chunks = Array.from(clean);
      built = {
        chunks,
        answer: clean,
        blocks: shuffleList(chunks).map((text, idx) => ({ text, uid: `${idx}-${text}` })),
        distractors: []
      };
    }
    const cached = {
      itemId: item.itemId,
      chunks: Array.isArray(built.chunks) ? built.chunks.slice() : [],
      answer: typeof built.answer === "string" ? built.answer : "",
      blocks: Array.isArray(built.blocks) ? built.blocks.slice() : [],
      distractors: Array.isArray(built.distractors) ? built.distractors.slice() : []
    };
    ui.drill.currentBlocks = cached;
    ui.drill.selectedBlockIndices = [];
    return cached;
  }

  function startDrillSession(wave, size) {
    const safeWave = ["all", "1", "2", "3", "wrong"].includes(String(wave)) ? String(wave) : "all";
    const safeSize = ["10", "20", "all"].includes(String(size)) ? String(size) : "10";
    const rawPool = getDrillPool(safeWave);
    const seenMap = store.seenCounts && store.seenCounts.drill ? store.seenCounts.drill : {};
    const ordered = orderLeastSeen(rawPool, (it) => it.itemId, seenMap);
    const items = safeSize === "all" ? ordered : ordered.slice(0, Math.min(Number(safeSize), ordered.length));
    const prevMode = ui.drill.inputMode === "blocks" ? "blocks" : "type";
    ui.drill = {
      wave: safeWave,
      size: safeSize,
      inputMode: prevMode,
      scopeKey: buildDrillScopeKey(safeWave, safeSize),
      items,
      index: 0,
      input: "",
      currentBlocks: null,
      selectedBlockIndices: [],
      hintKana: false,
      hintRomaji: false,
      feedback: null,
      results: [],
      done: false,
      unlocked: []
    };
  }

  function saveDrillBest(scopeKey, correct, total) {
    const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
    const prev = store.drillBest[scopeKey];
    if (!prev || pct >= Number(prev.bestPct || 0)) {
      store.drillBest[scopeKey] = { correct, total, bestPct: pct };
      saveStore();
      return true;
    }
    return false;
  }

  function renderFirstKanaHint(jp) {
    const clean = stripDrillPunct(toSpeechText(jp));
    const chars = Array.from(clean);
    if (!chars.length) return "";
    if (chars.length === 1) return chars[0];
    return `${chars[0]} ${Array(Math.min(chars.length - 1, 8)).fill("_").join(" ")}${chars.length > 9 ? " …" : ""} (${chars.length} kana)`;
  }

  function renderDrillView() {
    const root = document.getElementById("irodoriRoot");
    if (!root) return;
    if (!ui.drill.items.length && !ui.drill.done && ui.drill.wave !== "wrong") {
      startDrillSession(ui.drill.wave, ui.drill.size);
    }

    const d = ui.drill;
    const best = store.drillBest[d.scopeKey];
    const poolLen = getDrillPool(d.wave).length;
    const wrongLen = (store.wrongDrillIds || []).length;
    const waveChips = [
      ["all", "Semua 18 Bab"],
      ["1", "Bab 1–6"],
      ["2", "Bab 7–12"],
      ["3", "Bab 13–18"],
      ["wrong", `🔁 Soal Salah Saja (${wrongLen})`]
    ];
    const sizeChips = [
      ["10", "10 soal"],
      ["20", "20 soal"],
      ["all", `Semua (${poolLen})`]
    ];

    const controlsHtml = `
      <div class="ir-panel ir-drill-controls">
        <div class="ir-drill-control-row">
          <span class="ir-control-lbl">Cakupan:</span>
          <div class="ir-chip-group" role="group" aria-label="Filter Gelombang Latihan">
            ${waveChips.map(([id, lbl]) => `
              <button type="button" class="ir-chip ${d.wave === id ? "is-active" : ""}" data-drill-wave="${id}" ${id === "wrong" && wrongLen === 0 ? "disabled" : ""}>${esc(lbl)}</button>
            `).join("")}
          </div>
        </div>
        <div class="ir-drill-control-row">
          <span class="ir-control-lbl">Jumlah:</span>
          <div class="ir-chip-group" role="group" aria-label="Jumlah Soal Latihan">
            ${sizeChips.map(([id, lbl]) => `
              <button type="button" class="ir-chip ${d.size === id ? "is-active" : ""}" data-drill-size="${id}">${esc(lbl)}</button>
            `).join("")}
          </div>
          <button type="button" class="ir-btn ir-btn-ghost ir-btn-sm" id="btnDrillRestart">↻ Acak Ulang</button>
        </div>
        <div class="ir-drill-control-row">
          <span class="ir-control-lbl">Mode:</span>
          <div class="ir-chip-group" role="group" aria-label="Mode Input Latihan">
            <button type="button" class="ir-chip ${d.inputMode !== "blocks" ? "is-active" : ""}" data-drill-mode="type">⌨️ Ketik</button>
            <button type="button" class="ir-chip ${d.inputMode === "blocks" ? "is-active" : ""}" data-drill-mode="blocks">🧱 Blok Kana</button>
          </div>
          <button type="button" class="ir-chip ${store.autoAudio ? "is-active" : ""}" id="btnDrillAutoAudio" aria-pressed="${store.autoAudio ? "true" : "false"}">🔊 Auto-Audio: ${store.autoAudio ? "ON" : "OFF"}</button>
          ${d.inputMode !== "blocks" ? `<button type="button" class="ir-chip ${store.autoKanaLive ? "is-active" : ""}" id="btnAutoKanaLive" aria-pressed="${store.autoKanaLive ? "true" : "false"}">⚡ Auto-Kana Live: ${store.autoKanaLive ? "ON" : "OFF"}</button>` : ""}
        </div>
      </div>
    `;

    let bodyHtml = "";
    if (!d.items.length) {
      bodyHtml = `
        <div class="ir-panel ir-placeholder">
          <div class="ir-placeholder-icon" aria-hidden="true">${d.wave === "wrong" ? "🎉" : "🎧"}</div>
          <h3>${d.wave === "wrong" ? "Tidak ada soal ketik di Bank Salah" : "Belum ada frasa pada filter ini"}</h3>
          <p>${d.wave === "wrong" ? "Mantap! Semua frasa yang pernah salah sudah dijawab benar atau belum ada catatan salah." : "Pilih cakupan gelombang lain untuk mulai berlatih."}</p>
          ${d.wave === "wrong" ? `<button type="button" class="ir-btn ir-btn-primary" id="btnDrillFallbackAll">Mulai Latihan Semua 18 Bab</button>` : ""}
        </div>
      `;
    } else if (d.done) {
      const total = d.results.length;
      const correct = d.results.filter((r) => r.correct).length;
      const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
      const drillUnlocked = Array.isArray(d.unlocked) ? d.unlocked : [];
      const drillUnlockedHtml = drillUnlocked.length
        ? `
          <div class="ir-ach-new-wrap" style="margin-bottom:14px;text-align:left;">
            <div class="ir-eyebrow" style="margin-bottom:6px;text-align:center;">🏆 PENCAPAIAN BARU</div>
            <div class="ir-achievement-grid">
              ${drillUnlocked.map((a) => `
                <div class="ir-achievement-card is-unlocked">
                  <span class="ir-ach-icon" aria-hidden="true">${esc(a.icon || "🏆")}</span>
                  <div style="min-width:0;">
                    <div class="ir-ach-title">${esc(a.title || "")}</div>
                    <div class="ir-ach-desc">${esc(a.desc || "")}</div>
                  </div>
                </div>
              `).join("")}
            </div>
          </div>
        `
        : "";
      const reviewHtml = d.results.map((r, idx) => `
        <div class="ir-review-item ${r.correct ? "is-ok" : "is-wrong"}">
          <div style="min-width:0;flex:1;">
            <div class="ir-review-meta">
              <span class="ir-badge ${r.correct ? "ir-badge-ok" : "ir-badge-danger"}">${r.correct ? "✓ Benar" : "✕ Salah"}</span>
              <span class="ir-badge">Bab ${String(r.item.babNum).padStart(2, "0")}</span>
              <span style="font-size:11.5px;color:var(--ir-ink-muted);">Soal ${idx + 1}</span>
            </div>
            <div style="font-size:15px;font-weight:700;line-height:1.7;">${formatJp(r.item.jp)}</div>
            ${r.item.romaji ? `<div style="font-size:12px;color:var(--ir-accent-strong);font-style:italic;">${esc(r.item.romaji)}</div>` : ""}
            <div style="font-size:12.5px;color:var(--ir-ink-muted);">${esc(r.item.id)}</div>
            ${!r.correct ? `<div style="font-size:12px;color:var(--ir-danger);margin-top:3px;">Jawabanmu: <strong>${esc(r.typed || "(kosong)")}</strong></div>` : ""}
          </div>
          <button type="button" class="ir-btn-audio" data-speak="${esc(r.item.audio || r.item.jp)}" title="Dengar audio">🔊</button>
        </div>
      `).join("");

      bodyHtml = `
        <div class="ir-panel ir-summary-panel">
          <p class="ir-eyebrow">SELESAI · LATIHAN KETIK KANA</p>
          <div class="ir-summary-score">${correct} / ${total} <span>(${pct}%)</span></div>
          <p class="ir-hero-lead" style="margin:6px auto 14px;">
            ${pct >= 80 ? "Mantap! Refleks mendengar dan mengetik Kana kamu semakin tajam." : "Bagus sudah menyelesaikan sesi. Putar ulang audio frasa yang terlewat lalu coba lagi!"}
          </p>
          ${best ? `<div style="margin-bottom:14px;"><span class="ir-badge ir-badge-ok">Skor terbaik (${esc(d.scopeKey)}): ${Number(best.bestPct) || 0}% (${Number(best.correct) || 0}/${Number(best.total) || 0})</span></div>` : ""}
          ${drillUnlockedHtml}
          <div class="ir-quick-actions" style="justify-content:center;">
            <button type="button" class="ir-btn ir-btn-primary" id="btnDrillRetry">↻ Ulangi Sesi</button>
            <a class="ir-btn" href="#/quiz-hub">🎯 Kuis Skenario Gabungan</a>
            <a class="ir-btn ir-btn-ghost" href="#/stats">📊 Statistik &amp; Bank Salah</a>
          </div>
        </div>
        <div class="ir-panel">
          <h3 style="margin:0 0 10px;">Ringkasan Jawaban (${total} frasa)</h3>
          <div class="ir-review-list">${reviewHtml}</div>
        </div>
      `;
    } else {
      const item = d.items[d.index];
      const total = d.items.length;
      const answeredCount = d.results.length;
      const correctCount = d.results.filter((r) => r.correct).length;
      const pctBar = Math.round(((d.feedback ? d.index + 1 : d.index) / total) * 100);
      const isLast = d.index + 1 >= total;

      bodyHtml = `
        <div class="ir-panel ir-drill-card">
          <div class="ir-drill-head">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <span class="ir-badge ir-badge-accent">SOAL ${d.index + 1} / ${total}</span>
              <span class="ir-badge">Bab ${String(item.babNum).padStart(2, "0")}</span>
              ${store.streak > 0 ? `<span class="ir-badge ir-badge-warn">🔥 ${store.streak}</span>` : ""}
            </div>
            <span class="ir-badge ir-badge-ok">Benar: ${correctCount}/${answeredCount}</span>
          </div>
          <div class="ir-progress-track" style="margin:10px 0 16px;" aria-hidden="true">
            <div class="ir-progress-fill" style="width:${pctBar}%"></div>
          </div>

          <div class="ir-drill-prompt-label">${d.inputMode === "blocks" ? "Susun blok kana untuk kalimat berikut:" : "Ketik bahasa Jepang (Hiragana/Katakana atau Romaji) untuk:"}</div>
          <div class="ir-drill-meaning">${esc(item.id)}</div>

          <div class="ir-drill-audio-row">
            <button type="button" class="ir-btn ir-btn-primary" data-speak="${esc(item.audio || item.jp)}" data-idle-label="🔊 Dengar Audio">🔊 Dengar Audio</button>
            <button type="button" class="ir-chip ${d.hintKana ? "is-active" : ""}" id="btnHintKana">${d.hintKana ? "Sembunyikan Huruf Awal" : "💡 Huruf Pertama"}</button>
            <button type="button" class="ir-chip ${d.hintRomaji ? "is-active" : ""}" id="btnHintRomaji">${d.hintRomaji ? "Sembunyikan Romaji" : "🔤 Petunjuk Romaji"}</button>
          </div>

          ${(d.hintKana || d.hintRomaji) ? `
            <div class="ir-drill-hints">
              ${d.hintKana ? `<div><strong>Huruf pertama:</strong> <code>${esc(renderFirstKanaHint(item.jp))}</code></div>` : ""}
              ${d.hintRomaji && item.romaji ? `<div><strong>Romaji:</strong> <em>${esc(item.romaji)}</em></div>` : ""}
            </div>
          ` : ""}

          ${!d.feedback ? (d.inputMode === "blocks" ? (() => {
            const cb = ensureDrillBlocks(item);
            const selected = Array.isArray(d.selectedBlockIndices) ? d.selectedBlockIndices : [];
            const selectedSet = new Set(selected);
            return `
              <div class="ir-drill-blocks-wrap">
                <div class="ir-block-tray" aria-label="Susunan jawabanmu">
                  ${selected.length
                    ? selected.map((bIdx, pos) => {
                        const blk = cb.blocks[bIdx];
                        return `<button type="button" class="ir-block-chip is-selected" data-block-remove="${pos}" title="Ketuk untuk hapus blok">${esc(blk ? blk.text : "")}</button>`;
                      }).join("")
                    : `<span class="ir-block-placeholder">Ketuk blok kana di bawah untuk menyusun kalimat…</span>`}
                </div>
                <div class="ir-block-pool" role="group" aria-label="Pilihan blok kana">
                  ${cb.blocks.map((blk, bIdx) => {
                    const isUsed = selectedSet.has(bIdx);
                    return `<button type="button" class="ir-block-chip ${isUsed ? "is-used" : ""}" data-block-pick="${bIdx}" ${isUsed ? "disabled" : ""}>${esc(blk.text)}</button>`;
                  }).join("")}
                </div>
                <div class="ir-block-actions">
                  <div style="display:flex;gap:8px;flex-wrap:wrap;">
                    <button type="button" class="ir-btn ir-btn-ghost ir-btn-sm" id="btnDrillBlockBack" ${selected.length === 0 ? "disabled" : ""}>⌫ Hapus</button>
                    <button type="button" class="ir-btn ir-btn-ghost ir-btn-sm" id="btnDrillBlockClear" ${selected.length === 0 ? "disabled" : ""}>↻ Ulang</button>
                  </div>
                  <button type="button" class="ir-btn ir-btn-primary" id="btnDrillCheckBlocks" ${selected.length === 0 ? "disabled" : ""}>Periksa</button>
                </div>
              </div>
            `;
          })() : `
            <form class="ir-drill-form" id="irDrillForm">
              <input type="text" id="irDrillInput" class="ir-drill-input" value="${esc(d.input)}" placeholder="${store.autoKanaLive ? "Ketik romaji otomatis jadi kana, contoh: ohayou" : "Contoh: おはようございます atau ohayou gozaimasu"}" autocomplete="off" autocapitalize="none" spellcheck="false" aria-label="Ketik jawaban bahasa Jepang">
              <button type="submit" class="ir-btn ir-btn-primary">Periksa</button>
            </form>
          `) : `
            <div class="ir-drill-feedback ${d.feedback.correct ? "is-correct" : "is-wrong"}">
              <div class="ir-drill-fb-title">${d.feedback.correct ? "✓ Benar! Hebat!" : "✕ Belum tepat, cek jawabannya:"}</div>
              <div class="ir-drill-fb-row">
                <div style="min-width:0;flex:1;">
                  <div class="ir-drill-fb-jp">${formatJp(item.jp)}</div>
                  ${item.romaji ? `<div class="ir-drill-fb-romaji">${esc(item.romaji)}</div>` : ""}
                  <div style="font-size:12px;color:var(--ir-ink-muted);margin-top:4px;">Jawabanmu: <strong>${esc(d.feedback.typed || "(kosong)")}</strong></div>
                </div>
                <button type="button" class="ir-btn-audio" data-speak="${esc(item.audio || item.jp)}">🔊 Dengar</button>
              </div>
              <div style="margin-top:12px;display:flex;justify-content:flex-end;">
                <button type="button" class="ir-btn ir-btn-primary" id="btnDrillNext">${isLast ? "Lihat Hasil →" : "Lanjut →"}</button>
              </div>
            </div>
          `}
        </div>
      `;
    }

    root.innerHTML = `
      ${renderAudioBannerHtml()}
      <div class="ir-breadcrumb">
        <a class="ir-btn ir-btn-ghost" href="#/">← Peta 9 Topik</a>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
          ${best ? `<span class="ir-badge ir-badge-ok">Terbaik: ${Number(best.bestPct) || 0}% (${Number(best.correct) || 0}/${Number(best.total) || 0})</span>` : ""}
          <a class="ir-btn ir-btn-ghost" href="#/quiz-hub">🎯 Kuis Gabungan</a>
        </div>
      </div>

      <section class="ir-detail-hero">
        <p class="ir-eyebrow">LATIHAN AKTIF · LISTENING &amp; TYPING KANA</p>
        <h1 class="ir-detail-jp" style="font-size:clamp(20px,3vw,25px);">🎧 Latihan Ketik &amp; Dengar Kana</h1>
        <p class="ir-hero-lead" style="margin:4px 0 0;">
          Soal diurutkan dari yang paling jarang muncul. Aktifkan <strong>Auto-Kana Live</strong> untuk mengubah romaji menjadi hiragana langsung saat mengetik.
        </p>
      </section>

      ${controlsHtml}
      ${bodyHtml}
    `;

    root.querySelectorAll("[data-drill-wave]").forEach((btn) => {
      btn.addEventListener("click", () => {
        startDrillSession(btn.dataset.drillWave || "all", ui.drill.size);
        renderDrillView();
      });
    });

    root.querySelectorAll("[data-drill-size]").forEach((btn) => {
      btn.addEventListener("click", () => {
        startDrillSession(ui.drill.wave, btn.dataset.drillSize || "10");
        renderDrillView();
      });
    });

    root.querySelectorAll("[data-drill-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const mode = btn.dataset.drillMode === "blocks" ? "blocks" : "type";
        if (ui.drill.inputMode === mode) return;
        const inp = document.getElementById("irDrillInput");
        if (inp) ui.drill.input = inp.value;
        ui.drill.inputMode = mode;
        if (mode === "blocks" && ui.drill.items[ui.drill.index] && !ui.drill.feedback) {
          ensureDrillBlocks(ui.drill.items[ui.drill.index]);
        }
        renderDrillView();
      });
    });

    const drillAutoAudioBtn = document.getElementById("btnDrillAutoAudio");
    if (drillAutoAudioBtn) {
      drillAutoAudioBtn.addEventListener("click", () => {
        const inp = document.getElementById("irDrillInput");
        if (inp) ui.drill.input = inp.value;
        store.autoAudio = !store.autoAudio;
        saveStore();
        renderDrillView();
      });
    }

    root.querySelectorAll("[data-block-pick]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const bIdx = Number(btn.dataset.blockPick);
        if (!Number.isInteger(bIdx) || ui.drill.feedback) return;
        if (!Array.isArray(ui.drill.selectedBlockIndices)) ui.drill.selectedBlockIndices = [];
        if (ui.drill.selectedBlockIndices.includes(bIdx)) return;
        ui.drill.selectedBlockIndices.push(bIdx);
        renderDrillView();
      });
    });

    root.querySelectorAll("[data-block-remove]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const pos = Number(btn.dataset.blockRemove);
        if (!Number.isInteger(pos) || ui.drill.feedback) return;
        ui.drill.selectedBlockIndices.splice(pos, 1);
        renderDrillView();
      });
    });

    const blockBackBtn = document.getElementById("btnDrillBlockBack");
    if (blockBackBtn) {
      blockBackBtn.addEventListener("click", () => {
        if (!ui.drill.feedback && Array.isArray(ui.drill.selectedBlockIndices)) {
          ui.drill.selectedBlockIndices.pop();
          renderDrillView();
        }
      });
    }

    const blockClearBtn = document.getElementById("btnDrillBlockClear");
    if (blockClearBtn) {
      blockClearBtn.addEventListener("click", () => {
        if (!ui.drill.feedback) {
          ui.drill.selectedBlockIndices = [];
          renderDrillView();
        }
      });
    }

    const checkBlocksBtn = document.getElementById("btnDrillCheckBlocks");
    if (checkBlocksBtn) {
      checkBlocksBtn.addEventListener("click", () => {
        const item = ui.drill.items[ui.drill.index];
        if (!item || ui.drill.feedback) return;
        const cb = ensureDrillBlocks(item);
        const selected = Array.isArray(ui.drill.selectedBlockIndices) ? ui.drill.selectedBlockIndices : [];
        if (!selected.length) return;
        const assembled = selected.map((bIdx) => (cb.blocks[bIdx] ? cb.blocks[bIdx].text : "")).join("");
        const correct = (cb.answer && assembled === cb.answer) || isDrillAnswerCorrect(assembled, item);
        ui.drill.input = assembled;
        ui.drill.feedback = { correct, typed: assembled };
        ui.drill.results.push({ item, typed: assembled, correct });
        recordAttempt(store, "drill", item.itemId, correct);
        saveStore();
        renderDrillView();
      });
    }

    const autoKanaBtn = document.getElementById("btnAutoKanaLive");
    if (autoKanaBtn) {
      autoKanaBtn.addEventListener("click", () => {
        const inp = document.getElementById("irDrillInput");
        if (inp) ui.drill.input = inp.value;
        store.autoKanaLive = !store.autoKanaLive;
        saveStore();
        renderDrillView();
      });
    }

    const fallbackAllBtn = document.getElementById("btnDrillFallbackAll");
    if (fallbackAllBtn) {
      fallbackAllBtn.addEventListener("click", () => {
        startDrillSession("all", ui.drill.size);
        renderDrillView();
      });
    }

    const restartBtn = document.getElementById("btnDrillRestart");
    if (restartBtn) {
      restartBtn.addEventListener("click", () => {
        startDrillSession(ui.drill.wave, ui.drill.size);
        renderDrillView();
      });
    }

    const retryBtn = document.getElementById("btnDrillRetry");
    if (retryBtn) {
      retryBtn.addEventListener("click", () => {
        startDrillSession(ui.drill.wave, ui.drill.size);
        renderDrillView();
      });
    }

    const hintKanaBtn = document.getElementById("btnHintKana");
    if (hintKanaBtn) {
      hintKanaBtn.addEventListener("click", () => {
        const inp = document.getElementById("irDrillInput");
        if (inp) ui.drill.input = inp.value;
        ui.drill.hintKana = !ui.drill.hintKana;
        renderDrillView();
      });
    }

    const hintRomajiBtn = document.getElementById("btnHintRomaji");
    if (hintRomajiBtn) {
      hintRomajiBtn.addEventListener("click", () => {
        const inp = document.getElementById("irDrillInput");
        if (inp) ui.drill.input = inp.value;
        ui.drill.hintRomaji = !ui.drill.hintRomaji;
        renderDrillView();
      });
    }

    const formEl = document.getElementById("irDrillForm");
    const inputEl = document.getElementById("irDrillInput");
    if (inputEl) {
      let isComposing = false;
      inputEl.addEventListener("compositionstart", () => { isComposing = true; });
      inputEl.addEventListener("compositionend", () => { isComposing = false; });
      inputEl.addEventListener("input", () => {
        if (store.autoKanaLive && !isComposing && typeof S.convertLiveRomajiInput === "function") {
          const rawVal = inputEl.value;
          const pos = inputEl.selectionStart;
          const converted = S.convertLiveRomajiInput(rawVal);
          if (converted !== rawVal) {
            const delta = converted.length - rawVal.length;
            inputEl.value = converted;
            if (typeof pos === "number") {
              const nextPos = Math.max(0, Math.min(converted.length, pos + delta));
              try { inputEl.setSelectionRange(nextPos, nextPos); } catch {}
            }
          }
        }
        ui.drill.input = inputEl.value;
      });
      if (!ui.drill.feedback) {
        try { inputEl.focus(); } catch {}
      }
    }

    if (formEl) {
      formEl.addEventListener("submit", (ev) => {
        ev.preventDefault();
        const item = ui.drill.items[ui.drill.index];
        if (!item || ui.drill.feedback) return;
        const typed = inputEl ? inputEl.value.trim() : ui.drill.input.trim();
        const correct = isDrillAnswerCorrect(typed, item);
        ui.drill.input = typed;
        ui.drill.feedback = { correct, typed };
        ui.drill.results.push({ item, typed, correct });
        recordAttempt(store, "drill", item.itemId, correct);
        saveStore();
        renderDrillView();
      });
    }

    const nextBtn = document.getElementById("btnDrillNext");
    if (nextBtn) {
      try { nextBtn.focus(); } catch {}
      nextBtn.addEventListener("click", () => {
        stopSpeech();
        if (ui.drill.index + 1 >= ui.drill.items.length) {
          const total = ui.drill.results.length;
          const correct = ui.drill.results.filter((r) => r.correct).length;
          const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
          recordSessionHistory(store, {
            kind: "drill",
            label: getDrillScopeLabel(ui.drill.wave),
            correct,
            total,
            pct
          });
          saveDrillBest(ui.drill.scopeKey, correct, total);
          const unlocked = evaluateCandoAchievements(store, META);
          ui.drill.unlocked = Array.isArray(unlocked) ? unlocked : [];
          saveStore();
          ui.drill.done = true;
        } else {
          ui.drill.index += 1;
          ui.drill.input = "";
          ui.drill.currentBlocks = null;
          ui.drill.selectedBlockIndices = [];
          ui.drill.hintKana = false;
          ui.drill.hintRomaji = false;
          ui.drill.feedback = null;
        }
        renderDrillView();
        if (!ui.drill.done && ui.drill.items[ui.drill.index]) {
          maybeAutoPlayDrillAudio(ui.drill.items[ui.drill.index]);
        }
      });
    }

    root.querySelectorAll("[data-speak]").forEach((btn) => {
      btn.addEventListener("click", () => speakJp(btn.dataset.speak, btn, 0));
    });
  }

  /* =========================================================================
   * View 4b: Uji Can-do Tanpa Hint (#/uji/<no>)
   * ========================================================================= */
  function getCandoTestData(no) {
    const key = String(no == null ? "" : no).trim();
    if (!key) return null;
    const bank = window.MNN_IRODORI_A1_CANDO_TESTS;
    if (!bank || typeof bank !== "object" || Array.isArray(bank)) return null;
    const raw = bank[key];
    if (!raw || typeof raw !== "object") return null;
    const items = (Array.isArray(raw.items) ? raw.items : []).filter(
      (it) => it && typeof it === "object" && typeof it.type === "string" && it.type && typeof it.id === "string" && it.id
    );
    if (!items.length) return null;
    const metaCando = candoByNo.get(key);
    return {
      candoNo: key,
      lesson: Number(raw.lesson) || (metaCando ? Number(metaCando.lesson) : 0) || 0,
      items
    };
  }

  function buildCandoKanaBlocks(answer) {
    const clean = String(answer == null ? "" : answer);
    if (!clean.trim()) return { blocks: [] };
    let built = null;
    if (T && typeof T.buildPhraseKanaBlocks === "function") {
      built = T.buildPhraseKanaBlocks(clean);
    }
    let blocks = built && Array.isArray(built.blocks)
      ? built.blocks
          .filter((b) => b && typeof b.text === "string" && b.text)
          .map((b, idx) => ({ text: b.text, uid: String(b.uid == null ? idx : b.uid) }))
      : [];
    if (!blocks.length) {
      const chars = Array.from(stripDrillPunct(toSpeechText(clean)));
      if (!chars.length) return { blocks: [] };
      const distractorPool = [
        "あ", "い", "う", "え", "お", "か", "き", "く", "け", "こ",
        "さ", "し", "す", "せ", "そ", "た", "ち", "つ", "て", "と",
        "な", "に", "ぬ", "ね", "の", "は", "ひ", "ふ", "へ", "ほ",
        "ま", "み", "む", "め", "も", "や", "ゆ", "よ", "ら", "り",
        "る", "れ", "ろ", "わ", "を", "ん"
      ];
      const used = new Set(chars);
      const extras = [];
      const poolShuffled = shuffleList(distractorPool);
      for (let i = 0; i < poolShuffled.length && extras.length < 3; i++) {
        if (!used.has(poolShuffled[i])) {
          used.add(poolShuffled[i]);
          extras.push(poolShuffled[i]);
        }
      }
      blocks = shuffleList(chars.concat(extras)).map((text, idx) => ({ text, uid: `${idx}-${text}` }));
    }
    return { blocks };
  }

  function prepCandoTestItem(it) {
    const copy = { ...it };
    if (copy.type === "audio-choice" || copy.type === "reading-choice") {
      const prepared = prepareQuizQuestion({
        options: Array.isArray(it.options) ? it.options.slice() : [],
        optionRomajis: Array.isArray(it.optionRomajis) ? it.optionRomajis.slice() : [],
        answer: it.answer
      });
      copy.options = Array.isArray(prepared.options) ? prepared.options : [];
      copy.optionRomajis = Array.isArray(prepared.optionRomajis) ? prepared.optionRomajis : [];
      copy.answer = Number.isInteger(prepared.answer) ? prepared.answer : (Number(prepared.answer) || 0);
    }
    if (copy.type === "type-answer") {
      copy.blocks = buildCandoKanaBlocks(it.answer);
    }
    return copy;
  }

  function createCandoTestState() {
    return {
      active: false,
      unavailable: false,
      candoNo: "",
      lessonNum: 1,
      items: [],
      index: 0,
      picked: null,
      inputMode: "type",
      input: "",
      blockSelected: [],
      feedback: null,
      results: [],
      reviewFilter: "all",
      passed: false,
      perfect: false,
      done: false,
      unlocked: []
    };
  }

  function resetCandoTestState() {
    ui.candoTest = createCandoTestState();
  }

  function startCandoTest(no) {
    const key = String(no == null ? "" : no).trim();
    const metaCando = candoByNo.get(key);
    const data = getCandoTestData(key);
    const state = createCandoTestState();
    state.active = true;
    state.candoNo = key;
    state.lessonNum = data ? data.lesson : (metaCando ? Number(metaCando.lesson) || 1 : 1);
    if (!state.lessonNum) state.lessonNum = metaCando ? Number(metaCando.lesson) || 1 : 1;
    if (!data) {
      state.unavailable = true;
      ui.candoTest = state;
      return false;
    }
    state.items = data.items.map(prepCandoTestItem);
    ui.candoTest = state;
    return true;
  }

  function isCandoTypeAnswerCorrect(rawInput, item) {
    if (!item) return false;
    const raw = String(rawInput == null ? "" : rawInput).trim();
    if (!raw) return false;
    const targets = [];
    if (Array.isArray(item.accepted)) {
      item.accepted.forEach((acc) => {
        if (typeof acc === "string" && acc.trim()) targets.push(acc);
      });
    }
    if (typeof item.answer === "string" && item.answer.trim() && targets.indexOf(item.answer) < 0) {
      targets.push(item.answer);
    }
    if (typeof item.audio === "string" && item.audio.trim() && targets.indexOf(item.audio) < 0) {
      targets.push(item.audio);
    }
    const rawNorm = normalizeKanaForDrill(raw);
    const convertedNorm = normalizeKanaForDrill(convertDrillInputToKana(raw));
    for (let i = 0; i < targets.length; i++) {
      const targetNorm = normalizeKanaForDrill(targets[i]);
      if (targetNorm && (rawNorm === targetNorm || convertedNorm === targetNorm)) return true;
    }
    if (typeof item.answerRomaji === "string" && item.answerRomaji.trim()) {
      if (normalizeRomajiLoose(raw) === normalizeRomajiLoose(item.answerRomaji)) return true;
      const romConv = normalizeKanaForDrill(convertDrillInputToKana(item.answerRomaji));
      if (romConv && (rawNorm === romConv || convertedNorm === romConv)) return true;
      const romLive = normalizeKanaForDrill(simulateLiveRomaji(item.answerRomaji));
      if (romLive && (rawNorm === romLive || convertedNorm === romLive)) return true;
    }
    return false;
  }

  function handleCandoAnswer(ct, item, correct, typed) {
    const now = Date.now();
    const isOk = Boolean(correct);
    ct.feedback = { correct: isOk, typed: typed || "" };
    ct.results.push({
      itemId: item.id,
      item,
      correct: isOk,
      picked: ct.picked,
      typed: typed || "",
      at: now
    });
  }

  function finalizeCandoTestSession(ct) {
    const now = Date.now();
    const total = ct.items.length;
    const correct = ct.results.filter((r) => r.correct).length;
    const evalRes = evaluateCandoTestScore(correct, total);
    const score = `${evalRes.correct}/${evalRes.total}`;
    if (evalRes.passed) {
      const prev = getCandoVerified(store, ct.candoNo);
      const prevParsed = prev ? parseCandoScore(prev.score) : null;
      const shouldUpgrade =
        !prev ||
        !prevParsed ||
        evalRes.total > prevParsed.total ||
        (evalRes.total === prevParsed.total && evalRes.pct >= prevParsed.pct);
      if (shouldUpgrade) {
        setCandoVerified(store, ct.candoNo, { at: now, score });
      }
      const suffixParts = [];
      if (evalRes.perfect) suffixParts.push("Sempurna!");
      if (prev) suffixParts.push("uji ulang");
      const suffix = suffixParts.length ? ` · ${suffixParts.join(" · ")}` : "";
      appendCandoLog(store, {
        at: now,
        type: "test_pass",
        candoNo: ct.candoNo,
        label: `Lulus Uji Can-do ${ct.candoNo} (${score})${suffix}`,
        detail: evalRes.perfect ? "Lulus sempurna tanpa hint" : `Lulus KKM ${evalRes.pct}% tanpa hint`
      });
      const unlocked = evaluateCandoAchievements(store, META);
      ct.unlocked = Array.isArray(unlocked) ? unlocked : [];
    } else {
      appendCandoLog(store, {
        at: now,
        type: "test_fail",
        candoNo: ct.candoNo,
        label: `Uji Can-do ${ct.candoNo} belum lulus (${score})`,
        detail: `Skor ${evalRes.pct}% · minimal 80% untuk status Teruji`
      });
      ct.unlocked = [];
    }
    ct.passed = evalRes.passed;
    ct.perfect = evalRes.perfect;
    ct.reviewFilter = "all";
    ct.done = true;
    saveStore();
    return ct.unlocked;
  }

  function finalizeCandoTestPass(ct) {
    return finalizeCandoTestSession(ct);
  }

  function renderFullChoiceReviewOptions(item, picked) {
    const opts = Array.isArray(item && item.options) ? item.options : [];
    const romajis = Array.isArray(item && item.optionRomajis) ? item.optionRomajis : [];
    const ansIdx = Number(item && item.answer);
    const hasPicked = picked !== null && picked !== undefined && Number.isInteger(Number(picked));
    const pickedIdx = hasPicked ? Number(picked) : -1;
    return `
      <div class="ir-review-opts">
        ${opts.map((opt, oi) => {
          const isAns = oi === ansIdx;
          const isPick = hasPicked && oi === pickedIdx;
          const rowCls = isAns
            ? (isPick ? "ir-review-opt is-correct is-picked" : "ir-review-opt is-correct")
            : (isPick ? "ir-review-opt is-wrong is-picked" : "ir-review-opt");
          const tags = [];
          if (isAns) tags.push(`<span class="ir-opt-tag is-correct">✓ Jawaban Benar</span>`);
          if (isPick && !isAns) tags.push(`<span class="ir-opt-tag is-wrong">✕ Pilihanmu</span>`);
          else if (isPick && isAns) tags.push(`<span class="ir-opt-tag is-picked">Pilihanmu</span>`);
          const rText = romajis[oi] || "";
          return `
            <div class="${rowCls}">
              <strong>${String.fromCharCode(65 + oi)}.</strong>
              <span class="ir-review-opt-body">
                <span>${formatJp(opt)}</span>
                ${store.showRomaji && rText ? `<span class="ir-review-opt-romaji">${esc(rText)}</span>` : ""}
              </span>
              ${tags.length ? `<span class="ir-opt-tags">${tags.join("")}</span>` : ""}
            </div>
          `;
        }).join("")}
      </div>
    `;
  }

  function renderCandoFeedbackHtml(ct, item, isLast) {
    const fb = ct.feedback;
    if (!fb) return "";
    const nextLabel = isLast ? "Lihat Hasil →" : "Lanjut →";
    if (!fb.correct) {
      let correctAnswerHtml = "";
      if (item.type === "audio-choice" || item.type === "reading-choice") {
        const opts = Array.isArray(item.options) ? item.options : [];
        const ansIdx = Number.isInteger(item.answer) ? item.answer : (Number(item.answer) || 0);
        const romajis = Array.isArray(item.optionRomajis) ? item.optionRomajis : [];
        const rText = romajis[ansIdx] || "";
        correctAnswerHtml = `<div class="ir-cando-answer-line">Jawaban benar: <strong>${String.fromCharCode(65 + ansIdx)}.</strong> ${formatJp(opts[ansIdx] || "")}${store.showRomaji && rText ? ` <em>(${esc(rText)})</em>` : ""}</div>`;
      } else {
        correctAnswerHtml = `<div class="ir-cando-answer-line">Jawaban benar: <strong>${formatJp(item.answer || "")}</strong>${store.showRomaji && item.answerRomaji ? ` <em>(${esc(item.answerRomaji)})</em>` : ""}</div>`;
      }
      let typedHtml = "";
      if (item.type === "type-answer" && fb.typed) {
        typedHtml = `<div class="ir-cando-typed">Jawabanmu: <strong>${esc(fb.typed)}</strong></div>`;
      } else if ((item.type === "audio-choice" || item.type === "reading-choice") && Number.isInteger(ct.picked)) {
        const opts = Array.isArray(item.options) ? item.options : [];
        typedHtml = `<div class="ir-cando-typed">Pilihanmu: <strong>${String.fromCharCode(65 + ct.picked)}.</strong> ${formatJp(opts[ct.picked] || "")}</div>`;
      }
      return `
        <div class="ir-drill-feedback is-wrong ir-cando-feedback" style="margin-top:14px;">
          <div class="ir-drill-fb-title">✕ Belum tepat</div>
          ${correctAnswerHtml}
          ${typedHtml}
          ${item.explain ? `<p class="ir-cando-explain">${formatJp(item.explain)}</p>` : ""}
          <div class="ir-cando-feedback-actions">
            <button type="button" class="ir-btn ir-btn-primary" id="btnCandoNext">${nextLabel}</button>
          </div>
        </div>
      `;
    }
    let answerLine = "";
    if (item.type === "type-answer") {
      answerLine = `<div class="ir-cando-answer-line">Jawaban: <strong>${formatJp(item.answer || "")}</strong>${store.showRomaji && item.answerRomaji ? ` <em>(${esc(item.answerRomaji)})</em>` : ""}</div>`;
    } else {
      const opts = Array.isArray(item.options) ? item.options : [];
      const ansIdx = Number.isInteger(item.answer) ? item.answer : (Number(item.answer) || 0);
      const romajis = Array.isArray(item.optionRomajis) ? item.optionRomajis : [];
      const rText = romajis[ansIdx] || "";
      answerLine = `<div class="ir-cando-answer-line">Jawaban: <strong>${String.fromCharCode(65 + ansIdx)}.</strong> ${formatJp(opts[ansIdx] || "")}${store.showRomaji && rText ? ` <em>(${esc(rText)})</em>` : ""}</div>`;
    }
    return `
      <div class="ir-drill-feedback is-correct ir-cando-feedback" style="margin-top:14px;">
        <div class="ir-drill-fb-title">✓ Benar</div>
        ${answerLine}
        ${item.explain ? `<p class="ir-cando-explain">${formatJp(item.explain)}</p>` : ""}
        <div class="ir-cando-feedback-actions">
          <button type="button" class="ir-btn ir-btn-primary" id="btnCandoNext">${nextLabel}</button>
        </div>
      </div>
    `;
  }

  function renderCandoTestView() {
    const root = document.getElementById("irodoriRoot");
    if (!root) return;
    const ct = ui.candoTest;
    const metaCando = candoByNo.get(String(ct.candoNo || ""));
    const lessonNum = Number(ct.lessonNum) || (metaCando ? Number(metaCando.lesson) : 1) || 1;
    const backHref = `#/bab/${lessonNum}/cando`;

    if (!ct.active || ct.unavailable || !Array.isArray(ct.items) || !ct.items.length) {
      root.innerHTML = `
        ${renderAudioBannerHtml()}
        <div class="ir-breadcrumb">
          <a class="ir-btn ir-btn-ghost" href="${backHref}">← Kembali ke Can-do</a>
          <a class="ir-btn ir-btn-ghost" href="#/">← Peta 9 Topik</a>
        </div>
        <section class="ir-detail-hero">
          <p class="ir-eyebrow">UJI CAN-DO · TANPA HINT</p>
          <h1 class="ir-detail-jp" style="font-size:clamp(20px,3vw,25px);">🧪 Uji Can-do ${esc(ct.candoNo || "")}</h1>
          <p class="ir-cando-honest-note" style="margin:8px 0 0;">Uji tanpa hint — Teruji berarti lulus simulasi web, bukan penilaian resmi/ujian lisan.</p>
        </section>
        <div class="ir-panel ir-placeholder">
          <div class="ir-placeholder-icon" aria-hidden="true">🧪</div>
          <h3>Bank soal uji Can-do ini belum tersedia</h3>
          <p>Data soal uji belum termuat di browser ini. Kamu tetap bisa belajar materi dan menandai klaim bintang ☆/☆☆/☆☆☆ secara manual.</p>
          <a class="ir-btn ir-btn-primary" href="${backHref}">← Kembali ke Can-do</a>
        </div>
      `;
      return;
    }

    if (ct.done) {
      const total = ct.items.length;
      const correct = ct.results.filter((r) => r.correct).length;
      const wrongCount = total - correct;
      const evalRes = evaluateCandoTestScore(correct, total);
      const passed = typeof ct.passed === "boolean" ? ct.passed : evalRes.passed;
      const perfect = typeof ct.perfect === "boolean" ? ct.perfect : evalRes.perfect;
      const pct = evalRes.pct;
      const verified = getCandoVerified(store, ct.candoNo);
      const unlocked = Array.isArray(ct.unlocked) ? ct.unlocked : [];
      const reviewFilter = ct.reviewFilter === "wrong" ? "wrong" : "all";
      const minPassLabel = total >= 5 ? "Minimal 80% / 4 dari 5" : `Minimal 80% (${total} dari ${total})`;

      let panelCls = "ir-panel ir-summary-panel";
      let statusTitle = "";
      let statusSub = "";
      let savedBadgeHtml = "";
      if (perfect && total >= 5) {
        panelCls += " ir-cando-perfect-panel";
        statusTitle = `<div class="ir-cando-success-title is-perfect">🌟 Teruji Sempurna (${total}/${total})!</div>`;
        statusSub = `<p class="ir-hero-lead" style="margin:6px auto 10px;">Luar biasa! Kamu menjawab seluruh ${total} soal tanpa hint dengan sempurna.</p>`;
        savedBadgeHtml = `<div><span class="ir-badge ir-badge-perfect">🌟 Teruji Sempurna · ${esc(verified ? verified.score : `${correct}/${total}`)}</span></div>`;
      } else if (passed) {
        panelCls += " ir-cando-success-panel";
        statusTitle = `<div class="ir-cando-success-title">✅ Teruji! (Lulus KKM 80%+)</div>`;
        statusSub = total >= 5 && !perfect
          ? `<p class="ir-hero-lead" style="margin:6px auto 10px;">Mantap! Status Teruji sudah tersimpan. Kamu bisa coba ulang kapan saja untuk mengejar <strong>${total}/${total} Sempurna</strong>.</p>`
          : `<p class="ir-hero-lead" style="margin:6px auto 10px;">Mantap! Seluruh soal berhasil dijawab dengan tepat.</p>`;
        savedBadgeHtml = verified ? `<div><span class="ir-badge ir-badge-verified">✅ Teruji tersimpan${verified.score ? ` · ${esc(verified.score)}` : ""}</span></div>` : "";
      } else {
        panelCls += " ir-cando-fail-panel";
        statusTitle = `<div class="ir-cando-success-title is-fail">✕ Belum Lulus (${minPassLabel})</div>`;
        statusSub = `<p class="ir-hero-lead" style="margin:6px auto 10px;">Jangan khawatir! Pelajari review soal yang salah di bawah, lalu coba ulang tes untuk membuka status <strong>Teruji</strong>.</p>`;
        savedBadgeHtml = verified ? `<div><span class="ir-badge ir-badge-verified">Status Teruji sebelumnya tetap aman · ${esc(verified.score)}</span></div>` : "";
      }

      const unlockedHtml = unlocked.length
        ? `
          <div class="ir-ach-new-wrap">
            <div class="ir-eyebrow" style="margin-bottom:6px;">🏆 PENCAPAIAN BARU</div>
            <div class="ir-achievement-grid">
              ${unlocked.map((a) => `
                <div class="ir-achievement-card is-unlocked">
                  <span class="ir-ach-icon" aria-hidden="true">${esc(a.icon || "🏆")}</span>
                  <div style="min-width:0;">
                    <div class="ir-ach-title">${esc(a.title || "")}</div>
                    <div class="ir-ach-desc">${esc(a.desc || "")}</div>
                  </div>
                </div>
              `).join("")}
            </div>
          </div>
        `
        : "";

      const reviewRows = ct.results.map((r, idx) => ({ r, idx })).filter(({ r }) => {
        if (reviewFilter === "wrong") return !r.correct;
        return true;
      });
      const reviewListHtml = reviewRows.length
        ? reviewRows.map(({ r, idx }) => {
            const rItem = r.item || ct.items[idx] || {};
            const isChoice = rItem.type === "audio-choice" || rItem.type === "reading-choice";
            const audioText = rItem.audio || (rItem.type === "type-answer" ? rItem.answer : "");
            const typeLbl = rItem.type === "audio-choice" ? "🎧 Dengar" : rItem.type === "reading-choice" ? "📖 Baca" : "✍️ Tulis";
            return `
              <div class="ir-review-item ${r.correct ? "is-ok" : "is-wrong"}">
                <div style="min-width:0;flex:1;">
                  <div class="ir-review-meta">
                    <span class="ir-badge ${r.correct ? "ir-badge-ok" : "ir-badge-danger"}">${r.correct ? "✓ Benar" : "✕ Salah"}</span>
                    <span class="ir-badge">${typeLbl}</span>
                    <span style="font-size:11.5px;color:var(--ir-ink-muted);">Soal ${idx + 1}</span>
                  </div>
                  ${rItem.scenario ? `<div style="font-size:12.5px;color:var(--ir-ink-muted);margin-bottom:4px;">${formatJp(rItem.scenario)}</div>` : ""}
                  ${rItem.type === "reading-choice" && Array.isArray(rItem.materialLines) && rItem.materialLines.length ? `
                    <div class="ir-cando-reading-card" style="margin:6px 0;">
                      <div class="ir-cando-reading-title">${esc(rItem.materialTitle || "Papan")}</div>
                      <div class="ir-cando-reading-lines">
                        ${rItem.materialLines.map((ln) => `
                          <div class="ir-sign-line">
                            <div class="ir-sign-jp">${formatSignJp(ln && ln.jp ? ln.jp : "")}</div>
                            ${store.showRomaji && ln && ln.romaji ? `<div class="ir-rw-romaji">${esc(ln.romaji)}</div>` : ""}
                            ${ln && ln.id ? `<div class="ir-rw-id">${esc(ln.id)}</div>` : ""}
                          </div>
                        `).join("")}
                      </div>
                    </div>
                  ` : ""}
                  <div style="font-size:14px;font-weight:700;line-height:1.65;">${formatJp(rItem.question || rItem.prompt || rItem.instruction || "")}</div>
                  ${rItem.type === "audio-choice" && rItem.audio ? `<div style="font-size:12.5px;margin-top:4px;color:var(--ir-accent-strong);">Teks audio: <strong>${formatJp(rItem.audio)}</strong></div>` : ""}
                  ${isChoice
                    ? renderFullChoiceReviewOptions(rItem, r.picked)
                    : `<div class="ir-review-type-box">
                         <div>Jawaban benar: <strong>${formatJp(rItem.answer || "")}</strong>${store.showRomaji && rItem.answerRomaji ? ` <em>(${esc(rItem.answerRomaji)})</em>` : ""}</div>
                         <div style="color:${r.correct ? "var(--ir-ok)" : "var(--ir-danger)"};">Jawabanmu: <strong>${esc(r.typed || "(kosong)")}</strong></div>
                       </div>`}
                  ${rItem.explain ? `<div style="font-size:12.5px;color:var(--ir-ink-muted);margin-top:6px;line-height:1.65;">${formatJp(rItem.explain)}</div>` : ""}
                </div>
                ${audioText ? `<button type="button" class="ir-btn-audio" data-speak="${esc(audioText)}" title="Dengar audio">🔊</button>` : ""}
              </div>
            `;
          }).join("")
        : `<p class="ir-empty-note">Tidak ada soal salah! Semua soal terjawab dengan benar.</p>`;

      root.innerHTML = `
        ${renderAudioBannerHtml()}
        <div class="ir-breadcrumb">
          <a class="ir-btn ir-btn-ghost" href="${backHref}">← Kembali ke Can-do</a>
          <a class="ir-btn ir-btn-ghost" href="#/">← Peta 9 Topik</a>
        </div>
        <div class="${panelCls}">
          <p class="ir-eyebrow">HASIL UJI CAN-DO ${esc(ct.candoNo)} · TANPA HINT</p>
          ${statusTitle}
          ${metaCando ? `<div class="ir-cando-success-cando">Can-do ${esc(ct.candoNo)} · ${formatJp(metaCando.titleJp)}</div>` : ""}
          <div class="ir-summary-score">${correct} / ${total} <span>(${pct}%)</span></div>
          ${statusSub}
          <p class="ir-cando-honest-note" style="margin:6px auto 12px;">Uji tanpa hint — Teruji berarti lulus simulasi web, bukan penilaian resmi/ujian lisan.</p>
          ${savedBadgeHtml}
          ${unlockedHtml}
          <div class="ir-quick-actions" style="justify-content:center;margin-top:14px;">
            <a class="ir-btn ir-btn-primary" href="${backHref}">← Kembali ke Can-do</a>
            <button type="button" class="ir-btn ${passed ? "ir-btn-accent" : "ir-btn-primary"}" id="btnCandoRetest">${passed ? "↻ Ulangi Tes" : "↻ Coba Ulang Tes"}</button>
          </div>
        </div>
        <div class="ir-panel">
          <div class="ir-panel-head-row">
            <h3 style="margin:0;">Review Soal (${total} soal)</h3>
            <div class="ir-chip-group" role="group" aria-label="Filter review soal Can-do">
              <button type="button" class="ir-chip ${reviewFilter === "all" ? "is-active" : ""}" data-cando-review-filter="all">Semua (${total})</button>
              <button type="button" class="ir-chip ${reviewFilter === "wrong" ? "is-active" : ""}" data-cando-review-filter="wrong">Salah Saja (${wrongCount})</button>
            </div>
          </div>
          <div class="ir-review-list">${reviewListHtml}</div>
        </div>
      `;
      const retestBtn = document.getElementById("btnCandoRetest");
      if (retestBtn) {
        retestBtn.addEventListener("click", () => {
          stopSpeech();
          startCandoTest(ct.candoNo);
          renderCandoTestView();
          window.scrollTo({ top: 0, behavior: "auto" });
        });
      }
      root.querySelectorAll("[data-cando-review-filter]").forEach((btn) => {
        btn.addEventListener("click", () => {
          ct.reviewFilter = btn.dataset.candoReviewFilter === "wrong" ? "wrong" : "all";
          renderCandoTestView();
        });
      });
      root.querySelectorAll("[data-speak]").forEach((btn) => {
        btn.addEventListener("click", () => speakJp(btn.dataset.speak, btn, 0));
      });
      return;
    }

    const item = ct.items[ct.index];
    if (!item) {
      ct.index = 0;
      renderCandoTestView();
      return;
    }
    const total = ct.items.length;
    const isLast = ct.index + 1 >= total;
    const fb = ct.feedback;
    const progressPct = Math.round(((ct.index + (fb ? 1 : 0)) / total) * 100);
    const instrHtml = item.instruction ? `<p class="ir-cando-test-instr">${formatJp(item.instruction)}</p>` : "";
    const typeBadge = item.type === "audio-choice"
      ? `<span class="ir-badge ir-badge-warn">🎧 Dengar</span>`
      : item.type === "reading-choice"
      ? `<span class="ir-badge ir-badge-warn">📖 Baca</span>`
      : `<span class="ir-badge ir-badge-warn">✍️ Tulis</span>`;

    let itemBodyHtml = "";

    if (item.type === "audio-choice") {
      const opts = Array.isArray(item.options) ? item.options : [];
      const optionRomajis = Array.isArray(item.optionRomajis) ? item.optionRomajis : [];
      const optionsHtml = opts.map((opt, oi) => {
        let cls = "ir-quiz-opt";
        if (fb) {
          if (oi === item.answer) cls += " is-correct";
          else if (ct.picked === oi && !fb.correct) cls += " is-wrong";
        }
        const rText = optionRomajis[oi] || "";
        return `
          <button type="button" class="${cls}" data-cando-opt="${oi}" ${fb ? "disabled" : ""}>
            <strong>${String.fromCharCode(65 + oi)}.</strong>
            <span style="display:flex;flex-direction:column;gap:2px;min-width:0;">
              <span style="line-height:1.65;">${formatJp(opt)}</span>
              ${store.showRomaji && rText ? `<span style="font-size:11.5px;color:var(--ir-accent-strong);font-style:italic;">${esc(rText)}</span>` : ""}
            </span>
          </button>
        `;
      }).join("");
      itemBodyHtml = `
        ${instrHtml}
        ${item.scenario ? `<div class="ir-cando-scenario"><span class="ir-cando-scenario-lbl">Skenario</span><p>${formatJp(item.scenario)}</p></div>` : ""}
        <div class="ir-cando-audio-row">
          <button type="button" class="ir-btn ir-btn-primary" id="btnCandoPlayAudio" data-idle-label="🔊 Putar Audio">🔊 Putar Audio</button>
          <span class="ir-cando-audio-note">Dengarkan audio, lalu pilih respons yang paling tepat.</span>
        </div>
        ${fb && item.audio ? `<div class="ir-cando-audio-reveal">Teks audio: <strong>${formatJp(item.audio)}</strong></div>` : ""}
        <div class="ir-cando-options" role="group" aria-label="Pilihan jawaban">${optionsHtml}</div>
        ${renderCandoFeedbackHtml(ct, item, isLast)}
      `;
    } else if (item.type === "reading-choice") {
      const lines = Array.isArray(item.materialLines) ? item.materialLines : [];
      const opts = Array.isArray(item.options) ? item.options : [];
      const optionRomajis = Array.isArray(item.optionRomajis) ? item.optionRomajis : [];
      const optionsHtml = opts.map((opt, oi) => {
        let cls = "ir-quiz-opt";
        if (fb) {
          if (oi === item.answer) cls += " is-correct";
          else if (ct.picked === oi && !fb.correct) cls += " is-wrong";
        }
        const rText = optionRomajis[oi] || "";
        return `
          <button type="button" class="${cls}" data-cando-opt="${oi}" ${fb ? "disabled" : ""}>
            <strong>${String.fromCharCode(65 + oi)}.</strong>
            <span style="display:flex;flex-direction:column;gap:2px;min-width:0;">
              <span style="line-height:1.65;">${formatJp(opt)}</span>
              ${store.showRomaji && rText ? `<span style="font-size:11.5px;color:var(--ir-accent-strong);font-style:italic;">${esc(rText)}</span>` : ""}
            </span>
          </button>
        `;
      }).join("");
      itemBodyHtml = `
        ${instrHtml}
        <div class="ir-cando-reading-card">
          <div class="ir-cando-reading-title">${esc(item.materialTitle || "Papan")}</div>
          <div class="ir-cando-reading-lines">
            ${lines.map((ln) => `
              <div class="ir-sign-line">
                <div class="ir-sign-jp">${formatSignJp(ln && ln.jp ? ln.jp : "")}</div>
                ${fb && store.showRomaji && ln && ln.romaji ? `<div class="ir-rw-romaji">${esc(ln.romaji)}</div>` : ""}
                ${fb && ln && ln.id ? `<div class="ir-rw-id">${esc(ln.id)}</div>` : ""}
              </div>
            `).join("")}
          </div>
          ${fb ? "" : `<div class="ir-cando-audio-note" style="margin-top:8px;">Baca papan di atas dulu — romaji &amp; arti Indonesia muncul setelah kamu menjawab.</div>`}
        </div>
        ${item.question ? `<div class="ir-cando-question">${formatJp(item.question)}</div>` : ""}
        <div class="ir-cando-options" role="group" aria-label="Pilihan jawaban">${optionsHtml}</div>
        ${renderCandoFeedbackHtml(ct, item, isLast)}
      `;
    } else {
      const mode = ct.inputMode === "blocks" ? "blocks" : "type";
      let answerAreaHtml = "";
      if (mode === "blocks") {
        const blocks = item.blocks && Array.isArray(item.blocks.blocks) ? item.blocks.blocks : [];
        const selected = Array.isArray(ct.blockSelected) ? ct.blockSelected : [];
        const selectedSet = new Set(selected);
        answerAreaHtml = `
          <div class="ir-drill-blocks-wrap ir-cando-blocks-wrap">
            <div class="ir-block-tray" aria-label="Susunan jawabanmu">
              ${selected.length
                ? selected.map((bIdx, pos) => {
                    const blk = blocks[bIdx];
                    return `<button type="button" class="ir-block-chip is-selected" data-cando-block-remove="${pos}" title="Ketuk untuk hapus blok">${esc(blk ? blk.text : "")}</button>`;
                  }).join("")
                : `<span class="ir-block-placeholder">Ketuk blok kana di bawah untuk menyusun jawaban…</span>`}
            </div>
            <div class="ir-block-pool" role="group" aria-label="Pilihan blok kana">
              ${blocks.map((blk, bIdx) => {
                const isUsed = selectedSet.has(bIdx);
                return `<button type="button" class="ir-block-chip ${isUsed ? "is-used" : ""}" data-cando-block-pick="${bIdx}" ${isUsed ? "disabled" : ""}>${esc(blk ? blk.text : "")}</button>`;
              }).join("")}
            </div>
            <div class="ir-block-actions">
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <button type="button" class="ir-btn ir-btn-ghost ir-btn-sm" id="btnCandoBlockBack" ${selected.length === 0 ? "disabled" : ""}>⌫ Hapus</button>
                <button type="button" class="ir-btn ir-btn-ghost ir-btn-sm" id="btnCandoBlockClear" ${selected.length === 0 ? "disabled" : ""}>↻ Ulang</button>
              </div>
              <button type="button" class="ir-btn ir-btn-primary" id="btnCandoCheckBlocks" ${selected.length === 0 ? "disabled" : ""}>Periksa</button>
            </div>
          </div>
        `;
      } else {
        answerAreaHtml = `
          <form class="ir-drill-form ir-cando-type-form" id="irCandoTypeForm">
            <input type="text" id="irCandoTypeInput" class="ir-drill-input" value="${esc(ct.input || "")}" placeholder="${store.autoKanaLive ? "Ketik romaji otomatis jadi kana, atau ketik kana langsung" : "Ketik kana (atau romaji) jawabanmu"}" autocomplete="off" autocapitalize="none" spellcheck="false" aria-label="Ketik jawaban bahasa Jepang">
            <button type="submit" class="ir-btn ir-btn-primary">Periksa</button>
          </form>
        `;
      }
      itemBodyHtml = `
        ${instrHtml}
        ${item.scenario ? `<div class="ir-cando-scenario"><span class="ir-cando-scenario-lbl">Skenario</span><p>${formatJp(item.scenario)}</p></div>` : ""}
        ${item.prompt ? `<div class="ir-cando-question">${formatJp(item.prompt)}</div>` : ""}
        ${fb ? "" : `
          <div class="ir-cando-mode-row">
            <span class="ir-cando-mode-lbl">Mode jawaban:</span>
            <div class="ir-chip-group" role="group" aria-label="Mode input jawaban">
              <button type="button" class="ir-chip ${mode === "type" ? "is-active" : ""}" data-cando-input-mode="type" aria-pressed="${mode === "type" ? "true" : "false"}">⌨️ Ketik</button>
              <button type="button" class="ir-chip ${mode === "blocks" ? "is-active" : ""}" data-cando-input-mode="blocks" aria-pressed="${mode === "blocks" ? "true" : "false"}">🧱 Blok Kana</button>
              ${mode === "type" ? `<button type="button" class="ir-chip ${store.autoKanaLive ? "is-active" : ""}" id="btnCandoAutoKana" aria-pressed="${store.autoKanaLive ? "true" : "false"}" title="Ubah romaji otomatis jadi kana saat mengetik">Auto-Kana: ${store.autoKanaLive ? "ON" : "OFF"}</button>` : ""}
            </div>
          </div>
        `}
        ${fb ? "" : answerAreaHtml}
        ${renderCandoFeedbackHtml(ct, item, isLast)}
      `;
    }

    root.innerHTML = `
      ${renderAudioBannerHtml()}
      <div class="ir-breadcrumb">
        <a class="ir-btn ir-btn-ghost" href="${backHref}">← Kembali ke Can-do</a>
        <span class="ir-badge ir-badge-verified">🧪 Uji Can-do ${esc(ct.candoNo)} · Tanpa Hint</span>
      </div>
      <section class="ir-detail-hero">
        <p class="ir-eyebrow">UJI CAN-DO ${esc(ct.candoNo)} · TANPA HINT</p>
        <h1 class="ir-detail-jp" style="font-size:clamp(19px,2.8vw,24px);">🧪 ${esc(metaCando ? metaCando.titleRomaji || metaCando.titleJp : "Uji Can-do")}</h1>
        ${metaCando ? `<div class="ir-cando-test-target">${formatJp(metaCando.titleJp)}</div>` : ""}
        <p class="ir-cando-honest-note" style="margin:8px 0 0;">Uji tanpa hint — Teruji berarti lulus simulasi web, bukan penilaian resmi/ujian lisan.</p>
      </section>
      <div class="ir-panel ir-cando-test-card">
        <div class="ir-drill-head">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span class="ir-badge ir-badge-accent">SOAL ${ct.index + 1} / ${total}</span>
            <span class="ir-badge">Can-do ${esc(ct.candoNo)}</span>
            ${typeBadge}
          </div>
          <span class="ir-badge ir-badge-ok">Benar: ${ct.results.filter((r) => r.correct).length}/${total}</span>
        </div>
        <div class="ir-progress-track" style="margin:10px 0 16px;" aria-hidden="true">
          <div class="ir-progress-fill is-verified" style="width:${progressPct}%"></div>
        </div>
        ${itemBodyHtml}
      </div>
    `;

    const playAudioBtn = document.getElementById("btnCandoPlayAudio");
    if (playAudioBtn && item.type === "audio-choice" && item.audio) {
      playAudioBtn.addEventListener("click", () => {
        speakJp(item.audio, playAudioBtn, 0);
      });
    }

    root.querySelectorAll("[data-cando-opt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const cur = ui.candoTest;
        if (cur.feedback || cur.done) return;
        const itemNow = cur.items[cur.index];
        if (!itemNow) return;
        const picked = Number(btn.dataset.candoOpt);
        if (!Number.isInteger(picked)) return;
        const correct = picked === Number(itemNow.answer);
        cur.picked = picked;
        handleCandoAnswer(cur, itemNow, correct, "");
        renderCandoTestView();
      });
    });

    root.querySelectorAll("[data-cando-input-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const cur = ui.candoTest;
        if (cur.feedback || cur.done) return;
        const inputEl = document.getElementById("irCandoTypeInput");
        if (inputEl) cur.input = inputEl.value;
        const mode = btn.dataset.candoInputMode === "blocks" ? "blocks" : "type";
        if (cur.inputMode === mode) return;
        cur.inputMode = mode;
        cur.blockSelected = [];
        renderCandoTestView();
      });
    });

    root.querySelectorAll("[data-cando-block-pick]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const cur = ui.candoTest;
        if (cur.feedback || cur.done) return;
        const bIdx = Number(btn.dataset.candoBlockPick);
        if (!Number.isInteger(bIdx)) return;
        if (!Array.isArray(cur.blockSelected)) cur.blockSelected = [];
        if (cur.blockSelected.includes(bIdx)) return;
        cur.blockSelected.push(bIdx);
        renderCandoTestView();
      });
    });

    root.querySelectorAll("[data-cando-block-remove]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const cur = ui.candoTest;
        if (cur.feedback || cur.done) return;
        const pos = Number(btn.dataset.candoBlockRemove);
        if (!Number.isInteger(pos) || !Array.isArray(cur.blockSelected)) return;
        cur.blockSelected.splice(pos, 1);
        renderCandoTestView();
      });
    });

    const blockBackBtn = document.getElementById("btnCandoBlockBack");
    if (blockBackBtn) {
      blockBackBtn.addEventListener("click", () => {
        const cur = ui.candoTest;
        if (cur.feedback || cur.done || !Array.isArray(cur.blockSelected)) return;
        cur.blockSelected.pop();
        renderCandoTestView();
      });
    }

    const blockClearBtn = document.getElementById("btnCandoBlockClear");
    if (blockClearBtn) {
      blockClearBtn.addEventListener("click", () => {
        const cur = ui.candoTest;
        if (cur.feedback || cur.done) return;
        cur.blockSelected = [];
        renderCandoTestView();
      });
    }

    const checkBlocksBtn = document.getElementById("btnCandoCheckBlocks");
    if (checkBlocksBtn) {
      checkBlocksBtn.addEventListener("click", () => {
        const cur = ui.candoTest;
        if (cur.feedback || cur.done) return;
        const itemNow = cur.items[cur.index];
        if (!itemNow) return;
        const blocks = itemNow.blocks && Array.isArray(itemNow.blocks.blocks) ? itemNow.blocks.blocks : [];
        const selected = Array.isArray(cur.blockSelected) ? cur.blockSelected : [];
        if (!selected.length) return;
        const assembled = selected.map((bIdx) => (blocks[bIdx] ? blocks[bIdx].text : "")).join("");
        const correct = isCandoTypeAnswerCorrect(assembled, itemNow);
        cur.input = assembled;
        handleCandoAnswer(cur, itemNow, correct, assembled);
        renderCandoTestView();
      });
    }

    const autoKanaBtn = document.getElementById("btnCandoAutoKana");
    if (autoKanaBtn) {
      autoKanaBtn.addEventListener("click", () => {
        const cur = ui.candoTest;
        const el = document.getElementById("irCandoTypeInput");
        if (el) cur.input = el.value;
        store.autoKanaLive = !store.autoKanaLive;
        saveStore();
        renderCandoTestView();
      });
    }

    const typeForm = document.getElementById("irCandoTypeForm");
    const typeInput = document.getElementById("irCandoTypeInput");
    if (typeInput) {
      let isComposing = false;
      typeInput.addEventListener("compositionstart", () => { isComposing = true; });
      typeInput.addEventListener("compositionend", () => { isComposing = false; });
      typeInput.addEventListener("input", () => {
        if (store.autoKanaLive && !isComposing && typeof S.convertLiveRomajiInput === "function") {
          const rawVal = typeInput.value;
          const pos = typeInput.selectionStart;
          const converted = S.convertLiveRomajiInput(rawVal);
          if (converted !== rawVal) {
            const delta = converted.length - rawVal.length;
            typeInput.value = converted;
            if (typeof pos === "number") {
              const nextPos = Math.max(0, Math.min(converted.length, pos + delta));
              try { typeInput.setSelectionRange(nextPos, nextPos); } catch {}
            }
          }
        }
        ui.candoTest.input = typeInput.value;
      });
      if (!ui.candoTest.feedback) {
        try { typeInput.focus(); } catch {}
      }
    }
    if (typeForm) {
      typeForm.addEventListener("submit", (ev) => {
        ev.preventDefault();
        const cur = ui.candoTest;
        if (cur.feedback || cur.done) return;
        const itemNow = cur.items[cur.index];
        if (!itemNow) return;
        const typed = typeInput ? typeInput.value.trim() : String(cur.input || "").trim();
        if (!typed) return;
        cur.input = typed;
        const correct = isCandoTypeAnswerCorrect(typed, itemNow);
        handleCandoAnswer(cur, itemNow, correct, typed);
        renderCandoTestView();
      });
    }

    const retryStartBtn = document.getElementById("btnCandoRetryFromStart");
    if (retryStartBtn) {
      retryStartBtn.addEventListener("click", () => {
        stopSpeech();
        startCandoTest(ui.candoTest.candoNo);
        renderCandoTestView();
        window.scrollTo({ top: 0, behavior: "auto" });
      });
    }

    const nextBtn = document.getElementById("btnCandoNext");
    if (nextBtn) {
      try { nextBtn.focus(); } catch {}
      nextBtn.addEventListener("click", () => {
        stopSpeech();
        const cur = ui.candoTest;
        if (!cur.feedback) return;
        if (cur.index + 1 >= cur.items.length) {
          finalizeCandoTestSession(cur);
        } else {
          cur.index += 1;
          cur.picked = null;
          cur.input = "";
          cur.blockSelected = [];
          cur.feedback = null;
        }
        renderCandoTestView();
        window.scrollTo({ top: 0, behavior: "auto" });
      });
    }
  }

  /* =========================================================================
   * View 5: Kuis Skenario Gabungan & Kuis Kustom / Ujian Akhir (#/quiz-hub)
   * ========================================================================= */
  let quizHubTimerId = null;

  function clearQuizHubTimer() {
    if (quizHubTimerId !== null) {
      clearInterval(quizHubTimerId);
      quizHubTimerId = null;
    }
  }

  function formatCountdown(sec) {
    const s = Math.max(0, Math.floor(Number(sec) || 0));
    const mm = Math.floor(s / 60);
    const ss = s % 60;
    return `${String(mm).padStart(2, "0")}:${String(ss).padStart(2, "0")}`;
  }

  function startQuizHubTimerIfNeeded() {
    const qh = ui.quizHub;
    if (ui.view !== "quiz-hub" || qh.done || qh.sessionMode !== "sim" || !(qh.remainingSec > 0)) {
      clearQuizHubTimer();
      return;
    }
    if (quizHubTimerId !== null) return;
    quizHubTimerId = setInterval(() => {
      if (ui.view !== "quiz-hub" || ui.quizHub.done || ui.quizHub.sessionMode !== "sim") {
        clearQuizHubTimer();
        return;
      }
      ui.quizHub.remainingSec = Math.max(0, ui.quizHub.remainingSec - 1);
      const badge = document.getElementById("irSimTimerBadge");
      if (badge) {
        badge.textContent = `⏱️ ${formatCountdown(ui.quizHub.remainingSec)}`;
        badge.classList.toggle("is-urgent", ui.quizHub.remainingSec <= 60);
      }
      if (ui.quizHub.remainingSec <= 0) {
        clearQuizHubTimer();
        finalizeQuizHubSimSession();
        renderQuizHubView();
      }
    }, 1000);
  }

  function getCustomQuizPool(overrides) {
    const cfg = ui.quizHubConfig;
    const o = overrides && typeof overrides === "object" ? overrides : {};
    const selectedBabs = Array.isArray(o.selectedBabs) ? o.selectedBabs : cfg.selectedBabs;
    const source = o.source || cfg.source;
    const limit = Object.prototype.hasOwnProperty.call(o, "limit") ? o.limit : cfg.limit;
    const seenMap = store.seenCounts && store.seenCounts.quiz ? store.seenCounts.quiz : {};
    return buildCustomQuizPool({
      selectedBabs,
      source,
      lessonsData: LESSONS_DATA,
      candoTests: window.MNN_IRODORI_A1_CANDO_TESTS || {},
      wrongQuizIds: store.wrongQuizIds || [],
      seenMap,
      limit
    });
  }

  function startQuizHubMode(modeKey) {
    clearQuizHubTimer();
    const mode = QUIZ_HUB_MODES.find((m) => m.key === modeKey);
    if (!mode) return;
    const rawPool = getQuizPool(mode.wave);
    const seenMap = store.seenCounts && store.seenCounts.quiz ? store.seenCounts.quiz : {};
    const ordered = orderLeastSeen(rawPool, (it) => it.itemId, seenMap);
    const sliced = mode.limit ? ordered.slice(0, Math.min(mode.limit, ordered.length)) : ordered;
    const items = sliced.map((it) => {
      const prepared = prepareQuizQuestion(it);
      prepared.babNum = it.babNum;
      prepared.quizIdx = it.quizIdx;
      prepared.itemId = it.itemId;
      prepared.sourceKind = "scenario";
      return prepared;
    });
    ui.quizHubConfig.viewTab = "presets";
    ui.quizHub = {
      modeKey: mode.key,
      modeLabel: mode.label,
      sessionKind: "preset",
      sessionMode: "relax",
      items,
      index: 0,
      picked: null,
      answers: {},
      flagged: {},
      timerMin: 0,
      remainingSec: 0,
      confirmFinishOpen: false,
      reviewFilter: "all",
      results: [],
      done: false,
      unlocked: []
    };
  }

  function startCustomQuizSession() {
    clearQuizHubTimer();
    const cfg = ui.quizHubConfig;
    const rawPool = getCustomQuizPool();
    if (!rawPool.length) return;
    const items = rawPool.map((it) => {
      const prepared = prepareQuizQuestion(it);
      prepared.babNum = it.babNum;
      prepared.quizIdx = it.quizIdx;
      prepared.candoNo = it.candoNo || "";
      prepared.itemId = it.itemId;
      prepared.sourceKind = it.sourceKind || "scenario";
      prepared.instruction = it.instruction || "";
      prepared.scenario = it.scenario || "";
      prepared.materialTitle = it.materialTitle || "";
      prepared.materialLines = Array.isArray(it.materialLines) ? it.materialLines : [];
      prepared.question = it.question || "";
      prepared.audio = it.audio || "";
      prepared.explain = it.explain || "";
      return prepared;
    });
    const sourceLabels = {
      scenario: "Skenario Bab",
      "cando-choice": "Pilihan Can-Do",
      mixed: "Campuran",
      wrong: "Bank Salah"
    };
    const babCount = cfg.selectedBabs.length;
    const isSim = cfg.mode === "sim";
    const timerMin = isSim ? (Number(cfg.timerMin) || 0) : 0;
    const label = isSim
      ? `Simulasi Ujian Akhir (${babCount} bab · ${items.length} soal)`
      : `Kuis Kustom · ${sourceLabels[cfg.source] || "Campuran"} (${items.length} soal)`;
    ui.quizHub = {
      modeKey: isSim ? "custom-sim" : "custom-relax",
      modeLabel: label,
      sessionKind: "custom",
      sessionMode: isSim ? "sim" : "relax",
      items,
      index: 0,
      picked: null,
      answers: {},
      flagged: {},
      timerMin,
      remainingSec: timerMin * 60,
      confirmFinishOpen: false,
      reviewFilter: "all",
      results: [],
      done: false,
      unlocked: []
    };
    startQuizHubTimerIfNeeded();
  }

  function finalizeQuizHubSimSession() {
    clearQuizHubTimer();
    const qh = ui.quizHub;
    const scored = scoreSimulationSession(qh.items, qh.answers, qh.flagged);
    scored.results.forEach((r) => {
      if (r && r.item && r.item.itemId) {
        recordAttempt(store, "quiz", r.item.itemId, r.correct);
      }
    });
    if (qh.modeKey) {
      recordSessionHistory(store, {
        kind: "quiz-hub",
        label: qh.modeLabel || qh.modeKey,
        correct: scored.correct,
        total: scored.total,
        pct: scored.pct
      });
      saveQuizHubBest(qh.modeKey, scored.correct, scored.total);
      const unlocked = evaluateCandoAchievements(store, META);
      qh.unlocked = Array.isArray(unlocked) ? unlocked : [];
      saveStore();
    }
    qh.results = scored.results;
    qh.reviewFilter = "all";
    qh.confirmFinishOpen = false;
    qh.done = true;
  }

  function saveQuizHubBest(modeKey, correct, total) {
    const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
    const prev = store.quizScores[modeKey];
    if (!prev || pct >= Number(prev.bestPct || 0)) {
      store.quizScores[modeKey] = { correct, total, bestPct: pct };
      saveStore();
      return true;
    }
    return false;
  }

  function getQuizSourceBadgeHtml(item) {
    if (!item) return "";
    if (item.sourceKind === "reading-choice") return `<span class="ir-badge ir-badge-warn">📖 Baca${item.candoNo ? ` · CD ${esc(item.candoNo)}` : ""}</span>`;
    if (item.sourceKind === "audio-choice") return `<span class="ir-badge ir-badge-warn">🎧 Dengar${item.candoNo ? ` · CD ${esc(item.candoNo)}` : ""}</span>`;
    return "";
  }

  function renderQuizHubPromptHtml(item, revealHints) {
    if (!item) return "";
    if (item.sourceKind === "reading-choice") {
      const lines = Array.isArray(item.materialLines) ? item.materialLines : [];
      return `
        ${item.instruction ? `<p class="ir-cando-test-instr">${formatJp(item.instruction)}</p>` : ""}
        <div class="ir-cando-reading-card">
          <div class="ir-cando-reading-title">${esc(item.materialTitle || "Papan")}</div>
          <div class="ir-cando-reading-lines">
            ${lines.map((ln) => `
              <div class="ir-sign-line">
                <div class="ir-sign-jp">${formatSignJp(ln && ln.jp ? ln.jp : "")}</div>
                ${revealHints && store.showRomaji && ln && ln.romaji ? `<div class="ir-rw-romaji">${esc(ln.romaji)}</div>` : ""}
                ${revealHints && ln && ln.id ? `<div class="ir-rw-id">${esc(ln.id)}</div>` : ""}
              </div>
            `).join("")}
          </div>
          ${revealHints ? "" : `<div class="ir-cando-audio-note" style="margin-top:8px;">Baca papan di atas dulu — romaji &amp; arti Indonesia muncul saat pembahasan.</div>`}
        </div>
        ${item.question ? `<div class="ir-cando-question">${formatJp(item.question)}</div>` : ""}
      `;
    }
    if (item.sourceKind === "audio-choice") {
      return `
        ${item.instruction ? `<p class="ir-cando-test-instr">${formatJp(item.instruction)}</p>` : ""}
        ${item.scenario ? `<div class="ir-cando-scenario"><span class="ir-cando-scenario-lbl">Skenario</span><p>${formatJp(item.scenario)}</p></div>` : ""}
        ${item.audio ? `
          <div class="ir-cando-audio-row">
            <button type="button" class="ir-btn ir-btn-primary" data-speak="${esc(item.audio)}" data-idle-label="🔊 Putar Audio">🔊 Putar Audio</button>
            <span class="ir-cando-audio-note">Dengarkan audio, lalu pilih respons paling tepat.</span>
          </div>
        ` : ""}
        ${revealHints && item.audio ? `<div class="ir-cando-audio-reveal">Teks audio: <strong>${formatJp(item.audio)}</strong></div>` : ""}
      `;
    }
    return `<div style="font-size:15.5px;font-weight:700;line-height:1.75;margin-bottom:8px;">${formatJp(item.prompt || "")}</div>`;
  }

  function renderQuizHubConfigHtml() {
    const cfg = ui.quizHubConfig;
    const selectedSet = new Set(cfg.selectedBabs);
    const scenarioCount = getCustomQuizPool({ source: "scenario", limit: "all" }).length;
    const candoCount = getCustomQuizPool({ source: "cando-choice", limit: "all" }).length;
    const mixedCount = getCustomQuizPool({ source: "mixed", limit: "all" }).length;
    const wrongCount = getCustomQuizPool({ source: "wrong", limit: "all" }).length;
    const activePoolLen = getCustomQuizPool({ limit: "all" }).length;
    const sessionCount = cfg.limit === "all" ? activePoolLen : Math.min(Number(cfg.limit) || activePoolLen, activePoolLen);

    const sources = [
      ["scenario", "Skenario Bab", scenarioCount],
      ["cando-choice", "Soal Pilihan Can-Do", candoCount],
      ["mixed", "Campuran", mixedCount],
      ["wrong", "Bank Salah", wrongCount]
    ];
    const limits = [
      [10, "10"],
      [20, "20"],
      [30, "30"],
      [50, "50"],
      ["all", "Semua"]
    ];
    const timers = [
      [0, "Tanpa Timer"],
      [10, "10 menit"],
      [20, "20 menit"],
      [30, "30 menit"]
    ];

    return `
      <div class="ir-panel ir-hub-config">
        <div class="ir-hub-config-section">
          <div class="ir-hub-config-head">
            <span class="ir-control-lbl">Cakupan Bab (${cfg.selectedBabs.length}/18):</span>
            <div class="ir-chip-group">
              <button type="button" class="ir-chip" data-cfg-preset="all">Semua (1–18)</button>
              <button type="button" class="ir-chip" data-cfg-preset="w1">Gelombang 1 (1–6)</button>
              <button type="button" class="ir-chip" data-cfg-preset="w2">Gelombang 2 (7–12)</button>
              <button type="button" class="ir-chip" data-cfg-preset="w3">Gelombang 3 (13–18)</button>
              <button type="button" class="ir-chip" data-cfg-preset="clear">Kosongkan</button>
            </div>
          </div>
          <div class="ir-hub-bab-grid" role="group" aria-label="Pilih bab untuk kuis kustom">
            ${Array.from({ length: 18 }, (_, i) => i + 1).map((bab) => {
              const on = selectedSet.has(bab);
              return `<button type="button" class="ir-bab-pill ${on ? "is-active" : ""}" data-cfg-bab="${bab}" aria-pressed="${on ? "true" : "false"}">Bab ${String(bab).padStart(2, "0")}</button>`;
            }).join("")}
          </div>
        </div>

        <div class="ir-hub-config-section">
          <span class="ir-control-lbl">Sumber Soal:</span>
          <div class="ir-chip-group" role="group" aria-label="Sumber soal kuis kustom">
            ${sources.map(([id, lbl, cnt]) => `
              <button type="button" class="ir-chip ${cfg.source === id ? "is-active" : ""}" data-cfg-source="${id}" aria-pressed="${cfg.source === id ? "true" : "false"}">${esc(lbl)} (${cnt})</button>
            `).join("")}
          </div>
        </div>

        <div class="ir-hub-config-section">
          <span class="ir-control-lbl">Jumlah Soal:</span>
          <div class="ir-chip-group" role="group" aria-label="Jumlah soal kuis kustom">
            ${limits.map(([val, lbl]) => `
              <button type="button" class="ir-chip ${String(cfg.limit) === String(val) ? "is-active" : ""}" data-cfg-limit="${val}" aria-pressed="${String(cfg.limit) === String(val) ? "true" : "false"}">${esc(lbl)}</button>
            `).join("")}
          </div>
        </div>

        <div class="ir-hub-config-section">
          <span class="ir-control-lbl">Mode:</span>
          <div class="ir-chip-group" role="group" aria-label="Mode kuis kustom">
            <button type="button" class="ir-chip ${cfg.mode === "relax" ? "is-active" : ""}" data-cfg-mode="relax" aria-pressed="${cfg.mode === "relax" ? "true" : "false"}">🌿 Santai (pembahasan langsung)</button>
            <button type="button" class="ir-chip ${cfg.mode === "sim" ? "is-active" : ""}" data-cfg-mode="sim" aria-pressed="${cfg.mode === "sim" ? "true" : "false"}">🎓 Simulasi Ujian Akhir (pembahasan di akhir)</button>
          </div>
        </div>

        ${cfg.mode === "sim" ? `
          <div class="ir-hub-config-section">
            <span class="ir-control-lbl">Timer Ujian:</span>
            <div class="ir-chip-group" role="group" aria-label="Timer simulasi ujian">
              ${timers.map(([val, lbl]) => `
                <button type="button" class="ir-chip ${Number(cfg.timerMin) === val ? "is-active" : ""}" data-cfg-timer="${val}" aria-pressed="${Number(cfg.timerMin) === val ? "true" : "false"}">${esc(lbl)}</button>
              `).join("")}
            </div>
          </div>
        ` : ""}

        <div class="ir-hub-config-foot">
          <div class="ir-hub-config-summary">
            Pool tersedia: <strong>${activePoolLen} soal</strong> · Sesi ini akan memakai <strong>${sessionCount} soal</strong> (prioritas paling jarang dilihat <code>0/N</code>)
          </div>
          <button type="button" class="ir-btn ir-btn-primary" id="btnStartCustomQuiz" ${sessionCount === 0 ? "disabled" : ""}>
            ${sessionCount === 0
              ? "Pilih bab / sumber yang punya soal"
              : (cfg.mode === "sim" ? `🎓 Mulai Simulasi (${sessionCount} soal)` : `▶ Mulai Kuis Kustom (${sessionCount} soal)`)}
          </button>
        </div>
      </div>
    `;
  }

  function renderQuizHubReviewHtml(qh) {
    const total = qh.results.length;
    const wrongCount = qh.results.filter((r) => !r.correct).length;
    const flaggedCount = qh.results.filter((r) => r.flagged).length;
    const isSim = qh.sessionMode === "sim";
    const activeFilter = qh.reviewFilter === "wrong" || (isSim && qh.reviewFilter === "flagged") ? qh.reviewFilter : "all";

    const filtered = qh.results.map((r, idx) => ({ r, idx })).filter(({ r }) => {
      if (activeFilter === "wrong") return !r.correct;
      if (activeFilter === "flagged") return Boolean(r.flagged);
      return true;
    });

    const itemsHtml = filtered.length
      ? filtered.map(({ r, idx }) => {
          const item = r.item || {};
          const isUnanswered = r.unanswered || r.picked === null || r.picked === undefined;
          const statusBadge = isUnanswered
            ? `<span class="ir-badge ir-badge-warn">○ Belum Dijawab</span>`
            : r.correct
            ? `<span class="ir-badge ir-badge-ok">✓ Benar</span>`
            : `<span class="ir-badge ir-badge-danger">✕ Salah</span>`;
          return `
            <div class="ir-review-item ${r.correct ? "is-ok" : "is-wrong"}">
              <div style="min-width:0;flex:1;">
                <div class="ir-review-meta">
                  ${statusBadge}
                  <span class="ir-badge">Bab ${String(item.babNum || 0).padStart(2, "0")}</span>
                  ${getQuizSourceBadgeHtml(item)}
                  ${r.flagged ? `<span class="ir-badge ir-badge-warn">🚩 Ragu-ragu</span>` : ""}
                  <span style="font-size:11.5px;color:var(--ir-ink-muted);">Soal ${idx + 1}</span>
                </div>
                ${renderQuizHubPromptHtml(item, true)}
                ${renderFullChoiceReviewOptions(item, isUnanswered ? null : r.picked)}
                ${item.explain ? `<div style="font-size:12.5px;color:var(--ir-ink-muted);margin-top:6px;line-height:1.65;">${formatJp(item.explain)}</div>` : ""}
              </div>
              ${item.audio ? `<button type="button" class="ir-btn-audio" data-speak="${esc(item.audio)}" title="Dengar audio">🔊</button>` : ""}
            </div>
          `;
        }).join("")
      : `<p class="ir-empty-note">${activeFilter === "flagged" ? "Tidak ada soal yang ditandai ragu-ragu." : "Tidak ada soal salah! Luar biasa."}</p>`;

    return `
      <div class="ir-panel">
        <div class="ir-panel-head-row">
          <h3 style="margin:0;">Pembahasan Lengkap (${total} soal)</h3>
          <div class="ir-chip-group" role="group" aria-label="Filter pembahasan kuis">
            <button type="button" class="ir-chip ${activeFilter === "all" ? "is-active" : ""}" data-hub-review-filter="all">Semua (${total})</button>
            <button type="button" class="ir-chip ${activeFilter === "wrong" ? "is-active" : ""}" data-hub-review-filter="wrong">Salah Saja (${wrongCount})</button>
            ${isSim ? `<button type="button" class="ir-chip ${activeFilter === "flagged" ? "is-active" : ""}" data-hub-review-filter="flagged">🚩 Ragu-ragu (${flaggedCount})</button>` : ""}
          </div>
        </div>
        <div class="ir-review-list">${itemsHtml}</div>
      </div>
    `;
  }

  function renderQuizHubView() {
    const root = document.getElementById("irodoriRoot");
    if (!root) return;

    const qh = ui.quizHub;
    const cfg = ui.quizHubConfig;
    const inSession = Boolean(qh.modeKey && (qh.items.length > 0 || qh.done));
    const viewTab = cfg.viewTab === "custom" ? "custom" : "presets";
    const activePreset = QUIZ_HUB_MODES.find((m) => m.key === qh.modeKey) || null;
    const sessionLabel = qh.modeLabel || (activePreset ? activePreset.label : "Kuis Gabungan");

    const modeTabsHtml = `
      <div class="ir-hub-tabs" role="tablist" aria-label="Mode Kuis Skenario">
        <button type="button" role="tab" aria-selected="${viewTab === "presets" ? "true" : "false"}" class="ir-tab ${viewTab === "presets" ? "is-active" : ""}" data-hub-tab="presets">⚡ Preset Cepat</button>
        <button type="button" role="tab" aria-selected="${viewTab === "custom" ? "true" : "false"}" class="ir-tab ${viewTab === "custom" ? "is-active" : ""}" data-hub-tab="custom">⚙️ Kuis Kustom / Ujian Akhir</button>
      </div>
    `;

    const modeGridHtml = `
      <div class="ir-hub-modes">
        ${QUIZ_HUB_MODES.map((m) => {
          const poolLen = getQuizPool(m.wave).length;
          const count = m.limit ? Math.min(m.limit, poolLen) : poolLen;
          const best = store.quizScores[m.key];
          const isActive = qh.sessionKind === "preset" && qh.modeKey === m.key && !qh.done;
          const isDisabled = m.key === "wrong" && poolLen === 0;
          const title = m.key === "wrong" ? `${m.label} (${poolLen})` : m.label;
          return `
            <button type="button" class="ir-hub-mode-card ${isActive ? "is-active" : ""}" data-hub-mode="${esc(m.key)}" ${isDisabled ? "disabled" : ""}>
              <div class="ir-hub-mode-top">
                <span class="ir-hub-mode-title">${esc(title)}</span>
                <span class="ir-badge ${m.key === "wrong" && poolLen > 0 ? "ir-badge-danger" : "ir-badge-accent"}">${count} soal</span>
              </div>
              <div class="ir-hub-mode-foot">
                ${m.key === "wrong"
                  ? `<span style="font-size:11.5px;color:var(--ir-ink-muted);">${poolLen > 0 ? "Fokus perbaiki salahmu" : "Belum ada catatan salah"}</span>`
                  : best
                  ? `<span class="ir-badge ir-badge-ok">✓ Terbaik: ${Number(best.bestPct) || 0}% (${Number(best.correct) || 0}/${Number(best.total) || 0})</span>`
                  : `<span style="font-size:11.5px;color:var(--ir-ink-muted);">Belum dikerjakan</span>`}
                <span style="font-size:12px;font-weight:700;color:var(--ir-accent-strong);">${isDisabled ? "Kosong" : "Mulai →"}</span>
              </div>
            </button>
          `;
        }).join("")}
      </div>
    `;

    let sessionHtml = "";
    let modalHtml = "";

    if (!inSession) {
      if (viewTab === "presets") {
        sessionHtml = `
          <div class="ir-panel ir-placeholder">
            <div class="ir-placeholder-icon" aria-hidden="true">🎯</div>
            <h3>Pilih mode kuis skenario di atas</h3>
            <p>Semua soal diurutkan dari yang paling jarang dilihat &amp; opsi ABCD diacak otomatis. Lengkap dengan audio, romaji <code>R: ON/OFF</code>, dan pembahasan langsung.</p>
          </div>
        `;
      } else {
        sessionHtml = "";
      }
    } else if (!qh.items.length) {
      sessionHtml = `
        <div class="ir-panel ir-placeholder">
          <div class="ir-placeholder-icon" aria-hidden="true">🎉</div>
          <h3>Soal belum tersedia untuk mode ini</h3>
          <p>${qh.modeKey === "wrong" ? "Tidak ada soal kuis di Bank Salah. Bagus sekali!" : "Pilih mode atau kombinasi bab/sumber lain untuk memulai."}</p>
        </div>
      `;
    } else if (qh.done) {
      const total = qh.results.length;
      const correct = qh.results.filter((r) => r.correct).length;
      const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
      const best = store.quizScores[qh.modeKey];
      const flaggedTotal = qh.results.filter((r) => r.flagged).length;
      const unansweredTotal = qh.results.filter((r) => r.unanswered).length;
      const hubUnlocked = Array.isArray(qh.unlocked) ? qh.unlocked : [];
      const hubUnlockedHtml = hubUnlocked.length
        ? `
          <div class="ir-ach-new-wrap" style="margin-bottom:14px;text-align:left;">
            <div class="ir-eyebrow" style="margin-bottom:6px;text-align:center;">🏆 PENCAPAIAN BARU</div>
            <div class="ir-achievement-grid">
              ${hubUnlocked.map((a) => `
                <div class="ir-achievement-card is-unlocked">
                  <span class="ir-ach-icon" aria-hidden="true">${esc(a.icon || "🏆")}</span>
                  <div style="min-width:0;">
                    <div class="ir-ach-title">${esc(a.title || "")}</div>
                    <div class="ir-ach-desc">${esc(a.desc || "")}</div>
                  </div>
                </div>
              `).join("")}
            </div>
          </div>
        `
        : "";
      sessionHtml = `
        <div class="ir-panel ir-summary-panel">
          <p class="ir-eyebrow">HASIL · ${esc(sessionLabel.toUpperCase())}</p>
          <div class="ir-summary-score">${correct} / ${total} <span>(${pct}%)</span></div>
          <p class="ir-hero-lead" style="margin:6px auto 14px;">
            ${pct >= 80 ? "Luar biasa! Pemahaman skenario hidup & kerja kamu sangat kuat." : "Kerja bagus! Pelajari pembahasan lengkap A/B/C/D di bawah lalu ulangi untuk menaikkan skor terbaik."}
          </p>
          <div style="display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin-bottom:14px;">
            ${best ? `<span class="ir-badge ir-badge-ok">Skor terbaik tersimpan: ${Number(best.bestPct) || 0}% (${Number(best.correct) || 0}/${Number(best.total) || 0})</span>` : ""}
            ${qh.sessionMode === "sim" && unansweredTotal > 0 ? `<span class="ir-badge ir-badge-warn">Belum dijawab: ${unansweredTotal}</span>` : ""}
            ${qh.sessionMode === "sim" && flaggedTotal > 0 ? `<span class="ir-badge ir-badge-warn">🚩 Ragu-ragu: ${flaggedTotal}</span>` : ""}
          </div>
          ${hubUnlockedHtml}
          <div class="ir-quick-actions" style="justify-content:center;">
            <button type="button" class="ir-btn ir-btn-primary" id="btnHubRetry">↻ Ulangi Sesi Ini</button>
            <button type="button" class="ir-btn" id="btnHubClear">${qh.sessionKind === "custom" ? "Ubah Pengaturan" : "Pilih Mode Lain"}</button>
            <a class="ir-btn ir-btn-ghost" href="#/stats">📊 Statistik &amp; Bank Salah</a>
          </div>
        </div>
        ${renderQuizHubReviewHtml(qh)}
      `;
    } else if (qh.sessionMode === "sim") {
      const item = qh.items[qh.index];
      const total = qh.items.length;
      const picked = Object.prototype.hasOwnProperty.call(qh.answers, qh.index) ? qh.answers[qh.index] : null;
      const isFlagged = Boolean(qh.flagged[qh.index]);
      const answeredCount = qh.items.reduce((acc, _, i) => acc + (Object.prototype.hasOwnProperty.call(qh.answers, i) ? 1 : 0), 0);
      const unansweredCount = total - answeredCount;
      const flaggedCount = qh.items.reduce((acc, _, i) => acc + (qh.flagged[i] ? 1 : 0), 0);

      sessionHtml = `
        <div class="ir-panel">
          <div class="ir-drill-head">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <span class="ir-badge ir-badge-accent">SOAL ${qh.index + 1} / ${total}</span>
              <span class="ir-badge">Bab ${String(item.babNum || 0).padStart(2, "0")}</span>
              ${getQuizSourceBadgeHtml(item)}
              <span class="ir-badge">Terjawab: ${answeredCount}/${total}</span>
            </div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              ${qh.timerMin > 0 ? `<span class="ir-sim-timer ${qh.remainingSec <= 60 ? "is-urgent" : ""}" id="irSimTimerBadge">⏱️ ${formatCountdown(qh.remainingSec)}</span>` : `<span class="ir-badge">Tanpa Timer</span>`}
              ${item.sourceKind !== "audio-choice" && item.audio ? `<button type="button" class="ir-btn-audio" data-speak="${esc(item.audio)}" data-idle-label="🔊 Dengar Skenario">🔊 Dengar Skenario</button>` : ""}
            </div>
          </div>

          <div style="margin-top:12px;">
            ${renderQuizHubPromptHtml(item, false)}
          </div>

          <div class="ir-cando-options" role="group" aria-label="Pilihan jawaban simulasi">
            ${item.options.map((opt, oi) => {
              const cls = picked === oi ? "ir-quiz-opt is-selected" : "ir-quiz-opt";
              const rText = (item.optionRomajis && item.optionRomajis[oi]) || "";
              return `
                <button type="button" class="${cls}" data-sim-opt="${oi}">
                  <strong>${String.fromCharCode(65 + oi)}.</strong>
                  <span style="display:flex;flex-direction:column;gap:2px;min-width:0;">
                    <span style="line-height:1.65;">${formatJp(opt)}</span>
                    ${store.showRomaji && rText ? `<span style="font-size:11.5px;color:var(--ir-accent-strong);font-style:italic;">${esc(rText)}</span>` : ""}
                  </span>
                </button>
              `;
            }).join("")}
          </div>

          <div class="ir-sim-actions-row">
            <button type="button" class="ir-btn ${isFlagged ? "ir-btn-warn" : "ir-btn-ghost"}" id="btnSimFlag" aria-pressed="${isFlagged ? "true" : "false"}">${isFlagged ? "🚩 Ragu-ragu (Aktif)" : "🚩 Tandai Ragu-ragu"}</button>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button type="button" class="ir-btn" id="btnSimPrev" ${qh.index <= 0 ? "disabled" : ""}>← Sebelumnya</button>
              <button type="button" class="ir-btn ir-btn-primary" id="btnSimNext" ${qh.index >= total - 1 ? "disabled" : ""}>Berikutnya →</button>
            </div>
          </div>
        </div>

        <div class="ir-panel ir-sim-nav-panel">
          <div class="ir-panel-head-row">
            <h3 style="margin:0;font-size:14px;">Navigator Nomor Soal</h3>
            <div class="ir-sim-legend">
              <span class="ir-sim-leg"><span class="ir-sim-dot is-answered"></span>Terjawab (${answeredCount})</span>
              <span class="ir-sim-leg"><span class="ir-sim-dot"></span>Belum (${unansweredCount})</span>
              <span class="ir-sim-leg"><span class="ir-sim-dot is-flagged"></span>Ragu (${flaggedCount})</span>
            </div>
          </div>
          <div class="ir-sim-nav-grid" role="group" aria-label="Lompat ke nomor soal">
            ${qh.items.map((_, i) => {
              const cls = [
                "ir-sim-num",
                i === qh.index ? "is-current" : "",
                Object.prototype.hasOwnProperty.call(qh.answers, i) ? "is-answered" : "",
                qh.flagged[i] ? "is-flagged" : ""
              ].filter(Boolean).join(" ");
              return `<button type="button" class="${cls}" data-sim-jump="${i}" aria-label="Soal ${i + 1}${qh.flagged[i] ? ", ditandai ragu-ragu" : ""}">${i + 1}${qh.flagged[i] ? "🚩" : ""}</button>`;
            }).join("")}
          </div>
          <div class="ir-sim-finish-zone">
            <span style="font-size:12px;color:var(--ir-ink-muted);">Periksa kembali soal yang ditandai sebelum menyelesaikan ujian.</span>
            <button type="button" class="ir-btn ir-btn-danger" id="btnSimOpenFinish">Selesai &amp; Nilai Ujian</button>
          </div>
        </div>
      `;

      if (qh.confirmFinishOpen) {
        modalHtml = `
          <div class="ir-modal-backdrop" id="irSimModalBackdrop">
            <div class="ir-modal-dialog" role="dialog" aria-modal="true" aria-labelledby="irSimModalTitle">
              <h3 id="irSimModalTitle" style="margin:0 0 6px;">Konfirmasi Selesai Ujian</h3>
              <p style="margin:0 0 12px;font-size:13px;color:var(--ir-ink-muted);">Setelah diselesaikan, jawaban tidak dapat diubah dan pembahasan lengkap akan ditampilkan.</p>
              <div class="ir-sim-modal-stats">
                <div class="ir-sim-modal-stat is-ok"><strong>${answeredCount}</strong><span>Terjawab</span></div>
                <div class="ir-sim-modal-stat ${unansweredCount > 0 ? "is-warn" : ""}"><strong>${unansweredCount}</strong><span>Belum Dijawab</span></div>
                <div class="ir-sim-modal-stat ${flaggedCount > 0 ? "is-warn" : ""}"><strong>${flaggedCount}</strong><span>Ragu-ragu</span></div>
              </div>
              <div class="ir-sim-modal-actions">
                <button type="button" class="ir-btn" id="btnSimModalCancel">Lanjut Kerjakan</button>
                <button type="button" class="ir-btn ir-btn-primary" id="btnSimModalConfirm">Ya, Selesaikan &amp; Nilai</button>
              </div>
            </div>
          </div>
        `;
      }
    } else {
      const item = qh.items[qh.index];
      const total = qh.items.length;
      const answeredCount = qh.results.length;
      const correctCount = qh.results.filter((r) => r.correct).length;
      const pctBar = Math.round(((qh.picked !== null ? qh.index + 1 : qh.index) / total) * 100);
      const isLast = qh.index + 1 >= total;

      sessionHtml = `
        <div class="ir-panel">
          <div class="ir-drill-head">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <span class="ir-badge ir-badge-accent">SOAL ${qh.index + 1} / ${total}</span>
              <span class="ir-badge">Bab ${String(item.babNum || 0).padStart(2, "0")}</span>
              ${getQuizSourceBadgeHtml(item)}
              <span class="ir-badge">${esc(sessionLabel)}</span>
              ${store.streak > 0 ? `<span class="ir-badge ir-badge-warn">🔥 ${store.streak}</span>` : ""}
            </div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <span class="ir-badge ir-badge-ok">Benar: ${correctCount}/${answeredCount}</span>
              ${item.sourceKind !== "audio-choice" && item.audio ? `<button type="button" class="ir-btn-audio" data-speak="${esc(item.audio)}" data-idle-label="🔊 Dengar Skenario">🔊 Dengar Skenario</button>` : ""}
            </div>
          </div>
          <div class="ir-progress-track" style="margin:10px 0 16px;" aria-hidden="true">
            <div class="ir-progress-fill" style="width:${pctBar}%"></div>
          </div>

          ${renderQuizHubPromptHtml(item, qh.picked !== null)}

          ${item.options.map((opt, oi) => {
            let cls = "ir-quiz-opt";
            if (qh.picked !== null) {
              if (oi === item.answer) cls += " is-correct";
              else if (qh.picked === oi) cls += " is-wrong";
            }
            const rText = (item.optionRomajis && item.optionRomajis[oi]) || "";
            return `
              <button type="button" class="${cls}" data-hub-opt="${oi}" ${qh.picked !== null ? "disabled" : ""}>
                <strong>${String.fromCharCode(65 + oi)}.</strong>
                <span style="display:flex;flex-direction:column;gap:2px;min-width:0;">
                  <span style="line-height:1.65;">${formatJp(opt)}</span>
                  ${store.showRomaji && rText ? `<span style="font-size:11.5px;color:var(--ir-accent-strong);font-style:italic;">${esc(rText)}</span>` : ""}
                </span>
              </button>
            `;
          }).join("")}

          ${qh.picked !== null ? `
            <div class="ir-drill-feedback ${qh.picked === item.answer ? "is-correct" : "is-wrong"}" style="margin-top:14px;">
              <div class="ir-drill-fb-title">${qh.picked === item.answer ? "✓ Jawaban benar!" : `✕ Kurang tepat. Jawaban yang benar: ${String.fromCharCode(65 + item.answer)}.`}</div>
              ${item.explain ? `<p style="margin:6px 0 0;font-size:13px;line-height:1.7;">${formatJp(item.explain)}</p>` : ""}
              <div style="margin-top:12px;display:flex;justify-content:flex-end;">
                <button type="button" class="ir-btn ir-btn-primary" id="btnHubNext">${isLast ? "Lihat Hasil →" : "Soal Berikutnya →"}</button>
              </div>
            </div>
          ` : ""}
        </div>
      `;
    }

    root.innerHTML = `
      ${renderAudioBannerHtml()}
      <div class="ir-breadcrumb">
        <a class="ir-btn ir-btn-ghost" href="#/">← Peta 9 Topik</a>
        <a class="ir-btn ir-btn-ghost" href="#/drill">🎧 Latihan Ketik Kana</a>
      </div>

      <section class="ir-detail-hero">
        <p class="ir-eyebrow">EVALUASI GABUNGAN · SKENARIO &amp; SIMULASI UJIAN AKHIR</p>
        <h1 class="ir-detail-jp" style="font-size:clamp(20px,3vw,25px);">🎯 Kuis Skenario Gabungan</h1>
        <p class="ir-hero-lead" style="margin:4px 0 0;">
          Pilih <strong>Preset Cepat</strong> atau rakit sendiri <strong>Kuis Kustom / Simulasi Ujian Akhir</strong> (bebas pilih bab, sumber soal Can-Do + Skenario, timer opsional, &amp; tanda ragu-ragu).
        </p>
      </section>

      ${inSession && !qh.done ? "" : modeTabsHtml}
      ${!inSession ? (viewTab === "presets" ? modeGridHtml : renderQuizHubConfigHtml()) : ""}
      ${sessionHtml}
      ${modalHtml}
    `;

    startQuizHubTimerIfNeeded();

    root.querySelectorAll("[data-hub-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextTab = btn.dataset.hubTab === "custom" ? "custom" : "presets";
        if (ui.quizHubConfig.viewTab === nextTab && !inSession) return;
        stopSpeech();
        clearQuizHubTimer();
        ui.quizHubConfig.viewTab = nextTab;
        ui.quizHub.modeKey = null;
        ui.quizHub.items = [];
        ui.quizHub.done = false;
        ui.quizHub.confirmFinishOpen = false;
        renderQuizHubView();
      });
    });

    root.querySelectorAll("[data-hub-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        stopSpeech();
        startQuizHubMode(btn.dataset.hubMode);
        renderQuizHubView();
      });
    });

    root.querySelectorAll("[data-cfg-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const p = btn.dataset.cfgPreset;
        if (p === "all") cfg.selectedBabs = Array.from({ length: 18 }, (_, i) => i + 1);
        else if (p === "w1") cfg.selectedBabs = [1, 2, 3, 4, 5, 6];
        else if (p === "w2") cfg.selectedBabs = [7, 8, 9, 10, 11, 12];
        else if (p === "w3") cfg.selectedBabs = [13, 14, 15, 16, 17, 18];
        else if (p === "clear") cfg.selectedBabs = [];
        renderQuizHubView();
      });
    });

    root.querySelectorAll("[data-cfg-bab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const num = Number(btn.dataset.cfgBab);
        if (!Number.isInteger(num)) return;
        const set = new Set(cfg.selectedBabs);
        if (set.has(num)) set.delete(num);
        else set.add(num);
        cfg.selectedBabs = Array.from(set).sort((a, b) => a - b);
        renderQuizHubView();
      });
    });

    root.querySelectorAll("[data-cfg-source]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const src = btn.dataset.cfgSource;
        cfg.source = ["scenario", "cando-choice", "mixed", "wrong"].includes(src) ? src : "mixed";
        renderQuizHubView();
      });
    });

    root.querySelectorAll("[data-cfg-limit]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const raw = btn.dataset.cfgLimit;
        cfg.limit = raw === "all" ? "all" : Number(raw) || 20;
        renderQuizHubView();
      });
    });

    root.querySelectorAll("[data-cfg-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        cfg.mode = btn.dataset.cfgMode === "sim" ? "sim" : "relax";
        renderQuizHubView();
      });
    });

    root.querySelectorAll("[data-cfg-timer]").forEach((btn) => {
      btn.addEventListener("click", () => {
        cfg.timerMin = Number(btn.dataset.cfgTimer) || 0;
        renderQuizHubView();
      });
    });

    const startCustomBtn = document.getElementById("btnStartCustomQuiz");
    if (startCustomBtn) {
      startCustomBtn.addEventListener("click", () => {
        stopSpeech();
        startCustomQuizSession();
        renderQuizHubView();
        window.scrollTo({ top: 0, behavior: "auto" });
      });
    }

    root.querySelectorAll("[data-hub-opt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (ui.quizHub.picked !== null) return;
        const item = ui.quizHub.items[ui.quizHub.index];
        if (!item) return;
        const picked = Number(btn.dataset.hubOpt);
        const correct = picked === item.answer;
        ui.quizHub.picked = picked;
        ui.quizHub.results.push({ item, picked, correct, flagged: false, unanswered: false });
        recordAttempt(store, "quiz", item.itemId, correct);
        saveStore();
        renderQuizHubView();
      });
    });

    const nextBtn = document.getElementById("btnHubNext");
    if (nextBtn) {
      try { nextBtn.focus(); } catch {}
      nextBtn.addEventListener("click", () => {
        if (ui.quizHub.index + 1 >= ui.quizHub.items.length) {
          const total = ui.quizHub.results.length;
          const correct = ui.quizHub.results.filter((r) => r.correct).length;
          const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
          if (ui.quizHub.modeKey) {
            recordSessionHistory(store, {
              kind: "quiz-hub",
              label: sessionLabel,
              correct,
              total,
              pct
            });
            saveQuizHubBest(ui.quizHub.modeKey, correct, total);
            const unlocked = evaluateCandoAchievements(store, META);
            ui.quizHub.unlocked = Array.isArray(unlocked) ? unlocked : [];
            saveStore();
          }
          ui.quizHub.reviewFilter = "all";
          ui.quizHub.done = true;
        } else {
          ui.quizHub.index += 1;
          ui.quizHub.picked = null;
        }
        stopSpeech();
        renderQuizHubView();
      });
    }

    root.querySelectorAll("[data-sim-opt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const picked = Number(btn.dataset.simOpt);
        if (!Number.isInteger(picked)) return;
        ui.quizHub.answers[ui.quizHub.index] = picked;
        renderQuizHubView();
      });
    });

    const simFlagBtn = document.getElementById("btnSimFlag");
    if (simFlagBtn) {
      simFlagBtn.addEventListener("click", () => {
        const i = ui.quizHub.index;
        ui.quizHub.flagged[i] = !ui.quizHub.flagged[i];
        renderQuizHubView();
      });
    }

    const simPrevBtn = document.getElementById("btnSimPrev");
    if (simPrevBtn) {
      simPrevBtn.addEventListener("click", () => {
        if (ui.quizHub.index > 0) {
          stopSpeech();
          ui.quizHub.index -= 1;
          renderQuizHubView();
        }
      });
    }

    const simNextBtn = document.getElementById("btnSimNext");
    if (simNextBtn) {
      simNextBtn.addEventListener("click", () => {
        if (ui.quizHub.index < ui.quizHub.items.length - 1) {
          stopSpeech();
          ui.quizHub.index += 1;
          renderQuizHubView();
        }
      });
    }

    root.querySelectorAll("[data-sim-jump]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = Number(btn.dataset.simJump);
        if (Number.isInteger(target) && target >= 0 && target < ui.quizHub.items.length) {
          stopSpeech();
          ui.quizHub.index = target;
          renderQuizHubView();
          window.scrollTo({ top: 0, behavior: "auto" });
        }
      });
    });

    const openFinishBtn = document.getElementById("btnSimOpenFinish");
    if (openFinishBtn) {
      openFinishBtn.addEventListener("click", () => {
        ui.quizHub.confirmFinishOpen = true;
        renderQuizHubView();
      });
    }

    const modalBackdrop = document.getElementById("irSimModalBackdrop");
    if (modalBackdrop) {
      modalBackdrop.addEventListener("click", (ev) => {
        if (ev.target === modalBackdrop) {
          ui.quizHub.confirmFinishOpen = false;
          renderQuizHubView();
        }
      });
    }

    const modalCancelBtn = document.getElementById("btnSimModalCancel");
    if (modalCancelBtn) {
      try { modalCancelBtn.focus(); } catch {}
      modalCancelBtn.addEventListener("click", () => {
        ui.quizHub.confirmFinishOpen = false;
        renderQuizHubView();
      });
    }

    const modalConfirmBtn = document.getElementById("btnSimModalConfirm");
    if (modalConfirmBtn) {
      modalConfirmBtn.addEventListener("click", () => {
        stopSpeech();
        finalizeQuizHubSimSession();
        renderQuizHubView();
        window.scrollTo({ top: 0, behavior: "auto" });
      });
    }

    root.querySelectorAll("[data-hub-review-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const f = btn.dataset.hubReviewFilter;
        ui.quizHub.reviewFilter = f === "wrong" || f === "flagged" ? f : "all";
        renderQuizHubView();
      });
    });

    const retryBtn = document.getElementById("btnHubRetry");
    if (retryBtn && ui.quizHub.modeKey) {
      retryBtn.addEventListener("click", () => {
        stopSpeech();
        clearQuizHubTimer();
        if (ui.quizHub.sessionKind === "custom") startCustomQuizSession();
        else startQuizHubMode(ui.quizHub.modeKey);
        renderQuizHubView();
        window.scrollTo({ top: 0, behavior: "auto" });
      });
    }

    const clearBtn = document.getElementById("btnHubClear");
    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        stopSpeech();
        clearQuizHubTimer();
        ui.quizHub.modeKey = null;
        ui.quizHub.items = [];
        ui.quizHub.done = false;
        ui.quizHub.picked = null;
        ui.quizHub.results = [];
        ui.quizHub.confirmFinishOpen = false;
        renderQuizHubView();
      });
    }

    root.querySelectorAll("[data-speak]").forEach((btn) => {
      btn.addEventListener("click", () => speakJp(btn.dataset.speak, btn, 0));
    });
  }

  /* =========================================================================
   * View 6: Buku Saku, Rambu Papan & Simulasi Praktik (#/pocket)
   * ========================================================================= */
  function getTaskValues(task) {
    if (!ui.pocket.taskValues[task.id]) {
      const init = {};
      (task.fields || []).forEach((f) => {
        init[f.key] = f.defaultValue != null ? String(f.defaultValue) : "";
      });
      ui.pocket.taskValues[task.id] = init;
    }
    return ui.pocket.taskValues[task.id];
  }

  function findTaskOption(task, fieldKey, val) {
    const field = (task.fields || []).find((f) => f.key === fieldKey);
    if (!field || !Array.isArray(field.options)) return null;
    return field.options.find((o) => o.value === val) || field.options[0] || null;
  }

  function buildMiniTaskPreview(task) {
    const vals = getTaskValues(task);
    if (task.id === "form") {
      const name = (vals.name || "").trim() || "アディ";
      const country = (vals.country || "").trim() || "インドネシア";
      const city = (vals.city || "").trim() || "おおさか";
      const birthday = (vals.birthday || "").trim() || "5がつ 12にち";
      return {
        jp: `なまえ：${name} ／ くに：${country}\nすんでいるところ：${city} ／ たんじょうび：${birthday}`,
        audio: `なまえは ${name} です。くには ${country} です。すんでいるところは ${city} です。たんじょうびは ${birthday} です。`,
        romaji: `Namae wa ${name} desu. Kuni wa ${country} desu. Sunde iru tokoro wa ${city} desu. Tanjoubi wa ${birthday} desu.`,
        id: `Nama: ${name} · Asal: ${country} · Tinggal di: ${city} · Tanggal lahir: ${birthday}`
      };
    }
    if (task.id === "invite_reply") {
      const ev = findTaskOption(task, "event", vals.event) || { jp: "ばんごはん", romaji: "bangohan", id: "makan malam" };
      const dec = findTaskOption(task, "decision", vals.decision) || { jp: "いいですね！いきます。", romaji: "Ii desu ne! Ikimasu.", id: "Boleh! Saya ikut." };
      const rsn = findTaskOption(task, "reason", vals.reason) || { jp: "たのしみに しています。", romaji: "Tanoshimi ni shite imasu.", id: "Saya sangat menantikannya." };
      return {
        jp: `${ev.jp} の さそい、ありがとうございます。\n${dec.jp} ${rsn.jp}`,
        audio: `${ev.jp}のさそい、ありがとうございます。${dec.jp}${rsn.jp}`,
        romaji: `${ev.romaji} no sasoi, arigatou gozaimasu. ${dec.romaji} ${rsn.romaji}`,
        id: `Terima kasih atas ajakan ${ev.id}. ${dec.id} ${rsn.id}`
      };
    }
    if (task.id === "konbini_pay") {
      const dining = findTaskOption(task, "dining", vals.dining);
      const warm = findTaskOption(task, "warm", vals.warm);
      const bag = findTaskOption(task, "bag", vals.bag);
      const pay = findTaskOption(task, "payment", vals.payment);
      const parts = [dining, warm, bag, pay].filter(Boolean);
      return {
        jp: parts.map((p) => p.jp).join("\n"),
        audio: parts.map((p) => p.jp).join(" "),
        romaji: parts.map((p) => p.romaji).join(" "),
        id: parts.map((p) => p.id).join(" ")
      };
    }
    if (task.id === "ssw_confirm") {
      const act = findTaskOption(task, "action", vals.action) || { jp: "もって いきます。", romaji: "Motte ikimasu.", id: "mengantar / membawa" };
      const cnt = findTaskOption(task, "count", vals.count) || { jp: "5こ / いつつ", romaji: "goko / itsutsu", id: "5 buah / set" };
      const plc = findTaskOption(task, "place", vals.place) || { jp: "かいぎしつ", romaji: "kaigishitsu", id: "ruang rapat" };
      const cntSpeak = String(cnt.jp).split("/")[0].trim();
      const cntRom = String(cnt.romaji).split("/")[0].trim();
      return {
        jp: `わかりました！${plc.jp} で ${cntSpeak} ${act.jp} かくにん おねがいします。`,
        audio: `わかりました！${plc.jp}で ${cntSpeak} ${act.jp} かくにんおねがいします。`,
        romaji: `Wakarimashita! ${plc.romaji} de ${cntRom} ${act.romaji} Kakunin onegaishimasu.`,
        id: `Baik, dimengerti! Di ${plc.id}, ${cnt.id}, ${act.id}. Mohon konfirmasi.`
      };
    }
    return { jp: "", audio: "", romaji: "", id: "" };
  }

  function renderPocketTabBody() {
    const tab = ui.pocket.tab;
    if (tab === "emergency") {
      const list = Array.isArray(POCKET.emergencyPhrases) ? POCKET.emergencyPhrases : [];
      return `
        <div class="ir-panel">
          <h3 style="margin:0 0 6px;">🆘 Frasa Darurat &amp; Penyelamat Percakapan (${list.length})</h3>
          <p style="margin:0 0 12px;font-size:12.5px;color:var(--ir-ink-muted);">Simpan dan latih frasa ini agar tetap tenang saat bicara terlalu cepat, butuh bantuan, atau kondisi darurat.</p>
          <div class="ir-phrase-grid">
            ${list.map((p) => `
              <div class="ir-phrase-card ir-pocket-card">
                <div class="ir-pocket-sit">${esc(p.situation || "")}</div>
                <div style="display:flex;justify-content:space-between;gap:8px;align-items:flex-start;">
                  <div style="font-size:15.5px;font-weight:700;line-height:1.7;">${formatJp(p.jp || "")}</div>
                  <button type="button" class="ir-btn-audio" data-speak="${esc(p.audio || p.jp || "")}">🔊</button>
                </div>
                ${store.showRomaji && p.romaji ? `<div style="font-size:12px;color:var(--ir-accent-strong);font-style:italic;margin-top:2px;">${esc(p.romaji)}</div>` : ""}
                <div style="font-size:12.5px;color:var(--ir-ink-muted);margin-top:4px;">${esc(p.id || "")}</div>
              </div>
            `).join("")}
          </div>
        </div>
      `;
    }

    if (tab === "numbers") {
      const groups = Array.isArray(POCKET.numbersAndCounters) ? POCKET.numbersAndCounters : [];
      return groups.map((g) => `
        <div class="ir-panel">
          <h3 style="margin:0 0 4px;">${esc(g.title || "")}</h3>
          ${g.note ? `<p style="margin:0 0 12px;font-size:12.5px;color:var(--ir-ink-muted);">${esc(g.note)}</p>` : ""}
          <div class="ir-counter-grid">
            ${(g.items || []).map((it) => `
              <div class="ir-counter-item">
                <div style="min-width:0;flex:1;">
                  <div class="ir-counter-jp">${formatJp(it.jp || "")}</div>
                  ${store.showRomaji && it.romaji ? `<div class="ir-counter-romaji">${esc(it.romaji)}</div>` : ""}
                  <div class="ir-counter-id">${esc(it.id || "")}</div>
                </div>
                <button type="button" class="ir-btn-audio" data-speak="${esc(it.audio || it.jp || "")}" title="Dengar">🔊</button>
              </div>
            `).join("")}
          </div>
        </div>
      `).join("");
    }

    if (tab === "signs") {
      const allSigns = Array.isArray(POCKET.signboardGlossary) ? POCKET.signboardGlossary : [];
      const categories = [];
      allSigns.forEach((s) => {
        if (s.category && !categories.includes(s.category)) categories.push(s.category);
      });
      const q = ui.pocket.signQuery.trim().toLowerCase();
      const filtered = allSigns.filter((s) => {
        if (ui.pocket.signCategory !== "all" && s.category !== ui.pocket.signCategory) return false;
        if (!q) return true;
        const hay = `${s.category || ""} ${s.jp || ""} ${s.romaji || ""} ${s.id || ""} ${s.audio || ""}`.toLowerCase();
        return hay.includes(q);
      });
      return `
        <div class="ir-panel">
          <div class="ir-panel-head-row">
            <div>
              <h3 style="margin:0 0 2px;">🪧 Glosarium Papan &amp; Rambu Nyata (${filtered.length}/${allSigns.length})</h3>
              <p style="margin:0;font-size:12.5px;color:var(--ir-ink-muted);">Pengecualian khusus <code>keepKanji: true</code> dengan furigana penuh di atas setiap Kanji agar familier dengan rambu stasiun, toko, tempat kerja, &amp; alat rumah.</p>
            </div>
            <span class="ir-badge ir-badge-warn">Kanji + Furigana</span>
          </div>
          <div class="ir-toolbar" style="margin:12px 0;">
            <div class="ir-chip-group" role="group" aria-label="Kategori Rambu">
              <button type="button" class="ir-chip ${ui.pocket.signCategory === "all" ? "is-active" : ""}" data-sign-cat="all">Semua (${allSigns.length})</button>
              ${categories.map((cat) => `
                <button type="button" class="ir-chip ${ui.pocket.signCategory === cat ? "is-active" : ""}" data-sign-cat="${esc(cat)}">${esc(cat)}</button>
              `).join("")}
            </div>
            <input type="search" class="ir-search" id="irSignSearch" value="${esc(ui.pocket.signQuery)}" placeholder="Cari rambu, romaji, atau arti…" aria-label="Cari rambu Jepang">
          </div>
          ${filtered.length ? `
            <div class="ir-rw-grid ir-rw-signs">
              ${filtered.map((s) => `
                <div class="ir-rw-item">
                  <div class="ir-rw-item-main">
                    <div class="ir-rw-meta">
                      <span class="ir-rw-tag">${esc(s.category || "")}</span>
                    </div>
                    <div class="ir-rw-jp ir-sign-jp">${formatSignJp(s.jp || "")}</div>
                    ${store.showRomaji && s.romaji ? `<div class="ir-rw-romaji">${esc(s.romaji)}</div>` : ""}
                    <div class="ir-rw-id">${esc(s.id || "")}</div>
                  </div>
                  <button type="button" class="ir-btn-audio" data-speak="${esc(s.audio || s.jp || "")}" title="Dengar pengucapan">🔊</button>
                </div>
              `).join("")}
            </div>
          ` : `
            <div class="ir-placeholder" style="padding:24px 12px;">
              <p style="margin:0;">Tidak ada rambu yang cocok dengan pencarianmu.</p>
            </div>
          `}
        </div>
      `;
    }

    if (tab === "tasks") {
      const tasks = Array.isArray(POCKET.miniTasks) ? POCKET.miniTasks : [];
      return tasks.map((task) => {
        const vals = getTaskValues(task);
        const preview = buildMiniTaskPreview(task);
        return `
          <div class="ir-panel ir-task-card" data-task-card="${esc(task.id)}">
            <div class="ir-panel-head-row" style="margin-bottom:4px;">
              <h3 style="margin:0;">${esc(task.title || "")}</h3>
              <span class="ir-badge ir-badge-accent">${esc(task.bab || "")}</span>
            </div>
            <p style="margin:0 0 12px;font-size:12.5px;color:var(--ir-ink-muted);">${esc(task.desc || "")}</p>
            <div class="ir-task-fields">
              ${(task.fields || []).map((f) => {
                const fId = `task-${task.id}-${f.key}`;
                if (f.type === "select") {
                  return `
                    <label class="ir-field-label" for="${esc(fId)}">
                      <span>${esc(f.label || "")}</span>
                      <select class="ir-field-control" id="${esc(fId)}" data-task-id="${esc(task.id)}" data-task-key="${esc(f.key)}">
                        ${(f.options || []).map((opt) => `
                          <option value="${esc(opt.value)}" ${vals[f.key] === opt.value ? "selected" : ""}>${esc(opt.id)} (${formatJp(opt.jp)})</option>
                        `).join("")}
                      </select>
                    </label>
                  `;
                }
                return `
                  <label class="ir-field-label" for="${esc(fId)}">
                    <span>${esc(f.label || "")}</span>
                    <input type="text" class="ir-field-control" id="${esc(fId)}" value="${esc(vals[f.key] || "")}" placeholder="${esc(f.placeholder || "")}" data-task-id="${esc(task.id)}" data-task-key="${esc(f.key)}">
                  </label>
                `;
              }).join("")}
            </div>
            <div class="ir-task-preview" id="task-preview-${esc(task.id)}">
              <div class="ir-task-preview-head">
                <span class="ir-badge ir-badge-ok">Hasil Kalimat Jepang (Live)</span>
                <button type="button" class="ir-btn ir-btn-primary ir-btn-sm" data-speak="${esc(preview.audio)}" data-idle-label="🔊 Dengar Hasil">🔊 Dengar Hasil</button>
              </div>
              <div class="ir-task-preview-jp">${formatJp(preview.jp)}</div>
              ${store.showRomaji ? `<div class="ir-task-preview-romaji">${esc(preview.romaji)}</div>` : ""}
              <div class="ir-task-preview-id">${esc(preview.id)}</div>
            </div>
          </div>
        `;
      }).join("");
    }

    return "";
  }

  function updateMiniTaskPreviewDom(taskId) {
    const task = (POCKET.miniTasks || []).find((t) => t.id === taskId);
    const box = document.getElementById(`task-preview-${taskId}`);
    if (!task || !box) return;
    const preview = buildMiniTaskPreview(task);
    box.innerHTML = `
      <div class="ir-task-preview-head">
        <span class="ir-badge ir-badge-ok">Hasil Kalimat Jepang (Live)</span>
        <button type="button" class="ir-btn ir-btn-primary ir-btn-sm" data-speak="${esc(preview.audio)}" data-idle-label="🔊 Dengar Hasil">🔊 Dengar Hasil</button>
      </div>
      <div class="ir-task-preview-jp">${formatJp(preview.jp)}</div>
      ${store.showRomaji ? `<div class="ir-task-preview-romaji">${esc(preview.romaji)}</div>` : ""}
      <div class="ir-task-preview-id">${esc(preview.id)}</div>
    `;
    box.querySelectorAll("[data-speak]").forEach((btn) => {
      btn.addEventListener("click", () => speakJp(btn.dataset.speak, btn, 0));
    });
  }

  function renderPocketView() {
    const root = document.getElementById("irodoriRoot");
    if (!root) return;

    root.innerHTML = `
      ${renderAudioBannerHtml()}
      <div class="ir-breadcrumb">
        <a class="ir-btn ir-btn-ghost" href="#/">← Peta 9 Topik</a>
        <a class="ir-btn ir-btn-ghost" href="#/flashcards">🃏 Flashcard Frasa</a>
      </div>

      <section class="ir-detail-hero">
        <p class="ir-eyebrow">BUKU SAKU · SIAP PAKAI DI JEPANG</p>
        <h1 class="ir-detail-jp" style="font-size:clamp(20px,3vw,25px);">⚡ Buku Saku, Rambu Papan &amp; Simulasi Praktik</h1>
        <p class="ir-hero-lead" style="margin:4px 0 0;">
          Akses cepat frasa darurat, hitungan &amp; jam, 54 rambu papan nyata (<code>keepKanji: true</code> + furigana penuh), serta 4 simulasi kalimat interaktif.
        </p>
      </section>

      <nav class="ir-tabs" role="tablist" aria-label="Bagian Buku Saku">
        ${POCKET_TABS.map((t) => `
          <button type="button" role="tab" aria-selected="${ui.pocket.tab === t.id ? "true" : "false"}" class="ir-tab ${ui.pocket.tab === t.id ? "is-active" : ""}" data-pocket-tab="${t.id}">${esc(t.label)}</button>
        `).join("")}
      </nav>

      <div id="irPocketContent">${renderPocketTabBody()}</div>
    `;

    root.querySelectorAll("[data-pocket-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        stopSpeech();
        ui.pocket.tab = btn.dataset.pocketTab || "emergency";
        window.location.hash = `#/pocket/${ui.pocket.tab}`;
      });
    });

    root.querySelectorAll("[data-sign-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ui.pocket.signCategory = btn.dataset.signCat || "all";
        renderPocketView();
      });
    });

    const signSearch = document.getElementById("irSignSearch");
    if (signSearch) {
      signSearch.addEventListener("input", () => {
        ui.pocket.signQuery = signSearch.value;
        const pos = signSearch.selectionStart;
        renderPocketView();
        const nextEl = document.getElementById("irSignSearch");
        if (nextEl) {
          nextEl.focus();
          try { nextEl.setSelectionRange(pos, pos); } catch {}
        }
      });
    }

    root.querySelectorAll("[data-task-id][data-task-key]").forEach((el) => {
      const evt = el.tagName === "SELECT" ? "change" : "input";
      el.addEventListener(evt, () => {
        const taskId = el.dataset.taskId;
        const key = el.dataset.taskKey;
        const task = (POCKET.miniTasks || []).find((t) => t.id === taskId);
        if (!task) return;
        const vals = getTaskValues(task);
        vals[key] = el.value;
        updateMiniTaskPreviewDom(taskId);
      });
    });

    root.querySelectorAll("[data-speak]").forEach((btn) => {
      btn.addEventListener("click", () => speakJp(btn.dataset.speak, btn, 0));
    });
  }

  /* =========================================================================
   * View 7: Statistik, Wrong Bank, & Backup JSON (#/stats)
   * ========================================================================= */
  function formatHistoryTime(iso) {
    try {
      const d = new Date(iso);
      if (Number.isNaN(d.getTime())) return String(iso || "");
      return d.toLocaleString("id-ID", {
        day: "2-digit",
        month: "short",
        hour: "2-digit",
        minute: "2-digit"
      });
    } catch {
      return String(iso || "");
    }
  }

  function formatEpochTime(ms) {
    const n = Number(ms);
    if (!Number.isFinite(n) || n <= 0) return "tanggal tidak tercatat";
    try {
      return new Date(n).toLocaleString("id-ID", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      });
    } catch {
      try {
        return new Date(n).toISOString();
      } catch {
        return "tanggal tidak tercatat";
      }
    }
  }

  function getLogTypeMeta(type) {
    const map = {
      claim: { label: "Klaim ☆☆☆", cls: "ir-badge-accent" },
      test_pass: { label: "✓ Lulus Uji", cls: "ir-badge-verified" },
      test_fail: { label: "✕ Gagal Uji", cls: "ir-badge-danger" },
      reset_verified: { label: "↻ Reset Teruji", cls: "ir-badge-warn" },
      achievement: { label: "🏆 Prestasi", cls: "ir-badge-warn" }
    };
    return map[type] || { label: type || "Aktivitas", cls: "" };
  }

  function renderStatsView() {
    const root = document.getElementById("irodoriRoot");
    if (!root) return;
    const stats = summarizeStats(store);
    const totalCando = stats.cando.total || 1;
    const w3 = Math.round((stats.cando.lvl3 / totalCando) * 100);
    const w2 = Math.round((stats.cando.lvl2 / totalCando) * 100);
    const w1 = Math.round((stats.cando.lvl1 / totalCando) * 100);
    const verifiedCount = Number(stats.cando.verified) || 0;
    const pctVerified = Number(stats.cando.pctVerified) || 0;
    const achievementDefs = getAchievementDefs();
    const achievementsMap = store.achievements && typeof store.achievements === "object" ? store.achievements : {};
    const unlockedAchievementCount = achievementDefs.filter(
      (a) => a && Object.prototype.hasOwnProperty.call(achievementsMap, a.id)
    ).length;
    const logList = Array.isArray(store.candoTestLog) ? store.candoTestLog : [];
    const logLimit = 50;
    const visibleLog = logList.slice(0, logLimit);
    const lessonVerifyHtml = (META.lessons || []).map((l) => {
      const lp = getLessonProgress(l);
      const full = lp.total > 0 && lp.verified >= lp.total;
      return `<a class="ir-verify-pill ${full ? "is-full" : ""}" href="#/bab/${l.num}/cando" title="Buka Can-do Bab ${l.num}">Bab ${String(l.num).padStart(2, "0")}: <strong>${lp.verified}/${lp.total}</strong> ✅</a>`;
    }).join("");
    const achievementsHtml = achievementDefs.map((a) => {
      const unlocked = Object.prototype.hasOwnProperty.call(achievementsMap, a.id);
      const at = unlocked ? achievementsMap[a.id] : 0;
      return `
        <div class="ir-achievement-card ${unlocked ? "is-unlocked" : "is-locked"}">
          <span class="ir-ach-icon" aria-hidden="true">${esc(unlocked ? (a.icon || "🏆") : "🔒")}</span>
          <div style="min-width:0;">
            <div class="ir-ach-title">${esc(a.title || a.id)}</div>
            <div class="ir-ach-desc">${esc(a.desc || "")}</div>
            <div class="ir-ach-time">${unlocked ? `Terbuka: ${esc(formatEpochTime(at))}` : "Belum terbuka"}</div>
          </div>
        </div>
      `;
    }).join("");
    const logHtml = visibleLog.length
      ? visibleLog.map((ev) => {
          const evMeta = getLogTypeMeta(ev.type);
          return `
            <div class="ir-log-row">
              <div class="ir-log-main">
                <span class="ir-badge ${evMeta.cls}">${esc(evMeta.label)}</span>
                <strong class="ir-log-label">${esc(ev.label || ev.type || "Aktivitas")}</strong>
                ${ev.candoNo ? `<span class="ir-badge">Can-do ${esc(ev.candoNo)}</span>` : ""}
              </div>
              <div class="ir-log-meta">
                ${ev.detail ? `<span class="ir-log-detail">${esc(ev.detail)}</span>` : ""}
                <span class="ir-log-time">${esc(formatEpochTime(ev.at))}</span>
              </div>
            </div>
          `;
        }).join("")
      : `<p class="ir-empty-note">Belum ada catatan aktivitas. Klaim Can-do atau ikuti 🧪 Uji Can-do untuk mulai mencatat log.</p>`;

    const noticeHtml = ui.stats.notice
      ? `<div class="ir-notice ${ui.stats.notice.type === "error" ? "is-error" : "is-ok"}" role="status">${esc(ui.stats.notice.text)}</div>`
      : "";

    const weakHtml = stats.weakLessons && stats.weakLessons.length
      ? stats.weakLessons.map((w) => `
          <a class="ir-weak-item" href="#/bab/${w.num}">
            <div style="min-width:0;flex:1;">
              <div style="font-weight:800;font-size:13.5px;">Bab ${String(w.num).padStart(2, "0")} — ${esc(w.titleId || "")}</div>
              <div style="font-size:12px;color:var(--ir-ink-muted);margin-top:2px;">
                Can-do Mandiri: ${w.candoDone}/${w.candoTotal}
                · Kuis Terbaik: ${w.quizPct === null ? "Belum" : `${w.quizPct}%`}
                ${w.wrongCount > 0 ? ` · <strong style="color:var(--ir-danger);">${w.wrongCount} di Bank Salah</strong>` : ""}
              </div>
            </div>
            <span class="ir-badge ir-badge-accent">Buka →</span>
          </a>
        `).join("")
      : `<p style="margin:0;font-size:13px;color:var(--ir-ink-muted);">Semua bab berada dalam kondisi sangat baik! Terus jaga latihanmu.</p>`;

    const historyHtml = stats.history && stats.history.length
      ? stats.history.map((h) => `
          <div class="ir-history-row">
            <div style="min-width:0;flex:1;">
              <span class="ir-badge ${h.kind === "drill" ? "ir-badge-warn" : (h.kind === "quiz-hub" ? "ir-badge-ok" : "ir-badge-accent")}">${h.kind === "drill" ? "Ketik" : (h.kind === "quiz-hub" ? "Gabungan" : "Kuis")}</span>
              <strong style="margin-left:6px;font-size:13px;">${esc(h.label || h.kind)}</strong>
              <span class="ir-history-time">${esc(formatHistoryTime(h.at))}</span>
            </div>
            <span class="ir-badge ${h.pct >= 80 ? "ir-badge-ok" : h.pct >= 60 ? "ir-badge-warn" : "ir-badge-danger"}">${h.correct}/${h.total} (${h.pct}%)</span>
          </div>
        `).join("")
      : `<p style="margin:0;font-size:13px;color:var(--ir-ink-muted);">Belum ada riwayat sesi. Selesaikan kuis atau latihan ketik untuk mencatat progres di sini.</p>`;

    let totalDialogsStats = 0;
    let mixedDialogsStats = 0;
    let sameMaleDialogsStats = 0;
    let sameFemaleDialogsStats = 0;
    Object.keys(LESSONS_DATA).forEach((k) => {
      const ds = LESSONS_DATA[k] && Array.isArray(LESSONS_DATA[k].dialogs) ? LESSONS_DATA[k].dialogs : [];
      ds.forEach((d) => {
        totalDialogsStats += 1;
        if (AUDIO && typeof AUDIO.buildDialogSpeakerMap === "function") {
          const smap = AUDIO.buildDialogSpeakerMap(d && Array.isArray(d.lines) ? d.lines : []);
          const genders = new Set(Object.keys(smap).map((spk) => smap[spk].gender));
          if (genders.has("male") && genders.has("female")) mixedDialogsStats += 1;
          else if (genders.has("male")) sameMaleDialogsStats += 1;
          else if (genders.has("female")) sameFemaleDialogsStats += 1;
        }
      });
    });
    const voiceSummaryHtml = AUDIO && typeof AUDIO.buildDialogSpeakerMap === "function" && totalDialogsStats > 0
      ? `${mixedDialogsStats} dari ${totalDialogsStats} dialog otomatis dipasangkan ♂ ↔ ♀; ${sameMaleDialogsStats + sameFemaleDialogsStats} dialog sesama gender${sameMaleDialogsStats > 0 && sameFemaleDialogsStats === 0 ? " (pria)" : (sameFemaleDialogsStats > 0 && sameMaleDialogsStats === 0 ? " (wanita)" : "")} dibedakan suara/pitch-nya. Jika perangkat hanya punya 1 suara <code>ja-JP</code>, pembeda pitch otomatis aktif.`
      : `Suara dialog dipasangkan otomatis ♂ ↔ ♀. Jika perangkat hanya punya 1 suara <code>ja-JP</code>, pembeda pitch otomatis aktif.`;

    root.innerHTML = `
      ${renderAudioBannerHtml()}
      <div class="ir-breadcrumb">
        <a class="ir-btn ir-btn-ghost" href="#/">← Peta 9 Topik</a>
        <a class="ir-btn ir-btn-ghost" href="#/pocket">⚡ Buku Saku</a>
      </div>

      <section class="ir-detail-hero">
        <p class="ir-eyebrow">STATISTIK &amp; CADANGAN DATA (TERISOLASI)</p>
        <h1 class="ir-detail-jp" style="font-size:clamp(20px,3vw,25px);">📊 Statistik, Bank Salah &amp; Backup</h1>
        <p class="ir-hero-lead" style="margin:4px 0 0;">
          Seluruh data di halaman ini berasal eksklusif dari <code>mnn_irodori_a1_v1</code> — tidak pernah menyentuh data atau profil <strong>Minna no Nihongo N5</strong>.
        </p>
      </section>

      ${noticeHtml}

      <div class="ir-stats-grid">
        <div class="ir-panel ir-stats-dual">
          <div class="ir-eyebrow" style="margin-bottom:8px;">STATUS GANDA CAN-DO (${stats.cando.total})</div>
          <div class="ir-dual-metrics">
            <div class="ir-dual-metric">
              <div class="ir-dual-metric-head">
                <span class="ir-badge ir-badge-ok">Klaim Mandiri</span>
                <span class="ir-dual-sub">bintang manual ☆/☆☆/☆☆☆</span>
              </div>
              <div class="ir-big-metric">${stats.cando.lvl3}/${stats.cando.total} <span>(${stats.cando.pctDone}% Mandiri)</span></div>
              <div class="ir-seg-bar" aria-hidden="true">
                <span class="is-done" style="width:${w3}%"></span>
                <span class="is-almost" style="width:${w2}%"></span>
                <span class="is-help" style="width:${w1}%"></span>
              </div>
              <div class="ir-cando-breakdown" style="margin-top:10px;">
                <span class="ir-bd-item is-done">☆☆☆ Mandiri: <strong>${stats.cando.lvl3}</strong></span>
                <span class="ir-bd-item is-almost">☆☆ Hampir: <strong>${stats.cando.lvl2}</strong></span>
                <span class="ir-bd-item is-help">☆ Bantuan: <strong>${stats.cando.lvl1}</strong></span>
                <span class="ir-bd-item">Belum: <strong>${stats.cando.lvl0}</strong></span>
              </div>
            </div>
            <div class="ir-dual-metric">
              <div class="ir-dual-metric-head">
                <span class="ir-badge ir-badge-verified">✅ Teruji</span>
                <span class="ir-dual-sub">terkunci · lulus Uji Can-do tanpa hint</span>
              </div>
              <div class="ir-big-metric is-verified">✅ ${verifiedCount}/${stats.cando.total} <span>(${pctVerified}% Teruji)</span></div>
              <div class="ir-progress-track" aria-hidden="true" style="margin-top:10px;">
                <div class="ir-progress-fill is-verified" style="width:${pctVerified}%"></div>
              </div>
              <div class="ir-cando-breakdown" style="margin-top:10px;">
                <span class="ir-bd-item is-verified">✅ Teruji: <strong>${verifiedCount}</strong></span>
                <span class="ir-bd-item">Belum teruji: <strong>${Math.max(0, stats.cando.total - verifiedCount)}</strong></span>
              </div>
              <p class="ir-cando-honest-note" style="margin:8px 0 0;">Uji tanpa hint — Teruji berarti lulus simulasi web, bukan penilaian resmi/ujian lisan.</p>
            </div>
          </div>
          <div class="ir-lesson-verify-wrap">
            <div class="ir-eyebrow" style="margin-bottom:6px;">REKAP TERUJI PER BAB</div>
            <div class="ir-lesson-verify-grid">${lessonVerifyHtml}</div>
          </div>
        </div>

        <div class="ir-panel">
          <div class="ir-eyebrow" style="margin-bottom:4px;">FRASA HAFAL</div>
          <div class="ir-big-metric">${stats.phrases.mastered}/${stats.phrases.total}</div>
          <p style="margin:6px 0 10px;font-size:12.5px;color:var(--ir-ink-muted);">Frasa kunci yang ditandai hafal di Flashcard &amp; Dialog.</p>
          <a class="ir-btn ir-btn-accent ir-btn-sm" href="#/flashcards">🃏 Buka Flashcard →</a>
        </div>

        <div class="ir-panel">
          <div class="ir-eyebrow" style="margin-bottom:4px;">KOSAKATA BUKU HAFAL</div>
          <div class="ir-big-metric">${(stats.vocab && stats.vocab.mastered) || 0}/${(stats.vocab && stats.vocab.total) || 0}</div>
          <p style="margin:6px 0 10px;font-size:12.5px;color:var(--ir-ink-muted);">Kosakata buku yang ditandai hafal di tab ことば &amp; Studio.</p>
          <a class="ir-btn ir-btn-accent ir-btn-sm" href="#/flashcards/vocab">📚 Buka Kosakata →</a>
        </div>

        <div class="ir-panel">
          <div class="ir-eyebrow" style="margin-bottom:4px;">STREAK LATIHAN</div>
          <div class="ir-big-metric">🔥 ${stats.streak} <span>(Terbaik: ${stats.bestStreak})</span></div>
          <p style="margin:6px 0 0;font-size:12.5px;color:var(--ir-ink-muted);">Rentetan jawaban benar beruntun pada Kuis &amp; Latihan Ketik.</p>
        </div>

        <div class="ir-panel">
          <div class="ir-eyebrow" style="margin-bottom:4px;">BANK SALAH (WRONG BANK)</div>
          <div class="ir-big-metric">${stats.wrong.total}</div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin:8px 0;">
            <span class="ir-badge ${stats.wrong.quiz > 0 ? "ir-badge-danger" : "ir-badge-ok"}">Kuis: ${stats.wrong.quiz}</span>
            <span class="ir-badge ${stats.wrong.drill > 0 ? "ir-badge-danger" : "ir-badge-ok"}">Ketik: ${stats.wrong.drill}</span>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;">
            <a class="ir-btn ir-btn-sm" href="#/quiz-hub/wrong">🎯 Latih Kuis Salah</a>
            <a class="ir-btn ir-btn-sm" href="#/drill/wrong">🎧 Latih Ketik Salah</a>
          </div>
        </div>
      </div>

      <div class="ir-panel ir-ach-panel">
        <div class="ir-panel-head-row">
          <h3 style="margin:0;">🏆 Pencapaian &amp; Log</h3>
          <span class="ir-badge ir-badge-verified">Pencapaian: ${unlockedAchievementCount}/${achievementDefs.length}</span>
        </div>
        <p style="margin:0 0 10px;font-size:12.5px;color:var(--ir-ink-muted);">Prestasi terbuka otomatis dari klaim bintang, Uji Can-do, Kuis Bab, Kuis Gabungan, dan Latihan Ketik Kana. Semua waktu dicatat dalam zona waktu lokal perangkatmu.</p>
        <div class="ir-achievement-grid">${achievementsHtml}</div>
        <div class="ir-log-head">
          <h3 style="margin:0;">📜 Log Aktivitas Terbaru</h3>
          <span class="ir-badge">${logList.length > logLimit ? `${logLimit} dari ${logList.length} catatan` : `${logList.length} catatan`}</span>
        </div>
        <div class="ir-log-list">${logHtml}</div>
        <div class="ir-cando-reset-all">
          <div style="min-width:0;">
            <strong style="font-size:13px;">Reset Status Teruji (semua Can-do)</strong>
            <div style="font-size:12px;color:var(--ir-ink-muted);">Hanya menghapus status ✅ Teruji. Klaim bintang, prestasi, dan log tetap tersimpan.</div>
          </div>
          <div class="ir-cando-reset-all-actions">
            ${verifiedCount === 0
              ? `<button type="button" class="ir-btn ir-btn-danger ir-btn-sm" id="btnResetVerifiedArm" disabled>↻ Reset Semua Status Teruji</button>`
              : (!ui.stats.resetVerifiedArmed
                ? `<button type="button" class="ir-btn ir-btn-danger ir-btn-sm" id="btnResetVerifiedArm">↻ Reset Semua Status Teruji</button>`
                : `<button type="button" class="ir-btn ir-btn-danger-solid ir-btn-sm" id="btnResetVerifiedConfirm">Yakin? Reset Semua Status Teruji</button>
                   <button type="button" class="ir-btn ir-btn-ghost ir-btn-sm" id="btnResetVerifiedCancel">Batal</button>`)}
          </div>
        </div>
      </div>

      <div class="ir-panel">
        <h3 style="margin:0 0 10px;">5 Bab Perlu Penguatan</h3>
        <div class="ir-weak-list">${weakHtml}</div>
      </div>

      <div class="ir-panel">
        <h3 style="margin:0 0 10px;">Riwayat Sesi Terbaru (${stats.history.length}/30)</h3>
        <div class="ir-history-list">${historyHtml}</div>
      </div>

      <div class="ir-panel ir-voice-panel" id="voice-settings">
        <h3 style="margin:0 0 6px;">🎙️ Pengaturan Suara Dialog Pria (♂) &amp; Wanita (♀)</h3>
        <p style="margin:0 0 10px;font-size:12.5px;color:var(--ir-ink-muted);">
          ${voiceSummaryHtml}
        </p>
        <div class="ir-voice-status" id="irVoiceStatusText">${esc(
          AUDIO && typeof AUDIO.describeVoiceStatus === "function"
            ? AUDIO.describeVoiceStatus(getVoicePrefs())
            : "Voice router belum termuat."
        )}</div>
        <div class="ir-voice-grid">
          <label class="ir-voice-field">
            <span>♂ Suara Pria</span>
            <select id="irVoiceMaleSelect" class="ir-select-sm" aria-label="Pilih suara pria">
              <option value="">Otomatis</option>
              ${(AUDIO && typeof AUDIO.getVoices === "function" ? AUDIO.getVoices() : []).map((v) => {
                const key = AUDIO.getVoiceKey ? AUDIO.getVoiceKey(v) : (v.voiceURI || v.name || "");
                return `<option value="${esc(key)}" ${store.voiceMaleURI === key ? "selected" : ""}>${esc(v.name || key)} (${esc(v.lang || "ja-JP")})</option>`;
              }).join("")}
            </select>
          </label>
          <label class="ir-voice-field">
            <span>♀ Suara Wanita</span>
            <select id="irVoiceFemaleSelect" class="ir-select-sm" aria-label="Pilih suara wanita">
              <option value="">Otomatis</option>
              ${(AUDIO && typeof AUDIO.getVoices === "function" ? AUDIO.getVoices() : []).map((v) => {
                const key = AUDIO.getVoiceKey ? AUDIO.getVoiceKey(v) : (v.voiceURI || v.name || "");
                return `<option value="${esc(key)}" ${store.voiceFemaleURI === key ? "selected" : ""}>${esc(v.name || key)} (${esc(v.lang || "ja-JP")})</option>`;
              }).join("")}
            </select>
          </label>
        </div>
        <div class="ir-voice-actions">
          <button type="button" class="ir-chip ${store.voiceSwapGender ? "is-active" : ""}" id="btnIrodoriSwapGender">
            🔁 Tukar Suara ♂ ↔ ♀: ${store.voiceSwapGender ? "ON" : "OFF"}
          </button>
          <button type="button" class="ir-btn ir-btn-sm" id="btnTestIrMale" data-idle-label="🔊 Tes Pria (♂)">🔊 Tes Pria (♂)</button>
          <button type="button" class="ir-btn ir-btn-sm" id="btnTestIrFemale" data-idle-label="🔊 Tes Wanita (♀)">🔊 Tes Wanita (♀)</button>
        </div>
      </div>

      <div class="ir-panel">
        <h3 style="margin:0 0 6px;">Cadangan &amp; Reset Progres (<code>mnn_irodori_a1_v1</code>)</h3>
        <p style="margin:0 0 12px;font-size:12.5px;color:var(--ir-ink-muted);">Simpan file JSON agar progres Irodori A1 aman saat ganti perangkat. Reset di bawah hanya menghapus progres Irodori A1.</p>
        <div class="ir-backup-actions">
          <button type="button" class="ir-btn ir-btn-primary" id="btnExportBackup">⬇️ Export JSON</button>
          <label class="ir-btn ir-file-btn">
            ⬆️ Import JSON
            <input type="file" id="inputImportBackup" accept="application/json,.json" hidden>
          </label>
          ${!ui.stats.resetArmed
            ? `<button type="button" class="ir-btn ir-btn-danger" id="btnResetArm">🗑️ Reset Progres Irodori</button>`
            : `<button type="button" class="ir-btn ir-btn-danger-solid" id="btnResetConfirm">Konfirmasi Hapus Progres Irodori</button>
               <button type="button" class="ir-btn ir-btn-ghost" id="btnResetCancel">Batal</button>`}
        </div>
      </div>
    `;

    const maleSel = document.getElementById("irVoiceMaleSelect");
    if (maleSel) {
      maleSel.addEventListener("change", () => {
        store.voiceMaleURI = maleSel.value || "";
        saveStore();
        renderStatsView();
      });
    }
    const femaleSel = document.getElementById("irVoiceFemaleSelect");
    if (femaleSel) {
      femaleSel.addEventListener("change", () => {
        store.voiceFemaleURI = femaleSel.value || "";
        saveStore();
        renderStatsView();
      });
    }
    const swapBtn = document.getElementById("btnIrodoriSwapGender");
    if (swapBtn) {
      swapBtn.addEventListener("click", () => {
        store.voiceSwapGender = !store.voiceSwapGender;
        saveStore();
        renderStatsView();
      });
    }
    const testMale = document.getElementById("btnTestIrMale");
    if (testMale) {
      testMale.addEventListener("click", () => {
        speakJp("おはようございます。らかです。どうぞよろしく。", testMale, 0, "male", 0);
      });
    }
    const testFemale = document.getElementById("btnTestIrFemale");
    if (testFemale) {
      testFemale.addEventListener("click", () => {
        speakJp("おはようございます。ゆきです。どうぞよろしく。", testFemale, 1, "female", 0);
      });
    }

    const exportBtn = document.getElementById("btnExportBackup");
    if (exportBtn) {
      exportBtn.addEventListener("click", () => {
        try {
          const json = buildBackupJson(store);
          const dateStr = new Date().toISOString().slice(0, 10);
          const blob = new Blob([json], { type: "application/json" });
          const url = URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = url;
          a.download = `irodori-a1-backup-${dateStr}.json`;
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          setTimeout(() => URL.revokeObjectURL(url), 1000);
          ui.stats.notice = { type: "ok", text: `Cadangan berhasil diunduh: irodori-a1-backup-${dateStr}.json` };
        } catch {
          ui.stats.notice = { type: "error", text: "Gagal mengekspor file JSON cadangan." };
        }
        renderStatsView();
      });
    }

    const importInp = document.getElementById("inputImportBackup");
    if (importInp) {
      importInp.addEventListener("change", () => {
        const file = importInp.files && importInp.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          const res = parseBackupJson(String(reader.result || ""));
          if (!res || !res.ok) {
            ui.stats.notice = { type: "error", text: (res && res.error) || "Gagal membaca file cadangan." };
          } else {
            store = res.data;
            evaluateCandoAchievements(store, META);
            resetCandoTestState();
            ui.candoResetArmNo = "";
            ui.candoResetArmLesson = 0;
            ui.stats.resetVerifiedArmed = false;
            saveStore();
            syncRomajiBtn();
            syncRateBtn();
            ui.stats.resetArmed = false;
            ui.stats.notice = { type: "ok", text: "Cadangan Irodori A1 berhasil dipulihkan!" };
          }
          renderStatsView();
        };
        reader.onerror = () => {
          ui.stats.notice = { type: "error", text: "Gagal membaca file dari perangkat." };
          renderStatsView();
        };
        reader.readAsText(file);
      });
    }

    const resetArmBtn = document.getElementById("btnResetArm");
    if (resetArmBtn) {
      resetArmBtn.addEventListener("click", () => {
        ui.stats.resetArmed = true;
        ui.stats.notice = null;
        renderStatsView();
      });
    }
    const resetCancelBtn = document.getElementById("btnResetCancel");
    if (resetCancelBtn) {
      resetCancelBtn.addEventListener("click", () => {
        ui.stats.resetArmed = false;
        renderStatsView();
      });
    }
    const resetConfirmBtn = document.getElementById("btnResetConfirm");
    if (resetConfirmBtn) {
      resetConfirmBtn.addEventListener("click", () => {
        store = normalizeStore({});
        ui.quizState = {};
        clearQuizHubTimer();
        ui.drill.items = [];
        ui.drill.done = false;
        ui.quizHub.items = [];
        ui.quizHub.done = false;
        ui.quizHub.confirmFinishOpen = false;
        ui.flashcards.deck = [];
        ui.flashcards.gridFlipped = {};
        ui.vocab.search = "";
        ui.stats.resetArmed = false;
        ui.stats.resetVerifiedArmed = false;
        ui.candoResetArmNo = "";
        ui.candoResetArmLesson = 0;
        resetCandoTestState();
        saveStore();
        syncRomajiBtn();
        syncRateBtn();
        ui.stats.notice = { type: "ok", text: "Progres Irodori A1 (mnn_irodori_a1_v1) telah direset." };
        renderStatsView();
      });
    }

    const resetVerifiedArmBtn = document.getElementById("btnResetVerifiedArm");
    if (resetVerifiedArmBtn) {
      resetVerifiedArmBtn.addEventListener("click", () => {
        ui.stats.resetVerifiedArmed = true;
        renderStatsView();
      });
    }
    const resetVerifiedCancelBtn = document.getElementById("btnResetVerifiedCancel");
    if (resetVerifiedCancelBtn) {
      resetVerifiedCancelBtn.addEventListener("click", () => {
        ui.stats.resetVerifiedArmed = false;
        renderStatsView();
      });
    }
    const resetVerifiedConfirmBtn = document.getElementById("btnResetVerifiedConfirm");
    if (resetVerifiedConfirmBtn) {
      resetVerifiedConfirmBtn.addEventListener("click", () => {
        const removed = resetAllVerified(store);
        if (removed > 0) {
          appendCandoLog(store, {
            at: Date.now(),
            type: "reset_verified",
            label: "Reset semua status Teruji",
            detail: `${removed} Can-do direset · klaim bintang & prestasi tetap`
          });
        }
        ui.stats.resetVerifiedArmed = false;
        resetCandoTestState();
        saveStore();
        ui.stats.notice = { type: "ok", text: `Status Teruji ${removed} Can-do direset. Klaim bintang, prestasi, dan log tetap tersimpan.` };
        renderStatsView();
      });
    }
  }

  /* =========================================================================
   * Router & Bootstrap
   * ========================================================================= */
  function renderCurrentView() {
    syncTopNavActive();
    if (ui.view === "lesson") renderLessonView();
    else if (ui.view === "cando-test") renderCandoTestView();
    else if (ui.view === "flashcards") renderFlashcardsView();
    else if (ui.view === "drill") renderDrillView();
    else if (ui.view === "quiz-hub") renderQuizHubView();
    else if (ui.view === "pocket") renderPocketView();
    else if (ui.view === "stats") renderStatsView();
    else renderMapView();
  }

  function applyHashRoute() {
    stopSpeech();
    clearQuizHubTimer();
    const raw = String(window.location.hash || "").replace(/^#/, "");
    ui.candoResetArmNo = "";
    ui.candoResetArmLesson = 0;
    ui.stats.resetVerifiedArmed = false;
    const isCandoTestRoute = /^\/uji\/\d{1,2}\/?$/i.test(raw);
    if (!isCandoTestRoute) resetCandoTestState();

    const ujiMatch = /^\/uji\/(\d{1,2})\/?$/i.exec(raw);
    if (ujiMatch) {
      const no = String(ujiMatch[1]).padStart(2, "0");
      const alreadySame = ui.view === "cando-test" && ui.candoTest.active && ui.candoTest.candoNo === no;
      if (!alreadySame) startCandoTest(no);
      ui.view = "cando-test";
      renderCurrentView();
      window.scrollTo({ top: 0, behavior: "auto" });
      return;
    }

    const fcVocabBabMatch = /^\/flashcards\/vocab\/bab\/(\d+)\/?$/i.exec(raw);
    if (fcVocabBabMatch) {
      const num = Math.max(1, Math.min((META.lessons || []).length || 18, Number(fcVocabBabMatch[1])));
      ui.view = "flashcards";
      resetFlashcards(`bab-${num}`, ui.flashcards.status, false, [num], "vocab");
      renderCurrentView();
      window.scrollTo({ top: 0, behavior: "auto" });
      return;
    }
    if (/^\/flashcards\/vocab\/?$/i.test(raw)) {
      ui.view = "flashcards";
      if (/^bab-/.test(ui.flashcards.scope) && ui.flashcards.selectedBabs.length === 1) {
        resetFlashcards("all", ui.flashcards.status, false, [], "vocab");
      } else if (ui.flashcards.source !== "vocab" || (!ui.flashcards.deck.length && ui.flashcards.status === "all")) {
        resetFlashcards(ui.flashcards.scope, ui.flashcards.status, false, ui.flashcards.selectedBabs, "vocab");
      }
      renderCurrentView();
      window.scrollTo({ top: 0, behavior: "auto" });
      return;
    }

    const fcBabMatch = /^\/flashcards\/bab\/(\d+)\/?$/i.exec(raw);
    if (fcBabMatch) {
      const num = Math.max(1, Math.min((META.lessons || []).length || 18, Number(fcBabMatch[1])));
      ui.view = "flashcards";
      resetFlashcards(`bab-${num}`, ui.flashcards.status, false, [num], "phrases");
      renderCurrentView();
      window.scrollTo({ top: 0, behavior: "auto" });
      return;
    }
    if (/^\/flashcards\/?$/i.test(raw)) {
      ui.view = "flashcards";
      if (/^bab-/.test(ui.flashcards.scope) && ui.flashcards.selectedBabs.length === 1) {
        resetFlashcards("all", ui.flashcards.status, false, [], "phrases");
      } else if (ui.flashcards.source === "vocab" || (!ui.flashcards.deck.length && ui.flashcards.status === "all")) {
        resetFlashcards(ui.flashcards.scope, ui.flashcards.status, false, ui.flashcards.selectedBabs, "phrases");
      }
      renderCurrentView();
      window.scrollTo({ top: 0, behavior: "auto" });
      return;
    }

    if (/^\/drill\/wrong\/?$/i.test(raw)) {
      ui.view = "drill";
      startDrillSession("wrong", ui.drill.size);
      renderCurrentView();
      window.scrollTo({ top: 0, behavior: "auto" });
      return;
    }

    if (/^\/drill\/?$/i.test(raw)) {
      ui.view = "drill";
      if (!ui.drill.items.length && !ui.drill.done) {
        startDrillSession(ui.drill.wave, ui.drill.size);
      }
      renderCurrentView();
      window.scrollTo({ top: 0, behavior: "auto" });
      return;
    }

    if (/^\/quiz-hub\/wrong\/?$/i.test(raw)) {
      ui.view = "quiz-hub";
      startQuizHubMode("wrong");
      renderCurrentView();
      window.scrollTo({ top: 0, behavior: "auto" });
      return;
    }

    if (/^\/quiz-hub\/?$/i.test(raw)) {
      ui.view = "quiz-hub";
      renderCurrentView();
      window.scrollTo({ top: 0, behavior: "auto" });
      return;
    }

    const pocketMatch = /^\/pocket(?:\/([a-z]+))?\/?$/i.exec(raw);
    if (pocketMatch) {
      ui.view = "pocket";
      if (pocketMatch[1] && VALID_POCKET_TABS.includes(pocketMatch[1].toLowerCase())) {
        ui.pocket.tab = pocketMatch[1].toLowerCase();
      }
      renderCurrentView();
      window.scrollTo({ top: 0, behavior: "auto" });
      return;
    }

    if (/^\/stats\/?$/i.test(raw)) {
      ui.view = "stats";
      ui.stats.resetArmed = false;
      renderCurrentView();
      window.scrollTo({ top: 0, behavior: "auto" });
      return;
    }

    const m = /^\/bab\/(\d+)(?:\/([a-z]+))?$/i.exec(raw);
    if (m) {
      const num = Math.max(1, Math.min((META.lessons || []).length || 18, Number(m[1])));
      const tab = VALID_TABS.includes(m[2]) ? m[2] : "cando";
      ui.view = "lesson";
      ui.lessonNum = num;
      ui.tab = tab;
      renderCurrentView();
      window.scrollTo({ top: 0, behavior: "auto" });
      return;
    }

    ui.view = "map";
    renderCurrentView();
  }

  function bindChrome() {
    const themeBtn = document.getElementById("btnIrodoriTheme");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        applyTheme(ui.theme === "dark" ? "light" : "dark");
      });
    }
    const romajiBtn = document.getElementById("btnIrodoriRomaji");
    if (romajiBtn) {
      romajiBtn.addEventListener("click", () => {
        stopSpeech();
        store.showRomaji = !store.showRomaji;
        saveStore();
        syncRomajiBtn();
        renderCurrentView();
      });
    }
    const rateBtn = document.getElementById("btnIrodoriRate");
    if (rateBtn) {
      rateBtn.addEventListener("click", () => {
        store.speechRate = Number(store.speechRate) === 0.75 ? 1.0 : 0.75;
        saveStore();
        syncRateBtn();
        if (ui.view === "stats") {
          renderCurrentView();
        }
      });
    }

    const installBtn = document.getElementById("btnIrodoriInstall");
    window.addEventListener("beforeinstallprompt", (ev) => {
      ev.preventDefault();
      ui.deferredInstallPrompt = ev;
      if (installBtn) installBtn.hidden = false;
    });
    window.addEventListener("appinstalled", () => {
      ui.deferredInstallPrompt = null;
      if (installBtn) installBtn.hidden = true;
    });
    if (installBtn) {
      installBtn.addEventListener("click", async () => {
        const promptEv = ui.deferredInstallPrompt;
        if (!promptEv) return;
        try {
          promptEv.prompt();
          await promptEv.userChoice;
        } catch {}
        ui.deferredInstallPrompt = null;
        installBtn.hidden = true;
      });
    }

    window.addEventListener("keydown", (ev) => {
      if (ev.key === "Escape" && ui.view === "quiz-hub" && ui.quizHub.confirmFinishOpen) {
        ev.preventDefault();
        ui.quizHub.confirmFinishOpen = false;
        renderQuizHubView();
        return;
      }
      if (ui.view !== "flashcards" || ui.flashcards.viewMode !== "card") return;
      const tag = ev.target && ev.target.tagName ? ev.target.tagName.toUpperCase() : "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (ev.code === "Space" || ev.key === " ") {
        ev.preventDefault();
        flipFlashcard();
      } else if (ev.key === "ArrowLeft") {
        ev.preventDefault();
        moveFlashcard(-1);
      } else if (ev.key === "ArrowRight") {
        ev.preventDefault();
        moveFlashcard(1);
      }
    });

    window.addEventListener("hashchange", applyHashRoute);
    if (window.speechSynthesis && typeof window.speechSynthesis.addEventListener === "function") {
      window.speechSynthesis.addEventListener("voiceschanged", () => {
        if (ui.view === "map" || ui.view === "stats") {
          const active = document.activeElement;
          const tag = active && active.tagName ? active.tagName.toUpperCase() : "";
          if (tag !== "INPUT" && tag !== "TEXTAREA" && tag !== "SELECT") {
            renderCurrentView();
          }
        }
      });
    }
  }

  function registerIrodoriSw() {
    if (
      typeof navigator !== "undefined"
      && "serviceWorker" in navigator
      && navigator.serviceWorker
      && typeof navigator.serviceWorker.register === "function"
      && typeof window !== "undefined"
      && window.location
      && (window.location.protocol === "https:" || window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1")
    ) {
      const ver = S.ASSET_VERSION || "20261228-v76";
      window.addEventListener("load", () => {
        navigator.serviceWorker.register(`../sw.js?v=${ver}`, { scope: "../" }).catch(() => {});
      });
    }
  }

  function boot() {
    applyTheme(ui.theme);
    syncRomajiBtn();
    syncRateBtn();
    bindChrome();
    applyHashRoute();
    registerIrodoriSw();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
