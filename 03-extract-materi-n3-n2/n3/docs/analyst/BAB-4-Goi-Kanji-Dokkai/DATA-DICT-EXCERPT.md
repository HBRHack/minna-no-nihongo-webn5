# Data Dictionary Excerpt — BAB-4 Goi, Kanji & Dokkai (N3)

> **Excerpt dari [`00-Global/DATA-DICT-MASTER.md`](../00-Global/DATA-DICT-MASTER.md).**

| Attribute | Type | Required | Default | Validation | Basis | Source |
|-----------|------|----------|---------|------------|-------|--------|
| passage.id | string | Yes | — | `dk_{n}` | `derived` | `03-extract-materi-n3-n2/README.md:23` |
| passage.genre | string | Yes | — | `opini \| email \| pengumuman \| grafik` | `derived` | `03-extract-materi-n3-n2/README.md:23` |
| passage.cohesionMarkers | string[] | Yes | `[]` | daftar *setsuzokushi* | `derived` | `03-extract-materi-n3-n2/n3/README.md:11` |
