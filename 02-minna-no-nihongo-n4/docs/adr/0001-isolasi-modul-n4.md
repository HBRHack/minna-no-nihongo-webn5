# ADR-0001: Isolasi Modul, Storage, dan Transisi Furigana JLPT N4

**Status:** Accepted (2026-11-26) | **Context:** `02-minna-no-nihongo-n4/`

## Decision
1. **Isolasi Penuh Konten & Storage:** N4 memakai namespace `mnn_n4_*`, port `8766`, dan bank soal 100% JSON→JS (`bab-26..50.json`), terpisah total dari N5 (`mnn_*`, `8765`).
2. **Transisi Furigana:** Mengganti `showRomaji` N5 menjadi `readingAid` (`furigana | kanji_only | romaji`) dan mengganti modul Kana N5 dengan Kanji Inti N4.
3. **Perbaikan Utang Teknis N5:** Menghapus precache ganda `.json+.js` di `sw.js`, menyatukan `upsertBestScore()`, dan mewajibkan strip furigana sebelum TTS.
