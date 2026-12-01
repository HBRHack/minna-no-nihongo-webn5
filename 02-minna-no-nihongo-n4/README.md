# Minna no Nihongo II — JLPT N4 (Bab 26 – 50)

Folder ini disiapkan untuk **Seri 2**: lanjutan resmi dari [`01-minna-no-nihongo-n5/`](../01-minna-no-nihongo-n5/README.md) yang mencakup **Bab 26 – 50** buku *Minna no Nihongo Shokyuu II* (みんなの日本語 初級 II) untuk tingkat **JLPT N4**.

---

## Struktur Folder

- [`bahan-sumber/`](./bahan-sumber/) — Tempat menaruh PDF, catatan, atau daftar kosakata sumber Bab 26–50 sebelum diekstrak.
- [`catatan-materi/`](./catatan-materi/) — Tempat menyimpan draf markdown Bab 26–30, 31–35, 36–40, 41–45, dan 46–50 (mengikuti format N5: Kotoba + Bunpou + Kaiwa + Latihan menyatu per bab).

---

## Peta Silabus Minna no Nihongo II (Bab 26 – 50)

| Kelompok Bab | Fokus Tata Bahasa (Bunpou) Inti |
| :--- | :--- |
| **Bab 26 – 30** | Penjelasan & alasan (`んです`), **Bentuk Potensial / Bisa** (`可能形`), `ながら`, `し` (penambahan alasan), `～てあります` & `～ておきます` (persiapan). |
| **Bab 31 – 35** | **Bentuk Maksud / Ajakan Kasual** (`意向形` + `と思っています`), `つもりです`, `ほうがいいです`, **Bentuk Perintah & Larangan** (`命令形・禁止形`), **Bentuk Bersyarat `～ば` & `～なら`**. |
| **Bab 36 – 40** | `ようにします・ようになります`, membungkus klausa dengan `の` (`のは・のが・のを`), dugaan `でしょう・かもしれません`, pertanyaan sisipan (`～かどうか` / kata tanya + `か`), `てみます`. |
| **Bab 41 – 45** | Memberi/menerima sopan (`いただきます・くださいます・やります`), tujuan (`ために・のに`), dugaan visual (`そうです`), `すぎます`, `やすい・にくい`, `ばあいは`, `のに` (padahal). |
| **Bab 46 – 50** | `ところ` (tepat akan/sedang/baru saja), `はず` (seharusnya), kabar angin (`そうです` / `ようです`), **Bentuk Pasif (`受身`)**, **Bentuk Kausatif (`使役`)**, & **Keigo (`尊敬語` / `謙譲語`)**. |

---

## URL Routing (Hash)

Sejak 2026-12-01 setiap perpindahan halaman PC & Mobile mengubah URL, sehingga
halaman bisa di-bookmark/dibagikan dan tombol Back kembali ke tampilan
sebelumnya (bukan keluar situs). Routing memakai **hash** agar semua aset relatif
(`./data/...`), Netlify, `serve.py`, dan Service Worker tetap bekerja tanpa
perubahan.

Contoh PC: `#/`, `#/bab/26`, `#/bab/26/quiz`, `#/lab`, `#/kanji`,
`#/refs/rambu`, `#/tes-akhir`.
Contoh Mobile: `#/kotoba/26`, `#/kquiz/26`, `#/modul/26`, `#/kaiwa/26`,
`#/refs/komunikasi`, `#/kanji/26`.

Rute PC yang dibuka di HP otomatis dipetakan ke tab terdekat
(`#/bab/26/quiz` → `#/modul/26`). Peta rute lengkap, keputusan desain, dan
checklist uji ada di
[`.scratch/n4/url-routing-hash/spec.md`](../.scratch/n4/url-routing-hash/spec.md).

Uji cepat:

```bash
python3 serve.py                              # http://localhost:8766
node --test tests/*.test.mjs                  # termasuk 11 tes router
node tools/check-version-sync.mjs             # ASSET_VERSION == CACHE_VERSION == ?v=
```

---

## Catatan Desain Lanjutan (Dari Seri 1 → Seri 2)

- **Transisi Furigana:** Tidak seperti Seri 1 (N5) yang memakai *romaji* sebagai alat bantu awal, di N4 pembacaan Kanji disiapkan mengarah ke **Furigana** (dengan opsi bantu toggle untuk pemula).
- **Format Konsisten:** Materi markdown direncanakan mengikuti format gabungan per bab (Kotoba, Bunpou, Kaiwa, Latihan) tanpa memecah file Kaiwa ke luar modul bab.
