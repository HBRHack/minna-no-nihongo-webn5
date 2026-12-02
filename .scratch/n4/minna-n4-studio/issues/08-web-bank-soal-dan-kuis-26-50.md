# 08 — Vertical Slice Web: Pipeline Bank Soal JSON→JS, Kuis Bab 26–50, & Wrong Bank

**What to build:** Mesin kuis per bab (unseen-first sampling 15–25 soal, mode semua 100 soal, & drill **Wrong Bank**), `upsertBestScore()` tunggal, filter `includeLegacyEdition`, serta verifikasi integritas lintas seluruh 25 bab (`2.500 soal` Edisi 2 dari Isu 02–06 Tahap 2) via `validate-bank.mjs --all` dan `build-bank.mjs --all` (Desktop & `/mobile/` tab `mquiz`).

**Blocked by:** 01 — Foundation: N4 PWA Shell, Storage Namespace, & Test Seams; 02–06 (Tahap 2 bank soal blok terkait); 07 — Vertical Slice Web: Peta Bab 26–50, Furigana Parser, & Lab Konjugasi N4.

**Status:** resolved

- [x] Validator CLI memeriksa jumlah tepat **100 soal Edisi 2 (`ed` memuat `2`) per bab**, ID berurutan, bab `26..50`, 4 opsi unik berkarakter Jepang, `prompt` unik per bab, dan `prompt + answer` unik lintas 25 bab (2.500 soal); item `ed: [1]` wajib `legacyOnly: true` dan tidak ikut pool uji default kecuali user mengaktifkan `includeLegacyEdition: true`
- [x] Kuis Bab 26–50 berjalan end-to-end (unseen-first sampling 15–25, mode semua 100 soal, **Wrong Bank** otomatis, `upsertBestScore()`)
- [x] Seluruh Bab 26–50 (2.500 soal) lulus 100% validator CLI dan unit test seam kuis hijau
