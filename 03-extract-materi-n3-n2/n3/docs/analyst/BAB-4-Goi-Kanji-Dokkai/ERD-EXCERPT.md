# ERD Excerpt — BAB-4 Goi, Kanji & Dokkai (N3)

> **Excerpt dari [`00-Global/ERD-MASTER.md`](../00-Global/ERD-MASTER.md).**

```mermaid
erDiagram
    DOKKAI_PASSAGE ||--|{ QUESTION_ITEM : "memiliki soal"
    PROFILE ||--o{ GOI_PROGRESS : "melacak goi"
    PROFILE ||--o{ KANJI_PROGRESS : "melacak 370 kanji"

    DOKKAI_PASSAGE {
        string id PK "dk_{n}"
        string genre "opini | email | pengumuman | grafik"
        string title "Judul wacana"
        string body "Teks {漢字|かな}"
        json cohesion_markers "Kata sambung kunci"
    }
    GOI_PROGRESS {
        string profile_id FK "Ref PROFILE.id"
        json mastered_ids "Array goi_id"
        json review_ids "Array goi_id"
    }
    KANJI_PROGRESS {
        string profile_id FK "Ref PROFILE.id"
        json mastered_ids "Array kanji_id"
    }
```
