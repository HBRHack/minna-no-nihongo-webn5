/* Irodori A1 (にゅうもん) — Gelombang 3: Topik 7–9 · Bab 13–18 · Can-do 52–79
 * Adaptasi orisinal berbahasa Indonesia untuk situasi hidup & kerja di Jepang modern (2025–2026).
 * Mode percakapan Kana murni: 100% Hiragana & Katakana (0 Kanji), pengecualian hanya untuk kartu
 * papan/rambu nyata bertanda keepKanji: true dengan furigana wajib. Audio kana murni, romaji & arti lengkap.
 */
(function (root) {
  "use strict";

  const L = (root.MNN_IRODORI_A1_LESSONS = root.MNN_IRODORI_A1_LESSONS || {});

  /* =========================================================================
   * BAB 13 — なんばんせんですか？ (Can-do 52–56)
   * ========================================================================= */
  L[13] = {
    dialogs: [
      {
        title: "Dialog 1 · Tanya Peron & Arah Kereta di Stasiun",
        context: "Bima sedang transit di stasiun besar pada pagi hari dan bertanya kepada petugas mengenai peron kereta menuju Shinjuku.",
        lines: [
          {
            speaker: "Bima",
            jp: "すみません。しんじゅくいきのでんしゃは、なんばんせんですか？",
            romaji: "Sumimasen. Shinjuku-iki no densha wa, nanban-sen desu ka?",
            id: "Permisi. Kereta jurusan Shinjuku di peron nomor berapa, ya?",
            audio: "すみません。しんじゅくいきのでんしゃは、なんばんせんですか？"
          },
          {
            speaker: "Petugas",
            jp: "しんじゅくいきは、4ばんせんです。あのかいだんをのぼってください。",
            romaji: "Shinjuku-iki wa, yonban-sen desu. Ano kaidan o nobotte kudasai.",
            id: "Jurusan Shinjuku ada di peron nomor 4. Silakan naik tangga yang itu.",
            audio: "しんじゅくいきは、よんばんせんです。あのかいだんをのぼってください。"
          },
          {
            speaker: "Bima",
            jp: "かいさつをでますか？",
            romaji: "Kaisatsu o demasu ka?",
            id: "Apakah harus keluar dari gerbang tiket?",
            audio: "かいさつをでますか？"
          },
          {
            speaker: "Petugas",
            jp: "いいえ、でなくていいです。そのまま、みぎへいってください。",
            romaji: "Iie, denakute ii desu. Sono mama, migi e itte kudasai.",
            id: "Tidak, tidak perlu keluar. Lurus saja, lalu belok ke kanan.",
            audio: "いいえ、でなくていいです。そのまま、みぎへいってください。"
          },
          {
            speaker: "Bima",
            jp: "わかりました。ありがとうございます！",
            romaji: "Wakarimashita. Arigatou gozaimasu!",
            id: "Baik, saya mengerti. Terima kasih banyak!",
            audio: "わかりました。ありがとうございます！"
          }
        ]
      },
      {
        title: "Dialog 2 · Pengumuman Kereta & Tanya Posisi Saat Ini",
        context: "Bima mendengar pengumuman di dalam kereta dan memastikan stasiun tempat ia berada kepada penumpang di sebelahnya.",
        lines: [
          {
            speaker: "Pengumuman",
            jp: "まもなく、よよぎ、よよぎです。おでぐちは、ひだりがわです。",
            romaji: "Mamonaku, Yoyogi, Yoyogi desu. Odeguchi wa, hidarigawa desu.",
            id: "Sebentar lagi tiba di Yoyogi, Yoyogi. Pintu keluar di sebelah kiri.",
            audio: "まもなく、よよぎ、よよぎです。おでぐちは、ひだりがわです。"
          },
          {
            speaker: "Bima",
            jp: "すみません、いま どこですか？しぶやは、すぎましたか？",
            romaji: "Sumimasen, ima doko desu ka? Shibuya wa, sugimashita ka?",
            id: "Permisi, sekarang ini di mana ya? Apakah Shibuya sudah lewat?",
            audio: "すみません、いまどこですか？しぶやは、すぎましたか？"
          },
          {
            speaker: "Penumpang",
            jp: "いま、よよぎですよ。しぶやは、2つまえです。",
            romaji: "Ima, Yoyogi desu yo. Shibuya wa, futatsu mae desu.",
            id: "Sekarang di Yoyogi. Shibuya sudah lewat 2 stasiun yang lalu.",
            audio: "いま、よよぎですよ。しぶやは、ふたつまえです。"
          },
          {
            speaker: "Bima",
            jp: "あっ、ほんとうですか！すぐおりて、はんたいのでんしゃにのります。",
            romaji: "A, hontou desu ka! Sugu orite, hantai no densha ni norimasu.",
            id: "Oh, benarkah! Saya segera turun dan naik kereta arah sebaliknya.",
            audio: "あっ、ほんとうですか！すぐおりて、はんたいのでんしゃにのります。"
          }
        ]
      },
      {
        title: "Dialog 3 · Tanya Rute & Lama Perjalanan ke Balai Kota",
        context: "Untuk mengurus administrasi kependudukan, Bima bertanya rute dan estimasi waktu menuju balai kota kepada rekan kerja.",
        lines: [
          {
            speaker: "Bima",
            jp: "たなかさん、しやくしょへは、どうやっていきますか？",
            romaji: "Tanaka-san, shiyakusho e wa, dou yatte ikimasu ka?",
            id: "Pak/Bu Tanaka, bagaimana cara pergi ke balai kota?",
            audio: "たなかさん、しやくしょへは、どうやっていきますか？"
          },
          {
            speaker: "Tanaka",
            jp: "ここからでんしゃでいって、きたぐちからバスにのりかえます。",
            romaji: "Koko kara densha de itte, kitaguchi kara basu ni norikaemasu.",
            id: "Dari sini naik kereta, lalu transit bus dari pintu utara.",
            audio: "ここからでんしゃでいって、きたぐちからばすにのりかえます。"
          },
          {
            speaker: "Bima",
            jp: "どのぐらいかかりますか？",
            romaji: "Dono gurai kakarimasu ka?",
            id: "Kira-kira butuh waktu berapa lama?",
            audio: "どのぐらいかかりますか？"
          },
          {
            speaker: "Tanaka",
            jp: "ぜんぶで、1じかんぐらいかかりますよ。",
            romaji: "Zenbu de, ichijikan gurai kakarimasu yo.",
            id: "Semuanya kira-kira memakan waktu sekitar 1 jam.",
            audio: "ぜんぶで、いちじかんぐらいかかりますよ。"
          }
        ]
      }
    ],
    phrases: [
      { jp: "なんばんせんですか？", romaji: "Nanban-sen desu ka?", id: "Peron / jalur nomor berapa?", audio: "なんばんせんですか？" },
      { jp: "このバスは、えきにいきますか？", romaji: "Kono basu wa, eki ni ikimasu ka?", id: "Apakah bus ini pergi ke stasiun?", audio: "このばすは、えきにいきますか？" },
      { jp: "すみません、いま どこですか？", romaji: "Sumimasen, ima doko desu ka?", id: "Permisi, sekarang ini ada di mana?", audio: "すみません、いまどこですか？" },
      { jp: "つぎのえきでおります", romaji: "Tsugi no eki de orimasu", id: "Saya turun di stasiun berikutnya", audio: "つぎのえきでおります" },
      { jp: "ここで、のりかえます", romaji: "Koko de, norikaemasu", id: "Transit / pindah jalur di sini", audio: "ここで、のりかえます" },
      { jp: "どのぐらいかかりますか？", romaji: "Dono gurai kakarimasu ka?", id: "Kira-kira butuh waktu berapa lama?", audio: "どのぐらいかかりますか？" },
      { jp: "1じかんぐらいかかります", romaji: "Ichijikan gurai kakarimasu", id: "Memakan waktu sekitar 1 jam", audio: "いちじかんぐらいかかります" },
      { jp: "しやくしょは、どのへんにありますか？", romaji: "Shiyakusho wa, dono hen ni arimasu ka?", id: "Balai kota ada di sekitar mana?", audio: "しやくしょは、どのへんにありますか？" },
      { jp: "あるいて10ぷんです", romaji: "Aruite juppun desu", id: "10 menit jalan kaki", audio: "あるいてじゅっぷんです" }
    ],
    grammarNotes: [
      {
        title: "Menanya Jalur & Cara Pergi: で / なんばんせん",
        formula: "(Alat transportasi) + で いきます / なんばんせんですか？",
        explain: "Gunakan partikel で untuk menyebut kendaraan yang dipakai (でんしゃで, バスで, じてんしゃで). Khusus jalan kaki tidak memakai で, melainkan あるいて. Saat berada di stasiun, tanya peron dengan なんばんせんですか？",
        examples: [
          { jp: "かいしゃへバスでいきます。", romaji: "Kaisha e basu de ikimasu.", id: "Saya pergi ke kantor naik bus.", audio: "かいしゃへばすでいきます。" },
          { jp: "とうきょういきは、なんばんせんですか？", romaji: "Toukyou-iki wa, nanban-sen desu ka?", id: "Kereta jurusan Tokyo di peron nomor berapa?", audio: "とうきょういきは、なんばんせんですか？" }
        ]
      },
      {
        title: "Estimasi Lama Perjalanan: 〜ぐらい かかります",
        formula: "(Durasi waktu) + ぐらい かかります",
        explain: "Kata kerja かかります dipakai untuk menyatakan durasi waktu tempuh atau biaya yang dibutuhkan. Tambahkan ぐらい (kira-kira) agar terdengar wajar sebagai perkiraan.",
        examples: [
          { jp: "うちからえきまで、15ふんぐらいかかります。", romaji: "Uchi kara eki made, juugofun gurai kakarimasu.", id: "Dari rumah ke stasiun butuh sekitar 15 menit.", audio: "うちからえきまで、じゅうごふんぐらいかかります。" },
          { jp: "しんかんせんで2じかんはんぐらいかかります。", romaji: "Shinkansen de nijikan han gurai kakarimasu.", id: "Naik Shinkansen kira-kira butuh dua setengah jam.", audio: "しんかんせんでにじかんはんぐらいかかります。" }
        ]
      },
      {
        title: "Naik, Turun, & Transit Kereta/Bus",
        formula: "(Kendaraan) に のります / (Tempat) で おります / (Jalur) に のりかえます",
        explain: "Hafalkan pasangan partikelnya: naik kendaraan memakai に (のります), turun memakai を atau tempatnya memakai で (おります), sedangkan pindah ke kereta/bus lain memakai に (のりかえます).",
        examples: [
          { jp: "しぶやえきでおりてください。", romaji: "Shibuya-eki de orite kudasai.", id: "Silakan turun di Stasiun Shibuya.", audio: "しぶやえきでおりてください。" },
          { jp: "ここでちかてつにのりかえます。", romaji: "Koko de chikatetsu ni norikaemasu.", id: "Di sini pindah ke kereta bawah tanah.", audio: "ここでちかてつにのりかえます。" }
        ]
      }
    ],
    realWorldCards: [
      {
        title: "Rambu Stasiun (駅[えき]の案内[あんない])",
        kind: "Rambu Transportasi",
        layout: "signs",
        keepKanji: true,
        note: "Tujuh Kanji inti yang pasti kamu temui setiap hari di stasiun kereta maupun terminal bus di Jepang. Dihafal dengan furigana supaya cepat terbaca saat terburu-buru!",
        lines: [
          { tag: "Akses", jp: "入口[いりぐち]", romaji: "Iriguchi", id: "Pintu masuk", audio: "いりぐち" },
          { tag: "Akses", jp: "出口[でぐち]", romaji: "Deguchi", id: "Pintu keluar", audio: "でぐち" },
          { tag: "Arah", jp: "北口[きたぐち]", romaji: "Kitaguchi", id: "Pintu utara", audio: "きたぐち" },
          { tag: "Arah", jp: "南口[みなみぐち]", romaji: "Minamiguchi", id: "Pintu selatan", audio: "みなみぐち" },
          { tag: "Tiket", jp: "改札[かいさつ]", romaji: "Kaisatsu", id: "Gerbang pemeriksaan tiket (tap IC/tiket)", audio: "かいさつ" },
          { tag: "Rute", jp: "乗[の]り換[か]え", romaji: "Norikae", id: "Transit / pindah jalur kereta atau bus", audio: "のりかえ" },
          { tag: "Tiket", jp: "切符[きっぷ]", romaji: "Kippu", id: "Tiket kertas (bila tidak memakai kartu IC)", audio: "きっぷ" }
        ]
      }
    ],
    lifeTips: [
      {
        title: "Etika Komuter Kerja di Jam Sibuk",
        body: "Saat jam berangkat kerja (07.30–09.00) dan pulang kerja (17.30–19.30), antrelah sesuai garis di peron dan biarkan penumpang di dalam turun terlebih dulu. Jika kereta penuh, geser ransel ke depan dada agar tidak mengenai penumpang lain."
      },
      {
        title: "Ketepatan Waktu & Jenis Kereta",
        body: "Transportasi umum Jepang terkenal tepat waktu hingga hitungan menit. Perhatikan jenis kereta sebelum naik karena tidak semua berhenti di setiap stasiun: かくえきていしゃ (lokal, berhenti semua), かいそく (cepat), dan とっきゅう (ekspres terbatas, kadang perlu tiket tambahan)."
      },
      {
        title: "Loker Koin (コインロッカー) di Stasiun",
        body: "Kalau membawa koper atau belanjaan berat, kamu bisa menitipkannya di コインロッカー yang ada dekat gerbang tiket. Loker modern menerima kartu IC digital maupun QR, dan tarif normalnya sekitar ¥400–¥900 per hari sesuai ukuran."
      },
      {
        title: "ATM di Stasiun & Konbini",
        body: "ATM bank di area stasiun biasanya tutup lebih cepat pada malam hari atau libur nasional, dan beberapa mengenakan biaya tambahan di luar jam kerja. ATM di konbini besar (7-Eleven, Lawson, FamilyMart) buka 24 jam dan menerima banyak kartu internasional."
      }
    ],
    quiz: [
      {
        prompt: "Kamu ingin memastikan peron kereta jurusan Osaka. Pertanyaan yang paling tepat kepada petugas adalah…",
        audio: "なんばんせんですか",
        options: [
          "おおさかいきは、いくらですか？",
          "おおさかいきは、なんばんせんですか？",
          "おおさかいきは、なんじにおきますか？",
          "おおさかから、きました。"
        ],
        optionRomajis: [
          "Oosaka-iki wa, ikura desu ka?",
          "Oosaka-iki wa, nanban-sen desu ka?",
          "Oosaka-iki wa, nanji ni okimasu ka?",
          "Oosaka kara, kimashita."
        ],
        answer: 1,
        explain: "なんばんせんですか？ digunakan untuk menanyakan nomor peron atau jalur kereta yang tepat."
      },
      {
        prompt: "Temanmu berkata: ぜんぶで、1じかんぐらいかかりますよ。 Arti kalimat tersebut adalah…",
        audio: "ぜんぶでいちじかんぐらいかかりますよ",
        options: [
          "Harganya sekitar seribu yen semuanya",
          "Semuanya memakan waktu kira-kira 1 jam",
          "Kereta berangkat pukul 1 tepat",
          "Stasiun dibuka selama 1 jam saja"
        ],
        optionRomajis: [
          "Harganya sekitar seribu yen semuanya",
          "Semuanya memakan waktu kira-kira 1 jam",
          "Kereta berangkat pukul 1 tepat",
          "Stasiun dibuka selama 1 jam saja"
        ],
        answer: 1,
        explain: "1じかんぐらいかかります berarti perjalanan tersebut membutuhkan waktu kira-kira satu jam."
      },
      {
        prompt: "Di dalam kereta terdengar: つぎは、しぶやです。 Kalau kamu memang mau turun di sana, ungkapan yang cocok adalah…",
        audio: "つぎのえきでおります",
        options: [
          "つぎのえきでおります。",
          "きのうのえきです。",
          "みずをひとつください。",
          "えきはあめです。"
        ],
        optionRomajis: [
          "Tsugi no eki de orimasu.",
          "Kinou no eki desu.",
          "Mizu o hitotsu kudasai.",
          "Eki wa ame desu."
        ],
        answer: 0,
        explain: "つぎのえきでおります artinya 'saya turun di stasiun berikutnya', sangat berguna saat izin lewat di kereta ramai."
      },
      {
        prompt: "Saat melihat papan stasiun bertuliskan のりかえ (rambu transit), artinya adalah…",
        audio: "のりかえ",
        options: [
          "Toilet umum gratis",
          "Jalur pindah / transit ke kereta atau bus lain",
          "Loker penyimpanan koper",
          "Pintu darurat khusus staf"
        ],
        optionRomajis: [
          "Toilet umum gratis",
          "Jalur pindah / transit ke kereta atau bus lain",
          "Loker penyimpanan koper",
          "Pintu darurat khusus staf"
        ],
        answer: 1,
        explain: "のりかえ menunjukkan arah pindah jalur atau transit ke rute kereta lain."
      },
      {
        prompt: "Jika kamu pergi ke balai kota tanpa kendaraan (berjalan kaki selama 10 menit), kalimat yang benar adalah…",
        audio: "あるいてじゅっぷんです",
        options: [
          "しやくしょまで、あるきで10ぷんです。",
          "しやくしょまで、あるいて10ぷんです。",
          "しやくしょへ、あるくに10ぷんです。",
          "しやくしょで、10ぷんあります。"
        ],
        optionRomajis: [
          "Shiyakusho made, aruki de juppun desu.",
          "Shiyakusho made, aruite juppun desu.",
          "Shiyakusho e, aruku ni juppun desu.",
          "Shiyakusho de, juppun arimasu."
        ],
        answer: 1,
        explain: "Untuk 'berjalan kaki', selalu gunakan bentuk-て あるいて tanpa partikel で."
      }
    ]
  };

  /* =========================================================================
   * BAB 14 — いま、かいさつの まえに います (Can-do 57–60)
   * ========================================================================= */
  L[14] = {
    dialogs: [
      {
        title: "Dialog 1 · Tanya Lokasi Toilet & ATM",
        context: "Dina baru keluar dari peron stasiun dan ingin segera ke toilet sekaligus menarik uang di ATM.",
        lines: [
          {
            speaker: "Dina",
            jp: "すみません、おてあらいは どこですか？",
            romaji: "Sumimasen, otearai wa doko desu ka?",
            id: "Permisi, toiletnya ada di sebelah mana, ya?",
            audio: "すみません、おてあらいは どこですか？"
          },
          {
            speaker: "Staf",
            jp: "あそこにかいだんがありますね。そのうしろにありますよ。",
            romaji: "Asoko ni kaidan ga arimasu ne. Sono ushiro ni arimasu yo.",
            id: "Di sana ada tangga, kan? Toiletnya ada di belakang tangga itu.",
            audio: "あそこにかいだんがありますね。そのうしろにありますよ。"
          },
          {
            speaker: "Dina",
            jp: "ありがとうございます。あと、ATMはちかくにありますか？",
            romaji: "Arigatou gozaimasu. Ato, ee-tii-emu wa chikaku ni arimasu ka?",
            id: "Terima kasih. Lalu, apakah ada ATM di dekat sini?",
            audio: "ありがとうございます。あと、えーてぃーえむはちかくにありますか？"
          },
          {
            speaker: "Staf",
            jp: "はい、コンビニのなかにあります。きたぐちをでて、すぐみぎです。",
            romaji: "Hai, konbini no naka ni arimasu. Kitaguchi o dete, sugu migi desu.",
            id: "Ya, ada di dalam minimarket. Keluar pintu utara, langsung belok kanan.",
            audio: "はい、こんびにのなかにあります。きたぐちをでて、すぐみぎです。"
          }
        ]
      },
      {
        title: "Dialog 2 · Kabari Posisi Lewat Telepon Saat Janjian",
        context: "Dina janjian makan siang dengan Kenji dekat stasiun. Karena area ramai, mereka saling memberi tahu posisi lewat telepon.",
        lines: [
          {
            speaker: "Kenji",
            jp: "もしもし、ディナさん。いま、どこにいますか？",
            romaji: "Moshi moshi, Dina-san. Ima, doko ni imasu ka?",
            id: "Halo, Dina. Sekarang kamu ada di mana?",
            audio: "もしもし、でぃなさん。いま、どこにいますか？"
          },
          {
            speaker: "Dina",
            jp: "いま、かいさつの まえに います。みなみぐちのほうです。",
            romaji: "Ima, kaisatsu no mae ni imasu. Minamiguchi no hou desu.",
            id: "Sekarang saya ada di depan gerbang tiket. Arah pintu selatan.",
            audio: "いま、かいさつのまえにいます。みなみぐちのほうです。"
          },
          {
            speaker: "Kenji",
            jp: "あっ、わかりました。わたしは、ほんやのとなりにいます。",
            romaji: "A, wakarimashita. Watashi wa, hondana no... a, honya no tonari ni imasu.",
            id: "Oh, paham. Saya ada di sebelah toko buku.",
            audio: "あっ、わかりました。わたしは、ほんやのとなりにいます。"
          },
          {
            speaker: "Dina",
            jp: "はい、あそこにパンやがみえますね。すぐいきます！",
            romaji: "Hai, asoko ni pan-ya ga miemasu ne. Sugu ikimasu!",
            id: "Ya, terlihat ada toko roti di sana. Saya segera ke sana!",
            audio: "はい、あそこにぱんやがみえますね。すぐいきます！"
          }
        ]
      },
      {
        title: "Dialog 3 · Kesan Setelah Keliling Kota",
        context: "Setelah berjalan-jalan melewati jalan perbelanjaan (shoutengai) dan taman kota, Dina berbagi kesannya kepada Kenji.",
        lines: [
          {
            speaker: "Kenji",
            jp: "このまちは、どうでしたか？",
            romaji: "Kono machi wa, dou deshita ka?",
            id: "Bagaimana kesanmu tentang kota ini?",
            audio: "このまちは、どうでしたか？"
          },
          {
            speaker: "Dina",
            jp: "とてもにぎやかで、たのしかったです！おみせがたくさんありますね。",
            romaji: "Totemo nigiyaka de, tanoshikatta desu! Omise ga takusan arimasu ne.",
            id: "Sangat ramai dan menyenangkan! Ada banyak sekali toko, ya.",
            audio: "とてもにぎやかで、たのしかったです！おみせがたくさんありますね。"
          },
          {
            speaker: "Kenji",
            jp: "こうえんのほうは、しずかできれいですよ。",
            romaji: "Kouen no hou wa, shizuka de kirei desu yo.",
            id: "Kalau area taman, suasananya tenang dan bersih, lho.",
            audio: "こうえんのほうは、しずかできれいですよ。"
          },
          {
            speaker: "Dina",
            jp: "いいですね！つぎは、こうえんにもいってみたいです。",
            romaji: "Ii desu ne! Tsugi wa, kouen ni mo itte mitai desu.",
            id: "Bagus sekali! Lain kali saya juga ingin coba pergi ke taman.",
            audio: "いいですね！つぎは、こうえんにもいってみたいです。"
          }
        ]
      }
    ],
    phrases: [
      { jp: "おてあらいは、どこですか？", romaji: "Otearai wa, doko desu ka?", id: "Toilet ada di mana?", audio: "おてあらいは、どこですか？" },
      { jp: "ATMはちかくにありますか？", romaji: "Ee-tii-emu wa chikaku ni arimasu ka?", id: "Apakah ada ATM di dekat sini?", audio: "えーてぃーえむはちかくにありますか？" },
      { jp: "いま、かいさつの まえに います", romaji: "Ima, kaisatsu no mae ni imasu", id: "Sekarang saya ada di depan gerbang tiket", audio: "いま、かいさつのまえにいます" },
      { jp: "ほんやのとなりにいます", romaji: "Honya no tonari ni imasu", id: "Saya ada di sebelah toko buku", audio: "ほんやのとなりにいます" },
      { jp: "コンビニのなかにあります", romaji: "Konbini no naka ni arimasu", id: "Ada di dalam minimarket", audio: "こんびにのなかにあります" },
      { jp: "にぎやかなまちですね", romaji: "Nigiyaka na machi desu ne", id: "Kota yang ramai dan hidup, ya", audio: "にぎやかなまちですね" },
      { jp: "しずかできれいです", romaji: "Shizuka de kirei desu", id: "Tenang dan bersih / indah", audio: "しずかできれいです" },
      { jp: "たのしかったです！", romaji: "Tanoshikatta desu!", id: "Menyenangkan sekali!", audio: "たのしかったです！" }
    ],
    grammarNotes: [
      {
        title: "Menjelaskan Posisi: (Patokan) の (Arah) に",
        formula: "まえ (depan) · うしろ (belakang) · となり (sebelah) · なか (dalam) · ちかく (dekat)",
        explain: "Untuk memberi tahu lokasi pertemuan atau fasilitas umum, letakkan bangunan patokan lalu partikel の dan kata posisi. Jangan lupa akhiri dengan にあります (benda/fasilitas) atau にいます (orang/diri sendiri).",
        examples: [
          { jp: "ぎんこうは、えきのちかくにあります。", romaji: "Ginkou wa, eki no chikaku ni arimasu.", id: "Bank berada di dekat stasiun.", audio: "ぎんこうは、えきのちかくにあります。" },
          { jp: "わたしは、カフェのまえにいます。", romaji: "Watashi wa, kafe no mae ni imasu.", id: "Saya sedang berada di depan kafe.", audio: "わたしは、かふぇのまえにいます。" }
        ]
      },
      {
        title: "Perbedaan あります vs います",
        formula: "あります = benda mati, toko, ATM, toilet / います = orang, hewan",
        explain: "Hati-hati jangan tertukar saat menelepon teman: untuk diri sendiri gunakan います (いま、ここにいます), sedangkan untuk gedung atau mesin gunakan あります (ATMはあそこにあります).",
        examples: [
          { jp: "あそこにポストがあります。", romaji: "Asoko ni posuto ga arimasu.", id: "Di sana ada kotak pos.", audio: "あそこにぽすとがあります。" },
          { jp: "たなかさんは、いりぐちにいます。", romaji: "Tanaka-san wa, iriguchi ni imasu.", id: "Pak/Bu Tanaka ada di pintu masuk.", audio: "たなかさんは、いりぐちにいます。" }
        ]
      },
      {
        title: "Menggabungkan Dua Kesan Tentang Kota",
        formula: "Kata sifat な + で + ... / Kata sifat い → 〜くて + ...",
        explain: "Untuk menyebut dua sifat kota sekaligus, kata sifat な cukup ditambah で (にぎやかで、たのしい), sedangkan kata sifat い berubah menjadi 〜くて (ひろくて、きれい).",
        examples: [
          { jp: "ここはべんりで、あかるいまちです。", romaji: "Koko wa benri de, akarui machi desu.", id: "Di sini adalah kota yang praktis dan cerah.", audio: "ここはべんりで、あかるいまちです。" },
          { jp: "みちがひろくて、あるきやすいです。", romaji: "Michi ga hirokute, arukiyasui desu.", id: "Jalannya lebar dan nyaman untuk jalan kaki.", audio: "みちがひろくて、あるきやすいです。" }
        ]
      }
    ],
    realWorldCards: [
      {
        title: "Papan Jam Buka Toko (お店[みせ]の看板[かんばん])",
        kind: "Papan Informasi Toko",
        layout: "signs",
        keepKanji: true,
        note: "Papan ini tergantung di pintu restoran, apotek, dan toko lokal. Cek dulu sebelum masuk agar tidak canggung saat toko sedang istirahat siang atau libur rutin!",
        lines: [
          { tag: "Status", jp: "営業中[えいぎょうちゅう]", romaji: "Eigyou-chuu", id: "Sedang buka / beroperasi", audio: "えいぎょうちゅう" },
          { tag: "Status", jp: "準備中[じゅんびちゅう]", romaji: "Junbi-chuu", id: "Sedang persiapan / istirahat (belum buka)", audio: "じゅんびちゅう" },
          { tag: "Libur", jp: "定休日[ていきゅうび]", romaji: "Teikyuubi", id: "Hari libur rutin mingguan", audio: "ていきゅうび" },
          { tag: "Jadwal", jp: "営業時間[えいぎょうじかん]", romaji: "Eigyou jikan", id: "Jam operasional toko (misal 10:00–21:00)", audio: "えいぎょうじかん" },
          { tag: "Jadwal", jp: "年中無休[ねんじゅうむきゅう]", romaji: "Nenjuu mukyuu", id: "Buka setiap hari sepanjang tahun tanpa libur", audio: "ねんじゅうむきゅう" }
        ]
      }
    ],
    lifeTips: [
      {
        title: "Suasana しょうてんがい (Jalan Perbelanjaan Lokal)",
        body: "Di dekat banyak stasiun tua di Jepang terdapat しょうてんがい—deretan toko kecil beratap yang menjual buah segar, roti, lauk goreng, hingga obat tradisional. Harganya sering lebih bersahabat dibanding mal besar dan suasananya hangat."
      },
      {
        title: "Mesin Penjual Otomatis (じどうはんばいき)",
        body: "じどうはんばいき tersebar di hampir setiap sudut gang di Jepang. Label merah (あったか〜い) artinya minuman panas, sedangkan biru (つめた〜い) artinya dingin. Banyak mesin terbaru juga menerima pembayaran IC digital dan QR selain koin."
      },
      {
        title: "Cara Praktis Mencari Toilet Umum Gratis",
        body: "Selain di stasiun kereta dan taman besar, hampir semua gedung mal dan banyak konbini besar menyediakan toilet bersih gratis. Saat meminjam toilet di konbini, sekadar memberi anggukan kecil atau membeli minuman kecil merupakan etika yang disukai staf."
      }
    ],
    quiz: [
      {
        prompt: "Temanmu menelepon: いま、どこにいますか？ Kamu sedang menunggu tepat di depan gerbang tiket. Jawabanmu adalah…",
        audio: "いま、かいさつのまえにいます",
        options: [
          "いま、かいさつのまえにあります。",
          "いま、かいさつのまえにいます。",
          "きのう、かいさつをみました。",
          "かいさつは、100えんです。"
        ],
        optionRomajis: [
          "Ima, kaisatsu no mae ni arimasu.",
          "Ima, kaisatsu no mae ni imasu.",
          "Kinou, kaisatsu o mimashita.",
          "Kaisatsu wa, hyaku-en desu."
        ],
        answer: 1,
        explain: "Untuk menyatakan keberadaan orang (termasuk diri sendiri), gunakan います bukan あります."
      },
      {
        prompt: "Kamu melihat papan tergantung di pintu kedai ramen bertuliskan じゅんびちゅう. Artinya…",
        audio: "じゅんびちゅう",
        options: [
          "Sedang buka 24 jam penuh",
          "Sedang persiapan atau istirahat, belum bisa masuk",
          "Sedang ada diskon separuh harga",
          "Hanya menerima pembayaran koin"
        ],
        optionRomajis: [
          "Sedang buka 24 jam penuh",
          "Sedang persiapan atau istirahat, belum bisa masuk",
          "Sedang ada diskon separuh harga",
          "Hanya menerima pembayaran koin"
        ],
        answer: 1,
        explain: "じゅんびちゅう berarti staf sedang mempersiapkan toko atau sedang istirahat di antara sesi makan siang dan malam."
      },
      {
        prompt: "Jika papan sebuah minimarket bertuliskan ねんじゅうむきゅう, maknanya adalah…",
        audio: "ねんじゅうむきゅう",
        options: [
          "Tutup setiap hari Rabu",
          "Buka setiap hari sepanjang tahun",
          "Hanya menerima pelanggan kartu anggota",
          "Khusus area merokok"
        ],
        optionRomajis: [
          "Tutup setiap hari Rabu",
          "Buka setiap hari sepanjang tahun",
          "Hanya menerima pelanggan kartu anggota",
          "Khusus area merokok"
        ],
        answer: 1,
        explain: "ねんじゅうむきゅう berarti toko buka terus sepanjang tahun tanpa hari libur rutin."
      },
      {
        prompt: "Kalimat sopan untuk bertanya lokasi toilet adalah…",
        audio: "おてあらいはどこですか",
        options: [
          "おてあらいは、なんじですか？",
          "おてあらいは、どこですか？",
          "おてあらいを、たべます。",
          "おてあらいは、おいしいですか？"
        ],
        optionRomajis: [
          "Otearai wa, nanji desu ka?",
          "Otearai wa, doko desu ka?",
          "Otearai o, tabemasu.",
          "Otearai wa, oishii desu ka?"
        ],
        answer: 1,
        explain: "おてあらい (atau トイレ) + はどこですか？ adalah ungkapan standar menanyakan letak toilet."
      },
      {
        prompt: "Pilih kalimat yang benar untuk menyatakan 'kota ini ramai dan bersih'.",
        audio: "このまちはにぎやかできれいです",
        options: [
          "このまちは、にぎやかで、きれいです。",
          "このまちは、にぎやかく、きれいです。",
          "このまちは、にぎやかの、きれいです。",
          "このまちは、にぎやかを、きれいです。"
        ],
        optionRomajis: [
          "Kono machi wa, nigiyaka de, kirei desu.",
          "Kono machi wa, nigiyakaku, kirei desu.",
          "Kono machi wa, nigiyaka no, kirei desu.",
          "Kono machi wa, nigiyaka o, kirei desu."
        ],
        answer: 0,
        explain: "にぎやか adalah kata sifat な, sehingga saat disambung dengan kata sifat lain menggunakan で."
      }
    ]
  };

  /* =========================================================================
   * BAB 15 — カメラは なんがいですか？ (Can-do 61–65)
   * ========================================================================= */
  L[15] = {
    dialogs: [
      {
        title: "Dialog 1 · Tanya Tempat Beli Barang",
        context: "Arif baru pindah ke apartemen dan bertanya kepada rekan kerja tempat membeli payung lipat dan barang dapur murah.",
        lines: [
          {
            speaker: "Arif",
            jp: "すみません。やすくていいかさは、どこでかえますか？",
            romaji: "Sumimasen. Yasukute ii kasa wa, doko de kaemasu ka?",
            id: "Permisi. Payung yang bagus dan murah bisa dibeli di mana, ya?",
            audio: "すみません。やすくていいかさは、どこでかえますか？"
          },
          {
            speaker: "Yuka",
            jp: "えきのちかくに、300えんショップとコンビニがありますよ。",
            romaji: "Eki no chikaku ni, sanbyaku-en shoppu to konbini ga arimasu yo.",
            id: "Di dekat stasiun ada toko serba 300 yen dan minimarket.",
            audio: "えきのちかくに、さんびゃくえんしょっぷとこんびにがありますよ。"
          },
          {
            speaker: "Arif",
            jp: "おさらやコップも、そこにありますか？",
            romaji: "Osara ya koppu mo, soko ni arimasu ka?",
            id: "Apakah piring dan gelas juga ada di sana?",
            audio: "おさらやこっぷも、そこにありますか？"
          },
          {
            speaker: "Yuka",
            jp: "はい、100えんショップにもたくさんあります。べんりですよ！",
            romaji: "Hai, hyaku-en shoppu ni mo takusan arimasu. Benri desu yo!",
            id: "Ya, di toko 100 yen juga banyak sekali. Sangat praktis!",
            audio: "はい、ひゃくえんしょっぷにもたくさんあります。べんりですよ！"
          }
        ]
      },
      {
        title: "Dialog 2 · Tanya Lantai Barang di Mal",
        context: "Arif mencari kamera kecil dan restoran makan siang di gedung perbelanjaan bertingkat.",
        lines: [
          {
            speaker: "Arif",
            jp: "すみません。カメラは、なんがいですか？",
            romaji: "Sumimasen. Kamera wa, nangai desu ka?",
            id: "Permisi. Bagian kamera ada di lantai berapa, ya?",
            audio: "すみません。かめらは、なんがいですか？"
          },
          {
            speaker: "Resepsionis",
            jp: "カメラとかでんは、5かいです。",
            romaji: "Kamera to kaden wa, gokai desu.",
            id: "Kamera dan elektronik rumah tangga ada di lantai 5.",
            audio: "かめらとかでんは、ごかいです。"
          },
          {
            speaker: "Arif",
            jp: "レストランは、なんがいですか？",
            romaji: "Resutoran wa, nangai desu ka?",
            id: "Kalau restoran di lantai berapa?",
            audio: "れすとらんは、なんがいですか？"
          },
          {
            speaker: "Resepsionis",
            jp: "レストランは、7かいにあります。エレベーターはあちらです。",
            romaji: "Resutoran wa, nanakai ni arimasu. Erebeetaa wa achira desu.",
            id: "Restoran ada di lantai 7. Liftnya ada di sebelah sana.",
            audio: "れすとらんは、ななかいにあります。えれべーたーはあちらです。"
          }
        ]
      },
      {
        title: "Dialog 3 · Komentar Barang Bareng Teman",
        context: "Di bagian tas dan pakaian, Arif dan Yuka saling memberi pendapat sebelum memutuskan membeli.",
        lines: [
          {
            speaker: "Arif",
            jp: "あ、このくろいバッグ、いいですね！かるそうです。",
            romaji: "A, kono kuroi baggu, ii desu ne! Karusou desu.",
            id: "Oh, tas hitam ini bagus ya! Kelihatannya ringan.",
            audio: "あ、このくろいばっぐ、いいですね！かるそうです。"
          },
          {
            speaker: "Yuka",
            jp: "そうですね。でも、こっちのあおいほうも、かわいいですよ。",
            romaji: "Sou desu ne. Demo, kocchi no aoi hou mo, kawaii desu yo.",
            id: "Benar juga. Tapi yang biru di sebelah sini juga manis, lho.",
            audio: "そうですね。でも、こっちのあおいほうも、かわいいですよ。"
          },
          {
            speaker: "Arif",
            jp: "たしかに。ちょっとちいさいですね。でも、しろいのもすてきです。",
            romaji: "Tashika ni. Chotto chiisai desu ne. Demo, shiroi no mo suteki desu.",
            id: "Iya juga ya. Agak kecil sedikit. Tapi yang putih juga keren.",
            audio: "たしかに。ちょっとちいさいですね。でも、しろいのもすてきです。"
          }
        ]
      }
    ],
    phrases: [
      { jp: "これは、どこでかえますか？", romaji: "Kore wa, doko de kaemasu ka?", id: "Ini bisa dibeli di mana?", audio: "これは、どこでかえますか？" },
      { jp: "カメラは、なんがいですか？", romaji: "Kamera wa, nangai desu ka?", id: "Kamera ada di lantai berapa?", audio: "かめらは、なんがいですか？" },
      { jp: "5かいにあります", romaji: "Gokai ni arimasu", id: "Ada di lantai 5", audio: "ごかいにあります" },
      { jp: "ちか1かいです", romaji: "Chika ikkai desu", id: "Lantai basemen 1 (B1F)", audio: "ちかいっかいです" },
      { jp: "けしょうしつは、どこですか？", romaji: "Keshoushitsu wa, doko desu ka?", id: "Toilet / ruang rias di mana? (umum di mal)", audio: "けしょうしつは、どこですか？" },
      { jp: "あんないじょでききましょう", romaji: "Annaijo de kikimashou", id: "Ayo tanya di meja informasi", audio: "あんないじょでききましょう" },
      { jp: "このくろいの、いいですね！", romaji: "Kono kuroi no, ii desu ne!", id: "Yang hitam ini bagus, ya!", audio: "このくろいの、いいですね！" },
      { jp: "もうすこしおおきいのは、ありますか？", romaji: "Mou sukoshi ookii no wa, arimasu ka?", id: "Apakah ada yang sedikit lebih besar?", audio: "もうすこしおおきいのは、ありますか？" }
    ],
    grammarNotes: [
      {
        title: "Menanya Tempat Membeli: 〜は どこで かえますか？",
        formula: "(Nama barang) + は どこで かえますか？",
        explain: "Bentuk potensial かえます artinya 'bisa dibeli'. Gunakan partikel で untuk menanyakan lokasi terjadinya transaksi membeli barang.",
        examples: [
          { jp: "くすりは、どこでかえますか？", romaji: "Kusuri wa, doko de kaemasu ka?", id: "Obat bisa dibeli di mana?", audio: "くすりは、どこでかえますか？" },
          { jp: "ドラッグストアでかえますよ。", romaji: "Doraggusutoa de kaemasu yo.", id: "Bisa dibeli di apotek/drugstore.", audio: "どらっぐすとあでかえますよ。" }
        ]
      },
      {
        title: "Menghitung Lantai Gedung: 〜かい / 〜がい",
        formula: "1かい (いっかい) · 2かい (にかい) · 3がい (さんがい) · 4かい (よんかい) · なんがい？",
        explain: "Perhatikan perubahan bunyi pada lantai 1 (いっかい), 3 (さんがい), 6 (ろっかい), 8 (はっかい), 10 (じゅっかい), dan kata tanya lantai berapa (なんがい). Lantai bawah tanah disebut ちか (B1F = ちかいっかい).",
        examples: [
          { jp: "しょくひんは、ちか1かいです。", romaji: "Shokuhin wa, chika ikkai desu.", id: "Makanan segar ada di basemen 1.", audio: "しょくひんは、ちかいっかいです。" },
          { jp: "くつは、3がいにあります。", romaji: "Kutsu wa, sangai ni arimasu.", id: "Sepatu ada di lantai 3.", audio: "くつは、さんがいにあります。" }
        ]
      },
      {
        title: "Menunjuk Barang Tanpa Mengulang Nama: 〜の",
        formula: "Kata sifat + の (ganti nama benda)",
        explain: "Saat melihat beberapa pilihan barang di rak, kamu cukup menambahkan の setelah warna atau ukuran: あかいの (yang merah), ちいさいの (yang kecil), やすいの (yang murah).",
        examples: [
          { jp: "このあかいの、かわいいですね。", romaji: "Kono akai no, kawaii desu ne.", id: "Yang merah ini lucu/manis, ya.", audio: "このあかいの、かわいいですね。" },
          { jp: "もうすこし、かるいのがほしいです。", romaji: "Mou sukoshi, karui no ga hoshii desu.", id: "Saya ingin yang sedikit lebih ringan.", audio: "もうすこし、かるいのがほしいです。" }
        ]
      }
    ],
    realWorldCards: [
      {
        title: "Floor Guide Mal (フロアガイド)",
        kind: "Panduan Lantai Gedung",
        layout: "form",
        keepKanji: true,
        note: "Urutan lantai klasik department store (デパ地下[ちか] sampai atap) di Jepang. Perhatikan B1F biasanya berisi makanan siap saji dan kue yang populer!",
        lines: [
          { tag: "RF", badge: "Atap", jp: "屋上[おくじょう]", romaji: "Okujou", id: "Atap gedung / taman terbuka & area istirahat", audio: "おくじょう" },
          { tag: "7F", badge: "Makan", jp: "レストラン", romaji: "Resutoran", id: "Area restoran & kafe", audio: "れすとらん" },
          { tag: "5F", badge: "Tekno", jp: "家電[かでん]", romaji: "Kaden", id: "Elektronik rumah tangga, kamera, & gadget", audio: "かでん" },
          { tag: "3F", badge: "Busana", jp: "婦人服[ふじんふく]", romaji: "Fujinfuku", id: "Pakaian wanita & aksesoris", audio: "ふじんふく" },
          { tag: "B1F", badge: "Depachika", jp: "地下[ちか]1階[いっかい]・食品[しょくひん]", romaji: "Chika ikkai / Shokuhin", id: "Lantai basemen 1: bahan makanan, bento, & kue", audio: "ちかいっかい、しょくひん" }
        ]
      },
      {
        title: "Rambu Mal & Lift (館内[かんない]サイン)",
        kind: "Rambu Gedung & Lift",
        layout: "signs",
        keepKanji: true,
        note: "Mengenal tombol lift dan rambu fasilitas gedung akan sangat membantu saat belanja di mal ramai maupun keadaan darurat.",
        lines: [
          { tag: "Lift", jp: "開[あ]く", romaji: "Aku", id: "Tombol buka pintu lift", audio: "あく" },
          { tag: "Lift", jp: "閉[し]まる", romaji: "Shimaru", id: "Tombol tutup pintu lift", audio: "しまる" },
          { tag: "Darurat", jp: "非常口[ひじょうぐち]", romaji: "Hijouguchi", id: "Pintu keluar darurat (ikon lari warna hijau)", audio: "ひじょうぐち" },
          { tag: "Fasilitas", jp: "化粧室[けしょうしつ]", romaji: "Keshoushitsu", id: "Toilet / ruang rias (bahasa sopan di mal)", audio: "けしょうしつ" },
          { tag: "Layanan", jp: "案内所[あんないじょ]", romaji: "Annaijo", id: "Meja / pusat informasi pelanggan", audio: "あんないじょ" }
        ]
      }
    ],
    lifeTips: [
      {
        title: "Kenali Jenis Toko Populer di Jepang",
        body: "Untuk kebutuhan cepat pakai コンビニ. Untuk obat bebas, kosmetik, dan kadang bahan makanan murah pilih ドラッグストア. Perabot dapur kecil dan barang harian hemat banyak di 100えんショップ. Elektronik besar bisa dicari di かでんりょうはんてん (toko elektronik besar)."
      },
      {
        title: "Tombol Lift: Buka vs Tutup",
        body: "Di dalam lift Jepang, hampir selalu ada kebiasaan menahan tombol あく (buka) sampai orang terakhir masuk atau keluar dengan aman. Biasakan mengenali ikon panah keluar masuk dan tanda あく (buka) vs しまる (tutup) yang sering ditampilkan pada kartu rambu mal agar tidak salah tekan."
      },
      {
        title: "Kode Lantai Gedung: 1F / B1F / R",
        body: "Berbeda dari beberapa negara yang memakai G/LG, di Jepang lantai dasar langsung ditulis 1F (いっかい). B1F berarti lantai basemen 1, sedangkan R atau RF (おくじょう) adalah lantai atap yang sering memiliki taman kecil."
      },
      {
        title: "Rak Payung & Ragam Sebutan Toilet",
        body: "Saat hujan, jangan membawa payung basah ke dalam toko—masukkan ke kantong plastik payung di pintu masuk atau titipkan di rak payung (かさたて). Untuk toilet, kamu akan menjumpai tiga sebutan: トイレ (santai), おてあらい (sopan sehari-hari), dan けしょうしつ (sangat sopan di mal/hotel)."
      }
    ],
    quiz: [
      {
        prompt: "Kamu ingin tahu tempat membeli obat sakit kepala. Pertanyaan yang benar adalah…",
        audio: "くすりはどこでかえますか",
        options: [
          "くすりは、どこでかえますか？",
          "くすりは、なんばんせんですか？",
          "くすりは、たのしいですか？",
          "くすりは、いつおきますか？"
        ],
        optionRomajis: [
          "Kusuri wa, doko de kaemasu ka?",
          "Kusuri wa, nanban-sen desu ka?",
          "Kusuri wa, tanoshii desu ka?",
          "Kusuri wa, itsu okimasu ka?"
        ],
        answer: 0,
        explain: "Pola 〜は どこで かえますか？ dipakai untuk bertanya di toko mana suatu barang bisa dibeli."
      },
      {
        prompt: "Cara membaca lantai 3 (3F) dan lantai bawah tanah 1 (B1F) yang benar adalah…",
        audio: "さんがいとちかいっかい",
        options: [
          "さんかい dan ちかいちかい",
          "さんがい dan ちかいっかい",
          "さんはい dan しかいっかい",
          "さんぱい dan ちがいっかい"
        ],
        optionRomajis: [
          "Sankai dan chika ichikai",
          "Sangai dan chika ikkai",
          "Sanhai dan shika ikkai",
          "Sanpai dan chiga ikkai"
        ],
        answer: 1,
        explain: "Lantai 3 dibaca さんがい (pakai 'g') dan lantai basemen 1 dibaca ちかいっかい."
      },
      {
        prompt: "Saat melihat papan petunjuk mal bertuliskan けしょうしつ, artinya kamu sedang diarahkan ke…",
        audio: "けしょうしつ",
        options: [
          "Area penjualan tas kulit",
          "Toilet / ruang rias",
          "Meja penukaran poin",
          "Restoran masakan barat"
        ],
        optionRomajis: [
          "Area penjualan tas kulit",
          "Toilet / ruang rias",
          "Meja penukaran poin",
          "Restoran masakan barat"
        ],
        answer: 1,
        explain: "けしょうしつ adalah sebutan halus/resmi untuk toilet di mal, hotel, atau department store."
      },
      {
        prompt: "Pada floor guide mal, area しょくひん umumnya berada di…",
        audio: "しょくひんはちかいっかいです",
        options: [
          "Atap gedung (RF) khusus mobil",
          "Basemen 1 (B1F) untuk bahan makanan & kue",
          "Khusus lift darurat",
          "Di luar area stasiun"
        ],
        optionRomajis: [
          "Atap gedung (RF) khusus mobil",
          "Basemen 1 (B1F) untuk bahan makanan & kue",
          "Khusus lift darurat",
          "Di luar area stasiun"
        ],
        answer: 1,
        explain: "しょくひん adalah bahan makanan dan makanan siap saji, yang di mal Jepang populer dengan sebutan area basemen (デパちか)."
      },
      {
        prompt: "Kamu berada di depan lift dan ada nenek baru mau masuk. Tombol apa yang harus kamu tahan?",
        audio: "あく",
        options: [
          "Tombol しまる (tutup)",
          "Tombol あく (buka)",
          "Tombol ひじょうぐち (darurat)",
          "Tombol おくじょう (atap)"
        ],
        optionRomajis: [
          "Tombol shimaru (tutup)",
          "Tombol aku (buka)",
          "Tombol hijouguchi (darurat)",
          "Tombol okujou (atap)"
        ],
        answer: 1,
        explain: "Tombol あく dipakai untuk membuka dan menahan pintu lift agar tidak menjepit penumpang yang akan masuk."
      }
    ]
  };

  /* =========================================================================
   * BAB 16 — ひきにく 200グラム ください (Can-do 66–70 · Modernisasi 2025–2026)
   * ========================================================================= */
  L[16] = {
    dialogs: [
      {
        title: "Dialog 1 · Tanya Harga & Beli Daging di Supermarket",
        context: "Rina berbelanja bahan masak malam di supermarket dan memesan daging cincang sesuai takaran.",
        lines: [
          {
            speaker: "Rina",
            jp: "すみません。このりんごは、いくらですか？",
            romaji: "Sumimasen. Kono ringo wa, ikura desu ka?",
            id: "Permisi. Apel yang ini harganya berapa, ya?",
            audio: "すみません。このりんごは、いくらですか？"
          },
          {
            speaker: "Staf",
            jp: "1こ198えんです。きょうはとくばいですよ。",
            romaji: "Ikko hyakukyuujuuhachi-en desu. Kyou wa tokubai desu yo.",
            id: "Satunya 198 yen. Hari ini sedang promo spesial, lho.",
            audio: "いっこひゃくきゅうじゅうはちえんです。きょうはとくばいですよ。"
          },
          {
            speaker: "Rina",
            jp: "じゃあ、りんごを2こと、あと、とりむねにくのひきにくを200グラムください。",
            romaji: "Jaa, ringo o niko to, ato, torimuneniku no hikiniku o nihyakuguramu kudasai.",
            id: "Kalau begitu, tolong 2 apel, lalu daging dada ayam cincang 200 gram.",
            audio: "じゃあ、りんごをにこと、あと、とりむねにくのひきにくをにひゃくぐらむください。"
          },
          {
            speaker: "Staf",
            jp: "はい、200グラムですね。すぐおつくりします。",
            romaji: "Hai, nihyakuguramu desu ne. Sugu otsukuri shimasu.",
            id: "Baik, 200 gram ya. Segera saya siapkan.",
            audio: "はい、にひゃくぐらむですね。すぐおつくりします。"
          }
        ]
      },
      {
        title: "Dialog 2 · Kasir Konbini (Hangatkan Bento & Kantong)",
        context: "Rina membeli bento makan siang dan minuman teh hijau di konbini dekat tempat kerjanya.",
        lines: [
          {
            speaker: "Kasir",
            jp: "いらっしゃいませ。こちら、あたためますか？",
            romaji: "Irasshaimase. Kochira, atatamemasu ka?",
            id: "Selamat datang. Apakah yang ini (bento) mau dihangatkan?",
            audio: "いらっしゃいませ。こちら、あたためますか？"
          },
          {
            speaker: "Rina",
            jp: "はい、おねがいします。",
            romaji: "Hai, onegaishimasu.",
            id: "Ya, tolong dihangatkan.",
            audio: "はい、おねがいします。"
          },
          {
            speaker: "Kasir",
            jp: "レジぶくろは、ごりようですか？",
            romaji: "Rejibukuro wa, goriyou desu ka?",
            id: "Apakah butuh kantong plastik belanja? (berbayar)",
            audio: "れじぶくろは、ごりようですか？"
          },
          {
            speaker: "Rina",
            jp: "いいえ、だいじょうぶです。マイバッグがあります。",
            romaji: "Iie, daijoubu desu. Mai baggu ga arimasu.",
            id: "Tidak, tidak perlu. Saya bawa tas belanja sendiri.",
            audio: "いいえ、だいじょうぶです。まいばっぐがあります。"
          }
        ]
      },
      {
        title: "Dialog 3 · Modern セルフレジ, PayPay/QR & Suica Digital di HP",
        context: "Pada jam pulang kerja, antrean kasir ramai sehingga Rina diarahkan staf memakai mesin kasir mandiri (セルフレジ) dengan pembayaran non-tunai terkini.",
        lines: [
          {
            speaker: "Staf",
            jp: "おつぎのかた、あちらのセルフレジへどうぞ。キャッシュレスせんようです。",
            romaji: "Otsugi no kata, achira no serufureji e douzo. Kyasshuresu sen'you desu.",
            id: "Pelanggan berikutnya, silakan ke kasir mandiri di sana. Khusus non-tunai.",
            audio: "おつぎのかた、あちらのせるふれじへどうぞ。きゃっしゅれすせんようです。"
          },
          {
            speaker: "Rina",
            jp: "すみません、PayPayはつかえますか？",
            romaji: "Sumimasen, Peipei wa tsukaemasu ka?",
            id: "Permisi, apakah bisa bayar pakai PayPay?",
            audio: "すみません、ぺいぺいはつかえますか？"
          },
          {
            speaker: "Staf",
            jp: "はい、PayPayなどのQRコードけっさいも、スマホのSuicaやPASMOもつかえます。",
            romaji: "Hai, Peipei nado no kyuu-aaru koodo kessai mo, sumaho no Suica ya PASMO mo tsukaemasu.",
            id: "Ya, pembayaran kode QR seperti PayPay maupun Suica atau PASMO digital di HP semuanya bisa dipakai.",
            audio: "はい、ぺいぺいなどのきゅーあーるこーどけっさいも、すまほのすいかやぱすももつかえます。"
          },
          {
            speaker: "Rina",
            jp: "ぜんぶで、1,150えんですね。スマホのSuicaでタップします！",
            romaji: "Zenbu de, sen-hyakugojuu-en desu ne. Sumaho no Suica de tappu shimasu!",
            id: "Totalnya 1.150 yen, ya. Saya tap pakai Suica di HP saja!",
            audio: "ぜんぶで、せんひゃくごじゅうえんですね。すまほのすいかでたっぷします！"
          },
          {
            speaker: "Staf",
            jp: "レシートもでますので、おとりください。ありがとうございました！",
            romaji: "Reshiito mo demasu node, otori kudasai. Arigatou gozaimashita!",
            id: "Struknya juga akan keluar, silakan diambil. Terima kasih!",
            audio: "れしーともでますので、おとりください。ありがとうございました！"
          }
        ]
      }
    ],
    phrases: [
      { jp: "これは、いくらですか？", romaji: "Kore wa, ikura desu ka?", id: "Ini harganya berapa?", audio: "これは、いくらですか？" },
      { jp: "ひきにく200グラムください", romaji: "Hikiniku nihyakuguramu kudasai", id: "Tolong daging cincang 200 gram", audio: "ひきにくにひゃくぐらむください" },
      { jp: "こちら、あたためますか？", romaji: "Kochira, atatamemasu ka?", id: "Yang ini mau dihangatkan? (ucapan kasir)", audio: "こちら、あたためますか？" },
      { jp: "ふくろはいりません", romaji: "Fukuro wa irimasen", id: "Tidak perlu kantong belanja", audio: "ふくろはいりません" },
      { jp: "セルフレジは、どこですか？", romaji: "Serufureji wa, doko desu ka?", id: "Kasir mandiri (self-checkout) ada di mana?", audio: "せるふれじは、どこですか？" },
      { jp: "PayPayはつかえますか？", romaji: "Peipei wa tsukaemasu ka?", id: "Apakah bisa bayar pakai PayPay?", audio: "ぺいぺいはつかえますか？" },
      { jp: "Suicaではらいます", romaji: "Suica de haraimasu", id: "Saya bayar pakai Suica / kartu IC", audio: "すいかではらいます" },
      { jp: "PASMOをチャージします", romaji: "PASMO o chaaji shimasu", id: "Saya isi saldo PASMO", audio: "ぱすもをちゃーじします" },
      { jp: "レシートをおねがいします", romaji: "Reshiito o onegaishimasu", id: "Tolong struk pembayarannya", audio: "れしーとをおねがいします" }
    ],
    grammarNotes: [
      {
        title: "Menanya Harga & Menyebut Berat/Jumlah",
        formula: "(Barang) は いくらですか？ / (Barang) を (Berat/Jumlah) ください",
        explain: "Gunakan グラム (gram) untuk daging/lauk timbangan, dan こ (buah/butir) atau ほん (batang/botol) untuk barang satuan. Saat mendengar harga ratusan/ribuan yen, perhatikan bunyi khusus seperti 300 (さんびゃく), 600 (ろっぴゃく), 800 (はっぴゃく), 3.000 (さんぜん).",
        examples: [
          { jp: "ぎゅうにくを300グラムください。", romaji: "Gyuuniku o sanbyakuguramu kudasai.", id: "Tolong daging sapi 300 gram.", audio: "ぎゅうにくをさんびゃくぐらむください。" },
          { jp: "このたまごは、280えんです。", romaji: "Kono tamago wa, nihyakuhachijuu-en desu.", id: "Telur ini harganya 280 yen.", audio: "このたまごは、にひゃくはちじゅうえんです。" }
        ]
      },
      {
        title: "Menyebut Metode Pembayaran Modern: 〜で はらいます",
        formula: "(Metode bayar) + で おねがいします / はらいます",
        explain: "Partikel で menunjukkan alat pembayaran yang dipakai: げんきんで (tunai), クレジットカードで (kartu kredit), QRコードで / PayPayで (QR), atau でんしマネーで / Suicaで (IC digital).",
        examples: [
          { jp: "PayPayでおねがいします。", romaji: "Peipei de onegaishimasu.", id: "Saya bayar pakai PayPay, tolong.", audio: "ぺいぺいでおねがいします。" },
          { jp: "スマホのPASMOではらいます。", romaji: "Sumaho no PASMO de haraimasu.", id: "Saya bayar menggunakan PASMO di HP.", audio: "すまほのぱすもではらいます。" }
        ]
      },
      {
        title: "Menjawab Cepat Pertanyaan Kasir",
        formula: "はい、おねがいします (ya) / いいえ、だいじょうぶです (tidak, terima kasih)",
        explain: "Saat kasir menawarkan penghangat makanan, sendok/sumpit, atau kantong plastik, jawaban いいえ、だいじょうぶです jauh lebih ramah dan alami daripada hanya berkata だめ atau いらない.",
        examples: [
          { jp: "おはしはいりますか？ — はい、1ぜんおねがいします。", romaji: "Ohashi wa irimasu ka? — Hai, ichizen onegaishimasu.", id: "Perlu sumpit? — Ya, tolong satu pasang.", audio: "おはしはいりますか？はい、いちぜんおねがいします。" },
          { jp: "ふくろはつけますか？ — いいえ、だいじょうぶです。", romaji: "Fukuro wa tsukemasu ka? — Iie, daijoubu desu.", id: "Pakai kantong? — Tidak, tidak usah.", audio: "ふくろはつけますか？いいえ、だいじょうぶです。" }
        ]
      }
    ],
    realWorldCards: [
      {
        title: "Papan Diskon Supermarket (スーパーの割引[わりびき])",
        kind: "Stiker & Label Diskon",
        layout: "signs",
        keepKanji: true,
        note: "Menjelang malam (sekitar 19.00–21.00), supermarket Jepang sering menempel stiker diskon bento dan lauk siap saji. Cek juga tulisan harga sudah termasuk pajak atau belum!",
        lines: [
          { tag: "Diskon", jp: "割引[わりびき]", romaji: "Waribiki", id: "Potongan harga / diskon umum", audio: "わりびき" },
          { tag: "Hemat!", jp: "半額[はんがく]", romaji: "Hangaku", id: "Diskon 50% / setengah harga", audio: "はんがく" },
          { tag: "Promo", jp: "20%引[び]き", romaji: "Nijuppaasento biki", id: "Potongan harga 20% dari label asli", audio: "にじゅっぱーせんとびき" },
          { tag: "Pajak", jp: "税込[ぜいこみ]", romaji: "Zeikomi", id: "Harga sudah termasuk pajak konsumsi", audio: "ぜいこみ" },
          { tag: "Pajak", jp: "税抜[ぜいぬき]", romaji: "Zeinuki", id: "Harga belum termasuk pajak (akan ditambah di kasir)", audio: "ぜいぬき" },
          { tag: "Spesial", jp: "特売[とくばい]", romaji: "Tokubai", id: "Penjualan khusus / promo harian", audio: "とくばい" }
        ]
      },
      {
        title: "Label Kasir Modern & Pembayaran (支払[しはら]い方法[ほうほう])",
        kind: "Panduan Kasir 2025–2026",
        layout: "menu",
        keepKanji: true,
        note: "Sebagian besar konbini dan supermarket modern kini memakai kasir mandiri dan mendukung pembayaran digital penuh. Perhatikan juga biaya kantong plastik.",
        lines: [
          { tag: "Kasir", badge: "Mandiri", jp: "セルフレジ", romaji: "Serufureji", id: "Mesin kasir mandiri (scan barcode & bayar sendiri)", audio: "せるふれじ" },
          { tag: "Tunai", badge: "Kertas/Koin", jp: "現金[げんきん]", romaji: "Genkin", id: "Uang tunai (beberapa kasir mandiri bertanda khusus non-tunai)", audio: "げんきん" },
          { tag: "IC Card", badge: "Tap HP", jp: "電子[でんし]マネー（Suica・PASMO）", romaji: "Denshi manee", id: "Kartu IC fisik atau digital di HP tinggal tap di mesin", audio: "でんしまねー、すいか、ぱすも" },
          { tag: "QR", badge: "Scan", jp: "コード決済[けっさい]（PayPay など）", romaji: "Koodo kessai", id: "Pembayaran kode QR populer (PayPay, d-barai, Rakuten Pay)", audio: "こーどけっさい、ぺいぺいなど" },
          { tag: "Kantong", badge: "¥3–¥5", jp: "レジ袋[ぶくろ] ¥3–¥5", romaji: "Rejibukuro 3-5 en", id: "Harga kantong plastik standar di konbini & supermarket", audio: "れじぶくろ、さんからごえん" }
        ]
      }
    ],
    lifeTips: [
      {
        title: "Uang Kertas Baru Jepang (2024–2026) & Koin",
        body: "Sejak pertengahan 2024, Jepang mengedarkan seri uang kertas baru: ¥10.000 (Eiichi Shibusawa), ¥5.000 (Umeko Tsuda), dan ¥1.000 (Shibasaburo Kitasato). Uang kertas lama tetap sah dipakai, meski beberapa mesin tiket atau じどうはんばいき tua kadang belum mengenali seri baru."
      },
      {
        title: "Pembayaran Elektronik, QR & IC Digital di HP",
        body: "Belanja di Jepang modern jauh lebih cepat memakai Suica/PASMO digital (di dompet HP) maupun aplikasi QR seperti PayPay. Di kota besar, hampir semua konbini, mal, dan restoran berantai mendukungnya—tetapi tetap simpan sedikit uang tunai untuk kedai ramen kecil atau kuil."
      },
      {
        title: "Kisaran Harga Harian & Trik Hemat Malam",
        body: "Di tahun 2025–2026, kisaran harga di konbini umumnya ¥160–¥220 untuk onigiri, ¥550–¥750 untuk bento, dan ¥120–¥170 untuk botol teh. Menjelang tutup di supermarket, pantau bagian bento dengan stiker はんがく (setengah harga) untuk menghemat biaya makan."
      }
    ],
    quiz: [
      {
        prompt: "Di supermarket, kamu ingin memesan daging cincang sebanyak 200 gram. Ungkapan yang tepat adalah…",
        audio: "ひきにくにひゃくぐらむください",
        options: [
          "ひきにく、200えんです。",
          "ひきにくを、200グラムください。",
          "ひきにくは、なんがいですか？",
          "ひきにくを、あたためますか？"
        ],
        optionRomajis: [
          "Hikiniku, nihyaku-en desu.",
          "Hikiniku o, nihyakuguramu kudasai.",
          "Hikiniku wa, nangai desu ka?",
          "Hikiniku o, atatamemasu ka?"
        ],
        answer: 1,
        explain: "Gunakan pola (Barang) を (Berat) グラム ください saat membeli barang timbangan."
      },
      {
        prompt: "Kasir konbini bertanya: こちら、あたためますか？ Kamu memang ingin bento itu dihangatkan. Jawabanmu adalah…",
        audio: "はい、おねがいします",
        options: [
          "いいえ、ちか1かいです。",
          "はい、おねがいします。",
          "はんがくですね。",
          "ここでおります。"
        ],
        optionRomajis: [
          "Iie, chika ikkai desu.",
          "Hai, onegaishimasu.",
          "Hangaku desu ne.",
          "Koko de orimasu."
        ],
        answer: 1,
        explain: "あたためますか？ artinya 'apakah mau dihangatkan?'. Jawab はい、おねがいします jika iya."
      },
      {
        prompt: "Kamu melihat stiker bertuliskan はんがく pada bento seharga label awal ¥600. Harga sebelum pajak menjadi…",
        audio: "はんがく",
        options: [
          "¥540",
          "¥480",
          "¥300",
          "¥660"
        ],
        optionRomajis: [
          "540 en",
          "480 en",
          "300 en",
          "660 en"
        ],
        answer: 2,
        explain: "はんがく artinya setengah harga (diskon 50%), sehingga ¥600 menjadi ¥300."
      },
      {
        prompt: "Di depan area pembayaran tertera セルフレジ (キャッシュレスせんよう). Artinya…",
        audio: "せるふれじ、きゃっしゅれすせんよう",
        options: [
          "Kasir khusus uang kertas lama",
          "Kasir mandiri khusus pembayaran non-tunai (QR/IC/kartu)",
          "Meja pembungkusan hadiah gratis",
          "Loket pengembalian pajak wisata"
        ],
        optionRomajis: [
          "Kasir khusus uang kertas lama",
          "Kasir mandiri khusus pembayaran non-tunai (QR/IC/kartu)",
          "Meja pembungkusan hadiah gratis",
          "Loket pengembalian pajak wisata"
        ],
        answer: 1,
        explain: "セルフレジ berarti scan dan bayar sendiri, dan キャッシュレスせんよう artinya hanya menerima metode non-tunai seperti PayPay, Suica/PASMO, atau kartu."
      },
      {
        prompt: "Perbedaan arti label ぜいこみ dan ぜいぬき adalah…",
        audio: "ぜいこみとぜいぬき",
        options: [
          "ぜいこみ = harga diskon; ぜいぬき = harga normal",
          "ぜいこみ = sudah termasuk pajak; ぜいぬき = belum termasuk pajak",
          "ぜいこみ = bayar QR; ぜいぬき = bayar tunai",
          "ぜいこみ = makan di tempat; ぜいぬき = bawa pulang"
        ],
        optionRomajis: [
          "Zeikomi = harga diskon; zeinuki = harga normal",
          "Zeikomi = sudah termasuk pajak; zeinuki = belum termasuk pajak",
          "Zeikomi = bayar QR; zeinuki = bayar tunai",
          "Zeikomi = makan di tempat; zeinuki = bawa pulang"
        ],
        answer: 1,
        explain: "ぜいこみ sudah memasukkan pajak konsumsi ke harga tertera, sedangkan ぜいぬき belum."
      }
    ]
  };

  /* =========================================================================
   * BAB 17 — たのしかったです (Can-do 71–75)
   * ========================================================================= */
  L[17] = {
    dialogs: [
      {
        title: "Dialog 1 · Cerita Akhir Pekan di Tempat Kerja",
        context: "Senin pagi saat istirahat, Hana dan Fajar saling bercerita tentang kegiatan akhir pekan mereka.",
        lines: [
          {
            speaker: "Hana",
            jp: "ファジャルさん、しゅうまつは なにをしましたか？",
            romaji: "Fajaru-san, shuumatsu wa nani o shimashita ka?",
            id: "Fajar, akhir pekan kemarin kamu melakukan apa?",
            audio: "ふぁじゃるさん、しゅうまつは なにをしましたか？"
          },
          {
            speaker: "Fajar",
            jp: "ともだちとすいぞくかんへいきました。そのあと、たいやきをたべました。",
            romaji: "Tomodachi to suizokukan e ikimashita. Sono ato, taiyaki o tabemashita.",
            id: "Saya pergi ke akuarium bersama teman. Setelah itu, makan taiyaki.",
            audio: "ともだちとすいぞくかんへいきました。そのあと、たいやきをたべました。"
          },
          {
            speaker: "Hana",
            jp: "わあ、いいですね！どうでしたか？",
            romaji: "Waa, ii desu ne! Dou deshita ka?",
            id: "Wah, asyik sekali! Bagaimana kesannya?",
            audio: "わあ、いいですね！どうでしたか？"
          },
          {
            speaker: "Fajar",
            jp: "とてもたのしかったです！イルカショーがすごかったですよ。",
            romaji: "Totemo tanoshikatta desu! Iruka shoo ga sugokatta desu yo.",
            id: "Sangat menyenangkan! Pertunjukan lumba-lumbanya keren sekali.",
            audio: "とてもたのしかったです！いるかしょーがすごかったですよ。"
          }
        ]
      },
      {
        title: "Dialog 2 · Ungkap Kesan Liburan di Akhir Pekan",
        context: "Fajar balik bertanya kepada Hana tentang liburannya yang ternyata hanya santai di rumah dan ke manga-kissa.",
        lines: [
          {
            speaker: "Fajar",
            jp: "ハナさんは、どうでしたか？",
            romaji: "Hana-san wa, dou deshita ka?",
            id: "Kalau Hana, akhir pekannya bagaimana?",
            audio: "はなさんは、どうでしたか？"
          },
          {
            speaker: "Hana",
            jp: "どようびはあめでしたから、マンガきっさへいきました。",
            romaji: "Doyoubi wa ame deshita kara, mangakissa e ikimashita.",
            id: "Karena Sabtu hujan, saya pergi ke manga-kissa (kafe komik).",
            audio: "どようびはあめでしたから、まんがきっさへいきました。"
          },
          {
            speaker: "Fajar",
            jp: "しずかでしたか？",
            romaji: "Shizuka deshita ka?",
            id: "Apakah suasananya tenang?",
            audio: "しずかでしたか？"
          },
          {
            speaker: "Hana",
            jp: "はい、しずかでゆっくりできました。でも、ちょっとつかれました。",
            romaji: "Hai, shizuka de yukkuri dekimashita. Demo, chotto tsukaremashita.",
            id: "Ya, tenang dan bisa bersantai. Tapi, sedikit capek juga sih.",
            audio: "はい、しずかでゆっくりできました。でも、ちょっとつかれました。"
          }
        ]
      },
      {
        title: "Dialog 3 · Meminta Tolong Foto Bareng Keluarga",
        context: "Di halaman museum, Fajar bertemu keluarga teman dan berfoto bersama sebagai kenang-kenangan.",
        lines: [
          {
            speaker: "Fajar",
            jp: "すみません、しゃしんをとってくれますか？",
            romaji: "Sumimasen, shashin o totte kuremasu ka?",
            id: "Permisi, boleh tolong fotokan kami?",
            audio: "すみません、しゃしんをとってくれますか？"
          },
          {
            speaker: "Pengunjung",
            jp: "はい、いいですよ！いきますよ。はい、チーズ！",
            romaji: "Hai, ii desu yo! Ikimasu yo. Hai, chiizu!",
            id: "Ya, boleh! Siap ya. Satu, dua, senyum!",
            audio: "はい、いいですよ！いきますよ。はい、ちーず！"
          },
          {
            speaker: "Fajar",
            jp: "ありがとうございます！これは、ぼくのちちとははです。",
            romaji: "Arigatou gozaimasu! Kore wa, boku no chichi to haha desu.",
            id: "Terima kasih! (Saat menunjukkan foto lain) Ini ayah dan ibu saya.",
            audio: "ありがとうございます！これは、ぼくのちちとははです。"
          },
          {
            speaker: "Hana",
            jp: "いいしゃしん！みんな、たのしそうですね。",
            romaji: "Ii shashin! Minna, tanoshisou desu ne.",
            id: "Foto yang bagus! Semuanya kelihatan senang sekali, ya.",
            audio: "いいしゃしん！みんな、たのしそうですね。"
          }
        ]
      }
    ],
    phrases: [
      { jp: "しゅうまつは、なにをしましたか？", romaji: "Shuumatsu wa, nani o shimashita ka?", id: "Akhir pekan kemarin melakukan apa?", audio: "しゅうまつは、なにをしましたか？" },
      { jp: "とてもたのしかったです！", romaji: "Totemo tanoshikatta desu!", id: "Sangat menyenangkan!", audio: "とてもたのしかったです！" },
      { jp: "おいしかったです", romaji: "Oishikatta desu", id: "Rasanya enak sekali (lampau)", audio: "おいしかったです" },
      { jp: "ちょっとつかれました", romaji: "Chotto tsukaremashita", id: "Agak capek sedikit", audio: "ちょっとつかれました" },
      { jp: "しずかでした", romaji: "Shizuka deshita", id: "Suasananya tenang (lampau)", audio: "しずかでした" },
      { jp: "しゃしんをとってもいいですか？", romaji: "Shashin o totte mo ii desu ka?", id: "Boleh foto di sini?", audio: "しゃしんをとってもいいですか？" },
      { jp: "はい、チーズ！", romaji: "Hai, chiizu!", id: "Ayo senyum! (aba-aba foto)", audio: "はい、ちーず！" },
      { jp: "いま、いえにつきました！", romaji: "Ima, ie ni tsukimashita!", id: "Sekarang sudah sampai rumah!", audio: "いま、いえにつきました！" }
    ],
    grammarNotes: [
      {
        title: "Bentuk Lampau Kata Kerja: 〜ました / 〜ませんでした",
        formula: "Positif: 〜ました / Negatif: 〜ませんでした",
        explain: "Untuk menceritakan aktivitas akhir pekan atau kemarin, ubah akhiran kata kerja sopan dari 〜ます menjadi 〜ました (dilakukan) atau 〜ませんでした (tidak dilakukan).",
        examples: [
          { jp: "えいがをみました。", romaji: "Eiga o mimashita.", id: "Saya sudah menonton film.", audio: "えいがをみました。" },
          { jp: "どこにもいきませんでした。", romaji: "Doko ni mo ikimasen deshita.", id: "Saya tidak pergi ke mana-mana.", audio: "どこにもいきませんでした。" }
        ]
      },
      {
        title: "Bentuk Lampau Kata Sifat: 〜かったです vs 〜でした",
        formula: "Kata sifat い → buang い + かったです / Kata sifat な → + でした",
        explain: "Ini pola inti untuk mengungkap kesan pengalaman yang sudah selesai: たのしい → たのしかったです (menyenangkan), おいしい → おいしかったです (enak), きれい → きれいでした (indah).",
        examples: [
          { jp: "すいぞくかんは、たのしかったです。", romaji: "Suizokukan wa, tanoshikatta desu.", id: "Akuariumnya menyenangkan.", audio: "すいぞくかんは、たのしかったです。" },
          { jp: "りょうりは、おいしかったです。", romaji: "Ryouri wa, oishikatta desu.", id: "Masakannya enak sekali.", audio: "りょうりは、おいしかったです。" }
        ]
      },
      {
        title: "Meminta Tolong Foto: 〜て くれますか？",
        formula: "しゃしんを とって くれますか？ (boleh tolong fotokan?)",
        explain: "Saat meminta orang lain mengambilkan foto rombongan, tambahkan くれますか setelah bentuk-て とって. Bila ingin meminta izin memotret tempat/barang, gunakan とってもいいですか？",
        examples: [
          { jp: "すみません、1まいとってくれますか？", romaji: "Sumimasen, ichimai totte kuremasu ka?", id: "Permisi, boleh tolong ambilkan satu foto?", audio: "すみません、いちまいとってくれますか？" },
          { jp: "ここでしゃしんをとってもいいですか？", romaji: "Koko de shashin o totte mo ii desu ka?", id: "Boleh berfoto di sini?", audio: "ここでしゃしんをとってもいいですか？" }
        ]
      }
    ],
    realWorldCards: [
      {
        title: "Tabel Tarif Fasilitas Umum (入場料[にゅうじょうりょう]・料金表[りょうきんひょう])",
        kind: "Papan Tarif Museum / Wisata",
        layout: "menu",
        keepKanji: true,
        note: "Contoh tabel tiket masuk akuarium, museum, atau kebun binatang di Jepang. Cek hari tutup rutinnya sebelum berangkat!",
        lines: [
          { tag: "Judul", badge: "Tiket", jp: "入場料[にゅうじょうりょう]", romaji: "Nyuujouryou", id: "Biaya tiket masuk fasilitas", audio: "にゅうじょうりょう" },
          { tag: "Dewasa", badge: "¥1,800", jp: "大人[おとな]", romaji: "Otona", id: "Tarif umum dewasa (18 tahun ke atas)", audio: "おとな、せんはっぴゃくえん" },
          { tag: "Pelajar", badge: "¥1,000", jp: "高校生[こうこうせい]", romaji: "Koukousei", id: "Tarif siswa SMA (biasanya perlu kartu pelajar)", audio: "こうこうせい、せんえん" },
          { tag: "Anak", badge: "¥500", jp: "子供[こども]", romaji: "Kodomo", id: "Tarif anak-anak SD/SMP", audio: "こども、ごひゃくえん" },
          { tag: "Gratis", badge: "¥0", jp: "無料[むりょう]", romaji: "Muryou", id: "Gratis (misal balita atau hari gratis museum)", audio: "むりょう" },
          { tag: "Jadwal", badge: "Tutup", jp: "休館日[きゅうかんび]：月曜[げつよう]", romaji: "Kyuukanbi: Getsuyou", id: "Hari tutup gedung rutin (banyak museum tutup Senin)", audio: "きゅうかんび、げつようび" }
        ]
      },
      {
        title: "Chat Selesai Pulang (かえったよ！)",
        kind: "Chat LINE / Stiker",
        layout: "stickers",
        note: "Di Jepang, memberi kabar singkat lewat chat setelah pulang bersama teman merupakan kebiasaan sopan agar teman tahu kamu tiba dengan selamat.",
        lines: [
          { tag: "Tiba", jp: "いま、いえに つきました！", romaji: "Ima, ie ni tsukimashita!", id: "Sekarang sudah sampai rumah dengan selamat!", audio: "いま、いえにつきました！" },
          { tag: "Makasih", jp: "きょうはありがとう！", romaji: "Kyou wa arigatou!", id: "Makasih banyak untuk hari ini!", audio: "きょうはありがとう！" },
          { tag: "Kesan", jp: "すごくたのしかったよ！", romaji: "Sugoku tanoshikatta yo!", id: "Hari ini seru dan menyenangkan banget!", audio: "すごくたのしかったよ！" },
          { tag: "Foto", jp: "しゃしん、おくりますね！", romaji: "Shashin, okurimasu ne!", id: "Fotonya nanti saya kirim, ya!", audio: "しゃしん、おくりますね！" },
          { tag: "Istirahat", jp: "おつかれさま、ゆっくりやすんでね", romaji: "Otsukaresama, yukkuri yasunde ne", id: "Terima kasih hari ini, istirahat yang cukup ya!", audio: "おつかれさま、ゆっくりやすんでね" }
        ]
      }
    ],
    lifeTips: [
      {
        title: "Jajanan Populer Saat Jalan Santai",
        body: "Di dekat kawasan wisata maupun pasar lokal, kamu sering menemukan おにぎり (nasi kepal praktis di konbini), たいやき (kue bentuk ikan berisi pasta kacang merah hangat atau custard), dan コロッケ (kroket kentang goreng renyah seharga ¥100–¥180 di toko daging lokal)."
      },
      {
        title: "Akuarium (すいぞくかん) Favorit Akhir Pekan",
        body: "Jepang memiliki banyak akuarium modern dengan pertunjukan hewan laut dan area sejuk di dalam ruangan, cocok sekali dikunjungi saat musim panas terik maupun musim hujan."
      },
      {
        title: "Manga-kissa (マンガきっさ) / Kafe Komik",
        body: "Selain tempat membaca ribuan judul komik dengan minuman ringan sepuasnya, マンガきっさ modern menyediakan bilik pribadi tenang dengan Wi-Fi cepat dan komputer. Banyak orang memakainya untuk istirahat siang atau menunggu kereta pagi."
      }
    ],
    quiz: [
      {
        prompt: "Ubah kalimat kesan 'たのしいです' menjadi bentuk lampau (untuk bercerita liburan kemarin).",
        audio: "たのしかったです",
        options: [
          "たのしいでした。",
          "たのしかったです。",
          "たのしいました。",
          "たのしでした。"
        ],
        optionRomajis: [
          "Tanoshii deshita.",
          "Tanoshikatta desu.",
          "Tanoshiimashita.",
          "Tanoshideshita."
        ],
        answer: 1,
        explain: "Kata sifat い membentuk lampau dengan mengganti い menjadi かったです (たのしい → たのしかったです)."
      },
      {
        prompt: "Pada tabel tarif museum tertulis むりょう untuk anak balita. Artinya…",
        audio: "むりょう",
        options: [
          "Tidak boleh masuk",
          "Gratis / tidak dipungut biaya",
          "Wajib beli suvenir",
          "Harus pesan dua minggu sebelumnya"
        ],
        optionRomajis: [
          "Tidak boleh masuk",
          "Gratis / tidak dipungut biaya",
          "Wajib beli suvenir",
          "Harus pesan dua minggu sebelumnya"
        ],
        answer: 1,
        explain: "むりょう berarti gratis (¥0)."
      },
      {
        prompt: "Setelah jalan-jalan bersama teman, chat apa yang paling alami dikirim saat kamu sudah tiba di kamar?",
        audio: "いま、いえにつきました",
        options: [
          "いま、いえにつきました！たのしかったです。",
          "ここは、なんばんせんですか？",
          "ひきにく200グラムください。",
          "おかいけいおねがいします。"
        ],
        optionRomajis: [
          "Ima, ie ni tsukimashita! Tanoshikatta desu.",
          "Koko wa, nanban-sen desu ka?",
          "Hikiniku nihyakuguramu kudasai.",
          "Okaikei onegaishimasu."
        ],
        answer: 0,
        explain: "いま、いえにつきました！ mengabarkan kepada teman bahwa kamu sudah sampai rumah dengan aman."
      },
      {
        prompt: "Kalimat yang tepat untuk meminta tolong orang lain mengambilkan foto bersama adalah…",
        audio: "しゃしんをとってくれますか",
        options: [
          "すみません、しゃしんをたべてくれますか？",
          "すみません、しゃしんをとってくれますか？",
          "すみません、しゃしんはいくらですか？",
          "すみません、しゃしんにつきました。"
        ],
        optionRomajis: [
          "Sumimasen, shashin o tabete kuremasu ka?",
          "Sumimasen, shashin o totte kuremasu ka?",
          "Sumimasen, shashin wa ikura desu ka?",
          "Sumimasen, shashin ni tsukimashita."
        ],
        answer: 1,
        explain: "しゃしんをとる artinya memotret. Tambahkan 〜てくれますか？ untuk meminta bantuan dengan sopan."
      },
      {
        prompt: "Di papan depan gedung museum tertulis きゅうかんび：げつようび. Artinya…",
        audio: "きゅうかんびはげつようびです",
        options: [
          "Museum buka khusus hari Senin",
          "Hari libur/tutup museum setiap Senin",
          "Diskon tiket setengah harga tiap Senin",
          "Tur khusus pelajar setiap Senin"
        ],
        optionRomajis: [
          "Museum buka khusus hari Senin",
          "Hari libur/tutup museum setiap Senin",
          "Diskon tiket setengah harga tiap Senin",
          "Tur khusus pelajar setiap Senin"
        ],
        answer: 1,
        explain: "きゅうかんび adalah hari tutup rutin gedung seperti museum, perpustakaan, atau akuarium."
      }
    ]
  };

  /* =========================================================================
   * BAB 18 — にほんで なにが したい？ (Can-do 76–79)
   * ========================================================================= */
  L[18] = {
    dialogs: [
      {
        title: "Dialog 1 · Rencana Liburan Golden Week",
        context: "Menjelang akhir April, Nadia dan rekan kerjanya membicarakan rencana liburan panjang Golden Week.",
        lines: [
          {
            speaker: "Rekan",
            jp: "ナディアさん、ゴールデンウィークは、どこかへいきますか？",
            romaji: "Nadia-san, Gooruden Wiiku wa, dokoka e ikimasu ka?",
            id: "Nadia, pas Golden Week nanti mau pergi ke suatu tempat?",
            audio: "なでぃあさん、ごーるでんうぃーくは、どこかへいきますか？"
          },
          {
            speaker: "Nadia",
            jp: "はい、しんかんせんで、きょうととはこねへいくよていです。",
            romaji: "Hai, shinkansen de, Kyouto to Hakone e iku yotei desu.",
            id: "Ya, saya berencana pergi ke Kyoto dan Hakone naik Shinkansen.",
            audio: "はい、しんかんせんで、きょうととはこねへいくよていです。"
          },
          {
            speaker: "Rekan",
            jp: "わあ、いいですね！チケットは、もうかいましたか？",
            romaji: "Waa, ii desu ne! Chiketto wa, mou kaimashita ka?",
            id: "Wah, seru sekali! Tiketnya sudah beli?",
            audio: "わあ、いいですね！ちけっとは、もうかいましたか？"
          },
          {
            speaker: "Nadia",
            jp: "はい、スマホでよやくしました。すごくたのしみです！",
            romaji: "Hai, sumaho de yoyaku shimashita. Sugoku tanoshimi desu!",
            id: "Ya, sudah saya pesan lewat HP. Tidak sabar banget!",
            audio: "はい、すまほでよやくしました。すごくたのしみです！"
          }
        ]
      },
      {
        title: "Dialog 2 · Impian di Jepang (にほんで なにが したい？)",
        context: "Saat makan siang bersama di kantin, mereka saling berbagi daftar hal yang ingin dilakukan selama tinggal di Jepang.",
        lines: [
          {
            speaker: "Rekan",
            jp: "ナディアさんは、にほんで なにが したいですか？",
            romaji: "Nadia-san wa, Nihon de nani ga shitai desu ka?",
            id: "Selama di Jepang, Nadia paling ingin melakukan apa?",
            audio: "なでぃあさんは、にほんでなにがしたいですか？"
          },
          {
            speaker: "Nadia",
            jp: "わたしは、ふじさんにのぼりたいです！あと、おんせんにもはいりたいです。",
            romaji: "Watashi wa, Fujisan ni noboritai desu! Ato, onsen ni mo hairitai desu.",
            id: "Saya ingin mendaki Gunung Fuji! Lalu, ingin berendam di onsen juga.",
            audio: "わたしは、ふじさんにのぼりたいです！あと、おんせんにもはいりたいです。"
          },
          {
            speaker: "Rekan",
            jp: "ふじさん、いいですよね。ほっかいどうで、おいしいラーメンもたべたいですね。",
            romaji: "Fujisan, ii desu yo ne. Hokkaidou de, oishii raamen mo tabetai desu ne.",
            id: "Gunung Fuji memang mantap ya. Makan ramen enak di Hokkaido juga seru, kan.",
            audio: "ふじさん、いいですよね。ほっかいどうで、おいしいらーめんもたべたいですね。"
          },
          {
            speaker: "Nadia",
            jp: "はい！しゃしんもたくさんとりたいです。",
            romaji: "Hai! Shashin mo takusan toritai desu.",
            id: "Iya! Saya juga ingin mengambil banyak sekali foto.",
            audio: "はい！しゃしんもたくさんとりたいです。"
          }
        ]
      },
      {
        title: "Dialog 3 · Cerita Wisata & Pengalaman Onsen (ろてんぶろ)",
        context: "Seusai liburan panjang, Nadia bercerita tentang pengalaman pertamanya mandi di pemandian air panas terbuka.",
        lines: [
          {
            speaker: "Rekan",
            jp: "おかえりなさい！はこねのたびは、どうでしたか？",
            romaji: "Okaerinasai! Hakone no tabi wa, dou deshita ka?",
            id: "Selamat kembali! Perjalanan ke Hakone bagaimana?",
            audio: "おかえりなさい！はこねのたびは、どうでしたか？"
          },
          {
            speaker: "Nadia",
            jp: "さいこうでした！はじめて、ろてんぶろにはいりました。",
            romaji: "Saikou deshita! Hajimete, rotenburo ni hairimashita.",
            id: "Luar biasa! Pertama kalinya saya masuk pemandian air panas terbuka (rotenburo).",
            audio: "さいこうでした！はじめて、ろてんぶろにはいりました。"
          },
          {
            speaker: "Rekan",
            jp: "やまがみえましたか？",
            romaji: "Yama ga miemashita ka?",
            id: "Apakah gunungnya kelihatan?",
            audio: "やまがみえましたか？"
          },
          {
            speaker: "Nadia",
            jp: "はい！てんきがよくて、ふじさんがきれいにみえました。きもちよかったです！",
            romaji: "Hai! Tenki ga yokute, Fujisan ga kirei ni miemashita. Kimochi yokatta desu!",
            id: "Ya! Cuacanya cerah, Gunung Fuji terlihat jelas dan indah. Rasanya nyaman sekali!",
            audio: "はい！てんきがよくて、ふじさんがきれいにみえました。きもちよかったです！"
          }
        ]
      }
    ],
    phrases: [
      { jp: "にほんで、なにがしたいですか？", romaji: "Nihon de, nani ga shitai desu ka?", id: "Di Jepang kamu ingin melakukan apa?", audio: "にほんで、なにがしたいですか？" },
      { jp: "ふじさんにのぼりたいです", romaji: "Fujisan ni noboritai desu", id: "Saya ingin mendaki Gunung Fuji", audio: "ふじさんにのぼりたいです" },
      { jp: "おんせんにはいりたいです", romaji: "Onsen ni hairitai desu", id: "Saya ingin berendam di onsen", audio: "おんせんにはいりたいです" },
      { jp: "しんかんせんにのってみたいです", romaji: "Shinkansen ni notte mitai desu", id: "Saya ingin mencoba naik Shinkansen", audio: "しんかんせんにのってみたいです" },
      { jp: "ろてんぶろは、きもちよかったです", romaji: "Rotenburo wa, kimochi yokatta desu", id: "Pemandian terbuka terasa sangat nyaman", audio: "ろてんぶろは、きもちよかったです" },
      { jp: "ゴールデンウィークがたのしみです", romaji: "Gooruden Wiiku ga tanoshimi desu", id: "Saya menantikan liburan Golden Week", audio: "ごーるでんうぃーくがたのしみです" },
      { jp: "もうよやくしました", romaji: "Mou yoyaku shimashita", id: "Sudah saya pesan / reservasi", audio: "もうよやくしました" },
      { jp: "マイナほけんしょうをもっています", romaji: "Maina hokenshou o motte imasu", id: "Saya membawa kartu asuransi terintegrasi My Number", audio: "まいなほけんしょうをもっています" }
    ],
    grammarNotes: [
      {
        title: "Menyatakan Keinginan & Impian: 〜たいです",
        formula: "Akar kata kerja (hapus ます) + たいです",
        explain: "Bentuk 〜たいです dipakai untuk mengungkapkan hal yang ingin dilakukan diri sendiri: いきます → いきたいです (ingin pergi), たべます → たべたいです (ingin makan), のぼります → のぼりたいです (ingin mendaki).",
        examples: [
          { jp: "きょうとへいきたいです。", romaji: "Kyouto e ikitai desu.", id: "Saya ingin pergi ke Kyoto.", audio: "きょうとへいきたいです。" },
          { jp: "ほんもののすしをたべたいです。", romaji: "Honmono no sushi o tabetai desu.", id: "Saya ingin makan sushi asli Jepang.", audio: "ほんもののすしをたべたいです。" }
        ]
      },
      {
        title: "Menyatakan 'Ingin Mencoba': 〜てみたいです",
        formula: "Kata kerja bentuk-て + みたいです",
        explain: "Kalau ingin menekankan pengalaman pertama yang belum pernah dicoba sebelumnya, pakai 〜てみたいです (ingin mencoba merasakan langsung).",
        examples: [
          { jp: "ろてんぶろにはいってみたいです。", romaji: "Rotenburo ni haitte mitai desu.", id: "Saya ingin mencoba berendam di rotenburo.", audio: "ろてんぶろにはいってみたいです。" },
          { jp: "きものをきてみたいです。", romaji: "Kimono o kite mitai desu.", id: "Saya ingin mencoba memakai kimono.", audio: "きものをきてみたいです。" }
        ]
      },
      {
        title: "Menyampaikan Rencana Pasti: 〜よていです",
        formula: "Kata kerja bentuk kamus + よていです",
        explain: "Untuk berbicara soal rencana liburan yang sudah tersusun (tiket atau penginapan mulai disiapkan), gunakan 〜よていです.",
        examples: [
          { jp: "なつやすみに、おおさかへいくよていです。", romaji: "Natsuyasumi ni, Oosaka e iku yotei desu.", id: "Saat liburan musim panas, saya berencana pergi ke Osaka.", audio: "なつやすみに、おおさかへいくよていです。" },
          { jp: "あさ、7じのでんしゃにのるよていです。", romaji: "Asa, shichiji no densha ni noru yotei desu.", id: "Pagi hari saya berencana naik kereta jam 7.", audio: "あさ、しちじのでんしゃにのるよていです。" }
        ]
      }
    ],
    realWorldCards: [
      {
        title: "Postingan Perjalanan SNS (たびのとうこう)",
        kind: "Postingan SNS",
        layout: "sns",
        note: "Contoh gaya tulisan santai di media sosial Jepang saat membagikan momen liburan singkat. Kosakatanya ringkas dan penuh rasa syukur!",
        lines: [
          { tag: "Lokasi", badge: "はこね", jp: "ゴールデンウィークは、はこねにいきました！", romaji: "Gooruden Wiiku wa, Hakone ni ikimashita!", id: "Golden Week kali ini pergi ke Hakone!", audio: "ごーるでんうぃーくは、はこねにいきました！" },
          { tag: "Aktivitas", badge: "おんせん", jp: "はじめて、ろてんぶろにはいりました。さいこう！", romaji: "Hajimete, rotenburo ni hairimashita. Saikou!", id: "Pertama kali masuk rotenburo. Mantap banget!", audio: "はじめて、ろてんぶろにはいりました。さいこう！" },
          { tag: "Pemandangan", badge: "ふじさん", jp: "てんきがよくて、ふじさんがきれいにみえました。", romaji: "Tenki ga yokute, Fujisan ga kirei ni miemashita.", id: "Cuacanya cerah, Gunung Fuji terlihat indah sekali.", audio: "てんきがよくて、ふじさんがきれいにみえました。" },
          { tag: "Tagar", badge: "SNS", jp: "#にほんりょこう #おんせん #たのしかった", romaji: "#nihonryokou #onsen #tanoshikatta", id: "#WisataJepang #Onsen #Menyenangkan", audio: "にほんりょこう、おんせん、たのしかった" }
        ]
      },
      {
        title: "Rambu Pemandian Onsen (温泉[おんせん]サイン)",
        kind: "Rambu Pemandian Umum",
        layout: "signs",
        keepKanji: true,
        note: "Sangat wajib dihafal sebelum masuk pemandian air panas atau sento agar tidak keliru masuk ruangan! Biasanya tirai biru untuk pria dan merah untuk wanita.",
        lines: [
          { tag: "Pria", jp: "男湯[おとこゆ]", romaji: "Otokoyu", id: "Area pemandian pria (tirai biru / abu-abu)", audio: "おとこゆ" },
          { tag: "Wanita", jp: "女湯[おんなゆ]", romaji: "Onnayu", id: "Area pemandian wanita (tirai merah / oranye)", audio: "おんなゆ" },
          { tag: "Outdoor", jp: "露天風呂[ろてんぶろ]", romaji: "Rotenburo", id: "Kolam pemandian air panas ruang terbuka", audio: "ろてんぶろ" },
          { tag: "Loket", jp: "受付[うけつけ]", romaji: "Uketsuke", id: "Meja resepsionis / pembayaran tiket masuk", audio: "うけつけ" },
          { tag: "Ruang Ganti", jp: "脱衣所[だついじょ]", romaji: "Datsuijo", id: "Ruang melepas pakaian & loker penyimpanan", audio: "だついじょ" }
        ]
      }
    ],
    lifeTips: [
      {
        title: "Golden Week (akhir April – awal Mei)",
        body: "Golden Week adalah rangkaian beberapa hari libur nasional yang berdekatan. Tiket Shinkansen, pesawat, dan hotel jauh lebih cepat penuh serta lebih mahal—sebaiknya pesan tiket 1 bulan sebelumnya bila ingin bepergian."
      },
      {
        title: "Shinkansen: Cepat, Nyaman, & Reservasi Online",
        body: "Kereta peluru しんかんせん menghubungkan kota besar seperti Tokyo, Kyoto, dan Osaka dalam waktu sekitar 2–2,5 jam. Untuk barang bawaan/koper berukuran besar, beberapa rute mewajibkan reservasi kursi khusus bagasi."
      },
      {
        title: "Musim Mendaki Gunung Fuji",
        body: "Jalur pendakian resmi Gunung Fuji biasanya hanya dibuka sekitar bulan Juli hingga awal September. Di luar musim tersebut, mendaki ke puncak dilarang demi keselamatan karena salju dan badai es. Periksa aturan reservasi online dan batas biaya masuk terbaru sebelum berangkat."
      },
      {
        title: "Etiket Dasar Masuk Onsen",
        body: "Sebelum berendam di kolam utama, wajib membilas dan mencuci tubuh dengan sabun sampai bersih di area pancuran duduk. Dilarang memakai baju renang, dan handuk kecil tidak boleh dicelupkan ke air kolam. Jika memiliki tato, cek aturan fasilitas terlebih dahulu (sebagian menyediakan stiker penutup atau onsen privat)."
      },
      {
        title: "Catatan Modern: マイナほけんしょう (2025–2026)",
        body: "Bagi kamu yang tinggal atau bekerja di Jepang dengan asuransi kesehatan publik, sistem kartu asuransi kertas lama secara bertahap terintegrasi ke マイナほけんしょう (kartu My Number yang didaftarkan sebagai kartu asuransi kesehatan). Saat bepergian jauh ke luar kota, sebaiknya tetap membawa マイナほけんしょう atau dokumen konfirmasi asuransi resmi agar urusan ke klinik/rumah sakit darurat berjalan lancar."
      }
    ],
    quiz: [
      {
        prompt: "Cara mengatakan 'Saya ingin mendaki Gunung Fuji' dalam bahasa Jepang yang benar adalah…",
        audio: "ふじさんにのぼりたいです",
        options: [
          "ふじさんに、のぼりますした。",
          "ふじさんに、のぼりたいです。",
          "ふじさんを、のぼりませんです。",
          "ふじさんへ、のぼりでした。"
        ],
        optionRomajis: [
          "Fujisan ni, noborimasushita.",
          "Fujisan ni, noboritai desu.",
          "Fujisan o, noborimasen desu.",
          "Fujisan e, noborideshita."
        ],
        answer: 1,
        explain: "Pola akar kata kerja (hapus ます) + たいです menyatakan keinginan pribadi."
      },
      {
        prompt: "Di depan pintu pemandian onsen terdapat tirai biru bertuliskan おとこゆ. Artinya pintu itu untuk…",
        audio: "おとこゆ",
        options: [
          "Ruang ganti keluarga",
          "Area pemandian pria",
          "Area pemandian wanita",
          "Loket penyewaan handuk"
        ],
        optionRomajis: [
          "Ruang ganti keluarga",
          "Area pemandian pria",
          "Area pemandian wanita",
          "Loket penyewaan handuk"
        ],
        answer: 1,
        explain: "おとこゆ adalah pemandian pria, sedangkan おんなゆ adalah pemandian wanita."
      },
      {
        prompt: "Apa arti istilah ろてんぶろ yang sering muncul di ulasan penginapan Jepang?",
        audio: "ろてんぶろ",
        options: [
          "Kamar makan ala prasmanan",
          "Kolam pemandian air panas di ruang terbuka",
          "Tiket terusan bus kota",
          "Ruang tunggu Shinkansen"
        ],
        optionRomajis: [
          "Kamar makan ala prasmanan",
          "Kolam pemandian air panas di ruang terbuka",
          "Tiket terusan bus kota",
          "Ruang tunggu Shinkansen"
        ],
        answer: 1,
        explain: "ろてんぶろ adalah pemandian air panas outdoor sehingga pengunjung bisa menikmati pemandangan alam."
      },
      {
        prompt: "Sebelum masuk ke kolam air panas bersama (おんせん), aturan terpenting adalah…",
        audio: "からだをきれいにあらいます",
        options: [
          "Wajib memakai sepatu lari bersih",
          "Mencuci dan membilas badan sampai bersih di area pancuran terlebih dahulu",
          "Mencelupkan handuk besar langsung ke kolam utama",
          "Menyimpan sabun di dalam kolam"
        ],
        optionRomajis: [
          "Wajib memakai sepatu lari bersih",
          "Mencuci dan membilas badan sampai bersih di area pancuran terlebih dahulu",
          "Mencelupkan handuk besar langsung ke kolam utama",
          "Menyimpan sabun di dalam kolam"
        ],
        answer: 1,
        explain: "Kolam onsen dipakai bersama hanya untuk berendam dalam kondisi tubuh sudah bersih."
      },
      {
        prompt: "Saat tinggal di Jepang dan bepergian jauh (2025–2026), kartu asuransi terintegrasi yang praktis dibawa jika mendadak harus ke klinik adalah…",
        audio: "まいなほけんしょう",
        options: [
          "カードキー",
          "マイナほけんしょう",
          "レシート",
          "コインロッカー"
        ],
        optionRomajis: [
          "Kaadokii",
          "Maina hokenshou",
          "Reshiito",
          "Koin rokkaa"
        ],
        answer: 1,
        explain: "マイナほけんしょう adalah kartu My Number yang telah terintegrasi sebagai kartu asuransi kesehatan publik Jepang."
      }
    ]
  };
})(window);
