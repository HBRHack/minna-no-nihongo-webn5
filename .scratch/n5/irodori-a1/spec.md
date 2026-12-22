# Spec: Adaptasi Irodori A1 (`入門` / Starter) — Jalur Pendamping Hidup & Kerja di Jepang

**Status:** `ready-for-agent`  
**Context:** `01-minna-no-nihongo-n5/` (terisolasi ketat dari N4/N3/N2; terpisah juga secara data, UI, & storage dari Bank Soal/Kotoba Minna no Nihongo I Ed. 2)  
**Sumber Kurikulum:** *Irodori: Japanese for Life in Japan — Starter (A1 / 入門)* (Japan Foundation, Nov 2020 — 9 topik · 18 bab · 79 Can-do)

---

## 1. Tujuan & Posisi Fitur

Menyediakan jalur belajar praktis berbasis **`Can-do`** (*"Saya bisa melakukan X di situasi nyata Y"*) yang mendampingi *Minna no Nihongo I (Bab 1–25)* di dalam repositori N5, tanpa mencampur bank soal atau progres JLPT N5.

- **Masuk ke N5 (`01-minna-no-nihongo-n5/`):** `Irodori 入門 (A1)` (18 bab · 79 Can-do).
- **Roadmap N4 (`.scratch/n4/irodori-a2/`):** kelak bila PDF `Irodori 初級 1 (A2)` & `初級 2 (A2)` tersedia, gunakan pola arsitektur `/irodori/` yang sama persis di `02-minna-no-nihongo-n4/`.

## 2. Arsitektur Kunci — Opsi A (Shell Mandiri `/irodori/`)

Supaya `01-minna-no-nihongo-n5/web/app.js` (~11,8k baris) dan `web/mobile/mobile.js` (~6,5k baris) **tidak makin bengkak dan tetap aman dari regresi**:

1. **Direktori Mandiri:** `01-minna-no-nihongo-n5/web/irodori/`
   - `index.html` — shell responsif Desktop + Mobile dengan tombol kembali ke Peta Bab (`../#/`).
   - `irodori.css` — styling terisolasi selaras variabel tema gelap/terang N5 (`data-theme`).
   - `irodori.js` — engine peta topik, checklist 79 Can-do, dialog audio, Real-World Cards, Life TIPS, Kanji 3 Font + Ketik, & kuis skenario.
   - `data/irodori-meta.js` — struktur lengkap 9 topik, 18 bab, dan 79 target Can-do (`01`–`79`).
   - `data/bab-01-06.js` — Gelombang 1 (Topik 1–3 · Bab 1–6 · Can-do `01`–`25`).
   - `data/bab-07-12.js` — Gelombang 2 (Topik 4–6 · Bab 7–12 · Can-do `26`–`51`).
   - `data/bab-13-18.js` — Gelombang 3 (Topik 7–9 · Bab 13–18 · Can-do `52`–`79`).
2. **Pintu Masuk di Peta Bab Utama (Minimal Touch):**
   - **Desktop (`web/app.js`):** 1 kartu/tombol pilihan **`🎨 Irodori A1 · Hidup di Jepang (18 Bab · 79 Can-do)`** pada Peta Bab menuju `./irodori/`.
   - **Mobile (`web/mobile/index.html`):** 1 tautan/pill pada Quick Strip menuju `../irodori/` (tetap patuh **Mobile Zero-JFT Policy**: 0 kemunculan `jft`/`linkJftN5` di `web/mobile/`).
3. **Storage Terisolasi:**
   - Key mandiri **`mnn_irodori_a1_v1`** di `localStorage` menyimpan:
     - `candoDone`: peta `{ "01": true, ... }` (target 79/79)
     - `cardMastered`: daftar kartu frasa/real-world yang sudah ditandai hafal
     - `quizScores`: skor terbaik per bab & per topik
     - `kanjiFont`: `"gothic" | "mincho" | "rounded"`
     - `showRomaji`: `boolean`
   - **Tidak menyentuh** `chapters`, `kotoba`, `wrongBank`, atau `mnn_profiles_v3` milik Minna N5.
4. **Offline PWA:** seluruh aset `web/irodori/*` didaftarkan ke `PRECACHE_URLS` dan routing shell di `web/sw.js` (naikkan `CACHE_VERSION` saat implementasi).

## 3. Standar Konten & Modernisasi (~5% Update Konteks Jepang Terbaru)

- **Adaptasi Orisinal & Etis:** memakai kerangka topik/Can-do Irodori sebagai acuan kurikuler; seluruh dialog, contoh kalimat, kartu situasi, dan penjelasan ditulis ulang secara orisinal & ringkas dalam Bahasa Indonesia (bukan salin-tempel mentah scan PDF).
- **Kebijakan Kana Murni + Pengecualian Papan/Makanan (Keputusan User 2026-12-22 — Fokus Conversation):**
  - **100% Hiragana & Katakana (0 Kanji)** untuk seluruh UI, metadata, dialog, frasa, `ぶんぽうノート`, `せいかつ TIPS`, & kuis agar cepat dibaca untuk fokus percakapan & listening.
  - **Pengecualian khusus (`keepKanji: true` pada `realWorldCards`):** papan kedai, rambu nyata (tombol alat, papan pintu, schedule board, rambu stasiun, jam buka toko, floor guide, papan diskon, tabel tarif), serta nama makanan/label menu pada kartu tersebut tetap memakai **Kanji + furigana ketat `漢字[かな]`** agar familiar saat dilihat di Jepang aslinya.
  - **Audio TTS `ja-JP`:** `audio` kana murni untuk Web Speech API `ja-JP` (100% jalan offline tanpa file MP3 ratusan MB).
  - **Romaji + Arti Indonesia:** tersedia di setiap dialog, kartu frasa, `ぶんぽうノート`, dan pembahasan.
- **Penyegaran Konteks Jepang Modern (2025–2026):**
  - Pembayaran: selain tunai & kartu, sertakan **`セルフレジ` (self-checkout)**, **QR (`PayPay` dll.)**, dan **Suica/PASMO digital di HP**.
  - Dokumen/komunikasi: catatan formulir online/QR menggantikan fax/kertas tertentu, serta catatan **`マイナ保険証`** untuk asuransi kesehatan.
  - Harga contoh disesuaikan dengan kisaran harga Jepang terkini.

## 4. Fitur Khas Irodori yang Diadaptasi

1. **Checklist 79 `Can-do`:** progress bar global (`X / 79`) + per topik + per bab agar terasa pencapaian nyata di situasi hidup/kerja.
2. **Real-World Cards:** kartu visual HTML/CSS ringan (bukan gambar berat) meniru stiker chat, formulir data diri, menu kedai, tombol remote AC/mesin cuci, schedule board, memo tulisan tangan, floor guide, dan papan diskon supermarket.
3. **`日本の生活 TIPS`:** catatan budaya praktis di tiap bab (mis. *sayoonara* vs *mata ashita*, etika *sumimasen*, *wasei-eigo*, *oshibori*, era Jepang, *coin locker*, *onsen*, *ATM*).
4. **Fokus Percakapan Kana Murni** *(menggantikan Kanji 3 Font atas keputusan user 2026-12-22)*: seluruh modul berfokus pada kecepatan baca Hiragana/Katakana, audio `ja-JP`, & kuis skenario percakapan.

## 5. Peta Lengkap 9 Topik × 18 Bab × 79 Can-do

| Gelombang | Topik | Bab | Judul / Tema | Rentang Can-do |
|---|---|---|---|---|
| **1** (`issues/02`) | 1. Starting to Speak Japanese | 1 | `おはようございます` (Salam & stiker chat) | `01–04` (4) |
| **1** | 1. Starting to Speak Japanese | 2 | `もういちど、お願いします` (Minta ulang & tanya istilah) | `05–07` (3) |
| **1** | 2. About Myself | 3 | `はじめまして` (Perkenalan, name tag & formulir) | `08–11` (4) |
| **1** | 2. About Myself | 4 | `東京に住んでいます` (Keluarga, usia, foto & SNS) | `12–15` (4) |
| **1** | 3. My Favorite Foods | 5 | `魚、好きですか？` (Suka/tidak suka, minum & sarapan) | `16–20` (5) |
| **1** | 3. My Favorite Foods | 6 | `枝豆2つください` (Fast food, restoran & papan kedai) | `21–25` (5) |
| **2** (`issues/03`) | 4. Homes and Workplaces | 7 | `部屋が4つあります` (Denah rumah & tombol elektronik) | `26–30` (5) |
| **2** | 4. Homes and Workplaces | 8 | `食堂にいます` (Ruang kantor, posisi & papan pintu) | `31–34` (4) |
| **2** | 5. Daily Life | 9 | `何時に起きますか？` (Jadwal harian & schedule board) | `35–38` (4) |
| **2** | 5. Daily Life | 10 | `ホチキス貸してください` (**Prioritas SSW**: instruksi kerja, memo, pinjam alat & checklist) | `39–43` (5) |
| **2** | 6. What I Like to Do | 11 | `趣味は何ですか？` (Hobi, libur & profil SNS) | `44–47` (4) |
| **2** | 6. What I Like to Do | 12 | `いっしょに行きましょう` (Pengumuman acara & balas ajakan) | `48–51` (4) |
| **3** (`issues/04`) | 7. Walking around Town | 13 | `何番線ですか？` (Transit kereta/bus & rambu stasiun) | `52–56` (5) |
| **3** | 7. Walking around Town | 14 | `トイレはどこですか？` (Tanya lokasi, posisi & jam buka toko) | `57–60` (4) |
| **3** | 8. At Stores | 15 | `カメラは何階ですか？` (Floor guide & rambu mal) | `61–65` (5) |
| **3** | 8. At Stores | 16 | `これ、いくらですか？` (Harga, konbini, `セルフレジ`/QR & diskon) | `66–70` (5) |
| **3** | 9. Holidays | 17 | `週末は何をしましたか？` (Akhir pekan, tarif & chat pulang) | `71–75` (5) |
| **3** | 9. Holidays | 18 | `日本で何がしたい？` (Rencana liburan, impian & wisata/onsen) | `76–79` (4) |

## 6. Rencana Issue Implementasi

1. [01-shell-irodori-dan-peta-79-cando.md](./issues/01-shell-irodori-dan-peta-79-cando.md) — Shell mandiri `/irodori/`, meta 9 topik/18 bab/79 Can-do, storage `mnn_irodori_a1_v1`, pintu masuk Peta Bab PC & Mobile, TTS, & PWA.
2. [02-gelombang-1-bab-01-06.md](./issues/02-gelombang-1-bab-01-06.md) — Konten Gelombang 1 (`bab-01-06.js`, Can-do `01–25`).
3. [03-gelombang-2-bab-07-12.md](./issues/03-gelombang-2-bab-07-12.md) — Konten Gelombang 2 (`bab-07-12.js`, Can-do `26–51`, prioritas Bab 10 SSW).
4. [04-gelombang-3-bab-13-18.md](./issues/04-gelombang-3-bab-13-18.md) — Konten Gelombang 3 (`bab-13-18.js`, Can-do `52–79`, modernisasi `セルフレジ`/QR/IC).
5. [05-latihan-kanji-3-font-kuis-dan-verifikasi.md](./issues/05-latihan-kanji-3-font-kuis-dan-verifikasi.md) — Kanji 3 Font + Ketik, Kuis Skenario Real-World, validator `validate-irodori-a1.mjs`, & sinkronisasi codemap N5.

## Comments
- Dibuat berdasarkan inspeksi langsung file `Irodori A1 Nyuumon Windi.pdf` (`515` halaman, Japan Foundation Nov 2020) dan keputusan user untuk memakai arsitektur terpisah dengan kartu pilihan `Irodori A1` di Peta Bab N5.
