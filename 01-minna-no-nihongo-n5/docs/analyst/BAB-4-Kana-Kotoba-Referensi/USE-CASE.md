# Use Cases — BAB-4 Kana, Kotoba & Referensi

```mermaid
flowchart LR
    subgraph SYS["BAB-4: Kana, Kotoba & Referensi"]
        UC12(["UC-012: Pelajari & Kuis Kana 46+46"])
        UC13(["UC-013: Latih Flashcard Kotoba Flip"])
        UC14(["UC-014: Kuis Kotoba MCQ, Emoji & Recall"])
        UC15(["UC-015: Buka 11 Referensi & Konverter"])
    end
    Pelajar(["Pelajar"])
    Pelajar --- UC12
    Pelajar --- UC13
    Pelajar --- UC14
    Pelajar --- UC15
```

## UC-012: Pelajari & Kuis Kana Dasar (46+46 & 40 Soal)
Menjelajahi tabel Hiragana/Katakana ber-audio `🔊`, aturan bunyi (`っ・ー・拗音`), huruf kembar, dan 40 soal kuis dengan filter per set.
**Provenance:** Basis: `observed` · Source: `web/app.js:2259-2495`, `web/data/kana-dasar.js:1-35`
- **Business Rules:** `BR-151`

## UC-013: Latih Flashcard Kotoba (Flip & Gelombang)
Memainkan kartu bolak-balik kosakata (1.174 kata), filter belum/sudah dikuasai, pencarian, dan auto-requeue kartu salah ke antrean sesi.
**Provenance:** Basis: `observed` · Source: `web/app.js:2621-2795,2868-3012`
- **Business Rules:** `BR-152` | **Entities:** `KOTOBA_ITEM`, `KOTOBA_PROGRESS`

## UC-014: Kuis Kotoba (MCQ, Emoji, Recall & Kuis Akhir)
Menguji kosakata lewat pilihan ganda JP↔ID, tebak emoji, ketik recall (`norm()`), serta Kuis Akhir campuran per bab.
**Provenance:** Basis: `observed` · Source: `web/app.js:2533-2811`
- **Business Rules:** `BR-153` (`[inferred]`), `BR-154`, `BR-155` | **Entities:** `KOTOBA_ITEM`, `KOTOBA_PROGRESS`

## UC-015: Referensi Tematik (11 Kategori) & Konverter Angka/Tanggal
Menampilkan 11 kategori referensi (`Sankou Goi`), konverter angka→Jepang (`numberToJapanese`), pilihan tanggal interaktif, dan 110 soal latihan.
**Provenance:** Basis: `observed` · Source: `web/app.js:3547-3900`, `web/data/referensi-minna.js:1-45`
- **Entities:** `REFERENCE_CATEGORY`, `QUESTION_ITEM`
