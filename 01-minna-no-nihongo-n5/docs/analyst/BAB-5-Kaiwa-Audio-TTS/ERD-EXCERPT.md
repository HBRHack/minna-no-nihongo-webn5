# ERD Excerpt — BAB-5 Kaiwa & Audio TTS

> **Excerpt dari [`00-Global/ERD-MASTER.md`](../00-Global/ERD-MASTER.md) — sumber kebenaran ada di master.**

```mermaid
erDiagram
    KAIWA_DIALOG ||--|{ KAIWA_ROLE : "berperan"
    KAIWA_DIALOG ||--|{ KAIWA_LINE : "berisi baris"

    KAIWA_DIALOG {
        int bab PK,FK "1..25"
        string title "Judul kaiwa"
        string scene "Deskripsi adegan"
        json intro "Narator intro"
        json outro "Narator outro"
    }
    KAIWA_ROLE {
        int bab FK "Ref KAIWA_DIALOG.bab"
        string id PK "Slug tokoh"
        string name "Nama JP"
        string gender "male | female"
        string tempo "berwibawa | tenang | normal | lincah"
    }
    KAIWA_LINE {
        int bab FK "Ref KAIWA_DIALOG.bab"
        string speaker_id FK "Ref KAIWA_ROLE.id"
        string jp "Teks dialog"
        string tts "Override bacaan opsional"
        string romaji "Transliterasi"
        string id_trans "Terjemahan ID"
    }
```

## Cross-Chapter References

| Field | Points To | Chapter Owner | Notes |
|-------|-----------|---------------|-------|
| `KAIWA_DIALOG.bab` | `CHAPTER_MODULE.num` | `BAB-2` | 1 dialog per bab (`1..25`) |
| `APP_PREFERENCES.voice*` | `APP_PREFERENCES` | `BAB-1` | `speechRate`, `voiceSwapGender`, `voiceMaleURI`, `voiceFemaleURI` |

## Entity Details (Disalin Verbatim dari Master)

| Attribute | Type | Required | Default | Description | Basis | Source |
|-----------|------|----------|---------|-------------|-------|--------|
| kaiwa.intro / outro | object | Yes | — | `{ speaker, gender, tempo, jp, romaji, id }` | `observed` | `tools/validate-kaiwa.mjs:74-89` |
| kaiwa.roles | array | Yes | — | Minimal 2 peran `{ id, name, label, avatar, gender, tempo }` | `observed` | `tools/validate-kaiwa.mjs:107-133` |
| kaiwa.lines | array | Yes | — | Minimal 7 baris `{ speakerId, speaker, gender, jp, tts?, romaji, id, note? }` | `observed` | `tools/validate-kaiwa.mjs:135-187` |
