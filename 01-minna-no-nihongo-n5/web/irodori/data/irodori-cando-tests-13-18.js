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
        },
        {
          id: "c52-c",
          type: "audio-choice",
          instruction: "Dengarkan percakapan tentang jenis kereta. Kereta mana yang harus dinaiki?",
          scenario: "Kamu ingin turun di Stasiun Midori yang kecil, lalu bertanya kepada petugas tentang kereta ekspres terbatas berikutnya.",
          audio: "みどりえきでおりたいんですが、つぎのとっきゅうはとまりますか。いいえ、とっきゅうはとまりません。ろくばんせんのかくえきていしゃにのってください。",
          options: ["Kereta ekspres terbatas di jalur 4", "Kereta lokal di jalur 6", "Kereta cepat di jalur 2", "Kereta ekspres terbatas di jalur 6"],
          optionRomajis: ["", "", "", ""],
          answer: 1,
          explain: "Petugas menyebut とっきゅうはとまりません (ekspres terbatas tidak berhenti) dan menyarankan ろくばんせんのかくえきていしゃ (kereta lokal di jalur 6). Jebakannya adalah memilih とっきゅう meski tidak berhenti di Stasiun Midori."
        },
        {
          id: "c52-d",
          type: "audio-choice",
          instruction: "Dengarkan percakapan di peron. Bagaimana cara menuju peron nomor 4?",
          scenario: "Kamu sudah berada di dalam gerbang tiket dan menanyakan letak peron nomor 4 untuk kereta menuju Shinjuku.",
          audio: "よんばんせんはどこですか。かいさつをでますか。いいえ、でなくていいです。あのかいだんをのぼって、みぎへいってください。",
          options: ["Keluar dari gerbang tiket lalu belok kiri", "Turun tangga lalu naik lift", "Naik tangga itu lalu belok kanan tanpa keluar gerbang", "Keluar pintu utara lalu naik bus"],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "Petugas menjawab でなくていいです (tidak perlu keluar gerbang), lalu あのかいだんをのぼって、みぎへいってください (naik tangga itu lalu ke kanan). Jebakannya mengira harus keluar かいさつ."
        },
        {
          id: "c52-e",
          type: "type-answer",
          instruction: "Tulis pertanyaan yang sesuai dengan situasi berikut.",
          scenario: "Kamu melihat papan banyak jalur di stasiun dan ingin bertanya kereta menuju Tokyo berangkat dari peron nomor berapa.",
          prompt: "Tanyakan dengan sopan: 'Kereta jurusan Tokyo peron nomor berapa?'",
          accepted: ["とうきょういきはなんばんせんですか", "とうきょういきはなんばんせんですか？", "すみません、とうきょういきはなんばんせんですか", "とうきょういきは、なんばんせんですか？"],
          answer: "とうきょういきはなんばんせんですか",
          answerRomaji: "Toukyou-iki wa nanban-sen desu ka?",
          explain: "Imbuhan いき berarti jurusan, dan なんばんせん menanyakan nomor peron. Jebakan umum adalah memakai どこですか yang terlalu umum, padahal なんばんせん lebih spesifik untuk nomor jalur."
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
        },
        {
          id: "c53-c",
          type: "audio-choice",
          instruction: "Dengarkan pengumuman di dalam kereta. Pintu keluar ada di sisi mana?",
          scenario: "Kamu sedang bersiap turun di Stasiun Yoyogi sambil mendengarkan pengumuman gerbong.",
          audio: "まもなく、よよぎ、よよぎです。おでぐちはひだりがわです。おわすれもののないようにおきをつけください。",
          options: ["Sebelah depan", "Sebelah belakang", "Sebelah kanan", "Sebelah kiri"],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "Pengumuman menyebut おでぐちはひだりがわです, artinya pintu keluar ada di sebelah kiri. Jebakannya tertukar antara ひだりがわ (kiri) dan みぎがわ (kanan)."
        },
        {
          id: "c53-d",
          type: "audio-choice",
          instruction: "Dengarkan percakapan di dalam kereta. Stasiun berikutnya adalah…",
          scenario: "Kamu khawatir sudah melewati Shibuya dan bertanya kepada penumpang di sebelahmu.",
          audio: "すみません、つぎはしぶやですか。いいえ、つぎははらじゅくです。しぶやは、そのつぎですよ。",
          options: ["しぶや", "はらじゅく", "よよぎ", "しんじゅく"],
          optionRomajis: ["Shibuya", "Harajuku", "Yoyogi", "Shinjuku"],
          answer: 1,
          explain: "Penumpang berkata つぎははらじゅくです (berikutnya Harajuku), sedangkan Shibuya adalah そのつぎ (satu stasiun setelahnya). Jebakannya mengira jawaban 'Shibuya' benar karena disebut di pertanyaan."
        },
        {
          id: "c53-e",
          type: "type-answer",
          instruction: "Tulis pertanyaan yang sesuai dengan situasi berikut.",
          scenario: "Kamu sudah bersiap di dekat pintu kereta dan ingin memastikan apakah pemberhentian berikutnya adalah Shibuya.",
          prompt: "Tanyakan kepada penumpang: 'Apakah berikutnya Shibuya?'",
          accepted: ["つぎはしぶやですか", "つぎはしぶやですか？", "すみません、つぎはしぶやですか", "つぎは、しぶやですか？"],
          answer: "つぎはしぶやですか",
          answerRomaji: "Tsugi wa Shibuya desu ka?",
          explain: "つぎは digunakan untuk menanyakan stasiun berikutnya sebelum kereta tiba. Jebakannya tertukar dengan ここは (stasiun saat ini)."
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
        },
        {
          id: "c54-c",
          type: "audio-choice",
          instruction: "Dengarkan penjelasan petugas. Kira-kira berapa lama perjalanan ke bandara naik bus?",
          scenario: "Di loket bus Stasiun Tokyo, kamu menanyakan estimasi waktu tempuh menuju bandara.",
          audio: "とうきょうえきからくうこうまで、ばすでいちじかんはんぐらいかかります。",
          options: ["さんじゅっぷん", "いちじかん", "いちじかんはん", "にじかんはん"],
          optionRomajis: ["Sanjuppun", "Ichijikan", "Ichijikan-han", "Nijikan-han"],
          answer: 2,
          explain: "いちじかんはん berarti satu setengah jam (90 menit). Jebakannya melewatkan kata はん (setengah) sehingga mengira hanya いちじかん (1 jam)."
        },
        {
          id: "c54-d",
          type: "audio-choice",
          instruction: "Dengarkan penjelasan rute. Berapa lama waktu jalan kaki dari stasiun ke kantor?",
          scenario: "Rekan kerja menyebutkan rincian waktu tempuh ke kantor: kereta lalu jalan kaki.",
          audio: "でんしゃでにじゅうごふん、それからえきからかいしゃまであるいてじゅっぷんです。",
          options: ["にじゅうごふん", "ごふん", "じゅうごふん", "じゅっぷん"],
          optionRomajis: ["Nijuugofun", "Gofun", "Juugofun", "Juppun"],
          answer: 3,
          explain: "Durasi kereta adalah にじゅうごふん (25 menit), sedangkan waktu jalan kaki (あるいて) adalah じゅっぷん (10 menit). Jebakannya menjawab durasi kereta atau menjumlahkan keduanya."
        },
        {
          id: "c54-e",
          type: "type-answer",
          instruction: "Tulis jawaban yang sesuai dengan situasi berikut.",
          scenario: "Temanmu bertanya berapa lama jalan kaki dari apartemenmu ke stasiun terdekat.",
          prompt: "Jawab: 'Jalan kaki 5 menit.'",
          accepted: ["あるいてごふんです", "あるいて5ふんです", "あるいてごふんです。", "えきまであるいてごふんです"],
          answer: "あるいてごふんです",
          answerRomaji: "Aruite gofun desu.",
          explain: "Untuk jalan kaki wajib memakai bentuk あるいて tanpa partikel で. Jebakan klasik adalah menulis あるきで atau とほで."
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
        },
        {
          id: "c55-c",
          type: "audio-choice",
          instruction: "Dengarkan petunjuk transit. Di stasiun mana kamu harus pindah ke kereta bawah tanah?",
          scenario: "Petugas menjelaskan tempat pindah jalur saat kamu akan pergi ke kantor pemerintahan.",
          audio: "まず、よこはまえきからしぶやえきまでいきます。しぶやえきで、ちかてつにのりかえてください。",
          options: ["よこはまえき", "しぶやえき", "しんみなとえき", "とうきょうえき"],
          optionRomajis: ["Yokohama-eki", "Shibuya-eki", "Shin-Minato-eki", "Toukyou-eki"],
          answer: 1,
          explain: "Petugas menyebut しぶやえきで、ちかてつにのりかえてください, artinya transit dilakukan di Stasiun Shibuya. よこはまえき adalah titik berangkat, bukan tempat transit."
        },
        {
          id: "c55-d",
          type: "audio-choice",
          instruction: "Dengarkan jawaban petugas tentang bus ke bandara. Apakah kamu perlu pindah bus?",
          scenario: "Kamu bertanya di loket apakah bus ke bandara mengharuskan transit di tengah jalan.",
          audio: "どこでのりかえますか。いいえ、のりかえはありません。くうこうまでちょくつうですよ。",
          options: ["Harus pindah 1 kali di stasiun", "Harus pindah bus di balai kota", "Tidak perlu pindah, bus langsung ke bandara", "Harus naik taksi dari terminal"],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "のりかえはありません (tidak ada transit) dan ちょくつう (langsung tanpa pindah jalur). Jebakannya mengira tetap harus transit di suatu halte."
        },
        {
          id: "c55-e",
          type: "type-answer",
          instruction: "Tulis kalimat yang sesuai dengan situasi berikut.",
          scenario: "Kamu sudah naik bus menuju Rumah Sakit Umum dan ingin memberi tahu teman bahwa kamu akan turun di halte berikutnya.",
          prompt: "Tulis: 'Saya turun bus di halte depan rumah sakit.'",
          accepted: ["びょういんまえでばすをおります", "びょういんまえでバスをおります", "びょういんまえでばすをおります。", "びょういんまえでおります"],
          answer: "びょういんまえでばすをおります",
          answerRomaji: "Byouin-mae de basu o orimasu.",
          explain: "Lokasi turun memakai で, dan kendaraan yang dituruni memakai を + おります. Jebakan umum adalah memakai におりる (partikel に hanya untuk のります saat naik)."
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
        },
        {
          id: "c56-c",
          type: "reading-choice",
          instruction: "Baca papan pintu keluar stasiun berikut, lalu jawab pertanyaan.",
          materialTitle: "えきのでぐちあんない",
          materialLines: [
            { jp: "北口[きたぐち]　→　バスセンター・しやくしょ", romaji: "Kitaguchi → basusentaa, shiyakusho", id: "Pintu utara → pusat bus, balai kota" },
            { jp: "南口[みなみぐち]　→　デパート・ほんや", romaji: "Minamiguchi → depaato, hon'ya", id: "Pintu selatan → mal, toko buku" },
            { jp: "改札[かいさつ]　→　まっすぐ", romaji: "Kaisatsu → massugu", id: "Gerbang tiket → lurus terus" }
          ],
          question: "Kamu ingin keluar menuju pusat bus dan balai kota. Pintu keluar mana yang dipilih?",
          options: ["みなみぐち", "かいさつ", "いりぐち", "きたぐち"],
          optionRomajis: ["Minamiguchi", "Kaisatsu", "Iriguchi", "Kitaguchi"],
          answer: 3,
          explain: "Papan menyebut きたぐち mengarah ke バスセンター・しやくしょ. Jebakannya memilih みなみぐち yang mengarah ke mal dan toko buku."
        },
        {
          id: "c56-d",
          type: "type-answer",
          instruction: "Tulis istilah Jepang (kana) dari rambu stasiun yang sesuai.",
          scenario: "Saldo kartu IC kamu habis dan kamu ingin menanyakan di mana tempat membeli tiket kertas di stasiun.",
          prompt: "Tulis pertanyaan: 'Tempat beli tiket di mana?'",
          accepted: ["きっぷうりばはどこですか", "きっぷうりばはどこですか？", "きっぷはどこですか", "きっぷうりばは、どこですか？"],
          answer: "きっぷうりばはどこですか",
          answerRomaji: "Kippu uriba wa doko desu ka?",
          explain: "きっぷ artinya tiket kertas, dan うりば artinya loket/tempat penjualan. Jebakannya tertukar dengan かいさつ (gerbang tap tiket)."
        },
        {
          id: "c56-e",
          type: "type-answer",
          instruction: "Tulis pertanyaan yang sesuai dengan rambu yang kamu cari.",
          scenario: "Kamu sudah keluar dari peron dan sedang mencari gerbang pemeriksaan tiket untuk menempelkan kartu IC.",
          prompt: "Tanyakan: 'Gerbang tiket ada di sebelah mana?'",
          accepted: ["かいさつはどこですか", "かいさつはどこですか？", "すみません、かいさつはどこですか", "かいさつは、どこですか？"],
          answer: "かいさつはどこですか",
          answerRomaji: "Kaisatsu wa doko desu ka?",
          explain: "かいさつ adalah gerbang pemeriksaan tiket tempat tap kartu IC. Jangan tertukar dengan でぐち (pintu keluar gedung stasiun setelah melewati gerbang)."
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
        },
        {
          id: "c57-c",
          type: "audio-choice",
          instruction: "Dengarkan percakapan. Di mana minimarket terdekat berada?",
          scenario: "Di dekat stasiun, kamu bertanya apakah ada minimarket di sekitar sini.",
          audio: "すみません、このちかくにコンビニはありますか。はい、えきのとなりにあるほんやのよこにありますよ。",
          options: ["Di dalam stasiun", "Di sebelah toko buku di samping stasiun", "Di depan balai kota", "Di seberang rumah sakit"],
          optionRomajis: ["", "", "", ""],
          answer: 1,
          explain: "えきのとなりにあるほんやのよこにあります berarti berada di samping toko buku yang ada di sebelah stasiun. Jebakannya melewatkan patokan ほんや (toko buku)."
        },
        {
          id: "c57-d",
          type: "audio-choice",
          instruction: "Dengarkan penjelasan petugas. Apakah ada ATM di lantai ini?",
          scenario: "Kamu mencari ATM di dalam gedung stasiun dan bertanya kepada petugas.",
          audio: "すみません、ATMはありますか。このかいにはありません。いっかいのコンビニのなかにあります。",
          options: ["Ada di lantai ini di depan lift", "Tidak ada di gedung ini", "Tidak ada di lantai ini, ada di dalam minimarket lantai 1", "Ada di pintu keluar utara"],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "Petugas menjawab このかいにはありません (tidak ada di lantai ini), lalu menunjukkan いっかいのコンビニのなか (di dalam minimarket lantai 1). Jebakannya mengira 'tidak ada sama sekali'."
        },
        {
          id: "c57-e",
          type: "type-answer",
          instruction: "Tulis pertanyaan yang sesuai dengan situasi berikut.",
          scenario: "Kamu keluar dari stasiun dan ingin mengecek apakah ada ATM di sekitar area itu.",
          prompt: "Tanyakan: 'Apakah ada ATM di dekat sini?'",
          accepted: ["このちかくにATMはありますか", "このちかくにえーてぃーえむはありますか", "ちかくにATMはありますか", "このちかくにATMはありますか？"],
          answer: "このちかくにえーてぃーえむはありますか",
          answerRomaji: "Kono chikaku ni eetiiemu wa arimasu ka?",
          explain: "Pola このちかくに + N + はありますか dipakai untuk menanyakan keberadaan fasilitas di sekitar. Karena ATM adalah benda/fasilitas, gunakan あります (bukan います)."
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
        },
        {
          id: "c58-c",
          type: "audio-choice",
          instruction: "Dengarkan telepon dari temanmu. Di mana temanmu sedang menunggu?",
          scenario: "Kamu sedang berjalan menuju titik temu di sekitar stasiun dan menelepon temanmu.",
          audio: "もしもし、いまどこですか。ほんやのとなりのカフェのなかにいますよ。",
          options: ["Di depan gerbang tiket", "Di belakang toko buku", "Di samping minimarket", "Di dalam kafe sebelah toko buku"],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "Teman berkata ほんやのとなりのカフェのなかにいます, artinya di dalam kafe yang berada di sebelah toko buku. Jebakannya hanya mendengar ほんや (toko buku) tanpa memperhatikan カフェのなか."
        },
        {
          id: "c58-d",
          type: "audio-choice",
          instruction: "Dengarkan pesan suara temanmu. Di mana posisi yang tepat untuk menemuinya?",
          scenario: "Kamu janjian di depan stasiun, lalu temanmu mengirim info posisi terbaru.",
          audio: "すみません、ちょっとおくれます。いま、きたぐちのバスていのうしろにいます。",
          options: ["Di depan toko roti pintu selatan", "Di belakang halte bus pintu utara", "Di dalam peron nomor 2", "Di samping tangga pintu selatan"],
          optionRomajis: ["", "", "", ""],
          answer: 1,
          explain: "きたぐちのバスていのうしろにいます berarti di belakang halte bus pintu utara. Jebakannya tertukar antara うしろ (belakang) dan まえ (depan)."
        },
        {
          id: "c58-e",
          type: "type-answer",
          instruction: "Tulis balasan chat singkat yang sesuai.",
          scenario: "Temanmu mengirim pesan bertanya kamu sudah menunggu di mana. Posisimu ada di sebelah toko buku.",
          prompt: "Balas: 'Saya ada di sebelah toko buku.'",
          accepted: ["ほんやのとなりにいます", "ほんやのよこにいます", "ほんやのとなりにいます。", "いまほんやのとなりにいます"],
          answer: "ほんやのとなりにいます",
          answerRomaji: "Hon'ya no tonari ni imasu.",
          explain: "Pola N の となり (atau よこ) にいます dipakai untuk menyatakan keberadaan orang di samping suatu tempat. Wajib memakai います untuk manusia, bukan あります."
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
        },
        {
          id: "c59-c",
          type: "audio-choice",
          instruction: "Dengarkan komentar temanmu. Bagaimana kesannya tentang taman itu?",
          scenario: "Setelah berkeliling taman kota, temanmu menceritakan pendapatnya.",
          audio: "あのこうえんは、ひろくて、とてもあたらしいですね。",
          options: ["Sempit dan sudah tua", "Ramai dan berisik", "Luas dan sangat baru", "Kecil tetapi indah"],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "ひろい (luas) berubah menjadi ひろくて untuk dirangkai dengan あたらしい (baru). Jebakannya tertukar arti ひろい (luas) dengan せまい (sempit)."
        },
        {
          id: "c59-d",
          type: "audio-choice",
          instruction: "Dengarkan percakapan. Pendapat mana yang tepat tentang kota baru itu?",
          scenario: "Dua rekan kerja membahas kota tempat apartemen baru mereka berada.",
          audio: "あたらしいまちはどうですか。ちょっととおいですが、やすくてべんりですよ。",
          options: ["Dekat tetapi mahal", "Ramai tetapi tidak praktis", "Luas tetapi kotor", "Agak jauh, tetapi murah dan praktis"],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "ちょっととおい (agak jauh), kontras が (tetapi), lalu やすくてべんり (murah dan praktis). Jebakannya mengabaikan kata sambung kontras が."
        },
        {
          id: "c59-e",
          type: "type-answer",
          instruction: "Tulis kalimat kesan yang sesuai dengan situasi berikut.",
          scenario: "Kamu berjalan di kawasan perumahan yang tenang dan tampak sangat bersih.",
          prompt: "Katakan: 'Kota ini tenang dan bersih/indah.'",
          accepted: ["このまちはしずかできれいです", "このまちはしずかで、きれいです", "しずかできれいなまちですね", "このまちはしずかできれいです。"],
          answer: "このまちはしずかできれいです",
          answerRomaji: "Kono machi wa shizuka de kirei desu.",
          explain: "Baik しずか maupun きれい termasuk kata sifat な (meski きれい berakhiran い!). Jadi keduanya wajib dirangkai dengan で, bukan くて."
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
        },
        {
          id: "c60-c",
          type: "reading-choice",
          instruction: "Baca papan status di pintu restoran berikut, lalu jawab pertanyaan.",
          materialTitle: "レストランのドアのひょうじ",
          materialLines: [
            { jp: "準備中[じゅんびちゅう]", romaji: "Junbi-chuu", id: "Sedang persiapan / istirahat" },
            { jp: "ランチ　11:30〜14:00", romaji: "Ranchi 11:30-14:00", id: "Makan siang 11.30-14.00" },
            { jp: "ディナー　17:30〜22:00", romaji: "Dinaa 17:30-22:00", id: "Makan malam 17.30-22.00" }
          ],
          question: "Kamu datang pukul 15.00 dan melihat papan tersebut. Apa artinya?",
          options: ["Restoran sudah buka untuk makan malam", "Restoran sedang istirahat/persiapan dan belum melayani tamu", "Restoran tutup permanen", "Restoran buka 24 jam penuh"],
          optionRomajis: ["", "", "", ""],
          answer: 1,
          explain: "じゅんびちゅう berarti sedang persiapan atau jeda istirahat antara jam makan siang dan malam. Jebakannya mengira papan itu sama dengan えいぎょうちゅう (sedang buka)."
        },
        {
          id: "c60-d",
          type: "type-answer",
          instruction: "Tulis istilah Jepang (kana) yang sesuai untuk kondisi toko.",
          scenario: "Kamu datang ke kedai ramen dan papan di pintu menandakan toko sedang buka melayani pelanggan.",
          prompt: "Tulis istilah Jepang (kana) untuk 'sedang buka / beroperasi'.",
          accepted: ["えいぎょうちゅう", "えいぎょうちゅうです", "えいぎょうちゅう。"],
          answer: "えいぎょうちゅう",
          answerRomaji: "Eigyou-chuu",
          explain: "えいぎょうちゅう adalah status toko sedang buka. Jebakannya tertukar dengan じゅんびちゅう (sedang persiapan / belum buka)."
        },
        {
          id: "c60-e",
          type: "type-answer",
          instruction: "Tulis pertanyaan yang sesuai dengan situasi berikut.",
          scenario: "Kamu melihat papan toko tanpa tulisan jam tutup dan ingin bertanya apakah hari ini toko buka sampai jam berapa.",
          prompt: "Tanyakan: 'Toko ini buka sampai jam berapa?'",
          accepted: ["なんじまでですか", "なんじまでえいぎょうしていますか", "このおみせはなんじまでですか", "なんじまでですか？"],
          answer: "このおみせはなんじまでですか",
          answerRomaji: "Kono omise wa nanji made desu ka?",
          explain: "なんじまで menanyakan batas waktu buka (sampai jam berapa). Jebakan umum adalah memakai なんじから yang artinya 'mulai jam berapa'."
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
        },
        {
          id: "c61-c",
          type: "audio-choice",
          instruction: "Dengarkan percakapan. Di mana kamu bisa membeli obat flu?",
          scenario: "Kamu kurang enak badan dan bertanya kepada rekan kerja tempat membeli obat.",
          audio: "かぜぐすりがほしいんですが、どこでうっていますか。えきまえのドラッグストアにうっていますよ。",
          options: ["Di toko roti dekat rumah", "Di minimarket dalam stasiun", "Di toko obat (drugstore) depan stasiun", "Di meja informasi lantai 1"],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "えきまえのドラッグストアにうっていますよ artinya dijual di drugstore depan stasiun. Jebakannya tertukar dengan コンビニ atau memilih パンや."
        },
        {
          id: "c61-d",
          type: "audio-choice",
          instruction: "Dengarkan percakapan. Barang apa yang dicari pembeli?",
          scenario: "Seorang pelanggan bertanya lokasi barang kepada petugas mal.",
          audio: "すみません、あめがふっていますね。かさはどこでかえますか。いっかいのいりぐちのちかくにありますよ。",
          options: ["Baterai", "Bento", "Kaus kaki", "Payung"],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "かさはどこでかえますか menanyakan tempat membeli かさ (payung) karena hujan turun (あめがふっています). Jebakannya bingung dengan かばん atau くつ."
        },
        {
          id: "c61-e",
          type: "type-answer",
          instruction: "Tulis pertanyaan yang sesuai dengan situasi berikut.",
          scenario: "Kamu sedang di kota baru dan ingin mencari tempat membeli payung lipat saat gerimis.",
          prompt: "Tanyakan: 'Di mana bisa membeli payung?'",
          accepted: ["かさはどこでかえますか", "かさはどこでかえますか？", "すみません、かさはどこでかえますか", "かさはどこにうっていますか"],
          answer: "かさはどこでかえますか",
          answerRomaji: "Kasa wa doko de kaemasu ka?",
          explain: "Pola N はどこでかえますか menggunakan bentuk potensial かえます (bisa membeli) dan partikel で sebagai tempat transaksi."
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
        },
        {
          id: "c62-c",
          type: "reading-choice",
          instruction: "Baca floor guide berikut, lalu jawab pertanyaan.",
          materialTitle: "デパートのフロアガイド",
          materialLines: [
            { jp: "RF　屋上[おくじょう]・ガーデン", romaji: "RF Okujou gaaden", id: "RF: atap dan taman" },
            { jp: "8F　レストラン・カフェ", romaji: "8F Resutoran kafe", id: "8F: restoran dan kafe" },
            { jp: "6F　くつ・バッグ", romaji: "6F Kutsu baggu", id: "6F: sepatu dan tas" },
            { jp: "3F　婦人服[ふじんふく]", romaji: "3F Fujinfuku", id: "3F: pakaian wanita" }
          ],
          question: "Kamu ingin istirahat di taman atap gedung. Simbol lantai mana yang harus kamu tekan di lift?",
          options: ["8F", "RF", "6F", "3F"],
          optionRomajis: ["8F", "RF", "6F", "3F"],
          answer: 1,
          explain: "RF (おくじょう) berarti lantai atap gedung (rooftop). Jebakannya menekan lantai restoran tertinggi (8F) padahal taman atapnya di RF."
        },
        {
          id: "c62-d",
          type: "type-answer",
          instruction: "Tulis sebutan lantai dalam bahasa Jepang (kana).",
          scenario: "Temanmu mencari area bahan makanan dan bento yang berada di lantai basemen 1 (B1F).",
          prompt: "Tulis jawaban: 'Lantai basemen 1.'",
          accepted: ["ちかいっかいです", "ちかいっかい", "ちか1かいです", "ちかいっかいです。"],
          answer: "ちかいっかいです",
          answerRomaji: "Chika ikkai desu.",
          explain: "B1F dibaca ちかいっかい (bukan ちかいちかい!). Awalan ちか berarti lantai bawah tanah."
        },
        {
          id: "c62-e",
          type: "type-answer",
          instruction: "Tulis sebutan lantai dalam bahasa Jepang (kana).",
          scenario: "Di papan floor guide tertera restoran ada di lantai 8 (8F). Kamu memberi tahu temanmu.",
          prompt: "Tulis jawaban: 'Ada di lantai 8.'",
          accepted: ["はっかいにあります", "はちかいにあります", "8かいにあります", "はっかいにあります。"],
          answer: "はっかいにあります",
          answerRomaji: "Hakkai ni arimasu.",
          explain: "Untuk lokasi benda atau ruangan digunakan あります, dan bunyi lantai 8 mengalami perubahan menjadi はっかい (はちかい juga kadang diterima dalam bahasa santai, tetapi bentuk baku adalah はっかい)."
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
        },
        {
          id: "c63-c",
          type: "audio-choice",
          instruction: "Dengarkan jawaban petugas toko. Di lantai berapa kamu bisa membeli suvenir?",
          scenario: "Kamu mencari oleh-oleh di sebuah department store.",
          audio: "すみません、おみやげうりばはなんがいですか。おみやげは、さんがいのエスカレーターのまえでございます。",
          options: ["いっかい", "にかい", "さんがい", "よんかい"],
          optionRomajis: ["Ikkai", "Nikai", "Sangai", "Yonkai"],
          answer: 2,
          explain: "Lantai 3 dibaca さんがい (mengalami rendaku menjadi がい). Jebakannya bingung dengan いっかい atau mengira suvenir ada di lantai 1."
        },
        {
          id: "c63-d",
          type: "audio-choice",
          instruction: "Dengarkan percakapan. Di mana posisi kaus kaki yang dicari?",
          scenario: "Di toko pakaian, kamu menanyakan letak kaus kaki kepada staf.",
          audio: "すみません、くつしたはどこですか。このフロアです。あちらのエレベーターのよこにあります。",
          options: ["Di lantai basemen 1", "Di lantai 5 dekat kamera", "Di depan pintu keluar darurat", "Di lantai yang sama, di samping lift"],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "このフロアです (di lantai ini) dan エレベーターのよこ (di samping lift). Jebakannya mengira harus pindah lantai."
        },
        {
          id: "c63-e",
          type: "type-answer",
          instruction: "Tulis pertanyaan yang sesuai dengan situasi berikut.",
          scenario: "Kamu mencari meja informasi di mal dan bertanya kepada petugas keamanan.",
          prompt: "Tanyakan: 'Meja informasi ada di lantai berapa?'",
          accepted: ["あんないじょはなんがいですか", "あんないじょはなんがいですか？", "すみません、あんないじょはなんがいですか", "あんないじょはどこですか"],
          answer: "あんないじょはなんがいですか",
          answerRomaji: "Annaijo wa nangai desu ka?",
          explain: "Perhatikan bacaan pertanyaan lantai adalah なんがい (dengan suara g), bukan なんかい. Kata あんないじょ berarti meja informasi."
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
        },
        {
          id: "c64-c",
          type: "audio-choice",
          instruction: "Dengarkan komentar temanmu. Warna jaket apa yang sedang ia bicarakan?",
          scenario: "Kalian sedang memilih jaket di lantai pakaian.",
          audio: "このしろいのは、きれいですね。でも、ちょっとおおきいかもしれません。",
          options: ["Hitam, dan terlalu kecil", "Putih, bagus tetapi mungkin agak besar", "Biru, sangat mahal", "Merah, ringan tetapi pendek"],
          optionRomajis: ["", "", "", ""],
          answer: 1,
          explain: "しろいの berarti 'yang putih' (kata の menggantikan kata benda yang sudah jelas), dan ちょっとおおきい artinya agak besar. Jebakannya tertukar しろい (putih) dengan くろい (hitam)."
        },
        {
          id: "c64-d",
          type: "audio-choice",
          instruction: "Dengarkan percakapan. Apa yang diminta pelanggan kepada staf toko?",
          scenario: "Kamu sedang mencoba sepatu dan meminta ukuran berbeda kepada petugas.",
          audio: "このくつ、ちょっとちいさいです。もうすこしおおきいのは、ありますか。",
          options: ["Warna yang lebih gelap", "Harga yang lebih murah", "Ukuran yang sedikit lebih besar", "Model yang lebih kecil"],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "もうすこしおおきいのはありますか berarti 'apakah ada yang sedikit lebih besar?'. Jebakannya mengira ちいさい adalah barang yang diminta."
        },
        {
          id: "c64-e",
          type: "type-answer",
          instruction: "Tulis pertanyaan yang sesuai saat berbelanja baju.",
          scenario: "Kaus yang kamu pegang terlihat terlalu kecil. Kamu ingin bertanya kepada staf apakah ada ukuran yang sedikit lebih besar.",
          prompt: "Tanyakan: 'Apakah ada yang sedikit lebih besar?'",
          accepted: ["もうすこしおおきいのはありますか", "もうすこしおおきいのはありますか？", "もうすこしおおきいのありますか", "もっとおおきいのはありますか"],
          answer: "もうすこしおおきいのはありますか",
          answerRomaji: "Mou sukoshi ookii no wa arimasu ka?",
          explain: "Kata の setelah kata sifat い (おおきいの) berfungsi menggantikan kata benda yang sedang dibicarakan. もうすこし (sedikit lebih) terdengar lebih halus daripada もっと."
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
        },
        {
          id: "c65-c",
          type: "reading-choice",
          instruction: "Baca papan tombol dan rambu gedung berikut, lalu jawab pertanyaan.",
          materialTitle: "エレベーターとかんないサイン",
          materialLines: [
            { jp: "開[あ]く　／　閉[し]まる", romaji: "Aku / Shimaru", id: "Buka / Tutup" },
            { jp: "非常口[ひじょうぐち]　→　かいだんのよこ", romaji: "Hijouguchi → kaidan no yoko", id: "Pintu darurat → samping tangga" },
            { jp: "案内所[あんないじょ]　→　1階[いっかい]・正面[しょうめん]", romaji: "Annaijo → ikkai shoumen", id: "Meja informasi → lantai 1 bagian depan" }
          ],
          question: "Kamu ingin tahu lokasi pintu keluar darurat. Istilah mana yang harus kamu cari di papan?",
          options: ["あんないじょ", "しまる", "けしょうしつ", "ひじょうぐち"],
          optionRomajis: ["Annaijo", "Shimaru", "Keshoushitsu", "Hijouguchi"],
          answer: 3,
          explain: "ひじょうぐち berarti pintu keluar darurat, biasanya disertai ikon orang berlari berwarna hijau. Jebakannya memilih あんないじょ (meja informasi)."
        },
        {
          id: "c65-d",
          type: "type-answer",
          instruction: "Tulis kata Jepang (kana) untuk tombol lift yang sesuai.",
          scenario: "Semua temanmu sudah masuk ke dalam lift dan kamu ingin menekan tombol untuk menutup pintu lift.",
          prompt: "Tulis bacaan kana untuk tombol 'tutup' di lift.",
          accepted: ["しまる", "しめる", "とじる"],
          answer: "しまる",
          answerRomaji: "Shimaru",
          explain: "Pada label lift Jepang, pasangan tombolnya adalah あく (buka) dan しまる (tutup). Jangan tertukar antara keduanya saat teman masih melangkah masuk."
        },
        {
          id: "c65-e",
          type: "type-answer",
          instruction: "Tulis pertanyaan sopan yang umum dipakai di mal Jepang.",
          scenario: "Kamu berada di department store dan ingin menanyakan letak toilet/ruang rias dengan istilah yang biasa terpasang di papan mal.",
          prompt: "Tanyakan: 'Di mana letak ruang rias / toilet (istilah mal)?'",
          accepted: ["けしょうしつはどこですか", "けしょうしつはどこですか？", "すみません、けしょうしつはどこですか", "おてあらいはどこですか"],
          answer: "けしょうしつはどこですか",
          answerRomaji: "Keshoushitsu wa doko desu ka?",
          explain: "けしょうしつ sering muncul pada papan petunjuk mal dan gedung besar sebagai sebutan sopan untuk toilet atau ruang rias."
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
        },
        {
          id: "c66-c",
          type: "audio-choice",
          instruction: "Dengarkan harga yang disebutkan penjual. Berapa harga tas tersebut?",
          scenario: "Di toko barang kebutuhan, penjual menyebutkan harga sebuah tas belanja.",
          audio: "このかばんは、さんぜんろっぴゃくえんです。ぜいこみですよ。",
          options: ["さんぜんはっぴゃくえん", "さんびゃくろくじゅうえん", "さんぜんろっぴゃくえん", "よんせんろっぴゃくえん"],
          optionRomajis: ["Sanzen happyaku en", "Sanbyaku rokujuu en", "Sanzen roppyaku en", "Yonsen roppyaku en"],
          answer: 2,
          explain: "さんぜんろっぴゃくえん berarti 3.600 yen, dan ぜいこみ artinya sudah termasuk pajak. Jebakannya tertukar dengan 380 yen atau 3.800 yen (はっぴゃく)."
        },
        {
          id: "c66-d",
          type: "type-answer",
          instruction: "Tulis harga berikut dalam bahasa Jepang (kana).",
          scenario: "Kasir menyebut harga sebotol teh adalah 300 yen. Kamu mengulangnya untuk memastikan.",
          prompt: "Tulis bacaan kana untuk '300 yen'.",
          accepted: ["さんびゃくえん", "さんびゃくえんです", "300えん", "さんびゃくえん。"],
          answer: "さんびゃくえん",
          answerRomaji: "Sanbyaku en",
          explain: "Angka 300 mengalami perubahan bunyi menjadi さんびゃく (bukan さんひゃく). Ini jebakan paling sering saat membaca ratusan yen."
        },
        {
          id: "c66-e",
          type: "type-answer",
          instruction: "Tulis harga berikut dalam bahasa Jepang (kana).",
          scenario: "Kamu membeli payung seharga 1.800 yen dan ingin menuliskan bacaan harganya dalam kana.",
          prompt: "Tulis bacaan kana untuk '1.800 yen'.",
          accepted: ["せんはっぴゃくえん", "せんはっぴゃくえんです", "いちせんはっぴゃくえん", "1800えん"],
          answer: "せんはっぴゃくえん",
          answerRomaji: "Sen happyaku en",
          explain: "1.000 dibaca せん (tanpa いち) dan 800 dibaca はっぴゃく (bukan はちひゃく). Gabungannya adalah せんはっぴゃくえん."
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
        },
        {
          id: "c67-c",
          type: "audio-choice",
          instruction: "Dengarkan percakapan. Benda mana yang sedang ditanyakan harganya?",
          scenario: "Di toko suvenir, seorang pelanggan menunjuk barang yang agak jauh dari keduanya di etalase.",
          audio: "すみません、あのしろいおさらはいくらですか。はい、あれはせんにひゃくえんです。",
          options: ["Cangkir hitam di dekat pelanggan", "Sendok kayu di tangan petugas", "Kaos hijau di samping pintu", "Piring putih yang letaknya jauh"],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "あの dipakai untuk benda yang jauh dari pembicara maupun lawan bicara, dan おさら berarti piring. Jebakannya tertukar dengan これ (dekat pembicara) atau それ (dekat lawan bicara)."
        },
        {
          id: "c67-d",
          type: "audio-choice",
          instruction: "Dengarkan percakapan. Berapa harga yang harus dibayar setelah pajak?",
          scenario: "Kamu menanyakan apakah harga di label sudah termasuk pajak.",
          audio: "これはいくらですか。ひゃくえんですが、ぜいぬきですので、おかいけいはひゃくじゅうえんです。",
          options: ["ひゃくえん", "ひゃくじゅうえん", "きゅうじゅうえん", "にひゃくえん"],
          optionRomajis: ["Hyaku en", "Hyaku juu en", "Kyuujuu en", "Nihyaku en"],
          answer: 1,
          explain: "ぜいぬき artinya belum termasuk pajak, sehingga di kasir (おかいけい) menjadi ひゃくじゅうえん (110 yen). Jebakannya memilih ひゃくえん yang masih harga label."
        },
        {
          id: "c67-e",
          type: "type-answer",
          instruction: "Tulis pertanyaan harga yang sesuai dengan situasi berikut.",
          scenario: "Kamu melihat payung hitam di rak yang agak jauh dari dirimu dan petugas.",
          prompt: "Tanyakan: 'Payung yang di sana itu harganya berapa?'",
          accepted: ["あのかさはいくらですか", "あのかさはいくらですか？", "すみません、あのかさはいくらですか", "あれはいくらですか"],
          answer: "あのかさはいくらですか",
          answerRomaji: "Ano kasa wa ikura desu ka?",
          explain: "Untuk barang yang jauh dari kedua pembicara, gunakan あの + kata benda (あのかさ). Jebakannya memakai あれ langsung di depan kata benda (あれかさ salah)."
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
        },
        {
          id: "c68-c",
          type: "audio-choice",
          instruction: "Dengarkan pesanan di toko buah. Berapa jumlah total buah yang dibeli?",
          scenario: "Seorang pembeli memesan apel dan jeruk di kios buah.",
          audio: "りんごとみかんを、みっつずつください。",
          options: ["Total 3 buah saja", "2 apel dan 2 jeruk", "3 apel dan 3 jeruk (total 6 buah)", "3 apel dan 1 jeruk"],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "みっつずつ berarti masing-masing 3 buah. Karena ada 2 jenis buah (りんご dan みかん), totalnya 6 buah. Jebakannya mengira totalnya hanya 3."
        },
        {
          id: "c68-d",
          type: "audio-choice",
          instruction: "Dengarkan percakapan di konter roti. Apa yang dipesan pelanggan?",
          scenario: "Di toko roti, pelanggan membeli roti melon untuk dibawa pulang.",
          audio: "めろんぱんをふたつと、くろわっさんをひとつおねがいします。",
          options: ["1 roti melon dan 2 croissant", "3 roti melon", "2 croissant dan 2 roti melon", "2 roti melon dan 1 croissant"],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "ふたつ = 2 buah (untuk めろんぱん) dan ひとつ = 1 buah (untuk くろわっさん). Jebakannya menukar jumlah kedua jenis roti."
        },
        {
          id: "c68-e",
          type: "type-answer",
          instruction: "Tulis pesanan yang sesuai dengan situasi berikut.",
          scenario: "Di toko buah, kamu ingin membeli 2 apel untuk makan bersama teman.",
          prompt: "Minta kepada penjual: 'Tolong 2 buah apel.'",
          accepted: ["りんごをふたつください", "りんごを2つください", "りんごふたつください", "りんごをふたつおねがいします"],
          answer: "りんごをふたつください",
          answerRomaji: "Ringo o futatsu kudasai.",
          explain: "Buah seperti apel dihitung dengan counter umum ひとつ、ふたつ、みっつ. Partikel を menempel pada barang, dan jumlah diletakkan sebelum ください."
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
        },
        {
          id: "c69-c",
          type: "audio-choice",
          instruction: "Dengarkan percakapan di minimarket. Apa yang ditanyakan petugas kasir?",
          scenario: "Kamu membeli bento di konbini dan kasir memegang bentonya sambil bertanya.",
          audio: "こちら、あたためますか。はい、おねがいします。それから、おはしをください。",
          options: ["Apakah butuh kantong plastik?", "Apakah bento ini mau dihangatkan?", "Apakah mau membayar pakai QR?", "Apakah punya kartu poin?"],
          optionRomajis: ["", "", "", ""],
          answer: 1,
          explain: "あたためますか adalah pertanyaan khas kasir konbini yang artinya 'mau dihangatkan?'. おはし adalah sumpit yang diminta pelanggan."
        },
        {
          id: "c69-d",
          type: "audio-choice",
          instruction: "Dengarkan percakapan. Metode pembayaran apa yang dipakai pelanggan?",
          scenario: "Di depan mesin kasir mandiri (self-checkout), pelanggan bertanya kepada staf toko.",
          audio: "すみません、このセルフレジでPayPayはつかえますか。はい、コードけっさいもつかえますよ。",
          options: ["Uang tunai saja", "Kartu kredit fisik", "Pembayaran kode QR seperti PayPay", "Kupon potongan harga"],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "PayPay adalah salah satu layanan コードけっさい (pembayaran kode QR). Staf memastikan bisa dipakai di mesin セルフレジ itu."
        },
        {
          id: "c69-e",
          type: "type-answer",
          instruction: "Tulis ucapan yang sesuai saat berada di kasir minimarket.",
          scenario: "Kasir menanyakan apakah kamu butuh kantong plastik berbayar. Kamu ingin menolak dengan sopan bahwa tidak perlu kantong.",
          prompt: "Ucapkan: 'Tidak perlu kantong belanja.'",
          accepted: ["ふくろはいりません", "れじぶくろはいりません", "いいえ、だいじょうぶです", "ふくろはいりません。"],
          answer: "ふくろはいりません",
          answerRomaji: "Fukuro wa irimasen.",
          explain: "いります berarti perlu/butuh, bentuk negatifnya いりません (tidak perlu). Jebakan umum adalah mengucapkan ありません yang artinya 'tidak ada' (bukan 'tidak perlu')."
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
        },
        {
          id: "c70-c",
          type: "reading-choice",
          instruction: "Baca label harga supermarket berikut, lalu jawab pertanyaan.",
          materialTitle: "スーパーのねふだ",
          materialLines: [
            { jp: "特売[とくばい]　ぎゅうにゅう", romaji: "Tokubai gyuunyuu", id: "Promo spesial: susu" },
            { jp: "税抜[ぜいぬき]　200えん", romaji: "Zeinuki 200 en", id: "Belum termasuk pajak 200 yen" },
            { jp: "税込[ぜいこみ]　216えん", romaji: "Zeikomi 216 en", id: "Sudah termasuk pajak 216 yen" }
          ],
          question: "Berapa yang benar-benar kamu bayar di kasir untuk satu kotak susu?",
          options: ["200 yen", "184 yen", "220 yen", "216 yen"],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "Yang dibayar di kasir adalah harga ぜいこみ (sudah termasuk pajak), yaitu 216 yen. Jebakannya membaca angka ぜいぬき (200 yen) yang lebih besar di label."
        },
        {
          id: "c70-d",
          type: "type-answer",
          instruction: "Tulis istilah Jepang (kana) untuk label diskon berikut.",
          scenario: "Di malam hari, supermarket menempel stiker merah yang artinya produk dijual setengah harga (diskon 50%).",
          prompt: "Tulis istilah Jepang (kana) untuk 'setengah harga'.",
          accepted: ["はんがく", "はんがくです", "はんがくびき"],
          answer: "はんがく",
          answerRomaji: "Hangaku",
          explain: "はんがく berarti setengah harga (diskon 50%). Jangan tertukar dengan わりびき yang artinya diskon umum tanpa menyebut angka pasti."
        },
        {
          id: "c70-e",
          type: "type-answer",
          instruction: "Tulis istilah Jepang (kana) untuk label harga berikut.",
          scenario: "Kamu ingin mengecek apakah harga yang tertera di label sudah termasuk pajak konsumsi.",
          prompt: "Tulis istilah Jepang (kana) untuk 'sudah termasuk pajak'.",
          accepted: ["ぜいこみ", "ぜいこみです", "ぜいこみかかく"],
          answer: "ぜいこみ",
          answerRomaji: "Zeikomi",
          explain: "ぜいこみ berarti harga sudah termasuk pajak. Lawannya adalah ぜいぬき (belum termasuk pajak yang masih akan ditambah di kasir)."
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
        },
        {
          id: "c71-c",
          type: "audio-choice",
          instruction: "Dengarkan percakapan. Apa yang dilakukan pembicara pada hari Minggu?",
          scenario: "Pada Senin pagi di kantor, dua rekan kerja berbincang soal akhir pekan mereka.",
          audio: "にちようびはどこかへいきましたか。いいえ、どこにもいきませんでした。いえでねていました。",
          options: ["Pergi belanja ke mal", "Tidak pergi ke mana-mana dan tidur di rumah", "Pergi ke laut bersama keluarga", "Makan di luar bersama rekan kerja"],
          optionRomajis: ["", "", "", ""],
          answer: 1,
          explain: "どこにもいきませんでした berarti 'tidak pergi ke mana-mana sama sekali'. Partikel にも + bentuk negatif menegaskan tidak ada tempat tujuan."
        },
        {
          id: "c71-d",
          type: "audio-choice",
          instruction: "Dengarkan cerita akhir pekan. Di mana pembicara membeli sepatu baru?",
          scenario: "Seorang teman menceritakan kegiatannya pada Sabtu sore.",
          audio: "どようびはごごからデパートへいきました。あたらしいくつをかいました。あと、カフェでコーヒーをのみました。",
          options: ["Di minimarket", "Di toko daring", "Di department store", "Di pasar dekat rumah"],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "Pembicara menyebut デパートへいきました。あたらしいくつをかいました, artinya membeli sepatu baru di department store. カフェ adalah tempat minum kopi sesudahnya."
        },
        {
          id: "c71-e",
          type: "type-answer",
          instruction: "Tulis jawaban yang sesuai dengan situasi berikut.",
          scenario: "Temanmu bertanya apakah kemarin kamu membeli sesuatu di mal, tetapi kamu tidak membeli apa-apa.",
          prompt: "Jawab: 'Tidak membeli apa-apa.'",
          accepted: ["なにもかいませんでした", "いいえ、なにもかいませんでした", "なにもかいませんでした。", "いいえなにもかいませんでした"],
          answer: "なにもかいませんでした",
          answerRomaji: "Nani mo kaimasen deshita.",
          explain: "Pola なにも + kata kerja lampau negatif (〜ませんでした) dipakai untuk menegaskan 'tidak melakukan apa pun'. Jangan memakai bentuk positif なにもかいました."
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
        },
        {
          id: "c72-c",
          type: "audio-choice",
          instruction: "Dengarkan komentar temanmu. Bagaimana cuaca saat dia jalan-jalan?",
          scenario: "Temanmu menceritakan kesan liburannya kemarin.",
          audio: "きのうはあめでした。ちょっとさむかったです。でも、おすしはおいしかったです。",
          options: ["Cerah dan sangat panas", "Hujan tetapi sangat hangat", "Berangin dan tidak enak", "Hujan dan agak dingin, tetapi sushinya enak"],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "あめでした (hujan, bentuk lampau kata benda) dan さむかったです (dingin, bentuk lampau kata sifat い). Kata でも mengontraskan dengan おいしかったです (enak)."
        },
        {
          id: "c72-d",
          type: "audio-choice",
          instruction: "Dengarkan percakapan. Bagaimana kesan pembicara tentang tempat itu?",
          scenario: "Kamu bertanya apakah restoran baru itu ramai dan mahal.",
          audio: "あたらしいみせはどうでしたか。あまりおおきくなかったです。それに、やすくなかったです。",
          options: ["Kecil dan mahal", "Tidak terlalu besar dan tidak murah", "Sangat besar tetapi murah", "Luas dan sepi pengunjung"],
          optionRomajis: ["", "", "", ""],
          answer: 1,
          explain: "Bentuk negatif lampau kata sifat い memakai 〜くなかったです: おおきくなかったです (tidak besar) dan やすくなかったです (tidak murah). Jebakannya melewatkan bentuk negatif."
        },
        {
          id: "c72-e",
          type: "type-answer",
          instruction: "Tulis kalimat kesan lampau yang sesuai.",
          scenario: "Kamu pergi ke museum yang suasananya sepi dan tenang. Temanmu bertanya bagaimana suasananya.",
          prompt: "Jawab: 'Museumnya tenang.' (lampau)",
          accepted: ["びじゅつかんはしずかでした", "しずかでした", "びじゅつかんは、しずかでした", "びじゅつかんはしずかでした。"],
          answer: "びじゅつかんはしずかでした",
          answerRomaji: "Bijutsukan wa shizuka deshita.",
          explain: "しずか adalah kata sifat な, jadi bentuk lampaunya memakai でした (しずかでした). Jebakannya menambahkan かったです yang hanya untuk kata sifat い."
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
        },
        {
          id: "c73-c",
          type: "audio-choice",
          instruction: "Dengarkan penjelasan foto liburan. Siapa yang ada di dalam foto itu?",
          scenario: "Temanmu menunjukkan foto di ponselnya sambil bercerita.",
          audio: "これはせんしゅう、きょうとでとったしゃしんです。みぎにいるのはわたしのかぞくです。",
          options: ["Rekan kantornya", "Teman SMA-nya", "Keluarganya", "Guru bahasa Jepangnya"],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "みぎにいるのはわたしのかぞくです berarti 'yang ada di sebelah kanan adalah keluarga saya'. Jebakannya bingung karena tempat pengambilan foto (きょうと) juga disebut."
        },
        {
          id: "c73-d",
          type: "audio-choice",
          instruction: "Dengarkan percakapan. Apa yang dilakukan temanmu sebelum mengambil foto itu?",
          scenario: "Kalian melihat foto pemandangan gunung saat senja.",
          audio: "きれいですね！どこですか。あ、これはやまのうえです。みんなでべんとうをたべました。",
          options: ["Berenang di laut", "Belanja oleh-oleh", "Naik perahu", "Makan bento bersama di atas gunung"],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "やまのうえ (di atas gunung) dan みんなでべんとうをたべました (makan bento bersama-sama). Jebakannya tertukar lokasi dengan laut (うみ)."
        },
        {
          id: "c73-e",
          type: "type-answer",
          instruction: "Tulis kalimat sopan untuk meminta izin berfoto.",
          scenario: "Kamu berkunjung ke museum bersama teman dan melihat sudut pameran yang bagus. Kamu ingin bertanya kepada petugas apakah boleh memotret.",
          prompt: "Tanyakan: 'Apakah boleh mengambil foto di sini?'",
          accepted: ["ここでしゃしんをとってもいいですか", "しゃしんをとってもいいですか", "ここでしゃしんをとってもいいですか？", "しゃしんをとってもいいですか？"],
          answer: "ここでしゃしんをとってもいいですか",
          answerRomaji: "Koko de shashin o totte mo ii desu ka?",
          explain: "Pola V-てもいいですか dipakai untuk meminta izin. とります (mengambil foto) berubah menjadi とって + もいいですか. Lokasi aksi memakai で."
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
        },
        {
          id: "c74-c",
          type: "reading-choice",
          instruction: "Baca papan tarif museum berikut, lalu jawab pertanyaan.",
          materialTitle: "びじゅつかんのあんない",
          materialLines: [
            { jp: "大人[おとな]　1,200えん", romaji: "Otona 1,200 en", id: "Dewasa: 1.200 yen" },
            { jp: "子供[こども]　400えん", romaji: "Kodomo 400 en", id: "Anak: 400 yen" },
            { jp: "6さいみまん　無料[むりょう]", romaji: "6-sai miman muryou", id: "Di bawah 6 tahun: gratis" },
            { jp: "休館日[きゅうかんび]　火曜日[かようび]", romaji: "Kyuukanbi Kayoubi", id: "Hari tutup: Selasa" }
          ],
          question: "Jika kamu membawa anak berusia 4 tahun, berapa biaya masuk untuk anak itu saja?",
          options: ["400 yen", "Gratis (0 yen)", "1.200 yen", "600 yen"],
          optionRomajis: ["", "", "", ""],
          answer: 1,
          explain: "6さいみまん むりょう berarti usia di bawah 6 tahun gratis. Anak 4 tahun termasuk di bawah 6 tahun sehingga tidak dikenakan biaya. Jebakannya memilih tarif こども 400 yen."
        },
        {
          id: "c74-d",
          type: "type-answer",
          instruction: "Tulis istilah Jepang (kana) dari tabel tarif fasilitas.",
          scenario: "Di papan tarif tertulis bahwa anak usia di bawah 5 tahun tidak perlu membayar tiket masuk.",
          prompt: "Tulis istilah Jepang (kana) untuk 'gratis'.",
          accepted: ["むりょう", "むりょうです", "ただ"],
          answer: "むりょう",
          answerRomaji: "Muryou",
          explain: "むりょう adalah istilah resmi pada tabel tarif tempat wisata yang artinya gratis. Jebakannya tertukar dengan わりびき (diskon sebagian)."
        },
        {
          id: "c74-e",
          type: "type-answer",
          instruction: "Tulis istilah Jepang (kana) untuk hari tutup gedung.",
          scenario: "Kamu ingin mengecek hari apa museum tersebut tutup rutin setiap minggunya.",
          prompt: "Tulis istilah Jepang (kana) untuk 'hari tutup gedung/museum'.",
          accepted: ["きゅうかんび", "やすみのひ", "ていきゅうび"],
          answer: "きゅうかんび",
          answerRomaji: "Kyuukanbi",
          explain: "Pada fasilitas umum seperti museum atau akuarium dipakai きゅうかんび (hari tutup gedung), sedangkan pada toko dipakai ていきゅうび."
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
        },
        {
          id: "c75-c",
          type: "reading-choice",
          instruction: "Baca balasan pesan chat berikut, lalu jawab pertanyaan.",
          materialTitle: "ともだちからのへんしん",
          materialLines: [
            { jp: "おかえり！ぶじについてよかった。", romaji: "Okaeri! Buji ni tsuite yokatta.", id: "Selamat sampai rumah! Syukurlah sampai dengan selamat." },
            { jp: "おつかれさま、ゆっくりやすんでね。", romaji: "Otsukaresama, yukkuri yasunde ne.", id: "Terima kasih hari ini, istirahat yang cukup ya." },
            { jp: "また、いっしょにいこうね！", romaji: "Mata, issho ni ikou ne!", id: "Ayo pergi bareng lagi lain kali!" }
          ],
          question: "Apa maksud kalimat ゆっくりやすんでね?",
          options: ["Tolong cepat kirim fotonya", "Besok kita ketemu pagi sekali", "Istirahat yang cukup / santai ya", "Jangan lupa beli tiket pulang"],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "ゆっくり (pelan/santai) + やすんでね (istirahatlah ya) adalah ungkapan perhatian hangat setelah teman sampai di rumah. Jebakannya mengira mengajak pergi lagi sekarang."
        },
        {
          id: "c75-d",
          type: "reading-choice",
          instruction: "Baca pesan chat malam hari berikut, lalu jawab pertanyaan.",
          materialTitle: "グループチャットのメッセージ",
          materialLines: [
            { jp: "きょうはすごくたのしかったです！", romaji: "Kyou wa sugoku tanoshikatta desu!", id: "Hari ini sangat menyenangkan!" },
            { jp: "いま、でんしゃのなかです。", romaji: "Ima, densha no naka desu.", id: "Sekarang masih di dalam kereta." },
            { jp: "いえについたら、しゃしんをおくりますね。", romaji: "Ie ni tsuitara, shashin o okurimasu ne.", id: "Kalau sudah sampai rumah, fotonya saya kirim ya." }
          ],
          question: "Di mana pengirim pesan sekarang berada?",
          options: ["Sudah sampai di rumah", "Di depan stasiun", "Di dalam kafe dekat akuarium", "Di dalam kereta perjalanan pulang"],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "Pengirim menulis いま、でんしゃのなかです (sekarang di dalam kereta). Kalimat いえについたら berarti 'kalau nanti sudah sampai rumah', belum sampai. Jebakannya tertukar dengan sudah tiba."
        },
        {
          id: "c75-e",
          type: "type-answer",
          instruction: "Tulis kalimat chat singkat untuk dikirim setelah sampai rumah.",
          scenario: "Setelah jalan-jalan bersama teman, kamu ingin memberi tahu bahwa nanti kamu akan mengirim foto liburan.",
          prompt: "Tulis: 'Fotonya nanti saya kirim, ya.'",
          accepted: ["しゃしんおくりますね", "しゃしん、おくりますね", "しゃしんをおくりますね", "しゃしんおくりますね。"],
          answer: "しゃしんおくりますね",
          answerRomaji: "Shashin okurimasu ne.",
          explain: "おくります berarti mengirim, dan partikel akhir ね menambahkan nada akrab/meyakinkan lawan bicara. Ini kalimat penutup chat yang sangat umum di Jepang."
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
        },
        {
          id: "c76-c",
          type: "audio-choice",
          instruction: "Dengarkan percakapan. Apa rencana pembicara saat libur panjang?",
          scenario: "Menjelang libur Golden Week, rekan kerjamu bertanya rencanamu dan menceritakan rencananya.",
          audio: "れんきゅうは、どこかへいきますか。はい、はこねへいきます。ホテルはもうよやくしました。",
          options: ["Belum punya rencana apa pun", "Akan pergi ke Hakone dan hotelnya sudah dipesan", "Akan pulang kampung naik pesawat", "Hanya tidur di rumah sepanjang liburan"],
          optionRomajis: ["", "", "", ""],
          answer: 1,
          explain: "もうよやくしました berarti 'sudah memesan/reservasi'. Jadi hotel di Hakone sudah dipesan. Jebakannya mengira masih akan mencari hotel."
        },
        {
          id: "c76-d",
          type: "audio-choice",
          instruction: "Dengarkan percakapan. Apakah pembicara akan pergi ke suatu tempat?",
          scenario: "Dua teman membicarakan rencana liburan musim panas.",
          audio: "なつやすみは、りょこうしますか。いいえ、まだきめていません。でも、どこかおんせんにいきたいです。",
          options: ["Sudah memesan tiket ke Okinawa", "Tidak mau pergi ke mana pun", "Belum memutuskan, tetapi ingin pergi ke suatu tempat onsen", "Akan bekerja lembur di kantor"],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "まだきめていません (belum memutuskan), lalu どこかおんせんにいきたいです (ingin pergi ke suatu tempat onsen). どこか artinya 'suatu tempat'."
        },
        {
          id: "c76-e",
          type: "type-answer",
          instruction: "Tulis kalimat rencana yang sesuai dengan situasi berikut.",
          scenario: "Temanmu mengingatkan agar segera memesan penginapan untuk liburan. Kamu menjawab bahwa kamu sudah memesan.",
          prompt: "Jawab: 'Sudah saya pesan / reservasi.'",
          accepted: ["もうよやくしました", "はい、もうよやくしました", "もうよやくしました。", "よやくしました"],
          answer: "もうよやくしました",
          answerRomaji: "Mou yoyaku shimashita.",
          explain: "Kata もう + bentuk lampau (よやくしました) menegaskan bahwa aksi 'sudah' selesai dilakukan. Jebakannya memakai まだよやくしました yang tidak gramatikal (まだ dipakai dengan bentuk negatif)."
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
        },
        {
          id: "c77-c",
          type: "audio-choice",
          instruction: "Dengarkan percakapan. Aktivitas apa saja yang ingin dilakukan pembicara di Jepang?",
          scenario: "Dalam sesi perkenalan kelas, seorang peserta bercerita tentang impiannya di Jepang.",
          audio: "ふじさんにのぼりたいです。あと、おおさかでたこやきをたべたいです。",
          options: ["Berbelanja baju di Shibuya saja", "Melihat bunga sakura dan tidur di ryokan", "Pergi ke akuarium dan naik perahu", "Mendaki Gunung Fuji dan makan takoyaki di Osaka"],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "Kata sambung あと dipakai untuk menambahkan informasi kedua. Jadi ada dua keinginan: ふじさんにのぼりたい (mendaki Gunung Fuji) dan たこやきをたべたい (makan takoyaki)."
        },
        {
          id: "c77-d",
          type: "audio-choice",
          instruction: "Dengarkan komentar temanmu. Apa makna kalimat yang diucapkannya?",
          scenario: "Menjelang liburan akhir tahun, temanmu terlihat bersemangat.",
          audio: "はじめてのほっかいどうです。ゴールデンウィークがとてもたのしみです！",
          options: ["Dia merasa cemas tentang pekerjaannya", "Dia sangat menantikan liburan Golden Week di Hokkaido", "Dia baru saja pulang dari Hokkaido", "Dia tidak jadi pergi saat Golden Week"],
          optionRomajis: ["", "", "", ""],
          answer: 1,
          explain: "たのしみです berarti 'sangat menantikan' (untuk hal yang belum terjadi). Jebakannya tertukar dengan たのしかったです (lampau: sudah terjadi dan menyenangkan)."
        },
        {
          id: "c77-e",
          type: "type-answer",
          instruction: "Tulis kalimat keinginan yang sesuai dengan situasi berikut.",
          scenario: "Temanmu bertanya tempat apa yang ingin kamu kunjungi atau coba di Jepang. Kamu ingin mendaki Gunung Fuji.",
          prompt: "Katakan: 'Saya ingin mendaki Gunung Fuji.'",
          accepted: ["ふじさんにのぼりたいです", "ふじさんにのぼりたいです。", "ふじさんへのぼりたいです", "ふじさんにのぼってみたいです"],
          answer: "ふじさんにのぼりたいです",
          answerRomaji: "Fujisan ni noboritai desu.",
          explain: "Akar kata kerja のぼり (dari のぼります) + たいです menyatakan keinginan. Gunung yang didaki memakai partikel に."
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
        },
        {
          id: "c78-c",
          type: "reading-choice",
          instruction: "Baca postingan media sosial tentang perjalanan ke Kyoto berikut, lalu jawab pertanyaan.",
          materialTitle: "SNSのとうこう（きょうと）",
          materialLines: [
            { jp: "きょうとは、とてもきれいでした。", romaji: "Kyouto wa, totemo kirei deshita.", id: "Kyoto sangat indah." },
            { jp: "それに、ごはんもおいしかったです。", romaji: "Soreni, gohan mo oishikatta desu.", id: "Selain itu, makanannya juga enak." },
            { jp: "でも、バスのまちじかんがながかったです。", romaji: "Demo, basu no machijikan ga nagakatta desu.", id: "Tetapi waktu tunggu busnya lama." }
          ],
          question: "Hal kurang menyenangkan apa yang dialami penulis di Kyoto?",
          options: ["Makanannya tidak enak", "Cuacanya sangat buruk", "Waktu tunggu busnya lama", "Hotelnya terlalu mahal"],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "Kata でも membuka hal yang berlawanan (negatif): バスのまちじかんがながかったです (waktu tunggu busnya lama). それに justru menambah kesan positif sebelumnya."
        },
        {
          id: "c78-d",
          type: "type-answer",
          instruction: "Tulis kalimat postingan singkat tentang perjalanan.",
          scenario: "Kamu mengunggah foto cuaca cerah dari liburanmu dan ingin menulis bahwa cuacanya bagus.",
          prompt: "Tulis: 'Cuacanya bagus.' (lampau)",
          accepted: ["てんきがよかったです", "てんきがよかったです。", "おてんきがよかったです", "とてもてんきがよかったです"],
          answer: "てんきがよかったです",
          answerRomaji: "Tenki ga yokatta desu.",
          explain: "Bentuk lampau tidak beraturan dari いい (bagus) adalah よかったです, bukan いかったです. Ini pengecualian wajib dihafal di level A1."
        },
        {
          id: "c78-e",
          type: "type-answer",
          instruction: "Tulis kalimat persiapan perjalanan/tinggal di Jepang.",
          scenario: "Temanmu menanyakan apakah kamu membawa kartu asuransi kesehatan terintegrasi My Number saat bepergian di Jepang.",
          prompt: "Jawab: 'Saya membawa kartu asuransi My Number.'",
          accepted: ["マイナほけんしょうをもっています", "まいなほけんしょうをもっています", "マイナほけんしょうをもっています。", "はい、マイナほけんしょうをもっています"],
          answer: "マイナほけんしょうをもっています",
          answerRomaji: "Maina hokenshou o motte imasu.",
          explain: "マイナほけんしょう adalah kartu asuransi kesehatan terintegrasi My Number di Jepang modern. Pola N をもっています menyatakan benda yang sedang dibawa atau dimiliki."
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
        },
        {
          id: "c79-c",
          type: "audio-choice",
          instruction: "Dengarkan petunjuk di resepsionis onsen. Ke mana kamu harus pergi setelah membayar tiket?",
          scenario: "Kamu baru tiba di pemandian air panas dan membayar tiket masuk di resepsionis.",
          audio: "うけつけでチケットをかいましたね。では、みぎののれんからはいって、だついじょでふくをぬいでください。",
          options: ["Langsung berendam memakai baju di kolam terbuka", "Kembali ke luar gedung melalui pintu selatan", "Naik lift ke lantai atap", "Masuk dari tirai kanan lalu lepas baju di ruang ganti"],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "だついじょ adalah ruang melepas pakaian dan loker penyimpanan sebelum masuk ke area mandi. Jebakannya langsung menuju kolam tanpa melewati だついじょ."
        },
        {
          id: "c79-d",
          type: "audio-choice",
          instruction: "Dengarkan percakapan. Di mana tanda area pemandian pria?",
          scenario: "Kamu baru pertama kali datang ke onsen bersama rekan dan mengecek tirai pintu masuk.",
          audio: "すみません、おとこゆはどちらですか。あおいのがおとこゆ、あかいのがおんなゆですよ。",
          options: ["Yang bertirai merah", "Yang bertirai biru", "Yang bertirai putih", "Di meja resepsionis"],
          optionRomajis: ["", "", "", ""],
          answer: 1,
          explain: "Di pemandian umum/onsen Jepang, おとこゆ (pria) umumnya bertirai biru atau abu-abu (あおい), sedangkan おんなゆ (wanita) bertirai merah atau oranye (あかい). Jebakannya salah masuk karena tertukar warna tirai."
        },
        {
          id: "c79-e",
          type: "type-answer",
          instruction: "Tulis kalimat keinginan saat membahas liburan wisata.",
          scenario: "Saat merencanakan liburan ke Hakone bersama teman, kamu ingin mengungkapkan bahwa kamu ingin berendam di onsen.",
          prompt: "Katakan: 'Saya ingin berendam di onsen.'",
          accepted: ["おんせんにはいりたいです", "おんせんにはいりたいです。", "おんせんにはいってみたいです", "おんせんにいきたいです"],
          answer: "おんせんにはいりたいです",
          answerRomaji: "Onsen ni hairitai desu.",
          explain: "Untuk berendam di pemandian air panas digunakan kata kerja はいります (masuk) + partikel に, bukan おんせんをみます. Bentuk keinginannya adalah はいりたいです."
        }
      ]
    }
  };
  const target = (window.MNN_IRODORI_A1_CANDO_TESTS = window.MNN_IRODORI_A1_CANDO_TESTS || {});
  Object.keys(tests).forEach((key) => { target[key] = tests[key]; });
})();
