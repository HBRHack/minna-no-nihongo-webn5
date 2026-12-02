# ERD Excerpt — BAB-2 Bunpou Fungsi & Komparasi (N3)

> **Excerpt dari [`00-Global/ERD-MASTER.md`](../00-Global/ERD-MASTER.md).**

```mermaid
erDiagram
    BUNPOU_CATEGORY ||--|{ BUNPOU_PATTERN : "berisi pola"
    BUNPOU_PATTERN }o--o{ PATTERN_COMPARISON : "dibandingkan di"

    BUNPOU_CATEGORY {
        string id PK "waktu | alasan | dugaan | pasif_kausatif | lisan"
        string title "Nama grup fungsi"
    }
    BUNPOU_PATTERN {
        string id PK "bp_n3_{n}"
        string category_id FK "Ref BUNPOU_CATEGORY.id"
        string pattern "Pola JP"
        string connection "Aturan sambung"
        string register "written | spoken | both"
        string source_book "Try! | SKM | SouMatome"
    }
    PATTERN_COMPARISON {
        string id PK "cmp_{n}"
        string title "Mis. wakeda vs hazuda"
        json pattern_ids "Array bp_n3_*"
        string difference_note "Poin pembeda"
    }
```
