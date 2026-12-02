import {
  ASSET_VERSION,
  BAB_RANGE,
  CHAPTER_QUIZ_MAX,
  EXPECTED_QUESTIONS_PER_BAB,
  FINAL_HARD_CAP,
  FINAL_MAX_PER_BAB,
  N4_SYLLABUS_BLOCKS,
  N5_PREREQ_URL,
  READING_AID_MODES
} from "./core/config.js";
import { filterTestablePool, isLegacyOnlyItem } from "./core/edition.js";
import {
  buildFinalDistributionNote,
  buildFinalExamQuestions,
  buildProfileBackupJson,
  clampChapterQuizCount,
  sampleChapterQuizQuestions,
  validateFinalSetup
} from "./core/final-exam.js";
import { inferKotobaEmoji, KOTOBA_EMOJI_SIZES } from "./core/emot-visual.js";
import { editionBadgeHtml, escapeHtml, renderFuriganaHtml, stripFuriganaForTts } from "./core/furigana.js";
import {
  N4_CONJUGATION_LABS,
  filterAndSortChapters,
  getLabByBab,
  getLabById,
  getNextRecommendedChapter,
  isChapterMastered
} from "./core/navigation-lab.js";
import { mountN5PrereqGate } from "./core/prereq-gate.js";
import {
  build as buildRoute,
  current as currentRoute,
  init as initRoute,
  onChange as onRouteChange,
  push as pushRoute,
  replace as replaceRoute
} from "./core/router.js";
import {
  createEmptyProfile,
  generateProfileId,
  loadPrefs,
  loadProfileStore,
  loadTheme,
  persistPrefs,
  persistProfileStore,
  persistTheme,
  recordKanjiWriteProgress,
  recordProfileHistory,
  sanitizeFinalSetup,
  upsertBestScore,
  validateImportPayload
} from "./core/store.js";
import { ensureKanjiWriterAssets, createStrokeWriterSession } from "./core/kanji-writer.js";
import {
  buildConjugationDrillPool,
  buildConjugationDrillQuestion,
  buildKanjiDrillQuestion,
  buildLoopedDeck,
  filterKotobaPool,
  queueRequeueItem,
  sanitizeKotobaPoolFilter,
  sanitizeLoopTarget
} from "./core/drill-engine.js";
import { getQuestionQuickAnswer, renderOptionBreakdownHtml } from "./core/question-explain.js";
import {
  MAX_FLASHCARD_REQUEUE,
  buildKanjiQuizQuestions,
  buildKotobaQuizQuestions,
  clampKotobaQuizCount,
  createFlashcardSession,
  gradeFlashcard,
  isRecallAnswerCorrect,
  orderKotobaEd2First
} from "./core/study-engines.js";
import {
  KAIWA_TIMING,
  computeSafetyTimeoutMs,
  describeVoiceRouterStatus,
  extractKaiwaTtsText,
  filterJapaneseVoices,
  resolveJapaneseVoice,
  voiceKeyOf
} from "./core/voice-router.js";

const READING_AID_LABELS = {
  furigana: "Bacaan: Furigana",
  kanji_only: "Bacaan: Kanji Saja",
  romaji: "Bacaan: Romaji"
};

const FILTER_LABELS = [
  { id: "all", label: "Semua (25)" },
  { id: "26-37", label: "Bab 26–37" },
  { id: "38-50", label: "Bab 38–50" },
  { id: "done", label: "Tuntas ≥80%" },
  { id: "todo", label: "Belum" }
];

const state = {
  theme: "dark",
  prefs: null,
  store: null,
  view: "overview", // "overview" | "chapter" | "lab" | "kanji" | "refs" | "final_exam" | "fondasi" | "stats"
  activeBab: BAB_RANGE.MIN,
  chapterTab: "materi", // "materi" | "kotoba" | "kaiwa" | "dokkai" | "lab" | "quiz"
  chapterFilter: "all",
  chapterSort: "book", // "book" | "todo_first"
  activeLabId: N4_CONJUGATION_LABS[0].id,
  labViewMode: "explore", // "explore" | "drill"
  labDrillLabs: N4_CONJUGATION_LABS.map((l) => l.id),
  labDrillLoop: 1,
  labDrillCustomLoop: 3,
  labDrillHideClue: false,
  labDrillSession: null,
  labItemIdx: {},
  cheatModalOpen: false,
  cheatModalBab: BAB_RANGE.MIN,
  n3n2Notice: false,
  profileModalOpen: false,
  profileModalError: "",
  profileModalSuccess: "",
  profileResetArmed: false,
  finalExam: null,
  kotobaSearch: "",
  kotobaSubMode: "flip", // "flip" | "list" | "kquiz"
  kotobaPoolFilter: "all", // "all" | "unmastered" | "mastered" | "review"
  kotobaShowLegacy: false,
  kotobaWaveSize: "10",
  kotobaBatchSize: "10", // "5" | "10" | "15" | "all"
  kotobaGridPage: 0,
  kotobaFlippedMap: {},
  kotobaFlipDir: "jp2id", // "jp2id" | "id2jp"
  kotobaAutoAudio: false,
  kotobaRomajiMode: "on", // "on" | "back" | "off"
  kotobaShuffledOrder: null,
  kotobaTableHideMeaning: false,
  kotobaTableRevealed: {},
  flashSession: null,
  kquizScope: "chapter", // "chapter" | "all" | "unmastered" | "review"
  kquizCount: 20,
  kquizMode: "mcq", // "mcq" | "recall" | "mixed"
  kquizSession: null,
  kanjiFilterBab: "all",
  kanjiViewMode: "deck", // "deck" | "write" | "drill"
  kanjiSearch: "",
  kanjiQuizCount: 15,
  kanjiQuizSession: null,
  kanjiWriteDataset: "dek", // "dek" | "kotoba"
  kanjiWriteBabs: [26],
  kanjiWriteSelected: [],
  kanjiWritePracticeMode: "hafalan", // "hafalan" | "test"
  kanjiWriteLoop: 1,
  kanjiWriteCustomLoop: 2,
  kanjiWriteShowOutline: true,
  kanjiWriteLeniency: 1.3,
  kanjiWriteSession: null,
  kanjiWriteStatus: "",
  kanjiWriteBusy: false,
  kanjiWriteRenderToken: 0,
  kanjiDrillMode: "kanji2arti", // "kanji2arti" | "kanji2read" | "arti2kanji"
  kanjiDrillBabs: [26],
  kanjiDrillLoop: 1,
  kanjiDrillCustomLoop: 3,
  kanjiDrillHideClue: false,
  kanjiDrillSession: null,
  quizSetupLimit: 20,
  quizShuffle: true,
  quiz: null,
  kaiwaQuizSession: null,
  refCategory: "all", // "all" | "rambu" | "administrasi" | "komunikasi" | "survive" | "mensetsu"
  mensetsuCategory: "all",
  refSearch: "",
  finalReviewFilter: "all",
  dokkaiSession: null,
  dokkaiShowId: false,
  speakingId: null,
  kaiwaStyle: "formal", // "formal" | "casual" | "situasi"
  kaiwaSituasiIdx: 0,
  kaiwaListenRepeat: false,
  kaiwaMuteGender: "off", // "off" | "male" | "female"
  kaiwaHideId: false,
  kaiwaRate: 1.0,
  kaiwaSwapGender: false,
  kaiwaMaleURI: "",
  kaiwaFemaleURI: "",
  kaiwaStatusText: "",
  kaiwaTimer: null,
  kaiwaToken: 0,
  deferredPrompt: null
};

const $ = (id) => document.getElementById(id);

// ===== URL ROUTING (hash) =====
// Rute PC:
//   #/                     Peta Bab 26–50
//   #/bab/26               Bab 26 · materi
//   #/bab/26/kotoba        Bab 26 · tab kotoba / kaiwa / dokkai / lab / quiz
//   #/lab                  Lab Konjugasi Global
//   #/kanji                Kanji
//   #/refs[/<kategori>]    Panduan Jepang
//   #/tes-akhir            Tes Akhir Bab 26–50
// Rute Mode Mobile (#/modul/26, #/kquiz, #/kanji/26) tetap diterima, supaya
// deep link dari HP tidak berakhir di halaman kosong.
const CHAPTER_TABS = ["materi", "kotoba", "kaiwa", "dokkai", "lab", "quiz"];
const REF_CATEGORIES = ["all", "rambu", "administrasi", "komunikasi", "survive", "mensetsu"];
// Selama render awal / popstate, perubahan state tidak boleh menambah entri history.
let applyingRoute = true;

function clampRouteBab(value) {
  const num = Number(value);
  if (!Number.isFinite(num)) return BAB_RANGE.MIN;
  return Math.max(BAB_RANGE.MIN, Math.min(BAB_RANGE.MAX, Math.round(num)));
}

function buildRouteFromState() {
  if (state.view === "chapter") {
    const parts = ["bab", state.activeBab];
    if (state.chapterTab && state.chapterTab !== "materi") parts.push(state.chapterTab);
    return buildRoute(parts);
  }
  if (state.view === "fondasi") return buildRoute(["fondasi"]);
  if (state.view === "stats") return buildRoute(["stats"]);
  if (state.view === "lab") return buildRoute(["lab"]);
  if (state.view === "kanji") return buildRoute(["kanji"]);
  if (state.view === "refs") {
    return buildRoute(state.refCategory && state.refCategory !== "all" ? ["refs", state.refCategory] : ["refs"]);
  }
  if (state.view === "final_exam") return buildRoute(["tes-akhir"]);
  return buildRoute([]);
}

function syncRoute(opts) {
  const hash = buildRouteFromState();
  if (!hash) return;
  if (applyingRoute) {
    replaceRoute(hash);
    return;
  }
  if (opts && opts.replace) replaceRoute(hash);
  else pushRoute(hash);
}

function applyRoute(parts) {
  const p = Array.isArray(parts) ? parts : [];
  const head = String(p[0] || "").toLowerCase();
  applyingRoute = true;
  try {
    if (head === "bab") {
      const tab = CHAPTER_TABS.includes(p[2]) ? p[2] : "materi";
      openView("chapter", clampRouteBab(p[1]), tab, { fromHistory: true });
    } else if (head === "fondasi") {
      openView("fondasi", null, null, { fromHistory: true });
    } else if (head === "stats") {
      openView("stats", null, null, { fromHistory: true });
    } else if (head === "lab") {
      openView("lab", null, null, { fromHistory: true });
    } else if (head === "kanji") {
      openView("kanji", null, null, { fromHistory: true });
    } else if (head === "refs") {
      state.refCategory = REF_CATEGORIES.includes(p[1]) ? p[1] : "all";
      openView("refs", null, null, { fromHistory: true });
    } else if (head === "tes-akhir") {
      openView("final_exam", null, null, { fromHistory: true });
    } else if (head === "modul") {
      // Padanan rute Mode Mobile bila link PC dibuka tanpa gate HP.
      openView("chapter", clampRouteBab(p[1]), "quiz", { fromHistory: true });
    } else if (head === "kotoba") {
      openView("chapter", clampRouteBab(p[1]), "kotoba", { fromHistory: true });
    } else if (head === "kaiwa") {
      openView("chapter", clampRouteBab(p[1]), "kaiwa", { fromHistory: true });
    } else if (head === "kquiz") {
      openView("chapter", state.activeBab, "quiz", { fromHistory: true });
    } else {
      openView("overview", null, null, { fromHistory: true });
    }
  } finally {
    applyingRoute = false;
    syncRoute({ replace: true });
  }
}


function getActiveProfile() {
  const profiles = state.store?.profiles || {};
  return profiles[state.store?.activeId] || Object.values(profiles)[0];
}

function getAllModules() {
  return [...(window.MNN_N4_MODULES || [])].sort((a, b) => a.num - b.num);
}

function getAllModulesMap() {
  const map = new Map();
  for (const mod of window.MNN_N4_MODULES || []) {
    if (mod && Number.isInteger(mod.num)) map.set(mod.num, mod);
  }
  return map;
}

function getKotobaRawByBab(bab) {
  return (window.MNN_N4_KOTOBA && window.MNN_N4_KOTOBA[String(bab)]) || [];
}

function getAllKotobaRaw() {
  const out = [];
  for (let b = BAB_RANGE.MIN; b <= BAB_RANGE.MAX; b++) {
    out.push(...getKotobaRawByBab(b));
  }
  return out;
}

function getKotobaByBab(bab) {
  return filterTestablePool(getKotobaRawByBab(bab), {
    includeLegacyEdition: state.prefs.includeLegacyEdition
  });
}

function getBankByBab(bab) {
  const raw = (window.MNN_N4_BANK && window.MNN_N4_BANK[String(bab)]) || [];
  return filterTestablePool(raw, { includeLegacyEdition: state.prefs.includeLegacyEdition });
}

function getKaiwaByBab(bab) {
  const formal = (window.MNN_N4_KAIWA && window.MNN_N4_KAIWA[String(bab)]) || null;
  if (state.kaiwaStyle === "situasi") {
    const list = Array.isArray(window.MNN_N4_KAIWA_SITUASI) ? window.MNN_N4_KAIWA_SITUASI : [];
    const safeIdx = Math.max(0, Math.min(state.kaiwaSituasiIdx || 0, Math.max(0, list.length - 1)));
    return list[safeIdx] || formal;
  }
  if (state.kaiwaStyle === "casual") {
    return (window.MNN_N4_KAIWA_CASUAL && window.MNN_N4_KAIWA_CASUAL[String(bab)]) || formal;
  }
  return formal;
}

function stopSpeech() {
  state.kaiwaToken += 1;
  if (state.kaiwaTimer) {
    clearTimeout(state.kaiwaTimer);
    state.kaiwaTimer = null;
  }
  state.speakingId = null;
  state.kaiwaStatusText = "";
  if ("speechSynthesis" in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
  }
}

function speakJapanese(text, { gender = "neutral", slot = 0, tempo = "normal", onEnd } = {}) {
  if (!("speechSynthesis" in window)) return;
  stopSpeech();
  const clean = extractKaiwaTtsText(text);
  if (!clean) return;
  const token = state.kaiwaToken;
  const voices = window.speechSynthesis.getVoices?.() || [];
  const resolved = resolveJapaneseVoice(voices, {
    gender,
    slot,
    tempo,
    baseRate: state.kaiwaRate,
    swapGender: state.kaiwaSwapGender,
    manualMaleURI: state.kaiwaMaleURI,
    manualFemaleURI: state.kaiwaFemaleURI
  });
  const utter = new SpeechSynthesisUtterance(clean);
  utter.lang = "ja-JP";
  utter.rate = resolved.rate;
  utter.pitch = resolved.pitch;
  if (resolved.voice) utter.voice = resolved.voice;
  let settled = false;
  const done = () => {
    if (settled || state.kaiwaToken !== token) return;
    settled = true;
    if (state.kaiwaTimer) {
      clearTimeout(state.kaiwaTimer);
      state.kaiwaTimer = null;
    }
    if (typeof onEnd === "function") onEnd();
  };
  state.kaiwaTimer = setTimeout(done, computeSafetyTimeoutMs(clean, resolved.rate));
  utter.onend = done;
  utter.onerror = done;
  window.speechSynthesis.speak(utter);
}

function playFullKaiwa(kaiwa) {
  if (!kaiwa) return;
  stopSpeech();
  const token = state.kaiwaToken;
  const roleMap = new Map();
  const genderSlots = { male: 0, female: 0, neutral: 0 };
  (kaiwa.roles || []).forEach((r) => {
    const g = r.gender === "male" || r.gender === "female" ? r.gender : "neutral";
    const slot = genderSlots[g]++;
    roleMap.set(r.id, { ...r, slot });
  });

  const queue = [];
  if (state.prefs?.kaiwaWithIntro !== false && (kaiwa.intro?.tts || kaiwa.intro?.jp)) {
    queue.push({ id: "intro", isDialog: false, entry: kaiwa.intro, gender: "female", slot: 0, tempo: kaiwa.intro.tempo || "tenang" });
  }
  (kaiwa.lines || []).forEach((line, idx) => {
    const role = roleMap.get(line.speakerId);
    queue.push({
      id: `line-${idx}`,
      isDialog: true,
      entry: line,
      gender: line.gender || role?.gender || "neutral",
      slot: role?.slot || 0,
      tempo: role?.tempo || "normal"
    });
  });
  if (state.prefs?.kaiwaWithIntro !== false && (kaiwa.outro?.tts || kaiwa.outro?.jp)) {
    queue.push({ id: "outro", isDialog: false, entry: kaiwa.outro, gender: "female", slot: 0, tempo: kaiwa.outro.tempo || "tenang" });
  }

  let cursor = 0;
  const step = () => {
    if (state.kaiwaToken !== token) return;
    if (cursor >= queue.length) {
      stopSpeech();
      renderWorkspace();
      return;
    }
    const item = queue[cursor++];
    state.speakingId = item.id;
    const isMuted = item.isDialog && state.kaiwaMuteGender !== "off" && item.gender === state.kaiwaMuteGender;
    const clean = extractKaiwaTtsText(item.entry);

    const scheduleNext = () => {
      if (state.kaiwaToken !== token) return;
      if (item.isDialog && state.kaiwaListenRepeat) {
        state.kaiwaStatusText = "🔁 Giliran Anda menirukan (jeda 4 detik)...";
        renderWorkspace();
        state.kaiwaTimer = setTimeout(step, KAIWA_TIMING.LISTEN_REPEAT_PAUSE_MS);
      } else {
        state.kaiwaTimer = setTimeout(step, KAIWA_TIMING.NORMAL_GAP_MS);
      }
    };

    if (isMuted || !("speechSynthesis" in window) || !clean) {
      state.kaiwaStatusText = isMuted
        ? `🎭 Giliran peran Anda (${item.gender === "male" ? "Pria" : "Wanita"} · hening 2,6 dtk)...`
        : "Sedang membaca...";
      renderWorkspace();
      state.kaiwaTimer = setTimeout(step, isMuted ? KAIWA_TIMING.MUTED_GENDER_SILENCE_MS : KAIWA_TIMING.NORMAL_GAP_MS);
      return;
    }

    const voices = window.speechSynthesis.getVoices?.() || [];
    const resolved = resolveJapaneseVoice(voices, {
      gender: item.gender,
      slot: item.slot,
      tempo: item.tempo,
      baseRate: state.kaiwaRate,
      swapGender: state.kaiwaSwapGender,
      manualMaleURI: state.kaiwaMaleURI,
      manualFemaleURI: state.kaiwaFemaleURI
    });
    state.kaiwaStatusText = `🔊 Memutar ${item.id} · ${resolved.label}`;
    renderWorkspace();

    const utter = new SpeechSynthesisUtterance(clean);
    utter.lang = "ja-JP";
    utter.rate = resolved.rate;
    utter.pitch = resolved.pitch;
    if (resolved.voice) utter.voice = resolved.voice;
    let settled = false;
    const done = () => {
      if (settled || state.kaiwaToken !== token) return;
      settled = true;
      if (state.kaiwaTimer) {
        clearTimeout(state.kaiwaTimer);
        state.kaiwaTimer = null;
      }
      scheduleNext();
    };
    state.kaiwaTimer = setTimeout(done, computeSafetyTimeoutMs(clean, resolved.rate));
    utter.onend = done;
    utter.onerror = done;
    window.speechSynthesis.speak(utter);
  };
  step();
}

function showQuotaBanner(res) {
  const banner = $("storageQuotaBanner");
  if (!banner) return;
  if (!res || res.ok) {
    banner.hidden = true;
    banner.textContent = "";
    return;
  }
  banner.hidden = false;
  banner.textContent = res.message || "Gagal menyimpan progres lokal.";
}

function applyTheme(theme) {
  state.theme = theme === "light" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", state.theme);
  const label = $("themeLabel");
  const btn = $("btnToggleTheme");
  if (label) label.textContent = state.theme === "dark" ? "Gelap" : "Terang";
  if (btn) btn.setAttribute("aria-pressed", String(state.theme === "dark"));
}

function applyReadingAid(mode) {
  const safeMode = READING_AID_MODES.includes(mode) ? mode : "furigana";
  document.body.setAttribute("data-reading-aid", safeMode);
  const label = $("readingAidLabel");
  if (label) label.textContent = READING_AID_LABELS[safeMode];
}

function applyLegacyEditionToggle(enabled) {
  const active = Boolean(enabled);
  const btn = $("btnToggleLegacyEdition");
  const lbl = $("legacyEditionLabel");
  if (lbl) lbl.textContent = active ? "Materi Lama Tes: ON (Ed. 1+2)" : "Materi Lama Tes: OFF";
  if (btn) {
    btn.setAttribute("aria-pressed", String(active));
    btn.classList.toggle("pill-btn-warn", active);
  }
}

function updateCheatButtonLabel() {
  const lbl = $("cheatBtnLabel");
  if (!lbl) return;
  lbl.textContent =
    state.view === "chapter" && state.activeBab
      ? `⚡ Rumus Bab ${state.activeBab}`
      : "⚡ Rumus Cepat";
}

function updateProfileButtonLabel() {
  const lbl = $("profileBtnLabel");
  const prof = getActiveProfile();
  if (lbl) lbl.textContent = `👤 ${prof?.name || "Profil"}`;
}

function getKotobaEmojiSize() {
  const size = state.prefs?.kotobaEmojiSize;
  return KOTOBA_EMOJI_SIZES.includes(size) ? size : "large";
}

function kotobaEmojiHtml(card, extraClass = "") {
  const size = getKotobaEmojiSize();
  if (size === "off") return "";
  const emoji = inferKotobaEmoji(card);
  if (!emoji) return "";
  const sizeCls = size === "large" ? "kotoba-emoji-lg" : "kotoba-emoji-md";
  return `<span class="kotoba-emoji ${sizeCls} ${extraClass}" aria-hidden="true">${emoji}</span>`;
}

function setKotobaEmojiSize(size) {
  if (!KOTOBA_EMOJI_SIZES.includes(size)) return;
  state.prefs.kotobaEmojiSize = size;
  showQuotaBanner(persistPrefs(window.localStorage, state.prefs));
  renderWorkspace();
}

function renderEmojiSizeChipsHtml() {
  const active = getKotobaEmojiSize();
  return KOTOBA_EMOJI_SIZES.map((size) => {
    const label = size === "large" ? "😀 Gede" : size === "normal" ? "🙂 Normal" : "🚫 OFF";
    return `<button type="button" class="filter-chip ${active === size ? "is-active" : ""}" data-emoji-size="${size}">${label}</button>`;
  }).join("");
}

/** Label soal Tes Akhir tanpa menduplikasi "Bab X" (badge bank sudah memuatnya). */
function examBadgeLabel(q) {
  const badge = String(q?.badge || "").trim();
  const bab = q?.bab ? `Bab ${q.bab}` : "";
  if (!badge) return bab || "Tes Akhir";
  if (badge.startsWith("Bab ")) return badge;
  return bab ? `${bab} · ${badge}` : badge;
}

/**
 * Merender kotak Jawaban Cepat + Pembahasan + Analisis 4 opsi A/B/C/D (auto-open bila salah).
 */
function renderQuestionExplainBox(q, pickedIdx, { showRomaji = true, clsPrefix = "opt-exp", showOptionId = true } = {}) {
  if (!q) return "";
  const hasPicked = pickedIdx !== undefined && pickedIdx !== null;
  const isWrong = hasPicked && pickedIdx !== q.answer;
  const qa = getQuestionQuickAnswer(q);
  const breakdown = renderOptionBreakdownHtml(q, pickedIdx, { clsPrefix, showRomaji, showOptionId });
  return `
    <div class="explain-box ${isWrong ? "is-wrong-state" : ""}" style="margin-top:12px;">
      ${
        qa
          ? `<div class="quick-answer-pill">⚡ <strong>Jawaban Cepat:</strong> ${renderFuriganaHtml(qa)}</div>`
          : ""
      }
      <div class="explain-main-text"><strong>Pembahasan:</strong> ${renderFuriganaHtml(q.explain || "")}</div>
      ${
        breakdown
          ? `<details class="explain-breakdown" ${isWrong ? "open" : ""}>
              <summary>${isWrong ? "🔍 Analisis Lengkap 4 Opsi (A / B / C / D) — dibuka otomatis" : "🔍 Lihat Analisis 4 Opsi (A / B / C / D)"}</summary>
              ${breakdown}
            </details>`
          : ""
      }
    </div>
  `;
}

let activeWriterInstance = null;

function extractKanjiChars(text) {
  const hits = String(text || "").match(/[\u4e00-\u9faf\u3400-\u4dbf]/g) || [];
  return [...new Set(hits)];
}

function getKanjiWritePool(dataset = state.kanjiWriteDataset, selectedBabs = state.kanjiWriteBabs) {
  if (!Array.isArray(selectedBabs) || selectedBabs.length === 0) return [];
  const wantedBabs = new Set(selectedBabs.map(Number));
  const strokes = window.MNN_N4_KANJI_STROKES || {};
  const strokesLoaded = Object.keys(strokes).length > 0;
  if (dataset === "kotoba") {
    const out = [];
    const seen = new Set();
    for (let b = BAB_RANGE.MIN; b <= BAB_RANGE.MAX; b++) {
      if (!wantedBabs.has(b)) continue;
      for (const w of getKotobaRawByBab(b)) {
        const chars = extractKanjiChars(w.kanji || "");
        for (const ch of chars) {
          if (seen.has(ch)) continue;
          seen.add(ch);
          out.push({
            id: `kw_${b}_${ch}`,
            kanji: ch,
            bab: b,
            arti: w.arti || "",
            on: "",
            kun: w.kana || "",
            examples: [{ jp: w.kanji || w.kana, romaji: w.romaji || "", arti: w.arti || "" }],
            hasStroke: strokesLoaded ? Boolean(strokes[ch]) : true
          });
        }
      }
    }
    return out;
  }
  const dek = (window.MNN_N4_KANJI || []).filter((k) => wantedBabs.has(Number(k.bab)));
  return dek.map((k) => ({ ...k, hasStroke: strokesLoaded ? Boolean(strokes[k.kanji]) : true }));
}

function advanceKanjiWriteCard(nextIdxOffset = 1) {
  const ses = state.kanjiWriteSession;
  if (!ses) return;
  const nextIdx = ses.idx + nextIdxOffset;
  if (nextIdx >= ses.deck.length) {
    if (sanitizeLoopTarget(ses.loopTarget) === 0 && ses.baseItems.length > 0) {
      ses.round = (ses.round || 1) + 1;
      ses.deck = buildLoopedDeck(ses.baseItems, 1);
      ses.idx = 0;
      ses.charCompleted = false;
      ses.mistakes = 0;
      state.kanjiWriteStatus = `Putaran Infinite #${ses.round} dimulai!`;
      renderWorkspace();
      return;
    }
    ses.finished = true;
    const prof = getActiveProfile();
    recordProfileHistory(prof, {
      kind: "kanji_write",
      scope: `${state.kanjiWriteDataset}`,
      label: `Tulis Kanji N4 (${ses.deck.length} kartu · ${ses.practiceMode === "test" ? "Test" : "Hafalan"})`,
      correct: ses.passedCount || 0,
      total: ses.deck.length
    });
    showQuotaBanner(persistProfileStore(window.localStorage, state.store));
    renderWorkspace();
    return;
  }
  ses.idx = nextIdx;
  ses.charCompleted = false;
  ses.mistakes = 0;
  state.kanjiWriteStatus = "";
  renderWorkspace();
}

async function mountActiveKanjiWriter(autoAnimate = false) {
  const stageEl = $("kanjiWriteStage");
  const ses = state.kanjiWriteSession;
  if (!stageEl || !ses || ses.finished) {
    activeWriterInstance = null;
    return;
  }
  const cur = ses.deck[ses.idx];
  if (!cur) return;
  const renderToken = (state.kanjiWriteRenderToken = (state.kanjiWriteRenderToken || 0) + 1);
  stageEl.innerHTML = `<div class="stat-lbl">Memuat data goresan ${escapeHtml(cur.kanji)}...</div>`;
  try {
    const assets = await ensureKanjiWriterAssets({ basePath: "." });
    if ((state.kanjiWriteRenderToken || 0) !== renderToken || !$("kanjiWriteStage")) return;
    const charData = assets.strokes[cur.kanji];
    if (!charData) {
      stageEl.innerHTML = `<div class="trap-box">Data goresan untuk 「${escapeHtml(cur.kanji)}」 tidak tersedia offline.</div>`;
      return;
    }
    const isTest = ses.practiceMode === "test";
    const writer = createStrokeWriterSession(stageEl, cur.kanji, charData, {
      size: 250,
      showOutline: isTest ? false : state.kanjiWriteShowOutline,
      leniency: Number(state.kanjiWriteLeniency) || 1.3,
      showHintAfterMisses: 3
    });
    activeWriterInstance = writer;
    if (!writer) return;
    if (autoAnimate) {
      writer.animateCharacter({
        onComplete: () => {
          if ((state.kanjiWriteRenderToken || 0) === renderToken) {
            writer.quiz(buildQuizHandlers(cur, ses, charData));
          }
        }
      });
    } else {
      writer.quiz(buildQuizHandlers(cur, ses, charData));
    }
  } catch (err) {
    if ($("kanjiWriteStage")) {
      $("kanjiWriteStage").innerHTML = `<div class="trap-box">Gagal memuat hanzi-writer offline: ${escapeHtml(err?.message || "Unknown")}</div>`;
    }
  }
}

function buildQuizHandlers(cur, ses, charData) {
  return {
    onMistake: () => {
      ses.mistakes = (ses.mistakes || 0) + 1;
      const msgEl = $("kanjiWriteLiveStatus");
      if (msgEl) {
        msgEl.textContent = ses.mistakes >= 3
          ? `💡 Salah ${ses.mistakes}× — petunjuk arah goresan ditampilkan!`
          : `✕ Goresan kurang tepat (${ses.mistakes}/3 menuju petunjuk).`;
      }
    },
    onComplete: () => {
      ses.charCompleted = true;
      ses.passedCount = (ses.passedCount || 0) + 1;
      const prof = getActiveProfile();
      recordKanjiWriteProgress(prof, cur.kanji, ses.mistakes || 0);
      const strokeLen = charData?.strokes?.length || 0;
      const strokeNote = strokeLen ? `${strokeLen} goresan · ` : "";
      if (ses.practiceMode === "hafalan" && (ses.mistakes || 0) >= 3) {
        queueRequeueItem(ses.deck, ses.idx, cur, 2);
        state.kanjiWriteStatus = `✅ ${cur.kanji} selesai (salah ${ses.mistakes}×, dijadwalkan ulang +2 langkah).`;
      } else {
        state.kanjiWriteStatus = `🎉 Mantap! ${cur.kanji} benar (${strokeNote}salah ${ses.mistakes || 0}×).`;
      }
      showQuotaBanner(persistProfileStore(window.localStorage, state.store));
      const msgEl = $("kanjiWriteLiveStatus");
      if (msgEl) msgEl.textContent = state.kanjiWriteStatus;
      const nextBtn = $("btnKanjiWriteNext");
      if (nextBtn) nextBtn.disabled = false;
    }
  };
}

function shuffleCopy(list) {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function renderFilterChipsHtml(activeFilter) {
  return FILTER_LABELS.map(
    (f) =>
      `<button type="button" class="filter-chip ${activeFilter === f.id ? "is-active" : ""}" data-ch-filter="${f.id}">${escapeHtml(f.label)}</button>`
  ).join("");
}

function renderSidebar() {
  const list = $("chapterList");
  const progressText = $("sidebarProgressText");
  const progressBar = $("sidebarProgressBar");
  const progressFill = $("sidebarProgressFill");
  const profile = getActiveProfile();
  const chaptersScore = profile.chapters || {};
  const allMods = getAllModules();

  const masteredCount = allMods.filter((m) => isChapterMastered(chaptersScore, m.num)).length;
  const pct = Math.round((masteredCount / BAB_RANGE.TOTAL) * 100);

  if (progressText) progressText.textContent = `${masteredCount} / ${BAB_RANGE.TOTAL} bab`;
  if (progressBar) progressBar.setAttribute("aria-valuenow", String(masteredCount));
  if (progressFill) progressFill.style.width = `${pct}%`;

  if (!list) return;
  const finalBest = profile.finalExam?.bestPct != null ? `${profile.finalExam.bestPct}%` : "26–50";
  const kwCount = Object.keys(profile.kanjiWrite || {}).length;
  const histCount = (profile.history || []).length;
  const globalItems = [
    `<button type="button" class="chapter-nav-item ${state.view === "overview" ? "is-active" : ""}" data-nav="overview"><span>🏠 Peta Bab 26–50</span><span class="stat-lbl">${allMods.length}/25</span></button>`,
    `<button type="button" class="chapter-nav-item ${state.view === "fondasi" ? "is-active" : ""}" data-nav="fondasi"><span>🧱 Fondasi &amp; Trik N4</span><span class="stat-lbl">6 Pola</span></button>`,
    `<button type="button" class="chapter-nav-item ${state.view === "lab" ? "is-active" : ""}" data-nav="lab"><span>🧪 Lab Konjugasi N4</span><span class="stat-lbl">${N4_CONJUGATION_LABS.length} lab</span></button>`,
    `<button type="button" class="chapter-nav-item ${state.view === "kanji" ? "is-active" : ""}" data-nav="kanji"><span>✍️ Kanji &amp; Tulis N4</span><span class="stat-lbl">${kwCount}/${(window.MNN_N4_KANJI || []).length}</span></button>`,
    `<button type="button" class="chapter-nav-item ${state.view === "refs" ? "is-active" : ""}" data-nav="refs"><span>🇯🇵 Referensi &amp; Mensetsu</span><span class="stat-lbl">${(window.MNN_N4_REFERENCES || window.MNN_N4_REFERENSI || []).length}+1</span></button>`,
    `<button type="button" class="chapter-nav-item ${state.view === "stats" ? "is-active" : ""}" data-nav="stats"><span>📊 Statistik &amp; Riwayat</span><span class="stat-lbl">${histCount}</span></button>`,
    `<button type="button" class="chapter-nav-item ${state.view === "final_exam" ? "is-active" : ""}" data-nav="final_exam"><span>🏆 Tes Akhir Bab 26–50</span><span class="stat-lbl">${escapeHtml(finalBest)}</span></button>`,
    `<button type="button" class="chapter-nav-item" data-profile-open="1"><span>👤 Profil &amp; Backup</span><span class="stat-lbl">${escapeHtml(profile.name)}</span></button>`
  ];

  const shownMods = filterAndSortChapters(allMods, {
    filter: state.chapterFilter,
    sort: state.chapterSort,
    chapterScores: chaptersScore
  });

  const chapterItems = shownMods.map((mod) => {
    const bab = mod.num;
    const isActive = state.view === "chapter" && state.activeBab === bab;
    const score = chaptersScore?.[String(bab)]?.bestPct;
    const mastered = isChapterMastered(chaptersScore, bab);
    const hasLab = Boolean(getLabByBab(bab));
    const rightBadge = score != null ? (mastered ? `✓ ${score}%` : `${score}%`) : `${getBankByBab(bab).length} soal`;
    return `
      <button type="button" class="chapter-nav-item ${isActive ? "is-active" : ""} ${mastered ? "is-mastered" : ""}" data-bab="${bab}">
        <span>Bab ${bab}${hasLab ? " 🧪" : ""}</span>
        <span class="stat-lbl">${escapeHtml(rightBadge)}</span>
      </button>
    `;
  });

  list.innerHTML = `
    <div class="nav-section-label">Pindah Level Minna &amp; JLPT</div>
    <a class="chapter-nav-item sidebar-level-link" id="linkGoN5" href="${escapeHtml(N5_PREREQ_URL)}" target="_blank" rel="noopener noreferrer" title="Kembali ke Studio Minna no Nihongo I (N5 · Bab 1–25)">
      <span>📗 Kembali ke Web N5</span>
      <span class="stat-lbl">Bab 1–25 ↗</span>
    </a>
    <button type="button" class="chapter-nav-item sidebar-level-soon" id="btnN3N2ComingSoon" aria-expanded="${state.n3n2Notice}" title="Materi JLPT N3 &amp; N2 sedang disiapkan">
      <span>📚 JLPT N3 &amp; N2</span>
      <span class="soon-pill">Coming Soon</span>
    </button>
    ${state.n3n2Notice ? `<div class="trap-box" id="sidebarSoonNote" style="font-size:11.5px;padding:8px 10px;">🚧 Seri lanjutan <strong>JLPT N3 &amp; N2</strong> sedang dalam persiapan (Coming Soon)!</div>` : ""}
    <div class="nav-section-label">Menu Studio</div>
    ${globalItems.join("")}
    <div class="nav-section-label">Filter &amp; Urutan Bab</div>
    <div class="sort-row">
      <button type="button" class="filter-chip ${state.chapterSort === "book" ? "is-active" : ""}" data-ch-sort="book">Urut Buku</button>
      <button type="button" class="filter-chip ${state.chapterSort === "todo_first" ? "is-active" : ""}" data-ch-sort="todo_first">Belum Tuntas</button>
    </div>
    <div class="filter-chips">${renderFilterChipsHtml(state.chapterFilter)}</div>
    <div class="nav-section-label">Daftar Bab (${shownMods.length})</div>
    ${chapterItems.join("") || `<p class="stat-lbl" style="padding:6px;">Belum ada bab pada filter ini.</p>`}
  `;
}

function renderOverview() {
  const profile = getActiveProfile();
  const chaptersScore = profile.chapters || {};
  const allMods = getAllModules();
  const allRefs = window.MNN_N4_REFERENCES || window.MNN_N4_REFERENSI || [];
  const totalMods = allMods.length;
  const totalKanji = (window.MNN_N4_KANJI || []).length;
  const totalRefs = allRefs.length;
  const masteredCount = allMods.filter((m) => isChapterMastered(chaptersScore, m.num)).length;
  const kStats = profile.kotoba || {};
  const kotobaTuntas = allMods.filter((m) => (kStats.chapterScores?.[`bab_${m.num}`]?.bestPct || 0) >= 80).length;
  const finalBest = profile.finalExam?.bestPct != null ? `${profile.finalExam.bestPct}%` : "250 maks";

  let totalQuestions = 0;
  let totalKotoba = 0;
  for (let b = BAB_RANGE.MIN; b <= BAB_RANGE.MAX; b++) {
    totalQuestions += getBankByBab(b).length;
    totalKotoba += getKotobaByBab(b).length;
  }

  const nextRec = getNextRecommendedChapter(allMods, chaptersScore, state.activeBab);
  const filteredMods = filterAndSortChapters(allMods, {
    filter: state.chapterFilter,
    sort: state.chapterSort,
    chapterScores: chaptersScore
  });
  const shownMap = new Map(filteredMods.map((m) => [m.num, m]));

  const sectionsHtml = N4_SYLLABUS_BLOCKS.map((blk, idx) => {
    const [start, end] = blk.range;
    const modsInBlk = allMods
      .filter((m) => m.num >= start && m.num <= end && shownMap.has(m.num));
    const ordered = state.chapterSort === "todo_first"
      ? filterAndSortChapters(modsInBlk, { filter: "all", sort: "todo_first", chapterScores: chaptersScore })
      : modsInBlk;
    if (ordered.length === 0) return "";

    const cardsHtml = ordered.map((mod) => {
      const bab = mod.num;
      const scoreObj = chaptersScore?.[String(bab)];
      const mastered = isChapterMastered(chaptersScore, bab);
      const lab = getLabByBab(bab);
      const kSc = kStats.chapterScores?.[`bab_${bab}`];
      const statusLabel = mastered
        ? `✓ Tuntas (${scoreObj.bestPct}%)`
        : scoreObj
        ? `Skor: ${scoreObj.bestPct}%`
        : "Belum diuji";
      return `
        <article class="chapter-card ${mastered ? "is-mastered" : ""}" data-card-bab="${bab}">
          <div class="chapter-card-top">
            <span class="edition-pill ${mastered ? "mastery-pill" : ""}">${escapeHtml(statusLabel)}</span>
            <span class="edition-pill">${kSc ? `🃏 ${kSc.bestPct}%` : `${getKotobaByBab(bab).length} kata`}</span>
          </div>
          <h3>Bab ${bab}: ${escapeHtml(mod.title || `Bab ${bab}`)}</h3>
          <p class="chapter-card-summary">${escapeHtml(mod.shortSummary || "")}</p>
          <div class="filter-chips" style="margin-top:auto;">
            <button type="button" class="filter-chip is-active" data-open-bab="${bab}">📖 Materi</button>
            <button type="button" class="filter-chip" data-open-cheat="${bab}">⚡ Rumus</button>
            ${lab ? `<button type="button" class="filter-chip" data-open-bab-lab="${bab}">🧪 Lab</button>` : ""}
            <button type="button" class="filter-chip" data-open-bab-quiz="${bab}">📝 Kuis</button>
          </div>
        </article>
      `;
    }).join("");

    return `
      <section class="zone-section">
        <div class="zone-section-head">
          <div>
            <h2>Bagian ${idx + 1} · ${escapeHtml(blk.label)}</h2>
            <div class="zone-section-sub">${escapeHtml(blk.focus)}</div>
          </div>
          <span class="edition-pill">${ordered.length} bab</span>
        </div>
        <div class="zone-grid">${cardsHtml}</div>
      </section>
    `;
  }).join("");

  return `
    <section class="hero-card">
      <div class="pill-row">
        <span class="edition-pill">MINNA NO NIHONGO II · BAB 26–50 · EDISI 2 (第2版)</span>
        ${
          state.prefs.includeLegacyEdition
            ? `<span class="edition-legacy-pill">Mode Materi Lama Tes: AKTIF (Ed. 1 + Ed. 2)</span>`
            : `<span class="edition-pill">Referensi Ed. 1 Terisolasi (Default Aman)</span>`
        }
        <button type="button" class="pill-btn" id="btnOverviewProfile" style="margin-left:auto;">👤 Profil: ${escapeHtml(profile.name)}</button>
      </div>
      <h1 class="page-title">Studio Belajar JLPT N4 Lengkap — Materi, Lab, Kotoba, Kaiwa, &amp; Tes Akhir</h1>
      <p class="page-lead">
        Tersimpan otomatis per profil di <code>mnn_n4_*</code>. Dilengkapi <strong>${totalKotoba} Kotoba Flashcard &amp; Recall</strong>, <strong>7 Lab Konjugasi N4</strong>, <strong>250 Kanji</strong>, <strong>${totalRefs} Panduan Survive &amp; Tips Jepang</strong>, serta <strong>${totalQuestions} soal bank</strong> (kuis per bab maks ${CHAPTER_QUIZ_MAX} soal/sesi).
      </p>
      <div class="dashboard-summary">
        <div class="summary-card">
          <span class="summary-num">${masteredCount}/${totalMods}</span>
          <span class="summary-label">Bab Tuntas (≥80%)</span>
          <span class="summary-note">25 Rumus Cepat unik</span>
        </div>
        <div class="summary-card">
          <span class="summary-num">${kotobaTuntas}/25</span>
          <span class="summary-label">Kuis Kotoba Tuntas</span>
          <span class="summary-note">Hafal ${(kStats.masteredIds || []).length}/${totalKotoba} kata · 🔥${kStats.bestStreak || 0}</span>
        </div>
        <div class="summary-card">
          <span class="summary-num">${totalQuestions}</span>
          <span class="summary-label">Total Soal Bank</span>
          <span class="summary-note">≤25/sesi · ${totalKanji} Kanji · ${totalRefs} Panduan JP</span>
        </div>
        <div class="summary-card">
          <span class="summary-num">${escapeHtml(finalBest)}</span>
          <span class="summary-label">Tes Akhir (Bab 26–50)</span>
          <span class="summary-note">Atur Bab, Timer &amp; Koreksi</span>
        </div>
      </div>
    </section>

    <section class="cta-banner">
      <div>
        <h2>Lanjut Belajar: Bab ${nextRec ? nextRec.num : 26}${nextRec ? ` — ${escapeHtml(nextRec.title)}` : ""}</h2>
        <p>${escapeHtml(nextRec?.shortSummary || "Pilih bab di bawah atau mulai Tes Akhir Gabungan Bab 26–50 sesuai setelan Anda.")}</p>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:8px;">
        <button type="button" class="pill-btn pill-btn-accent" data-open-bab="${nextRec ? nextRec.num : 26}">Lanjut Bab ${nextRec ? nextRec.num : 26} →</button>
        <button type="button" class="pill-btn" data-open-view="fondasi">🧱 Fondasi N4</button>
        <button type="button" class="pill-btn" data-open-view="final_exam">🏆 Atur Tes Akhir (26–50)</button>
        <button type="button" class="pill-btn" data-open-view="lab">🧪 Lab &amp; Drill Konjugasi (${N4_CONJUGATION_LABS.length})</button>
        <button type="button" class="pill-btn" data-open-refs-cat="mensetsu">🎤 Simulasi Mensetsu N4</button>
        <button type="button" class="pill-btn" data-open-view="kanji">✍️ Kanji &amp; Tulis (${totalKanji})</button>
        <button type="button" class="pill-btn" data-open-view="stats">📊 Statistik</button>
        <button type="button" class="pill-btn" data-open-cheat="${nextRec ? nextRec.num : 26}">⚡ Rumus Cepat</button>
      </div>
    </section>

    <section class="block-card" style="padding:14px 18px;">
      <div class="toolbar-row">
        <div>
          <strong>Peta Silabus Bab 26–50 (${filteredMods.length}/25 bab tampil)</strong>
          <div class="stat-lbl">Dikelompokkan rapi per 5 bab silabus N4. Klik kartu atau tombol tab di dalamnya.</div>
        </div>
        <div class="filter-chips">
          <button type="button" class="filter-chip ${state.chapterSort === "todo_first" ? "is-active" : ""}" data-ch-sort="${state.chapterSort === "todo_first" ? "book" : "todo_first"}">
            ${state.chapterSort === "todo_first" ? "Urut: Belum Tuntas ↑" : "Urut: Sesuai Buku"}
          </button>
          ${renderFilterChipsHtml(state.chapterFilter)}
        </div>
      </div>
    </section>

    ${sectionsHtml || `<section class="block-card"><p class="stat-lbl">Tidak ada bab yang cocok dengan filter aktif.</p></section>`}
  `;
}

function renderCheatSheetTablesHtml(mod) {
  if (!mod?.cheatSheet) return `<p class="stat-lbl">Ringkasan cepat belum tersedia.</p>`;
  const tablesHtml = (mod.cheatSheet.tables || []).map((tbl) => {
    const headers = (tbl.headers || []).map((h) => `<th>${escapeHtml(h)}</th>`).join("");
    const rows = (tbl.rows || [])
      .map(
        (r) =>
          `<tr>${r.map((cell) => `<td>${renderFuriganaHtml(String(cell))}</td>`).join("")}</tr>`
      )
      .join("");
    return `
      <div style="margin-top:12px;">
        <h3 style="font-size:14px;margin-bottom:6px;">${renderFuriganaHtml(tbl.heading || "")}</h3>
        <div class="table-wrap">
          <table class="n4-table"><thead><tr>${headers}</tr></thead><tbody>${rows}</tbody></table>
        </div>
      </div>
    `;
  }).join("");

  return `
    <h2>${renderFuriganaHtml(mod.cheatSheet.title || `Ringkasan Bab ${mod.num}`)}</h2>
    <p style="margin-top:6px;color:var(--color-ink-muted);">${renderFuriganaHtml(mod.cheatSheet.takeaway || mod.shortSummary || "")}</p>
    ${tablesHtml}
  `;
}

function renderLabStageHtml(lab) {
  if (!lab || !(lab.items || []).length) {
    return `<section class="block-card"><p>Lab konjugasi tidak ditemukan.</p></section>`;
  }
  const idx = Math.max(0, Math.min(Number(state.labItemIdx[lab.id] || 0), lab.items.length - 1));
  const cur = lab.items[idx];

  const chipsHtml = lab.items
    .map(
      (item, i) => `
      <button type="button" class="lab-chip ${i === idx ? "is-active" : ""}" data-lab-pick="${lab.id}" data-lab-idx="${i}">
        <span style="font-family:var(--font-jp);font-size:15px;">${renderFuriganaHtml(item.masu)}</span>
        <span class="stat-lbl">${escapeHtml(item.arti)}</span>
      </button>
    `
    )
    .join("");

  const derivedHtml = (cur.derived || [])
    .map(
      (ex) => `
      <div class="derived-box">
        <div class="toolbar-row">
          <span class="stat-lbl"><strong>${escapeHtml(ex.label || "")}</strong></span>
          <button type="button" class="pill-btn" data-speak="${escapeHtml(ex.jp)}">🔊</button>
        </div>
        <div class="jp-main" style="font-size:16.5px;">${renderFuriganaHtml(ex.jp)}</div>
        <div class="romaji">${escapeHtml(ex.romaji || "")}</div>
        <div class="stat-lbl">${escapeHtml(ex.id || "")}</div>
      </div>
    `
    )
    .join("");

  return `
    <section class="block-card" style="display:flex;flex-direction:column;gap:12px;">
      <div class="toolbar-row">
        <div>
          <span class="edition-pill">${escapeHtml(lab.badge)}</span>
          <h2 style="margin-top:6px;">${renderFuriganaHtml(lab.title)}</h2>
          <p class="stat-lbl">${renderFuriganaHtml(lab.summary)}</p>
        </div>
      </div>
      <div class="lab-chips">${chipsHtml}</div>
      <div class="lab-stage">
        <div class="toolbar-row">
          <div>
            <span class="edition-pill">${escapeHtml(cur.group)}</span>
            <h3 style="margin-top:6px;font-size:18px;">
              <span style="font-family:var(--font-jp);">${renderFuriganaHtml(cur.masu)}</span>
              <span class="romaji" style="display:inline;">(${escapeHtml(cur.masuRomaji)})</span> — ${escapeHtml(cur.arti)}
            </h3>
          </div>
          <button type="button" class="pill-btn" data-speak="${escapeHtml(cur.masu)}">🔊 Kata Dasar</button>
        </div>
        <div class="lab-pipeline">
          <div class="pipe-step">
            <span class="stat-lbl">1. Bentuk Dasar / ます</span>
            <div class="toolbar-row">
              <strong class="jp-main" style="font-size:17px;">${renderFuriganaHtml(cur.masu)}</strong>
              <button type="button" class="pill-btn" data-speak="${escapeHtml(cur.masu)}">🔊</button>
            </div>
            <span class="romaji">${escapeHtml(cur.masuRomaji)}</span>
          </div>
          <span class="pipe-arrow" aria-hidden="true">→</span>
          <div class="pipe-step pipe-step-accent">
            <span class="stat-lbl">2. Rumus Perubahan</span>
            <strong>${renderFuriganaHtml(cur.changeRule.from)} → ${renderFuriganaHtml(cur.changeRule.to)}</strong>
          </div>
          <span class="pipe-arrow" aria-hidden="true">→</span>
          <div class="pipe-step pipe-step-result">
            <span class="stat-lbl">3. Hasil Bentuk N4</span>
            <div class="toolbar-row">
              <strong class="jp-main" style="font-size:17px;">${renderFuriganaHtml(cur.targetForm)}</strong>
              <button type="button" class="pill-btn" data-speak="${escapeHtml(cur.targetForm)}">🔊</button>
            </div>
            <span class="romaji">${escapeHtml(cur.targetRomaji)}</span>
          </div>
        </div>
        <div class="trap-box"><strong>Aturan Kritis:</strong> ${renderFuriganaHtml(cur.ruleNote || "")}</div>
        <div class="lab-derived-grid">${derivedHtml}</div>
      </div>
    </section>
  `;
}

function renderLabDrillHtml() {
  const pool = buildConjugationDrillPool(state.labDrillLabs);
  const ses = state.labDrillSession;

  const pickerHtml = `
    <section class="block-card" style="display:flex;flex-direction:column;gap:12px;">
      <div class="toolbar-row">
        <div>
          <span class="edition-pill">Drill Konjugasi N4 (Multi-Pilih + Custom Loop)</span>
          <h2 style="margin-top:6px;">Pilih Pola Konjugasi, Jumlah Loop, &amp; Mode</h2>
        </div>
        <div class="filter-chips">
          <button type="button" class="filter-chip" id="btnLabDrillAll">Pilih Semua (${N4_CONJUGATION_LABS.length})</button>
          <button type="button" class="filter-chip" id="btnLabDrillClear">Kosongkan</button>
        </div>
      </div>
      <div class="filter-chips">
        ${N4_CONJUGATION_LABS.map((lab) => {
          const on = state.labDrillLabs.includes(lab.id);
          return `<button type="button" class="filter-chip ${on ? "is-active" : ""}" data-lab-drill-toggle="${escapeHtml(lab.id)}">${on ? "✓ " : ""}${escapeHtml(lab.badge)}</button>`;
        }).join("")}
      </div>
      <div class="toolbar-row">
        <div class="filter-chips" style="align-items:center;">
          <span class="stat-lbl">🔁 Loop:</span>
          ${[1, 2, 3, 5, 0].map((v) => `<button type="button" class="filter-chip ${Number(state.labDrillLoop) === v ? "is-active" : ""}" data-lab-drill-loop="${v}">${v === 0 ? "♾️ Infinite" : `${v}×`}</button>`).join("")}
          <input type="number" id="inputLabCustomLoop" class="search-input" min="1" max="20" value="${state.labDrillCustomLoop}" style="width:70px;min-width:70px;" title="Custom N× (1-20)">
          <button type="button" class="filter-chip" id="btnApplyLabCustomLoop">Set ${state.labDrillCustomLoop}×</button>
        </div>
        <div class="filter-chips" style="align-items:center;">
          <button type="button" class="filter-chip ${!state.labDrillHideClue ? "is-active" : ""}" data-lab-drill-clue="0">📖 Hafalan (Tampil Klu)</button>
          <button type="button" class="filter-chip ${state.labDrillHideClue ? "is-active" : ""}" data-lab-drill-clue="1">🎯 Testing (Tanpa Klu)</button>
        </div>
      </div>
      <div class="toolbar-row">
        <span class="stat-lbl">Total kartu tersedia dari lab terpilih: <strong>${pool.length}</strong> kata kerja (${sanitizeLoopTarget(state.labDrillLoop) === 0 ? "Loop ♾️ Infinite" : `${pool.length * sanitizeLoopTarget(state.labDrillLoop)} soal`}).</span>
        <button type="button" class="pill-btn pill-btn-accent" id="btnStartLabDrill" ${pool.length === 0 ? "disabled" : ""}>⚡ Mulai Drill Konjugasi</button>
      </div>
    </section>
  `;

  if (!ses) return pickerHtml;

  if (ses.finished) {
    const pct = ses.deck.length ? Math.round(((ses.correctCount || 0) / ses.deck.length) * 100) : 0;
    return `
      <section class="hero-card">
        <div class="pill-row"><span class="edition-pill">Drill Konjugasi N4 Selesai</span></div>
        <h1 class="page-title">Skor Drill: ${pct}% (${ses.correctCount || 0} / ${ses.deck.length})</h1>
        <p class="page-lead">Hasil sesi tersimpan ke Riwayat Belajar profil aktif.</p>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">
          <button type="button" class="pill-btn pill-btn-accent" id="btnStartLabDrill">Ulangi Drill</button>
          <button type="button" class="pill-btn" id="btnResetLabDrill">Ubah Pengaturan</button>
        </div>
      </section>
    `;
  }

  const q = ses.currentQ;
  const picked = ses.picked;
  const done = picked !== undefined;
  return `
    <section class="block-card" style="display:flex;flex-direction:column;gap:12px;">
      <div class="toolbar-row">
        <div class="pill-row" style="margin:0;">
          <span class="edition-pill">Kartu ${ses.idx + 1} / ${sanitizeLoopTarget(ses.loopTarget) === 0 ? `♾️ (Putaran #${ses.round || 1})` : ses.deck.length}</span>
          <span class="edition-pill">${escapeHtml(q.entry.labTitle || `Bab ${q.entry.bab}`)}</span>
          ${ses.hideClue ? `<span class="edition-pill">🎯 Mode Testing</span>` : `<span class="edition-pill">📖 Mode Hafalan</span>`}
        </div>
        <button type="button" class="pill-btn" id="btnResetLabDrill">Keluar Drill</button>
      </div>
      <div class="jp-main" style="font-size:21px;">${renderFuriganaHtml(q.prompt || "")}</div>
      ${q.sub ? `<div class="trap-box" style="margin:0;">${renderFuriganaHtml(q.sub)}</div>` : ""}
      <div class="quiz-opt-list">
        ${(q.options || []).map((opt, idx) => {
          let cls = "quiz-opt-btn";
          if (done) {
            if (idx === q.answer) cls += " is-correct";
            else if (idx === picked) cls += " is-wrong";
          }
          return `
            <button type="button" class="${cls}" data-lab-drill-opt="${idx}" ${done ? "disabled" : ""}>
              <div>
                <div style="font-family:var(--font-jp);font-size:17px;font-weight:600;">${String.fromCharCode(65 + idx)}. ${renderFuriganaHtml(opt.jp)}</div>
                ${opt.romaji ? `<div class="romaji">${escapeHtml(opt.romaji)}</div>` : ""}
              </div>
              ${done && idx === q.answer ? "<span>✅</span>" : done && idx === picked ? "<span>❌</span>" : ""}
            </button>
          `;
        }).join("")}
      </div>
      ${done ? renderQuestionExplainBox(q, picked) : ""}
      ${
        done
          ? `<div class="toolbar-row">
              <span class="stat-lbl">Skor berjalan: ${ses.correctCount || 0} benar</span>
              <button type="button" class="pill-btn pill-btn-accent" id="btnNextLabDrill">${
                sanitizeLoopTarget(ses.loopTarget) === 0 || ses.idx + 1 < ses.deck.length ? "Soal Berikutnya →" : "Selesaikan & Simpan Riwayat"
              }</button>
            </div>`
          : ""
      }
    </section>
  `;
}

function renderLabGlobalView() {
  const activeLab = getLabById(state.activeLabId) || N4_CONJUGATION_LABS[0];
  const tabsHtml = N4_CONJUGATION_LABS.map(
    (lab) => `
      <button type="button" class="tab-btn ${lab.id === activeLab.id ? "is-active" : ""}" data-lab-select="${lab.id}">
        ${escapeHtml(lab.badge)}
      </button>
    `
  ).join("");

  return `
    <section class="hero-card">
      <div class="pill-row">
        <span class="edition-pill">7 Modul Lab Konjugasi N4 (PC/Desktop)</span>
      </div>
      <h1 class="page-title">Lab Konjugasi Lanjutan Minna no Nihongo II</h1>
      <p class="page-lead">Eksplor perubahan kata kerja inti N4 beserta audio, atau uji langsung konjugasi acak memakai Multi-Pilih + Custom Loop.</p>
      <div class="tab-strip" style="margin-top:12px;">
        <button type="button" class="tab-btn ${state.labViewMode === "explore" ? "is-active" : ""}" data-lab-view-mode="explore">🔎 Eksplorasi 7 Lab</button>
        <button type="button" class="tab-btn ${state.labViewMode === "drill" ? "is-active" : ""}" data-lab-view-mode="drill">⚡ Drill Konjugasi (Multi + Loop)</button>
      </div>
      ${state.labViewMode === "explore" ? `<div class="lab-tabs" style="margin-top:12px;">${tabsHtml}</div>` : ""}
    </section>
    ${state.labViewMode === "drill" ? renderLabDrillHtml() : renderLabStageHtml(activeLab)}
  `;
}

function renderFondasiView() {
  const data = window.MNN_N4_FONDASI || { title: "Fondasi N4", subtitle: "", cards: [] };
  const cardsHtml = (data.cards || []).map((card) => {
    const pointsHtml = (card.points || []).map((pt) => `
      <div class="example-row" style="display:flex;flex-direction:column;gap:5px;">
        <div class="toolbar-row">
          <strong style="font-size:14px;color:var(--color-accent);">${escapeHtml(pt.label || "")}</strong>
          ${pt.audio ? `<button type="button" class="pill-btn" data-speak="${escapeHtml(pt.audio)}">🔊</button>` : ""}
        </div>
        <div class="jp-main" style="font-size:16.5px;">${renderFuriganaHtml(pt.jp || "")}</div>
        ${pt.romaji ? `<div class="romaji">${escapeHtml(pt.romaji)}</div>` : ""}
        <div style="font-size:13.5px;color:var(--color-ink);">${escapeHtml(pt.id || "")}</div>
        ${pt.note ? `<div class="stat-lbl">⚠️ ${renderFuriganaHtml(pt.note)}</div>` : ""}
      </div>
    `).join("");

    const exHtml = (card.examples || []).map((ex) => `
      <div class="example-row" style="border-left:3px solid var(--color-accent);padding-left:10px;">
        <div class="toolbar-row">
          <div class="jp-main" style="font-size:15.5px;">${renderFuriganaHtml(ex.jp || "")}</div>
          ${ex.audio ? `<button type="button" class="pill-btn" data-speak="${escapeHtml(ex.audio)}">🔊</button>` : ""}
        </div>
        ${ex.romaji ? `<div class="romaji">${escapeHtml(ex.romaji)}</div>` : ""}
        <div class="stat-lbl">${escapeHtml(ex.id || "")}</div>
      </div>
    `).join("");

    return `
      <article class="block-card" style="display:flex;flex-direction:column;gap:12px;">
        <div class="pill-row"><span class="edition-pill">${escapeHtml(card.badge || "Fondasi N4")}</span></div>
        <h2>${escapeHtml(card.title || "")}</h2>
        <p class="page-lead">${renderFuriganaHtml(card.summary || "")}</p>
        <div style="display:flex;flex-direction:column;gap:8px;">${pointsHtml}</div>
        ${exHtml ? `<div><strong>Contoh Penerapan N4:</strong><div style="display:flex;flex-direction:column;gap:8px;margin-top:6px;">${exHtml}</div></div>` : ""}
      </article>
    `;
  }).join("");

  return `
    <section class="hero-card">
      <div class="pill-row">
        <span class="edition-pill">Pengganti Bab 0 Pemula — Khusus Level N4</span>
      </div>
      <h1 class="page-title">${escapeHtml(data.title || "")}</h1>
      <p class="page-lead">${escapeHtml(data.subtitle || "")}</p>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">
        <button type="button" class="pill-btn pill-btn-accent" data-open-view="lab">⚡ Latih via Drill Konjugasi</button>
        <button type="button" class="pill-btn" data-open-refs-cat="mensetsu">🎤 Terapkan Keigo ke Mensetsu</button>
      </div>
    </section>
    ${cardsHtml || `<section class="block-card"><p>Data Fondasi N4 belum dimuat.</p></section>`}
  `;
}

function renderStatsView() {
  const prof = getActiveProfile();
  const chapters = prof.chapters || {};
  const dokkai = prof.dokkai || {};
  const kaiwaQuiz = prof.kaiwaQuiz || {};
  const kotobaScores = prof.kotoba?.chapterScores || {};
  const kanjiWrite = prof.kanjiWrite || {};
  const history = prof.history || [];

  const fmt = (obj) => (obj ? `${obj.bestPct}% (${obj.correct}/${obj.total})` : "—");
  const rowsHtml = Array.from({ length: BAB_RANGE.TOTAL }, (_, i) => BAB_RANGE.MIN + i).map((b) => {
    const ch = chapters[String(b)];
    const kt = kotobaScores[`bab_${b}`];
    const dk = dokkai[String(b)];
    const kwFormal = kaiwaQuiz[String(b)];
    const kwCasual = kaiwaQuiz[`bab_${b}_casual`];
    const kwDisplay = kwFormal && kwCasual
      ? `${kwFormal.bestPct}% · 😎${kwCasual.bestPct}%`
      : kwCasual
      ? `😎 ${fmt(kwCasual)}`
      : fmt(kwFormal);
    return `
      <tr>
        <td><button type="button" class="pill-btn" data-open-bab="${b}">Bab ${b}</button></td>
        <td><strong>${fmt(ch)}</strong></td>
        <td>${fmt(kt)}</td>
        <td>${fmt(dk)}</td>
        <td>${kwDisplay}</td>
        <td>${(prof.wrongBank?.[String(b)] || []).length} salah</td>
      </tr>
    `;
  }).join("");

  const histHtml = history.slice(0, 30).map((h) => `
    <div class="example-row toolbar-row">
      <div>
        <strong>${escapeHtml(h.label || h.kind)}</strong>
        <div class="stat-lbl">${new Date(h.ts).toLocaleString("id-ID")} · Jenis: ${escapeHtml(h.kind)}</div>
      </div>
      <span class="edition-pill ${h.pct >= 80 ? "mastery-pill" : ""}">${h.pct}% (${h.correct}/${h.total})</span>
    </div>
  `).join("");

  const masteredWrite = Object.values(kanjiWrite).filter((v) => v.attempts > 0).length;
  const perfectWrite = Object.values(kanjiWrite).filter((v) => v.bestMistakes === 0).length;
  const situasiDone = Object.keys(kaiwaQuiz).filter((k) => k.startsWith("situasi_")).length;

  return `
    <section class="hero-card">
      <div class="pill-row">
        <span class="edition-pill">Profil: ${escapeHtml(prof.name)} (Storage mnn_n4_* Terisolasi)</span>
      </div>
      <h1 class="page-title">📊 Statistik Progres Per-Bab (26–50), Tulis Kanji, &amp; Riwayat</h1>
      <div class="stat-mini-grid" style="margin-top:12px;">
        <div class="stat-mini-box"><span class="stat-mini-val">${(prof.kotoba?.masteredIds || []).length}</span><span class="stat-mini-lbl">Kotoba Hafal</span></div>
        <div class="stat-mini-box"><span class="stat-mini-val">${(prof.kotoba?.reviewIds || []).length}</span><span class="stat-mini-lbl">Kotoba Ditandai Ulang</span></div>
        <div class="stat-mini-box"><span class="stat-mini-val">${masteredWrite} (${perfectWrite} bersih)</span><span class="stat-mini-lbl">Kanji Pernah Ditulis</span></div>
        <div class="stat-mini-box"><span class="stat-mini-val">${situasiDone}/10</span><span class="stat-mini-lbl">Situasi Nyata Kaiwa</span></div>
        <div class="stat-mini-box"><span class="stat-mini-val">${(prof.mensetsu?.practicedIds || []).length}/20</span><span class="stat-mini-lbl">Mensetsu Terlatih</span></div>
      </div>
    </section>

    <section class="block-card">
      <h2>Rekap Skor Bab 26–50</h2>
      <div class="table-wrap" style="margin-top:10px;">
        <table class="n4-table">
          <thead><tr><th>Bab</th><th>Kuis Modul</th><th>Kuis Kotoba</th><th>Dokkai</th><th>Kuis Kaiwa</th><th>Bank Salah</th></tr></thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      </div>
    </section>

    <section class="block-card" style="display:flex;flex-direction:column;gap:8px;">
      <h2>Riwayat Sesi Terbaru (${history.length} tercatat)</h2>
      ${histHtml || `<p class="stat-lbl">Belum ada riwayat sesi. Selesaikan Kuis Modul, Kotoba, Dokkai, Kuis Kaiwa, Kanji, atau Drill Konjugasi untuk mencatat progres otomatis.</p>`}
    </section>
  `;
}

function renderMateriTab(mod) {
  if (!mod) {
    return `<section class="block-card"><p>Materi bab ini belum tersedia.</p></section>`;
  }
  const lab = getLabByBab(mod.num);

  const grammarCards = (mod.grammar || []).map((g) => {
    const exRows = (g.examples || []).map(
      (ex) => `
        <div class="example-row">
          <div class="toolbar-row">
            <div class="jp-main">${renderFuriganaHtml(ex.jp)}</div>
            <button type="button" class="pill-btn" data-speak="${escapeHtml(ex.jp)}">🔊</button>
          </div>
          <div class="romaji">${escapeHtml(ex.romaji || "")}</div>
          <div style="font-size:13px;color:var(--color-ink-muted);margin-top:3px;">${escapeHtml(ex.id || "")}</div>
        </div>
      `
    ).join("");

    return `
      <article class="grammar-card">
        <div class="pill-row"><span class="edition-pill">${escapeHtml(g.num || "POIN")}</span></div>
        <h3 style="font-size:17px;">${escapeHtml(g.title || "")}</h3>
        <div class="formula-box">
          <div>${renderFuriganaHtml(g.formula || "")}</div>
          <div class="romaji">${escapeHtml(g.formulaRomaji || "")}</div>
          <div style="font-size:13px;font-weight:500;font-family:var(--font-body);color:var(--color-ink-muted);margin-top:4px;">${escapeHtml(g.formulaId || "")}</div>
        </div>
        <p style="font-size:13.5px;">${renderFuriganaHtml(g.explain || "")}</p>
        ${exRows}
        ${g.trap ? `<div class="trap-box"><strong>⚠️ Jebakan N4:</strong> ${renderFuriganaHtml(g.trap)}</div>` : ""}
      </article>
    `;
  }).join("");

  return `
    <section class="block-card">
      <div class="toolbar-row">
        <span class="edition-pill">Cheat Sheet Cepat</span>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="pill-btn" data-open-cheat="${mod.num}">⚡ Buka di Modal</button>
          ${lab ? `<button type="button" class="pill-btn pill-btn-accent" data-ctab="lab">🧪 Buka Lab Konjugasi Bab ${mod.num}</button>` : ""}
        </div>
      </div>
      <div style="margin-top:10px;">${renderCheatSheetTablesHtml(mod)}</div>
    </section>
    <section class="block-card" style="display:flex;flex-direction:column;gap:14px;">
      <h2>Pembahasan Tata Bahasa (Bunpou)</h2>
      ${grammarCards}
    </section>
  `;
}

function getOrderedKotobaList(visibleList) {
  if (!Array.isArray(state.kotobaShuffledOrder) || state.kotobaShuffledOrder.length === 0) return visibleList;
  const orderMap = new Map(state.kotobaShuffledOrder.map((id, i) => [id, i]));
  return [...visibleList].sort((a, b) => (orderMap.get(a.id) ?? 9999) - (orderMap.get(b.id) ?? 9999));
}

function getFilteredKotobaGridPool(bab) {
  const rawList = orderKotobaEd2First(getKotobaRawByBab(bab));
  const testablePool = getKotobaByBab(bab);
  const visibleList = getOrderedKotobaList(state.kotobaShowLegacy ? rawList : testablePool);
  const profile = getActiveProfile();
  const kStats = profile.kotoba || {};
  const masteredSet = new Set(kStats.masteredIds || []);
  const reviewSet = new Set(kStats.reviewIds || []);
  const poolStats = filterKotobaPool(visibleList, state.kotobaPoolFilter, masteredSet, reviewSet);
  const q = state.kotobaSearch.trim().toLowerCase();
  const filtered = q
    ? poolStats.filtered.filter((w) =>
        [w.kana, w.kanji, w.romaji, w.arti].some((f) => String(f || "").toLowerCase().includes(q))
      )
    : poolStats.filtered;
  const batchRaw = String(state.kotobaBatchSize || "10");
  const batchNum = batchRaw === "all" ? Math.max(1, filtered.length) : Math.max(5, Number(batchRaw) || 10);
  const totalPages = Math.max(1, Math.ceil(filtered.length / batchNum));
  const page = Math.max(0, Math.min(totalPages - 1, state.kotobaGridPage || 0));
  state.kotobaGridPage = page;
  const visible = filtered.slice(page * batchNum, (page + 1) * batchNum);
  return { rawList, testablePool, visibleList, poolStats, filtered, visible, page, totalPages, batchNum };
}

function renderKotobaTab(bab) {
  const rawList = orderKotobaEd2First(getKotobaRawByBab(bab));
  const testablePool = getKotobaByBab(bab);
  const legacyCount = Math.max(0, rawList.length - testablePool.length);
  const visibleList = getOrderedKotobaList(state.kotobaShowLegacy ? rawList : testablePool);
  const profile = getActiveProfile();
  const kStats = profile.kotoba || {};
  const masteredSet = new Set(kStats.masteredIds || []);
  const reviewSet = new Set(kStats.reviewIds || []);
  const poolStats = filterKotobaPool(visibleList, state.kotobaPoolFilter, masteredSet, reviewSet);
  const scopeKey = state.kquizScope === "all" ? "all" : `bab_${bab}`;
  const bestScore = kStats.chapterScores?.[scopeKey];
  const subMode = state.kotobaSubMode === "flash" ? "flip" : state.kotobaSubMode;
  const masteredInVisible = visibleList.filter((w) => masteredSet.has(w.id)).length;
  const progressPct = visibleList.length > 0 ? Math.round((masteredInVisible / visibleList.length) * 100) : 0;

  const modeBar = `
    <div class="tab-strip" style="margin-bottom:10px;">
      <button type="button" class="tab-btn ${subMode === "flip" ? "is-active" : ""}" data-kmode="flip">🃏 Flip Kartu 5/10/15 (${testablePool.length})</button>
      <button type="button" class="tab-btn ${subMode === "list" ? "is-active" : ""}" data-kmode="list">📋 Tabel Daftar (${visibleList.length})</button>
      <button type="button" class="tab-btn ${subMode === "kquiz" ? "is-active" : ""}" data-kmode="kquiz">⚡ Kuis Kotoba &amp; Recall</button>
    </div>
    <div class="kotoba-progress-box">
      <div class="toolbar-row">
        <span style="font-size:13px;font-weight:700;">Progres Bab ${bab}: <span style="color:var(--zone-green-fg);">${masteredInVisible}/${visibleList.length} hafal (${progressPct}%)</span> · 🔥 Streak: ${kStats.bestStreak || 0}</span>
        <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
          ${poolStats.counts.unmastered > 0 ? `<button type="button" class="pill-btn pill-btn-accent" id="btnQuizUnmasteredBab">🎯 Uji ${poolStats.counts.unmastered} Belum Hafal</button>` : ""}
          ${legacyCount > 0 ? `<button type="button" class="filter-chip ${state.kotobaShowLegacy ? "is-active" : ""}" data-kotoba-legacy="1" aria-pressed="${state.kotobaShowLegacy}">${state.kotobaShowLegacy ? "🙈 Tutup Arsip Ed.1" : `📦 Arsip Ed.1 (${legacyCount})`}</button>` : ""}
        </div>
      </div>
      <div class="progress-track" style="margin-top:6px;"><div class="progress-fill" style="width:${progressPct}%"></div></div>
    </div>
    <div class="toolbar-row kotoba-options-bar" style="margin-top:10px;">
      <div class="filter-chips" role="group" aria-label="Filter Hafalan Kotoba">
        <button type="button" class="filter-chip ${poolStats.mode === "all" ? "is-active" : ""}" data-kpool-filter="all">Semua (${poolStats.counts.all})</button>
        <button type="button" class="filter-chip ${poolStats.mode === "unmastered" ? "is-active" : ""}" data-kpool-filter="unmastered">🎯 Belum Hafal (${poolStats.counts.unmastered})</button>
        <button type="button" class="filter-chip ${poolStats.mode === "mastered" ? "is-active" : ""}" data-kpool-filter="mastered">✅ Sudah Hafal (${poolStats.counts.mastered || 0})</button>
        <button type="button" class="filter-chip ${poolStats.mode === "review" ? "is-active" : ""}" data-kpool-filter="review">🔁 Ulang (${poolStats.counts.review})</button>
      </div>
      <div class="filter-chips" role="group" aria-label="Pengaturan Tampilan Kartu">
        <span class="stat-lbl" style="align-self:center;">😀 Emot:</span>
        ${renderEmojiSizeChipsHtml()}
        <span class="stat-lbl" style="align-self:center;margin-left:4px;">Romaji:</span>
        ${[["on", "ON"], ["back", "Intip"], ["off", "OFF"]].map(([m, lbl]) => `<button type="button" class="filter-chip ${state.kotobaRomajiMode === m ? "is-active" : ""}" data-kromaji="${m}">${lbl}</button>`).join("")}
      </div>
    </div>
  `;

  if (subMode === "flip") {
    const q = state.kotobaSearch.trim().toLowerCase();
    const filtered = q
      ? poolStats.filtered.filter((w) =>
          [w.kana, w.kanji, w.romaji, w.arti].some((f) => String(f || "").toLowerCase().includes(q))
        )
      : poolStats.filtered;
    const batchRaw = String(state.kotobaBatchSize || "10");
    const batchNum = batchRaw === "all" ? Math.max(1, filtered.length) : Math.max(5, Number(batchRaw) || 10);
    const totalPages = Math.max(1, Math.ceil(filtered.length / batchNum));
    const page = Math.max(0, Math.min(totalPages - 1, state.kotobaGridPage || 0));
    state.kotobaGridPage = page;
    const visible = filtered.slice(page * batchNum, (page + 1) * batchNum);
    const frontIsJp = state.kotobaFlipDir !== "id2jp";
    const showFrontRomaji = state.kotobaRomajiMode === "on";
    const showBackRomaji = state.kotobaRomajiMode !== "off";
    const allOpenOnPage = visible.length > 0 && visible.every((w) => !!state.kotobaFlippedMap[w.id]);
    const waveAllMastered = visible.length > 0 && visible.every((w) => masteredSet.has(w.id));
    const nextWaveCount = Math.min(batchNum, Math.max(0, filtered.length - (page + 1) * batchNum));

    const waveToolbarHtml = `
      <div class="kotoba-grid-toolbar">
        <div class="filter-chips" role="group" aria-label="Jumlah Kartu Per Gelombang">
          <span class="stat-lbl" style="align-self:center;">Tampil:</span>
          ${[["5", "🎯 5 Kartu"], ["10", "10 Kartu"], ["15", "15 Kartu"], ["all", `🗂️ Semua (${filtered.length})`]].map(([sz, lbl]) => `
            <button type="button" class="filter-chip ${batchRaw === sz ? "is-active" : ""}" data-kbatch="${sz}">${lbl}</button>
          `).join("")}
        </div>
        <div class="filter-chips">
          <button type="button" class="filter-chip ${frontIsJp ? "is-active" : ""}" data-kflip-dir="jp2id">🇯🇵→🇮🇩</button>
          <button type="button" class="filter-chip ${!frontIsJp ? "is-active" : ""}" data-kflip-dir="id2jp">🇮🇩→🇯🇵</button>
          <button type="button" class="pill-btn" id="btnKotobaFlipAllOpen">${allOpenOnPage ? "🙈 Tutup Semua" : "👀 Buka Semua"}</button>
          <button type="button" class="pill-btn" id="btnKotobaFlipAllClose">🙈 Reset Balik</button>
          <button type="button" class="pill-btn" id="btnKotobaShuffleGrid">🔀 Acak</button>
          <button type="button" class="filter-chip ${state.kotobaAutoAudio ? "is-active" : ""}" id="btnKotobaAutoAudio">🔊 Auto: ${state.kotobaAutoAudio ? "ON" : "OFF"}</button>
        </div>
        <input type="search" class="kotoba-search-input" id="inputKotobaSearch" placeholder="🔍 Cari kana / kanji / romaji / arti..." value="${escapeHtml(state.kotobaSearch)}" aria-label="Cari kosakata">
      </div>
    `;

    const waveBannerHtml = waveAllMastered
      ? `
        <div class="kotoba-wave-banner">
          <span>🎉 Mantap! Semua <strong>${visible.length} kartu</strong> di kelompok ini sudah ditandai hafal.</span>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            ${page + 1 < totalPages ? `<button type="button" class="pill-btn pill-btn-accent" id="btnKotobaNextWaveBanner">⏭️ Lanjut ${nextWaveCount} Kartu Berikutnya →</button>` : ""}
            <button type="button" class="pill-btn" id="btnKotobaDoneGoQuiz">🏆 Uji di Kuis Kotoba →</button>
          </div>
        </div>
      `
      : "";

    let gridBodyHtml = "";
    if (filtered.length === 0) {
      gridBodyHtml = `
        <div class="example-row" style="margin-top:14px;text-align:center;padding:24px;">
          <h3>${poolStats.mode === "unmastered" ? `Semua kata di Bab ${bab} sudah hafal!` : "Tidak ada kata cocok pada filter aktif."}</h3>
          <p class="stat-lbl" style="margin-top:4px;">Ubah filter ke "Semua" atau hapus kata kunci pencarian untuk melihat kembali seluruh kartu.</p>
          <div style="margin-top:12px;">
            <button type="button" class="pill-btn pill-btn-accent" id="btnKotobaResetFilter">Tampilkan Semua Kata (${poolStats.counts.all})</button>
          </div>
        </div>
      `;
    } else {
      const cardsHtml = visible.map((w) => {
        const isFlipped = Boolean(state.kotobaFlippedMap[w.id]);
        const isMastered = masteredSet.has(w.id);
        const isReview = !isMastered && reviewSet.has(w.id);
        const jpDisplay = w.kanji || w.kana;
        const kChars = extractKanjiChars(w.kanji || "");
        const emojiChar = getKotobaEmojiSize() !== "off" ? inferKotobaEmoji(w) : "";
        const emojiCls = getKotobaEmojiSize() === "large" ? "kotoba-card-emoji-lg" : "kotoba-card-emoji-md";
        const emojiHtml = emojiChar ? `<div class="${emojiCls}" aria-hidden="true">${emojiChar}</div>` : "";
        const badgeStatus = isMastered ? "✅ Hafal" : isReview ? "🔁 Ulang" : `Bab ${w.bab}`;
        const edBadge = isLegacyOnlyItem(w) ? ` <span class="edition-pill is-legacy">Ed.1</span>` : "";

        return `
          <article class="kotoba-multi-card ${isFlipped ? "is-flipped" : ""} ${isMastered ? "is-mastered" : isReview ? "is-review" : ""} ${isLegacyOnlyItem(w) ? "is-ed1-archive" : ""}">
            <div class="kotoba-card-face" role="button" tabindex="0" data-kcard-flip="${escapeHtml(w.id)}" aria-pressed="${isFlipped}">
              <div class="kotoba-card-top">
                <span class="kotoba-card-badge">${badgeStatus}${edBadge}</span>
                <span style="display:flex;align-items:center;gap:6px;">
                  <span>${isFlipped ? "JAWABAN" : frontIsJp ? "🇯🇵→🇮🇩" : "🇮🇩→🇯🇵"}</span>
                  <button type="button" class="pill-btn tts-btn-sm" data-speak="${escapeHtml(jpDisplay)}" title="Putar suara" aria-label="Putar audio">🔊</button>
                </span>
              </div>
              <div class="kotoba-card-body">
                ${emojiHtml}
                ${
                  !isFlipped
                    ? frontIsJp
                      ? `
                        <div class="kotoba-card-jp">${renderFuriganaHtml(jpDisplay)}</div>
                        ${w.kanji && w.kanji !== w.kana ? `<div class="kotoba-card-kanji">${escapeHtml(w.kana)}</div>` : ""}
                        ${showFrontRomaji ? `<div class="romaji">${escapeHtml(w.romaji || "")}</div>` : ""}
                      `
                      : `
                        <div class="kotoba-card-arti" style="font-size:16.5px;">${escapeHtml(w.arti || "")}</div>
                      `
                    : `
                      <div class="kotoba-card-jp">${renderFuriganaHtml(jpDisplay)}</div>
                      ${w.kanji && w.kanji !== w.kana ? `<div class="kotoba-card-kanji">${escapeHtml(w.kana)}</div>` : ""}
                      ${showBackRomaji ? `<div class="romaji">${escapeHtml(w.romaji || "")}</div>` : ""}
                      <div class="kotoba-card-arti">${escapeHtml(w.arti || "")}</div>
                    `
                }
              </div>
              <div class="kotoba-card-hint">${isFlipped ? "Klik untuk tutup kembali" : "Klik kartu untuk flip arti"}</div>
            </div>
            <div class="kotoba-card-actions ${kChars.length ? "has-write" : ""}">
              <button type="button" class="kotoba-act-btn is-known ${isMastered ? "is-active" : ""}" data-km-toggle="${escapeHtml(w.id)}">✅ Sudah Hafal</button>
              <button type="button" class="kotoba-act-btn is-review ${isReview ? "is-active" : ""}" data-kr-toggle="${escapeHtml(w.id)}">🔁 Belum</button>
              ${kChars.length ? `<button type="button" class="kotoba-act-btn is-write" data-write-word-chars="${escapeHtml(kChars.join(""))}" data-write-bab="${bab}" title="Latih tulis Kanji kata ini">✍️</button>` : ""}
            </div>
          </article>
        `;
      }).join("");

      const rangeStart = page * batchNum + 1;
      const rangeEnd = page * batchNum + visible.length;
      const waveNavHtml = totalPages > 1
        ? `
          <div class="kotoba-wave-nav">
            <button type="button" class="pill-btn" id="btnKotobaPrevWave" ${page <= 0 ? "disabled" : ""}>← Sebelumnya</button>
            <span class="kotoba-wave-info">Gelombang <strong>${page + 1}</strong> / ${totalPages} · Tampil ${rangeStart}–${rangeEnd} dari ${filtered.length} kata</span>
            <button type="button" class="pill-btn pill-btn-accent" id="btnKotobaNextWave" ${page + 1 >= totalPages ? "disabled" : ""}>Berikutnya →</button>
          </div>
        `
        : `<div class="stat-lbl" style="margin-top:12px;">Menampilkan semua ${filtered.length} kartu pada gelombang ini.</div>`;

      gridBodyHtml = `
        ${waveBannerHtml}
        <div class="kotoba-multi-grid">${cardsHtml}</div>
        ${waveNavHtml}
      `;
    }

    return `<section class="block-card">${modeBar}${waveToolbarHtml}${gridBodyHtml}</section>`;
  }

  if (subMode === "kquiz") {
    const kq = state.kquizSession;
    let bodyHtml = "";
    if (!kq) {
      bodyHtml = `
        <div class="toolbar-row" style="margin-bottom:10px;">
          <div class="pill-row" style="margin:0;">
            <span class="edition-pill">Streak Terbaik: ${kStats.bestStreak || 0}</span>
            <span class="edition-pill">Total Dijawab: ${kStats.totalPlayed || 0}</span>
            ${bestScore ? `<span class="edition-pill">Skor Terbaik (${scopeKey}): ${bestScore.bestPct}%</span>` : ""}
          </div>
        </div>
        <div class="toolbar-row">
          <select id="selectKQuizScope" class="search-input" style="flex:0 0 auto;min-width:170px;">
            <option value="chapter" ${state.kquizScope === "chapter" ? "selected" : ""}>Bab ${bab} Saja (${testablePool.length})</option>
            <option value="unmastered" ${state.kquizScope === "unmastered" ? "selected" : ""}>🎯 Belum Hafal Bab ${bab} (${poolStats.counts.unmastered})</option>
            <option value="review" ${state.kquizScope === "review" ? "selected" : ""}>🔁 Ditandai Ulang Bab ${bab} (${poolStats.counts.review})</option>
            <option value="all" ${state.kquizScope === "all" ? "selected" : ""}>Kuis Akhir Kotoba 26–50</option>
          </select>
          <select id="selectKQuizMode" class="search-input" style="flex:0 0 auto;min-width:170px;">
            <option value="mcq" ${state.kquizMode === "mcq" ? "selected" : ""}>Pilihan Ganda (MCQ)</option>
            <option value="recall" ${state.kquizMode === "recall" ? "selected" : ""}>Recall (Ketik Kana/Kanji)</option>
            <option value="mixed" ${state.kquizMode === "mixed" ? "selected" : ""}>Campuran MCQ + Recall</option>
          </select>
          <label style="display:flex;align-items:center;gap:6px;font-size:13px;">
            <span>Jumlah (1–50):</span>
            <input type="number" id="inputKQuizCount" class="search-input" min="1" max="50" value="${state.kquizCount}" style="width:76px;min-width:76px;">
          </label>
          <button type="button" class="pill-btn pill-btn-accent" id="btnStartDesktopKQuiz">Mulai Kuis Kotoba</button>
        </div>
      `;
    } else if (kq.finished) {
      let ok = 0;
      kq.questions.forEach((q, i) => {
        const ans = kq.results[i];
        if (ans?.correct) ok += 1;
      });
      const pct = kq.questions.length ? Math.round((ok / kq.questions.length) * 100) : 0;
      bodyHtml = `
        <div class="example-row">
          <h2>Hasil Kuis Kotoba (${kq.scope === "all" ? "Gabungan Bab 26–50" : `Bab ${bab}`}): ${pct}% (${ok}/${kq.questions.length})</h2>
          <p class="stat-lbl">Tersimpan ke profil · Streak sesi: ${kq.sessionStreak}</p>
          <div style="margin-top:10px;display:flex;gap:8px;">
            <button type="button" class="pill-btn pill-btn-accent" id="btnStartDesktopKQuiz">Main Lagi</button>
            <button type="button" class="pill-btn" id="btnResetDesktopKQuiz">Ubah Pengaturan</button>
          </div>
        </div>
      `;
    } else {
      const q = kq.questions[kq.idx];
      const res = kq.results[kq.idx];
      const jpSpeak = q.card.kanji || q.card.kana;
      bodyHtml = `
        <div class="toolbar-row" style="margin-bottom:8px;">
          <span class="edition-pill">Soal ${kq.idx + 1} / ${kq.questions.length} · ${q.kind === "recall" ? "Recall Ketik" : "MCQ"}</span>
          <button type="button" class="pill-btn" id="btnResetDesktopKQuiz">Keluar</button>
        </div>
        ${
          q.kind === "mcq"
            ? `<div class="toolbar-row"><div class="jp-main" style="font-size:24px;">${kotobaEmojiHtml(q.card)}${renderFuriganaHtml(q.prompt)}</div><button type="button" class="pill-btn" data-speak="${escapeHtml(jpSpeak)}">🔊</button></div>
               <div class="romaji">${escapeHtml(q.romaji)}</div>
               <div class="quiz-opt-list">
                 ${q.options.map((opt, i) => {
                   let cls = "quiz-opt-btn";
                   if (res) {
                     if (i === q.answer) cls += " is-correct";
                     else if (i === res.picked) cls += " is-wrong";
                   }
                   return `<button type="button" class="${cls}" data-kquiz-opt="${i}" ${res ? "disabled" : ""}>${escapeHtml(opt.text)}</button>`;
                 }).join("")}
               </div>`
            : `<div>
                 <div class="stat-lbl">${escapeHtml(q.hint)}</div>
                 <div style="font-size:20px;font-weight:700;margin-top:4px;">${kotobaEmojiHtml(q.card)}"${escapeHtml(q.prompt)}"</div>
                 <div class="recall-row">
                   <input type="text" id="inputDesktopRecall" class="search-input" placeholder="Ketik hiragana, kanji, atau romaji..." value="${escapeHtml(kq.recallDraft || "")}" ${res ? "disabled" : ""}>
                   <button type="button" class="pill-btn pill-btn-accent" id="btnCheckDesktopRecall" ${res ? "disabled" : ""}>Cek Jawaban</button>
                 </div>
               </div>`
        }
        ${
          res
            ? `<div class="trap-box" style="margin-top:10px;">
                <strong>${res.correct ? "✅ Benar!" : "❌ Kurang tepat."}</strong>
                Jawaban: ${kotobaEmojiHtml(q.card)}<span class="jp-main" style="font-size:16px;">${renderFuriganaHtml(jpSpeak)}</span> (${escapeHtml(q.card.romaji || "")}) — ${escapeHtml(q.card.arti)}
                <button type="button" class="pill-btn" style="margin-left:8px;" data-speak="${escapeHtml(jpSpeak)}">🔊</button>
              </div>
              <div style="margin-top:10px;">
                <button type="button" class="pill-btn pill-btn-accent" id="btnNextDesktopKQuiz">${kq.idx + 1 < kq.questions.length ? "Soal Berikutnya →" : "Selesaikan & Simpan"}</button>
              </div>`
            : ""
        }
      `;
    }
    return `<section class="block-card">${modeBar}${bodyHtml}</section>`;
  }

  const q = state.kotobaSearch.trim().toLowerCase();
  const baseFiltered = poolStats.filtered;
  const filtered = q
    ? baseFiltered.filter((w) =>
        [w.kana, w.kanji, w.romaji, w.arti].some((f) => String(f || "").toLowerCase().includes(q))
      )
    : baseFiltered;
  const hideMeaning = Boolean(state.kotobaTableHideMeaning);

  const rows = filtered.map((w) => {
    const jpText = w.kanji || w.kana;
    const isMastered = masteredSet.has(w.id);
    const isReview = reviewSet.has(w.id);
    const kChars = extractKanjiChars(w.kanji || "");
    const artiHidden = hideMeaning && !state.kotobaTableRevealed?.[w.id];
    return `
      <tr class="kotoba-table-row ${isMastered ? "is-mastered" : ""}" data-ktable-reveal="${escapeHtml(w.id)}">
        <td style="font-family:var(--font-jp);font-weight:600;">${kotobaEmojiHtml(w)}${escapeHtml(w.kana || "")}</td>
        <td>
          <div class="jp-main">${renderFuriganaHtml(jpText)}</div>
          ${state.kotobaRomajiMode !== "off" ? `<div class="romaji">${escapeHtml(w.romaji || "")}</div>` : ""}
        </td>
        <td>
          <div class="kotoba-table-arti ${artiHidden ? "is-masked" : ""}">
            ${artiHidden ? `<span class="kotoba-arti-masked">👁️ Ketuk baris untuk intip arti...</span>` : escapeHtml(w.arti || "")}
          </div>
          <div style="margin-top:6px;display:flex;gap:4px;flex-wrap:wrap;align-items:center;">
            ${editionBadgeHtml(w)}
            <button type="button" class="filter-chip ${isMastered ? "is-active" : ""}" data-km-toggle="${escapeHtml(w.id)}" title="Tandai Sudah Hafal">${isMastered ? "✓ Hafal" : "Belum Hafal"}</button>
            <button type="button" class="filter-chip ${isReview ? "is-active" : ""}" data-kr-toggle="${escapeHtml(w.id)}" title="Tandai Perlu Diulang">${isReview ? "🔁 Ditandai" : "🔁"}</button>
            ${kChars.length ? `<button type="button" class="pill-btn" data-write-word-chars="${escapeHtml(kChars.join(""))}" data-write-bab="${bab}" title="Latih tulis Kanji kata ini">✍️ Tulis</button>` : ""}
          </div>
        </td>
        <td><button type="button" class="pill-btn" data-speak="${escapeHtml(jpText)}">🔊</button></td>
      </tr>
    `;
  }).join("");

  return `
    <section class="block-card">
      ${modeBar}
      <div class="toolbar-row" style="margin:12px 0;">
        <div>
          <h2>Tabel Kotoba Bab ${bab} (${filtered.length} tampil · ${poolStats.counts.unmastered} belum hafal)</h2>
          <p class="stat-lbl">${legacyCount > 0 ? `${legacyCount} entri Arsip Edisi 1 tersembunyi (bisa dibuka lewat tombol 📦 Arsip Ed.1).` : "Semua entri valid untuk Edisi 2."}</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
          <button type="button" class="pill-btn ${hideMeaning ? "pill-btn-accent" : ""}" id="btnKotobaToggleHideMeaning">${hideMeaning ? "👀 Buka Semua Arti" : "🙈 Tutup Arti (Tes Tabel)"}</button>
          <input type="search" class="search-input" id="inputKotobaSearch" placeholder="Cari kana, romaji, atau arti..." value="${escapeHtml(state.kotobaSearch)}">
        </div>
      </div>
      <div class="table-wrap">
        <table class="n4-table">
          <thead><tr><th>Kana</th><th>Kanji / Furigana</th><th>Arti, Status &amp; Kanji</th><th>TTS</th></tr></thead>
          <tbody>${rows || `<tr><td colspan="4">Tidak ada kosakata cocok pada filter aktif.</td></tr>`}</tbody>
        </table>
      </div>
    </section>
  `;
}

function renderKaiwaTab(bab) {
  const kaiwa = getKaiwaByBab(bab);
  if (!kaiwa) return `<section class="block-card"><p>Skrip Kaiwa Bab ${bab} belum tersedia.</p></section>`;

  const voices = "speechSynthesis" in window ? window.speechSynthesis.getVoices?.() || [] : [];
  const jpVoices = filterJapaneseVoices(voices);
  const voiceOpts = (sel) =>
    `<option value="">Otomatis (3-Layer Router)</option>` +
    jpVoices.map((v) => `<option value="${escapeHtml(voiceKeyOf(v))}" ${sel === voiceKeyOf(v) ? "selected" : ""}>${escapeHtml(v.name)}</option>`).join("");

  const routerStatus = describeVoiceRouterStatus(voices, {
    baseRate: state.kaiwaRate,
    swapGender: state.kaiwaSwapGender,
    manualMaleURI: state.kaiwaMaleURI,
    manualFemaleURI: state.kaiwaFemaleURI
  });

  const roleMap = new Map((kaiwa.roles || []).map((r) => [r.id, r]));
  const linesHtml = (kaiwa.lines || []).map((line, i) => {
    const role = roleMap.get(line.speakerId);
    const active = state.speakingId === `line-${i}`;
    return `
      <article class="kaiwa-line" style="${active ? "border-color:var(--color-accent);" : ""}">
        <div class="kaiwa-avatar" aria-hidden="true">${escapeHtml(role?.avatar || "💬")}</div>
        <div>
          <div style="font-size:12px;font-weight:700;color:var(--color-accent);margin-bottom:2px;">
            ${renderFuriganaHtml(line.speaker)} <span class="stat-lbl">(${escapeHtml(role?.label || line.gender || "")})</span>
          </div>
          <div class="jp-main">${renderFuriganaHtml(line.jp)}</div>
          <div class="romaji">${escapeHtml(line.romaji || "")}</div>
          ${!state.kaiwaHideId ? `<div style="font-size:13.5px;color:var(--color-ink-muted);margin-top:4px;">${escapeHtml(line.id || "")}</div>` : ""}
          ${line.note ? `<div style="font-size:12px;color:var(--color-ink-subtle);margin-top:4px;">💡 ${escapeHtml(line.note)}</div>` : ""}
        </div>
        <button type="button" class="pill-btn" data-kspeak-idx="${i}">🔊</button>
      </article>
    `;
  }).join("");

  const withIntro = state.prefs?.kaiwaWithIntro !== false;
  const isPlayingAll = Boolean(state.speakingId && (state.speakingId === "intro" || state.speakingId === "outro" || state.speakingId.startsWith("line-")));
  const isIntroSpeaking = state.speakingId === "intro";
  const isOutroSpeaking = state.speakingId === "outro";
  const activeNar = isOutroSpeaking && kaiwa.outro ? kaiwa.outro : kaiwa.intro;

  const rolesChipsHtml = (kaiwa.roles || []).map((r) => {
    const g = r.gender === "female" ? "female" : "male";
    return `<span class="kaiwa-role-chip ${g === "female" ? "is-female" : ""}">${escapeHtml(r.avatar || (g === "female" ? "👩" : "👨"))} <strong>${renderFuriganaHtml(r.name || r.label || r.id)}</strong> <span class="stat-lbl">${g === "female" ? "Wanita" : "Pria"}</span></span>`;
  }).join("");

  const narratorHtml = activeNar
    ? `<div class="kaiwa-narrator-card ${isIntroSpeaking || isOutroSpeaking ? "is-speaking-line" : ""} ${!withIntro ? "is-muted-intro" : ""}">
        <div class="toolbar-row">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span>🎙️</span>
            <strong>${renderFuriganaHtml(activeNar.speaker || "ナレーター (Narator CD)")}</strong>
            <span class="edition-pill">${isIntroSpeaking ? "🔊 Intro CD Berjalan" : isOutroSpeaking ? "🔊 Penutup CD" : withIntro ? "Aktif di Awal & Akhir" : "Dilewati (OFF)"}</span>
          </div>
          <button type="button" class="pill-btn" data-speak="${escapeHtml(extractKaiwaTtsText(activeNar))}">🔊 Putar Narator</button>
        </div>
        <div class="jp-main" style="font-size:17px;">${renderFuriganaHtml(activeNar.jp || "")}</div>
        <div class="romaji">${escapeHtml(activeNar.romaji || "")}</div>
        ${!state.kaiwaHideId ? `<div class="stat-lbl">${escapeHtml(activeNar.id || "")}</div>` : ""}
      </div>`
    : "";

  const isCasual = state.kaiwaStyle === "casual";
  const isSituasi = state.kaiwaStyle === "situasi";
  const situasiList = Array.isArray(window.MNN_N4_KAIWA_SITUASI) ? window.MNN_N4_KAIWA_SITUASI : [];
  const bookQuizQuestions = isCasual
    ? (window.MNN_N4_KAIWA_QUIZ?.casual?.[String(bab)] || [])
    : (window.MNN_N4_KAIWA_QUIZ?.formal?.[String(bab)] || []);
  const situasiObj = situasiList[Math.max(0, Math.min(state.kaiwaSituasiIdx || 0, Math.max(0, situasiList.length - 1)))];
  const activeKaiwaQuizPool = isSituasi ? (situasiObj?.quiz || []) : bookQuizQuestions;
  const kqSes = state.kaiwaQuizSession;
  const kqMatchesContext =
    kqSes && kqSes.style === state.kaiwaStyle && (isSituasi ? kqSes.situasiIdx === state.kaiwaSituasiIdx : kqSes.bab === bab);

  let kaiwaQuizHtml = "";
  if (activeKaiwaQuizPool.length > 0) {
    if (!kqMatchesContext) {
      const kqScope = isSituasi ? `situasi_${situasiObj?.id || 0}` : isCasual ? `bab_${bab}_casual` : String(bab);
      const savedKq = getActiveProfile().kaiwaQuiz?.[kqScope];
      kaiwaQuizHtml = `
        <div class="example-row" style="margin-top:8px;border:1px solid var(--color-accent-border);">
          <div class="toolbar-row">
            <div>
              <strong>⚡ Kuis Pemahaman Kaiwa (${activeKaiwaQuizPool.length} Soal)</strong>
              <div class="stat-lbl">${isSituasi ? `Uji pemahaman Situasi #${situasiObj?.no}: ${situasiObj?.category}` : `Uji pemahaman dialog Buku Bab ${bab} & versi Kasualnya.`}${savedKq ? ` · Terbaik: ${savedKq.bestPct}%` : ""}</div>
            </div>
            <button type="button" class="pill-btn pill-btn-accent" id="btnStartKaiwaQuiz">⚡ Mulai Kuis Kaiwa (${activeKaiwaQuizPool.length})</button>
          </div>
        </div>
      `;
    } else if (kqSes.finished) {
      const ok = kqSes.questions.filter((q, i) => kqSes.answers[i] === q.answer).length;
      const pct = kqSes.questions.length ? Math.round((ok / kqSes.questions.length) * 100) : 0;
      kaiwaQuizHtml = `
        <div class="example-row" style="margin-top:8px;border:1px solid var(--zone-green-border);">
          <div class="toolbar-row">
            <div>
              <strong>Skor Kuis Kaiwa: ${pct}% (${ok}/${kqSes.questions.length})</strong>
              <div class="stat-lbl">Tersimpan ke progres Kaiwa &amp; Riwayat profil aktif.</div>
            </div>
            <div style="display:flex;gap:8px;">
              <button type="button" class="pill-btn pill-btn-accent" id="btnStartKaiwaQuiz">Ulangi</button>
              <button type="button" class="pill-btn" id="btnCloseKaiwaQuiz">Tutup</button>
            </div>
          </div>
        </div>
      `;
    } else {
      const kq = kqSes.questions[kqSes.idx];
      const picked = kqSes.answers[kqSes.idx];
      const done = picked !== undefined;
      kaiwaQuizHtml = `
        <div class="example-row" style="margin-top:8px;border:1.5px solid var(--color-accent-border);">
          <div class="toolbar-row" style="margin-bottom:8px;">
            <span class="edition-pill">⚡ Kuis Kaiwa ${kqSes.idx + 1} / ${kqSes.questions.length}${kq.mode ? ` · ${escapeHtml(kq.mode)}` : ""}</span>
            <button type="button" class="pill-btn" id="btnCloseKaiwaQuiz">Tutup Kuis</button>
          </div>
          <div class="jp-main" style="font-size:17.5px;">${renderFuriganaHtml(kq.prompt || "")}</div>
          ${kq.promptRomaji ? `<div class="romaji">${escapeHtml(kq.promptRomaji)}</div>` : ""}
          ${kq.sub ? `<div class="stat-lbl" style="margin-top:4px;">${renderFuriganaHtml(kq.sub)}</div>` : ""}
          <div class="quiz-opt-list" style="margin-top:10px;">
            ${(kq.options || []).map((opt, idx) => {
              let cls = "quiz-opt-btn";
              if (done) {
                if (idx === kq.answer) cls += " is-correct";
                else if (idx === picked) cls += " is-wrong";
              }
              return `
                <button type="button" class="${cls}" data-kaiwa-quiz-opt="${idx}" ${done ? "disabled" : ""}>
                  <div>
                    <div style="font-family:var(--font-jp);font-size:15.5px;font-weight:600;">${String.fromCharCode(65 + idx)}. ${renderFuriganaHtml(opt.jp || opt)}</div>
                    ${opt.romaji ? `<div class="romaji">${escapeHtml(opt.romaji)}</div>` : ""}
                  </div>
                  ${done && idx === kq.answer ? "<span>✅</span>" : done && idx === picked ? "<span>❌</span>" : ""}
                </button>
              `;
            }).join("")}
          </div>
          ${done ? renderQuestionExplainBox(kq, picked) : ""}
          ${done ? `<div style="margin-top:10px;"><button type="button" class="pill-btn pill-btn-accent" id="btnNextKaiwaQuiz">${kqSes.idx + 1 < kqSes.questions.length ? "Soal Berikutnya →" : "Simpan Skor Kuis Kaiwa"}</button></div>` : ""}
        </div>
      `;
    }
  }

  return `
    <section class="block-card" style="display:flex;flex-direction:column;gap:12px;">
      <div class="toolbar-row">
        <div>
          <span class="edition-pill">${
            isSituasi
              ? `🌍 Situasi Nyata N4 #${situasiObj?.no || 1} — ${escapeHtml(situasiObj?.category || "Luar Buku")}`
              : isCasual
              ? "😎 Mode Kasual (タメ口 / Sehari-hari)"
              : "👔 Mode Sopan (Buku Minna no Nihongo II Ed. 2)"
          }</span>
          <h2 style="margin-top:6px;">${renderFuriganaHtml(kaiwa.title || "")}</h2>
          <p class="page-lead">${escapeHtml(kaiwa.scene || "")}</p>
          ${isSituasi && kaiwa.grammarFocus ? `<div class="stat-lbl">Pola kunci: ${renderFuriganaHtml(kaiwa.grammarFocus)}</div>` : ""}
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="pill-btn ${isPlayingAll ? "pill-btn-warn" : "pill-btn-accent"}" id="${isPlayingAll ? "btnStopAudio" : "btnPlayAllKaiwa"}">
            ${isPlayingAll ? "⏹ Hentikan Dialog" : "▶ Putar Seluruh Dialog"}
          </button>
          <button type="button" class="pill-btn ${withIntro ? "pill-btn-accent" : ""}" id="btnKaiwaToggleIntro" aria-pressed="${withIntro}" title="Nyalakan/matikan pengantar &amp; penutup Narator ala CD">
            🎙️ Intro CD: ${withIntro ? "ON" : "OFF"}
          </button>
        </div>
      </div>

      <div class="filter-chips">
        <button type="button" class="filter-chip ${!isCasual && !isSituasi ? "is-active" : ""}" data-kstyle="formal">👔 Sopan (Buku)</button>
        <button type="button" class="filter-chip ${isCasual ? "is-active" : ""}" data-kstyle="casual">😎 Kasual (Ngobrol Santai)</button>
        <button type="button" class="filter-chip ${isSituasi ? "is-active" : ""}" data-kstyle="situasi">🌍 10 Situasi Nyata (Luar Buku)</button>
      </div>
      ${
        isSituasi
          ? `<div class="filter-chips">${situasiList.map((s, si) => `<button type="button" class="filter-chip ${state.kaiwaSituasiIdx === si ? "is-active" : ""}" data-ksituasi="${si}">#${s.no} ${escapeHtml(s.category)}</button>`).join("")}</div>`
          : isCasual
          ? `<div class="stat-lbl">😎 Bentuk biasa (普通形 / タメ口) alami antar teman sesuai pola Bab ${bab}.</div>`
          : ""
      }

      ${rolesChipsHtml ? `<div class="kaiwa-roles-bar">${rolesChipsHtml}</div>` : ""}

      <div class="example-row" style="display:flex;flex-direction:column;gap:8px;">
        <div class="toolbar-row">
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" class="filter-chip ${state.kaiwaListenRepeat ? "is-active" : ""}" id="btnToggleKaiwaLR">🔁 Mode Tirukan (4 dtk): ${state.kaiwaListenRepeat ? "ON" : "OFF"}</button>
            <button type="button" class="filter-chip ${state.kaiwaHideId ? "is-active" : ""}" id="btnToggleKaiwaHideId">${state.kaiwaHideId ? "👀 Tampilkan Arti" : "🙈 Sembunyikan Arti"}</button>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" class="filter-chip ${state.kaiwaMuteGender === "off" ? "is-active" : ""}" data-kmute="off">🔊 Semua Suara</button>
            <button type="button" class="filter-chip ${state.kaiwaMuteGender === "male" ? "is-active" : ""}" data-kmute="male">🎭 Bisukan Pria</button>
            <button type="button" class="filter-chip ${state.kaiwaMuteGender === "female" ? "is-active" : ""}" data-kmute="female">🎭 Bisukan Wanita</button>
          </div>
        </div>
        <div class="toolbar-row">
          <span class="stat-lbl">${escapeHtml(routerStatus)}</span>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
            <select id="selectKaiwaRate" class="search-input" style="flex:0 0 auto;min-width:95px;">
              ${[0.85, 1.0, 1.15].map((r) => `<option value="${r}" ${Number(state.kaiwaRate) === r ? "selected" : ""}>${r}×</option>`).join("")}
            </select>
            <button type="button" class="pill-btn ${state.kaiwaSwapGender ? "pill-btn-warn" : ""}" id="btnToggleSwapVoice">🔀 Tukar Pria↔Wanita</button>
          </div>
        </div>
        ${jpVoices.length > 0 ? `<div class="toolbar-row"><select id="selectKaiwaMaleVoice" class="search-input">${voiceOpts(state.kaiwaMaleURI)}</select><select id="selectKaiwaFemaleVoice" class="search-input">${voiceOpts(state.kaiwaFemaleURI)}</select></div>` : ""}
        ${state.kaiwaStatusText ? `<div class="trap-box">${escapeHtml(state.kaiwaStatusText)}</div>` : ""}
      </div>

      ${narratorHtml}

      ${linesHtml}

      ${
        kaiwa.outro
          ? `<div class="example-row" style="${isOutroSpeaking ? "border-color:var(--color-accent);" : ""}${!withIntro ? "opacity:0.65;" : ""}">
              <div class="toolbar-row">
                <div style="flex:1;">
                  <div class="jp-main" style="font-size:15.5px;">${renderFuriganaHtml(kaiwa.outro.jp || "")}</div>
                  <div class="romaji">${escapeHtml(kaiwa.outro.romaji || "")}</div>
                  ${!state.kaiwaHideId ? `<div class="stat-lbl"><strong>Penutup CD:</strong> ${escapeHtml(kaiwa.outro.id || "")}</div>` : ""}
                </div>
                <button type="button" class="pill-btn" data-speak="${escapeHtml(extractKaiwaTtsText(kaiwa.outro))}">🔊 Penutup</button>
              </div>
            </div>`
          : ""
      }

      ${
        (kaiwa.tips || []).length
          ? `<div class="trap-box"><strong>Tips Percakapan:</strong><ul style="margin:6px 0 0 18px;">${kaiwa.tips.map((t) => `<li>${escapeHtml(t)}</li>`).join("")}</ul></div>`
          : ""
      }
      ${kaiwaQuizHtml}
    </section>
  `;
}

function startQuiz(bab, mode = "full") {
  const pool = getBankByBab(bab);
  const profile = getActiveProfile();
  const wrongIds = new Set(profile.wrongBank?.[String(bab)] || []);
  const seenIds = profile.seenBankIds?.[String(bab)] || [];
  const cap = clampChapterQuizCount(state.quizSetupLimit);
  let selected;
  if (mode === "wrong" && wrongIds.size) {
    const wrongPool = pool.filter((q) => wrongIds.has(q.id));
    selected = sampleChapterQuizQuestions(wrongPool, [], Math.min(CHAPTER_QUIZ_MAX, wrongPool.length), { shuffle: state.quizShuffle });
  } else if (mode === "unseen") {
    const unseenPool = pool.filter((q) => !q?.id || !seenIds.includes(q.id));
    selected = sampleChapterQuizQuestions(unseenPool.length ? unseenPool : pool, seenIds, cap, { shuffle: state.quizShuffle });
  } else {
    selected = sampleChapterQuizQuestions(pool, seenIds, cap, { shuffle: state.quizShuffle });
  }
  state.quiz = {
    bab,
    mode,
    questions: selected,
    idx: 0,
    answers: {},
    finished: false
  };
  renderWorkspace();
}

function finishQuizAndSave() {
  const quiz = state.quiz;
  if (!quiz) return;
  quiz.finished = true;
  let correct = 0;
  const profile = getActiveProfile();
  const newWrong = new Set(profile.wrongBank?.[String(quiz.bab)] || []);
  const newSeen = new Set(profile.seenBankIds?.[String(quiz.bab)] || []);
  quiz.questions.forEach((q, i) => {
    if (q?.id) newSeen.add(q.id);
    const picked = quiz.answers[i];
    if (picked === q.answer) {
      correct += 1;
      newWrong.delete(q.id);
    } else {
      newWrong.add(q.id);
    }
  });
  profile.chapters = profile.chapters || {};
  profile.chapters[String(quiz.bab)] = upsertBestScore(
    profile.chapters[String(quiz.bab)],
    correct,
    quiz.questions.length
  );
  profile.wrongBank = profile.wrongBank || {};
  profile.wrongBank[String(quiz.bab)] = [...newWrong];
  profile.seenBankIds = profile.seenBankIds || {};
  profile.seenBankIds[String(quiz.bab)] = [...newSeen];
  recordProfileHistory(profile, {
    kind: "modul",
    scope: String(quiz.bab),
    label: `Kuis Modul Bab ${quiz.bab} (${quiz.mode})`,
    correct,
    total: quiz.questions.length
  });
  const res = persistProfileStore(window.localStorage, state.store);
  showQuotaBanner(res);
  renderSidebar();
  renderWorkspace();
}

function renderQuizTab(bab) {
  const pool = getBankByBab(bab);
  const profile = getActiveProfile();
  const best = profile.chapters?.[String(bab)];
  const wrongList = profile.wrongBank?.[String(bab)] || [];
  const seenSet = new Set(profile.seenBankIds?.[String(bab)] || []);
  const seenCount = pool.filter((q) => q?.id && seenSet.has(q.id)).length;
  const unseenCount = pool.length - seenCount;
  state.quizSetupLimit = clampChapterQuizCount(state.quizSetupLimit);

  if (!state.quiz || state.quiz.bab !== bab) {
    return `
      <section class="block-card" style="display:flex;flex-direction:column;gap:14px;">
        <div class="pill-row">
          <span class="edition-pill">${pool.length} / ${EXPECTED_QUESTIONS_PER_BAB} Soal Bank Edisi 2</span>
          <span class="edition-pill ${unseenCount === 0 ? "mastery-pill" : ""}">${unseenCount === 0 ? `✓ ${seenCount}/${pool.length} Terkuras!` : `Riwayat: ${seenCount}/${pool.length} · Sisa Baru: ${unseenCount}`}</span>
          ${best ? `<span class="edition-pill">Skor Terbaik: ${best.bestPct}% (${best.correct}/${best.total})</span>` : ""}
        </div>
        <h2>Kuis Evaluasi Bab ${bab} (Maks ${CHAPTER_QUIZ_MAX} Soal / Sesi · Unseen-First)</h2>
        <p class="page-lead">Standar fokus per bab: setiap sesi menyajikan maksimal <strong>15–${CHAPTER_QUIZ_MAX} soal acak</strong> (soal yang belum pernah muncul selalu diprioritaskan lebih dulu) tanpa batas waktu. Untuk ujian panjang 50–250 soal, gunakan menu <strong>🏆 Tes Akhir Bab 26–50</strong>.</p>
        <div class="toolbar-row">
          <label style="display:flex;align-items:center;gap:8px;font-size:13.5px;">
            <span>Jumlah Soal per Sesi (maks ${CHAPTER_QUIZ_MAX}):</span>
            <select id="selectQuizLimit" class="search-input" style="flex:0 0 auto;min-width:160px;">
              ${[15, 20, 25].map((n) => `<option value="${n}" ${state.quizSetupLimit === n ? "selected" : ""}>${Math.min(n, pool.length)} Soal Acak</option>`).join("")}
            </select>
          </label>
          <label style="display:flex;align-items:center;gap:6px;font-size:13.5px;">
            <input type="checkbox" id="chkQuizShuffle" ${state.quizShuffle ? "checked" : ""}> Acak urutan soal
          </label>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:10px;">
          <button type="button" class="pill-btn pill-btn-accent" id="btnStartQuizFull">Mulai ${Math.min(state.quizSetupLimit, pool.length)} Soal Bab ${bab}</button>
          ${unseenCount > 0 ? `<button type="button" class="pill-btn" id="btnDrillUnseen">🎯 Kuras Soal Baru (sisa ${unseenCount}, maks ${CHAPTER_QUIZ_MAX}/sesi)</button>` : ""}
          ${wrongList.length ? `<button type="button" class="pill-btn pill-btn-warn" id="btnStartQuizWrong">🔁 Latih Soal Salah (${Math.min(CHAPTER_QUIZ_MAX, wrongList.length)})</button>` : ""}
          ${seenCount > 0 ? `<button type="button" class="pill-btn" id="btnResetSeenBank">🔄 Reset Riwayat Terlihat</button>` : ""}
        </div>
      </section>
    `;
  }

  const quiz = state.quiz;
  if (quiz.finished) {
    let correct = 0;
    quiz.questions.forEach((q, i) => {
      if (quiz.answers[i] === q.answer) correct += 1;
    });
    const pct = quiz.questions.length ? Math.round((correct / quiz.questions.length) * 100) : 0;
    return `
      <section class="block-card" style="display:flex;flex-direction:column;gap:12px;">
        <div class="pill-row"><span class="edition-pill">Selesai · Bab ${bab}</span></div>
        <h2>Skor Anda: ${pct}% (${correct} / ${quiz.questions.length} benar)</h2>
        <p class="page-lead">${pct >= 80 ? "Mantap! Bab ini tercatat tuntas (≥80%)." : "Terus berlatih atau ulangi soal yang masih salah untuk mencapai ≥80%."}</p>
        <div style="display:flex;gap:10px;flex-wrap:wrap;">
          <button type="button" class="pill-btn pill-btn-accent" id="btnResetQuiz">Kembali ke Pengaturan Kuis</button>
          ${wrongList.length ? `<button type="button" class="pill-btn pill-btn-warn" id="btnStartQuizWrong">Latih Soal Salah (${Math.min(CHAPTER_QUIZ_MAX, wrongList.length)})</button>` : ""}
        </div>
      </section>
    `;
  }

  const q = quiz.questions[quiz.idx];
  const picked = quiz.answers[quiz.idx];
  const answered = picked !== undefined;
  const optsHtml = (q.options || []).map((opt, idx) => {
    let cls = "quiz-opt-btn";
    if (answered) {
      if (idx === q.answer) cls += " is-correct";
      else if (idx === picked) cls += " is-wrong";
    }
    return `
      <button type="button" class="${cls}" data-pick-opt="${idx}" ${answered ? "disabled" : ""}>
        <div>
          <div style="font-family:var(--font-jp);font-size:16.5px;font-weight:600;">${String.fromCharCode(65 + idx)}. ${renderFuriganaHtml(opt.jp || "")}</div>
          ${opt.romaji ? `<div class="romaji">${escapeHtml(opt.romaji)}</div>` : ""}
        </div>
        ${answered && idx === q.answer ? "<span>✅</span>" : answered && idx === picked ? "<span>❌</span>" : ""}
      </button>
    `;
  }).join("");

  return `
    <section class="block-card">
      <div class="toolbar-row" style="margin-bottom:10px;">
        <div class="pill-row" style="margin:0;">
          <span class="edition-pill">Soal ${quiz.idx + 1} / ${quiz.questions.length}</span>
          <span class="edition-pill">${escapeHtml(q.badge || `Bab ${bab}`)}</span>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="pill-btn" data-open-cheat="${bab}">⚡ Intip Rumus Bab ${bab}</button>
          <button type="button" class="pill-btn" id="btnResetQuiz">Keluar Kuis</button>
        </div>
      </div>
      <div class="jp-main" style="font-size:21px;">${renderFuriganaHtml(q.prompt || "")}</div>
      ${q.promptRomaji ? `<div class="romaji">${escapeHtml(q.promptRomaji)}</div>` : ""}
      ${q.sub ? `<p class="page-lead" style="margin-top:6px;">${renderFuriganaHtml(q.sub)}</p>` : ""}
      <div class="quiz-opt-list">${optsHtml}</div>
      ${answered ? renderQuestionExplainBox(q, picked) : ""}
      <div class="toolbar-row" style="margin-top:14px;">
        <button type="button" class="pill-btn" id="btnQuizPrev" ${quiz.idx === 0 ? "disabled" : ""}>← Sebelumnya</button>
        ${
          quiz.idx + 1 < quiz.questions.length
            ? `<button type="button" class="pill-btn pill-btn-accent" id="btnQuizNext">Soal Berikutnya →</button>`
            : `<button type="button" class="pill-btn pill-btn-accent" id="btnQuizFinish">Selesaikan &amp; Simpan Skor</button>`
        }
      </div>
    </section>
  `;
}

function getDokkai(bab) {
  return (window.MNN_N4_DOKKAI && window.MNN_N4_DOKKAI[String(bab)]) || null;
}

function getDokkaiSession(bab) {
  if (!state.dokkaiSession || state.dokkaiSession.bab !== bab) {
    state.dokkaiSession = { bab, picked: {}, checked: false, peekedLines: {}, peekedPrompts: {} };
  }
  if (!state.dokkaiSession.peekedLines) state.dokkaiSession.peekedLines = {};
  if (!state.dokkaiSession.peekedPrompts) state.dokkaiSession.peekedPrompts = {};
  return state.dokkaiSession;
}

function renderDokkaiTab(bab) {
  const dk = getDokkai(bab);
  if (!dk) return `<section class="block-card"><p>Bacaan Dokkai Bab ${bab} belum tersedia.</p></section>`;
  const ses = getDokkaiSession(bab);
  const questions = dk.questions || [];
  const best = getActiveProfile().dokkai?.[String(bab)];
  const answeredCount = Object.keys(ses.picked).length;
  const correctCount = questions.filter((q, i) => ses.picked[i] === q.answer).length;
  const fullText = (dk.passage || []).map((p) => stripFuriganaForTts(p.jp || "")).join(" ");
  // Terjemahan hanya muncul lewat tombol 🇮🇩 per kalimat/soal atau Mode Belajar.
  // Jawaban (opsi A–D) selalu tampil dalam bahasa Jepang agar tidak duplikat.
  const revealAll = Boolean(state.dokkaiShowId);

  const passageHtml = (dk.passage || []).map((p, pi) => {
    const lineRevealed = revealAll || Boolean(ses.peekedLines?.[pi]);
    return `
      <div class="example-row dokkai-line-card">
        <div class="dokkai-line-num">${pi + 1}</div>
        <div style="flex:1 1 auto;min-width:0;">
          <div class="jp-main">${renderFuriganaHtml(p.jp || "")}</div>
          ${
            lineRevealed && p.id
              ? `<div class="dokkai-id-text">🇮🇩 ${escapeHtml(p.id)}</div>`
              : ""
          }
        </div>
        <div style="display:flex;gap:6px;flex-shrink:0;align-items:center;">
          ${
            !revealAll
              ? `<button type="button" class="pill-btn ${lineRevealed ? "pill-btn-accent" : ""}" data-dk-peek-line="${pi}" title="Intip terjemahan kalimat ini">🇮🇩</button>`
              : ""
          }
          <button type="button" class="pill-btn" data-speak="${escapeHtml(stripFuriganaForTts(p.jp || ""))}" title="Putar kalimat">🔊</button>
        </div>
      </div>
    `;
  }).join("");

  const questionsHtml = questions.map((q, qi) => {
    const picked = ses.picked[qi];
    const promptRevealed = revealAll || Boolean(ses.peekedPrompts?.[qi]);
    const letters = ["A", "B", "C", "D"];
    const optsHtml = (q.options || []).map((o, oi) => {
      let cls = "quiz-opt-btn";
      let style = "";
      if (ses.checked) {
        if (oi === q.answer) cls += " is-correct";
        else if (oi === picked) cls += " is-wrong";
      } else if (picked === oi) {
        style = "border-color:var(--color-accent);background:var(--color-accent-soft);";
      }
      // Terjemahan opsi hanya dibuka saat Mode Belajar; jawaban tetap Jepang.
      const optIdText = revealAll && Array.isArray(q.optionsId) && q.optionsId[oi] ? q.optionsId[oi] : "";
      return `
        <button type="button" class="${cls}" style="${style}" data-dk-q="${qi}" data-dk-opt="${oi}" ${ses.checked ? "disabled" : ""}>
          <div class="dokkai-opt-wrap">
            <div><strong>${letters[oi] || oi + 1}.</strong> ${renderFuriganaHtml(o)}</div>
            ${optIdText ? `<div class="dokkai-opt-id">🇮🇩 ${escapeHtml(optIdText)}</div>` : ""}
          </div>
          ${ses.checked && oi === q.answer ? "<span>✅</span>" : ses.checked && oi === picked ? "<span>❌</span>" : ""}
        </button>
      `;
    }).join("");
    return `
      <div class="example-row" style="margin-top:10px;">
        <div class="toolbar-row" style="align-items:center;">
          <div style="font-size:12px;font-weight:700;color:var(--color-accent);">Soal ${qi + 1} / ${questions.length}</div>
          ${
            !revealAll
              ? `<button type="button" class="pill-btn ${promptRevealed ? "pill-btn-accent" : ""}" data-dk-peek-q="${qi}" title="Intip terjemahan soal ini">🇮🇩 Terjemahan soal</button>`
              : ""
          }
        </div>
        <div class="jp-main" style="font-size:17px;">${renderFuriganaHtml(q.prompt || "")}</div>
        ${promptRevealed && q.promptId ? `<div class="dokkai-q-id">🇮🇩 ${escapeHtml(q.promptId)}</div>` : ""}
        <div class="quiz-opt-list">${optsHtml}</div>
        ${ses.checked ? renderQuestionExplainBox(q, picked, { showRomaji: false, showOptionId: false }) : ""}
      </div>
    `;
  }).join("");

  return `
    <section class="block-card" style="display:flex;flex-direction:column;gap:12px;">
      <div class="toolbar-row">
        <div>
          <div class="pill-row">
            <span class="edition-pill">📖 Dokkai · 読解 Bab ${bab}</span>
            ${dk.grammarFocus ? `<span class="edition-pill">${renderFuriganaHtml(dk.grammarFocus)}</span>` : ""}
            ${best ? `<span class="edition-pill mastery-pill">Terbaik: ${best.bestPct}% (${best.correct}/${best.total})</span>` : ""}
          </div>
          <h2 style="margin-top:6px;">${escapeHtml(dk.title || "")}</h2>
          <p class="page-lead">${
            ses.checked
              ? "🎉 Jawaban diperiksa! Pembahasan tiap soal sudah terbuka. Butuh arti? Ketuk tombol 🇮🇩 pada kalimat atau pada soal — terjemahan tidak ditampilkan otomatis agar tidak duplikat."
              : state.dokkaiShowId
              ? "🇮🇩 Mode Belajar aktif: terjemahan Bahasa Indonesia ditampilkan agar mudah memahami struktur kalimat."
              : "🎯 Mode Uji aktif: baca teks Jepang tanpa klu terlebih dahulu (ketuk 🇮🇩 per kalimat atau per soal untuk mengintip), lalu klik Periksa Jawaban. Jawaban selalu dalam bahasa Jepang."
          }</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
          <div class="dokkai-mode-bar" role="group" aria-label="Mode Tampilan Terjemahan Dokkai">
            <button type="button" class="filter-chip ${!state.dokkaiShowId ? "is-active" : ""}" data-dk-mode="uji">🎯 Mode Uji</button>
            <button type="button" class="filter-chip ${state.dokkaiShowId ? "is-active" : ""}" data-dk-mode="belajar">🇮🇩 Mode Belajar (Terjemahan ID)</button>
          </div>
          <button type="button" class="pill-btn ${state.dokkaiShowId ? "pill-btn-accent" : ""}" id="btnDokkaiToggleId">${state.dokkaiShowId ? "🙈 Tutup Terjemahan" : "🇮🇩 Buka Semua Terjemahan"}</button>
          <button type="button" class="pill-btn" data-speak="${escapeHtml(fullText)}">🔊 Putar Semua</button>
        </div>
      </div>
      <div style="display:flex;flex-direction:column;gap:8px;">${passageHtml}</div>
      <div>
        <strong>Soal Pemahaman Bacaan (${questions.length} Soal)</strong>
        ${questionsHtml}
      </div>
      <div class="toolbar-row">
        <span class="stat-lbl">${ses.checked ? `Hasil: ${correctCount} / ${questions.length} benar (${questions.length ? Math.round((correctCount / questions.length) * 100) : 0}%)` : `Terjawab ${answeredCount} / ${questions.length}`}</span>
        <div style="display:flex;gap:8px;">
          ${ses.checked
            ? `<button type="button" class="pill-btn pill-btn-accent" id="btnDokkaiReset">🔁 Ulangi Soal</button>`
            : `<button type="button" class="pill-btn pill-btn-accent" id="btnDokkaiCheck" ${answeredCount < questions.length ? "disabled" : ""}>✓ Periksa Jawaban</button>`}
        </div>
      </div>
    </section>
  `;
}

function renderChapterView() {
  const bab = state.activeBab;
  const mod = getAllModulesMap().get(bab);
  const lab = getLabByBab(bab);
  const dokkai = getDokkai(bab);
  if (state.chapterTab === "lab" && !lab) state.chapterTab = "materi";
  if (state.chapterTab === "dokkai" && !dokkai) state.chapterTab = "materi";

  const kotobaCount = getKotobaByBab(bab).length;
  const bankCount = getBankByBab(bab).length;
  const prevDis = bab <= BAB_RANGE.MIN ? "disabled" : "";
  const nextDis = bab >= BAB_RANGE.MAX ? "disabled" : "";

  let tabBody = "";
  if (state.chapterTab === "materi") tabBody = renderMateriTab(mod);
  else if (state.chapterTab === "kotoba") tabBody = renderKotobaTab(bab);
  else if (state.chapterTab === "kaiwa") tabBody = renderKaiwaTab(bab);
  else if (state.chapterTab === "dokkai" && dokkai) tabBody = renderDokkaiTab(bab);
  else if (state.chapterTab === "lab" && lab) tabBody = renderLabStageHtml(lab);
  else tabBody = renderQuizTab(bab);

  return `
    <section class="hero-card">
      <div class="toolbar-row">
        <div>
          <div class="pill-row">
            <span class="edition-pill">Bab ${bab} · Edisi 2 (第2版)</span>
            <span class="edition-pill">${kotobaCount} Kotoba · ${bankCount} Soal</span>
          </div>
          <h1 class="page-title">${escapeHtml(mod?.title || `Bab ${bab}`)}</h1>
          <p class="page-lead">${escapeHtml(mod?.shortSummary || "")}</p>
        </div>
        <div style="display:flex;gap:8px;">
          <button type="button" class="pill-btn" data-open-bab="${bab - 1}" ${prevDis}>← Bab ${bab - 1}</button>
          <button type="button" class="pill-btn" data-open-bab="${bab + 1}" ${nextDis}>Bab ${bab + 1} →</button>
        </div>
      </div>
      <div class="tab-strip" style="margin-top:14px;">
        <button type="button" class="tab-btn ${state.chapterTab === "materi" ? "is-active" : ""}" data-ctab="materi">📖 Materi &amp; Bunpou</button>
        <button type="button" class="tab-btn ${state.chapterTab === "kotoba" ? "is-active" : ""}" data-ctab="kotoba">🗂 Kotoba (${kotobaCount})</button>
        <button type="button" class="tab-btn ${state.chapterTab === "kaiwa" ? "is-active" : ""}" data-ctab="kaiwa">🎧 Kaiwa</button>
        ${dokkai ? `<button type="button" class="tab-btn ${state.chapterTab === "dokkai" ? "is-active" : ""}" data-ctab="dokkai">📖 Dokkai</button>` : ""}
        ${lab ? `<button type="button" class="tab-btn ${state.chapterTab === "lab" ? "is-active" : ""}" data-ctab="lab">🧪 Lab Konjugasi</button>` : ""}
        <button type="button" class="tab-btn ${state.chapterTab === "quiz" ? "is-active" : ""}" data-ctab="quiz">📝 Kuis (${bankCount} Soal)</button>
      </div>
    </section>
    ${tabBody}
  `;
}

function renderKanjiWriteSubView(profile) {
  const pool = getKanjiWritePool(state.kanjiWriteDataset, state.kanjiWriteBabs);
  const availPool = pool.filter((k) => k.hasStroke !== false);
  const selectedSet = new Set(state.kanjiWriteSelected || []);
  const targetItems = selectedSet.size > 0 ? availPool.filter((k) => selectedSet.has(k.kanji)) : availPool;
  const kwMap = profile.kanjiWrite || {};
  const ses = state.kanjiWriteSession;

  const subHeader = `
    <section class="block-card" style="display:flex;flex-direction:column;gap:12px;">
      <div class="toolbar-row">
        <div>
          <span class="edition-pill">✍️ Koreksi Goresan &amp; Kuis Tulis Kanji Offline (hanzi-writer)</span>
          <h2 style="margin-top:6px;">Pilih Sumber Kanji, Bab, Karakter, Toleransi &amp; Loop</h2>
        </div>
        <div class="filter-chips">
          <button type="button" class="filter-chip ${state.kanjiWriteDataset === "dek" ? "is-active" : ""}" data-kw-dataset="dek">📘 250 Dek Kanji</button>
          <button type="button" class="filter-chip ${state.kanjiWriteDataset === "kotoba" ? "is-active" : ""}" data-kw-dataset="kotoba">🔤 Kanji Kotoba N4 (663)</button>
        </div>
      </div>

      <div>
        <div class="toolbar-row" style="margin-bottom:6px;">
          <span class="stat-lbl"><strong>1. Pilih Bab (${state.kanjiWriteBabs.length}/25 dipilih):</strong></span>
          <div class="filter-chips">
            <button type="button" class="filter-chip" data-kw-bab-preset="all">Semua 25 Bab</button>
            <button type="button" class="filter-chip" data-kw-bab-preset="26-30">26–30</button>
            <button type="button" class="filter-chip" data-kw-bab-preset="31-35">31–35</button>
            <button type="button" class="filter-chip" data-kw-bab-preset="36-40">36–40</button>
            <button type="button" class="filter-chip" data-kw-bab-preset="41-45">41–45</button>
            <button type="button" class="filter-chip" data-kw-bab-preset="46-50">46–50</button>
          </div>
        </div>
        <div class="filter-chips">
          ${Array.from({ length: BAB_RANGE.TOTAL }, (_, i) => BAB_RANGE.MIN + i).map((b) => {
            const on = state.kanjiWriteBabs.includes(b);
            return `<button type="button" class="filter-chip ${on ? "is-active" : ""}" data-kw-bab="${b}">${b}</button>`;
          }).join("")}
        </div>
      </div>

      <div>
        <div class="toolbar-row" style="margin-bottom:6px;">
          <span class="stat-lbl"><strong>2. Multi-Pilih Kanji Satuan (${selectedSet.size ? `${selectedSet.size} dipilih` : `Semua ${availPool.length} karakter Bab`}):</strong></span>
          <div class="filter-chips">
            <button type="button" class="filter-chip" id="btnKwSelectAll">Pilih Semua Bab Ini</button>
            <button type="button" class="filter-chip" id="btnKwClearChars">Reset (Pakai Semua)</button>
          </div>
        </div>
        <div class="kw-char-picker">
          ${availPool.slice(0, 120).map((k) => {
            const on = selectedSet.has(k.kanji);
            const prog = kwMap[k.kanji];
            return `<button type="button" class="kw-char-chip ${on ? "is-active" : ""} ${prog ? "is-done" : ""}" data-kw-char="${escapeHtml(k.kanji)}" title="${escapeHtml(k.arti || "")}">${escapeHtml(k.kanji)}${prog ? `<sup>${prog.attempts}×</sup>` : ""}</button>`;
          }).join("")}
          ${availPool.length > 120 ? `<span class="stat-lbl">… +${availPool.length - 120} karakter lagi (persempit Bab untuk pilih satuan).</span>` : ""}
        </div>
      </div>

      <div class="toolbar-row">
        <div class="filter-chips" style="align-items:center;">
          <span class="stat-lbl">Mode:</span>
          <button type="button" class="filter-chip ${state.kanjiWritePracticeMode === "hafalan" ? "is-active" : ""}" data-kw-pmode="hafalan">📖 Hafalan (Garis Bantu &amp; Ulang)</button>
          <button type="button" class="filter-chip ${state.kanjiWritePracticeMode === "test" ? "is-active" : ""}" data-kw-pmode="test">⚡ Uji Tulis (Tanpa Outline)</button>
          <button type="button" class="filter-chip ${Number(state.kanjiWriteLeniency) === 1.3 ? "is-active" : ""}" data-kw-leniency="1.3">Toleransi 1.3 (Normal)</button>
          <button type="button" class="filter-chip ${Number(state.kanjiWriteLeniency) === 1.0 ? "is-active" : ""}" data-kw-leniency="1.0">Toleransi 1.0 (Ketat)</button>
        </div>
        <div class="filter-chips" style="align-items:center;">
          <span class="stat-lbl">🔁 Loop:</span>
          ${[1, 2, 3, 5, 0].map((v) => `<button type="button" class="filter-chip ${Number(state.kanjiWriteLoop) === v ? "is-active" : ""}" data-kw-loop="${v}">${v === 0 ? "♾️" : `${v}×`}</button>`).join("")}
          <input type="number" id="inputKwCustomLoop" class="search-input" min="1" max="20" value="${state.kanjiWriteCustomLoop}" style="width:68px;min-width:68px;">
          <button type="button" class="filter-chip" id="btnApplyKwCustomLoop">Set</button>
          <button type="button" class="pill-btn pill-btn-accent" id="btnStartKanjiWrite" ${targetItems.length === 0 ? "disabled" : ""}>✍️ Mulai Tulis (${targetItems.length} Kanji)</button>
        </div>
      </div>
      ${state.kanjiWriteStatus && !ses ? `<div class="trap-box">${escapeHtml(state.kanjiWriteStatus)}</div>` : ""}
    </section>
  `;

  if (!ses) return subHeader;

  if (ses.finished) {
    return `
      ${subHeader}
      <section class="hero-card">
        <div class="pill-row"><span class="edition-pill">Sesi Menulis Kanji Selesai</span></div>
        <h2 class="page-title">🎉 ${ses.passedCount || 0} / ${ses.deck.length} Kanji Ditulis dengan Benar!</h2>
        <p class="page-lead">Progres tulisan &amp; riwayat sesi sudah tersimpan ke profil N4.</p>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
          <button type="button" class="pill-btn pill-btn-accent" id="btnRestartKanjiWrite">Ulangi Sesi Tulis</button>
          <button type="button" class="pill-btn" id="btnCloseKanjiWrite">Tutup Canvas</button>
        </div>
      </section>
    `;
  }

  const cur = ses.deck[ses.idx];
  const isTest = ses.practiceMode === "test";
  const prog = kwMap[cur.kanji];
  return `
    <section class="block-card kanji-write-shell">
      <div class="toolbar-row">
        <div class="pill-row" style="margin:0;">
          <span class="edition-pill">Kartu ${ses.idx + 1} / ${sanitizeLoopTarget(ses.loopTarget) === 0 ? `♾️ (Putaran #${ses.round || 1})` : ses.deck.length}</span>
          <span class="edition-pill">Bab ${cur.bab} · ${isTest ? "⚡ Uji Tulis (Outline OFF)" : "📖 Hafalan"}</span>
          <span class="edition-pill">Toleransi ${state.kanjiWriteLeniency} · 3× Salah Auto Hint</span>
          ${prog ? `<span class="edition-pill mastery-pill">Terlatih ${prog.attempts}×</span>` : ""}
        </div>
        <button type="button" class="pill-btn" id="btnCloseKanjiWrite">Tutup Canvas</button>
      </div>

      <div class="kanji-write-grid">
        <div class="kanji-write-canvas-col">
          <div id="kanjiWriteStage" class="kanji-write-stage"></div>
          <div class="stat-lbl" id="kanjiWriteLiveStatus">${escapeHtml(state.kanjiWriteStatus || "Tulis goresan di dalam kotak. Salah 3× memunculkan petunjuk otomatis.")}</div>
          <div class="filter-chips" style="justify-content:center;">
            <button type="button" class="pill-btn" id="btnKwDemo">👁️ Contoh Goresan</button>
            <button type="button" class="pill-btn" id="btnKwClear">🧽 Ulangi Huruf Ini</button>
            ${!isTest ? `<button type="button" class="filter-chip ${state.kanjiWriteShowOutline ? "is-active" : ""}" id="btnKwToggleOutline">${state.kanjiWriteShowOutline ? "Outline: ON" : "Outline: OFF"}</button>` : ""}
          </div>
        </div>
        <div class="kanji-write-info-col">
          <div style="font-size:14px;color:var(--color-ink-muted);">Arti &amp; Target Menulis:</div>
          <div style="font-size:24px;font-weight:800;margin:4px 0;">${escapeHtml(cur.arti || "Kanji N4")}</div>
          ${!isTest ? `<div class="kanji-char" style="font-size:48px;">${escapeHtml(cur.kanji)}</div>` : `<div class="trap-box">Mode Uji Tulis: Kanji target disembunyikan agar Anda menulis dari ingatan bacaan &amp; arti.</div>`}
          <div class="stat-lbl" style="margin-top:6px;">On: ${escapeHtml(cur.on || "—")} · Kun: ${escapeHtml(cur.kun || "—")}</div>
          ${
            cur.examples?.[0]
              ? `<div class="example-row" style="margin-top:10px;">
                  <div class="toolbar-row">
                    <span class="jp-main" style="font-size:16px;">${renderFuriganaHtml(cur.examples[0].jp)}</span>
                    <button type="button" class="pill-btn" data-speak="${escapeHtml(cur.examples[0].jp)}">🔊</button>
                  </div>
                  <div class="stat-lbl">${escapeHtml(cur.examples[0].arti || "")}</div>
                </div>`
              : ""
          }
          <div class="toolbar-row" style="margin-top:14px;">
            <button type="button" class="pill-btn" id="btnKanjiWriteSkip">Lewati →</button>
            <button type="button" class="pill-btn pill-btn-accent" id="btnKanjiWriteNext" ${!ses.charCompleted ? "disabled" : ""}>${
              sanitizeLoopTarget(ses.loopTarget) === 0 || ses.idx + 1 < ses.deck.length ? "Lanjut Kanji Berikutnya →" : "Selesaikan Sesi ✓"
            }</button>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderKanjiDrillSubView() {
  const all = window.MNN_N4_KANJI || [];
  const wantedBabs = new Set((state.kanjiDrillBabs || []).map(Number));
  const pool = wantedBabs.size === 0 ? [] : all.filter((k) => wantedBabs.has(Number(k.bab)));
  const ses = state.kanjiDrillSession;

  const picker = `
    <section class="block-card" style="display:flex;flex-direction:column;gap:12px;">
      <div class="toolbar-row">
        <div>
          <span class="edition-pill">⚡ Drill Kanji N4 (Multi-Bab + Custom Loop + Tanpa Klu)</span>
          <h2 style="margin-top:6px;">Pilih Arah Uji Kanji, Bab Target, &amp; Loop</h2>
        </div>
        <div class="filter-chips">
          <button type="button" class="filter-chip" data-kd-bab-preset="all">Semua 25 Bab</button>
          <button type="button" class="filter-chip" data-kd-bab-preset="26-37">26–37</button>
          <button type="button" class="filter-chip" data-kd-bab-preset="38-50">38–50</button>
        </div>
      </div>
      <div class="filter-chips">
        ${Array.from({ length: BAB_RANGE.TOTAL }, (_, i) => BAB_RANGE.MIN + i).map((b) => `<button type="button" class="filter-chip ${state.kanjiDrillBabs.includes(b) ? "is-active" : ""}" data-kd-bab="${b}">${b}</button>`).join("")}
      </div>
      <div class="toolbar-row">
        <div class="filter-chips">
          <button type="button" class="filter-chip ${state.kanjiDrillMode === "kanji2arti" ? "is-active" : ""}" data-kd-mode="kanji2arti">Kanji → Arti</button>
          <button type="button" class="filter-chip ${state.kanjiDrillMode === "kanji2read" ? "is-active" : ""}" data-kd-mode="kanji2read">Kanji → On/Kun</button>
          <button type="button" class="filter-chip ${state.kanjiDrillMode === "arti2kanji" ? "is-active" : ""}" data-kd-mode="arti2kanji">Arti → Kanji</button>
        </div>
        <div class="filter-chips" style="align-items:center;">
          <span class="stat-lbl">🔁 Loop:</span>
          ${[1, 2, 3, 5, 0].map((v) => `<button type="button" class="filter-chip ${Number(state.kanjiDrillLoop) === v ? "is-active" : ""}" data-kd-loop="${v}">${v === 0 ? "♾️" : `${v}×`}</button>`).join("")}
          <input type="number" id="inputKdCustomLoop" class="search-input" min="1" max="20" value="${state.kanjiDrillCustomLoop}" style="width:68px;min-width:68px;">
          <button type="button" class="filter-chip" id="btnApplyKdCustomLoop">Set</button>
          <button type="button" class="filter-chip ${state.kanjiDrillHideClue ? "is-active" : ""}" id="btnKdToggleClue">${state.kanjiDrillHideClue ? "🎯 Testing (Tanpa Klu)" : "📖 Hafalan (Tampil Klu)"}</button>
          <button type="button" class="pill-btn pill-btn-accent" id="btnStartKanjiDrill" ${pool.length === 0 ? "disabled" : ""}>Mulai Drill (${pool.length} Kanji)</button>
        </div>
      </div>
    </section>
  `;

  if (!ses) return picker;
  if (ses.finished) {
    const pct = ses.deck.length ? Math.round(((ses.correctCount || 0) / ses.deck.length) * 100) : 0;
    return `
      <section class="hero-card">
        <h2 class="page-title">Skor Drill Kanji: ${pct}% (${ses.correctCount || 0}/${ses.deck.length})</h2>
        <div style="display:flex;gap:8px;margin-top:12px;">
          <button type="button" class="pill-btn pill-btn-accent" id="btnStartKanjiDrill">Ulangi Drill</button>
          <button type="button" class="pill-btn" id="btnResetKanjiDrill">Kembali</button>
        </div>
      </section>
    `;
  }

  const q = ses.currentQ;
  const picked = ses.picked;
  const done = picked !== undefined;
  return `
    <section class="block-card" style="display:flex;flex-direction:column;gap:12px;">
      <div class="toolbar-row">
        <span class="edition-pill">Kartu ${ses.idx + 1} / ${sanitizeLoopTarget(ses.loopTarget) === 0 ? `♾️ (Putaran #${ses.round || 1})` : ses.deck.length} · Bab ${q.item.bab}</span>
        <button type="button" class="pill-btn" id="btnResetKanjiDrill">Keluar</button>
      </div>
      <div class="jp-main" style="font-size:22px;">${escapeHtml(q.prompt)}</div>
      ${q.sub ? `<div class="stat-lbl">${escapeHtml(q.sub)}</div>` : ""}
      <div class="quiz-opt-list">
        ${q.options.map((opt, idx) => {
          let cls = "quiz-opt-btn";
          if (done) {
            if (idx === q.answer) cls += " is-correct";
            else if (idx === picked) cls += " is-wrong";
          }
          return `<button type="button" class="${cls}" data-kd-opt="${idx}" ${done ? "disabled" : ""}><span>${String.fromCharCode(65 + idx)}. ${escapeHtml(opt.jp)}</span></button>`;
        }).join("")}
      </div>
      ${done ? renderQuestionExplainBox(q, picked, { showRomaji: false }) : ""}
      ${done ? `<div style="margin-top:8px;"><button type="button" class="pill-btn pill-btn-accent" id="btnNextKanjiDrill">${sanitizeLoopTarget(ses.loopTarget) === 0 || ses.idx + 1 < ses.deck.length ? "Soal Berikutnya →" : "Selesaikan & Simpan"}</button></div>` : ""}
    </section>
  `;
}

function renderKanjiView() {
  const all = window.MNN_N4_KANJI || [];
  const profile = getActiveProfile();
  const scopeKey = state.kanjiFilterBab === "all" ? "all" : `bab_${state.kanjiFilterBab}`;
  const bestKanji = profile.kanji?.[scopeKey];
  const kwCount = Object.keys(profile.kanjiWrite || {}).length;

  const modeSwitcher = `
    <div class="tab-strip" style="margin-top:12px;">
      <button type="button" class="tab-btn ${state.kanjiViewMode === "deck" ? "is-active" : ""}" data-kanji-view-mode="deck">🃏 Deck &amp; Kuis Kanji (${all.length})</button>
      <button type="button" class="tab-btn ${state.kanjiViewMode === "write" ? "is-active" : ""}" data-kanji-view-mode="write">✍️ Tulis Goresan Kanji Offline (${kwCount} terlatih)</button>
      <button type="button" class="tab-btn ${state.kanjiViewMode === "drill" ? "is-active" : ""}" data-kanji-view-mode="drill">⚡ Drill Kanji Multi-Loop</button>
    </div>
  `;

  if (state.kanjiViewMode === "write") {
    return `
      <section class="hero-card">
        <div class="pill-row"><span class="edition-pill">Offline Stroke Correction · 663 Kanji N4 Tersedia</span></div>
        <h1 class="page-title">✍️ Latihan &amp; Kuis Menulis Kanji N4</h1>
        ${modeSwitcher}
      </section>
      ${renderKanjiWriteSubView(profile)}
    `;
  }

  if (state.kanjiViewMode === "drill") {
    return `
      <section class="hero-card">
        <div class="pill-row"><span class="edition-pill">Multi-Pilih Bab · Loop 1×..N× / ♾️</span></div>
        <h1 class="page-title">⚡ Drill Kanji N4 Fleksibel</h1>
        ${modeSwitcher}
      </section>
      ${renderKanjiDrillSubView()}
    `;
  }

  if (state.kanjiQuizSession) {
    const kq = state.kanjiQuizSession;
    if (kq.finished) {
      let ok = 0;
      kq.questions.forEach((q, i) => {
        if (kq.answers[i] === q.answer) ok += 1;
      });
      const pct = kq.questions.length ? Math.round((ok / kq.questions.length) * 100) : 0;
      return `
        <section class="hero-card">
          <div class="pill-row"><span class="edition-pill">Kuis Kanji Selesai · ${escapeHtml(scopeKey)}</span></div>
          <h1 class="page-title">Skor Kanji: ${pct}% (${ok}/${kq.questions.length})</h1>
          <div style="display:flex;gap:8px;margin-top:12px;">
            <button type="button" class="pill-btn pill-btn-accent" id="btnStartKanjiQuiz">Ulangi Kuis Kanji</button>
            <button type="button" class="pill-btn" id="btnCloseKanjiQuiz">Kembali ke Deck Kanji</button>
          </div>
        </section>
      `;
    }
    const q = kq.questions[kq.idx];
    const picked = kq.answers[kq.idx];
    const done = picked !== undefined;
    return `
      <section class="block-card">
        <div class="toolbar-row" style="margin-bottom:10px;">
          <span class="edition-pill">Kuis Kanji ${kq.idx + 1} / ${kq.questions.length} · Bab ${q.bab}</span>
          <button type="button" class="pill-btn" id="btnCloseKanjiQuiz">Keluar</button>
        </div>
        <div style="text-align:center;padding:10px 0;">
          <span class="kanji-char" style="font-size:64px;">${escapeHtml(q.kanji)}</span>
          ${q.example ? `<div style="margin-top:6px;" class="jp-main">${renderFuriganaHtml(q.example.jp)} <button type="button" class="pill-btn" data-speak="${escapeHtml(q.example.jp)}">🔊</button></div>` : ""}
        </div>
        <div class="quiz-opt-list">
          ${q.options.map((opt, idx) => {
            let cls = "quiz-opt-btn";
            if (done) {
              if (idx === q.answer) cls += " is-correct";
              else if (idx === picked) cls += " is-wrong";
            }
            return `<button type="button" class="${cls}" data-kanji-opt="${idx}" ${done ? "disabled" : ""}>${escapeHtml(opt.text)}</button>`;
          }).join("")}
        </div>
        ${done ? `<div class="trap-box" style="margin-top:10px;">${renderFuriganaHtml(q.explain)}</div>` : ""}
        ${done ? `<div style="margin-top:12px;"><button type="button" class="pill-btn pill-btn-accent" id="btnNextKanjiQuiz">${kq.idx + 1 < kq.questions.length ? "Soal Berikutnya →" : "Selesai & Simpan Skor"}</button></div>` : ""}
      </section>
    `;
  }

  const q = state.kanjiSearch.trim().toLowerCase();
  const scopedPool = all.filter((k) =>
    state.kanjiFilterBab === "all" ? true : k.bab === Number(state.kanjiFilterBab)
  );
  const filtered = scopedPool.filter((k) => {
    if (!q) return true;
    return [k.kanji, k.on, k.kun, k.arti].some((f) => String(f || "").toLowerCase().includes(q));
  });

  const cards = filtered.map((k) => {
    const ex = (k.examples || [])[0];
    const prog = profile.kanjiWrite?.[k.kanji];
    return `
      <article class="kanji-tile">
        <div class="toolbar-row">
          <span class="kanji-char">${escapeHtml(k.kanji)}</span>
          <div style="display:flex;gap:4px;align-items:center;">
            <span class="edition-pill">Bab ${k.bab}</span>
            <button type="button" class="pill-btn" data-write-word-chars="${escapeHtml(k.kanji)}" data-write-bab="${k.bab}" title="Latih tulis Kanji ini">✍️</button>
          </div>
        </div>
        <div style="font-weight:700;font-size:14px;">${escapeHtml(k.arti || "")}</div>
        <div class="stat-lbl">On: ${escapeHtml(k.on || "—")} · Kun: ${escapeHtml(k.kun || "—")}${prog ? ` · ✍️ ${prog.attempts}×` : ""}</div>
        ${
          ex
            ? `<div class="example-row" style="margin-top:auto;">
                <div class="toolbar-row">
                  <span class="jp-main" style="font-size:15px;">${renderFuriganaHtml(ex.jp)}</span>
                  <button type="button" class="pill-btn" data-speak="${escapeHtml(ex.jp)}">🔊</button>
                </div>
                <div class="romaji">${escapeHtml(ex.romaji || "")}</div>
                <div class="stat-lbl">${escapeHtml(ex.arti || "")}</div>
              </div>`
            : ""
        }
      </article>
    `;
  }).join("");

  const babOptions = Array.from({ length: BAB_RANGE.TOTAL }, (_, i) => BAB_RANGE.MIN + i)
    .map((b) => `<option value="${b}" ${String(state.kanjiFilterBab) === String(b) ? "selected" : ""}>Bab ${b}</option>`)
    .join("");

  return `
    <section class="hero-card">
      <div class="pill-row">
        <span class="edition-pill">${filtered.length} Kanji N4 Ditampilkan</span>
        ${bestKanji ? `<span class="edition-pill mastery-pill">Skor Kuis Terbaik: ${bestKanji.bestPct}% (${bestKanji.correct}/${bestKanji.total})</span>` : ""}
      </div>
      <h1 class="page-title">Kanji Deck Minna no Nihongo II (Bab 26–50)</h1>
      ${modeSwitcher}
      <div class="toolbar-row" style="margin-top:10px;">
        <select id="selectKanjiBab" class="search-input" style="flex:0 0 auto;min-width:140px;">
          <option value="all">Semua Bab (26–50)</option>
          ${babOptions}
        </select>
        <input type="search" id="inputKanjiSearch" class="search-input" placeholder="Cari kanji, bacaan, atau arti..." value="${escapeHtml(state.kanjiSearch)}">
        <button type="button" class="pill-btn pill-btn-accent" id="btnStartKanjiQuiz">📝 Mulai Kuis Kanji (${Math.min(state.kanjiQuizCount, scopedPool.length)})</button>
      </div>
    </section>
    <section class="kanji-grid">${cards}</section>
  `;
}

function renderRefsView() {
  const allRefs = window.MNN_N4_REFERENCES || window.MNN_N4_REFERENSI || [];
  const mensetsu = window.MNN_N4_MENSETSU || { meta: {}, categories: [], questions: [] };
  const cats = [
    { id: "all", label: "Semua" },
    { id: "rambu", label: "🚧 Rambu & Publik" },
    { id: "administrasi", label: "📮 Alamat, Gaji & Dokumen" },
    { id: "komunikasi", label: "🗣️ Komunikasi & Kerja" },
    { id: "survive", label: "📡 Internet, NHK & Survive" },
    { id: "mensetsu", label: "🎤 Mensetsu Lanjutan (N4)" }
  ];
  const counts = {};
  cats.forEach((c) => {
    if (c.id === "all") counts[c.id] = allRefs.length;
    else if (c.id === "mensetsu") counts[c.id] = (mensetsu.questions || []).length;
    else counts[c.id] = allRefs.filter((r) => r.category === c.id).length;
  });

  const q = state.refSearch.trim().toLowerCase();

  let bodyHtml = "";
  if (state.refCategory === "mensetsu") {
    const prof = getActiveProfile();
    const practicedSet = new Set(prof.mensetsu?.practicedIds || []);
    const mCats = mensetsu.categories || [];
    const mQs = (mensetsu.questions || []).filter((item) => {
      if (state.mensetsuCategory !== "all" && item.category !== state.mensetsuCategory) return false;
      if (!q) return true;
      return [item.jp, item.romaji, item.idText, item.templateJp, item.templateId, item.tips, item.redFlagWarning]
        .some((f) => String(f || "").toLowerCase().includes(q));
    });

    const warnHtml = (mensetsu.meta?.criticalWarnings || []).map((w) => `
      <div class="trap-box">
        <strong>${renderFuriganaHtml(w.title || "")}</strong>
        <div class="stat-lbl" style="margin-top:3px;">${renderFuriganaHtml(w.detail || "")}</div>
      </div>
    `).join("");

    const mCards = mQs.map((it) => {
      const done = practicedSet.has(it.id);
      return `
        <article class="block-card ${it.isRedFlag ? "mensetsu-redflag-card" : ""}" style="display:flex;flex-direction:column;gap:10px;">
          <div class="toolbar-row">
            <div class="pill-row" style="margin:0;">
              <span class="edition-pill">No. ${it.no} · ${escapeHtml(it.category)}</span>
              ${it.isRedFlag ? `<span class="edition-pill" style="background:var(--zone-red-bg);color:var(--zone-red-fg);">⚠️ Red Flag Kritis</span>` : ""}
            </div>
            <button type="button" class="filter-chip ${done ? "is-active" : ""}" data-mensetsu-done="${escapeHtml(it.id)}">${done ? "✓ Terlatih" : "Tandai Terlatih"}</button>
          </div>
          <div class="toolbar-row">
            <div style="flex:1;">
              <div class="jp-main" style="font-size:17.5px;">${renderFuriganaHtml(it.jp || "")}</div>
              <div class="romaji">${escapeHtml(it.romaji || "")}</div>
              <div style="font-size:13.5px;color:var(--color-ink-muted);margin-top:2px;">${escapeHtml(it.idText || "")}</div>
            </div>
            <button type="button" class="pill-btn" data-speak="${escapeHtml(stripFuriganaForTts(it.jp || ""))}">🔊 Soal</button>
          </div>
          <div class="example-row" style="border-left:3px solid var(--color-accent);padding-left:12px;">
            <div class="toolbar-row">
              <strong>Template Jawaban Keigo N4:</strong>
              <button type="button" class="pill-btn" data-speak="${escapeHtml(stripFuriganaForTts(it.templateJp || ""))}">🔊 Template</button>
            </div>
            <div class="jp-main" style="font-size:16px;margin-top:4px;">${renderFuriganaHtml(it.templateJp || "")}</div>
            <div class="romaji">${escapeHtml(it.templateRomaji || "")}</div>
            <div class="stat-lbl" style="margin-top:4px;">${escapeHtml(it.templateId || "")}</div>
          </div>
          ${it.tips ? `<div class="stat-lbl">💡 ${renderFuriganaHtml(it.tips)}</div>` : ""}
          ${it.redFlagWarning ? `<div class="trap-box" style="border-color:var(--zone-red-border);">${renderFuriganaHtml(it.redFlagWarning)}</div>` : ""}
        </article>
      `;
    }).join("");

    bodyHtml = `
      <section class="block-card" style="display:flex;flex-direction:column;gap:10px;">
        <div class="toolbar-row">
          <div>
            <h2>${escapeHtml(mensetsu.meta?.title || "Simulasi Mensetsu Lanjutan N4")}</h2>
            <p class="stat-lbl">${escapeHtml(mensetsu.meta?.subtitle || "")}</p>
          </div>
          <span class="edition-pill mastery-pill">${practicedSet.size} / ${(mensetsu.questions || []).length} Terlatih</span>
        </div>
        <div class="filter-chips">
          ${mCats.map((c) => `<button type="button" class="filter-chip ${state.mensetsuCategory === c.id ? "is-active" : ""}" data-mensetsu-cat="${escapeHtml(c.id)}">${escapeHtml(c.label)}</button>`).join("")}
        </div>
        ${warnHtml}
      </section>
      ${mCards || `<section class="block-card"><p>Tidak ada pertanyaan Mensetsu yang cocok.</p></section>`}
    `;
  } else {
    const refs = allRefs.filter((r) => {
      if (state.refCategory !== "all" && r.category !== state.refCategory) return false;
      if (!q) return true;
      const blob = [
        r.title,
        r.subtitle,
        r.summary,
        ...(r.items || []).flatMap((it) => [it.jp, it.read, it.id, it.note])
      ].join(" ").toLowerCase();
      return blob.includes(q);
    });

    const catBadgeMap = {
      rambu: "🚧 Rambu & Publik",
      administrasi: "📮 Alamat, Gaji & Dokumen",
      komunikasi: "🗣️ Komunikasi & Kerja",
      survive: "📡 Internet, NHK & Survive"
    };

    const cards = refs.map((ref) => {
      const rowsHtml = (ref.items || []).map((it) => `
        <div class="example-row" style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;">
          <div style="flex:1 1 auto;min-width:0;">
            <div class="jp-main">${renderFuriganaHtml(it.jp || "")}</div>
            ${it.read ? `<div class="romaji" style="display:block;margin-top:2px;">${escapeHtml(it.read)}</div>` : ""}
            <div style="font-size:14px;font-weight:700;margin-top:4px;color:var(--color-ink);">${escapeHtml(it.id || "")}</div>
            ${it.note ? `<div style="font-size:12.5px;color:var(--color-ink-muted);margin-top:4px;">💡 ${escapeHtml(it.note)}</div>` : ""}
          </div>
          <button type="button" class="pill-btn" style="flex-shrink:0;" data-speak="${escapeHtml(it.audio || it.jp || "")}" title="Putar pelafalan">🔊</button>
        </div>
      `).join("");

      return `
        <article class="block-card" style="display:flex;flex-direction:column;gap:10px;">
          <div class="pill-row">
            <span class="edition-pill">${escapeHtml(catBadgeMap[ref.category] || "🇯🇵 Panduan Jepang")}</span>
            <span class="edition-pill">${(ref.items || []).length} poin praktis</span>
          </div>
          <h2>${escapeHtml(ref.icon || "🇯🇵")} ${escapeHtml(ref.title || "")}</h2>
          ${ref.subtitle ? `<p style="font-size:13.5px;color:var(--color-ink-muted);margin:0;">${escapeHtml(ref.subtitle)}</p>` : ""}
          <div class="trap-box">${escapeHtml(ref.summary || "")}</div>
          <div style="display:flex;flex-direction:column;gap:8px;">${rowsHtml}</div>
        </article>
      `;
    }).join("");
    bodyHtml = cards || `<section class="block-card"><p>Tidak ada panduan yang cocok dengan pencarian "${escapeHtml(state.refSearch)}".</p></section>`;
  }

  return `
    <section class="hero-card">
      <div class="pill-row">
        <span class="edition-pill">${allRefs.length} Panduan Survive + Simulasi Mensetsu N4 · Murni Referensi (Tanpa Kuis)</span>
      </div>
      <h1 class="page-title">Panduan Survive &amp; Mensetsu Lanjutan N4 (Tanpa Kuis Umum)</h1>
      <p class="page-lead">Tips &amp; trik nyata tinggal di Jepang (rambu, alamat, gaji, aisatsu, 報連相, NHK) ditambah Simulasi Wawancara Kerja (Mensetsu) Keigo Bab 49–50.</p>
      <div class="toolbar-row" style="margin-top:10px;">
        <div class="filter-chips">
          ${cats.map((c) => `<button type="button" class="filter-chip ${state.refCategory === c.id ? "is-active" : ""}" data-ref-cat="${c.id}">${escapeHtml(c.label)} (${counts[c.id]})</button>`).join("")}
        </div>
        <input type="search" id="inputRefSearch" class="search-input" style="max-width:300px;" placeholder="Cari rambu, gaji, mensetsu..." value="${escapeHtml(state.refSearch)}">
      </div>
    </section>
    ${bodyHtml}
  `;
}

function renderCheatModal() {
  const backdrop = $("cheatModalBackdrop");
  if (!backdrop) return;
  if (!state.cheatModalOpen) {
    backdrop.hidden = true;
    backdrop.innerHTML = "";
    return;
  }
  const mod = getAllModulesMap().get(state.cheatModalBab) || getAllModules()[0];
  const bab = mod?.num || BAB_RANGE.MIN;
  const lab = getLabByBab(bab);
  const babOpts = getAllModules()
    .map((m) => `<option value="${m.num}" ${m.num === bab ? "selected" : ""}>Bab ${m.num} — ${escapeHtml(m.title)}</option>`)
    .join("");

  backdrop.hidden = false;
  backdrop.innerHTML = `
    <div class="modal-card">
      <div class="modal-header">
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;flex:1;">
          <h2 id="cheatModalTitle" style="font-size:17px;">⚡ Rumus Cepat Bab ${bab}</h2>
          <select id="selectCheatBab" class="search-input" style="max-width:340px;">${babOpts}</select>
        </div>
        <button type="button" class="icon-btn" id="btnCloseCheatModal" aria-label="Tutup modal Rumus Cepat">✕</button>
      </div>
      <div class="modal-body">${renderCheatSheetTablesHtml(mod)}</div>
      <div class="toolbar-row" style="padding-top:10px;border-top:1px solid var(--color-border);">
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="pill-btn pill-btn-accent" id="btnCheatGoMateri">Buka Materi Bab ${bab}</button>
          ${lab ? `<button type="button" class="pill-btn" id="btnCheatGoLab">🧪 Buka Lab Bab ${bab}</button>` : ""}
        </div>
        <button type="button" class="pill-btn" id="btnCloseCheatModalFooter">Tutup</button>
      </div>
    </div>
  `;
}

function openCheatModal(bab) {
  state.cheatModalBab = Math.max(BAB_RANGE.MIN, Math.min(BAB_RANGE.MAX, Number(bab || state.activeBab || 26)));
  state.cheatModalOpen = true;
  renderCheatModal();
}

function closeCheatModal() {
  state.cheatModalOpen = false;
  renderCheatModal();
}

function stopFinalExamTimer() {
  if (state.finalExam?.timerId) {
    clearInterval(state.finalExam.timerId);
    state.finalExam.timerId = null;
  }
}

function clearFinalExamSession() {
  stopFinalExamTimer();
  state.finalExam = null;
}

function isFinalExamInProgress() {
  return Boolean(state.finalExam && !state.finalExam.finished);
}

function confirmLeaveFinalExam() {
  if (!isFinalExamInProgress()) return true;
  const ok = window.confirm("Tes Akhir Bab 26–50 sedang berlangsung. Yakin keluar dan menghentikan simulasi?");
  if (ok) clearFinalExamSession();
  return ok;
}

function formatExamClock(seconds) {
  const s = Math.max(0, Math.floor(Number(seconds) || 0));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(m).padStart(2, "0")}:${String(rem).padStart(2, "0")}`;
}

function finishFinalExam(reason = "Diselesaikan peserta") {
  const fe = state.finalExam;
  if (!fe) return;
  stopFinalExamTimer();
  fe.finished = true;
  fe.finishReason = reason;
  let correct = 0;
  fe.questions.forEach((q, i) => {
    if (fe.answers[i] === q.answer) correct += 1;
  });
  const prof = getActiveProfile();
  prof.finalExam = upsertBestScore(prof.finalExam, correct, fe.questions.length);
  prof.finalExam.lastBabCount = fe.selectedBabs.length;
  prof.finalExam.lastReason = reason;
  recordProfileHistory(prof, {
    kind: "final_exam",
    scope: `${fe.selectedBabs.length}_bab`,
    label: `Tes Akhir N4 (${fe.selectedBabs.length} bab · ${fe.correctionMode === "drill" ? "Drill" : "Simulasi"})`,
    correct,
    total: fe.questions.length
  });
  showQuotaBanner(persistProfileStore(window.localStorage, state.store));
  renderSidebar();
  renderWorkspace();
}

function startFinalExamTimerInterval() {
  stopFinalExamTimer();
  const fe = state.finalExam;
  if (!fe || fe.finished || fe.timerMode === "none") return;
  fe.timerId = setInterval(() => {
    if (!state.finalExam || state.finalExam.finished) {
      stopFinalExamTimer();
      return;
    }
    state.finalExam.remainingSec = Math.max(0, state.finalExam.remainingSec - 1);
    const el = $("feTimerDisplay");
    if (el) el.textContent = formatExamClock(state.finalExam.remainingSec);
    if (state.finalExam.remainingSec <= 0) {
      if (state.finalExam.timerMode === "total_60") {
        finishFinalExam("Waktu 60 menit habis");
      } else if (state.finalExam.idx + 1 < state.finalExam.questions.length) {
        state.finalExam.idx += 1;
        state.finalExam.remainingSec = state.finalExam.perQSeconds;
        renderWorkspace();
      } else {
        finishFinalExam("Waktu soal terakhir habis");
      }
    }
  }, 1000);
}

function startFinalExam() {
  const draft = state.prefs.finalSetup;
  const check = validateFinalSetup(draft);
  if (!check.valid) {
    renderWorkspace();
    return;
  }
  const norm = check.normalized;
  state.prefs.finalSetup = sanitizeFinalSetup(draft);
  showQuotaBanner(persistPrefs(window.localStorage, state.prefs));

  const poolsByBab = window.MNN_N4_BANK || {};
  const questions = buildFinalExamQuestions(norm.selectedBabs, norm.totalDesired, poolsByBab, {
    includeLegacyEdition: state.prefs.includeLegacyEdition,
    shuffleOptions: true
  });
  if (!questions.length) return;

  const initSec = norm.timerMode === "total_60" ? 3600 : norm.timerMode === "per_q" ? norm.perQSeconds : 0;
  clearFinalExamSession();
  state.finalReviewFilter = "all";
  state.finalExam = {
    selectedBabs: norm.selectedBabs,
    questions,
    idx: 0,
    answers: {},
    flagged: new Set(),
    timerMode: norm.timerMode,
    perQSeconds: norm.perQSeconds,
    remainingSec: initSec,
    timerId: null,
    correctionMode: norm.correctionMode,
    finished: false,
    finishReason: ""
  };
  startFinalExamTimerInterval();
  renderWorkspace();
}

function updateFinalSetupLiveUI() {
  const setup = state.prefs.finalSetup;
  const check = validateFinalSetup(setup);
  const countBadge = $("finalBabCountBadge");
  if (countBadge) countBadge.textContent = `${check.k} / 25 bab dipilih (maks ${check.k * FINAL_MAX_PER_BAB} soal)`;
  const maxHint = $("finalTotalMaxHint");
  if (maxHint) maxHint.textContent = `Maksimal: ${check.k} × ${FINAL_MAX_PER_BAB} = ${check.k * FINAL_MAX_PER_BAB} soal (hard cap ${FINAL_HARD_CAP})`;
  const distNote = $("finalDistNote");
  if (distNote) distNote.innerHTML = buildFinalDistributionNote(setup, check);

  const qInput = $("inputFinalQuota");
  if (qInput) {
    const qBad = (Number.isFinite(check.quota) && check.quota > FINAL_MAX_PER_BAB) || (setup.syncMode === "quota" && (!Number.isInteger(check.quota) || check.quota < 1));
    qInput.classList.toggle("is-invalid", Boolean(qBad));
  }
  const tInput = $("inputFinalTotal");
  if (tInput) {
    const tBad = !Number.isInteger(check.total) || check.total <= 0 || check.total > FINAL_HARD_CAP || (check.k > 0 && check.total > check.k * FINAL_MAX_PER_BAB);
    tInput.classList.toggle("is-invalid", Boolean(tBad));
  }
  const sInput = $("inputPerQSeconds");
  if (sInput) {
    const sRaw = Number(String(setup.perQSecondsInput ?? setup.perQSeconds).trim());
    const sBad = setup.timerMode === "per_q" && (!Number.isInteger(sRaw) || sRaw < 5 || sRaw > 300);
    sInput.classList.toggle("is-invalid", Boolean(sBad));
  }

  const warnBox = $("finalSetupWarnings");
  if (warnBox) {
    if (check.errors.length > 0) {
      warnBox.hidden = false;
      warnBox.innerHTML = `<strong>⚠️ Pengaturan belum valid — tombol Mulai dikunci:</strong><ul>${check.errors.map((err) => `<li>${escapeHtml(err)}</li>`).join("")}</ul>`;
    } else {
      warnBox.hidden = true;
      warnBox.innerHTML = "";
    }
  }

  const launchBtn = $("btnLaunchFinalExam");
  if (launchBtn) {
    launchBtn.disabled = !check.valid;
    const modeText = setup.correctionMode === "drill" ? "Langsung Koreksi" : "Simulasi Ujian";
    launchBtn.textContent = check.valid ? `Mulai Tes Akhir (${check.total} Soal · ${modeText}) →` : "Perbaiki Pengaturan untuk Memulai";
  }
}

function renderFinalExamView() {
  const setup = state.prefs.finalSetup;
  const check = validateFinalSetup(setup);
  const profile = getActiveProfile();
  const best = profile.finalExam;

  if (!state.finalExam) {
    const selectedSet = new Set(setup.selectedBabs || []);
    const babGridHtml = Array.from({ length: BAB_RANGE.TOTAL }, (_, i) => BAB_RANGE.MIN + i)
      .map((b) => {
        const pool = getBankByBab(b);
        const checked = selectedSet.has(b);
        return `
          <label class="bab-check-card ${checked ? "is-checked" : ""}" for="finalBabCheck_${b}">
            <input type="checkbox" id="finalBabCheck_${b}" data-final-bab="${b}" ${checked ? "checked" : ""}>
            <span class="bab-check-meta">
              <span class="bab-check-name">Bab ${b}</span>
              <span class="bab-pool-tag is-bank50">${pool.length} soal · Bank</span>
            </span>
          </label>
        `;
      })
      .join("");

    const timerCustomHtml = setup.timerMode === "per_q"
      ? `<div class="final-timer-custom-row">
          <label for="inputPerQSeconds" style="font-size:13px;font-weight:700;">Atur Detik per Soal (5–300 detik):</label>
          <input type="number" class="final-num-input" id="inputPerQSeconds" min="5" max="300" value="${escapeHtml(setup.perQSecondsInput ?? setup.perQSeconds)}">
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            ${[15, 20, 30, 45, 60].map((sec) => `<button type="button" class="filter-chip ${Number(setup.perQSecondsInput ?? setup.perQSeconds) === sec ? "is-active" : ""}" data-preset-sec="${sec}">${sec}d</button>`).join("")}
          </div>
        </div>`
      : "";

    const qBad = (Number.isFinite(check.quota) && check.quota > FINAL_MAX_PER_BAB) || (setup.syncMode === "quota" && (!Number.isInteger(check.quota) || check.quota < 1));
    const tBad = !Number.isInteger(check.total) || check.total <= 0 || check.total > FINAL_HARD_CAP || (check.k > 0 && check.total > check.k * FINAL_MAX_PER_BAB);
    const modeText = setup.correctionMode === "drill" ? "Langsung Koreksi" : "Simulasi Ujian";

    return `
      <section class="hero-card">
        <div class="pill-row">
          <span class="edition-pill">Simulasi Gabungan Bab 26–50</span>
          <span class="edition-pill">Maks ${FINAL_MAX_PER_BAB}/Bab · Hard Cap ${FINAL_HARD_CAP} Soal</span>
          ${best ? `<span class="edition-pill mastery-pill">Skor Terbaik: ${best.bestPct}% (${best.correct}/${best.total})</span>` : ""}
        </div>
        <h1 class="page-title">🏆 Atur &amp; Mulai Tes Akhir Gabungan Bab 26–50 (JLPT N4)</h1>
        <p class="page-lead">Setelan identik Studio N5: pilih bab bebas, tentukan kuota per bab atau total custom, pilih mode timer, serta pilih koreksi langsung (Drill) atau koreksi di akhir (Simulasi Ujian).</p>
      </section>

      <div class="final-setup-shell">
        <div class="final-setup-card">
          <section class="final-setup-section">
            <div class="final-setup-head">
              <div>
                <h2 class="final-setup-title">1. Pilih Bab yang Diujikan (Custom Bab 26–50)</h2>
                <p class="final-setup-sub">Centang bab sesuai kebutuhan atau gunakan preset cepat. Tes Akhir hanya mengambil pool Edisi 2 aktif.</p>
              </div>
              <span class="edition-pill" id="finalBabCountBadge">${check.k} / 25 bab dipilih (maks ${check.k * FINAL_MAX_PER_BAB} soal)</span>
            </div>
            <div class="final-preset-row">
              <button type="button" class="pill-btn" data-bab-preset="all">Semua Bab (26–50)</button>
              <button type="button" class="pill-btn" data-bab-preset="26-37">Bab 26–37</button>
              <button type="button" class="pill-btn" data-bab-preset="38-50">Bab 38–50</button>
              <button type="button" class="pill-btn pill-btn-warn" data-bab-preset="reset">Reset Pilihan</button>
            </div>
            <div class="final-bab-grid">${babGridHtml}</div>
          </section>

          <section class="final-setup-section">
            <div class="final-setup-head">
              <div>
                <h2 class="final-setup-title">2 &amp; 3. Kuota per Bab &amp; Total Soal Diinginkan</h2>
                <p class="final-setup-sub">Ubah kuota untuk hitung otomatis (Bab × Kuota), atau ketik total bebas untuk dibagi rata + sisa acak.</p>
              </div>
            </div>
            <div class="final-num-grid">
              <div class="final-num-field">
                <label for="inputFinalQuota">Kuota Soal per Bab (Maks ${FINAL_MAX_PER_BAB} soal/bab)</label>
                <input type="number" class="final-num-input ${qBad ? "is-invalid" : ""}" id="inputFinalQuota" min="1" max="${FINAL_MAX_PER_BAB}" value="${escapeHtml(setup.quotaInput ?? setup.quotaPerBab)}">
                <span class="final-field-hint">Mengubah angka ini otomatis mengisi Total = Jumlah Bab × Kuota.</span>
              </div>
              <div class="final-num-field">
                <label for="inputFinalTotal">Total Soal yang Diinginkan (Hard Cap ${FINAL_HARD_CAP})</label>
                <input type="number" class="final-num-input ${tBad ? "is-invalid" : ""}" id="inputFinalTotal" min="1" max="${FINAL_HARD_CAP}" value="${escapeHtml(setup.totalInput ?? setup.totalDesired)}">
                <span class="final-field-hint" id="finalTotalMaxHint">Maksimal: ${check.k} × ${FINAL_MAX_PER_BAB} = ${check.k * FINAL_MAX_PER_BAB} soal (hard cap ${FINAL_HARD_CAP})</span>
              </div>
            </div>
            <div class="final-dist-note" id="finalDistNote">${buildFinalDistributionNote(setup, check)}</div>
          </section>

          <section class="final-setup-section">
            <div class="final-setup-head">
              <div>
                <h2 class="final-setup-title">4. Pilihan Timer (Khusus Tes Akhir)</h2>
                <p class="final-setup-sub">Kuis per bab, Kotoba, Kanji, dan Referensi tetap santai tanpa timer.</p>
              </div>
            </div>
            <div class="final-choice-grid" role="radiogroup" aria-label="Pilihan timer Tes Akhir">
              <button type="button" class="final-choice-card ${setup.timerMode === "none" ? "is-selected" : ""}" data-final-timer="none">
                <span class="final-choice-title">🌿 Santai (Tanpa Timer)</span>
                <span class="final-choice-desc">Kerjakan tenang tanpa hitungan mundur waktu.</span>
              </button>
              <button type="button" class="final-choice-card ${setup.timerMode === "per_q" ? "is-selected" : ""}" data-final-timer="per_q">
                <span class="final-choice-title">⏱ Waktu Per Soal (Detik Bebas)</span>
                <span class="final-choice-desc">Atur detik/soal bebas (15, 20, 30, 45, atau 60 detik).</span>
              </button>
              <button type="button" class="final-choice-card ${setup.timerMode === "total_60" ? "is-selected" : ""}" data-final-timer="total_60">
                <span class="final-choice-title">⌛ Total 60 Menit</span>
                <span class="final-choice-desc">Simulasi 60:00 penuh untuk seluruh paket soal.</span>
              </button>
            </div>
            ${timerCustomHtml}
          </section>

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

          <div class="final-warning-box" id="finalSetupWarnings" ${check.errors.length > 0 ? "" : "hidden"}>
            ${check.errors.length > 0 ? `<strong>⚠️ Pengaturan belum valid — tombol Mulai dikunci:</strong><ul>${check.errors.map((err) => `<li>${escapeHtml(err)}</li>`).join("")}</ul>` : ""}
          </div>

          <div class="final-launch-bar">
            <span class="stat-lbl">🎲 Soal tiap bab, urutan tes akhir, dan urutan opsi A–D diacak otomatis.</span>
            <button type="button" class="pill-btn pill-btn-accent" id="btnLaunchFinalExam" ${check.valid ? "" : "disabled"}>
              ${check.valid ? `Mulai Tes Akhir (${check.total} Soal · ${modeText}) →` : "Perbaiki Pengaturan untuk Memulai"}
            </button>
          </div>
        </div>
      </div>
    `;
  }

  const fe = state.finalExam;
  if (fe.finished) {
    const correctCount = fe.questions.filter((q, i) => fe.answers[i] === q.answer).length;
    const wrongQuestions = fe.questions.filter((q, i) => fe.answers[i] !== q.answer);
    const pct = fe.questions.length ? Math.round((correctCount / fe.questions.length) * 100) : 0;
    const filter = state.finalReviewFilter || "all";
    const items = fe.questions
      .map((q, i) => ({ q, i, ok: fe.answers[i] === q.answer }))
      .filter((x) => (filter === "wrong" ? !x.ok : filter === "correct" ? x.ok : true));

    const reviewHtml = items
      .map(({ q, i, ok }) => {
        const picked = fe.answers[i];
        return `
          <article class="final-review-item ${ok ? "is-correct" : "is-wrong"}">
            <div class="toolbar-row">
              <strong>No. ${i + 1} · ${escapeHtml(examBadgeLabel(q))}</strong>
              <span class="edition-pill">${ok ? "✅ Benar" : picked === undefined ? "⚪ Tidak dijawab" : "❌ Salah"}</span>
            </div>
            <div class="jp-main" style="font-size:16px;">${renderFuriganaHtml(q.prompt || "")}</div>
            <div class="stat-lbl">Jawaban Anda: ${picked !== undefined ? renderFuriganaHtml(q.options?.[picked]?.jp || "-") : "—"} ${!ok ? `· Kunci: <strong>${renderFuriganaHtml(q.options?.[q.answer]?.jp || "")}</strong>` : ""}</div>
            ${renderQuestionExplainBox(q, picked)}
          </article>
        `;
      })
      .join("");

    return `
      <section class="block-card" style="display:flex;flex-direction:column;gap:12px;">
        <div class="pill-row">
          <span class="edition-pill">${escapeHtml(fe.finishReason || "Selesai")}</span>
          <span class="edition-pill">${fe.selectedBabs.length} Bab · ${fe.correctionMode === "drill" ? "Drill" : "Simulasi Ujian"}</span>
        </div>
        <h2>Hasil Tes Akhir N4: ${pct}% (${correctCount} / ${fe.questions.length} benar)</h2>
        <p class="page-lead">${pct >= 80 ? "Lulus ambang N4 (≥80%)! Skor terbaik tersimpan di profil aktif." : "Tinjau pembahasan tiap soal di bawah atau ulangi khusus soal yang salah."}</p>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          ${wrongQuestions.length ? `<button type="button" class="pill-btn pill-btn-warn" id="btnFeRetryWrong">Ulangi ${wrongQuestions.length} Soal Salah Saja</button>` : ""}
          <button type="button" class="pill-btn pill-btn-accent" id="btnFeBackToSetup">⚙️ Atur Ulang Tes Akhir</button>
          <button type="button" class="pill-btn" id="btnFeRerunSame">🎲 Acak Paket Baru (Setelan Sama)</button>
          <button type="button" class="pill-btn" data-open-view="overview">← Kembali ke Peta Bab</button>
        </div>
      </section>
      <section class="block-card" style="display:flex;flex-direction:column;gap:10px;">
        <div class="toolbar-row">
          <h3 style="margin:0;">Pembahasan Lengkap (${fe.questions.length} Soal)</h3>
          <div class="filter-chips">
            <button type="button" class="filter-chip ${filter === "all" ? "is-active" : ""}" data-fe-rev-filter="all">Semua (${fe.questions.length})</button>
            <button type="button" class="filter-chip ${filter === "wrong" ? "is-active" : ""}" data-fe-rev-filter="wrong">Salah (${wrongQuestions.length})</button>
            <button type="button" class="filter-chip ${filter === "correct" ? "is-active" : ""}" data-fe-rev-filter="correct">Benar (${correctCount})</button>
          </div>
        </div>
        ${reviewHtml || `<p class="stat-lbl">Tidak ada soal pada filter ini.</p>`}
      </section>
    `;
  }

  const q = fe.questions[fe.idx];
  const picked = fe.answers[fe.idx];
  const answered = picked !== undefined;
  const showFeedback = fe.correctionMode === "drill" && answered;
  const flagged = fe.flagged.has(fe.idx);
  const progressPct = fe.questions.length ? Math.round(((fe.idx + 1) / fe.questions.length) * 100) : 0;

  const dotsHtml = fe.questions
    .map((_, idx) => {
      const cls = [
        "exam-dot-btn",
        idx === fe.idx ? "is-current" : "",
        fe.answers[idx] !== undefined ? "is-answered" : "",
        fe.flagged.has(idx) ? "is-flagged" : ""
      ]
        .filter(Boolean)
        .join(" ");
      return `<button type="button" class="${cls}" data-fe-jump="${idx}">${idx + 1}</button>`;
    })
    .join("");

  return `
    <section class="block-card" style="display:flex;flex-direction:column;gap:12px;">
      <div class="toolbar-row">
        <div class="pill-row" style="margin:0;">
          <span class="edition-pill">Soal ${fe.idx + 1} / ${fe.questions.length}</span>
          <span class="edition-pill">${escapeHtml(examBadgeLabel(q))}</span>
          ${fe.timerMode !== "none" ? `<span class="edition-pill exam-timer-pill" id="feTimerDisplay">⏱ ${formatExamClock(fe.remainingSec)}</span>` : ""}
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          ${q.bab ? `<button type="button" class="pill-btn" data-open-cheat="${q.bab}">⚡ Intip Rumus Bab ${q.bab}</button>` : ""}
          <button type="button" class="pill-btn ${flagged ? "pill-btn-warn" : ""}" id="btnFeToggleFlag">${flagged ? "⚑ Ditandai" : "⚐ Tandai"}</button>
          <button type="button" class="pill-btn pill-btn-warn" id="btnFeQuit">✕ Keluar Tes</button>
        </div>
      </div>

      <div class="progress-track"><div class="progress-fill" style="width:${progressPct}%"></div></div>

      <div class="jp-main" style="font-size:21px;">${renderFuriganaHtml(q.prompt || "")}</div>
      ${q.promptRomaji ? `<div class="romaji">${escapeHtml(q.promptRomaji)}</div>` : ""}
      <div class="quiz-opt-list">
        ${(q.options || [])
          .map((opt, idx) => {
            let cls = "quiz-opt-btn";
            if (showFeedback) {
              if (idx === q.answer) cls += " is-correct";
              else if (idx === picked) cls += " is-wrong";
            } else if (idx === picked) {
              cls += " is-correct";
            }
            const dis = showFeedback ? "disabled" : "";
            return `
              <button type="button" class="${cls}" data-fe-opt="${idx}" ${dis}>
                <div>
                  <div style="font-family:var(--font-jp);font-size:16.5px;font-weight:600;">${String.fromCharCode(65 + idx)}. ${renderFuriganaHtml(opt.jp || "")}</div>
                  ${opt.romaji ? `<div class="romaji">${escapeHtml(opt.romaji)}</div>` : ""}
                </div>
                ${showFeedback && idx === q.answer ? "<span>✅</span>" : showFeedback && idx === picked ? "<span>❌</span>" : !showFeedback && idx === picked ? "<span>●</span>" : ""}
              </button>
            `;
          })
          .join("")}
      </div>
      ${showFeedback ? renderQuestionExplainBox(q, picked) : ""}

      <div class="toolbar-row">
        <button type="button" class="pill-btn" id="btnFePrev" ${fe.idx === 0 || fe.timerMode === "per_q" ? "disabled" : ""}>← Sebelumnya</button>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          ${
            fe.idx + 1 < fe.questions.length
              ? `<button type="button" class="pill-btn pill-btn-accent" id="btnFeNext">Soal Berikutnya →</button>`
              : ""
          }
          <button type="button" class="pill-btn pill-btn-warn" id="btnFeFinish">✓ Kumpulkan &amp; Koreksi (${Object.keys(fe.answers).length}/${fe.questions.length})</button>
        </div>
      </div>
      <div class="exam-nav-dots" aria-label="Navigasi nomor soal">${dotsHtml}</div>
    </section>
  `;
}

function renderProfileModal() {
  const backdrop = $("profileModalBackdrop");
  if (!backdrop) return;
  if (!state.profileModalOpen) {
    backdrop.hidden = true;
    backdrop.innerHTML = "";
    return;
  }
  const store = state.store;
  const activeId = store.activeId;
  const profList = Object.values(store.profiles || {});
  const canDelete = profList.length > 1;
  const activeProf = getActiveProfile();
  const allMods = getAllModules();
  const masteredBabs = allMods.filter((m) => isChapterMastered(activeProf.chapters || {}, m.num)).length;
  const kStats = activeProf.kotoba || {};
  const kotobaBabsDone = allMods.filter((m) => (kStats.chapterScores?.[`bab_${m.num}`]?.bestPct || 0) >= 80).length;
  const totalKotobaCount = getAllKotobaRaw().length;
  const kanjiBest = activeProf.kanji?.all?.bestPct != null ? `${activeProf.kanji.all.bestPct}%` : "0%";
  const totalKanjiDeck = (window.MNN_N4_KANJI || []).length;
  const finalBest = activeProf.finalExam?.bestPct != null ? `${activeProf.finalExam.bestPct}%` : "-";
  const wrongTotal = Object.values(activeProf.wrongBank || {}).reduce((acc, arr) => acc + (Array.isArray(arr) ? arr.length : 0), 0);

  const voices = "speechSynthesis" in window ? window.speechSynthesis.getVoices?.() || [] : [];
  const jpVoices = filterJapaneseVoices(voices);
  const voiceRouterDesc = describeVoiceRouterStatus(voices, {
    baseRate: state.kaiwaRate,
    swapGender: state.kaiwaSwapGender,
    manualMaleURI: state.kaiwaMaleURI,
    manualFemaleURI: state.kaiwaFemaleURI
  });
  const buildVoiceOpts = (sel) =>
    `<option value=""${!sel ? " selected" : ""}>Otomatis (3-Layer Router)</option>` +
    jpVoices.map((v) => {
      const key = voiceKeyOf(v);
      return `<option value="${escapeHtml(key)}"${sel === key ? " selected" : ""}>${escapeHtml(v.name || key)}${v.lang ? ` (${escapeHtml(v.lang)})` : ""}</option>`;
    }).join("");

  const rowsHtml = profList
    .map((p) => {
      const isActive = p.id === activeId;
      const done = Object.keys(p.chapters || {}).filter((k) => (p.chapters[k]?.bestPct || 0) >= 80).length;
      const kCount = p.kotoba?.masteredIds?.length || 0;
      return `
        <div class="profile-row ${isActive ? "is-active" : ""}">
          <div>
            <strong>${escapeHtml(p.name)}</strong> ${isActive ? `<span class="edition-pill">Aktif</span>` : ""}
            <div class="stat-lbl">${done}/25 bab tuntas · ${kCount} kotoba hafal · Mode ${p.userMode === "perbaikan" ? "Perbaikan" : "Teman"}</div>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            ${!isActive ? `<button type="button" class="pill-btn pill-btn-accent" data-switch-profile="${escapeHtml(p.id)}">Pakai</button>` : ""}
            ${canDelete && !isActive ? `<button type="button" class="pill-btn" data-delete-profile="${escapeHtml(p.id)}">Hapus</button>` : ""}
          </div>
        </div>
      `;
    })
    .join("");

  backdrop.hidden = false;
  backdrop.innerHTML = `
    <div class="modal-card">
      <div class="modal-header">
        <h2 id="profileModalTitle" style="font-size:17px;">👤 Profil N4, Audio, Emot &amp; Backup JSON (v1)</h2>
        <button type="button" class="icon-btn" id="btnCloseProfileModal" aria-label="Tutup modal Profil">✕</button>
      </div>
      <div class="modal-body" style="display:flex;flex-direction:column;gap:14px;">
        ${state.profileModalError ? `<div class="trap-box" id="profileModalError" role="alert">❌ ${escapeHtml(state.profileModalError)}</div>` : ""}
        ${state.profileModalSuccess ? `<div class="trap-box" id="profileModalSuccess">✅ ${escapeHtml(state.profileModalSuccess)}</div>` : ""}

        <section class="profile-section">
          <h3>1. Ringkasan Skor Tersimpan (${escapeHtml(activeProf.name)})</h3>
          <div class="stat-mini-grid">
            <div class="stat-mini-box">
              <span class="stat-mini-val">${masteredBabs}/25</span>
              <span class="stat-mini-lbl">Bab Tuntas (≥80%)</span>
            </div>
            <div class="stat-mini-box">
              <span class="stat-mini-val">${kotobaBabsDone}/25</span>
              <span class="stat-mini-lbl">Kotoba (${(kStats.masteredIds || []).length}/${totalKotobaCount} · 🔥${kStats.bestStreak || 0})</span>
            </div>
            <div class="stat-mini-box">
              <span class="stat-mini-val">${escapeHtml(kanjiBest)}</span>
              <span class="stat-mini-lbl">Kuis Kanji N4 (${totalKanjiDeck} huruf)</span>
            </div>
            <div class="stat-mini-box">
              <span class="stat-mini-val">${escapeHtml(finalBest)}</span>
              <span class="stat-mini-lbl">Tes Akhir · ${wrongTotal} Soal Salah</span>
            </div>
          </div>
          <div class="stat-lbl">Semua data tersimpan terisolasi di key lokal <code>mnn_n4_*</code> (aman tidak tercampur N5).</div>
        </section>

        <section class="profile-section">
          <h3>2. Kelola, Ganti, &amp; Tambah Profil Lokal</h3>
          ${rowsHtml}
          <div class="toolbar-row">
            <input type="text" id="inputRenameProfile" class="search-input" maxlength="32" value="${escapeHtml(activeProf.name)}" placeholder="Ubah nama profil aktif...">
            <button type="button" class="pill-btn" id="btnRenameProfile">✏️ Ubah Nama</button>
          </div>
          <div class="toolbar-row">
            <input type="text" id="inputNewProfileName" class="search-input" maxlength="32" placeholder="Nama profil baru (mis. Ujian Juli)">
            <select id="selectNewProfileMode" class="search-input" style="flex:0 0 auto;min-width:140px;">
              <option value="teman">Mode Teman</option>
              <option value="perbaikan">Mode Perbaikan</option>
            </select>
            <button type="button" class="pill-btn pill-btn-accent" id="btnCreateProfile">+ Tambah Profil</button>
          </div>
        </section>

        <section class="profile-section">
          <h3>3. Pengaturan Audio Jepang (🔊), Intro CD, Emot Visual, &amp; Bacaan</h3>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            ${[0.75, 1.0, 1.15].map((r) => `<button type="button" class="pill-btn ${Number(state.kaiwaRate) === r ? "pill-btn-accent" : ""}" data-prof-rate="${r}">${r === 0.75 ? "🐢 0.75× Lambat" : r === 1.0 ? "🐇 1.0× Normal" : "⚡ 1.15× Cepat"}</button>`).join("")}
            <button type="button" class="pill-btn ${state.kaiwaSwapGender ? "pill-btn-warn" : ""}" id="btnProfSwapVoice">${state.kaiwaSwapGender ? "⇄ Suara Ditukar (Aktif)" : "⇄ Tukar Pria ↔ Wanita"}</button>
            <button type="button" class="pill-btn" id="btnProfTestMale1">👨🔊 Tes Pria #1</button>
            <button type="button" class="pill-btn" id="btnProfTestMale2">👨🔊 Tes Pria #2</button>
            <button type="button" class="pill-btn" id="btnProfTestFemale">👩🔊 Tes Wanita</button>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
            <button type="button" class="pill-btn ${state.prefs.kaiwaWithIntro !== false ? "pill-btn-accent" : ""}" id="btnProfToggleIntro">🎙️ Intro CD: ${state.prefs.kaiwaWithIntro !== false ? "ON" : "OFF"}</button>
            <button type="button" class="pill-btn" id="btnProfCycleAid">📖 ${escapeHtml(READING_AID_LABELS[state.prefs.readingAid] || "Furigana")}</button>
            <span class="stat-lbl" style="margin-left:4px;">Emot Kotoba:</span>
            ${KOTOBA_EMOJI_SIZES.map((s) => `<button type="button" class="filter-chip ${getKotobaEmojiSize() === s ? "is-active" : ""}" data-prof-emoji="${s}">${s === "large" ? "😀 Gede" : s === "normal" ? "🙂 Normal" : "🚫 OFF"}</button>`).join("")}
          </div>
          <div class="voice-select-grid">
            <label class="voice-select-field">
              <span>Pilih Suara Pria (Opsional)</span>
              <select id="selProfVoiceMale" class="search-input">${buildVoiceOpts(state.kaiwaMaleURI)}</select>
            </label>
            <label class="voice-select-field">
              <span>Pilih Suara Wanita (Opsional)</span>
              <select id="selProfVoiceFemale" class="search-input">${buildVoiceOpts(state.kaiwaFemaleURI)}</select>
            </label>
          </div>
          <div class="stat-lbl">${escapeHtml(voiceRouterDesc)}</div>
        </section>

        <section class="profile-section">
          <h3>4. Backup &amp; Pulihkan (JSON v1 Tervalidasi)</h3>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
            <button type="button" class="pill-btn pill-btn-accent" id="btnExportProfileJson">⬇ Unduh Backup JSON</button>
            <label class="pill-btn" style="cursor:pointer;">
              ⬆ Impor Backup JSON
              <input type="file" id="inputImportProfileJson" accept=".json,application/json" style="display:none;">
            </label>
            <button type="button" class="pill-btn ${state.profileResetArmed ? "pill-btn-warn" : ""}" id="btnResetActiveProgress">
              ${state.profileResetArmed ? "⚠️ Klik Sekali Lagi: Konfirmasi Reset 0%" : "🗑 Reset Progres Profil Ini"}
            </button>
          </div>
        </section>
      </div>
      <div class="toolbar-row" style="padding-top:10px;border-top:1px solid var(--color-border);">
        <span class="stat-lbl">Schema v1 tervalidasi sebelum diterapkan.</span>
        <button type="button" class="pill-btn" id="btnCloseProfileModalFooter">Tutup</button>
      </div>
    </div>
  `;
}

function openProfileModal() {
  state.profileModalError = "";
  state.profileModalSuccess = "";
  state.profileResetArmed = false;
  state.profileModalOpen = true;
  renderProfileModal();
}

function closeProfileModal() {
  state.profileModalOpen = false;
  state.profileResetArmed = false;
  renderProfileModal();
}

function renderWorkspace() {
  syncRoute();
  const ws = $("workspace");
  updateCheatButtonLabel();
  updateProfileButtonLabel();
  if (!ws) return;
  if (state.view === "overview") ws.innerHTML = renderOverview();
  else if (state.view === "fondasi") ws.innerHTML = renderFondasiView();
  else if (state.view === "stats") ws.innerHTML = renderStatsView();
  else if (state.view === "chapter") ws.innerHTML = renderChapterView();
  else if (state.view === "lab") ws.innerHTML = renderLabGlobalView();
  else if (state.view === "kanji") ws.innerHTML = renderKanjiView();
  else if (state.view === "refs") ws.innerHTML = renderRefsView();
  else if (state.view === "final_exam") ws.innerHTML = renderFinalExamView();
  if (state.view === "kanji" && state.kanjiViewMode === "write" && state.kanjiWriteSession && !state.kanjiWriteSession.finished) {
    mountActiveKanjiWriter(false);
  }
}

function openView(view, bab = null, tab = null, opts = {}) {
  if (!confirmLeaveFinalExam()) return;
  stopSpeech();
  const nextBab = bab === null ? null : clampRouteBab(bab);
  // Saat Back/Forward ke bab yang sama, jangan hapus sesi kuis/flashcard yang
  // sedang berjalan.
  const sameChapter = nextBab !== null && state.view === "chapter" && state.activeBab === nextBab;
  state.view = view;
  if (nextBab !== null) {
    state.activeBab = nextBab;
    if (!(opts.fromHistory && sameChapter)) {
      state.quiz = null;
      state.flashSession = null;
      state.kquizSession = null;
      state.kaiwaQuizSession = null;
      state.kotobaShowLegacy = false;
      state.kotobaSearch = "";
      state.kotobaGridPage = 0;
      state.kotobaFlippedMap = {};
      state.kotobaShuffledOrder = null;
      state.kotobaTableRevealed = {};
      state.dokkaiSession = null;
    }
  }
  if (tab !== null) state.chapterTab = tab;
  $("sidebar")?.classList.remove("is-open");
  $("btnToggleSidebar")?.setAttribute("aria-expanded", "false");
  renderSidebar();
  renderWorkspace();
}

function bindEvents() {
  $("brandHome")?.addEventListener("click", () => openView("overview"));
  $("btnToggleSidebar")?.addEventListener("click", () => {
    const sidebar = $("sidebar");
    const open = sidebar?.classList.toggle("is-open");
    $("btnToggleSidebar")?.setAttribute("aria-expanded", String(Boolean(open)));
  });

  $("btnOpenCheatModal")?.addEventListener("click", () => openCheatModal(state.activeBab));
  $("btnOpenProfileModal")?.addEventListener("click", openProfileModal);

  $("btnToggleTheme")?.addEventListener("click", () => {
    const next = state.theme === "dark" ? "light" : "dark";
    applyTheme(next);
    showQuotaBanner(persistTheme(window.localStorage, next));
  });

  $("btnCycleReadingAid")?.addEventListener("click", () => {
    const idx = READING_AID_MODES.indexOf(state.prefs.readingAid);
    const next = READING_AID_MODES[(idx + 1) % READING_AID_MODES.length];
    state.prefs.readingAid = next;
    applyReadingAid(next);
    showQuotaBanner(persistPrefs(window.localStorage, state.prefs));
  });

  $("btnToggleLegacyEdition")?.addEventListener("click", () => {
    state.prefs.includeLegacyEdition = !state.prefs.includeLegacyEdition;
    applyLegacyEditionToggle(state.prefs.includeLegacyEdition);
    showQuotaBanner(persistPrefs(window.localStorage, state.prefs));
    renderSidebar();
    renderWorkspace();
  });

  $("btnSwitchMobile")?.addEventListener("click", () => {
    if (!confirmLeaveFinalExam()) return;
    stopSpeech();
    try {
      window.localStorage.setItem("mnn_n4_ui_mode", "mobile");
    } catch {
      // ignore
    }
    try {
      navigator.serviceWorker?.getRegistration?.()?.then((reg) => reg?.update()).catch(() => {});
    } catch {
      // ignore
    }
    window.location.replace("./mobile/?mode=mobile");
  });

  $("sidebar")?.addEventListener("click", (e) => {
    if (e.target.closest("#linkGoN5")) {
      if (!confirmLeaveFinalExam()) e.preventDefault();
      return;
    }
    if (e.target.closest("#btnN3N2ComingSoon")) {
      state.n3n2Notice = !state.n3n2Notice;
      renderSidebar();
      return;
    }
    const filterBtn = e.target.closest("[data-ch-filter]");
    if (filterBtn) {
      state.chapterFilter = filterBtn.getAttribute("data-ch-filter");
      renderSidebar();
      if (state.view === "overview") renderWorkspace();
      return;
    }
    const sortBtn = e.target.closest("[data-ch-sort]");
    if (sortBtn) {
      state.chapterSort = sortBtn.getAttribute("data-ch-sort");
      renderSidebar();
      if (state.view === "overview") renderWorkspace();
      return;
    }
    const btn = e.target.closest("[data-nav], [data-bab], [data-profile-open]");
    if (!btn) return;
    if (btn.hasAttribute("data-profile-open")) {
      openProfileModal();
      return;
    }
    const nav = btn.getAttribute("data-nav");
    if (nav) {
      openView(nav);
      return;
    }
    const bab = Number(btn.getAttribute("data-bab"));
    if (bab >= BAB_RANGE.MIN && bab <= BAB_RANGE.MAX) {
      openView("chapter", bab);
    }
  });

  $("workspace")?.addEventListener("click", (e) => {
    const speakBtn = e.target.closest("[data-speak]");
    if (speakBtn) {
      speakJapanese(speakBtn.getAttribute("data-speak"));
      return;
    }
    const filterBtn = e.target.closest("[data-ch-filter]");
    if (filterBtn) {
      state.chapterFilter = filterBtn.getAttribute("data-ch-filter");
      renderSidebar();
      renderWorkspace();
      return;
    }
    const openCheatBtn = e.target.closest("[data-open-cheat]");
    if (openCheatBtn) {
      openCheatModal(Number(openCheatBtn.getAttribute("data-open-cheat")));
      return;
    }
    const openLabBabBtn = e.target.closest("[data-open-bab-lab]");
    if (openLabBabBtn) {
      openView("chapter", Number(openLabBabBtn.getAttribute("data-open-bab-lab")), "lab");
      return;
    }
    const openQuizBabBtn = e.target.closest("[data-open-bab-quiz]");
    if (openQuizBabBtn) {
      openView("chapter", Number(openQuizBabBtn.getAttribute("data-open-bab-quiz")), "quiz");
      return;
    }
    const openBabBtn = e.target.closest("[data-open-bab]");
    if (openBabBtn && !openBabBtn.disabled) {
      openView("chapter", Number(openBabBtn.getAttribute("data-open-bab")));
      return;
    }
    const openViewBtn = e.target.closest("[data-open-view]");
    if (openViewBtn) {
      openView(openViewBtn.getAttribute("data-open-view"));
      return;
    }
    const openRefsCatBtn = e.target.closest("[data-open-refs-cat]");
    if (openRefsCatBtn) {
      state.refCategory = openRefsCatBtn.getAttribute("data-open-refs-cat") || "all";
      openView("refs");
      return;
    }
    const refCatBtn = e.target.closest("[data-ref-cat]");
    if (refCatBtn) {
      state.refCategory = refCatBtn.getAttribute("data-ref-cat") || "all";
      renderWorkspace();
      return;
    }
    const kmuteBtn = e.target.closest("[data-kmute]");
    if (kmuteBtn) {
      state.kaiwaMuteGender = kmuteBtn.getAttribute("data-kmute") || "off";
      renderWorkspace();
      return;
    }
    const kstyleBtn = e.target.closest("[data-kstyle]");
    if (kstyleBtn) {
      stopSpeech();
      const val = kstyleBtn.getAttribute("data-kstyle");
      state.kaiwaStyle = val === "casual" || val === "situasi" ? val : "formal";
      state.kaiwaQuizSession = null;
      renderWorkspace();
      return;
    }
    const ksitBtn = e.target.closest("[data-ksituasi]");
    if (ksitBtn) {
      stopSpeech();
      state.kaiwaSituasiIdx = Math.max(0, Number(ksitBtn.getAttribute("data-ksituasi")) || 0);
      state.kaiwaQuizSession = null;
      renderWorkspace();
      return;
    }
    const kqOptBtn = e.target.closest("[data-kaiwa-quiz-opt]");
    if (kqOptBtn && state.kaiwaQuizSession && !state.kaiwaQuizSession.finished) {
      const kqs = state.kaiwaQuizSession;
      if (kqs.answers[kqs.idx] === undefined) {
        kqs.answers[kqs.idx] = Number(kqOptBtn.getAttribute("data-kaiwa-quiz-opt"));
        renderWorkspace();
      }
      return;
    }
    const mensCatBtn = e.target.closest("[data-mensetsu-cat]");
    if (mensCatBtn) {
      state.mensetsuCategory = mensCatBtn.getAttribute("data-mensetsu-cat") || "all";
      renderWorkspace();
      return;
    }
    const mensDoneBtn = e.target.closest("[data-mensetsu-done]");
    if (mensDoneBtn) {
      const mid = mensDoneBtn.getAttribute("data-mensetsu-done");
      const prof = getActiveProfile();
      prof.mensetsu = prof.mensetsu || { practicedIds: [] };
      const set = new Set(prof.mensetsu.practicedIds || []);
      if (set.has(mid)) set.delete(mid);
      else set.add(mid);
      prof.mensetsu.practicedIds = [...set];
      showQuotaBanner(persistProfileStore(window.localStorage, state.store));
      renderWorkspace();
      return;
    }
    const kpoolBtn = e.target.closest("[data-kpool-filter]");
    if (kpoolBtn) {
      state.kotobaPoolFilter = sanitizeKotobaPoolFilter(kpoolBtn.getAttribute("data-kpool-filter"));
      state.kotobaGridPage = 0;
      state.kotobaFlippedMap = {};
      state.flashSession = null;
      renderWorkspace();
      return;
    }
    const kromBtn = e.target.closest("[data-kromaji]");
    if (kromBtn) {
      const m = kromBtn.getAttribute("data-kromaji");
      state.kotobaRomajiMode = m === "off" || m === "back" ? m : "on";
      renderWorkspace();
      return;
    }
    const kbatchBtn = e.target.closest("[data-kbatch]");
    if (kbatchBtn) {
      const b = kbatchBtn.getAttribute("data-kbatch");
      state.kotobaBatchSize = ["5", "10", "15", "all"].includes(b) ? b : "10";
      state.kotobaGridPage = 0;
      state.kotobaFlippedMap = {};
      renderWorkspace();
      return;
    }
    const kdirBtn = e.target.closest("[data-kflip-dir]");
    if (kdirBtn) {
      state.kotobaFlipDir = kdirBtn.getAttribute("data-kflip-dir") === "id2jp" ? "id2jp" : "jp2id";
      state.kotobaFlippedMap = {};
      renderWorkspace();
      return;
    }
    const kcardFlip = e.target.closest("[data-kcard-flip]");
    if (kcardFlip) {
      const wid = kcardFlip.getAttribute("data-kcard-flip");
      state.kotobaFlippedMap[wid] = !state.kotobaFlippedMap[wid];
      if (state.kotobaAutoAudio && state.kotobaFlippedMap[wid]) {
        const found = getKotobaRawByBab(state.activeBab).find((w) => w.id === wid);
        if (found) speakJapanese(found.kanji || found.kana);
      }
      renderWorkspace();
      return;
    }
    const ktableRow = e.target.closest("[data-ktable-reveal]");
    if (ktableRow && state.kotobaTableHideMeaning && !e.target.closest("button, a, input, select")) {
      const wid = ktableRow.getAttribute("data-ktable-reveal");
      state.kotobaTableRevealed[wid] = !state.kotobaTableRevealed[wid];
      renderWorkspace();
      return;
    }
    const kmToggle = e.target.closest("[data-km-toggle]");
    if (kmToggle) {
      const wid = kmToggle.getAttribute("data-km-toggle");
      const prof = getActiveProfile();
      prof.kotoba = prof.kotoba || { masteredIds: [], reviewIds: [], chapterScores: {}, totalPlayed: 0, bestStreak: 0 };
      const mSet = new Set(prof.kotoba.masteredIds || []);
      const rSet = new Set(prof.kotoba.reviewIds || []);
      if (mSet.has(wid)) {
        mSet.delete(wid);
      } else {
        mSet.add(wid);
        rSet.delete(wid);
      }
      prof.kotoba.masteredIds = [...mSet];
      prof.kotoba.reviewIds = [...rSet];
      showQuotaBanner(persistProfileStore(window.localStorage, state.store));
      renderWorkspace();
      return;
    }
    const krToggle = e.target.closest("[data-kr-toggle]");
    if (krToggle) {
      const wid = krToggle.getAttribute("data-kr-toggle");
      const prof = getActiveProfile();
      prof.kotoba = prof.kotoba || { masteredIds: [], reviewIds: [], chapterScores: {}, totalPlayed: 0, bestStreak: 0 };
      const rSet = new Set(prof.kotoba.reviewIds || []);
      if (rSet.has(wid)) rSet.delete(wid);
      else rSet.add(wid);
      prof.kotoba.reviewIds = [...rSet];
      showQuotaBanner(persistProfileStore(window.localStorage, state.store));
      renderWorkspace();
      return;
    }
    const writeWordBtn = e.target.closest("[data-write-word-chars]");
    if (writeWordBtn) {
      const chars = extractKanjiChars(writeWordBtn.getAttribute("data-write-word-chars") || "");
      const babNum = Number(writeWordBtn.getAttribute("data-write-bab")) || state.activeBab;
      if (chars.length > 0) {
        const allK = [...(window.MNN_N4_KANJI || []), ...getKanjiWritePool("kotoba", [babNum])];
        const items = chars.map((ch) => allK.find((k) => k.kanji === ch) || { id: `direct_${ch}`, kanji: ch, bab: babNum, arti: "Latihan Kanji", on: "", kun: "" });
        state.kanjiViewMode = "write";
        state.kanjiWriteSelected = chars;
        if (!state.kanjiWriteBabs.includes(babNum)) state.kanjiWriteBabs = [babNum];
        state.kanjiWriteStatus = "";
        state.kanjiWriteSession = {
          baseItems: items,
          deck: buildLoopedDeck(items, 1),
          idx: 0,
          round: 1,
          loopTarget: 1,
          practiceMode: state.kanjiWritePracticeMode,
          mistakes: 0,
          charCompleted: false,
          passedCount: 0,
          finished: false
        };
        openView("kanji");
      }
      return;
    }
    const labViewBtn = e.target.closest("[data-lab-view-mode]");
    if (labViewBtn) {
      state.labViewMode = labViewBtn.getAttribute("data-lab-view-mode") === "drill" ? "drill" : "explore";
      renderWorkspace();
      return;
    }
    const labDrillTog = e.target.closest("[data-lab-drill-toggle]");
    if (labDrillTog) {
      const lid = labDrillTog.getAttribute("data-lab-drill-toggle");
      const set = new Set(state.labDrillLabs || []);
      if (set.has(lid)) set.delete(lid);
      else set.add(lid);
      state.labDrillLabs = [...set];
      state.labDrillSession = null;
      renderWorkspace();
      return;
    }
    const labLoopBtn = e.target.closest("[data-lab-drill-loop]");
    if (labLoopBtn) {
      state.labDrillLoop = sanitizeLoopTarget(labLoopBtn.getAttribute("data-lab-drill-loop"));
      renderWorkspace();
      return;
    }
    const labClueBtn = e.target.closest("[data-lab-drill-clue]");
    if (labClueBtn) {
      state.labDrillHideClue = labClueBtn.getAttribute("data-lab-drill-clue") === "1";
      renderWorkspace();
      return;
    }
    const labDrillOpt = e.target.closest("[data-lab-drill-opt]");
    if (labDrillOpt && state.labDrillSession && !state.labDrillSession.finished) {
      const ses = state.labDrillSession;
      if (ses.picked === undefined) {
        ses.picked = Number(labDrillOpt.getAttribute("data-lab-drill-opt"));
        const isOk = ses.picked === ses.currentQ.answer;
        if (isOk) {
          ses.correctCount = (ses.correctCount || 0) + 1;
        } else if (!ses.hideClue) {
          queueRequeueItem(ses.deck, ses.idx, ses.deck[ses.idx], 2);
        }
        renderWorkspace();
      }
      return;
    }
    const kvModeBtn = e.target.closest("[data-kanji-view-mode]");
    if (kvModeBtn) {
      const m = kvModeBtn.getAttribute("data-kanji-view-mode");
      state.kanjiViewMode = m === "write" || m === "drill" ? m : "deck";
      if (state.kanjiViewMode === "write") {
        state.kanjiWriteStatus = "";
        ensureKanjiWriterAssets({ basePath: "." })
          .then(() => {
            if (state.view === "kanji" && state.kanjiViewMode === "write" && !state.kanjiWriteSession) {
              renderWorkspace();
            }
          })
          .catch((err) => {
            state.kanjiWriteStatus = `Gagal memuat aset tulis offline: ${err?.message || "Cek koneksi/refresh"}`;
            if (state.view === "kanji" && state.kanjiViewMode === "write") renderWorkspace();
          });
      }
      renderWorkspace();
      return;
    }
    const kwDsBtn = e.target.closest("[data-kw-dataset]");
    if (kwDsBtn) {
      state.kanjiWriteDataset = kwDsBtn.getAttribute("data-kw-dataset") === "kotoba" ? "kotoba" : "dek";
      state.kanjiWriteSelected = [];
      state.kanjiWriteSession = null;
      state.kanjiWriteStatus = "";
      ensureKanjiWriterAssets({ basePath: "." })
        .then(() => {
          if (state.view === "kanji" && state.kanjiViewMode === "write") renderWorkspace();
        })
        .catch((err) => {
          state.kanjiWriteStatus = `Gagal memuat aset tulis: ${err?.message || "Unknown"}`;
          if (state.view === "kanji" && state.kanjiViewMode === "write") renderWorkspace();
        });
      renderWorkspace();
      return;
    }
    const kwPreset = e.target.closest("[data-kw-bab-preset]");
    if (kwPreset) {
      const p = kwPreset.getAttribute("data-kw-bab-preset");
      if (p === "all") state.kanjiWriteBabs = Array.from({ length: BAB_RANGE.TOTAL }, (_, i) => BAB_RANGE.MIN + i);
      else {
        const [a, b] = p.split("-").map(Number);
        state.kanjiWriteBabs = Array.from({ length: b - a + 1 }, (_, i) => a + i);
      }
      state.kanjiWriteSelected = [];
      renderWorkspace();
      return;
    }
    const kwBabBtn = e.target.closest("[data-kw-bab]");
    if (kwBabBtn) {
      const b = Number(kwBabBtn.getAttribute("data-kw-bab"));
      const set = new Set(state.kanjiWriteBabs || []);
      if (set.has(b)) set.delete(b);
      else set.add(b);
      state.kanjiWriteBabs = [...set].sort((x, y) => x - y);
      state.kanjiWriteSelected = [];
      renderWorkspace();
      return;
    }
    const kwCharBtn = e.target.closest("[data-kw-char]");
    if (kwCharBtn) {
      const ch = kwCharBtn.getAttribute("data-kw-char");
      const set = new Set(state.kanjiWriteSelected || []);
      if (set.has(ch)) set.delete(ch);
      else set.add(ch);
      state.kanjiWriteSelected = [...set];
      renderWorkspace();
      return;
    }
    const kwPmodeBtn = e.target.closest("[data-kw-pmode]");
    if (kwPmodeBtn) {
      state.kanjiWritePracticeMode = kwPmodeBtn.getAttribute("data-kw-pmode") === "test" ? "test" : "hafalan";
      renderWorkspace();
      return;
    }
    const kwLenBtn = e.target.closest("[data-kw-leniency]");
    if (kwLenBtn) {
      state.kanjiWriteLeniency = Number(kwLenBtn.getAttribute("data-kw-leniency")) || 1.3;
      renderWorkspace();
      return;
    }
    const kwLoopBtn = e.target.closest("[data-kw-loop]");
    if (kwLoopBtn) {
      state.kanjiWriteLoop = sanitizeLoopTarget(kwLoopBtn.getAttribute("data-kw-loop"));
      renderWorkspace();
      return;
    }
    const kdPreset = e.target.closest("[data-kd-bab-preset]");
    if (kdPreset) {
      const p = kdPreset.getAttribute("data-kd-bab-preset");
      if (p === "all") state.kanjiDrillBabs = Array.from({ length: BAB_RANGE.TOTAL }, (_, i) => BAB_RANGE.MIN + i);
      else {
        const [a, b] = p.split("-").map(Number);
        state.kanjiDrillBabs = Array.from({ length: b - a + 1 }, (_, i) => a + i);
      }
      renderWorkspace();
      return;
    }
    const kdBabBtn = e.target.closest("[data-kd-bab]");
    if (kdBabBtn) {
      const b = Number(kdBabBtn.getAttribute("data-kd-bab"));
      const set = new Set(state.kanjiDrillBabs || []);
      if (set.has(b)) set.delete(b);
      else set.add(b);
      state.kanjiDrillBabs = [...set].sort((x, y) => x - y);
      renderWorkspace();
      return;
    }
    const kdModeBtn = e.target.closest("[data-kd-mode]");
    if (kdModeBtn) {
      state.kanjiDrillMode = kdModeBtn.getAttribute("data-kd-mode") || "kanji2arti";
      renderWorkspace();
      return;
    }
    const kdLoopBtn = e.target.closest("[data-kd-loop]");
    if (kdLoopBtn) {
      state.kanjiDrillLoop = sanitizeLoopTarget(kdLoopBtn.getAttribute("data-kd-loop"));
      renderWorkspace();
      return;
    }
    const kdOptBtn = e.target.closest("[data-kd-opt]");
    if (kdOptBtn && state.kanjiDrillSession && !state.kanjiDrillSession.finished) {
      const ses = state.kanjiDrillSession;
      if (ses.picked === undefined) {
        ses.picked = Number(kdOptBtn.getAttribute("data-kd-opt"));
        const isOk = ses.picked === ses.currentQ.answer;
        if (isOk) {
          ses.correctCount = (ses.correctCount || 0) + 1;
        } else if (!ses.hideClue) {
          queueRequeueItem(ses.deck, ses.idx, ses.deck[ses.idx], 2);
        }
        renderWorkspace();
      }
      return;
    }
    const fePresetBtn = e.target.closest("[data-bab-preset]");
    if (fePresetBtn) {
      const p = fePresetBtn.getAttribute("data-bab-preset");
      const setup = state.prefs.finalSetup;
      if (p === "all") setup.selectedBabs = Array.from({ length: BAB_RANGE.TOTAL }, (_, i) => BAB_RANGE.MIN + i);
      else if (p === "26-37") setup.selectedBabs = Array.from({ length: 12 }, (_, i) => 26 + i);
      else if (p === "38-50") setup.selectedBabs = Array.from({ length: 13 }, (_, i) => 38 + i);
      else if (p === "reset") setup.selectedBabs = [];
      if (setup.syncMode === "quota") {
        const calc = Math.min(FINAL_HARD_CAP, setup.selectedBabs.length * (Number(setup.quotaPerBab) || 2));
        setup.totalDesired = calc;
        setup.totalInput = String(calc);
      }
      persistPrefs(window.localStorage, state.prefs);
      renderWorkspace();
      return;
    }
    const feTimerCard = e.target.closest("[data-final-timer]");
    if (feTimerCard) {
      state.prefs.finalSetup.timerMode = feTimerCard.getAttribute("data-final-timer");
      persistPrefs(window.localStorage, state.prefs);
      renderWorkspace();
      return;
    }
    const feSecPreset = e.target.closest("[data-preset-sec]");
    if (feSecPreset) {
      const sec = Number(feSecPreset.getAttribute("data-preset-sec")) || 30;
      state.prefs.finalSetup.perQSeconds = sec;
      state.prefs.finalSetup.perQSecondsInput = String(sec);
      persistPrefs(window.localStorage, state.prefs);
      renderWorkspace();
      return;
    }
    const feCorrCard = e.target.closest("[data-final-corr]");
    if (feCorrCard) {
      state.prefs.finalSetup.correctionMode = feCorrCard.getAttribute("data-final-corr");
      persistPrefs(window.localStorage, state.prefs);
      renderWorkspace();
      return;
    }
    const feRevBtn = e.target.closest("[data-fe-rev-filter]");
    if (feRevBtn) {
      state.finalReviewFilter = feRevBtn.getAttribute("data-fe-rev-filter") || "all";
      renderWorkspace();
      return;
    }
    const cardBabEl = e.target.closest("[data-card-bab]");
    if (cardBabEl && !e.target.closest("button")) {
      openView("chapter", Number(cardBabEl.getAttribute("data-card-bab")));
      return;
    }
    const labSel = e.target.closest("[data-lab-select]");
    if (labSel) {
      state.activeLabId = labSel.getAttribute("data-lab-select");
      renderWorkspace();
      return;
    }
    const labPick = e.target.closest("[data-lab-pick]");
    if (labPick) {
      const lid = labPick.getAttribute("data-lab-pick");
      state.labItemIdx[lid] = Number(labPick.getAttribute("data-lab-idx"));
      renderWorkspace();
      return;
    }
    const ctabBtn = e.target.closest("[data-ctab]");
    if (ctabBtn) {
      stopSpeech();
      state.chapterTab = ctabBtn.getAttribute("data-ctab");
      renderWorkspace();
      return;
    }
    const optBtn = e.target.closest("[data-pick-opt]");
    if (optBtn && state.quiz && !state.quiz.finished) {
      const idx = Number(optBtn.getAttribute("data-pick-opt"));
      state.quiz.answers[state.quiz.idx] = idx;
      renderWorkspace();
      return;
    }
    const kmodeBtn = e.target.closest("[data-kmode]");
    if (kmodeBtn) {
      const m = kmodeBtn.getAttribute("data-kmode");
      state.kotobaSubMode = m === "flash" ? "flip" : m;
      renderWorkspace();
      return;
    }
    const dkModeBtn = e.target.closest("[data-dk-mode]");
    if (dkModeBtn) {
      state.dokkaiShowId = dkModeBtn.getAttribute("data-dk-mode") === "belajar";
      renderWorkspace();
      return;
    }
    const dkPeekBtn = e.target.closest("[data-dk-peek-line]");
    if (dkPeekBtn) {
      const ses = getDokkaiSession(state.activeBab);
      const li = Number(dkPeekBtn.getAttribute("data-dk-peek-line"));
      ses.peekedLines[li] = !ses.peekedLines[li];
      renderWorkspace();
      return;
    }
    const dkPeekQBtn = e.target.closest("[data-dk-peek-q]");
    if (dkPeekQBtn) {
      const ses = getDokkaiSession(state.activeBab);
      const qi = Number(dkPeekQBtn.getAttribute("data-dk-peek-q"));
      ses.peekedPrompts[qi] = !ses.peekedPrompts[qi];
      renderWorkspace();
      return;
    }
    const dkOpt = e.target.closest("[data-dk-opt]");
    if (dkOpt) {
      const ses = getDokkaiSession(state.activeBab);
      if (!ses.checked) {
        ses.picked[Number(dkOpt.getAttribute("data-dk-q"))] = Number(dkOpt.getAttribute("data-dk-opt"));
        renderWorkspace();
      }
      return;
    }
    const dkCtl = e.target.closest("#btnDokkaiCheck, #btnDokkaiReset, #btnDokkaiToggleId");
    if (dkCtl) {
      const ses = getDokkaiSession(state.activeBab);
      const dk = getDokkai(state.activeBab);
      if (dkCtl.id === "btnDokkaiToggleId") {
        state.dokkaiShowId = !state.dokkaiShowId;
      } else if (dkCtl.id === "btnDokkaiReset") {
        state.dokkaiSession = { bab: state.activeBab, picked: {}, checked: false, peekedLines: {}, peekedPrompts: {} };
      } else if (dk && !ses.checked && Object.keys(ses.picked).length >= (dk.questions || []).length) {
        ses.checked = true;
        const ok = dk.questions.filter((q, i) => ses.picked[i] === q.answer).length;
        const prof = getActiveProfile();
        prof.dokkai = prof.dokkai || {};
        prof.dokkai[String(state.activeBab)] = upsertBestScore(prof.dokkai[String(state.activeBab)], ok, dk.questions.length);
        recordProfileHistory(prof, {
          kind: "dokkai",
          scope: String(state.activeBab),
          label: `Dokkai Bab ${state.activeBab}`,
          correct: ok,
          total: dk.questions.length
        });
        showQuotaBanner(persistProfileStore(window.localStorage, state.store));
      }
      renderWorkspace();
      return;
    }
    const kqOpt = e.target.closest("[data-kquiz-opt]");
    if (kqOpt && state.kquizSession && !state.kquizSession.finished) {
      const kq = state.kquizSession;
      if (kq.results[kq.idx]) return;
      const picked = Number(kqOpt.getAttribute("data-kquiz-opt"));
      const curQ = kq.questions[kq.idx];
      const ok = picked === curQ.answer;
      kq.results[kq.idx] = { picked, correct: ok };
      kq.sessionStreak = ok ? kq.sessionStreak + 1 : 0;
      const prof = getActiveProfile();
      prof.kotoba.totalPlayed = (prof.kotoba.totalPlayed || 0) + 1;
      prof.kotoba.bestStreak = Math.max(prof.kotoba.bestStreak || 0, kq.sessionStreak);
      showQuotaBanner(persistProfileStore(window.localStorage, state.store));
      renderWorkspace();
      return;
    }
    const kanjiOpt = e.target.closest("[data-kanji-opt]");
    if (kanjiOpt && state.kanjiQuizSession && !state.kanjiQuizSession.finished) {
      const kq = state.kanjiQuizSession;
      if (kq.answers[kq.idx] === undefined) {
        kq.answers[kq.idx] = Number(kanjiOpt.getAttribute("data-kanji-opt"));
        renderWorkspace();
      }
      return;
    }
    const emojiBtn = e.target.closest("[data-emoji-size]");
    if (emojiBtn) {
      setKotobaEmojiSize(emojiBtn.getAttribute("data-emoji-size"));
      return;
    }
    const legacyBtn = e.target.closest("[data-kotoba-legacy]");
    if (legacyBtn) {
      state.kotobaShowLegacy = !state.kotobaShowLegacy;
      renderWorkspace();
      return;
    }
    const feOpt = e.target.closest("[data-fe-opt]");
    if (feOpt && state.finalExam && !state.finalExam.finished) {
      const fe = state.finalExam;
      if (fe.correctionMode === "drill" && fe.answers[fe.idx] !== undefined) return;
      fe.answers[fe.idx] = Number(feOpt.getAttribute("data-fe-opt"));
      renderWorkspace();
      return;
    }
    const feJump = e.target.closest("[data-fe-jump]");
    if (feJump && state.finalExam && !state.finalExam.finished) {
      const targetIdx = Number(feJump.getAttribute("data-fe-jump"));
      if (targetIdx >= 0 && targetIdx < state.finalExam.questions.length) {
        state.finalExam.idx = targetIdx;
        if (state.finalExam.timerMode === "per_q") state.finalExam.remainingSec = state.finalExam.perQSeconds;
        renderWorkspace();
      }
      return;
    }

    const tId = e.target.closest("button")?.id || e.target.id;
    if (tId === "btnKotobaFlipAllOpen") {
      const { visible } = getFilteredKotobaGridPool(state.activeBab);
      const allOpen = visible.length > 0 && visible.every((w) => !!state.kotobaFlippedMap[w.id]);
      visible.forEach((w) => {
        state.kotobaFlippedMap[w.id] = !allOpen;
      });
      renderWorkspace();
    } else if (tId === "btnKotobaFlipAllClose") {
      state.kotobaFlippedMap = {};
      renderWorkspace();
    } else if (tId === "btnKotobaShuffleGrid") {
      const ids = getKotobaRawByBab(state.activeBab).map((w) => w.id);
      for (let i = ids.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [ids[i], ids[j]] = [ids[j], ids[i]];
      }
      state.kotobaShuffledOrder = ids;
      state.kotobaGridPage = 0;
      state.kotobaFlippedMap = {};
      renderWorkspace();
    } else if (tId === "btnKotobaAutoAudio") {
      state.kotobaAutoAudio = !state.kotobaAutoAudio;
      renderWorkspace();
    } else if (tId === "btnKotobaPrevWave") {
      state.kotobaGridPage = Math.max(0, (state.kotobaGridPage || 0) - 1);
      state.kotobaFlippedMap = {};
      renderWorkspace();
    } else if (tId === "btnKotobaNextWave" || tId === "btnKotobaNextWaveBanner") {
      state.kotobaGridPage = (state.kotobaGridPage || 0) + 1;
      state.kotobaFlippedMap = {};
      renderWorkspace();
    } else if (tId === "btnKotobaDoneGoQuiz") {
      state.kotobaSubMode = "kquiz";
      renderWorkspace();
    } else if (tId === "btnKotobaResetFilter") {
      state.kotobaPoolFilter = "all";
      state.kotobaSearch = "";
      state.kotobaGridPage = 0;
      renderWorkspace();
    } else if (tId === "btnKotobaToggleHideMeaning") {
      state.kotobaTableHideMeaning = !state.kotobaTableHideMeaning;
      state.kotobaTableRevealed = {};
      renderWorkspace();
    } else if (tId === "btnStartDesktopFlash") {
      const prof = getActiveProfile();
      const rawBab = getKotobaRawByBab(state.activeBab);
      const { filtered } = filterKotobaPool(rawBab, state.kotobaPoolFilter, prof.kotoba?.masteredIds, prof.kotoba?.reviewIds);
      const sourcePool = state.kotobaPoolFilter !== "all" && filtered.length > 0 ? filtered : rawBab;
      state.flashSession = createFlashcardSession(sourcePool, {
        waveSize: state.kotobaWaveSize,
        includeLegacyEdition: state.prefs.includeLegacyEdition
      });
      renderWorkspace();
    } else if (tId === "btnQuizUnmasteredBab") {
      state.kotobaSubMode = "kquiz";
      state.kquizScope = "unmastered";
      const prof = getActiveProfile();
      const mSet = new Set(prof.kotoba?.masteredIds || []);
      const rawBab = getKotobaRawByBab(state.activeBab);
      const pool = rawBab.filter((w) => !mSet.has(w.id));
      const questions = buildKotobaQuizQuestions(pool.length ? pool : rawBab, {
        count: Math.min(state.kquizCount, Math.max(1, pool.length)),
        mode: state.kquizMode,
        includeLegacyEdition: state.prefs.includeLegacyEdition,
        distractorPool: getAllKotobaRaw()
      });
      state.kquizSession = { scope: "unmastered", bab: state.activeBab, questions, idx: 0, results: {}, sessionStreak: 0, recallDraft: "", finished: false };
      renderWorkspace();
    } else if (tId === "desktopFlashCard" || e.target.closest("#desktopFlashCard")) {
      if (state.flashSession && !state.flashSession.finished) {
        state.flashSession.flipped = !state.flashSession.flipped;
        renderWorkspace();
      }
    } else if ((tId === "btnFlashHit" || tId === "btnFlashMiss") && state.flashSession) {
      state.flashSession = gradeFlashcard(state.flashSession, tId === "btnFlashHit");
      if (state.flashSession.finished) {
        const prof = getActiveProfile();
        prof.kotoba.masteredIds = [...new Set([...(prof.kotoba.masteredIds || []), ...state.flashSession.masteredIds])];
        prof.kotoba.reviewIds = [...new Set(state.flashSession.reviewIds)];
        showQuotaBanner(persistProfileStore(window.localStorage, state.store));
      }
      renderWorkspace();
    } else if (tId === "btnResetDesktopFlash") {
      state.flashSession = null;
      renderWorkspace();
    } else if (tId === "btnStartDesktopKQuiz") {
      const prof = getActiveProfile();
      const mSet = new Set(prof.kotoba?.masteredIds || []);
      const rSet = new Set(prof.kotoba?.reviewIds || []);
      let pool = state.kquizScope === "all" ? getAllKotobaRaw() : getKotobaRawByBab(state.activeBab);
      if (state.kquizScope === "unmastered") {
        const sub = pool.filter((w) => !mSet.has(w.id));
        if (sub.length) pool = sub;
      } else if (state.kquizScope === "review") {
        const sub = pool.filter((w) => rSet.has(w.id));
        if (sub.length) pool = sub;
      }
      const questions = buildKotobaQuizQuestions(pool, {
        count: state.kquizCount,
        mode: state.kquizMode,
        includeLegacyEdition: state.prefs.includeLegacyEdition,
        distractorPool: getAllKotobaRaw()
      });
      state.kquizSession = { scope: state.kquizScope, bab: state.activeBab, questions, idx: 0, results: {}, sessionStreak: 0, recallDraft: "", finished: false };
      renderWorkspace();
    } else if (tId === "btnCheckDesktopRecall" && state.kquizSession) {
      const kq = state.kquizSession;
      const curQ = kq.questions[kq.idx];
      const ok = isRecallAnswerCorrect(curQ.card, kq.recallDraft || "");
      kq.results[kq.idx] = { picked: kq.recallDraft || "", correct: ok };
      kq.sessionStreak = ok ? kq.sessionStreak + 1 : 0;
      const prof = getActiveProfile();
      prof.kotoba.totalPlayed = (prof.kotoba.totalPlayed || 0) + 1;
      prof.kotoba.bestStreak = Math.max(prof.kotoba.bestStreak || 0, kq.sessionStreak);
      showQuotaBanner(persistProfileStore(window.localStorage, state.store));
      renderWorkspace();
    } else if (tId === "btnNextDesktopKQuiz" && state.kquizSession) {
      const kq = state.kquizSession;
      if (kq.idx + 1 < kq.questions.length) {
        kq.idx += 1;
        kq.recallDraft = "";
      } else {
        kq.finished = true;
        const ok = kq.questions.filter((_, i) => kq.results[i]?.correct).length;
        const scopeKey = kq.scope === "all" ? "all" : `bab_${kq.bab}`;
        const prof = getActiveProfile();
        prof.kotoba.chapterScores = prof.kotoba.chapterScores || {};
        prof.kotoba.chapterScores[scopeKey] = upsertBestScore(prof.kotoba.chapterScores[scopeKey], ok, kq.questions.length);
        recordProfileHistory(prof, {
          kind: "kotoba",
          scope: scopeKey,
          label: `Kuis Kotoba ${kq.scope === "all" ? "Gabungan 26–50" : `Bab ${kq.bab}`}`,
          correct: ok,
          total: kq.questions.length
        });
        showQuotaBanner(persistProfileStore(window.localStorage, state.store));
      }
      renderWorkspace();
    } else if (tId === "btnResetDesktopKQuiz") {
      state.kquizSession = null;
      renderWorkspace();
    } else if (tId === "btnStartKanjiQuiz") {
      const allK = window.MNN_N4_KANJI || [];
      const scoped = state.kanjiFilterBab === "all" ? allK : allK.filter((k) => k.bab === Number(state.kanjiFilterBab));
      const questions = buildKanjiQuizQuestions(scoped, {
        count: state.kanjiQuizCount,
        includeLegacyEdition: state.prefs.includeLegacyEdition,
        distractorPool: allK
      });
      state.kanjiQuizSession = { questions, idx: 0, answers: {}, finished: false };
      renderWorkspace();
    } else if (tId === "btnNextKanjiQuiz" && state.kanjiQuizSession) {
      const kq = state.kanjiQuizSession;
      if (kq.idx + 1 < kq.questions.length) {
        kq.idx += 1;
      } else {
        kq.finished = true;
        const ok = kq.questions.filter((q, i) => kq.answers[i] === q.answer).length;
        const scopeKey = state.kanjiFilterBab === "all" ? "all" : `bab_${state.kanjiFilterBab}`;
        const prof = getActiveProfile();
        prof.kanji = prof.kanji || {};
        prof.kanji[scopeKey] = upsertBestScore(prof.kanji[scopeKey], ok, kq.questions.length);
        recordProfileHistory(prof, {
          kind: "kanji_quiz",
          scope: scopeKey,
          label: `Kuis Kanji N4 (${scopeKey})`,
          correct: ok,
          total: kq.questions.length
        });
        showQuotaBanner(persistProfileStore(window.localStorage, state.store));
      }
      renderWorkspace();
    } else if (tId === "btnStartKaiwaQuiz") {
      const isSituasi = state.kaiwaStyle === "situasi";
      const isCasual = state.kaiwaStyle === "casual";
      const situasiList = Array.isArray(window.MNN_N4_KAIWA_SITUASI) ? window.MNN_N4_KAIWA_SITUASI : [];
      const sit = situasiList[state.kaiwaSituasiIdx || 0];
      const pool = isSituasi
        ? (sit?.quiz || [])
        : isCasual
        ? (window.MNN_N4_KAIWA_QUIZ?.casual?.[String(state.activeBab)] || [])
        : (window.MNN_N4_KAIWA_QUIZ?.formal?.[String(state.activeBab)] || []);
      if (pool.length > 0) {
        state.kaiwaQuizSession = {
          style: state.kaiwaStyle,
          bab: state.activeBab,
          situasiIdx: state.kaiwaSituasiIdx || 0,
          situasiId: sit?.id || "",
          questions: pool,
          idx: 0,
          answers: {},
          finished: false
        };
        renderWorkspace();
      }
    } else if (tId === "btnNextKaiwaQuiz" && state.kaiwaQuizSession) {
      const kqs = state.kaiwaQuizSession;
      if (kqs.idx + 1 < kqs.questions.length) {
        kqs.idx += 1;
      } else {
        kqs.finished = true;
        const ok = kqs.questions.filter((q, i) => kqs.answers[i] === q.answer).length;
        const isSituasi = kqs.style === "situasi";
        const isCasual = kqs.style === "casual";
        const scope = isSituasi ? `situasi_${kqs.situasiId || kqs.situasiIdx}` : isCasual ? `bab_${kqs.bab}_casual` : String(kqs.bab);
        const prof = getActiveProfile();
        prof.kaiwaQuiz = prof.kaiwaQuiz || {};
        prof.kaiwaQuiz[scope] = upsertBestScore(prof.kaiwaQuiz[scope], ok, kqs.questions.length);
        recordProfileHistory(prof, {
          kind: "kaiwa",
          scope,
          label: isSituasi ? `Kuis Kaiwa Situasi #${(kqs.situasiIdx || 0) + 1}` : `Kuis Kaiwa Bab ${kqs.bab} (${kqs.style})`,
          correct: ok,
          total: kqs.questions.length
        });
        showQuotaBanner(persistProfileStore(window.localStorage, state.store));
      }
      renderWorkspace();
    } else if (tId === "btnCloseKaiwaQuiz") {
      state.kaiwaQuizSession = null;
      renderWorkspace();
    } else if (tId === "btnLabDrillAll") {
      state.labDrillLabs = N4_CONJUGATION_LABS.map((l) => l.id);
      renderWorkspace();
    } else if (tId === "btnLabDrillClear") {
      state.labDrillLabs = [];
      renderWorkspace();
    } else if (tId === "btnApplyLabCustomLoop") {
      const raw = $("inputLabCustomLoop")?.value ?? state.labDrillCustomLoop;
      state.labDrillCustomLoop = sanitizeLoopTarget(raw) || 1;
      state.labDrillLoop = state.labDrillCustomLoop;
      renderWorkspace();
    } else if (tId === "btnStartLabDrill") {
      const baseItems = buildConjugationDrillPool(state.labDrillLabs);
      const deck = buildLoopedDeck(baseItems, state.labDrillLoop);
      if (deck.length > 0) {
        state.labDrillSession = {
          baseItems,
          deck,
          idx: 0,
          round: 1,
          loopTarget: state.labDrillLoop,
          hideClue: state.labDrillHideClue,
          currentQ: buildConjugationDrillQuestion(deck[0], baseItems, { hideClue: state.labDrillHideClue }),
          picked: undefined,
          correctCount: 0,
          finished: false
        };
        renderWorkspace();
      }
    } else if (tId === "btnNextLabDrill" && state.labDrillSession) {
      const ses = state.labDrillSession;
      if (ses.idx + 1 < ses.deck.length) {
        ses.idx += 1;
        ses.picked = undefined;
        ses.currentQ = buildConjugationDrillQuestion(ses.deck[ses.idx], ses.baseItems, { hideClue: ses.hideClue });
      } else if (sanitizeLoopTarget(ses.loopTarget) === 0 && ses.baseItems.length > 0) {
        ses.round = (ses.round || 1) + 1;
        ses.deck = buildLoopedDeck(ses.baseItems, 1);
        ses.idx = 0;
        ses.picked = undefined;
        ses.currentQ = buildConjugationDrillQuestion(ses.deck[0], ses.baseItems, { hideClue: ses.hideClue });
      } else {
        ses.finished = true;
        const prof = getActiveProfile();
        recordProfileHistory(prof, {
          kind: "conjugation_drill",
          scope: `${state.labDrillLabs.length}_labs`,
          label: `Drill Konjugasi N4 (${state.labDrillLabs.length} lab)`,
          correct: ses.correctCount || 0,
          total: ses.deck.length
        });
        showQuotaBanner(persistProfileStore(window.localStorage, state.store));
      }
      renderWorkspace();
    } else if (tId === "btnResetLabDrill") {
      state.labDrillSession = null;
      renderWorkspace();
    } else if (tId === "btnKwSelectAll") {
      const pool = getKanjiWritePool(state.kanjiWriteDataset, state.kanjiWriteBabs).filter((k) => k.hasStroke !== false);
      state.kanjiWriteSelected = pool.map((k) => k.kanji);
      renderWorkspace();
    } else if (tId === "btnKwClearChars") {
      state.kanjiWriteSelected = [];
      renderWorkspace();
    } else if (tId === "btnApplyKwCustomLoop") {
      const raw = $("inputKwCustomLoop")?.value ?? state.kanjiWriteCustomLoop;
      state.kanjiWriteCustomLoop = sanitizeLoopTarget(raw) || 1;
      state.kanjiWriteLoop = state.kanjiWriteCustomLoop;
      renderWorkspace();
    } else if (tId === "btnStartKanjiWrite" || tId === "btnRestartKanjiWrite") {
      const pool = getKanjiWritePool(state.kanjiWriteDataset, state.kanjiWriteBabs).filter((k) => k.hasStroke !== false);
      const sel = new Set(state.kanjiWriteSelected || []);
      const baseItems = sel.size > 0 ? pool.filter((k) => sel.has(k.kanji)) : pool;
      const deck = buildLoopedDeck(baseItems, state.kanjiWriteLoop);
      if (deck.length > 0) {
        state.kanjiWriteStatus = "";
        state.kanjiWriteSession = {
          baseItems,
          deck,
          idx: 0,
          round: 1,
          loopTarget: state.kanjiWriteLoop,
          practiceMode: state.kanjiWritePracticeMode,
          mistakes: 0,
          charCompleted: false,
          passedCount: 0,
          finished: false
        };
        renderWorkspace();
      } else {
        state.kanjiWriteStatus = "Pilih minimal 1 Bab/Kanji sebelum mulai menulis.";
        renderWorkspace();
      }
    } else if (tId === "btnCloseKanjiWrite") {
      state.kanjiWriteSession = null;
      activeWriterInstance = null;
      renderWorkspace();
    } else if (tId === "btnKwDemo") {
      mountActiveKanjiWriter(true);
    } else if (tId === "btnKwClear") {
      if (state.kanjiWriteSession) state.kanjiWriteSession.mistakes = 0;
      state.kanjiWriteStatus = "";
      mountActiveKanjiWriter(false);
    } else if (tId === "btnKwToggleOutline") {
      state.kanjiWriteShowOutline = !state.kanjiWriteShowOutline;
      renderWorkspace();
    } else if ((tId === "btnKanjiWriteSkip" || tId === "btnKanjiWriteNext") && state.kanjiWriteSession) {
      advanceKanjiWriteCard(1);
    } else if (tId === "btnApplyKdCustomLoop") {
      const raw = $("inputKdCustomLoop")?.value ?? state.kanjiDrillCustomLoop;
      state.kanjiDrillCustomLoop = sanitizeLoopTarget(raw) || 1;
      state.kanjiDrillLoop = state.kanjiDrillCustomLoop;
      renderWorkspace();
    } else if (tId === "btnKdToggleClue") {
      state.kanjiDrillHideClue = !state.kanjiDrillHideClue;
      renderWorkspace();
    } else if (tId === "btnStartKanjiDrill") {
      const allK = window.MNN_N4_KANJI || [];
      const wantedBabs = new Set((state.kanjiDrillBabs || []).map(Number));
      const baseItems = wantedBabs.size === 0 ? [] : allK.filter((k) => wantedBabs.has(Number(k.bab)));
      const deck = buildLoopedDeck(baseItems, state.kanjiDrillLoop);
      if (deck.length > 0) {
        state.kanjiDrillSession = {
          baseItems,
          deck,
          idx: 0,
          round: 1,
          loopTarget: state.kanjiDrillLoop,
          mode: state.kanjiDrillMode,
          hideClue: state.kanjiDrillHideClue,
          currentQ: buildKanjiDrillQuestion(deck[0], allK, { mode: state.kanjiDrillMode, hideClue: state.kanjiDrillHideClue }),
          picked: undefined,
          correctCount: 0,
          finished: false
        };
        renderWorkspace();
      }
    } else if (tId === "btnNextKanjiDrill" && state.kanjiDrillSession) {
      const ses = state.kanjiDrillSession;
      const allK = window.MNN_N4_KANJI || [];
      if (ses.idx + 1 < ses.deck.length) {
        ses.idx += 1;
        ses.picked = undefined;
        ses.currentQ = buildKanjiDrillQuestion(ses.deck[ses.idx], allK, { mode: ses.mode, hideClue: ses.hideClue });
      } else if (sanitizeLoopTarget(ses.loopTarget) === 0 && ses.baseItems.length > 0) {
        ses.round = (ses.round || 1) + 1;
        ses.deck = buildLoopedDeck(ses.baseItems, 1);
        ses.idx = 0;
        ses.picked = undefined;
        ses.currentQ = buildKanjiDrillQuestion(ses.deck[0], allK, { mode: ses.mode, hideClue: ses.hideClue });
      } else {
        ses.finished = true;
        const prof = getActiveProfile();
        recordProfileHistory(prof, {
          kind: "kanji_drill",
          scope: `${state.kanjiDrillBabs.length}_bab`,
          label: `Drill Kanji (${ses.mode})`,
          correct: ses.correctCount || 0,
          total: ses.deck.length
        });
        showQuotaBanner(persistProfileStore(window.localStorage, state.store));
      }
      renderWorkspace();
    } else if (tId === "btnResetKanjiDrill") {
      state.kanjiDrillSession = null;
      renderWorkspace();
    } else if (tId === "btnCloseKanjiQuiz") {
      state.kanjiQuizSession = null;
      renderWorkspace();
    } else if (tId === "btnOverviewProfile") {
      openProfileModal();
    } else if (tId === "btnToggleSwapVoice") {
      state.kaiwaSwapGender = !state.kaiwaSwapGender;
      state.prefs.voiceSwapGender = state.kaiwaSwapGender;
      showQuotaBanner(persistPrefs(window.localStorage, state.prefs));
      renderWorkspace();
    } else if (tId === "btnKaiwaToggleIntro") {
      state.prefs.kaiwaWithIntro = !(state.prefs.kaiwaWithIntro !== false);
      showQuotaBanner(persistPrefs(window.localStorage, state.prefs));
      renderWorkspace();
    } else if (tId === "btnToggleKaiwaLR") {
      state.kaiwaListenRepeat = !state.kaiwaListenRepeat;
      renderWorkspace();
    } else if (tId === "btnToggleKaiwaHideId") {
      state.kaiwaHideId = !state.kaiwaHideId;
      renderWorkspace();
    } else if (e.target.closest("[data-kspeak-idx]")) {
      const idx = Number(e.target.closest("[data-kspeak-idx]").getAttribute("data-kspeak-idx"));
      const kaiwa = getKaiwaByBab(state.activeBab);
      const line = kaiwa?.lines?.[idx];
      if (line) speakJapanese(line, { gender: line.gender || "neutral", slot: 0 });
    } else if (tId === "btnPlayAllKaiwa") playFullKaiwa(getKaiwaByBab(state.activeBab));
    else if (tId === "btnStopAudio") {
      stopSpeech();
      renderWorkspace();
    } else if (tId === "btnStartQuizFull") startQuiz(state.activeBab, "full");
    else if (tId === "btnDrillUnseen") startQuiz(state.activeBab, "unseen");
    else if (tId === "btnStartQuizWrong") startQuiz(state.activeBab, "wrong");
    else if (tId === "btnResetSeenBank") {
      const prof = getActiveProfile();
      if (prof.seenBankIds) delete prof.seenBankIds[String(state.activeBab)];
      showQuotaBanner(persistProfileStore(window.localStorage, state.store));
      renderWorkspace();
    } else if (tId === "btnResetQuiz") {
      state.quiz = null;
      renderWorkspace();
    } else if (tId === "btnQuizPrev" && state.quiz && state.quiz.idx > 0) {
      state.quiz.idx -= 1;
      renderWorkspace();
    } else if (tId === "btnQuizNext" && state.quiz && state.quiz.idx + 1 < state.quiz.questions.length) {
      state.quiz.idx += 1;
      renderWorkspace();
    } else if (tId === "btnQuizFinish") finishQuizAndSave();
    else if (tId === "btnLaunchFinalExam") startFinalExam();
    else if (tId === "btnFeToggleFlag" && state.finalExam && !state.finalExam.finished) {
      if (state.finalExam.flagged.has(state.finalExam.idx)) state.finalExam.flagged.delete(state.finalExam.idx);
      else state.finalExam.flagged.add(state.finalExam.idx);
      renderWorkspace();
    } else if (tId === "btnFePrev" && state.finalExam && state.finalExam.idx > 0) {
      state.finalExam.idx -= 1;
      if (state.finalExam.timerMode === "per_q") state.finalExam.remainingSec = state.finalExam.perQSeconds;
      renderWorkspace();
    } else if (tId === "btnFeNext" && state.finalExam && state.finalExam.idx + 1 < state.finalExam.questions.length) {
      state.finalExam.idx += 1;
      if (state.finalExam.timerMode === "per_q") state.finalExam.remainingSec = state.finalExam.perQSeconds;
      renderWorkspace();
    } else if (tId === "btnFeFinish" && state.finalExam) finishFinalExam("Diselesaikan peserta");
    else if (tId === "btnFeQuit") {
      if (confirmLeaveFinalExam()) renderWorkspace();
    } else if (tId === "btnFeBackToSetup") {
      clearFinalExamSession();
      renderWorkspace();
    } else if (tId === "btnFeRetryWrong" && state.finalExam) {
      const wrongs = state.finalExam.questions.filter((q, i) => state.finalExam.answers[i] !== q.answer);
      if (wrongs.length) {
        const prev = state.finalExam;
        const initSec = prev.timerMode === "total_60" ? 3600 : prev.timerMode === "per_q" ? prev.perQSeconds : 0;
        clearFinalExamSession();
        state.finalReviewFilter = "all";
        state.finalExam = {
          selectedBabs: prev.selectedBabs,
          questions: sampleChapterQuizQuestions(wrongs, [], wrongs.length, { shuffle: true }),
          idx: 0,
          answers: {},
          flagged: new Set(),
          timerMode: prev.timerMode,
          perQSeconds: prev.perQSeconds,
          remainingSec: initSec,
          timerId: null,
          correctionMode: prev.correctionMode,
          finished: false,
          finishReason: ""
        };
        startFinalExamTimerInterval();
        renderWorkspace();
      }
    } else if (tId === "btnFeRerunSame") {
      clearFinalExamSession();
      startFinalExam();
    }
  });

  $("cheatModalBackdrop")?.addEventListener("click", (e) => {
    if (e.target.id === "cheatModalBackdrop" || e.target.id === "btnCloseCheatModal" || e.target.id === "btnCloseCheatModalFooter") {
      closeCheatModal();
      return;
    }
    if (e.target.id === "btnCheatGoMateri") {
      const b = state.cheatModalBab;
      closeCheatModal();
      openView("chapter", b, "materi");
      return;
    }
    if (e.target.id === "btnCheatGoLab") {
      const b = state.cheatModalBab;
      closeCheatModal();
      openView("chapter", b, "lab");
    }
  });

  $("cheatModalBackdrop")?.addEventListener("change", (e) => {
    if (e.target.id === "selectCheatBab") {
      state.cheatModalBab = Number(e.target.value) || BAB_RANGE.MIN;
      renderCheatModal();
    }
  });

  $("workspace")?.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    const cardFace = e.target.closest("[data-kcard-flip]");
    if (!cardFace) return;
    e.preventDefault();
    const wid = cardFace.getAttribute("data-kcard-flip");
    state.kotobaFlippedMap[wid] = !state.kotobaFlippedMap[wid];
    if (state.kotobaAutoAudio && state.kotobaFlippedMap[wid]) {
      const found = getKotobaRawByBab(state.activeBab).find((w) => w.id === wid);
      if (found) speakJapanese(found.kanji || found.kana);
    }
    renderWorkspace();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (state.cheatModalOpen) closeCheatModal();
      if (state.profileModalOpen) closeProfileModal();
    }
  });

  window.addEventListener("beforeunload", (e) => {
    if (isFinalExamInProgress()) {
      e.preventDefault();
      e.returnValue = "";
    }
  });

  $("profileModalBackdrop")?.addEventListener("click", (e) => {
    const tId = e.target.closest("button")?.id || e.target.id;
    if (tId === "profileModalBackdrop" || tId === "btnCloseProfileModal" || tId === "btnCloseProfileModalFooter") {
      closeProfileModal();
      return;
    }
    const switchBtn = e.target.closest("[data-switch-profile]");
    if (switchBtn) {
      const nextId = switchBtn.getAttribute("data-switch-profile");
      if (state.store.profiles[nextId]) {
        clearFinalExamSession();
        state.quiz = null;
        state.flashSession = null;
        state.kquizSession = null;
        state.kanjiQuizSession = null;
        state.store.activeId = nextId;
        state.profileResetArmed = false;
        state.profileModalError = "";
        state.profileModalSuccess = `Beralih ke profil "${state.store.profiles[nextId].name}".`;
        showQuotaBanner(persistProfileStore(window.localStorage, state.store));
        renderSidebar();
        renderWorkspace();
        renderProfileModal();
      }
      return;
    }
    const delBtn = e.target.closest("[data-delete-profile]");
    if (delBtn && Object.keys(state.store.profiles).length > 1) {
      const delId = delBtn.getAttribute("data-delete-profile");
      if (state.store.profiles[delId]) {
        const deletedName = state.store.profiles[delId].name;
        delete state.store.profiles[delId];
        if (state.store.activeId === delId) {
          state.store.activeId = Object.keys(state.store.profiles)[0];
        }
        state.profileModalError = "";
        state.profileModalSuccess = `Profil "${deletedName}" dihapus.`;
        showQuotaBanner(persistProfileStore(window.localStorage, state.store));
        renderSidebar();
        renderWorkspace();
        renderProfileModal();
      }
      return;
    }
    const profRateBtn = e.target.closest("[data-prof-rate]");
    if (profRateBtn) {
      const r = Number(profRateBtn.getAttribute("data-prof-rate")) || 1.0;
      state.kaiwaRate = r;
      state.prefs.speechRate = r;
      showQuotaBanner(persistPrefs(window.localStorage, state.prefs));
      renderProfileModal();
      if (state.view === "chapter" && state.chapterTab === "kaiwa") renderWorkspace();
      return;
    }
    const profEmojiBtn = e.target.closest("[data-prof-emoji]");
    if (profEmojiBtn) {
      setKotobaEmojiSize(profEmojiBtn.getAttribute("data-prof-emoji"));
      renderProfileModal();
      return;
    }
    if (tId === "btnProfSwapVoice") {
      state.kaiwaSwapGender = !state.kaiwaSwapGender;
      state.prefs.voiceSwapGender = state.kaiwaSwapGender;
      showQuotaBanner(persistPrefs(window.localStorage, state.prefs));
      renderProfileModal();
      if (state.view === "chapter" && state.chapterTab === "kaiwa") renderWorkspace();
      return;
    }
    if (tId === "btnProfTestMale1") {
      speakJapanese("これは 男性[だんせい]1番[ばん]の 声[こえ]です。", { gender: "male", slot: 0 });
      return;
    }
    if (tId === "btnProfTestMale2") {
      speakJapanese("こちらは 男性[だんせい]2番[ばん]の 声[こえ]です。", { gender: "male", slot: 1 });
      return;
    }
    if (tId === "btnProfTestFemale") {
      speakJapanese("こんにちは。女性[じょせい]の 声[こえ]です。", { gender: "female", slot: 0 });
      return;
    }
    if (tId === "btnProfToggleIntro") {
      state.prefs.kaiwaWithIntro = !(state.prefs.kaiwaWithIntro !== false);
      showQuotaBanner(persistPrefs(window.localStorage, state.prefs));
      renderProfileModal();
      if (state.view === "chapter" && state.chapterTab === "kaiwa") renderWorkspace();
      return;
    }
    if (tId === "btnProfCycleAid") {
      const idx = READING_AID_MODES.indexOf(state.prefs.readingAid);
      const next = READING_AID_MODES[(idx + 1) % READING_AID_MODES.length];
      state.prefs.readingAid = next;
      applyReadingAid(next);
      showQuotaBanner(persistPrefs(window.localStorage, state.prefs));
      renderProfileModal();
      return;
    }
    if (tId === "btnRenameProfile") {
      const inp = $("inputRenameProfile");
      const newName = (inp?.value || "").trim().slice(0, 32);
      if (!newName) {
        state.profileModalError = "Nama profil tidak boleh kosong.";
        state.profileModalSuccess = "";
        renderProfileModal();
        return;
      }
      const activeProf = getActiveProfile();
      activeProf.name = newName;
      state.profileModalError = "";
      state.profileModalSuccess = `Nama profil diubah menjadi "${newName}".`;
      showQuotaBanner(persistProfileStore(window.localStorage, state.store));
      renderSidebar();
      renderWorkspace();
      renderProfileModal();
      return;
    }
    if (tId === "btnCreateProfile") {
      const nameEl = $("inputNewProfileName");
      const modeEl = $("selectNewProfileMode");
      const rawName = (nameEl?.value || "").trim();
      if (!rawName) {
        state.profileModalError = "Nama profil baru tidak boleh kosong.";
        state.profileModalSuccess = "";
        renderProfileModal();
        return;
      }
      const id = generateProfileId();
      const created = createEmptyProfile(id, rawName, modeEl?.value || "teman");
      state.store.profiles[id] = created;
      state.store.activeId = id;
      clearFinalExamSession();
      state.quiz = null;
      state.profileResetArmed = false;
      state.profileModalError = "";
      state.profileModalSuccess = `Profil "${created.name}" berhasil dibuat dan diaktifkan.`;
      showQuotaBanner(persistProfileStore(window.localStorage, state.store));
      renderSidebar();
      renderWorkspace();
      renderProfileModal();
      return;
    }
    if (tId === "btnExportProfileJson") {
      const prof = getActiveProfile();
      const payload = buildProfileBackupJson(prof, state.prefs);
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `mnn-n4-backup-${prof.id}-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      state.profileModalError = "";
      state.profileModalSuccess = `Backup JSON v1 untuk "${prof.name}" diunduh.`;
      renderProfileModal();
      return;
    }
    if (tId === "btnResetActiveProgress") {
      if (!state.profileResetArmed) {
        state.profileResetArmed = true;
        state.profileModalError = "";
        state.profileModalSuccess = "Klik tombol Reset sekali lagi untuk mengonfirmasi reset progres ke 0%.";
        renderProfileModal();
      } else {
        const cur = getActiveProfile();
        state.store.profiles[cur.id] = createEmptyProfile(cur.id, cur.name, cur.userMode);
        state.profileResetArmed = false;
        clearFinalExamSession();
        state.quiz = null;
        state.flashSession = null;
        state.kquizSession = null;
        state.kanjiQuizSession = null;
        state.dokkaiSession = null;
        state.profileModalError = "";
        state.profileModalSuccess = `Progres "${cur.name}" telah di-reset bersih ke 0%.`;
        showQuotaBanner(persistProfileStore(window.localStorage, state.store));
        renderSidebar();
        renderWorkspace();
        renderProfileModal();
      }
    }
  });

  $("profileModalBackdrop")?.addEventListener("change", async (e) => {
    if (e.target.id === "selProfVoiceMale") {
      state.kaiwaMaleURI = e.target.value;
      state.prefs.voiceMaleURI = e.target.value;
      showQuotaBanner(persistPrefs(window.localStorage, state.prefs));
      renderProfileModal();
      if (state.view === "chapter" && state.chapterTab === "kaiwa") renderWorkspace();
      return;
    }
    if (e.target.id === "selProfVoiceFemale") {
      state.kaiwaFemaleURI = e.target.value;
      state.prefs.voiceFemaleURI = e.target.value;
      showQuotaBanner(persistPrefs(window.localStorage, state.prefs));
      renderProfileModal();
      if (state.view === "chapter" && state.chapterTab === "kaiwa") renderWorkspace();
      return;
    }
    if (e.target.id !== "inputImportProfileJson") return;
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      const validated = validateImportPayload(parsed);
      if (!validated.ok) {
        state.profileModalError = validated.error || "File backup JSON tidak valid.";
        state.profileModalSuccess = "";
        renderProfileModal();
        return;
      }
      const imported = validated.profile;
      const newId = imported.id && !state.store.profiles[imported.id] ? imported.id : generateProfileId();
      imported.id = newId;
      state.store.profiles[newId] = imported;
      state.store.activeId = newId;
      if (validated.prefs) {
        state.prefs = validated.prefs;
        state.kaiwaRate = Number(state.prefs.speechRate) || 1.0;
        state.kaiwaSwapGender = Boolean(state.prefs.voiceSwapGender);
        state.kaiwaMaleURI = state.prefs.voiceMaleURI || "";
        state.kaiwaFemaleURI = state.prefs.voiceFemaleURI || "";
        applyReadingAid(state.prefs.readingAid);
        applyLegacyEditionToggle(state.prefs.includeLegacyEdition);
        showQuotaBanner(persistPrefs(window.localStorage, state.prefs));
      }
      clearFinalExamSession();
      state.quiz = null;
      state.profileResetArmed = false;
      state.profileModalError = "";
      state.profileModalSuccess = `Profil "${imported.name}" berhasil diimpor dari Backup JSON v1.`;
      showQuotaBanner(persistProfileStore(window.localStorage, state.store));
      renderSidebar();
      renderWorkspace();
      renderProfileModal();
    } catch {
      state.profileModalError = "Gagal membaca JSON: pastikan file berformat JSON v1 yang utuh.";
      state.profileModalSuccess = "";
      renderProfileModal();
    }
  });

  $("workspace")?.addEventListener("input", (e) => {
    if (e.target.id === "inputKotobaSearch") {
      state.kotobaSearch = e.target.value;
      state.kotobaGridPage = 0;
      renderWorkspace();
      const inp = $("inputKotobaSearch");
      if (inp) {
        inp.focus();
        inp.setSelectionRange(inp.value.length, inp.value.length);
      }
    } else if (e.target.id === "inputKanjiSearch") {
      state.kanjiSearch = e.target.value;
      renderWorkspace();
      const inp = $("inputKanjiSearch");
      if (inp) {
        inp.focus();
        inp.setSelectionRange(inp.value.length, inp.value.length);
      }
    } else if (e.target.id === "inputRefSearch") {
      state.refSearch = e.target.value;
      renderWorkspace();
      const inp = $("inputRefSearch");
      if (inp) {
        inp.focus();
        inp.setSelectionRange(inp.value.length, inp.value.length);
      }
    } else if (e.target.id === "inputDesktopRecall" && state.kquizSession) {
      state.kquizSession.recallDraft = e.target.value;
    } else if (e.target.id === "inputLabCustomLoop") {
      state.labDrillCustomLoop = sanitizeLoopTarget(e.target.value) || 1;
    } else if (e.target.id === "inputKwCustomLoop") {
      state.kanjiWriteCustomLoop = sanitizeLoopTarget(e.target.value) || 1;
    } else if (e.target.id === "inputKdCustomLoop") {
      state.kanjiDrillCustomLoop = sanitizeLoopTarget(e.target.value) || 1;
    } else if (e.target.id === "inputFinalQuota") {
      const setup = state.prefs.finalSetup;
      setup.syncMode = "quota";
      setup.quotaInput = e.target.value;
      const qVal = Math.floor(Number(setup.quotaInput));
      if (Number.isFinite(qVal) && qVal >= 0) {
        const calc = setup.selectedBabs.length * qVal;
        setup.quotaPerBab = qVal;
        setup.totalDesired = calc;
        setup.totalInput = String(calc);
        const totalEl = $("inputFinalTotal");
        if (totalEl) totalEl.value = setup.totalInput;
      }
      persistPrefs(window.localStorage, state.prefs);
      updateFinalSetupLiveUI();
    } else if (e.target.id === "inputFinalTotal") {
      const setup = state.prefs.finalSetup;
      setup.syncMode = "custom_total";
      setup.totalInput = e.target.value;
      const parsed = Math.floor(Number(e.target.value));
      if (Number.isFinite(parsed)) setup.totalDesired = parsed;
      persistPrefs(window.localStorage, state.prefs);
      updateFinalSetupLiveUI();
    } else if (e.target.id === "inputPerQSeconds") {
      const setup = state.prefs.finalSetup;
      setup.perQSecondsInput = e.target.value;
      const parsed = Math.floor(Number(e.target.value));
      if (Number.isFinite(parsed)) setup.perQSeconds = parsed;
      persistPrefs(window.localStorage, state.prefs);
      updateFinalSetupLiveUI();
    }
  });

  $("workspace")?.addEventListener("change", (e) => {
    if (e.target.id === "selectQuizLimit") state.quizSetupLimit = clampChapterQuizCount(e.target.value);
    else if (e.target.id === "chkQuizShuffle") state.quizShuffle = Boolean(e.target.checked);
    else if (e.target.id === "selectKanjiBab") {
      state.kanjiFilterBab = e.target.value;
      renderWorkspace();
    } else if (e.target.id === "selectWaveSize") {
      state.kotobaWaveSize = e.target.value;
    } else if (e.target.id === "selectKQuizScope") {
      state.kquizScope = e.target.value;
      renderWorkspace();
    } else if (e.target.id === "inputLabCustomLoop") {
      state.labDrillCustomLoop = sanitizeLoopTarget(e.target.value) || 1;
      state.labDrillLoop = state.labDrillCustomLoop;
      renderWorkspace();
    } else if (e.target.id === "inputKwCustomLoop") {
      state.kanjiWriteCustomLoop = sanitizeLoopTarget(e.target.value) || 1;
      state.kanjiWriteLoop = state.kanjiWriteCustomLoop;
      renderWorkspace();
    } else if (e.target.id === "inputKdCustomLoop") {
      state.kanjiDrillCustomLoop = sanitizeLoopTarget(e.target.value) || 1;
      state.kanjiDrillLoop = state.kanjiDrillCustomLoop;
      renderWorkspace();
    } else if (e.target.id === "selectKQuizMode") {
      state.kquizMode = e.target.value;
    } else if (e.target.id === "inputKQuizCount") {
      state.kquizCount = clampKotobaQuizCount(e.target.value);
      e.target.value = String(state.kquizCount);
    } else if (e.target.id === "selectKaiwaRate") {
      state.kaiwaRate = Number(e.target.value) || 1.0;
      state.prefs.speechRate = state.kaiwaRate;
      showQuotaBanner(persistPrefs(window.localStorage, state.prefs));
    } else if (e.target.id === "selectKaiwaMaleVoice") {
      state.kaiwaMaleURI = e.target.value;
      state.prefs.voiceMaleURI = e.target.value;
      showQuotaBanner(persistPrefs(window.localStorage, state.prefs));
    } else if (e.target.id === "selectKaiwaFemaleVoice") {
      state.kaiwaFemaleURI = e.target.value;
      state.prefs.voiceFemaleURI = e.target.value;
      showQuotaBanner(persistPrefs(window.localStorage, state.prefs));
    } else if (e.target.hasAttribute("data-final-bab")) {
      const setup = state.prefs.finalSetup;
      const b = Number(e.target.getAttribute("data-final-bab"));
      const set = new Set(setup.selectedBabs || []);
      if (e.target.checked) set.add(b);
      else set.delete(b);
      setup.selectedBabs = [...set].sort((a, x) => a - x);
      e.target.closest(".bab-check-card")?.classList.toggle("is-checked", e.target.checked);
      if (setup.syncMode === "quota") {
        const calc = Math.min(FINAL_HARD_CAP, setup.selectedBabs.length * (Number(setup.quotaPerBab) || 2));
        setup.totalDesired = calc;
        setup.totalInput = String(calc);
        const totalEl = $("inputFinalTotal");
        if (totalEl) totalEl.value = setup.totalInput;
      }
      persistPrefs(window.localStorage, state.prefs);
      updateFinalSetupLiveUI();
    }
  });
}

function initPwa() {
  const btnInstall = $("btnInstallPwa");
  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    state.deferredPrompt = event;
    if (btnInstall) btnInstall.hidden = false;
  });
  btnInstall?.addEventListener("click", async () => {
    if (!state.deferredPrompt) return;
    state.deferredPrompt.prompt();
    await state.deferredPrompt.userChoice;
    state.deferredPrompt = null;
    btnInstall.hidden = true;
  });
  if ("serviceWorker" in navigator) {
    // Sengaja TANPA auto-reload, paksa-aktif SW, atau update berkala.
    // Free hosting (Netlify) tidak boleh dibanjiri request dan pengguna tidak
    // boleh terkejut saat halaman tiba-tiba reload. Versi baru tetap terpakai
    // pada kunjungan/refresh berikutnya karena aset shell memakai network-first.
    const registerSw = () => {
      navigator.serviceWorker
        .register(`./sw.js?v=${ASSET_VERSION}`, { updateViaCache: "none" })
        .catch(() => {});
    };
    if (document.readyState === "complete") registerSw();
    else window.addEventListener("load", registerSw, { once: true });
  }
}

function init() {
  state.theme = loadTheme(window.localStorage);
  state.prefs = loadPrefs(window.localStorage);
  state.store = loadProfileStore(window.localStorage);

  state.kaiwaRate = Number(state.prefs.speechRate) || 1.0;
  state.kaiwaSwapGender = Boolean(state.prefs.voiceSwapGender);
  state.kaiwaMaleURI = state.prefs.voiceMaleURI || "";
  state.kaiwaFemaleURI = state.prefs.voiceFemaleURI || "";

  applyTheme(state.theme);
  applyReadingAid(state.prefs.readingAid);
  applyLegacyEditionToggle(state.prefs.includeLegacyEdition);

  bindEvents();
  initPwa();
  renderSidebar();

  // URL routing: baca hash lebih dulu, baru render halaman yang diminta.
  initRoute("#/");
  onRouteChange((parts) => {
    // Tes Akhir berjalan: rute saat ini di-push kembali supaya entri tujuan Back
    // tidak tertimpa, lalu openView() memunculkan konfirmasi keluar yang sudah ada.
    if (isFinalExamInProgress()) pushRoute(buildRouteFromState());
    applyRoute(parts);
  });
  applyRoute(currentRoute());

  mountN5PrereqGate({
    storage: window.localStorage,
    onPersistError: showQuotaBanner
  });

  // Sinyal ke core/boot-watchdog.js bahwa aplikasi berhasil boot.
  window.__N4_BOOTED__ = true;
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
