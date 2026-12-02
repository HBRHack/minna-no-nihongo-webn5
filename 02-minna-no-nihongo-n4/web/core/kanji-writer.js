/**
 * Engine Koreksi Goresan & Kuis Tulis Kanji N4 Offline berbasis `hanzi-writer.min.js`.
 * Memuat vendor script & dataset goresan 669 Kanji N4 secara lazy on-demand.
 */

import { ASSET_VERSION } from "./config.js";

const loadedScripts = new Map();

/**
 * Memuat script klasik sekali saja (deduplicated promise) hingga global `globalName` siap.
 * @param {string} src
 * @param {string} globalName
 */
export function loadScriptOnce(src, globalName) {
  if (typeof window !== "undefined" && globalName && window[globalName]) {
    return Promise.resolve(window[globalName]);
  }
  if (loadedScripts.has(src)) return loadedScripts.get(src);

  const promise = new Promise((resolve, reject) => {
    if (typeof document === "undefined") {
      reject(new Error("DOM tidak tersedia untuk memuat script."));
      return;
    }
    const existing = document.querySelector(`script[data-lazy-src="${src}"]`);
    if (existing) {
      if (window[globalName]) {
        resolve(window[globalName]);
        return;
      }
      existing.addEventListener("load", () => resolve(window[globalName]));
      existing.addEventListener("error", () => reject(new Error(`Gagal memuat ${src}`)));
      return;
    }
    const s = document.createElement("script");
    s.src = src;
    s.async = true;
    s.setAttribute("data-lazy-src", src);
    s.onload = () => {
      if (!globalName || window[globalName]) resolve(window[globalName]);
      else reject(new Error(`Global ${globalName} tidak ditemukan setelah memuat ${src}`));
    };
    s.onerror = () => {
      s.remove();
      loadedScripts.delete(src);
      reject(new Error(`Gagal memuat aset offline: ${src}`));
    };
    document.head.appendChild(s);
  });

  loadedScripts.set(src, promise);
  return promise;
}

/**
 * Memastikan HanziWriter + dataset 669 Kanji N4 siap dipakai offline.
 * @param {{ basePath?: string }} [opts]
 */
export async function ensureKanjiWriterAssets({ basePath = "." } = {}) {
  const prefix = basePath.replace(/\/+$/, "");
  await Promise.all([
    loadScriptOnce(`${prefix}/vendor/hanzi-writer.min.js?v=${ASSET_VERSION}`, "HanziWriter"),
    loadScriptOnce(`${prefix}/data/kanji-strokes-n4.js?v=${ASSET_VERSION}`, "MNN_N4_KANJI_STROKES")
  ]);
  return {
    HanziWriter: window.HanziWriter,
    strokes: window.MNN_N4_KANJI_STROKES || {},
    kotobaIndex: window.MNN_N4_KANJI_KOTOBA || { totalUniqueKanji: 0, byBab: {} }
  };
}

/**
 * Membuat instance HanziWriter offline dengan charData lokal (tanpa CDN).
 * @param {HTMLElement} stageEl
 * @param {string} char
 * @param {{ strokes: string[], medians: number[][][] }} charData
 * @param {{
 *   size?: number,
 *   showOutline?: boolean,
 *   drawingWidth?: number,
 *   leniency?: number,
 *   showHintAfterMisses?: number
 * }} [opts]
 */
export function createStrokeWriterSession(stageEl, char, charData, opts = {}) {
  if (!stageEl || !charData || typeof window === "undefined" || !window.HanziWriter) return null;
  stageEl.innerHTML = "";
  const size = Math.max(160, Math.min(340, Number(opts.size) || 260));
  const isDark = document.documentElement.getAttribute("data-theme") !== "light";

  return window.HanziWriter.create(stageEl, char, {
    width: size,
    height: size,
    padding: 14,
    showCharacter: false,
    showOutline: opts.showOutline !== false,
    showHintAfterMisses: Number(opts.showHintAfterMisses) || 3,
    leniency: Number(opts.leniency) || 1.3,
    drawingWidth: Number(opts.drawingWidth) || 18,
    strokeAnimationSpeed: 1.15,
    delayBetweenStrokes: 240,
    strokeColor: isDark ? "#f1f5f9" : "#181d26",
    outlineColor: isDark ? "rgba(148, 163, 184, 0.32)" : "rgba(71, 85, 105, 0.25)",
    drawingColor: isDark ? "#38bdf8" : "#2563eb",
    highlightColor: "#f59e0b",
    highlightOnComplete: true,
    charDataLoader: (_c, onComplete) => onComplete(charData)
  });
}
