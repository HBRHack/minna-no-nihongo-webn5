# ERD Excerpt — BAB-3 Bank Soal, Kuis & Tes Akhir

> **Excerpt dari [`00-Global/ERD-MASTER.md`](../00-Global/ERD-MASTER.md) — sumber kebenaran ada di master.**

```mermaid
erDiagram
    CHAPTER_MODULE ||--|{ QUESTION_ITEM : "memiliki bank"
    PROFILE ||--o{ CHAPTER_PROGRESS : "melacak skor bab"
    PROFILE ||--o{ WRONG_BANK_ENTRY : "menyimpan salah"
    PROFILE ||--o{ SEEN_BANK_ENTRY : "melacak riwayat"
    PROFILE ||--o| FINAL_EXAM_SCORE : "skor terbaik"
    APP_PREFERENCES ||--|| FINAL_SETUP : "mengandung"

    QUESTION_ITEM {
        string id PK "b{bab}-{nn}"
        int bab FK "1..25"
        string type "mcq"
        json options "4 objek jp+romaji"
        int answer "0..3"
    }
    CHAPTER_PROGRESS {
        string profile_id FK "Cross-chapter -> PROFILE.id (BAB-1)"
        int bab_num PK "1..25"
        int best_pct "0..100"
        int attempts "Counter"
    }
    WRONG_BANK_ENTRY {
        string profile_id FK "Cross-chapter -> PROFILE.id (BAB-1)"
        string scope_key PK "ch_N | kana_* | ref_* | final_exam"
        string question_id PK "Ref QUESTION_ITEM.id"
    }
    SEEN_BANK_ENTRY {
        string profile_id FK "Cross-chapter -> PROFILE.id (BAB-1)"
        int bab_num PK "1..25"
        string question_id PK "Ref QUESTION_ITEM.id"
    }
    FINAL_SETUP {
        json selected_babs "Array int 1..25"
        int quota_per_bab "1..10"
        int total_desired "1..250"
        string timer_mode "none | per_q | total_60"
        string correction_mode "drill | end"
    }
    FINAL_EXAM_SCORE {
        string profile_id FK "Cross-chapter -> PROFILE.id (BAB-1)"
        int best_pct "0..100"
        int attempts "Counter"
    }
```

## Cross-Chapter References

| FK Field | Points To | Chapter Owner | Relation | Notes |
|----------|-----------|---------------|----------|-------|
| `CHAPTER_PROGRESS.profile_id` | `PROFILE.id` | `BAB-1` | N:1 | Lihat `00-Global/ERD-MASTER.md` |
| `QUESTION_ITEM.bab` | `CHAPTER_MODULE.num` | `BAB-2` | N:1 | 50 / 75 / 100 soal per bab |
| `APP_PREFERENCES.finalSetup` | `FINAL_SETUP` | `BAB-1` | 1:1 | Tersimpan dalam `mnn_prefs_v3` |

## Entity Details (Disalin Verbatim dari Master)

| Attribute | Type | Required | Default | Description | Basis | Source |
|-----------|------|----------|---------|-------------|-------|--------|
| id | string | Yes | — | ID soal (`b{bab}-{nn}`) | `observed` | `tools/validate-bank.mjs:75` |
| bab | int | Yes | — | Nomor bab pemilik soal (`1..25`) | `observed` | `tools/validate-bank.mjs:77` |
| options | array | Yes | — | Tepat 4 objek `{ jp, romaji }` | `observed` | `tools/validate-bank.mjs:89-107` |
| answer | int | Yes | — | Indeks jawaban benar (`0..3`) | `observed` | `tools/validate-bank.mjs:110` |
| section | string | Conditional | — | Wajib `"A ·"`..`"D ·"` khusus Bab 17 | `observed` | `tools/validate-bank.mjs:78-80` |
| final_setup | object | Yes | `defaultFinalSetup()` | Konfigurasi Tes Akhir (`selectedBabs`, `quotaPerBab`, `totalDesired`, `syncMode`, `timerMode`, `perQSeconds`, `correctionMode`) | `observed` | `web/app.js:137-193,229` |
