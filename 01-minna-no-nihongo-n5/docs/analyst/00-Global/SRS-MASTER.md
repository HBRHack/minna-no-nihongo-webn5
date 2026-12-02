# SRS-MASTER: Studio Lengkap Minna no Nihongo I (JLPT N5)

> Master lintas modul — detail per fitur ada di `BAB-{N}-*/USE-CASE.md` dan `BAB-{N}-*/PROCESS-FLOW.md`.
> **Status Kode:** Baseline aktif & acuan arsitektur untuk pembangunan N4 (`02-minna-no-nihongo-n4`) dan N3 (`03-extract-materi-n3-n2/n3`).

Aplikasi web statis PWA offline-ready (tanpa backend/bundler) untuk belajar mandiri kurikulum *Minna no Nihongo I* (Bab 1–25) dengan penyimpanan lokal multi-profil, bank 2.125 soal JSON, flashcard kotoba, kaiwa interaktif via Web Speech API, dan validator CLI Node.js.

## 1. System Overview

### 1.1 Purpose
Menyatukan materi tata bahasa (Bab 1–25), latihan soal anti-duplikat, flashcard kosakata (1.174 kata), pengenalan Kana, referensi tematik (11 kategori), simulasi Tes Akhir (hingga 250 soal), dan percakapan audio Kaiwa dalam satu aplikasi web offline-first (`web/`).

### 1.2 Scope
- **In-Scope:** Static PWA client (`web/index.html`, `web/app.js`, `web/styles.css`, `web/sw.js`), 18+ file data JS + 25 JSON bank soal (`web/data/`), server lokal zero-cache (`serve.py`), pipeline build & validasi Node ESM (`tools/*.mjs`), serta konfigurasi Netlify (`netlify.toml`).
- **Out-of-Scope:** Autentikasi server-side, sinkronisasi cloud/database jarak jauh, pemutar MP3 eksternal, dan build bundler (`webpack`/`vite`).

### 1.3 Actors

| Actor | Description | Primary Interface | Basis | Source |
|-------|-------------|-------------------|-------|--------|
| **Pelajar (Mode Teman)** | Pengguna standar belajar urut Bab 1–25 dari 0% | Web PWA (`web/index.html`) | `observed` | `web/app.js:254-258,447-450` |
| **Pelajar (Mode Diagnostik)** | Pengguna internal dengan prioritas zona skor tes lama (akses `?diagnostik=1` / 5× tap judul profil) | Web PWA + URL flag | `observed` | `web/app.js:439-445,5999-6012` |
| **Browser Runtime & Speech Engine** | Penyedia `localStorage`, Service Worker cache, dan Web Speech API (`ja-JP`) | Browser APIs | `observed` | `web/app.js:452,632,6276` |
| **Content Maintainer (CLI)** | Pengelola bank JSON, validator soal/kaiwa, dan server lokal | Node.js ESM & Python 3 | `observed` | `tools/build-bank.mjs:1`, `serve.py:1` |

### 1.4 Business Objectives & Success Metrics (Reverse-Engineered)

> **Catatan Volere (What Was NOT Found):** Target KPI bisnis formal dan pemilik sponsor tidak tertulis di kode; dicatat `UNKNOWN` sesuai aturan *missing coverage is unknown, not absence*.

| ID | Objective | Status / Basis | Source |
|----|-----------|----------------|--------|
| OBJ-001 | Menyediakan latihan murni per bab dengan target ketuntasan `≥80%` | `derived` | `web/app.js:538-540`, `web/index.html:81` |
| OBJ-002 | Memastikan seluruh konten belajar & audio TTS bekerja offline di HP/laptop tanpa backend | `observed` | `web/sw.js:34-99`, `README.md:50` |
| OBJ-003 | Target retensi / KPI adopsi pengguna pasca-rilis | `UNKNOWN` (tidak ada telemetry/analytics di `web/`) | `web/app.js:1-6292` (nihil tracker) |

## 2. Functional Requirements

| ID | Requirement | Chapter | Priority | Status | Basis | Source |
|----|-------------|---------|----------|--------|-------|--------|
| FR-001 | Global state management & keyboard shortcuts lintas view | `00-Global` | Must | Confirmed | `observed` | `web/app.js:337-423,6160-6243` |
| FR-002 | Pre-caching PWA offline & no-cache server lokal LAN | `BAB-1-Profil-Preferensi-PWA` | Must | Confirmed | `observed` | `web/sw.js:34-99`, `serve.py:28-97` |
| FR-003 | Hosting statis Netlify dengan header keamanan & no-cache SW | `BAB-1-Profil-Preferensi-PWA` | Must | Confirmed | `observed` | `netlify.toml:4-23` |
| FR-004 | Manajemen multi-profil `localStorage` & migrasi kunci legacy | `BAB-1-Profil-Preferensi-PWA` | Must | Confirmed | `observed` | `web/app.js:254-331,5685-5724` |
| FR-005 | Export & Import cadangan progres dalam format `.json` | `BAB-1-Profil-Preferensi-PWA` | Should | Confirmed | `observed` | `web/app.js:5815-5902` |
| FR-006 | Reset progres profil aktif dengan konfirmasi 2 langkah | `BAB-1-Profil-Preferensi-PWA` | Should | Confirmed | `observed` | `web/app.js:5904-5929` |
| FR-007 | Pengaturan tema Gelap/Terang, kecepatan TTS, & toggle Romaji | `BAB-1-Profil-Preferensi-PWA` | Must | Confirmed | `observed` | `web/app.js:484-521,5726-5801` |
| FR-008 | Peta Bab Overview, filter zona, & sort buku vs prioritas | `BAB-2-Navigasi-Modul-Materi` | Must | Confirmed | `observed` | `web/app.js:1084-1096,1164-1461` |
| FR-009 | Tampilan Materi Bab, contoh kalimat ber-audio, & Rumus Cepat modal | `BAB-2-Navigasi-Modul-Materi` | Must | Confirmed | `observed` | `web/app.js:1919-2167,5471-5506` |
| FR-010 | Lab Konjugasi interaktif Bab 17 (merge dari `BAB17_DATA`) | `BAB-2-Navigasi-Modul-Materi` | Should | Confirmed | `observed` | `web/app.js:26-72,2169-2256` |
| FR-011 | Kuis per Bab (sampling 15–25 unseen-first, all, & wrong-bank retry) | `BAB-3-Bank-Soal-Kuis-TesAkhir` | Must | Confirmed | `observed` | `web/app.js:90-111,5065-5470` |
| FR-012 | Pelacakan skor terbaik (`bestPct`), `seenBankIds`, & `wrongBank` | `BAB-3-Bank-Soal-Kuis-TesAkhir` | Must | Confirmed | `observed` | `web/app.js:955-1082` |
| FR-013 | Tes Akhir Gabungan Bab 1–25 (kuota/custom ≤250, timer, koreksi drill/end, exit guard) | `BAB-3-Bank-Soal-Kuis-TesAkhir` | Must | Confirmed | `observed` | `web/app.js:3922-4152,4539-5064` |
| FR-014 | Pipeline CLI build (`build-bank.mjs`) & validasi bank JSON (`validate-bank.mjs`) | `BAB-3-Bank-Soal-Kuis-TesAkhir` | Must | Confirmed | `observed` | `tools/build-bank.mjs:1-34`, `tools/validate-bank.mjs:1-158` |
| FR-015 | Modul Kana Interaktif (46 Hiragana, 46 Katakana, aturan, kembar, 40 soal) | `BAB-4-Kana-Kotoba-Referensi` | Must | Confirmed | `observed` | `web/app.js:2259-2495` |
| FR-016 | Flashcard Kotoba (Flip grid/deck, auto-requeue, pencarian, filter dikuasai) | `BAB-4-Kana-Kotoba-Referensi` | Must | Confirmed | `observed` | `web/app.js:2621-3012` |
| FR-017 | Kuis Kotoba (MCQ JP↔ID, Emoji, Recall ketik kana/romaji, & Kuis Akhir Kotoba) | `BAB-4-Kana-Kotoba-Referensi` | Must | Confirmed | `observed` | `web/app.js:2533-2811` |
| FR-018 | Modul 11 Referensi tematik + konverter angka/tanggal + 110 soal | `BAB-4-Kana-Kotoba-Referensi` | Should | Confirmed | `observed` | `web/app.js:3547-3900` |
| FR-019 | Pemutar Kaiwa Interaktif (intro/outro narator, hide ID, mute gender, listen & repeat 4s) | `BAB-5-Kaiwa-Audio-TTS` | Must | Confirmed | `observed` | `web/app.js:1589-1918` |
| FR-020 | 3-Layer Japanese Voice Router & speech safety timeout | `BAB-5-Kaiwa-Audio-TTS` | Must | Confirmed | `observed` | `web/app.js:583-944,1583-1587` |
| FR-021 | Validator CLI Kaiwa (`validate-kaiwa.mjs`) | `BAB-5-Kaiwa-Audio-TTS` | Must | Confirmed | `observed` | `tools/validate-kaiwa.mjs:1-223` |

## 3. Non-Functional Requirements

| ID | Category | Specification | Basis | Source |
|----|----------|---------------|-------|--------|
| **NFR-PERF-001** | Performance | Seluruh dataset (~2.125 soal + 1.174 kotoba + 241 baris kaiwa) dimuat sinkron via `<script>` lokal tanpa roundtrip API; cache-first setelah instalasi SW | `derived` | `web/index.html:193-237`, `web/sw.js:88-98` |
| **NFR-SEC-001** | Security | Client-only tanpa backend/credentials; seluruh rendering teks memakai `esc()`; header `X-Content-Type-Options: nosniff` di Netlify | `observed` | `web/app.js:1111-1117`, `netlify.toml:12` |
| **NFR-AVAIL-001** | Availability | Beroperasi 100% offline via Service Worker precache (`CACHE_NAME`); server lokal `serve.py` bind `0.0.0.0:8765` | `observed` | `web/sw.js:3,49-99`, `serve.py:76` |
| **NFR-SCALE-001** | Scalability | Kapasitas dibatasi kuota `localStorage` browser (~5–10 MB per origin); seluruh data kurikulum dibaca *read-only* dari file statis | `derived` | `web/app.js:452-482` |

## 4. Data & Integration Summary

- **Data Model:** Detail entitas lengkap di [`00-Global/ERD-MASTER.md`](./ERD-MASTER.md) dan [`00-Global/DATA-DICT-MASTER.md`](./DATA-DICT-MASTER.md).
- **Integrations (`INT-001`..`INT-004`):**
  - `INT-001` **Web Speech API (`speechSynthesis`)** — Outbound browser API (`ja-JP`), tanpa auth (`web/app.js:632-944`).
  - `INT-002` **Browser `localStorage` & `FileReader`/`Blob`** — Persistensi lokal & backup JSON (`web/app.js:452-482,5815-5902`).
  - `INT-003` **Google Fonts CDN** — Outbound HTTPS stylesheet opsional untuk `Noto Sans JP`, `Plus Jakarta Sans`, `JetBrains Mono`, `Newsreader` (`web/index.html:17-19`).
  - `INT-004` **Service Worker & PWA Install API** — Offline precache & `beforeinstallprompt` (`web/sw.js:1-100`, `web/app.js:6248-6289`).

## 5. Constraints & Assumptions

- **Constraints:** Zero runtime npm/pip dependencies (`observed`, tidak ada `package.json`/`requirements.txt` di root maupun N5); `ASSET_VERSION` di `web/app.js:131`, `web/sw.js:2`, dan query `?v=` di `web/index.html:14-237` harus dinaikkan serentak saat rilis aset baru.
- **Assumptions (`[inferred]`):**
  - `[inferred]` Urutan global `<script>` di `web/index.html:193-237` mengasumsikan file bank `bab-01.js`..`bab-25.js` sudah di-generate lewat `tools/build-bank.mjs` sebelum deploy (`web/index.html:212-236`, `tools/build-bank.mjs:10-32`).
  - `[inferred]` Perangkat pengguna memiliki minimal satu engine TTS `ja-JP` untuk fitur audio penuh, meski aplikasi tetap aman dengan silent fallback (`web/app.js:797-798,862-866`).

## 6. Waiting Room & Adaptasi N4/N3 (Untuk Mode Ngoding)

- **N4 (`02-minna-no-nihongo-n4/`):** Mengganti toggle Romaji menjadi toggle **Furigana** (plus Romaji opsional pemula), ruang storage `mnn_n4_*`, bab 26–50.
- **N3 (`03-extract-materi-n3-n2/n3/`):** Menghapus Romaji sepenuhnya, memodelkan 4 pilar JLPT (`Goi/Kanji`, `Bunpou`, `Dokkai`, `Choukai`), ruang storage `jlpt_n3_*`.
