# 05 — Fase 4: Ekstrak `web/views/chapter.js`

**Status:** `done`  
**Spec:** [../spec.md](../spec.md)  
**Blocked by:** 01  
**Labels:** `ready-for-agent`, `n5`, `refactor`

---

## Tujuan

Mengekstrak domain **Chapter View** (~1.879 baris: Materi, Kaiwa, Dokkai, Choukai + AudioGate) dari `web/app.js` ke modul `01-minna-no-nihongo-n5/web/views/chapter.js` dengan pola `createChapterView(ctx)`.

## Lingkup Pekerjaan

- Buat `01-minna-no-nihongo-n5/web/views/chapter.js` yang mengekspor `createChapterView(ctx)`.
- Pindahkan blok Chapter dari `web/app.js` (snapshot baseline `L2312–L4190`):
  - `renderChapterView` & navigasi sub-tab dalam bab.
  - Sub-view `Materi` (penjelasan bab 1–25).
  - Sub-view `Kaiwa` (dialog & mode).
  - Sub-view `Dokkai` (3 sesi per bab).
  - `ChoukaiAudioGate` & sub-view `Choukai` (3 sesi per bab + peringatan preflight audio).
- Akses ke `renderQuizBody` (bila sudah diekstrak ke `final-exam.js`) dilakukan lewat `ctx.ui.renderQuizBody`, dan akses TTS lewat `ctx.audio` — 0 import silang antar view.
- Daftarkan `./views/chapter.js` di `PRECACHE_URLS` pada `web/sw.js`.

## Detail Teknis & File Terkait

- `01-minna-no-nihongo-n5/web/views/chapter.js` *(baru, target ~1.850 baris)*
- `01-minna-no-nihongo-n5/web/app.js` (berkurang ~1.850 baris)
- `01-minna-no-nihongo-n5/web/sw.js`

**Batasan ketat:**
- Jaga perilaku wajib audio `ChoukaiAudioGate` & seluruh assertion di `tools/test-choukai-audio.mjs`.
- Jangan mengubah data `web/data/bab-*.js` atau skema sesi Dokkai/Choukai.

## Kriteria Selesai

- [x] `web/views/chapter.js` mengekspor `createChapterView(ctx)` tanpa import balik ke `app.js`.
- [x] `web/app.js` berkurang ~1.850 baris tanpa duplikasi logika Chapter. *(`1.879` baris diekstrak ke `web/views/chapter.js` `1.968` baris; `0` duplikasi.)*
- [x] `./views/chapter.js` terdaftar di `web/sw.js` `PRECACHE_URLS` dan `node tools/check-sw-precache.mjs` PASS.
- [x] `node --check` PASS pada `web/app.js` dan `web/views/chapter.js`.
- [x] Seluruh `tools/test-*.mjs` (termasuk `test-choukai-audio.mjs`, `test-critical-fixes.mjs`) dan `tools/validate-*.mjs` (`validate-kaiwa.mjs`, `validate-dokkai.mjs`, `validate-choukai.mjs`) PASS.
- [x] Smoke check UI: pindah tab Materi / Kaiwa / Dokkai (3 sesi) / Choukai (preflight audio + 3 sesi) / Kuis Bab berjalan mulus. *(Diverifikasi lewat VM boot bundle `test-jft.mjs`, `test-choukai-audio.mjs`, & validator; klik-manual browser belum dijalankan.)*
- [x] `codemap.py update . && codemap.py check-update` berstatus `FRESH`.

## Comments

- *(Menunggu Issue 01 selesai sebelum dieksekusi.)*
- **Selesai (2026-12-28):** Blok Chapter (`1.879` baris) diekstrak ke `web/views/chapter.js` (`1.968` baris, `export function createChapterView(ctx)`, `kaiwaTimerId`/`kaiwaRunToken` dienkapsulasi via `ctx.audio.kaiwaPlayback`, `0` circular import) dan didaftarkan di `web/sw.js`. Seluruh 20 test/validate N5 PASS, `check-sw-precache.mjs --self-test` PASS (`6` modul tersinkron), codemap `FRESH: 179 file(s) up to date.`.
