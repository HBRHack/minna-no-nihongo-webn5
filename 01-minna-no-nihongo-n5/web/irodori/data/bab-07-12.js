/* Irodori A1 (にゅうもん) — Gelombang 2: Topik 4–6 · Bab 7–12 · Can-do 26–51
 * Adaptasi orisinal berbahasa Indonesia untuk situasi hidup & kerja di Jepang.
 * Mode percakapan Kana murni: 100% Hiragana & Katakana (0 Kanji), audio kana murni, romaji & arti lengkap.
 * Pengecualian Kanji ber-furigana hanya berlaku untuk kartu papan, tombol, memo, jadwal, dan poster nyata bertanda keepKanji: true.
 */
(function (root) {
  "use strict";

  const L = (root.MNN_IRODORI_A1_LESSONS = root.MNN_IRODORI_A1_LESSONS || {});

  /* =========================================================================
   * BAB 7 — ここは だいどころです (Can-do 26–30)
   * ========================================================================= */
  L[7] = {
    dialogs: [
      {
        title: "Dialog 1 · Denah Rumah & Ruangan Utama",
        context: "Raka baru pindah ke hunian staf dan senior menjelaskan fungsi tiap ruangan.",
        lines: [
          {
            speaker: "Senior",
            jp: "ここはげんかんです。くつをぬいでください。",
            romaji: "Koko wa genkan desu. Kutsu o nuide kudasai.",
            id: "Ini pintu masuk. Tolong lepas sepatu di sini, ya.",
            audio: "ここはげんかんです。くつをぬいでください。"
          },
          {
            speaker: "Raka",
            jp: "はい、わかりました。あちらはなんですか？",
            romaji: "Hai, wakarimashita. Achira wa nan desu ka?",
            id: "Baik, mengerti. Yang di sebelah sana ruangan apa?",
            audio: "はい、わかりました。あちらはなんですか？"
          },
          {
            speaker: "Senior",
            jp: "ここはだいどころです。そのおくがリビングで、みぎにおふろとトイレがあります。",
            romaji: "Koko wa daidokoro desu. Sono oku ga ribingu de, migi ni ofuro to toire ga arimasu.",
            id: "Ini dapur. Di bagian dalamnya ruang tamu, lalu di kanan ada kamar mandi dan toilet.",
            audio: "ここはだいどころです。そのおくがりびんぐで、みぎにおふろとといれがあります。"
          },
          {
            speaker: "Raka",
            jp: "ベランダもひろくていいですね！",
            romaji: "Beranda mo hirokute ii desu ne!",
            id: "Balkonnya juga luas dan bagus, ya!",
            audio: "べらんだもひろくていいですね！"
          }
        ]
      },
      {
        title: "Dialog 2 · Mengecek Perlengkapan Rumah",
        context: "Raka memeriksa alat elektronik apa saja yang sudah tersedia di asrama barunya.",
        lines: [
          {
            speaker: "Raka",
            jp: "すみません、でんしレンジはありますか？",
            romaji: "Sumimasen, denshi renji wa arimasu ka?",
            id: "Permisi, apakah ada microwave?",
            audio: "すみません、でんしれんじはありますか？"
          },
          {
            speaker: "Staf Asrama",
            jp: "はい、ありますよ。れいぞうこのうえにあります。",
            romaji: "Hai, arimasu yo. Reizouko no ue ni arimasu.",
            id: "Ya, ada. Letaknya di atas kulkas.",
            audio: "はい、ありますよ。れいぞうこのうえにあります。"
          },
          {
            speaker: "Raka",
            jp: "よかったです！せんたくきもありますか？",
            romaji: "Yokatta desu! Sentakuki mo arimasu ka?",
            id: "Syukurlah! Apakah mesin cuci juga ada?",
            audio: "よかったです！せんたくきもありますか？"
          },
          {
            speaker: "Staf Asrama",
            jp: "はい、ベランダにあります。エアコンとワイファイももうつかえます。",
            romaji: "Hai, beranda ni arimasu. Eakon to waifai mo mou tsukaemasu.",
            id: "Ya, ada di balkon. AC dan Wi-Fi juga sudah bisa dipakai.",
            audio: "はい、べらんだにあります。えあこんとわいふぁいももうつかえます。"
          }
        ]
      },
      {
        title: "Dialog 3 · Mendeskripsikan Kamar & Jenis Hunian",
        context: "Saat istirahat kerja, rekan Raka menanyakan suasana tempat tinggal barunya.",
        lines: [
          {
            speaker: "Yuki",
            jp: "ラカさん、あたらしいいえはどうですか？",
            romaji: "Raka-san, atarashii ie wa dou desu ka?",
            id: "Raka, bagaimana rumah barumu?",
            audio: "らかさん、あたらしいいえはどうですか？"
          },
          {
            speaker: "Raka",
            jp: "へやはちょっとせまいですが、あかるくてしずかです。",
            romaji: "Heya wa chotto semai desu ga, akarukute shizuka desu.",
            id: "Kamarnya agak sempit, tetapi terang dan tenang.",
            audio: "へやはちょっとせまいですが、あかるくてしずかです。"
          },
          {
            speaker: "Yuki",
            jp: "アパートですか？マンションですか？",
            romaji: "Apaato desu ka? Manshon desu ka?",
            id: "Itu apartemen kayu (apaato) atau gedung beton (manshon)?",
            audio: "あぱーとですか？まんしょんですか？"
          },
          {
            speaker: "Raka",
            jp: "2かいだてのアパートです。えきからちかくてべんりですよ。",
            romaji: "Nikaidate no apaato desu. Eki kara chikakute benri desu yo.",
            id: "Apartemen 2 lantai. Dekat dari stasiun jadi praktis, lho.",
            audio: "にかいだてのあぱーとです。えきからちかくてべんりですよ。"
          }
        ]
      }
    ],
    phrases: [
      { jp: "ここはだいどころです", romaji: "Koko wa daidokoro desu", id: "Ini adalah dapur", audio: "ここはだいどころです" },
      { jp: "でんしレンジはありますか？", romaji: "Denshi renji wa arimasu ka?", id: "Apakah ada microwave?", audio: "でんしれんじはありますか？" },
      { jp: "へやはちょっとせまいです", romaji: "Heya wa chotto semai desu", id: "Kamarnya agak sempit", audio: "へやはちょっとせまいです" },
      { jp: "あかるくてしずかです", romaji: "Akarukute shizuka desu", id: "Terang dan tenang", audio: "あかるくてしずかです" },
      { jp: "えきからちかくてべんりです", romaji: "Eki kara chikakute benri desu", id: "Dekat dari stasiun dan praktis", audio: "えきからちかくてべんりです" },
      { jp: "エアコンがありますか？", romaji: "Eakon ga arimasu ka?", id: "Apakah ada AC?", audio: "えあこんがありますか？" },
      { jp: "せんたくきはベランダにあります", romaji: "Sentakuki wa beranda ni arimasu", id: "Mesin cucinya ada di balkon", audio: "せんたくきはべらんだにあります" },
      { jp: "わたしはアパートにすんでいます", romaji: "Watashi wa apaato ni sunde imasu", id: "Saya tinggal di apartemen (apaato)", audio: "わたしはあぱーとにすんでいます" }
    ],
    grammarNotes: [
      {
        title: "Menunjukkan Ruangan & Keberadaan Perlengkapan",
        formula: "ここは (Ruangan) です ／ (Benda) は ありますか？ → はい、あります",
        explain: "Gunakan ここは untuk memperkenalkan ruangan tempat kamu berdiri. Untuk menanyakan apakah suatu alat tersedia di rumah atau asrama, gunakan (Benda) は ありますか？.",
        examples: [
          { jp: "ここはわたしのへやです。", romaji: "Koko wa watashi no heya desu.", id: "Ini kamar saya.", audio: "ここはわたしのへやです。" },
          { jp: "れいぞうこはありますか？ — はい、あります。", romaji: "Reizouko wa arimasu ka? — Hai, arimasu.", id: "Apakah ada kulkas? — Ya, ada.", audio: "れいぞうこはありますか？はい、あります。" }
        ]
      },
      {
        title: "Mendeskripsikan Kamar dengan Sopan: ちょっと〜",
        formula: "ちょっと + (Kata Sifat negatif ringan)",
        explain: "Sama seperti saat menolak makanan, menambahkan ちょっと sebelum せまい (sempit), ふるい (lama), atau とおい (jauh) membuat penilaianmu terdengar sopan dan tidak kasar.",
        examples: [
          { jp: "キッチンはちょっとせまいです。", romaji: "Kitchin wa chotto semai desu.", id: "Dapurnya agak sempit.", audio: "きっちんはちょっとせまいです。" },
          { jp: "えきからちょっととおいです。", romaji: "Eki kara chotto tooi desu.", id: "Agak jauh dari stasiun.", audio: "えきからちょっととおいです。" }
        ]
      },
      {
        title: "Menggabungkan Dua Kesan Ruangan",
        formula: "Kata Sifat い → 〜くて ／ Kata Sifat な → 〜で",
        explain: "Untuk menyebutkan dua sifat sekaligus pada satu kamar (misalnya luas dan terang), ubah akhiran い menjadi くて, sedangkan kata sifat な (seperti しずか・べんり・きれい) ditambah で.",
        examples: [
          { jp: "このへやはひろくてあかるいです。", romaji: "Kono heya wa hirokute akarui desu.", id: "Kamar ini luas dan terang.", audio: "このへやはひろくてあかるいです。" },
          { jp: "まわりはしずかできれいです。", romaji: "Mawari wa shizuka de kirei desu.", id: "Lingkungannya tenang dan bersih.", audio: "まわりはしずかできれいです。" }
        ]
      }
    ],
    realWorldCards: [
      {
        title: "Tombol Mesin Cuci & Remote AC",
        kind: "Panel Alat Rumah",
        layout: "signs",
        keepKanji: true,
        note: "Tombol mesin cuci dan remote AC di Jepang hampir selalu ditulis dalam Kanji singkat tanpa bahasa Inggris. Hafalkan pasangan fungsi utamanya!",
        lines: [
          { tag: "AC & Cuci", badge: "ON", jp: "運転[うんてん]", romaji: "Unten", id: "Nyalakan / mulai jalankan alat", audio: "うんてん" },
          { tag: "AC & Cuci", badge: "OFF", jp: "停止[ていし]", romaji: "Teishi", id: "Matikan / hentikan alat", audio: "ていし" },
          { tag: "Remote AC", jp: "冷房[れいぼう]", romaji: "Reibou", id: "Mode pendingin (dipakai saat musim panas)", audio: "れいぼう" },
          { tag: "Remote AC", jp: "暖房[だんぼう]", romaji: "Danbou", id: "Mode pemanas (dipakai saat musim dingin)", audio: "だんぼう" },
          { tag: "Remote AC", jp: "除湿[じょしつ]", romaji: "Joshitsu", id: "Mode pengering udara (saat lembap / hujan)", audio: "じょしつ" },
          { tag: "Remote AC", jp: "風量[ふうりょう]", romaji: "Fuuryou", id: "Atur kekuatan embusan angin", audio: "ふうりょう" },
          { tag: "Mesin Cuci", jp: "洗濯[せんたく]", romaji: "Sentaku", id: "Proses mencuci pakaian", audio: "せんたく" },
          { tag: "Mesin Cuci", jp: "脱水[だっすい]", romaji: "Dassui", id: "Proses memeras air (spin)", audio: "だっすい" }
        ]
      }
    ],
    lifeTips: [
      {
        title: "Ciri Khas Rumah Jepang",
        body: "Setiap rumah di Jepang memiliki area pintu masuk yang sedikit lebih rendah bernama げんかん tempat melepas sepatu sebelum naik ke lantai rumah. Selain itu, banyak hunian memisahkan ruang mandi (おふろ) dengan toilet (トイレ) sehingga lebih higienis."
      },
      {
        title: "Tidur di Atas ふとん (Futon)",
        body: "Di kamar bergaya Jepang (たたみ), orang biasanya tidur di atas ふとん yang digelar malam hari dan dilipat kembali ke lemari saat pagi. Jangan lupa sesekali menjemur ふとん di balkon saat hari cerah agar tidak lembap."
      },
      {
        title: "Bedanya アパート vs マンション",
        body: "Dalam bahasa Jepang, アパート umumnya berarti bangunan 2–3 lantai berstruktur kayu atau baja ringan dengan sewa lebih terjangkau. Sedangkan マンション berarti gedung apartemen beton bertingkat tinggi yang lebih kedap suara dan biasanya lebih kokoh terhadap gempa."
      },
      {
        title: "Sistem Alamat Jepang",
        body: "Berbeda dari Indonesia, alamat Jepang ditulis dari wilayah paling besar ke paling kecil: kode pos (〒) → prefektur (contoh: とうきょうと) → kota/distrik → nama kelurahan → nomor blok dan nomor bangunan. Jadi saat memakai peta atau mengisi formulir pengiriman, pastikan urutan angkanya tepat."
      }
    ],
    quiz: [
      {
        prompt: "Saat musim panas di Jepang, tombol mana pada remote AC yang harus ditekan untuk mendinginkan kamar?",
        audio: "れいぼう",
        options: [
          "だんぼう",
          "れいぼう",
          "だっすい",
          "ていし"
        ],
        optionRomajis: [
          "Danbou",
          "Reibou",
          "Dassui",
          "Teishi"
        ],
        answer: 1,
        explain: "れいぼう (mode dingin) dipakai saat panas, sedangkan だんぼう dipakai sebagai pemanas saat musim dingin."
      },
      {
        prompt: "Kamu ingin mengecek apakah asrama menyediakan microwave. Kalimat yang paling tepat adalah…",
        audio: "でんしれんじはありますか",
        options: [
          "でんしレンジはありますか？",
          "ここはでんしレンジです。",
          "でんしレンジはちょっとせまいです。",
          "でんしレンジにすんでいます。"
        ],
        optionRomajis: [
          "Denshi renji wa arimasu ka?",
          "Koko wa denshi renji desu.",
          "Denshi renji wa chotto semai desu.",
          "Denshi renji ni sunde imasu."
        ],
        answer: 0,
        explain: "Pola (Benda) はありますか？ digunakan untuk menanyakan ketersediaan barang atau fasilitas."
      },
      {
        prompt: "Apa perbedaan utama antara アパート dan マンション di Jepang?",
        audio: "あぱーととまんしょん",
        options: [
          "アパート khusus kantor, マンション khusus toko",
          "アパート biasanya 2–3 lantai berstruktur ringan, マンション gedung beton bertingkat",
          "マンション selalu di desa, アパート selalu di pusat kota",
          "Tidak ada perbedaan sama sekali"
        ],
        optionRomajis: [
          "Apaato khusus kantor, manshon khusus toko",
          "Apaato biasanya 2–3 lantai berstruktur ringan, manshon gedung beton bertingkat",
          "Manshon selalu di desa, apaato selalu di pusat kota",
          "Tidak ada perbedaan sama sekali"
        ],
        answer: 1,
        explain: "Dalam istilah Jepang, マンション tidak harus mewah—artinya gedung apartemen beton, sedangkan アパート umumnya bangunan lebih rendah berstruktur kayu/baja ringan."
      },
      {
        prompt: "Arti dari kalimat このへやはあかるくてしずかです adalah…",
        audio: "このへやはあかるくてしずかです",
        options: [
          "Kamar ini sempit dan berisik",
          "Kamar ini jauh dan mahal",
          "Kamar ini terang dan tenang",
          "Kamar ini tua dan dingin"
        ],
        optionRomajis: [
          "Kamar ini sempit dan berisik",
          "Kamar ini jauh dan mahal",
          "Kamar ini terang dan tenang",
          "Kamar ini tua dan dingin"
        ],
        answer: 2,
        explain: "あかるい berarti terang (menjadi あかるくて saat disambungkan) dan しずか berarti tenang."
      }
    ]
  };

  /* =========================================================================
   * BAB 8 — しょくどうに います (Can-do 31–34)
   * ========================================================================= */
  L[8] = {
    dialogs: [
      {
        title: "Dialog 1 · Tur Ruang Kantor Hari Pertama",
        context: "Senior mengajak Raka berkeliling mengenal ruangan penting di lantai tempat ia bekerja.",
        lines: [
          {
            speaker: "Senior",
            jp: "ここはうけつけです。となりはじむしょです。",
            romaji: "Koko wa uketsuke desu. Tonari wa jimusho desu.",
            id: "Ini resepsionis. Di sebelahnya adalah kantor administrasi.",
            audio: "ここはうけつけです。となりはじむしょです。"
          },
          {
            speaker: "Raka",
            jp: "かいぎしつはどこですか？",
            romaji: "Kaigishitsu wa doko desu ka?",
            id: "Ruang rapatnya di mana?",
            audio: "かいぎしつはどこですか？"
          },
          {
            speaker: "Senior",
            jp: "かいぎしつはそのおくにあります。2かいにはしょくどうときゅうけいしつがあります。",
            romaji: "Kaigishitsu wa sono oku ni arimasu. Nikai ni wa shokudou to kyuukeishitsu ga arimasu.",
            id: "Ruang rapat ada di bagian dalam sana. Di lantai 2 ada kantin dan ruang istirahat.",
            audio: "かいぎしつはそのおくにあります。にかいにはしょくどうときゅうけいしつがあります。"
          },
          {
            speaker: "Raka",
            jp: "こういしつも2かいですか？",
            romaji: "Kouishitsu mo nikai desu ka?",
            id: "Ruang ganti seragam juga di lantai 2?",
            audio: "こういしつもにかいですか？"
          },
          {
            speaker: "Senior",
            jp: "いいえ、こういしつは1かいです。",
            romaji: "Iie, kouishitsu wa ikkai desu.",
            id: "Tidak, ruang ganti ada di lantai 1.",
            audio: "いいえ、こういしつはいっかいです。"
          }
        ]
      },
      {
        title: "Dialog 2 · Menanyakan Keberadaan Rekan Kerja",
        context: "Raka mencari Pak Tanaka untuk menyerahkan dokumen presensi.",
        lines: [
          {
            speaker: "Raka",
            jp: "すみません、たなかさんはどこにいますか？",
            romaji: "Sumimasen, Tanaka-san wa doko ni imasu ka?",
            id: "Permisi, Pak Tanaka ada di mana?",
            audio: "すみません、たなかさんはどこにいますか？"
          },
          {
            speaker: "Sato",
            jp: "たなかさんですか？じむしょにはいませんね。",
            romaji: "Tanaka-san desu ka? Jimusho ni wa imasen ne.",
            id: "Pak Tanaka ya? Di ruang kantor tidak ada, ya.",
            audio: "たなかさんですか？じむしょにはいませんね。"
          },
          {
            speaker: "Sato",
            jp: "いま、1じなので、しょくどうにいますよ。",
            romaji: "Ima, ichiji na node, shokudou ni imasu yo.",
            id: "Sekarang jam 1, jadi beliau ada di kantin.",
            audio: "いま、いちじなので、しょくどうにいますよ。"
          },
          {
            speaker: "Raka",
            jp: "わかりました。いってきます。ありがとうございます！",
            romaji: "Wakarimashita. Itte kimasu. Arigatou gozaimasu!",
            id: "Mengerti. Saya ke sana sekarang. Terima kasih!",
            audio: "わかりました。いってきます。ありがとうございます！"
          }
        ]
      },
      {
        title: "Dialog 3 · Menanyakan Letak Alat Kerja",
        context: "Raka perlu memotong label kemasan dan bertanya di mana gunting serta selotip disimpan.",
        lines: [
          {
            speaker: "Raka",
            jp: "すみません、はさみはどこにありますか？",
            romaji: "Sumimasen, hasami wa doko ni arimasu ka?",
            id: "Permisi, guntingnya ada di mana?",
            audio: "すみません、はさみはどこにありますか？"
          },
          {
            speaker: "Kobayashi",
            jp: "はさみは、そこにありますよ。しろいつくえのうえです。",
            romaji: "Hasami wa, soko ni arimasu yo. Shiroi tsukue no ue desu.",
            id: "Guntingnya ada di situ. Di atas meja putih.",
            audio: "はさみは、そこにありますよ。しろいつくえのうえです。"
          },
          {
            speaker: "Raka",
            jp: "あ、ありました！テープもそこですか？",
            romaji: "A, arimashita! Teepu mo soko desu ka?",
            id: "Oh, ketemu! Selotipnya juga di situ?",
            audio: "あ、ありました！てーぷもそこですか？"
          },
          {
            speaker: "Kobayashi",
            jp: "テープはそのたなのなかにあります。",
            romaji: "Teepu wa sono tana no naka ni arimasu.",
            id: "Selotipnya ada di dalam rak itu.",
            audio: "てーぷはそのたなのなかにあります。"
          }
        ]
      }
    ],
    phrases: [
      { jp: "たなかさんはしょくどうにいます", romaji: "Tanaka-san wa shokudou ni imasu", id: "Pak Tanaka ada di kantin", audio: "たなかさんはしょくどうにいます" },
      { jp: "いま、きゅうけいしつにいます", romaji: "Ima, kyuukeishitsu ni imasu", id: "Sekarang beliau ada di ruang istirahat", audio: "いま、きゅうけいしつにいます" },
      { jp: "ここはかいぎしつです", romaji: "Koko wa kaigishitsu desu", id: "Ini adalah ruang rapat", audio: "ここはかいぎしつです" },
      { jp: "こういしつはどこですか？", romaji: "Kouishitsu wa doko desu ka?", id: "Ruang gantinya di mana?", audio: "こういしつはどこですか？" },
      { jp: "はさみは、そこにあります", romaji: "Hasami wa, soko ni arimasu", id: "Guntingnya ada di situ", audio: "はさみは、そこにあります" },
      { jp: "つくえのうえにあります", romaji: "Tsukue no ue ni arimasu", id: "Ada di atas meja", audio: "つくえのうえにあります" },
      { jp: "たなのなかにあります", romaji: "Tana no naka ni arimasu", id: "Ada di dalam rak", audio: "たなのなかにあります" },
      { jp: "ちょっとまってください、みてきます", romaji: "Chotto matte kudasai, mite kimasu", id: "Tunggu sebentar ya, saya cek dulu", audio: "ちょっとまってください、みてきます" }
    ],
    grammarNotes: [
      {
        title: "Bedanya います (Orang) vs あります (Benda)",
        formula: "(Orang/Hewan) + は (Tempat) に います ／ (Benda/Ruang) + は (Tempat) に あります",
        explain: "Jangan sampai tertukar! Gunakan います untuk manusia dan hewan karena makhluk hidup bergerak. Gunakan あります untuk benda mati, alat kerja, dan ruangan.",
        examples: [
          { jp: "さとうさんはじむしょにいます。", romaji: "Satou-san wa jimusho ni imasu.", id: "Bu Sato ada di kantor.", audio: "さとうさんはじむしょにいます。" },
          { jp: "ボールペンははこにあります。", romaji: "Boorupen wa hako ni arimasu.", id: "Pulpennya ada di kotak.", audio: "ぼーるぺんははこにあります。" }
        ]
      },
      {
        title: "Menjelaskan Posisi Benda Secara Tepat",
        formula: "(Acuan) の うえ・した・なか・となり・まえ・うしろ に あります",
        explain: "Tambahkan kata posisi setelah の untuk menunjuk lokasi alat kerja dengan lebih cepat: うえ (atas), した (bawah), なか (dalam), となり (sebelah), まえ (depan), うしろ (belakang).",
        examples: [
          { jp: "かばんはつくえのしたにあります。", romaji: "Kaban wa tsukue no shita ni arimasu.", id: "Tasnya ada di bawah meja.", audio: "かばんはつくえのしたにあります。" },
          { jp: "コピーきはかいぎしつのとなりにあります。", romaji: "Kopiiki wa kaigishitsu no tonari ni arimasu.", id: "Mesin fotokopi ada di sebelah ruang rapat.", audio: "こぴーきはかいぎしつのとなりにあります。" }
        ]
      }
    ],
    realWorldCards: [
      {
        title: "Papan Pintu Ruangan Kantor",
        kind: "Papan Nama Ruang",
        layout: "signs",
        keepKanji: true,
        note: "Papan nama di pintu kantor, pabrik, atau fasilitas kerja di Jepang memakai Kanji ringkas. Mengenalinya membuat kamu tidak salah masuk ruangan saat hari pertama.",
        lines: [
          { tag: "Rapat", jp: "会議室[かいぎしつ]", romaji: "Kaigishitsu", id: "Ruang rapat", audio: "かいぎしつ" },
          { tag: "Makan", jp: "食堂[しょくどう]", romaji: "Shokudou", id: "Kantin karyawan", audio: "しょくどう" },
          { tag: "Kerja", jp: "事務所[じむしょ]", romaji: "Jimusho", id: "Ruang kantor / administrasi", audio: "じむしょ" },
          { tag: "Loker", jp: "更衣室[こういしつ]", romaji: "Kouishitsu", id: "Ruang ganti pakaian & seragam", audio: "こういしつ" },
          { tag: "Rehat", jp: "休憩室[きゅうけいしつ]", romaji: "Kyuukeishitsu", id: "Ruang istirahat staf", audio: "きゅうけいしつ" },
          { tag: "Tamu", jp: "受付[うけつけ]", romaji: "Uketsuke", id: "Meja resepsionis / penerima tamu", audio: "うけつけ" },
          { tag: "Air & Teh", jp: "給湯室[きゅうとうしつ]", romaji: "Kyuutoushitsu", id: "Pantry / tempat air panas & teh kantor", audio: "きゅうとうしつ" }
        ]
      }
    ],
    lifeTips: [
      {
        title: "Seragam Kerja & Ruang Ganti (こういしつ)",
        body: "Di banyak tempat kerja Jepang seperti pabrik, hotel, restoran, dan fasilitas perawatan, karyawan memakai seragam (せいふく) dan berganti pakaian di こういしつ. Pastikan menyimpan barang pribadi dengan rapi di loker yang ditentukan."
      },
      {
        title: "Budaya Teh di Kantor",
        body: "Hampir setiap kantor dan ruang istirahat menyediakan dispenser air panas, teh hijau (りょくちゃ), atau teh jelai dingin (むぎちゃ) secara gratis di きゅうとうしつ. Di ruang rapat, tamu juga hampir selalu disuguhi secangkir teh."
      },
      {
        title: "Transisi Fax ke Email & Kode QR",
        body: "Meskipun beberapa kantor lama di Jepang masih menyimpan mesin fax untuk dokumen tertentu, sejak beberapa tahun terakhir mayoritas komunikasi kerja telah beralih ke email, aplikasi chat kantor, dokumen digital, dan formulir kode QR."
      },
      {
        title: "Budaya ちょうれい (Apel Pagi)",
        body: "Banyak perusahaan memulai hari dengan ちょうれい (rapat pagi singkat sekitar 5–10 menit) untuk mengecek jadwal hari itu, pesan keselamatan kerja, dan saling menyapa dengan penuh semangat sebelum mulai shift."
      }
    ],
    quiz: [
      {
        prompt: "Kamu mencari rekan kerja bernama Sato dan ingin berkata 'Bu Sato ada di ruang istirahat'. Kalimat yang benar adalah…",
        audio: "さとうさんはきゅうけいしつにいます",
        options: [
          "さとうさんはきゅうけいしつにあります。",
          "さとうさんはきゅうけいしつにいます。",
          "さとうさんはきゅうけいしつです。",
          "さとうさんはそこにあります。"
        ],
        optionRomajis: [
          "Satou-san wa kyuukeishitsu ni arimasu.",
          "Satou-san wa kyuukeishitsu ni imasu.",
          "Satou-san wa kyuukeishitsu desu.",
          "Satou-san wa soko ni arimasu."
        ],
        answer: 1,
        explain: "Untuk menyatakan keberadaan orang, wajib menggunakan います (bukan あります)."
      },
      {
        prompt: "Kamu harus berganti seragam sebelum shift dimulai. Papan ruangan mana yang harus kamu cari?",
        audio: "こういしつ",
        options: [
          "うけつけ",
          "しょくどう",
          "こういしつ",
          "かいぎしつ"
        ],
        optionRomajis: [
          "Uketsuke",
          "Shokudou",
          "Kouishitsu",
          "Kaigishitsu"
        ],
        answer: 2,
        explain: "こういしつ adalah ruang ganti seragam dan tempat loker staf."
      },
      {
        prompt: "Kalimat はさみはつくえのうえにあります berarti…",
        audio: "はさみはつくえのうえにあります",
        options: [
          "Guntingnya ada di dalam laci",
          "Guntingnya ada di bawah meja",
          "Guntingnya ada di atas meja",
          "Guntingnya ada di sebelah kursi"
        ],
        optionRomajis: [
          "Guntingnya ada di dalam laci",
          "Guntingnya ada di bawah meja",
          "Guntingnya ada di atas meja",
          "Guntingnya ada di sebelah kursi"
        ],
        answer: 2,
        explain: "つくえ (meja) + の + うえ (atas) berarti di atas meja."
      },
      {
        prompt: "Apa kegiatan yang disebut ちょうれい di tempat kerja Jepang?",
        audio: "ちょうれい",
        options: [
          "Makan siang bersama di kantin",
          "Apel atau briefing singkat pagi sebelum mulai kerja",
          "Rapat evaluasi akhir tahun",
          "Jam lembur malam hari"
        ],
        optionRomajis: [
          "Makan siang bersama di kantin",
          "Apel atau briefing singkat pagi sebelum mulai kerja",
          "Rapat evaluasi akhir tahun",
          "Jam lembur malam hari"
        ],
        answer: 1,
        explain: "ちょうれい adalah pertemuan pagi singkat untuk berbagi jadwal harian, pengingat keselamatan, dan menyamakan informasi antarstaf."
      }
    ]
  };

  /* =========================================================================
   * BAB 9 — まいにち 6じに おきます (Can-do 35–38)
   * ========================================================================= */
  L[9] = {
    dialogs: [
      {
        title: "Dialog 1 · Jam Bangun & Jam Tidur",
        context: "Rekan kerja mengobrol tentang rutinitas pagi dan malam hari kerja.",
        lines: [
          {
            speaker: "Kenji",
            jp: "ラカさんはまいにちなんじにおきますか？",
            romaji: "Raka-san wa mainichi nanji ni okimasu ka?",
            id: "Raka setiap hari bangun jam berapa?",
            audio: "らかさんはまいにちなんじにおきますか？"
          },
          {
            speaker: "Raka",
            jp: "6じにおきます。7じはんにうちをでます。",
            romaji: "Rokuji ni okimasu. Shichiji han ni uchi o demasu.",
            id: "Saya bangun jam 6. Jam setengah 8 berangkat dari rumah.",
            audio: "ろくじにおきます。しちじはんにうちをでます。"
          },
          {
            speaker: "Kenji",
            jp: "はやいですね！よるはなんじごろねますか？",
            romaji: "Hayai desu ne! Yoru wa nanji goro nemasu ka?",
            id: "Cepat juga, ya! Kalau malam tidur kira-kira jam berapa?",
            audio: "はやいですね！よるはなんじごろねますか？"
          },
          {
            speaker: "Raka",
            jp: "11じごろねます。",
            romaji: "Juuichiji goro nemasu.",
            id: "Kira-kira jam 11 tidur.",
            audio: "じゅういちじごろねます。"
          }
        ]
      },
      {
        title: "Dialog 2 · Mengecek Jadwal Kerja Harian",
        context: "Raka memastikan jam kerja dan waktu istirahat pada jadwal tim minggu ini.",
        lines: [
          {
            speaker: "Raka",
            jp: "すみません、あしたのしごとはなんじからですか？",
            romaji: "Sumimasen, ashita no shigoto wa nanji kara desu ka?",
            id: "Permisi, kerja besok mulai dari jam berapa?",
            audio: "すみません、あしたのしごとはなんじからですか？"
          },
          {
            speaker: "Senior",
            jp: "あしたは9じから17じまでです。8じ45ふんにちょうれいがあります。",
            romaji: "Ashita wa kuji kara juushichiji made desu. Hachiji yonjuugofun ni chourei ga arimasu.",
            id: "Besok dari jam 9 sampai jam 17 (5 sore). Jam 8.45 ada apel pagi.",
            audio: "あしたはくじからじゅうしちじまでです。はちじよんじゅうごふんにちょうれいがあります。"
          },
          {
            speaker: "Raka",
            jp: "ひるやすみは12じから1じまでですね。",
            romaji: "Hiruyasumi wa juuniji kara ichiji made desu ne.",
            id: "Istirahat siangnya dari jam 12 sampai jam 1, ya.",
            audio: "ひるやすみはじゅうにじからいちじまでですね。"
          },
          {
            speaker: "Senior",
            jp: "そうです。15じにも10ぷんきゅうけいがありますよ。",
            romaji: "Sou desu. Juugoji ni mo juppun kyuukei ga arimasu yo.",
            id: "Betul. Jam 15 (3 sore) juga ada istirahat 10 menit, lho.",
            audio: "そうです。じゅうごじにもじゅっぷんきゅうけいがありますよ。"
          }
        ]
      },
      {
        title: "Dialog 3 · Mengatur Hari yang Kosong",
        context: "Raka dan Yuki mengatur jadwal pertemuan akhir pekan untuk pergi ke balai kota atau berbelanja.",
        lines: [
          {
            speaker: "Yuki",
            jp: "らいしゅう、いっしょにかいものにいきませんか？いつがいいですか？",
            romaji: "Raishuu, issho ni kaimono ni ikimasen ka? Itsu ga ii desu ka?",
            id: "Minggu depan mau belanja bareng tidak? Bagusnya kapan?",
            audio: "らいしゅう、いっしょにかいものにいきませんか？いつがいいですか？"
          },
          {
            speaker: "Raka",
            jp: "どようびはしごとですが、にちようびはやすみです。",
            romaji: "Doyoubi wa shigoto desu ga, nichiyoubi wa yasumi desu.",
            id: "Hari Sabtu saya kerja, tetapi hari Minggu libur.",
            audio: "どようびはしごとですが、にちようびはやすみです。"
          },
          {
            speaker: "Raka",
            jp: "わたしはにちようびがいいです。",
            romaji: "Watashi wa nichiyoubi ga ii desu.",
            id: "Saya lebih cocok hari Minggu.",
            audio: "わたしはにちようびがいいです。"
          },
          {
            speaker: "Yuki",
            jp: "じゃ、にちようびの10じにえきであいましょう！",
            romaji: "Ja, nichiyoubi no juuji ni eki de aimashou!",
            id: "Kalau begitu, ketemu di stasiun hari Minggu jam 10, ya!",
            audio: "じゃ、にちようびのじゅうじにえきであいましょう！"
          }
        ]
      }
    ],
    phrases: [
      { jp: "まいにち6じにおきます", romaji: "Mainichi rokuji ni okimasu", id: "Setiap hari bangun jam 6", audio: "まいにちろくじにおきます" },
      { jp: "11じごろねます", romaji: "Juuichiji goro nemasu", id: "Tidur kira-kira jam 11", audio: "じゅういちじごろねます" },
      { jp: "しごとは9じから5じまでです", romaji: "Shigoto wa kuji kara goji made desu", id: "Jam kerja dari jam 9 sampai jam 5", audio: "しごとはくじからごじまでです" },
      { jp: "ひるやすみは12じからです", romaji: "Hiruyasumi wa juuniji kara desu", id: "Istirahat siang mulai jam 12", audio: "ひるやすみはじゅうにじからです" },
      { jp: "わたしはにちようびがいいです", romaji: "Watashi wa nichiyoubi ga ii desu", id: "Bagi saya, hari Minggu yang cocok", audio: "わたしはにちようびがいいです" },
      { jp: "どようびはちょっとつごうがわるいです", romaji: "Doyoubi wa chotto tsugou ga warui desu", id: "Hari Sabtu jadwal saya agak kurang pas", audio: "どようびはちょっとつごうがわるいです" },
      { jp: "げつようびからきんようびまではたらきます", romaji: "Getsuyoubi kara kinyoubi made hatarakimasu", id: "Bekerja dari hari Senin sampai Jumat", audio: "げつようびからきんようびまではたらきます" },
      { jp: "あしたのよていはなんですか？", romaji: "Ashita no yotei wa nan desu ka?", id: "Apa rencana atau jadwal besok?", audio: "あしたのよていはなんですか？" }
    ],
    grammarNotes: [
      {
        title: "Menyebut Jam Tepat vs Perkiraan: に vs ごろ",
        formula: "(Jam) + に + Kata Kerja (tepat) ／ (Jam) + ごろ + Kata Kerja (kira-kira)",
        explain: "Gunakan partikel に setelah angka waktu yang pasti (6じに, 8じ45ふんに). Jika jamnya hanya perkiraan, cukup ganti に dengan ごろ (11じごろ = kira-kira jam 11).",
        examples: [
          { jp: "7じにあさごはんをたべます。", romaji: "Shichiji ni asagohan o tabemasu.", id: "Makan sarapan jam 7.", audio: "しちじにあさごはんをたべます。" },
          { jp: "6じごろうちにかえります。", romaji: "Rokuji goro uchi ni kaerimasu.", id: "Pulang ke rumah kira-kira jam 6.", audio: "ろくじごろうちにかえります。" }
        ]
      },
      {
        title: "Rentang Waktu Kerja: 〜から 〜まで",
        formula: "(Mulai) + から + (Selesai) + まで",
        explain: "Pola serbaguna ini dipakai baik untuk jam kerja (9じから17じまで) maupun hari kerja (げつようびからきんようびまで).",
        examples: [
          { jp: "かいぎは10じから11じまでです。", romaji: "Kaigi wa juuji kara juuichiji made desu.", id: "Rapatnya dari jam 10 sampai jam 11.", audio: "かいぎはじゅうじからじゅういちじまでです。" },
          { jp: "おみせは9じから21じまでです。", romaji: "Omise wa kuji kara nijuuichiji made desu.", id: "Tokonya buka dari jam 9 sampai jam 21.", audio: "おみせはくじからにじゅういちじまでです。" }
        ]
      },
      {
        title: "Memilih Waktu yang Cocok: 〜が いいです",
        formula: "わたしは + (Hari/Jam) + が いいです",
        explain: "Untuk menjawab pertanyaan kapan kamu sempat (いつがいいですか？), cukup sebut hari atau jam yang kamu inginkan diikuti がいいです.",
        examples: [
          { jp: "わたしはかようびがいいです。", romaji: "Watashi wa kayoubi ga ii desu.", id: "Saya lebih cocok hari Selasa.", audio: "わたしはかようびがいいです。" },
          { jp: "ごご2じがいいです。", romaji: "Gogo niji ga ii desu.", id: "Jam 2 siang cocok buat saya.", audio: "ごごにじがいいです。" }
        ]
      }
    ],
    realWorldCards: [
      {
        title: "Schedule Board Kantor (予定表[よていひょう])",
        kind: "Papan Jadwal Kerja",
        layout: "form",
        keepKanji: true,
        note: "Banyak kantor dan pabrik memajang papan putih jadwal harian atau mingguan di dekat pintu masuk agar semua staf bisa langsung melihat agenda hari itu.",
        lines: [
          { tag: "Judul Papan", badge: "Harian", jp: "予定表[よていひょう]（げつようび）", romaji: "Yoteihyou (Getsuyoubi)", id: "Daftar jadwal kerja hari Senin", audio: "よていひょう、げつようび" },
          { tag: "08:45", badge: "Wajib", jp: "朝礼[ちょうれい]（10ぷん）", romaji: "Chourei (juppun)", id: "Apel pagi & pengingat kerja (10 menit)", audio: "ちょうれい、じゅっぷん" },
          { tag: "10:00", jp: "会議[かいぎ]（第[だい]2 会議室[かいぎしつ]）", romaji: "Kaigi (Dai-2 kaigishitsu)", id: "Rapat tim di ruang rapat nomor 2", audio: "かいぎ、だいに、かいぎしつ" },
          { tag: "12:00", badge: "Rehat", jp: "休憩[きゅうけい]（12:00〜13:00）", romaji: "Kyuukei", id: "Istirahat makan siang selama 1 jam", audio: "きゅうけい、じゅうにじからじゅうさんじ" },
          { tag: "16:30", jp: "そうじ・かたづけ", romaji: "Souji / katadzuke", id: "Bersih-bersih dan merapikan area kerja", audio: "そうじ、かたづけ" },
          { tag: "Sabtu–Minggu", badge: "Libur", jp: "休[やす]み", romaji: "Yasumi", id: "Hari libur kerja", audio: "やすみ" }
        ]
      }
    ],
    lifeTips: [
      {
        title: "Sistem Jam 24 Jam di Jepang",
        body: "Jadwal kereta, jam buka toko, dan papan shift kerja di Jepang hampir selalu memakai format 24 jam (13:00, 17:30, 21:00). Membiasakan diri membaca angka 13–23 sebagai jam sore dan malam akan mencegah salah baca jadwal kereta maupun shift kerja."
      },
      {
        title: "Kata Serapan Unik Jepang (わせいえいご)",
        body: "Di tempat kerja kamu akan sering mendengar kata yang terdengar seperti bahasa Inggris tetapi artinya khas Jepang: シフト (jadwal giliran kerja), コンセント (colokan listrik), ノートパソコン (laptop), dan ペットボトル (botol plastik minuman)."
      },
      {
        title: "Isi Daya HP & Fasilitas Umum",
        body: "Kafe modern, kereta cepat, dan sebagian besar ruang istirahat kerja menyediakan stopkontak atau porta isi daya. Namun di tempat umum lainnya, jangan sembarangan mencolokkan charger ke stopkontak dinding tanpa izin atau tanda khusus isi daya."
      }
    ],
    quiz: [
      {
        prompt: "Arti dari kalimat あしたのしごとは9じから17じまでです adalah…",
        audio: "あしたのしごとはくじからじゅうしちじまでです",
        options: [
          "Besok libur sepanjang hari",
          "Kerja besok dari jam 9 pagi sampai jam 5 sore",
          "Besok rapat jam 9 malam",
          "Kerja besok dimulai jam 17"
        ],
        optionRomajis: [
          "Besok libur sepanjang hari",
          "Kerja besok dari jam 9 pagi sampai jam 5 sore",
          "Besok rapat jam 9 malam",
          "Kerja besok dimulai jam 17"
        ],
        answer: 1,
        explain: "17じ dalam format 24 jam berarti jam 5 sore. Pola から〜まで menyatakan dari jam mulai hingga jam selesai."
      },
      {
        prompt: "Jika kamu ingin menyatakan 'saya tidur kira-kira jam 11 malam', partikel atau kata bantu yang tepat adalah…",
        audio: "じゅういちじごろねます",
        options: [
          "11じから",
          "11じごろ",
          "11じまで",
          "11じがいい"
        ],
        optionRomajis: [
          "Juuichiji kara",
          "Juuichiji goro",
          "Juuichiji made",
          "Juuichiji ga ii"
        ],
        answer: 1,
        explain: "ごろ dipakai setelah angka jam untuk menyatakan perkiraan waktu ('kira-kira jam …')."
      },
      {
        prompt: "Rekan kerja bertanya: いつがいいですか？ Kamu paling cocok hari Minggu. Jawaban yang tepat adalah…",
        audio: "わたしはにちようびがいいです",
        options: [
          "わたしはにちようびがいいです。",
          "わたしはにちようびにいます。",
          "にちようびからおきます。",
          "にちようびはちょっとせまいです。"
        ],
        optionRomajis: [
          "Watashi wa nichiyoubi ga ii desu.",
          "Watashi wa nichiyoubi ni imasu.",
          "Nichiyoubi kara okimasu.",
          "Nichiyoubi wa chotto semai desu."
        ],
        answer: 0,
        explain: "Pola (Hari) がいいです langsung menyampaikan pilihan waktu yang nyaman bagimu."
      },
      {
        prompt: "Di papan jadwal kantor, istilah bahasa Jepang yang berarti 'istirahat' adalah…",
        audio: "きゅうけい",
        options: [
          "ちょうれい",
          "よていひょう",
          "きゅうけい",
          "かいぎ"
        ],
        optionRomajis: [
          "Chourei",
          "Yoteihyou",
          "Kyuukei",
          "Kaigi"
        ],
        answer: 2,
        explain: "きゅうけい adalah istirahat kerja (seperti istirahat makan siang atau rehat sore)."
      }
    ]
  };

  /* =========================================================================
   * BAB 10 — ちょっと てつだって ください (Can-do 39–43 · Prioritas Kerja/SSW)
   * ========================================================================= */
  L[10] = {
    dialogs: [
      {
        title: "Dialog 1 · Menerima Instruksi Kerja Singkat",
        context: "Menjelang rapat penting, senior meminta bantuan Raka menyiapkan dan merapikan barang di ruang rapat.",
        lines: [
          {
            speaker: "Senior",
            jp: "ラカさん、ちょっとてつだってください。",
            romaji: "Raka-san, chotto tetsudatte kudasai.",
            id: "Raka, tolong bantu sebentar, ya.",
            audio: "らかさん、ちょっとてつだってください。"
          },
          {
            speaker: "Raka",
            jp: "はい！なにをしましょうか？",
            romaji: "Hai! Nani o shimashou ka?",
            id: "Siap! Apa yang harus saya lakukan?",
            audio: "はい！なにをしましょうか？"
          },
          {
            speaker: "Senior",
            jp: "このはこをかいぎしつにおいてください。あと、ふるいしりょうはかたづけて、いらないかみはすててください。",
            romaji: "Kono hako o kaigishitsu ni oite kudasai. Ato, furui shiryou wa katadzukete, iranai kami wa sutete kudasai.",
            id: "Tolong taruh kotak ini di ruang rapat. Lalu rapikan dokumen lama dan buang kertas yang tidak terpakai.",
            audio: "このはこをかいぎしつにおいてください。あと、ふるいしりょうはかたづけて、いらないかみはすててください。"
          },
          {
            speaker: "Raka",
            jp: "わかりました。すぐやります！",
            romaji: "Wakarimashita. Sugu yarimasu!",
            id: "Mengerti. Segera saya kerjakan!",
            audio: "わかりました。すぐやります！"
          }
        ]
      },
      {
        title: "Dialog 2 · Konfirmasi Ulang Jumlah & Tugas",
        context: "Senior meminta Raka menyiapkan kursi dan air minum, lalu Raka memastikan ulang jumlahnya agar tidak keliru.",
        lines: [
          {
            speaker: "Senior",
            jp: "おみずとコップを12こじゅんびしてください。",
            romaji: "Omizu to koppu o juuniko junbi shite kudasai.",
            id: "Tolong siapkan air minum dan 12 gelas.",
            audio: "おみずとこっぷをじゅうにこじゅんびしてください。"
          },
          {
            speaker: "Raka",
            jp: "すみません、いくつですか？もういちどおねがいします。",
            romaji: "Sumimasen, ikutsu desu ka? Mou ichido onegaishimasu.",
            id: "Maaf, berapa buah? Boleh diulangi sekali lagi?",
            audio: "すみません、いくつですか？もういちどおねがいします。"
          },
          {
            speaker: "Senior",
            jp: "12こです。ぜんぶで12にんきますから。",
            romaji: "Juuniko desu. Zenbu de juuninin kimasu kara.",
            id: "12 buah. Karena totalnya ada 12 orang yang datang.",
            audio: "じゅうにこです。ぜんぶでじゅうににんきますから。"
          },
          {
            speaker: "Raka",
            jp: "12こですね。かくにんします！ありがとうございます。",
            romaji: "Juuniko desu ne. Kakunin shimasu! Arigatou gozaimasu.",
            id: "12 buah, ya. Saya pastikan kembali! Terima kasih.",
            audio: "じゅうにこですね。かくにんします！ありがとうございます。"
          }
        ]
      },
      {
        title: "Dialog 3 · Meminjam Alat Kantor & Charger HP",
        context: "Baterai ponsel kerja Raka hampir habis, jadi ia meminjam charger dan alat tulis kepada rekannya.",
        lines: [
          {
            speaker: "Raka",
            jp: "すみません、スマホのじゅうでんき、ありますか？",
            romaji: "Sumimasen, sumaho no juudenki, arimasu ka?",
            id: "Permisi, apakah ada charger HP?",
            audio: "すみません、すまほのじゅうでんき、ありますか？"
          },
          {
            speaker: "Sato",
            jp: "はい、ありますよ。タイプシーですか？",
            romaji: "Hai, arimasu yo. Taipu shii desu ka?",
            id: "Ya, ada. Tipe C, bukan?",
            audio: "はい、ありますよ。たいぷしーですか？"
          },
          {
            speaker: "Raka",
            jp: "はい、タイプシーです。ちょっとかしてください。",
            romaji: "Hai, taipu shii desu. Chotto kashite kudasai.",
            id: "Ya, tipe C. Boleh pinjam sebentar?",
            audio: "はい、たいぷしーです。ちょっとかしてください。"
          },
          {
            speaker: "Sato",
            jp: "どうぞ！つかいおわったら、ここにもどしてくださいね。",
            romaji: "Douzo! Tsukaiowattara, koko ni modoshite kudasai ne.",
            id: "Silakan! Kalau sudah selesai dipakai, tolong kembalikan ke sini, ya.",
            audio: "どうぞ！つかいおわったら、ここにもどしてくださいね。"
          }
        ]
      }
    ],
    phrases: [
      { jp: "ちょっとてつだってください", romaji: "Chotto tetsudatte kudasai", id: "Tolong bantu sebentar", audio: "ちょっとてつだってください" },
      { jp: "ここにおいてください", romaji: "Koko ni oite kudasai", id: "Tolong taruh di sini", audio: "ここにおいてください" },
      { jp: "かたづけてください", romaji: "Katadzukete kudasai", id: "Tolong rapikan / bereskan", audio: "かたづけてください" },
      { jp: "ごみをすててください", romaji: "Gomi o sutete kudasai", id: "Tolong buang sampahnya", audio: "ごみをすててください" },
      { jp: "はこをかさねてください", romaji: "Hako o kasanete kudasai", id: "Tolong tumpuk kotaknya", audio: "はこをかさねてください" },
      { jp: "すみません、いくつですか？", romaji: "Sumimasen, ikutsu desu ka?", id: "Maaf, jumlahnya berapa buah?", audio: "すみません、いくつですか？" },
      { jp: "ぜんぶで12こですね。かくにんします", romaji: "Zenbu de juuniko desu ne. Kakunin shimasu", id: "Totalnya 12 buah, ya. Saya konfirmasi dulu", audio: "ぜんぶでじゅうにこですね。かくにんします" },
      { jp: "もういちどゆっくりおねがいします", romaji: "Mou ichido yukkuri onegaishimasu", id: "Tolong ulangi sekali lagi dengan lebih pelan", audio: "もういちどゆっくりおねがいします" },
      { jp: "わかりました。すぐやります", romaji: "Wakarimashita. Sugu yarimasu", id: "Baik, mengerti. Segera saya kerjakan", audio: "わかりました。すぐやります" },
      { jp: "スマホのじゅうでんき、ありますか？", romaji: "Sumaho no juudenki, arimasu ka?", id: "Apakah ada charger HP?", audio: "すまほのじゅうでんき、ありますか？" }
    ],
    grammarNotes: [
      {
        title: "Instruksi Kerja Singkat: Bentuk て + ください",
        formula: "(Kata Kerja Bentuk て) + ください",
        explain: "Pola paling sering kamu dengar dari senior dan manajer di Jepang. Hafalkan bentuk て inti untuk kerja: おいて (taruh), かたづけて (rapikan), すてて (buang), もってきて (bawakan), ふいて (lap), かいて (tulis).",
        examples: [
          { jp: "このいすをそこにおいてください。", romaji: "Kono isu o soko ni oite kudasai.", id: "Tolong taruh kursi ini di situ.", audio: "このいすをそこにおいてください。" },
          { jp: "つくえのうえをふいてください。", romaji: "Tsukue no ue o fuite kudasai.", id: "Tolong lap bagian atas meja.", audio: "つくえのうえをふいてください。" }
        ]
      },
      {
        title: "Konfirmasi Ulang Supaya Tidak Salah Tugas",
        formula: "すみません、(Jumlah/Tempat) ですね？ ／ いくつですか？",
        explain: "Setelah menerima instruksi, selalu ulangi angka dan lokasi tugas dengan akhiran ですね？ agar senior langsung mengoreksi jika ada yang kurang tepat.",
        examples: [
          { jp: "かいぎしつに10こですね？", romaji: "Kaigishitsu ni jukko desu ne?", id: "10 buah ditaruh di ruang rapat, ya?", audio: "かいぎしつにじゅっこですね？" },
          { jp: "すみません、これであっていますか？", romaji: "Sumimasen, kore de atte imasu ka?", id: "Permisi, apakah seperti ini sudah benar?", audio: "すみません、これであっていますか？" }
        ]
      },
      {
        title: "Meminjam Alat dengan Sopan",
        formula: "(Alat)、ありますか？ → ちょっとかしてください",
        explain: "Tanyakan ketersediaan alat dulu dengan ありますか？, lalu ucapkan ちょっとかしてください saat meminjam dan おかえしします saat mengembalikannya.",
        examples: [
          { jp: "はさみをかしてください。", romaji: "Hasami o kashite kudasai.", id: "Tolong pinjamkan gunting.", audio: "はさみをかしてください。" },
          { jp: "ありがとうございました。おかりしたペン、かえします。", romaji: "Arigatou gozaimashita. Okarishita pen, kaeshimasu.", id: "Terima kasih. Saya kembalikan pulpen yang tadi dipinjam.", audio: "ありがとうございました。おかりしたぺん、かえします。" }
        ]
      }
    ],
    realWorldCards: [
      {
        title: "Memo Tulisan Tangan Kerja",
        kind: "Memo Meja / Tugas",
        layout: "list",
        keepKanji: true,
        note: "Di tempat kerja Jepang, senior sering meninggalkan memo singkat di meja atau papan pesan. Perhatikan kata kerja bentuk て dan tenggat waktu!",
        lines: [
          { tag: "Pesan", badge: "Penting", jp: "ラカさん、今日中[きょうじゅう]におねがいします。", romaji: "Raka-san, kyoujuu ni onegaishimasu.", id: "Raka, tolong dikerjakan hari ini juga, ya.", audio: "らかさん、きょうじゅうにおねがいします。" },
          { tag: "Tugas 1", jp: "しりょうは 会議室[かいぎしつ] のつくえに 置[お]いて ください。", romaji: "Shiryou wa kaigishitsu no tsukue ni oite kudasai.", id: "Tolong taruh dokumen di meja ruang rapat.", audio: "しりょうはかいぎしつのつくえにおいてください。" },
          { tag: "Tugas 2", jp: "人数[にんずう] と コップのかずを 確認[かくにん] してください。", romaji: "Ninzuu to koppu no kazu o kakunin shite kudasai.", id: "Tolong cek ulang jumlah peserta dan gelas.", audio: "にんずうとこっぷのかずをかくにんしてください。" },
          { tag: "Tugas 3", jp: "おわったら はこを 片付[かたづ]けて、ごみを 捨[す]てて ください。", romaji: "Owattara hako o katadzukete, gomi o sutete kudasai.", id: "Kalau sudah selesai, rapikan kotak dan buang sampahnya.", audio: "おわったらはこをかたづけて、ごみをすててください。" }
        ]
      },
      {
        title: "Checklist Perlengkapan Kerja",
        kind: "Formulir Cek Harian",
        layout: "form",
        keepKanji: true,
        note: "Daftar periksa sebelum masuk shift agar tidak ada perlengkapan kerja atau alat keselamatan yang tertinggal.",
        lines: [
          { tag: "Cek 1", badge: "Wajib", jp: "名札[なふだ]", romaji: "Nafuda", id: "Kartu nama dada karyawan", audio: "なふだ" },
          { tag: "Cek 2", badge: "Wajib", jp: "作業服[さぎょうふく]", romaji: "Sagyoufuku", id: "Seragam kerja bersih", audio: "さぎょうふく" },
          { tag: "Cek 3", badge: "APD", jp: "安全靴[あんぜんぐつ]", romaji: "Anzengutsu", id: "Sepatu keselamatan kerja", audio: "あんぜんぐつ" },
          { tag: "Cek 4", badge: "APD", jp: "手袋[てぶくろ]", romaji: "Tebukuro", id: "Sarung tangan kerja", audio: "てぶくろ" },
          { tag: "Cek 5", badge: "Tulis", jp: "筆記用具[ひっきようぐ]・メモ", romaji: "Hikki yougu / memo", id: "Alat tulis dan buku catatan saku", audio: "ひっきようぐ、めも" },
          { tag: "Cek 6", badge: "Bersih", jp: "マスク", romaji: "Masuku", id: "Masker penutup mulut", audio: "ますく" }
        ]
      }
    ],
    lifeTips: [
      {
        title: "Budaya ほうれんそう di Tempat Kerja Jepang",
        body: "ほうれんそう adalah singkatan dari 3 kebiasaan penting: ほうこく (lapor hasil tugas), れんらく (hubungi bila ada perubahan/telat), dan そうだん (konsultasi sebelum bertindak jika ragu). Atasan jauh lebih menyukai staf yang cepat bertanya daripada menebak lalu salah."
      },
      {
        title: "Selalu Bawa Buku Memo Kecil",
        body: "Saat senior memberi instruksi cepat (apalagi menyebut angka, waktu, atau nama tempat), keluarkan buku catatan kecil dan tulis sambil mengulang ucapannya: 12こですね、かくにんしました! Kebiasaan ini membuatmu dipercaya sebagai pekerja yang teliti."
      },
      {
        title: "Etika Meminjam & Mengembalikan Barang",
        body: "Jangan pernah mengambil alat kerja dari meja rekan tanpa izin. Tanyakan dulu, dan segera kembalikan ke posisi semula begitu selesai sambil bilang ありがとうございました. Ini menjaga kerapian dan kepercayaan dalam tim."
      }
    ],
    quiz: [
      {
        prompt: "Senior berkata: このかみ、すててください。 Apa yang harus kamu lakukan?",
        audio: "このかみ、すててください",
        options: [
          "Menyimpan kertas itu di dalam laci",
          "Membuang kertas itu ke tempat sampah",
          "Membawa kertas itu ke kantin",
          "Memfotokopi kertas itu 10 lembar"
        ],
        optionRomajis: [
          "Menyimpan kertas itu di dalam laci",
          "Membuang kertas itu ke tempat sampah",
          "Membawa kertas itu ke kantin",
          "Memfotokopi kertas itu 10 lembar"
        ],
        answer: 1,
        explain: "すててください berasal dari すてます yang artinya membuang."
      },
      {
        prompt: "Kamu kurang yakin apakah kotak harus disiapkan 8 atau 12 buah. Cara terbaik untuk memastikan ulang ke senior adalah…",
        audio: "すみません、いくつですか",
        options: [
          "Diam saja lalu siapkan 10 buah",
          "すみません、いくつですか？12こですか？",
          "おさきにしつれいします。",
          "はさみをかしてください。"
        ],
        optionRomajis: [
          "Diam saja lalu siapkan 10 buah",
          "Sumimasen, ikutsu desu ka? Juuniko desu ka?",
          "Osaki ni shitsurei shimasu.",
          "Hasami o kashite kudasai."
        ],
        answer: 1,
        explain: "Bertanya ulang dengan すみません、いくつですか？ menunjukkan sikap teliti dan mencegah kesalahan kerja."
      },
      {
        prompt: "Pada checklist perlengkapan kerja, arti dari あんぜんぐつ adalah…",
        audio: "あんぜんぐつ",
        options: [
          "Alat tulis",
          "Kartu nama dada",
          "Sepatu keselamatan kerja",
          "Sarung tangan"
        ],
        optionRomajis: [
          "Alat tulis",
          "Kartu nama dada",
          "Sepatu keselamatan kerja",
          "Sarung tangan"
        ],
        answer: 2,
        explain: "あんぜんぐつ adalah sepatu pelindung atau safety shoes yang wajib dipakai di area pabrik, gudang, atau konstruksi."
      },
      {
        prompt: "Kalimat memo yang berbunyi かいぎしつにおいて、かくにんしてください meminta kamu untuk…",
        audio: "かいぎしつにおいて、かくにんしてください",
        options: [
          "Makan siang di ruang rapat",
          "Menaruh di ruang rapat lalu mengecek/mengonfirmasinya",
          "Membuang kursi dari ruang rapat",
          "Mengunci pintu kantor dan pulang"
        ],
        optionRomajis: [
          "Makan siang di ruang rapat",
          "Menaruh di ruang rapat lalu mengecek/mengonfirmasinya",
          "Membuang kursi dari ruang rapat",
          "Mengunci pintu kantor dan pulang"
        ],
        answer: 1,
        explain: "おいて artinya taruh/letakkan, dan かくにんしてください artinya tolong cek/pastikan."
      },
      {
        prompt: "Dalam budaya kerja Jepang, sikap ほうれんそう berarti…",
        audio: "ほうれんそう",
        options: [
          "Bekerja sendiri tanpa pernah bertanya",
          "Lapor hasil, hubungi jika ada masalah, dan konsultasi bila ragu",
          "Pulang lebih cepat sebelum apel pagi",
          "Makan sayur bayam setiap istirahat siang"
        ],
        optionRomajis: [
          "Bekerja sendiri tanpa pernah bertanya",
          "Lapor hasil, hubungi jika ada masalah, dan konsultasi bila ragu",
          "Pulang lebih cepat sebelum apel pagi",
          "Makan sayur bayam setiap istirahat siang"
        ],
        answer: 1,
        explain: "ほうれんそう (ほうこく・れんらく・そうだん) adalah prinsip komunikasi dasar agar tim kerja di Jepang berjalan lancar tanpa salah paham."
      }
    ]
  };

  /* =========================================================================
   * BAB 11 — しゅみは なんですか？ (Can-do 44–47)
   * ========================================================================= */
  L[11] = {
    dialogs: [
      {
        title: "Dialog 1 · Bertanya Hobi saat Istirahat",
        context: "Saat istirahat di ruang santai, rekan kerja mulai mengenal hobi masing-masing.",
        lines: [
          {
            speaker: "Miki",
            jp: "ラカさん、しゅみはなんですか？",
            romaji: "Raka-san, shumi wa nan desu ka?",
            id: "Raka, hobinya apa?",
            audio: "らかさん、しゅみはなんですか？"
          },
          {
            speaker: "Raka",
            jp: "わたしのしゅみはしゃしんをとることです。あと、りょうりもすきです。",
            romaji: "Watashi no shumi wa shashin o toru koto desu. Ato, ryouri mo suki desu.",
            id: "Hobi saya memotret. Selain itu, saya juga suka memasak.",
            audio: "わたしのしゅみはしゃしんをとることです。あと、りょうりもすきです。"
          },
          {
            speaker: "Miki",
            jp: "いいですね！どんなしゃしんをとりますか？",
            romaji: "Ii desu ne! Donna shashin o torimasu ka?",
            id: "Keren, ya! Biasanya memotret apa?",
            audio: "いいですね！どんなしゃしんをとりますか？"
          },
          {
            speaker: "Raka",
            jp: "まちのけしきやたべもののしゃしんをとります。",
            romaji: "Machi no keshiki ya tabemono no shashin o torimasu.",
            id: "Saya memotret pemandangan kota dan makanan.",
            audio: "まちのけしきやたべもののしゃしんをとります。"
          }
        ]
      },
      {
        title: "Dialog 2 · Pop Culture & Olahraga Jepang",
        context: "Kenji melihat gantungan kunci anime di tas Raka lalu mereka mengobrol soal hiburan favorit.",
        lines: [
          {
            speaker: "Kenji",
            jp: "あ、アニメがすきですか？",
            romaji: "A, anime ga suki desu ka?",
            id: "Oh, kamu suka anime?",
            audio: "あ、あにめがすきですか？"
          },
          {
            speaker: "Raka",
            jp: "はい、だいすきです！まんがもよくよみます。",
            romaji: "Hai, daisuki desu! Manga mo yoku yomimasu.",
            id: "Ya, suka banget! Saya juga sering baca manga.",
            audio: "はい、だいすきです！まんがもよくよみます。"
          },
          {
            speaker: "Kenji",
            jp: "スポーツはどうですか？",
            romaji: "Supootsu wa dou desu ka?",
            id: "Kalau olahraga bagaimana?",
            audio: "すぽーつはどうですか？"
          },
          {
            speaker: "Raka",
            jp: "サッカーとバドミントンがすきです。でも、やきゅうはあまりみません。",
            romaji: "Sakkaa to badominton ga suki desu. Demo, yakyuu wa amari mimasen.",
            id: "Saya suka sepak bola dan bulu tangkis. Tapi jarang menonton bisbol.",
            audio: "さっかーとばどみんとんがすきです。でも、やきゅうはあまりみません。"
          }
        ]
      },
      {
        title: "Dialog 3 · Aktivitas Hari Libur",
        context: "Menjelang akhir pekan, teman-teman membicarakan kebiasaan di hari libur.",
        lines: [
          {
            speaker: "Miki",
            jp: "やすみのひは、いつもなにをしますか？",
            romaji: "Yasumi no hi wa, itsumo nani o shimasu ka?",
            id: "Di hari libur, biasanya melakukan apa?",
            audio: "やすみのひは、いつもなにをしますか？"
          },
          {
            speaker: "Raka",
            jp: "カフェでにほんごをべんきょうしたり、ゲームをしたりします。",
            romaji: "Kafe de Nihongo o benkyou shitari, geemu o shitari shimasu.",
            id: "Saya belajar bahasa Jepang di kafe, bermain game, dan sebagainya.",
            audio: "かふぇでにほんごをべんきょうしたり、げーむをしたりします。"
          },
          {
            speaker: "Raka",
            jp: "ときどきかぞくとビデオでんわもします。",
            romaji: "Tokidoki kazoku to bideo denwa mo shimasu.",
            id: "Kadang-kadang juga video call dengan keluarga.",
            audio: "ときどきかぞくとびでおでんわもします。"
          },
          {
            speaker: "Miki",
            jp: "いいやすみのひですね！わたしはよくカラオケにいきます。",
            romaji: "Ii yasumi no hi desu ne! Watashi wa yoku karaoke ni ikimasu.",
            id: "Hari libur yang menyenangkan, ya! Kalau saya sering pergi karaoke.",
            audio: "いいやすみのひですね！わたしはよくからおけにいきます。"
          }
        ]
      }
    ],
    phrases: [
      { jp: "しゅみはなんですか？", romaji: "Shumi wa nan desu ka?", id: "Hobinya apa?", audio: "しゅみはなんですか？" },
      { jp: "わたしのしゅみはしゃしんをとることです", romaji: "Watashi no shumi wa shashin o toru koto desu", id: "Hobi saya memotret", audio: "わたしのしゅみはしゃしんをとることです" },
      { jp: "アニメやまんががすきです", romaji: "Anime ya manga ga suki desu", id: "Saya suka anime dan manga", audio: "あにめやまんががすきです" },
      { jp: "やすみのひはよくゲームをします", romaji: "Yasumi no hi wa yoku geemu o shimasu", id: "Di hari libur saya sering bermain game", audio: "やすみのひはよくげーむをします" },
      { jp: "ときどきカラオケにいきます", romaji: "Tokidoki karaoke ni ikimasu", id: "Kadang-kadang pergi karaoke", audio: "ときどきからおけにいきます" },
      { jp: "サッカーがすきです", romaji: "Sakkaa ga suki desu", id: "Saya suka sepak bola", audio: "さっかーがすきです" },
      { jp: "あまりテレビをみません", romaji: "Amari terebi o mimasen", id: "Saya jarang menonton TV", audio: "あまりてれびをみません" },
      { jp: "こんどおしえてください！", romaji: "Kondo oshiete kudasai!", id: "Lain kali ajari saya, ya!", audio: "こんどおしえてください！" }
    ],
    grammarNotes: [
      {
        title: "Menyatakan Hobi: (Kata Kerja Kamus) + こと",
        formula: "しゅみは + (Benda) です ／ しゅみは + (Kata Kerja Kamus) + ことです",
        explain: "Kalau hobimu berupa aktivitas (memasak, mendengar musik, membaca buku), tambahkan こと setelah kata kerja bentuk kamus agar berubah menjadi frasa kata benda.",
        examples: [
          { jp: "しゅみはおんがくをきくことです。", romaji: "Shumi wa ongaku o kiku koto desu.", id: "Hobi saya mendengarkan musik.", audio: "しゅみはおんがくをきくことです。" },
          { jp: "しゅみはりょうりをつくることです。", romaji: "Shumi wa ryouri o tsukuru koto desu.", id: "Hobi saya memasak.", audio: "しゅみはりょうりをつくることです。" }
        ]
      },
      {
        title: "Kata Keterangan Frekuensi Hari Libur",
        formula: "いつも (selalu) ＞ よく (sering) ＞ ときどき (kadang) ＞ あまり〜ません (jarang) ＞ ぜんぜん〜ません (tidak pernah)",
        explain: "Ingat bahwa あまり dan ぜんぜん wajib dipasangkan dengan kata kerja bentuk negatif (〜ません).",
        examples: [
          { jp: "よくこうえんをさんぽします。", romaji: "Yoku kouen o sanpo shimasu.", id: "Saya sering jalan-jalan di taman.", audio: "よくこうえんをさんぽします。" },
          { jp: "あまりゲームはしません。", romaji: "Amari geemu wa shimasen.", id: "Saya jarang bermain game.", audio: "あまりげーむはしません。" }
        ]
      }
    ],
    realWorldCards: [
      {
        title: "Profil SNS Hobi & Akhir Pekan",
        kind: "Profil Media Sosial",
        layout: "sns",
        note: "Contoh bio singkat dan tagar hobi ala pengguna media sosial di Jepang — tanpa Kanji agar mudah kamu tiru untuk membuat profil perkenalan.",
        lines: [
          { tag: "@raka_tokyo", badge: "Profil", jp: "インドネシアしゅっしん。とうきょうでしごとをしています。", romaji: "Indoneshia shusshin. Toukyou de shigoto o shite imasu.", id: "Asal Indonesia. Sedang bekerja di Tokyo.", audio: "いんどねしあしゅっしん。とうきょうでしごとをしています。" },
          { tag: "Hobi", badge: "Suka", jp: "しゅみ：しゃしん・りょうり・アニメ・バドミントン", romaji: "Shumi: shashin, ryouri, anime, badominton", id: "Hobi: fotografi, masak, anime, dan bulu tangkis", audio: "しゅみ、しゃしん、りょうり、あにめ、ばどみんとん" },
          { tag: "Postingan", badge: "♥ 38", jp: "やすみのひはカフェでにほんごのべんきょう！おすすめのおみせをおしえてください。", romaji: "Yasumi no hi wa kafe de Nihongo no benkyou! Osusume no omise o oshiete kudasai.", id: "Hari libur belajar bahasa Jepang di kafe! Kasih tahu rekomendasi kedai, ya.", audio: "やすみのひはかふぇでにほんごのべんきょう！おすすめのおみせをおしえてください。" },
          { tag: "Komentar", jp: "ミキ：えきのちかくのカフェ、いいですよ！こんどいきましょう。", romaji: "Miki: Eki no chikaku no kafe, ii desu yo! Kondo ikimashou.", id: "Miki: Kafe dekat stasiun bagus, lho! Lain kali ke sana bareng.", audio: "えきのちかくのかふぇ、いいですよ！こんどいきましょう。" }
        ]
      }
    ],
    lifeTips: [
      {
        title: "Manga, Anime, Game, & Karaoke",
        body: "Pop culture adalah pembuka obrolan tercepat di Jepang. Banyak orang dewasa juga membaca まんが di kereta atau menyewa ruang カラオケ bersama teman kerja setelah jam kantor untuk melepas penat."
      },
      {
        title: "Olahraga Populer di Jepang",
        body: "Bisbol (やきゅう) adalah olahraga nasional yang sangat populer di Jepang selain サッカー (sepak bola) dan すもう (gulat tradisional). Bergabung ke klub olahraga lokal juga merupakan cara seru mendapat teman Jepang baru."
      },
      {
        title: "Festival Musim Panas (なつまつり)",
        body: "Setiap musim panas, berbagai daerah mengadakan なつまつり lengkap dengan kios makanan, permainan tradisional, tarian bersama, dan pertunjukan kembang api (はなび). Banyak pengunjung mengenakan ゆかた (kimono katun santai)."
      },
      {
        title: "Seni Bela Diri Jepang (からて)",
        body: "Selain olahraga modern, Jepang terkenal dengan bela diri tradisional seperti からて (karate), じゅうどう (judo), dan けんどう (kendo) yang menekankan disiplin, penghormatan (れい), dan pengendalian diri."
      }
    ],
    quiz: [
      {
        prompt: "Cara menyatakan 'Hobi saya adalah memasak' menggunakan pola 〜ことです adalah…",
        audio: "しゅみはりょうりをつくることです",
        options: [
          "しゅみはりょうりをつくりますことです。",
          "しゅみはりょうりをつくることです。",
          "しゅみはりょうりをつくってことです。",
          "しゅみはりょうりがすみます。"
        ],
        optionRomajis: [
          "Shumi wa ryouri o tsukurimasu koto desu.",
          "Shumi wa ryouri o tsukuru koto desu.",
          "Shumi wa ryouri o tsukutte koto desu.",
          "Shumi wa ryouri ga sumimasu."
        ],
        answer: 1,
        explain: "Gunakan kata kerja bentuk kamus (つくる) sebelum こと untuk membentuk frasa 'memasak' sebagai hobi."
      },
      {
        prompt: "Jika kamu jarang menonton TV, kalimat mana yang benar secara tata bahasa?",
        audio: "あまりてれびをみません",
        options: [
          "あまりテレビをみます。",
          "あまりテレビをみません。",
          "ぜんぜんテレビをみます。",
          "ときどきテレビをみません。"
        ],
        optionRomajis: [
          "Amari terebi o mimasu.",
          "Amari terebi o mimasen.",
          "Zenzen terebi o mimasu.",
          "Tokidoki terebi o mimasen."
        ],
        answer: 1,
        explain: "あまり (jarang / tidak begitu) wajib diikuti bentuk negatif (みません)."
      },
      {
        prompt: "Apa arti dari ungkapan やすみのひはよくゲームをします?",
        audio: "やすみのひはよくげーむをします",
        options: [
          "Setiap hari saya bekerja di toko game",
          "Di hari libur saya sering bermain game",
          "Saya tidak pernah bermain game saat libur",
          "Hari libur saya besok sudah habis"
        ],
        optionRomajis: [
          "Setiap hari saya bekerja di toko game",
          "Di hari libur saya sering bermain game",
          "Saya tidak pernah bermain game saat libur",
          "Hari libur saya besok sudah habis"
        ],
        answer: 1,
        explain: "やすみのひ (hari libur) + よく (sering) + ゲームをします (bermain game)."
      },
      {
        prompt: "Istilah Jepang untuk pertunjukan kembang api saat festival musim panas adalah…",
        audio: "はなび",
        options: [
          "ゆかた",
          "はなび",
          "からて",
          "すもう"
        ],
        optionRomajis: [
          "Yukata",
          "Hanabi",
          "Karate",
          "Sumou"
        ],
        answer: 1,
        explain: "はなび adalah kembang api yang identik dengan perayaan なつまつり (festival musim panas)."
      }
    ]
  };

  /* =========================================================================
   * BAB 12 — いっしょに いきましょう (Can-do 48–51)
   * ========================================================================= */
  L[12] = {
    dialogs: [
      {
        title: "Dialog 1 · Membicarakan Acara dari Poster",
        context: "Raka dan Kenji melihat pengumuman festival musim panas di papan informasi dekat stasiun.",
        lines: [
          {
            speaker: "Raka",
            jp: "あ、らいしゅうのどようび、なつまつりがありますね。",
            romaji: "A, raishuu no doyoubi, natsumatsuri ga arimasu ne.",
            id: "Eh, hari Sabtu minggu depan ada festival musim panas, ya.",
            audio: "あ、らいしゅうのどようび、なつまつりがありますね。"
          },
          {
            speaker: "Kenji",
            jp: "ほんとうだ！どこでありますか？",
            romaji: "Hontou da! Doko de arimasu ka?",
            id: "Benar juga! Diadakan di mana?",
            audio: "ほんとうだ！どこでありますか？"
          },
          {
            speaker: "Raka",
            jp: "ちゅうおうこうえんです。さんかひはむりょうですよ。",
            romaji: "Chuuou kouen desu. Sankahi wa muryou desu yo.",
            id: "Di Taman Pusat. Biaya masuknya gratis, lho.",
            audio: "ちゅうおうこうえんです。さんかひはむりょうですよ。"
          },
          {
            speaker: "Kenji",
            jp: "いいですね！ラカさんはいきますか？",
            romaji: "Ii desu ne! Raka-san wa ikimasu ka?",
            id: "Bagus banget! Raka mau pergi?",
            audio: "いいですね！らかさんはいきますか？"
          }
        ]
      },
      {
        title: "Dialog 2 · Mengajak Pergi Bersama",
        context: "Raka mengajak Miki ikut menghadiri festival akhir pekan.",
        lines: [
          {
            speaker: "Raka",
            jp: "ミキさん、どようびのなつまつり、いっしょにいきませんか？",
            romaji: "Miki-san, doyoubi no natsumatsuri, issho ni ikimasen ka?",
            id: "Miki, mau pergi bareng ke festival musim panas hari Sabtu nanti?",
            audio: "みきさん、どようびのなつまつり、いっしょにいきませんか？"
          },
          {
            speaker: "Miki",
            jp: "わあ、いいですね！ぜひいきたいです。",
            romaji: "Waa, ii desu ne! Zehi ikitai desu.",
            id: "Wah, seru banget! Saya benar-benar mau ikut.",
            audio: "わあ、いいですね！ぜひいきたいです。"
          },
          {
            speaker: "Raka",
            jp: "じゃ、16じにえきのまえであいましょう。",
            romaji: "Ja, juurokuji ni eki no mae de aimashou.",
            id: "Kalau begitu, kita ketemu di depan stasiun jam 16 (4 sore), ya.",
            audio: "じゃ、じゅうろくじにえきのまえであいましょう。"
          },
          {
            speaker: "Miki",
            jp: "はい、たのしみです！",
            romaji: "Hai, tanoshimi desu!",
            id: "Siap, tidak sabar nih!",
            audio: "はい、たのしみです！"
          }
        ]
      },
      {
        title: "Dialog 3 · Menolak Ajakan dengan Halus",
        context: "Raka mengajak Sato juga, tetapi Sato sudah memiliki urusan lain di hari itu.",
        lines: [
          {
            speaker: "Raka",
            jp: "サトさんもいっしょにいきませんか？",
            romaji: "Sato-san mo issho ni ikimasen ka?",
            id: "Sato juga mau ikut bareng?",
            audio: "さとさんもいっしょにいきませんか？"
          },
          {
            speaker: "Sato",
            jp: "わあ、さそってくれてありがとうございます。",
            romaji: "Waa, sasotte kurete arigatou gozaimasu.",
            id: "Wah, terima kasih sudah mengajak.",
            audio: "わあ、さそってくれてありがとうございます。"
          },
          {
            speaker: "Sato",
            jp: "でも、どようびはちょっとようじがあって…。ざんねんですが、いけません。",
            romaji: "Demo, doyoubi wa chotto youji ga atte... Zannen desu ga, ikemasen.",
            id: "Tapi hari Sabtu saya ada sedikit urusan… Sayang sekali, tidak bisa ikut.",
            audio: "でも、どようびはちょっとようじがあって。ざんねんですが、いけません。"
          },
          {
            speaker: "Raka",
            jp: "そうですか。じゃあ、またこんどいっしょにいきましょう！",
            romaji: "Sou desu ka. Jaa, mata kondo issho ni ikimashou!",
            id: "Oh begitu. Kalau begitu, lain kali kita pergi bareng, ya!",
            audio: "そうですか。じゃあ、またこんどいっしょにいきましょう！"
          }
        ]
      }
    ],
    phrases: [
      { jp: "らいしゅう、なつまつりがありますね", romaji: "Raishuu, natsumatsuri ga arimasu ne", id: "Minggu depan ada festival musim panas, ya", audio: "らいしゅう、なつまつりがありますね" },
      { jp: "いっしょにいきませんか？", romaji: "Issho ni ikimasen ka?", id: "Mau pergi bersama?", audio: "いっしょにいきませんか？" },
      { jp: "いっしょにいきましょう！", romaji: "Issho ni ikimashou!", id: "Ayo pergi bersama!", audio: "いっしょにいきましょう！" },
      { jp: "いいですね！ぜひいきたいです", romaji: "Ii desu ne! Zehi ikitai desu", id: "Bagus sekali! Saya sangat ingin ikut", audio: "いいですね！ぜひいきたいです" },
      { jp: "ちょっとようじがあって…", romaji: "Chotto youji ga atte...", id: "Saya ada sedikit urusan, jadi… (alasan halus)", audio: "ちょっとようじがあって" },
      { jp: "ざんねんですが、いけません", romaji: "Zannen desu ga, ikemasen", id: "Sayang sekali, saya tidak bisa pergi", audio: "ざんねんですが、いけません" },
      { jp: "またこんどおねがいします！", romaji: "Mata kondo onegaishimasu!", id: "Lain kali ajak lagi, ya!", audio: "またこんどおねがいします！" },
      { jp: "なんじにどこであいますか？", romaji: "Nanji ni doko de aimasu ka?", id: "Ketemu jam berapa dan di mana?", audio: "なんじにどこであいますか？" }
    ],
    grammarNotes: [
      {
        title: "Mengajak: 〜ませんか？ vs 〜ましょう",
        formula: "いっしょに (Kata Kerja) ませんか？ (menawarkan) ／ 〜ましょう (mengajak langsung)",
        explain: "Gunakan 〜ませんか？ saat belum yakin lawan bicara bisa ikut (terdengar sangat sopan dan memberi ruang untuk menolak). Gunakan 〜ましょう setelah sepakat atau kepada teman akrab.",
        examples: [
          { jp: "いっしょにひるごはんをたべませんか？", romaji: "Issho ni hirugohan o tabemasen ka?", id: "Mau makan siang bareng?", audio: "いっしょにひるごはんをたべませんか？" },
          { jp: "はい、たべましょう！", romaji: "Hai, tabemashou!", id: "Ya, ayo makan bareng!", audio: "はい、たべましょう！" }
        ]
      },
      {
        title: "Menolak Ajakan dengan Tetap Ramah",
        formula: "ありがとう。でも、ちょっと〜 → ざんねんです → またこんど！",
        explain: "Rangkaian 3 langkah ini membuat penolakan terasa hangat: (1) ucapkan terima kasih sudah diajak, (2) sampaikan alasan ringan tanpa terlalu detail, (3) ajak lagi untuk kesempatan berikutnya.",
        examples: [
          { jp: "すみません、そのひはちょっとつごうがわるいです。", romaji: "Sumimasen, sono hi wa chotto tsugou ga warui desu.", id: "Maaf, hari itu jadwal saya agak kurang pas.", audio: "すみません、そのひはちょっとつごうがわるいです。" },
          { jp: "またこんどさそってください！", romaji: "Mata kondo sasotte kudasai!", id: "Lain kali ajak saya lagi, ya!", audio: "またこんどさそってください！" }
        ]
      },
      {
        title: "Mengecek Info Acara di Poster",
        formula: "いつ (kapan) ・ どこで (di mana) ・ いくら (berapa biaya)",
        explain: "Untuk lokasi berlangsungnya suatu acara, gunakan partikel で (bukan に), contoh: こうえんであります (diadakan di taman).",
        examples: [
          { jp: "イベントはどこでありますか？", romaji: "Ibento wa doko de arimasu ka?", id: "Acaranya diadakan di mana?", audio: "いべんとはどこでありますか？" },
          { jp: "ちゅうおうこうえんであります。", romaji: "Chuuou kouen de arimasu.", id: "Diadakan di Taman Pusat.", audio: "ちゅうおうこうえんであります。" }
        ]
      }
    ],
    realWorldCards: [
      {
        title: "Poster / Pengumuman Acara",
        kind: "Poster Komunitas",
        layout: "form",
        keepKanji: true,
        note: "Informasi utama di poster acara balai kota atau festival lokal hampir selalu memakai pola label yang seragam seperti berikut.",
        lines: [
          { tag: "Acara", badge: "Event", jp: "ちいきの 夏祭[なつまつ]り", romaji: "Chiiki no natsumatsuri", id: "Festival musim panas tingkat wilayah", audio: "ちいきのなつまつり" },
          { tag: "Waktu", badge: "Catat", jp: "日時[にちじ]：8がつ9にち（ど）16:00〜20:00", romaji: "Nichiji: 8-gatsu 9-nichi (do) 16:00-20:00", id: "Tanggal & jam: Sabtu, 9 Agustus pukul 16.00–20.00", audio: "にちじ、はちがつここのか、どようび、じゅうろくじからにじゅうじ" },
          { tag: "Lokasi", jp: "場所[ばしょ]：ちゅうおうこうえん", romaji: "Basho: chuuou kouen", id: "Tempat: Taman Pusat", audio: "ばしょ、ちゅうおうこうえん" },
          { tag: "Biaya", badge: "Gratis", jp: "参加費[さんかひ]：無料[むりょう]", romaji: "Sankahi: muryou", id: "Biaya partisipasi: gratis", audio: "さんかひ、むりょう" },
          { tag: "Daftar", jp: "申込[もうしこみ]：ふよう（そのままきてください）", romaji: "Moushikomi: fuyou", id: "Pendaftaran: tidak perlu (langsung datang saja)", audio: "もうしこみ、ふよう" },
          { tag: "Cuaca", badge: "Info", jp: "雨天中止[うてんちゅうし]", romaji: "Uten chuushi", id: "Dibatalkan apabila hujan", audio: "うてんちゅうし" }
        ]
      },
      {
        title: "Balasan Chat Undangan",
        kind: "Pesan Chat / Stiker",
        layout: "stickers",
        note: "Pilihan balasan cepat dan alami saat teman mengajak lewat grup chat.",
        lines: [
          { tag: "Ikut", jp: "いく！たのしみ〜", romaji: "Iku! Tanoshimi~", id: "Ikut! Tidak sabar nih!", audio: "いく！たのしみ" },
          { tag: "Tanya Jam", jp: "なんじにあう？", romaji: "Nanji ni au?", id: "Ketemuan jam berapa?", audio: "なんじにあう？" },
          { tag: "Cek Jadwal", jp: "ちょっとかくにんします", romaji: "Chotto kakunin shimasu", id: "Saya cek jadwal dulu ya", audio: "ちょっとかくにんします" },
          { tag: "Tolak Halus", jp: "ごめん、そのひはちょっと…", romaji: "Gomen, sono hi wa chotto...", id: "Maaf, hari itu saya agak berhalangan…", audio: "ごめん、そのひはちょっと" },
          { tag: "Lain Kali", jp: "またこんどいこう！", romaji: "Mata kondo ikou!", id: "Lain kali kita pergi bareng lagi!", audio: "またこんどいこう！" },
          { tag: "Pamit", jp: "じゃあ、あしたね！", romaji: "Jaa, ashita ne!", id: "Kalau begitu, sampai besok ya!", audio: "じゃあ、あしたね！" }
        ]
      }
    ],
    lifeTips: [
      {
        title: "Tata Krama Menolak Ajakan dengan Halus",
        body: "Di Jepang, menolak mentah-mentah dengan いけません！ atau だめです terasa terlalu tajam. Lebih sopan memakai ちょっとようじがあって… (ada sedikit urusan) atau ざんねんですが… lalu ditutup dengan またこんどおねがいします agar hubungan tetap akrab."
      },
      {
        title: "Acara Komunitas Lokal (ちいきのイベント)",
        body: "Balai kota dan pusat pertukaran internasional sering mengadakan kelas memasak, festival, dan acara olahraga gratis (さんかひむりょう). Ini kesempatan emas untuk mempraktikkan bahasa Jepang di luar jam kerja sekaligus menambah jaringan teman."
      },
      {
        title: "Budaya Datang 5 Menit Lebih Awal",
        body: "Saat janjian bertemu di stasiun atau depan tempat acara, orang Jepang biasa datang 5 menit sebelum waktu yang disepakati. Jika kereta terlambat, segera kirim chat singkat memberi tahu perkiraan jam tiba."
      }
    ],
    quiz: [
      {
        prompt: "Kamu ingin mengajak teman pergi menonton festival bersama secara sopan. Kalimat terbaik adalah…",
        audio: "いっしょにいきませんか",
        options: [
          "いっしょにいきませんか？",
          "いっしょにいきません。",
          "わたしはいきますか？",
          "どこにすんでいますか？"
        ],
        optionRomajis: [
          "Issho ni ikimasen ka?",
          "Issho ni ikimasen.",
          "Watashi wa ikimasu ka?",
          "Doko ni sunde imasu ka?"
        ],
        answer: 0,
        explain: "Pola 〜ませんか？ adalah kalimat ajakan sopan yang memberi ruang bagi lawan bicara untuk menyesuaikan jadwalnya."
      },
      {
        prompt: "Di poster acara tertulis さんかひ：むりょう. Artinya adalah…",
        audio: "さんかひ、むりょう",
        options: [
          "Harus membayar di pintu masuk",
          "Acara dibatalkan jika hujan",
          "Biaya partisipasi gratis",
          "Khusus untuk anak-anak"
        ],
        optionRomajis: [
          "Harus membayar di pintu masuk",
          "Acara dibatalkan jika hujan",
          "Biaya partisipasi gratis",
          "Khusus untuk anak-anak"
        ],
        answer: 2,
        explain: "さんかひ adalah biaya ikut acara, dan むりょう berarti gratis (tidak dipungut biaya)."
      },
      {
        prompt: "Teman mengajakmu pergi hari Sabtu, tetapi kamu ada urusan. Balasan yang paling halus dan sopan adalah…",
        audio: "ざんねんですが、ちょっとようじがあって",
        options: [
          "いやです。いきません。",
          "さそってくれてありがとう。でも、ちょっとようじがあって…またこんどおねがいします！",
          "むりょうですか？",
          "いいえ、どういたしまして。"
        ],
        optionRomajis: [
          "Iya desu. Ikimasen.",
          "Sasotte kurete arigatou. Demo, chotto youji ga atte... mata kondo onegaishimasu!",
          "Muryou desu ka?",
          "Iie, dou itashimashite."
        ],
        answer: 1,
        explain: "Rumus menolak halus: terima kasih sudah diajak + alasan ringan + ajakan untuk lain kali."
      },
      {
        prompt: "Jika pada poster tertulis うてんちゅうし, apa artinya?",
        audio: "うてんちゅうし",
        options: [
          "Gratis biaya parkir",
          "Acara dibatalkan apabila hujan",
          "Wajib mendaftar lewat QR",
          "Diadakan di dalam gedung"
        ],
        optionRomajis: [
          "Gratis biaya parkir",
          "Acara dibatalkan apabila hujan",
          "Wajib mendaftar lewat QR",
          "Diadakan di dalam gedung"
        ],
        answer: 1,
        explain: "うてんちゅうし adalah pengumuman standar di poster acara luar ruangan yang berarti 'batal jika hujan'."
      }
    ]
  };
})(window);
