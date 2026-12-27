# 02 — Fase 1: Ekstrak `web/views/kana-kanji.js`

**Status:** `done`  
**Spec:** [../spec.md](../spec.md)  
**Blocked by:** 01  
**Labels:** `ready-for-agent`, `n5`, `refactor`

---

## Tujuan

Mengekstrak domain **Kana & Kanji** (~2.120 baris, blok terbesar dan paling mandiri di `web/app.js`) ke modul `01-minna-no-nihongo-n5/web/views/kana-kanji.js` dengan pola `createKanaKanjiView(ctx)`.

## Lingkup Pekerjaan

- Buat `01-minna-no-nihongo-n5/web/views/kana-kanji.js` yang mengekspor `createKanaKanjiView(ctx)`.
- Pindahkan blok Kana & Kanji dari `web/app.js` (snapshot baseline `L4191–L6310`):
  - `KanaTown`
  - `KanaWriter`
  - `KanaReading`
  - `KanjiKotoba` (per bab, filter `core`, dan kuis kanji)
- Ganti akses closure ke variabel global `app.js` dengan properti dari `ctx` (`ctx.state`, `ctx.data`, `ctx.storage`, `ctx.audio`, `ctx.nav`, `ctx.ui`).
- Sambungkan kembali pemanggilan di `web/app.js` melalui instance `kanaKanjiView = createKanaKanjiView(ctx)`.
- Daftarkan `./views/kana-kanji.js` di `PRECACHE_URLS` pada `web/sw.js` dan bump versi cache bila sesuai konvensi.

## Detail Teknis & File Terkait

- `01-minna-no-nihongo-n5/web/views/kana-kanji.js` *(baru, target ~2.100 baris)*
- `01-minna-no-nihongo-n5/web/app.js` (berkurang ~2.100 baris)
- `01-minna-no-nihongo-n5/web/sw.js`
- Verifikasi ulang batas baris lewat `codemap.py outline` sebelum memotong.

**Batasan ketat:**
- Nol perubahan perilaku pada animasi/canvas KanaWriter, filter `core` Kanji, mekanisme pengulangan salah di Kuis Kana/Kanji, maupun audio TTS.
- 0 circular import (`kana-kanji.js` tidak boleh meng-import `app.js`).

## Kriteria Selesai

- [x] `web/views/kana-kanji.js` mengekspor `createKanaKanjiView(ctx)` tanpa import balik ke `app.js`.
- [x] `web/app.js` tidak lagi berisi duplikasi implementasi Kana/Kanji dan berkurang ~2.000+ baris. *(`12.191 → 10.128` baris, `-2.063` baris; `web/views/kana-kanji.js` `2.175` baris.)*
- [x] `./views/kana-kanji.js` terdaftar di `web/sw.js` `PRECACHE_URLS` dan `node tools/check-sw-precache.mjs` PASS.
- [x] `node --check` PASS pada `web/app.js` dan `web/views/kana-kanji.js`.
- [x] Seluruh `tools/test-*.mjs` (termasuk `test-kana-kanji-quiz.mjs` & `test-critical-fixes.mjs`) dan `tools/validate-*.mjs` PASS.
- [x] Smoke check UI: Kana Town, Kana Writer, Kana Reading, dan Kanji Kotoba (per-bab & core) berjalan tanpa error console. *(Diverifikasi lewat VM boot bundle `test-jft.mjs`, `test-kana-kanji-quiz.mjs`, `validate-kana-town.mjs`, & `validate-kanji-deck.mjs`; klik-manual browser belum dijalankan.)*
- [x] `codemap.py update . && codemap.py check-update` berstatus `FRESH`.

## Comments

- *(Menunggu Issue 01 selesai sebelum dieksekusi.)*
- **Selesai (2026-12-28):** Blok Kana & Kanji (`2.120` baris) diekstrak ke `web/views/kana-kanji.js` (`2.175` baris, `export function createKanaKanjiView(ctx)`, 0 circular import) dan didaftarkan di `web/sw.js` `PRECACHE_URLS`. `web/app.js` menyusut dari `12.191 → 10.128` baris (`-2.063` baris). Seluruh 20 test/validate N5 PASS, `check-sw-precache.mjs --self-test` PASS, `0` duplikasi fungsi Kana/Kanji di `web/app.js`, codemap `FRESH: 174 file(s) up to date.`.
