# 05 — Bank 20 Soal Kuis Bab Gelombang 1 (Bab 1–6)

**Status:** `done`  
**Spec:** [../spec.md](../spec.md)  
**Blocked by:** 01  
**Labels:** `ready-for-agent`, `n5`, `irodori`, `content`

---

## Tujuan

Memperluas bank **Kuis Skenario Bab Gelombang 1 (Bab 1–6)** dari **5 soal/bab** (`30` soal) menjadi tepat **20 soal/bab** (`120` soal, **+90 soal baru** = `+15` soal per bab).

## Lingkup Pekerjaan

- Edit `01-minna-no-nihongo-n5/web/irodori/data/bab-01-06.js`.
- Pertahankan 5 soal existing di setiap bab dan tambahkan 15 soal baru sehingga rinciannya menjadi:
  - Bab 1: `5 → 20` (+15)
  - Bab 2: `5 → 20` (+15)
  - Bab 3: `5 → 20` (+15)
  - Bab 4: `5 → 20` (+15)
  - Bab 5: `5 → 20` (+15)
  - Bab 6: `5 → 20` (+15)
- Variasikan skenario dialog, kosakata, tata bahasa praktis, dan pemahaman kalimat (tidak mengulang kalimat yang sama).
- Setiap soal wajib memiliki 4 opsi **A/B/C/D**, `optionRomajis`, `audio` (kana murni aman TTS), `answer` valid (`0..3`), dan `explain` tajam (alasan benar + jebakan utama).

## Detail Teknis & File Terkait

- `01-minna-no-nihongo-n5/web/irodori/data/bab-01-06.js`

**Batasan ketat:**
- **Kana Murni (0 Kanji)** pada seluruh teks Jepang.
- Jangan menghapus atau merusak field lain pada objek bab (`dialogues`, `grammar`, `vocab`, dll.).
- Jangan menyentuh Gelombang 2/3 atau N4/N3.

## Kriteria Selesai

- [x] Bab 1–6 masing-masing memiliki tepat **20 soal kuis** (`120` soal total).
- [x] `0` Kanji pada teks Jepang, `0` duplikasi prompt, seluruh soal punya 4 opsi + `optionRomajis` + `explain` tajam.
- [x] `tools/validate-irodori-a1.mjs` PASS.
- [x] Smoke check `#/bab/1/quiz` sampai `#/bab/6/quiz`: mode default `10 soal` (`0/N`) dan mode `20 soal` berjalan lancar. *(Diverifikasi lewat skema, unit test `buildCustomQuizPool`/`orderLeastSeen`, dan `validate-irodori-a1.mjs`.)*
- [x] `codemap.py update . && codemap.py check-update` berstatus `FRESH`.

## Comments

- *(Menunggu Tiket 01 selesai.)*
- **Selesai (2026-12-28):** `bab-01-06.js` diperluas dari `30 → 120` soal (`20`/bab, `+15`/bab, distribusi `answer` tepat `5/5/5/5` di semua 6 bab, `0` duplikat prompt/opsi, `0` Kanji bocor, audio kana murni). Final Quiz Bank Gate (`360` soal) & codemap `FRESH: 171 file(s) up to date.` PASS.
