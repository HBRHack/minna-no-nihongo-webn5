# Spec: Global Search Kotoba (Minna & Irodori A1) + Referensi Pronomina/こそあど & Konjungsi N5

**Status:** `ready-for-agent`  
**Context:** `01-minna-no-nihongo-n5/` (terisolasi ketat dari N4/N3/N2; data Minna no Nihongo I Ed. 2 juga tetap terpisah dari Irodori A1)  
**Target:** Desktop (`web/app.js`), Mobile (`web/mobile/mobile.js`), Shell Irodori A1 (`web/irodori/irodori.js`), Util Bersama (`web/shared-core.js`), Data Referensi (`web/data/referensi-minna.js`)

---

## 1. Tujuan

Memudahkan pembelajar N5 mencari kosakata secara instan tanpa berpindah-pindah bab, baik di **Minna no Nihongo I (Bab 1–25)** maupun di **Irodori A1 (Bab 1–18)**, dengan **filter arah pencarian (`Semua` / `JP → ID` / `ID → JP`)**, sekaligus melengkapi 2 celah materi paling sering membingungkan pemula di Referensi N5:

1. **Kata Ganti Orang (`Aku · Kamu · Dia · Kami · Mereka`) & Kata Tunjuk `こそあど` (`Ini · Itu · Itu Jauh · Mana`)**
2. **Konjungsi & Kata Sambung Wajib N5** (plus catatan kasual `だって` & `〜たって`)

---

## 2. Pilar Arsitektur & Ruang Lingkup

### Pilar 1 — Global Search Kotoba Minna N5 (`Bab 1–25`) + Toggle Opsional `+ Irodori A1`
- **Isolasi & lazy-load:** secara default hanya mencari Kotoba Minna N5 Bab 1–25 (0 beban data Irodori saat boot, tetap terisolasi dari N4/N3/N2).
- **Toggle sumber di Peta Bab:** chip/toggle sumber **`📘 Minna` (default ON)** dan **`🎨 + Irodori A1` (opsional, lazy-load saat dinyalakan)** — user bisa memilih **Minna saja**, **Irodori A1 saja**, atau **keduanya**. Bila keduanya aktif, hasil dikelompokkan terpisah per sumber (tidak dicampur acak) dengan **badge sumber & nomor bab eksplisit** (`📘 Minna · Bab X` / `🎨 Irodori A1 · Bab XX`).
- **Filter arah pencarian wajib 3 mode:**
  - `Semua` — cocokkan Kanji, Hiragana/Katakana, Romaji, maupun arti Indonesia.
  - `JP → ID` — khusus mencocokkan bentuk Jepang (Kanji/Kana) dan Romaji.
  - `ID → JP` — khusus mencocokkan arti Bahasa Indonesia.
- **Lokasi 1 — Peta Bab (Desktop `web/app.js:renderOverview` & Mobile `web/mobile/mobile.js`):**
  - Kotak **Global Search Kotoba** langsung di halaman Peta Bab lengkap dengan toggle sumber (`📘 Minna` / `🎨 + Irodori A1`) & chip arah (`Semua` / `JP → ID` / `ID → JP`).
  - Menampilkan **kartu hasil inline** tepat di bawah kotak cari: Jepang + Furigana (atau Kana Murni untuk hasil Irodori A1), Romaji, Arti Indonesia, **Badge Sumber + Nomor Bab (`📘 Minna · Bab 1–25` / `🎨 Irodori A1 · Bab 01–18`)**, tombol Audio `🔊`, dan tombol **"Buka di Kotoba Bab X"** (untuk Minna) atau **"Buka Irodori Bab X"** (`./irodori/#/bab/X`, untuk Irodori A1).
- **Lokasi 2 — Tab/Skill Kotoba Existing (Desktop `#inpKotobaSearch` & Mobile `#mKotobaSearch`):**
  - Tambah toggle **"🌐 Cari Semua Bab"** di sebelah kotak cari.
  - Tambah filter arah **`Semua` / `JP → ID` / `ID → JP`**.
  - **Auto-saran lintas Bab:** bila pencarian di Bab aktif menghasilkan 0 kata, tampilkan banner saran jumlah hasil yang ditemukan di bab lain dengan 1 klik untuk mengaktifkan mode semua bab.

### Pilar 2 — Global Search Kotoba Irodori A1 (`web/irodori/`)
- **Isolasi data:** tetap berada di dalam shell mandiri `/irodori/` (tidak memuat data Irodori ke dalam Minna utama).
- **Cakupan:** seluruh kosakata (`vocab`: kata & ungkapan) dan frasa dialog (`phrases`) Irodori A1 Bab 1–18.
- **Filter arah pencarian:** `Semua` / `JP → ID` / `ID → JP`.
- **Lokasi:**
  - Peta 9 Topik (`#/`, `renderMapView` di `web/irodori/irodori.js`): blok **Global Search Kotoba Irodori** dengan kartu hasil inline (Kana murni sesuai kebijakan Irodori A1, Romaji, Arti, Badge Bab & jenis `Kata`/`Ungkapan`, Audio `🔊`, tombol **"Buka Bab X"** & **"Latih di Flashcard"**).
  - Upgrade `filterFlashcardsBySearch` (`web/irodori/irodori.js:2426`) agar mendukung filter arah `Semua` / `JP → ID` / `ID → JP` di `#/flashcards`.

### Pilar 3 — 2 Topik Referensi Baru di `web/data/referensi-minna.js` (`21 → 23` topik)
- **Standar Penulisan Wajib:**
  - Mengikuti **Pola Penjelasan Manusiawi 5 langkah**: (1) Konteks & Alasan (*The Why*), (2) Model Mental / Analogi (*Intuition First*), (3) Potongan Aturan Inti (*Micro-Chunk*), (4) Kontras & Batas Salah (*Non-Examples*), (5) Aksi Langsung (*Active Testing* / Kuis MCQ).
  - Wajib menyertakan **Hiragana/Katakana + Romaji** pada setiap entri dan contoh.
  - **0 bare Kanji** — semua Kanji memakai notasi furigana ketat `漢字[かな]`.
  - Seluruh soal kuis baru memakai `type: "mcq"` (**0 soal `input`**).
- **Topik 1 — `pronomina_kosoado`:** *Kata Ganti Orang (`Aku · Kamu · Dia · Kami · Mereka`) & Kata Tunjuk `こそあど` (`Ini · Itu · Itu Jauh`)* + 10 soal MCQ.
- **Topik 2 — `konjungsi_n5`:** *Konjungsi & Kata Sambung Wajib N5* (termasuk blok khusus **Catatan Percakapan/Kasual: `だって` & `〜たって`**) + 10 soal MCQ.
- **Grup Filter Referensi (`REF_GROUPS`):** masukkan kedua ID ke grup `waktu_angka` (`"🔢 Angka, Waktu & Tata Bahasa"`) di `web/app.js` dan `web/mobile/mobile.js`.

---

## 3. Guard & Pengujian Wajib

1. `tools/test-input-placeholder.mjs` — tetap menjaga `inputs.length === 88` (tidak menambah soal `input` baru).
2. `tools/test-kana-kanji-quiz.mjs` — perbarui assert jumlah topik Referensi dari `21` (`210 soal`) menjadi `23` (`230 soal unik valid`).
3. **Mobile Zero-JFT Policy** — `0` kemunculan `/\bjft\b|linkJftN5/i` di seluruh `01-minna-no-nihongo-n5/web/mobile/`.
4. Uji unit pencarian global baru (`tools/test-global-kotoba-search.mjs`) untuk arah `all` / `jp-id` / `id-jp`, ranking prefix, dan edge case.
5. Validasi Irodori A1 (`tools/validate-irodori-a1.mjs` / `tools/test-critical-fixes.mjs`) tetap lulus.
6. Setelah implementasi kode, jalankan `codemap.py update .` dan `codemap.py check-update` di `01-minna-no-nihongo-n5/`.

---

## 4. Daftar Issue Implementasi

| No | File Issue | Fokus | Status |
|---|---|---|---|
| 01 | [01-global-search-kotoba-minna-n5.md](./issues/01-global-search-kotoba-minna-n5.md) | Helper `shared-core.js` + Global Search Kotoba Minna di Peta Bab & Tab Kotoba (PC & Mobile) | `done` |
| 02 | [02-global-search-kotoba-irodori-a1.md](./issues/02-global-search-kotoba-irodori-a1.md) | Global Search Kotoba Irodori A1 di Peta 9 Topik `#/` & upgrade filter `#/flashcards` | `done` |
| 03 | [03-referensi-kata-ganti-orang-dan-kata-tunjuk-n5.md](./issues/03-referensi-kata-ganti-orang-dan-kata-tunjuk-n5.md) | Topik `pronomina_kosoado` (`Aku/Kamu/Dia/Kami/Mereka` + `こそあど`) + 10 MCQ | `done` |
| 04 | [04-referensi-konjungsi-wajib-n5.md](./issues/04-referensi-konjungsi-wajib-n5.md) | Topik `konjungsi_n5` (inti N5 + blok kasual `だって`/`〜たって`) + 10 MCQ & update guard | `done` |
