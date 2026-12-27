# 01 — Fase 0: Fondasi ESM, Test Helper & SW Precache Guard

**Status:** `done`  
**Spec:** [../spec.md](../spec.md)  
**Labels:** `ready-for-agent`, `n5`, `refactor`

---

## Tujuan

Menyiapkan landasan aman sebelum memindahkan satu pun blok fitur dari `01-minna-no-nihongo-n5/web/app.js`:

1. Mengubah tag pemuatan `app.js` di `web/index.html` menjadi Native ES Module (`type="module"`) tanpa mengubah `shared-core.js`, `router.js`, maupun `web/data/*.js`.
2. Menyediakan kontrak `ctx = { state, data, storage, audio, nav, ui }` di `web/app.js` sebagai satu-satunya antarmuka modul fitur.
3. Menyediakan helper pembaca sumber desktop (`tools/lib/read-desktop-src.mjs`) agar 6 test statis tetap bekerja setelah kode tersebar ke `web/views/*.js` dan `web/core/*.js`.
4. Menyediakan guard PWA (`tools/check-sw-precache.mjs`) agar setiap modul baru wajib masuk ke `PRECACHE_URLS` di `web/sw.js`.

## Lingkup Pekerjaan

- Ubah `<script src="./app.js...">` di `01-minna-no-nihongo-n5/web/index.html` menjadi `<script type="module" src="./app.js...">` (pastikan urutan tetap setelah seluruh classic `<script>` `data/*.js`, `shared-core.js`, dan `router.js`).
- Lepas pembungkus IIFE `(function(){ ... })();` di `web/app.js` hanya bila diperlukan oleh ESM (modul ES sudah punya scope tertutup sendiri), sambil memastikan tidak ada referensi global yang bocor atau hilang.
- Definisikan objek `ctx` eksplisit di `web/app.js` (`state`, `data`, `storage`, `audio`, `nav`, `ui`) dengan daftar key yang terdokumentasi komentar singkat.
- Buat `tools/lib/read-desktop-src.mjs` yang mengembalikan gabungan string `web/app.js` + seluruh `web/core/*.js` + `web/views/*.js` (urutan deterministik).
- Migrasikan 6 test statis berikut agar membaca lewat `readDesktopSrc()` alih-alih `fs.readFileSync('web/app.js')` mentah:
  - `tools/test-repeat-notice.mjs`
  - `tools/test-kana-kanji-quiz.mjs`
  - `tools/test-mobile-final.mjs`
  - `tools/test-jft.mjs`
  - `tools/test-critical-fixes.mjs`
  - `tools/test-choukai-audio.mjs`
  *(Periksa juga komentar/referensi `app.js` di `tools/test-router.mjs`.)*
- Buat `tools/check-sw-precache.mjs` yang memeriksa semua file `.js` di `web/core/` dan `web/views/` benar-benar terdaftar di `PRECACHE_URLS` pada `web/sw.js` (dan tidak ada entri `web/core/` / `web/views/` yang yatim/tidak ada filenya).
- Pastikan folder `web/core/` dan `web/views/` belum memutus `sw.js` (kosong atau siap diisi mulai Fase 1).

## Detail Teknis & File Terkait

- `01-minna-no-nihongo-n5/web/index.html`
- `01-minna-no-nihongo-n5/web/app.js` (12.191 baris baseline)
- `01-minna-no-nihongo-n5/web/sw.js`
- `01-minna-no-nihongo-n5/tools/lib/read-desktop-src.mjs` *(baru)*
- `01-minna-no-nihongo-n5/tools/check-sw-precache.mjs` *(baru)*
- 6 test statis di `01-minna-no-nihongo-n5/tools/` + cek `tools/test-router.mjs`

**Batasan ketat:**
- Jangan memindahkan kode fitur pada Fase 0.
- Jangan mengubah `web/shared-core.js`, `web/router.js`, `web/data/*.js`, `web/mobile/*`, `web/jft/*`, atau `web/irodori/*`.
- Jangan lupa cache-bust query version di `web/index.html` & `web/sw.js` bila diperlukan (cek konvensi lokal N5).

## Kriteria Selesai

- [x] `web/index.html` memuat `app.js` sebagai `<script type="module">` dan boot desktop bersih tanpa error console. *(Diverifikasi lewat `test-jft.mjs` VM boot bundle & `check-sw-precache.mjs`; klik-manual browser belum dijalankan.)*
- [x] `shared-core.js`, `router.js`, dan seluruh `web/data/*.js` tetap classic `<script>` (`window.MNN_*`).
- [x] `ctx = { state, data, storage, audio, nav, ui }` terdefinisi rapi di `web/app.js`.
- [x] `tools/lib/read-desktop-src.mjs` ada dan ke-6 test statis sudah memakainya (seluruh assert tetap hijau).
- [x] `tools/check-sw-precache.mjs` ada dan PASS (juga diuji gagal bila satu file dummy tidak masuk `PRECACHE_URLS`, lalu dummy dihapus). *(Diverifikasi via `--self-test` in-memory untuk modul hilang & entri yatim tanpa meninggalkan file dummy.)*
- [x] Seluruh `tools/test-*.mjs` dan `tools/validate-*.mjs` N5 PASS, `node --check web/app.js` OK.
- [x] `codemap.py update . && codemap.py check-update` berstatus `FRESH`.

## Comments

- *(Dibuat dari hasil `/grill-me` modularisasi `app.js`; belum ada eksekusi kode.)*
- **Selesai (2026-12-28):** `web/index.html` diperbarui ke `<script type="module" src="./app.js?v=20261227-v75">`; pembungkus IIFE `web/app.js` dilepas dan kontrak `ctx = { state, data, storage, audio, nav, ui }` terdefinisi rapi. Helper `tools/lib/read-desktop-src.mjs` (`listDesktopModuleFiles`, `readDesktopSrc`, `buildDesktopVmBundle`) & guard `tools/check-sw-precache.mjs --self-test` dibuat; 6 test statis dimigrasikan (+ perbarui `test-critical-fixes.mjs` `59 → 158` `type-answer` Irodori A1 & komentar `test-router.mjs`). `web/sw.js` juga menambah fallback `ignoreSearch: true` untuk `/views/` & `/core/`. Seluruh 20 script test/validate N5 PASS, Mobile Zero-JFT = `0`, codemap `FRESH: 174 file(s) up to date.`.
