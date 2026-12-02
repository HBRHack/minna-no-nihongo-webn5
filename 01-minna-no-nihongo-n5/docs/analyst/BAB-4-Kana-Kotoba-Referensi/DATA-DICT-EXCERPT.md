# Data Dictionary Excerpt — BAB-4 Kana, Kotoba & Referensi

> **Excerpt dari [`00-Global/DATA-DICT-MASTER.md`](../00-Global/DATA-DICT-MASTER.md) — sumber kebenaran ada di master.**

## Entities

### KOTOBA_ITEM (`window.MNN_KOTOBA[bab]`) & KOTOBA_PROGRESS (`profile.kotoba`)

| Attribute | Type | Required | Default | Validation | Description | Basis | Source |
|-----------|------|----------|---------|------------|-------------|-------|--------|
| id | string | Yes | — | unique (`k{bab}_{n}`) | ID kartu kosakata | `observed` | `web/data/kotoba-1-25.js:5` |
| kana | string | Yes | — | non-empty string | Bacaan hiragana/katakana | `observed` | `web/data/kotoba-1-25.js:11` |
| kanji | string | Yes | `""` | string | Penulisan Kanji (opsional di N5) | `observed` | `web/data/kotoba-1-25.js:12` |
| kotobaEmojiSize | string | Yes | `"large"` | `large \| normal \| off` | Ukuran emoji pada kartu Kotoba | `observed` | `web/app.js:219,237` |
| kotobaRomajiMode | string | Yes | `"on"` | `on \| back \| off` | Aturan tampil romaji di flashcard | `observed` | `web/app.js:220,238` |
| kotobaQuizCount | int | Yes | `20` | `1..50` | Jumlah soal per sesi kuis kotoba | `observed` | `web/app.js:195-198,239` |
| kotobaBatchSize | string | Yes | `"5"` | `5 \| 10 \| 15 \| all` | Ukuran gelombang kartu flip | `observed` | `web/app.js:200-203,240` |

## Value Lists (Bab Ini)

| List | Allowed Values | Description | Source |
|------|----------------|-------------|--------|
| `KotobaMode` | `flip`, `quiz`, `recall`, `final` | Mode latihan Kotoba | `web/app.js:354` |
| `KotobaDir` | `jp2id`, `id2jp`, `emoji` | Arah pertanyaan kuis | `web/app.js:355` |
