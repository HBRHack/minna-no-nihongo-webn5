# Issue 01: Shell Mandiri `/irodori/`, Peta 9 Topik × 18 Bab (79 Can-do), & Pintu Masuk N5

Status: done  
Spec: [../spec.md](../spec.md)

## Tujuan

Membangun fondasi shell responsif **`01-minna-no-nihongo-n5/web/irodori/`** yang terisolasi total dari `web/app.js` dan `web/mobile/mobile.js`, memuat metadata lengkap **9 topik · 18 bab · 79 Can-do**, penyimpanan progres lokal mandiri, audio TTS `ja-JP`, serta menambahkan **1 kartu/tombol pilihan `🎨 Irodori A1`** di Peta Bab Desktop & Mobile.

## Lingkup Pekerjaan

1. **Buat `01-minna-no-nihongo-n5/web/irodori/index.html`:**
   - Entry HTML mandiri (responsif Desktop + Mobile), mendukung tema gelap/terang (`mnn_theme_mode_v1`) tanpa mengotori state Minna N5.
   - Memuat `../shared-core.js` (reuse utilitas furigana, escape HTML, & audio guard `ja-JP`), `./data/irodori-meta.js`, data gelombang (`bab-01-06.js`, `bab-07-12.js`, `bab-13-18.js` bila tersedia — tahan error jika gelombang belum terisi), dan `./irodori.js`.
   - Tombol jelas **`← Kembali ke Peta Bab N5`** menuju `../#/`.
2. **Buat `01-minna-no-nihongo-n5/web/irodori/data/irodori-meta.js`:**
   - Ekspor `window.MNN_IRODORI_A1_META` berisi:
     - `topics` (9 topik dengan ID, nomor, judul JP ber-furigana `漢字[かな]`, judul ID, ikon, daftar `babIds`).
     - `lessons` (18 bab dengan nomor `1..18`, `topicId`, `titleJp`, `titleRomaji`, `titleId`, `wave`, dan daftar `candos`).
     - `candos` (79 entri unik `"01"`..`"79"` dengan `no`, `lesson`, `titleJp`, `descId`).
3. **Buat `01-minna-no-nihongo-n5/web/irodori/irodori.css` & `irodori.js`:**
   - Tampilan **Peta 9 Topik × 18 Bab** dengan progress bar total **`X / 79 Can-do`** dan filter gelombang (`Semua`, `Bab 1–6`, `Bab 7–12`, `Bab 13–18`).
   - Tampilan **Detail Bab** (placeholder rapi bila file data gelombang belum terisi; siap merender tab: `Can-do`, `Dialog & Frasa`, `Real-World Cards`, `文法ノート`, `生活 TIPS`, `Kanji 3 Font`, `Kuis`).
   - Toggle **Romaji ON/OFF**, **Tema Gelap/Terang**, dan tombol **Audio TTS `ja-JP`** memakai `shared-core.js`.
   - Storage lokal terisolasi **`mnn_irodori_a1_v1`** (dengan fallback aman bila `localStorage` penuh/error).
4. **Pintu Masuk Minimal di N5 (Sentuhan Kecil):**
   - **Desktop (`web/app.js`):** tambahkan 1 kartu/tombol pilihan **`🎨 Irodori A1 · Hidup di Jepang (18 Bab · 79 Can-do)`** pada tampilan Peta Bab (`href="./irodori/"`, warna aksen berbeda dari Minna & JFT).
   - **Mobile (`web/mobile/index.html`):** tambahkan 1 tautan pada header/quick-strip menuju `../irodori/` (tetap patuh **Mobile Zero-JFT Policy**: 0 match `/\bjft\b|linkJftN5/i` di `web/mobile/`).
5. **Registrasi Offline PWA (`web/sw.js`):**
   - Daftarkan aset `./irodori/*` ke `PRECACHE_URLS` dan tambahkan routing `isIrodoriPage` di fetch handler (tanpa merusak routing `/` · `/mobile/` · `/jft/`).

## Kriteria Selesai

- [x] `/irodori/` terbuka bersih di Desktop & Mobile tanpa console error dan dapat kembali ke `../#/`.
- [x] `irodori-meta.js` memuat tepat **9 topik, 18 bab, dan 79 Can-do unik (`01`–`79`)** dengan 0 bare Kanji.
- [x] Centang Can-do tersimpan di `mnn_irodori_a1_v1` dan tidak menyentuh `mnn_profiles_v3`.
- [x] Pintu masuk `Irodori A1` muncul di Peta Bab Desktop & Quick Strip Mobile tanpa menambah logika besar di `app.js`/`mobile.js`.
- [x] `node --check` lulus, guard Mobile Zero-JFT lulus, dan seluruh 17 skrip existing N5 tetap hijau.

## Comments
- **Selesai (2026-12-22):** Shell mandiri `web/irodori/` (`index.html`, `irodori.css`, `irodori.js`, `data/irodori-meta.js` + 3 stub gelombang), pintu masuk Desktop (`#linkIrodoriN5` di sidebar & `#cardOverviewIrodori` di Peta Bab) & Mobile (`#linkMobIrodori` di Quick Strip), serta registrasi `sw.js` + bump `CACHE_VERSION`/`ASSET_VERSION` ke `20261222-v69` telah selesai dan lulus verifikasi (0 bare Kanji, 0 match JFT di `web/mobile/`, `17/17` skrip N5 PASS).
