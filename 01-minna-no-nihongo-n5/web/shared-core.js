/* Shared Core Utilities — Minna no Nihongo I (Desktop + Mobile)
 * Satu sumber kebenaran untuk fungsi murni (formatting, Speech/TTS cleanup,
 * validasi & variasi Kotoba, angka/tanggal, serta acak opsi kuis).
 */
(function (root) {
  "use strict";

  const ASSET_VERSION = "20261227-v75";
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
    if (!Array.isArray(prof.jftHistory)) prof.jftHistory = [];
    if (!prof.jftSeenCounts || typeof prof.jftSeenCounts !== "object" || Array.isArray(prof.jftSeenCounts)) {
      prof.jftSeenCounts = {};
    }
    if (!prof.finalSeenCounts || typeof prof.finalSeenCounts !== "object" || Array.isArray(prof.finalSeenCounts)) {
      prof.finalSeenCounts = {};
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
    const correctOpt = q.options[q.answer];
    const correctJpRaw = correctOpt && typeof correctOpt === "object" ? (correctOpt.jp || "") : String(correctOpt || "");
    const correctDisplay = stripFuriganaMarkup(correctJpRaw);

    const items = q.options
      .map((rawOpt, idx) => {
        const opt = rawOpt && typeof rawOpt === "object"
          ? rawOpt
          : { jp: String(rawOpt || ""), romaji: jpFuriganaToRomaji(String(rawOpt || "")) };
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
        const optRom = opt.romaji || (opt.jp ? jpFuriganaToRomaji(opt.jp) : "");
        const romHtml =
          showRomaji && optRom
            ? ` <span class="${esc(cls)}-romaji">(${esc(optRom)})</span>`
            : "";

        return `<div class="${esc(cls)}-item ${stateCls}">
          <div class="${esc(cls)}-head">
            <span class="${esc(cls)}-letter">${letters[idx] || idx + 1}</span>
            <span class="${esc(cls)}-jp">${formatJpHtml(opt.jp || "")}${romHtml}</span>
            <span class="${esc(cls)}-badge ${stateCls}">${badgeText}</span>
          </div>
          <p class="${esc(cls)}-text">${formatJpHtml(reason)}</p>
        </div>`;
      })
      .join("");

    return `<div class="${esc(cls)}-list">${items}</div>`;
  }

  const KANA_ROMAJI_MAP = {
    きゃ: "kya", きゅ: "kyu", きょ: "kyo",
    ぎゃ: "gya", ぎゅ: "gyu", ぎょ: "gyo",
    しゃ: "sha", しゅ: "shu", しょ: "sho",
    じゃ: "ja", じゅ: "ju", じょ: "jo",
    ちゃ: "cha", ちゅ: "chu", ちょ: "cho",
    ぢゃ: "ja", ぢゅ: "ju", ぢょ: "jo",
    にゃ: "nya", にゅ: "nyu", にょ: "nyo",
    ひゃ: "hya", ひゅ: "hyu", ひょ: "hyo",
    びゃ: "bya", びゅ: "byu", びょ: "byo",
    ぴゃ: "pya", ぴゅ: "pyu", ぴょ: "pyo",
    みゃ: "mya", みゅ: "myu", みょ: "myo",
    りゃ: "rya", りゅ: "ryu", りょ: "ryo",
    ふぁ: "fa", ふぃ: "fi", ふぇ: "fe", ふぉ: "fo",
    てぃ: "ti", でぃ: "di", でゅ: "dyu",
    うぃ: "wi", うぇ: "we", うぉ: "wo",
    しぇ: "she", じぇ: "je", ちぇ: "che",
    つぁ: "tsa", つぃ: "tsi", つぇ: "tse", つぉ: "tso",
    ゔぁ: "va", ゔぃ: "vi", ゔぇ: "ve", ゔぉ: "vo", ゔ: "vu",
    あ: "a", い: "i", う: "u", え: "e", お: "o",
    か: "ka", き: "ki", く: "ku", け: "ke", こ: "ko",
    が: "ga", ぎ: "gi", ぐ: "gu", げ: "ge", ご: "go",
    さ: "sa", し: "shi", す: "su", せ: "se", そ: "so",
    ざ: "za", じ: "ji", ず: "zu", ぜ: "ze", ぞ: "zo",
    た: "ta", ち: "chi", つ: "tsu", て: "te", と: "to",
    だ: "da", ぢ: "ji", づ: "zu", で: "de", ど: "do",
    な: "na", に: "ni", ぬ: "nu", ね: "ne", の: "no",
    は: "ha", ひ: "hi", ふ: "fu", へ: "he", ほ: "ho",
    ば: "ba", び: "bi", ぶ: "bu", べ: "be", ぼ: "bo",
    ぱ: "pa", ぴ: "pi", ぷ: "pu", ぺ: "pe", ぽ: "po",
    ま: "ma", み: "mi", む: "mu", め: "me", も: "mo",
    や: "ya", ゆ: "yu", よ: "yo",
    ら: "ra", り: "ri", る: "ru", れ: "re", ろ: "ro",
    わ: "wa", を: "o",
    ぁ: "a", ぃ: "i", ぅ: "u", ぇ: "e", ぉ: "o",
    ゃ: "ya", ゅ: "yu", ょ: "yo", ゎ: "wa"
  };
  const FULL_NUMBER_READING_RE = /^(?:いち|に|さん|よん|よ|ご|ろく|ろっ|なな|しち|はち|はっ|きゅう|く|じゅう|じゅっ|ついたち|ふつか|みっか|よっか|いつか|むいか|なのか|ようか|ここのか|とおか|はつか|ひとり|ふたり)/;

  function kanaWordToRomaji(rawKana) {
    const k = katakanaToHiragana(rawKana);
    let out = "";
    let i = 0;
    while (i < k.length) {
      const ch = k[i];
      if (ch === "っ") {
        const nextTwo = k.slice(i + 1, i + 3);
        const nextOne = k[i + 1] || "";
        const nextRom = KANA_ROMAJI_MAP[nextTwo] || KANA_ROMAJI_MAP[nextOne] || "";
        if (nextRom.startsWith("ch")) out += "t";
        else if (/^[a-z]/.test(nextRom) && !"aiueo".includes(nextRom[0])) out += nextRom[0];
        i += 1;
        continue;
      }
      if (ch === "ん") {
        const nextTwo = k.slice(i + 1, i + 3);
        const nextOne = k[i + 1] || "";
        const nextRom = KANA_ROMAJI_MAP[nextTwo] || KANA_ROMAJI_MAP[nextOne] || "";
        out += nextRom && /^[aiueoy]/.test(nextRom) ? "n'" : "n";
        i += 1;
        continue;
      }
      if (ch === "ー") {
        const lastVowel = out.match(/[aiueo]$/);
        if (lastVowel) out += lastVowel[0];
        i += 1;
        continue;
      }
      const pair = k.slice(i, i + 2);
      if (KANA_ROMAJI_MAP[pair]) {
        out += KANA_ROMAJI_MAP[pair];
        i += 2;
        continue;
      }
      if (KANA_ROMAJI_MAP[ch]) {
        out += KANA_ROMAJI_MAP[ch];
        i += 1;
        continue;
      }
      out += ch;
      i += 1;
    }
    return out;
  }

  function jpFuriganaToRomaji(raw) {
    let s = String(raw || "")
      .replace(/[０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0))
      .replace(/[Ａ-Ｚａ-ｚ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0))
      .replace(/：/g, ":")
      .replace(/([0-9,]*)([\u4e00-\u9faf々ヶ]+)\[([\u3040-\u309f\u30a0-\u30ffー・]+)\]/g, (_, digits, _kanji, reading) => {
        const cleanRead = reading.replace(/・/g, " ");
        if (!digits) return `\u0001${cleanRead}\u0002`;
        const hiraRead = katakanaToHiragana(cleanRead);
        if (FULL_NUMBER_READING_RE.test(hiraRead)) return `\u0001${cleanRead}\u0002`;
        return `\u0001${digits}-${cleanRead}\u0002`;
      });

    // Pisahkan akhiran nama (-san/-kun/-chan) dan partikel/kopula di akhir kata agar mudah dibaca
    s = s
      .replace(/([\u0002\u3040-\u309f\u30a0-\u30ffーA-Za-z0-9])(さん|くん|ちゃん)(?=$|[\s、。？！「」（）はがをにでともへのや])/g, "$1-$2")
      .replace(/([\u0002\u30a0-\u30ffーA-Za-z0-9])(から|まで|より|では|には|へは|ても|でも)(?=$|[\s、。？！「」（）])/g, "$1 $2")
      .replace(/([\u0002\u30a0-\u30ffーA-Za-z0-9])(は|が|を|に|で|へ|と|も|の|や)(?=$|[\s、。？！「」（）])/g, "$1 $2")
      .replace(/[\u0001\u0002]/g, "");

    s = s
      .replace(/、/g, ", ")
      .replace(/。/g, ". ")
      .replace(/？/g, "? ")
      .replace(/！/g, "! ")
      .replace(/・/g, " ")
      .replace(/「/g, " '")
      .replace(/」/g, "' ")
      .replace(/（/g, " (")
      .replace(/）/g, ") ");

    const tokens = s.split(/(\s+)/);
    const converted = tokens.map((tok) => {
      if (!tok || /^\s+$/.test(tok)) return tok;
      const m = /^(['"(]*)(.*?)([.,?!'")\]]*)$/.exec(tok);
      if (!m) return tok;
      const [, lead, core, trail] = m;
      if (!core || !/[\u3040-\u309f\u30a0-\u30ffー]/.test(core)) return tok;
      const hiraCore = katakanaToHiragana(core);
      let rom = "";
      if (core === "は") rom = "wa";
      else if (core === "へ") rom = "e";
      else if (core === "を") rom = "o";
      else if (hiraCore === "こんにちは") rom = "konnichiwa";
      else if (hiraCore === "こんばんは") rom = "konbanwa";
      else if (hiraCore === "では") rom = "dewa";
      else if (hiraCore === "へは") rom = "e wa";
      else if (hiraCore === "には") rom = "ni wa";
      else if (hiraCore === "はは") rom = "haha";
      else if (hiraCore === "どこへも") rom = "doko e mo";
      else if (core.length >= 3 && core.endsWith("へは")) {
        rom = `${kanaWordToRomaji(core.slice(0, -2))} e wa`;
      } else if (core.length >= 2 && core.endsWith("へ")) {
        rom = `${kanaWordToRomaji(core.slice(0, -1))} e`;
      } else if (core.length >= 2 && core.endsWith("は")) {
        rom = `${kanaWordToRomaji(core.slice(0, -1))} wa`;
      } else if (core.length >= 2 && core.endsWith("を")) {
        rom = `${kanaWordToRomaji(core.slice(0, -1))} o`;
      } else {
        rom = kanaWordToRomaji(core);
      }
      rom = rom
        .replace(/([a-z0-9-])desuka$/i, "$1 desu ka")
        .replace(/([a-z0-9-])deshita$/i, "$1 deshita")
        .replace(/([a-z0-9-])desu$/i, "$1 desu")
        .replace(/masendeshita$/i, "masen deshita")
        .replace(/masenka$/i, "masen ka")
        .replace(/mashitaka$/i, "mashita ka")
        .replace(/masuka$/i, "masu ka")
        .replace(/([a-z0-9])(san|kun|chan)$/i, "$1-$2");
      return `${lead}${rom}${trail}`;
    });

    const joined = converted
      .join("")
      .replace(/\s+/g, " ")
      .replace(/\s+([.,?!')])/g, "$1")
      .replace(/(['(])\s+/g, "$1")
      .trim();
    return joined ? joined[0].toUpperCase() + joined.slice(1) : "";
  }

  function sanitizeInputPlaceholder(q) {
    const neutral = "Ketik jawaban…";
    if (!q || q.type !== "input") return neutral;
    const raw = String(q.placeholder || "").trim();
    if (!raw) return neutral;
    const accepted = Array.isArray(q.accepted) ? q.accepted : [];
    const normalizedPlaceholder = norm(raw);
    const leaksAnswer = accepted.some((answer) => {
      const target = norm(answer);
      if (!target) return false;
      if (/[\u3040-\u30ff\u4e00-\u9faf]/.test(target)) {
        return normalizedPlaceholder.includes(target);
      }
      const escaped = target.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      return new RegExp(`(^|[^a-z0-9])${escaped}([^a-z0-9]|$)`, "i").test(normalizedPlaceholder);
    });
    return leaksAnswer ? neutral : raw;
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

  function sanitizeKotobaRecallCount(val) {
    if (String(val || "").trim().toLowerCase() === "all") return "all";
    const n = Math.floor(Number(val));
    return Number.isFinite(n) && n >= 1 ? Math.min(50, n) : 10;
  }

  /**
   * Urutkan item berdasarkan counter kemunculan paling kecil (round-robin).
   * Semua item wajib muncul 1× sebelum ada item yang muncul 2×.
   */
  function orderSeenLeastFirst(items, seenMap) {
    const arr = Array.isArray(items) ? items : [];
    const map = seenMap && typeof seenMap === "object" ? seenMap : {};
    const buckets = new Map();
    arr.forEach((item) => {
      const c = Math.max(0, Math.floor(Number(item && map[item.id]) || 0));
      if (!buckets.has(c)) buckets.set(c, []);
      buckets.get(c).push(item);
    });
    const counts = [...buckets.keys()].sort((a, b) => a - b);
    const out = [];
    counts.forEach((c) => {
      shuffleCopy(buckets.get(c)).forEach((item) => out.push(item));
    });
    return out;
  }

  function orderKotobaLeastSeen(pool, seenMap) {
    const arr = Array.isArray(pool) ? pool : [];
    const ed2 = arr.filter((w) => !isKotobaArchiveEd1(w));
    const ed1 = arr.filter(isKotobaArchiveEd1);
    return [...orderSeenLeastFirst(ed2, seenMap), ...orderSeenLeastFirst(ed1, seenMap)];
  }

  /**
   * Ringkasan siklus ronde untuk sekumpulan item ber-counter.
   * `round` naik otomatis saat semua item sudah muncul di ronde sebelumnya.
   * `remainingInRound` = item yang belum muncul di ronde berjalan.
   */
  function summarizeSeenCounts(pool, seenMap) {
    const arr = Array.isArray(pool) ? pool : [];
    const map = seenMap && typeof seenMap === "object" ? seenMap : {};
    if (arr.length === 0) {
      return {
        total: 0,
        unseenCount: 0,
        minSeen: 0,
        maxSeen: 0,
        round: 1,
        remainingInRound: 0,
        doneInRound: 0,
        seenInRound: 0,
        completedRounds: 0,
        totalSeen: 0,
        percentRound: 0
      };
    }
    let unseenCount = 0;
    let minSeen = Infinity;
    let maxSeen = 0;
    let totalSeen = 0;
    const counts = arr.map((item) => {
      const c = Math.max(0, Math.floor(Number(item && map[item.id]) || 0));
      if (c === 0) unseenCount += 1;
      if (c < minSeen) minSeen = c;
      if (c > maxSeen) maxSeen = c;
      totalSeen += c;
      return c;
    });
    const remainingInRound = counts.filter((c) => c === minSeen).length;
    const seenInRound = arr.length - remainingInRound;
    return {
      total: arr.length,
      unseenCount,
      minSeen,
      maxSeen,
      round: minSeen + 1,
      remainingInRound,
      doneInRound: seenInRound,
      seenInRound,
      completedRounds: minSeen,
      totalSeen,
      percentRound: Math.round((seenInRound / arr.length) * 100)
    };
  }

  function summarizeKotobaSeen(pool, seenMap) {
    return summarizeSeenCounts(pool, seenMap);
  }

  /**
   * Peringatan terpusat untuk soal yang muncul ulang karena salah / hint / bantuan.
   * Mengembalikan null bila soal bukan pengulangan.
   */
  function buildRepeatNotice(opts) {
    const o = opts || {};
    if (o.targetRetry) {
      return {
        tone: "amber",
        label: "🎯 Target Ulang — perlu lulus bersih",
        detail: "Kata ini sudah pernah salah atau memakai bantuan; jawab tanpa hint agar tuntas."
      };
    }
    if (o.sessionRepeat) {
      return {
        tone: "amber",
        label: "🔁 Sesi ulang soal salah",
        detail: "Soal ini pernah kamu jawab salah. Ulangi sampai jawabannya tepat."
      };
    }
    if (o.isRetry || o.requeued) {
      if (o.retryReason === "hint") {
        return {
          tone: "amber",
          label: "🔁 Diulang agar lulus bersih tanpa petunjuk",
          detail: "Soal ini muncul lagi karena sebelumnya masih memakai petunjuk."
        };
      }
      if (o.retryReason === "bridge") {
        return {
          tone: "amber",
          label: "🔁 Diulang tanpa bantuan ABCD / blok kana",
          detail: "Soal ini muncul lagi supaya kamu bisa menjawabnya tanpa bantuan."
        };
      }
      if (o.retryReason === "wrong") {
        return {
          tone: "amber",
          label: "🔁 Diulang karena jawaban sebelumnya belum tepat",
          detail: "Jawab sekali lagi dengan tenang — soal ini disisipkan otomatis."
        };
      }
      return {
        tone: "amber",
        label: "🔁 Soal diulang otomatis",
        detail: "Soal ini disisipkan ulang agar hafalanmu lebih kuat."
      };
    }
    return null;
  }

  /**
   * Menyusun tepat 4 opsi pilihan ganda (1 benar + 3 pengecoh) untuk kartu Kotoba aktif,
   * menjaga agar tidak ada opsi duplikat dari sisi id, arti, maupun kana (kecuali fallback darurat).
   */
  function buildKotobaMcqOptions(card, sameBabPool, widerPool, opts) {
    if (!card || !card.id) return { options: [], correctIdx: -1 };
    const normArti = (w) => String((w && w.arti) || "").trim().toLowerCase();
    const normKana = (w) => stripKotobaMeta(String((w && w.kana) || "")).replace(/\s+/g, "").trim().toLowerCase();
    const allowEd1 = Boolean(opts && opts.allowEd1);
    const same = Array.isArray(sameBabPool) ? sameBabPool : [];
    const wider = Array.isArray(widerPool) ? widerPool : [];

    const seenIds = new Set([card.id]);
    const seenArti = new Set([normArti(card)]);
    const seenKana = new Set([normKana(card)]);
    const distractors = [];

    const tryPick = (cand, { ignoreEd1 = false, relaxKana = false } = {}) => {
      if (distractors.length >= 3) return;
      if (!cand || !cand.id || !cand.kana || !cand.arti) return;
      if (!ignoreEd1 && !allowEd1 && !isKotobaEd2(cand)) return;
      const a = normArti(cand);
      const k = normKana(cand);
      if (seenIds.has(cand.id) || seenArti.has(a)) return;
      if (!relaxKana && seenKana.has(k)) return;
      seenIds.add(cand.id);
      seenArti.add(a);
      seenKana.add(k);
      distractors.push(cand);
    };

    const combinedStrict = shuffleCopy(same).concat(shuffleCopy(wider));
    for (const cand of combinedStrict) {
      if (distractors.length >= 3) break;
      tryPick(cand);
    }
    if (distractors.length < 3) {
      const combinedAnyEd = shuffleCopy(same).concat(shuffleCopy(wider));
      for (const cand of combinedAnyEd) {
        if (distractors.length >= 3) break;
        tryPick(cand, { ignoreEd1: true });
      }
    }
    if (distractors.length < 3) {
      const combinedRelaxed = shuffleCopy(same).concat(shuffleCopy(wider));
      for (const cand of combinedRelaxed) {
        if (distractors.length >= 3) break;
        tryPick(cand, { ignoreEd1: true, relaxKana: true });
      }
    }

    let four = shuffleCopy([card, ...distractors]);
    let correctIdx = four.findIndex((x) => x && x.id === card.id);
    if (correctIdx < 0) {
      four = [card, ...distractors.slice(0, 3)];
      correctIdx = 0;
    }
    return { options: four, correctIdx };
  }

  /**
   * Memastikan susunan 4 opsi ABCD benar-benar milik kartu aktif saat ini dan bebas duplikat id.
   */
  function isKotobaMcqOptionsValidForCard(options, correctIdx, card) {
    if (!card || !card.id) return false;
    if (!Array.isArray(options) || options.length !== 4) return false;
    if (!Number.isInteger(correctIdx) || correctIdx < 0 || correctIdx >= 4) return false;
    const correctOpt = options[correctIdx];
    if (!correctOpt || correctOpt.id !== card.id) return false;
    const seen = new Set();
    for (const opt of options) {
      if (!opt || !opt.id || !opt.kana || !opt.arti) return false;
      if (seen.has(opt.id)) return false;
      seen.add(opt.id);
    }
    return true;
  }

  /**
   * Status ketuntasan Kotoba Bab khusus mode Isian (Tes Hafalan Ketik).
   * Terpisah total dari status ABCD/Flip agar hafal pilihan ganda tidak otomatis menuntaskan Isian.
   */
  function getKotobaRecallBabStatus(babNum, kotobaProf, babEd2Cards) {
    const bab = Number(babNum) || 0;
    const prof = kotobaProf && typeof kotobaProf === "object" ? kotobaProf : {};
    const recallMasteredSet = new Set(Array.isArray(prof.recallMasteredIds) ? prof.recallMasteredIds : []);
    const score = (prof.recallChapterScores && typeof prof.recallChapterScores === "object")
      ? (prof.recallChapterScores[bab] || prof.recallChapterScores[String(bab)] || null)
      : null;
    const list = Array.isArray(babEd2Cards) ? babEd2Cards : [];
    const totalInBab = list.length;
    const masteredInBab = list.filter((w) => w && recallMasteredSet.has(w.id)).length;
    const isTuntas = (totalInBab > 0 && masteredInBab === totalInBab) || Boolean(score && score.bestPct >= 80);
    const isPerfect = Boolean(score && score.bestPct === 100);
    return { bab, score, masteredInBab, totalInBab, isTuntas, isPerfect };
  }

  /**
   * Rekap pencapaian & 8 achievement khusus Kotoba Isian (terpisah dari ABCD).
   */
  function summarizeKotobaRecallAchievements(kotobaProf, allEd2Cards, byBabMap) {
    const prof = kotobaProf && typeof kotobaProf === "object" ? kotobaProf : {};
    const ed2 = Array.isArray(allEd2Cards) ? allEd2Cards : [];
    const rSet = new Set(Array.isArray(prof.recallMasteredIds) ? prof.recallMasteredIds : []);
    const masteredCount = ed2.filter((w) => w && rSet.has(w.id)).length;
    const totalCards = ed2.length;
    const masteredPct = totalCards > 0 ? Math.round((masteredCount / totalCards) * 100) : 0;

    let babTuntasCount = 0;
    let babPerfectCount = 0;
    const map = byBabMap && typeof byBabMap === "object" ? byBabMap : {};
    for (let b = 1; b <= 25; b += 1) {
      const st = getKotobaRecallBabStatus(b, prof, map[b] || map[String(b)] || []);
      if (st.isTuntas) babTuntasCount += 1;
      if (st.isPerfect) babPerfectCount += 1;
    }

    const bestStreak = Math.max(0, Math.floor(Number(prof.recallBestStreak) || 0));
    const totalClean = Math.max(0, Math.floor(Number(prof.recallTotalClean) || 0));

    const achievements = [
      {
        id: "recall_first_clean",
        icon: "✍️",
        title: "Langkah Pertama Isian",
        desc: "Lulus bersih 1 kata di Tes Hafalan Ketik tanpa hint/ABCD",
        unlocked: masteredCount >= 1,
        progressText: `${Math.min(masteredCount, 1)}/1 kata`
      },
      {
        id: "recall_25_words",
        icon: "📝",
        title: "Penghafal Aktif 25",
        desc: "Hafal ketik 25 kata Ed. 2 tanpa bantuan",
        unlocked: masteredCount >= 25,
        progressText: `${Math.min(masteredCount, 25)}/25 kata`
      },
      {
        id: "recall_100_words",
        icon: "🔥",
        title: "Memori Baja 100",
        desc: "Hafal ketik 100 kata Ed. 2 tanpa bantuan",
        unlocked: masteredCount >= 100,
        progressText: `${Math.min(masteredCount, 100)}/100 kata`
      },
      {
        id: "recall_300_words",
        icon: "⚡",
        title: "Kamus Berjalan 300",
        desc: "Hafal ketik 300 kata Ed. 2 tanpa bantuan",
        unlocked: masteredCount >= 300,
        progressText: `${Math.min(masteredCount, 300)}/300 kata`
      },
      {
        id: "recall_first_bab",
        icon: "🏅",
        title: "Tuntas 1 Bab Isian",
        desc: "Raih ≥80% atau kuasai penuh 1 Bab di mode Isian",
        unlocked: babTuntasCount >= 1,
        progressText: `${Math.min(babTuntasCount, 1)}/1 bab`
      },
      {
        id: "recall_5_bab",
        icon: "🥈",
        title: "Pejuang 5 Bab Isian",
        desc: "Tuntaskan 5 Bab di mode Isian (≥80%)",
        unlocked: babTuntasCount >= 5,
        progressText: `${Math.min(babTuntasCount, 5)}/5 bab`
      },
      {
        id: "recall_perfect_bab",
        icon: "💯",
        title: "Perfeksionis Isian",
        desc: "Raih skor 100% pada Tes Isian satu Bab",
        unlocked: babPerfectCount >= 1,
        progressText: `${Math.min(babPerfectCount, 1)}/1 bab`
      },
      {
        id: "recall_all_25_bab",
        icon: "👑",
        title: "Master Ketik N5 (25/25)",
        desc: "Tuntaskan Tes Isian di seluruh 25 Bab N5",
        unlocked: babTuntasCount >= 25,
        progressText: `${Math.min(babTuntasCount, 25)}/25 bab`
      }
    ];

    const unlockedIds = achievements.filter((a) => a.unlocked).map((a) => a.id);
    return {
      masteredCount,
      totalCards,
      masteredPct,
      babTuntasCount,
      babPerfectCount,
      bestStreak,
      totalClean,
      achievements,
      unlockedIds,
      unlockedCount: unlockedIds.length,
      totalAchievements: achievements.length
    };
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

  // ===== KOTOBA RECALL 2 ARAH (ID↔JP) =====
  const KOTOBA_MEANING_SPLIT_RE = /\s*(?:[\/／,，;；|｜・]|\batau\b)\s*/i;
  const KOTOBA_MEANING_PAREN_RE = /[\(（\[［][^\)）\]］]*[\)）\]］]/g;

  function normalizeKotobaMeaning(str, opts) {
    const keepParenContent = !!(opts && opts.keepParenContent);
    const raw = String(str || "").toLowerCase();
    return (keepParenContent ? raw.replace(/[\(（\[［\)）\]］]/g, " ") : raw.replace(KOTOBA_MEANING_PAREN_RE, " "))
      .replace(/[～~]/g, " ")
      .replace(/[“”"'`’]/g, "")
      .replace(/[。．\.!！?？:：]/g, " ")
      .replace(/[、]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function getAcceptedKotobaMeanings(card) {
    const out = new Set();
    const add = (raw, opts) => {
      const normalized = normalizeKotobaMeaning(raw, opts);
      if (!normalized) return;
      out.add(normalized);
      out.add(normalized.replace(/\s+/g, ""));
      normalized.split(KOTOBA_MEANING_SPLIT_RE).forEach((part) => {
        const cleaned = normalizeKotobaMeaning(part, opts);
        if (!cleaned) return;
        out.add(cleaned);
        out.add(cleaned.replace(/\s+/g, ""));
      });
    };
    if (card && card.arti) {
      add(card.arti);
      // Beberapa entri berupa catatan penuh di dalam kurung (tanpa arti di luar).
      // Jangan sampai kartu seperti ini kehilangan jawaban yang sah.
      if (out.size === 0) add(card.arti, { keepParenContent: true });
    }
    return [...out].filter(Boolean).sort((a, b) => b.length - a.length);
  }

  function extractDigitSignature(str) {
    return (String(str || "").match(/\d+/g) || []).join(",");
  }

  function getKotobaMeaningRoots(str) {
    const base = String(str || "").toLowerCase().replace(/[^a-z0-9]/g, "");
    const roots = [{ root: base, derived: false }];
    const add = (w) => {
      if (w.length >= 3 && w !== base && !roots.some((x) => x.root === w)) {
        roots.push({ root: w, derived: true });
      }
    };
    if (base.length < 4) return roots;

    const suffixes = [/nya$/, /kan$/, /an$/, /i$/];
    const prefixes = [/^meny/, /^meng/, /^mem/, /^men/, /^me/, /^ber/, /^ter/, /^di/, /^pel/, /^peng/, /^pen/, /^pem/, /^per/, /^pe/, /^ke/];
    let strippedSuffix = base;
    suffixes.forEach((re) => {
      if (re.test(strippedSuffix)) {
        strippedSuffix = strippedSuffix.replace(re, "");
        add(strippedSuffix);
      }
    });
    prefixes.forEach((re) => {
      if (re.test(base)) add(base.replace(re, ""));
      if (re.test(strippedSuffix)) add(strippedSuffix.replace(re, ""));
    });
    return roots;
  }

  function levenshteinDistance(a, b) {
    const s = String(a || "");
    const t = String(b || "");
    if (s === t) return 0;
    if (!s.length) return t.length;
    if (!t.length) return s.length;
    const prev = Array.from({ length: t.length + 1 }, (_, i) => i);
    for (let i = 1; i <= s.length; i++) {
      let last = i - 1;
      prev[0] = i;
      for (let j = 1; j <= t.length; j++) {
        const old = prev[j];
        prev[j] = Math.min(
          prev[j] + 1,
          prev[j - 1] + 1,
          last + (s[i - 1] === t[j - 1] ? 0 : 1)
        );
        last = old;
      }
    }
    return prev[t.length];
  }

  function isKotobaMeaningMatch(input, card) {
    const variants = [...new Set([
      normalizeKotobaMeaning(input),
      normalizeKotobaMeaning(input, { keepParenContent: true })
    ].filter(Boolean))];
    if (!variants.length) return false;
    const acceptedList = getAcceptedKotobaMeanings(card);
    return variants.some((typed) => {
      const typedCompact = typed.replace(/\s+/g, "");
      const typedDigits = extractDigitSignature(typed);
      const typedRoots = getKotobaMeaningRoots(typed);
      return acceptedList.some((accepted) => {
        const acc = normalizeKotobaMeaning(accepted);
        if (!acc) return false;
        const accDigits = extractDigitSignature(acc);
        if ((typedDigits || accDigits) && typedDigits !== accDigits) return false;
        if (typed === acc || typedCompact === acc.replace(/\s+/g, "")) return true;
        const accRoots = getKotobaMeaningRoots(acc);
        return typedRoots.some((a) => accRoots.some((b) => {
          if (a.root === b.root) return true;
          if (!a.derived && !b.derived) return false;
          if (/\d/.test(a.root) || /\d/.test(b.root)) return false;
          if (a.root.length < 4 || b.root.length < 4) return false;
          return levenshteinDistance(a.root, b.root) <= 1;
        }));
      });
    });
  }

  // ===== ROMAJI → KANA (Auto-IME sederhana, tanpa dependensi) =====
  const ROMAJI_KANA_MAP = {
    a: "あ", i: "い", u: "う", e: "え", o: "お",
    ka: "か", ki: "き", ku: "く", ke: "け", ko: "こ",
    sa: "さ", shi: "し", si: "し", su: "す", se: "せ", so: "そ",
    ta: "た", chi: "ち", ti: "ち", tsu: "つ", tu: "つ", te: "て", to: "と",
    na: "な", ni: "に", nu: "ぬ", ne: "ね", no: "の",
    ha: "は", hi: "ひ", fu: "ふ", hu: "ふ", he: "へ", ho: "ほ",
    ma: "ま", mi: "み", mu: "む", me: "め", mo: "も",
    ya: "や", yu: "ゆ", yo: "よ",
    ra: "ら", ri: "り", ru: "る", re: "れ", ro: "ろ",
    la: "ら", li: "り", lu: "る", le: "れ", lo: "ろ",
    wa: "わ", wo: "を", n: "ん",
    ga: "が", gi: "ぎ", gu: "ぐ", ge: "げ", go: "ご",
    za: "ざ", ji: "じ", zi: "じ", zu: "ず", ze: "ぜ", zo: "ぞ",
    da: "だ", di: "ぢ", du: "づ", de: "で", do: "ど",
    ba: "ば", bi: "び", bu: "ぶ", be: "べ", bo: "ぼ",
    pa: "ぱ", pi: "ぴ", pu: "ぷ", pe: "ぺ", po: "ぽ",
    va: "ゔぁ", vi: "ゔぃ", vu: "ゔ", ve: "ゔぇ", vo: "ゔぉ",
    fa: "ふぁ", fi: "ふぃ", fe: "ふぇ", fo: "ふぉ",
    wi: "うぃ", we: "うぇ",
    kya: "きゃ", kyu: "きゅ", kyo: "きょ",
    gya: "ぎゃ", gyu: "ぎゅ", gyo: "ぎょ",
    sha: "しゃ", shu: "しゅ", sho: "しょ",
    sya: "しゃ", syu: "しゅ", syo: "しょ",
    she: "しぇ",
    ja: "じゃ", ju: "じゅ", jo: "じょ",
    jya: "じゃ", jyu: "じゅ", jyo: "じょ",
    zya: "じゃ", zyu: "じゅ", zyo: "じょ",
    je: "じぇ",
    cha: "ちゃ", chu: "ちゅ", cho: "ちょ",
    tya: "ちゃ", tyu: "ちゅ", tyo: "ちょ",
    cya: "ちゃ", cyu: "ちゅ", cyo: "ちょ",
    che: "ちぇ",
    nya: "にゃ", nyu: "にゅ", nyo: "にょ",
    hya: "ひゃ", hyu: "ひゅ", hyo: "ひょ",
    bya: "びゃ", byu: "びゅ", byo: "びょ",
    pya: "ぴゃ", pyu: "ぴゅ", pyo: "ぴょ",
    mya: "みゃ", myu: "みゅ", myo: "みょ",
    rya: "りゃ", ryu: "りゅ", ryo: "りょ",
    dya: "ぢゃ", dyu: "ぢゅ", dyo: "ぢょ"
  };
  const ROMAJI_KANA_KEYS = Object.keys(ROMAJI_KANA_MAP).sort((a, b) => b.length - a.length);

  function romajiToKana(raw, opts) {
    const live = !!(opts && opts.live);
    const s = String(raw || "").toLowerCase();
    let out = "";
    let i = 0;
    while (i < s.length) {
      const rest = s.slice(i);
      if (rest === " " || rest === "　") { out += " "; i += 1; continue; }
      if (rest.startsWith("n'")) { out += "ん"; i += 2; continue; }
      if (live && rest === "n") { out += "n"; i += 1; continue; }
      if (live && (rest === "tt" || rest === "kk" || rest === "pp" || rest === "ss" || rest === "cc")) {
        out += "っ" + rest[1];
        i += 2;
        continue;
      }
      if (rest.startsWith("tch")) { out += "っ"; i += 1; continue; }
      if (s[i] === s[i + 1] && /[bcdfghjklmpqrstvwxyz]/.test(s[i]) && s[i] !== "n") {
        out += "っ";
        i += 1;
        continue;
      }
      if (live && ROMAJI_KANA_KEYS.some((k) => k.length > rest.length && k.startsWith(rest))) {
        out += rest;
        break;
      }
      let matched = false;
      for (const key of ROMAJI_KANA_KEYS) {
        if (rest.startsWith(key)) {
          if (live) {
            const remainingAfter = rest.slice(key.length);
            if (!remainingAfter && ROMAJI_KANA_KEYS.some((k) => k !== key && k.startsWith(key))) {
              break;
            }
          }
          out += ROMAJI_KANA_MAP[key];
          i += key.length;
          matched = true;
          break;
        }
      }
      if (matched) continue;
      if (live) {
        out += s.slice(i);
        break;
      }
      out += s[i];
      i += 1;
    }
    return out;
  }

  function convertMixedRomajiToKana(value) {
    const raw = String(value || "");
    return raw.replace(/[a-zA-Z']+/g, (run) => romajiToKana(run)).replace(/\s+/g, "").trim();
  }

  function convertLiveRomajiInput(value) {
    const raw = String(value || "");
    const match = raw.match(/[a-zA-Z']+$/);
    if (!match) return raw;
    const run = match[0];
    const converted = romajiToKana(run, { live: true });
    return converted === run ? raw : raw.slice(0, raw.length - run.length) + converted;
  }

  function katakanaToHiragana(str) {
    return String(str || "").replace(/[\u30a1-\u30f6]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) - 0x60));
  }

  function normalizeKanaCompare(str) {
    const base = katakanaToHiragana(norm(str)).replace(/[\s-]+/g, "");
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

  function isKotobaRecallAnswerCorrect(raw, card, dir) {
    if (!card) return false;
    const text = String(raw || "").trim();
    if (!text) return false;
    if (dir === "jp2id") return isKotobaMeaningMatch(text, card);
    const converted = convertMixedRomajiToKana(text);
    const input = norm(text);
    const inputKana = norm(converted);
    const inputNoSpace = input.replace(/[\s-]+/g, "");
    const inputKanaNoSpace = inputKana.replace(/[\s-]+/g, "");
    const inputNormKana = normalizeKanaCompare(text);
    const inputConvNormKana = normalizeKanaCompare(converted);
    return getAcceptedKotobaForms(card).some((accepted) => {
      const acc = norm(accepted);
      const accNoSpace = acc.replace(/[\s-]+/g, "");
      if (acc === input || accNoSpace === inputNoSpace || acc === inputKana || accNoSpace === inputKanaNoSpace) {
        return true;
      }
      const accNormKana = normalizeKanaCompare(accepted);
      if (accNormKana && (accNormKana === inputNormKana || accNormKana === inputConvNormKana)) {
        return true;
      }
      const accConvNormKana = normalizeKanaCompare(convertMixedRomajiToKana(accepted));
      return Boolean(accConvNormKana && accConvNormKana === inputConvNormKana);
    });
  }

  // ===== HINT 3-KLIK BERBASIS KANA =====
  function buildKotobaHintState(card, clicks) {
    const clean = stripKotobaMeta(card && card.kana ? card.kana : "").replace(/\s+/g, "");
    const chars = Array.from(clean);
    const length = chars.length;
    const maxReveal = length <= 1 ? 0 : Math.min(3, Math.max(1, length - 1));
    const used = Math.max(0, Math.min(maxReveal, Number(clicks) || 0));
    const revealSet = new Set();
    if (used >= 1 && length > 0) revealSet.add(0);
    if (used >= 2 && length >= 3) revealSet.add(1);
    if (used >= 3 && length >= 4) revealSet.add(length - 1);
    return {
      answer: chars.join(""),
      chars,
      length,
      clicks: used,
      maxReveal,
      canHint: maxReveal > 0,
      isMax: used >= maxReveal,
      text: chars.map((ch, idx) => (revealSet.has(idx) ? ch : "_")).join(" "),
      revealedIndexes: [...revealSet].sort((a, b) => a - b)
    };
  }

  const KOTOBA_BLOCK_DISTRACTORS = [
    "か", "き", "く", "け", "こ", "さ", "し", "す", "せ", "そ",
    "た", "ち", "つ", "て", "と", "な", "に", "ぬ", "ね", "の",
    "は", "ひ", "ふ", "へ", "ほ", "ま", "み", "む", "め", "も",
    "や", "ゆ", "よ", "ら", "り", "る", "れ", "ろ", "わ", "を", "ん",
    "が", "ぎ", "ぐ", "げ", "ご", "ざ", "じ", "ず", "ぜ", "ぞ",
    "だ", "で", "ど", "ば", "び", "ぶ", "べ", "ぼ", "ぱ", "ぴ", "ぷ", "ぺ", "ぽ"
  ];
  const KOTOBA_SMALL_KANA_RE = /[ゃゅょぁぃぅぇぉゎャュョァィゥェォヮヵヶ]/;

  function splitKotobaKanaUnits(raw) {
    const clean = stripKotobaMeta(raw || "").replace(/\s+/g, "");
    const units = [];
    Array.from(clean).forEach((ch) => {
      if (!/[\u3040-\u309f\u30a0-\u30ffー]/.test(ch)) return;
      if (KOTOBA_SMALL_KANA_RE.test(ch) && units.length > 0) {
        units[units.length - 1] += ch;
      } else if (ch === "ー" && units.length > 0) {
        units[units.length - 1] += ch;
      } else {
        units.push(ch);
      }
    });
    return units;
  }

  function buildKotobaKanaBlocks(card) {
    const units = splitKotobaKanaUnits(card && card.kana ? card.kana : "");
    const isKatakana = units.some((u) => /[\u30a0-\u30ff]/.test(u));
    const used = new Set(units);
    const distractors = [];
    for (const rawKana of shuffleCopy(KOTOBA_BLOCK_DISTRACTORS)) {
      if (distractors.length >= 2) break;
      const kana = isKatakana
        ? rawKana.replace(/[\u3041-\u3096]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) + 0x60))
        : rawKana;
      if (!used.has(kana)) {
        used.add(kana);
        distractors.push(kana);
      }
    }
    const blocks = shuffleCopy([...units, ...distractors]).map((text, idx) => ({ text, uid: `${idx}-${text}` }));
    return { units, answer: units.join(""), blocks, distractors };
  }

  // ===== ARAH RECALL & RETRY =====
  function sanitizeKotobaRecallDir(value) {
    return ["id2jp", "jp2id", "mixed"].includes(String(value)) ? String(value) : "id2jp";
  }

  function pickKotobaRecallDir(mode, index, startWith) {
    if (mode === "id2jp" || mode === "jp2id") return mode;
    const first = startWith === "jp2id" ? "jp2id" : "id2jp";
    const even = (Number(index) || 0) % 2 === 0;
    return even ? first : (first === "id2jp" ? "jp2id" : "id2jp");
  }

  function createKotobaRetryRecord() {
    return { requeues: 0, cleanPasses: 0, needsRetry: false };
  }

  function evaluateKotobaAttempt(record, opts) {
    const base = record && typeof record === "object"
      ? { requeues: Number(record.requeues) || 0, cleanPasses: Number(record.cleanPasses) || 0, needsRetry: !!record.needsRetry }
      : createKotobaRetryRecord();
    const correct = !!(opts && opts.correct);
    const usedHint = !!(opts && opts.usedHint);
    const requiredCleanPasses = Math.max(1, Number(opts && opts.requiredCleanPasses) || 2);
    const maxRequeues = Math.max(1, Number(opts && opts.maxRequeues) || 3);
    const next = { ...base, shouldRequeue: false };
    if (!correct || usedHint) {
      next.cleanPasses = 0;
      next.needsRetry = true;
      if (next.requeues < maxRequeues) {
        next.requeues += 1;
        next.shouldRequeue = true;
      }
    } else if (next.needsRetry) {
      next.cleanPasses += 1;
      if (next.cleanPasses >= requiredCleanPasses) {
        next.cleanPasses = 0;
        next.needsRetry = false;
      } else if (next.requeues < maxRequeues) {
        next.requeues += 1;
        next.shouldRequeue = true;
      }
    }
    return next;
  }

  // ===== VISIBILITAS EMOT DI PROMPT KOTOBA =====
  // Prompt hanya boleh menampilkan gambar saat gambar itu memang soalnya
  // ("Tebak Emot"), atau saat pengguna mengaktifkan emot khusus arah ID→JP.
  function shouldShowKotobaPromptEmoji(opts) {
    const o = opts || {};
    if (!o.hasEmoji || o.emojiSize === "off") return false;
    if (o.qKind === "emoji") return true;
    if (o.mode === "final" || o.mode === "recall") return false;
    if (o.dir === "jp2id") return false;
    if (o.dir === "id2jp") return Boolean(o.emojiOnId2Jp);
    return false;
  }

  // Kanji berangka (mis. １０日, ４日, １つ, ２人) disembunyikan di prompt/opsi kuis
  // agar angka Arab tidak membocorkan bacaan Hiragana murni.
  function shouldShowKotobaQuizKanji(card) {
    const kanji = card && card.kanji ? String(card.kanji).trim() : "";
    if (!kanji) return false;
    return !/[0-9０-９]/.test(kanji);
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

  function isKanaTownInputMatch(rawInput, item, effectiveMode) {
    const raw = String(rawInput == null ? "" : rawInput).trim();
    if (!raw || !item) return false;
    const mode = effectiveMode || "kana2rom";
    if (mode === "kana2rom") {
      return isKanaTownRomajiMatch(raw, item.r, item.altR);
    }
    if (mode === "rom2kana") {
      return raw === String(item.k || "").trim();
    }
    if (mode === "pair") {
      const pairTarget = String(item.pair || "").trim();
      return Boolean(pairTarget) && raw === pairTarget;
    }
    // audio: accept either kana match or romaji match
    const normIn = normalizeKanaCompare(raw);
    const normTarget = normalizeKanaCompare(item.k);
    if (normIn && normTarget && normIn === normTarget) return true;
    return isKanaTownRomajiMatch(raw, item.r, item.altR);
  }

  function evaluateMasteryRetry(retryMap, itemKey, isCorrect, opts = {}) {
    const map = retryMap && typeof retryMap === "object" ? retryMap : {};
    const key = String(itemKey || "").trim();
    const needClean = Math.max(1, Number(opts.needClean) || 2);
    const maxRequeues = Math.max(1, Number(opts.maxRequeues) || 5);
    if (!key) {
      return { shouldRequeue: false, gap: 2, stage: isCorrect ? "first_try_ok" : "capped", cleanCount: 0, needClean, requeues: 0 };
    }
    const prev = map[key] && typeof map[key] === "object"
      ? map[key]
      : { wrongs: 0, cleanAfterWrong: 0, requeues: 0, masteredAfterWrong: false };
    const rec = {
      wrongs: Number(prev.wrongs) || 0,
      cleanAfterWrong: Number(prev.cleanAfterWrong) || 0,
      requeues: Number(prev.requeues) || 0,
      masteredAfterWrong: Boolean(prev.masteredAfterWrong)
    };
    if (!isCorrect) {
      rec.wrongs += 1;
      rec.cleanAfterWrong = 0;
      rec.masteredAfterWrong = false;
      if (rec.requeues < maxRequeues) {
        rec.requeues += 1;
        map[key] = rec;
        return { shouldRequeue: true, gap: 2, stage: "wrong_retry", cleanCount: 0, needClean, requeues: rec.requeues };
      }
      map[key] = rec;
      return { shouldRequeue: false, gap: 2, stage: "capped", cleanCount: 0, needClean, requeues: rec.requeues };
    }
    if (rec.wrongs === 0) {
      map[key] = rec;
      return { shouldRequeue: false, gap: 2, stage: "first_try_ok", cleanCount: 0, needClean, requeues: 0 };
    }
    rec.cleanAfterWrong += 1;
    if (rec.cleanAfterWrong < needClean && rec.requeues < maxRequeues) {
      rec.requeues += 1;
      map[key] = rec;
      return { shouldRequeue: true, gap: 3, stage: "confirm_retry", cleanCount: rec.cleanAfterWrong, needClean, requeues: rec.requeues };
    }
    rec.masteredAfterWrong = true;
    map[key] = rec;
    return { shouldRequeue: false, gap: 3, stage: "graduated", cleanCount: rec.cleanAfterWrong, needClean, requeues: rec.requeues };
  }

  function buildKanaTownQuestion(district, item, mode, allDistricts, opts = {}) {
    const optionsCfg = opts && typeof opts === "object" ? opts : {};
    const effectiveMode = mode === "pair" && !item.pair ? "kana2rom" : mode;
    const hasSelectedPool = Array.isArray(optionsCfg.selectedPool) && optionsCfg.selectedPool.length > 0;
    const field = effectiveMode === "kana2rom" ? "r" : effectiveMode === "pair" ? "pair" : "k";
    const answerVal = String(item[field] || item.r || item.k);

    let sameGroupCandidates = [];
    let otherCandidates = [];
    if (hasSelectedPool) {
      const targetGroup = (item && item._distGroup) || (district && district.group) || "";
      optionsCfg.selectedPool.forEach((cand) => {
        if (!cand) return;
        const g = cand._distGroup || "";
        if (targetGroup && g === targetGroup) sameGroupCandidates.push(cand);
        else otherCandidates.push(cand);
      });
    } else {
      sameGroupCandidates = [...(district && district.items ? district.items : [])];
      if (Array.isArray(allDistricts)) {
        allDistricts.forEach((d) => {
          if (!district || d.group === district.group) sameGroupCandidates.push(...(d.items || []));
          else otherCandidates.push(...(d.items || []));
        });
      }
    }

    const seen = new Set([answerVal]);
    const distractors = [];
    const takeFrom = (list) => {
      for (const candidate of shuffleCopy(list)) {
        if (distractors.length >= 3) break;
        const val = candidate && candidate[field] ? String(candidate[field]) : "";
        if (!val || seen.has(val)) continue;
        seen.add(val);
        distractors.push(val);
      }
    };
    takeFrom(sameGroupCandidates);
    if (hasSelectedPool) {
      takeFrom(otherCandidates);
    } else if (sameGroupCandidates.length < 8) {
      takeFrom(otherCandidates);
    }

    const options = shuffleCopy([answerVal, ...distractors]);

    const reqFormat = ["mcq", "input", "mix"].includes(optionsCfg.answerFormat) ? optionsCfg.answerFormat : "mcq";
    let effectiveFormat = reqFormat === "mix"
      ? ((Number(optionsCfg.itemIdx) || 0) % 2 === 1 ? "input" : "mcq")
      : reqFormat;
    if (options.length < 2) effectiveFormat = "input";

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

    const inputPlaceholder = effectiveMode === "kana2rom"
      ? "Ketik romaji (mis. shi / si, tsu / tu)..."
      : effectiveMode === "audio"
      ? "Ketik kana atau romaji (mis. あ / a)..."
      : effectiveMode === "rom2kana"
      ? "Ketik huruf Kana sesuai romaji (keyboard Jepang)..."
      : "Ketik huruf pasangan Kana (keyboard Jepang)...";

    return {
      effectiveMode,
      effectiveFormat,
      showMcq: effectiveFormat === "mcq",
      showInput: effectiveFormat === "input",
      inputPlaceholder,
      promptMain,
      promptSub,
      hintText,
      answerVal,
      altAnswers: Array.isArray(item.altR) ? item.altR : [],
      options,
      isTextInputEligible: effectiveFormat === "input",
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

  function extractKanjiAcceptedReadings(item, extraReading) {
    const out = new Set();
    const pushToken = (raw) => {
      const cleaned = String(raw || "").trim();
      if (!cleaned || cleaned === "—") return;
      // Split by dot, slash, comma, whitespace
      cleaned.split(/[・/／,、\s]+/).forEach((part) => {
        const p = part.trim();
        if (!p || p === "—") return;
        const m = p.match(/^([^(（]+)[(（]([^)）]+)[)）]$/);
        if (m) {
          const stem = normalizeKanaCompare(m[1]);
          const full = normalizeKanaCompare(m[1] + m[2]);
          if (stem) out.add(stem);
          if (full) out.add(full);
        } else {
          const normVal = normalizeKanaCompare(p.replace(/[()（）]/g, ""));
          if (normVal) out.add(normVal);
        }
      });
    };
    if (item && typeof item === "object") {
      pushToken(item.on);
      pushToken(item.kun);
      pushToken(item.primaryReading);
      pushToken(item.readingSummary);
    }
    if (extraReading) pushToken(extraReading);
    return Array.from(out);
  }

  function pickSmartDistinctStrings(correctStr, primaryPool, fallbackPool, targetCount, allowFallback = false) {
    const cleanCorrect = String(correctStr || "").trim();
    const out = [cleanCorrect];
    const seen = new Set([cleanCorrect.toLowerCase()]);
    const targetLen = cleanCorrect.length;

    const takeLengthBucketed = (pool) => {
      const buckets = new Map();
      (Array.isArray(pool) ? pool : []).forEach((c) => {
        const s = String(c || "").trim();
        if (!s || seen.has(s.toLowerCase())) return;
        const dist = Math.abs(s.length - targetLen);
        if (!buckets.has(dist)) buckets.set(dist, []);
        buckets.get(dist).push(s);
      });
      const sortedDists = Array.from(buckets.keys()).sort((a, b) => a - b);
      for (const dist of sortedDists) {
        for (const s of shuffleCopy(buckets.get(dist))) {
          if (seen.has(s.toLowerCase())) continue;
          seen.add(s.toLowerCase());
          out.push(s);
          if (out.length >= targetCount) return;
        }
      }
    };

    takeLengthBucketed(primaryPool);
    if (allowFallback && out.length < targetCount) {
      takeLengthBucketed(fallbackPool);
    }
    return out;
  }

  function isN5KanjiQuizInputCorrect(q, rawInput) {
    const raw = String(rawInput == null ? "" : rawInput).trim();
    if (!raw || !q) return false;
    if (q.qType === "meaning") {
      const targetText = String(q.meaningRaw || q.displayAnswer || "").trim();
      if (!targetText) return false;
      if (raw.toLowerCase() === targetText.toLowerCase()) return true;
      return isKotobaMeaningMatch(raw, { arti: targetText });
    }
    const accepted = Array.isArray(q.acceptedReadings) ? q.acceptedReadings : [];
    const directNorm = normalizeKanaCompare(raw);
    const convertedNorm = normalizeKanaCompare(convertMixedRomajiToKana(raw));
    return (Boolean(directNorm) && accepted.includes(directNorm))
      || (Boolean(convertedNorm) && accepted.includes(convertedNorm));
  }

  function buildN5KanjiQuizDeck(poolItems, fullCatalog, quizMode, count, opts = {}) {
    const pool = Array.isArray(poolItems) ? poolItems.filter(Boolean) : [];
    const catalog = Array.isArray(fullCatalog) && fullCatalog.length > 0 ? fullCatalog : pool;
    if (!pool.length) return [];

    const optionsCfg = opts && typeof opts === "object" ? opts : {};
    const distractorMode = optionsCfg.distractorMode === "catalog" ? "catalog" : "pool_first";
    const answerFormat = ["mcq", "input", "mix"].includes(optionsCfg.answerFormat) ? optionsCfg.answerFormat : "mcq";

    const limit = count === "all" ? pool.length : Math.min(pool.length, Math.max(1, Number(count) || 10));
    const chosen = shuffleCopy(pool).slice(0, limit);
    const modeCycle = ["read", "meaning", "jukugo"];

    const collectReadings = (arr) => arr.map((it) => it.readingSummary || it.primaryReading).filter(Boolean);
    const collectWordReadings = (arr) => arr.flatMap((it) => {
      const res = [];
      if (it.primaryReading) res.push(it.primaryReading);
      (it.examples || []).forEach((ex) => {
        const r = ex.kana || extractFuriganaReading(ex.jp);
        if (r) res.push(r);
      });
      return res;
    }).filter(Boolean);
    const collectMeanings = (arr) => arr.map((it) => it.arti).filter(Boolean);

    const poolReadings = collectReadings(pool);
    const poolWordReadings = collectWordReadings(pool);
    const poolMeanings = collectMeanings(pool);

    const allReadings = collectReadings(catalog);
    const allWordReadings = collectWordReadings(catalog);
    const allMeanings = collectMeanings(catalog);

    return chosen.map((item, idx) => {
      const targetMode = quizMode === "mix" ? modeCycle[idx % modeCycle.length] : quizMode;
      let qType = targetMode;
      let promptJp = item.kanji;
      let promptSub = "";
      let speakText = item.primaryReading || item.kanji;
      let correctOpt = "";
      let primaryDist = [];
      let fallbackDist = [];
      let explain = "";
      let acceptedReadings = [];

      if (qType === "jukugo" && Array.isArray(item.examples) && item.examples.length > 0) {
        const ex = item.examples[idx % item.examples.length];
        const bareWord = stripFuriganaBracketWords(ex.jp) || item.primaryWord || item.kanji;
        const exRead = ex.kana || extractFuriganaReading(ex.jp) || item.primaryReading;
        if (exRead && bareWord) {
          promptJp = bareWord;
          promptSub = `Bab ${item.bab} · Apa cara baca kosakata/jukugo ini? (${ex.arti || item.arti})`;
          speakText = exRead;
          correctOpt = exRead;
          primaryDist = poolWordReadings;
          fallbackDist = allWordReadings;
          acceptedReadings = extractKanjiAcceptedReadings(null, exRead);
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
        primaryDist = poolMeanings;
        fallbackDist = allMeanings;
        explain = `${item.kanji} berarti 「${item.arti}」${item.readingSummary ? ` (bacaan: ${item.readingSummary})` : ""}.`;
      } else if (qType === "read") {
        if (item.priority === "extra") {
          const wShow = item.primaryWord || item.kanji;
          promptJp = wShow;
          promptSub = `Referensi Bab ${item.bab} (${item.kanji}) · Apa cara baca kata ini?`;
          correctOpt = item.primaryReading || item.readingSummary || "—";
          primaryDist = poolWordReadings;
          fallbackDist = allWordReadings;
          acceptedReadings = extractKanjiAcceptedReadings(null, item.primaryReading || item.readingSummary);
          speakText = item.primaryReading || wShow;
          explain = `${wShow} (kanji ${item.kanji}) dibaca 「${correctOpt}」 = ${item.arti}.`;
        } else {
          promptJp = item.kanji;
          promptSub = `Inti N5 Bab ${item.bab} · Apa On/Kun kanji ini?`;
          correctOpt = item.readingSummary || item.primaryReading || "—";
          primaryDist = poolReadings;
          fallbackDist = allReadings;
          acceptedReadings = extractKanjiAcceptedReadings(item);
          speakText = item.primaryReading || item.kanji;
          explain = `Kanji ${item.kanji} (${item.arti}): On [${item.on || "—"}] / Kun [${item.kun || "—"}].`;
        }
      }

      const rawOptions = distractorMode === "catalog"
        ? pickSmartDistinctStrings(correctOpt, fallbackDist, fallbackDist, 4, true)
        : pickSmartDistinctStrings(correctOpt, primaryDist, fallbackDist, 4, false);
      const shuffledOptions = shuffleCopy(rawOptions);
      const answerIdx = shuffledOptions.indexOf(correctOpt);

      let qFormat = answerFormat === "mix" ? (idx % 2 === 1 ? "input" : "mcq") : answerFormat;
      if (shuffledOptions.length < 2) qFormat = "input";

      return {
        id: `kq_${item.id}_${idx}`,
        itemKey: item.id || item.kanji,
        kanji: item.kanji,
        priority: item.priority,
        priorityLabel: item.priorityLabel,
        bab: item.bab,
        qType,
        qFormat,
        promptJp,
        promptSub,
        speakText,
        displayAnswer: correctOpt,
        meaningRaw: qType === "meaning" ? (item.arti || "") : "",
        acceptedReadings,
        options: shuffledOptions,
        answer: Math.max(0, answerIdx),
        explain,
        quickAnswer: explain
      };
    });
  }

  function formatExamDurationLabel(sec) {
    const total = Math.max(0, Math.round(Number(sec) || 0));
    const hrs = Math.floor(total / 3600);
    const mins = Math.floor((total % 3600) / 60);
    const secs = total % 60;
    if (hrs > 0) {
      return mins > 0 ? `${hrs} jam ${mins} menit` : `${hrs} jam`;
    }
    if (mins > 0) {
      return secs > 0 ? `${mins} menit ${secs} detik` : `${mins} menit`;
    }
    return `${secs} detik`;
  }

  function matchesKanjiBabFilter(item, babFilter) {
    if (!item) return false;
    if (babFilter === undefined || babFilter === null || babFilter === "all" || babFilter === "") return true;
    const bNum = Number(babFilter);
    if (!Number.isInteger(bNum) || bNum < 1 || bNum > 25) return true;
    if (Array.isArray(item.babs) && item.babs.length > 0) {
      return item.babs.includes(bNum);
    }
    return Number(item.bab) === bNum;
  }

  function buildCoreKanjiWritePlaylist(catalog, babFilter = "all", strokesMap = null) {
    const arr = Array.isArray(catalog) ? catalog : [];
    const hasStrokes = strokesMap && typeof strokesMap === "object";
    return arr
      .filter((item) => {
        if (!item || item.priority !== "core") return false;
        if (hasStrokes && !strokesMap[item.kanji]) return false;
        return matchesKanjiBabFilter(item, babFilter);
      })
      .slice()
      .sort((a, b) => (Number(a.bab) || 99) - (Number(b.bab) || 99));
  }

  function filterN5KanjiQuizPool(catalog, opts = {}) {
    const arr = Array.isArray(catalog) ? catalog : [];
    const scope = String(opts.scope || "core");
    const babFilter = opts.babFilter !== undefined ? opts.babFilter : "all";
    const selectedSet = new Set(Array.isArray(opts.selectedChars) ? opts.selectedChars : []);

    let base;
    if (scope === "core") {
      base = arr.filter((x) => x && x.priority === "core");
    } else if (scope === "extra") {
      base = arr.filter((x) => x && x.priority === "extra");
    } else if (scope === "custom") {
      base = arr.filter((x) => x && selectedSet.has(x.kanji));
    } else {
      base = arr.filter(Boolean);
    }

    if (babFilter !== undefined && babFilter !== null && babFilter !== "all" && babFilter !== "") {
      return base.filter((x) => matchesKanjiBabFilter(x, babFilter));
    }
    return base;
  }

  const N5_AUDIO_STARTUP_WATCHDOG_MS = 3800;

  function filterJapaneseVoices(voices) {
    const arr = Array.isArray(voices) ? voices : [];
    const matched = arr.filter((v) => v && /^ja(?:[-_]|$)/i.test(String(v.lang || "")));
    return matched.sort((a, b) => {
      const aStrict = /^ja[-_]jp$/i.test(String(a.lang || "")) ? 0 : 1;
      const bStrict = /^ja[-_]jp$/i.test(String(b.lang || "")) ? 0 : 1;
      return aStrict - bStrict;
    });
  }

  function assessN5AudioSupport(win) {
    const w = win || (typeof window !== "undefined" ? window : null);
    const supported = Boolean(
      w &&
      "speechSynthesis" in w &&
      w.speechSynthesis &&
      typeof w.speechSynthesis.speak === "function" &&
      typeof w.SpeechSynthesisUtterance === "function"
    );
    if (!supported) {
      return {
        supported: false,
        hasJaVoice: false,
        jaVoices: [],
        totalVoices: 0,
        status: "unsupported",
        hardWarn: true,
        voiceLabel: "Browser ini tidak mendukung Web Speech API"
      };
    }
    let voices = [];
    try {
      voices = typeof w.speechSynthesis.getVoices === "function" ? (w.speechSynthesis.getVoices() || []) : [];
    } catch {
      voices = [];
    }
    const jaVoices = filterJapaneseVoices(voices);
    if (jaVoices.length > 0) {
      return {
        supported: true,
        hasJaVoice: true,
        jaVoices,
        totalVoices: voices.length,
        status: "ready",
        hardWarn: false,
        voiceLabel: `✓ ${jaVoices.length} suara Jepang terdeteksi${jaVoices[0].name ? ` (${jaVoices[0].name})` : ""}`
      };
    }
    if (voices.length === 0) {
      return {
        supported: true,
        hasJaVoice: false,
        jaVoices: [],
        totalVoices: 0,
        status: "pending",
        hardWarn: false,
        voiceLabel: "Menunggu daftar suara browser dimuat (0 suara terdeteksi saat ini)…"
      };
    }
    return {
      supported: true,
      hasJaVoice: false,
      jaVoices: [],
      totalVoices: voices.length,
      status: "no_jp_voice",
      hardWarn: true,
      voiceLabel: `✕ Tidak ada suara Jepang (ja-JP) yang terdeteksi (${voices.length} suara non-Jepang)`
    };
  }

  function calcN5SpeechSafetyTimeoutMs(text, rate) {
    const len = String(text || "").length;
    const r = Math.max(0.55, Number(rate) || 1.0);
    return Math.min(18000, Math.max(4500, Math.round((len * 220) / r + 2500)));
  }

  function defaultSkillSessionLabel(sessionNo) {
    if (sessionNo === 1) return "Dasar Buku";
    if (sessionNo === 2) return "Situasi Sehari-hari / Kerja";
    if (sessionNo === 3) return "Tantangan Gaya Ujian";
    return `Sesi ${sessionNo}`;
  }

  function getSkillSessions(entry) {
    if (!entry || typeof entry !== "object") return [];
    const sessions = [];
    const hasTop = Array.isArray(entry.questions) || Boolean(entry.title) || Array.isArray(entry.passage);
    if (hasTop) {
      sessions.push({
        session: 1,
        label: entry.label || defaultSkillSessionLabel(1),
        title: entry.title || "",
        grammarFocus: entry.grammarFocus || "",
        passage: entry.passage,
        questions: Array.isArray(entry.questions) ? entry.questions : []
      });
    }
    const extra = Array.isArray(entry.extraSessions) ? entry.extraSessions : [];
    extra.forEach((s, idx) => {
      if (!s || typeof s !== "object") return;
      const sesNo = Number(s.session) || idx + 2;
      sessions.push({
        session: sesNo,
        label: s.label || defaultSkillSessionLabel(sesNo),
        title: s.title || entry.title || "",
        grammarFocus: s.grammarFocus || entry.grammarFocus || "",
        passage: s.passage,
        questions: Array.isArray(s.questions) ? s.questions : []
      });
    });
    return sessions.sort((a, b) => a.session - b.session);
  }

  function extractNormalizedSkillSessionsMap(savedEntry) {
    const out = {};
    if (!savedEntry || typeof savedEntry !== "object") return out;
    if (savedEntry.sessions && typeof savedEntry.sessions === "object" && !Array.isArray(savedEntry.sessions)) {
      Object.keys(savedEntry.sessions).forEach((k) => {
        const s = savedEntry.sessions[k];
        if (!s || typeof s !== "object") return;
        const total = Math.max(0, Number(s.total) || 0);
        const bestPct = Math.max(0, Math.min(100, Number(s.bestPct) || 0));
        const bestCorrect = Number.isFinite(Number(s.bestCorrect))
          ? Math.max(0, Number(s.bestCorrect))
          : Number.isFinite(Number(s.correct))
          ? Math.max(0, Number(s.correct))
          : total > 0
          ? Math.round((bestPct / 100) * total)
          : 0;
        const attempts = Math.max(0, Number(s.attempts) || 0);
        out[String(k)] = { bestCorrect, total, bestPct, attempts };
      });
      return out;
    }
    if (
      Number.isFinite(Number(savedEntry.bestPct)) ||
      Number.isFinite(Number(savedEntry.correct)) ||
      Number.isFinite(Number(savedEntry.total))
    ) {
      const total = Math.max(0, Number(savedEntry.total) || 0);
      const bestPct = Math.max(0, Math.min(100, Number(savedEntry.bestPct) || 0));
      const rawCorrect = Number.isFinite(Number(savedEntry.correct))
        ? Math.max(0, Number(savedEntry.correct))
        : total > 0
        ? Math.round((bestPct / 100) * total)
        : 0;
      const fromPct = total > 0 ? Math.round((bestPct / 100) * total) : rawCorrect;
      const bestCorrect = total > 0 ? Math.min(total, Math.max(rawCorrect, fromPct)) : rawCorrect;
      const attempts = Math.max(1, Number(savedEntry.attempts) || 1);
      out["1"] = { bestCorrect, total, bestPct, attempts };
    }
    return out;
  }

  function recordSkillSessionScore(prevEntry, sessionNo, right, total, allSessions) {
    const sessions = extractNormalizedSkillSessionsMap(prevEntry);
    const key = String(Number(sessionNo) || 1);
    const sesTotal = Math.max(0, Number(total) || 0);
    const sesRight = Math.max(0, sesTotal > 0 ? Math.min(sesTotal, Number(right) || 0) : Number(right) || 0);
    const sesPct = sesTotal > 0 ? Math.round((sesRight / sesTotal) * 100) : 0;

    const prevSes = sessions[key];
    const prevBestCorrect = prevSes
      ? Number.isFinite(Number(prevSes.bestCorrect))
        ? Number(prevSes.bestCorrect)
        : sesTotal > 0
        ? Math.round(((Number(prevSes.bestPct) || 0) / 100) * sesTotal)
        : 0
      : 0;
    const bestCorrect = Math.max(prevBestCorrect, sesRight);
    const bestPct = prevSes ? Math.max(Number(prevSes.bestPct) || 0, sesPct) : sesPct;
    const attempts = (prevSes && Number(prevSes.attempts) ? Number(prevSes.attempts) : 0) + 1;
    sessions[key] = { bestCorrect, total: sesTotal, bestPct, attempts };

    const sesList = Array.isArray(allSessions) && allSessions.length > 0 ? allSessions : null;
    let totalCorrect = 0;
    let totalQuestions = 0;
    let doneSessions = 0;

    if (sesList) {
      sesList.forEach((s) => {
        const sKey = String(Number(s.session) || 1);
        const sTotal = Array.isArray(s.questions) ? s.questions.length : Math.max(0, Number(s.total) || 0);
        totalQuestions += sTotal;
        const savedSes = sessions[sKey];
        if (savedSes) {
          const rawBest = Number.isFinite(Number(savedSes.bestCorrect))
            ? Number(savedSes.bestCorrect)
            : Math.round(((Number(savedSes.bestPct) || 0) / 100) * sTotal);
          totalCorrect += Math.max(0, Math.min(sTotal, rawBest));
          const hasAttempt = Number(savedSes.attempts) > 0 || (Number.isFinite(Number(savedSes.bestPct)) && Number(savedSes.bestPct) >= 0);
          if (hasAttempt) doneSessions += 1;
        }
      });
    } else {
      Object.values(sessions).forEach((savedSes) => {
        const sTotal = Math.max(0, Number(savedSes.total) || 0);
        totalQuestions += sTotal;
        totalCorrect += Math.max(0, Math.min(sTotal, Number(savedSes.bestCorrect) || 0));
        const hasAttempt = Number(savedSes.attempts) > 0 || (Number.isFinite(Number(savedSes.bestPct)) && Number(savedSes.bestPct) >= 0);
        if (hasAttempt) doneSessions += 1;
      });
    }

    const totalPct = totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0;
    const totalAttempts = Object.values(sessions).reduce((sum, x) => sum + (Number(x && x.attempts) || 0), 0);

    return {
      correct: totalCorrect,
      total: totalQuestions,
      bestPct: totalPct,
      attempts: totalAttempts,
      doneSessions,
      sessionCount: sesList ? sesList.length : Object.keys(sessions).length,
      sessions
    };
  }

  function summarizeSkillBabProgress(savedEntry, allSessions) {
    const sessionsMap = extractNormalizedSkillSessionsMap(savedEntry);
    const sesList = Array.isArray(allSessions) && allSessions.length > 0 ? allSessions : null;
    const bySession = {};
    let totalCorrect = 0;
    let totalQuestions = 0;
    let doneSessions = 0;

    if (sesList) {
      sesList.forEach((s) => {
        const key = String(Number(s.session) || 1);
        const sTotal = Array.isArray(s.questions) ? s.questions.length : Math.max(0, Number(s.total) || 0);
        totalQuestions += sTotal;
        const raw = sessionsMap[key];
        if (raw) {
          const bestCorrect = Math.max(0, Math.min(sTotal, Number(raw.bestCorrect) || 0));
          const bestPct = Number.isFinite(Number(raw.bestPct))
            ? Math.max(0, Math.min(100, Number(raw.bestPct)))
            : sTotal > 0
            ? Math.round((bestCorrect / sTotal) * 100)
            : 0;
          const attempts = Math.max(0, Number(raw.attempts) || 0);
          const done = attempts > 0 || Number.isFinite(Number(raw.bestPct));
          if (done) doneSessions += 1;
          totalCorrect += bestCorrect;
          bySession[key] = { bestCorrect, total: sTotal, bestPct, attempts, done };
        } else {
          bySession[key] = { bestCorrect: 0, total: sTotal, bestPct: 0, attempts: 0, done: false };
        }
      });
    } else {
      Object.keys(sessionsMap).forEach((key) => {
        const raw = sessionsMap[key];
        const sTotal = Math.max(0, Number(raw.total) || 0);
        const bestCorrect = Math.max(0, Math.min(sTotal, Number(raw.bestCorrect) || 0));
        const bestPct = Math.max(0, Math.min(100, Number(raw.bestPct) || 0));
        const attempts = Math.max(0, Number(raw.attempts) || 0);
        const done = attempts > 0 || Number.isFinite(Number(raw.bestPct));
        totalQuestions += sTotal;
        totalCorrect += bestCorrect;
        if (done) doneSessions += 1;
        bySession[key] = { bestCorrect, total: sTotal, bestPct, attempts, done };
      });
    }

    const totalPct = totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0;
    const sessionCount = sesList ? sesList.length : Object.keys(sessionsMap).length;
    return {
      totalCorrect,
      totalQuestions,
      totalPct,
      doneSessions,
      sessionCount,
      isTuntas: totalPct >= 75,
      bySession
    };
  }

  function _isPlainObj(v) {
    return Boolean(v && typeof v === "object" && !Array.isArray(v));
  }

  function _toNonNegInt(v, max) {
    const n = Number(v);
    if (!Number.isFinite(n) || n < 0) return 0;
    const i = Math.floor(n);
    return typeof max === "number" ? Math.min(max, i) : i;
  }

  function sanitizeScoreEntry(v) {
    if (!_isPlainObj(v)) return null;
    const total = _toNonNegInt(v.total);
    const correct = v.correct !== undefined ? _toNonNegInt(v.correct) : _toNonNegInt(v.bestCorrect);
    const bestCorrect = v.bestCorrect !== undefined ? _toNonNegInt(v.bestCorrect) : correct;
    const bestPct = v.bestPct !== undefined
      ? _toNonNegInt(v.bestPct, 100)
      : (total > 0 ? _toNonNegInt(Math.round((bestCorrect / total) * 100), 100) : 0);
    const out = {
      bestPct,
      bestCorrect,
      correct,
      total,
      attempts: _toNonNegInt(v.attempts)
    };
    if (typeof v.ts === "string") out.ts = v.ts.slice(0, 64);
    if (typeof v.updatedAt === "string") out.updatedAt = v.updatedAt.slice(0, 64);
    if (typeof v.lastPct === "number" && Number.isFinite(v.lastPct)) out.lastPct = _toNonNegInt(v.lastPct, 100);
    return out;
  }

  function sanitizeScoreMap(raw) {
    const out = {};
    if (!_isPlainObj(raw)) return out;
    Object.keys(raw).forEach((k) => {
      const clean = sanitizeScoreEntry(raw[k]);
      if (clean) out[k] = clean;
    });
    return out;
  }

  function sanitizeCountMap(raw) {
    const out = {};
    if (!_isPlainObj(raw)) return out;
    Object.keys(raw).forEach((k) => {
      const n = _toNonNegInt(raw[k]);
      if (n > 0) out[k] = n;
    });
    return out;
  }

  function sanitizeStringArray(raw, maxLen) {
    if (!Array.isArray(raw)) return [];
    const seen = new Set();
    const out = [];
    for (let i = 0; i < raw.length; i++) {
      if (typeof raw[i] !== "string") continue;
      const s = raw[i].trim();
      if (!s || seen.has(s)) continue;
      seen.add(s);
      out.push(s);
      if (typeof maxLen === "number" && out.length >= maxLen) break;
    }
    return out;
  }

  function sanitizeStringArrayMap(raw) {
    const out = {};
    if (!_isPlainObj(raw)) return out;
    Object.keys(raw).forEach((k) => {
      if (Array.isArray(raw[k])) out[k] = sanitizeStringArray(raw[k]);
    });
    return out;
  }

  function sanitizeHistoryList(raw) {
    if (!Array.isArray(raw)) return [];
    const out = [];
    for (let i = 0; i < raw.length && out.length < 200; i++) {
      const h = raw[i];
      if (!_isPlainObj(h)) continue;
      const total = _toNonNegInt(h.total);
      const correct = _toNonNegInt(h.correct);
      const pct = h.pct !== undefined
        ? _toNonNegInt(h.pct, 100)
        : (total > 0 ? _toNonNegInt(Math.round((correct / total) * 100), 100) : 0);
      out.push({
        ts: typeof h.ts === "string" ? h.ts.slice(0, 64) : "",
        kind: String(h.kind || "modul").slice(0, 32),
        scope: typeof h.scope === "string" ? h.scope.slice(0, 80) : String(h.scope ?? "").slice(0, 80),
        label: typeof h.label === "string" ? h.label.slice(0, 160) : String(h.label ?? "").slice(0, 160),
        correct,
        total,
        pct
      });
    }
    return out;
  }

  function sanitizeGenericNestedScoreMap(raw) {
    const out = {};
    if (!_isPlainObj(raw)) return out;
    Object.keys(raw).forEach((k) => {
      const v = raw[k];
      if (!_isPlainObj(v)) return;
      const entry = sanitizeScoreEntry(v);
      if (entry) {
        if (_isPlainObj(v.sessions)) {
          entry.sessions = sanitizeScoreMap(v.sessions);
        }
        out[k] = entry;
      }
    });
    return out;
  }

  function validateAndSanitizeN5Import(data) {
    if (!_isPlainObj(data)) {
      throw new Error("Format backup N5 tidak valid.");
    }
    if (data.storageKey === "mnn_irodori_a1_v1" || data.app === "Irodori A1") {
      throw new Error("File ini adalah backup Irodori A1, bukan Minna no Nihongo N5.");
    }
    const imp = _isPlainObj(data.profile) ? data.profile : data;
    if (!_isPlainObj(imp) || !_isPlainObj(imp.chapters)) {
      throw new Error("Format backup N5 tidak valid: data chapters tidak ditemukan.");
    }
    const rawK = _isPlainObj(imp.kotoba) ? imp.kotoba : {};
    const rawSeen = _isPlainObj(rawK.seenCounts) ? rawK.seenCounts : {};
    const rawM = _isPlainObj(imp.mensetsu) ? imp.mensetsu : {};
    const rawKP = _isPlainObj(imp.kanaProgress) ? imp.kanaProgress : {};

    return {
      chapters: sanitizeScoreMap(imp.chapters),
      kana: sanitizeScoreMap(imp.kana),
      refs: sanitizeScoreMap(imp.refs),
      kotoba: {
        masteredIds: sanitizeStringArray(rawK.masteredIds),
        reviewIds: sanitizeStringArray(rawK.reviewIds),
        bestStreak: _toNonNegInt(rawK.bestStreak),
        totalPlayed: _toNonNegInt(rawK.totalPlayed),
        chapterScores: sanitizeScoreMap(rawK.chapterScores),
        wrongIdsByScope: sanitizeStringArrayMap(rawK.wrongIdsByScope),
        seenCounts: {
          quiz: sanitizeCountMap(rawSeen.quiz),
          recall: sanitizeCountMap(rawSeen.recall),
          final: sanitizeCountMap(rawSeen.final)
        },
        recallMasteredIds: sanitizeStringArray(rawK.recallMasteredIds),
        recallChapterScores: sanitizeScoreMap(rawK.recallChapterScores),
        recallBestStreak: _toNonNegInt(rawK.recallBestStreak),
        recallTotalClean: _toNonNegInt(rawK.recallTotalClean)
      },
      finalExam: sanitizeScoreEntry(imp.finalExam),
      wrongBank: sanitizeStringArrayMap(imp.wrongBank),
      seenBankIds: sanitizeStringArrayMap(imp.seenBankIds),
      seenBankCounts: sanitizeCountMap(imp.seenBankCounts),
      history: sanitizeHistoryList(imp.history),
      kaiwa: sanitizeGenericNestedScoreMap(imp.kaiwa),
      choukai: sanitizeGenericNestedScoreMap(imp.choukai),
      dokkai: sanitizeGenericNestedScoreMap(imp.dokkai),
      jftHistory: Array.isArray(imp.jftHistory)
        ? imp.jftHistory.filter(_isPlainObj).slice(0, 100).map((e) => ({
            ts: typeof e.ts === "string" ? e.ts.slice(0, 64) : "",
            packId: typeof e.packId === "string" ? e.packId.slice(0, 48) : "",
            score: _toNonNegInt(e.score, 250),
            totalScore: _toNonNegInt(e.totalScore, 250),
            correct: _toNonNegInt(e.correct),
            total: _toNonNegInt(e.total),
            passed: Boolean(e.passed)
          }))
        : [],
      jftSeenCounts: sanitizeCountMap(imp.jftSeenCounts),
      finalSeenCounts: sanitizeCountMap(imp.finalSeenCounts),
      mensetsu: {
        practicedIds: sanitizeStringArray(rawM.practicedIds),
        quizBest: sanitizeScoreEntry(rawM.quizBest)
      },
      kanaProgress: {
        writtenKana: sanitizeCountMap(rawKP.writtenKana),
        writtenKanji: sanitizeCountMap(rawKP.writtenKanji),
        kanjiRead: _isPlainObj(rawKP.kanjiRead)
          ? Object.keys(rawKP.kanjiRead).reduce((acc, ch) => {
              const e = rawKP.kanjiRead[ch];
              if (_isPlainObj(e)) {
                acc[ch] = {
                  attempts: _toNonNegInt(e.attempts),
                  correct: _toNonNegInt(e.correct),
                  streak: _toNonNegInt(e.streak),
                  mastered: Boolean(e.mastered)
                };
              }
              return acc;
            }, {})
          : {},
        townPos: sanitizeScoreMap(rawKP.townPos),
        readingDone: sanitizeStringArrayMap(rawKP.readingDone)
      },
      userMode: (imp.userMode === "perbaikan" || imp.userMode === "teman") ? imp.userMode : null
    };
  }

  function sanitizeKotobaSearchDir(dir) {
    return dir === "jp-id" || dir === "id-jp" ? dir : "all";
  }

  function _scoreTextMatch(target, q, isCompact) {
    if (!target || !q) return 0;
    if (target === q) return 1;
    if (target.startsWith(q)) return 2;
    if (!isCompact) {
      const words = target.split(/[\s,;/()（）・「」『』、。.!！?？\-]+/);
      for (let i = 0; i < words.length; i++) {
        if (words[i] && words[i].startsWith(q)) return 2;
      }
    }
    if (target.includes(q)) return 3;
    return 0;
  }

  function searchGlobalKotoba(items, query, opts = {}) {
    const dir = sanitizeKotobaSearchDir(opts && opts.dir);
    const rawQ = String(query || "").trim();
    if (!rawQ) {
      return { query: "", dir, total: 0, results: [], hasMore: false };
    }
    const list = Array.isArray(items) ? items : [];
    const qLow = rawQ.toLowerCase();
    const qCompact = qLow.replace(/[\s'-]+/g, "");
    const qHira = katakanaToHiragana(rawQ).toLowerCase().replace(/\s+/g, "");

    const matched = [];
    for (let idx = 0; idx < list.length; idx++) {
      const item = list[idx];
      if (!item || typeof item !== "object") continue;

      const jpSource = String(item.kanji || item.jp || "");
      const jpPlain = stripFuriganaMarkup(jpSource).toLowerCase();
      const jpPlainAlt = item.jp ? stripFuriganaMarkup(String(item.jp)).toLowerCase() : "";
      const kanaRaw = String(
        item.kana
        || (jpSource ? extractFuriganaReading(jpSource) : "")
        || stripFuriganaMarkup(String(item.jp || ""))
        || ""
      );
      const kanaLow = kanaRaw.toLowerCase();
      const kanaHira = katakanaToHiragana(kanaRaw).toLowerCase().replace(/\s+/g, "");
      const jpHira = jpSource ? katakanaToHiragana(stripFuriganaMarkup(jpSource)).toLowerCase().replace(/\s+/g, "") : "";
      const romajiLow = String(item.romaji || "").toLowerCase().trim();
      const romajiCompact = romajiLow.replace(/[\s'-]+/g, "");
      const artiRaw = item.arti != null
        ? String(item.arti)
        : (item.meaning != null
          ? String(item.meaning)
          : (item.jp != null ? String(item.id || "") : ""));
      const artiLow = artiRaw.toLowerCase();

      let jpScore = 0;
      if (dir === "all" || dir === "jp-id") {
        const scores = [
          _scoreTextMatch(jpPlain, qLow, false),
          jpPlainAlt ? _scoreTextMatch(jpPlainAlt, qLow, false) : 0,
          _scoreTextMatch(kanaLow, qLow, false),
          _scoreTextMatch(kanaHira, qHira, true),
          jpHira ? _scoreTextMatch(jpHira, qHira, true) : 0,
          _scoreTextMatch(romajiLow, qLow, false),
          qCompact ? _scoreTextMatch(romajiCompact, qCompact, true) : 0
        ];
        for (let s = 0; s < scores.length; s++) {
          if (scores[s] > 0 && (jpScore === 0 || scores[s] < jpScore)) jpScore = scores[s];
        }
      }

      let idScore = 0;
      if (dir === "all" || dir === "id-jp") {
        idScore = _scoreTextMatch(artiLow, qLow, false);
      }

      let best = 0;
      if (dir === "jp-id") best = jpScore;
      else if (dir === "id-jp") best = idScore;
      else best = jpScore && idScore ? Math.min(jpScore, idScore) : (jpScore || idScore);

      if (best > 0) {
        matched.push({
          item,
          rank: best,
          bab: Number(item.bab || item.babNum) || 0,
          idx
        });
      }
    }

    matched.sort((a, b) => (a.rank - b.rank) || (a.bab - b.bab) || (a.idx - b.idx));
    const total = matched.length;
    const rawLimit = opts ? opts.limit : undefined;
    const limit = rawLimit === 0 || rawLimit === "all"
      ? total
      : (Number.isFinite(Number(rawLimit)) && Number(rawLimit) > 0 ? Math.floor(Number(rawLimit)) : 20);
    const sliced = matched.slice(0, limit).map((m) => m.item);
    return {
      query: rawQ,
      dir,
      total,
      results: sliced,
      hasMore: total > sliced.length
    };
  }

  root.MNN_SHARED = {
    ASSET_VERSION,
    FURIGANA_PAIR_RE,
    N5_AUDIO_STARTUP_WATCHDOG_MS,
    filterJapaneseVoices,
    assessN5AudioSupport,
    calcN5SpeechSafetyTimeoutMs,
    getSkillSessions,
    recordSkillSessionScore,
    summarizeSkillBabProgress,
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
    normalizeKotobaMeaning,
    getAcceptedKotobaMeanings,
    getKotobaMeaningRoots,
    levenshteinDistance,
    isKotobaMeaningMatch,
    romajiToKana,
    convertMixedRomajiToKana,
    convertLiveRomajiInput,
    katakanaToHiragana,
    normalizeKanaCompare,
    isKotobaRecallAnswerCorrect,
    buildKotobaHintState,
    splitKotobaKanaUnits,
    buildKotobaKanaBlocks,
    sanitizeKotobaRecallDir,
    pickKotobaRecallDir,
    createKotobaRetryRecord,
    evaluateKotobaAttempt,
    shouldShowKotobaPromptEmoji,
    shouldShowKotobaQuizKanji,
    numberToJapanese,
    DATE_READINGS,
    normalizeKanaTownRomaji,
    getAcceptedKanaRomaji,
    isKanaTownRomajiMatch,
    isKanaTownInputMatch,
    evaluateMasteryRetry,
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
    extractKanjiAcceptedReadings,
    isN5KanjiQuizInputCorrect,
    buildN5KanjiQuizDeck,
    formatExamDurationLabel,
    buildCoreKanjiWritePlaylist,
    filterN5KanjiQuizPool,
    sanitizeScoreEntry,
    sanitizeScoreMap,
    sanitizeHistoryList,
    validateAndSanitizeN5Import,
    sanitizeKotobaSearchDir,
    searchGlobalKotoba
  };
  if (typeof module !== "undefined" && module.exports) {
    module.exports = root.MNN_SHARED;
  }
})(typeof window !== "undefined" ? window : globalThis);
