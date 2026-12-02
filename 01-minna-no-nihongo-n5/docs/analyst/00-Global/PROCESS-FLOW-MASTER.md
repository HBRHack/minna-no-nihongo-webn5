# Process Flows — Master (Lintas Chapter)

> **Notasi proyek (GLOBAL-00):** mengacu pada [`NOTATION.md`](NOTATION.md) — 100% Mermaid JS.

Peta rantai proses bisnis lintas modul pada Studio Minna no Nihongo I (N5).

## Index Proses

| ID | Proses | Chapter | Trigger | UC Terkait | Detail |
|----|--------|---------|---------|------------|--------|
| PF-001 | Bootstrap Aplikasi, Migrasi Profil, & PWA Cache | `BAB-1-Profil-Preferensi-PWA` | Halaman dibuka (`DOMContentLoaded`) | UC-001, UC-002 | [PROCESS-FLOW.md](../BAB-1-Profil-Preferensi-PWA/PROCESS-FLOW.md#pf-001) |
| PF-002 | Export, Import, & Reset Cadangan Profil JSON | `BAB-1-Profil-Preferensi-PWA` | User klik Export / Import / Reset | UC-003, UC-004 | [PROCESS-FLOW.md](../BAB-1-Profil-Preferensi-PWA/PROCESS-FLOW.md#pf-002) |
| PF-003 | Navigasi Bab, Filter Zona, & Toggle Romaji | `BAB-2-Navigasi-Modul-Materi` | Pilih bab / filter / toggle | UC-005, UC-006, UC-007 | [PROCESS-FLOW.md](../BAB-2-Navigasi-Modul-Materi/PROCESS-FLOW.md#pf-003) |
| PF-004 | Siklus Kuis Bab Anti-Duplikat & Wrong Bank | `BAB-3-Bank-Soal-Kuis-TesAkhir` | Buka tab Kuis Bab | UC-008, UC-009 | [PROCESS-FLOW.md](../BAB-3-Bank-Soal-Kuis-TesAkhir/PROCESS-FLOW.md#pf-004) |
| PF-005 | Build & Validasi Bank Soal / Kaiwa via CLI | `BAB-3-Bank-Soal-Kuis-TesAkhir` | Maintainer ubah JSON / JS | UC-011, UC-018 | [PROCESS-FLOW.md](../BAB-3-Bank-Soal-Kuis-TesAkhir/PROCESS-FLOW.md#pf-005) |
| PF-006 | Pemutaran Kaiwa Auto-Play & 3-Layer Voice Router | `BAB-5-Kaiwa-Audio-TTS` | Klik Putar Kaiwa / tombol `🔊` | UC-016, UC-017 | [PROCESS-FLOW.md](../BAB-5-Kaiwa-Audio-TTS/PROCESS-FLOW.md#pf-006) |
| PF-007 | Eksekusi Tes Akhir Gabungan Lintas Bab & Exit Guard | `00-Global` (lintas modul) | Klik Tes Akhir (1–25) | UC-010 | [Detail di berkas ini](#pf-007) |
| PF-008 | Siklus Flashcard Kotoba, Auto-Requeue & Recall | `BAB-4-Kana-Kotoba-Referensi` | Buka Kotoba Flashcard / Kuis | UC-013, UC-014 | [PROCESS-FLOW.md](../BAB-4-Kana-Kotoba-Referensi/PROCESS-FLOW.md#pf-008) |

## Process Relationship Map (Lintas Chapter)

```mermaid
flowchart LR
    PF1["PF-001: Bootstrap & Profil (BAB-1)"] -->|"memuat preferensi"| PF3["PF-003: Navigasi & Materi (BAB-2)"]
    PF1 -->|"memuat progres"| PF4["PF-004: Kuis Bab & Wrong Bank (BAB-3)"]
    PF5["PF-005: CLI Build & Validate (BAB-3)"] -->|"menghasilkan bank JS"| PF4
    PF5 -->|"menyuplai pool JSON"| PF7["PF-007: Tes Akhir Lintas Bab (00-Global)"]
    PF3 -->|"pindah tab Kaiwa / klik audio"| PF6["PF-006: Kaiwa & Voice Router (BAB-5)"]
    PF4 -->|"rekam skor per bab"| PF7
    PF1 -->|"cadangkan seluruh state"| PF2["PF-002: Backup/Restore JSON (BAB-1)"]
```

## PF-007: Eksekusi Tes Akhir Gabungan Lintas Bab & Exit Guard

**Trigger:** Pelajar membuka menu *Tes Akhir (1–25)* (`openFinalExam()` — `web/app.js:4154`).
**Goal:** Menjalankan ujian acak lintas bab (maks 250 soal, maks 10 soal/bab) dengan proteksi keluar (`beforeunload` + `exitExamModal`) dan menyimpan skor terbaik ke `profile.finalExam`.
**Actors:** Pelajar, Sistem UI (`web/app.js`), Bank Pool Loader (`fetch` JSON → fallback `BANK_Q` / `ALL_CHAPTERS`).

### Flow

```mermaid
flowchart TD
    subgraph LANE_USER["Pelajar"]
        U1["[1] Pilih bab, kuota/total, timer, mode koreksi"]
        U2["[4] Jawab soal (MCQ / Ketik) & navigasi"]
        U3["[6] Klik menu lain saat ujian aktif"]
        U4{"Konfirmasi keluar?"}
    end
    subgraph LANE_SYS["Sistem Tes Akhir (app.js)"]
        S1["[2] validateFinalSetup() cek batas 1..250 & max 10/bab"]
        G1{"Valid?"}
        S2["[3] loadChapterBankPool() + allocateFinalExamCounts() + shuffle"]
        S3["[5] Evaluasi jawaban & update finalSession"]
        S4["[7] guardFinalExamExit() buka exitExamModal"]
        S5["[8] finishFinalExam() simpan skor & wrongBank"]
    end

    START(("Start")) --> U1
    U1 --> S1
    S1 --> G1
    G1 -->|"Tidak"| U1
    G1 -->|"Ya"| S2
    S2 --> U2
    U2 --> S3
    S3 -->|"selesai"| S5
    U2 -.->|"navigasi keluar"| U3
    U3 --> S4
    S4 --> U4
    U4 -->|"Batal (Stay)"| U2
    U4 -->|"Ya Keluar"| END1(("End Batal"))
    S5 --> END2(("End Simpan Skor"))
```
