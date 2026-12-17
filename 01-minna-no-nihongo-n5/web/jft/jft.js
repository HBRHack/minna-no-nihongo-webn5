/* JFT-Basic N5 Tryout — Shell Terisolasi, Pre-Flight, Engine CAT 4 Seksi, Skoring 10–250 & Review (Sesi A–C)
 * Tidak memuat app.js / materi bab / kamus agar ruang ujian bebas gangguan.
 */
(function (root) {
  "use strict";

  const JFT_TOTAL_SECONDS = 3600;
  const JFT_LISTENING_MAX_PLAYS = 2;
  const JFT_PASS_SCORE = 200;
  const JFT_MIN_SCORE = 10;
  const JFT_MAX_SCORE = 250;

  const JFT_PACK_PRESETS = Object.freeze([
    {
      id: "pack_1",
      title: "Paket TO 1 — Dasar Seimbang",
      badge: "Tetap · Seed 1",
      mode: "seeded",
      seed: 101,
      desc: "Komposisi tetap seimbang Bab 1–25 untuk simulasi standar atau ukur progres ulang."
    },
    {
      id: "pack_2",
      title: "Paket TO 2 — Situasi Kerja & Harian",
      badge: "Tetap · Seed 2",
      mode: "seeded",
      seed: 202,
      desc: "Fokus percakapan kerja, aturan asrama/toko, memo jadwal, dan pengumuman harian."
    },
    {
      id: "pack_3",
      title: "Paket TO 3 — Tantangan Campuran",
      badge: "Tetap · Seed 3",
      mode: "seeded",
      seed: 303,
      desc: "Pengecoh lebih rapat bergaya ujian resmi dengan prioritas Sesi 3 Dokkai & Choukai."
    },
    {
      id: "smart_rare",
      title: "Acak Pintar — Prioritas Jarang Keluar",
      badge: "Adaptif · 0/N",
      mode: "rare",
      seed: null,
      desc: "Menarik soal yang paling jarang muncul dari ribuan aset N5 agar latihan selalu segar."
    }
  ]);

  const JFT_SECTION_BLUEPRINT = Object.freeze([
    { section: 1, key: "script_vocab", jpTitle: "文字と語彙", title: "Script & Vocabulary", count: 15, source: "Bank + Kotoba + Kanji" },
    { section: 2, key: "conversation", jpTitle: "会話と表現", title: "Conversation & Expression", count: 12, source: "Kaiwa Kasual 20 + Buku" },
    { section: 3, key: "listening", jpTitle: "聴解", title: "Listening Comprehension", count: 12, source: "Choukai N5 (300 Soal)" },
    { section: 4, key: "reading", jpTitle: "読解", title: "Reading Comprehension", count: 12, source: "Dokkai N5 (300 Soal)" }
  ]);

  function isJftDesktopAllowed(deviceInfo, viewportWidth) {
    if (deviceInfo && deviceInfo.isHardPhone) return false;
    const width = Number(viewportWidth);
    if (Number.isFinite(width) && width > 0 && width < 760) return false;
    return true;
  }

  function canEnterAudioGate(st) {
    if (!st || !st.selectedPackId || st.packLocked !== true) return false;
    if (st.assembledPack !== undefined && st.assembledPack !== null) {
      return Boolean(st.assembledPack.validation && st.assembledPack.validation.valid);
    }
    return true;
  }

  function canStartJftExam(st) {
    return Boolean(canEnterAudioGate(st) && st && st.audioTested === true && st.audioConfirmed === true);
  }

  function formatJftClock(totalSec) {
    const s = Math.max(0, Math.floor(Number(totalSec) || 0));
    const mm = String(Math.floor(s / 60)).padStart(2, "0");
    const ss = String(s % 60).padStart(2, "0");
    return `${mm}:${ss}`;
  }

  function canPlayListeningQuestion(playsMap, uid, maxPlays = JFT_LISTENING_MAX_PLAYS) {
    if (!uid) return false;
    const used = Number(playsMap && playsMap[uid]) || 0;
    return used < Math.max(1, Number(maxPlays) || JFT_LISTENING_MAX_PLAYS);
  }

  function canNavigateToQuestion(targetSection, activeSection) {
    return Number(targetSection) === Number(activeSection);
  }

  function computeJftScore(questions, answersMap) {
    const list = Array.isArray(questions) ? questions : [];
    const ans = answersMap && typeof answersMap === "object" ? answersMap : {};
    const sections = JFT_SECTION_BLUEPRINT.map((bp) => {
      const qs = list.filter((q) => Number(q && q.section) === bp.section);
      const correct = qs.filter((q) => Number.isInteger(ans[q.uid]) && ans[q.uid] === q.answer).length;
      const total = qs.length;
      const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
      return {
        section: bp.section,
        key: bp.key,
        jpTitle: bp.jpTitle,
        title: bp.title,
        correct,
        total,
        pct,
        ratio: total > 0 ? correct / total : 0
      };
    });

    const activeSecs = sections.filter((s) => s.total > 0);
    const avgRatio = activeSecs.length > 0
      ? activeSecs.reduce((sum, s) => sum + s.ratio, 0) / activeSecs.length
      : 0;
    const scaledScore = Math.max(
      JFT_MIN_SCORE,
      Math.min(JFT_MAX_SCORE, Math.round(JFT_MIN_SCORE + avgRatio * (JFT_MAX_SCORE - JFT_MIN_SCORE)))
    );
    const passed = scaledScore >= JFT_PASS_SCORE;
    const totalCorrect = sections.reduce((sum, s) => sum + s.correct, 0);
    const totalQuestions = sections.reduce((sum, s) => sum + s.total, 0);
    const rawPct = totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0;

    const babStats = new Map();
    list.forEach((q) => {
      const b = Number(q && q.bab);
      if (!Number.isInteger(b) || b < 1 || b > 25) return;
      const rec = babStats.get(b) || { bab: b, wrongCount: 0, totalCount: 0 };
      rec.totalCount += 1;
      const ok = Number.isInteger(ans[q.uid]) && ans[q.uid] === q.answer;
      if (!ok) rec.wrongCount += 1;
      babStats.set(b, rec);
    });
    const weakBabs = [...babStats.values()]
      .filter((x) => x.wrongCount > 0)
      .sort((a, b) => (b.wrongCount - a.wrongCount) || (a.bab - b.bab))
      .slice(0, 5);

    return {
      scaledScore,
      passed,
      passScore: JFT_PASS_SCORE,
      totalCorrect,
      totalQuestions,
      rawPct,
      sections: sections.map(({ ratio, ...rest }) => rest),
      weakBabs
    };
  }

  const shared = (root && root.MNN_SHARED) || (typeof require === "function" ? require("../shared-core.js") : null);

  const SHELL_API = {
    JFT_TOTAL_SECONDS,
    JFT_LISTENING_MAX_PLAYS,
    JFT_PASS_SCORE,
    JFT_MIN_SCORE,
    JFT_MAX_SCORE,
    JFT_PACK_PRESETS,
    JFT_SECTION_BLUEPRINT,
    isJftDesktopAllowed,
    canEnterAudioGate,
    canStartJftExam,
    formatJftClock,
    canPlayListeningQuestion,
    canNavigateToQuestion,
    computeJftScore
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = SHELL_API;
  }
  if (root) {
    root.MNN_JFT_SHELL = SHELL_API;
  }

  if (typeof document === "undefined" || typeof window === "undefined") {
    return;
  }

  const STORAGE_PROFILES_V3 = "mnn_profiles_v3";
  const STORAGE_PREFS_V3 = "mnn_prefs_v3";
  const STORAGE_THEME = "mnn_theme_mode_v1";

  const state = {
    phase: "select_pack", // "select_pack" | "audio_gate" | "exam" | "result"
    selectedPackId: "pack_1",
    packLocked: false,
    lockedPackSnapshot: null,
    assembledPack: null,
    packAssembleError: "",
    audioTested: false,
    audioConfirmed: false,
    audioIssueReported: false,
    audioPlaying: false,
    audioStatusText: "",
    theme: "dark",
    // Sesi C CAT runtime state
    activeSection: 1,
    activeUid: "",
    answers: {},
    flagged: new Set(),
    listeningPlays: {},
    remainingSec: JFT_TOTAL_SECONDS,
    startedAt: 0,
    pendingLockConfirm: false,
    examResult: null,
    reviewFilter: "all", // "all" | "wrong" | "sec1".."sec4"
    savedBanner: ""
  };

  let speakToken = 0;
  let safetyTimer = null;
  let watchdogTimer = null;
  let gapTimer = null;
  let queueTimer = null;
  let examIntervalId = null;

  function clearAudioTimers() {
    if (safetyTimer) { clearTimeout(safetyTimer); safetyTimer = null; }
    if (watchdogTimer) { clearTimeout(watchdogTimer); watchdogTimer = null; }
    if (gapTimer) { clearTimeout(gapTimer); gapTimer = null; }
    if (queueTimer) { clearTimeout(queueTimer); queueTimer = null; }
  }

  function stopExamTimer() {
    if (examIntervalId) {
      clearInterval(examIntervalId);
      examIntervalId = null;
    }
  }

  function stopJftAudio() {
    speakToken += 1;
    clearAudioTimers();
    state.audioPlaying = false;
    if ("speechSynthesis" in window && window.speechSynthesis && typeof window.speechSynthesis.cancel === "function") {
      try { window.speechSynthesis.cancel(); } catch {}
    }
  }

  function readProfileStore() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_PROFILES_V3) || "null");
      if (raw && typeof raw === "object" && raw.profiles && typeof raw.profiles === "object") return raw;
    } catch {}
    return null;
  }

  function readActiveProfileName() {
    const raw = readProfileStore();
    if (raw && raw.activeId && raw.profiles[raw.activeId]) {
      return raw.profiles[raw.activeId].name || "Tamu";
    }
    return "Tamu";
  }

  function readProfileJftSeenCounts() {
    const raw = readProfileStore();
    if (raw && raw.activeId && raw.profiles[raw.activeId]) {
      const sc = raw.profiles[raw.activeId].jftSeenCounts;
      return sc && typeof sc === "object" && !Array.isArray(sc) ? sc : {};
    }
    return {};
  }

  function persistJftResultToProfile(pack, score, durationSec, finishReason) {
    try {
      let store = readProfileStore();
      if (!store) {
        store = {
          activeId: "default",
          profiles: {
            default: { id: "default", name: "Pembelajar", chapters: {}, history: [] }
          }
        };
      }
      const prof = store.profiles[store.activeId] || Object.values(store.profiles)[0];
      if (!prof) return false;
      if (shared && typeof shared.ensureExtendedProfileFields === "function") {
        shared.ensureExtendedProfileFields(prof);
      } else {
        if (!Array.isArray(prof.jftHistory)) prof.jftHistory = [];
        if (!prof.jftSeenCounts || typeof prof.jftSeenCounts !== "object") prof.jftSeenCounts = {};
      }
      (pack && Array.isArray(pack.questions) ? pack.questions : []).forEach((q) => {
        if (q && q.sourceId) {
          prof.jftSeenCounts[q.sourceId] = (Number(prof.jftSeenCounts[q.sourceId]) || 0) + 1;
        }
      });
      prof.jftHistory.unshift({
        id: `jft_${Date.now()}`,
        ts: Date.now(),
        presetId: pack.presetId,
        packTitle: pack.title,
        scaledScore: score.scaledScore,
        passed: score.passed,
        totalCorrect: score.totalCorrect,
        totalQuestions: score.totalQuestions,
        rawPct: score.rawPct,
        durationSec,
        finishReason,
        sections: score.sections
      });
      if (prof.jftHistory.length > 30) prof.jftHistory = prof.jftHistory.slice(0, 30);

      if (shared && typeof shared.recordProfileHistory === "function") {
        shared.recordProfileHistory(prof, {
          kind: "jft_to",
          scope: pack.presetId,
          label: `JFT N5 TO (${pack.title}) — Skor ${score.scaledScore}/250`,
          correct: score.totalCorrect,
          total: score.totalQuestions,
          pct: Math.round((score.scaledScore / JFT_MAX_SCORE) * 100)
        });
      }
      localStorage.setItem(STORAGE_PROFILES_V3, JSON.stringify(store));
      return true;
    } catch {
      return false;
    }
  }

  function readWindowPools() {
    return {
      bankByBab: window.MNN_BANK || {},
      kotobaByBab: window.MNN_KOTOBA || {},
      kanjiDeck: window.MNN_N5_KANJI_DECK || [],
      kaiwaCasual: window.MNN_KAIWA_CASUAL || [],
      kaiwaBookQuiz: window.MNN_KAIWA_BOOK_QUIZ || {},
      choukaiByBab: window.MNN_CHOUKAI || {},
      dokkaiByBab: window.MNN_DOKKAI || {}
    };
  }

  function formatPackSummaryText(pack) {
    if (!pack || !pack.summary) return "51 soal (15 + 12 + 12 + 12)";
    const s = pack.summary.sections || {};
    return `${pack.summary.total} soal · ${s[1] || 0}+${s[2] || 0}+${s[3] || 0}+${s[4] || 0} · ${pack.summary.readingPassages || 3} bacaan`;
  }

  function readSavedAudioPrefs() {
    try {
      const prefs = JSON.parse(localStorage.getItem(STORAGE_PREFS_V3) || "{}") || {};
      return {
        speechRate: Number(prefs.speechRate) === 0.75 ? 0.75 : 1.0,
        voiceSwapGender: Boolean(prefs.voiceSwapGender),
        voiceMaleURI: prefs.voiceMaleURI || "",
        voiceFemaleURI: prefs.voiceFemaleURI || ""
      };
    } catch {
      return { speechRate: 1.0, voiceSwapGender: false, voiceMaleURI: "", voiceFemaleURI: "" };
    }
  }

  function applyTheme(nextTheme) {
    state.theme = nextTheme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", state.theme);
    try { localStorage.setItem(STORAGE_THEME, state.theme); } catch {}
    const btn = document.getElementById("btnJftTheme");
    if (btn) {
      btn.setAttribute("aria-pressed", state.theme === "dark" ? "true" : "false");
      btn.textContent = state.theme === "dark" ? "🌙 Gelap" : "☀️ Terang";
    }
  }

  function esc(val) {
    if (shared && typeof shared.esc === "function") return shared.esc(val);
    return String(val == null ? "" : val)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function stripFurigana(val) {
    if (shared && typeof shared.stripFuriganaMarkup === "function") return shared.stripFuriganaMarkup(val);
    return String(val || "").replace(/([0-9０-９,]*[\u4e00-\u9faf々ヶ]+)\[([\u3040-\u309f\u30a0-\u30ffー・]+)\]/g, "$1");
  }

  function formatJpHtml(val) {
    if (shared && typeof shared.formatJpHtml === "function") return shared.formatJpHtml(val);
    return esc(val);
  }

  function formatPromptHtml(val) {
    if (shared && typeof shared.formatPromptHtml === "function") return shared.formatPromptHtml(val);
    return formatJpHtml(val);
  }

  function toTtsText(val) {
    if (shared && typeof shared.cleanJpSpeech === "function") return shared.cleanJpSpeech(val);
    return stripFurigana(val);
  }

  function syncTopChrome(desktopAllowed) {
    const badge = document.getElementById("jftProfileBadge");
    if (badge) badge.textContent = `👤 Profil: ${readActiveProfileName()}`;
    const exitLink = document.getElementById("jftExitLink");
    if (exitLink) {
      const locked = desktopAllowed && state.phase === "exam";
      exitLink.hidden = locked;
      exitLink.setAttribute("aria-hidden", locked ? "true" : "false");
    }
  }

  function renderStepperHtml() {
    const s1 = state.phase === "select_pack" ? "is-active" : "is-done";
    const s2 = state.phase === "audio_gate" ? "is-active" : (state.phase === "exam" || state.phase === "result") ? "is-done" : "";
    const s3 = state.phase === "exam" ? "is-active" : state.phase === "result" ? "is-done" : "";
    const s4 = state.phase === "result" ? "is-active" : "";
    return `
      <div class="jft-stepper" aria-label="Tahapan Tryout JFT N5">
        <div class="jft-step ${s1}">1. Ambil Paket Soal</div>
        <div class="jft-step ${s2}">2. Peringatan &amp; Tes Audio</div>
        <div class="jft-step ${s3}">3. Ruang Ujian CAT (60m)</div>
        <div class="jft-step ${s4}">4. Hasil 10–250 &amp; PDF</div>
      </div>
    `;
  }

  function renderMobileGuard(deviceInfo) {
    const reason = deviceInfo && deviceInfo.isHardPhone
      ? "Perangkat terdeteksi sebagai ponsel (HP)."
      : "Lebar layar terlalu sempit (< 760px) untuk ruang ujian CAT 4 seksi.";
    return `
      <section class="jft-card">
        <span class="jft-pill">💻 Khusus Desktop / PC</span>
        <h1 style="margin-top:12px;">Simulasi JFT N5 TO Hanya Tersedia di Desktop / PC</h1>
        <p class="jft-muted">${esc(reason)} Untuk menjaga kenyamanan membaca naskah Reading, peta 51 nomor CAT, dan lockdown ujian 60 menit, fitur ini tidak tersedia di tampilan HP/Mobile.</p>
        <div class="jft-banner is-warn">
          <strong>Info:</strong> Di Mode Mobile N5 kamu tetap dapat berlatih seluruh materi harian (Kotoba, Kuis Modul, Kaiwa Kasual 20 skenario, Choukai 3 Sesi, Dokkai 3 Sesi, &amp; Kanji).
        </div>
        <div class="jft-actions">
          <a class="jft-btn jft-btn-primary" href="../mobile/">📱 Kembali ke Mode Mobile N5</a>
          <a class="jft-btn" href="../?mode=desktop#/">🖥️ Buka Studio Desktop (jika di Tablet/PC)</a>
        </div>
      </section>
    `;
  }

  function renderSelectPackStage() {
    const totalCount = JFT_SECTION_BLUEPRINT.reduce((acc, s) => acc + s.count, 0);
    const activePack = JFT_PACK_PRESETS.find((p) => p.id === state.selectedPackId) || JFT_PACK_PRESETS[0];
    return `
      ${renderStepperHtml()}
      <section class="jft-card">
        <div class="jft-top-actions" style="margin-bottom:10px;">
          <span class="jft-pill is-accent">Tahap 1 · Wajib Ambil Paket Soal Dulu</span>
          <span class="jft-pill">Total ${totalCount} Soal · 60 Menit</span>
        </div>
        <h1>Pilih &amp; Ambil Paket Soal JFT-Basic N5 TO</h1>
        <p class="jft-muted">Sebelum ujian dimulai, pilih paket soal dan kunci komposisinya. Mode ini terisolasi dari materi/kamus sehingga setelah ujian berjalan kamu tidak dapat berpindah tab belajar.</p>

        <div class="jft-pack-grid" role="radiogroup" aria-label="Pilih paket tryout JFT N5">
          ${JFT_PACK_PRESETS.map((p) => {
            const sel = p.id === state.selectedPackId;
            return `
              <button type="button" class="jft-pack-card ${sel ? "is-selected" : ""}" data-jft-pack="${esc(p.id)}" role="radio" aria-checked="${sel ? "true" : "false"}">
                <div class="jft-top-actions" style="justify-content:space-between; margin-bottom:6px;">
                  <span class="jft-pack-title">${esc(p.title)}</span>
                  <span class="jft-pill ${sel ? "is-accent" : ""}">${esc(p.badge)}</span>
                </div>
                <div class="jft-pack-desc">${esc(p.desc)}</div>
              </button>
            `;
          }).join("")}
        </div>

        <h3 style="margin-bottom:6px;">Komposisi 4 Seksi Resmi JFT-Basic (Materi N5 Bab 1–25)</h3>
        <div class="jft-blueprint-grid">
          ${JFT_SECTION_BLUEPRINT.map((sec) => `
            <div class="jft-sec-box">
              <strong>Seksi ${sec.section}: ${esc(sec.jpTitle)}</strong>
              <span>${esc(sec.title)}</span>
              <span>${sec.count} soal · ${esc(sec.source)}</span>
            </div>
          `).join("")}
        </div>

        <div class="jft-banner is-warn">
          <strong>Paket terpilih:</strong> ${esc(activePack.title)}. Mengunci paket ini akan merakit 51 soal dari aset N5 lalu membawamu ke <strong>Tahap 2 (Peringatan &amp; Tes Audio Wajib)</strong>.
        </div>

        ${state.packAssembleError ? `<div class="jft-banner is-danger" role="alert"><strong>⚠️ Gagal merakit paket soal:</strong> ${esc(state.packAssembleError)}</div>` : ""}

        <div class="jft-actions">
          <button type="button" class="jft-btn jft-btn-primary" id="btnLockJftPack">📦 Ambil &amp; Kunci Paket Soal TO →</button>
        </div>
      </section>
    `;
  }

  function renderAudioGateStage() {
    const support = shared && typeof shared.assessN5AudioSupport === "function"
      ? shared.assessN5AudioSupport(window)
      : { supported: false, hasJaVoice: false, status: "unsupported", hardWarn: true, voiceLabel: "Web Speech API tidak tersedia" };
    const pack = state.lockedPackSnapshot || JFT_PACK_PRESETS[0];
    const toneClass = !support.supported || support.status === "no_jp_voice" ? "is-danger" : support.hasJaVoice ? "is-ok" : "is-warn";

    return `
      ${renderStepperHtml()}
      <section class="jft-card">
        <div class="jft-top-actions" style="margin-bottom:10px;">
          <span class="jft-pill is-ok">✓ Paket Terkunci: ${esc(pack.title)}</span>
          ${state.assembledPack ? `<span class="jft-pill">${esc(formatPackSummaryText(state.assembledPack))}</span>` : ""}
          <span class="jft-pill is-accent">Tahap 2 · Gerbang Audio Wajib</span>
        </div>
        <h1>🎧 Peringatan &amp; Tes Audio Sebelum JFT N5 TO</h1>
        <p class="jft-muted">Seksi 3 (Listening Comprehension · 12 soal) diputar <strong>tanpa transkrip</strong> dengan batas putar maksimal <strong>2× per soal</strong>. Tidak ada mode bypass transkrip pada Tryout resmi.</p>

        <div class="jft-banner ${toneClass}" role="status">
          <strong>Status Mesin Suara Browser:</strong> ${esc(support.voiceLabel)}
        </div>

        ${(support.hardWarn || state.audioIssueReported) ? `
          <div class="jft-banner is-danger" role="alert">
            <strong>⚠️ Audio Belum Siap / Bermasalah:</strong>
            <ul style="margin:6px 0 0 18px; padding:0;">
              <li>Pastikan volume perangkat aktif dan tab browser tidak dalam mode bisu (<em>muted</em>).</li>
              <li>Pastikan paket suara Bahasa Jepang (<code>ja-JP</code>) terpasang di OS/browser (Chrome / Edge / Safari).</li>
              <li>Jika tetap hening, hentikan di sini dan perbaiki audio perangkat sebelum memulai TO Listening.</li>
            </ul>
          </div>
        ` : ""}

        <div class="jft-actions">
          <button type="button" class="jft-btn jft-btn-primary" id="btnJftTestAudio" ${!support.supported ? "disabled" : ""}>
            ${state.audioPlaying ? "🔊 Memutar Contoh Suara..." : "🔊 Tes Suara Ujian Sekarang"}
          </button>
          <button type="button" class="jft-btn" id="btnJftChangePack">← Ganti Paket Soal</button>
        </div>

        <p class="jft-muted" id="jftAudioStatusMsg" style="margin-top:10px;">
          ${esc(state.audioStatusText || "Klik tombol Tes Suara Ujian Sekarang untuk memutar kalimat contoh: 「こんにちは。テストの音[おと]が 聞[き]こえますか。」")}
        </p>

        ${state.audioTested ? `
          <div class="jft-actions">
            <button type="button" class="jft-btn jft-btn-ok" id="btnJftConfirmAudioOk">✓ Suara Terdengar Jelas → Mulai Ujian (60:00)</button>
            <button type="button" class="jft-btn jft-btn-danger" id="btnJftConfirmAudioFail">✕ Tidak Bunyi / Bermasalah</button>
          </div>
        ` : ""}
      </section>
    `;
  }

  function startJftExamSession() {
    const pack = state.assembledPack;
    if (!pack || !Array.isArray(pack.questions) || !pack.questions.length) return;
    stopJftAudio();
    stopExamTimer();
    state.phase = "exam";
    state.activeSection = 1;
    const firstQ = pack.questions.find((q) => q.section === 1) || pack.questions[0];
    state.activeUid = firstQ.uid;
    state.answers = {};
    state.flagged = new Set();
    state.listeningPlays = {};
    state.remainingSec = JFT_TOTAL_SECONDS;
    state.startedAt = Date.now();
    state.pendingLockConfirm = false;
    state.examResult = null;
    state.reviewFilter = "all";
    state.savedBanner = "";

    examIntervalId = setInterval(() => {
      if (state.phase !== "exam") {
        stopExamTimer();
        return;
      }
      state.remainingSec = Math.max(0, state.remainingSec - 1);
      const clockEl = document.getElementById("jftClockBadge");
      if (clockEl) {
        clockEl.textContent = `⏱️ ${formatJftClock(state.remainingSec)}`;
        clockEl.classList.toggle("is-warn", state.remainingSec <= 600 && state.remainingSec > 300);
        clockEl.classList.toggle("is-danger", state.remainingSec <= 300);
      }
      if (state.remainingSec <= 0) {
        finishJftExam("Waktu 60 menit habis");
      }
    }, 1000);
    render();
  }

  function finishJftExam(reason = "Diselesaikan peserta") {
    if (state.phase !== "exam") return;
    stopJftAudio();
    stopExamTimer();
    const pack = state.assembledPack;
    const qs = (pack && pack.questions) || [];
    const score = computeJftScore(qs, state.answers);
    const durationSec = Math.min(JFT_TOTAL_SECONDS, Math.max(1, JFT_TOTAL_SECONDS - state.remainingSec));
    const saved = persistJftResultToProfile(pack, score, durationSec, reason);
    state.phase = "result";
    state.pendingLockConfirm = false;
    state.examResult = { score, durationSec, finishReason: reason };
    state.savedBanner = saved ? "Tersimpan ke profil & riwayat N5." : "Selesai (gagal menulis ke localStorage).";
    render();
  }

  function speakUtterPromise(text, { gender = "female", slot = 0, prefs, token }) {
    return new Promise((resolve) => {
      if (token !== speakToken) return resolve(false);
      const clean = toTtsText(text);
      if (!clean) return resolve(true);
      const synth = window.speechSynthesis;
      if (!synth || typeof window.SpeechSynthesisUtterance !== "function") return resolve(false);

      const voices = typeof synth.getVoices === "function" ? (synth.getVoices() || []) : [];
      const jaVoices = shared && typeof shared.filterJapaneseVoices === "function" ? shared.filterJapaneseVoices(voices) : [];
      const utter = new window.SpeechSynthesisUtterance(clean);
      utter.lang = "ja-JP";
      const rateBase = (prefs && prefs.speechRate) || 1.0;
      utter.rate = slot > 0 ? Math.max(0.75, rateBase * 0.94) : rateBase;
      const effGender = prefs && prefs.voiceSwapGender ? (gender === "male" ? "female" : "male") : gender;
      utter.pitch = effGender === "male" ? (slot > 0 ? 0.8 : 0.88) : (slot > 0 ? 1.15 : 1.04);

      if (jaVoices.length > 0) {
        const prefUri = effGender === "male" ? prefs && prefs.voiceMaleURI : prefs && prefs.voiceFemaleURI;
        const picked = (prefUri && jaVoices.find((v) => v.voiceURI === prefUri)) || jaVoices[slot % jaVoices.length] || jaVoices[0];
        if (picked) utter.voice = picked;
      }

      let started = false;
      let doneFlag = false;
      const finish = (ok) => {
        if (doneFlag) return;
        doneFlag = true;
        if (safetyTimer) { clearTimeout(safetyTimer); safetyTimer = null; }
        if (watchdogTimer) { clearTimeout(watchdogTimer); watchdogTimer = null; }
        resolve(ok);
      };

      utter.onstart = () => {
        started = true;
        if (watchdogTimer) { clearTimeout(watchdogTimer); watchdogTimer = null; }
      };
      utter.onend = () => finish(true);
      utter.onerror = () => finish(false);

      const wdMs = (shared && shared.N5_AUDIO_STARTUP_WATCHDOG_MS) || 3800;
      watchdogTimer = setTimeout(() => {
        if (!started && !synth.speaking && token === speakToken && !doneFlag) {
          try { if (synth.cancel) synth.cancel(); } catch {}
          finish(false);
        }
      }, wdMs);

      const sfMs = shared && typeof shared.calcN5SpeechSafetyTimeoutMs === "function"
        ? shared.calcN5SpeechSafetyTimeoutMs(clean, utter.rate)
        : 9000;
      safetyTimer = setTimeout(() => finish(true), sfMs);

      if (synth.resume) {
        try { synth.resume(); } catch {}
      }
      try {
        synth.speak(utter);
      } catch {
        finish(false);
      }
    });
  }

  async function playExamListeningQuestion(q) {
    if (!q || !canPlayListeningQuestion(state.listeningPlays, q.uid, JFT_LISTENING_MAX_PLAYS)) return;
    const wasActive = Boolean(state.audioPlaying || (window.speechSynthesis && window.speechSynthesis.speaking));
    stopJftAudio();
    const token = speakToken;
    state.listeningPlays[q.uid] = (Number(state.listeningPlays[q.uid]) || 0) + 1;
    state.audioPlaying = true;
    render();

    if (wasActive) {
      await new Promise((r) => { gapTimer = setTimeout(r, 50); });
    }
    const prefs = readSavedAudioPrefs();
    const queue = [
      ...(Array.isArray(q.audioLines) ? q.audioLines : []).map((l) => ({
        jp: l.jp,
        gender: l.gender || "female",
        slot: Number(l.slot) || 0
      })),
      { jp: q.prompt, gender: "female", slot: 2 }
    ];

    for (const item of queue) {
      if (token !== speakToken || state.phase !== "exam") return;
      const ok = await speakUtterPromise(item.jp, { gender: item.gender, slot: item.slot, prefs, token });
      if (!ok || token !== speakToken) break;
      await new Promise((r) => { queueTimer = setTimeout(r, 260); });
    }

    if (token === speakToken) {
      state.audioPlaying = false;
      render();
    }
  }

  function renderCatExamStage() {
    const pack = state.assembledPack;
    const allQs = (pack && pack.questions) || [];
    const secQs = allQs.filter((q) => q.section === state.activeSection);
    const activeQ = secQs.find((q) => q.uid === state.activeUid) || secQs[0];
    if (!activeQ) return `<section class="jft-card"><p>Soal tidak ditemukan.</p></section>`;
    state.activeUid = activeQ.uid;

    const activeIdxInSec = secQs.findIndex((q) => q.uid === activeQ.uid);
    const secInfo = JFT_SECTION_BLUEPRINT.find((b) => b.section === state.activeSection) || JFT_SECTION_BLUEPRINT[0];
    const answeredInSec = secQs.filter((q) => Number.isInteger(state.answers[q.uid])).length;
    const unansweredInSec = secQs.length - answeredInSec;
    const flaggedQsInSec = secQs.filter((q) => state.flagged && state.flagged.has(q.uid));
    const flaggedInSec = flaggedQsInSec.length;
    const firstUnansweredQ = secQs.find((q) => !Number.isInteger(state.answers[q.uid])) || null;
    const firstFlaggedQ = flaggedQsInSec[0] || null;
    const clockCls = state.remainingSec <= 300 ? "is-danger" : state.remainingSec <= 600 ? "is-warn" : "";
    const pickedOpt = state.answers[activeQ.uid];

    let bodyContentHtml = "";
    if (activeQ.section === 3) {
      const usedPlays = Number(state.listeningPlays[activeQ.uid]) || 0;
      const remPlays = Math.max(0, JFT_LISTENING_MAX_PLAYS - usedPlays);
      const canPlayNow = canPlayListeningQuestion(state.listeningPlays, activeQ.uid, JFT_LISTENING_MAX_PLAYS);
      bodyContentHtml = `
        <div class="jft-listening-box">
          <div class="jft-top-actions" style="justify-content:space-between; margin-bottom:8px;">
            <strong>🎧 Seksi 3 Listening — Dengarkan Dialog &amp; Pertanyaan</strong>
            <span class="jft-pill ${remPlays === 0 ? "" : "is-accent"}">Sisa Putar: ${remPlays} / ${JFT_LISTENING_MAX_PLAYS}</span>
          </div>
          <p class="jft-muted" style="margin:0 0 10px;">Transkrip, situasi, teks pertanyaan, &amp; furigana opsi disembunyikan selama ujian. Maksimal ${JFT_LISTENING_MAX_PLAYS}× putar per soal.</p>
          <div class="jft-actions" style="margin-top:0;">
            ${state.audioPlaying
              ? `<button type="button" class="jft-btn jft-btn-danger" id="btnJftExamStopAudio">⏹️ Hentikan Audio</button>`
              : `<button type="button" class="jft-btn jft-btn-primary" id="btnJftExamPlayAudio" ${!canPlayNow ? "disabled" : ""}>${canPlayNow ? `🎧 Putar Audio Soal (${remPlays}× tersisa)` : "🔒 Batas Putar 2× Habis"}</button>`
            }
          </div>
        </div>
      `;
    } else if (activeQ.section === 4 && Array.isArray(activeQ.passage)) {
      bodyContentHtml = `
        <div class="jft-passage-box" aria-label="Teks Bacaan Reading">
          <div style="font-weight:700; margin-bottom:8px;">📖 ${esc(activeQ.passageTitle || "Bacaan Seksi 4")}</div>
          ${activeQ.passage.map((line, li) => `
            <div class="jft-passage-row">
              <span class="jft-passage-num">${li + 1}</span>
              <div style="flex:1; font-family:'Noto Sans JP',sans-serif; font-size:15.5px;">${formatJpHtml(line.jp)}</div>
            </div>
          `).join("")}
        </div>
        <div class="jft-prompt-jp">${formatPromptHtml(activeQ.prompt)}</div>
      `;
    } else {
      const promptHtml = activeQ.hidePromptFuriganaInExam
        ? esc(stripFurigana(activeQ.prompt))
        : formatPromptHtml(activeQ.prompt);
      bodyContentHtml = `<div class="jft-prompt-jp">${promptHtml}</div>`;
    }

    const optsHtml = (activeQ.options || []).map((opt, oi) => {
      const cls = Number.isInteger(pickedOpt) && pickedOpt === oi ? "jft-opt-btn is-selected" : "jft-opt-btn";
      const optLabelHtml = activeQ.section === 3
        ? esc(stripFurigana(opt.text))
        : formatJpHtml(opt.text);
      return `
        <button type="button" class="${cls}" data-jft-opt="${oi}">
          <span class="jft-opt-letter">${"ABCD"[oi]}</span>
          <span style="font-family:'Noto Sans JP',sans-serif;">${optLabelHtml}</span>
        </button>
      `;
    }).join("");

    const isLastSection = state.activeSection === 4;
    const actionLabel = isLastSection
      ? "✅ Kumpulkan Ujian JFT"
      : `🔒 Kunci Seksi ${state.activeSection} & Lanjut Seksi ${state.activeSection + 1} →`;

    return `
      ${renderStepperHtml()}
      <div class="jft-cat-hud">
        <div>
          <div style="font-size:12px; color:var(--ink-muted); margin-bottom:6px;">🔒 Mode Lockdown · ${esc(pack.title)}</div>
          <div class="jft-sec-tabs" role="tablist" aria-label="Seksi Ujian CAT">
            ${JFT_SECTION_BLUEPRINT.map((b) => {
              const cls = b.section === state.activeSection ? "is-active" : b.section < state.activeSection ? "is-locked-done" : "";
              return `<span class="jft-sec-tab ${cls}">S${b.section}. ${esc(b.title)}${b.section < state.activeSection ? " ✓" : ""}</span>`;
            }).join("")}
          </div>
        </div>
        <div class="jft-clock ${clockCls}" id="jftClockBadge">⏱️ ${formatJftClock(state.remainingSec)}</div>
      </div>

      <div class="jft-cat-layout">
        <section class="jft-card" style="margin-bottom:0;">
          <div class="jft-top-actions" style="justify-content:space-between;">
            <span class="jft-pill is-accent">Seksi ${secInfo.section} (${esc(secInfo.jpTitle)}) · Soal ${activeIdxInSec + 1} / ${secQs.length}</span>
            <button type="button" class="jft-btn ${state.flagged.has(activeQ.uid) ? "jft-btn-warn" : ""}" id="btnJftFlag">
              ${state.flagged.has(activeQ.uid) ? "🚩 Ditandai Ragu" : "🏳️ Tandai Ragu-ragu"}
            </button>
          </div>

          ${bodyContentHtml}
          <div class="jft-opt-list">${optsHtml}</div>

          <div class="jft-actions" style="justify-content:space-between; margin-top:18px;">
            <button type="button" class="jft-btn" id="btnJftPrevQ" ${activeIdxInSec <= 0 ? "disabled" : ""}>← Sebelumnya</button>
            <button type="button" class="jft-btn jft-btn-primary" id="btnJftNextQ" ${activeIdxInSec >= secQs.length - 1 ? "disabled" : ""}>Berikutnya →</button>
          </div>
        </section>

        <aside class="jft-card jft-nav-panel" style="margin-bottom:0;">
          <h3 style="margin-bottom:4px;">Peta Seksi ${state.activeSection}</h3>
          <div class="jft-muted" style="font-size:12.5px;">Terjawab: <strong>${answeredInSec}/${secQs.length}</strong> · 🚩 Ragu: <strong>${flaggedInSec}</strong></div>
          <div class="jft-num-grid">
            ${secQs.map((q, idx) => {
              const cls = [
                "jft-num-btn",
                q.uid === activeQ.uid ? "is-active" : "",
                Number.isInteger(state.answers[q.uid]) ? "is-answered" : "",
                state.flagged.has(q.uid) ? "is-flagged" : ""
              ].filter(Boolean).join(" ");
              return `<button type="button" class="${cls}" data-jft-jump="${esc(q.uid)}">${idx + 1}</button>`;
            }).join("")}
          </div>

          <p class="jft-muted" style="font-size:12px;">Seksi yang sudah dikunci tidak dapat dibuka kembali (aturan CAT).</p>

          <button type="button" class="jft-btn ${isLastSection ? "jft-btn-ok" : "jft-btn-primary"}" id="btnJftAdvanceSection" style="width:100%;">
            ${actionLabel}
          </button>
        </aside>
      </div>

      ${state.pendingLockConfirm ? `
        <div class="jft-modal-overlay" id="jftConfirmModal" role="dialog" aria-modal="true" aria-labelledby="jftConfirmTitle">
          <div class="jft-modal-dialog">
            <span class="jft-pill is-warn">${isLastSection ? "KONFIRMASI SELESAI UJIAN JFT" : `KONFIRMASI KUNCI SEKSI ${state.activeSection}`}</span>
            <h2 id="jftConfirmTitle" style="margin:8px 0 4px;">
              ${isLastSection ? "Apakah kamu yakin ingin mengumpulkan Ujian JFT?" : `Kunci Seksi ${state.activeSection} &amp; lanjut ke Seksi ${state.activeSection + 1}?`}
            </h2>
            <p class="jft-muted" style="margin:0 0 12px;">Seksi yang sudah dikunci tidak dapat dibuka kembali (aturan CAT).</p>

            <div class="jft-banner" style="margin:0 0 8px; padding:10px 12px;">
              <strong>Terjawab di Seksi ${state.activeSection}:</strong> ${answeredInSec} / ${secQs.length} soal
            </div>
            ${unansweredInSec > 0 ? `
              <div class="jft-banner is-warn" style="margin:0 0 8px; padding:10px 12px;">
                ⚠️ Masih ada <strong>${unansweredInSec} soal</strong> belum dijawab di Seksi ${state.activeSection}.
                ${firstUnansweredQ ? `<div style="margin-top:6px;"><button type="button" class="jft-btn" id="btnJftConfirmJumpEmpty" data-jump-uid="${esc(firstUnansweredQ.uid)}" style="padding:5px 10px; font-size:12px;">Cek Soal Kosong #${firstUnansweredQ.number}</button></div>` : ""}
              </div>
            ` : `
              <div class="jft-banner is-ok" style="margin:0 0 8px; padding:10px 12px;">
                ✓ Semua ${secQs.length} soal di Seksi ${state.activeSection} sudah terjawab.
              </div>
            `}
            ${flaggedInSec > 0 ? `
              <div class="jft-banner is-warn" style="margin:0 0 8px; padding:10px 12px;">
                🚩 Masih ada <strong>${flaggedInSec} soal</strong> ditandai Ragu-ragu di Seksi ${state.activeSection}.
                ${firstFlaggedQ ? `<div style="margin-top:6px;"><button type="button" class="jft-btn" id="btnJftConfirmJumpFlag" data-jump-uid="${esc(firstFlaggedQ.uid)}" style="padding:5px 10px; font-size:12px;">Cek Soal Ragu #${firstFlaggedQ.number}</button></div>` : ""}
              </div>
            ` : ""}

            <div class="jft-modal-actions">
              <button type="button" class="jft-btn" id="btnJftCancelAdvance">← Lanjut Kerjakan</button>
              <button type="button" class="jft-btn jft-btn-ok" id="btnJftConfirmAdvance">
                ${isLastSection ? "✓ Ya, Kumpulkan Sekarang" : `🔒 Ya, Kunci &amp; Masuk Seksi ${state.activeSection + 1}`}
              </button>
            </div>
          </div>
        </div>
      ` : ""}
    `;
  }

  function renderResultAndReviewStage() {
    const res = state.examResult;
    const pack = state.assembledPack;
    if (!res || !pack) return "";
    const sc = res.score;
    const allQs = pack.questions || [];
    const flaggedQs = allQs.filter((q) => state.flagged && state.flagged.has(q.uid));
    const filteredQs = allQs.filter((q) => {
      const ok = Number.isInteger(state.answers[q.uid]) && state.answers[q.uid] === q.answer;
      if (state.reviewFilter === "wrong") return !ok;
      if (state.reviewFilter === "flagged") return Boolean(state.flagged && state.flagged.has(q.uid));
      if (/^sec[1-4]$/.test(state.reviewFilter)) return q.section === Number(state.reviewFilter.slice(3));
      return true;
    });

    return `
      ${renderStepperHtml()}
      <section class="jft-card">
        <div class="jft-score-hero">
          <div>
            <div class="jft-top-actions" style="margin-bottom:8px;">
              <span class="jft-pill ${sc.passed ? "is-ok" : "is-accent"}">${sc.passed ? "🎉 合格 · LULUS SIMULASI JFT N5" : "📘 BELUM LULUS (Target ≥ 200)"}</span>
              <span class="jft-pill">${esc(pack.title)}</span>
              <span class="jft-pill">⏱️ ${formatJftClock(res.durationSec)}</span>
            </div>
            <div class="jft-big-score">${sc.scaledScore} <span style="font-size:20px; color:var(--ink-muted);">/ 250</span></div>
            <p class="jft-muted" style="margin:6px 0 0;">Benar Total: <strong>${sc.totalCorrect} / ${sc.totalQuestions} (${sc.rawPct}%)</strong> · ${esc(res.finishReason)} · ${esc(state.savedBanner)}</p>
          </div>
          <div class="jft-actions" style="margin-top:0;">
            <button type="button" class="jft-btn jft-btn-primary" id="btnJftPdfFuture" title="Buka pratinjau dokumen A4 siap cetak / Save as PDF">📄 Pratinjau &amp; Simpan PDF A4</button>
            <button type="button" class="jft-btn" id="btnJftRestartNew">🔁 Mulai Tryout Baru</button>
          </div>
        </div>

        <div class="jft-blueprint-grid" style="margin-top:18px; margin-bottom:0;">
          ${sc.sections.map((s) => `
            <div class="jft-sec-box">
              <strong>S${s.section}. ${esc(s.title)}</strong>
              <span>${s.correct} / ${s.total} benar (${s.pct}%)</span>
              <div class="jft-bar-track"><div class="jft-bar-fill" style="width:${s.pct}%"></div></div>
            </div>
          `).join("")}
        </div>

        ${sc.weakBabs.length > 0 ? `
          <div class="jft-banner is-warn" style="margin-top:14px; margin-bottom:0;">
            <strong>📌 Rekomendasi Bab untuk Diulang:</strong>
            ${sc.weakBabs.map((w) => `<span class="jft-pill" style="margin-left:6px;">Bab ${w.bab} (${w.wrongCount} salah)</span>`).join("")}
          </div>
        ` : ""}
      </section>

      <section class="jft-card">
        <div class="jft-top-actions" style="justify-content:space-between; margin-bottom:14px;">
          <h2 style="margin:0;">📖 Pembahasan Lengkap (${filteredQs.length} / ${allQs.length} Soal)</h2>
          <div class="jft-top-actions">
            ${[
              ["all", "Semua"],
              ["wrong", `Salah Saja (${sc.totalQuestions - sc.totalCorrect})`],
              ["flagged", `🚩 Ragu-ragu (${flaggedQs.length})`],
              ["sec1", "S1 Vocab"],
              ["sec2", "S2 Kaiwa"],
              ["sec3", "S3 Listening"],
              ["sec4", "S4 Reading"]
            ].map(([fid, lbl]) => `
              <button type="button" class="jft-btn ${state.reviewFilter === fid ? "jft-btn-primary" : ""}" data-jft-rfilter="${fid}">${lbl}</button>
            `).join("")}
          </div>
        </div>

        ${filteredQs.map((q) => {
          const picked = state.answers[q.uid];
          const isOk = Number.isInteger(picked) && picked === q.answer;
          const isFlagged = Boolean(state.flagged && state.flagged.has(q.uid));
          return `
            <article class="jft-review-item ${isOk ? "is-ok" : "is-bad"}">
              <div class="jft-top-actions" style="justify-content:space-between; margin-bottom:6px;">
                <span class="jft-pill">#${q.number} · ${esc(q.badge)}</span>
                <div class="jft-top-actions">
                  ${isFlagged ? `<span class="jft-pill is-warn">🚩 Ditandai Ragu</span>` : ""}
                  <span class="jft-pill ${isOk ? "is-ok" : ""}">${isOk ? "✓ Benar" : Number.isInteger(picked) ? `✕ Jawaban Anda: ${"ABCD"[picked]} · Kunci: ${"ABCD"[q.answer]}` : `⚠ Kosong · Kunci: ${"ABCD"[q.answer]}`}</span>
                </div>
              </div>

              ${q.section === 3 && q.situation ? `<div class="jft-muted" style="margin-bottom:6px;"><strong>Situasi:</strong> ${esc(q.situation)}</div>` : ""}
              ${q.section === 3 && q.audioLines && q.audioLines.length ? `
                <div class="jft-passage-box" style="max-height:none; margin-bottom:10px;">
                  <strong>📜 Transkrip Listening:</strong>
                  ${q.audioLines.map((l) => `
                    <div class="jft-passage-row">
                      <span style="font-weight:700; min-width:85px;">${formatJpHtml(l.speaker)}</span>
                      <div style="flex:1;">
                        <div>${formatJpHtml(l.jp)}</div>
                        <div class="jft-muted" style="font-size:12px;">${esc(l.id)}</div>
                      </div>
                    </div>
                  `).join("")}
                </div>
              ` : ""}

              ${q.section === 4 && Array.isArray(q.passage) ? `
                <details style="margin-bottom:10px;">
                  <summary style="cursor:pointer; font-weight:600;">📖 Lihat Teks &amp; Terjemahan Bacaan (${esc(q.passageTitle)})</summary>
                  <div class="jft-passage-box" style="margin-top:8px; max-height:none;">
                    ${q.passage.map((l, li) => `
                      <div class="jft-passage-row">
                        <span class="jft-passage-num">${li + 1}</span>
                        <div style="flex:1;">
                          <div>${formatJpHtml(l.jp)}</div>
                          <div class="jft-muted" style="font-size:12px;">${esc(l.id)}</div>
                        </div>
                      </div>
                    `).join("")}
                  </div>
                </details>
              ` : ""}

              <div class="jft-prompt-jp" style="font-size:16.5px; margin:6px 0;">${formatPromptHtml(q.prompt)}</div>
              ${q.promptId ? `<div class="jft-muted" style="margin-bottom:8px;">🇮🇩 ${esc(q.promptId)}</div>` : ""}

              <div class="jft-banner is-ok" style="padding:10px 12px; margin:8px 0;">
                <strong>⚡ Kunci Cepat:</strong> ${formatJpHtml(q.quickAnswer)}
              </div>
              <div class="jft-muted" style="margin-bottom:6px;">${formatJpHtml(q.explain)}</div>
              <ul class="jft-explain-list">
                ${(q.options || []).map((o, oi) => `
                  <li>
                    <strong>${"ABCD"[oi]}.</strong> ${formatJpHtml(o.text)}${o.romaji ? ` <em>(${esc(o.romaji)})</em>` : ""}${o.idText ? ` — ${esc(o.idText)}` : ""}
                    ${oi === q.answer ? ` <strong style="color:var(--ok);">[✓ KUNCI BENAR]</strong>` : oi === picked ? ` <strong style="color:var(--danger);">[✗ JAWABAN ANDA]</strong>` : ""}
                    <div class="jft-muted" style="font-size:12px;">${formatJpHtml((q.optionExplains || [])[oi] || "")}</div>
                  </li>
                `).join("")}
              </ul>
            </article>
          `;
        }).join("") || `<p class="jft-muted">Tidak ada soal pada filter ini.</p>`}
      </section>
    `;
  }

  function playTestAudioSample() {
    const support = shared && typeof shared.assessN5AudioSupport === "function"
      ? shared.assessN5AudioSupport(window)
      : { supported: false };
    if (!support.supported) {
      state.audioTested = true;
      state.audioIssueReported = true;
      state.audioStatusText = "⚠️ Web Speech API tidak didukung di browser ini.";
      render();
      return;
    }

    const wasActive = Boolean(state.audioPlaying || (window.speechSynthesis && window.speechSynthesis.speaking));
    stopJftAudio();
    const token = speakToken;
    const text = "こんにちは。テストの おとが きこえますか。";
    const prefs = readSavedAudioPrefs();

    state.audioPlaying = true;
    state.audioStatusText = "Memutar contoh suara Jepang: 「こんにちは。テストの おとが きこえますか。」...";
    render();

    const run = async () => {
      if (wasActive) {
        await new Promise((r) => { gapTimer = setTimeout(r, 50); });
      }
      const ok = await speakUtterPromise(text, { gender: "female", slot: 0, prefs, token });
      if (token !== speakToken) return;
      state.audioPlaying = false;
      state.audioTested = true;
      state.audioStatusText = ok
        ? "✓ Contoh audio selesai diputar. Konfirmasi di bawah apakah suara terdengar jelas."
        : "⚠️ Gagal memutar audio. Pastikan suara Bahasa Jepang (ja-JP) aktif.";
      if (!ok) state.audioIssueReported = true;
      render();
    };
    run();
  }

  function render() {
    const container = document.getElementById("jftRoot");
    if (!container) return;

    const deviceInfo = shared && typeof shared.detectDeviceProfile === "function"
      ? shared.detectDeviceProfile()
      : { isHardPhone: false };
    const desktopAllowed = isJftDesktopAllowed(deviceInfo, window.innerWidth);
    syncTopChrome(desktopAllowed);

    if (!desktopAllowed) {
      if (state.phase === "exam") {
        stopJftAudio();
        stopExamTimer();
      }
      container.innerHTML = renderMobileGuard(deviceInfo);
      return;
    }

    if (state.phase === "audio_gate" && canEnterAudioGate(state)) {
      container.innerHTML = renderAudioGateStage();
      wireAudioGateEvents();
      return;
    }

    if (state.phase === "exam" && canStartJftExam(state)) {
      container.innerHTML = renderCatExamStage();
      wireCatExamEvents();
      return;
    }

    if (state.phase === "result" && state.examResult) {
      container.innerHTML = renderResultAndReviewStage();
      wireResultEvents();
      return;
    }

    state.phase = "select_pack";
    container.innerHTML = renderSelectPackStage();
    wireSelectPackEvents();
  }

  function wireSelectPackEvents() {
    document.querySelectorAll("[data-jft-pack]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.selectedPackId = btn.getAttribute("data-jft-pack") || "pack_1";
        render();
      });
    });
    const lockBtn = document.getElementById("btnLockJftPack");
    if (lockBtn) {
      lockBtn.addEventListener("click", () => {
        const picked = JFT_PACK_PRESETS.find((p) => p.id === state.selectedPackId) || JFT_PACK_PRESETS[0];
        const sampler = window.MNN_JFT_SAMPLER;
        if (!sampler || typeof sampler.assembleJftPack !== "function") {
          state.packAssembleError = "Modul jft-sampler.js belum dimuat.";
          render();
          return;
        }
        const pack = sampler.assembleJftPack(picked, readWindowPools(), {
          seenCounts: readProfileJftSeenCounts()
        });
        if (!pack || !pack.validation || !pack.validation.valid) {
          const errs = (pack && pack.validation && pack.validation.errors) || ["Paket gagal divalidasi."];
          state.packAssembleError = errs.slice(0, 3).join(" | ");
          render();
          return;
        }
        state.selectedPackId = picked.id;
        state.packLocked = true;
        state.lockedPackSnapshot = picked;
        state.assembledPack = pack;
        state.packAssembleError = "";
        state.audioTested = false;
        state.audioConfirmed = false;
        state.audioIssueReported = false;
        state.audioStatusText = "";
        state.phase = "audio_gate";
        render();
      });
    }
  }

  function wireAudioGateEvents() {
    const btnTest = document.getElementById("btnJftTestAudio");
    if (btnTest) btnTest.addEventListener("click", playTestAudioSample);

    const btnBack = document.getElementById("btnJftChangePack");
    if (btnBack) {
      btnBack.addEventListener("click", () => {
        stopJftAudio();
        state.packLocked = false;
        state.lockedPackSnapshot = null;
        state.assembledPack = null;
        state.packAssembleError = "";
        state.audioTested = false;
        state.audioConfirmed = false;
        state.audioIssueReported = false;
        state.audioStatusText = "";
        state.phase = "select_pack";
        render();
      });
    }

    const btnOk = document.getElementById("btnJftConfirmAudioOk");
    if (btnOk) {
      btnOk.addEventListener("click", () => {
        stopJftAudio();
        state.audioConfirmed = true;
        if (canStartJftExam(state)) startJftExamSession();
      });
    }

    const btnFail = document.getElementById("btnJftConfirmAudioFail");
    if (btnFail) {
      btnFail.addEventListener("click", () => {
        stopJftAudio();
        state.audioConfirmed = false;
        state.audioIssueReported = true;
        state.audioStatusText = "⚠️ Audio tidak terdengar/bermasalah. Perbaiki perangkat suara sebelum memulai TO.";
        render();
      });
    }
  }

  function wireCatExamEvents() {
    const pack = state.assembledPack;
    const allQs = (pack && pack.questions) || [];
    const secQs = allQs.filter((q) => q.section === state.activeSection);
    const activeQ = secQs.find((q) => q.uid === state.activeUid) || secQs[0];
    const activeIdx = secQs.findIndex((q) => q.uid === activeQ.uid);

    document.querySelectorAll("[data-jft-opt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        stopJftAudio();
        state.answers[activeQ.uid] = Number(btn.getAttribute("data-jft-opt"));
        state.pendingLockConfirm = false;
        render();
      });
    });

    document.querySelectorAll("[data-jft-jump]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const uid = btn.getAttribute("data-jft-jump");
        const target = allQs.find((q) => q.uid === uid);
        if (!target || !canNavigateToQuestion(target.section, state.activeSection)) return;
        stopJftAudio();
        state.activeUid = uid;
        state.pendingLockConfirm = false;
        render();
      });
    });

    const btnPrev = document.getElementById("btnJftPrevQ");
    if (btnPrev && activeIdx > 0) {
      btnPrev.addEventListener("click", () => {
        stopJftAudio();
        state.activeUid = secQs[activeIdx - 1].uid;
        state.pendingLockConfirm = false;
        render();
      });
    }

    const btnNext = document.getElementById("btnJftNextQ");
    if (btnNext && activeIdx < secQs.length - 1) {
      btnNext.addEventListener("click", () => {
        stopJftAudio();
        state.activeUid = secQs[activeIdx + 1].uid;
        state.pendingLockConfirm = false;
        render();
      });
    }

    const btnFlag = document.getElementById("btnJftFlag");
    if (btnFlag) {
      btnFlag.addEventListener("click", () => {
        if (state.flagged.has(activeQ.uid)) state.flagged.delete(activeQ.uid);
        else state.flagged.add(activeQ.uid);
        render();
      });
    }

    const btnPlay = document.getElementById("btnJftExamPlayAudio");
    if (btnPlay) btnPlay.addEventListener("click", () => playExamListeningQuestion(activeQ));

    const btnStop = document.getElementById("btnJftExamStopAudio");
    if (btnStop) btnStop.addEventListener("click", () => { stopJftAudio(); render(); });

    const btnAdv = document.getElementById("btnJftAdvanceSection");
    if (btnAdv) {
      btnAdv.addEventListener("click", () => {
        state.pendingLockConfirm = true;
        render();
      });
    }

    const btnConfAdv = document.getElementById("btnJftConfirmAdvance");
    if (btnConfAdv) {
      btnConfAdv.addEventListener("click", () => {
        stopJftAudio();
        state.pendingLockConfirm = false;
        if (state.activeSection < 4) {
          state.activeSection += 1;
          const nextFirst = allQs.find((q) => q.section === state.activeSection);
          if (nextFirst) state.activeUid = nextFirst.uid;
          render();
        } else {
          finishJftExam("Diselesaikan peserta");
        }
      });
    }

    const btnCancelAdv = document.getElementById("btnJftCancelAdvance");
    if (btnCancelAdv) {
      btnCancelAdv.addEventListener("click", () => {
        state.pendingLockConfirm = false;
        render();
      });
    }

    const jftModal = document.getElementById("jftConfirmModal");
    if (jftModal) {
      jftModal.addEventListener("click", (ev) => {
        if (ev.target === jftModal) {
          state.pendingLockConfirm = false;
          render();
        }
      });
      const btnJumpEmpty = document.getElementById("btnJftConfirmJumpEmpty");
      if (btnJumpEmpty) {
        btnJumpEmpty.addEventListener("click", () => {
          const uid = btnJumpEmpty.getAttribute("data-jump-uid");
          state.pendingLockConfirm = false;
          if (uid) state.activeUid = uid;
          render();
        });
      }
      const btnJumpFlag = document.getElementById("btnJftConfirmJumpFlag");
      if (btnJumpFlag) {
        btnJumpFlag.addEventListener("click", () => {
          const uid = btnJumpFlag.getAttribute("data-jump-uid");
          state.pendingLockConfirm = false;
          if (uid) state.activeUid = uid;
          render();
        });
      }
    }
  }

  function wireResultEvents() {
    document.querySelectorAll("[data-jft-rfilter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.reviewFilter = btn.getAttribute("data-jft-rfilter") || "all";
        render();
      });
    });

    const btnRestart = document.getElementById("btnJftRestartNew");
    if (btnRestart) {
      btnRestart.addEventListener("click", () => {
        stopJftAudio();
        stopExamTimer();
        state.phase = "select_pack";
        state.packLocked = false;
        state.lockedPackSnapshot = null;
        state.assembledPack = null;
        state.packAssembleError = "";
        state.audioTested = false;
        state.audioConfirmed = false;
        state.audioIssueReported = false;
        state.audioStatusText = "";
        state.examResult = null;
        render();
      });
    }

    const btnPdf = document.getElementById("btnJftPdfFuture");
    if (btnPdf) {
      btnPdf.addEventListener("click", () => {
        if (window.MNN_JFT_PDF && typeof window.MNN_JFT_PDF.openPreview === "function") {
          window.MNN_JFT_PDF.openPreview(state.assembledPack, state.examResult, state.answers, readActiveProfileName());
        } else {
          state.savedBanner = "Ekspor PDF Pembahasan A4 akan aktif setelah Sesi D selesai.";
          render();
        }
      });
    }
  }

  function boot() {
    try {
      const savedTheme = localStorage.getItem(STORAGE_THEME);
      applyTheme(savedTheme === "light" ? "light" : "dark");
    } catch {
      applyTheme("dark");
    }

    const themeBtn = document.getElementById("btnJftTheme");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => applyTheme(state.theme === "dark" ? "light" : "dark"));
    }

    window.addEventListener("keydown", (ev) => {
      if (ev.key === "Escape" && state.phase === "exam" && state.pendingLockConfirm) {
        state.pendingLockConfirm = false;
        render();
      }
    });

    window.addEventListener("beforeunload", (ev) => {
      if (state.phase === "exam") {
        ev.preventDefault();
        ev.returnValue = "";
      }
    });

    window.addEventListener("resize", () => {
      if (state.phase !== "exam") render();
    });

    if ("speechSynthesis" in window && window.speechSynthesis && typeof window.speechSynthesis.addEventListener === "function") {
      window.speechSynthesis.addEventListener("voiceschanged", () => {
        if (state.phase === "audio_gate") render();
      });
    }

    render();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})(typeof window !== "undefined" ? window : globalThis);
