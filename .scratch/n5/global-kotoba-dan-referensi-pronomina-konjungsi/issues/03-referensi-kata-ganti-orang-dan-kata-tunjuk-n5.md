# Issue 03: Referensi N5 — Kata Ganti Orang (`Aku · Kamu · Dia · Kami · Mereka`) & Kata Tunjuk `こそあど` (`Ini · Itu · Itu Jauh`)

Status: done  
Spec: [../spec.md](../spec.md)

## Tujuan

Menambahkan topik Referensi baru **`pronomina_kosoado`** ke `01-minna-no-nihongo-n5/web/data/referensi-minna.js` agar pembelajar N5 benar-benar paham **kata ganti orang (`Aku / Kamu / Dia / Kami / Mereka`)**, etika budaya Jepang (kenapa `あなた` dihindari), serta sistem **kata tunjuk `こそあど` (`Ini / Itu / Itu Jauh / Mana`)** lengkap dengan **10 soal kuis MCQ**.

## Lingkup Pekerjaan

1. **Tambah Topik `pronomina_kosoado` di `01-minna-no-nihongo-n5/web/data/referensi-minna.js`:**
   - Wajib mengikuti **Pola Penjelasan Manusiawi 5 langkah**:
     1. *Konteks & Alasan (The Why)*: kenapa menerjemahkan "kamu = `あなた`" secara mentah terdengar kaku/tidak sopan di Jepang, dan kenapa pembagian jarak 3 zona (`こ・そ・あ`) berbeda dari bahasa Indonesia yang hanya punya 2 (*ini / itu*).
     2. *Model Mental / Analogi*: gambar zona jarak — **こ** (gelembung pembicara), **そ** (gelembung lawan bicara), **あ** (jauh dari keduanya), **ど** (tanda tanya).
     3. *Potongan Aturan Inti*: tabel ringkas & jelas per kategori (maks. 1–3 baris per aturan).
     4. *Kontras & Batas Salah*: contoh ❌ salah vs ✅ benar (termasuk jebakan `かれ`/`かのじょ` yang bisa berarti pacar, dan `*これ ほん です` vs `この ほん です`).
     5. *Aksi Langsung*: 10 soal kuis MCQ interaktif (`type: "mcq"`).
   - **Bagian 1 — Kata Ganti Orang (`Aku · Kamu · Dia · Kami · Mereka`):**
     - **Aku:** `わたし` (netral/sopan), `ぼく` (pria kasual-sopan), `おれ` (pria sangat kasual/kasar).
     - **Kamu:** `あなた` (peringatan: hindari ke atasan/guru/orang asing; lazim dipakai istri ke suami atau pada iklan/formulir), `きみ` (ke bawahan/akrab), alternatif alami **`[Nama] + さん`** atau jabatan (`せんせい`, `てんちょう`).
     - **Dia:** `かれ` (dia laki-laki / juga berarti pacar laki-laki), `かのじょ` (dia perempuan / juga berarti pacar perempuan), alternatif aman/sopan `あのひと` / `あのかた`.
     - **Kami / Kita:** `わたしたち` (umum/sopan; bahasa Jepang tidak memisahkan inklusif vs eksklusif), `ぼくら` (pria kasual).
     - **Mereka & Kalian:** `かれら` (mereka), `あのひとたち` (mereka — lebih alami), `みなさん` (kalian/hadirin sopan), `みんな` (kalian/semua kasual).
   - **Bagian 2 — Kata Tunjuk `こそあど` (`Ini · Itu · Itu Jauh · Mana`):**
     - **Benda mandiri:** `これ` (ini), `それ` (itu dekatmu), `あれ` (itu jauh), `どれ` (yang mana).
     - **Penunjuk + Kata Benda:** `この` + N, `その` + N, `あの` + N, `どの` + N.
     - **Tempat:** `ここ` (di sini), `そこ` (di situ), `あそこ` (di sana jauh), `どこ` (di mana).
     - **Arah & Bentuk Sopan:** `こちら` (sebelah sini / orang ini), `そちら` (sebelah situ / pihak Anda), `あちら` (sebelah sana / beliau), `どちら` (sebelah mana / yang mana dari dua).
     - **Jenis / Sifat:** `こんな` (seperti ini), `そんな` (seperti itu), `あんな` (seperti itu jauh), `どんな` (yang seperti apa).
   - **Standar Format Wajib:**
     - Wajib menyertakan **Hiragana/Katakana + Romaji + Arti Indonesia** di setiap baris & contoh.
     - **0 bare Kanji** — semua Kanji wajib ber-furigana `漢字[かな]`.
     - **10 soal kuis unik** bertipe **`mcq`** (0 soal `input` agar guard `inputs.length === 88` aman).
2. **Daftarkan ID ke Grup Filter Referensi:**
   - Tambahkan `"pronomina_kosoado"` ke grup `"waktu_angka"` (`"🔢 Angka, Waktu & Tata Bahasa"`) pada `REF_GROUPS` di:
     - `01-minna-no-nihongo-n5/web/app.js`
     - `01-minna-no-nihongo-n5/web/mobile/mobile.js`

## Detail Teknis & File Terkait

- `01-minna-no-nihongo-n5/web/data/referensi-minna.js` — tambah objek topik `pronomina_kosoado`.
- `01-minna-no-nihongo-n5/web/app.js` — `REF_GROUPS` (`waktu_angka`).
- `01-minna-no-nihongo-n5/web/mobile/mobile.js` — `REF_GROUPS` (`waktu_angka`).
- **Guard:** pastikan `tools/test-input-placeholder.mjs` tetap `88` (jangan gunakan `type: "input"`).

## Kriteria Selesai

- [x] Topik `pronomina_kosoado` tersedia di `referensi-minna.js` dengan Bagian Kata Ganti Orang lengkap (`Aku/Kamu/Dia/Kami/Mereka`) + Bagian `こそあど` (`Ini/Itu/Itu Jauh/Mana`).
- [x] Seluruh penjelasan mengikuti 5 urutan kognitif Penjelasan Manusiawi dan memuat Hiragana/Katakana + Romaji + kontras salah vs benar.
- [x] 0 bare Kanji (semua `it.jp` Kana murni TTS-safe, padanan Kanji di `it.kanji`, tanpa bracket `漢字[かな]` mentah) dan tepat 10 soal kuis `mcq` unik (0 soal `input`).
- [x] ID `"pronomina_kosoado"` terdaftar di `REF_GROUPS` (`waktu_angka`) Desktop & Mobile.
- [x] Guard `tools/test-input-placeholder.mjs` tetap lulus pada `88`.

## Comments
- **Selesai (2026-12-27):** Topik `pronomina_kosoado` (6 grup · 33 item · 10 soal MCQ `rpro_1`–`rpro_10`) ditambahkan ke `web/data/referensi-minna.js` dengan format TTS-safe sesuai renderer `esc()` (tanpa bracket `漢字[かな]`). Didaftarkan di `REF_GROUPS` (`waktu_angka`) pada `web/app.js` dan `web/mobile/mobile.js`. Seluruh suite N5 (`test-input-placeholder.mjs` = `88`, `test-kana-kanji-quiz.mjs` = `23` topik / `230` soal, `test-global-kotoba-search.mjs` = Zero-JFT PASS) lulus hijau.
