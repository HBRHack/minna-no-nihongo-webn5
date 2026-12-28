/**
 * Validasi Modul Irodori A1 (にゅうもん — Mode Kana Murni + Scoped Signboard Kanji).
 * Memeriksa metadata (9 topik, 18 bab, 79 Can-do), kelengkapan konten Bab 1–18,
 * kebijakan Kana murni & pengecualian keepKanji: true (wajib furigana ketat),
 * isolasi storage/mobile, aset lokal index.html, serta precache & versi sw.js.
 *
 * Pakai: node 01-minna-no-nihongo-n5/tools/validate-irodori-a1.mjs
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const n5Root = join(fileURLToPath(new URL("..", import.meta.url)));
const webDir = join(n5Root, "web");
const irodoriDir = join(webDir, "irodori");
const dataDir = join(irodoriDir, "data");

const KANJI_RE = /[\u4e00-\u9faf\u3005\u30f6]/;
const KANJI_GLOBAL_RE = /[\u4e00-\u9faf\u3005\u30f6]+/g;
const FURIGANA_PAIR_RE = /([0-9０-９,]*[\u4e00-\u9faf\u3005\u30f6]+)\[([\u3040-\u309f\u30a0-\u30ffー]+)\]/g;
const WAVE_FILES = ["bab-01-06.js", "bab-07-12.js", "bab-13-18.js"];
const CANDO_TEST_FILES = [
  "irodori-cando-tests-01-06.js",
  "irodori-cando-tests-07-12.js",
  "irodori-cando-tests-13-18.js"
];

const problems = [];
const fail = (msg) => problems.push(msg);

function checkBracketsBalanced(label, text) {
  let depth = 0;
  for (const ch of String(text || "")) {
    if (ch === "[") depth += 1;
    else if (ch === "]") {
      depth -= 1;
      if (depth < 0) {
        fail(`${label}: kurung siku tutup ']' tidak berpasangan`);
        return;
      }
    }
  }
  if (depth !== 0) {
    fail(`${label}: kurung siku '[' tidak berpasangan (sisa ${depth})`);
  }
}

function checkPureKanaString(label, val) {
  const s = String(val);
  const badKanji = s.match(KANJI_GLOBAL_RE);
  if (badKanji) {
    fail(`${label}: ditemukan Kanji di field Kana murni -> ${[...new Set(badKanji)].join(", ")}`);
  }
  if (s.includes("[") || s.includes("]")) {
    fail(`${label}: ditemukan karakter '[' atau ']' di field Kana murni -> ${s.slice(0, 80)}`);
  }
}

function checkScopedKanjiString(label, val) {
  const s = String(val);
  const stripped = s.replace(FURIGANA_PAIR_RE, "");
  const bare = stripped.match(KANJI_GLOBAL_RE);
  if (bare) {
    fail(`${label}: Kanji tanpa furigana ketat -> ${[...new Set(bare)].join(", ")}`);
  }
  if (stripped.includes("[") || stripped.includes("]")) {
    fail(`${label}: kurung siku '[' / ']' tidak valid setelah strip furigana -> ${stripped.slice(0, 80)}`);
  }
}

function walkStrings(obj, path, visitor, options = {}) {
  if (typeof obj === "string") {
    visitor(path, obj, options);
    return;
  }
  if (Array.isArray(obj)) {
    obj.forEach((item, idx) => walkStrings(item, `${path}[${idx}]`, visitor, options));
    return;
  }
  if (obj && typeof obj === "object") {
    const nextKeep = Boolean(options.keepKanji || obj.keepKanji === true);
    for (const [k, v] of Object.entries(obj)) {
      if (k === "audio") {
        walkStrings(v, `${path}.${k}`, (p, s) => {
          checkPureKanaString(`${p} (audio)`, s);
        }, { keepKanji: false, isAudio: true });
      } else {
        walkStrings(v, `${path}.${k}`, visitor, { ...options, keepKanji: nextKeep });
      }
    }
  }
}

function loadScriptIntoSandbox(filePath, sandbox) {
  const code = readFileSync(filePath, "utf8");
  vm.runInContext(code, sandbox, { filename: filePath });
}

/* =========================================================================
 * 1. Validasi Metadata (irodori-meta.js)
 * ========================================================================= */
const metaPath = join(dataDir, "irodori-meta.js");
const sandbox = { window: {} };
sandbox.window.MNN_IRODORI_A1_LESSONS = {};
vm.createContext(sandbox);

if (!existsSync(metaPath)) {
  fail("File web/irodori/data/irodori-meta.js tidak ditemukan");
} else {
  loadScriptIntoSandbox(metaPath, sandbox);
}

const meta = sandbox.window.MNN_IRODORI_A1_META || {};
const topics = Array.isArray(meta.topics) ? meta.topics : [];
const lessonsMeta = Array.isArray(meta.lessons) ? meta.lessons : [];
const candos = Array.isArray(meta.candos) ? meta.candos : [];

if (topics.length !== 9) {
  fail(`irodori-meta.js: jumlah topik harus 9 (ditemukan ${topics.length})`);
} else {
  const topicIds = topics.map((t) => String(t.id));
  for (let i = 1; i <= 9; i++) {
    if (!topicIds.includes(`t${i}`)) {
      fail(`irodori-meta.js: topik t${i} tidak ditemukan`);
    }
  }
}

if (lessonsMeta.length !== 18) {
  fail(`irodori-meta.js: jumlah bab di metadata harus 18 (ditemukan ${lessonsMeta.length})`);
} else {
  const lessonNums = new Set(lessonsMeta.map((l) => Number(l.num)));
  for (let i = 1; i <= 18; i++) {
    if (!lessonNums.has(i)) {
      fail(`irodori-meta.js: metadata bab ${i} tidak ditemukan`);
    }
  }
}

if (candos.length !== 79) {
  fail(`irodori-meta.js: jumlah Can-do harus 79 (ditemukan ${candos.length})`);
} else {
  const candoSet = new Set(candos.map((c) => String(c.no)));
  if (candoSet.size !== 79) {
    fail(`irodori-meta.js: ada nomor Can-do duplikat (unik ${candoSet.size}/79)`);
  }
  for (let i = 1; i <= 79; i++) {
    const expected = String(i).padStart(2, "0");
    if (!candoSet.has(expected)) {
      fail(`irodori-meta.js: Can-do ${expected} tidak ditemukan`);
    }
  }
}

walkStrings(meta, "meta", (p, s) => checkPureKanaString(p, s));

/* =========================================================================
 * 2. Validasi Konten Bab 1–18 (bab-01-06.js, bab-07-12.js, bab-13-18.js)
 * ========================================================================= */
for (const wf of WAVE_FILES) {
  const fp = join(dataDir, wf);
  if (!existsSync(fp)) {
    fail(`File gelombang hilang: web/irodori/data/${wf}`);
    continue;
  }
  loadScriptIntoSandbox(fp, sandbox);
}

const lessons = sandbox.window.MNN_IRODORI_A1_LESSONS || {};
const totals = {
  lessons: 0,
  dialogs: 0,
  dialogLines: 0,
  phrases: 0,
  grammarNotes: 0,
  realWorldCards: 0,
  keepKanjiCards: 0,
  lifeTips: 0,
  quiz: 0
};

for (let b = 1; b <= 18; b++) {
  const d = lessons[b] || lessons[String(b)];
  if (!d || typeof d !== "object") {
    fail(`Konten Bab ${b} tidak ditemukan`);
    continue;
  }
  totals.lessons += 1;

  if (Object.prototype.hasOwnProperty.call(d, "kanjiWords") && d.kanjiWords != null) {
    fail(`Bab ${b}: field kanjiWords tidak diperbolehkan pada mode Kana murni`);
  }

  const dialogs = Array.isArray(d.dialogs) ? d.dialogs : [];
  const phrases = Array.isArray(d.phrases) ? d.phrases : [];
  const grammarNotes = Array.isArray(d.grammarNotes) ? d.grammarNotes : [];
  const realWorldCards = Array.isArray(d.realWorldCards) ? d.realWorldCards : [];
  const lifeTips = Array.isArray(d.lifeTips) ? d.lifeTips : [];
  const quiz = Array.isArray(d.quiz) ? d.quiz : [];

  if (dialogs.length < 6) fail(`Bab ${b}: dialogs harus >= 6 (ditemukan ${dialogs.length})`);
  const babDialogLines = dialogs.reduce((acc, dlg) => acc + (Array.isArray(dlg && dlg.lines) ? dlg.lines.length : 0), 0);
  if (babDialogLines < 26) fail(`Bab ${b}: total baris dialog harus >= 26 (ditemukan ${babDialogLines})`);
  dialogs.forEach((dlg, di) => {
    if (!dlg || typeof dlg.note !== "string" || !dlg.note.trim()) {
      fail(`Bab ${b} dialog[${di}]: field 'note' wajib terisi`);
    }
  });
  const minPhrases = b === 10 ? 8 : 6;
  if (phrases.length < minPhrases) {
    fail(`Bab ${b}: phrases harus >= ${minPhrases} (ditemukan ${phrases.length})`);
  }
  if (grammarNotes.length < 2) fail(`Bab ${b}: grammarNotes harus >= 2 (ditemukan ${grammarNotes.length})`);
  grammarNotes.forEach((gn, gi) => {
    if (!gn || typeof gn.pitfall !== "string" || !gn.pitfall.trim()) {
      fail(`Bab ${b} grammarNotes[${gi}]: field 'pitfall' wajib terisi`);
    }
  });
  if (realWorldCards.length < 1) fail(`Bab ${b}: realWorldCards harus >= 1 (ditemukan ${realWorldCards.length})`);
  if (lifeTips.length < 2) fail(`Bab ${b}: lifeTips harus >= 2 (ditemukan ${lifeTips.length})`);
  if (quiz.length !== 20) fail(`Bab ${b}: quiz wajib tepat 20 (ditemukan ${quiz.length})`);

  totals.dialogs += dialogs.length;
  dialogs.forEach((dlg) => {
    totals.dialogLines += Array.isArray(dlg.lines) ? dlg.lines.length : 0;
  });
  totals.phrases += phrases.length;
  totals.grammarNotes += grammarNotes.length;
  totals.realWorldCards += realWorldCards.length;
  totals.keepKanjiCards += realWorldCards.filter((c) => c && c.keepKanji === true).length;
  totals.lifeTips += lifeTips.length;
  totals.quiz += quiz.length;

  const seenQuizPrompts = new Set();
  quiz.forEach((q, qi) => {
    const label = `Bab ${b} quiz[${qi}]`;
    if (!q || typeof q !== "object") {
      fail(`${label}: item kuis tidak valid`);
      return;
    }
    if (typeof q.prompt !== "string" || !q.prompt.trim()) {
      fail(`${label}: prompt wajib terisi`);
    } else if (seenQuizPrompts.has(q.prompt.trim())) {
      fail(`${label}: prompt duplikat di Bab ${b}`);
    } else {
      seenQuizPrompts.add(q.prompt.trim());
    }
    if (typeof q.explain !== "string" || !q.explain.trim()) {
      fail(`${label}: explain wajib terisi`);
    }
    const opts = Array.isArray(q.options) ? q.options : [];
    const optRomajis = Array.isArray(q.optionRomajis) ? q.optionRomajis : [];
    if (opts.length !== 4) fail(`${label}: options harus 4 (ditemukan ${opts.length})`);
    if (optRomajis.length !== 4) fail(`${label}: optionRomajis harus 4 (ditemukan ${optRomajis.length})`);
    if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer > 3) {
      fail(`${label}: answer harus integer 0..3 (ditemukan ${JSON.stringify(q.answer)})`);
    }
  });

  // Kebijakan Kana murni & pengecualian keepKanji: true
  walkStrings(d, `bab[${b}]`, (p, s, opts) => {
    if (opts.keepKanji) {
      checkScopedKanjiString(`${p} (keepKanji)`, s);
    } else {
      checkPureKanaString(p, s);
    }
  });
}

if (totals.grammarNotes < 70) {
  fail(`Total grammarNotes harus >= 70 (ditemukan ${totals.grammarNotes})`);
}
if (totals.quiz !== 360) {
  fail(`Kuis Skenario: Final Gate wajib 18 bab × 20 = 360 soal (ditemukan ${totals.quiz})`);
}

// Marker konten kunci Bab 16 & Bab 18
const bab16Text = JSON.stringify(lessons[16] || lessons["16"] || {});
if (!bab16Text.includes("セルフレジ")) fail("Bab 16: marker 'セルフレジ' tidak ditemukan");
if (!/PayPay|QR/i.test(bab16Text)) fail("Bab 16: marker 'PayPay' atau 'QR' tidak ditemukan");
if (!/Suica|PASMO/.test(bab16Text)) fail("Bab 16: marker 'Suica' atau 'PASMO' tidak ditemukan");

const bab18Text = JSON.stringify(lessons[18] || lessons["18"] || {});
if (!bab18Text.includes("マイナほけんしょう")) fail("Bab 18: marker 'マイナほけんしょう' tidak ditemukan");

/* =========================================================================
 * 2b. Validasi Buku Saku, Rambu Papan & Simulasi (irodori-pocket.js)
 * ========================================================================= */
const pocketPath = join(dataDir, "irodori-pocket.js");
const pocketCounts = { emergency: 0, counterGroups: 0, counterItems: 0, signs: 0, tasks: 0 };
if (!existsSync(pocketPath)) {
  fail("File web/irodori/data/irodori-pocket.js tidak ditemukan");
} else {
  loadScriptIntoSandbox(pocketPath, sandbox);
  const pocket = sandbox.window.MNN_IRODORI_A1_POCKET || {};
  const emergency = Array.isArray(pocket.emergencyPhrases) ? pocket.emergencyPhrases : [];
  const counters = Array.isArray(pocket.numbersAndCounters) ? pocket.numbersAndCounters : [];
  const signs = Array.isArray(pocket.signboardGlossary) ? pocket.signboardGlossary : [];
  const tasks = Array.isArray(pocket.miniTasks) ? pocket.miniTasks : [];

  pocketCounts.emergency = emergency.length;
  pocketCounts.counterGroups = counters.length;
  pocketCounts.counterItems = counters.reduce((a, g) => a + (Array.isArray(g && g.items) ? g.items.length : 0), 0);
  pocketCounts.signs = signs.length;
  pocketCounts.tasks = tasks.length;

  if (emergency.length !== 10) fail(`irodori-pocket.js: emergencyPhrases harus 10 (ditemukan ${emergency.length})`);
  if (counters.length !== 4) fail(`irodori-pocket.js: numbersAndCounters harus 4 grup (ditemukan ${counters.length})`);
  if (signs.length !== 54) fail(`irodori-pocket.js: signboardGlossary harus 54 (ditemukan ${signs.length})`);
  if (tasks.length !== 4) fail(`irodori-pocket.js: miniTasks harus 4 (ditemukan ${tasks.length})`);

  signs.forEach((s, idx) => {
    if (!s || s.keepKanji !== true) {
      fail(`irodori-pocket.js: signboardGlossary[${idx}] wajib memiliki keepKanji: true`);
    }
  });

  walkStrings(pocket, "pocket", (p, s, opts) => {
    if (opts.keepKanji) {
      checkScopedKanjiString(`${p} (keepKanji)`, s);
    } else {
      checkPureKanaString(p, s);
    }
  });
}

/* =========================================================================
 * 2c. Validasi Ikon Mandiri, Emoji Kontekstual & Blok Kana Tool
 * ========================================================================= */
const iconSvgPath = join(irodoriDir, "icon-irodori.svg");
if (!existsSync(iconSvgPath)) {
  fail("File web/irodori/icon-irodori.svg tidak ditemukan");
} else {
  const svg = readFileSync(iconSvgPath, "utf8");
  const badSvgKanji = svg.match(KANJI_GLOBAL_RE);
  if (badSvgKanji) {
    fail(`web/irodori/icon-irodori.svg: ditemukan Kanji -> ${[...new Set(badSvgKanji)].join(", ")}`);
  }
}

const emojiPath = join(dataDir, "irodori-emoji.js");
let emojiCovered = 0;
let emojiExpected = 0;
if (!existsSync(emojiPath)) {
  fail("File web/irodori/data/irodori-emoji.js tidak ditemukan");
} else {
  const emojiSrc = readFileSync(emojiPath, "utf8");
  const badEmojiKanji = emojiSrc.match(KANJI_GLOBAL_RE);
  if (badEmojiKanji) {
    fail(`web/irodori/data/irodori-emoji.js: ditemukan Kanji -> ${[...new Set(badEmojiKanji)].join(", ")}`);
  }
  loadScriptIntoSandbox(emojiPath, sandbox);
  const emojiMod = sandbox.window.MNN_IRODORI_A1_EMOJI;
  if (!emojiMod || typeof emojiMod.getPhraseEmoji !== "function" || !emojiMod.byId) {
    fail("web/irodori/data/irodori-emoji.js: export MNN_IRODORI_A1_EMOJI tidak lengkap");
  } else {
    for (let b = 1; b <= 18; b++) {
      const d = lessons[b] || lessons[String(b)];
      const phrases = d && Array.isArray(d.phrases) ? d.phrases : [];
      for (let i = 0; i < phrases.length; i++) {
        emojiExpected += 1;
        const pid = `b${b}-p${i}`;
        if (Object.prototype.hasOwnProperty.call(emojiMod.byId, pid) && String(emojiMod.byId[pid]).trim()) {
          emojiCovered += 1;
        } else {
          fail(`web/irodori/data/irodori-emoji.js: emoji hilang untuk ${pid}`);
        }
      }
    }
  }
}

/* =========================================================================
 * 2d. Validasi manifest.webmanifest Irodori A1
 * ========================================================================= */
const manifestPath = join(irodoriDir, "manifest.webmanifest");
if (!existsSync(manifestPath)) {
  fail("File web/irodori/manifest.webmanifest tidak ditemukan");
} else {
  const rawManifest = readFileSync(manifestPath, "utf8");
  const badKanji = rawManifest.match(KANJI_GLOBAL_RE);
  if (badKanji) {
    fail(`web/irodori/manifest.webmanifest: ditemukan Kanji -> ${[...new Set(badKanji)].join(", ")}`);
  }
  try {
    const manifest = JSON.parse(rawManifest);
    const icons = Array.isArray(manifest.icons) ? manifest.icons : [];
    if (!icons.length) fail("web/irodori/manifest.webmanifest: daftar icons kosong");
    for (const ic of icons) {
      if (!ic || !ic.src) {
        fail("web/irodori/manifest.webmanifest: entri icon tanpa src");
        continue;
      }
      const iconResolved = resolve(dirname(manifestPath), String(ic.src).split(/[?#]/)[0]);
      if (!existsSync(iconResolved)) {
        fail(`web/irodori/manifest.webmanifest: icon tidak ditemukan -> ${ic.src}`);
      }
    }
  } catch (err) {
    fail(`web/irodori/manifest.webmanifest: JSON tidak valid (${err.message})`);
  }
}

/* =========================================================================
 * 3. Validasi HTML & CSS (0 Kanji & bracket seimbang)
 * ========================================================================= */
const indexPath = join(irodoriDir, "index.html");
const cssPath = join(irodoriDir, "irodori.css");
const jsPath = join(irodoriDir, "irodori.js");

if (!existsSync(indexPath)) {
  fail("File web/irodori/index.html tidak ditemukan");
} else {
  const html = readFileSync(indexPath, "utf8");
  const badKanji = html.match(KANJI_GLOBAL_RE);
  if (badKanji) {
    fail(`web/irodori/index.html: ditemukan Kanji -> ${[...new Set(badKanji)].join(", ")}`);
  }
  checkBracketsBalanced("web/irodori/index.html", html);

  // Semua src / href lokal harus ada di disk
  const attrRe = /\b(?:src|href)=["']([^"']+)["']/gi;
  let m;
  while ((m = attrRe.exec(html)) !== null) {
    const raw = m[1].trim();
    if (!raw || /^(?:https?:|data:|mailto:|tel:|#)/i.test(raw)) continue;
    const clean = raw.split(/[?#]/)[0];
    if (!clean) continue;
    const resolved = resolve(dirname(indexPath), clean);
    if (!existsSync(resolved)) {
      fail(`web/irodori/index.html: aset lokal tidak ditemukan -> ${raw}`);
    }
  }
}

if (!existsSync(cssPath)) {
  fail("File web/irodori/irodori.css tidak ditemukan");
} else {
  const css = readFileSync(cssPath, "utf8");
  const badKanji = css.match(KANJI_GLOBAL_RE);
  if (badKanji) {
    fail(`web/irodori/irodori.css: ditemukan Kanji -> ${[...new Set(badKanji)].join(", ")}`);
  }
  checkBracketsBalanced("web/irodori/irodori.css", css);
}

/* =========================================================================
 * 4. Validasi Isolasi Storage & Mobile (0 JFT leak)
 * ========================================================================= */
if (!existsSync(jsPath)) {
  fail("File web/irodori/irodori.js tidak ditemukan");
} else {
  const js = readFileSync(jsPath, "utf8");
  if (!js.includes("mnn_irodori_a1_v1")) {
    fail("web/irodori/irodori.js: storage key 'mnn_irodori_a1_v1' tidak ditemukan");
  }
  if (js.includes("mnn_profiles_v3")) {
    fail("web/irodori/irodori.js: tidak boleh menyentuh 'mnn_profiles_v3'");
  }
  const badJsKanji = js.match(KANJI_GLOBAL_RE);
  if (badJsKanji) {
    fail(`web/irodori/irodori.js: ditemukan Kanji literal -> ${[...new Set(badJsKanji)].join(", ")}`);
  }
}

for (const modName of ["irodori-audio.js", "irodori-tools.js"]) {
  const modPath = join(irodoriDir, modName);
  if (!existsSync(modPath)) {
    fail(`File web/irodori/${modName} tidak ditemukan`);
    continue;
  }
  const src = readFileSync(modPath, "utf8");
  try {
    new vm.Script(src, { filename: modPath });
  } catch (err) {
    fail(`web/irodori/${modName}: syntax error (${err.message})`);
  }
  if (src.includes("mnn_profiles_v3")) {
    fail(`web/irodori/${modName}: tidak boleh menyentuh 'mnn_profiles_v3'`);
  }
  const badModKanji = src.match(KANJI_GLOBAL_RE);
  if (badModKanji) {
    fail(`web/irodori/${modName}: ditemukan Kanji literal -> ${[...new Set(badModKanji)].join(", ")}`);
  }
  if (modName === "irodori-tools.js") {
    try {
      const toolsSandbox = { window: {} };
      vm.createContext(toolsSandbox);
      vm.runInContext(src, toolsSandbox, { filename: modPath });
      const api = toolsSandbox.window.MNN_IRODORI_TOOLS;
      for (const fnName of [
        "buildPhraseKanaBlocks",
        "evaluateCandoTestScore",
        "parseCandoScore",
        "buildCustomQuizPool",
        "scoreSimulationSession"
      ]) {
        if (!api || typeof api[fnName] !== "function") {
          fail(`web/irodori/irodori-tools.js: fungsi ${fnName} tidak diekspor pada MNN_IRODORI_TOOLS`);
        }
      }
      if (api && typeof api.normalizeStore === "function") {
        const norm = api.normalizeStore({ vocabMastered: ["v1-0-0", "v1-0-0", 123, ""] });
        if (!Array.isArray(norm.vocabMastered) || norm.vocabMastered.length !== 1 || norm.vocabMastered[0] !== "v1-0-0") {
          fail("web/irodori/irodori-tools.js: normalizeStore tidak men-dedupe vocabMastered dengan benar");
        }
      }
    } catch (err) {
      fail(`web/irodori/irodori-tools.js: gagal memuat modul (${err.message})`);
    }
  }
}

/* =========================================================================
 * 2e. Validasi Kosakata Buku (irodori-vocab.js)
 * ========================================================================= */
const vocabPath = join(dataDir, "irodori-vocab.js");
const vocabStats = { lessons: 0, groups: 0, words: 0, statements: 0, wordItems: 0 };
if (!existsSync(vocabPath)) {
  fail("File web/irodori/data/irodori-vocab.js tidak ditemukan");
} else {
  const vocabSrc = readFileSync(vocabPath, "utf8");
  const badVocabKanji = vocabSrc.match(KANJI_GLOBAL_RE);
  if (badVocabKanji) {
    fail(`web/irodori/data/irodori-vocab.js: ditemukan Kanji -> ${[...new Set(badVocabKanji)].join(", ")}`);
  }
  loadScriptIntoSandbox(vocabPath, sandbox);
  const vocabMap = sandbox.window.MNN_IRODORI_A1_VOCAB || {};
  for (let b = 1; b <= 18; b++) {
    const groups = vocabMap[b] || vocabMap[String(b)];
    if (!Array.isArray(groups) || groups.length === 0) {
      fail(`irodori-vocab.js: Bab ${b} tidak ditemukan atau kosong`);
      continue;
    }
    vocabStats.lessons += 1;
    vocabStats.groups += groups.length;
    const seenJp = new Set();
    let lessonWords = 0;
    groups.forEach((grp, gi) => {
      if (!grp || typeof grp.group !== "string" || !grp.group.trim() || !Array.isArray(grp.items)) {
        fail(`irodori-vocab.js: Bab ${b} grup[${gi}] struktur tidak valid`);
        return;
      }
      grp.items.forEach((it, ii) => {
        const label = `irodori-vocab.js: Bab ${b} grup[${gi}] item[${ii}]`;
        if (!it || typeof it !== "object") {
          fail(`${label} bukan objek`);
          return;
        }
        lessonWords += 1;
        vocabStats.words += 1;
        for (const f of ["jp", "romaji", "id", "audio", "emoji"]) {
          if (typeof it[f] !== "string" || !it[f].trim()) {
            fail(`${label}: field '${f}' kosong atau hilang`);
          }
        }
        if (it.kind !== "word" && it.kind !== "statement") {
          fail(`${label}: field 'kind' wajib 'word' atau 'statement' (ditemukan ${JSON.stringify(it.kind)})`);
        }
        if (it.kind === "statement") vocabStats.statements += 1;
        if (it.kind === "word") vocabStats.wordItems += 1;
        if (typeof it.jp === "string" && it.jp.trim()) {
          if (seenJp.has(it.jp.trim())) {
            fail(`${label}: duplikat jp '${it.jp}' di Bab ${b}`);
          }
          seenJp.add(it.jp.trim());
        }
      });
    });
    if (lessonWords < 25) {
      fail(`irodori-vocab.js: Bab ${b} harus >= 25 kata (ditemukan ${lessonWords})`);
    }
  }
  if (vocabStats.words < 450) {
    fail(`irodori-vocab.js: total kata harus >= 450 (ditemukan ${vocabStats.words})`);
  }
  walkStrings(vocabMap, "vocab", (p, s) => checkPureKanaString(p, s));
}

/* =========================================================================
 * 2f. Validasi Bank Soal Uji Can-do (irodori-cando-tests-*.js)
 * ========================================================================= */
const candoTestStats = { candos: 0, items: 0, audioChoice: 0, readingChoice: 0, typeAnswer: 0 };
{
  let bankFound = 0;
  for (const tf of CANDO_TEST_FILES) {
    const fp = join(dataDir, tf);
    if (!existsSync(fp)) {
      fail(`File bank uji Can-do hilang: web/irodori/data/${tf}`);
      continue;
    }
    bankFound += 1;
    loadScriptIntoSandbox(fp, sandbox);
  }
  const testBank = sandbox.window.MNN_IRODORI_A1_CANDO_TESTS || {};
  if (bankFound === CANDO_TEST_FILES.length) {
    const candosByNo = new Map(candos.map((c) => [String(c.no), c]));
    const seenItemIds = new Set();
    for (let i = 1; i <= 79; i++) {
      const no = String(i).padStart(2, "0");
      const label = `bank uji Can-do ${no}`;
      const test = testBank[no];
      if (!test || typeof test !== "object") {
        fail(`${label}: tidak ditemukan di MNN_IRODORI_A1_CANDO_TESTS`);
        continue;
      }
      candoTestStats.candos += 1;
      if (String(test.candoNo) !== no) {
        fail(`${label}: candoNo tidak cocok (${JSON.stringify(test.candoNo)})`);
      }
      const candoMeta = candosByNo.get(no);
      if (!candoMeta || Number(test.lesson) !== Number(candoMeta.lesson)) {
        fail(`${label}: lesson tidak cocok dengan metadata (${test.lesson} vs ${candoMeta ? candoMeta.lesson : "?"})`);
      }
      const items = Array.isArray(test.items) ? test.items : [];
      if (items.length !== 5) {
        fail(`${label}: wajib tepat 5 item uji (ditemukan ${items.length})`);
      }
      const typeCount = items.filter((x) => x && x.type === "type-answer").length;
      const choiceCount = items.filter((x) => x && (x.type === "audio-choice" || x.type === "reading-choice")).length;
      if (typeCount !== 2 || choiceCount !== 3) {
        fail(`${label}: komposisi wajib 3 pilihan + 2 type-answer (ditemukan ${choiceCount} pilihan + ${typeCount} type-answer)`);
      }
      items.forEach((it, ii) => {
        const ilabel = `${label} item[${ii}]`;
        if (!it || typeof it !== "object") {
          fail(`${ilabel}: bukan objek`);
          return;
        }
        candoTestStats.items += 1;
        if (typeof it.id !== "string" || !it.id.trim()) {
          fail(`${ilabel}: field 'id' kosong`);
        } else if (seenItemIds.has(it.id)) {
          fail(`${ilabel}: id duplikat '${it.id}'`);
        } else {
          seenItemIds.add(it.id);
        }
        for (const f of ["instruction", "explain"]) {
          if (typeof it[f] !== "string" || !it[f].trim()) {
            fail(`${ilabel}: field '${f}' kosong atau hilang`);
          }
        }
        if (it.type === "audio-choice") {
          candoTestStats.audioChoice += 1;
          if (typeof it.scenario !== "string" || !it.scenario.trim()) {
            fail(`${ilabel}: audio-choice wajib punya 'scenario'`);
          }
          if (typeof it.audio !== "string" || !it.audio.trim()) {
            fail(`${ilabel}: audio-choice wajib punya 'audio'`);
          } else {
            checkPureKanaString(`${ilabel}.audio`, it.audio);
          }
        } else if (it.type === "reading-choice") {
          candoTestStats.readingChoice += 1;
          if (typeof it.materialTitle !== "string" || !it.materialTitle.trim()) {
            fail(`${ilabel}: reading-choice wajib punya 'materialTitle'`);
          }
          const lines = Array.isArray(it.materialLines) ? it.materialLines : [];
          if (lines.length < 1) {
            fail(`${ilabel}: reading-choice wajib punya >= 1 'materialLines'`);
          }
          lines.forEach((ln, li) => {
            const llabel = `${ilabel}.materialLines[${li}]`;
            if (!ln || typeof ln !== "object") {
              fail(`${llabel}: bukan objek`);
              return;
            }
            for (const f of ["jp", "romaji", "id"]) {
              if (typeof ln[f] !== "string" || !ln[f].trim()) {
                fail(`${llabel}: field '${f}' kosong atau hilang`);
              }
            }
            if (typeof ln.jp === "string") {
              checkScopedKanjiString(`${llabel}.jp`, ln.jp);
            }
          });
          if (typeof it.question !== "string" || !it.question.trim()) {
            fail(`${ilabel}: reading-choice wajib punya 'question'`);
          }
        } else if (it.type === "type-answer") {
          candoTestStats.typeAnswer += 1;
          for (const f of ["scenario", "prompt", "answer", "answerRomaji"]) {
            if (typeof it[f] !== "string" || !it[f].trim()) {
              fail(`${ilabel}: type-answer wajib punya '${f}'`);
            }
          }
          if (typeof it.answer === "string") checkPureKanaString(`${ilabel}.answer`, it.answer);
          const accepted = Array.isArray(it.accepted) ? it.accepted : [];
          if (accepted.length < 2) {
            fail(`${ilabel}: type-answer wajib punya >= 2 'accepted' (ditemukan ${accepted.length})`);
          }
          accepted.forEach((acc, ai) => {
            if (typeof acc !== "string" || !acc.trim()) {
              fail(`${ilabel}.accepted[${ai}]: kosong`);
            } else {
              checkPureKanaString(`${ilabel}.accepted[${ai}]`, acc);
            }
          });
        } else {
          fail(`${ilabel}: type tidak dikenal (${JSON.stringify(it.type)})`);
        }

        if (it.type === "audio-choice" || it.type === "reading-choice") {
          const opts = Array.isArray(it.options) ? it.options : [];
          const optRomajis = Array.isArray(it.optionRomajis) ? it.optionRomajis : [];
          if (opts.length !== 4) fail(`${ilabel}: options harus 4 (ditemukan ${opts.length})`);
          if (optRomajis.length !== 4) fail(`${ilabel}: optionRomajis harus 4 (ditemukan ${optRomajis.length})`);
          if (!Number.isInteger(it.answer) || it.answer < 0 || it.answer > 3) {
            fail(`${ilabel}: answer harus integer 0..3`);
          }
          opts.forEach((opt, oi) => {
            if (typeof opt !== "string" || !opt.trim()) {
              fail(`${ilabel}.options[${oi}]: kosong`);
            } else {
              checkPureKanaString(`${ilabel}.options[${oi}]`, opt);
            }
          });
          optRomajis.forEach((rom, ri) => {
            if (typeof rom !== "string") {
              fail(`${ilabel}.optionRomajis[${ri}]: harus string`);
            } else {
              checkPureKanaString(`${ilabel}.optionRomajis[${ri}]`, rom);
            }
          });
        }

        // Cek semua string lain bebas Kanji & kurung siku (kecuali materialLines[].jp).
        const visitField = (val, path) => {
          if (typeof val === "string") {
            if (path.endsWith(".instruction") || path.endsWith(".scenario") || path.endsWith(".prompt") ||
                path.endsWith(".question") || path.endsWith(".explain") || path.endsWith(".materialTitle") ||
                path.includes(".options[") || path.includes(".optionRomajis[") || path.endsWith(".answerRomaji") ||
                path.includes(".accepted[") || path.endsWith(".id") || path.includes(".materialLines[") ||
                path.endsWith(".romaji") || path.endsWith(".jp")) {
              if (path.includes(".materialLines[") && path.endsWith(".jp")) {
                // sudah divalidasi scoped di atas; pastikan tetap tidak ada kurung siku liar
                checkScopedKanjiString(path, val);
              } else {
                checkPureKanaString(path, val);
              }
            }
          } else if (Array.isArray(val)) {
            val.forEach((v, idx) => visitField(v, `${path}[${idx}]`));
          } else if (val && typeof val === "object") {
            for (const [k, v] of Object.entries(val)) visitField(v, `${path}.${k}`);
          }
        };
        for (const [k, v] of Object.entries(it)) visitField(v, `${ilabel}.${k}`);
        // materialLines[].romaji/id juga sudah dicek pure di loop fields? pastikan:
        if (Array.isArray(it.materialLines)) {
          it.materialLines.forEach((ln, li) => {
            if (ln && typeof ln === "object") {
              if (typeof ln.romaji === "string") checkPureKanaString(`${ilabel}.materialLines[${li}].romaji`, ln.romaji);
              if (typeof ln.id === "string") checkPureKanaString(`${ilabel}.materialLines[${li}].id`, ln.id);
            }
          });
        }
      });
    }
    const totalChoices = candoTestStats.audioChoice + candoTestStats.readingChoice;
    if (candoTestStats.candos !== 79 || candoTestStats.items !== 395 || totalChoices !== 237 || candoTestStats.typeAnswer !== 158) {
      fail(`bank uji Can-do: Final Gate wajib 79 Can-do × 5 = 395 soal (237 pilihan + 158 type-answer); ditemukan ${candoTestStats.candos} Can-do, ${candoTestStats.items} soal (${totalChoices} pilihan + ${candoTestStats.typeAnswer} type-answer)`);
    }
  } else if (bankFound === 0) {
    // error file hilang sudah dicatat di atas
  }
}

for (const rel of ["mobile/index.html", "mobile/mobile.js"]) {
  const fp = join(webDir, rel);
  if (!existsSync(fp)) {
    fail(`File tidak ditemukan untuk cek isolasi mobile: web/${rel}`);
    continue;
  }
  const src = readFileSync(fp, "utf8");
  if (/\bjft\b|linkJftN5/i.test(src)) {
    fail(`web/${rel}: ditemukan referensi terlarang JFT (/\\bjft\\b|linkJftN5/i)`);
  }
}

/* =========================================================================
 * 5. Validasi Precache sw.js & Sinkronisasi Versi
 * ========================================================================= */
const swPath = join(webDir, "sw.js");
const sharedPath = join(webDir, "shared-core.js");
if (!existsSync(swPath)) {
  fail("File web/sw.js tidak ditemukan");
} else if (!existsSync(sharedPath)) {
  fail("File web/shared-core.js tidak ditemukan");
} else {
  const swSrc = readFileSync(swPath, "utf8");
  const sharedSrc = readFileSync(sharedPath, "utf8");
  const cacheVerMatch = swSrc.match(/const\s+CACHE_VERSION\s*=\s*["']([^"']+)["']/);
  const assetVerMatch = sharedSrc.match(/const\s+ASSET_VERSION\s*=\s*["']([^"']+)["']/);

  if (!cacheVerMatch) {
    fail("web/sw.js: CACHE_VERSION tidak ditemukan");
  } else if (!assetVerMatch) {
    fail("web/shared-core.js: ASSET_VERSION tidak ditemukan");
  } else if (cacheVerMatch[1] !== assetVerMatch[1]) {
    fail(`Versi tidak sinkron: sw.js CACHE_VERSION (${cacheVerMatch[1]}) !== shared-core.js ASSET_VERSION (${assetVerMatch[1]})`);
  } else if (cacheVerMatch[1] !== "20261228-v77") {
    fail(`Versi harus 20261228-v77 (ditemukan ${cacheVerMatch[1]})`);
  }

  const requiredPrecache = [
    "./irodori/",
    "./irodori/index.html",
    "./irodori/manifest.webmanifest",
    "./irodori/icon-irodori.svg",
    "./irodori/irodori.css",
    "./irodori/irodori-audio.js",
    "./irodori/irodori-tools.js",
    "./irodori/irodori.js",
    "./irodori/data/irodori-meta.js",
    "./irodori/data/irodori-pocket.js",
    "./irodori/data/irodori-emoji.js",
    "./irodori/data/irodori-vocab.js",
    "./irodori/data/bab-01-06.js",
    "./irodori/data/bab-07-12.js",
    "./irodori/data/bab-13-18.js",
    "./irodori/data/irodori-cando-tests-01-06.js",
    "./irodori/data/irodori-cando-tests-07-12.js",
    "./irodori/data/irodori-cando-tests-13-18.js"
  ];
  for (const entry of requiredPrecache) {
    const escaped = entry.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const re = new RegExp(`["'\`]${escaped}(?:\\?v=\\$\\{CACHE_VERSION\\})?["'\`]`);
    if (!re.test(swSrc)) {
      fail(`web/sw.js: aset precache Irodori tidak ditemukan -> ${entry}`);
    }
  }
}

/* =========================================================================
 * Laporan
 * ========================================================================= */
console.log("=== Validasi Irodori A1 (Kana Murni + Scoped Signboard Kanji) ===");
console.log(`Topik          : ${topics.length}`);
console.log(`Bab            : ${totals.lessons}/${lessonsMeta.length}`);
console.log(`Can-do         : ${candos.length}`);
console.log(`Dialog         : ${totals.dialogs} (${totals.dialogLines} baris)`);
console.log(`Frasa Kunci    : ${totals.phrases} (emoji: ${emojiCovered}/${emojiExpected})`);
console.log(`Kosakata Buku  : ${vocabStats.words} butir (${vocabStats.lessons}/18 bab, ${vocabStats.groups} grup — ${vocabStats.wordItems} kata, ${vocabStats.statements} ungkapan)`);
console.log(`Bunpou Note    : ${totals.grammarNotes}`);
console.log(`Real-World Card: ${totals.realWorldCards} (keepKanji: ${totals.keepKanjiCards})`);
console.log(`Seikatsu TIPS  : ${totals.lifeTips}`);
console.log(`Kuis Skenario  : ${totals.quiz}`);
console.log(`Uji Can-do     : ${candoTestStats.items} soal untuk ${candoTestStats.candos}/79 Can-do (${candoTestStats.audioChoice} dengar, ${candoTestStats.readingChoice} baca, ${candoTestStats.typeAnswer} output)`);
console.log(`Pocket Darurat : ${pocketCounts.emergency}`);
console.log(`Pocket Hitungan: ${pocketCounts.counterGroups} grup (${pocketCounts.counterItems} item)`);
console.log(`Pocket Rambu   : ${pocketCounts.signs} (keepKanji: ${pocketCounts.signs})`);
console.log(`Pocket Simulasi: ${pocketCounts.tasks}`);

if (problems.length > 0) {
  console.error(`\nGAGAL (${problems.length} masalah):`);
  for (const p of problems) {
    console.error(`- ${p}`);
  }
  process.exit(1);
}

console.log("\nOK — Semua pemeriksaan Irodori A1 lulus (0 Kanji bocor, 0 bare Kanji, isolasi & PWA bersih).");
