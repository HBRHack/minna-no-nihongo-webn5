# 02 — Bank 5 Soal Uji Can-Do Gelombang 1 (Bab 1–6 / Can-Do 01–25)

**Status:** `done`  
**Spec:** [../spec.md](../spec.md)  
**Blocked by:** 01  
**Labels:** `ready-for-agent`, `n5`, `irodori`, `content`

---

## Tujuan

Meningkatkan bank Uji Can-Do **Gelombang 1 (Bab 1–6, Can-Do `01–25`)** dari 2 soal menjadi tepat **5 soal per Can-Do** (`50 → 125` soal, **+75 soal baru**).

## Lingkup Pekerjaan

- Edit `01-minna-no-nihongo-n5/web/irodori/data/irodori-cando-tests-01-06.js`.
- Pertahankan 2 soal existing per Can-Do (`cXX-a`, `cXX-b`) dan tambahkan 3 soal baru (`cXX-c`, `cXX-d`, `cXX-e`).
- Target komposisi akhir **per Can-Do** wajib tepat:
  - **3 soal pilihan** (`audio-choice` / `reading-choice` sesuai keterampilan Can-Do)
  - **2 soal isian aktif** (`type-answer` dengan `accepted` yang ramah variasi tanda baca/spasi + `answerRomaji`)
  - Estimasi tambahan Gelombang 1: **~44 soal pilihan + ~31 soal `type-answer`** (total +75 soal).
- Semua soal baru wajib memiliki `id` unik, `instruction`, `scenario` kontekstual, `audio` (untuk `audio-choice`), 4 `options` + `optionRomajis` (untuk pilihan), dan `explain` tajam (alasan benar + jebakan utama).

## Detail Teknis & File Terkait

- `01-minna-no-nihongo-n5/web/irodori/data/irodori-cando-tests-01-06.js`
- Referensi konteks materi: `01-minna-no-nihongo-n5/web/irodori/data/bab-01-06.js` & `irodori-meta.js`.

**Batasan ketat:**
- **Kana Murni (0 Kanji)** pada seluruh teks Jepang (`prompt`, `options`, `answer`, `accepted`, `audio`).
- Tidak mengulang skenario identik dengan soal `a`/`b` pada Can-Do yang sama.
- Jangan menyentuh file Gelombang 2/3 atau N4/N3.

## Kriteria Selesai

- [x] Seluruh 25 Can-Do (`01–25`) memiliki tepat **5 soal** (`125` soal total).
- [x] Setiap Can-Do memiliki tepat **3 soal pilihan** (`audio-choice` / `reading-choice`) dan **2 soal `type-answer`**.
- [x] `0` Kanji pada teks Jepang, `0` ID duplikat, seluruh soal pilihan punya 4 opsi + `optionRomajis` + `explain` tajam.
- [x] `tools/validate-irodori-a1.mjs` dan `tools/test-cando-verified.mjs` PASS.
- [x] `codemap.py update . && codemap.py check-update` berstatus `FRESH`.

## Comments

- *(Menunggu Tiket 01 selesai.)*
- **Selesai (2026-12-28):** `irodori-cando-tests-01-06.js` diperluas dari `50 → 125` soal (`+75` soal `cXX-c/d/e`, `54` `audio-choice` + `21` `reading-choice` = `75` pilihan + `50` `type-answer`, `ansDist: { '0': 22, '1': 17, '2': 18, '3': 18 }`, `dupIds: []`, `bad: []`). `node --check`, `validate-irodori-a1.mjs`, `test-cando-verified.mjs` (15/15), dan codemap `FRESH` semua PASS.
