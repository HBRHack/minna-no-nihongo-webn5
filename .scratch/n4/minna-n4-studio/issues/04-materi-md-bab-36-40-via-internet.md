# 04 — Paket Blok 3 (Bab 36–40): Tahap 1 Materi `.md` & Tahap 2 Aset Web (Kotoba, Kaiwa, 500 Soal, Perintilan)

**What to build:** Paket vertikal lengkap **Bab 36–40** mengacu pada **Minna no Nihongo II Edisi 2 (`第2版`)** (`ようにします・ようになります`, nominalisasi `の`, `でしょう・かもしれません`, pertanyaan sisipan `～かどうか`, `～てみます`), dikerjakan dalam **2 Tahap**:
- **Tahap 1 (Rangkaian Materi → JEDA):** Riset internet & tulis `02-minna-no-nihongo-n4/bab-36-40.md` (Kotoba + `Ref. Ed. 1` + Bunpou + Kaiwa + Latihan), lalu **berhenti menunggu perintah user**.
- **Tahap 2 (Setelah perintah user):** Bangun `modul-36-40.js`, `kotoba` Bab 36–40, `kaiwa-36-40.js`, **Bank Soal 5×100 = 500 soal Edisi 2** (`bab-36.json`..`bab-40.json` + `.js`), serta perintilan Kanji/Lab/Referensi Bab 36–40.

**Blocked by:** 03 — Paket Blok 2 (Bab 31–35).

**Status:** resolved

### Tahap 1 — Rangkaian Materi `.md` (Jeda setelah selesai)
- [x] Riset internet memverifikasi Kotoba, Bunpou, dan acuan Kaiwa Bab 36–40 berdasarkan **Edisi 2 (`第2版`)**; item khusus Edisi 1 dicatat hanya sebagai `Ref. Ed. 1`
- [x] File `02-minna-no-nihongo-n4/bab-36-40.md` ditulis lengkap mengikuti konvensi blok sebelumnya + Latihan & Kunci Jawaban

### Tahap 2 — Kaiwa, Kotoba/Modul, Bank Soal 100/Bab, & Perintilan (Eksekusi setelah perintah user)
- [x] Aset web `modul-36-40.js` & `kotoba` Bab 36–40 (wajib Edisi 2; `legacyOnly: true` untuk `Ref. Ed. 1`)
- [x] Skrip `web/data/kaiwa-36-40.js` lengkap & lulus `node tools/validate-kaiwa.mjs --bab=36,37,38,39,40`
- [x] Bank Soal `bab-36.json`..`bab-40.json` (**tepat 100 soal Edisi 2 per bab = 500 soal**) terkompilasi ke `.js` & lulus `node tools/validate-bank.mjs --bab=36,37,38,39,40`
- [x] Perintilan Bab 36–40 (entri Kanji, data Lab/Referensi) tersinkronisasi
