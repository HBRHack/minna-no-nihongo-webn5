# Extraction Report — Studio Minna no Nihongo I (JLPT N5)

**Generated:** 2026-11-26 | **Mode:** Deep | **Language/Framework:** Vanilla JS (ES6 IIFE + `window.*` globals), HTML5/CSS3 PWA, Python 3 `http.server`, Node.js ESM CLI
**Source:** `01-minna-no-nihongo-n5/` + `netlify.toml` | **Basis legend:** `observed` / `derived` / `inferred`

## 1. Summary

| Item | Count |
|------|-------|
| Entities found (Logical + Storage + Content) | 16 |
| Wired-up features / Use Cases (`UC-001`–`UC-018`) | 18 |
| Dead / unreachable definitions | 1 folder arsip (`_arsip/web-zona-eror/`) + 1 legacy fallback dataset (`tes-akhir-1-25.js`) |
| Roles / Actors found | 4 |
| Business rules found (`BR-NNN`) | 24 (`21` observed, `3` inferred) |
| Integrations found (`INT-001`–`INT-004`) | 4 (Browser APIs & Google Fonts CDN) |
| Security findings | 2 LOW/WARNING (no CSP header, no SRI on external font CDN) |
| Dependencies (SBOM) | 0 external npm/pip packages (`0` CVE in local code) |
| Potential bugs | 7 (3 MEDIUM, 4 LOW) |

## 2. Coverage Declaration — ⚠️ WAJIB

| Path / Pattern | Status | Alasan |
|----------------|--------|--------|
| `web/index.html`, `web/manifest.webmanifest`, `web/sw.js` | ✅ Discanned | Entrypoint UI, manifest PWA, Service Worker precache |
| `web/app.js` (6.292 baris) | ✅ Discanned | State, storage, Voice Router, kuis, kotoba, kana, referensi, Tes Akhir |
| `serve.py`, `netlify.toml`, `README.md`, `BANK-SOAL-SPEC.md` | ✅ Discanned | Server lokal, config deploy, spesifikasi bank soal |
| `tools/build-bank.mjs`, `tools/validate-bank.mjs`, `tools/validate-kaiwa.mjs` | ✅ Discanned | Pipeline build & validator CLI + eksekusi aktual (`--all`) |
| `web/data/*.js` & `web/data/bank/bab-01..25.json` | ✅ Discanned | Header skema, hitungan runtime via Node VM, dan validasi penuh 2.125 soal + 241 baris kaiwa |
| `web/styles.css` (2.626 baris) | ⛔ NOT scanned detail | Styling CSS berada di luar ekstraksi logika bisnis/entitas |
| `_arsip/web-zona-eror/**` | ⛔ NOT scanned | Arsip aplikasi versi lama (`README.md:74-75`), sengaja dikecualikan agar tidak mencemari Use Case aktif |
| `bab-01-05.md` .. `bab-21-25.md`, `ringkasan-partikel-dan-konjugasi.md` | ⛔ NOT scanned baris per baris | Konten teks markdown kurikulum; skema web sudah diverifikasi dari `web/data/*.js` |

## 3. Basis Breakdown

| Basis | Count | Lokasi dominan |
|-------|-------|----------------|
| `observed` | 48+ item (entitas, atribut, FR, UC, BR, INT) | `web/app.js`, `tools/*.mjs`, `web/sw.js`, `serve.py` |
| `derived` | 5 item | Relasi logis antar entitas di `ERD-MASTER.md`, NFR kapasitas |
| `inferred` | 3 item | `BR-105`, `BR-153`, `BR-204` |

### Daftar Klaim `[inferred]` — Wajib Berlabel Eksplisit

| # | Klaim (`[inferred]`) | Source | Pola yang Dilihat | Gate #2 Status |
|---|----------------------|--------|-------------------|----------------|
| 1 | `[inferred]` `BR-105`: Guardrail keluar saat Tes Akhir berjalan bertujuan mencegah kehilangan progres sesi aktif | `web/app.js:3945,6020` | `guardFinalExamExit()` + `beforeunload` | ⚠️ menunggu konfirmasi |
| 2 | `[inferred]` `BR-153`: Filter regex `/[。？?～~－]/` menyaring frasa bertanda baca keluar dari mode ketik `recall` | `web/app.js:2647,2673` | Filter `recallable` & `cleanForRecall` | ⚠️ menunggu konfirmasi |
| 3 | `[inferred]` `BR-204`: `calcSpeechSafetyTimeoutMs` mencegah pemutar Kaiwa hang bila `utterance.onend` gagal | `web/app.js:1583-1587,1693` | Komentar fallback + timeout 15–45 detik | ⚠️ menunggu konfirmasi |

## 4. Dead & Unreachable — Di Luar `USE-CASE.md`

| # | Item | Tipe | Source | Alasan Gagal Wired-Up / Status |
|---|------|------|--------|--------------------------------|
| 1 | `_arsip/web-zona-eror/` | legacy app | `README.md:74-75` | Arsip aplikasi versi lama sebelum penyatuan ke `web/`, tidak dilayani oleh `serve.py` maupun `netlify.toml` |
| 2 | `window.FINAL_EXAM_1_25` (`tes-akhir-1-25.js`) | legacy fallback | `web/app.js:130,1287` | Tes Akhir aktif menarik soal dari `data/bank/bab-01..25.json` / `MNN_BANK`; `FINAL_EXAM_1_25` hanya ikut terhitung di total overview (`grandTotalQ`) sebagai legacy 25 soal |

## 5. Living Unknown Registry

| # | Pertanyaan | Authority Dibutuhkan | Supporting | Contradicting | Rev | Status |
|---|------------|----------------------|------------|---------------|-----|--------|
| 1 | Apakah batas kuota `localStorage` pernah terlampaui saat seluruh `seenBankIds` (2.125 ID) & `kotoba` tersimpan? | Uji profil penuh di Safari iOS / Chrome Android | `web/app.js:456-458` (`catch` silent) | — (nihil handler kuota di seluruh `web/app.js`) | 1 | `unknown` |
| 2 | Apakah precache ganda `.js` + `.json` di `web/sw.js:29-30` disengaja untuk konsumsi eksternal? | Konfirmasi maintainer repo | `web/sw.js:29-30`, `web/app.js:3981` | `web/index.html:212-236` (semua `.js` sudah dimuat saat boot) | 1 | `unknown` |
| 3 | Apakah `_arsip/web-zona-eror/` menyimpan soal yang belum ada di `web/data/`? | Audit diff `_arsip/` vs `web/data/` | `README.md:74-75` | — (`_arsip/` tidak dipindai) | 1 | `unknown` |

## 6. Questions Needing Confirmation (Untuk Mode Ngoding N4 & N3)

| # | Pertanyaan | Rekomendasi | Dampak Bila Meleset |
|---|------------|-------------|---------------------|
| 1 | Di N4 & N3 nanti, apakah tetap pakai global `window.*` tanpa bundler seperti N5 atau migrasi ke ES Modules (`type="module"`)? | Pertahankan zero-bundler (atau native ES Modules tanpa step build) agar tetap jalan dengan `python3 serve.py` & Netlify Drop | Struktur loader `<script>` dan `sw.js` berubah |
| 2 | Apakah `tes-akhir-1-25.js` (25 soal statis) masih perlu dipertahankan di N4/N3 jika sudah ada bank JSON per bab? | Hapus file statis legacy di N4/N3, gunakan 100% bank JSON + `.js` hasil `build-bank.mjs` | Menghindari hitungan ganda seperti `grandTotalQ` di N5 |

## 7. Revisit Checklist

| Pertanyaan Asli (Phase 1–2) | Status |
|-----------------------------|--------|
| Stack & entrypoint aplikasi web N5? | ✅ **answered** — `observed` (`web/index.html`, `web/app.js`, `serve.py`, `netlify.toml`) |
| Jumlah aktual bank soal, kotoba, kaiwa, dan validator? | ✅ **answered** — `observed` (2.125 soal bank, 1.174 kotoba, 241 baris kaiwa, 110 soal ref, 40 soal kana; lulus `validate-bank.mjs --all` & `validate-kaiwa.mjs --all`) |
| Apakah ada dependensi eksternal / CVE? | 🟡 **partially answered** — `observed` 0 paket npm/pip lokal; font Google Fonts CDN & versi runtime host `unknown` |
| Apakah ada konten unik tersisa di `_arsip/web-zona-eror/`? | ❓ **unresolved** — direktori arsip belum dipindai (`unknown`) |

## 8. Chapter Mapping

| Chapter | Scope | Entities | Use Cases | Process Flows | Source Hint |
|---------|-------|----------|-----------|---------------|-------------|
| `00-Global` | Lintas modul & Tes Akhir gabungan | Full (16 entitas) | `UC-010` (cross-module) | `PF-007` | `web/app.js:337-423,3922-5064` |
| `BAB-1-Profil-Preferensi-PWA` | Profil localStorage, Backup JSON, Tema/Prefs, PWA & Server | `PROFILE_STORE`, `PROFILE`, `APP_PREFERENCES` | `UC-001` – `UC-004` | `PF-001`, `PF-002` | `web/app.js:214-521,5518-5929,6248-6289`, `web/sw.js`, `serve.py` |
| `BAB-2-Navigasi-Modul-Materi` | Peta Bab, Filter Zona, Materi, Rumus Cepat, Lab Bab 17 | `CHAPTER_MODULE` | `UC-005` – `UC-007` | `PF-003` | `web/app.js:26-85,1084-1581,1919-2256,5471-5506` |
| `BAB-3-Bank-Soal-Kuis-TesAkhir` | Kuis Bab, Seen/Wrong Bank, Tes Akhir, CLI Bank Tools | `QUESTION_ITEM`, `CHAPTER_PROGRESS`, `WRONG_BANK_ENTRY`, `SEEN_BANK_ENTRY`, `FINAL_SETUP`, `FINAL_EXAM_SCORE` | `UC-008` – `UC-011` | `PF-004`, `PF-005`, `PF-007` | `web/app.js:90-111,947-1082,3900-5470`, `tools/build-bank.mjs`, `tools/validate-bank.mjs` |
| `BAB-4-Kana-Kotoba-Referensi` | Kana 46+46, Kotoba Flashcard/Quiz/Recall, 11 Referensi | `KOTOBA_ITEM`, `KOTOBA_PROGRESS`, `REFERENCE_CATEGORY`, `QUESTION_ITEM` | `UC-012` – `UC-015` | `PF-008` | `web/app.js:2259-3900` |
| `BAB-5-Kaiwa-Audio-TTS` | Kaiwa Auto-Play CD, 3-Layer Voice Router, Validator Kaiwa | `KAIWA_DIALOG`, `KAIWA_ROLE`, `KAIWA_LINE` | `UC-016` – `UC-018` | `PF-006` | `web/app.js:544-944,1583-1918`, `tools/validate-kaiwa.mjs` |

## 9. Phase 7a Validation Gate (7 Checks)

| Gate | Status | Temuan | Location |
|------|--------|--------|----------|
| 1 Redundancy | ✅ PASS | Tidak ada duplikasi kolom FK + label di entitas master | `00-Global/ERD-MASTER.md` |
| 2 BR vs Dict (`[inferred]`) | ⚠️ WARNING | 3 aturan `[inferred]` (`BR-105`, `BR-153`, `BR-204`) ditandai eksplisit & menunggu konfirmasi | `business-rules.md` |
| 3 Matrix Completeness | ✅ PASS | Seluruh `BR-NNN` tertaut pada `FR-001`–`FR-021` di matriks | `00-Global/REQUIREMENTS-MATRIX.md` |
| 4 UC Overlap | ✅ PASS | Setiap alur kanonis dipetakan 1:1 ke `UC-001`–`UC-018` | `BAB-*/USE-CASE.md` |
| 5 Numbering | ✅ PASS | Seluruh ID dialokasikan dari blok 50-ID `NUMBERING-LOG.md` | `NUMBERING-LOG.md` |
| 6 Value Consistency | ✅ PASS (6a & 6b pada cakupan terdeklarasi) | Seluruh enum `UserMode`, `ZoneCode`, `TempoKeys`, `FinalTimerMode`, `FinalCorrectionMode`, `KotobaMode` konsisten antara kode & `DATA-DICT-MASTER.md` | `00-Global/DATA-DICT-MASTER.md` |
| 7 Notation (100% Mermaid) | ✅ PASS | `00-Global/NOTATION.md` aktif; 100% diagram menggunakan Mermaid JS valid | `00-Global/NOTATION.md` |

> **Finite-Gate Caveat:** Lulusnya Check 1–7 berlaku pada cakupan terdeklarasi di §2; direktori `⛔ NOT scanned` (`_arsip/`, `web/styles.css`) berada di luar klaim validasi ini.
> **Phase 7b Handoff:** Untuk audit independen penuh sebelum rilis dokumen, jalankan `/analyst-design-reviewer` Phase 0 pada sesi terpisah.

## 10. Recorded User Confirmation

- **Konfirmasi Phase 5A (2026-11-26):** User menyetujui cakupan ekstraksi N5 ke `01-minna-no-nihongo-n5/docs/analyst/` + pembuatan adaptasi masing-masing ke N4 (`02-minna-no-nihongo-n4/docs/analyst/`) dan N3 (`03-extract-materi-n3-n2/n3/docs/analyst/`), dengan struktur 5 chapter & fokus ringkas untuk persiapan mode ngoding.
