# Issue 02: Konten Gelombang 1 — Topik 1–3, Bab 1–6 (Can-do `01`–`25`)

Status: done  
Blocked by: 01  
Spec: [../spec.md](../spec.md)

## Tujuan

Mengisi konten lengkap orisinal berbahasa Indonesia untuk **Gelombang 1** di **`01-minna-no-nihongo-n5/web/irodori/data/bab-01-06.js`** mencakup **Topik 1–3 · Bab 1–6 · Can-do `01`–`25`**.

## Cakupan Bab & Can-do

1. **Topik 1 — Starting to Speak Japanese**
   - **Bab 1 (`01–04`):** Salam bertemu (`おはようございます` dkk.), pamit (`お先に失礼します`), terima kasih & minta maaf, **Real-World Card: Stiker Chat (`メッセージスタンプ`)**.
     - *Life TIPS:* gestur membungkuk, kapan jarang memakai *sayoonara*, perbedaan *sumimasen* vs *gomen*.
   - **Bab 2 (`05–07`):** Minta ulang & bicara lebih pelan (`もういちど、お願いします`), tanya kemampuan bahasa, tanya istilah dalam bahasa Jepang (`これは日本語で何と言いますか？`).
     - *Life TIPS:* `在留カード` (Residence Card), singkatan umum Jepang, variasi karakter Jepang.
2. **Topik 2 — About Myself**
   - **Bab 3 (`08–11`):** Perkenalan nama & negara/asal, **Real-World Card: Name Tag (`名札`)**, tanya asal, **Real-World Card: Formulir Data Diri (`申込書`)** + catatan formulir online/QR modern.
     - *Life TIPS:* cara memanggil orang (`〜さん` dkk.), era tahun Jepang (`令和` dkk.), kota besar Jepang.
   - **Bab 4 (`12–15`):** Kenalkan keluarga, tempat tinggal & usia, foto keluarga/hewan, **Real-World Card: Postingan Sosmed Singkat**.
     - *Life TIPS:* etika menanyakan umur di Jepang, geografi singkat Jepang.
3. **Topik 3 — My Favorite Foods**
   - **Bab 5 (`16–20`):** Makanan suka/tidak suka, makanan Jepang (`わさびは、ちょっと…`), tawaran minum, sarapan, **Real-World Card: Postingan Foto Makanan**.
     - *Life TIPS:* *sushi/tempura/udon/soba/donburi*, sarapan khas Jepang, catatan alkohol/sake & bahan halal bagi Muslim.
   - **Bab 6 (`21–25`):** **Real-World Card: Menu Fast Food**, pesan makan di tempat/bawa pulang (`こちらでお召し上がりですか？` + pajak 10% vs 8%), pesan bareng teman (`私はカレーにします`), minta piring/gelas/air, **Real-World Card: Papan Jenis Kedai**.
     - *Life TIPS:* *oshibori* & air gratis, mesin tiket makan (`食券機`), *izakaya*, *karaage*, *otsumami*.

## Struktur Wajib per Bab

Setiap bab wajib memuat:
- `dialogs[]` (2–3 dialog singkat orisinal terkait Can-do bab, tiap baris: `speaker`, `jp` ber-furigana `漢字[かな]`, `romaji`, `id`, `audio` kana murni)
- `phrases[]` (6–10 kartu frasa kunci siap audio)
- `grammarNotes[]` (2–3 `文法ノート` ringkas bergaya manusiawi: konteks → rumus → contoh)
- `realWorldCards[]` (minimal 1 kartu visual HTML terstruktur: stiker chat / formulir / menu / papan kedai)
- `lifeTips[]` (minimal 2 tips budaya Jepang modern)
- `kanjiWords[]` (6–10 kosakata Kanji terkait bab untuk modul Kanji 3 Font + Ketik)
- `quiz[]` (4–5 soal skenario pilihan ganda dengan `prompt`, `options`, `answer`, `explain` ber-furigana & romaji)

## Kriteria Selesai

- [x] `bab-01-06.js` memuat tepat Bab 1–6 mencakup Can-do `01`–`25`.
- [x] **0 bare Kanji** pada seluruh field teks Jepang (`jp`, `titleJp`, `explain`, dkk.); semua `audio` kana murni.
- [x] Seluruh `romaji` & arti Indonesia lengkap dan alami (adaptasi orisinal, bukan salin mentah PDF).
- [x] `node --check web/irodori/data/bab-01-06.js` lulus.

## Comments
- **Selesai (2026-12-22):** Konten lengkap Gelombang 1 (`17` dialog, `49` frasa, `12` `文法ノート`, `8` Real-World Cards, `15` `生活 TIPS`, `48` kata Kanji, `24` soal kuis skenario) telah diisi di `web/irodori/data/bab-01-06.js`, renderer kartu Real-World/audio Kanji/romaji opsi kuis ditingkatkan di `irodori.js` & `irodori.css`, lulus audit ketat **0 bare Kanji / 0 bad bracket / audio kana murni**, serta `17/17` skrip existing N5 PASS.
- **Pembaruan Kebijakan (2026-12-22):** Seluruh teks percakapan/metadata dikonversi ke **Kana murni (`0` Kanji)**, dengan pengecualian khusus `keepKanji: true` (Kanji + furigana ketat `漢字[かな]`) hanya pada **Bab 6** (`Menu Fast Food` & `Papan Jenis Kedai`).
