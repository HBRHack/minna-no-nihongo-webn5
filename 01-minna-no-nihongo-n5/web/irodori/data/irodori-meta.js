/* Irodori A1 (にゅうもん / Starter) — Metadata 9 Topik · 18 Bab · 79 Can-do
 * Jalur pendamping hidup & kerja praktis di Jepang (terisolasi dari bank soal Minna N5).
 * Mode percakapan Kana murni (100% Hiragana & Katakana, 0 Kanji); audio kana murni.
 */
(function (root) {
  "use strict";

  const topics = [
    {
      id: "t1",
      num: 1,
      wave: 1,
      icon: "👋",
      titleJp: "にほんごをはなしてみよう",
      titleRomaji: "Nihongo o hanashite miyou",
      titleEn: "Starting to Speak Japanese",
      titleId: "Mulai Berbicara Bahasa Jepang",
      babIds: [1, 2]
    },
    {
      id: "t2",
      num: 2,
      wave: 1,
      icon: "🪪",
      titleJp: "わたしのこと",
      titleRomaji: "Watashi no koto",
      titleEn: "About Myself",
      titleId: "Tentang Diri Sendiri",
      babIds: [3, 4]
    },
    {
      id: "t3",
      num: 3,
      wave: 1,
      icon: "🍱",
      titleJp: "すきなたべもの",
      titleRomaji: "Suki na tabemono",
      titleEn: "My Favorite Foods",
      titleId: "Makanan Favorit & Pesan Makan",
      babIds: [5, 6]
    },
    {
      id: "t4",
      num: 4,
      wave: 2,
      icon: "🏠",
      titleJp: "いえとしょくば",
      titleRomaji: "Ie to shokuba",
      titleEn: "Homes and Workplaces",
      titleId: "Rumah & Tempat Kerja",
      babIds: [7, 8]
    },
    {
      id: "t5",
      num: 5,
      wave: 2,
      icon: "⏰",
      titleJp: "まいにちのせいかつ",
      titleRomaji: "Mainichi no seikatsu",
      titleEn: "Daily Life",
      titleId: "Kehidupan Harian & Instruksi Kerja",
      babIds: [9, 10]
    },
    {
      id: "t6",
      num: 6,
      wave: 2,
      icon: "🎯",
      titleJp: "すきなこと",
      titleRomaji: "Suki na koto",
      titleEn: "What I Like to Do",
      titleId: "Hobi & Acara Bersama",
      babIds: [11, 12]
    },
    {
      id: "t7",
      num: 7,
      wave: 3,
      icon: "🚃",
      titleJp: "まちをあるく",
      titleRomaji: "Machi o aruku",
      titleEn: "Walking around Town",
      titleId: "Transportasi & Keliling Kota",
      babIds: [13, 14]
    },
    {
      id: "t8",
      num: 8,
      wave: 3,
      icon: "🛍️",
      titleJp: "おみせで",
      titleRomaji: "Omise de",
      titleEn: "At Stores",
      titleId: "Belanja, Kasir Modern, & Diskon",
      babIds: [15, 16]
    },
    {
      id: "t9",
      num: 9,
      wave: 3,
      icon: "♨️",
      titleJp: "やすみのひ",
      titleRomaji: "Yasumi no hi",
      titleEn: "Holidays",
      titleId: "Akhir Pekan, Liburan, & Wisata",
      babIds: [17, 18]
    }
  ];

  const lessons = [
    {
      num: 1,
      topicId: "t1",
      wave: 1,
      titleJp: "おはようございます",
      titleRomaji: "Ohayou gozaimasu",
      titleId: "Salam & Stiker Chat",
      themeId: "Salam bertemu, pamit pulang, terima kasih, minta maaf, dan stiker chat sehari-hari.",
      candoIds: ["01", "02", "03", "04"],
      highlightBadge: ""
    },
    {
      num: 2,
      topicId: "t1",
      wave: 1,
      titleJp: "もういちど、おねがいします",
      titleRomaji: "Mou ichido, onegaishimasu",
      titleId: "Minta Ulang & Tanya Istilah",
      themeId: "Meminta lawan bicara mengulang, menanyakan bahasa yang dikuasai, dan menanyakan kosakata Jepang.",
      candoIds: ["05", "06", "07"],
      highlightBadge: ""
    },
    {
      num: 3,
      topicId: "t2",
      wave: 1,
      titleJp: "はじめまして",
      titleRomaji: "Hajimemashite",
      titleId: "Perkenalan, Name Tag & Formulir",
      themeId: "Perkenalan nama dan asal negara, membaca name tag, serta mengisi formulir data diri.",
      candoIds: ["08", "09", "10", "11"],
      highlightBadge: ""
    },
    {
      num: 4,
      topicId: "t2",
      wave: 1,
      titleJp: "とうきょうにすんでいます",
      titleRomaji: "Toukyou ni sunde imasu",
      titleId: "Keluarga, Usia, Foto & SNS",
      themeId: "Memperkenalkan keluarga, tempat tinggal, usia, foto, serta postingan media sosial singkat.",
      candoIds: ["12", "13", "14", "15"],
      highlightBadge: ""
    },
    {
      num: 5,
      topicId: "t3",
      wave: 1,
      titleJp: "さかな、すきですか？",
      titleRomaji: "Sakana, suki desu ka?",
      titleId: "Suka/Tidak Suka, Minum & Sarapan",
      themeId: "Menyatakan makanan favorit atau pantangan, menawarkan minum, dan bercerita tentang sarapan.",
      candoIds: ["16", "17", "18", "19", "20"],
      highlightBadge: ""
    },
    {
      num: 6,
      topicId: "t3",
      wave: 1,
      titleJp: "えだまめ2つください",
      titleRomaji: "Edamame futatsu kudasai",
      titleId: "Fast Food, Restoran & Papan Kedai",
      themeId: "Membaca menu cepat saji, memesan makan di tempat atau bawa pulang, serta membaca papan kedai.",
      candoIds: ["21", "22", "23", "24", "25"],
      highlightBadge: ""
    },
    {
      num: 7,
      topicId: "t4",
      wave: 2,
      titleJp: "へやが4つあります",
      titleRomaji: "Heya ga yottsu arimasu",
      titleId: "Denah Rumah & Tombol Elektronik",
      themeId: "Menjelaskan denah rumah, mengecek fasilitas, mendeskripsikan kamar, dan membaca tombol alat elektronik.",
      candoIds: ["26", "27", "28", "29", "30"],
      highlightBadge: ""
    },
    {
      num: 8,
      topicId: "t4",
      wave: 2,
      titleJp: "しょくどうにいます",
      titleRomaji: "Shokudou ni imasu",
      titleId: "Ruang Kantor, Posisi & Papan Pintu",
      themeId: "Mengenal ruang kerja, menanyakan keberadaan rekan, letak alat kerja, dan papan pintu ruangan.",
      candoIds: ["31", "32", "33", "34"],
      highlightBadge: ""
    },
    {
      num: 9,
      topicId: "t5",
      wave: 2,
      titleJp: "なんじにおきますか？",
      titleRomaji: "Nanji ni okimasu ka?",
      titleId: "Jadwal Harian & Schedule Board",
      themeId: "Menceritakan jam bangun dan aktivitas harian, membaca papan jadwal, serta mengatur hari kosong.",
      candoIds: ["35", "36", "37", "38"],
      highlightBadge: ""
    },
    {
      num: 10,
      topicId: "t5",
      wave: 2,
      titleJp: "ホチキスかしてください",
      titleRomaji: "Hochikisu kashite kudasai",
      titleId: "Instruksi Kerja, Memo, Pinjam Alat & Checklist",
      themeId: "Menerima instruksi kerja singkat, mengonfirmasi jumlah, membaca memo, meminjam alat, dan mengecek perlengkapan.",
      candoIds: ["39", "40", "41", "42", "43"],
      highlightBadge: "⭐ Prioritas Kerja / SSW"
    },
    {
      num: 11,
      topicId: "t6",
      wave: 2,
      titleJp: "しゅみはなんですか？",
      titleRomaji: "Shumi wa nan desu ka?",
      titleId: "Hobi, Libur & Profil SNS",
      themeId: "Berbincang soal hobi, budaya pop/olahraga favorit, kebiasaan hari libur, dan profil media sosial.",
      candoIds: ["44", "45", "46", "47"],
      highlightBadge: ""
    },
    {
      num: 12,
      topicId: "t6",
      wave: 2,
      titleJp: "いっしょにいきましょう",
      titleRomaji: "Issho ni ikimashou",
      titleId: "Pengumuman Acara & Balas Ajakan",
      themeId: "Membaca poster acara, mengajak teman/rekan kerja, dan membalas undangan lewat chat dengan sopan.",
      candoIds: ["48", "49", "50", "51"],
      highlightBadge: ""
    },
    {
      num: 13,
      topicId: "t7",
      wave: 3,
      titleJp: "なんばんせんですか？",
      titleRomaji: "Nanbansen desu ka?",
      titleId: "Transit Kereta/Bus & Rambu Stasiun",
      themeId: "Menanyakan jalur peron, mendengar pengumuman stasiun, lama perjalanan, rute, dan membaca rambu stasiun.",
      candoIds: ["52", "53", "54", "55", "56"],
      highlightBadge: ""
    },
    {
      num: 14,
      topicId: "t7",
      wave: 3,
      titleJp: "トイレはどこですか？",
      titleRomaji: "Toire wa doko desu ka?",
      titleId: "Tanya Lokasi, Posisi & Jam Buka Toko",
      themeId: "Menanyakan letak toilet/ATM, mengabarkan posisi lewat telepon, kesan kota, dan papan jam buka toko.",
      candoIds: ["57", "58", "59", "60"],
      highlightBadge: ""
    },
    {
      num: 15,
      topicId: "t8",
      wave: 3,
      titleJp: "カメラはなんがいですか？",
      titleRomaji: "Kamera wa nangai desu ka?",
      titleId: "Floor Guide & Rambu Mal",
      themeId: "Menanyakan toko dan lantai di gedung, membaca floor guide, berkomentar soal barang, dan rambu mal.",
      candoIds: ["61", "62", "63", "64", "65"],
      highlightBadge: ""
    },
    {
      num: 16,
      topicId: "t8",
      wave: 3,
      titleJp: "これ、いくらですか？",
      titleRomaji: "Kore, ikura desu ka?",
      titleId: "Harga, Konbini, Self-Checkout/QR & Diskon",
      themeId: "Mendengar dan menanyakan harga, membeli per berat/jumlah, transaksi kasir modern (self-checkout/QR/IC), dan papan diskon.",
      candoIds: ["66", "67", "68", "69", "70"],
      highlightBadge: "💳 Modern 2025–2026"
    },
    {
      num: 17,
      topicId: "t9",
      wave: 3,
      titleJp: "しゅうまつはなにをしましたか？",
      titleRomaji: "Shuumatsu wa nani o shimashita ka?",
      titleId: "Akhir Pekan, Tarif & Chat Pulang",
      themeId: "Menceritakan kegiatan akhir pekan, kesan, foto liburan, membaca tabel tarif fasilitas, dan chat sampai rumah.",
      candoIds: ["71", "72", "73", "74", "75"],
      highlightBadge: ""
    },
    {
      num: 18,
      topicId: "t9",
      wave: 3,
      titleJp: "にほんでなにがしたい？",
      titleRomaji: "Nihon de nani ga shitai?",
      titleId: "Rencana Liburan, Impian & Wisata/Onsen",
      themeId: "Membahas rencana liburan, hal yang ingin dilakukan di Jepang, postingan perjalanan, dan pengalaman wisata/onsen.",
      candoIds: ["76", "77", "78", "79"],
      highlightBadge: ""
    }
  ];

  const candos = [
    // Bab 1 (01–04)
    { no: "01", lesson: 1, topicId: "t1", titleJp: "あったときにあいさつができる", titleRomaji: "Atta toki ni aisatsu ga dekiru", descId: "Saya bisa mengucapkan salam saat bertemu orang di pagi, siang, atau malam hari.", audio: "あったときにあいさつができる" },
    { no: "02", lesson: 1, topicId: "t1", titleJp: "わかれるときにあいさつができる", titleRomaji: "Wakareru toki ni aisatsu ga dekiru", descId: "Saya bisa mengucapkan salam pamit saat pulang kerja atau berpisah dengan rekan.", audio: "わかれるときにあいさつができる" },
    { no: "03", lesson: 1, topicId: "t1", titleJp: "おれいやしゃざいのあいさつができる", titleRomaji: "Orei ya shazai no aisatsu ga dekiru", descId: "Saya bisa mengucapkan terima kasih dan meminta maaf dengan ungkapan yang tepat.", audio: "おれいやしゃざいのあいさつができる" },
    { no: "04", lesson: 1, topicId: "t1", titleJp: "メッセージスタンプなどのみじかいあいさつがよめる", titleRomaji: "Messeeji sutanpu nado no mijikai aisatsu ga yomeru", descId: "Saya bisa memahami salam singkat pada stiker chat atau pesan singkat.", audio: "めっせーじすたんぷなどのみじかいあいさつがよめる" },
    // Bab 2 (05–07)
    { no: "05", lesson: 2, topicId: "t1", titleJp: "もういちどいってもらったり、ゆっくりはなしてもらったりできる", titleRomaji: "Mou ichido itte morattari, yukkuri hanashite morattari dekiru", descId: "Saya bisa meminta lawan bicara mengulang atau berbicara lebih pelan saat belum jelas.", audio: "もういちどいってもらったり、ゆっくりはなしてもらったりできる" },
    { no: "06", lesson: 2, topicId: "t1", titleJp: "なにごがわかるかきいたりこたえたりできる", titleRomaji: "Nanigo ga wakaru ka kiitari kotaetari dekiru", descId: "Saya bisa menanyakan dan menjawab bahasa apa yang bisa dipahami atau digunakan.", audio: "なにごがわかるかきいたりこたえたりできる" },
    { no: "07", lesson: 2, topicId: "t1", titleJp: "ものやしゃしんをみせて、にほんごでなんというかきける", titleRomaji: "Mono ya shashin o misete, Nihongo de nan to iu ka kikeru", descId: "Saya bisa menunjukkan benda atau foto lalu bertanya apa sebutannya dalam bahasa Jepang.", audio: "ものやしゃしんをみせて、にほんごでなんというかきける" },
    // Bab 3 (08–11)
    { no: "08", lesson: 3, topicId: "t2", titleJp: "じぶんのなまえやしゅっしんをいってじこしょうかいができる", titleRomaji: "Jibun no namae ya shusshin o itte jikoshoukai ga dekiru", descId: "Saya bisa memperkenalkan diri dengan menyebutkan nama dan negara/kota asal.", audio: "じぶんのなまえやしゅっしんをいってじこしょうかいができる" },
    { no: "09", lesson: 3, topicId: "t2", titleJp: "なふだやめいしをみてなまえをよめる", titleRomaji: "Nafuda ya meishi o mite namae o yomeru", descId: "Saya bisa membaca nama dan asal dari name tag atau kartu nama sederhana.", audio: "なふだやめいしをみてなまえをよめる" },
    { no: "10", lesson: 3, topicId: "t2", titleJp: "あいてのしゅっしんやすんでいたばしょをきける", titleRomaji: "Aite no shusshin ya sunde ita basho o kikeru", descId: "Saya bisa menanyakan asal negara atau kota lawan bicara.", audio: "あいてのしゅっしんやすんでいたばしょをきける" },
    { no: "11", lesson: 3, topicId: "t2", titleJp: "もうしこみしょになまえやせいねんがっぴなどのきほんじょうほうをかける", titleRomaji: "Moushikomisho ni namae ya seinengappi nado no kihon jouhou o kakeru", descId: "Saya bisa mengisi data dasar seperti nama, tanggal lahir, dan kontak di formulir atau form online.", audio: "もうしこみしょになまえやせいねんがっぴなどのきほんじょうほうをかける" },
    // Bab 4 (12–15)
    { no: "12", lesson: 4, topicId: "t2", titleJp: "じぶんのかぞくについてかんたんにしょうかいできる", titleRomaji: "Jibun no kazoku ni tsuite kantan ni shoukai dekiru", descId: "Saya bisa memperkenalkan anggota keluarga secara singkat.", audio: "じぶんのかぞくについてかんたんにしょうかいできる" },
    { no: "13", lesson: 4, topicId: "t2", titleJp: "すんでいるばしょやねんれいについてきいたりこたえたりできる", titleRomaji: "Sunde iru basho ya nenrei ni tsuite kiitari kotaetari dekiru", descId: "Saya bisa menanyakan dan menjawab tempat tinggal serta usia dengan sopan.", audio: "すんでいるばしょやねんれいについてきいたりこたえたりできる" },
    { no: "14", lesson: 4, topicId: "t2", titleJp: "しゃしんをみせながらかぞくやペットについてはなせる", titleRomaji: "Shashin o misenagara kazoku ya petto ni tsuite hanaseru", descId: "Saya bisa bercerita singkat tentang keluarga atau hewan peliharaan sambil menunjukkan foto.", audio: "しゃしんをみせながらかぞくやぺっとについてはなせる" },
    { no: "15", lesson: 4, topicId: "t2", titleJp: "SNSのみじかいじこしょうかいやとうこうがよめる", titleRomaji: "SNS no mijikai jikoshoukai ya toukou ga yomeru", descId: "Saya bisa memahami postingan atau perkenalan pendek di media sosial.", audio: "えすえぬえすのみじかいじこしょうかいやとうこうがよめる" },
    // Bab 5 (16–20)
    { no: "16", lesson: 5, topicId: "t3", titleJp: "すきなたべものやきらいなたべものをいえる", titleRomaji: "Suki na tabemono ya kirai na tabemono o ieru", descId: "Saya bisa menyebutkan makanan atau bahan yang saya suka dan tidak suka.", audio: "すきなたべものやきらいなたべものをいえる" },
    { no: "17", lesson: 5, topicId: "t3", titleJp: "にほんのりょうりについてたべられるかどうかこたえられる", titleRomaji: "Nihon no ryouri ni tsuite taberareru ka dou ka kotaerareru", descId: "Saya bisa menjawab dengan halus apakah bisa memakan suatu hidangan Jepang atau tidak.", audio: "にほんのりょうりについてたべられるかどうかこたえられる" },
    { no: "18", lesson: 5, topicId: "t3", titleJp: "のみものをすすめたり、なにをのみたいかこたえたりできる", titleRomaji: "Nomimono o susumetari, nani o nomitai ka kotaetari dekiru", descId: "Saya bisa menawarkan minuman dan menjawab minuman apa yang diinginkan.", audio: "のみものをすすめたり、なにをのみたいかこたえたりできる" },
    { no: "19", lesson: 5, topicId: "t3", titleJp: "あさごはんになにをたべるかかんたんにはなせる", titleRomaji: "Asagohan ni nani o taberu ka kantan ni hanaseru", descId: "Saya bisa menceritakan menu sarapan sehari-hari secara singkat.", audio: "あさごはんになにをたべるかかんたんにはなせる" },
    { no: "20", lesson: 5, topicId: "t3", titleJp: "りょうりのしゃしんについたみじかいコメントがよめる", titleRomaji: "Ryouri no shashin ni tsuita mijikai komento ga yomeru", descId: "Saya bisa membaca caption pendek pada postingan foto makanan di media sosial.", audio: "りょうりのしゃしんについたみじかいこめんとがよめる" },
    // Bab 6 (21–25)
    { no: "21", lesson: 6, topicId: "t3", titleJp: "ファストフードのメニューをみてりょうりとねだんがわかる", titleRomaji: "Fasutofuudo no menyuu o mite ryouri to nedan ga wakaru", descId: "Saya bisa membaca nama menu, paket, dan harga pada menu restoran cepat saji.", audio: "ふぁすとふーどのめにゅーをみてりょうりとねだんがわかる" },
    { no: "22", lesson: 6, topicId: "t3", titleJp: "てんないでたべるかもちかえりかこたえてちゅうもんできる", titleRomaji: "Tennai de taberu ka mochikaeri ka kotaete chuumon dekiru", descId: "Saya bisa memesan makanan dan menjawab makan di tempat atau bungkus bawa pulang.", audio: "てんないでたべるかもちかえりかこたえてちゅうもんできる" },
    { no: "23", lesson: 6, topicId: "t3", titleJp: "ともだちといっしょにみせでなにをたのむかはなせる", titleRomaji: "Tomodachi to issho ni mise de nani o tanomu ka hanaseru", descId: "Saya bisa berdiskusi dan memutuskan pesanan makan bersama teman atau rekan kerja.", audio: "ともだちといっしょにみせでなにをたのむかはなせる" },
    { no: "24", lesson: 6, topicId: "t3", titleJp: "てんいんにみずやおさら、おしぼりなどをたのめる", titleRomaji: "Ten'in ni mizu ya osara, oshibori nado o tanomeru", descId: "Saya bisa meminta air, piring tambahan, gelas, atau lap tangan basah kepada staf kedai.", audio: "てんいんにみずやおさら、おしぼりなどをたのめる" },
    { no: "25", lesson: 6, topicId: "t3", titleJp: "おみせのかんばんをみてなにのみせかわかる", titleRomaji: "Omise no kanban o mite nan no mise ka wakaru", descId: "Saya bisa mengenali jenis restoran atau kedai dari papan namanya.", audio: "おみせのかんばんをみてなんのみせかわかる" },
    // Bab 7 (26–30)
    { no: "26", lesson: 7, topicId: "t4", titleJp: "いえのなかのへややばしょについてしょうかいできる", titleRomaji: "Ie no naka no heya ya basho ni tsuite shoukai dekiru", descId: "Saya bisa menjelaskan bagian dan ruangan yang ada di rumah atau tempat tinggal.", audio: "いえのなかのへややばしょについてしょうかいできる" },
    { no: "27", lesson: 7, topicId: "t4", titleJp: "へやにかぐやかでんがあるかどうかきいたりこたえたりできる", titleRomaji: "Heya ni kagu ya kaden ga aru ka dou ka kiitari kotaetari dekiru", descId: "Saya bisa menanyakan dan menjawab ada atau tidaknya perabot dan alat elektronik.", audio: "へやにかぐやかでんがあるかどうかきいたりこたえたりできる" },
    { no: "28", lesson: 7, topicId: "t4", titleJp: "すんでいるへやのひろさやとくちょうをかんたんにいえる", titleRomaji: "Sunde iru heya no hirosa ya tokuchou o kantan ni ieru", descId: "Saya bisa mendeskripsikan kondisi kamar seperti luas, sempit, baru, atau nyaman.", audio: "すんでいるへやのひろさやとくちょうをかんたんにいえる" },
    { no: "29", lesson: 7, topicId: "t4", titleJp: "どんなしゅるいのいえにすんでいるかはなせる", titleRomaji: "Donna shurui no ie ni sunde iru ka hanaseru", descId: "Saya bisa menyebutkan jenis hunian seperti apartemen, manshon, atau asrama.", audio: "どんなしゅるいのいえにすんでいるかはなせる" },
    { no: "30", lesson: 7, topicId: "t4", titleJp: "エアコンやせんたくきなどのボタンひょうじがよめる", titleRomaji: "Eakon ya sentakuki nado no botan hyouji ga yomeru", descId: "Saya bisa membaca label tombol dasar pada remote AC dan panel mesin cuci.", audio: "えあこんやせんたくきなどのぼたんひょうじがよめる" },
    // Bab 8 (31–34)
    { no: "31", lesson: 8, topicId: "t4", titleJp: "しょくばやしせつのなかのへやをあんないしてもらってりかいできる", titleRomaji: "Shokuba ya shisetsu no naka no heya o annai shite moratte rikai dekiru", descId: "Saya bisa memahami penjelasan singkat saat diajak berkeliling ruangan tempat kerja.", audio: "しょくばやしせつのなかのへやをあんないしてもらってりかいできる" },
    { no: "32", lesson: 8, topicId: "t4", titleJp: "ひとがどこにいるかきいたりこたえたりできる", titleRomaji: "Hito ga doko ni iru ka kiitari kotaetari dekiru", descId: "Saya bisa menanyakan dan memberi tahu di ruangan mana rekan kerja sedang berada.", audio: "ひとがどこにいるかきいたりこたえたりできる" },
    { no: "33", lesson: 8, topicId: "t4", titleJp: "どうぐやびひんがどこにあるかきいたりこたえたりできる", titleRomaji: "Dougu ya bihin ga doko ni aru ka kiitari kotaetari dekiru", descId: "Saya bisa menanyakan dan menunjukkan letak barang atau alat kerja di kantor/pabrik.", audio: "どうぐやびひんがどこにあるかきいたりこたえたりできる" },
    { no: "34", lesson: 8, topicId: "t4", titleJp: "しょくばのドアプレートやひょうじをよんでへやがわかる", titleRomaji: "Shokuba no doapureeto ya hyouji o yonde heya ga wakaru", descId: "Saya bisa membaca papan nama pintu untuk mengenali fungsi ruangan di tempat kerja.", audio: "しょくばのどあぷれーとやひょうじをよんでへやがわかる" },
    // Bab 9 (35–38)
    { no: "35", lesson: 9, topicId: "t5", titleJp: "なんじにおきるか・ねるかなどのじかんをはなせる", titleRomaji: "Nanji ni okiru ka / neru ka nado no jikan o hanaseru", descId: "Saya bisa menyebutkan jam bangun, tidur, dan rutinitas harian lainnya.", audio: "なんじにおきるか、ねるかなどのじかんをはなせる" },
    { no: "36", lesson: 9, topicId: "t5", titleJp: "いちにちのしごとやせいかつのスケジュールをせつめいできる", titleRomaji: "Ichinichi no shigoto ya seikatsu no sukejuuru o setsumei dekiru", descId: "Saya bisa menjelaskan urutan jadwal kerja atau aktivitas harian beserta jamnya.", audio: "いちにちのしごとやせいかつのすけじゅーるをせつめいできる" },
    { no: "37", lesson: 9, topicId: "t5", titleJp: "よていひょうやホワイトボードをみてじかんやよていがわかる", titleRomaji: "Yoteihyou ya howaitoboodo o mite jikan ya yotei ga wakaru", descId: "Saya bisa membaca schedule board kantor untuk mengetahui jam shift atau agenda rapat.", audio: "よていひょうやほわいとぼーどをみてじかんやよていがわかる" },
    { no: "38", lesson: 9, topicId: "t5", titleJp: "つごうのいいひやようびをそうだんしてきめられる", titleRomaji: "Tsugou no ii hi ya youbi o soudan shite kimerareru", descId: "Saya bisa menyampaikan hari atau waktu luang untuk mengatur jadwal bersama.", audio: "つごうのいいひやようびをそうだんしてきめられる" },
    // Bab 10 (39–43) — Prioritas SSW
    { no: "39", lesson: 10, topicId: "t5", titleJp: "しょくばでのみじかいさぎょうしじをきいてりかいできる", titleRomaji: "Shokuba de no mijikai sagyou shiji o kiite rikai dekiru", descId: "Saya bisa memahami instruksi kerja singkat seperti meletakkan, merapikan, atau membuang barang.", audio: "しょくばでのみじかいさぎょうしじをきいてりかいできる" },
    { no: "40", lesson: 10, topicId: "t5", titleJp: "しじされたかずやないようをききかえしてかくにんできる", titleRomaji: "Shiji sareta kazu ya naiyou o kikikaeshite kakunin dekiru", descId: "Saya bisa mengonfirmasi ulang jumlah atau detail tugas agar tidak salah kerja.", audio: "しじされたかずやないようをききかえしてかくにんできる" },
    { no: "41", lesson: 10, topicId: "t5", titleJp: "しょくばのみじかいてがきメモをよんでないようがわかる", titleRomaji: "Shokuba no mijikai tegaki memo o yonde naiyou ga wakaru", descId: "Saya bisa memahami memo tulisan tangan pendek terkait tugas atau pesan rekan kerja.", audio: "しょくばのみじかいてがきめもをよんでないようがわかる" },
    { no: "42", lesson: 10, topicId: "t5", titleJp: "しごとでひつようなどうぐやじゅうでんきなどをかりられる", titleRomaji: "Shigoto de hitsuyou na dougu ya juudenki nado o karirareru", descId: "Saya bisa meminta izin meminjam alat kantor, stapler, atau pengisi daya HP dengan sopan.", audio: "しごとでひつようなどうぐやじゅうでんきなどをかりられる" },
    { no: "43", lesson: 10, topicId: "t5", titleJp: "もちものやびひんのチェックリストをよんでかくにんできる", titleRomaji: "Mochimono ya bihin no chekkurisuto o yonde kakunin dekiru", descId: "Saya bisa membaca daftar periksa perlengkapan kerja dan mengecek kelengkapannya.", audio: "もちものやびひんのちぇっくりすとをよんでかくにんできる" },
    // Bab 11 (44–47)
    { no: "44", lesson: 11, topicId: "t6", titleJp: "じぶんのしゅみについてきいたりこたえたりできる", titleRomaji: "Jibun no shumi ni tsuite kiitari kotaetari dekiru", descId: "Saya bisa menanyakan dan menceritakan hobi pribadi kepada teman atau rekan kerja.", audio: "じぶんのしゅみについてきいたりこたえたりできる" },
    { no: "45", lesson: 11, topicId: "t6", titleJp: "すきなスポーツやアニメ、おんがくなどのわだいではなせる", titleRomaji: "Suki na supootsu ya anime, ongaku nado no wadai de hanaseru", descId: "Saya bisa berbincang ringan soal olahraga, musik, anime, atau hiburan yang disukai.", audio: "すきなすぽーつやあにめ、おんがくなどのわだいではなせる" },
    { no: "46", lesson: 11, topicId: "t6", titleJp: "やすみのひによくなにをしているかかんたんにはなせる", titleRomaji: "Yasumi no hi ni yoku nani o shite iru ka kantan ni hanaseru", descId: "Saya bisa menceritakan kebiasaan yang sering dilakukan pada hari libur.", audio: "やすみのひによくなにをしているかかんたんにはなせる" },
    { no: "47", lesson: 11, topicId: "t6", titleJp: "SNSのプロフィールをよんでしゅみがわかる", titleRomaji: "SNS no purofiiru o yonde shumi ga wakaru", descId: "Saya bisa membaca profil media sosial untuk mengetahui minat atau hobi seseorang.", audio: "えすえぬえすのぷろふぃーるをよんでしゅみがわかる" },
    // Bab 12 (48–51)
    { no: "48", lesson: 12, topicId: "t6", titleJp: "イベントのポスターやおしらせからにちじとばしょがわかる", titleRomaji: "Ibento no posutaa ya oshirase kara nichiji to basho ga wakaru", descId: "Saya bisa menemukan tanggal, jam, tempat, dan biaya pada poster atau pengumuman acara.", audio: "いべんとのぽすたーやおしらせからにちじとばしょがわかる" },
    { no: "49", lesson: 12, topicId: "t6", titleJp: "イベントにいっしょにいくかどうかかくにんできる", titleRomaji: "Ibento ni issho ni iku ka dou ka kakunin dekiru", descId: "Saya bisa menanyakan apakah seseorang tahu atau berencana hadir di suatu acara.", audio: "いべんとにいっしょにいくかどうかかくにんできる" },
    { no: "50", lesson: 12, topicId: "t6", titleJp: "ともだちやどうりょうをイベントやしょくじにさそえる", titleRomaji: "Tomodachi ya douryou o ibento ya shokuji ni sasoeru", descId: "Saya bisa mengajak teman atau rekan kerja untuk ikut acara atau makan bersama.", audio: "ともだちやどうりょうをいべんとやしょくじにさそえる" },
    { no: "51", lesson: 12, topicId: "t6", titleJp: "さそいのメッセージにしょうちやじたいのへんしんができる", titleRomaji: "Sasoi no messeeji ni shouchi ya jitai no henshin ga dekiru", descId: "Saya bisa membalas chat undangan dengan menyetujui atau menolak secara halus.", audio: "さそいのめっせーじにしょうちやじたいのへんしんができる" },
    // Bab 13 (52–56)
    { no: "52", lesson: 13, topicId: "t7", titleJp: "えきやバスていでなんばんせんか・いきさきはあっているかきける", titleRomaji: "Eki ya basutei de nanbansen ka / ikisaki wa atte iru ka kikeru", descId: "Saya bisa menanyakan nomor peron atau arah tujuan kereta dan bus.", audio: "えきやばすていでなんばんせんか、いきさきはあっているかきける" },
    { no: "53", lesson: 13, topicId: "t7", titleJp: "しゃないのえきめいアナウンスやげんざいちをきいてかくにんできる", titleRomaji: "Shanai no ekimei anaunsu ya genzaichi o kiite kakunin dekiru", descId: "Saya bisa mengenali pengumuman stasiun dan menanyakan posisi sekarang saat transit.", audio: "しゃないのえきめいあなうんすやげんざいちをきいてかくにんできる" },
    { no: "54", lesson: 13, topicId: "t7", titleJp: "もくてきちまでどれくらいじかんがかかるかきける", titleRomaji: "Mokutekichi made dore kurai jikan ga kakaru ka kikeru", descId: "Saya bisa menanyakan dan memahami perkiraan lama perjalanan sampai tujuan.", audio: "もくてきちまでどれくらいじかんがかかるかきける" },
    { no: "55", lesson: 13, topicId: "t7", titleJp: "しやくしょなどへのいきかたやのりかえをきける", titleRomaji: "Shiyakusho nado e no ikikata ya norikae o kikeru", descId: "Saya bisa menanyakan rute dan tempat transit untuk menuju balai kota atau fasilitas umum.", audio: "しやくしょなどへのいきかたやのりかえをきける" },
    { no: "56", lesson: 13, topicId: "t7", titleJp: "えきのあんないひょうじやホームのかんばんがよめる", titleRomaji: "Eki no annai hyouji ya hoomu no kanban ga yomeru", descId: "Saya bisa membaca papan petunjuk pintu keluar, jalur kereta, dan rambu di stasiun.", audio: "えきのあんないひょうじやほーむのかんばんがよめる" },
    // Bab 14 (57–60)
    { no: "57", lesson: 14, topicId: "t7", titleJp: "トイレやATM、コンビニのばしょをきける", titleRomaji: "Toire ya ATM, konbini no basho o kikeru", descId: "Saya bisa menanyakan lokasi toilet, ATM, atau minimarket terdekat.", audio: "といれやえーてぃーえむ、こんびにのばしょをきける" },
    { no: "58", lesson: 14, topicId: "t7", titleJp: "まちあわせのときでんわやチャットでいまどこにいるかつたえられる", titleRomaji: "Machiawase no toki denwa ya chatto de ima doko ni iru ka tsutaerareru", descId: "Saya bisa mengabarkan posisi saya secara jelas saat janjian lewat telepon atau chat.", audio: "まちあわせのときでんわやちゃっとでいまどこにいるかつたえられる" },
    { no: "59", lesson: 14, topicId: "t7", titleJp: "まちをあるいたかんそうをかんたんにいえる", titleRomaji: "Machi o aruita kansou o kantan ni ieru", descId: "Saya bisa mengungkapkan kesan singkat tentang suasana kota atau kawasan yang dikunjungi.", audio: "まちをあるいたかんそうをかんたんにいえる" },
    { no: "60", lesson: 14, topicId: "t7", titleJp: "おみせのえいぎょうじかんやていきゅうびのひょうじがよめる", titleRomaji: "Omise no eigyou jikan ya teikyuubi no hyouji ga yomeru", descId: "Saya bisa membaca papan status buka, persiapan, tutup libur tetap, dan jam operasional toko.", audio: "おみせのえいぎょうじかんやていきゅうびのひょうじがよめる" },
    // Bab 15 (61–65)
    { no: "61", lesson: 15, topicId: "t8", titleJp: "かいたいものがどこでうっているかきける", titleRomaji: "Kaitai mono ga doko de utte iru ka kikeru", descId: "Saya bisa menanyakan di mana bisa membeli barang kebutuhan tertentu.", audio: "かいたいものがどこでうっているかきける" },
    { no: "62", lesson: 15, topicId: "t8", titleJp: "みせやしょうぎょうしせつのフロアガイドをよめる", titleRomaji: "Mise ya shougyou shisetsu no furoa gaido o yomeru", descId: "Saya bisa membaca direktori lantai (floor guide) untuk mencari kategori toko di mal.", audio: "みせやしょうぎょうしせつのふろあがいどをよめる" },
    { no: "63", lesson: 15, topicId: "t8", titleJp: "さがしているしょうひんがなんがいにあるかてんいんにきける", titleRomaji: "Sagashite iru shouhin ga nangai ni aru ka ten'in ni kikeru", descId: "Saya bisa menanyakan lantai atau rak barang yang dicari kepada petugas toko.", audio: "さがしているしょうひんがなんがいにあるかてんいんにきける" },
    { no: "64", lesson: 15, topicId: "t8", titleJp: "みせでみたしょうひんのかんそうをともだちとはなせる", titleRomaji: "Mise de mita shouhin no kansou o tomodachi to hanaseru", descId: "Saya bisa memberikan komentar singkat tentang barang saat berbelanja bersama teman.", audio: "みせでみたしょうひんのかんそうをともだちとはなせる" },
    { no: "65", lesson: 15, topicId: "t8", titleJp: "しせつのエレベーターやあんないサインがよめる", titleRomaji: "Shisetsu no erebeetaa ya annai sain ga yomeru", descId: "Saya bisa memahami tombol lift dan rambu petunjuk di dalam gedung atau mal.", audio: "しせつのえれべーたーやあんないさいんがよめる" },
    // Bab 16 (66–70)
    { no: "66", lesson: 16, topicId: "t8", titleJp: "てんいんがいうしょうひんのねだんをききとれる", titleRomaji: "Ten'in ga iu shouhin no nedan o kikitoreru", descId: "Saya bisa menangkap angka harga barang yang disebutkan staf atau kasir.", audio: "てんいんがいうしょうひんのねだんをききとれる" },
    { no: "67", lesson: 16, topicId: "t8", titleJp: "しょうひんのねだんがいくらかしつもんできる", titleRomaji: "Shouhin no nedan ga ikura ka shitsumon dekiru", descId: "Saya bisa menanyakan harga barang kepada petugas toko secara sopan.", audio: "しょうひんのねだんがいくらかしつもんできる" },
    { no: "68", lesson: 16, topicId: "t8", titleJp: "おもさやこすうをしていしてかいものができる", titleRomaji: "Omosa ya kosuu o shitei shite kaimono ga dekiru", descId: "Saya bisa membeli bahan makanan dengan menyebutkan berat gram atau jumlah buah.", audio: "おもさやこすうをしていしてかいものができる" },
    { no: "69", lesson: 16, topicId: "t8", titleJp: "コンビニやセルフレジでかいけいのやりとりができる", titleRomaji: "Konbini ya serufureji de kaikei no yaritori ga dekiru", descId: "Saya bisa menanggapi pertanyaan kasir konbini serta membayar via tunai, QR, IC, atau self-checkout.", audio: "こんびにやせるふれじでかいけいのやりとりができる" },
    { no: "70", lesson: 16, topicId: "t8", titleJp: "スーパーのわりびきやはんがくなどのひょうじがよめる", titleRomaji: "Suupaa no waribiki ya hangaku nado no hyouji ga yomeru", descId: "Saya bisa memahami label potongan harga, setengah harga, dan diskon persen di supermarket.", audio: "すーぱーのわりびきやはんがくなどのひょうじがよめる" },
    // Bab 17 (71–75)
    { no: "71", lesson: 17, topicId: "t9", titleJp: "しゅうまつになにをしたかかんたんにはなせる", titleRomaji: "Shuumatsu ni nani o shita ka kantan ni hanaseru", descId: "Saya bisa menceritakan kegiatan yang saya lakukan saat akhir pekan.", audio: "しゅうまつになにをしたかかんたんにはなせる" },
    { no: "72", lesson: 17, topicId: "t9", titleJp: "でかけたばしょやイベントのかんそうをいえる", titleRomaji: "Dekaketa basho ya ibento no kansou o ieru", descId: "Saya bisa mengungkapkan perasaan atau kesan setelah pergi beraktivitas di hari libur.", audio: "でかけたばしょやいべんとのかんそうをいえる" },
    { no: "73", lesson: 17, topicId: "t9", titleJp: "しゃしんをみせながらやすみのひのできごとをはなせる", titleRomaji: "Shashin o misenagara yasumi no hi no dekigoto o hanaseru", descId: "Saya bisa menjelaskan siapa dan apa yang terjadi pada foto liburan.", audio: "しゃしんをみせながらやすみのひのできごとをはなせる" },
    { no: "74", lesson: 17, topicId: "t9", titleJp: "しせつのりょうきんひょうをみてにゅうじょうりょうなどがわかる", titleRomaji: "Shisetsu no ryoukinhyou o mite nyuujouryou nado ga wakaru", descId: "Saya bisa membaca tabel tarif masuk untuk dewasa, anak, atau pelajar di tempat wisata.", audio: "しせつのりょうきんひょうをみてにゅうじょうりょうなどがわかる" },
    { no: "75", lesson: 17, topicId: "t9", titleJp: "かえったあとにおくるみじかいメッセージがよんだりかけたりする", titleRomaji: "Kaetta ato ni okuru mijikai messeeji ga yondari kaketari suru", descId: "Saya bisa membaca dan mengirim pesan singkat setelah sampai di rumah.", audio: "かえったあとにおくるみじかいめっせーじがよんだりかけたりする" },
    // Bab 18 (76–79)
    { no: "76", lesson: 18, topicId: "t9", titleJp: "つぎのれんきゅうのよていやけいかくについてはなせる", titleRomaji: "Tsugi no renkyuu no yotei ya keikaku ni tsuite hanaseru", descId: "Saya bisa menceritakan rencana saat libur panjang seperti Golden Week.", audio: "つぎのれんきゅうのよていやけいかくについてはなせる" },
    { no: "77", lesson: 18, topicId: "t9", titleJp: "にほんでやってみたいことやいきたいばしょをいえる", titleRomaji: "Nihon de yatte mitai koto ya ikitai basho o ieru", descId: "Saya bisa menyebutkan impian, aktivitas, atau kota di Jepang yang ingin dikunjungi.", audio: "にほんでやってみたいことやいきたいばしょをいえる" },
    { no: "78", lesson: 18, topicId: "t9", titleJp: "りょこうについてかいたみじかいとうこうがよめる", titleRomaji: "Ryokou ni tsuite kaita mijikai toukou ga yomeru", descId: "Saya bisa membaca postingan media sosial singkat tentang pengalaman jalan-jalan.", audio: "りょこうについてかいたみじかいとうこうがよめる" },
    { no: "79", lesson: 18, topicId: "t9", titleJp: "おんせんやかんこうでなにをしたいか・どんなたいけんだったかはなせる", titleRomaji: "Onsen ya kankou de nani o shitai ka / donna taiken datta ka hanaseru", descId: "Saya bisa berbincang soal wisata, pemandian air panas, dan catatan persiapan tinggal/bepergian.", audio: "おんせんやかんこうでなにをしたいか、どんなたいけんだったかはなせる" }
  ];

  root.MNN_IRODORI_A1_META = {
    version: "1.0",
    level: "A1",
    storageKey: "mnn_irodori_a1_v1",
    topics,
    lessons,
    candos
  };
})(window);
