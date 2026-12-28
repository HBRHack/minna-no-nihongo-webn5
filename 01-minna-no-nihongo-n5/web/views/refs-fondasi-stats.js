/**
 * Modul View Referensi, Fondasi, Kaiwa Kasual, Mensetsu 33, & Statistik N5 (Zero-Build Native ES Module)
 * Diekstrak dari web/app.js (Fase 5):
 * - Referensi Minna N5 (26 topik termasuk pronomina_kosoado, konjungsi_n5, imbuhan_dasar_n5, antonim_doushi, sinonim_n5)
 * - Kuis Kaiwa (Buku & Kasual), Kaiwa Kasual (20 skenario)
 * - Fondasi Dasar (11 pilar), Mensetsu 33, & Statistik Progres
 *
 * Pola arsitektur: Context Injection (0 circular import ke app.js).
 */
export function createRefsFondasiStatsView(ctx) {
  const {
    esc,
    formatJpHtml,
    formatPromptHtml,
    shuffleQuestionOptions,
    ensureExtendedProfileFields,
    recordProfileHistory,
    getQuestionQuickAnswer,
    renderOptionBreakdownHtml,
    isKotobaEd2,
    getKotobaRecallBabStatus,
    summarizeKotobaRecallAchievements,
    numberToJapanese,
    DATE_READINGS,
    summarizeKanaProgress,
    buildMensetsuQuizDeck,
    getSkillSessions,
    summarizeSkillBabProgress
  } = window.MNN_SHARED || {};

  const { state } = ctx;
  const {
    ALL_CHAPTERS,
    KAIWA_CASUAL,
    CHOUKAI_BY_BAB,
    DOKKAI_BY_BAB,
    MENSETSU_DATA,
    FONDASI_DATA,
    KOTOBA_BY_BAB,
    REFERENCES,
    getAllKotoba,
    getAllEd2KotobaByBab
  } = ctx.data;
  const { activeProfile, ensureProfileKotoba, persistProfiles, isMastered } = ctx.storage;
  const { ttsBtnHtml, stopKaiwaPlayback, speakJapanese } = ctx.audio;
  const { syncRoute, openChapter } = ctx.nav;
  const {
    updateCheatButtonLabel,
    renderSidebar,
    resetQuiz,
    renderQuizBody,
    startKaiwaAutoPlay,
    buildKaiwaPanelParts,
    wireKaiwaPanelControls,
    renderNonExamplesHtml,
    renderMiniCheckHtml,
    bindMiniCheckHandlers
  } = ctx.ui;

  // ===== REFERENSI MINNA NO NIHONGO (11 KATEGORI) =====
  function getRefCategory(id) {
    return REFERENCES.find((r) => r.id === id) || REFERENCES[0];
  }

  function openReferences(refId, tab, opts) {
    stopKaiwaPlayback();
    const fromHistory = !!(opts && opts.fromHistory);
    const nextId = refId || state.selectedRefId;
    const nextTab = tab || "materi";
    if (nextId === "mensetsu") {
      state.view = "references";
      state.selectedNum = null;
      state.selectedRefId = "mensetsu";
      state.refTab = nextTab;
      state.activeTab = nextTab === "kuis" ? "kuis" : "materi";
      state.activeRefQuizObj = null;
      state.mensetsuMode = nextTab === "kuis" ? "quiz" : "list";
      if (state.mensetsuMode === "quiz" && (!fromHistory || !state.mensetsuQuizDeck.length)) {
        state.mensetsuQuizDeck = buildMensetsuQuizDeck(MENSETSU_DATA.questions);
        state.mensetsuQuizIdx = 0;
        state.mensetsuQuizPicked = null;
        state.mensetsuQuizCorrect = 0;
      }
      updateCheatButtonLabel();
      renderSidebar();
      renderReferencesView();
      if (!fromHistory) window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const sameTarget = state.view === "references"
      && state.selectedRefId === nextId
      && state.refTab === nextTab
      && state.activeRefQuizObj
      && state.activeRefQuizObj.refId !== "mix";
    state.view = "references";
    state.selectedNum = null;
    if (refId) state.selectedRefId = refId;
    state.refTab = nextTab;
    state.activeTab = state.refTab === "kuis" ? "kuis" : "materi";
    if (fromHistory && sameTarget) {
      updateCheatButtonLabel();
      renderSidebar();
      renderReferencesView();
      return;
    }
    const refCat = getRefCategory(state.selectedRefId);
    state.activeRefQuizObj = {
      num: "Ref",
      isFinalExam: true,
      isRefQuiz: true,
      refId: refCat.id,
      title: `Kuis Referensi: ${refCat.title}`,
      questions: refCat.questions
    };
    resetQuiz(refCat.questions.map((_, i) => i), `Kuis ${refCat.title} (${refCat.questions.length} Soal)`, false);
    updateCheatButtonLabel();
    renderSidebar();
    renderReferencesView();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Kuis acak gabungan semua kategori referensi (dipakai tombol & rute #/ref/mix/kuis).
  function openRefMixQuiz() {
    stopKaiwaPlayback();
    const pool = REFERENCES.flatMap((r) => r.questions);
    const shuffled = [...pool].sort(() => Math.random() - 0.5).slice(0, 20);
    state.view = "references";
    state.selectedNum = null;
    state.refTab = "kuis";
    state.activeTab = "kuis";
    state.activeRefQuizObj = {
      num: "Ref",
      isFinalExam: true,
      isRefQuiz: true,
      refId: "mix",
      title: "Kuis Acak Semua Referensi (20 Soal)",
      questions: shuffled
    };
    resetQuiz(shuffled.map((_, i) => i), "Kuis Acak Semua Referensi (20 Soal)", false);
    updateCheatButtonLabel();
    renderSidebar();
    renderReferencesView();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const REF_GROUPS = [
    { id: "waktu_angka", label: "🔢 Angka, Waktu & Tata Bahasa", ids: ["angka", "tanggal", "tanya_adverbia", "antonim", "antonim_doushi", "sinonim_n5", "imbuhan_dasar_n5", "konjugasi_partikel", "pronomina_kosoado", "konjungsi_n5"] },
    { id: "keseharian", label: "🏠 Rumah, Makanan & Tubuh", ids: ["warna", "makanan", "keluarga", "tubuh", "olahraga", "rumah"] },
    { id: "kota_kerja", label: "🚉 Kota, Transpor & Profesi", ids: ["stasiun", "kota", "profesi", "atm_pos", "lalu_lintas", "depato_libur"] },
    { id: "budaya_mensetsu", label: "🎭 Salam, Budaya & Mensetsu", ids: ["budaya", "aisatsu", "survival", "aksi_sapaan", "mensetsu"] }
  ];

  function renderReferencesView() {
    syncRoute();
    const ws = document.getElementById("workspace");
    const isMixQuizActive = state.refTab === "kuis" && !!(state.activeRefQuizObj && state.activeRefQuizObj.refId === "mix");
    const isMensetsu = state.selectedRefId === "mensetsu" && !isMixQuizActive;
    const cat = getRefCategory(isMensetsu ? null : state.selectedRefId);
    const totalRefQ = REFERENCES.reduce((s, r) => s + r.questions.length, 0);
    const prof = activeProfile();
    ensureExtendedProfileFields(prof);
    const refScores = prof.refs || {};
    const msPracticedCount = (prof.mensetsu && Array.isArray(prof.mensetsu.practicedIds)) ? prof.mensetsu.practicedIds.length : 0;

    const activeGroupId = REF_GROUPS.some((g) => g.id === state.refGroupFilter) ? state.refGroupFilter : "all";
    state.refGroupFilter = activeGroupId;
    const activeGroup = REF_GROUPS.find((g) => g.id === activeGroupId) || null;
    const groupSet = activeGroup ? new Set(activeGroup.ids) : null;
    const activeId = isMensetsu ? "mensetsu" : cat.id;
    const visibleRefs = groupSet ? REFERENCES.filter((r) => groupSet.has(r.id) || r.id === activeId) : REFERENCES;
    const showMensetsuCard = !groupSet || groupSet.has("mensetsu") || activeId === "mensetsu";
    const countForGroup = (g) => g.ids.reduce((acc, id) => {
      if (id === "mensetsu") return acc + 1;
      return acc + (REFERENCES.some((r) => r.id === id) ? 1 : 0);
    }, 0);

    const groupFilterHtml = `
      <div class="mode-tabs" role="tablist" aria-label="Filter kelompok referensi" style="margin-bottom:10px; flex-wrap:wrap;">
        <button type="button" class="mode-tab ${activeGroupId === "all" ? "is-active" : ""}" data-refgroup="all" role="tab">
          📚 Semua (${REFERENCES.length + 1})
        </button>
        ${REF_GROUPS.map((g) => `
          <button type="button" class="mode-tab ${activeGroupId === g.id ? "is-active" : ""}" data-refgroup="${esc(g.id)}" role="tab">
            ${esc(g.label)} (${countForGroup(g)})
          </button>
        `).join("")}
      </div>
    `;

    const catGridHtml = `
      ${groupFilterHtml}
      <div class="ref-cat-grid" role="tablist" aria-label="Pilih kategori referensi">
        ${visibleRefs.map((r) => {
          const sc = refScores[r.id];
          return `
            <button type="button" class="ref-cat-btn ${!isMensetsu && r.id === cat.id ? "is-active" : ""}" data-ref-id="${esc(r.id)}">
              <span class="ref-cat-icon" aria-hidden="true">${r.icon}</span>
              <span class="ref-cat-name">${esc(r.title)}</span>
              <span class="ref-cat-count">${sc ? `Skor ${sc.bestPct}% · ` : ""}${r.questions.length} soal kuis</span>
            </button>
          `;
        }).join("")}
        ${showMensetsuCard ? `
        <button type="button" class="ref-cat-btn ${isMensetsu ? "is-active" : ""}" data-ref-id="mensetsu">
          <span class="ref-cat-icon" aria-hidden="true">🎤</span>
          <span class="ref-cat-name">Mensetsu Wajib (33)</span>
          <span class="ref-cat-count">${msPracticedCount}/33 dilatih · ${prof.mensetsu && prof.mensetsu.quizBest ? `Best ${prof.mensetsu.quizBest.bestPct}%` : "10 soal kuis"}</span>
        </button>
        ` : ""}
      </div>
    `;

    ws.innerHTML = `
      <section class="chapter-header">
        <div class="chapter-header-top">
          <span class="zone-pill zone-green">REFERENSI LENGKAP MINNA NO NIHONGO I &amp; MENSETSU (参考語彙)</span>
          <span class="zone-pill zone-neutral">${REFERENCES.length + 1} Kategori · ${totalRefQ + 10} Soal Interaktif · Audio 🔊</span>
        </div>
        <h1 class="page-title">${isMensetsu ? `🎤 ${esc((MENSETSU_DATA.meta && MENSETSU_DATA.meta.title) || "Simulasi Mensetsu 33 Pertanyaan")}` : `${cat.icon} ${esc(cat.title)}`}</h1>
        <p class="page-lead">${isMensetsu ? esc((MENSETSU_DATA.meta && MENSETSU_DATA.meta.subtitle) || "") : `${esc(cat.summary)} <span style="opacity:0.8">(${esc(cat.refSource)})</span>`}</p>

        ${catGridHtml}

        <div class="mode-tabs" role="tablist">
          ${isMensetsu ? `
            <button type="button" class="mode-tab ${state.mensetsuMode === "list" ? "is-active" : ""}" id="tabRefMateri" role="tab">
              1. Daftar 33 Pertanyaan &amp; Template (${msPracticedCount}/33)
            </button>
            <button type="button" class="mode-tab ${state.mensetsuMode === "quiz" ? "is-active" : ""}" id="tabRefKuis" role="tab">
              2. Kuis Respon Mensetsu (10 Soal)
            </button>
          ` : `
            <button type="button" class="mode-tab ${state.refTab === "materi" ? "is-active" : ""}" id="tabRefMateri" role="tab">
              1. Materi &amp; Kartu Interaktif
            </button>
            <button type="button" class="mode-tab ${state.refTab === "kuis" ? "is-active" : ""}" id="tabRefKuis" role="tab">
              2. Kuis ${esc(cat.title.split(" (")[0])} (${cat.questions.length} Soal)
            </button>
          `}
          <button type="button" class="mode-tab" id="btnRefMixQuiz" role="tab">
            🎲 Kuis Acak Semua Referensi (20 Soal)
          </button>
        </div>
      </section>

      <div id="chapterBody"></div>
    `;

    ws.querySelectorAll("[data-refgroup]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.refGroupFilter = btn.dataset.refgroup || "all";
        renderReferencesView();
      });
    });
    ws.querySelectorAll("[data-ref-id]").forEach((btn) => {
      btn.addEventListener("click", () => openReferences(btn.dataset.refId, "materi"));
    });
    document.getElementById("tabRefMateri").addEventListener("click", () => {
      openReferences(isMensetsu ? "mensetsu" : cat.id, "materi");
    });
    document.getElementById("tabRefKuis").addEventListener("click", () => {
      openReferences(isMensetsu ? "mensetsu" : cat.id, "kuis");
    });
    document.getElementById("btnRefMixQuiz").addEventListener("click", () => {
      openRefMixQuiz();
    });

    const bodyEl = document.getElementById("chapterBody");
    if (isMensetsu) {
      renderMensetsuBody(bodyEl);
    } else if (state.refTab === "materi") {
      renderRefMateriBody(cat);
    } else {
      renderQuizBody(state.activeRefQuizObj);
    }
  }

  function renderRefMateriBody(cat) {
    const body = document.getElementById("chapterBody");

    let widgetHtml = "";
    if (cat.interactiveWidget === "number_converter") {
      const res = numberToJapanese(state.converterVal);
      widgetHtml = `
        <section class="widget-box">
          <div class="widget-head">
            <h3>🔢 Lab Interaktif: Ketik Angka (0 – 99.999) → Bacaan Jepang + Audio</h3>
            <span class="zone-pill zone-orange">Cek Pengecualian 300/600/800/3000/8000/10000!</span>
          </div>
          <div class="num-controls">
            <input type="number" min="0" max="99999" id="numConvInput" class="num-input" value="${state.converterVal}">
            <div class="preset-chips">
              ${[300, 600, 800, 3000, 3800, 8600, 10000, 25600].map((v) => `
                <button type="button" class="filter-chip" data-preset-num="${v}">${v.toLocaleString("id-ID")}</button>
              `).join("")}
            </div>
          </div>
          <div class="num-result-box" id="numResultBox">
            <div class="jp-audio-row-center">
              <div class="num-result-jp">${esc(res.jp)}</div>
              ${ttsBtnHtml(res.jp)}
            </div>
            <div class="romaji">${esc(res.romaji)}</div>
            <div style="font-size:13px; color: var(--color-ink-muted); margin-top:4px;">${esc(res.note)}</div>
          </div>
        </section>
      `;
    } else if (cat.interactiveWidget === "date_picker") {
      const [dJp, dRom, isSpec] = DATE_READINGS[state.selectedDate];
      widgetHtml = `
        <section class="widget-box">
          <div class="widget-head">
            <h3>📅 Kalender Interaktif Tanggal 1–31 (Klik Tanggal Mana Saja!)</h3>
            <span class="zone-pill zone-orange">Warna Oranye = Bacaan Pengecualian!</span>
          </div>
          <div class="date-grid">
            ${Array.from({ length: 31 }, (_, i) => i + 1).map((d) => {
              const sp = DATE_READINGS[d][2];
              const sel = d === state.selectedDate;
              return `<button type="button" class="date-btn ${sp ? "is-special" : ""} ${sel ? "is-selected" : ""}" data-pick-date="${d}">${d}日</button>`;
            }).join("")}
          </div>
          <div class="num-result-box" id="dateReadout">
            <div class="jp-audio-row-center">
              <div class="num-result-jp">Tanggal ${state.selectedDate} (${state.selectedDate}日) = ${esc(dJp)}</div>
              ${ttsBtnHtml(dJp)}
            </div>
            <div class="romaji">${esc(dRom)}</div>
            <div style="font-size:13px; color: var(--color-ink-muted); margin-top:4px;">
              ${isSpec ? "⚠️ Termasuk tanggal PENGECUALIAN — wajib dihafal!" : "✓ Aturan normal (Angka + にち)."}
            </div>
          </div>
        </section>
      `;
    }

    const groupsHtml = cat.groups.map((grp) => `
      <section class="study-section">
        <h2 class="study-section-title">${esc(grp.name)}</h2>
        <div class="ref-word-grid">
          ${grp.items.map((it) => `
            <div class="ref-word-card ${state.flashcardMode ? "is-flash-hidden" : ""}" role="button" tabindex="0" data-flip-card="1">
              ${grp.isColor && it.hex ? `<span class="color-swatch" style="background:${it.hex};" aria-hidden="true"></span>` : ""}
              <div class="ref-word-body">
                <div class="jp">${esc(it.jp)} ${it.kanji && it.kanji !== "—" ? `<span class="kanji-inline">(${esc(it.kanji)})</span>` : ""}</div>
                <div class="romaji">${esc(it.romaji)}</div>
                <div class="ref-word-arti">${esc(it.arti)}</div>
              </div>
              ${ttsBtnHtml(it.jp)}
            </div>
          `).join("")}
        </div>
      </section>
    `).join("");

    body.innerHTML = `
      <div class="cheatsheet-takeaway" style="margin-top: 20px;">💡 Catatan Penting: ${esc(cat.tip)}</div>

      ${widgetHtml}

      <div class="ref-toolbar">
        <button type="button" class="pill-btn ${state.flashcardMode ? "pill-btn-accent" : ""}" id="btnToggleFlashcard">
          ${state.flashcardMode ? "🙈 Mode Flashcard: AKTIF (Klik kartu untuk intip arti)" : "🃏 Aktifkan Mode Flashcard (Sembunyikan Arti)"}
        </button>
        <button type="button" class="btn-primary" id="btnStartThisRefQuiz">
          Mulai Kuis ${esc(cat.title.split(" (")[0])} (${cat.questions.length} Soal) →
        </button>
      </div>

      ${groupsHtml}
    `;

    document.getElementById("btnToggleFlashcard").addEventListener("click", () => {
      state.flashcardMode = !state.flashcardMode;
      renderRefMateriBody(cat);
    });
    body.querySelectorAll("[data-flip-card]").forEach((card) => {
      const toggleCard = () => {
        if (state.flashcardMode) card.classList.toggle("is-flash-hidden");
      };
      card.addEventListener("click", toggleCard);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggleCard();
        }
      });
    });
    document.getElementById("btnStartThisRefQuiz").addEventListener("click", () => openReferences(cat.id, "kuis"));

    const numInput = document.getElementById("numConvInput");
    if (numInput) {
      const updateNum = (val) => {
        state.converterVal = Math.max(0, Math.min(99999, Number(val) || 0));
        const r = numberToJapanese(state.converterVal);
        document.getElementById("numResultBox").innerHTML = `
          <div class="jp-audio-row-center">
            <div class="num-result-jp">${esc(r.jp)}</div>
            ${ttsBtnHtml(r.jp)}
          </div>
          <div class="romaji">${esc(r.romaji)}</div>
          <div style="font-size:13px; color: var(--color-ink-muted); margin-top:4px;">${esc(r.note)}</div>
        `;
      };
      numInput.addEventListener("input", (e) => updateNum(e.target.value));
      body.querySelectorAll("[data-preset-num]").forEach((b) => {
        b.addEventListener("click", () => {
          numInput.value = b.dataset.presetNum;
          updateNum(b.dataset.presetNum);
        });
      });
    }

    body.querySelectorAll("[data-pick-date]").forEach((b) => {
      b.addEventListener("click", () => {
        state.selectedDate = Number(b.dataset.pickDate);
        const [pickedJp] = DATE_READINGS[state.selectedDate];
        speakJapanese(pickedJp);
        renderRefMateriBody(cat);
      });
    });
  }


  // ===== KAIWA QUIZ (BUKU & KASUAL), KAIWA KASUAL, FONDASI, MENSETSU 33, & STATISTIK =====
  function startDesktopKaiwaQuiz(questions, label, scopeKey) {
    const arr = Array.isArray(questions) ? questions : [];
    state.kaiwaQuizDeck = arr.map((q) => shuffleQuestionOptions({ ...q, type: "mcq" }, 0));
    state.kaiwaQuizIdx = 0;
    state.kaiwaQuizPicked = null;
    state.kaiwaQuizCorrect = 0;
    state.kaiwaQuizLabel = label || "Kuis Kaiwa";
    state.kaiwaQuizScopeKey = scopeKey || "kaiwa";
    state.kaiwaQuizActive = true;
  }

  function renderDesktopKaiwaQuizHtml() {
    const deck = state.kaiwaQuizDeck || [];
    const total = deck.length;
    if (total === 0 || state.kaiwaQuizIdx >= total) {
      const pct = total > 0 ? Math.round((state.kaiwaQuizCorrect / total) * 100) : 0;
      return `
        <div class="result-card">
          <p class="eyebrow">HASIL · ${esc(state.kaiwaQuizLabel)}</p>
          <div class="result-score">${state.kaiwaQuizCorrect} / ${total} <span class="result-pct">(${pct}%)</span></div>
          <p class="result-msg">${pct >= 80 ? "Mantap! Pemahaman dialog Kaiwa ini sudah sangat kuat." : "Bagus! Ulangi audio dialog lalu coba kuisnya sekali lagi."}</p>
          <div class="result-actions">
            <button type="button" class="btn-primary" id="btnKwQuizRetry">🔁 Ulangi Kuis</button>
            <button type="button" class="btn-secondary" id="btnKwQuizClose">← Kembali ke Dialog</button>
          </div>
        </div>
      `;
    }
    const q = deck[state.kaiwaQuizIdx];
    const answered = state.kaiwaQuizPicked !== null;
    const isOk = answered && state.kaiwaQuizPicked === q.answer;
    const qaText = typeof getQuestionQuickAnswer === "function" ? getQuestionQuickAnswer(q) : "";
    const breakdownHtml = typeof renderOptionBreakdownHtml === "function"
      ? renderOptionBreakdownHtml(q, state.kaiwaQuizPicked, { clsPrefix: "opt-exp", showRomaji: state.showRomaji })
      : "";
    return `
      <div class="quiz-card">
        <div class="quiz-tag-row">
          <span class="quiz-type-badge">${esc(state.kaiwaQuizLabel)} · Soal ${state.kaiwaQuizIdx + 1}/${total}</span>
          <button type="button" class="link-btn" id="btnKwQuizClose">← Tutup Kuis</button>
        </div>
        <div class="quiz-prompt-row">
          <div class="quiz-prompt">${formatPromptHtml(q.prompt)}</div>
          ${q.speakText ? ttsBtnHtml(q.speakText) : ""}
        </div>
        ${q.promptRomaji ? `<span class="romaji quiz-prompt-romaji">${esc(q.promptRomaji)}</span>` : ""}
        <div class="options-grid">
          ${(q.options || []).map((opt, idx) => {
            let cls = "";
            if (answered) {
              if (idx === q.answer) cls = "is-correct";
              else if (idx === state.kaiwaQuizPicked) cls = "is-wrong";
            }
            return `
              <div class="option-row">
                <button type="button" class="option-btn ${cls}" data-kwqopt="${idx}" ${answered ? "disabled" : ""}>
                  <span class="option-key">${idx + 1}</span>
                  <div class="option-content">
                    <span class="option-jp">${formatJpHtml(opt.jp)}</span>
                    ${opt.romaji ? `<span class="romaji">${esc(opt.romaji)}</span>` : ""}
                  </div>
                </button>
              </div>
            `;
          }).join("")}
        </div>
        ${answered ? `
          <div class="feedback-box ${isOk ? "is-correct" : "is-wrong"}">
            <div class="feedback-title">${isOk ? "✓ Tepat!" : "✕ Belum tepat:"}</div>
            ${qaText ? `<div class="quick-answer-banner"><strong>⚡ Jawaban Cepat:</strong> ${formatJpHtml(qaText)}</div>` : ""}
            <p class="feedback-explain">${formatJpHtml(q.explain || "")}</p>
            ${breakdownHtml ? `<div class="opt-exp-heading">📖 Analisis Opsi A / B / C / D</div>${breakdownHtml}` : ""}
          </div>
          <div class="quiz-nav-row">
            <span></span>
            <button type="button" class="btn-primary" id="btnKwQuizNext">${state.kaiwaQuizIdx + 1 < total ? "Soal Berikutnya →" : "Lihat Hasil →"}</button>
          </div>
        ` : ""}
      </div>
    `;
  }

  function wireDesktopKaiwaQuiz(container, rerender) {
    const btnClose = container.querySelector("#btnKwQuizClose");
    if (btnClose) btnClose.addEventListener("click", () => { state.kaiwaQuizActive = false; rerender(); });
    const btnRetry = container.querySelector("#btnKwQuizRetry");
    if (btnRetry) btnRetry.addEventListener("click", () => {
      startDesktopKaiwaQuiz(state.kaiwaQuizDeck, state.kaiwaQuizLabel, state.kaiwaQuizScopeKey);
      rerender();
    });
    container.querySelectorAll("[data-kwqopt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (state.kaiwaQuizPicked !== null) return;
        const idx = Number(btn.dataset.kwqopt);
        const cur = state.kaiwaQuizDeck[state.kaiwaQuizIdx];
        state.kaiwaQuizPicked = idx;
        if (idx === cur.answer) state.kaiwaQuizCorrect += 1;
        if (state.kaiwaQuizIdx + 1 >= state.kaiwaQuizDeck.length) {
          const prof = activeProfile();
          ensureExtendedProfileFields(prof);
          const total = state.kaiwaQuizDeck.length;
          const pct = total > 0 ? Math.round((state.kaiwaQuizCorrect / total) * 100) : 0;
          const prev = prof.kaiwa[state.kaiwaQuizScopeKey];
          prof.kaiwa[state.kaiwaQuizScopeKey] = {
            correct: !prev || pct >= prev.bestPct ? state.kaiwaQuizCorrect : prev.correct,
            total,
            bestPct: prev ? Math.max(prev.bestPct, pct) : pct,
            attempts: (prev && prev.attempts ? prev.attempts : 0) + 1
          };
          recordProfileHistory(prof, {
            kind: "kaiwa",
            scope: state.kaiwaQuizScopeKey,
            label: state.kaiwaQuizLabel,
            correct: state.kaiwaQuizCorrect,
            total,
            pct
          });
          persistProfiles();
        }
        rerender();
      });
    });
    const btnNext = container.querySelector("#btnKwQuizNext");
    if (btnNext) btnNext.addEventListener("click", () => {
      state.kaiwaQuizIdx += 1;
      state.kaiwaQuizPicked = null;
      rerender();
    });
  }

  function openKaiwaCasual(id, opts) {
    stopKaiwaPlayback();
    state.view = "kaiwa_casual";
    state.selectedNum = null;
    if (id && KAIWA_CASUAL.some((k) => k.id === id)) state.kaiwaCasualId = id;
    else if (!KAIWA_CASUAL.some((k) => k.id === state.kaiwaCasualId) && KAIWA_CASUAL[0]) state.kaiwaCasualId = KAIWA_CASUAL[0].id;
    state.kaiwaQuizActive = false;
    updateCheatButtonLabel();
    renderSidebar();
    renderKaiwaCasualView();
    if (!(opts && opts.fromHistory)) window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderKaiwaCasualView() {
    syncRoute();
    const ws = document.getElementById("workspace");
    const sc = KAIWA_CASUAL.find((k) => k.id === state.kaiwaCasualId) || KAIWA_CASUAL[0];
    if (!sc) {
      ws.innerHTML = `<div class="result-card"><p>Data Kaiwa Kasual belum dimuat.</p></div>`;
      return;
    }
    const prof = activeProfile();
    ensureExtendedProfileFields(prof);
    const savedQuiz = prof.kaiwa[sc.id];
    const { routerSummary, rolesHtml, linesHtml, toolbarHtml } = buildKaiwaPanelParts(sc, { showPolite: true });

    ws.innerHTML = `
      <section class="chapter-header">
        <div class="chapter-header-top">
          <span class="zone-pill zone-green">💬 KAIWA KASUAL · LUAR BUKU MINNA NO NIHONGO</span>
          ${savedQuiz ? `<span class="zone-pill ${savedQuiz.bestPct >= 80 ? "zone-green" : "zone-amber"}">Skor Kuis: ${savedQuiz.bestPct}%</span>` : ""}
        </div>
        <h1 class="page-title">${formatJpHtml(sc.title)}</h1>
        <p class="page-lead">${esc(sc.scene)}</p>
        <div class="kaiwa-source-bar">
          <div class="kotoba-setting-pills">
            <button type="button" class="filter-chip" id="btnBackKaiwaBuku">📖 Kaiwa Buku (Bab 1–25)</button>
            <button type="button" class="filter-chip is-active">💬 Kaiwa Kasual (${KAIWA_CASUAL.length} Skenario)</button>
          </div>
          ${Array.isArray(sc.quiz) && sc.quiz.length > 0 && !state.kaiwaQuizActive
            ? `<button type="button" class="btn-primary" id="btnStartCasualQuiz">⚡ Kuis Skenario Ini (${sc.quiz.length} Soal)</button>`
            : ""}
        </div>
        <div class="kotoba-bab-strip">
          ${KAIWA_CASUAL.map((item) => `
            <button type="button" class="kotoba-bab-pill ${item.id === sc.id ? "is-active" : ""} ${prof.kaiwa[item.id] && prof.kaiwa[item.id].bestPct >= 80 ? "is-done" : ""}" data-kcas="${esc(item.id)}">
              ${item.no}. ${esc(item.category)}
            </button>
          `).join("")}
        </div>
      </section>

      <div id="kaiwaCasualBody">
        ${state.kaiwaQuizActive ? renderDesktopKaiwaQuizHtml() : `
          <div class="cheatsheet-takeaway" style="margin-bottom: 16px;">💡 ${formatJpHtml(sc.levelNote || "")}</div>
          <div class="kaiwa-card">
            <div class="kaiwa-roles-bar">${rolesHtml}</div>
            <div class="kaiwa-voice-status">${esc(routerSummary)}</div>
            <div class="kaiwa-error-banner" id="kaiwaErrorBanner"${state.kaiwaLastError ? "" : " hidden"}>${state.kaiwaLastError ? `⚠️ ${esc(state.kaiwaLastError)}` : ""}</div>
            ${toolbarHtml}
            <div class="kaiwa-stage">${linesHtml}</div>
            ${Array.isArray(sc.tips) && sc.tips.length > 0 ? `
              <div class="cheatsheet-takeaway" style="margin-top:16px;">
                <strong>Tips Kasual:</strong>
                <ul style="margin:6px 0 0 18px; padding:0;">${sc.tips.map((t) => `<li>${formatJpHtml(t)}</li>`).join("")}</ul>
              </div>
            ` : ""}
          </div>
        `}
      </div>
    `;

    ws.querySelectorAll("[data-kcas]").forEach((btn) => btn.addEventListener("click", () => openKaiwaCasual(btn.dataset.kcas)));
    const btnBuku = document.getElementById("btnBackKaiwaBuku");
    if (btnBuku) btnBuku.addEventListener("click", () => openChapter(20, "kaiwa"));
    const btnStartQ = document.getElementById("btnStartCasualQuiz");
    if (btnStartQ) btnStartQ.addEventListener("click", () => {
      stopKaiwaPlayback();
      startDesktopKaiwaQuiz(sc.quiz, `Kuis Kaiwa Kasual · ${sc.category}`, sc.id);
      renderKaiwaCasualView();
    });
    if (state.kaiwaQuizActive) {
      wireDesktopKaiwaQuiz(ws, renderKaiwaCasualView);
      return;
    }
    wireKaiwaPanelControls(ws, {
      rerender: renderKaiwaCasualView,
      onPlayAll: () => startKaiwaAutoPlay(sc, { isCasual: true, fromZero: true }),
      onPlayFromZero: () => startKaiwaAutoPlay(sc, { isCasual: true, fromZero: true })
    });
  }

  function openFondasi(opts) {
    stopKaiwaPlayback();
    state.view = "fondasi";
    state.selectedNum = null;
    updateCheatButtonLabel();
    renderSidebar();
    renderFondasiView();
    if (!(opts && opts.fromHistory)) window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderFondasiView() {
    syncRoute();
    const ws = document.getElementById("workspace");
    const fd = FONDASI_DATA;
    const cats = Array.isArray(fd.categories) && fd.categories.length > 0
      ? fd.categories
      : [{ id: "dasar", label: "🧱 Dasar", desc: "" }];
    const allSecs = Array.isArray(fd.sections) ? fd.sections : [];
    const tricks = Array.isArray(fd.tricks) ? fd.tricks : [];
    const validCatIds = new Set([...cats.map((c) => c.id), "all"]);
    const resolvedCat = validCatIds.has(state.fondasiCategory) ? state.fondasiCategory : cats[0].id;
    state.fondasiCategory = resolvedCat;
    const activeCatMeta = cats.find((c) => c.id === resolvedCat) || null;
    const visibleSecs = resolvedCat === "all"
      ? allSecs
      : resolvedCat === "trik"
      ? []
      : allSecs.filter((s) => s.category === resolvedCat);
    const showTricks = resolvedCat === "trik" || resolvedCat === "all";
    const countForCat = (cid) => cid === "trik" ? tricks.length : allSecs.filter((s) => s.category === cid).length;

    ws.innerHTML = `
      <section class="feature-hero">
        <div class="chapter-header-top">
          <span class="zone-pill zone-green">🧱 BAB 0 · PONDASI NOL BAHASA JEPANG</span>
          <span class="zone-pill zone-neutral">${allSecs.length} Pilar · ${tricks.length} Trik Jitu</span>
        </div>
        <h1 class="page-title">${formatJpHtml(fd.title || "Fondasi Dasar N5 & Trik Cepat")}</h1>
        <p class="page-lead">${formatJpHtml(fd.subtitle || "")}</p>
        <div class="mode-tabs" role="tablist" aria-label="Kategori fondasi N5" style="margin-top:12px; flex-wrap:wrap;">
          ${cats.map((c) => `
            <button type="button" class="mode-tab ${resolvedCat === c.id ? "is-active" : ""}" data-fdcat="${esc(c.id)}" role="tab">${esc(c.label)} (${countForCat(c.id)})</button>
          `).join("")}
          <button type="button" class="mode-tab ${resolvedCat === "all" ? "is-active" : ""}" data-fdcat="all" role="tab">📚 Semua (${allSecs.length})</button>
        </div>
        ${activeCatMeta && activeCatMeta.desc ? `<p style="margin:8px 0 0; font-size:13px; color:var(--color-ink-muted);">${esc(activeCatMeta.desc)}</p>` : ""}
        ${visibleSecs.length > 1 ? `
          <div style="display:flex; flex-wrap:wrap; gap:6px; margin-top:10px;">
            ${visibleSecs.map((sec) => `
              <button type="button" class="btn-secondary btn-sm" data-fdjump="fondasi-${esc(sec.id)}">${esc((sec.badge || sec.title).replace(/^Pilar\s+\d+\s*·\s*/i, ""))}</button>
            `).join("")}
          </div>
        ` : ""}
      </section>

      <div class="fondasi-grid">
        ${visibleSecs.map((sec) => `
          <article class="grammar-card" id="fondasi-${esc(sec.id)}">
            <span class="zone-pill zone-neutral">${esc(sec.badge || "")}</span>
            <h2 class="grammar-title" style="margin-top:8px;">${formatJpHtml(sec.title || "")}</h2>
            <p class="grammar-explain">${formatJpHtml(sec.summary || "")}</p>
            ${sec.why ? `
              <div class="human-step-box human-step-why">
                <div class="human-step-label">1 · Konteks &amp; Alasan</div>
                <p>${formatJpHtml(sec.why)}</p>
              </div>
            ` : ""}
            ${sec.analogy ? `
              <div class="human-step-box human-step-analogy">
                <div class="human-step-label">2 · Analogi &amp; Cara Bayangkan</div>
                <p>${formatJpHtml(sec.analogy)}</p>
              </div>
            ` : ""}
            ${sec.microChunk ? `
              <div class="human-step-label" style="margin-top: 10px;">3 · ${esc(sec.microChunk.label || "Rumus Inti")}</div>
              <div class="formula-box">
                <div class="formula-jp"><strong>${formatJpHtml(sec.microChunk.jp)}</strong></div>
                ${sec.microChunk.romaji ? `<div class="romaji formula-romaji">${esc(sec.microChunk.romaji)}</div>` : ""}
                ${sec.microChunk.id ? `<div class="formula-id">${esc(sec.microChunk.id)}</div>` : ""}
              </div>
            ` : ""}
            ${Array.isArray(sec.points) ? sec.points.map((pt) => `
              <div class="mensetsu-template-box">
                <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                  <strong>${esc(pt.label)}</strong>
                  ${ttsBtnHtml(pt.jp, "tts-btn-sm")}
                </div>
                <div class="example-jp fondasi-formula-jp" style="margin-top:6px;"><strong>${formatJpHtml(pt.jp)}</strong></div>
                <div class="romaji">${esc(pt.romaji)}</div>
                <div style="font-size:13px; color:var(--color-ink-muted); margin-top:4px;">${formatJpHtml(pt.id)}</div>
              </div>
            `).join("") : ""}
            ${Array.isArray(sec.scripts) ? `
              <div class="table-wrap" style="margin-top:12px;">
                <table class="vocab-table">
                  <thead><tr><th>Aksara</th><th>Fungsi Utama</th><th>Contoh &amp; Kalimat Nyata</th><th>Audio</th></tr></thead>
                  <tbody>${sec.scripts.map((s) => `
                    <tr>
                      <td><strong>${formatJpHtml(s.name)}</strong></td>
                      <td>${formatJpHtml(s.use)}</td>
                      <td>
                        <div class="jp"><strong>${formatJpHtml(s.example)}</strong></div>
                        ${s.exampleRomaji ? `<div class="romaji">${esc(s.exampleRomaji)}</div>` : ""}
                        ${s.sentenceJp ? `
                          <div style="margin-top:6px; padding-top:6px; border-top:1px dashed var(--color-border);">
                            <div class="jp">${formatJpHtml(s.sentenceJp)}</div>
                            ${s.sentenceRomaji ? `<div class="romaji">${esc(s.sentenceRomaji)}</div>` : ""}
                            ${s.sentenceId ? `<div style="font-size:12px; color:var(--color-ink-muted);">${esc(s.sentenceId)}</div>` : ""}
                          </div>
                        ` : ""}
                      </td>
                      <td>${ttsBtnHtml(s.sentenceJp || s.example, "tts-btn-sm")}</td>
                    </tr>
                  `).join("")}</tbody>
                </table>
              </div>
            ` : ""}
            ${Array.isArray(sec.particles) ? `
              <div class="table-wrap" style="margin-top:12px;">
                <table class="vocab-table">
                  <thead><tr><th>Partikel</th><th>Rumus &amp; Fungsi</th><th>Contoh Kalimat</th><th>Audio</th></tr></thead>
                  <tbody>
                    ${sec.particles.map((pt) => `
                      <tr>
                        <td class="jp" style="font-size:18px; font-weight:800;">${esc(pt.p)} <span class="romaji">(${esc(pt.romaji)})</span></td>
                        <td>
                          <strong>${esc(pt.role)}</strong>
                          ${pt.formula ? `
                            <div class="fondasi-inline-formula">
                              <strong>${formatJpHtml(pt.formula)}</strong>
                              ${pt.formulaRomaji ? `<div class="romaji">${esc(pt.formulaRomaji)}</div>` : ""}
                            </div>
                          ` : ""}
                          <div style="font-size:12.5px; color:var(--color-ink-muted); margin-top:4px;">${formatJpHtml(pt.rule)}</div>
                        </td>
                        <td><div class="jp">${formatJpHtml(pt.jp)}</div><div class="romaji">${esc(pt.exampleRomaji)}</div><div style="font-size:12.5px;">${esc(pt.id)}</div></td>
                        <td>${ttsBtnHtml(pt.jp, "tts-btn-sm")}</td>
                      </tr>
                    `).join("")}
                  </tbody>
                </table>
              </div>
            ` : ""}
            ${Array.isArray(sec.groups) ? sec.groups.map((grp) => `
              <h3 style="margin:14px 0 8px; font-size:15px;">${formatJpHtml(grp.label)}</h3>
              <div class="table-wrap">
                <table class="vocab-table">
                  <thead><tr><th>Bentuk</th><th>Rumus &amp; Makna</th><th>Contoh Lengkap</th><th>Audio</th></tr></thead>
                  <tbody>
                    ${grp.rows.map((r) => `
                      <tr>
                        <td class="jp"><strong>${formatJpHtml(r.form)}</strong> <span class="romaji">(${esc(r.romaji)})</span></td>
                        <td>
                          ${r.formula ? `
                            <div class="fondasi-inline-formula">
                              <strong>${formatJpHtml(r.formula)}</strong>
                              ${r.formulaRomaji ? `<div class="romaji">${esc(r.formulaRomaji)}</div>` : ""}
                            </div>
                          ` : ""}
                          <div style="margin-top:4px;">${formatJpHtml(r.meaning)}</div>
                        </td>
                        <td>
                          <div class="jp">${formatJpHtml(r.example)}</div>
                          ${r.exampleRomaji ? `<div class="romaji">${esc(r.exampleRomaji)}</div>` : ""}
                          ${r.exampleId ? `<div style="font-size:12px; color:var(--color-ink-muted);">${esc(r.exampleId)}</div>` : ""}
                        </td>
                        <td>${ttsBtnHtml(r.example, "tts-btn-sm")}</td>
                      </tr>
                    `).join("")}
                  </tbody>
                </table>
              </div>
            `).join("") : ""}
            ${renderNonExamplesHtml(sec.nonExamples)}
            ${renderMiniCheckHtml(sec.miniCheck, `fondasi_${sec.id}`)}
          </article>
        `).join("")}

        ${showTricks ? `
        <section class="study-section">
          <h2 class="study-section-title">⚡ ${tricks.length} Trik Jitu Mengerjakan Soal Pilihan Ganda N5</h2>
          <div class="fondasi-grid">
            ${tricks.map((tr) => `
              <article class="trick-card">
                <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                  <h3 style="margin:0; font-size:16px;">Trik #${tr.no}: ${formatJpHtml(tr.title)}</h3>
                  ${ttsBtnHtml(tr.exampleJp, "tts-btn-sm")}
                </div>
                ${tr.formula ? `
                  <div class="formula-box" style="margin-top:10px; margin-bottom:8px;">
                    <div class="formula-jp"><strong>${formatJpHtml(tr.formula)}</strong></div>
                    ${tr.formulaRomaji ? `<div class="romaji formula-romaji">${esc(tr.formulaRomaji)}</div>` : ""}
                  </div>
                ` : ""}
                <p style="margin:8px 0; font-size:13.5px; line-height:1.6;">${formatJpHtml(tr.rule)}</p>
                <div class="mensetsu-template-box">
                  <div class="example-jp">${formatJpHtml(tr.exampleJp)}</div>
                  <div class="romaji">${esc(tr.exampleRomaji)}</div>
                  <div style="font-size:13px; color:var(--color-ink-muted);">${esc(tr.exampleId)}</div>
                </div>
                <div class="cheatsheet-takeaway" style="margin-top:10px;">💡 ${formatJpHtml(tr.takeaway)}</div>
              </article>
            `).join("")}
          </div>
        </section>
        ` : ""}
      </div>
    `;
    ws.querySelectorAll("[data-fdcat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.fondasiCategory = btn.dataset.fdcat || cats[0].id;
        renderFondasiView();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });
    ws.querySelectorAll("[data-fdjump]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = document.getElementById(btn.dataset.fdjump);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
    bindMiniCheckHandlers(ws);
  }

  function openMensetsu(opts) {
    openReferences("mensetsu", opts && opts.tab ? opts.tab : "materi", opts);
  }

  function renderMensetsuBody(body) {
    if (!body) return;
    const prof = activeProfile();
    ensureExtendedProfileFields(prof);
    const practicedSet = new Set(prof.mensetsu.practicedIds);
    const msQuestions = Array.isArray(MENSETSU_DATA.questions) ? MENSETSU_DATA.questions : [];
    const qFilter = state.mensetsuSearch.trim().toLowerCase();

    const filtered = msQuestions.filter((q) => {
      if (state.mensetsuOnlyRed && !q.isCriticalRedFlag) return false;
      if (state.mensetsuCat !== "all" && q.category !== state.mensetsuCat) return false;
      if (qFilter) {
        const hay = `${q.no} ${q.jp} ${q.romaji} ${q.idText} ${q.tips} ${q.redFlag}`.toLowerCase();
        if (!hay.includes(qFilter)) return false;
      }
      return true;
    });

    let stageHtml = "";
    if (state.mensetsuMode === "quiz") {
      const deck = state.mensetsuQuizDeck || [];
      const total = deck.length;
      if (total === 0 || state.mensetsuQuizIdx >= total) {
        const pct = total > 0 ? Math.round((state.mensetsuQuizCorrect / total) * 100) : 0;
        stageHtml = `
          <div class="result-card">
            <p class="eyebrow">HASIL SIMULASI KUIS MENSETSU</p>
            <div class="result-score">${state.mensetsuQuizCorrect} / ${total} <span class="result-pct">(${pct}%)</span></div>
            <p class="result-msg">${pct >= 80 ? "Siap tempur! Respon wawancara sudah aman dari jebakan Red Flag." : "Tinjau ulang No. 18 (Min Bab 20) & No. 29 (HRD vs Manajer), lalu coba lagi!"}</p>
            <div class="result-actions">
              <button type="button" class="btn-primary" id="btnMsQuizRestart">🔁 Ulangi Kuis 10 Soal</button>
              <button type="button" class="btn-secondary" id="btnMsBackList">← Lihat 33 Pertanyaan</button>
            </div>
          </div>
        `;
      } else {
        const item = deck[state.mensetsuQuizIdx];
        const q = item.shuffledQuiz;
        const answered = state.mensetsuQuizPicked !== null;
        const isOk = answered && state.mensetsuQuizPicked === q.answer;
        const breakdownHtml = renderOptionBreakdownHtml(q, state.mensetsuQuizPicked, { clsPrefix: "opt-exp", showRomaji: state.showRomaji });
        stageHtml = `
          <div class="quiz-card">
            <div class="quiz-tag-row">
              <span class="quiz-type-badge">🎤 Simulasi #${item.no} · Soal ${state.mensetsuQuizIdx + 1}/${total}</span>
              ${item.isCriticalRedFlag ? `<span class="zone-pill zone-red">⚠️ RED FLAG WAJIB</span>` : ""}
            </div>
            <div class="quiz-prompt-row">
              <div class="quiz-prompt" style="font-size:18px;">${formatJpHtml(q.prompt)}</div>
              ${ttsBtnHtml(item.jp)}
            </div>
            <div class="options-grid">
              ${q.options.map((opt, idx) => `
                <div class="option-row">
                  <button type="button" class="option-btn ${answered ? (idx === q.answer ? "is-correct" : idx === state.mensetsuQuizPicked ? "is-wrong" : "") : ""}" data-msopt="${idx}" ${answered ? "disabled" : ""}>
                    <span class="option-key">${idx + 1}</span>
                    <div class="option-content">
                      <span class="option-jp">${formatJpHtml(opt.jp)}</span>
                      ${opt.romaji ? `<span class="romaji">${esc(opt.romaji)}</span>` : ""}
                    </div>
                  </button>
                </div>
              `).join("")}
            </div>
            ${answered ? `
              <div class="feedback-box ${isOk ? "is-correct" : "is-wrong"}">
                <div class="feedback-title">${isOk ? "✓ Respon Tepat!" : "✕ Hati-hati — jawaban ini berisiko gagal!"}</div>
                <div class="quick-answer-banner"><strong>⚡ Inti Kunci:</strong> ${formatJpHtml(q.quickAnswer || "")}</div>
                <p class="feedback-explain">${formatJpHtml(q.explain || "")}</p>
                ${breakdownHtml}
              </div>
              <div class="quiz-nav-row"><span></span><button type="button" class="btn-primary" id="btnMsQuizNext">${state.mensetsuQuizIdx + 1 < total ? "Lanjut →" : "Lihat Hasil →"}</button></div>
            ` : ""}
          </div>
        `;
      }
    } else {
      stageHtml = `
        <div class="mensetsu-list">
          ${filtered.map((q) => {
            const done = practicedSet.has(q.id);
            return `
              <article class="mensetsu-card ${q.isCriticalRedFlag ? "is-critical" : ""}">
                <div class="mensetsu-card-top">
                  <div style="display:flex; gap:6px; flex-wrap:wrap; align-items:center;">
                    <span class="zone-pill ${q.isCriticalRedFlag ? "zone-red" : "zone-neutral"}">No. ${q.no}${q.isBonus ? " (Wajib Pelengkap)" : ""}</span>
                    ${q.isCriticalRedFlag ? `<span class="zone-pill zone-red">🚨 RAWAN DISKUALIFIKASI</span>` : ""}
                    ${done ? `<span class="zone-pill zone-green">✓ Sudah Dilatih</span>` : ""}
                  </div>
                  <button type="button" class="filter-chip ${done ? "chip-green is-active" : ""}" data-mspractice="${esc(q.id)}">
                    ${done ? "✓ Terlatih" : "Tandai Latihan"}
                  </button>
                </div>
                <div class="mensetsu-q-row">
                  <div>
                    <div class="example-jp" style="font-size:17px; font-weight:700;">${formatJpHtml(q.jp)}</div>
                    <div class="romaji">${esc(q.romaji)}</div>
                    <div style="font-weight:700; margin-top:4px;">${esc(q.idText)}</div>
                  </div>
                  ${ttsBtnHtml(q.jp)}
                </div>
                <div class="mensetsu-template-box">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:4px;">
                    <strong style="font-size:12.5px; color:var(--color-accent);">💬 Template Jawaban Siap Baca:</strong>
                    ${ttsBtnHtml(q.templateJp, "tts-btn-sm")}
                  </div>
                  <div class="jp">${formatJpHtml(q.templateJp)}</div>
                  <div class="romaji">${esc(q.templateRomaji)}</div>
                  <div style="font-size:13px; color:var(--color-ink-muted); margin-top:4px;">${esc(q.templateId)}</div>
                </div>
                <div class="cheatsheet-takeaway" style="margin-top:10px; white-space:pre-line;">
                  <strong>Cara Menjawab &amp; Saran:</strong> ${formatJpHtml(q.tips)}
                </div>
                <div class="mensetsu-redflag-box">${formatJpHtml(q.redFlag)}</div>
              </article>
            `;
          }).join("")}
        </div>
      `;
    }

    body.innerHTML = `
      ${state.mensetsuMode === "list" ? `
        <div class="kotoba-filter-row" style="margin-top:16px;">
          <div class="kotoba-setting-pills">
            ${(MENSETSU_DATA.categories || []).map((c) => `
              <button type="button" class="filter-chip ${state.mensetsuCat === c.id && !state.mensetsuOnlyRed ? "is-active" : ""}" data-mscat="${esc(c.id)}">${esc(c.label)}</button>
            `).join("")}
            <button type="button" class="filter-chip chip-red ${state.mensetsuOnlyRed ? "is-active" : ""}" id="btnMsOnlyRed">🚨 Red Flag Wajib (5)</button>
          </div>
          <input type="search" class="kotoba-search-input" id="inpMsSearch" value="${esc(state.mensetsuSearch)}" placeholder="🔍 Cari pertanyaan / kata kunci...">
        </div>
      ` : ""}

      <div class="mensetsu-warning-grid" style="margin-top:14px;">
        ${((MENSETSU_DATA.meta && MENSETSU_DATA.meta.criticalWarnings) || []).map((w) => `
          <div class="mensetsu-alert-card">
            <h3>${esc(w.title)}</h3>
            <p>${formatJpHtml(w.detail)}</p>
          </div>
        `).join("")}
      </div>

      ${stageHtml}
    `;

    body.querySelectorAll("[data-mscat]").forEach((btn) => {
      btn.addEventListener("click", () => { state.mensetsuCat = btn.dataset.mscat; state.mensetsuOnlyRed = false; renderReferencesView(); });
    });
    const btnRed = document.getElementById("btnMsOnlyRed");
    if (btnRed) btnRed.addEventListener("click", () => { state.mensetsuOnlyRed = !state.mensetsuOnlyRed; renderReferencesView(); });
    const inpSearch = document.getElementById("inpMsSearch");
    if (inpSearch) inpSearch.addEventListener("input", () => { state.mensetsuSearch = inpSearch.value; renderMensetsuBody(body); });
    body.querySelectorAll("[data-mspractice]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.mspractice;
        const p = activeProfile();
        ensureExtendedProfileFields(p);
        const set = new Set(p.mensetsu.practicedIds);
        if (set.has(id)) set.delete(id);
        else set.add(id);
        p.mensetsu.practicedIds = [...set];
        persistProfiles();
        renderReferencesView();
      });
    });
    body.querySelectorAll("[data-msopt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (state.mensetsuQuizPicked !== null) return;
        const idx = Number(btn.dataset.msopt);
        const cur = state.mensetsuQuizDeck[state.mensetsuQuizIdx];
        state.mensetsuQuizPicked = idx;
        if (idx === cur.shuffledQuiz.answer) state.mensetsuQuizCorrect += 1;
        if (state.mensetsuQuizIdx + 1 >= state.mensetsuQuizDeck.length) {
          const p = activeProfile();
          ensureExtendedProfileFields(p);
          const total = state.mensetsuQuizDeck.length;
          const pct = Math.round((state.mensetsuQuizCorrect / total) * 100);
          const prev = p.mensetsu.quizBest;
          p.mensetsu.quizBest = {
            correct: !prev || pct >= prev.bestPct ? state.mensetsuQuizCorrect : prev.correct,
            total,
            bestPct: prev ? Math.max(prev.bestPct, pct) : pct,
            attempts: (prev && prev.attempts ? prev.attempts : 0) + 1
          };
          recordProfileHistory(p, { kind: "mensetsu", scope: "simulasi", label: "Simulasi Mensetsu 33", correct: state.mensetsuQuizCorrect, total, pct });
          persistProfiles();
        }
        renderMensetsuBody(body);
      });
    });
    const btnMsNext = document.getElementById("btnMsQuizNext");
    if (btnMsNext) btnMsNext.addEventListener("click", () => { state.mensetsuQuizIdx += 1; state.mensetsuQuizPicked = null; renderMensetsuBody(body); });
    const btnMsRestart = document.getElementById("btnMsQuizRestart");
    if (btnMsRestart) btnMsRestart.addEventListener("click", () => {
      openReferences("mensetsu", "kuis");
    });
    const btnMsBack = document.getElementById("btnMsBackList");
    if (btnMsBack) btnMsBack.addEventListener("click", () => { openReferences("mensetsu", "materi"); });
  }

  function openStats(opts) {
    stopKaiwaPlayback();
    state.view = "stats";
    state.selectedNum = null;
    updateCheatButtonLabel();
    renderSidebar();
    renderStatsView();
    if (!(opts && opts.fromHistory)) window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderStatsView() {
    syncRoute();
    const ws = document.getElementById("workspace");
    const prof = activeProfile();
    ensureProfileKotoba(prof);
    ensureExtendedProfileFields(prof);

    const history = Array.isArray(prof.history) ? prof.history : [];
    const totalSessions = history.length;
    const avgPct = totalSessions > 0 ? Math.round(history.reduce((s, h) => s + (Number(h.pct) || 0), 0) / totalSessions) : 0;
    const totalItemsDone = history.reduce((s, h) => s + (Number(h.total) || 0), 0);
    const babTuntas = ALL_CHAPTERS.filter((c) => isMastered(c.num)).length;
    const allEd2 = getAllKotoba().filter(isKotobaEd2);
    const masteredSet = new Set(prof.kotoba.masteredIds);
    const kotobaHafal = allEd2.filter((w) => masteredSet.has(w.id)).length;
    const recallAchStats = summarizeKotobaRecallAchievements(prof.kotoba, allEd2, getAllEd2KotobaByBab());
    const kanaSum = typeof summarizeKanaProgress === "function"
      ? summarizeKanaProgress(prof)
      : { hiraMastered: 0, kataMastered: 0, kanaMasteredTotal: 0, kanjiMastered: 0, townDone: 0, readingDone: 0 };
    let dokkaiDone = 0;
    let dokkaiSessionsDone = 0;
    let dokkaiSessionsTotal = 0;
    let choukaiDone = 0;
    let choukaiSessionsDone = 0;
    let choukaiSessionsTotal = 0;
    for (let b = 1; b <= 25; b += 1) {
      const dEntry = DOKKAI_BY_BAB[String(b)] || DOKKAI_BY_BAB[b];
      const dSes = dEntry ? getSkillSessions(dEntry) : [];
      const dSum = summarizeSkillBabProgress(prof.dokkai && (prof.dokkai[b] || prof.dokkai[String(b)]), dSes);
      if (dSum.isTuntas && dSum.totalQuestions > 0) dokkaiDone += 1;
      dokkaiSessionsDone += dSum.doneSessions;
      dokkaiSessionsTotal += dSum.sessionCount;

      const cEntry = CHOUKAI_BY_BAB[String(b)] || CHOUKAI_BY_BAB[b];
      const cSes = cEntry ? getSkillSessions(cEntry) : [];
      const cSum = summarizeSkillBabProgress(prof.choukai && (prof.choukai[b] || prof.choukai[String(b)]), cSes);
      if (cSum.isTuntas && cSum.totalQuestions > 0) choukaiDone += 1;
      choukaiSessionsDone += cSum.doneSessions;
      choukaiSessionsTotal += cSum.sessionCount;
    }
    const kanjiReadMastered = Object.values((prof.kanaProgress && prof.kanaProgress.kanjiRead) || {}).filter((x) => x && x.mastered).length;
    const filteredHistory = state.statsFilterKind === "all"
      ? history
      : history.filter((h) => h.kind === state.statsFilterKind);

    ws.innerHTML = `
      <section class="feature-hero">
        <div class="chapter-header-top">
          <span class="zone-pill zone-green">📊 STATISTIK USER · PROFIL ${esc(prof.name)}</span>
        </div>
        <h1 class="page-title">Statistik Progres Per-Bab &amp; Riwayat Belajar Lengkap</h1>
        <p class="page-lead">Rekap akurasi keseluruhan, penguasaan Modul &amp; Kotoba per Bab (1–25), jumlah soal salah tersimpan, serta kronologi riwayat latihan.</p>
      </section>

      <div class="stats-kpi-grid">
        <div class="stats-kpi-card"><div class="stats-kpi-val">${totalSessions}</div><div class="stats-kpi-lbl">Total Sesi Tersimpan</div></div>
        <div class="stats-kpi-card"><div class="stats-kpi-val">${avgPct}%</div><div class="stats-kpi-lbl">Rata-Rata Akurasi</div></div>
        <div class="stats-kpi-card"><div class="stats-kpi-val">${totalItemsDone}</div><div class="stats-kpi-lbl">Total Soal/Kata Dikerjakan</div></div>
        <div class="stats-kpi-card"><div class="stats-kpi-val">${babTuntas}/25</div><div class="stats-kpi-lbl">Modul Tuntas (≥80%)</div></div>
        <div class="stats-kpi-card"><div class="stats-kpi-val">${kotobaHafal}/${allEd2.length}</div><div class="stats-kpi-lbl">Kotoba ABCD Hafal</div></div>
        <div class="stats-kpi-card"><div class="stats-kpi-val">${recallAchStats.masteredCount}/${allEd2.length}</div><div class="stats-kpi-lbl">Kotoba Isian Hafal (Ketik)</div></div>
        <div class="stats-kpi-card"><div class="stats-kpi-val">🏅 ${recallAchStats.unlockedCount}/${recallAchStats.totalAchievements}</div><div class="stats-kpi-lbl">Achievement Isian (${recallAchStats.babTuntasCount}/25 Bab)</div></div>
        <div class="stats-kpi-card"><div class="stats-kpi-val">${(prof.mensetsu.practicedIds || []).length}/33</div><div class="stats-kpi-lbl">Mensetsu Dilatih</div></div>
        <div class="stats-kpi-card"><div class="stats-kpi-val">${kanaSum.hiraMastered}/46 · ${kanaSum.kataMastered}/46</div><div class="stats-kpi-lbl">Tulis Hira · Kata Hafal</div></div>
        <div class="stats-kpi-card"><div class="stats-kpi-val">${kanaSum.townDone}/16 · Baca ${kanaSum.readingDone}/5</div><div class="stats-kpi-lbl">Kana Town · Baca 10</div></div>
        <div class="stats-kpi-card"><div class="stats-kpi-val">${kanaSum.kanjiMastered} · Baca ${kanjiReadMastered}</div><div class="stats-kpi-lbl">Kanji Kotoba Dikuasai</div></div>
        <div class="stats-kpi-card"><div class="stats-kpi-val">${dokkaiDone}/25</div><div class="stats-kpi-lbl">Dokkai Tuntas ≥75% (${dokkaiSessionsDone}/${dokkaiSessionsTotal || 25} sesi)</div></div>
        <div class="stats-kpi-card"><div class="stats-kpi-val">${choukaiDone}/25</div><div class="stats-kpi-lbl">Choukai Tuntas ≥75% (${choukaiSessionsDone}/${choukaiSessionsTotal || 25} sesi)</div></div>
      </div>

      <article class="grammar-card" style="margin-bottom:18px;">
        <h2 class="grammar-title">🏅 Achievement Khusus Kotoba Isian (Terpisah dari ABCD) · ${recallAchStats.unlockedCount}/${recallAchStats.totalAchievements}</h2>
        <p class="grammar-explain" style="margin-bottom:12px;">
          Hafal pilihan ganda ABCD belum tentu hafal ketik murni. Pencapaian ini hanya dihitung dari mode <strong>✍️ Tes Hafalan Ketik (Isian)</strong> tanpa petunjuk/bantuan · Rekor Streak Isian: <strong>🔥 ${recallAchStats.bestStreak}</strong> · Total Lulus Ketik Bersih: <strong>${recallAchStats.totalClean}×</strong>.
        </p>
        <div class="stats-kpi-grid">
          ${recallAchStats.achievements.map((a) => `
            <div class="stats-kpi-card" style="text-align:left; border-left:4px solid ${a.unlocked ? "#16a34a" : "var(--color-border)"};">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
                <strong style="font-size:14px;">${a.icon} ${esc(a.title)}</strong>
                <span class="zone-pill ${a.unlocked ? "zone-green" : "zone-neutral"}">${a.unlocked ? "✓ Terbuka" : esc(a.progressText)}</span>
              </div>
              <div class="stats-kpi-lbl" style="margin-top:6px;">${esc(a.desc)}</div>
            </div>
          `).join("")}
        </div>
      </article>

      <article class="grammar-card" style="margin-bottom:18px;">
        <h2 class="grammar-title">📘 Statistik Per-Bab (Bab 1–25)</h2>
        <div class="table-wrap">
          <table class="vocab-table">
            <thead>
              <tr><th>Bab</th><th>Skor Modul</th><th>Kotoba ABCD</th><th>Skor ABCD</th><th>Isian (Ketik)</th><th>Salah Bank</th><th>Percobaan</th><th>Aksi</th></tr>
            </thead>
            <tbody>
              ${ALL_CHAPTERS.map((ch) => {
                const mod = prof.chapters[ch.num];
                const kList = (KOTOBA_BY_BAB[ch.num] || []).filter(isKotobaEd2);
                const kDone = kList.filter((w) => masteredSet.has(w.id)).length;
                const kPct = kList.length > 0 ? Math.round((kDone / kList.length) * 100) : 0;
                const kQuiz = prof.kotoba.chapterScores[ch.num];
                const recSt = getKotobaRecallBabStatus(ch.num, prof.kotoba, kList);
                const wrongCnt = Array.isArray(prof.wrongBank[`bab-${ch.num}`]) ? prof.wrongBank[`bab-${ch.num}`].length : 0;
                const attempts = (mod && mod.attempts ? mod.attempts : 0) + (kQuiz && kQuiz.attempts ? kQuiz.attempts : 0) + (recSt.score && recSt.score.attempts ? recSt.score.attempts : 0);
                return `
                  <tr>
                    <td><strong>Bab ${ch.num}</strong><div style="font-size:11.5px; color:var(--color-ink-muted);">${esc(ch.title)}</div></td>
                    <td>${mod ? `<span class="zone-pill ${(Number(mod.bestPct) || 0) >= 80 ? "zone-green" : "zone-amber"}">${Number(mod.bestPct) || 0}%</span>` : "-"}</td>
                    <td>${kDone}/${kList.length} (${kPct}%)</td>
                    <td>${kQuiz ? `${Number(kQuiz.bestPct) || 0}%` : "-"}</td>
                    <td>${recSt.score ? `<span class="zone-pill ${recSt.isTuntas ? "zone-green" : "zone-amber"}">${Number(recSt.score.bestPct) || 0}%</span>` : "-"} <small>(${recSt.masteredInBab}/${recSt.totalInBab})</small></td>
                    <td>${wrongCnt > 0 ? `<span class="zone-pill zone-red">${wrongCnt}</span>` : "0"}</td>
                    <td>${Number(attempts) || 0}×</td>
                    <td><button type="button" class="pill-btn" data-statbab="${ch.num}">Buka Bab</button></td>
                  </tr>
                `;
              }).join("")}
            </tbody>
          </table>
        </div>
      </article>

      <article class="grammar-card">
        <div class="kotoba-filter-row" style="margin-bottom:12px;">
          <h2 class="grammar-title" style="margin:0;">🕒 Riwayat History Terbaru (${filteredHistory.length})</h2>
          <div class="kotoba-setting-pills">
            ${[["all","Semua"],["modul","Modul"],["kotoba","Kotoba"],["kaiwa","Kaiwa"],["mensetsu","Mensetsu"],["refs","Referensi"],["kana","Kana"]].map(([k, lbl]) => `
              <button type="button" class="filter-chip ${state.statsFilterKind === k ? "is-active" : ""}" data-stkind="${k}">${lbl}</button>
            `).join("")}
          </div>
        </div>
        ${filteredHistory.length === 0 ? `<p class="grammar-explain">Belum ada riwayat latihan pada filter ini. Selesaikan satu kuis untuk mencatat log otomatis!</p>` : `
          <div class="history-timeline">
            ${filteredHistory.slice(0, 60).map((h) => {
              const hKind = String(h && h.kind ? h.kind : "sesi").toUpperCase();
              const hCorrect = Number(h && h.correct) || 0;
              const hTotal = Number(h && h.total) || 0;
              const hPct = Number(h && h.pct) || 0;
              return `
              <div class="history-row">
                <div>
                  <span class="zone-pill zone-neutral">${esc(hKind)}</span>
                  <strong style="margin-left:6px;">${esc(h && h.label ? h.label : "")}</strong>
                </div>
                <div style="display:flex; gap:10px; align-items:center;">
                  <span>${hCorrect}/${hTotal}</span>
                  <span class="zone-pill ${hPct >= 80 ? "zone-green" : hPct >= 60 ? "zone-amber" : "zone-red"}">${hPct}%</span>
                  <span style="font-size:11.5px; color:var(--color-ink-muted);">${esc(String((h && h.ts) || "").slice(0, 16).replace("T", " "))}</span>
                </div>
              </div>
              `;
            }).join("")}
          </div>
        `}
      </article>
    `;

    ws.querySelectorAll("[data-statbab]").forEach((btn) => btn.addEventListener("click", () => openChapter(Number(btn.dataset.statbab), "materi")));
    ws.querySelectorAll("[data-stkind]").forEach((btn) => btn.addEventListener("click", () => { state.statsFilterKind = btn.dataset.stkind; renderStatsView(); }));
  }

  return {
    openReferences,
    openRefMixQuiz,
    renderReferencesView,
    startDesktopKaiwaQuiz,
    renderDesktopKaiwaQuizHtml,
    wireDesktopKaiwaQuiz,
    openKaiwaCasual,
    renderKaiwaCasualView,
    openFondasi,
    renderFondasiView,
    openStats,
    renderStatsView
  };
}
