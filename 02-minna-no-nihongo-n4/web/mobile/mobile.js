import {
  ASSET_VERSION,
  BAB_RANGE,
  CHAPTER_QUIZ_MAX,
  MOBILE_TAB_META,
  READING_AID_MODES
} from "../core/config.js";
import { canSwitchToDesktop, detectDeviceProfile, isMobileTabAllowed } from "../core/device.js";
import { filterTestablePool, isLegacyOnlyItem } from "../core/edition.js";
import { inferKotobaEmoji, KOTOBA_EMOJI_SIZES } from "../core/emot-visual.js";
import { clampChapterQuizCount, sampleChapterQuizQuestions } from "../core/final-exam.js";
import { editionBadgeHtml, escapeHtml, renderFuriganaHtml, stripFuriganaForTts } from "../core/furigana.js";
import { mountN5PrereqGate } from "../core/prereq-gate.js";
import {
  build as buildRoute,
  current as currentRoute,
  init as initRoute,
  onChange as onRouteChange,
  push as pushRoute,
  replace as replaceRoute
} from "../core/router.js";
import {
  loadPrefs,
  loadProfileStore,
  loadTheme,
  persistPrefs,
  persistProfileStore,
  persistTheme,
  recordKanjiWriteProgress,
  recordProfileHistory,
  upsertBestScore
} from "../core/store.js";
import { ensureKanjiWriterAssets, createStrokeWriterSession } from "../core/kanji-writer.js";
import {
  buildKanjiDrillQuestion,
  buildLoopedDeck,
  filterKotobaPool,
  queueRequeueItem,
  sanitizeKotobaPoolFilter,
  sanitizeLoopTarget
} from "../core/drill-engine.js";
import { getQuestionQuickAnswer, renderOptionBreakdownHtml } from "../core/question-explain.js";
import {
  MAX_FLASHCARD_REQUEUE,
  buildKanjiQuizQuestions,
  buildKotobaQuizQuestions,
  clampKotobaQuizCount,
  createFlashcardSession,
  gradeFlashcard,
  isRecallAnswerCorrect,
  orderKotobaEd2First
} from "../core/study-engines.js";
import {
  KAIWA_TIMING,
  computeSafetyTimeoutMs,
  describeVoiceRouterStatus,
  extractKaiwaTtsText,
  resolveJapaneseVoice
} from "../core/voice-router.js";

const ACTIVE_MAX_BAB = 50;
const AID_SHORT = { furigana: "あ", kanji_only: "漢", romaji: "Ab" };

const state = {
  theme: "dark",
  prefs: null,
  store: null,
  tab: "kotoba",
  bab: BAB_RANGE.MIN,
  kotobaSearch: "",
  kotobaShowLegacy: false,
  kotobaPoolFilter: "all", // "all" | "unmastered" | "mastered" | "review"
  kotobaMode: "flip", // "flip" | "list" | "flash"
  kotobaWave: "10",
  kotobaBatchSize: "10", // "5" | "10" | "15" | "all"
  kotobaGridPage: 0,
  kotobaFlippedMap: {},
  kotobaFlipDir: "jp2id", // "jp2id" | "id2jp"
  kotobaAutoAudio: false,
  kotobaRomajiMode: "on", // "on" | "back" | "off"
  kotobaSettingsOpen: false,
  kotobaShuffledOrder: null,
  kotobaTableHideMeaning: false,
  kotobaTableRevealed: {},
  flashSession: null,
  kquizScope: "chapter", // "chapter" | "unmastered" | "review" | "all"
  kquizCount: 10,
  kquizMode: "mcq", // "mcq" | "recall" | "mixed"
  kquiz: null,
  mquiz: null,
  mquizModeTag: "flash", // "flash" (10-15) | "rapid" (20-25)
  mquizLimit: 15,
  kanjiBab: "all",
  kanjiSubMode: "cards", // "cards" | "write" | "drill"
  kanjiQuiz: null,
  kanjiRevealed: new Set(),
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
  kanjiWriteRenderToken: 0,
  kanjiDrillMode: "kanji2arti",
  kanjiDrillBabs: [26],
  kanjiDrillLoop: 1,
  kanjiDrillCustomLoop: 3,
  kanjiDrillHideClue: false,
  kanjiDrillSession: null,
  refCategory: "all", // "all" | "rambu" | "administrasi" | "komunikasi" | "survive" | "mensetsu"
  refSubView: "list", // "list" | "fondasi" | "stats"
  mensetsuCategory: "all",
  refSearch: "",
  kaiwaStyle: "formal", // "formal" | "casual" | "situasi"
  kaiwaSituasiIdx: 0,
  kaiwaQuiz: null,
  kaiwaListenRepeat: false,
  kaiwaMuteGender: "off",
  kaiwaHideId: false,
  kaiwaActiveId: null,
  kaiwaStatus: "",
  kaiwaTimer: null,
  kaiwaToken: 0,
  deferredPrompt: null
};

const $ = (id) => document.getElementById(id);

// ===== URL ROUTING (hash) =====
// Rute Mobile:
//   #/kotoba/26 · #/kquiz/26 · #/modul/26 · #/kaiwa/26
//   #/refs[/<kategori>] · #/kanji[/26]
// Rute PC (#/bab/26/quiz, #/lab, #/tes-akhir) tetap diterima dan dipetakan ke
// tab terdekat, supaya deep link yang dibuka di HP tidak nyasar.
let applyingRoute = true;
const REF_CATEGORIES = ["all", "rambu", "administrasi", "komunikasi", "survive", "mensetsu"];

function clampRouteBab(value) {
  const num = Number(value);
  if (!Number.isFinite(num)) return BAB_RANGE.MIN;
  return Math.max(BAB_RANGE.MIN, Math.min(BAB_RANGE.MAX, Math.round(num)));
}

function buildRouteFromState() {
  if (state.tab === "mquiz") return buildRoute(["modul", state.bab]);
  if (state.tab === "kaiwa") return buildRoute(["kaiwa", state.bab]);
  if (state.tab === "refs") {
    return buildRoute(state.refCategory && state.refCategory !== "all" ? ["refs", state.refCategory] : ["refs"]);
  }
  if (state.tab === "kanji") {
    return buildRoute(state.kanjiBab && state.kanjiBab !== "all" ? ["kanji", state.kanjiBab] : ["kanji"]);
  }
  if (state.tab === "kquiz") return buildRoute(["kquiz", state.bab]);
  return buildRoute(["kotoba", state.bab]);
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

/** Ganti bab + bersihkan sesi, sama seperti select bab manual. */
function setBabRoute(value) {
  const next = clampRouteBab(value);
  if (state.bab === next) return;
  stopSpeech();
  state.bab = next;
  state.flashSession = null;
  state.kquiz = null;
  state.mquiz = null;
  state.kaiwaQuiz = null;
  state.kotobaShowLegacy = false;
  state.kotobaSearch = "";
  state.kotobaGridPage = 0;
  state.kotobaFlippedMap = {};
  state.kotobaShuffledOrder = null;
  state.kotobaTableRevealed = {};
}

/** Pindah tab tanpa membangun ulang tampilan bila tab-nya sudah aktif. */
function goTab(tab) {
  if (state.tab === tab) {
    renderTab();
    return;
  }
  switchTab(tab);
}

function applyRoute(parts) {
  const p = Array.isArray(parts) ? parts : [];
  const head = String(p[0] || "").toLowerCase();
  applyingRoute = true;
  try {
    if (head === "modul") {
      setBabRoute(p[1]);
      goTab("mquiz");
    } else if (head === "kaiwa") {
      setBabRoute(p[1]);
      goTab("kaiwa");
    } else if (head === "kotoba") {
      setBabRoute(p[1]);
      goTab("kotoba");
    } else if (head === "kquiz") {
      setBabRoute(p[1]);
      goTab("kquiz");
    } else if (head === "bab") {
      // Padanan rute PC: materi/lab/dokkai tidak ada di Mobile -> tab Kotoba.
      setBabRoute(p[1]);
      if (p[2] === "kaiwa") goTab("kaiwa");
      else if (p[2] === "quiz") goTab("mquiz");
      else goTab("kotoba");
    } else if (head === "refs") {
      state.refSubView = "list";
      state.refCategory = REF_CATEGORIES.includes(p[1]) ? p[1] : "all";
      goTab("refs");
    } else if (head === "fondasi") {
      state.refSubView = "fondasi";
      goTab("refs");
    } else if (head === "stats") {
      state.refSubView = "stats";
      goTab("refs");
    } else if (head === "kanji") {
      const raw = p[1];
      const num = Number(raw);
      state.kanjiBab =
        raw === undefined || raw === "all" || !Number.isFinite(num) ? "all" : String(clampRouteBab(num));
      state.kanjiQuiz = null;
      goTab("kanji");
    } else {
      // Termasuk #/lab & #/tes-akhir (khusus PC) -> tab Kotoba.
      goTab("kotoba");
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

function getKotobaRaw(bab) {
  return (window.MNN_N4_KOTOBA && window.MNN_N4_KOTOBA[String(bab)]) || [];
}

function getAllKotobaRaw() {
  const out = [];
  for (let b = BAB_RANGE.MIN; b <= ACTIVE_MAX_BAB; b++) out.push(...getKotobaRaw(b));
  return out;
}

function getKotoba(bab) {
  return filterTestablePool(getKotobaRaw(bab), { includeLegacyEdition: state.prefs.includeLegacyEdition });
}

function getBank(bab) {
  const raw = (window.MNN_N4_BANK && window.MNN_N4_BANK[String(bab)]) || [];
  return filterTestablePool(raw, { includeLegacyEdition: state.prefs.includeLegacyEdition });
}

function renderMobileExplainBox(q, pickedIdx, { showRomaji = true } = {}) {
  if (!q) return "";
  const hasPicked = pickedIdx !== undefined && pickedIdx !== null;
  const isWrong = hasPicked && pickedIdx !== q.answer;
  const qa = getQuestionQuickAnswer(q);
  const breakdown = renderOptionBreakdownHtml(q, pickedIdx, { clsPrefix: "m-opt-exp", showRomaji });
  return `
    <div class="m-explain ${isWrong ? "is-wrong-state" : ""}">
      ${qa ? `<div class="m-quick-answer">⚡ <strong>Jawaban Cepat:</strong> ${renderFuriganaHtml(qa)}</div>` : ""}
      <div style="margin-top:4px;"><strong>Pembahasan:</strong> ${renderFuriganaHtml(q.explain || "")}</div>
      ${
        breakdown
          ? `<details class="m-explain-breakdown" ${isWrong ? "open" : ""}>
              <summary>${isWrong ? "🔍 Analisis A / B / C / D (dibuka otomatis)" : "🔍 Lihat Analisis Opsi A / B / C / D"}</summary>
              ${breakdown}
            </details>`
          : ""
      }
    </div>
  `;
}

function extractKanjiChars(text) {
  const hits = String(text || "").match(/[\u4e00-\u9faf\u3400-\u4dbf]/g) || [];
  return [...new Set(hits)];
}

function getMobileKanjiWritePool(dataset = state.kanjiWriteDataset, selectedBabs = state.kanjiWriteBabs) {
  if (!Array.isArray(selectedBabs) || selectedBabs.length === 0) return [];
  const wantedBabs = new Set(selectedBabs.map(Number));
  const strokes = window.MNN_N4_KANJI_STROKES || {};
  const strokesLoaded = Object.keys(strokes).length > 0;
  if (dataset === "kotoba") {
    const out = [];
    const seen = new Set();
    for (let b = BAB_RANGE.MIN; b <= ACTIVE_MAX_BAB; b++) {
      if (!wantedBabs.has(b)) continue;
      for (const w of getKotobaRaw(b)) {
        for (const ch of extractKanjiChars(w.kanji || "")) {
          if (seen.has(ch)) continue;
          seen.add(ch);
          out.push({
            id: `mkw_${b}_${ch}`,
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

function advanceMobileKanjiWriteCard() {
  const ses = state.kanjiWriteSession;
  if (!ses) return;
  if (ses.idx + 1 >= ses.deck.length) {
    if (sanitizeLoopTarget(ses.loopTarget) === 0 && ses.baseItems.length > 0) {
      ses.round = (ses.round || 1) + 1;
      ses.deck = buildLoopedDeck(ses.baseItems, 1);
      ses.idx = 0;
      ses.charCompleted = false;
      ses.mistakes = 0;
      state.kanjiWriteStatus = `Putaran Infinite #${ses.round}!`;
      renderTab();
      return;
    }
    ses.finished = true;
    const prof = getActiveProfile();
    recordProfileHistory(prof, {
      kind: "kanji_write",
      scope: `${state.kanjiWriteDataset}`,
      label: `Tulis Kanji Mobile (${ses.deck.length} kartu)`,
      correct: ses.passedCount || 0,
      total: ses.deck.length
    });
    showQuotaBanner(persistProfileStore(window.localStorage, state.store));
    renderTab();
    return;
  }
  ses.idx += 1;
  ses.charCompleted = false;
  ses.mistakes = 0;
  state.kanjiWriteStatus = "";
  renderTab();
}

function buildMobileQuizHandlers(cur, ses) {
  return {
    onMistake: () => {
      ses.mistakes = (ses.mistakes || 0) + 1;
      const el = $("mKanjiWriteStatus");
      if (el) {
        el.textContent = ses.mistakes >= 3
          ? `💡 Salah ${ses.mistakes}× — petunjuk goresan aktif!`
          : `✕ Goresan kurang pas (${ses.mistakes}/3 hint)`;
      }
    },
    onComplete: () => {
      ses.charCompleted = true;
      ses.passedCount = (ses.passedCount || 0) + 1;
      const prof = getActiveProfile();
      recordKanjiWriteProgress(prof, cur.kanji, ses.mistakes || 0);
      if (ses.practiceMode === "hafalan" && (ses.mistakes || 0) >= 3) {
        queueRequeueItem(ses.deck, ses.idx, cur, 2);
        state.kanjiWriteStatus = `✅ ${cur.kanji} selesai (salah ${ses.mistakes}×, diulang +2 kartu).`;
      } else {
        state.kanjiWriteStatus = `🎉 Mantap! ${cur.kanji} selesai (salah ${ses.mistakes || 0}×).`;
      }
      showQuotaBanner(persistProfileStore(window.localStorage, state.store));
      const el = $("mKanjiWriteStatus");
      if (el) el.textContent = state.kanjiWriteStatus;
      const nextBtn = $("btnMobKanjiWriteNext");
      if (nextBtn) nextBtn.disabled = false;
    }
  };
}

async function mountMobileKanjiWriter(autoAnimate = false) {
  const stageEl = $("mKanjiWriteStage");
  const ses = state.kanjiWriteSession;
  if (!stageEl || !ses || ses.finished) return;
  const cur = ses.deck[ses.idx];
  if (!cur) return;
  const token = (state.kanjiWriteRenderToken = (state.kanjiWriteRenderToken || 0) + 1);
  stageEl.innerHTML = `<div style="font-size:12px;">Memuat goresan ${escapeHtml(cur.kanji)}...</div>`;
  try {
    const assets = await ensureKanjiWriterAssets({ basePath: ".." });
    if (state.kanjiWriteRenderToken !== token || !$("mKanjiWriteStage")) return;
    const charData = assets.strokes[cur.kanji];
    if (!charData) {
      stageEl.innerHTML = `<div class="m-explain">Data goresan 「${escapeHtml(cur.kanji)}」 tidak ada offline.</div>`;
      return;
    }
    const isTest = ses.practiceMode === "test";
    const writer = createStrokeWriterSession(stageEl, cur.kanji, charData, {
      size: 220,
      showOutline: isTest ? false : state.kanjiWriteShowOutline,
      leniency: Number(state.kanjiWriteLeniency) || 1.3,
      showHintAfterMisses: 3
    });
    if (!writer) return;
    if (autoAnimate) {
      writer.animateCharacter({
        onComplete: () => {
          if (state.kanjiWriteRenderToken === token) writer.quiz(buildMobileQuizHandlers(cur, ses));
        }
      });
    } else {
      writer.quiz(buildMobileQuizHandlers(cur, ses));
    }
  } catch (err) {
    if ($("mKanjiWriteStage")) {
      $("mKanjiWriteStage").innerHTML = `<div class="m-explain">Gagal memuat hanzi-writer: ${escapeHtml(err?.message || "")}</div>`;
    }
  }
}

function stopSpeech() {
  state.kaiwaToken += 1;
  if (state.kaiwaTimer) {
    clearTimeout(state.kaiwaTimer);
    state.kaiwaTimer = null;
  }
  state.kaiwaActiveId = null;
  state.kaiwaStatus = "";
  if ("speechSynthesis" in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
  }
}

function speakJa(text, { gender = "neutral", slot = 0, tempo = "normal" } = {}) {
  if (!("speechSynthesis" in window)) return;
  stopSpeech();
  const clean = extractKaiwaTtsText(text);
  if (!clean) return;
  const token = state.kaiwaToken;
  const voices = window.speechSynthesis.getVoices?.() || [];
  const resolved = resolveJapaneseVoice(voices, { gender, slot, tempo });
  const utter = new SpeechSynthesisUtterance(clean);
  utter.lang = "ja-JP";
  utter.rate = resolved.rate;
  utter.pitch = resolved.pitch;
  if (resolved.voice) utter.voice = resolved.voice;
  const done = () => {
    if (state.kaiwaToken !== token) return;
    if (state.kaiwaTimer) {
      clearTimeout(state.kaiwaTimer);
      state.kaiwaTimer = null;
    }
  };
  state.kaiwaTimer = setTimeout(done, computeSafetyTimeoutMs(clean, resolved.rate));
  utter.onend = done;
  utter.onerror = done;
  window.speechSynthesis.speak(utter);
}

function playMobileKaiwa(kaiwa) {
  if (!kaiwa) return;
  stopSpeech();
  const token = state.kaiwaToken;
  const roleMap = new Map();
  const slots = { male: 0, female: 0, neutral: 0 };
  (kaiwa.roles || []).forEach((r) => {
    const g = r.gender === "male" || r.gender === "female" ? r.gender : "neutral";
    roleMap.set(r.id, { ...r, slot: slots[g]++ });
  });
  const withIntro = state.prefs?.kaiwaWithIntro !== false;
  const queue = [];
  if (withIntro && kaiwa.intro) queue.push({ id: "intro", isDialog: false, entry: kaiwa.intro, gender: "female", slot: 0, tempo: "tenang" });
  (kaiwa.lines || []).forEach((l, i) => {
    const r = roleMap.get(l.speakerId);
    queue.push({ id: `line-${i}`, isDialog: true, entry: l, gender: l.gender || r?.gender || "neutral", slot: r?.slot || 0, tempo: r?.tempo || "normal" });
  });
  if (withIntro && kaiwa.outro) queue.push({ id: "outro", isDialog: false, entry: kaiwa.outro, gender: "female", slot: 0, tempo: "tenang" });

  let cursor = 0;
  const step = () => {
    if (state.kaiwaToken !== token) return;
    if (cursor >= queue.length) {
      stopSpeech();
      renderTab();
      return;
    }
    const item = queue[cursor++];
    state.kaiwaActiveId = item.id;
    const isMuted = item.isDialog && state.kaiwaMuteGender !== "off" && item.gender === state.kaiwaMuteGender;
    const clean = extractKaiwaTtsText(item.entry);

    const next = () => {
      if (state.kaiwaToken !== token) return;
      if (item.isDialog && state.kaiwaListenRepeat) {
        state.kaiwaStatus = "🔁 Tirukan (4 detik)...";
        renderTab();
        state.kaiwaTimer = setTimeout(step, KAIWA_TIMING.LISTEN_REPEAT_PAUSE_MS);
      } else {
        state.kaiwaTimer = setTimeout(step, KAIWA_TIMING.NORMAL_GAP_MS);
      }
    };

    if (isMuted || !("speechSynthesis" in window) || !clean) {
      state.kaiwaStatus = isMuted ? "🎭 Giliran Anda membaca (hening 2,6 dtk)..." : "";
      renderTab();
      state.kaiwaTimer = setTimeout(step, isMuted ? KAIWA_TIMING.MUTED_GENDER_SILENCE_MS : KAIWA_TIMING.NORMAL_GAP_MS);
      return;
    }

    const voices = window.speechSynthesis.getVoices?.() || [];
    const resolved = resolveJapaneseVoice(voices, { gender: item.gender, slot: item.slot, tempo: item.tempo });
    state.kaiwaStatus = `🔊 ${resolved.label}`;
    renderTab();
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
      next();
    };
    state.kaiwaTimer = setTimeout(done, computeSafetyTimeoutMs(clean, resolved.rate));
    utter.onend = done;
    utter.onerror = done;
    window.speechSynthesis.speak(utter);
  };
  step();
}

function shuffleCopy(list) {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function showQuotaBanner(res) {
  const banner = $("mQuotaBanner");
  if (!banner) return;
  if (!res || res.ok) {
    banner.hidden = true;
    banner.textContent = "";
    return;
  }
  banner.hidden = false;
  banner.textContent = res.message || "Gagal menyimpan progres lokal.";
}

function babOptionsHtml(selectedBab) {
  const opts = [];
  for (let b = BAB_RANGE.MIN; b <= ACTIVE_MAX_BAB; b++) {
    opts.push(`<option value="${b}" ${Number(selectedBab) === b ? "selected" : ""}>Bab ${b}</option>`);
  }
  return opts.join("");
}

function syncChrome() {
  document.documentElement.setAttribute("data-theme", state.theme);
  document.body.setAttribute("data-reading-aid", state.prefs.readingAid);

  const btnTheme = $("btnMobTheme");
  if (btnTheme) btnTheme.textContent = state.theme === "dark" ? "🌙" : "☀️";
  const btnAid = $("btnMobReadingAid");
  if (btnAid) btnAid.textContent = AID_SHORT[state.prefs.readingAid] || "あ";
  const btnEd = $("btnMobLegacyEdition");
  if (btnEd) {
    btnEd.textContent = state.prefs.includeLegacyEdition ? "Ed1+2" : "Ed2";
    btnEd.setAttribute("aria-pressed", String(state.prefs.includeLegacyEdition));
    btnEd.classList.toggle("m-top-pill-warn", state.prefs.includeLegacyEdition);
  }
  const meta = MOBILE_TAB_META[state.tab];
  const sub = $("mHeaderSub");
  if (sub && meta) sub.textContent = meta.subtitle || "";

  const hardPhone = detectDeviceProfile().isHardPhone;
  const btnPc = $("btnMobPcMode");
  if (btnPc) btnPc.hidden = hardPhone;
  const btnBannerPc = $("btnBannerGoPc");
  if (btnBannerPc) btnBannerPc.hidden = hardPhone;

  document.querySelectorAll("[data-mtab]").forEach((btn) => {
    btn.classList.toggle("is-active", btn.getAttribute("data-mtab") === state.tab);
  });
}

function mobEmojiSize() {
  const s = state.prefs?.kotobaEmojiSize;
  return KOTOBA_EMOJI_SIZES.includes(s) ? s : "large";
}

function mobEmojiHtml(card, extraClass = "") {
  const size = mobEmojiSize();
  if (size === "off") return "";
  const emoji = inferKotobaEmoji(card);
  if (!emoji) return "";
  const cls = size === "large" ? "m-emoji-lg" : "m-emoji-md";
  return `<span class="m-emoji ${cls} ${extraClass}" aria-hidden="true">${emoji}</span>`;
}

function mobEmojiChipsHtml() {
  const active = mobEmojiSize();
  return KOTOBA_EMOJI_SIZES.map((s) => `<button type="button" class="m-chip ${active === s ? "is-active" : ""}" data-memoji="${s}">${s === "large" ? "😀 Gede" : s === "normal" ? "🙂 Normal" : "🚫 OFF"}</button>`).join("");
}

function getMobOrderedKotobaList(visibleList) {
  if (!Array.isArray(state.kotobaShuffledOrder) || state.kotobaShuffledOrder.length === 0) return visibleList;
  const orderMap = new Map(state.kotobaShuffledOrder.map((id, i) => [id, i]));
  return [...visibleList].sort((a, b) => (orderMap.get(a.id) ?? 9999) - (orderMap.get(b.id) ?? 9999));
}

function getMobFilteredGridPool() {
  const rawList = orderKotobaEd2First(getKotobaRaw(state.bab));
  const testable = getKotoba(state.bab);
  const visibleList = getMobOrderedKotobaList(state.kotobaShowLegacy ? rawList : testable);
  const prof = getActiveProfile();
  const mSet = new Set(prof.kotoba?.masteredIds || []);
  const rSet = new Set(prof.kotoba?.reviewIds || []);
  const poolStats = filterKotobaPool(visibleList, state.kotobaPoolFilter, mSet, rSet);
  const q = state.kotobaSearch.trim().toLowerCase();
  const filtered = q
    ? poolStats.filtered.filter((w) => [w.kana, w.kanji, w.romaji, w.arti].some((f) => String(f || "").toLowerCase().includes(q)))
    : poolStats.filtered;
  const batchRaw = String(state.kotobaBatchSize || "10");
  const perPage = batchRaw === "all" ? Math.max(1, filtered.length) : Math.max(5, Number(batchRaw) || 10);
  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const page = Math.max(0, Math.min(totalPages - 1, state.kotobaGridPage || 0));
  state.kotobaGridPage = page;
  const visible = filtered.slice(page * perPage, page * perPage + perPage);
  return { rawList, testable, visibleList, poolStats, filtered, visible, page, totalPages, perPage };
}

function renderKotobaTab() {
  const rawList = orderKotobaEd2First(getKotobaRaw(state.bab));
  const testable = getKotoba(state.bab);
  const legacyCount = Math.max(0, rawList.length - testable.length);
  const visibleList = getMobOrderedKotobaList(state.kotobaShowLegacy ? rawList : testable);
  const prof = getActiveProfile();
  const kStats = prof.kotoba || {};
  const masteredSet = new Set(kStats.masteredIds || []);
  const reviewSet = new Set(kStats.reviewIds || []);
  const poolStats = filterKotobaPool(visibleList, state.kotobaPoolFilter, masteredSet, reviewSet);
  const masteredInBab = visibleList.filter((w) => masteredSet.has(w.id)).length;
  const pct = visibleList.length ? Math.round((masteredInBab / visibleList.length) * 100) : 0;
  const activeMode = state.kotobaMode || "flip";

  const settingsDrawerHtml = state.kotobaSettingsOpen
    ? `
      <div class="m-settings-grid">
        <div class="m-setting-group">
          <span class="m-setting-label">😀 Emot Visual</span>
          <div class="m-chip-row">
            ${mobEmojiChipsHtml()}
          </div>
        </div>
        <div class="m-setting-group">
          <span class="m-setting-label">Romaji &amp; Audio</span>
          <div class="m-chip-row">
            ${[["on", "Romaji: ON"], ["back", "Intip"], ["off", "OFF"]].map(([m, l]) => `<button type="button" class="m-chip ${state.kotobaRomajiMode === m ? "is-active" : ""}" data-mkromaji="${m}">${l}</button>`).join("")}
            <button type="button" class="m-chip ${state.kotobaAutoAudio ? "is-active" : ""}" id="btnMobAutoAudio">🔊 Auto: ${state.kotobaAutoAudio ? "ON" : "OFF"}</button>
            ${legacyCount > 0 ? `<button type="button" class="m-chip ${state.kotobaShowLegacy ? "is-active" : ""}" id="btnMobToggleLegacy">${state.kotobaShowLegacy ? "🙈 Tutup Ed.1" : `📦 Ed.1 (${legacyCount})`}</button>` : ""}
          </div>
        </div>
      </div>
    `
    : "";

  const headerHtml = `
    <article class="m-controls-card">
      <div class="m-row-between">
        <select id="mSelectBab" class="m-select" aria-label="Pilih Bab Kotoba">${babOptionsHtml(state.bab)}</select>
        <button type="button" class="m-btn-soft" id="btnMobShuffleKotoba" style="min-height:38px;padding:6px 10px;">🔀 Acak</button>
        <button type="button" class="m-btn-soft ${state.kotobaSettingsOpen ? "is-active" : ""}" id="btnMobKotobaSettings" style="min-height:38px;padding:6px 10px;">⚙️</button>
      </div>

      <div class="m-progress-wrap">
        <div class="m-row-between" style="font-size:12px;font-weight:700;">
          <span>Hafal Bab ${state.bab}: ${masteredInBab}/${visibleList.length} kata (${pct}%)</span>
          <span>🔥 ${kStats.bestStreak || 0}</span>
        </div>
        <div class="m-progress-track"><div class="m-progress-fill" style="width:${pct}%"></div></div>
      </div>

      <div class="m-mode-rail" role="tablist" aria-label="Mode Hafalan Kotoba">
        <button type="button" class="m-mode-btn ${activeMode === "flip" ? "is-active" : ""}" data-mkotoba-mode="flip">🃏 Flip Grid</button>
        <button type="button" class="m-mode-btn ${activeMode === "list" ? "is-active" : ""}" data-mkotoba-mode="list">📋 Daftar</button>
        <button type="button" class="m-mode-btn ${activeMode === "flash" ? "is-active" : ""}" data-mkotoba-mode="flash">👆 1-Kartu</button>
      </div>

      <div class="m-chip-row" aria-label="Filter Status Kotoba">
        <button type="button" class="m-chip ${poolStats.mode === "all" ? "is-active" : ""}" data-mkpool="all">Semua (${poolStats.counts.all})</button>
        <button type="button" class="m-chip ${poolStats.mode === "unmastered" ? "is-active" : ""}" data-mkpool="unmastered">🎯 Belum (${poolStats.counts.unmastered})</button>
        <button type="button" class="m-chip ${poolStats.mode === "mastered" ? "is-active" : ""}" data-mkpool="mastered">✅ Hafal (${poolStats.counts.mastered || 0})</button>
        <button type="button" class="m-chip ${poolStats.mode === "review" ? "is-active" : ""}" data-mkpool="review">🔁 Ulang (${poolStats.counts.review})</button>
      </div>

      ${settingsDrawerHtml}
    </article>
  `;

  if (activeMode === "flash") {
    const fs = state.flashSession;
    if (!fs) {
      const flashSourceCount = poolStats.mode !== "all" && poolStats.filtered.length ? poolStats.filtered.length : testable.length;
      return `
        ${headerHtml}
        <article class="m-card">
          <div class="m-row-between" style="margin-bottom:10px;">
            <select id="mSelectWave" class="m-select">
              ${["5", "10", "15", "all"].map((w) => `<option value="${w}" ${state.kotobaWave === w ? "selected" : ""}>${w === "all" ? `Semua (${flashSourceCount})` : `${w} Kartu`}</option>`).join("")}
            </select>
          </div>
          <p style="font-size:12.5px;">Mode 1-Kartu bergiliran (ulang maks ${MAX_FLASHCARD_REQUEUE}× bila Belum Hafal). Gunakan tab <strong>🃏 Flip Grid</strong> di atas untuk belajar 5/10/15 kartu sekaligus.</p>
          <button type="button" class="m-btn-primary" id="btnStartMobileFlash" style="margin-top:10px;width:100%;">Mulai 1-Kartu Bab ${state.bab}</button>
        </article>
      `;
    }
    if (fs.finished) {
      return `
        ${headerHtml}
        <article class="m-card">
          <h2>Gelombang Selesai!</h2>
          <p>Hafal: ${fs.masteredIds.length} · Perlu ulang: ${fs.reviewIds.length}</p>
          <button type="button" class="m-btn-primary" id="btnStartMobileFlash" style="margin-top:12px;width:100%;">Gelombang Baru</button>
        </article>
      `;
    }
    const card = fs.queue[fs.cursor];
    const jp = card.kanji || card.kana;
    const req = fs.requeueCounts[card.id] || 0;
    return `
      <article class="m-card">
        <div class="m-row-between" style="margin-bottom:8px;">
          <span class="m-ed-pill is-ed2">${fs.cursor + 1}/${fs.queue.length}${req > 0 ? ` · Ulang #${req}` : ""}</span>
          <button type="button" class="m-top-pill" id="btnResetMobileFlash">Tutup</button>
        </div>
        <div class="m-flash-card" id="mobileFlashCard">
          ${
            fs.flipped
              ? `${mobEmojiHtml(card, "m-emoji-flash")}
                 <div style="font-size:18px;font-weight:700;">${escapeHtml(card.arti)}</div>
                 <div class="m-jp">${renderFuriganaHtml(jp)}</div>
                 <div class="romaji">${escapeHtml(card.romaji || "")}</div>`
              : `${mobEmojiHtml(card, "m-emoji-flash")}
                 <div class="m-jp" style="font-size:26px;">${renderFuriganaHtml(jp)}</div>
                 <div class="romaji">${escapeHtml(card.romaji || "")}</div>
                 <p style="font-size:12px;">Ketuk kartu untuk balik arti</p>`
          }
        </div>
        <div class="m-row-between" style="margin-top:10px;">
          <button type="button" class="m-top-pill" data-mspeak="${escapeHtml(jp)}">🔊</button>
          <div style="display:flex;gap:6px;">
            <button type="button" class="m-btn-soft" id="btnMobFlashMiss">Belum Hafal</button>
            <button type="button" class="m-btn-primary" id="btnMobFlashHit">Hafal ✓</button>
          </div>
        </div>
      </article>
    `;
  }

  const q = state.kotobaSearch.trim().toLowerCase();
  const list = q
    ? poolStats.filtered.filter((w) => [w.kana, w.kanji, w.romaji, w.arti].some((f) => String(f || "").toLowerCase().includes(q)))
    : poolStats.filtered;

  if (activeMode === "flip") {
    const batchRaw = String(state.kotobaBatchSize || "10");
    const perPage = batchRaw === "all" ? Math.max(1, list.length) : Math.max(5, Number(batchRaw) || 10);
    const totalPages = Math.max(1, Math.ceil(list.length / perPage));
    const page = Math.max(0, Math.min(totalPages - 1, state.kotobaGridPage || 0));
    state.kotobaGridPage = page;
    const visible = list.slice(page * perPage, page * perPage + perPage);
    const frontIsJp = state.kotobaFlipDir !== "id2jp";
    const showFrontRomaji = state.kotobaRomajiMode === "on";
    const showBackRomaji = state.kotobaRomajiMode !== "off";
    const allOpen = visible.length > 0 && visible.every((w) => !!state.kotobaFlippedMap[w.id]);
    const waveMastered = visible.length > 0 && visible.every((w) => masteredSet.has(w.id));
    const nextWaveCount = Math.min(perPage, Math.max(0, list.length - (page + 1) * perPage));

    const gridControls = `
      <article class="m-card" style="display:flex;flex-direction:column;gap:8px;">
        <div class="m-chip-row" aria-label="Pilih Jumlah Kartu">
          ${[["5", "🎯 5"], ["10", "10 Kartu"], ["15", "15 Kartu"], ["all", `Semua (${list.length})`]].map(([v, l]) => `
            <button type="button" class="m-chip ${batchRaw === v ? "is-active" : ""}" data-mkbatch="${v}">${l}</button>
          `).join("")}
        </div>
        <div class="m-chip-row">
          <button type="button" class="m-chip ${frontIsJp ? "is-active" : ""}" data-mkflip-dir="jp2id">🇯🇵→🇮🇩</button>
          <button type="button" class="m-chip ${!frontIsJp ? "is-active" : ""}" data-mkflip-dir="id2jp">🇮🇩→🇯🇵</button>
          <button type="button" class="m-chip" id="btnMobFlipAllOpen">${allOpen ? "🙈 Tutup Semua" : "👀 Buka Semua"}</button>
          <button type="button" class="m-chip" id="btnMobFlipAllClose">↺ Balik</button>
        </div>
        <input type="search" id="mSearchKotoba" class="m-search" placeholder="🔍 Cari kana / kanji / romaji / arti..." value="${escapeHtml(state.kotobaSearch)}">
        ${poolStats.counts.unmastered > 0 ? `<button type="button" class="m-btn-primary" id="btnMobQuizUnmastered" style="width:100%;">🎯 Uji ${poolStats.counts.unmastered} Kata Belum Hafal</button>` : ""}
      </article>
    `;

    const waveBanner = waveMastered
      ? `
        <div class="m-wave-banner">
          <span>🎉 Mantap! Semua ${visible.length} kartu di kelompok ini sudah hafal.</span>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            ${page + 1 < totalPages ? `<button type="button" class="m-btn-primary" id="btnMobNextWaveBanner">⏭️ Lanjut ${nextWaveCount} Berikutnya →</button>` : ""}
            <button type="button" class="m-btn-soft" id="btnMobDoneGoQuiz">⚡ Uji di Kuis Kotoba</button>
          </div>
        </div>
      `
      : "";

    const multiCards = visible.length === 0
      ? `<article class="m-card" style="text-align:center;"><p>Tidak ada kartu cocok pada filter ini.</p><button type="button" class="m-btn-primary" id="btnMobResetKotobaFilter" style="margin-top:8px;">Tampilkan Semua (${poolStats.counts.all})</button></article>`
      : `<div class="m-multi-grid">
          ${visible.map((w) => {
            const flipped = Boolean(state.kotobaFlippedMap[w.id]);
            const isM = masteredSet.has(w.id);
            const isR = !isM && reviewSet.has(w.id);
            const jp = w.kanji || w.kana;
            const kChars = extractKanjiChars(w.kanji || "");
            return `
              <article class="m-multi-card ${flipped ? "is-flipped" : ""} ${isM ? "is-mastered" : isR ? "is-review" : ""} ${isLegacyOnlyItem(w) ? "is-ed1-archive" : ""}">
                <div class="m-multi-face" role="button" tabindex="0" data-mkcard-flip="${escapeHtml(w.id)}" aria-pressed="${flipped}">
                  <div class="m-multi-top">
                    <span>${isM ? "✅ Hafal" : isR ? "🔁 Ulang" : `Bab ${w.bab}`} ${editionBadgeHtml(w, "m-ed-pill")}</span>
                    <button type="button" class="m-top-pill" data-mspeak="${escapeHtml(jp)}" aria-label="Audio">🔊</button>
                  </div>
                  ${mobEmojiHtml(w)}
                  ${
                    !flipped
                      ? frontIsJp
                        ? `
                          <div class="m-multi-jp">${renderFuriganaHtml(jp)}</div>
                          ${w.kanji && w.kanji !== w.kana ? `<div style="font-size:12.5px;color:var(--color-ink-muted);">${escapeHtml(w.kana)}</div>` : ""}
                          ${showFrontRomaji ? `<div class="romaji">${escapeHtml(w.romaji || "")}</div>` : ""}
                        `
                        : `<div class="m-multi-arti">${escapeHtml(w.arti || "")}</div>`
                      : `
                        <div class="m-multi-jp">${renderFuriganaHtml(jp)}</div>
                        ${w.kanji && w.kanji !== w.kana ? `<div style="font-size:12.5px;color:var(--color-ink-muted);">${escapeHtml(w.kana)}</div>` : ""}
                        ${showBackRomaji ? `<div class="romaji">${escapeHtml(w.romaji || "")}</div>` : ""}
                        <div class="m-multi-arti">${escapeHtml(w.arti || "")}</div>
                      `
                  }
                  <div class="m-multi-hint">${flipped ? "Ketuk untuk tutup" : "Ketuk kartu untuk flip"}</div>
                </div>
                <div class="m-multi-actions ${kChars.length ? "has-write" : ""}">
                  <button type="button" class="m-multi-act is-known ${isM ? "is-active" : ""}" data-mkm-toggle="${escapeHtml(w.id)}">✅ Hafal</button>
                  <button type="button" class="m-multi-act is-review ${isR ? "is-active" : ""}" data-mkr-toggle="${escapeHtml(w.id)}">🔁 Belum</button>
                  ${kChars.length ? `<button type="button" class="m-multi-act is-write" data-mwrite-word="${escapeHtml(kChars.join(""))}" data-mwrite-bab="${state.bab}">✍️</button>` : ""}
                </div>
              </article>
            `;
          }).join("")}
        </div>`;

    const waveNav = totalPages > 1
      ? `
        <div class="m-wave-nav">
          <button type="button" class="m-btn-soft" id="btnMobPrevWave" ${page <= 0 ? "disabled" : ""}>← Sebelumnya</button>
          <span style="font-size:12.5px;font-weight:700;">Gel. ${page + 1}/${totalPages} (${list.length})</span>
          <button type="button" class="m-btn-primary" id="btnMobNextWave" ${page + 1 >= totalPages ? "disabled" : ""}>Berikutnya →</button>
        </div>
      `
      : "";

    return `${headerHtml}${gridControls}${waveBanner}${multiCards}${waveNav}`;
  }

  const hideMeaning = Boolean(state.kotobaTableHideMeaning);
  const cards = list.map((w) => {
    const jp = w.kanji || w.kana;
    const isM = masteredSet.has(w.id);
    const isR = reviewSet.has(w.id);
    const kChars = extractKanjiChars(w.kanji || "");
    const masked = hideMeaning && !state.kotobaTableRevealed?.[w.id];
    return `
      <article class="m-item-card ${isM ? "is-mastered" : ""}" data-mktable-reveal="${escapeHtml(w.id)}">
        <div class="m-row-between">
          <div>
            <div class="m-jp">${mobEmojiHtml(w)}${renderFuriganaHtml(jp)}</div>
            ${state.kotobaRomajiMode !== "off" ? `<div class="romaji">${escapeHtml(w.romaji || "")}</div>` : ""}
          </div>
          <button type="button" class="m-top-pill" data-mspeak="${escapeHtml(jp)}">🔊</button>
        </div>
        <div class="m-item-arti ${masked ? "is-masked" : ""}">${masked ? `<span class="m-arti-masked">👁️ Ketuk baris untuk intip arti...</span>` : escapeHtml(w.arti || "")}</div>
        <div class="m-row-between" style="margin-top:4px;">
          ${editionBadgeHtml(w, "m-ed-pill")}
          <div class="m-chip-row">
            <button type="button" class="m-chip ${isM ? "is-active" : ""}" data-mkm-toggle="${escapeHtml(w.id)}">${isM ? "✓ Hafal" : "Belum"}</button>
            <button type="button" class="m-chip ${isR ? "is-active" : ""}" data-mkr-toggle="${escapeHtml(w.id)}">🔁</button>
            ${kChars.length ? `<button type="button" class="m-chip" data-mwrite-word="${escapeHtml(kChars.join(""))}" data-mwrite-bab="${state.bab}">✍️</button>` : ""}
          </div>
        </div>
      </article>
    `;
  }).join("");

  return `
    ${headerHtml}
    <article class="m-card" style="display:flex;flex-direction:column;gap:8px;">
      <div class="m-row-between">
        <input type="search" id="mSearchKotoba" class="m-search" style="flex:1 1 160px;" placeholder="🔍 Cari kata..." value="${escapeHtml(state.kotobaSearch)}">
        <button type="button" class="m-btn-soft ${hideMeaning ? "is-active" : ""}" id="btnMobHideMeaning">${hideMeaning ? "👀 Buka Arti" : "🙈 Tutup Arti"}</button>
      </div>
      ${poolStats.counts.unmastered > 0 ? `<button type="button" class="m-btn-primary" id="btnMobQuizUnmastered" style="width:100%;">🎯 Uji ${poolStats.counts.unmastered} Kata Belum Hafal</button>` : ""}
      <p style="font-size:12px;">Menampilkan ${list.length} kotoba Bab ${state.bab} (${poolStats.counts.unmastered} belum hafal).</p>
    </article>
    <div class="m-item-list">${cards || `<article class="m-card"><p>Tidak ada kotoba cocok.</p></article>`}</div>
  `;
}

function buildKotobaQuiz(bab) {
  const prof = getActiveProfile();
  const mSet = new Set(prof.kotoba?.masteredIds || []);
  const rSet = new Set(prof.kotoba?.reviewIds || []);
  let pool = state.kquizScope === "all" ? getAllKotobaRaw() : getKotobaRaw(bab);
  if (state.kquizScope === "unmastered") {
    const sub = pool.filter((w) => !mSet.has(w.id));
    if (sub.length) pool = sub;
  } else if (state.kquizScope === "review") {
    const sub = pool.filter((w) => rSet.has(w.id));
    if (sub.length) pool = sub;
  }
  const qs = buildKotobaQuizQuestions(pool, {
    count: state.kquizCount,
    mode: state.kquizMode,
    includeLegacyEdition: state.prefs.includeLegacyEdition,
    distractorPool: getAllKotobaRaw()
  });
  state.kquiz = { bab, scope: state.kquizScope, qs, idx: 0, results: {}, streak: 0, recallDraft: "", finished: false };
}

function renderKotobaQuizTab() {
  const prof = getActiveProfile();
  const kStats = prof.kotoba || {};
  const scopeKey = state.kquizScope === "all" ? "all" : `bab_${state.bab}`;
  const best = kStats.chapterScores?.[scopeKey];

  if (!state.kquiz || (state.kquiz.scope !== "all" && state.kquiz.bab !== state.bab)) {
    return `
      <article class="m-card">
        <div class="m-ed-row">
          <span class="m-ed-pill is-ed2">Streak: ${kStats.bestStreak || 0}</span>
          ${best ? `<span class="m-ed-pill is-ed2">Terbaik: ${best.bestPct}%</span>` : ""}
        </div>
        <div class="m-row-between" style="margin-bottom:8px;">
          <select id="mSelectKQuizScope" class="m-select">
            <option value="chapter" ${state.kquizScope === "chapter" ? "selected" : ""}>Bab ${state.bab}</option>
            <option value="unmastered" ${state.kquizScope === "unmastered" ? "selected" : ""}>🎯 Belum Hafal Bab ${state.bab}</option>
            <option value="review" ${state.kquizScope === "review" ? "selected" : ""}>🔁 Ditandai Bab ${state.bab}</option>
            <option value="all" ${state.kquizScope === "all" ? "selected" : ""}>Semua Bab (26–50)</option>
          </select>
          <select id="mSelectBab" class="m-select" ${state.kquizScope === "all" ? "disabled" : ""}>${babOptionsHtml(state.bab)}</select>
        </div>
        <div class="m-row-between" style="margin-bottom:10px;">
          <select id="mSelectKQuizMode" class="m-select">
            <option value="mcq" ${state.kquizMode === "mcq" ? "selected" : ""}>Pilihan Ganda</option>
            <option value="recall" ${state.kquizMode === "recall" ? "selected" : ""}>Recall Ketik</option>
            <option value="mixed" ${state.kquizMode === "mixed" ? "selected" : ""}>Campuran</option>
          </select>
          <input type="number" id="mInputKQuizCount" class="m-select" min="1" max="50" value="${state.kquizCount}" title="Jumlah soal 1..50">
        </div>
        <h2>⚡ Kuis Kotoba (${state.kquizScope === "all" ? "Gabungan 26–50" : `Bab ${state.bab}`})</h2>
        <button type="button" class="m-btn-primary" id="btnStartMobileKQuiz" style="margin-top:12px;width:100%;">Mulai ${state.kquizCount} Soal</button>
      </article>
    `;
  }

  const qz = state.kquiz;
  if (qz.finished) {
    const ok = qz.qs.filter((_, i) => qz.results[i]?.correct).length;
    const pct = qz.qs.length ? Math.round((ok / qz.qs.length) * 100) : 0;
    return `
      <article class="m-card">
        <h2>Skor Kotoba: ${pct}% (${ok} / ${qz.qs.length})</h2>
        <p>Streak sesi: ${qz.streak} · Tersimpan ke profil aktif.</p>
        <button type="button" class="m-btn-primary" id="btnStartMobileKQuiz" style="margin-top:12px;width:100%;">Ulangi Lagi</button>
        <button type="button" class="m-btn-soft" id="btnResetMobileKQuiz" style="margin-top:8px;width:100%;">Pengaturan</button>
      </article>
    `;
  }

  const cur = qz.qs[qz.idx];
  const res = qz.results[qz.idx];
  const jpSpeak = cur.card.kanji || cur.card.kana;
  return `
    <article class="m-card">
      <div class="m-row-between" style="margin-bottom:8px;">
        <span class="m-ed-pill is-ed2">${qz.idx + 1}/${qz.qs.length} · ${cur.kind === "recall" ? "Recall" : "MCQ"}</span>
        <button type="button" class="m-top-pill" data-mspeak="${escapeHtml(jpSpeak)}">🔊</button>
      </div>
      ${
        cur.kind === "mcq"
          ? `<div class="m-jp">${mobEmojiHtml(cur.card)}${renderFuriganaHtml(cur.prompt)}</div>
             <div class="romaji">${escapeHtml(cur.romaji)}</div>
             <div class="m-opt-list">
               ${cur.options.map((opt, idx) => {
                 let cls = "m-opt-btn";
                 if (res) {
                   if (idx === cur.answer) cls += " is-correct";
                   else if (idx === res.picked) cls += " is-wrong";
                 }
                 return `<button type="button" class="${cls}" data-mkquiz-opt="${idx}" ${res ? "disabled" : ""}>${escapeHtml(opt.text)}</button>`;
               }).join("")}
             </div>`
          : `<p style="font-size:12px;">${escapeHtml(cur.hint)}</p>
             <h2 style="margin-top:4px;">${mobEmojiHtml(cur.card)}"${escapeHtml(cur.prompt)}"</h2>
             <input type="text" id="mInputRecallAnswer" class="m-select" style="width:100%;margin-top:8px;" placeholder="Ketik hiragana/kanji/romaji..." value="${escapeHtml(qz.recallDraft || "")}" ${res ? "disabled" : ""}>
             <button type="button" class="m-btn-primary" id="btnCheckMobileRecall" style="margin-top:8px;width:100%;" ${res ? "disabled" : ""}>Cek Jawaban</button>`
      }
      ${
        res
          ? `<div class="m-explain">
               <strong>${res.correct ? "✅ Benar!" : "❌ Belum tepat."}</strong> ${mobEmojiHtml(cur.card)}${renderFuriganaHtml(jpSpeak)} (${escapeHtml(cur.card.romaji || "")}) = ${escapeHtml(cur.card.arti)}
             </div>
             <button type="button" class="m-btn-primary" id="btnNextMobileKQuiz" style="margin-top:10px;width:100%;">${
               qz.idx + 1 < qz.qs.length ? "Soal Berikutnya →" : "Simpan & Lihat Hasil"
             }</button>`
          : ""
      }
    </article>
  `;
}

function buildModuleQuiz(bab) {
  const pool = getBank(bab);
  const profile = getActiveProfile();
  const seenIds = profile.seenBankIds?.[String(bab)] || [];
  const cap = clampChapterQuizCount(state.mquizLimit);
  const qs = sampleChapterQuizQuestions(pool, seenIds, cap, { shuffle: true });
  state.mquiz = { bab, qs, idx: 0, answers: {}, finished: false };
}

function finishMobileModuleQuiz() {
  const qz = state.mquiz;
  if (!qz) return;
  qz.finished = true;
  let ok = 0;
  qz.qs.forEach((q, i) => {
    if (qz.answers[i] === q.answer) ok += 1;
  });
  const profile = getActiveProfile();
  profile.chapters = profile.chapters || {};
  profile.chapters[String(qz.bab)] = upsertBestScore(profile.chapters[String(qz.bab)], ok, qz.qs.length);
  profile.seenBankIds = profile.seenBankIds || {};
  const prevSeen = new Set(profile.seenBankIds[String(qz.bab)] || []);
  qz.qs.forEach((q) => {
    if (q?.id) prevSeen.add(q.id);
  });
  profile.seenBankIds[String(qz.bab)] = [...prevSeen];
  recordProfileHistory(profile, {
    kind: "modul",
    scope: String(qz.bab),
    label: `Kuis Modul Mobile Bab ${qz.bab}`,
    correct: ok,
    total: qz.qs.length
  });
  showQuotaBanner(persistProfileStore(window.localStorage, state.store));
  renderTab();
}

function renderModuleQuizTab() {
  const pool = getBank(state.bab);
  const profile = getActiveProfile();
  const saved = profile.chapters?.[String(state.bab)];
  const seenSet = new Set(profile.seenBankIds?.[String(state.bab)] || []);
  const seenCount = pool.filter((q) => q?.id && seenSet.has(q.id)).length;
  const unseenCount = pool.length - seenCount;
  const isRapid = state.mquizModeTag === "rapid";
  const countChoices = isRapid ? [20, 25] : [10, 15];
  if (!countChoices.includes(state.mquizLimit)) state.mquizLimit = countChoices[0];
  const hardPhone = detectDeviceProfile().isHardPhone;

  if (!state.mquiz || state.mquiz.bab !== state.bab) {
    return `
      <article class="m-card" style="display:flex;flex-direction:column;gap:10px;">
        <div class="m-ed-row">
          <span class="m-ed-pill is-ed2">Bab ${state.bab} · ${pool.length} soal bank</span>
          <span class="m-ed-pill is-ed2">${saved ? `Rekor: ${saved.bestPct}%` : "Belum dicoba"} · Baru: ${unseenCount}/${pool.length}</span>
        </div>
        <select id="mSelectBab" class="m-select">${babOptionsHtml(state.bab)}</select>
        ${
          !hardPhone
            ? `<button type="button" class="m-btn-soft" id="btnModulGoPc" style="width:100%;">💻 Buka Materi Pembahasan Bab ${state.bab} di Versi PC</button>`
            : ""
        }
        <div class="m-seg" role="tablist" aria-label="Mode Kuis Modul">
          <button type="button" class="m-seg-btn ${!isRapid ? "is-active" : ""}" data-mmqmode="flash">⚡ Flash (10–15)</button>
          <button type="button" class="m-seg-btn ${isRapid ? "is-active" : ""}" data-mmqmode="rapid">🚀 Rapid (20–${CHAPTER_QUIZ_MAX})</button>
        </div>
        <div class="m-chip-row" style="align-items:center;">
          <span style="font-size:12px;font-weight:700;">Jumlah Soal:</span>
          ${countChoices.map((cnt) => `<button type="button" class="m-chip ${state.mquizLimit === cnt ? "is-active" : ""}" data-mmqcount="${cnt}">${cnt} Soal</button>`).join("")}
        </div>
        <p style="font-size:12.5px;">Unseen-First: soal yang belum pernah keluar diprioritaskan lebih dulu (maks ${CHAPTER_QUIZ_MAX} soal/sesi).</p>
        <button type="button" class="m-btn-primary" id="btnStartMobileMQuiz" style="width:100%;">Mulai ${Math.min(state.mquizLimit, pool.length)} Soal (Bab ${state.bab})</button>
        ${seenCount > 0 ? `<button type="button" class="m-btn-soft" id="btnMobResetSeenBank" style="width:100%;">🔄 Reset Riwayat Soal Terlihat</button>` : ""}
      </article>
    `;
  }

  const qz = state.mquiz;
  if (qz.finished) {
    let ok = 0;
    qz.qs.forEach((q, i) => {
      if (qz.answers[i] === q.answer) ok += 1;
    });
    const pct = qz.qs.length ? Math.round((ok / qz.qs.length) * 100) : 0;
    return `
      <article class="m-card">
        <h2>Skor Modul Bab ${qz.bab}: ${pct}% (${ok}/${qz.qs.length})</h2>
        <p>${pct >= 80 ? "Tuntas! Tersimpan ke progres N4." : "Ayo ulangi sampai mencapai ≥80%."}</p>
        <button type="button" class="m-btn-primary" id="btnResetMobileMQuiz" style="margin-top:12px;width:100%;">Selesai / Kuis Baru</button>
      </article>
    `;
  }

  const q = qz.qs[qz.idx];
  const chosen = qz.answers[qz.idx];
  const done = chosen !== undefined;
  return `
    <article class="m-card">
      <div class="m-row-between" style="margin-bottom:8px;">
        <span class="m-ed-pill is-ed2">${qz.idx + 1}/${qz.qs.length} · ${escapeHtml(q.badge || `Bab ${qz.bab}`)}</span>
        <button type="button" class="m-top-pill" id="btnResetMobileMQuiz">Tutup</button>
      </div>
      <div class="m-jp">${renderFuriganaHtml(q.prompt || "")}</div>
      ${q.promptRomaji ? `<div class="romaji">${escapeHtml(q.promptRomaji)}</div>` : ""}
      <div class="m-opt-list">
        ${(q.options || []).map((opt, idx) => {
          let cls = "m-opt-btn";
          if (done) {
            if (idx === q.answer) cls += " is-correct";
            else if (idx === chosen) cls += " is-wrong";
          }
          return `<button type="button" class="${cls}" data-mmquiz-opt="${idx}" ${done ? "disabled" : ""}>${renderFuriganaHtml(opt.jp || "")}</button>`;
        }).join("")}
      </div>
      ${done ? renderMobileExplainBox(q, chosen) : ""}
      ${
        done
          ? `<button type="button" class="m-btn-primary" id="btnNextMobileMQuiz" style="margin-top:12px;width:100%;">${
              qz.idx + 1 < qz.qs.length ? "Soal Berikutnya →" : "Simpan Skor"
            }</button>`
          : ""
      }
    </article>
  `;
}

function getMobileKaiwa(bab) {
  const formal = window.MNN_N4_KAIWA?.[String(bab)] || null;
  if (state.kaiwaStyle === "situasi") {
    const list = Array.isArray(window.MNN_N4_KAIWA_SITUASI) ? window.MNN_N4_KAIWA_SITUASI : [];
    return list[Math.max(0, Math.min(state.kaiwaSituasiIdx || 0, Math.max(0, list.length - 1)))] || formal;
  }
  if (state.kaiwaStyle === "casual") {
    return window.MNN_N4_KAIWA_CASUAL?.[String(bab)] || formal;
  }
  return formal;
}

function renderKaiwaTab() {
  const kaiwa = getMobileKaiwa(state.bab);
  if (!kaiwa) return `<article class="m-card"><p>Kaiwa Bab ${state.bab} belum ada.</p></article>`;

  const voices = "speechSynthesis" in window ? window.speechSynthesis.getVoices?.() || [] : [];
  const routerStatus = describeVoiceRouterStatus(voices);
  const withIntro = state.prefs?.kaiwaWithIntro !== false;
  const isCasual = state.kaiwaStyle === "casual";
  const isSituasi = state.kaiwaStyle === "situasi";
  const situasiList = Array.isArray(window.MNN_N4_KAIWA_SITUASI) ? window.MNN_N4_KAIWA_SITUASI : [];
  const sitObj = situasiList[Math.max(0, Math.min(state.kaiwaSituasiIdx || 0, Math.max(0, situasiList.length - 1)))];
  const bookQuiz = isCasual
    ? (window.MNN_N4_KAIWA_QUIZ?.casual?.[String(state.bab)] || [])
    : (window.MNN_N4_KAIWA_QUIZ?.formal?.[String(state.bab)] || []);
  const quizPool = isSituasi ? (sitObj?.quiz || []) : bookQuiz;
  const kqSes = state.kaiwaQuiz;
  const kqValid = kqSes && kqSes.style === state.kaiwaStyle && (isSituasi ? kqSes.situasiIdx === state.kaiwaSituasiIdx : kqSes.bab === state.bab);

  const activeNar = state.kaiwaActiveId === "outro" && kaiwa.outro ? kaiwa.outro : kaiwa.intro;

  const narHtml = activeNar
    ? `<div class="m-nar-card ${!withIntro ? "is-muted-intro" : ""}" style="${state.kaiwaActiveId === "intro" || state.kaiwaActiveId === "outro" ? "border-color:var(--color-accent);" : ""}">
        <div class="m-row-between">
          <span style="font-size:11.5px;font-weight:700;">🎙️ ${withIntro ? "Narator CD Aktif" : "Intro CD Dilewati"}</span>
          <button type="button" class="m-top-pill" data-mspeak="${escapeHtml(extractKaiwaTtsText(activeNar))}">🔊</button>
        </div>
        <div class="m-jp" style="font-size:15.5px;">${renderFuriganaHtml(activeNar.jp || "")}</div>
        ${!state.kaiwaHideId ? `<div style="font-size:12px;color:var(--color-ink-muted);">${escapeHtml(activeNar.id || "")}</div>` : ""}
      </div>`
    : "";

  const lines = (kaiwa.lines || []).map((line, i) => `
    <article class="m-item-card" style="${state.kaiwaActiveId === `line-${i}` ? "border-color:var(--color-accent);" : ""}">
      <div class="m-row-between">
        <span style="font-size:12px;font-weight:700;color:var(--color-accent);">${renderFuriganaHtml(line.speaker)}</span>
        <button type="button" class="m-top-pill" data-mspeak-kidx="${i}">🔊</button>
      </div>
      <div class="m-jp" style="font-size:17px;">${renderFuriganaHtml(line.jp)}</div>
      <div class="romaji">${escapeHtml(line.romaji || "")}</div>
      ${!state.kaiwaHideId ? `<div style="font-size:13px;color:var(--color-ink-muted);">${escapeHtml(line.id || "")}</div>` : ""}
    </article>
  `).join("");

  let kqHtml = "";
  if (quizPool.length > 0) {
    if (!kqValid) {
      kqHtml = `
        <article class="m-card">
          <div class="m-row-between">
            <strong>⚡ Kuis Pemahaman Kaiwa (${quizPool.length})</strong>
            <button type="button" class="m-btn-primary" id="btnMobStartKaiwaQuiz">Mulai Kuis</button>
          </div>
        </article>
      `;
    } else if (kqSes.finished) {
      const ok = kqSes.qs.filter((q, i) => kqSes.answers[i] === q.answer).length;
      const pct = kqSes.qs.length ? Math.round((ok / kqSes.qs.length) * 100) : 0;
      kqHtml = `
        <article class="m-card">
          <h2>Skor Kaiwa: ${pct}% (${ok}/${kqSes.qs.length})</h2>
          <p style="font-size:12.5px;">Tersimpan ke Riwayat profil aktif.</p>
          <div class="m-chip-row" style="margin-top:8px;">
            <button type="button" class="m-btn-primary" id="btnMobStartKaiwaQuiz">Ulangi</button>
            <button type="button" class="m-btn-soft" id="btnMobCloseKaiwaQuiz">Tutup</button>
          </div>
        </article>
      `;
    } else {
      const curQ = kqSes.qs[kqSes.idx];
      const picked = kqSes.answers[kqSes.idx];
      const done = picked !== undefined;
      kqHtml = `
        <article class="m-card" style="border-color:var(--color-accent);">
          <div class="m-row-between" style="margin-bottom:6px;">
            <span class="m-ed-pill is-ed2">⚡ Kuis Kaiwa ${kqSes.idx + 1}/${kqSes.qs.length}</span>
            <button type="button" class="m-top-pill" id="btnMobCloseKaiwaQuiz">Tutup</button>
          </div>
          <div class="m-jp" style="font-size:16px;">${renderFuriganaHtml(curQ.prompt || "")}</div>
          ${curQ.promptRomaji ? `<div class="romaji">${escapeHtml(curQ.promptRomaji)}</div>` : ""}
          <div class="m-opt-list">
            ${(curQ.options || []).map((opt, idx) => {
              let cls = "m-opt-btn";
              if (done) {
                if (idx === curQ.answer) cls += " is-correct";
                else if (idx === picked) cls += " is-wrong";
              }
              return `<button type="button" class="${cls}" data-mkaiwa-qopt="${idx}" ${done ? "disabled" : ""}>${String.fromCharCode(65 + idx)}. ${renderFuriganaHtml(opt.jp || opt)}</button>`;
            }).join("")}
          </div>
          ${done ? renderMobileExplainBox(curQ, picked) : ""}
          ${done ? `<button type="button" class="m-btn-primary" id="btnMobNextKaiwaQuiz" style="margin-top:10px;width:100%;">${kqSes.idx + 1 < kqSes.qs.length ? "Soal Berikutnya →" : "Simpan Skor"}</button>` : ""}
        </article>
      `;
    }
  }

  return `
    <article class="m-card">
      <div class="m-row-between" style="margin-bottom:8px;">
        <select id="mSelectBab" class="m-select">${babOptionsHtml(state.bab)}</select>
        <div style="display:flex;gap:6px;">
          <button type="button" class="m-btn-primary" id="btnMobPlayAllKaiwa">▶ Putar</button>
          <button type="button" class="m-btn-soft" id="btnMobStopKaiwa">⏹</button>
        </div>
      </div>
      <h2>${renderFuriganaHtml(kaiwa.title || "")}</h2>
      <p>${escapeHtml(kaiwa.scene || "")}</p>
      <div class="m-chip-row" style="margin-top:8px;">
        <button type="button" class="m-chip ${!isCasual && !isSituasi ? "is-active" : ""}" data-mkstyle="formal">👔 Sopan</button>
        <button type="button" class="m-chip ${isCasual ? "is-active" : ""}" data-mkstyle="casual">😎 Kasual</button>
        <button type="button" class="m-chip ${isSituasi ? "is-active" : ""}" data-mkstyle="situasi">🌍 10 Situasi</button>
        <button type="button" class="m-chip ${withIntro ? "is-active" : ""}" id="btnMobToggleIntro">🎙️ Intro CD: ${withIntro ? "ON" : "OFF"}</button>
        <button type="button" class="m-chip ${state.kaiwaListenRepeat ? "is-active" : ""}" id="btnMobToggleLR">🔁 Jeda 4 dtk</button>
        <button type="button" class="m-chip ${state.kaiwaHideId ? "is-active" : ""}" id="btnMobToggleHideId">🙈 Arti ID</button>
        <select id="mSelectKaiwaMute" class="m-select">
          <option value="off" ${state.kaiwaMuteGender === "off" ? "selected" : ""}>Roleplay: Semua</option>
          <option value="male" ${state.kaiwaMuteGender === "male" ? "selected" : ""}>Mute Pria (2,6 dtk)</option>
          <option value="female" ${state.kaiwaMuteGender === "female" ? "selected" : ""}>Mute Wanita (2,6 dtk)</option>
        </select>
      </div>
      ${
        isSituasi
          ? `<div style="margin-top:8px;">
               <select id="mSelectKaiwaSituasi" class="m-select" style="width:100%;">
                 ${situasiList.map((s, si) => `<option value="${si}" ${state.kaiwaSituasiIdx === si ? "selected" : ""}>#${s.no} ${escapeHtml(s.category)} — ${escapeHtml(stripFuriganaForTts(s.title))}</option>`).join("")}
               </select>
             </div>`
          : isCasual
          ? `<p style="font-size:11.5px;color:var(--color-accent);margin-top:4px;">😎 Mode Kasual aktif: タメ口 (bentuk biasa santai antar teman).</p>`
          : ""
      }
      <p style="font-size:11.5px;margin-top:6px;">${escapeHtml(state.kaiwaStatus || routerStatus)}</p>
      ${narHtml}
    </article>
    ${kqHtml}
    <div class="m-item-list">${lines}</div>
  `;
}

function renderRefsTab() {
  const subBar = `
    <article class="m-card" style="padding:10px 12px;">
      <div class="m-chip-row">
        <button type="button" class="m-chip ${state.refSubView === "list" ? "is-active" : ""}" data-mref-sub="list">🇯🇵 Referensi &amp; Mensetsu</button>
        <button type="button" class="m-chip ${state.refSubView === "fondasi" ? "is-active" : ""}" data-mref-sub="fondasi">🧱 Fondasi N4</button>
        <button type="button" class="m-chip ${state.refSubView === "stats" ? "is-active" : ""}" data-mref-sub="stats">📊 Statistik</button>
      </div>
    </article>
  `;

  if (state.refSubView === "fondasi") {
    const f = window.MNN_N4_FONDASI || { title: "Fondasi N4", subtitle: "", cards: [] };
    const cards = (f.cards || []).map((c) => `
      <article class="m-card">
        <span class="m-ed-pill is-ed2">${escapeHtml(c.badge || "Fondasi N4")}</span>
        <h2 style="margin-top:6px;">${escapeHtml(c.title || "")}</h2>
        <p style="font-size:12.5px;">${renderFuriganaHtml(c.summary || "")}</p>
        <div class="m-item-list" style="margin-top:8px;">
          ${(c.points || []).map((pt) => `
            <div class="m-item-card">
              <div class="m-row-between">
                <strong style="font-size:12.5px;color:var(--color-accent);">${escapeHtml(pt.label || "")}</strong>
                ${pt.audio ? `<button type="button" class="m-top-pill" data-mspeak="${escapeHtml(pt.audio)}">🔊</button>` : ""}
              </div>
              <div class="m-jp" style="font-size:15px;">${renderFuriganaHtml(pt.jp || "")}</div>
              <div style="font-size:12px;">${escapeHtml(pt.id || "")}</div>
            </div>
          `).join("")}
        </div>
      </article>
    `).join("");
    return subBar + cards;
  }

  if (state.refSubView === "stats") {
    const prof = getActiveProfile();
    const masteredBabs = Array.from({ length: BAB_RANGE.TOTAL }, (_, i) => BAB_RANGE.MIN + i)
      .filter((b) => (prof.chapters?.[String(b)]?.bestPct || 0) >= 80).length;
    const kwDone = Object.keys(prof.kanjiWrite || {}).length;
    const hist = prof.history || [];
    const babRows = Array.from({ length: BAB_RANGE.TOTAL }, (_, i) => BAB_RANGE.MIN + i).map((b) => {
      const m = prof.chapters?.[String(b)];
      const k = prof.kotoba?.chapterScores?.[`bab_${b}`];
      const d = prof.dokkai?.[String(b)];
      const kwF = prof.kaiwaQuiz?.[String(b)];
      const kwC = prof.kaiwaQuiz?.[`bab_${b}_casual`];
      const kwText = kwF && kwC ? `${kwF.bestPct}% · 😎${kwC.bestPct}%` : kwC ? `😎${kwC.bestPct}%` : kwF ? `${kwF.bestPct}%` : "—";
      return `
        <div class="m-item-card">
          <div class="m-row-between">
            <strong>Bab ${b}</strong>
            <span class="m-ed-pill is-ed2">Modul: ${m ? `${m.bestPct}%` : "—"}</span>
          </div>
          <div style="font-size:12px;color:var(--color-ink-muted);">Kotoba: ${k ? `${k.bestPct}%` : "—"} · Dokkai: ${d ? `${d.bestPct}%` : "—"} · Kaiwa: ${kwText}</div>
        </div>
      `;
    }).join("");
    const sitDone = Object.keys(prof.kaiwaQuiz || {}).filter((k) => k.startsWith("situasi_")).length;
    return subBar + `
      <article class="m-card">
        <h2>📊 Statistik Profil: ${escapeHtml(prof.name)}</h2>
        <p style="font-size:12.5px;">Bab Tuntas: ${masteredBabs}/25 · Kotoba Hafal: ${(prof.kotoba?.masteredIds || []).length} · Kanji Tulis: ${kwDone} · Situasi Kaiwa: ${sitDone}/10 · Mensetsu: ${(prof.mensetsu?.practicedIds || []).length}/20</p>
        <div class="m-item-list" style="margin-top:8px;">
          ${hist.slice(0, 10).map((h) => `
            <div class="m-item-card">
              <div class="m-row-between"><strong>${escapeHtml(h.label)}</strong><span class="m-ed-pill is-ed2">${h.pct}%</span></div>
              <span style="font-size:11.5px;color:var(--color-ink-muted);">${new Date(h.ts).toLocaleString("id-ID")}</span>
            </div>
          `).join("") || `<p style="font-size:12px;">Belum ada riwayat sesi tercatat.</p>`}
        </div>
      </article>
      <div class="m-item-list">${babRows}</div>
    `;
  }

  const allRefs = window.MNN_N4_REFERENCES || window.MNN_N4_REFERENSI || [];
  const mensetsu = window.MNN_N4_MENSETSU || { meta: {}, categories: [], questions: [] };
  const cats = [
    { id: "all", label: "Semua" },
    { id: "rambu", label: "🚧 Rambu" },
    { id: "administrasi", label: "📮 Alamat & Gaji" },
    { id: "komunikasi", label: "🗣️ Komunikasi" },
    { id: "survive", label: "📡 NHK & Survive" },
    { id: "mensetsu", label: "🎤 Mensetsu N4" }
  ];
  const counts = {};
  cats.forEach((c) => {
    if (c.id === "all") counts[c.id] = allRefs.length;
    else if (c.id === "mensetsu") counts[c.id] = (mensetsu.questions || []).length;
    else counts[c.id] = allRefs.filter((r) => r.category === c.id).length;
  });

  const q = state.refSearch.trim().toLowerCase();
  const filterCard = `
    <article class="m-card">
      <h2 style="margin-bottom:4px;">🇯🇵 Panduan Survive &amp; Mensetsu N4 (Tanpa Kuis)</h2>
      <p style="font-size:12px;margin-bottom:8px;">Rambu, alamat &amp; resi paket, slip gaji, komunikasi 本音/建前, Mensetsu Keigo, SIM/Wi-Fi &amp; NHK.</p>
      <input type="search" id="mSearchRefs" class="m-search" placeholder="Cari rambu, gaji, mensetsu, NHK..." value="${escapeHtml(state.refSearch)}" style="margin-bottom:8px;">
      <div class="m-chip-row">
        ${cats.map((c) => `<button type="button" class="m-chip ${state.refCategory === c.id ? "is-active" : ""}" data-mref-cat="${c.id}">${escapeHtml(c.label)} (${counts[c.id]})</button>`).join("")}
      </div>
    </article>
  `;

  if (state.refCategory === "mensetsu") {
    const prof = getActiveProfile();
    const practicedSet = new Set(prof.mensetsu?.practicedIds || []);
    const mCats = mensetsu.categories || [];
    const mCatBar = mCats.length
      ? `<article class="m-card" style="padding:10px 12px;"><div class="m-chip-row">${mCats.map((c) => `<button type="button" class="m-chip ${state.mensetsuCategory === c.id ? "is-active" : ""}" data-mmensetsu-cat="${escapeHtml(c.id)}">${escapeHtml(c.label)}</button>`).join("")}</div></article>`
      : "";
    const mQs = (mensetsu.questions || []).filter((it) => {
      if (state.mensetsuCategory !== "all" && it.category !== state.mensetsuCategory) return false;
      if (!q) return true;
      return [it.jp, it.idText, it.templateJp, it.templateId, it.tips].some((f) => String(f || "").toLowerCase().includes(q));
    });
    const mBody = mQs.map((it) => {
      const done = practicedSet.has(it.id);
      return `
        <article class="m-card ${it.isRedFlag ? "is-redflag" : ""}">
          <div class="m-row-between">
            <span class="m-ed-pill is-ed2">#${it.no} ${escapeHtml(it.category)}</span>
            <button type="button" class="m-chip ${done ? "is-active" : ""}" data-mmensetsu-done="${escapeHtml(it.id)}">${done ? "✓ Terlatih" : "Tandai"}</button>
          </div>
          <div class="m-row-between" style="margin-top:6px;">
            <div class="m-jp" style="font-size:15.5px;">${renderFuriganaHtml(it.jp || "")}</div>
            <button type="button" class="m-top-pill" data-mspeak="${escapeHtml(stripFuriganaForTts(it.jp || ""))}">🔊</button>
          </div>
          <div style="font-size:12px;color:var(--color-ink-muted);">${escapeHtml(it.idText || "")}</div>
          <div class="m-preview-box" style="margin-top:6px;">
            <div class="m-row-between">
              <strong style="font-size:11.5px;">Template Keigo N4:</strong>
              <button type="button" class="m-top-pill" data-mspeak="${escapeHtml(stripFuriganaForTts(it.templateJp || ""))}">🔊</button>
            </div>
            <div class="m-jp" style="font-size:14.5px;">${renderFuriganaHtml(it.templateJp || "")}</div>
            <div style="font-size:12px;color:var(--color-ink-muted);">${escapeHtml(it.templateId || "")}</div>
          </div>
          ${it.redFlagWarning ? `<div class="m-explain is-wrong-state" style="font-size:12px;">${renderFuriganaHtml(it.redFlagWarning)}</div>` : ""}
        </article>
      `;
    }).join("");
    return subBar + filterCard + mCatBar + mBody;
  }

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

  const catLabels = {
    rambu: "🚧 Rambu & Publik",
    administrasi: "📮 Alamat, Gaji & Dokumen",
    komunikasi: "🗣️ Komunikasi & Kerja",
    survive: "📡 Internet, NHK & Survive"
  };

  const body = refs.map((ref) => `
    <article class="m-card">
      <div class="m-ed-row">
        <span class="m-ed-pill is-ed2">${escapeHtml(catLabels[ref.category] || "🇯🇵 Panduan")}</span>
        <span class="m-ed-pill is-ed2">${(ref.items || []).length} poin</span>
      </div>
      <h2>${escapeHtml(ref.icon || "🇯🇵")} ${escapeHtml(ref.title || "")}</h2>
      <p>${escapeHtml(ref.summary || "")}</p>
      <div class="m-item-list" style="margin-top:10px;">
        ${(ref.items || []).map((it) => `
          <div class="m-item-card">
            <div class="m-row-between">
              <div class="m-jp" style="font-size:16px;">${renderFuriganaHtml(it.jp || "")}</div>
              <button type="button" class="m-top-pill" data-mspeak="${escapeHtml(it.audio || it.jp || "")}">🔊</button>
            </div>
            ${it.read ? `<div class="romaji">${escapeHtml(it.read)}</div>` : ""}
            <div style="font-size:13px;font-weight:700;margin-top:3px;">${escapeHtml(it.id || "")}</div>
            ${it.note ? `<div style="font-size:12px;color:var(--color-ink-muted);margin-top:3px;">💡 ${escapeHtml(it.note)}</div>` : ""}
          </div>
        `).join("")}
      </div>
    </article>
  `).join("");

  return subBar + filterCard + (body || `<article class="m-card"><p>Tidak ada panduan yang cocok dengan "${escapeHtml(state.refSearch)}".</p></article>`);
}

function renderKanjiTab() {
  const allFull = window.MNN_N4_KANJI || [];
  const subSwitch = `
    <article class="m-card" style="padding:10px 12px;">
      <div class="m-chip-row">
        <button type="button" class="m-chip ${state.kanjiSubMode === "cards" ? "is-active" : ""}" data-mkanji-sub="cards">🃏 Kartu &amp; Kuis</button>
        <button type="button" class="m-chip ${state.kanjiSubMode === "write" ? "is-active" : ""}" data-mkanji-sub="write">✍️ Tulis Offline</button>
        <button type="button" class="m-chip ${state.kanjiSubMode === "drill" ? "is-active" : ""}" data-mkanji-sub="drill">⚡ Drill Multi-Loop</button>
      </div>
    </article>
  `;

  if (state.kanjiSubMode === "write") {
    const pool = getMobileKanjiWritePool(state.kanjiWriteDataset, state.kanjiWriteBabs).filter((k) => k.hasStroke !== false);
    const sel = new Set(state.kanjiWriteSelected || []);
    const targets = sel.size > 0 ? pool.filter((k) => sel.has(k.kanji)) : pool;
    const ses = state.kanjiWriteSession;
    const isPresetOn = (p) => {
      if (p === "all") return state.kanjiWriteBabs.length === BAB_RANGE.TOTAL;
      const [a, b] = p.split("-").map(Number);
      const len = b - a + 1;
      return state.kanjiWriteBabs.length === len && state.kanjiWriteBabs.every((x) => x >= a && x <= b);
    };
    const picker = `
      <article class="m-card" style="display:flex;flex-direction:column;gap:8px;">
        <div class="m-chip-row">
          <button type="button" class="m-chip ${state.kanjiWriteDataset === "dek" ? "is-active" : ""}" data-mkw-ds="dek">250 Dek</button>
          <button type="button" class="m-chip ${state.kanjiWriteDataset === "kotoba" ? "is-active" : ""}" data-mkw-ds="kotoba">663 Kotoba</button>
          <button type="button" class="m-chip ${state.kanjiWritePracticeMode === "hafalan" ? "is-active" : ""}" data-mkw-pm="hafalan">Hafalan</button>
          <button type="button" class="m-chip ${state.kanjiWritePracticeMode === "test" ? "is-active" : ""}" data-mkw-pm="test">Uji Tanpa Outline</button>
        </div>
        <div class="m-chip-row">
          ${["26-30", "31-35", "36-40", "41-45", "46-50", "all"].map((p) => `<button type="button" class="m-chip ${isPresetOn(p) ? "is-active" : ""}" data-mkw-bpreset="${p}">${p === "all" ? "Semua 25" : p}</button>`).join("")}
        </div>
        <div class="m-chip-row">
          ${[1, 2, 3, 5, 0].map((v) => `<button type="button" class="m-chip ${Number(state.kanjiWriteLoop) === v ? "is-active" : ""}" data-mkw-loop="${v}">${v === 0 ? "♾️" : `${v}×`}</button>`).join("")}
          <button type="button" class="m-chip ${Number(state.kanjiWriteLeniency) === 1.3 ? "is-active" : ""}" data-mkw-len="1.3">Normal 1.3</button>
          <button type="button" class="m-chip ${Number(state.kanjiWriteLeniency) === 1.0 ? "is-active" : ""}" data-mkw-len="1.0">Ketat 1.0</button>
        </div>
        ${
          pool.length > 0
            ? `<div class="m-kw-chars">
                 ${pool.slice(0, 40).map((k) => `<button type="button" class="m-kw-chip ${sel.has(k.kanji) ? "is-active" : ""}" data-mkw-char="${escapeHtml(k.kanji)}">${escapeHtml(k.kanji)}</button>`).join("")}
                 ${sel.size > 0 ? `<button type="button" class="m-chip" id="btnMobKwClearChars">Reset Pilihan (${sel.size})</button>` : ""}
               </div>`
            : ""
        }
        ${state.kanjiWriteStatus && !ses ? `<div class="m-explain">${escapeHtml(state.kanjiWriteStatus)}</div>` : ""}
        <button type="button" class="m-btn-primary" id="btnMobStartKanjiWrite" ${targets.length === 0 ? "disabled" : ""}>✍️ Mulai Tulis (${targets.length} Kanji)</button>
      </article>
    `;
    if (!ses) return subSwitch + picker;
    if (ses.finished) {
      return subSwitch + `
        <article class="m-card">
          <h2>🎉 Selesai Menulis (${ses.passedCount || 0}/${ses.deck.length})</h2>
          <button type="button" class="m-btn-primary" id="btnMobRestartKanjiWrite" style="margin-top:10px;width:100%;">Ulangi</button>
          <button type="button" class="m-btn-soft" id="btnMobCloseKanjiWrite" style="margin-top:6px;width:100%;">Pengaturan</button>
        </article>
      `;
    }
    const cur = ses.deck[ses.idx];
    const isTest = ses.practiceMode === "test";
    return subSwitch + `
      <article class="m-card" style="display:flex;flex-direction:column;gap:8px;align-items:center;">
        <div class="m-row-between" style="width:100%;">
          <span class="m-ed-pill is-ed2">${ses.idx + 1}/${sanitizeLoopTarget(ses.loopTarget) === 0 ? "♾️" : ses.deck.length} · Bab ${cur.bab}</span>
          <button type="button" class="m-top-pill" id="btnMobCloseKanjiWrite">Tutup</button>
        </div>
        <strong style="font-size:18px;">${escapeHtml(cur.arti || "Kanji N4")}</strong>
        ${!isTest ? `<span class="m-kanji-big">${escapeHtml(cur.kanji)}</span>` : `<span style="font-size:12px;">Mode Uji Tulis (Outline OFF)</span>`}
        <div id="mKanjiWriteStage" class="m-kanji-stage"></div>
        <div id="mKanjiWriteStatus" style="font-size:12px;text-align:center;">${escapeHtml(state.kanjiWriteStatus || "Gores di kotak; 3× salah muncul petunjuk.")}</div>
        <div class="m-chip-row">
          <button type="button" class="m-chip" id="btnMobKwDemo">👁️ Contoh</button>
          <button type="button" class="m-chip" id="btnMobKwClear">🧽 Hapus</button>
          ${!isTest ? `<button type="button" class="m-chip ${state.kanjiWriteShowOutline ? "is-active" : ""}" id="btnMobKwOutline">Outline</button>` : ""}
        </div>
        <div class="m-row-between" style="width:100%;">
          <button type="button" class="m-btn-soft" id="btnMobKwSkip">Lewati</button>
          <button type="button" class="m-btn-primary" id="btnMobKanjiWriteNext" ${!ses.charCompleted ? "disabled" : ""}>Lanjut →</button>
        </div>
      </article>
    `;
  }

  if (state.kanjiSubMode === "drill") {
    const wanted = new Set((state.kanjiDrillBabs || []).map(Number));
    const pool = wanted.size === 0 ? [] : allFull.filter((k) => wanted.has(Number(k.bab)));
    const isKdOn = (p) => {
      if (p === "all") return state.kanjiDrillBabs.length === BAB_RANGE.TOTAL;
      const [a, b] = p.split("-").map(Number);
      return state.kanjiDrillBabs.length === b - a + 1 && state.kanjiDrillBabs.every((x) => x >= a && x <= b);
    };
    const ses = state.kanjiDrillSession;
    if (!ses) {
      return subSwitch + `
        <article class="m-card" style="display:flex;flex-direction:column;gap:8px;">
          <div class="m-chip-row">
            <button type="button" class="m-chip ${state.kanjiDrillMode === "kanji2arti" ? "is-active" : ""}" data-mkd-mode="kanji2arti">Kanji→Arti</button>
            <button type="button" class="m-chip ${state.kanjiDrillMode === "kanji2read" ? "is-active" : ""}" data-mkd-mode="kanji2read">Kanji→Bacaan</button>
            <button type="button" class="m-chip ${state.kanjiDrillMode === "arti2kanji" ? "is-active" : ""}" data-mkd-mode="arti2kanji">Arti→Kanji</button>
          </div>
          <div class="m-chip-row">
            <button type="button" class="m-chip ${isKdOn("26-37") ? "is-active" : ""}" data-mkd-bp="26-37">26–37</button>
            <button type="button" class="m-chip ${isKdOn("38-50") ? "is-active" : ""}" data-mkd-bp="38-50">38–50</button>
            <button type="button" class="m-chip ${isKdOn("all") ? "is-active" : ""}" data-mkd-bp="all">Semua 25 Bab</button>
            ${[1, 2, 3, 0].map((v) => `<button type="button" class="m-chip ${Number(state.kanjiDrillLoop) === v ? "is-active" : ""}" data-mkd-loop="${v}">${v === 0 ? "♾️" : `${v}×`}</button>`).join("")}
            <button type="button" class="m-chip ${state.kanjiDrillHideClue ? "is-active" : ""}" id="btnMobKdClue">${state.kanjiDrillHideClue ? "🎯 Tanpa Klu" : "📖 Dengan Klu"}</button>
          </div>
          <button type="button" class="m-btn-primary" id="btnMobStartKd" ${pool.length === 0 ? "disabled" : ""}>Mulai Drill Kanji (${pool.length})</button>
        </article>
      `;
    }
    if (ses.finished) {
      const pct = ses.deck.length ? Math.round(((ses.correctCount || 0) / ses.deck.length) * 100) : 0;
      return subSwitch + `
        <article class="m-card">
          <h2>Skor Drill Kanji: ${pct}% (${ses.correctCount || 0}/${ses.deck.length})</h2>
          <button type="button" class="m-btn-primary" id="btnMobStartKd" style="margin-top:10px;width:100%;">Ulangi</button>
          <button type="button" class="m-btn-soft" id="btnMobResetKd" style="margin-top:6px;width:100%;">Kembali</button>
        </article>
      `;
    }
    const q = ses.currentQ;
    const picked = ses.picked;
    const done = picked !== undefined;
    return subSwitch + `
      <article class="m-card">
        <div class="m-row-between" style="margin-bottom:8px;">
          <span class="m-ed-pill is-ed2">${ses.idx + 1}/${sanitizeLoopTarget(ses.loopTarget) === 0 ? "♾️" : ses.deck.length} · Bab ${q.item.bab}</span>
          <button type="button" class="m-top-pill" id="btnMobResetKd">Tutup</button>
        </div>
        <div class="m-jp" style="font-size:17px;">${escapeHtml(q.prompt)}</div>
        ${q.sub ? `<div style="font-size:12px;color:var(--color-ink-muted);">${escapeHtml(q.sub)}</div>` : ""}
        <div class="m-opt-list">
          ${q.options.map((opt, idx) => {
            let cls = "m-opt-btn";
            if (done) {
              if (idx === q.answer) cls += " is-correct";
              else if (idx === picked) cls += " is-wrong";
            }
            return `<button type="button" class="${cls}" data-mkd-opt="${idx}" ${done ? "disabled" : ""}>${String.fromCharCode(65 + idx)}. ${escapeHtml(opt.jp)}</button>`;
          }).join("")}
        </div>
        ${done ? renderMobileExplainBox(q, picked, { showRomaji: false }) : ""}
        ${done ? `<button type="button" class="m-btn-primary" id="btnMobNextKd" style="margin-top:10px;width:100%;">Lanjut →</button>` : ""}
      </article>
    `;
  }

  const all = allFull.filter((k) =>
    state.kanjiBab === "all" ? true : k.bab === Number(state.kanjiBab)
  );
  const profile = getActiveProfile();
  const scopeKey = state.kanjiBab === "all" ? "all" : `bab_${state.kanjiBab}`;
  const best = profile.kanji?.[scopeKey];

  if (state.kanjiQuiz) {
    const kq = state.kanjiQuiz;
    if (kq.finished) {
      const ok = kq.qs.filter((q, i) => kq.answers[i] === q.answer).length;
      const pct = kq.qs.length ? Math.round((ok / kq.qs.length) * 100) : 0;
      return subSwitch + `
        <article class="m-card">
          <h2>Skor Kanji: ${pct}% (${ok}/${kq.qs.length})</h2>
          <p>Tersimpan ke profil N4 (${escapeHtml(scopeKey)}).</p>
          <button type="button" class="m-btn-primary" id="btnStartMobileKanjiQuiz" style="margin-top:12px;width:100%;">Ulangi Kuis Kanji</button>
          <button type="button" class="m-btn-soft" id="btnCloseMobileKanjiQuiz" style="margin-top:8px;width:100%;">Kembali ke Kartu</button>
        </article>
      `;
    }
    const q = kq.qs[kq.idx];
    const picked = kq.answers[kq.idx];
    const done = picked !== undefined;
    return subSwitch + `
      <article class="m-card">
        <div class="m-row-between" style="margin-bottom:8px;">
          <span class="m-ed-pill is-ed2">${kq.idx + 1}/${kq.qs.length} · Bab ${q.bab}</span>
          <button type="button" class="m-top-pill" id="btnCloseMobileKanjiQuiz">Tutup</button>
        </div>
        <div style="text-align:center;padding:6px 0;"><span class="m-kanji-big" style="font-size:60px;">${escapeHtml(q.kanji)}</span></div>
        <div class="m-opt-list">
          ${q.options.map((opt, idx) => {
            let cls = "m-opt-btn";
            if (done) {
              if (idx === q.answer) cls += " is-correct";
              else if (idx === picked) cls += " is-wrong";
            }
            return `<button type="button" class="${cls}" data-mkanji-opt="${idx}" ${done ? "disabled" : ""}>${escapeHtml(opt.text)}</button>`;
          }).join("")}
        </div>
        ${done ? `<div class="m-explain">${renderFuriganaHtml(q.explain)}</div><button type="button" class="m-btn-primary" id="btnNextMobileKanjiQuiz" style="margin-top:10px;width:100%;">${kq.idx + 1 < kq.qs.length ? "Soal Berikutnya →" : "Simpan Skor"}</button>` : ""}
      </article>
    `;
  }

  const cards = all.map((k) => {
    const open = state.kanjiRevealed.has(k.id);
    const ex = (k.examples || [])[0];
    return `
      <article class="m-card" data-mkanji-toggle="${escapeHtml(k.id)}">
        <div class="m-row-between">
          <span class="m-kanji-big">${escapeHtml(k.kanji)}</span>
          <div class="m-chip-row">
            <span class="m-ed-pill is-ed2">Bab ${k.bab} · ${open ? "Tutup" : "Ketuk Arti"}</span>
            <button type="button" class="m-chip" data-mwrite-word="${escapeHtml(k.kanji)}" data-mwrite-bab="${k.bab}">✍️</button>
          </div>
        </div>
        ${
          open
            ? `<div style="margin-top:8px;">
                <div style="font-weight:700;">${escapeHtml(k.arti || "")}</div>
                <div class="romaji" style="display:block;">On: ${escapeHtml(k.on || "—")} · Kun: ${escapeHtml(k.kun || "—")}</div>
                ${ex ? `<div class="m-preview-box"><div class="m-jp" style="font-size:16px;">${renderFuriganaHtml(ex.jp)}</div><div style="font-size:12.5px;color:var(--color-ink-muted);">${escapeHtml(ex.arti || "")}</div></div>` : ""}
              </div>`
            : ""
        }
      </article>
    `;
  }).join("");

  return subSwitch + `
    <article class="m-card">
      <div class="m-row-between" style="margin-bottom:8px;">
        <select id="mSelectKanjiBab" class="m-select">
          <option value="all">Semua Kanji N4 (${allFull.length})</option>
          ${babOptionsHtml(state.kanjiBab === "all" ? -1 : state.kanjiBab)}
        </select>
        ${best ? `<span class="m-ed-pill is-ed2">Terbaik: ${best.bestPct}%</span>` : ""}
      </div>
      <button type="button" class="m-btn-primary" id="btnStartMobileKanjiQuiz" style="width:100%;">📝 Mulai Kuis Kanji (${Math.min(10, all.length)} Soal)</button>
    </article>
    ${cards}
  `;
}

function renderTab() {
  syncRoute();
  const main = $("mApp");
  if (!main) return;
  if (state.tab === "kotoba") main.innerHTML = renderKotobaTab();
  else if (state.tab === "kquiz") main.innerHTML = renderKotobaQuizTab();
  else if (state.tab === "mquiz") main.innerHTML = renderModuleQuizTab();
  else if (state.tab === "kaiwa") main.innerHTML = renderKaiwaTab();
  else if (state.tab === "refs") main.innerHTML = renderRefsTab();
  else if (state.tab === "kanji") main.innerHTML = renderKanjiTab();
  if (state.tab === "kanji" && state.kanjiSubMode === "write" && state.kanjiWriteSession && !state.kanjiWriteSession.finished) {
    mountMobileKanjiWriter(false);
  }
}

function switchTab(nextTab) {
  if (!isMobileTabAllowed(nextTab)) return;
  stopSpeech();
  state.tab = nextTab;
  syncChrome();
  renderTab();
}

function goPcDesktop() {
  const device = detectDeviceProfile();
  if (!canSwitchToDesktop(device)) return;
  stopSpeech();
  try {
    window.localStorage.setItem("mnn_n4_ui_mode", "desktop");
  } catch {
    // ignore
  }
  try {
    navigator.serviceWorker?.getRegistration?.()?.then((reg) => reg?.update()).catch(() => {});
  } catch {
    // ignore
  }
  window.location.replace("../?mode=desktop" + (window.location.hash || ""));
}

function bindEvents() {
  $("mTabbar")?.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-mtab]");
    if (!btn) return;
    switchTab(btn.getAttribute("data-mtab"));
  });

  $("btnMobTheme")?.addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    syncChrome();
    showQuotaBanner(persistTheme(window.localStorage, state.theme));
  });

  $("btnMobReadingAid")?.addEventListener("click", () => {
    const idx = READING_AID_MODES.indexOf(state.prefs.readingAid);
    state.prefs.readingAid = READING_AID_MODES[(idx + 1) % READING_AID_MODES.length];
    syncChrome();
    showQuotaBanner(persistPrefs(window.localStorage, state.prefs));
  });

  $("btnMobLegacyEdition")?.addEventListener("click", () => {
    state.prefs.includeLegacyEdition = !state.prefs.includeLegacyEdition;
    syncChrome();
    showQuotaBanner(persistPrefs(window.localStorage, state.prefs));
    renderTab();
  });

  $("btnMobPcMode")?.addEventListener("click", goPcDesktop);
  $("btnBannerGoPc")?.addEventListener("click", goPcDesktop);
  $("btnMobN3N2Soon")?.addEventListener("click", () => {
    const hint = $("mSoonHint");
    if (!hint) return;
    if (!hint.hidden) {
      hint.hidden = true;
      return;
    }
    hint.hidden = false;
    hint.innerHTML = `<span>🚧 Materi lanjutan <strong>JLPT N3 &amp; N2</strong> sedang dalam persiapan (Coming Soon)!</span><button type="button" class="m-top-pill" id="btnDismissSoonHint">Tutup</button>`;
    $("btnDismissSoonHint")?.addEventListener("click", () => {
      hint.hidden = true;
    });
  });

  $("mApp")?.addEventListener("change", (e) => {
    if (e.target.id === "mSelectBab") {
      stopSpeech();
      state.bab = Number(e.target.value) || BAB_RANGE.MIN;
      state.flashSession = null;
      state.kquiz = null;
      state.mquiz = null;
      state.kaiwaQuiz = null;
      state.kotobaShowLegacy = false;
      state.kotobaSearch = "";
      state.kotobaGridPage = 0;
      state.kotobaFlippedMap = {};
      state.kotobaShuffledOrder = null;
      state.kotobaTableRevealed = {};
      renderTab();
    } else if (e.target.id === "mSelectQuizLimit") {
      state.mquizLimit = Number(e.target.value) || 10;
    } else if (e.target.id === "mSelectKanjiBab") {
      state.kanjiBab = e.target.value;
      state.kanjiQuiz = null;
      renderTab();
    } else if (e.target.id === "mSelectWave") {
      state.kotobaWave = e.target.value;
    } else if (e.target.id === "mSelectKQuizScope") {
      state.kquizScope = e.target.value;
      renderTab();
    } else if (e.target.id === "mSelectKQuizMode") {
      state.kquizMode = e.target.value;
    } else if (e.target.id === "mInputKQuizCount") {
      state.kquizCount = clampKotobaQuizCount(e.target.value);
      e.target.value = String(state.kquizCount);
    } else if (e.target.id === "mSelectKaiwaMute") {
      state.kaiwaMuteGender = e.target.value;
    } else if (e.target.id === "mSelectKaiwaSituasi") {
      stopSpeech();
      state.kaiwaSituasiIdx = Math.max(0, Number(e.target.value) || 0);
      state.kaiwaQuiz = null;
      renderTab();
    }
  });

  $("mApp")?.addEventListener("input", (e) => {
    if (e.target.id === "mSearchKotoba") {
      state.kotobaSearch = e.target.value;
      state.kotobaGridPage = 0;
      renderTab();
      const inp = $("mSearchKotoba");
      if (inp) {
        inp.focus();
        inp.setSelectionRange(inp.value.length, inp.value.length);
      }
    } else if (e.target.id === "mSearchRefs") {
      state.refSearch = e.target.value;
      renderTab();
      const inp = $("mSearchRefs");
      if (inp) {
        inp.focus();
        inp.setSelectionRange(inp.value.length, inp.value.length);
      }
    } else if (e.target.id === "mInputRecallAnswer" && state.kquiz) {
      state.kquiz.recallDraft = e.target.value;
    }
  });

  $("mApp")?.addEventListener("click", (e) => {
    const speakBtn = e.target.closest("[data-mspeak]");
    if (speakBtn) {
      speakJa(speakBtn.getAttribute("data-mspeak"));
      return;
    }
    const kLineBtn = e.target.closest("[data-mspeak-kidx]");
    if (kLineBtn) {
      const i = Number(kLineBtn.getAttribute("data-mspeak-kidx"));
      const line = getMobileKaiwa(state.bab)?.lines?.[i];
      if (line) speakJa(line, { gender: line.gender || "neutral" });
      return;
    }
    const mkStyleBtn = e.target.closest("[data-mkstyle]");
    if (mkStyleBtn) {
      stopSpeech();
      const v = mkStyleBtn.getAttribute("data-mkstyle");
      state.kaiwaStyle = v === "casual" || v === "situasi" ? v : "formal";
      state.kaiwaQuiz = null;
      renderTab();
      return;
    }
    const mrefSubBtn = e.target.closest("[data-mref-sub]");
    if (mrefSubBtn) {
      state.refSubView = mrefSubBtn.getAttribute("data-mref-sub") || "list";
      renderTab();
      return;
    }
    const mmensBtn = e.target.closest("[data-mmensetsu-done]");
    if (mmensBtn) {
      const mid = mmensBtn.getAttribute("data-mmensetsu-done");
      const prof = getActiveProfile();
      prof.mensetsu = prof.mensetsu || { practicedIds: [] };
      const set = new Set(prof.mensetsu.practicedIds || []);
      if (set.has(mid)) set.delete(mid);
      else set.add(mid);
      prof.mensetsu.practicedIds = [...set];
      showQuotaBanner(persistProfileStore(window.localStorage, state.store));
      renderTab();
      return;
    }
    const mkpoolBtn = e.target.closest("[data-mkpool]");
    if (mkpoolBtn) {
      state.kotobaPoolFilter = sanitizeKotobaPoolFilter(mkpoolBtn.getAttribute("data-mkpool"));
      state.kotobaGridPage = 0;
      state.kotobaFlippedMap = {};
      state.flashSession = null;
      renderTab();
      return;
    }
    const mkBatchBtn = e.target.closest("[data-mkbatch]");
    if (mkBatchBtn) {
      const b = mkBatchBtn.getAttribute("data-mkbatch");
      state.kotobaBatchSize = ["5", "10", "15", "all"].includes(b) ? b : "10";
      state.kotobaGridPage = 0;
      state.kotobaFlippedMap = {};
      renderTab();
      return;
    }
    const mkDirBtn = e.target.closest("[data-mkflip-dir]");
    if (mkDirBtn) {
      state.kotobaFlipDir = mkDirBtn.getAttribute("data-mkflip-dir") === "id2jp" ? "id2jp" : "jp2id";
      state.kotobaFlippedMap = {};
      renderTab();
      return;
    }
    const mkRomBtn = e.target.closest("[data-mkromaji]");
    if (mkRomBtn) {
      const m = mkRomBtn.getAttribute("data-mkromaji");
      state.kotobaRomajiMode = m === "off" || m === "back" ? m : "on";
      renderTab();
      return;
    }
    const mkFlipCard = e.target.closest("[data-mkcard-flip]");
    if (mkFlipCard) {
      const wid = mkFlipCard.getAttribute("data-mkcard-flip");
      state.kotobaFlippedMap[wid] = !state.kotobaFlippedMap[wid];
      if (state.kotobaAutoAudio && state.kotobaFlippedMap[wid]) {
        const found = getKotobaRaw(state.bab).find((w) => w.id === wid);
        if (found) speakJa(found.kanji || found.kana);
      }
      renderTab();
      return;
    }
    const mktRow = e.target.closest("[data-mktable-reveal]");
    if (mktRow && state.kotobaTableHideMeaning && !e.target.closest("button, a, input, select")) {
      const wid = mktRow.getAttribute("data-mktable-reveal");
      state.kotobaTableRevealed[wid] = !state.kotobaTableRevealed[wid];
      renderTab();
      return;
    }
    const mkmBtn = e.target.closest("[data-mkm-toggle]");
    if (mkmBtn) {
      const wid = mkmBtn.getAttribute("data-mkm-toggle");
      const prof = getActiveProfile();
      prof.kotoba = prof.kotoba || { masteredIds: [], reviewIds: [], chapterScores: {}, totalPlayed: 0, bestStreak: 0 };
      const mSet = new Set(prof.kotoba.masteredIds || []);
      const rSet = new Set(prof.kotoba.reviewIds || []);
      if (mSet.has(wid)) mSet.delete(wid);
      else {
        mSet.add(wid);
        rSet.delete(wid);
      }
      prof.kotoba.masteredIds = [...mSet];
      prof.kotoba.reviewIds = [...rSet];
      showQuotaBanner(persistProfileStore(window.localStorage, state.store));
      renderTab();
      return;
    }
    const mkrBtn = e.target.closest("[data-mkr-toggle]");
    if (mkrBtn) {
      const wid = mkrBtn.getAttribute("data-mkr-toggle");
      const prof = getActiveProfile();
      prof.kotoba = prof.kotoba || { masteredIds: [], reviewIds: [], chapterScores: {}, totalPlayed: 0, bestStreak: 0 };
      const rSet = new Set(prof.kotoba.reviewIds || []);
      if (rSet.has(wid)) rSet.delete(wid);
      else rSet.add(wid);
      prof.kotoba.reviewIds = [...rSet];
      showQuotaBanner(persistProfileStore(window.localStorage, state.store));
      renderTab();
      return;
    }
    const mWriteBtn = e.target.closest("[data-mwrite-word]");
    if (mWriteBtn) {
      const chars = extractKanjiChars(mWriteBtn.getAttribute("data-mwrite-word") || "");
      const babNum = Number(mWriteBtn.getAttribute("data-mwrite-bab")) || state.bab;
      if (chars.length > 0) {
        const allK = [...(window.MNN_N4_KANJI || []), ...getMobileKanjiWritePool("kotoba", [babNum])];
        const items = chars.map((ch) => allK.find((k) => k.kanji === ch) || { id: `mkw_${ch}`, kanji: ch, bab: babNum, arti: "Kanji N4" });
        state.kanjiSubMode = "write";
        state.kanjiWriteSelected = chars;
        state.kanjiWriteBabs = [babNum];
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
        switchTab("kanji");
      }
      return;
    }
    const mkSubBtn = e.target.closest("[data-mkanji-sub]");
    if (mkSubBtn) {
      state.kanjiSubMode = mkSubBtn.getAttribute("data-mkanji-sub") || "cards";
      if (state.kanjiSubMode === "write") {
        state.kanjiWriteStatus = "";
        ensureKanjiWriterAssets({ basePath: ".." })
          .then(() => {
            if (state.tab === "kanji" && state.kanjiSubMode === "write" && !state.kanjiWriteSession) renderTab();
          })
          .catch((err) => {
            state.kanjiWriteStatus = `Gagal memuat aset tulis: ${err?.message || "Unknown"}`;
            if (state.tab === "kanji" && state.kanjiSubMode === "write") renderTab();
          });
      }
      renderTab();
      return;
    }
    const mkwDs = e.target.closest("[data-mkw-ds]");
    if (mkwDs) {
      state.kanjiWriteDataset = mkwDs.getAttribute("data-mkw-ds") === "kotoba" ? "kotoba" : "dek";
      state.kanjiWriteSelected = [];
      state.kanjiWriteSession = null;
      state.kanjiWriteStatus = "";
      ensureKanjiWriterAssets({ basePath: ".." })
        .then(() => {
          if (state.tab === "kanji" && state.kanjiSubMode === "write") renderTab();
        })
        .catch((err) => {
          state.kanjiWriteStatus = `Gagal memuat aset tulis: ${err?.message || "Unknown"}`;
          if (state.tab === "kanji" && state.kanjiSubMode === "write") renderTab();
        });
      renderTab();
      return;
    }
    const mkwLen = e.target.closest("[data-mkw-len]");
    if (mkwLen) {
      state.kanjiWriteLeniency = Number(mkwLen.getAttribute("data-mkw-len")) || 1.3;
      renderTab();
      return;
    }
    const mkwChar = e.target.closest("[data-mkw-char]");
    if (mkwChar) {
      const ch = mkwChar.getAttribute("data-mkw-char");
      const set = new Set(state.kanjiWriteSelected || []);
      if (set.has(ch)) set.delete(ch);
      else set.add(ch);
      state.kanjiWriteSelected = [...set];
      renderTab();
      return;
    }
    const mMensCat = e.target.closest("[data-mmensetsu-cat]");
    if (mMensCat) {
      state.mensetsuCategory = mMensCat.getAttribute("data-mmensetsu-cat") || "all";
      renderTab();
      return;
    }
    const mkwPm = e.target.closest("[data-mkw-pm]");
    if (mkwPm) {
      state.kanjiWritePracticeMode = mkwPm.getAttribute("data-mkw-pm") === "test" ? "test" : "hafalan";
      renderTab();
      return;
    }
    const mkwBp = e.target.closest("[data-mkw-bpreset]");
    if (mkwBp) {
      const p = mkwBp.getAttribute("data-mkw-bpreset");
      if (p === "all") state.kanjiWriteBabs = Array.from({ length: BAB_RANGE.TOTAL }, (_, i) => BAB_RANGE.MIN + i);
      else {
        const [a, b] = p.split("-").map(Number);
        state.kanjiWriteBabs = Array.from({ length: b - a + 1 }, (_, i) => a + i);
      }
      state.kanjiWriteSelected = [];
      renderTab();
      return;
    }
    const mkwLoop = e.target.closest("[data-mkw-loop]");
    if (mkwLoop) {
      state.kanjiWriteLoop = sanitizeLoopTarget(mkwLoop.getAttribute("data-mkw-loop"));
      renderTab();
      return;
    }
    const mkdMode = e.target.closest("[data-mkd-mode]");
    if (mkdMode) {
      state.kanjiDrillMode = mkdMode.getAttribute("data-mkd-mode") || "kanji2arti";
      renderTab();
      return;
    }
    const mkdBp = e.target.closest("[data-mkd-bp]");
    if (mkdBp) {
      const p = mkdBp.getAttribute("data-mkd-bp");
      if (p === "all") state.kanjiDrillBabs = Array.from({ length: BAB_RANGE.TOTAL }, (_, i) => BAB_RANGE.MIN + i);
      else {
        const [a, b] = p.split("-").map(Number);
        state.kanjiDrillBabs = Array.from({ length: b - a + 1 }, (_, i) => a + i);
      }
      renderTab();
      return;
    }
    const mkdLoop = e.target.closest("[data-mkd-loop]");
    if (mkdLoop) {
      state.kanjiDrillLoop = sanitizeLoopTarget(mkdLoop.getAttribute("data-mkd-loop"));
      renderTab();
      return;
    }
    const mkdOpt = e.target.closest("[data-mkd-opt]");
    if (mkdOpt && state.kanjiDrillSession && !state.kanjiDrillSession.finished) {
      const ses = state.kanjiDrillSession;
      if (ses.picked === undefined) {
        ses.picked = Number(mkdOpt.getAttribute("data-mkd-opt"));
        if (ses.picked === ses.currentQ.answer) ses.correctCount = (ses.correctCount || 0) + 1;
        else if (!ses.hideClue) queueRequeueItem(ses.deck, ses.idx, ses.deck[ses.idx], 2);
        renderTab();
      }
      return;
    }
    const mKaiwaQOpt = e.target.closest("[data-mkaiwa-qopt]");
    if (mKaiwaQOpt && state.kaiwaQuiz && !state.kaiwaQuiz.finished) {
      if (state.kaiwaQuiz.answers[state.kaiwaQuiz.idx] === undefined) {
        state.kaiwaQuiz.answers[state.kaiwaQuiz.idx] = Number(mKaiwaQOpt.getAttribute("data-mkaiwa-qopt"));
        renderTab();
      }
      return;
    }
    const kmBtn = e.target.closest("[data-mkotoba-mode]");
    if (kmBtn) {
      state.kotobaMode = kmBtn.getAttribute("data-mkotoba-mode");
      renderTab();
      return;
    }
    const emojiBtn = e.target.closest("[data-memoji]");
    if (emojiBtn) {
      const sz = emojiBtn.getAttribute("data-memoji");
      if (KOTOBA_EMOJI_SIZES.includes(sz)) {
        state.prefs.kotobaEmojiSize = sz;
        showQuotaBanner(persistPrefs(window.localStorage, state.prefs));
        renderTab();
      }
      return;
    }
    const kqBtn = e.target.closest("[data-mkquiz-opt]");
    if (kqBtn && state.kquiz && !state.kquiz.finished && !state.kquiz.results[state.kquiz.idx]) {
      const picked = Number(kqBtn.getAttribute("data-mkquiz-opt"));
      const cur = state.kquiz.qs[state.kquiz.idx];
      const ok = picked === cur.answer;
      state.kquiz.results[state.kquiz.idx] = { picked, correct: ok };
      state.kquiz.streak = ok ? state.kquiz.streak + 1 : 0;
      const prof = getActiveProfile();
      prof.kotoba.totalPlayed = (prof.kotoba.totalPlayed || 0) + 1;
      prof.kotoba.bestStreak = Math.max(prof.kotoba.bestStreak || 0, state.kquiz.streak);
      showQuotaBanner(persistProfileStore(window.localStorage, state.store));
      renderTab();
      return;
    }
    const mqBtn = e.target.closest("[data-mmquiz-opt]");
    if (mqBtn && state.mquiz && !state.mquiz.finished) {
      state.mquiz.answers[state.mquiz.idx] = Number(mqBtn.getAttribute("data-mmquiz-opt"));
      renderTab();
      return;
    }
    const kqOpt = e.target.closest("[data-mkanji-opt]");
    if (kqOpt && state.kanjiQuiz && !state.kanjiQuiz.finished && state.kanjiQuiz.answers[state.kanjiQuiz.idx] === undefined) {
      state.kanjiQuiz.answers[state.kanjiQuiz.idx] = Number(kqOpt.getAttribute("data-mkanji-opt"));
      renderTab();
      return;
    }
    const mmqModeBtn = e.target.closest("[data-mmqmode]");
    if (mmqModeBtn) {
      state.mquizModeTag = mmqModeBtn.getAttribute("data-mmqmode") === "rapid" ? "rapid" : "flash";
      state.mquizLimit = state.mquizModeTag === "rapid" ? 20 : 15;
      renderTab();
      return;
    }
    const mmqCountBtn = e.target.closest("[data-mmqcount]");
    if (mmqCountBtn) {
      state.mquizLimit = clampChapterQuizCount(mmqCountBtn.getAttribute("data-mmqcount"));
      renderTab();
      return;
    }
    const mrefCatBtn = e.target.closest("[data-mref-cat]");
    if (mrefCatBtn) {
      state.refCategory = mrefCatBtn.getAttribute("data-mref-cat") || "all";
      renderTab();
      return;
    }
    const kanjiCard = e.target.closest("[data-mkanji-toggle]");
    if (kanjiCard) {
      const id = kanjiCard.getAttribute("data-mkanji-toggle");
      if (state.kanjiRevealed.has(id)) state.kanjiRevealed.delete(id);
      else state.kanjiRevealed.add(id);
      renderTab();
      return;
    }

    const id = e.target.closest("button")?.id || e.target.id;
    if (id === "btnMobKotobaSettings") {
      state.kotobaSettingsOpen = !state.kotobaSettingsOpen;
      renderTab();
    } else if (id === "btnMobShuffleKotoba") {
      const ids = getKotobaRaw(state.bab).map((w) => w.id);
      for (let i = ids.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [ids[i], ids[j]] = [ids[j], ids[i]];
      }
      state.kotobaShuffledOrder = ids;
      state.kotobaGridPage = 0;
      state.kotobaFlippedMap = {};
      renderTab();
    } else if (id === "btnMobAutoAudio") {
      state.kotobaAutoAudio = !state.kotobaAutoAudio;
      renderTab();
    } else if (id === "btnMobFlipAllOpen") {
      const { visible } = getMobFilteredGridPool();
      const allOpen = visible.length > 0 && visible.every((w) => !!state.kotobaFlippedMap[w.id]);
      visible.forEach((w) => {
        state.kotobaFlippedMap[w.id] = !allOpen;
      });
      renderTab();
    } else if (id === "btnMobFlipAllClose") {
      state.kotobaFlippedMap = {};
      renderTab();
    } else if (id === "btnMobPrevWave") {
      state.kotobaGridPage = Math.max(0, (state.kotobaGridPage || 0) - 1);
      state.kotobaFlippedMap = {};
      renderTab();
    } else if (id === "btnMobNextWave" || id === "btnMobNextWaveBanner") {
      state.kotobaGridPage = (state.kotobaGridPage || 0) + 1;
      state.kotobaFlippedMap = {};
      renderTab();
    } else if (id === "btnMobDoneGoQuiz") {
      switchTab("kquiz");
    } else if (id === "btnMobResetKotobaFilter") {
      state.kotobaPoolFilter = "all";
      state.kotobaSearch = "";
      state.kotobaGridPage = 0;
      renderTab();
    } else if (id === "btnMobHideMeaning") {
      state.kotobaTableHideMeaning = !state.kotobaTableHideMeaning;
      state.kotobaTableRevealed = {};
      renderTab();
    } else if (id === "btnMobToggleLegacy") {
      state.kotobaShowLegacy = !state.kotobaShowLegacy;
      renderTab();
    } else if (id === "btnStartMobileFlash") {
      const prof = getActiveProfile();
      const rawBab = getKotobaRaw(state.bab);
      const { filtered } = filterKotobaPool(rawBab, state.kotobaPoolFilter, prof.kotoba?.masteredIds, prof.kotoba?.reviewIds);
      const sourcePool = state.kotobaPoolFilter !== "all" && filtered.length ? filtered : rawBab;
      state.flashSession = createFlashcardSession(sourcePool, {
        waveSize: state.kotobaWave,
        includeLegacyEdition: state.prefs.includeLegacyEdition
      });
      renderTab();
    } else if (id === "btnMobQuizUnmastered") {
      state.kquizScope = "unmastered";
      buildKotobaQuiz(state.bab);
      switchTab("kquiz");
    } else if (id === "mobileFlashCard" || e.target.closest("#mobileFlashCard")) {
      if (state.flashSession && !state.flashSession.finished) {
        state.flashSession.flipped = !state.flashSession.flipped;
        renderTab();
      }
    } else if ((id === "btnMobFlashHit" || id === "btnMobFlashMiss") && state.flashSession) {
      state.flashSession = gradeFlashcard(state.flashSession, id === "btnMobFlashHit");
      if (state.flashSession.finished) {
        const prof = getActiveProfile();
        prof.kotoba.masteredIds = [...new Set([...(prof.kotoba.masteredIds || []), ...state.flashSession.masteredIds])];
        prof.kotoba.reviewIds = [...new Set(state.flashSession.reviewIds)];
        showQuotaBanner(persistProfileStore(window.localStorage, state.store));
      }
      renderTab();
    } else if (id === "btnResetMobileFlash") {
      state.flashSession = null;
      renderTab();
    } else if (id === "btnStartMobileKQuiz") {
      buildKotobaQuiz(state.bab);
      renderTab();
    } else if (id === "btnCheckMobileRecall" && state.kquiz) {
      const cur = state.kquiz.qs[state.kquiz.idx];
      const ok = isRecallAnswerCorrect(cur.card, state.kquiz.recallDraft || "");
      state.kquiz.results[state.kquiz.idx] = { picked: state.kquiz.recallDraft || "", correct: ok };
      state.kquiz.streak = ok ? state.kquiz.streak + 1 : 0;
      const prof = getActiveProfile();
      prof.kotoba.totalPlayed = (prof.kotoba.totalPlayed || 0) + 1;
      prof.kotoba.bestStreak = Math.max(prof.kotoba.bestStreak || 0, state.kquiz.streak);
      showQuotaBanner(persistProfileStore(window.localStorage, state.store));
      renderTab();
    } else if (id === "btnNextMobileKQuiz" && state.kquiz) {
      if (state.kquiz.idx + 1 < state.kquiz.qs.length) {
        state.kquiz.idx += 1;
        state.kquiz.recallDraft = "";
      } else {
        state.kquiz.finished = true;
        const ok = state.kquiz.qs.filter((_, i) => state.kquiz.results[i]?.correct).length;
        const scopeKey = state.kquiz.scope === "all" ? "all" : `bab_${state.kquiz.bab}`;
        const prof = getActiveProfile();
        prof.kotoba.chapterScores = prof.kotoba.chapterScores || {};
        prof.kotoba.chapterScores[scopeKey] = upsertBestScore(prof.kotoba.chapterScores[scopeKey], ok, state.kquiz.qs.length);
        recordProfileHistory(prof, {
          kind: "kotoba",
          scope: scopeKey,
          label: `Kuis Kotoba Mobile (${scopeKey})`,
          correct: ok,
          total: state.kquiz.qs.length
        });
        showQuotaBanner(persistProfileStore(window.localStorage, state.store));
      }
      renderTab();
    } else if (id === "btnResetMobileKQuiz") {
      state.kquiz = null;
      renderTab();
    } else if (id === "btnStartMobileKanjiQuiz") {
      const allFull = window.MNN_N4_KANJI || [];
      const scoped = state.kanjiBab === "all" ? allFull : allFull.filter((k) => k.bab === Number(state.kanjiBab));
      const qs = buildKanjiQuizQuestions(scoped, { count: 10, includeLegacyEdition: state.prefs.includeLegacyEdition, distractorPool: allFull });
      state.kanjiQuiz = { qs, idx: 0, answers: {}, finished: false };
      renderTab();
    } else if (id === "btnNextMobileKanjiQuiz" && state.kanjiQuiz) {
      if (state.kanjiQuiz.idx + 1 < state.kanjiQuiz.qs.length) state.kanjiQuiz.idx += 1;
      else {
        state.kanjiQuiz.finished = true;
        const ok = state.kanjiQuiz.qs.filter((q, i) => state.kanjiQuiz.answers[i] === q.answer).length;
        const scopeKey = state.kanjiBab === "all" ? "all" : `bab_${state.kanjiBab}`;
        const prof = getActiveProfile();
        prof.kanji = prof.kanji || {};
        prof.kanji[scopeKey] = upsertBestScore(prof.kanji[scopeKey], ok, state.kanjiQuiz.qs.length);
        recordProfileHistory(prof, {
          kind: "kanji_quiz",
          scope: scopeKey,
          label: `Kuis Kanji Mobile (${scopeKey})`,
          correct: ok,
          total: state.kanjiQuiz.qs.length
        });
        showQuotaBanner(persistProfileStore(window.localStorage, state.store));
      }
      renderTab();
    } else if (id === "btnMobStartKaiwaQuiz") {
      const isSit = state.kaiwaStyle === "situasi";
      const isCas = state.kaiwaStyle === "casual";
      const sitList = Array.isArray(window.MNN_N4_KAIWA_SITUASI) ? window.MNN_N4_KAIWA_SITUASI : [];
      const sitObj = sitList[state.kaiwaSituasiIdx || 0];
      const pool = isSit
        ? (sitObj?.quiz || [])
        : isCas
        ? (window.MNN_N4_KAIWA_QUIZ?.casual?.[String(state.bab)] || [])
        : (window.MNN_N4_KAIWA_QUIZ?.formal?.[String(state.bab)] || []);
      if (pool.length > 0) {
        state.kaiwaQuiz = { style: state.kaiwaStyle, bab: state.bab, situasiIdx: state.kaiwaSituasiIdx || 0, situasiId: sitObj?.id || "", qs: pool, idx: 0, answers: {}, finished: false };
        renderTab();
      }
    } else if (id === "btnMobNextKaiwaQuiz" && state.kaiwaQuiz) {
      const kqs = state.kaiwaQuiz;
      if (kqs.idx + 1 < kqs.qs.length) kqs.idx += 1;
      else {
        kqs.finished = true;
        const ok = kqs.qs.filter((q, i) => kqs.answers[i] === q.answer).length;
        const scope = kqs.style === "situasi" ? `situasi_${kqs.situasiId}` : kqs.style === "casual" ? `bab_${kqs.bab}_casual` : String(kqs.bab);
        const prof = getActiveProfile();
        prof.kaiwaQuiz = prof.kaiwaQuiz || {};
        prof.kaiwaQuiz[scope] = upsertBestScore(prof.kaiwaQuiz[scope], ok, kqs.qs.length);
        recordProfileHistory(prof, {
          kind: "kaiwa",
          scope,
          label: `Kuis Kaiwa Mobile (${scope})`,
          correct: ok,
          total: kqs.qs.length
        });
        showQuotaBanner(persistProfileStore(window.localStorage, state.store));
      }
      renderTab();
    } else if (id === "btnMobCloseKaiwaQuiz") {
      state.kaiwaQuiz = null;
      renderTab();
    } else if (id === "btnMobKwClearChars") {
      state.kanjiWriteSelected = [];
      renderTab();
    } else if (id === "btnMobStartKanjiWrite" || id === "btnMobRestartKanjiWrite") {
      const pool = getMobileKanjiWritePool(state.kanjiWriteDataset, state.kanjiWriteBabs).filter((k) => k.hasStroke !== false);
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
        renderTab();
      } else {
        state.kanjiWriteStatus = "Pilih minimal 1 Bab/Kanji sebelum mulai menulis.";
        renderTab();
      }
    } else if (id === "btnMobCloseKanjiWrite") {
      state.kanjiWriteSession = null;
      renderTab();
    } else if (id === "btnMobKwDemo") {
      mountMobileKanjiWriter(true);
    } else if (id === "btnMobKwClear") {
      if (state.kanjiWriteSession) state.kanjiWriteSession.mistakes = 0;
      state.kanjiWriteStatus = "";
      mountMobileKanjiWriter(false);
    } else if (id === "btnMobKwOutline") {
      state.kanjiWriteShowOutline = !state.kanjiWriteShowOutline;
      renderTab();
    } else if ((id === "btnMobKwSkip" || id === "btnMobKanjiWriteNext") && state.kanjiWriteSession) {
      advanceMobileKanjiWriteCard();
    } else if (id === "btnMobKdClue") {
      state.kanjiDrillHideClue = !state.kanjiDrillHideClue;
      renderTab();
    } else if (id === "btnMobStartKd") {
      const allFull = window.MNN_N4_KANJI || [];
      const wanted = new Set((state.kanjiDrillBabs || []).map(Number));
      const baseItems = wanted.size === 0 ? [] : allFull.filter((k) => wanted.has(Number(k.bab)));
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
          currentQ: buildKanjiDrillQuestion(deck[0], allFull, { mode: state.kanjiDrillMode, hideClue: state.kanjiDrillHideClue }),
          picked: undefined,
          correctCount: 0,
          finished: false
        };
        renderTab();
      }
    } else if (id === "btnMobNextKd" && state.kanjiDrillSession) {
      const ses = state.kanjiDrillSession;
      const allFull = window.MNN_N4_KANJI || [];
      if (ses.idx + 1 < ses.deck.length) {
        ses.idx += 1;
        ses.picked = undefined;
        ses.currentQ = buildKanjiDrillQuestion(ses.deck[ses.idx], allFull, { mode: ses.mode, hideClue: ses.hideClue });
      } else if (sanitizeLoopTarget(ses.loopTarget) === 0 && ses.baseItems.length > 0) {
        ses.round = (ses.round || 1) + 1;
        ses.deck = buildLoopedDeck(ses.baseItems, 1);
        ses.idx = 0;
        ses.picked = undefined;
        ses.currentQ = buildKanjiDrillQuestion(ses.deck[0], allFull, { mode: ses.mode, hideClue: ses.hideClue });
      } else {
        ses.finished = true;
        const prof = getActiveProfile();
        recordProfileHistory(prof, {
          kind: "kanji_drill",
          scope: `${state.kanjiDrillBabs.length}_bab`,
          label: `Drill Kanji Mobile (${ses.mode})`,
          correct: ses.correctCount || 0,
          total: ses.deck.length
        });
        showQuotaBanner(persistProfileStore(window.localStorage, state.store));
      }
      renderTab();
    } else if (id === "btnMobResetKd") {
      state.kanjiDrillSession = null;
      renderTab();
    } else if (id === "btnCloseMobileKanjiQuiz") {
      state.kanjiQuiz = null;
      renderTab();
    } else if (id === "btnMobPlayAllKaiwa") {
      playMobileKaiwa(getMobileKaiwa(state.bab));
    } else if (id === "btnMobStopKaiwa") {
      stopSpeech();
      renderTab();
    } else if (id === "btnMobToggleIntro") {
      state.prefs.kaiwaWithIntro = !(state.prefs.kaiwaWithIntro !== false);
      showQuotaBanner(persistPrefs(window.localStorage, state.prefs));
      renderTab();
    } else if (id === "btnMobToggleLR") {
      state.kaiwaListenRepeat = !state.kaiwaListenRepeat;
      renderTab();
    } else if (id === "btnMobToggleHideId") {
      state.kaiwaHideId = !state.kaiwaHideId;
      renderTab();
    } else if (id === "btnModulGoPc") {
      goPcDesktop();
    } else if (id === "btnMobResetSeenBank") {
      const prof = getActiveProfile();
      if (prof.seenBankIds) delete prof.seenBankIds[String(state.bab)];
      showQuotaBanner(persistProfileStore(window.localStorage, state.store));
      renderTab();
    } else if (id === "btnStartMobileMQuiz") {
      buildModuleQuiz(state.bab);
      renderTab();
    } else if (id === "btnNextMobileMQuiz" && state.mquiz) {
      if (state.mquiz.idx + 1 < state.mquiz.qs.length) {
        state.mquiz.idx += 1;
        renderTab();
      } else {
        finishMobileModuleQuiz();
      }
    } else if (id === "btnResetMobileMQuiz") {
      state.mquiz = null;
      renderTab();
    }
  });
}

function initMobilePwa() {
  const btnInstall = $("btnMobInstallPwa");
  const hint = $("mInstallHint");

  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    state.deferredPrompt = event;
  });

  btnInstall?.addEventListener("click", async () => {
    if (state.deferredPrompt) {
      state.deferredPrompt.prompt();
      await state.deferredPrompt.userChoice;
      state.deferredPrompt = null;
      return;
    }
    if (hint) {
      hint.hidden = false;
      hint.innerHTML = `<span>Untuk pasang di HP: buka menu browser <strong>⋮</strong> lalu pilih <strong>Add to Home screen</strong>.</span><button type="button" class="m-top-pill" id="btnDismissHint">Tutup</button>`;
      $("btnDismissHint")?.addEventListener("click", () => {
        hint.hidden = true;
      });
    }
  });

  if ("serviceWorker" in navigator) {
    // Sengaja TANPA auto-reload, paksa-aktif SW, atau update berkala agar tidak
    // menarik request berat ke hosting gratis dan tidak reload tiba-tiba.
    const registerSw = () => {
      navigator.serviceWorker
        .register(`../sw.js?v=${ASSET_VERSION}`, { scope: "../", updateViaCache: "none" })
        .catch(() => {});
    };
    if (document.readyState === "complete") registerSw();
    else window.addEventListener("load", registerSw, { once: true });
  }
  window.addEventListener("pageshow", (ev) => {
    if (!ev?.persisted) return;
    try {
      const device = detectDeviceProfile();
      if (canSwitchToDesktop(device) && window.localStorage.getItem("mnn_n4_ui_mode") === "desktop") {
        window.location.replace("../?mode=desktop" + (window.location.hash || ""));
      }
    } catch {
      // ignore
    }
  });
}

function init() {
  try {
    const params = new URLSearchParams(window.location.search);
    const qMode = params.get("mode");
    if (qMode === "mobile") {
      window.localStorage.setItem("mnn_n4_ui_mode", "mobile");
      params.delete("mode");
      const qs = params.toString();
      const cleanUrl = window.location.pathname + (qs ? `?${qs}` : "") + (window.location.hash || "");
      if (window.history && typeof window.history.replaceState === "function") {
        window.history.replaceState(null, "", cleanUrl);
      }
    }
  } catch {
    // ignore
  }
  state.theme = loadTheme(window.localStorage);
  state.prefs = loadPrefs(window.localStorage);
  state.store = loadProfileStore(window.localStorage);

  syncChrome();
  bindEvents();
  initMobilePwa();

  // URL routing: baca hash lebih dulu, baru render tab yang diminta.
  initRoute("#/kotoba");
  onRouteChange((parts) => applyRoute(parts));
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
