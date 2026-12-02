/**
 * Mesin Drill Fleksibel N4 (Multi-Pilih, Custom Loop 1x..Nx / Infinite, Mode Hafalan vs Testing,
 * Filter Kotoba Belum Hafal / Ditandai Ulang, Drill Kanji N4, & Drill Konjugasi/Partikel N4).
 */

import { N4_CONJUGATION_LABS } from "./navigation-lab.js";

function shuffleCopy(list) {
  const arr = [...(Array.isArray(list) ? list : [])];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Sanitasi target loop: `0` berarti Infinite (♾️), selain itu 1..20.
 * @param {unknown} val
 */
export function sanitizeLoopTarget(val) {
  if (val === 0 || val === "0" || val === Infinity) return 0;
  const raw = String(val == null ? "" : val).trim().toLowerCase();
  if (raw === "inf" || raw === "infinite") return 0;
  const n = parseInt(raw, 10);
  if (!Number.isFinite(n) || n < 1) return 1;
  return Math.min(20, n);
}

/**
 * Membangun deck acak berulang sesuai target loop (0 = 1 putaran acak yang di-recycle saat habis).
 * @template T
 * @param {T[]} items
 * @param {number|string} loopTarget
 */
export function buildLoopedDeck(items, loopTarget) {
  const base = Array.isArray(items) ? items.filter(Boolean) : [];
  if (!base.length) return [];
  const loops = sanitizeLoopTarget(loopTarget);
  if (loops === 0) {
    return shuffleCopy(base).map((it) => ({ ...it, _loopRound: 1 }));
  }
  const out = [];
  for (let r = 0; r < loops; r++) {
    shuffleCopy(base).forEach((it) => {
      out.push({ ...it, _loopRound: r + 1 });
    });
  }
  return out;
}

/**
 * Menyisipkan ulang item yang salah beberapa langkah ke depan pada mode Hafalan (Loop).
 */
export function queueRequeueItem(deck, curIdx, item, gap = 2) {
  if (!Array.isArray(deck) || !item) return deck;
  const insertAt = Math.min(deck.length, Math.max(0, Number(curIdx) || 0) + 1 + Math.max(1, Number(gap) || 2));
  deck.splice(insertAt, 0, { ...item, _requeued: true });
  return deck;
}

/**
 * Sanitasi filter Kotoba per bab: `"all" | "unmastered" | "review"`.
 * @param {unknown} val
 */
export function sanitizeKotobaPoolFilter(val) {
  const s = String(val || "all");
  return s === "unmastered" || s === "review" || s === "mastered" ? s : "all";
}

/**
 * Memfilter daftar Kotoba berdasarkan status Hafal (`masteredIds`) dan Ditandai Ulang (`reviewIds`).
 * @param {Array<{ id: string }>} words
 * @param {string} poolFilter
 * @param {Set<string> | string[]} masteredIds
 * @param {Set<string> | string[]} reviewIds
 */
export function filterKotobaPool(words, poolFilter, masteredIds, reviewIds) {
  const list = Array.isArray(words) ? words : [];
  const mSet = masteredIds instanceof Set ? masteredIds : new Set(Array.isArray(masteredIds) ? masteredIds : []);
  const rSet = reviewIds instanceof Set ? reviewIds : new Set(Array.isArray(reviewIds) ? reviewIds : []);
  const masteredList = list.filter((w) => w && mSet.has(w.id));
  const unmasteredList = list.filter((w) => w && !mSet.has(w.id));
  const reviewList = list.filter((w) => w && rSet.has(w.id));
  const mode = sanitizeKotobaPoolFilter(poolFilter);
  const filtered =
    mode === "unmastered"
      ? unmasteredList
      : mode === "review"
      ? reviewList
      : mode === "mastered"
      ? masteredList
      : list;

  return {
    mode,
    filtered,
    counts: {
      all: list.length,
      mastered: masteredList.length,
      unmastered: unmasteredList.length,
      review: reviewList.length
    }
  };
}

/**
 * Membangun 1 soal Drill Kanji N4 untuk mode:
 * - `"kanji2arti"`: lihat Kanji -> pilih arti Indonesia
 * - `"kanji2read"`: lihat Kanji -> pilih bacaan On/Kun
 * - `"arti2kanji"`: lihat arti + bacaan (disembunyikan jika testing) -> pilih Kanji
 */
export function buildKanjiDrillQuestion(item, allKanji, { mode = "kanji2arti", hideClue = false } = {}) {
  const pool = Array.isArray(allKanji) && allKanji.length ? allKanji : [item];
  const readingText = (k) => [k.kun ? `Kun: ${k.kun}` : "", k.on ? `On: ${k.on}` : ""].filter(Boolean).join(" · ") || k.kanji;

  const getValue = (k) => {
    if (mode === "kanji2read") return readingText(k);
    if (mode === "arti2kanji") return k.kanji;
    return k.arti || k.kanji;
  };

  const correctVal = getValue(item);
  const seen = new Set([correctVal]);
  const distractors = [];
  for (const cand of shuffleCopy(pool)) {
    if (distractors.length >= 3) break;
    if (!cand || cand.id === item.id) continue;
    const v = getValue(cand);
    if (!v || seen.has(v)) continue;
    seen.add(v);
    distractors.push({ jp: v, romaji: "" });
  }

  const options = shuffleCopy([{ jp: correctVal, romaji: "" }, ...distractors]);
  const answer = options.findIndex((o) => o.jp === correctVal);

  let prompt = item.kanji;
  let sub = "";
  if (mode === "kanji2read") {
    prompt = `Pilih bacaan On/Kun untuk Kanji 「${item.kanji}」`;
    sub = hideClue ? "" : `Arti: ${item.arti}`;
  } else if (mode === "arti2kanji") {
    prompt = `Pilih Kanji untuk arti 「${item.arti}」`;
    sub = hideClue ? "" : readingText(item);
  } else {
    prompt = `Pilih arti Kanji 「${item.kanji}」`;
    sub = hideClue ? "" : readingText(item);
  }

  const explain = `Kanji ${item.kanji} (${readingText(item)}) bermakna "${item.arti}" (Bab ${item.bab}).`;
  const optionExplains = options.map((o, idx) => {
    if (idx === answer) return explain;
    const match = pool.find((k) => getValue(k) === o.jp);
    if (match) return `Bukan ini — 「${o.jp}」 milik Kanji ${match.kanji} (${match.arti}, Bab ${match.bab}).`;
    return `Tidak cocok — jawaban tepat untuk ${item.kanji} adalah 「${correctVal}」.`;
  });

  return {
    id: `kd_${item.id}_${mode}`,
    item,
    mode,
    prompt,
    sub,
    options,
    answer,
    quickAnswer: `${item.kanji} = ${item.arti} (${readingText(item)}).`,
    explain,
    optionExplains
  };
}

/**
 * Mengumpulkan pool item Drill Konjugasi N4 berdasarkan daftar ID lab yang dipilih.
 * @param {string[]} selectedLabIds
 */
export function buildConjugationDrillPool(selectedLabIds) {
  const wanted = new Set(Array.isArray(selectedLabIds) && selectedLabIds.length ? selectedLabIds : N4_CONJUGATION_LABS.map((l) => l.id));
  const items = [];
  for (const lab of N4_CONJUGATION_LABS) {
    if (!wanted.has(lab.id)) continue;
    (lab.items || []).forEach((it, idx) => {
      items.push({
        ...it,
        id: `${lab.id}_${it.id || idx}`,
        labId: lab.id,
        labTitle: lab.title,
        bab: lab.bab
      });
    });
  }
  return items;
}

/**
 * Membangun 1 soal Drill Konjugasi N4 lengkap dengan `quickAnswer` & `optionExplains` 4 opsi.
 */
export function buildConjugationDrillQuestion(entry, allPool, { hideClue = false } = {}) {
  const pool = Array.isArray(allPool) && allPool.length ? allPool : [entry];
  const sameLab = pool.filter((x) => x.labId === entry.labId && x.id !== entry.id);
  const others = pool.filter((x) => x.labId !== entry.labId);
  const candidates = [...shuffleCopy(sameLab), ...shuffleCopy(others)];

  const correctJp = entry.targetForm;
  const seen = new Set([correctJp]);
  const distractors = [];
  for (const cand of candidates) {
    if (distractors.length >= 3) break;
    if (!cand?.targetForm || seen.has(cand.targetForm)) continue;
    seen.add(cand.targetForm);
    distractors.push({ jp: cand.targetForm, romaji: cand.targetRomaji || "", _src: cand });
  }

  const options = shuffleCopy([{ jp: correctJp, romaji: entry.targetRomaji || "", _src: entry }, ...distractors]);
  const answer = options.findIndex((o) => o.jp === correctJp);

  const prompt = `Ubah ${entry.masu} (${entry.arti}) ke bentuk ${entry.labTitle.split("—")[0].trim()}!`;
  const sub = hideClue ? `Bab ${entry.bab}` : `${entry.group} · Rumus: ${entry.changeRule?.from || ""} → ${entry.changeRule?.to || ""}`;
  const explain = `${entry.masu} (${entry.group}) → ${entry.targetForm}: ${entry.ruleNote || ""}`;

  const optionExplains = options.map((o, idx) => {
    if (idx === answer) return `Benar: ${entry.masu} → ${entry.targetForm}. ${entry.ruleNote || ""}`;
    const src = o._src;
    if (src) return `Salah — ${o.jp} adalah bentuk target dari ${src.masu} (${src.arti}).`;
    return `Salah — bentuk yang tepat untuk ${entry.masu} adalah ${entry.targetForm}.`;
  });

  return {
    id: `cd_${entry.id}`,
    entry,
    prompt,
    sub,
    options: options.map(({ jp, romaji }) => ({ jp, romaji })),
    answer,
    quickAnswer: `${entry.masu} → ${entry.targetForm} (${entry.changeRule?.from || ""}→${entry.changeRule?.to || ""}).`,
    explain,
    optionExplains
  };
}
