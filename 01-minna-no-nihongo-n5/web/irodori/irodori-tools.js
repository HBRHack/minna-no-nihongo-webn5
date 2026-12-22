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
    "cardMastered",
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
      if (isPlainObject(v)) {
        out[k] = { ...v };
      } else if (v !== undefined) {
        out[k] = v;
      }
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
      cardMastered: dedupeStrings(src.cardMastered),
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

  function summarizeStats(store, meta, lessonsData) {
    const norm = normalizeStore(store);
    const metaObj = isPlainObject(meta) ? meta : {};
    const candos = Array.isArray(metaObj.candos) ? metaObj.candos : [];
    const lessons = Array.isArray(metaObj.lessons) ? metaObj.lessons : [];
    const lessonsMap = isPlainObject(lessonsData) ? lessonsData : {};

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
        pctDone
      },
      phrases: {
        mastered: norm.cardMastered.length,
        total: totalPhrases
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

  root.MNN_IRODORI_TOOLS = {
    STORAGE_KEY,
    normalizeStore,
    getCandoLevel,
    setCandoLevel,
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
