# Process Flows — Master (JLPT N3)

> **Acuan Referensi:** `01-minna-no-nihongo-n5/docs/analyst/00-Global/PROCESS-FLOW-MASTER.md`

| ID | Proses | Chapter | Trigger | UC Terkait |
|----|--------|---------|---------|------------|
| PF-001 | Bootstrap Aplikasi, Profil `jlpt_n3_*`, & PWA Cache | `BAB-1-Profil-Preferensi-PWA` | `DOMContentLoaded` | `UC-001`, `UC-002` |
| PF-002 | Export, Import, & Reset Backup JSON N3 | `BAB-1-Profil-Preferensi-PWA` | Klik Export/Import/Reset | `UC-003`, `UC-004` |
| PF-003 | Jelajah Bunpou per Fungsi, Connection, & Komparasi Pola Mirip | `BAB-2-Bunpou-Fungsi-Komparasi` | Pilih kategori / toggle Furigana | `UC-005` – `UC-007` |
| PF-004 | Siklus Kuis Pilar Anti-Duplikat & Wrong Bank | `BAB-3-Bank-Soal-Tryout-JLPT` | Buka kuis pilar | `UC-008`, `UC-009` |
| PF-005 | Build & Validasi Bank Soal / Choukai N3 CLI | `BAB-3-Bank-Soal-Tryout-JLPT` | Ubah JSON / JS | `UC-011`, `UC-018` |
| PF-006 | Pemutaran Choukai (Blind Mode) & 3-Layer Voice Router | `BAB-5-Choukai-Audio-TTS` | Putar audio Choukai | `UC-016`, `UC-017` |
| PF-007 | Eksekusi Tryout Simulasi 3 Seksi JLPT N3 & Exit Guard | `00-Global` | Klik Tryout JLPT N3 | `UC-010` |
| PF-008 | Flashcard Kanji/Goi (Zero Romaji) & Dokkai Reader | `BAB-4-Goi-Kanji-Dokkai` | Buka Kanji/Goi/Dokkai | `UC-012` – `UC-015` |

```mermaid
flowchart LR
    PF1["PF-001: Bootstrap jlpt_n3_* (BAB-1)"] --> PF3["PF-003: Bunpou Fungsi & Komparasi (BAB-2)"]
    PF1 --> PF8["PF-008: Kanji, Goi & Dokkai (BAB-4)"]
    PF5["PF-005: CLI Build/Validate N3 (BAB-3)"] --> PF4["PF-004: Kuis Pilar (BAB-3)"]
    PF5 --> PF7["PF-007: Tryout 3 Seksi (00-Global)"]
    PF1 --> PF6["PF-006: Choukai Blind Mode & TTS (BAB-5)"]
```
