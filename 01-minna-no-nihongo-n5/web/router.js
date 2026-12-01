/* Router hash Mini untuk Studio Minna no Nihongo (PC & Mobile)
 * ------------------------------------------------------------------
 * Hanya urusan URL: parse, build, push, replace, dan notifikasi popstate.
 * Pemetaan rute <-> state aplikasi sengaja tetap di app.js / mobile.js,
 * supaya tiap level bisa punya kosakata rute sendiri tanpa saling ganggu.
 *
 * Kenapa hash (bukan clean path)?
 * - Semua aset memakai path relatif (./data/...). Path bersarang seperti
 *   /bab/12 akan membuat ./data/... resolve ke /bab/data/... (404).
 * - Hash tidak pernah menyentuh server: Netlify, serve.py, dan Service Worker
 *   tidak perlu diubah, dan deep link tetap jalan saat offline.
 *
 * Catatan push/replace:
 * - Selalu mempertahankan location.search, agar ?mode=desktop dan
 *   ?diagnostik=1 tidak hilang saat berpindah halaman.
 * - Memakai history.pushState/replaceState (bukan location.hash = ...) agar
 *   tidak memicu hashchange ganda. onChange() tetap mendengarkan keduanya
 *   dengan dedupe, supaya edit hash manual di address bar juga tertangkap.
 */
(function (global) {
  "use strict";

  function safeDecode(value) {
    try {
      return decodeURIComponent(value);
    } catch {
      return value;
    }
  }

  /** "#/bab/12/kuis" -> ["bab", "12", "kuis"] */
  function parse(input) {
    const raw = String(input == null ? "" : input).trim();
    const withoutHash = raw.charAt(0) === "#" ? raw.slice(1) : raw;
    const pathOnly = withoutHash.split("?")[0];
    return pathOnly
      .split("/")
      .map((seg) => seg.trim())
      .filter(Boolean)
      .map(safeDecode);
  }

  /** ["bab", 12, "kuis"] -> "#/bab/12/kuis" (array kosong -> "#/") */
  function build(parts) {
    const list = (Array.isArray(parts) ? parts : [parts])
      .map((part) => String(part == null ? "" : part).trim())
      .filter(Boolean)
      .map(encodeURIComponent);
    return list.length ? `#/${list.join("/")}` : "#/";
  }

  /** Bentuk baku sebuah hash, dipakai untuk membandingkan dua rute. */
  function canonical(input) {
    return build(parse(input));
  }

  function same(a, b) {
    return canonical(a) === canonical(b);
  }

  const hasWindow = typeof global !== "undefined" && !!global.location && typeof global.document !== "undefined";

  function readHash() {
    return hasWindow ? global.location.hash || "" : "";
  }

  function urlFor(hash) {
    if (!hasWindow) return hash;
    return `${global.location.pathname}${global.location.search}${hash}`;
  }

  // Rute terakhir yang sudah "dilihat" aplikasi. Dipakai untuk mencegah
  // popstate + hashchange memicu applyRoute dua kali untuk rute yang sama.
  let lastSeen = canonical(readHash());

  function push(input) {
    const hash = canonical(input);
    if (!hasWindow || !global.history || typeof global.history.pushState !== "function") return;
    if (hash === canonical(readHash())) return;
    global.history.pushState({ mnnRoute: hash }, "", urlFor(hash));
    lastSeen = hash;
  }

  function replace(input) {
    const hash = canonical(input);
    if (!hasWindow || !global.history || typeof global.history.replaceState !== "function") return;
    if (hash === canonical(readHash())) return;
    global.history.replaceState({ mnnRoute: hash }, "", urlFor(hash));
    lastSeen = hash;
  }

  /**
   * Pastikan halaman selalu punya hash yang sah, tanpa menambah entri history.
   * Dipanggil sekali saat init, sebelum applyRoute pertama.
   */
  function init(fallback) {
    if (!hasWindow) return;
    if (!readHash()) {
      // Tulis hash awal tanpa menambah entri, supaya Back dari navigasi pertama
      // kembali ke Peta Bab (bukan keluar situs).
      const hash = canonical(fallback || "#/");
      if (global.history && typeof global.history.replaceState === "function") {
        global.history.replaceState({ mnnRoute: hash }, "", urlFor(hash));
      }
      lastSeen = hash;
      return;
    }
    lastSeen = canonical(readHash());
  }

  function onChange(handler) {
    if (!hasWindow || typeof handler !== "function") return;
    const handle = () => {
      const hash = canonical(readHash());
      if (hash === lastSeen) return;
      lastSeen = hash;
      handler(parse(hash));
    };
    global.addEventListener("popstate", handle);
    global.addEventListener("hashchange", handle);
  }

  const api = {
    parse,
    build,
    canonical,
    same,
    push,
    replace,
    init,
    onChange,
    current: () => parse(readHash()),
    currentHash: () => canonical(readHash())
  };

  if (typeof module !== "undefined" && module.exports) module.exports = api;
  global.MNN_ROUTER = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
