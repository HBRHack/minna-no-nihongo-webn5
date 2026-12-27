/**
 * Modul View Bab Minna no Nihongo N5 (Zero-Build Native ES Module)
 * Diekstrak dari web/app.js (Fase 4):
 * - renderChapterView & openChapter
 * - Materi, Lab Bab 17, Kaiwa (+ auto-play), Dokkai (3 sesi), Choukai (+ AudioGate & 3 sesi)
 * - Helper 5 Urutan Manusiawi (nonExamples, miniCheck)
 *
 * Pola arsitektur: Context Injection (0 circular import ke app.js).
 */
export function createChapterView(ctx) {
  const {
    assessN5AudioSupport,
    calcN5SpeechSafetyTimeoutMs,
    esc,
    formatJpHtml,
    formatPromptHtml,
    formatRomajiHtml,
    jpFuriganaToRomaji,
    ensureExtendedProfileFields,
    recordProfileHistory,
    getQuestionQuickAnswer,
    renderOptionBreakdownHtml,
    isKotobaEd2,
    isKotobaArchiveEd1,
    orderKotobaEd2First,
    kotobaEditionBadgeHtml,
    getSkillSessions,
    recordSkillSessionScore,
    summarizeSkillBabProgress
  } = window.MNN_SHARED || {};

  const { state } = ctx;
  const {
    ZONE_META,
    KAIWA_CASUAL,
    KAIWA_BOOK_QUIZ,
    CHOUKAI_BY_BAB,
    DOKKAI_BY_BAB,
    KOTOBA_BY_BAB,
    KAIWA_BY_BAB,
    pickSampleIndices,
    getChapter
  } = ctx.data;
  const {
    activeProfile,
    ensureProfileKotoba,
    isTemanMode,
    persistProfiles,
    persistPrefs,
    isMastered
  } = ctx.storage;
  const {
    ttsBtnHtml,
    detectJaVoices,
    resolveJapaneseVoice,
    describeVoiceRouterStatus,
    stopKaiwaPlayback,
    speakJapanese,
    kaiwaPlayback
  } = ctx.audio;
  const { syncRoute, openKotobaFlashcard, openKaiwaCasual } = ctx.nav;
  const {
    updateCheatButtonLabel,
    buildCheatSheetTablesHtml,
    renderSidebar,
    toggleKotobaEmojiVisibility,
    renderQuizBody,
    openProfileModal,
    startDesktopKaiwaQuiz,
    renderDesktopKaiwaQuizHtml,
    wireDesktopKaiwaQuiz,
    renderKaiwaCasualView
  } = ctx.ui;

  // ===== BUKA SATU BAB =====
  function openChapter(num, tab, opts) {
    stopKaiwaPlayback();
    const ch = getChapter(num);
    if (!ch) return;
    const fromHistory = !!(opts && opts.fromHistory);
    const sameChapter = state.view === "chapter" && state.selectedNum === num;
    state.view = "chapter";
    state.selectedNum = num;
    state.activeTab = tab || "materi";
    state.kaiwaQuizActive = false;
    state.labIndex = 0;
    // Saat Back/Forward ke bab yang sama, jangan acak ulang soal & hapus progres.
    if (!(fromHistory && sameChapter)) {
      const isBank = !!ch.bankSize;
      const indices = isBank ? pickSampleIndices(ch) : ch.questions.map((_, i) => i);
      const quizLabel = isBank
        ? `${indices.length} Soal Acak dari Bank ${ch.bankSize} Bab ${ch.num}`
        : `Semua ${ch.questions.length} Soal Murni Bab ${ch.num}`;
      resetQuiz(indices, quizLabel, false);
      state.dokkaiSession = 1;
      state.dokkaiAnswers = {};
      state.choukaiSession = 1;
      state.choukaiIdx = 0;
      state.choukaiAnswers = {};
      state.choukaiShowTranscript = {};
    }
    updateCheatButtonLabel();
    renderSidebar();
    renderChapterView();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function resetQuiz(indices, label, isWrongRetry) {
    state.quizIndices = indices;
    state.quizModeLabel = label;
    state.quizIsWrongRetry = !!isWrongRetry;
    state.currentStep = 0;
    state.answered = false;
    state.selectedOption = null;
    state.inputValue = "";
    state.isCorrectCurrent = false;
    state.results = {};
    state.wrongIds = [];
  }

  function renderChapterView() {
    const ch = getChapter(state.selectedNum);
    if (!ch) return;
    syncRoute();
    const ws = document.getElementById("workspace");
    const prof = activeProfile();
    ensureProfileKotoba(prof);
    const saved = prof.chapters[ch.num];
    const kSaved = prof.kotoba.chapterScores[ch.num];
    const kRecSaved = prof.kotoba.recallChapterScores[ch.num];
    const done = isMastered(ch.num);
    const kDone = !!(kSaved && kSaved.bestPct >= 80);
    const kRecDone = !!(kRecSaved && kRecSaved.bestPct >= 80);
    const teman = isTemanMode();
    const quizInfo = ch.bankSize
      ? `bank ${ch.bankSize} soal murni Bab ${ch.num} (${ch.quizSampleMin}–${ch.quizSampleMax} soal acak per sesi)`
      : `${ch.questions.length} soal latihan murni Bab ${ch.num}`;
    const quizTabLabel = ch.bankSize
      ? `${ch.quizSampleMin}–${ch.quizSampleMax} Acak dari ${ch.bankSize} Soal`
      : `${ch.questions.length} Soal`;

    const dokSessions = DOKKAI_BY_BAB[ch.num] ? getSkillSessions(DOKKAI_BY_BAB[ch.num]) : [];
    const dokTotalQ = dokSessions.reduce((s, x) => s + (x.questions || []).length, 0);
    const dokTabMeta = dokSessions.length > 1 ? `${dokSessions.length} Sesi · ${dokTotalQ} Soal` : dokTotalQ > 0 ? `${dokTotalQ} Soal` : "-";
    const choSessions = CHOUKAI_BY_BAB[ch.num] ? getSkillSessions(CHOUKAI_BY_BAB[ch.num]) : [];
    const choTotalQ = choSessions.reduce((s, x) => s + (x.questions || []).length, 0);
    const choTabMeta = choSessions.length > 1 ? `${choSessions.length} Sesi · ${choTotalQ} Soal` : choTotalQ > 0 ? `${choTotalQ} Soal` : "-";

    ws.innerHTML = `
      <section class="chapter-header">
        <div class="chapter-header-top">
          <span class="zone-pill ${teman ? "zone-neutral" : ZONE_META[ch.zone].cls}">
            ${teman ? `Minna no Nihongo I · Bab ${ch.num}` : `${esc(ZONE_META[ch.zone].label)} · Tes Lama ${esc(ch.oldScore)}`}
          </span>
          ${done ? `<span class="zone-pill zone-green">✓ Tata Bahasa (${saved.bestPct}%)</span>` : saved ? `<span class="zone-pill zone-amber">Tata Bahasa: ${saved.bestPct}%</span>` : ""}
          ${kDone ? `<span class="zone-pill zone-green">✓ Kotoba ABCD (${kSaved.bestPct}%)</span>` : kSaved ? `<span class="zone-pill zone-amber">Kotoba ABCD: ${kSaved.bestPct}%</span>` : ""}
          ${kRecDone ? `<span class="zone-pill zone-green">✓ Kotoba Isian (${kRecSaved.bestPct}%)</span>` : kRecSaved ? `<span class="zone-pill zone-amber">Kotoba Isian: ${kRecSaved.bestPct}%</span>` : ""}
          <span class="zone-pill zone-neutral">Rumus Cepat + Audio 🔊 Bab ${ch.num}</span>
        </div>
        <h1 class="page-title">Bab ${ch.num}: ${formatJpHtml(ch.title)}</h1>
        <p class="page-lead">${teman ? `Materi tata bahasa lengkap, kosakata ber-audio, dan ${quizInfo}.` : formatJpHtml(ch.shortBug)}</p>

        <div class="mode-tabs" role="tablist">
          <button type="button" class="mode-tab ${state.activeTab === "materi" ? "is-active" : ""}" id="tabMateri" role="tab" aria-selected="${state.activeTab === "materi"}">
            1. Rumus Cepat &amp; Materi Bab ${ch.num}
          </button>
          <button type="button" class="mode-tab ${state.activeTab === "kuis" ? "is-active" : ""}" id="tabKuis" role="tab" aria-selected="${state.activeTab === "kuis"}">
            2. Kuis Bab ${ch.num} (${quizTabLabel})
          </button>
          <button type="button" class="mode-tab" id="tabKotobaFlash" role="tab">
            3. 🃏 Flashcard Kotoba (${(KOTOBA_BY_BAB[ch.num] || []).length} Kata)
          </button>
          <button type="button" class="mode-tab" id="tabKotobaFinal" role="tab">
            4. 🏆 Kuis Akhir Kotoba Bab ${ch.num}${kSaved ? ` (${kSaved.bestPct}%)` : ""}
          </button>
          <button type="button" class="mode-tab ${state.activeTab === "kaiwa" ? "is-active" : ""}" id="tabKaiwa" role="tab" aria-selected="${state.activeTab === "kaiwa"}">
            5. 💬 Kaiwa (${KAIWA_BY_BAB[ch.num] ? `${KAIWA_BY_BAB[ch.num].lines.length} Baris` : "Belum Tersedia"})
          </button>
          <button type="button" class="mode-tab ${state.activeTab === "dokkai" ? "is-active" : ""}" id="tabDokkai" role="tab" aria-selected="${state.activeTab === "dokkai"}">
            6. 📖 Dokkai (${dokTabMeta})
          </button>
          <button type="button" class="mode-tab ${state.activeTab === "choukai" ? "is-active" : ""}" id="tabChoukai" role="tab" aria-selected="${state.activeTab === "choukai"}">
            7. 🎧 Choukai (${choTabMeta})
          </button>
        </div>
      </section>

      <div id="chapterBody"></div>
    `;

    document.getElementById("tabMateri").addEventListener("click", () => {
      stopKaiwaPlayback();
      state.activeTab = "materi";
      renderChapterView();
    });
    document.getElementById("tabKuis").addEventListener("click", () => {
      stopKaiwaPlayback();
      state.activeTab = "kuis";
      renderChapterView();
    });
    document.getElementById("tabKotobaFlash").addEventListener("click", () => {
      stopKaiwaPlayback();
      openKotobaFlashcard(String(ch.num), "flip");
    });
    document.getElementById("tabKotobaFinal").addEventListener("click", () => {
      stopKaiwaPlayback();
      openKotobaFlashcard(String(ch.num), "final");
    });
    document.getElementById("tabKaiwa").addEventListener("click", () => {
      stopKaiwaPlayback();
      state.activeTab = "kaiwa";
      renderChapterView();
    });
    document.getElementById("tabDokkai").addEventListener("click", () => {
      stopKaiwaPlayback();
      state.activeTab = "dokkai";
      renderChapterView();
    });
    document.getElementById("tabChoukai").addEventListener("click", () => {
      stopKaiwaPlayback();
      state.activeTab = "choukai";
      renderChapterView();
    });

    if (state.activeTab === "materi") {
      renderChapterMateri(ch);
    } else if (state.activeTab === "kaiwa") {
      renderChapterKaiwa(ch);
    } else if (state.activeTab === "dokkai") {
      renderChapterDokkai(ch);
    } else if (state.activeTab === "choukai") {
      renderChapterChoukai(ch);
    } else {
      renderQuizBody(ch);
    }
  }

  function calcSpeechSafetyTimeoutMs(text, rate) {
    const len = String(text || "").length;
    const effRate = Math.max(0.5, Number(rate) || 1.0);
    return Math.min(45000, Math.max(15000, Math.round((len * 320) / effRate) + 8000));
  }

  function startKaiwaAutoPlay(target, opts) {
    const options = opts && typeof opts === "object" ? opts : {};
    const isCasual = Boolean(options.isCasual);
    const kaiwa = isCasual
      ? (typeof target === "object" && target ? target : KAIWA_CASUAL.find((k) => k.id === state.kaiwaCasualId))
      : KAIWA_BY_BAB[target];
    if (!kaiwa || !Array.isArray(kaiwa.lines) || kaiwa.lines.length === 0) return;

    const startIdx = Number.isInteger(options.startIdx) && options.startIdx >= 0 ? options.startIdx : 0;
    const fromZero = Boolean(options.fromZero) || startIdx > 0 || isCasual;

    stopKaiwaPlayback();
    const token = kaiwaPlayback.runToken;
    state.kaiwaPlaying = true;
    state.kaiwaRepeatPause = false;

    const isViewActive = () => {
      if (isCasual) {
        return state.view === "kaiwa_casual" && state.kaiwaCasualId === kaiwa.id && !state.kaiwaQuizActive;
      }
      return state.view === "chapter" && state.selectedNum === target && state.activeTab === "kaiwa" && !state.kaiwaQuizActive;
    };

    const refreshKaiwaView = () => {
      if (isCasual) {
        renderKaiwaCasualView();
      } else {
        const ch = getChapter(target);
        if (ch) renderChapterKaiwa(ch);
      }
    };

    const finishPlayback = () => {
      if (token !== kaiwaPlayback.runToken) return;
      state.kaiwaPlaying = false;
      state.kaiwaLineIdx = -1;
      state.kaiwaRepeatPause = false;
      refreshKaiwaView();
    };

    const playNarrator = (narObj, sentinelIdx, onDone) => {
      if (token !== kaiwaPlayback.runToken || !isViewActive()) return;
      if (!narObj || !narObj.jp) {
        onDone();
        return;
      }
      state.kaiwaLineIdx = sentinelIdx;
      state.kaiwaRepeatPause = false;
      refreshKaiwaView();

      let doneFlag = false;
      const doneFn = () => {
        if (doneFlag || token !== kaiwaPlayback.runToken) return;
        doneFlag = true;
        if (kaiwaPlayback.timerId !== null) {
          clearTimeout(kaiwaPlayback.timerId);
          kaiwaPlayback.timerId = null;
        }
        onDone();
      };

      const narTempo = narObj.rateBias !== undefined ? narObj.rateBias : 0.88;
      const narText = narObj.tts || narObj.jp;
      const narCfg = resolveJapaneseVoice(narObj.gender || "female", 0, narTempo);
      kaiwaPlayback.timerId = setTimeout(doneFn, calcSpeechSafetyTimeoutMs(narText, narCfg.rate));
      speakJapanese(narText, null, {
        gender: narObj.gender || "female",
        roleSlot: 0,
        roleTempo: narTempo,
        onEnd: doneFn
      });
    };

    const playStep = (idx) => {
      if (token !== kaiwaPlayback.runToken || !isViewActive()) return;
      if (idx >= kaiwa.lines.length) {
        if (!fromZero && state.kaiwaWithIntro && kaiwa.outro) {
          playNarrator(kaiwa.outro, -3, finishPlayback);
        } else {
          finishPlayback();
        }
        return;
      }
      state.kaiwaLineIdx = idx;
      state.kaiwaRepeatPause = false;
      refreshKaiwaView();
      const activeRow = typeof document !== "undefined" && typeof document.querySelector === "function"
        ? document.querySelector(`[data-kline="${idx}"]`)
        : null;
      if (activeRow && typeof activeRow.scrollIntoView === "function") {
        try { activeRow.scrollIntoView({ behavior: "smooth", block: "nearest" }); } catch {}
      }

      const line = kaiwa.lines[idx];
      const isMuted = state.kaiwaMuteGender === line.gender;
      if (isMuted) {
        kaiwaPlayback.timerId = setTimeout(() => {
          if (token === kaiwaPlayback.runToken) playStep(idx + 1);
        }, 2600);
        return;
      }

      let advanced = false;
      const advance = () => {
        if (advanced || token !== kaiwaPlayback.runToken) return;
        advanced = true;
        if (kaiwaPlayback.timerId !== null) {
          clearTimeout(kaiwaPlayback.timerId);
          kaiwaPlayback.timerId = null;
        }
        if (state.kaiwaRepeatMode) {
          state.kaiwaRepeatPause = true;
          refreshKaiwaView();
          kaiwaPlayback.timerId = setTimeout(() => {
            if (token === kaiwaPlayback.runToken) {
              state.kaiwaRepeatPause = false;
              playStep(idx + 1);
            }
          }, 4000);
        } else {
          kaiwaPlayback.timerId = setTimeout(() => {
            if (token === kaiwaPlayback.runToken) playStep(idx + 1);
          }, 420);
        }
      };

      // Safety fallback jika browser gagal memicu utterance.onend
      const roleSlots = buildKaiwaRoleSlots(kaiwa);
      const roleSlot = Object.prototype.hasOwnProperty.call(roleSlots, line.speakerId) ? roleSlots[line.speakerId] : 0;
      const roleObj = (kaiwa.roles || []).find((r) => r.id === line.speakerId) || {};
      const roleTempo = roleObj.rateBias !== undefined ? roleObj.rateBias : roleObj.tempo;
      const speechText = line.tts || line.jp;
      const lineCfg = resolveJapaneseVoice(line.gender, roleSlot, roleTempo);
      kaiwaPlayback.timerId = setTimeout(advance, calcSpeechSafetyTimeoutMs(speechText, lineCfg.rate));
      speakJapanese(speechText, null, { gender: line.gender, roleSlot, roleTempo, onEnd: advance });
    };

    if (!fromZero && state.kaiwaWithIntro && kaiwa.intro) {
      playNarrator(kaiwa.intro, -2, () => {
        kaiwaPlayback.timerId = setTimeout(() => {
          if (token === kaiwaPlayback.runToken) playStep(startIdx);
        }, 650);
      });
    } else {
      playStep(startIdx);
    }
  }

  function buildKaiwaRoleSlots(kaiwa) {
    const map = {};
    const counts = { male: 0, female: 0, neutral: 0 };
    ((kaiwa && kaiwa.roles) || []).forEach((r) => {
      const g = r.gender === "female" ? "female" : r.gender === "male" ? "male" : "neutral";
      map[r.id] = counts[g];
      counts[g] += 1;
    });
    return map;
  }

  function buildKaiwaPanelParts(kaiwa, opts) {
    const options = opts && typeof opts === "object" ? opts : {};
    const showPolite = Boolean(options.showPolite);
    const hasIntro = Boolean(kaiwa.intro);
    const routerSummary = describeVoiceRouterStatus();
    const roleSlots = buildKaiwaRoleSlots(kaiwa);
    const genderTotal = { male: 0, female: 0, neutral: 0 };
    (kaiwa.roles || []).forEach((r) => {
      const g = r.gender === "female" ? "female" : r.gender === "male" ? "male" : "neutral";
      genderTotal[g] += 1;
    });

    const rolesHtml = (kaiwa.roles || []).map((r) => {
      const g = r.gender === "female" ? "female" : "male";
      const slot = roleSlots[r.id] || 0;
      const gText = g === "female" ? "Wanita" : "Pria";
      const slotSuffix = genderTotal[g] > 1 ? ` #${slot + 1}` : "";
      return `
        <span class="kaiwa-role-chip ${g === "female" ? "is-female" : "is-male"}">
          <span>${r.avatar || (g === "female" ? "👩" : "👨")}</span>
          <strong>${formatJpHtml(r.name)}</strong>
          <span class="kaiwa-role-gender">${gText}${slotSuffix}</span>
        </span>
      `;
    }).join("");

    const linesHtml = (kaiwa.lines || []).map((line, idx) => {
      const isSpeaking = state.kaiwaPlaying && state.kaiwaLineIdx === idx;
      const g = line.gender === "female" ? "female" : "male";
      const isMuted = state.kaiwaMuteGender === g;
      const roleObj = (kaiwa.roles || []).find((r) => r.id === line.speakerId) || {};
      const slot = Object.prototype.hasOwnProperty.call(roleSlots, line.speakerId) ? roleSlots[line.speakerId] : 0;
      const roleTempo = roleObj.rateBias !== undefined ? roleObj.rateBias : roleObj.tempo;
      const genderLabel = `${g === "female" ? "Wanita" : "Pria"}${genderTotal[g] > 1 ? ` #${slot + 1}` : ""}`;
      return `
        <article class="kaiwa-row ${g === "female" ? "is-female" : "is-male"} ${isSpeaking ? "is-speaking-line" : ""} ${isMuted ? "is-role-muted" : ""}" data-kline="${idx}">
          <div class="kaiwa-bubble">
            <div class="kaiwa-head">
              <div class="kaiwa-speaker">
                <span aria-hidden="true">${roleObj.avatar || (g === "female" ? "👩" : "👨")}</span>
                <strong>${formatJpHtml(line.speaker)}</strong>
                <span class="zone-pill ${g === "female" ? "zone-orange" : "zone-neutral"}">${genderLabel}</span>
                ${isSpeaking ? `<span class="zone-pill zone-green">${isMuted ? "🎙️ Giliranmu Baca" : state.kaiwaRepeatPause ? "🎙️ Tirukan Sekarang..." : "🔊 Sedang Bicara"}</span>` : ""}
              </div>
              ${ttsBtnHtml(line.tts || line.jp, "tts-btn-sm", g, slot, roleTempo)}
            </div>
            <div class="kaiwa-jp">${formatJpHtml(line.jp)}</div>
            <div class="romaji">${esc(line.romaji)}</div>
            ${!state.kaiwaHideId ? `<div class="kaiwa-id">${esc(line.id)}</div>` : ""}
            ${showPolite && line.politeJp ? `<div class="kaiwa-note">Versi sopan buku: <span class="jp">${formatJpHtml(line.politeJp)}</span></div>` : ""}
            ${line.note ? `<div class="kaiwa-note">💡 ${formatJpHtml(line.note)}</div>` : ""}
          </div>
        </article>
      `;
    }).join("");

    const playLabel = state.kaiwaPlaying
      ? "⏹️ Hentikan Dialog"
      : (hasIntro && state.kaiwaWithIntro ? "▶️ Putar Seluruh Dialog" : "▶️ Putar Dialog dari Awal (0)");

    const toolbarHtml = `
      <div class="kaiwa-toolbar">
        <div class="kotoba-setting-pills">
          <button type="button" class="${state.kaiwaPlaying ? "btn-danger-soft" : "btn-primary"}" id="btnKaiwaPlayAll">
            ${playLabel}
          </button>
          ${hasIntro && state.kaiwaWithIntro && !state.kaiwaPlaying ? `
            <button type="button" class="pill-btn" id="btnKaiwaPlayFromZero" title="Lewati intro CD dan langsung putar percakapan dari baris pertama (0)">
              ⏮️ Putar dari Baris 1 (0)
            </button>
          ` : ""}
          ${hasIntro ? `
            <button type="button" class="pill-btn ${state.kaiwaWithIntro ? "pill-btn-accent" : ""}" id="btnKaiwaToggleIntro" title="Nyalakan/matikan pengantar & penutup Narator CD saat Putar Seluruh Dialog">
              🎙️ Intro CD: ${state.kaiwaWithIntro ? "ON" : "OFF"}
            </button>
          ` : ""}
          <button type="button" class="pill-btn ${state.kaiwaRepeatMode ? "pill-btn-accent" : ""}" id="btnKaiwaToggleRepeat" title="Beri jeda 4 detik setelah tiap baris untuk menirukan (Listen & Repeat)">
            🔁 Mode Tirukan: ${state.kaiwaRepeatMode ? "ON" : "OFF"}
          </button>
          <button type="button" class="pill-btn ${state.kaiwaHideId ? "pill-btn-accent" : ""}" id="btnKaiwaToggleId">
            ${state.kaiwaHideId ? "👀 Tampilkan Arti" : "🙈 Sembunyikan Arti"}
          </button>
          <button type="button" class="pill-btn ${state.speechRate === 1.0 ? "pill-btn-accent" : ""}" data-krate="1" title="Kecepatan suara normal 1.0×">
            🔊 1.0×
          </button>
          <button type="button" class="pill-btn ${state.speechRate === 0.75 ? "pill-btn-accent" : ""}" data-krate="0.75" title="Kecepatan suara pelan 0.75×">
            🐢 0.75×
          </button>
          <button type="button" class="pill-btn ${state.voiceSwapGender ? "pill-btn-accent" : ""}" id="btnKaiwaSwapVoice" title="Tukar suara Pria dan Wanita jika suara browser tertukar">
            ${state.voiceSwapGender ? "⇄ Suara Ditukar (Aktif)" : "⇄ Tukar Suara Pria ↔ Wanita"}
          </button>
          <button type="button" class="pill-btn" id="btnKaiwaAudioSettings" title="Pilih suara Pria/Wanita secara manual">
            ⚙️ Atur Suara
          </button>
        </div>
        <div class="kotoba-setting-pills">
          <button type="button" class="filter-chip ${state.kaiwaMuteGender === "none" ? "is-active" : ""}" data-kmute="none">🔊 Semua Suara</button>
          <button type="button" class="filter-chip ${state.kaiwaMuteGender === "male" ? "is-active" : ""}" data-kmute="male">🎭 Bisukan Pria</button>
          <button type="button" class="filter-chip ${state.kaiwaMuteGender === "female" ? "is-active" : ""}" data-kmute="female">🎭 Bisukan Wanita</button>
        </div>
      </div>
    `;

    return { routerSummary, rolesHtml, linesHtml, toolbarHtml };
  }

  function wireKaiwaPanelControls(rootEl, opts) {
    const btnPlay = document.getElementById("btnKaiwaPlayAll");
    if (btnPlay) {
      btnPlay.addEventListener("click", () => {
        if (state.kaiwaPlaying) stopKaiwaPlayback(true);
        else opts.onPlayAll();
      });
    }
    const btnPlayZero = document.getElementById("btnKaiwaPlayFromZero");
    if (btnPlayZero && typeof opts.onPlayFromZero === "function") {
      btnPlayZero.addEventListener("click", () => {
        if (state.kaiwaPlaying) stopKaiwaPlayback(true);
        opts.onPlayFromZero();
      });
    }
    const btnIntro = document.getElementById("btnKaiwaToggleIntro");
    if (btnIntro) {
      btnIntro.addEventListener("click", () => {
        state.kaiwaWithIntro = !state.kaiwaWithIntro;
        opts.rerender();
      });
    }
    const btnRep = document.getElementById("btnKaiwaToggleRepeat");
    if (btnRep) {
      btnRep.addEventListener("click", () => {
        state.kaiwaRepeatMode = !state.kaiwaRepeatMode;
        opts.rerender();
      });
    }
    const btnHide = document.getElementById("btnKaiwaToggleId");
    if (btnHide) {
      btnHide.addEventListener("click", () => {
        state.kaiwaHideId = !state.kaiwaHideId;
        opts.rerender();
      });
    }
    rootEl.querySelectorAll("[data-krate]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.speechRate = Number(btn.dataset.krate) === 0.75 ? 0.75 : 1.0;
        persistPrefs();
        opts.rerender();
      });
    });
    const btnSwap = document.getElementById("btnKaiwaSwapVoice");
    if (btnSwap) {
      btnSwap.addEventListener("click", () => {
        state.voiceSwapGender = !state.voiceSwapGender;
        state.kaiwaLastError = "";
        persistPrefs();
        opts.rerender();
      });
    }
    const btnSettings = document.getElementById("btnKaiwaAudioSettings");
    if (btnSettings) {
      btnSettings.addEventListener("click", () => openProfileModal());
    }
    rootEl.querySelectorAll("[data-kmute]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.kaiwaMuteGender = btn.dataset.kmute;
        opts.rerender();
      });
    });
  }

  function renderChapterKaiwa(ch) {
    const body = document.getElementById("chapterBody");
    if (!body) return;
    const kaiwa = KAIWA_BY_BAB[ch.num];

    if (!kaiwa) {
      body.innerHTML = `
        <section class="study-section">
          <div class="result-card">
            <p class="eyebrow">KAIWA INTERAKTIF BAB 1–25</p>
            <div class="result-score" style="font-size:24px;">Kaiwa Bab ${ch.num} Belum Ditambahkan</div>
            <p class="result-msg">
              Dialog percakapan interaktif beserta <strong>3-Layer Voice Router (Pria/Wanita)</strong> saat ini tersedia untuk <strong>Bab 1–25</strong>.
            </p>
            <div class="result-actions">
              <button type="button" class="btn-primary" id="btnGoTrialKaiwaBab1">💬 Buka Kaiwa Bab 1 →</button>
              <button type="button" class="btn-secondary" id="btnBackMateriFromKaiwa">← Kembali ke Materi Bab ${ch.num}</button>
            </div>
          </div>
        </section>
      `;
      document.getElementById("btnGoTrialKaiwaBab1").addEventListener("click", () => openChapter(1, "kaiwa"));
      document.getElementById("btnBackMateriFromKaiwa").addEventListener("click", () => {
        state.activeTab = "materi";
        renderChapterView();
      });
      return;
    }

    const { routerSummary, rolesHtml, linesHtml, toolbarHtml } = buildKaiwaPanelParts(kaiwa, { showPolite: false });

    const isIntroSpeaking = state.kaiwaPlaying && state.kaiwaLineIdx === -2;
    const isOutroSpeaking = state.kaiwaPlaying && state.kaiwaLineIdx === -3;
    const activeNar = isOutroSpeaking && kaiwa.outro ? kaiwa.outro : kaiwa.intro;
    const narratorHtml = kaiwa.intro ? `
      <div class="kaiwa-narrator-card ${isIntroSpeaking || isOutroSpeaking ? "is-speaking-line" : ""} ${!state.kaiwaWithIntro ? "is-muted-intro" : ""}">
        <div class="kaiwa-head">
          <div class="kaiwa-speaker">
            <span aria-hidden="true">🎙️</span>
            <strong>${formatJpHtml(activeNar.speaker || "ナレーター (Narator CD)")}</strong>
            <span class="zone-pill zone-orange">Wanita · Pengantar CD</span>
            ${isIntroSpeaking ? `<span class="zone-pill zone-green">🔊 Intro CD Berjalan</span>` : isOutroSpeaking ? `<span class="zone-pill zone-green">🔊 Penutup CD</span>` : `<span class="zone-pill zone-neutral">${state.kaiwaWithIntro ? "Aktif di Awal" : "Dilewati"}</span>`}
          </div>
          ${ttsBtnHtml(activeNar.tts || activeNar.jp, "tts-btn-sm", activeNar.gender || "female", 0, activeNar.rateBias !== undefined ? activeNar.rateBias : 0.88)}
        </div>
        <div class="kaiwa-jp">${formatJpHtml(activeNar.jp)}</div>
        <div class="romaji">${esc(activeNar.romaji)}</div>
        ${!state.kaiwaHideId ? `<div class="kaiwa-id">${esc(activeNar.id)}</div>` : ""}
      </div>
    ` : "";

    const tipsHtml = Array.isArray(kaiwa.tips) && kaiwa.tips.length > 0 ? `
      <div class="cheatsheet-takeaway" style="margin-top: 16px;">
        <strong>Catatan Percakapan Bab ${ch.num}:</strong>
        <ul style="margin:6px 0 0 18px; padding:0;">
          ${kaiwa.tips.map((t) => `<li>${formatJpHtml(t)}</li>`).join("")}
        </ul>
      </div>
    ` : "";

    const bookQuizItems = Array.isArray(KAIWA_BOOK_QUIZ[String(ch.num)] || KAIWA_BOOK_QUIZ[ch.num])
      ? (KAIWA_BOOK_QUIZ[String(ch.num)] || KAIWA_BOOK_QUIZ[ch.num])
      : [];
    const quizBoxHtml = state.kaiwaQuizActive
      ? renderDesktopKaiwaQuizHtml(ch.num)
      : `
        <div class="kaiwa-source-bar">
          <div class="kotoba-setting-pills">
            <button type="button" class="filter-chip is-active" data-kwsource="buku">📖 Kaiwa Buku (Bab ${ch.num})</button>
            <button type="button" class="filter-chip" data-kwsource="kasual">💬 Kaiwa Kasual (${KAIWA_CASUAL.length} Skenario Luar Buku)</button>
          </div>
          ${bookQuizItems.length > 0 ? `<button type="button" class="btn-primary" id="btnStartBookKaiwaQuiz">⚡ Mulai Kuis Kaiwa Bab ${ch.num} (${bookQuizItems.length} Soal)</button>` : ""}
        </div>
      `;

    body.innerHTML = `
      <section class="study-section">
        ${quizBoxHtml}
        ${state.kaiwaQuizActive ? "" : `
        <div class="kaiwa-card">
          <div class="kaiwa-meta-top">
            <div>
              <h2 class="study-section-title" style="margin:0;">💬 ${formatJpHtml(kaiwa.title)}</h2>
              <p class="section-sub" style="margin:4px 0 0;">${esc(kaiwa.scene)}</p>
            </div>
          </div>

          <div class="kaiwa-roles-bar">${rolesHtml}</div>

          <div class="kaiwa-voice-status">${esc(routerSummary)}</div>
          <div class="kaiwa-error-banner" id="kaiwaErrorBanner"${state.kaiwaLastError ? "" : " hidden"}>${state.kaiwaLastError ? `⚠️ ${esc(state.kaiwaLastError)}` : ""}</div>

          ${toolbarHtml}

          ${narratorHtml}
          <div class="kaiwa-stage">${linesHtml}</div>
          ${tipsHtml}
        </div>
        `}
      </section>
    `;

    body.querySelectorAll("[data-kwsource]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.dataset.kwsource === "kasual") {
          openKaiwaCasual(state.kaiwaCasualId);
        }
      });
    });
    const btnStartBq = document.getElementById("btnStartBookKaiwaQuiz");
    if (btnStartBq) {
      btnStartBq.addEventListener("click", () => {
        startDesktopKaiwaQuiz(bookQuizItems, `Kuis Kaiwa Buku Bab ${ch.num}`, `buku-${ch.num}`);
        renderChapterKaiwa(ch);
      });
    }
    if (state.kaiwaQuizActive) {
      wireDesktopKaiwaQuiz(body, () => renderChapterKaiwa(ch));
      return;
    }

    wireKaiwaPanelControls(body, {
      rerender: () => renderChapterKaiwa(ch),
      onPlayAll: () => startKaiwaAutoPlay(ch.num),
      onPlayFromZero: () => startKaiwaAutoPlay(ch.num, { fromZero: true })
    });
  }

  function playDesktopAudioLines(lines, onDone, kind) {
    if (!Array.isArray(lines) || lines.length === 0) return;
    stopKaiwaPlayback();
    if (kind === "choukai") state.choukaiPlaying = true;
    else if (kind === "dokkai") state.dokkaiPlaying = true;
    const token = ++state.choukaiPlayToken;
    const step = (idx) => {
      if (token !== state.choukaiPlayToken) return;
      if (idx >= lines.length) {
        state.choukaiPlaying = false;
        state.dokkaiPlaying = false;
        if (typeof onDone === "function") onDone();
        return;
      }
      const l = lines[idx];
      const text = (l && (l.tts || l.jp)) || "";
      const gender = (l && l.gender) || "female";
      const roleSlot = Number(l && l.slot) || 0;
      const cfg = resolveJapaneseVoice(gender, roleSlot);
      let advanced = false;
      const next = () => {
        if (advanced || token !== state.choukaiPlayToken) return;
        advanced = true;
        if (kaiwaPlayback.timerId !== null) {
          clearTimeout(kaiwaPlayback.timerId);
          kaiwaPlayback.timerId = null;
        }
        kaiwaPlayback.timerId = setTimeout(() => step(idx + 1), 320);
      };
      kaiwaPlayback.timerId = setTimeout(next, calcN5SpeechSafetyTimeoutMs(text, cfg.rate));
      speakJapanese(text, null, { gender, roleSlot, onEnd: next });
    };
    step(0);
  }

  function skillSessionShortLabel(ses) {
    const no = Number(ses && ses.session) || 1;
    if (no === 1) return "Sesi 1 · Dasar";
    if (no === 2) return "Sesi 2 · Sehari-hari/Kerja";
    if (no === 3) return "Sesi 3 · Tantangan";
    return `Sesi ${no} · ${(ses && ses.label) || ""}`.trim();
  }

  function renderChapterDokkai(ch) {
    const body = document.getElementById("chapterBody");
    if (!body) return;
    const dok = DOKKAI_BY_BAB[String(ch.num)] || DOKKAI_BY_BAB[ch.num];
    const sessions = dok ? getSkillSessions(dok) : [];
    if (!dok || sessions.length === 0) {
      body.innerHTML = `<section class="study-section"><div class="result-card"><p>Dokkai Bab ${ch.num} belum tersedia.</p></div></section>`;
      return;
    }

    const prof = activeProfile();
    ensureExtendedProfileFields(prof);
    const activeSes = sessions.find((s) => s.session === state.dokkaiSession) || sessions[0];
    state.dokkaiSession = activeSes.session;
    const nextSes = sessions.find((s) => s.session > activeSes.session) || null;
    const sum = summarizeSkillBabProgress(prof.dokkai[ch.num], sessions);
    const sesProg = sum.bySession[String(activeSes.session)];
    const qs = activeSes.questions || [];
    const passage = Array.isArray(activeSes.passage) ? activeSes.passage : [];
    const ansMap = state.dokkaiAnswers || {};
    const answeredCount = qs.filter((q) => Number.isInteger(ansMap[q.id])).length;
    const correctCount = qs.filter((q) => ansMap[q.id] === q.answer).length;
    const allDone = qs.length > 0 && answeredCount === qs.length;

    const sessionPillsHtml = sessions.length > 1 ? `
      <div class="kotoba-setting-pills" style="margin-bottom:12px;" role="tablist" aria-label="Pilih Sesi Dokkai">
        ${sessions.map((s) => {
          const sp = sum.bySession[String(s.session)];
          const isAct = s.session === activeSes.session;
          const badge = sp && sp.done ? `✓ ${sp.bestPct}%` : `${(s.questions || []).length} soal`;
          return `<button type="button" class="pill-btn ${isAct ? "pill-btn-accent" : ""}" data-dkses="${s.session}" role="tab" aria-selected="${isAct}">${esc(skillSessionShortLabel(s))} (${esc(badge)})</button>`;
        }).join("")}
      </div>
    ` : "";

    body.innerHTML = `
      <section class="study-section">
        <div class="grammar-card dokkai-card">
          ${sessionPillsHtml}
          <div class="chapter-header-top" style="margin-bottom:8px;">
            <span class="zone-pill zone-green">📖 DOKKAI BAB ${ch.num} · SESI ${activeSes.session} · ${qs.length} SOAL</span>
            <span class="zone-pill zone-neutral">Fokus: ${formatJpHtml(activeSes.grammarFocus || dok.grammarFocus)}</span>
            <span class="zone-pill ${sum.isTuntas ? "zone-green" : sum.doneSessions > 0 ? "zone-amber" : "zone-neutral"}">Total: ${sum.totalCorrect}/${sum.totalQuestions} (${sum.totalPct}%) · ${sum.doneSessions}/${sum.sessionCount} sesi</span>
            ${sesProg && sesProg.done ? `<span class="zone-pill ${sesProg.bestPct >= 80 ? "zone-green" : "zone-amber"}">Terbaik Sesi ${activeSes.session}: ${sesProg.bestPct}%</span>` : ""}
          </div>
          <h2 class="study-section-title" style="margin:0 0 10px;">${esc(activeSes.title || dok.title)}</h2>

          <div class="kaiwa-toolbar" style="margin-bottom:14px;">
            <div class="kotoba-setting-pills">
              <button type="button" class="${state.dokkaiPlaying ? "btn-danger-soft" : "btn-primary"}" id="btnDokkaiPlayAll">
                ${state.dokkaiPlaying ? "⏹️ Hentikan Audio Teks" : "▶️ Bacakan Seluruh Teks"}
              </button>
              <button type="button" class="pill-btn ${state.dokkaiHideId ? "pill-btn-accent" : ""}" id="btnDokkaiToggleId">
                ${state.dokkaiHideId ? "👀 Tampilkan Terjemahan Bacaan" : "🙈 Sembunyikan Terjemahan Bacaan"}
              </button>
              <button type="button" class="pill-btn ${state.speechRate === 1.0 ? "pill-btn-accent" : ""}" data-dkrate="1">🔊 1.0×</button>
              <button type="button" class="pill-btn ${state.speechRate === 0.75 ? "pill-btn-accent" : ""}" data-dkrate="0.75">🐢 0.75×</button>
            </div>
          </div>

          <div class="dokkai-passage-box">
            ${passage.map((line, li) => `
              <div class="dokkai-line-row">
                <div class="dokkai-line-num">${li + 1}</div>
                <div style="flex:1; min-width:0;">
                  <div class="kaiwa-jp">${formatJpHtml(line.jp)}</div>
                  ${!state.dokkaiHideId ? `<div class="kaiwa-id" style="margin-top:3px;">${esc(line.id)}</div>` : ""}
                </div>
                ${ttsBtnHtml(line.jp, "tts-btn-sm", "female", 0, 0.94)}
              </div>
            `).join("")}
          </div>
        </div>

        <div class="dokkai-q-list">
          ${qs.map((q, qi) => {
            const picked = ansMap[q.id];
            const isAns = Number.isInteger(picked);
            const isOk = isAns && picked === q.answer;
            const optsId = Array.isArray(q.optionsId) ? q.optionsId : [];
            const qaText = typeof getQuestionQuickAnswer === "function" ? getQuestionQuickAnswer(q) : q.quickAnswer;
            return `
              <article class="quiz-card" style="margin-bottom:14px;">
                <div class="quiz-progress-row" style="margin-bottom:8px;">
                  <span>Soal ${qi + 1} / ${qs.length}</span>
                  ${ttsBtnHtml(q.prompt, "tts-btn-sm", "female", 0, 0.96)}
                </div>
                <div class="quiz-prompt">${formatPromptHtml(q.prompt)}</div>
                ${isAns && q.promptId ? `<div class="kaiwa-id" style="margin-bottom:10px;">Arti soal: ${esc(q.promptId)}</div>` : ""}
                <div class="options-grid">
                  ${(q.options || []).map((opt, oi) => {
                    let cls = "option-btn";
                    if (isAns) {
                      if (oi === q.answer) cls += " is-correct";
                      else if (oi === picked) cls += " is-wrong";
                    }
                    return `
                      <button type="button" class="${cls}" data-dkq="${esc(q.id)}" data-dkopt="${oi}" ${isAns ? "disabled" : ""}>
                        <span class="opt-letter">${"ABCD"[oi]}</span>
                        <div>
                          <div class="jp">${formatJpHtml(opt)}</div>
                          ${isAns && optsId[oi] ? `<div style="font-size:12px; color:var(--color-ink-muted); margin-top:2px;">${esc(optsId[oi])}</div>` : ""}
                        </div>
                      </button>
                    `;
                  }).join("")}
                </div>
                ${isAns ? `
                  <div class="feedback-banner ${isOk ? "is-ok" : "is-bad"}" style="margin-top:12px;">
                    ${isOk ? "✓ Jawaban Tepat!" : `✕ Jawaban Benar: ${"ABCD"[q.answer]}`}
                  </div>
                  ${qaText ? `<div class="quick-answer-box" style="margin-top:8px;"><strong>⚡ Jawaban Cepat:</strong> ${formatJpHtml(qaText)}</div>` : ""}
                  ${renderOptionBreakdownHtml ? renderOptionBreakdownHtml(q, picked, { clsPrefix: "opt-exp", showRomaji: state.showRomaji }) : ""}
                ` : ""}
              </article>
            `;
          }).join("")}
        </div>

        ${allDone ? `
          <div class="result-card">
            <p class="eyebrow">HASIL DOKKAI BAB ${ch.num} · SESI ${activeSes.session}</p>
            <div class="result-score">${correctCount} / ${qs.length} (${Math.round((correctCount / qs.length) * 100)}%)</div>
            <p class="result-msg">Total Bab ${ch.num}: <strong>${sum.totalCorrect}/${sum.totalQuestions} (${sum.totalPct}%)</strong> · ${sum.doneSessions}/${sum.sessionCount} sesi tersimpan di Statistik.</p>
            <div class="result-actions">
              ${nextSes ? `<button type="button" class="btn-primary" id="btnDokkaiNextSes">Lanjut ke Sesi ${nextSes.session} →</button>` : ""}
              <button type="button" class="${nextSes ? "btn-secondary" : "btn-primary"}" id="btnDokkaiReset">🔄 Ulangi Sesi ${activeSes.session}</button>
            </div>
          </div>
        ` : ""}
      </section>
    `;

    body.querySelectorAll("[data-dkses]").forEach((b) => b.addEventListener("click", () => {
      stopKaiwaPlayback();
      state.dokkaiSession = Number(b.dataset.dkses) || 1;
      renderChapterDokkai(ch);
    }));
    document.getElementById("btnDokkaiPlayAll").addEventListener("click", () => {
      if (state.dokkaiPlaying) {
        stopKaiwaPlayback(true);
      } else {
        playDesktopAudioLines(passage.map((l) => ({ jp: l.jp, gender: "female", slot: 0 })), () => {
          if (state.view === "chapter" && state.selectedNum === ch.num && state.activeTab === "dokkai") renderChapterDokkai(ch);
        }, "dokkai");
        renderChapterDokkai(ch);
      }
    });
    document.getElementById("btnDokkaiToggleId").addEventListener("click", () => {
      state.dokkaiHideId = !state.dokkaiHideId;
      renderChapterDokkai(ch);
    });
    body.querySelectorAll("[data-dkrate]").forEach((b) => b.addEventListener("click", () => {
      state.speechRate = Number(b.dataset.dkrate) === 0.75 ? 0.75 : 1.0;
      persistPrefs();
      renderChapterDokkai(ch);
    }));
    body.querySelectorAll("[data-dkq]").forEach((btn) => btn.addEventListener("click", () => {
      const qId = btn.dataset.dkq;
      const oi = Number(btn.dataset.dkopt);
      if (Number.isInteger(state.dokkaiAnswers[qId])) return;
      state.dokkaiAnswers[qId] = oi;
      const doneNow = qs.every((q) => Number.isInteger(state.dokkaiAnswers[q.id]));
      if (doneNow) {
        const right = qs.filter((q) => state.dokkaiAnswers[q.id] === q.answer).length;
        const pct = Math.round((right / Math.max(1, qs.length)) * 100);
        prof.dokkai[ch.num] = recordSkillSessionScore(prof.dokkai[ch.num], activeSes.session, right, qs.length, sessions);
        recordProfileHistory(prof, {
          kind: "dokkai",
          scope: `bab-${ch.num}-sesi-${activeSes.session}`,
          label: `Dokkai Bab ${ch.num} Sesi ${activeSes.session}`,
          correct: right,
          total: qs.length,
          pct
        });
        persistProfiles();
        renderSidebar();
      }
      renderChapterDokkai(ch);
    }));
    const btnNextSes = document.getElementById("btnDokkaiNextSes");
    if (btnNextSes && nextSes) btnNextSes.addEventListener("click", () => {
      stopKaiwaPlayback();
      state.dokkaiSession = nextSes.session;
      renderChapterDokkai(ch);
    });
    const btnR = document.getElementById("btnDokkaiReset");
    if (btnR) btnR.addEventListener("click", () => {
      qs.forEach((q) => delete state.dokkaiAnswers[q.id]);
      renderChapterDokkai(ch);
    });
  }

  let choukaiVoicesBound = false;

  function bindChoukaiVoicesChanged() {
    if (choukaiVoicesBound) return;
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    choukaiVoicesBound = true;
    const handler = () => {
      const prev = state.hasJaVoice;
      detectJaVoices();
      if (state.hasJaVoice === prev) return;
      if (state.view === "chapter" && state.activeTab === "choukai" && !state.choukaiAudioVerified && !state.choukaiAudioTested) {
        const cur = getChapter(state.selectedNum);
        if (cur) renderChapterChoukai(cur);
      }
    };
    if (typeof window.speechSynthesis.addEventListener === "function") {
      window.speechSynthesis.addEventListener("voiceschanged", handler);
    } else {
      window.speechSynthesis.onvoiceschanged = handler;
    }
  }

  function renderChoukaiAudioGate(ch, cho, qs) {
    const body = document.getElementById("chapterBody");
    if (!body) return;
    bindChoukaiVoicesChanged();
    detectJaVoices();
    const support = assessN5AudioSupport(window);
    const supported = support.supported;
    const hardWarn = Boolean(state.choukaiAudioWarned) || support.hardWarn;
    const voiceLabel = support.voiceLabel;
    const confirmVisible = Boolean(state.choukaiAudioTested);

    body.innerHTML = `
      <section class="study-section">
        <div class="grammar-card choukai-gate-card">
          <div class="choukai-gate-head">
            <div class="choukai-gate-icon" aria-hidden="true">🎧</div>
            <div>
              <p class="eyebrow">CHOUKAI BAB ${ch.num} · TES AUDIO</p>
              <h2 class="study-section-title" style="margin:0 0 4px;">Pastikan Suara Jepang Terdengar Dulu</h2>
              <p class="section-sub" style="margin:0;">Choukai adalah uji dengar murni tanpa teks. Kalau audio tidak berbunyi, latihan ini tidak akan efektif.</p>
            </div>
          </div>

          <div class="choukai-gate-status ${hardWarn ? "is-bad" : support.hasJaVoice ? "is-ok" : "is-pending"}">
            <span>Status audio</span>
            <strong>${esc(voiceLabel)}</strong>
          </div>

          ${hardWarn ? `
            <div class="choukai-gate-warn" role="alert">
              <strong>⚠️ Audio Tidak Terdeteksi — Choukai Tidak Disarankan</strong>
              <p>Choukai dirancang untuk melatih pendengaran tanpa bantuan teks. Tanpa suara Jepang, kamu hanya akan menebak dari tulisan.</p>
              <ul>
                <li>Cek volume tab dan volume perangkat.</li>
                <li>Aktifkan paket suara TTS Jepang (ja-JP), misalnya Google TTS.</li>
                <li>Coba Chrome di Android/Windows/macOS yang mendukung suara Jepang.</li>
              </ul>
            </div>
          ` : ""}

          <div class="choukai-gate-test">
            <button type="button" class="btn-primary" id="btnChoukaiTestAudio" ${supported ? "" : "disabled"}>🔊 Tes Bunyi Audio Sekarang</button>
            <span class="choukai-gate-test-status" id="choukaiTestStatus">Memutar contoh kalimat Jepang singkat: 「こんにちは。テストです。」</span>
          </div>

          <div class="choukai-gate-actions" id="choukaiConfirmRow" style="${confirmVisible ? "" : "display:none;"}">
            <button type="button" class="btn-primary" id="btnChoukaiAudioOk">✓ Suara Terdengar Jelas → Masuk Choukai</button>
            <button type="button" class="btn-secondary" id="btnChoukaiAudioFail">✕ Tidak Bunyi / Patah-Patah</button>
          </div>

          <div class="choukai-gate-fallback">
            <button type="button" class="pill-btn" id="btnChoukaiGoDokkai">📖 Buka Dokkai Bab ${ch.num}</button>
            <button type="button" class="pill-btn" id="btnChoukaiGoKaiwa">💬 Buka Kaiwa (Dengan Teks)</button>
            <button type="button" class="pill-btn" id="btnChoukaiForceTranscript">📜 Tetap Lanjut Mode Transkrip</button>
            ${hardWarn ? `<button type="button" class="pill-btn" id="btnChoukaiRetryAudio">🔄 Tes Ulang Deteksi Audio</button>` : ""}
          </div>

          <p class="choukai-gate-note">Bab ${ch.num} · ${qs.length} soal dengar. Tes ini cukup sekali per sesi browser.</p>
        </div>
      </section>
    `;

    const testBtn = document.getElementById("btnChoukaiTestAudio");
    if (testBtn) testBtn.addEventListener("click", () => {
      if (!supported) return;
      state.choukaiAudioTested = true;
      const statusEl = document.getElementById("choukaiTestStatus");
      if (statusEl) statusEl.textContent = "Memutar contoh audio…";
      const confirmRow = document.getElementById("choukaiConfirmRow");
      if (confirmRow) confirmRow.style.display = "";
      speakJapanese("こんにちは。テストです。", testBtn, {
        gender: "female",
        roleSlot: 0,
        watchdog: true,
        onStart: () => {
          const el = document.getElementById("choukaiTestStatus");
          if (el) el.textContent = "🔊 Sedang memutar suara Jepang…";
        },
        onEnd: () => {
          const el = document.getElementById("choukaiTestStatus");
          if (el) el.textContent = "Selesai. Apakah kamu mendengar suara Jepang dengan jelas?";
        },
        onError: () => {
          state.choukaiAudioWarned = true;
          renderChoukaiAudioGate(ch, cho, qs);
        }
      });
    });
    const okBtn = document.getElementById("btnChoukaiAudioOk");
    if (okBtn) okBtn.addEventListener("click", () => {
      state.choukaiAudioVerified = true;
      state.choukaiAudioWarned = false;
      state.choukaiForceTranscript = false;
      renderChapterChoukai(ch);
    });
    const failBtn = document.getElementById("btnChoukaiAudioFail");
    if (failBtn) failBtn.addEventListener("click", () => {
      state.choukaiAudioWarned = true;
      stopKaiwaPlayback();
      renderChoukaiAudioGate(ch, cho, qs);
    });
    const dokkaiBtn = document.getElementById("btnChoukaiGoDokkai");
    if (dokkaiBtn) dokkaiBtn.addEventListener("click", () => {
      stopKaiwaPlayback();
      state.activeTab = "dokkai";
      renderChapterView();
    });
    const kaiwaBtn = document.getElementById("btnChoukaiGoKaiwa");
    if (kaiwaBtn) kaiwaBtn.addEventListener("click", () => {
      stopKaiwaPlayback();
      state.activeTab = "kaiwa";
      renderChapterView();
    });
    const transcriptBtn = document.getElementById("btnChoukaiForceTranscript");
    if (transcriptBtn) transcriptBtn.addEventListener("click", () => {
      state.choukaiAudioVerified = true;
      state.choukaiForceTranscript = true;
      renderChapterChoukai(ch);
    });
    const retryBtn = document.getElementById("btnChoukaiRetryAudio");
    if (retryBtn) retryBtn.addEventListener("click", () => {
      state.choukaiAudioWarned = false;
      state.choukaiAudioTested = false;
      renderChoukaiAudioGate(ch, cho, qs);
    });
  }

  function renderChapterChoukai(ch) {
    const body = document.getElementById("chapterBody");
    if (!body) return;
    const cho = CHOUKAI_BY_BAB[String(ch.num)] || CHOUKAI_BY_BAB[ch.num];
    const sessions = cho ? getSkillSessions(cho) : [];
    if (!cho || sessions.length === 0 || sessions.every((s) => !s.questions || s.questions.length === 0)) {
      body.innerHTML = `<section class="study-section"><div class="result-card"><p>Choukai Bab ${ch.num} belum tersedia.</p></div></section>`;
      return;
    }

    const prof = activeProfile();
    ensureExtendedProfileFields(prof);
    const activeSes = sessions.find((s) => s.session === state.choukaiSession) || sessions[0];
    state.choukaiSession = activeSes.session;
    const nextSes = sessions.find((s) => s.session > activeSes.session) || null;
    const sum = summarizeSkillBabProgress(prof.choukai[ch.num], sessions);
    const sesProg = sum.bySession[String(activeSes.session)];
    const qs = activeSes.questions || [];

    const sessionPillsHtml = sessions.length > 1 ? `
      <div class="kotoba-setting-pills" style="margin-bottom:12px;" role="tablist" aria-label="Pilih Sesi Choukai">
        ${sessions.map((s) => {
          const sp = sum.bySession[String(s.session)];
          const isAct = s.session === activeSes.session;
          const badge = sp && sp.done ? `✓ ${sp.bestPct}%` : `${(s.questions || []).length} soal`;
          return `<button type="button" class="pill-btn ${isAct ? "pill-btn-accent" : ""}" data-ckses="${s.session}" role="tab" aria-selected="${isAct}">${esc(skillSessionShortLabel(s))} (${esc(badge)})</button>`;
        }).join("")}
      </div>
    ` : "";

    const bindSessionPills = () => {
      body.querySelectorAll("[data-ckses]").forEach((b) => b.addEventListener("click", () => {
        stopKaiwaPlayback();
        state.choukaiSession = Number(b.dataset.ckses) || 1;
        state.choukaiIdx = 0;
        renderChapterChoukai(ch);
      }));
    };

    if (state.choukaiIdx >= qs.length) {
      const right = qs.filter((q) => state.choukaiAnswers[q.id] === q.answer).length;
      const pct = Math.round((right / qs.length) * 100);
      body.innerHTML = `
        <section class="study-section">
          ${sessionPillsHtml ? `<div class="grammar-card" style="margin-bottom:12px; padding:12px 16px;">${sessionPillsHtml}</div>` : ""}
          <div class="result-card">
            <p class="eyebrow">HASIL CHOUKAI BAB ${ch.num} · SESI ${activeSes.session}</p>
            <div class="result-score">${right} / ${qs.length} (${pct}%)</div>
            <p class="result-msg">${pct >= 75 ? "Mantap! Daya simak audio Sesi " + activeSes.session + " sudah kuat." : "Coba ulangi dengarkan audio & periksa transkrip soal yang salah."} Total Bab ${ch.num}: <strong>${sum.totalCorrect}/${sum.totalQuestions} (${sum.totalPct}%)</strong> · ${sum.doneSessions}/${sum.sessionCount} sesi.</p>
            <div class="result-actions">
              ${nextSes ? `<button type="button" class="btn-primary" id="btnChoukaiNextSes">Lanjut ke Sesi ${nextSes.session} →</button>` : ""}
              <button type="button" class="${nextSes ? "btn-secondary" : "btn-primary"}" id="btnChoukaiRestart">🔄 Ulangi Sesi ${activeSes.session}</button>
            </div>
          </div>
        </section>
      `;
      bindSessionPills();
      const btnNextSes = document.getElementById("btnChoukaiNextSes");
      if (btnNextSes && nextSes) btnNextSes.addEventListener("click", () => {
        stopKaiwaPlayback();
        state.choukaiSession = nextSes.session;
        state.choukaiIdx = 0;
        renderChapterChoukai(ch);
      });
      document.getElementById("btnChoukaiRestart").addEventListener("click", () => {
        stopKaiwaPlayback();
        state.choukaiIdx = 0;
        qs.forEach((q) => {
          delete state.choukaiAnswers[q.id];
          delete state.choukaiShowTranscript[q.id];
        });
        renderChapterChoukai(ch);
      });
      return;
    }

    if (!state.choukaiAudioVerified) {
      renderChoukaiAudioGate(ch, cho, qs);
      return;
    }

    const q = qs[state.choukaiIdx];
    const picked = state.choukaiAnswers[q.id];
    const isAns = Number.isInteger(picked);
    const isOk = isAns && picked === q.answer;
    const revealQuestion = isAns || Boolean(state.choukaiForceTranscript);
    const optsId = Array.isArray(q.optionsId) ? q.optionsId : [];
    const qaText = typeof getQuestionQuickAnswer === "function" ? getQuestionQuickAnswer(q) : q.quickAnswer;
    const showTrans = Boolean(revealQuestion && state.choukaiShowTranscript[q.id] !== false);

    body.innerHTML = `
      <section class="study-section">
        <div class="grammar-card">
          ${sessionPillsHtml}
          <div class="chapter-header-top" style="margin-bottom:8px;">
            <span class="zone-pill zone-green">🎧 CHOUKAI BAB ${ch.num} · SESI ${activeSes.session} · SOAL ${state.choukaiIdx + 1}/${qs.length}</span>
            <span class="zone-pill zone-neutral">${esc(q.mondaiLabel)}</span>
            <span class="zone-pill zone-neutral">${formatJpHtml(activeSes.grammarFocus || cho.grammarFocus)}</span>
            <span class="zone-pill ${sum.isTuntas ? "zone-green" : sum.doneSessions > 0 ? "zone-amber" : "zone-neutral"}">Total: ${sum.totalCorrect}/${sum.totalQuestions} (${sum.totalPct}%) · ${sum.doneSessions}/${sum.sessionCount} sesi</span>
            ${sesProg && sesProg.done ? `<span class="zone-pill ${sesProg.bestPct >= 80 ? "zone-green" : "zone-amber"}">Terbaik Sesi ${activeSes.session}: ${sesProg.bestPct}%</span>` : ""}
            ${state.choukaiForceTranscript ? `<span class="zone-pill zone-amber">📜 Mode Transkrip</span>` : ""}
          </div>
          <h2 class="study-section-title" style="margin:0 0 6px;">${formatJpHtml(activeSes.title || cho.title)}</h2>
          <p class="section-sub" style="margin:0 0 12px;">${revealQuestion ? `Situasi: ${esc(q.situation)}` : "🎧 Situasi &amp; pertanyaan dibacakan lewat audio — teksnya terbuka setelah kamu menjawab."}</p>

          <div class="choukai-audio-box">
            <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px;">
              <div>
                <strong>${state.choukaiPlaying ? "🔊 Audio Percakapan Sedang Diputar..." : "🎧 Mode Uji Dengar Murni (Tanpa Teks)"}</strong>
                <div style="font-size:12.5px; color:var(--color-ink-muted); margin-top:2px;">
                  ${isAns ? "Kamu sudah menjawab — transkrip tersedia di bawah." : "Dengarkan percakapan lebih dulu sebelum memilih jawaban. Transkrip otomatis terbuka setelah menjawab."}
                </div>
              </div>
              <div class="kotoba-setting-pills">
                <button type="button" class="${state.choukaiPlaying ? "btn-danger-soft" : "btn-primary"}" id="btnChoukaiPlayAudio">
                  ${state.choukaiPlaying ? "⏹️ Hentikan Audio" : "🎧 Putar Audio Soal"}
                </button>
                <button type="button" class="pill-btn ${state.speechRate === 1.0 ? "pill-btn-accent" : ""}" data-ckrate="1">🔊 1.0×</button>
                <button type="button" class="pill-btn ${state.speechRate === 0.75 ? "pill-btn-accent" : ""}" data-ckrate="0.75">🐢 0.75×</button>
                <button type="button" class="pill-btn ${state.voiceSwapGender ? "pill-btn-accent" : ""}" id="btnChoukaiSwapVoice">⇄ Tukar Suara</button>
                <button type="button" class="pill-btn" id="btnChoukaiOpenGate">${state.choukaiForceTranscript ? "🎧 Kembali ke Mode Dengar" : "🎧 Tes Audio"}</button>
              </div>
            </div>
          </div>

          ${revealQuestion ? `
            <div class="quiz-prompt" style="margin-top:14px;">
              <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
                <span>${formatPromptHtml(q.prompt)}</span>
                ${ttsBtnHtml(q.prompt, "tts-btn-sm", "female", 0, 0.95)}
              </div>
              <div class="romaji" style="font-size:13px; margin-top:3px;">${esc(q.promptRomaji || jpFuriganaToRomaji(q.prompt))}</div>
              ${q.promptId ? `<div class="kaiwa-id" style="margin-top:4px;">Arti pertanyaan: ${esc(q.promptId)}</div>` : ""}
            </div>
          ` : `
            <div class="choukai-listen-card">
              <div class="choukai-listen-icon" aria-hidden="true">🎧</div>
              <div class="choukai-listen-body">
                <strong>Pertanyaan dibacakan melalui audio</strong>
                <p>Dengarkan percakapan dan pertanyaan sebelum memilih A/B/C/D. Teks pertanyaan &amp; situasi terbuka setelah kamu menjawab.</p>
              </div>
              <button type="button" class="pill-btn" id="btnChoukaiReplayPrompt">🔊 Putar Ulang Pertanyaan</button>
            </div>
          `}

          <div class="options-grid" style="margin-top:12px;">
            ${(q.options || []).map((opt, oi) => {
              let cls = "option-btn";
              if (isAns) {
                if (oi === q.answer) cls += " is-correct";
                else if (oi === picked) cls += " is-wrong";
              }
              const optRomaji = (Array.isArray(q.optionsRomaji) && q.optionsRomaji[oi]) || jpFuriganaToRomaji(opt);
              return `
                <button type="button" class="${cls}" data-ckopt="${oi}" ${isAns ? "disabled" : ""}>
                  <span class="opt-letter">${"ABCD"[oi]}</span>
                  <div>
                    <div class="jp">${formatJpHtml(opt)}</div>
                    ${optRomaji ? `<div class="romaji" style="font-size:12.5px; margin-top:2px;">${esc(optRomaji)}</div>` : ""}
                    ${isAns && optsId[oi] ? `<div style="font-size:12px; color:var(--color-ink-muted); margin-top:2px;">${esc(optsId[oi])}</div>` : ""}
                  </div>
                </button>
              `;
            }).join("")}
          </div>

          ${isAns ? `
            <div class="feedback-banner ${isOk ? "is-ok" : "is-bad"}" style="margin-top:12px;">
              ${isOk ? "✓ Jawaban Tepat!" : `✕ Jawaban Benar: ${"ABCD"[q.answer]}`}
            </div>
            ${qaText ? `<div class="quick-answer-box" style="margin-top:8px;"><strong>⚡ Jawaban Cepat:</strong> ${formatJpHtml(qaText)}</div>` : ""}
            ${renderOptionBreakdownHtml ? renderOptionBreakdownHtml(q, picked, { clsPrefix: "opt-exp", showRomaji: state.showRomaji }) : ""}
          ` : ""}

          ${revealQuestion ? `
            <div class="choukai-transcript-box">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                <strong>📜 Transkrip &amp; Terjemahan Audio</strong>
                <button type="button" class="pill-btn" id="btnChoukaiToggleTrans">${showTrans ? "Sembunyikan" : "Tampilkan"}</button>
              </div>
              ${showTrans ? `
                <div style="margin-top:8px; display:flex; flex-direction:column; gap:8px;">
                  ${(q.audioLines || []).map((line) => `
                    <div class="dokkai-line-row">
                      <div style="flex:1;">
                        <div style="font-size:12px; font-weight:700; color:var(--color-ink-muted);">${formatJpHtml(line.speaker)}</div>
                        <div class="kaiwa-jp">${formatJpHtml(line.jp)}</div>
                        <div class="romaji" style="font-size:12.5px;">${esc(line.romaji || jpFuriganaToRomaji(line.jp))}</div>
                        <div class="kaiwa-id">${esc(line.id)}</div>
                      </div>
                      ${ttsBtnHtml(line.jp, "tts-btn-sm", line.gender || "female", line.slot || 0, 1.0)}
                    </div>
                  `).join("")}
                </div>
              ` : ""}
            </div>
          ` : ""}

          <div style="margin-top:14px; display:flex; justify-content:space-between; gap:8px;">
            ${state.choukaiIdx > 0 ? `<button type="button" class="btn-secondary" id="btnChoukaiPrev">← Sebelumnya</button>` : `<span></span>`}
            ${isAns ? `<button type="button" class="btn-primary" id="btnChoukaiNext">${state.choukaiIdx + 1 < qs.length ? "Soal Berikutnya →" : "Lihat Hasil Choukai →"}</button>` : ""}
          </div>
        </div>
      </section>
    `;

    bindSessionPills();
    const choukaiQueue = () => {
      const lines = (q.audioLines || []).slice();
      if (!revealQuestion) lines.push({ jp: q.prompt, tts: q.prompt, gender: "female", slot: 2 });
      return lines;
    };
    document.getElementById("btnChoukaiPlayAudio").addEventListener("click", () => {
      if (state.choukaiPlaying) {
        stopKaiwaPlayback(true);
      } else {
        playDesktopAudioLines(choukaiQueue(), () => {
          if (state.view === "chapter" && state.selectedNum === ch.num && state.activeTab === "choukai") renderChapterChoukai(ch);
        }, "choukai");
        renderChapterChoukai(ch);
      }
    });
    const btnOpenGate = document.getElementById("btnChoukaiOpenGate");
    if (btnOpenGate) btnOpenGate.addEventListener("click", () => {
      stopKaiwaPlayback();
      state.choukaiAudioVerified = false;
      state.choukaiForceTranscript = false;
      state.choukaiAudioTested = false;
      renderChapterChoukai(ch);
    });
    const btnReplayPrompt = document.getElementById("btnChoukaiReplayPrompt");
    if (btnReplayPrompt) btnReplayPrompt.addEventListener("click", () => {
      speakJapanese(q.prompt, btnReplayPrompt, { gender: "female", roleSlot: 2 });
    });
    body.querySelectorAll("[data-ckrate]").forEach((b) => b.addEventListener("click", () => {
      state.speechRate = Number(b.dataset.ckrate) === 0.75 ? 0.75 : 1.0;
      persistPrefs();
      renderChapterChoukai(ch);
    }));
    document.getElementById("btnChoukaiSwapVoice").addEventListener("click", () => {
      state.voiceSwapGender = !state.voiceSwapGender;
      persistPrefs();
      renderChapterChoukai(ch);
    });
    body.querySelectorAll("[data-ckopt]").forEach((btn) => btn.addEventListener("click", () => {
      if (Number.isInteger(state.choukaiAnswers[q.id])) return;
      stopKaiwaPlayback();
      state.choukaiAnswers[q.id] = Number(btn.dataset.ckopt);
      const doneNow = qs.every((item) => Number.isInteger(state.choukaiAnswers[item.id]));
      if (doneNow) {
        const right = qs.filter((item) => state.choukaiAnswers[item.id] === item.answer).length;
        const pct = Math.round((right / Math.max(1, qs.length)) * 100);
        prof.choukai[ch.num] = recordSkillSessionScore(prof.choukai[ch.num], activeSes.session, right, qs.length, sessions);
        recordProfileHistory(prof, {
          kind: "choukai",
          scope: `bab-${ch.num}-sesi-${activeSes.session}`,
          label: `Choukai Bab ${ch.num} Sesi ${activeSes.session}`,
          correct: right,
          total: qs.length,
          pct
        });
        persistProfiles();
        renderSidebar();
      }
      renderChapterChoukai(ch);
    }));
    const btnTrans = document.getElementById("btnChoukaiToggleTrans");
    if (btnTrans) btnTrans.addEventListener("click", () => {
      state.choukaiShowTranscript[q.id] = !showTrans;
      renderChapterChoukai(ch);
    });
    const btnPrev = document.getElementById("btnChoukaiPrev");
    if (btnPrev) btnPrev.addEventListener("click", () => {
      stopKaiwaPlayback();
      state.choukaiIdx = Math.max(0, state.choukaiIdx - 1);
      renderChapterChoukai(ch);
    });
    const btnNext = document.getElementById("btnChoukaiNext");
    if (btnNext) btnNext.addEventListener("click", () => {
      stopKaiwaPlayback();
      state.choukaiIdx += 1;
      renderChapterChoukai(ch);
    });
  }

  // ===== HELPER KONTRAS & AKSI LANGSUNG (5 URUTAN MANUSIAWI) =====
  function renderNonExamplesHtml(list) {
    if (!Array.isArray(list) || list.length === 0) return "";
    return `
      <div class="nonexample-list">
        <div class="human-step-label">4 · Kontras Benar vs Salah</div>
        ${list.map((nx) => `
          <div class="nonexample-item">
            <div class="nonexample-pair">
              <div class="nonexample-right">
                <span class="nonexample-badge is-right">✓ Benar</span>
                <div class="jp">${formatJpHtml(nx.rightJp)}</div>
                ${nx.rightRomaji ? `<div class="romaji">${esc(nx.rightRomaji)}</div>` : ""}
                ${nx.rightId ? `<div class="nonexample-id">${esc(nx.rightId)}</div>` : ""}
              </div>
              <div class="nonexample-wrong">
                <span class="nonexample-badge is-wrong">❌ Salah</span>
                <div class="jp">${formatJpHtml(nx.wrongJp)}</div>
                ${nx.wrongRomaji ? `<div class="romaji">${esc(nx.wrongRomaji)}</div>` : ""}
              </div>
            </div>
            ${nx.why ? `<div class="nonexample-why">${formatJpHtml(nx.why)}</div>` : ""}
          </div>
        `).join("")}
      </div>
    `;
  }

  function renderMiniCheckHtml(items, scopePrefix) {
    if (!Array.isArray(items) || items.length === 0) return "";
    return `
      <div class="minicheck-box" data-mc-scope="${esc(scopePrefix || "mc")}">
        <div class="minicheck-head">
          <span>⚡ 5 · Aksi Langsung (Cek Kilat · Bebas Nilai)</span>
        </div>
        ${items.map((mc, idx) => `
          <div class="minicheck-item" data-mc-idx="${idx}" data-mc-ans="${Number(mc.answer)}">
            <div class="minicheck-prompt">${formatJpHtml(mc.prompt)}</div>
            ${mc.promptJp ? `
              <div class="minicheck-prompt-jp">
                <div class="jp">${formatJpHtml(mc.promptJp)}</div>
                ${mc.promptRomaji ? `<div class="romaji">${esc(mc.promptRomaji)}</div>` : ""}
              </div>
            ` : ""}
            <div class="minicheck-opts">
              ${(mc.options || []).map((opt, oi) => `
                <button type="button" class="minicheck-opt" data-mc-opt="${oi}">
                  <span class="jp">${formatJpHtml(opt.jp)}</span>
                  ${opt.romaji ? `<span class="romaji">${esc(opt.romaji)}</span>` : ""}
                </button>
              `).join("")}
            </div>
            <div class="minicheck-feedback" hidden></div>
            <div class="minicheck-meta-store" hidden data-right="${esc(mc.feedbackRight || "Tepat!")}" data-wrong="${esc(mc.feedbackWrong || "Coba cek rumusnya lagi ya.")}"></div>
            <button type="button" class="minicheck-reset" hidden>↻ Coba lagi</button>
          </div>
        `).join("")}
      </div>
    `;
  }

  function bindMiniCheckHandlers(container) {
    if (!container) return;
    container.querySelectorAll(".minicheck-box").forEach((box) => {
      box.addEventListener("click", (e) => {
        const optBtn = e.target.closest(".minicheck-opt");
        if (optBtn) {
          const item = optBtn.closest(".minicheck-item");
          if (!item || item.dataset.answered === "1") return;
          const picked = Number(optBtn.dataset.mcOpt);
          const ans = Number(item.dataset.mcAns);
          const isOk = picked === ans;
          item.dataset.answered = "1";
          item.querySelectorAll(".minicheck-opt").forEach((btn, idx) => {
            btn.disabled = true;
            if (idx === ans) btn.classList.add("is-correct");
            else if (idx === picked && !isOk) btn.classList.add("is-wrong");
          });
          const store = item.querySelector(".minicheck-meta-store");
          const msg = isOk
            ? (store ? store.dataset.right : "Tepat!")
            : (store ? store.dataset.wrong : "Kurang tepat.");
          const fb = item.querySelector(".minicheck-feedback");
          if (fb) {
            fb.hidden = false;
            fb.className = `minicheck-feedback ${isOk ? "is-correct" : "is-wrong"}`;
            fb.innerHTML = `<strong>${isOk ? "✓ Tepat!" : "❌ Belum tepat:"}</strong> ${formatJpHtml(msg)}`;
          }
          const resetBtn = item.querySelector(".minicheck-reset");
          if (resetBtn) resetBtn.hidden = false;
          return;
        }
        const resetBtn = e.target.closest(".minicheck-reset");
        if (resetBtn) {
          const item = resetBtn.closest(".minicheck-item");
          if (!item) return;
          delete item.dataset.answered;
          item.querySelectorAll(".minicheck-opt").forEach((btn) => {
            btn.disabled = false;
            btn.classList.remove("is-correct", "is-wrong");
          });
          const fb = item.querySelector(".minicheck-feedback");
          if (fb) {
            fb.hidden = true;
            fb.innerHTML = "";
          }
          resetBtn.hidden = true;
        }
      });
    });
  }

  // ===== MATERI PER BAB (TERMASUK MERGED BAB 17 UTUH + AUDIO TTS!) =====
  function renderChapterMateri(ch) {
    const body = document.getElementById("chapterBody");
    const teman = isTemanMode();
    const quizFooterText = ch.bankSize
      ? `Bank ${ch.bankSize} soal murni Bab ${ch.num}; setiap sesi menampilkan ${ch.quizSampleMin}–${ch.quizSampleMax} soal acak, tanpa batas waktu.`
      : `${ch.questions.length} soal fokus murni materi Bab ${ch.num} (tidak kecampur bab lain, tanpa batas waktu).`;
    const quizButtonLabel = ch.bankSize
      ? `Acak ${ch.quizSampleMin}–${ch.quizSampleMax} Soal`
      : `${ch.questions.length} Soal`;

    const bugsHtml = ch.bugs.map((b) => `
      <li>
        <strong>${esc(b.soal)}:</strong>
        <span class="bug-wrong">${formatJpHtml(b.salah)}</span> →
        <span class="bug-right">${formatJpHtml(b.benar)}</span>
        <div class="bug-why">${formatJpHtml(b.kenapa)}</div>
      </li>
    `).join("");

    let grammarHtml = "";
    let vocabHtml = "";
    let extraLabHtml = "";

    const renderExamples = (examples) => `
      <div class="example-list">
        ${examples.map((ex) => `
          <div class="example-item">
            <div class="jp-audio-row">
              <div>
                <div class="example-jp">${formatPromptHtml(ex.jp)}</div>
                <span class="romaji example-romaji">${formatRomajiHtml(ex.romaji)}</span>
              </div>
              ${ttsBtnHtml(ex.jp)}
            </div>
            <span class="example-id">${formatJpHtml(ex.id)}</span>
          </div>
        `).join("")}
      </div>
    `;

    const renderFormulaBox = (g) => `
      <div class="formula-box">
        <div class="formula-jp"><strong>${formatJpHtml(g.formula)}</strong></div>
        ${g.formulaRomaji ? `<div class="romaji formula-romaji">${esc(g.formulaRomaji)}</div>` : ""}
        ${g.formulaId ? `<div class="formula-id">${esc(g.formulaId)}</div>` : ""}
        ${Array.isArray(g.subFormulas) && g.subFormulas.length ? `
          <div class="subformula-list">
            ${g.subFormulas.map((sf) => `
              <div class="subformula-item">
                ${sf.label ? `<span class="subformula-label">${esc(sf.label)}</span>` : ""}
                <div class="subformula-jp"><strong>${formatJpHtml(sf.jp)}</strong></div>
                ${sf.romaji ? `<div class="romaji">${esc(sf.romaji)}</div>` : ""}
                ${sf.id ? `<div class="subformula-id">${esc(sf.id)}</div>` : ""}
              </div>
            `).join("")}
          </div>
        ` : ""}
      </div>
    `;

    const renderGrammarTable = (g) => g.table ? `
      <div class="table-wrap" style="margin-bottom: 14px;">
        <table class="vocab-table">
          <thead><tr><th>Kelompok</th><th>Aturan Perubahan</th><th>Contoh</th></tr></thead>
          <tbody>
            ${g.table.map((r) => `<tr><td><strong>${esc(r.k)}</strong></td><td>${formatJpHtml(r.aturan)}</td><td class="jp">${formatJpHtml(r.contoh)}</td></tr>`).join("")}
          </tbody>
        </table>
      </div>
    ` : "";

    const renderGrammarCardHtml = (g, babNum, gIdx) => {
      const hasHumanFlow = Boolean(g.why || g.analogy);
      if (hasHumanFlow) {
        return `
          <article class="grammar-card">
            <span class="grammar-num">${esc(g.num)}</span>
            <h3 class="grammar-title">${formatJpHtml(g.title)}</h3>
            ${g.why ? `
              <div class="human-step-box human-step-why">
                <div class="human-step-label">1 · Konteks &amp; Alasan</div>
                <p>${formatJpHtml(g.why)}</p>
              </div>
            ` : ""}
            ${g.analogy ? `
              <div class="human-step-box human-step-analogy">
                <div class="human-step-label">2 · Analogi &amp; Cara Bayangkan</div>
                <p>${formatJpHtml(g.analogy)}</p>
              </div>
            ` : ""}
            <div class="human-step-label" style="margin-top: 10px;">3 · Rumus Inti &amp; Aturan</div>
            ${renderFormulaBox(g)}
            ${g.explain ? `<p class="grammar-explain">${formatJpHtml(g.explain)}</p>` : ""}
            ${renderGrammarTable(g)}
            ${renderExamples(g.examples)}
            ${renderNonExamplesHtml(g.nonExamples)}
            ${g.trap ? `<div class="trap-note"><strong>Catatan Penting:</strong> ${formatJpHtml(g.trap)}</div>` : ""}
            ${renderMiniCheckHtml(g.miniCheck, `bab${babNum}_g${gIdx}`)}
          </article>
        `;
      }
      return `
        <article class="grammar-card">
          <span class="grammar-num">${esc(g.num)}</span>
          <h3 class="grammar-title">${formatJpHtml(g.title)}</h3>
          ${renderFormulaBox(g)}
          <p class="grammar-explain">${formatJpHtml(g.explain)}</p>
          ${renderGrammarTable(g)}
          ${renderExamples(g.examples)}
          ${renderNonExamplesHtml(g.nonExamples)}
          <div class="trap-note"><strong>Catatan Jebakan:</strong> ${formatJpHtml(g.trap)}</div>
          ${renderMiniCheckHtml(g.miniCheck, `bab${babNum}_g${gIdx}`)}
        </article>
      `;
    };

    if (ch.isMergedBab17) {
      extraLabHtml = `
        <section class="study-section">
          <h2 class="study-section-title">Lab Konjugasi Interaktif Bab 17: Klik Kata Kerja, Lihat Rumus Turunannya</h2>
          <p class="section-sub">Pilih satu dari 14 kata kerja di bawah untuk melihat perubahan <code><ruby>ます形<rt>けい</rt></ruby> → <ruby>ない形<rt>けい</rt></ruby> → 3 rumus Bab 17</code> sekaligus mendengar audionya.</p>
          <div class="lab-shell">
            <div class="lab-chips" id="labChips"></div>
            <div class="lab-stage" id="labStage"></div>
          </div>
        </section>
      `;

      grammarHtml = ch.grammarPointsRaw.map((g, gi) => renderGrammarCardHtml(g, ch.num, gi)).join("");

      vocabHtml = `
        <div class="vocab-stack">
          ${ch.vocabGroupsRaw.map((vg) => `
            <div>
              <h3 class="vocab-group-title">${esc(vg.title)}</h3>
              <div class="table-wrap">
                <table class="vocab-table">
                  <thead><tr><th>Jepang (Kanji)</th><th>Kelompok</th><th>Bentuk -Nai</th><th>Arti Indonesia</th><th>Audio</th></tr></thead>
                  <tbody>
                    ${vg.items.map((v) => `
                      <tr>
                        <td>
                          <div class="jp">${esc(v.jp)} <span class="kanji-inline">(${esc(v.kanji)})</span></div>
                          <div class="romaji">${esc(v.romaji)}</div>
                        </td>
                        <td><span class="group-badge">${esc(v.group)}</span></td>
                        <td class="jp">${esc(v.nai)}</td>
                        <td>${esc(v.arti)}</td>
                        <td>${ttsBtnHtml(v.jp)}</td>
                      </tr>
                    `).join("")}
                  </tbody>
                </table>
              </div>
            </div>
          `).join("")}
        </div>
      `;
    } else {
      grammarHtml = ch.grammar.map((g, gi) => renderGrammarCardHtml(g, ch.num, gi)).join("");

      const rawKotoba = Array.isArray(KOTOBA_BY_BAB[ch.num]) && KOTOBA_BY_BAB[ch.num].length > 0
        ? KOTOBA_BY_BAB[ch.num]
        : (ch.vocab || []).map((v, idx) => ({ id: `v${ch.num}_${idx}`, kana: v.jp, kanji: "", romaji: v.romaji, arti: v.arti }));
      const fullKotoba = orderKotobaEd2First(rawKotoba);

      const chKotobaArrPre = Array.isArray(KOTOBA_BY_BAB[ch.num]) ? KOTOBA_BY_BAB[ch.num] : (ch.vocab || []);
      const chEd1TotalPre = chKotobaArrPre.filter(isKotobaArchiveEd1).length;
      const chEd2TotalPre = chKotobaArrPre.filter(isKotobaEd2).length;
      const includeEd1Materi = Boolean(state.showEd1Archive);

      const renderChapterKotobaRows = (list, showArchiveEd1) => {
        const ed2List = (list || []).filter(isKotobaEd2);
        const ed1List = (list || []).filter(isKotobaArchiveEd1);
        const rowHtml = (v, isEd1) => `
          <tr class="${isEd1 ? "is-ed1-row" : ""}">
            <td>
              <div class="jp">${v.emoji && state.kotobaEmojiSize !== "off" ? `<span class="kotoba-emoji-inline" aria-hidden="true">${v.emoji}</span>` : ""}${esc(v.kana)} ${v.kanji ? `<span class="kanji-inline">(${esc(v.kanji)})</span>` : ""}${kotobaEditionBadgeHtml(v)}</div>
            </td>
            <td><div class="romaji">${esc(v.romaji)}</div></td>
            <td>${esc(v.arti)}</td>
            <td>${ttsBtnHtml(v.kana)}</td>
          </tr>
        `;
        const parts = ed2List.map((v) => rowHtml(v, false));
        if (showArchiveEd1 && ed1List.length > 0) {
          parts.push(`
            <tr class="vocab-archive-divider">
              <td colspan="4">📚 Arsip &amp; Referensi · Edisi 1 (${ed1List.length} kata — penambah kosakata di Kuis, tidak masuk Tes Akhir)</td>
            </tr>
          `);
          parts.push(...ed1List.map((v) => rowHtml(v, true)));
        }
        return parts.join("");
      };

      const toggleArchiveHtml = chEd1TotalPre > 0 ? `
        <div class="vocab-archive-toggle-wrap">
          <button type="button" class="pill-btn ${includeEd1Materi ? "is-active" : ""}" id="btnToggleChapterEd1">
            ${includeEd1Materi
              ? `📚 Sembunyikan Arsip Edisi 1 (${chEd1TotalPre} Kata) ▴`
              : `📚 Tampilkan Arsip &amp; Referensi Edisi 1 (${chEd1TotalPre} Kata) ▾`}
          </button>
        </div>
      ` : "";

      vocabHtml = `
        <div class="kotoba-search-row">
          <input type="search" class="profile-input" id="chapterKotobaSearch" placeholder="Cari kosakata Bab ${ch.num} (kana / kanji / romaji / arti)..." style="max-width: 340px;">
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button type="button" class="btn-secondary" id="btnChapterKotobaEmoji">
              ${state.kotobaEmojiSize === "off" ? "🖼️ Tampilkan Gambar" : "🙈 Sembunyikan Gambar"}
            </button>
            <button type="button" class="btn-secondary" id="btnChapterKotobaFlash">
              🃏 Flashcard Kotoba (${includeEd1Materi ? fullKotoba.length : chEd2TotalPre})
            </button>
            <button type="button" class="btn-primary" id="btnChapterKotobaFinal">
              🏆 Kuis Akhir Kotoba Bab ${ch.num} →
            </button>
          </div>
        </div>
        <div class="table-wrap">
          <table class="vocab-table">
            <thead><tr><th>Kana &amp; Kanji</th><th>Romaji</th><th>Arti Indonesia</th><th>Audio</th></tr></thead>
            <tbody id="chapterKotobaTbody">
              ${renderChapterKotobaRows(fullKotoba, includeEd1Materi)}
            </tbody>
          </table>
        </div>
        ${toggleArchiveHtml}
      `;
    }

    const chKotobaArr = Array.isArray(KOTOBA_BY_BAB[ch.num]) ? KOTOBA_BY_BAB[ch.num] : (ch.vocab || []);
    const chKotobaCount = chKotobaArr.length;
    const chKotobaEd2Count = chKotobaArr.filter(isKotobaEd2).length;
    const chKotobaEd1Count = chKotobaArr.filter(isKotobaArchiveEd1).length;
    const chKotobaHeadingMeta = chKotobaEd1Count > 0
      ? (state.showEd1Archive
        ? `Edisi 2: ${chKotobaEd2Count} Kata · Arsip Ed. 1: ${chKotobaEd1Count} Kata`
        : `Edisi 2 · ${chKotobaEd2Count} Kata`)
      : `Kotoba · ${chKotobaCount} Kata`;

    body.innerHTML = `
      <section class="inline-cheatsheet">
        <div class="inline-cheatsheet-head">
          <div>
            <p class="eyebrow">CHEAT SHEET KHUSUS BAB ${ch.num}</p>
            <h2 class="inline-cheatsheet-title">${formatJpHtml(ch.cheatSheet.title)}</h2>
          </div>
        </div>
        ${buildCheatSheetTablesHtml(ch.cheatSheet)}
      </section>

      ${!teman ? `
        <section class="bug-callout ${ZONE_META[ch.zone].callout}">
          <div class="bug-callout-title">Catatan Hasil Tes 100 Soal di Bab ${ch.num}</div>
          <ul class="bug-list">${bugsHtml}</ul>
        </section>
      ` : ""}

      ${extraLabHtml}

      <section class="study-section">
        <h2 class="study-section-title">Penjelasan Tata Bahasa Lengkap Bab ${ch.num}</h2>
        <div class="grammar-stack">${grammarHtml}</div>
      </section>

      <section class="study-section">
        <h2 class="study-section-title">Kosakata Lengkap Bab ${ch.num} (${chKotobaHeadingMeta})</h2>
        ${ch.isMergedBab17 ? `
          <div style="margin-bottom: 12px; display:flex; gap:8px; flex-wrap:wrap;">
            <button type="button" class="btn-secondary" id="btnChapterKotobaFlash">
              🃏 Flashcard Kotoba Bab 17 (${chKotobaCount} Kata)
            </button>
            <button type="button" class="btn-primary" id="btnChapterKotobaFinal">
              🏆 Kuis Akhir Kotoba Bab 17 →
            </button>
          </div>
        ` : ""}
        ${vocabHtml}
      </section>

      <div class="study-footer-cta">
        <div>
          <h3>Siap latihan murni Bab ${ch.num}?</h3>
          <p style="font-size: 14px; color: var(--color-ink-muted); margin-top: 4px;">
            ${quizFooterText}
          </p>
        </div>
        <button type="button" class="btn-primary" id="btnGoChapterQuiz">
          Mulai Kuis Bab ${ch.num} (${quizButtonLabel}) →
        </button>
      </div>
    `;

    if (ch.isMergedBab17) {
      renderBab17Lab(ch);
    }

    const btnFlash = document.getElementById("btnChapterKotobaFlash");
    if (btnFlash) {
      btnFlash.addEventListener("click", () => openKotobaFlashcard(String(ch.num), "flip"));
    }
    const btnChapterEmoji = document.getElementById("btnChapterKotobaEmoji");
    if (btnChapterEmoji) {
      btnChapterEmoji.addEventListener("click", () => {
        const searchEl = document.getElementById("chapterKotobaSearch");
        const q = searchEl ? searchEl.value : "";
        toggleKotobaEmojiVisibility();
        renderChapterMateri(ch);
        if (q) {
          const nextSearch = document.getElementById("chapterKotobaSearch");
          if (nextSearch) {
            nextSearch.value = q;
            nextSearch.dispatchEvent(new Event("input"));
          }
        }
      });
    }
    const btnKotobaFinal = document.getElementById("btnChapterKotobaFinal");
    if (btnKotobaFinal) {
      btnKotobaFinal.addEventListener("click", () => openKotobaFlashcard(String(ch.num), "final"));
    }
    const btnToggleEd1 = document.getElementById("btnToggleChapterEd1");
    if (btnToggleEd1) {
      btnToggleEd1.addEventListener("click", () => {
        state.showEd1Archive = !state.showEd1Archive;
        persistPrefs();
        renderChapterMateri(ch);
      });
    }
    const chSearch = document.getElementById("chapterKotobaSearch");
    if (chSearch) {
      chSearch.addEventListener("input", () => {
        const q = chSearch.value.trim().toLowerCase();
        const fullList = KOTOBA_BY_BAB[ch.num] || [];
        const filtered = q
          ? fullList.filter((v) =>
              v.kana.toLowerCase().includes(q) ||
              (v.kanji || "").toLowerCase().includes(q) ||
              v.romaji.toLowerCase().includes(q) ||
              v.arti.toLowerCase().includes(q)
            )
          : fullList;
        const tbody = document.getElementById("chapterKotobaTbody");
        if (tbody) {
          const ordered = orderKotobaEd2First(filtered);
          const ed2Filtered = ordered.filter(isKotobaEd2);
          const ed1Filtered = ordered.filter(isKotobaArchiveEd1);
          const renderRow = (v, isEd1) => `
            <tr class="${isEd1 ? "is-ed1-row" : ""}">
              <td><div class="jp">${v.emoji && state.kotobaEmojiSize !== "off" ? `<span class="kotoba-emoji-inline" aria-hidden="true">${v.emoji}</span>` : ""}${esc(v.kana)} ${v.kanji ? `<span class="kanji-inline">(${esc(v.kanji)})</span>` : ""}${kotobaEditionBadgeHtml(v)}</div></td>
              <td><div class="romaji">${esc(v.romaji)}</div></td>
              <td>${esc(v.arti)}</td>
              <td>${ttsBtnHtml(v.kana)}</td>
            </tr>
          `;
          const rows = ed2Filtered.map((v) => renderRow(v, false));
          if (state.showEd1Archive && ed1Filtered.length > 0) {
            rows.push(`
              <tr class="vocab-archive-divider">
                <td colspan="4">📚 Arsip &amp; Referensi · Edisi 1 (${ed1Filtered.length} kata — penambah kosakata di Kuis, tidak masuk Tes Akhir)</td>
              </tr>
            `);
            rows.push(...ed1Filtered.map((v) => renderRow(v, true)));
          }
          tbody.innerHTML = rows.join("") || `<tr><td colspan="4" style="text-align:center; color:var(--color-ink-subtle);">Tidak ada kata yang cocok dengan "${esc(q)}".</td></tr>`;
        }
      });
    }

    bindMiniCheckHandlers(body);

    document.getElementById("btnGoChapterQuiz").addEventListener("click", () => {
      state.activeTab = "kuis";
      renderChapterView();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  function renderBab17Lab(ch) {
    const chipsEl = document.getElementById("labChips");
    const stageEl = document.getElementById("labStage");
    if (!chipsEl || !stageEl) return;

    chipsEl.innerHTML = ch.conjugationLab.map((item, idx) => `
      <button type="button" class="lab-chip ${idx === state.labIndex ? "is-active" : ""}" data-lab-idx="${idx}">
        <span class="jp">${esc(item.masu)}</span>
        <span class="lab-chip-arti">${esc(item.arti)}</span>
      </button>
    `).join("");

    chipsEl.querySelectorAll(".lab-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.labIndex = Number(btn.dataset.labIdx);
        renderBab17Lab(ch);
      });
    });

    const cur = ch.conjugationLab[state.labIndex];
    const naiStem = cur.nai.slice(0, -1);
    const naiStemRomaji = cur.naiRomaji.slice(0, -1);

    stageEl.innerHTML = `
      <div class="jp-audio-row-center">
        <div>
          <span class="group-badge">Kelompok ${esc(cur.group)}</span>
          <h3 class="lab-word"><span class="jp">${esc(cur.masu)}</span> <span class="romaji">(${esc(cur.romaji)})</span> — ${esc(cur.arti)}</h3>
        </div>
        ${ttsBtnHtml(cur.masu)}
      </div>

      <div class="lab-pipeline">
        <div class="pipe-step">
          <span class="pipe-label">1. Bentuk ます</span>
          <div class="jp-audio-row-center">
            <strong class="jp">${esc(cur.masu)}</strong>
            ${ttsBtnHtml(cur.masu)}
          </div>
        </div>
        <span class="pipe-arrow" aria-hidden="true">→</span>
        <div class="pipe-step pipe-step-accent">
          <span class="pipe-label">2. Perubahan</span>
          <strong>${esc(cur.changeFrom)} → ${esc(cur.changeTo)}</strong>
        </div>
        <span class="pipe-arrow" aria-hidden="true">→</span>
        <div class="pipe-step pipe-step-result">
          <span class="pipe-label">3. Bentuk -Nai</span>
          <div class="jp-audio-row-center">
            <strong class="jp">${esc(cur.nai)}</strong>
            ${ttsBtnHtml(cur.nai)}
          </div>
          <span class="romaji">${esc(cur.naiRomaji)}</span>
        </div>
      </div>

      <p class="lab-rule"><strong>Aturan:</strong> ${esc(cur.rule)}</p>

      <div class="lab-derived-grid">
        <div class="derived-box">
          <div class="jp-audio-row-center">
            <span class="derived-label">Tolong jangan ~</span>
            ${ttsBtnHtml(`${cur.nai}で ください`)}
          </div>
          <div class="jp">${esc(cur.nai)}で ください</div>
          <div class="romaji">${esc(cur.naiRomaji)}de kudasai</div>
        </div>
        <div class="derived-box">
          <div class="jp-audio-row-center">
            <span class="derived-label">HARUS ~ (coret い)</span>
            ${ttsBtnHtml(`${naiStem}ければ なりません`)}
          </div>
          <div class="jp">${esc(naiStem)}ければ なりません</div>
          <div class="romaji">${esc(naiStemRomaji)}kereba narimasen</div>
        </div>
        <div class="derived-box">
          <div class="jp-audio-row-center">
            <span class="derived-label">TIDAK PERLU ~ (coret い)</span>
            ${ttsBtnHtml(`${naiStem}くても いいです`)}
          </div>
          <div class="jp">${esc(naiStem)}くても いいです</div>
          <div class="romaji">${esc(naiStemRomaji)}kute mo ii desu</div>
        </div>
      </div>

      <div class="trap-note" style="margin-top: 12px;"><strong>Tips:</strong> ${esc(cur.trap)}</div>
    `;
  }

  return {
    openChapter,
    resetQuiz,
    renderChapterView,
    startKaiwaAutoPlay,
    buildKaiwaPanelParts,
    wireKaiwaPanelControls,
    renderChapterKaiwa,
    renderChapterDokkai,
    renderChapterChoukai,
    renderNonExamplesHtml,
    renderMiniCheckHtml,
    bindMiniCheckHandlers
  };
}
