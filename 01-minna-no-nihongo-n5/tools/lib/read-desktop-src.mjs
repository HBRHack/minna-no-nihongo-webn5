/**
 * Helper pembaca sumber desktop N5 (Zero-Build Native ES Modules).
 * Menggabungkan `web/app.js` + seluruh `web/core/*.js` + `web/views/*.js`
 * dalam urutan deterministik agar static source-check tests dan VM boot test
 * tetap bekerja setelah kode diekstrak dari `web/app.js`.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const WEB_DIR = fileURLToPath(new URL("../../web", import.meta.url));
const MODULE_DIRS = ["core", "views"];

/**
 * Mengembalikan daftar path relatif (mis. `./core/audio-tts.js`, `./views/kana-kanji.js`)
 * untuk seluruh file `.js` di `web/core/` dan `web/views/` secara deterministik.
 */
export function listDesktopModuleFiles() {
  const files = [];
  for (const dir of MODULE_DIRS) {
    const absDir = path.join(WEB_DIR, dir);
    if (!fs.existsSync(absDir)) continue;
    const entries = fs
      .readdirSync(absDir, { withFileTypes: true })
      .filter((e) => e.isFile() && e.name.endsWith(".js"))
      .map((e) => `./${dir}/${e.name}`)
      .sort((a, b) => a.localeCompare(b));
    files.push(...entries);
  }
  return files;
}

/**
 * Mengembalikan gabungan teks `web/app.js` + semua modul `web/core/*.js` dan `web/views/*.js`.
 */
export function readDesktopSrc() {
  const parts = [];
  const appPath = path.join(WEB_DIR, "app.js");
  parts.push(fs.readFileSync(appPath, "utf8"));
  for (const rel of listDesktopModuleFiles()) {
    const abs = path.join(WEB_DIR, rel.slice(2));
    parts.push(`\n/* === MODULE: ${rel} === */\n` + fs.readFileSync(abs, "utf8"));
  }
  return parts.join("\n");
}

function stripLocalImports(code) {
  return code
    .replace(/^\s*import\s+[\s\S]*?\s+from\s+["']\.\/[^"']+["'];?\s*$/gm, "")
    .replace(/^\s*import\s+["']\.\/[^"']+["'];?\s*$/gm, "");
}

/**
 * Membangun bundle classic-JS self-contained untuk pengujian boot VM (`test-jft.mjs`).
 * Setiap modul di `web/core/*.js` & `web/views/*.js` dibungkus dalam IIFE sendiri
 * sehingga tidak terjadi tabrakan `const`/`let` antar modul.
 */
export function buildDesktopVmBundle() {
  const chunks = [];
  for (const rel of listDesktopModuleFiles()) {
    const abs = path.join(WEB_DIR, rel.slice(2));
    const raw = fs.readFileSync(abs, "utf8");
    const exportedNames = [
      ...raw.matchAll(/^\s*export\s+(?:async\s+)?function\s+([A-Za-z0-9_$]+)\s*\(/gm)
    ].map((m) => m[1]);
    const cleaned = stripLocalImports(raw).replace(
      /^\s*export\s+(?=(?:async\s+)?function\b|const\b|let\b|var\b|class\b)/gm,
      ""
    );
    if (exportedNames.length > 0) {
      chunks.push(
        `/* === VM MODULE: ${rel} === */\nconst { ${exportedNames.join(", ")} } = (function () {\n"use strict";\n${cleaned}\nreturn { ${exportedNames.join(", ")} };\n})();`
      );
    } else {
      chunks.push(
        `/* === VM MODULE: ${rel} === */\n(function () {\n"use strict";\n${cleaned}\n})();`
      );
    }
  }
  const appRaw = fs.readFileSync(path.join(WEB_DIR, "app.js"), "utf8");
  const appClean = stripLocalImports(appRaw);
  chunks.push(`/* === VM ENTRY: ./app.js === */\n(function () {\n"use strict";\n${appClean}\n})();`);
  return `(function () {\n"use strict";\n${chunks.join("\n\n")}\n})();\n`;
}
