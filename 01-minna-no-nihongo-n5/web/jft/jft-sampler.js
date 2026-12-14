/* JFT-Basic N5 Tryout — Adapter & Sampler 4 Seksi (51 Soal) dari Pool Eksisting N5 (Sesi B)
 * 100% reuse aset N5 (Bank 2.125, Kotoba 1.174, Kanji 110, Kaiwa Kasual 60 + Buku 50, Choukai 300, Dokkai 300).
 * Mendukung mode deterministic seeded (TO 1/2/3) dan Acak Pintar (prioritas jarang keluar via seenCounts).
 */
(function (root) {
  "use strict";

  const shared = (root && root.MNN_SHARED) || (typeof require === "function" ? require("../shared-core.js") : null);

  function createSeededRng(seed) {
    let a = (Number(seed) >>> 0) || 1;
    return function () {
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function shuffleWithRng(list, rng) {
    const arr = Array.isArray(list) ? list.slice() : [];
    const rand = typeof rng === "function" ? rng : Math.random;
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  function orderPoolForMode(items, { mode = "seeded", seenCounts = {}, rng = Math.random, preferSessions = null } = {}) {
    const arr = Array.isArray(items) ? items.slice() : [];
    const counts = seenCounts && typeof seenCounts === "object" ? seenCounts : {};
    const prefOrder = Array.isArray(preferSessions) ? preferSessions : null;
    const sessionRank = (it) => {
      if (!prefOrder) return 0;
      const idx = prefOrder.indexOf(Number(it && it.sessionNo) || 1);
      return idx === -1 ? prefOrder.length : idx;
    };

    if (mode === "rare") {
      const buckets = new Map();
      arr.forEach((it) => {
        const c = Math.max(0, Math.floor(Number(it && counts[it.sourceId]) || 0));
        if (!buckets.has(c)) buckets.set(c, []);
        buckets.get(c).push(it);
      });
      const out = [];
      [...buckets.keys()].sort((a, b) => a - b).forEach((c) => {
        const tier = buckets.get(c);
        if (prefOrder) {
          const subBuckets = new Map();
          tier.forEach((it) => {
            const r = sessionRank(it);
            if (!subBuckets.has(r)) subBuckets.set(r, []);
            subBuckets.get(r).push(it);
          });
          [...subBuckets.keys()].sort((a, b) => a - b).forEach((r) => {
            shuffleWithRng(subBuckets.get(r), rng).forEach((it) => out.push(it));
          });
        } else {
          shuffleWithRng(tier, rng).forEach((it) => out.push(it));
        }
      });
      return out;
    }

    if (prefOrder) {
      const subBuckets = new Map();
      arr.forEach((it) => {
        const r = sessionRank(it);
        if (!subBuckets.has(r)) subBuckets.set(r, []);
        subBuckets.get(r).push(it);
      });
      const out = [];
      [...subBuckets.keys()].sort((a, b) => a - b).forEach((r) => {
        shuffleWithRng(subBuckets.get(r), rng).forEach((it) => out.push(it));
      });
      return out;
    }

    return shuffleWithRng(arr, rng);
  }

  function shuffleNormalizedOptions(question, rng) {
    if (!question || !Array.isArray(question.options) || question.options.length !== 4) return question;
    const explains = Array.isArray(question.optionExplains) && question.optionExplains.length === 4
      ? question.optionExplains
      : ["", "", "", ""];
    const tagged = question.options.map((opt, idx) => ({
      opt,
      exp: explains[idx],
      isCorrect: idx === question.answer
    }));
    const mixed = shuffleWithRng(tagged, rng);
    return {
      ...question,
      options: mixed.map((x) => x.opt),
      optionExplains: mixed.map((x) => x.exp),
      answer: mixed.findIndex((x) => x.isCorrect)
    };
  }

  function stripFurigana(str) {
    if (shared && typeof shared.stripFuriganaMarkup === "function") return shared.stripFuriganaMarkup(str);
    return String(str || "").replace(/([0-9０-９,]*[\u4e00-\u9faf々ヶ]+)\[([\u3040-\u309f\u30a0-\u30ffー・]+)\]/g, "$1");
  }

  function extractWordKanaReading(jpWithFurigana) {
    return String(jpWithFurigana || "")
      .replace(/([0-9０-９,]*[\u4e00-\u9faf々ヶ]+)\[([\u3040-\u309f\u30a0-\u30ffー・]+)\]/g, "$2")
      .replace(/[・\s]/g, "")
      .trim();
  }

  function toRomaji(str) {
    if (shared && typeof shared.jpFuriganaToRomaji === "function") return shared.jpFuriganaToRomaji(str);
    return "";
  }

  function shouldShowKotobaKanji(card) {
    if (shared && typeof shared.shouldShowKotobaQuizKanji === "function") return shared.shouldShowKotobaQuizKanji(card);
    const k = card && card.kanji ? String(card.kanji).trim() : "";
    return Boolean(k && !/[0-9０-９]/.test(k));
  }

  function isEd2Kotoba(card) {
    if (!card || !card.id || !card.kana || !card.arti) return false;
    return !Array.isArray(card.ed) || card.ed.includes(2);
  }

  function normalizeBankOption(opt) {
    if (opt && typeof opt === "object") {
      return {
        text: String(opt.jp || opt.text || "").trim(),
        romaji: String(opt.romaji || "").trim(),
        idText: String(opt.id || opt.idText || "").trim()
      };
    }
    return { text: String(opt || "").trim(), romaji: "", idText: "" };
  }

  function isDialogLikeQuestion(q) {
    const hay = `${q && q.prompt ? q.prompt : ""} ${q && q.badge ? q.badge : ""}`;
    return /A\s*[：:]|「.*」.*「|会話|応答|Percakapan|Dialog|Salam|Minta Tolong|Izin/i.test(hay);
  }

  function buildKanjiSection1Candidates(kanjiDeck, rng) {
    const deck = Array.isArray(kanjiDeck) ? kanjiDeck : [];
    const readingPool = [];
    deck.forEach((k) => {
      (k && k.examples ? k.examples : []).forEach((ex) => {
        const read = extractWordKanaReading(ex && ex.jp);
        if (read && !readingPool.some((x) => x.read === read)) {
          readingPool.push({
            read,
            romaji: ex.romaji || toRomaji(ex.jp),
            arti: ex.arti || k.arti || "",
            bare: stripFurigana(ex.jp)
          });
        }
      });
    });

    const out = [];
    deck.forEach((k) => {
      const ex = Array.isArray(k && k.examples) ? k.examples[0] : null;
      if (!ex || !ex.jp) return;
      const correctRead = extractWordKanaReading(ex.jp);
      if (!correctRead) return;

      const distractors = shuffleWithRng(
        readingPool.filter((r) => r.read !== correctRead && r.read.length >= Math.max(1, correctRead.length - 2)),
        rng
      ).slice(0, 3);
      if (distractors.length < 3) return;

      const rawOptions = [
        { text: correctRead, romaji: ex.romaji || toRomaji(ex.jp), idText: ex.arti || k.arti || "" },
        ...distractors.map((d) => ({ text: d.read, romaji: d.romaji, idText: d.arti }))
      ];
      if (new Set(rawOptions.map((o) => o.text)).size !== 4) return;

      const optionExplains = [
        `Benar: 「${ex.jp}」 dibaca 「${correctRead}」 (${ex.arti || k.arti}).`,
        ...distractors.map((d) => `Salah: 「${d.read}」 adalah bacaan dari 「${d.bare}」 (${d.arti}).`)
      ];

      const base = {
        sourceId: `kanji_${k.id}`,
        section: 1,
        sectionKey: "script_vocab",
        bab: Number(k.bab) || 1,
        kind: "kanji_read",
        hidePromptFuriganaInExam: true,
        badge: `Seksi 1 · Kanji Bab ${k.bab || "?"}`,
        prompt: `Cara baca yang tepat untuk 「${ex.jp}」 (${ex.arti || k.arti}) adalah...`,
        promptId: `Pilih cara baca hiragana yang tepat untuk kata 「${stripFurigana(ex.jp)}」.`,
        situation: "",
        audioLines: [],
        passageId: null,
        passageTitle: "",
        passage: null,
        options: rawOptions,
        answer: 0,
        quickAnswer: `${ex.jp} dibaca 「${correctRead}」 (${ex.romaji || toRomaji(ex.jp)}) = ${ex.arti || k.arti}.`,
        explain: `Kanji ${k.kanji} pada kata 「${ex.jp}」 dibaca 「${correctRead}」 yang berarti "${ex.arti || k.arti}".`,
        optionExplains
      };
      out.push(shuffleNormalizedOptions(base, rng));
    });
    return out;
  }

  function buildKotobaSection1Candidates(kotobaByBab, rng) {
    const allEd2 = [];
    if (kotobaByBab && typeof kotobaByBab === "object") {
      Object.keys(kotobaByBab).forEach((b) => {
        const list = Array.isArray(kotobaByBab[b]) ? kotobaByBab[b] : [];
        list.forEach((w) => {
          if (isEd2Kotoba(w) && !/[。？?]/.test(w.kana)) allEd2.push(w);
        });
      });
    }

    const byBab = new Map();
    allEd2.forEach((w) => {
      const b = Number(w.bab) || 1;
      if (!byBab.has(b)) byBab.set(b, []);
      byBab.get(b).push(w);
    });

    const out = [];
    allEd2.forEach((card, idx) => {
      const sameBab = byBab.get(Number(card.bab) || 1) || [];
      const seenId = new Set([card.id]);
      const seenArti = new Set([String(card.arti).trim().toLowerCase()]);
      const seenKana = new Set([String(card.kana).trim().toLowerCase()]);
      const dist = [];

      const candidates = [...shuffleWithRng(sameBab, rng), ...shuffleWithRng(allEd2, rng)];
      for (const c of candidates) {
        if (dist.length >= 3) break;
        const a = String(c.arti).trim().toLowerCase();
        const k = String(c.kana).trim().toLowerCase();
        if (seenId.has(c.id) || seenArti.has(a) || seenKana.has(k)) continue;
        seenId.add(c.id);
        seenArti.add(a);
        seenKana.add(k);
        dist.push(c);
      }
      if (dist.length < 3) return;

      const isId2Jp = idx % 2 === 1;
      const showKanji = shouldShowKotobaKanji(card);
      const cardJp = showKanji ? card.kanji : card.kana;

      if (isId2Jp) {
        const rawOptions = [
          { text: `${cardJp}${showKanji && card.kana !== cardJp ? ` (${card.kana})` : ""}`, romaji: card.romaji || "", idText: card.arti },
          ...dist.map((d) => {
            const dk = shouldShowKotobaKanji(d);
            const dj = dk ? d.kanji : d.kana;
            return { text: `${dj}${dk && d.kana !== dj ? ` (${d.kana})` : ""}`, romaji: d.romaji || "", idText: d.arti };
          })
        ];
        if (new Set(rawOptions.map((o) => o.text)).size !== 4) return;
        const base = {
          sourceId: `kotoba_${card.id}`,
          section: 1,
          sectionKey: "script_vocab",
          bab: Number(card.bab) || 1,
          kind: "kotoba_id2jp",
          hidePromptFuriganaInExam: false,
          badge: `Seksi 1 · Kosakata Bab ${card.bab}`,
          prompt: `Bahasa Jepang yang tepat untuk arti "${card.arti}" adalah...`,
          promptId: `Terjemahan Jepang untuk "${card.arti}".`,
          situation: "",
          audioLines: [],
          passageId: null,
          passageTitle: "",
          passage: null,
          options: rawOptions,
          answer: 0,
          quickAnswer: `"${card.arti}" = ${card.kana}${showKanji ? ` (${card.kanji})` : ""} [${card.romaji || ""}].`,
          explain: `Kosakata Bab ${card.bab}: ${card.kana}${showKanji ? ` (${card.kanji})` : ""} berarti "${card.arti}".`,
          optionExplains: [
            `Benar: ${card.kana} berarti "${card.arti}".`,
            ...dist.map((d) => `Salah: ${d.kana} berarti "${d.arti}".`)
          ]
        };
        out.push(shuffleNormalizedOptions(base, rng));
      } else {
        const rawOptions = [
          { text: card.arti, romaji: "", idText: card.kana },
          ...dist.map((d) => ({ text: d.arti, romaji: "", idText: d.kana }))
        ];
        if (new Set(rawOptions.map((o) => o.text)).size !== 4) return;
        const base = {
          sourceId: `kotoba_${card.id}`,
          section: 1,
          sectionKey: "script_vocab",
          bab: Number(card.bab) || 1,
          kind: "kotoba_jp2id",
          hidePromptFuriganaInExam: false,
          badge: `Seksi 1 · Kosakata Bab ${card.bab}`,
          prompt: `Arti kata 「${cardJp}」 adalah...`,
          promptId: `Pilih arti bahasa Indonesia untuk 「${cardJp}」.`,
          situation: "",
          audioLines: [],
          passageId: null,
          passageTitle: "",
          passage: null,
          options: rawOptions,
          answer: 0,
          quickAnswer: `「${cardJp}」 (${card.kana} / ${card.romaji || ""}) berarti "${card.arti}".`,
          explain: `Pada Bab ${card.bab}, 「${card.kana}」${showKanji ? ` (${card.kanji})` : ""} artinya "${card.arti}".`,
          optionExplains: [
            `Benar: 「${cardJp}」 berarti "${card.arti}".`,
            ...dist.map((d) => `Salah: "${d.arti}" adalah arti dari 「${d.kana}」.`)
          ]
        };
        out.push(shuffleNormalizedOptions(base, rng));
      }
    });
    return out;
  }

  function normalizeBankQuestion(q, { section, kind, rng }) {
    if (!q || !q.id || !Array.isArray(q.options) || q.options.length !== 4 || !Number.isInteger(q.answer) || q.answer < 0 || q.answer > 3) {
      return null;
    }
    const opts = q.options.map(normalizeBankOption);
    if (opts.some((o) => !o.text) || new Set(opts.map((o) => o.text)).size !== 4) return null;
    const optionExplains = Array.isArray(q.optionExplains) && q.optionExplains.length === 4 && q.optionExplains.every((x) => typeof x === "string" && x.trim())
      ? q.optionExplains.slice()
      : opts.map((o, idx) => (idx === q.answer ? `Benar: ${o.text}.` : `Salah: bukan "${o.text}".`));
    const base = {
      sourceId: `bank_${q.id}`,
      section,
      sectionKey: section === 1 ? "script_vocab" : "conversation",
      bab: Number(q.bab) || 1,
      kind,
      hidePromptFuriganaInExam: false,
      badge: q.badge || `Seksi ${section} · Bab ${q.bab || "?"}`,
      prompt: String(q.prompt || "").trim(),
      promptId: String(q.sub || "").trim(),
      situation: "",
      audioLines: [],
      passageId: null,
      passageTitle: "",
      passage: null,
      options: opts,
      answer: q.answer,
      quickAnswer: String(q.quickAnswer || q.explain || "").trim(),
      explain: String(q.explain || q.quickAnswer || "").trim(),
      optionExplains
    };
    if (!base.prompt || !base.quickAnswer || !base.explain) return null;
    return shuffleNormalizedOptions(base, rng);
  }

  function normalizeKaiwaQuizQuestion(qz, { sourceId, bab, badge, rng }) {
    if (!qz || !qz.id || !Array.isArray(qz.options) || qz.options.length !== 4 || !Number.isInteger(qz.answer) || qz.answer < 0 || qz.answer > 3) {
      return null;
    }
    const opts = qz.options.map((o) => ({
      text: String((o && o.jp) || o || "").trim(),
      romaji: String((o && o.romaji) || "").trim(),
      idText: ""
    }));
    if (opts.some((o) => !o.text) || new Set(opts.map((o) => o.text)).size !== 4) return null;
    const optionExplains = Array.isArray(qz.optionExplains) && qz.optionExplains.length === 4 && qz.optionExplains.every((x) => typeof x === "string" && x.trim())
      ? qz.optionExplains.slice()
      : opts.map((o, idx) => (idx === qz.answer ? `Benar: ${o.text}.` : `Salah: bukan "${o.text}".`));
    const base = {
      sourceId,
      section: 2,
      sectionKey: "conversation",
      bab: Number(bab) || 1,
      kind: "kaiwa_quiz",
      hidePromptFuriganaInExam: false,
      badge,
      prompt: String(qz.prompt || "").trim(),
      promptId: String(qz.promptRomaji || "").trim(),
      situation: "",
      audioLines: [],
      passageId: null,
      passageTitle: "",
      passage: null,
      options: opts,
      answer: qz.answer,
      quickAnswer: String(qz.quickAnswer || qz.explain || "").trim(),
      explain: String(qz.explain || qz.quickAnswer || "").trim(),
      optionExplains
    };
    if (!base.prompt || !base.quickAnswer || !base.explain) return null;
    return shuffleNormalizedOptions(base, rng);
  }

  function buildChoukaiSection3Candidates(choukaiByBab, rng) {
    const out = [];
    const getSessions = shared && typeof shared.getSkillSessions === "function" ? shared.getSkillSessions : null;
    if (!choukaiByBab || typeof choukaiByBab !== "object") return out;

    for (let b = 1; b <= 25; b++) {
      const entry = choukaiByBab[String(b)] || choukaiByBab[b];
      if (!entry) continue;
      const sessions = getSessions ? getSessions(entry) : [{ session: 1, label: "Dasar Buku", questions: entry.questions || [] }];
      sessions.forEach((ses) => {
        (ses.questions || []).forEach((q) => {
          if (!q || !q.id || !Array.isArray(q.audioLines) || q.audioLines.length === 0) return;
          if (!Array.isArray(q.options) || q.options.length !== 4 || !Number.isInteger(q.answer)) return;
          const optsId = Array.isArray(q.optionsId) ? q.optionsId : [];
          const opts = q.options.map((text, idx) => ({
            text: String(text || "").trim(),
            romaji: (Array.isArray(q.optionsRomaji) && q.optionsRomaji[idx]) || toRomaji(text),
            idText: String(optsId[idx] || "").trim()
          }));
          if (opts.some((o) => !o.text) || new Set(opts.map((o) => o.text)).size !== 4) return;
          const base = {
            sourceId: `cho_${q.id}`,
            section: 3,
            sectionKey: "listening",
            bab: b,
            sessionNo: ses.session,
            kind: "listening",
            hidePromptFuriganaInExam: true,
            badge: `Seksi 3 · Choukai Bab ${b} Sesi ${ses.session}`,
            prompt: String(q.prompt || "").trim(),
            promptId: String(q.promptId || "").trim(),
            situation: String(q.situation || "").trim(),
            audioLines: q.audioLines.map((l) => ({ ...l })),
            passageId: null,
            passageTitle: "",
            passage: null,
            options: opts,
            answer: q.answer,
            quickAnswer: String(q.quickAnswer || q.explain || "").trim(),
            explain: String(q.explain || q.quickAnswer || "").trim(),
            optionExplains: Array.isArray(q.optionExplains) ? q.optionExplains.slice() : ["", "", "", ""]
          };
          out.push(shuffleNormalizedOptions(base, rng));
        });
      });
    }
    return out;
  }

  function buildDokkaiSection4Passages(dokkaiByBab, rng) {
    const out = [];
    const getSessions = shared && typeof shared.getSkillSessions === "function" ? shared.getSkillSessions : null;
    if (!dokkaiByBab || typeof dokkaiByBab !== "object") return out;

    for (let b = 1; b <= 25; b++) {
      const entry = dokkaiByBab[String(b)] || dokkaiByBab[b];
      if (!entry) continue;
      const sessions = getSessions ? getSessions(entry) : [{
        session: 1,
        label: "Dasar Buku",
        title: entry.title,
        grammarFocus: entry.grammarFocus,
        passage: entry.passage,
        questions: entry.questions || []
      }];
      sessions.forEach((ses) => {
        const passage = Array.isArray(ses.passage) ? ses.passage : [];
        const qs = Array.isArray(ses.questions) ? ses.questions : [];
        if (passage.length < 6 || qs.length !== 4) return;
        const pid = `dok_b${b}_s${ses.session}`;
        const normalizedQs = [];
        for (const q of qs) {
          if (!q || !q.id || !Array.isArray(q.options) || q.options.length !== 4 || !Number.isInteger(q.answer)) return;
          const optsId = Array.isArray(q.optionsId) ? q.optionsId : [];
          const opts = q.options.map((text, idx) => ({
            text: String(text || "").trim(),
            romaji: toRomaji(text),
            idText: String(optsId[idx] || "").trim()
          }));
          if (opts.some((o) => !o.text) || new Set(opts.map((o) => o.text)).size !== 4) return;
          const base = {
            sourceId: `dok_${q.id}`,
            section: 4,
            sectionKey: "reading",
            bab: b,
            sessionNo: ses.session,
            kind: "reading",
            hidePromptFuriganaInExam: false,
            badge: `Seksi 4 · Dokkai Bab ${b} Sesi ${ses.session}`,
            prompt: String(q.prompt || "").trim(),
            promptId: String(q.promptId || "").trim(),
            situation: "",
            audioLines: [],
            passageId: pid,
            passageTitle: String(ses.title || entry.title || `Bacaan Bab ${b}`).trim(),
            passage: passage.map((l) => ({ jp: l.jp, id: l.id })),
            options: opts,
            answer: q.answer,
            quickAnswer: String(q.quickAnswer || q.explain || "").trim(),
            explain: String(q.explain || q.quickAnswer || "").trim(),
            optionExplains: Array.isArray(q.optionExplains) ? q.optionExplains.slice() : ["", "", "", ""]
          };
          normalizedQs.push(shuffleNormalizedOptions(base, rng));
        }
        if (normalizedQs.length === 4) {
          out.push({
            sourceId: pid,
            bab: b,
            sessionNo: ses.session,
            passageId: pid,
            title: String(ses.title || entry.title || `Bacaan Bab ${b}`).trim(),
            questions: normalizedQs
          });
        }
      });
    }
    return out;
  }

  function pickUniqueItems(orderedCandidates, targetCount, usedSourceIds) {
    const picked = [];
    for (const item of orderedCandidates) {
      if (picked.length >= targetCount) break;
      if (!item || !item.sourceId || usedSourceIds.has(item.sourceId)) continue;
      usedSourceIds.add(item.sourceId);
      picked.push(item);
    }
    return picked;
  }

  function validateAssembledJftPack(pack) {
    const errors = [];
    if (!pack || !Array.isArray(pack.questions)) {
      return { valid: false, errors: ["Pack tidak memiliki array questions."], sectionCounts: {}, total: 0 };
    }
    const sectionCounts = { 1: 0, 2: 0, 3: 0, 4: 0 };
    const seenUids = new Set();
    const seenSources = new Set();
    const passageCounts = new Map();

    pack.questions.forEach((q, idx) => {
      const label = `Soal #${idx + 1} (${q && q.sourceId})`;
      if (!q || typeof q !== "object") {
        errors.push(`${label}: bukan objek`);
        return;
      }
      if (![1, 2, 3, 4].includes(q.section)) errors.push(`${label}: section tidak valid (${q.section})`);
      else sectionCounts[q.section] += 1;

      if (!q.uid || seenUids.has(q.uid)) errors.push(`${label}: uid kosong/duplikat`);
      else seenUids.add(q.uid);

      if (!q.sourceId || seenSources.has(q.sourceId)) errors.push(`${label}: sourceId kosong/duplikat`);
      else seenSources.add(q.sourceId);

      if (!q.prompt || !String(q.prompt).trim()) errors.push(`${label}: prompt kosong`);
      if (!Array.isArray(q.options) || q.options.length !== 4 || q.options.some((o) => !o || !o.text)) {
        errors.push(`${label}: options harus 4 item non-kosong`);
      } else if (new Set(q.options.map((o) => o.text)).size !== 4) {
        errors.push(`${label}: teks options harus unik`);
      }
      if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer > 3) {
        errors.push(`${label}: answer di luar 0..3`);
      }
      if (!q.quickAnswer || !q.explain) errors.push(`${label}: quickAnswer/explain kosong`);
      if (!Array.isArray(q.optionExplains) || q.optionExplains.length !== 4 || q.optionExplains.some((x) => !x || !String(x).trim())) {
        errors.push(`${label}: optionExplains harus 4 string`);
      }
      if (q.section === 3) {
        if (!Array.isArray(q.audioLines) || q.audioLines.length === 0) errors.push(`${label}: audioLines kosong`);
        if (q.hidePromptFuriganaInExam !== true) errors.push(`${label}: Seksi 3 wajib hidePromptFuriganaInExam=true`);
      }
      if (q.section === 4) {
        if (!q.passageId || !Array.isArray(q.passage) || q.passage.length < 6) {
          errors.push(`${label}: passage Dokkai tidak lengkap`);
        } else {
          passageCounts.set(q.passageId, (passageCounts.get(q.passageId) || 0) + 1);
        }
      }
    });

    if (pack.questions.length !== 51) errors.push(`Total soal ${pack.questions.length}, wajib 51.`);
    if (sectionCounts[1] !== 15) errors.push(`Seksi 1 berjumlah ${sectionCounts[1]}, wajib 15.`);
    if (sectionCounts[2] !== 12) errors.push(`Seksi 2 berjumlah ${sectionCounts[2]}, wajib 12.`);
    if (sectionCounts[3] !== 12) errors.push(`Seksi 3 berjumlah ${sectionCounts[3]}, wajib 12.`);
    if (sectionCounts[4] !== 12) errors.push(`Seksi 4 berjumlah ${sectionCounts[4]}, wajib 12.`);
    if (passageCounts.size !== 3 || [...passageCounts.values()].some((c) => c !== 4)) {
      errors.push(`Seksi 4 harus terdiri dari 3 bacaan utuh × 4 soal.`);
    }

    return {
      valid: errors.length === 0,
      errors,
      sectionCounts,
      passageCount: passageCounts.size,
      total: pack.questions.length
    };
  }

  function assembleJftPack(preset, pools, opts = {}) {
    const packPreset = preset && typeof preset === "object" ? preset : { id: "pack_1", title: "Paket TO 1", mode: "seeded", seed: 101 };
    const mode = packPreset.mode === "rare" ? "rare" : "seeded";
    const rng = mode === "seeded" ? createSeededRng(packPreset.seed || 101) : Math.random;
    const seenCounts = opts.seenCounts && typeof opts.seenCounts === "object" ? opts.seenCounts : {};
    const data = pools || {};
    const usedSourceIds = new Set();

    const preferSessions = packPreset.id === "pack_2"
      ? [2, 3, 1]
      : packPreset.id === "pack_3"
      ? [3, 2, 1]
      : mode === "rare"
      ? [2, 3, 1]
      : [1, 2, 3];

    // --- SEKSI 1 (15): 4 Kanji + 4 Kotoba + 7 Bank Non-Dialog ---
    const kanjiPool = orderPoolForMode(buildKanjiSection1Candidates(data.kanjiDeck, rng), { mode, seenCounts, rng });
    const kotobaPool = orderPoolForMode(buildKotobaSection1Candidates(data.kotobaByBab, rng), { mode, seenCounts, rng });
    const bankAll = [];
    if (data.bankByBab && typeof data.bankByBab === "object") {
      Object.keys(data.bankByBab).sort((a, b) => Number(a) - Number(b)).forEach((b) => {
        (Array.isArray(data.bankByBab[b]) ? data.bankByBab[b] : []).forEach((q) => bankAll.push(q));
      });
    }
    const bankNonDialog = [];
    const bankDialog = [];
    bankAll.forEach((q) => {
      if (isDialogLikeQuestion(q)) {
        const normD = normalizeBankQuestion(q, { section: 2, kind: "bank_dialog", rng });
        if (normD) bankDialog.push(normD);
      } else {
        const normS1 = normalizeBankQuestion(q, { section: 1, kind: "bank_vocab", rng });
        if (normS1) bankNonDialog.push(normS1);
      }
    });

    const sec1Kanji = pickUniqueItems(kanjiPool, 4, usedSourceIds);
    const sec1Kotoba = pickUniqueItems(kotobaPool, 4, usedSourceIds);
    const sec1Bank = pickUniqueItems(orderPoolForMode(bankNonDialog, { mode, seenCounts, rng }), 15 - sec1Kanji.length - sec1Kotoba.length, usedSourceIds);
    let sec1 = [...sec1Kanji, ...sec1Kotoba, ...sec1Bank];
    if (sec1.length < 15) {
      sec1 = [...sec1, ...pickUniqueItems([...kanjiPool, ...kotobaPool, ...bankNonDialog], 15 - sec1.length, usedSourceIds)];
    }

    // --- SEKSI 2 (12): 5 Kaiwa Kasual + 3 Kaiwa Buku + 4 Bank Dialog ---
    const casualRaw = [];
    (Array.isArray(data.kaiwaCasual) ? data.kaiwaCasual : []).forEach((sc) => {
      (Array.isArray(sc && sc.quiz) ? sc.quiz : []).forEach((qz) => {
        const n = normalizeKaiwaQuizQuestion(qz, {
          sourceId: `kcas_${qz.id}`,
          bab: sc.no || 1,
          badge: `Seksi 2 · Kasual #${sc.no || "?"} (${sc.category || "Harian"})`,
          rng
        });
        if (n) casualRaw.push(n);
      });
    });

    const bookRaw = [];
    if (data.kaiwaBookQuiz && typeof data.kaiwaBookQuiz === "object") {
      Object.keys(data.kaiwaBookQuiz).forEach((b) => {
        (Array.isArray(data.kaiwaBookQuiz[b]) ? data.kaiwaBookQuiz[b] : []).forEach((qz) => {
          const n = normalizeKaiwaQuizQuestion(qz, {
            sourceId: `kbook_${qz.id}`,
            bab: Number(b) || 1,
            badge: `Seksi 2 · Kaiwa Bab ${b}`,
            rng
          });
          if (n) bookRaw.push(n);
        });
      });
    }

    const sec2Casual = pickUniqueItems(orderPoolForMode(casualRaw, { mode, seenCounts, rng }), 5, usedSourceIds);
    const sec2Book = pickUniqueItems(orderPoolForMode(bookRaw, { mode, seenCounts, rng }), 3, usedSourceIds);
    const sec2Dialog = pickUniqueItems(orderPoolForMode(bankDialog, { mode, seenCounts, rng }), 12 - sec2Casual.length - sec2Book.length, usedSourceIds);
    let sec2 = [...sec2Casual, ...sec2Book, ...sec2Dialog];
    if (sec2.length < 12) {
      sec2 = [...sec2, ...pickUniqueItems([...casualRaw, ...bookRaw, ...bankDialog], 12 - sec2.length, usedSourceIds)];
    }

    // --- SEKSI 3 (12): 12 Choukai dari 300 Soal (prefer lintas bab) ---
    const choukaiOrdered = orderPoolForMode(buildChoukaiSection3Candidates(data.choukaiByBab, rng), {
      mode,
      seenCounts,
      rng,
      preferSessions
    });
    const sec3 = [];
    const seenChoukaiBabs = new Set();
    for (const q of choukaiOrdered) {
      if (sec3.length >= 12) break;
      if (usedSourceIds.has(q.sourceId) || seenChoukaiBabs.has(q.bab)) continue;
      seenChoukaiBabs.add(q.bab);
      usedSourceIds.add(q.sourceId);
      sec3.push(q);
    }
    if (sec3.length < 12) {
      sec3.push(...pickUniqueItems(choukaiOrdered, 12 - sec3.length, usedSourceIds));
    }

    // --- SEKSI 4 (12): 3 Bacaan Utuh Dokkai (lintas rentang Bab 1-8, 9-17, 18-25) × 4 Soal ---
    const passagePool = buildDokkaiSection4Passages(data.dokkaiByBab, rng).map((p) => {
      const avgSeen = p.questions.reduce((acc, q) => acc + Math.max(0, Number(seenCounts[q.sourceId]) || 0), 0) / 4;
      return { ...p, sourceId: p.passageId, avgSeen };
    });

    let orderedPassages;
    if (mode === "rare") {
      const buckets = new Map();
      passagePool.forEach((p) => {
        const key = Math.round(p.avgSeen * 4);
        if (!buckets.has(key)) buckets.set(key, []);
        buckets.get(key).push(p);
      });
      orderedPassages = [];
      [...buckets.keys()].sort((a, b) => a - b).forEach((k) => {
        orderPoolForMode(buckets.get(k), { mode: "seeded", rng, preferSessions }).forEach((p) => orderedPassages.push(p));
      });
    } else {
      orderedPassages = orderPoolForMode(passagePool, { mode: "seeded", rng, preferSessions });
    }

    const pickedPassages = [];
    const pickedDokkaiBabs = new Set();
    const bands = [
      (b) => b >= 1 && b <= 8,
      (b) => b >= 9 && b <= 17,
      (b) => b >= 18 && b <= 25
    ];
    bands.forEach((inBand) => {
      if (pickedPassages.length >= 3) return;
      const cand = orderedPassages.find((p) => inBand(p.bab) && !pickedDokkaiBabs.has(p.bab) && p.questions.every((q) => !usedSourceIds.has(q.sourceId)));
      if (cand) {
        pickedDokkaiBabs.add(cand.bab);
        cand.questions.forEach((q) => usedSourceIds.add(q.sourceId));
        pickedPassages.push(cand);
      }
    });
    for (const p of orderedPassages) {
      if (pickedPassages.length >= 3) break;
      if (pickedDokkaiBabs.has(p.bab) || p.questions.some((q) => usedSourceIds.has(q.sourceId))) continue;
      pickedDokkaiBabs.add(p.bab);
      p.questions.forEach((q) => usedSourceIds.add(q.sourceId));
      pickedPassages.push(p);
    }
    const sec4 = pickedPassages.flatMap((p) => p.questions);

    const combined = [...sec1, ...sec2, ...sec3, ...sec4].map((q, idx) => ({
      ...q,
      uid: `jft_${packPreset.id}_${idx + 1}`,
      number: idx + 1
    }));

    const pack = {
      presetId: packPreset.id,
      title: packPreset.title,
      mode,
      seed: packPreset.seed || null,
      assembledAt: Date.now(),
      questions: combined,
      summary: {
        total: combined.length,
        sections: {
          1: sec1.length,
          2: sec2.length,
          3: sec3.length,
          4: sec4.length
        },
        readingPassages: pickedPassages.length
      }
    };
    pack.validation = validateAssembledJftPack(pack);
    return pack;
  }

  const API = {
    createSeededRng,
    shuffleWithRng,
    orderPoolForMode,
    shuffleNormalizedOptions,
    assembleJftPack,
    validateAssembledJftPack
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = API;
  }
  if (root) {
    root.MNN_JFT_SAMPLER = API;
  }
})(typeof window !== "undefined" ? window : globalThis);
