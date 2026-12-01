/**
 * Penegakan kebijakan Edisi 2 (第2版) & isolasi materi khusus Edisi 1 (初版).
 * Item khusus Edisi 1 hanya menjadi referensi dan TIDAK diuji secara default,
 * kecuali pengguna mengaktifkan `includeLegacyEdition: true`.
 */

import { EDITION_POLICY } from "./config.js";

/**
 * Normalisasi array `ed` menjadi daftar edisi sah (1 atau 2) yang unik & terurut.
 * @param {unknown} ed
 * @returns {number[]}
 */
export function normalizeEditionList(ed) {
  if (!Array.isArray(ed)) return [];
  const valid = new Set();
  for (const val of ed) {
    const n = Number(val);
    if (n === EDITION_POLICY.LEGACY || n === EDITION_POLICY.PRIMARY) {
      valid.add(n);
    }
  }
  return [...valid].sort((a, b) => a - b);
}

/**
 * Menentukan apakah item hanya berasal dari Edisi 1 (referensi saja).
 * @param {Record<string, unknown> | null | undefined} item
 * @returns {boolean}
 */
export function isLegacyOnlyItem(item) {
  if (!item || typeof item !== "object") return false;
  if (item.legacyOnly === true) return true;
  const eds = normalizeEditionList(item.ed);
  return eds.includes(EDITION_POLICY.LEGACY) && !eds.includes(EDITION_POLICY.PRIMARY);
}

/**
 * Menentukan apakah item merupakan materi aktif Edisi 2 (第2版).
 * @param {Record<string, unknown> | null | undefined} item
 * @returns {boolean}
 */
export function isEdition2Item(item) {
  if (!item || typeof item !== "object") return false;
  if (item.legacyOnly === true) return false;
  return normalizeEditionList(item.ed).includes(EDITION_POLICY.PRIMARY);
}

/**
 * Menentukan apakah item boleh masuk pool ujian/kuis berdasarkan preferensi user.
 * Fail-closed: item tanpa tag `ed` yang sah ditolak dari pool uji.
 * @param {Record<string, unknown> | null | undefined} item
 * @param {boolean} [includeLegacyEdition=false]
 * @returns {boolean}
 */
export function isTestableItem(item, includeLegacyEdition = false) {
  if (!item || typeof item !== "object") return false;
  if (isLegacyOnlyItem(item)) return Boolean(includeLegacyEdition);
  const eds = normalizeEditionList(item.ed);
  if (eds.length === 0) return false;
  return isEdition2Item(item);
}

/**
 * Menyaring daftar item (soal/kotoba/kanji) sesuai kebijakan Edisi 2 vs opt-in Edisi 1.
 * @template T
 * @param {T[]} items
 * @param {{ includeLegacyEdition?: boolean }} [opts]
 * @returns {T[]}
 */
export function filterTestablePool(items, { includeLegacyEdition = false } = {}) {
  if (!Array.isArray(items)) return [];
  return items.filter((item) => isTestableItem(item, includeLegacyEdition));
}
