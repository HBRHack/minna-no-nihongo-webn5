# Data Dictionary — JLPT N3 Learning Studio

> **Acuan Referensi:** `01-minna-no-nihongo-n5/docs/analyst/00-Global/DATA-DICT-MASTER.md`

## Entities (Kontrak Siap Ngoding — Zero Romaji)

### APP_PREFERENCES (`jlpt_n3_prefs_v1`)

| Attribute | Type | Required | Default | Validation | Description | Basis | Source |
|-----------|------|----------|---------|------------|-------------|-------|--------|
| showFurigana | boolean | Yes | `true` | boolean | Toggle `<rt>` pada `<ruby>` (tanpa romaji) | `derived` | `03-extract-materi-n3-n2/README.md:5` |
| speechRate | number | Yes | `1.0` | `0.75 \| 1.0` | Kecepatan TTS | `derived` | N5 `web/app.js:217` |
| theme | string | Yes | `"dark"` | `dark \| light` | Kunci `jlpt_n3_theme_mode_v1` | `derived` | N5 `web/app.js:14` |
| choukaiBlindMode | boolean | Yes | `true` | boolean | Sembunyikan transkrip saat putar pertama Choukai | `derived` | Blueprint N3 |

### BUNPOU_PATTERN (`window.JLPT_N3_BUNPOU`)

| Attribute | Type | Required | Default | Validation | Description | Basis | Source |
|-----------|------|----------|---------|------------|-------------|-------|--------|
| id | string | Yes | — | `bp_n3_{n}` | ID pola tata bahasa | `derived` | `03-extract-materi-n3-n2/n3/README.md:10` |
| categoryId | string | Yes | — | Enum `BunpouCategory` | Grup fungsi pola | `derived` | `03-extract-materi-n3-n2/n3/README.md:10` |
| pattern | string | Yes | — | non-empty | Nama pola (mis. `～おかげで`) | `derived` | `03-extract-materi-n3-n2/n3/README.md:10` |
| connection | string | Yes | — | non-empty | Aturan sambung (`V-辞書形 / N+の`) | `derived` | `03-extract-materi-n3-n2/README.md:22` |
| register | string | Yes | `"both"` | Enum `RegisterType` | Lisan / Tulisan / Keduanya | `derived` | `03-extract-materi-n3-n2/README.md:22` |
| sourceBook | string | No | `""` | string | Sumber buku (*Try!*, *SKM*, *Sou Matome*) | `derived` | `03-extract-materi-n3-n2/README.md:3` |

### QUESTION_ITEM (`web/data/bank/n3-{pilar}.json`)

| Attribute | Type | Required | Default | Validation | Description | Basis | Source |
|-----------|------|----------|---------|------------|-------------|-------|--------|
| id | string | Yes | — | `^n3_[a-z]+_\d{2,}$` | ID soal unik | `derived` | Adaptasi N5 `validate-bank.mjs` |
| pilar | string | Yes | — | Enum `PilarN3` | Pilar JLPT pemilik soal | `derived` | `03-extract-materi-n3-n2/README.md:19-24` |
| category | string | Yes | — | non-empty | Subtopik / `passageId` / `scriptId` | `derived` | Blueprint N3 |
| type | string | Yes | `"mcq"` | `"mcq"` | Tipe soal | `derived` | N5 `validate-bank.mjs:81` |
| prompt | string | Yes | — | non-empty, JP check, `{漢字\|かな}` | Teks soal (tanpa `promptRomaji`) | `derived` | `03-extract-materi-n3-n2/README.md:5` |
| options | array | Yes | — | length === 4, `{ jp }`, unik | 4 opsi teks Jepang/Indonesia | `derived` | N5 `validate-bank.mjs:89` |
| answer | int | Yes | — | `0..3` | Indeks jawaban benar | `derived` | N5 `validate-bank.mjs:110` |
| explain | string | Yes | — | non-empty | Pembahasan arti & nuansa | `derived` | N5 `validate-bank.mjs:83` |

## Value Lists (Acuan Gate #6)

| List | Allowed Values | Description |
|------|----------------|-------------|
| `PilarN3` | `goi_kanji`, `bunpou`, `dokkai`, `choukai` | 4 Pilar resmi JLPT N3 |
| `BunpouCategory` | `waktu`, `alasan`, `dugaan`, `pasif_kausatif`, `lisan`, `lainnya` | Pengelompokan fungsi tata bahasa N3 |
| `RegisterType` | `written`, `spoken`, `both` | Nuansa register tulisan vs lisan |
| `DokkaiGenre` | `opini`, `email`, `pengumuman`, `grafik` | Jenis teks bacaan N3 |
| `ChoukaiType` | `dialog`, `monolog`, `pengumuman` | Format audio Choukai N3 |
| `TempoKeys` / `Gender` | `berwibawa\|tenang\|normal\|lincah` / `male\|female` | Konsisten dengan Voice Router N5 |
