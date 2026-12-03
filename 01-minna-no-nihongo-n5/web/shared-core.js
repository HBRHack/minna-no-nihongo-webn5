/* Shared Core Utilities — Minna no Nihongo I (Desktop + Mobile)
 * Satu sumber kebenaran untuk fungsi murni (formatting, Speech/TTS cleanup,
 * validasi & variasi Kotoba, angka/tanggal, serta acak opsi kuis).
 */
(function (root) {
  "use strict";

  const ASSET_VERSION = "20261203-v41";
  const FURIGANA_PAIR_RE = /([0-9０-９,]*[\u4e00-\u9faf々ヶ]+)\[([\u3040-\u309f\u30a0-\u30ffー]+)\]/g;

  function detectDeviceProfile() {
    const nav = typeof navigator !== "undefined" ? navigator : {};
    const win = typeof window !== "undefined" ? window : {};
    const ua = nav.userAgent || "";
    const isCoarse = !!(win.matchMedia && win.matchMedia("(pointer: coarse)").matches);
    const minScreen = win.screen ? Math.min(win.screen.width || 9999, win.screen.height || 9999) : 9999;
    const isStandalone = !!(
      (win.matchMedia && win.matchMedia("(display-mode: standalone)").matches) ||
      nav.standalone === true
    );
    const isPhoneUa = !!(
      (nav.userAgentData && nav.userAgentData.mobile) ||
      /iPhone|iPod|Windows Phone|Android.*Mobile|Mobile/i.test(ua)
    );
    const isHardPhone = isPhoneUa || (isCoarse && minScreen <= 640);
    const isIpadDesktopUa = /Macintosh/i.test(ua) && (nav.maxTouchPoints || 0) > 1;
    const isTablet = !isHardPhone && (/iPad|Tablet|Android/i.test(ua) || isIpadDesktopUa);
    const isIos = /iPhone|iPad|iPod/i.test(ua) || isIpadDesktopUa;
    return { isHardPhone, isTablet, isMobileOrTablet: isHardPhone || isTablet, isStandalone, isIos };
  }

  function esc(str) {
    return String(str === undefined || str === null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function stripFuriganaMarkup(str) {
    return String(str || "").replace(FURIGANA_PAIR_RE, "$1");
  }

  function norm(str) {
    return String(str || "")
      .trim()
      .toLowerCase()
      .replace(/\s+/g, " ")
      .replace(/[。．.!！?？]/g, "");
  }

  function hasJapaneseText(str) {
    return /[\u3040-\u309f\u30a0-\u30ff\u4e00-\u9faf]/.test(String(str || ""));
  }

  function cleanJpSpeech(raw) {
    return String(raw || "")
      .replace(/([0-9０-９,]*[\u4e00-\u9faf々ヶ]+)\[([\u3040-\u309f\u30a0-\u30ffー]+)\]/g, "$2")
      .replace(/(?:^|\n)\s*[ABＡＢ]\s*[:：]\s*/g, "\n")
      .replace(/\r?\n+/g, "、")
      .replace(/（[　\s]*）/g, "")
      .replace(/\([^\)]*\)/g, "")
      .replace(/（[^）]*）/g, "")
      .replace(/［[^］]*］/g, "")
      .replace(/[「」]/g, "")
      .replace(/↔/g, "、")
      .replace(/\//g, "、")
      .replace(/・/g, "、")
      .replace(/\s+/g, " ")
      .replace(/^[\s、]+|[\s、]+$/g, "")
      .trim();
  }

  function extractSpeakablePrompt(prompt) {
    const raw = String(prompt || "");
    const quoted = [...raw.matchAll(/「([^」]+)」/g)]
      .map((m) => cleanJpSpeech(m[1]))
      .filter((s) => hasJapaneseText(s) && s.length >= 2 && s !== "〜" && s !== "～");
    if (quoted.length > 0) return quoted.join("、");
    if (hasJapaneseText(raw) && !/[a-zA-Z]{4,}/.test(raw)) {
      return cleanJpSpeech(raw);
    }
    return "";
  }

  function formatJpHtml(str) {
    return esc(String(str || ""))
      .replace(FURIGANA_PAIR_RE, "<ruby>$1<rt>$2</rt></ruby>")
      .replace(/\r?\n/g, "<br>");
  }

  function formatPromptHtml(str) {
    const raw = String(str || "");
    const lines = raw.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    const speakerLines = lines.filter((l) => /^[ABＡＢ]\s*[:：]\s*/.test(l));
    if (lines.length > 1 && speakerLines.length >= 2) {
      const inner = lines.map((line) => {
        const m = /^([ABＡＢ])\s*[:：]\s*(.*)$/.exec(line);
        if (!m) return `<div class="conv-note">${formatJpHtml(line)}</div>`;
        const spk = m[1] === "Ａ" ? "A" : m[1] === "Ｂ" ? "B" : m[1];
        return `<div class="conv-turn"><span class="conv-speaker">${esc(spk)}</span><span class="conv-text">${formatJpHtml(m[2])}</span></div>`;
      }).join("");
      return `<div class="conv-block">${inner}</div>`;
    }
    return formatJpHtml(raw);
  }

  function formatRomajiHtml(str) {
    const raw = String(str || "");
    const lines = raw.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    if (lines.length > 1) {
      return lines.map((l) => `<span class="conv-romaji-line">${esc(l)}</span>`).join("");
    }
    return esc(raw);
  }

  function shuffleCopy(arr) {
    const copy = Array.isArray(arr) ? [...arr] : [];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function shuffleQuestionOptions(q, babNum) {
    const cloned = { ...q, bab: Number(q.bab) || babNum };
    if (cloned.type === "mcq" && Array.isArray(cloned.options) && cloned.options.length > 1) {
      const hasExplains =
        Array.isArray(cloned.optionExplains) &&
        cloned.optionExplains.length === cloned.options.length;
      const tagged = cloned.options.map((opt, idx) => ({
        opt: opt && typeof opt === "object" ? { ...opt } : { jp: String(opt || ""), romaji: "" },
        optExplain: hasExplains ? String(cloned.optionExplains[idx] || "") : null,
        isCorrect: idx === cloned.answer
      }));
      const mixed = shuffleCopy(tagged);
      cloned.options = mixed.map((item) => item.opt);
      cloned.answer = mixed.findIndex((item) => item.isCorrect);
      if (hasExplains) {
        cloned.optionExplains = mixed.map((item) => item.optExplain);
      }
    }
    return cloned;
  }

  function ensureExtendedProfileFields(prof) {
    if (!prof || typeof prof !== "object") return prof;
    if (!Array.isArray(prof.history)) prof.history = [];
    if (!prof.kaiwa || typeof prof.kaiwa !== "object" || Array.isArray(prof.kaiwa)) {
      prof.kaiwa = {};
    }
    if (!prof.choukai || typeof prof.choukai !== "object" || Array.isArray(prof.choukai)) {
      prof.choukai = {};
    }
    if (!prof.dokkai || typeof prof.dokkai !== "object" || Array.isArray(prof.dokkai)) {
      prof.dokkai = {};
    }
    if (!prof.mensetsu || typeof prof.mensetsu !== "object" || Array.isArray(prof.mensetsu)) {
      prof.mensetsu = { practicedIds: [], quizBest: null };
    } else {
      if (!Array.isArray(prof.mensetsu.practicedIds)) prof.mensetsu.practicedIds = [];
      if (prof.mensetsu.quizBest === undefined) prof.mensetsu.quizBest = null;
    }
    if (!prof.kanaProgress || typeof prof.kanaProgress !== "object" || Array.isArray(prof.kanaProgress)) {
      prof.kanaProgress = { writtenKana: {}, writtenKanji: {}, kanjiRead: {}, townPos: {}, readingDone: {} };
    } else {
      if (!prof.kanaProgress.writtenKana || typeof prof.kanaProgress.writtenKana !== "object") prof.kanaProgress.writtenKana = {};
      if (!prof.kanaProgress.writtenKanji || typeof prof.kanaProgress.writtenKanji !== "object") prof.kanaProgress.writtenKanji = {};
      if (!prof.kanaProgress.kanjiRead || typeof prof.kanaProgress.kanjiRead !== "object") prof.kanaProgress.kanjiRead = {};
      if (!prof.kanaProgress.townPos || typeof prof.kanaProgress.townPos !== "object") prof.kanaProgress.townPos = {};
      if (!prof.kanaProgress.readingDone || typeof prof.kanaProgress.readingDone !== "object") prof.kanaProgress.readingDone = {};
    }
    return prof;
  }

  function recordProfileHistory(prof, entry) {
    if (!prof || !entry) return null;
    ensureExtendedProfileFields(prof);
    const total = Math.max(0, Number(entry.total) || 0);
    const correct = Math.max(0, Number(entry.correct) || 0);
    const pct = Number.isFinite(entry.pct)
      ? Math.round(entry.pct)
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
    prof.history = [item, ...prof.history].slice(0, 200);
    return item;
  }

  function getQuestionQuickAnswer(q) {
    if (!q || typeof q !== "object") return "";
    if (typeof q.quickAnswer === "string" && q.quickAnswer.trim()) {
      return q.quickAnswer.trim();
    }
    const exp = String(q.explain || "").trim();
    if (!exp) return "";
    const firstSentence = exp.split(/(?<=[.!?])\s+/)[0] || exp;
    return firstSentence.length > 145 ? `${firstSentence.slice(0, 142)}...` : firstSentence;
  }

  function renderOptionBreakdownHtml(q, pickedIdx, opts = {}) {
    if (!q || !Array.isArray(q.options) || q.options.length === 0) return "";
    const cls = opts.clsPrefix || "opt-exp";
    const showRomaji = opts.showRomaji !== false;
    const letters = ["A", "B", "C", "D"];
    const hasManualExplains =
      Array.isArray(q.optionExplains) && q.optionExplains.length === q.options.length;
    const correctOpt = q.options[q.answer] || {};
    const correctDisplay = stripFuriganaMarkup(correctOpt.jp || "");

    const items = q.options
      .map((opt, idx) => {
        const isCorrect = idx === q.answer;
        const isPickedWrong = pickedIdx === idx && !isCorrect;
        const stateCls = isCorrect
          ? "is-correct"
          : isPickedWrong
          ? "is-picked-wrong"
          : "is-wrong";
        const badgeText = isCorrect
          ? "✓ Jawaban Benar"
          : isPickedWrong
          ? "✕ Pilihanmu (Salah)"
          : "✕ Salah";
        const reason = hasManualExplains
          ? String(q.optionExplains[idx] || "")
          : isCorrect
          ? String(q.explain || "Sesuai dengan pola kalimat, partikel, dan konteks pada soal.")
          : `Tidak tepat untuk soal ini — pilihan yang sesuai pola adalah 「${correctDisplay}」.`;
        const romHtml =
          showRomaji && opt && opt.romaji
            ? ` <span class="${esc(cls)}-romaji">(${esc(opt.romaji)})</span>`
            : "";

        return `<div class="${esc(cls)}-item ${stateCls}">
          <div class="${esc(cls)}-head">
            <span class="${esc(cls)}-letter">${letters[idx] || idx + 1}</span>
            <span class="${esc(cls)}-jp">${formatJpHtml(opt && opt.jp ? opt.jp : "")}${romHtml}</span>
            <span class="${esc(cls)}-badge ${stateCls}">${badgeText}</span>
          </div>
          <p class="${esc(cls)}-text">${formatJpHtml(reason)}</p>
        </div>`;
      })
      .join("");

    return `<div class="${esc(cls)}-list">${items}</div>`;
  }

  function sanitizeKotobaPoolFilter(val) {
    const s = String(val || "all");
    return s === "unmastered" || s === "review" ? s : "all";
  }

  function filterKotobaPool(words, poolFilter, masteredSet, reviewSet) {
    const list = Array.isArray(words) ? words : [];
    const mSet = masteredSet instanceof Set ? masteredSet : new Set();
    const rSet = reviewSet instanceof Set ? reviewSet : new Set();
    const unmasteredList = list.filter((w) => w && !mSet.has(w.id));
    const reviewList = list.filter((w) => w && rSet.has(w.id));
    const mode = sanitizeKotobaPoolFilter(poolFilter);
    const filtered =
      mode === "unmastered" ? unmasteredList : mode === "review" ? reviewList : list;
    return {
      filtered,
      counts: {
        all: list.length,
        unmastered: unmasteredList.length,
        review: reviewList.length
      }
    };
  }

  function isKotobaEd2(w) {
    return !Array.isArray(w && w.ed) || w.ed.includes(2);
  }

  function isKotobaEd2New(w) {
    return Array.isArray(w && w.ed) && w.ed.includes(2) && !w.ed.includes(1);
  }

  function isKotobaArchiveEd1(w) {
    return Array.isArray(w && w.ed) && w.ed.includes(1) && !w.ed.includes(2);
  }

  function orderKotobaEd2First(list) {
    const arr = Array.isArray(list) ? list : [];
    return [...arr.filter(isKotobaEd2), ...arr.filter(isKotobaArchiveEd1)];
  }

  function kotobaEditionBadgeHtml(w, baseCls = "kotoba-ed-pill") {
    if (isKotobaArchiveEd1(w)) return `<span class="${esc(baseCls)} is-ed1">Arsip Ed. 1</span>`;
    if (isKotobaEd2New(w)) return `<span class="${esc(baseCls)} is-ed2">Ed. 2</span>`;
    return "";
  }

  function clampKotobaQuizCount(val) {
    const n = Math.floor(Number(val) || 20);
    return Math.max(1, Math.min(50, n));
  }

  function sanitizeKotobaBatchSize(val) {
    const s = String(val || "5");
    return ["5", "10", "15", "all"].includes(s) ? s : "5";
  }

  function sanitizeKotobaBatchByScope(raw) {
    if (!raw || typeof raw !== "object") return {};
    const out = {};
    Object.entries(raw).forEach(([k, v]) => {
      if (["5", "10", "15", "all"].includes(String(v))) out[String(k)] = String(v);
    });
    return out;
  }

  function stripKotobaMeta(str) {
    return String(str || "")
      .replace(/\[[^\]]*\]/g, "")
      .replace(/［[^］]*］/g, "")
      .replace(/\([^\)]*\)/g, "")
      .replace(/（[^）]*）/g, "")
      .replace(/[～~－\-「」"]/g, "")
      .replace(/[。．.!！?？]/g, "")
      .trim();
  }

  function getAcceptedKotobaForms(card) {
    const forms = new Set();
    const pushCleaned = (s) => {
      const c = norm(String(s || "").replace(/[～~－\-「」"]/g, ""));
      if (c) {
        forms.add(c);
        forms.add(c.replace(/\s+/g, ""));
      }
    };
    const addVariants = (raw) => {
      if (!raw) return;
      const parts = String(raw).split(/[／/]/);
      parts.concat([String(raw)]).forEach((p) => {
        pushCleaned(stripKotobaMeta(p));
        const unwrapped = p
          .replace(/\([^\)]*\)/g, "")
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

  function numberToJapanese(n) {
    const num = Math.max(0, Math.min(99999, Math.floor(Number(n) || 0)));
    if (num === 0) return { jp: "ゼロ（れい）", romaji: "zero (rei)", note: "Nol" };
    const ones = ["", "いち", "に", "さん", "よん", "ご", "ろく", "なな", "はち", "きゅう"];
    const onesR = ["", "ichi", "ni", "san", "yon", "go", "roku", "nana", "hachi", "kyuu"];
    const hundreds = ["", "ひゃく", "にひゃく", "さんびゃく", "よんひゃく", "ごひゃく", "ろっぴゃく", "ななひゃく", "はっぴゃく", "きゅうひゃく"];
    const hundredsR = ["", "hyaku", "nihyaku", "sanbyaku", "yonhyaku", "gohyaku", "roppyaku", "nanahyaku", "happyaku", "kyuuhyaku"];
    const thousands = ["", "せん", "にせん", "さんぜん", "よんせん", "ごせん", "ろくせん", "ななせん", "はっせん", "きゅうせん"];
    const thousandsR = ["", "sen", "nisen", "sanzen", "yonsen", "gosen", "rokusen", "nanasen", "hassen", "kyuusen"];

    const man = Math.floor(num / 10000);
    const sen = Math.floor((num % 10000) / 1000);
    const hyaku = Math.floor((num % 1000) / 100);
    const juu = Math.floor((num % 100) / 10);
    const ichi = num % 10;

    const jpParts = [];
    const rParts = [];
    const notes = [];

    if (man > 0) {
      jpParts.push(ones[man] + "まん");
      rParts.push(onesR[man] + "man");
      if (man === 1) notes.push("10.000 wajib pakai いち (いちまん)");
    }
    if (sen > 0) {
      jpParts.push(thousands[sen]);
      rParts.push(thousandsR[sen]);
      if (sen === 3) notes.push("3.000 = さんぜん (pengecualian!)");
      if (sen === 8) notes.push("8.000 = はっせん (pengecualian!)");
    }
    if (hyaku > 0) {
      jpParts.push(hundreds[hyaku]);
      rParts.push(hundredsR[hyaku]);
      if (hyaku === 3) notes.push("300 = さんびゃく (pengecualian!)");
      if (hyaku === 6) notes.push("600 = ろっぴゃく (pengecualian!)");
      if (hyaku === 8) notes.push("800 = はっぴゃく (pengecualian!)");
    }
    if (juu > 0) {
      jpParts.push((juu === 1 ? "" : ones[juu]) + "じゅう");
      rParts.push((juu === 1 ? "" : onesR[juu]) + "juu");
    }
    if (ichi > 0) {
      jpParts.push(ones[ichi]);
      rParts.push(onesR[ichi]);
    }
    return {
      jp: jpParts.join(" "),
      romaji: rParts.join(" "),
      note: notes.length ? notes.join(" · ") : "Aturan normal (tanpa perubahan bunyi khusus)."
    };
  }

  const DATE_READINGS = {
    1:  ["ついたち", "tsuitachi", true],
    2:  ["ふつか", "futsuka", true],
    3:  ["みっか", "mikka", true],
    4:  ["よっか", "yokka", true],
    5:  ["いつか", "itsuka", true],
    6:  ["むいか", "muika", true],
    7:  ["なのか", "nanoka", true],
    8:  ["ようか", "youka", true],
    9:  ["ここのか", "kokonoka", true],
    10: ["とおか", "tooka", true],
    11: ["じゅういちにち", "juuichinichi", false],
    12: ["じゅうににち", "juuninichi", false],
    13: ["じゅうさんにち", "juusannichi", false],
    14: ["じゅうよっか", "juuyokka", true],
    15: ["じゅうごにち", "juugonichi", false],
    16: ["じゅうろくにち", "juurokunichi", false],
    17: ["じゅうしちにち", "juushichinichi", false],
    18: ["じゅうはちにち", "juuhachinichi", false],
    19: ["じゅうくにち", "juukunichi", true],
    20: ["はつか", "hatsuka", true],
    21: ["にじゅういちにち", "nijuuichinichi", false],
    22: ["にじゅうににち", "nijuuninichi", false],
    23: ["にじゅうさんにち", "nijuusannichi", false],
    24: ["にじゅうよっか", "nijuuyokka", true],
    25: ["にじゅうごにち", "nijuugonichi", false],
    26: ["にじゅうろくにち", "nijuurokunichi", false],
    27: ["にじゅうしちにち", "nijuushichinichi", false],
    28: ["にじゅうはちにち", "nijuuhachinichi", false],
    29: ["にじゅうくにち", "nijuukunichi", true],
    30: ["さんじゅうにち", "sanjuunichi", false],
    31: ["さんじゅういちにち", "sanjuuichinichi", false]
  };

  // ===== KANA TOWN ROMAJI NORMALIZATION & HANZI-WRITER SESSION HELPERS =====
  const KANA_ROMAJI_VARIANTS = {
    shi: ["si"], chi: ["ti"], tsu: ["tu"], fu: ["hu"],
    ji: ["zi", "di"], zu: ["du"],
    sha: ["sya"], shu: ["syu"], sho: ["syo"],
    cha: ["tya", "cya"], chu: ["tyu", "cyu"], cho: ["tyo", "cyo"],
    ja: ["jya", "zya", "dya"], ju: ["jyu", "zyu", "dyu"], jo: ["jyo", "zyo", "dyo"],
    wo: ["o"], n: ["nn", "m", "n'"],
    byou: ["byo"], koohii: ["kohi", "ko-hi-"], sakkaa: ["sakka"]
  };

  function normalizeKanaTownRomaji(str) {
    return String(str || "").trim().toLowerCase().replace(/[\s'’-]/g, "");
  }

  function getAcceptedKanaRomaji(canonicalRomaji, altList) {
    const out = new Set();
    const canon = normalizeKanaTownRomaji(canonicalRomaji);
    if (canon) out.add(canon);
    if (KANA_ROMAJI_VARIANTS[canon]) {
      KANA_ROMAJI_VARIANTS[canon].forEach((v) => out.add(normalizeKanaTownRomaji(v)));
    }
    if (Array.isArray(altList)) {
      altList.forEach((a) => {
        const c = normalizeKanaTownRomaji(a);
        if (c) out.add(c);
      });
    }
    return [...out].filter(Boolean);
  }

  function isKanaTownRomajiMatch(input, canonicalRomaji, altList) {
    const cleaned = normalizeKanaTownRomaji(input);
    if (!cleaned) return false;
    return getAcceptedKanaRomaji(canonicalRomaji, altList).includes(cleaned);
  }

  const loadedVendorPromises = {};
  function loadVendorScriptOnce(src, globalName) {
    if (typeof window !== "undefined" && globalName && window[globalName]) {
      return Promise.resolve(window[globalName]);
    }
    if (typeof document === "undefined" || typeof document.createElement !== "function") {
      return Promise.resolve(null);
    }
    if (loadedVendorPromises[src]) return loadedVendorPromises[src];
    loadedVendorPromises[src] = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = src;
      s.async = true;
      s.onload = () => resolve(globalName && typeof window !== "undefined" ? window[globalName] : true);
      s.onerror = () => {
        delete loadedVendorPromises[src];
        reject(new Error(`Gagal memuat skrip ${src}`));
      };
      const head = document.head || document.body || document.documentElement;
      if (head && typeof head.appendChild === "function") head.appendChild(s);
      else resolve(null);
    });
    return loadedVendorPromises[src];
  }

  function createStrokeWriterSession(targetEl, char, charData, opts = {}) {
    if (!targetEl || typeof window === "undefined" || !window.HanziWriter || !charData) {
      return null;
    }
    targetEl.innerHTML = "";
    const size = Math.max(180, Math.min(340, Number(opts.size) || 260));
    const writer = window.HanziWriter.create(targetEl, char, {
      width: size,
      height: size,
      padding: 12,
      showOutline: opts.showOutline !== false,
      showCharacter: false,
      strokeAnimationSpeed: 1.2,
      delayBetweenStrokes: 220,
      strokeColor: opts.strokeColor || "#38bdf8",
      outlineColor: opts.outlineColor || "rgba(148, 163, 184, 0.35)",
      drawingColor: opts.drawingColor || "#22c55e",
      highlightColor: opts.highlightColor || "#f59e0b",
      drawingWidth: Number(opts.drawingWidth) || 18,
      showHintAfterMisses: Number.isFinite(Number(opts.showHintAfterMisses)) && Number(opts.showHintAfterMisses) > 0
        ? Number(opts.showHintAfterMisses)
        : 3,
      leniency: Number(opts.leniency) > 0 ? Number(opts.leniency) : 1.3,
      charDataLoader: (_c, onLoad) => onLoad(charData)
    });
    return writer;
  }

  function recordKanaWriteProgress(prof, kind, char, mistakes) {
    if (!prof || !char) return null;
    ensureExtendedProfileFields(prof);
    const bucket = kind === "kanji" ? prof.kanaProgress.writtenKanji : prof.kanaProgress.writtenKana;
    const prev = bucket[char];
    const m = Math.max(0, Number(mistakes) || 0);
    const next = {
      attempts: (prev && prev.attempts ? prev.attempts : 0) + 1,
      bestMistakes: prev && typeof prev.bestMistakes === "number" ? Math.min(prev.bestMistakes, m) : m,
      mastered: Boolean((prev && prev.mastered) || m <= 1)
    };
    bucket[char] = next;
    return next;
  }

  function summarizeKanaProgress(prof) {
    ensureExtendedProfileFields(prof);
    const kp = prof.kanaProgress || {};
    const wk = kp.writtenKana || {};
    const wj = kp.writtenKanji || {};
    const hiraCount = Object.entries(wk).filter(([ch, v]) => v && v.mastered && /[\u3041-\u3096]/.test(ch)).length;
    const kataCount = Object.entries(wk).filter(([ch, v]) => v && v.mastered && /[\u30a1-\u30f6]/.test(ch)).length;
    const kanjiCount = Object.values(wj).filter((v) => v && v.mastered).length;
    const townDone = Object.values(kp.townPos || {}).filter((v) => v && v.bestPct >= 80).length;
    const readingDone = Object.values(kp.readingDone || {}).filter((v) => v && v.bestPct >= 80).length;
    return {
      hiraMastered: hiraCount,
      kataMastered: kataCount,
      kanaMasteredTotal: hiraCount + kataCount,
      kanjiMastered: kanjiCount,
      townDone,
      readingDone
    };
  }

  const DAKUTEN_WRITER_ITEMS = [
    ["が","ga"],["ぎ","gi"],["ぐ","gu"],["げ","ge"],["ご","go"],
    ["ざ","za"],["じ","ji"],["ず","zu"],["ぜ","ze"],["ぞ","zo"],
    ["だ","da"],["ぢ","di/ji"],["づ","du/zu"],["で","de"],["ど","do"],
    ["ば","ba"],["び","bi"],["ぶ","bu"],["べ","be"],["ぼ","bo"],
    ["ぱ","pa"],["ぴ","pi"],["ぷ","pu"],["ぺ","pe"],["ぽ","po"],
    ["ガ","ga"],["ギ","gi"],["グ","gu"],["ゲ","ge"],["ゴ","go"],
    ["ザ","za"],["ジ","ji"],["ズ","zu"],["ゼ","ze"],["ゾ","zo"],
    ["ダ","da"],["デ","de"],["ド","do"],
    ["バ","ba"],["ビ","bi"],["ブ","bu"],["ベ","be"],["ボ","bo"],
    ["パ","pa"],["ピ","pi"],["プ","pu"],["ペ","pe"],["ポ","po"]
  ].map(([k, r]) => ({ k, r }));

  function getKanaWriterItems(scriptKey, kanaData, strokeMap) {
    let raw = [];
    if (scriptKey === "hira" && kanaData && Array.isArray(kanaData.hiraganaRows)) {
      raw = kanaData.hiraganaRows.flatMap((r) => r.cells).filter(Boolean);
    } else if (scriptKey === "kata" && kanaData && Array.isArray(kanaData.katakanaRows)) {
      raw = kanaData.katakanaRows.flatMap((r) => r.cells).filter(Boolean);
    } else {
      raw = DAKUTEN_WRITER_ITEMS;
    }
    return strokeMap ? raw.filter((c) => c && c.k && strokeMap[c.k]) : raw;
  }

  function buildKanaTownQuestion(district, item, mode, allDistricts) {
    const effectiveMode = mode === "pair" && !item.pair ? "kana2rom" : mode;
    const pool = [...(district && district.items ? district.items : [])];
    if (Array.isArray(allDistricts)) {
      allDistricts.forEach((d) => {
        if (!district || d.group === district.group) pool.push(...(d.items || []));
      });
      if (pool.length < 8) {
        allDistricts.forEach((d) => pool.push(...(d.items || [])));
      }
    }
    const field = effectiveMode === "kana2rom" ? "r" : effectiveMode === "pair" ? "pair" : "k";
    const answerVal = String(item[field] || item.r || item.k);
    const seen = new Set([answerVal]);
    const distractors = [];
    const shuffledPool = shuffleCopy(pool);
    for (const candidate of shuffledPool) {
      if (distractors.length >= 3) break;
      const val = candidate && candidate[field] ? String(candidate[field]) : "";
      if (!val || seen.has(val)) continue;
      seen.add(val);
      distractors.push(val);
    }
    const options = shuffleCopy([answerVal, ...distractors]);
    let promptMain = item.k;
    const promptSub = "";
    const hintText = "";
    if (effectiveMode === "kana2rom") {
      promptMain = item.k;
    } else if (effectiveMode === "rom2kana") {
      promptMain = item.r;
    } else if (effectiveMode === "pair") {
      promptMain = item.k;
    } else {
      promptMain = "🔊";
    }
    return {
      effectiveMode,
      promptMain,
      promptSub,
      hintText,
      answerVal,
      altAnswers: Array.isArray(item.altR) ? item.altR : [],
      options,
      isTextInputEligible: effectiveMode === "kana2rom",
      speakText: item.k
    };
  }

  function buildMensetsuQuizDeck(msQuestions) {
    const allQs = Array.isArray(msQuestions) ? msQuestions : [];
    const prio = allQs.filter((q) => q && q.isCriticalRedFlag);
    const rest = shuffleCopy(allQs.filter((q) => q && !q.isCriticalRedFlag)).slice(0, Math.max(0, 10 - prio.length));
    return shuffleCopy([...prio, ...rest]).map((item) => ({
      ...item,
      shuffledQuiz: shuffleQuestionOptions({ ...item.quiz, type: "mcq" }, 0)
    }));
  }

  function sanitizeLoopTarget(val) {
    if (val === 0 || val === "0" || val === Infinity) return 0;
    const raw = String(val == null ? "" : val).trim().toLowerCase();
    if (raw === "inf" || raw === "infinite") return 0;
    const n = parseInt(raw, 10);
    if (!Number.isFinite(n) || n < 1) return 1;
    return Math.min(20, n);
  }

  function buildCustomTownPool(districts, selectedPosIds, selectedChars) {
    const allDist = Array.isArray(districts) ? districts : [];
    const wantedIds = new Set(Array.isArray(selectedPosIds) && selectedPosIds.length ? selectedPosIds : (allDist[0] ? [allDist[0].id] : []));
    let selectedDistricts = allDist.filter((d) => wantedIds.has(d.id));
    if (!selectedDistricts.length && allDist[0]) selectedDistricts = [allDist[0]];

    const allPosItems = [];
    const seenKeys = new Set();
    selectedDistricts.forEach((d) => {
      (d.items || []).forEach((it) => {
        if (!it || !it.k || seenKeys.has(it.k)) return;
        seenKeys.add(it.k);
        allPosItems.push({ ...it, _distTitle: d.title, _distGroup: d.group, _distId: d.id });
      });
    });

    const wantedChars = new Set(Array.isArray(selectedChars) ? selectedChars : []);
    let pool = wantedChars.size > 0
      ? allPosItems.filter((it) => wantedChars.has(it.k))
      : [...allPosItems];
    if (!pool.length) pool = [...allPosItems];
    return { pool, allPosItems, selectedDistricts };
  }

  function buildLoopedDeck(items, loopTarget) {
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

  function queueRequeueItem(deck, curIdx, item, gap = 2) {
    if (!Array.isArray(deck) || !item) return deck;
    const insertAt = Math.min(deck.length, Math.max(0, Number(curIdx) || 0) + 1 + Math.max(1, Number(gap) || 2));
    deck.splice(insertAt, 0, { ...item, _requeued: true });
    return deck;
  }

  function getKanaRowGroups(scriptKey, kanaData, strokeMap) {
    if (scriptKey === "hira" || scriptKey === "kata") {
      const rows = scriptKey === "hira" ? (kanaData && kanaData.hiraganaRows) : (kanaData && kanaData.katakanaRows);
      if (!Array.isArray(rows)) return [];
      return rows.map((rowObj) => {
        const chars = (rowObj.cells || []).filter(Boolean).map((c) => c.k).filter((k) => !strokeMap || !!strokeMap[k]);
        const shortLbl = `${chars[0] || rowObj.row}行`;
        return { label: shortLbl, chars };
      }).filter((g) => g.chars.length > 0);
    }
    const hiraDak = DAKUTEN_WRITER_ITEMS.filter((x) => /[\u3041-\u3096]/.test(x.k) && (!strokeMap || !!strokeMap[x.k])).map((x) => x.k);
    const kataDak = DAKUTEN_WRITER_ITEMS.filter((x) => /[\u30a1-\u30f6]/.test(x.k) && (!strokeMap || !!strokeMap[x.k])).map((x) => x.k);
    return [
      { label: "が・ぱ (Hira)", chars: hiraDak },
      { label: "ガ・パ (Kata)", chars: kataDak }
    ].filter((g) => g.chars.length > 0);
  }

  function stripFuriganaBracketWords(jpStr) {
    return String(jpStr || "").replace(/\[[^\]]*\]/g, "").trim();
  }

  function extractFuriganaReading(jpStr) {
    const raw = String(jpStr || "").trim();
    if (!raw) return "";
    // Convert e.g. 日本[にほん] -> にほん, or 生[い]きる -> いきる
    return raw.replace(/([\u4e00-\u9faf々ヶ]+)\[([\u3040-\u309f\u30a0-\u30ffー・]+)\]/g, "$2").trim();
  }

  function trimConciseMeaning(rawArti) {
    const cleaned = String(rawArti || "").replace(/（[^）]*）/g, "").replace(/\([^)]*\)/g, "").trim();
    const firstPart = cleaned.split(/[;/]/)[0].trim();
    return firstPart.length > 56 ? `${firstPart.slice(0, 53).trim()}…` : firstPart || cleaned;
  }

  function buildCombinedN5KanjiCatalog(coreDeck, kanjiKotobaJson) {
    const coreArr = Array.isArray(coreDeck) ? coreDeck : [];
    const kotobaByBab = (kanjiKotobaJson && kanjiKotobaJson.byBab) || {};
    const wordsByChar = {};
    const babsByChar = {};

    Object.keys(kotobaByBab).sort((a, b) => Number(a) - Number(b)).forEach((babKey) => {
      const babNum = Number(babKey);
      const list = Array.isArray(kotobaByBab[babKey]) ? kotobaByBab[babKey] : [];
      list.forEach((w) => {
        const chars = Array.isArray(w.chars) ? w.chars : [];
        chars.forEach((ch) => {
          if (!wordsByChar[ch]) wordsByChar[ch] = [];
          if (!wordsByChar[ch].some((x) => x.kanji === w.kanji && x.kana === w.kana)) {
            wordsByChar[ch].push({
              bab: babNum,
              kanji: w.kanji,
              kana: stripKotobaMeta(w.kana),
              rawKana: w.kana,
              romaji: w.romaji || "",
              arti: w.arti || ""
            });
          }
          if (!babsByChar[ch]) babsByChar[ch] = new Set();
          if (Number.isFinite(babNum) && babNum > 0) babsByChar[ch].add(babNum);
        });
      });
    });

    const coreMap = new Map();
    const out = [];

    coreArr.forEach((entry) => {
      if (!entry || !entry.kanji || coreMap.has(entry.kanji)) return;
      coreMap.set(entry.kanji, true);
      const matchedWords = wordsByChar[entry.kanji] || [];
      const babsSet = new Set([Number(entry.bab) || 1]);
      if (babsByChar[entry.kanji]) babsByChar[entry.kanji].forEach((b) => babsSet.add(b));
      const exList = Array.isArray(entry.examples) ? entry.examples : [];
      const readingParts = [entry.kun, entry.on].filter((s) => typeof s === "string" && s.trim());
      out.push({
        id: entry.id || `kn5_core_${entry.kanji}`,
        bab: Number(entry.bab) || 1,
        babs: Array.from(babsSet).sort((a, b) => a - b),
        kanji: entry.kanji,
        priority: "core",
        priorityLabel: "Inti JLPT N5",
        on: entry.on || "",
        kun: entry.kun || "",
        arti: entry.arti || "",
        readingSummary: readingParts.join(" · "),
        primaryWord: exList[0] ? stripFuriganaBracketWords(exList[0].jp) : entry.kanji,
        primaryReading: exList[0] ? extractFuriganaReading(exList[0].jp) : (entry.kun || entry.on || ""),
        examples: exList,
        kotobaWords: matchedWords.slice(0, 6)
      });
    });

    const uniqueAll = Array.isArray(kanjiKotobaJson && kanjiKotobaJson.uniqueKanji)
      ? kanjiKotobaJson.uniqueKanji
      : Object.keys(wordsByChar);

    uniqueAll.forEach((ch) => {
      if (!ch || coreMap.has(ch)) return;
      const wList = wordsByChar[ch] || [];
      const babs = babsByChar[ch] ? Array.from(babsByChar[ch]).sort((a, b) => a - b) : [1];
      const primary = wList[0] || { bab: babs[0] || 1, kanji: ch, kana: "", romaji: "", arti: "Kosakata Bab Minna" };
      const primaryWordClean = stripKotobaMeta(primary.kanji || ch).split(/[（(]/)[0].trim() || primary.kanji || ch;
      const primaryKana = String(primary.kana || "").split(/[（(／/]/)[0].trim();
      const conciseArti = trimConciseMeaning(primary.arti);
      out.push({
        id: `kn5_ref_${ch}`,
        bab: primary.bab || babs[0] || 1,
        babs,
        kanji: ch,
        priority: "extra",
        priorityLabel: "Referensi · Non-Prioritas N5",
        on: "",
        kun: "",
        arti: conciseArti,
        readingSummary: primaryKana,
        primaryWord: primaryWordClean,
        primaryReading: primaryKana,
        examples: wList.slice(0, 3).map((w) => ({
          jp: w.kanji,
          kana: String(w.kana || "").split(/[（(]/)[0].trim(),
          romaji: w.romaji || "",
          arti: trimConciseMeaning(w.arti)
        })),
        kotobaWords: wList.slice(0, 6)
      });
    });

    return out;
  }

  function recordKanjiReadProgress(prof, kanjiChar, isCorrect) {
    if (!prof || !kanjiChar) return null;
    ensureExtendedProfileFields(prof);
    const cur = prof.kanaProgress.kanjiRead[kanjiChar] || { attempts: 0, correct: 0, mastered: false };
    cur.attempts = (Number(cur.attempts) || 0) + 1;
    if (isCorrect) cur.correct = (Number(cur.correct) || 0) + 1;
    cur.mastered = cur.correct >= 2 || Boolean(cur.mastered && isCorrect);
    prof.kanaProgress.kanjiRead[kanjiChar] = cur;
    return cur;
  }

  function pickDistinctStrings(correctStr, candidatePool, targetCount) {
    const cleanCorrect = String(correctStr || "").trim();
    const out = [cleanCorrect];
    const seen = new Set([cleanCorrect.toLowerCase()]);
    for (const c of shuffleCopy(candidatePool)) {
      const s = String(c || "").trim();
      if (!s || seen.has(s.toLowerCase())) continue;
      seen.add(s.toLowerCase());
      out.push(s);
      if (out.length >= targetCount) break;
    }
    return out;
  }

  function buildN5KanjiQuizDeck(poolItems, fullCatalog, quizMode, count) {
    const pool = Array.isArray(poolItems) ? poolItems.filter(Boolean) : [];
    const catalog = Array.isArray(fullCatalog) && fullCatalog.length > 0 ? fullCatalog : pool;
    if (!pool.length) return [];

    const limit = count === "all" ? pool.length : Math.min(pool.length, Math.max(1, Number(count) || 10));
    const chosen = shuffleCopy(pool).slice(0, limit);
    const modeCycle = ["read", "meaning", "jukugo"];

    const allReadings = catalog.map((it) => it.readingSummary || it.primaryReading).filter(Boolean);
    const allWordReadings = catalog.flatMap((it) => {
      const arr = [];
      if (it.primaryReading) arr.push(it.primaryReading);
      (it.examples || []).forEach((ex) => {
        const r = ex.kana || extractFuriganaReading(ex.jp);
        if (r) arr.push(r);
      });
      return arr;
    }).filter(Boolean);
    const allMeanings = catalog.map((it) => it.arti).filter(Boolean);

    return chosen.map((item, idx) => {
      const targetMode = quizMode === "mix" ? modeCycle[idx % modeCycle.length] : quizMode;
      let qType = targetMode;
      let promptJp = item.kanji;
      let promptSub = "";
      let speakText = item.primaryReading || item.kanji;
      let correctOpt = "";
      let distractorPool = [];
      let explain = "";

      if (qType === "jukugo" && Array.isArray(item.examples) && item.examples.length > 0) {
        const ex = item.examples[idx % item.examples.length];
        const bareWord = stripFuriganaBracketWords(ex.jp) || item.primaryWord || item.kanji;
        const exRead = ex.kana || extractFuriganaReading(ex.jp) || item.primaryReading;
        if (exRead && bareWord) {
          promptJp = bareWord;
          promptSub = `Bab ${item.bab} · Apa cara baca kosakata/jukugo ini? (${ex.arti || item.arti})`;
          speakText = exRead;
          correctOpt = exRead;
          distractorPool = allWordReadings;
          explain = `${bareWord} dibaca 「${exRead}」 (${ex.arti || item.arti}).`;
        } else {
          qType = "read";
        }
      } else if (qType === "jukugo") {
        qType = "read";
      }

      if (qType === "meaning") {
        if (item.priority === "extra" && item.primaryWord && item.primaryWord !== item.kanji) {
          promptJp = `${item.kanji} (${item.primaryWord})`;
          promptSub = `Referensi Bab ${item.bab} · Apa arti kanji / kata ini?`;
        } else {
          promptJp = item.kanji;
          promptSub = `Inti N5 Bab ${item.bab} · Apa arti kanji ini?`;
        }
        correctOpt = item.arti || "—";
        distractorPool = allMeanings;
        explain = `${item.kanji} berarti 「${item.arti}」${item.readingSummary ? ` (bacaan: ${item.readingSummary})` : ""}.`;
      } else if (qType === "read") {
        if (item.priority === "extra") {
          const wShow = item.primaryWord || item.kanji;
          promptJp = wShow;
          promptSub = `Referensi Bab ${item.bab} (${item.kanji}) · Apa cara baca kata ini?`;
          correctOpt = item.primaryReading || item.readingSummary || "—";
          distractorPool = allWordReadings;
          speakText = item.primaryReading || wShow;
          explain = `${wShow} (kanji ${item.kanji}) dibaca 「${correctOpt}」 = ${item.arti}.`;
        } else {
          promptJp = item.kanji;
          promptSub = `Inti N5 Bab ${item.bab} · Apa On/Kun kanji ini?`;
          correctOpt = item.readingSummary || item.primaryReading || "—";
          distractorPool = allReadings;
          speakText = item.primaryReading || item.kanji;
          explain = `Kanji ${item.kanji} (${item.arti}): On [${item.on || "—"}] / Kun [${item.kun || "—"}].`;
        }
      }

      const rawOptions = pickDistinctStrings(correctOpt, distractorPool, 4);
      const shuffledOptions = shuffleCopy(rawOptions);
      const answerIdx = shuffledOptions.indexOf(correctOpt);

      return {
        id: `kq_${item.id}_${idx}`,
        kanji: item.kanji,
        priority: item.priority,
        priorityLabel: item.priorityLabel,
        bab: item.bab,
        qType,
        promptJp,
        promptSub,
        speakText,
        options: shuffledOptions,
        answer: Math.max(0, answerIdx),
        explain,
        quickAnswer: explain
      };
    });
  }

  root.MNN_SHARED = {
    ASSET_VERSION,
    FURIGANA_PAIR_RE,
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
    shuffleCopy,
    shuffleQuestionOptions,
    ensureExtendedProfileFields,
    recordProfileHistory,
    getQuestionQuickAnswer,
    renderOptionBreakdownHtml,
    sanitizeKotobaPoolFilter,
    filterKotobaPool,
    isKotobaEd2,
    isKotobaEd2New,
    isKotobaArchiveEd1,
    orderKotobaEd2First,
    kotobaEditionBadgeHtml,
    clampKotobaQuizCount,
    sanitizeKotobaBatchSize,
    sanitizeKotobaBatchByScope,
    stripKotobaMeta,
    getAcceptedKotobaForms,
    numberToJapanese,
    DATE_READINGS,
    normalizeKanaTownRomaji,
    getAcceptedKanaRomaji,
    isKanaTownRomajiMatch,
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
    stripFuriganaBracketWords,
    extractFuriganaReading,
    buildCombinedN5KanjiCatalog,
    recordKanjiReadProgress,
    buildN5KanjiQuizDeck
  };
})(typeof window !== "undefined" ? window : globalThis);
