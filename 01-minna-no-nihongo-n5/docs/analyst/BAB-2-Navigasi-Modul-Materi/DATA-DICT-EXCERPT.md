# Data Dictionary Excerpt — BAB-2 Navigasi, Modul & Materi

> **Excerpt dari [`00-Global/DATA-DICT-MASTER.md`](../00-Global/DATA-DICT-MASTER.md) — sumber kebenaran ada di master.**

## Entities

### CHAPTER_MODULE (`window.MNN_MODULES` + `window.BAB17_DATA`)

| Attribute | Type | Required | Default | Validation | Description | Basis | Source |
|-----------|------|----------|---------|------------|-------------|-------|--------|
| num | int | Yes | — | `1..25` | Nomor bab kurikulum | `observed` | `web/data/modul-01-05.js:7`, `web/app.js:28` |
| zone | string | Yes | — | Enum `ZoneCode` | Kategori skor tes lama | `observed` | `web/app.js:18-23` |
| title | string | Yes | — | non-empty string | Judul bab | `observed` | `web/app.js:31,1525` |
| cheatSheet | object | Yes | — | `{title, takeaway, tables[]}` | Rumus cepat kontekstual bab | `observed` | `web/app.js:39-65,1138` |
| isMergedBab17 | boolean | Conditional | `false` | `true` khusus Bab 17 | Flag penanda Lab Konjugasi Bab 17 | `observed` | `web/app.js:33` |

## Value Lists (Bab Ini)

| Code | Label | Description | Source |
|------|-------|-------------|--------|
| `red` | Zona Merah (0/4) | Rank 1 prioritas diagnostik | `web/app.js:19` |
| `orange` | Zona Oranye (1/4) | Rank 2 prioritas diagnostik | `web/app.js:20` |
| `amber` | Zona Kuning (2/4) | Rank 3 prioritas diagnostik | `web/app.js:21` |
| `green` | Zona Hijau (3–4/4) | Rank 4 prioritas diagnostik | `web/app.js:22` |
