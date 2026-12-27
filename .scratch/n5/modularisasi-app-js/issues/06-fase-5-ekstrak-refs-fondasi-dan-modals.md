# 06 — Fase 5: Ekstrak `refs-fondasi-stats.js` & `modals.js`

**Status:** `done`  
**Spec:** [../spec.md](../spec.md)  
**Blocked by:** 01  
**Labels:** `ready-for-agent`, `n5`, `refactor`

---

## Tujuan

Mengekstrak dua modul sekunder yang saling terpisah dari `web/app.js`:

1. `web/views/refs-fondasi-stats.js` (~1.194 baris): Referensi (termasuk `pronomina_kosoado` & `konjungsi_n5`), Fondasi, Kaiwa Kasual/Formal, Mensetsu, dan Stats.
2. `web/views/modals.js` (~659 baris): `MasterCheat`, `Profile/Backup` (ekspor/impor/reset progres), dan modal util terkait.

## Lingkup Pekerjaan

- Buat `01-minna-no-nihongo-n5/web/views/refs-fondasi-stats.js` mengekspor `createRefsFondasiStatsView(ctx)`:
  - Blok Referensi & `REF_GROUPS` (snapshot baseline `L8148–L8511`).
  - Blok Kaiwa Kasual, Fondasi, Mensetsu, dan Stats (snapshot baseline `L10978–L11807`).
- Buat `01-minna-no-nihongo-n5/web/views/modals.js` mengekspor `createModalsView(ctx)`:
  - Blok `MasterCheat` & `Profile/Backup` (snapshot baseline `L10319–L10977`).
- Wiring di `web/app.js` lewat `ctx` (0 import balik ke `app.js`, 0 import silang antar view).
- Daftarkan `./views/refs-fondasi-stats.js` dan `./views/modals.js` di `PRECACHE_URLS` pada `web/sw.js`.

## Detail Teknis & File Terkait

- `01-minna-no-nihongo-n5/web/views/refs-fondasi-stats.js` *(baru, target ~1.200 baris)*
- `01-minna-no-nihongo-n5/web/views/modals.js` *(baru, target ~660 baris)*
- `01-minna-no-nihongo-n5/web/app.js` (berkurang ~1.850 baris)
- `01-minna-no-nihongo-n5/web/sw.js`

**Batasan ketat:**
- Jaga agar seluruh 23 topik Referensi (termasuk grup `waktu_angka` berisi `pronomina_kosoado` & `konjungsi_n5`) tampil lengkap tanpa bare Kanji atau kehilangan kuis MCQ.
- Jaga keamanan backup/restore JSON dan konfirmasi reset progres di modal Profile.

## Kriteria Selesai

- [x] `web/views/refs-fondasi-stats.js` dan `web/views/modals.js` masing-masing mengekspor factory `create*View(ctx)` tanpa circular import.
- [x] `web/app.js` berkurang ~1.850 baris. *(`1.263` baris di `refs-fondasi-stats.js` + `729` baris di `modals.js`; `web/app.js` kini `2.900` baris dari `12.191` baseline, `-76%`!)*
- [x] Kedua file terdaftar di `web/sw.js` `PRECACHE_URLS` dan `node tools/check-sw-precache.mjs` PASS.
- [x] `node --check` PASS pada `web/app.js`, `web/views/refs-fondasi-stats.js`, dan `web/views/modals.js`.
- [x] Seluruh `tools/test-*.mjs` (termasuk `test-kana-kanji-quiz.mjs` 23 topik / 230 soal) dan `tools/validate-*.mjs` (`validate-mensetsu.mjs`, `validate-kaiwa.mjs`) PASS.
- [x] Smoke check UI: Referensi (filter kategori & kuis), Fondasi, Kaiwa Kasual, Mensetsu, Stats, MasterCheat, dan Profile/Backup berjalan normal. *(Diverifikasi lewat VM boot bundle `test-jft.mjs`, `test-kana-kanji-quiz.mjs`, & validator; klik-manual browser belum dijalankan.)*
- [x] `codemap.py update . && codemap.py check-update` berstatus `FRESH`.

## Comments

- *(Menunggu Issue 01 selesai sebelum dieksekusi.)*
- **Selesai (2026-12-28):** Blok Referensi + Kaiwa Kasual + Fondasi + Mensetsu 33 + Stats diekstrak ke `web/views/refs-fondasi-stats.js` (`1.263` baris), dan blok Rumus Cepat + Profil/Backup/Audio diekstrak ke `web/views/modals.js` (`729` baris), keduanya terdaftar di `web/sw.js`. `web/app.js` turun ke `2.900` baris. Seluruh 20 test/validate N5 PASS, `check-sw-precache.mjs --self-test` PASS (`6` modul tersinkron), codemap `FRESH: 179 file(s) up to date.`.
