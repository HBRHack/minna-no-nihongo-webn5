/**
 * Modul View Tes Akhir & Renderer Kuis N5 (Zero-Build Native ES Module)
 * Diekstrak dari web/app.js (Fase 3):
 * - Guard & modal konfirmasi keluar Tes Akhir
 * - Setup, Running (timer opsional + flag ragu-ragu), & Result pembahasan A/B/C/D
 * - Renderer kuis bersama (renderQuizBody, submitMcq, submitInput, nextQ)
 *
 * Pola arsitektur: Context Injection (0 circular import ke app.js).
 */
export function createFinalExamView(ctx) {
  const {
    esc,
    norm,
    hasJapaneseText,
    extractSpeakablePrompt,
    formatJpHtml,
    formatPromptHtml,
    formatRomajiHtml,
    shuffleCopy,
    shuffleQuestionOptions,
    getQuestionQuickAnswer,
    renderOptionBreakdownHtml,
    sanitizeInputPlaceholder,
    summarizeSeenCounts,
    ASSET_VERSION,
    formatExamDurationLabel
  } = window.MNN_SHARED || {};

  const { state } = ctx;
  const {
    ALL_CHAPTERS,
    BANK_Q,
    pickSampleIndices,
    FINAL_EXAM,
    FINAL_MAX_PER_BAB,
    FINAL_HARD_CAP,
    FINAL_BANK_CACHE,
    FINAL_BANK_SOURCE,
    getChapter,
    getNextChapter
  } = ctx.data;
  const {
    activeProfile,
    persistProfiles,
    persistPrefs,
    quizScopeKey,
    recordAnswerToWrongBank,
    saveQuizScore,
    getSavedWrongCount,
    getSeenChapterIds,
    getSeenBankCounts,
    markChapterQuestionSeen
  } = ctx.storage;
  const { ttsBtnHtml, stopKaiwaPlayback } = ctx.audio;
  const { syncRoute, renderOverview, openChapter, openKana } = ctx.nav;
  const {
    updateCheatButtonLabel,
    renderSidebar,
    resetQuiz,
    renderChapterView,
    renderReferencesView,
    openCheatModalForChapter,
    openMasterCheatModal,
    startKanaQuiz
  } = ctx.ui;

  // ===== KUIS INTERAKTIF (PER BAB, KANA, REFERENSI, MAUPUN TES AKHIR) =====
  const finalExamObj = {
    num: "1–25",
    isFinalExam: true,
    title: "Tes Akhir Komprehensif Bab 1–25",
    questions: FINAL_EXAM
  };

  let finalTimerId = null;
  let pendingExitAction = null;

  function pad2(n) {
    return String(n).padStart(2, "0");
  }

  const fisherYates = shuffleCopy;

  function formatCountdown(sec) {
    const s = Math.max(0, Math.floor(Number(sec) || 0));
    const mm = Math.floor(s / 60);
    const ss = s % 60;
    return `${String(mm).padStart(2, "0")}:${String(ss).padStart(2, "0")}`;
  }

  function isFinalExamActive() {
    return state.view === "final_exam" && state.finalPhase === "running" && !!state.finalSession;
  }

  function clearFinalTimer() {
    if (finalTimerId !== null) {
      clearInterval(finalTimerId);
      finalTimerId = null;
    }
  }

  function openExitExamModal(actionFn) {
    pendingExitAction = typeof actionFn === "function" ? actionFn : null;
    const modal = document.getElementById("exitExamModal");
    if (modal) modal.hidden = false;
  }

  function closeExitExamModal() {
    pendingExitAction = null;
    const modal = document.getElementById("exitExamModal");
    if (modal) modal.hidden = true;
  }

  function guardFinalExamExit(actionFn) {
    if (isFinalExamActive()) {
      openExitExamModal(actionFn);
      return;
    }
    clearFinalTimer();
    if (typeof actionFn === "function") actionFn();
  }

  function normalizeBankQuestions(list, babNum) {
    return (Array.isArray(list) ? list : []).map((q, idx) => ({
      ...q,
      id: q.id || `b${babNum}-${String(idx + 1).padStart(2, "0")}`,
      bab: Number(q.bab) || babNum
    }));
  }

  function getKnownChapterPool(babNum) {
    if (Array.isArray(FINAL_BANK_CACHE[babNum]) && FINAL_BANK_CACHE[babNum].length > 0) {
      return FINAL_BANK_CACHE[babNum];
    }
    if (Array.isArray(BANK_Q[babNum]) && BANK_Q[babNum].length > 0) {
      return normalizeBankQuestions(BANK_Q[babNum], babNum);
    }
    const ch = getChapter(babNum);
    return normalizeBankQuestions(ch ? ch.questions : [], babNum);
  }

  async function loadChapterBankPool(babNum) {
    if (Array.isArray(FINAL_BANK_CACHE[babNum]) && FINAL_BANK_CACHE[babNum].length > 0) {
      return FINAL_BANK_CACHE[babNum];
    }
    const numStr = pad2(babNum);
    const canFetch = typeof fetch === "function" && (typeof location === "undefined" || location.protocol !== "file:");
    if (canFetch) {
      const urls = [
        `./data/bank/bab-${numStr}.json?v=${ASSET_VERSION}`,
        `./data/bab-${numStr}.json?v=${ASSET_VERSION}`
      ];
      for (const url of urls) {
        try {
          const res = await fetch(url, { cache: "no-store" });
          if (res && res.ok) {
            const data = await res.json();
            if (Array.isArray(data) && data.length > 0) {
              const normalized = normalizeBankQuestions(data, babNum);
              FINAL_BANK_CACHE[babNum] = normalized;
              FINAL_BANK_SOURCE[babNum] = "json";
              return normalized;
            }
          }
        } catch {
          // Lanjut ke path atau fallback lokal
        }
      }
    }
    const fallback = getKnownChapterPool(babNum);
    FINAL_BANK_CACHE[babNum] = fallback;
    FINAL_BANK_SOURCE[babNum] = Array.isArray(BANK_Q[babNum]) && BANK_Q[babNum].length > 0 ? "bank_js" : "modul";
    return fallback;
  }

  function allocateFinalExamCounts(selectedBabs, totalDesired, poolsByBab) {
    const babs = [...selectedBabs];
    const counts = {};
    if (babs.length === 0 || totalDesired <= 0) return counts;

    const k = babs.length;
    const base = Math.floor(totalDesired / k);
    const rem = totalDesired % k;
    const order = fisherYates(babs);

    let assigned = 0;
    order.forEach((bab, idx) => {
      const rawPool = Array.isArray(poolsByBab[bab]) ? poolsByBab[bab].filter((q) => !q.archiveEd1) : [];
      const poolLen = Array.isArray(poolsByBab[bab]) ? rawPool.length : FINAL_MAX_PER_BAB;
      const cap = Math.min(FINAL_MAX_PER_BAB, poolLen);
      const want = base + (idx < rem ? 1 : 0);
      const take = Math.max(0, Math.min(cap, want));
      counts[bab] = take;
      assigned += take;
    });

    // Jika ada bab berkapasitas lebih kecil daripada jatah rata, distribusikan sisa secara acak tanpa melewati cap 10/bab
    let safety = totalDesired + 10;
    while (assigned < totalDesired && safety > 0) {
      safety--;
      const candidates = fisherYates(babs).filter((bab) => {
        const rawPool = Array.isArray(poolsByBab[bab]) ? poolsByBab[bab].filter((q) => !q.archiveEd1) : [];
        const poolLen = Array.isArray(poolsByBab[bab]) ? rawPool.length : FINAL_MAX_PER_BAB;
        return (counts[bab] || 0) < Math.min(FINAL_MAX_PER_BAB, poolLen);
      });
      if (candidates.length === 0) break;
      for (const bab of candidates) {
        if (assigned >= totalDesired) break;
        counts[bab] = (counts[bab] || 0) + 1;
        assigned++;
      }
    }

    return counts;
  }

  function buildFinalExamSet(selectedBabs, totalDesired, poolsByBab) {
    const ed2Pools = {};
    selectedBabs.forEach((bab) => {
      const raw = Array.isArray(poolsByBab[bab]) ? poolsByBab[bab] : [];
      ed2Pools[bab] = raw.filter((q) => !q.archiveEd1);
    });
    const counts = allocateFinalExamCounts(selectedBabs, totalDesired, ed2Pools);
    const picked = [];
    selectedBabs.forEach((bab) => {
      const take = counts[bab] || 0;
      if (take <= 0) return;
      const pool = ed2Pools[bab] || [];
      const sampled = fisherYates(pool).slice(0, take);
      sampled.forEach((q) => picked.push({ q, bab }));
    });
    const shuffledCombined = fisherYates(picked);
    const questions = shuffledCombined.map(({ q, bab }) => shuffleQuestionOptions(q, bab));
    return { questions, counts };
  }

  function validateFinalSetup(setup) {
    const errors = [];
    const selectedBabs = Array.isArray(setup.selectedBabs) ? setup.selectedBabs : [];
    const k = selectedBabs.length;
    const maxForSelected = Math.min(FINAL_HARD_CAP, k * FINAL_MAX_PER_BAB);

    const quotaStr = String(setup.quotaInput !== undefined ? setup.quotaInput : setup.quotaPerBab).trim();
    const totalStr = String(setup.totalInput !== undefined ? setup.totalInput : setup.totalDesired).trim();
    const secStr = String(setup.perQSecondsInput !== undefined ? setup.perQSecondsInput : setup.perQSeconds).trim();
    const minStr = String(setup.totalMinutesInput !== undefined ? setup.totalMinutesInput : setup.totalMinutes).trim();

    const quota = quotaStr === "" ? NaN : Number(quotaStr);
    const total = totalStr === "" ? NaN : Number(totalStr);
    const perQSeconds = secStr === "" ? NaN : Number(secStr);
    const totalMinutes = minStr === "" ? NaN : Number(minStr);

    if (k === 0) {
      errors.push("Belum ada bab yang dicentang. Pilih minimal 1 bab dari Bab 1–25.");
    }
    if (setup.syncMode === "quota") {
      if (!Number.isInteger(quota) || quota < 1) {
        errors.push("Kuota Soal per Bab harus berupa bilangan bulat minimal 1.");
      } else if (quota > FINAL_MAX_PER_BAB) {
        errors.push(`Kuota Soal per Bab (${quota}) melebihi batas maksimal ${FINAL_MAX_PER_BAB} soal/bab.`);
      }
    } else if (Number.isFinite(quota) && quota > FINAL_MAX_PER_BAB) {
      errors.push(`Kuota Soal per Bab (${quota}) melebihi batas maksimal ${FINAL_MAX_PER_BAB} soal/bab.`);
    }

    if (!Number.isInteger(total) || total <= 0) {
      errors.push("Total Soal yang Diinginkan harus lebih dari 0 (minimal 1 soal).");
    } else {
      if (total > FINAL_HARD_CAP) {
        errors.push(`Total soal (${total}) melebihi batas maksimal keras ${FINAL_HARD_CAP} soal.`);
      }
      if (k > 0 && total > k * FINAL_MAX_PER_BAB) {
        errors.push(`Total soal (${total}) melebihi batas maksimal ${k * FINAL_MAX_PER_BAB} soal untuk ${k} bab terpilih (maks ${FINAL_MAX_PER_BAB} soal/bab).`);
      }
    }

    if (setup.timerMode === "per_q") {
      if (!Number.isInteger(perQSeconds) || perQSeconds < 5 || perQSeconds > 300) {
        errors.push("Waktu per soal harus bilangan bulat antara 5 hingga 300 detik.");
      }
    }
    if (setup.timerMode === "total_min" || setup.timerMode === "total_60") {
      if (!Number.isInteger(totalMinutes) || totalMinutes < 1 || totalMinutes > 180) {
        errors.push("Total waktu ujian harus bilangan bulat antara 1 hingga 180 menit.");
      }
    }

    return {
      valid: errors.length === 0,
      errors,
      k,
      maxForSelected,
      quota,
      total,
      perQSeconds: Number.isInteger(perQSeconds) ? perQSeconds : 30,
      totalMinutes: Number.isInteger(totalMinutes) ? totalMinutes : 60
    };
  }

  function renderFinalExamHeader() {
    const prevFinal = activeProfile().finalExam;
    const header = document.getElementById("finalExamHeader");
    if (!header) return;
    let statusBadge = "Atur Bab, Kuota, Timer &amp; Koreksi";
    if (state.finalPhase === "running" && state.finalSession) {
      const s = state.finalSession;
      statusBadge = `${s.questions.length} Soal · ${s.correctionMode === "drill" ? "Langsung Koreksi" : "Simulasi Ujian"}`;
    } else if (state.finalPhase === "result") {
      statusBadge = "Hasil &amp; Pembahasan Tes Akhir";
    }
    header.innerHTML = `
      <div class="chapter-header-top">
        <span class="zone-pill zone-red">TES AKHIR GABUNGAN · BAB 1 – 25</span>
        <span class="zone-pill zone-neutral">${statusBadge}</span>
        ${prevFinal ? `<span class="zone-pill zone-green">Skor Terbaik: ${prevFinal.bestPct}% (${prevFinal.correct}/${prevFinal.total})</span>` : ""}
      </div>
      <h1 class="page-title">Evaluasi Akhir Komprehensif: Bab 1 – 25</h1>
      <p class="page-lead">
        Seluruh Bab 1–25 memanfaatkan bank <strong>50–100 soal JSON/bab</strong> (<code>data/bank/bab-01..25.json</code>, total 2.125 soal): Bab 1–6 (50 soal), Bab 8·9·13 (75 soal), dan Bab 7·10–12·14–25 (100 soal).
      </p>
    `;
  }

  function openFinalExam(opts) {
    stopKaiwaPlayback();
    if (opts && opts.fromHistory && state.view === "final_exam") {
      renderFinalExamView();
      return;
    }
    clearFinalTimer();
    state.view = "final_exam";
    state.selectedNum = null;
    state.activeTab = "kuis";
    state.finalPhase = "setup";
    state.finalSession = null;
    state.finalConfirmOpen = false;
    state.finalReviewFilter = "all";
    updateCheatButtonLabel();
    renderSidebar();
    const ws = document.getElementById("workspace");
    ws.innerHTML = `
      <section class="chapter-header" id="finalExamHeader"></section>
      <div id="chapterBody"></div>
    `;
    renderFinalExamView();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderFinalExamView() {
    syncRoute();
    renderFinalExamHeader();
    if (state.finalPhase === "running" && state.finalSession) {
      renderFinalExamRunning();
    } else if (state.finalPhase === "result" && state.finalSession) {
      renderFinalExamResult();
    } else {
      renderFinalExamSetup();
    }
  }

  function buildDistributionNote(setup, check) {
    if (!check.valid) {
      return `Perbaiki peringatan di bawah sebelum memulai tes. Batas maksimal saat ini: <strong>${check.k * FINAL_MAX_PER_BAB} soal</strong> (${check.k} bab × ${FINAL_MAX_PER_BAB} soal/bab, hard cap ${FINAL_HARD_CAP}).`;
    }
    const base = Math.floor(check.total / check.k);
    const rem = check.total % check.k;
    if (rem === 0) {
      return `Distribusi soal: tiap bab dari <strong>${check.k} bab terpilih</strong> mendapat tepat <strong>${base} soal</strong> (diacak Fisher-Yates).`;
    }
    return `Distribusi rata + sisa acak: <strong>${check.k - rem} bab</strong> mendapat <strong>${base} soal</strong> dan <strong>${rem} bab acak</strong> mendapat <strong>${base + 1} soal</strong> (total tepat ${check.total} soal, tidak ada bab melebihi ${FINAL_MAX_PER_BAB} soal).`;
  }

  function updateFinalSetupLiveUI() {
    const setup = state.finalSetup;
    const check = validateFinalSetup(setup);
    const countBadge = document.getElementById("finalBabCountBadge");
    if (countBadge) {
      countBadge.textContent = `${check.k} / 25 bab dipilih (maks ${check.k * FINAL_MAX_PER_BAB} soal)`;
    }
    const maxHint = document.getElementById("finalTotalMaxHint");
    if (maxHint) {
      maxHint.textContent = `Maksimal: ${check.k} × 10 = ${check.k * FINAL_MAX_PER_BAB} soal (hard cap 250)`;
    }
    const distNote = document.getElementById("finalDistNote");
    if (distNote) {
      distNote.innerHTML = buildDistributionNote(setup, check);
    }
    const qInput = document.getElementById("inputFinalQuota");
    if (qInput) {
      const qBad = Number.isFinite(check.quota) && check.quota > FINAL_MAX_PER_BAB || (setup.syncMode === "quota" && (!Number.isInteger(check.quota) || check.quota < 1));
      qInput.classList.toggle("is-invalid", !!qBad);
    }
    const tInput = document.getElementById("inputFinalTotal");
    if (tInput) {
      const tBad = !Number.isInteger(check.total) || check.total <= 0 || check.total > FINAL_HARD_CAP || (check.k > 0 && check.total > check.k * FINAL_MAX_PER_BAB);
      tInput.classList.toggle("is-invalid", !!tBad);
    }
    const sInput = document.getElementById("inputPerQSeconds");
    if (sInput) {
      const sRaw = Number(String(setup.perQSecondsInput ?? setup.perQSeconds).trim());
      const sBad = setup.timerMode === "per_q" && (!Number.isInteger(sRaw) || sRaw < 5 || sRaw > 300);
      sInput.classList.toggle("is-invalid", !!sBad);
    }

    const warnBox = document.getElementById("finalSetupWarnings");
    if (warnBox) {
      if (check.errors.length > 0) {
        warnBox.hidden = false;
        warnBox.innerHTML = `
          <strong>⚠️ Pengaturan belum valid — tombol Mulai dikunci:</strong>
          <ul>${check.errors.map((err) => `<li>${esc(err)}</li>`).join("")}</ul>
        `;
      } else {
        warnBox.hidden = true;
        warnBox.innerHTML = "";
      }
    }

    const launchBtn = document.getElementById("btnLaunchFinalExam");
    if (launchBtn) {
      launchBtn.disabled = !check.valid;
      const modeText = setup.correctionMode === "drill" ? "Langsung Koreksi" : "Simulasi Ujian";
      launchBtn.textContent = check.valid
        ? `Mulai Tes Akhir (${check.total} Soal · ${modeText}) →`
        : "Perbaiki Pengaturan untuk Memulai";
    }
  }

  function renderFinalExamSetup() {
    const body = document.getElementById("chapterBody");
    if (!body) return;
    const setup = state.finalSetup;
    const selectedSet = new Set(setup.selectedBabs || []);
    const check = validateFinalSetup(setup);

    const babGridHtml = ALL_CHAPTERS.slice()
      .sort((a, b) => a.num - b.num)
      .map((ch) => {
        const pool = getKnownChapterPool(ch.num);
        const isChecked = selectedSet.has(ch.num);
        const is50 = pool.length >= 50;
        const poolLabel = is50 ? `${pool.length} soal · JSON` : `${pool.length} soal · Modul`;
        return `
          <label class="bab-check-card ${isChecked ? "is-checked" : ""}" for="finalBabCheck_${ch.num}">
            <input type="checkbox" id="finalBabCheck_${ch.num}" data-final-bab="${ch.num}" ${isChecked ? "checked" : ""}>
            <span class="bab-check-meta">
              <span class="bab-check-name">Bab ${ch.num}</span>
              <span class="bab-pool-tag ${is50 ? "is-bank50" : ""}">${poolLabel}</span>
            </span>
          </label>
        `;
      })
      .join("");

    const timerCustomHtml = setup.timerMode === "per_q" ? `
      <div class="final-timer-custom-row">
        <label for="inputPerQSeconds" style="font-size:13px; font-weight:700;">Atur Detik per Soal (5–300 detik):</label>
        <input type="number" class="final-num-input" id="inputPerQSeconds" min="5" max="300" value="${esc(setup.perQSecondsInput ?? setup.perQSeconds)}">
        <div class="kotoba-setting-pills">
          ${[15, 20, 30, 45, 60].map((sec) => `
            <button type="button" class="filter-chip ${Number(setup.perQSecondsInput ?? setup.perQSeconds) === sec ? "is-active" : ""}" data-preset-sec="${sec}">${sec}d</button>
          `).join("")}
        </div>
      </div>
    ` : setup.timerMode === "total_min" || setup.timerMode === "total_60" ? `
      <div class="final-timer-custom-row">
        <label for="inputFinalTotalMin" style="font-size:13px; font-weight:700;">Atur Total Waktu Ujian (1–180 menit):</label>
        <input type="number" class="final-num-input" id="inputFinalTotalMin" min="1" max="180" value="${esc(setup.totalMinutesInput ?? setup.totalMinutes)}">
        <div class="kotoba-setting-pills">
          ${[15, 30, 45, 60, 90].map((m) => `
            <button type="button" class="filter-chip ${Number(setup.totalMinutesInput ?? setup.totalMinutes) === m ? "is-active" : ""}" data-preset-min="${m}">${m}m</button>
          `).join("")}
        </div>
      </div>
    ` : "";

    body.innerHTML = `
      <div class="final-setup-shell">
        <div class="final-setup-card">
          <!-- 1. Checklist Bab 1-25 & Preset -->
          <section class="final-setup-section">
            <div class="final-setup-head">
              <div>
                <h2 class="final-setup-title">1. Pilih Bab yang Diujikan (Custom Bab 1–25)</h2>
                <p class="final-setup-sub">Centang bab mana saja sesuai keinginan, atau pakai preset cepat. Tes Akhir 1–25 khusus menguji materi &amp; kosakata <strong>Edisi 2</strong> (soal Arsip Edisi 1 dikecualikan).</p>
              </div>
              <span class="zone-pill zone-neutral" id="finalBabCountBadge">${check.k} / 25 bab dipilih (maks ${check.k * FINAL_MAX_PER_BAB} soal)</span>
            </div>
            <div class="final-preset-row">
              <button type="button" class="pill-btn" data-bab-preset="all">Semua Bab (1–25)</button>
              <button type="button" class="pill-btn" data-bab-preset="1-12">Bab 1–12</button>
              <button type="button" class="pill-btn" data-bab-preset="13-25">Bab 13–25</button>
              <button type="button" class="pill-btn chip-red" data-bab-preset="reset">Reset</button>
            </div>
            <div class="final-bab-grid">${babGridHtml}</div>
          </section>

          <!-- 2 & 3. Kuota per Bab & Total Soal -->
          <section class="final-setup-section">
            <div class="final-setup-head">
              <div>
                <h2 class="final-setup-title">2 &amp; 3. Kuota per Bab &amp; Total Soal Diinginkan</h2>
                <p class="final-setup-sub">Ubah kuota untuk hitung otomatis, atau ketik total bebas untuk dibagi rata + sisa acak.</p>
              </div>
            </div>
            <div class="final-num-grid">
              <div class="final-num-field">
                <label for="inputFinalQuota">Kuota Soal per Bab (Maks 10 soal/bab)</label>
                <input type="number" class="final-num-input" id="inputFinalQuota" min="1" max="10" value="${esc(setup.quotaInput ?? setup.quotaPerBab)}">
                <span class="final-field-hint">Mengubah angka ini otomatis mengisi Total = Jumlah Bab × Kuota.</span>
              </div>
              <div class="final-num-field">
                <label for="inputFinalTotal">Total Soal yang Diinginkan (Hard Cap 250)</label>
                <input type="number" class="final-num-input" id="inputFinalTotal" min="1" max="250" value="${esc(setup.totalInput ?? setup.totalDesired)}">
                <span class="final-field-hint" id="finalTotalMaxHint">Maksimal: ${check.k} × 10 = ${check.k * FINAL_MAX_PER_BAB} soal (hard cap 250)</span>
              </div>
            </div>
            <div class="final-dist-note" id="finalDistNote">${buildDistributionNote(setup, check)}</div>
          </section>

          <!-- 4. Pilihan Timer -->
          <section class="final-setup-section">
            <div class="final-setup-head">
              <div>
                <h2 class="final-setup-title">4. Pilihan Timer (Khusus Tes Akhir)</h2>
                <p class="final-setup-sub">Kuis per bab, Kana, Kotoba, dan Referensi tetap santai tanpa timer.</p>
              </div>
            </div>
            <div class="final-choice-grid" role="radiogroup" aria-label="Pilihan timer Tes Akhir">
              <button type="button" class="final-choice-card ${setup.timerMode === "none" ? "is-selected" : ""}" data-final-timer="none">
                <span class="final-choice-title">🌿 Santai (Stopwatch Berjalan)</span>
                <span class="final-choice-desc">Tanpa batas mundur — jam stopwatch tetap tampil agar waktu pengerjaan tercatat.</span>
              </button>
              <button type="button" class="final-choice-card ${setup.timerMode === "per_q" ? "is-selected" : ""}" data-final-timer="per_q">
                <span class="final-choice-title">⏱ Waktu Per Soal (Detik Bebas)</span>
                <span class="final-choice-desc">Atur detik/soal bebas (mis. 15, 30, 45, atau 60 detik).</span>
              </button>
              <button type="button" class="final-choice-card ${setup.timerMode === "total_min" || setup.timerMode === "total_60" ? "is-selected" : ""}" data-final-timer="total_min">
                <span class="final-choice-title">⌛ Total Menit Bebas (${Number(setup.totalMinutes) || 60} Menit)</span>
                <span class="final-choice-desc">Atur batas total waktu ujian sendiri dari 1 sampai 180 menit.</span>
              </button>
            </div>
            ${timerCustomHtml}
          </section>

          <!-- 5. Toggle Mode Koreksi -->
          <section class="final-setup-section">
            <div class="final-setup-head">
              <div>
                <h2 class="final-setup-title">5. Mode Koreksi Jawaban</h2>
                <p class="final-setup-sub">Pilih koreksi langsung per soal atau simulasi ujian dengan pembahasan di akhir.</p>
              </div>
            </div>
            <div class="final-choice-grid" role="radiogroup" aria-label="Mode koreksi Tes Akhir">
              <button type="button" class="final-choice-card ${setup.correctionMode === "drill" ? "is-selected" : ""}" data-final-corr="drill">
                <span class="final-choice-title">⚡ Langsung Koreksi (Drill)</span>
                <span class="final-choice-desc">Begitu menjawab, langsung tampil benar/salah + penjelasan lengkap.</span>
              </button>
              <button type="button" class="final-choice-card ${setup.correctionMode === "end" ? "is-selected" : ""}" data-final-corr="end">
                <span class="final-choice-title">📝 Koreksi di Akhir (Simulasi Ujian)</span>
                <span class="final-choice-desc">Bebas pindah nomor &amp; ubah jawaban. Skor &amp; pembahasan terbuka setelah dikumpulkan.</span>
              </button>
            </div>
          </section>

          <div class="final-warning-box" id="finalSetupWarnings" ${check.errors.length > 0 ? "" : "hidden"}></div>

          <div class="final-launch-bar">
            <span style="font-size:12.5px; color: var(--color-ink-muted);">
              🎲 Soal tiap bab, urutan tes akhir, dan urutan opsi A–D diacak otomatis dengan <strong>Fisher-Yates Shuffle</strong>.
            </span>
            <button type="button" class="btn-primary" id="btnLaunchFinalExam">
              Mulai Tes Akhir →
            </button>
          </div>
        </div>
      </div>
    `;

    updateFinalSetupLiveUI();

    const syncTotalFromQuota = () => {
      const qVal = Math.floor(Number(setup.quotaInput));
      if (Number.isFinite(qVal) && qVal >= 0) {
        const calc = setup.selectedBabs.length * qVal;
        setup.quotaPerBab = qVal;
        setup.totalDesired = calc;
        setup.totalInput = String(calc);
        const totalEl = document.getElementById("inputFinalTotal");
        if (totalEl) totalEl.value = setup.totalInput;
      }
    };

    body.querySelectorAll("[data-final-bab]").forEach((cb) => {
      cb.addEventListener("change", () => {
        const bab = Number(cb.dataset.finalBab);
        const nextSet = new Set(setup.selectedBabs);
        if (cb.checked) nextSet.add(bab);
        else nextSet.delete(bab);
        setup.selectedBabs = [...nextSet].sort((a, b) => a - b);
        const label = cb.closest(".bab-check-card");
        if (label) label.classList.toggle("is-checked", cb.checked);
        if (setup.syncMode === "quota") syncTotalFromQuota();
        persistPrefs();
        updateFinalSetupLiveUI();
      });
    });

    body.querySelectorAll("[data-bab-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const preset = btn.dataset.babPreset;
        if (preset === "all") setup.selectedBabs = Array.from({ length: 25 }, (_, i) => i + 1);
        else if (preset === "1-12") setup.selectedBabs = Array.from({ length: 12 }, (_, i) => i + 1);
        else if (preset === "13-25") setup.selectedBabs = Array.from({ length: 13 }, (_, i) => i + 13);
        else if (preset === "reset") setup.selectedBabs = [];
        if (setup.syncMode === "quota") syncTotalFromQuota();
        persistPrefs();
        renderFinalExamSetup();
      });
    });

    const quotaInput = document.getElementById("inputFinalQuota");
    if (quotaInput) {
      quotaInput.addEventListener("input", () => {
        setup.syncMode = "quota";
        setup.quotaInput = quotaInput.value;
        syncTotalFromQuota();
        persistPrefs();
        updateFinalSetupLiveUI();
      });
    }

    const totalInput = document.getElementById("inputFinalTotal");
    if (totalInput) {
      totalInput.addEventListener("input", () => {
        setup.syncMode = "custom_total";
        setup.totalInput = totalInput.value;
        const parsed = Math.floor(Number(totalInput.value));
        if (Number.isFinite(parsed)) setup.totalDesired = parsed;
        persistPrefs();
        updateFinalSetupLiveUI();
      });
    }

    body.querySelectorAll("[data-final-timer]").forEach((btn) => {
      btn.addEventListener("click", () => {
        setup.timerMode = btn.dataset.finalTimer;
        persistPrefs();
        renderFinalExamSetup();
      });
    });

    const secInput = document.getElementById("inputPerQSeconds");
    if (secInput) {
      secInput.addEventListener("input", () => {
        setup.perQSecondsInput = secInput.value;
        const parsed = Math.floor(Number(secInput.value));
        if (Number.isFinite(parsed)) setup.perQSeconds = parsed;
        persistPrefs();
        updateFinalSetupLiveUI();
      });
    }

    body.querySelectorAll("[data-preset-sec]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const sec = Number(btn.dataset.presetSec);
        setup.perQSeconds = sec;
        setup.perQSecondsInput = String(sec);
        persistPrefs();
        renderFinalExamSetup();
      });
    });

    const minInput = document.getElementById("inputFinalTotalMin");
    if (minInput) {
      minInput.addEventListener("input", () => {
        setup.totalMinutesInput = minInput.value;
        const parsed = Math.floor(Number(minInput.value));
        if (Number.isFinite(parsed)) setup.totalMinutes = parsed;
        persistPrefs();
        updateFinalSetupLiveUI();
      });
    }

    body.querySelectorAll("[data-preset-min]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const mins = Number(btn.dataset.presetMin);
        setup.totalMinutes = mins;
        setup.totalMinutesInput = String(mins);
        persistPrefs();
        renderFinalExamSetup();
      });
    });

    body.querySelectorAll("[data-final-corr]").forEach((btn) => {
      btn.addEventListener("click", () => {
        setup.correctionMode = btn.dataset.finalCorr;
        persistPrefs();
        renderFinalExamSetup();
      });
    });

    const launchBtn = document.getElementById("btnLaunchFinalExam");
    if (launchBtn) {
      launchBtn.addEventListener("click", () => startFinalExamFromSetup());
    }
  }

  async function startFinalExamFromSetup() {
    const setup = state.finalSetup;
    const check = validateFinalSetup(setup);
    if (!check.valid) {
      updateFinalSetupLiveUI();
      return;
    }

    const launchBtn = document.getElementById("btnLaunchFinalExam");
    if (launchBtn) {
      launchBtn.disabled = true;
      launchBtn.textContent = "Memuat bank soal JSON...";
    }

    const selectedBabs = [...setup.selectedBabs].sort((a, b) => a - b);
    const entries = await Promise.all(selectedBabs.map(async (bab) => [bab, await loadChapterBankPool(bab)]));
    const poolsByBab = Object.fromEntries(entries);

    const { questions, counts } = buildFinalExamSet(selectedBabs, check.total, poolsByBab);
    if (questions.length === 0) {
      updateFinalSetupLiveUI();
      return;
    }

    beginFinalExamSession({
      questions,
      counts,
      selectedBabs,
      timerMode: setup.timerMode,
      perQSeconds: check.perQSeconds,
      totalMinutes: check.totalMinutes,
      correctionMode: setup.correctionMode,
      isWrongRetry: false
    });
  }

  function beginFinalExamSession(cfg) {
    clearFinalTimer();
    const rawTm = cfg.timerMode === "total_60" ? "total_min" : cfg.timerMode;
    const timerMode = ["none", "per_q", "total_min"].includes(rawTm) ? rawTm : "none";
    const perQSeconds = Math.max(5, Math.min(300, Number(cfg.perQSeconds) || 30));
    const totalMinutes = Math.max(1, Math.min(180, Number(cfg.totalMinutes) || 60));
    const timeLeftSec = timerMode === "total_min" ? totalMinutes * 60 : timerMode === "per_q" ? perQSeconds : 0;

    state.finalSession = {
      questions: cfg.questions,
      counts: cfg.counts || {},
      selectedBabs: cfg.selectedBabs || [],
      timerMode,
      perQSeconds,
      totalMinutes,
      elapsedSec: 0,
      remainingSec: null,
      timeLeftSec,
      correctionMode: cfg.correctionMode || "drill",
      isWrongRetry: !!cfg.isWrongRetry,
      step: 0,
      answers: {}, // { [q.id]: { selectedOption, inputValue, ok, timedOut } }
      flagged: {}, // { [q.id]: true } (Simulasi Akhir)
      finishReason: "manual",
      savedToProfile: false
    };
    state.finalPhase = "running";
    state.finalConfirmOpen = false;
    state.finalReviewFilter = "all";
    renderFinalExamView();
    startFinalTimer();
  }

  function refreshFinalTimerDom() {
    const s = state.finalSession;
    if (!s) return;
    const valEl = document.getElementById("finalTimerValue");
    const pillEl = document.getElementById("finalTimerPill");
    if (valEl) {
      valEl.textContent = s.timerMode === "none" ? formatCountdown(s.elapsedSec) : formatCountdown(s.timeLeftSec);
    }
    if (pillEl) {
      const urgent = s.timerMode === "per_q"
        ? s.timeLeftSec <= 10
        : s.timerMode === "total_min"
        ? s.timeLeftSec <= Math.min(300, Math.round(s.totalMinutes * 60 * 0.2))
        : false;
      pillEl.classList.toggle("is-urgent", urgent);
    }
  }

  function startFinalTimer() {
    clearFinalTimer();
    const s = state.finalSession;
    if (!isFinalExamActive() || !s) return;

    finalTimerId = setInterval(() => {
      if (!isFinalExamActive() || !state.finalSession) {
        clearFinalTimer();
        return;
      }
      const curS = state.finalSession;
      curS.elapsedSec = (Number(curS.elapsedSec) || 0) + 1;
      const curQ = curS.questions[curS.step];
      const perQPaused = curS.correctionMode === "drill" && curS.timerMode === "per_q" && curQ && Boolean(curS.answers[curQ.id]);

      if (curS.timerMode !== "none" && !perQPaused) {
        curS.timeLeftSec = Math.max(0, curS.timeLeftSec - 1);
      }
      refreshFinalTimerDom();

      if (curS.timerMode !== "none" && !perQPaused && curS.timeLeftSec <= 0) {
        if (curS.timerMode === "total_min") {
          finishFinalExam("time_up");
        } else if (curS.timerMode === "per_q") {
          handlePerQuestionTimeout();
        }
      }
    }, 1000);
  }

  function handlePerQuestionTimeout() {
    const s = state.finalSession;
    if (!s || s.timerMode !== "per_q") return;
    const q = s.questions[s.step];
    if (!q) {
      finishFinalExam("time_up");
      return;
    }

    if (s.correctionMode === "drill") {
      if (!s.answers[q.id]) {
        s.answers[q.id] = { selectedOption: null, inputValue: "", ok: false, timedOut: true };
        recordAnswerToWrongBank(finalExamObj, q.id, false);
      }
      renderFinalExamRunning();
      return;
    }

    // Mode Simulasi (end): nilai pilihan yang mungkin sudah diisi, atau tandai timeout
    if (!s.answers[q.id]) {
      s.answers[q.id] = { selectedOption: null, inputValue: "", ok: false, timedOut: true };
    }
    if (s.step + 1 < s.questions.length) {
      s.step += 1;
      s.timeLeftSec = s.perQSeconds;
      renderFinalExamRunning();
    } else {
      finishFinalExam("time_up");
    }
  }

  function evaluateFinalQuestionAnswer(q, rec) {
    if (!rec) return false;
    if (q.type === "mcq") {
      return rec.selectedOption !== null && rec.selectedOption !== undefined && rec.selectedOption === q.answer;
    }
    const cleaned = norm(rec.inputValue || "");
    if (!cleaned || !Array.isArray(q.accepted)) return false;
    return q.accepted.some((a) => norm(a) === cleaned);
  }

  function submitFinalMcq(optIdx) {
    const s = state.finalSession;
    if (!isFinalExamActive() || !s) return;
    const q = s.questions[s.step];
    if (!q || q.type !== "mcq") return;

    if (s.correctionMode === "drill") {
      if (s.answers[q.id]) return;
      const ok = optIdx === q.answer;
      s.answers[q.id] = { selectedOption: optIdx, inputValue: "", ok, timedOut: false };
      recordAnswerToWrongBank(finalExamObj, q.id, ok);
      renderFinalExamRunning();
      return;
    }

    // Simulasi Ujian (end): boleh ganti pilihan sebelum dikumpulkan
    const ok = optIdx === q.answer;
    s.answers[q.id] = { selectedOption: optIdx, inputValue: "", ok, timedOut: false };
    renderFinalExamRunning();
  }

  function submitFinalInput(raw) {
    const s = state.finalSession;
    if (!isFinalExamActive() || !s) return;
    const q = s.questions[s.step];
    if (!q || q.type === "mcq") return;
    const cleaned = norm(raw);
    if (!cleaned) return;
    const ok = Array.isArray(q.accepted) && q.accepted.some((a) => norm(a) === cleaned);

    if (s.correctionMode === "drill") {
      if (s.answers[q.id]) return;
      s.answers[q.id] = { selectedOption: null, inputValue: raw, ok, timedOut: false };
      recordAnswerToWrongBank(finalExamObj, q.id, ok);
      renderFinalExamRunning();
      return;
    }

    s.answers[q.id] = { selectedOption: null, inputValue: raw, ok, timedOut: false };
    if (s.step + 1 < s.questions.length) {
      nextFinalQ();
    } else {
      renderFinalExamRunning();
    }
  }

  function isFinalQuestionAnswered(item, rec) {
    if (!item || !rec) return false;
    if (item.type === "mcq") return rec.selectedOption !== null && rec.selectedOption !== undefined;
    return norm(rec.inputValue || "") !== "" || Boolean(rec.timedOut);
  }

  function getFinalExamStatusSummary(s) {
    const questions = Array.isArray(s && s.questions) ? s.questions : [];
    const total = questions.length;
    const answers = (s && s.answers) || {};
    const flagged = (s && s.flagged) || {};
    let answeredCount = 0;
    let flaggedCount = 0;
    let firstUnansweredIdx = -1;
    let firstFlaggedIdx = -1;
    questions.forEach((item, idx) => {
      const answered = isFinalQuestionAnswered(item, answers[item.id]);
      if (answered) answeredCount += 1;
      else if (firstUnansweredIdx < 0) firstUnansweredIdx = idx;
      if (flagged[item.id]) {
        flaggedCount += 1;
        if (firstFlaggedIdx < 0) firstFlaggedIdx = idx;
      }
    });
    return {
      total,
      answeredCount,
      unansweredCount: Math.max(0, total - answeredCount),
      flaggedCount,
      firstUnansweredIdx,
      firstFlaggedIdx
    };
  }

  function nextFinalQ() {
    const s = state.finalSession;
    if (!isFinalExamActive() || !s) return;
    if (s.step + 1 >= s.questions.length) {
      state.finalConfirmOpen = true;
      renderFinalExamRunning();
      return;
    }
    s.step += 1;
    if (s.timerMode === "per_q") {
      s.timeLeftSec = s.perQSeconds;
      startFinalTimer();
    }
    renderFinalExamRunning();
  }

  function finishFinalExam(reason) {
    clearFinalTimer();
    state.finalConfirmOpen = false;
    const s = state.finalSession;
    if (!s) return;
    s.finishReason = reason || "manual";
    s.elapsedSec = Math.max(0, Number(s.elapsedSec) || 0);
    s.remainingSec = s.timerMode === "none" ? null : Math.max(0, Number(s.timeLeftSec) || 0);

    let correctCount = 0;
    s.questions.forEach((q) => {
      const rec = s.answers[q.id];
      const ok = evaluateFinalQuestionAnswer(q, rec);
      if (rec) {
        rec.ok = ok;
      } else {
        s.answers[q.id] = { selectedOption: null, inputValue: "", ok: false, timedOut: reason === "time_up" };
      }
      if (ok) correctCount += 1;
      recordAnswerToWrongBank(finalExamObj, q.id, ok);
    });

    if (!s.savedToProfile && !s.isWrongRetry) {
      saveQuizScore(finalExamObj, correctCount, s.questions.length);
      s.savedToProfile = true;
    }

    state.finalPhase = "result";
    renderFinalExamView();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderFinalExamRunning() {
    const body = document.getElementById("chapterBody");
    const s = state.finalSession;
    if (!body || !s) return;
    if (!s.flagged || typeof s.flagged !== "object") s.flagged = {};
    const total = s.questions.length;
    const q = s.questions[s.step];
    const rec = s.answers[q.id] || null;
    const isDrill = s.correctionMode === "drill";
    const locked = isDrill && !!rec;

    const summary = getFinalExamStatusSummary(s);
    const { answeredCount, unansweredCount, flaggedCount, firstUnansweredIdx, firstFlaggedIdx } = summary;
    const correctSoFar = s.questions.filter((item) => s.answers[item.id] && s.answers[item.id].ok).length;
    const pctBar = Math.round(((s.step + (locked ? 1 : 0)) / total) * 100);
    const isFlaggedCurrent = !isDrill && Boolean(s.flagged[q.id]);

    const timerUrgent = s.timerMode === "per_q"
      ? s.timeLeftSec <= 10
      : s.timerMode === "total_min"
      ? s.timeLeftSec <= Math.min(300, Math.round((s.totalMinutes || 60) * 60 * 0.2))
      : false;
    const timerPillHtml = s.timerMode === "none"
      ? `<span class="final-timer-pill" id="finalTimerPill">⏱ <span id="finalTimerValue">${formatCountdown(s.elapsedSec)}</span> · Santai</span>`
      : `<span class="final-timer-pill ${timerUrgent ? "is-urgent" : ""}" id="finalTimerPill">⏱ <span id="finalTimerValue">${formatCountdown(s.timeLeftSec)}</span>${s.timerMode === "per_q" ? " / soal" : ""}</span>`;

    const nextFlaggedIdx = !isDrill
      ? s.questions.findIndex((item, idx) => idx > s.step && s.flagged[item.id])
      : -1;
    const targetNextFlagIdx = nextFlaggedIdx >= 0 ? nextFlaggedIdx : firstFlaggedIdx;

    const simStripHtml = !isDrill && s.timerMode !== "per_q" ? `
      <div class="sim-nav-strip" aria-label="Navigasi nomor soal">
        <div class="sim-nav-legend">
          <span class="zone-pill zone-green">✓ Terjawab: ${answeredCount}/${total}</span>
          <span class="zone-pill ${flaggedCount > 0 ? "zone-amber" : "zone-neutral"}">🚩 Ragu-ragu: ${flaggedCount}</span>
          <span class="zone-pill zone-neutral">Belum: ${unansweredCount}</span>
          ${flaggedCount > 0 && targetNextFlagIdx >= 0 ? `<button type="button" class="link-btn" id="btnJumpNextFlagged">🚩 Lompat ke Ragu #${targetNextFlagIdx + 1}</button>` : ""}
        </div>
        <div class="sim-nav-nums">
          ${s.questions.map((item, idx) => {
            const isAns = isFinalQuestionAnswered(item, s.answers[item.id]);
            const isFlag = Boolean(s.flagged[item.id]);
            return `<button type="button" class="sim-num-btn ${isAns ? "is-answered" : ""} ${isFlag ? "is-flagged" : ""} ${idx === s.step ? "is-current" : ""}" data-sim-jump="${idx}" title="${isFlag ? "Ditandai Ragu-ragu" : isAns ? "Sudah dijawab" : "Belum dijawab"}">${idx + 1}</button>`;
          }).join("")}
        </div>
      </div>
    ` : "";

    const speakPrompt = extractSpeakablePrompt(q.prompt);
    let interactionHtml = "";
    if (q.type === "mcq") {
      interactionHtml = `
        <div class="options-grid">
          ${q.options.map((opt, idx) => {
            let cls = "";
            if (isDrill && rec) {
              if (idx === q.answer) cls = "is-correct";
              else if (idx === rec.selectedOption) cls = "is-wrong";
            } else if (!isDrill && rec && rec.selectedOption === idx) {
              cls = "is-picked";
            }
            const optAudio = hasJapaneseText(opt.jp) ? ttsBtnHtml(opt.jp, "tts-btn-opt") : "";
            return `
              <div class="option-row">
                <button type="button" class="option-btn ${cls}" data-opt="${idx}" ${locked ? "disabled" : ""}>
                  <span class="option-key">${idx + 1}</span>
                  <div class="option-content">
                    <span class="option-jp">${formatJpHtml(opt.jp)}</span>
                    ${opt.romaji ? `<span class="romaji">${esc(opt.romaji)}</span>` : ""}
                  </div>
                </button>
                ${optAudio}
              </div>
            `;
          }).join("")}
        </div>
      `;
    } else {
      const val = rec ? (rec.inputValue || "") : "";
      const inputCls = isDrill && rec ? (rec.ok ? "is-correct" : "is-wrong") : "";
      interactionHtml = `
        <form class="input-quiz-form" id="finalInputForm">
          <input
            type="text"
            class="quiz-text-input ${inputCls}"
            id="finalTextInput"
            value="${esc(val)}"
            placeholder="${esc(sanitizeInputPlaceholder(q))}"
            autocomplete="off"
            autocapitalize="off"
            autocorrect="off"
            spellcheck="false"
            enterkeyhint="done"
            ${locked ? "disabled" : ""}
          >
          ${isDrill && !rec ? `<button type="submit" class="btn-primary">Cek Jawaban</button>` : ""}
        </form>
        ${isDrill && rec && !rec.ok ? `
          <div class="expected-answer-line">Jawaban benar: <strong class="jp">${formatJpHtml(q.displayAnswer)}</strong></div>
        ` : ""}
      `;
    }

    const navRightHtml = isDrill
      ? (rec ? `<button type="button" class="btn-primary" id="btnFinalNext">${s.step + 1 < total ? "Soal Berikutnya →" : "✓ Selesai & Lihat Skor"}</button>` : "")
      : `
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          ${s.timerMode !== "per_q" && s.step > 0 ? `<button type="button" class="btn-secondary" id="btnFinalPrev">← Sebelumnya</button>` : ""}
          ${s.step + 1 < total
            ? `<button type="button" class="btn-secondary" id="btnFinalNext">Berikutnya →</button>`
            : `<button type="button" class="btn-primary" id="btnFinalLastFinish">✓ Selesai &amp; Lihat Skor</button>`}
        </div>
      `;

    const confirmModalHtml = state.finalConfirmOpen ? `
      <div class="exam-confirm-overlay" id="finalConfirmModal" role="dialog" aria-modal="true" aria-labelledby="finalConfirmTitle">
        <div class="exam-confirm-dialog">
          <div class="exam-confirm-head">
            <span class="zone-pill zone-amber">KONFIRMASI SELESAI UJIAN</span>
            <h2 id="finalConfirmTitle" style="margin:8px 0 4px; font-size:18px;">Apakah kamu yakin ingin menyelesaikan ujian?</h2>
            <p style="margin:0; font-size:13px; color:var(--color-ink-muted);">Periksa kembali status pengerjaan sebelum skor dikunci &amp; ditampilkan.</p>
          </div>
          <div class="exam-confirm-summary">
            <div class="exam-confirm-stat"><strong>Terjawab:</strong> ${answeredCount} / ${total} soal</div>
            ${unansweredCount > 0
              ? `<div class="exam-confirm-warn">⚠️ Masih ada <strong>${unansweredCount} soal</strong> yang belum dijawab.${!isDrill && s.timerMode !== "per_q" && firstUnansweredIdx >= 0 ? ` <button type="button" class="link-btn" id="btnFinalConfirmJumpEmpty">Cek Soal Kosong #${firstUnansweredIdx + 1}</button>` : ""}</div>`
              : `<div class="exam-confirm-ok">✓ Semua ${total} soal sudah terjawab.</div>`}
            ${!isDrill && flaggedCount > 0
              ? `<div class="exam-confirm-warn is-flag">🚩 Masih ada <strong>${flaggedCount} soal</strong> ditandai Ragu-ragu.${s.timerMode !== "per_q" && firstFlaggedIdx >= 0 ? ` <button type="button" class="link-btn" id="btnFinalConfirmJumpFlag">Cek Soal Ragu #${firstFlaggedIdx + 1}</button>` : ""}</div>`
              : ""}
          </div>
          <div class="exam-confirm-actions">
            <button type="button" class="btn-secondary" id="btnFinalConfirmCancel">← Lanjut Kerjakan</button>
            <button type="button" class="btn-primary" id="btnFinalConfirmOk">✓ Ya, Selesai &amp; Lihat Skor</button>
          </div>
        </div>
      </div>
    ` : "";

    body.innerHTML = `
      <div class="quiz-shell">
        <div class="quiz-mode-bar">
          <div class="quiz-mode-left">
            ${timerPillHtml}
            <span style="font-size: 13px; font-weight: 700;">
              ${isDrill ? "⚡ Langsung Koreksi (Drill)" : "📝 Simulasi Ujian (Koreksi di Akhir)"} · ${s.selectedBabs.length} Bab
            </span>
          </div>
          <div class="quiz-filter-btns" style="gap:10px;">
            ${!isDrill ? `<button type="button" class="pill-btn chip-green" id="btnSubmitAllFinal" title="Kumpulkan ujian dari bar atas (jauh dari tombol lanjut)">✓ Selesai / Kumpulkan (${answeredCount}/${total})</button>` : ""}
            <button type="button" class="pill-btn chip-red final-exit-btn" id="btnExitFinalExam">✕ Keluar Tes</button>
          </div>
        </div>

        ${simStripHtml}
        ${s.isWrongRetry ? `<div class="kotoba-recall-badges kotoba-repeat-notice" style="margin-bottom:10px;"><span class="zone-pill zone-amber">🔁 Sesi ulang soal salah</span><span class="kbd-hint">Soal-soal ini diambil dari jawaban yang pernah salah di tes sebelumnya.</span></div>` : ""}

        <div class="quiz-progress-head">
          <span>Soal ${s.step + 1} dari ${total} ${q.bab ? `(Bab ${q.bab})` : ""}</span>
          <span>${isDrill ? `Benar sejauh ini: <strong>${correctSoFar} / ${answeredCount}</strong>` : `Terjawab: <strong>${answeredCount} / ${total}</strong>${flaggedCount > 0 ? ` · <span style="color:var(--zone-amber-fg); font-weight:700;">🚩 ${flaggedCount} Ragu</span>` : ""}`}</span>
        </div>
        <div class="progress-track" style="margin-bottom: 16px;">
          <div class="progress-fill" style="width: ${pctBar}%"></div>
        </div>

        <div class="quiz-card">
          <div class="quiz-tag-row">
            <span class="quiz-type-badge">${formatJpHtml(q.badge || `Bab ${q.bab || ""}`)}</span>
            ${s.isWrongRetry ? `<span class="zone-pill zone-amber">🔁 Diulang dari daftar salah</span>` : ""}
            ${!isDrill ? `<button type="button" class="pill-btn ${isFlaggedCurrent ? "chip-amber is-flagged" : ""}" id="btnFinalFlag">${isFlaggedCurrent ? "🚩 Ditandai Ragu" : "🏳️ Tandai Ragu-ragu"}</button>` : ""}
            <button type="button" class="link-btn" id="btnPeekCheat">${q.bab ? `Intip Rumus Cepat Bab ${q.bab}` : "Intip Master Rumus Cepat"}</button>
          </div>

          <div class="quiz-prompt-row">
            <div class="quiz-prompt">${formatPromptHtml(q.prompt)}</div>
            ${speakPrompt ? ttsBtnHtml(speakPrompt) : ""}
          </div>
          ${q.promptRomaji ? `<span class="romaji quiz-prompt-romaji">${formatRomajiHtml(q.promptRomaji)}</span>` : ""}
          <p class="quiz-sub">${esc(q.sub || "")}</p>

          ${interactionHtml}

          ${isDrill && rec ? `
            <div class="feedback-box ${rec.ok ? "is-correct" : "is-wrong"}">
              <div class="feedback-title">${rec.ok ? "✓ Benar!" : rec.timedOut ? "⏱ Waktu soal habis — pelajari penjelasannya:" : "✕ Belum tepat — pelajari penjelasannya:"}</div>
              ${getQuestionQuickAnswer(q) ? `<div class="quick-answer-banner"><strong>⚡ Kunci Cepat:</strong> ${formatJpHtml(getQuestionQuickAnswer(q))}</div>` : ""}
              <p class="feedback-explain">${formatJpHtml(q.explain || "")}</p>
              ${q.type === "mcq" && typeof renderOptionBreakdownHtml === "function"
                ? `<div class="opt-exp-heading">📋 Rincian Pilihan A / B / C / D</div>${renderOptionBreakdownHtml(q, rec.selectedOption, { showRomaji: state.showRomaji })}`
                : ""}
            </div>
          ` : ""}

          <div class="quiz-nav-row">
            <span class="kbd-hint">${q.type === "mcq" ? (isDrill ? "Pintasan: angka 1–4 pilih · Enter lanjut" : "Pilih jawaban lalu lanjut · Selesai ada di kanan atas") : "Ketik Hiragana atau Romaji"}</span>
            ${navRightHtml}
          </div>
        </div>
      </div>
      ${confirmModalHtml}
    `;

    document.getElementById("btnExitFinalExam").addEventListener("click", () => {
      guardFinalExamExit(() => openFinalExam());
    });

    const btnFlag = document.getElementById("btnFinalFlag");
    if (btnFlag && !isDrill) {
      btnFlag.addEventListener("click", () => {
        if (s.flagged[q.id]) delete s.flagged[q.id];
        else s.flagged[q.id] = true;
        renderFinalExamRunning();
      });
    }

    const btnJumpFlagTop = document.getElementById("btnJumpNextFlagged");
    if (btnJumpFlagTop && targetNextFlagIdx >= 0) {
      btnJumpFlagTop.addEventListener("click", () => {
        s.step = targetNextFlagIdx;
        renderFinalExamRunning();
      });
    }

    document.getElementById("btnPeekCheat").addEventListener("click", () => {
      if (q.bab) openCheatModalForChapter(q.bab);
      else openMasterCheatModal();
    });

    if (q.type === "mcq") {
      body.querySelectorAll(".option-btn").forEach((btn) => {
        btn.addEventListener("click", () => submitFinalMcq(Number(btn.dataset.opt)));
      });
    } else {
      const form = document.getElementById("finalInputForm");
      const input = document.getElementById("finalTextInput");
      if (input && !locked && window.innerWidth > 820) input.focus();
      if (input && !isDrill) {
        input.addEventListener("input", () => {
          const val = input.value;
          const ok = norm(val) !== "" && Array.isArray(q.accepted) && q.accepted.some((a) => norm(a) === norm(val));
          s.answers[q.id] = { selectedOption: null, inputValue: val, ok, timedOut: false };
          const submitBtn = document.getElementById("btnSubmitAllFinal");
          if (submitBtn) {
            const cnt = s.questions.filter((item) => isFinalQuestionAnswered(item, s.answers[item.id])).length;
            submitBtn.textContent = `✓ Selesai / Kumpulkan (${cnt}/${total})`;
          }
        });
      }
      if (form) {
        form.addEventListener("submit", (e) => {
          e.preventDefault();
          if (!locked && input) submitFinalInput(input.value);
        });
      }
    }

    body.querySelectorAll("[data-sim-jump]").forEach((btn) => {
      btn.addEventListener("click", () => {
        s.step = Number(btn.dataset.simJump);
        renderFinalExamRunning();
      });
    });

    const prevBtn = document.getElementById("btnFinalPrev");
    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        if (s.step > 0) {
          s.step -= 1;
          renderFinalExamRunning();
        }
      });
    }
    const nextBtn = document.getElementById("btnFinalNext");
    if (nextBtn) nextBtn.addEventListener("click", () => nextFinalQ());

    const submitAllBtn = document.getElementById("btnSubmitAllFinal");
    if (submitAllBtn) submitAllBtn.addEventListener("click", () => {
      state.finalConfirmOpen = true;
      renderFinalExamRunning();
    });

    const lastFinishBtn = document.getElementById("btnFinalLastFinish");
    if (lastFinishBtn) lastFinishBtn.addEventListener("click", () => {
      state.finalConfirmOpen = true;
      renderFinalExamRunning();
    });

    const confirmOverlay = document.getElementById("finalConfirmModal");
    if (confirmOverlay) {
      confirmOverlay.addEventListener("click", (e) => {
        if (e.target === confirmOverlay) {
          state.finalConfirmOpen = false;
          renderFinalExamRunning();
        }
      });
      const btnCancel = document.getElementById("btnFinalConfirmCancel");
      if (btnCancel) btnCancel.addEventListener("click", () => {
        state.finalConfirmOpen = false;
        renderFinalExamRunning();
      });
      const btnOk = document.getElementById("btnFinalConfirmOk");
      if (btnOk) btnOk.addEventListener("click", () => {
        state.finalConfirmOpen = false;
        finishFinalExam("manual");
      });
      const btnJumpEmpty = document.getElementById("btnFinalConfirmJumpEmpty");
      if (btnJumpEmpty && firstUnansweredIdx >= 0) {
        btnJumpEmpty.addEventListener("click", () => {
          state.finalConfirmOpen = false;
          s.step = firstUnansweredIdx;
          renderFinalExamRunning();
        });
      }
      const btnJumpFlag = document.getElementById("btnFinalConfirmJumpFlag");
      if (btnJumpFlag && firstFlaggedIdx >= 0) {
        btnJumpFlag.addEventListener("click", () => {
          state.finalConfirmOpen = false;
          s.step = firstFlaggedIdx;
          renderFinalExamRunning();
        });
      }
    }
  }

  function renderFinalExamResult() {
    const body = document.getElementById("chapterBody");
    const s = state.finalSession;
    if (!body || !s) return;

    const total = s.questions.length;
    const correctCount = s.questions.filter((q) => s.answers[q.id] && s.answers[q.id].ok).length;
    const wrongQuestions = s.questions.filter((q) => !(s.answers[q.id] && s.answers[q.id].ok));
    const pct = total > 0 ? Math.round((correctCount / total) * 100) : 0;

    const msg = s.finishReason === "time_up"
      ? `⏱ Waktu habis! Dari ${total} soal, kamu berhasil menjawab benar ${correctCount} soal (${pct}%).`
      : pct >= 80
      ? `Luar biasa! Skor Tes Akhir ${pct}% (${correctCount}/${total}) dan tersimpan di browser.`
      : `Skor ${pct}% (${correctCount}/${total}). Periksa pembahasan di bawah atau ulangi khusus soal yang masih meleset.`;

    const filter = state.finalReviewFilter || "all";
    const flaggedMap = (s.flagged && typeof s.flagged === "object") ? s.flagged : {};
    const flaggedQuestions = s.questions.filter((q) => Boolean(flaggedMap[q.id]));
    const reviewItems = s.questions
      .map((q, idx) => ({ q, idx, rec: s.answers[q.id] || { ok: false }, isFlagged: Boolean(flaggedMap[q.id]) }))
      .filter(({ rec, isFlagged }) => (
        filter === "wrong" ? !rec.ok
        : filter === "correct" ? rec.ok
        : filter === "flagged" ? isFlagged
        : true
      ));

    const reviewHtml = reviewItems.map(({ q, idx, rec, isFlagged }) => {
      let userAnsText = "(Tidak dijawab)";
      let correctAnsText = "";
      if (q.type === "mcq") {
        if (rec.selectedOption !== null && rec.selectedOption !== undefined && q.options[rec.selectedOption]) {
          userAnsText = q.options[rec.selectedOption].jp;
        }
        correctAnsText = q.options[q.answer] ? q.options[q.answer].jp : "";
      } else {
        if (rec.inputValue && rec.inputValue.trim()) userAnsText = rec.inputValue;
        correctAnsText = q.displayAnswer || (q.accepted && q.accepted[0]) || "";
      }

      return `
        <article class="final-review-item ${rec.ok ? "is-correct" : "is-wrong"}">
          <div class="final-review-meta">
            <span><strong>No. ${idx + 1}</strong> · ${q.bab ? `Bab ${q.bab}` : "Lintas Bab"} · ${formatJpHtml(q.badge || "")}</span>
            <span style="display:flex; gap:6px; align-items:center; flex-wrap:wrap;">
              ${isFlagged ? `<span class="zone-pill zone-amber">🚩 Ditandai Ragu</span>` : ""}
              <span class="zone-pill ${rec.ok ? "zone-green" : "zone-red"}">${rec.ok ? "✓ Benar" : rec.timedOut ? "⏱ Waktu Habis" : "✕ Salah"}</span>
            </span>
          </div>
          <div class="final-review-prompt">${formatPromptHtml(q.prompt)}</div>
          <div class="final-review-ans">
            <span>Jawaban kamu: <strong class="jp">${formatJpHtml(userAnsText)}</strong></span>
            ${!rec.ok ? `<span>Jawaban benar: <strong class="jp">${formatJpHtml(correctAnsText)}</strong></span>` : ""}
          </div>
          ${getQuestionQuickAnswer(q) ? `<div class="quick-answer-banner"><strong>⚡ Kunci Cepat:</strong> ${formatJpHtml(getQuestionQuickAnswer(q))}</div>` : ""}
          ${q.explain ? `<p class="final-review-explain">${formatJpHtml(q.explain)}</p>` : ""}
          ${q.type === "mcq" && typeof renderOptionBreakdownHtml === "function"
            ? `<div class="opt-exp-heading">📋 Rincian Pilihan A / B / C / D</div>${renderOptionBreakdownHtml(q, rec.selectedOption, { showRomaji: state.showRomaji })}`
            : ""}
        </article>
      `;
    }).join("");

    body.innerHTML = `
      <div class="quiz-shell">
        <div class="result-card">
          <p class="eyebrow">HASIL TES AKHIR · ${s.correctionMode === "drill" ? "LANGSUNG KOREKSI" : "SIMULASI UJIAN"}</p>
          <div class="result-score">${correctCount} / ${total} <span class="result-pct">(${pct}%)</span></div>
          <p class="result-msg">${esc(msg)}</p>
          <div style="display:flex; gap:8px; flex-wrap:wrap; margin:0 0 14px;">
            <span class="zone-pill zone-neutral">⏱ Waktu Mengerjakan: ${esc(typeof formatExamDurationLabel === "function" ? formatExamDurationLabel(s.elapsedSec) : `${s.elapsedSec || 0} detik`)}</span>
            <span class="zone-pill ${s.timerMode === "none" ? "zone-green" : "zone-amber"}">${s.timerMode === "none" ? "⌛ Waktu Sisa: Mode Santai (Stopwatch)" : `⌛ Waktu Sisa: ${esc(typeof formatExamDurationLabel === "function" ? formatExamDurationLabel(s.remainingSec) : `${s.remainingSec || 0} detik`)}`}</span>
          </div>
          <div class="result-actions">
            ${wrongQuestions.length > 0 ? `
              <button type="button" class="btn-primary" id="btnFinalRetryWrong">
                Ulangi ${wrongQuestions.length} Soal Salah Saja
              </button>
            ` : ""}
            <button type="button" class="btn-secondary" id="btnFinalReconfigure">⚙️ Atur Ulang Tes Akhir</button>
            ${!s.isWrongRetry ? `<button type="button" class="btn-secondary" id="btnFinalRerunSame">🎲 Acak Paket Baru (Setelan Sama)</button>` : ""}
            <button type="button" class="btn-secondary" id="btnFinalBackOverview">← Kembali ke Peta Bab</button>
          </div>
        </div>

        <div class="final-review-header">
          <h2 style="margin:0; font-size:17px;">Pembahasan Lengkap (${s.questions.length} Soal)</h2>
          <div class="final-review-filters">
            <button type="button" class="filter-chip ${filter === "all" ? "is-active" : ""}" data-rev-filter="all">Semua (${total})</button>
            <button type="button" class="filter-chip chip-red ${filter === "wrong" ? "is-active" : ""}" data-rev-filter="wrong">Salah (${wrongQuestions.length})</button>
            <button type="button" class="filter-chip chip-green ${filter === "correct" ? "is-active" : ""}" data-rev-filter="correct">Benar (${correctCount})</button>
            ${s.correctionMode !== "drill" || flaggedQuestions.length > 0 ? `<button type="button" class="filter-chip chip-amber ${filter === "flagged" ? "is-active" : ""}" data-rev-filter="flagged">🚩 Ragu-ragu (${flaggedQuestions.length})</button>` : ""}
          </div>
        </div>

        <div class="final-review-list">${reviewHtml || '<p style="color:var(--color-ink-muted);">Tidak ada soal pada filter ini.</p>'}</div>
      </div>
    `;

    const btnWrong = document.getElementById("btnFinalRetryWrong");
    if (btnWrong) {
      btnWrong.addEventListener("click", () => {
        const mixedWrong = fisherYates(wrongQuestions).map((q) => shuffleQuestionOptions(q, q.bab));
        beginFinalExamSession({
          questions: mixedWrong,
          selectedBabs: s.selectedBabs,
          timerMode: s.timerMode,
          perQSeconds: s.perQSeconds,
          totalMinutes: s.totalMinutes,
          correctionMode: s.correctionMode,
          isWrongRetry: true
        });
      });
    }

    document.getElementById("btnFinalReconfigure").addEventListener("click", () => openFinalExam());

    const btnRerun = document.getElementById("btnFinalRerunSame");
    if (btnRerun) btnRerun.addEventListener("click", () => startFinalExamFromSetup());

    document.getElementById("btnFinalBackOverview").addEventListener("click", () => renderOverview());

    body.querySelectorAll("[data-rev-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.finalReviewFilter = btn.dataset.revFilter;
        renderFinalExamResult();
      });
    });
  }

  function renderQuizBody(ch) {
    const body = document.getElementById("chapterBody");
    const total = state.quizIndices.length;
    const savedWrongCount = getSavedWrongCount(ch);

    const b17Count = (prefix) => ch.questions.filter((q) => q.section && q.section.startsWith(prefix)).length;
    const bab17FilterHtml = ch.isMergedBab17 ? `
      <div class="quiz-filter-btns">
        <button type="button" class="filter-chip ${state.quizModeLabel.startsWith("Semua") ? "is-active" : ""}" data-b17set="all">Semua (${ch.questions.length})</button>
        <button type="button" class="filter-chip ${state.quizModeLabel.startsWith("Tema A") ? "is-active" : ""}" data-b17set="A">A: [Kata Kerja]-ない (${b17Count("A")})</button>
        <button type="button" class="filter-chip ${state.quizModeLabel.startsWith("Tema B") ? "is-active" : ""}" data-b17set="B">B: ～ないでください (${b17Count("B")})</button>
        <button type="button" class="filter-chip ${state.quizModeLabel.startsWith("Tema C") ? "is-active" : ""}" data-b17set="C">C: ～なければなりません (${b17Count("C")})</button>
        <button type="button" class="filter-chip ${state.quizModeLabel.startsWith("Tema D") ? "is-active" : ""}" data-b17set="D">D: ～なくてもいいです (${b17Count("D")})</button>
      </div>
    ` : "";

    const kanaFilterHtml = ch.isKanaQuiz ? `
      <div class="quiz-filter-btns">
        <button type="button" class="filter-chip ${state.kanaQuizSet === "all" ? "is-active" : ""}" data-kset="all">Semua (40)</button>
        <button type="button" class="filter-chip ${state.kanaQuizSet === "hiragana" ? "is-active" : ""}" data-kset="hiragana">Hiragana (10)</button>
        <button type="button" class="filter-chip ${state.kanaQuizSet === "katakana" ? "is-active" : ""}" data-kset="katakana">Katakana (10)</button>
        <button type="button" class="filter-chip ${state.kanaQuizSet === "kembar" ? "is-active" : ""}" data-kset="kembar">Huruf Kembar (10)</button>
        <button type="button" class="filter-chip ${state.kanaQuizSet === "kata" ? "is-active" : ""}" data-kset="kata">Baca Kata (10)</button>
      </div>
    ` : "";

    const savedWrongBtnHtml = savedWrongCount > 0 && !state.quizIsWrongRetry ? `
      <button type="button" class="filter-chip chip-red" id="btnDrillSavedWrong">
        🔁 Latih ${savedWrongCount} Soal Salah Tersimpan
      </button>
    ` : "";

    let bankDrillHtml = "";
    if (ch.bankSize && !ch.isFinalExam && !ch.isKanaQuiz && !ch.isRefQuiz) {
      const seenSet = new Set(getSeenChapterIds(ch.num));
      const seenCount = ch.questions.filter((q) => seenSet.has(q.id)).length;
      const bankRound = summarizeSeenCounts(ch.questions, getSeenBankCounts(ch.num));
      bankDrillHtml = `
        <span class="zone-pill ${bankRound.completedRounds > 0 ? "zone-green" : "zone-neutral"}" id="bankSeenBadge" title="Rotasi wajib merata: semua soal keluar dulu sebelum ronde berikutnya">
          🔁 Ronde ${bankRound.round} · ${bankRound.seenInRound}/${bankRound.total} keluar · sisa ${bankRound.remainingInRound}
        </span>
        ${bankRound.remainingInRound > 0 && bankRound.remainingInRound < bankRound.total ? `<button type="button" class="filter-chip" id="btnDrillUnseen">🎯 Kuras Sisa Ronde ${bankRound.round} (${bankRound.remainingInRound} sisa)</button>` : ""}
        <button type="button" class="filter-chip ${total === ch.questions.length ? "is-active" : ""}" id="btnDrillAll50">📚 Semua ${ch.questions.length} Soal (Acak)</button>
        ${(bankRound.totalSeen > 0 || seenCount > 0) ? `<button type="button" class="filter-chip" id="btnResetSeenBank">🔄 Reset Riwayat</button>` : ""}
      `;
    }

    const retryBannerHtml = state.quizIsWrongRetry ? `
      <div class="kotoba-recall-badges kotoba-repeat-notice" style="margin-bottom:10px;">
        <span class="zone-pill zone-amber">🔁 Sesi ulang soal salah</span>
        <span class="kbd-hint">Soal-soal ini berasal dari daftar yang pernah kamu lewatkan.</span>
      </div>
    ` : "";

    const topBarHtml = `
      <div class="quiz-mode-bar">
        <div class="quiz-mode-left">
          <span class="no-timer-pill">Tanpa Batas Waktu</span>
          <span style="font-size: 13px; font-weight: 700;">${esc(state.quizModeLabel)}</span>
        </div>
        <div class="quiz-filter-btns">
          ${bankDrillHtml}
          ${savedWrongBtnHtml}
          ${bab17FilterHtml}
          ${kanaFilterHtml}
        </div>
      </div>
    `;

    // Hasil Kuis
    if (state.currentStep >= total) {
      const correctCount = Object.values(state.results).filter(Boolean).length;
      const pct = total > 0 ? Math.round((correctCount / total) * 100) : 0;
      saveQuizScore(ch, correctCount, total);

      const nextCh = !ch.isFinalExam && !ch.isKanaQuiz && !ch.isRefQuiz ? getNextChapter(ch.num) : null;
      const msg = pct >= 80
        ? `Mantap sekali! Skor kamu ${pct}% — materi ini sudah dikuasai dan tersimpan di browser.`
        : `Tidak masalah, tidak ada batas waktu! Intip lagi Rumus Cepat atau ulangi khusus soal yang meleset.`;

      const backLabel = ch.isKanaQuiz
        ? "← Kembali ke Tabel Kana"
        : ch.isRefQuiz
        ? "← Kembali ke Materi Referensi"
        : ch.isFinalExam
        ? "← Kembali ke Peta Bab"
        : `← Lihat Materi Bab ${ch.num}`;

      body.innerHTML = `
        <div class="quiz-shell">
          ${topBarHtml}
          <div class="result-card">
            <p class="eyebrow">HASIL LATIHAN · ${esc(state.quizModeLabel)}</p>
            <div class="result-score">${correctCount} / ${total} <span class="result-pct">(${pct}%)</span></div>
            <p class="result-msg">${esc(msg)}</p>
            <div class="result-actions">
              ${state.wrongIds.length > 0 ? `
                <button type="button" class="btn-primary" id="btnRetryWrong">
                  Ulangi ${state.wrongIds.length} Soal Salah Saja
                </button>
              ` : ""}
              <button type="button" class="btn-secondary" id="btnRetrySet">Ulangi Paket Ini</button>
              ${ch.bankSize ? `<button type="button" class="btn-secondary" id="btnNewSample">🎲 Acak Soal Baru</button>` : ""}
              <button type="button" class="btn-secondary" id="btnBackMateri">${esc(backLabel)}</button>
              ${nextCh ? `
                <button type="button" class="btn-primary" id="btnGoNextCh">
                  Lanjut ke Bab ${nextCh.num} →
                </button>
              ` : ""}
            </div>
          </div>
        </div>
      `;

      bindQuizTopActions(body, ch);
      const btnWrong = document.getElementById("btnRetryWrong");
      if (btnWrong) {
        btnWrong.addEventListener("click", () => {
          const idxs = state.wrongIds.map((id) => ch.questions.findIndex((q) => q.id === id)).filter((i) => i >= 0);
          resetQuiz(idxs, `Ulangi ${idxs.length} Soal Salah`, true);
          renderQuizBody(ch);
        });
      }
      document.getElementById("btnRetrySet").addEventListener("click", () => {
        resetQuiz([...state.quizIndices], state.quizModeLabel, state.quizIsWrongRetry);
        renderQuizBody(ch);
      });
      const btnNewSample = document.getElementById("btnNewSample");
      if (btnNewSample) {
        btnNewSample.addEventListener("click", () => {
          const idxs = pickSampleIndices(ch);
          resetQuiz(idxs, `${idxs.length} Soal Acak dari Bank ${ch.bankSize} Bab ${ch.num}`, false);
          renderQuizBody(ch);
        });
      }
      document.getElementById("btnBackMateri").addEventListener("click", () => {
        if (ch.isKanaQuiz) {
          openKana("hiragana");
        } else if (ch.isRefQuiz) {
          state.refTab = "materi";
          state.activeTab = "materi";
          renderReferencesView();
        } else if (ch.isFinalExam) {
          renderOverview();
        } else {
          state.activeTab = "materi";
          renderChapterView();
        }
      });
      const btnNextCh = document.getElementById("btnGoNextCh");
      if (btnNextCh && nextCh) {
        btnNextCh.addEventListener("click", () => openChapter(nextCh.num, "materi"));
      }
      return;
    }

    const q = ch.questions[state.quizIndices[state.currentStep]];
    const answeredCount = Object.keys(state.results).length;
    const correctCount = Object.values(state.results).filter(Boolean).length;
    const pctBar = Math.round(((state.currentStep + (state.answered ? 1 : 0)) / total) * 100);
    const speakPrompt = extractSpeakablePrompt(q.prompt);

    let interactionHtml = "";
    if (q.type === "mcq") {
      interactionHtml = `
        <div class="options-grid">
          ${q.options.map((opt, idx) => {
            let cls = "";
            if (state.answered) {
              if (idx === q.answer) cls = "is-correct";
              else if (idx === state.selectedOption) cls = "is-wrong";
            }
            const optAudio = !ch.isKanaQuiz && hasJapaneseText(opt.jp) ? ttsBtnHtml(opt.jp, "tts-btn-opt") : "";
            return `
              <div class="option-row">
                <button type="button" class="option-btn ${cls}" data-opt="${idx}" ${state.answered ? "disabled" : ""}>
                  <span class="option-key">${idx + 1}</span>
                  <div class="option-content">
                    <span class="option-jp">${formatJpHtml(opt.jp)}</span>
                    ${opt.romaji ? `<span class="romaji">${esc(opt.romaji)}</span>` : ""}
                  </div>
                </button>
                ${optAudio}
              </div>
            `;
          }).join("")}
        </div>
      `;
    } else {
      interactionHtml = `
        <form class="input-quiz-form" id="inputQuizForm">
          <input
            type="text"
            class="quiz-text-input ${state.answered ? (state.isCorrectCurrent ? "is-correct" : "is-wrong") : ""}"
            id="quizTextInput"
            value="${esc(state.inputValue)}"
            placeholder="${esc(sanitizeInputPlaceholder(q))}"
            autocomplete="off"
            autocapitalize="off"
            autocorrect="off"
            spellcheck="false"
            enterkeyhint="done"
            ${state.answered ? "disabled" : ""}
          >
          ${!state.answered ? `<button type="submit" class="btn-primary">Cek Jawaban</button>` : ""}
        </form>
        ${state.answered && !state.isCorrectCurrent ? `
          <div class="expected-answer-line">Jawaban benar: <strong class="jp">${formatJpHtml(q.displayAnswer)}</strong></div>
        ` : ""}
      `;
    }

    const peekText = ch.isKanaQuiz
      ? "Intip Huruf Kana"
      : ch.isRefQuiz
      ? "Intip Materi Referensi"
      : ch.isFinalExam
      ? (q.bab ? `Intip Rumus Cepat Bab ${q.bab}` : "Intip Master Rumus Cepat")
      : `Intip Rumus Cepat Bab ${ch.num}`;

    body.innerHTML = `
      <div class="quiz-shell">
        ${topBarHtml}
        ${retryBannerHtml}

        <div class="quiz-progress-head">
          <span>Soal ${state.currentStep + 1} dari ${total}</span>
          <span>Benar sejauh ini: <strong>${correctCount} / ${answeredCount}</strong></span>
        </div>
        <div class="progress-track" style="margin-bottom: 16px;">
          <div class="progress-fill" style="width: ${pctBar}%"></div>
        </div>

        <div class="quiz-card">
          <div class="quiz-tag-row">
            <span class="quiz-type-badge">${formatJpHtml(q.badge)}${q.archiveEd1 ? `<span class="kotoba-ed-pill is-ed1">Arsip Ed. 1 · Penambah Kosakata</span>` : ""}</span>
            ${state.quizIsWrongRetry ? `<span class="zone-pill zone-amber">🔁 Diulang dari daftar salah</span>` : ""}
            <button type="button" class="link-btn" id="btnPeekCheat">${esc(peekText)}</button>
          </div>

          <div class="quiz-prompt-row">
            <div class="quiz-prompt">${formatPromptHtml(q.prompt)}</div>
            ${!ch.isKanaQuiz && speakPrompt ? ttsBtnHtml(speakPrompt) : ""}
          </div>
          ${q.promptRomaji ? `<span class="romaji quiz-prompt-romaji">${formatRomajiHtml(q.promptRomaji)}</span>` : ""}
          ${!(ch && ch.isKanaQuiz) && q.sub ? `<p class="quiz-sub">${esc(q.sub)}</p>` : ""}

          ${interactionHtml}

          ${state.answered ? (() => {
            const qaText = typeof getQuestionQuickAnswer === "function" ? getQuestionQuickAnswer(q) : "";
            const breakdownHtml = q.type === "mcq" && typeof renderOptionBreakdownHtml === "function"
              ? renderOptionBreakdownHtml(q, state.selectedOption, { clsPrefix: "opt-exp", showRomaji: state.showRomaji })
              : "";
            return `
              <div class="feedback-box ${state.isCorrectCurrent ? "is-correct" : "is-wrong"}">
                <div class="feedback-title">${state.isCorrectCurrent ? "✓ Benar!" : "✕ Belum tepat — pelajari pembahasannya:"}</div>
                ${qaText ? `<div class="quick-answer-banner"><strong>⚡ Jawaban Cepat:</strong> ${formatJpHtml(qaText)}</div>` : ""}
                <p class="feedback-explain">${formatJpHtml(q.explain)}</p>
                ${breakdownHtml ? `<div class="opt-exp-heading">📖 Pembahasan Lengkap · Analisis Opsi A / B / C / D</div>${breakdownHtml}` : ""}
              </div>
            `;
          })() : ""}

          <div class="quiz-nav-row">
            <span class="kbd-hint">${q.type === "mcq" ? "Pintasan: angka 1–4 pilih · Enter lanjut" : "Ketik Hiragana atau Romaji lalu Enter"}</span>
            ${state.answered ? `
              <button type="button" class="btn-primary" id="btnNextQ">
                ${state.currentStep + 1 < total ? "Soal Berikutnya →" : "Lihat Hasil →"}
              </button>
            ` : ""}
          </div>
        </div>
      </div>
    `;

    bindQuizTopActions(body, ch);

    document.getElementById("btnPeekCheat").addEventListener("click", () => {
      if (ch.isKanaQuiz) {
        openKana("kembar");
      } else if (ch.isRefQuiz) {
        state.refTab = "materi";
        state.activeTab = "materi";
        renderReferencesView();
      } else if (ch.isFinalExam && q.bab) {
        openCheatModalForChapter(q.bab);
      } else if (!ch.isFinalExam) {
        openCheatModalForChapter(ch.num);
      } else {
        openMasterCheatModal();
      }
    });

    if (q.type === "mcq") {
      body.querySelectorAll(".option-btn").forEach((btn) => {
        btn.addEventListener("click", () => submitMcq(ch, Number(btn.dataset.opt)));
      });
    } else {
      const form = document.getElementById("inputQuizForm");
      const input = document.getElementById("quizTextInput");
      if (input && !state.answered && window.innerWidth > 820) input.focus();
      if (form) {
        form.addEventListener("submit", (e) => {
          e.preventDefault();
          if (!state.answered) submitInput(ch, input.value);
        });
      }
    }

    const nextBtn = document.getElementById("btnNextQ");
    if (nextBtn) nextBtn.addEventListener("click", () => nextQ(ch));
  }

  function bindQuizTopActions(container, ch) {
    const drillWrong = container.querySelector("#btnDrillSavedWrong");
    if (drillWrong) {
      drillWrong.addEventListener("click", () => {
        const key = quizScopeKey(ch);
        const ids = activeProfile().wrongBank[key] || [];
        const idxs = ids.map((id) => ch.questions.findIndex((q) => q.id === id)).filter((i) => i >= 0);
        if (idxs.length > 0) {
          resetQuiz(idxs, `Latih ${idxs.length} Soal Salah Tersimpan`, true);
          renderQuizBody(ch);
        }
      });
    }

    if (ch.bankSize && !ch.isFinalExam && !ch.isKanaQuiz && !ch.isRefQuiz) {
      const btnUnseen = container.querySelector("#btnDrillUnseen");
      if (btnUnseen) {
        btnUnseen.addEventListener("click", () => {
          const idxs = pickSampleIndices(ch, "unseen");
          resetQuiz(idxs, `Kuras ${idxs.length} Soal Baru Bab ${ch.num}`, false);
          renderQuizBody(ch);
        });
      }
      const btnAll50 = container.querySelector("#btnDrillAll50");
      if (btnAll50) {
        btnAll50.addEventListener("click", () => {
          const idxs = pickSampleIndices(ch, "all");
          resetQuiz(idxs, `Semua ${idxs.length} Soal Acak Bab ${ch.num}`, false);
          renderQuizBody(ch);
        });
      }
      const btnResetSeen = container.querySelector("#btnResetSeenBank");
      if (btnResetSeen) {
        btnResetSeen.addEventListener("click", () => {
          const prof = activeProfile();
          if (prof.seenBankIds) delete prof.seenBankIds[ch.num];
          if (prof.seenBankCounts) delete prof.seenBankCounts[ch.num];
          persistProfiles();
          const idxs = pickSampleIndices(ch);
          resetQuiz(idxs, `${idxs.length} Soal Acak dari Bank ${ch.bankSize} Bab ${ch.num}`, false);
          renderQuizBody(ch);
        });
      }
    }

    if (ch.isMergedBab17) {
      container.querySelectorAll("[data-b17set]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const s = btn.dataset.b17set;
          if (s === "all") resetQuiz(ch.questions.map((_, i) => i), `Semua ${ch.questions.length} Soal Bab 17`, false);
          else if (s === "A") resetQuiz(ch.questions.map((q, i) => (q.section && q.section.startsWith("A") ? i : -1)).filter((i) => i >= 0), "Tema A · [Kata Kerja]-ない", true);
          else if (s === "B") resetQuiz(ch.questions.map((q, i) => (q.section && q.section.startsWith("B") ? i : -1)).filter((i) => i >= 0), "Tema B · ～ないでください", true);
          else if (s === "C") resetQuiz(ch.questions.map((q, i) => (q.section && q.section.startsWith("C") ? i : -1)).filter((i) => i >= 0), "Tema C · ～なければなりません", true);
          else if (s === "D") resetQuiz(ch.questions.map((q, i) => (q.section && q.section.startsWith("D") ? i : -1)).filter((i) => i >= 0), "Tema D · ～なくてもいいです", true);
          renderQuizBody(ch);
        });
      });
    }

    if (ch.isKanaQuiz) {
      container.querySelectorAll("[data-kset]").forEach((btn) => {
        btn.addEventListener("click", () => {
          startKanaQuiz(btn.dataset.kset);
          renderQuizBody(state.activeKanaQuizObj);
        });
      });
    }
  }

  function submitMcq(ch, optIdx) {
    if (state.answered) return;
    const q = ch.questions[state.quizIndices[state.currentStep]];
    const ok = optIdx === q.answer;
    state.answered = true;
    state.selectedOption = optIdx;
    state.isCorrectCurrent = ok;
    state.results[q.id] = ok;
    if (!ok && !state.wrongIds.includes(q.id)) state.wrongIds.push(q.id);
    recordAnswerToWrongBank(ch, q.id, ok);
    markChapterQuestionSeen(ch, q.id);
    renderQuizBody(ch);
  }

  function submitInput(ch, raw) {
    if (state.answered) return;
    const cleaned = norm(raw);
    if (!cleaned) return;
    const q = ch.questions[state.quizIndices[state.currentStep]];
    const ok = q.accepted.some((a) => norm(a) === cleaned);
    state.answered = true;
    state.inputValue = raw;
    state.isCorrectCurrent = ok;
    state.results[q.id] = ok;
    if (!ok && !state.wrongIds.includes(q.id)) state.wrongIds.push(q.id);
    recordAnswerToWrongBank(ch, q.id, ok);
    markChapterQuestionSeen(ch, q.id);
    renderQuizBody(ch);
  }

  function nextQ(ch) {
    if (!state.answered) return;
    state.currentStep += 1;
    state.answered = false;
    state.selectedOption = null;
    state.inputValue = "";
    state.isCorrectCurrent = false;
    renderQuizBody(ch);
  }

  function confirmExitExam() {
    const nextAction = pendingExitAction;
    clearFinalTimer();
    state.finalPhase = "setup";
    state.finalSession = null;
    closeExitExamModal();
    if (typeof nextAction === "function") nextAction();
  }

  return {
    isFinalExamActive,
    clearFinalTimer,
    openExitExamModal,
    closeExitExamModal,
    confirmExitExam,
    guardFinalExamExit,
    openFinalExam,
    renderFinalExamView,
    submitFinalMcq,
    nextFinalQ,
    renderFinalExamRunning,
    renderQuizBody,
    submitMcq,
    nextQ
  };
}
