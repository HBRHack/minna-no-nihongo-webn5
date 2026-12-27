# 01 — Upgrade Engine UI: Uji Can-Do 5 Soal (4/5), Kuis Bab 10/20 & Kuis Akhir Opsional

**Status:** `done`  
**Spec:** [../spec.md](../spec.md)  
**Labels:** `ready-for-agent`, `n5`, `irodori`, `ui`

---

## Tujuan

Membangun seluruh mesin logika dan antarmuka baru Irodori A1 N5 agar siap menampung bank 5 soal Uji Can-Do dan bank 20 soal Kuis Bab tanpa menunggu seluruh gelombang data selesai.

## Lingkup Pekerjaan

### 1. Mesin Uji Can-Do (`renderCandoTestView`, `handleCandoAnswer`, `finalizeCandoTestPass`)
- Hilangkan stop paksa saat user salah 1 soal: sesi **lanjut sampai soal terakhir** (berfungsi dinamis untuk 2 soal existing maupun 5 soal setelah Tiket 02–04).
- Di akhir sesi, tampilkan ringkasan skor, badge status, dan daftar review soal salah (beserta jawaban benar, audio, dan `explain`).
- Terapkan aturan kelulusan dinamis (kompatibel mundur dengan rekaman `score: "2/2"`):
  - **Lulus Teruji (`verified`):** persentase `>= 80%` (mis. `4/5` atau `5/5`; untuk bank 2 soal lama tetap `2/2`).
  - **Badge / Tanda Khusus Sempurna:** `100%` (`5/5`), tampil berbeda dari lulus `4/5`.
  - **Belum lulus (`< 80%`):** catat `test_fail` di `candoTestLog` dengan skor aktual + tombol **Coba Ulang**.
- Pastikan evaluasi `evaluateCandoAchievements` dan tampilan kartu Can-Do tetap membaca data store lama secara aman (tidak menghapus status `verified` lama).

### 2. Mesin Kuis Per Bab (`#/bab/X/quiz`)
- Ubah default panjang sesi dari mengambil seluruh soal menjadi **10 soal paling jarang dilihat (`0/N`)** lewat `orderLeastSeen` (di-clamp ke jumlah bank bab saat ini selama Tiket 05–07 belum selesai).
- Tambah pemilih jumlah sesi: **`10 soal` (default)** / **`20 soal`**.
- Pastikan layar hasil akhir menampilkan **semua opsi A/B/C/D** (penanda pilihanmu vs jawaban benar) + tombol audio + `explain`.

### 3. Kuis Kustom / Ujian Akhir Irodori (`#/quiz-hub`)
- Pertahankan **6 preset cepat** existing (`wave-1`, `wave-2`, `wave-3`, `all-10`, `all-20`, `wrong`).
- Tambah tab/panel **"⚙️ Kuis Kustom / Ujian Akhir Irodori"**:
  - **Cakupan Bab:** checkbox bebas Bab `1–18`, shortcut `Gelombang 1 / 2 / 3`, dan `Semua / Kosongkan`.
  - **Jumlah Soal:** `10 / 20 / 30 / 50 / Semua` (di-clamp ke pool, prioritas `0/N`).
  - **Sumber Soal:** `Skenario Bab` · `Soal Pilihan Can-Do` (`audio-choice` + `reading-choice`) · `Campuran` · `Bank Salah`.
  - **Mode:**
    - **Santai:** pembahasan langsung setiap selesai menjawab.
    - **Simulasi Ujian Akhir:** pilihan timer (mis. tanpa timer / 10 / 20 / 30 menit), navigator nomor soal, tombol **Tandai Ragu-ragu**, **modal konfirmasi selesai** (posisi aman, tidak mudah salah tekan), dan **pembahasan lengkap A/B/C/D di akhir**.

### 4. Helper Pure & Test
- Letakkan helper pure baru (mis. perhitungan lulus/sempurna Can-Do, pembentuk pool Kuis Kustom, dan agregasi skor/ragu-ragu) di `web/irodori/irodori-tools.js` agar mudah diuji unit.
- Perbarui `tools/test-cando-verified.mjs` untuk menguji KKM `4/5`, badge `5/5`, gagal `<4/5`, kompatibilitas `2/2`, builder pool Kuis Kustom, dan `orderLeastSeen`.
- Pastikan `tools/validate-irodori-a1.mjs` tetap kompatibel selama transisi bertahap (menerima `>= 2` soal Can-Do dan `>= 5` soal Kuis Bab sampai pengetatan final di Tiket 04 & 07).

## Detail Teknis & File Terkait

- `01-minna-no-nihongo-n5/web/irodori/irodori.js`
- `01-minna-no-nihongo-n5/web/irodori/irodori-tools.js`
- `01-minna-no-nihongo-n5/web/irodori/irodori.css`
- `01-minna-no-nihongo-n5/tools/test-cando-verified.mjs`
- `01-minna-no-nihongo-n5/tools/validate-irodori-a1.mjs`

**Batasan ketat:**
- Jangan menyentuh N4 A2, N3 B1, atau shell Minna utama.
- Jangan mengubah file data `web/irodori/data/*.js` pada tiket ini.
- Jaga kebijakan Kana Murni, romaji toggle `R: ON/OFF`, `esc()`, dan `stopSpeech()`.

## Kriteria Selesai

- [x] Uji Can-Do berjalan sampai soal terakhir tanpa stop paksa di soal salah; skor `>= 80%` (`4/5`) terverifikasi `verified`, skor `100%` (`5/5`) mendapat tanda/badge Sempurna, skor `< 80%` tercatat `test_fail` + review salah.
- [x] Store lama (`score: "2/2"`) tetap terbaca valid tanpa error atau reset progres.
- [x] Kuis Per Bab default 10 soal (`0/N`) dengan pemilih `10 / 20` dan review A/B/C/D + audio + `explain`.
- [x] `#/quiz-hub` mempertahankan 6 preset lama + panel Kuis Kustom / Ujian Akhir (bab/gelombang, jumlah `10/20/30/50/Semua`, sumber, mode Santai vs Simulasi ber-timer opsional + navigator + ragu-ragu + modal konfirmasi + review A/B/C/D).
- [x] `node --check web/irodori/irodori.js web/irodori/irodori-tools.js` PASS.
- [x] `tools/test-cando-verified.mjs`, `tools/validate-irodori-a1.mjs`, dan `tools/test-global-kotoba-search.mjs` PASS.
- [x] `codemap.py update . && codemap.py check-update` berstatus `FRESH`.

## Comments

- *(Dibuat dari hasil `/grill-me`; menunggu eksekusi.)*
- **Selesai (2026-12-28):** Diimplementasikan paralel lewat subagent (`irodori-tools.js`, `irodori.js`, `irodori.css`, `test-cando-verified.mjs`, `validate-irodori-a1.mjs`). `test-cando-verified.mjs` (15/15 PASS, termasuk 5 blok uji helper baru & guard komposisi Gelombang 1 `90` type-answer / `143` pilihan), `validate-irodori-a1.mjs` PASS (`0 Kanji bocor`), `test-global-kotoba-search.mjs` (9/9 PASS), `test-input-placeholder.mjs` (10/10 PASS), Mobile Zero-JFT = `0`, codemap `FRESH: 171 file(s) up to date.`.
