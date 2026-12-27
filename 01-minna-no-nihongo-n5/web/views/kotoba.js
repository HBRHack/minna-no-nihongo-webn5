/**
 * Modul View Kotoba N5 (Zero-Build Native ES Module)
 * Diekstrak dari web/app.js (Fase 2):
 * - Flashcard flip & grid per bab / lintas bab
 * - Pencarian global & filter arah (Semua / JP -> ID / ID -> JP)
 * - Kuis Pilihan Ganda, Recall Ketik (custom & loop jarang keluar), & Kuis Akhir Kotoba
 *
 * Pola arsitektur: Context Injection (0 circular import ke app.js).
 */
export function createKotobaView(ctx) {
  const {
    esc,
    shuffleCopy,
    ensureExtendedProfileFields,
    recordProfileHistory,
    sanitizeKotobaPoolFilter,
    filterKotobaPool,
    isKotobaEd2,
    isKotobaArchiveEd1,
    orderKotobaEd2First,
    kotobaEditionBadgeHtml,
    clampKotobaQuizCount,
    sanitizeKotobaRecallCount,
    orderKotobaLeastSeen,
    summarizeSeenCounts,
    summarizeKotobaSeen,
    buildRepeatNotice,
    buildKotobaMcqOptions,
    isKotobaMcqOptionsValidForCard,
    getKotobaRecallBabStatus,
    summarizeKotobaRecallAchievements,
    sanitizeKotobaBatchSize,
    getAcceptedKotobaForms,
    isKotobaMeaningMatch,
    getAcceptedKotobaMeanings,
    convertLiveRomajiInput,
    isKotobaRecallAnswerCorrect,
    buildKotobaHintState,
    buildKotobaKanaBlocks,
    sanitizeKotobaRecallDir,
    pickKotobaRecallDir,
    createKotobaRetryRecord,
    evaluateKotobaAttempt,
    shouldShowKotobaPromptEmoji,
    shouldShowKotobaQuizKanji,
    queueRequeueItem,
    sanitizeKotobaSearchDir,
    searchGlobalKotoba
  } = window.MNN_SHARED || {};

  const { state } = ctx;
  const { ALL_CHAPTERS, KOTOBA_BY_BAB, getAllKotoba, getAllEd2KotobaByBab, getRecallAchSummary } = ctx.data;
  const { activeProfile, persistProfiles, persistPrefs, ensureProfileKotoba, isMastered } = ctx.storage;
  const { ttsBtnHtml, stopKaiwaPlayback, speakJapanese } = ctx.audio;
  const { syncRoute } = ctx.nav;
  const { updateCheatButtonLabel, renderSidebar } = ctx.ui;

  // ===== KOTOBA FLASHCARD, TES HAFALAN KETIK, & KUIS AKHIR KOTOBA PER BAB (1.174 KATA) =====
  function getKotobaPool(scope, includeEd1 = false) {
    const prof = activeProfile();
    ensureProfileKotoba(prof);
    const all = getAllKotoba();
    const baseAll = includeEd1 ? all : all.filter(isKotobaEd2);
    if (scope === "all") return shuffleCopy(baseAll);
    if (scope === "review") {
      const revSet = new Set(prof.kotoba.reviewIds);
      return shuffleCopy(baseAll.filter((w) => revSet.has(w.id)));
    }
    if (/^\d+-\d+$/.test(scope)) {
      const [a, b] = scope.split("-").map(Number);
      return shuffleCopy(baseAll.filter((w) => w.bab >= a && w.bab <= b));
    }
    const bNum = Number(scope) || 1;
    const babList = (KOTOBA_BY_BAB[bNum] || []).filter((w) => includeEd1 || isKotobaEd2(w));
    return shuffleCopy(babList.length > 0 ? babList : baseAll.slice(0, 40));
  }

  function renderKotobaEmojiHtml(card, cls) {
    if (!card || !card.emoji || state.kotobaEmojiSize === "off") return "";
    const sizeCls = cls || (state.kotobaEmojiSize === "large" ? "fc-emoji fc-emoji-lg" : "fc-emoji fc-emoji-md");
    return `<div class="${sizeCls}" aria-hidden="true">${card.emoji}</div>`;
  }

  function setKotobaEmojiSize(next) {
    if (!["large", "normal", "off"].includes(next)) return;
    if (next !== "off") state.kotobaEmojiLastSize = next;
    state.kotobaEmojiSize = next;
    persistPrefs();
  }

  function toggleKotobaEmojiVisibility() {
    setKotobaEmojiSize(state.kotobaEmojiSize === "off" ? (state.kotobaEmojiLastSize || "large") : "off");
  }

  function getKotobaPromptEmojiHtml(card, qKind) {
    const show = shouldShowKotobaPromptEmoji({
      hasEmoji: Boolean(card && card.emoji),
      emojiSize: state.kotobaEmojiSize,
      mode: state.kotobaMode,
      dir: state.kotobaDir,
      qKind,
      emojiOnId2Jp: state.kotobaQuizEmojiOnId2Jp
    });
    return show ? renderKotobaEmojiHtml(card, "fc-quiz-emoji") : "";
  }

  function getKotobaRecallDirForCard(card) {
    if (card && (card._recallDir === "id2jp" || card._recallDir === "jp2id")) return card._recallDir;
    return sanitizeKotobaRecallDir(state.kotobaRecallDir);
  }

  function isKotobaFinalMode() {
    return state.kotobaMode === "final";
  }

  function getKotobaRecallAcceptedList(card, dir) {
    if (dir === "jp2id") return getAcceptedKotobaMeanings(card);
    return getAcceptedKotobaForms(card);
  }

  function resetKotobaRecallQuestionState() {
    state.kotobaRecallInput = "";
    state.kotobaRecallAnswered = false;
    state.kotobaRecallOk = false;
    state.kotobaRecallHintClicks = 0;
    state.kotobaRecallHintUsed = false;
    state.kotobaRecallCopyLockPending = false;
    state.kotobaRecallCopyLockInput = "";
    state.kotobaRecallCopyLockOk = false;
    state.kotobaRecallBridgeUsed = false;
    state.kotobaRecallBridge = "type";
    state.kotobaBlockForId = "";
    state.kotobaBlockPool = [];
    state.kotobaBlockPicked = [];
  }

  function finalizeKotobaRecallAnswer(correct, opts) {
    if (state.kotobaRecallAnswered) return;
    const card = state.kotobaDeck[state.kotobaIdx];
    if (!card) return;
    const options = opts || {};
    state.kotobaRecallAnswered = true;
    state.kotobaRecallOk = !!correct;
    state.kotobaRecallBridgeUsed = !!options.bridge;
    if (state.kotobaRecallBridgeUsed) state.kotobaRecallHintUsed = false;
    const needsCopyLock = !isKotobaFinalMode()
      && state.kotobaMode === "recall"
      && state.kotobaRecallCopyLock
      && !correct
      && !options.bridge;
    state.kotobaRecallCopyLockPending = needsCopyLock;
    state.kotobaRecallCopyLockInput = "";
    state.kotobaRecallCopyLockOk = false;
    if (state.kotobaAutoAudio && card) speakJapanese(card.kana);
    renderKotobaView();
  }

  function submitKotobaRecallCopy(raw) {
    if (!state.kotobaRecallCopyLockPending) return;
    const card = state.kotobaDeck[state.kotobaIdx];
    if (!card) return;
    const dir = getKotobaRecallDirForCard(card);
    const typed = String(raw || "").trim();
    if (!typed) return;
    const ok = dir === "jp2id" ? isKotobaMeaningMatch(typed, card) : isKotobaRecallAnswerCorrect(typed, card, dir);
    state.kotobaRecallCopyLockInput = typed;
    state.kotobaRecallCopyLockOk = ok;
    if (ok) state.kotobaRecallCopyLockPending = false;
    renderKotobaView();
  }

  function getKotobaRetryRequiredPasses() {
    return state.kotobaMode === "recall" ? 2 : 1;
  }

  function getActiveKotobaQuestionKind() {
    if (state.kotobaMode === "recall") return "recall";
    if (state.kotobaMode === "quiz") return state.kotobaDir === "emoji" ? "emoji" : "mcq";
    if (state.kotobaMode === "final") {
      return state.kotobaFinalKinds[state.kotobaIdx] || "mcq";
    }
    return "flip";
  }

  function getKotobaMcqCardKey(card, idx) {
    return card ? `${Number(idx) || 0}:${card.id}:${card._retry ? 1 : 0}:${card._requeued ? 1 : 0}` : "";
  }

  function prepareKotobaMcqOptions() {
    const card = state.kotobaDeck[state.kotobaIdx];
    if (!card) {
      state.kotobaMcqOptions = [];
      state.kotobaMcqCorrectIdx = 0;
      state.kotobaMcqPicked = null;
      state.kotobaMcqForKey = "";
      return;
    }
    const allowEd1 = state.kotobaMode !== "final" && Boolean(state.showEd1Archive);
    const sameBab = (KOTOBA_BY_BAB[card.bab] || []).filter((w) => w.id !== card.id && (allowEd1 || isKotobaEd2(w)));
    const wider = getAllKotoba().filter((w) => w.id !== card.id && (allowEd1 || isKotobaEd2(w)));
    const built = buildKotobaMcqOptions(card, sameBab, wider, { allowEd1 });
    state.kotobaMcqOptions = built.options;
    state.kotobaMcqCorrectIdx = built.correctIdx;
    state.kotobaMcqPicked = null;
    state.kotobaMcqForKey = getKotobaMcqCardKey(card, state.kotobaIdx);
  }

  function ensureKotobaMcqOptionsForCard(card) {
    if (!card) return;
    const key = getKotobaMcqCardKey(card, state.kotobaIdx);
    if (
      state.kotobaMcqForKey !== key
      || !isKotobaMcqOptionsValidForCard(state.kotobaMcqOptions, state.kotobaMcqCorrectIdx, card)
    ) {
      prepareKotobaMcqOptions();
    }
  }

  function getKotobaRepeatNotice(card, opts) {
    const o = opts || {};
    return buildRepeatNotice({
      isRetry: !!card._retry,
      requeued: !!card._requeued,
      retryReason: card._retryReason,
      targetRetry: !!o.targetRetry,
      sessionRepeat: !!o.sessionRepeat
    });
  }

  function kotobaRepeatNoticeHtml(card, opts) {
    const notice = getKotobaRepeatNotice(card, opts);
    if (!notice) return "";
    return `<span class="zone-pill zone-amber">${esc(notice.label)}</span><span class="kbd-hint">${esc(notice.detail)}</span>`;
  }

  function getActiveKotobaBatchSize(scope) {
    const key = String(scope || state.kotobaScope || "1");
    if (state.kotobaBatchByScope && ["5", "10", "15", "all"].includes(state.kotobaBatchByScope[key])) {
      return state.kotobaBatchByScope[key];
    }
    return sanitizeKotobaBatchSize(state.kotobaBatchSize);
  }

  function sliceKotobaBatch() {
    const pool = state.kotobaFullPool;
    const activeBatch = getActiveKotobaBatchSize(state.kotobaScope);
    if (activeBatch === "all" || state.kotobaIsWrongRetry) {
      return pool;
    }
    const size = Math.max(5, Number(activeBatch) || 5);
    const start = state.kotobaBatchOffset >= pool.length ? 0 : state.kotobaBatchOffset;
    state.kotobaBatchOffset = start;
    return pool.slice(start, start + size);
  }

  function openKotobaFlashcard(scope, mode, customIds, opts) {
    stopKaiwaPlayback();
    const fromHistory = !!(opts && opts.fromHistory);
    const hasCustom = Array.isArray(customIds) && customIds.length > 0;
    const sameTarget = state.view === "kotoba"
      && state.kotobaDeck.length > 0
      && !hasCustom
      && (!scope || String(state.kotobaScope) === String(scope))
      && (!mode || state.kotobaMode === mode);
    state.view = "kotoba";
    state.selectedNum = null;
    if (scope) state.kotobaScope = String(scope);
    if (mode) state.kotobaMode = mode;
    if (fromHistory && sameTarget) {
      updateCheatButtonLabel();
      renderSidebar();
      renderKotobaView();
      return;
    }

    const prof = activeProfile();
    ensureProfileKotoba(prof);
    const activeMasteredSet = new Set(state.kotobaMode === "recall" ? prof.kotoba.recallMasteredIds : prof.kotoba.masteredIds);

    const all = getAllKotoba();
    const allowEd1 = state.kotobaMode !== "final" && Boolean(state.showEd1Archive);
    const reviewSet = new Set(prof.kotoba.reviewIds);
    let pool;
    if (Array.isArray(customIds) && customIds.length > 0) {
      const idSet = new Set(customIds);
      pool = shuffleCopy(all.filter((w) => idSet.has(w.id) && (allowEd1 || isKotobaEd2(w))));
      state.kotobaIsWrongRetry = true;
    } else {
      pool = getKotobaPool(state.kotobaScope, allowEd1);
      if (state.kotobaMode === "final") {
        // Kuis Akhir Kotoba khusus Edisi 2 (Arsip Edisi 1 tidak masuk Tes/Kuis Akhir)
        pool = pool.filter(isKotobaEd2);
      }
      if (state.kotobaScope !== "review" && typeof filterKotobaPool === "function") {
        pool = filterKotobaPool(pool, state.kotobaPoolFilter, activeMasteredSet, reviewSet).filtered;
      }
      state.kotobaIsWrongRetry = false;
    }

    if (state.kotobaMode === "quiz" && state.kotobaDir === "emoji" && !state.kotobaIsWrongRetry) {
      const emojiCards = pool.filter((w) => !!w.emoji);
      if (emojiCards.length >= 4) pool = emojiCards;
    } else if (state.kotobaMode === "recall" && !state.kotobaIsWrongRetry) {
      const recallable = pool.filter((w) => !(/[。？?]/.test(w.kana) && /[～~]/.test(w.kana)));
      if (recallable.length >= 5) pool = recallable;
    }

    if (state.kotobaMode === "flip" && !state.kotobaIsWrongRetry) {
      // Edisi 2 selalu tampil paling atas; Arsip Edisi 1 selalu di paling bawah
      const ed2 = pool.filter(isKotobaEd2);
      const ed1 = pool.filter(isKotobaArchiveEd1);
      pool = [
        ...ed2.filter((w) => !activeMasteredSet.has(w.id)),
        ...ed2.filter((w) => activeMasteredSet.has(w.id)),
        ...ed1.filter((w) => !activeMasteredSet.has(w.id)),
        ...ed1.filter((w) => activeMasteredSet.has(w.id))
      ];
    } else if (!state.kotobaIsWrongRetry) {
      if ((state.kotobaMode === "quiz" || state.kotobaMode === "recall" || state.kotobaMode === "final") && state.kotobaPreferRare) {
        const seenMap = (prof.kotoba.seenCounts && prof.kotoba.seenCounts[state.kotobaMode]) || {};
        pool = orderKotobaLeastSeen(pool, seenMap);
      } else {
        pool = orderKotobaEd2First(pool);
      }
    }

    state.kotobaFullPool = pool;
    state.kotobaBatchOffset = 0;
    state.kotobaFlippedMap = {};
    state.kotobaGridPage = 0;
    state.kotobaGridFilter = "all";
    state.kotobaSearch = "";

    if (state.kotobaMode === "flip") {
      state.kotobaDeck = sliceKotobaBatch();
    } else {
      const maxQ = state.kotobaMode === "recall"
        ? (state.kotobaRecallCount === "all" ? pool.length : sanitizeKotobaRecallCount(state.kotobaRecallCount))
        : clampKotobaQuizCount(state.kotobaQuizCount);
      if (state.kotobaMode !== "recall") state.kotobaQuizCount = maxQ;
      state.kotobaDeck = state.kotobaIsWrongRetry ? pool : pool.slice(0, Math.min(pool.length, maxQ));
    }

    if (state.kotobaMode === "recall") {
      const startWith = Math.random() < 0.5 ? "id2jp" : "jp2id";
      state.kotobaDeck = state.kotobaDeck.map((c, idx) => ({
        ...c,
        _recallDir: pickKotobaRecallDir(state.kotobaRecallDir, idx, startWith)
      }));
    }

    let recallSeq = 0;
    const finalStart = Math.random() < 0.5 ? "id2jp" : "jp2id";
    const finalDeck = [];
    state.kotobaFinalKinds = state.kotobaDeck.map((c, idx) => {
      const cleanForRecall = !/[。？?～~－]/.test(c.kana);
      let kind = "mcq";
      if (idx % 3 === 2 && cleanForRecall) kind = "recall";
      if (kind === "recall") {
        finalDeck.push({ ...c, _recallDir: pickKotobaRecallDir("mixed", recallSeq, finalStart) });
        recallSeq += 1;
      } else {
        finalDeck.push(c);
      }
      return kind;
    });
    if (state.kotobaMode === "final") state.kotobaDeck = finalDeck;

    state.kotobaIdx = 0;
    state.kotobaFlipped = false;
    state.kotobaStreak = 0;
    state.kotobaSessionKnown = 0;
    state.kotobaSessionReview = 0;
    state.kotobaSessionWrongIds = [];
    state.kotobaSessionTouchedIds = [];
    state.kotobaSessionCleanIds = [];
    state.kotobaRequeueCounts = {};
    state.kotobaRetryState = {};
    state.kotobaConsecutiveWrong = {};
    state.kotobaMcqPicked = null;
    state.kotobaMcqForKey = "";
    state.kotobaRoundNotice = null;
    state.kotobaNewRecallAch = [];
    resetKotobaRecallQuestionState();

    if (state.kotobaDeck.length > 0 && (state.kotobaMode === "quiz" || state.kotobaMode === "final")) {
      prepareKotobaMcqOptions();
    }
    updateCheatButtonLabel();
    renderSidebar();
    renderKotobaView();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function recordKotobaWrongBank(cardId, ok) {
    const prof = activeProfile();
    ensureProfileKotoba(prof);
    const key = state.kotobaScope;
    const list = Array.isArray(prof.kotoba.wrongIdsByScope[key]) ? [...prof.kotoba.wrongIdsByScope[key]] : [];
    const idx = list.indexOf(cardId);
    if (!ok && idx === -1) {
      list.push(cardId);
      prof.kotoba.wrongIdsByScope[key] = list;
    } else if (ok && idx !== -1) {
      list.splice(idx, 1);
      if (list.length > 0) prof.kotoba.wrongIdsByScope[key] = list;
      else delete prof.kotoba.wrongIdsByScope[key];
    }
  }

  function saveKotobaChapterQuizScore(correct, total) {
    if (total <= 0) return;
    const prof = activeProfile();
    ensureProfileKotoba(prof);
    if (typeof ensureExtendedProfileFields === "function") ensureExtendedProfileFields(prof);
    const pct = Math.round((correct / total) * 100);
    const modeLabel = state.kotobaMode === "recall" ? "Isian (Ketik)" : state.kotobaMode === "final" ? "Kuis Akhir" : "ABCD";
    if (typeof recordProfileHistory === "function") {
      recordProfileHistory(prof, {
        kind: "kotoba",
        scope: String(state.kotobaScope),
        label: `Kotoba ${/^\d+$/.test(state.kotobaScope) ? `Bab ${state.kotobaScope}` : state.kotobaScope} (${modeLabel})`,
        correct,
        total,
        pct
      });
    }
    if (!state.kotobaIsWrongRetry && /^\d+$/.test(state.kotobaScope) && state.kotobaMode !== "flip") {
      const bab = Number(state.kotobaScope);
      if (state.kotobaMode === "recall") {
        const beforeUnlocked = new Set(getRecallAchSummary(prof).unlockedIds);
        const prev = prof.kotoba.recallChapterScores[bab];
        prof.kotoba.recallChapterScores[bab] = {
          correct: !prev || pct >= prev.bestPct ? correct : prev.correct,
          total: !prev || pct >= prev.bestPct ? total : prev.total,
          bestPct: prev ? Math.max(prev.bestPct, pct) : pct,
          attempts: (prev && prev.attempts ? prev.attempts : 0) + 1
        };
        const afterAch = getRecallAchSummary(prof);
        const newly = afterAch.achievements.filter((a) => a.unlocked && !beforeUnlocked.has(a.id));
        if (newly.length > 0) {
          const existingIds = new Set((state.kotobaNewRecallAch || []).map((a) => a.id));
          state.kotobaNewRecallAch = [...(state.kotobaNewRecallAch || []), ...newly.filter((a) => !existingIds.has(a.id))];
        }
      } else {
        const prev = prof.kotoba.chapterScores[bab];
        prof.kotoba.chapterScores[bab] = {
          correct: !prev || pct >= prev.bestPct ? correct : prev.correct,
          total: !prev || pct >= prev.bestPct ? total : prev.total,
          bestPct: prev ? Math.max(prev.bestPct, pct) : pct,
          attempts: (prev && prev.attempts ? prev.attempts : 0) + 1
        };
      }
    }
    persistProfiles();
    renderSidebar();
  }

  function markKotobaCard(known, opts) {
    const options = opts || {};
    const card = state.kotobaDeck[state.kotobaIdx];
    if (!card) return;
    const prof = activeProfile();
    ensureProfileKotoba(prof);
    const isRecallMode = state.kotobaMode === "recall";
    const mSet = new Set(prof.kotoba.masteredIds);
    const rMasterSet = new Set(prof.kotoba.recallMasteredIds);
    const rSet = new Set(prof.kotoba.reviewIds);
    prof.kotoba.totalPlayed += 1;

    const isFinal = isKotobaFinalMode();
    if ((state.kotobaMode === "quiz" || state.kotobaMode === "recall" || state.kotobaMode === "final") && !card._retry && !state.kotobaIsWrongRetry) {
      const modeKey = state.kotobaMode;
      const seenMap = prof.kotoba.seenCounts[modeKey] || (prof.kotoba.seenCounts[modeKey] = {});
      const loopPool = (state.kotobaFullPool && state.kotobaFullPool.length > 0) ? state.kotobaFullPool : [card];
      const beforeSeen = summarizeSeenCounts(loopPool, seenMap);
      seenMap[card.id] = (Number(seenMap[card.id]) || 0) + 1;
      const afterSeen = summarizeSeenCounts(loopPool, seenMap);
      if (afterSeen.total > 0 && afterSeen.round > beforeSeen.round) {
        state.kotobaRoundNotice = {
          completedRound: beforeSeen.round,
          nextRound: afterSeen.round,
          total: afterSeen.total,
          mode: modeKey,
          scope: state.kotobaScope
        };
      }
    }
    const dir = options.dir || getKotobaRecallDirForCard(card);
    const hintUsed = !!options.hintUsed;
    const bridgeUsed = !!options.bridgeUsed;
    let retryEval = null;

    if (!isFinal && (state.kotobaMode === "recall" || state.kotobaMode === "quiz") && state.kotobaAutoRequeue) {
      const key = card.id;
      const record = state.kotobaRetryState[key] || createKotobaRetryRecord();
      retryEval = evaluateKotobaAttempt(record, {
        correct: known && !hintUsed && !bridgeUsed,
        usedHint: hintUsed,
        requiredCleanPasses: getKotobaRetryRequiredPasses(),
        maxRequeues: 3
      });
      state.kotobaRetryState[key] = retryEval;
      if (retryEval.shouldRequeue) {
        const gap = 3 + Math.floor(Math.random() * 3);
        const retryReason = bridgeUsed ? "bridge" : (!known ? "wrong" : (hintUsed ? "hint" : "retry"));
        const requeued = { ...card, _retry: true, _retryReason: retryReason, _recallDir: dir };
        if (!known && !bridgeUsed) {
          const consec = (state.kotobaConsecutiveWrong[key] || 0) + 1;
          state.kotobaConsecutiveWrong[key] = consec;
          requeued._bridgeNext = consec >= 2 && state.kotobaMode === "recall";
        } else if (known) {
          state.kotobaConsecutiveWrong[key] = 0;
        }
        queueRequeueItem(state.kotobaDeck, state.kotobaIdx, requeued, gap);
      } else if (!retryEval.needsRetry) {
        state.kotobaConsecutiveWrong[key] = 0;
      }
    }

    const effectiveKnown = known && !hintUsed && !bridgeUsed && !(retryEval && retryEval.needsRetry);
    if (effectiveKnown) {
      if (isRecallMode) {
        const beforeUnlocked = new Set(getRecallAchSummary(prof).unlockedIds);
        rMasterSet.add(card.id);
        prof.kotoba.recallMasteredIds = [...rMasterSet];
        prof.kotoba.recallTotalClean = (Number(prof.kotoba.recallTotalClean) || 0) + 1;
        state.kotobaStreak += 1;
        if (state.kotobaStreak > prof.kotoba.recallBestStreak) {
          prof.kotoba.recallBestStreak = state.kotobaStreak;
        }
        const afterAch = getRecallAchSummary(prof);
        const newly = afterAch.achievements.filter((a) => a.unlocked && !beforeUnlocked.has(a.id));
        if (newly.length > 0) {
          const existingIds = new Set((state.kotobaNewRecallAch || []).map((a) => a.id));
          state.kotobaNewRecallAch = [...(state.kotobaNewRecallAch || []), ...newly.filter((a) => !existingIds.has(a.id))];
        }
      } else {
        mSet.add(card.id);
        state.kotobaStreak += 1;
        if (state.kotobaStreak > prof.kotoba.bestStreak) {
          prof.kotoba.bestStreak = state.kotobaStreak;
        }
      }
      rSet.delete(card.id);
      state.kotobaSessionKnown += 1;
    } else {
      if (!isRecallMode) mSet.delete(card.id);
      rSet.add(card.id);
      state.kotobaSessionReview += 1;
      state.kotobaStreak = 0;
      if (!state.kotobaSessionWrongIds.includes(card.id)) {
        state.kotobaSessionWrongIds.push(card.id);
      }
      if (state.kotobaMode === "flip" && state.kotobaAutoRequeue) {
        const cnt = state.kotobaRequeueCounts[card.id] || 0;
        if (cnt < 2) {
          state.kotobaRequeueCounts[card.id] = cnt + 1;
          const insertPos = Math.min(state.kotobaDeck.length, state.kotobaIdx + 4);
          state.kotobaDeck.splice(insertPos, 0, card);
        }
      }
    }

    if (!state.kotobaSessionTouchedIds.includes(card.id)) state.kotobaSessionTouchedIds.push(card.id);
    if (effectiveKnown && !state.kotobaSessionCleanIds.includes(card.id)) state.kotobaSessionCleanIds.push(card.id);

    if (state.kotobaMode !== "flip") {
      recordKotobaWrongBank(card.id, effectiveKnown);
    }

    prof.kotoba.masteredIds = [...mSet];
    prof.kotoba.recallMasteredIds = [...rMasterSet];
    prof.kotoba.reviewIds = [...rSet];
    persistProfiles();

    state.kotobaIdx += 1;
    state.kotobaFlipped = false;
    state.kotobaMcqPicked = null;
    state.kotobaMcqForKey = "";
    resetKotobaRecallQuestionState();

    if (state.kotobaIdx >= state.kotobaDeck.length) {
      saveKotobaChapterQuizScore(state.kotobaSessionKnown, state.kotobaSessionKnown + state.kotobaSessionReview);
    } else if (state.kotobaMode === "quiz" || state.kotobaMode === "final") {
      prepareKotobaMcqOptions();
    }

    renderKotobaView();
    if (state.kotobaAutoAudio && state.kotobaMode === "flip" && state.kotobaDeck[state.kotobaIdx]) {
      speakJapanese(state.kotobaDeck[state.kotobaIdx].kana);
    }
  }

  function submitKotobaRecall(raw) {
    if (state.kotobaRecallAnswered) return;
    const card = state.kotobaDeck[state.kotobaIdx];
    if (!card) return;
    const text = String(raw || "").trim();
    if (!text) return;
    const dir = getKotobaRecallDirForCard(card);
    const ok = isKotobaRecallAnswerCorrect(text, card, dir);
    state.kotobaRecallInput = text;
    finalizeKotobaRecallAnswer(ok);
  }

  function getFilteredKotobaFlipPool() {
    const prof = activeProfile();
    ensureProfileKotoba(prof);
    const masteredSet = new Set(prof.kotoba.masteredIds);
    const allowEd1 = state.kotobaMode !== "final" && Boolean(state.showEd1Archive);
    const q = (state.kotobaSearch || "").trim();
    let basePool = (state.kotobaSearchGlobal && q)
      ? (allowEd1 ? getAllKotoba() : getAllKotoba().filter(isKotobaEd2))
      : (state.kotobaFullPool || []);
    if (q && typeof searchGlobalKotoba === "function") {
      basePool = searchGlobalKotoba(basePool, q, { dir: state.kotobaSearchDir, limit: 0 }).results;
    }
    return basePool.filter((w) => {
      if (state.kotobaGridFilter === "unmastered" && masteredSet.has(w.id)) return false;
      if (state.kotobaGridFilter === "mastered" && !masteredSet.has(w.id)) return false;
      return true;
    });
  }

  function getKotobaGridPageInfo(filtered) {
    const activeBatch = getActiveKotobaBatchSize(state.kotobaScope);
    if (activeBatch === "all") {
      const perPage = filtered.length <= 80 ? Math.max(1, filtered.length) : 60;
      const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
      const page = Math.max(0, Math.min(totalPages - 1, state.kotobaGridPage || 0));
      state.kotobaGridPage = page;
      const start = page * perPage;
      return { activeBatch, perPage, page, totalPages, visible: filtered.slice(start, start + perPage) };
    }
    const perPage = Math.max(5, Number(activeBatch) || 5);
    const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
    const page = Math.max(0, Math.min(totalPages - 1, state.kotobaGridPage || 0));
    state.kotobaGridPage = page;
    const start = page * perPage;
    return { activeBatch, perPage, page, totalPages, visible: filtered.slice(start, start + perPage) };
  }

  function setKotobaCardStatus(cardId, known) {
    const prof = activeProfile();
    ensureProfileKotoba(prof);
    const mSet = new Set(prof.kotoba.masteredIds);
    const rSet = new Set(prof.kotoba.reviewIds);
    prof.kotoba.totalPlayed = (prof.kotoba.totalPlayed || 0) + 1;
    if (known) {
      mSet.add(cardId);
      rSet.delete(cardId);
      state.kotobaStreak += 1;
      if (state.kotobaStreak > prof.kotoba.bestStreak) prof.kotoba.bestStreak = state.kotobaStreak;
    } else {
      mSet.delete(cardId);
      rSet.add(cardId);
      state.kotobaStreak = 0;
    }
    prof.kotoba.masteredIds = [...mSet];
    prof.kotoba.reviewIds = [...rSet];
    persistProfiles();
    renderKotobaFlipGrid();
  }

  function renderKotobaFlipGrid() {
    const container = document.getElementById("kotobaGridContainer");
    if (!container) return;
    const prof = activeProfile();
    ensureProfileKotoba(prof);
    const masteredSet = new Set(prof.kotoba.masteredIds);
    const reviewSet = new Set(prof.kotoba.reviewIds);
    const pool = state.kotobaFullPool || [];
    const poolMasteredCount = pool.filter((w) => masteredSet.has(w.id)).length;
    const filtered = getFilteredKotobaFlipPool();
    const { activeBatch, perPage, page, totalPages, visible } = getKotobaGridPageInfo(filtered);

    const hudCountEl = document.getElementById("kotobaFlipProgressBadge");
    if (hudCountEl) {
      hudCountEl.textContent = `Hafal: ${poolMasteredCount}/${pool.length} kata · Tampil: ${visible.length} kartu`;
    }
    const barEl = document.getElementById("kotobaFlipProgressBar");
    if (barEl) {
      const pct = pool.length > 0 ? Math.round((poolMasteredCount / pool.length) * 100) : 0;
      barEl.style.width = `${pct}%`;
    }

    const frontIsJp = state.kotobaDir !== "id2jp";
    const showFrontRomaji = state.kotobaRomajiMode === "on";
    const showBackRomaji = state.kotobaRomajiMode !== "off";

    const waveAllDone = activeBatch !== "all" && visible.length > 0 && visible.every((w) => masteredSet.has(w.id));
    const waveBannerHtml = waveAllDone ? `
      <div class="kotoba-wave-banner">
        <span>🎉 Mantap! Semua <strong>${visible.length} kartu</strong> di kelompok ini sudah ditandai hafal.</span>
        ${page + 1 < totalPages
          ? `<button type="button" class="btn-primary" id="btnKotobaNextWaveBanner">⏭️ Lanjut ${Math.min(perPage, filtered.length - (page + 1) * perPage)} Kartu Berikutnya →</button>`
          : `<button type="button" class="btn-primary" id="btnKotobaDoneGoQuiz">🏆 Uji di Kuis Akhir Kotoba →</button>`}
      </div>
    ` : "";

    const curQ = (state.kotobaSearch || "").trim();
    let crossBabSuggestHtml = "";
    if (visible.length === 0 && curQ && !state.kotobaSearchGlobal && state.kotobaScope !== "all" && typeof searchGlobalKotoba === "function") {
      const allowEd1 = state.kotobaMode !== "final" && Boolean(state.showEd1Archive);
      const allPool = allowEd1 ? getAllKotoba() : getAllKotoba().filter(isKotobaEd2);
      const globalHits = searchGlobalKotoba(allPool, curQ, { dir: state.kotobaSearchDir, limit: 0 }).total;
      if (globalHits > 0) {
        crossBabSuggestHtml = `
          <div class="cheatsheet-takeaway" style="margin-top:12px;">
            Tidak ditemukan di cakupan saat ini. Ditemukan <strong>${globalHits} kata</strong> di bab lain untuk "<strong>${esc(curQ)}</strong>".
            <div style="margin-top:8px;">
              <button type="button" class="btn-primary" id="btnKotobaEnableGlobalSearch">🌐 Tampilkan ${globalHits} Hasil Lintas Bab</button>
            </div>
          </div>
        `;
      }
    }

    const cardsHtml = visible.length === 0 ? `
      ${crossBabSuggestHtml}
      <div class="result-card" style="margin-top: 14px;">
        <p class="eyebrow">TIDAK ADA KARTU</p>
        <div class="result-score" style="font-size:22px;">Belum ada kata yang cocok</div>
        <p class="result-msg">Ubah filter status di atas atau kosongkan kata pencarian.</p>
        <button type="button" class="btn-secondary" id="btnKotobaResetFilter">Tampilkan Semua Kartu</button>
      </div>
    ` : `
      <div class="kotoba-multi-grid">
        ${visible.map((w) => {
          const isFlipped = !!state.kotobaFlippedMap[w.id];
          const isMastered = masteredSet.has(w.id);
          const isReview = !isMastered && reviewSet.has(w.id);
          const emojiCls = state.kotobaEmojiSize === "large" ? "fc-emoji kotoba-card-emoji-lg" : "fc-emoji kotoba-card-emoji-md";
          const emojiHtml = w.emoji && state.kotobaEmojiSize !== "off" ? `<div class="${emojiCls}" aria-hidden="true">${w.emoji}</div>` : "";
          const badgeStatus = state.kotobaSearchGlobal
            ? `Bab ${w.bab}${isMastered ? " · ✅" : isReview ? " · 🔁" : ""}`
            : (isMastered ? `✅ Hafal · Bab ${w.bab}` : isReview ? `🔁 Ulang · Bab ${w.bab}` : `Bab ${w.bab}`);
          const isFocus = state.kotobaFocusId && state.kotobaFocusId === w.id;
          const edBadge = kotobaEditionBadgeHtml(w);
          const isEd1Card = isKotobaArchiveEd1(w);
          return `
            <article data-kcard-wrap="${esc(w.id)}" class="kotoba-multi-card ${isFlipped ? "is-flipped" : ""} ${isMastered ? "is-mastered" : isReview ? "is-review" : ""} ${isEd1Card ? "is-ed1-archive" : ""} ${isFocus ? "is-search-highlight" : ""}">
              <div class="kotoba-card-face" role="button" tabindex="0" data-kcard-flip="${esc(w.id)}" aria-pressed="${isFlipped}">
                <div class="kotoba-card-top">
                  <span class="kotoba-card-badge">${badgeStatus}${edBadge}</span>
                  <span>${isFlipped ? "JAWABAN" : (frontIsJp ? "🇯🇵→🇮🇩" : "🇮🇩→🇯🇵")}</span>
                </div>
                <div class="kotoba-card-body">
                  ${emojiHtml}
                  ${!isFlipped ? (
                    frontIsJp ? `
                      <div class="kotoba-card-jp">${esc(w.kana)}</div>
                      ${w.kanji ? `<div class="kotoba-card-kanji">${esc(w.kanji)}</div>` : ""}
                      ${showFrontRomaji ? `<div class="romaji">${esc(w.romaji)}</div>` : ""}
                      ${ttsBtnHtml(w.kana, "tts-btn-sm")}
                    ` : `
                      <div class="kotoba-card-arti">${esc(w.arti)}</div>
                    `
                  ) : `
                    <div class="kotoba-card-jp">${esc(w.kana)}</div>
                    ${w.kanji ? `<div class="kotoba-card-kanji">${esc(w.kanji)}</div>` : ""}
                    ${showBackRomaji ? `<div class="romaji">${esc(w.romaji)}</div>` : ""}
                    <div class="kotoba-card-arti">${esc(w.arti)}</div>
                    ${ttsBtnHtml(w.kana, "tts-btn-sm")}
                  `}
                </div>
                <div class="kotoba-card-hint">${isFlipped ? "Klik untuk tutup kembali" : "Klik kartu untuk flip"}</div>
              </div>
              <div class="kotoba-card-actions">
                <button type="button" class="kotoba-act-btn is-known ${isMastered ? "is-active" : ""}" data-kcard-known="${esc(w.id)}">✅ Sudah Hafal</button>
                <button type="button" class="kotoba-act-btn is-review ${isReview ? "is-active" : ""}" data-kcard-review="${esc(w.id)}">🔁 Belum</button>
              </div>
            </article>
          `;
        }).join("")}
      </div>
    `;

    const waveNavHtml = totalPages > 1 ? `
      <div class="kotoba-wave-nav">
        <button type="button" class="btn-secondary" id="btnKotobaPrevWave" ${page <= 0 ? "disabled" : ""}>← Sebelumnya</button>
        <span class="kotoba-wave-info">Gelombang <strong>${page + 1}</strong> / ${totalPages} (${filtered.length} kata)</span>
        <button type="button" class="btn-secondary" id="btnKotobaNextWave" ${page + 1 >= totalPages ? "disabled" : ""}>Berikutnya →</button>
      </div>
    ` : "";

    container.innerHTML = `${waveBannerHtml}${cardsHtml}${waveNavHtml}`;

    container.querySelectorAll("[data-kcard-flip]").forEach((el) => {
      const toggle = () => {
        const id = el.dataset.kcardFlip;
        state.kotobaFlippedMap[id] = !state.kotobaFlippedMap[id];
        if (state.kotobaAutoAudio && state.kotobaFlippedMap[id]) {
          const found = pool.find((x) => x.id === id);
          if (found) speakJapanese(found.kana);
        }
        renderKotobaFlipGrid();
      };
      el.addEventListener("click", toggle);
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggle();
        }
      });
    });

    container.querySelectorAll("[data-kcard-known]").forEach((btn) => {
      btn.addEventListener("click", () => setKotobaCardStatus(btn.dataset.kcardKnown, true));
    });
    container.querySelectorAll("[data-kcard-review]").forEach((btn) => {
      btn.addEventListener("click", () => setKotobaCardStatus(btn.dataset.kcardReview, false));
    });

    const btnPrev = document.getElementById("btnKotobaPrevWave");
    if (btnPrev) btnPrev.addEventListener("click", () => { state.kotobaGridPage = Math.max(0, state.kotobaGridPage - 1); state.kotobaFlippedMap = {}; renderKotobaFlipGrid(); });
    const btnNext = document.getElementById("btnKotobaNextWave");
    if (btnNext) btnNext.addEventListener("click", () => { state.kotobaGridPage = Math.min(totalPages - 1, state.kotobaGridPage + 1); state.kotobaFlippedMap = {}; renderKotobaFlipGrid(); });
    const btnNextBanner = document.getElementById("btnKotobaNextWaveBanner");
    if (btnNextBanner) btnNextBanner.addEventListener("click", () => { state.kotobaGridPage = Math.min(totalPages - 1, state.kotobaGridPage + 1); state.kotobaFlippedMap = {}; renderKotobaFlipGrid(); });
    const btnDoneQuiz = document.getElementById("btnKotobaDoneGoQuiz");
    if (btnDoneQuiz) btnDoneQuiz.addEventListener("click", () => openKotobaFlashcard(state.kotobaScope, "final"));
    const btnResetFilter = document.getElementById("btnKotobaResetFilter");
    if (btnResetFilter) {
      btnResetFilter.addEventListener("click", () => {
        state.kotobaGridFilter = "all";
        state.kotobaSearch = "";
        state.kotobaSearchGlobal = false;
        state.kotobaFocusId = "";
        state.kotobaGridPage = 0;
        renderKotobaView();
      });
    }
    const btnEnableGlobal = document.getElementById("btnKotobaEnableGlobalSearch");
    if (btnEnableGlobal) {
      btnEnableGlobal.addEventListener("click", () => {
        state.kotobaSearchGlobal = true;
        state.kotobaGridPage = 0;
        renderKotobaView();
      });
    }
  }

  function renderKotobaView() {
    syncRoute();
    const ws = document.getElementById("workspace");
    const prof = activeProfile();
    ensureProfileKotoba(prof);
    const allowEd1 = state.kotobaMode !== "final" && Boolean(state.showEd1Archive);
    const activeAllKotoba = allowEd1 ? getAllKotoba() : getAllKotoba().filter(isKotobaEd2);
    const allCount = activeAllKotoba.length;
    const deck = state.kotobaDeck;
    const total = deck.length;
    const cur = deck[state.kotobaIdx];
    const seenInfo = (state.kotobaMode === "quiz" || state.kotobaMode === "recall" || state.kotobaMode === "final")
      ? summarizeKotobaSeen(state.kotobaFullPool || [], (prof.kotoba.seenCounts && prof.kotoba.seenCounts[state.kotobaMode]) || {})
      : null;
    const activeRoundNotice = (
      state.kotobaRoundNotice
      && state.kotobaRoundNotice.mode === state.kotobaMode
      && state.kotobaRoundNotice.scope === state.kotobaScope
    ) ? state.kotobaRoundNotice : null;
    const roundNoticeHtml = activeRoundNotice ? `
      <div class="cheatsheet-takeaway" style="margin-bottom:12px;">
        🎉 <strong>Ronde ${activeRoundNotice.completedRound} Tuntas (${activeRoundNotice.total}/${activeRoundNotice.total} kata keluar semua)!</strong>
        Hitungan otomatis reset ke <strong>${activeRoundNotice.total}/${activeRoundNotice.total}</strong> untuk <strong>Ronde ${activeRoundNotice.nextRound}</strong>!
      </div>
    ` : "";
    const roundPillHtml = seenInfo
      ? `<span class="zone-pill ${seenInfo.completedRounds > 0 ? "zone-green" : "zone-neutral"}" title="Siklus wajib merata: semua kata muncul sebelum ronde berikutnya">🔁 Ronde ${seenInfo.round} · ${seenInfo.seenInRound}/${seenInfo.total} sudah keluar · sisa ${seenInfo.remainingInRound}</span>`
      : "";
    const isRecallModeView = state.kotobaMode === "recall";
    const masteredSet = new Set(prof.kotoba.masteredIds);
    const recallMasteredSet = new Set(prof.kotoba.recallMasteredIds);
    const filterMasteredSet = isRecallModeView ? recallMasteredSet : masteredSet;
    const activeMasteredCount = activeAllKotoba.filter((w) => masteredSet.has(w.id)).length;
    const ed2ByBab = getAllEd2KotobaByBab();
    const recallAch = summarizeKotobaRecallAchievements(prof.kotoba, getAllKotoba().filter(isKotobaEd2), ed2ByBab);
    const isSingleBab = /^\d+$/.test(state.kotobaScope);
    const curBabNum = isSingleBab ? Number(state.kotobaScope) : null;
    const curBabScore = curBabNum ? prof.kotoba.chapterScores[curBabNum] : null;
    const curBabRecallScore = curBabNum ? prof.kotoba.recallChapterScores[curBabNum] : null;
    const savedWrongForScope = prof.kotoba.wrongIdsByScope[state.kotobaScope] || [];
    const romajiOffCls = state.kotobaRomajiMode === "off" ? "kotoba-romaji-off" : "";
    const reviewSet = new Set(prof.kotoba.reviewIds);
    const scopeBaseWords = (() => {
      const baseAll = allowEd1 ? getAllKotoba() : getAllKotoba().filter(isKotobaEd2);
      if (state.kotobaScope === "all") return baseAll;
      if (state.kotobaScope === "review") return baseAll.filter((w) => reviewSet.has(w.id));
      if (/^\d+-\d+$/.test(state.kotobaScope)) {
        const [a, b] = state.kotobaScope.split("-").map(Number);
        return baseAll.filter((w) => w.bab >= a && w.bab <= b);
      }
      const bNum = Number(state.kotobaScope) || 1;
      return (KOTOBA_BY_BAB[bNum] || []).filter((w) => allowEd1 || isKotobaEd2(w));
    })();
    const poolMeta = typeof filterKotobaPool === "function"
      ? filterKotobaPool(scopeBaseWords, state.kotobaPoolFilter, filterMasteredSet, reviewSet)
      : { counts: { all: scopeBaseWords.length, unmastered: 0, review: 0 } };
    const poolCounts = poolMeta.counts;
    const scopeTitleShort = isSingleBab ? `Bab ${curBabNum}` : state.kotobaScope === "all" ? "Semua" : `Bab ${state.kotobaScope}`;

    const scopeOptions = [
      `<option value="all" ${state.kotobaScope === "all" ? "selected" : ""}>Semua Bab 1–25 (${allCount} kata)</option>`,
      `<option value="1-5" ${state.kotobaScope === "1-5" ? "selected" : ""}>Bab 1–5 (Dasar)</option>`,
      `<option value="6-10" ${state.kotobaScope === "6-10" ? "selected" : ""}>Bab 6–10 (Aksi &amp; Sifat)</option>`,
      `<option value="11-15" ${state.kotobaScope === "11-15" ? "selected" : ""}>Bab 11–15 (Bentuk-て)</option>`,
      `<option value="16-20" ${state.kotobaScope === "16-20" ? "selected" : ""}>Bab 16–20 (-Nai &amp; Biasa)</option>`,
      `<option value="21-25" ${state.kotobaScope === "21-25" ? "selected" : ""}>Bab 21–25 (Kalimat Majemuk)</option>`,
      `<option value="review" ${state.kotobaScope === "review" ? "selected" : ""}>🔁 Belum Hafal Tersimpan (${prof.kotoba.reviewIds.length} kata)</option>`,
      ...Array.from({ length: 25 }, (_, i) => i + 1).map((b) => {
        const len = (KOTOBA_BY_BAB[b] || []).filter((w) => allowEd1 || isKotobaEd2(w)).length;
        const sc = isRecallModeView ? prof.kotoba.recallChapterScores[b] : prof.kotoba.chapterScores[b];
        return `<option value="${b}" ${state.kotobaScope === String(b) ? "selected" : ""}>Bab ${b} (${len} kata${sc ? ` · ${isRecallModeView ? "✍️ " : ""}${sc.bestPct}%` : ""})</option>`;
      })
    ].join("");

    let stageHtml = "";
    if (total === 0 && state.kotobaFullPool.length === 0) {
      const isPoolEmpty = state.kotobaScope !== "review" && state.kotobaPoolFilter !== "all";
      stageHtml = `
        <div class="result-card" style="margin-top: 20px;">
          <p class="eyebrow">${isPoolEmpty ? "FILTER KOTOBA BERSIH" : "DEK KOTOBA KOSONG"}</p>
          <div class="result-score" style="font-size:26px;">${
            isPoolEmpty && state.kotobaPoolFilter === "unmastered"
              ? `Semua kata di ${esc(scopeTitleShort)} sudah hafal!`
              : isPoolEmpty && state.kotobaPoolFilter === "review"
              ? `Tidak ada kata ditandai ulang di ${esc(scopeTitleShort)}!`
              : "Belum ada kartu di dek ini!"
          }</div>
          <p class="result-msg">${
            isPoolEmpty
              ? "Hebat! Kembalikan filter ke 'Semua Kata' untuk meninjau ulang seluruh kata pada bab ini."
              : "Pilih salah satu Bab (1–25) atau \"Semua Bab\" di atas untuk mulai belajar dan tes Kotoba."
          }</p>
          ${isPoolEmpty
            ? `<button type="button" class="btn-primary" id="btnKotobaShowAllPool">Tampilkan Semua Kata (${poolCounts.all})</button>`
            : `<button type="button" class="btn-primary" id="btnKotobaStartBab1">Buka Kotoba Bab 1 →</button>`}
        </div>
      `;
    } else if (state.kotobaMode === "flip") {
      const pool = state.kotobaFullPool || [];
      const poolMasteredCount = pool.filter((w) => masteredSet.has(w.id)).length;
      const pct = pool.length > 0 ? Math.round((poolMasteredCount / pool.length) * 100) : 0;
      stageHtml = `
        <div class="kotoba-hud">
          <span id="kotobaFlipProgressBadge">Hafal: ${poolMasteredCount}/${pool.length} kata</span>
          <span class="streak-pill">🔥 Streak: ${state.kotobaStreak}</span>
        </div>
        <div class="progress-track" style="margin-top: 8px;">
          <div class="progress-fill" id="kotobaFlipProgressBar" style="width: ${pct}%"></div>
        </div>

        <div class="kotoba-grid-toolbar">
          <div class="kotoba-setting-pills">
            <button type="button" class="pill-btn" id="btnKotobaFlipAllOpen">👀 Buka Semua</button>
            <button type="button" class="pill-btn" id="btnKotobaFlipAllClose">🙈 Tutup Semua</button>
            <button type="button" class="pill-btn ${state.kotobaEmojiSize === "off" ? "" : "is-active"}" id="btnKotobaFlipEmoji">${state.kotobaEmojiSize === "off" ? "🖼️ Gambar" : "🙈 Gambar"}</button>
          </div>
          <div class="kotoba-setting-pills">
            <button type="button" class="filter-chip ${state.kotobaGridFilter === "all" ? "is-active" : ""}" data-kgrid-filter="all">Semua</button>
            <button type="button" class="filter-chip ${state.kotobaGridFilter === "unmastered" ? "is-active" : ""}" data-kgrid-filter="unmastered">Belum Hafal</button>
            <button type="button" class="filter-chip chip-green ${state.kotobaGridFilter === "mastered" ? "is-active" : ""}" data-kgrid-filter="mastered">Sudah Hafal</button>
          </div>
          <div class="kotoba-search-row">
            <input type="search" class="kotoba-search-input" id="inpKotobaSearch" value="${esc(state.kotobaSearch)}" placeholder="🔍 Cari kana / kanji / romaji / arti..." aria-label="Cari kosakata">
            <button type="button" class="filter-chip ${state.kotobaSearchGlobal ? "is-active" : ""}" id="btnKotobaGlobalToggle" aria-pressed="${state.kotobaSearchGlobal}" title="Cari lintas Bab 1–25">🌐 Cari Semua Bab</button>
            <div class="kotoba-search-dirs" role="group" aria-label="Arah pencarian kotoba">
              <button type="button" class="filter-chip ${state.kotobaSearchDir === "all" ? "is-active" : ""}" data-ksearch-dir="all">Semua</button>
              <button type="button" class="filter-chip ${state.kotobaSearchDir === "jp-id" ? "is-active" : ""}" data-ksearch-dir="jp-id">JP → ID</button>
              <button type="button" class="filter-chip ${state.kotobaSearchDir === "id-jp" ? "is-active" : ""}" data-ksearch-dir="id-jp">ID → JP</button>
            </div>
          </div>
        </div>

        <div id="kotobaGridContainer"></div>
      `;
    } else if (state.kotobaIdx >= total) {
      const sesTotal = state.kotobaSessionKnown + state.kotobaSessionReview;
      const pct = sesTotal > 0 ? Math.round((state.kotobaSessionKnown / sesTotal) * 100) : 100;
      const hasNextBatch = state.kotobaMode === "flip" && !state.kotobaIsWrongRetry && state.kotobaBatchSize !== "all" && (state.kotobaBatchOffset + total) < state.kotobaFullPool.length;
      const tuntasBanner = isSingleBab && state.kotobaMode !== "flip" && !state.kotobaIsWrongRetry
        ? (pct >= 80
          ? `<div class="cheatsheet-takeaway" style="margin-bottom:14px;">🏆 Selamat! ${state.kotobaMode === "recall" ? `Tes Hafalan Ketik (Isian) Bab ${curBabNum}` : `Kuis Akhir Kotoba Bab ${curBabNum}`} <strong>TUNTAS (${pct}%)</strong> dan tersimpan di pencapaian ${state.kotobaMode === "recall" ? "<strong>Achievement Isian (terpisah dari ABCD)</strong>" : "profil ABCD"}!</div>`
          : `<div class="cheatsheet-takeaway" style="margin-bottom:14px;">Skor ${state.kotobaMode === "recall" ? "Isian (Ketik)" : "Kuis Kotoba"} Bab ${curBabNum}: <strong>${pct}%</strong> (target tuntas ≥80%). Ulangi kata yang masih salah saja di bawah!</div>`)
        : "";
      const newAchBanner = state.kotobaMode === "recall" && Array.isArray(state.kotobaNewRecallAch) && state.kotobaNewRecallAch.length > 0
        ? `<div class="cheatsheet-takeaway" style="margin-bottom:14px;">🎉 <strong>Achievement Isian Baru Terbuka (${state.kotobaNewRecallAch.length}):</strong><div style="display:flex; flex-wrap:wrap; gap:6px; margin-top:6px;">${state.kotobaNewRecallAch.map((a) => `<span class="zone-pill zone-green">${a.icon} ${esc(a.title)}</span>`).join("")}</div></div>`
        : "";
      const replayBtnLabel = seenInfo && state.kotobaPreferRare && !state.kotobaIsWrongRetry
        ? (seenInfo.completedRounds > 0 && seenInfo.seenInRound === 0
          ? `🔄 Mulai Ronde ${seenInfo.round} (${seenInfo.total}/${seenInfo.total})`
          : `🎯 Lanjut Ronde ${seenInfo.round} (Sisa ${seenInfo.remainingInRound}/${seenInfo.total})`)
        : "🔀 Main Dek Ini Lagi";

      stageHtml = `
        <div class="result-card" style="margin-top: 20px;">
          ${tuntasBanner}
          ${newAchBanner}
          ${roundNoticeHtml}
          <p class="eyebrow">HASIL ${state.kotobaMode === "flip" ? "SESI FLASHCARD" : state.kotobaMode === "recall" ? "TES HAFALAN KETIK (ISIAN)" : state.kotobaMode === "final" ? "KUIS AKHIR KOTOBA" : "KUIS KOTOBA"}</p>
          <div class="result-score">${state.kotobaSessionKnown} / ${sesTotal} <span class="result-pct">(${pct}%)</span></div>
          <p class="result-msg">
            Benar/Hafal: <strong>${state.kotobaSessionKnown} kata</strong> · Salah/Ulang: <strong>${state.kotobaSessionReview} kata</strong> · Rekor Streak ${state.kotobaMode === "recall" ? "Isian" : "ABCD"}: <strong>🔥 ${state.kotobaMode === "recall" ? prof.kotoba.recallBestStreak : prof.kotoba.bestStreak}</strong>
          </p>
          ${seenInfo ? `<p class="result-msg" style="margin-top:4px;">🔁 Ronde ${seenInfo.round} · ${seenInfo.seenInRound}/${seenInfo.total} kata sudah keluar · Sisa ${seenInfo.remainingInRound}${seenInfo.completedRounds > 0 ? ` · 🏆 ${seenInfo.completedRounds} ronde sudah tuntas — lanjut ronde ${seenInfo.round}` : ""}</p>` : ""}
          ${state.kotobaMode === "recall" ? `
            <p class="result-msg" style="margin-top:4px;">Kartu unik bersih: <strong>${state.kotobaSessionCleanIds.length}</strong> / ${state.kotobaSessionTouchedIds.length} · Pencapaian Isian: <strong>🏅 ${recallAch.unlockedCount}/${recallAch.totalAchievements}</strong> · Bab Isian Tuntas: <strong>${recallAch.babTuntasCount}/25</strong></p>
          ` : ""}
          <div class="result-actions">
            ${state.kotobaSessionWrongIds.length > 0 ? `
              <button type="button" class="btn-primary" id="btnKotobaRetrySessionWrong">
                🔁 Ulangi ${state.kotobaSessionWrongIds.length} Kata Salah Saja
              </button>
            ` : ""}
            <button type="button" class="btn-secondary" id="btnKotobaReplay">${replayBtnLabel}</button>
            ${savedWrongForScope.length > 0 ? `
              <button type="button" class="btn-secondary" id="btnKotobaDrillSavedWrong">
                📌 Latih ${savedWrongForScope.length} Salah Tersimpan
              </button>
            ` : ""}
          </div>
        </div>
      `;
    } else {
      const qKind = getActiveKotobaQuestionKind();
      const showPromptRomaji = state.kotobaRomajiMode === "on";
      const showOptionRomaji = state.kotobaRomajiMode !== "off";

      if (qKind === "recall") {
        // TES HAFALAN KETIK (RECALL MURNI, 2 ARAH)
        const recallDir = getKotobaRecallDirForCard(cur);
        const isRecallFinal = isKotobaFinalMode();
        const allowAids = state.kotobaMode === "recall";
        if (allowAids && cur._bridgeNext) {
          state.kotobaRecallBridge = recallDir === "jp2id" ? "mcq" : "blocks";
          cur._bridgeNext = false;
        }
        if (allowAids && state.kotobaRecallBridge === "blocks" && recallDir === "id2jp" && state.kotobaBlockForId !== cur.id) {
          const built = buildKotobaKanaBlocks(cur);
          state.kotobaBlockForId = cur.id;
          state.kotobaBlockPool = built.blocks;
          state.kotobaBlockPicked = [];
        }
        if (allowAids && state.kotobaRecallBridge === "mcq" && recallDir === "jp2id") {
          ensureKotobaMcqOptionsForCard(cur);
        }
        const hintState = buildKotobaHintState(cur, state.kotobaRecallHintClicks);
        const retryInfo = state.kotobaRetryState[cur.id];
        const retryBadge = kotobaRepeatNoticeHtml(cur, {
          targetRetry: !!(retryInfo && retryInfo.needsRetry && !cur._retry),
          sessionRepeat: state.kotobaIsWrongRetry && !cur._retry
        });
        const hintBadge = state.kotobaRecallHintUsed
          ? `<span class="zone-pill zone-amber">💡 Pernah Dibantu</span>`
          : "";
        const dirLabel = recallDir === "jp2id" ? "🇯🇵→🇮🇩" : "🇮🇩→🇯🇵";
        const showAnswerTts = recallDir === "jp2id" || state.kotobaRecallAnswered;
        const hintHtml = allowAids && recallDir === "id2jp" && hintState.canHint ? `
          <div class="kotoba-recall-hint-row">
            <button type="button" class="pill-btn" id="btnKotobaRecallHint" ${hintState.isMax ? "disabled" : ""}>
              💡 Petunjuk ${hintState.clicks}/${hintState.maxReveal}
            </button>
            ${hintState.clicks > 0 ? `<span class="kotoba-hint-text">${esc(hintState.text)} <small>(${hintState.length} huruf)</small></span>` : ""}
          </div>
        ` : "";

        let bridgeToggleHtml = "";
        if (allowAids) {
          if (recallDir === "id2jp") {
            bridgeToggleHtml = `
              <button type="button" class="filter-chip ${state.kotobaRecallBridge === "blocks" ? "is-active" : ""}" data-kbridge="${state.kotobaRecallBridge === "blocks" ? "type" : "blocks"}">
                ${state.kotobaRecallBridge === "blocks" ? "⌨️ Kembali Ketik" : "🧩 Susun Blok Kana"}
              </button>
            `;
          } else {
            bridgeToggleHtml = `
              <button type="button" class="filter-chip ${state.kotobaRecallBridge === "mcq" ? "is-active" : ""}" data-kbridge="${state.kotobaRecallBridge === "mcq" ? "type" : "mcq"}">
                ${state.kotobaRecallBridge === "mcq" ? "⌨️ Kembali Ketik" : "🔤 Bantuan ABCD"}
              </button>
            `;
          }
        }

        let answerAreaHtml = "";
        if (allowAids && state.kotobaRecallBridge === "blocks" && recallDir === "id2jp" && !state.kotobaRecallAnswered) {
          const pickedText = state.kotobaBlockPicked.map((i) => (state.kotobaBlockPool[i] ? state.kotobaBlockPool[i].text : "")).join("");
          answerAreaHtml = `
            <div class="kotoba-blocks-card">
              <div class="kotoba-block-answer" aria-live="polite">${pickedText ? state.kotobaBlockPicked.map((i) => `<button type="button" class="kotoba-block is-picked" data-kblock-remove="${i}">${esc(state.kotobaBlockPool[i] ? state.kotobaBlockPool[i].text : "")}</button>`).join("") : `<span class="kotoba-block-placeholder">Ketuk blok kana di bawah…</span>`}</div>
              <div class="kotoba-block-pool">
                ${state.kotobaBlockPool.map((b, i) => `<button type="button" class="kotoba-block" data-kblock="${i}" ${state.kotobaBlockPicked.includes(i) ? "disabled" : ""}>${esc(b.text)}</button>`).join("")}
              </div>
              <div class="quiz-nav-row">
                <button type="button" class="btn-secondary" id="btnKotobaBlockUndo" ${state.kotobaBlockPicked.length ? "" : "disabled"}>↩ Hapus</button>
                <button type="button" class="btn-primary" id="btnKotobaBlockSubmit" ${pickedText ? "" : "disabled"}>Cek Susunan</button>
              </div>
            </div>
          `;
        } else if (allowAids && state.kotobaRecallBridge === "mcq" && recallDir === "jp2id" && !state.kotobaRecallAnswered) {
          answerAreaHtml = `
            <div class="options-grid">
              ${state.kotobaMcqOptions.map((opt, idx) => `
                <div class="option-row">
                  <button type="button" class="option-btn" data-krecall-mcq="${idx}">
                    <span class="option-key">${idx + 1}</span>
                    <div class="option-content"><span>${esc(opt.arti)}</span></div>
                  </button>
                </div>
              `).join("")}
            </div>
          `;
        } else if (!state.kotobaRecallAnswered) {
          answerAreaHtml = `
            <form class="input-quiz-form" id="kotobaRecallForm">
              <input
                type="text"
                class="quiz-text-input"
                id="kotobaRecallInput"
                value="${esc(state.kotobaRecallInput)}"
                placeholder="${recallDir === "jp2id" ? "Ketik arti bahasa Indonesia…" : "Ketik Romaji atau Kana…"}"
                autocomplete="off"
                autocapitalize="off"
                autocorrect="off"
                spellcheck="false"
                enterkeyhint="done"
              >
              <button type="submit" class="btn-primary">Cek Hafalan</button>
            </form>
          `;
        }

        const copyLockHtml = state.kotobaRecallCopyLockPending ? `
          <div class="feedback-box is-wrong" style="margin-top:10px;">
            <div class="feedback-title">🔒 Kunci Ketik Ulang</div>
            <p class="feedback-explain">Ketik ulang jawaban benar di bawah untuk membuka tombol Lanjut.</p>
            <form class="input-quiz-form" id="kotobaRecallCopyForm">
              <input
                type="text"
                class="quiz-text-input ${state.kotobaRecallCopyLockOk ? "is-correct" : ""}"
                id="kotobaRecallCopyInput"
                value="${esc(state.kotobaRecallCopyLockInput)}"
                placeholder="${recallDir === "jp2id" ? "Ketik ulang arti yang benar…" : "Ketik ulang kata Jepang yang benar…"}"
                autocomplete="off"
                spellcheck="false"
              >
              <button type="submit" class="btn-primary">Buka Lanjut</button>
            </form>
          </div>
        ` : "";

        stageHtml = `
          <div class="kotoba-hud">
            <span>Soal <strong>${state.kotobaIdx + 1}</strong> dari <strong>${total}</strong> (Bab ${cur.bab})</span>
            ${roundPillHtml}
            <span class="streak-pill">🔥 Streak: ${state.kotobaStreak}</span>
          </div>
          <div class="progress-track" style="margin-top: 8px; margin-bottom: 14px;">
            <div class="progress-fill" style="width: ${Math.round(((state.kotobaIdx + (state.kotobaRecallAnswered ? 1 : 0)) / total) * 100)}%"></div>
          </div>
          ${roundNoticeHtml}

          <div class="quiz-card">
            <div class="quiz-tag-row">
              <span class="quiz-type-badge">${isRecallFinal ? "🏆 Kuis Akhir" : "✍️ Tes Hafalan Ketik"} · ${dirLabel} · Bab ${cur.bab}${kotobaEditionBadgeHtml(cur)}</span>
              ${showAnswerTts ? ttsBtnHtml(cur.kana) : ""}
            </div>
            <div class="kotoba-recall-badges">${retryBadge}${hintBadge}</div>
            ${recallDir === "jp2id" ? `
              <div class="quiz-prompt">${esc(cur.kana)} ${shouldShowKotobaQuizKanji(cur) ? `(${esc(cur.kanji)})` : ""}</div>
              <p class="quiz-sub">Ketik arti bahasa Indonesia dari ingatan:</p>
            ` : `
              <div class="quiz-prompt" style="font-family:var(--font-body);">${esc(cur.arti)}</div>
              <p class="quiz-sub">Ketik bahasa Jepangnya dari ingatan (boleh <strong>Romaji</strong> maupun <strong>Kana/Kanji</strong>):</p>
            `}

            ${allowAids ? `<div class="kotoba-recall-tools">${bridgeToggleHtml}${recallDir === "id2jp" ? "" : `<span class="kbd-hint">Tanpa hint huruf untuk arah ini.</span>`}</div>` : ""}
            ${hintHtml}
            ${answerAreaHtml}

            ${state.kotobaRecallAnswered ? `
              <div class="feedback-box ${state.kotobaRecallOk ? "is-correct" : "is-wrong"}">
                <div class="feedback-title">${state.kotobaRecallOk ? "✓ Hafalan Tepat!" : "✕ Belum tepat — catat jawabannya:"}</div>
                <p class="feedback-explain">
                  ${cur.emoji && state.kotobaEmojiSize !== "off" ? `${cur.emoji} ` : ""}<strong class="jp">${esc(cur.kana)}</strong> ${cur.kanji ? `(${esc(cur.kanji)})` : ""} · <span class="romaji">${esc(cur.romaji)}</span> = <strong>${esc(cur.arti)}</strong>
                </p>
                ${state.kotobaRecallHintUsed ? `<p class="kbd-hint">Kartu ini masuk daftar Target Ulang (perlu bersih tanpa hint).</p>` : ""}
              </div>
              ${copyLockHtml}
              ${!state.kotobaRecallCopyLockPending ? `
                <div class="quiz-nav-row">
                  <span class="kbd-hint">Tekan Enter untuk lanjut</span>
                  <button type="button" class="btn-primary" id="btnNextKotobaRecall">
                    ${state.kotobaIdx + 1 < total ? "Soal Berikutnya →" : "Lihat Hasil Akhir →"}
                  </button>
                </div>
              ` : ""}
            ` : ""}
          </div>
        `;
      } else {
        // MCQ or EMOJI GUESS
        ensureKotobaMcqOptionsForCard(cur);
        const isEmojiMode = qKind === "emoji" && !!cur.emoji;
        const askJp = !isEmojiMode && state.kotobaDir !== "id2jp";
        const answered = state.kotobaMcqPicked !== null;
        const isRight = answered && state.kotobaMcqPicked === state.kotobaMcqCorrectIdx;
        const repeatNoticeHtml = kotobaRepeatNoticeHtml(cur, {
          sessionRepeat: state.kotobaIsWrongRetry && !cur._retry
        });
        stageHtml = `
          <div class="kotoba-hud">
            <span>Soal <strong>${state.kotobaIdx + 1}</strong> dari <strong>${total}</strong> (Bab ${cur.bab})</span>
            ${roundPillHtml}
            <span class="streak-pill">🔥 Streak: ${state.kotobaStreak}</span>
          </div>
          <div class="progress-track" style="margin-top: 8px; margin-bottom: 14px;">
            <div class="progress-fill" style="width: ${Math.round(((state.kotobaIdx + (answered ? 1 : 0)) / total) * 100)}%"></div>
          </div>
          ${roundNoticeHtml}

          <div class="quiz-card">
            <div class="quiz-tag-row">
              <span class="quiz-type-badge">${isEmojiMode ? `😀 Tebak dari Emot · Bab ${cur.bab}` : `${state.kotobaMode === "final" ? "🏆 Kuis Akhir Kotoba" : "⚡ Kuis Kotoba"} · Bab ${cur.bab}`}${kotobaEditionBadgeHtml(cur)}</span>
              ${askJp || isEmojiMode ? ttsBtnHtml(cur.kana) : ""}
            </div>
            ${repeatNoticeHtml ? `<div class="kotoba-recall-badges kotoba-repeat-notice">${repeatNoticeHtml}</div>` : ""}

            ${isEmojiMode ? `
              <div class="fc-quiz-emoji" aria-hidden="true">${cur.emoji}</div>
              <div class="quiz-prompt" style="font-family:var(--font-body);">Apa bahasa Jepang untuk emot &amp; arti "${esc(cur.arti)}"?</div>
              <p class="quiz-sub">Pilih kata Jepang yang paling tepat (klik 🔊 untuk dengar audio petunjuk):</p>
            ` : askJp ? `
              <div class="quiz-prompt">${esc(cur.kana)} ${shouldShowKotobaQuizKanji(cur) ? `(${esc(cur.kanji)})` : ""}</div>
              ${showPromptRomaji ? `<span class="romaji quiz-prompt-romaji">${esc(cur.romaji)}</span>` : ""}
              <p class="quiz-sub">Pilih arti bahasa Indonesia yang tepat:</p>
            ` : `
              ${getKotobaPromptEmojiHtml(cur, "mcq")}
              <div class="quiz-prompt" style="font-family:var(--font-body);">${esc(cur.arti)}</div>
              <p class="quiz-sub">Pilih kata bahasa Jepang yang tepat:</p>
            `}

            <div class="options-grid">
              ${state.kotobaMcqOptions.map((opt, idx) => {
                let cls = "";
                if (answered) {
                  if (idx === state.kotobaMcqCorrectIdx) cls = "is-correct";
                  else if (idx === state.kotobaMcqPicked) cls = "is-wrong";
                }
                const optShowsJp = isEmojiMode || !askJp;
                return `
                  <div class="option-row">
                    <button type="button" class="option-btn ${cls}" data-kmcq="${idx}" ${answered ? "disabled" : ""}>
                      <span class="option-key">${idx + 1}</span>
                      <div class="option-content">
                        <span class="option-jp">${esc(optShowsJp ? `${opt.kana}${shouldShowKotobaQuizKanji(opt) ? ` (${opt.kanji})` : ""}` : opt.arti)}</span>
                        ${optShowsJp && showOptionRomaji ? `<span class="romaji">${esc(opt.romaji)}</span>` : ""}
                      </div>
                    </button>
                    ${optShowsJp ? ttsBtnHtml(opt.kana, "tts-btn-opt") : ""}
                  </div>
                `;
              }).join("")}
            </div>

            ${answered ? `
              <div class="feedback-box ${isRight ? "is-correct" : "is-wrong"}">
                <div class="feedback-title">${isRight ? "✓ Tepat sekali!" : "✕ Belum tepat:"}</div>
                <p class="feedback-explain">
                  ${cur.emoji && state.kotobaEmojiSize !== "off" ? `${cur.emoji} ` : ""}<strong class="jp">${esc(cur.kana)}</strong> ${cur.kanji ? `(${esc(cur.kanji)})` : ""} [${esc(cur.romaji)}] = <strong>${esc(cur.arti)}</strong> (Bab ${cur.bab}).
                </p>
              </div>
              <div class="quiz-nav-row">
                <span class="kbd-hint">Pintasan: 1–4 pilih · Enter lanjut</span>
                <button type="button" class="btn-primary" id="btnNextKotobaMcq">
                  ${state.kotobaIdx + 1 < total ? "Soal Berikutnya →" : "Lihat Hasil Akhir →"}
                </button>
              </div>
            ` : ""}
          </div>
        `;
      }
    }

    const babTuntasCnt = ALL_CHAPTERS.filter((c) => prof.kotoba.chapterScores[c.num] && prof.kotoba.chapterScores[c.num].bestPct >= 80).length;
    const recallAchStripHtml = isRecallModeView ? `
      <div class="kotoba-setting-group" style="margin-top:10px; grid-column:1 / -1;">
        <span class="kotoba-setting-label">🏅 Achievement Khusus Kotoba Isian (Terpisah dari ABCD) · ${recallAch.unlockedCount}/${recallAch.totalAchievements} Terbuka · ${recallAch.babTuntasCount}/25 Bab Tuntas · Ketik Hafal: ${recallAch.masteredCount}/${recallAch.totalCards}</span>
        <div class="kotoba-setting-pills">
          ${recallAch.achievements.map((a) => `
            <span class="zone-pill ${a.unlocked ? "zone-green" : "zone-neutral"}" title="${esc(a.desc)} (${esc(a.progressText)})">
              ${a.icon} ${esc(a.title)} · ${a.unlocked ? "✓" : esc(a.progressText)}
            </span>
          `).join("")}
        </div>
      </div>
    ` : "";

    ws.innerHTML = `
      <section class="chapter-header ${romajiOffCls}">
        <div class="chapter-header-top">
          <span class="zone-pill zone-green">KOTOBA ARENA · BAB 1–25 (${allCount} KATA)</span>
          ${curBabScore ? `<span class="zone-pill ${curBabScore.bestPct >= 80 ? "zone-green" : "zone-amber"}">${curBabScore.bestPct >= 80 ? "✓ ABCD Tuntas" : "Skor ABCD"} Bab ${curBabNum}: ${curBabScore.bestPct}%</span>` : ""}
          ${curBabRecallScore ? `<span class="zone-pill ${curBabRecallScore.bestPct >= 80 ? "zone-green" : "zone-amber"}">${curBabRecallScore.bestPct >= 80 ? "✓ Isian Tuntas" : "Skor Isian"} Bab ${curBabNum}: ${curBabRecallScore.bestPct}%</span>` : ""}
          <span class="zone-pill zone-neutral">ABCD: ${babTuntasCnt}/25 Bab · Hafal ${activeMasteredCount}/${allCount}</span>
          <span class="zone-pill ${recallAch.unlockedCount > 0 ? "zone-green" : "zone-neutral"}">✍️ Isian: ${recallAch.babTuntasCount}/25 Bab · 🏅 ${recallAch.unlockedCount}/${recallAch.totalAchievements} Ach · ${recallAch.masteredCount}/${recallAch.totalCards}</span>
        </div>
        <h1 class="page-title">🃏 Kotoba Flashcard, Emot Visual, Tes Hafalan Ketik, &amp; Kuis Akhir</h1>
        <p class="page-lead">
          ${state.showEd1Archive && state.kotobaMode !== "final"
            ? `Menampilkan <strong>${allCount} kosakata Bab 1–25</strong>: <strong>Edisi 2 di paling atas</strong> + <strong>Arsip Edisi 1 di bawah</strong> (khusus referensi/latihan tambahan, tidak pernah masuk Kuis Akhir).`
            : `Fokus penuh pada <strong>${allCount} kosakata resmi Edisi 2 (Bab 1–25)</strong> yang masuk Tes Akhir. Istilah usang Edisi 1 disembunyikan (bisa dibuka lewat tombol <em>Arsip Ed. 1</em> bila diperlukan).`}
        </p>

        <div class="kotoba-controls-card">
          <div class="kotoba-filter-row">
            <label style="font-size:13px; font-weight:700; display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
              <span>Pilih Dek Bab:</span>
              <select class="kotoba-select" id="selKotobaScope">${scopeOptions}</select>
            </label>
            <div class="mode-switch-btns">
              ${savedWrongForScope.length > 0 ? `<button type="button" class="pill-btn chip-red" id="btnKotobaHeaderWrong">🔁 Salah Tersimpan (${savedWrongForScope.length})</button>` : ""}
              <button type="button" class="pill-btn" id="btnKotobaReshuffle">🔀 Acak Dek</button>
            </div>
          </div>

          <div class="kotoba-bab-strip" aria-label="Pilih cepat per Bab 1 sampai 25">
            <button type="button" class="kotoba-bab-pill ${state.kotobaScope === "all" ? "is-active" : ""}" data-kbab-pick="all">Semua</button>
            <button type="button" class="kotoba-bab-pill ${state.kotobaScope === "review" ? "is-active" : ""}" data-kbab-pick="review">🔁 Ulang (${prof.kotoba.reviewIds.length})</button>
            ${Array.from({ length: 25 }, (_, i) => i + 1).map((b) => {
              const list = (KOTOBA_BY_BAB[b] || []).filter((w) => allowEd1 || isKotobaEd2(w));
              let isDone = false;
              if (isRecallModeView) {
                isDone = getKotobaRecallBabStatus(b, prof.kotoba, ed2ByBab[b] || []).isTuntas;
              } else {
                const allKnown = list.length > 0 && list.every((w) => masteredSet.has(w.id));
                const sc = prof.kotoba.chapterScores[b];
                isDone = allKnown || !!(sc && sc.bestPct >= 80);
              }
              return `<button type="button" class="kotoba-bab-pill ${state.kotobaScope === String(b) ? "is-active" : ""} ${isDone ? "is-done" : ""}" data-kbab-pick="${b}">${isDone ? "✓ " : ""}Bab ${b}</button>`;
            }).join("")}
          </div>

          ${state.kotobaScope !== "review" ? `
            <div class="kotoba-pool-strip" aria-label="Filter Hafalan Per-Bab">
              <span class="kotoba-setting-label" style="margin-right:4px;">Filter ${esc(scopeTitleShort)}:</span>
              <button type="button" class="filter-chip ${state.kotobaPoolFilter === "all" ? "is-active" : ""}" data-kpool="all">Semua (${poolCounts.all})</button>
              <button type="button" class="filter-chip ${state.kotobaPoolFilter === "unmastered" ? "is-active" : ""}" data-kpool="unmastered">🎯 Belum Hafal (${poolCounts.unmastered})</button>
              <button type="button" class="filter-chip ${state.kotobaPoolFilter === "review" ? "is-active" : ""}" data-kpool="review">🔁 Ditandai Ulang (${poolCounts.review})</button>
            </div>
          ` : ""}

          <div class="mode-tabs" style="margin-top:0;" role="tablist">
            <button type="button" class="mode-tab ${state.kotobaMode === "flip" ? "is-active" : ""}" data-kmode="flip">🃏 Flip Kartu</button>
            <button type="button" class="mode-tab ${state.kotobaMode === "quiz" ? "is-active" : ""}" data-kmode="quiz">⚡ Kuis Kotoba (1–50)</button>
            <button type="button" class="mode-tab ${state.kotobaMode === "recall" ? "is-active" : ""}" data-kmode="recall">✍️ Tes Hafalan Ketik</button>
            <button type="button" class="mode-tab ${state.kotobaMode === "final" ? "is-active" : ""}" data-kmode="final">🏆 Kuis Akhir Kotoba${isSingleBab ? ` Bab ${curBabNum}` : ""}</button>
          </div>

          <div class="kotoba-settings-grid">
            <div class="kotoba-setting-group">
              <span class="kotoba-setting-label">Emot Visual (Kata Konkret)</span>
              <div class="kotoba-setting-pills">
                <button type="button" class="filter-chip ${state.kotobaEmojiSize === "large" ? "is-active" : ""}" data-kemoji="large">Gede (Biar Hafal!)</button>
                <button type="button" class="filter-chip ${state.kotobaEmojiSize === "normal" ? "is-active" : ""}" data-kemoji="normal">Normal</button>
                <button type="button" class="filter-chip ${state.kotobaEmojiSize === "off" ? "is-active" : ""}" data-kemoji="off">OFF</button>
              </div>
            </div>

            <div class="kotoba-setting-group">
              <span class="kotoba-setting-label">Setingan Romaji di Kotoba</span>
              <div class="kotoba-setting-pills">
                <button type="button" class="filter-chip ${state.kotobaRomajiMode === "on" ? "is-active" : ""}" data-krom="on">Romaji: ON</button>
                <button type="button" class="filter-chip ${state.kotobaRomajiMode === "back" ? "is-active" : ""}" data-krom="back">Intip di Jawaban</button>
                <button type="button" class="filter-chip ${state.kotobaRomajiMode === "off" ? "is-active" : ""}" data-krom="off">OFF (Murni Kana)</button>
              </div>
            </div>

            <div class="kotoba-setting-group">
              ${state.kotobaMode === "recall" ? `
                <span class="kotoba-setting-label">Jumlah Soal Isian (Custom)</span>
                <div class="kotoba-setting-pills">
                  ${[5, 10, 20, 30, 50].map((n) => `
                    <button type="button" class="filter-chip ${state.kotobaRecallCount === n ? "is-active" : ""}" data-krecall-count="${n}">${n}</button>
                  `).join("")}
                  <button type="button" class="filter-chip ${state.kotobaRecallCount === "all" ? "is-active" : ""}" data-krecall-count="all">🗂️ Semua</button>
                  <input type="number" min="1" max="50" id="inpKotobaRecallCount" class="kotoba-count-input" value="${state.kotobaRecallCount === "all" ? "" : state.kotobaRecallCount}" placeholder="Semua" title="Set jumlah soal isian custom (1–50)">
                </div>
              ` : `
                <span class="kotoba-setting-label">Jumlah Soal Kuis (Maks 50)</span>
                <div class="kotoba-setting-pills">
                  ${[10, 20, 30, 50].map((n) => `
                    <button type="button" class="filter-chip ${state.kotobaQuizCount === n ? "is-active" : ""}" data-kcount="${n}">${n}</button>
                  `).join("")}
                  <input type="number" min="1" max="50" id="inpKotobaQuizCount" class="kotoba-count-input" value="${state.kotobaQuizCount}" title="Set jumlah soal (1–50, maks 50)">
                </div>
              `}
            </div>

            <div class="kotoba-setting-group">
              <span class="kotoba-setting-label">${state.kotobaMode === "recall" ? "Arah Tes Hafalan Ketik" : "Arah Uji &amp; Setingan Sesi"}</span>
              <div class="kotoba-setting-pills">
                ${state.kotobaMode === "recall" ? `
                  <button type="button" class="filter-chip ${state.kotobaRecallDir === "id2jp" ? "is-active" : ""}" data-krecall-dir="id2jp">🇮🇩→🇯🇵</button>
                  <button type="button" class="filter-chip ${state.kotobaRecallDir === "jp2id" ? "is-active" : ""}" data-krecall-dir="jp2id">🇯🇵→🇮🇩</button>
                  <button type="button" class="filter-chip ${state.kotobaRecallDir === "mixed" ? "is-active" : ""}" data-krecall-dir="mixed">🔀 Campur 2 Arah</button>
                ` : `
                  <button type="button" class="filter-chip ${state.kotobaDir === "jp2id" ? "is-active" : ""}" data-kdir="jp2id">🇯🇵→🇮🇩</button>
                  <button type="button" class="filter-chip ${state.kotobaDir === "id2jp" ? "is-active" : ""}" data-kdir="id2jp">🇮🇩→🇯🇵</button>
                  <button type="button" class="filter-chip ${state.kotobaDir === "emoji" ? "is-active" : ""}" data-kdir="emoji">😀 Tebak Emot</button>
                `}
                ${state.kotobaMode === "quiz" ? `
                  <button type="button" class="filter-chip ${state.kotobaQuizEmojiOnId2Jp ? "is-active" : ""}" id="btnKotobaQuizEmojiId2Jp" title="Tampilkan emot visual saat soal arah 🇮🇩→🇯🇵">🖼️ Gambar 🇮🇩→🇯🇵: ${state.kotobaQuizEmojiOnId2Jp ? "ON" : "OFF"}</button>
                  <button type="button" class="filter-chip ${state.kotobaAutoRequeue ? "is-active" : ""}" id="btnKotobaAutoRequeue" title="Ulangi otomatis kata yang salah dijawab di sesi ini">🔁 Auto-Retry: ${state.kotobaAutoRequeue ? "ON" : "OFF"}</button>
                ` : ""}
                <button type="button" class="filter-chip ${state.kotobaAutoAudio ? "is-active" : ""}" id="btnKotobaAutoAudio">🔊 Auto: ${state.kotobaAutoAudio ? "ON" : "OFF"}</button>
                <button type="button" class="filter-chip ${state.showEd1Archive ? "is-active" : ""}" id="btnToggleKotobaEd1" title="Tampilkan kosakata arsip Edisi 1 di paling bawah (tidak pernah masuk Kuis Akhir)">📚 Arsip Ed. 1: ${state.showEd1Archive ? "ON" : "OFF"}</button>
              </div>
            </div>

            ${(state.kotobaMode === "quiz" || state.kotobaMode === "recall" || state.kotobaMode === "final") && seenInfo ? `
              <div class="kotoba-setting-group">
                <span class="kotoba-setting-label">🔁 Ronde ${seenInfo.round} · Sudah keluar ${seenInfo.seenInRound}/${seenInfo.total} · Sisa ${seenInfo.remainingInRound} (belum pernah keluar: ${seenInfo.unseenCount})</span>
                <div class="kotoba-setting-pills">
                  <button type="button" class="filter-chip ${state.kotobaPreferRare ? "is-active" : ""}" id="btnKotobaPreferRare" title="Prioritaskan kata yang paling jarang atau belum pernah keluar di mode ini">🎯 Jarang Keluar: ${state.kotobaPreferRare ? "ON" : "OFF"}</button>
                  ${seenInfo.totalSeen > 0 ? `<button type="button" class="filter-chip" id="btnKotobaResetSeen" title="Reset hitungan keluar untuk dek & mode ini">🔄 Reset Riwayat Keluar</button>` : ""}
                </div>
              </div>
            ` : ""}

            ${state.kotobaMode === "recall" ? `
              <div class="kotoba-setting-group">
                <span class="kotoba-setting-label">Pendamping Hafalan Ketik</span>
                <div class="kotoba-setting-pills">
                  <button type="button" class="filter-chip ${state.kotobaAutoRequeue ? "is-active" : ""}" id="btnKotobaAutoRequeue">🔁 Auto-Retry: ${state.kotobaAutoRequeue ? "ON" : "OFF"}</button>
                  <button type="button" class="filter-chip ${state.kotobaRecallCopyLock ? "is-active" : ""}" id="btnKotobaRecallCopyLock">🔒 Copy-Lock: ${state.kotobaRecallCopyLock ? "ON" : "OFF"}</button>
                  <button type="button" class="filter-chip ${state.kotobaRecallAutoKana ? "is-active" : ""}" id="btnKotobaRecallAutoKana">⌨️ Auto-Kana: ${state.kotobaRecallAutoKana ? "ON" : "OFF"}</button>
                </div>
              </div>
            ` : ""}

            ${state.kotobaMode === "flip" ? `
              <div class="kotoba-setting-group">
                <span class="kotoba-setting-label">Tampil Kartu (${isSingleBab ? `Bab ${curBabNum}` : "Dek Ini"})</span>
                <div class="kotoba-setting-pills">
                  ${[["5","🎯 5 Fokus"],["10","10 Kartu"],["15","15 Kartu"],["all","🗂️ Semua"]].map(([val, lbl]) => `
                    <button type="button" class="filter-chip ${getActiveKotobaBatchSize(state.kotobaScope) === val ? "is-active" : ""}" data-kbatch="${val}">${lbl}</button>
                  `).join("")}
                </div>
              </div>
              <div class="kotoba-setting-group">
                <span class="kotoba-setting-label">Reset Hafalan Dek Ini</span>
                <div class="kotoba-setting-pills">
                  <button type="button" class="filter-chip chip-red" id="btnKotobaResetDeckMastery">🔄 Reset Hafal Dek Ini</button>
                </div>
              </div>
            ` : ""}
            ${recallAchStripHtml}
          </div>
        </div>
      </section>

      <div id="chapterBody" class="${romajiOffCls}">${stageHtml}</div>
    `;

    document.getElementById("selKotobaScope").addEventListener("change", (e) => {
      openKotobaFlashcard(e.target.value, state.kotobaMode);
    });
    ws.querySelectorAll("[data-kbab-pick]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openKotobaFlashcard(btn.dataset.kbabPick, state.kotobaMode);
      });
    });
    ws.querySelectorAll("[data-kmode]").forEach((btn) => {
      btn.addEventListener("click", () => openKotobaFlashcard(state.kotobaScope, btn.dataset.kmode));
    });
    ws.querySelectorAll("[data-kemoji]").forEach((btn) => {
      btn.addEventListener("click", () => {
        setKotobaEmojiSize(btn.dataset.kemoji);
        renderKotobaView();
      });
    });
    ws.querySelectorAll("[data-krom]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.kotobaRomajiMode = btn.dataset.krom;
        persistPrefs();
        renderKotobaView();
      });
    });
    ws.querySelectorAll("[data-kcount]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.kotobaQuizCount = clampKotobaQuizCount(btn.dataset.kcount);
        persistPrefs();
        if (state.kotobaMode !== "flip") openKotobaFlashcard(state.kotobaScope, state.kotobaMode);
        else renderKotobaView();
      });
    });
    const inpCount = document.getElementById("inpKotobaQuizCount");
    if (inpCount) {
      inpCount.addEventListener("change", () => {
        state.kotobaQuizCount = clampKotobaQuizCount(inpCount.value);
        inpCount.value = String(state.kotobaQuizCount);
        persistPrefs();
        if (state.kotobaMode !== "flip") openKotobaFlashcard(state.kotobaScope, state.kotobaMode);
        else renderKotobaView();
      });
    }
    ws.querySelectorAll("[data-kdir]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.kotobaDir = btn.dataset.kdir;
        persistPrefs();
        if (state.kotobaMode === "quiz") openKotobaFlashcard(state.kotobaScope, "quiz");
        else { state.kotobaFlipped = false; renderKotobaView(); }
      });
    });
    ws.querySelectorAll("[data-krecall-dir]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.kotobaRecallDir = sanitizeKotobaRecallDir(btn.dataset.krecallDir);
        persistPrefs();
        openKotobaFlashcard(state.kotobaScope, "recall");
      });
    });
    ws.querySelectorAll("[data-krecall-count]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.kotobaRecallCount = sanitizeKotobaRecallCount(btn.dataset.krecallCount);
        persistPrefs();
        openKotobaFlashcard(state.kotobaScope, "recall");
      });
    });
    const inpRecallCount = document.getElementById("inpKotobaRecallCount");
    if (inpRecallCount) {
      inpRecallCount.addEventListener("change", () => {
        state.kotobaRecallCount = sanitizeKotobaRecallCount(inpRecallCount.value);
        inpRecallCount.value = state.kotobaRecallCount === "all" ? "" : String(state.kotobaRecallCount);
        persistPrefs();
        openKotobaFlashcard(state.kotobaScope, "recall");
      });
    }
    const btnPreferRare = document.getElementById("btnKotobaPreferRare");
    if (btnPreferRare) {
      btnPreferRare.addEventListener("click", () => {
        state.kotobaPreferRare = !state.kotobaPreferRare;
        persistPrefs();
        openKotobaFlashcard(state.kotobaScope, state.kotobaMode);
      });
    }
    const btnResetSeen = document.getElementById("btnKotobaResetSeen");
    if (btnResetSeen) {
      btnResetSeen.addEventListener("click", () => {
        const p = activeProfile();
        ensureProfileKotoba(p);
        const modeKey = state.kotobaMode;
        if (modeKey === "quiz" || modeKey === "recall" || modeKey === "final") {
          const seenMap = p.kotoba.seenCounts[modeKey] || {};
          (state.kotobaFullPool || []).forEach((w) => {
            if (w && w.id) delete seenMap[w.id];
          });
          state.kotobaRoundNotice = null;
          persistProfiles();
          openKotobaFlashcard(state.kotobaScope, state.kotobaMode);
        }
      });
    }
    ws.querySelectorAll("[data-kbatch]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const val = sanitizeKotobaBatchSize(btn.dataset.kbatch);
        state.kotobaBatchByScope[state.kotobaScope] = val;
        state.kotobaGridPage = 0;
        state.kotobaFlippedMap = {};
        persistPrefs();
        renderKotobaView();
      });
    });
    const btnResetDeck = document.getElementById("btnKotobaResetDeckMastery");
    if (btnResetDeck) {
      btnResetDeck.addEventListener("click", () => {
        const p = activeProfile();
        ensureProfileKotoba(p);
        const deckIds = new Set((state.kotobaFullPool || []).map((w) => w.id));
        p.kotoba.masteredIds = p.kotoba.masteredIds.filter((id) => !deckIds.has(id));
        p.kotoba.reviewIds = p.kotoba.reviewIds.filter((id) => !deckIds.has(id));
        persistProfiles();
        openKotobaFlashcard(state.kotobaScope, "flip");
      });
    }
    document.getElementById("btnKotobaAutoAudio").addEventListener("click", () => {
      state.kotobaAutoAudio = !state.kotobaAutoAudio;
      persistPrefs();
      renderKotobaView();
    });
    const btnQuizEmojiId2Jp = document.getElementById("btnKotobaQuizEmojiId2Jp");
    if (btnQuizEmojiId2Jp) {
      btnQuizEmojiId2Jp.addEventListener("click", () => {
        state.kotobaQuizEmojiOnId2Jp = !state.kotobaQuizEmojiOnId2Jp;
        persistPrefs();
        renderKotobaView();
      });
    }
    const btnAutoRetry = document.getElementById("btnKotobaAutoRequeue");
    if (btnAutoRetry) {
      btnAutoRetry.addEventListener("click", () => {
        state.kotobaAutoRequeue = !state.kotobaAutoRequeue;
        persistPrefs();
        renderKotobaView();
      });
    }
    const btnRecallCopyLock = document.getElementById("btnKotobaRecallCopyLock");
    if (btnRecallCopyLock) {
      btnRecallCopyLock.addEventListener("click", () => {
        state.kotobaRecallCopyLock = !state.kotobaRecallCopyLock;
        persistPrefs();
        renderKotobaView();
      });
    }
    const btnRecallAutoKana = document.getElementById("btnKotobaRecallAutoKana");
    if (btnRecallAutoKana) {
      btnRecallAutoKana.addEventListener("click", () => {
        state.kotobaRecallAutoKana = !state.kotobaRecallAutoKana;
        persistPrefs();
        renderKotobaView();
      });
    }
    const btnToggleKotobaEd1 = document.getElementById("btnToggleKotobaEd1");
    if (btnToggleKotobaEd1) {
      btnToggleKotobaEd1.addEventListener("click", () => {
        state.showEd1Archive = !state.showEd1Archive;
        persistPrefs();
        openKotobaFlashcard(state.kotobaScope, state.kotobaMode);
      });
    }
    document.getElementById("btnKotobaReshuffle").addEventListener("click", () => {
      openKotobaFlashcard(state.kotobaScope, state.kotobaMode);
    });
    const btnHeadWrong = document.getElementById("btnKotobaHeaderWrong");
    if (btnHeadWrong) {
      btnHeadWrong.addEventListener("click", () => {
        openKotobaFlashcard(state.kotobaScope, state.kotobaMode === "flip" ? "final" : state.kotobaMode, savedWrongForScope);
      });
    }

    const btnStartBab1 = document.getElementById("btnKotobaStartBab1");
    if (btnStartBab1) btnStartBab1.addEventListener("click", () => openKotobaFlashcard("1", state.kotobaMode));
    const btnShowAllPool = document.getElementById("btnKotobaShowAllPool");
    if (btnShowAllPool) {
      btnShowAllPool.addEventListener("click", () => {
        state.kotobaPoolFilter = "all";
        openKotobaFlashcard(state.kotobaScope, state.kotobaMode);
      });
    }
    ws.querySelectorAll("[data-kpool]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.kotobaPoolFilter = sanitizeKotobaPoolFilter(btn.dataset.kpool);
        openKotobaFlashcard(state.kotobaScope, state.kotobaMode);
      });
    });
    const btnRetrySesWrong = document.getElementById("btnKotobaRetrySessionWrong");
    if (btnRetrySesWrong) {
      btnRetrySesWrong.addEventListener("click", () => {
        openKotobaFlashcard(state.kotobaScope, state.kotobaMode, state.kotobaSessionWrongIds);
      });
    }
    const btnNextBatch = document.getElementById("btnKotobaNextBatch");
    if (btnNextBatch) {
      btnNextBatch.addEventListener("click", () => {
        state.kotobaBatchOffset += deck.length;
        state.kotobaDeck = sliceKotobaBatch();
        state.kotobaIdx = 0;
        state.kotobaFlipped = false;
        state.kotobaSessionKnown = 0;
        state.kotobaSessionReview = 0;
        state.kotobaSessionWrongIds = [];
        state.kotobaRequeueCounts = {};
        state.kotobaRetryState = {};
        state.kotobaConsecutiveWrong = {};
        resetKotobaRecallQuestionState();
        renderKotobaView();
      });
    }
    const btnGoFinalFinish = document.getElementById("btnKotobaGoFinalFromFinish");
    if (btnGoFinalFinish) btnGoFinalFinish.addEventListener("click", () => openKotobaFlashcard(state.kotobaScope, "final"));
    const btnReplay = document.getElementById("btnKotobaReplay");
    if (btnReplay) btnReplay.addEventListener("click", () => openKotobaFlashcard(state.kotobaScope, state.kotobaMode));
    const btnDrillSaved = document.getElementById("btnKotobaDrillSavedWrong");
    if (btnDrillSaved) {
      btnDrillSaved.addEventListener("click", () => openKotobaFlashcard(state.kotobaScope, "final", savedWrongForScope));
    }

    if (state.kotobaMode === "flip") {
      renderKotobaFlipGrid();
      const btnOpenAll = document.getElementById("btnKotobaFlipAllOpen");
      if (btnOpenAll) {
        btnOpenAll.addEventListener("click", () => {
          const { visible } = getKotobaGridPageInfo(getFilteredKotobaFlipPool());
          visible.forEach((w) => { state.kotobaFlippedMap[w.id] = true; });
          renderKotobaFlipGrid();
        });
      }
      const btnCloseAll = document.getElementById("btnKotobaFlipAllClose");
      if (btnCloseAll) {
        btnCloseAll.addEventListener("click", () => {
          const { visible } = getKotobaGridPageInfo(getFilteredKotobaFlipPool());
          visible.forEach((w) => { state.kotobaFlippedMap[w.id] = false; });
          renderKotobaFlipGrid();
        });
      }
      const btnFlipEmoji = document.getElementById("btnKotobaFlipEmoji");
      if (btnFlipEmoji) {
        btnFlipEmoji.addEventListener("click", () => {
          toggleKotobaEmojiVisibility();
          renderKotobaView();
        });
      }
      ws.querySelectorAll("[data-kgrid-filter]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.kotobaGridFilter = btn.dataset.kgridFilter;
          state.kotobaGridPage = 0;
          renderKotobaView();
        });
      });
      const inpSearch = document.getElementById("inpKotobaSearch");
      if (inpSearch) {
        inpSearch.addEventListener("input", () => {
          state.kotobaSearch = inpSearch.value;
          state.kotobaFocusId = "";
          state.kotobaGridPage = 0;
          renderKotobaFlipGrid();
        });
      }
      const btnGlobalToggle = document.getElementById("btnKotobaGlobalToggle");
      if (btnGlobalToggle) {
        btnGlobalToggle.addEventListener("click", () => {
          state.kotobaSearchGlobal = !state.kotobaSearchGlobal;
          state.kotobaGridPage = 0;
          btnGlobalToggle.classList.toggle("is-active", state.kotobaSearchGlobal);
          btnGlobalToggle.setAttribute("aria-pressed", String(state.kotobaSearchGlobal));
          renderKotobaFlipGrid();
        });
      }
      ws.querySelectorAll("[data-ksearch-dir]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.kotobaSearchDir = sanitizeKotobaSearchDir(btn.dataset.ksearchDir);
          state.kotobaGridPage = 0;
          ws.querySelectorAll("[data-ksearch-dir]").forEach((b) => {
            b.classList.toggle("is-active", b.dataset.ksearchDir === state.kotobaSearchDir);
          });
          renderKotobaFlipGrid();
        });
      });
    }

    const btnRev = document.getElementById("btnJudgeReview");
    if (btnRev) btnRev.addEventListener("click", () => markKotobaCard(false));
    const btnKwn = document.getElementById("btnJudgeKnown");
    if (btnKwn) btnKwn.addEventListener("click", () => markKotobaCard(true));

    ws.querySelectorAll("[data-kmcq]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (state.kotobaMcqPicked !== null) return;
        state.kotobaMcqPicked = Number(btn.dataset.kmcq);
        if (state.kotobaAutoAudio && cur) speakJapanese(cur.kana);
        renderKotobaView();
      });
    });
    const btnNextMcq = document.getElementById("btnNextKotobaMcq");
    if (btnNextMcq) {
      btnNextMcq.addEventListener("click", () => {
        markKotobaCard(state.kotobaMcqPicked === state.kotobaMcqCorrectIdx);
      });
    }

    const recallForm = document.getElementById("kotobaRecallForm");
    const recallInput = document.getElementById("kotobaRecallInput");
    if (recallInput && !state.kotobaRecallAnswered && window.innerWidth > 820) recallInput.focus();
    if (recallForm) {
      recallForm.addEventListener("submit", (e) => {
        e.preventDefault();
        if (!state.kotobaRecallAnswered) submitKotobaRecall(recallInput.value);
      });
    }
    if (recallInput) {
      recallInput.addEventListener("input", () => {
        const card = state.kotobaDeck[state.kotobaIdx];
        const dir = getKotobaRecallDirForCard(card);
        let next = recallInput.value;
        if (state.kotobaRecallAutoKana && dir === "id2jp") {
          next = convertLiveRomajiInput(next);
          if (next !== recallInput.value) {
            recallInput.value = next;
            try { recallInput.setSelectionRange(next.length, next.length); } catch {}
          }
        }
        state.kotobaRecallInput = next;
      });
    }
    const btnHint = document.getElementById("btnKotobaRecallHint");
    if (btnHint) {
      btnHint.addEventListener("click", () => {
        const card = state.kotobaDeck[state.kotobaIdx];
        const hint = buildKotobaHintState(card, state.kotobaRecallHintClicks + 1);
        state.kotobaRecallHintClicks = hint.clicks;
        if (hint.clicks > 0) state.kotobaRecallHintUsed = true;
        renderKotobaView();
      });
    }
    ws.querySelectorAll("[data-kbridge]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const bridge = btn.dataset.kbridge === "blocks" || btn.dataset.kbridge === "mcq" ? btn.dataset.kbridge : "type";
        state.kotobaRecallBridge = bridge;
        state.kotobaBlockForId = "";
        state.kotobaBlockPicked = [];
        if (bridge === "mcq") prepareKotobaMcqOptions();
        renderKotobaView();
      });
    });
    ws.querySelectorAll("[data-kblock]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.kblock);
        if (!Number.isFinite(idx) || state.kotobaBlockPicked.includes(idx)) return;
        state.kotobaBlockPicked.push(idx);
        renderKotobaView();
      });
    });
    ws.querySelectorAll("[data-kblock-remove]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.kblockRemove);
        state.kotobaBlockPicked = state.kotobaBlockPicked.filter((x) => x !== idx);
        renderKotobaView();
      });
    });
    const btnBlockUndo = document.getElementById("btnKotobaBlockUndo");
    if (btnBlockUndo) {
      btnBlockUndo.addEventListener("click", () => {
        state.kotobaBlockPicked.pop();
        renderKotobaView();
      });
    }
    const btnBlockSubmit = document.getElementById("btnKotobaBlockSubmit");
    if (btnBlockSubmit) {
      btnBlockSubmit.addEventListener("click", () => {
        const card = state.kotobaDeck[state.kotobaIdx];
        const dir = getKotobaRecallDirForCard(card);
        const assembled = state.kotobaBlockPicked.map((i) => (state.kotobaBlockPool[i] ? state.kotobaBlockPool[i].text : "")).join("");
        const ok = isKotobaRecallAnswerCorrect(assembled, card, dir);
        state.kotobaRecallInput = assembled;
        finalizeKotobaRecallAnswer(ok, { bridge: true });
      });
    }
    ws.querySelectorAll("[data-krecall-mcq]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (state.kotobaRecallAnswered) return;
        const pick = Number(btn.dataset.krecallMcq);
        const ok = pick === state.kotobaMcqCorrectIdx;
        state.kotobaMcqPicked = pick;
        finalizeKotobaRecallAnswer(ok, { bridge: true });
      });
    });
    const recallCopyForm = document.getElementById("kotobaRecallCopyForm");
    if (recallCopyForm) {
      const copyInput = document.getElementById("kotobaRecallCopyInput");
      if (copyInput) {
        copyInput.focus();
        copyInput.addEventListener("input", () => {
          const card = state.kotobaDeck[state.kotobaIdx];
          const dir = getKotobaRecallDirForCard(card);
          let next = copyInput.value;
          if (state.kotobaRecallAutoKana && dir === "id2jp") {
            next = convertLiveRomajiInput(next);
            if (next !== copyInput.value) {
              copyInput.value = next;
              try { copyInput.setSelectionRange(next.length, next.length); } catch {}
            }
          }
          state.kotobaRecallCopyLockInput = next;
        });
      }
      recallCopyForm.addEventListener("submit", (e) => {
        e.preventDefault();
        submitKotobaRecallCopy(copyInput ? copyInput.value : "");
      });
    }
    const btnNextRecall = document.getElementById("btnNextKotobaRecall");
    if (btnNextRecall) {
      btnNextRecall.addEventListener("click", () => {
        const card = state.kotobaDeck[state.kotobaIdx];
        markKotobaCard(state.kotobaRecallOk, {
          dir: getKotobaRecallDirForCard(card),
          hintUsed: state.kotobaRecallHintUsed,
          bridgeUsed: state.kotobaRecallBridgeUsed
        });
      });
    }
  }

  return {
    toggleKotobaEmojiVisibility,
    getKotobaRecallDirForCard,
    getActiveKotobaQuestionKind,
    openKotobaFlashcard,
    markKotobaCard,
    getFilteredKotobaFlipPool,
    getKotobaGridPageInfo,
    renderKotobaFlipGrid,
    renderKotobaView
  };
}
