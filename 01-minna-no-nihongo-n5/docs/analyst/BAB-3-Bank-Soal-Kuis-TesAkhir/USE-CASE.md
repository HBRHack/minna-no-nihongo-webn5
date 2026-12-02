# Use Cases — BAB-3 Bank Soal, Kuis & Tes Akhir

```mermaid
flowchart LR
    subgraph SYS["BAB-3: Bank Soal, Kuis & Tes Akhir"]
        UC8(["UC-008: Kerjakan Kuis Bab Anti-Duplikat"])
        UC9(["UC-009: Latih Ulang Wrong Bank & Riwayat"])
        UC10(["UC-010: Jalankan Tes Akhir Lintas Bab"])
        UC11(["UC-011: Build & Validasi Bank JSON CLI"])
    end
    Pelajar(["Pelajar"])
    Maintainer(["Maintainer CLI"])
    Pelajar --- UC8
    Pelajar --- UC9
    Pelajar --- UC10
    Maintainer --- UC11
    UC8 -.->|"&lt;&lt;include&gt;&gt;"| UC9
```

## UC-008: Kerjakan Kuis Bab Anti-Duplikat
Mengambil 15–25 soal acak (`unseen-first`) atau seluruh bank bab, mendukung shortcut keyboard `1-4` dan `Enter`, dan merekam skor terbaik.
**Provenance:** Basis: `observed` · Source: `web/app.js:90-111,972-1056,5065-5470,6227-6243`
- **Business Rules:** `BR-101`, `BR-102` | **Entities:** `QUESTION_ITEM`, `CHAPTER_PROGRESS`, `SEEN_BANK_ENTRY`

## UC-009: Latih Ulang Wrong Bank & Kelola Riwayat Seen
Mengulang hanya soal yang pernah salah di scope terkait dan membersihkan ID yang dijawab benar secara otomatis (`recordAnswerToWrongBank`).
**Provenance:** Basis: `observed` · Source: `web/app.js:947-970,1033-1082,5091-5110`
- **Business Rules:** `BR-103` | **Entities:** `WRONG_BANK_ENTRY`, `SEEN_BANK_ENTRY`

## UC-010: Jalankan Tes Akhir Gabungan Lintas Bab
Menyusun ujian acak dari Bab 1–25 (maks 250 soal, maks 10 soal/bab) dengan pilihan timer (`none`/`per_q`/`total_60`), mode koreksi (`drill`/`end`), serta guardrail keluar (`exitExamModal` + `beforeunload`).
**Provenance:** Basis: `observed` · Source: `web/app.js:132-193,3922-4152,4539-5064`
- **Business Rules:** `BR-104`, `BR-105` (`[inferred]`) | **Entities:** `FINAL_SETUP`, `FINAL_EXAM_SCORE`, `QUESTION_ITEM`

## UC-011: Build & Validasi Bank Soal JSON via CLI
Memvalidasi skema & duplikasi 2.125 soal JSON lintas 25 bab lalu mengompilasinya menjadi `web/data/bank/bab-XX.js`.
**Provenance:** Basis: `observed` · Source: `tools/build-bank.mjs:1-34`, `tools/validate-bank.mjs:1-158`
- **Business Rules:** `BR-106` | **Entities:** `QUESTION_ITEM`
