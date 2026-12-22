(function (root) {
  "use strict";
  const V = (root.MNN_IRODORI_A1_VOCAB = {});

  V[1] = [
    {
      group: "Salam Bertemu",
      items: [
        { jp: "おはようございます", romaji: "ohayou gozaimasu", id: "selamat pagi (sopan)", audio: "おはようございます", emoji: "🌅", kind: "statement" },
        { jp: "おはよう", romaji: "ohayou", id: "selamat pagi (akrab)", audio: "おはよう", emoji: "☀️", kind: "statement" },
        { jp: "こんにちは", romaji: "konnichiwa", id: "halo / selamat siang", audio: "こんにちは", emoji: "🌤️", kind: "statement" },
        { jp: "こんばんは", romaji: "konbanwa", id: "selamat malam", audio: "こんばんは", emoji: "🌆", kind: "statement" },
        { jp: "ひさしぶり", romaji: "hisashiburi", id: "lama tidak bertemu", audio: "ひさしぶり", emoji: "👋", kind: "statement" },
        { jp: "おげんきですか", romaji: "ogenki desu ka", id: "apa kabar?", audio: "おげんきですか", emoji: "😊", kind: "statement" },
        { jp: "げんきです", romaji: "genki desu", id: "kabar baik / sehat", audio: "げんきです", emoji: "💪", kind: "statement" }
      ]
    },
    {
      group: "Salam Berpisah & Tempat Kerja",
      items: [
        { jp: "さようなら", romaji: "sayounara", id: "selamat tinggal", audio: "さようなら", emoji: "👋", kind: "statement" },
        { jp: "じゃあ、また", romaji: "jaa, mata", id: "sampai jumpa lagi", audio: "じゃあ、また", emoji: "🙋", kind: "statement" },
        { jp: "またあした", romaji: "mata ashita", id: "sampai jumpa besok", audio: "またあした", emoji: "📅", kind: "statement" },
        { jp: "おさきにしつれいします", romaji: "osaki ni shitsurei shimasu", id: "permisi pulang duluan", audio: "おさきにしつれいします", emoji: "🚶", kind: "statement" },
        { jp: "おつかれさまでした", romaji: "otsukaresama deshita", id: "terima kasih atas kerja kerasnya", audio: "おつかれさまでした", emoji: "🙇", kind: "statement" },
        { jp: "しつれいします", romaji: "shitsurei shimasu", id: "permisi", audio: "しつれいします", emoji: "🚪", kind: "statement" },
        { jp: "おやすみなさい", romaji: "oyasuminasai", id: "selamat tidur", audio: "おやすみなさい", emoji: "🌙", kind: "statement" }
      ]
    },
    {
      group: "Terima Kasih & Permintaan Maaf",
      items: [
        { jp: "ありがとうございます", romaji: "arigatou gozaimasu", id: "terima kasih banyak", audio: "ありがとうございます", emoji: "🙏", kind: "statement" },
        { jp: "ありがとう", romaji: "arigatou", id: "terima kasih (akrab)", audio: "ありがとう", emoji: "😊", kind: "statement" },
        { jp: "いいえ", romaji: "iie", id: "sama-sama / tidak", audio: "いいえ", emoji: "😌", kind: "statement" },
        { jp: "すみません", romaji: "sumimasen", id: "permisi / maaf", audio: "すみません", emoji: "🙇", kind: "statement" },
        { jp: "ごめん", romaji: "gomen", id: "maaf (akrab)", audio: "ごめん", emoji: "😅", kind: "statement" },
        { jp: "ごめんなさい", romaji: "gomen nasai", id: "maafkan saya", audio: "ごめんなさい", emoji: "😔", kind: "statement" },
        { jp: "いたい", romaji: "itai", id: "aduh, sakit!", audio: "いたい", emoji: "😣", kind: "statement" }
      ]
    },
    {
      group: "Kosakata & Respons Pertama",
      items: [
        { jp: "これ", romaji: "kore", id: "ini", audio: "これ", emoji: "👉", kind: "word" },
        { jp: "どうぞ", romaji: "doozo", id: "silakan", audio: "どうぞ", emoji: "🤲", kind: "statement" },
        { jp: "あめ", romaji: "ame", id: "permen", audio: "あめ", emoji: "🍬", kind: "word" },
        { jp: "プレゼント", romaji: "purezento", id: "hadiah", audio: "プレゼント", emoji: "🎁", kind: "word" },
        { jp: "おとしましたよ", romaji: "otoshimashita yo", id: "barang anda jatuh, lho", audio: "おとしましたよ", emoji: "😱", kind: "statement" },
        { jp: "わあ", romaji: "waa", id: "wah! (terkejut / senang)", audio: "わあ", emoji: "🤩", kind: "statement" },
        { jp: "はい", romaji: "hai", id: "ya / baik", audio: "はい", emoji: "👌", kind: "statement" },
        { jp: "スタンプ", romaji: "sutanpu", id: "stiker pesan", audio: "スタンプ", emoji: "💬", kind: "word" }
      ]
    },
    {
      group: "Kosakata Dasar Sehari-hari",
      items: [
        { jp: "あさ", romaji: "asa", id: "pagi", audio: "あさ", emoji: "🌅", kind: "word" },
        { jp: "ひる", romaji: "hiru", id: "siang", audio: "ひる", emoji: "☀️", kind: "word" },
        { jp: "よる", romaji: "yoru", id: "malam", audio: "よる", emoji: "🌙", kind: "word" },
        { jp: "せんせい", romaji: "sensei", id: "guru", audio: "せんせい", emoji: "🧑‍🏫", kind: "word" },
        { jp: "がくせい", romaji: "gakusei", id: "pelajar", audio: "がくせい", emoji: "🎓", kind: "word" },
        { jp: "かいしゃいん", romaji: "kaishain", id: "karyawan perusahaan", audio: "かいしゃいん", emoji: "💼", kind: "word" },
        { jp: "ともだち", romaji: "tomodachi", id: "teman", audio: "ともだち", emoji: "👫", kind: "word" },
        { jp: "にほんご", romaji: "nihongo", id: "bahasa Jepang", audio: "にほんご", emoji: "🇯🇵", kind: "word" }
      ]
    }
  ];

  V[2] = [
    {
      group: "Bertanya & Respons Pemahaman",
      items: [
        { jp: "わかりました", romaji: "wakarimashita", id: "saya mengerti", audio: "わかりました", emoji: "👍", kind: "statement" },
        { jp: "わかります", romaji: "wakarimasu", id: "mengerti / paham", audio: "わかります", emoji: "💡", kind: "word" },
        { jp: "わかりません", romaji: "wakarimasen", id: "tidak mengerti", audio: "わかりません", emoji: "🤷", kind: "statement" },
        { jp: "できます", romaji: "dekimasu", id: "bisa / mampu", audio: "できます", emoji: "✅", kind: "word" },
        { jp: "すこし", romaji: "sukoshi", id: "sedikit", audio: "すこし", emoji: "🤏", kind: "word" },
        { jp: "よく", romaji: "yoku", id: "dengan baik / sering", audio: "よく", emoji: "🎯", kind: "word" },
        { jp: "もういちど", romaji: "mou ichido", id: "sekali lagi", audio: "もういちど", emoji: "🔁", kind: "word" },
        { jp: "ゆっくり", romaji: "yukkuri", id: "pelan-pelan", audio: "ゆっくり", emoji: "🐢", kind: "word" }
      ]
    },
    {
      group: "Angka Dasar (0 sampai 10)",
      items: [
        { jp: "ゼロ", romaji: "zero", id: "nol (0)", audio: "ゼロ", emoji: "0️⃣", kind: "word" },
        { jp: "いち", romaji: "ichi", id: "satu (1)", audio: "いち", emoji: "1️⃣", kind: "word" },
        { jp: "に", romaji: "ni", id: "dua (2)", audio: "に", emoji: "2️⃣", kind: "word" },
        { jp: "さん", romaji: "san", id: "tiga (3)", audio: "さん", emoji: "3️⃣", kind: "word" },
        { jp: "よん", romaji: "yon", id: "empat (4)", audio: "よん", emoji: "4️⃣", kind: "word" },
        { jp: "ご", romaji: "go", id: "lima (5)", audio: "ご", emoji: "5️⃣", kind: "word" },
        { jp: "ろく", romaji: "roku", id: "enam (6)", audio: "ろく", emoji: "6️⃣", kind: "word" },
        { jp: "なな", romaji: "nana", id: "tujuh (7)", audio: "なな", emoji: "7️⃣", kind: "word" },
        { jp: "はち", romaji: "hachi", id: "delapan (8)", audio: "はち", emoji: "8️⃣", kind: "word" },
        { jp: "きゅう", romaji: "kyuu", id: "sembilan (9)", audio: "きゅう", emoji: "9️⃣", kind: "word" },
        { jp: "じゅう", romaji: "juu", id: "sepuluh (10)", audio: "じゅう", emoji: "🔟", kind: "word" }
      ]
    },
    {
      group: "Bahasa & Percakapan",
      items: [
        { jp: "にほんご", romaji: "nihongo", id: "bahasa Jepang", audio: "にほんご", emoji: "🇯🇵", kind: "word" },
        { jp: "えいご", romaji: "eigo", id: "bahasa Inggris", audio: "えいご", emoji: "🇬🇧", kind: "word" },
        { jp: "ちゅうごくご", romaji: "chuugokugo", id: "bahasa Mandarin", audio: "ちゅうごくご", emoji: "🇨🇳", kind: "word" },
        { jp: "インドネシアご", romaji: "indoneshiago", id: "bahasa Indonesia", audio: "インドネシアご", emoji: "🇮🇩", kind: "word" },
        { jp: "あのう", romaji: "anou", id: "anu / permisi (memulai bicara)", audio: "あのう", emoji: "🗣️", kind: "statement" },
        { jp: "じゃあ", romaji: "jaa", id: "kalau begitu", audio: "じゃあ", emoji: "➡️", kind: "statement" },
        { jp: "そうそう", romaji: "sou sou", id: "iya, betul sekali", audio: "そうそう", emoji: "👌", kind: "statement" }
      ]
    },
    {
      group: "Benda & Informasi Sehari-hari",
      items: [
        { jp: "ざいりゅうカード", romaji: "zairyuu kaado", id: "kartu izin tinggal", audio: "ざいりゅうカード", emoji: "🪪", kind: "word" },
        { jp: "めんきょしょう", romaji: "menkyoshou", id: "surat izin mengemudi (SIM)", audio: "めんきょしょう", emoji: "🚗", kind: "word" },
        { jp: "スマホ", romaji: "sumaho", id: "ponsel pintar", audio: "スマホ", emoji: "📱", kind: "word" },
        { jp: "かさ", romaji: "kasa", id: "payung", audio: "かさ", emoji: "☂️", kind: "word" },
        { jp: "なまえ", romaji: "namae", id: "nama", audio: "なまえ", emoji: "🏷️", kind: "word" },
        { jp: "へや", romaji: "heya", id: "kamar / ruangan", audio: "へや", emoji: "🚪", kind: "word" },
        { jp: "おきゃくさん", romaji: "okyakusan", id: "pelanggan / tamu", audio: "おきゃくさん", emoji: "🧑", kind: "word" },
        { jp: "か", romaji: "ka", id: "nyamuk", audio: "か", emoji: "🦟", kind: "word" }
      ]
    }
  ];

  V[3] = [
    {
      group: "Perkenalan Diri",
      items: [
        { jp: "はじめまして", romaji: "hajimemashite", id: "salam kenal", audio: "はじめまして", emoji: "🤝", kind: "statement" },
        { jp: "よろしくおねがいします", romaji: "yoroshiku onegaishimasu", id: "mohon bantuannya / senang berkenalan", audio: "よろしくおねがいします", emoji: "🙇", kind: "statement" },
        { jp: "わたし", romaji: "watashi", id: "saya", audio: "わたし", emoji: "🙋", kind: "word" },
        { jp: "きました", romaji: "kimashita", id: "datang (bentuk lampau)", audio: "きました", emoji: "✈️", kind: "word" },
        { jp: "しゅっしん", romaji: "shusshin", id: "asal daerah / negara", audio: "しゅっしん", emoji: "📍", kind: "word" },
        { jp: "おくに", romaji: "okuni", id: "negara asal (sopan)", audio: "おくに", emoji: "🌍", kind: "word" },
        { jp: "そうですか", romaji: "sou desu ka", id: "oh, begitu ya", audio: "そうですか", emoji: "🤔", kind: "statement" },
        { jp: "ともだち", romaji: "tomodachi", id: "teman", audio: "ともだち", emoji: "👫", kind: "word" }
      ]
    },
    {
      group: "Negara & Kota Asal",
      items: [
        { jp: "インドネシア", romaji: "indoneshia", id: "Indonesia", audio: "インドネシア", emoji: "🇮🇩", kind: "word" },
        { jp: "タイ", romaji: "tai", id: "Thailand", audio: "タイ", emoji: "🇹🇭", kind: "word" },
        { jp: "ベトナム", romaji: "betonamu", id: "Vietnam", audio: "ベトナム", emoji: "🇻🇳", kind: "word" },
        { jp: "ブラジル", romaji: "burajiru", id: "Brasil", audio: "ブラジル", emoji: "🇧🇷", kind: "word" },
        { jp: "にほん", romaji: "nihon", id: "Jepang", audio: "にほん", emoji: "🇯🇵", kind: "word" },
        { jp: "ちゅうごく", romaji: "chuugoku", id: "Tiongkok", audio: "ちゅうごく", emoji: "🇨🇳", kind: "word" },
        { jp: "かんこく", romaji: "kankoku", id: "Korea Selatan", audio: "かんこく", emoji: "🇰🇷", kind: "word" },
        { jp: "フィリピン", romaji: "firipin", id: "Filipina", audio: "フィリピン", emoji: "🇵🇭", kind: "word" },
        { jp: "アメリカ", romaji: "amerika", id: "Amerika Serikat", audio: "アメリカ", emoji: "🇺🇸", kind: "word" }
      ]
    },
    {
      group: "Formulir & Data Pribadi",
      items: [
        { jp: "もうしこみしょ", romaji: "moushikomisho", id: "formulir pendaftaran", audio: "もうしこみしょ", emoji: "📝", kind: "word" },
        { jp: "しめい", romaji: "shimei", id: "nama lengkap", audio: "しめい", emoji: "🪪", kind: "word" },
        { jp: "こくせき", romaji: "kokuseki", id: "kewarganegaraan", audio: "こくせき", emoji: "🛂", kind: "word" },
        { jp: "せいねんがっぴ", romaji: "seinengappi", id: "tanggal lahir", audio: "せいねんがっぴ", emoji: "🎂", kind: "word" },
        { jp: "せいれき", romaji: "seireki", id: "tahun Masehi", audio: "せいれき", emoji: "📆", kind: "word" },
        { jp: "じゅうしょ", romaji: "juusho", id: "alamat", audio: "じゅうしょ", emoji: "🏠", kind: "word" },
        { jp: "でんわばんごう", romaji: "denwa bangou", id: "nomor telepon", audio: "でんわばんごう", emoji: "📞", kind: "word" },
        { jp: "メール", romaji: "meeru", id: "email / surel", audio: "メール", emoji: "📧", kind: "word" }
      ]
    },
    {
      group: "Tanggal & Acara Perkenalan",
      items: [
        { jp: "ねん", romaji: "nen", id: "tahun (akhiran angka)", audio: "ねん", emoji: "📅", kind: "word" },
        { jp: "がつ", romaji: "gatsu", id: "bulan (akhiran angka)", audio: "がつ", emoji: "🗓️", kind: "word" },
        { jp: "にち", romaji: "nichi", id: "tanggal / hari (akhiran angka)", audio: "にち", emoji: "📌", kind: "word" },
        { jp: "なふだ", romaji: "nafuda", id: "tanda nama / name tag", audio: "なふだ", emoji: "🏷️", kind: "word" },
        { jp: "みなさん", romaji: "minasan", id: "semuanya / hadirin", audio: "みなさん", emoji: "👥", kind: "word" },
        { jp: "えーと", romaji: "eeto", id: "hmm / sebentar ya", audio: "えーと", emoji: "💭", kind: "statement" }
      ]
    }
  ];

  V[4] = [
    {
      group: "Anggota Keluarga",
      items: [
        { jp: "かぞく", romaji: "kazoku", id: "keluarga", audio: "かぞく", emoji: "👨‍👩‍👧‍👦", kind: "word" },
        { jp: "ちち", romaji: "chichi", id: "ayah (sendiri)", audio: "ちち", emoji: "👨", kind: "word" },
        { jp: "はは", romaji: "haha", id: "ibu (sendiri)", audio: "はは", emoji: "👩", kind: "word" },
        { jp: "あに", romaji: "ani", id: "kakak laki-laki (sendiri)", audio: "あに", emoji: "👦", kind: "word" },
        { jp: "あね", romaji: "ane", id: "kakak perempuan (sendiri)", audio: "あね", emoji: "👧", kind: "word" },
        { jp: "おとうと", romaji: "otouto", id: "adik laki-laki (sendiri)", audio: "おとうと", emoji: "🧒", kind: "word" },
        { jp: "いもうと", romaji: "imouto", id: "adik perempuan (sendiri)", audio: "いもうと", emoji: "👧", kind: "word" },
        { jp: "おっと", romaji: "otto", id: "suami (sendiri)", audio: "おっと", emoji: "🤵", kind: "word" },
        { jp: "つま", romaji: "tsuma", id: "istri (sendiri)", audio: "つま", emoji: "👰", kind: "word" },
        { jp: "こども", romaji: "kodomo", id: "anak", audio: "こども", emoji: "👶", kind: "word" },
        { jp: "おじいさん", romaji: "ojiisan", id: "kakek / pria lanjut usia", audio: "おじいさん", emoji: "👴", kind: "word" }
      ]
    },
    {
      group: "Memperkenalkan Orang & Rekan",
      items: [
        { jp: "こちら", romaji: "kochira", id: "ini (memperkenalkan orang)", audio: "こちら", emoji: "👉", kind: "word" },
        { jp: "しょうかいします", romaji: "shoukai shimasu", id: "saya perkenalkan", audio: "しょうかいします", emoji: "🤝", kind: "word" },
        { jp: "だれ", romaji: "dare", id: "siapa", audio: "だれ", emoji: "❓", kind: "word" },
        { jp: "せんせい", romaji: "sensei", id: "guru / pengajar", audio: "せんせい", emoji: "🧑‍🏫", kind: "word" },
        { jp: "どうりょう", romaji: "douryou", id: "rekan kerja", audio: "どうりょう", emoji: "🧑‍💼", kind: "word" },
        { jp: "こうじょう", romaji: "koujou", id: "pabrik", audio: "こうじょう", emoji: "🏭", kind: "word" },
        { jp: "しょくば", romaji: "shokuba", id: "tempat kerja", audio: "しょくば", emoji: "🏢", kind: "word" },
        { jp: "はたらきます", romaji: "hatarakimasu", id: "bekerja", audio: "はたらきます", emoji: "💼", kind: "word" }
      ]
    },
    {
      group: "Foto, Peliharaan & Kesan",
      items: [
        { jp: "しゃしん", romaji: "shashin", id: "foto", audio: "しゃしん", emoji: "📸", kind: "word" },
        { jp: "ペット", romaji: "petto", id: "hewan peliharaan", audio: "ペット", emoji: "🐾", kind: "word" },
        { jp: "いぬ", romaji: "inu", id: "anjing", audio: "いぬ", emoji: "🐶", kind: "word" },
        { jp: "かわいい", romaji: "kawaii", id: "imut / menggemaskan", audio: "かわいい", emoji: "🥰", kind: "word" },
        { jp: "へー", romaji: "hee", id: "oh ya? (menunjukkan ketertarikan)", audio: "へー", emoji: "😮", kind: "statement" },
        { jp: "あれ？", romaji: "are?", id: "loh? / kok?", audio: "あれ", emoji: "🤨", kind: "statement" }
      ]
    },
    {
      group: "Kota Besar Jepang & Media Sosial",
      items: [
        { jp: "とうきょう", romaji: "toukyou", id: "Tokyo", audio: "とうきょう", emoji: "🗼", kind: "word" },
        { jp: "おおさか", romaji: "oosaka", id: "Osaka", audio: "おおさか", emoji: "🏯", kind: "word" },
        { jp: "きょうと", romaji: "kyouto", id: "Kyoto", audio: "きょうと", emoji: "⛩️", kind: "word" },
        { jp: "たんじょうび", romaji: "tanjoubi", id: "hari ulang tahun", audio: "たんじょうび", emoji: "🎂", kind: "word" },
        { jp: "うみ", romaji: "umi", id: "laut / pantai", audio: "うみ", emoji: "🌊", kind: "word" },
        { jp: "てんき", romaji: "tenki", id: "cuaca", audio: "てんき", emoji: "⛅", kind: "word" },
        { jp: "すんでいます", romaji: "sunde imasu", id: "sedang tinggal di", audio: "すんでいます", emoji: "🏡", kind: "word" }
      ]
    }
  ];

  V[5] = [
    {
      group: "Makanan Jepang",
      items: [
        { jp: "さしみ", romaji: "sashimi", id: "irisan ikan mentah segar", audio: "さしみ", emoji: "🐟", kind: "word" },
        { jp: "すし", romaji: "sushi", id: "sushi", audio: "すし", emoji: "🍣", kind: "word" },
        { jp: "てんぷら", romaji: "tenpura", id: "tempura (gorengan tepung)", audio: "てんぷら", emoji: "🍤", kind: "word" },
        { jp: "ぎゅうどん", romaji: "gyuudon", id: "nasi mangkuk daging sapi", audio: "ぎゅうどん", emoji: "🍚", kind: "word" },
        { jp: "カレー", romaji: "karee", id: "kari", audio: "カレー", emoji: "🍛", kind: "word" },
        { jp: "ラーメン", romaji: "raamen", id: "ramen", audio: "ラーメン", emoji: "🍜", kind: "word" },
        { jp: "うどん", romaji: "udon", id: "mi udon (tebal)", audio: "うどん", emoji: "🍲", kind: "word" },
        { jp: "そば", romaji: "soba", id: "mi soba", audio: "そば", emoji: "🥢", kind: "word" },
        { jp: "なっとう", romaji: "nattou", id: "kedelai fermentasi", audio: "なっとう", emoji: "🫘", kind: "word" },
        { jp: "うめぼし", romaji: "umeboshi", id: "asinan buah plum", audio: "うめぼし", emoji: "🔴", kind: "word" },
        { jp: "わさび", romaji: "wasabi", id: "wasabi (sambal pedas Jepang)", audio: "わさび", emoji: "🟢", kind: "word" }
      ]
    },
    {
      group: "Minuman",
      items: [
        { jp: "コーヒー", romaji: "koohii", id: "kopi", audio: "コーヒー", emoji: "☕", kind: "word" },
        { jp: "こうちゃ", romaji: "koucha", id: "teh hitam", audio: "こうちゃ", emoji: "🫖", kind: "word" },
        { jp: "おちゃ", romaji: "ocha", id: "teh (hijau Jepang)", audio: "おちゃ", emoji: "🍵", kind: "word" },
        { jp: "みず", romaji: "mizu", id: "air putih", audio: "みず", emoji: "💧", kind: "word" },
        { jp: "ジュース", romaji: "juusu", id: "jus", audio: "ジュース", emoji: "🧃", kind: "word" },
        { jp: "コーラ", romaji: "koora", id: "kola", audio: "コーラ", emoji: "🥤", kind: "word" },
        { jp: "ビール", romaji: "biiru", id: "bir", audio: "ビール", emoji: "🍺", kind: "word" },
        { jp: "おさけ", romaji: "osake", id: "minuman beralkohol / sake", audio: "おさけ", emoji: "🍶", kind: "word" },
        { jp: "ぎゅうにゅう", romaji: "gyuunyuu", id: "susu sapi", audio: "ぎゅうにゅう", emoji: "🥛", kind: "word" }
      ]
    },
    {
      group: "Menu Sarapan",
      items: [
        { jp: "ごはん", romaji: "gohan", id: "nasi / makanan", audio: "ごはん", emoji: "🍚", kind: "word" },
        { jp: "パン", romaji: "pan", id: "roti", audio: "パン", emoji: "🍞", kind: "word" },
        { jp: "たまご", romaji: "tamago", id: "telur", audio: "たまご", emoji: "🥚", kind: "word" },
        { jp: "ヨーグルト", romaji: "yooguruto", id: "yogurt", audio: "ヨーグルト", emoji: "🥣", kind: "word" },
        { jp: "シリアル", romaji: "shiriaru", id: "sereal", audio: "シリアル", emoji: "🥣", kind: "word" },
        { jp: "くだもの", romaji: "kudamono", id: "buah-buahan", audio: "くだもの", emoji: "🍎", kind: "word" },
        { jp: "サラダ", romaji: "sarada", id: "salad", audio: "サラダ", emoji: "🥗", kind: "word" },
        { jp: "みそしる", romaji: "misoshiru", id: "sup miso", audio: "みそしる", emoji: "🥣", kind: "word" },
        { jp: "スープ", romaji: "suupu", id: "sup", audio: "スープ", emoji: "🍲", kind: "word" }
      ]
    },
    {
      group: "Ungkapan Suka & Makan",
      items: [
        { jp: "たべもの", romaji: "tabemono", id: "makanan", audio: "たべもの", emoji: "🍽️", kind: "word" },
        { jp: "すき", romaji: "suki", id: "suka", audio: "すき", emoji: "❤️", kind: "word" },
        { jp: "なに", romaji: "nani", id: "apa", audio: "なに", emoji: "❓", kind: "word" },
        { jp: "いただきます", romaji: "itadakimasu", id: "selamat makan (sebelum makan)", audio: "いただきます", emoji: "🙏", kind: "statement" },
        { jp: "だいじょうぶ", romaji: "daijoubu", id: "tidak apa-apa / baik-baik saja", audio: "だいじょうぶ", emoji: "👌", kind: "word" },
        { jp: "すごい", romaji: "sugoi", id: "hebat / luar biasa!", audio: "すごい", emoji: "🤩", kind: "word" }
      ]
    }
  ];

  V[6] = [
    {
      group: "Menu Cepat Saji",
      items: [
        { jp: "ハンバーガー", romaji: "hanbaagaa", id: "hamburger", audio: "ハンバーガー", emoji: "🍔", kind: "word" },
        { jp: "チーズバーガー", romaji: "chiizubaagaa", id: "burger keju", audio: "チーズバーガー", emoji: "🍔", kind: "word" },
        { jp: "てりやき", romaji: "teriyaki", id: "teriyaki", audio: "てりやき", emoji: "🍗", kind: "word" },
        { jp: "チキン", romaji: "chikin", id: "ayam", audio: "チキン", emoji: "🍗", kind: "word" },
        { jp: "フィッシュ", romaji: "fisshu", id: "ikan", audio: "フィッシュ", emoji: "🐟", kind: "word" },
        { jp: "フライドポテト", romaji: "furaido poteto", id: "kentang goreng", audio: "フライドポテト", emoji: "🍟", kind: "word" },
        { jp: "アイスクリーム", romaji: "aisukuriimu", id: "es krim", audio: "アイスクリーム", emoji: "🍦", kind: "word" },
        { jp: "アップルパイ", romaji: "appurupai", id: "pai apel", audio: "アップルパイ", emoji: "🥧", kind: "word" },
        { jp: "たんぴん", romaji: "tanpin", id: "menu satuan", audio: "たんぴん", emoji: "1️⃣", kind: "word" },
        { jp: "セット", romaji: "setto", id: "paket hemat", audio: "セット", emoji: "🍱", kind: "word" }
      ]
    },
    {
      group: "Menu Izakaya & Meja Makan",
      items: [
        { jp: "いざかや", romaji: "izakaya", id: "kedai makan minum khas Jepang", audio: "いざかや", emoji: "🏮", kind: "word" },
        { jp: "からあげ", romaji: "karaage", id: "ayam goreng Jepang", audio: "からあげ", emoji: "🍗", kind: "word" },
        { jp: "やきとり", romaji: "yakitori", id: "sate ayam Jepang", audio: "やきとり", emoji: "🍢", kind: "word" },
        { jp: "えだまめ", romaji: "edamame", id: "kacang kedelai rebus", audio: "えだまめ", emoji: "🫛", kind: "word" },
        { jp: "なまビール", romaji: "nama biiru", id: "bir draf segar", audio: "なまビール", emoji: "🍺", kind: "word" },
        { jp: "ウーロンちゃ", romaji: "uuroncha", id: "teh oolong", audio: "ウーロンちゃ", emoji: "🍵", kind: "word" },
        { jp: "マヨネーズ", romaji: "mayoneezu", id: "mayones", audio: "マヨネーズ", emoji: "🫙", kind: "word" },
        { jp: "おさら", romaji: "osara", id: "piring", audio: "おさら", emoji: "🍽️", kind: "word" }
      ]
    },
    {
      group: "Hitungan Benda Umum (1 sampai 9)",
      items: [
        { jp: "ひとつ", romaji: "hitotsu", id: "satu buah", audio: "ひとつ", emoji: "1️⃣", kind: "word" },
        { jp: "ふたつ", romaji: "futatsu", id: "dua buah", audio: "ふたつ", emoji: "2️⃣", kind: "word" },
        { jp: "みっつ", romaji: "mittsu", id: "tiga buah", audio: "みっつ", emoji: "3️⃣", kind: "word" },
        { jp: "よっつ", romaji: "yottsu", id: "empat buah", audio: "よっつ", emoji: "4️⃣", kind: "word" },
        { jp: "いつつ", romaji: "itsutsu", id: "lima buah", audio: "いつつ", emoji: "5️⃣", kind: "word" },
        { jp: "むっつ", romaji: "muttsu", id: "enam buah", audio: "むっつ", emoji: "6️⃣", kind: "word" },
        { jp: "ななつ", romaji: "nanatsu", id: "tujuh buah", audio: "ななつ", emoji: "7️⃣", kind: "word" },
        { jp: "やっつ", romaji: "yattsu", id: "delapan buah", audio: "やっつ", emoji: "8️⃣", kind: "word" },
        { jp: "ここのつ", romaji: "kokonotsu", id: "sembilan buah", audio: "ここのつ", emoji: "9️⃣", kind: "word" },
        { jp: "いくつ", romaji: "ikutsu", id: "berapa buah?", audio: "いくつ", emoji: "❓", kind: "word" }
      ]
    },
    {
      group: "Ungkapan Memesan di Restoran",
      items: [
        { jp: "テイクアウト", romaji: "teikuauto", id: "bawa pulang (bungkus)", audio: "テイクアウト", emoji: "🛍️", kind: "word" },
        { jp: "ここで", romaji: "koko de", id: "makan di tempat", audio: "ここで", emoji: "🪑", kind: "statement" },
        { jp: "いらっしゃいませ", romaji: "irasshaimase", id: "selamat datang (di toko/restoran)", audio: "いらっしゃいませ", emoji: "🙇", kind: "statement" },
        { jp: "サイズ", romaji: "saizu", id: "ukuran", audio: "サイズ", emoji: "📏", kind: "word" },
        { jp: "ちゅうもん", romaji: "chuumon", id: "pesanan", audio: "ちゅうもん", emoji: "📋", kind: "word" },
        { jp: "おもちかえり", romaji: "omochikaeri", id: "dibawa pulang", audio: "おもちかえり", emoji: "🥡", kind: "word" }
      ]
    }
  ];

  V[7] = [
    {
      group: "Bagian Rumah Jepang",
      items: [
        { jp: "げんかん", romaji: "genkan", id: "teras masuk (tempat lepas sepatu)", audio: "げんかん", emoji: "🚪", kind: "word" },
        { jp: "おふろ", romaji: "ofuro", id: "kamar mandi / bak mandi", audio: "おふろ", emoji: "🛁", kind: "word" },
        { jp: "トイレ", romaji: "toire", id: "toilet / WC", audio: "トイレ", emoji: "🚽", kind: "word" },
        { jp: "かいだん", romaji: "kaidan", id: "tangga", audio: "かいだん", emoji: "🪜", kind: "word" },
        { jp: "ベランダ", romaji: "beranda", id: "balkon", audio: "ベランダ", emoji: "🪴", kind: "word" },
        { jp: "だいどころ", romaji: "daidokoro", id: "dapur", audio: "だいどころ", emoji: "🍳", kind: "word" },
        { jp: "にわ", romaji: "niwa", id: "halaman / taman rumah", audio: "にわ", emoji: "🌳", kind: "word" },
        { jp: "いま", romaji: "ima", id: "ruang keluarga / ruang tamu", audio: "いま", emoji: "🛋️", kind: "word" },
        { jp: "1かい", romaji: "ikkai", id: "lantai 1", audio: "いっかい", emoji: "1️⃣", kind: "word" },
        { jp: "2かい", romaji: "nikai", id: "lantai 2", audio: "にかい", emoji: "2️⃣", kind: "word" },
        { jp: "かんりにんしつ", romaji: "kanrininshitsu", id: "ruang pengelola / penjaga", audio: "かんりにんしつ", emoji: "🗝️", kind: "word" }
      ]
    },
    {
      group: "Peralatan Elektronik & Perabot",
      items: [
        { jp: "エアコン", romaji: "eakon", id: "pendingin ruangan (AC)", audio: "エアコン", emoji: "❄️", kind: "word" },
        { jp: "れいぞうこ", romaji: "reizouko", id: "kulkas", audio: "れいぞうこ", emoji: "🧊", kind: "word" },
        { jp: "でんしレンジ", romaji: "denshi renji", id: "oven microwave", audio: "でんしレンジ", emoji: "📻", kind: "word" },
        { jp: "すいはんき", romaji: "suihanki", id: "penanak nasi (rice cooker)", audio: "すいはんき", emoji: "🍚", kind: "word" },
        { jp: "トースター", romaji: "toosutaa", id: "pemanggang roti", audio: "トースター", emoji: "🍞", kind: "word" },
        { jp: "ベッド", romaji: "beddo", id: "tempat tidur", audio: "ベッド", emoji: "🛏️", kind: "word" },
        { jp: "ふとん", romaji: "futon", id: "kasur lipat Jepang", audio: "ふとん", emoji: "🛌", kind: "word" },
        { jp: "テーブル", romaji: "teeburu", id: "meja", audio: "テーブル", emoji: "🪑", kind: "word" },
        { jp: "いす", romaji: "isu", id: "kursi", audio: "いす", emoji: "🪑", kind: "word" },
        { jp: "せんたくき", romaji: "sentakuki", id: "mesin cuci", audio: "せんたくき", emoji: "🧺", kind: "word" },
        { jp: "ワイファイ", romaji: "waifai", id: "Wi-Fi / jaringan internet", audio: "ワイファイ", emoji: "📶", kind: "word" }
      ]
    },
    {
      group: "Kata Sifat Kondisi Rumah",
      items: [
        { jp: "ひろい", romaji: "hiroi", id: "luas", audio: "ひろい", emoji: "🏟️", kind: "word" },
        { jp: "せまい", romaji: "semai", id: "sempit", audio: "せまい", emoji: "📦", kind: "word" },
        { jp: "おおきい", romaji: "ookii", id: "besar", audio: "おおきい", emoji: "🏢", kind: "word" },
        { jp: "ちいさい", romaji: "chiisai", id: "kecil", audio: "ちいさい", emoji: "🏠", kind: "word" },
        { jp: "あたらしい", romaji: "atarashii", id: "baru", audio: "あたらしい", emoji: "✨", kind: "word" },
        { jp: "ふるい", romaji: "furui", id: "lama / tua", audio: "ふるい", emoji: "🏚️", kind: "word" },
        { jp: "しずか", romaji: "shizuka", id: "tenang / sepi", audio: "しずか", emoji: "🤫", kind: "word" },
        { jp: "うるさい", romaji: "urusai", id: "berisik", audio: "うるさい", emoji: "📢", kind: "word" },
        { jp: "きれい", romaji: "kirei", id: "bersih / cantik", audio: "きれい", emoji: "🌟", kind: "word" },
        { jp: "きたない", romaji: "kitanai", id: "kotor", audio: "きたない", emoji: "🧹", kind: "word" }
      ]
    },
    {
      group: "Tombol AC & Kehidupan Rumah",
      items: [
        { jp: "れいぼう", romaji: "reibou", id: "mode dingin (AC)", audio: "れいぼう", emoji: "❄️", kind: "word" },
        { jp: "だんぼう", romaji: "danbou", id: "mode hangat (AC)", audio: "だんぼう", emoji: "🔥", kind: "word" },
        { jp: "じょしつ", romaji: "joshitsu", id: "mode pengurang lembap", audio: "じょしつ", emoji: "💧", kind: "word" },
        { jp: "おんど", romaji: "ondo", id: "suhu", audio: "おんど", emoji: "🌡️", kind: "word" },
        { jp: "ていし", romaji: "teishi", id: "berhenti / mati", audio: "ていし", emoji: "⏹️", kind: "word" },
        { jp: "くつ", romaji: "kutsu", id: "sepatu", audio: "くつ", emoji: "👟", kind: "word" },
        { jp: "ぬいでください", romaji: "nuide kudasai", id: "silakan dilepas", audio: "ぬいでください", emoji: "🥿", kind: "statement" }
      ]
    }
  ];

  V[8] = [
    {
      group: "Ruangan di Tempat Kerja",
      items: [
        { jp: "こういしつ", romaji: "kouishitsu", id: "ruang ganti pakaian", audio: "こういしつ", emoji: "👕", kind: "word" },
        { jp: "しょくどう", romaji: "shokudou", id: "kantin / ruang makan", audio: "しょくどう", emoji: "🍱", kind: "word" },
        { jp: "きゅうとうしつ", romaji: "kyuutoushitsu", id: "pantry / ruang seduh minum", audio: "きゅうとうしつ", emoji: "🫖", kind: "word" },
        { jp: "かいぎしつ", romaji: "kaigishitsu", id: "ruang rapat", audio: "かいぎしつ", emoji: "💼", kind: "word" },
        { jp: "きつえんじょ", romaji: "kitsuenjo", id: "area merokok", audio: "きつえんじょ", emoji: "🚬", kind: "word" },
        { jp: "そうこ", romaji: "souko", id: "gudang", audio: "そうこ", emoji: "📦", kind: "word" },
        { jp: "おうせつしつ", romaji: "ousetsushitsu", id: "ruang terima tamu", audio: "おうせつしつ", emoji: "🛋️", kind: "word" },
        { jp: "じむしつ", romaji: "jimushitsu", id: "ruang kantor / administrasi", audio: "じむしつ", emoji: "🖥️", kind: "word" }
      ]
    },
    {
      group: "Posisi & Petunjuk Lokasi",
      items: [
        { jp: "うえ", romaji: "ue", id: "atas", audio: "うえ", emoji: "⬆️", kind: "word" },
        { jp: "した", romaji: "shita", id: "bawah", audio: "した", emoji: "⬇️", kind: "word" },
        { jp: "なか", romaji: "naka", id: "dalam", audio: "なか", emoji: "📥", kind: "word" },
        { jp: "よこ", romaji: "yoko", id: "samping", audio: "よこ", emoji: "↔️", kind: "word" },
        { jp: "まえ", romaji: "mae", id: "depan", audio: "まえ", emoji: "⏩", kind: "word" },
        { jp: "うしろ", romaji: "ushiro", id: "belakang", audio: "うしろ", emoji: "⏪", kind: "word" },
        { jp: "となり", romaji: "tonari", id: "sebelah", audio: "となり", emoji: "➡️", kind: "word" },
        { jp: "ちかく", romaji: "chikaku", id: "dekat / sekitar", audio: "ちかく", emoji: "📍", kind: "word" },
        { jp: "ここ", romaji: "koko", id: "di sini", audio: "ここ", emoji: "👇", kind: "word" },
        { jp: "そこ", romaji: "soko", id: "di situ", audio: "そこ", emoji: "👉", kind: "word" },
        { jp: "あそこ", romaji: "asoko", id: "di sana", audio: "あそこ", emoji: "👆", kind: "word" }
      ]
    },
    {
      group: "Aktivitas & Orang di Kantor",
      items: [
        { jp: "うちあわせ", romaji: "uchiawase", id: "diskusi / rapat kecil", audio: "うちあわせ", emoji: "🗣️", kind: "word" },
        { jp: "きがえます", romaji: "kigaemasu", id: "berganti pakaian", audio: "きがえます", emoji: "🧥", kind: "word" },
        { jp: "おちゃをいれます", romaji: "ocha o iremasu", id: "menyeduh teh", audio: "おちゃをいれます", emoji: "🍵", kind: "statement" },
        { jp: "さがします", romaji: "sagashimasu", id: "mencari", audio: "さがします", emoji: "🔍", kind: "word" },
        { jp: "たぶん", romaji: "tabun", id: "mungkin", audio: "たぶん", emoji: "🤔", kind: "word" },
        { jp: "だんせい", romaji: "dansei", id: "pria / laki-laki", audio: "だんせい", emoji: "👨", kind: "word" },
        { jp: "じょせい", romaji: "josei", id: "wanita / perempuan", audio: "じょせい", emoji: "👩", kind: "word" }
      ]
    },
    {
      group: "Benda Kerja & Ungkapan",
      items: [
        { jp: "ごみばこ", romaji: "gomibako", id: "tempat sampah", audio: "ごみばこ", emoji: "🗑️", kind: "word" },
        { jp: "つくえ", romaji: "tsukue", id: "meja kerja / meja belajar", audio: "つくえ", emoji: "🖥️", kind: "word" },
        { jp: "はさみ", romaji: "hasami", id: "gunting", audio: "はさみ", emoji: "✂️", kind: "word" },
        { jp: "ファックス", romaji: "fakkusu", id: "mesin faks", audio: "ファックス", emoji: "📠", kind: "word" },
        { jp: "ありました", romaji: "arimashita", id: "sudah ketemu / ada di sini", audio: "ありました", emoji: "🎉", kind: "statement" },
        { jp: "どこ", romaji: "doko", id: "di mana?", audio: "どこ", emoji: "❓", kind: "word" }
      ]
    }
  ];

  V[9] = [
    {
      group: "Waktu & Bagian Hari",
      items: [
        { jp: "あさ", romaji: "asa", id: "pagi", audio: "あさ", emoji: "🌅", kind: "word" },
        { jp: "ひる", romaji: "hiru", id: "siang", audio: "ひる", emoji: "☀️", kind: "word" },
        { jp: "よる", romaji: "yoru", id: "malam", audio: "よる", emoji: "🌙", kind: "word" },
        { jp: "ごぜん", romaji: "gozen", id: "pagi / AM", audio: "ごぜん", emoji: "🌅", kind: "word" },
        { jp: "ごご", romaji: "gogo", id: "siang-malam / PM", audio: "ごご", emoji: "🌆", kind: "word" },
        { jp: "なんじ", romaji: "nanji", id: "jam berapa?", audio: "なんじ", emoji: "⏰", kind: "word" },
        { jp: "はん", romaji: "han", id: "setengah (30 menit)", audio: "はん", emoji: "🕧", kind: "word" },
        { jp: "まいにち", romaji: "mainichi", id: "setiap hari", audio: "まいにち", emoji: "📅", kind: "word" },
        { jp: "まいあさ", romaji: "maiasa", id: "setiap pagi", audio: "まいあさ", emoji: "⏰", kind: "word" }
      ]
    },
    {
      group: "Nama Hari dalam Seminggu",
      items: [
        { jp: "げつようび", romaji: "getsuyoubi", id: "Senin", audio: "げつようび", emoji: "📅", kind: "word" },
        { jp: "かようび", romaji: "kayoubi", id: "Selasa", audio: "かようび", emoji: "🔥", kind: "word" },
        { jp: "すいようび", romaji: "suiyoubi", id: "Rabu", audio: "すいようび", emoji: "💧", kind: "word" },
        { jp: "もくようび", romaji: "mokuyoubi", id: "Kamis", audio: "もくようび", emoji: "🌳", kind: "word" },
        { jp: "きんようび", romaji: "kinyoubi", id: "Jumat", audio: "きんようび", emoji: "✨", kind: "word" },
        { jp: "どようび", romaji: "doyoubi", id: "Sabtu", audio: "どようび", emoji: "🏖️", kind: "word" },
        { jp: "にちようび", romaji: "nichiyoubi", id: "Minggu", audio: "にちようび", emoji: "☀️", kind: "word" },
        { jp: "なんようび", romaji: "nanyoubi", id: "hari apa?", audio: "なんようび", emoji: "❓", kind: "word" }
      ]
    },
    {
      group: "Papan Jadwal Kerja",
      items: [
        { jp: "ざい", romaji: "zai", id: "hadir / ada di tempat", audio: "ざい", emoji: "🟢", kind: "word" },
        { jp: "ふざい", romaji: "fuzai", id: "tidak ada di tempat", audio: "ふざい", emoji: "🔴", kind: "word" },
        { jp: "ちこく", romaji: "chikoku", id: "terlambat", audio: "ちこく", emoji: "🏃", kind: "word" },
        { jp: "やすみ", romaji: "yasumi", id: "libur / cuti", audio: "やすみ", emoji: "😌", kind: "word" },
        { jp: "がいしゅつ", romaji: "gaishutsu", id: "sedang keluar (urusan kerja)", audio: "がいしゅつ", emoji: "🚶", kind: "word" },
        { jp: "そうたい", romaji: "soutai", id: "pulang lebih awal", audio: "そうたい", emoji: "🏡", kind: "word" },
        { jp: "ひるやすみ", romaji: "hiruyasumi", id: "istirahat makan siang", audio: "ひるやすみ", emoji: "🍱", kind: "word" }
      ]
    },
    {
      group: "Rutinitas & Mengatur Jadwal",
      items: [
        { jp: "おきます", romaji: "okimasu", id: "bangun tidur", audio: "おきます", emoji: "🛌", kind: "word" },
        { jp: "ねます", romaji: "nemasu", id: "tidur", audio: "ねます", emoji: "😴", kind: "word" },
        { jp: "ジョギング", romaji: "jogingu", id: "lari santai (jogging)", audio: "ジョギング", emoji: "🏃", kind: "word" },
        { jp: "だいたい", romaji: "daitai", id: "kira-kira / kurang lebih", audio: "だいたい", emoji: "⚖️", kind: "word" },
        { jp: "はやい", romaji: "hayai", id: "awal / cepat", audio: "はやい", emoji: "⚡", kind: "word" },
        { jp: "おそい", romaji: "osoi", id: "lambat / larut", audio: "おそい", emoji: "🐢", kind: "word" },
        { jp: "いつ", romaji: "itsu", id: "kapan?", audio: "いつ", emoji: "❓", kind: "word" },
        { jp: "だめ", romaji: "dame", id: "tidak bisa / kurang cocok", audio: "だめ", emoji: "🙅", kind: "word" }
      ]
    },
    {
      group: "Ungkapan Jadwal & Waktu",
      items: [
        { jp: "なんじからですか", romaji: "nanji kara desu ka", id: "mulai dari jam berapa?", audio: "なんじからですか", emoji: "🕘", kind: "statement" },
        { jp: "まいにちたいへんですね", romaji: "mainichi taihen desu ne", id: "setiap hari pasti melelahkan ya", audio: "まいにちたいへんですね", emoji: "😮‍💨", kind: "statement" },
        { jp: "そのひはだいじょうぶです", romaji: "sono hi wa daijoubu desu", id: "hari itu saya tidak ada halangan / bisa", audio: "そのひはだいじょうぶです", emoji: "👌", kind: "statement" },
        { jp: "またれんらくします", romaji: "mata renraku shimasu", id: "nanti saya hubungi lagi ya", audio: "またれんらくします", emoji: "📲", kind: "statement" }
      ]
    }
  ];

  V[10] = [
    {
      group: "Kata Kerja Instruksi Kerja",
      items: [
        { jp: "てつだいます", romaji: "tetsudaimasu", id: "membantu", audio: "てつだいます", emoji: "🤝", kind: "word" },
        { jp: "おく", romaji: "oku", id: "meletakkan / menaruh", audio: "おく", emoji: "📥", kind: "word" },
        { jp: "かたづける", romaji: "katazukeru", id: "merapikan / membereskan", audio: "かたづける", emoji: "🧹", kind: "word" },
        { jp: "すてる", romaji: "suteru", id: "membuang", audio: "すてる", emoji: "🗑️", kind: "word" },
        { jp: "とる", romaji: "toru", id: "mengambil", audio: "とる", emoji: "🤏", kind: "word" },
        { jp: "ならべる", romaji: "naraberu", id: "menata / menyusun", audio: "ならべる", emoji: "🪑", kind: "word" },
        { jp: "しめる", romaji: "shimeru", id: "menutup", audio: "しめる", emoji: "🚪", kind: "word" },
        { jp: "はこぶ", romaji: "hakobu", id: "membawa / memindahkan barang", audio: "はこぶ", emoji: "📦", kind: "word" },
        { jp: "わたす", romaji: "watasu", id: "menyerahkan", audio: "わたす", emoji: "🤲", kind: "word" },
        { jp: "かす", romaji: "kasu", id: "meminjamkan", audio: "かす", emoji: "📤", kind: "word" },
        { jp: "かりる", romaji: "kariru", id: "meminjam", audio: "かりる", emoji: "📥", kind: "word" },
        { jp: "かえす", romaji: "kaesu", id: "mengembalikan", audio: "かえす", emoji: "🔄", kind: "word" }
      ]
    },
    {
      group: "Alat Tulis & Perlengkapan Kantor",
      items: [
        { jp: "だんボール", romaji: "danbooru", id: "kardus", audio: "だんボール", emoji: "📦", kind: "word" },
        { jp: "ドライバー", romaji: "doraibaa", id: "obeng", audio: "ドライバー", emoji: "🪛", kind: "word" },
        { jp: "ごみ", romaji: "gomi", id: "sampah", audio: "ごみ", emoji: "🗑️", kind: "word" },
        { jp: "まど", romaji: "mado", id: "jendela", audio: "まど", emoji: "🪟", kind: "word" },
        { jp: "プロジェクタ", romaji: "purojekuta", id: "proyektor", audio: "プロジェクタ", emoji: "📽️", kind: "word" },
        { jp: "リモコン", romaji: "rimokon", id: "remote kontrol", audio: "リモコン", emoji: "📺", kind: "word" },
        { jp: "カッター", romaji: "kattaa", id: "pisau potong (cutter)", audio: "カッター", emoji: "🔪", kind: "word" },
        { jp: "のり", romaji: "nori", id: "lem", audio: "のり", emoji: "🧴", kind: "word" },
        { jp: "ホチキス", romaji: "hochikisu", id: "stapler", audio: "ホチキス", emoji: "📎", kind: "word" },
        { jp: "でんたく", romaji: "dentaku", id: "kalkulator", audio: "でんたく", emoji: "🧮", kind: "word" },
        { jp: "じゅうでんき", romaji: "juudenki", id: "pengisi daya (charger)", audio: "じゅうでんき", emoji: "🔌", kind: "word" },
        { jp: "ふせん", romaji: "fusen", id: "kertas catatan tempel", audio: "ふせん", emoji: "📝", kind: "word" }
      ]
    },
    {
      group: "Alat Makan & Bumbu",
      items: [
        { jp: "フォーク", romaji: "fooku", id: "garpu", audio: "フォーク", emoji: "🍴", kind: "word" },
        { jp: "ナイフ", romaji: "naifu", id: "pisau makan", audio: "ナイフ", emoji: "🔪", kind: "word" },
        { jp: "スプーン", romaji: "supuun", id: "sendok", audio: "スプーン", emoji: "🥄", kind: "word" },
        { jp: "はし", romaji: "hashi", id: "sumpit", audio: "はし", emoji: "🥢", kind: "word" },
        { jp: "しお", romaji: "shio", id: "garam", audio: "しお", emoji: "🧂", kind: "word" },
        { jp: "こしょう", romaji: "koshou", id: "merica / lada", audio: "こしょう", emoji: "🌶️", kind: "word" },
        { jp: "さとう", romaji: "satou", id: "gula", audio: "さとう", emoji: "🍬", kind: "word" }
      ]
    },
    {
      group: "Perlengkapan Mandi Hotel",
      items: [
        { jp: "せっけん", romaji: "sekken", id: "sabun", audio: "せっけん", emoji: "🧼", kind: "word" },
        { jp: "はブラシ", romaji: "haburashi", id: "sikat gigi", audio: "はブラシ", emoji: "🪥", kind: "word" },
        { jp: "かみそり", romaji: "kamisori", id: "pisau cukur", audio: "かみそり", emoji: "🪒", kind: "word" },
        { jp: "タオル", romaji: "taoru", id: "handuk", audio: "タオル", emoji: "🧖", kind: "word" },
        { jp: "トイレットペーパー", romaji: "toiretto peepaa", id: "tisu toilet", audio: "トイレットペーパー", emoji: "🧻", kind: "word" }
      ]
    },
    {
      group: "Ungkapan Instruksi & Konfirmasi",
      items: [
        { jp: "ちょっとまってください", romaji: "chotto matte kudasai", id: "tolong tunggu sebentar", audio: "ちょっとまってください", emoji: "✋", kind: "statement" },
        { jp: "いまもっていきます", romaji: "ima motte ikimasu", id: "saya bawakan sekarang", audio: "いまもっていきます", emoji: "🏃", kind: "statement" },
        { jp: "これでいいですか", romaji: "kore de ii desu ka", id: "apakah begini sudah benar?", audio: "これでいいですか", emoji: "🤔", kind: "statement" },
        { jp: "てつだいましょうか", romaji: "tetsudaimashou ka", id: "mau saya bantu?", audio: "てつだいましょうか", emoji: "🤝", kind: "statement" }
      ]
    }
  ];

  V[11] = [
    {
      group: "Hobi & Hiburan",
      items: [
        { jp: "しゅみ", romaji: "shumi", id: "hobi", audio: "しゅみ", emoji: "🎨", kind: "word" },
        { jp: "スポーツ", romaji: "supootsu", id: "olahraga", audio: "スポーツ", emoji: "⚽", kind: "word" },
        { jp: "おんがく", romaji: "ongaku", id: "musik", audio: "おんがく", emoji: "🎵", kind: "word" },
        { jp: "えいが", romaji: "eiga", id: "film", audio: "えいが", emoji: "🎬", kind: "word" },
        { jp: "どくしょ", romaji: "dokusho", id: "membaca buku", audio: "どくしょ", emoji: "📚", kind: "word" },
        { jp: "かいもの", romaji: "kaimono", id: "belanja", audio: "かいもの", emoji: "🛍️", kind: "word" },
        { jp: "りょうり", romaji: "ryouri", id: "memasak / masakan", audio: "りょうり", emoji: "🍳", kind: "word" },
        { jp: "ゲーム", romaji: "geemu", id: "permainan / gim", audio: "ゲーム", emoji: "🎮", kind: "word" },
        { jp: "マンガ", romaji: "manga", id: "komik Jepang (manga)", audio: "マンガ", emoji: "📖", kind: "word" },
        { jp: "アニメ", romaji: "anime", id: "animasi Jepang (anime)", audio: "アニメ", emoji: "📺", kind: "word" },
        { jp: "バスケットボール", romaji: "basukettobooru", id: "bola basket", audio: "バスケットボール", emoji: "🏀", kind: "word" },
        { jp: "すいえい", romaji: "suiei", id: "renang", audio: "すいえい", emoji: "🏊", kind: "word" }
      ]
    },
    {
      group: "Aktivitas Hari Libur",
      items: [
        { jp: "ききます", romaji: "kikimasu", id: "mendengarkan", audio: "ききます", emoji: "🎧", kind: "word" },
        { jp: "よみます", romaji: "yomimasu", id: "membaca", audio: "よみます", emoji: "📖", kind: "word" },
        { jp: "みます", romaji: "mimasu", id: "menonton / melihat", audio: "みます", emoji: "👀", kind: "word" },
        { jp: "そうじ", romaji: "souji", id: "bersih-bersih", audio: "そうじ", emoji: "🧹", kind: "word" },
        { jp: "せんたく", romaji: "sentaku", id: "mencuci pakaian", audio: "せんたく", emoji: "🧺", kind: "word" },
        { jp: "さんぽ", romaji: "sanpo", id: "jalan-jalan santai", audio: "さんぽ", emoji: "🚶", kind: "word" },
        { jp: "べんきょう", romaji: "benkyou", id: "belajar", audio: "べんきょう", emoji: "✍️", kind: "word" },
        { jp: "ゆっくりします", romaji: "yukkuri shimasu", id: "bersantai", audio: "ゆっくりします", emoji: "☕", kind: "word" },
        { jp: "ごろごろします", romaji: "gorogoro shimasu", id: "bersantai rebahan di rumah", audio: "ごろごろします", emoji: "🛋️", kind: "word" }
      ]
    },
    {
      group: "Kata Keterangan Frekuensi",
      items: [
        { jp: "いつも", romaji: "itsumo", id: "selalu", audio: "いつも", emoji: "💯", kind: "word" },
        { jp: "たいてい", romaji: "taitei", id: "biasanya", audio: "たいてい", emoji: "📊", kind: "word" },
        { jp: "よく", romaji: "yoku", id: "sering", audio: "よく", emoji: "🔄", kind: "word" },
        { jp: "ときどき", romaji: "tokidoki", id: "kadang-kadang", audio: "ときどき", emoji: "⏳", kind: "word" },
        { jp: "あまり", romaji: "amari", id: "jarang / tidak begitu", audio: "あまり", emoji: "🤏", kind: "word" },
        { jp: "ぜんぜん", romaji: "zenzen", id: "sama sekali tidak", audio: "ぜんぜん", emoji: "0️⃣", kind: "word" }
      ]
    },
    {
      group: "Profil & Ekspresi",
      items: [
        { jp: "だいすき", romaji: "daisuki", id: "sangat suka", audio: "だいすき", emoji: "💖", kind: "word" },
        { jp: "どんな", romaji: "donna", id: "seperti apa?", audio: "どんな", emoji: "❓", kind: "word" },
        { jp: "そと", romaji: "soto", id: "luar (ruangan)", audio: "そと", emoji: "🌳", kind: "word" },
        { jp: "ひとりで", romaji: "hitori de", id: "sendirian", audio: "ひとりで", emoji: "🧍", kind: "word" },
        { jp: "えらい", romaji: "erai", id: "rajin / patut dipuji", audio: "えらい", emoji: "👏", kind: "word" },
        { jp: "ファッション", romaji: "fasshon", id: "mode / fesyen", audio: "ファッション", emoji: "👗", kind: "word" }
      ]
    },
    {
      group: "Ungkapan Hobi & Obrolan",
      items: [
        { jp: "しゅみはなんですか", romaji: "shumi wa nan desu ka", id: "apa hobimu?", audio: "しゅみはなんですか", emoji: "🎯", kind: "statement" },
        { jp: "すごいですね", romaji: "sugoi desu ne", id: "hebat sekali ya!", audio: "すごいですね", emoji: "🤩", kind: "statement" },
        { jp: "わたしもすきです", romaji: "watashi mo suki desu", id: "saya juga suka", audio: "わたしもすきです", emoji: "😊", kind: "statement" },
        { jp: "こんどみせてください", romaji: "kondo misete kudasai", id: "lain kali tolong perlihatkan ya", audio: "こんどみせてください", emoji: "👀", kind: "statement" }
      ]
    }
  ];

  V[12] = [
    {
      group: "Acara & Festival",
      items: [
        { jp: "なつまつり", romaji: "natsumatsuri", id: "festival musim panas", audio: "なつまつり", emoji: "🏮", kind: "word" },
        { jp: "こうりゅう", romaji: "kouryuu", id: "pertukaran budaya / keakraban", audio: "こうりゅう", emoji: "🤝", kind: "word" },
        { jp: "バーベキュー", romaji: "baabekyuu", id: "barbekyu / bakar-bakar", audio: "バーベキュー", emoji: "🍖", kind: "word" },
        { jp: "フェスティバル", romaji: "fesutibaru", id: "festival", audio: "フェスティバル", emoji: "🎪", kind: "word" },
        { jp: "ぼうねんかい", romaji: "bounenkai", id: "pesta akhir tahun", audio: "ぼうねんかい", emoji: "🥂", kind: "word" },
        { jp: "ハイキング", romaji: "haikingu", id: "mendaki santai (hiking)", audio: "ハイキング", emoji: "🥾", kind: "word" },
        { jp: "からて", romaji: "karate", id: "karate", audio: "からて", emoji: "🥋", kind: "word" },
        { jp: "しあい", romaji: "shiai", id: "pertandingan", audio: "しあい", emoji: "🏆", kind: "word" },
        { jp: "イベント", romaji: "ibento", id: "acara / kegiatan", audio: "イベント", emoji: "🎉", kind: "word" }
      ]
    },
    {
      group: "Informasi Tempat & Biaya",
      items: [
        { jp: "かいじょう", romaji: "kaijou", id: "lokasi acara", audio: "かいじょう", emoji: "🏟️", kind: "word" },
        { jp: "ばしょ", romaji: "basho", id: "tempat", audio: "ばしょ", emoji: "📍", kind: "word" },
        { jp: "にちじ", romaji: "nichiji", id: "tanggal dan waktu", audio: "にちじ", emoji: "🗓️", kind: "word" },
        { jp: "ひろば", romaji: "hiroba", id: "alun-alun / lapangan", audio: "ひろば", emoji: "🌳", kind: "word" },
        { jp: "ホール", romaji: "hooru", id: "aula", audio: "ホール", emoji: "🏛️", kind: "word" },
        { jp: "ちゅうしゃじょう", romaji: "chuushajou", id: "area parkir", audio: "ちゅうしゃじょう", emoji: "🅿️", kind: "word" },
        { jp: "にゅうじょうりょう", romaji: "nyuujouryou", id: "biaya masuk / tiket masuk", audio: "にゅうじょうりょう", emoji: "🎟️", kind: "word" },
        { jp: "にゅうじょうむりょう", romaji: "nyuujou muryou", id: "masuk gratis", audio: "にゅうじょうむりょう", emoji: "🆓", kind: "word" },
        { jp: "えん", romaji: "en", id: "yen (mata uang Jepang)", audio: "えん", emoji: "💴", kind: "word" }
      ]
    },
    {
      group: "Waktu Kalender",
      items: [
        { jp: "きょう", romaji: "kyou", id: "hari ini", audio: "きょう", emoji: "📌", kind: "word" },
        { jp: "あした", romaji: "ashita", id: "besok", audio: "あした", emoji: "🌅", kind: "word" },
        { jp: "あさって", romaji: "asatte", id: "lusa", audio: "あさって", emoji: "⏭️", kind: "word" },
        { jp: "こんしゅう", romaji: "konshuu", id: "minggu ini", audio: "こんしゅう", emoji: "📅", kind: "word" },
        { jp: "らいしゅう", romaji: "raishuu", id: "minggu depan", audio: "らいしゅう", emoji: "🗓️", kind: "word" },
        { jp: "こんど", romaji: "kondo", id: "lain kali / berikutnya", audio: "こんど", emoji: "🔁", kind: "word" },
        { jp: "こんばん", romaji: "konban", id: "malam ini", audio: "こんばん", emoji: "🌃", kind: "word" }
      ]
    },
    {
      group: "Ajakan & Respons",
      items: [
        { jp: "いっしょに", romaji: "issho ni", id: "bersama-sama", audio: "いっしょに", emoji: "🧑‍🤝‍🧑", kind: "word" },
        { jp: "もちろん", romaji: "mochiron", id: "tentu saja", audio: "もちろん", emoji: "✅", kind: "statement" },
        { jp: "たのしみ", romaji: "tanoshimi", id: "tidak sabar / menantikan", audio: "たのしみ", emoji: "🤩", kind: "word" },
        { jp: "そうですね", romaji: "sou desu ne", id: "ya, betul juga", audio: "そうですね", emoji: "😊", kind: "statement" },
        { jp: "ざんねん", romaji: "zannen", id: "sayang sekali", audio: "ざんねん", emoji: "😢", kind: "word" },
        { jp: "まだわかりません", romaji: "mada wakarimasen", id: "belum tahu", audio: "まだわかりません", emoji: "🤔", kind: "statement" }
      ]
    }
  ];

  V[13] = [
    {
      group: "Jenis Transportasi",
      items: [
        { jp: "でんしゃ", romaji: "densha", id: "kereta listrik", audio: "でんしゃ", emoji: "🚃", kind: "word" },
        { jp: "バス", romaji: "basu", id: "bus", audio: "バス", emoji: "🚌", kind: "word" },
        { jp: "タクシー", romaji: "takushii", id: "taksi", audio: "タクシー", emoji: "🚕", kind: "word" },
        { jp: "ちかてつ", romaji: "chikatetsu", id: "kereta bawah tanah (MRT)", audio: "ちかてつ", emoji: "🚇", kind: "word" },
        { jp: "ひこうき", romaji: "hikouki", id: "pesawat terbang", audio: "ひこうき", emoji: "✈️", kind: "word" },
        { jp: "ふね", romaji: "fune", id: "kapal laut", audio: "ふね", emoji: "🚢", kind: "word" },
        { jp: "くうこう", romaji: "kuukou", id: "bandara", audio: "くうこう", emoji: "🛫", kind: "word" }
      ]
    },
    {
      group: "Fasilitas Stasiun & Pintu Keluar",
      items: [
        { jp: "ひがしぐち", romaji: "higashiguchi", id: "pintu keluar timur", audio: "ひがしぐち", emoji: "➡️", kind: "word" },
        { jp: "にしぐち", romaji: "nishiguchi", id: "pintu keluar barat", audio: "にしぐち", emoji: "⬅️", kind: "word" },
        { jp: "みなみぐち", romaji: "minamiguchi", id: "pintu keluar selatan", audio: "みなみぐち", emoji: "⬇️", kind: "word" },
        { jp: "きたぐち", romaji: "kitaguchi", id: "pintu keluar utara", audio: "きたぐち", emoji: "⬆️", kind: "word" },
        { jp: "かいさつ", romaji: "kaisatsu", id: "gerbang tiket stasiun", audio: "かいさつ", emoji: "🎫", kind: "word" },
        { jp: "エスカレーター", romaji: "esukareetaa", id: "eskalator", audio: "エスカレーター", emoji: "🪜", kind: "word" },
        { jp: "エレベーター", romaji: "erebeetaa", id: "lift", audio: "エレベーター", emoji: "🛗", kind: "word" },
        { jp: "まちあいしつ", romaji: "machiaishitsu", id: "ruang tunggu", audio: "まちあいしつ", emoji: "🪑", kind: "word" },
        { jp: "バスのりば", romaji: "basu noriba", id: "halte naik bus", audio: "バスのりば", emoji: "🚏", kind: "word" }
      ]
    },
    {
      group: "Istilah Perjalanan & Kereta",
      items: [
        { jp: "しゅうてん", romaji: "shuuten", id: "pemberhentian terakhir", audio: "しゅうてん", emoji: "🏁", kind: "word" },
        { jp: "のりかえ", romaji: "norikae", id: "pindah / transit kereta", audio: "のりかえ", emoji: "🔁", kind: "word" },
        { jp: "でぐち", romaji: "deguchi", id: "pintu keluar", audio: "でぐち", emoji: "🚪", kind: "word" },
        { jp: "はんたいがわ", romaji: "hantaigawa", id: "sisi seberang", audio: "はんたいがわ", emoji: "↔️", kind: "word" },
        { jp: "みぎがわ", romaji: "migigawa", id: "sebelah kanan", audio: "みぎがわ", emoji: "➡️", kind: "word" },
        { jp: "とまります", romaji: "tomarimasu", id: "berhenti", audio: "とまります", emoji: "🛑", kind: "word" },
        { jp: "のります", romaji: "norimasu", id: "naik (kendaraan)", audio: "のります", emoji: "🚶", kind: "word" },
        { jp: "おります", romaji: "orimasu", id: "turun (kendaraan)", audio: "おります", emoji: "👣", kind: "word" },
        { jp: "わすれもの", romaji: "wasuremono", id: "barang tertinggal", audio: "わすれもの", emoji: "🎒", kind: "word" },
        { jp: "なんばんせん", romaji: "nanbansen", id: "peron nomor berapa?", audio: "なんばんせん", emoji: "🔢", kind: "word" }
      ]
    },
    {
      group: "Durasi & Waktu Tempuh",
      items: [
        { jp: "1じかん", romaji: "ichijikan", id: "1 jam", audio: "いちじかん", emoji: "🕐", kind: "word" },
        { jp: "1じかんはん", romaji: "ichijikanhan", id: "1 jam setengah", audio: "いちじかんはん", emoji: "🕜", kind: "word" },
        { jp: "じゅっぷん", romaji: "juppun", id: "10 menit", audio: "じゅっぷん", emoji: "⏱️", kind: "word" },
        { jp: "ぐらい", romaji: "gurai", id: "sekitar / kira-kira", audio: "ぐらい", emoji: "〰️", kind: "word" },
        { jp: "かかります", romaji: "kakarimasu", id: "membutuhkan waktu", audio: "かかります", emoji: "⌛", kind: "word" },
        { jp: "あめのひ", romaji: "ame no hi", id: "hari hujan", audio: "あめのひ", emoji: "🌧️", kind: "word" },
        { jp: "たいへん", romaji: "taihen", id: "berat / melelahkan", audio: "たいへん", emoji: "😓", kind: "word" }
      ]
    },
    {
      group: "Ungkapan Perjalanan & Stasiun",
      items: [
        { jp: "どのくらいかかりますか", romaji: "donokurai kakarimasu ka", id: "kira-kira makan waktu berapa lama?", audio: "どのくらいかかりますか", emoji: "⏱️", kind: "statement" },
        { jp: "なんばんせんですか", romaji: "nanbansen desu ka", id: "di peron nomor berapa?", audio: "なんばんせんですか", emoji: "🚉", kind: "statement" },
        { jp: "ここでおります", romaji: "koko de orimasu", id: "saya turun di sini", audio: "ここでおります", emoji: "🚶", kind: "statement" },
        { jp: "つぎのでんしゃです", romaji: "tsugi no densha desu", id: "naik kereta yang berikutnya", audio: "つぎのでんしゃです", emoji: "🚃", kind: "statement" }
      ]
    }
  ];

  V[14] = [
    {
      group: "Kata Sifat Tempat & Kota",
      items: [
        { jp: "ふるい", romaji: "furui", id: "tua / kuno", audio: "ふるい", emoji: "🏯", kind: "word" },
        { jp: "あたらしい", romaji: "atarashii", id: "baru / modern", audio: "あたらしい", emoji: "🆕", kind: "word" },
        { jp: "たかい", romaji: "takai", id: "tinggi", audio: "たかい", emoji: "🏙️", kind: "word" },
        { jp: "ひくい", romaji: "hikui", id: "rendah", audio: "ひくい", emoji: "🏠", kind: "word" },
        { jp: "にぎやか", romaji: "nigiyaka", id: "ramai / meriah", audio: "にぎやか", emoji: "🎊", kind: "word" },
        { jp: "しずか", romaji: "shizuka", id: "tenang / sepi", audio: "しずか", emoji: "🍃", kind: "word" },
        { jp: "ひろい", romaji: "hiroi", id: "luas / lapang", audio: "ひろい", emoji: "🏞️", kind: "word" },
        { jp: "せまい", romaji: "semai", id: "sempit", audio: "せまい", emoji: "🧱", kind: "word" },
        { jp: "ゆうめい", romaji: "yuumei", id: "terkenal", audio: "ゆうめい", emoji: "⭐", kind: "word" }
      ]
    },
    {
      group: "Bangunan & Area Kota",
      items: [
        { jp: "たてもの", romaji: "tatemono", id: "bangunan", audio: "たてもの", emoji: "🏢", kind: "word" },
        { jp: "ビル", romaji: "biru", id: "gedung bertingkat", audio: "ビル", emoji: "🏙️", kind: "word" },
        { jp: "とおり", romaji: "toori", id: "jalan / lorong utama", audio: "とおり", emoji: "🛣️", kind: "word" },
        { jp: "しょうてんがい", romaji: "shoutengai", id: "kawasan pertokoan", audio: "しょうてんがい", emoji: "🏪", kind: "word" },
        { jp: "ぎんこう", romaji: "ginkou", id: "bank", audio: "ぎんこう", emoji: "🏦", kind: "word" },
        { jp: "こうえん", romaji: "kouen", id: "taman kota", audio: "こうえん", emoji: "🌳", kind: "word" },
        { jp: "おてら", romaji: "otera", id: "kuil Buddha", audio: "おてら", emoji: "🛕", kind: "word" },
        { jp: "たくさん", romaji: "takusan", id: "banyak", audio: "たくさん", emoji: "📚", kind: "word" }
      ]
    },
    {
      group: "Arah & Posisi Pertemuan",
      items: [
        { jp: "あちら", romaji: "achira", id: "sebelah sana (sopan)", audio: "あちら", emoji: "👉", kind: "word" },
        { jp: "あっち", romaji: "acchi", id: "di sana (akrab)", audio: "あっち", emoji: "👉", kind: "word" },
        { jp: "そっち", romaji: "socchi", id: "di situ (akrab)", audio: "そっち", emoji: "📍", kind: "word" },
        { jp: "おく", romaji: "oku", id: "bagian dalam / pojok", audio: "おく", emoji: "↪️", kind: "word" },
        { jp: "すぐ", romaji: "sugu", id: "segera / langsung", audio: "すぐ", emoji: "⚡", kind: "word" },
        { jp: "まっててください", romaji: "matte ite kudasai", id: "tolong tunggu sebentar", audio: "まっててください", emoji: "⏳", kind: "statement" }
      ]
    },
    {
      group: "Rambu & Papan Buka-Tutup Toko",
      items: [
        { jp: "きけん", romaji: "kiken", id: "bahaya", audio: "きけん", emoji: "⚠️", kind: "word" },
        { jp: "ちゅうい", romaji: "chuui", id: "hati-hati / peringatan", audio: "ちゅうい", emoji: "🚨", kind: "word" },
        { jp: "つうこうどめ", romaji: "tsuukoudome", id: "jalan ditutup", audio: "つうこうどめ", emoji: "🚧", kind: "word" },
        { jp: "こうじちゅう", romaji: "koujichuu", id: "sedang dalam perbaikan", audio: "こうじちゅう", emoji: "🏗️", kind: "word" },
        { jp: "ていきゅうび", romaji: "teikyuubi", id: "hari tutup rutin", audio: "ていきゅうび", emoji: "🔒", kind: "word" },
        { jp: "じゅんびちゅう", romaji: "junbichuu", id: "sedang persiapan buka", audio: "じゅんびちゅう", emoji: "⏳", kind: "word" },
        { jp: "えいぎょうちゅう", romaji: "eigyouchuu", id: "sedang buka", audio: "えいぎょうちゅう", emoji: "🟢", kind: "word" },
        { jp: "ねんじゅうむきゅう", romaji: "nenjuu mukyuu", id: "buka sepanjang tahun", audio: "ねんじゅうむきゅう", emoji: "📆", kind: "word" },
        { jp: "しゅくじつ", romaji: "shukujitsu", id: "hari libur nasional", audio: "しゅくじつ", emoji: "🎌", kind: "word" }
      ]
    }
  ];

  V[15] = [
    {
      group: "Jenis Toko di Jepang",
      items: [
        { jp: "コンビニ", romaji: "konbini", id: "minimarket 24 jam", audio: "コンビニ", emoji: "🏪", kind: "word" },
        { jp: "スーパー", romaji: "suupaa", id: "supermarket", audio: "スーパー", emoji: "🛒", kind: "word" },
        { jp: "100えんショップ", romaji: "hyakuen shoppu", id: "toko serba 100 yen", audio: "ひゃくえんショップ", emoji: "💯", kind: "word" },
        { jp: "ドラッグストア", romaji: "doraggusutoa", id: "toko obat & kebutuhan harian", audio: "ドラッグストア", emoji: "💊", kind: "word" },
        { jp: "ショッピングモール", romaji: "shoppingu mooru", id: "pusat perbelanjaan (mal)", audio: "ショッピングモール", emoji: "🏬", kind: "word" },
        { jp: "ホームセンター", romaji: "hoomu sentaa", id: "toko perkakas & rumah tangga", audio: "ホームセンター", emoji: "🔨", kind: "word" },
        { jp: "デパート", romaji: "depaato", id: "toserba besar", audio: "デパート", emoji: "🏢", kind: "word" },
        { jp: "えきまえ", romaji: "ekimae", id: "depan stasiun", audio: "えきまえ", emoji: "🚉", kind: "word" }
      ]
    },
    {
      group: "Barang Sehari-hari & Bagian Toko",
      items: [
        { jp: "でんち", romaji: "denchi", id: "baterai", audio: "でんち", emoji: "🔋", kind: "word" },
        { jp: "せんたくばさみ", romaji: "sentakubasami", id: "penjepit jemuran", audio: "せんたくばさみ", emoji: "🧺", kind: "word" },
        { jp: "かいちゅうでんとう", romaji: "kaichuudentou", id: "senter", audio: "かいちゅうでんとう", emoji: "🔦", kind: "word" },
        { jp: "べんとうばこ", romaji: "bentoubako", id: "kotak bekal makan", audio: "べんとうばこ", emoji: "🍱", kind: "word" },
        { jp: "ゆかた", romaji: "yukata", id: "yukata (kimono tipis musim panas)", audio: "ゆかた", emoji: "👘", kind: "word" },
        { jp: "しょうゆ", romaji: "shouyu", id: "kecap asin Jepang", audio: "しょうゆ", emoji: "🫙", kind: "word" },
        { jp: "しょくひん", romaji: "shokuhin", id: "bahan makanan", audio: "しょくひん", emoji: "🥦", kind: "word" },
        { jp: "フロア", romaji: "furoa", id: "lantai (di mal/toserba)", audio: "フロア", emoji: "🏬", kind: "word" },
        { jp: "なんかい", romaji: "nankai", id: "lantai berapa?", audio: "なんかい", emoji: "❓", kind: "word" }
      ]
    },
    {
      group: "Pakaian & Aksesori",
      items: [
        { jp: "ティーシャツ", romaji: "tiishatsu", id: "kaus oblong", audio: "ティーシャツ", emoji: "👕", kind: "word" },
        { jp: "ズボン", romaji: "zubon", id: "celana panjang", audio: "ズボン", emoji: "👖", kind: "word" },
        { jp: "スカート", romaji: "sukaato", id: "rok", audio: "スカート", emoji: "👗", kind: "word" },
        { jp: "ワンピース", romaji: "wanpiisu", id: "gaun terusan", audio: "ワンピース", emoji: "👗", kind: "word" },
        { jp: "ジャケット", romaji: "jaketto", id: "jaket", audio: "ジャケット", emoji: "🧥", kind: "word" },
        { jp: "コート", romaji: "kooto", id: "mantel", audio: "コート", emoji: "🧥", kind: "word" },
        { jp: "くつした", romaji: "kutsushita", id: "kaus kaki", audio: "くつした", emoji: "🧦", kind: "word" },
        { jp: "ぼうし", romaji: "boushi", id: "topi", audio: "ぼうし", emoji: "🧢", kind: "word" },
        { jp: "かばん", romaji: "kaban", id: "tas", audio: "かばん", emoji: "👜", kind: "word" }
      ]
    },
    {
      group: "Kesan Barang & Papan Arah",
      items: [
        { jp: "かっこいい", romaji: "kakkoii", id: "keren", audio: "かっこいい", emoji: "😎", kind: "word" },
        { jp: "すてき", romaji: "suteki", id: "bagus sekali / menawan", audio: "すてき", emoji: "✨", kind: "word" },
        { jp: "おしゃれ", romaji: "oshare", id: "modis / bergaya", audio: "おしゃれ", emoji: "💃", kind: "word" },
        { jp: "やすい", romaji: "yasui", id: "murah", audio: "やすい", emoji: "🏷️", kind: "word" },
        { jp: "へん", romaji: "hen", id: "aneh", audio: "へん", emoji: "🤨", kind: "word" },
        { jp: "ほしい", romaji: "hoshii", id: "ingin (benda)", audio: "ほしい", emoji: "🤩", kind: "word" },
        { jp: "いりぐち", romaji: "iriguchi", id: "pintu masuk", audio: "いりぐち", emoji: "🚪", kind: "word" },
        { jp: "けしょうしつ", romaji: "keshoushitsu", id: "toilet (di mal/gedung)", audio: "けしょうしつ", emoji: "🚻", kind: "word" },
        { jp: "ひじょうぐち", romaji: "hijouguchi", id: "pintu darurat", audio: "ひじょうぐち", emoji: "🚨", kind: "word" }
      ]
    },
    {
      group: "Ungkapan Belanja di Toko",
      items: [
        { jp: "みてみます", romaji: "mite mimasu", id: "saya coba lihat-lihat dulu", audio: "みてみます", emoji: "👀", kind: "statement" },
        { jp: "ちょっとたかいですね", romaji: "chotto takai desu ne", id: "agak mahal ya", audio: "ちょっとたかいですね", emoji: "😅", kind: "statement" },
        { jp: "べつのいろはありますか", romaji: "betsu no iro wa arimasu ka", id: "apakah ada warna lain?", audio: "べつのいろはありますか", emoji: "🎨", kind: "statement" },
        { jp: "これをください", romaji: "kore o kudasai", id: "saya beli yang ini", audio: "これをください", emoji: "🛍️", kind: "statement" }
      ]
    }
  ];

  V[16] = [
    {
      group: "Angka Besar & Uang",
      items: [
        { jp: "いくら", romaji: "ikura", id: "berapa harganya?", audio: "いくら", emoji: "💰", kind: "word" },
        { jp: "おかね", romaji: "okane", id: "uang", audio: "おかね", emoji: "💴", kind: "word" },
        { jp: "ねだん", romaji: "nedan", id: "harga", audio: "ねだん", emoji: "🏷️", kind: "word" },
        { jp: "ひゃく", romaji: "hyaku", id: "seratus (100)", audio: "ひゃく", emoji: "💯", kind: "word" },
        { jp: "さんびゃく", romaji: "sanbyaku", id: "tiga ratus (300)", audio: "さんびゃく", emoji: "🔢", kind: "word" },
        { jp: "ろっぴゃく", romaji: "roppyaku", id: "enam ratus (600)", audio: "ろっぴゃく", emoji: "🔢", kind: "word" },
        { jp: "はっぴゃく", romaji: "happyaku", id: "delapan ratus (800)", audio: "はっぴゃく", emoji: "🔢", kind: "word" },
        { jp: "せん", romaji: "sen", id: "seribu (1.000)", audio: "せん", emoji: "💵", kind: "word" },
        { jp: "さんぜん", romaji: "sanzen", id: "tiga ribu (3.000)", audio: "さんぜん", emoji: "💴", kind: "word" },
        { jp: "はっせん", romaji: "hassen", id: "delapan ribu (8.000)", audio: "はっせん", emoji: "💴", kind: "word" },
        { jp: "いちまん", romaji: "ichiman", id: "sepuluh ribu (10.000)", audio: "いちまん", emoji: "💸", kind: "word" }
      ]
    },
    {
      group: "Jenis Toko & Jajanan",
      items: [
        { jp: "にくや", romaji: "nikuya", id: "toko daging", audio: "にくや", emoji: "🥩", kind: "word" },
        { jp: "ケーキや", romaji: "keekiya", id: "toko kue", audio: "ケーキや", emoji: "🍰", kind: "word" },
        { jp: "おにぎりや", romaji: "onigiriya", id: "toko nasi kepal (onigiri)", audio: "おにぎりや", emoji: "🍙", kind: "word" },
        { jp: "たいやきや", romaji: "taiyakiya", id: "kedai taiyaki", audio: "たいやきや", emoji: "🐟", kind: "word" },
        { jp: "ふるほんや", romaji: "furuhonya", id: "toko buku bekas", audio: "ふるほんや", emoji: "📚", kind: "word" },
        { jp: "おかし", romaji: "okashi", id: "camilan / kue ringan", audio: "おかし", emoji: "🍪", kind: "word" },
        { jp: "コロッケ", romaji: "korokke", id: "kroket kentang", audio: "コロッケ", emoji: "🥔", kind: "word" },
        { jp: "こんぶ", romaji: "konbu", id: "rumput laut (isian onigiri)", audio: "こんぶ", emoji: "🍙", kind: "word" },
        { jp: "まねきねこ", romaji: "manekineko", id: "patung kucing pembawa hoki", audio: "まねきねこ", emoji: "🐱", kind: "word" }
      ]
    },
    {
      group: "Satuan Belanja (Counters)",
      items: [
        { jp: "1こ", romaji: "ikko", id: "1 buah (benda kecil/bulat)", audio: "いっこ", emoji: "1️⃣", kind: "word" },
        { jp: "2こ", romaji: "niko", id: "2 buah", audio: "にこ", emoji: "2️⃣", kind: "word" },
        { jp: "3こ", romaji: "sanko", id: "3 buah", audio: "さんこ", emoji: "3️⃣", kind: "word" },
        { jp: "グラム", romaji: "guramu", id: "gram (satuan berat)", audio: "グラム", emoji: "⚖️", kind: "word" },
        { jp: "ずつ", romaji: "zutsu", id: "masing-masing", audio: "ずつ", emoji: "🔢", kind: "word" },
        { jp: "1まい", romaji: "ichimai", id: "1 lembar (benda tipis)", audio: "いちまい", emoji: "📄", kind: "word" },
        { jp: "1ほん", romaji: "ippon", id: "1 batang / botol", audio: "いっぽん", emoji: "🍾", kind: "word" }
      ]
    },
    {
      group: "Label Diskon & Respons Belanja",
      items: [
        { jp: "わりびき", romaji: "waribiki", id: "potongan harga (persepuluh)", audio: "わりびき", emoji: "🔖", kind: "word" },
        { jp: "はんがく", romaji: "hangaku", id: "setengah harga (diskon 50%)", audio: "はんがく", emoji: "💥", kind: "word" },
        { jp: "ねさげかかく", romaji: "nesage kakaku", id: "harga turun / diskon", audio: "ねさげかかく", emoji: "📉", kind: "word" },
        { jp: "きんいつ", romaji: "kinitsu", id: "harga seragam semua barang", audio: "きんいつ", emoji: "🏷️", kind: "word" },
        { jp: "けっこうです", romaji: "kekkou desu", id: "tidak, terima kasih (menolak sopan)", audio: "けっこうです", emoji: "🙅", kind: "statement" },
        { jp: "かしこまりました", romaji: "kashikomarimashita", id: "baik, saya mengerti (bahasa staf)", audio: "かしこまりました", emoji: "🙇", kind: "statement" }
      ]
    }
  ];

  V[17] = [
    {
      group: "Tempat & Kegiatan Akhir Pekan",
      items: [
        { jp: "ジム", romaji: "jimu", id: "pusat kebugaran (gym)", audio: "ジム", emoji: "🏋️", kind: "word" },
        { jp: "コンサート", romaji: "konsaato", id: "konser musik", audio: "コンサート", emoji: "🎶", kind: "word" },
        { jp: "オーケストラ", romaji: "ookesutora", id: "orkestra", audio: "オーケストラ", emoji: "🎻", kind: "word" },
        { jp: "すいぞくかん", romaji: "suizokukan", id: "akuarium wisata", audio: "すいぞくかん", emoji: "🐠", kind: "word" },
        { jp: "やきにくや", romaji: "yakinikuya", id: "restoran daging panggang", audio: "やきにくや", emoji: "🥩", kind: "word" },
        { jp: "すしや", romaji: "sushiya", id: "restoran sushi", audio: "すしや", emoji: "🍣", kind: "word" },
        { jp: "マンガきっさ", romaji: "manga kissa", id: "kafe baca komik", audio: "マンガきっさ", emoji: "📖", kind: "word" },
        { jp: "ペンギン", romaji: "pengin", id: "penguin", audio: "ペンギン", emoji: "🐧", kind: "word" },
        { jp: "クラゲ", romaji: "kurage", id: "ubur-ubur", audio: "クラゲ", emoji: "🪼", kind: "word" },
        { jp: "はな", romaji: "hana", id: "bunga", audio: "はな", emoji: "🌸", kind: "word" }
      ]
    },
    {
      group: "Tiket, Harga & Paket",
      items: [
        { jp: "チケット", romaji: "chiketto", id: "tiket", audio: "チケット", emoji: "🎟️", kind: "word" },
        { jp: "りょうきん", romaji: "ryoukin", id: "tarif / biaya", audio: "りょうきん", emoji: "💴", kind: "word" },
        { jp: "おとな", romaji: "otona", id: "dewasa", audio: "おとな", emoji: "🧑", kind: "word" },
        { jp: "こうこうせい", romaji: "koukousei", id: "pelajar SMA", audio: "こうこうせい", emoji: "🎒", kind: "word" },
        { jp: "たべほうだい", romaji: "tabehoudai", id: "makan sepuasnya", audio: "たべほうだい", emoji: "🍽️", kind: "word" },
        { jp: "のみほうだい", romaji: "nomihoudai", id: "minum sepuasnya", audio: "のみほうだい", emoji: "🥤", kind: "word" },
        { jp: "こしつ", romaji: "koshitsu", id: "ruang privat", audio: "こしつ", emoji: "🚪", kind: "word" },
        { jp: "パック", romaji: "pakku", id: "paket durasi / layanan", audio: "パック", emoji: "📦", kind: "word" }
      ]
    },
    {
      group: "Kata Sifat & Bentuk Lampau",
      items: [
        { jp: "たのしい", romaji: "tanoshii", id: "menyenangkan", audio: "たのしい", emoji: "😄", kind: "word" },
        { jp: "たのしかったです", romaji: "tanoshikatta desu", id: "tadinya menyenangkan", audio: "たのしかったです", emoji: "🥳", kind: "statement" },
        { jp: "おもしろかったです", romaji: "omoshirokatta desu", id: "tadinya seru / menarik", audio: "おもしろかったです", emoji: "🤩", kind: "statement" },
        { jp: "よかったです", romaji: "yokatta desu", id: "tadinya bagus / lega mendengarnya", audio: "よかったです", emoji: "👍", kind: "statement" },
        { jp: "きもちよかったです", romaji: "kimochiyokatta desu", id: "tadinya terasa segar / nyaman", audio: "きもちよかったです", emoji: "🍃", kind: "statement" },
        { jp: "つまらない", romaji: "tsumaranai", id: "membosankan", audio: "つまらない", emoji: "😑", kind: "word" },
        { jp: "おおい", romaji: "ooi", id: "banyak (jumlah)", audio: "おおい", emoji: "📈", kind: "word" },
        { jp: "げんき", romaji: "genki", id: "sehat / bersemangat", audio: "げんき", emoji: "💪", kind: "word" }
      ]
    },
    {
      group: "Waktu Lampau & Ungkapan Pesan",
      items: [
        { jp: "きのう", romaji: "kinou", id: "kemarin", audio: "きのう", emoji: "⏮️", kind: "word" },
        { jp: "しゅうまつ", romaji: "shuumatsu", id: "akhir pekan", audio: "しゅうまつ", emoji: "🎉", kind: "word" },
        { jp: "どにち", romaji: "donichi", id: "Sabtu dan Minggu", audio: "どにち", emoji: "📅", kind: "word" },
        { jp: "ネットで", romaji: "netto de", id: "secara daring / lewat internet", audio: "ネットで", emoji: "🌐", kind: "word" },
        { jp: "つきました", romaji: "tsukimashita", id: "sudah tiba / sampai", audio: "つきました", emoji: "🏠", kind: "statement" },
        { jp: "はじめて", romaji: "hajimete", id: "pertama kali", audio: "はじめて", emoji: "✨", kind: "word" },
        { jp: "また", romaji: "mata", id: "lagi", audio: "また", emoji: "🔁", kind: "word" }
      ]
    }
  ];

  V[18] = [
    {
      group: "Rencana Liburan",
      items: [
        { jp: "なつやすみ", romaji: "natsuyasumi", id: "liburan musim panas", audio: "なつやすみ", emoji: "🌻", kind: "word" },
        { jp: "れんきゅう", romaji: "renkyuu", id: "libur panjang beruntun", audio: "れんきゅう", emoji: "📆", kind: "word" },
        { jp: "ゴールデンウィーク", romaji: "gooruden wiiku", id: "pekan liburan panjang musim semi", audio: "ゴールデンウィーク", emoji: "🎌", kind: "word" },
        { jp: "よてい", romaji: "yotei", id: "rencana / agenda", audio: "よてい", emoji: "📝", kind: "word" },
        { jp: "もうすぐ", romaji: "mousugu", id: "sebentar lagi / hampir", audio: "もうすぐ", emoji: "⏳", kind: "word" },
        { jp: "どこか", romaji: "dokoka", id: "suatu tempat", audio: "どこか", emoji: "🗺️", kind: "word" },
        { jp: "どこにも", romaji: "doko ni mo", id: "tidak ke mana-mana (negatif)", audio: "どこにも", emoji: "🏠", kind: "word" },
        { jp: "りょこう", romaji: "ryokou", id: "wisata / perjalanan liburan", audio: "りょこう", emoji: "🧳", kind: "word" }
      ]
    },
    {
      group: "Wisata & Pengalaman Khas Jepang",
      items: [
        { jp: "おんせん", romaji: "onsen", id: "pemandian air panas alami", audio: "おんせん", emoji: "♨️", kind: "word" },
        { jp: "ろてんぶろ", romaji: "rotenburo", id: "pemandian air panas luar ruangan", audio: "ろてんぶろ", emoji: "🏔️", kind: "word" },
        { jp: "しんかんせん", romaji: "shinkansen", id: "kereta cepat (Shinkansen)", audio: "しんかんせん", emoji: "🚅", kind: "word" },
        { jp: "ふじさん", romaji: "fujisan", id: "Gunung Fuji", audio: "ふじさん", emoji: "🗻", kind: "word" },
        { jp: "ゆき", romaji: "yuki", id: "salju", audio: "ゆき", emoji: "❄️", kind: "word" },
        { jp: "けしき", romaji: "keshiki", id: "pemandangan", audio: "けしき", emoji: "🌄", kind: "word" },
        { jp: "おみやげ", romaji: "omiyage", id: "oleh-oleh", audio: "おみやげ", emoji: "🎁", kind: "word" },
        { jp: "どらやき", romaji: "dorayaki", id: "kue dorayaki", audio: "どらやき", emoji: "🥞", kind: "word" },
        { jp: "べっぷ", romaji: "beppu", id: "Beppu (kota onsen di Kyushu)", audio: "べっぷ", emoji: "♨️", kind: "word" },
        { jp: "ひろしま", romaji: "hiroshima", id: "Hiroshima", audio: "ひろしま", emoji: "🍁", kind: "word" }
      ]
    },
    {
      group: "Keinginan (Bentuk -tai)",
      items: [
        { jp: "いきたい", romaji: "ikitai", id: "ingin pergi", audio: "いきたい", emoji: "✈️", kind: "word" },
        { jp: "みたい", romaji: "mitai", id: "ingin melihat", audio: "みたい", emoji: "👀", kind: "word" },
        { jp: "はいりたい", romaji: "hairitai", id: "ingin masuk / berendam", audio: "はいりたい", emoji: "♨️", kind: "word" },
        { jp: "のりたい", romaji: "noritai", id: "ingin naik", audio: "のりたい", emoji: "🚅", kind: "word" },
        { jp: "たべたい", romaji: "tabetai", id: "ingin makan", audio: "たべたい", emoji: "😋", kind: "word" },
        { jp: "かいたい", romaji: "kaitai", id: "ingin membeli", audio: "かいたい", emoji: "🛍️", kind: "word" },
        { jp: "あいたい", romaji: "aitai", id: "ingin bertemu", audio: "あいたい", emoji: "🤗", kind: "word" }
      ]
    },
    {
      group: "Kesan Perjalanan & Penghubung",
      items: [
        { jp: "ぜひ", romaji: "zehi", id: "pasti / sangat dianjurkan", audio: "ぜひ", emoji: "🌟", kind: "word" },
        { jp: "ほかに", romaji: "hoka ni", id: "selain itu", audio: "ほかに", emoji: "➕", kind: "word" },
        { jp: "どうして", romaji: "doushite", id: "kenapa / mengapa?", audio: "どうして", emoji: "❓", kind: "word" },
        { jp: "それに", romaji: "sore ni", id: "lagipula / ditambah lagi", audio: "それに", emoji: "➕", kind: "word" },
        { jp: "おいしかったです", romaji: "oishikatta desu", id: "tadinya enak sekali", audio: "おいしかったです", emoji: "🤤", kind: "statement" },
        { jp: "たかかったです", romaji: "takakatta desu", id: "tadinya agak mahal", audio: "たかかったです", emoji: "💸", kind: "statement" },
        { jp: "きれいでした", romaji: "kirei deshita", id: "tadinya indah / bersih", audio: "きれいでした", emoji: "✨", kind: "statement" }
      ]
    }
  ];
})(window);
