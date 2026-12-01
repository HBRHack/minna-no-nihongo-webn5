/* Router hash — Studio Minna no Nihongo II (Bab 26–50, Edisi 2)
 * ------------------------------------------------------------------
 * Modul murni urusan URL: parse, build, push, replace, dan notifikasi
 * popstate. Pemetaan rute <-> state aplikasi tetap di app.js / mobile.js,
 * sehingga versi PC & Mobile bisa punya kosakata rute sendiri.
 *
 * Kenapa hash dan bukan clean path?
 * Semua aset memakai path relatif (./data/...). URL bersarang seperti
 * /bab/26 akan membuat ./data/... resolve ke /bab/data/... (404). Hash
 * juga tidak menyentuh server: Netlify, serve.py, dan Service Worker
 * tidak perlu diubah, dan deep link tetap jalan saat offline.
 *
 * Catatan push/replace:
 * - Selalu mempertahankan location.search, agar ?mode=desktop dan parameter
 *   lain tidak hilang saat berpindah halaman.
 * - Memakai history.pushState/replaceState (bukan location.hash = ...) agar
 *   tidak memicu hashchange ganda. onChange() tetap mendengarkan keduanya
 *   dengan dedupe, supaya edit hash manual di address bar juga tertangkap.
 */

/** "#/bab/26/kuis" -> ["bab", "26", "kuis"] */
export function parse(input) {
  const raw = String(input == null ? "" : input).trim();
  const withoutHash = raw.charAt(0) === "#" ? raw.slice(1) : raw;
  const pathOnly = withoutHash.split("?")[0];
  return pathOnly
    .split("/")
    .map((seg) => seg.trim())
    .filter(Boolean)
    .map(safeDecode);
}

/** ["bab", 26, "kuis"] -> "#/bab/26/kuis" (array kosong -> "#/") */
export function build(parts) {
  const list = (Array.isArray(parts) ? parts : [parts])
    .map((part) => String(part == null ? "" : part).trim())
    .filter(Boolean)
    .map(encodeURIComponent);
  return list.length ? `#/${list.join("/")}` : "#/";
}

/** Bentuk baku sebuah hash, dipakai untuk membandingkan dua rute. */
export function canonical(input) {
  return build(parse(input));
}

export function same(a, b) {
  return canonical(a) === canonical(b);
}

const HAS_WINDOW = typeof window !== "undefined" && !!window.location && typeof document !== "undefined";

function safeDecode(value) {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

function readHash() {
  return HAS_WINDOW ? window.location.hash || "" : "";
}

function urlFor(hash) {
  if (!HAS_WINDOW) return hash;
  return `${window.location.pathname}${window.location.search}${hash}`;
}

// Rute terakhir yang sudah "dilihat" aplikasi. Mencegah popstate + hashchange
// memicu applyRoute dua kali untuk rute yang sama.
let lastSeen = canonical(readHash());

export function current() {
  return parse(readHash());
}

export function currentHash() {
  return canonical(readHash());
}

export function push(input) {
  const hash = canonical(input);
  if (!HAS_WINDOW || !window.history || typeof window.history.pushState !== "function") return;
  if (hash === canonical(readHash())) return;
  window.history.pushState({ mnnRoute: hash }, "", urlFor(hash));
  lastSeen = hash;
}

export function replace(input) {
  const hash = canonical(input);
  if (!HAS_WINDOW || !window.history || typeof window.history.replaceState !== "function") return;
  if (hash === canonical(readHash())) return;
  window.history.replaceState({ mnnRoute: hash }, "", urlFor(hash));
  lastSeen = hash;
}

/**
 * Pastikan halaman selalu punya hash yang sah, tanpa menambah entri history.
 * Dipanggil sekali saat init, sebelum applyRoute pertama.
 */
export function init(fallback) {
  if (!HAS_WINDOW) return;
  if (!readHash()) {
    // Tulis hash awal tanpa menambah entri, supaya Back dari navigasi pertama
    // kembali ke halaman awal (bukan keluar situs).
    const hash = canonical(fallback || "#/");
    if (window.history && typeof window.history.replaceState === "function") {
      window.history.replaceState({ mnnRoute: hash }, "", urlFor(hash));
    }
    lastSeen = hash;
    return;
  }
  lastSeen = canonical(readHash());
}

export function onChange(handler) {
  if (!HAS_WINDOW || typeof handler !== "function") return;
  const handle = () => {
    const hash = canonical(readHash());
    if (hash === lastSeen) return;
    lastSeen = hash;
    handler(parse(hash));
  };
  window.addEventListener("popstate", handle);
  window.addEventListener("hashchange", handle);
}
