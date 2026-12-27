/* Irodori A1 — Retention, Shuffle, Wrong Bank, Stats, & Backup Tools
 * Utilitas murni & defensif untuk penyimpanan terisolasi: mnn_irodori_a1_v1.
 * Mengekspor window.MNN_IRODORI_TOOLS tanpa memutasi data sumber.
 */
(function (root) {
  "use strict";

  const STORAGE_KEY = "mnn_irodori_a1_v1";
  const BACKUP_APP = "Irodori A1";
  const BACKUP_VERSION = 2;
  const MAX_HISTORY = 30;
  const EXPECTED_STORE_KEYS = [
    "candoDone",
    "candoLevels",
    "candoVerified",
    "candoTestLog",
    "achievements",
    "cardMastered",
    "vocabMastered",
    "quizScores",
    "drillBest",
    "wrongQuizIds",
    "wrongDrillIds",
    "seenCounts",
    "streak",
    "bestStreak",
    "history",
    "speechRate",
    "voiceSwapGender",
    "voiceMaleURI",
    "voiceFemaleURI",
    "autoKanaLive",
    "showRomaji",
    "showEmoji",
    "emojiSize",
    "autoAudio"
  ];
  const MAX_CANDO_LOG = 200;
  const CANDO_ACHIEVEMENTS = [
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
  const QUIZ_HUB_SCORE_KEYS = ["wave-1", "wave-2", "wave-3", "all-10", "all-20", "wrong"];

  const PHRASE_PUNCT_RE = /[\s。、．，！？!?「」『』（）()・…〜～—\-'\"‘’“”,.:;/\\~]+/g;
  const PHRASE_SMALL_KANA_RE = /[ゃゅょぁぃぅぇぉゎャュョァィゥェォヮ]/;
  const PHRASE_KANA_CHAR_RE = /[\u3040-\u309f\u30a0-\u30ffー]/;
  const PHRASE_PURE_KANA_RE = /^[\u3040-\u309f\u30a0-\u30ffー]+$/;
  const PHRASE_DIGIT_CHAR_RE = /[0-9０-９]/;
  const PHRASE_LATIN_CHAR_RE = /[A-Za-z]/;
  const PHRASE_SHORT_DISTRACTORS = [
    "あ", "い", "う", "え", "お",
    "か", "き", "く", "け", "こ",
    "さ", "し", "す", "せ", "そ",
    "た", "ち", "つ", "て", "と",
    "な", "に", "ぬ", "ね", "の",
    "は", "ひ", "ふ", "へ", "ほ",
    "ま", "み", "む", "め", "も",
    "ら", "り", "る", "れ", "ろ",
    "ん"
  ];
  const PHRASE_CHUNK_DISTRACTORS = [
    "です", "ます", "ました", "ません", "ですか",
    "から", "まで", "ください", "ありが", "ござい",
    "おねがい", "すみま", "では", "けど", "よね",
    "だね", "いいえ", "もっと", "ちょっと", "まだ",
    "いま", "きょう", "ここ", "そこ", "どこ",
    "なに", "だれ", "いつ", "とても", "すぐに",
    "いっしょ", "ぜんぶ"
  ];

  function isPlainObject(val) {
    return !!val && typeof val === "object" && !Array.isArray(val);
  }

  function toNonNegInt(val) {
    const n = Number(val);
    if (!Number.isFinite(n) || n < 0) return 0;
    return Math.floor(n);
  }

  function clampCandoLevel(val) {
    const n = Number(val);
    if (!Number.isFinite(n)) return 0;
    return Math.max(0, Math.min(3, Math.round(n)));
  }

  function dedupeStrings(arr) {
    if (!Array.isArray(arr)) return [];
    const seen = new Set();
    const out = [];
    for (let i = 0; i < arr.length; i++) {
      const item = arr[i];
      if (typeof item !== "string") continue;
      const trimmed = item.trim();
      if (!trimmed || seen.has(trimmed)) continue;
      seen.add(trimmed);
      out.push(trimmed);
    }
    return out;
  }

  function cloneScoreMap(raw) {
    const out = {};
    if (!isPlainObject(raw)) return out;
    const keys = Object.keys(raw);
    for (let i = 0; i < keys.length; i++) {
      const k = keys[i];
      const v = raw[k];
      if (!isPlainObject(v)) continue;
      const total = toNonNegInt(v.total);
      const correct = toNonNegInt(v.correct);
      const bestPctRaw = v.bestPct !== undefined
        ? toNonNegInt(v.bestPct)
        : (total > 0 ? Math.round((correct / total) * 100) : 0);
      const entry = {
        correct,
        total,
        bestPct: Math.min(100, bestPctRaw),
        attempts: toNonNegInt(v.attempts)
      };
      const at = toEpochMs(v.at);
      if (at) entry.at = at;
      out[k] = entry;
    }
    return out;
  }

  function cloneSeenMap(raw) {
    const out = {};
    if (!isPlainObject(raw)) return out;
    const keys = Object.keys(raw);
    for (let i = 0; i < keys.length; i++) {
      const k = keys[i];
      const count = toNonNegInt(raw[k]);
      if (count > 0) out[k] = count;
    }
    return out;
  }

  function toEpochMs(val) {
    if (typeof val === "number" && Number.isFinite(val) && val > 0) return Math.floor(val);
    if (typeof val === "string" && val.trim()) {
      const n = Number(val);
      if (Number.isFinite(n) && n > 0) return Math.floor(n);
      const parsed = Date.parse(val);
      if (Number.isFinite(parsed) && parsed > 0) return Math.floor(parsed);
    }
    return 0;
  }

  function normalizeCandoVerified(raw) {
    const out = {};
    if (!isPlainObject(raw)) return out;
    const keys = Object.keys(raw);
    for (let i = 0; i < keys.length; i++) {
      const key = String(keys[i]).trim();
      if (!key) continue;
      const val = raw[keys[i]];
      if (val === true) {
        out[key] = { at: 0, score: "" };
        continue;
      }
      if (!isPlainObject(val)) continue;
      const at = toEpochMs(val.at);
      let score = "";
      if (typeof val.score === "string") score = val.score.trim();
      else if (val.score !== undefined && val.score !== null && Number.isFinite(Number(val.score))) score = String(val.score);
      if (!at && !score) continue;
      out[key] = { at, score };
    }
    return out;
  }

  function normalizeCandoLogEntry(entry) {
    if (!isPlainObject(entry)) return null;
    const type = typeof entry.type === "string" ? entry.type.trim() : "";
    if (!type) return null;
    const at = toEpochMs(entry.at);
    const out = { at, type };
    const noRaw = entry.candoNo;
    const no = typeof noRaw === "string" || typeof noRaw === "number" ? String(noRaw).trim() : "";
    if (no) out.candoNo = no;
    out.label = typeof entry.label === "string" ? entry.label.trim() : "";
    if (typeof entry.detail === "string" && entry.detail.trim()) out.detail = entry.detail.trim();
    return out;
  }

  function normalizeCandoLog(raw) {
    const out = [];
    if (!Array.isArray(raw)) return out;
    for (let i = 0; i < raw.length && out.length < MAX_CANDO_LOG; i++) {
      const entry = normalizeCandoLogEntry(raw[i]);
      if (entry) out.push(entry);
    }
    return out;
  }

  function normalizeAchievements(raw) {
    const out = {};
    if (!isPlainObject(raw)) return out;
    const keys = Object.keys(raw);
    for (let i = 0; i < keys.length; i++) {
      const key = String(keys[i]).trim();
      if (!key) continue;
      const val = raw[keys[i]];
      if (val === true) {
        out[key] = 0;
        continue;
      }
      const at = toEpochMs(val);
      if (at > 0) out[key] = at;
    }
    return out;
  }

  function normalizeHistoryEntry(entry) {
    if (!isPlainObject(entry)) return null;
    const correct = toNonNegInt(entry.correct);
    const total = toNonNegInt(entry.total);
    let pct;
    if (entry.pct !== undefined && entry.pct !== null && Number.isFinite(Number(entry.pct))) {
      pct = Math.max(0, Math.min(100, Math.round(Number(entry.pct))));
    } else {
      pct = total > 0 ? Math.round((correct / total) * 100) : 0;
    }
    const at =
      typeof entry.at === "string" && entry.at.trim()
        ? entry.at.trim()
        : new Date().toISOString();
    const kind = typeof entry.kind === "string" && entry.kind.trim() ? entry.kind.trim() : "quiz";
    const label = typeof entry.label === "string" ? entry.label.trim() : "";
    return { at, kind, label, correct, total, pct };
  }

  function localShuffleCopy(arr) {
    const copy = Array.isArray(arr) ? arr.slice() : [];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function getShuffleCopy(arr) {
    const shared = root && root.MNN_SHARED;
    if (shared && typeof shared.shuffleCopy === "function") {
      return shared.shuffleCopy(arr);
    }
    return localShuffleCopy(arr);
  }

  function hasExpectedStoreField(obj) {
    if (!isPlainObject(obj)) return false;
    for (let i = 0; i < EXPECTED_STORE_KEYS.length; i++) {
      if (Object.prototype.hasOwnProperty.call(obj, EXPECTED_STORE_KEYS[i])) {
        return true;
      }
    }
    return false;
  }

  function normalizeStore(raw) {
    const src = isPlainObject(raw) ? raw : {};
    const candoLevels = {};
    const candoDone = {};

    if (isPlainObject(src.candoLevels)) {
      const lvlKeys = Object.keys(src.candoLevels);
      for (let i = 0; i < lvlKeys.length; i++) {
        const key = String(lvlKeys[i]).trim();
        if (!key) continue;
        const val = src.candoLevels[lvlKeys[i]];
        if (val === undefined || val === null || val === "") continue;
        if (!Number.isFinite(Number(val))) continue;
        candoLevels[key] = clampCandoLevel(val);
      }
    }

    if (isPlainObject(src.candoDone)) {
      const doneKeys = Object.keys(src.candoDone);
      for (let i = 0; i < doneKeys.length; i++) {
        const key = String(doneKeys[i]).trim();
        if (!key) continue;
        if (src.candoDone[doneKeys[i]] === true && !Object.prototype.hasOwnProperty.call(candoLevels, key)) {
          candoLevels[key] = 3;
        }
      }
    }

    const syncedKeys = Object.keys(candoLevels);
    for (let i = 0; i < syncedKeys.length; i++) {
      const key = syncedKeys[i];
      if (candoLevels[key] >= 3) {
        candoDone[key] = true;
      }
    }

    const rawSeen = isPlainObject(src.seenCounts) ? src.seenCounts : {};
    const streak = toNonNegInt(src.streak);
    const bestStreak = Math.max(streak, toNonNegInt(src.bestStreak));

    const history = [];
    if (Array.isArray(src.history)) {
      for (let i = 0; i < src.history.length && history.length < MAX_HISTORY; i++) {
        const normalized = normalizeHistoryEntry(src.history[i]);
        if (normalized) history.push(normalized);
      }
    }

    const speechRate = Number(src.speechRate) === 0.75 ? 0.75 : 1.0;

    return {
      candoDone,
      candoLevels,
      candoVerified: normalizeCandoVerified(src.candoVerified),
      candoTestLog: normalizeCandoLog(src.candoTestLog),
      achievements: normalizeAchievements(src.achievements),
      cardMastered: dedupeStrings(src.cardMastered),
      vocabMastered: dedupeStrings(src.vocabMastered),
      quizScores: cloneScoreMap(src.quizScores),
      drillBest: cloneScoreMap(src.drillBest),
      wrongQuizIds: dedupeStrings(src.wrongQuizIds),
      wrongDrillIds: dedupeStrings(src.wrongDrillIds),
      seenCounts: {
        quiz: cloneSeenMap(rawSeen.quiz),
        drill: cloneSeenMap(rawSeen.drill)
      },
      streak,
      bestStreak,
      history,
      speechRate,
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

  function getCandoLevel(store, no) {
    if (!isPlainObject(store)) return 0;
    const key = String(no == null ? "" : no).trim();
    if (!key) return 0;

    if (isPlainObject(store.candoLevels) && Object.prototype.hasOwnProperty.call(store.candoLevels, key)) {
      const val = store.candoLevels[key];
      if (val !== undefined && val !== null && val !== "" && Number.isFinite(Number(val))) {
        return clampCandoLevel(val);
      }
    }

    if (isPlainObject(store.candoDone) && store.candoDone[key]) {
      return 3;
    }

    return 0;
  }

  function setCandoLevel(store, no, level) {
    if (!isPlainObject(store)) return 0;
    const key = String(no == null ? "" : no).trim();
    if (!key) return 0;

    if (!isPlainObject(store.candoLevels)) store.candoLevels = {};
    if (!isPlainObject(store.candoDone)) store.candoDone = {};

    const clamped = clampCandoLevel(level);
    store.candoLevels[key] = clamped;

    if (clamped >= 3) {
      store.candoDone[key] = true;
    } else {
      delete store.candoDone[key];
    }

    return clamped;
  }

  function getCandoVerified(store, no) {
    if (!isPlainObject(store) || !isPlainObject(store.candoVerified)) return null;
    const key = String(no == null ? "" : no).trim();
    if (!key) return null;
    const val = store.candoVerified[key];
    if (!isPlainObject(val)) return null;
    return {
      at: toEpochMs(val.at),
      score: typeof val.score === "string" ? val.score : ""
    };
  }

  function setCandoVerified(store, no, info) {
    if (!isPlainObject(store)) return null;
    const key = String(no == null ? "" : no).trim();
    if (!key) return null;
    let at = 0;
    let score = "";
    if (isPlainObject(info)) {
      at = toEpochMs(info.at);
      if (typeof info.score === "string") score = info.score.trim();
      else if (info.score !== undefined && info.score !== null && Number.isFinite(Number(info.score))) score = String(info.score);
    } else if (typeof info === "string") {
      score = info.trim();
    } else if (typeof info === "number") {
      at = toEpochMs(info);
    }
    if (!at) at = Date.now();
    if (!isPlainObject(store.candoVerified)) store.candoVerified = {};
    store.candoVerified[key] = { at, score };
    return { at, score };
  }

  function resetCandoVerified(store, no) {
    if (!isPlainObject(store) || !isPlainObject(store.candoVerified)) return false;
    const key = String(no == null ? "" : no).trim();
    if (!key || !Object.prototype.hasOwnProperty.call(store.candoVerified, key)) return false;
    delete store.candoVerified[key];
    return true;
  }

  function resetLessonVerified(store, lessonNo, meta) {
    if (!isPlainObject(store) || !isPlainObject(store.candoVerified)) return 0;
    const num = Number(lessonNo);
    if (!Number.isFinite(num)) return 0;
    const ids = new Set();
    const metaObj = isPlainObject(meta) ? meta : {};
    if (Array.isArray(metaObj.lessons)) {
      for (let i = 0; i < metaObj.lessons.length; i++) {
        const l = metaObj.lessons[i];
        if (!isPlainObject(l) || Number(l.num) !== num || !Array.isArray(l.candoIds)) continue;
        for (let j = 0; j < l.candoIds.length; j++) {
          const id = String(l.candoIds[j] == null ? "" : l.candoIds[j]).trim();
          if (id) ids.add(id);
        }
      }
    }
    if (Array.isArray(metaObj.candos)) {
      for (let i = 0; i < metaObj.candos.length; i++) {
        const c = metaObj.candos[i];
        if (!isPlainObject(c) || Number(c.lesson) !== num) continue;
        const id = String(c.no == null ? "" : c.no).trim();
        if (id) ids.add(id);
      }
    }
    let removed = 0;
    ids.forEach(function (key) {
      if (Object.prototype.hasOwnProperty.call(store.candoVerified, key)) {
        delete store.candoVerified[key];
        removed += 1;
      }
    });
    return removed;
  }

  function resetAllVerified(store) {
    if (!isPlainObject(store)) return 0;
    const count = isPlainObject(store.candoVerified) ? Object.keys(store.candoVerified).length : 0;
    store.candoVerified = {};
    return count;
  }

  function appendCandoLog(store, evt) {
    if (!isPlainObject(store)) return null;
    const src = isPlainObject(evt) ? { ...evt } : {};
    if (!toEpochMs(src.at)) src.at = Date.now();
    const entry = normalizeCandoLogEntry(src);
    if (!entry) return null;
    if (!Array.isArray(store.candoTestLog)) store.candoTestLog = [];
    store.candoTestLog.unshift(entry);
    if (store.candoTestLog.length > MAX_CANDO_LOG) {
      store.candoTestLog = store.candoTestLog.slice(0, MAX_CANDO_LOG);
    }
    return entry;
  }

  function isCandoWaveVerified(metaCandos, from, to, verifiedMap) {
    const keys = [];
    const list = Array.isArray(metaCandos) ? metaCandos : [];
    for (let i = 0; i < list.length; i++) {
      const c = list[i];
      if (!isPlainObject(c)) continue;
      const noStr = String(c.no == null ? "" : c.no).trim();
      const n = Number(noStr);
      if (Number.isFinite(n) && n >= from && n <= to) keys.push(noStr);
    }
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

  function evaluateCandoAchievements(store, meta) {
    if (!isPlainObject(store)) return [];
    if (!isPlainObject(store.achievements)) store.achievements = {};
    if (!isPlainObject(store.candoVerified)) store.candoVerified = {};
    const metaObj = isPlainObject(meta) ? meta : {};
    const metaCandos = Array.isArray(metaObj.candos) ? metaObj.candos.filter(isPlainObject) : [];

    const verifiedMap = {};
    if (metaCandos.length > 0) {
      for (let i = 0; i < metaCandos.length; i++) {
        const key = String(metaCandos[i].no == null ? "" : metaCandos[i].no).trim();
        if (key && isPlainObject(store.candoVerified[key])) verifiedMap[key] = true;
      }
    } else {
      Object.keys(store.candoVerified).forEach(function (k) {
        if (isPlainObject(store.candoVerified[k])) verifiedMap[k] = true;
      });
    }
    const verifiedCount = Object.keys(verifiedMap).length;

    let claimedCount = 0;
    const levels = isPlainObject(store.candoLevels) ? store.candoLevels : {};
    if (metaCandos.length > 0) {
      for (let i = 0; i < metaCandos.length; i++) {
        const key = String(metaCandos[i].no == null ? "" : metaCandos[i].no).trim();
        if (key && clampCandoLevel(levels[key]) >= 3) claimedCount += 1;
      }
    } else {
      Object.keys(levels).forEach(function (k) {
        if (clampCandoLevel(levels[k]) >= 3) claimedCount += 1;
      });
    }
    const totalCandos = metaCandos.length > 0 ? metaCandos.length : 79;

    let cameBack = false;
    let repeatedPass = false;
    if (Array.isArray(store.candoTestLog)) {
      const failedSet = new Set();
      const passCounts = {};
      for (let i = store.candoTestLog.length - 1; i >= 0; i--) {
        const ev = store.candoTestLog[i];
        if (!isPlainObject(ev)) continue;
        const no = typeof ev.candoNo === "string" ? ev.candoNo : "";
        if (ev.type === "test_fail" && no) {
          failedSet.add(no);
        } else if (ev.type === "test_pass" && no) {
          if (failedSet.has(no)) cameBack = true;
          passCounts[no] = (passCounts[no] || 0) + 1;
          if (passCounts[no] >= 2) repeatedPass = true;
        }
      }
    }

    const unlocked = [];
    const now = Date.now();
    const unlockIf = function (id, condition) {
      if (!condition) return;
      if (Object.prototype.hasOwnProperty.call(store.achievements, id)) return;
      let def = null;
      for (let i = 0; i < CANDO_ACHIEVEMENTS.length; i++) {
        if (CANDO_ACHIEVEMENTS[i].id === id) {
          def = CANDO_ACHIEVEMENTS[i];
          break;
        }
      }
      if (!def) return;
      store.achievements[id] = now;
      appendCandoLog(store, {
        at: now,
        type: "achievement",
        label: "Pencapaian terbuka: " + def.title,
        detail: def.desc
      });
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
    unlockIf("gelombang-1", isCandoWaveVerified(metaCandos, 1, 25, verifiedMap));
    unlockIf("gelombang-2", isCandoWaveVerified(metaCandos, 26, 51, verifiedMap));
    unlockIf("gelombang-3", isCandoWaveVerified(metaCandos, 52, 79, verifiedMap));
    let lessonQuizCount = 0;
    let lessonQuizPerfect = false;
    let hubQuizCount = 0;
    let hubQuizPass80 = false;
    let hubQuizPerfect = false;
    const totalLessons = Array.isArray(metaObj.lessons) && metaObj.lessons.length > 0 ? metaObj.lessons.length : 18;
    const scores = isPlainObject(store.quizScores) ? store.quizScores : {};
    Object.keys(scores).forEach(function (k) {
      const entry = scores[k];
      if (!isPlainObject(entry)) return;
      const pct = Number(entry.bestPct);
      const total = Number(entry.total);
      const hasScore = Number.isFinite(pct) || (Number.isFinite(total) && total > 0);
      if (!hasScore) return;
      const safePct = Number.isFinite(pct) ? pct : 0;
      if (/^\d+$/.test(k)) {
        const babNum = Number(k);
        if (babNum >= 1 && babNum <= totalLessons) {
          lessonQuizCount += 1;
          if (safePct >= 100) lessonQuizPerfect = true;
        }
      } else if (QUIZ_HUB_SCORE_KEYS.indexOf(k) >= 0 || /^custom-/.test(k)) {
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
    const drills = isPlainObject(store.drillBest) ? store.drillBest : {};
    Object.keys(drills).forEach(function (k) {
      const entry = drills[k];
      if (!isPlainObject(entry)) return;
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
    if (!isPlainObject(q)) return q;
    const cloned = { ...q };
    if (!Array.isArray(q.options)) return cloned;

    const optionsLen = q.options.length;
    const hasRomajis = Array.isArray(q.optionRomajis);
    const origAnswer = Number.isInteger(q.answer) ? q.answer : Number(q.answer);

    if (optionsLen <= 1) {
      cloned.options = q.options.slice();
      if (hasRomajis) {
        cloned.optionRomajis = q.options.map((_, idx) =>
          idx < q.optionRomajis.length ? q.optionRomajis[idx] : ""
        );
      }
      return cloned;
    }

    const tagged = q.options.map((opt, idx) => ({
      opt: isPlainObject(opt) ? { ...opt } : opt,
      romaji: hasRomajis ? (idx < q.optionRomajis.length ? q.optionRomajis[idx] : "") : null,
      isCorrect: idx === origAnswer
    }));

    const mixed = getShuffleCopy(tagged);
    cloned.options = mixed.map((item) => item.opt);
    if (hasRomajis) {
      cloned.optionRomajis = mixed.map((item) => item.romaji);
    }
    const newAnswer = mixed.findIndex((item) => item.isCorrect);
    cloned.answer = newAnswer >= 0 ? newAnswer : q.answer;
    return cloned;
  }

  function orderLeastSeen(items, idFn, seenMap) {
    if (!Array.isArray(items) || items.length === 0) return [];
    const getId =
      typeof idFn === "function"
        ? idFn
        : function (item, idx) {
            if (isPlainObject(item) && item.id !== undefined) return item.id;
            if (typeof item === "string" || typeof item === "number") return item;
            return idx;
          };
    const map = isPlainObject(seenMap) ? seenMap : {};

    const shared = root && root.MNN_SHARED;
    if (shared && typeof shared.orderSeenLeastFirst === "function") {
      const wrapped = items.map((item, idx) => ({
        id: String(getId(item, idx)),
        __item: item
      }));
      return shared.orderSeenLeastFirst(wrapped, map).map((w) => w.__item);
    }

    const buckets = new Map();
    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      const key = String(getId(item, i));
      const count = toNonNegInt(map[key]);
      if (!buckets.has(count)) buckets.set(count, []);
      buckets.get(count).push(item);
    }

    const counts = Array.from(buckets.keys()).sort((a, b) => a - b);
    const out = [];
    for (let i = 0; i < counts.length; i++) {
      const shuffled = localShuffleCopy(buckets.get(counts[i]));
      for (let j = 0; j < shuffled.length; j++) {
        out.push(shuffled[j]);
      }
    }
    return out;
  }

  function recordAttempt(store, kind, itemId, isCorrect) {
    if (!isPlainObject(store)) return store;
    const safeKind = kind === "drill" ? "drill" : "quiz";
    const id = String(itemId == null ? "" : itemId).trim();
    const ok = !!isCorrect;

    if (!isPlainObject(store.seenCounts)) {
      store.seenCounts = { quiz: {}, drill: {} };
    }
    if (!isPlainObject(store.seenCounts.quiz)) store.seenCounts.quiz = {};
    if (!isPlainObject(store.seenCounts.drill)) store.seenCounts.drill = {};
    if (!Array.isArray(store.wrongQuizIds)) store.wrongQuizIds = [];
    if (!Array.isArray(store.wrongDrillIds)) store.wrongDrillIds = [];

    if (id) {
      const seenMap = store.seenCounts[safeKind];
      seenMap[id] = toNonNegInt(seenMap[id]) + 1;

      const wrongKey = safeKind === "drill" ? "wrongDrillIds" : "wrongQuizIds";
      const wrongList = dedupeStrings(store[wrongKey]);
      const idx = wrongList.indexOf(id);
      if (ok) {
        if (idx >= 0) wrongList.splice(idx, 1);
      } else {
        if (idx < 0) wrongList.push(id);
      }
      store[wrongKey] = wrongList;
    }

    const curStreak = toNonNegInt(store.streak);
    const curBest = toNonNegInt(store.bestStreak);
    store.streak = ok ? curStreak + 1 : 0;
    store.bestStreak = Math.max(curBest, store.streak);
    return store;
  }

  function recordSessionHistory(store, entry) {
    if (!isPlainObject(store)) return null;
    if (!Array.isArray(store.history)) store.history = [];
    const clean = normalizeHistoryEntry(entry);
    if (!clean) return null;

    store.history = [clean].concat(store.history).slice(0, MAX_HISTORY);
    return clean;
  }

  function summarizeStats(store, meta, lessonsData, vocabData) {
    const norm = normalizeStore(store);
    const metaObj = isPlainObject(meta) ? meta : {};
    const candos = Array.isArray(metaObj.candos) ? metaObj.candos : [];
    const lessons = Array.isArray(metaObj.lessons) ? metaObj.lessons : [];
    const lessonsMap = isPlainObject(lessonsData) ? lessonsData : {};
    const vocabMap = isPlainObject(vocabData)
      ? vocabData
      : (root && isPlainObject(root.MNN_IRODORI_A1_VOCAB) ? root.MNN_IRODORI_A1_VOCAB : {});

    let lvl0 = 0;
    let lvl1 = 0;
    let lvl2 = 0;
    let lvl3 = 0;
    for (let i = 0; i < candos.length; i++) {
      const c = candos[i];
      const lvl = getCandoLevel(norm, c && c.no);
      if (lvl >= 3) lvl3 += 1;
      else if (lvl === 2) lvl2 += 1;
      else if (lvl === 1) lvl1 += 1;
      else lvl0 += 1;
    }
    const candoTotal = candos.length;
    const pctDone = candoTotal > 0 ? Math.round((lvl3 / candoTotal) * 100) : 0;
    let verifiedCount = 0;
    if (candoTotal > 0) {
      for (let i = 0; i < candos.length; i++) {
        const c = candos[i];
        if (c && getCandoVerified(norm, c.no)) verifiedCount += 1;
      }
    } else {
      verifiedCount = Object.keys(norm.candoVerified).length;
    }
    const pctVerified = candoTotal > 0 ? Math.round((verifiedCount / candoTotal) * 100) : 0;

    let totalPhrases = 0;
    const seenLessonNums = new Set();
    for (let i = 0; i < lessons.length; i++) {
      const num = Number(lessons[i] && lessons[i].num);
      if (!Number.isFinite(num)) continue;
      seenLessonNums.add(num);
      const data = lessonsMap[num] || lessonsMap[String(num)];
      if (data && Array.isArray(data.phrases)) {
        totalPhrases += data.phrases.length;
      }
    }
    const dataKeys = Object.keys(lessonsMap);
    for (let i = 0; i < dataKeys.length; i++) {
      const num = Number(dataKeys[i]);
      if (Number.isFinite(num) && seenLessonNums.has(num)) continue;
      const data = lessonsMap[dataKeys[i]];
      if (data && Array.isArray(data.phrases)) {
        totalPhrases += data.phrases.length;
      }
    }

    let totalVocab = 0;
    const vocabKeys = Object.keys(vocabMap);
    for (let i = 0; i < vocabKeys.length; i++) {
      const groups = vocabMap[vocabKeys[i]];
      if (!Array.isArray(groups)) continue;
      for (let g = 0; g < groups.length; g++) {
        const grp = groups[g];
        if (grp && Array.isArray(grp.items)) {
          totalVocab += grp.items.length;
        }
      }
    }

    const wrongByLesson = new Map();
    const countWrongLesson = function (id) {
      const m = /^b(\d+)-/.exec(id);
      if (!m) return;
      const num = Number(m[1]);
      if (!Number.isFinite(num)) return;
      wrongByLesson.set(num, (wrongByLesson.get(num) || 0) + 1);
    };
    norm.wrongQuizIds.forEach(countWrongLesson);
    norm.wrongDrillIds.forEach(countWrongLesson);

    const ranked = [];
    for (let i = 0; i < lessons.length; i++) {
      const l = lessons[i];
      if (!isPlainObject(l)) continue;
      const num = Number(l.num);
      if (!Number.isFinite(num)) continue;

      const titleId = typeof l.titleId === "string" ? l.titleId : "";
      const scoreEntry = norm.quizScores[String(num)];
      const quizPct =
        isPlainObject(scoreEntry) && Number.isFinite(Number(scoreEntry.bestPct))
          ? Math.max(0, Math.min(100, Math.round(Number(scoreEntry.bestPct))))
          : null;

      const candoIds = Array.isArray(l.candoIds) ? l.candoIds : [];
      const lessonCandoTotal = candoIds.length;
      let lessonCandoDone = 0;
      for (let j = 0; j < candoIds.length; j++) {
        if (getCandoLevel(norm, candoIds[j]) >= 3) {
          lessonCandoDone += 1;
        }
      }

      const wrongCount = wrongByLesson.get(num) || 0;
      const quizPenalty = quizPct === null ? 25 : 100 - quizPct;
      const wrongPenalty = wrongCount * 20;
      const candoPenalty =
        lessonCandoTotal > 0
          ? Math.round(((lessonCandoTotal - lessonCandoDone) / lessonCandoTotal) * 35)
          : 0;
      const weakness = quizPenalty + wrongPenalty + candoPenalty;

      if (wrongCount > 0 || (quizPct !== null && quizPct < 100) || lessonCandoDone < lessonCandoTotal) {
        ranked.push({
          num,
          titleId,
          quizPct,
          candoDone: lessonCandoDone,
          candoTotal: lessonCandoTotal,
          wrongCount,
          _weakness: weakness
        });
      }
    }

    ranked.sort(function (a, b) {
      if (b._weakness !== a._weakness) return b._weakness - a._weakness;
      if (b.wrongCount !== a.wrongCount) return b.wrongCount - a.wrongCount;
      const qa = a.quizPct === null ? 101 : a.quizPct;
      const qb = b.quizPct === null ? 101 : b.quizPct;
      if (qa !== qb) return qa - qb;
      return a.num - b.num;
    });

    const weakLessons = ranked.slice(0, 5).map(function (item) {
      return {
        num: item.num,
        titleId: item.titleId,
        quizPct: item.quizPct,
        candoDone: item.candoDone,
        candoTotal: item.candoTotal,
        wrongCount: item.wrongCount
      };
    });

    return {
      cando: {
        total: candoTotal,
        lvl3,
        lvl2,
        lvl1,
        lvl0,
        pctDone,
        verified: verifiedCount,
        pctVerified
      },
      phrases: {
        mastered: norm.cardMastered.length,
        total: totalPhrases
      },
      vocab: {
        mastered: norm.vocabMastered.length,
        total: totalVocab
      },
      wrong: {
        quiz: norm.wrongQuizIds.length,
        drill: norm.wrongDrillIds.length,
        total: norm.wrongQuizIds.length + norm.wrongDrillIds.length
      },
      streak: norm.streak,
      bestStreak: norm.bestStreak,
      weakLessons,
      history: norm.history.map((h) => ({ ...h }))
    };
  }

  function buildBackupJson(store) {
    return JSON.stringify(
      {
        app: BACKUP_APP,
        storageKey: STORAGE_KEY,
        version: BACKUP_VERSION,
        exportedAt: new Date().toISOString(),
        data: normalizeStore(store)
      },
      null,
      2
    );
  }

  function parseBackupJson(text) {
    if (typeof text !== "string" || !text.trim()) {
      return { ok: false, error: "File cadangan kosong." };
    }

    let parsed;
    try {
      parsed = JSON.parse(text);
    } catch {
      return { ok: false, error: "Format JSON tidak valid." };
    }

    if (!isPlainObject(parsed)) {
      return { ok: false, error: "Isi cadangan harus berupa objek JSON." };
    }

    if (Object.prototype.hasOwnProperty.call(parsed, "data")) {
      if (!isPlainObject(parsed.data)) {
        return { ok: false, error: "Bagian data cadangan tidak valid." };
      }
      if (parsed.storageKey !== undefined && parsed.storageKey !== STORAGE_KEY) {
        return { ok: false, error: "File cadangan bukan untuk penyimpanan Irodori A1." };
      }
      if (parsed.app !== undefined && parsed.app !== BACKUP_APP) {
        return { ok: false, error: "File cadangan bukan untuk aplikasi Irodori A1." };
      }
      const hasKnownMeta = parsed.storageKey === STORAGE_KEY || parsed.app === BACKUP_APP;
      const dataKeys = Object.keys(parsed.data);
      const hasStoreFields = hasExpectedStoreField(parsed.data);
      if (!hasStoreFields && (!hasKnownMeta || dataKeys.length > 0)) {
        return { ok: false, error: "Struktur data cadangan tidak dikenali." };
      }
      return { ok: true, data: normalizeStore(parsed.data) };
    }

    if (hasExpectedStoreField(parsed)) {
      return { ok: true, data: normalizeStore(parsed) };
    }

    return { ok: false, error: "Struktur JSON bukan cadangan Irodori A1 yang valid." };
  }

  function toKatakanaIfNeeded(str, useKatakana) {
    if (!useKatakana) return str;
    return String(str || "").replace(/[\u3041-\u3096]/g, function (ch) {
      return String.fromCharCode(ch.charCodeAt(0) + 0x60);
    });
  }

  function isMajorityKatakanaText(clean) {
    const chars = Array.from(String(clean || ""));
    let hira = 0;
    let kata = 0;
    for (let i = 0; i < chars.length; i++) {
      const ch = chars[i];
      if (/[\u3040-\u309f]/.test(ch)) hira += 1;
      else if (/[\u30a0-\u30ff]/.test(ch)) kata += 1;
    }
    return kata > hira;
  }

  function tokenizePhraseUnits(clean) {
    const chars = Array.from(String(clean || ""));
    const units = [];
    let i = 0;
    while (i < chars.length) {
      const ch = chars[i];
      if (PHRASE_DIGIT_CHAR_RE.test(ch)) {
        let token = ch;
        i += 1;
        while (i < chars.length && PHRASE_DIGIT_CHAR_RE.test(chars[i])) {
          token += chars[i];
          i += 1;
        }
        if (i < chars.length && PHRASE_KANA_CHAR_RE.test(chars[i])) {
          token += chars[i];
          i += 1;
          while (
            i < chars.length &&
            (PHRASE_SMALL_KANA_RE.test(chars[i]) || chars[i] === "ー")
          ) {
            token += chars[i];
            i += 1;
          }
        }
        units.push(token);
        continue;
      }
      if (PHRASE_LATIN_CHAR_RE.test(ch)) {
        let word = ch;
        i += 1;
        while (i < chars.length && PHRASE_LATIN_CHAR_RE.test(chars[i])) {
          word += chars[i];
          i += 1;
        }
        units.push(word);
        continue;
      }
      if (PHRASE_KANA_CHAR_RE.test(ch)) {
        if (PHRASE_SMALL_KANA_RE.test(ch) && units.length > 0) {
          units[units.length - 1] += ch;
        } else if (ch === "ー" && units.length > 0) {
          units[units.length - 1] += ch;
        } else {
          units.push(ch);
        }
        i += 1;
        continue;
      }
      units.push(ch);
      i += 1;
    }
    return units;
  }

  function splitUnitsIntoChunks(units) {
    const n = units.length;
    if (n <= 7) return units.slice();
    let targetChunks;
    if (n <= 12) targetChunks = 4;
    else if (n <= 15) targetChunks = 5;
    else targetChunks = 6;
    const baseSize = Math.floor(n / targetChunks);
    const extra = n % targetChunks;
    const chunks = [];
    let cursor = 0;
    for (let i = 0; i < targetChunks; i++) {
      const size = baseSize + (i < extra ? 1 : 0);
      chunks.push(units.slice(cursor, cursor + size).join(""));
      cursor += size;
    }
    return chunks;
  }

  function pickPhraseDistractors(chunks, pool, useKatakana, count) {
    const used = new Set(chunks);
    const distractors = [];
    const shuffled = getShuffleCopy(pool);
    for (let i = 0; i < shuffled.length && distractors.length < count; i++) {
      const candidate = toKatakanaIfNeeded(shuffled[i], useKatakana);
      if (!used.has(candidate)) {
        used.add(candidate);
        distractors.push(candidate);
      }
    }
    return distractors;
  }

  function buildPhraseKanaBlocks(rawKana) {
    const clean = String(rawKana == null ? "" : rawKana).replace(PHRASE_PUNCT_RE, "");
    if (!clean) {
      return { chunks: [], answer: "", blocks: [], distractors: [] };
    }

    const units = tokenizePhraseUnits(clean);
    if (units.length === 0) {
      return { chunks: [], answer: "", blocks: [], distractors: [] };
    }

    const shared = root && root.MNN_SHARED;
    if (
      units.length <= 7 &&
      PHRASE_PURE_KANA_RE.test(clean) &&
      shared &&
      typeof shared.buildKotobaKanaBlocks === "function"
    ) {
      const delegated = shared.buildKotobaKanaBlocks({ kana: clean });
      if (
        delegated &&
        Array.isArray(delegated.units) &&
        delegated.units.length > 0 &&
        delegated.units.join("") === clean &&
        Array.isArray(delegated.blocks)
      ) {
        return {
          chunks: delegated.units.slice(),
          answer: typeof delegated.answer === "string" ? delegated.answer : clean,
          blocks: delegated.blocks.slice(),
          distractors: Array.isArray(delegated.distractors) ? delegated.distractors.slice() : []
        };
      }
    }

    const useKatakana = isMajorityKatakanaText(clean);
    const chunks = splitUnitsIntoChunks(units);
    const pool = units.length <= 7 ? PHRASE_SHORT_DISTRACTORS : PHRASE_CHUNK_DISTRACTORS;
    const distractors = pickPhraseDistractors(chunks, pool, useKatakana, 2);
    const blocks = getShuffleCopy(chunks.concat(distractors)).map(function (text, idx) {
      return { text, uid: idx + "-" + text };
    });

    return {
      chunks,
      answer: chunks.join(""),
      blocks,
      distractors
    };
  }

  function evaluateCandoTestScore(correct, total) {
    const safeTotal = toNonNegInt(total);
    const safeCorrect = Math.min(safeTotal, toNonNegInt(correct));
    const pct = safeTotal > 0 ? Math.round((safeCorrect / safeTotal) * 100) : 0;
    const passed = safeTotal > 0 && pct >= 80;
    const perfect = safeTotal > 0 && safeCorrect === safeTotal;
    return { correct: safeCorrect, total: safeTotal, pct, passed, perfect };
  }

  function parseCandoScore(scoreStr) {
    if (typeof scoreStr !== "string") return null;
    const m = /^\s*(\d+)\s*\/\s*(\d+)\s*$/.exec(scoreStr);
    if (!m) return null;
    const correct = toNonNegInt(m[1]);
    const total = toNonNegInt(m[2]);
    if (total <= 0 || correct > total) return null;
    const ev = evaluateCandoTestScore(correct, total);
    return {
      correct: ev.correct,
      total: ev.total,
      pct: ev.pct,
      passed: ev.passed,
      perfect: ev.perfect,
      isFivePerfect: ev.total >= 5 && ev.correct === ev.total
    };
  }

  function buildCustomQuizPool(options) {
    const opts = isPlainObject(options) ? options : {};
    const rawBabs = Array.isArray(opts.selectedBabs) ? opts.selectedBabs : [];
    const babSet = new Set();
    for (let i = 0; i < rawBabs.length; i++) {
      const n = Number(rawBabs[i]);
      if (Number.isInteger(n) && n >= 1 && n <= 18) babSet.add(n);
    }
    const babs = Array.from(babSet).sort(function (a, b) { return a - b; });
    if (babs.length === 0) return [];

    const source =
      opts.source === "cando-choice" || opts.source === "mixed" || opts.source === "wrong"
        ? opts.source
        : "scenario";
    const lessonsData = isPlainObject(opts.lessonsData) ? opts.lessonsData : {};
    const candoTests = isPlainObject(opts.candoTests) ? opts.candoTests : {};
    const wrongSet = new Set(dedupeStrings(opts.wrongQuizIds));
    const seenMap = isPlainObject(opts.seenMap) ? opts.seenMap : {};

    const needScenario = source === "scenario" || source === "mixed" || source === "wrong";
    const needCando = source === "cando-choice" || source === "mixed" || source === "wrong";

    const scenarioItems = [];
    if (needScenario) {
      for (let i = 0; i < babs.length; i++) {
        const babNum = babs[i];
        const lessonObj = lessonsData[babNum] || lessonsData[String(babNum)];
        if (!isPlainObject(lessonObj) || !Array.isArray(lessonObj.quiz)) continue;
        for (let qi = 0; qi < lessonObj.quiz.length; qi++) {
          const q = lessonObj.quiz[qi];
          if (!isPlainObject(q) || !Array.isArray(q.options) || q.options.length < 2) continue;
          scenarioItems.push({
            itemId: "b" + babNum + "-q" + qi,
            babNum,
            quizIdx: qi,
            sourceKind: "scenario",
            prompt: String(q.prompt || ""),
            audio: String(q.audio || ""),
            options: q.options.slice(),
            optionRomajis: Array.isArray(q.optionRomajis) ? q.optionRomajis.slice() : [],
            answer: Number(q.answer),
            explain: String(q.explain || "")
          });
        }
      }
    }

    const candoItems = [];
    if (needCando) {
      const testKeys = Object.keys(candoTests);
      for (let i = 0; i < testKeys.length; i++) {
        const test = candoTests[testKeys[i]];
        if (!isPlainObject(test)) continue;
        const babNum = Number(test.lesson);
        if (!babSet.has(babNum)) continue;
        const list = Array.isArray(test.items) ? test.items : [];
        const candoNo = String(test.candoNo == null ? testKeys[i] : test.candoNo);
        for (let j = 0; j < list.length; j++) {
          const it = list[j];
          if (!isPlainObject(it)) continue;
          if (it.type !== "audio-choice" && it.type !== "reading-choice") continue;
          if (!Array.isArray(it.options) || it.options.length < 2) continue;
          candoItems.push({
            itemId: "ct-" + String(it.id == null ? candoNo + "-" + j : it.id),
            babNum,
            candoNo,
            sourceKind: it.type,
            prompt: String(it.question || it.instruction || ""),
            instruction: String(it.instruction || ""),
            scenario: String(it.scenario || ""),
            materialTitle: String(it.materialTitle || ""),
            materialLines: Array.isArray(it.materialLines)
              ? it.materialLines.map(function (ln) { return isPlainObject(ln) ? { ...ln } : ln; })
              : [],
            question: String(it.question || ""),
            audio: String(it.audio || ""),
            options: it.options.slice(),
            optionRomajis: Array.isArray(it.optionRomajis) ? it.optionRomajis.slice() : [],
            answer: Number(it.answer),
            explain: String(it.explain || "")
          });
        }
      }
    }

    let pool;
    if (source === "scenario") pool = scenarioItems;
    else if (source === "cando-choice") pool = candoItems;
    else if (source === "mixed") pool = scenarioItems.concat(candoItems);
    else {
      pool = scenarioItems.concat(candoItems).filter(function (it) {
        return wrongSet.has(it.itemId);
      });
    }

    const ordered = orderLeastSeen(pool, function (it) { return it.itemId; }, seenMap);
    const lim = opts.limit;
    if (lim === null || lim === undefined || lim === "all" || !Number.isFinite(Number(lim)) || Number(lim) <= 0) {
      return ordered;
    }
    return ordered.slice(0, Math.min(Math.floor(Number(lim)), ordered.length));
  }

  function scoreSimulationSession(items, answersMap, flaggedMap) {
    const list = Array.isArray(items) ? items : [];
    const answers = isPlainObject(answersMap) ? answersMap : {};
    const flagged = isPlainObject(flaggedMap) ? flaggedMap : {};
    let answered = 0;
    let unanswered = 0;
    let flaggedCount = 0;
    let correct = 0;
    const results = list.map(function (item, idx) {
      const hasOwn =
        Object.prototype.hasOwnProperty.call(answers, idx) ||
        Object.prototype.hasOwnProperty.call(answers, String(idx));
      const rawPicked = hasOwn
        ? (Object.prototype.hasOwnProperty.call(answers, idx) ? answers[idx] : answers[String(idx)])
        : undefined;
      const hasPicked = rawPicked !== undefined && rawPicked !== null && rawPicked !== "" && Number.isInteger(Number(rawPicked));
      const picked = hasPicked ? Number(rawPicked) : null;
      const isFlagged = Boolean(flagged[idx] || flagged[String(idx)]);
      const isCorrect = hasPicked && isPlainObject(item) && picked === Number(item.answer);
      if (hasPicked) answered += 1;
      else unanswered += 1;
      if (isFlagged) flaggedCount += 1;
      if (isCorrect) correct += 1;
      return {
        item,
        picked,
        correct: isCorrect,
        flagged: isFlagged,
        unanswered: !hasPicked
      };
    });
    const total = list.length;
    const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
    return { total, answered, unanswered, flaggedCount, correct, pct, results };
  }

  root.MNN_IRODORI_TOOLS = {
    STORAGE_KEY,
    EXPECTED_STORE_KEYS,
    CANDO_ACHIEVEMENTS,
    MAX_CANDO_LOG,
    normalizeStore,
    getCandoLevel,
    setCandoLevel,
    getCandoVerified,
    setCandoVerified,
    resetCandoVerified,
    resetLessonVerified,
    resetAllVerified,
    appendCandoLog,
    evaluateCandoAchievements,
    evaluateCandoTestScore,
    parseCandoScore,
    buildCustomQuizPool,
    scoreSimulationSession,
    prepareQuizQuestion,
    orderLeastSeen,
    recordAttempt,
    recordSessionHistory,
    summarizeStats,
    buildBackupJson,
    parseBackupJson,
    buildPhraseKanaBlocks
  };
})(typeof window !== "undefined" ? window : globalThis);
