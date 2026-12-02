# Data Dictionary Excerpt — BAB-3 Bank Soal & Tryout JLPT (N3)

> **Excerpt dari [`00-Global/DATA-DICT-MASTER.md`](../00-Global/DATA-DICT-MASTER.md).**

| Attribute | Type | Required | Default | Validation | Basis | Source |
|-----------|------|----------|---------|------------|-------|--------|
| id | string | Yes | — | `^n3_[a-z]+_\d{2,}$` | `derived` | Adaptasi N5 `validate-bank.mjs` |
| pilar | string | Yes | — | `goi_kanji \| bunpou \| dokkai \| choukai` | `derived` | `03-extract-materi-n3-n2/README.md:19-24` |
| prompt | string | Yes | — | non-empty, JP check (tanpa `promptRomaji`) | `derived` | `03-extract-materi-n3-n2/README.md:5` |
| options | array | Yes | — | length === 4, unik | `derived` | N5 `validate-bank.mjs:89` |
