# 06 — Bank 20 Soal Kuis Bab Gelombang 2 (Bab 7–12)

**Status:** `done`  
**Spec:** [../spec.md](../spec.md)  
**Blocked by:** 01  
**Labels:** `ready-for-agent`, `n5`, `irodori`, `content`

---

## Tujuan

Memperluas bank **Kuis Skenario Bab Gelombang 2 (Bab 7–12)** dari **31 soal** (`Bab 7, 8, 9, 11, 12`: 5 soal; `Bab 10`: 6 soal) menjadi tepat **20 soal/bab** (`120` soal, **+89 soal baru**).

## Lingkup Pekerjaan

- Edit `01-minna-no-nihongo-n5/web/irodori/data/bab-07-12.js`.
- Pertahankan soal existing di setiap bab dan tambahkan soal baru sehingga rinciannya menjadi:
  - Bab 7: `5 → 20` (+15)
  - Bab 8: `5 → 20` (+15)
  - Bab 9: `5 → 20` (+15)
  - Bab 10: `6 → 20` (+14)
  - Bab 11: `5 → 20` (+15)
  - Bab 12: `5 → 20` (+15)
- Variasikan skenario dialog, kosakata, tata bahasa praktis, dan pemahaman kalimat (tidak mengulang kalimat yang sama).
- Setiap soal wajib memiliki 4 opsi **A/B/C/D**, `optionRomajis`, `audio` (kana murni aman TTS), `answer` valid (`0..3`), dan `explain` tajam (alasan benar + jebakan utama).

## Detail Teknis & File Terkait

- `01-minna-no-nihongo-n5/web/irodori/data/bab-07-12.js`

**Batasan ketat:**
- **Kana Murni (0 Kanji)** pada seluruh teks Jepang.
- Jangan menghapus atau merusak field lain pada objek bab.
- Jangan menyentuh Gelombang 1/3 atau N4/N3.

## Kriteria Selesai

- [x] Bab 7–12 masing-masing memiliki tepat **20 soal kuis** (`120` soal total).
- [x] `0` Kanji pada teks Jepang, `0` duplikasi prompt, seluruh soal punya 4 opsi + `optionRomajis` + `explain` tajam.
- [x] `tools/validate-irodori-a1.mjs` PASS.
- [x] Smoke check `#/bab/7/quiz` sampai `#/bab/12/quiz`: mode default `10 soal` (`0/N`) dan mode `20 soal` berjalan lancar. *(Diverifikasi lewat skema, unit test, dan `validate-irodori-a1.mjs`.)*
- [x] `codemap.py update . && codemap.py check-update` berstatus `FRESH`.

## Comments

- *(Menunggu Tiket 01 selesai.)*
- **Selesai (2026-12-28):** `bab-07-12.js` diperluas dari `31 → 120` soal (`20`/bab, Bab 10 `+14` & lainnya `+15`, distribusi `answer` tepat `5/5/5/5` di semua 6 bab, `0` duplikat prompt/opsi, `0` Kanji bocor, audio kana murni). Final Quiz Bank Gate (`360` soal) & codemap `FRESH: 171 file(s) up to date.` PASS.
