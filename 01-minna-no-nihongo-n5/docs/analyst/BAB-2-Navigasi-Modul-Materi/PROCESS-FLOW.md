# Process Flows — BAB-2 Navigasi, Modul & Materi

## PF-003: Navigasi Bab, Filter Zona & Toggle Romaji

**Trigger:** Pelajar memilih chip filter, mengklik kartu bab, atau menekan toggle Romaji.
**Goal:** Merender daftar bab sesuai mode/filter dan menampilkan materi atau modal Rumus Cepat yang tepat.

```mermaid
flowchart TD
    START(("Start")) --> A1["[1] getSortedChapters() urut buku atau rank zona"]
    A1 --> A2["[2] Filter zona (all | 1-12 | 13-25 | done >=80% | todo)"]
    A2 --> A3["[3] Klik bab -> openChapter(num, tab)"]
    A3 --> G1{"num === 17?"}
    G1 -->|"Ya"| M1["[4a] Render Lab Konjugasi BAB17_DATA + 5 poin materi"]
    G1 -->|"Tidak"| M2["[4b] Render Rumus Cepat + Poin Bunpou + Kosakata"]
    M1 --> END1(("End"))
    M2 --> END1
```
