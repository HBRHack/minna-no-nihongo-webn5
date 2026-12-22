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

  if (dialogs.length < 2) fail(`Bab ${b}: dialogs harus >= 2 (ditemukan ${dialogs.length})`);
  const minPhrases = b === 10 ? 8 : 6;
  if (phrases.length < minPhrases) {
    fail(`Bab ${b}: phrases harus >= ${minPhrases} (ditemukan ${phrases.length})`);
  }
  if (grammarNotes.length < 2) fail(`Bab ${b}: grammarNotes harus >= 2 (ditemukan ${grammarNotes.length})`);
  if (realWorldCards.length < 1) fail(`Bab ${b}: realWorldCards harus >= 1 (ditemukan ${realWorldCards.length})`);
  if (lifeTips.length < 2) fail(`Bab ${b}: lifeTips harus >= 2 (ditemukan ${lifeTips.length})`);
  if (quiz.length < 4) fail(`Bab ${b}: quiz harus >= 4 (ditemukan ${quiz.length})`);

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

  quiz.forEach((q, qi) => {
    const label = `Bab ${b} quiz[${qi}]`;
    if (!q || typeof q !== "object") {
      fail(`${label}: item kuis tidak valid`);
      return;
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
      if (!api || typeof api.buildPhraseKanaBlocks !== "function") {
        fail("web/irodori/irodori-tools.js: fungsi buildPhraseKanaBlocks tidak diekspor pada MNN_IRODORI_TOOLS");
      }
    } catch (err) {
      fail(`web/irodori/irodori-tools.js: gagal memuat modul (${err.message})`);
    }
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
    "./irodori/data/bab-01-06.js",
    "./irodori/data/bab-07-12.js",
    "./irodori/data/bab-13-18.js"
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
console.log(`Bunpou Note    : ${totals.grammarNotes}`);
console.log(`Real-World Card: ${totals.realWorldCards} (keepKanji: ${totals.keepKanjiCards})`);
console.log(`Seikatsu TIPS  : ${totals.lifeTips}`);
console.log(`Kuis Skenario  : ${totals.quiz}`);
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
