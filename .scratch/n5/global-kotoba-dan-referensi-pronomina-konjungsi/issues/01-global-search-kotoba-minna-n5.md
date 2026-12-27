# Issue 01: Global Search Kotoba Minna N5 (`Bab 1–25`) dengan Filter `JP → ID` / `ID → JP`

Status: done  
Spec: [../spec.md](../spec.md)

## Tujuan

Menambahkan **Global Search Kotoba Minna N5 (Bab 1–25)** yang dapat diakses langsung dari **Peta Bab** maupun dari **tab/skill Kotoba** pada Desktop dan Mobile, lengkap dengan filter arah pencarian **`Semua` / `JP → ID` / `ID → JP`**, kartu hasil inline dengan tombol Audio `🔊`, dan lompat cepat ke Bab terkait.

## Lingkup Pekerjaan

1. **Pure Helper Pencarian di `01-minna-no-nihongo-n5/web/shared-core.js`:**
   - Tambahkan helper pencarian kotoba lintas bab (mis. `searchGlobalKotoba(items, query, opts)`).
   - Parameter `opts`:
     - `dir`: `"all" | "jp-id" | "id-jp"` (default `"all"`).
     - `limit`: batas tampilan awal (mis. `20`) dengan metadata `total` agar UI dapat menampilkan tombol `"Tampilkan semua"`.
   - Normalisasi query: lowercase, trim, dukung pencocokan Kanji tanpa furigana, Hiragana/Katakana (samakan Katakana↔Hiragana bila memungkinkan), dan Romaji untuk arah `jp-id`/`all`; arti Bahasa Indonesia untuk arah `id-jp`/`all`.
   - Ranking hasil sederhana: **prefix match** di atas **substring match**, lalu urut nomor Bab naik.
2. **Integrasi Peta Bab (Desktop & Mobile) + Toggle Sumber `Minna` / `Irodori A1`:**
   - **Desktop (`web/app.js`, sekitar `renderOverview` L1800):** tambahkan kotak Global Search Kotoba + **toggle sumber (`📘 Minna` default ON · `🎨 + Irodori A1` opsional)** + 3 chip arah (`Semua`, `JP → ID`, `ID → JP`).
   - **Mobile (`web/mobile/mobile.js`, halaman Peta Bab):** tambahkan komponen serupa yang ramah layar HP.
   - **Lazy-load data Irodori A1:** file data `./irodori/data/bab-01-06.js`, `bab-07-12.js`, `bab-13-18.js` (atau `../irodori/data/...` di Mobile) **hanya dimuat sekali saat user mengaktifkan toggle `🎨 + Irodori A1`** (0 beban tambahan saat halaman Minna dibuka normal; fallback ramah bila gagal load offline).
   - User dapat memfilter: **Minna saja**, **Irodori A1 saja**, atau **Minna + Irodori A1** (dikelompokkan terpisah per sumber agar tidak tercampur acak dan tidak bingung jika ada kata sama).
   - Kartu hasil inline di bawah kotak cari memuat:
     - Jepang dengan Furigana (Minna) atau Kana Murni (Irodori A1), sesuai preferensi baca aktif.
     - Romaji & Arti Indonesia.
     - **Badge Sumber & Nomor Bab eksplisit:** **`📘 Minna · Bab X`** (`Bab 1–25`) atau **`🎨 Irodori A1 · Bab XX`** (`Bab 01–18`).
     - Tombol **Audio `🔊`** (TTS `ja-JP` dengan `stopSpeech()` sebelum memutar baru).
     - Tombol aksi sesuai sumber: **"Buka di Kotoba Bab X"** (untuk Minna: pindah ke tab Kotoba Bab tersebut & highlight/scroll ke kata target) atau **"Buka Irodori Bab X"** (`./irodori/#/bab/X` di Desktop / `../irodori/#/bab/X` di Mobile).
   - Kosongkan/tutup dropdown hasil dengan tombol clear (`×`) tanpa mereset filter bab.
3. **Integrasi Tab/Skill Kotoba Existing (Desktop & Mobile):**
   - **Desktop (`web/app.js`, sekitar `#inpKotobaSearch` L6892)** dan **Mobile (`web/mobile/mobile.js`, sekitar `#mKotobaSearch` L1936/L1981):**
     - Tambah toggle **"🌐 Cari Semua Bab"** di sebelah kotak cari.
     - Tambah chip filter arah **`Semua` / `JP → ID` / `ID → JP`**.
     - Bila mode semua bab sedang **OFF** dan hasil di Bab aktif = `0` untuk query tidak kosong, tampilkan **banner auto-saran lintas Bab** (mis. *"Tidak ditemukan di Bab X. Ditemukan Y kata di Bab lain — [Cari di Semua Bab]"*).
     - Pertahankan posisi kursor/fokus input saat rerender (mengikuti pola Mobile existing).
4. **Unit Test Baru:**
   - Buat `01-minna-no-nihongo-n5/tools/test-global-kotoba-search.mjs` yang menguji:
     - Mode `all` menemukan Kanji, Hiragana, Katakana, Romaji, dan arti ID.
     - Mode `jp-id` hanya cocok ke JP/Romaji (tidak cocok jika query hanya ada di arti ID).
     - Mode `id-jp` hanya cocok ke arti ID (tidak cocok jika query hanya ada di Kana/Romaji).
     - Ranking prefix > substring dan edge case query kosong / spasi.

## Detail Teknis & File Terkait

- `01-minna-no-nihongo-n5/web/shared-core.js` — pure helper `searchGlobalKotoba`.
- `01-minna-no-nihongo-n5/web/app.js` — `renderOverview` (L1800), `renderKotobaView` (L6771), `#inpKotobaSearch` (L6892), event handler pencarian (L7642).
- `01-minna-no-nihongo-n5/web/mobile/mobile.js` — Peta Bab, `renderKotobaTab` (L1877), `#mKotobaSearch` (L1936/L1981).
- `01-minna-no-nihongo-n5/web/styles.css` & `web/mobile/mobile.css` — styling kartu hasil inline & chip arah (mendukung light/dark mode).
- `01-minna-no-nihongo-n5/tools/test-global-kotoba-search.mjs` — unit test baru.
- **Isolasi ketat:** jangan memuat data Irodori A1 saat boot halaman Minna (wajib lazy-load saat toggle `🎨 + Irodori A1` diaktifkan), dan jangan pernah mencampur data N4/N3/N2.
- **Jaga** Mobile Zero-JFT Policy (0 match `/\bjft\b|linkJftN5/i` di `web/mobile/`).

## Kriteria Selesai

- [x] Helper `searchGlobalKotoba` tersedia di `web/shared-core.js` dengan dukungan `dir: "all" | "jp-id" | "id-jp"`.
- [x] Peta Bab Desktop & Mobile memiliki kotak Global Search Kotoba dengan **toggle sumber (`📘 Minna` / `🎨 + Irodori A1` lazy-load)**, chip arah `Semua / JP → ID / ID → JP`, dan kartu hasil inline ber-badge eksplisit (`📘 Minna · Bab X` / `🎨 Irodori A1 · Bab XX`) + Audio `🔊` + tombol buka Bab sesuai sumber.
- [x] Tab Kotoba Desktop & Mobile memiliki toggle **"🌐 Cari Semua Bab"**, chip arah `Semua / JP → ID / ID → JP`, dan auto-saran lintas Bab saat hasil di Bab aktif = 0.
- [x] Fokus input tidak hilang saat mengetik dan tombol audio memanggil `stopSpeech()` sebelum play.
- [x] `tools/test-global-kotoba-search.mjs` lulus, seluruh test N5 existing tetap hijau, dan 0 kemunculan `jft` di `web/mobile/`.

## Comments
- **Selesai (2026-12-27):** Helper `sanitizeKotobaSearchDir` & `searchGlobalKotoba` ditambahkan di `web/shared-core.js` (anti-bocor `item.id` internal, Katakana↔Hiragana, ranking exact > prefix > substring). Peta Bab Desktop (`web/app.js`) dan panel Global Search Mobile (`web/mobile/index.html`, `mobile.js`) sudah mendukung toggle sumber `📘 Minna (1–25)` / `🎨 + Irodori A1 (01–18)` (lazy-load `irodori-vocab.js`), filter `Semua / JP → ID / ID → JP`, badge sumber+bab, audio TTS, dan lompat+sorot ke kata target. Tab Kotoba PC & Mobile sudah mendukung toggle `🌐 Cari Semua Bab`, filter arah, dan auto-saran lintas bab. Diverifikasi dengan `tools/test-global-kotoba-search.mjs` (9/9 PASS), seluruh suite N5 (21/21 skrip PASS), dan 0 referensi JFT di `web/mobile/`.
