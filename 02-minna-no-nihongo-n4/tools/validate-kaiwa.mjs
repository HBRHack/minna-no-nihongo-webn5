/**
 * Validator skrip Kaiwa N4 (Bab 26-50, Edisi 2).
 * Mendukung flag: --all, --bab=26,27, --allow-empty
 */

import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";
import { BAB_RANGE } from "../web/core/config.js";
import { isEdition2Item, isLegacyOnlyItem, normalizeEditionList } from "../web/core/edition.js";

const root = fileURLToPath(new URL("..", import.meta.url));
const dataDir = join(root, "web", "data");

const KAIWA_FILES = [
  "kaiwa-26-30.js",
  "kaiwa-31-35.js",
  "kaiwa-36-40.js",
  "kaiwa-41-45.js",
  "kaiwa-46-50.js"
];

const JP_RE = /[\u3040-\u309f\u30a0-\u30ff\u4e00-\u9faf]/;
const FURIGANA_MARKUP_RE = /\{[^{}|]+\|[^{}|]+\}|<\/?(?:ruby|rt)\b/i;
const TEMPO_KEYS = new Set(["berwibawa", "tenang", "normal", "lincah"]);
const MIN_LINES = 7;
const MIN_TIPS = 2;

const requireAll = process.argv.includes("--all");
const allowEmpty = process.argv.includes("--allow-empty");
const babArg = process.argv.find((a) => a.startsWith("--bab="));
const onlyBabs = babArg
  ? babArg
      .slice("--bab=".length)
      .split(",")
      .map((n) => Number(n.trim()))
      .filter((n) => Number.isInteger(n) && n >= BAB_RANGE.MIN && n <= BAB_RANGE.MAX)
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
    if (requireAll) problems.push(`${file}: belum ada`);
    else if (!allowEmpty && !onlyBabs) warnings.push(`${file}: belum ada (dilewati)`);
    continue;
  }
  try {
    vm.runInContext(readFileSync(path, "utf8"), sandbox, { filename: path });
    loaded++;
  } catch (err) {
    problems.push(`${file}: tidak bisa dijalankan — ${err.message}`);
  }
}

const data = sandbox.window.MNN_N4_KAIWA || {};

if (loaded === 0 && allowEmpty && !requireAll && !onlyBabs) {
  console.log("OK (--allow-empty): belum ada file kaiwa Bab 26-50; siap diisi pada tahap ekspansi.");
} else {
  const checkText = (where, field, value, { japanese = false, optional = false } = {}) => {
    if (optional && (value === undefined || value === "")) return true;
    if (typeof value !== "string" || !value.trim()) {
      problems.push(`${where}: ${field} kosong/tidak valid`);
      return false;
    }
    if (japanese && !JP_RE.test(value)) {
      problems.push(`${where}: ${field} tidak mengandung teks Jepang`);
    }
    return true;
  };

  const checkNarrator = (where, name, obj) => {
    if (!obj || typeof obj !== "object") {
      problems.push(`${where}: ${name} harus objek`);
      return;
    }
    checkText(`${where}.${name}`, "speaker", obj.speaker);
    checkText(`${where}.${name}`, "jp", obj.jp, { japanese: true });
    if (obj.tts !== undefined) {
      checkText(`${where}.${name}`, "tts", obj.tts, { japanese: true });
      if (FURIGANA_MARKUP_RE.test(String(obj.tts))) {
        problems.push(`${where}.${name}: field tts tidak boleh mengandung markup furigana`);
      }
    }
    checkText(`${where}.${name}`, "romaji", obj.romaji, { optional: true });
    checkText(`${where}.${name}`, "id", obj.id);
    if (obj.gender !== "male" && obj.gender !== "female") {
      problems.push(`${where}.${name}: gender harus "male" atau "female"`);
    }
    if (obj.tempo !== undefined && !TEMPO_KEYS.has(String(obj.tempo).toLowerCase())) {
      problems.push(`${where}.${name}: tempo "${obj.tempo}" tidak dikenal`);
    }
  };

  const targetBabs = onlyBabs || Array.from({ length: BAB_RANGE.TOTAL }, (_, i) => BAB_RANGE.MIN + i);

  for (const bab of targetBabs) {
    const k = data[bab];
    if (!k) {
      if (requireAll || onlyBabs) problems.push(`Bab ${bab}: belum ada di MNN_N4_KAIWA`);
      continue;
    }

    const where = `Bab ${bab}`;
    if (k.bab !== bab) problems.push(`${where}: field bab ${k.bab} harus ${bab}`);

    const eds = normalizeEditionList(k.ed);
    if (eds.length === 0 || (!isEdition2Item(k) && !isLegacyOnlyItem(k))) {
      problems.push(`${where}: field ed wajib menyatakan Edisi 2 (mis. [2] atau [1, 2])`);
    }

    checkText(where, "title", k.title);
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

      checkText(rw, "name", r.name);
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
      checkText(lw, "speaker", line.speaker);
      checkText(lw, "jp", line.jp, { japanese: true });
      if (line.tts !== undefined) {
        checkText(lw, "tts", line.tts, { japanese: true });
        if (FURIGANA_MARKUP_RE.test(String(line.tts))) {
          problems.push(`${lw}: field tts tidak boleh mengandung markup furigana`);
        }
      }
      checkText(lw, "romaji", line.romaji, { optional: true });
      checkText(lw, "id", line.id);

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
        }
      });
    }
  }

  console.log(`File kaiwa N4 dimuat: ${loaded}.`);
  if (warnings.length) {
    console.log("\nCatatan:");
    warnings.forEach((w) => console.log(`  - ${w}`));
  }
  if (problems.length) {
    console.error(`\nGAGAL: ${problems.length} masalah:`);
    problems.forEach((p) => console.error(`  - ${p}`));
    process.exitCode = 1;
  } else {
    console.log("OK: struktur kaiwa N4 (Edisi 2) valid.");
  }
}
