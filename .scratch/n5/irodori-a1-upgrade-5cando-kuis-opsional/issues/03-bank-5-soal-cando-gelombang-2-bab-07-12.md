# 03 — Bank 5 Soal Uji Can-Do Gelombang 2 (Bab 7–12 / Can-Do 26–51)

**Status:** `done`  
**Spec:** [../spec.md](../spec.md)  
**Blocked by:** 01  
**Labels:** `ready-for-agent`, `n5`, `irodori`, `content`

---

## Tujuan

Meningkatkan bank Uji Can-Do **Gelombang 2 (Bab 7–12, Can-Do `26–51`)** dari 2 soal menjadi tepat **5 soal per Can-Do** (`52 → 130` soal, **+78 soal baru**).

## Lingkup Pekerjaan

- Edit `01-minna-no-nihongo-n5/web/irodori/data/irodori-cando-tests-07-12.js`.
- Pertahankan 2 soal existing per Can-Do (`cXX-a`, `cXX-b`) dan tambahkan 3 soal baru (`cXX-c`, `cXX-d`, `cXX-e`).
- Target komposisi akhir **per Can-Do** wajib tepat:
  - **3 soal pilihan** (`audio-choice` / `reading-choice` sesuai keterampilan Can-Do)
  - **2 soal isian aktif** (`type-answer` dengan `accepted` yang ramah variasi tanda baca/spasi + `answerRomaji`)
  - Estimasi tambahan Gelombang 2: **~46 soal pilihan + ~32 soal `type-answer`** (total +78 soal).
- Semua soal baru wajib memiliki `id` unik, `instruction`, `scenario` kontekstual, `audio` (untuk `audio-choice`), 4 `options` + `optionRomajis` (untuk pilihan), dan `explain` tajam (alasan benar + jebakan utama).

## Detail Teknis & File Terkait

- `01-minna-no-nihongo-n5/web/irodori/data/irodori-cando-tests-07-12.js`
- Referensi konteks materi: `01-minna-no-nihongo-n5/web/irodori/data/bab-07-12.js` & `irodori-meta.js`.

**Batasan ketat:**
- **Kana Murni (0 Kanji)** pada seluruh teks Jepang (`prompt`, `options`, `answer`, `accepted`, `audio`).
- Tidak mengulang skenario identik dengan soal `a`/`b` pada Can-Do yang sama.
- Jangan menyentuh file Gelombang 1/3 atau N4/N3.

## Kriteria Selesai

- [x] Seluruh 26 Can-Do (`26–51`) memiliki tepat **5 soal** (`130` soal total).
- [x] Setiap Can-Do memiliki tepat **3 soal pilihan** (`audio-choice` / `reading-choice`) dan **2 soal `type-answer`**.
- [x] `0` Kanji pada teks Jepang, `0` ID duplikat, seluruh soal pilihan punya 4 opsi + `optionRomajis` + `explain` tajam.
- [x] `tools/validate-irodori-a1.mjs` dan `tools/test-cando-verified.mjs` PASS.
- [x] `codemap.py update . && codemap.py check-update` berstatus `FRESH`.

## Comments

- *(Menunggu Tiket 01 selesai.)*
- **Selesai (2026-12-28):** `irodori-cando-tests-07-12.js` diperluas dari `52 → 130` soal (`+78` soal `cXX-c/d/e`, `58` `audio-choice` + `20` `reading-choice` = `78` pilihan + `52` `type-answer`, `ansDist: { '0': 30, '1': 16, '2': 16, '3': 16 }`, `dupIds: []`, `bad: []`, `extraBad: []`). Final Can-Do Gate (`395` soal) di `validate-irodori-a1.mjs` & `test-cando-verified.mjs` (15/15) serta codemap `FRESH` semua PASS.
