# Issue 03: Konten Gelombang 2 — Topik 4–6, Bab 7–12 (Can-do `26`–`51`) · Prioritas SSW

Status: done  
Blocked by: 01  
Spec: [../spec.md](../spec.md)

## Tujuan

Mengisi konten lengkap orisinal berbahasa Indonesia untuk **Gelombang 2** di **`01-minna-no-nihongo-n5/web/irodori/data/bab-07-12.js`** mencakup **Topik 4–6 · Bab 7–12 · Can-do `26`–`51`**, dengan penekanan ekstra pada **Bab 10 (Instruksi Kerja, Konfirmasi Jumlah, & Memo Tulisan Tangan)** yang paling berguna untuk magang/SSW.

## Cakupan Bab & Can-do

1. **Topik 4 — Homes and Workplaces**
   - **Bab 7 (`26–30`):** Denah rumah (`ここは台所です`), cek perlengkapan (`電子レンジはありますか？`), deskripsi kamar (`ちょっとせまいです`), jenis hunian, **Real-World Card: Tombol Mesin Cuci & Remote AC**.
     - *Life TIPS:* rumah Jepang, *futon*, jenis apartemen (`アパート` vs `マンション`), sistem alamat Jepang.
   - **Bab 8 (`31–34`):** Tur ruang kantor, tanya keberadaan orang (`食堂にいます`), tanya letak alat kerja (`はさみは、そこにあります`), **Real-World Card: Papan Pintu Ruangan Kantor**.
     - *Life TIPS:* seragam kerja, teh di kantor, catatan transisi *fax* → email/QR, *chourei* (apel pagi).
2. **Topik 5 — Daily Life**
   - **Bab 9 (`35–38`):** Jam bangun/tidur, jadwal kerja harian, **Real-World Card: Schedule Board Kantor**, atur waktu yang kosong (`私は日曜日がいいです`).
     - *Life TIPS:* sistem jam 24 jam, *wasei-eigo*, isi daya HP & fasilitas umum.
   - **Bab 10 (`39–43` — ⭐ Prioritas Kerja/SSW):** Menerima instruksi kerja singkat (`ちょっと手伝ってください`, `置いて/片付けて/捨てて`), konfirmasi & tanya ulang jumlah (`すみません、いくつですか？`), **Real-World Card: Memo Tulisan Tangan Kerja**, pinjam barang kantor (`スマホの充電器、ありますか？`), **Real-World Card: Checklist Perlengkapan**.
     - *Life TIPS:* budaya konfirmasi ulang di tempat kerja agar tidak salah tugas.
3. **Topik 6 — What I Like to Do**
   - **Bab 11 (`44–47`):** Hobi (`趣味は何ですか？`), kesukaan pop culture/olahraga, aktivitas hari libur, **Real-World Card: Profil SNS**.
     - *Life TIPS:* manga, game, olahraga Jepang, festival musim panas, *karate*.
   - **Bab 12 (`48–51`):** **Real-World Card: Pengumuman Acara/Poster**, tanya ikut/tidak (`来週、夏祭りがありますね`), ajakan (`いっしょに行きましょう`), **Real-World Card: Balasan Chat Undangan**.
     - *Life TIPS:* tata krama menolak ajakan dengan halus.

## Struktur Wajib per Bab

Sama persis dengan Issue 02 (**Mode Kana Murni + Pengecualian `keepKanji: true` khusus Kartu Papan/Rambu Nyata & Nama Makanan, tanpa `kanjiWords`**): `dialogs[]`, `phrases[]`, `grammarNotes[]`, `realWorldCards[]` (khusus Bab 7 tombol alat, Bab 8 papan pintu, Bab 9 schedule board, Bab 10 memo tulisan tangan & checklist, Bab 12 poster & chat — papan/tombol/rambu nyata pakai `keepKanji: true` dengan furigana `漢字[かな]`), `lifeTips[]`, dan `quiz[]` (4–5 soal/bab).

## Kriteria Selesai

- [x] `bab-07-12.js` memuat tepat Bab 7–12 mencakup Can-do `26`–`51`.
- [x] **Bab 10** memuat minimal 8 frasa instruksi/konfirmasi kerja + memo tulisan tangan + checklist perlengkapan.
- [x] **0 Kanji** di seluruh dialog/frasa/tata bahasa/tips/kuis; Kanji **hanya** pada kartu papan/rambu nyata & nama makanan bertanda `keepKanji: true` (wajib ber-furigana `漢字[かな]`, 0 bare Kanji); semua `audio` kana murni; romaji & arti lengkap.
- [x] `node --check web/irodori/data/bab-07-12.js` lulus.

## Comments

- **2026-12-22 — Selesai:** `01-minna-no-nihongo-n5/web/irodori/data/bab-07-12.js` diisi penuh untuk Bab 7–12 (Can-do `26`–`51`) dengan 18 dialog (73 baris), 50 frasa (Bab 10: 10 frasa), 16 catatan tata bahasa, 8 real-world cards (6 `keepKanji: true` ber-furigana ketat + 2 Kana murni pada Bab 11 SNS & Bab 12 chat), 21 Life TIPS, dan 25 soal kuis (Bab 10: 5 soal). `kanjiWords` = 0, `node --check` dan audit Node ketat lulus 0 error (0 Kanji/kurung siku di luar kartu `keepKanji: true`, 0 bare Kanji, 0 karakter non-kana di seluruh `audio`).
