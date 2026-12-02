# 03 — Paket Blok 2 (Bab 31–35): Tahap 1 Materi `.md` & Tahap 2 Aset Web (Kotoba, Kaiwa, 500 Soal, Perintilan)

**What to build:** Paket vertikal lengkap **Bab 31–35** mengacu pada **Minna no Nihongo II Edisi 2 (`第2版`)** (Bentuk Maksud `意向形`, `つもりです`, `ほうがいいです`, Perintah/Larangan `命令形・禁止形`, Bersyarat `～ば` & `～なら`), dikerjakan dalam **2 Tahap**:
- **Tahap 1 (Rangkaian Materi → JEDA):** Riset internet & tulis `02-minna-no-nihongo-n4/bab-31-35.md` (Kotoba + `Ref. Ed. 1` + Bunpou + Kaiwa + Latihan), lalu **berhenti menunggu perintah user**.
- **Tahap 2 (Setelah perintah user):** Bangun `modul-31-35.js`, `kotoba` Bab 31–35, `kaiwa-31-35.js`, **Bank Soal 5×100 = 500 soal Edisi 2** (`bab-31.json`..`bab-35.json` + `.js`), serta perintilan Kanji/Lab (`意向形`, `命令/禁止`, `ば`)/Referensi Bab 31–35.

**Blocked by:** 02 — Paket Blok 1 (Bab 26–30).

**Status:** resolved

### Tahap 1 — Rangkaian Materi `.md` (Jeda setelah selesai)
- [x] Riset internet memverifikasi Kotoba, Bunpou, dan acuan Kaiwa Bab 31–35 berdasarkan **Edisi 2 (`第2版`)**; item khusus Edisi 1 dicatat hanya sebagai `Ref. Ed. 1`
- [x] File `02-minna-no-nihongo-n4/bab-31-35.md` ditulis lengkap mengikuti konvensi `bab-26-30.md` + Latihan & Kunci Jawaban

### Tahap 2 — Kaiwa, Kotoba/Modul, Bank Soal 100/Bab, & Perintilan (Eksekusi setelah perintah user)
- [x] Aset web `modul-31-35.js` & `kotoba-31-35.js` Bab 31–35 (wajib Edisi 2; `legacyOnly: true` untuk `Ref. Ed. 1`)
- [x] Skrip `web/data/kaiwa-31-35.js` lengkap & lulus `node tools/validate-kaiwa.mjs --bab=31,32,33,34,35`
- [x] Bank Soal `bab-31.json`..`bab-35.json` (**tepat 100 soal Edisi 2 per bab = 500 soal**) terkompilasi ke `.js` & lulus `node tools/validate-bank.mjs --bab=31,32,33,34,35`
- [x] Perintilan Bab 31–35 (entri Kanji `kanji-31-35.js`, data Lab Konjugasi `意向形`/`命令形・禁止形`/`条件形 ～ば`, & tambahan `referensi-n4.js`) tersinkronisasi

## Comments

- **2026-11-28 (Tahap 1 Selesai):** Modul `02-minna-no-nihongo-n4/bab-31-35.md` selesai ditulis berdasarkan riset internet Edisi 2 (`第2版`). Masuk **Jeda 2 menit** sebelum eksekusi otomatis **Tahap 2**.
- **2026-11-28 (Tahap 2 Selesai):** Seluruh aset web Blok 2 (Bab 31–35) selesai & tervalidasi:
  - `modul-31-35.js` (5 modul Bab 31–35 lengkap + Lab Konjugasi Bab 31 `意向形`, Bab 33 `命令形・禁止形`, Bab 35 `条件形 ～ば`),
  - `kotoba-31-35.js` (212 entri aktif Edisi 2 + 4 entri arsip `Ref. Ed. 1` bertanda `legacyOnly: true`),
  - `kaiwa-31-35.js` (5 skenario Kaiwa Ed. 2; gabungan 10 skenario Bab 26–35 lulus `validate-kaiwa.mjs`),
  - `kanji-31-35.js` (50 Kanji N4 Bab 31–35; total 100 Kanji Bab 26–35), tambahan 2 kategori di `referensi-n4.js` (`konjugasi_maksud_perintah_syarat_31_35` & `rambu_dan_aturan_33_35`; total 4 kategori),
  - `bank/bab-31.json`..`bab-35.json` dikompilasi ke `.js` (500 soal Blok 2; total **1.000 soal Edisi 2 aktif** Bab 26–35 lulus `validate-bank.mjs`, `check-version-sync.mjs`, dan 7/7 `node --test`).
