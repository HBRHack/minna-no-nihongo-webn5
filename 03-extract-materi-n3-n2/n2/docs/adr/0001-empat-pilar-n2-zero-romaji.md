# ADR-0001: Isolasi Konteks JLPT N2 (4 Pilar Formal & Zero Romaji)

**Status:** Accepted (2026-11-26) | **Context:** `03-extract-materi-n3-n2/n2/`

## Decision
1. **Pemisahan Konten Ketat dari N3:** Meski memakai pola 4 pilar yang sama dengan N3, seluruh data `goi_kanji`, `bunpou`, `dokkai`, `choukai`, dan bank soal N2 terpisah penuh (fokus *kakikotoba*, *fukugoudoushi*, wacana argumentatif).
2. **Zero Romaji:** Sama dengan N3, melarang romaji di UI, recall, dan validator.
3. **Isolasi Storage & Port:** Memakai `jlpt_n2_*` dan port dev `8768` agar terpisah dari N5 (`8765`), N4 (`8766`), dan N3 (`8767`).
