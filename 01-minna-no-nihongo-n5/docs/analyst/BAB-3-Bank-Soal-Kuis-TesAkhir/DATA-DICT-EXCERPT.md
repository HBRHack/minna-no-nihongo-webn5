# Data Dictionary Excerpt — BAB-3 Bank Soal, Kuis & Tes Akhir

> **Excerpt dari [`00-Global/DATA-DICT-MASTER.md`](../00-Global/DATA-DICT-MASTER.md) — sumber kebenaran ada di master.**

## Entities

### QUESTION_ITEM (`web/data/bank/bab-XX.json`)

| Attribute | Type | Required | Default | Validation | Description | Basis | Source |
|-----------|------|----------|---------|------------|-------------|-------|--------|
| id | string | Yes | — | regex `^b{bab}-{nn}$` | ID soal berurutan per bab | `observed` | `tools/validate-bank.mjs:75-76` |
| bab | int | Yes | — | `1..25` sesuai nama file | Nomor bab | `observed` | `tools/validate-bank.mjs:77` |
| type | string | Yes | `"mcq"` | literal `"mcq"` | Tipe pertanyaan | `observed` | `tools/validate-bank.mjs:81` |
| prompt | string | Yes | — | non-empty, unik per bab, JP check | Kalimat soal bahasa Jepang | `observed` | `tools/validate-bank.mjs:83,115-125` |
| promptRomaji | string | Yes | — | non-empty string | Transliterasi romaji prompt | `observed` | `tools/validate-bank.mjs:83-87` |
| sub | string | Yes | — | non-empty string | Instruksi / terjemahan Indonesia | `observed` | `tools/validate-bank.mjs:83-87` |
| options | array | Yes | — | length === 4, `{jp, romaji}`, `jp` unik | 4 opsi jawaban | `observed` | `tools/validate-bank.mjs:89-108` |
| answer | int | Yes | — | integer `0..3` | Indeks jawaban benar | `observed` | `tools/validate-bank.mjs:110-112` |
| explain | string | Yes | — | non-empty string | Penjelasan aturan tata bahasa | `observed` | `tools/validate-bank.mjs:83-87` |
| section | string | Conditional | — | `^[ABCD]\s+·` khusus Bab 17 | Filter 4 tema Bab 17 | `observed` | `tools/validate-bank.mjs:78-80` |

## Value Lists (Bab Ini)

| List | Allowed Values | Description | Source |
|------|----------------|-------------|--------|
| `FinalTimerMode` | `none`, `per_q`, `total_60` | Mode timer Tes Akhir | `web/app.js:145,176` |
| `FinalCorrectionMode` | `drill`, `end` | Koreksi langsung vs di akhir ujian | `web/app.js:148,179` |
