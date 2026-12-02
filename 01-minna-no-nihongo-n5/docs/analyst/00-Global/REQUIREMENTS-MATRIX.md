# Requirements Matrix — Master (JLPT N5 Baseline)

Matriks ketertelusuran lengkap (Mode B: kolom `Basis` + `Source` `file:line`, plus Living Unknown Registry).

## Full Traceability Matrix

| ID | Requirement | Chapter | Use Case | Business Rules | Non-Functional | Basis | Source | Status |
|----|-------------|---------|----------|----------------|----------------|-------|--------|--------|
| FR-001 | Global state & keyboard shortcuts | `00-Global` | UC-001, UC-008, UC-010 | BR-001 | NFR-PERF-001 | `observed` | `web/app.js:337-423,6160-6243` | Confirmed |
| FR-002 | PWA precache offline & `serve.py` no-cache | `BAB-1-Profil-Preferensi-PWA` | UC-001 | BR-001 | NFR-AVAIL-001 | `observed` | `web/sw.js:34-99`, `serve.py:28-97` | Confirmed |
| FR-003 | Konfigurasi Netlify & cache header | `BAB-1-Profil-Preferensi-PWA` | UC-001 | BR-001 | NFR-SEC-001 | `observed` | `netlify.toml:4-23` | Confirmed |
| FR-004 | Multi-profil `localStorage` & migrasi legacy | `BAB-1-Profil-Preferensi-PWA` | UC-002 | BR-002, BR-003 | NFR-SCALE-001 | `observed` | `web/app.js:254-331,5685-5724` | Confirmed |
| FR-005 | Export & Import backup JSON v3 | `BAB-1-Profil-Preferensi-PWA` | UC-003 | BR-004 | NFR-SEC-001 | `observed` | `web/app.js:5815-5902` | Confirmed |
| FR-006 | Reset progres profil aktif (2-step arm) | `BAB-1-Profil-Preferensi-PWA` | UC-004 | BR-005 | — | `observed` | `web/app.js:5904-5929` | Confirmed |
| FR-007 | Tema Gelap/Terang, rate TTS, toggle Romaji | `BAB-1-Profil-Preferensi-PWA` | UC-002, UC-007 | BR-003 | NFR-PERF-001 | `observed` | `web/app.js:484-521,5726-5801` | Confirmed |
| FR-008 | Peta Bab, filter zona, & sort mode | `BAB-2-Navigasi-Modul-Materi` | UC-005 | BR-051, BR-052 | NFR-PERF-001 | `observed` | `web/app.js:1084-1096,1164-1461` | Confirmed |
| FR-009 | Materi Bab, contoh audio, & Rumus Cepat | `BAB-2-Navigasi-Modul-Materi` | UC-006 | BR-053 | NFR-PERF-001 | `observed` | `web/app.js:1919-2167,5471-5506` | Confirmed |
| FR-010 | Lab Konjugasi Bab 17 (`BAB17_DATA` merge) | `BAB-2-Navigasi-Modul-Materi` | UC-006 | BR-053 | — | `observed` | `web/app.js:26-72,2169-2256` | Confirmed |
| FR-011 | Kuis Bab (unseen-first 15–25, all, wrong retry) | `BAB-3-Bank-Soal-Kuis-TesAkhir` | UC-008 | BR-101, BR-102 | NFR-PERF-001 | `observed` | `web/app.js:90-111,5065-5470` | Confirmed |
| FR-012 | Persistensi `bestPct`, `seenBankIds`, `wrongBank` | `BAB-3-Bank-Soal-Kuis-TesAkhir` | UC-009 | BR-103, BR-104 | NFR-SCALE-001 | `observed` | `web/app.js:955-1082` | Confirmed |
| FR-013 | Tes Akhir Gabungan Bab 1–25 & Exit Guard | `BAB-3-Bank-Soal-Kuis-TesAkhir` | UC-010 | BR-105 | NFR-PERF-001 | `observed` | `web/app.js:3922-4152,4539-5064` | Confirmed |
| FR-014 | Pipeline CLI `build-bank.mjs` & `validate-bank.mjs` | `BAB-3-Bank-Soal-Kuis-TesAkhir` | UC-011 | BR-106 | — | `observed` | `tools/build-bank.mjs:1-34`, `tools/validate-bank.mjs:1-158` | Confirmed |
| FR-015 | Modul Kana Interaktif (46+46 & 40 soal) | `BAB-4-Kana-Kotoba-Referensi` | UC-012 | BR-151 | NFR-PERF-001 | `observed` | `web/app.js:2259-2495` | Confirmed |
| FR-016 | Flashcard Kotoba Flip & Auto-Requeue | `BAB-4-Kana-Kotoba-Referensi` | UC-013 | BR-152, BR-153 | NFR-PERF-001 | `observed` | `web/app.js:2621-2795,2868-3012` | Confirmed |
| FR-017 | Kuis Kotoba (MCQ/Emoji/Recall/Final) | `BAB-4-Kana-Kotoba-Referensi` | UC-014 | BR-154 | NFR-PERF-001 | `observed` | `web/app.js:2533-2811` | Confirmed |
| FR-018 | Modul 11 Referensi + Konverter Angka/Tanggal | `BAB-4-Kana-Kotoba-Referensi` | UC-015 | BR-155 | — | `observed` | `web/app.js:3547-3900` | Confirmed |
| FR-019 | Pemutar Kaiwa Auto-Play (Intro/Outro/Repeat/Mute) | `BAB-5-Kaiwa-Audio-TTS` | UC-016 | BR-201, BR-202 | NFR-AVAIL-001 | `observed` | `web/app.js:1589-1918` | Confirmed |
| FR-020 | 3-Layer Japanese Voice Router & Safety Timeout | `BAB-5-Kaiwa-Audio-TTS` | UC-017 | BR-203, BR-204 | NFR-AVAIL-001 | `observed` | `web/app.js:583-944,1583-1587` | Confirmed |
| FR-021 | Validator CLI Kaiwa (`validate-kaiwa.mjs`) | `BAB-5-Kaiwa-Audio-TTS` | UC-018 | BR-205 | — | `observed` | `tools/validate-kaiwa.mjs:1-223` | Confirmed |

## Coverage Summary

| Area | Total | Confirmed | Pending | N/A | Basis: inferred |
|------|-------|-----------|---------|-----|-----------------|
| Functional Requirements | 21 | 21 | 0 | 0 | 0 |
| Business Rules | 24 | 21 | 3 (`[inferred]`) | 0 | 3 |
| Non-Functional | 4 | 4 | 0 | 0 | 0 |

## Gaps and Risks (Living Unknown Registry)

| Gap / Unknown | Status | Authority dibutuhkan | Supporting | Contradicting | Rev |
|---------------|--------|----------------------|------------|---------------|-----|
| Apakah ada batas ukuran `localStorage` teruji pada perangkat mobile lama saat `seenBankIds` & `kotoba` terisi penuh? | `unknown` | Uji kuota di browser target (Safari iOS / Chrome Android) | `web/app.js:456-458` (`catch` silent pada `setItem`) | — (dicek seluruh `web/app.js`, nihil handler kuota penuh) | 1 |
| Mengapa `web/sw.js` mem-precache `bab-XX.json` sekaligus `bab-XX.js` padahal `loadChapterBankPool()` memakai fallback `.js`? | `unknown` | Konfirmasi maintainer apakah `.json` sengaja disimpan offline untuk mode fetch | `web/sw.js:29-30`, `web/app.js:3981` | `web/index.html:212-236` (sudah memuat semua `bab-XX.js` saat boot) | 1 |
| Apakah `_arsip/web-zona-eror/` masih memiliki data/soal yang belum bermigrasi ke `web/data/`? | `unknown` | Audit konten `_arsip/web-zona-eror/` vs `web/data/` | `README.md:74-75` (disebut arsip lama) | — (`_arsip/` tidak dipindai detail untuk menghindari polusi scope aktif) | 1 |
