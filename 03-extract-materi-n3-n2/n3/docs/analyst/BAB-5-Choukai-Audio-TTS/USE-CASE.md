# Use Cases — BAB-5 Choukai & Audio TTS (N3)

```mermaid
flowchart LR
    subgraph SYS["BAB-5 N3: Choukai & Audio TTS"]
        UC16(["UC-016: Putar Choukai Blind Mode & Kontraksi"])
        UC17(["UC-017: 3-Layer Voice Router + Furigana Strip"])
        UC18(["UC-018: Validasi Choukai CLI"])
    end
    Pelajar(["Pelajar N3"])
    Maintainer(["Maintainer CLI"])
    Pelajar --- UC16
    Maintainer --- UC18
    UC16 -.->|"&lt;&lt;include&gt;&gt;"| UC17
```

- **UC-016..UC-018:** Mengadaptasi pemutar Kaiwa N5 menjadi **Choukai N3** (dialog/pengumuman kantor, *Blind Mode* sembunyikan transkrip saat dengar awal, catatan kontraksi lisan `～ちゃう`/`～なきゃ`, dan `validate-choukai.mjs` tanpa `romaji`).
