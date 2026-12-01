/**
 * Generator bank soal JSON -> JS untuk Studio Minna no Nihongo II (Bab 26-50).
 */

import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const dataDir = join(root, "web", "data", "bank");

let built = 0;

for (let bab = 26; bab <= 50; bab++) {
  const jsonPath = join(dataDir, `bab-${bab}.json`);
  if (!existsSync(jsonPath)) {
    console.log(`skip  bab-${bab}.json (belum ada)`);
    continue;
  }

  const data = JSON.parse(readFileSync(jsonPath, "utf8"));
  if (!Array.isArray(data)) {
    throw new Error(`bab-${bab}.json harus berupa array soal`);
  }

  const jsPath = join(dataDir, `bab-${bab}.js`);
  const out =
    `/* AUTO-GENERATED dari bab-${bab}.json — jangan edit manual. */\n` +
    `window.MNN_N4_BANK = window.MNN_N4_BANK || {};\n` +
    `window.MNN_N4_BANK[${bab}] = ${JSON.stringify(data, null, 2)};\n`;

  writeFileSync(jsPath, out, "utf8");
  console.log(`build bab-${bab}.js  (${data.length} soal)`);
  built++;
}

console.log(`\nSelesai: ${built} file bank N4 dibangun.`);
