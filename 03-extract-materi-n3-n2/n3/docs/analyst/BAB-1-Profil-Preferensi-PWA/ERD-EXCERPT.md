# ERD Excerpt — BAB-1 Profil, Preferensi & PWA (N3)

> **Excerpt dari [`00-Global/ERD-MASTER.md`](../00-Global/ERD-MASTER.md).**

```mermaid
erDiagram
    PROFILE_STORE ||--|{ PROFILE : "menyimpan"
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
        boolean choukai_blind_mode "Sembunyikan teks"
    }
```
