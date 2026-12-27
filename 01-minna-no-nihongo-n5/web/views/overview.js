/**
 * Modul View Overview / Peta Bab 1–25 & Global Kotoba Search N5 (Zero-Build Native ES Module)
 * Diekstrak dari web/app.js (Fase 6):
 * - Ringkasan progres & peta 25 bab Minna no Nihongo I
 * - Kartu Global Search Kotoba (Minna default ON + lazy-load Irodori A1)
 * - Filter arah Semua / JP -> ID / ID -> JP, TTS, & jump+highlight
 *
 * Pola arsitektur: Context Injection (0 circular import ke app.js).
 */
export function createOverviewView(ctx) {
  const {
    esc,
    isKotobaEd2,
    ASSET_VERSION,
    loadVendorScriptOnce,
    sanitizeKotobaSearchDir,
    searchGlobalKotoba
  } = window.MNN_SHARED || {};

  const { state } = ctx;
  const {
    ZONE_META,
    ALL_CHAPTERS,
    KANA_DATA,
    REFERENCES,
    FINAL_EXAM,
    getAllKotoba,
    getRecallAchSummary,
    getSortedChapters,
    getChapter
  } = ctx.data;
  const {
    ensureProfileKotoba,
    activeProfile,
    isDiagnosticUnlocked,
    isTemanMode,
    persistProfiles,
    persistPrefs,
    isMastered
  } = ctx.storage;
  const { stopKaiwaPlayback, speakJapanese } = ctx.audio;
  const {
    syncRoute,
    openKana,
    openKotobaFlashcard,
    openFinalExam,
    openChapter,
    openReferences
  } = ctx.nav;
  const {
    updateTopProfileLabel,
    updateCheatButtonLabel,
    renderSidebar,
    getFilteredKotobaFlipPool,
    getKotobaGridPageInfo,
    renderKotobaFlipGrid,
    openProfileModal
  } = ctx.ui;

  // ===== OVERVIEW PETA BAB 1–25 =====
  function renderOverview() {
    stopKaiwaPlayback();
    state.view = "overview";
    state.selectedNum = null;
    updateCheatButtonLabel();
    syncRoute();
    updateTopProfileLabel();
    renderSidebar();

    const ws = document.getElementById("workspace");
    const prof = activeProfile();
    const teman = isTemanMode();
    const masteredCount = ALL_CHAPTERS.filter((c) => isMastered(c.num)).length;
    const totalPerBabQ = ALL_CHAPTERS.reduce((s, c) => s + c.questions.length, 0);
    const totalRefQ = REFERENCES.reduce((s, r) => s + r.questions.length, 0);
    const grandTotalQ = totalPerBabQ + KANA_DATA.questions.length + totalRefQ + FINAL_EXAM.length;
    const nextTarget = getSortedChapters().find((c) => !isMastered(c.num)) || getChapter(17);

    const groups = teman
      ? [
          { key: "b1-5",   range: [1, 5],   title: "Bagian 1 · Bab 1 – 5 — Fondasi Kalimat, Benda, Tempat, Waktu, & Arah" },
          { key: "b6-10",  range: [6, 10],  title: "Bagian 2 · Bab 6 – 10 — Aktivitas, Memberi-Menerima, Kata Sifat, & Keberadaan" },
          { key: "b11-15", range: [11, 15], title: "Bagian 3 · Bab 11 – 15 — Satuan Hitung, Perbandingan, Keinginan, Bentuk -Te, & Izin" },
          { key: "b16-20", range: [16, 20], title: "Bagian 4 · Bab 16 – 20 — Urutan Aksi, Bentuk -Nai, Kamus, Bentuk -Ta, & Bentuk Biasa" },
          { key: "b21-25", range: [21, 25], title: "Bagian 5 · Bab 21 – 25 — Pendapat, Anak Kalimat, Klausa Waktu/Syarat, & Pengandaian" }
        ]
      : [
          { key: "red",    title: "1. Zona Merah — Skor Tes Lama 0/4 (Prioritas Utama)" },
          { key: "orange", title: "2. Zona Oranye — Skor Tes Lama 1/4 (Termasuk Bab 17 Lengkap + Lab Konjugasi)" },
          { key: "amber",  title: "3. Zona Kuning — Skor Tes Lama 2/4 (Rapikan Detail Konjugasi & Partikel)" },
          { key: "green",  title: "4. Zona Hijau — Skor Tes Lama 3/4–4/4 (Materi Lengkap & Review)" }
        ];

    const groupsHtml = groups.map((g) => {
      const items = teman && g.range
        ? ALL_CHAPTERS.filter((c) => c.num >= g.range[0] && c.num <= g.range[1]).sort((a, b) => a.num - b.num)
        : ALL_CHAPTERS.filter((c) => c.zone === g.key).sort((a, b) => a.num - b.num);
      return `
        <section class="zone-section">
          <div class="zone-section-head">
            <h2>${esc(g.title)}</h2>
            <span class="zone-pill ${teman ? "zone-neutral" : ZONE_META[g.key].cls}">${items.length} bab</span>
          </div>
          <div class="zone-grid">
            ${items.map((ch) => {
              const saved = prof.chapters[ch.num];
              const done = isMastered(ch.num);
              ensureProfileKotoba(prof);
              const kSc = prof.kotoba.chapterScores[ch.num];
              const kRecSc = prof.kotoba.recallChapterScores[ch.num];
              const kDone = !!(kSc && kSc.bestPct >= 80);
              const pillCls = done ? "zone-green" : teman && !saved ? "zone-neutral" : saved && teman ? "zone-amber" : ZONE_META[ch.zone].cls;
              const pillTxt = done
                ? `✓ Tuntas (${saved.bestPct}%)`
                : saved
                ? `Skor terbaik: ${saved.bestPct}%`
                : teman
                ? "Belum dikerjakan"
                : `Tes lama: ${ch.oldScore}`;
              return `
                <button type="button" class="chapter-card" data-open-ch="${ch.num}">
                  <div class="chapter-card-top">
                    <span class="zone-pill ${pillCls}">${pillTxt}</span>
                    <span class="zone-pill ${kDone ? "zone-green" : "zone-neutral"}">
                      ${kSc ? `🃏 ABCD ${kSc.bestPct}%` : `${ch.questions.length} soal`}${kRecSc ? ` · ✍️ ${kRecSc.bestPct}%` : ""}
                    </span>
                  </div>
                  <h3>Bab ${ch.num}: ${esc(ch.title)}</h3>
                  ${!teman ? `<p class="chapter-card-bug">${esc(ch.shortBug)}</p>` : ""}
                  <div class="chapter-card-foot">
                    <span>Materi + Kotoba + Audio 🔊</span>
                    <span>Buka Bab ${ch.num} →</span>
                  </div>
                </button>
              `;
            }).join("")}
          </div>
        </section>
      `;
    }).join("");

    const kanaBest = prof.kana && prof.kana.all ? `${prof.kana.all.bestPct}%` : "40 soal";
    const finalBest = prof.finalExam ? `${prof.finalExam.bestPct}%` : `${FINAL_EXAM.length} soal`;
    const totalKotoba = getAllKotoba().length;
    ensureProfileKotoba(prof);
    const kotobaHafal = prof.kotoba.masteredIds.length;
    const kotobaBabTuntas = ALL_CHAPTERS.filter((c) => prof.kotoba.chapterScores[c.num] && prof.kotoba.chapterScores[c.num].bestPct >= 80).length;
    const recallAch = getRecallAchSummary(prof);
    let irodoriDoneCount = 0;
    let irodoriVerifiedCount = 0;
    const validCandoKeyRe = /^(?:0[1-9]|[1-6][0-9]|7[0-9])$/;
    try {
      const irRaw = JSON.parse(localStorage.getItem("mnn_irodori_a1_v1") || "{}");
      if (irRaw && irRaw.candoDone && typeof irRaw.candoDone === "object" && !Array.isArray(irRaw.candoDone)) {
        irodoriDoneCount = Object.keys(irRaw.candoDone).filter((k) => validCandoKeyRe.test(k) && Boolean(irRaw.candoDone[k])).length;
      }
      if (irRaw && irRaw.candoVerified && typeof irRaw.candoVerified === "object" && !Array.isArray(irRaw.candoVerified)) {
        irodoriVerifiedCount = Object.keys(irRaw.candoVerified).filter((k) => validCandoKeyRe.test(k) && Boolean(irRaw.candoVerified[k])).length;
      }
    } catch {}

    ws.innerHTML = `
      <p class="eyebrow">MINNA NO NIHONGO I · KANA + ${totalKotoba} KOTOBA + BAB 1–25 + ${REFERENCES.length} REFERENSI</p>
      <h1 class="page-title">Studio Belajar Jepang Lengkap, Flashcard Kotoba, Audio 🔊, &amp; Kuis</h1>
      <p class="page-lead">
        Tersimpan otomatis per browser/HP di <code>localStorage</code> (${esc(prof.name)}). Dilengkapi <strong>${totalKotoba} Kotoba Flashcard &amp; Kuis Akhir Kotoba Bab 1–25</strong>, <strong>Hiragana &amp; Katakana</strong>, <strong>25 Rumus Cepat unik</strong>, serta <strong>${grandTotalQ} soal tata bahasa</strong> tanpa batas waktu.
      </p>

      <section class="global-kotoba-box" aria-label="Pencarian Global Kotoba">
        <div class="global-kotoba-head">
          <div>
            <strong>🔍 Global Search Kotoba</strong>
            <span class="global-kotoba-sub">Cari cepat di <strong>Minna N5 (Bab 1–25)</strong> atau aktifkan <strong>+ Irodori A1 (Bab 01–18)</strong>.</span>
          </div>
          <div class="global-kotoba-sources" role="group" aria-label="Sumber Pencarian Kotoba">
            <button type="button" class="filter-chip ${state.overviewSrcMinna ? "is-active" : ""}" id="btnOverviewSrcMinna" aria-pressed="${state.overviewSrcMinna}">📘 Minna (1–25)</button>
            <button type="button" class="filter-chip chip-irodori ${state.overviewSrcIrodori ? "is-active" : ""}" id="btnOverviewSrcIrodori" aria-pressed="${state.overviewSrcIrodori}">🎨 + Irodori A1 (01–18)</button>
          </div>
        </div>
        <div class="global-kotoba-controls">
          <div class="global-kotoba-input-wrap">
            <input type="search" class="kotoba-search-input" id="inpOverviewKotobaSearch" value="${esc(state.overviewKotobaQuery)}" placeholder="🔍 Cari kanji / kana / romaji / arti Indonesia..." aria-label="Cari global kotoba">
            <button type="button" class="global-kotoba-clear" id="btnClearOverviewKotoba" title="Hapus pencarian" ${state.overviewKotobaQuery ? "" : "hidden"}>×</button>
          </div>
          <div class="global-kotoba-dirs" role="group" aria-label="Arah Pencarian">
            <button type="button" class="filter-chip ${state.overviewKotobaDir === "all" ? "is-active" : ""}" data-overview-kdir="all">Semua</button>
            <button type="button" class="filter-chip ${state.overviewKotobaDir === "jp-id" ? "is-active" : ""}" data-overview-kdir="jp-id">JP → ID</button>
            <button type="button" class="filter-chip ${state.overviewKotobaDir === "id-jp" ? "is-active" : ""}" data-overview-kdir="id-jp">ID → JP</button>
          </div>
        </div>
        <div id="overviewGlobalKotobaResults"></div>
      </section>

      <div class="mode-switch-bar">
        <div class="mode-switch-info">
          <strong>Profil Aktif: ${esc(prof.name)}${!teman ? " · 🩺 Mode Diagnostik Pribadi" : ""}</strong>
          <span class="mode-switch-sub">
            ${teman
              ? "Progres kuis, Flashcard Kotoba, & riwayat 50 soal tersimpan lokal otomatis di browser perangkat ini."
              : "Menampilkan zona prioritas & catatan diagnostik pribadi."}
          </span>
        </div>
        <div class="mode-switch-btns">
          ${isDiagnosticUnlocked() ? `
            <button type="button" class="pill-btn ${teman ? "pill-btn-accent" : ""}" id="btnQuickSwitchMode">
              ${teman ? "Aktifkan Mode Diagnostik" : "Kembali ke Tampilan Normal"}
            </button>
          ` : ""}
          <button type="button" class="pill-btn" id="btnOverviewProfile">
            👤 Profil, Audio (${state.speechRate}×), &amp; Backup
          </button>
        </div>
      </div>

      <div class="dashboard-summary">
        <div class="summary-card">
          <span class="summary-num">${masteredCount}/${ALL_CHAPTERS.length}</span>
          <span class="summary-label">Bab Tata Bahasa (≥80%)</span>
          <span class="summary-note">25 Rumus Cepat unik</span>
        </div>
        <div class="summary-card">
          <span class="summary-num">${kotobaBabTuntas}/25</span>
          <span class="summary-label">Kuis Kotoba ABCD Tuntas</span>
          <span class="summary-note">Hafal ABCD ${kotobaHafal}/${totalKotoba} kata · 🔥${prof.kotoba.bestStreak}</span>
        </div>
        <div class="summary-card">
          <span class="summary-num">${recallAch.babTuntasCount}/25</span>
          <span class="summary-label">Kotoba Isian (Ketik) · 🏅 ${recallAch.unlockedCount}/${recallAch.totalAchievements}</span>
          <span class="summary-note">Ketik Hafal ${recallAch.masteredCount}/${recallAch.totalCards} kata · Achievement terpisah</span>
        </div>
        <div class="summary-card">
          <span class="summary-num">${grandTotalQ}</span>
          <span class="summary-label">Total Soal Tanpa Timer</span>
          <span class="summary-note">${totalPerBabQ} Bab · ${KANA_DATA.questions.length} Kana · ${totalRefQ} Ref · ${FINAL_EXAM.length} Tes</span>
        </div>
        <div class="summary-card">
          <span class="summary-num">${esc(finalBest)}</span>
          <span class="summary-label">Tes Akhir (Bab 1–25)</span>
          <span class="summary-note">Atur Bab, Timer &amp; Koreksi</span>
        </div>
      </div>

      <div class="cta-banner">
        <div>
          <h2>Lanjut Belajar: Bab ${nextTarget.num} — ${esc(nextTarget.title)}</h2>
          <p>${teman ? "Mainkan Flashcard Kotoba (1.174 kata), kuasai Kana dasar, lanjut Bab 1–25, atau cek 11 Referensi kosakata harian." : esc(nextTarget.shortBug)}</p>
        </div>
        <div style="display: flex; gap: 10px; flex-wrap: wrap;">
          <button type="button" class="btn-primary" id="btnOverviewKotoba">
            🃏 Main Kotoba Flashcard (${totalKotoba} Kata) →
          </button>
          <button type="button" class="btn-secondary" id="btnOverviewFinalExam">
            🎯 Atur Tes Akhir (1–25)
          </button>
          <button type="button" class="btn-secondary" id="btnOverviewKana">
            あ/ア Kana Dasar
          </button>
          <button type="button" class="btn-secondary" id="btnQuickBab17">
            Bab 17 (+ Lab Konjugasi)
          </button>
          <button type="button" class="btn-secondary" id="btnStartNext">
            Lanjut Bab ${nextTarget.num}
          </button>
          <button type="button" class="btn-secondary" id="btnOverviewRefs">
            ${REFERENCES.length} Referensi N5
          </button>
        </div>
      </div>

      <a class="irodori-entry-card" id="cardOverviewIrodori" href="./irodori/">
        <div class="irodori-entry-info">
          <strong>🎨 Irodori A1 · Hidup di Jepang (18 Bab · 79 Can-do)</strong>
          <span>Jalur pendamping praktis berbasis situasi nyata hidup &amp; kerja — penyimpanan progres terpisah dari JLPT Minna N5.</span>
        </div>
        <div class="irodori-entry-right">
          <span class="irodori-entry-badge">${irodoriVerifiedCount > 0 ? `✅ ${irodoriVerifiedCount} Teruji · ` : ""}${irodoriDoneCount} / 79 Can-do</span>
          <span class="irodori-entry-cta">Buka Irodori A1 →</span>
        </div>
      </a>

      ${groupsHtml}
    `;

    const btnQuickSwitch = document.getElementById("btnQuickSwitchMode");
    if (btnQuickSwitch) {
      btnQuickSwitch.addEventListener("click", () => {
        activeProfile().userMode = isTemanMode() ? "perbaikan" : "teman";
        state.sortMode = isTemanMode() ? "book" : "priority";
        persistProfiles();
        persistPrefs();
        renderOverview();
      });
    }
    document.getElementById("btnOverviewProfile").addEventListener("click", () => openProfileModal());
    document.getElementById("btnOverviewKotoba").addEventListener("click", () => openKotobaFlashcard(String(nextTarget.num || 1)));
    document.getElementById("btnOverviewFinalExam").addEventListener("click", () => openFinalExam());
    document.getElementById("btnOverviewKana").addEventListener("click", () => openKana("hiragana"));
    document.getElementById("btnQuickBab17").addEventListener("click", () => openChapter(17, "materi"));
    document.getElementById("btnStartNext").addEventListener("click", () => openChapter(nextTarget.num, "materi"));
    document.getElementById("btnOverviewRefs").addEventListener("click", () => openReferences(state.selectedRefId, "materi"));
    ws.querySelectorAll("[data-open-ch]").forEach((btn) => {
      btn.addEventListener("click", () => openChapter(Number(btn.dataset.openCh), "materi"));
    });

    // Global Search Kotoba handlers on Peta Bab
    renderOverviewKotobaResults();
    const inpOvSearch = document.getElementById("inpOverviewKotobaSearch");
    const btnClearOv = document.getElementById("btnClearOverviewKotoba");
    if (inpOvSearch) {
      inpOvSearch.addEventListener("input", () => {
        state.overviewKotobaQuery = inpOvSearch.value;
        state.overviewKotobaShowAll = false;
        if (btnClearOv) btnClearOv.hidden = !state.overviewKotobaQuery;
        renderOverviewKotobaResults();
      });
    }
    if (btnClearOv) {
      btnClearOv.addEventListener("click", () => {
        state.overviewKotobaQuery = "";
        state.overviewKotobaShowAll = false;
        if (inpOvSearch) { inpOvSearch.value = ""; inpOvSearch.focus(); }
        btnClearOv.hidden = true;
        renderOverviewKotobaResults();
      });
    }
    const btnSrcMinna = document.getElementById("btnOverviewSrcMinna");
    if (btnSrcMinna) {
      btnSrcMinna.addEventListener("click", () => {
        if (state.overviewSrcMinna && !state.overviewSrcIrodori) {
          state.overviewSrcMinna = false;
          state.overviewSrcIrodori = true;
          ensureOverviewIrodoriVocab();
        } else {
          state.overviewSrcMinna = !state.overviewSrcMinna;
        }
        state.overviewKotobaShowAll = false;
        renderOverview();
      });
    }
    const btnSrcIrodori = document.getElementById("btnOverviewSrcIrodori");
    if (btnSrcIrodori) {
      btnSrcIrodori.addEventListener("click", () => {
        if (state.overviewSrcIrodori && !state.overviewSrcMinna) {
          state.overviewSrcIrodori = false;
          state.overviewSrcMinna = true;
        } else {
          state.overviewSrcIrodori = !state.overviewSrcIrodori;
        }
        state.overviewKotobaShowAll = false;
        if (state.overviewSrcIrodori) ensureOverviewIrodoriVocab();
        renderOverview();
      });
    }
    ws.querySelectorAll("[data-overview-kdir]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.overviewKotobaDir = sanitizeKotobaSearchDir(btn.dataset.overviewKdir);
        ws.querySelectorAll("[data-overview-kdir]").forEach((b) => {
          b.classList.toggle("is-active", b.dataset.overviewKdir === state.overviewKotobaDir);
        });
        renderOverviewKotobaResults();
      });
    });
  }

  function flattenIrodoriA1Vocab() {
    const raw = window.MNN_IRODORI_A1_VOCAB;
    if (!raw || typeof raw !== "object") return [];
    const out = [];
    for (let bab = 1; bab <= 18; bab++) {
      const groups = Array.isArray(raw[bab]) ? raw[bab] : [];
      groups.forEach((g, gi) => {
        const items = Array.isArray(g && g.items) ? g.items : [];
        items.forEach((it, ii) => {
          if (!it || !it.jp) return;
          out.push({
            uid: `ir-a1-${bab}-${gi}-${ii}`,
            bab,
            jp: String(it.jp),
            kana: String(it.jp),
            romaji: String(it.romaji || ""),
            arti: String(it.id || ""),
            audio: String(it.audio || it.jp),
            emoji: String(it.emoji || ""),
            kind: it.kind === "statement" ? "Ungkapan" : "Kata",
            group: String((g && g.group) || "")
          });
        });
      });
    }
    return out;
  }

  function ensureOverviewIrodoriVocab() {
    if (window.MNN_IRODORI_A1_VOCAB) {
      state.irodoriVocabLoading = false;
      state.irodoriVocabError = false;
      return;
    }
    if (state.irodoriVocabLoading) return;
    state.irodoriVocabLoading = true;
    state.irodoriVocabError = false;
    loadVendorScriptOnce(
      `./irodori/data/irodori-vocab.js?v=${encodeURIComponent(ASSET_VERSION || "")}`,
      () => Boolean(window.MNN_IRODORI_A1_VOCAB)
    )
      .then((ok) => {
        state.irodoriVocabLoading = false;
        state.irodoriVocabError = !ok && !window.MNN_IRODORI_A1_VOCAB;
        if (state.view === "overview") renderOverviewKotobaResults();
      })
      .catch(() => {
        state.irodoriVocabLoading = false;
        state.irodoriVocabError = true;
        if (state.view === "overview") renderOverviewKotobaResults();
      });
  }

  function jumpToMinnaKotobaWord(bab, wordId) {
    state.kotobaFocusId = wordId || "";
    state.kotobaPoolFilter = "all";
    state.kotobaGridFilter = "all";
    state.kotobaSearchGlobal = false;
    openKotobaFlashcard(String(bab), "flip");
    const pool = getFilteredKotobaFlipPool();
    const idx = pool.findIndex((x) => x.id === wordId);
    if (idx >= 0) {
      const { perPage } = getKotobaGridPageInfo(pool);
      state.kotobaGridPage = Math.floor(idx / Math.max(1, perPage));
      renderKotobaFlipGrid();
      setTimeout(() => {
        const el = document.querySelector(`[data-kcard-wrap="${CSS && CSS.escape ? CSS.escape(wordId) : wordId}"]`);
        if (el && typeof el.scrollIntoView === "function") el.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 40);
    }
  }

  function renderOverviewKotobaResults() {
    const box = document.getElementById("overviewGlobalKotobaResults");
    if (!box) return;
    const q = (state.overviewKotobaQuery || "").trim();
    const dir = sanitizeKotobaSearchDir(state.overviewKotobaDir);
    const limitVal = state.overviewKotobaShowAll ? 0 : 20;

    if (!q) {
      if (state.overviewSrcIrodori && state.irodoriVocabLoading) {
        box.innerHTML = `<div class="global-kotoba-status">⏳ Memuat kosakata Irodori A1 (Bab 01–18)…</div>`;
      } else if (state.overviewSrcIrodori && state.irodoriVocabError) {
        box.innerHTML = `<div class="global-kotoba-status is-error">⚠️ Gagal memuat data Irodori A1 (periksa koneksi / cache offline).</div>`;
      } else {
        box.innerHTML = "";
      }
      return;
    }

    const sections = [];
    let totalAll = 0;
    let anyMore = false;

    if (state.overviewSrcMinna) {
      const pool = state.showEd1Archive ? getAllKotoba() : getAllKotoba().filter(isKotobaEd2);
      const res = searchGlobalKotoba(pool, q, { dir, limit: limitVal });
      totalAll += res.total;
      if (res.hasMore) anyMore = true;
      sections.push(`
        <div class="global-kotoba-group">
          <div class="global-kotoba-group-head">
            <span>📘 Minna N5 · Bab 1–25</span>
            <span class="zone-pill ${res.total > 0 ? "zone-green" : "zone-neutral"}">${res.total} hasil</span>
          </div>
          ${res.total === 0 ? `<div class="global-kotoba-empty">Tidak ditemukan di Minna N5 untuk arah <strong>${dir === "jp-id" ? "JP → ID" : dir === "id-jp" ? "ID → JP" : "Semua"}</strong>.</div>` : `
            <div class="global-kotoba-grid">
              ${res.results.map((w) => `
                <article class="global-kotoba-item">
                  <div class="global-kotoba-item-top">
                    <span class="gkb-badge gkb-badge-minna">📘 Minna · Bab ${w.bab}</span>
                    <button type="button" class="tts-btn tts-btn-sm" data-gk-speak="${esc(w.kana)}" aria-label="Putar audio">🔊</button>
                  </div>
                  <div class="global-kotoba-jp">
                    ${w.emoji && state.kotobaEmojiSize !== "off" ? `<span aria-hidden="true">${w.emoji}</span> ` : ""}
                    <span>${esc(w.kana)}</span>
                    ${w.kanji ? `<span class="global-kotoba-kanji">(${esc(w.kanji)})</span>` : ""}
                  </div>
                  ${state.showRomaji && w.romaji ? `<div class="global-kotoba-romaji">${esc(w.romaji)}</div>` : ""}
                  <div class="global-kotoba-arti">${esc(w.arti)}</div>
                  <button type="button" class="global-kotoba-link" data-gk-open-minna="${w.bab}" data-gk-word-id="${esc(w.id)}">Buka di Kotoba Bab ${w.bab} →</button>
                </article>
              `).join("")}
            </div>
          `}
        </div>
      `);
    }

    if (state.overviewSrcIrodori) {
      if (state.irodoriVocabLoading) {
        sections.push(`<div class="global-kotoba-status">⏳ Memuat kosakata Irodori A1 (Bab 01–18)…</div>`);
      } else if (state.irodoriVocabError) {
        sections.push(`<div class="global-kotoba-status is-error">⚠️ Gagal memuat data Irodori A1. Coba matikan &amp; nyalakan lagi toggle <strong>🎨 + Irodori A1</strong>.</div>`);
      } else {
        const irPool = flattenIrodoriA1Vocab();
        const res = searchGlobalKotoba(irPool, q, { dir, limit: limitVal });
        totalAll += res.total;
        if (res.hasMore) anyMore = true;
        sections.push(`
          <div class="global-kotoba-group">
            <div class="global-kotoba-group-head">
              <span>🎨 Irodori A1 · Bab 01–18</span>
              <span class="zone-pill ${res.total > 0 ? "zone-green" : "zone-neutral"}">${res.total} hasil</span>
            </div>
            ${res.total === 0 ? `<div class="global-kotoba-empty">Tidak ditemukan di Irodori A1 untuk arah <strong>${dir === "jp-id" ? "JP → ID" : dir === "id-jp" ? "ID → JP" : "Semua"}</strong>.</div>` : `
              <div class="global-kotoba-grid">
                ${res.results.map((it) => `
                  <article class="global-kotoba-item is-irodori">
                    <div class="global-kotoba-item-top">
                      <span class="gkb-badge gkb-badge-irodori">🎨 Irodori A1 · Bab ${String(it.bab).padStart(2, "0")}</span>
                      <span class="gkb-kind">${esc(it.kind)}</span>
                      <button type="button" class="tts-btn tts-btn-sm" data-gk-speak="${esc(it.audio || it.jp)}" aria-label="Putar audio">🔊</button>
                    </div>
                    <div class="global-kotoba-jp">
                      ${it.emoji && state.kotobaEmojiSize !== "off" ? `<span aria-hidden="true">${it.emoji}</span> ` : ""}
                      <span>${esc(it.jp)}</span>
                    </div>
                    ${state.showRomaji && it.romaji ? `<div class="global-kotoba-romaji">${esc(it.romaji)}</div>` : ""}
                    <div class="global-kotoba-arti">${esc(it.arti)}</div>
                    <a class="global-kotoba-link" href="./irodori/#/bab/${it.bab}/vocab">Buka Irodori Bab ${it.bab} →</a>
                  </article>
                `).join("")}
              </div>
            `}
          </div>
        `);
      }
    }

    const moreBtnHtml = anyMore && !state.overviewKotobaShowAll
      ? `<div class="global-kotoba-more-wrap"><button type="button" class="pill-btn" id="btnOverviewKotobaShowAll">Tampilkan semua (${totalAll} hasil)</button></div>`
      : "";

    box.innerHTML = sections.join("") + moreBtnHtml;

    box.querySelectorAll("[data-gk-speak]").forEach((btn) => {
      btn.addEventListener("click", () => {
        stopKaiwaPlayback();
        speakJapanese(btn.dataset.gkSpeak, btn);
      });
    });
    box.querySelectorAll("[data-gk-open-minna]").forEach((btn) => {
      btn.addEventListener("click", () => {
        jumpToMinnaKotobaWord(Number(btn.dataset.gkOpenMinna) || 1, btn.dataset.gkWordId || "");
      });
    });
    const btnMore = document.getElementById("btnOverviewKotobaShowAll");
    if (btnMore) {
      btnMore.addEventListener("click", () => {
        state.overviewKotobaShowAll = true;
        renderOverviewKotobaResults();
      });
    }
  }

  return {
    renderOverview
  };
}
