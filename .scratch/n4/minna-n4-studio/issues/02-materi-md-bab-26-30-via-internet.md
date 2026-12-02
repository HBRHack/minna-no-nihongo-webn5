# 02 — Paket Blok 1 (Bab 26–30): Tahap 1 Materi `.md` & Tahap 2 Aset Web (Kotoba, Kaiwa, 500 Soal, Perintilan)

**What to build:** Paket vertikal lengkap **Bab 26–30** mengacu pada **Minna no Nihongo II Edisi 2 (`第2版`)** (`～んです`, Potensial `可能形`, `ながら`, `し`, `～てあります`, `～ておきます`), dikerjakan dalam **2 Tahap**:
- **Tahap 1 (Rangkaian Materi → JEDA):** Riset internet & tulis `02-minna-no-nihongo-n4/bab-26-30.md` (Kotoba + Bunpou + Kaiwa + Latihan + `Ref. Ed. 1`), lalu **berhenti menunggu perintah user**.
- **Tahap 2 (Setelah perintah user):** Konversi/bangun aset web Bab 26–30: `web/data/modul-26-30.js`, `web/data/kotoba-26-30.js` (atau entri blok 26–30), `web/data/kaiwa-26-30.js`, **Bank Soal 5×100 = 500 soal Edisi 2** (`web/data/bank/bab-26.json`..`bab-30.json` + `.js`), serta entri Kanji/Lab/Referensi Bab 26–30.

**Blocked by:** None — Tahap 1 & Tahap 2 selesai.

**Status:** resolved

### Tahap 1 — Rangkaian Materi `.md` (Jeda setelah selesai)
- [x] Riset internet memverifikasi seluruh daftar Kotoba, pola Bunpou, dan acuan Kaiwa Bab 26–30 pada **Edisi 2 (`第2版`)**; item khusus Edisi 1 dipisah sebagai `Ref. Ed. 1`
- [x] File `02-minna-no-nihongo-n4/bab-26-30.md` ditulis lengkap (Kotoba + `Ref. Ed. 1` + Bunpou + Kaiwa + Latihan 26–30) dengan Kanji, Furigana `漢字[かんじ]`, Kana, Arti Indonesia, dan Romaji opsional

### Tahap 2 — Kaiwa, Kotoba/Modul, Bank Soal 100/Bab, & Perintilan (Eksekusi setelah perintah user)
- [x] Aset web `modul-26-30.js` dan `kotoba-26-30.js` Bab 26–30 sesuai Edisi 2 (`ed` memuat `2`; `Ref. Ed. 1` ditandai `legacyOnly: true`)
- [x] Skrip `web/data/kaiwa-26-30.js` lengkap (Bab 26–30) dan lulus `node tools/validate-kaiwa.mjs --bab=26,27,28,29,30`
- [x] Bank Soal `web/data/bank/bab-26.json` s.d. `bab-30.json` (**wajib tepat 100 soal Edisi 2 per bab = 500 soal**) terkompilasi ke `.js` dan lulus `node tools/validate-bank.mjs --bab=26,27,28,29,30`
- [x] Perintilan Bab 26–30 (entri Kanji N4 `kanji-26-30.js`, Lab Konjugasi Potensial di Bab 27, & `referensi-n4.js` pasangan `自動詞・他動詞` + matriks pola Blok 1) tersinkronisasi

## Comments

- **2026-11-28 (Tahap 1 Selesai):** Modul `02-minna-no-nihongo-n4/bab-26-30.md` selesai ditulis & diverifikasi (`612` tag `<ruby>`, 230 kata aktif Ed. 2, 5 Kaiwa, 12 Latihan). Menunggu perintah user untuk eksekusi **Tahap 2**.
- **2026-11-28 (Tahap 2 Selesai):** Seluruh aset web Blok 1 (Bab 26–30) tuntas & tervalidasi:
  - `modul-26-30.js` (5 modul lengkap + Lab Konjugasi Potensial Bab 27),
  - `kotoba-26-30.js` (230 entri aktif Edisi 2 + 9 entri arsip `Ref. Ed. 1` berlabel `legacyOnly: true`),
  - `kaiwa-26-30.js` (5 skenario Kaiwa Ed. 2 lolos `validate-kaiwa.mjs --bab=26,27,28,29,30`),
  - `kanji-26-30.js` (50 entri Kanji N4 Bab 26–30), `referensi-n4.js` (2 kategori tematik: `自動詞・他動詞` Bab 29–30 & Matriks Pola Blok 1),
  - `bank/bab-26.json`..`bab-30.json` dikompilasi ke `bab-26.js`..`bab-30.js` (500 soal Edisi 2 aktif, lolos `validate-bank.mjs --bab=26,27,28,29,30`, `check-version-sync.mjs`, dan 6/6 `node --test`).
