# Spec: Modularisasi `web/app.js` N5 (Zero-Build Native ES Modules)

**Status:** `done` *(2026-12-28 — seluruh Isu 01–07 selesai; `web/app.js` **`12.191 → 1.989`** baris `-83,7%`, `8` modul ESM offline-first, `20/20` test/validate PASS, codemap `FRESH: 181`)*  
**Context:** `01-minna-no-nihongo-n5/` (terisolasi ketat dari N4/N3/N2; Mobile, JFT, Irodori A1, dan `shared-core.js` tidak diubah perilakunya)  
**Baseline:** `web/app.js` **12.191 baris** (classic `<script>` IIFE) · `web/mobile/mobile.js` **6.887 baris** (di luar cakupan fase ini) · `web/shared-core.js` **2.908 baris** (tetap classic `<script>`)

---

## 1. Tujuan

Memecah `01-minna-no-nihongo-n5/web/app.js` (12.191 baris) menjadi modul-modul fitur kecil (~1.000–2.100 baris per file) tanpa bundler/build step, sehingga:

1. Risiko regresi dan konflik edit turun drastis (termasuk mencegah terulangnya kasus terpotongnya blok baris di tengah file raksasa).
2. `web/app.js` menyusut menjadi shell/orchestrator ramping (~1.200 baris) yang fokus pada state, wiring `ctx`, routing, sidebar, dan inisialisasi.
3. Tidak ada perubahan perilaku pengguna maupun gangguan ke **Mobile (`web/mobile/`)**, **JFT (`web/jft/`)**, **Irodori A1 (`web/irodori/`)**, maupun data global `window.MNN_*`.

---

## 2. Keputusan Arsitektur Terkunci (`/grill-me`)

| Keputusan | Pilihan Terkunci | Alasan |
|---|---|---|
| Urutan lintas level | **N5 lebih dulu** sampai stabil → baru adaptasi pola ke N4 | N5 paling besar (12.191L) dan berisiko tinggi; pola yang teruji langsung dipakai N4 |
| Sistem modul | **Zero-Build Native ES Modules** (`<script type="module" src="./app.js">`) | Tanpa Vite/esbuild/npm build; tetap bisa di-deploy statis langsung ke Netlify |
| Isolasi shell | `web/shared-core.js`, `web/router.js`, dan seluruh `web/data/*.js` **tetap classic `<script>` (`window.MNN_*`)** | Nol risiko ke Mobile, JFT, Irodori A1, dan test yang memuat `shared-core.js` |
| Berbagi state | **Context Injection** `createXxxView(ctx)` dengan `ctx = { state, data, storage, audio, nav, ui }` | 0 circular import, mudah diekstrak bertahap (*incremental Strangler*) |
| Granularitas | **6–8 modul fitur** (~1.000–2.100 baris per modul) | Tidak terlalu mikro (menghindari lonjakan request HTTP/SW), tidak terlalu gendut |
| Strategi eksekusi | **Incremental Strangler**: 1–2 modul per sesi + test penuh hijau di tiap langkah | Rollback mudah bila ada regresi; aman disisipi tugas prioritas lain |
| Keamanan test & PWA | Helper `tools/lib/read-desktop-src.mjs` + guard `tools/check-sw-precache.mjs` | Mempertahankan seluruh static source-check test & mencegah module baru lupa di-precache `web/sw.js` |
| Di luar cakupan | `web/mobile/mobile.js` (6.887L) & `web/shared-core.js` (2.908L) | Dijadikan fase opsional terpisah setelah desktop stabil |

---

## 3. Peta Bagian `web/app.js` Saat Ini (12.191 baris)

| Rentang Baris | Domain | Perkiraan Ukuran | Target Modul |
|---|---|---|---|
| `L1–L770` | State, helper, konstanta, DOM refs | ~770L | Tetap di `web/app.js` (diubah ke `ctx`) |
| `L771–L1009` | Routing hash | ~239L | Tetap di `web/app.js` |
| `L1010–L1439` | Audio TTS `ja-JP` | ~430L | `web/core/audio-tts.js` (Fase 6) |
| `L1440–L1652` | Quiz persistence | ~213L | Tetap di `web/app.js` (atau `ctx.storage`) |
| `L1689–L1810` | Sidebar | ~122L | Tetap di `web/app.js` |
| `L1811–L2311` | Overview / Peta Bab + Global Kotoba Search | ~501L | `web/views/overview.js` (Fase 6) |
| `L2312–L4190` | Chapter (`renderChapterView`, Kaiwa, Dokkai, ChoukaiAudioGate, Choukai, Materi) | ~1.879L | `web/views/chapter.js` (Fase 4) |
| `L4191–L6310` | Kana & Kanji (`KanaTown`, `KanaWriter`, `KanaReading`, `KanjiKotoba`) | ~2.120L | `web/views/kana-kanji.js` (Fase 1) |
| `L6311–L8147` | Kotoba (flashcard, quiz, recall, search) | ~1.837L | `web/views/kotoba.js` (Fase 2) |
| `L8148–L8511` | Referensi | ~364L | `web/views/refs-fondasi-stats.js` (Fase 5) |
| `L8512–L10318` | Final Exam & Kuis (`openExitExamModal`, Setup/Running/Result, `renderQuizBody`) | ~1.807L | `web/views/final-exam.js` (Fase 3) |
| `L10319–L10977` | Modals (`MasterCheat`, `Profile/Backup`) | ~659L | `web/views/modals.js` (Fase 5) |
| `L10978–L11807` | Kaiwa Kasual, Fondasi, Mensetsu, Stats | ~830L | `web/views/refs-fondasi-stats.js` (Fase 5) |
| `L11808–L12191` | Init & bootstrap | ~385L | Tetap di `web/app.js` |

*(Nomor baris bersifat snapshot baseline saat spec dibuat; verifikasi ulang rentang lewat `codemap.py outline` sebelum setiap fase eksekusi.)*

---

## 4. Kontrak `ctx` & Struktur Folder Target

```text
01-minna-no-nihongo-n5/web/
├── app.js                          # Shell ramping (~1.200L): state, ctx, router, sidebar, init
├── core/
│   └── audio-tts.js                # Mesin SpeechSynthesis ja-JP + stopSpeech + guard suara
├── views/
│   ├── overview.js                 # Peta Bab + Global Kotoba Search (Minna & lazy Irodori A1)
│   ├── chapter.js                  # Materi, Kaiwa, Dokkai, Choukai (+ AudioGate)
│   ├── kana-kanji.js               # Kana Town, Kana Writer, Kana Reading, Kanji Kotoba
│   ├── kotoba.js                   # Tab Kotoba (flip/list/quiz/recall/search lintas bab)
│   ├── final-exam.js               # Exit modal, Setup/Running/Result Ujian Akhir, renderQuizBody
│   ├── refs-fondasi-stats.js       # Referensi, Fondasi, Kaiwa Kasual, Mensetsu, Stats
│   └── modals.js                   # MasterCheat, Profile/Backup, modal util
├── shared-core.js                  # Tetap classic <script> (tidak diubah)
├── router.js                       # Tetap classic <script> (tidak diubah)
├── data/*.js                       # Tetap classic <script> (tidak diubah)
├── mobile/*                        # Di luar cakupan fase ini
├── jft/*                           # Di luar cakupan fase ini
└── irodori/*                       # Di luar cakupan fase ini
```

---

## 5. Urutan Isu & Dependensi

1. [01 — Fase 0: Fondasi ESM, Test Helper & SW Precache Guard](./issues/01-fase-0-fondasi-esm-test-helper-dan-sw-guard.md) — **`done`** *(2026-12-28)*
2. [02 — Fase 1: Ekstrak `web/views/kana-kanji.js`](./issues/02-fase-1-ekstrak-view-kana-kanji.md) — **`done`** *(2026-12-28; `app.js` `12.191 → 10.128` baris, `-2.063`)*
3. [03 — Fase 2: Ekstrak `web/views/kotoba.js`](./issues/03-fase-2-ekstrak-view-kotoba.md) — **`done`** *(2026-12-28; `1.906` baris)*
4. [04 — Fase 3: Ekstrak `web/views/final-exam.js`](./issues/04-fase-3-ekstrak-view-final-exam-dan-kuis.md) — **`done`** *(2026-12-28; `1.899` baris — `app.js` kini **`6.545`** baris, `-5.646` / `-46%`)*
5. [05 — Fase 4: Ekstrak `web/views/chapter.js`](./issues/05-fase-4-ekstrak-view-chapter.md) — **`done`** *(2026-12-28; `1.968` baris)*
6. [06 — Fase 5: Ekstrak `refs-fondasi-stats.js` & `modals.js`](./issues/06-fase-5-ekstrak-refs-fondasi-dan-modals.md) — **`done`** *(2026-12-28; `1.263` + `729` baris — `app.js` kini **`2.900`** baris, `-9.291` / `-76%`)*
7. [07 — Fase 6: Ekstrak `audio-tts.js` & `overview.js`](./issues/07-fase-6-ekstrak-audio-tts-dan-overview.md) — **`done`** *(2026-12-28; `470` + `564` baris — `app.js` akhir **`1.989`** baris, `-10.202` / `-83,7%`)*

### Arsitektur Akhir N5 (Offline-First Zero-Build ESM)

| File | Baris | Peran |
|---|---:|---|
| `web/app.js` | `1.989` | Shell orchestrator: `state`, `ctx`, routing, persistence, sidebar, `init()` |
| `web/core/audio-tts.js` | `470` | Mesin TTS `ja-JP`, voice router, watchdog, `kaiwaPlayback` |
| `web/views/overview.js` | `564` | Peta Bab 1–25 & Global Search Kotoba (Minna + lazy Irodori A1) |
| `web/views/kana-kanji.js` | `2.175` | Kana Town, Kana Writer, Kana Reading, Kanji Kotoba |
| `web/views/kotoba.js` | `1.906` | Tab Kotoba, pencarian lintas bab, quiz MCQ, recall ketik |
| `web/views/final-exam.js` | `1.899` | Exit guard, Ujian Akhir (Setup/Running/Result), `renderQuizBody` |
| `web/views/chapter.js` | `1.968` | Materi, Lab Bab 17, Kaiwa, Dokkai, Choukai (+ AudioGate) |
| `web/views/refs-fondasi-stats.js` | `1.263` | Referensi (23 topik), Kaiwa Kasual, Fondasi, Mensetsu 33, Stats |
| `web/views/modals.js` | `729` | Rumus Cepat, Profil/Audio/Backup JSON, `refreshActiveView` |

---

## 6. Guard & Pengujian Wajib di Setiap Fase

1. `node --check` pada `web/app.js` dan semua file baru di `web/views/*.js` & `web/core/*.js`.
2. Seluruh `tools/test-*.mjs` dan `tools/validate-*.mjs` N5 wajib PASS (termasuk 6 test statis yang bermigrasi ke `tools/lib/read-desktop-src.mjs`).
3. `node tools/check-sw-precache.mjs` wajib PASS (setiap modul JS baru terdaftar di `web/sw.js` `PRECACHE_URLS`).
4. Mobile Zero-JFT Policy tetap terjaga (`0` kemunculan `/\bjft\b|linkJftN5/i` di `web/mobile/`).
5. Perbarui skeleton N5: `codemap.py update .` dan `codemap.py check-update` berstatus `FRESH`.
