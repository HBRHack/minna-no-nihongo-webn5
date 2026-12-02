# Use Cases — BAB-2 Bunpou Fungsi & Komparasi (N3)

```mermaid
flowchart LR
    subgraph SYS["BAB-2 N3: Bunpou Fungsi & Komparasi"]
        UC5(["UC-005: Jelajah 4 Pilar & Filter Fungsi/Buku"])
        UC6(["UC-006: Kartu Bunpou + Connection + Komparasi Mirip"])
        UC7(["UC-007: Toggle Furigana (<ruby>)"])
    end
    Pelajar(["Pelajar N3"])
    Pelajar --- UC5
    Pelajar --- UC6
    Pelajar --- UC7
```

- **UC-005:** Navigasi berdasarkan 5 fungsi Bunpou (`waktu`, `alasan`, `dugaan`, `pasif_kausatif`, `lisan`) & sumber buku (*Try!*, *SKM*, *Sou Matome*).
- **UC-006:** Menampilkan aturan sambungan (`connection`), nuansa register (`written`/`spoken`), contoh `{漢字|かな}`, dan panel komparasi pola mirip (`～わけだ` vs `～はずだ`).
- **UC-007:** Mengatur visibilitas `<rt>` furigana tanpa romaji (`BR-053`).
