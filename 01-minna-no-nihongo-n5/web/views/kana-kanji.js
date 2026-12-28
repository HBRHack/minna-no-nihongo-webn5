/**
 * Modul View Kana & Kanji N5 (Zero-Build Native ES Module)
 * Diekstrak dari web/app.js (Fase 1):
 * - Kana Town (latihan pos 16 kelompok)
 * - Kana Writer (koreksi goresan HanziWriter)
 * - Kana Reading (latihan baca 10 kalimat)
 * - Kanji Kotoba N5 (katalog, core playlist, per bab, & kuis kanji)
 *
 * Pola arsitektur: Context Injection (0 circular import ke app.js).
 */
export function createKanaKanjiView(ctx) {
  const {
    esc,
    cleanJpSpeech,
    formatJpHtml,
    shuffleCopy,
    ensureExtendedProfileFields,
    recordProfileHistory,
    ASSET_VERSION,
    isKanaTownRomajiMatch,
    loadVendorScriptOnce,
    createStrokeWriterSession,
    recordKanaWriteProgress,
    summarizeKanaProgress,
    getKanaWriterItems,
    isKanaTownInputMatch,
    evaluateMasteryRetry,
    isN5KanjiQuizInputCorrect,
    buildKanaTownQuestion,
    sanitizeLoopTarget,
    buildCustomTownPool,
    buildLoopedDeck,
    queueRequeueItem,
    getKanaRowGroups,
    buildCombinedN5KanjiCatalog,
    recordKanjiReadProgress,
    buildN5KanjiQuizDeck,
    buildCoreKanjiWritePlaylist,
    filterN5KanjiQuizPool
  } = window.MNN_SHARED || {};

  const { state } = ctx;
  const { KANA_DATA, KANJI_CORE_DECK } = ctx.data;
  const { activeProfile, persistProfiles } = ctx.storage;
  const { ttsBtnHtml, stopKaiwaPlayback, speakJapanese } = ctx.audio;
  const { syncRoute } = ctx.nav;
  const { updateCheatButtonLabel, renderSidebar, resetQuiz, renderQuizBody } = ctx.ui;

  // ===== MODUL HIRAGANA & KATAKANA INTERAKTIF =====
  function startKanaQuiz(setKey) {
    const chosenSet = setKey || "all";
    state.kanaQuizSet = chosenSet;
    const pool = chosenSet === "all"
      ? KANA_DATA.questions
      : KANA_DATA.questions.filter((q) => q.set === chosenSet);
    const labelMap = {
      all: `Semua ${pool.length} Soal Kana`,
      hiragana: `Kuis Hiragana (${pool.length} Soal)`,
      katakana: `Kuis Katakana (${pool.length} Soal)`,
      kembar: `Kuis Huruf Kembar (${pool.length} Soal)`,
      kata: `Kuis Baca Kata N5 (${pool.length} Soal)`
    };
    state.activeKanaQuizObj = {
      num: "Kana",
      isFinalExam: true,
      isKanaQuiz: true,
      kanaSet: chosenSet,
      title: labelMap[chosenSet] || "Kuis Kana",
      questions: pool
    };
    resetQuiz(pool.map((_, i) => i), state.activeKanaQuizObj.title, false);
  }

  function openKana(subTab, opts) {
    stopKaiwaPlayback();
    const fromHistory = !!(opts && opts.fromHistory);
    state.view = "kana";
    state.selectedNum = null;
    state.kanaTab = subTab || "hiragana";
    state.townActive = false;
    state.writerQuizActive = false;
    state.activeTab = state.kanaTab === "kuis" ? "kuis" : "materi";
    if (state.kanaTab === "hiragana") {
      state.selectedKana = KANA_DATA.hiraganaRows[0] && KANA_DATA.hiraganaRows[0].cells[0];
    } else if (state.kanaTab === "katakana") {
      state.selectedKana = KANA_DATA.katakanaRows[0] && KANA_DATA.katakanaRows[0].cells[0];
    } else if (state.kanaTab === "kuis" && (!fromHistory || !state.activeKanaQuizObj)) {
      startKanaQuiz(state.kanaQuizSet || "all");
    }
    updateCheatButtonLabel();
    renderSidebar();
    renderKanaView();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function fetchLazyAsset(cacheField, urlPath, rerenderFn) {
    if (state[cacheField]) return Promise.resolve(state[cacheField]);
    const ver = ASSET_VERSION || "20261205-v43";
    state.lazyLoadingKey = cacheField;
    state.lazyErrorMsg = "";
    return fetch(`${urlPath}?v=${ver}`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        state[cacheField] = data;
        state.lazyLoadingKey = "";
        if (typeof rerenderFn === "function") rerenderFn();
        return data;
      })
      .catch((err) => {
        state.lazyLoadingKey = "";
        state.lazyErrorMsg = `Gagal memuat ${urlPath} (${err && err.message ? err.message : "offline"}).`;
        if (typeof rerenderFn === "function") rerenderFn();
        return null;
      });
  }

  function renderKanaView() {
    syncRoute();
    const ws = document.getElementById("workspace");
    const prof = activeProfile();
    const savedAll = prof.kana && prof.kana.all;
    const kanaSum = typeof summarizeKanaProgress === "function" ? summarizeKanaProgress(prof) : { kanaMasteredTotal: 0, kanjiMastered: 0, townDone: 0, readingDone: 0 };
    const isKanaFocusTest = (state.kanaTab === "town" && state.townActive) || (state.kanaTab === "tulis" && state.writerMode === "quiz" && state.writerQuizActive);

    if (isKanaFocusTest) {
      ws.innerHTML = `<div id="chapterBody"></div>`;
    } else {
      ws.innerHTML = `
        <section class="chapter-header">
          <div class="chapter-header-top">
            <span class="zone-pill zone-green">MODUL AKSARA · KANA TOWN, KOREKSI TULIS, BACA 10, &amp; KANJI KOTOBA</span>
            <span class="zone-pill zone-neutral">Hafal Tulis: ${kanaSum.kanaMasteredTotal}/92 Kana · ${kanaSum.kanjiMastered} Kanji</span>
            <span class="zone-pill zone-neutral">Baris Town: ${kanaSum.townDone}/32 · Baca 10: ${kanaSum.readingDone}/5</span>
            ${savedAll ? `<span class="zone-pill zone-green">Kuis Kana: ${savedAll.bestPct}%</span>` : ""}
          </div>
          <h1 class="page-title">${esc(KANA_DATA.title)}</h1>
          <p class="page-lead">${esc(KANA_DATA.subtitle)}</p>

          <div class="mode-tabs" role="tablist" aria-label="Tab modul Kana">
            <button type="button" class="mode-tab ${state.kanaTab === "hiragana" ? "is-active" : ""}" data-ktab="hiragana">あ Hiragana (46)</button>
            <button type="button" class="mode-tab ${state.kanaTab === "katakana" ? "is-active" : ""}" data-ktab="katakana">ア Katakana (46)</button>
            <button type="button" class="mode-tab ${state.kanaTab === "town" ? "is-active" : ""}" data-ktab="town">🏘️ Kana Town</button>
            <button type="button" class="mode-tab ${state.kanaTab === "tulis" ? "is-active" : ""}" data-ktab="tulis">✍️ Koreksi Tulis</button>
            <button type="button" class="mode-tab ${state.kanaTab === "baca" ? "is-active" : ""}" data-ktab="baca">📖 Baca 10 Kalimat</button>
            <button type="button" class="mode-tab ${state.kanaTab === "kanji" ? "is-active" : ""}" data-ktab="kanji">🈯 Kanji Bab 1–25</button>
            <button type="button" class="mode-tab ${state.kanaTab === "aturan" ? "is-active" : ""}" data-ktab="aturan">゛ Aturan Bunyi</button>
            <button type="button" class="mode-tab ${state.kanaTab === "kembar" ? "is-active" : ""}" data-ktab="kembar">👀 Kembar</button>
            <button type="button" class="mode-tab ${state.kanaTab === "kuis" ? "is-active" : ""}" data-ktab="kuis">📝 Kuis (${KANA_DATA.questions.length})</button>
          </div>
        </section>

        <div id="chapterBody"></div>
      `;

      ws.querySelectorAll("[data-ktab]").forEach((btn) => {
        btn.addEventListener("click", () => openKana(btn.dataset.ktab));
      });
    }

    const body = document.getElementById("chapterBody");
    if (state.kanaTab === "hiragana" || state.kanaTab === "katakana") {
      renderKanaChartBody(body, state.kanaTab === "hiragana" ? KANA_DATA.hiraganaRows : KANA_DATA.katakanaRows);
    } else if (state.kanaTab === "aturan") {
      renderKanaRulesBody(body);
    } else if (state.kanaTab === "kembar") {
      renderKanaLookalikeBody(body);
    } else if (state.kanaTab === "town") {
      renderKanaTownBody(body);
    } else if (state.kanaTab === "tulis") {
      renderKanaWriterBody(body);
    } else if (state.kanaTab === "baca") {
      renderKanaReadingBody(body);
    } else if (state.kanaTab === "kanji") {
      renderKanjiKotobaBody(body);
    } else {
      if (!state.activeKanaQuizObj) startKanaQuiz(state.kanaQuizSet || "all");
      renderQuizBody(state.activeKanaQuizObj);
    }
  }

  function renderKanaChartBody(body, rows) {
    const flatCells = rows.flatMap((r) => r.cells).filter(Boolean);
    const cur = state.selectedKana && flatCells.some((c) => c.k === state.selectedKana.k)
      ? state.selectedKana
      : flatCells[0];
    state.selectedKana = cur;

    body.innerHTML = `
      <section class="kana-spotlight" id="kanaSpotlight">
        ${cur ? `
          <div class="kana-spot-left">
            <div class="kana-spot-glyph">${esc(cur.k)}</div>
            <div class="kana-spot-info">
              <div class="kana-spot-romaji">Romaji: "${esc(cur.r)}"</div>
              <div class="kana-spot-word">
                Contoh kata: <strong class="jp">${esc(cur.w)}</strong>
                <span class="romaji">(${esc(cur.wr)})</span> — ${esc(cur.wa)}
              </div>
            </div>
          </div>
          <div class="kana-spot-actions">
            <button type="button" class="btn-secondary" data-speak="${esc(cur.k)}">🔊 Bunyi Huruf</button>
            <button type="button" class="btn-secondary" id="btnChartToWriter">✍️ Tulis Huruf Ini</button>
            <button type="button" class="btn-primary" data-speak="${esc(cur.w)}">🔊 Bunyi Kata (${esc(cur.w)})</button>
          </div>
        ` : ""}
      </section>

      <div class="kana-col-heads" aria-hidden="true">
        <span>a</span><span>i</span><span>u</span><span>e</span><span>o</span>
      </div>

      <div class="kana-grid-rows">
        ${rows.map((rowObj) => `
          <div class="kana-grid" role="group" aria-label="${esc(rowObj.row)}">
            ${rowObj.cells.map((c) => {
              if (!c) return `<div class="kana-cell-empty" aria-hidden="true"></div>`;
              const sel = cur && cur.k === c.k;
              return `
                <button type="button" class="kana-cell ${sel ? "is-selected" : ""}" data-kana-char="${esc(c.k)}">
                  <span class="kana-char">${esc(c.k)}</span>
                  <span class="kana-rom">${esc(c.r)}</span>
                  <span class="kana-word-mini">${esc(c.w)}</span>
                </button>
              `;
            }).join("")}
          </div>
        `).join("")}
      </div>

      <div class="study-footer-cta">
        <div>
          <h3>Sudah kenal 46 huruf ${state.kanaTab === "hiragana" ? "Hiragana" : "Katakana"}?</h3>
          <p style="font-size: 14px; color: var(--color-ink-muted); margin-top: 4px;">
            Langsung uji dengan Kuis Huruf &amp; Kata (tanpa batas waktu, skor tersimpan otomatis)!
          </p>
        </div>
        <button type="button" class="btn-primary" id="btnStartKanaFromChart">
          Mulai Kuis ${state.kanaTab === "hiragana" ? "Hiragana" : "Katakana"} →
        </button>
      </div>
    `;

    body.querySelectorAll("[data-kana-char]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const found = flatCells.find((c) => c.k === btn.dataset.kanaChar);
        if (found) {
          state.selectedKana = found;
          speakJapanese(found.k, btn);
          renderKanaChartBody(body, rows);
        }
      });
    });
    const btnSpotWrite = document.getElementById("btnChartToWriter");
    if (btnSpotWrite && cur) {
      btnSpotWrite.addEventListener("click", () => {
        state.writerScript = state.kanaTab === "katakana" ? "kata" : "hira";
        state.writerChar = cur.k;
        openKana("tulis");
      });
    }
    document.getElementById("btnStartKanaFromChart").addEventListener("click", () => {
      state.kanaQuizSet = state.kanaTab === "hiragana" ? "hiragana" : "katakana";
      openKana("kuis");
    });
  }

  function renderKanaRulesBody(body) {
    body.innerHTML = `
      <div class="grammar-stack" style="margin-top: 20px;">
        ${KANA_DATA.specialRules.map((sec) => `
          <article class="grammar-card">
            <h2 class="grammar-title">${esc(sec.title)}</h2>
            <p class="grammar-explain">${esc(sec.desc)}</p>
            <div class="table-wrap">
              <table class="vocab-table">
                <thead><tr><th>Deret Huruf</th><th>Bacaan Romaji</th><th>Contoh Kata Wajib</th><th>Audio</th></tr></thead>
                <tbody>
                  ${sec.rows.map((r) => `
                    <tr>
                      <td class="jp">${esc(r.k)}</td>
                      <td><span class="romaji">${esc(r.r)}</span></td>
                      <td>${esc(r.ex)}</td>
                      <td>${ttsBtnHtml(r.ex)}</td>
                    </tr>
                  `).join("")}
                </tbody>
              </table>
            </div>
            <div class="trap-note">${esc(sec.note)}</div>
          </article>
        `).join("")}
      </div>
    `;
  }

  function renderKanaLookalikeBody(body) {
    body.innerHTML = `
      <div class="cheatsheet-takeaway" style="margin-top: 20px;">
        💡 Trik Anti-Ketukar: Fokus pada <strong>arah tarikan titik/garis</strong> dan ada-tidaknya <strong>simpul melingkar di ujung</strong>. Klik kata contoh untuk mendengar pelafalannya!
      </div>
      <div class="lookalike-grid">
        ${KANA_DATA.lookalikes.map((item) => `
          <article class="lookalike-card">
            <div class="lookalike-top">
              <span class="lookalike-pair-big">${esc(item.pair)}</span>
              <span class="lookalike-names">${esc(item.names)}</span>
            </div>
            <div class="lookalike-examples">
              <button type="button" class="lookalike-ex-pill" data-speak="${esc(cleanJpSpeech(item.wordA))}">
                🔊 <span class="jp" style="font-size:13.5px;">${esc(item.wordA)}</span>
              </button>
              <button type="button" class="lookalike-ex-pill" data-speak="${esc(cleanJpSpeech(item.wordB))}">
                🔊 <span class="jp" style="font-size:13.5px;">${esc(item.wordB)}</span>
              </button>
            </div>
            <p class="lookalike-tip">${esc(item.tip)}</p>
          </article>
        `).join("")}
      </div>
      <div class="study-footer-cta">
        <div>
          <h3>Tes ketajaman mata membaca Huruf Kembar!</h3>
          <p style="font-size: 14px; color: var(--color-ink-muted); margin-top: 4px;">
            10 soal khusus membedakan シ vs ツ, ソ vs ン, ぬ vs め, わ vs れ vs ね, る vs ろ.
          </p>
        </div>
        <button type="button" class="btn-primary" id="btnStartKembarQuiz">
          Latihan 10 Soal Huruf Kembar →
        </button>
      </div>
    `;
    document.getElementById("btnStartKembarQuiz").addEventListener("click", () => {
      state.kanaQuizSet = "kembar";
      openKana("kuis");
    });
  }

  function prepareTownDeck(districts, mode, overridePool) {
    const custom = buildCustomTownPool(districts || [], state.townSelectedPosIds, state.townSelectedChars);
    const basePool = Array.isArray(overridePool) && overridePool.length > 0 ? overridePool : custom.pool;
    const effectiveLoop = state.townGoal === "test" ? 1 : sanitizeLoopTarget(state.townLoopTarget);
    state.townDeck = buildLoopedDeck(basePool, effectiveLoop);
    state.townIdx = 0;
    state.townInput = "";
    state.townAnswered = false;
    state.townOk = false;
    state.townCorrect = 0;
    state.townTotalAnswered = 0;
    state.townStreak = 0;
    state.townFinishedManually = false;
    state.townPicked = null;
    state.townRetryMap = {};
    state.townWrongItems = [];
    state.townLastRetryMsg = "";
    state.townGraduatedCount = 0;
    if (mode) state.townMode = mode;
    state.townMcqOpts = [];
  }

  function renderKanaTownBody(body) {
    const data = state.lazyKanaTown;
    if (!data) {
      fetchLazyAsset("lazyKanaTown", "./data/kana-town-reading.json", () => {
        if (state.kanaTab === "town") renderKanaView();
      });
      body.innerHTML = `<section class="grammar-card" style="margin-top:16px;"><p>${esc(state.lazyErrorMsg || "⏳ Memuat 32 Baris Gojuuon Kana Town...")}</p></section>`;
      return;
    }

    const prof = activeProfile();
    ensureExtendedProfileFields(prof);
    const districts = Array.isArray(data.districts) ? data.districts : [];
    const TOWN_CATEGORIES = [
      { id: "hiragana", tab: "あ Hiragana Murni", heading: "あ Hiragana Murni (10 Baris)" },
      { id: "katakana", tab: "ア Katakana Murni", heading: "ア Katakana Murni (10 Baris)" },
      { id: "dakuten_hira", tab: "が Dakuten Hira", heading: "が Dakuten & Handakuten Hiragana (5 Baris)" },
      { id: "dakuten_kata", tab: "ガ Dakuten Kata", heading: "ガ Dakuten & Handakuten Katakana (5 Baris)" },
      { id: "yoon", tab: "ゃ Yoon", heading: "ゃ Yoon / Bunyi Gabung" },
      { id: "lookalike", tab: "👀 Kembar", heading: "👀 Huruf Kembar, Sokuon & Chouon" }
    ];
    const groups = [
      ["all", `Semua (${districts.length})`],
      ...TOWN_CATEGORIES.map((c) => [c.id, `${c.tab} (${districts.filter((d) => d.group === c.id).length})`])
    ];
    const validIds = new Set(districts.map((d) => d.id));
    state.townSelectedPosIds = (Array.isArray(state.townSelectedPosIds) ? state.townSelectedPosIds : []).filter((id) => validIds.has(id));
    if (state.townSelectedPosIds.length === 0) {
      state.townSelectedPosIds = [districts[0] ? districts[0].id : "hira-1"];
    }
    const customInfo = buildCustomTownPool(districts, state.townSelectedPosIds, state.townSelectedChars);
    const savedPos = prof.kanaProgress.townPos || {};
    const selPosSet = new Set(state.townSelectedPosIds);
    const selCharSet = new Set(state.townSelectedChars || []);
    const activeLoopVal = sanitizeLoopTarget(state.townLoopTarget);

    // ===== LAYAR PENGATURAN (ANTI-CLUE: BELUM MENAMPILKAN SOAL) =====
    if (!state.townActive) {
      const catsToRender = state.townGroup === "all"
        ? TOWN_CATEGORIES
        : TOWN_CATEGORIES.filter((c) => c.id === state.townGroup);
      const goalLabel = state.townGoal === "test" ? "Tes" : "Hafalan";

      const renderDistrictCard = (d) => {
        const st = savedPos[d.id];
        const done = st && st.bestPct >= 80;
        const isPicked = selPosSet.has(d.id);
        return `
          <button type="button" class="town-card ${isPicked ? "is-active" : ""} ${done ? "is-done" : ""}" data-tpos="${esc(d.id)}">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; width:100%;">
              <strong>${isPicked ? "✓ " : ""}${esc(d.title)}</strong>
              ${st ? `<span class="zone-pill ${done ? "zone-green" : "zone-amber"}">${st.bestPct}%</span>` : `<span class="zone-pill zone-neutral">${d.items.length}</span>`}
            </div>
            <span style="font-size:12px; color:var(--color-ink-muted);">${esc(d.subtitle)}</span>
            <span class="jp" style="font-size:13px;">${esc(d.items.slice(0, 6).map((x) => x.k).join(" · "))}</span>
          </button>
        `;
      };

      body.innerHTML = `
        <div class="kotoba-filter-row" style="margin-top:16px;">
          <div class="kotoba-setting-pills">
            ${groups.map(([gKey, gLabel]) => `
              <button type="button" class="filter-chip ${state.townGroup === gKey ? "is-active" : ""}" data-tgroup="${gKey}">${esc(gLabel)}</button>
            `).join("")}
          </div>
          <div class="kotoba-setting-pills">
            ${[["kana2rom","Kana → Romaji"],["rom2kana","Romaji → Kana"],["pair","あ ↔ ア"],["audio","🔊 Audio → Kana"]].map(([mKey, mLbl]) => `
              <button type="button" class="filter-chip ${state.townMode === mKey ? "is-active" : ""}" data-tmode="${mKey}">${esc(mLbl)}</button>
            `).join("")}
          </div>
        </div>

        <div class="town-start-bar">
          <div>
            <strong>🎯 Siap Mulai: ${customInfo.selectedDistricts.length} Baris · ${customInfo.pool.length} Huruf Aktif</strong>
            <div style="font-size:12.5px; color:var(--color-ink-muted);">Saat tes dimulai, seluruh tab papan huruf &amp; daftar baris disembunyikan agar bebas clue.</div>
          </div>
          <button type="button" class="btn-primary" id="btnTownStart" ${customInfo.pool.length ? "" : "disabled"}>▶️ Mulai ${esc(goalLabel)} (${customInfo.pool.length} Huruf)</button>
        </div>

        <div class="town-custom-panel">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
            <strong style="font-size:13.5px;">Pilih Cepat Kategori / Baris</strong>
            <div class="kotoba-setting-pills">
              <button type="button" class="pill-btn" id="btnTownPickAllPos">Pilih Semua</button>
              <button type="button" class="pill-btn" id="btnTownPickHiraPos">Semua Hira Murni</button>
              <button type="button" class="pill-btn" id="btnTownPickKataPos">Semua Kata Murni</button>
              <button type="button" class="pill-btn" id="btnTownPickDakHiraPos">Dakuten Hira</button>
              <button type="button" class="pill-btn" id="btnTownPickDakKataPos">Dakuten Kata</button>
              <button type="button" class="pill-btn" id="btnTownResetPos1">Reset (A–O)</button>
            </div>
          </div>
          <div class="loop-bar">
            <button type="button" class="filter-chip ${state.townGoal === "loop" ? "is-active" : ""}" data-tgoal="loop">🔁 Mode Hafalan (Loop)</button>
            <button type="button" class="filter-chip ${state.townGoal === "test" ? "is-active" : ""}" data-tgoal="test">📝 Mode Testing (Ujian 1×)</button>
            ${state.townGoal === "loop" ? `
              <button type="button" class="filter-chip ${state.townRetryWrong ? "chip-amber is-active" : ""}" id="btnTownRetryToggle" title="Huruf yang salah akan diulang sampai 2× benar beruntun">
                🔁 Ulangi Salah (2× Benar): ${state.townRetryWrong ? "ON" : "OFF"}
              </button>
              <span style="font-size:12.5px; color:var(--color-ink-muted); margin-left:6px;">Loop:</span>
              ${[[1,"1×"],[2,"2×"],[3,"3×"],[5,"5×"],[0,"♾️ Infinite"]].map(([lv, lbl]) => `
                <button type="button" class="filter-chip ${activeLoopVal === lv ? "is-active" : ""}" data-tloop="${lv}">${esc(lbl)}</button>
              `).join("")}
              <input type="number" min="1" max="20" id="townLoopInput" class="loop-input" value="${activeLoopVal > 0 ? activeLoopVal : ""}" placeholder="N×" title="Atur jumlah putaran bebas (1–20)" />
            ` : `<span class="zone-pill zone-amber">Setiap huruf diuji tepat 1× tanpa pengulangan</span>`}
          </div>
          <div class="loop-bar" style="margin-top:6px;">
            <span style="font-size:12.5px; font-weight:700;">Format Jawab:</span>
            ${[["mcq","🔤 ABCD"],["input","⌨️ Isian Murni"],["mix","🔀 Campur"]].map(([fk, fl]) => `
              <button type="button" class="filter-chip ${state.townAnswerFormat === fk ? "is-active" : ""}" data-tformat="${fk}">${esc(fl)}</button>
            `).join("")}
            <span class="zone-pill zone-green">🎯 Opsi ketat dari ${customInfo.pool.length} huruf terpilih</span>
            ${customInfo.pool.length === 1 ? `<span class="zone-pill zone-amber">1 huruf → otomatis Isian Murni</span>` : ""}
          </div>
          <div>
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px; margin-bottom:6px;">
              <span style="font-size:12.5px; color:var(--color-ink-muted);">Pilih huruf satu per satu (${selCharSet.size > 0 ? `${selCharSet.size} dipilih` : "Semua huruf dari baris tercentang"}):</span>
              <div style="display:flex; gap:6px;">
                <button type="button" class="pill-btn" id="btnTownAllChars">Centang Semua</button>
                <button type="button" class="pill-btn" id="btnTownClearChars">Semua (Default)</button>
              </div>
            </div>
            <div class="town-char-chips">
              ${customInfo.allPosItems.map((it) => `
                <button type="button" class="town-char-chip ${selCharSet.has(it.k) ? "is-picked" : ""}" data-tchar="${esc(it.k)}">${esc(it.k)}</button>
              `).join("")}
            </div>
          </div>
        </div>

        ${catsToRender.map((cat) => {
          const itemsInCat = districts.filter((d) => d.group === cat.id);
          if (!itemsInCat.length) return "";
          return `
            <section class="town-cat-section">
              <h2 class="town-cat-heading">${esc(cat.heading)}</h2>
              <div class="town-grid">${itemsInCat.map(renderDistrictCard).join("")}</div>
            </section>
          `;
        }).join("")}
      `;

      body.querySelectorAll("[data-tgroup]").forEach((btn) => btn.addEventListener("click", () => {
        state.townGroup = btn.dataset.tgroup;
        renderKanaView();
      }));
      body.querySelectorAll("[data-tmode]").forEach((btn) => btn.addEventListener("click", () => {
        state.townMode = btn.dataset.tmode;
        renderKanaView();
      }));
      body.querySelectorAll("[data-tgoal]").forEach((btn) => btn.addEventListener("click", () => {
        state.townGoal = btn.dataset.tgoal;
        renderKanaView();
      }));
      body.querySelectorAll("[data-tloop]").forEach((btn) => btn.addEventListener("click", () => {
        state.townLoopTarget = sanitizeLoopTarget(btn.dataset.tloop);
        renderKanaView();
      }));
      const loopInp = document.getElementById("townLoopInput");
      if (loopInp) loopInp.addEventListener("change", () => {
        state.townLoopTarget = sanitizeLoopTarget(loopInp.value);
        renderKanaView();
      });
      body.querySelectorAll("[data-tpos]").forEach((btn) => btn.addEventListener("click", () => {
        const id = btn.dataset.tpos;
        const curSet = new Set(state.townSelectedPosIds);
        if (curSet.has(id)) {
          if (curSet.size > 1) curSet.delete(id);
        } else {
          curSet.add(id);
        }
        state.townSelectedPosIds = [...curSet];
        state.townSelectedChars = [];
        renderKanaView();
      }));
      body.querySelectorAll("[data-tchar]").forEach((btn) => btn.addEventListener("click", () => {
        const ch = btn.dataset.tchar;
        const set = new Set(state.townSelectedChars);
        if (set.has(ch)) set.delete(ch);
        else set.add(ch);
        state.townSelectedChars = [...set];
        renderKanaView();
      }));
      document.getElementById("btnTownPickAllPos").addEventListener("click", () => {
        state.townSelectedPosIds = districts.map((d) => d.id);
        state.townSelectedChars = [];
        renderKanaView();
      });
      document.getElementById("btnTownPickHiraPos").addEventListener("click", () => {
        state.townSelectedPosIds = districts.filter((d) => d.group === "hiragana").map((d) => d.id);
        state.townSelectedChars = [];
        renderKanaView();
      });
      document.getElementById("btnTownPickKataPos").addEventListener("click", () => {
        state.townSelectedPosIds = districts.filter((d) => d.group === "katakana").map((d) => d.id);
        state.townSelectedChars = [];
        renderKanaView();
      });
      document.getElementById("btnTownPickDakHiraPos").addEventListener("click", () => {
        state.townSelectedPosIds = districts.filter((d) => d.group === "dakuten_hira").map((d) => d.id);
        state.townSelectedChars = [];
        renderKanaView();
      });
      document.getElementById("btnTownPickDakKataPos").addEventListener("click", () => {
        state.townSelectedPosIds = districts.filter((d) => d.group === "dakuten_kata").map((d) => d.id);
        state.townSelectedChars = [];
        renderKanaView();
      });
      document.getElementById("btnTownResetPos1").addEventListener("click", () => {
        state.townSelectedPosIds = [districts[0] ? districts[0].id : "hira-1"];
        state.townSelectedChars = [];
        renderKanaView();
      });
      document.getElementById("btnTownAllChars").addEventListener("click", () => {
        state.townSelectedChars = customInfo.allPosItems.map((it) => it.k);
        renderKanaView();
      });
      document.getElementById("btnTownClearChars").addEventListener("click", () => {
        state.townSelectedChars = [];
        renderKanaView();
      });
      body.querySelectorAll("[data-tformat]").forEach((btn) => btn.addEventListener("click", () => {
        state.townAnswerFormat = btn.dataset.tformat;
        state.townMcqOpts = [];
        state.townInput = "";
        renderKanaView();
      }));
      const btnTownRetryTog = document.getElementById("btnTownRetryToggle");
      if (btnTownRetryTog) btnTownRetryTog.addEventListener("click", () => {
        state.townRetryWrong = !state.townRetryWrong;
        renderKanaView();
      });
      const btnStart = document.getElementById("btnTownStart");
      if (btnStart) btnStart.addEventListener("click", () => {
        if (!customInfo.pool.length) return;
        prepareTownDeck(districts);
        state.townActive = true;
        renderKanaView();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
      return;
    }

    // ===== LAYAR TES FOKUS STERIL (0% CLUE) =====
    if (!state.townDeck.length && customInfo.pool.length) {
      prepareTownDeck(districts);
    }
    const isInf = state.townGoal === "loop" && sanitizeLoopTarget(state.townLoopTarget) === 0;
    const totalDeck = state.townDeck.length;
    const isFinished = state.townFinishedManually || (!isInf && totalDeck > 0 && state.townIdx >= totalDeck);
    const curItem = !isFinished && totalDeck > 0 ? state.townDeck[state.townIdx] : null;
    const activeDist = (curItem && districts.find((d) => d.id === curItem._distId)) || customInfo.selectedDistricts[0] || districts[0];
    const qObj = curItem
      ? buildKanaTownQuestion(activeDist, curItem, state.townMode, districts, {
          selectedPool: customInfo.pool,
          answerFormat: state.townAnswerFormat,
          itemIdx: state.townIdx
        })
      : null;
    if (qObj && qObj.showMcq && (!state.townMcqOpts.length || !state.townMcqOpts.includes(qObj.answerVal))) {
      state.townMcqOpts = qObj.options;
    }
    const pctDone = state.townTotalAnswered > 0 ? Math.round((state.townCorrect / state.townTotalAnswered) * 100) : 0;

    const handleBackToSetup = () => {
      if (!isFinished && state.townTotalAnswered > 0) {
        if (!window.confirm("Yakin kembali ke pengaturan? Progres sesi ini belum disimpan.")) return;
      }
      stopKaiwaPlayback();
      state.townActive = false;
      renderKanaView();
      window.scrollTo({ top: 0, behavior: "smooth" });
    };

    body.innerHTML = `
      <div class="kana-focus-bar">
        <button type="button" class="pill-btn" id="btnTownBackSetup">← Kembali ke Pengaturan</button>
        <strong class="kana-focus-title">🏘️ Sesi ${state.townGoal === "test" ? "Testing" : "Hafalan"} Kana · ${customInfo.selectedDistricts.length} Baris · ${customInfo.pool.length} Huruf</strong>
        <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
          <span class="zone-pill zone-neutral">${isInf ? `Dijawab: ${state.townTotalAnswered} · 🔥 ${state.townStreak}` : `${Math.min(state.townIdx + (isFinished ? 0 : 1), totalDeck)} / ${totalDeck} · Benar: ${state.townCorrect}`}</span>
          ${isInf && !isFinished && state.townTotalAnswered > 0 ? `<button type="button" class="pill-btn" id="btnTownFinishInf">🏁 Selesai &amp; Simpan</button>` : ""}
        </div>
      </div>

      <section class="grammar-card" style="margin-top:12px;">
        ${isFinished ? `
          <div style="text-align:center; padding:18px 10px;">
            <div style="font-size:42px; font-weight:800; color:var(--color-accent);">${pctDone}%</div>
            <p style="margin:8px 0 6px;">Selesai! <strong>${state.townCorrect}/${state.townTotalAnswered}</strong> jawaban tepat (${state.townGoal === "loop" ? "Mode Hafalan Loop" : "Mode Testing Resmi"})${state.townGraduatedCount > 0 ? ` · <strong>${state.townGraduatedCount}</strong> huruf yang sempat salah berhasil matang!` : ""}.</p>
            <p style="margin:0 0 16px; font-size:13px; color:var(--color-ink-muted);">Baris yang diuji: <strong>${esc(customInfo.selectedDistricts.map((d) => d.title).join(" · "))}</strong></p>
            <div style="display:flex; justify-content:center; gap:10px; flex-wrap:wrap;">
              ${state.townWrongItems.length > 0 ? `<button type="button" class="btn-primary" id="btnTownRetryWrong">🔁 Latih Ulang ${state.townWrongItems.length} Huruf Salah</button>` : ""}
              <button type="button" class="btn-secondary" id="btnTownRestart">↻ Ulangi Sesi Ini</button>
              <button type="button" class="btn-secondary" id="btnTownNextPos">Baris Berikutnya →</button>
              <button type="button" class="pill-btn" id="btnTownBackSetupDone">← Kembali ke Pengaturan</button>
            </div>
          </div>
        ` : qObj ? `
          <div style="text-align:center; padding:14px 10px; background:var(--color-paper); border-radius:14px; border:1px solid var(--color-border);">
            ${curItem._retryConfirm ? `<div class="zone-pill zone-green" style="margin-bottom:6px;">🔁 Konfirmasi Matang (2/2 Benar Beruntun)</div>` : curItem._requeued ? `<div class="zone-pill zone-amber" style="margin-bottom:6px;">🔁 Ulangi Yang Salah (Wajib 2× Benar)</div>` : curItem._loopRound && activeLoopVal > 1 ? `<div class="zone-pill zone-neutral" style="margin-bottom:6px;">Putaran ke-${curItem._loopRound}/${activeLoopVal}</div>` : ""}
            <div class="${qObj.effectiveMode === "rom2kana" ? "romaji" : "jp"}" style="font-size:58px; font-weight:800; line-height:1.15;">${esc(qObj.promptMain)}</div>
            ${qObj.effectiveMode === "audio" || state.townAnswered ? `<div style="margin-top:10px;"><button type="button" class="pill-btn" data-speak="${esc(qObj.speakText)}">🔊 Putar Audio Huruf</button></div>` : ""}
          </div>

          ${qObj.showInput ? `
            <form id="townRomajiForm" style="display:flex; gap:8px; margin-top:12px; flex-wrap:wrap;">
              <input type="text" id="townRomajiInput" class="search-input" style="flex:1; min-width:180px;" placeholder="${esc(qObj.inputPlaceholder || "Ketik jawaban...")}" value="${esc(state.townInput)}" ${state.townAnswered ? "disabled" : ""} autocomplete="off" />
              <button type="submit" class="btn-primary" ${state.townAnswered ? "disabled" : ""}>Cek Jawaban</button>
            </form>
          ` : `
            <div class="quiz-options" style="margin-top:12px; display:grid; grid-template-columns:repeat(auto-fit, minmax(150px, 1fr)); gap:8px;">
              ${state.townMcqOpts.map((opt) => {
                const isSel = state.townPicked === opt;
                const isRight = state.townAnswered && (opt === qObj.answerVal || (qObj.effectiveMode === "kana2rom" && isKanaTownRomajiMatch(opt, qObj.answerVal, qObj.altAnswers)));
                const cls = state.townAnswered ? (isRight ? "is-correct" : isSel ? "is-wrong" : "") : "";
                return `<button type="button" class="quiz-option ${cls}" data-townopt="${esc(opt)}" ${state.townAnswered ? "disabled" : ""}><span class="jp" style="font-size:20px;">${esc(opt)}</span></button>`;
              }).join("")}
            </div>
          `}

          ${state.townAnswered ? `
            <div class="trap-note" style="margin-top:12px; border-left:4px solid ${state.townOk ? "#16a34a" : "#dc2626"};">
              <strong>${state.townOk ? "✓ Tepat!" : "✕ Belum tepat."}</strong>
              Jawaban: <strong class="jp">${esc(curItem.k)}</strong> = <span class="romaji">${esc(curItem.r)}</span>
              ${curItem.altR && curItem.altR.length ? `(atau ${esc(curItem.altR.join(", "))})` : ""}
              ${curItem.pair ? ` · Pasangan: <span class="jp">${esc(curItem.pair)}</span>` : ""}
              ${curItem.example ? ` · Contoh: <span class="jp">${esc(curItem.example)}</span> (${esc(curItem.arti || "")})` : ""}
              ${state.townLastRetryMsg ? `<div style="margin-top:6px; font-size:12.5px; font-weight:700;">${esc(state.townLastRetryMsg)}</div>` : ""}
              <div style="margin-top:10px;">
                <button type="button" class="btn-primary" id="btnTownNextCard">Lanjut Soal Berikutnya →</button>
              </div>
            </div>
          ` : ""}
        ` : `<p>Tidak ada huruf dalam sesi ini.</p>`}
      </section>
    `;

    const finishTownSession = () => {
      const answeredTotal = Math.max(1, state.townTotalAnswered);
      const pct = Math.round((state.townCorrect / answeredTotal) * 100);
      if (customInfo.selectedDistricts.length === 1 && !state.townSelectedChars.length) {
        const onlyId = customInfo.selectedDistricts[0].id;
        const prev = prof.kanaProgress.townPos[onlyId];
        prof.kanaProgress.townPos[onlyId] = {
          attempts: (prev && prev.attempts ? prev.attempts : 0) + 1,
          bestPct: prev ? Math.max(prev.bestPct || 0, pct) : pct,
          lastPct: pct
        };
      }
      recordProfileHistory(prof, {
        kind: "kana",
        scope: customInfo.selectedDistricts.length === 1 ? `town-${customInfo.selectedDistricts[0].id}` : "town-custom",
        label: `Kana Town (${state.townGoal === "test" ? "Testing" : "Loop"}): ${customInfo.selectedDistricts.length} Baris`,
        correct: state.townCorrect,
        total: state.townTotalAnswered
      });
      persistProfiles();
    };

    const submitTownAnswer = (okVal, pickedLabel) => {
      if (state.townAnswered || !qObj) return;
      state.townAnswered = true;
      state.townOk = !!okVal;
      state.townPicked = pickedLabel;
      state.townTotalAnswered += 1;
      state.townLastRetryMsg = "";
      if (state.townOk) {
        state.townCorrect += 1;
        state.townStreak += 1;
      } else {
        state.townStreak = 0;
        if (curItem && !state.townWrongItems.some((w) => w.k === curItem.k)) {
          state.townWrongItems.push({ ...curItem, _requeued: false, _retryConfirm: false });
        }
      }
      if (state.townGoal === "loop" && state.townRetryWrong && curItem) {
        const retryRes = evaluateMasteryRetry(state.townRetryMap, curItem.k, state.townOk, { needClean: 2, maxRequeues: 5 });
        if (retryRes.shouldRequeue) {
          queueRequeueItem(state.townDeck, state.townIdx, { ...curItem, _retryConfirm: retryRes.stage === "confirm_retry" }, retryRes.gap);
          state.townLastRetryMsg = retryRes.stage === "wrong_retry"
            ? "🔁 Huruf ini akan muncul lagi sampai 2× benar beruntun biar matang!"
            : `✓ Lolos ${retryRes.cleanCount}/${retryRes.needClean} — muncul 1× lagi untuk konfirmasi matang!`;
        } else if (retryRes.stage === "graduated") {
          state.townGraduatedCount += 1;
          state.townLastRetryMsg = "🌟 Matang! Berhasil 2× benar beruntun.";
        }
      }
      if (!isInf && state.townIdx + 1 >= state.townDeck.length) finishTownSession();
      renderKanaView();
    };

    const btnBack = document.getElementById("btnTownBackSetup");
    if (btnBack) btnBack.addEventListener("click", handleBackToSetup);
    const btnBackDone = document.getElementById("btnTownBackSetupDone");
    if (btnBackDone) btnBackDone.addEventListener("click", handleBackToSetup);

    const romForm = document.getElementById("townRomajiForm");
    if (romForm && qObj) {
      romForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const inp = document.getElementById("townRomajiInput");
        const val = inp ? inp.value : "";
        state.townInput = val;
        submitTownAnswer(isKanaTownInputMatch(val, curItem, qObj.effectiveMode), val);
      });
    }
    body.querySelectorAll("[data-townopt]").forEach((btn) => btn.addEventListener("click", () => {
      if (!qObj) return;
      const val = btn.dataset.townopt;
      const ok = qObj.effectiveMode === "kana2rom"
        ? isKanaTownRomajiMatch(val, qObj.answerVal, qObj.altAnswers)
        : val === qObj.answerVal;
      submitTownAnswer(ok, val);
    }));
    const btnNext = document.getElementById("btnTownNextCard");
    if (btnNext) btnNext.addEventListener("click", () => {
      state.townIdx += 1;
      if (isInf && state.townIdx >= state.townDeck.length) {
        state.townDeck.push(...shuffleCopy(customInfo.pool));
      }
      state.townAnswered = false;
      state.townOk = false;
      state.townInput = "";
      state.townPicked = null;
      state.townLastRetryMsg = "";
      state.townMcqOpts = [];
      renderKanaView();
    });
    const btnTownRetryWrong = document.getElementById("btnTownRetryWrong");
    if (btnTownRetryWrong) btnTownRetryWrong.addEventListener("click", () => {
      const retryPool = state.townWrongItems.slice();
      if (!retryPool.length) return;
      state.townGoal = "loop";
      state.townRetryWrong = true;
      prepareTownDeck(districts, null, retryPool);
      renderKanaView();
    });
    const btnFinInf = document.getElementById("btnTownFinishInf");
    if (btnFinInf) btnFinInf.addEventListener("click", () => {
      finishTownSession();
      state.townFinishedManually = true;
      renderKanaView();
    });
    const btnRestart = document.getElementById("btnTownRestart");
    if (btnRestart) btnRestart.addEventListener("click", () => {
      prepareTownDeck(districts);
      renderKanaView();
    });
    const btnNextPos = document.getElementById("btnTownNextPos");
    if (btnNextPos && activeDist) btnNextPos.addEventListener("click", () => {
      const idx = districts.findIndex((d) => d.id === activeDist.id);
      const nxt = districts[(idx + 1) % districts.length];
      if (nxt) {
        state.townSelectedPosIds = [nxt.id];
        state.townSelectedChars = [];
        state.townGroup = "all";
        prepareTownDeck(districts);
        renderKanaView();
      }
    });
  }

  function mountDesktopStrokeWriter({ stageId, statusId, char, charData, outline, kind, leniency, hintAfter, silentMode, onProgressSaved }) {
    const stageEl = document.getElementById(stageId);
    const statusEl = document.getElementById(statusId);
    const setStatus = (txt) => { if (statusEl) statusEl.textContent = txt; };
    if (!stageEl || !charData) {
      setStatus("Data goresan huruf tidak tersedia.");
      return null;
    }
    const writer = createStrokeWriterSession(stageEl, char, charData, {
      size: 260,
      showOutline: outline,
      drawingWidth: 18,
      leniency: Number(leniency) || 1.3,
      showHintAfterMisses: Number(hintAfter) || 3
    });
    state.writerActiveInstance = writer;
    if (!writer) {
      setStatus("Engine koreksi goresan sedang disiapkan...");
      return null;
    }
    const startQuiz = () => {
      setStatus(silentMode
        ? `⚡ Tulis huruf dari ingatan (${charData.strokes.length} goresan · 3× salah baru petunjuk).`
        : `✍️ Tulis "${char}" pada kotak di atas sesuai urutan goresan (${charData.strokes.length} goresan).`);
      writer.quiz({
        onMistake: (sd) => {
          const miss = sd.totalMistakes || 1;
          setStatus(`⚠️ Goresan ke-${(sd.strokeNum || 0) + 1} belum tepat (${miss} salah · petunjuk otomatis muncul setelah 3× meleset).`);
        },
        onCorrectStroke: (sd) => {
          const total = (sd.strokeNum || 0) + (sd.strokesRemaining || 0) + 1;
          setStatus(`✓ Goresan ${sd.strokeNum + 1}/${total} tepat! Lanjutkan...`);
        },
        onComplete: (summary) => {
          const mistakes = summary && typeof summary.totalMistakes === "number" ? summary.totalMistakes : 0;
          const prof = activeProfile();
          const res = recordKanaWriteProgress(prof, kind, char, mistakes);
          recordProfileHistory(prof, {
            kind: "kana",
            scope: `tulis-${kind}-${char}`,
            label: `${silentMode ? "Kuis Tulis" : "Tulis"} ${kind === "kanji" ? "Kanji" : "Kana"}: ${char}`,
            correct: mistakes <= (silentMode ? 3 : 1) ? 1 : 0,
            total: 1,
            pct: Math.max(0, 100 - mistakes * 20)
          });
          persistProfiles();
          setStatus(res && res.mastered
            ? `🎉 Mantap! "${char}" selesai (${mistakes} salah) & ditandai Dikuasai!`
            : `✓ Selesai menulis "${char}" (${mistakes} salah).`);
          if (typeof onProgressSaved === "function") onProgressSaved(res, mistakes);
        }
      });
    };
    return { writer, startQuiz, setStatus };
  }

  function prepareWriterQuizDeck(chars) {
    const picked = new Set(state.writerSelectedChars || []);
    const pool = picked.size > 0 ? chars.filter((c) => picked.has(c.k)) : chars;
    const base = pool.length ? pool : chars;
    const effectiveLoop = state.writerGoal === "test" ? 1 : sanitizeLoopTarget(state.writerLoopTarget);
    state.writerDeck = buildLoopedDeck(base, effectiveLoop);
    state.writerIdx = 0;
    state.writerAnswered = false;
    state.writerLastMistakes = 0;
    state.writerCorrectCount = 0;
    state.writerTotalDone = 0;
    state.writerStreak = 0;
    state.writerFinished = false;
  }

  function renderKanaWriterBody(body) {
    const strokes = state.lazyKanaStrokes;
    const hasEngine = typeof window !== "undefined" && !!window.HanziWriter;
    if (!strokes || !hasEngine) {
      if (!hasEngine) {
        loadVendorScriptOnce(`./vendor/hanzi-writer.min.js?v=${ASSET_VERSION || "20261205-v43"}`, "HanziWriter")
          .then(() => { if (state.kanaTab === "tulis" && state.lazyKanaStrokes) renderKanaView(); })
          .catch((err) => { state.lazyErrorMsg = err && err.message ? err.message : "Gagal memuat hanzi-writer"; renderKanaView(); });
      }
      if (!strokes) {
        fetchLazyAsset("lazyKanaStrokes", "./data/kana-strokes.json", () => {
          if (state.kanaTab === "tulis" && typeof window !== "undefined" && window.HanziWriter) renderKanaView();
        });
      }
      body.innerHTML = `<section class="grammar-card" style="margin-top:16px;"><p>${esc(state.lazyErrorMsg || "⏳ Memuat engine Koreksi Tulis & dataset goresan Kana...")}</p></section>`;
      return;
    }

    const prof = activeProfile();
    ensureExtendedProfileFields(prof);
    const chars = getKanaWriterItems(state.writerScript, KANA_DATA, strokes);
    const rowGroups = getKanaRowGroups(state.writerScript, KANA_DATA, strokes);
    const pickedSet = new Set(state.writerSelectedChars || []);
    const activePool = pickedSet.size > 0 ? chars.filter((c) => pickedSet.has(c.k)) : chars;
    const masteredMap = prof.kanaProgress.writtenKana || {};
    const masteredCount = chars.filter((c) => masteredMap[c.k] && masteredMap[c.k].mastered).length;
    const isQuizMode = state.writerMode === "quiz";
    const isInf = state.writerGoal === "loop" && sanitizeLoopTarget(state.writerLoopTarget) === 0;
    const activeLoopVal = sanitizeLoopTarget(state.writerLoopTarget);

    if (isQuizMode && !state.writerDeck.length && !state.writerFinished) {
      prepareWriterQuizDeck(chars);
    }

    const quizTotal = state.writerDeck.length;
    const activeItem = isQuizMode
      ? (state.writerIdx < quizTotal ? state.writerDeck[state.writerIdx] : null)
      : (chars.find((c) => c.k === state.writerChar) || chars[0]);
    if (!isQuizMode && activeItem) state.writerChar = activeItem.k;

    // ===== SETUP KUIS TULIS (ANTI-CLUE: BELUM MENAMPILKAN KANVAS KUIS) =====
    if (isQuizMode && !state.writerQuizActive) {
      body.innerHTML = `
        <div class="kotoba-filter-row" style="margin-top:16px;">
          <div class="kotoba-setting-pills">
            ${[["hira","あ Hiragana (46)"],["kata","ア Katakana (46)"],["dakuten","が/パ Dakuten"]].map(([k, lbl]) => `
              <button type="button" class="filter-chip ${state.writerScript === k ? "is-active" : ""}" data-wscript="${k}">${esc(lbl)}</button>
            `).join("")}
          </div>
          <div class="kotoba-setting-pills">
            <button type="button" class="filter-chip" data-wmode="practice">✍️ Latihan (Panduan)</button>
            <button type="button" class="filter-chip is-active" data-wmode="quiz">⚡ Kuis Tulis (Tanpa Contekan)</button>
            <button type="button" class="pill-btn" id="btnWriterLeniency">${state.writerLeniency >= 1.2 ? "🎯 Toleran Mirip (1.3)" : "📏 Ketat (1.0)"}</button>
            <span class="zone-pill zone-green">Dikuasai: ${masteredCount}/${chars.length}</span>
          </div>
        </div>

        <div class="town-start-bar">
          <div>
            <strong>🎯 Siap Kuis Tulis: ${activePool.length} Huruf Aktif</strong>
            <div style="font-size:12.5px; color:var(--color-ink-muted);">Saat kuis dimulai, seluruh tab papan huruf &amp; daftar huruf disembunyikan total agar bebas clue.</div>
          </div>
          <button type="button" class="btn-primary" id="btnWriterStartQuiz" ${activePool.length ? "" : "disabled"}>▶️ Mulai Kuis Tulis (${activePool.length} Huruf)</button>
        </div>

        <div class="town-custom-panel">
          <div class="loop-bar">
            <button type="button" class="filter-chip ${state.writerGoal === "loop" ? "is-active" : ""}" data-wgoal="loop">🔁 Hafalan (Loop)</button>
            <button type="button" class="filter-chip ${state.writerGoal === "test" ? "is-active" : ""}" data-wgoal="test">📝 Testing (1× Ujian)</button>
            ${state.writerGoal === "loop" ? `
              <span style="font-size:12.5px; color:var(--color-ink-muted); margin-left:4px;">Loop:</span>
              ${[[1,"1×"],[2,"2×"],[3,"3×"],[5,"5×"],[0,"♾️ Infinite"]].map(([lv, lbl]) => `
                <button type="button" class="filter-chip ${activeLoopVal === lv ? "is-active" : ""}" data-wloop="${lv}">${esc(lbl)}</button>
              `).join("")}
              <input type="number" min="1" max="20" id="writerLoopInput" class="loop-input" value="${activeLoopVal > 0 ? activeLoopVal : ""}" placeholder="N×" />
            ` : ""}
            <span class="zone-pill zone-neutral">Aktif: ${activePool.length} huruf · 3× salah baru petunjuk</span>
          </div>
          <div style="display:flex; flex-wrap:wrap; gap:6px; align-items:center;">
            <span style="font-size:12.5px; color:var(--color-ink-muted);">Blok cepat:</span>
            ${rowGroups.map((rg, ri) => `<button type="button" class="pill-btn" data-wrow="${ri}">${esc(rg.label)}</button>`).join("")}
            <button type="button" class="pill-btn" id="btnWriterPickAll">Semua</button>
            <button type="button" class="pill-btn" id="btnWriterClearPick">Reset</button>
          </div>
        </div>

        <div class="grammar-card" style="margin-top:12px;">
          <h3 class="grammar-title" style="margin-bottom:8px;">Centang Huruf Satuan untuk Kuis / Loop (${pickedSet.size > 0 ? `${pickedSet.size} dipilih` : "Semua huruf"})</h3>
          <div class="writer-char-picker">
            ${chars.map((c) => {
              const isPicked = pickedSet.has(c.k);
              const isMast = masteredMap[c.k] && masteredMap[c.k].mastered;
              return `
                <button type="button" class="writer-char-btn ${isPicked ? "is-picked" : ""} ${isMast ? "is-mastered" : ""}" data-wchar="${esc(c.k)}">
                  <div>${esc(c.k)}</div>
                  <div style="font-size:10px; font-weight:500; color:var(--color-ink-muted);">${esc(c.r)}</div>
                </button>
              `;
            }).join("")}
          </div>
        </div>
      `;

      const btnStartW = document.getElementById("btnWriterStartQuiz");
      if (btnStartW) btnStartW.addEventListener("click", () => {
        if (!activePool.length) return;
        prepareWriterQuizDeck(chars);
        state.writerQuizActive = true;
        renderKanaView();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
      const btnLenSetup = document.getElementById("btnWriterLeniency");
      if (btnLenSetup) btnLenSetup.addEventListener("click", () => {
        state.writerLeniency = state.writerLeniency >= 1.2 ? 1.0 : 1.3;
        renderKanaView();
      });
      body.querySelectorAll("[data-wscript]").forEach((btn) => btn.addEventListener("click", () => {
        state.writerScript = btn.dataset.wscript;
        state.writerSelectedChars = [];
        const list = getKanaWriterItems(state.writerScript, KANA_DATA, strokes);
        if (list[0]) state.writerChar = list[0].k;
        renderKanaView();
      }));
      body.querySelectorAll("[data-wmode]").forEach((btn) => btn.addEventListener("click", () => {
        state.writerMode = btn.dataset.wmode;
        state.writerQuizActive = false;
        renderKanaView();
      }));
      body.querySelectorAll("[data-wgoal]").forEach((btn) => btn.addEventListener("click", () => {
        state.writerGoal = btn.dataset.wgoal;
        renderKanaView();
      }));
      body.querySelectorAll("[data-wloop]").forEach((btn) => btn.addEventListener("click", () => {
        state.writerLoopTarget = sanitizeLoopTarget(btn.dataset.wloop);
        renderKanaView();
      }));
      const wLoopSetup = document.getElementById("writerLoopInput");
      if (wLoopSetup) wLoopSetup.addEventListener("change", () => {
        state.writerLoopTarget = sanitizeLoopTarget(wLoopSetup.value);
        renderKanaView();
      });
      body.querySelectorAll("[data-wrow]").forEach((btn) => btn.addEventListener("click", () => {
        const grp = rowGroups[Number(btn.dataset.wrow)];
        if (!grp) return;
        const cur = new Set(state.writerSelectedChars);
        const allIn = grp.chars.every((ch) => cur.has(ch));
        grp.chars.forEach((ch) => (allIn ? cur.delete(ch) : cur.add(ch)));
        state.writerSelectedChars = [...cur];
        renderKanaView();
      }));
      document.getElementById("btnWriterPickAll").addEventListener("click", () => {
        state.writerSelectedChars = chars.map((c) => c.k);
        renderKanaView();
      });
      document.getElementById("btnWriterClearPick").addEventListener("click", () => {
        state.writerSelectedChars = [];
        renderKanaView();
      });
      body.querySelectorAll("[data-wchar]").forEach((btn) => btn.addEventListener("click", () => {
        const ch = btn.dataset.wchar;
        const cur = new Set(state.writerSelectedChars);
        if (cur.has(ch)) cur.delete(ch);
        else cur.add(ch);
        state.writerSelectedChars = [...cur];
        renderKanaView();
      }));
      return;
    }

    // ===== LAYAR TES FOKUS KUIS TULIS (0% CLUE) ATAU MODE LATIHAN PANDUAN =====
    const handleWriterBack = () => {
      if (!state.writerFinished && state.writerTotalDone > 0) {
        if (!window.confirm("Yakin kembali ke pengaturan? Progres sesi ini belum disimpan.")) return;
      }
      stopKaiwaPlayback();
      state.writerQuizActive = false;
      renderKanaView();
      window.scrollTo({ top: 0, behavior: "smooth" });
    };

    if (isQuizMode && state.writerQuizActive) {
      body.innerHTML = `
        <div class="kana-focus-bar">
          <button type="button" class="pill-btn" id="btnWriterBackSetup">← Kembali ke Pengaturan</button>
          <strong class="kana-focus-title">✍️ Kuis Tulis Kana · ${activePool.length} Huruf</strong>
          <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
            <button type="button" class="pill-btn" id="btnWriterLeniency">${state.writerLeniency >= 1.2 ? "🎯 Toleran (1.3)" : "📏 Ketat (1.0)"}</button>
            <span class="zone-pill zone-neutral">${isInf ? `Dijawab: ${state.writerTotalDone} · 🔥 ${state.writerStreak}` : `${Math.min(state.writerIdx + (state.writerFinished ? 0 : 1), quizTotal)}/${quizTotal} · Lulus: ${state.writerCorrectCount}`}</span>
          </div>
        </div>

        <div class="writer-panel" style="max-width:460px; margin:16px auto 0;">
          ${state.writerFinished ? `
            <div style="text-align:center; padding:14px 8px;">
              <div style="font-size:38px; font-weight:800; color:var(--color-accent);">${state.writerTotalDone > 0 ? Math.round((state.writerCorrectCount / state.writerTotalDone) * 100) : 0}%</div>
              <p style="margin:6px 0 14px;">Selesai Kuis Tulis! <strong>${state.writerCorrectCount}/${state.writerTotalDone}</strong> huruf lulus (≤3 salah).</p>
              <div style="display:flex; gap:8px; justify-content:center; flex-wrap:wrap;">
                <button type="button" class="btn-primary" id="btnWriterQuizReplay">↻ Mulai Kuis Tulis Lagi</button>
                <button type="button" class="pill-btn" id="btnWriterBackSetupDone">← Kembali ke Pengaturan</button>
              </div>
            </div>
          ` : activeItem ? `
            <div class="writer-blind-prompt">
              <div style="font-size:26px; font-weight:800;">Tulis huruf: <span class="romaji">"${esc(activeItem.r)}"</span></div>
              ${state.writerAnswered ? `<div class="jp" style="font-size:34px; font-weight:800; color:var(--color-accent); margin-top:4px;">${esc(activeItem.k)} (${state.writerLastMistakes} salah)</div>` : ""}
            </div>
            <div class="writer-stage" id="kanaWriterStage" aria-label="Area tulis huruf Jepang"></div>
            <div style="display:flex; flex-wrap:wrap; gap:6px; justify-content:center;">
              <button type="button" class="btn-primary" id="btnWriterQuiz">↻ Coba Tulis Ulang</button>
              <button type="button" class="pill-btn" data-speak="${esc(activeItem.k)}">🔊 Audio</button>
              ${state.writerAnswered ? `<button type="button" class="btn-primary" id="btnWriterNextQ">Lanjut Soal →</button>` : ""}
              ${isInf && state.writerTotalDone > 0 ? `<button type="button" class="pill-btn" id="btnWriterFinishInf">🏁 Selesai</button>` : ""}
            </div>
            <p id="kanaWriterStatus" style="font-size:13px; text-align:center; color:var(--color-ink-muted); margin:0;">${esc(state.writerMsg)}</p>
          ` : `<p>Tidak ada huruf dipilih.</p>`}
        </div>
      `;
    } else {
      body.innerHTML = `
        <div class="kotoba-filter-row" style="margin-top:16px;">
          <div class="kotoba-setting-pills">
            ${[["hira","あ Hiragana (46)"],["kata","ア Katakana (46)"],["dakuten","が/パ Dakuten"]].map(([k, lbl]) => `
              <button type="button" class="filter-chip ${state.writerScript === k ? "is-active" : ""}" data-wscript="${k}">${esc(lbl)}</button>
            `).join("")}
          </div>
          <div class="kotoba-setting-pills">
            <button type="button" class="filter-chip is-active" data-wmode="practice">✍️ Latihan (Panduan)</button>
            <button type="button" class="filter-chip" data-wmode="quiz">⚡ Kuis Tulis (Tanpa Contekan)</button>
            <button type="button" class="pill-btn" id="btnWriterLeniency">${state.writerLeniency >= 1.2 ? "🎯 Toleran Mirip (1.3)" : "📏 Ketat (1.0)"}</button>
            <span class="zone-pill zone-green">Dikuasai: ${masteredCount}/${chars.length}</span>
          </div>
        </div>

        <div class="writer-layout">
          <div class="writer-panel">
            ${activeItem ? `
              <div style="text-align:center;">
                <span class="jp" style="font-size:28px; font-weight:800;">${esc(activeItem.k)}</span>
                <span class="romaji" style="font-size:15px; margin-left:6px;">"${esc(activeItem.r)}"</span>
                <div style="font-size:12px; color:var(--color-ink-muted); margin-top:2px;">
                  ${strokes[activeItem.k] ? `${strokes[activeItem.k].strokes.length} goresan resmi` : ""}
                </div>
              </div>
              <div class="writer-stage" id="kanaWriterStage" aria-label="Area tulis huruf Jepang"></div>
              <div style="display:flex; flex-wrap:wrap; gap:6px; justify-content:center;">
                <button type="button" class="btn-secondary" id="btnWriterAnimate">▶️ Contoh</button>
                <button type="button" class="btn-primary" id="btnWriterQuiz">✍️ Koreksi Goresan</button>
                <button type="button" class="pill-btn" id="btnWriterOutline">${state.writerOutline ? "👁️ Sembunyikan Panduan" : "👁️ Tampilkan Panduan"}</button>
                <button type="button" class="pill-btn" data-speak="${esc(activeItem.k)}">🔊 Audio</button>
              </div>
              <p id="kanaWriterStatus" style="font-size:13px; text-align:center; color:var(--color-ink-muted); margin:0;">${esc(state.writerMsg)}</p>
            ` : `<p>Tidak ada huruf dipilih.</p>`}
          </div>

          <div class="grammar-card" style="margin:0;">
            <h3 class="grammar-title" style="margin-bottom:8px;">Pilih Huruf untuk Dilatih</h3>
            <div class="writer-char-picker">
              ${chars.map((c) => {
                const isAct = activeItem && c.k === activeItem.k;
                const isMast = masteredMap[c.k] && masteredMap[c.k].mastered;
                return `
                  <button type="button" class="writer-char-btn ${isAct ? "is-active" : ""} ${isMast ? "is-mastered" : ""}" data-wchar="${esc(c.k)}" title="${esc(c.r)}">
                    <div>${esc(c.k)}</div>
                    <div style="font-size:10px; font-weight:500; color:var(--color-ink-muted);">${esc(c.r)}</div>
                  </button>
                `;
              }).join("")}
            </div>
          </div>
        </div>
      `;
    }

    const btnWBack = document.getElementById("btnWriterBackSetup");
    if (btnWBack) btnWBack.addEventListener("click", handleWriterBack);
    const btnWBackDone = document.getElementById("btnWriterBackSetupDone");
    if (btnWBackDone) btnWBackDone.addEventListener("click", handleWriterBack);

    const shouldShowOutline = isQuizMode ? state.writerAnswered : state.writerOutline;
    const ctrl = activeItem && !state.writerFinished ? mountDesktopStrokeWriter({
      stageId: "kanaWriterStage",
      statusId: "kanaWriterStatus",
      char: activeItem.k,
      charData: strokes[activeItem.k],
      outline: shouldShowOutline,
      kind: "kana",
      leniency: state.writerLeniency,
      hintAfter: 3,
      silentMode: isQuizMode,
      onProgressSaved: (_res, mistakes) => {
        const pickerBtn = body.querySelector(`[data-wchar="${activeItem.k}"]`);
        if (pickerBtn && mistakes <= 1) pickerBtn.classList.add("is-mastered");
        if (isQuizMode && !state.writerAnswered) {
          state.writerAnswered = true;
          state.writerLastMistakes = mistakes;
          state.writerTotalDone += 1;
          if (mistakes <= 3) {
            state.writerCorrectCount += 1;
            state.writerStreak += 1;
          } else {
            state.writerStreak = 0;
          }
          if (state.writerGoal === "loop" && mistakes > 1) {
            queueRequeueItem(state.writerDeck, state.writerIdx, activeItem, 2);
          }
          renderKanaView();
        }
      }
    }) : null;
    if (ctrl && (!isQuizMode || !state.writerAnswered)) ctrl.startQuiz();

    const btnAnim = document.getElementById("btnWriterAnimate");
    if (btnAnim && ctrl && ctrl.writer) {
      btnAnim.addEventListener("click", () => {
        ctrl.setStatus("▶️ Menampilkan animasi urutan goresan...");
        ctrl.writer.animateCharacter({ onComplete: () => ctrl.startQuiz() });
      });
    }
    const btnQuiz = document.getElementById("btnWriterQuiz");
    if (btnQuiz && ctrl) btnQuiz.addEventListener("click", () => {
      if (isQuizMode && state.writerAnswered) {
        state.writerAnswered = false;
        renderKanaView();
      } else {
        ctrl.startQuiz();
      }
    });
    const btnOut = document.getElementById("btnWriterOutline");
    if (btnOut) btnOut.addEventListener("click", () => {
      state.writerOutline = !state.writerOutline;
      renderKanaView();
    });
    const btnLen = document.getElementById("btnWriterLeniency");
    if (btnLen) btnLen.addEventListener("click", () => {
      state.writerLeniency = state.writerLeniency >= 1.2 ? 1.0 : 1.3;
      renderKanaView();
    });
    const btnNextQ = document.getElementById("btnWriterNextQ");
    if (btnNextQ) btnNextQ.addEventListener("click", () => {
      state.writerIdx += 1;
      if (isInf && state.writerIdx >= state.writerDeck.length) {
        state.writerDeck.push(...shuffleCopy(activePool));
      } else if (!isInf && state.writerIdx >= state.writerDeck.length) {
        state.writerFinished = true;
      }
      state.writerAnswered = false;
      renderKanaView();
    });
    const btnFinInfW = document.getElementById("btnWriterFinishInf");
    if (btnFinInfW) btnFinInfW.addEventListener("click", () => {
      state.writerFinished = true;
      renderKanaView();
    });
    const btnWReplay = document.getElementById("btnWriterQuizReplay");
    if (btnWReplay) btnWReplay.addEventListener("click", () => {
      prepareWriterQuizDeck(chars);
      renderKanaView();
    });

    body.querySelectorAll("[data-wscript]").forEach((btn) => btn.addEventListener("click", () => {
      state.writerScript = btn.dataset.wscript;
      state.writerSelectedChars = [];
      const list = getKanaWriterItems(state.writerScript, KANA_DATA, strokes);
      if (list[0]) state.writerChar = list[0].k;
      if (isQuizMode) prepareWriterQuizDeck(list);
      renderKanaView();
    }));
    body.querySelectorAll("[data-wmode]").forEach((btn) => btn.addEventListener("click", () => {
      state.writerMode = btn.dataset.wmode;
      state.writerQuizActive = false;
      renderKanaView();
    }));
    body.querySelectorAll("[data-wgoal]").forEach((btn) => btn.addEventListener("click", () => {
      state.writerGoal = btn.dataset.wgoal;
      prepareWriterQuizDeck(chars);
      renderKanaView();
    }));
    body.querySelectorAll("[data-wloop]").forEach((btn) => btn.addEventListener("click", () => {
      state.writerLoopTarget = sanitizeLoopTarget(btn.dataset.wloop);
      prepareWriterQuizDeck(chars);
      renderKanaView();
    }));
    const wLoopInp = document.getElementById("writerLoopInput");
    if (wLoopInp) wLoopInp.addEventListener("change", () => {
      state.writerLoopTarget = sanitizeLoopTarget(wLoopInp.value);
      prepareWriterQuizDeck(chars);
      renderKanaView();
    });
    body.querySelectorAll("[data-wrow]").forEach((btn) => btn.addEventListener("click", () => {
      const grp = rowGroups[Number(btn.dataset.wrow)];
      if (!grp) return;
      const cur = new Set(state.writerSelectedChars);
      const allIn = grp.chars.every((ch) => cur.has(ch));
      grp.chars.forEach((ch) => (allIn ? cur.delete(ch) : cur.add(ch)));
      state.writerSelectedChars = [...cur];
      prepareWriterQuizDeck(chars);
      renderKanaView();
    }));
    const btnToggleWP = document.getElementById("btnToggleWriterPicker");
    if (btnToggleWP) btnToggleWP.addEventListener("click", () => {
      state.writerShowPicker = !state.writerShowPicker;
      renderKanaView();
    });
    const btnPickAll = document.getElementById("btnWriterPickAll");
    if (btnPickAll) btnPickAll.addEventListener("click", () => {
      state.writerSelectedChars = chars.map((c) => c.k);
      prepareWriterQuizDeck(chars);
      renderKanaView();
    });
    const btnClearPick = document.getElementById("btnWriterClearPick");
    if (btnClearPick) btnClearPick.addEventListener("click", () => {
      state.writerSelectedChars = [];
      prepareWriterQuizDeck(chars);
      renderKanaView();
    });
    body.querySelectorAll("[data-wchar]").forEach((btn) => btn.addEventListener("click", () => {
      const ch = btn.dataset.wchar;
      if (isQuizMode) {
        const cur = new Set(state.writerSelectedChars);
        if (cur.has(ch)) cur.delete(ch);
        else cur.add(ch);
        state.writerSelectedChars = [...cur];
        prepareWriterQuizDeck(chars);
      } else {
        state.writerChar = ch;
      }
      renderKanaView();
    }));
  }

  function renderKanaReadingBody(body) {
    const data = state.lazyKanaTown;
    if (!data) {
      fetchLazyAsset("lazyKanaTown", "./data/kana-town-reading.json", () => {
        if (state.kanaTab === "baca") renderKanaView();
      });
      body.innerHTML = `<section class="grammar-card" style="margin-top:16px;"><p>${esc(state.lazyErrorMsg || "⏳ Memuat 5 Tema Latihan Baca 10 Kalimat...")}</p></section>`;
      return;
    }

    const prof = activeProfile();
    ensureExtendedProfileFields(prof);
    const readings = Array.isArray(data.readings) ? data.readings : [];
    const activeRead = readings.find((r) => r.id === state.readingId) || readings[0];
    if (activeRead) state.readingId = activeRead.id;
    const savedRead = prof.kanaProgress.readingDone || {};
    const fullSpeech = activeRead ? activeRead.sentences.map((s) => s.jp).join("。") : "";

    body.innerHTML = `
      <div class="kotoba-filter-row" style="margin-top:16px;">
        <div class="kotoba-setting-pills">
          ${readings.map((r) => {
            const st = savedRead[r.id];
            const done = st && st.bestPct >= 80;
            return `<button type="button" class="filter-chip ${activeRead && r.id === activeRead.id ? "is-active" : ""}" data-readid="${esc(r.id)}">${esc(r.title)} ${done ? "✓" : ""}</button>`;
          }).join("")}
        </div>
        <div class="kotoba-setting-pills">
          <button type="button" class="pill-btn" id="btnToggleReadView">${state.readingViewMode === "para" ? "📄 Mode Baris (10)" : "📃 Mode Paragraf"}</button>
          <button type="button" class="pill-btn" id="btnToggleReadSpace">${state.readingSpaced ? "Spasi Kata: ON" : "Spasi Kata: OFF"}</button>
          <button type="button" class="pill-btn" id="btnToggleReadHelp">${state.readingHideHelp ? "👁️ Tampilkan Romaji & Arti" : "🙈 Mode Uji Baca Murni"}</button>
          <button type="button" class="btn-primary" data-speak="${esc(fullSpeech)}">🔊 Baca 10 Kalimat</button>
        </div>
      </div>

      ${activeRead ? `
        <section class="grammar-card" style="margin-top:14px;">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:12px;">
            <div>
              <h2 class="grammar-title" style="margin:0;">${esc(activeRead.title)}</h2>
              <p class="grammar-explain" style="margin:4px 0 0;">${esc(activeRead.level || "Kana Dasar")} · 10 Kalimat Murni Hiragana/Katakana</p>
            </div>
            ${savedRead[activeRead.id] ? `<span class="zone-pill zone-green">Skor Baca: ${savedRead[activeRead.id].bestPct}%</span>` : ""}
          </div>

          ${state.readingViewMode === "para" ? `
            <div class="reading-para-box">
              ${activeRead.sentences.map((s) => `<span>${esc(state.readingSpaced ? (s.jpSpaced || s.jp) : s.jp)}</span> `).join("")}
            </div>
            ${!state.readingHideHelp ? `
              <div style="margin-top:12px; display:grid; gap:6px; font-size:13.5px; color:var(--color-ink-muted);">
                ${activeRead.sentences.map((s, idx) => `<div><strong>${idx + 1}.</strong> <span class="romaji">${esc(s.romaji)}</span> — ${esc(s.id)}</div>`).join("")}
              </div>
            ` : ""}
          ` : `
            <div style="display:grid; gap:8px;">
              ${activeRead.sentences.map((s, idx) => `
                <div class="reading-line-card">
                  <div>
                    <div style="font-size:12px; color:var(--color-ink-muted); font-weight:700;">Kalimat ${idx + 1}</div>
                    <div class="jp" style="font-size:19px; font-weight:600; margin:2px 0;">${esc(state.readingSpaced ? (s.jpSpaced || s.jp) : s.jp)}</div>
                    ${!state.readingHideHelp ? `
                      <div class="romaji" style="font-size:13px;">${esc(s.romaji)}</div>
                      <div style="font-size:13.5px; color:var(--color-ink-muted); margin-top:2px;">${esc(s.id)}</div>
                    ` : ""}
                  </div>
                  <button type="button" class="pill-btn" data-speak="${esc(s.jp)}">🔊</button>
                </div>
              `).join("")}
            </div>
          `}
        </section>

        <section class="grammar-card" style="margin-top:14px;">
          <h3 class="grammar-title">📝 Pemahaman Bacaan (${(activeRead.quiz || []).length} Soal)</h3>
          <div style="display:grid; gap:14px;">
            ${(activeRead.quiz || []).map((q, qIdx) => {
              const chosen = state.readingQuizAns[qIdx];
              const sub = state.readingQuizSubmitted;
              return `
                <div style="padding:12px; border:1px solid var(--color-border); border-radius:12px;">
                  <div style="font-weight:700; margin-bottom:8px;">${qIdx + 1}. ${esc(q.prompt)}</div>
                  <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(170px, 1fr)); gap:8px;">
                    ${q.options.map((opt, oIdx) => {
                      const cls = sub ? (oIdx === q.answer ? "is-correct" : chosen === oIdx ? "is-wrong" : "") : (chosen === oIdx ? "is-selected" : "");
                      return `
                        <button type="button" class="quiz-option ${cls}" data-rq="${qIdx}" data-ropt="${oIdx}" ${sub ? "disabled" : ""}>
                          <span class="jp">${esc(opt.jp)}</span>
                          ${!state.readingHideHelp && opt.romaji ? `<span class="romaji" style="display:block; font-size:11.5px;">${esc(opt.romaji)}</span>` : ""}
                        </button>
                      `;
                    }).join("")}
                  </div>
                  ${sub ? `
                    <div class="trap-note" style="margin-top:8px;">
                      <strong>${chosen === q.answer ? "✓ Benar!" : "✕ Belum tepat."}</strong>
                      ${esc(q.quickAnswer || "")} — ${esc(q.explain || "")}
                      ${Array.isArray(q.optionExplains) ? `<ul style="margin:6px 0 0 18px; font-size:12.5px;">${q.optionExplains.map((ex, i) => `<li><strong>${"ABCD"[i]}.</strong> ${esc(ex)}</li>`).join("")}</ul>` : ""}
                    </div>
                  ` : ""}
                </div>
              `;
            }).join("")}
          </div>
          <div style="margin-top:12px; display:flex; gap:10px; flex-wrap:wrap;">
            ${!state.readingQuizSubmitted ? `<button type="button" class="btn-primary" id="btnSubmitReadQuiz">Periksa Jawaban Bacaan</button>` : `<button type="button" class="btn-secondary" id="btnResetReadQuiz">↻ Ulangi Kuis Baca</button>`}
          </div>
        </section>
      ` : ""}
    `;

    body.querySelectorAll("[data-readid]").forEach((btn) => btn.addEventListener("click", () => {
      state.readingId = btn.dataset.readid;
      state.readingQuizAns = {};
      state.readingQuizSubmitted = false;
      renderKanaView();
    }));
    document.getElementById("btnToggleReadView").addEventListener("click", () => {
      state.readingViewMode = state.readingViewMode === "para" ? "lines" : "para";
      renderKanaView();
    });
    document.getElementById("btnToggleReadSpace").addEventListener("click", () => {
      state.readingSpaced = !state.readingSpaced;
      renderKanaView();
    });
    document.getElementById("btnToggleReadHelp").addEventListener("click", () => {
      state.readingHideHelp = !state.readingHideHelp;
      renderKanaView();
    });
    body.querySelectorAll("[data-rq]").forEach((btn) => btn.addEventListener("click", () => {
      state.readingQuizAns[Number(btn.dataset.rq)] = Number(btn.dataset.ropt);
      renderKanaView();
    }));
    const btnSub = document.getElementById("btnSubmitReadQuiz");
    if (btnSub && activeRead) btnSub.addEventListener("click", () => {
      state.readingQuizSubmitted = true;
      const qs = activeRead.quiz || [];
      const correct = qs.filter((q, i) => state.readingQuizAns[i] === q.answer).length;
      const pct = qs.length > 0 ? Math.round((correct / qs.length) * 100) : 100;
      const prev = prof.kanaProgress.readingDone[activeRead.id];
      prof.kanaProgress.readingDone[activeRead.id] = {
        attempts: (prev && prev.attempts ? prev.attempts : 0) + 1,
        bestPct: prev ? Math.max(prev.bestPct || 0, pct) : pct,
        lastPct: pct
      };
      recordProfileHistory(prof, {
        kind: "kana",
        scope: activeRead.id,
        label: `Baca: ${activeRead.title}`,
        correct,
        total: qs.length
      });
      persistProfiles();
      renderKanaView();
    });
    const btnRes = document.getElementById("btnResetReadQuiz");
    if (btnRes) btnRes.addEventListener("click", () => {
      state.readingQuizAns = {};
      state.readingQuizSubmitted = false;
      renderKanaView();
    });
  }

  function renderKanjiKotobaBody(body) {
    const kData = state.lazyKanjiKotoba;
    const kStrokes = state.lazyKanjiStrokes;
    const hasEngine = typeof window !== "undefined" && !!window.HanziWriter;
    if (!kData || !kStrokes || !hasEngine) {
      if (!hasEngine) {
        loadVendorScriptOnce(`./vendor/hanzi-writer.min.js?v=${ASSET_VERSION || "20261205-v43"}`, "HanziWriter")
          .then(() => { if (state.kanaTab === "kanji" && state.lazyKanjiKotoba && state.lazyKanjiStrokes) renderKanaView(); })
          .catch((err) => { state.lazyErrorMsg = err && err.message ? err.message : "Gagal memuat hanzi-writer"; renderKanaView(); });
      }
      if (!kData) {
        fetchLazyAsset("lazyKanjiKotoba", "./data/kanji-kotoba-n5.json", () => {
          if (state.kanaTab === "kanji" && state.lazyKanjiStrokes && typeof window !== "undefined" && window.HanziWriter) renderKanaView();
        });
      }
      if (!kStrokes) {
        fetchLazyAsset("lazyKanjiStrokes", "./data/kanji-strokes-n5.json", () => {
          if (state.kanaTab === "kanji" && state.lazyKanjiKotoba && typeof window !== "undefined" && window.HanziWriter) renderKanaView();
        });
      }
      body.innerHTML = `<section class="grammar-card" style="margin-top:16px;"><p>${esc(state.lazyErrorMsg || "⏳ Memuat Kanji Kotoba Bab 1–25 & dataset goresan (530 Kanji N5)...")}</p></section>`;
      return;
    }

    const prof = activeProfile();
    ensureExtendedProfileFields(prof);
    const catalog = buildCombinedN5KanjiCatalog(KANJI_CORE_DECK, kData);
    const coreCount = catalog.filter((x) => x.priority === "core").length;
    const extraCount = catalog.filter((x) => x.priority === "extra").length;
    const kanjiReadMap = prof.kanaProgress.kanjiRead || {};
    const readMasteredCount = Object.values(kanjiReadMap).filter((x) => x && x.mastered).length;
    const kanjiSum = summarizeKanaProgress(prof);
    const pickedSet = new Set(Array.isArray(state.kanjiSelectedChars) ? state.kanjiSelectedChars : []);

    const subTabsHtml = `
      <div class="kotoba-filter-row" style="margin-top:16px;">
        <div class="kotoba-setting-pills">
          <button type="button" class="filter-chip ${state.kanjiSubMode === "cards" ? "is-active" : ""}" data-kjmode="cards">
            🎴 Kartu &amp; Referensi (${coreCount} Inti + ${extraCount} Opsional)
          </button>
          <button type="button" class="filter-chip ${state.kanjiSubMode === "quiz" ? "is-active" : ""}" data-kjmode="quiz">
            ⚡ Kuis Baca &amp; Arti Kanji
          </button>
          <button type="button" class="filter-chip ${state.kanjiSubMode === "write" ? "is-active" : ""}" data-kjmode="write">
            ✍️ Latihan Goresan (${catalog.length})
          </button>
        </div>
        <div style="display:flex; gap:6px; flex-wrap:wrap;">
          <span class="zone-pill zone-green">Tulis: ${kanjiSum.kanjiMastered}/${kData.totalUniqueKanji || catalog.length}</span>
          <span class="zone-pill zone-neutral">Baca Hafal: ${readMasteredCount}</span>
        </div>
      </div>
    `;

    const bindCommonKanjiMode = () => {
      body.querySelectorAll("[data-kjmode]").forEach((btn) => btn.addEventListener("click", () => {
        state.kanjiSubMode = btn.dataset.kjmode;
        if (state.kanjiSubMode !== "quiz") state.kanjiQuizActive = false;
        renderKanaView();
      }));
    };

    const getFilteredCatalog = () => catalog.filter((it) => {
      if (state.kanjiPriorityFilter === "core" && it.priority !== "core") return false;
      if (state.kanjiPriorityFilter === "extra" && it.priority !== "extra") return false;
      if (state.kanjiBabFilter !== "all") {
        const bNum = Number(state.kanjiBabFilter);
        if (!Array.isArray(it.babs) ? it.bab !== bNum : !it.babs.includes(bNum)) return false;
      }
      if (state.kanjiSearch.trim()) {
        const q = state.kanjiSearch.trim().toLowerCase();
        const hay = `${it.kanji} ${it.on} ${it.kun} ${it.arti} ${it.primaryWord} ${it.primaryReading}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const launchDesktopKanjiQuiz = (poolItems) => {
      const distCatalog = state.kanjiQuizScope === "core" ? catalog.filter((x) => x.priority === "core") : catalog;
      const generated = buildN5KanjiQuizDeck(poolItems, distCatalog, state.kanjiQuizType, state.kanjiQuizCount, {
        distractorMode: state.kanjiQuizDistractorMode,
        answerFormat: state.kanjiQuizFormat
      });
      if (!generated.length) return;
      state.kanjiSubMode = "quiz";
      state.kanjiQuizDeck = generated;
      state.kanjiQuizIdx = 0;
      state.kanjiQuizPicked = null;
      state.kanjiQuizInput = "";
      state.kanjiQuizAnswered = false;
      state.kanjiQuizLastOk = false;
      state.kanjiQuizRetryMap = {};
      state.kanjiQuizWrongItems = [];
      state.kanjiQuizInitialTotal = generated.length;
      state.kanjiQuizFirstTryCorrect = 0;
      state.kanjiQuizLastRetryMsg = "";
      state.kanjiQuizGraduatedCount = 0;
      state.kanjiQuizCorrect = 0;
      state.kanjiQuizActive = true;
      renderKanaView();
    };

    if (state.kanjiSubMode === "cards") {
      const filtered = getFilteredCatalog();
      body.innerHTML = `
        ${subTabsHtml}
        <section class="grammar-card" style="margin-top:12px;">
          <div class="kotoba-filter-row" style="margin-top:0;">
            <div class="kotoba-setting-pills">
              <button type="button" class="filter-chip ${state.kanjiPriorityFilter === "core" ? "is-active" : ""}" data-kjprio="core">
                🎯 Inti JLPT N5 (${coreCount})
              </button>
              <button type="button" class="filter-chip ${state.kanjiPriorityFilter === "extra" ? "is-active" : ""}" data-kjprio="extra">
                📚 Referensi Opsional · Non-Prioritas N5 (${extraCount} · Bantu N4)
              </button>
              <button type="button" class="filter-chip ${state.kanjiPriorityFilter === "all" ? "is-active" : ""}" data-kjprio="all">
                🌐 Semua (${catalog.length})
              </button>
            </div>
            <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
              <select class="select-input" id="selKanjiBabFilter" aria-label="Filter Bab Kanji">
                <option value="all" ${state.kanjiBabFilter === "all" ? "selected" : ""}>Semua Bab (1–25)</option>
                ${Array.from({ length: 25 }, (_, i) => i + 1).map((n) => `<option value="${n}" ${String(state.kanjiBabFilter) === String(n) ? "selected" : ""}>Bab ${n}</option>`).join("")}
              </select>
              <input type="text" class="text-input" id="inpKanjiSearch" placeholder="Cari kanji / arti / bacaan..." value="${esc(state.kanjiSearch)}" style="min-width:190px;">
            </div>
          </div>

          <div class="kanji-pick-tray">
            <span>
              <strong>Pilihan Kuis Manual:</strong> ${pickedSet.size} kanji dipilih
              ${pickedSet.size > 0 ? `(${Array.from(pickedSet).slice(0, 12).join(" ")}${pickedSet.size > 12 ? "…" : ""})` : "— centang kanji di bawah (termasuk Referensi Non-Prioritas N5) bila ingin diuji khusus"}
            </span>
            <div style="display:flex; gap:6px; flex-wrap:wrap;">
              ${pickedSet.size > 0 ? `<button type="button" class="btn-primary" id="btnKanjiStartCustomQuiz">⚡ Uji ${pickedSet.size} Kanji Terpilih</button>` : ""}
              ${filtered.length > 0 ? `<button type="button" class="btn-secondary" id="btnKanjiStartFilteredQuiz">🎯 Uji Filter Ini (${filtered.length})</button>` : ""}
              ${pickedSet.size > 0 ? `<button type="button" class="pill-btn" id="btnKanjiClearPick">✕ Bersihkan</button>` : ""}
            </div>
          </div>

          <div class="kanji-deck-grid">
            ${filtered.length === 0 ? `<p style="margin:8px 0;">Tidak ada Kanji yang cocok dengan filter ini.</p>` : filtered.map((it) => {
              const isPicked = pickedSet.has(it.kanji);
              const isReadDone = kanjiReadMap[it.kanji] && kanjiReadMap[it.kanji].mastered;
              return `
                <article class="kanji-deck-card ${isPicked ? "is-picked" : ""}">
                  <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">
                    <div style="display:flex; gap:10px; align-items:center;">
                      <span class="jp" style="font-size:32px; font-weight:800; line-height:1;">${esc(it.kanji)}</span>
                      <div>
                        <div style="display:flex; gap:4px; flex-wrap:wrap;">
                          <span class="zone-pill ${it.priority === "core" ? "zone-green" : "zone-amber"}">${it.priority === "core" ? "🎯 Inti N5" : "📚 Referensi Opsional"}</span>
                          <span class="zone-pill zone-neutral">Bab ${it.bab}</span>
                          ${isReadDone ? `<span class="zone-pill zone-green">✓ Hafal</span>` : ""}
                        </div>
                        <div style="font-size:13.5px; font-weight:700; margin-top:4px;">${esc(it.arti)}</div>
                      </div>
                    </div>
                    <button type="button" class="pill-btn" data-speak="${esc(it.primaryReading || it.kanji)}">🔊</button>
                  </div>

                  <div style="font-size:12.5px; color:var(--color-ink-muted);">
                    ${it.priority === "core"
                      ? `<strong>On:</strong> <span class="jp">${esc(it.on || "—")}</span> · <strong>Kun:</strong> <span class="jp">${esc(it.kun || "—")}</span>`
                      : `<strong>Bacaan Utama:</strong> <span class="jp">${esc(it.primaryWord)} (${esc(it.primaryReading)})</span>`
                    }
                  </div>

                  ${(it.examples || []).slice(0, 2).map((ex) => `
                    <div style="font-size:12.5px; display:flex; justify-content:space-between; gap:6px; align-items:center; background:var(--color-paper); padding:4px 8px; border-radius:8px;">
                      <span><strong class="jp">${formatJpHtml(ex.jp)}</strong> · ${esc(ex.romaji || "")} = ${esc(ex.arti || "")}</span>
                      <button type="button" class="pill-btn" style="padding:2px 6px; font-size:11px;" data-speak="${esc(ex.jp || ex.kana || "")}">🔊</button>
                    </div>
                  `).join("")}

                  <div style="display:flex; gap:6px; margin-top:auto; padding-top:4px;">
                    <button type="button" class="pill-btn ${isPicked ? "pill-btn-accent" : ""}" style="flex:1;" data-kjpick="${esc(it.kanji)}">
                      ${isPicked ? "✓ Dipilih untuk Kuis" : "+ Pilih Kuis"}
                    </button>
                    <button type="button" class="pill-btn" data-kjwrite="${esc(it.kanji)}">✍️ Goresan</button>
                  </div>
                </article>
              `;
            }).join("")}
          </div>
        </section>
      `;

      bindCommonKanjiMode();
    body.querySelectorAll("[data-kjwmode]").forEach((btn) => btn.addEventListener("click", () => {
      state.kanjiWriteMode = btn.dataset.kjwmode;
      renderKanaView();
    }));
      body.querySelectorAll("[data-kjprio]").forEach((btn) => btn.addEventListener("click", () => {
        state.kanjiPriorityFilter = btn.dataset.kjprio;
        renderKanaView();
      }));
      const selBab = document.getElementById("selKanjiBabFilter");
      if (selBab) selBab.addEventListener("change", () => {
        state.kanjiBabFilter = selBab.value;
        renderKanaView();
      });
      const inpS = document.getElementById("inpKanjiSearch");
      if (inpS) inpS.addEventListener("input", () => {
        state.kanjiSearch = inpS.value;
        renderKanaView();
      });
      body.querySelectorAll("[data-kjpick]").forEach((btn) => btn.addEventListener("click", () => {
        const ch = btn.dataset.kjpick;
        const cur = new Set(Array.isArray(state.kanjiSelectedChars) ? state.kanjiSelectedChars : []);
        if (cur.has(ch)) cur.delete(ch);
        else cur.add(ch);
        state.kanjiSelectedChars = Array.from(cur);
        renderKanaView();
      }));
      body.querySelectorAll("[data-kjwrite]").forEach((btn) => btn.addEventListener("click", () => {
        const ch = btn.dataset.kjwrite;
        const entry = catalog.find((x) => x.kanji === ch);
        if (entry && entry.priority === "core") {
          state.kanjiWriteMode = "core_playlist";
          state.kanjiCoreBabFilter = state.kanjiBabFilter !== "all" ? String(state.kanjiBabFilter) : "all";
        } else {
          state.kanjiWriteMode = "per_bab";
          if (entry) {
            state.kanjiBab = entry.bab || 1;
            const bWords = (kData.byBab && kData.byBab[String(state.kanjiBab)]) || [];
            const matchW = bWords.find((w) => Array.isArray(w.chars) && w.chars.includes(ch));
            if (matchW) state.kanjiWordId = matchW.id;
          }
        }
        state.kanjiChar = ch;
        state.kanjiSubMode = "write";
        renderKanaView();
      }));
      const btnCustomQ = document.getElementById("btnKanjiStartCustomQuiz");
      if (btnCustomQ) btnCustomQ.addEventListener("click", () => {
        state.kanjiQuizScope = "custom";
        state.kanjiQuizBabFilter = "all";
        launchDesktopKanjiQuiz(catalog.filter((it) => pickedSet.has(it.kanji)));
      });
      const btnFiltQ = document.getElementById("btnKanjiStartFilteredQuiz");
      if (btnFiltQ) btnFiltQ.addEventListener("click", () => {
        state.kanjiQuizScope = state.kanjiPriorityFilter;
        state.kanjiQuizBabFilter = state.kanjiBabFilter || "all";
        launchDesktopKanjiQuiz(filtered);
      });
      const btnClr = document.getElementById("btnKanjiClearPick");
      if (btnClr) btnClr.addEventListener("click", () => {
        state.kanjiSelectedChars = [];
        renderKanaView();
      });
      return;
    }

    if (state.kanjiSubMode === "quiz") {
      if (!state.kanjiQuizActive) {
        const scopeItems = filterN5KanjiQuizPool(catalog, {
          scope: state.kanjiQuizScope,
          babFilter: state.kanjiQuizBabFilter,
          selectedChars: state.kanjiSelectedChars
        });
        const customBrowsePool = getFilteredCatalog();

        body.innerHTML = `
          ${subTabsHtml}
          <section class="grammar-card" style="margin-top:12px;">
            <h2 class="study-section-title" style="margin:0 0 8px;">⚡ Konfigurasi Kuis Baca &amp; Arti Kanji N5</h2>
            <p class="section-sub" style="margin:0 0 12px;">
              Uji <strong>${coreCount} Kanji Inti JLPT N5</strong> (opsi ramah/mudah) atau pilih <strong>Per-Bab 1–25</strong> agar soal hanya keluar dari bab yang dipilih.
            </p>

            <div style="display:flex; flex-direction:column; gap:10px;">
              <div>
                <div style="font-size:12.5px; font-weight:700; margin-bottom:6px;">1. Sumber Pool Kanji:</div>
                <div class="kotoba-setting-pills">
                  <button type="button" class="filter-chip ${state.kanjiQuizScope === "core" ? "is-active" : ""}" data-kjscope="core">🎯 Inti JLPT N5 · Mudah (${coreCount})</button>
                  <button type="button" class="filter-chip ${state.kanjiQuizScope === "extra" ? "is-active" : ""}" data-kjscope="extra">📚 Referensi Non-Prioritas (${extraCount})</button>
                  <button type="button" class="filter-chip ${state.kanjiQuizScope === "all" ? "is-active" : ""}" data-kjscope="all">🌐 Semua (${catalog.length})</button>
                  <button type="button" class="filter-chip ${state.kanjiQuizScope === "custom" ? "is-active" : ""}" data-kjscope="custom">✅ Pilihan Manual (${pickedSet.size})</button>
                </div>
              </div>

              <div>
                <div style="font-size:12.5px; font-weight:700; margin-bottom:6px;">2. Filter Bab (Wajib Per-Bab jika dipilih):</div>
                <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
                  <select class="select-input" id="selKanjiQuizBab" aria-label="Filter Bab Kuis Kanji">
                    <option value="all" ${state.kanjiQuizBabFilter === "all" ? "selected" : ""}>Semua Bab (1–25)</option>
                    ${Array.from({ length: 25 }, (_, i) => i + 1).map((n) => {
                      const babCnt = filterN5KanjiQuizPool(catalog, {
                        scope: state.kanjiQuizScope,
                        babFilter: String(n),
                        selectedChars: state.kanjiSelectedChars
                      }).length;
                      return `<option value="${n}" ${String(state.kanjiQuizBabFilter) === String(n) ? "selected" : ""}>Bab ${n} (${babCnt} Kanji)</option>`;
                    }).join("")}
                  </select>
                  ${state.kanjiQuizScope === "core" && state.kanjiQuizBabFilter !== "all" && scopeItems.length === 0 ? `
                    <span class="zone-pill zone-amber">Bab ${esc(state.kanjiQuizBabFilter)} tidak memiliki Kanji Inti (Core). Pilih "Semua" untuk kanji referensi bab ini, atau pilih "Semua Bab".</span>
                  ` : ""}
                </div>
              </div>

              ${state.kanjiQuizScope === "custom" ? `
                <div class="kanji-pick-tray" style="flex-direction:column; align-items:stretch;">
                  <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
                    <strong>Centang Kanji yang Ingin Diuji (${pickedSet.size} dipilih):</strong>
                    <div class="kotoba-setting-pills">
                      <button type="button" class="pill-btn ${state.kanjiPriorityFilter === "core" ? "pill-btn-accent" : ""}" data-kjprio="core">Inti (${coreCount})</button>
                      <button type="button" class="pill-btn ${state.kanjiPriorityFilter === "extra" ? "pill-btn-accent" : ""}" data-kjprio="extra">Referensi (${extraCount})</button>
                      <button type="button" class="pill-btn ${state.kanjiPriorityFilter === "all" ? "pill-btn-accent" : ""}" data-kjprio="all">Semua</button>
                      ${pickedSet.size > 0 ? `<button type="button" class="pill-btn" id="btnKanjiQuizClearPick">✕ Bersihkan</button>` : ""}
                    </div>
                  </div>
                  <div class="town-char-chips" style="max-height:190px; overflow:auto; padding:4px 0;">
                    ${customBrowsePool.map((it) => `
                      <button type="button" class="town-char-chip ${pickedSet.has(it.kanji) ? "is-picked" : ""}" data-kjpick="${esc(it.kanji)}" title="${esc(it.arti)} (${it.priorityLabel})">
                        ${esc(it.kanji)}
                      </button>
                    `).join("")}
                  </div>
                </div>
              ` : ""}

              <div>
                <div style="font-size:12.5px; font-weight:700; margin-bottom:6px;">3. Sumber Opsi &amp; Format Jawab:</div>
                <div class="kotoba-setting-pills" style="margin-bottom:6px;">
                  <button type="button" class="filter-chip ${state.kanjiQuizDistractorMode === "pool_first" ? "is-active" : ""}" data-kjdist="pool_first">🎯 Dari Pilihan (Ketat · ${scopeItems.length} Kanji)</button>
                  <button type="button" class="filter-chip ${state.kanjiQuizDistractorMode === "catalog" ? "is-active" : ""}" data-kjdist="catalog">🌐 Acak Katalog Luas</button>
                </div>
                <div class="kotoba-setting-pills">
                  <button type="button" class="filter-chip ${state.kanjiQuizFormat === "mcq" ? "is-active" : ""}" data-kjfmt="mcq">🔤 ABCD</button>
                  <button type="button" class="filter-chip ${state.kanjiQuizFormat === "input" ? "is-active" : ""}" data-kjfmt="input">⌨️ Isian Murni</button>
                  <button type="button" class="filter-chip ${state.kanjiQuizFormat === "mix" ? "is-active" : ""}" data-kjfmt="mix">🔀 Campur</button>
                  <button type="button" class="filter-chip ${state.kanjiQuizRetryWrong ? "chip-amber is-active" : ""}" id="btnKanjiRetryToggle">
                    🔁 Ulangi Salah (2× Benar): ${state.kanjiQuizRetryWrong ? "ON" : "OFF"}
                  </button>
                </div>
              </div>

              <div>
                <div style="font-size:12.5px; font-weight:700; margin-bottom:6px;">4. Tipe Pertanyaan:</div>
                <div class="kotoba-setting-pills">
                  <button type="button" class="filter-chip ${state.kanjiQuizType === "mix" ? "is-active" : ""}" data-kjtype="mix">🔀 Campur</button>
                  <button type="button" class="filter-chip ${state.kanjiQuizType === "read" ? "is-active" : ""}" data-kjtype="read">🗣️ Baca Kanji (On/Kun)</button>
                  <button type="button" class="filter-chip ${state.kanjiQuizType === "meaning" ? "is-active" : ""}" data-kjtype="meaning">📖 Arti Kanji</button>
                  <button type="button" class="filter-chip ${state.kanjiQuizType === "jukugo" ? "is-active" : ""}" data-kjtype="jukugo">🧩 Baca Kata / Jukugo</button>
                </div>
              </div>

              <div>
                <div style="font-size:12.5px; font-weight:700; margin-bottom:6px;">5. Jumlah Soal (Pool Aktif: ${scopeItems.length} Kanji):</div>
                <div class="kotoba-setting-pills">
                  <button type="button" class="filter-chip ${state.kanjiQuizCount === "10" ? "is-active" : ""}" data-kjcnt="10">10 Soal</button>
                  <button type="button" class="filter-chip ${state.kanjiQuizCount === "20" ? "is-active" : ""}" data-kjcnt="20">20 Soal</button>
                  <button type="button" class="filter-chip ${state.kanjiQuizCount === "all" ? "is-active" : ""}" data-kjcnt="all">Semua (${scopeItems.length})</button>
                </div>
              </div>

              <div>
                <button type="button" class="btn-primary" id="btnKanjiQuizLaunch" ${scopeItems.length === 0 ? "disabled" : ""}>
                  🚀 Mulai Kuis Kanji (${scopeItems.length === 0 ? "Pilih Minimal 1 Kanji" : `${state.kanjiQuizCount === "all" ? scopeItems.length : Math.min(Number(state.kanjiQuizCount), scopeItems.length)} Soal`})
                </button>
              </div>
            </div>
          </section>
        `;

        bindCommonKanjiMode();
    body.querySelectorAll("[data-kjwmode]").forEach((btn) => btn.addEventListener("click", () => {
      state.kanjiWriteMode = btn.dataset.kjwmode;
      renderKanaView();
    }));
        body.querySelectorAll("[data-kjscope]").forEach((btn) => btn.addEventListener("click", () => {
          state.kanjiQuizScope = btn.dataset.kjscope;
          renderKanaView();
        }));
        const selQBab = document.getElementById("selKanjiQuizBab");
        if (selQBab) selQBab.addEventListener("change", () => {
          state.kanjiQuizBabFilter = selQBab.value;
          renderKanaView();
        });
        body.querySelectorAll("[data-kjprio]").forEach((btn) => btn.addEventListener("click", () => {
          state.kanjiPriorityFilter = btn.dataset.kjprio;
          renderKanaView();
        }));
        body.querySelectorAll("[data-kjpick]").forEach((btn) => btn.addEventListener("click", () => {
          const ch = btn.dataset.kjpick;
          const cur = new Set(Array.isArray(state.kanjiSelectedChars) ? state.kanjiSelectedChars : []);
          if (cur.has(ch)) cur.delete(ch);
          else cur.add(ch);
          state.kanjiSelectedChars = Array.from(cur);
          renderKanaView();
        }));
        const btnQClr = document.getElementById("btnKanjiQuizClearPick");
        if (btnQClr) btnQClr.addEventListener("click", () => { state.kanjiSelectedChars = []; renderKanaView(); });
        body.querySelectorAll("[data-kjdist]").forEach((btn) => btn.addEventListener("click", () => {
          state.kanjiQuizDistractorMode = btn.dataset.kjdist;
          renderKanaView();
        }));
        body.querySelectorAll("[data-kjfmt]").forEach((btn) => btn.addEventListener("click", () => {
          state.kanjiQuizFormat = btn.dataset.kjfmt;
          renderKanaView();
        }));
        const btnKjRetry = document.getElementById("btnKanjiRetryToggle");
        if (btnKjRetry) btnKjRetry.addEventListener("click", () => {
          state.kanjiQuizRetryWrong = !state.kanjiQuizRetryWrong;
          renderKanaView();
        });
        body.querySelectorAll("[data-kjtype]").forEach((btn) => btn.addEventListener("click", () => {
          state.kanjiQuizType = btn.dataset.kjtype;
          renderKanaView();
        }));
        body.querySelectorAll("[data-kjcnt]").forEach((btn) => btn.addEventListener("click", () => {
          state.kanjiQuizCount = btn.dataset.kjcnt;
          renderKanaView();
        }));
        document.getElementById("btnKanjiQuizLaunch").addEventListener("click", () => launchDesktopKanjiQuiz(scopeItems));
        return;
      }

      const deck = state.kanjiQuizDeck || [];
      const total = deck.length;
      if (state.kanjiQuizIdx >= total) {
        const initTotal = Math.max(1, state.kanjiQuizInitialTotal || total);
        const firstTry = state.kanjiQuizFirstTryCorrect || 0;
        const pct = Math.round((firstTry / initTotal) * 100);
        body.innerHTML = `
          ${subTabsHtml}
          <div class="result-card" style="margin-top:12px;">
            <p class="eyebrow">HASIL KUIS BACA &amp; ARTI KANJI</p>
            <div class="result-score">${firstTry} / ${initTotal} (${pct}%)</div>
            <p class="result-msg">
              Skor Percobaan Pertama: <strong>${firstTry}/${initTotal}</strong>${state.kanjiQuizGraduatedCount > 0 ? ` · <strong>${state.kanjiQuizGraduatedCount}</strong> kanji yang sempat salah berhasil matang (2× benar beruntun)!` : ""}. Progres dicatat ke profil &amp; Statistik.
            </p>
            <div class="result-actions">
              ${state.kanjiQuizWrongItems.length > 0 ? `<button type="button" class="btn-primary" id="btnKanjiQuizRetryWrong">🔁 Latih Ulang ${state.kanjiQuizWrongItems.length} Kanji Salah</button>` : ""}
              <button type="button" class="${state.kanjiQuizWrongItems.length > 0 ? "btn-secondary" : "btn-primary"}" id="btnKanjiQuizAgain">🔄 Kuis Ulang</button>
              <button type="button" class="btn-secondary" id="btnKanjiQuizBackCfg">⚙️ Ubah Pool / Pengaturan</button>
            </div>
          </div>
        `;
        bindCommonKanjiMode();
        body.querySelectorAll("[data-kjwmode]").forEach((btn) => btn.addEventListener("click", () => {
          state.kanjiWriteMode = btn.dataset.kjwmode;
          renderKanaView();
        }));
        const btnKjRW = document.getElementById("btnKanjiQuizRetryWrong");
        if (btnKjRW) btnKjRW.addEventListener("click", () => {
          const wrongPool = state.kanjiQuizWrongItems.slice();
          if (!wrongPool.length) return;
          launchDesktopKanjiQuiz(wrongPool);
        });
        document.getElementById("btnKanjiQuizAgain").addEventListener("click", () => {
          state.kanjiQuizActive = false;
          const pool = filterN5KanjiQuizPool(catalog, {
            scope: state.kanjiQuizScope,
            babFilter: state.kanjiQuizBabFilter,
            selectedChars: state.kanjiSelectedChars
          });
          launchDesktopKanjiQuiz(pool.length > 0 ? pool : catalog);
        });
        document.getElementById("btnKanjiQuizBackCfg").addEventListener("click", () => {
          state.kanjiQuizActive = false;
          renderKanaView();
        });
        return;
      }

      const q = deck[state.kanjiQuizIdx];
      const answered = Boolean(state.kanjiQuizAnswered);
      const isOk = answered && Boolean(state.kanjiQuizLastOk);
      const isInputQ = q.qFormat === "input";
      const inputPlaceholder = q.qType === "meaning"
        ? "Ketik arti bahasa Indonesia..."
        : "Ketik bacaan Hiragana / Romaji...";

      body.innerHTML = `
        ${subTabsHtml}
        <article class="quiz-card" style="margin-top:12px;">
          <div class="quiz-progress-row">
            <span>Soal ${state.kanjiQuizIdx + 1} / ${total} · Skor Awal: ${state.kanjiQuizFirstTryCorrect}/${state.kanjiQuizInitialTotal || total}</span>
            <div style="display:flex; gap:6px; align-items:center; flex-wrap:wrap;">
              ${q._retryConfirm ? `<span class="zone-pill zone-green">🔁 Konfirmasi Matang (2/2)</span>` : q._requeued ? `<span class="zone-pill zone-amber">🔁 Diulang (Salah)</span>` : ""}
              <span class="zone-pill ${q.priority === "core" ? "zone-green" : "zone-amber"}">${esc(q.priorityLabel)}</span>
              <button type="button" class="pill-btn" id="btnKanjiQuizExit">← Kembali</button>
            </div>
          </div>
          <div style="text-align:center; padding:18px 8px;">
            <div class="jp" style="font-size:48px; font-weight:800; line-height:1.15;">${esc(q.promptJp)}</div>
            <p class="section-sub" style="margin:6px 0 0;">${esc(q.promptSub)}</p>
            ${answered ? `<button type="button" class="pill-btn" style="margin-top:8px;" data-speak="${esc(q.speakText || q.kanji)}">🔊 Dengarkan</button>` : ""}
          </div>
          ${isInputQ ? `
            <form id="kanjiQuizInputForm" style="display:flex; gap:8px; flex-wrap:wrap; margin-top:8px;">
              <input type="text" id="kanjiQuizTextInput" class="search-input" style="flex:1; min-width:200px;" placeholder="${esc(inputPlaceholder)}" value="${esc(state.kanjiQuizInput)}" ${answered ? "disabled" : ""} autocomplete="off" />
              <button type="submit" class="btn-primary" ${answered ? "disabled" : ""}>Cek Jawaban</button>
            </form>
          ` : `
            <div class="options-grid">
              ${(q.options || []).map((opt, oi) => {
                let cls = "option-btn";
                if (answered) {
                  if (oi === q.answer) cls += " is-correct";
                  else if (oi === state.kanjiQuizPicked) cls += " is-wrong";
                }
                return `<button type="button" class="${cls}" data-kjqopt="${oi}" ${answered ? "disabled" : ""}><span class="opt-letter">${"ABCD"[oi] || oi + 1}</span><span class="jp">${esc(opt)}</span></button>`;
              }).join("")}
            </div>
          `}
          ${answered ? `
            <div class="feedback-banner ${isOk ? "is-ok" : "is-bad"}" style="margin-top:12px;">
              ${isOk ? "✓ Tepat!" : `✕ Kurang tepat · Jawaban: ${esc(q.displayAnswer || (q.options && q.options[q.answer]) || "")}`}
            </div>
            <div class="quick-answer-box" style="margin-top:8px;">💡 ${esc(q.explain)}</div>
            ${state.kanjiQuizLastRetryMsg ? `<div style="margin-top:8px; font-size:12.5px; font-weight:700;">${esc(state.kanjiQuizLastRetryMsg)}</div>` : ""}
            <div style="margin-top:12px; display:flex; justify-content:flex-end;">
              <button type="button" class="btn-primary" id="btnKanjiQuizNext">${state.kanjiQuizIdx + 1 < total ? "Soal Berikutnya →" : "Lihat Hasil →"}</button>
            </div>
          ` : ""}
        </article>
      `;

      bindCommonKanjiMode();
      body.querySelectorAll("[data-kjwmode]").forEach((btn) => btn.addEventListener("click", () => {
        state.kanjiWriteMode = btn.dataset.kjwmode;
        renderKanaView();
      }));
      document.getElementById("btnKanjiQuizExit").addEventListener("click", () => {
        state.kanjiQuizActive = false;
        renderKanaView();
      });

      const submitDesktopKanjiAnswer = (ok, pickedIdxOrNull) => {
        if (state.kanjiQuizAnswered) return;
        state.kanjiQuizAnswered = true;
        state.kanjiQuizLastOk = Boolean(ok);
        state.kanjiQuizPicked = pickedIdxOrNull;
        state.kanjiQuizLastRetryMsg = "";
        if (ok) {
          state.kanjiQuizCorrect += 1;
          if (!q._requeued) state.kanjiQuizFirstTryCorrect += 1;
        } else {
          const origItem = catalog.find((x) => x.kanji === q.kanji);
          if (origItem && !state.kanjiQuizWrongItems.some((w) => w.kanji === origItem.kanji)) {
            state.kanjiQuizWrongItems.push(origItem);
          }
        }
        recordKanjiReadProgress(prof, q.kanji, Boolean(ok));
        if (state.kanjiQuizRetryWrong) {
          const retryRes = evaluateMasteryRetry(state.kanjiQuizRetryMap, q.itemKey || q.kanji, Boolean(ok), { needClean: 2, maxRequeues: 5 });
          if (retryRes.shouldRequeue) {
            queueRequeueItem(state.kanjiQuizDeck, state.kanjiQuizIdx, { ...q, _retryConfirm: retryRes.stage === "confirm_retry" }, retryRes.gap);
            state.kanjiQuizLastRetryMsg = retryRes.stage === "wrong_retry"
              ? "🔁 Kanji ini akan muncul lagi sampai 2× benar beruntun biar matang!"
              : `✓ Lolos ${retryRes.cleanCount}/${retryRes.needClean} — muncul 1× lagi untuk konfirmasi matang!`;
          } else if (retryRes.stage === "graduated") {
            state.kanjiQuizGraduatedCount += 1;
            state.kanjiQuizLastRetryMsg = "🌟 Matang! Berhasil 2× benar beruntun.";
          }
        }
        if (state.kanjiQuizIdx + 1 >= state.kanjiQuizDeck.length) {
          const babLbl = state.kanjiQuizBabFilter !== "all" ? ` · Bab ${state.kanjiQuizBabFilter}` : "";
          recordProfileHistory(prof, {
            kind: "kanji_read",
            scope: state.kanjiQuizScope,
            label: `Kuis Kanji (${state.kanjiQuizScope === "extra" ? "Referensi" : state.kanjiQuizScope === "custom" ? "Pilihan" : "Inti"}${babLbl})`,
            correct: state.kanjiQuizFirstTryCorrect,
            total: Math.max(1, state.kanjiQuizInitialTotal || total)
          });
        }
        persistProfiles();
        renderKanaView();
      };

      const kjForm = document.getElementById("kanjiQuizInputForm");
      if (kjForm) {
        kjForm.addEventListener("submit", (e) => {
          e.preventDefault();
          const inp = document.getElementById("kanjiQuizTextInput");
          const val = inp ? inp.value : "";
          state.kanjiQuizInput = val;
          submitDesktopKanjiAnswer(isN5KanjiQuizInputCorrect(q, val), null);
        });
      }
      body.querySelectorAll("[data-kjqopt]").forEach((btn) => btn.addEventListener("click", () => {
        const pick = Number(btn.dataset.kjqopt);
        submitDesktopKanjiAnswer(pick === q.answer, pick);
      }));
      const btnNext = document.getElementById("btnKanjiQuizNext");
      if (btnNext) btnNext.addEventListener("click", () => {
        state.kanjiQuizIdx += 1;
        state.kanjiQuizPicked = null;
        state.kanjiQuizInput = "";
        state.kanjiQuizAnswered = false;
        state.kanjiQuizLastOk = false;
        state.kanjiQuizLastRetryMsg = "";
        renderKanaView();
      });
      return;
    }

    const masteredKanji = prof.kanaProgress.writtenKanji || {};
    const writeModeBar = `
      ${subTabsHtml}
      <div class="kotoba-filter-row" style="margin-top:12px;">
        <div class="kotoba-setting-pills">
          <button type="button" class="filter-chip ${state.kanjiWriteMode === "core_playlist" ? "is-active" : ""}" data-kjwmode="core_playlist">🎯 Core Playlist (${coreCount} Inti N5)</button>
          <button type="button" class="filter-chip ${state.kanjiWriteMode === "per_bab" ? "is-active" : ""}" data-kjwmode="per_bab">📚 Per-Bab (Semua Kosakata)</button>
        </div>
        <span class="zone-pill zone-green">Kanji Dikuasai: ${kanjiSum.kanjiMastered} / ${kData.totalUniqueKanji || 530}</span>
      </div>
    `;

    if (state.kanjiWriteMode === "core_playlist") {
      const playlist = buildCoreKanjiWritePlaylist(catalog, state.kanjiCoreBabFilter, kStrokes);
      let activeItem = playlist.find((x) => x.kanji === state.kanjiChar) || playlist[0] || null;
      if (activeItem) state.kanjiChar = activeItem.kanji;
      const activeIdx = activeItem ? playlist.findIndex((x) => x.kanji === activeItem.kanji) : -1;

      body.innerHTML = `
        ${writeModeBar}
        <div class="kotoba-filter-row" style="margin-top:8px;">
          <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
            <label for="selKanjiCoreBab" style="font-size:12.5px; font-weight:700;">Filter Core Playlist:</label>
            <select class="select-input" id="selKanjiCoreBab">
              <option value="all" ${state.kanjiCoreBabFilter === "all" ? "selected" : ""}>Semua Core (${buildCoreKanjiWritePlaylist(catalog, "all", kStrokes).length} Kanji)</option>
              ${Array.from({ length: 25 }, (_, i) => i + 1).map((n) => {
                const cnt = buildCoreKanjiWritePlaylist(catalog, String(n), kStrokes).length;
                return `<option value="${n}" ${String(state.kanjiCoreBabFilter) === String(n) ? "selected" : ""}>Bab ${n} (${cnt} Core)</option>`;
              }).join("")}
            </select>
            <label style="display:inline-flex; align-items:center; gap:5px; font-size:12.5px; font-weight:600; cursor:pointer;">
              <input type="checkbox" id="chkKanjiCoreAutoNext" ${state.kanjiCoreAutoNext ? "checked" : ""}> Auto-lanjut setelah lulus
            </label>
          </div>
          <span class="zone-pill zone-neutral">Hanya Kanji Inti JLPT N5 (0 Extra)</span>
        </div>

        ${activeItem ? `
          <div class="writer-layout">
            <div class="writer-panel">
              <div style="text-align:center;">
                <span class="zone-pill zone-green">Playlist #${activeIdx + 1} / ${playlist.length} · Bab ${activeItem.bab}</span>
                <div class="jp" style="font-size:32px; font-weight:800; margin-top:4px;">${esc(activeItem.kanji)}</div>
                <div style="font-size:13px; color:var(--color-ink-muted);">
                  On: <span class="jp">${esc(activeItem.on || "—")}</span> · Kun: <span class="jp">${esc(activeItem.kun || "—")}</span>
                </div>
                <div style="font-size:13.5px; font-weight:700; margin-top:2px;">${esc(activeItem.arti)}</div>
                ${activeItem.primaryWord ? `<div style="font-size:12.5px; color:var(--color-ink-muted);">Contoh: <span class="jp">${esc(activeItem.primaryWord)}</span> (${esc(activeItem.primaryReading || "")})</div>` : ""}
              </div>
              <div class="writer-stage" id="kanjiWriterStage" aria-label="Area tulis Kanji Core Playlist"></div>
              <div style="display:flex; flex-wrap:wrap; gap:6px; justify-content:center;">
                <button type="button" class="pill-btn" id="btnCoreKjPrev" ${activeIdx <= 0 ? "disabled" : ""}>← Sebelumnya</button>
                <button type="button" class="btn-secondary" id="btnKanjiAnimate">▶️ Contoh</button>
                <button type="button" class="btn-primary" id="btnKanjiQuiz">✍️ Koreksi</button>
                <button type="button" class="pill-btn" id="btnKanjiOutline">${state.kanjiOutline ? "👁️ Sembunyikan" : "👁️ Panduan"}</button>
                <button type="button" class="pill-btn" data-speak="${esc(activeItem.primaryReading || activeItem.kanji)}">🔊</button>
                <button type="button" class="pill-btn" id="btnCoreKjNext" ${activeIdx >= playlist.length - 1 ? "disabled" : ""}>Berikutnya →</button>
              </div>
              <p id="kanjiWriterStatus" style="font-size:13px; text-align:center; color:var(--color-ink-muted); margin:0;">${esc(state.kanjiWriterMsg)}</p>
            </div>

            <div class="grammar-card" style="margin:0;">
              <h3 class="grammar-title" style="margin-bottom:4px;">Daftar 🎯 Core Playlist (${playlist.length} Kanji)</h3>
              <p class="grammar-explain" style="margin-top:0;"> playlist ini dikunci hanya menampilkan Kanji Core JLPT N5. Klik huruf untuk langsung berlatih.</p>
              <div class="writer-char-picker" style="gap:6px;">
                ${playlist.map((it, idx) => {
                  const done = masteredKanji[it.kanji] && masteredKanji[it.kanji].mastered;
                  const isCur = idx === activeIdx;
                  return `<button type="button" class="writer-char-btn ${isCur ? "is-active" : ""} ${done ? "is-mastered" : ""}" style="min-width:44px; min-height:44px;" data-corechar="${esc(it.kanji)}" title="Bab ${it.bab}: ${esc(it.arti)}">${esc(it.kanji)}${done ? "✓" : ""}</button>`;
                }).join("")}
              </div>
            </div>
          </div>
        ` : `
          <section class="grammar-card" style="margin-top:14px;">
            <p style="margin:0 0 10px;">Bab ${esc(state.kanjiCoreBabFilter)} tidak memiliki Kanji Core khusus. Gunakan filter "Semua Core (110)" atau pindah ke mode "Per-Bab (Semua Kosakata)".</p>
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              <button type="button" class="btn-primary" id="btnCoreShowAll">Lihat Semua Core (110)</button>
              <button type="button" class="btn-secondary" id="btnCoreGoPerBab">Buka Mode Per-Bab</button>
            </div>
          </section>
        `}
      `;

      const ctrl = activeItem && kStrokes[state.kanjiChar] ? mountDesktopStrokeWriter({
        stageId: "kanjiWriterStage",
        statusId: "kanjiWriterStatus",
        char: state.kanjiChar,
        charData: kStrokes[state.kanjiChar],
        outline: state.kanjiOutline,
        kind: "kanji",
        onProgressSaved: () => {
          body.querySelectorAll(`[data-corechar="${state.kanjiChar}"]`).forEach((el) => el.classList.add("is-mastered"));
          if (state.kanjiCoreAutoNext && activeIdx >= 0 && activeIdx + 1 < playlist.length) {
            const nextChar = playlist[activeIdx + 1].kanji;
            setTimeout(() => {
              if (state.view === "kana" && state.kanaTab === "kanji" && state.kanjiSubMode === "write" && state.kanjiWriteMode === "core_playlist") {
                state.kanjiChar = nextChar;
                renderKanaView();
              }
            }, 750);
          }
        }
      }) : null;
      if (ctrl) ctrl.startQuiz();

      const btnAnim = document.getElementById("btnKanjiAnimate");
      if (btnAnim && ctrl && ctrl.writer) btnAnim.addEventListener("click", () => {
        ctrl.setStatus("▶️ Menampilkan animasi urutan goresan Kanji...");
        ctrl.writer.animateCharacter({ onComplete: () => ctrl.startQuiz() });
      });
      const btnQuiz = document.getElementById("btnKanjiQuiz");
      if (btnQuiz && ctrl) btnQuiz.addEventListener("click", () => ctrl.startQuiz());
      const btnOut = document.getElementById("btnKanjiOutline");
      if (btnOut) btnOut.addEventListener("click", () => { state.kanjiOutline = !state.kanjiOutline; renderKanaView(); });
      const btnPrev = document.getElementById("btnCoreKjPrev");
      if (btnPrev && activeIdx > 0) btnPrev.addEventListener("click", () => { state.kanjiChar = playlist[activeIdx - 1].kanji; renderKanaView(); });
      const btnNext = document.getElementById("btnCoreKjNext");
      if (btnNext && activeIdx >= 0 && activeIdx + 1 < playlist.length) btnNext.addEventListener("click", () => { state.kanjiChar = playlist[activeIdx + 1].kanji; renderKanaView(); });
      const selCoreBab = document.getElementById("selKanjiCoreBab");
      if (selCoreBab) selCoreBab.addEventListener("change", () => { state.kanjiCoreBabFilter = selCoreBab.value; state.kanjiChar = ""; renderKanaView(); });
      const chkAuto = document.getElementById("chkKanjiCoreAutoNext");
      if (chkAuto) chkAuto.addEventListener("change", () => { state.kanjiCoreAutoNext = chkAuto.checked; });
      const bAllC = document.getElementById("btnCoreShowAll");
      if (bAllC) bAllC.addEventListener("click", () => { state.kanjiCoreBabFilter = "all"; state.kanjiChar = ""; renderKanaView(); });
      const bGoPb = document.getElementById("btnCoreGoPerBab");
      if (bGoPb) bGoPb.addEventListener("click", () => { state.kanjiWriteMode = "per_bab"; renderKanaView(); });
      body.querySelectorAll("[data-corechar]").forEach((btn) => btn.addEventListener("click", () => {
        state.kanjiChar = btn.dataset.corechar;
        renderKanaView();
      }));
      body.querySelectorAll("[data-kjwmode]").forEach((btn) => btn.addEventListener("click", () => {
        state.kanjiWriteMode = btn.dataset.kjwmode;
        renderKanaView();
      }));
      bindCommonKanjiMode();
      return;
    }

    const words = (kData.byBab && kData.byBab[String(state.kanjiBab)]) || [];
    let activeWord = words.find((w) => w.id === state.kanjiWordId) || words[0] || null;
    if (activeWord) {
      state.kanjiWordId = activeWord.id;
      const charsInWord = Array.isArray(activeWord.chars) ? activeWord.chars.filter((c) => kStrokes[c]) : [];
      if (!charsInWord.includes(state.kanjiChar) && charsInWord[0]) {
        state.kanjiChar = charsInWord[0];
      }
    }

    body.innerHTML = `
      ${writeModeBar}
      <div class="kotoba-filter-row" style="margin-top:8px;">
        <div class="kotoba-setting-pills" style="flex-wrap:wrap;">
          ${Array.from({ length: 25 }, (_, i) => i + 1).map((n) => `
            <button type="button" class="filter-chip ${state.kanjiBab === n ? "is-active" : ""}" data-kbab="${n}">Bab ${n}</button>
          `).join("")}
        </div>
      </div>

      ${activeWord ? `
        <div class="writer-layout">
          <div class="writer-panel">
            <div style="text-align:center;">
              <div class="jp" style="font-size:26px; font-weight:800;">${esc(activeWord.kanji)}</div>
              <div style="font-size:13px; color:var(--color-ink-muted);"><span class="jp">${esc(activeWord.kana)}</span> · <span class="romaji">${esc(activeWord.romaji)}</span></div>
              <div style="font-size:13.5px; font-weight:600; margin-top:2px;">${esc(activeWord.arti)}</div>
            </div>
            <div class="writer-char-picker" style="justify-content:center;">
              ${(activeWord.chars || []).filter((c) => kStrokes[c]).map((ch) => `
                <button type="button" class="writer-char-btn ${state.kanjiChar === ch ? "is-active" : ""} ${masteredKanji[ch] && masteredKanji[ch].mastered ? "is-mastered" : ""}" data-kchar="${esc(ch)}">${esc(ch)}</button>
              `).join("")}
            </div>
            <div class="writer-stage" id="kanjiWriterStage" aria-label="Area tulis Kanji Kotoba"></div>
            <div style="display:flex; flex-wrap:wrap; gap:6px; justify-content:center;">
              <button type="button" class="btn-secondary" id="btnKanjiAnimate">▶️ Contoh</button>
              <button type="button" class="btn-primary" id="btnKanjiQuiz">✍️ Koreksi Goresan</button>
              <button type="button" class="pill-btn" id="btnKanjiOutline">${state.kanjiOutline ? "👁️ Sembunyikan Panduan" : "👁️ Panduan"}</button>
              <button type="button" class="pill-btn" data-speak="${esc(activeWord.kana)}">🔊 Audio</button>
            </div>
            <p id="kanjiWriterStatus" style="font-size:13px; text-align:center; color:var(--color-ink-muted); margin:0;">${esc(state.kanjiWriterMsg)}</p>
          </div>

          <div class="grammar-card" style="margin:0;">
            <h3 class="grammar-title" style="margin-bottom:4px;">Kotoba Berkanji · Bab ${state.kanjiBab} (${words.length} kata)</h3>
            <p class="grammar-explain" style="margin-top:0;">Klik kata atau tiap huruf Kanji untuk langsung berlatih urutan goresan.</p>
            <div class="kanji-word-grid">
              ${words.map((w) => {
                const isCur = activeWord && w.id === activeWord.id;
                return `
                  <div class="kanji-word-card" style="${isCur ? "border-color:var(--color-accent); background:var(--color-accent-soft);" : ""}">
                    <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:6px;">
                      <div>
                        <div class="jp" style="font-size:19px; font-weight:800;">${esc(w.kanji)}</div>
                        <div style="font-size:12.5px; color:var(--color-ink-muted);"><span class="jp">${esc(w.kana)}</span> · <span class="romaji">${esc(w.romaji)}</span></div>
                      </div>
                      <button type="button" class="pill-btn" data-kword="${esc(w.id)}">Pilih</button>
                    </div>
                    <div style="font-size:13px;">${esc(w.arti)}</div>
                    <div style="display:flex; flex-wrap:wrap; gap:4px;">
                      ${(w.chars || []).filter((c) => kStrokes[c]).map((ch) => {
                        const done = masteredKanji[ch] && masteredKanji[ch].mastered;
                        return `<button type="button" class="writer-char-btn ${done ? "is-mastered" : ""}" style="min-width:34px; min-height:34px; font-size:15px;" data-kwordchar="${esc(w.id)}|${esc(ch)}">${esc(ch)}${done ? "✓" : ""}</button>`;
                      }).join("")}
                    </div>
                  </div>
                `;
              }).join("")}
            </div>
          </div>
        </div>
      ` : `<section class="grammar-card" style="margin-top:14px;"><p>Tidak ada Kotoba berkanji khusus pada Bab ${state.kanjiBab}.</p></section>`}
    `;

    const ctrl = activeWord && kStrokes[state.kanjiChar] ? mountDesktopStrokeWriter({
      stageId: "kanjiWriterStage",
      statusId: "kanjiWriterStatus",
      char: state.kanjiChar,
      charData: kStrokes[state.kanjiChar],
      outline: state.kanjiOutline,
      kind: "kanji",
      onProgressSaved: () => {
        body.querySelectorAll(`[data-kchar="${state.kanjiChar}"], [data-kwordchar$="|${state.kanjiChar}"]`).forEach((el) => {
          el.classList.add("is-mastered");
        });
      }
    }) : null;
    if (ctrl) ctrl.startQuiz();

    const btnAnim = document.getElementById("btnKanjiAnimate");
    if (btnAnim && ctrl && ctrl.writer) {
      btnAnim.addEventListener("click", () => {
        ctrl.setStatus("▶️ Menampilkan animasi urutan goresan Kanji...");
        ctrl.writer.animateCharacter({ onComplete: () => ctrl.startQuiz() });
      });
    }
    const btnQuiz = document.getElementById("btnKanjiQuiz");
    if (btnQuiz && ctrl) btnQuiz.addEventListener("click", () => ctrl.startQuiz());
    const btnOut = document.getElementById("btnKanjiOutline");
    if (btnOut) btnOut.addEventListener("click", () => {
      state.kanjiOutline = !state.kanjiOutline;
      renderKanaView();
    });
    bindCommonKanjiMode();
    body.querySelectorAll("[data-kjwmode]").forEach((btn) => btn.addEventListener("click", () => {
      state.kanjiWriteMode = btn.dataset.kjwmode;
      renderKanaView();
    }));

    body.querySelectorAll("[data-kbab]").forEach((btn) => btn.addEventListener("click", () => {
      state.kanjiBab = Number(btn.dataset.kbab) || 1;
      const list = (kData.byBab && kData.byBab[String(state.kanjiBab)]) || [];
      if (list[0]) {
        state.kanjiWordId = list[0].id;
        state.kanjiChar = (list[0].chars && list[0].chars[0]) || "";
      }
      renderKanaView();
    }));
    body.querySelectorAll("[data-kchar]").forEach((btn) => btn.addEventListener("click", () => {
      state.kanjiChar = btn.dataset.kchar;
      renderKanaView();
    }));
    body.querySelectorAll("[data-kword]").forEach((btn) => btn.addEventListener("click", () => {
      const target = words.find((w) => w.id === btn.dataset.kword);
      if (target) {
        state.kanjiWordId = target.id;
        state.kanjiChar = (target.chars && target.chars.find((c) => kStrokes[c])) || state.kanjiChar;
        renderKanaView();
      }
    }));
    body.querySelectorAll("[data-kwordchar]").forEach((btn) => btn.addEventListener("click", () => {
      const [wid, ch] = String(btn.dataset.kwordchar || "").split("|");
      if (wid) state.kanjiWordId = wid;
      if (ch) state.kanjiChar = ch;
      renderKanaView();
    }));
  }

  return {
    startKanaQuiz,
    openKana,
    fetchLazyAsset,
    renderKanaView
  };
}
