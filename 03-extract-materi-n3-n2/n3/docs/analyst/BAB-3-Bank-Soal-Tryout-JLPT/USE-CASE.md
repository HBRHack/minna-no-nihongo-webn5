# Use Cases — BAB-3 Bank Soal & Tryout JLPT (N3)

```mermaid
flowchart LR
    subgraph SYS["BAB-3 N3: Bank Soal & Tryout JLPT"]
        UC8(["UC-008: Kuis Pilar N3 Unseen-First"])
        UC9(["UC-009: Wrong Bank & Seen History"])
        UC10(["UC-010: Tryout Simulasi JLPT N3 3 Seksi"])
        UC11(["UC-011: Build & Validasi Bank N3 CLI"])
    end
    Pelajar(["Pelajar N3"])
    Maintainer(["Maintainer CLI"])
    Pelajar --- UC8
    Pelajar --- UC9
    Pelajar --- UC10
    Maintainer --- UC11
```

- **UC-008..UC-011:** Kuis per pilar (`goi_kanji`, `bunpou`, `dokkai`, `choukai`), `wrongBank`, Tryout Simulasi 3 Seksi JLPT N3, dan CLI `validate-bank.mjs` tanpa mewajibkan `promptRomaji` (`BR-101`–`BR-106`).
