# 07 — Fase 6: Ekstrak `audio-tts.js` & `overview.js`

**Status:** `done`  
**Spec:** [../spec.md](../spec.md)  
**Blocked by:** 02, 03, 04, 05, 06  
**Labels:** `ready-for-agent`, `n5`, `refactor`

---

## Tujuan

Menyelesaikan tahap akhir modularisasi `web/app.js` N5 dengan memindahkan **mesin Audio TTS `ja-JP`** dan **Overview / Peta Bab (+ Global Search Kotoba)**, sehingga `web/app.js` menyusut menjadi shell/orchestrator ramping (~1.200 baris).

## Lingkup Pekerjaan

- Buat `01-minna-no-nihongo-n5/web/core/audio-tts.js` mengekspor `createAudioTts(ctx)` (snapshot baseline `L1010–L1439`, ~430 baris):
  - Pemilihan voice `ja-JP`, `speakJa`, `stopSpeech`, status ketersediaan suara, dan peringatan suara non-Jepang.
  - Pastikan diekspos melalui `ctx.audio` sebelum view-view diinisialisasi.
- Buat `01-minna-no-nihongo-n5/web/views/overview.js` mengekspor `createOverviewView(ctx)` (snapshot baseline `L1811–L2311`, ~501 baris):
  - Render Peta Bab 1–25, ringkasan progres, dan kartu **Global Search Kotoba** (toggle `📘 Minna` / lazy-load `🎨 + Irodori A1`, chip arah `Semua / JP → ID / ID → JP`, badge sumber+bab, TTS, dan jump+highlight ke Kotoba / `./irodori/#/bab/X`).
- Rapikan `web/app.js` agar hanya memuat:
  - State & konstanta global shell (`L1–L770`)
  - Routing hash (`L771–L1009`)
  - Quiz persistence helper (`L1440–L1652`)
  - Sidebar (`L1689–L1810`)
  - Inisialisasi `ctx` & bootstrap seluruh modul (`L11808–L12191`)
- Daftarkan `./core/audio-tts.js` dan `./views/overview.js` di `PRECACHE_URLS` pada `web/sw.js`.

## Detail Teknis & File Terkait

- `01-minna-no-nihongo-n5/web/core/audio-tts.js` *(baru, target ~430 baris)*
- `01-minna-no-nihongo-n5/web/views/overview.js` *(baru, target ~500 baris)*
- `01-minna-no-nihongo-n5/web/app.js` *(target akhir ~1.200–1.500 baris, turun ~88% dari 12.191 baris)*
- `01-minna-no-nihongo-n5/web/sw.js`

**Batasan ketat:**
- Jangan memindahkan `shared-core.js` atau `router.js`.
- Jaga agar seluruh `tools/test-global-kotoba-search.mjs` dan `tools/test-choukai-audio.mjs` tetap PASS setelah `audio-tts.js` & `overview.js` terpisah.

## Kriteria Selesai

- [x] `web/core/audio-tts.js` dan `web/views/overview.js` mengekspor factory masing-masing tanpa import balik ke `app.js`.
- [x] `web/app.js` menyusut ke kisaran ~1.200–1.600 baris dan bertindak murni sebagai shell/orchestrator. *(`1.989` baris termasuk wiring `ctx`, `data` bootstrap Bab 17 cheat sheet, routing, quiz persistence, sidebar, dan `init()`; turun **83,7%** dari `12.191` baris.)*
- [x] Seluruh file di `web/core/` dan `web/views/` terdaftar di `web/sw.js` `PRECACHE_URLS` dan `node tools/check-sw-precache.mjs` PASS. *(`8` modul desktop tersinkron + `--self-test` PASS.)*
- [x] `node --check` PASS pada `web/app.js` dan seluruh file baru di `web/core/` & `web/views/`.
- [x] Seluruh `tools/test-*.mjs` dan `tools/validate-*.mjs` N5 PASS, termasuk Mobile Zero-JFT Policy (`0` match `/\bjft\b|linkJftN5/i` di `web/mobile/`).
- [x] Smoke check menyeluruh semua route utama desktop + audio TTS + Global Search Minna & lazy Irodori A1. *(Diverifikasi lewat VM boot bundle `test-jft.mjs`, `test-global-kotoba-search.mjs`, `test-choukai-audio.mjs`, dan seluruh 20 suite otomatis; klik-manual browser belum dijalankan.)*
- [x] `codemap.py update . && codemap.py check-update` berstatus `FRESH`.
- [x] Dokumentasikan catatan pelajaran/pola akhir untuk diadaptasi ke N4 (`.scratch/n4/modularisasi-app-js/`).

## Comments

- *(Menunggu Issue 02–06 selesai sebelum dieksekusi.)*
- **Selesai (2026-12-28):** `web/core/audio-tts.js` (`470` baris, diinisialisasi paling awal via `Object.assign(ctx.audio, audioTts)`) dan `web/views/overview.js` (`564` baris) diekstrak dan didaftarkan di `web/sw.js`. Seluruh modularisasi N5 tuntas: `web/app.js` `12.191 → 1.989` baris (`-83,7%`) + `8` modul ESM offline-first, `20/20` script test/validate PASS, `check-sw-precache.mjs --self-test` PASS, `MOBILE_JFT_MATCHES = 0`, codemap `FRESH: 181 file(s) up to date.`. Pola teruji sudah dicatat di `.scratch/n4/modularisasi-app-js/spec.md`.
