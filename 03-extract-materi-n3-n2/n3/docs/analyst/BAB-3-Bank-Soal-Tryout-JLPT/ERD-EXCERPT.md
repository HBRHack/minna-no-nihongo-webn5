# ERD Excerpt — BAB-3 Bank Soal & Tryout JLPT (N3)

> **Excerpt dari [`00-Global/ERD-MASTER.md`](../00-Global/ERD-MASTER.md).**

```mermaid
erDiagram
    PROFILE ||--o{ CATEGORY_PROGRESS : "melacak skor pilar"
    PROFILE ||--o{ WRONG_BANK_ENTRY : "menyimpan salah"
    PROFILE ||--o{ SEEN_BANK_ENTRY : "melacak riwayat"
    PROFILE ||--o| TRYOUT_SCORE : "skor tryout JLPT"

    QUESTION_ITEM {
        string id PK "n3_{pilar}_{nn}"
        string pilar "goi_kanji | bunpou | dokkai | choukai"
        string prompt "Teks JP {漢字|かな} (NO romaji)"
        json options "4 objek jp+reading"
        int answer "0..3"
    }
    TRYOUT_SCORE {
        string profile_id FK "Ref PROFILE.id"
        int best_pct "0..100"
        json section_scores "Skor per 3 seksi"
    }
```
