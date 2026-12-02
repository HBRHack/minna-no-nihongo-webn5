/**
 * Manajemen penyimpanan lokal `mnn_n4_*`, sanitasi setup ujian, validasi backup JSON,
 * serta helper tunggal `upsertBestScore()` dan penanganan `QuotaExceededError`.
 */

import {
  BAB_RANGE,
  FINAL_HARD_CAP,
  FINAL_MAX_PER_BAB,
  READING_AID_MODES,
  STORAGE_KEYS
} from "./config.js";

function isPlainObject(val) {
  return Boolean(val) && typeof val === "object" && !Array.isArray(val);
}

/**
 * Menghasilkan ID profil aman anti-tabrakan (<1ms).
 * @returns {string}
 */
export function generateProfileId() {
  const uuid = globalThis.crypto?.randomUUID?.();
  if (uuid) return `p_${uuid}`;
  return `p_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

/**
 * Konfigurasi bawaan Tes Akhir Bab 26-50.
 */
export function defaultFinalSetup() {
  const selectedBabs = Array.from({ length: BAB_RANGE.TOTAL }, (_, i) => BAB_RANGE.MIN + i);
  return {
    selectedBabs,
    quotaPerBab: 2,
    totalDesired: 50,
    quotaInput: "2",
    totalInput: "50",
    syncMode: "quota",
    timerMode: "none",
    perQSeconds: 30,
    perQSecondsInput: "30",
    correctionMode: "drill"
  };
}

/**
 * Membersihkan dan mengunci batas setup Tes Akhir Bab 26-50.
 * @param {unknown} raw
 */
export function sanitizeFinalSetup(raw) {
  const def = defaultFinalSetup();
  if (!isPlainObject(raw)) return def;

  const rawBabs = Array.isArray(raw.selectedBabs) ? raw.selectedBabs : def.selectedBabs;
  const seen = new Set();
  const selectedBabs = [];
  for (const b of rawBabs) {
    const n = Math.floor(Number(b));
    if (n >= BAB_RANGE.MIN && n <= BAB_RANGE.MAX && !seen.has(n)) {
      seen.add(n);
      selectedBabs.push(n);
    }
  }
  selectedBabs.sort((a, b) => a - b);

  const quotaNum = Math.floor(Number(raw.quotaPerBab));
  const quotaPerBab = Number.isFinite(quotaNum)
    ? Math.max(1, Math.min(FINAL_MAX_PER_BAB, quotaNum))
    : def.quotaPerBab;
  const syncMode = raw.syncMode === "custom_total" ? "custom_total" : "quota";

  const maxAllowed = Math.min(FINAL_HARD_CAP, Math.max(1, selectedBabs.length * FINAL_MAX_PER_BAB));
  const rawTotal = Math.floor(Number(raw.totalDesired));
  let totalDesired =
    Number.isFinite(rawTotal) && rawTotal >= 1
      ? Math.min(maxAllowed, rawTotal)
      : Math.min(FINAL_HARD_CAP, selectedBabs.length * quotaPerBab);
  if (selectedBabs.length === 0) totalDesired = 0;

  const timerMode = ["none", "per_q", "total_60"].includes(raw.timerMode) ? raw.timerMode : "none";
  const secNum = Math.floor(Number(raw.perQSeconds));
  const perQSeconds = Number.isFinite(secNum) ? Math.max(5, Math.min(300, secNum)) : 30;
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
    correctionMode
  };
}

/**
 * Preferensi bawaan N4 (`includeLegacyEdition: false` secara default).
 */
export function defaultPrefs() {
  return {
    readingAid: "furigana",
    includeLegacyEdition: false,
    speechRate: 1.0,
    sortMode: "book",
    voiceSwapGender: false,
    voiceMaleURI: "",
    voiceFemaleURI: "",
    kaiwaWithIntro: true,
    kotobaEmojiSize: "large",
    finalSetup: defaultFinalSetup()
  };
}

/**
 * Sanitasi preferensi dari objek mentah.
 * @param {unknown} raw
 */
export function sanitizePrefs(raw) {
  const def = defaultPrefs();
  if (!isPlainObject(raw)) return def;

  return {
    readingAid: READING_AID_MODES.includes(raw.readingAid) ? raw.readingAid : def.readingAid,
    includeLegacyEdition: typeof raw.includeLegacyEdition === "boolean" ? raw.includeLegacyEdition : false,
    speechRate: [0.75, 1.0, 1.15].includes(Number(raw.speechRate)) ? Number(raw.speechRate) : 1.0,
    sortMode: raw.sortMode === "priority" || raw.sortMode === "book" ? raw.sortMode : "book",
    voiceSwapGender: typeof raw.voiceSwapGender === "boolean" ? raw.voiceSwapGender : false,
    voiceMaleURI: typeof raw.voiceMaleURI === "string" ? raw.voiceMaleURI : "",
    voiceFemaleURI: typeof raw.voiceFemaleURI === "string" ? raw.voiceFemaleURI : "",
    kaiwaWithIntro: typeof raw.kaiwaWithIntro === "boolean" ? raw.kaiwaWithIntro : true,
    kotobaEmojiSize: ["large", "normal", "off"].includes(raw.kotobaEmojiSize) ? raw.kotobaEmojiSize : "large",
    finalSetup: sanitizeFinalSetup(raw.finalSetup)
  };
}

/**
 * Membuat objek profil N4 kosong (0% bersih).
 * @param {string} id
 * @param {string} name
 * @param {"teman" | "perbaikan"} [userMode="teman"]
 */
export function createEmptyProfile(id, name, userMode = "teman") {
  return {
    id: String(id || generateProfileId()),
    name: String(name || "Belajar N4").trim().slice(0, 32) || "Belajar N4",
    userMode: userMode === "perbaikan" ? "perbaikan" : "teman",
    chapters: {},
    kanji: {},
    kanjiWrite: {},
    refs: {},
    dokkai: {},
    kaiwaQuiz: {},
    mensetsu: {
      practicedIds: [],
      quizBest: null
    },
    history: [],
    kotoba: {
      masteredIds: [],
      reviewIds: [],
      bestStreak: 0,
      totalPlayed: 0,
      chapterScores: {},
      wrongIdsByScope: {}
    },
    finalExam: null,
    wrongBank: {},
    seenBankIds: {}
  };
}

function normalizeProfile(raw, fallbackId) {
  const base = createEmptyProfile(raw.id || fallbackId, raw.name, raw.userMode);
  base.chapters = isPlainObject(raw.chapters) ? { ...raw.chapters } : {};
  base.kanji = isPlainObject(raw.kanji) ? { ...raw.kanji } : {};
  base.kanjiWrite = isPlainObject(raw.kanjiWrite) ? { ...raw.kanjiWrite } : {};
  base.refs = isPlainObject(raw.refs) ? { ...raw.refs } : {};
  base.dokkai = isPlainObject(raw.dokkai) ? { ...raw.dokkai } : {};
  base.kaiwaQuiz = isPlainObject(raw.kaiwaQuiz) ? { ...raw.kaiwaQuiz } : {};
  if (isPlainObject(raw.mensetsu)) {
    base.mensetsu = {
      practicedIds: Array.isArray(raw.mensetsu.practicedIds) ? [...raw.mensetsu.practicedIds] : [],
      quizBest: isPlainObject(raw.mensetsu.quizBest) ? { ...raw.mensetsu.quizBest } : null
    };
  }
  base.history = Array.isArray(raw.history) ? raw.history.filter(isPlainObject).slice(0, 200) : [];
  base.wrongBank = isPlainObject(raw.wrongBank) ? { ...raw.wrongBank } : {};
  base.seenBankIds = isPlainObject(raw.seenBankIds) ? { ...raw.seenBankIds } : {};
  base.finalExam = isPlainObject(raw.finalExam) ? { ...raw.finalExam } : null;

  if (isPlainObject(raw.kotoba)) {
    base.kotoba = {
      masteredIds: Array.isArray(raw.kotoba.masteredIds) ? [...raw.kotoba.masteredIds] : [],
      reviewIds: Array.isArray(raw.kotoba.reviewIds) ? [...raw.kotoba.reviewIds] : [],
      bestStreak: typeof raw.kotoba.bestStreak === "number" ? raw.kotoba.bestStreak : 0,
      totalPlayed: typeof raw.kotoba.totalPlayed === "number" ? raw.kotoba.totalPlayed : 0,
      chapterScores: isPlainObject(raw.kotoba.chapterScores) ? { ...raw.kotoba.chapterScores } : {},
      wrongIdsByScope: isPlainObject(raw.kotoba.wrongIdsByScope) ? { ...raw.kotoba.wrongIdsByScope } : {}
    };
  }
  return base;
}

/**
 * Menulis JSON ke storage dengan deteksi eksplisit `QuotaExceededError`.
 * @param {Storage | null | undefined} storage
 * @param {string} key
 * @param {unknown} value
 * @returns {{ ok: true } | { ok: false, errorCode: "QUOTA_EXCEEDED" | "STORAGE_ERROR", message: string }}
 */
export function persistJson(storage, key, value) {
  if (!storage || typeof storage.setItem !== "function") {
    return {
      ok: false,
      errorCode: "STORAGE_ERROR",
      message: "Penyimpanan lokal browser tidak tersedia."
    };
  }
  try {
    storage.setItem(key, JSON.stringify(value));
    return { ok: true };
  } catch (err) {
    const isQuota =
      err?.name === "QuotaExceededError" ||
      err?.name === "NS_ERROR_DOM_QUOTA_REACHED" ||
      err?.code === 22 ||
      err?.code === 1014;
    if (isQuota) {
      return {
        ok: false,
        errorCode: "QUOTA_EXCEEDED",
        message: "Kuota localStorage penuh! Segera unduh Backup JSON agar progres terbaru tidak hilang."
      };
    }
    return {
      ok: false,
      errorCode: "STORAGE_ERROR",
      message: err?.message ? `Gagal menyimpan data lokal: ${err.message}` : "Gagal menyimpan data lokal."
    };
  }
}

export function loadPrefs(storage) {
  try {
    const raw = storage?.getItem?.(STORAGE_KEYS.PREFS);
    if (!raw) return defaultPrefs();
    return sanitizePrefs(JSON.parse(raw));
  } catch {
    return defaultPrefs();
  }
}

export function persistPrefs(storage, prefs) {
  return persistJson(storage, STORAGE_KEYS.PREFS, sanitizePrefs(prefs));
}

export function loadTheme(storage) {
  try {
    const t = storage?.getItem?.(STORAGE_KEYS.THEME);
    return t === "light" ? "light" : "dark";
  } catch {
    return "dark";
  }
}

export function persistTheme(storage, mode) {
  const safe = mode === "light" ? "light" : "dark";
  if (!storage || typeof storage.setItem !== "function") {
    return { ok: false, errorCode: "STORAGE_ERROR", message: "Storage tidak tersedia." };
  }
  try {
    storage.setItem(STORAGE_KEYS.THEME, safe);
    return { ok: true };
  } catch (err) {
    return persistJson(storage, STORAGE_KEYS.THEME, safe);
  }
}

export function loadProfileStore(storage) {
  try {
    const rawStr = storage?.getItem?.(STORAGE_KEYS.PROFILES);
    const raw = rawStr ? JSON.parse(rawStr) : null;
    if (isPlainObject(raw) && isPlainObject(raw.profiles)) {
      const ids = Object.keys(raw.profiles);
      if (ids.length > 0) {
        const profiles = {};
        for (const id of ids) {
          if (isPlainObject(raw.profiles[id])) {
            profiles[id] = normalizeProfile(raw.profiles[id], id);
          }
        }
        const validIds = Object.keys(profiles);
        if (validIds.length > 0) {
          const activeId = profiles[raw.activeId] ? raw.activeId : validIds[0];
          return { activeId, profiles };
        }
      }
    }
  } catch {
    // Fallback to clean N4 profile store (never reads N5 keys)
  }

  const def = createEmptyProfile("default", "Belajar N4", "teman");
  const initial = { activeId: "default", profiles: { default: def } };
  persistJson(storage, STORAGE_KEYS.PROFILES, initial);
  return initial;
}

export function persistProfileStore(storage, store) {
  return persistJson(storage, STORAGE_KEYS.PROFILES, store);
}

/**
 * Helper tunggal untuk memperbarui catatan skor terbaik lintas modul.
 * @param {{ correct?: number, total?: number, bestPct?: number, attempts?: number } | null | undefined} prev
 * @param {number} correct
 * @param {number} total
 */
export function upsertBestScore(prev, correct, total) {
  const safeTotal = Math.max(0, Math.floor(Number(total) || 0));
  const safeCorrect = Math.max(0, Math.min(safeTotal, Math.floor(Number(correct) || 0)));
  const pct = safeTotal > 0 ? Math.round((safeCorrect / safeTotal) * 100) : 0;
  const prevBest = prev && typeof prev.bestPct === "number" ? prev.bestPct : -1;
  const keepNew = !prev || pct >= prevBest;

  return {
    correct: keepNew ? safeCorrect : prev.correct,
    total: keepNew ? safeTotal : prev.total,
    bestPct: prev ? Math.max(prev.bestPct || 0, pct) : pct,
    attempts: (prev && typeof prev.attempts === "number" ? prev.attempts : 0) + 1
  };
}

/**
 * Mencatat 1 riwayat sesi belajar ke `profile.history` (maksimal 200 entri terbaru).
 */
export function recordProfileHistory(profile, entry) {
  if (!profile || !entry) return null;
  if (!Array.isArray(profile.history)) profile.history = [];
  const total = Math.max(0, Math.floor(Number(entry.total) || 0));
  const correct = Math.max(0, Math.min(total || Infinity, Math.floor(Number(entry.correct) || 0)));
  const pct = Number.isFinite(entry.pct)
    ? Math.max(0, Math.min(100, Math.round(entry.pct)))
    : total > 0
    ? Math.round((correct / total) * 100)
    : 0;
  const item = {
    ts: entry.ts || new Date().toISOString(),
    kind: String(entry.kind || "modul"),
    scope: String(entry.scope || ""),
    label: String(entry.label || ""),
    correct,
    total,
    pct
  };
  profile.history = [item, ...profile.history].slice(0, 200);
  return item;
}

/**
 * Mencatat progres tulis Kanji N4 per karakter (`mastered` jika kesalahan <= 3).
 */
export function recordKanjiWriteProgress(profile, char, mistakes = 0) {
  if (!profile || !char) return null;
  if (!isPlainObject(profile.kanjiWrite)) profile.kanjiWrite = {};
  const m = Math.max(0, Math.floor(Number(mistakes) || 0));
  const prev = isPlainObject(profile.kanjiWrite[char]) ? profile.kanjiWrite[char] : null;
  const bestMistakes = prev && typeof prev.bestMistakes === "number" ? Math.min(prev.bestMistakes, m) : m;
  const mastered = Boolean(prev?.mastered) || m <= 3;
  const next = {
    attempts: (prev?.attempts || 0) + 1,
    bestMistakes,
    mastered,
    lastAt: new Date().toISOString()
  };
  profile.kanjiWrite[char] = next;
  return next;
}

/**
 * Validasi skema ketat untuk payload Import JSON N4 sebelum menimpa state aktif.
 * @param {unknown} raw
 * @returns {{ ok: true, profile: ReturnType<typeof createEmptyProfile>, prefs: ReturnType<typeof defaultPrefs> | null } | { ok: false, error: string }}
 */
export function validateImportPayload(raw) {
  if (!isPlainObject(raw)) {
    return { ok: false, error: "File backup harus berupa objek JSON yang valid." };
  }

  const candidate = isPlainObject(raw.profile) ? raw.profile : raw;
  if (!isPlainObject(candidate.chapters)) {
    return { ok: false, error: "Struktur backup tidak valid: field chapters wajib berupa objek." };
  }

  if (candidate.kanji !== undefined && !isPlainObject(candidate.kanji)) {
    return { ok: false, error: "Struktur backup tidak valid: field kanji harus berupa objek." };
  }
  if (candidate.refs !== undefined && !isPlainObject(candidate.refs)) {
    return { ok: false, error: "Struktur backup tidak valid: field refs harus berupa objek." };
  }
  if (candidate.wrongBank !== undefined && !isPlainObject(candidate.wrongBank)) {
    return { ok: false, error: "Struktur backup tidak valid: field wrongBank harus berupa objek." };
  }
  if (candidate.seenBankIds !== undefined && !isPlainObject(candidate.seenBankIds)) {
    return { ok: false, error: "Struktur backup tidak valid: field seenBankIds harus berupa objek." };
  }
  if (candidate.kotoba !== undefined && !isPlainObject(candidate.kotoba)) {
    return { ok: false, error: "Struktur backup tidak valid: field kotoba harus berupa objek." };
  }

  return {
    ok: true,
    profile: normalizeProfile(candidate, candidate.id || "imported"),
    prefs: isPlainObject(raw.prefs) ? sanitizePrefs(raw.prefs) : null
  };
}
