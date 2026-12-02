/**
 * Memastikan ASSET_VERSION (config.js), CACHE_VERSION (sw.js), dan seluruh query ?v=
 * di Desktop (web/index.html) & Mobile (web/mobile/index.html) selalu seragam,
 * setiap aset precache sw.js ada di disk, serta sw.js bebas precache .json.
 */

import { existsSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { ASSET_VERSION } from "../web/core/config.js";

const root = fileURLToPath(new URL("..", import.meta.url));
const webDir = join(root, "web");
const swText = readFileSync(join(webDir, "sw.js"), "utf8");
const desktopHtml = readFileSync(join(webDir, "index.html"), "utf8");
const mobileHtml = readFileSync(join(webDir, "mobile", "index.html"), "utf8");
const notFoundHtml = readFileSync(join(webDir, "404.html"), "utf8");

const problems = [];

const swMatch = swText.match(/const\s+CACHE_VERSION\s*=\s*"([^"]+)"/);
if (!swMatch) {
  problems.push("web/sw.js: CACHE_VERSION tidak ditemukan");
} else if (swMatch[1] !== ASSET_VERSION) {
  problems.push(`web/sw.js: CACHE_VERSION "${swMatch[1]}" != ASSET_VERSION "${ASSET_VERSION}"`);
}

const swCodeHeader = swText
  .split("self.addEventListener")[0]
  .replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, "");
if (/\.json\b/i.test(swCodeHeader)) {
  problems.push("web/sw.js: PRECACHE_URLS tidak boleh memuat file .json (larangan duplikasi cache N4)");
}

const precacheBlock = swText.match(/const\s+PRECACHE_URLS\s*=\s*\[([\s\S]*?)\];/);
if (precacheBlock) {
  const rels = [...precacheBlock[1].matchAll(/["'`](\.[^"'`?]+)(?:\?[^"'`]*)?["'`]/g)].map((m) => m[1]);
  for (const rel of rels) {
    if (rel === "./") continue;
    const target = join(webDir, rel.slice(2));
    if (rel.endsWith("/")) {
      if (!existsSync(join(target, "index.html"))) {
        problems.push(`web/sw.js: direktori precache "${rel}" tidak memiliki index.html`);
      }
      continue;
    }
    if (!existsSync(target) || !statSync(target).isFile()) {
      problems.push(`web/sw.js: aset precache "${rel}" tidak ditemukan di disk`);
    }
  }
}

const checkHtmlVersions = (label, html) => {
  const versions = [...html.matchAll(/\?v=([A-Za-z0-9._-]+)/g)].map((m) => m[1]);
  if (versions.length === 0) {
    problems.push(`${label}: tidak ditemukan query ?v=`);
    return 0;
  }
  for (const v of versions) {
    if (v !== ASSET_VERSION) {
      problems.push(`${label}: ditemukan ?v=${v}, seharusnya ?v=${ASSET_VERSION}`);
    }
  }
  return versions.length;
};

const desktopRefs = checkHtmlVersions("web/index.html", desktopHtml);
const mobileRefs = checkHtmlVersions("web/mobile/index.html", mobileHtml);
const notFoundRefs = checkHtmlVersions("web/404.html", notFoundHtml);

if (problems.length > 0) {
  console.error("GAGAL check-version-sync:");
  problems.forEach((p) => console.error(`  - ${p}`));
  process.exit(1);
}

console.log(
  `OK: versi sinkron (${ASSET_VERSION}) di config.js, sw.js (desktop ${desktopRefs} ref, mobile ${mobileRefs} ref, 404 ${notFoundRefs} ref), bebas .json precache.`
);
