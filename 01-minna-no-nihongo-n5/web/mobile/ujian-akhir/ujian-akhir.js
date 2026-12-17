/* Ujian Akhir N5 Mobile — Panel Setup, Audio Gate Kondisional Choukai,
 * Engine Multi-Kategori, Auto-Save Draft, Profil N5, & Layar Hasil HP
 */
(function (root) {
  "use strict";

  const shared =
    (root && root.MNN_SHARED) ||
    (typeof require === "function" ? require("../../shared-core.js") : null);
  const sampler =
    (root && root.MNN_MOBILE_FINAL_SAMPLER) ||
    (typeof require === "function" ? require("./ujian-akhir-sampler.js") : null);

  const LISTENING_MAX_PLAYS_END = 2;
  const TOTAL_60_SECONDS = 3600;
  const STORAGE_PROFILES_V3 = "mnn_profiles_v3";
  const STORAGE_PREFS_V3 = "mnn_prefs_v3";
  const STORAGE_THEME = "mnn_theme_mode_v1";
  const STORAGE_DRAFT = "mnn_mobile_final_draft_v1";

  const CATEGORY_META = Object.freeze([
    { key: "bank", title: "Bank Soal Bab" },
    { key: "kaiwa", title: "Kaiwa" },
    { key: "dokkai", title: "Dokkai" },
    { key: "choukai", title: "Choukai" }
  ]);

  function canSkipAudioGate(questions) {
    const list = Array.isArray(questions) ? questions : [];
    return !list.some((q) => q && q.category === "choukai");
  }

  function canPlayMobileChoukai({ correctionMode, playsMap, uid, maxPlays = LISTENING_MAX_PLAYS_END }) {
    if (!uid) return false;
    if (correctionMode === "drill") return true;
    const used = Number(playsMap && playsMap[uid]) || 0;
    return used < Math.max(1, Number(maxPlays) || LISTENING_MAX_PLAYS_END);
  }

  function normStr(val) {
    if (shared && typeof shared.norm === "function") return shared.norm(val);
    return String(val || "")
      .trim()
      .toLowerCase()
      .replace(/\s+/g, " ")
      .replace(/[。．.!！?？]/g, "");
  }

  function gradeFinalQuestion(q, rawAnswer) {
    if (!q) return false;
    const rec = rawAnswer && typeof rawAnswer === "object" ? rawAnswer : { selectedOption: rawAnswer, inputValue: rawAnswer };
    if (q.type === "mcq") {
      return Number.isInteger(rec.selectedOption) && rec.selectedOption === q.answer;
    }
    const rawText = String(rec.inputValue || "").trim();
    if (!rawText) return false;
    const cleaned = normStr(rawText);
    const accepted = Array.isArray(q.accepted) ? q.accepted : [];
    if (accepted.some((a) => normStr(a) === cleaned)) return true;

    if (shared && typeof shared.normalizeKanaCompare === "function") {
      const kUser = shared.normalizeKanaCompare(rawText);
      if (kUser && accepted.some((a) => shared.normalizeKanaCompare(a) === kUser)) return true;
      if (typeof shared.convertMixedRomajiToKana === "function") {
        const kConv = shared.normalizeKanaCompare(shared.convertMixedRomajiToKana(rawText));
        if (kConv && accepted.some((a) => shared.normalizeKanaCompare(a) === kConv)) return true;
      }
    }
    return false;
  }

  function computeMobileFinalScore(questions, answersMap) {
    const list = Array.isArray(questions) ? questions : [];
    const ans = answersMap && typeof answersMap === "object" ? answersMap : {};

    const categories = CATEGORY_META.map((cat) => {
      const qs = list.filter((q) => q && q.category === cat.key);
      const correct = qs.filter((q) => {
        const rec = ans[q.uid];
        return Boolean(rec && rec.ok);
      }).length;
      const total = qs.length;
      const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
      return { key: cat.key, title: cat.title, correct, total, pct };
    }).filter((c) => c.total > 0);

    const totalQuestions = list.length;
    const totalCorrect = list.filter((q) => {
      const rec = ans[q.uid];
      return Boolean(rec && rec.ok);
    }).length;
    const pct = totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0;

    const babStats = new Map();
    list.forEach((q) => {
      const b = Number(q && q.bab);
      if (!Number.isInteger(b) || b < 1 || b > 25) return;
      const st = babStats.get(b) || { bab: b, wrongCount: 0, totalCount: 0 };
      st.totalCount += 1;
      const ok = Boolean(ans[q.uid] && ans[q.uid].ok);
      if (!ok) st.wrongCount += 1;
      babStats.set(b, st);
    });
    const weakBabs = [...babStats.values()]
      .filter((x) => x.wrongCount > 0)
      .sort((a, b) => (b.wrongCount - a.wrongCount) || (a.bab - b.bab))
      .slice(0, 5);

    return { totalCorrect, totalQuestions, pct, categories, weakBabs };
  }

  function formatClock(totalSec) {
    const s = Math.max(0, Math.floor(Number(totalSec) || 0));
    const mm = String(Math.floor(s / 60)).padStart(2, "0");
    const ss = String(s % 60).padStart(2, "0");
    return `${mm}:${ss}`;
  }

  function formatDuration(sec) {
    if (shared && typeof shared.formatExamDurationLabel === "function") {
      return shared.formatExamDurationLabel(sec);
    }
    const s = Math.max(0, Math.round(Number(sec) || 0));
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return m > 0 ? `${m} menit ${rem} detik` : `${rem} detik`;
  }

  function serializeDraft(session) {
    if (!session || !Array.isArray(session.questions) || session.questions.length === 0) return "";
    return JSON.stringify({
      version: 1,
      savedAt: Date.now(),
      setup: session.setup || null,
      questions: session.questions,
      step: Math.max(0, Math.min(session.questions.length - 1, Number(session.step) || 0)),
      answers: session.answers || {},
      flagged: session.flagged && typeof session.flagged === "object" ? session.flagged : {},
      elapsedSec: Math.max(0, Number(session.elapsedSec) || 0),
      timeLeftSec: Math.max(0, Number(session.timeLeftSec) || 0),
      timerMode: session.timerMode || "none",
      perQSeconds: Math.max(5, Number(session.perQSeconds) || 30),
      totalMinutes: Math.max(1, Math.min(180, Number(session.totalMinutes) || 60)),
      correctionMode: session.correctionMode === "end" ? "end" : "drill",
      choukaiPlays: session.choukaiPlays || {},
      isWrongRetry: Boolean(session.isWrongRetry)
    });
  }

  function deserializeDraft(rawStr) {
    if (!rawStr) return null;
    try {
      const d = typeof rawStr === "string" ? JSON.parse(rawStr) : rawStr;
      if (!d || d.version !== 1 || !Array.isArray(d.questions) || d.questions.length === 0) return null;
      const step = Number.isInteger(d.step) ? Math.max(0, Math.min(d.questions.length - 1, d.step)) : 0;
      const rawTm = d.timerMode === "total_60" ? "total_min" : d.timerMode;
      const timerMode = ["none", "per_q", "total_min"].includes(rawTm) ? rawTm : "none";
      return {
        savedAt: Number(d.savedAt) || Date.now(),
        setup: d.setup || null,
        questions: d.questions,
        step,
        answers: d.answers && typeof d.answers === "object" ? d.answers : {},
        flagged: d.flagged && typeof d.flagged === "object" && !Array.isArray(d.flagged) ? d.flagged : {},
        elapsedSec: Math.max(0, Number(d.elapsedSec) || 0),
        timeLeftSec: Math.max(0, Number(d.timeLeftSec) || 0),
        timerMode,
        perQSeconds: Math.max(5, Number(d.perQSeconds) || 30),
        totalMinutes: Math.max(1, Math.min(180, Number(d.totalMinutes) || 60)),
        correctionMode: d.correctionMode === "end" ? "end" : "drill",
        choukaiPlays: d.choukaiPlays && typeof d.choukaiPlays === "object" ? d.choukaiPlays : {},
        isWrongRetry: Boolean(d.isWrongRetry)
      };
    } catch {
      return null;
    }
  }

  const LOGIC_API = {
    LISTENING_MAX_PLAYS_END,
    TOTAL_60_SECONDS,
    CATEGORY_META,
    canSkipAudioGate,
    canPlayMobileChoukai,
    gradeFinalQuestion,
    computeMobileFinalScore,
    formatClock,
    serializeDraft,
    deserializeDraft
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = LOGIC_API;
  }
  if (root) {
    root.MNN_MOBILE_FINAL = LOGIC_API;
  }

  if (typeof document === "undefined" || typeof window === "undefined") {
    return;
  }

  // --- Runtime Browser UI (Mobile Ujian Akhir) ---
  function esc(val) {
    if (shared && typeof shared.esc === "function") return shared.esc(val);
    return String(val === undefined || val === null ? "" : val)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function stripFurigana(val) {
    if (shared && typeof shared.stripFuriganaMarkup === "function") return shared.stripFuriganaMarkup(val);
    return String(val || "").replace(/([0-9０-９,]*[\u4e00-\u9faf々ヶ]+)\[([\u3040-\u309f\u30a0-\u30ffー]+)\]/g, "$1");
  }

  function formatJpHtml(val) {
    if (shared && typeof shared.formatJpHtml === "function") return shared.formatJpHtml(val);
    return esc(val).replace(/\r?\n/g, "<br>");
  }

  function formatPromptHtml(val) {
    if (shared && typeof shared.formatPromptHtml === "function") return shared.formatPromptHtml(val);
    return formatJpHtml(val);
  }

  function toTtsText(raw) {
    if (shared && typeof shared.cleanJpSpeech === "function") return shared.cleanJpSpeech(raw);
    return stripFurigana(raw);
  }

  function readSavedPrefs() {
    try {
      const p = JSON.parse(localStorage.getItem(STORAGE_PREFS_V3) || "{}") || {};
      return p;
    } catch {
      return {};
    }
  }

  function savePrefsPatch(patch) {
    try {
      const cur = readSavedPrefs();
      localStorage.setItem(STORAGE_PREFS_V3, JSON.stringify({ ...cur, ...patch }));
    } catch {}
  }

  function readProfileStore() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_PROFILES_V3) || "null");
      if (raw && typeof raw === "object" && raw.profiles && typeof raw.profiles === "object") return raw;
    } catch {}
    return null;
  }

  function readActiveFinalSeenCounts() {
    const store = readProfileStore();
    if (store && store.activeId && store.profiles[store.activeId]) {
      const sc = store.profiles[store.activeId].finalSeenCounts;
      return sc && typeof sc === "object" && !Array.isArray(sc) ? sc : {};
    }
    return {};
  }

  function persistFinalResultToProfile(questions, score) {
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
        if (!prof.finalSeenCounts || typeof prof.finalSeenCounts !== "object") prof.finalSeenCounts = {};
      }

      (Array.isArray(questions) ? questions : []).forEach((q) => {
        const key = q && (q.seenKey || q.id);
        if (key) {
          prof.finalSeenCounts[key] = (Number(prof.finalSeenCounts[key]) || 0) + 1;
        }
      });

      const prev = prof.finalExam;
      prof.finalExam = {
        correct: !prev || score.pct >= prev.bestPct ? score.totalCorrect : prev.correct,
        total: !prev || score.pct >= prev.bestPct ? score.totalQuestions : prev.total,
        bestPct: prev ? Math.max(prev.bestPct, score.pct) : score.pct,
        attempts: (prev && prev.attempts ? prev.attempts : 0) + 1
      };

      if (shared && typeof shared.recordProfileHistory === "function") {
        shared.recordProfileHistory(prof, {
          kind: "exam",
          scope: "mobile_final",
          label: `Ujian Akhir Mobile (${score.totalQuestions} Soal)`,
          correct: score.totalCorrect,
          total: score.totalQuestions,
          pct: score.pct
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
      kaiwaCasual: window.MNN_KAIWA_CASUAL || [],
      kaiwaBookQuiz: window.MNN_KAIWA_BOOK_QUIZ || {},
      choukaiByBab: window.MNN_CHOUKAI || {},
      dokkaiByBab: window.MNN_DOKKAI || {}
    };
  }

  const initialPrefs = readSavedPrefs();
  const initialSetup =
    sampler && typeof sampler.sanitizeMobileFinalSetup === "function"
      ? sampler.sanitizeMobileFinalSetup(initialPrefs.mobileFinalSetup)
      : {};

  const state = {
    phase: "setup", // "setup" | "audio_gate" | "running" | "result"
    theme: "dark",
    showRomaji: initialPrefs.showRomaji !== false,
    setup: initialSetup,
    assembled: null,
    setupError: "",
    // Audio gate
    audioTested: false,
    audioConfirmed: false,
    audioIssue: false,
    audioPlaying: false,
    audioStatus: "",
    // Running session
    session: null,
    drawerOpen: false,
    confirmFinishOpen: false,
    // Result
    result: null,
    reviewFilter: "all",
    savedBanner: ""
  };

  let speakToken = 0;
  let safetyTimer = null;
  let watchdogTimer = null;
  let gapTimer = null;
  let resumeTimer = null;
  let examTimerId = null;

  function clearAudioTimers() {
    if (safetyTimer) { clearTimeout(safetyTimer); safetyTimer = null; }
    if (watchdogTimer) { clearTimeout(watchdogTimer); watchdogTimer = null; }
    if (gapTimer) { clearTimeout(gapTimer); gapTimer = null; }
    if (resumeTimer) { clearInterval(resumeTimer); resumeTimer = null; }
  }

  function stopExamTimer() {
    if (examTimerId) {
      clearInterval(examTimerId);
      examTimerId = null;
    }
  }

  function stopAudio() {
    speakToken += 1;
    clearAudioTimers();
    state.audioPlaying = false;
    if ("speechSynthesis" in window && window.speechSynthesis && typeof window.speechSynthesis.cancel === "function") {
      try { window.speechSynthesis.cancel(); } catch {}
    }
  }

  function saveDraftNow() {
    if (state.phase !== "running" || !state.session) return;
    try {
      const payload = serializeDraft(state.session);
      if (payload) localStorage.setItem(STORAGE_DRAFT, payload);
    } catch {}
  }

  function clearDraft() {
    try { localStorage.removeItem(STORAGE_DRAFT); } catch {}
  }

  function readSavedDraft() {
    try {
      return deserializeDraft(localStorage.getItem(STORAGE_DRAFT));
    } catch {
      return null;
    }
  }

  function applyTheme(next) {
    state.theme = next === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", state.theme);
    try { localStorage.setItem(STORAGE_THEME, state.theme); } catch {}
    const btn = document.getElementById("btnUaTheme");
    if (btn) btn.textContent = state.theme === "dark" ? "🌙" : "☀️";
  }

  function syncTopBar() {
    const rBtn = document.getElementById("btnUaRomaji");
    if (rBtn) rBtn.textContent = state.showRomaji ? "R:ON" : "R:OFF";
    const sub = document.getElementById("uaHeaderSub");
    if (!sub) return;
    if (state.phase === "running" && state.session) {
      sub.textContent = `Soal ${state.session.step + 1}/${state.session.questions.length} · ${state.session.correctionMode === "drill" ? "Drill" : "Simulasi"}`;
    } else if (state.phase === "audio_gate") {
      sub.textContent = "Verifikasi Audio Choukai";
    } else if (state.phase === "result" && state.result) {
      sub.textContent = `Skor ${state.result.score.pct}% (${state.result.score.totalCorrect}/${state.result.score.totalQuestions})`;
    } else {
      sub.textContent = "Bab 1–25 · Setup Fleksibel";
    }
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
      const baseRate = Number(prefs && prefs.speechRate) === 0.75 ? 0.75 : 1.0;
      utter.rate = slot > 0 ? Math.max(0.75, baseRate * 0.94) : baseRate;
      const effGender = prefs && prefs.voiceSwapGender ? (gender === "male" ? "female" : "male") : gender;
      utter.pitch = effGender === "male" ? (slot > 0 ? 0.8 : 0.88) : (slot > 0 ? 1.15 : 1.04);

      if (jaVoices.length > 0) {
        const prefUri = effGender === "male" ? prefs && prefs.voiceMaleURI : prefs && prefs.voiceFemaleURI;
        const chosen =
          (prefUri && jaVoices.find((v) => v.voiceURI === prefUri)) ||
          jaVoices[slot % jaVoices.length] ||
          jaVoices[0];
        if (chosen) utter.voice = chosen;
      }

      let done = false;
      let started = false;
      const finish = (ok) => {
        if (done) return;
        done = true;
        clearTimeout(safetyTimer);
        clearTimeout(watchdogTimer);
        safetyTimer = null;
        watchdogTimer = null;
        resolve(ok);
      };

      utter.onstart = () => {
        started = true;
        clearTimeout(watchdogTimer);
        watchdogTimer = null;
      };
      utter.onend = () => finish(true);
      utter.onerror = () => finish(false);

      const wdMs = (shared && shared.N5_AUDIO_STARTUP_WATCHDOG_MS) || 3800;
      watchdogTimer = setTimeout(() => {
        if (!started) {
          try { synth.cancel(); } catch {}
          finish(false);
        }
      }, wdMs);

      const safetyMs =
        shared && typeof shared.calcN5SpeechSafetyTimeoutMs === "function"
          ? shared.calcN5SpeechSafetyTimeoutMs(clean, utter.rate)
          : 9000;
      safetyTimer = setTimeout(() => finish(true), safetyMs);

      try {
        synth.speak(utter);
      } catch {
        finish(false);
      }
    });
  }

  async function playAudioTestSample() {
    const support =
      shared && typeof shared.assessN5AudioSupport === "function"
        ? shared.assessN5AudioSupport(window)
        : { supported: false };
    if (!support.supported) {
      state.audioTested = true;
      state.audioIssue = true;
      state.audioStatus = "⚠️ Browser ini tidak mendukung Web Speech API.";
      render();
      return;
    }

    stopAudio();
    const token = speakToken;
    const prefs = readSavedPrefs();
    state.audioPlaying = true;
    state.audioStatus = "Memutar contoh audio: 「こんにちは。テストの おとが きこえますか。」...";
    render();

    const synth = window.speechSynthesis;
    resumeTimer = setInterval(() => {
      if (synth && synth.paused) {
        try { synth.resume(); } catch {}
      }
    }, 3500);

    const ok = await speakUtterPromise("こんにちは。テストの おとが きこえますか。", {
      gender: "female",
      slot: 0,
      prefs,
      token
    });
    clearInterval(resumeTimer);
    resumeTimer = null;
    if (token !== speakToken) return;

    state.audioPlaying = false;
    state.audioTested = true;
    state.audioStatus = ok
      ? "✓ Contoh audio selesai diputar. Pastikan terdengar jelas di perangkat HP."
      : "⚠️ Audio gagal berbunyi. Periksa volume atau paket suara ja-JP di HP.";
    if (!ok) state.audioIssue = true;
    render();
  }

  async function playChoukaiQuestionAudio(q) {
    const s = state.session;
    if (!s || !q || q.category !== "choukai") return;
    if (!canPlayMobileChoukai({ correctionMode: s.correctionMode, playsMap: s.choukaiPlays, uid: q.uid })) {
      return;
    }

    stopAudio();
    const token = speakToken;
    s.choukaiPlays[q.uid] = (Number(s.choukaiPlays[q.uid]) || 0) + 1;
    saveDraftNow();

    const prefs = readSavedPrefs();
    const lines = Array.isArray(q.audioLines) ? q.audioLines : [];
    state.audioPlaying = true;
    render();

    const synth = window.speechSynthesis;
    resumeTimer = setInterval(() => {
      if (synth && synth.paused) {
        try { synth.resume(); } catch {}
      }
    }, 3500);

    for (let i = 0; i < lines.length; i++) {
      if (token !== speakToken) break;
      const line = lines[i];
      await speakUtterPromise(line.jp, {
        gender: line.gender === "male" ? "male" : "female",
        slot: i,
        prefs,
        token
      });
      if (token !== speakToken) break;
      await new Promise((r) => { gapTimer = setTimeout(r, 240); });
    }

    if (token === speakToken && q.prompt) {
      await speakUtterPromise(q.prompt, { gender: "female", slot: 0, prefs, token });
    }

    clearInterval(resumeTimer);
    resumeTimer = null;
    if (token !== speakToken) return;
    state.audioPlaying = false;
    render();
  }

  function renderClockBadgeText(s) {
    if (!s) return "⏱ 00:00";
    if (s.timerMode === "none") return `⏱ ${formatClock(s.elapsedSec)} · Santai`;
    if (s.timerMode === "per_q") return `⏱ ${formatClock(s.timeLeftSec)} / soal`;
    return `⏱ ${formatClock(s.timeLeftSec)}`;
  }

  function startSessionTimer() {
    stopExamTimer();
    const s = state.session;
    if (!s) return;
    examTimerId = setInterval(() => {
      if (state.phase !== "running" || !state.session) {
        stopExamTimer();
        return;
      }
      const curS = state.session;
      curS.elapsedSec = (Number(curS.elapsedSec) || 0) + 1;

      const curQ = curS.questions[curS.step];
      const perQPaused = curS.correctionMode === "drill" && curS.timerMode === "per_q" && curQ && Boolean(curS.answers[curQ.uid]);
      if (curS.timerMode !== "none" && !perQPaused) {
        curS.timeLeftSec = Math.max(0, curS.timeLeftSec - 1);
      }

      const clockEl = document.getElementById("uaClockBadge");
      if (clockEl) {
        clockEl.textContent = renderClockBadgeText(curS);
      }
      if (curS.elapsedSec % 5 === 0) saveDraftNow();

      if (curS.timerMode !== "none" && !perQPaused && curS.timeLeftSec <= 0) {
        if (curS.timerMode === "total_min") {
          finishSession(`Waktu ${curS.totalMinutes} menit habis`);
        } else if (curS.timerMode === "per_q") {
          if (curQ && !curS.answers[curQ.uid]) {
            curS.answers[curQ.uid] = { selectedOption: null, inputValue: "", ok: false, timedOut: true };
            saveDraftNow();
          }
          if (curS.step + 1 < curS.questions.length) {
            curS.step += 1;
            curS.timeLeftSec = curS.perQSeconds;
            saveDraftNow();
            render();
          } else {
            finishSession("Waktu soal terakhir habis");
          }
        }
      }
    }, 1000);
  }

  function beginExamSession({ setup, questions, isWrongRetry = false }) {
    stopAudio();
    stopExamTimer();
    const rawTm = setup.timerMode === "total_60" ? "total_min" : setup.timerMode;
    const timerMode = ["none", "per_q", "total_min"].includes(rawTm) ? rawTm : "none";
    const perQSeconds = Math.max(5, Math.min(300, Number(setup.perQSeconds) || 30));
    const totalMinutes = Math.max(1, Math.min(180, Number(setup.totalMinutes) || 60));
    const timeLeftSec = timerMode === "total_min" ? totalMinutes * 60 : timerMode === "per_q" ? perQSeconds : 0;

    state.session = {
      setup,
      questions,
      step: 0,
      answers: {},
      flagged: {},
      choukaiPlays: {},
      timerMode,
      perQSeconds,
      totalMinutes,
      elapsedSec: 0,
      timeLeftSec,
      correctionMode: setup.correctionMode === "end" ? "end" : "drill",
      isWrongRetry
    };
    state.drawerOpen = false;
    state.confirmFinishOpen = false;
    state.result = null;
    state.reviewFilter = "all";
    state.savedBanner = "";
    state.phase = "running";
    saveDraftNow();
    render();
    startSessionTimer();
  }

  function finishSession(reason = "Selesai dikerjakan") {
    const s = state.session;
    if (!s) return;
    stopAudio();
    stopExamTimer();
    clearDraft();

    const score = computeMobileFinalScore(s.questions, s.answers);
    const saved = persistFinalResultToProfile(s.questions, score);
    state.result = {
      questions: s.questions,
      answers: s.answers,
      flagged: s.flagged && typeof s.flagged === "object" ? { ...s.flagged } : {},
      setup: s.setup,
      score,
      elapsedSec: Math.max(0, Number(s.elapsedSec) || 0),
      remainingSec: s.timerMode === "none" ? null : Math.max(0, Number(s.timeLeftSec) || 0),
      timerMode: s.timerMode,
      totalMinutes: s.totalMinutes || 60,
      finishReason: reason,
      correctionMode: s.correctionMode,
      isWrongRetry: s.isWrongRetry
    };
    state.savedBanner = saved ? "Skor & rotasi soal tersimpan ke Profil N5 (Statistik)." : "Selesai (gagal simpan localStorage).";
    state.session = null;
    state.drawerOpen = false;
    state.confirmFinishOpen = false;
    state.phase = "result";
    state.reviewFilter = "all";
    render();
  }

  function renderSetupScreen() {
    const s = state.setup;
    const selectedSet = new Set(s.selectedBabs || []);
    const check = sampler.validateMobileFinalSetup(s);
    const seenCounts = readActiveFinalSeenCounts();
    const draft = readSavedDraft();

    let unseenNote = "";
    if (shared && typeof shared.summarizeSeenCounts === "function") {
      const bankSample = [];
      const bankObj = window.MNN_BANK || {};
      (s.selectedBabs || []).forEach((b) => {
        (Array.isArray(bankObj[b]) ? bankObj[b] : []).forEach((q) => {
          if (q && q.id) bankSample.push({ id: `bank_${q.id}` });
        });
      });
      if (bankSample.length > 0) {
        const sum = shared.summarizeSeenCounts(bankSample, seenCounts);
        unseenNote = `Rotasi 0/N: Ronde ${sum.round} · ${sum.remainingInRound}/${sum.total} soal Bank belum muncul.`;
      }
    }

    const babGridHtml = Array.from({ length: 25 }, (_, i) => i + 1)
      .map((b) => {
        const isChecked = selectedSet.has(b);
        return `
          <label class="ua-bab-pill ${isChecked ? "is-checked" : ""}" for="uaBab_${b}">
            <input type="checkbox" id="uaBab_${b}" data-ua-bab="${b}" ${isChecked ? "checked" : ""}>
            <span>Bab ${b}</span>
          </label>
        `;
      })
      .join("");

    return `
      ${draft ? `
        <section class="ua-card ua-banner is-warn">
          <strong>📌 Sesi Ujian Terakhir Tersimpan!</strong>
          <p class="ua-muted" style="margin:4px 0 10px;">
            Terhenti di Soal ${draft.step + 1} / ${draft.questions.length} (${draft.correctionMode === "drill" ? "Drill" : "Simulasi"}). Lanjutkan agar progres tidak hilang.
          </p>
          <div class="ua-row">
            <button type="button" class="ua-btn ua-btn-primary" id="btnUaResumeDraft">▶ Lanjutkan Ujian Terakhir</button>
            <button type="button" class="ua-btn" id="btnUaDiscardDraft">🗑 Buang Draft</button>
          </div>
        </section>
      ` : ""}

      <section class="ua-card">
        <div class="ua-section-head">
          <div>
            <h2>1. Pilih Bab (1–25)</h2>
            <p class="ua-muted" style="margin:2px 0 0;">Dipilih: <strong>${check.k} / 25 bab</strong></p>
          </div>
        </div>
        <div class="ua-row">
          <button type="button" class="ua-chip" data-ua-preset="all">Semua 1–25</button>
          <button type="button" class="ua-chip" data-ua-preset="1-12">Bab 1–12</button>
          <button type="button" class="ua-chip" data-ua-preset="13-25">Bab 13–25</button>
          <button type="button" class="ua-chip" data-ua-preset="reset">Reset</button>
        </div>
        <div class="ua-bab-grid">${babGridHtml}</div>
      </section>

      <section class="ua-card">
        <div class="ua-section-head">
          <div>
            <h2>2. Kategori Soal &amp; Kuota</h2>
            <p class="ua-muted" style="margin:2px 0 0;">Gabungkan bebas atau pakai preset cepat. ${esc(unseenNote)}</p>
          </div>
        </div>

        <div class="ua-row" style="margin-bottom:10px;">
          <button type="button" class="ua-chip" id="btnUaCatPresetBank">⚡ Bank Saja (Cepat)</button>
          <button type="button" class="ua-chip" id="btnUaCatPresetAll">🌟 Komplit 4 Skill</button>
        </div>

        <div class="ua-choice-grid">
          <div class="ua-cat-card ${s.includeBank ? "is-on" : ""}">
            <label class="ua-cat-toggle">
              <span><input type="checkbox" id="chkUaBank" ${s.includeBank ? "checked" : ""}> 📘 Bank Bab (Edisi 2)</span>
              <span class="ua-badge">${s.includeBank ? `${s.totalDesired || 0} soal` : "Nonaktif"}</span>
            </label>
            ${s.includeBank ? `
              <div class="ua-input-row">
                <div class="ua-field">
                  <label for="inpUaQuota">Kuota/Bab (1–10)</label>
                  <input type="number" class="ua-num-input" id="inpUaQuota" min="1" max="10" value="${esc(s.quotaInput ?? s.quotaPerBab)}">
                </div>
                <div class="ua-field">
                  <label for="inpUaTotal">Total Bank (maks ${Math.min(250, check.k * 10)})</label>
                  <input type="number" class="ua-num-input" id="inpUaTotal" min="1" max="250" value="${esc(s.totalInput ?? s.totalDesired)}">
                </div>
              </div>
              <div class="ua-row">
                <button type="button" class="ua-chip ${s.bankTypeFilter === "all" ? "is-active" : ""}" data-ua-bfilter="all">Campur (PG + Ketik)</button>
                <button type="button" class="ua-chip ${s.bankTypeFilter === "mcq_only" ? "is-active" : ""}" data-ua-bfilter="mcq_only">Pilihan Ganda Saja</button>
              </div>
            ` : ""}
          </div>

          <div class="ua-cat-card ${s.includeKaiwa ? "is-on" : ""}">
            <label class="ua-cat-toggle">
              <span><input type="checkbox" id="chkUaKaiwa" ${s.includeKaiwa ? "checked" : ""}> 💬 Kaiwa (Buku + Kasual)</span>
              <span class="ua-badge">${s.includeKaiwa ? `${s.kaiwaCount} soal` : "Opsional"}</span>
            </label>
            ${s.includeKaiwa ? `
              <div class="ua-row">
                ${[4, 8, 12].map((n) => `
                  <button type="button" class="ua-chip ${s.kaiwaCount === n ? "is-active" : ""}" data-ua-kaiwa="${n}">${n} Soal</button>
                `).join("")}
              </div>
            ` : ""}
          </div>

          <div class="ua-cat-card ${s.includeDokkai ? "is-on" : ""}">
            <label class="ua-cat-toggle">
              <span><input type="checkbox" id="chkUaDokkai" ${s.includeDokkai ? "checked" : ""}> 📖 Dokkai (Bacaan Utuh)</span>
              <span class="ua-badge">${s.includeDokkai ? `${s.dokkaiPassages} bacaan (${s.dokkaiPassages * 4} soal)` : "Opsional"}</span>
            </label>
            ${s.includeDokkai ? `
              <div class="ua-row">
                ${[1, 2, 3].map((n) => `
                  <button type="button" class="ua-chip ${s.dokkaiPassages === n ? "is-active" : ""}" data-ua-dokkai="${n}">${n} Bacaan (${n * 4} Soal)</button>
                `).join("")}
              </div>
            ` : ""}
          </div>

          <div class="ua-cat-card ${s.includeChoukai ? "is-on" : ""}">
            <label class="ua-cat-toggle">
              <span><input type="checkbox" id="chkUaChoukai" ${s.includeChoukai ? "checked" : ""}> 🎧 Choukai (Listening)</span>
              <span class="ua-badge">${s.includeChoukai ? `${s.choukaiCount} soal` : "Opsional"}</span>
            </label>
            ${s.includeChoukai ? `
              <div class="ua-row">
                ${[4, 8, 12].map((n) => `
                  <button type="button" class="ua-chip ${s.choukaiCount === n ? "is-active" : ""}" data-ua-choukai="${n}">${n} Soal</button>
                `).join("")}
              </div>
              <div class="ua-banner is-warn" style="font-size:12px;">
                🔊 <strong>Peringatan Audio:</strong> Karena Choukai dicentang, tahap cek suara singkat wajib dilakukan sebelum ujian dimulai.
              </div>
            ` : ""}
          </div>
        </div>
      </section>

      <section class="ua-card">
        <div class="ua-section-head">
          <h2>3. Timer &amp; Mode Koreksi</h2>
        </div>

        <div class="ua-choice-grid" style="margin-bottom:10px;">
          <button type="button" class="ua-choice-card ${s.timerMode === "none" ? "is-selected" : ""}" data-ua-timer="none">
            <span class="ua-choice-title">🌿 Santai (Stopwatch Berjalan)</span>
            <span class="ua-choice-desc">Tanpa batas waktu — jam stopwatch tetap tampil agar durasimu tercatat.</span>
          </button>
          <button type="button" class="ua-choice-card ${s.timerMode === "per_q" ? "is-selected" : ""}" data-ua-timer="per_q">
            <span class="ua-choice-title">⏱ Waktu Per Soal (5–300 detik)</span>
            <span class="ua-choice-desc">Setiap soal memiliki hitungan mundur sendiri.</span>
          </button>
          <button type="button" class="ua-choice-card ${s.timerMode === "total_min" ? "is-selected" : ""}" data-ua-timer="total_min">
            <span class="ua-choice-title">⌛ Total Menit Bebas (${Number(s.totalMinutes) || 60} Menit)</span>
            <span class="ua-choice-desc">Atur batas total waktu ujian sendiri dari 1 sampai 180 menit.</span>
          </button>
        </div>

        ${s.timerMode === "per_q" ? `
          <div class="ua-field" style="margin-bottom:12px;">
            <label for="inpUaPerQSec">Detik per Soal (5–300)</label>
            <div class="ua-row">
              <input type="number" class="ua-num-input" style="max-width:110px;" id="inpUaPerQSec" min="5" max="300" value="${esc(s.perQSecondsInput ?? s.perQSeconds)}">
              ${[15, 20, 30, 45, 60].map((sec) => `
                <button type="button" class="ua-chip ${Number(s.perQSeconds) === sec ? "is-active" : ""}" data-ua-psec="${sec}">${sec}d</button>
              `).join("")}
            </div>
          </div>
        ` : s.timerMode === "total_min" ? `
          <div class="ua-field" style="margin-bottom:12px;">
            <label for="inpUaTotalMin">Total Waktu Ujian (1–180 Menit)</label>
            <div class="ua-row">
              <input type="number" class="ua-num-input" style="max-width:110px;" id="inpUaTotalMin" min="1" max="180" value="${esc(s.totalMinutesInput ?? s.totalMinutes)}">
              ${[15, 30, 45, 60, 90].map((m) => `
                <button type="button" class="ua-chip ${Number(s.totalMinutes) === m ? "is-active" : ""}" data-ua-tmin="${m}">${m}m</button>
              `).join("")}
            </div>
          </div>
        ` : ""}

        <div class="ua-choice-grid">
          <button type="button" class="ua-choice-card ${s.correctionMode === "drill" ? "is-selected" : ""}" data-ua-corr="drill">
            <span class="ua-choice-title">⚡ Langsung Koreksi (Drill)</span>
            <span class="ua-choice-desc">Langsung tampil benar/salah + penjelasan lengkap tiap soal. Audio Choukai bebas putar ulang.</span>
          </button>
          <button type="button" class="ua-choice-card ${s.correctionMode === "end" ? "is-selected" : ""}" data-ua-corr="end">
            <span class="ua-choice-title">📝 Simulasi Akhir (Koreksi di Akhir)</span>
            <span class="ua-choice-desc">Bebas lompat nomor &amp; ubah jawaban. Audio Choukai maksimal 2×/soal. Pembahasan terbuka di akhir.</span>
          </button>
        </div>
      </section>

      ${check.errors.length > 0 || state.setupError ? `
        <section class="ua-card ua-banner is-danger">
          <strong>⚠️ Periksa Pengaturan:</strong>
          <ul style="margin:6px 0 0; padding-left:18px;">
            ${check.errors.map((e) => `<li>${esc(e)}</li>`).join("")}
            ${state.setupError ? `<li>${esc(state.setupError)}</li>` : ""}
          </ul>
        </section>
      ` : ""}

      <section class="ua-card">
        <div class="ua-run-meta">
          <div>
            <strong>Total Estimasi: ${check.estimatedTotal} Soal</strong>
            <p class="ua-muted" style="margin:2px 0 0;">Urutan kategori rapi: Bank → Kaiwa → Dokkai → Choukai.</p>
          </div>
          <button type="button" class="ua-btn ua-btn-primary" id="btnUaLaunch" ${!check.valid ? "disabled" : ""}>
            ${s.includeChoukai ? "🔊 Cek Audio & Mulai →" : "Mulai Ujian Akhir →"}
          </button>
        </div>
      </section>
    `;
  }

  function renderAudioGateScreen() {
    const support =
      shared && typeof shared.assessN5AudioSupport === "function"
        ? shared.assessN5AudioSupport(window)
        : { supported: false, hardWarn: true, voiceLabel: "Status audio belum terbaca" };
    const total = (state.assembled && state.assembled.questions.length) || 0;

    return `
      <section class="ua-card">
        <span class="ua-badge is-warn">🔊 Audio Gate Wajib (Choukai Terpilih)</span>
        <h2 style="margin:8px 0 4px;">Pastikan Suara HP Siap Diputar</h2>
        <p class="ua-muted" style="margin:0 0 12px;">
          Paket ujianmu (${total} soal) mencakup soal <strong>Choukai (Listening)</strong>. Cek audio terlebih dahulu sebelum timer/ujian berjalan.
        </p>

        <div class="ua-banner ${support.hardWarn ? "is-danger" : "is-ok"}" style="margin-bottom:12px;">
          <strong>Status Audio:</strong> ${esc(support.voiceLabel)}
        </div>

        <div class="ua-row">
          <button type="button" class="ua-btn ua-btn-primary" id="btnUaTestAudio" ${!support.supported ? "disabled" : ""}>
            ${state.audioPlaying ? "🔊 Memutar Contoh..." : "🔊 Tes Suara Jepang Sekarang"}
          </button>
          <button type="button" class="ua-btn" id="btnUaBackSetup">← Ubah Setup</button>
        </div>

        <p class="ua-muted" style="margin:10px 0 0;">
          ${esc(state.audioStatus || "Klik tombol Tes Suara untuk mendengar: 「こんにちは。テストの おとが きこえますか。」")}
        </p>

        ${state.audioTested ? `
          <div class="ua-row" style="margin-top:12px;">
            <button type="button" class="ua-btn ua-btn-ok" id="btnUaAudioOk">✓ Suara Jelas → Mulai Ujian</button>
            <button type="button" class="ua-btn ua-btn-danger" id="btnUaAudioFail">✕ Belum Bunyi</button>
          </div>
        ` : ""}
      </section>
    `;
  }

  function isQuestionAnswered(q, rec) {
    if (!q || !rec) return false;
    if (q.type === "mcq") return Number.isInteger(rec.selectedOption);
    return String(rec.inputValue || "").trim() !== "" || Boolean(rec.timedOut);
  }

  function getSessionSummary(s) {
    const questions = Array.isArray(s && s.questions) ? s.questions : [];
    const answers = (s && s.answers) || {};
    const flagged = (s && s.flagged) || {};
    let answeredCount = 0;
    let flaggedCount = 0;
    let firstUnansweredIdx = -1;
    let firstFlaggedIdx = -1;
    questions.forEach((item, idx) => {
      const answered = isQuestionAnswered(item, answers[item.uid]);
      if (answered) answeredCount += 1;
      else if (firstUnansweredIdx < 0) firstUnansweredIdx = idx;
      if (flagged[item.uid]) {
        flaggedCount += 1;
        if (firstFlaggedIdx < 0) firstFlaggedIdx = idx;
      }
    });
    return {
      total: questions.length,
      answeredCount,
      unansweredCount: Math.max(0, questions.length - answeredCount),
      flaggedCount,
      firstUnansweredIdx,
      firstFlaggedIdx
    };
  }

  function renderRunningScreen() {
    const s = state.session;
    if (!s) return "";
    if (!s.flagged || typeof s.flagged !== "object") s.flagged = {};
    const q = s.questions[s.step];
    const total = s.questions.length;
    const isDrill = s.correctionMode === "drill";
    const rec = s.answers[q.uid] || null;
    const isAnswered = isQuestionAnswered(q, rec);
    const summary = getSessionSummary(s);
    const { answeredCount, unansweredCount, flaggedCount, firstUnansweredIdx, firstFlaggedIdx } = summary;
    const isFlaggedCurrent = !isDrill && Boolean(s.flagged[q.uid]);
    const pct = Math.round(((s.step + 1) / total) * 100);

    let extraTopHtml = "";
    if (q.category === "dokkai" && Array.isArray(q.passage)) {
      const showTrans = isDrill && isAnswered;
      extraTopHtml = `
        <details class="ua-passage-details" ${s.step === 0 || q.category === "dokkai" ? "open" : ""}>
          <summary>📖 Bacaan Dokkai: ${esc(q.passageTitle || "Teks Bacaan")}</summary>
          <div style="margin-top:6px;">
            ${q.passage
              .map(
                (line, li) => `
              <div class="ua-passage-row">
                <span class="ua-passage-num">${li + 1}</span>
                <div style="flex:1;">
                  <div style="font-family:var(--font-jp); font-size:15px;">${formatJpHtml(line.jp)}</div>
                  ${showTrans && line.id ? `<div class="ua-muted">${esc(line.id)}</div>` : ""}
                </div>
              </div>
            `
              )
              .join("")}
          </div>
        </details>
      `;
    } else if (q.category === "choukai") {
      const usedPlays = Number(s.choukaiPlays[q.uid]) || 0;
      const canPlay = canPlayMobileChoukai({ correctionMode: s.correctionMode, playsMap: s.choukaiPlays, uid: q.uid });
      const remText = isDrill ? `Diputar ${usedPlays}× (Bebas ulang)` : `Sisa Putar: ${Math.max(0, LISTENING_MAX_PLAYS_END - usedPlays)} / ${LISTENING_MAX_PLAYS_END}`;
      extraTopHtml = `
        <div class="ua-listen-box">
          <div class="ua-run-meta" style="margin-bottom:6px;">
            <strong>🎧 Audio Listening</strong>
            <span class="ua-badge is-accent">${esc(remText)}</span>
          </div>
          <p class="ua-muted" style="margin:0 0 8px;">
            ${isDrill ? "Transkrip akan terbuka otomatis setelah kamu menjawab." : "Mode Simulasi: Transkrip & furigana opsi disembunyikan hingga selesai."}
          </p>
          <div class="ua-row">
            ${state.audioPlaying
              ? `<button type="button" class="ua-btn ua-btn-danger" id="btnUaStopPlay">⏹ Hentikan</button>`
              : `<button type="button" class="ua-btn ua-btn-primary" id="btnUaPlayChoukai" ${!canPlay ? "disabled" : ""}>${canPlay ? "🎧 Putar Audio Soal" : "🔒 Batas 2× Habis"}</button>`
            }
          </div>
        </div>
      `;
    }

    let questionBodyHtml = "";
    if (q.type === "input") {
      const placeholder =
        shared && typeof shared.sanitizeInputPlaceholder === "function"
          ? shared.sanitizeInputPlaceholder(q)
          : "Ketik jawaban...";
      const val = rec ? rec.inputValue || "" : "";
      const inputCls = isDrill && isAnswered ? (rec.ok ? "is-correct" : "is-wrong") : "";
      questionBodyHtml = `
        <div class="ua-field" style="margin-top:10px;">
          <input type="text" class="ua-text-input ${inputCls}" id="uaTextInput" value="${esc(val)}" placeholder="${esc(placeholder)}" autocomplete="off" ${isDrill && isAnswered ? "disabled" : ""}>
          ${!(isDrill && isAnswered) ? `<button type="button" class="ua-btn ua-btn-primary" id="btnUaSubmitInput" style="margin-top:6px;">Periksa Jawaban</button>` : ""}
        </div>
      `;
    } else {
      const hideOptFurigana = q.category === "choukai" && !isDrill;
      questionBodyHtml = `
        <div class="ua-opt-list">
          ${(q.options || [])
            .map((opt, oi) => {
              let cls = "ua-opt-btn";
              if (rec && rec.selectedOption === oi) cls += " is-selected";
              if (isDrill && isAnswered) {
                if (oi === q.answer) cls += " is-correct";
                else if (rec && rec.selectedOption === oi) cls += " is-wrong";
              }
              const optHtml = hideOptFurigana ? esc(stripFurigana(opt.jp)) : formatJpHtml(opt.jp);
              return `
                <button type="button" class="${cls}" data-ua-opt="${oi}" ${isDrill && isAnswered ? "disabled" : ""}>
                  <span class="ua-opt-letter">${"ABCD"[oi]}</span>
                  <div style="flex:1;">
                    <div style="font-family:var(--font-jp);">${optHtml}</div>
                    ${state.showRomaji && opt.romaji && !hideOptFurigana ? `<div class="ua-muted" style="font-size:12px;">${esc(opt.romaji)}</div>` : ""}
                  </div>
                </button>
              `;
            })
            .join("")}
        </div>
      `;
    }

    let drillFeedbackHtml = "";
    if (isDrill && isAnswered) {
      const optExpHtml = q.type === "mcq" && shared && typeof shared.renderOptionBreakdownHtml === "function"
        ? shared.renderOptionBreakdownHtml(q, rec.selectedOption, { showRomaji: state.showRomaji })
        : "";
      drillFeedbackHtml = `
        <div class="ua-banner ${rec.ok ? "is-ok" : "is-danger"}" style="margin-top:12px;">
          <strong>${rec.ok ? "✓ Benar!" : rec.timedOut ? "⏱ Waktu Soal Habis!" : "✕ Belum Tepat"}</strong>
          ${q.quickAnswer ? `<div style="margin-top:4px;"><strong>⚡ Kunci Cepat:</strong> ${formatJpHtml(q.quickAnswer)}</div>` : ""}
          ${q.explain ? `<div style="margin-top:4px;">${formatJpHtml(q.explain)}</div>` : ""}
          ${q.category === "choukai" && Array.isArray(q.audioLines) ? `
            <div style="margin-top:8px; padding-top:8px; border-top:1px solid var(--color-border);">
              <strong>📜 Transkrip Listening:</strong>
              ${q.audioLines.map((l) => `
                <div style="margin-top:4px;">
                  <strong>${formatJpHtml(l.speaker || "A")}:</strong> ${formatJpHtml(l.jp)}
                  ${l.id ? `<div class="ua-muted">${esc(l.id)}</div>` : ""}
                </div>
              `).join("")}
            </div>
          ` : ""}
        </div>
        ${optExpHtml ? `<div class="opt-exp-heading">📋 Rincian Pilihan A / B / C / D</div>${optExpHtml}` : ""}
      `;
    }

    const drawerHtml = state.drawerOpen
      ? `
        <div class="ua-drawer-overlay" id="uaDrawerOverlay">
          <div class="ua-drawer-sheet">
            <div class="ua-run-meta">
              <strong>Peta Nomor (${answeredCount}/${total} Terjawab)</strong>
              <button type="button" class="ua-chip" id="btnUaCloseDrawer">✕ Tutup</button>
            </div>
            <div class="ua-drawer-legend">
              <span class="ua-badge is-ok">Hijau: Terjawab (${answeredCount})</span>
              <span class="ua-badge ${flaggedCount > 0 ? "is-warn" : ""}">🚩 Ragu: ${flaggedCount}</span>
              <span class="ua-badge">Belum: ${unansweredCount}</span>
            </div>
            <div class="ua-num-grid">
              ${s.questions
                .map((item, idx) => {
                  const ans = isQuestionAnswered(item, s.answers[item.uid]);
                  const flg = Boolean(s.flagged[item.uid]);
                  const cur = idx === s.step;
                  return `<button type="button" class="ua-num-cell ${cur ? "is-current" : ""} ${ans ? "is-answered" : ""} ${flg ? "is-flagged" : ""}" data-ua-jump="${idx}">${idx + 1}</button>`;
                })
                .join("")}
            </div>
            ${!isDrill ? `
              <div class="ua-drawer-footer">
                <button type="button" class="ua-btn ua-btn-ok" id="btnUaFinishDrawer" style="width:100%;">
                  ✓ Selesai &amp; Kumpulkan Ujian (${answeredCount}/${total})
                </button>
              </div>
            ` : ""}
          </div>
        </div>
      `
      : "";

    const confirmModalHtml = state.confirmFinishOpen
      ? `
        <div class="ua-modal-overlay" id="uaConfirmModal" role="dialog" aria-modal="true" aria-labelledby="uaConfirmTitle">
          <div class="ua-modal-dialog">
            <span class="ua-badge is-warn">KONFIRMASI SELESAI UJIAN</span>
            <h2 id="uaConfirmTitle" style="margin:8px 0 4px;">Apakah kamu yakin ingin menyelesaikan ujian?</h2>
            <p class="ua-muted" style="margin:0 0 10px;">Periksa kembali status jawaban sebelum skor dikunci.</p>

            <div class="ua-banner" style="margin-bottom:8px;">
              <strong>Terjawab:</strong> ${answeredCount} / ${total} soal
            </div>
            ${unansweredCount > 0 ? `
              <div class="ua-banner is-warn" style="margin-bottom:8px;">
                ⚠️ Masih ada <strong>${unansweredCount} soal</strong> belum dijawab.
                ${!isDrill && s.timerMode !== "per_q" && firstUnansweredIdx >= 0 ? `<div style="margin-top:6px;"><button type="button" class="ua-chip" id="btnUaConfirmJumpEmpty">Cek Soal Kosong #${firstUnansweredIdx + 1}</button></div>` : ""}
              </div>
            ` : `
              <div class="ua-banner is-ok" style="margin-bottom:8px;">
                ✓ Semua ${total} soal sudah terjawab.
              </div>
            `}
            ${!isDrill && flaggedCount > 0 ? `
              <div class="ua-banner is-warn" style="margin-bottom:8px;">
                🚩 Masih ada <strong>${flaggedCount} soal</strong> ditandai Ragu-ragu.
                ${s.timerMode !== "per_q" && firstFlaggedIdx >= 0 ? `<div style="margin-top:6px;"><button type="button" class="ua-chip" id="btnUaConfirmJumpFlag">Cek Soal Ragu #${firstFlaggedIdx + 1}</button></div>` : ""}
              </div>
            ` : ""}

            <div class="ua-modal-actions">
              <button type="button" class="ua-btn" id="btnUaConfirmCancel">← Lanjut Kerjakan</button>
              <button type="button" class="ua-btn ua-btn-ok" id="btnUaConfirmOk">✓ Ya, Selesai &amp; Lihat Skor</button>
            </div>
          </div>
        </div>
      `
      : "";

    const showPromptText = !(q.category === "choukai" && !isDrill);

    return `
      <section class="ua-card">
        <div class="ua-run-meta">
          <div class="ua-row">
            <span class="ua-badge is-accent">${esc(q.badge || q.category.toUpperCase())}</span>
            <span class="ua-badge ua-clock" id="uaClockBadge">${renderClockBadgeText(s)}</span>
            <span class="ua-badge">${s.step + 1} / ${total}</span>
          </div>
          ${!isDrill ? `<button type="button" class="ua-chip ua-top-finish-btn" id="btnUaFinishTop" title="Kumpulkan ujian dari panel atas">✓ Kumpulkan</button>` : ""}
        </div>
        <div class="ua-progress-track"><div class="ua-progress-fill" style="width:${pct}%"></div></div>
      </section>

      <section class="ua-card">
        ${!isDrill ? `
          <div class="ua-run-meta" style="margin-bottom:10px;">
            <span class="ua-muted">${flaggedCount > 0 ? `🚩 ${flaggedCount} soal ditandai ragu` : "Bisa tandai ragu untuk dicek lagi"}</span>
            <button type="button" class="ua-chip ${isFlaggedCurrent ? "is-flagged-active" : ""}" id="btnUaFlag">
              ${isFlaggedCurrent ? "🚩 Ditandai Ragu" : "🏳️ Ragu-ragu"}
            </button>
          </div>
        ` : ""}
        ${extraTopHtml}
        ${showPromptText ? `
          <div class="ua-prompt-jp">${formatPromptHtml(q.prompt)}</div>
          ${state.showRomaji && q.promptRomaji ? `<div class="ua-muted">${esc(q.promptRomaji)}</div>` : ""}
          ${q.sub || q.promptId ? `<div class="ua-muted" style="margin-top:2px;">🇮🇩 ${esc(q.sub || q.promptId)}</div>` : ""}
        ` : ""}
        ${questionBodyHtml}
        ${drillFeedbackHtml}

        <div class="ua-run-meta" style="margin-top:14px;">
          <div class="ua-row">
            ${!isDrill ? `<button type="button" class="ua-btn" id="btnUaPrev" ${s.step === 0 ? "disabled" : ""}>←</button>` : ""}
            ${!isDrill ? `<button type="button" class="ua-btn" id="btnUaDrawer">☰ Nomor (${answeredCount}/${total}${flaggedCount > 0 ? ` · 🚩${flaggedCount}` : ""})</button>` : ""}
          </div>
          <div class="ua-row">
            ${s.step + 1 < total
              ? `<button type="button" class="ua-btn ua-btn-primary" id="btnUaNext">Lanjut →</button>`
              : `<button type="button" class="ua-btn ua-btn-ok" id="btnUaFinish">✓ Selesai & Lihat Skor</button>`
            }
          </div>
        </div>
      </section>
      ${drawerHtml}
      ${confirmModalHtml}
    `;
  }

  function renderResultScreen() {
    const res = state.result;
    if (!res) return "";
    const sc = res.score;
    const flaggedMap = res.flagged && typeof res.flagged === "object" ? res.flagged : {};
    const wrongQuestions = res.questions.filter((q) => !(res.answers[q.uid] && res.answers[q.uid].ok));
    const flaggedQuestions = res.questions.filter((q) => Boolean(flaggedMap[q.uid]));
    const filtered = res.questions.filter((q) => {
      const ok = Boolean(res.answers[q.uid] && res.answers[q.uid].ok);
      if (state.reviewFilter === "wrong") return !ok;
      if (state.reviewFilter === "correct") return ok;
      if (state.reviewFilter === "flagged") return Boolean(flaggedMap[q.uid]);
      return true;
    });

    return `
      <section class="ua-card">
        <span class="ua-badge ${sc.pct >= 75 ? "is-ok" : "is-warn"}">${res.correctionMode === "drill" ? "Mode Drill" : "Simulasi Akhir"} · ${esc(res.finishReason)}</span>
        <div style="font-size:34px; font-weight:800; font-family:var(--font-mono); margin:8px 0 2px;">
          ${sc.totalCorrect} / ${sc.totalQuestions} <span style="font-size:20px; color:var(--color-accent);">(${sc.pct}%)</span>
        </div>
        <p class="ua-muted" style="margin:0;">${esc(state.savedBanner)}</p>
        <div class="ua-time-summary">
          <span class="ua-badge is-accent">⏱ Waktu Mengerjakan: ${esc(formatDuration(res.elapsedSec))}</span>
          <span class="ua-badge">${res.timerMode === "none" ? "⌛ Waktu Sisa: Mode Santai (Stopwatch)" : `⌛ Waktu Sisa: ${esc(formatDuration(res.remainingSec))}`}</span>
        </div>

        <div class="ua-stat-grid">
          ${sc.categories
            .map(
              (c) => `
            <div class="ua-stat-box">
              <strong>${esc(c.title)}</strong><br>
              <span>${c.correct}/${c.total} benar (${c.pct}%)</span>
            </div>
          `
            )
            .join("")}
        </div>

        ${sc.weakBabs.length > 0 ? `
          <div class="ua-banner is-warn" style="margin-top:10px;">
            <strong>📌 Bab Perlu Diulang:</strong>
            <div class="ua-row" style="margin-top:6px;">
              ${sc.weakBabs.map((w) => `<span class="ua-badge is-warn">Bab ${w.bab} (${w.wrongCount} salah)</span>`).join("")}
            </div>
          </div>
        ` : ""}

        <div class="ua-row" style="margin-top:12px;">
          ${wrongQuestions.length > 0 ? `<button type="button" class="ua-btn ua-btn-primary" id="btnUaRetryWrong">🔁 Ulangi ${wrongQuestions.length} Salah</button>` : ""}
          ${!res.isWrongRetry ? `<button type="button" class="ua-btn" id="btnUaRerunSame">🎲 Acak Paket Baru</button>` : ""}
          <button type="button" class="ua-btn" id="btnUaReconfig">⚙️ Atur Ulang</button>
          <a class="ua-btn" href="../" style="text-decoration:none;">← Kembali ke Mobile</a>
        </div>
      </section>

      <section class="ua-card">
        <div class="ua-section-head">
          <h2>📖 Pembahasan (${filtered.length}/${res.questions.length})</h2>
        </div>
        <div class="ua-row" style="margin-bottom:10px;">
          <button type="button" class="ua-chip ${state.reviewFilter === "all" ? "is-active" : ""}" data-ua-rfilter="all">Semua (${sc.totalQuestions})</button>
          <button type="button" class="ua-chip ${state.reviewFilter === "wrong" ? "is-active" : ""}" data-ua-rfilter="wrong">Salah (${wrongQuestions.length})</button>
          <button type="button" class="ua-chip ${state.reviewFilter === "correct" ? "is-active" : ""}" data-ua-rfilter="correct">Benar (${sc.totalCorrect})</button>
          ${res.correctionMode === "end" || flaggedQuestions.length > 0 ? `<button type="button" class="ua-chip ${state.reviewFilter === "flagged" ? "is-active" : ""}" data-ua-rfilter="flagged">🚩 Ragu-ragu (${flaggedQuestions.length})</button>` : ""}
        </div>

        <div class="ua-choice-grid">
          ${filtered
            .map((q) => {
              const rec = res.answers[q.uid] || {};
              const ok = Boolean(rec.ok);
              const isFlagged = Boolean(flaggedMap[q.uid]);
              let userAns = "(Kosong)";
              let keyAns = "";
              if (q.type === "mcq") {
                if (Number.isInteger(rec.selectedOption) && q.options[rec.selectedOption]) userAns = q.options[rec.selectedOption].jp;
                keyAns = q.options[q.answer] ? q.options[q.answer].jp : "";
              } else {
                if (rec.inputValue && rec.inputValue.trim()) userAns = rec.inputValue;
                keyAns = q.displayAnswer || (q.accepted && q.accepted[0]) || "";
              }
              return `
                <article class="ua-review-item ${ok ? "is-ok" : "is-bad"}">
                  <div class="ua-run-meta">
                    <span class="ua-badge">#${q.number} · ${esc(q.badge)}</span>
                    <div class="ua-row">
                      ${isFlagged ? `<span class="ua-badge is-warn">🚩 Ditandai Ragu</span>` : ""}
                      <span class="ua-badge ${ok ? "is-ok" : "is-danger"}">${ok ? "✓ Benar" : "✕ Salah"}</span>
                    </div>
                  </div>
                  ${q.category === "choukai" && Array.isArray(q.audioLines) ? `
                    <div class="ua-muted" style="background:var(--color-paper-muted); padding:8px; border-radius:9px;">
                      <strong>📜 Transkrip Listening:</strong>
                      ${q.audioLines.map((l) => `<div style="margin-top:3px;"><strong>${formatJpHtml(l.speaker || "A")}:</strong> ${formatJpHtml(l.jp)} ${l.id ? `— ${esc(l.id)}` : ""}</div>`).join("")}
                    </div>
                  ` : ""}
                  <div style="font-family:var(--font-jp); font-weight:600;">${formatPromptHtml(q.prompt)}</div>
                  <div style="font-size:13px;">Jawaban Anda: <strong>${formatJpHtml(userAns)}</strong>${!ok ? ` · Kunci: <strong>${formatJpHtml(keyAns)}</strong>` : ""}</div>
                  ${q.quickAnswer ? `<div style="font-size:13px;"><strong>⚡ Kunci Cepat:</strong> ${formatJpHtml(q.quickAnswer)}</div>` : ""}
                  ${q.explain ? `<div class="ua-muted">${formatJpHtml(q.explain)}</div>` : ""}
                  ${q.type === "mcq" && shared && typeof shared.renderOptionBreakdownHtml === "function"
                    ? `<div class="opt-exp-heading">📋 Rincian Pilihan A / B / C / D</div>${shared.renderOptionBreakdownHtml(q, rec.selectedOption, { showRomaji: state.showRomaji })}`
                    : ""}
                </article>
              `;
            })
            .join("") || `<p class="ua-muted">Tidak ada soal pada filter ini.</p>`}
        </div>
      </section>
    `;
  }

  function render() {
    const rootEl = document.getElementById("uaRoot");
    if (!rootEl) return;
    syncTopBar();
    if (state.phase === "audio_gate") {
      rootEl.innerHTML = renderAudioGateScreen();
      wireAudioGateEvents();
      return;
    }
    if (state.phase === "running" && state.session) {
      rootEl.innerHTML = renderRunningScreen();
      wireRunningEvents();
      return;
    }
    if (state.phase === "result" && state.result) {
      rootEl.innerHTML = renderResultScreen();
      wireResultEvents();
      return;
    }
    state.phase = "setup";
    rootEl.innerHTML = renderSetupScreen();
    wireSetupEvents();
  }

  function saveSetupAndSyncTotal(fromQuota) {
    if (fromQuota) {
      const qVal = Math.max(1, Math.min(10, Math.floor(Number(state.setup.quotaInput)) || 1));
      state.setup.quotaPerBab = qVal;
      state.setup.syncMode = "quota";
      const calc = state.setup.selectedBabs.length * qVal;
      state.setup.totalDesired = calc;
      state.setup.totalInput = String(calc);
    }
    savePrefsPatch({ mobileFinalSetup: sampler.sanitizeMobileFinalSetup(state.setup) });
  }

  function launchExamFromSetup() {
    state.setupError = "";
    const pack = sampler.assembleMobileFinalExam(state.setup, readWindowPools(), {
      seenCounts: readActiveFinalSeenCounts()
    });
    if (!pack.valid) {
      state.setupError = (pack.errors || []).join(" ");
      render();
      return;
    }
    state.assembled = pack;
    savePrefsPatch({ mobileFinalSetup: pack.setup });

    if (canSkipAudioGate(pack.questions)) {
      beginExamSession({ setup: pack.setup, questions: pack.questions });
    } else {
      state.audioTested = false;
      state.audioConfirmed = false;
      state.audioIssue = false;
      state.audioStatus = "";
      state.phase = "audio_gate";
      render();
    }
  }

  function wireSetupEvents() {
    const btnResume = document.getElementById("btnUaResumeDraft");
    if (btnResume) {
      btnResume.addEventListener("click", () => {
        const draft = readSavedDraft();
        if (!draft) return;
        stopAudio();
        stopExamTimer();
        state.session = draft;
        state.phase = "running";
        state.drawerOpen = false;
        state.confirmFinishOpen = false;
        render();
        startSessionTimer();
      });
    }
    const btnDiscard = document.getElementById("btnUaDiscardDraft");
    if (btnDiscard) {
      btnDiscard.addEventListener("click", () => {
        clearDraft();
        render();
      });
    }

    document.querySelectorAll("[data-ua-bab]").forEach((cb) => {
      cb.addEventListener("change", () => {
        const b = Number(cb.getAttribute("data-ua-bab"));
        const set = new Set(state.setup.selectedBabs || []);
        if (cb.checked) set.add(b);
        else set.delete(b);
        state.setup.selectedBabs = [...set].sort((a, x) => a - x);
        if (state.setup.syncMode === "quota") saveSetupAndSyncTotal(true);
        else saveSetupAndSyncTotal(false);
        render();
      });
    });

    document.querySelectorAll("[data-ua-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const p = btn.getAttribute("data-ua-preset");
        if (p === "all") state.setup.selectedBabs = Array.from({ length: 25 }, (_, i) => i + 1);
        else if (p === "1-12") state.setup.selectedBabs = Array.from({ length: 12 }, (_, i) => i + 1);
        else if (p === "13-25") state.setup.selectedBabs = Array.from({ length: 13 }, (_, i) => i + 13);
        else state.setup.selectedBabs = [];
        saveSetupAndSyncTotal(state.setup.syncMode === "quota");
        render();
      });
    });

    const btnCatBank = document.getElementById("btnUaCatPresetBank");
    if (btnCatBank) {
      btnCatBank.addEventListener("click", () => {
        state.setup.includeBank = true;
        state.setup.includeKaiwa = false;
        state.setup.includeDokkai = false;
        state.setup.includeChoukai = false;
        saveSetupAndSyncTotal(false);
        render();
      });
    }
    const btnCatAll = document.getElementById("btnUaCatPresetAll");
    if (btnCatAll) {
      btnCatAll.addEventListener("click", () => {
        state.setup.includeBank = true;
        state.setup.includeKaiwa = true;
        state.setup.includeDokkai = true;
        state.setup.includeChoukai = true;
        saveSetupAndSyncTotal(false);
        render();
      });
    }

    const bindCheck = (id, key) => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener("change", () => {
          state.setup[key] = el.checked;
          saveSetupAndSyncTotal(false);
          render();
        });
      }
    };
    bindCheck("chkUaBank", "includeBank");
    bindCheck("chkUaKaiwa", "includeKaiwa");
    bindCheck("chkUaDokkai", "includeDokkai");
    bindCheck("chkUaChoukai", "includeChoukai");

    const inpQuota = document.getElementById("inpUaQuota");
    if (inpQuota) {
      inpQuota.addEventListener("change", () => {
        state.setup.quotaInput = inpQuota.value;
        saveSetupAndSyncTotal(true);
        render();
      });
    }
    const inpTotal = document.getElementById("inpUaTotal");
    if (inpTotal) {
      inpTotal.addEventListener("change", () => {
        state.setup.syncMode = "custom_total";
        state.setup.totalInput = inpTotal.value;
        state.setup.totalDesired = Math.max(1, Math.floor(Number(inpTotal.value)) || 1);
        saveSetupAndSyncTotal(false);
        render();
      });
    }

    document.querySelectorAll("[data-ua-bfilter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.setup.bankTypeFilter = btn.getAttribute("data-ua-bfilter") === "mcq_only" ? "mcq_only" : "all";
        saveSetupAndSyncTotal(false);
        render();
      });
    });
    document.querySelectorAll("[data-ua-kaiwa]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.setup.kaiwaCount = Number(btn.getAttribute("data-ua-kaiwa")) || 4;
        saveSetupAndSyncTotal(false);
        render();
      });
    });
    document.querySelectorAll("[data-ua-dokkai]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.setup.dokkaiPassages = Number(btn.getAttribute("data-ua-dokkai")) || 1;
        saveSetupAndSyncTotal(false);
        render();
      });
    });
    document.querySelectorAll("[data-ua-choukai]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.setup.choukaiCount = Number(btn.getAttribute("data-ua-choukai")) || 4;
        saveSetupAndSyncTotal(false);
        render();
      });
    });
    document.querySelectorAll("[data-ua-timer]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.setup.timerMode = btn.getAttribute("data-ua-timer") || "none";
        saveSetupAndSyncTotal(false);
        render();
      });
    });
    const inpSec = document.getElementById("inpUaPerQSec");
    if (inpSec) {
      inpSec.addEventListener("change", () => {
        state.setup.perQSecondsInput = inpSec.value;
        state.setup.perQSeconds = Math.max(5, Math.min(300, Math.floor(Number(inpSec.value)) || 30));
        saveSetupAndSyncTotal(false);
        render();
      });
    }
    document.querySelectorAll("[data-ua-psec]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const v = Number(btn.getAttribute("data-ua-psec")) || 30;
        state.setup.perQSeconds = v;
        state.setup.perQSecondsInput = String(v);
        saveSetupAndSyncTotal(false);
        render();
      });
    });
    const inpTMin = document.getElementById("inpUaTotalMin");
    if (inpTMin) {
      inpTMin.addEventListener("change", () => {
        state.setup.totalMinutesInput = inpTMin.value;
        state.setup.totalMinutes = Math.max(1, Math.min(180, Math.floor(Number(inpTMin.value)) || 60));
        saveSetupAndSyncTotal(false);
        render();
      });
    }
    document.querySelectorAll("[data-ua-tmin]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const m = Number(btn.getAttribute("data-ua-tmin")) || 60;
        state.setup.totalMinutes = m;
        state.setup.totalMinutesInput = String(m);
        saveSetupAndSyncTotal(false);
        render();
      });
    });
    document.querySelectorAll("[data-ua-corr]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.setup.correctionMode = btn.getAttribute("data-ua-corr") === "end" ? "end" : "drill";
        saveSetupAndSyncTotal(false);
        render();
      });
    });

    const btnLaunch = document.getElementById("btnUaLaunch");
    if (btnLaunch) btnLaunch.addEventListener("click", launchExamFromSetup);
  }

  function wireAudioGateEvents() {
    const btnTest = document.getElementById("btnUaTestAudio");
    if (btnTest) btnTest.addEventListener("click", playAudioTestSample);

    const btnBack = document.getElementById("btnUaBackSetup");
    if (btnBack) {
      btnBack.addEventListener("click", () => {
        stopAudio();
        state.phase = "setup";
        render();
      });
    }

    const btnOk = document.getElementById("btnUaAudioOk");
    if (btnOk) {
      btnOk.addEventListener("click", () => {
        stopAudio();
        if (!state.assembled || !state.assembled.valid) return;
        state.audioConfirmed = true;
        beginExamSession({ setup: state.assembled.setup, questions: state.assembled.questions });
      });
    }

    const btnFail = document.getElementById("btnUaAudioFail");
    if (btnFail) {
      btnFail.addEventListener("click", () => {
        stopAudio();
        state.audioConfirmed = false;
        state.audioIssue = true;
        state.audioStatus = "⚠️ Audio bermasalah. Cek volume HP/izin suara sebelum mulai.";
        render();
      });
    }
  }

  function wireRunningEvents() {
    const s = state.session;
    if (!s) return;
    const q = s.questions[s.step];
    const isDrill = s.correctionMode === "drill";

    document.querySelectorAll("[data-ua-opt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (isDrill && s.answers[q.uid]) return;
        stopAudio();
        const optIdx = Number(btn.getAttribute("data-ua-opt"));
        const ok = gradeFinalQuestion(q, { selectedOption: optIdx });
        s.answers[q.uid] = { selectedOption: optIdx, inputValue: "", ok, timedOut: false };
        saveDraftNow();
        render();
      });
    });

    const btnSubInput = document.getElementById("btnUaSubmitInput");
    const inp = document.getElementById("uaTextInput");
    const submitInput = () => {
      if (!inp) return;
      const val = inp.value.trim();
      if (!val) return;
      if (isDrill && s.answers[q.uid]) return;
      stopAudio();
      const ok = gradeFinalQuestion(q, { inputValue: val });
      s.answers[q.uid] = { selectedOption: null, inputValue: val, ok, timedOut: false };
      saveDraftNow();
      render();
    };
    if (btnSubInput) btnSubInput.addEventListener("click", submitInput);
    if (inp) {
      inp.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter") submitInput();
      });
    }

    const btnPlay = document.getElementById("btnUaPlayChoukai");
    if (btnPlay) btnPlay.addEventListener("click", () => playChoukaiQuestionAudio(q));
    const btnStop = document.getElementById("btnUaStopPlay");
    if (btnStop) btnStop.addEventListener("click", () => { stopAudio(); render(); });

    const btnPrev = document.getElementById("btnUaPrev");
    if (btnPrev && s.step > 0) {
      btnPrev.addEventListener("click", () => {
        stopAudio();
        s.step -= 1;
        saveDraftNow();
        render();
      });
    }

    const btnNext = document.getElementById("btnUaNext");
    if (btnNext && s.step + 1 < s.questions.length) {
      btnNext.addEventListener("click", () => {
        stopAudio();
        s.step += 1;
        if (s.timerMode === "per_q") {
          s.timeLeftSec = s.perQSeconds;
          startSessionTimer();
        }
        saveDraftNow();
        render();
      });
    }

    const btnDrawer = document.getElementById("btnUaDrawer");
    if (btnDrawer) {
      btnDrawer.addEventListener("click", () => {
        state.drawerOpen = true;
        render();
      });
    }
    const btnCloseDrawer = document.getElementById("btnUaCloseDrawer");
    if (btnCloseDrawer) {
      btnCloseDrawer.addEventListener("click", () => {
        state.drawerOpen = false;
        render();
      });
    }
    document.querySelectorAll("[data-ua-jump]").forEach((btn) => {
      btn.addEventListener("click", () => {
        stopAudio();
        s.step = Number(btn.getAttribute("data-ua-jump")) || 0;
        state.drawerOpen = false;
        saveDraftNow();
        render();
      });
    });

    const btnFlag = document.getElementById("btnUaFlag");
    if (btnFlag && !isDrill) {
      btnFlag.addEventListener("click", () => {
        if (!s.flagged || typeof s.flagged !== "object") s.flagged = {};
        if (s.flagged[q.uid]) delete s.flagged[q.uid];
        else s.flagged[q.uid] = true;
        saveDraftNow();
        render();
      });
    }

    const drawerOverlay = document.getElementById("uaDrawerOverlay");
    if (drawerOverlay) {
      drawerOverlay.addEventListener("click", (ev) => {
        if (ev.target === drawerOverlay) {
          state.drawerOpen = false;
          render();
        }
      });
    }

    const openFinishConfirm = () => {
      state.drawerOpen = false;
      state.confirmFinishOpen = true;
      render();
    };

    const btnFinish = document.getElementById("btnUaFinish");
    if (btnFinish) btnFinish.addEventListener("click", openFinishConfirm);
    const btnFinishTop = document.getElementById("btnUaFinishTop");
    if (btnFinishTop) btnFinishTop.addEventListener("click", openFinishConfirm);
    const btnFinishDrawer = document.getElementById("btnUaFinishDrawer");
    if (btnFinishDrawer) btnFinishDrawer.addEventListener("click", openFinishConfirm);

    const confirmModal = document.getElementById("uaConfirmModal");
    if (confirmModal) {
      const summary = getSessionSummary(s);
      confirmModal.addEventListener("click", (ev) => {
        if (ev.target === confirmModal) {
          state.confirmFinishOpen = false;
          render();
        }
      });
      const btnConfirmCancel = document.getElementById("btnUaConfirmCancel");
      if (btnConfirmCancel) {
        btnConfirmCancel.addEventListener("click", () => {
          state.confirmFinishOpen = false;
          render();
        });
      }
      const btnConfirmOk = document.getElementById("btnUaConfirmOk");
      if (btnConfirmOk) {
        btnConfirmOk.addEventListener("click", () => {
          state.confirmFinishOpen = false;
          finishSession(s.step + 1 >= s.questions.length ? "Selesai dikerjakan" : "Dikumpulkan peserta");
        });
      }
      const btnJumpEmpty = document.getElementById("btnUaConfirmJumpEmpty");
      if (btnJumpEmpty && summary.firstUnansweredIdx >= 0) {
        btnJumpEmpty.addEventListener("click", () => {
          stopAudio();
          state.confirmFinishOpen = false;
          s.step = summary.firstUnansweredIdx;
          saveDraftNow();
          render();
        });
      }
      const btnJumpFlag = document.getElementById("btnUaConfirmJumpFlag");
      if (btnJumpFlag && summary.firstFlaggedIdx >= 0) {
        btnJumpFlag.addEventListener("click", () => {
          stopAudio();
          state.confirmFinishOpen = false;
          s.step = summary.firstFlaggedIdx;
          saveDraftNow();
          render();
        });
      }
    }
  }

  function wireResultEvents() {
    const res = state.result;
    if (!res) return;

    document.querySelectorAll("[data-ua-rfilter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.reviewFilter = btn.getAttribute("data-ua-rfilter") || "all";
        render();
      });
    });

    const btnRetryWrong = document.getElementById("btnUaRetryWrong");
    if (btnRetryWrong) {
      btnRetryWrong.addEventListener("click", () => {
        const wrongQs = res.questions
          .filter((q) => !(res.answers[q.uid] && res.answers[q.uid].ok))
          .map((q, idx) => ({ ...q, uid: `mob_ua_retry_${idx + 1}`, number: idx + 1 }));
        if (wrongQs.length === 0) return;
        beginExamSession({ setup: res.setup, questions: wrongQs, isWrongRetry: true });
      });
    }

    const btnRerun = document.getElementById("btnUaRerunSame");
    if (btnRerun) btnRerun.addEventListener("click", launchExamFromSetup);

    const btnReconfig = document.getElementById("btnUaReconfig");
    if (btnReconfig) {
      btnReconfig.addEventListener("click", () => {
        state.phase = "setup";
        render();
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

    const btnTheme = document.getElementById("btnUaTheme");
    if (btnTheme) {
      btnTheme.addEventListener("click", () => applyTheme(state.theme === "dark" ? "light" : "dark"));
    }

    const btnRomaji = document.getElementById("btnUaRomaji");
    if (btnRomaji) {
      btnRomaji.addEventListener("click", () => {
        state.showRomaji = !state.showRomaji;
        savePrefsPatch({ showRomaji: state.showRomaji });
        render();
      });
    }

    const btnBackMob = document.getElementById("btnUaBackMobile");
    if (btnBackMob) {
      btnBackMob.addEventListener("click", (ev) => {
        if (state.phase === "running") {
          saveDraftNow();
          if (!window.confirm("Ujian sedang berlangsung. Draft tersimpan otomatis — keluar ke Mode Mobile?")) {
            ev.preventDefault();
          }
        }
      });
    }

    window.addEventListener("keydown", (ev) => {
      if (ev.key === "Escape" && state.confirmFinishOpen) {
        state.confirmFinishOpen = false;
        render();
      }
    });
    window.addEventListener("pagehide", saveDraftNow);
    render();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})(typeof window !== "undefined" ? window : globalThis);
