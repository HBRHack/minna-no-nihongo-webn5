/**
 * Engine bersama untuk:
 * - Sampling Unseen-First Kuis Modul Bab 26-50 (`seenBankIds`) + acak opsi aman
 * - Validasi & alokasi soal Tes Akhir Gabungan Bab 26-50 (maks 10/bab, hard cap 250)
 * - Pembentuk payload Backup JSON v1 (`buildProfileBackupJson`)
 */

import { BAB_RANGE, CHAPTER_QUIZ_MAX, FINAL_HARD_CAP, FINAL_MAX_PER_BAB } from "./config.js";
import { filterTestablePool } from "./edition.js";

/**
 * Membatasi jumlah soal kuis per bab paling banyak `CHAPTER_QUIZ_MAX` (25 soal/sesi).
 * Sesi kuis per bab dilarang meminta 50–100 soal sekaligus.
 * @param {unknown} val
 * @returns {number}
 */
export function clampChapterQuizCount(val) {
  const num = Math.floor(Number(val));
  if (!Number.isFinite(num) || num < 1) return CHAPTER_QUIZ_MAX;
  return Math.max(1, Math.min(CHAPTER_QUIZ_MAX, num));
}

function shuffleCopy(list) {
  const arr = [...(Array.isArray(list) ? list : [])];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Mengacak urutan opsi pilihan ganda sambil memperbarui indeks `answer` dengan akurat.
 * @template {{ options?: unknown[], answer?: number }} T
 * @param {T} question
 * @returns {T}
 */
export function shuffleOptionsAndRemapAnswer(question) {
  if (!question || !Array.isArray(question.options) || typeof question.answer !== "number") {
    return question;
  }
  if (question.answer < 0 || question.answer >= question.options.length) {
    return question;
  }
  const hasExplains =
    Array.isArray(question.optionExplains) && question.optionExplains.length === question.options.length;
  const tagged = question.options.map((opt, idx) => ({
    opt,
    exp: hasExplains ? question.optionExplains[idx] : null,
    isCorrect: idx === question.answer
  }));
  const mixed = shuffleCopy(tagged);
  const out = {
    ...question,
    options: mixed.map((item) => item.opt),
    answer: mixed.findIndex((item) => item.isCorrect)
  };
  if (hasExplains) {
    out.optionExplains = mixed.map((item) => item.exp);
  }
  return out;
}

/**
 * Memilih soal kuis bab dengan prioritas Unseen-First:
 * soal yang ID-nya belum ada di `seenIds` dipilih lebih dulu; jika kurang, diisi soal yang sudah pernah dilihat.
 * @param {Array<Record<string, any>>} pool
 * @param {string[] | Set<string>} seenIds
 * @param {number} count
 * @param {{ shuffle?: boolean, shuffleOptions?: boolean }} [opts]
 */
export function sampleChapterQuizQuestions(pool, seenIds = [], count = 20, opts = {}) {
  const list = Array.isArray(pool) ? pool : [];
  if (list.length === 0) return [];
  const { shuffle = true, shuffleOptions = true } = opts;

  const seenSet = seenIds instanceof Set ? seenIds : new Set(Array.isArray(seenIds) ? seenIds : []);
  let unseen = list.filter((q) => !q?.id || !seenSet.has(q.id));
  let seen = list.filter((q) => q?.id && seenSet.has(q.id));

  if (shuffle) {
    unseen = shuffleCopy(unseen);
    seen = shuffleCopy(seen);
  }

  const parsedCount = Math.floor(Number(count));
  const clamped = Number.isFinite(parsedCount) && parsedCount >= 1
    ? Math.min(CHAPTER_QUIZ_MAX, parsedCount)
    : CHAPTER_QUIZ_MAX;
  const target = Math.min(list.length, clamped);

  const picked = [...unseen, ...seen].slice(0, target);
  return shuffleOptions ? picked.map((q) => shuffleOptionsAndRemapAnswer(q)) : picked;
}

/**
 * Memvalidasi setup Tes Akhir Gabungan Bab 26-50 (paritas N5 v30).
 * Mengembalikan daftar semua peringatan `errors` agar UI dapat menandai semua field sekaligus.
 * @param {Record<string, any>} setup
 */
export function validateFinalSetup(setup) {
  const errors = [];
  if (!setup || typeof setup !== "object") {
    return {
      ok: false,
      valid: false,
      k: 0,
      quota: 0,
      total: 0,
      maxForSelected: 0,
      errors: ["Konfigurasi Tes Akhir tidak valid."],
      error: "Konfigurasi Tes Akhir tidak valid.",
      normalized: null
    };
  }

  const rawBabs = Array.isArray(setup.selectedBabs) ? setup.selectedBabs : [];
  const invalidBabs = rawBabs
    .map((b) => Number(b))
    .filter((n) => !Number.isInteger(n) || n < BAB_RANGE.MIN || n > BAB_RANGE.MAX);
  const selectedBabs = [
    ...new Set(rawBabs.map((b) => Number(b)).filter((n) => Number.isInteger(n) && n >= BAB_RANGE.MIN && n <= BAB_RANGE.MAX))
  ].sort((a, b) => a - b);

  if (invalidBabs.length > 0) {
    errors.push(`Nomor bab harus berada di rentang Bab ${BAB_RANGE.MIN}–${BAB_RANGE.MAX}.`);
  }
  const k = selectedBabs.length;
  if (k === 0) {
    errors.push("Pilih minimal 1 bab terlebih dahulu pada daftar Bab 26–50.");
  }

  const syncMode = setup.syncMode === "custom_total" ? "custom_total" : "quota";
  const maxForSelected = Math.min(FINAL_HARD_CAP, k * FINAL_MAX_PER_BAB);

  const rawQuotaStr = setup.quotaInput !== undefined ? String(setup.quotaInput).trim() : String(setup.quotaPerBab ?? "");
  const quota = rawQuotaStr === "" ? NaN : Number(rawQuotaStr);
  if (syncMode === "quota") {
    if (!Number.isInteger(quota) || quota < 1) {
      errors.push("Kuota Soal per Bab minimal harus 1.");
    } else if (quota > FINAL_MAX_PER_BAB) {
      errors.push(`Kuota Soal per Bab (${quota}) melebihi batas maksimal ${FINAL_MAX_PER_BAB} soal/bab.`);
    }
  } else if (Number.isFinite(quota) && quota > FINAL_MAX_PER_BAB) {
    errors.push(`Kuota Soal per Bab (${quota}) melebihi batas maksimal ${FINAL_MAX_PER_BAB} soal/bab.`);
  }

  const rawTotalStr = setup.totalInput !== undefined ? String(setup.totalInput).trim() : String(setup.totalDesired ?? "");
  const total = syncMode === "quota"
    ? (Number.isInteger(quota) && quota >= 1 ? Math.min(FINAL_HARD_CAP, k * quota) : 0)
    : (rawTotalStr === "" ? NaN : Number(rawTotalStr));

  if (!Number.isInteger(total) || total <= 0) {
    if (k > 0) errors.push("Total Soal harus berupa angka bulat minimal 1.");
  } else {
    if (total > FINAL_HARD_CAP) {
      errors.push(`Total soal (${total}) melebihi batas maksimal keras ${FINAL_HARD_CAP} soal.`);
    }
    if (k > 0 && total > k * FINAL_MAX_PER_BAB) {
      errors.push(`Total soal (${total}) melebihi batas maksimal ${k * FINAL_MAX_PER_BAB} soal untuk ${k} bab terpilih (maks ${FINAL_MAX_PER_BAB} soal/bab).`);
    }
  }

  const timerMode = ["none", "per_q", "total_60"].includes(setup.timerMode) ? setup.timerMode : null;
  if (!timerMode) {
    errors.push("Mode timer tidak dikenali.");
  }

  const rawSecStr = setup.perQSecondsInput !== undefined ? String(setup.perQSecondsInput).trim() : String(setup.perQSeconds ?? 30);
  const perQSeconds = timerMode === "per_q" ? (rawSecStr === "" ? NaN : Number(rawSecStr)) : 30;
  if (timerMode === "per_q" && (!Number.isInteger(perQSeconds) || perQSeconds < 5 || perQSeconds > 300)) {
    errors.push("Timer per soal harus berupa angka bulat 5–300 detik.");
  }

  const correctionMode = ["drill", "end"].includes(setup.correctionMode) ? setup.correctionMode : null;
  if (!correctionMode) {
    errors.push("Mode koreksi harus 'drill' atau 'end'.");
  }

  const valid = errors.length === 0;
  return {
    ok: valid,
    valid,
    k,
    quota: Number.isFinite(quota) ? quota : 0,
    total: Number.isFinite(total) ? total : 0,
    maxForSelected,
    errors,
    error: errors[0] || "",
    normalized: valid
      ? {
          selectedBabs,
          quotaPerBab: Number.isInteger(quota) ? Math.max(1, Math.min(FINAL_MAX_PER_BAB, quota)) : 2,
          totalDesired: total,
          syncMode,
          timerMode,
          perQSeconds,
          correctionMode
        }
      : null
  };
}

/**
 * Catatan distribusi rata + sisa acak seperti N5 v30 untuk live UI Tes Akhir.
 */
export function buildFinalDistributionNote(setup, check) {
  if (!check.valid) {
    return `Perbaiki peringatan di bawah sebelum memulai tes. Batas maksimal saat ini: <strong>${check.maxForSelected} soal</strong> (${check.k} bab × ${FINAL_MAX_PER_BAB} soal/bab, hard cap ${FINAL_HARD_CAP}).`;
  }
  const base = Math.floor(check.total / check.k);
  const rem = check.total % check.k;
  if (rem === 0) {
    return `Distribusi soal: tiap bab dari <strong>${check.k} bab terpilih</strong> mendapat tepat <strong>${base} soal</strong> (diacak Fisher-Yates).`;
  }
  return `Distribusi rata + sisa acak: <strong>${check.k - rem} bab</strong> mendapat <strong>${base} soal</strong> dan <strong>${rem} bab acak</strong> mendapat <strong>${base + 1} soal</strong> (total tepat ${check.total} soal, tidak ada bab melebihi ${FINAL_MAX_PER_BAB} soal).`;
}

/**
 * Mengalokasikan jumlah soal per bab secara merata (maks 10/bab, hard cap 250).
 * @param {number[]} selectedBabs
 * @param {number} totalDesired
 * @param {Record<string | number, unknown[]>} poolsByBab
 * @param {{ includeLegacyEdition?: boolean }} [opts]
 * @returns {Record<number, number>}
 */
export function allocateFinalExamCounts(selectedBabs, totalDesired, poolsByBab, opts = {}) {
  const { includeLegacyEdition = false } = opts;
  const cleanBabs = [...new Set((selectedBabs || []).map(Number))]
    .filter((b) => Number.isInteger(b) && b >= BAB_RANGE.MIN && b <= BAB_RANGE.MAX)
    .sort((a, b) => a - b);

  const alloc = {};
  const caps = {};
  let totalCap = 0;

  for (const bab of cleanBabs) {
    const rawPool = poolsByBab?.[bab] || poolsByBab?.[String(bab)] || [];
    const testable = filterTestablePool(rawPool, { includeLegacyEdition });
    const cap = Math.min(FINAL_MAX_PER_BAB, testable.length);
    caps[bab] = cap;
    alloc[bab] = 0;
    totalCap += cap;
  }

  const target = Math.max(0, Math.min(FINAL_HARD_CAP, Math.floor(Number(totalDesired) || 0), totalCap));
  if (!cleanBabs.length || target === 0) return alloc;

  let remaining = target;
  let active = cleanBabs.filter((b) => caps[b] > 0);

  while (remaining > 0 && active.length > 0) {
    const base = Math.floor(remaining / active.length);
    if (base === 0) {
      for (const b of shuffleCopy(active)) {
        if (remaining <= 0) break;
        if (alloc[b] < caps[b]) {
          alloc[b] += 1;
          remaining -= 1;
        }
      }
      break;
    }
    let progressed = 0;
    for (const b of active) {
      const room = caps[b] - alloc[b];
      const give = Math.min(room, base, remaining);
      alloc[b] += give;
      remaining -= give;
      progressed += give;
    }
    active = active.filter((b) => alloc[b] < caps[b]);
    if (progressed === 0) break;
  }

  return alloc;
}

/**
 * Menyusun soal Tes Akhir Gabungan Bab 26-50 berdasarkan alokasi merata per bab.
 */
export function buildFinalExamQuestions(selectedBabs, totalDesired, poolsByBab, opts = {}) {
  const { includeLegacyEdition = false, shuffleOptions = true } = opts;
  const alloc = allocateFinalExamCounts(selectedBabs, totalDesired, poolsByBab, { includeLegacyEdition });
  const chosen = [];

  for (const bab of Object.keys(alloc).map(Number).sort((a, b) => a - b)) {
    const take = alloc[bab];
    if (!take) continue;
    const rawPool = poolsByBab?.[bab] || poolsByBab?.[String(bab)] || [];
    const testable = shuffleCopy(filterTestablePool(rawPool, { includeLegacyEdition })).slice(0, take);
    for (const q of testable) {
      const withMeta = { ...q, bab: q.bab || bab };
      chosen.push(shuffleOptions ? shuffleOptionsAndRemapAnswer(withMeta) : withMeta);
    }
  }

  return shuffleCopy(chosen);
}

/**
 * Membentuk payload Backup JSON v1 terstandar untuk Export & Import aman.
 */
export function buildProfileBackupJson(profile, prefs) {
  return {
    app: "Minna no Nihongo II Studio",
    version: 1,
    exportedAt: new Date().toISOString(),
    profile,
    prefs
  };
}
