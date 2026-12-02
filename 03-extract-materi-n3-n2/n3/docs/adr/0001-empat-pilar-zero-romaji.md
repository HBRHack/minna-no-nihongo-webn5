# ADR-0001: Arsitektur 4 Pilar JLPT N3 & Kebijakan Zero Romaji

**Status:** Accepted (2026-11-26) | **Context:** `03-extract-materi-n3-n2/n3/`

## Decision
1. **Struktur Non-Bab (4 Pilar):** Mengganti model 25 bab Minna no Nihongo dengan 4 pilar (`goi_kanji`, `bunpou`, `dokkai`, `choukai`) + tag `sourceBook` dan panel komparasi pola mirip.
2. **Zero Romaji:** Menghapus seluruh atribut `romaji`/`promptRomaji` dari UI, kuis recall, dan validator CLI; hanya mendukung toggle `showFurigana` (`<ruby>`).
3. **Isolasi Storage & Port:** Memakai `jlpt_n3_*` dan port dev `8767` agar terpisah dari N5 (`8765`), N4 (`8766`), dan N2 (`8768`).
