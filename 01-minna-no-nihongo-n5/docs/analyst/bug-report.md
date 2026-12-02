# Bug & Logic Analysis Report — Studio Minna no Nihongo I (JLPT N5)

**Generated:** 2026-11-26 | **Source:** `01-minna-no-nihongo-n5/` (`web/app.js`, `web/manifest.webmanifest`, `web/sw.js`, `web/index.html`, `web/data/*.js`, `tools/*.mjs`, `serve.py`)

## Summary

| Severity | Count | Fokus Utama |
|----------|-------|-------------|
| CRITICAL | 0 | — |
| HIGH | 0 | — |
| MEDIUM | 3 | Duplikasi precache SW, triplikasi versi cache, silent storage/error handling |
| LOW | 4 | Metadata stale di manifest & komentar, potensi tabrakan ID profil jika <1ms, URL `?v=` manual |

## Findings

| # | Class | Severity | Location | Description | Recommendation (Acuan N4/N3) |
|---|-------|----------|----------|-------------|------------------------------|
| 1 | Data & Config Drift | MEDIUM | `web/sw.js:2,30` & `web/app.js:131` & `web/index.html:14-237` | `CACHE_VERSION` (`20261125-v23`) diduplikasi manual di `sw.js`, `app.js`, dan 44 tag `<script>`/`<link>` di `index.html`. Selain itu `sw.js:29-30` mem-precache `bab-XX.js` **dan** `bab-XX.json` sekaligus (menggandakan kuota CacheStorage untuk 25 bab padahal `<script>` sudah memuat semua `bab-XX.js`). | Di N4/N3: gunakan satu sumber `ASSET_VERSION` atau generator HTML/SW build script kecil, dan pilih satu jalur distribusi bank soal (`.js` saja atau `fetch` `.json` saja). |
| 2 | Error Handling | MEDIUM | `web/app.js:452-482,845,879,925,6270` | Empat blok `catch {}` kosong (SpeechSynthesis / PWA prompt) dan `persistProfiles()`/`persistPrefs()` menelan error kuota `localStorage` secara diam-diam tanpa memberi peringatan ke pengguna bila `QuotaExceededError` terjadi. | Tampilkan banner peringatan ringan bila `localStorage.setItem` melempar `QuotaExceededError` agar pengguna tahu progres tidak tersimpan dan dapat ekspor JSON. |
| 3 | Logic / Edge Case | MEDIUM | `web/app.js:3973-4005` | `loadChapterBankPool()` mem-fetch `./data/bank/bab-XX.json` dengan `cache: "no-store"` bahkan ketika `window.MNN_BANK[bab]` sudah termuat sinkron di memori lewat `<script src="./data/bank/bab-XX.js">` (`web/index.html:212-236`). Pada koneksi lambat/flaky, `fetch` JSON berisiko gagal/lambat sebelum jatuh ke `BANK_Q` lokal. | Cek `BANK_Q[babNum]` di memori lebih dulu sebelum `fetch`, atau muat JSON secara lazy hanya jika `.js` tidak disertakan di `index.html`. |
| 4 | Metadata Drift | LOW | `web/manifest.webmanifest:4` | Deskripsi PWA masih tertulis `"Bank 1.250 Soal"` padahal total aktual bank soal Bab 1–25 adalah **2.125 soal** (`tools/validate-bank.mjs` & `README.md:7`). | Perbarui deskripsi manifest atau baca angka dari metadata terpusat saat build. |
| 5 | Code Hygiene | LOW | `web/data/referensi-minna.js:2` | Komentar header menyebut `"8 Kategori ... 80 Soal"`, padahal isi aktualnya **11 kategori, 110 soal** (terverifikasi runtime). | Sinkronkan komentar dokumentasi dengan jumlah aktual kategori. |
| 6 | Logic / Collision | LOW | `web/app.js:5715` | Pembuatan ID profil baru memakai `p_${Date.now()}`. Aman untuk klik manual manusia, namun berpotensi bentrok jika dipanggil otomatis berturut-turut dalam <1ms (mis. unit test). | Gunakan `crypto.randomUUID()` atau `p_${Date.now()}_${Math.random().toString(36).slice(2,6)}`. |
| 7 | Code Hygiene / Duplication | LOW | `web/app.js:977-1030,2726-2731` | Logika update `ScoreRecord` (`correct, total, bestPct, attempts`) diulang 5 kali di `saveQuizScore` dan `saveKotobaChapterQuizScore`. | Di N4/N3: ekstrak satu helper `upsertBestScore(prev, correct, total)`. |
