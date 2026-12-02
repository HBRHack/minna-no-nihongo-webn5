# ERD-MASTER: JLPT N3 Learning Studio

> **Acuan Referensi:** `01-minna-no-nihongo-n5/docs/analyst/00-Global/ERD-MASTER.md`

```mermaid
erDiagram
    PROFILE_STORE ||--|{ PROFILE : "menyimpan"
    PROFILE ||--o{ CATEGORY_PROGRESS : "melacak skor pilar"
    PROFILE ||--o{ WRONG_BANK_ENTRY : "menyimpan salah"
    PROFILE ||--o{ SEEN_BANK_ENTRY : "melacak riwayat"
    PROFILE ||--o{ GOI_PROGRESS : "melacak goi"
    PROFILE ||--o{ KANJI_PROGRESS : "melacak 370 kanji"
    PROFILE ||--o| TRYOUT_SCORE : "skor tryout JLPT"
    APP_PREFERENCES ||--|| TRYOUT_SETUP : "mengandung"
    BUNPOU_CATEGORY ||--|{ BUNPOU_PATTERN : "berisi pola"
    BUNPOU_PATTERN }o--o{ PATTERN_COMPARISON : "dibandingkan di"
    DOKKAI_PASSAGE ||--|{ QUESTION_ITEM : "memiliki soal"
    CHOUKAI_SCRIPT ||--|{ CHOUKAI_ROLE : "berperan"
    CHOUKAI_SCRIPT ||--|{ CHOUKAI_LINE : "berisi baris"
    CHOUKAI_SCRIPT ||--o{ QUESTION_ITEM : "soal dengar"

    PROFILE_STORE {
        string active_id FK "ID profil aktif"
        json profiles_map "jlpt_n3_profiles_v1"
    }
    PROFILE {
        string id PK "default / uuid"
        string name "Max 32 chars"
    }
    APP_PREFERENCES {
        boolean show_furigana "Default true (No Romaji)"
        float speech_rate "0.75 | 1.0"
        string theme "dark | light"
        boolean choukai_blind_mode "Sembunyikan teks saat dengar"
    }
    TRYOUT_SETUP {
        json sections "goi_kanji | bunpou_dokkai | choukai"
        string timer_mode "none | jlpt_sim | per_q"
        string correction_mode "drill | end"
    }
    CATEGORY_PROGRESS {
        string profile_id FK "Ref PROFILE.id"
        string scope_key PK "bunpou_waktu | dokkai | ..."
        int best_pct "0..100"
        int attempts "Counter"
    }
    WRONG_BANK_ENTRY {
        string profile_id FK "Ref PROFILE.id"
        string scope_key PK "Scope pilar/topik"
        string question_id PK "Ref QUESTION_ITEM.id"
    }
    SEEN_BANK_ENTRY {
        string profile_id FK "Ref PROFILE.id"
        string scope_key PK "Scope pilar/topik"
        string question_id PK "Ref QUESTION_ITEM.id"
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
    TRYOUT_SCORE {
        string profile_id FK "Ref PROFILE.id"
        int best_pct "0..100"
        json section_scores "Skor per 3 seksi"
    }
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
        string difference_note "Poin pembeda inti"
    }
    DOKKAI_PASSAGE {
        string id PK "dk_{n}"
        string genre "opini | email | pengumuman | grafik"
        string title "Judul wacana"
        string body "Teks {漢字|かな}"
        json cohesion_markers "Kata sambung kunci"
    }
    QUESTION_ITEM {
        string id PK "n3_{pilar}_{nn}"
        string pilar "goi_kanji | bunpou | dokkai | choukai"
        string category "Subtopik / passage_id"
        string prompt "Teks JP {漢字|かな} (NO romaji)"
        json options "4 objek jp+reading"
        int answer "0..3"
    }
    CHOUKAI_SCRIPT {
        string id PK "ck_{n}"
        string type "dialog | monolog | pengumuman"
        string title "Judul audio"
        json contractions "Ekspresi lisan target"
    }
    CHOUKAI_ROLE {
        string script_id FK "Ref CHOUKAI_SCRIPT.id"
        string id PK "Slug tokoh"
        string gender "male | female"
        string tempo "berwibawa | tenang | normal | lincah"
    }
    CHOUKAI_LINE {
        string script_id FK "Ref CHOUKAI_SCRIPT.id"
        string speaker_id FK "Ref CHOUKAI_ROLE.id"
        string jp "Teks {漢字|かな}"
        string tts "Kana bersih untuk TTS"
    }
```

> **Provenance:** Seluruh entitas berstatus `derived` dari `01-minna-no-nihongo-n5/docs/analyst/00-Global/ERD-MASTER.md` dengan restrukturisasi domain ke 4 Pilar JLPT N3 (`03-extract-materi-n3-n2/README.md` & `n3/README.md`).
