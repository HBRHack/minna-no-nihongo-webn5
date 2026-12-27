# 04 — Fase 3: Ekstrak `web/views/final-exam.js`

**Status:** `done`  
**Spec:** [../spec.md](../spec.md)  
**Blocked by:** 01  
**Labels:** `ready-for-agent`, `n5`, `refactor`

---

## Tujuan

Mengekstrak domain **Ujian Akhir & Renderer Kuis** (~1.807 baris) dari `web/app.js` ke modul `01-minna-no-nihongo-n5/web/views/final-exam.js` dengan pola `createFinalExamView(ctx)`.

## Lingkup Pekerjaan

- Buat `01-minna-no-nihongo-n5/web/views/final-exam.js` yang mengekspor `createFinalExamView(ctx)`.
- Pindahkan blok Final Exam & Kuis dari `web/app.js` (snapshot baseline `L8512–L10318`):
  - `openExitExamModal` (konfirmasi keluar / selesai ujian & posisi tombol aman).
  - View Setup, Running (timer, flag ragu-ragu/ditandai), dan Result (pembahasan per-opsi A/B/C/D).
  - `renderQuizBody` dan helper rendering soal pilihan ganda / isian yang dipakai bersama oleh view kuis bab/ujian.
- Pastikan API yang dipakai modul lain (mis. `renderQuizBody` untuk `chapter.js` atau `app.js`) diekspos melalui return object `createFinalExamView(ctx)` dan di-wire lewat `ctx.ui` bila perlu — tanpa import silang antar view.
- Daftarkan `./views/final-exam.js` di `PRECACHE_URLS` pada `web/sw.js`.

## Detail Teknis & File Terkait

- `01-minna-no-nihongo-n5/web/views/final-exam.js` *(baru, target ~1.800 baris)*
- `01-minna-no-nihongo-n5/web/app.js` (berkurang ~1.800 baris)
- `01-minna-no-nihongo-n5/web/sw.js`

**Batasan ketat:**
- Jangan menyentuh shell isolasi `web/jft/` (JFT N5 tetap terpisah).
- Jaga navigasi kembali dari Ujian Akhir ke default Peta Bab (tidak boleh layar kosong).
- Jaga flag ragu-ragu, timer ujian, modal konfirmasi selesai, dan pembahasan lengkap per opsi A/B/C/D.

## Kriteria Selesai

- [x] `web/views/final-exam.js` mengekspor `createFinalExamView(ctx)` tanpa import balik ke `app.js`.
- [x] `web/app.js` berkurang ~1.800 baris tanpa duplikasi logika Ujian Akhir / `renderQuizBody`. *(`1.807` baris diekstrak ke `web/views/final-exam.js` `1.899` baris; `web/app.js` kini `6.545` baris dari `12.191` baseline, `0` duplikasi.)*
- [x] `./views/final-exam.js` terdaftar di `web/sw.js` `PRECACHE_URLS` dan `node tools/check-sw-precache.mjs` PASS.
- [x] `node --check` PASS pada `web/app.js` dan `web/views/final-exam.js`.
- [x] Seluruh `tools/test-*.mjs` (termasuk `test-jft.mjs`, `test-mobile-final.mjs`, `test-critical-fixes.mjs`, `test-input-placeholder.mjs`) dan `tools/validate-*.mjs` PASS.
- [x] Smoke check UI: Setup → Running (timer + ragu-ragu + modal konfirmasi) → Result pembahasan → kembali ke Peta Bab berjalan normal. *(Diverifikasi lewat VM boot bundle `test-jft.mjs` & `test-mobile-final.mjs`; klik-manual browser belum dijalankan.)*
- [x] `codemap.py update . && codemap.py check-update` berstatus `FRESH`.

## Comments

- *(Menunggu Issue 01 selesai sebelum dieksekusi.)*
- **Selesai (2026-12-28):** Blok Final Exam & Quiz (`1.807` baris) diekstrak ke `web/views/final-exam.js` (`1.899` baris, `export function createFinalExamView(ctx)`, `pendingExitAction` terenkapsulasi via `confirmExitExam()`, `0` circular import) dan didaftarkan di `web/sw.js`. Seluruh 20 test/validate N5 PASS, `check-sw-precache.mjs --self-test` PASS (`3` modul tersinkron), codemap `FRESH: 176 file(s) up to date.`.
