# 06 — Paket Blok 5 (Bab 46–50) & Ringkasan N4: Tahap 1 Materi `.md` & Tahap 2 Aset Web (Kotoba, Kaiwa, 500 Soal, Perintilan)

**What to build:** Paket vertikal lengkap **Bab 46–50** + Ringkasan N4 mengacu pada **Minna no Nihongo II Edisi 2 (`第2版`)** (`ところ`, `はず`, `そうです`/`ようです`, Bentuk Pasif `受身`, Kausatif `使役`, Keigo `尊敬語`/`謙譲語`), dikerjakan dalam **2 Tahap**:
- **Tahap 1 (Rangkaian Materi → JEDA):** Riset internet & tulis `02-minna-no-nihongo-n4/bab-46-50.md` + `ringkasan-konjugasi-dan-keigo-n4.md`, lalu **berhenti menunggu perintah user**.
- **Tahap 2 (Setelah perintah user):** Bangun `modul-46-50.js`, `kotoba` Bab 46–50, `kaiwa-46-50.js`, **Bank Soal 5×100 = 500 soal Edisi 2** (`bab-46.json`..`bab-50.json` + `.js`), serta perintilan Kanji/Lab (`受身`, `使役`, `敬語`)/Referensi N4 lengkap.

**Blocked by:** 05 — Paket Blok 4 (Bab 41–45).

**Status:** resolved

### Tahap 1 — Rangkaian Materi `.md` (Jeda setelah selesai)
- [x] Riset internet memverifikasi seluruh Kotoba, Bunpou, dan acuan Kaiwa Bab 46–50 berdasarkan **Edisi 2 (`第2版`)**; item khusus Edisi 1 dicatat hanya sebagai `Ref. Ed. 1`
- [x] File `02-minna-no-nihongo-n4/bab-46-50.md` dan `ringkasan-konjugasi-dan-keigo-n4.md` lengkap di root folder N4

### Tahap 2 — Kaiwa, Kotoba/Modul, Bank Soal 100/Bab, & Perintilan (Eksekusi setelah perintah user)
- [x] Aset web `modul-46-50.js` & `kotoba` Bab 46–50 (wajib Edisi 2; `legacyOnly: true` untuk `Ref. Ed. 1`)
- [x] Skrip `web/data/kaiwa-46-50.js` lengkap & lulus `node tools/validate-kaiwa.mjs --bab=46,47,48,49,50`
- [x] Bank Soal `bab-46.json`..`bab-50.json` (**tepat 100 soal Edisi 2 per bab = 500 soal**) terkompilasi ke `.js` & lulus `node tools/validate-bank.mjs --bab=46,47,48,49,50`
- [x] Perintilan Bab 46–50 (entri Kanji, data Lab Pasif/Kausatif/Keigo, & `referensi-n4.js`) tersinkronisasi
