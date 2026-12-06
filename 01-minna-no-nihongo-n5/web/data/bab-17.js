/* Data Lengkap Minna no Nihongo Bab 17: Bentuk -Nai (ない形) & Keharusan
 * Disusun khusus untuk menuntaskan bug tes 100 soal (Skor Bab 17: 1/4)
 */
window.BAB17_DATA = {
  "roadmapQueue": [
    {
      "num": 17,
      "title": "Bentuk -Nai & Keharusan",
      "zone": "orange",
      "oldScore": "1/4",
      "status": "active"
    },
    {
      "num": 2,
      "title": "Kata Tunjuk & Kepemilikan",
      "zone": "red",
      "oldScore": "0/4",
      "status": "queued"
    },
    {
      "num": 5,
      "title": "Partikel Mobilitas & Tanggal",
      "zone": "red",
      "oldScore": "0/4",
      "status": "queued"
    },
    {
      "num": 7,
      "title": "Alat & Memberi-Menerima Dasar",
      "zone": "red",
      "oldScore": "0/4",
      "status": "queued"
    },
    {
      "num": 20,
      "title": "Bentuk Biasa (Plain Form)",
      "zone": "red",
      "oldScore": "0/4",
      "status": "queued"
    },
    {
      "num": 4,
      "title": "Waktu & Perubahan Kata Kerja",
      "zone": "orange",
      "oldScore": "1/4",
      "status": "queued"
    },
    {
      "num": 6,
      "title": "Partikel Tempat Aksi & Ajakan",
      "zone": "orange",
      "oldScore": "1/4",
      "status": "queued"
    },
    {
      "num": 9,
      "title": "Partikel が (Suka & Kemampuan)",
      "zone": "amber",
      "oldScore": "2/4",
      "status": "queued"
    },
    {
      "num": 10,
      "title": "Keberadaan & Posisi",
      "zone": "amber",
      "oldScore": "2/4",
      "status": "queued"
    },
    {
      "num": 11,
      "title": "Kata Bantu Bilangan",
      "zone": "amber",
      "oldScore": "2/4",
      "status": "queued"
    },
    {
      "num": 13,
      "title": "Keinginan (ほしい & ～たい)",
      "zone": "amber",
      "oldScore": "2/4",
      "status": "queued"
    },
    {
      "num": 18,
      "title": "Bentuk Kamus & ことができます",
      "zone": "amber",
      "oldScore": "2/4",
      "status": "queued"
    },
    {
      "num": 19,
      "title": "Bentuk -Ta & Pengalaman",
      "zone": "amber",
      "oldScore": "2/4",
      "status": "queued"
    },
    {
      "num": 21,
      "title": "Pendapat & Kutipan (と思[おも]います)",
      "zone": "amber",
      "oldScore": "2/4",
      "status": "queued"
    },
    {
      "num": 22,
      "title": "Anak Kalimat Penjelas Benda",
      "zone": "amber",
      "oldScore": "2/4",
      "status": "queued"
    },
    {
      "num": 23,
      "title": "Operator Kondisi (とき & と)",
      "zone": "amber",
      "oldScore": "2/4",
      "status": "queued"
    },
    {
      "num": 24,
      "title": "Memberi-Menerima Aksi (くれます)",
      "zone": "amber",
      "oldScore": "2/4",
      "status": "queued"
    },
    {
      "num": 25,
      "title": "Pengandaian (～たら & ～ても)",
      "zone": "amber",
      "oldScore": "2/4",
      "status": "queued"
    }
  ],
  "bugs": [
    {
      "soal": "Soal 65",
      "salah": "Menjawab のみない (nominai) untuk bentuk -Nai dari のみます",
      "benar": "のまない (nomanai)",
      "kenapa": "のみます adalah Kelompok I. Sebelum ます ada bunyi み (mi). Vokal -i wajib turun ke baris -a: み (mi) → ま (ma), lalu tambah ない → のまない."
    },
    {
      "soal": "Soal 67",
      "salah": "Keliru menyusun rumus 'harus' (～なければ なりません)",
      "benar": "Potong い pada ない → tambah ければ なりません",
      "kenapa": "Contoh: だします → ださない → potong い jadi ださな + ければ なりません = ださなければ なりません (harus mengumpulkan)."
    },
    {
      "soal": "Soal 68",
      "salah": "Mengartikan ～なくても いいです menjadi 'harus'",
      "benar": "Artinya 'TIDAK PERLU / TIDAK USAH' (bebas, tidak wajib)",
      "kenapa": "Ingat tombol kata kuncinya: いいです = 'tidak apa-apa / boleh'. Jadi [tidak melakukan] + ても いいです = tidak melakukan pun tidak apa-apa (= TIDAK PERLU)."
    }
  ],
  "vocabGroups": [
    {
      "title": "Kata Kerja Bab 17 (Wajib Hafal Kelompoknya!)",
      "items": [
        {
          "jp": "おぼえます",
          "kanji": "覚えます",
          "romaji": "oboemasu",
          "group": "II",
          "nai": "おぼえない",
          "arti": "mengingat / menghafal"
        },
        {
          "jp": "わすれます",
          "kanji": "忘れます",
          "romaji": "wasuremasu",
          "group": "II",
          "nai": "わすれない",
          "arti": "lupa"
        },
        {
          "jp": "なくします",
          "kanji": "亡くします／無くします",
          "romaji": "nakushimasu",
          "group": "I",
          "nai": "なくさない",
          "arti": "kehilangan"
        },
        {
          "jp": "だします",
          "kanji": "出します",
          "romaji": "dashimasu",
          "group": "I",
          "nai": "ださない",
          "arti": "mengumpulkan / menyerahkan (laporan)"
        },
        {
          "jp": "はらいます",
          "kanji": "払います",
          "romaji": "haraimasu",
          "group": "I",
          "nai": "はらわない",
          "arti": "membayar (jebakan い→わ!)"
        },
        {
          "jp": "かえします",
          "kanji": "返します",
          "romaji": "kaeshimasu",
          "group": "I",
          "nai": "かえさない",
          "arti": "mengembalikan"
        },
        {
          "jp": "でかけます",
          "kanji": "出かけます",
          "romaji": "dekakemasu",
          "group": "II",
          "nai": "でかけない",
          "arti": "keluar rumah / berangkat"
        },
        {
          "jp": "ぬぎます",
          "kanji": "脱ぎます",
          "romaji": "nugimasu",
          "group": "I",
          "nai": "ぬがない",
          "arti": "melepas (pakaian/sepatu)"
        },
        {
          "jp": "もって いきます",
          "kanji": "持って 行きます",
          "romaji": "motte ikimasu",
          "group": "I",
          "nai": "もって いかない",
          "arti": "membawa pergi"
        },
        {
          "jp": "もって きます",
          "kanji": "持って 来ます",
          "romaji": "motte kimasu",
          "group": "III",
          "nai": "もって こない",
          "arti": "membawa datang (jebakan き→こ!)"
        },
        {
          "jp": "しんぱいします",
          "kanji": "心配します",
          "romaji": "shinpai shimasu",
          "group": "III",
          "nai": "しんぱいしない",
          "arti": "khawatir"
        },
        {
          "jp": "ざんぎょうします",
          "kanji": "残業します",
          "romaji": "zangyou shimasu",
          "group": "III",
          "nai": "ざんぎょうしない",
          "arti": "lembur"
        },
        {
          "jp": "しゅっちょうします",
          "kanji": "出張します",
          "romaji": "shucchou shimasu",
          "group": "III",
          "nai": "しゅっちょうしない",
          "arti": "dinas luar kota"
        },
        {
          "jp": "のみます（くすりを～）",
          "kanji": "飲みます",
          "romaji": "nomimasu",
          "group": "I",
          "nai": "のまない",
          "arti": "minum (obat)"
        },
        {
          "jp": "はいります（おふろに～）",
          "kanji": "入ります",
          "romaji": "hairimasu",
          "group": "I",
          "nai": "はいらない",
          "arti": "masuk (berendam/mandi)"
        }
      ]
    },
    {
      "title": "Kata Sifat, Kata Benda, & Ungkapan Penting Bab 17",
      "items": [
        {
          "jp": "たいせつ［な］",
          "kanji": "大切",
          "romaji": "taisetsu [na]",
          "group": "Kata Sifat な",
          "nai": "—",
          "arti": "penting / berharga"
        },
        {
          "jp": "だいじょうぶ［な］",
          "kanji": "大丈夫",
          "romaji": "daijoubu [na]",
          "group": "Kata Sifat な",
          "nai": "—",
          "arti": "tidak apa-apa / aman"
        },
        {
          "jp": "あぶない",
          "kanji": "危ない",
          "romaji": "abunai",
          "group": "Kata Sifat い",
          "nai": "—",
          "arti": "berbahaya"
        },
        {
          "jp": "もんだい",
          "kanji": "問題",
          "romaji": "mondai",
          "group": "Kata Benda",
          "nai": "—",
          "arti": "masalah / soal"
        },
        {
          "jp": "こたえ",
          "kanji": "答え",
          "romaji": "kotae",
          "group": "Kata Benda",
          "nai": "—",
          "arti": "jawaban"
        },
        {
          "jp": "きんえん",
          "kanji": "禁煙",
          "romaji": "kin'en",
          "group": "Kata Benda",
          "nai": "—",
          "arti": "dilarang merokok"
        },
        {
          "jp": "けんこうほけんしょう",
          "kanji": "健康保険証",
          "romaji": "kenkou hokenshou",
          "group": "Kata Benda",
          "nai": "—",
          "arti": "kartu asuransi kesehatan"
        },
        {
          "jp": "かぜ / ねつ / びょうき",
          "kanji": "風邪 / 熱 / 病気",
          "romaji": "kaze / netsu / byouki",
          "group": "Kata Benda",
          "nai": "—",
          "arti": "masuk angin / demam / sakit"
        },
        {
          "jp": "くすり / おふろ",
          "kanji": "薬 / お風呂",
          "romaji": "kusuri / ofuro",
          "group": "Kata Benda",
          "nai": "—",
          "arti": "obat / bak mandi (berendam)"
        },
        {
          "jp": "うわぎ / したぎ",
          "kanji": "上着 / 下着",
          "romaji": "uwagi / shitagi",
          "group": "Kata Benda",
          "nai": "—",
          "arti": "jaket-jas / pakaian dalam"
        },
        {
          "jp": "～までに",
          "kanji": "～までに",
          "romaji": "~made ni",
          "group": "Partikel",
          "nai": "—",
          "arti": "paling lambat ~ (deadline)"
        },
        {
          "jp": "ですから",
          "kanji": "ですから",
          "romaji": "desukara",
          "group": "Konjungsi",
          "nai": "—",
          "arti": "oleh karena itu / jadi"
        }
      ]
    }
  ],
  "conjugationLab": [
    {
      "masu": "のみます",
      "romaji": "nomimasu",
      "arti": "minum",
      "group": "I",
      "stemBefore": "の",
      "changeFrom": "み (mi)",
      "changeTo": "ま (ma)",
      "nai": "のまない",
      "naiRomaji": "nomanai",
      "rule": "Kelompok I: ubah bunyi baris -i (み) ke baris -a (ま) + ない",
      "trap": "Ini bug Soal 65! Jangan 'のみない'."
    },
    {
      "masu": "いきます",
      "romaji": "ikimasu",
      "arti": "pergi",
      "group": "I",
      "stemBefore": "い",
      "changeFrom": "き (ki)",
      "changeTo": "か (ka)",
      "nai": "いかない",
      "naiRomaji": "ikanai",
      "rule": "Kelompok I: き (ki) → か (ka) + ない",
      "trap": "Di Bentuk-て memang pengecualian (いって), tapi di Bentuk-ない NORMAL (いかない)!"
    },
    {
      "masu": "はらいます",
      "romaji": "haraimasu",
      "arti": "membayar",
      "group": "I",
      "stemBefore": "はら",
      "changeFrom": "い (i)",
      "changeTo": "わ (wa)",
      "nai": "はらわない",
      "naiRomaji": "harawanai",
      "rule": "JEBAKAN KELOMPOK I: jika sebelum ます adalah い, ubah jadi わ (BUKAN あ) + ない!",
      "trap": "Jangan pernah tulis はらあない! Semua akhiran います (かいます・あいます・はらいます) jadi わない."
    },
    {
      "masu": "かいます",
      "romaji": "kaimasu",
      "arti": "membeli",
      "group": "I",
      "stemBefore": "か",
      "changeFrom": "い (i)",
      "changeTo": "わ (wa)",
      "nai": "かわない",
      "naiRomaji": "kawanai",
      "rule": "JEBAKAN KELOMPOK I: い → わ + ない",
      "trap": "Salah umum: かいない / かあない. Yang benar: かわない."
    },
    {
      "masu": "だします",
      "romaji": "dashimasu",
      "arti": "mengumpulkan",
      "group": "I",
      "stemBefore": "だ",
      "changeFrom": "し (shi)",
      "changeTo": "さ (sa)",
      "nai": "ださない",
      "naiRomaji": "dasanai",
      "rule": "Kelompok I: し (shi) → さ (sa) + ない",
      "trap": "Dipakai di Soal 67: レポートを ださなければ なりません."
    },
    {
      "masu": "まちます",
      "romaji": "machimasu",
      "arti": "menunggu",
      "group": "I",
      "stemBefore": "ま",
      "changeFrom": "ち (chi)",
      "changeTo": "た (ta)",
      "nai": "またない",
      "naiRomaji": "matanai",
      "rule": "Kelompok I: ち (chi) → た (ta) + ない",
      "trap": "Ingat deret hiragana: た・ち・つ・て・と (baris -a dari ち adalah た)."
    },
    {
      "masu": "ぬぎます",
      "romaji": "nugimasu",
      "arti": "melepas sepatu/baju",
      "group": "I",
      "stemBefore": "ぬ",
      "changeFrom": "ぎ (gi)",
      "changeTo": "が (ga)",
      "nai": "ぬがない",
      "naiRomaji": "nuganai",
      "rule": "Kelompok I: ぎ (gi) → が (ga) + ない",
      "trap": "Pertahankan tenten (゛): ぎ → が, jangan hilang jadi か."
    },
    {
      "masu": "はいります",
      "romaji": "hairimasu",
      "arti": "masuk",
      "group": "I",
      "stemBefore": "はい",
      "changeFrom": "り (ri)",
      "changeTo": "ら (ra)",
      "nai": "はいらない",
      "naiRomaji": "hairanai",
      "rule": "Kelompok I: り (ri) → ら (ra) + ない",
      "trap": "はいります (masuk) & かえります (pulang) termasuk Kelompok I!"
    },
    {
      "masu": "あります",
      "romaji": "arimasu",
      "arti": "ada / punya",
      "group": "I (Khusus)",
      "stemBefore": "",
      "changeFrom": "あります",
      "changeTo": "ない",
      "nai": "ない",
      "naiRomaji": "nai",
      "rule": "PENGECUALIAN TOTAL: あります tidak jadi あらない, melainkan langsung menjadi ない!",
      "trap": "Sangat penting buat Bab 20 & Bab 25 (おかねが なくても)."
    },
    {
      "masu": "たべます",
      "romaji": "tabemasu",
      "arti": "makan",
      "group": "II",
      "stemBefore": "たべ",
      "changeFrom": "ます",
      "changeTo": "ない",
      "nai": "たべない",
      "naiRomaji": "tabenai",
      "rule": "Kelompok II (bunyi -e sebelum ます): buang ます, langsung tempel ない!",
      "trap": "Paling gampang — tidak ada perubahan vokal."
    },
    {
      "masu": "わすれます",
      "romaji": "wasuremasu",
      "arti": "lupa",
      "group": "II",
      "stemBefore": "わすれ",
      "changeFrom": "ます",
      "changeTo": "ない",
      "nai": "わすれない",
      "naiRomaji": "wasurenai",
      "rule": "Kelompok II: buang ます + ない",
      "trap": "Sering dipakai dengan ないでください: わすれないで ください (tolong jangan lupa)."
    },
    {
      "masu": "みます",
      "romaji": "mimasu",
      "arti": "melihat",
      "group": "II (Khusus -i)",
      "stemBefore": "み",
      "changeFrom": "ます",
      "changeTo": "ない",
      "nai": "みない",
      "naiRomaji": "minai",
      "rule": "Kelompok II pengecualian bunyi -i (みます・おきます・かります・おります・います): cukup buang ます + ない.",
      "trap": "Jangan diubah jadi まない! Cukup みない."
    },
    {
      "masu": "きます",
      "romaji": "kimasu",
      "arti": "datang",
      "group": "III",
      "stemBefore": "",
      "changeFrom": "き (ki)",
      "changeTo": "こ (ko)",
      "nai": "こない",
      "naiRomaji": "konai",
      "rule": "Kelompok III (Irregular): きます (datang) berubah jadi こない!",
      "trap": "Jebakan maut! Bukan きない. Jadi 'tidak perlu datang' = こなくても いいです (Soal 68)."
    },
    {
      "masu": "します",
      "romaji": "shimasu",
      "arti": "melakukan",
      "group": "III",
      "stemBefore": "",
      "changeFrom": "します",
      "changeTo": "しない",
      "nai": "しない",
      "naiRomaji": "shinai",
      "rule": "Kelompok III (Irregular): します → しない (termasuk しんぱいします → しんぱいしない).",
      "trap": "Jangan jadi さない!"
    }
  ],
  "grammarPoints": [
    {
      "num": "POIN 01 · FONDASI",
      "title": "Cara Membentuk Bentuk -ない (ない形[けい])",
      "why": "Di Bab 14 kita sudah mengenal Bentuk -て (-te) untuk meminta tolong dan menyambung aksi. Di Bab 17, kita perlu bahan baku baru bernama Bentuk -ない (ない形[けい] nai-kei) untuk berkata 'tolong jangan', 'harus', dan 'tidak usah'. Kenapa kita tidak memakai akhiran ～ません (-masen) saja?",
      "analogy": "Bayangkan ～ます (-masu) dan ～ません (-masen) seperti bodi kalimat sopan yang sudah tertutup rapat sehingga tidak bisa ditempeli gandengan baru. Sebaliknya, Bentuk -ない (ない形[けい] nai-kei) adalah bentuk polos tanpa penutup sopan di belakangnya, sehingga ujungnya terbuka untuk disambung dengan で ください (de kudasai), ければ なりません (kereba narimasen), atau くても いいです (kute mo ii desu). Cara mencarinya di Kelompok I seperti menuruni tangga vokal: bunyi sebelum ます (masu) berdiri di baris -i (き ki, み mi, り ri), tinggal geser ke baris -a (か ka, ま ma, ら ra) lalu tempel ない (nai). Khusus kalau bunyi sebelum ます (masu) itu huruf い (i) sendirian seperti 買[か]います (kaimasu) atau 吸[す]います (suimasu), lidah akan tersandung kalau bunyinya 'aa' (かあない kaanai), jadi huruf い (i) otomatis melompat menjadi わ (wa) → 買[か]わない (kawanai).",
      "formula": "Kelompok I: [Bunyi baris -a] ＋ ない (khusus い → わ)   |   Kelompok II: [Akar buang ます] ＋ ない   |   Kelompok III: し ＋ ない ・ 来[こ] ＋ ない",
      "formulaRomaji": "Kelompok I: [Bunyi baris -a] + nai (khusus i -> wa)   |   Kelompok II: [Akar buang masu] + nai   |   Kelompok III: shi + nai / ko + nai",
      "formulaId": "Aturan mengubah kata kerja bentuk ます menjadi Bentuk -ない sebagai bahan baku pola Bab 17",
      "subFormulas": [
        {
          "label": "Pengecualian Kata Kerja あります (arimasu 'ada / punya')",
          "jp": "[Kata Benda] ＋ が ＋ あります  →  [Kata Benda] ＋ が ＋ ない",
          "romaji": "[Kata Benda] + ga + arimasu  ->  [Kata Benda] + ga + nai",
          "id": "Bentuk -ない dari あります (arimasu) langsung menjadi ない (nai), bukan あらない (aranai)."
        }
      ],
      "explain": "Kelompok I menggeser bunyi sebelum ます (-masu) dari baris -i ke baris -a lalu menambah ない (nai): き (ki) → か (ka), ぎ (gi) → が (ga), し (shi) → さ (sa), ち (chi) → た (ta), に (ni) → な (na), び (bi) → ば (ba), み (mi) → ま (ma), り (ri) → ら (ra). Jika huruf sebelum ます (-masu) adalah い (i) — misalnya 買[か]います (kaimasu 'membeli'), 吸[す]います (suimasu 'merokok/menghisap'), atau 払[はら]います (haraimasu 'membayar') — huruf い (i) berubah menjadi わ (wa). Pengecualian total pada Kelompok I adalah あります (arimasu 'ada') yang langsung menjadi ない (nai). Kelompok II paling praktis: buang ます (-masu) lalu tempel ない (nai), termasuk kata khusus vokal -i seperti 見[み]ます (mimasu → 見[み]ない minai) dan 借[か]ります (karimasu → 借[か]りない karinai). Kelompok III hanya dua kata: します (shimasu → しない shinai) dan 来[き]ます (kimasu → 来[こ]ない konai).",
      "table": [
        {
          "k": "Kelompok I (Normal)",
          "aturan": "Geser bunyi -i ke baris -a ＋ ない (nai): き→か, ぎ→が, し→さ, ち→た, に→な, び→ば, み→ま, り→ら",
          "contoh": "飲[の]みます → 飲[の]まない (nomanai) · 書[か]きます → 書[か]かない (kakanai) · 出[だ]します → 出[だ]さない (dasanai)"
        },
        {
          "k": "Kelompok I (Akhiran い)",
          "aturan": "Ubah い (i) sebelum ます (masu) menjadi わ (wa) ＋ ない (nai), bukan あ (a)",
          "contoh": "買[か]います → 買[か]わない (kawanai) · 払[はら]います → 払[はら]わない (harawanai) · 吸[す]います → 吸[す]わない (suwanai)"
        },
        {
          "k": "Kelompok I (Pengecualian あります)",
          "aturan": "あります (arimasu) langsung berubah pendek menjadi ない (nai)",
          "contoh": "お金[かね]が あります → お金[かね]が ない (okane ga nai)"
        },
        {
          "k": "Kelompok II",
          "aturan": "Buang ます (masu) lalu tempel ない (nai), termasuk 見[み]ます (mimasu)・起[お]きます (okimasu)・借[か]ります (karimasu)・います (imasu)",
          "contoh": "食[た]べます → 食[た]べない (tabenai) · 忘[わす]れます → 忘[わす]れない (wasurenai) · 見[み]ます → 見[み]ない (minai)"
        },
        {
          "k": "Kelompok III",
          "aturan": "Dua kata tidak beraturan: します → しない (shinai) dan 来[き]ます → 来[こ]ない (konai)",
          "contoh": "します → しない (shinai) · 残業[ざんぎょう]します → 残業[ざんぎょう]しない (zangyou shinai) · 来[き]ます → 来[こ]ない (konai)"
        }
      ],
      "examples": [
        {
          "jp": "薬[くすり]を 飲[の]まない。",
          "romaji": "Kusuri o nomanai.",
          "id": "Tidak minum obat (bentuk negatif biasa / bahan rumus Bab 17)."
        },
        {
          "jp": "あした 会社[かいしゃ]へ 来[こ]ない。",
          "romaji": "Ashita kaisha e konai.",
          "id": "Besok tidak datang ke kantor."
        },
        {
          "jp": "カードで 払[はら]わない。",
          "romaji": "Kaado de harawanai.",
          "id": "Tidak membayar dengan kartu."
        }
      ],
      "nonExamples": [
        {
          "rightJp": "タバコを 吸[す]わない。",
          "rightRomaji": "Tabako o suwanai.",
          "rightId": "Tidak merokok (い → わ).",
          "wrongJp": "タバコを 吸[す]あない。",
          "wrongRomaji": "Tabako o suanai.",
          "why": "Pada Kelompok I, jika huruf tepat sebelum ます (masu) adalah い (i) seperti 吸[す]います (suimasu) atau 買[か]います (kaimasu), bunyi い (i) wajib berubah menjadi わ (wa), bukan あ (a)."
        },
        {
          "rightJp": "お金[かね]が ない。",
          "rightRomaji": "Okane ga nai.",
          "rightId": "Tidak ada uang.",
          "wrongJp": "お金[かね]が あらない。",
          "wrongRomaji": "Okane ga aranai.",
          "why": "あります (arimasu 'ada / punya') adalah satu-satunya kata kerja Kelompok I yang Bentuk -ない-nya langsung menjadi ない (nai), tidak pernah menjadi あらない (aranai)."
        }
      ],
      "trap": "Bedakan tiga kata kerja berbunyi き (ki) sebelum ます (masu): 来[き]ます (kimasu 'datang', Kelompok III) menjadi 来[こ]ない (konai); 着[き]ます (kimasu 'memakai baju', Kelompok II) menjadi 着[き]ない (kinai); dan 聞[き]きます (kikimasu 'mendengar', Kelompok I) menjadi 聞[き]かない (kikanai).",
      "miniCheck": [
        {
          "id": "b17_mc1a",
          "prompt": "Ubah kata kerja 払[はら]います (haraimasu 'membayar') ke Bentuk -ない yang tepat:",
          "promptJp": "払[はら]います → （　　　　　）",
          "promptRomaji": "haraimasu -> ( _____ )",
          "options": [
            { "jp": "払[はら]わない", "romaji": "harawanai" },
            { "jp": "払[はら]あない", "romaji": "haraanai" },
            { "jp": "払[はら]いない", "romaji": "harainai" }
          ],
          "answer": 0,
          "feedbackRight": "Tepat! Karena huruf sebelum ます (masu) adalah い (i), Kelompok I mengubah い (i) menjadi わ (wa) → 払[はら]わない (harawanai).",
          "feedbackWrong": "Ingat aturan khusus Kelompok I: huruf い (i) sebelum ます (masu) berubah menjadi わ (wa), bukan あ (a) atau tetap い (i)."
        },
        {
          "id": "b17_mc1b",
          "prompt": "Manakah Bentuk -ない yang benar untuk 来[き]ます (kimasu 'datang')?",
          "promptJp": "あした 友達[ともだち]が （　　　）。",
          "promptRomaji": "Ashita tomodachi ga ( _____ ).",
          "options": [
            { "jp": "来[こ]ない", "romaji": "konai" },
            { "jp": "来[き]ない", "romaji": "kinai" },
            { "jp": "来[か]ない", "romaji": "kanai" }
          ],
          "answer": 0,
          "feedbackRight": "Tepat! 来[き]ます (kimasu 'datang') adalah kata kerja Kelompok III sehingga berubah menjadi 来[こ]ない (konai).",
          "feedbackWrong": "来[き]ます (kimasu 'datang') termasuk Kelompok III, jadi bunyi き (ki) berubah menjadi こ (ko) → 来[こ]ない (konai)."
        }
      ]
    },
    {
      "num": "POIN 02 · PERMINTAAN LARANGAN",
      "title": "Meminta untuk Tidak Melakukan: ～ないで ください (-naide kudasai)",
      "why": "Saat melihat tamu hendak memotret di museum, seseorang menyalakan rokok di ruang bebas asap, atau teman yang cemas terus memikirkan masalah, kita ingin meminta dengan sopan: 'Tolong jangan melakukan itu'. Kenapa tidak memakai ～ては いけません (-te wa ikemasen) seperti di Bab 15?",
      "analogy": "Bayangkan ～ては いけません (-te wa ikemasen) seperti rambu lalu lintas merah bertuliskan DILARANG KERAS yang sifatnya aturan kaku dari atas ke bawah. Sebaliknya, ～ないで ください (-naide kudasai) adalah pasangan langsung dari ～て ください (-te kudasai 'tolong lakukan') di Bab 14: cukup ganti Bentuk -て dengan Bentuk -ない lalu tempel で ください (de kudasai), sehingga nadanya menjadi permintaan atau imbauan yang sopan ('tolong jangan ~'). Huruf い (i) di ujung ない tetap utuh dan tidak dibuang!",
      "formula": "[Kata Kerja Bentuk ない] ＋ で ＋ ください",
      "formulaRomaji": "[Kata Kerja Bentuk nai] + de + kudasai",
      "formulaId": "Tolong jangan melakukan [Kata Kerja] (permintaan atau imbauan sopan)",
      "subFormulas": [
        {
          "label": "Kontras Permintaan Halus (Bab 17) vs Larangan Keras (Bab 15)",
          "jp": "[Kata Kerja Bentuk ない] ＋ で ＋ ください (Tolong jangan ~)   |   [Kata Kerja Bentuk て] ＋ は ＋ いけません (Dilarang keras ~)",
          "romaji": "[Kata Kerja Bentuk nai] + de + kudasai (Tolong jangan ~)   |   [Kata Kerja Bentuk te] + wa + ikemasen (Dilarang keras ~)",
          "id": "Meminta atau mengimbau dengan sopan agar tidak melakukan vs melarang tegas berdasarkan aturan"
        }
      ],
      "explain": "Untuk membuat kalimat 'tolong jangan ~', ambil Bentuk -ない utuh tanpa memotong huruf い (i) di belakangnya, lalu langsung sambungkan dengan で ください (de kudasai). Pola ini sangat alami dipakai untuk meminta orang lain berhati-hati (忘[わす]れないで ください wasurenaide kudasai 'tolong jangan lupa'), menenangkan lawan bicara (心配[しんぱい]しないで ください shinpai shinaide kudasai 'tolong jangan khawatir'), atau memberi imbauan di tempat umum (ここで タバコを 吸[す]わないで ください koko de tabako o suwanaide kudasai 'tolong jangan merokok di sini').",
      "examples": [
        {
          "jp": "ここで 写真[しゃしん]を 撮[と]らないで ください。",
          "romaji": "Koko de shashin o toranaide kudasai.",
          "id": "Tolong jangan mengambil foto di sini."
        },
        {
          "jp": "パスポートを 忘[わす]れないで ください。",
          "romaji": "Pasupooto o wasurenaide kudasai.",
          "id": "Tolong jangan melupakan paspor."
        },
        {
          "jp": "わたしは 元気[げんき]ですから、心配[しんぱい]しないで ください。",
          "romaji": "Watashi wa genki desu kara, shinpai shinaide kudasai.",
          "id": "Karena saya sehat, tolong jangan khawatir."
        },
        {
          "jp": "この 部屋[へや]で タバコを 吸[す]わないで ください。",
          "romaji": "Kono heya de tabako o suwanaide kudasai.",
          "id": "Tolong jangan merokok di ruangan ini."
        }
      ],
      "nonExamples": [
        {
          "rightJp": "写真[しゃしん]を 撮[と]らないで ください。",
          "rightRomaji": "Shashin o toranaide kudasai.",
          "rightId": "Tolong jangan mengambil foto.",
          "wrongJp": "写真[しゃしん]を 撮[と]りないで ください。",
          "wrongRomaji": "Shashin o torinaide kudasai.",
          "why": "撮[と]ります (torimasu 'mengambil') termasuk Kelompok I, sehingga bunyi り (ri) wajib bergeser ke baris -a menjadi ら (ra) → 撮[と]らないで ください (toranaide kudasai)."
        },
        {
          "rightJp": "ここで 吸[す]わないで ください。",
          "rightRomaji": "Koko de suwanaide kudasai.",
          "rightId": "Tolong jangan merokok di sini (permintaan sopan).",
          "wrongJp": "ここで 吸[す]わなくて ください。",
          "wrongRomaji": "Koko de suwanakute kudasai.",
          "why": "Di depan ください (kudasai) tidak pernah memakai なくて (-nakute). Untuk permintaan jangan melakukan sesuatu, huruf い (i) tetap ada lalu diikuti で ください (de kudasai)."
        }
      ],
      "trap": "Bedakan nuansanya dengan Bab 15: ～ては いけません (-te wa ikemasen) adalah larangan keras atau aturan resmi ('dilarang keras ~'), sedangkan ～ないで ください (-naide kudasai) adalah permintaan, saran, atau imbauan sopan ('tolong jangan ~'). Jangan memotong huruf い (i) pada pola ini!",
      "miniCheck": [
        {
          "id": "b17_mc2",
          "prompt": "Pilih bentuk yang tepat untuk kalimat: 'Tolong jangan merokok di sini.' (吸[す]います suimasu)",
          "promptJp": "ここで タバコを （　　　　　　） ください。",
          "promptRomaji": "Koko de tabako o ( _____ ) kudasai.",
          "options": [
            { "jp": "吸[す]わないで", "romaji": "suwanaide" },
            { "jp": "吸[す]いないで", "romaji": "suinaide" },
            { "jp": "吸[す]わなくて", "romaji": "suwanakute" }
          ],
          "answer": 0,
          "feedbackRight": "Tepat! 吸[す]います (suimasu) berubah menjadi Bentuk -ない 吸[す]わない (suwanai), lalu ditambah で ください (de kudasai).",
          "feedbackWrong": "Ingat dua langkah: ubah 吸[す]います (suimasu) ke 吸[す]わない (suwanai), lalu pertahankan い (i) dan tambah で ください (de kudasai)."
        }
      ]
    },
    {
      "num": "POIN 03 · KEHARUSAN",
      "title": "Menyatakan Keharusan atau Kewajiban: ～なければ なりません (-nakereba narimasen)",
      "why": "Dalam kehidupan sehari-hari atau di tempat kerja, kita sering perlu berkata 'saya harus minum obat', 'harus mengumpulkan laporan sebelum Jumat', atau 'harus pulang'. Bagaimana bahasa Jepang menyusun arti 'harus' dari kata kerja negatif?",
      "analogy": "Logikanya seperti dua kali negatif yang menjadi wajib positif: ～なければ (-nakereba) berarti 'jika tidak melakukan...', dan なりません (narimasen) berarti 'tidak jadi / tidak beres'. Jadi secara harfiah, 飲[の]まなければ なりません (nomanakereba narimasen) berarti 'kalau tidak minum, tidak beres' — yang dalam bahasa kita maknanya adalah HARUS minum! Karena ditempeli akhiran syarat ければ (kereba), huruf い (i) di ujung ない (nai) wajib dilepas terlebih dahulu.",
      "formula": "[Kata Kerja Bentuk ない (buang い)] ＋ ければ ＋ なりません",
      "formulaRomaji": "[Kata Kerja Bentuk nai (buang i)] + kereba + narimasen",
      "formulaId": "Harus / wajib melakukan [Kata Kerja]",
      "subFormulas": [
        {
          "label": "Contoh Proses Perubahan Cepat",
          "jp": "出[だ]します → 出[だ]さない (buang い) → 出[だ]さな ＋ ければ ＋ なりません",
          "romaji": "dashimasu -> dasanai (buang i) -> dasana + kereba + narimasen",
          "id": "Harus mengumpulkan (bentuk utuh: 出[だ]さなければ なりません)"
        },
        {
          "label": "Bentuk Lampau & Tanya-Jawab Keharusan",
          "jp": "[Kata Kerja Bentuk ない (buang い)] ＋ ければ ＋ なりませんでした (Lampau)   |   A: ～なければ ＋ なりませんか → B (+): はい、～なければ ＋ なりません ／ B (-): いいえ、～なくても ＋ いいです",
          "romaji": "[Kata Kerja Bentuk nai (buang i)] + kereba + narimasen deshita (Lampau)   |   A: ~nakereba + narimasen ka -> B (+): Hai, ~nakereba + narimasen / B (-): Iie, ~nakute mo + ii desu",
          "id": "Dulu harus melakukan ~ (lampau)   |   Cara menjawab pertanyaan keharusan dengan Ya atau Tidak"
        }
      ],
      "explain": "Langkah pertama, ubah kata kerja ke Bentuk -ない terlebih dahulu (misalnya 飲[の]みます → 飲[の]まない nomanai, 出[だ]します → 出[だ]さない dasanai, 来[き]ます → 来[こ]ない konai), coret huruf い (i) paling belakang, lalu tempelkan ければ なりません (kereba narimasen) untuk menyatakan kewajiban atau keharusan ('harus ~'). Langkah kedua, saat menjawab pertanyaan ～なければ なりませんか (-nakereba narimasen ka): bila jawabannya Ya, ulangi kata kerjanya dengan はい、～なければ なりません (hai, ~nakereba narimasen); bila jawabannya Tidak, JANGAN pakai bentuk negatif biasa ～ません (-masen), melainkan pakai pola bebas kewajiban いいえ、～なくても いいです (iie, ~nakute mo ii desu 'Tidak, tidak perlu ~'). Langkah ketiga, untuk menyatakan keharusan di masa lalu ('dulu harus / terpaksa harus ~'), ubah akhiran なりません (narimasen) menjadi bentuk lampau なりませんでした (narimasen deshita).",
      "examples": [
        {
          "jp": "毎日[まいにち] 薬[くすり]を 飲[の]まなければ なりません。",
          "romaji": "Mainichi kusuri o nomanakereba narimasen.",
          "id": "Setiap hari harus minum obat."
        },
        {
          "jp": "金曜日[きんようび]までに レポートを 出[だ]さなければ なりません。",
          "romaji": "Kinyoubi made ni repooto o dasanakereba narimasen.",
          "id": "Paling lambat hari Jumat harus mengumpulkan laporan."
        },
        {
          "jp": "今夜[こんや]は 残業[ざんぎょう]しなければ なりません。",
          "romaji": "Konya wa zangyou shinakereba narimasen.",
          "id": "Malam ini harus lembur."
        },
        {
          "jp": "昨日[きのう]の 夜[よる]は レポートを 書[か]かなければ なりませんでした。",
          "romaji": "Kinou no yoru wa repooto o kakanakereba narimasen deshita.",
          "id": "Kemarin malam saya harus menulis laporan (bentuk lampau)."
        }
      ],
      "nonExamples": [
        {
          "rightJp": "レポートを 出[だ]さなければ なりません。",
          "rightRomaji": "Repooto o dasanakereba narimasen.",
          "rightId": "Harus mengumpulkan laporan.",
          "wrongJp": "レポートを 出[だ]さないければ なりません。",
          "wrongRomaji": "Repooto o dasanaikereba narimasen.",
          "why": "Huruf い (i) pada 出[だ]さない (dasanai) wajib dicoret sebelum disambung dengan ければ なりません (kereba narimasen)."
        },
        {
          "rightJp": "A：カードで 払[はら]わなければ なりませんか。\nB：いいえ、払[はら]わなくても いいです。",
          "rightRomaji": "A: Kaado de harawanakereba narimasen ka.\nB: Iie, harawanakute mo ii desu.",
          "rightId": "A: Apakah harus membayar dengan kartu? B: Tidak, tidak perlu membayar dengan kartu.",
          "wrongJp": "A：カードで 払[はら]わなければ なりませんか。\nB：いいえ、払[はら]いません。",
          "wrongRomaji": "A: Kaado de harawanakereba narimasen ka.\nB: Iie, haraimasen.",
          "why": "Pertanyaan keharusan ～なければ なりませんか (-nakereba narimasen ka) tidak dijawab dengan negatif biasa 払[はら]いません (haraimasen 'tidak akan membayar'), melainkan memakai pola tidak perlu いいえ、払[はら]わなくても いいです (iie, harawanakute mo ii desu)."
        }
      ],
      "trap": "Ingat dua jebakan utama: pertama, huruf い (i) pada ない (nai) wajib dibuang sebelum ければ なりません (kereba narimasen). Kedua, jangan tertukar ujungnya: なりません (narimasen) = HARUS, sedangkan いいです (ii desu) = TIDAK PERLU.",
      "miniCheck": [
        {
          "id": "b17_mc3",
          "prompt": "Lengkapi kalimat keharusan: 'Saya harus membayar dengan kartu.' (払[はら]います haraimasu)",
          "promptJp": "カードで （　　　　　　　　） なりません。",
          "promptRomaji": "Kaado de ( _____ ) narimasen.",
          "options": [
            { "jp": "払[はら]わなければ", "romaji": "harawanakereba" },
            { "jp": "払[はら]わないければ", "romaji": "harawanaikereba" },
            { "jp": "払[はら]わなくても", "romaji": "harawanakute mo" }
          ],
          "answer": 0,
          "feedbackRight": "Tepat! 払[はら]います (haraimasu) → 払[はら]わない (harawanai) → buang い (i) lalu tambah ければ (kereba) → 払[はら]わなければ なりません (harawanakereba narimasen).",
          "feedbackWrong": "Pastikan dua hal: ubah い → わ menjadi 払[はら]わない (harawanai), lalu buang い (i) sebelum menempelkan ければ (kereba)!"
        }
      ]
    },
    {
      "num": "POIN 04 · TIDAK PERLU",
      "title": "Menyatakan Tidak Perlu / Boleh Tidak: ～なくても いいです (-nakute mo ii desu)",
      "why": "Kalau seseorang bertanya apakah besok harus datang ke kantor atau apakah sepatu harus dilepas di ruangan, bagaimana caranya menjawab dengan sopan bahwa hal itu TIDAK PERLU dilakukan?",
      "analogy": "Pecah rumusnya lewat tombol kata kunci di belakang: ～ても いいです (-te mo ii desu) dari Bab 15 artinya 'dilakukan pun boleh / tidak apa-apa'. Sekarang bodi depannya diganti menjadi Bentuk -ない tanpa い (i) lalu ditambah くても (-kute mo): artinya menjadi 'TIDAK melakukan pun tidak apa-apa' — alias TIDAK PERLU atau TIDAK USAH! Jadi bedakan dengan jelas tiga pola ini: ～ては いけません (-te wa ikemasen) itu dilarang keras; ～ないで ください (-naide kudasai) itu meminta tolong jangan lakukan; sedangkan ～なくても いいです (-nakute mo ii desu) memberi kebebasan bahwa kamu tidak wajib melakukannya.",
      "formula": "[Kata Kerja Bentuk ない (buang い)] ＋ くても ＋ いいです",
      "formulaRomaji": "[Kata Kerja Bentuk nai (buang i)] + kute mo + ii desu",
      "formulaId": "Tidak perlu / tidak usah melakukan [Kata Kerja]",
      "subFormulas": [
        {
          "label": "Tanya-Jawab Keharusan (Ya vs Tidak Perlu)",
          "jp": "A: [Kata Kerja Bentuk ない (buang い)] ＋ ければ ＋ なりませんか   |   B (+): はい、～なければ ＋ なりません   |   B (-): いいえ、～なくても ＋ いいです",
          "romaji": "A: [Kata Kerja Bentuk nai (buang i)] + kereba + narimasen ka   |   B (+): Hai, ~nakereba + narimasen   |   B (-): Iie, ~nakute mo + ii desu",
          "id": "Apakah harus ~? -> Ya, harus ~. / Tidak, tidak perlu ~."
        }
      ],
      "explain": "Ubah kata kerja ke Bentuk -ない, coret huruf い (i) di bagian belakang, lalu sambungkan dengan くても いいです (kute mo ii desu). Pola ini bukan melarang seseorang melakukan sesuatu, melainkan membebaskan mereka dari kewajiban ('tidak usah ~, kalau mau melakukan juga boleh'). Perhatikan juga cara menjawab pertanyaan 'Apakah harus ~?' (～なければ なりませんか ~nakereba narimasen ka): bila jawabannya 'Tidak', jangan menjawab dengan bentuk negatif biasa, melainkan gunakan いいえ、～なくても いいです (iie, ~nakute mo ii desu 'Tidak, tidak perlu ~').",
      "examples": [
        {
          "jp": "あしたは 会社[かいしゃ]へ 来[こ]なくても いいです。",
          "romaji": "Ashita wa kaisha e konakute mo ii desu.",
          "id": "Besok tidak perlu datang ke kantor."
        },
        {
          "jp": "靴[くつ]を 脱[ぬ]がなくても いいです。",
          "romaji": "Kutsu o nuganakute mo ii desu.",
          "id": "Tidak usah melepas sepatu."
        },
        {
          "jp": "A：今夜[こんや]も 残業[ざんぎょう]しなければ なりませんか。\n\nB：いいえ、残業[ざんぎょう]しなくても いいです。",
          "romaji": "A: Konya mo zangyou shinakereba narimasen ka.\nB: Iie, zangyou shinakute mo ii desu.",
          "id": "A: Malam ini juga harus lembur? B: Tidak, tidak perlu lembur."
        }
      ],
      "nonExamples": [
        {
          "rightJp": "あした 来[こ]なくても いいです。",
          "rightRomaji": "Ashita konakute mo ii desu.",
          "rightId": "Besok tidak perlu datang (bebas).",
          "wrongJp": "あした 来[き]ては いけません。",
          "wrongRomaji": "Ashita kite wa ikemasen.",
          "why": "Beda makna total! 来[き]ては いけません (kite wa ikemasen, Bab 15) berarti 'dilarang keras datang', sedangkan 来[こ]なくても いいです (konakute mo ii desu) berarti 'tidak wajib datang (boleh datang, boleh tidak)'."
        },
        {
          "rightJp": "上着[うわぎ]を 脱[ぬ]がなくても いいです。",
          "rightRomaji": "Uwagi o nuganakute mo ii desu.",
          "rightId": "Tidak perlu melepas jaket.",
          "wrongJp": "上着[うわぎ]を 脱[ぬ]ぎなくても いいです。",
          "wrongRomaji": "Uwagi o nuginakute mo ii desu.",
          "why": "脱[ぬ]ぎます (nugimasu) adalah Kelompok I, jadi ぎ (gi) wajib turun ke baris -a menjadi が (ga) → 脱[ぬ]がない (nuganai) → 脱[ぬ]がなくても いいです (nuganakute mo ii desu)."
        }
      ],
      "trap": "Jangan terbalik antara dua penutup ini: ujung なりません (narimasen) selalu berarti HARUS (wajib), sedangkan ujung いいです (ii desu) berarti TIDAK PERLU (bebas). Jangan pula menyamakan ～なくても いいです (-nakute mo ii desu 'tidak usah') dengan ～ては いけません (-te wa ikemasen 'dilarang') maupun ～ないで ください (-naide kudasai 'tolong jangan').",
      "miniCheck": [
        {
          "id": "b17_mc4",
          "prompt": "Seseorang bertanya: 'Apakah besok saya harus datang?' Jawab dengan sopan: 'Tidak, tidak perlu datang.'",
          "promptJp": "A：あした 来[こ]なければ なりませんか。\nB：いいえ、（　　　　　　　　）。",
          "promptRomaji": "A: Ashita konakereba narimasen ka. B: Iie, ( _____ ).",
          "options": [
            { "jp": "来[こ]なくても いいです", "romaji": "konakute mo ii desu" },
            { "jp": "来[き]ては いけません", "romaji": "kite wa ikemasen" },
            { "jp": "来[こ]なければ なりません", "romaji": "konakereba narimasen" }
          ],
          "answer": 0,
          "feedbackRight": "Tepat! Jawaban 'tidak' untuk pertanyaan keharusan memakai pola tidak perlu: 来[こ]なくても いいです (konakute mo ii desu).",
          "feedbackWrong": "Untuk menjawab 'tidak harus', pakai ～なくても いいです (-nakute mo ii desu), dan ingat 来[き]ます (kimasu) menjadi 来[こ]ない (konai)!"
        }
      ]
    },
    {
      "num": "POIN 05 · TOPIK OBJEK & BATAS AKHIR",
      "title": "Menyorot Objek dengan は (wa) & Batas Akhir までに (made ni) vs まで (made)",
      "why": "Kenapa dalam kalimat seperti 'Kalau barang bawaan, tolong jangan taruh di sini' partikel を (o) tiba-tiba hilang diganti は (wa)? Dan kalau kita sudah kenal まで (made) di Bab 4 untuk 'sampai jam 5', kenapa di Bab 17 muncul partikel baru までに (made ni)?",
      "analogy": "Ada dua alat fokus di sini. Pertama, bayangkan は (wa) seperti lampu sorot panggung: objek yang biasanya duduk di tengah kalimat dengan を (o) ditarik ke depan dan disorot memakai は (wa) untuk menegaskan topik ('Kalau barang yang itu...'). Kedua, bedakan garis panjang dan titik akhir di kalender: まで (made) dari Bab 4 adalah garis durasi terus-menerus ('bekerja tanpa henti sampai jam 5'), sedangkan までに (made ni) punya tambahan pin waktu に (ni) yang menandai satu titik batas akhir paling lambat ('tugas harus sudah beres kapan saja sebelum jam 5').",
      "formula": "[Objek] ＋ は ＋ [Keterangan] ＋ [Kata Kerja]   |   [Batas Waktu] ＋ までに ＋ [Kata Kerja]",
      "formulaRomaji": "[Objek] + wa + [Keterangan] + [Kata Kerja]   |   [Batas Waktu] + made ni + [Kata Kerja]",
      "formulaId": "Mengenai [Objek], melakukan/tidak melakukan [Kata Kerja]   |   Menyelesaikan [Kata Kerja] paling lambat sebelum [Batas Waktu]",
      "subFormulas": [
        {
          "label": "Perbandingan Durasi まで vs Batas Akhir までに",
          "jp": "[Waktu] ＋ まで ＋ [Aksi terus-menerus]   |   [Batas Waktu] ＋ までに ＋ [Aksi selesai sekali]",
          "romaji": "[Waktu] + made + [Aksi terus-menerus]   |   [Batas Waktu] + made ni + [Aksi selesai sekali]",
          "id": "Sampai [Waktu] (durasi berlangsung)   |   Paling lambat [Batas Waktu] (tenggat selesai)"
        }
      ],
      "explain": "Pertama, saat kita ingin menekankan benda yang sedang dibicarakan (terutama saat memberi instruksi atau menjawab tentang benda tertentu), partikel objek を (o) atau が (ga) diganti dengan は (wa) dan sering diletakkan di awal kalimat — jangan pernah menulis をは (o wa) berdempetan. Kedua, gunakan までに (made ni 'paling lambat') untuk kata kerja yang selesai pada satu momen sebelum batas waktu tiba, seperti 出[だ]します (dashimasu 'mengumpulkan'), 返[かえ]します (kaeshimasu 'mengembalikan'), 払[はら]います (haraimasu 'membayar'), atau 帰[かえ]ります (kaerimasu 'pulang'). Sebaliknya, gunakan まで (made 'sampai') untuk kegiatan yang berlangsung terus hingga waktu tersebut, seperti 働[はたら]きます (hatarakimasu 'bekerja') atau 寝[ね]ます (nemasu 'tidur').",
      "examples": [
        {
          "jp": "ここに 荷物[にもつ]を 置[お]かないで ください。 → 荷物[にもつ]は ここに 置[お]かないで ください。",
          "romaji": "Koko ni nimotsu o okanaide kudasai. -> Nimotsu wa koko ni okanaide kudasai.",
          "id": "Tolong jangan menaruh barang di sini. -> Kalau barang bawaan, tolong jangan ditaruh di sini."
        },
        {
          "jp": "土曜日[どようび]までに 本[ほん]を 返[かえ]さなければ なりません。",
          "romaji": "Doyoubi made ni hon o kaesanakereba narimasen.",
          "id": "Paling lambat hari Sabtu harus mengembalikan buku."
        },
        {
          "jp": "5時[ごじ]まで 働[はたら]きます。それから、7時[しちじ]までに 家[うち]へ 帰[かえ]ります。",
          "romaji": "Go-ji made hatarakimasu. Sorekara, shichiji made ni uchi e kaerimasu.",
          "id": "Saya bekerja terus sampai jam 5. Setelah itu, pulang ke rumah paling lambat jam 7."
        }
      ],
      "nonExamples": [
        {
          "rightJp": "金曜日[きんようび]までに レポートを 出[だ]します。",
          "rightRomaji": "Kinyoubi made ni repooto o dashimasu.",
          "rightId": "Mengumpulkan laporan paling lambat hari Jumat.",
          "wrongJp": "金曜日[きんようび]まで レポートを 出[だ]します。",
          "wrongRomaji": "Kinyoubi made repooto o dashimasu.",
          "why": "Mengumpulkan laporan bukan kegiatan yang dilakukan terus-menerus sampai hari Jumat, melainkan aksi sekali selesai sebelum tenggat waktu, sehingga wajib memakai までに (made ni)."
        },
        {
          "rightJp": "パスポートは なくさないで ください。",
          "rightRomaji": "Pasupooto wa nakusanaide kudasai.",
          "rightId": "Kalau paspor, tolong jangan sampai hilang.",
          "wrongJp": "パスポートをは なくさないで ください。",
          "wrongRomaji": "Pasupooto o wa nakusanaide kudasai.",
          "why": "Ketika objek diangkat menjadi topik dengan は (wa), partikel を (o) wajib dilepas — tidak boleh menggabungkan をは (o wa)."
        }
      ],
      "trap": "Cek jenis aksinya sebelum memilih まで (made) atau までに (made ni): kegiatan yang berlangsung terus tanpa putus (bekerja, belajar, tidur) memakai まで (made); aksi yang cukup selesai satu kali sebelum batas akhir (mengumpulkan laporan, mengembalikan buku, membayar tagihan, pulang) wajib memakai までに (made ni).",
      "miniCheck": [
        {
          "id": "b17_mc5",
          "prompt": "Pilih partikel waktu yang tepat untuk tenggat pengumpulan laporan: 'Paling lambat hari Jumat harus mengumpulkan laporan.'",
          "promptJp": "金曜日[きんようび]（　　　） レポートを 出[だ]さなければ なりません。",
          "promptRomaji": "Kinyoubi ( _____ ) repooto o dasanakereba narimasen.",
          "options": [
            { "jp": "までに", "romaji": "made ni" },
            { "jp": "まで", "romaji": "made" },
            { "jp": "から", "romaji": "kara" }
          ],
          "answer": 0,
          "feedbackRight": "Tepat! Mengumpulkan laporan adalah aksi satu titik sebelum batas akhir, jadi wajib memakai までに (made ni).",
          "feedbackWrong": "Untuk batas akhir pengumpulan tugas ('paling lambat'), pakai までに (made ni), bukan まで (made) yang berarti durasi terus-menerus."
        }
      ]
    }
  ],
  "questions": [
    {
      "id": 1,
      "section": "A · Konjugasi Murni [Kata Kerja]-ない",
      "type": "mcq",
      "badge": "Tema 1 · Kelompok I (-mi → -ma)",
      "prompt": "のみます (minum) → Bentuk -Nai:",
      "promptRomaji": "nomimasu → ?",
      "sub": "Ubah langsung ke Bentuk -Nai (Kelompok I: み → ま + ない).",
      "options": [
        {
          "jp": "のみない",
          "romaji": "nominai"
        },
        {
          "jp": "のまない",
          "romaji": "nomanai"
        },
        {
          "jp": "のめない",
          "romaji": "nomenai"
        },
        {
          "jp": "のわない",
          "romaji": "nowanai"
        }
      ],
      "answer": 1,
      "explain": "BENAR: のまない! Kelompok I: huruf み (mi) sebelum ます berubah ke baris -a menjadi ま (ma) + ない = のまない."
    },
    {
      "id": 2,
      "section": "A · Konjugasi Murni [Kata Kerja]-ない",
      "type": "mcq",
      "badge": "Tema 1 · Kelompok I (-i → -wa)",
      "prompt": "はらいます (membayar) → Bentuk -Nai:",
      "promptRomaji": "haraimasu → ?",
      "sub": "Ubah langsung ke Bentuk -Nai (Kelompok I akhiran い → わ + ない).",
      "options": [
        {
          "jp": "はらあない",
          "romaji": "haraanai"
        },
        {
          "jp": "はらいない",
          "romaji": "harainai"
        },
        {
          "jp": "はらわない",
          "romaji": "harawanai"
        },
        {
          "jp": "はらない",
          "romaji": "haranai"
        }
      ],
      "answer": 2,
      "explain": "BENAR: はらわない! Pada Kelompok I, huruf い sebelum ます selalu berubah menjadi わ (bukan あ) + ない."
    },
    {
      "id": 3,
      "section": "A · Konjugasi Murni [Kata Kerja]-ない",
      "type": "mcq",
      "badge": "Tema 1 · Kelompok III (きます)",
      "prompt": "きます (datang) → Bentuk -Nai:",
      "promptRomaji": "kimasu → ?",
      "sub": "Ubah langsung kata kerja Kelompok III きます ke Bentuk -Nai.",
      "options": [
        {
          "jp": "きない",
          "romaji": "kinai"
        },
        {
          "jp": "かない",
          "romaji": "kanai"
        },
        {
          "jp": "こない",
          "romaji": "konai"
        },
        {
          "jp": "しない",
          "romaji": "shinai"
        }
      ],
      "answer": 2,
      "explain": "BENAR: こない! きます (datang) adalah Kelompok III; bunyi き berubah menjadi こ + ない = こない."
    },
    {
      "id": 4,
      "section": "A · Konjugasi Murni [Kata Kerja]-ない",
      "type": "input",
      "badge": "Tema 1 · Ketik Langsung",
      "prompt": "だします (mengumpulkan) → Bentuk -Nai:",
      "promptRomaji": "dashimasu → ?",
      "sub": "Ketik langsung Bentuk -Nai-nya (Hiragana: ださない atau Romaji: dasanai).",
      "placeholder": "Ketik jawaban…",
      "accepted": [
        "ださない",
        "dasanai"
      ],
      "displayAnswer": "ださない (dasanai)",
      "explain": "BENAR: ださない! Kelompok I: し (shi) → さ (sa) + ない = ださない."
    },
    {
      "id": 5,
      "section": "A · Konjugasi Murni [Kata Kerja]-ない",
      "type": "mcq",
      "badge": "Tema 1 · Pengecualian あります",
      "prompt": "あります (ada / punya) → Bentuk -Nai:",
      "promptRomaji": "arimasu → ?",
      "sub": "Ubah langsung kata kerja あります ke Bentuk -Nai.",
      "options": [
        {
          "jp": "あらない",
          "romaji": "aranai"
        },
        {
          "jp": "ありない",
          "romaji": "arinai"
        },
        {
          "jp": "ない",
          "romaji": "nai"
        },
        {
          "jp": "わない",
          "romaji": "wanai"
        }
      ],
      "answer": 2,
      "explain": "BENAR: ない! Pengecualian mutlak: Bentuk -Nai dari あります adalah ない (bukan あらない)."
    },
    {
      "id": 6,
      "section": "A · Konjugasi Murni [Kata Kerja]-ない",
      "type": "input",
      "badge": "Tema 1 · Ketik Langsung",
      "prompt": "いきます (pergi) → Bentuk -Nai:",
      "promptRomaji": "ikimasu → ?",
      "sub": "Ketik langsung Bentuk -Nai dari いきます (Hiragana atau Romaji).",
      "placeholder": "Ketik jawaban…",
      "accepted": [
        "いかない",
        "ikanai"
      ],
      "displayAnswer": "いかない (ikanai)",
      "explain": "BENAR: いかない! Kelompok I normal: き (ki) → か (ka) + ない = いかない."
    },
    {
      "id": 7,
      "section": "B · Rumus ～ないで ください",
      "type": "mcq",
      "badge": "Tema 2 · Tolong Jangan ~",
      "prompt": "わすれます (lupa) → 「Tolong jangan lupa」:",
      "promptRomaji": "wasuremasu + naide kudasai → ?",
      "sub": "Rumus: Bentuk -Nai utuh + で ください.",
      "options": [
        {
          "jp": "わすらないで ください",
          "romaji": "wasuranaide kudasai"
        },
        {
          "jp": "わすれないで ください",
          "romaji": "wasurenaide kudasai"
        },
        {
          "jp": "わすれなくて ください",
          "romaji": "wasurenakute kudasai"
        },
        {
          "jp": "わすれなければ ください",
          "romaji": "wasurenakereba kudasai"
        }
      ],
      "answer": 1,
      "explain": "BENAR: わすれないで ください! わすれます (Kelompok II) → わすれない + で ください."
    },
    {
      "id": 8,
      "section": "B · Rumus ～ないで ください",
      "type": "mcq",
      "badge": "Tema 2 · Tolong Jangan ~",
      "prompt": "とります (mengambil foto) → 「Tolong jangan mengambil (foto)」:",
      "promptRomaji": "torimasu + naide kudasai → ?",
      "sub": "Ubah とります (Kelompok I: り → ら) ke pola ～ないで ください.",
      "options": [
        {
          "jp": "とりないで ください",
          "romaji": "torinaide kudasai"
        },
        {
          "jp": "とらないで ください",
          "romaji": "toranaide kudasai"
        },
        {
          "jp": "とらなくて ください",
          "romaji": "toranakute kudasai"
        },
        {
          "jp": "とってないで ください",
          "romaji": "tottenaide kudasai"
        }
      ],
      "answer": 1,
      "explain": "BENAR: とらないで ください! とります → とらない + で ください."
    },
    {
      "id": 9,
      "section": "B · Rumus ～ないで ください",
      "type": "mcq",
      "badge": "Tema 2 · Tolong Jangan ~",
      "prompt": "すいます (merokok) → 「Tolong jangan merokok」:",
      "promptRomaji": "suimasu + naide kudasai → ?",
      "sub": "Ingat: すいます berakhiran い sebelum ます (い → わ).",
      "options": [
        {
          "jp": "すいないで ください",
          "romaji": "suinaide kudasai"
        },
        {
          "jp": "すわないで ください",
          "romaji": "suwanaide kudasai"
        },
        {
          "jp": "すあないで ください",
          "romaji": "suanaide kudasai"
        },
        {
          "jp": "すわなくて ください",
          "romaji": "suwanakute kudasai"
        }
      ],
      "answer": 1,
      "explain": "BENAR: すわないで ください! すいます → すわない + で ください."
    },
    {
      "id": 10,
      "section": "B · Rumus ～ないで ください",
      "type": "mcq",
      "badge": "Tema 2 · Tolong Jangan ~",
      "prompt": "はいります (masuk) → 「Tolong jangan masuk」:",
      "promptRomaji": "hairimasu + naide kudasai → ?",
      "sub": "はいります adalah Kelompok I (り → ら + ない).",
      "options": [
        {
          "jp": "はいらないで ください",
          "romaji": "hairanaide kudasai"
        },
        {
          "jp": "はいりないで ください",
          "romaji": "hairinaide kudasai"
        },
        {
          "jp": "はいれないで ください",
          "romaji": "hairenaide kudasai"
        },
        {
          "jp": "はいらなくて ください",
          "romaji": "hairanakute kudasai"
        }
      ],
      "answer": 0,
      "explain": "BENAR: はいらないで ください! はいります → はいらない + で ください."
    },
    {
      "id": 11,
      "section": "B · Rumus ～ないで ください",
      "type": "input",
      "badge": "Tema 2 · Ketik Langsung",
      "prompt": "しんぱいします (khawatir) → 「しんぱい（　　　　） ください」 (Tolong jangan khawatir):",
      "promptRomaji": "shinpai ( _____ ) kudasai",
      "sub": "Ketik bagian yang kosong: します → しない + で.",
      "placeholder": "Ketik jawaban…",
      "accepted": [
        "しないで",
        "shinaide",
        "しんぱいしないで",
        "shinpai shinaide"
      ],
      "displayAnswer": "しないで (shinaide)",
      "explain": "BENAR: しんぱいしないで ください! します → しない + で ください."
    },
    {
      "id": 12,
      "section": "C · Rumus ～なければ なりません",
      "type": "mcq",
      "badge": "Tema 3 · HARUS ~ (Bug Soal 67)",
      "prompt": "だします (mengumpulkan) → 「HARUS mengumpulkan」:",
      "promptRomaji": "dashimasu → harus mengumpulkan",
      "sub": "Rumus: Bentuk -Nai (ださない) → coret い + ければ なりません.",
      "options": [
        {
          "jp": "ださないで ください",
          "romaji": "dasanaide kudasai"
        },
        {
          "jp": "ださなくても いいです",
          "romaji": "dasanakute mo ii desu"
        },
        {
          "jp": "ださなければ なりません",
          "romaji": "dasanakereba narimasen"
        },
        {
          "jp": "ださないければ なりません",
          "romaji": "dasanaikereba narimasen"
        }
      ],
      "answer": 2,
      "explain": "BENAR: ださなければ なりません! Coret い dari ださない → ださな + ければ なりません."
    },
    {
      "id": 13,
      "section": "C · Rumus ～なければ なりません",
      "type": "mcq",
      "badge": "Tema 3 · HARUS ~",
      "prompt": "のみます (minum) → 「HARUS minum (obat)」:",
      "promptRomaji": "nomimasu → harus minum",
      "sub": "のみます → のまない → coret い + ければ なりません.",
      "options": [
        {
          "jp": "のみなければ なりません",
          "romaji": "nominakereba narimasen"
        },
        {
          "jp": "のまなければ なりません",
          "romaji": "nomanakereba narimasen"
        },
        {
          "jp": "のまなくても いいです",
          "romaji": "nomanakute mo ii desu"
        },
        {
          "jp": "のまないければ なりません",
          "romaji": "nomanaikereba narimasen"
        }
      ],
      "answer": 1,
      "explain": "BENAR: のまなければ なりません! のまない → coret い → のまなければ なりません."
    },
    {
      "id": 14,
      "section": "C · Rumus ～なければ なりません",
      "type": "mcq",
      "badge": "Tema 3 · HARUS ~",
      "prompt": "おぼえます (menghafal) → 「HARUS menghafal」:",
      "promptRomaji": "oboemasu → harus menghafal",
      "sub": "おぼえます adalah Kelompok II (buang ます + ない → coret い + ければ なりません).",
      "options": [
        {
          "jp": "おぼえなければ なりません",
          "romaji": "oboenakereba narimasen"
        },
        {
          "jp": "おぼらなければ なりません",
          "romaji": "oboranakereba narimasen"
        },
        {
          "jp": "おぼえなくても いいです",
          "romaji": "oboenakute mo ii desu"
        },
        {
          "jp": "おぼえないければ なりません",
          "romaji": "oboenaikereba narimasen"
        }
      ],
      "answer": 0,
      "explain": "BENAR: おぼえなければ なりません! おぼえます → おぼえない → おぼえなければ なりません."
    },
    {
      "id": 15,
      "section": "C · Rumus ～なければ なりません",
      "type": "mcq",
      "badge": "Tema 3 · HARUS ~",
      "prompt": "はらいます (membayar) → 「HARUS membayar」:",
      "promptRomaji": "haraimasu → harus membayar",
      "sub": "はらいます → はらわない → coret い + ければ なりません.",
      "options": [
        {
          "jp": "はらいなければ なりません",
          "romaji": "harainakereba narimasen"
        },
        {
          "jp": "はらあなければ なりません",
          "romaji": "haraanakereba narimasen"
        },
        {
          "jp": "はらわなければ なりません",
          "romaji": "harawanakereba narimasen"
        },
        {
          "jp": "はらわなくても いいです",
          "romaji": "harawanakute mo ii desu"
        }
      ],
      "answer": 2,
      "explain": "BENAR: はらわなければ なりません! はらわない → coret い → はらわなければ なりません."
    },
    {
      "id": 16,
      "section": "C · Rumus ～なければ なりません",
      "type": "input",
      "badge": "Tema 3 · Ketik Langsung",
      "prompt": "かえります (pulang) → 「（　　　　　） なりません」 (HARUS pulang):",
      "promptRomaji": "( _____ ) narimasen",
      "sub": "Ketik bentuk -nakereba dari かえります (かえらない → coret い + ければ).",
      "placeholder": "Ketik jawaban…",
      "accepted": [
        "かえらなければ",
        "kaeranakereba"
      ],
      "displayAnswer": "かえらなければ (kaeranakereba)",
      "explain": "BENAR: かえらなければ なりません! かえります → かえらない → かえらなければ."
    },
    {
      "id": 17,
      "section": "D · Rumus ～なくても いいです",
      "type": "mcq",
      "badge": "Tema 4 · TIDAK PERLU ~ (Bug Soal 68)",
      "prompt": "きます (datang) → 「TIDAK PERLU datang」:",
      "promptRomaji": "kimasu → tidak perlu datang",
      "sub": "きます → こない → coret い + くても いいです.",
      "options": [
        {
          "jp": "こなければ なりません",
          "romaji": "konakereba narimasen"
        },
        {
          "jp": "こなくても いいです",
          "romaji": "konakute mo ii desu"
        },
        {
          "jp": "きなくても いいです",
          "romaji": "kinakute mo ii desu"
        },
        {
          "jp": "こないで ください",
          "romaji": "konaide kudasai"
        }
      ],
      "answer": 1,
      "explain": "BENAR: こなくても いいです! きます → こない → coret い + くても いいです = tidak perlu datang."
    },
    {
      "id": 18,
      "section": "D · Rumus ～なくても いいです",
      "type": "mcq",
      "badge": "Tema 4 · TIDAK PERLU ~",
      "prompt": "ぬぎます (melepas sepatu) → 「TIDAK PERLU melepas」:",
      "promptRomaji": "nugimasu → tidak perlu melepas",
      "sub": "ぬぎます → ぬがない → coret い + くても いいです.",
      "options": [
        {
          "jp": "ぬがなければ なりません",
          "romaji": "nuganakereba narimasen"
        },
        {
          "jp": "ぬぎなくても いいです",
          "romaji": "nuginakute mo ii desu"
        },
        {
          "jp": "ぬがなくても いいです",
          "romaji": "nuganakute mo ii desu"
        },
        {
          "jp": "ぬかないでも いいです",
          "romaji": "nukanaide mo ii desu"
        }
      ],
      "answer": 2,
      "explain": "BENAR: ぬがなくても いいです! ぬぎます (ぎ→が) → ぬがない → ぬがなくても いいです."
    },
    {
      "id": 19,
      "section": "D · Rumus ～なくても いいです",
      "type": "mcq",
      "badge": "Tema 4 · Arti Rumus",
      "prompt": "Apa arti rumus 「[Kata Kerja]-なくても いいです」 (contoh: いかなくても いいです)?",
      "promptRomaji": "ikanakute mo ii desu = ?",
      "sub": "Bedakan tegas dengan ～なければ なりません!",
      "options": [
        {
          "jp": "Harus pergi (wajib)",
          "romaji": ""
        },
        {
          "jp": "Tolong jangan pergi (larangan)",
          "romaji": ""
        },
        {
          "jp": "Tidak perlu / tidak usah pergi (bebas)",
          "romaji": ""
        },
        {
          "jp": "Sudah pernah pergi",
          "romaji": ""
        }
      ],
      "answer": 2,
      "explain": "BENAR: Tidak perlu / tidak usah pergi! Ingat: ～なければ なりません = HARUS, sedangkan ～なくても いいです = TIDAK PERLU."
    },
    {
      "id": 20,
      "section": "D · Rumus ～なくても いいです",
      "type": "input",
      "badge": "Tema 4 · Ketik Langsung",
      "prompt": "ざんぎょうします (lembur) → 「ざんぎょうしなくても （　　　　）。」 (Tidak perlu lembur):",
      "promptRomaji": "zangyou shinakute mo ( _____ ).",
      "sub": "Ketik kata penutup rumus 'tidak perlu' (Hiragana atau Romaji).",
      "placeholder": "Ketik jawaban…",
      "accepted": [
        "いいです",
        "iidesu",
        "ii desu"
      ],
      "displayAnswer": "いいです (ii desu)",
      "explain": "SEMPURNA! Rumus 'tidak perlu' selalu ditutup いいです (～なくても いいです)."
    }
  ]
};
