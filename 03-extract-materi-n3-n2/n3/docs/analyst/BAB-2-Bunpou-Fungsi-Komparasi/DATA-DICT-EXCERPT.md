# Data Dictionary Excerpt — BAB-2 Bunpou Fungsi & Komparasi (N3)

> **Excerpt dari [`00-Global/DATA-DICT-MASTER.md`](../00-Global/DATA-DICT-MASTER.md).**

| Attribute | Type | Required | Default | Validation | Basis | Source |
|-----------|------|----------|---------|------------|-------|--------|
| id | string | Yes | — | `bp_n3_{n}` | `derived` | `03-extract-materi-n3-n2/n3/README.md:10` |
| categoryId | string | Yes | — | `waktu \| alasan \| dugaan \| pasif_kausatif \| lisan \| lainnya` | `derived` | `03-extract-materi-n3-n2/n3/README.md:10` |
| connection | string | Yes | — | non-empty | `derived` | `03-extract-materi-n3-n2/README.md:22` |
| register | string | Yes | `"both"` | `written \| spoken \| both` | `derived` | `03-extract-materi-n3-n2/README.md:22` |
