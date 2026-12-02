# Data Dictionary Excerpt — BAB-5 Kaiwa & Audio TTS

> **Excerpt dari [`00-Global/DATA-DICT-MASTER.md`](../00-Global/DATA-DICT-MASTER.md) — sumber kebenaran ada di master.**

## Entities

### KAIWA_DIALOG (`window.MNN_KAIWA[bab]`)

| Attribute | Type | Required | Default | Validation | Description | Basis | Source |
|-----------|------|----------|---------|------------|-------------|-------|--------|
| bab | int | Yes | — | `1..25` | Nomor bab kaiwa | `observed` | `tools/validate-kaiwa.mjs:101` |
| title | string | Yes | — | non-empty string | Judul percakapan | `observed` | `tools/validate-kaiwa.mjs:102` |
| scene | string | Yes | — | non-empty string | Konteks adegan | `observed` | `tools/validate-kaiwa.mjs:103` |
| intro / outro | object | Yes | — | `{speaker, gender, tempo?, jp, romaji, id}` | Narasi pembuka/penutup CD | `observed` | `tools/validate-kaiwa.mjs:74-89,104-105` |
| roles | array | Yes | — | length >= 2, unique `id`, valid `gender`/`tempo` | Daftar tokoh dialog | `observed` | `tools/validate-kaiwa.mjs:107-133` |
| lines | array | Yes | — | length >= 7, unique `jp`, valid `speakerId` | Baris dialog terurut | `observed` | `tools/validate-kaiwa.mjs:135-187` |
| tips | array | Yes | — | length >= 2, non-empty strings | Tips budaya/percakapan | `observed` | `tools/validate-kaiwa.mjs:195-203` |

## Value Lists (Bab Ini)

| List | Allowed Values | Description | Source |
|------|----------------|-------------|--------|
| `Gender` | `male`, `female` | Validator Kaiwa wajib `male` atau `female` | `tools/validate-kaiwa.mjs:83,126,175` |
| `TempoKeys` | `berwibawa`, `tenang`, `normal`, `lincah` | Faktor kecepatan bicara per tokoh | `tools/validate-kaiwa.mjs:19`, `web/app.js:587-598` |
