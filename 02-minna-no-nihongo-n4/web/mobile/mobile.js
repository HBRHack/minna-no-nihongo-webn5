import {
  ASSET_VERSION,
  BAB_RANGE,
  CHAPTER_QUIZ_MAX,
  MOBILE_TAB_META,
  READING_AID_MODES
} from "../core/config.js";
import { canSwitchToDesktop, detectDeviceProfile, isMobileTabAllowed } from "../core/device.js";
import { filterTestablePool } from "../core/edition.js";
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
  upsertBestScore
} from "../core/store.js";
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
  kotobaMode: "list", // "list" | "flash"
  kotobaWave: "10",
  flashSession: null,
  kquizScope: "chapter", // "chapter" | "all"
  kquizCount: 10,
  kquizMode: "mcq", // "mcq" | "recall" | "mixed"
  kquiz: null,
  mquiz: null,
  mquizModeTag: "flash", // "flash" (10-15) | "rapid" (20-25)
  mquizLimit: 15,
  kanjiBab: "all",
  kanjiQuiz: null,
  kanjiRevealed: new Set(),
  refCategory: "all", // "all" | "rambu" | "administrasi" | "komunikasi" | "survive"
  refSearch: "",
  kaiwaStyle: "formal", // "formal" | "casual"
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
const REF_CATEGORIES = ["all", "rambu", "administrasi", "komunikasi", "survive"];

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
  state.bab = next;
  state.flashSession = null;
  state.kquiz = null;
  state.mquiz = null;
  state.kotobaShowLegacy = false;
  state.kotobaSearch = "";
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
      state.refCategory = REF_CATEGORIES.includes(p[1]) ? p[1] : "all";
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

function renderKotobaTab() {
  const rawList = orderKotobaEd2First(getKotobaRaw(state.bab));
  const testable = getKotoba(state.bab);
  const legacyCount = Math.max(0, rawList.length - testable.length);
  const visibleList = state.kotobaShowLegacy ? rawList : testable;
  const modeSwitch = `
    <div class="m-chip-row" style="margin-bottom:8px;">
      <button type="button" class="m-chip ${state.kotobaMode === "list" ? "is-active" : ""}" data-mkotoba-mode="list">📋 Daftar (${visibleList.length})</button>
      <button type="button" class="m-chip ${state.kotobaMode === "flash" ? "is-active" : ""}" data-mkotoba-mode="flash">🃏 Flashcard Flip (${testable.length})</button>
    </div>
    <div class="m-chip-row" style="margin-bottom:10px;align-items:center;">
      ${mobEmojiChipsHtml()}
      ${legacyCount > 0 ? `<button type="button" class="m-chip ${state.kotobaShowLegacy ? "is-active" : ""}" id="btnMobToggleLegacy">${state.kotobaShowLegacy ? "🙈 Tutup Ed.1" : `📦 Ed.1 (${legacyCount})`}</button>` : ""}
    </div>
  `;

  if (state.kotobaMode === "flash") {
    const fs = state.flashSession;
    if (!fs) {
      return `
        <article class="m-card">
          ${modeSwitch}
          <div class="m-row-between" style="margin-bottom:10px;">
            <select id="mSelectBab" class="m-select">${babOptionsHtml(state.bab)}</select>
            <select id="mSelectWave" class="m-select">
              ${["5", "10", "15", "all"].map((w) => `<option value="${w}" ${state.kotobaWave === w ? "selected" : ""}>${w === "all" ? `Semua (${testable.length})` : `${w} Kartu`}</option>`).join("")}
            </select>
          </div>
          <p style="font-size:12.5px;">Kartu bertanda Belum Hafal diulang maksimal ${MAX_FLASHCARD_REQUEUE}×. Materi Ref. Ed. 1 tidak ikut uji default.</p>
          <button type="button" class="m-btn-primary" id="btnStartMobileFlash" style="margin-top:10px;width:100%;">Mulai Flashcard Bab ${state.bab}</button>
        </article>
      `;
    }
    if (fs.finished) {
      return `
        <article class="m-card">
          ${modeSwitch}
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
    ? visibleList.filter((w) => [w.kana, w.kanji, w.romaji, w.arti].some((f) => String(f || "").toLowerCase().includes(q)))
    : visibleList;

  const cards = list.map((w) => {
    const jp = w.kanji || w.kana;
    return `
      <article class="m-item-card">
        <div class="m-row-between">
          <div>
            <div class="m-jp">${mobEmojiHtml(w)}${renderFuriganaHtml(jp)}</div>
            <div class="romaji">${escapeHtml(w.romaji || "")}</div>
          </div>
          <button type="button" class="m-top-pill" data-mspeak="${escapeHtml(jp)}">🔊</button>
        </div>
        <div style="font-size:13.5px;color:var(--color-ink-muted);">${escapeHtml(w.arti || "")}</div>
        <div class="m-row-between">${editionBadgeHtml(w, "m-ed-pill")}</div>
      </article>
    `;
  }).join("");

  return `
    <article class="m-card">
      ${modeSwitch}
      <div class="m-row-between" style="margin-bottom:10px;">
        <select id="mSelectBab" class="m-select">${babOptionsHtml(state.bab)}</select>
        <input type="search" id="mSearchKotoba" class="m-select" placeholder="Cari kata..." value="${escapeHtml(state.kotobaSearch)}">
      </div>
      <p style="font-size:12px;">Menampilkan ${list.length} kotoba Bab ${state.bab} (${state.kotobaShowLegacy ? "termasuk Arsip Ed.1" : "Edisi 2 Aktif"}).</p>
    </article>
    <div class="m-item-list">${cards || `<article class="m-card"><p>Tidak ada kotoba cocok.</p></article>`}</div>
  `;
}

function buildKotobaQuiz(bab) {
  const pool = state.kquizScope === "all" ? getAllKotobaRaw() : getKotobaRaw(bab);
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

  if (!state.kquiz || (state.kquiz.scope === "chapter" && state.kquiz.bab !== state.bab)) {
    return `
      <article class="m-card">
        <div class="m-ed-row">
          <span class="m-ed-pill is-ed2">Streak: ${kStats.bestStreak || 0}</span>
          ${best ? `<span class="m-ed-pill is-ed2">Terbaik: ${best.bestPct}%</span>` : ""}
        </div>
        <div class="m-row-between" style="margin-bottom:8px;">
          <select id="mSelectKQuizScope" class="m-select">
            <option value="chapter" ${state.kquizScope === "chapter" ? "selected" : ""}>Bab ${state.bab}</option>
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
      ${done ? `<div class="m-explain">${renderFuriganaHtml(q.explain || "")}</div>` : ""}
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

  return `
    <article class="m-card">
      <div class="m-row-between" style="margin-bottom:8px;">
        <select id="mSelectBab" class="m-select">${babOptionsHtml(state.bab)}</select>
        <div style="display:flex;gap:6px;">
          <button type="button" class="m-btn-primary" id="btnMobPlayAllKaiwa">▶ Putar</button>
          <button type="button" class="m-btn-soft" id="btnMobStopKaiwa">⏹</button>
        </div>
      </div>
      <h2>${escapeHtml(kaiwa.title || "")}</h2>
      <p>${escapeHtml(kaiwa.scene || "")}</p>
      <div class="m-chip-row" style="margin-top:8px;">
        <button type="button" class="m-chip ${!isCasual ? "is-active" : ""}" data-mkstyle="formal">👔 Sopan</button>
        <button type="button" class="m-chip ${isCasual ? "is-active" : ""}" data-mkstyle="casual">😎 Kasual</button>
        <button type="button" class="m-chip ${withIntro ? "is-active" : ""}" id="btnMobToggleIntro">🎙️ Intro CD: ${withIntro ? "ON" : "OFF"}</button>
        <button type="button" class="m-chip ${state.kaiwaListenRepeat ? "is-active" : ""}" id="btnMobToggleLR">🔁 Jeda 4 dtk</button>
        <button type="button" class="m-chip ${state.kaiwaHideId ? "is-active" : ""}" id="btnMobToggleHideId">🙈 Arti ID</button>
        <select id="mSelectKaiwaMute" class="m-select">
          <option value="off" ${state.kaiwaMuteGender === "off" ? "selected" : ""}>Roleplay: Semua</option>
          <option value="male" ${state.kaiwaMuteGender === "male" ? "selected" : ""}>Mute Pria (2,6 dtk)</option>
          <option value="female" ${state.kaiwaMuteGender === "female" ? "selected" : ""}>Mute Wanita (2,6 dtk)</option>
        </select>
      </div>
      ${isCasual ? `<p style="font-size:11.5px;color:var(--color-accent);margin-top:4px;">😎 Mode Kasual aktif: タメ口 (bentuk biasa santai antar teman).</p>` : ""}
      <p style="font-size:11.5px;margin-top:6px;">${escapeHtml(state.kaiwaStatus || routerStatus)}</p>
      ${narHtml}
    </article>
    <div class="m-item-list">${lines}</div>
  `;
}

function renderRefsTab() {
  const allRefs = window.MNN_N4_REFERENCES || window.MNN_N4_REFERENSI || [];
  const cats = [
    { id: "all", label: "Semua" },
    { id: "rambu", label: "🚧 Rambu" },
    { id: "administrasi", label: "📮 Alamat & Gaji" },
    { id: "komunikasi", label: "🗣️ Komunikasi" },
    { id: "survive", label: "📡 NHK & Survive" }
  ];
  const counts = {};
  cats.forEach((c) => {
    counts[c.id] = c.id === "all" ? allRefs.length : allRefs.filter((r) => r.category === c.id).length;
  });

  const q = state.refSearch.trim().toLowerCase();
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

  const filterCard = `
    <article class="m-card">
      <h2 style="margin-bottom:4px;">🇯🇵 Panduan Survive Jepang (Tanpa Kuis)</h2>
      <p style="font-size:12px;margin-bottom:8px;">Rambu, alamat &amp; resi paket, slip gaji, komunikasi 本音/建前, SIM/Wi-Fi, aturan NHK &amp; darurat.</p>
      <input type="search" id="mSearchRefs" class="m-search" placeholder="Cari rambu, alamat, gaji, NHK..." value="${escapeHtml(state.refSearch)}" style="margin-bottom:8px;">
      <div class="m-chip-row">
        ${cats.map((c) => `<button type="button" class="m-chip ${state.refCategory === c.id ? "is-active" : ""}" data-mref-cat="${c.id}">${escapeHtml(c.label)} (${counts[c.id]})</button>`).join("")}
      </div>
    </article>
  `;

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

  return filterCard + (body || `<article class="m-card"><p>Tidak ada panduan yang cocok dengan "${escapeHtml(state.refSearch)}".</p></article>`);
}

function renderKanjiTab() {
  const allFull = window.MNN_N4_KANJI || [];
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
      return `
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
    return `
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
          <span class="m-ed-pill is-ed2">Bab ${k.bab} · ${open ? "Tutup" : "Ketuk Arti"}</span>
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

  return `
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
      state.bab = Number(e.target.value) || BAB_RANGE.MIN;
      state.flashSession = null;
      state.kquiz = null;
      state.mquiz = null;
      state.kotobaShowLegacy = false;
      state.kotobaSearch = "";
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
    }
  });

  $("mApp")?.addEventListener("input", (e) => {
    if (e.target.id === "mSearchKotoba") {
      state.kotobaSearch = e.target.value;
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
      state.kaiwaStyle = mkStyleBtn.getAttribute("data-mkstyle") === "casual" ? "casual" : "formal";
      renderTab();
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

    const id = e.target.id;
    if (id === "btnMobToggleLegacy") {
      state.kotobaShowLegacy = !state.kotobaShowLegacy;
      renderTab();
    } else if (id === "btnStartMobileFlash") {
      state.flashSession = createFlashcardSession(getKotobaRaw(state.bab), {
        waveSize: state.kotobaWave,
        includeLegacyEdition: state.prefs.includeLegacyEdition
      });
      renderTab();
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
        showQuotaBanner(persistProfileStore(window.localStorage, state.store));
      }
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
    let swReloading = false;
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (swReloading) return;
      try {
        const now = Date.now();
        const prev = Number(window.sessionStorage.getItem("mnn_n4_sw_reloaded_at") || 0);
        if (now - prev < 3000) return;
        window.sessionStorage.setItem("mnn_n4_sw_reloaded_at", String(now));
      } catch {
        // ignore
      }
      swReloading = true;
      window.location.reload();
    });
    window.addEventListener("load", () => {
      navigator.serviceWorker
        .register(`../sw.js?v=${ASSET_VERSION}`, { scope: "../", updateViaCache: "none" })
        .then((reg) => reg?.update?.().catch(() => {}))
        .catch(() => {});
    });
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
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
