#!/usr/bin/env node
/**
 * Guard PWA & ESM untuk modularisasi `web/app.js` N5.
 * Memastikan:
 * 1. `web/index.html` memuat `./app.js` sebagai `<script type="module">`,
 *    sedangkan `./shared-core.js` dan `./router.js` tetap classic `<script>`.
 * 2. Seluruh file `.js` di `web/core/` dan `web/views/` terdaftar di `PRECACHE_URLS` (`web/sw.js`).
 * 3. Tidak ada entri yatim `./core/*.js` atau `./views/*.js` di `web/sw.js`.
 *
 *   node tools/check-sw-precache.mjs
 *   node tools/check-sw-precache.mjs --self-test
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { listDesktopModuleFiles } from "./lib/read-desktop-src.mjs";

const WEB_DIR = fileURLToPath(new URL("../web", import.meta.url));
const SW_PATH = path.join(WEB_DIR, "sw.js");
const INDEX_PATH = path.join(WEB_DIR, "index.html");

function extractPrecachedModules(swSrc) {
  const blockMatch = swSrc.match(/const\s+PRECACHE_URLS\s*=\s*\[([\s\S]*?)\];/);
  if (!blockMatch) {
    return { ok: false, error: "PRECACHE_URLS tidak ditemukan di web/sw.js", entries: [] };
  }
  const block = blockMatch[1];
  const entries = [];
  for (const m of block.matchAll(/["'`](\.\/(?:core|views)\/[^"'`?]+\.js)(?:\?v=\$\{CACHE_VERSION\}|\?v=[^"'`]+)?["'`]/g)) {
    entries.push(m[1]);
  }
  return { ok: true, entries: [...new Set(entries)] };
}

function validatePrecache(moduleFiles, swSrc, indexHtml) {
  const problems = [];

  if (!/<script\s+type="module"\s+src="\.\/app\.js(?:\?[^"]*)?"\s*><\/script>/.test(indexHtml)) {
    problems.push("web/index.html: ./app.js harus dimuat sebagai <script type=\"module\">");
  }
  for (const classic of ["./shared-core.js", "./router.js"]) {
    const escaped = classic.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const classicRe = new RegExp(`<script\\s+src="${escaped}(?:\\?[^"]*)?"\\s*><\\/script>`);
    const moduleRe = new RegExp(`<script\\s+type="module"\\s+src="${escaped}(?:\\?[^"]*)?"\\s*><\\/script>`);
    if (moduleRe.test(indexHtml)) {
      problems.push(`web/index.html: ${classic} harus tetap classic <script>, bukan type=\"module\"`);
    } else if (!classicRe.test(indexHtml)) {
      problems.push(`web/index.html: tag classic <script> untuk ${classic} tidak ditemukan`);
    }
  }

  const parsed = extractPrecachedModules(swSrc);
  if (!parsed.ok) {
    problems.push(parsed.error);
    return problems;
  }

  const precacheSet = new Set(parsed.entries);
  const diskSet = new Set(moduleFiles);

  for (const rel of moduleFiles) {
    if (!precacheSet.has(rel)) {
      problems.push(`web/sw.js: modul '${rel}' belum terdaftar di PRECACHE_URLS`);
    }
  }
  for (const rel of parsed.entries) {
    if (!diskSet.has(rel)) {
      problems.push(`web/sw.js: entri yatim '${rel}' tidak ditemukan di disk`);
    }
  }

  return problems;
}

const swSrc = fs.readFileSync(SW_PATH, "utf8");
const indexHtml = fs.readFileSync(INDEX_PATH, "utf8");
const moduleFiles = listDesktopModuleFiles();

const problems = validatePrecache(moduleFiles, swSrc, indexHtml);
if (problems.length > 0) {
  console.error(`GAGAL check-sw-precache (${problems.length} masalah):`);
  for (const p of problems) console.error(`- ${p}`);
  process.exit(1);
}

if (process.argv.includes("--self-test")) {
  const simMissing = validatePrecache([...moduleFiles, "./views/__dummy-missing__.js"], swSrc, indexHtml);
  if (!simMissing.some((p) => p.includes("__dummy-missing__.js"))) {
    console.error("GAGAL self-test: guard tidak menangkap modul yang belum terdaftar di PRECACHE_URLS");
    process.exit(1);
  }
  const simOrphan = validatePrecache(
    moduleFiles,
    swSrc.replace("const PRECACHE_URLS = [", 'const PRECACHE_URLS = [\n  "./views/__dummy-orphan__.js",'),
    indexHtml
  );
  if (!simOrphan.some((p) => p.includes("__dummy-orphan__.js"))) {
    console.error("GAGAL self-test: guard tidak menangkap entri yatim di PRECACHE_URLS");
    process.exit(1);
  }
  console.log("  ok  self-test: guard menolak modul belum di-precache & entri yatim");
}

console.log(`OK check-sw-precache: ${moduleFiles.length} modul desktop tersinkron dengan web/sw.js & web/index.html.`);
