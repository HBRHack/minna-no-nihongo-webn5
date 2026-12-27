# Issue 02: Global Search Kotoba Irodori A1 (`Bab 1–18`) dengan Filter `JP → ID` / `ID → JP`

Status: done  
Spec: [../spec.md](../spec.md)

## Tujuan

Menambahkan **Global Search Kotoba Irodori A1 (Bab 1–18)** langsung di dalam shell mandiri `/irodori/` (Peta 9 Topik `#/` dan upgrade `#/flashcards`) dengan filter arah **`Semua` / `JP → ID` / `ID → JP`**, sehingga pembelajar bisa mencari seluruh kosakata & ungkapan Irodori A1 tanpa mencampurnya dengan Minna N5.

## Lingkup Pekerjaan

1. **Global Search Kotoba di Peta 9 Topik (`#/`):**
   - Pada `renderMapView` (`01-minna-no-nihongo-n5/web/irodori/irodori.js`), tambahkan panel **Global Search Kotoba Irodori (Bab 1–18)** beserta 3 chip arah: **`Semua`**, **`JP → ID`**, **`ID → JP`**.
   - Indeks pencarian mencakup seluruh `vocab` (kata & ungkapan, 624 entri) dan `phrases` dialog dari ketiga gelombang (`bab-01-06.js`, `bab-07-12.js`, `bab-13-18.js`).
   - Pastikan pencarian teks di Peta 9 Topik existing (`lessonMatchesSearch` L1057) tidak terganggu/rusak.
2. **Kartu Hasil Inline Irodori A1:**
   - Tampilkan kartu hasil inline tepat di bawah search bar:
     - Teks Jepang (**Kana murni**, sesuai kebijakan Irodori A1 — gunakan `keepKanji` hanya bila kartu memang berasal dari rambu/menu bertanda `keepKanji`).
     - Romaji & Arti Bahasa Indonesia.
     - Badge **`Bab XX`** dan jenis (**`Kata`** / **`Ungkapan`** / **`Frasa`**).
     - Tombol **Audio `🔊`** memakai TTS `ja-JP` existing + `stopSpeech()` sebelum memutar audio baru.
     - Tombol aksi **"Buka Bab X"** (`#/bab/<n>`) dan **"Latih di Flashcard"** (`#/flashcards` terfilter bab/kata).
   - Batasi tampilan awal (mis. 20 hasil) dengan tombol `"Tampilkan semua"` bila hasil lebih banyak.
3. **Upgrade Filter Arah di `#/flashcards`:**
   - Perbarui `filterFlashcardsBySearch(items, query, dir)` (`web/irodori/irodori.js:2426`) agar menerima parameter opsional `dir: "all" | "jp-id" | "id-jp"` (default `"all"`, tetap backward-compatible).
   - Tambahkan 3 chip arah **`Semua` / `JP → ID` / `ID → JP`** di sebelah kotak cari Flashcards.
4. **Pengujian & Validasi:**
   - Tambahkan pemeriksaan unit di `01-minna-no-nihongo-n5/tools/validate-irodori-a1.mjs` atau `tools/test-critical-fixes.mjs` untuk memverifikasi:
     - Filter arah `all` / `jp-id` / `id-jp` bekerja akurat pada `vocab` dan `phrases`.
     - Seluruh hasil memakai data Irodori A1 (0 kebocoran Minna N5).
     - Tidak ada sink HTML mentah (selalu gunakan `esc()`).

## Detail Teknis & File Terkait

- `01-minna-no-nihongo-n5/web/irodori/irodori.js` — `renderMapView` (L1079+), `lessonMatchesSearch` (L1057), `filterFlashcardsBySearch` (L2426).
- `01-minna-no-nihongo-n5/web/irodori/irodori.css` — styling kotak Global Search Kotoba, chip arah, dan kartu hasil inline selaras `data-theme`.
- `01-minna-no-nihongo-n5/tools/validate-irodori-a1.mjs` / `tools/test-critical-fixes.mjs` — test regresi arah pencarian.
- Tetap patuhi kebijakan **Kana Murni** Irodori A1 dan **0 raw HTML sink**.

## Kriteria Selesai

- [x] Peta 9 Topik (`#/`) memiliki Global Search Kotoba Irodori A1 (Bab 1–18) dengan filter arah `Semua / JP → ID / ID → JP`.
- [x] Kartu hasil inline menampilkan Kana, Romaji, Arti ID, Badge Bab & jenis, Audio `🔊`, tombol **"Buka Bab X"**, dan **"Latih di Flashcard"**.
- [x] `filterFlashcardsBySearch` mendukung filter arah `all` / `jp-id` / `id-jp` dan UI `#/flashcards` menampilkan chip pemilih arah.
- [x] Seluruh rendering memakai `esc()` (aman XSS) dan audio memanggil `stopSpeech()`.
- [x] Validasi Irodori A1 dan seluruh test N5 tetap lulus.

## Comments
- **Selesai (2026-12-27):** Panel Global Search Kotoba & Ungkapan Irodori A1 ditambahkan di `renderMapView()` (`#/`) dengan update hasil in-place, filter `Semua / JP → ID / ID → JP`, audio TTS (`stopSpeech()` + `speakJp()`), badge `🎨 Irodori A1 · Bab XX`, tombol `Buka Bab X`, dan `Flashcard`. `filterFlashcardsBySearch(items, query, dir)` di-upgrade memakai `MNN_SHARED.searchGlobalKotoba` (+ fallback internal) beserta chip arah di view `grid` & `table` `#/flashcards`. Diverifikasi dengan `validate-irodori-a1.mjs` dan `test-global-kotoba-search.mjs` (semua PASS).
