# Data Dictionary Excerpt — BAB-5 Choukai & Audio TTS (N3)

> **Excerpt dari [`00-Global/DATA-DICT-MASTER.md`](../00-Global/DATA-DICT-MASTER.md).**

| Attribute | Type | Required | Default | Validation | Basis | Source |
|-----------|------|----------|---------|------------|-------|--------|
| script.id | string | Yes | — | `ck_{n}` | `derived` | Blueprint N3 |
| script.type | string | Yes | `"dialog"` | `dialog \| monolog \| pengumuman` | `derived` | `03-extract-materi-n3-n2/README.md:24` |
| lines[].tts | string | Recommended | — | kana bersih untuk kontraksi lisan | `derived` | N5 `validate-kaiwa.mjs:151` |
| gender / tempo | string | Yes | — | `male\|female` / `berwibawa\|tenang\|normal\|lincah` | `derived` | N5 `validate-kaiwa.mjs:19,175` |
