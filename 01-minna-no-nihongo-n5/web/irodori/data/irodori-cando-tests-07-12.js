/* Irodori A1 — Bank Uji Can-do Gelombang 2 (Bab 7–12 / Can-do 26–51) */
(function () {
  "use strict";

  const tests = {
    /* ================= BAB 7 ================= */
    "26": {
      candoNo: "26",
      lesson: 7,
      items: [
        {
          id: "c26-a",
          type: "type-answer",
          instruction: "Tulis jawabanmu dalam bahasa Jepang memakai kana.",
          scenario: "Kamu baru pindah ke rumah staf dua lantai. Senior memintamu memperkenalkan isi rumah.",
          prompt: "Perkenalkan: 'Di lantai 1 ada dapur. Di lantai 2 ada dua kamar.'",
          accepted: [
            "いっかいにだいどころがあります。にかいにへやがふたつあります。",
            "いっかいに だいどころが あります。にかいに へやが ふたつ あります。",
            "いっかいにだいどころがありますにかいにへやがふたつあります",
            "いっかいにだいどころがあって、にかいにへやがふたつあります。"
          ],
          answer: "いっかいにだいどころがあります。にかいにへやがふたつあります。",
          answerRomaji: "Ikkai ni daidokoro ga arimasu. Nikai ni heya ga futatsu arimasu.",
          explain: "Pola (tempat) に (benda) が (jumlah) あります dipakai untuk menyebut isi rumah. ふたつ adalah hitungan untuk dua kamar."
        },
        {
          id: "c26-b",
          type: "audio-choice",
          instruction: "Dengarkan penjelasan singkat, lalu pilih jawaban yang benar.",
          scenario: "Saat berkeliling rumah barunya, Raka mendengar penjelasan dari senior.",
          audio: "ここはげんかんです。くつをぬいでください。こちらはだいどころです。",
          options: [
            "Melepas sepatu di pintu masuk",
            "Langsung masuk ke dapur",
            "Menaruh tas di kamar",
            "Membuka jendela dapur"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "Kalimat くつをぬいでください berarti 'tolong lepas sepatu'. げんかん adalah pintu masuk rumah."
        }
      ]
    },
    "27": {
      candoNo: "27",
      lesson: 7,
      items: [
        {
          id: "c27-a",
          type: "type-answer",
          instruction: "Tulis pertanyaanmu dalam bahasa Jepang memakai kana.",
          scenario: "Kamu menanyakan fasilitas kamar kepada staf asrama.",
          prompt: "Tanyakan: 'Apakah di kamar ada AC?'",
          accepted: [
            "へやにえあこんがありますか。",
            "へやにえあこんはありますか。",
            "へやに えあこんが ありますか。"
          ],
          answer: "へやにえあこんがありますか。",
          answerRomaji: "Heya ni eakon ga arimasu ka.",
          explain: "Pola (benda) が ありますか dipakai untuk menanyakan keberadaan barang. Partikel は juga lazim bila barangnya sudah menjadi topik."
        },
        {
          id: "c27-b",
          type: "audio-choice",
          instruction: "Dengarkan percakapan berikut. Pilih pernyataan yang sesuai.",
          scenario: "Raka menanyakan peralatan dapur kepada staf asrama.",
          audio: "きっちんにでんしれんじはありますか。はい、あります。でも、とーすたーはありません。",
          options: [
            "でんしれんじはありますが、とーすたーはありません",
            "でんしれんじもとーすたーもあります",
            "でんしれんじはありませんが、とーすたーはあります",
            "きっちんにれいぞうこがありません"
          ],
          optionRomajis: [
            "Denshi renji wa arimasu ga, toosutaa wa arimasen",
            "Denshi renji mo toosutaa mo arimasu",
            "Denshi renji wa arimasen ga, toosutaa wa arimasu",
            "Kitchin ni reizouko ga arimasen"
          ],
          answer: 0,
          explain: "あります berarti ada, ありません berarti tidak ada. Jadi microwave ada, tetapi pemanggang roti tidak ada."
        }
      ]
    },
    "28": {
      candoNo: "28",
      lesson: 7,
      items: [
        {
          id: "c28-a",
          type: "type-answer",
          instruction: "Tulis deskripsimu dalam bahasa Jepang memakai kana.",
          scenario: "Rekan kerja bertanya tentang kamar barumu.",
          prompt: "Ceritakan: 'Kamar saya agak sempit, tetapi terang dan bersih.'",
          accepted: [
            "わたしのへやはちょっとせまいですが、あかるくてきれいです。",
            "わたしのへやはちょっとせまいです。でも、あかるくてきれいです。",
            "わたしのへやは ちょっと せまいですが、あかるくて きれいです。"
          ],
          answer: "わたしのへやはちょっとせまいですが、あかるくてきれいです。",
          answerRomaji: "Watashi no heya wa chotto semai desu ga, akarukute kirei desu.",
          explain: "ちょっと melembutkan kesan negatif. Kata sifat い あかるい berubah menjadi あかるくて untuk menyambung, lalu diakhiri きれいです."
        },
        {
          id: "c28-b",
          type: "audio-choice",
          instruction: "Dengarkan deskripsi kamar berikut. Pilih kesan yang benar.",
          scenario: "Temanmu bercerita tentang kamar tempat tinggalnya.",
          audio: "わたしのへやはちょっとせまいですが、とてもしずかで、あかるいです。",
          options: [
            "Sempit tetapi tenang dan terang",
            "Luas dan sangat terang",
            "Sempit dan gelap",
            "Luas tetapi berisik"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "せまい = sempit, しずか = tenang, あかるい = terang. Kata とても menegaskan kesan positif."
        }
      ]
    },
    "29": {
      candoNo: "29",
      lesson: 7,
      items: [
        {
          id: "c29-a",
          type: "type-answer",
          instruction: "Tulis jawabanmu dalam bahasa Jepang memakai kana.",
          scenario: "Kamu memperkenalkan tempat tinggalmu kepada teman.",
          prompt: "Ceritakan: 'Saya tinggal di apartemen dekat stasiun.'",
          accepted: [
            "えきのちかくのあぱーとにすんでいます。",
            "えきのちかくのアパートにすんでいます。",
            "えきのちかくの あぱーとに すんでいます。"
          ],
          answer: "えきのちかくのあぱーとにすんでいます。",
          answerRomaji: "Eki no chikaku no apaato ni sunde imasu.",
          explain: "すんでいます dipakai untuk tempat tinggal dan memakai partikel に. Partikel の menghubungkan えきのちかく dengan あぱーと."
        },
        {
          id: "c29-b",
          type: "audio-choice",
          instruction: "Dengarkan perkenalan berikut. Pilih jenis hunian yang benar.",
          scenario: "Seorang rekan memperkenalkan tempat tinggalnya saat istirahat.",
          audio: "わたしはかいしゃのりょうにすんでいます。まんしょんじゃありません。",
          options: [
            "Asrama perusahaan",
            "Manshon dekat stasiun",
            "Apartemen dua lantai",
            "Rumah keluarga besar"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "りょう berarti asrama. まんしょんじゃありません berarti 'bukan manshon'."
        }
      ]
    },
    "30": {
      candoNo: "30",
      lesson: 7,
      items: [
        {
          id: "c30-a",
          type: "reading-choice",
          instruction: "Baca panel tombol berikut, lalu pilih jawaban yang benar.",
          materialTitle: "リモコンとせんたくきのボタン",
          materialLines: [
            { jp: "運転[うんてん]　停止[ていし]", romaji: "Unten / Teishi", id: "Mulai jalankan / hentikan alat" },
            { jp: "冷房[れいぼう]　暖房[だんぼう]　除湿[じょしつ]", romaji: "Reibou / Danbou / Joshitsu", id: "Pendingin / pemanas / pengering udara" },
            { jp: "洗濯[せんたく]　脱水[だっすい]", romaji: "Sentaku / Dassui", id: "Mencuci / memeras air" },
            { jp: "風量[ふうりょう]", romaji: "Fuuryou", id: "Kekuatan embusan angin" }
          ],
          question: "Kamar terasa panas di musim panas. Tombol mana yang harus ditekan?",
          options: ["れいぼう", "だんぼう", "じょしつ", "だっすい"],
          optionRomajis: ["Reibou", "Danbou", "Joshitsu", "Dassui"],
          answer: 0,
          explain: "れいぼう adalah mode pendingin. だんぼう untuk musim dingin, じょしつ untuk mengeringkan udara, dan だっすい untuk memeras cucian."
        },
        {
          id: "c30-b",
          type: "audio-choice",
          instruction: "Dengarkan instruksi berikut. Pilih tombol yang harus ditekan selanjutnya.",
          scenario: "Mesin cuci selesai mencuci. Kamu mendengar instruksi rekan kerja.",
          audio: "せんたくがおわりました。つぎは、だっすいをおしてください。",
          options: ["だっすい", "せんたく", "かんそう", "よやく"],
          optionRomajis: ["Dassui", "Sentaku", "Kansou", "Yoyaku"],
          answer: 0,
          explain: "だっすい berarti memeras air. Pola つぎは〜をおしてください berarti 'selanjutnya tolong tekan ...'."
        }
      ]
    },

    /* ================= BAB 8 ================= */
    "31": {
      candoNo: "31",
      lesson: 8,
      items: [
        {
          id: "c31-a",
          type: "audio-choice",
          instruction: "Dengarkan penjelasan saat berkeliling kantor. Pilih pernyataan yang benar.",
          scenario: "Hari pertama kerja, senior mengajakmu berkeliling kantor.",
          audio: "ここはじむしょです。となりがかいぎしつです。しょくどうはにかいにあります。",
          options: [
            "Kantin ada di lantai 2",
            "Ruang rapat ada di lantai 2",
            "Kantin ada di sebelah kantor administrasi",
            "Ruang rapat ada di lantai 1"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "しょくどうはにかいにあります berarti kantin ada di lantai 2. となりがかいぎしつ berarti sebelahnya ruang rapat."
        },
        {
          id: "c31-b",
          type: "reading-choice",
          instruction: "Baca papan panduan gedung berikut, lalu pilih jawaban yang benar.",
          materialTitle: "あんないず（1かい・2かい）",
          materialLines: [
            { jp: "1かい：受付[うけつけ]・事務所[じむしょ]", romaji: "1-kai: Uketsuke / Jimusho", id: "Lantai 1: resepsionis dan kantor administrasi" },
            { jp: "2かい：会議室[かいぎしつ]・食堂[しょくどう]", romaji: "2-kai: Kaigishitsu / Shokudou", id: "Lantai 2: ruang rapat dan kantin" },
            { jp: "3かい：更衣室[こういしつ]・休憩室[きゅうけいしつ]", romaji: "3-kai: Kouishitsu / Kyuukeishitsu", id: "Lantai 3: ruang ganti dan ruang istirahat" }
          ],
          question: "Kamu ingin makan siang di kantin. Ke lantai berapa?",
          options: ["1かい", "2かい", "3かい", "ちか1かい"],
          optionRomajis: ["1-kai", "2-kai", "3-kai", "Chika 1-kai"],
          answer: 1,
          explain: "Kantin adalah しょくどう dan tertulis di baris 2かい."
        }
      ]
    },
    "32": {
      candoNo: "32",
      lesson: 8,
      items: [
        {
          id: "c32-a",
          type: "type-answer",
          instruction: "Tulis pertanyaanmu dalam bahasa Jepang memakai kana.",
          scenario: "Kamu mencari Pak Tanaka di kantor.",
          prompt: "Tanyakan kepada rekan kerja: 'Di mana Pak Tanaka?'",
          accepted: [
            "たなかさんはどこにいますか。",
            "たなかさんはどこですか。",
            "たなかさんは どこに いますか。"
          ],
          answer: "たなかさんはどこにいますか。",
          answerRomaji: "Tanaka-san wa doko ni imasu ka.",
          explain: "Untuk orang dipakai います, bukan あります. Jawaban singkat yang alami boleh cukup かいぎしつです."
        },
        {
          id: "c32-b",
          type: "audio-choice",
          instruction: "Dengarkan percakapan berikut. Pilih tempat Yamada berada.",
          scenario: "Kamu bertanya kepada rekan kerja tentang keberadaan Pak Yamada.",
          audio: "やまださんはどこにいますか。きゅうけいしつにいますよ。",
          options: ["きゅうけいしつ", "かいぎしつ", "しょくどう", "じむしょ"],
          optionRomajis: ["Kyuukeishitsu", "Kaigishitsu", "Shokudou", "Jimusho"],
          answer: 0,
          explain: "きゅうけいしつにいます berarti 'ada di ruang istirahat'. います dipakai untuk orang."
        }
      ]
    },
    "33": {
      candoNo: "33",
      lesson: 8,
      items: [
        {
          id: "c33-a",
          type: "type-answer",
          instruction: "Tulis pertanyaanmu dalam bahasa Jepang memakai kana.",
          scenario: "Kamu butuh gunting dan bertanya kepada rekan kerja.",
          prompt: "Tanyakan: 'Di mana gunting?'",
          accepted: [
            "はさみはどこにありますか。",
            "はさみはどこですか。",
            "はさみは どこに ありますか。"
          ],
          answer: "はさみはどこにありますか。",
          answerRomaji: "Hasami wa doko ni arimasu ka.",
          explain: "Untuk benda dipakai あります. どこにありますか menanyakan lokasi barang."
        },
        {
          id: "c33-b",
          type: "audio-choice",
          instruction: "Dengarkan jawaban berikut. Pilih letak gunting yang benar.",
          scenario: "Rekan kerja memberitahu letak gunting di meja kerja.",
          audio: "はさみは、つくえのひきだしのなかにあります。",
          options: [
            "Di dalam laci meja",
            "Di atas meja",
            "Di belakang kursi",
            "Di dalam tas"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "ひきだし = laci, のなか = di dalam. Jadi gunting ada di dalam laci meja."
        }
      ]
    },
    "34": {
      candoNo: "34",
      lesson: 8,
      items: [
        {
          id: "c34-a",
          type: "reading-choice",
          instruction: "Baca papan pintu ruangan berikut, lalu pilih jawaban yang benar.",
          materialTitle: "ドアプレート（3かい）",
          materialLines: [
            { jp: "会議室[かいぎしつ]", romaji: "Kaigishitsu", id: "Ruang rapat" },
            { jp: "更衣室[こういしつ]", romaji: "Kouishitsu", id: "Ruang ganti seragam" },
            { jp: "給湯室[きゅうとうしつ]", romaji: "Kyuutoushitsu", id: "Pantry air panas dan teh" },
            { jp: "受付[うけつけ]", romaji: "Uketsuke", id: "Resepsionis" }
          ],
          question: "Kamu harus berganti seragam sebelum shift. Ruangan mana yang kamu tuju?",
          options: ["かいぎしつ", "こういしつ", "きゅうとうしつ", "うけつけ"],
          optionRomajis: ["Kaigishitsu", "Kouishitsu", "Kyuutoushitsu", "Uketsuke"],
          answer: 1,
          explain: "こういしつ adalah ruang ganti pakaian dan seragam. きゅうとうしつ adalah pantry."
        },
        {
          id: "c34-b",
          type: "type-answer",
          instruction: "Tulis pertanyaanmu dalam bahasa Jepang memakai kana.",
          scenario: "Kamu mencari ruang rapat di kantor.",
          prompt: "Tanyakan kepada staf: 'Di mana ruang rapat?'",
          accepted: [
            "かいぎしつはどこですか。",
            "かいぎしつはどこにありますか。",
            "かいぎしつは どこですか。"
          ],
          answer: "かいぎしつはどこですか。",
          answerRomaji: "Kaigishitsu wa doko desu ka.",
          explain: "かいぎしつ = ruang rapat. どこですか menanyakan lokasi ruangan secara singkat dan alami."
        }
      ]
    },

    /* ================= BAB 9 ================= */
    "35": {
      candoNo: "35",
      lesson: 9,
      items: [
        {
          id: "c35-a",
          type: "type-answer",
          instruction: "Tulis rutinitas harianmu dalam bahasa Jepang memakai kana.",
          scenario: "Rekan kerja bertanya tentang rutinitas harianmu.",
          prompt: "Ceritakan: 'Setiap hari saya bangun jam 6, lalu tidur sekitar jam 11.'",
          accepted: [
            "まいにちろくじにおきます。それから、じゅういちじごろねます。",
            "まいにちろくじにおきます。じゅういちじごろねます。",
            "まいにち ろくじに おきます。そして、じゅういちじごろ ねます。"
          ],
          answer: "まいにちろくじにおきます。それから、じゅういちじごろねます。",
          answerRomaji: "Mainichi rokuji ni okimasu. Sorekara, juuichiji goro nemasu.",
          explain: "Jam tepat memakai に (ろくじに), sedangkan perkiraan memakai ごろ tanpa に (じゅういちじごろ)."
        },
        {
          id: "c35-b",
          type: "audio-choice",
          instruction: "Dengarkan rutinitas berikut. Pilih jam bangunnya.",
          scenario: "Temanmu menceritakan jadwal tidurnya setiap hari.",
          audio: "わたしはまいにちごぜんろくじにおきます。よるはじゅういちじごろねます。",
          options: ["ろくじ", "しちじ", "じゅういちじ", "ごじ"],
          optionRomajis: ["Rokuji", "Shichiji", "Juuichiji", "Goji"],
          answer: 0,
          explain: "ごぜんろくじにおきます berarti bangun jam 6 pagi. じゅういちじごろ adalah waktu tidurnya."
        }
      ]
    },
    "36": {
      candoNo: "36",
      lesson: 9,
      items: [
        {
          id: "c36-a",
          type: "type-answer",
          instruction: "Tulis penjelasan jadwalmu dalam bahasa Jepang memakai kana.",
          scenario: "Kamu menjelaskan jadwal kerjamu kepada teman.",
          prompt: "Jelaskan: 'Kerja dari jam 9 sampai jam 5. Istirahat siang dari jam 12 sampai jam 1.'",
          accepted: [
            "しごとはくじからごじまでです。ひるやすみはじゅうにじからいちじまでです。",
            "しごとは くじから ごじまでです。ひるやすみは じゅうにじから いちじまでです。",
            "しごとはくじからごじまでです。ひるやすみはじゅうにじからいちじまでです"
          ],
          answer: "しごとはくじからごじまでです。ひるやすみはじゅうにじからいちじまでです。",
          answerRomaji: "Shigoto wa kuji kara goji made desu. Hiruyasumi wa juuniji kara ichiji made desu.",
          explain: "Pola 〜から〜まで menyatakan rentang waktu mulai sampai selesai. ごじ berarti jam 5 sore."
        },
        {
          id: "c36-b",
          type: "audio-choice",
          instruction: "Dengarkan jadwal kerja berikut. Pilih jam selesainya istirahat siang.",
          scenario: "Senior menjelaskan jadwal kerja satu hari di kantor.",
          audio: "しごとはくじからごじまでです。ひるやすみはじゅうにじからいちじまでです。",
          options: ["いちじ", "じゅうにじ", "ごじ", "くじ"],
          optionRomajis: ["Ichiji", "Juuniji", "Goji", "Kuji"],
          answer: 0,
          explain: "ひるやすみはじゅうにじからいちじまで berarti istirahat siang dari jam 12 sampai jam 1, jadi selesai jam 1."
        }
      ]
    },
    "37": {
      candoNo: "37",
      lesson: 9,
      items: [
        {
          id: "c37-a",
          type: "reading-choice",
          instruction: "Baca papan jadwal berikut, lalu pilih jawaban yang benar.",
          materialTitle: "よていひょう（げつようび）",
          materialLines: [
            { jp: "08:45　朝礼[ちょうれい]（10ぷん）", romaji: "08:45 Chourei (10 pun)", id: "Apel pagi 10 menit" },
            { jp: "10:00　会議[かいぎ]（第[だい]2会議室[かいぎしつ]）", romaji: "10:00 Kaigi (Dai-2 kaigishitsu)", id: "Rapat di ruang rapat nomor 2" },
            { jp: "12:00　休憩[きゅうけい]（12:00〜13:00）", romaji: "12:00 Kyuukei", id: "Istirahat siang" },
            { jp: "16:30　そうじ・かたづけ", romaji: "16:30 Souji / katadzuke", id: "Bersih-bersih dan merapikan" }
          ],
          question: "Jam berapa rapat hari Senin dimulai?",
          options: ["10:00", "8:45", "12:00", "16:30"],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "かいぎ berarti rapat, dan pada papan tertulis 10:00. 08:45 adalah apel pagi."
        },
        {
          id: "c37-b",
          type: "audio-choice",
          instruction: "Dengarkan pengumuman perubahan jadwal. Pilih jam apel pagi besok.",
          scenario: "Supervisor mengumumkan perubahan jadwal untuk besok pagi.",
          audio: "あしたのあさ、ちょうれいははちじはんからです。かいぎはじゅうじからです。",
          options: ["8:30", "10:00", "9:00", "8:45"],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "はちじはん berarti jam 8 lewat 30 menit, yaitu 08.30. かいぎはじゅうじから berarti rapat mulai jam 10."
        }
      ]
    },
    "38": {
      candoNo: "38",
      lesson: 9,
      items: [
        {
          id: "c38-a",
          type: "audio-choice",
          instruction: "Dengarkan percakapan berikut. Pilih hari yang akhirnya disepakati.",
          scenario: "Kamu dan rekan kerja sedang mengatur hari untuk makan bersama.",
          audio: "どようびはどうですか。すみません、どようびはちょっとつごうがわるいです。じゃあ、にちようびは？はい、だいじょうぶです。",
          options: ["にちようび", "どようび", "げつようび", "きんようび"],
          optionRomajis: ["Nichiyoubi", "Doyoubi", "Getsuyoubi", "Kinyoubi"],
          answer: 0,
          explain: "Hari Sabtu ditolak dengan ちょっとつごうがわるいです, lalu hari Minggu disetujui dengan だいじょうぶです."
        },
        {
          id: "c38-b",
          type: "type-answer",
          instruction: "Tulis jawabanmu dalam bahasa Jepang memakai kana.",
          scenario: "Rekan kerja mengajak makan bersama hari Sabtu, tetapi kamu tidak bisa.",
          prompt: "Tolak dengan sopan, lalu tawarkan hari Minggu.",
          accepted: [
            "すみません、どようびはちょっとつごうがわるいです。にちようびはどうですか。",
            "すみません。どようびはちょっと。にちようびはどうですか。",
            "すみません、どようびはちょっとつごうがわるいです。じゃあ、にちようびはどうですか。"
          ],
          answer: "すみません、どようびはちょっとつごうがわるいです。にちようびはどうですか。",
          answerRomaji: "Sumimasen, doyoubi wa chotto tsugou ga warui desu. Nichiyoubi wa dou desu ka.",
          explain: "〜はちょっとつごうがわるいです adalah cara halus menolak jadwal. 〜はどうですか dipakai untuk menawarkan hari lain."
        }
      ]
    },

    /* ================= BAB 10 ================= */
    "39": {
      candoNo: "39",
      lesson: 10,
      items: [
        {
          id: "c39-a",
          type: "audio-choice",
          instruction: "Dengarkan instruksi kerja berikut. Pilih dua pekerjaan yang diminta.",
          scenario: "Senior memberi instruksi singkat di gudang.",
          audio: "このはこを、あそこにおいてください。それから、ごみをすててください。",
          options: [
            "Menaruh kotak di sana dan membuang sampah",
            "Membawa kotak pulang dan mencuci gelas",
            "Menutup jendela dan menyapu lantai",
            "Menumpuk kursi dan mematikan lampu"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "おいてください berarti taruh/letakkan, dan すててください berarti buang. Keduanya adalah instruksi kerja."
        },
        {
          id: "c39-b",
          type: "audio-choice",
          instruction: "Dengarkan instruksi berikut. Pilih jumlah kursi yang harus disiapkan.",
          scenario: "Kamu membantu menyiapkan ruang rapat.",
          audio: "いすをやっつならべてください。それから、てーぶるのうえをふいてください。",
          options: ["やっつ", "よっつ", "むっつ", "ふたつ"],
          optionRomajis: ["Yattsu", "Yottsu", "Muttsu", "Futatsu"],
          answer: 0,
          explain: "やっつ berarti 8 buah. ならべてください berarti tolong deretkan atau tata."
        }
      ]
    },
    "40": {
      candoNo: "40",
      lesson: 10,
      items: [
        {
          id: "c40-a",
          type: "audio-choice",
          instruction: "Dengarkan instruksi dan konfirmasi berikut. Pilih jumlah yang dikonfirmasi.",
          scenario: "Senior meminta fotokopi, lalu kamu mengulang jumlahnya untuk memastikan.",
          audio: "このかみ、さんじゅうまいコピーしてください。はい、さんじゅうまいですね。",
          options: ["さんじゅうまい", "じゅうさんまい", "さんまい", "ひゃくまい"],
          optionRomajis: ["Sanjuumai", "Juusanmai", "Sanmai", "Hyakumai"],
          answer: 0,
          explain: "さんじゅうまい berarti 30 lembar. Akhiran ですね dipakai untuk mengonfirmasi ulang jumlah."
        },
        {
          id: "c40-b",
          type: "type-answer",
          instruction: "Tulis pertanyaanmu dalam bahasa Jepang memakai kana.",
          scenario: "Kamu tidak jelas jam selesai tugas. Kamu bertanya ulang kepada senior.",
          prompt: "Tanyakan dengan sopan: 'Maaf, jam berapa? Tolong ulangi sekali lagi.'",
          accepted: [
            "すみません、なんじですか。もういちどおねがいします。",
            "すみません、なんじですか。もういちど おねがいします。",
            "すみません、なんじですか。"
          ],
          answer: "すみません、なんじですか。もういちどおねがいします。",
          answerRomaji: "Sumimasen, nanji desu ka. Mou ichido onegaishimasu.",
          explain: "もういちどおねがいします berarti 'tolong ulangi sekali lagi'. Konfirmasi ulang mencegah kesalahan kerja."
        }
      ]
    },
    "41": {
      candoNo: "41",
      lesson: 10,
      items: [
        {
          id: "c41-a",
          type: "reading-choice",
          instruction: "Baca memo tulisan tangan berikut, lalu pilih jawaban yang benar.",
          materialTitle: "でんごんメモ",
          materialLines: [
            { jp: "ラカさん、今日中[きょうじゅう]におねがいします。", romaji: "Raka-san, kyoujuu ni onegaishimasu.", id: "Raka, tolong selesaikan hari ini juga." },
            { jp: "しりょうは会議室[かいぎしつ]のつくえに置[お]いてください。", romaji: "Shiryou wa kaigishitsu no tsukue ni oite kudasai.", id: "Taruh dokumen di meja ruang rapat." },
            { jp: "おわったら、ごみを捨[す]ててください。", romaji: "Owattara, gomi o sutete kudasai.", id: "Kalau sudah selesai, buang sampahnya." }
          ],
          question: "Apa yang harus dilakukan dengan dokumen?",
          options: [
            "Diletakkan di meja ruang rapat",
            "Dibuang ke tempat sampah",
            "Dibawa pulang ke rumah",
            "Disimpan di dalam loker"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "おいてください berarti 'tolong letakkan/taruh'. Yang dibuang adalah sampah (ごみ), bukan dokumen."
        },
        {
          id: "c41-b",
          type: "reading-choice",
          instruction: "Baca memo telepon berikut, lalu pilih jawaban yang benar.",
          materialTitle: "でんわメモ",
          materialLines: [
            { jp: "15:20　ヤマダさんから電話[でんわ]", romaji: "15:20 Yamada-san kara denwa", id: "Telepon dari Pak Yamada jam 15.20" },
            { jp: "あとで、こちらから電話[でんわ]してください。", romaji: "Ato de, kochira kara denwa shite kudasai.", id: "Nanti, tolong telepon balik dari pihak kita." },
            { jp: "かいぎは16:00からです。", romaji: "Kaigi wa 16:00 kara desu.", id: "Rapat mulai jam 16.00." }
          ],
          question: "Apa yang harus kamu lakukan setelah membaca memo?",
          options: [
            "Menelepon balik Pak Yamada",
            "Mengirim email ke Pak Yamada",
            "Pergi ke rumah Pak Yamada",
            "Membatalkan rapat jam 16.00"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "こちらからでんわしてください berarti 'tolong telepon balik dari pihak kita'. Jadi kamu perlu menelepon Pak Yamada."
        }
      ]
    },
    "42": {
      candoNo: "42",
      lesson: 10,
      items: [
        {
          id: "c42-a",
          type: "type-answer",
          instruction: "Tulis permintaanmu dalam bahasa Jepang memakai kana.",
          scenario: "Kamu butuh stapler milik rekan kerja.",
          prompt: "Minta pinjam stapler dengan sopan.",
          accepted: [
            "すみません、ほちきすをかしてください。",
            "すみません、ほちきす、かしてください。",
            "すみません、ほちきすをかりてもいいですか。"
          ],
          answer: "すみません、ほちきすをかしてください。",
          answerRomaji: "Sumimasen, hochikisu o kashite kudasai.",
          explain: "かしてください berarti 'tolong pinjamkan'. かりてもいいですか berarti 'boleh saya pinjam?'. Jangan memakai かりてください."
        },
        {
          id: "c42-b",
          type: "audio-choice",
          instruction: "Dengarkan percakapan berikut. Pilih barang yang dipinjam.",
          scenario: "Kamu meminjam sesuatu kepada rekan kerja di meja sebelah.",
          audio: "すみません、じゅうでんき、かりてもいいですか。はい、どうぞ。ありがとうございます。",
          options: ["じゅうでんき", "ほちきす", "のり", "でんたく"],
          optionRomajis: ["Juudenki", "Hochikisu", "Nori", "Dentaku"],
          answer: 0,
          explain: "じゅうでんき berarti pengisi daya atau charger. かりてもいいですか adalah permintaan izin meminjam."
        }
      ]
    },
    "43": {
      candoNo: "43",
      lesson: 10,
      items: [
        {
          id: "c43-a",
          type: "reading-choice",
          instruction: "Baca daftar periksa berikut, lalu pilih jawaban yang benar.",
          materialTitle: "もちものチェックリスト",
          materialLines: [
            { jp: "☑ 名札[なふだ]", romaji: "Nafuda", id: "Kartu nama dada" },
            { jp: "☑ 作業服[さぎょうふく]", romaji: "Sagyoufuku", id: "Seragam kerja" },
            { jp: "☐ 安全靴[あんぜんぐつ]", romaji: "Anzengutsu", id: "Sepatu keselamatan" },
            { jp: "☑ 手袋[てぶくろ]", romaji: "Tebukuro", id: "Sarung tangan" }
          ],
          question: "Barang apa yang belum dicentang?",
          options: ["あんぜんぐつ", "なふだ", "さぎょうふく", "てぶくろ"],
          optionRomajis: ["Anzengutsu", "Nafuda", "Sagyoufuku", "Tebukuro"],
          answer: 0,
          explain: "Tanda ☐ berarti belum dicentang. あんぜんぐつ adalah sepatu keselamatan kerja."
        },
        {
          id: "c43-b",
          type: "type-answer",
          instruction: "Tulis pertanyaanmu dalam bahasa Jepang memakai kana.",
          scenario: "Kamu sudah menyiapkan perlengkapan dan ingin memastikan hasilnya kepada senior.",
          prompt: "Tanyakan: 'Permisi, apakah ini sudah benar?'",
          accepted: [
            "すみません、これであっていますか。",
            "これであっていますか。",
            "すみません、これで あっていますか。"
          ],
          answer: "すみません、これであっていますか。",
          answerRomaji: "Sumimasen, kore de atte imasu ka.",
          explain: "これであっていますか dipakai untuk memastikan pekerjaan sudah benar sebelum dilaporkan ke senior."
        }
      ]
    },

    /* ================= BAB 11 ================= */
    "44": {
      candoNo: "44",
      lesson: 11,
      items: [
        {
          id: "c44-a",
          type: "type-answer",
          instruction: "Tulis pertanyaanmu dalam bahasa Jepang memakai kana.",
          scenario: "Kamu berbincang dengan rekan kerja baru.",
          prompt: "Tanyakan hobinya: 'Hobi Anda apa?'",
          accepted: [
            "しゅみはなんですか。",
            "しゅみは なんですか。",
            "しゅみはなんですか"
          ],
          answer: "しゅみはなんですか。",
          answerRomaji: "Shumi wa nan desu ka.",
          explain: "Sebelum ですか dipakai なん, bukan なに. Jadi bentuk yang benar adalah しゅみはなんですか."
        },
        {
          id: "c44-b",
          type: "audio-choice",
          instruction: "Dengarkan percakapan berikut. Pilih hobi orang tersebut.",
          scenario: "Dua rekan kerja berbincang tentang hobi saat istirahat.",
          audio: "しゅみはなんですか。しゃしんをとることです。",
          options: ["しゃしん", "りょうり", "どくしょ", "おんがく"],
          optionRomajis: ["Shashin", "Ryouri", "Dokusho", "Ongaku"],
          answer: 0,
          explain: "しゃしんをとることです berarti hobinya memotret atau fotografi."
        }
      ]
    },
    "45": {
      candoNo: "45",
      lesson: 11,
      items: [
        {
          id: "c45-a",
          type: "type-answer",
          instruction: "Tulis jawabanmu dalam bahasa Jepang memakai kana.",
          scenario: "Teman bertanya tentang olahraga kesukaanmu.",
          prompt: "Jawab: 'Saya suka bulu tangkis.'",
          accepted: [
            "ばどみんとんがすきです。",
            "スポーツはばどみんとんがすきです。",
            "ばどみんとんが すきです。"
          ],
          answer: "ばどみんとんがすきです。",
          answerRomaji: "Badominton ga suki desu.",
          explain: "Pola (benda) がすきです menyatakan kesukaan. スポーツは boleh ditambahkan di depan sebagai topik."
        },
        {
          id: "c45-b",
          type: "audio-choice",
          instruction: "Dengarkan percakapan tentang anime. Pilih genre yang disukai.",
          scenario: "Kamu dan teman membicarakan anime favorit.",
          audio: "どんなアニメがすきですか。あくしょんアニメがすきです。",
          options: ["あくしょん", "ほらー", "らぶこめ", "みすてりー"],
          optionRomajis: ["Akushon", "Horaa", "Rabukome", "Misuterii"],
          answer: 0,
          explain: "どんな〜がすきですか menanyakan jenis atau genre. あくしょん berarti aksi."
        }
      ]
    },
    "46": {
      candoNo: "46",
      lesson: 11,
      items: [
        {
          id: "c46-a",
          type: "type-answer",
          instruction: "Tulis ceritamu dalam bahasa Jepang memakai kana.",
          scenario: "Rekan kerja bertanya kegiatanmu di hari libur.",
          prompt: "Ceritakan: 'Di hari libur saya biasanya menonton film di rumah. Kadang saya memasak bersama teman.'",
          accepted: [
            "やすみのひはたいていうちでえいがをみます。ときどきともだちとりょうりをします。",
            "やすみのひは たいてい うちで えいがを みます。ときどき ともだちと りょうりを します。",
            "やすみのひはたいていうちでえいがをみます。ときどき、ともだちとりょうりをします。"
          ],
          answer: "やすみのひはたいていうちでえいがをみます。ときどきともだちとりょうりをします。",
          answerRomaji: "Yasumi no hi wa taitei uchi de eiga o mimasu. Tokidoki tomodachi to ryouri o shimasu.",
          explain: "たいてい berarti biasanya, ときどき berarti kadang-kadang. Tempat aktivitas memakai で (うちで)."
        },
        {
          id: "c46-b",
          type: "audio-choice",
          instruction: "Dengarkan cerita berikut. Pilih kegiatan yang biasanya dilakukan.",
          scenario: "Temanmu menceritakan kebiasaannya pada hari libur.",
          audio: "やすみのひはたいていこうえんでてにすをします。ときどきともだちとりょうりをします。",
          options: [
            "Bermain tenis di taman",
            "Memasak di rumah setiap hari",
            "Menonton film di kafe",
            "Berbelanja di stasiun"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "たいてい berarti biasanya, jadi kegiatan utamanya bermain tenis di taman. Memasak hanya ときどき."
        }
      ]
    },
    "47": {
      candoNo: "47",
      lesson: 11,
      items: [
        {
          id: "c47-a",
          type: "reading-choice",
          instruction: "Baca profil media sosial berikut, lalu pilih jawaban yang benar.",
          materialTitle: "プロフィール（ラカ）",
          materialLines: [
            { jp: "なまえ：ラカ", romaji: "Namae: Raka", id: "Nama: Raka" },
            { jp: "しゅみ：しゃしん・りょうり・アニメ", romaji: "Shumi: shashin, ryouri, anime", id: "Hobi: fotografi, memasak, anime" },
            { jp: "すきなスポーツ：バドミントン", romaji: "Suki na supootsu: badominton", id: "Olahraga favorit: bulu tangkis" },
            { jp: "やすみのひはカフェでにほんごをべんきょうします。", romaji: "Yasumi no hi wa kafe de Nihongo o benkyou shimasu.", id: "Hari libur belajar bahasa Jepang di kafe" }
          ],
          question: "Kegiatan apa yang TIDAK termasuk hobi Raka?",
          options: ["てにす", "しゃしん", "りょうり", "アニメ"],
          optionRomajis: ["Tenis", "Shashin", "Ryouri", "Anime"],
          answer: 0,
          explain: "Hobi yang tertulis adalah しゃしん, りょうり, dan アニメ. てにす tidak ada; olahraga favoritnya バドミントン."
        },
        {
          id: "c47-b",
          type: "audio-choice",
          instruction: "Dengarkan isi unggahan profil berikut. Pilih hobinya.",
          scenario: "Kamu mendengarkan teman membacakan profil media sosialnya.",
          audio: "わたしのしゅみはおんがくをきくことです。まいしゅうどようびにコンサートにいきます。",
          options: ["おんがく", "しゃしん", "どくしょ", "りょうり"],
          optionRomajis: ["Ongaku", "Shashin", "Dokusho", "Ryouri"],
          answer: 0,
          explain: "おんがくをきくことです berarti hobinya mendengarkan musik. まいしゅうどようびに berarti setiap hari Sabtu."
        }
      ]
    },

    /* ================= BAB 12 ================= */
    "48": {
      candoNo: "48",
      lesson: 12,
      items: [
        {
          id: "c48-a",
          type: "reading-choice",
          instruction: "Baca poster acara berikut, lalu pilih jawaban yang benar.",
          materialTitle: "ちいきのなつまつり（ポスター）",
          materialLines: [
            { jp: "日時[にちじ]：8がつ9にち（どようび）16:00〜20:00", romaji: "Nichiji: 8-gatsu 9-nichi (doyoubi) 16:00-20:00", id: "Sabtu, 9 Agustus, pukul 16.00–20.00" },
            { jp: "場所[ばしょ]：ちゅうおうこうえん", romaji: "Basho: Chuuou kouen", id: "Tempat: Taman Pusat" },
            { jp: "参加費[さんかひ]：無料[むりょう]", romaji: "Sankahi: muryou", id: "Biaya partisipasi: gratis" },
            { jp: "雨天中止[うてんちゅうし]", romaji: "Uten chuushi", id: "Dibatalkan apabila hujan" }
          ],
          question: "Kapan festival dimulai?",
          options: ["16:00", "18:00", "20:00", "8:00"],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "にちじ menunjukkan tanggal dan jam. Acara mulai pukul 16.00 dan selesai pukul 20.00."
        },
        {
          id: "c48-b",
          type: "type-answer",
          instruction: "Tulis pengumumanmu dalam bahasa Jepang memakai kana.",
          scenario: "Kamu mengabarkan poster festival kepada teman.",
          prompt: "Kabarkan: 'Hari Sabtu ada festival musim panas di Taman Pusat.'",
          accepted: [
            "どようびにちゅうおうこうえんでなつまつりがあります。",
            "どようび、ちゅうおうこうえんでなつまつりがあります。",
            "どようびに ちゅうおうこうえんで なつまつりが あります。"
          ],
          answer: "どようびにちゅうおうこうえんでなつまつりがあります。",
          answerRomaji: "Doyoubi ni Chuuou kouen de natsumatsuri ga arimasu.",
          explain: "Acara memakai pola (waktu) に (tempat) で (acara) が あります. Tempat berlangsungnya acara memakai で."
        }
      ]
    },
    "49": {
      candoNo: "49",
      lesson: 12,
      items: [
        {
          id: "c49-a",
          type: "type-answer",
          instruction: "Tulis pertanyaanmu dalam bahasa Jepang memakai kana.",
          scenario: "Kamu ingin tahu apakah temanmu ikut festival hari Sabtu.",
          prompt: "Tanyakan: 'Apakah kamu ikut festival hari Sabtu?'",
          accepted: [
            "どようびのまつりにいきますか。",
            "どようびのなつまつりにいきますか。",
            "どようびの まつりに いきますか。"
          ],
          answer: "どようびのまつりにいきますか。",
          answerRomaji: "Doyoubi no matsuri ni ikimasu ka.",
          explain: "Pola (acara) にいきますか menanyakan apakah seseorang pergi ke acara. Partikel の menghubungkan どようび dan まつり."
        },
        {
          id: "c49-b",
          type: "audio-choice",
          instruction: "Dengarkan percakapan berikut. Pilih pernyataan yang benar tentang teman itu.",
          scenario: "Kamu menanyakan rencana teman untuk festival hari Sabtu.",
          audio: "どようびのまつりにいきますか。はい、いきます。ともだちもいきます。",
          options: [
            "Dia ikut festival dan temannya juga ikut",
            "Dia tidak ikut festival",
            "Dia ikut festival sendirian",
            "Temannya ikut, tetapi dia tidak ikut"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "はい、いきます berarti dia ikut. ともだちもいきます berarti temannya juga ikut."
        }
      ]
    },
    "50": {
      candoNo: "50",
      lesson: 12,
      items: [
        {
          id: "c50-a",
          type: "type-answer",
          instruction: "Tulis ajakanmu dalam bahasa Jepang memakai kana.",
          scenario: "Kamu mengajak rekan kerja makan bersama.",
          prompt: "Ajak: 'Mau pergi makan yakiniku bersama?'",
          accepted: [
            "いっしょにやきにくをたべにいきませんか。",
            "やきにくをたべにいきませんか。",
            "みんなでやきにくをたべにいきませんか。"
          ],
          answer: "いっしょにやきにくをたべにいきませんか。",
          answerRomaji: "Issho ni yakiniku o tabe ni ikimasen ka.",
          explain: "Pola kata kerja (tanpa ます) + にいきませんか dipakai untuk mengajak. たべにいきませんか berarti 'mau pergi makan?'."
        },
        {
          id: "c50-b",
          type: "audio-choice",
          instruction: "Dengarkan ajakan berikut. Pilih kegiatan yang diajakkan.",
          scenario: "Rekan kerja mengajakmu melakukan sesuatu setelah kerja.",
          audio: "こんど、みんなでやきにくをたべにいきませんか。いいですね。いきましょう。",
          options: [
            "Makan yakiniku bersama",
            "Menonton film bersama",
            "Belanja di mal",
            "Memasak di kantor"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "やきにくをたべにいきませんか adalah ajakan pergi makan yakiniku. いきましょう berarti 'ayo pergi'."
        }
      ]
    },
    "51": {
      candoNo: "51",
      lesson: 12,
      items: [
        {
          id: "c51-a",
          type: "reading-choice",
          instruction: "Baca percakapan chat berikut, lalu pilih balasan yang paling tepat.",
          materialTitle: "グループチャットのさそい",
          materialLines: [
            { jp: "ミキ：どようび、いっしょにえいがにいきませんか？", romaji: "Miki: Doyoubi, issho ni eiga ni ikimasen ka?", id: "Miki: Sabtu, mau pergi nonton film bareng?" },
            { jp: "ラカ：いいですね！なんじにあいますか？", romaji: "Raka: Ii desu ne! Nanji ni aimasu ka?", id: "Raka: Bagus! Ketemuan jam berapa?" },
            { jp: "ミキ：ごご2じにえきでどうですか？", romaji: "Miki: Gogo niji ni eki de dou desu ka?", id: "Miki: Jam 2 siang di stasiun, bagaimana?" }
          ],
          question: "Balasan mana yang paling tepat untuk menyetujui ajakan Miki?",
          options: [
            "はい、いきます。ごご2じにえきであいましょう。",
            "いいえ、いきません。ありがとう。",
            "ごめん、そのひはちょっと。",
            "なんじですか。わかりません。"
          ],
          optionRomajis: [
            "Hai, ikimasu. Gogo niji ni eki de aimashou.",
            "Iie, ikimasen. Arigatou.",
            "Gomen, sono hi wa chotto.",
            "Nanji desu ka. Wakarimasen."
          ],
          answer: 0,
          explain: "Persetujuan yang jelas menyebut ikut serta mengulang waktu dan tempat. Opsi lain menolak atau tidak menjawab ajakan."
        },
        {
          id: "c51-b",
          type: "type-answer",
          instruction: "Tulis balasan chat-mu dalam bahasa Jepang memakai kana.",
          scenario: "Teman mengajakmu ke festival hari Sabtu, tetapi hari itu kamu ada urusan.",
          prompt: "Tolak dengan halus, lalu ajak lain kali.",
          accepted: [
            "ごめんなさい、どようびはちょっとようじがあります。またこんどいきましょう。",
            "ごめん、そのひはちょっとようじがあって。またこんどいこう。",
            "ごめんなさい、どようびはちょっと。またこんどいきましょう。"
          ],
          answer: "ごめんなさい、どようびはちょっとようじがあります。またこんどいきましょう。",
          answerRomaji: "Gomen nasai, doyoubi wa chotto youji ga arimasu. Mata kondo ikimashou.",
          explain: "Rumus menolak halus: minta maaf + alasan ringan (ちょっとようじがあります) + ajakan lain kali (またこんどいきましょう)."
        }
      ]
    }
  };

  const target = (window.MNN_IRODORI_A1_CANDO_TESTS = window.MNN_IRODORI_A1_CANDO_TESTS || {});
  Object.keys(tests).forEach((key) => {
    target[key] = tests[key];
  });
})();
