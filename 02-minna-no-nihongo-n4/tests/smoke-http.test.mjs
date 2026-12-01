import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import test from "node:test";
import { fileURLToPath } from "node:url";

const n4Root = fileURLToPath(new URL("..", import.meta.url));
const PORT = 18766;
const BASE_URL = `http://127.0.0.1:${PORT}`;

async function waitForServer(url, timeoutMs = 5000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return res;
    } catch {
      // Server still booting
    }
    await new Promise((r) => setTimeout(r, 80));
  }
  throw new Error(`Server N4 di ${url} tidak merespons dalam ${timeoutMs}ms`);
}

test("Seam 3 HTTP & Dual-Shell PWA Smoke: Desktop + /mobile/, strict route-guard, limitasi 6 tab & SW dual-shell", async () => {
  const proc = spawn("python3", ["serve.py", String(PORT)], {
    cwd: n4Root,
    stdio: ["ignore", "pipe", "pipe"]
  });

  try {
    const htmlRes = await waitForServer(`${BASE_URL}/`);
    assert.equal(htmlRes.status, 200);
    assert.match(htmlRes.headers.get("cache-control") || "", /no-store/i);
    const html = await htmlRes.text();
    assert.match(html, /Minna no Nihongo II/);
    assert.match(html, /route-guard\.js/);
    assert.match(html, /id="btnOpenCheatModal"/);
    assert.match(html, /id="cheatModalBackdrop"/);
    assert.match(html, /id="btnOpenProfileModal"/);
    assert.match(html, /id="profileModalBackdrop"/);
    assert.equal(/<script(?![^>]*\bsrc=)[^>]*>/i.test(html), false, "index.html tidak boleh punya inline <script>");

    const mobHtmlRes = await fetch(`${BASE_URL}/mobile/`, { headers: { connection: "close" } });
    assert.equal(mobHtmlRes.status, 200);
    assert.match(mobHtmlRes.headers.get("cache-control") || "", /no-store/i);
    const mobHtml = await mobHtmlRes.text();
    assert.match(mobHtml, /Mode Mobile/);
    assert.match(mobHtml, /Limitasi Fokus Mode Mobile/);
    assert.match(mobHtml, /id="linkMobGoN5"/);
    assert.match(mobHtml, /id="btnMobN3N2Soon"/);
    assert.equal(/modul-|navigation-lab\.js/.test(mobHtml), false, "Mobile dilarang memuat modul materi atau lab konjugasi");
    for (const tab of ["kotoba", "kquiz", "mquiz", "kaiwa", "refs", "kanji"]) {
      assert.match(mobHtml, new RegExp(`data-mtab="${tab}"`));
    }
    assert.equal(
      /<script(?![^>]*\bsrc=)[^>]*>/i.test(mobHtml),
      false,
      "mobile/index.html tidak boleh punya inline <script>"
    );

    for (const jsPath of [
      "/app.js",
      "/core/store.js",
      "/core/device.js",
      "/core/edition.js",
      "/core/emot-visual.js",
      "/core/final-exam.js",
      "/core/furigana.js",
      "/core/navigation-lab.js",
      "/core/prereq-gate.js",
      "/core/route-guard.js",
      "/core/study-engines.js",
      "/core/theme-boot.js",
      "/core/voice-router.js",
      "/data/kaiwa-casual-26-50.js",
      "/data/kotoba-tambahan-42-46.js",
      "/data/kotoba-tambahan-47-50.js",
      "/data/dokkai-26-30.js",
      "/data/dokkai-46-50.js",
      "/mobile/mobile.js"
    ]) {
      const res = await fetch(`${BASE_URL}${jsPath}`, { headers: { connection: "close" } });
      assert.equal(res.status, 200, `${jsPath} harus 200`);
      assert.match(res.headers.get("content-type") || "", /text\/javascript/, `${jsPath} MIME harus JS`);
      if (jsPath === "/mobile/mobile.js") {
        const mobJs = await res.text();
        assert.match(mobJs, /meta\.subtitle/);
        assert.match(mobJs, /btnMobToggleIntro/);
        assert.match(mobJs, /data-memoji/);
        assert.match(mobJs, /data-mkstyle/);
        assert.match(mobJs, /controllerchange/);
        assert.equal(/Uji Cepat Referensi|data-mref-q/.test(mobJs), false, "Referensi Mobile wajib tanpa kuis");
        assert.equal(/\[10,\s*20,\s*50,\s*100\]/.test(mobJs), false, "Mobile Kuis Modul tidak boleh menyertakan 50 atau 100");
      }
      if (jsPath === "/app.js") {
        const appJs = await res.text();
        assert.match(appJs, /btnKaiwaToggleIntro/);
        assert.match(appJs, /finalSetupWarnings/);
        assert.match(appJs, /examBadgeLabel\(q\)/);
        assert.match(appJs, /data-emoji-size/);
        assert.match(appJs, /data-kotoba-legacy/);
        assert.match(appJs, /data-kstyle/);
        assert.match(appJs, /linkGoN5/);
        assert.match(appJs, /btnN3N2ComingSoon/);
        assert.match(appJs, /controllerchange/);
        assert.match(appJs, /btnRenameProfile/);
        assert.match(appJs, /selProfVoiceMale/);
        assert.equal(/Uji Cepat Referensi|data-ref-q/.test(appJs), false, "Referensi Desktop wajib tanpa kuis");
        assert.equal(/\[15,\s*25,\s*50,\s*100\]/.test(appJs), false, "Desktop Kuis Bab tidak boleh menyertakan 50 atau 100");
      }
    }

    const mobCssRes = await fetch(`${BASE_URL}/mobile/mobile.css`, { headers: { connection: "close" } });
    assert.equal(mobCssRes.status, 200);
    assert.match(mobCssRes.headers.get("content-type") || "", /text\/css/);

    const mobMfRes = await fetch(`${BASE_URL}/mobile/manifest.webmanifest`, { headers: { connection: "close" } });
    assert.equal(mobMfRes.status, 200);
    const mobMf = await mobMfRes.json();
    assert.equal(mobMf.start_url, "/mobile/");
    assert.equal(mobMf.short_name, "Minna N4 Mobile");

    const redirRes = await fetch(`${BASE_URL}/_redirects`, { headers: { connection: "close" } });
    assert.equal(redirRes.status, 200);
    const redirText = await redirRes.text();
    assert.match(redirText, /\/MOBILE \/mobile\/ 301!/);

    const upperRedir = await fetch(`${BASE_URL}/MOBILE`, { redirect: "manual", headers: { connection: "close" } });
    assert.equal(upperRedir.status, 301);
    assert.equal(upperRedir.headers.get("location"), "/mobile/");

    const swRes = await fetch(`${BASE_URL}/sw.js`, { headers: { connection: "close" } });
    assert.equal(swRes.status, 200);
    const swText = await swRes.text();
    const swCodeHeader = swText
      .split("self.addEventListener")[0]
      .replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, "");
    assert.equal(/\.json\b/i.test(swCodeHeader), false, "sw.js dilarang precache .json");
    assert.match(swText, /isMobilePage/);
    assert.match(swText, /isLocalDev/);
    assert.match(swText, /\.\/mobile\/index\.html/);
    assert.match(swText, /emot-visual\.js/);
    assert.match(swText, /kaiwa-casual-26-50\.js/);
    assert.match(swText, /dokkai-26-30\.js/);
    assert.match(swText, /kotoba-tambahan-47-50\.js/);
  } finally {
    proc.kill("SIGTERM");
    await new Promise((resolve) => {
      proc.once("exit", resolve);
      setTimeout(() => {
        if (!proc.killed) proc.kill("SIGKILL");
        resolve();
      }, 1000);
    });
  }
});
