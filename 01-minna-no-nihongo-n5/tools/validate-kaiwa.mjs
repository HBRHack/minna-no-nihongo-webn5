import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const root = fileURLToPath(new URL("..", import.meta.url));
const dataDir = join(root, "web", "data");

// File dasar (Bab 1–5) + pecahan per blok agar bisa dikerjakan paralel.
const KAIWA_FILES = [
  "kaiwa-01-05.js",
  "kaiwa-06-10.js",
  "kaiwa-11-15.js",
  "kaiwa-16-20.js",
  "kaiwa-21-25.js",
  "kaiwa-kasual.js"
];

const JP_RE = /[\u3040-\u309f\u30a0-\u30ff\u4e00-\u9faf]/;
const FURIGANA_PAIR_RE = /([0-9０-９,]*[\u4e00-\u9faf々ヶ]+)\[([\u3040-\u309f\u30a0-\u30ffー]+)\]/g;
const TEMPO_KEYS = new Set(["berwibawa", "tenang", "normal", "lincah"]);
const MIN_LINES = 7;
const MIN_TIPS = 2;
const DEFAULT_MAX_BAB = 25;

function findBareKanji(str) {
  let s = String(str || "").replace(FURIGANA_PAIR_RE, "");
  if (/[\u4e00-\u9faf々ヶ]\s*\[/.test(s)) return "format furigana [...] tidak valid";
  const bare = s.match(/[\u4e00-\u9faf]+/g);
  return bare ? `kanji tanpa furigana (${bare.join(", ")})` : null;
}

const babArg = process.argv.find((a) => a.startsWith("--bab="));
const onlyBabs = babArg
  ? babArg
      .slice("--bab=".length)
      .split(",")
      .map((n) => Number(n.trim()))
      .filter((n) => Number.isInteger(n) && n >= 1 && n <= 25)
  : null;

const problems = [];
const warnings = [];
const norm = (s) => String(s || "").replace(/\s+/g, " ").trim();

const sandbox = { window: {} };
vm.createContext(sandbox);
let loaded = 0;

for (const file of KAIWA_FILES) {
  const path = join(dataDir, file);
  if (!existsSync(path)) {
    if (!onlyBabs && file !== "kaiwa-01-05.js") {
      warnings.push(`${file}: belum ada (dilewati)`);
    }
    continue;
  }
  try {
    vm.runInContext(readFileSync(path, "utf8"), sandbox, { filename: path });
    loaded++;
  } catch (err) {
    problems.push(`${file}: tidak bisa dijalankan — ${err.message}`);
  }
}

const data = sandbox.window.MNN_KAIWA;
if (!data || typeof data !== "object") {
  console.error("GAGAL: window.MNN_KAIWA tidak ditemukan.");
  process.exit(1);
}

const checkText = (where, field, value, { japanese = false, checkKanji = false } = {}) => {
  if (typeof value !== "string" || !value.trim()) {
    problems.push(`${where}: ${field} kosong/tidak valid`);
    return false;
  }
  if (japanese && !JP_RE.test(value)) {
    problems.push(`${where}: ${field} tidak mengandung teks Jepang`);
  }
  if (checkKanji) {
    const err = findBareKanji(value);
    if (err) problems.push(`${where}: ${field} ${err}`);
  }
  return true;
};

const checkNarrator = (where, name, obj) => {
  if (!obj || typeof obj !== "object") {
    problems.push(`${where}: ${name} harus objek`);
    return;
  }
  checkText(`${where}.${name}`, "speaker", obj.speaker, { checkKanji: true });
  checkText(`${where}.${name}`, "jp", obj.jp, { japanese: true, checkKanji: true });
  checkText(`${where}.${name}`, "romaji", obj.romaji);
  checkText(`${where}.${name}`, "id", obj.id);
  if (obj.gender !== "male" && obj.gender !== "female") {
    problems.push(`${where}.${name}: gender harus "male" atau "female"`);
  }
  if (obj.tempo !== undefined && !TEMPO_KEYS.has(String(obj.tempo).toLowerCase())) {
    problems.push(`${where}.${name}: tempo "${obj.tempo}" tidak dikenal`);
  }
};

const targetBabs = onlyBabs || Array.from({ length: DEFAULT_MAX_BAB }, (_, i) => i + 1);

for (const bab of targetBabs) {
  const k = data[bab];
  if (!k) {
    problems.push(`Bab ${bab}: belum ada di MNN_KAIWA`);
    continue;
  }

  const where = `Bab ${bab}`;
  if (k.bab !== bab) problems.push(`${where}: field bab ${k.bab} harus ${bab}`);
  checkText(where, "title", k.title, { checkKanji: true });
  checkText(where, "scene", k.scene);
  checkNarrator(where, "intro", k.intro);
  checkNarrator(where, "outro", k.outro);

  const roles = Array.isArray(k.roles) ? k.roles : [];
  if (roles.length < 2) problems.push(`${where}: minimal 2 roles`);
  const roleById = new Map();
  const usedRoles = new Set();
  const roleIds = new Set();

  roles.forEach((r, i) => {
    const rw = `${where} role #${i + 1}`;
    if (!r || typeof r !== "object") {
      problems.push(`${rw}: bukan objek`);
      return;
    }
    if (typeof r.id !== "string" || !r.id.trim()) problems.push(`${rw}: id kosong`);
    else if (roleIds.has(r.id)) problems.push(`${rw}: id role duplikat "${r.id}"`);
    else roleIds.add(r.id);

    checkText(rw, "name", r.name, { checkKanji: true });
    checkText(rw, "label", r.label);
    checkText(rw, "avatar", r.avatar);
    if (r.gender !== "male" && r.gender !== "female") {
      problems.push(`${rw}: gender harus "male" atau "female"`);
    }
    if (r.tempo !== undefined && !TEMPO_KEYS.has(String(r.tempo).toLowerCase())) {
      problems.push(`${rw}: tempo "${r.tempo}" tidak dikenal`);
    }
    if (r.id) roleById.set(r.id, r);
  });

  const lines = Array.isArray(k.lines) ? k.lines : [];
  if (lines.length < MIN_LINES) {
    problems.push(`${where}: jumlah baris ${lines.length}, minimal ${MIN_LINES}`);
  }

  const seenJp = new Map();
  lines.forEach((line, i) => {
    const lw = `${where} baris #${i + 1}`;
    if (!line || typeof line !== "object") {
      problems.push(`${lw}: bukan objek`);
      return;
    }

    checkText(lw, "speakerId", line.speakerId);
    checkText(lw, "speaker", line.speaker, { checkKanji: true });
    checkText(lw, "jp", line.jp, { japanese: true, checkKanji: true });
    if (line.tts !== undefined) {
      checkText(lw, "tts", line.tts, { japanese: true });
    }
    checkText(lw, "romaji", line.romaji);
    checkText(lw, "id", line.id);
    if (line.note !== undefined && typeof line.note !== "string") {
      problems.push(`${lw}: note harus string`);
    } else if (typeof line.note === "string") {
      const noteErr = findBareKanji(line.note);
      if (noteErr) problems.push(`${lw}: note ${noteErr}`);
    }

    if (line.speakerId) {
      const role = roleById.get(line.speakerId);
      if (!role) {
        problems.push(`${lw}: speakerId "${line.speakerId}" tidak ada di roles`);
      } else {
        usedRoles.add(line.speakerId);
        if (line.gender !== role.gender) {
          problems.push(`${lw}: gender "${line.gender}" beda dengan role "${role.gender}"`);
        }
        if (norm(line.speaker) !== norm(role.name)) {
          warnings.push(`${lw}: speaker "${line.speaker}" beda dengan role.name "${role.name}"`);
        }
      }
    }

    if (line.gender !== "male" && line.gender !== "female") {
      problems.push(`${lw}: gender harus "male" atau "female"`);
    }

    if (typeof line.jp === "string" && line.jp.trim()) {
      const key = norm(line.jp);
      if (seenJp.has(key)) {
        problems.push(`${lw}: teks Jepang duplikat dengan baris #${seenJp.get(key)}`);
      } else {
        seenJp.set(key, i + 1);
      }
    }
  });

  roles.forEach((r) => {
    if (r && r.id && !usedRoles.has(r.id)) {
      warnings.push(`${where}: role "${r.id}" tidak pernah muncul di lines`);
    }
  });

  if (!Array.isArray(k.tips) || k.tips.length < MIN_TIPS) {
    problems.push(`${where}: tips minimal ${MIN_TIPS} butir`);
  } else {
    k.tips.forEach((t, i) => {
      if (typeof t !== "string" || !t.trim()) {
        problems.push(`${where} tips #${i + 1}: kosong/tidak valid`);
      } else {
        const tipErr = findBareKanji(t);
        if (tipErr) problems.push(`${where} tips #${i + 1}: ${tipErr}`);
      }
    });
  }
}

const chapters = Object.keys(data).map(Number).sort((a, b) => a - b);
const totalLines = chapters.reduce((s, n) => s + (Array.isArray(data[n].lines) ? data[n].lines.length : 0), 0);

const casualList = Array.isArray(sandbox.window.MNN_KAIWA_CASUAL) ? sandbox.window.MNN_KAIWA_CASUAL : [];
if (!onlyBabs) {
  if (casualList.length < 20) {
    problems.push(`MNN_KAIWA_CASUAL: baru ${casualList.length} skenario, minimal 20`);
  }
  const casualIds = new Set();
  casualList.forEach((sc, idx) => {
    const cw = `Kasual #${idx + 1} (${sc && sc.id})`;
    if (!sc || typeof sc !== "object") {
      problems.push(`${cw}: bukan objek`);
      return;
    }
    if (typeof sc.id !== "string" || !sc.id.trim()) problems.push(`${cw}: id kosong`);
    else if (casualIds.has(sc.id)) problems.push(`${cw}: id duplikat "${sc.id}"`);
    else casualIds.add(sc.id);
    if (sc.no !== idx + 1) problems.push(`${cw}: no=${sc.no} harus ${idx + 1}`);
    checkText(cw, "category", sc.category);
    checkText(cw, "title", sc.title, { checkKanji: true });
    checkText(cw, "scene", sc.scene);
    if (sc.levelNote !== undefined) checkText(cw, "levelNote", sc.levelNote, { checkKanji: true });

    const cRoles = Array.isArray(sc.roles) ? sc.roles : [];
    if (cRoles.length < 2) problems.push(`${cw}: minimal 2 roles`);
    const cRoleById = new Map();
    cRoles.forEach((r, ri) => {
      const rw = `${cw} role #${ri + 1}`;
      if (!r || typeof r !== "object" || typeof r.id !== "string" || !r.id.trim()) {
        problems.push(`${rw}: id role tidak valid`);
        return;
      }
      if (r.gender !== "male" && r.gender !== "female") problems.push(`${rw}: gender harus "male" atau "female"`);
      if (r.tempo !== undefined && !TEMPO_KEYS.has(String(r.tempo).toLowerCase())) {
        problems.push(`${rw}: tempo "${r.tempo}" tidak dikenal`);
      }
      cRoleById.set(r.id, r);
    });

    const lines = Array.isArray(sc.lines) ? sc.lines : [];
    if (lines.length < 6) problems.push(`${cw}: minimal 6 baris dialog`);
    lines.forEach((l, li) => {
      const lw = `${cw} baris #${li + 1}`;
      checkText(lw, "speakerId", l.speakerId);
      checkText(lw, "speaker", l.speaker, { checkKanji: true });
      checkText(lw, "jp", l.jp, { japanese: true, checkKanji: true });
      checkText(lw, "romaji", l.romaji);
      checkText(lw, "id", l.id);
      if (l.politeJp !== undefined) checkText(lw, "politeJp", l.politeJp, { japanese: true, checkKanji: true });
      if (l.note !== undefined) checkText(lw, "note", l.note, { checkKanji: true });
      if (l.gender !== "male" && l.gender !== "female") {
        problems.push(`${lw}: gender harus "male" atau "female"`);
      }
      if (l.speakerId) {
        const role = cRoleById.get(l.speakerId);
        if (!role) problems.push(`${lw}: speakerId "${l.speakerId}" tidak ada di roles`);
        else if (l.gender !== role.gender) problems.push(`${lw}: gender "${l.gender}" beda dengan role "${role.gender}"`);
      }
    });

    const tips = Array.isArray(sc.tips) ? sc.tips : [];
    if (tips.length < MIN_TIPS) problems.push(`${cw}: tips minimal ${MIN_TIPS} butir`);
    else tips.forEach((t, ti) => checkText(cw, `tips #${ti + 1}`, t, { checkKanji: true }));

    const quizzes = Array.isArray(sc.quiz) ? sc.quiz : [];
    if (quizzes.length < 3) problems.push(`${cw}: minimal 3 soal kuis`);
    quizzes.forEach((qz, qi) => {
      const qw = `${cw} kuis #${qi + 1}`;
      checkText(qw, "id", qz.id);
      checkText(qw, "prompt", qz.prompt, { checkKanji: true });
      checkText(qw, "quickAnswer", qz.quickAnswer, { checkKanji: true });
      checkText(qw, "explain", qz.explain, { checkKanji: true });
      if (!Number.isInteger(qz.answer) || qz.answer < 0 || qz.answer > 3) {
        problems.push(`${qw}: answer harus integer 0..3`);
      }
      if (!Array.isArray(qz.options) || qz.options.length !== 4) problems.push(`${qw}: options harus 4`);
      else qz.options.forEach((o, oi) => {
        checkText(qw, `opsi ${oi + 1}`, o && o.jp, { checkKanji: true });
        checkText(qw, `opsi ${oi + 1} romaji`, o && o.romaji);
      });
      if (!Array.isArray(qz.optionExplains) || qz.optionExplains.length !== 4) problems.push(`${qw}: optionExplains harus 4`);
      else qz.optionExplains.forEach((ex, ei) => checkText(qw, `optionExplains[${ei}]`, ex, { checkKanji: true }));
    });
  });

  const bookQuiz = sandbox.window.MNN_KAIWA_BOOK_QUIZ || {};
  for (let b = 1; b <= 25; b++) {
    const arr = bookQuiz[String(b)] || bookQuiz[b];
    if (!Array.isArray(arr) || arr.length < 2) {
      problems.push(`MNN_KAIWA_BOOK_QUIZ Bab ${b}: minimal 2 soal`);
    } else {
      arr.forEach((qz, qi) => {
        checkText(`BookQuiz Bab ${b} #${qi + 1}`, "prompt", qz.prompt, { checkKanji: true });
        if (!Array.isArray(qz.optionExplains) || qz.optionExplains.length !== 4) {
          problems.push(`BookQuiz Bab ${b} #${qi + 1}: optionExplains harus 4`);
        }
      });
    }
  }
}

console.log(`File kaiwa dimuat: ${loaded} · Bab buku: ${chapters.join(", ")} (${totalLines} baris) · Kaiwa Kasual: ${casualList.length} skenario.`);
if (onlyBabs) console.log(`Memeriksa khusus: Bab ${onlyBabs.join(", ")}.`);

if (warnings.length) {
  console.log("\nCatatan:");
  warnings.forEach((w) => console.log(`  - ${w}`));
}

if (problems.length) {
  console.error(`\nGAGAL: ${problems.length} masalah:`);
  problems.forEach((p) => console.error(`  - ${p}`));
  process.exitCode = 1;
} else {
  console.log(`\nOK: struktur kaiwa Bab ${targetBabs.join(", ")} valid.`);
}
