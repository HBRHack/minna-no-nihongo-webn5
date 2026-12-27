# 03 — Fase 2: Ekstrak `web/views/kotoba.js`

**Status:** `done`  
**Spec:** [../spec.md](../spec.md)  
**Blocked by:** 01  
**Labels:** `ready-for-agent`, `n5`, `refactor`

---

## Tujuan

Mengekstrak domain **Kotoba** (~1.837 baris) dari `web/app.js` ke modul `01-minna-no-nihongo-n5/web/views/kotoba.js` dengan pola `createKotobaView(ctx)`.

## Lingkup Pekerjaan

- Buat `01-minna-no-nihongo-n5/web/views/kotoba.js` yang mengekspor `createKotobaView(ctx)`.
- Pindahkan blok Kotoba dari `web/app.js` (snapshot baseline `L6311–L8147`):
  - Tampilan daftar/flashcard/visual Kotoba per bab.
  - Pencarian Tab Kotoba (`#inpKotobaSearch`), toggle `🌐 Cari Semua Bab`, filter arah (`Semua` / `JP → ID` / `ID → JP`), dan auto-saran lintas bab.
  - Logika kuis pilihan ganda & isian Kotoba (termasuk custom isian, repeat-notice / loop jarang keluar 0/50, dan achievement isian terpisah).
  - Handler jump + highlight dari Global Search Peta Bab ke item Kotoba terkait.
- Ganti akses closure `app.js` dengan `ctx` (0 circular import).
- Daftarkan `./views/kotoba.js` di `PRECACHE_URLS` pada `web/sw.js`.

## Detail Teknis & File Terkait

- `01-minna-no-nihongo-n5/web/views/kotoba.js` *(baru, target ~1.800 baris)*
- `01-minna-no-nihongo-n5/web/app.js` (berkurang ~1.800 baris)
- `01-minna-no-nihongo-n5/web/sw.js`
- Pastikan helper `window.MNN_CORE.searchGlobalKotoba` dan `sanitizeKotobaSearchDir` tetap dipanggil via `ctx.data` / `window.MNN_CORE` (jangan di-copy ke `kotoba.js`).

**Batasan ketat:**
- Jaga aturan anti-leak bab tanggal (`日` tidak boleh bocor) dan test `test-tanggal-jepang.mjs`.
- Jaga `tools/test-input-placeholder.mjs` tetap `88` input dan `tools/test-kotoba-recall.mjs` tetap PASS.

## Kriteria Selesai

- [x] `web/views/kotoba.js` mengekspor `createKotobaView(ctx)` tanpa import balik ke `app.js`.
- [x] `web/app.js` berkurang ~1.800 baris tanpa duplikasi logika Kotoba. *(`1.837` baris diekstrak ke `web/views/kotoba.js` `1.906` baris; `0` duplikasi fungsi Kotoba.)*
- [x] `./views/kotoba.js` terdaftar di `web/sw.js` `PRECACHE_URLS` dan `node tools/check-sw-precache.mjs` PASS.
- [x] `node --check` PASS pada `web/app.js` dan `web/views/kotoba.js`.
- [x] Seluruh `tools/test-*.mjs` (termasuk `test-kotoba-recall.mjs`, `test-repeat-notice.mjs`, `test-global-kotoba-search.mjs`, `test-tanggal-jepang.mjs`, `test-kotoba-emoji.mjs`) dan `tools/validate-*.mjs` PASS.
- [x] Smoke check UI: Tab Kotoba (cari bab aktif, toggle semua bab, chip arah, jump highlight, flip, dan kuis isian/MCQ) berjalan normal. *(Diverifikasi lewat VM boot bundle `test-jft.mjs` & suite test otomatis; klik-manual browser belum dijalankan.)*
- [x] `codemap.py update . && codemap.py check-update` berstatus `FRESH`.

## Comments

- *(Menunggu Issue 01 selesai sebelum dieksekusi.)*
- **Selesai (2026-12-28):** Blok Kotoba (`1.837` baris) diekstrak ke `web/views/kotoba.js` (`1.906` baris, `export function createKotobaView(ctx)`, `0` circular import) dan didaftarkan di `web/sw.js`. Seluruh 20 test/validate N5 PASS, `check-sw-precache.mjs --self-test` PASS (`3` modul tersinkron), codemap `FRESH: 176 file(s) up to date.`.
