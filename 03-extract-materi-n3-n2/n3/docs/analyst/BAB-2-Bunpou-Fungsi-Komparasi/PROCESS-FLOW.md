# Process Flows — BAB-2 Bunpou Fungsi & Komparasi (N3)

```mermaid
flowchart TD
    START(("Start")) --> A1["[1] Filter kategori fungsi Bunpou & sourceBook"]
    A1 --> A2["[2] Render daftar BUNPOU_PATTERN dengan badge connection & register"]
    A2 --> G1{"Pilih tab Komparasi?"}
    G1 -->|"Ya"| C1["[3a] Tampilkan PATTERN_COMPARISON side-by-side"]
    G1 -->|"Tidak"| C2["[3b] Tampilkan contoh kalimat <ruby> + audio TTS"]
    C1 --> END1(("End"))
    C2 --> END1
```
