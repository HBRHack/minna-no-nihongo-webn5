# Process Flows — BAB-3 Bank Soal, Kuis & Tes Akhir

## PF-004: Siklus Kuis Bab Anti-Duplikat & Wrong Bank

**Trigger:** Pelajar membuka tab Kuis Bab atau menekan *Kuras Soal Baru* / *Latih Soal Salah*.
**Goal:** Menyajikan soal unseen-first, memelihara `seenBankIds` & `wrongBank`, dan memperbarui `bestPct`.

```mermaid
flowchart TD
    START(("Start")) --> S1["[1] pickSampleIndices(ch): prioritaskan soal di luar seenBankIds"]
    S1 --> S2["[2] Jawab soal (MCQ / Input)"]
    S2 --> S3["[3] markChapterQuestionSeen() + recordAnswerToWrongBank()"]
    S3 --> G1{"Masih ada soal?"}
    G1 -->|"Ya"| S2
    G1 -->|"Tidak"| G2{"!quizIsWrongRetry & jumlah valid?"}
    G2 -->|"Ya"| S4["[4] saveQuizScore() update bestPct & attempts"]
    G2 -->|"Tidak"| END1(("End Tanpa Timpa Skor"))
    S4 --> END2(("End Simpan Skor"))
```

## PF-005: Build & Validasi Bank Soal / Kaiwa via CLI

**Trigger:** Maintainer mengubah `web/data/bank/bab-XX.json` atau `web/data/kaiwa-*.js`.
**Goal:** Memastikan integritas data sebelum deploy ke Netlify/PWA.

```mermaid
flowchart TD
    START(("Start")) --> C1["[1] node tools/validate-bank.mjs --all"]
    C1 --> G1{"0 masalah?"}
    G1 -->|"Tidak"| F1["Perbaiki bab-XX.json sesuai pesan error"]
    F1 --> C1
    G1 -->|"Ya"| C2["[2] node tools/build-bank.mjs -> emit bab-XX.js"]
    C2 --> C3["[3] node tools/validate-kaiwa.mjs --all"]
    C3 --> END1(("End Siap Deploy"))
```
