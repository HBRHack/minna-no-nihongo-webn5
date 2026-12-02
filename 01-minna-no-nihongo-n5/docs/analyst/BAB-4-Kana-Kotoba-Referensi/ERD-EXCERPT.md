# ERD Excerpt — BAB-4 Kana, Kotoba & Referensi

> **Excerpt dari [`00-Global/ERD-MASTER.md`](../00-Global/ERD-MASTER.md) — sumber kebenaran ada di master.**

```mermaid
erDiagram
    CHAPTER_MODULE ||--o{ KOTOBA_ITEM : "memiliki kosakata"
    PROFILE ||--o{ KOTOBA_PROGRESS : "melacak kata"
    REFERENCE_CATEGORY ||--|{ QUESTION_ITEM : "kuis referensi"

    KOTOBA_ITEM {
        string id PK "k{bab}_{n}"
        int bab FK "1..25"
        string kana "Kana/bacaan"
        string kanji "Opsional"
        string romaji "Transliterasi"
        string arti "Makna ID"
    }
    KOTOBA_PROGRESS {
        string profile_id FK "Cross-chapter -> PROFILE.id (BAB-1)"
        json mastered_ids "Array card_id"
        json review_ids "Array card_id"
        int best_streak "Streak tertinggi"
        int total_played "Total main"
    }
    REFERENCE_CATEGORY {
        string id PK "warna | waktu | ..."
        string title "Judul kategori"
        json groups "Grup item"
    }
```

## Cross-Chapter References

| Field | Points To | Chapter Owner | Notes |
|-------|-----------|---------------|-------|
| `KOTOBA_PROGRESS.profile_id` | `PROFILE.id` | `BAB-1` | Tersimpan dalam `profile.kotoba` |
| `KOTOBA_ITEM.bab` | `CHAPTER_MODULE.num` | `BAB-2` | Dikelompokkan per bab 1–25 |
| `QUESTION_ITEM` | `QUESTION_ITEM` | `BAB-3` | Skema soal yang sama dipakai untuk Kana & Referensi |

## Entity Details (Disalin Verbatim dari Master)

| Attribute | Type | Required | Default | Description | Basis | Source |
|-----------|------|----------|---------|-------------|-------|--------|
| kotoba.id | string | Yes | — | ID unik kata (`k{bab}_{n}`) | `observed` | `web/data/kotoba-1-25.js:5` |
| kotoba.kana | string | Yes | — | Teks kana utama + opsional variasi | `observed` | `web/data/kotoba-1-25.js:11` |
| kotoba.kanji | string | Yes | `""` | Bentuk Kanji (boleh kosong di N5) | `observed` | `web/data/kotoba-1-25.js:12` |
