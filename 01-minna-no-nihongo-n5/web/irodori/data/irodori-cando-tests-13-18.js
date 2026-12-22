/* Irodori A1 — Bank Uji Can-do Gelombang 3 (Bab 13–18 / Can-do 52–79) */
(function () {
  "use strict";
  const tests = {
    "52": {
      candoNo: "52",
      lesson: 13,
      items: [
        {
          id: "c52-a",
          type: "audio-choice",
          instruction: "Dengarkan percakapan di stasiun. Peron nomor berapa yang menuju Shibuya?",
          scenario: "Kamu berada di Stasiun Shinjuku dan ingin tahu peron berapa yang menuju Shibuya. Seorang petugas menjawab pertanyaanmu.",
          audio: "すみません。しぶやいきはなんばんせんですか。しぶやいきはよんばんせんですよ。",
          options: ["よんばんせん", "さんばんせん", "ろくばんせん", "いちばんせん"],
          optionRomajis: ["Yonban-sen", "Sanban-sen", "Rokuban-sen", "Ichiban-sen"],
          answer: 0,
          explain: "Petugas menyebut よんばんせん, yaitu jalur nomor 4. Jadi kereta menuju Shibuya berangkat dari jalur 4."
        },
        {
          id: "c52-b",
          type: "type-answer",
          instruction: "Tulis pertanyaan yang sesuai dengan situasi berikut.",
          scenario: "Kamu berdiri di depan sebuah bus di halte. Kamu ingin memastikan bus itu benar-benar menuju bandara.",
          prompt: "Tanyakan dengan sopan: 'Apakah bus ini pergi ke bandara?'",
          accepted: ["このばすはくうこうにいきますか", "このばすは、くうこうにいきますか", "このばすはくうこうにいきますか？", "このバスはくうこうにいきますか"],
          answer: "このばすはくうこうにいきますか",
          answerRomaji: "Kono basu wa kuukou ni ikimasu ka?",
          explain: "Pola この + kendaraan + は + tujuan + にいきますか？ dipakai untuk memastikan tujuan bus atau kereta. この harus menempel langsung pada kata benda."
        }
      ]
    },
    "53": {
      candoNo: "53",
      lesson: 13,
      items: [
        {
          id: "c53-a",
          type: "audio-choice",
          instruction: "Dengarkan pengumuman di dalam kereta. Stasiun berikutnya adalah…",
          scenario: "Di dalam kereta, kamu mendengar pengumuman stasiun. Kamu ingin memastikan stasiun berikutnya.",
          audio: "まもなく、しんじゅく、しんじゅくです。おでぐちはみぎがわです。",
          options: ["しんじゅく", "しぶや", "よよぎ", "うえの"],
          optionRomajis: ["Shinjuku", "Shibuya", "Yoyogi", "Ueno"],
          answer: 0,
          explain: "Pengumuman menyebut まもなく、しんじゅく、しんじゅくです, artinya 'sebentar lagi tiba di Shinjuku'."
        },
        {
          id: "c53-b",
          type: "type-answer",
          instruction: "Tulis pertanyaan yang sesuai dengan situasi berikut.",
          scenario: "Kamu terbangun di dalam kereta dan tidak tahu sudah sampai stasiun mana. Kamu bertanya kepada penumpang di sebelah.",
          prompt: "Tanyakan: 'Permisi, sekarang ini di stasiun mana?'",
          accepted: ["すみませんいまここはどこですか", "すみません、いまここはどこですか", "ここはどこですか", "いまどこですか"],
          answer: "すみませんいまここはどこですか",
          answerRomaji: "Sumimasen, ima koko wa doko desu ka?",
          explain: "ここはどこですか dipakai untuk menanyakan tempat sekarang. Kata いま memperjelas 'sekarang', dan すみません di awal membuat pertanyaan lebih sopan."
        }
      ]
    },
    "54": {
      candoNo: "54",
      lesson: 13,
      items: [
        {
          id: "c54-a",
          type: "audio-choice",
          instruction: "Dengarkan percakapan. Berapa lama perjalanan ke kantor?",
          scenario: "Kamu bertanya kepada rekan kerja tentang cara dia pergi ke kantor dan berapa lama waktunya.",
          audio: "かいしゃまでどうやってきますか。でんしゃで、それからあるいて、いちじかんぐらいかかります。",
          options: ["さんじゅっぷん", "いちじかん", "いちじかんはん", "にじかん"],
          optionRomajis: ["Sanjuppun", "Ichijikan", "Ichijikan-han", "Nijikan"],
          answer: 1,
          explain: "Rekan kerja berkata いちじかんぐらいかかります, artinya 'kira-kira satu jam'. Jadi jawabannya いちじかん."
        },
        {
          id: "c54-b",
          type: "type-answer",
          instruction: "Tulis pertanyaan yang sesuai dengan situasi berikut.",
          scenario: "Kamu ingin tahu lama perjalanan dari stasiun ke balai kota sebelum berangkat.",
          prompt: "Tanyakan: 'Dari stasiun ke balai kota kira-kira berapa lama?'",
          accepted: ["えきからしやくしょまでどのぐらいかかりますか", "えきからしやくしょまでどのくらいかかりますか", "えきからしやくしょまでどのぐらいかかりますか？", "しやくしょまでどのぐらいかかりますか"],
          answer: "えきからしやくしょまでどのぐらいかかりますか",
          answerRomaji: "Eki kara shiyakusho made dono gurai kakarimasu ka?",
          explain: "どのぐらい (atau どのくらい) + かかりますか menanyakan lama waktu. Pola から…まで menandai rentang dari stasiun sampai balai kota."
        }
      ]
    },
    "55": {
      candoNo: "55",
      lesson: 13,
      items: [
        {
          id: "c55-a",
          type: "audio-choice",
          instruction: "Dengarkan petunjuk rute. Di stasiun mana kamu harus turun dari kereta?",
          scenario: "Seorang petugas menjelaskan rute ke balai kota. Kamu mendengarkan dengan saksama.",
          audio: "しんみなとえきででんしゃをおりてください。それから、きたぐちから12ばんのばすにのります。",
          options: ["しんみなとえき", "とうきょうえき", "きたぐち", "しやくしょ"],
          optionRomajis: ["Shin-Minato-eki", "Toukyou-eki", "Kitaguchi", "Shiyakusho"],
          answer: 0,
          explain: "Petugas berkata しんみなとえきででんしゃをおりてください. Jadi turun di Stasiun Shin-Minato, lalu pindah ke bus nomor 12 dari pintu utara."
        },
        {
          id: "c55-b",
          type: "type-answer",
          instruction: "Tulis pertanyaan yang sesuai dengan situasi berikut.",
          scenario: "Kamu belum tahu jalan ke balai kota dan bertanya kepada petugas stasiun.",
          prompt: "Tanyakan: 'Dari sini ke balai kota bagaimana cara perginya?'",
          accepted: ["ここからしやくしょまでどうやっていきますか", "ここからしやくしょまでどうやっていきますか？", "しやくしょまでどうやっていきますか", "しやくしょへはどうやっていきますか"],
          answer: "ここからしやくしょまでどうやっていきますか",
          answerRomaji: "Koko kara shiyakusho made dou yatte ikimasu ka?",
          explain: "どうやって + いきますか menanyakan cara pergi. Pola から…まで menunjukkan dari titik awal sampai tujuan."
        }
      ]
    },
    "56": {
      candoNo: "56",
      lesson: 13,
      items: [
        {
          id: "c56-a",
          type: "reading-choice",
          instruction: "Baca papan petunjuk stasiun berikut, lalu jawab pertanyaan.",
          materialTitle: "あんないひょうじ・えきのサイン",
          materialLines: [
            { jp: "入口[いりぐち]　→　ホーム", romaji: "Iriguchi → hoomu", id: "Pintu masuk → peron" },
            { jp: "出口[でぐち]　←　かいさつ", romaji: "Deguchi ← kaisatsu", id: "Pintu keluar ← gerbang tiket" },
            { jp: "乗[の]り換[か]え　→　3番線[ばんせん]", romaji: "Norikae → sanban-sen", id: "Pindah jalur → jalur 3" },
            { jp: "切符[きっぷ]うりば　1階[いっかい]", romaji: "Kippu uriba ikkai", id: "Tempat penjualan tiket, lantai 1" }
          ],
          question: "Kamu ingin pindah ke jalur kereta lain. Rambu mana yang harus kamu ikuti?",
          options: ["のりかえ", "でぐち", "きっぷ", "いりぐち"],
          optionRomajis: ["Norikae", "Deguchi", "Kippu", "Iriguchi"],
          answer: 0,
          explain: "のりかえ berarti pindah jalur kereta atau bus. Rambu ini mengarah ke jalur 3."
        },
        {
          id: "c56-b",
          type: "reading-choice",
          instruction: "Baca papan jalur kereta berikut, lalu jawab pertanyaan.",
          materialTitle: "ホームのあんない",
          materialLines: [
            { jp: "1番線[ばんせん]　しんじゅく方面[ほうめん]", romaji: "Ichiban-sen Shinjuku houmen", id: "Jalur 1, arah Shinjuku" },
            { jp: "2番線[ばんせん]　うえの方面[ほうめん]", romaji: "Niban-sen Ueno houmen", id: "Jalur 2, arah Ueno" },
            { jp: "3番線[ばんせん]　よこはま方面[ほうめん]", romaji: "Sanban-sen Yokohama houmen", id: "Jalur 3, arah Yokohama" },
            { jp: "4番線[ばんせん]　くうこう方面[ほうめん]", romaji: "Yonban-sen kuukou houmen", id: "Jalur 4, arah bandara" }
          ],
          question: "Kereta ke Ueno berangkat dari jalur nomor berapa?",
          options: ["いちばんせん", "にばんせん", "さんばんせん", "よんばんせん"],
          optionRomajis: ["Ichiban-sen", "Niban-sen", "Sanban-sen", "Yonban-sen"],
          answer: 1,
          explain: "Papan menunjukkan 2ばんせん うえのほうめん, artinya jalur 2 adalah arah Ueno. Jadi jawabannya にばんせん."
        }
      ]
    },
    "57": {
      candoNo: "57",
      lesson: 14,
      items: [
        {
          id: "c57-a",
          type: "audio-choice",
          instruction: "Dengarkan percakapan. Di mana ATM berada?",
          scenario: "Di stasiun, kamu mencari ATM dan bertanya kepada petugas.",
          audio: "すみません。えーてぃーえむはどこですか。このさきのコンビニのなかにありますよ。",
          options: ["Di dalam minimarket di depan sana", "Di depan gerbang tiket", "Di lantai 5", "Di samping toilet"],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "Petugas berkata このさきのコンビニのなかにあります, artinya ATM berada di dalam minimarket yang ada di depan sana."
        },
        {
          id: "c57-b",
          type: "type-answer",
          instruction: "Tulis pertanyaan yang sesuai dengan situasi berikut.",
          scenario: "Kamu berada di mal dan perlu ke toilet. Kamu bertanya kepada petugas informasi.",
          prompt: "Tanyakan dengan sopan: 'Toilet ada di mana?'",
          accepted: ["おてあらいはどこですか", "すみませんおてあらいはどこですか", "おてあらいはどこですか？", "といれはどこですか"],
          answer: "おてあらいはどこですか",
          answerRomaji: "Otearai wa doko desu ka?",
          explain: "おてあらい adalah sebutan sopan untuk toilet. Pola N はどこですか menanyakan letak sesuatu."
        }
      ]
    },
    "58": {
      candoNo: "58",
      lesson: 14,
      items: [
        {
          id: "c58-a",
          type: "type-answer",
          instruction: "Tulis jawaban yang sesuai dengan situasi berikut.",
          scenario: "Kamu janjian dengan teman di stasiun. Teman menelepon dan bertanya posisimu.",
          prompt: "Jawab bahwa kamu sekarang berada di depan gerbang tiket.",
          accepted: ["いまかいさつのまえにいます", "いま、かいさつのまえにいます", "かいさつのまえにいます", "いまかいさつのまえにいます。"],
          answer: "いまかいさつのまえにいます",
          answerRomaji: "Ima, kaisatsu no mae ni imasu.",
          explain: "Untuk orang memakai います, bukan あります. Pola N の まえ に います berarti 'berada di depan N'."
        },
        {
          id: "c58-b",
          type: "audio-choice",
          instruction: "Dengarkan pertanyaan temanmu. Jawaban mana yang paling tepat?",
          scenario: "Temanmu menelepon dan menanyakan posisimu. Kamu sedang menunggu di depan gerbang tiket, bukan di dalam kereta.",
          audio: "もしもし、いまどこにいますか。でんしゃのなかですか。",
          options: ["いいえ、いまかいさつのまえにいます", "はい、でんしゃのなかにいます", "いいえ、えきでかいました", "はい、きっぷをかいます"],
          optionRomajis: ["Iie, ima kaisatsu no mae ni imasu", "Hai, densha no naka ni imasu", "Iie, eki de kaimashita", "Hai, kippu o kaimasu"],
          answer: 0,
          explain: "Teman bertanya apakah kamu ada di dalam kereta. Karena kamu di depan gerbang tiket, jawaban yang tepat adalah いいえ、いまかいさつのまえにいます."
        }
      ]
    },
    "59": {
      candoNo: "59",
      lesson: 14,
      items: [
        {
          id: "c59-a",
          type: "type-answer",
          instruction: "Tulis kalimat yang sesuai dengan situasi berikut.",
          scenario: "Kamu baru saja berjalan-jalan di pusat kota. Temanmu bertanya bagaimana kesanmu.",
          prompt: "Katakan: 'Kota ini ramai dan praktis.'",
          accepted: ["このまちはにぎやかでべんりです", "このまちはにぎやかで、べんりです", "にぎやかでべんりなまちですね", "このまちはにぎやかでべんりですね"],
          answer: "このまちはにぎやかでべんりです",
          answerRomaji: "Kono machi wa nigiyaka de benri desu.",
          explain: "Dua kata sifat な dirangkai dengan で: にぎやかで + べんりです. Jangan memakai くて untuk kata sifat な."
        },
        {
          id: "c59-b",
          type: "audio-choice",
          instruction: "Dengarkan pernyataan. Kesan apa yang disampaikan?",
          scenario: "Seorang teman menceritakan kesannya tentang kota yang baru dikunjungi.",
          audio: "このまちはしずかで、とてもきれいですね。",
          options: ["Tenang dan sangat indah", "Ramai dan bising", "Kotor dan berbahaya", "Mahal dan jauh"],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "しずか = tenang, きれい = indah/bersih. Keduanya dirangkai dengan で, jadi kesannya 'tenang dan sangat indah'."
        }
      ]
    },
    "60": {
      candoNo: "60",
      lesson: 14,
      items: [
        {
          id: "c60-a",
          type: "reading-choice",
          instruction: "Baca papan toko berikut, lalu jawab pertanyaan.",
          materialTitle: "おみせのかんばん",
          materialLines: [
            { jp: "営業時間[えいぎょうじかん]　10:00〜20:00", romaji: "Eigyou jikan 10:00-20:00", id: "Jam buka 10.00-20.00" },
            { jp: "定休日[ていきゅうび]　水曜日[すいようび]", romaji: "Teikyuubi Suiyoubi", id: "Libur rutin: hari Rabu" },
            { jp: "本日[ほんじつ]　営業中[えいぎょうちゅう]", romaji: "Honjitsu eigyou-chuu", id: "Hari ini sedang buka" }
          ],
          question: "Toko tutup rutin setiap hari apa?",
          options: ["すいようび", "げつようび", "きんようび", "にちようび"],
          optionRomajis: ["Suiyoubi", "Getsuyoubi", "Kinyoubi", "Nichiyoubi"],
          answer: 0,
          explain: "ていきゅうび berarti hari libur rutin, dan papan menyebut すいようび atau hari Rabu."
        },
        {
          id: "c60-b",
          type: "reading-choice",
          instruction: "Baca papan toko roti berikut, lalu jawab pertanyaan.",
          materialTitle: "パンやのかんばん",
          materialLines: [
            { jp: "年中無休[ねんじゅうむきゅう]", romaji: "Nenjuu mukyuu", id: "Buka setiap hari sepanjang tahun" },
            { jp: "営業時間[えいぎょうじかん]　9:00〜21:00", romaji: "Eigyou jikan 9:00-21:00", id: "Jam buka 09.00-21.00" },
            { jp: "焼[や]きたてパン　あります", romaji: "Yakitate pan arimasu", id: "Tersedia roti baru dipanggang" }
          ],
          question: "Toko buka setiap hari. Sampai jam berapa toko buka?",
          options: ["Sampai pukul 21.00", "Sampai pukul 20.00", "Sampai pukul 09.00", "Sampai pukul 18.00"],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "ねんじゅうむきゅう berarti buka setiap hari. えいぎょうじかん 9:00〜21:00 menunjukkan toko tutup pukul 21.00."
        }
      ]
    },
    "61": {
      candoNo: "61",
      lesson: 15,
      items: [
        {
          id: "c61-a",
          type: "audio-choice",
          instruction: "Dengarkan percakapan. Di mana kamu bisa membeli baterai?",
          scenario: "Kamu membutuhkan baterai dan bertanya kepada seorang warga.",
          audio: "すみません。でんちがほしいんですが、どこでかえますか。コンビニでかえますよ。",
          options: ["Di minimarket", "Di apotek", "Di toko buku", "Di lantai 5"],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "Warga menjawab コンビニでかえますよ, artinya baterai bisa dibeli di minimarket."
        },
        {
          id: "c61-b",
          type: "type-answer",
          instruction: "Tulis pertanyaan yang sesuai dengan situasi berikut.",
          scenario: "Kamu sedang mencari baterai di sebuah gedung dan bertanya kepada petugas.",
          prompt: "Tanyakan: 'Saya sedang mencari baterai. Di mana bisa membelinya?'",
          accepted: ["でんちがほしいんですがどこでかえますか", "でんちがほしいんですが、どこでかえますか", "でんちはどこでかえますか", "でんちをどこでかえますか"],
          answer: "でんちがほしいんですがどこでかえますか",
          answerRomaji: "Denchi ga hoshii n desu ga, doko de kaemasu ka?",
          explain: "Barang yang diinginkan memakai が + ほしいんです. どこでかえますか menanyakan tempat membeli."
        }
      ]
    },
    "62": {
      candoNo: "62",
      lesson: 15,
      items: [
        {
          id: "c62-a",
          type: "reading-choice",
          instruction: "Baca floor guide mal berikut, lalu jawab pertanyaan.",
          materialTitle: "フロアガイド",
          materialLines: [
            { jp: "RF　屋上[おくじょう]・てんぼうスペース", romaji: "RF Okujou tenbou supeesu", id: "RF: atap dan area pemandangan" },
            { jp: "7F　レストラン", romaji: "7F Resutoran", id: "7F: restoran" },
            { jp: "5F　家電[かでん]・カメラ", romaji: "5F Kaden kamera", id: "5F: elektronik rumah tangga dan kamera" },
            { jp: "3F　婦人服[ふじんふく]", romaji: "3F Fujinfuku", id: "3F: pakaian wanita" },
            { jp: "B1F　食品[しょくひん]・おべんとう", romaji: "B1F Shokuhin obentou", id: "B1F: makanan dan bento" }
          ],
          question: "Kamera dijual di lantai berapa?",
          options: ["ごかい", "ななかい", "さんがい", "ちかいっかい"],
          optionRomajis: ["Gokai", "Nanakai", "Sangai", "Chika ikkai"],
          answer: 0,
          explain: "Baris 5F menyebut かでん・カメラ. Jadi kamera ada di lantai 5, dibaca ごかい."
        },
        {
          id: "c62-b",
          type: "reading-choice",
          instruction: "Baca floor guide berikut, lalu jawab pertanyaan.",
          materialTitle: "フロアガイド（ちかいっかい）",
          materialLines: [
            { jp: "B1F　食品[しょくひん]・おべんとう・ケーキ", romaji: "B1F Shokuhin obentou keeki", id: "B1F: makanan, bento, dan kue" },
            { jp: "1F　くすり・化粧品[けしょうひん]", romaji: "1F Kusuri keshouhin", id: "1F: obat dan kosmetik" },
            { jp: "2F　おみやげ・おかし", romaji: "2F Omiyage okashi", id: "2F: suvenir dan camilan" }
          ],
          question: "Di lantai berapa kamu bisa membeli bento dan kue?",
          options: ["ちかいっかい", "いっかい", "にかい", "ななかい"],
          optionRomajis: ["Chika ikkai", "Ikkai", "Nikai", "Nanakai"],
          answer: 0,
          explain: "Bento dan kue ada di baris B1F, yaitu ちかいっかい atau lantai basemen 1."
        }
      ]
    },
    "63": {
      candoNo: "63",
      lesson: 15,
      items: [
        {
          id: "c63-a",
          type: "audio-choice",
          instruction: "Dengarkan percakapan. Kamera ada di lantai berapa?",
          scenario: "Di toko elektronik, kamu bertanya kepada petugas tentang letak kamera.",
          audio: "すみません。カメラはなんがいですか。カメラはごかいでございます。",
          options: ["ごかい", "よんかい", "ろくかい", "ななかい"],
          optionRomajis: ["Gokai", "Yonkai", "Rokkai", "Nanakai"],
          answer: 0,
          explain: "Petugas menjawab ごかいでございます, artinya kamera ada di lantai 5."
        },
        {
          id: "c63-b",
          type: "type-answer",
          instruction: "Tulis pertanyaan yang sesuai dengan situasi berikut.",
          scenario: "Kamu mencari sepatu di sebuah department store dan bertanya kepada staf.",
          prompt: "Tanyakan: 'Sepatu ada di lantai berapa?'",
          accepted: ["くつはなんがいですか", "すみませんくつはなんがいですか", "くつはなんがいですか？", "くつはどこですか"],
          answer: "くつはなんがいですか",
          answerRomaji: "Kutsu wa nangai desu ka?",
          explain: "なんがい menanyakan nomor lantai. Pola くつは…ですか menempatkan sepatu sebagai topik pertanyaan."
        }
      ]
    },
    "64": {
      candoNo: "64",
      lesson: 15,
      items: [
        {
          id: "c64-a",
          type: "type-answer",
          instruction: "Tulis komentar yang sesuai dengan situasi berikut.",
          scenario: "Kamu sedang berbelanja tas bersama teman. Kamu melihat tas hitam yang menurutmu keren.",
          prompt: "Katakan: 'Tas hitam ini keren, ya!'",
          accepted: ["このくろいバッグはかっこいいですね", "このくろいかばんはかっこいいですね", "このくろいバッグはかっこいいです", "このくろいのはかっこいいですね"],
          answer: "このくろいバッグはかっこいいですね",
          answerRomaji: "Kono kuroi baggu wa kakko ii desu ne!",
          explain: "かっこいい adalah kata sifat い. ですね dipakai untuk mencari persetujuan teman saat memberi komentar."
        },
        {
          id: "c64-b",
          type: "audio-choice",
          instruction: "Dengarkan komentar temanmu. Bagaimana pendapatnya tentang tas itu?",
          scenario: "Temanmu memberi komentar tentang sebuah tas biru di rak.",
          audio: "このあおいバッグはかわいいですね。でも、ちょっとちいさいですね。",
          options: ["Lucu, tetapi agak kecil", "Bagus, tetapi terlalu besar", "Murah, tetapi berat", "Hitam, tetapi ringan"],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "かわいい = lucu, ちいさい = kecil. Kata でも menandai kontras, jadi temanmu merasa tas itu lucu tetapi agak kecil."
        }
      ]
    },
    "65": {
      candoNo: "65",
      lesson: 15,
      items: [
        {
          id: "c65-a",
          type: "reading-choice",
          instruction: "Baca panel lift berikut, lalu jawab pertanyaan.",
          materialTitle: "エレベーターのボタン",
          materialLines: [
            { jp: "開[あ]く", romaji: "Aku", id: "Buka" },
            { jp: "閉[し]まる", romaji: "Shimaru", id: "Tutup" },
            { jp: "非常口[ひじょうぐち]", romaji: "Hijouguchi", id: "Pintu darurat" },
            { jp: "化粧室[けしょうしつ]　2階[にかい]", romaji: "Keshoushitsu nikai", id: "Toilet/ruang rias, lantai 2" },
            { jp: "案内所[あんないじょ]　1階[いっかい]", romaji: "Annaijo ikkai", id: "Meja informasi, lantai 1" }
          ],
          question: "Tombol mana yang menahan pintu lift agar tetap terbuka?",
          options: ["あく", "しまる", "ひじょうぐち", "けしょうしつ"],
          optionRomajis: ["Aku", "Shimaru", "Hijouguchi", "Keshoushitsu"],
          answer: 0,
          explain: "あく berarti membuka. Menekan tombol ini menahan pintu lift tetap terbuka."
        },
        {
          id: "c65-b",
          type: "reading-choice",
          instruction: "Baca rambu gedung berikut, lalu jawab pertanyaan.",
          materialTitle: "かんないサイン",
          materialLines: [
            { jp: "化粧室[けしょうしつ]　→　2階[にかい]", romaji: "Keshoushitsu → nikai", id: "Toilet/ruang rias → lantai 2" },
            { jp: "非常口[ひじょうぐち]　→　このさき", romaji: "Hijouguchi → kono saki", id: "Pintu darurat → di depan sana" },
            { jp: "案内所[あんないじょ]　→　1階[いっかい]", romaji: "Annaijo → ikkai", id: "Meja informasi → lantai 1" }
          ],
          question: "Apa arti けしょうしつ dalam papan tersebut?",
          options: ["Toilet atau ruang rias", "Ruang ganti pakaian", "Meja informasi", "Pintu darurat"],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "けしょうしつ adalah sebutan sopan untuk toilet atau ruang rias, biasanya di mal dan department store."
        }
      ]
    },
    "66": {
      candoNo: "66",
      lesson: 16,
      items: [
        {
          id: "c66-a",
          type: "audio-choice",
          instruction: "Dengarkan harga yang disebutkan. Berapa harga satu apel?",
          scenario: "Di pasar, penjual menyebutkan harga apel.",
          audio: "このりんごは、いっこひゃくきゅうじゅうはちえんです。",
          options: ["ひゃくきゅうじゅうはちえん", "ひゃくはちじゅうきゅうえん", "せんきゅうひゃくはちえん", "ひゃくきゅうじゅうえん"],
          optionRomajis: ["Hyaku kyuujuu hachi en", "Hyaku hachijuu kyuu en", "Sen kyuu hyaku hachi en", "Hyaku kyuujuu en"],
          answer: 0,
          explain: "Penjual berkata ひゃくきゅうじゅうはちえん, yaitu 198 yen untuk satu apel."
        },
        {
          id: "c66-b",
          type: "audio-choice",
          instruction: "Dengarkan total belanja. Berapa total yang harus dibayar?",
          scenario: "Di kasir, petugas menyebutkan total belanjaanmu.",
          audio: "おべんとうはごひゃくはちじゅうえん、おちゃはひゃくにじゅうえん、ぜんぶでななひゃくえんです。",
          options: ["ななひゃくえん", "ごひゃくはちじゅうえん", "ひゃくにじゅうえん", "ろっぴゃくえん"],
          optionRomajis: ["Nanahyaku en", "Gohyaku hachijuu en", "Hyaku nijuu en", "Roppyaku en"],
          answer: 0,
          explain: "580 yen + 120 yen = 700 yen. Petugas menyebut ぜんぶでななひゃくえんです."
        }
      ]
    },
    "67": {
      candoNo: "67",
      lesson: 16,
      items: [
        {
          id: "c67-a",
          type: "type-answer",
          instruction: "Tulis pertanyaan yang sesuai dengan situasi berikut.",
          scenario: "Kamu menunjuk kalender yang dipegang petugas di seberang meja dan ingin tahu harganya.",
          prompt: "Tanyakan: 'Kalender itu harganya berapa?'",
          accepted: ["そのカレンダーはいくらですか", "そのカレンダーはいくらですか？", "そのカレンダーはいくらですか。", "それはいくらですか"],
          answer: "そのカレンダーはいくらですか",
          answerRomaji: "Sono karendaa wa ikura desu ka?",
          explain: "Barang yang dekat lawan bicara memakai その. いくらですか menanyakan harga."
        },
        {
          id: "c67-b",
          type: "audio-choice",
          instruction: "Dengarkan percakapan. Berapa harga barang itu?",
          scenario: "Di toko, kamu bertanya harga sebuah barang, lalu petugas menjawab.",
          audio: "すみません、これはいくらですか。はい、それははっぴゃくえんです。",
          options: ["はっぴゃくえん", "はちひゃくえん", "ろっぴゃくえん", "せんえん"],
          optionRomajis: ["Happyaku en", "Hachi hyaku en", "Roppyaku en", "Sen en"],
          answer: 0,
          explain: "Petugas menjawab はっぴゃくえんです, artinya 800 yen. Bacaan yang benar untuk 800 adalah はっぴゃく, bukan はちひゃく."
        }
      ]
    },
    "68": {
      candoNo: "68",
      lesson: 16,
      items: [
        {
          id: "c68-a",
          type: "type-answer",
          instruction: "Tulis pesanan yang sesuai dengan situasi berikut.",
          scenario: "Kamu berada di toko daging dan ingin membeli daging ayam cincang 300 gram.",
          prompt: "Minta kepada penjual: 'Tolong daging ayam cincang 300 gram.'",
          accepted: ["とりにくのひきにくをさんびゃくグラムください", "ひきにくをさんびゃくグラムください", "ひきにくを300グラムください", "ひきにくさんびゃくグラムください"],
          answer: "とりにくのひきにくをさんびゃくグラムください",
          answerRomaji: "Toriniku no hikiniku o sanbyaku guramu kudasai.",
          explain: "Jumlah atau berat + ください dipakai untuk memesan. Partikel を menandai benda yang diminta."
        },
        {
          id: "c68-b",
          type: "audio-choice",
          instruction: "Dengarkan pesanan. Berapa banyak setiap jenis daging yang diminta?",
          scenario: "Di toko daging, seorang pelanggan memesan dua jenis daging.",
          audio: "とりにくとぎゅうにくを、にひゃくグラムずつください。",
          options: ["Masing-masing 200 gram", "Masing-masing 300 gram", "Total 200 gram", "Masing-masing 100 gram"],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "ずつ berarti 'masing-masing'. Jadi にひゃくグラムずつ = 200 gram untuk tiap jenis daging."
        }
      ]
    },
    "69": {
      candoNo: "69",
      lesson: 16,
      items: [
        {
          id: "c69-a",
          type: "audio-choice",
          instruction: "Dengarkan percakapan di kasir. Jawaban mana yang diucapkan pelanggan?",
          scenario: "Di kasir minimarket, petugas bertanya tentang kantong plastik. Kamu membawa tas belanja sendiri.",
          audio: "レジぶくろはごりようですか。いいえ、だいじょうぶです。まいばっぐがあります。",
          options: ["いいえ、まいばっぐがあります", "はい、おはしをください", "いいえ、あたためます", "はい、さんびゃくグラムください"],
          optionRomajis: ["Iie, mai baggu ga arimasu", "Hai, ohashi o kudasai", "Iie, atatamemasu", "Hai, sanbyaku guramu kudasai"],
          answer: 0,
          explain: "Pelanggan menolak kantong plastik dengan いいえ、だいじょうぶです。まいばっぐがあります, artinya 'Tidak, tidak perlu. Saya bawa tas belanja sendiri'."
        },
        {
          id: "c69-b",
          type: "type-answer",
          instruction: "Tulis jawaban yang sesuai dengan situasi berikut.",
          scenario: "Di kasir mandiri, layar menanyakan metode pembayaran. Kamu ingin membayar dengan kartu Suica.",
          prompt: "Katakan: 'Saya bayar dengan Suica.'",
          accepted: ["すいかではらいます", "すいかでおねがいします", "すいかをつかいます", "すいかではらいます。"],
          answer: "すいかではらいます",
          answerRomaji: "Suica de haraimasu.",
          explain: "Pola (alat atau metode) + で + はらいます menyatakan cara membayar. はらいます berarti membayar."
        }
      ]
    },
    "70": {
      candoNo: "70",
      lesson: 16,
      items: [
        {
          id: "c70-a",
          type: "reading-choice",
          instruction: "Baca label diskon supermarket berikut, lalu jawab pertanyaan.",
          materialTitle: "スーパーのわりびきラベル",
          materialLines: [
            { jp: "とくばい　20%引[び]き", romaji: "Tokubai 20% biki", id: "Promo spesial, diskon 20%" },
            { jp: "もとのねだん　800えん", romaji: "Moto no nedan 800 en", id: "Harga awal 800 yen" },
            { jp: "ぜいこみ", romaji: "Zeikomi", id: "Harga sudah termasuk pajak" }
          ],
          question: "Berapa harga setelah diskon 20%?",
          options: ["ろっぴゃくよんじゅうえん", "ろっぴゃくえん", "ろっぴゃくはちじゅうえん", "ななひゃくにじゅうえん"],
          optionRomajis: ["Roppyaku yonjuu en", "Roppyaku en", "Roppyaku hachijuu en", "Nanahyaku nijuu en"],
          answer: 0,
          explain: "20% dari 800 yen adalah 160 yen. Jadi 800 - 160 = 640 yen, dibaca ろっぴゃくよんじゅうえん."
        },
        {
          id: "c70-b",
          type: "reading-choice",
          instruction: "Baca label bento berikut, lalu jawab pertanyaan.",
          materialTitle: "おべんとうのラベル",
          materialLines: [
            { jp: "はんがく", romaji: "Hangaku", id: "Setengah harga" },
            { jp: "もとのねだん　700えん", romaji: "Moto no nedan 700 en", id: "Harga awal 700 yen" },
            { jp: "19時[じ]から", romaji: "19-ji kara", id: "Mulai pukul 19.00" }
          ],
          question: "Berapa harga bento setelah diskon setengah harga?",
          options: ["さんびゃくごじゅうえん", "ななひゃくえん", "さんびゃくえん", "ごひゃくえん"],
          optionRomajis: ["Sanbyaku gojuu en", "Nanahyaku en", "Sanbyaku en", "Gohyaku en"],
          answer: 0,
          explain: "はんがく berarti diskon 50%. Setengah dari 700 yen adalah 350 yen, dibaca さんびゃくごじゅうえん."
        }
      ]
    },
    "71": {
      candoNo: "71",
      lesson: 17,
      items: [
        {
          id: "c71-a",
          type: "type-answer",
          instruction: "Tulis jawaban yang sesuai dengan situasi berikut.",
          scenario: "Temanmu bertanya apa yang kamu lakukan akhir pekan lalu. Kamu pergi ke akuarium bersama teman.",
          prompt: "Jawab: 'Saya pergi ke akuarium bersama teman.'",
          accepted: ["ともだちとすいぞくかんへいきました", "ともだちとすいぞくかんにいきました", "すいぞくかんへともだちといきました", "ともだちとすいぞくかんへいきました。"],
          answer: "ともだちとすいぞくかんへいきました",
          answerRomaji: "Tomodachi to suizokukan e ikimashita.",
          explain: "Bentuk lampau dari いきます adalah いきました. ともだちと berarti 'bersama teman', dan へ atau に menandai tujuan."
        },
        {
          id: "c71-b",
          type: "audio-choice",
          instruction: "Dengarkan cerita. Apa yang dilakukan setelah menonton film?",
          scenario: "Seorang teman bercerita tentang akhir pekannya.",
          audio: "しゅうまつはともだちとえいがをみました。それから、ラーメンをたべました。",
          options: ["Makan ramen", "Pergi ke akuarium", "Membeli baju", "Pulang ke rumah"],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "Setelah えいがをみました, teman berkata それから、ラーメンをたべました. Jadi dia makan ramen setelah menonton film."
        }
      ]
    },
    "72": {
      candoNo: "72",
      lesson: 17,
      items: [
        {
          id: "c72-a",
          type: "type-answer",
          instruction: "Tulis kesan yang sesuai dengan situasi berikut.",
          scenario: "Kamu baru pulang dari akuarium. Temanmu bertanya bagaimana kesannya.",
          prompt: "Katakan: 'Akuariumnya sangat menyenangkan.'",
          accepted: ["すいぞくかんはとてもたのしかったです", "すいぞくかんはたのしかったです", "とてもたのしかったです", "すいぞくかんはとてもたのしかったです。"],
          answer: "すいぞくかんはとてもたのしかったです",
          answerRomaji: "Suizokukan wa totemo tanoshikatta desu.",
          explain: "たのしい adalah kata sifat い. Bentuk lampaunya たのしかったです, bukan たのしいでした."
        },
        {
          id: "c72-b",
          type: "audio-choice",
          instruction: "Dengarkan cerita. Bagaimana perasaan pembicara?",
          scenario: "Temanmu bercerita tentang perjalanan akhir pekannya.",
          audio: "ちょっとつかれましたが、とてもたのしかったです。",
          options: ["Capek, tetapi sangat menyenangkan", "Sangat bosan dan mahal", "Tenang, tetapi menakutkan", "Ramai dan tidak menyenangkan"],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "つかれました berarti capek, sedangkan とてもたのしかったです berarti sangat menyenangkan. Partikel が menandai kontras."
        }
      ]
    },
    "73": {
      candoNo: "73",
      lesson: 17,
      items: [
        {
          id: "c73-a",
          type: "type-answer",
          instruction: "Tulis penjelasan foto yang sesuai dengan situasi berikut.",
          scenario: "Kamu menunjukkan foto liburan kepada teman. Di foto itu terlihat kuil di Kamakura.",
          prompt: "Jelaskan: 'Ini foto kuil di Kamakura.'",
          accepted: ["これはかまくらのおてらのしゃしんです", "かまくらのおてらのしゃしんです", "これはかまくらのおてらです", "これはかまくらのおてらのしゃしんです。"],
          answer: "これはかまくらのおてらのしゃしんです",
          answerRomaji: "Kore wa Kamakura no otera no shashin desu.",
          explain: "Pola N の しゃしん berarti 'foto N'. これは…です dipakai untuk menunjuk benda yang sedang diperlihatkan."
        },
        {
          id: "c73-b",
          type: "audio-choice",
          instruction: "Dengarkan penjelasan foto. Di mana foto itu diambil?",
          scenario: "Temanmu menjelaskan sebuah foto liburan.",
          audio: "このしゃしんは、はこねでとりました。うしろにふじさんがみえます。",
          options: ["はこね", "かまくら", "おきなわ", "きょうと"],
          optionRomajis: ["Hakone", "Kamakura", "Okinawa", "Kyouto"],
          answer: 0,
          explain: "Teman berkata このしゃしんは、はこねでとりました, artinya foto itu diambil di Hakone."
        }
      ]
    },
    "74": {
      candoNo: "74",
      lesson: 17,
      items: [
        {
          id: "c74-a",
          type: "reading-choice",
          instruction: "Baca tabel tarif berikut, lalu jawab pertanyaan.",
          materialTitle: "にゅうじょうりょうのりょうきんひょう",
          materialLines: [
            { jp: "大人[おとな]　1,800えん", romaji: "Otona 1,800 en", id: "Dewasa: 1.800 yen" },
            { jp: "高校生[こうこうせい]　1,000えん", romaji: "Koukousei 1,000 en", id: "Siswa SMA: 1.000 yen" },
            { jp: "子供[こども]　500えん", romaji: "Kodomo 500 en", id: "Anak: 500 yen" },
            { jp: "5さいいか　無料[むりょう]", romaji: "5-sai ika muryou", id: "Usia 5 tahun ke bawah: gratis" },
            { jp: "休館日[きゅうかんび]　月曜日[げつようび]", romaji: "Kyuukanbi Getsuyoubi", id: "Hari tutup: Senin" }
          ],
          question: "Berapa total tiket untuk 2 orang dewasa dan 1 anak?",
          options: ["よんせんひゃくえん", "さんせんろっぴゃくえん", "ごせんえん", "にせんはっぴゃくえん"],
          optionRomajis: ["Yonsen hyaku en", "Sanzen roppyaku en", "Gosen en", "Nisen happyaku en"],
          answer: 0,
          explain: "2 x 1.800 yen = 3.600 yen, lalu ditambah 500 yen untuk anak, totalnya 4.100 yen atau よんせんひゃくえん."
        },
        {
          id: "c74-b",
          type: "reading-choice",
          instruction: "Baca tabel tarif yang sama, lalu jawab pertanyaan.",
          materialTitle: "りょうきんひょう（つづき）",
          materialLines: [
            { jp: "大人[おとな]　1,800えん", romaji: "Otona 1,800 en", id: "Dewasa: 1.800 yen" },
            { jp: "高校生[こうこうせい]　1,000えん", romaji: "Koukousei 1,000 en", id: "Siswa SMA: 1.000 yen" },
            { jp: "子供[こども]　500えん", romaji: "Kodomo 500 en", id: "Anak: 500 yen" },
            { jp: "休館日[きゅうかんび]　月曜日[げつようび]", romaji: "Kyuukanbi Getsuyoubi", id: "Hari tutup: Senin" }
          ],
          question: "Seorang siswa SMA dan seorang anak masuk. Berapa total yang harus dibayar?",
          options: ["せんごひゃくえん", "せんはっぴゃくえん", "にせんえん", "ごひゃくえん"],
          optionRomajis: ["Sen gohyaku en", "Sen happyaku en", "Nisen en", "Gohyaku en"],
          answer: 0,
          explain: "こうこうせい 1.000 yen ditambah こども 500 yen menjadi 1.500 yen atau せんごひゃくえん."
        }
      ]
    },
    "75": {
      candoNo: "75",
      lesson: 17,
      items: [
        {
          id: "c75-a",
          type: "reading-choice",
          instruction: "Baca pesan chat berikut, lalu jawab pertanyaan.",
          materialTitle: "かえったあとのメッセージ",
          materialLines: [
            { jp: "いま、いえにつきました！", romaji: "Ima, ie ni tsukimashita!", id: "Sekarang sudah sampai rumah!" },
            { jp: "きょうはありがとう。", romaji: "Kyou wa arigatou.", id: "Terima kasih untuk hari ini." },
            { jp: "すごくたのしかったよ！", romaji: "Sugoku tanoshikatta yo!", id: "Sangat menyenangkan!" },
            { jp: "しゃしん、おくりますね。", romaji: "Shashin, okurimasu ne.", id: "Fotonya nanti saya kirim, ya." }
          ],
          question: "Apa yang akan dikirim penulis setelah sampai rumah?",
          options: ["Foto", "Makanan", "Tiket", "Uang"],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "Kalimat しゃしん、おくりますね berarti 'fotonya nanti saya kirim, ya'. Jadi penulis akan mengirim foto."
        },
        {
          id: "c75-b",
          type: "type-answer",
          instruction: "Tulis pesan singkat yang sesuai dengan situasi berikut.",
          scenario: "Kamu baru sampai rumah setelah jalan-jalan bersama teman. Kamu ingin mengirim pesan singkat.",
          prompt: "Tulis pesan: 'Sekarang sudah sampai rumah. Terima kasih untuk hari ini.'",
          accepted: ["いまいえにつきましたきょうはありがとう", "いま、いえにつきました。きょうはありがとう", "いえにつきましたきょうはありがとう", "いまいえにつきましたありがとう"],
          answer: "いまいえにつきましたきょうはありがとう",
          answerRomaji: "Ima ie ni tsukimashita. Kyou wa arigatou.",
          explain: "つきました adalah bentuk lampau dari つきます (sampai). ありがとう dipakai untuk berterima kasih secara santai kepada teman."
        }
      ]
    },
    "76": {
      candoNo: "76",
      lesson: 18,
      items: [
        {
          id: "c76-a",
          type: "type-answer",
          instruction: "Tulis rencana yang sesuai dengan situasi berikut.",
          scenario: "Temanmu bertanya rencanamu saat Golden Week. Kamu sudah berencana pergi ke Kyoto naik Shinkansen.",
          prompt: "Katakan: 'Saat Golden Week saya akan pergi ke Kyoto naik Shinkansen.'",
          accepted: ["ごーるでんうぃーくにしんかんせんできょうとにいきます", "ごーるでんうぃーくはしんかんせんできょうとへいきます", "しんかんせんできょうとへいきます", "ごーるでんうぃーくにしんかんせんできょうとへいきます"],
          answer: "ごーるでんうぃーくにしんかんせんできょうとにいきます",
          answerRomaji: "Gooruden Wiiku ni shinkansen de Kyouto ni ikimasu.",
          explain: "Pola (kendaraan) + で + (tempat) + に atau へ + いきます menyatakan cara dan tujuan pergi."
        },
        {
          id: "c76-b",
          type: "audio-choice",
          instruction: "Dengarkan percakapan. Bagaimana cara pergi ke Kyoto?",
          scenario: "Seorang rekan bertanya rencana liburan panjang.",
          audio: "ゴールデンウィークはどこかへいきますか。はい、しんかんせんできょうとへいきます。",
          options: ["Naik Shinkansen", "Naik bus", "Naik pesawat", "Jalan kaki"],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "Rekan berkata しんかんせんできょうとへいきます. Partikel で menunjukkan alat transportasi, yaitu Shinkansen."
        }
      ]
    },
    "77": {
      candoNo: "77",
      lesson: 18,
      items: [
        {
          id: "c77-a",
          type: "type-answer",
          instruction: "Tulis keinginan yang sesuai dengan situasi berikut.",
          scenario: "Teman Jepangmu bertanya apa yang ingin kamu lakukan di Jepang. Kamu ingin naik Shinkansen.",
          prompt: "Katakan: 'Saya ingin mencoba naik Shinkansen.'",
          accepted: ["しんかんせんにのってみたいです", "しんかんせんにのりたいです", "しんかんせんにのってみたいです。", "しんかんせんにのりたいです。"],
          answer: "しんかんせんにのってみたいです",
          answerRomaji: "Shinkansen ni notte mitai desu.",
          explain: "Pola V-て + みたいです menyatakan 'ingin mencoba'. のります berubah menjadi のって, lalu ditambah みたいです."
        },
        {
          id: "c77-b",
          type: "audio-choice",
          instruction: "Dengarkan percakapan. Apa yang ingin dilihat pembicara?",
          scenario: "Temanmu bercerita tentang hal yang ingin dilakukan di Jepang.",
          audio: "にほんでなにがしたいですか。ゆきがみたいです。ほっかいどうへいきたいです。",
          options: ["Salju", "Laut", "Gunung Fuji", "Bunga sakura"],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "Pembicara berkata ゆきがみたいです, artinya 'saya ingin melihat salju'. ほっかいどう adalah tempatnya."
        }
      ]
    },
    "78": {
      candoNo: "78",
      lesson: 18,
      items: [
        {
          id: "c78-a",
          type: "reading-choice",
          instruction: "Baca postingan media sosial berikut, lalu jawab pertanyaan.",
          materialTitle: "SNSのとうこう（はこね）",
          materialLines: [
            { jp: "ごーるでんうぃーくは、はこねにいきました！", romaji: "Gooruden Wiiku wa, Hakone ni ikimashita!", id: "Golden Week kali ini pergi ke Hakone!" },
            { jp: "はじめて、ろてんぶろにはいりました。", romaji: "Hajimete, rotenburo ni hairimashita.", id: "Pertama kali berendam di rotenburo." },
            { jp: "てんきがよくて、ふじさんがきれいにみえました。", romaji: "Tenki ga yokute, Fujisan ga kirei ni miemashita.", id: "Cuacanya bagus, Gunung Fuji terlihat indah." },
            { jp: "さいこう！", romaji: "Saikou!", id: "Luar biasa!" }
          ],
          question: "Apa yang dilakukan penulis untuk pertama kalinya?",
          options: ["Berendam di rotenburo", "Mendaki Gunung Fuji", "Naik Shinkansen", "Makan dorayaki"],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "Kalimat はじめて、ろてんぶろにはいりました berarti 'untuk pertama kali, saya berendam di rotenburo'."
        },
        {
          id: "c78-b",
          type: "reading-choice",
          instruction: "Baca postingan media sosial berikut, lalu jawab pertanyaan.",
          materialTitle: "SNSのとうこう（かまくら）",
          materialLines: [
            { jp: "きょうはかまくらへいきました。", romaji: "Kyou wa Kamakura e ikimashita.", id: "Hari ini pergi ke Kamakura." },
            { jp: "うみのちかくでまっちゃアイスをたべました。", romaji: "Umi no chikaku de matcha aisu o tabemashita.", id: "Makan es krim matcha di dekat laut." },
            { jp: "ちょっとひとがおおかったですが、たのしかったです。", romaji: "Chotto hito ga ookatta desu ga, tanoshikatta desu.", id: "Agak ramai orang, tetapi menyenangkan." }
          ],
          question: "Apa yang dimakan penulis di dekat laut?",
          options: ["まっちゃアイス", "たいやき", "らーめん", "どらやき"],
          optionRomajis: ["Matcha aisu", "Taiyaki", "Raamen", "Dorayaki"],
          answer: 0,
          explain: "Postingan menyebut うみのちかくでまっちゃアイスをたべました, jadi penulis makan es krim matcha di dekat laut."
        }
      ]
    },
    "79": {
      candoNo: "79",
      lesson: 18,
      items: [
        {
          id: "c79-a",
          type: "type-answer",
          instruction: "Tulis kesan yang sesuai dengan situasi berikut.",
          scenario: "Kamu baru pertama kali mencoba rotenburo di onsen. Temanmu bertanya bagaimana rasanya.",
          prompt: "Katakan: 'Rotenburo terasa sangat nyaman.'",
          accepted: ["ろてんぶろはとてもきもちよかったです", "ろてんぶろはきもちよかったです", "とてもきもちよかったです", "ろてんぶろはとてもきもちよかったです。"],
          answer: "ろてんぶろはとてもきもちよかったです",
          answerRomaji: "Rotenburo wa totemo kimochi yokatta desu.",
          explain: "きもちいい adalah kata sifat い. Bentuk lampaunya きもちよかったです, bukan きもちいいでした."
        },
        {
          id: "c79-b",
          type: "audio-choice",
          instruction: "Dengarkan penjelasan petugas onsen. Aturan mana yang sesuai?",
          scenario: "Di onsen, kamu mendengar penjelasan aturan dari petugas.",
          audio: "おんせんにはいるまえに、からだをあらってください。タオルはおゆにいれません。",
          options: ["Cuci badan dulu, dan jangan masukkan handuk ke air panas", "Masuk kolam sambil membawa handuk besar", "Berenang di kolam onsen", "Minum air panas sebelum masuk"],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "からだをあらってください berarti cuci badan terlebih dahulu. タオルはおゆにいれません berarti handuk jangan dimasukkan ke air panas."
        }
      ]
    }
  };
  const target = (window.MNN_IRODORI_A1_CANDO_TESTS = window.MNN_IRODORI_A1_CANDO_TESTS || {});
  Object.keys(tests).forEach((key) => { target[key] = tests[key]; });
})();
