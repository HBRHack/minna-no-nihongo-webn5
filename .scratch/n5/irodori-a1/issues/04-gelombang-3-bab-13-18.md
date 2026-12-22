# Issue 04: Konten Gelombang 3 — Topik 7–9, Bab 13–18 (Can-do `52`–`79`) + Modernisasi Jepang Terkini

Status: done  
Blocked by: 01  
Spec: [../spec.md](../spec.md)

## Tujuan

Mengisi konten lengkap orisinal berbahasa Indonesia untuk **Gelombang 3** di **`01-minna-no-nihongo-n5/web/irodori/data/bab-13-18.js`** mencakup **Topik 7–9 · Bab 13–18 · Can-do `52`–`79`**, sekaligus menyegarkan contoh belanja, kasir, pembayaran, dan asuransi ke konteks Jepang modern (2025–2026).

## Cakupan Bab & Can-do

1. **Topik 7 — Walking around Town**
   - **Bab 13 (`52–56`):** Tanya arah bus/kereta (`何番線ですか？`), pengumuman stasiun & tanya posisi (`すみません、今どこですか？`), lama perjalanan (`1時間ぐらいかかります`), tanya rute ke balai kota, **Real-World Card: Rambu Stasiun**.
     - *Life TIPS:* komuter kerja, transportasi umum, *coin locker*, ATM.
   - **Bab 14 (`57–60`):** Tanya lokasi toilet/ATM, kabari posisi lewat telepon (`今、改札の前にいます`), kesan keliling kota, **Real-World Card: Papan Jam Buka Toko (`営業中・準備中・定休日`)**.
     - *Life TIPS:* suasana *shoutengai* (jalan perbelanjaan), mesin penjual otomatis (*jidouhanbaiki*).
2. **Topik 8 — At Stores**
   - **Bab 15 (`61–65`):** Tanya tempat beli barang, **Real-World Card: Floor Guide Mal**, tanya lantai barang (`カメラは何階ですか？`), komentar barang bareng teman, **Real-World Card: Rambu Mal & Lift**.
     - *Life TIPS:* jenis toko Jepang, tombol lift, cara hitung lantai gedung (`1F/B1F/R`), payung & sebutan toilet.
   - **Bab 16 (`66–70` — ⭐ Modernisasi Pembayaran):** Dengar harga barang, tanya harga staf, sebut berat/jumlah belanja (`ひき肉200gください`), kasir konbini (`こちら、温めますか？`), **Real-World Card: Papan Diskon (`割引・半額・％引き`)**.
     - *Pembaruan modern:* tambahkan dialog **self-checkout (`セルフレジ`)**, **pembayaran QR (`PayPay` dll.)**, & **Suica/PASMO digital di HP**, plus kisaran harga realistis terbaru.
     - *Life TIPS:* uang kertas/koin terbaru, pembayaran elektronik, cara tanya harga.
3. **Topik 9 — Holidays**
   - **Bab 17 (`71–75`):** Cerita akhir pekan, ungkap kesan (`楽しかったです`), foto bareng keluarga, **Real-World Card: Tabel Tarif Fasilitas Umum**, **Real-World Card: Chat Selesai Pulang (`今、家に着きました`)**.
     - *Life TIPS:* jajanan populer (*onigiri, taiyaki, korokke*), akuarium, manga-kissa.
   - **Bab 18 (`76–79`):** Rencana Golden Week, impian di Jepang (`日本で何がしたい？`), post perjalanan SNS, cerita wisata & pengalaman *onsen* (`露天風呂`).
     - *Life TIPS:* Golden Week, Shinkansen, Gunung Fuji, etiket dasar *onsen*, serta catatan modern **`マイナ保険証`** saat bepergian/tinggal.

## Struktur Wajib per Bab

Sama persis dengan Issue 02 & 03 (**Mode Kana Murni + Pengecualian `keepKanji: true` khusus Kartu Papan/Rambu Nyata & Nama Makanan, tanpa `kanjiWords`**): `dialogs[]`, `phrases[]`, `grammarNotes[]`, `realWorldCards[]` (khusus Bab 13 rambu stasiun, Bab 14 papan jam buka toko, Bab 15 floor guide & rambu mal/lift, Bab 16 papan diskon & label kasir, Bab 17 tabel tarif — pakai `keepKanji: true` dengan furigana `漢字[かな]`), `lifeTips[]`, dan `quiz[]` (4–5 soal/bab).

## Kriteria Selesai

- [x] `bab-13-18.js` memuat tepat Bab 13–18 mencakup Can-do `52`–`79`.
- [x] Bab 16 memuat konteks modern `セルフレジ` (self-checkout), QR, dan kartu IC digital HP; Bab 18 memuat catatan `マイナほけんしょう`.
- [x] **0 Kanji** di seluruh dialog/frasa/tata bahasa/tips/kuis; Kanji **hanya** pada kartu papan/rambu nyata & nama makanan bertanda `keepKanji: true` (wajib ber-furigana `漢字[かな]`, 0 bare Kanji); semua `audio` kana murni; romaji & arti lengkap.
- [x] `node --check web/irodori/data/bab-13-18.js` lulus.

## Comments

- **2026-12-22 — Selesai:** `web/irodori/data/bab-13-18.js` diisi penuh untuk Bab 13–18 (Can-do `52`–`79`): 18 dialog (73 baris), 50 frasa, 18 catatan tata bahasa, 10 kartu `realWorldCards` (8 `keepKanji: true` ber-furigana ketat + 2 Kana murni), 22 `lifeTips`, 30 soal `quiz`, dan 242 field `audio` Kana murni. Konteks modern 2025–2026 (`セルフレジ`, `PayPay`/QR, `Suica`/`PASMO` digital HP, uang kertas 2024–2026, serta `マイナほけんしょう`) lengkap. `node --check` dan audit skrip Node lulus (0 error, 0 `kanjiWords`, 0 bare Kanji, 0 bracket bocor).
