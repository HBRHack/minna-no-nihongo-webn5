/**
 * Mesin belajar bersama (Desktop & Mobile) untuk:
 * - Kotoba Flashcard Flip bergelombang (auto-requeue maksimal 2 kali)
 * - Normalisasi & evaluasi Recall ketik kana/kanji/romaji
 * - Kuis Kotoba (MCQ / Recall / Campuran, batas 1..50)
 * - Kuis Kanji N4 Deck
 * Menggunakan policy Edisi 2 dari ./edition.js secara ketat.
 */

import { filterTestablePool, isLegacyOnlyItem } from "./edition.js";

export const MAX_FLASHCARD_REQUEUE = 2;

export function norm(str) {
  return String(str || "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ")
    .replace(/[。．.!！?？]/g, "");
}

export function stripKotobaMeta(str) {
  return String(str || "")
    .replace(/\[[^\]]*\]/g, "")
    .replace(/［[^］]*］/g, "")
    .replace(/\([^)]*\)/g, "")
    .replace(/（[^）]*）/g, "")
    .replace(/[～~－\-\u2014「」"]/g, "")
    .replace(/[。．.!！?？]/g, "")
    .trim();
}

export function getAcceptedKotobaForms(card) {
  if (!card || typeof card !== "object") return [];
  const forms = new Set();
  const pushCleaned = (s) => {
    const c = norm(String(s || "").replace(/[～~－\-\u2014「」"]/g, ""));
    if (c) {
      forms.add(c);
      forms.add(c.replace(/\s+/g, ""));
    }
  };
  const addVariants = (raw) => {
    if (!raw) return;
    const str = String(raw);
    const parts = str.split(/[／/]/);
    parts.concat([str]).forEach((p) => {
      pushCleaned(stripKotobaMeta(p));
      const unwrapped = p
        .replace(/\([^)]*\)/g, "")
        .replace(/（[^）]*）/g, "")
        .replace(/[\[\]［］]/g, "");
      pushCleaned(unwrapped);
      for (const m of p.matchAll(/[（(]([^）)]+)[）)]/g)) {
        pushCleaned(stripKotobaMeta(m[1]));
      }
    });
  };
  addVariants(card.kana);
  addVariants(card.romaji);
  if (card.kanji) addVariants(card.kanji);
  return [...forms].filter(Boolean);
}

export function isRecallAnswerCorrect(card, rawInput) {
  const normalized = norm(rawInput);
  if (!normalized) return false;
  const compact = normalized.replace(/\s+/g, "");
  const accepted = getAcceptedKotobaForms(card);
  return accepted.includes(normalized) || accepted.includes(compact);
}

export function clampKotobaQuizCount(val) {
  const num = Number(val);
  if (!Number.isFinite(num) || num <= 0) return Number.isFinite(num) ? 1 : 20;
  return Math.max(1, Math.min(50, Math.floor(num)));
}

export function orderKotobaEd2First(list) {
  const arr = Array.isArray(list) ? list : [];
  return [...arr.filter((item) => !isLegacyOnlyItem(item)), ...arr.filter((item) => isLegacyOnlyItem(item))];
}

function shuffleCopy(list) {
  const arr = [...(list || [])];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function createFlashcardSession(cards, { waveSize = 10, includeLegacyEdition = false } = {}) {
  const pool = filterTestablePool(cards, { includeLegacyEdition });
  const limit = waveSize === "all" ? pool.length : Math.max(1, Math.min(pool.length, Number(waveSize) || 10));
  const wave = shuffleCopy(pool).slice(0, limit);
  return {
    queue: wave,
    initialCount: wave.length,
    cursor: 0,
    requeueCounts: {},
    masteredIds: [],
    reviewIds: [],
    flipped: false,
    finished: wave.length === 0
  };
}

export function gradeFlashcard(session, knewIt) {
  if (!session || session.finished || session.cursor >= (session.queue || []).length) {
    return { ...(session || {}), finished: true };
  }
  const card = session.queue[session.cursor];
  const queue = [...session.queue];
  const requeueCounts = { ...(session.requeueCounts || {}) };
  const masteredSet = new Set(session.masteredIds || []);
  const reviewSet = new Set(session.reviewIds || []);

  if (knewIt) {
    masteredSet.add(card.id);
    reviewSet.delete(card.id);
  } else {
    reviewSet.add(card.id);
    const prev = Number(requeueCounts[card.id] || 0);
    if (prev < MAX_FLASHCARD_REQUEUE) {
      requeueCounts[card.id] = prev + 1;
      queue.push(card);
    }
  }

  const nextCursor = session.cursor + 1;
  return {
    ...session,
    queue,
    cursor: nextCursor,
    requeueCounts,
    masteredIds: [...masteredSet],
    reviewIds: [...reviewSet],
    flipped: false,
    finished: nextCursor >= queue.length
  };
}

export function buildKotobaQuizQuestions(items, { count = 20, mode = "mcq", includeLegacyEdition = false, distractorPool = null } = {}) {
  const pool = filterTestablePool(items, { includeLegacyEdition }).filter((w) => w && w.arti && (w.kanji || w.kana));
  if (pool.length === 0) return [];

  const targetCount = Math.min(pool.length, clampKotobaQuizCount(count));
  const distBase = Array.isArray(distractorPool) && distractorPool.length >= 4
    ? filterTestablePool(distractorPool, { includeLegacyEdition }).filter((w) => w && w.arti)
    : pool;

  const picked = shuffleCopy(pool).slice(0, targetCount);
  return picked.map((card, idx) => {
    const qType = mode === "mixed" ? (idx % 2 === 0 ? "mcq" : "recall") : mode === "recall" ? "recall" : "mcq";
    if (qType === "recall") {
      return {
        id: `kq-${card.id}`,
        kind: "recall",
        bab: card.bab,
        card,
        prompt: card.arti,
        hint: `Bab ${card.bab} · Ketik Kana / Kanji / Romaji`,
        answerText: card.kanji || card.kana,
        romaji: card.romaji || ""
      };
    }
    const distractors = shuffleCopy(distBase.filter((x) => x.id !== card.id && norm(x.arti) !== norm(card.arti))).slice(0, 3);
    const opts = shuffleCopy([card, ...distractors]);
    return {
      id: `kq-${card.id}`,
      kind: "mcq",
      bab: card.bab,
      card,
      prompt: card.kanji || card.kana,
      romaji: card.romaji || "",
      options: opts.map((o) => ({ id: o.id, text: o.arti })),
      answer: opts.findIndex((o) => o.id === card.id)
    };
  });
}

export function buildKanjiQuizQuestions(kanjiItems, { count = 15, includeLegacyEdition = false, distractorPool = null } = {}) {
  const pool = filterTestablePool(kanjiItems, { includeLegacyEdition }).filter((k) => k && k.kanji && k.arti);
  if (pool.length === 0) return [];

  const targetCount = Math.min(pool.length, clampKotobaQuizCount(count));
  const distBase = Array.isArray(distractorPool) && distractorPool.length >= 4
    ? filterTestablePool(distractorPool, { includeLegacyEdition }).filter((k) => k && k.arti)
    : pool;

  const picked = shuffleCopy(pool).slice(0, targetCount);
  return picked.map((k) => {
    const ex = (k.examples || [])[0];
    const distractors = shuffleCopy(distBase.filter((x) => x.id !== k.id && norm(x.arti) !== norm(k.arti))).slice(0, 3);
    const opts = shuffleCopy([k, ...distractors]);
    return {
      id: `knq-${k.id}`,
      bab: k.bab,
      kanjiObj: k,
      kanji: k.kanji,
      on: k.on || "",
      kun: k.kun || "",
      example: ex || null,
      options: opts.map((o) => ({ id: o.id, text: `${o.arti}${o.kun || o.on ? ` (${[o.on, o.kun].filter(Boolean).join(" / ")})` : ""}` })),
      answer: opts.findIndex((o) => o.id === k.id),
      explain: `${k.kanji} = ${k.arti}${ex ? ` · Contoh: ${ex.jp} (${ex.arti})` : ""}`
    };
  });
}
