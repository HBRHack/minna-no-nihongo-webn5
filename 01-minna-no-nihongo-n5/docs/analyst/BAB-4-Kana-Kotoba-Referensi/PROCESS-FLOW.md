# Process Flows — BAB-4 Kana, Kotoba & Referensi

## PF-008: Siklus Flashcard Kotoba, Auto-Requeue & Recall

**Trigger:** Pelajar membuka menu Kotoba atau tab Kotoba pada suatu bab (`openKotobaFlashcard()`).
**Goal:** Menyortir kosakata belum dikuasai, memproses aksi *Sudah Hafal* / *Perlu Ulang*, dan menyimpan progres ke `profile.kotoba`.

```mermaid
flowchart TD
    START(("Start")) --> S1["[1] getKotobaPool(scope) + filter mode (flip/quiz/recall/final)"]
    S1 --> S2["[2] Tampilkan kartu / soal aktif"]
    S2 --> G1{"Tipe mode?"}
    G1 -->|"recall"| R1["submitKotobaRecall(): norm() cocokkan accepted forms"]
    G1 -->|"quiz / final"| Q1["prepareKotobaMcqOptions() & pilih opsi"]
    G1 -->|"flip"| F1["Tandai Hafal (known=true) atau Ulang (known=false)"]
    R1 --> S3["[3] markKotobaCard(known)"]
    Q1 --> S3
    F1 --> S3
    S3 --> G2{"!known & flip & autoRequeue & cnt < 2?"}
    G2 -->|"Ya"| S4["Sisipkan ulang kartu di idx + 4"]
    G2 -->|"Tidak"| S5["Lanjut ke kartu berikutnya / simpan skor bab"]
    S4 --> S2
    S5 --> END1(("End"))
```
