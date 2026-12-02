# Data Dictionary Excerpt — BAB-1 Profil, Preferensi & PWA (N3)

> **Excerpt dari [`00-Global/DATA-DICT-MASTER.md`](../00-Global/DATA-DICT-MASTER.md).**

| Attribute | Type | Required | Default | Validation | Basis | Source |
|-----------|------|----------|---------|------------|-------|--------|
| showFurigana | boolean | Yes | `true` | boolean | `derived` | `03-extract-materi-n3-n2/README.md:5` |
| speechRate | number | Yes | `1.0` | `0.75 \| 1.0` | `derived` | N5 `web/app.js:217` |
| choukaiBlindMode | boolean | Yes | `true` | boolean | `derived` | Blueprint N3 |
