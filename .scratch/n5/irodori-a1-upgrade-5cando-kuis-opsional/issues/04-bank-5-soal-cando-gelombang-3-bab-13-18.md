# 04 — Bank 5 Soal Uji Can-Do Gelombang 3 (Bab 13–18 / Can-Do 52–79) + Final Gate

**Status:** `done`  
**Spec:** [../spec.md](../spec.md)  
**Blocked by:** 01  
**Labels:** `ready-for-agent`, `n5`, `irodori`, `content`

---

## Tujuan

Meningkatkan bank Uji Can-Do **Gelombang 3 (Bab 13–18, Can-Do `52–79`)** dari 2 soal menjadi tepat **5 soal per Can-Do** (`56 → 140` soal, **+84 soal baru**), sekaligus menutup **Final Gate** seluruh 79 Can-Do (`395` soal) begitu Tiket 02 dan 03 juga selesai.

## Lingkup Pekerjaan

- Edit `01-minna-no-nihongo-n5/web/irodori/data/irodori-cando-tests-13-18.js`.
- Pertahankan 2 soal existing per Can-Do (`cXX-a`, `cXX-b`) dan tambahkan 3 soal baru (`cXX-c`, `cXX-d`, `cXX-e`).
- Target komposisi akhir **per Can-Do** wajib tepat:
  - **3 soal pilihan** (`audio-choice` / `reading-choice` sesuai keterampilan Can-Do)
  - **2 soal isian aktif** (`type-answer` dengan `accepted` yang ramah variasi tanda baca/spasi + `answerRomaji`)
  - Estimasi tambahan Gelombang 3: **~48 soal pilihan + ~36 soal `type-answer`** (total +84 soal).
- **Final Can-Do Gate** (setelah Tiket 02, 03, dan 04 seluruhnya tuntas):
  - Ketatkan `01-minna-no-nihongo-n5/tools/validate-irodori-a1.mjs` dan `01-minna-no-nihongo-n5/tools/test-cando-verified.mjs` agar mengunci syarat **tepat 5 soal per Can-Do (`3` pilihan + `2` `type-answer`) di seluruh 79 Can-Do = 395 soal**.

## Detail Teknis & File Terkait

- `01-minna-no-nihongo-n5/web/irodori/data/irodori-cando-tests-13-18.js`
- `01-minna-no-nihongo-n5/tools/validate-irodori-a1.mjs`
- `01-minna-no-nihongo-n5/tools/test-cando-verified.mjs`
- Referensi konteks materi: `01-minna-no-nihongo-n5/web/irodori/data/bab-13-18.js` & `irodori-meta.js`.

**Batasan ketat:**
- **Kana Murni (0 Kanji)** pada seluruh teks Jepang (`prompt`, `options`, `answer`, `accepted`, `audio`).
- Tidak mengulang skenario identik dengan soal `a`/`b` pada Can-Do yang sama.
- Jangan ketatkan assert global `=== 395` sebelum Tiket 02 dan 03 selesai.

## Kriteria Selesai

- [x] Seluruh 28 Can-Do (`52–79`) memiliki tepat **5 soal** (`140` soal total).
- [x] Setiap Can-Do memiliki tepat **3 soal pilihan** (`audio-choice` / `reading-choice`) dan **2 soal `type-answer`**.
- [x] `0` Kanji pada teks Jepang, `0` ID duplikat, seluruh soal pilihan punya 4 opsi + `optionRomajis` + `explain` tajam.
- [x] *(Final Gate bila Tiket 02 & 03 sudah `done`)* `validate-irodori-a1.mjs` & `test-cando-verified.mjs` mengunci tepat **79 Can-Do × 5 soal = 395 soal** (`237` pilihan + `158` `type-answer`) dan seluruhnya PASS.
- [x] `codemap.py update . && codemap.py check-update` berstatus `FRESH`.

## Comments

- *(Menunggu Tiket 01 selesai.)*
- **Selesai (2026-12-28):** `irodori-cando-tests-13-18.js` diperluas dari `56 → 140` soal (`+84` soal `cXX-c/d/e`, `60` `audio-choice` + `24` `reading-choice` = `84` pilihan + `56` `type-answer`, `ansDist: { '0': 34, '1': 18, '2': 16, '3': 16 }`, `dupIds: []`, `bad: []`, `missingSelf: []`, `dupOpts: []`). Final Can-Do Gate diketatkan di `validate-irodori-a1.mjs` & `test-cando-verified.mjs` untuk mengunci tepat `79 × 5 = 395` soal (`172` dengar + `65` baca = `237` pilihan + `158` output) — seluruh pengujian dan codemap `FRESH: 171 file(s) up to date.` PASS.
