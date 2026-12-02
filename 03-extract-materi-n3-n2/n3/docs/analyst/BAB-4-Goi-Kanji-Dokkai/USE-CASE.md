# Use Cases — BAB-4 Goi, Kanji & Dokkai (N3)

```mermaid
flowchart LR
    subgraph SYS["BAB-4 N3: Goi, Kanji & Dokkai"]
        UC12(["UC-012: Pelajari & Kuis 370 Kanji N3"])
        UC13(["UC-013: Flashcard Goi & Fukushi"])
        UC14(["UC-014: Kuis Recall Hiragana (Zero Romaji)"])
        UC15(["UC-015: Dokkai Reader + Setsuzokushi"])
    end
    Pelajar(["Pelajar N3"])
    Pelajar --- UC12
    Pelajar --- UC13
    Pelajar --- UC14
    Pelajar --- UC15
```

- **UC-012:** ±370 Kanji N3 (On/Kun, jukugo, kuis bacaan).
- **UC-013 & UC-014:** Flashcard & kuis Goi (kata abstrak, kata kerja majemuk `～出す`/`～切る`/`～直す`, *fukushi*) + Recall ketik Hiragana/Kanji tanpa romaji (`BR-152`–`BR-154`).
- **UC-015:** Dokkai Reader interaktif dengan highlight penanda kohesi (`したがって`, `ところが`, `つまり`), kalimat rujukan, & soal bacaan (`BR-155`).
