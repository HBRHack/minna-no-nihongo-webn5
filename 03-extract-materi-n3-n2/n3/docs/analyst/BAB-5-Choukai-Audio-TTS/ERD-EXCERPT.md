# ERD Excerpt — BAB-5 Choukai & Audio TTS (N3)

> **Excerpt dari [`00-Global/ERD-MASTER.md`](../00-Global/ERD-MASTER.md).**

```mermaid
erDiagram
    CHOUKAI_SCRIPT ||--|{ CHOUKAI_ROLE : "berperan"
    CHOUKAI_SCRIPT ||--|{ CHOUKAI_LINE : "berisi baris"
    CHOUKAI_SCRIPT ||--o{ QUESTION_ITEM : "soal dengar"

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
