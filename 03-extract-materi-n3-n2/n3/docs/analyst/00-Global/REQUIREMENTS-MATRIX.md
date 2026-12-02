# Requirements Matrix — Master (JLPT N3)

> **Acuan Referensi:** `01-minna-no-nihongo-n5/docs/analyst/00-Global/REQUIREMENTS-MATRIX.md`

| ID | Requirement | Chapter | Use Case | Business Rules | Basis | Source (Acuan) | Status |
|----|-------------|---------|----------|----------------|-------|----------------|--------|
| FR-001 | Global state & keyboard shortcuts N3 | `00-Global` | UC-001, UC-008, UC-010 | BR-001 | `derived` | N5 `FR-001` | Confirmed |
| FR-002 | PWA offline & `serve.py` port `8767` | `BAB-1-Profil-Preferensi-PWA` | UC-001 | BR-001 | `derived` | N5 `FR-002` | Confirmed |
| FR-003 | Config Netlify + CSP header | `BAB-1-Profil-Preferensi-PWA` | UC-001 | BR-001 | `derived` | N5 `FR-003` | Pending |
| FR-004 | Multi-profil `jlpt_n3_profiles_v1` | `BAB-1-Profil-Preferensi-PWA` | UC-002 | BR-002, BR-003 | `derived` | N5 `FR-004` | Confirmed |
| FR-005 | Export/Import JSON v1 N3 | `BAB-1-Profil-Preferensi-PWA` | UC-003 | BR-004 | `derived` | N5 `FR-005` | Confirmed |
| FR-006 | Reset progres 2-step | `BAB-1-Profil-Preferensi-PWA` | UC-004 | BR-005 | `derived` | N5 `FR-006` | Confirmed |
| FR-007 | Tema, TTS rate, & toggle `showFurigana` (Zero Romaji) | `BAB-1-Profil-Preferensi-PWA` | UC-002, UC-007 | BR-003, BR-053 | `derived` | N3 README:5 | Confirmed |
| FR-008 | Peta 4 Pilar N3 & filter fungsi/sumber buku | `BAB-2-Bunpou-Fungsi-Komparasi` | UC-005 | BR-051, BR-052 | `derived` | N3 README:10 | Confirmed |
| FR-009 | Kartu Bunpou + Connection + Register + `<ruby>` | `BAB-2-Bunpou-Fungsi-Komparasi` | UC-006 | BR-053 | `derived` | `03-extract-materi-n3-n2/README.md:22` | Confirmed |
| FR-010 | Panel Komparasi Pola Mirip | `BAB-2-Bunpou-Fungsi-Komparasi` | UC-006 | BR-053 | `derived` | `03-extract-materi-n3-n2/README.md:22` | Confirmed |
| FR-011 | Kuis per Pilar/Kategori unseen-first | `BAB-3-Bank-Soal-Tryout-JLPT` | UC-008 | BR-101, BR-102 | `derived` | N5 `FR-011` | Confirmed |
| FR-012 | `upsertBestScore()`, `seenBankIds`, `wrongBank` | `BAB-3-Bank-Soal-Tryout-JLPT` | UC-009 | BR-103, BR-104 | `derived` | N5 `FR-012` | Confirmed |
| FR-013 | Tryout Simulasi JLPT N3 (3 seksi + timer + exit guard) | `BAB-3-Bank-Soal-Tryout-JLPT` | UC-010 | BR-104, BR-105 | `derived` | N5 `FR-013` adaptasi | Confirmed |
| FR-014 | CLI `build-bank.mjs` & `validate-bank.mjs` N3 (Zero Romaji) | `BAB-3-Bank-Soal-Tryout-JLPT` | UC-011 | BR-106 | `derived` | N5 `FR-014` | Confirmed |
| FR-015 | Modul ±370 Kanji N3 (On/Kun/Jukugo) & kuis | `BAB-4-Goi-Kanji-Dokkai` | UC-012 | BR-151 | `derived` | N3 README:9 | Confirmed |
| FR-016 | Flashcard Goi Abstrak, Kata Majemuk, & Fukushi | `BAB-4-Goi-Kanji-Dokkai` | UC-013 | BR-152 | `derived` | `03-extract-materi-n3-n2/README.md:21` | Confirmed |
| FR-017 | Kuis Recall Ketik Hiragana (tanpa romaji) | `BAB-4-Goi-Kanji-Dokkai` | UC-014 | BR-153, BR-154, BR-155 | `derived` | N5 `FR-017` + No Romaji | Confirmed |
| FR-018 | Dokkai Reader + Highlight Setsuzokushi + Soal | `BAB-4-Goi-Kanji-Dokkai` | UC-015 | BR-155 | `derived` | `03-extract-materi-n3-n2/README.md:23` | Confirmed |
| FR-019 | Pemutar Choukai N3 (Blind Mode & Kontraksi Lisan) | `BAB-5-Choukai-Audio-TTS` | UC-016 | BR-201, BR-202 | `derived` | `03-extract-materi-n3-n2/README.md:24` | Confirmed |
| FR-020 | 3-Layer Voice Router + strip Furigana | `BAB-5-Choukai-Audio-TTS` | UC-017 | BR-203, BR-204 | `derived` | N5 `FR-020` | Confirmed |
| FR-021 | Validator CLI Choukai (`validate-choukai.mjs`) | `BAB-5-Choukai-Audio-TTS` | UC-018 | BR-205 | `derived` | N5 `FR-021` adaptasi | Confirmed |

## Living Unknown Registry (Pre-Coding Open Decisions)

| Gap / Unknown | Status | Authority dibutuhkan | Supporting | Contradicting | Rev |
|---------------|--------|----------------------|------------|---------------|-----|
| Buku sumber utama apa yang akan ditaruh di `03-extract-materi-n3-n2/bahan-sumber/` (*Try! N3* / *SKM* / *Sou Matome*)? | `unknown` | User menaruh PDF/teks sumber ke `bahan-sumber/` | `03-extract-materi-n3-n2/bahan-sumber/README.md` | Folder masih kosong (`ls` teramati) | 1 |
| Apakah Recall ketik di N3 mewajibkan IME Hiragana/Kanji penuh atau menyediakan tombol bantuan keyboard kana virtual? | `unknown` | Keputusan UX user saat masuk mode ngoding BAB-4 N3 | `03-extract-materi-n3-n2/README.md:5` (tanpa romaji) | Di desktop non-IME, user Indonesia mungkin belum terbiasa input IME langsung | 1 |
