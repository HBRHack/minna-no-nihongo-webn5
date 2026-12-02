# 07 — Vertical Slice Web: Peta Bab 26–50, Furigana Parser, & Lab Konjugasi N4

**What to build:** UI Desktop/PC untuk peta Bab 26–50 dengan filter blok (`26-37`, `38-50`, `done ≥80%`, `todo`), tampilan materi hasil `modul-*.js` yang sudah dibangun per paket 5 bab (Isu 02–06), **Furigana Toggle (`readingAid`: `furigana | kanji_only | romaji`)**, modal Rumus Cepat, serta **Lab Konjugasi Lanjutan N4** (Potensial, Maksud, Perintah/Larangan, `ば`, Pasif, Kausatif, Keigo). *(Catatan ADR-0003: Materi lengkap, Lab, & Rumus Cepat khusus PC/Desktop; tidak dimuat di `/mobile/`.)*

**Blocked by:** 01 — Foundation: N4 PWA Shell, Storage Namespace, & Test Seams; minimal Paket Blok 1 (02) Tahap 2 untuk data awal.

**Status:** resolved

- [x] Parser `{Kanji|kana}` men-escape HTML mentah sebelum membentuk tag `<ruby>...<rt>...</rt></ruby>`, dan `readingAid` mengganti tampilan `<rt>` serta `.romaji` secara instan
- [x] Overview & sidebar menampilkan seluruh Bab 26–50 dengan filter blok, indikator tuntas (`bestPct >= 80`), dan materi lengkap per bab
- [x] Lab Konjugasi N4 interaktif tersedia untuk bab konjugasi inti beserta audio contoh per bentuk turunan
- [x] Unit test pada seam domain memverifikasi parser `<ruby>` (termasuk input XSS) dan sorting/filter bab
