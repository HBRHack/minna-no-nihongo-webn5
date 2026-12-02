# Process Flows — BAB-3 Bank Soal & Tryout JLPT (N3)

```mermaid
flowchart TD
    START(("Start")) --> C1["[1] node tools/validate-bank.mjs --all (4 Pilar N3, no romaji)"]
    C1 --> C2["[2] node tools/build-bank.mjs -> window.JLPT_N3_BANK"]
    C2 --> S1["[3] pickSampleIndices() unseen-first / Tryout 3 Seksi"]
    S1 --> S2["[4] Jawab & recordAnswerToWrongBank()"]
    S2 --> S3["[5] upsertBestScore() -> profile.categories / tryoutScore"]
    S3 --> END1(("End"))
```
