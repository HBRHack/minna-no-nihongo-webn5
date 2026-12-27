# 07 — Bank 20 Soal Kuis Bab Gelombang 3 (Bab 13–18) + Final Gate

**Status:** `done`  
**Spec:** [../spec.md](../spec.md)  
**Blocked by:** 01  
**Labels:** `ready-for-agent`, `n5`, `irodori`, `content`

---

## Tujuan

Memperluas bank **Kuis Skenario Bab Gelombang 3 (Bab 13–18)** dari **6 soal/bab** (`36` soal) menjadi tepat **20 soal/bab** (`120` soal, **+84 soal baru** = `+14` soal per bab), sekaligus menutup **Final Gate** seluruh 18 bab (`360` soal kuis) begitu Tiket 05 dan 06 juga selesai.

## Lingkup Pekerjaan

- Edit `01-minna-no-nihongo-n5/web/irodori/data/bab-13-18.js`.
- Pertahankan 6 soal existing di setiap bab dan tambahkan 14 soal baru sehingga rinciannya menjadi:
  - Bab 13: `6 → 20` (+14)
  - Bab 14: `6 → 20` (+14)
  - Bab 15: `6 → 20` (+14)
  - Bab 16: `6 → 20` (+14)
  - Bab 17: `6 → 20` (+14)
  - Bab 18: `6 → 20` (+14)
- Variasikan skenario dialog, kosakata, tata bahasa praktis, dan pemahaman kalimat (tidak mengulang kalimat yang sama).
- Setiap soal wajib memiliki 4 opsi **A/B/C/D**, `optionRomajis`, `audio` (kana murni aman TTS), `answer` valid (`0..3`), dan `explain` tajam (alasan benar + jebakan utama).
- **Final Quiz Bank Gate** (setelah Tiket 05, 06, dan 07 seluruhnya tuntas):
  - Ketatkan `01-minna-no-nihongo-n5/tools/validate-irodori-a1.mjs` agar mengunci syarat **tepat 20 soal kuis per bab di seluruh 18 bab = 360 soal**.

## Detail Teknis & File Terkait

- `01-minna-no-nihongo-n5/web/irodori/data/bab-13-18.js`
- `01-minna-no-nihongo-n5/tools/validate-irodori-a1.mjs`

**Batasan ketat:**
- **Kana Murni (0 Kanji)** pada seluruh teks Jepang.
- Jangan menghapus atau merusak field lain pada objek bab.
- Jangan ketatkan assert global `=== 360` sebelum Tiket 05 dan 06 selesai.

## Kriteria Selesai

- [x] Bab 13–18 masing-masing memiliki tepat **20 soal kuis** (`120` soal total).
- [x] `0` Kanji pada teks Jepang, `0` duplikasi prompt, seluruh soal punya 4 opsi + `optionRomajis` + `explain` tajam.
- [x] *(Final Gate bila Tiket 05 & 06 sudah `done`)* `validate-irodori-a1.mjs` mengunci tepat **18 Bab × 20 soal = 360 soal** dan PASS.
- [x] Smoke check `#/bab/13/quiz` sampai `#/bab/18/quiz` + Kuis Akhir Kustom `50 soal` di `#/quiz-hub` berjalan lancar. *(Diverifikasi lewat skema, unit test `buildCustomQuizPool`/`scoreSimulationSession`, dan `validate-irodori-a1.mjs`.)*
- [x] `codemap.py update . && codemap.py check-update` berstatus `FRESH`.

## Comments

- *(Menunggu Tiket 01 selesai.)*
- **Selesai (2026-12-28):** `bab-13-18.js` diperluas dari `36 → 120` soal (`20`/bab, `+14`/bab, distribusi `answer` tepat `5/5/5/5` di semua 6 bab, `0` duplikat prompt/opsi, `0` Kanji bocor, audio kana murni). Final Quiz Bank Gate diketatkan di `validate-irodori-a1.mjs` untuk mengunci tepat `18 × 20 = 360` soal kuis + non-empty `prompt`/`explain` + bebas duplikat prompt per bab. Seluruh pengujian & codemap `FRESH: 171 file(s) up to date.` PASS.
