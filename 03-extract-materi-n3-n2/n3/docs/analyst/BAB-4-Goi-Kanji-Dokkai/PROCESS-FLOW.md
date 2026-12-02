# Process Flows — BAB-4 Goi, Kanji & Dokkai (N3)

```mermaid
flowchart TD
    START(("Start")) --> G1{"Pilih Sub-Modul?"}
    G1 -->|"Kanji ±370"| K1["Filter Kanji -> Kuis On/Kun & Jukugo"]
    G1 -->|"Goi / Fukushi"| G2["Flip / MCQ / Recall Hiragana (Zero Romaji) -> markGoiCard()"]
    G1 -->|"Dokkai Reader"| D1["Tampilkan wacana + highlight setsuzokushi -> Jawab soal bacaan"]
    K1 --> END1(("End Simpan Progres"))
    G2 --> END1
    D1 --> END1
```
