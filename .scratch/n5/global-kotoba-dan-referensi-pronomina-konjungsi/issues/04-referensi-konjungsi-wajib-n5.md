# Issue 04: Referensi N5 — Konjungsi & Kata Sambung Wajib N5 (Plus Catatan Kasual `だって` & `〜たって`)

Status: done  
Spec: [../spec.md](../spec.md)

## Tujuan

Menambahkan topik Referensi baru **`konjungsi_n5`** ke `01-minna-no-nihongo-n5/web/data/referensi-minna.js` untuk merangkum seluruh kata sambung inti N5 (Bab 1–25) secara terstruktur, dilengkapi blok khusus **Catatan Percakapan/Kasual: `だって` & `〜たって`** serta **10 soal kuis MCQ**, dan memperbarui guard jumlah topik Referensi N5 (`21 → 23`).

## Lingkup Pekerjaan

1. **Tambah Topik `konjungsi_n5` di `01-minna-no-nihongo-n5/web/data/referensi-minna.js`:**
   - Wajib mengikuti **Pola Penjelasan Manusiawi 5 langkah**:
     1. *Konteks & Alasan (The Why)*: kenapa kalimat N5 sering terasa patah-patah seperti robot tanpa kata sambung yang tepat.
     2. *Model Mental / Analogi*: kata sambung sebagai "rambu lalu lintas kalimat" (Lanjut ➡, Putar Balik ↩, Akibat ⬇, Pilih/Daftar 📑).
     3. *Potongan Aturan Inti*: kelompokkan per fungsi kognitif dengan pola sambung ringkas.
     4. *Kontras & Batas Salah*: bedakan konjungsi yang sering tertukar (`そして` vs `それから`, `でも` awal kalimat vs `〜が` tengah kalimat, `だから` vs `〜から`, baku vs kasual).
     5. *Aksi Langsung*: 10 soal kuis MCQ (`type: "mcq"`).
   - **Kelompok 1 — Menambah & Mengurutkan:**
     - `そして` (*dan / lalu* — menambah informasi setara)
     - `それから` (*setelah itu / lalu* — urutan waktu atau tambahan list)
     - `それに` (*selain itu / lagi pula* — memperkuat alasan)
     - `〜も` (*juga / baik A maupun B* — partikel penyama)
     - `〜てから` (*setelah melakukan A, baru B*)
     - `〜まえに` (*sebelum melakukan...*)
     - `〜あとで` (*sesudah melakukan...*)
   - **Kelompok 2 — Pertentangan & Kontras:**
     - `でも` (*tetapi* — berdiri di awal kalimat baru)
     - `〜が` (*tetapi / permisi...* — menyambung 2 klausa dalam 1 kalimat sopan)
     - `〜ても` (*meskipun / walaupun* — Bab 25)
   - **Kelompok 3 — Sebab-Akibat & Kondisi:**
     - `だから` (*oleh karena itu / jadi* — awal kalimat akibat)
     - `〜から` (*karena* — menempel di akhir klausa alasan)
     - `〜と` (*kalau/jika terjadi A, otomatis B* — Bab 23)
   - **Kelompok 4 — Daftar Aksi:**
     - `〜たり〜たり` (*melakukan A, B, dan lain-lain* — Bab 19)
   - **Blok Khusus — Catatan Percakapan / Kasual (`だって` & `〜たって`):**
     - `だって` = *soalnya / tapi kan...* (memberi alasan bernada membela diri / kasual dalam obrolan akrab). **Jangan dipakai di situasi formal/ujian N5** — gunakan `〜から` atau `〜んですから`.
     - `〜たって` = versi kasual dari **`〜ても`** (*meskipun / kalaupun tetap saja...*). **Jangan dipakai di situasi formal/ujian N5** — gunakan `〜ても`.
   - **Standar Format Wajib:**
     - Wajib menyertakan **Hiragana/Katakana + Romaji + Arti Indonesia** di setiap entri & contoh kalimat.
     - **0 bare Kanji** — semua Kanji wajib ber-furigana `漢字[かな]`.
     - **10 soal kuis unik** bertipe **`mcq`** (0 soal `input`).
2. **Daftarkan ID ke Grup Filter Referensi:**
   - Tambahkan `"konjungsi_n5"` ke grup `"waktu_angka"` (`"🔢 Angka, Waktu & Tata Bahasa"`) pada `REF_GROUPS` di `01-minna-no-nihongo-n5/web/app.js` dan `01-minna-no-nihongo-n5/web/mobile/mobile.js`.
3. **Perbarui Guard Test & Codemap:**
   - Perbarui `01-minna-no-nihongo-n5/tools/test-kana-kanji-quiz.mjs`: jumlah topik Referensi `21` → **`23`** dan jumlah soal unik `210` → **`230`**.
   - Verifikasi `tools/test-input-placeholder.mjs` tetap **`88`**.
   - Setelah eksekusi seluruh issue N5, jalankan `codemap.py update .` dan `codemap.py check-update` di `01-minna-no-nihongo-n5/`.

## Detail Teknis & File Terkait

- `01-minna-no-nihongo-n5/web/data/referensi-minna.js` — tambah topik `konjungsi_n5`.
- `01-minna-no-nihongo-n5/web/app.js` — `REF_GROUPS` (`waktu_angka`).
- `01-minna-no-nihongo-n5/web/mobile/mobile.js` — `REF_GROUPS` (`waktu_angka`).
- `01-minna-no-nihongo-n5/tools/test-kana-kanji-quiz.mjs` — update assertion `21 → 23` topik (`210 → 230` soal).
- `01-minna-no-nihongo-n5/tools/test-input-placeholder.mjs` — pastikan tetap `88`.

## Kriteria Selesai

- [x] Topik `konjungsi_n5` memuat seluruh 14 konjungsi inti N5 terkelompok per fungsi + blok khusus Catatan Kasual `だって` & `〜たって`.
- [x] Seluruh penjelasan mengikuti 5 urutan Penjelasan Manusiawi dan menyertakan Hiragana/Katakana + Romaji + contoh kontras.
- [x] 0 bare Kanji (semua `it.jp` Kana murni TTS-safe, padanan Kanji di `it.kanji`, tanpa bracket `漢字[かな]` mentah) dan tepat 10 soal kuis `mcq` unik (0 soal `input`).
- [x] ID `"konjungsi_n5"` terdaftar di `REF_GROUPS` (`waktu_angka`) Desktop & Mobile.
- [x] `tools/test-kana-kanji-quiz.mjs` (23 topik / 230 soal) dan `tools/test-input-placeholder.mjs` (88 input) lulus hijau.

## Comments
- **Selesai (2026-12-27):** Topik `konjungsi_n5` (5 grup · 20 item · 10 soal MCQ `rknj_1`–`rknj_10`, mencakup 14 konjungsi inti + blok khusus catatan kasual `だって` & `〜たって`) ditambahkan ke `web/data/referensi-minna.js`. Didaftarkan di `REF_GROUPS` (`waktu_angka`) pada `web/app.js` dan `web/mobile/mobile.js`. Guard `tools/test-kana-kanji-quiz.mjs` diperbarui ke `23` topik / `230` soal unik valid (termasuk assertion pendaftaran di PC & Mobile). Seluruh suite N5 lulus hijau.
- **Pembaruan JapanesePod101 (2026-12-27):** Topik `konjungsi_n5` diperkaya dari 5 grup (20 item) menjadi **8 grup · 40 item · 10 soal MCQ `rknj_1`–`rknj_10`** menyerap 6 kategori JapanesePod101 (*Correlate Similar Thoughts, Condition, Cause, Opposition, Choices, Other Useful Conjunctions*) + pola sambung inti Minna I (Bab 1–25) dengan label register eksplisit (`[Inti N5]`, `[Catatan Formal]`, `[Catatan Transisi]`, `[Catatan Percakapan]`, `[Catatan Kasual]`). Ditambahkan: `と/や〜など/〜か〜`, `また`, `〜て`, `もし〜たら/〜たら`, `ですから/それで/〜ので`, `〜けど/しかし/それでも`, `それとも/または (もしくは・あるいは)`, `ところで/それでは (じゃあ)/たとえば/つまり`, serta kontras N5 (`と` vs `や`, `〜たら` vs `〜と`, `でも` vs `〜が`). Audit TTS-safe + 0 bracket furigana + seluruh suite test/validator N5 lulus hijau.
