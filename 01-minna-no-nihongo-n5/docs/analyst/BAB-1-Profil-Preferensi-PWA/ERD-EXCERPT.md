# ERD Excerpt — BAB-1 Profil, Preferensi & PWA

> **Excerpt dari [`00-Global/ERD-MASTER.md`](../00-Global/ERD-MASTER.md) — sumber kebenaran ada di master.**

```mermaid
erDiagram
    PROFILE_STORE ||--|{ PROFILE : "menyimpan"
    APP_PREFERENCES {
        boolean show_romaji "Default true"
        float speech_rate "0.75 | 1.0"
        string sort_mode "book | priority | null"
        string theme "dark | light"
        boolean voice_swap_gender "Swap M/F"
        string voice_male_uri "Override URI"
        string voice_female_uri "Override URI"
    }
    PROFILE_STORE {
        string active_id FK "ID profil aktif"
        json profiles_map "Map id -> PROFILE"
    }
    PROFILE {
        string id PK "default / p_ts"
        string name "Max 32 chars"
        string user_mode "teman | perbaikan"
    }
```

## Cross-Chapter References

| FK / Map Field | Points To | Chapter Owner | Relation | Notes |
|----------------|-----------|---------------|----------|-------|
| `PROFILE.chapters` | `CHAPTER_PROGRESS` | `BAB-3` | 1:N | Skor per bab |
| `PROFILE.wrongBank` | `WRONG_BANK_ENTRY` | `BAB-3` | 1:N | ID soal salah |
| `PROFILE.kotoba` | `KOTOBA_PROGRESS` | `BAB-4` | 1:1 | Progres kotoba |
| `APP_PREFERENCES.finalSetup` | `FINAL_SETUP` | `BAB-3` | 1:1 | Setup Tes Akhir |

## Entity Details (Disalin Verbatim dari Master)

### PROFILE_STORE & PROFILE (`mnn_profiles_v3`)

| Attribute | Type | Required | Default | Description | Basis | Source |
|-----------|------|----------|---------|-------------|-------|--------|
| active_id | string | Yes | `"default"` | ID profil aktif saat ini | `observed` | `web/app.js:302,324` |
| id | string | Yes | `"default"` / `p_{ts}` | Identifier unik profil | `observed` | `web/app.js:256,5715` |
| name | string | Yes | `"Belajar Saya"` | Nama tampilan profil (max 32 char) | `observed` | `web/app.js:257,322` |
| user_mode | string | Yes | `"teman"` | Mode tampilan (`teman` vs `perbaikan`) | `observed` | `web/app.js:258,311` |
| chapters | map | Yes | `{}` | Map `bab_num -> CHAPTER_PROGRESS` | `observed` | `web/app.js:259,1022` |
| wrong_bank | map | Yes | `{}` | Map `scope_key -> string[]` ID soal salah | `observed` | `web/app.js:264,958` |
| seen_bank_ids | map | Yes | `{}` | Map `bab_num -> string[]` ID soal sudah dilihat | `observed` | `web/app.js:265,1042` |
