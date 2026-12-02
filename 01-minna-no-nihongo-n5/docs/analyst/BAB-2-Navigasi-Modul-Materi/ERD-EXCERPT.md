# ERD Excerpt — BAB-2 Navigasi, Modul & Materi

> **Excerpt dari [`00-Global/ERD-MASTER.md`](../00-Global/ERD-MASTER.md) — sumber kebenaran ada di master.**

```mermaid
erDiagram
    CHAPTER_MODULE {
        int num PK "1..25"
        string zone "red | orange | amber | green"
        string old_score "e.g. 0/4 .. 4/4"
        string title "Judul bab"
        int bank_size "50 | 75 | 100"
    }
```

## Cross-Chapter References

| Entity | Related To | Chapter Owner | Notes |
|--------|------------|---------------|-------|
| `CHAPTER_MODULE` | `CHAPTER_PROGRESS`, `QUESTION_ITEM` | `BAB-3` | Skor & bank soal per bab |
| `CHAPTER_MODULE` | `KOTOBA_ITEM` | `BAB-4` | Kosakata per bab |
| `CHAPTER_MODULE` | `KAIWA_DIALOG` | `BAB-5` | Naskah kaiwa per bab |

## Entity Details (Disalin Verbatim dari Master)

| Attribute | Type | Required | Default | Description | Basis | Source |
|-----------|------|----------|---------|-------------|-------|--------|
| num | int | Yes | — | Nomor bab (`1..25`) | `observed` | `web/data/modul-01-05.js:7`, `web/app.js:28` |
| zone | string | Yes | — | Zona diagnostik (`red` / `orange` / `amber` / `green`) | `observed` | `web/app.js:18-23` |
