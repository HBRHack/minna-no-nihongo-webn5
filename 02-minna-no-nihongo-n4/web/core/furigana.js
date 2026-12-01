/**
 * Utilitas rendering Furigana aman XSS — mendukung sintaks N5 v30 `漢字[かな]`
 * sekaligus `{漢字|かな}` menjadi `<ruby>漢字<rt>かな</rt></ruby>`,
 * serta pembersihan furigana sebelum dikirim ke Web Speech API (TTS).
 */

import { isEdition2Item, isLegacyOnlyItem } from "./edition.js";

export const FURIGANA_BRACE_RE = /\{([^{}|]+)\|([^{}|]+)\}/g;
export const FURIGANA_BRACKET_RE = /([0-9０-９,]*[\u4e00-\u9faf々ヶ]+)\[([\u3040-\u309f\u30a0-\u30ffー]+)\]/g;

/**
 * Escape karakter HTML berbahaya sebelum interpolasi markup internal.
 * @param {unknown} str
 * @returns {string}
 */
export function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Mengubah teks bermarkup `{漢字|かな}` dan `漢字[かな]` menjadi HTML `<ruby>`.
 * HTML mentah selalu di-escape terlebih dahulu agar bebas DOM-XSS.
 * @param {unknown} text
 * @returns {string}
 */
export function renderFuriganaHtml(text) {
  const safe = escapeHtml(text);
  return safe
    .replace(FURIGANA_BRACE_RE, "<ruby>$1<rt>$2</rt></ruby>")
    .replace(FURIGANA_BRACKET_RE, "<ruby>$1<rt>$2</rt></ruby>");
}

/**
 * Menghapus bacaan furigana (`{漢字|かな}` / `漢字[かな]` -> `漢字`, `<rt>...</rt>`)
 * agar TTS tidak membaca Kanji ganda bersama furigananya.
 * @param {unknown} text
 * @returns {string}
 */
export function stripFuriganaForTts(text) {
  return String(text ?? "")
    .replace(FURIGANA_BRACE_RE, "$1")
    .replace(FURIGANA_BRACKET_RE, "$1")
    .replace(/<rt\b[^>]*>[\s\S]*?<\/rt>/gi, "")
    .replace(/<\/?ruby\b[^>]*>/gi, "")
    .replace(/<[^>]*>/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Menghasilkan badge HTML untuk membedakan item Edisi 2 vs Arsip/Referensi Edisi 1.
 * @param {Record<string, unknown> | null | undefined} item
 * @param {string} [baseCls="edition-pill"]
 * @returns {string}
 */
export function editionBadgeHtml(item, baseCls = "edition-pill") {
  if (isLegacyOnlyItem(item)) {
    return `<span class="${escapeHtml(baseCls)} is-ed1">Ref. Ed. 1</span>`;
  }
  if (isEdition2Item(item)) {
    const eds = Array.isArray(item?.ed) ? item.ed : [];
    if (!eds.includes(1)) {
      return `<span class="${escapeHtml(baseCls)} is-ed2">Ed. 2</span>`;
    }
  }
  return "";
}
