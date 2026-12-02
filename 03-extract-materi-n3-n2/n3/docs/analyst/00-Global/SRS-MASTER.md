# SRS-MASTER: JLPT N3 Learning Studio (Lintas Buku — 4 Pilar JLPT)

> **Dokumen Blueprint Siap Ngoding** — diturunkan dari acuan [`01-minna-no-nihongo-n5/docs/analyst/00-Global/SRS-MASTER.md`](../../../../01-minna-no-nihongo-n5/docs/analyst/00-Global/SRS-MASTER.md), [`03-extract-materi-n3-n2/README.md`](../../../README.md), dan [`03-extract-materi-n3-n2/n3/README.md`](../../README.md).
> **Target Implementasi:** Static PWA zero-bundler (`web/`), Python `serve.py` (port default `8767`), & Node.js ESM CLI (`tools/`).

## 1. System Overview & Perbedaan Kunci dari Acuan N5

| Aspek | Baseline N5 (Acuan) | Target N3 (Untuk Mode Ngoding) |
|-------|---------------------|--------------------------------|
| **Struktur Kurikulum** | 25 Bab linear *Minna no Nihongo I* | **4 Pilar JLPT Lintas Buku** (`Goi/Kanji`, `Bunpou` by function, `Dokkai`, `Choukai`) dengan tag `sourceBook` (*Try!*, *SKM*, *Sou Matome*) |
| **Romaji** | `showRomaji` aktif di semua materi & soal | **DIHAPUS TOTAL (`0% Romaji`)** — hanya toggle **`showFurigana`** (`true \| false`) dengan `<ruby>` |
| **Modul Kata & Aksara** | Kana 46+46 + Kotoba 1.174 + 11 Referensi | **Kanji N3 (±370 karakter)** + **Goi Abstrak / Fukushi / Kata Kerja Majemuk** + **Dokkai Reader** |
| **Modul Tata Bahasa** | Poin bunpou per bab | **Bunpou per Fungsi** (waktu, alasan, dugaan, pasif-kausatif, lisan) + **Connection Rules** + **Komparasi Pola Mirip** |
| **Simulasi Ujian (Tes Akhir)** | Tes Akhir Bab 1–25 | **Tryout JLPT N3** 3 seksi (*Goi-Kanji*, *Bunpou-Dokkai*, *Choukai*) + opsi timer simulasi JLPT |
| **Audio & Dialog** | Kaiwa Bab 1–25 | **Choukai N3** (dialog kantor, pengumuman, kontraksi lisan `～ちゃう`/`～なきゃ`, tanpa subtitle wajib saat mode latihan dengar) |
| **Storage Keys** | `mnn_profiles_v3`, `mnn_prefs_v3` | **`jlpt_n3_profiles_v1`**, **`jlpt_n3_prefs_v1`**, **`jlpt_n3_theme_mode_v1`** |

## 2. Actors

| Actor | Description | Primary Interface | Basis | Source (Acuan) |
|-------|-------------|-------------------|-------|----------------|
| **Pelajar JLPT N3** | Pengguna belajar 4 pilar JLPT tanpa romaji | Web PWA (`web/index.html`) | `derived` | `03-extract-materi-n3-n2/README.md:5` |
| **Browser Runtime & TTS** | `localStorage`, Service Worker, Web Speech API (`ja-JP`) | Browser APIs | `derived` | `N5 web/app.js:452,632` |
| **Content Extractor (CLI)** | Pengolah ekstrak `../bahan-sumber/` → `01..03-*.md` → `web/data/` + validator CLI | Node.js ESM & Python 3 | `derived` | `03-extract-materi-n3-n2/n3/README.md:3-13` |

## 3. Functional Requirements (Siap Implementasi)

| ID | Requirement | Chapter | Priority | Basis | Acuan |
|----|-------------|---------|----------|-------|-------|
| FR-001 | Global state, router 4 pilar (`overview\|bunpou\|kanji\|goi\|dokkai\|choukai\|tryout`), & keyboard shortcuts | `00-Global` | Must | `derived` | N5 `FR-001` |
| FR-002 | PWA offline (`sw.js` cache `.js` only) & `serve.py` port `8767` | `BAB-1-Profil-Preferensi-PWA` | Must | `derived` | N5 `FR-002` |
| FR-003 | Config deploy Netlify + CSP header bersih | `BAB-1-Profil-Preferensi-PWA` | Should | `derived` | N5 `FR-003` + Security |
| FR-004 | Multi-profil `jlpt_n3_profiles_v1` (progres per pilar & kategori) | `BAB-1-Profil-Preferensi-PWA` | Must | `derived` | N5 `FR-004` |
| FR-005 | Export/Import JSON v1 N3 dengan validasi skema | `BAB-1-Profil-Preferensi-PWA` | Should | `derived` | N5 `FR-005` |
| FR-006 | Reset progres profil aktif (konfirmasi 2-step) | `BAB-1-Profil-Preferensi-PWA` | Should | `derived` | N5 `FR-006` |
| FR-007 | Preferensi tema, `speechRate`, & toggle **`showFurigana`** (`<ruby>`) tanpa romaji | `BAB-1-Profil-Preferensi-PWA` | Must | `derived` | N3 README:5 |
| FR-008 | Peta 4 Pilar N3 & filter fungsi Bunpou + filter buku sumber (`sourceBook`) | `BAB-2-Bunpou-Fungsi-Komparasi` | Must | `derived` | N3 README:10 |
| FR-009 | Kartu Bunpou N3 (Makna, *Connection*, Register Lisan/Tulisan, Contoh `{漢字\|かな}`) | `BAB-2-Bunpou-Fungsi-Komparasi` | Must | `derived` | `03-extract-materi-n3-n2/README.md:22` |
| FR-010 | Panel Komparasi Pola Mirip (`～わけだ` vs `～はずだ`, `～うちに` vs `～あいだに`) | `BAB-2-Bunpou-Fungsi-Komparasi` | Must | `derived` | `03-extract-materi-n3-n2/README.md:22` |
| FR-011 | Kuis per Pilar/Kategori (unseen-first, all, wrong-bank retry) | `BAB-3-Bank-Soal-Tryout-JLPT` | Must | `derived` | N5 `FR-011` |
| FR-012 | `upsertBestScore()`, `seenBankIds`, & `wrongBank` lintas pilar | `BAB-3-Bank-Soal-Tryout-JLPT` | Must | `derived` | N5 `FR-012` |
| FR-013 | Tryout Simulasi JLPT N3 (3 seksi: Goi-Kanji, Bunpou-Dokkai, Choukai + timer & exit guard) | `BAB-3-Bank-Soal-Tryout-JLPT` | Must | `derived` | N5 `FR-013` |
| FR-014 | Pipeline CLI `build-bank.mjs` & `validate-bank.mjs` N3 (tanpa `promptRomaji` wajib, cek pilar valid) | `BAB-3-Bank-Soal-Tryout-JLPT` | Must | `derived` | N5 `FR-014` |
| FR-015 | Modul Kanji Inti N3 (±370 karakter: On/Kun, Jukugo, kuis bacaan & kanji) | `BAB-4-Goi-Kanji-Dokkai` | Must | `derived` | `03-extract-materi-n3-n2/n3/README.md:9` |
| FR-016 | Flashcard Goi N3 (kata kerja majemuk, kata abstrak, *fukushi*) | `BAB-4-Goi-Kanji-Dokkai` | Must | `derived` | `03-extract-materi-n3-n2/README.md:21` |
| FR-017 | Kuis Goi Recall (ketik Hiragana dari Kanji tanpa romaji) & MCQ | `BAB-4-Goi-Kanji-Dokkai` | Must | `derived` | N5 `FR-017` + No Romaji |
| FR-018 | Dokkai Reader Interaktif (wacana, highlight *setsuzokushi*, kalimat rujukan, soal MCQ teks) | `BAB-4-Goi-Kanji-Dokkai` | Must | `derived` | `03-extract-materi-n3-n2/README.md:23` |
| FR-019 | Pemutar Choukai N3 (Mode Buta/Dengar-Dulu tanpa teks, Kontraksi Lisan, Mute role, Repeat) | `BAB-5-Choukai-Audio-TTS` | Must | `derived` | `03-extract-materi-n3-n2/README.md:24` |
| FR-020 | 3-Layer Voice Router + strip Furigana + safety timeout | `BAB-5-Choukai-Audio-TTS` | Must | `derived` | N5 `FR-020` |
| FR-021 | Validator CLI Choukai (`validate-choukai.mjs`, tanpa field `romaji`) | `BAB-5-Choukai-Audio-TTS` | Must | `derived` | N5 `FR-021` adaptasi |

## 4. Non-Functional Requirements

- **NFR-PERF-001:** Zero bundler runtime; modul data dipecah per pilar (`kanji-n3.js`, `goi-n3.js`, `bunpou-n3.js`, `dokkai-n3.js`, `choukai-n3.js`, `bank/*.js`).
- **NFR-SEC-001:** `esc()` wajib sebelum konversi markup furigana `{漢字|かな}` → `<ruby>`.
- **NFR-AVAIL-001:** Offline-ready PWA; port dev `8767` agar N5 (`8765`), N4 (`8766`), dan N3 (`8767`) bisa berjalan paralel.
