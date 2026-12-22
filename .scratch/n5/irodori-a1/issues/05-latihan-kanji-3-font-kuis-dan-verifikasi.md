# Issue 05: Latihan Kanji 3 Font + Ketik, Kuis Skenario Real-World, & Validator Otomatis

Status: done  
Blocked by: 01, 02, 03, 04  
Spec: [../spec.md](../spec.md)

## Tujuan

Menyempurnakan ciri khas utama metode *Irodori* di `/irodori/` (**membaca Kanji dalam 3 gaya font + mengetik Kana→Kanji**), mengaktifkan **Kuis Skenario Real-World** per bab & per topik, serta menambahkan validator & tes otomatis sebelum N5 diperbarui.

## Lingkup Pekerjaan

1. **Kanji 3 Font (`Gothic` / `Mincho` / `Rounded`) + Mode Latihan Ketik (`web/irodori/irodori.js` & `irodori.css`):**
   - Toggle font pada kartu Kanji tiap bab dan tampilan agregat **Kanji Irodori A1** (mencakup semua `kanjiWords[]` dari Bab 1–18):
     - `Gothic` (sans-serif, standar rambu modern & layar HP)
     - `Mincho` (serif, standar koran/buku/menu tradisional)
     - `Rounded / Tegaki-feel` (gaya membulat/ramah, papan toko/stiker)
     - Mode **Acak Font** saat latihan!
   - Mode **Latihan Ketik (Input Bacaan Kana/Romaji)** untuk memastikan peserta tidak hanya mengenali secara pasif, lengkap dengan umpan balik benar/salah + audio.
   - Simpan preferensi font di `mnn_irodori_a1_v1.kanjiFont`.
2. **Kuis Skenario Real-World (Per Bab, Per Gelombang, & Acak Semua):**
   - Menggunakan `quiz[]` dari Bab 1–18 (total ~72–90 soal skenario).
   - Opsi ABCD ber-furigana + romaji (mengikuti toggle romaji), tombol audio `🔊`, pembahasan lengkap (`explain` ber-furigana + romaji), dan simpan skor terbaik ke `mnn_irodori_a1_v1.quizScores`.
3. **Validator & Test Otomatis (`01-minna-no-nihongo-n5/tools/validate-irodori-a1.mjs`):**
   - Cek struktur `irodori-meta.js`: tepat **9 topik**, **18 bab**, **79 Can-do unik (`01`–`79`)**.
   - Cek gabungan `bab-01-06.js`, `bab-07-12.js`, `bab-13-18.js`: semua 18 bab terisi lengkap (`dialogs`, `phrases`, `grammarNotes`, `realWorldCards`, `lifeTips`, `kanjiWords`, `quiz` valid `0 <= answer < options.length`).
   - Cek **0 bare Kanji** pada seluruh field teks Jepang.
   - Cek `audio` hanya kana/tanda baca (tidak ada bracket markup `[...]`).
   - Cek isolasi: `irodori.js` memakai key `mnn_irodori_a1_v1` dan tidak menyentuh `mnn_profiles_v3`; `web/mobile/` tetap **0 match** `/\bjft\b|linkJftN5/i`.
   - Cek `sw.js` mencache seluruh aset `./irodori/*` dengan `CACHE_VERSION` sinkron.
4. **Verifikasi Akhir & Codemap N5:**
   - Jalankan `node --check` seluruh file baru + `validate-irodori-a1.mjs` + seluruh 17 skrip existing N5 (`18/18` PASS).
   - Jalankan `codemap.py update . && codemap.py check-update` di `01-minna-no-nihongo-n5/` hingga `FRESH`.

## Kriteria Selesai

- [x] Latihan Ketik & Listening Kana (`#/drill`) + hint opsional (`Huruf Pertama` / `Petunjuk Romaji`) + skor terbaik `store.drillBest` di `mnn_irodori_a1_v1` berjalan mulus (menggantikan Kanji 3 Font sesuai keputusan arah Kana Murni).
- [x] Kuis Skenario Real-World Gabungan (`#/quiz-hub`) berjalan untuk `wave-1`, `wave-2`, `wave-3`, `all-10`, dan `all-20` dengan audio, romaji (`R: ON/OFF`), pembahasan langsung, dan penyimpanan skor terbaik di `mnn_irodori_a1_v1.quizScores`.
- [x] `tools/validate-irodori-a1.mjs` lulus exit code `0`.
- [x] Seluruh `test-*.mjs` & `validate-*.mjs` N5 (`18/18`) lulus dan codemap N5 berstatus `FRESH`.

## Catatan Perubahan Arah (2026-12-22 — Kana Murni + Pengecualian Papan/Makanan)

Atas keputusan user, Irodori A1 memakai **Mode Percakapan Kana Murni (0 Kanji)** dengan **pengecualian khusus `keepKanji: true`** pada `realWorldCards` berupa papan kedai, rambu nyata, dan nama makanan (wajib ber-furigana ketat `漢字[かな]`). Saat mengerjakan Issue 05 nanti, fokuskan pada:
- **Latihan Ketik/Listening Kana** (menggantikan Kanji 3 Font).
- **Kuis Skenario Real-World** (per bab, per gelombang, dan acak semua).
- **Validator `tools/validate-irodori-a1.mjs`** dengan aturan: **0 Kanji** di seluruh field percakapan/UI/metadata, dan **0 bare Kanji** (wajib `漢字[かな]`) di kartu bertanda `keepKanji: true`.

## Comments

- **2026-12-22 — Selesai (Mode Kana Murni + Scoped Signboard Kanji `keepKanji: true`):**
  - Menambahkan tombol aksi cepat (`🎧 Latihan Ketik Kana` → `#/drill`, `🎯 Kuis Skenario Gabungan` → `#/quiz-hub`) di hero Peta 9 Topik pada [irodori.js](file:///home/banghbr/Documents/Belajar/belajar%20jepang/01-minna-no-nihongo-n5/web/irodori/irodori.js) & [irodori.css](file:///home/banghbr/Documents/Belajar/belajar%20jepang/01-minna-no-nihongo-n5/web/irodori/irodori.css).
  - Mengimplementasikan `#/drill` (filter gelombang, ukuran sesi `10`/`20`/`Semua`, audio, hint huruf awal & romaji opsional, normalisasi Kana/Romaji/NFKC/tanda baca memakai `MNN_SHARED.romajiToKana` & `MNN_SHARED.normalizeKanaCompare` + fallback lokal, penyimpanan `store.drillBest[scopeKey]` di `mnn_irodori_a1_v1`).
  - Mengimplementasikan `#/quiz-hub` (mode `wave-1`, `wave-2`, `wave-3`, `all-10`, `all-20`; opsi ABCD ber-romaji mengikuti `R: ON/OFF`; audio skenario; pembahasan langsung; penyimpanan `store.quizScores[modeKey]` di `mnn_irodori_a1_v1`).
  - Membuat [validate-irodori-a1.mjs](file:///home/banghbr/Documents/Belajar/belajar%20jepang/01-minna-no-nihongo-n5/tools/validate-irodori-a1.mjs) dan memverifikasi: 9 topik, 18/18 bab, 79 Can-do, 53 dialog (205 baris), 149 frasa kunci, 46 `ぶんぽうノート`, 26 kartu situasi nyata (16 `keepKanji: true`), 58 `せいかつ TIPS`, 79 kuis skenario, 0 Kanji bocor, 0 bare Kanji, 0 `kanjiWords`, isolasi storage/mobile & precache `sw.js` sinkron dengan `shared-core.js` (`20261222-v69`).
  - Verifikasi lulus: `node --check` seluruh file Irodori & validator, uji fungsional DOM & checker (`13/13 × 2 mode`), serta `18/18` skrip `test-*.mjs` & `validate-*.mjs` N5 (`0 FAIL`).
  - Codemap N5 diperbarui ke status `FRESH`.
