# 05 — Paket Blok 4 (Bab 41–45): Tahap 1 Materi `.md` & Tahap 2 Aset Web (Kotoba, Kaiwa, 500 Soal, Perintilan)

**What to build:** Paket vertikal lengkap **Bab 41–45** mengacu pada **Minna no Nihongo II Edisi 2 (`第2版`)** (`いただきます・くださいます・やります`, `ために・のに`, dugaan visual `そうです`, `すぎます`, `やすい・にくい`, `ばあいは`, `のに`), dikerjakan dalam **2 Tahap**:
- **Tahap 1 (Rangkaian Materi → JEDA):** Riset internet & tulis `02-minna-no-nihongo-n4/bab-41-45.md` (Kotoba + `Ref. Ed. 1` + Bunpou + Kaiwa + Latihan), lalu **berhenti menunggu perintah user**.
- **Tahap 2 (Setelah perintah user):** Bangun `modul-41-45.js`, `kotoba` Bab 41–45, `kaiwa-41-45.js`, **Bank Soal 5×100 = 500 soal Edisi 2** (`bab-41.json`..`bab-45.json` + `.js`), serta perintilan Kanji/Lab/Referensi Bab 41–45.

**Blocked by:** 04 — Paket Blok 3 (Bab 36–40).

**Status:** resolved

### Tahap 1 — Rangkaian Materi `.md` (Jeda setelah selesai)
- [x] Riset internet memverifikasi Kotoba, Bunpou, dan acuan Kaiwa Bab 41–45 berdasarkan **Edisi 2 (`第2版`)**; item khusus Edisi 1 dicatat hanya sebagai `Ref. Ed. 1`
- [x] File `02-minna-no-nihongo-n4/bab-41-45.md` ditulis lengkap mengikuti konvensi blok sebelumnya + Latihan & Kunci Jawaban

### Tahap 2 — Kaiwa, Kotoba/Modul, Bank Soal 100/Bab, & Perintilan (Eksekusi setelah perintah user)
- [x] Aset web `modul-41-45.js` & `kotoba` Bab 41–45 (wajib Edisi 2; `legacyOnly: true` untuk `Ref. Ed. 1`)
- [x] Skrip `web/data/kaiwa-41-45.js` lengkap & lulus `node tools/validate-kaiwa.mjs --bab=41,42,43,44,45`
- [x] Bank Soal `bab-41.json`..`bab-45.json` (**tepat 100 soal Edisi 2 per bab = 500 soal**) terkompilasi ke `.js` & lulus `node tools/validate-bank.mjs --bab=41,42,43,44,45`
- [x] Perintilan Bab 41–45 (entri Kanji, data Lab/Referensi pemberian-penerimaan lanjutan) tersinkronisasi
