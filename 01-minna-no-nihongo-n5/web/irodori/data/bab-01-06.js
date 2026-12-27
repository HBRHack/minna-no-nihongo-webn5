/* Irodori A1 (にゅうもん) — Gelombang 1: Topik 1–3 · Bab 1–6 · Can-do 01–25
 * Adaptasi orisinal berbahasa Indonesia untuk situasi hidup & kerja di Jepang.
 * Mode percakapan Kana murni: 100% Hiragana & Katakana (0 Kanji), audio kana murni, romaji & arti lengkap.
 */
(function (root) {
  "use strict";

  const L = (root.MNN_IRODORI_A1_LESSONS = root.MNN_IRODORI_A1_LESSONS || {});

  /* =========================================================================
   * BAB 1 — おはようございます (Can-do 01–04)
   * ========================================================================= */
  L[1] = {
    dialogs: [
      {
        title: "Dialog 1 · Sapa Pagi & Siang di Tempat Kerja",
        context: "Raka bertemu rekan kerja dan senior saat masuk shift pagi, lalu menyapa rekan dari divisi lain ketika berpapasan pada siang hari.",
        note: "Di tempat kerja Jepang, salam pagi おはようございます dipakai bukan hanya sebelum jam 10 pagi, melainkan juga saat pertama kali bertemu rekan shift siang atau malam. Perhatikan pula perbedaan nada: ke senior gunakan ございます penuh, sedangkan ke teman sebaya yang sudah akrab boleh memakai おはよう saja.",
        lines: [
          {
            speaker: "Raka",
            jp: "おはようございます！きょうもいいおてんきですね。",
            romaji: "Ohayou gozaimasu! Kyou mo ii otenki desu ne.",
            id: "Selamat pagi! Hari ini cuacanya juga cerah, ya.",
            audio: "おはようございます！きょうもいいおてんきですね。"
          },
          {
            speaker: "Tanaka",
            jp: "おはようございます。きょうもよろしくおねがいします。",
            romaji: "Ohayou gozaimasu. Kyou mo yoroshiku onegaishimasu.",
            id: "Selamat pagi. Mohon kerja samanya hari ini juga, ya.",
            audio: "おはようございます。きょうもよろしくおねがいします。"
          },
          {
            speaker: "Raka",
            jp: "あ、おはよう！ねむそうだね。",
            romaji: "A, ohayou! Nemusou da ne.",
            id: "Eh, pagi! Kelihatannya masih ngantuk, ya.",
            audio: "あ、おはよう！ねむそうだね。"
          },
          {
            speaker: "Kenji",
            jp: "おはよう。きのうちょっとおそかったから。",
            romaji: "Ohayou. Kinou chotto osokatta kara.",
            id: "Pagi. Soalnya kemarin agak kemalaman.",
            audio: "おはよう。きのうちょっとおそかったから。"
          },
          {
            speaker: "Raka",
            jp: "こんにちは！おげんきですか？",
            romaji: "Konnichiwa! Ogenki desu ka?",
            id: "Halo / selamat siang! Apa kabar?",
            audio: "こんにちは！おげんきですか？"
          },
          {
            speaker: "Sato",
            jp: "はい、おかげさまでげんきです。ラカさんもげんきですか？",
            romaji: "Hai, okagesama de genki desu. Raka-san mo genki desu ka?",
            id: "Ya, berkat doa Anda saya sehat. Raka juga sehat?",
            audio: "はい、おかげさまでげんきです。らかさんもげんきですか？"
          }
        ]
      },
      {
        title: "Dialog 2 · Pamit Pulang Kerja & Bertemu Malam",
        context: "Shift Raka selesai lebih dulu daripada Tanaka, sementara Sato dan Yuki baru akan memulai lembur singkat.",
        note: "Di Jepang, orang hampir tidak pernah mengatakan さようなら kepada rekan kerja yang akan bertemu lagi besok karena terdengar seperti perpisahan lama. Ungkapan standar adalah おさきにしつれいします (bagi yang pulang duluan) yang selalu dibalas おつかれさまでした (terima kasih atas kerja kerasnya).",
        lines: [
          {
            speaker: "Raka",
            jp: "たなかさん、おさきにしつれいします。",
            romaji: "Tanaka-san, osaki ni shitsurei shimasu.",
            id: "Tanaka, permisi saya pulang duluan, ya.",
            audio: "たなかさん、おさきにしつれいします。"
          },
          {
            speaker: "Tanaka",
            jp: "あ、おつかれさまでした！きをつけてかえってください。",
            romaji: "A, otsukaresama deshita! Ki o tsukete kaette kudasai.",
            id: "Oh, terima kasih atas kerja kerasnya! Hati-hati di jalan pulang, ya.",
            audio: "あ、おつかれさまでした！きをつけてかえってください。"
          },
          {
            speaker: "Yuki",
            jp: "おつかれさま！あしたはやすみだよね？",
            romaji: "Otsukaresama! Ashita wa yasumi da yo ne?",
            id: "Kerja bagus hari ini! Besok kamu libur, kan?",
            audio: "おつかれさま！あしたはやすみだよね？"
          },
          {
            speaker: "Raka",
            jp: "うん、あしたはやすみ。じゃあ、またあさってね！",
            romaji: "Un, ashita wa yasumi. Jaa, mata asatte ne!",
            id: "Iya, besok libur. Kalau begitu, sampai ketemu lusa, ya!",
            audio: "うん、あしたはやすみ。じゃあ、またあさってね！"
          },
          {
            speaker: "Sato",
            jp: "おつかれさまでした。じゃあ、またあした！",
            romaji: "Otsukaresama deshita. Jaa, mata ashita!",
            id: "Terima kasih atas kerja kerasnya. Kalau begitu, sampai besok!",
            audio: "おつかれさまでした。じゃあ、またあした！"
          },
          {
            speaker: "Raka",
            jp: "こんばんは、おとなりさん。さむくなりましたね。",
            romaji: "Konbanwa, otonari-san. Samuku narimashita ne.",
            id: "Selamat malam, tetangga. Sudah mulai dingin, ya.",
            audio: "こんばんは、おとなりさん。さむくなりましたね。"
          }
        ]
      },
      {
        title: "Dialog 3 · Terima Kasih, Minta Maaf, & Ditawari Kursi",
        context: "Sato memungut pulpen Raka yang jatuh di lorong kantor, lalu saat pulang naik kereta seorang petugas membantu ketika Raka tanpa sengaja menyenggol tasnya.",
        note: "Perhatikan bagaimana すみません dipakai dua kali dengan rasa yang berbeda: pertama saat orang lain repot membantu (terima kasih + sungkan), dan kedua saat melakukan kesalahan ringan (permisi / maaf). Kalau tidak enak menebak mana yang lebih pas antara すみません dan ありがとうございます, memakai ありがとうございます saja tetap sopan!",
        lines: [
          {
            speaker: "Sato",
            jp: "ラカさん、これ、おちましたよ。",
            romaji: "Raka-san, kore, ochimashita yo.",
            id: "Raka, barang ini jatuh tadi, lho.",
            audio: "らかさん、これ、おちましたよ。"
          },
          {
            speaker: "Raka",
            jp: "あっ、すみません！ありがとうございます。",
            romaji: "A, sumimasen! Arigatou gozaimasu.",
            id: "Oh, maaf merepotkan! Terima kasih banyak.",
            audio: "あっ、すみません！ありがとうございます。"
          },
          {
            speaker: "Sato",
            jp: "いいえ、どういたしまして。たすかりましたか？",
            romaji: "Iie, dou itashimashite. Tasukarimashita ka?",
            id: "Tidak apa-apa, sama-sama. Sangat membantu, kan?",
            audio: "いいえ、どういたしまして。たすかりましたか？"
          },
          {
            speaker: "Raka",
            jp: "はい、すごくたすかりました！",
            romaji: "Hai, sugoku tasukarimashita!",
            id: "Ya, sangat membantu sekali!",
            audio: "はい、すごくたすかりました！"
          },
          {
            speaker: "Raka",
            jp: "あ、ごめんなさい！あしをふんでしまいました。だいじょうぶですか？",
            romaji: "A, gomennasai! Ashi o funde shimaimashita. Daijoubu desu ka?",
            id: "Aduh, maaf! Saya tidak sengaja menginjak kaki. Tidak apa-apa?",
            audio: "あ、ごめんなさい！あしをふんでしまいました。だいじょうぶですか？"
          },
          {
            speaker: "Petugas",
            jp: "だいじょうぶですよ。こちらこそ、すみません。",
            romaji: "Daijoubu desu yo. Kochira koso, sumimasen.",
            id: "Tidak apa-apa, kok. Saya juga maaf, ya.",
            audio: "だいじょうぶですよ。こちらこそ、すみません。"
          }
        ]
      },
      {
        title: "Dialog 4 · Membaca Stiker & Salam Singkat di Chat",
        context: "Malam hari setelah pulang kerja, Raka dan Yuki saling mengirim pesan singkat. Raka meminta Yuki menjelaskan arti beberapa stiker dan salam pendek yang sering muncul di chat.",
        note: "Stiker chat Jepang sering memuat salam singkat seperti おはよう, おつかれさま, おやすみ, dan またあした yang terdengar lebih santai daripada versi ございます. Jika membalas pesan atasan, pilih stiker bertuliskan ありがとうございます atau おつかれさまです agar tetap sopan.",
        lines: [
          {
            speaker: "Yuki",
            jp: "ラカさん、いま、チャットをみていますか？",
            romaji: "Raka-san, ima, chatto o mite imasu ka?",
            id: "Raka, sekarang kamu sedang melihat chat?",
            audio: "ラカさん、いま、チャットをみていますか？"
          },
          {
            speaker: "Raka",
            jp: "はい、みています。ゆきさんから、スタンプがとどきましたよ。",
            romaji: "Hai, mite imasu. Yuki-san kara, sutanpu ga todokimashita yo.",
            id: "Ya, sedang saya lihat. Dari Yuki ada stiker masuk, lho.",
            audio: "はい、みています。ゆきさんから、スタンプがとどきましたよ。"
          },
          {
            speaker: "Yuki",
            jp: "あ、おやすみのスタンプです。もうねますか？",
            romaji: "A, oyasumi no sutanpu desu. Mou nemasu ka?",
            id: "Oh, itu stiker 'selamat tidur'. Mau tidur sekarang?",
            audio: "あ、おやすみのスタンプです。もうねますか？"
          },
          {
            speaker: "Raka",
            jp: "いいえ、まだです。この「おつかれさま」のスタンプも、しごとのあとにつかいますか？",
            romaji: "Iie, mada desu. Kono 'otsukaresama' no sutanpu mo, shigoto no ato ni tsukaimasu ka?",
            id: "Belum, masih belum. Stiker 'terima kasih atas kerja kerasnya' ini juga dipakai setelah kerja?",
            audio: "いいえ、まだです。この「おつかれさま」のスタンプも、しごとのあとにつかいますか？"
          },
          {
            speaker: "Yuki",
            jp: "そうです！あしたもよろしく、といういみですよ。",
            romaji: "Sou desu! Ashita mo yoroshiku, to iu imi desu yo.",
            id: "Betul! Artinya 'besok juga mohon kerja samanya', lho.",
            audio: "そうです！あしたもよろしく、といういみですよ。"
          },
          {
            speaker: "Raka",
            jp: "なるほど。じゃあ、わたしも「おやすみなさい」とおくります。",
            romaji: "Naruhodo. Jaa, watashi mo 'oyasuminasai' to okurimasu.",
            id: "Oh begitu. Kalau begitu, saya juga kirim 'selamat tidur'.",
            audio: "なるほど。じゃあ、わたしも「おやすみなさい」とおくります。"
          },
          {
            speaker: "Yuki",
            jp: "いいですね。あ、これ、わたしのへんじです。「おやすみなさい。またあした！」",
            romaji: "Ii desu ne. A, kore, watashi no henji desu. 'Oyasuminasai. Mata ashita!'",
            id: "Bagus. Oh, ini balasan saya. 'Selamat tidur. Sampai besok!'",
            audio: "いいですね。あ、これ、わたしのへんじです。「おやすみなさい。またあした！」"
          },
          {
            speaker: "Raka",
            jp: "「またあした」は、チャットでもよくつかいますか？",
            romaji: "'Mata ashita' wa, chatto demo yoku tsukaimasu ka?",
            id: "Kalau 'sampai besok' juga sering dipakai di chat?",
            audio: "「またあした」は、チャットでもよくつかいますか？"
          },
          {
            speaker: "Yuki",
            jp: "はい、いつもつかいます。かぞくにもともだちにも、かんたんでやさしいことばですよ。",
            romaji: "Hai, itsumo tsukaimasu. Kazoku ni mo tomodachi ni mo, kantan de yasashii kotoba desu yo.",
            id: "Ya, selalu dipakai. Baik ke keluarga maupun teman, itu ungkapan yang sederhana dan ramah.",
            audio: "はい、いつもつかいます。かぞくにもともだちにも、かんたんでやさしいことばですよ。"
          },
          {
            speaker: "Raka",
            jp: "わかりました！じゃあ、きょうはありがとうございました。おやすみなさい！",
            romaji: "Wakarimashita! Jaa, kyou wa arigatou gozaimashita. Oyasuminasai!",
            id: "Mengerti! Kalau begitu, terima kasih untuk hari ini. Selamat tidur!",
            audio: "わかりました！じゃあ、きょうはありがとうございました。おやすみなさい！"
          },
          {
            speaker: "Yuki",
            jp: "おやすみなさい。いいゆめを！",
            romaji: "Oyasuminasai. Ii yume o!",
            id: "Selamat tidur. Semoga mimpi indah!",
            audio: "おやすみなさい。いいゆめを！"
          }
        ]
      },
      {
        title: "Dialog 5 · Salam ke Tetangga Apartemen & Berpapasan di Lift",
        context: "Pagi hari saat berangkat kerja, Raka bertemu tetangga apartemennya, Bu Watanabe, di depan pintu lift.",
        note: "Saat bertemu tetangga di lift apartemen Jepang, sapaan singkat seperti おはようございます dan おねがいします sangat umum agar suasana tetap ramah. Ungkapan いってきます (saya berangkat) dan いってらっしゃい (selamat jalan/hati-hati di jalan) bukan hanya dipakai keluarga di rumah, melainkan juga sering diucapkan antartetangga yang sudah cukup akrab. Pada ありがとうございます, bunyi vokal panjang とう dibaca sebagai oo halus.",
        lines: [
          {
            speaker: "Raka",
            jp: "あ、わたなべさん。おはようございます！",
            romaji: "A, Watanabe-san. Ohayou gozaimasu!",
            id: "Eh, Bu Watanabe. Selamat pagi!",
            audio: "あ、わたなべさん。おはようございます！"
          },
          {
            speaker: "Watanabe",
            jp: "おはようございます、ラカさん。きょうはいそがしいですか？",
            romaji: "Ohayou gozaimasu, Raka-san. Kyou wa isogashii desu ka?",
            id: "Selamat pagi, Raka. Hari ini sibuk?",
            audio: "おはようございます、らかさん。きょうはいそがしいですか？"
          },
          {
            speaker: "Raka",
            jp: "はい、あさからしごとです。あ、エレベーターがきましたよ。どうぞ。",
            romaji: "Hai, asa kara shigoto desu. A, erebeetaa ga kimashita yo. Douzo.",
            id: "Ya, ada kerja mulai pagi. Oh, liftnya sudah datang. Silakan masuk duluan.",
            audio: "はい、あさからしごとです。あ、えれべーたーがきましたよ。どうぞ。"
          },
          {
            speaker: "Watanabe",
            jp: "すみません、ありがとうございます。1かいですね。",
            romaji: "Sumimasen, arigatou gozaimasu. Ikkai desu ne.",
            id: "Maaf merepotkan, terima kasih. Ke lantai 1, ya.",
            audio: "すみません、ありがとうございます。いっかいですね。"
          },
          {
            speaker: "Raka",
            jp: "はい、おねがいします。きょうもよろしくおねがいします！",
            romaji: "Hai, onegaishimasu. Kyou mo yoroshiku onegaishimasu!",
            id: "Ya, tolong pencetkan. Selamat beraktivitas hari ini!",
            audio: "はい、おねがいします。きょうもよろしくおねがいします！"
          },
          {
            speaker: "Watanabe",
            jp: "はあい。いってらっしゃい！きをつけてくださいね。",
            romaji: "Haai. Itterasshai! Ki o tsukete kudasai ne.",
            id: "Baik. Hati-hati di jalan, ya!",
            audio: "はあい。いってらっしゃい！きをつけてくださいね。"
          }
        ]
      },
      {
        title: "Dialog 6 · Mengembalikan Barang Jatuh & Berterima Kasih Santai",
        context: "Saat istirahat di ruang santai kantor, Dina melihat tempat kartu milik temannya, Arif, terjatuh di dekat meja.",
        note: "Saat memberi tahu seseorang ada barang yang jatuh, gunakan おとしましたよ (Anda/kamu menjatuhkan sesuatu). Antarteman sebaya, respons santai seperti ありがとう！たすかったよ！(terima kasih, sangat terbantu!) dan いいよ、きにしないで！(tidak apa-apa, jangan dipikirkan!) terdengar akrab dan alami. Jika lawan bicaranya senior atau orang asing, ubahlah menjadi ありがとうございます dan いいえ、とんでもないです。",
        lines: [
          {
            speaker: "Dina",
            jp: "あ、アリフくん！ちょっとまって！これ、おとしましたよ。",
            romaji: "A, Arif-kun! Chotto matte! Kore, otoshimashita yo.",
            id: "Eh, Arif! Tunggu sebentar! Ini punyamu jatuh, lho.",
            audio: "あ、ありふくん！ちょっとまって！これ、おとしましたよ。"
          },
          {
            speaker: "Arif",
            jp: "えっ、ほんとうだ！ぼくのカードケース！",
            romaji: "E, hontou da! Boku no kaado keesu!",
            id: "Lho, iya benar! Tempat kartuku!",
            audio: "えっ、ほんとうだ！ぼくのかーどけーす！"
          },
          {
            speaker: "Dina",
            jp: "いすのしたにあったよ。だいじなものだよね？",
            romaji: "Isu no shita ni atta yo. Daiji na mono da yo ne?",
            id: "Tadi ada di bawah kursi. Barang penting, kan?",
            audio: "いすのしたにあったよ。だいじなものだよね？"
          },
          {
            speaker: "Arif",
            jp: "うん、えきのかーどもはいってるんだ。ほんとうにありがとう！たすかったよ！",
            romaji: "Un, eki no kaado mo haitteru nda. Hontou ni arigatou! Tasukatta yo!",
            id: "Iya, kartu keretaku juga ada di dalam. Terima kasih banyak! Benar-benar tertolong!",
            audio: "うん、えきのかーどもはいってるんだ。ほんとうにありがとう！たすかったよ！"
          },
          {
            speaker: "Dina",
            jp: "いいよ、きにしないで！あっ、あめがふりそうだよ。かさもわすれないでね。",
            romaji: "Ii yo, ki ni shinaide! A, ame ga furisou da yo. Kasa mo wasurenaide ne.",
            id: "Tidak apa-apa, santai saja! Oh ya, kelihatannya mau hujan. Jangan lupa payungnya juga, ya.",
            audio: "いいよ、きにしないで！あっ、あめがふりそうだよ。かさもわすれないでね。"
          },
          {
            speaker: "Arif",
            jp: "ほんとうだ、ありがとう！じゃあ、またあしたね！",
            romaji: "Hontou da, arigatou! Jaa, mata ashita ne!",
            id: "Iya benar, makasih! Kalau begitu, sampai besok, ya!",
            audio: "ほんとうだ、ありがとう！じゃあ、またあしたね！"
          }
        ]
      }
    ],
    phrases: [
      { jp: "おはようございます", romaji: "Ohayou gozaimasu", id: "Selamat pagi (sopan, juga dipakai saat pertama kali masuk shift di tempat kerja)", audio: "おはようございます" },
      { jp: "こんにちは", romaji: "Konnichiwa", id: "Halo / selamat siang", audio: "こんにちは" },
      { jp: "こんばんは", romaji: "Konbanwa", id: "Selamat malam (saat bertemu)", audio: "こんばんは" },
      { jp: "おやすみなさい", romaji: "Oyasuminasai", id: "Selamat tidur / selamat beristirahat malam", audio: "おやすみなさい" },
      { jp: "おさきにしつれいします", romaji: "Osaki ni shitsurei shimasu", id: "Permisi pulang duluan", audio: "おさきにしつれいします" },
      { jp: "おつかれさまでした", romaji: "Otsukaresama deshita", id: "Terima kasih atas kerja kerasnya", audio: "おつかれさまでした" },
      { jp: "ありがとうございます", romaji: "Arigatou gozaimasu", id: "Terima kasih banyak (sopan)", audio: "ありがとうございます" },
      { jp: "すみません", romaji: "Sumimasen", id: "Maaf / permisi / terima kasih sudah merepotkan", audio: "すみません" },
      { jp: "またあした", romaji: "Mata ashita", id: "Sampai ketemu besok", audio: "またあした" }
    ],
    grammarNotes: [
      {
        title: "Register Salam: Sopan (ございます) vs Santai",
        formula: "Bentuk Santai (teman akrab) ↔ Bentuk Sopan + ございます / でした (atasan, rekan kerja, orang baru)",
        explain: "Bahasa Jepang sangat peka terhadap kedekatan hubungan dan posisi sosial. Kepada atasan, pelanggan, petugas, atau rekan kerja yang belum akrab, selalu gunakan versi panjang seperti おはようございます dan ありがとうございます. Versi pendeknya seperti おはよう atau ありがとう hanya dipakai kepada teman sebaya yang akrab, pasangan, atau keluarga. Menariknya, di banyak tempat kerja, おはようございます juga diucapkan saat pertama kali berjumpa rekan shift sore atau malam.",
        pitfall: "Pelajar Indonesia sering mengucapkan おはよう atau ありがとう saja kepada manajer atau kasir karena terasa lebih singkat dan mudah diingat. Di Jepang, versi pendek kepada orang yang lebih tua atau belum dikenal bisa terdengar kurang sopan—selalu biasakan versi ございます terlebih dahulu!",
        table: [
          { col1: "Situasi", col2: "Sopan (Kerja / Umum)", col3: "Santai (Teman / Keluarga)" },
          { col1: "Sapa pagi", col2: "おはようございます", col3: "おはよう" },
          { col1: "Terima kasih", col2: "ありがとうございます", col3: "ありがとう" },
          { col1: "Apresiasi kerja", col2: "おつかれさまでした", col3: "おつかれさま" },
          { col1: "Selamat istirahat", col2: "おやすみなさい", col3: "おやすみ" }
        ],
        examples: [
          { jp: "ぶちょう、おはようございます！", romaji: "Buchou, ohayou gozaimasu!", id: "Pak/Bu Manajer, selamat pagi!", audio: "ぶちょう、おはようございます！" },
          { jp: "おはよう！コーヒーのむ？", romaji: "Ohayou! Koohii nomu?", id: "Pagi! Mau minum kopi?", audio: "おはよう！こーひーのむ？" },
          { jp: "てつだってくれて、ありがとうございます。", romaji: "Tetsudatte kurete, arigatou gozaimasu.", id: "Terima kasih banyak sudah membantu.", audio: "てつだってくれて、ありがとうございます。" },
          { jp: "おやすみなさい。いいゆめを。", romaji: "Oyasuminasai. Ii yume o.", id: "Selamat tidur. Semoga mimpi indah.", audio: "おやすみなさい。いいゆめを。" }
        ]
      },
      {
        title: "Tiga Fungsi Utama すみません (dan Bedanya dengan ありがとう)",
        formula: "すみません = (1) Permisi / Panggil · (2) Minta maaf ringan · (3) Terima kasih atas bantuan",
        explain: "Dalam keseharian di Jepang, すみません jauh lebih fleksibel daripada sekadar kata 'maaf'. Pertama, untuk menyapa atau memanggil staf toko dan petugas. Kedua, untuk meminta maaf atas kesalahan kecil seperti telat sedikit atau menyenggol barang. Ketiga, untuk berterima kasih saat seseorang berkorban sedikit demi kita—misalnya memungut barang jatuh atau memberikan kursi di kereta. Namun, saat dipuji atau diberi ucapan selamat (tidak merepotkan siapa pun), jangan memakai すみません; gunakan ありがとうございます.",
        pitfall: "Banyak pemula hanya menghafal すみません = maaf dan ごめんなさい = maaf, lalu mengucapkan ごめんなさい kepada staf restoran atau pelanggan. Padahal ごめんなさい terasa terlalu pribadi dan santai; untuk situasi publik dan kerja, すみません jauh lebih aman dan profesional.",
        table: [
          { col1: "Fungsi", col2: "Contoh Kejadian", col3: "Ungkapan Tepat" },
          { col1: "Memanggil / permisi", col2: "Panggil pelayan atau lewat lorong sempit", col3: "すみません！" },
          { col1: "Minta maaf ringan", col2: "Senggol tas, datang agak terlambat", col3: "すみません / ごめんなさい" },
          { col1: "Terima kasih + sungkan", col2: "Barang dipungutkan, diberi kursi kereta", col3: "すみません（ありがとうございます）" },
          { col1: "Dipuji / diselamati", col2: "Dipuji hasil kerja, ucapan selamat ulang tahun", col3: "ありがとうございます" }
        ],
        examples: [
          { jp: "すみません、メニューをみせてください。", romaji: "Sumimasen, menyuu o misete kudasai.", id: "Permisi, boleh lihat menunya?", audio: "すみません、めにゅーをみせてください。" },
          { jp: "あっ、すみません！これ、わたしのです。", romaji: "A, sumimasen! Kore, watashi no desu.", id: "Oh, maaf merepotkan! Ini milik saya.", audio: "あっ、すみません！これ、わたしのです。" },
          { jp: "おくれてすみません。", romaji: "Okurete sumimasen.", id: "Maaf saya datang terlambat.", audio: "おくれてすみません。" },
          { jp: "にほんごじょうずですね！— ありがとうございます。", romaji: "Nihongo jouzu desu ne! — Arigatou gozaimasu.", id: "Bahasa Jepangnya pandai ya! — Terima kasih.", audio: "にほんごじょうずですね！ありがとうございます。" }
        ]
      },
      {
        title: "Salam Berpisah & Pasangan Balasan Alami",
        formula: "Pulang duluan: おさきに しつれいします → Balas: おつかれさまでした",
        explain: "Bahasa Jepang bekerja dalam pasangan sapaan dan balasan yang hampir baku. Saat berpamitan dari kantor ketika rekan lain masih bekerja, ucapkan おさきにしつれいします (permisi pulang duluan). Rekan yang tinggal akan membalas おつかれさまでした (terima kasih atas kerja kerasnya). Begitu pula saat dibantu, ありがとうございます sering dibalas いいえ、どういたしまして (formal) atau いいえ、とんでもないです. Kalau berpisah dengan teman akrab yang sering bertemu, cukup pakai じゃあ、また (atau またあした / またね).",
        pitfall: "Hindari langsung menutup percakapan di kantor dengan さようなら karena memberi kesan kamu tidak akan bertemu lagi dalam waktu lama (misalnya resign atau pindah kota). Untuk sekolah antara guru dan murid さようなら memang masih lazim, tetapi di kantor selalu pilih おさきにしつれいします atau おつかれさまでした.",
        table: [
          { col1: "Ucapan Awal", col2: "Balasan Alami", col3: "Kapan Dipakai" },
          { col1: "おさきにしつれいします", col2: "おつかれさまでした", col3: "Pulang duluan dari kantor/shift" },
          { col1: "じゃあ、またあした", col2: "うん、またあした！", col3: "Berpisah dengan teman yang ketemu besok" },
          { col1: "ありがとうございます", col2: "いいえ、どういたしまして", col3: "Setelah dibantu atau diberi sesuatu" },
          { col1: "すみません", col2: "いいえ、だいじょうぶですよ", col3: "Merespons permintaan maaf ringan" }
        ],
        examples: [
          { jp: "おさきにしつれいします。おつかれさまでした！", romaji: "Osaki ni shitsurei shimasu. Otsukaresama deshita!", id: "Permisi pulang duluan. Terima kasih atas kerja kerasnya!", audio: "おさきにしつれいします。おつかれさまでした！" },
          { jp: "じゃあ、またらいしゅうね。", romaji: "Jaa, mata raishuu ne.", id: "Kalau begitu, sampai minggu depan, ya.", audio: "じゃあ、またらいしゅうね。" },
          { jp: "いいえ、だいじょうぶですよ。きにしないでください。", romaji: "Iie, daijoubu desu yo. Ki ni shinaide kudasai.", id: "Tidak apa-apa, kok. Jangan dipikirkan.", audio: "いいえ、だいじょうぶですよ。きにしないでください。" }
        ]
      }
    ],
    realWorldCards: [
      {
        title: "Stiker Chat (メッセージスタンプ)",
        kind: "Chat LINE / Stiker",
        layout: "stickers",
        note: "Dalam chat kerja atau grup teman di Jepang, stiker singkat sering dipakai untuk merespons cepat tanpa mengetik kalimat panjang.",
        lines: [
          { tag: "Pagi", jp: "おはよう！", romaji: "Ohayou!", id: "Selamat pagi! (santai)", audio: "おはよう！" },
          { tag: "Terima Kasih", jp: "ありがとう！", romaji: "Arigatou!", id: "Makasih banyak!", audio: "ありがとう！" },
          { tag: "Selesai Kerja", jp: "おつかれさま！", romaji: "Otsukaresama!", id: "Kerja bagus hari ini!", audio: "おつかれさま！" },
          { tag: "Minta Maaf", jp: "ごめんね", romaji: "Gomen ne", id: "Maaf ya (ke teman dekat)", audio: "ごめんね" },
          { tag: "Setuju", jp: "OK! わかりました", romaji: "OK! Wakarimashita", id: "Siap, sudah paham!", audio: "おーけー！わかりました" },
          { tag: "Pamit Chat", jp: "またね！", romaji: "Mata ne!", id: "Sampai nanti!", audio: "またね！" }
        ]
      }
    ],
    lifeTips: [
      {
        title: "Etika Membungkuk (おじぎ) & Mitos Katup Tangan",
        body: "Saat menyapa atau berterima kasih di Jepang, orang membungkuk dari pinggang—ini disebut おじぎ. Semakin dalam sudutnya, semakin tinggi rasa hormat: cukup anggukan kepala ringan saat papasan di jalan, sekitar 15–30 derajat untuk rekan kerja, dan lebih dalam untuk minta maaf serius. Di Jepang jarang ada pelukan atau cium pipi. Waspada juga: menangkupkan kedua telapak tangan di depan dada adalah gestur sebelum makan (いただきます), bukan salam pertemuan!"
      },
      {
        title: "Kenapa Jarang Memakai さようなら?",
        body: "Meskipun さようなら sangat terkenal di seluruh dunia, dalam kehidupan nyata orang Jepang jarang sekali memakainya setiap hari. Ungkapan ini umumnya hanya dipakai antara guru dan murid di sekolah atau saat berpisah dengan orang yang kemungkinan tidak akan bertemu lagi. Untuk rekan kerja, tetangga, dan teman sehari-hari, jauh lebih alami mengucapkan しつれいします (formal), おつかれさまでした (usai kerja), atau じゃあ、また (santai)."
      },
      {
        title: "Kapan すみません Dipakai sebagai Terima Kasih?",
        body: "Saat seseorang melakukan kebaikan kecil yang sedikit merepotkan dirinya—seperti memungut dompetmu, membukakan pintu, atau memberikan kursi di kereta—orang Jepang terbiasa mengucapkan すみません untuk sekaligus berterima kasih dan merasa sungkan. Namun, jika tidak merepotkan (misalnya mendapat pujian), jangan gunakan すみません. Kalau bingung memilih di situasi nyata, mengucapkan ありがとうございます saja tidak pernah dianggap tidak sopan."
      }
    ],
    quiz: [
      {
        prompt: "Shift kerja kamu sudah selesai, tetapi rekan satu tim masih bekerja. Kalimat pamit yang paling tepat adalah…",
        audio: "おさきにしつれいします",
        options: [
          "さようなら、またこんど！",
          "おさきにしつれいします。",
          "こんばんは、おげんきですか？",
          "どういたしまして。"
        ],
        optionRomajis: [
          "Sayounara, mata kondo!",
          "Osaki ni shitsurei shimasu.",
          "Konbanwa, ogenki desu ka?",
          "Dou itashimashite."
        ],
        answer: 1,
        explain: "おさきにしつれいします adalah ungkapan baku saat pulang duluan daripada rekan lain. さようなら terasa seperti perpisahan lama dan jarang dipakai antarrekan kerja yang bertemu besok; どういたしまして adalah balasan terima kasih; sedangkan こんばんは dipakai saat baru bertemu di malam hari."
      },
      {
        prompt: "Di kereta yang penuh, seorang penumpang berdiri dan menawarkan kursinya kepadamu. Ungkapan yang paling alami untuk menerima sambil merasa sungkan adalah…",
        audio: "すみません、ありがとうございます",
        options: [
          "おやすみなさい。",
          "すみません、ありがとうございます！",
          "ごめんね、またあした。",
          "こんにちは。"
        ],
        optionRomajis: [
          "Oyasuminasai.",
          "Sumimasen, arigatou gozaimasu!",
          "Gomen ne, mata ashita.",
          "Konnichiwa."
        ],
        answer: 1,
        explain: "Saat orang lain berkorban kecil untuk kita (memberikan kursi atau memungut barang jatuh), menggabungkan すみません dan ありがとうございます terasa sangat alami di Jepang. ごめんね terlalu santai untuk orang asing, sedangkan おやすみなさい dan こんにちは tidak sesuai konteks."
      },
      {
        prompt: "Kamu menerima stiker chat bertuliskan おつかれさま！ dari rekan kerja setelah jam shift selesai. Makna yang paling tepat adalah…",
        audio: "おつかれさま",
        options: [
          "Maaf saya datang terlambat",
          "Terima kasih atas kerja kerasmu hari ini",
          "Sampai ketemu bulan depan",
          "Selamat pagi, apakah sudah makan?"
        ],
        optionRomajis: [
          "Maaf saya datang terlambat",
          "Terima kasih atas kerja kerasmu hari ini",
          "Sampai ketemu bulan depan",
          "Selamat pagi, apakah sudah makan?"
        ],
        answer: 1,
        explain: "おつかれさま (versi sopan: おつかれさまでした) mengapresiasi usaha dan kerja keras lawan bicara hari itu. Tidak sama dengan minta maaf (すみません), pamit panjang (さようなら), ataupun sapaan pagi (おはようございます)."
      },
      {
        prompt: "Senior memuji hasil kerjamu dengan berkata しごとがはやいですね (Kerjamu cepat sekali, ya!). Balasan yang tepat adalah…",
        audio: "ありがとうございます",
        options: [
          "ごめんなさい！",
          "おさきにしつれいします。",
          "ありがとうございます！",
          "どういたしまして。"
        ],
        optionRomajis: [
          "Gomennasai!",
          "Osaki ni shitsurei shimasu.",
          "Arigatou gozaimasu!",
          "Dou itashimashite."
        ],
        answer: 2,
        explain: "Saat menerima pujian (kamu tidak merepotkan siapa pun), balaslah dengan ありがとうございます. Jangan memakai ごめんなさい (minta maaf santai) atau どういたしまして (itu untuk membalas ucapan terima kasih orang lain)."
      },
      {
        prompt: "Saat baru masuk ruang kerja jam 08.30 pagi dan menyapa atasan langsung, ungkapan paling sopan adalah…",
        audio: "おはようございます",
        options: [
          "おはよう！",
          "こんにちは。",
          "おはようございます。",
          "じゃあ、またあした。"
        ],
        optionRomajis: [
          "Ohayou!",
          "Konnichiwa.",
          "Ohayou gozaimasu.",
          "Jaa, mata ashita."
        ],
        answer: 2,
        explain: "Kepada atasan wajib gunakan bentuk sopan おはようございます. おはよう terlalu santai (hanya untuk teman dekat atau keluarga), こんにちは biasanya dipakai mulai siang hari, dan じゃあ、またあした dipakai saat pulang."
      },
      {
        prompt: "Kamu masuk shift sore jam 16.00 dan baru pertama kali bertemu rekan kerja hari itu. Salam pembuka yang lazim di tempat kerja Jepang adalah…",
        audio: "おはようございます。きょうもよろしくおねがいします。",
        options: [
          "おはようございます。",
          "おやすみなさい。",
          "さようなら。",
          "おさきにしつれいします。"
        ],
        optionRomajis: [
          "Ohayou gozaimasu.",
          "Oyasuminasai.",
          "Sayounara.",
          "Osaki ni shitsurei shimasu."
        ],
        answer: 0,
        explain: "Di tempat kerja Jepang, おはようございます dipakai saat pertama kali bertemu rekan pada hari itu, termasuk untuk shift siang atau malam. おやすみなさい untuk tidur, さようなら untuk perpisahan lama, dan おさきにしつれいします untuk pulang duluan."
      },
      {
        prompt: "Rekan kerjamu pulang duluan sambil berkata: おさきにしつれいします。 Balasan yang paling alami dan sopan adalah…",
        audio: "おさきにしつれいします",
        options: [
          "どういたしまして。",
          "はじめまして。",
          "ごめんなさい。",
          "おつかれさまでした！"
        ],
        optionRomajis: [
          "Dou itashimashite.",
          "Hajimemashite.",
          "Gomennasai.",
          "Otsukaresama deshita!"
        ],
        answer: 3,
        explain: "Pasangan baku untuk おさきにしつれいします adalah おつかれさまでした (terima kasih atas kerja kerasnya). どういたしまして membalas terima kasih, はじめまして untuk kenalan baru, dan ごめんなさい untuk meminta maaf."
      },
      {
        prompt: "Saat melewati lorong kantor yang sempit atau hendak memanggil pelayan restoran, ungkapan paling aman dan profesional adalah…",
        audio: "すみません、とおしてください",
        options: [
          "ごめんなさい！",
          "おやすみなさい！",
          "すみません！",
          "ありがとう！"
        ],
        optionRomajis: [
          "Gomennasai!",
          "Oyasuminasai!",
          "Sumimasen!",
          "Arigatou!"
        ],
        answer: 2,
        explain: "すみません berfungsi sebagai 'permisi' untuk memanggil staf atau meminta jalan di ruang publik dan kerja. ごめんなさい terasa terlalu pribadi/santai untuk pelanggan atau orang asing."
      },
      {
        prompt: "Di depan pintu lift apartemen pagi hari, Bu Watanabe memencet tombol lantai 1 untukmu lalu berkata: いってらっしゃい！きをつけてくださいね。 Arti ucapan Bu Watanabe adalah…",
        audio: "いってらっしゃい。きをつけてくださいね",
        options: [
          "Hati-hati di jalan, ya! (selamat berangkat)",
          "Selamat tidur, semoga mimpi indah",
          "Maaf saya datang terlambat",
          "Pulpenmu jatuh di bawah meja"
        ],
        optionRomajis: ["", "", "", ""],
        answer: 0,
        explain: "いってらっしゃい adalah sapaan hangat untuk orang yang berangkat keluar rumah/kerja, ditambah きをつけてください (hati-hati, ya). Ini juga lazim diucapkan oleh tetangga yang sudah cukup akrab."
      },
      {
        prompt: "Kamu tanpa sengaja menjatuhkan kartu keretamu di dekat meja. Temanmu melihatnya dan ingin memberitahumu. Kalimat yang tepat adalah…",
        audio: "これ、おとしましたよ",
        options: [
          "おげんきですか？",
          "またあさってね。",
          "こんばんは。",
          "これ、おとしましたよ。"
        ],
        optionRomajis: [
          "Ogenki desu ka?",
          "Mata asatte ne.",
          "Konbanwa.",
          "Kore, otoshimashita yo."
        ],
        answer: 3,
        explain: "これ、おとしましたよ berarti 'barang ini jatuh / Anda menjatuhkan ini, lho'. Tidak cocok memakai sapaan kabar (おげんきですか), malam (こんばんは), atau pamit lusa (またあさってね)."
      },
      {
        prompt: "Rekan yang baru menerima bantuanmu berkata: ありがとうございます。 Balasan formal yang paling tepat adalah…",
        audio: "ありがとうございます",
        options: [
          "おさきにしつれいします。",
          "いいえ、どういたしまして。",
          "すみません、おそくなりました。",
          "おはようございます。"
        ],
        optionRomajis: [
          "Osaki ni shitsurei shimasu.",
          "Iie, dou itashimashite.",
          "Sumimasen, osoku narimashita.",
          "Ohayou gozaimasu."
        ],
        answer: 1,
        explain: "いいえ、どういたしまして adalah balasan formal untuk 'sama-sama' setelah membantu orang lain. Pilihan lain dipakai untuk pamit pulang, minta maaf terlambat, dan sapa pagi."
      },
      {
        prompt: "Saat menerima balasan chat dari atasan di grup kerja, stiker manakah yang PALING sopan untuk dikirim?",
        audio: "おつかれさまです",
        options: [
          "おつかれさまです",
          "おはよう！",
          "ごめんね",
          "またね！"
        ],
        optionRomajis: [
          "Otsukaresama desu",
          "Ohayou!",
          "Gomen ne",
          "Mata ne!"
        ],
        answer: 0,
        explain: "Untuk atasan di chat kerja, pilih ungkapan/stiker sopan seperti おつかれさまです atau ありがとうございます. Bentuk pendek おはよう！, ごめんね, dan またね！ terlalu santai dan hanya untuk teman akrab atau keluarga."
      },
      {
        prompt: "Kamu berpisah dengan teman sebaya pada hari Senin. Besok kalian libur dan baru bertemu lagi hari Rabu (lusa). Kalimat pamit yang pas adalah…",
        audio: "じゃあ、またあさってね",
        options: [
          "さようなら。",
          "おやすみなさい。",
          "じゃあ、またあさってね！",
          "ひさしぶりだね！"
        ],
        optionRomajis: [
          "Sayounara.",
          "Oyasuminasai.",
          "Jaa, mata asatte ne!",
          "Hisashiburi da ne!"
        ],
        answer: 2,
        explain: "あさって berarti lusa, jadi じゃあ、またあさってね！ sangat pas saat baru bertemu lagi dua hari ke depan. ひさしぶり dipakai saat lama tidak bertemu, bukan saat pamit."
      },
      {
        prompt: "Seseorang tanpa sengaja menginjak sepatumu di kereta lalu meminta maaf dengan cemas. Respons tenang dan sopan darimu adalah…",
        audio: "ごめんなさい。だいじょうぶですか",
        options: [
          "おやすみなさい。",
          "はじめまして。",
          "さようなら。",
          "だいじょうぶですよ。こちらこそ、すみません。"
        ],
        optionRomajis: [
          "Oyasuminasai.",
          "Hajimemashite.",
          "Sayounara.",
          "Daijoubu desu yo. Kochira koso, sumimasen."
        ],
        answer: 3,
        explain: "だいじょうぶですよ (tidak apa-apa, kok) diikuti こちらこそ、すみません (saya juga maaf, ya) adalah respons ramah dan sopan yang umum di Jepang saat terjadi insiden kecil di tempat umum."
      },
      {
        prompt: "Di Jepang, gestur menangkupkan kedua telapak tangan di depan dada saat menyapa orang baru sebaiknya dihindari karena gestur itu biasanya dipakai untuk…",
        audio: "いただきます",
        options: [
          "Berdoa atau mengucapkan sebelum makan (いただきます)",
          "Menyapa atasan di ruang rapat",
          "Memanggil taksi di jalan raya",
          "Mengucapkan sampai jumpa besok"
        ],
        optionRomajis: ["", "", "", ""],
        answer: 0,
        explain: "Di Jepang, gestur standar menyapa adalah membungkuk dari pinggang (おじぎ). Menangkupkan kedua telapak tangan di depan dada lazim dilakukan sebelum makan (いただきます), bukan saat bertemu orang."
      },
      {
        prompt: "Malam hari saat bertemu tetangga di depan gedung apartemen, kamu ingin menyapa sekaligus berbasa-basi singkat tentang cuaca. Kalimat yang paling alami adalah…",
        audio: "こんばんは。さむくなりましたね",
        options: [
          "おはようございます。あしたはやすみですね。",
          "こんにちは。おとしましたよ。",
          "おやすみなさい。たすかりました。",
          "こんばんは。さむくなりましたね。"
        ],
        optionRomajis: [
          "Ohayou gozaimasu. Ashita wa yasumi desu ne.",
          "Konnichiwa. Otoshimashita yo.",
          "Oyasuminasai. Tasukarimashita.",
          "Konbanwa. Samuku narimashita ne."
        ],
        answer: 3,
        explain: "Saat baru bertemu di malam hari gunakan こんばんは (bukan おやすみなさい yang dipakai sebelum tidur/berpisah malam), lalu boleh ditambah komentar cuaca ringan seperti さむくなりましたね."
      },
      {
        prompt: "Manakah pasangan ungkapan SOPAN dan SANTAI yang BENAR untuk arti yang sama?",
        audio: "ありがとうございます、ありがとう",
        options: [
          "おはようございます ↔ おやすみ",
          "ありがとうございます ↔ ありがとう",
          "すみません ↔ またあした",
          "おさきにしつれいします ↔ おはよう"
        ],
        optionRomajis: [
          "Ohayou gozaimasu ↔ Oyasumi",
          "Arigatou gozaimasu ↔ Arigatou",
          "Sumimasen ↔ Mata ashita",
          "Osaki ni shitsurei shimasu ↔ Ohayou"
        ],
        answer: 1,
        explain: "ありがとうございます adalah bentuk sopan dari ありがとう (terima kasih). Pasangan lain mencampurkan fungsi salam yang berbeda (pagi vs tidur, maaf vs besok, pamit pulang vs pagi)."
      },
      {
        prompt: "Teman dekatmu memungutkan payungmu yang terjatuh di bawah kursi. Ucapan terima kasih santai yang terasa akrab adalah…",
        audio: "ほんとうにありがとう。たすかったよ",
        options: [
          "しつれいします。こんばんは。",
          "おやすみ。いいゆめを。",
          "ほんとうにありがとう！たすかったよ！",
          "おさきにしつれいします。"
        ],
        optionRomajis: [
          "Shitsurei shimasu. Konbanwa.",
          "Oyasumi. Ii yume o.",
          "Hontou ni arigatou! Tasukatta yo!",
          "Osaki ni shitsurei shimasu."
        ],
        answer: 2,
        explain: "Ke teman sebaya yang akrab, ほんとうにありがとう！たすかったよ！ (makasih banget, benar-benar tertolong!) terdengar hangat dan alami. Untuk senior atau orang asing gunakan ありがとうございます dan たすかりました."
      },
      {
        prompt: "Kamu mendapat pesan chat dari Yuki: もうねますか？ Arti pertanyaan tersebut adalah…",
        audio: "もうねますか",
        options: [
          "Apakah kamu sudah mau tidur?",
          "Apakah kamu sedang makan siang?",
          "Apakah besok kamu masuk pagi?",
          "Apakah kartu keretamu ketemu?"
        ],
        optionRomajis: ["", "", "", ""],
        answer: 0,
        explain: "もうねますか？ berarti 'sudah mau tidur?' (ねます = tidur). Jika belum, kamu bisa membalas いいえ、まだです (belum, masih belum)."
      },
      {
        prompt: "Dalam situasi apa orang Jepang biasanya tetap memakai さようなら tanpa terdengar janggal?",
        audio: "さようなら",
        options: [
          "Saat pulang duluan dari shift kantor yang bertemu besok",
          "Saat membalas stiker おやすみ dari teman dekat",
          "Saat berterima kasih atas kopi yang dibelikan senior",
          "Saat murid berpamitan dengan guru atau saat perpisahan jangka panjang"
        ],
        optionRomajis: ["", "", "", ""],
        answer: 3,
        explain: "さようなら lazim dipakai di sekolah antara guru dan murid, atau ketika berpisah untuk waktu yang sangat lama (misalnya pindah kota atau keluar kerja). Antarrekan kerja harian pakailah おさきにしつれいします atau おつかれさまでした."
      }
    ]
  };

  /* =========================================================================
   * BAB 2 — もういちど、おねがいします (Can-do 05–07)
   * ========================================================================= */
  L[2] = {
    dialogs: [
      {
        title: "Dialog 1 · Minta Ulang, Bicara Pelan, & Minta Tuliskan",
        context: "Raka sedang mengurus registrasi alamat di balai kota, tetapi kecepatan bicara petugas terlalu cepat dan ada istilah baru yang belum ia pahami.",
        note: "Jangan malu menyela sopan dengan すみません saat lawan bicara terlalu cepat. Menambahkan alasan singkat seperti にほんごがまだよくわかりません atau メモします membantu petugas menyesuaikan pilihan kata yang lebih sederhana dan pelan.",
        lines: [
          {
            speaker: "Petugas",
            jp: "こちらにざいりゅうカードのばんごうをごきにゅうください。",
            romaji: "Kochira ni zairyuu kaado no bangou o gokinyuu kudasai.",
            id: "Silakan tulis nomor Kartu Izin Tinggal di bagian ini.",
            audio: "こちらにざいりゅうかーどのばんごうをごきにゅうください。"
          },
          {
            speaker: "Raka",
            jp: "すみません、よくわかりません。もういちどおねがいします。",
            romaji: "Sumimasen, yoku wakarimasen. Mou ichido onegaishimasu.",
            id: "Maaf, saya kurang paham. Boleh diulangi sekali lagi?",
            audio: "すみません、よくわかりません。もういちどおねがいします。"
          },
          {
            speaker: "Petugas",
            jp: "あ、しつれいしました。ここにカードのばんごうをかいてください。",
            romaji: "A, shitsurei shimashita. Koko ni kaado no bangou o kaite kudasai.",
            id: "Oh, maaf. Tolong tulis nomor kartunya di sini.",
            audio: "あ、しつれいしました。ここにかーどのばんごうをかいてください。"
          },
          {
            speaker: "Raka",
            jp: "もうすこしゆっくりおねがいします。メモします。",
            romaji: "Mou sukoshi yukkuri onegaishimasu. Memo shimasu.",
            id: "Tolong sedikit lebih pelan, ya. Saya catat dulu.",
            audio: "もうすこしゆっくりおねがいします。めもします。"
          },
          {
            speaker: "Petugas",
            jp: "はい、いいですよ。ここに、なまえと、ばんごうを、かいてください。",
            romaji: "Hai, ii desu yo. Koko ni, namae to, bangou o, kaite kudasai.",
            id: "Baik, silakan. Di sini, tulis nama dan nomornya, ya.",
            audio: "はい、いいですよ。ここに、なまえと、ばんごうを、かいてください。"
          },
          {
            speaker: "Raka",
            jp: "わかりました！すみません、ここにひらがなでかいてください。",
            romaji: "Wakarimashita! Sumimasen, koko ni hiragana de kaite kudasai.",
            id: "Saya mengerti! Maaf, boleh tuliskan dengan hiragana di sini?",
            audio: "わかりました！すみません、ここにひらがなでかいてください。"
          }
        ]
      },
      {
        title: "Dialog 2 · Menanyakan Bahasa yang Dipahami",
        context: "Raka bertemu tetangga apartemennya dan seniornya di ruang istirahat. Mereka mencari bahasa penghubung yang paling nyaman.",
        note: "Orang Jepang umumnya sangat menghargai kejujuran soal tingkat kemampuan bahasa. Mengatakan すこしわかります atau すこしできます jauh lebih realistis daripada hanya bilang はい (bisa), supaya lawan bicara tidak langsung memakai kecepatan penutur asli.",
        lines: [
          {
            speaker: "Tetangga",
            jp: "こんにちは！となりの203ごうしつのゆみです。にほんご、できますか？",
            romaji: "Konnichiwa! Tonari no ni-maru-san-goushitsu no Yumi desu. Nihongo, dekimasu ka?",
            id: "Halo! Saya Yumi dari kamar sebelah 203. Apakah bisa bahasa Jepang?",
            audio: "こんにちは！となりのにまるさんごうしつのゆみです。にほんご、できますか？"
          },
          {
            speaker: "Raka",
            jp: "はい、すこしできます。ゆっくりなら、だいたいわかります。",
            romaji: "Hai, sukoshi dekimasu. Yukkuri nara, daitai wakarimasu.",
            id: "Ya, bisa sedikit. Kalau pelan, kira-kira saya mengerti.",
            audio: "はい、すこしできます。ゆっくりなら、だいたいわかります。"
          },
          {
            speaker: "Tetangga",
            jp: "すごいですね！えいごがわかりますか？",
            romaji: "Sugoi desu ne! Eigo ga wakarimasu ka?",
            id: "Hebat, ya! Apakah mengerti bahasa Inggris?",
            audio: "すごいですね！えいごがわかりますか？"
          },
          {
            speaker: "Raka",
            jp: "はい、えいごもすこしわかります。",
            romaji: "Hai, eigo mo sukoshi wakarimasu.",
            id: "Ya, bahasa Inggris juga saya mengerti sedikit.",
            audio: "はい、えいごもすこしわかります。"
          },
          {
            speaker: "Tetangga",
            jp: "よかった！わたしはインドネシアごがわかりませんから、やさしいにほんごではなしますね。",
            romaji: "Yokatta! Watashi wa Indoneshia-go ga wakarimasen kara, yasashii Nihongo de hanashimasu ne.",
            id: "Syukurlah! Karena saya tidak mengerti bahasa Indonesia, saya bicara pakai bahasa Jepang yang mudah, ya.",
            audio: "よかった！わたしはいんどねしあごがわかりませんから、やさしいにほんごではなしますね。"
          },
          {
            speaker: "Raka",
            jp: "ありがとうございます。よろしくおねがいします！",
            romaji: "Arigatou gozaimasu. Yoroshiku onegaishimasu!",
            id: "Terima kasih banyak. Mohon kerja samanya!",
            audio: "ありがとうございます。よろしくおねがいします！"
          }
        ]
      },
      {
        title: "Dialog 3 · Tanya Nama Benda & Singkatan di Tempat Kerja",
        context: "Saat merapikan meja gudang, Raka menunjuk alat dan mendengar singkatan baru yang belum pernah ia temui.",
        note: "Dalam percakapan nyata, banyak kata benda asing di Jepang dipendekkan (seperti スマートフォン → スマホ, リモートコントローラー → リモコン). Jika ragu, cukup tunjuk bendanya atau ketik di layar HP lalu tanyakan これはにほんごでなんといいますか？.",
        lines: [
          {
            speaker: "Raka",
            jp: "すみません、これはにほんごでなんといいますか？",
            romaji: "Sumimasen, kore wa Nihongo de nan to iimasu ka?",
            id: "Permisi, ini dalam bahasa Jepang disebut apa?",
            audio: "すみません、これはにほんごでなんといいますか？"
          },
          {
            speaker: "Senior",
            jp: "それは「ホチキス」といいますよ。",
            romaji: "Sore wa 'hochikisu' to iimasu yo.",
            id: "Itu disebut 'hochikisu' (stapler), lho.",
            audio: "それはほちきすといいますよ。"
          },
          {
            speaker: "Raka",
            jp: "ホチキス、ですね。ありがとうございます！あと、「リモコン」ってなんですか？",
            romaji: "Hochikisu, desu ne. Arigatou gozaimasu! Ato, 'rimokon' tte nan desu ka?",
            id: "Hochikisu, ya. Terima kasih! Lalu, 'rimokon' itu apa, ya?",
            audio: "ほちきす、ですね。ありがとうございます！あと、りもこんってなんですか？"
          },
          {
            speaker: "Senior",
            jp: "リモコンはエアコンのスイッチのことですよ。リモートコントローラーのりゃくです。",
            romaji: "Rimokon wa eakon no suitchi no koto desu yo. Rimooto kontorooraa no ryaku desu.",
            id: "Rimokon itu tombol pengendali AC, lho. Singkatan dari remote controller.",
            audio: "りもこんはえあこんのすいっちのことですよ。りもーとこんとろーらーのりゃくです。"
          },
          {
            speaker: "Raka",
            jp: "ああ、わかりました！もういちどいってもいいですか？リモコン。",
            romaji: "Aa, wakarimashita! Mou ichido itte mo ii desu ka? Rimokon.",
            id: "Oh, saya paham! Boleh saya ulangi sekali lagi? Rimokon.",
            audio: "ああ、わかりました！もういちどいってもいいですか？りもこん。"
          },
          {
            speaker: "Senior",
            jp: "はい、ばっちりです！",
            romaji: "Hai, bacchiri desu!",
            id: "Ya, pas sekali!",
            audio: "はい、ばっちりです！"
          }
        ]
      },
      {
        title: "Dialog 4 · Di Klinik: Tanya Bahasa & Istilah yang Belum Dikenal",
        context: "Raka pergi ke klinik untuk pemeriksaan pertama. Petugas menanyakan bahasa yang bisa dipakai, lalu Raka meminta penjelasan ulang dan menanyakan arti istilah pada formulir.",
        note: "Di klinik atau kantor pemerintahan, petugas sering bertanya にほんご、だいじょうぶですか？ atau えいごはわかりますか？. Jawab jujur dengan すこしわかります, lalu minta ゆっくりおねがいします bila perlu. Untuk istilah yang belum dimengerti, tunjuk kata itu dan tanyakan これはどういういみですか？ atau minta petugas menuliskannya.",
        lines: [
          {
            speaker: "Petugas",
            jp: "こんにちは。にほんご、だいじょうぶですか？",
            romaji: "Konnichiwa. Nihongo, daijoubu desu ka?",
            id: "Halo. Apakah Anda bisa bahasa Jepang?",
            audio: "こんにちは。にほんご、だいじょうぶですか？"
          },
          {
            speaker: "Raka",
            jp: "すみません、すこしだけわかります。ゆっくりおねがいします。",
            romaji: "Sumimasen, sukoshi dake wakarimasu. Yukkuri onegaishimasu.",
            id: "Maaf, saya hanya mengerti sedikit. Tolong bicara pelan-pelan, ya.",
            audio: "すみません、すこしだけわかります。ゆっくりおねがいします。"
          },
          {
            speaker: "Petugas",
            jp: "わかりました。えいごは、わかりますか？",
            romaji: "Wakarimashita. Eigo wa, wakarimasu ka?",
            id: "Baik, saya mengerti. Apakah Anda mengerti bahasa Inggris?",
            audio: "わかりました。えいごは、わかりますか？"
          },
          {
            speaker: "Raka",
            jp: "はい、えいごもすこしわかります。でも、にほんごでおねがいします。",
            romaji: "Hai, eigo mo sukoshi wakarimasu. Demo, Nihongo de onegaishimasu.",
            id: "Ya, bahasa Inggris juga sedikit mengerti. Tapi tolong pakai bahasa Jepang saja.",
            audio: "はい、えいごもすこしわかります。でも、にほんごでおねがいします。"
          },
          {
            speaker: "Petugas",
            jp: "はい。では、このかみに、おなまえとおしごとをかいてください。",
            romaji: "Hai. Dewa, kono kami ni, onamae to oshigoto o kaite kudasai.",
            id: "Baik. Kalau begitu, tolong tulis nama dan pekerjaan Anda di formulir ini.",
            audio: "はい。では、このかみに、おなまえとおしごとをかいてください。"
          },
          {
            speaker: "Raka",
            jp: "すみません、「しごと」と「しょくぎょう」は、おなじいみですか？",
            romaji: "Sumimasen, 'shigoto' to 'shokugyou' wa, onaji imi desu ka?",
            id: "Maaf, apakah 'shigoto' dan 'shokugyou' artinya sama?",
            audio: "すみません、「しごと」と「しょくぎょう」は、おなじいみですか？"
          },
          {
            speaker: "Petugas",
            jp: "だいたいおなじですよ。「しょくぎょう」は、かみのうえのことばです。",
            romaji: "Daitai onaji desu yo. 'Shokugyou' wa, kami no ue no kotoba desu.",
            id: "Kira-kira sama kok. 'Shokugyou' adalah istilah yang ada di formulir.",
            audio: "だいたいおなじですよ。「しょくぎょう」は、かみのうえのことばです。"
          },
          {
            speaker: "Raka",
            jp: "そうですか。しょくぎょう、ですね。すみません、もういちどいってもらえますか？",
            romaji: "Sou desu ka. Shokugyou, desu ne. Sumimasen, mou ichido itte moraemasu ka?",
            id: "Oh begitu. 'Shokugyou', ya. Maaf, boleh diucapkan sekali lagi?",
            audio: "そうですか。しょくぎょう、ですね。すみません、もういちどいってもらえますか？"
          },
          {
            speaker: "Petugas",
            jp: "しょくぎょう。ゆっくりいいましたよ。だいじょうぶですか？",
            romaji: "Shokugyou. Yukkuri iimashita yo. Daijoubu desu ka?",
            id: "'Shokugyou'. Saya sudah mengucapkannya pelan-pelan. Sudah jelas?",
            audio: "しょくぎょう。ゆっくりいいましたよ。だいじょうぶですか？"
          },
          {
            speaker: "Raka",
            jp: "はい、わかりました！ありがとうございます。",
            romaji: "Hai, wakarimashita! Arigatou gozaimasu.",
            id: "Ya, sudah paham! Terima kasih banyak.",
            audio: "はい、わかりました！ありがとうございます。"
          }
        ]
      },
      {
        title: "Dialog 5 · Telepon Kantor yang Suaranya Pelan & Minta Ulang",
        context: "Raka menerima telepon internal (ないせん) dari Bu Tanaka, tetapi suaranya terdengar sangat pelan sehingga Raka meminta pengulangan dan konfirmasi ruang rapat.",
        note: "Saat suara di telepon atau interkom kurang jelas, ungkapkan dengan すみません、ちょっととおいです (maaf, suaranya agak jauh/kecil) atau こえがちいさいです. Untuk memastikan informasi penting seperti jam dan nomor ruangan, biasakan mengulang balik (ふくしょう) lalu meminta pesan singkat lewat チャット agar tidak salah catat. Akhiran 〜でいいですか dipakai untuk meminta persetujuan cara berkomunikasi.",
        lines: [
          {
            speaker: "Raka",
            jp: "もしもし、ラカです。おつかれさまです。",
            romaji: "Moshimoshi, Raka desu. Otsukaresama desu.",
            id: "Halo, ini Raka. Terima kasih atas kerja kerasnya.",
            audio: "もしもし、らかです。おつかれさまです。"
          },
          {
            speaker: "Tanaka",
            jp: "あ、ラカさん。きょうのミーティングは、さんじからかいぎしつAです。",
            romaji: "A, Raka-san. Kyou no miitingu wa, sanji kara kaigishitsu ee desu.",
            id: "Oh, Raka. Rapat hari ini mulai jam tiga di ruang rapat A.",
            audio: "あ、らかさん。きょうのみーてぃんぐは、さんじからかいぎしつえーです。"
          },
          {
            speaker: "Raka",
            jp: "すみません、でんわがちょっととおいです。もういちどおねがいします。",
            romaji: "Sumimasen, denwa ga chotto tooi desu. Mou ichido onegaishimasu.",
            id: "Maaf, suara teleponnya agak pelan. Tolong ulangi sekali lagi.",
            audio: "すみません、でんわがちょっととおいです。もういちどおねがいします。"
          },
          {
            speaker: "Tanaka",
            jp: "あ、ごめんなさい！いま、きこえますか？",
            romaji: "A, gomennasai! Ima, kikoemasu ka?",
            id: "Oh, maaf! Sekarang terdengar?",
            audio: "あ、ごめんなさい！いま、きこえますか？"
          },
          {
            speaker: "Raka",
            jp: "はい、きこえます。でも、もうすこしゆっくりおねがいします。",
            romaji: "Hai, kikoemasu. Demo, mou sukoshi yukkuri onegaishimasu.",
            id: "Ya, terdengar. Tapi tolong sedikit lebih pelan.",
            audio: "はい、きこえます。でも、もうすこしゆっくりおねがいします。"
          },
          {
            speaker: "Tanaka",
            jp: "きょうのミーティングは、さんじから、かいぎしつAです。チャットにもおくりますね。",
            romaji: "Kyou no miitingu wa, sanji kara, kaigishitsu ee desu. Chatto ni mo okurimasu ne.",
            id: "Rapat hari ini mulai jam tiga, di ruang rapat A. Saya kirim lewat chat juga, ya.",
            audio: "きょうのみーてぃんぐは、さんじから、かいぎしつえーです。ちゃっとにもおくりますね。"
          },
          {
            speaker: "Raka",
            jp: "さんじ、かいぎしつAですね。ありがとうございます！たすかります。",
            romaji: "Sanji, kaigishitsu ee desu ne. Arigatou gozaimasu! Tasukarimasu.",
            id: "Jam tiga, ruang rapat A, ya. Terima kasih! Sangat membantu.",
            audio: "さんじ、かいぎしつえーですね。ありがとうございます！たすかります。"
          }
        ]
      },
      {
        title: "Dialog 6 · Menanyakan Cara Baca & Arti Istilah di Buku Panduan Kerja",
        context: "Fajar membaca buku panduan kerja (マニュアル) di ruang istirahat dan meminta Hana menjelaskan cara baca serta arti istilah baru.",
        note: "Untuk menanyakan arti istilah baru dalam buku panduan, pola (kata) はどういういみですか sangat praktis dan sopan. Jika lawan bicara memakai istilah yang masih sulit, minta penjelasan sederhana dengan やさしいにほんごで atau minta dituliskan dalam hiragana memakai ひらがなでかいてください. Di lingkungan kerja, mencatat langsung di buku saku kecil (メモ) dianggap sikap kerja yang positif.",
        lines: [
          {
            speaker: "Fajar",
            jp: "ハナさん、ちょっといいですか。このマニュアルのことば、おしえてください。",
            romaji: "Hana-san, chotto ii desu ka. Kono manyuaru no kotoba, oshiete kudasai.",
            id: "Hana, boleh sebentar? Tolong ajari saya kata di buku panduan ini.",
            audio: "はなさん、ちょっといいですか。このまにゅあるのことば、おしえてください。"
          },
          {
            speaker: "Hana",
            jp: "いいですよ。どこのことばですか？",
            romaji: "Ii desu yo. Doko no kotoba desu ka?",
            id: "Boleh. Kata yang bagian mana?",
            audio: "いいですよ。どこのことばですか？"
          },
          {
            speaker: "Fajar",
            jp: "ここです。これ、なんてよみますか？",
            romaji: "Koko desu. Kore, nante yomimasu ka?",
            id: "Di sini. Ini dibaca apa?",
            audio: "ここです。これ、なんてよみますか？"
          },
          {
            speaker: "Hana",
            jp: "ああ、これは「きゅうけい」ですよ。",
            romaji: "Aa, kore wa 'kyuukei' desu yo.",
            id: "Oh, ini dibaca 'kyuukei'.",
            audio: "ああ、これは「きゅうけい」ですよ。"
          },
          {
            speaker: "Fajar",
            jp: "きゅうけい…それはどういういみですか？",
            romaji: "Kyuukei... sore wa dou iu imi desu ka?",
            id: "Kyuukei... itu artinya apa?",
            audio: "きゅうけい、それはどういういみですか？"
          },
          {
            speaker: "Hana",
            jp: "しごとをちょっとやすむじかんです。ひらがなでメモにかきましょうか？",
            romaji: "Shigoto o chotto yasumu jikan desu. Hiragana de memo ni kakimashou ka?",
            id: "Waktu istirahat sebentar dari kerja. Mau saya tulis di memo pakai hiragana?",
            audio: "しごとをちょっとやすむじかんです。ひらがなでめもにかきましょうか？"
          },
          {
            speaker: "Fajar",
            jp: "はい、おねがいします！わかりやすくおしえてくれて、ありがとうございます。",
            romaji: "Hai, onegaishimasu! Wakariyasuku oshiete kurete, arigatou gozaimasu.",
            id: "Ya, tolong! Terima kasih sudah menjelaskan dengan mudah dipahami.",
            audio: "はい、おねがいします！わかりやすくおしえてくれて、ありがとうございます。"
          }
        ]
      }
    ],
    phrases: [
      { jp: "もういちどおねがいします", romaji: "Mou ichido onegaishimasu", id: "Tolong ulangi sekali lagi", audio: "もういちどおねがいします" },
      { jp: "ゆっくりおねがいします", romaji: "Yukkuri onegaishimasu", id: "Tolong bicara lebih pelan", audio: "ゆっくりおねがいします" },
      { jp: "わかりました", romaji: "Wakarimashita", id: "Saya mengerti / paham", audio: "わかりました" },
      { jp: "わかりません", romaji: "Wakarimasen", id: "Saya tidak mengerti", audio: "わかりません" },
      { jp: "えいごがわかりますか？", romaji: "Eigo ga wakarimasu ka?", id: "Apakah mengerti bahasa Inggris?", audio: "えいごがわかりますか？" },
      { jp: "すこしわかります", romaji: "Sukoshi wakarimasu", id: "Mengerti sedikit", audio: "すこしわかります" },
      { jp: "これはにほんごでなんといいますか？", romaji: "Kore wa Nihongo de nan to iimasu ka?", id: "Ini dalam bahasa Jepang disebut apa?", audio: "これはにほんごでなんといいますか？" },
      { jp: "かいてください", romaji: "Kaite kudasai", id: "Tolong tuliskan", audio: "かいてください" }
    ],
    grammarNotes: [
      {
        title: "Frasa Penyelamat: もういちど / ゆっくり おねがいします",
        formula: "すみません + (もういちど / もうすこし ゆっくり / かいて) + おねがいします・ください",
        explain: "Ketika instruksi kerja atau penjelasan petugas terdengar terlalu cepat, jangan berpura-pura mengerti dengan mengangguk saja. Gabungkan すみません di depan agar permintaan terdengar lembut dan sopan. Gunakan おねがいします untuk meminta ulang atau bicara lebih pelan, dan gunakan かいてください atau みせてください saat kamu butuh bantuan tulisan (misalnya dalam hiragana) atau ditunjukkan barangnya secara langsung.",
        pitfall: "Kebiasaan banyak pelajar Indonesia adalah tersenyum dan menjawab はい saat belum paham, lalu akhirnya salah mengerjakan instruksi. Di tempat kerja Jepang, jauh lebih dihargai bila kamu langsung bertanya もういちどおねがいします daripada menebak lalu salah!",
        table: [
          { col1: "Kebutuhan", col2: "Ungkapan Sopan", col3: "Arti Praktis" },
          { col1: "Minta ulang", col2: "もういちどおねがいします", col3: "Tolong ulangi sekali lagi" },
          { col1: "Minta pelan", col2: "もうすこしゆっくりおねがいします", col3: "Tolong sedikit lebih pelan" },
          { col1: "Minta tuliskan", col2: "ここに かいてください", col3: "Tolong tuliskan di sini" },
          { col1: "Minta tunggu", col2: "ちょっと まってください", col3: "Tunggu sebentar, ya" }
        ],
        examples: [
          { jp: "すみません、もういちどおねがいします。", romaji: "Sumimasen, mou ichido onegaishimasu.", id: "Maaf, boleh diulangi sekali lagi?", audio: "すみません、もういちどおねがいします。" },
          { jp: "もうすこしゆっくりはなしてください。", romaji: "Mou sukoshi yukkuri hanashite kudasai.", id: "Tolong bicara sedikit lebih pelan.", audio: "もうすこしゆっくりはなしてください。" },
          { jp: "ひらがなでかいてください。", romaji: "Hiragana de kaite kudasai.", id: "Tolong tuliskan dengan hiragana.", audio: "ひらがなでかいてください。" },
          { jp: "ちょっとまってください。メモします。", romaji: "Chotto matte kudasai. Memo shimasu.", id: "Tunggu sebentar, ya. Saya catat dulu.", audio: "ちょっとまってください。めもします。" }
        ]
      },
      {
        title: "Menyatakan Paham & Bisa: 〜が わかります / できます",
        formula: "(Bahasa) が わかります / すこし わかります / わかりません (negatif sering pakai は)",
        explain: "Dengan kata kerja わかります (mengerti) dan できます (bisa melakukan/berbahasa), nama bahasa dihubungkan dengan partikel が, bukan を. Tambahkan kata keterangan すこし (sedikit) agar nada bicaramu rendah hati dan akurat, atau よく (dengan baik) sebelum わかりません untuk berkata 'tidak begitu paham' secara lebih halus daripada sekadar わかりません.",
        pitfall: "Pelajar pemula sering memakai partikel を seperti にほんごをわかります karena terbawa terjemahan langsung 'mengerti bahasa Jepang'. Ingat: わかります dan できます selalu pasangan partikel が pada kalimat positif (sedangkan di kalimat negatif sering bergeser menjadi は sebagai penegas kontras).",
        table: [
          { col1: "Tingkat", col2: "Dengan わかります", col3: "Dengan できます" },
          { col1: "Mengerti / Bisa sedikit", col2: "すこしわかります", col3: "すこしできます" },
          { col1: "Tidak begitu paham", col2: "あまり / よくわかりません", col3: "あまりできません" },
          { col1: "Tidak bisa sama sekali", col2: "わかりません", col3: "できません" }
        ],
        examples: [
          { jp: "にほんごがすこしわかります。", romaji: "Nihongo ga sukoshi wakarimasu.", id: "Saya mengerti sedikit bahasa Jepang.", audio: "にほんごがすこしわかります。" },
          { jp: "えいごができますか？", romaji: "Eigo ga dekimasu ka?", id: "Apakah Anda bisa bahasa Inggris?", audio: "えいごができますか？" },
          { jp: "ちゅうごくごはわかりません。", romaji: "Chuugokugo wa wakarimasen.", id: "Kalau bahasa Mandarin, saya tidak mengerti.", audio: "ちゅうごくごはわかりません。" },
          { jp: "すみません、よくわかりません。", romaji: "Sumimasen, yoku wakarimasen.", id: "Maaf, saya kurang paham.", audio: "すみません、よくわかりません。" }
        ]
      },
      {
        title: "Menanyakan Istilah: 〜は にほんごで なんと いいますか？",
        formula: "(これ / それ / Kata Asing) + は + (Bahasa) で + なんと いいますか？",
        explain: "Pola ini adalah kunci belajar mandiri di Jepang. Partikel で setelah nama bahasa menunjukkan 'menggunakan bahasa apa' (seperti にほんごで = dalam bahasa Jepang, えいごで = dalam bahasa Inggris, インドネシアごで = dalam bahasa Indonesia). Frasa なんと berarti 'sebagai apa / bagaimana', lalu いいますか berasal dari kata kerja 'mengatakan'. Saat menunjuk benda di depanmu, pakai これ (dekat kamu) atau それ (dekat lawan bicara).",
        pitfall: "Jangan bingung antara これ (benda ini) dan この (harus diikuti kata benda lain). Jika hanya menunjuk alat sambil bertanya namanya, pakai これは…, bukan このは…! Selain itu, perhatikan partikel sebelum いいますか harus と, bukan を.",
        examples: [
          { jp: "これはにほんごでなんといいますか？", romaji: "Kore wa Nihongo de nan to iimasu ka?", id: "Ini dalam bahasa Jepang disebut apa?", audio: "これはにほんごでなんといいますか？" },
          { jp: "「おでん」はえいごでなんといいますか？", romaji: "'Oden' wa Eigo de nan to iimasu ka?", id: "'Oden' dalam bahasa Inggris disebut apa?", audio: "おでんはえいごでなんといいますか？" },
          { jp: "それはインドネシアごで「くるま」といいます。", romaji: "Sore wa Indoneshia-go de 'kuruma' to iimasu.", id: "Itu dalam bahasa Indonesia disebut 'kuruma' (mobil).", audio: "それはいんどねしあごでくるまといいます。" }
        ]
      }
    ],
    realWorldCards: [
      {
        title: "Kartu Frasa Penyelamat & Singkatan Jepang",
        kind: "Referensi Cepat",
        layout: "list",
        note: "Kata-kata singkatan ini dipakai setiap hari di percakapan maupun tanda petunjuk di Jepang.",
        lines: [
          { tag: "Singkatan", badge: "スマホ", jp: "スマートフォン → スマホ", romaji: "Sumaatofon → Sumaho", id: "Smartphone / ponsel pintar", audio: "すまほ" },
          { tag: "Singkatan", badge: "コンビニ", jp: "コンビニエンスストア → コンビニ", romaji: "Konbiniensu sutoa → Konbini", id: "Minimarket 24 jam", audio: "こんびに" },
          { tag: "Singkatan", badge: "エアコン", jp: "エアーコンディショナー → エアコン", romaji: "Eaa kondishonaa → Eakon", id: "Pendingin ruangan (AC)", audio: "えあこん" },
          { tag: "Singkatan", badge: "リモコン", jp: "リモートコントローラー → リモコン", romaji: "Rimooto kontorooraa → Rimokon", id: "Remot TV / AC", audio: "りもこん" },
          { tag: "Singkatan", badge: "バイト", jp: "アルバイト → バイト", romaji: "Arubaito → Baito", id: "Kerja paruh waktu", audio: "ばいと" },
          { tag: "Dokumen", badge: "WAJIB", jp: "ざいりゅうカード", romaji: "Zairyuu kaado", id: "Kartu Izin Tinggal — wajib selalu dibawa saat keluar rumah", audio: "ざいりゅうかーど" }
        ]
      }
    ],
    lifeTips: [
      {
        title: "Wajib Membawa ざいりゅうカード (Residence Card)",
        body: "Warga asing yang tinggal di Jepang lebih dari 3 bulan memperoleh ざいりゅうカード sebagai identitas resmi. Di dalamnya tercantum nama, tanggal lahir, kebangsaan, alamat, status izin tinggal, serta izin bekerja lengkap dengan foto wajah. Kartu ini wajib selalu dibawa ke mana pun kamu pergi; tidak membawanya saat pemeriksaan bisa menimbulkan masalah hukum serius."
      },
      {
        title: "Kuliner Musim Dingin: おでん (Oden)",
        body: "おでん adalah hidangan rebusan hangat berisi lobak (だいこん), kentang, telur rebus, konnyaku, rumput laut kombu, dan olahan ikan dalam kuah kaldu gurih. Makanan ini sangat populer saat udara dingin—dijual di kedai khusus, gerobak kaki lima, hingga rak penghangat kasir コンビニ! Jika punya pantangan daging babi atau alkohol, cek terlebih dahulu bahan kuah dan isiannya."
      },
      {
        title: "Singkatan Harian (りゃくご) di Jepang",
        body: "Orang Jepang gemar memendekkan kata panjang menjadi 3–4 suku kata. Contoh yang hampir pasti terdengar setiap hari: スマホ (smartphone), コンビニ (minimarket), エアコン (AC), リモコン (remot), ファミレス (restoran keluarga), dan ポテチ (keripik kentang). Singkatan bahkan berlaku untuk istilah kereta seperti かくてい (kereta lokal berhenti di tiap stasiun)."
      },
      {
        title: "Nyamuk Musim Panas (か) & かとりせんこう",
        body: "Di musim panas, nyamuk (か) muncul cukup banyak terutama di sore hari dan taman. Kabar baiknya, nyamuk di Jepang sangat jarang menularkan malaria atau demam berdarah. Untuk mencegah gatal, warga biasa memakai semprotan antinyamuk atau かとりせんこう (obat nyamuk bakar berbentuk spiral hijau khas musim panas Jepang)."
      }
    ],
    quiz: [
      {
        prompt: "Senior menjelaskan aturan kerja terlalu cepat dan kamu belum sempat menangkap semuanya. Kalimat paling sopan untuk memintanya melambat adalah…",
        audio: "もうすこしゆっくりおねがいします",
        options: [
          "もうすこしゆっくりおねがいします。",
          "えいごはわかりません。",
          "これはにほんごでなんですか？",
          "わかりました、さようなら。"
        ],
        optionRomajis: [
          "Mou sukoshi yukkuri onegaishimasu.",
          "Eigo wa wakarimasen.",
          "Kore wa Nihongo de nan desu ka?",
          "Wakarimashita, sayounara."
        ],
        answer: 0,
        explain: "もうすこしゆっくりおねがいします berarti 'tolong sedikit lebih pelan, ya'. Jawaban kedua malah mengatakan tidak paham bahasa Inggris, jawaban ketiga menanyakan nama benda, dan jawaban keempat tidak tepat karena kamu belum paham."
      },
      {
        prompt: "Kamu melihat alat pembersih di gudang dan ingin tahu nama Jepangnya sambil menunjuk alat itu. Kalimat yang tepat adalah…",
        audio: "これはにほんごでなんといいますか",
        options: [
          "これはいくらですか？",
          "これはにほんごでなんといいますか？",
          "にほんごがわかりますか？",
          "ここにかいてください。"
        ],
        optionRomajis: [
          "Kore wa ikura desu ka?",
          "Kore wa Nihongo de nan to iimasu ka?",
          "Nihongo ga wakarimasu ka?",
          "Koko ni kaite kudasai."
        ],
        answer: 1,
        explain: "Pola これはにほんごでなんといいますか？ langsung menanyakan sebutan suatu benda dalam bahasa Jepang. いくらですか dipakai untuk menanyakan harga, bukan nama barang."
      },
      {
        prompt: "Petugas bertanya: えいごがわかりますか？ Kamu paham bahasa Inggris sedikit saja. Jawaban paling tepat adalah…",
        audio: "えいごがわかりますか",
        options: [
          "はい、インドネシアごです。",
          "はい、すこしわかります。",
          "いいえ、どういたしまして。",
          "おさきにしつれいします。"
        ],
        optionRomajis: [
          "Hai, Indoneshia-go desu.",
          "Hai, sukoshi wakarimasu.",
          "Iie, dou itashimashite.",
          "Osaki ni shitsurei shimasu."
        ],
        answer: 1,
        explain: "はい、すこしわかります menjawab secara jujur dan sopan ('ya, saya mengerti sedikit'). Gunakan partikel が jika menyebutkan ulang bahasanya: えいごがすこしわかります。"
      },
      {
        prompt: "Dokumen resmi warga asing yang wajib selalu dibawa ke mana pun saat tinggal di Jepang lebih dari 3 bulan adalah…",
        audio: "ざいりゅうかーど",
        options: [
          "コンビニ",
          "リモコン",
          "ざいりゅうカード",
          "スタンプ"
        ],
        optionRomajis: [
          "Konbini",
          "Rimokon",
          "Zairyuu kaado",
          "Sutanpu"
        ],
        answer: 2,
        explain: "ざいりゅうカード (Residence Card) adalah kartu izin tinggal resmi yang wajib selalu dibawa oleh penduduk asing. コンビニ adalah minimarket, リモコン adalah remot kontrol, dan スタンプ adalah stiker chat/cap."
      },
      {
        prompt: "Rekan kerja berkata: コンビニでスマホのじゅうでんきをかいます。 Arti singkatan コンビニ dan スマホ berturut-turut adalah…",
        audio: "こんびにですまほのじゅうでんきをかいます",
        options: [
          "Supermarket & laptop",
          "Minimarket & smartphone",
          "Restoran keluarga & AC",
          "Stasiun lokal & remot TV"
        ],
        optionRomajis: [
          "Supermarket & laptop",
          "Minimarket & smartphone",
          "Restoran keluarga & AC",
          "Stasiun lokal & remot TV"
        ],
        answer: 1,
        explain: "コンビニ adalah singkatan dari コンビニエンスストア (minimarket), sedangkan スマホ adalah singkatan dari スマートフォン (smartphone). Restoran keluarga adalah ファミレス dan AC adalah エアコン."
      },
      {
        prompt: "Di loket balai kota, penjelasan petugas terlalu rumit dan kamu ingin memintanya mengulangi satu kali lagi. Kalimat yang paling tepat adalah…",
        audio: "すみません、よくわかりません。もういちどおねがいします",
        options: [
          "はい、だいたいわかりました。",
          "インドネシアごでおねがいします。",
          "ゆっくりかえってください。",
          "すみません、もういちどおねがいします。"
        ],
        optionRomajis: [
          "Hai, daitai wakarimashita.",
          "Indoneshia-go de onegaishimasu.",
          "Yukkuri kaette kudasai.",
          "Sumimasen, mou ichido onegaishimasu."
        ],
        answer: 3,
        explain: "もういちどおねがいします berarti 'tolong ulangi sekali lagi'. Jangan menjawab わかりました kalau sebenarnya belum paham, dan ゆっくりかえってください artinya 'tolong pulang pelan-pelan'."
      },
      {
        prompt: "Petugas menyebutkan alamat dan nomor antrean yang cukup panjang. Kamu ingin mencatat sambil memintanya menulis dengan hiragana. Kalimat tepat adalah…",
        audio: "すみません、ここにひらがなでかいてください",
        options: [
          "すみません、ここにひらがなでかいてください。",
          "すみません、ここでたべてください。",
          "すみません、ひらがなはわかりません。",
          "すみません、ひらがなはいくらですか？"
        ],
        optionRomajis: [
          "Sumimasen, koko ni hiragana de kaite kudasai.",
          "Sumimasen, koko de tabete kudasai.",
          "Sumimasen, hiragana wa wakarimasen.",
          "Sumimasen, hiragana wa ikura desu ka?"
        ],
        answer: 0,
        explain: "ここにひらがなでかいてください meminta lawan bicara menuliskan sesuatu dengan huruf hiragana. たべてください berarti silakan makan, dan いくらですか menanyakan harga."
      },
      {
        prompt: "Lengkapi partikel yang tepat pada kalimat: にほんご（　）すこしわかります。でも、ちゅうごくご（　）わかりません。",
        audio: "にほんごがすこしわかります。でも、ちゅうごくごはわかりません",
        options: [
          "を / に",
          "で / を",
          "が / は",
          "の / から"
        ],
        optionRomajis: [
          "o / ni",
          "de / o",
          "ga / wa",
          "no / kara"
        ],
        answer: 2,
        explain: "Kata kerja わかります memakai partikel が untuk kalimat positif (にほんごがすこしわかります). Pada kalimat negatif atau kontras, partikel sering berubah menjadi は (ちゅうごくごはわかりません)."
      },
      {
        prompt: "Senior menyebutkan kata リモコン saat membersihkan ruang rapat dan kamu tidak tahu artinya. Pertanyaan yang paling alami adalah…",
        audio: "りもこんってなんですか",
        options: [
          "リモコンはどこですか？",
          "リモコンはすきですか？",
          "リモコンはいくらですか？",
          "リモコンってなんですか？"
        ],
        optionRomajis: [
          "Rimokon wa doko desu ka?",
          "Rimokon wa suki desu ka?",
          "Rimokon wa ikura desu ka?",
          "Rimokon tte nan desu ka?"
        ],
        answer: 3,
        explain: "Pola 〜ってなんですか？ dipakai untuk menanyakan arti kata/singkatan yang baru saja didengar. どこ menanyakan lokasi, すき menanyakan kesukaan, dan いくら menanyakan harga."
      },
      {
        prompt: "Tetanggamu bertanya: にほんご、できますか？ Kamu belum mahir, tetapi mengerti bila lawan bicara memakai bahasa yang pelan. Jawaban paling jujur adalah…",
        audio: "はい、すこしできます。ゆっくりなら、だいたいわかります",
        options: [
          "いいえ、インドネシアごができません。",
          "はい、すこしできます。ゆっくりなら、だいたいわかります。",
          "はい、おさきにしつれいします。",
          "いいえ、めもします。"
        ],
        optionRomajis: [
          "Iie, Indoneshia-go ga dekimasen.",
          "Hai, sukoshi dekimasu. Yukkuri nara, daitai wakarimasu.",
          "Hai, osaki ni shitsurei shimasu.",
          "Iie, memo shimasu."
        ],
        answer: 1,
        explain: "はい、すこしできます。ゆっくりなら、だいたいわかります membantu lawan bicara tahu bahwa kamu perlu kecepatan pelan dan kalimat sederhana, jauh lebih efektif daripada sekadar menjawab はい."
      },
      {
        prompt: "Dalam percakapan kerja, kamu mendengar kalimat: もうすこしゆっくりおねがいします。メモします。 Arti kata メモします adalah…",
        audio: "めもします",
        options: [
          "Saya catat dulu",
          "Saya sudah selesai makan",
          "Saya mau pulang duluan",
          "Saya tidak bawa payung"
        ],
        optionRomajis: ["", "", "", ""],
        answer: 0,
        explain: "メモします berarti mencatat (dari kata 'memo'). Mengatakan メモします memberi sinyal agar lawan bicara menunggu sebentar sambil bicara lebih pelan."
      },
      {
        prompt: "Kamu menerima telepon internal (ないせん) dan suara lawan bicara sangat pelan. Selain minta diulangi, kalimat konfirmasi yang tepat untuk menanyakan ulang ruang rapat adalah…",
        audio: "すみません、もういちどおねがいします",
        options: [
          "おてんきがいいですね。",
          "リモコンはエアコンのスイッチです。",
          "かいぎしつですね。わかりました。",
          "これはにほんごでなんといいますか？"
        ],
        optionRomajis: [
          "Otenki ga ii desu ne.",
          "Rimokon wa eakon no suitchi desu.",
          "Kaigishitsu desu ne. Wakarimashita.",
          "Kore wa Nihongo de nan to iimasu ka?"
        ],
        answer: 2,
        explain: "Mengulang informasi kunci seperti かいぎしつですね。わかりました (ruang rapat, ya. Saya mengerti) membantu mencegah salah dengar di telepon."
      },
      {
        prompt: "Pasangan kata panjang dan singkatan harian (りゃくご) di Jepang yang BENAR adalah…",
        audio: "りもーとこんとろーらー、りもこん",
        options: [
          "スマートホン → エアコン",
          "コンビニエンスストア → バイト",
          "アルバイト → ファミレス",
          "リモートコントローラー → リモコン"
        ],
        optionRomajis: [
          "Sumaatohon → Eakon",
          "Konbiniensu sutoa → Baito",
          "Arubaito → Famiresu",
          "Rimooto kontorooraa → Rimokon"
        ],
        answer: 3,
        explain: "リモートコントローラー disingkat menjadi リモコン (remot TV/AC). Pasangan lainnya tertukar: スマートフォン → スマホ, コンビニエンスストア → コンビニ, dan アルバイト → バイト."
      },
      {
        prompt: "Lengkapi kalimat untuk menanyakan nama benda dalam bahasa Jepang: これはにほんご（　）なんといいますか？",
        audio: "これはにほんごでなんといいますか",
        options: [
          "で",
          "を",
          "に",
          "へ"
        ],
        optionRomajis: [
          "de",
          "o",
          "ni",
          "e"
        ],
        answer: 0,
        explain: "Bahasa yang dipakai sebagai alat/sarana komunikasi ditandai dengan partikel で: にほんごで (dalam bahasa Jepang), えいごで (dalam bahasa Inggris)."
      },
      {
        prompt: "Dalam percakapan Bab 2, kata ホチキス merujuk pada alat kantor berupa…",
        audio: "ほちきす",
        options: [
          "Mesin fotokopi",
          "Papan tulis putih",
          "Stapler (steples)",
          "Penghapus papan"
        ],
        optionRomajis: ["", "", "", ""],
        answer: 2,
        explain: "ホチキス adalah sebutan umum di Jepang untuk stapler (diambil dari nama merek klasik Hotchkiss)."
      },
      {
        prompt: "Tetangga apartemenmu berkata: となりの203ごうしつのゆみです。 Arti nomor kamar 203ごうしつ adalah…",
        audio: "にまるさんごうしつ",
        options: [
          "Lantai 20 gedung 3",
          "Loker sepatu nomor 23",
          "Pintu darurat nomor 302",
          "Kamar nomor 203"
        ],
        optionRomajis: ["", "", "", ""],
        answer: 3,
        explain: "ごうしつ berarti nomor kamar, dan angka 0 di tengah nomor kamar sering dibaca まる: 203ごうしつ dibaca にまるさんごうしつ."
      },
      {
        prompt: "Kamu ingin mencoba melafalkan ulang kata baru yang baru saja diajarkan senior untuk mengecek apakah pengucapanmu benar. Kalimat sopan yang tepat adalah…",
        audio: "もういちどいってもいいですか",
        options: [
          "わかりません、さようなら。",
          "もういちどいってもいいですか？",
          "ちゅうごくごはできますか？",
          "ごめんなさい、しつれいします。"
        ],
        optionRomajis: [
          "Wakarimasen, sayounara.",
          "Mou ichido itte mo ii desu ka?",
          "Chuugokugo wa dekimasu ka?",
          "Gomennasai, shitsurei shimasu."
        ],
        answer: 1,
        explain: "もういちどいってもいいですか？ artinya 'boleh saya ulangi ucapkan sekali lagi?'. Ini cara aktif dan sopan untuk memastikan pelafalan kata baru."
      },
      {
        prompt: "Di buku panduan kerja (マニュアル), kamu belum tahu arti kata dan cara bacanya. Kalimat pembuka yang paling tepat kepada rekan kerja adalah…",
        audio: "すみません、このことば、よくわかりません",
        options: [
          "すみません、このことば、よくわかりません。",
          "おやすみなさい、またあした。",
          "はい、ばっちりです！",
          "ざいりゅうカードはここにあります。"
        ],
        optionRomajis: [
          "Sumimasen, kono kotoba, yoku wakarimasen.",
          "Oyasuminasai, mata ashita.",
          "Hai, bacchiri desu!",
          "Zairyuu kaado wa koko ni arimasu."
        ],
        answer: 0,
        explain: "このことば、よくわかりません berarti 'saya kurang paham kata ini'. Ungkapan sederhana ini langsung memberi tahu rekan bagian mana yang perlu dijelaskan."
      },
      {
        prompt: "Di minimarket Jepang saat musim dingin, ada makanan rebusan hangat berisi lobak, telur rebus, konnyaku, dan olahan ikan dalam kuah kaldu gurih. Makanan itu disebut…",
        audio: "おでん",
        options: [
          "かとりせんこう",
          "リモコン",
          "おでん",
          "マニュアル"
        ],
        optionRomajis: [
          "Katorisenkou",
          "Rimokon",
          "Oden",
          "Manyuaru"
        ],
        answer: 2,
        explain: "おでん adalah hidangan rebusan hangat musim dingin yang sangat populer di kedai maupun minimarket Jepang. かとりせんこう adalah obat nyamuk bakar musim panas."
      },
      {
        prompt: "Rekanmu menjawab いいえ、えいごはわかりません。から、やさしいにほんごではなしますね。 Arti kalimat tersebut adalah…",
        audio: "やさしいにほんごではなしますね",
        options: [
          "Saya akan bicara dengan sangat cepat",
          "Saya bisa bahasa Inggris dengan lancar",
          "Besok saya tidak masuk kerja",
          "Saya akan bicara pakai bahasa Jepang yang mudah, ya"
        ],
        optionRomajis: ["", "", "", ""],
        answer: 3,
        explain: "やさしいにほんご berarti 'bahasa Jepang yang mudah/sederhana' (kalimat pendek, pelan, dan kosakata dasar) yang sering dipakai warga Jepang saat berkomunikasi dengan pendatang baru."
      }
    ]
  };

  /* =========================================================================
   * BAB 3 — はじめまして (Can-do 08–11)
   * ========================================================================= */
  L[3] = {
    dialogs: [
      {
        title: "Dialog 1 · Perkenalan Hari Pertama di Tempat Kerja",
        context: "Raka memperkenalkan diri di depan tim baru pada hari pertamanya masuk kerja bersama rekan dari beberapa negara.",
        note: "Saat memperkenalkan diri, tidak perlu berulang kali mengatakan わたしは karena semua orang sudah tahu kamu sedang membicarakan diri sendiri. Cukup mulai dengan はじめまして, lalu sebut nama dan negara asal, dan tutup dengan どうぞよろしくおねがいします. Ingat: jangan pernah menambahkan 〜さん pada nama sendiri!",
        lines: [
          {
            speaker: "Raka",
            jp: "はじめまして。ラカです。インドネシアからきました。",
            romaji: "Hajimemashite. Raka desu. Indoneshia kara kimashita.",
            id: "Perkenalkan. Saya Raka. Saya datang dari Indonesia.",
            audio: "はじめまして。らかです。いんどねしあからきました。"
          },
          {
            speaker: "Raka",
            jp: "どうぞよろしくおねがいします。",
            romaji: "Douzo yoroshiku onegaishimasu.",
            id: "Mohon bimbingan dan kerja samanya.",
            audio: "どうぞよろしくおねがいします。"
          },
          {
            speaker: "Kobayashi",
            jp: "こばやしです。こちらこそ、よろしくおねがいします！",
            romaji: "Kobayashi desu. Kochira koso, yoroshiku onegaishimasu!",
            id: "Saya Kobayashi. Saya juga mohon kerja samanya!",
            audio: "こばやしです。こちらこそ、よろしくおねがいします！"
          },
          {
            speaker: "Dina",
            jp: "はじめまして。ディナです。わたしもインドネシアからきました。",
            romaji: "Hajimemashite. Dina desu. Watashi mo Indoneshia kara kimashita.",
            id: "Perkenalkan. Saya Dina. Saya juga datang dari Indonesia.",
            audio: "はじめまして。でぃなです。わたしもいんどねしあからきました。"
          },
          {
            speaker: "Kobayashi",
            jp: "おお、おなじくにですね！みなさん、よろしくおねがいします。",
            romaji: "Oo, onaji kuni desu ne! Mina-san, yoroshiku onegaishimasu.",
            id: "Wah, satu negara, ya! Semuanya, mohon kerja samanya.",
            audio: "おお、おなじくにですね！みなさん、よろしくおねがいします。"
          },
          {
            speaker: "Raka",
            jp: "はい、よろしくおねがいします！",
            romaji: "Hai, yoroshiku onegaishimasu!",
            id: "Ya, mohon kerja samanya!",
            audio: "はい、よろしくおねがいします！"
          }
        ]
      },
      {
        title: "Dialog 2 · Menanyakan Nama, Asal Negara, & Konfirmasi",
        context: "Saat istirahat makan siang di kantin, rekan kerja bertanya lebih akrab mengenai asal kota masing-masing dan mengonfirmasi nama teman baru.",
        note: "Untuk menanyakan hal yang sama kepada orang berikutnya, cukup tambahkan は？ setelah namanya (seperti こばやしさんは？) tanpa mengulang seluruh kalimat. Perhatikan juga penggunaan じゃないです ketika mengoreksi tebakan yang salah secara sopan.",
        lines: [
          {
            speaker: "Kobayashi",
            jp: "ラカさん、ごしゅっしんはどちらですか？",
            romaji: "Raka-san, goshusshin wa dochira desu ka?",
            id: "Raka, asalnya dari mana?",
            audio: "らかさん、ごしゅっしんはどちらですか？"
          },
          {
            speaker: "Raka",
            jp: "ジャカルタです。こばやしさんは？",
            romaji: "Jakaruta desu. Kobayashi-san wa?",
            id: "Dari Jakarta. Kalau Kobayashi?",
            audio: "じゃかるたです。こばやしさんは？"
          },
          {
            speaker: "Kobayashi",
            jp: "わたしはおおさかです。",
            romaji: "Watashi wa Oosaka desu.",
            id: "Saya dari Osaka.",
            audio: "わたしはおおさかです。"
          },
          {
            speaker: "Kobayashi",
            jp: "あのう、アリフさんですか？",
            romaji: "Anou, Arif-san desu ka?",
            id: "Permisi, apakah Anda Arif?",
            audio: "あのう、ありふさんですか？"
          },
          {
            speaker: "Bima",
            jp: "いいえ、アリフじゃないです。わたしはビマです。",
            romaji: "Iie, Arif janai desu. Watashi wa Bima desu.",
            id: "Bukan, saya bukan Arif. Saya Bima.",
            audio: "いいえ、ありふじゃないです。わたしはびまです。"
          },
          {
            speaker: "Raka",
            jp: "あ、ビマさんもジャカルタからですか？",
            romaji: "A, Bima-san mo Jakaruta kara desu ka?",
            id: "Eh, Bima juga dari Jakarta?",
            audio: "あ、びまさんもじゃかるたからですか？"
          },
          {
            speaker: "Bima",
            jp: "いいえ、ジャカルタじゃないです。バンドンからきました。",
            romaji: "Iie, Jakaruta janai desu. Bandon kara kimashita.",
            id: "Bukan, saya bukan dari Jakarta. Saya datang dari Bandung.",
            audio: "いいえ、じゃかるたじゃないです。ばんどんからきました。"
          }
        ]
      },
      {
        title: "Dialog 3 · Mengisi Formulir Pendaftaran & Name Tag",
        context: "Raka mendaftar kelas bahasa Jepang di balai komunitas dan diminta mengisi formulir pendaftaran serta membuat name tag dada (なふだ).",
        note: "Di balai kota, klinik, maupun kelas daerah kini tersedia opsi formulir kertas dan QR online. Kosakata kolomnya tetap sama: しめい (nama lengkap), ふりがな (cara baca kana), せいねんがっぴ (tanggal lahir), dan こくせき (kewarganegaraan).",
        lines: [
          {
            speaker: "Staf",
            jp: "こちらのもうしこみしょに、おなまえとこくせきをかいてください。",
            romaji: "Kochira no moushikomisho ni, onamae to kokuseki o kaite kudasai.",
            id: "Silakan tulis nama dan kewarganegaraan pada formulir pendaftaran ini.",
            audio: "こちらのもうしこみしょに、おなまえとこくせきをかいてください。"
          },
          {
            speaker: "Raka",
            jp: "わかりました。なまえはカタカナでいいですか？",
            romaji: "Wakarimashita. Namae wa katakana de ii desu ka?",
            id: "Baik. Apakah namanya boleh ditulis dengan katakana?",
            audio: "わかりました。なまえはかたかなでいいですか？"
          },
          {
            speaker: "Staf",
            jp: "はい、カタカナでだいじょうぶです。ふりがなもおねがいします。",
            romaji: "Hai, katakana de daijoubu desu. Furigana mo onegaishimasu.",
            id: "Ya, dengan katakana tidak masalah. Tolong isi cara bacanya juga, ya.",
            audio: "はい、かたかなでだいじょうぶです。ふりがなもおねがいします。"
          },
          {
            speaker: "Raka",
            jp: "せいねんがっぴは、せいれきでいいですか？",
            romaji: "Seinengappi wa, seireki de ii desu ka?",
            id: "Tanggal lahirnya boleh ditulis dengan tahun Masehi?",
            audio: "せいねんがっぴは、せいれきでいいですか？"
          },
          {
            speaker: "Staf",
            jp: "はい、せいれきでいいですよ。あと、こちらのなふだにもおなまえをかいてください。",
            romaji: "Hai, seireki de ii desu yo. Ato, kochira no nafuda ni mo onamae o kaite kudasai.",
            id: "Ya, tahun Masehi boleh. Lalu, tolong tulis nama Anda di name tag ini juga.",
            audio: "はい、せいれきでいいですよ。あと、こちらのなふだにもおなまえをかいてください。"
          },
          {
            speaker: "Raka",
            jp: "はい、かきました！どうぞよろしくおねがいします。",
            romaji: "Hai, kakimashita! Douzo yoroshiku onegaishimasu.",
            id: "Sudah saya tulis! Mohon kerja samanya.",
            audio: "はい、かきました！どうぞよろしくおねがいします。"
          }
        ]
      },
      {
        title: "Dialog 4 · Perkenalan di Pesta Pertukaran Budaya",
        context: "Raka dan Bima datang ke acara pertukaran budaya di balai komunitas. Semua peserta memakai name tag bertuliskan nama dan negara asal, lalu mereka berkenalan dengan Miki, peserta asal Jepang.",
        note: "Name tag di Jepang sering mencantumkan nama keluarga di bagian atas dan nama diri di bawahnya. Saat membaca name tag, sebut nama belakang dengan 〜さん terlebih dahulu kecuali diminta sebaliknya. Untuk menyebut asal diri sendiri cukup 〜からきました, sedangkan untuk menanyakan asal orang lain gunakan ごしゅっしんはどちらですか？.",
        lines: [
          {
            speaker: "Raka",
            jp: "はじめまして。わたしはラカです。インドネシアからきました。",
            romaji: "Hajimemashite. Watashi wa Raka desu. Indonesia kara kimashita.",
            id: "Perkenalkan. Saya Raka. Saya datang dari Indonesia.",
            audio: "はじめまして。わたしはラカです。インドネシアからきました。"
          },
          {
            speaker: "Miki",
            jp: "はじめまして。ミキです。このなふだ、みえますか？わたしのなまえです。",
            romaji: "Hajimemashite. Miki desu. Kono nafuda, miemasu ka? Watashi no namae desu.",
            id: "Perkenalkan. Saya Miki. Name tag ini kelihatan? Ini nama saya.",
            audio: "はじめまして。ミキです。このなふだ、みえますか？わたしのなまえです。"
          },
          {
            speaker: "Raka",
            jp: "はい、みえます。「ミキ」さん、ですね。ミキさんは、にほんのどこからきましたか？",
            romaji: "Hai, miemasu. 'Miki'-san, desu ne. Miki-san wa, Nihon no doko kara kimashita ka?",
            id: "Ya, kelihatan. 'Miki', ya. Miki berasal dari mana di Jepang?",
            audio: "はい、みえます。「ミキ」さん、ですね。ミキさんは、にほんのどこからきましたか？"
          },
          {
            speaker: "Miki",
            jp: "わたしはなごやからきました。ラカさんは、インドネシアのどこですか？",
            romaji: "Watashi wa Nagoya kara kimashita. Raka-san wa, Indonesia no doko desu ka?",
            id: "Saya berasal dari Nagoya. Kalau Raka, dari mana di Indonesia?",
            audio: "わたしはなごやからきました。ラカさんは、インドネシアのどこですか？"
          },
          {
            speaker: "Raka",
            jp: "ジャカルタです。あ、こちらはビマさんです。わたしのともだちです。",
            romaji: "Jakarta desu. A, kochira wa Bima-san desu. Watashi no tomodachi desu.",
            id: "Dari Jakarta. Oh, ini Bima. Teman saya.",
            audio: "ジャカルタです。あ、こちらはビマさんです。わたしのともだちです。"
          },
          {
            speaker: "Bima",
            jp: "はじめまして。ビマです。インドネシアからきました。どうぞよろしくおねがいします。",
            romaji: "Hajimemashite. Bima desu. Indonesia kara kimashita. Douzo yoroshiku onegaishimasu.",
            id: "Perkenalkan. Saya Bima. Saya datang dari Indonesia. Mohon kerja samanya.",
            audio: "はじめまして。ビマです。インドネシアからきました。どうぞよろしくおねがいします。"
          },
          {
            speaker: "Miki",
            jp: "ビマさん、よろしくおねがいします！ラカさんとビマさんは、おなじまちですか？",
            romaji: "Bima-san, yoroshiku onegaishimasu! Raka-san to Bima-san wa, onaji machi desu ka?",
            id: "Bima, mohon kerja samanya! Apakah Raka dan Bima dari kota yang sama?",
            audio: "ビマさん、よろしくおねがいします！ラカさんとビマさんは、おなじまちですか？"
          },
          {
            speaker: "Raka",
            jp: "いいえ、ビマさんはジャカルタじゃないです。バンドンからきました。",
            romaji: "Iie, Bima-san wa Jakarta ja nai desu. Bandung kara kimashita.",
            id: "Tidak, Bima bukan dari Jakarta. Dia datang dari Bandung.",
            audio: "いいえ、ビマさんはジャカルタじゃないです。バンドンからきました。"
          },
          {
            speaker: "Miki",
            jp: "そうなんですね！バンドンは、いいまちですか？",
            romaji: "Sou nan desu ne! Bandung wa, ii machi desu ka?",
            id: "Oh begitu, ya! Apakah Bandung kota yang bagus?",
            audio: "そうなんですね！バンドンは、いいまちですか？"
          },
          {
            speaker: "Bima",
            jp: "バンドンは、とてもいいまちです。でも、ちょっとさむいです。",
            romaji: "Bandung wa, totemo ii machi desu. Demo, chotto samui desu.",
            id: "Bandung kota yang sangat bagus. Tapi agak dingin.",
            audio: "バンドンは、とてもいいまちです。でも、ちょっとさむいです。"
          }
        ]
      },
      {
        title: "Dialog 5 · Berkenalan dengan Tetangga Baru di Asrama & Bertukar Nama",
        context: "Nadia baru pindah ke asrama perusahaan dan mengetuk pintu kamar tetangganya, Kenji, untuk memperkenalkan diri sambil membawa camilan kecil.",
        note: "Di Jepang, saat baru pindah ke apartemen atau asrama, menyapa tetangga sebelah sambil membawa oleh-oleh kecil (つまらないものですが atau bentuk santai ちょっとしたおかしです) adalah kebiasaan yang memberi kesan sangat baik. Ungkapan これからよろしくおねがいします menegaskan harapan hubungan bertetangga yang rukun ke depannya.",
        lines: [
          {
            speaker: "Nadia",
            jp: "こんばんは。となりのへやにひっこしました、ナディアです。",
            romaji: "Konbanwa. Tonari no heya ni hikkoshimashita, Nadia desu.",
            id: "Selamat malam. Saya Nadia, yang baru pindah ke kamar sebelah.",
            audio: "こんばんは。となりのへやにひっこしました、なでぃあです。"
          },
          {
            speaker: "Kenji",
            jp: "こんばんは！はじめまして、けんじです。どうぞよろしくおねがいします。",
            romaji: "Konbanwa! Hajimemashite, Kenji desu. Douzo yoroshiku onegaishimasu.",
            id: "Selamat malam! Perkenalkan, saya Kenji. Mohon kerja samanya.",
            audio: "こんばんは！はじめまして、けんじです。どうぞよろしくおねがいします。"
          },
          {
            speaker: "Nadia",
            jp: "これ、ちょっとしたおかしです。よかったら、たべてください。",
            romaji: "Kore, chotto shita okashi desu. Yokattara, tabete kudasai.",
            id: "Ini sedikit camilan. Kalau berkenan, silakan dimakan.",
            audio: "これ、ちょっとしたおかしです。よかったら、たべてください。"
          },
          {
            speaker: "Kenji",
            jp: "わあ、ありがとうございます！ナディアさんは、どちらからきましたか？",
            romaji: "Waa, arigatou gozaimasu! Nadia-san wa, dochira kara kimashita ka?",
            id: "Wah, terima kasih banyak! Nadia berasal dari mana?",
            audio: "わあ、ありがとうございます！なでぃあさんは、どちらからきましたか？"
          },
          {
            speaker: "Nadia",
            jp: "インドネシアからきました。にほんははじめてです。",
            romaji: "Indonesia kara kimashita. Nihon wa hajimete desu.",
            id: "Saya datang dari Indonesia. Ini pertama kalinya saya di Jepang.",
            audio: "いんどねしあからきました。にほんははじめてです。"
          },
          {
            speaker: "Kenji",
            jp: "そうなんですね！わからないことがあったら、いつでもきいてくださいね。これからよろしく！",
            romaji: "Sou nan desu ne! Wakaranai koto ga attara, itsudemo kiite kudasai ne. Kore kara yoroshiku!",
            id: "Oh begitu! Kalau ada yang belum jelas, kapan saja tanya saya, ya. Salam kenal ke depannya!",
            audio: "そうなんですね！わからないことがあったら、いつでもきいてくださいね。これからよろしく！"
          }
        ]
      },
      {
        title: "Dialog 6 · Membantu Mengisi Formulir di Konter Kelurahan",
        context: "Bima datang ke konter kelurahan (くやくしょ) untuk mengurus formulir alamat. Petugas Sato membantunya mengecek ejaan nama katakana dan kolom yang harus diisi.",
        note: "Saat mengurus administrasi di くやくしょ (kantor kelurahan), petugas sering meminta kita menulis nama dalam katakana di kolom ふりがな atau なまえ. Gunakan ここになまえをかきますか untuk memastikan kolom yang tepat, dan pastikan bunyi nama panjang/pendek (seperti ビマ, bukan ビーマ) sudah sesuai dengan paspor atau kartu izin tinggal (ざいりゅうカード).",
        lines: [
          {
            speaker: "Sato",
            jp: "つぎのかた、どうぞ。おなまえをかくかみは、こちらです。",
            romaji: "Tsugi no kata, douzo. Onamae o kaku kami wa, kochira desu.",
            id: "Nomor berikutnya, silakan. Formulir untuk menulis nama ada di sini.",
            audio: "つぎのかた、どうぞ。おなまえをかくかみは、こちらです。"
          },
          {
            speaker: "Bima",
            jp: "すみません。ここにおなまえをかきますか？",
            romaji: "Sumimasen. Koko ni onamae o kakimasu ka?",
            id: "Permisi. Apakah nama ditulis di kolom ini?",
            audio: "すみません。ここにおなまえをかきますか？"
          },
          {
            speaker: "Sato",
            jp: "はい、そうです。うえのわくに、カタカナでかいてください。",
            romaji: "Hai, sou desu. Ue no waku ni, katakana de kaite kudasai.",
            id: "Ya, betul. Di kotak bagian atas, tolong tulis dengan katakana.",
            audio: "はい、そうです。うえのわくに、かたかなでかいてください。"
          },
          {
            speaker: "Bima",
            jp: "わかりました。「ビマ・プラタマ」ですね。じゅうしょもここですか？",
            romaji: "Wakarimashita. 'Bima Puratama' desu ne. Juusho mo koko desu ka?",
            id: "Mengerti. 'Bima Pratama', ya. Alamatnya juga di sini?",
            audio: "わかりました。「びま・ぷらたま」ですね。じゅうしょもここですか？"
          },
          {
            speaker: "Sato",
            jp: "はい、じゅうしょとでんわばんごうも、したのわくにおねがいします。",
            romaji: "Hai, juusho to denwa bangou mo, shita no waku ni onegaishimasu.",
            id: "Ya, alamat dan nomor telepon juga tolong isi di kotak bawah.",
            audio: "はい、じゅうしょとでんわばんごうも、したのわくにおねがいします。"
          },
          {
            speaker: "Bima",
            jp: "はい、かけました。これでだいじょうぶですか？",
            romaji: "Hai, kakemashita. Kore de daijoubu desu ka?",
            id: "Sudah selesai saya tulis. Apakah ini sudah benar?",
            audio: "はい、かけました。これでだいじょうぶですか？"
          },
          {
            speaker: "Sato",
            jp: "はい、ばっちりです！おくにはインドネシアですね。ありがとうございます。",
            romaji: "Hai, bacchiri desu! Okuni wa Indonesia desu ne. Arigatou gozaimasu.",
            id: "Ya, sudah tepat sekali! Negara asalnya Indonesia, ya. Terima kasih.",
            audio: "はい、ばっちりです！おくにはいんどねしあですね。ありがとうございます。"
          }
        ]
      }
    ],
    phrases: [
      { jp: "はじめまして", romaji: "Hajimemashite", id: "Perkenalkan / senang bertemu pertama kali", audio: "はじめまして" },
      { jp: "〜ともうします", romaji: "~ to moushimasu", id: "Nama saya ~ (sangat sopan/formal)", audio: "ともうします" },
      { jp: "インドネシアからきました", romaji: "Indoneshia kara kimashita", id: "Saya datang dari Indonesia", audio: "いんどねしあからきました" },
      { jp: "どうぞよろしくおねがいします", romaji: "Douzo yoroshiku onegaishimasu", id: "Mohon kerja sama / bimbingannya", audio: "どうぞよろしくおねがいします" },
      { jp: "こちらこそよろしくおねがいします", romaji: "Kochira koso yoroshiku onegaishimasu", id: "Saya juga mohon kerja samanya", audio: "こちらこそよろしくおねがいします" },
      { jp: "しゅっしんはどちらですか？", romaji: "Shusshin wa dochira desu ka?", id: "Asalnya dari mana?", audio: "しゅっしんはどちらですか？" },
      { jp: "おなまえはなんですか？", romaji: "Onamae wa nan desu ka?", id: "Siapa namanya?", audio: "おなまえはなんですか？" },
      { jp: "もういちどおなまえをおねがいします", romaji: "Mou ichido onamae o onegaishimasu", id: "Boleh ulangi namanya sekali lagi?", audio: "もういちどおなまえをおねがいします" }
    ],
    grammarNotes: [
      {
        title: "➊ Nです dan N1は N2です",
        formula: "(Kata Benda) です ／ (Topik) は (Keterangan) です",
        explain: "です diletakkan di belakang kata benda untuk membentuk kalimat sopan. Pola N1は N2です berarti 'N1 adalah N2'. Partikel は ditulis menggunakan huruf は tetapi selalu dibaca 'wa' ketika berfungsi sebagai penanda topik. Dalam percakapan alami, hal yang sudah jelas dari konteks tidak perlu diulang: saat memperkenalkan diri, langsung mengatakan ラカです jauh lebih natural daripada わたしはラカです.",
        pitfall: "Pemula sering mengulang わたしは di setiap kalimat perkenalan karena terbawa bahasa Indonesia ('Saya Raka. Saya dari Indonesia. Saya…'). Selain terdengar kaku, perhatikan juga agar tidak mengucapkan partikel は sebagai 'ha'—selalu baca 'wa'!",
        examples: [
          { jp: "はじめまして。たなかです。", romaji: "Hajimemashite. Tanaka desu.", id: "Perkenalkan. Saya Tanaka.", audio: "はじめまして。たなかです。" },
          { jp: "わたしはラカです。", romaji: "Watashi wa Raka desu.", id: "Saya adalah Raka.", audio: "わたしはらかです。" },
          { jp: "しゅっしんはジャカルタです。", romaji: "Shusshin wa Jakaruta desu.", id: "Asal saya adalah Jakarta.", audio: "しゅっしんはじゃかるたです。" }
        ]
      },
      {
        title: "➋ (Tempat) から きました",
        formula: "(Negara / Kota) + から + きました",
        explain: "Pola ini dipakai untuk menyebutkan dari mana kita berasal saat berkenalan. Partikel から artinya 'dari', sedangkan きました adalah bentuk lampau dari kata kerja datang (くる). Di tahap awal, hafalkan seluruh ungkapan 〜からきました sebagai satu paket frasa praktis. Untuk menyebutkan daerah asal dengan lebih ringkas, kamu juga bisa memakai (Kota) しゅっしんです.",
        pitfall: "Jangan terbalik menaruh から di depan nama negara. Dalam bahasa Jepang, partikel selalu menempel di BELAKANG kata benda: インドネシアからきました (benar), bukan からインドネシアきました (salah).",
        examples: [
          { jp: "インドネシアからきました。", romaji: "Indoneshia kara kimashita.", id: "Saya datang dari Indonesia.", audio: "いんどねしあからきました。" },
          { jp: "すらばやからきました。", romaji: "Surabaya kara kimashita.", id: "Saya datang dari Surabaya.", audio: "すらばやからきました。" },
          { jp: "バンドンしゅっしんです。", romaji: "Bandon shusshin desu.", id: "Saya asal Bandung.", audio: "ばんどんしゅっしんです。" }
        ]
      },
      {
        title: "➌ Nは？ (Menanyakan Topik Secara Singkat)",
        formula: "(Topik / Nama Orang) + は？ (dengan intonasi naik)",
        explain: "Partikel penanda topik は juga dapat langsung dipakai untuk bertanya jika intonasi akhir kalimat dinaikkan. Pola ini sangat hemat kata saat kita menanyakan informasi dasar seperti おなまえは？ (namanya?) atau ごしゅっしんは？ (asalnya?), maupun saat menanyakan hal yang sama kepada orang kedua atau ketiga: ゆみさんは？ (kalau Yumi?). Awalan お atau ご di depan kata benda membuat pertanyaan terasa jauh lebih sopan.",
        pitfall: "Jangan menambahkan awalan お atau ご ke kata benda milik diri sendiri! Jadi tanyakanlah おなまえは？ atau ごしゅっしんは？ kepada orang lain, tetapi jawab tanpa お/ご: なまえはラカです atau しゅっしんはジャカルタです.",
        examples: [
          { jp: "おなまえは？ — ディナです。", romaji: "Onamae wa? — Dina desu.", id: "Siapa namanya? — Dina.", audio: "おなまえは？でぃなです。" },
          { jp: "ごしゅっしんは？ — ベトナムです。", romaji: "Goshusshin wa? — Betonamu desu.", id: "Asalnya dari mana? — Vietnam.", audio: "ごしゅっしんは？べとなむです。" },
          { jp: "ラカさんはジャカルタです。アリフさんは？", romaji: "Raka-san wa Jakaruta desu. Arif-san wa?", id: "Raka dari Jakarta. Kalau Arif?", audio: "らかさんはじゃかるたです。ありふさんは？" }
        ]
      },
      {
        title: "➍ Sか？ (Kalimat Tanya & Menghindari Kata あなた)",
        formula: "(Kalimat sopan) + か？ (intonasi akhir naik)",
        explain: "Untuk mengubah kalimat pernyataan sopan menjadi pertanyaan, cukup tambahkan か di akhir kalimat dan naikkan intonasinya. Hal penting lain dalam etika bahasa Jepang: kata ganti あなた (Anda/kamu) hampir tidak pernah dipakai dalam percakapan langsung! Jika tahu nama lawan bicara, panggil dengan (Nama) さん; jika berbicara kepada banyak orang, pakai みなさん; dan jika sudah jelas siapa yang diajak bicara, hilangkan subjeknya sama sekali.",
        pitfall: "Dua kesalahan paling klasik pemula Indonesia: (1) terlalu sering menyebut あなた ketika mengajak bicara rekan kerja—ini bisa terasa dingin atau menantang; (2) menambahkan 〜さん pada nama diri sendiri seperti ラカさんです. Ingat: 〜さん HANYA untuk orang lain!",
        examples: [
          { jp: "みなさんは、ともだちですか？", romaji: "Mina-san wa, tomodachi desu ka?", id: "Apakah kalian semua berteman?", audio: "みなさんは、ともだちですか？" },
          { jp: "ディナさんは、インドネシアからですか？", romaji: "Dina-san wa, Indoneshia kara desu ka?", id: "Apakah Dina datang dari Indonesia?", audio: "でぃなさんは、いんどねしあからですか？" },
          { jp: "あのう、パクさんですか？ — はい、そうです。", romaji: "Anou, Paku-san desu ka? — Hai, sou desu.", id: "Permisi, apakah Anda Park? — Ya, betul.", audio: "あのう、ぱくさんですか？はい、そうです。" }
        ]
      },
      {
        title: "➎ Nも (Partikel 'Juga / Sama Dengan')",
        formula: "(Kata Benda) + も + (Predikat yang sama) ／ わたしもです",
        explain: "Partikel も menggantikan は (atau が) untuk menyatakan bahwa sesuatu atau seseorang memiliki kesamaan dengan yang baru saja disebutkan. Jika dua rekan kerja berturut-turut sama-sama dari Indonesia, orang kedua cukup berkata わたしもインドネシアです, atau lebih singkat lagi わたしもです (saya juga!).",
        pitfall: "Jangan pernah menumpuk は dan も bersama-sama seperti わたしはも…! Partikel も langsung menggantikan は.",
        examples: [
          { jp: "アリフさんも、インドネシアからですか？", romaji: "Arif-san mo, Indoneshia kara desu ka?", id: "Apakah Arif juga dari Indonesia?", audio: "ありふさんも、いんどねしあからですか？" },
          { jp: "はい、わたしもインドネシアです。", romaji: "Hai, watashi mo Indoneshia desu.", id: "Ya, saya juga dari Indonesia.", audio: "はい、わたしもいんどねしあです。" },
          { jp: "コーヒーですか？わたしもです！", romaji: "Koohii desu ka? Watashi mo desu!", id: "Kopi, ya? Saya juga!", audio: "こーひーですか？わたしもです！" }
        ]
      },
      {
        title: "➏ Nじゃないです (Kalimat Negatif Kata Benda)",
        formula: "Lisan: N じゃないです ／ Lebih sopan: N じゃありません ／ Tulisan formal: N ではありません",
        explain: "Untuk menyangkal kalimat kata benda (Nです), ubah です menjadi じゃないです. Bentuk じゃないです paling sering terdengar dalam percakapan sehari-hari yang ramah namun tetap sopan. Di situasi lebih formal kamu akan mendengar じゃありません, sedangkan di dokumen atau tulisan resmi dipakai bentuk ではありません (じゃ adalah bentuk lisan dari では).",
        pitfall: "Jangan lupa mengubah です saat menjawab いいえ! Jika seseorang salah menebak asalnya, jawablah いいえ、フィリピンじゃないです (bukan hanya フィリピンです) lalu lanjutkan koreksinya agar jelas.",
        table: [
          { col1: "Bentuk", col2: "Pola", col3: "Konteks Pakai" },
          { col1: "Positif", col2: "インドネシアです", col3: "Umum & sopan" },
          { col1: "Tanya", col2: "インドネシアですか？", col3: "Umum & sopan" },
          { col1: "Negatif lisan", col2: "インドネシアじゃないです", col3: "Percakapan sehari-hari" },
          { col1: "Negatif formal", col2: "インドネシアじゃありません / ではありません", col3: "Kerja formal / tulisan" }
        ],
        examples: [
          { jp: "いいえ、フィリピンじゃないです。インドネシアからきました。", romaji: "Iie, Firipin janai desu. Indoneshia kara kimashita.", id: "Bukan, bukan dari Filipina. Saya datang dari Indonesia.", audio: "いいえ、ふぃりぴんじゃないです。いんどねしあからきました。" },
          { jp: "わたしはさとうじゃないです。たなかです。", romaji: "Watashi wa Satou janai desu. Tanaka desu.", id: "Saya bukan Sato. Saya Tanaka.", audio: "わたしはさとうじゃないです。たなかです。" },
          { jp: "ここはえきじゃありません。", romaji: "Koko wa eki ja arimasen.", id: "Di sini bukan stasiun.", audio: "ここはえきじゃありません。" }
        ]
      }
    ],
    realWorldCards: [
      {
        title: "Name Tag Karyawan / Peserta (なふだ)",
        kind: "Kartu Nama Dada",
        layout: "nametag",
        note: "Nama asing biasanya ditulis dalam Katakana agar rekan kerja dan pelanggan mudah memanggil dengan benar.",
        lines: [
          { tag: "ぶしょ · Divisi", badge: "スタッフ", jp: "しょくひんサービスぶ", romaji: "Shokuhin saabisu-bu", id: "Divisi Layanan Makanan", audio: "しょくひんさーびすぶ" },
          { tag: "なまえ · Nama", jp: "ラカ・プラタマ", romaji: "Raka Puratama", id: "Nama panggilan yang mudah dibaca staf", audio: "らか、ぷらたま" },
          { tag: "しゅっしん · Asal", jp: "インドネシア（ジャカルタ）", romaji: "Indoneshia (Jakaruta)", id: "Indonesia (Jakarta)", audio: "いんどねしあ、じゃかるた" }
        ]
      },
      {
        title: "Formulir Data Diri (もうしこみしょ)",
        kind: "Formulir / QR Online",
        layout: "form",
        note: "Banyak balai kota, klinik, dan gym modern kini memakai formulir online lewat QR, namun istilah kolomnya tetap sama persis dengan versi kertas.",
        lines: [
          { tag: "Kolom 1", badge: "Wajib", jp: "しめい（ふりがな）", romaji: "Shimei (furigana)", id: "Nama lengkap beserta cara baca hiragana/katakana", audio: "しめい、ふりがな" },
          { tag: "Kolom 2", badge: "Wajib", jp: "せいねんがっぴ", romaji: "Seinengappi", id: "Tanggal lahir (contoh: 2001ねん5がつ12にち)", audio: "せいねんがっぴ" },
          { tag: "Kolom 3", badge: "Wajib", jp: "じゅうしょ・〒", romaji: "Juusho", id: "Alamat lengkap diawali kode pos 7 digit", audio: "じゅうしょ" },
          { tag: "Kolom 4", badge: "Wajib", jp: "でんわばんごう・メール", romaji: "Denwa bangou / meeru", id: "Nomor HP Jepang dan alamat email aktif", audio: "でんわばんごう、めーる" }
        ]
      }
    ],
    lifeTips: [
      {
        title: "Sistem 4 Aksara Jepang",
        body: "Bahasa Jepang unik karena memadukan 4 jenis tulisan sekaligus: ひらがな (berbentuk luwes, untuk kata asli & tata bahasa), カタカナ (berbentuk tegas, untuk kata serapan asing seperti メール & nama luar negeri), かんじ (berasal dari Tiongkok, membawa inti makna dengan beberapa cara baca), serta ローマじ (alfabet Latin, misalnya di papan stasiun)."
      },
      {
        title: "Cara Memanggil Nama: 〜さん, 〜くん, 〜ちゃん, 〜さま",
        body: "Akhiran 〜さん paling serbaguna dan sopan untuk pria maupun wanita tanpa memandang usia. Untuk nama orang Jepang di tempat kerja biasanya dipakai nama keluarga (contoh: たなかさん), sedangkan untuk orang asing dipakai nama panggilan yang diinginkan. Akhiran 〜くん biasanya untuk laki-laki sebaya/lebih muda, 〜ちゃん untuk anak-anak atau sahabat akrab, dan 〜さま sangat hormat (misalnya staf kepada pelanggan)."
      },
      {
        title: "Era Tahun Jepang (げんごう): れいわ / へいせい / しょうわ",
        body: "Dokumen resmi seperti formulir bank dan balai kota sering memakai kalender era Jepang selain Masehi. Tahun pertama sebuah era disebut がんねん. Tiga era yang paling sering muncul: しょうわ (1926–1989), へいせい (1989–2019), dan れいわ (2019–sekarang). Rumus cepat れいわ adalah tahun Masehi dikurangi 2018, jadi tahun 2026 = れいわ8ねん!"
      }
    ],
    quiz: [
      {
        prompt: "Pada formulir pendaftaran (もうしこみしょ), kolom yang meminta kamu mengisi tanggal lahir adalah…",
        audio: "せいねんがっぴ",
        options: [
          "じゅうしょ",
          "でんわばんごう",
          "せいねんがっぴ",
          "しゅっしん"
        ],
        optionRomajis: [
          "Juusho",
          "Denwa bangou",
          "Seinengappi",
          "Shusshin"
        ],
        answer: 2,
        explain: "せいねんがっぴ berarti tanggal lahir (ねん = tahun, がつ = bulan, にち = hari). じゅうしょ adalah alamat, でんわばんごう adalah nomor telepon, dan しゅっしん adalah daerah asal."
      },
      {
        prompt: "Kalimat perkenalan diri yang PALING BENAR secara etika Jepang adalah…",
        audio: "はじめまして。らかです。",
        options: [
          "はじめまして。ラカさんです。",
          "はじめまして。ラカです。よろしくおねがいします。",
          "さようなら。ラカともうします。",
          "あなたはインドネシアからですか？"
        ],
        optionRomajis: [
          "Hajimemashite. Raka-san desu.",
          "Hajimemashite. Raka desu. Yoroshiku onegaishimasu.",
          "Sayounara. Raka to moushimasu.",
          "Anata wa Indoneshia kara desu ka?"
        ],
        answer: 1,
        explain: "Jangan menambahkan 〜さん pada nama sendiri (pilihan pertama salah), jangan membuka perkenalan dengan さようなら (pilihan ketiga salah), dan hindari memanggil lawan bicara dengan あなた (pilihan keempat kurang alami)."
      },
      {
        prompt: "Seseorang bertanya: あのう、パクさんですか？ Padahal namamu Raka. Jawaban yang sopan dan tepat adalah…",
        audio: "いいえ、ぱくじゃないです。らかです。",
        options: [
          "いいえ、パクじゃないです。ラカです。",
          "はい、わたしもパクです。",
          "いいえ、パクはもです。",
          "はい、ラカじゃないです。"
        ],
        optionRomajis: [
          "Iie, Paku janai desu. Raka desu.",
          "Hai, watashi mo Paku desu.",
          "Iie, Paku wa mo desu.",
          "Hai, Raka janai desu."
        ],
        answer: 0,
        explain: "Pola penyangkalan kata benda adalah Nじゃないです (bentuk lebih formal: じゃありません / ではありません). Jadi jawablah いいえ、パクじゃないです。ラカです。."
      },
      {
        prompt: "Jika tahun 2019 adalah れいわがんねん (tahun pertama Reiwa), maka tahun 2026 dalam kalender era Jepang adalah…",
        audio: "れいわはちねん",
        options: [
          "れいわ6ねん",
          "れいわ7ねん",
          "れいわ8ねん",
          "へいせい8ねん"
        ],
        optionRomajis: [
          "Reiwa 6-nen",
          "Reiwa 7-nen",
          "Reiwa 8-nen",
          "Heisei 8-nen"
        ],
        answer: 2,
        explain: "Rumus cepat れいわ adalah tahun Masehi dikurangi 2018. Maka 2026 − 2018 = れいわ8ねん. へいせい sudah berakhir pada awal 2019 (へいせい31ねん)."
      },
      {
        prompt: "Teman pertama berkata: わたしはインドネシアからきました。 Kamu juga berasal dari Indonesia. Jawaban singkat yang paling alami adalah…",
        audio: "わたしもいんどねしあです",
        options: [
          "わたしはもインドネシアです。",
          "わたしもインドネシアです。",
          "インドネシアじゃないです。",
          "おなまえは？"
        ],
        optionRomajis: [
          "Watashi wa mo Indoneshia desu.",
          "Watashi mo Indoneshia desu.",
          "Indoneshia janai desu.",
          "Onamae wa?"
        ],
        answer: 1,
        explain: "Partikel も langsung menggantikan は untuk makna 'juga / sama'. Jangan pernah menggabungkan は dan も menjadi わたしはも."
      },
      {
        prompt: "Kamu baru pertama kali bertemu rekan satu tim di tempat kerja. Kalimat pembuka perkenalan yang paling tepat dan formal adalah…",
        audio: "はじめまして。らかともうします",
        options: [
          "おさきにしつれいします。",
          "ごめんなさい。ラカさんです。",
          "じゃあ、またあした。",
          "はじめまして。ラカともうします。"
        ],
        optionRomajis: [
          "Osaki ni shitsurei shimasu.",
          "Gomennasai. Raka-san desu.",
          "Jaa, mata ashita.",
          "Hajimemashite. Raka to moushimasu."
        ],
        answer: 3,
        explain: "はじめまして adalah sapaan wajib saat pertemuan pertama, diikuti nama sendiri + です atau bentuk lebih sopan 〜ともうします. Jangan menambahkan 〜さん pada nama sendiri."
      },
      {
        prompt: "Seseorang berkata kepadamu: どうぞよろしくおねがいします。 Balasan yang paling alami untuk menyambut perkenalan tersebut adalah…",
        audio: "こちらこそよろしくおねがいします",
        options: [
          "こちらこそよろしくおねがいします。",
          "いいえ、インドネシアじゃないです。",
          "おなまえはなんですか？",
          "おやすみなさい。"
        ],
        optionRomajis: [
          "Kochira koso yoroshiku onegaishimasu.",
          "Iie, Indoneshia janai desu.",
          "Onamae wa nan desu ka?",
          "Oyasuminasai."
        ],
        answer: 0,
        explain: "こちらこそよろしくおねがいします berarti 'saya juga mohon kerja samanya'. Kata こちらこそ menekankan rasa timbal balik yang sopan."
      },
      {
        prompt: "Rekan baru bertanya: しゅっしんはどちらですか？ Apa maksud pertanyaan tersebut?",
        audio: "しゅっしんはどちらですか",
        options: [
          "Nomor teleponnya berapa?",
          "Apakah kamu suka makanan pedas?",
          "Asalnya dari negara atau kota mana?",
          "Di mana lokasi ruang istirahat?"
        ],
        optionRomajis: ["", "", "", ""],
        answer: 2,
        explain: "しゅっしんはどちらですか？ menanyakan asal negara atau kota kelahiran secara sopan. Kamu bisa menjawab dengan pola (negara/kota) + からきました."
      },
      {
        prompt: "Lengkapi kalimat asal negara berikut dengan partikel yang benar: ベトナム（　）きました。",
        audio: "べとなむからきました",
        options: [
          "に",
          "から",
          "も",
          "を"
        ],
        optionRomajis: [
          "ni",
          "kara",
          "mo",
          "o"
        ],
        answer: 1,
        explain: "Partikel から berarti 'dari'. Untuk menyatakan negara/kota asal gunakan pola (Tempat) + からきました."
      },
      {
        prompt: "Di formulir pendaftaran (もうしこみしょ) tertulis kolom しめい（ふりがな）. Apa yang harus kamu isi pada kolom tersebut?",
        audio: "しめい、ふりがな",
        options: [
          "Nomor HP Jepang aktif",
          "Alamat tempat tinggal dan kode pos",
          "Nama divisi tempat bekerja",
          "Nama lengkap beserta cara bacanya dalam kana"
        ],
        optionRomajis: ["", "", "", ""],
        answer: 3,
        explain: "しめい adalah nama lengkap, dan ふりがな meminta panduan cara baca nama tersebut (biasanya ditulis katakana/hiragana di atas nama agar staf mudah memanggil)."
      },
      {
        prompt: "Di Jepang, nama orang asing seperti Raka Pratama pada name tag karyawan (なふだ) biasanya ditulis menggunakan aksara…",
        audio: "かたかな",
        options: [
          "カタカナ",
          "ひらがな saja tanpa jeda",
          "Angka Romawi saja",
          "Huruf era tahun げんごう"
        ],
        optionRomajis: ["", "", "", ""],
        answer: 0,
        explain: "Kata serapan asing dan nama luar negeri lazim ditulis dengan カタカナ agar rekan kerja maupun pelanggan Jepang mudah membaca dan melafalkannya dengan benar."
      },
      {
        prompt: "Pilih kalimat tanya yang PALING alami dan sopan untuk menanyakan 'Apakah Bapak/Ibu Tanaka juga dari Jepang?' tanpa memakai kata あなた.",
        audio: "たなかさんもにほんからですか",
        options: [
          "あなたはにほんからですか？",
          "たなかはもにほんですか？",
          "たなかさんもにほんからですか？",
          "わたしはたなかさんですか？"
        ],
        optionRomajis: [
          "Anata wa Nihon kara desu ka?",
          "Tanaka wa mo Nihon desu ka?",
          "Tanaka-san mo Nihon kara desu ka?",
          "Watashi wa Tanaka-san desu ka?"
        ],
        answer: 2,
        explain: "Dalam bahasa Jepang, panggil lawan bicara dengan nama + 〜さん, dan gunakan partikel も langsung menggantikan は untuk makna 'juga'. Hindari memakai あなた jika namanya sudah diketahui."
      },
      {
        prompt: "Manakah bentuk penyangkalan kata benda yang PALING sopan atau formal untuk dokumen tertulis?",
        audio: "がくせいではありません",
        options: [
          "がくせいじゃない",
          "がくせいもです",
          "がくせいからきました",
          "がくせいではありません"
        ],
        optionRomajis: [
          "Gakusei janai",
          "Gakusei mo desu",
          "Gakusei kara kimashita",
          "Gakusei dewa arimasen"
        ],
        answer: 3,
        explain: "Urutan tingkat kesopanan negatif kata benda: Nじゃないです (lisan santun) < Nじゃありません (lebih sopan) < Nではありません (formal/tulisan resmi)."
      },
      {
        prompt: "Kamu memperkenalkan diri: インドネシアからきました。 Lalu ingin bertanya balik secara singkat kepada lawan bicara. Ungkapan paling alami adalah…",
        audio: "たなかさんは",
        options: [
          "おかげさまで。",
          "たなかさんは？",
          "さようなら？",
          "おねがいします？"
        ],
        optionRomajis: [
          "Okagesama de.",
          "Tanaka-san wa?",
          "Sayounara?",
          "Onegaishimasu?"
        ],
        answer: 1,
        explain: "Pola Nは？ dengan intonasi naik adalah cara singkat dan sangat alami untuk bertanya balik 'kalau (nama)…?' tanpa harus mengulang seluruh pertanyaan panjang."
      },
      {
        prompt: "Pada formulir balai kelurahan (くやくしょ), kolom こくせき meminta kamu mengisi informasi tentang…",
        audio: "こくせき",
        options: [
          "Kewarganegaraan",
          "Tanggal mulai bekerja",
          "Nama atasan langsung",
          "Nomor ruang rapat"
        ],
        optionRomajis: ["", "", "", ""],
        answer: 0,
        explain: "こくせき berarti kewarganegaraan (misalnya インドネシア). Untuk alamat pakai じゅうしょ, dan untuk nomor telepon pakai でんわばんごう."
      },
      {
        prompt: "Akhiran nama yang paling serbaguna dan aman dipakai untuk rekan kerja pria maupun wanita tanpa memandang usia adalah…",
        audio: "さん",
        options: [
          "〜ちゃん",
          "〜くん",
          "〜さん",
          "〜ねん"
        ],
        optionRomajis: [
          "-chan",
          "-kun",
          "-san",
          "-nen"
        ],
        answer: 2,
        explain: "〜さん adalah akhiran sopan paling aman untuk pria dan wanita dewasa. 〜ちゃん dan 〜くん lebih akrab (biasanya untuk anak atau bawahan/teman sebaya), sedangkan 〜ねん berarti tahun."
      },
      {
        prompt: "Di konter kelurahan, kamu belum menangkap nama petugas yang baru saja disebutkan. Kalimat sopan untuk meminta pengulangan nama adalah…",
        audio: "もういちどおなまえをおねがいします",
        options: [
          "しゅっしんはどちらですか？",
          "メールはおしえてください。",
          "おさきにしつれいします。",
          "すみません、もういちどおなまえをおねがいします。"
        ],
        optionRomajis: [
          "Shusshin wa dochira desu ka?",
          "Meeru wa oshiete kudasai.",
          "Osaki ni shitsurei shimasu.",
          "Sumimasen, mou ichido onamae o onegaishimasu."
        ],
        answer: 3,
        explain: "もういちどおなまえをおねがいします berarti 'tolong ulangi namanya sekali lagi'. Menambahkan お di depan なまえ membuatnya lebih sopan."
      },
      {
        prompt: "Dalam kalender era Jepang (げんごう), istilah がんねん pada れいわがんねん (2019) berarti…",
        audio: "れいわがんねん",
        options: [
          "Tahun pertama sebuah era",
          "Tahun terakhir sebuah era",
          "Bulan pertama dalam kalender",
          "Hari libur nasional Jepang"
        ],
        optionRomajis: ["", "", "", ""],
        answer: 0,
        explain: "がんねん adalah sebutan khusus untuk tahun ke-1 suatu era Jepang, sehingga tahun 2019 tidak ditulis れいわ1ねん pada dokumen resmi melainkan れいわがんねん."
      },
      {
        prompt: "Pada formulir online, tertulis simbol 〒 di depan kotak 7 digit angka. Simbol 〒 di Jepang menandakan…",
        audio: "ゆうびんばんごう",
        options: [
          "Nomor telepon rumah",
          "Kode pos alamat",
          "Nomor kamar asrama",
          "Tahun kelahiran Masehi"
        ],
        optionRomajis: ["", "", "", ""],
        answer: 1,
        explain: "Simbol 〒 adalah tanda resmi kode pos Jepang (7 digit, misalnya 123-4567) yang selalu mengawali kolom じゅうしょ (alamat)."
      },
      {
        prompt: "Saat berkenalan dengan tetangga baru di asrama perusahaan, kamu membaca kartu nama bertuliskan ぶしょ：しょくひんサービスぶ. Arti bagian ぶしょ adalah…",
        audio: "ぶしょ",
        options: [
          "Negara asal",
          "Tanggal lahir",
          "Email kantor",
          "Divisi / bagian kerja"
        ],
        optionRomajis: ["", "", "", ""],
        answer: 3,
        explain: "ぶしょ berarti divisi atau departemen tempat seseorang bekerja. Pada contoh tersebut, しょくひんサービスぶ adalah Divisi Layanan Makanan."
      }
    ]
  };

  /* =========================================================================
   * BAB 4 — とうきょうにすんでいます (Can-do 12–15)
   * ========================================================================= */
  L[4] = {
    dialogs: [
      {
        title: "Dialog 1 · Tempat Tinggal & Anggota Keluarga",
        context: "Saat istirahat santai setelah shift, Yuki menanyakan tempat tinggal Raka sekarang dan anggota keluarganya.",
        note: "Perhatikan perubahan istilah keluarga: Yuki bertanya tentang keluarga Raka memakai ごかぞく (pakai awalan hormat ご), sedangkan Raka menjawab memakai かぞく (tanpa ご). Pola tempat tinggal selalu memakai partikel に diikuti すんでいます.",
        lines: [
          {
            speaker: "Yuki",
            jp: "ラカさんはいま、どこにすんでいますか？",
            romaji: "Raka-san wa ima, doko ni sunde imasu ka?",
            id: "Raka sekarang tinggal di mana?",
            audio: "らかさんはいま、どこにすんでいますか？"
          },
          {
            speaker: "Raka",
            jp: "とうきょうのあだちくにすんでいます。",
            romaji: "Toukyou no Adachi-ku ni sunde imasu.",
            id: "Saya tinggal di Adachi-ku, Tokyo.",
            audio: "とうきょうのあだちくにすんでいます。"
          },
          {
            speaker: "Yuki",
            jp: "ごかぞくといっしょですか？",
            romaji: "Gokazoku to issho desu ka?",
            id: "Apakah tinggal bersama keluarga?",
            audio: "ごかぞくといっしょですか？"
          },
          {
            speaker: "Raka",
            jp: "いいえ、ひとりですんでいます。かぞくは4にんで、インドネシアにすんでいます。",
            romaji: "Iie, hitori de sunde imasu. Kazoku wa yonin de, Indoneshia ni sunde imasu.",
            id: "Tidak, saya tinggal sendiri. Keluarga saya berempat, tinggal di Indonesia.",
            audio: "いいえ、ひとりですんでいます。かぞくはよにんで、いんどねしあにすんでいます。"
          },
          {
            speaker: "Yuki",
            jp: "そうなんですね。わたしはりょうしんと、おとうととすんでいます。",
            romaji: "Sou nan desu ne. Watashi wa ryoushin to, otouto to sunde imasu.",
            id: "Oh begitu, ya. Kalau saya tinggal bersama orang tua dan adik laki-laki.",
            audio: "そうなんですね。わたしはりょうしんと、おとうととすんでいます。"
          },
          {
            speaker: "Raka",
            jp: "にぎやかでいいですね！",
            romaji: "Nigiyaka de ii desu ne!",
            id: "Ramai dan seru, ya!",
            audio: "にぎやかでいいですね！"
          }
        ]
      },
      {
        title: "Dialog 2 · Menunjukkan Foto Keluarga & Bertanya Umur",
        context: "Raka membuka galeri HP untuk memperlihatkan foto keluarganya dan hewan peliharaannya kepada Yuki.",
        note: "Untuk umur 20 tahun ada bacaan khusus はたち (bukan にじゅっさい dalam percakapan biasa). Di Jepang, sebagian orang agak sensitif bila ditanya umur tanpa konteks; untuk lebih sopan kepada yang lebih tua atau belum akrab, pakai おいくつですか？.",
        lines: [
          {
            speaker: "Raka",
            jp: "これ、わたしのかぞくのしゃしんです。ちちとははといもうとです。",
            romaji: "Kore, watashi no kazoku no shashin desu. Chichi to haha to imouto desu.",
            id: "Ini foto keluarga saya. Ini ayah, ibu, dan adik perempuan saya.",
            audio: "これ、わたしのかぞくのしゃしんです。ちちとははといもうとです。"
          },
          {
            speaker: "Yuki",
            jp: "すてきなしゃしんですね！このひとはだれですか？",
            romaji: "Suteki na shashin desu ne! Kono hito wa dare desu ka?",
            id: "Foto yang hangat, ya! Orang yang ini siapa?",
            audio: "すてきなしゃしんですね！このひとはだれですか？"
          },
          {
            speaker: "Raka",
            jp: "あ、あねのこどもです。おいっこです。",
            romaji: "A, ane no kodomo desu. Oikko desu.",
            id: "Oh, itu anak kakak perempuan saya. Keponakan laki-laki saya.",
            audio: "あ、あねのこどもです。おいっこです。"
          },
          {
            speaker: "Yuki",
            jp: "かわいい！なんさいですか？",
            romaji: "Kawaii! Nansai desu ka?",
            id: "Lucu sekali! Umurnya berapa?",
            audio: "かわいい！なんさいですか？"
          },
          {
            speaker: "Raka",
            jp: "5さいです。いもうとははたちです。そして、これはペットのモチです。",
            romaji: "Gosai desu. Imouto wa hatachi desu. Soshite, kore wa petto no Mochi desu.",
            id: "Umurnya 5 tahun. Adik saya 20 tahun. Lalu, ini peliharaan kami, Mochi.",
            audio: "ごさいです。いもうとははたちです。そして、これはぺっとのもちです。"
          },
          {
            speaker: "Yuki",
            jp: "わあ、ねこちゃん！なんさいですか？",
            romaji: "Waa, neko-chan! Nansai desu ka?",
            id: "Wah, kucing manis! Umurnya berapa?",
            audio: "わあ、ねこちゃん！なんさいですか？"
          },
          {
            speaker: "Raka",
            jp: "2さいです。",
            romaji: "Nisai desu.",
            id: "Umurnya 2 tahun.",
            audio: "にさいです。"
          }
        ]
      },
      {
        title: "Dialog 3 · Obrolan Foto Liburan ke Laut di Media Sosial",
        context: "Miki menunjukkan postingan liburan musim panas teman-temannya di Okinawa dan Raka menanyakan siapa saja yang ikut.",
        note: "Dalam postingan media sosial Jepang, banyak kalimat yang dihilangkan partikelnya atau diakhiri tanda seru agar terasa akrab dan ceria. Memadukan kata kunci seperti うみ (laut), ともだち (teman), dan foto sangat membantu menangkap topik utama postingan.",
        lines: [
          {
            speaker: "Miki",
            jp: "ラカさん、このしゃしんをみてください！なつのしゃしんです。",
            romaji: "Raka-san, kono shashin o mite kudasai! Natsu no shashin desu.",
            id: "Raka, coba lihat foto ini! Ini foto musim panas.",
            audio: "らかさん、このしゃしんをみてください！なつのしゃしんです。"
          },
          {
            speaker: "Raka",
            jp: "うわあ、あおいうみですね！ここはどこですか？",
            romaji: "Uwaa, aoi umi desu ne! Koko wa doko desu ka?",
            id: "Wah, lautnya biru sekali, ya! Ini di mana?",
            audio: "うわあ、あおいうみですね！ここはどこですか？"
          },
          {
            speaker: "Miki",
            jp: "おきなわです。かぞくとともだちといきました。",
            romaji: "Okinawa desu. Kazoku to tomodachi to ikimashita.",
            id: "Ini di Okinawa. Saya pergi bersama keluarga dan teman.",
            audio: "おきなわです。かぞくとともだちといきました。"
          },
          {
            speaker: "Raka",
            jp: "いいなあ！おにいさんもいきましたか？",
            romaji: "Ii naa! Onii-san mo ikimashita ka?",
            id: "Serunya! Kakak laki-lakimu juga ikut?",
            audio: "いいなあ！おにいさんもいきましたか？"
          },
          {
            speaker: "Miki",
            jp: "いいえ、あにはほっかいどうにすんでいますから、いっしょじゃないです。",
            romaji: "Iie, ani wa Hokkaidou ni sunde imasu kara, issho janai desu.",
            id: "Tidak, karena kakak laki-laki saya tinggal di Hokkaido, jadi tidak bareng.",
            audio: "いいえ、あにはほっかいどうにすんでいますから、いっしょじゃないです。"
          },
          {
            speaker: "Raka",
            jp: "そうなんですね。おきなわ、わたしもいってみたいです！",
            romaji: "Sou nan desu ne. Okinawa, watashi mo itte mitai desu!",
            id: "Oh begitu, ya. Saya juga ingin coba pergi ke Okinawa!",
            audio: "そうなんですね。おきなわ、わたしもいってみたいです！"
          }
        ]
      },
      {
        title: "Dialog 4 · Membaca Postingan SNS Keluarga & Menanyakan Umur",
        context: "Saat istirahat, Yuki menunjukkan postingan SNS singkat dari kakak perempuannya yang sedang merayakan ulang tahun anak di Nagoya. Raka membaca keterangan foto lalu bertanya tentang anggota keluarga di foto.",
        note: "Postingan SNS singkat sering memakai kalimat tanpa subjek dan tanda seru, misalnya きょうはたんじょうび！. Untuk menanyakan siapa orang di foto, gunakan このひとはだれですか？, dan untuk umur pakai なんさいですか？. Istilah keluarga orang lain memakai ごりょうしん atau おねえさん, sedangkan keluarga sendiri tanpa さん.",
        lines: [
          {
            speaker: "Yuki",
            jp: "ラカさん、このしゃしんをみてください。あねのかぞくのしゃしんです。",
            romaji: "Raka-san, kono shashin o mite kudasai. Ane no kazoku no shashin desu.",
            id: "Raka, coba lihat foto ini. Ini foto keluarga kakak perempuan saya.",
            audio: "ラカさん、このしゃしんをみてください。あねのかぞくのしゃしんです。"
          },
          {
            speaker: "Raka",
            jp: "わあ、かぞくのしゃしんですね！このひとは、だれですか？",
            romaji: "Waa, kazoku no shashin desu ne! Kono hito wa, dare desu ka?",
            id: "Wah, foto keluarga ya! Orang yang ini siapa?",
            audio: "わあ、かぞくのしゃしんですね！このひとは、だれですか？"
          },
          {
            speaker: "Yuki",
            jp: "あれは、あねと、あねのおっとと、こどもです。",
            romaji: "Are wa, ane to, ane no otto to, kodomo desu.",
            id: "Itu kakak saya, suami kakak saya, dan anak mereka.",
            audio: "あれは、あねと、あねのおっとと、こどもです。"
          },
          {
            speaker: "Raka",
            jp: "かわいいですね！こどもは、なんさいですか？",
            romaji: "Kawaii desu ne! Kodomo wa, nansai desu ka?",
            id: "Lucu sekali! Anaknya berumur berapa?",
            audio: "かわいいですね！こどもは、なんさいですか？"
          },
          {
            speaker: "Yuki",
            jp: "4さいです。きょうは、このこのたんじょうびですよ。",
            romaji: "Yonsai desu. Kyou wa, kono ko no tanjoubi desu yo.",
            id: "Umurnya 4 tahun. Hari ini ulang tahun anak ini, lho.",
            audio: "4さいです。きょうは、このこのたんじょうびですよ。"
          },
          {
            speaker: "Raka",
            jp: "そうですか！「きょうはたんじょうび！」というコメントもみえますね。おめでとうございます！",
            romaji: "Sou desu ka! 'Kyou wa tanjoubi!' to iu komento mo miemasu ne. Omedetou gozaimasu!",
            id: "Oh begitu! Ada komentar 'Hari ini ulang tahun!' juga ya. Selamat, ya!",
            audio: "そうですか！「きょうはたんじょうび！」というコメントもみえますね。おめでとうございます！"
          },
          {
            speaker: "Yuki",
            jp: "ありがとうございます！あねたちは、なごやにすんでいます。",
            romaji: "Arigatou gozaimasu! Anetachi wa, Nagoya ni sunde imasu.",
            id: "Terima kasih banyak! Kakak dan keluarganya tinggal di Nagoya.",
            audio: "ありがとうございます！あねたちは、なごやにすんでいます。"
          },
          {
            speaker: "Raka",
            jp: "そうなんですね。ごりょうしんも、なごやですか？",
            romaji: "Sou nan desu ne. Goryoushin mo, Nagoya desu ka?",
            id: "Oh begitu. Orang tua Yuki juga tinggal di Nagoya?",
            audio: "そうなんですね。ごりょうしんも、なごやですか？"
          },
          {
            speaker: "Yuki",
            jp: "いいえ、りょうしんはほっかいどうにすんでいます。わたしは、ひとりでとうきょうにすんでいます。",
            romaji: "Iie, ryoushin wa Hokkaidou ni sunde imasu. Watashi wa, hitori de Toukyou ni sunde imasu.",
            id: "Tidak, orang tua saya tinggal di Hokkaido. Saya sendiri tinggal di Tokyo.",
            audio: "いいえ、りょうしんはほっかいどうにすんでいます。わたしは、ひとりでとうきょうにすんでいます。"
          },
          {
            speaker: "Raka",
            jp: "そうなんですね。わたしのりょうしんは、インドネシアにすんでいます。",
            romaji: "Sou nan desu ne. Watashi no ryoushin wa, Indonesia ni sunde imasu.",
            id: "Oh begitu. Orang tua saya tinggal di Indonesia.",
            audio: "そうなんですね。わたしのりょうしんは、インドネシアにすんでいます。"
          }
        ]
      },
      {
        title: "Dialog 5 · Memperlihatkan Foto Kucing & Adik Saat Istirahat",
        context: "Saat jam istirahat sore, Rina memperlihatkan foto kucing peliharaan dan adik laki-lakinya di kampung halaman kepada Arif.",
        note: "Saat menyebut keluarga sendiri kepada orang lain di Jepang, gunakan bentuk sederhana seperti おとうと (adik laki-laki saya) dan あね (kakak perempuan saya). Jika bertanya atau memuji keluarga lawan bicara, tambahkan akhiran sopan seperti おとうとさん. Untuk hewan peliharaan seperti kucing, kata tanya umur boleh memakai なんさい, dan 2 tahun dibaca にさい.",
        lines: [
          {
            speaker: "Rina",
            jp: "アリフさん、みて！これ、わたしのいえのねこです。",
            romaji: "Arif-san, mite! Kore, watashi no ie no neko desu.",
            id: "Arif, lihat! Ini kucing di rumah keluargaku.",
            audio: "ありふさん、みて！これ、わたしのいえのねこです。"
          },
          {
            speaker: "Arif",
            jp: "わあ、かわいいですね！なまえはなんですか？",
            romaji: "Waa, kawaii desu ne! Namae wa nan desu ka?",
            id: "Wah, lucu sekali! Namanya siapa?",
            audio: "わあ、かわいいですね！なまえはなんですか？"
          },
          {
            speaker: "Rina",
            jp: "「ミケ」です。いま、2さいです。このしゃしんのおとこのこは、おとうとですよ。",
            romaji: "Mike desu. Ima, nisai desu. Kono shashin no otokonoko wa, otouto desu yo.",
            id: "Namanya 'Mike'. Sekarang umurnya 2 tahun. Anak laki-laki di foto ini adik laki-laki saya, lho.",
            audio: "「みけ」です。いま、にさいです。このしゃしんのおとこのこは、おとうとですよ。"
          },
          {
            speaker: "Arif",
            jp: "おとうとさん、げんきそうですね。なんさいですか？",
            romaji: "Otouto-san, genki sou desu ne. Nansai desu ka?",
            id: "Adikmu kelihatan ceria, ya. Umurnya berapa?",
            audio: "おとうとさん、げんきそうですね。なんさいですか？"
          },
          {
            speaker: "Rina",
            jp: "16さいです。こうこうせいですよ。アリフさんも、きょうだいがいますか？",
            romaji: "Juurokusai desu. Koukousei desu yo. Arif-san mo, kyoudai ga imasu ka?",
            id: "Umurnya 16 tahun. Masih siswa SMA. Arif juga punya saudara kandung?",
            audio: "じゅうろくさいです。こうこうせいですよ。ありふさんも、きょうだいがいますか？"
          },
          {
            speaker: "Arif",
            jp: "はい、あねがひとりいます。いまはインドネシアのかぞくとすんでいます。",
            romaji: "Hai, ane ga hitori imasu. Ima wa Indonesia no kazoku to sunde imasu.",
            id: "Ya, saya punya satu kakak perempuan. Sekarang ia tinggal bersama keluarga di Indonesia.",
            audio: "はい、あねがひとりいます。いまはいんどねしあのかぞくとすんでいます。"
          }
        ]
      },
      {
        title: "Dialog 6 · Bertanya Tempat Tinggal & Asal Kota di Acara Komunitas",
        context: "Saat acara kerja bakti komunitas akhir pekan, Yuka mengobrol dengan Fajar tentang stasiun terdekat tempat tinggal dan asal kotanya.",
        note: "Di Jepang, saat bertanya どこにすんでいますか kepada sesama penduduk di satu kota, orang sering menjawab dengan nama stasiun terdekat diikuti のちかく (dekat ~) atau nama kelurahan. Pertanyaan ひとりで (sendirian) vs かぞくと / ともだちと (bersama keluarga/teman) juga sangat wajar dalam obrolan perkenalan ringan.",
        lines: [
          {
            speaker: "Yuka",
            jp: "ファジャルさんは、このちかくにすんでいますか？",
            romaji: "Fajar-san wa, kono chikaku ni sunde imasu ka?",
            id: "Apakah Fajar tinggal di dekat sini?",
            audio: "ふぁじゃるさんは、このちかくにすんでいますか？"
          },
          {
            speaker: "Fajar",
            jp: "はい、みなみえきのちかくにすんでいます。あるいてじゅっぷんぐらいです。",
            romaji: "Hai, Minami-eki no chikaku ni sunde imasu. Aruite juppun gurai desu.",
            id: "Ya, saya tinggal dekat Stasiun Minami. Kira-kira sepuluh menit jalan kaki.",
            audio: "はい、みなみえきのちかくにすんでいます。あるいてじゅっぷんぐらいです。"
          },
          {
            speaker: "Yuka",
            jp: "いいところですね！ひとりですんでいますか？",
            romaji: "Ii tokoro desu ne! Hitori de sunde imasu ka?",
            id: "Tempat yang bagus, ya! Tinggal sendirian?",
            audio: "いいところですね！ひとりですんでいますか？"
          },
          {
            speaker: "Fajar",
            jp: "いいえ、ともだちとふたりでシェアハウスにすんでいます。",
            romaji: "Iie, tomodachi to futari de sheahausu ni sunde imasu.",
            id: "Tidak, saya tinggal berdua dengan teman di share house.",
            audio: "いいえ、ともだちとふたりでしぇあはうすにすんでいます。"
          },
          {
            speaker: "Yuka",
            jp: "たのしそうですね！ごしゅっしんはどちらですか？",
            romaji: "Tanoshisou desu ne! Goshusshin wa dochira desu ka?",
            id: "Kelihatannya seru, ya! Kota asal Anda dari mana?",
            audio: "たのしそうですね！ごしゅっしんはどちらですか？"
          },
          {
            speaker: "Fajar",
            jp: "スラバヤです。あついですが、ごはんがおいしいまちですよ！",
            romaji: "Surabaya desu. Atsui desu ga, gohan ga oishii machi desu yo!",
            id: "Dari Surabaya. Memang panas, tapi kota yang makanannya enak-enak!",
            audio: "すらばやです。あついですが、ごはんがおいしいまちですよ！"
          }
        ]
      }
    ],
    phrases: [
      { jp: "とうきょうにすんでいます", romaji: "Toukyou ni sunde imasu", id: "Saya tinggal di Tokyo", audio: "とうきょうにすんでいます" },
      { jp: "ひとりですんでいます", romaji: "Hitori de sunde imasu", id: "Saya tinggal sendiri", audio: "ひとりですんでいます" },
      { jp: "かぞくは4にんです", romaji: "Kazoku wa yonin desu", id: "Keluarga saya 4 orang", audio: "かぞくはよにんです" },
      { jp: "ちちとははがいます", romaji: "Chichi to haha ga imasu", id: "Ada ayah dan ibu", audio: "ちちとははがいます" },
      { jp: "いもうとははたちです", romaji: "Imouto wa hatachi desu", id: "Adik perempuan saya berusia 20 tahun", audio: "いもうとははたちです" },
      { jp: "ねこをかっています", romaji: "Neko o katte imasu", id: "Saya memelihara kucing", audio: "ねこをかっています" },
      { jp: "これはかぞくのしゃしんです", romaji: "Kore wa kazoku no shashin desu", id: "Ini foto keluarga saya", audio: "これはかぞくのしゃしんです" },
      { jp: "かわいいですね！", romaji: "Kawaii desu ne!", id: "Lucu sekali, ya!", audio: "かわいいですね！" }
    ],
    grammarNotes: [
      {
        title: "➊ N1と N2 (dan Sebutan Keluarga Sendiri vs Orang Lain)",
        formula: "(Kata Benda 1) + と + (Kata Benda 2) ／ (Kata Benda 3)",
        explain: "Partikel と artinya 'dan', dipakai untuk menggabungkan beberapa kata benda secara berurutan (tidak untuk menghubungkan kalimat!). Dalam bab ini と sering dipakai saat memperkenalkan anggota keluarga. Yang wajib dihafalkan adalah pasangan istilah keluarga: ketika bercerita tentang keluarga sendiri kepada orang lain, pakai bentuk sederhana (ちち, はは, あに, dll.); ketika menyebut keluarga lawan bicara atau menyapa mereka langsung, pakai bentuk hormat (おとうさん, おかあさん, おにいさん, dll.).",
        pitfall: "Kesalahan paling sering adalah memperkenalkan foto ayah sendiri sebagai わたしのおとうさんです kepada rekan kerja. Pakai bentuk sederhana ちち atau はは untuk cerita ke orang luar!",
        table: [
          { col1: "Anggota", col2: "Keluarga Sendiri (ke orang luar)", col3: "Keluarga Orang Lain" },
          { col1: "Ayah / Ibu", col2: "ちち / はは", col3: "おとうさん / おかあさん" },
          { col1: "Kakak laki-laki / perempuan", col2: "あに / あね", col3: "おにいさん / おねえさん" },
          { col1: "Adik laki-laki / perempuan", col2: "おとうと / いもうと", col3: "おとうとさん / いもうとさん" },
          { col1: "Suami / Istri", col2: "おっと / つま", col3: "ごしゅじん / おくさん" }
        ],
        examples: [
          { jp: "わたしのかぞくです。ちちとははとあねです。", romaji: "Watashi no kazoku desu. Chichi to haha to ane desu.", id: "Ini keluarga saya. Ayah, ibu, dan kakak perempuan saya.", audio: "わたしのかぞくです。ちちとははとあねです。" },
          { jp: "おっととこどもです。", romaji: "Otto to kodomo desu.", id: "Ini suami dan anak saya.", audio: "おっととこどもです。" },
          { jp: "おとうさんとおかあさんはおげんきですか？", romaji: "Otousan to okaasan wa ogenki desu ka?", id: "Apakah ayah dan ibumu sehat?", audio: "おとうさんとおかあさんはおげんきですか？" }
        ]
      },
      {
        title: "➋ (Kata Tanya) ですか？ (Umur, Siapa, Di Mana)",
        formula: "(なんさい / おいくつ / だれ / どこ) + ですか？",
        explain: "Tambahkan ですか？ setelah kata tanya dengan intonasi naik di akhir. Untuk menanyakan umur, ada dua kata: なんさい (lebih netral/umum) dan いくつ (aslinya menanyakan jumlah, menjadi sangat sopan dengan awalan お → おいくつですか？). Kepada teman sebaya dalam obrolan santai, ですか？ boleh dihilangkan menjadi なんさい？. Hati-hati dengan angka umur yang mengalami perubahan bunyi khusus seperti いっさい, はっさい, じゅっさい, dan 20 tahun yaitu はたち!",
        pitfall: "Jangan tertukar antara はたち (umur 20 tahun) dan はつか (tanggal 20)! Dan saat menanyakan umur kepada atasan atau orang yang lebih tua, selalu pilih おいくつですか？—jangan memakai なんさい？.",
        table: [
          { col1: "Angka", col2: "Cara Baca Umur", col3: "Catatan" },
          { col1: "1さい", col2: "いっさい", col3: "Bunyi ganda (っ)" },
          { col1: "8さい", col2: "はっさい", col3: "Bunyi ganda (っ)" },
          { col1: "10さい", col2: "じゅっさい", col3: "Bunyi ganda (っ)" },
          { col1: "20さい", col2: "はたち", col3: "Bacaan spesial usia 20 tahun" }
        ],
        examples: [
          { jp: "なんさいですか？ — 25さいです。", romaji: "Nansai desu ka? — Nijuugosai desu.", id: "Umur berapa? — 25 tahun.", audio: "なんさいですか？にじゅうごさいです。" },
          { jp: "おいくつですか？ — 80さいです。", romaji: "Oikutsu desu ka? — Hachijussai desu.", id: "Berapa usia Anda? — 80 tahun.", audio: "おいくつですか？はちじゅっさいです。" },
          { jp: "このひとはだれですか？", romaji: "Kono hito wa dare desu ka?", id: "Orang ini siapa?", audio: "このひとはだれですか？" },
          { jp: "いもうとははたちです。", romaji: "Imouto wa hatachi desu.", id: "Adik perempuan saya berumur 20 tahun.", audio: "いもうとははたちです。" }
        ]
      },
      {
        title: "➌ (Tempat) に すんでいます",
        formula: "(Negara / Kota / Area) + に + すんでいます",
        explain: "Untuk menyatakan lokasi tempat tinggal saat ini, wajib gunakan partikel に setelah nama tempat diikuti bentuk sedang berlangsung すんでいます (berasal dari kata kerja すむ = tinggal). Untuk menanyakan lokasi tinggal seseorang, gunakan kata tanya どこ diikuti にすんでいますか？. Jika ingin menyebutkan tinggal bersama siapa, tambahkan 〜と; bila sendirian, gunakan ひとりで.",
        pitfall: "Banyak pelajar Indonesia memakai partikel で seperti とうきょうですんでいます karena terbiasa 'di' = で. Ingat: untuk kata kerja menetap/tinggal (すんでいます) dan keberadaan (います/あります), partikel tempatnya selalu に!",
        examples: [
          { jp: "かぞくはインドネシアにすんでいます。", romaji: "Kazoku wa Indoneshia ni sunde imasu.", id: "Keluarga saya tinggal di Indonesia.", audio: "かぞくはいんどねしあにすんでいます。" },
          { jp: "どこにすんでいますか？ — さいたまにすんでいます。", romaji: "Doko ni sunde imasu ka? — Saitama ni sunde imasu.", id: "Tinggal di mana? — Saya tinggal di Saitama.", audio: "どこにすんでいますか？さいたまにすんでいます。" },
          { jp: "ひとりですんでいます。", romaji: "Hitori de sunde imasu.", id: "Saya tinggal sendiri.", audio: "ひとりですんでいます。" },
          { jp: "あにとすんでいます。", romaji: "Ani to sunde imasu.", id: "Saya tinggal bersama kakak laki-laki.", audio: "あにとすんでいます。" }
        ]
      },
      {
        title: "➍ N1の N2 (Kepemilikan / Relasi & Aposisi)",
        formula: "(Kata Benda 1) + の + (Kata Benda 2)",
        explain: "Partikel の menghubungkan dua kata benda dan di bab ini memiliki dua fungsi utama. Pertama, kata benda di depan menjelaskan atau menerangkan pemilik/hubungan kata benda di belakang—seperti わたしのはは (ibu saya), あねのこども (anak kakak perempuan), dan かぞくのしゃしん (foto keluarga). Kamu bahkan bisa merangkai tiga kata benda sekaligus! Kedua, N1 dan N2 merujuk pada entitas yang SAMA (memberi nama/label): ペットのジョン (peliharaan saya, John) atau いもうとのマリー (adik perempuan saya, Marie).",
        pitfall: "Urutan dalam bahasa Jepang kebalikan dari bahasa Indonesia! 'Foto keluarga saya' bukan しゃしんのかぞく, melainkan わたしのかぞくのしゃしん (inti benda selalu diletakkan di paling belakang).",
        table: [
          { col1: "Fungsi の", col2: "Contoh Jepang", col3: "Arti" },
          { col1: "Kepemilikan / relasi", col2: "あねのこども", col3: "Anak dari kakak perempuan" },
          { col1: "Keterangan topik", col2: "かぞくのしゃしん", col3: "Foto keluarga" },
          { col1: "Entitas sama (label)", col2: "ペットのモチ", col3: "Peliharaan saya, si Mochi" },
          { col1: "Entitas sama (label)", col2: "いもうとのディナ", col3: "Adik perempuan saya, Dina" }
        ],
        examples: [
          { jp: "わたしのかぞくのしゃしんです。", romaji: "Watashi no kazoku no shashin desu.", id: "Ini foto keluarga saya.", audio: "わたしのかぞくのしゃしんです。" },
          { jp: "ペットのジョンです。5さいです。", romaji: "Petto no Jon desu. Gosai desu.", id: "Ini peliharaan saya, John. Umurnya 5 tahun.", audio: "ぺっとのじょんです。ごさいです。" },
          { jp: "これはあねのこどものしゃしんです。", romaji: "Kore wa ane no kodomo no shashin desu.", id: "Ini foto anak kakak perempuan saya.", audio: "これはあねのこどものしゃしんです。" }
        ]
      }
    ],
    realWorldCards: [
      {
        title: "Postingan Profil Sosmed Singkat",
        kind: "Postingan SNS",
        layout: "sns",
        note: "Contoh bio dan caption pendek ala pengguna Jepang di media sosial yang sering muncul saat berkenalan.",
        lines: [
          { tag: "@nina_jp", badge: "Bio", jp: "インドネシアしゅっしん いまはちばにすんでいます。", romaji: "Indoneshia shusshin. Ima wa Chiba ni sunde imasu.", id: "Asal Indonesia. Sekarang tinggal di Chiba.", audio: "いんどねしあしゅっしん。いまはちばにすんでいます。" },
          { tag: "Caption Foto", badge: "♥ 24", jp: "これはじっかのねこ「モチ」です！2さいです。", romaji: "Kore wa jikka no neko 'Mochi' desu! Nisai desu.", id: "Ini kucing di rumah orang tua, 'Mochi'! Umurnya 2 tahun.", audio: "これはじっかのねこ、もちです！にさいです。" },
          { tag: "Komentar", jp: "モモ: わあ、めっちゃかわいい！あいたい！", romaji: "Momo: Waa, meccha kawaii! Aitai!", id: "Momo: Wah, lucu banget! Pengin ketemu!", audio: "わあ、めっちゃかわいい！あいたい！" }
        ]
      }
    ],
    lifeTips: [
      {
        title: "Kota-kota Besar Jepang & 4 Pulau Utama",
        body: "Dari utara ke selatan, 4 pulau utama Jepang adalah ほっかいどう (terkenal salju & susu), ほんしゅう (pulau terbesar tempat とうきょう, よこはま, かわさき, さいたま, なごや, きょうと, おおさか, こうべ, ひろしま), しこく, dan きゅうしゅう (termasuk ふくおか). Kota besar lain di utara adalah さっぽろ dan せんだい. Mengenal posisinya memudahkan obrolan saat rekan bercerita asal kotanya!"
      },
      {
        title: "Etika Menanyakan Umur & 12 Shio Jepang (えと)",
        body: "Di Jepang, usia sering menentukan cara bertutur sopan (senior vs junior), sehingga pertanyaan umur terkadang tetap muncul meski sebagian orang menganggapnya pribadi. Bila tidak ingin menyebutkan angka langsung, kamu bisa bercanda dengan ひみつです (rahasia!) atau なんさいにみえますか？ (kelihatan umur berapa?). Kadang orang Jepang menanyakan えと (12 shio hewan) dengan なにどしですか？ untuk menebak tahun lahir secara tidak langsung!"
      },
      {
        title: "Laut Jepang, Musim Renang, & うみのさち",
        body: "Sebagai negara kepulauan, Jepang dikelilingi laut yang indah. Di sebagian besar wilayah Jepang, musim berenang di pantai adalah sekitar bulan Juli–Agustus lengkap dengan loker koin, kamar mandi, dan うみのいえ (pondok makan & istirahat tepi pantai). Di おきなわ (paling selatan), air hangat sehingga musim renang berlangsung Mei–Oktober. Jangan lewatkan juga うみのさち—seafood segar di pelabuhan dan pasar ikan lokal!"
      }
    ],
    quiz: [
      {
        prompt: "Bagaimana cara menyatakan 'Saya tinggal di Nagoya' dengan partikel dan bentuk kata kerja yang paling benar?",
        audio: "なごやにすんでいます",
        options: [
          "なごやにすんでいます。",
          "なごやですみます。",
          "なごやはきました。",
          "なごやからすみました。"
        ],
        optionRomajis: [
          "Nagoya ni sunde imasu.",
          "Nagoya de sumimasu.",
          "Nagoya wa kimashita.",
          "Nagoya kara sumimashita."
        ],
        answer: 0,
        explain: "Gunakan partikel に dan bentuk sedang berlangsung すんでいます untuk lokasi tempat tinggal saat ini. Partikel で tidak tepat untuk kata kerja すむ."
      },
      {
        prompt: "Sebutan khusus untuk usia 20 tahun dalam percakapan bahasa Jepang adalah…",
        audio: "はたち",
        options: [
          "にじゅっさい",
          "はつか",
          "はたち",
          "ふたつ"
        ],
        optionRomajis: [
          "nijussai",
          "hatsuka",
          "hatachi",
          "futatsu"
        ],
        answer: 2,
        explain: "はたち adalah bacaan khusus untuk umur 20 tahun. はつか adalah tanggal 20 pada kalender, dan ふたつ berarti 2 buah."
      },
      {
        prompt: "Kamu ingin menceritakan kepada rekan kerja bahwa ayahmu (sendiri) tinggal di Surabaya. Sebutan tepat untuk 'ayah saya' adalah…",
        audio: "ちちはすらばやにすんでいます",
        options: [
          "おとうさん",
          "ちち",
          "おにいさん",
          "あに"
        ],
        optionRomajis: [
          "Otousan",
          "Chichi",
          "Oniisan",
          "Ani"
        ],
        answer: 1,
        explain: "Saat bercerita kepada orang lain tentang ayah sendiri, wajib memakai ちち. おとうさん dipakai untuk menyebut ayah lawan bicara (atau menyapa ayah sendiri di rumah). あに / おにいさん berarti kakak laki-laki."
      },
      {
        prompt: "Arti yang paling tepat dari frasa ペットのジョンです adalah…",
        audio: "ぺっとのじょんです",
        options: [
          "John adalah pemilik hewan peliharaan",
          "Ini hewan peliharaan saya yang bernama John",
          "Ini rumah John di sebelah taman",
          "Saya tinggal bersama keluarga John"
        ],
        optionRomajis: [
          "John adalah pemilik hewan peliharaan",
          "Ini hewan peliharaan saya yang bernama John",
          "Ini rumah John di sebelah taman",
          "Saya tinggal bersama keluarga John"
        ],
        answer: 1,
        explain: "Partikel の di sini menyatakan penyamaan/label (aposisi): N1 (hewan peliharaan) adalah sama dengan N2 (John)."
      },
      {
        prompt: "Urutan 4 pulau utama Jepang dari utara ke selatan adalah…",
        audio: "ほっかいどう、ほんしゅう、しこく、きゅうしゅう",
        options: [
          "きゅうしゅう → しこく → ほんしゅう → ほっかいどう",
          "ほっかいどう → ほんしゅう → しこく → きゅうしゅう",
          "ほんしゅう → ほっかいどう → きゅうしゅう → しこく",
          "しこく → きゅうしゅう → ほんしゅう → ほっかいどう"
        ],
        optionRomajis: [
          "Kyuushuu → Shikoku → Honshuu → Hokkaidou",
          "Hokkaidou → Honshuu → Shikoku → Kyuushuu",
          "Honshuu → Hokkaidou → Kyuushuu → Shikoku",
          "Shikoku → Kyuushuu → Honshuu → Hokkaidou"
        ],
        answer: 1,
        explain: "Dari paling utara ke paling selatan: ほっかいどう (salju & Sapporo), ほんしゅう (Tokyo/Osaka/Kyoto), しこく (barat daya), dan きゅうしゅう (Fukuoka & dekat Okinawa)."
      },
      {
        prompt: "Seorang senior bertanya dengan sopan mengenai usiamu. Kata tanya umur yang LEBIH sopan daripada なんさいですか？ adalah…",
        audio: "おいくつですか",
        options: [
          "だれですか？",
          "どこですか？",
          "なんといいますか？",
          "おいくつですか？"
        ],
        optionRomajis: [
          "Dare desu ka?",
          "Doko desu ka?",
          "Nan to iimasu ka?",
          "Oikutsu desu ka?"
        ],
        answer: 3,
        explain: "おいくつですか？ adalah cara halus dan sopan untuk menanyakan umur orang dewasa atau senior, dibandingkan なんさいですか？ yang lebih umum untuk teman sebaya atau anak-anak."
      },
      {
        prompt: "Rekan kerjamu bertanya: いま、どこにすんでいますか？ Jawaban yang menggunakan kata kerja dan partikel tepat adalah…",
        audio: "ちばにすんでいます",
        options: [
          "ちばにすんでいます。",
          "ちばですみます。",
          "ちばからすみました。",
          "ちばをすんでいます。"
        ],
        optionRomajis: [
          "Chiba ni sunde imasu.",
          "Chiba de sumimasu.",
          "Chiba kara sumimashita.",
          "Chiba o sunde imasu."
        ],
        answer: 0,
        explain: "Tempat tinggal saat ini selalu memakai pola (Tempat) + に + すんでいます. Partikel で, から, atau を tidak tepat untuk すんでいます."
      },
      {
        prompt: "Kamu memperkenalkan teman kerja baru bernama Kenji kepada senior dengan menunjuk ke arahnya. Kalimat paling sopan adalah…",
        audio: "こちらはどうりょうのけんじさんです",
        options: [
          "あれはけんじです。",
          "あなたはだれですか？",
          "こちらはどうりょうのけんじさんです。",
          "けんじさんはすんでいます。"
        ],
        optionRomajis: [
          "Are wa Kenji desu.",
          "Anata wa dare desu ka?",
          "Kochira wa douryou no Kenji-san desu.",
          "Kenji-san wa sunde imasu."
        ],
        answer: 2,
        explain: "Saat memperkenalkan orang, gunakan kata tunjuk sopan こちら (bukan あれ yang biasa untuk benda). どうりょう berarti rekan kerja."
      },
      {
        prompt: "Kamu melihat foto anak di HP rekan kerja Yuki dan ingin tahu usia anak itu. Kalimat tanya yang tepat adalah…",
        audio: "このこはなんさいですか",
        options: [
          "このこはどこにすんでいますか？",
          "このこはだれがすきですか？",
          "このこはにほんごがわかりますか？",
          "このこはなんさいですか？"
        ],
        optionRomajis: [
          "Kono ko wa doko ni sunde imasu ka?",
          "Kono ko wa dare ga suki desu ka?",
          "Kono ko wa Nihongo ga wakarimasu ka?",
          "Kono ko wa nansai desu ka?"
        ],
        answer: 3,
        explain: "なんさいですか？ dipakai untuk menanyakan umur anak-anak atau orang dalam foto secara langsung. どこ menanyakan tempat tinggal, bukan umur."
      },
      {
        prompt: "Pasangan sebutan anggota keluarga SENDIRI (saat bercerita ke orang lain) vs keluarga ORANG LAIN yang BENAR adalah…",
        audio: "はは、おかあさん",
        options: [
          "ちち ↔ おかあさん",
          "はは ↔ おかあさん",
          "あね ↔ おとうさん",
          "いもうと ↔ おにいさん"
        ],
        optionRomajis: [
          "Chichi ↔ Okaasan",
          "Haha ↔ Okaasan",
          "Ane ↔ Otousan",
          "Imouto ↔ Oniisan"
        ],
        answer: 1,
        explain: "はは berarti ibu sendiri, sedangkan おかあさん berarti ibu orang lain (atau panggilan ke ibu sendiri di rumah). Pasangan lain mencampurkan ayah, ibu, kakak, dan adik."
      },
      {
        prompt: "Rekanmu berkata tentang foto keluarganya: こちらはあにです。おおさかではたらいています。 Arti kalimat tersebut adalah…",
        audio: "こちらはあにです。おおさかではたらいています",
        options: [
          "Ini kakak laki-laki saya. Dia bekerja di Osaka.",
          "Ini adik perempuan saya. Dia tinggal di Kyoto.",
          "Ini ayah saya. Dia datang dari Tokyo.",
          "Ini suami teman saya. Dia sekolah di Nagoya."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 0,
        explain: "あに berarti kakak laki-laki sendiri, dan おおさかではたらいています berarti 'bekerja di Osaka' (partikel で menandai lokasi aktivitas bekerja)."
      },
      {
        prompt: "Lengkapi kalimat untuk menyatakan 'Saya bekerja di pabrik': こうじょう（　）はたらいています。",
        audio: "こうじょうではたらいています",
        options: [
          "に",
          "の",
          "で",
          "から"
        ],
        optionRomajis: [
          "ni",
          "no",
          "de",
          "kara"
        ],
        answer: 2,
        explain: "Untuk tempat melakukan aktivitas bekerja (はたらきます), gunakan partikel で (こうじょうではたらいています). Berbeda dengan すんでいます yang memakai partikel に."
      },
      {
        prompt: "Kamu membaca bio profil SNS teman baru: インドネシアしゅっしん。いまはちばにすんでいます。 Arti postingan tersebut adalah…",
        audio: "いんどねしあしゅっしん。いまはちばにすんでいます",
        options: [
          "Tinggal di Indonesia, kerja di Chiba",
          "Lahir di Chiba, liburan ke Indonesia",
          "Bekerja di Tokyo, suka pantai Okinawa",
          "Asal Indonesia, sekarang tinggal di Chiba"
        ],
        optionRomajis: ["", "", "", ""],
        answer: 3,
        explain: "インドネシアしゅっしん berarti asal Indonesia, sedangkan いまはちばにすんでいます berarti sekarang tinggal di Chiba."
      },
      {
        prompt: "Rina menunjukkan foto kucingnya sambil berkata: これはじっかのねこ「モチ」です！2さいです。 Kata じっか berarti…",
        audio: "じっかのねこ、もちです",
        options: [
          "Rumah orang tua / kampung halaman",
          "Klinik hewan dekat stasiun",
          "Kantor cabang perusahaan",
          "Taman bermain musim panas"
        ],
        optionRomajis: ["", "", "", ""],
        answer: 0,
        explain: "じっか merujuk pada rumah orang tua atau tempat asal keluarga. Di Jepang, banyak pekerja yang merantau bercerita tentang hewan peliharaan di じっか."
      },
      {
        prompt: "Ketika kamu melihat foto anjing temanmu yang sangat lucu, reaksi singkat yang paling alami dalam percakapan Jepang adalah…",
        audio: "わあ、かわいいですね",
        options: [
          "おさきにしつれいします。",
          "しゅっしんはどちらですか？",
          "わあ、かわいいですね！",
          "いいえ、どういたしまして。"
        ],
        optionRomajis: [
          "Osaki ni shitsurei shimasu.",
          "Shusshin wa dochira desu ka?",
          "Waa, kawaii desu ne!",
          "Iie, dou itashimashite."
        ],
        answer: 2,
        explain: "かわいいですね！ (imut/menggemaskan sekali, ya!) adalah pujian paling umum saat melihat foto hewan peliharaan atau anak kecil."
      },
      {
        prompt: "Manakah sebutan Jepang yang benar untuk 'suami saya' dan 'istri saya' saat bercerita kepada rekan kerja?",
        audio: "おっと、つま",
        options: [
          "おとうと dan いもうと",
          "ちち dan はは",
          "あに dan あね",
          "おっと dan つま"
        ],
        optionRomajis: [
          "otouto dan imouto",
          "chichi dan haha",
          "ani dan ane",
          "otto dan tsuma"
        ],
        answer: 3,
        explain: "おっと berarti suami sendiri dan つま berarti istri sendiri. おとうと / いもうと adalah adik, あに / あね adalah kakak, dan ちち / はは adalah orang tua."
      },
      {
        prompt: "Dalam percakapan santai tentang kota besar di Jepang, とうきょう, なごや, きょうと, dan おおさか semuanya terletak di pulau utama bernama…",
        audio: "ほんしゅう",
        options: [
          "ほっかいどう",
          "ほんしゅう",
          "しこく",
          "きゅうしゅう"
        ],
        optionRomajis: [
          "Hokkaidou",
          "Honshuu",
          "Shikoku",
          "Kyuushuu"
        ],
        answer: 1,
        explain: "ほんしゅう adalah pulau terbesar dan terpadat di Jepang yang menaungi Tokyo, Yokohama, Nagoya, Kyoto, Osaka, Kobe, dan Hiroshima."
      },
      {
        prompt: "Kamu ingin merespons kabar mengejutkan dari teman dengan nada tertarik (seperti 'Oh, benarkah?'). Kata seru pendek yang sering dipakai di Bab 4 adalah…",
        audio: "へー、すごいですね",
        options: [
          "へー！",
          "ごめんなさい。",
          "おやすみ。",
          "さようなら。"
        ],
        optionRomajis: [
          "Hee!",
          "Gomennasai.",
          "Oyasumi.",
          "Sayounara."
        ],
        answer: 0,
        explain: "へー！ (dengan bunyi panjang) adalah aizuchi/respon alami yang menunjukkan ketertarikan dan rasa kagum saat mendengarkan cerita orang lain."
      },
      {
        prompt: "Dalam kalimat とうきょうのまちはにぎやかです, fungsi partikel の pada とうきょうのまち adalah…",
        audio: "とうきょうのまち",
        options: [
          "Menyatakan asal negara tempat lahir",
          "Menyatakan ajakan makan bersama",
          "Menghubungkan keterangan kepemilikan/asal tempat (kota di Tokyo)",
          "Menyatakan penyangkalan kata benda"
        ],
        optionRomajis: ["", "", "", ""],
        answer: 2,
        explain: "Partikel の menghubungkan dua kata benda sehingga N1 menerangkan N2: とうきょうのまち berarti 'kota di Tokyo'."
      },
      {
        prompt: "Saat teman baru menanyakan: このひと、だれですか？ sambil menunjuk foto di meja kerjamu, jawaban yang benar secara tata bahasa adalah…",
        audio: "それはわたしのいもうとです",
        options: [
          "わたしもにすんでいます。",
          "いいえ、おなまえです。",
          "ちちははたらきますです。",
          "わたしのおとうとです。"
        ],
        optionRomajis: [
          "Watashi mo ni sunde imasu.",
          "Iie, onamae desu.",
          "Chichi wa hatarakimasu desu.",
          "Watashi no otouto desu."
        ],
        answer: 3,
        explain: "Gunakan pola N1のN2 + です: わたしのおとうとです (ini adik laki-laki saya). Tiga pilihan lain tidak berterima secara tata bahasa."
      }
    ]
  };

  /* =========================================================================
   * BAB 5 — さかな、すきですか？ (Can-do 16–20)
   * ========================================================================= */
  L[5] = {
    dialogs: [
      {
        title: "Dialog 1 · Makanan Suka, Tidak Suka, & Menolak Halus",
        context: "Saat makan siang bersama di kantin, Kenji menanyakan selera Raka terhadap berbagai makanan Jepang.",
        note: "Untuk menolak makanan yang kurang cocok, orang Jepang jarang berkata きらいです (benci) secara blak-blakan. Pola 〜は、ちょっと… dengan nada agak menggantung terdengar jauh lebih lembut. Perhatikan juga pergeseran partikel が → は saat kalimat menjadi negatif (さかなはすきじゃないです).",
        lines: [
          {
            speaker: "Kenji",
            jp: "ラカさん、さかな、すきですか？",
            romaji: "Raka-san, sakana, suki desu ka?",
            id: "Raka, apakah suka ikan?",
            audio: "らかさん、さかな、すきですか？"
          },
          {
            speaker: "Raka",
            jp: "はい、すきです！にくとやさいもすきです。",
            romaji: "Hai, suki desu! Niku to yasai mo suki desu.",
            id: "Ya, suka! Saya juga suka daging dan sayur.",
            audio: "はい、すきです！にくとやさいもすきです。"
          },
          {
            speaker: "Kenji",
            jp: "にほんのたべもの、なにがすきですか？",
            romaji: "Nihon no tabemono, nani ga suki desu ka?",
            id: "Makanan Jepang apa yang kamu suka?",
            audio: "にほんのたべもの、なにがすきですか？"
          },
          {
            speaker: "Raka",
            jp: "うどんがすきです！でも、わさびは、ちょっと…",
            romaji: "Udon ga suki desu! Demo, wasabi wa, chotto...",
            id: "Saya suka udon! Tapi kalau wasabi, agak kurang bisa…",
            audio: "うどんがすきです！でも、わさびは、ちょっと"
          },
          {
            speaker: "Kenji",
            jp: "ああ、からいですね。なっとうはどうですか？",
            romaji: "Aa, karai desu ne. Nattou wa dou desu ka?",
            id: "Oh, pedas menyengat ya. Kalau natto bagaimana?",
            audio: "ああ、からいですね。なっとうはどうですか？"
          },
          {
            speaker: "Raka",
            jp: "うーん、なっとうはあまりすきじゃないです。でも、てんぷらはだいすきです！",
            romaji: "Uun, nattou wa amari suki janai desu. Demo, tempura wa daisuki desu!",
            id: "Hmm, natto saya kurang begitu suka. Tapi kalau tempura saya suka sekali!",
            audio: "うーん、なっとうはあまりすきじゃないです。でも、てんぷらはだいすきです！"
          }
        ]
      },
      {
        title: "Dialog 2 · Menawarkan Minuman (Sopan & Santai)",
        context: "Saat istirahat sore, Yuki menawarkan minuman dengan bahasa sopan, sementara Dina dan Raka berbincang lebih santai sesama teman sebaya.",
        note: "Perhatikan kontras bentuk kata kerja: kepada orang yang lebih baru/senior pakai のみますか？ (bentuk masu), sedangkan ke teman akrab cukup のむ？ (bentuk kamus dengan intonasi naik). Jika ingin menolak tawaran tambahan seperti susu atau gula, jawaban halus adalah いいえ、けっこうです.",
        lines: [
          {
            speaker: "Yuki",
            jp: "ラカさん、おちゃ、のみますか？",
            romaji: "Raka-san, ocha, nomimasu ka?",
            id: "Raka, mau minum teh hijau?",
            audio: "らかさん、おちゃ、のみますか？"
          },
          {
            speaker: "Raka",
            jp: "はい、おねがいします！ありがとうございます。",
            romaji: "Hai, onegaishimasu! Arigatou gozaimasu.",
            id: "Ya, boleh! Terima kasih.",
            audio: "はい、おねがいします！ありがとうございます。"
          },
          {
            speaker: "Yuki",
            jp: "コーヒーとこうちゃ、どちらがいいですか？",
            romaji: "Koohii to koucha, dochira ga ii desu ka?",
            id: "Kopi atau teh hitam, lebih suka yang mana?",
            audio: "こーひーとこうちゃ、どちらがいいですか？"
          },
          {
            speaker: "Raka",
            jp: "コーヒーがいいです。",
            romaji: "Koohii ga ii desu.",
            id: "Kopi saja.",
            audio: "こーひーがいいです。"
          },
          {
            speaker: "Yuki",
            jp: "ミルクとさとうは？",
            romaji: "Miruku to satou wa?",
            id: "Pakai susu dan gula?",
            audio: "みるくとさとうは？"
          },
          {
            speaker: "Raka",
            jp: "いいえ、けっこうです。ブラックでだいじょうぶです。",
            romaji: "Iie, kekkou desu. Burakku de daijoubu desu.",
            id: "Tidak usah, terima kasih. Hitam saja tidak apa-apa.",
            audio: "いいえ、けっこうです。ぶらっくでだいじょうぶです。"
          },
          {
            speaker: "Dina",
            jp: "ラカ、つめたいの、のむ？",
            romaji: "Raka, tsumetai no, nomu?",
            id: "Raka, mau minum yang dingin?",
            audio: "らか、つめたいの、のむ？"
          }
        ]
      },
      {
        title: "Dialog 3 · Kebiasaan Sarapan & Frekuensi",
        context: "Sebelum apel pagi, Raka, Kenji, dan Yuki saling bercerita kebiasaan sarapan masing-masing.",
        note: "Dalam pertanyaan cepat, partikel を sering dihilangkan (misalnya なに、たべますか？ alih-alih なにをたべますか？). Pada kalimat negatif, を hampir selalu berubah menjadi は (あさごはんは、たべません), dan dalam percakapan lisan kamu akan sangat sering mendengar bentuk 〜ないです di samping 〜ません.",
        lines: [
          {
            speaker: "Kenji",
            jp: "ラカさんはあさごはん、いつもなに、たべますか？",
            romaji: "Raka-san wa asagohan, itsumo nani, tabemasu ka?",
            id: "Raka biasanya sarapan apa?",
            audio: "らかさんはあさごはん、いつもなに、たべますか？"
          },
          {
            speaker: "Raka",
            jp: "わたしはパンとたまごをよくたべます。ときどきくだものもたべます。",
            romaji: "Watashi wa pan to tamago o yoku tabemasu. Tokidoki kudamono mo tabemasu.",
            id: "Saya sering makan roti dan telur. Kadang-kadang makan buah juga.",
            audio: "わたしはぱんとたまごをよくたべます。ときどきくだものもたべます。"
          },
          {
            speaker: "Kenji",
            jp: "いいあさごはんですね。わたしはいつもごはんとみそしるです。",
            romaji: "Ii asagohan desu ne. Watashi wa itsumo gohan to misoshiru desu.",
            id: "Sarapan yang enak, ya. Saya biasanya nasi dan sup miso.",
            audio: "いいあさごはんですね。わたしはいつもごはんとみそしるです。"
          },
          {
            speaker: "Raka",
            jp: "ゆきさんは？",
            romaji: "Yuki-san wa?",
            id: "Kalau Yuki?",
            audio: "ゆきさんは？"
          },
          {
            speaker: "Yuki",
            jp: "わたしはあさごはんは、あまりたべません。",
            romaji: "Watashi wa asagohan wa, amari tabemasen.",
            id: "Kalau saya, jarang sekali sarapan.",
            audio: "わたしはあさごはんは、あまりたべません。"
          },
          {
            speaker: "Kenji",
            jp: "ほんとうですか？わたしのいもうとも、たべないです。コーヒーだけのむそうです。",
            romaji: "Hontou desu ka? Watashi no imouto mo, tabenai desu. Koohii dake nomu sou desu.",
            id: "Benarkah? Adik perempuan saya juga tidak makan. Katanya cuma minum kopi saja.",
            audio: "ほんとうですか？わたしのいもうとも、たべないです。こーひーだけのむそうです。"
          }
        ]
      },
      {
        title: "Dialog 4 · Makan di Kedai Ramen: Cek Daging Babi & Alkohol",
        context: "Raka, Dina, dan Kenji makan siang di kedai ramen dekat kantor. Dina tidak bisa makan daging babi, jadi ia bertanya kepada staf tentang isi kuah dan pilihan menu yang aman.",
        note: "Di Jepang, banyak kuah ramen memakai kaldu babi (とんこつ) atau ayam. Bagi yang tidak makan babi atau alkohol, tanyakan dengan jelas ぶたにくははいっていますか？ atau おさけはつかっていますか？. Ungkapan たべられません berarti 'tidak bisa makan' dan terdengar lebih sopan daripada sekadar たべません.",
        lines: [
          {
            speaker: "Kenji",
            jp: "このみせのラーメンは、とてもおいしいですよ。なににしますか？",
            romaji: "Kono mise no raamen wa, totemo oishii desu yo. Nani ni shimasu ka?",
            id: "Ramen di kedai ini enak sekali, lho. Mau pilih apa?",
            audio: "このみせのラーメンは、とてもおいしいですよ。なににしますか？"
          },
          {
            speaker: "Raka",
            jp: "わたしはみそラーメンにします。ディナさんは、なににしますか？",
            romaji: "Watashi wa miso raamen ni shimasu. Dina-san wa, nani ni shimasu ka?",
            id: "Saya pilih ramen miso. Dina mau pilih apa?",
            audio: "わたしはみそラーメンにします。ディナさんは、なににしますか？"
          },
          {
            speaker: "Dina",
            jp: "わたしは、ぶたにくがたべられません。このみせに、ぶたにくがないラーメンはありますか？",
            romaji: "Watashi wa, butaniku ga taberaremasen. Kono mise ni, butaniku ga nai raamen wa arimasu ka?",
            id: "Saya tidak bisa makan daging babi. Apakah di kedai ini ada ramen tanpa daging babi?",
            audio: "わたしは、ぶたにくがたべられません。このみせに、ぶたにくがないラーメンはありますか？"
          },
          {
            speaker: "Kenji",
            jp: "あ、そうですか。すみません、スタッフさんにききましょう。",
            romaji: "A, sou desu ka. Sumimasen, sutaffu-san ni kikimashou.",
            id: "Oh begitu ya. Maaf, kita tanya stafnya, yuk.",
            audio: "あ、そうですか。すみません、スタッフさんにききましょう。"
          },
          {
            speaker: "Dina",
            jp: "すみません、このラーメンにぶたにくははいっていますか？",
            romaji: "Sumimasen, kono raamen ni butaniku wa haitte imasu ka?",
            id: "Permisi, apakah ramen ini mengandung daging babi?",
            audio: "すみません、このラーメンにぶたにくははいっていますか？"
          },
          {
            speaker: "Staf",
            jp: "とんこつラーメンには、ぶたにくがはいっています。でも、しょうゆラーメンはとりにくですよ。",
            romaji: "Tonkotsu raamen ni wa, butaniku ga haitte imasu. Demo, shouyu raamen wa toriniku desu yo.",
            id: "Ramen tonkotsu mengandung daging babi. Tapi ramen shoyu memakai ayam, lho.",
            audio: "とんこつラーメンには、ぶたにくがはいっています。でも、しょうゆラーメンはとりにくですよ。"
          },
          {
            speaker: "Dina",
            jp: "そうですか！おさけはつかっていますか？",
            romaji: "Sou desu ka! Osake wa tsukatte imasu ka?",
            id: "Begitu ya! Apakah memakai alkohol juga?",
            audio: "そうですか！おさけはつかっていますか？"
          },
          {
            speaker: "Staf",
            jp: "いいえ、おさけはつかっていません。だいじょうぶですよ。",
            romaji: "Iie, osake wa tsukatte imasen. Daijoubu desu yo.",
            id: "Tidak, kami tidak memakai alkohol. Aman kok.",
            audio: "いいえ、おさけはつかっていません。だいじょうぶですよ。"
          },
          {
            speaker: "Dina",
            jp: "よかったです！じゃあ、しょうゆラーメンにします。おねがいします！",
            romaji: "Yokatta desu! Jaa, shouyu raamen ni shimasu. Onegaishimasu!",
            id: "Syukurlah! Kalau begitu saya pilih ramen shoyu. Tolong pesan itu!",
            audio: "よかったです！じゃあ、しょうゆラーメンにします。おねがいします！"
          },
          {
            speaker: "Kenji",
            jp: "わたしもしょうゆラーメンにします。あと、ぎょうざを3つください！",
            romaji: "Watashi mo shouyu raamen ni shimasu. Ato, gyouza o mittsu kudasai!",
            id: "Saya juga pilih ramen shoyu. Lalu, tolong 3 porsi gyoza!",
            audio: "わたしもしょうゆラーメンにします。あと、ぎょうざを3つください！"
          },
          {
            speaker: "Raka",
            jp: "わたしはみそラーメンを1つと、おみずを1つおねがいします！",
            romaji: "Watashi wa miso raamen o hitotsu to, omizu o hitotsu onegaishimasu!",
            id: "Saya pesan satu ramen miso dan satu air putih!",
            audio: "わたしはみそラーメンを1つと、おみずを1つおねがいします！"
          }
        ]
      },
      {
        title: "Dialog 5 · Obrolan Bekal Makan Siang & Menanyakan Rasa",
        context: "Saat makan siang di ruang istirahat, Miki tertarik melihat bekal buatan sendiri (おべんとう) milik Bima dan menanyakan rasanya.",
        note: "Untuk menanyakan rasa makanan, kosakata dasar yang paling sering dipakai adalah からい (pedas), あまい (manis), しょっぱい (asin), dan すっぱい (asam). Saat mengatakan tidak terlalu kuat makanan pedas, gunakan すこしにがてです (agak kurang kuat) atau ちょっと… agar terdengar halus dan tetap sopan terhadap masakan teman.",
        lines: [
          {
            speaker: "Miki",
            jp: "ビマさん、そのおべんとう、おいしそうですね！じぶんでつくりましたか？",
            romaji: "Bima-san, sono obentou, oishisou desu ne! Jibun de tsukurimashita ka?",
            id: "Bima, bekal makan siangnya kelihatan enak! Masak sendiri?",
            audio: "びまさん、そのおべんとう、おいしそうですね！じぶんでつくりましたか？"
          },
          {
            speaker: "Bima",
            jp: "はい、あさつくりました。からあげと、インドネシアのからいソースです。",
            romaji: "Hai, asa tsukurimashita. Karaage to, Indonesia no karai soosu desu.",
            id: "Ya, saya buat pagi tadi. Ada karaage dan saus pedas Indonesia.",
            audio: "はい、あさつくりました。からあげと、いんどねしあのからいそーすです。"
          },
          {
            speaker: "Miki",
            jp: "へえ、あかいソースですね。とてもからいですか？",
            romaji: "Hee, akai soosu desu ne. Totemo karai desu ka?",
            id: "Wah, sausnya merah, ya. Apakah sangat pedas?",
            audio: "へえ、あかいそーすですね。とてもからいですか？"
          },
          {
            speaker: "Bima",
            jp: "はい、けっこうからいですよ！でも、すこしあまくておいしいです。ミキさんはからいもの、すきですか？",
            romaji: "Hai, kekkou karai desu yo! Demo, sukoshi amakute oishii desu. Miki-san wa karai mono, suki desu ka?",
            id: "Ya, lumayan pedas! Tapi ada sedikit manisnya jadi enak. Miki suka makanan pedas?",
            audio: "はい、けっこうからいですよ！でも、すこしあまくておいしいです。みきさんはからいもの、すきですか？"
          },
          {
            speaker: "Miki",
            jp: "ちょっとにがてです…。でも、すこしだけからいのはだいじょうぶです！",
            romaji: "Chotto nigate desu... Demo, sukoshi dake karai no wa daijoubu desu!",
            id: "Saya agak kurang kuat pedas… Tapi kalau pedas sedikit saja tidak apa-apa!",
            audio: "ちょっとにがてです。でも、すこしだけからいのはだいじょうぶです！"
          },
          {
            speaker: "Bima",
            jp: "じゃあ、こんどあまいソースのレシピもおしえますね！",
            romaji: "Jaa, kondo amai soosu no reshipi mo oshiemasu ne!",
            id: "Kalau begitu, kapan-kapan saya kasih tahu resep saus yang manis juga, ya!",
            audio: "じゃあ、こんどあまいそーすのれしぴもおしえますね！"
          }
        ]
      },
      {
        title: "Dialog 6 · Memilih Minuman & Camilan Favorit di Vending Machine",
        context: "Saat istirahat sore, Arif dan Hana berdiri di depan mesin penjual otomatis (じはんき) kantor dan saling bertanya minuman serta camilan favorit.",
        note: "Di Jepang, mesin じはんき biasanya menandai minuman panas dengan warna merah (あったかい) dan dingin dengan biru (つめたい). Saat menanyakan minuman kesukaan atau rekomendasi, ungkapan おすすめはなんですか (apa rekomendasinya?) sangat natural. Untuk kopi tanpa gula, orang Jepang umum memakai kata ブラック atau さとうなし.",
        lines: [
          {
            speaker: "Arif",
            jp: "ハナさん、ここでよくのみものをかいますか？",
            romaji: "Hana-san, koko de yoku nomimono o kaimasu ka?",
            id: "Hana, kamu sering beli minuman di sini?",
            audio: "はなさん、ここでよくのみものをかいますか？"
          },
          {
            speaker: "Hana",
            jp: "はい、まいにちかいます。きょうはさむいですね。",
            romaji: "Hai, mainichi kaimasu. Kyou wa samui desu ne.",
            id: "Ya, saya beli setiap hari. Hari ini dingin, ya.",
            audio: "はい、まいにちかいます。きょうはさむいですね。"
          },
          {
            speaker: "Arif",
            jp: "そうですね。いつもなにをのみますか？おすすめはなんですか？",
            romaji: "Sou desu ne. Itsumo nani o nomimasu ka? Osusume wa nan desu ka?",
            id: "Iya, benar. Biasanya kamu minum apa? Rekomendasinya apa?",
            audio: "そうですね。いつもなにをのみますか？おすすめはなんですか？"
          },
          {
            speaker: "Hana",
            jp: "あったかいココアがすきです！あまくてほっとしますよ。",
            romaji: "Attakai kokoa ga suki desu! Amakute hotto shimasu yo.",
            id: "Saya suka cokelat panas! Manis dan bikin rileks, lho.",
            audio: "あったかいここあがすきです！あまくてほっとしますよ。"
          },
          {
            speaker: "Arif",
            jp: "いいですね！わたしはブラックコーヒーをのみますが、きょうはココアにします。",
            romaji: "Ii desu ne! Watashi wa burakku koohii o nomimasu ga, kyou wa kokoa ni shimasu.",
            id: "Bagus juga! Biasanya saya minum kopi hitam, tapi hari ini pilih cokelat panas saja.",
            audio: "いいですね！わたしはぶらっくこーひーをのみますが、きょうはここあにします。"
          },
          {
            speaker: "Hana",
            jp: "いいえらびかたですね！となりのショップでチョコレートもよくかいますよ。",
            romaji: "Ii erabikata desu ne! Tonari no shoppu de chokoreeto mo yoku kaimasu yo.",
            id: "Pilihan yang bagus! Di toko sebelah saya juga sering beli cokelat, lho.",
            audio: "いいえらびかたですね！となりのしょっぷでちょこれーともよくかいますよ。"
          }
        ]
      }
    ],
    phrases: [
      { jp: "さかながすきです", romaji: "Sakana ga suki desu", id: "Saya suka ikan", audio: "さかながすきです" },
      { jp: "わさびは、ちょっと…", romaji: "Wasabi wa, chotto...", id: "Kalau wasabi, agak kurang cocok… (penolakan halus)", audio: "わさびは、ちょっと" },
      { jp: "からいりょうりがだいすきです", romaji: "Karai ryouri ga daisuki desu", id: "Saya sangat suka makanan pedas", audio: "からいりょうりがだいすきです" },
      { jp: "ぶたにくはたべられません", romaji: "Butaniku wa taberaremasen", id: "Saya tidak bisa makan daging babi", audio: "ぶたにくはたべられません" },
      { jp: "ぶたにくやおさけははいっていますか？", romaji: "Butaniku ya osake wa haitte imasu ka?", id: "Apakah mengandung daging babi atau alkohol?", audio: "ぶたにくやおさけははいっていますか？" },
      { jp: "つめたいみずをおねがいします", romaji: "Tsumetai mizu o onegaishimasu", id: "Tolong air dingin", audio: "つめたいみずをおねがいします" },
      { jp: "あさごはんはパンとたまごです", romaji: "Asagohan wa pan to tamago desu", id: "Sarapan saya roti dan telur", audio: "あさごはんはぱんとたまごです" },
      { jp: "おいしそうですね！", romaji: "Oishisou desu ne!", id: "Kelihatannya enak sekali!", audio: "おいしそうですね！" }
    ],
    grammarNotes: [
      {
        title: "➊ Nが すきです / Nは すきじゃないです",
        formula: "Positif: N が すきです ／ Negatif: N は すきじゃないです（じゃありません）",
        explain: "Kata すき (suka) termasuk kata sifat-na, dan dalam kalimat selalu diikuti です. Objek yang disukai ditandai partikel が (bukan を!). Namun, pada kalimat negatif, karena makanan atau benda itu biasanya sudah menjadi topik pembicaraan sebelumnya, partikel が hampir selalu bergeser menjadi は: さかなはすきじゃないです. Untuk bertanya kesukaan, gunakan kata tanya なに: なにがすきですか？.",
        pitfall: "Banyak pemula menulis にくをすきです karena menyamakan 'suka' dengan kata kerja transitif bahasa Indonesia. Selalu gunakan が pada kalimat positif (にくがすきです) dan は pada kalimat negatif (にくはすきじゃないです).",
        table: [
          { col1: "Jenis Kalimat", col2: "Pola", col3: "Contoh" },
          { col1: "Positif", col2: "N が すきです", col3: "さかながすきです" },
          { col1: "Negatif (lisan)", col2: "N は すきじゃないです", col3: "にくはすきじゃないです" },
          { col1: "Negatif (formal)", col2: "N は すきじゃありません", col3: "にくはすきじゃありません" },
          { col1: "Pertanyaan", col2: "N（は）すきですか？ / なにがすきですか？", col3: "やさい、すきですか？" }
        ],
        examples: [
          { jp: "わたしはさかながすきです。にくはすきじゃないです。", romaji: "Watashi wa sakana ga suki desu. Niku wa suki janai desu.", id: "Saya suka ikan. Daging saya tidak suka.", audio: "わたしはさかながすきです。にくはすきじゃないです。" },
          { jp: "にほんのたべもの、なにがすきですか？", romaji: "Nihon no tabemono, nani ga suki desu ka?", id: "Makanan Jepang apa yang kamu suka?", audio: "にほんのたべもの、なにがすきですか？" },
          { jp: "てんぷらがすきです。", romaji: "Tempura ga suki desu.", id: "Saya suka tempura.", audio: "てんぷらがすきです。" }
        ]
      },
      {
        title: "➋ Nは ちょっと… (Penolakan Makanan Secara Halus)",
        formula: "(Makanan / Bahan) + は、ちょっと…",
        explain: "Secara harfiah ちょっと berarti 'sedikit'. Namun, dalam budaya komunikasi Jepang, menggantung kalimat dengan 〜は、ちょっと… berarti menyampaikan penolakan secara lembut ('agak kurang cocok / kurang bisa untuk saya') tanpa harus mengucapkan kata kasar seperti きらい (benci) atau だめ (tidak boleh). Nada suara yang melemah di akhir memberi sinyal halus agar lawan bicara tidak tersinggung.",
        pitfall: "Mengatakan きらいです secara langsung tentang makanan tradisional lawan bicara bisa membuat suasana makan bersama menjadi canggung. Biasakan memilih 〜は、ちょっと… atau あまりすきじゃないです agar hubungan kerja dan pertemanan tetap hangat.",
        examples: [
          { jp: "さしみは、ちょっと…", romaji: "Sashimi wa, chotto...", id: "Kalau sashimi, saya agak kurang bisa…", audio: "さしみは、ちょっと" },
          { jp: "うめぼしは、ちょっと… すっぱいですね。", romaji: "Umeboshi wa, chotto... suppai desu ne.", id: "Kalau umeboshi, agak kurang cocok… asam banget, ya.", audio: "うめぼしは、ちょっと。すっぱいですね。" },
          { jp: "あまいコーヒーは、ちょっと…", romaji: "Amai koohii wa, chotto...", id: "Kalau kopi manis, agak kurang suka…", audio: "あまいこーひーは、ちょっと" }
        ]
      },
      {
        title: "➌ V-ますか？ vs V-る？ (Menawarkan & Bertanya Keinginan)",
        formula: "Sopan: V-ますか？ ／ Santai (teman akrab): V-る？ (intonasi naik)",
        explain: "Bentuk berakhiran ます (seperti のみます) disebut マスけい dan dipakai kepada orang yang baru dikenal, senior, atau pelanggan. Adapun bentuk dasar di kamus (seperti のむ) disebut じしょけい—cukup naikkan intonasi akhirnya menjadi のむ？ untuk bertanya santai kepada teman akrab. Untuk menolak tawaran minuman tambahan secara halus (misalnya susu atau gula), gunakan いいえ、けっこうです. Bila menawarkan dua pilihan, gunakan (A) と (B)、どちらがいいですか？.",
        pitfall: "Jangan memakai bentuk kamus pendek seperti なに、のむ？ kepada atasan atau tamu! Simpan bentuk じしょけい hanya untuk teman dekat atau saat kamu sedang mendengarkan obrolan santai agar paham maksudnya.",
        table: [
          { col1: "Makna", col2: "Bentuk Sopan (マスけい)", col3: "Bentuk Kamus (じしょけい)" },
          { col1: "Minum", col2: "のみますか？", col3: "のむ？" },
          { col1: "Makan", col2: "たべますか？", col3: "たべる？" },
          { col1: "Pergi", col2: "いきますか？", col3: "いく？" }
        ],
        examples: [
          { jp: "おちゃ、のみますか？ — はい、おねがいします。", romaji: "Ocha, nomimasu ka? — Hai, onegaishimasu.", id: "Mau minum teh? — Ya, boleh.", audio: "おちゃ、のみますか？はい、おねがいします。" },
          { jp: "ミルクは？ — いいえ、けっこうです。", romaji: "Miruku wa? — Iie, kekkou desu.", id: "Pakai susu? — Tidak usah, terima kasih.", audio: "みるくは？いいえ、けっこうです。" },
          { jp: "なに、のむ？ — オレンジジュース！", romaji: "Nani, nomu? — Orenji juusu!", id: "Mau minum apa? (santai) — Jus jeruk!", audio: "なに、のむ？おれんじじゅーす！" }
        ]
      },
      {
        title: "➍ Nを V-ます (Menyatakan Fakta & Kebiasaan Makan)",
        formula: "(Makanan / Minuman) + を + (たべます / のみます)",
        explain: "Bentuk マスけい tidak hanya menyatakan keinginan, tetapi juga kebiasaan atau fakta sehari-hari seperti rutinitas sarapan. Objek dari kata kerja ditandai dengan partikel を (ditulis を tetapi selalu dibaca 'o'). Namun, dalam percakapan lisan yang santai terutama saat bertanya, partikel を sering dihilangkan—seperti なに、たべますか？.",
        pitfall: "Jangan membaca を sebagai 'wo' saat berbicara normal—cukup baca 'o'. Ingat pula urutan wajib Jepang: objek selalu diletakkan SEBELUM kata kerja (パンをたべます, bukan たべますパンを).",
        examples: [
          { jp: "あさごはんはシリアルをたべます。", romaji: "Asagohan wa shiriaru o tabemasu.", id: "Untuk sarapan saya makan sereal.", audio: "あさごはんはしりあるをたべます。" },
          { jp: "ごはんとみそしるをたべます。", romaji: "Gohan to misoshiru o tabemasu.", id: "Saya makan nasi dan sup miso.", audio: "ごはんとみそしるをたべます。" },
          { jp: "まいあさ、ジュースをのみます。", romaji: "Maiasa, juusu o nomimasu.", id: "Setiap pagi saya minum jus.", audio: "まいあさ、じゅーすをのみます。" }
        ]
      },
      {
        title: "➎ (Nは) V-ません / V-ないです (Kalimat Negatif Kata Kerja)",
        formula: "Baku sopan: V-ません ／ Percakapan lisan: V-ないです (partikel を sering jadi は)",
        explain: "Untuk mengubah kalimat kata kerja menjadi negatif, ubah 〜ます menjadi 〜ません (contoh: たべます → たべません). Dalam kalimat negatif, partikel objek を biasanya berubah menjadi は untuk menandai topik yang disangkal (あさごはんは、たべません). Di percakapan nyata sehari-hari, orang Jepang juga sangat sering memakai bentuk 〜ないです (dari bentuk negatif kamus たべない + です). Keduanya sama sopan dan sama maknanya, jadi biasakan mengenali keduanya saat mendengar!",
        pitfall: "Jangan menumpuk ません dan ないです sekaligus, atau lupa mengganti です! たべません sudah sopan tanpa です di belakangnya, sedangkan たべない wajib diikuti です agar tetap sopan.",
        table: [
          { col1: "Fungsi", col2: "Pola", col3: "Contoh" },
          { col1: "Positif", col2: "V-ます", col3: "シリアルをたべます。" },
          { col1: "Pertanyaan", col2: "V-ますか？", col3: "なに、たべますか？" },
          { col1: "Negatif baku", col2: "Nは V-ません", col3: "あさごはんは、たべません。" },
          { col1: "Negatif lisan", col2: "Nは V-ないです", col3: "あさごはんは、たべないです。" }
        ],
        examples: [
          { jp: "あさごはんは、たべません。", romaji: "Asagohan wa, tabemasen.", id: "Kalau sarapan, saya tidak makan.", audio: "あさごはんは、たべません。" },
          { jp: "わたしも、たべないです。コーヒーをのみます。", romaji: "Watashi mo, tabenai desu. Koohii o nomimasu.", id: "Saya juga tidak makan. Saya minum kopi saja.", audio: "わたしも、たべないです。こーひーをのみます。" },
          { jp: "おさけは、のみません。", romaji: "Osake wa, nomimasen.", id: "Kalau alkohol, saya tidak minum.", audio: "おさけは、のみません。" }
        ]
      },
      {
        title: "➏ いつも / よく V-ます · あまり V-ません (Frekuensi)",
        formula: "Positif: いつも / よく + V-ます ／ Negatif: あまり + V-ません（ないです）",
        explain: "Kata keterangan frekuensi selalu diletakkan sebelum kata kerja (boleh sebelum maupun sesudah objek: よくヨーグルトをたべます sama benarnya dengan ヨーグルトをよくたべます). Gunakan いつも untuk 'selalu / biasanya', よく untuk 'sering', ときどき untuk 'kadang-kadang', dan あまり untuk 'jarang / tidak begitu sering'.",
        pitfall: "Aturan emas yang sering terlewat: あまり WAJIB berpasangan dengan kalimat negatif (V-ません atau い-adjective くないです / な-adjective じゃないです)! Kalimat あまりたべます adalah salah; yang benar adalah あまりたべません.",
        table: [
          { col1: "Kata Frekuensi", col2: "Perkiraan", col3: "Pasangan Kalimat" },
          { col1: "いつも", col2: "100% / selalu, biasanya", col3: "Positif (V-ます)" },
          { col1: "よく", col2: "70–80% / sering", col3: "Positif (V-ます)" },
          { col1: "ときどき", col2: "30–50% / kadang-kadang", col3: "Positif (V-ます)" },
          { col1: "あまり", col2: "10% / jarang, tidak begitu", col3: "WAJIB Negatif (V-ません / ないです)" }
        ],
        examples: [
          { jp: "パンとたまごとヨーグルトをよくたべます。", romaji: "Pan to tamago to yooguruto o yoku tabemasu.", id: "Saya sering makan roti, telur, dan yogurt.", audio: "ぱんとたまごとよーぐるとをよくたべます。" },
          { jp: "たまごは、あまりたべません。", romaji: "Tamago wa, amari tabemasen.", id: "Kalau telur, saya jarang makan.", audio: "たまごは、あまりたべません。" },
          { jp: "あさ、いつもなにをのみますか？", romaji: "Asa, itsumo nani o nomimasu ka?", id: "Pagi hari, biasanya minum apa?", audio: "あさ、いつもなにをのみますか？" }
        ]
      }
    ],
    realWorldCards: [
      {
        title: "Postingan Foto Makanan & Komentar Singkat",
        kind: "Postingan SNS",
        layout: "sns",
        note: "Caption singkat makanan yang sering muncul di media sosial maupun grup chat kantor.",
        lines: [
          { tag: "Foto · Makan Siang", badge: "♥ 41", jp: "きょうのおひるごはんはてんぷらうどんです！さいこう！", romaji: "Kyou no ohirugohan wa tempura udon desu! Saikou!", id: "Makan siang hari ini udon tempura! Mantap banget!", audio: "きょうのおひるごはんはてんぷらうどんです！さいこう！" },
          { tag: "Komentar 1", jp: "ケンジ: おいしそう！どこのおみせですか？", romaji: "Kenji: Oishisou! Doko no omise desu ka?", id: "Kenji: Kelihatannya enak! Kedai yang mana?", audio: "おいしそう！どこのおみせですか？" },
          { tag: "Komentar 2", jp: "サト: からいですか？わたしもいってみたいです。", romaji: "Sato: Karai desu ka? Watashi mo itte mitai desu.", id: "Sato: Apakah pedas? Aku juga pengin coba.", audio: "からいですか？わたしもいってみたいです。" }
        ]
      }
    ],
    lifeTips: [
      {
        title: "Makanan Khas Jepang: さしみ, すし, てんぷら, うどん, そば, カレー",
        body: "さしみ adalah irisan ikan mentah segar yang disajikan cantik bersama hiasan lobak dan daun shiso. すし memadukan ikan/topping dengan nasi bercuka. てんぷら adalah lauk berbalut tepung tipis goreng renyah. Untuk mi: うどん tebal putih dari tepung terigu, sedangkan そば dari tepung gandum kuda—keduanya lazim dimakan dengan suara seruputan! Sementara itu, カレー Jepang bercita rasa gurih-manis dan lebih kental dari kari India."
      },
      {
        title: "Aneka どんぶり (Nasi Mangkuk Jepang)",
        body: "どんぶり adalah nasi hangat dalam mangkuk besar dengan lauk melimpah di atasnya—praktis, mengenyangkan, dan ramah kantong. Populer di Jepang: カツどん (irisan babi goreng renyah & telur; cek pantangan!), おやこどん (ayam & telur—disebut 'orang tua & anak'), かいせんどん (beragam ikan mentah segar), dan うなどん (belut panggang saus manis gurih)."
      },
      {
        title: "Makanan yang Sering Bikin Kaget: なっとう, うめぼし, しおから",
        body: "Tiga makanan khas yang sering menantang lidah pendatang baru: なっとう (kedelai fermentasi berbau khas dan bertekstur lengket berserat—bahkan banyak orang Kansai pun kurang menyukainya!), うめぼし (acar buah plum yang sangat asam dan asin), dan しおから (fermentasi cumi asin sebagai teman minum di izakaya). Kalau berhasil menyukai なっとう, orang Jepang pasti terkesan!"
      },
      {
        title: "にほんしゅ (Sake) & Catatan Halal di Jepang",
        body: "Kata おさけ bisa berarti minuman beralkohol secara umum maupun にほんしゅ (sake berbahan dasar beras dengan kadar alkohol 14–16%, berjenis じゅんまいしゅ atau ぎんじょうしゅ, manis あまくち atau kering からくち, diminum dingin れいしゅ atau hangat あつかん). Bagi pekerja Muslim, perhatikan banyak kaldu & bumbu memakai ぶたにく (babi), とんこつ, おさけ masak, atau みりん. Selalu tanyakan: ぶたにくやおさけははいっていますか？."
      },
      {
        title: "Budaya Sarapan Jepang & TKG (たまごかけごはん)",
        body: "Sarapan tradisional Jepang terdiri dari nasi, みそしる (sup miso diminum langsung dari mangkuk tanpa sendok!), ikan bakar, telur, rumput laut nori, dan なっとう—walau kini banyak juga yang memilih roti, yogurt, atau sandwich minimarket. Uniknya, di Jepang telur dicuci & disterilkan ketat sehingga aman dimakan mentah sebagai たまごかけごはん (nasi campur telur mentah & kecap asin, sering ditulis 'TKG' di menu)."
      }
    ],
    quiz: [
      {
        prompt: "Teman menawarkan wasabi, tetapi kamu kurang suka. Cara menolak yang paling halus agar suasana makan tetap nyaman adalah…",
        audio: "わさびは、ちょっと",
        options: [
          "わさび、だいきらいです！",
          "わさびは、ちょっと…",
          "わさび、おいしそう！",
          "わさびをおねがいします。"
        ],
        optionRomajis: [
          "Wasabi, daikirai desu!",
          "Wasabi wa, chotto...",
          "Wasabi, oishisou!",
          "Wasabi o onegaishimasu."
        ],
        answer: 1,
        explain: "Ungkapan 〜は、ちょっと… dengan nada menggantung melembutkan penolakan. だいきらいです terdengar terlalu kasar di depan teman makan."
      },
      {
        prompt: "Manakah kalimat dengan pasangan kata frekuensi dan bentuk kata kerja yang BENAR?",
        audio: "あさごはんは、あまりたべません",
        options: [
          "あさごはんは、あまりたべます。",
          "あさごはんは、あまりたべません。",
          "あさごはんは、よくたべません。",
          "あさごはんを、すきです。"
        ],
        optionRomajis: [
          "Asagohan wa, amari tabemasu.",
          "Asagohan wa, amari tabemasen.",
          "Asagohan wa, yoku tabemasen.",
          "Asagohan o, suki desu."
        ],
        answer: 1,
        explain: "Kata あまり (jarang) wajib berpasangan dengan bentuk negatif (V-ません atau V-ないです). よく dipakai untuk kalimat positif, dan すき memakai partikel が (bukan を)."
      },
      {
        prompt: "Saat ingin memastikan apakah sebuah sup ramen mengandung daging babi atau alkohol, pertanyaan yang tepat adalah…",
        audio: "ぶたにくやおさけははいっていますか",
        options: [
          "ぶたにくやおさけははいっていますか？",
          "ぶたにくはどこですか？",
          "おさけとみず、どちらがいいですか？",
          "あさごはんになにをたべますか？"
        ],
        optionRomajis: [
          "Butaniku ya osake wa haitte imasu ka?",
          "Butaniku wa doko desu ka?",
          "Osake to mizu, dochira ga ii desu ka?",
          "Asagohan ni nani o tabemasu ka?"
        ],
        answer: 0,
        explain: "はいっていますか？ artinya 'apakah terkandung di dalamnya?'. Pilihan lainnya menanyakan lokasi, memilih dua minuman, dan menanyakan kebiasaan sarapan."
      },
      {
        prompt: "Rekan kerja berkata: コーヒー、のみますか？ Kamu tidak ingin susu tambahan saat ditanya ミルクは？. Balasan sopan untuk menolak adalah…",
        audio: "いいえ、けっこうです",
        options: [
          "いいえ、けっこうです。",
          "はい、たべないです。",
          "みるくがすきです。",
          "あまりおねがいします。"
        ],
        optionRomajis: [
          "Iie, kekkou desu.",
          "Hai, tabenai desu.",
          "Miruku ga suki desu.",
          "Amari onegaishimasu."
        ],
        answer: 0,
        explain: "いいえ、けっこうです adalah cara sopan dan rapi untuk berkata 'tidak usah, terima kasih' ketika menolak tawaran makanan/minuman tambahan."
      },
      {
        prompt: "Dalam percakapan cepat di kantor, kamu mendengar teman berkata: わたしも、たべないです。 Makna dan nuansa bentuk tersebut adalah…",
        audio: "わたしも、たべないです",
        options: [
          "Saya akan makan sekarang (bentuk sangat formal)",
          "Saya juga tidak makan (setara dengan たべません, lazim dalam lisan)",
          "Saya sudah selesai makan kemarin",
          "Saya suka makanan manis"
        ],
        optionRomajis: [
          "Saya akan makan sekarang (bentuk sangat formal)",
          "Saya juga tidak makan (setara dengan たべません, lazim dalam lisan)",
          "Saya sudah selesai makan kemarin",
          "Saya suka makanan manis"
        ],
        answer: 1,
        explain: "V-ないです adalah bentuk negatif lisan yang artinya sama persis dengan V-ません (saya tidak makan). Sangat sering terdengar dalam percakapan sehari-hari di Jepang."
      },
      {
        prompt: "Lengkapi partikel yang benar untuk menyatakan kesukaan: わたしはさかな（　）すきです。でも、なっとう（　）すきじゃないです。",
        audio: "わたしはさかながすきです。でも、なっとうはすきじゃないです",
        options: [
          "を / に",
          "に / で",
          "が / は",
          "の / を"
        ],
        optionRomajis: [
          "o / ni",
          "ni / de",
          "ga / wa",
          "no / o"
        ],
        answer: 2,
        explain: "Bentuk positif すきです memakai partikel が (さかながすきです). Pada kalimat negatif atau kontras, partikel sering diganti menjadi は (なっとうはすきじゃないです)."
      },
      {
        prompt: "Kamu ingin mengatakan 'Saya sangat suka makanan pedas' dalam percakapan dengan rekan kerja. Kalimat yang paling tepat adalah…",
        audio: "からいりょうりがだいすきです",
        options: [
          "からいりょうりはちょっと…",
          "からいりょうりはあまりたべません。",
          "からいりょうりはたべられません。",
          "からいりょうりがだいすきです。"
        ],
        optionRomajis: [
          "Karai ryouri wa chotto...",
          "Karai ryouri wa amari tabemasen.",
          "Karai ryouri wa taberaremasen.",
          "Karai ryouri ga daisuki desu."
        ],
        answer: 3,
        explain: "だいすきです berarti 'sangat suka' dan memakai partikel が. Pilihan lain berarti agak kurang suka, jarang makan, dan tidak bisa makan."
      },
      {
        prompt: "Saat makan siang di kantin, kamu menawarkan kopi kepada teman sebaya yang sudah akrab dengan gaya SANTAI. Kalimat yang paling alami adalah…",
        audio: "こーひー、のむ",
        options: [
          "コーヒー、のむ？",
          "コーヒーをおめしあがりになりますか？",
          "コーヒーをください。",
          "コーヒーはちょっと…"
        ],
        optionRomajis: [
          "Koohii, nomu?",
          "Koohii o omeshiagari ni narimasu ka?",
          "Koohii o kudasai.",
          "Koohii wa chotto..."
        ],
        answer: 0,
        explain: "Ke teman sebaya yang akrab, gunakan bentuk kamus dengan intonasi naik: のむ？ (mau minum?). Untuk atasan atau rekan belum akrab, gunakan bentuk sopan のみますか？."
      },
      {
        prompt: "Di Jepang, kamu ingin menyatakan secara jelas bahwa kamu tidak bisa makan daging babi karena alasan agama/pantangan. Kalimat paling tegas dan jelas adalah…",
        audio: "ぶたにくはたべられません",
        options: [
          "ぶたにくがすきです。",
          "ぶたにくをください。",
          "ぶたにくはたべられません。",
          "ぶたにくはよくたべます。"
        ],
        optionRomajis: [
          "Butaniku ga suki desu.",
          "Butaniku o kudasai.",
          "Butaniku wa taberaremasen.",
          "Butaniku wa yoku tabemasu."
        ],
        answer: 2,
        explain: "ぶたにくはたべられません berarti 'saya tidak bisa makan daging babi' (lebih jelas daripada hanya すきじゃないです untuk pantangan/alergi agar staf restoran serius mengecek bahan)."
      },
      {
        prompt: "Rekanmu memposting foto makan siang di SNS bertuliskan: きょうのおひるごはんはてんぷらうどんです！さいこう！ Arti kata さいこう！ adalah…",
        audio: "てんぷらうどんです。さいこう",
        options: [
          "Terlalu pedas!",
          "Agak kurang segar",
          "Terlalu mahal",
          "Mantap banget / terbaik!"
        ],
        optionRomajis: ["", "", "", ""],
        answer: 3,
        explain: "さいこう！ berarti 'paling mantap / luar biasa enak', sangat sering muncul di komentar foto makanan di media sosial Jepang."
      },
      {
        prompt: "Melihat bekal buatan sendiri (おべんとう) milik teman yang tampak menggugah selera, komentar paling alami yang bisa kamu ucapkan adalah…",
        audio: "おいしそうですね",
        options: [
          "おやすみなさい。",
          "おいしそうですね！",
          "あまりたべません。",
          "いいえ、けっこうです。"
        ],
        optionRomajis: [
          "Oyasuminasai.",
          "Oishisou desu ne!",
          "Amari tabemasen.",
          "Iie, kekkou desu."
        ],
        answer: 1,
        explain: "おいしそうですね！ berarti 'kelihatannya enak sekali, ya!' — dipakai sebelum mencicipi hanya dari melihat tampilan atau foto makanan."
      },
      {
        prompt: "Manakah kalimat dengan pasangan kata frekuensi POSITIF yang BENAR?",
        audio: "あさごはんは、いつもぱんとたまごをたべます",
        options: [
          "あさごはんは、いつもたべません。",
          "あさごはんは、あまりたべます。",
          "あさごはんは、いつもパンとたまごをたべます。",
          "あさごはんは、じかんにたべます。"
        ],
        optionRomajis: [
          "Asagohan wa, itsumo tabemasen.",
          "Asagohan wa, amari tabemasu.",
          "Asagohan wa, itsumo pan to tamago o tabemasu.",
          "Asagohan wa, jikan ni tabemasu."
        ],
        answer: 2,
        explain: "Kata いつも (selalu) dan よく (sering) berpasangan dengan bentuk positif V-ます. Sementara itu あまり (jarang) wajib berpasangan dengan bentuk negatif V-ません."
      },
      {
        prompt: "Di antara makanan khas Jepang berikut, manakah yang terbuat dari kedelai fermentasi bertekstur lengket dan beraroma kuat?",
        audio: "なっとう",
        options: [
          "てんぷら",
          "うどん",
          "おやこどん",
          "なっとう"
        ],
        optionRomajis: [
          "Tenpura",
          "Udon",
          "Oyakodon",
          "Nattou"
        ],
        answer: 3,
        explain: "なっとう adalah kedelai fermentasi bertekstur lengket berserat yang populer untuk sarapan. てんぷら gorengan tepung, うどん mi tebal, dan おやこどん nasi mangkuk ayam-telur."
      },
      {
        prompt: "Jika kamu ingin memilih menu nasi mangkuk (どんぶり) yang berisi ayam dan telur (bukan daging babi), pilihan yang tepat adalah…",
        audio: "おやこどん",
        options: [
          "おやこどん",
          "カツどん",
          "ぶたどん",
          "しおから"
        ],
        optionRomajis: [
          "Oyakodon",
          "Katsudon",
          "Butadon",
          "Shiokara"
        ],
        answer: 0,
        explain: "おやこどん berisi ayam dan telur (perlu tetap cek bahan saus seperti mirin/alkohol bila ada pantangan). カツどん umumnya memakai daging babi goreng (tonkatsu)."
      },
      {
        prompt: "Kamu ingin memesan air putih dingin kepada rekan/staf saat istirahat makan siang. Kalimat yang tepat adalah…",
        audio: "つめたいみずをおねがいします",
        options: [
          "あついおさけをください。",
          "さかながすきです。",
          "つめたいみずをおねがいします。",
          "みずはちょっと…"
        ],
        optionRomajis: [
          "Atsui osake o kudasai.",
          "Sakana ga suki desu.",
          "Tsumetai mizu o onegaishimasu.",
          "Mizu wa chotto..."
        ],
        answer: 2,
        explain: "つめたい berarti dingin (untuk minuman/benda) dan みず berarti air putih. Jadi つめたいみずをおねがいします berarti 'tolong air putih dingin'."
      },
      {
        prompt: "Dalam sarapan tradisional Jepang, cara yang lazim untuk menikmati sup miso (みそしる) di mangkuk adalah…",
        audio: "みそしる",
        options: [
          "Dimakan memakai pisau dan garpu",
          "Dicampur dengan kopi susu hangat",
          "Ditunggu sampai dingin lalu dibekukan",
          "Diminum langsung dari mangkuk tanpa sendok"
        ],
        optionRomajis: ["", "", "", ""],
        answer: 3,
        explain: "Di Jepang, kuah みそしる lazim diminum langsung dari bibir mangkuk tanpa sendok, sementara isian tahunya atau rumput lautnya diambil dengan sumpit."
      },
      {
        prompt: "Lengkapi kalimat untuk menyatakan objek yang dimakan: わたしはよくカレー（　）たべます。",
        audio: "わたしはよくかれーをたべます",
        options: [
          "に",
          "を",
          "で",
          "から"
        ],
        optionRomajis: [
          "ni",
          "o",
          "de",
          "kara"
        ],
        answer: 1,
        explain: "Objek langsung dari kata kerja transitif seperti たべます (makan) dan のみます (minum) ditandai oleh partikel を (dibaca 'o')."
      },
      {
        prompt: "Di depan mesin penjual otomatis (じはんき) kantor, kamu mendengar teman berkata: おちゃ、よくのみます。 Arti kalimat tersebut adalah…",
        audio: "おちゃ、よくのみます",
        options: [
          "Saya sering minum teh (hijau)",
          "Saya tidak pernah minum teh",
          "Saya alergi terhadap teh",
          "Teh ini sangat mahal"
        ],
        optionRomajis: ["", "", "", ""],
        answer: 0,
        explain: "よく berarti 'sering' dan のみます berarti 'minum'. Dalam percakapan lisan, partikel を setelah おちゃ sering dihilangkan."
      },
      {
        prompt: "Makanan khas Jepang berupa irisan ikan mentah segar tanpa nasi bercuka disebut…",
        audio: "さしみ",
        options: [
          "すし",
          "うめぼし",
          "さしみ",
          "そば"
        ],
        optionRomajis: [
          "Sushi",
          "Umeboshi",
          "Sashimi",
          "Soba"
        ],
        answer: 2,
        explain: "さしみ adalah irisan ikan mentah segar saja (biasanya disajikan dengan lobak dan shiso). すし memadukan topping dengan nasi bercuka."
      },
      {
        prompt: "Sebelum mulai makan bersama rekan kerja di ruang istirahat, ungkapan sopan yang diucapkan di Jepang adalah…",
        audio: "いただきます",
        options: [
          "おやすみなさい。",
          "さようなら。",
          "おさきにしつれいします。",
          "いただきます。"
        ],
        optionRomajis: [
          "Oyasuminasai.",
          "Sayounara.",
          "Osaki ni shitsurei shimasu.",
          "Itadakimasu."
        ],
        answer: 3,
        explain: "いただきます adalah ucapan terima kasih sebelum makan sambil menangkupkan kedua telapak tangan secara singkat di depan dada."
      }
    ]
  };

  /* =========================================================================
   * BAB 6 — えだまめ2つください (Can-do 21–25)
   * ========================================================================= */
  L[6] = {
    dialogs: [
      {
        title: "Dialog 1 · Pesan di Fast Food (Makan di Tempat vs Bawa Pulang)",
        context: "Raka memesan paket burger di kedai cepat saji Jepang dan memilih ukuran minuman serta opsi bawa pulang.",
        note: "Di Jepang, pajak konsumsi makanan berbeda: makan di dalam kedai (てんない / おめしあがり) dikenai 10%, sedangkan bawa pulang (もちかえり) hanya 8%. Saat memesan, sebut dulu nama menu lalu ukuran atau versi panas/dinginnya.",
        lines: [
          {
            speaker: "Kasir",
            jp: "いらっしゃいませ！ごちゅうもんはおきまりですか？",
            romaji: "Irasshaimase! Gochuumon wa okimari desu ka?",
            id: "Selamat datang! Apakah sudah menentukan pesanan?",
            audio: "いらっしゃいませ！ごちゅうもんはおきまりですか？"
          },
          {
            speaker: "Raka",
            jp: "チーズバーガーのセットを1つおねがいします。",
            romaji: "Chiizubaagaa no setto o hitotsu onegaishimasu.",
            id: "Tolong satu paket burger keju.",
            audio: "ちーずばーがーのせっとをひとつおねがいします。"
          },
          {
            speaker: "Kasir",
            jp: "おのみものはなににしますか？",
            romaji: "Onomimono wa nani ni shimasu ka?",
            id: "Minumannya mau pilih apa?",
            audio: "おのみものはなににしますか？"
          },
          {
            speaker: "Raka",
            jp: "アイスコーヒー、おねがいします。",
            romaji: "Aisu koohii, onegaishimasu.",
            id: "Es kopi, tolong.",
            audio: "あいすこーひー、おねがいします。"
          },
          {
            speaker: "Kasir",
            jp: "サイズはいかがですか？",
            romaji: "Saizu wa ikaga desu ka?",
            id: "Ukurannya mau yang mana?",
            audio: "サイズはいかがですか？"
          },
          {
            speaker: "Raka",
            jp: "エム、おねがいします。",
            romaji: "Emu, onegaishimasu.",
            id: "Ukuran M, tolong.",
            audio: "えむ、おねがいします。"
          },
          {
            speaker: "Kasir",
            jp: "こちらでおめしあがりですか？もちかえりですか？",
            romaji: "Kochira de omeshiagari desu ka? Mochikaeri desu ka?",
            id: "Dimakan di sini atau dibawa pulang?",
            audio: "こちらでおめしあがりですか？もちかえりですか？"
          },
          {
            speaker: "Raka",
            jp: "もちかえりでおねがいします。",
            romaji: "Mochikaeri de onegaishimasu.",
            id: "Bawa pulang, tolong. (Pajak 8%!)",
            audio: "もちかえりでおねがいします。"
          }
        ]
      },
      {
        title: "Dialog 2 · Menentukan Menu Bersama & Memesan di Izakaya",
        context: "Raka, Yuki, dan Kenji makan malam santai bersama di sebuah izakaya sepulang kerja.",
        note: "Urutan hitungan selalu NAMA MENU dulu baru JUMLAH (えだまめ2つください, bukan 2つえだまめください). Untuk memutuskan pesanan masing-masing saat teman bertanya なににしますか？, pakai pola 〜にします.",
        lines: [
          {
            speaker: "Yuki",
            jp: "なににしますか？わたしはカレーにします。",
            romaji: "Nani ni shimasu ka? Watashi wa karee ni shimasu.",
            id: "Mau pilih apa? Saya pilih kari.",
            audio: "なににしますか？わたしはかれーにします。"
          },
          {
            speaker: "Kenji",
            jp: "じゃあ、わたしはからあげていしょくにします。",
            romaji: "Jaa, watashi wa karaage teishoku ni shimasu.",
            id: "Kalau begitu, saya pilih paket ayam goreng karaage.",
            audio: "じゃあ、わたしはからあげていしょくにします。"
          },
          {
            speaker: "Raka",
            jp: "わたしはうどんにします！あと、みんなでえだまめもたべましょう。",
            romaji: "Watashi wa udon ni shimasu! Ato, minna de edamame mo tabemashou.",
            id: "Saya pilih udon! Lalu, ayo makan edamame bareng juga.",
            audio: "わたしはうどんにします！あと、みんなでえだまめもたべましょう。"
          },
          {
            speaker: "Raka",
            jp: "すみません！ちゅうもんをおねがいします。",
            romaji: "Sumimasen! Chuumon o onegaishimasu.",
            id: "Permisi! Kami mau memesan.",
            audio: "すみません！ちゅうもんをおねがいします。"
          },
          {
            speaker: "Staf",
            jp: "はい、おうかがいします！",
            romaji: "Hai, oukagai shimasu!",
            id: "Ya, saya catat pesanannya!",
            audio: "はい、おうかがいします！"
          },
          {
            speaker: "Raka",
            jp: "えだまめ2つと、ウーロンちゃ3つ、おねがいします。",
            romaji: "Edamame futatsu to, uuroncha mittsu, onegaishimasu.",
            id: "Tolong 2 porsi edamame dan 3 gelas teh oolong.",
            audio: "えだまめふたつと、うーろんちゃみっつ、おねがいします。"
          }
        ]
      },
      {
        title: "Dialog 3 · Meminta Air, Piring Kecil, Bumbu, & Bayar",
        context: "Makanan untuk berbagi sudah tiba di meja. Raka meminta perlengkapan tambahan kepada staf lalu menyelesaikan pembayaran di kasir.",
        note: "Untuk menanyakan apakah suatu perlengkapan atau bumbu tersedia di restoran, cukup sebut barangnya diikuti (は) ありますか？. Di banyak izakaya dan restoran keluarga, setelah minta おかいけい staf akan menyerahkan struk kertas untuk dibawa dan dibayar di kasir dekat pintu.",
        lines: [
          {
            speaker: "Raka",
            jp: "すみません、マヨネーズ、ありますか？",
            romaji: "Sumimasen, mayoneezu, arimasu ka?",
            id: "Permisi, apakah ada mayones?",
            audio: "すみません、まよねーず、ありますか？"
          },
          {
            speaker: "Staf",
            jp: "はい、すぐおもちします。",
            romaji: "Hai, sugu omochi shimasu.",
            id: "Ya, segera saya antarkan.",
            audio: "はい、すぐおもちします。"
          },
          {
            speaker: "Raka",
            jp: "あと、とりざらとおしぼり、3つずつおねがいします。",
            romaji: "Ato, torizara to oshibori, mittsu zutsu onegaishimasu.",
            id: "Lalu, tolong piring kecil dan lap tangan basah masing-masing 3, ya.",
            audio: "あと、とりざらとおしぼり、みっつずつおねがいします。"
          },
          {
            speaker: "Yuki",
            jp: "おみずも2つください。",
            romaji: "Omizu mo futatsu kudasai.",
            id: "Boleh minta 2 gelas air putih juga.",
            audio: "おみずもふたつください。"
          },
          {
            speaker: "Staf",
            jp: "かしこまりました！",
            romaji: "Kashikomarimashita!",
            id: "Baik, siap!",
            audio: "かしこまりました！"
          },
          {
            speaker: "Raka",
            jp: "ごちそうさまでした！すみません、おかいけいおねがいします。",
            romaji: "Gochisousama deshita! Sumimasen, okaikei onegaishimasu.",
            id: "Terima kasih atas makanannya! Permisi, minta bon pembayarannya, ya.",
            audio: "ごちそうさまでした！すみません、おかいけいおねがいします。"
          }
        ]
      },
      {
        title: "Dialog 4 · Memilih Kedai dari Papan Nama & Beli Tiket Makan",
        context: "Raka dan Bima lapar saat pulang kerja. Mereka membaca beberapa papan nama kedai di dekat stasiun, lalu memilih kedai soba yang memakai mesin tiket makan (しょくけんき).",
        note: "Papan nama kedai di Jepang sering hanya berisi nama menu utama seperti ラーメン, そば, うどん, atau カレー. Di kedai yang memakai しょくけんき, beli tiket makan dulu di mesin dekat pintu, lalu serahkan tiket kepada staf. Jangan lupa meminta air putih atau lap tangan dengan おみずをおねがいします dan おしぼりをください.",
        lines: [
          {
            speaker: "Bima",
            jp: "ラカさん、おなかがすきましたね。あのかんばんは、なんのみせですか？",
            romaji: "Raka-san, onaka ga sukimashita ne. Ano kanban wa, nan no mise desu ka?",
            id: "Raka, perutku sudah lapar, ya. Papan nama di sana itu kedai apa?",
            audio: "ラカさん、おなかがすきましたね。あのかんばんは、なんのみせですか？"
          },
          {
            speaker: "Raka",
            jp: "あれは「そば」のみせですよ。となりは「カレー」のみせです。",
            romaji: "Are wa 'soba' no mise desu yo. Tonari wa 'karee' no mise desu.",
            id: "Itu kedai 'soba'. Sebelahnya kedai 'kari'.",
            audio: "あれは「そば」のみせですよ。となりは「カレー」のみせです。"
          },
          {
            speaker: "Bima",
            jp: "へえ、やすそうですね。そば、たべますか？",
            romaji: "Hee, yasusou desu ne. Soba, tabemasu ka?",
            id: "Wah, kelihatannya murah ya. Mau makan soba?",
            audio: "へえ、やすそうですね。そば、たべますか？"
          },
          {
            speaker: "Raka",
            jp: "はい、たべます！あのみせはどうですか？",
            romaji: "Hai, tabemasu! Ano mise wa dou desu ka?",
            id: "Ya, mau! Bagaimana kalau kedai itu?",
            audio: "はい、たべます！あのみせはどうですか？"
          },
          {
            speaker: "Bima",
            jp: "いいですね！でも、しょくけんきがありますね。まず、しょくけんをかいますね。",
            romaji: "Ii desu ne! Demo, shokukenki ga arimasu ne. Mazu, shokuken o kaimasu ne.",
            id: "Bagus juga! Tapi ada mesin tiket makan, ya. Kita beli tiket makan dulu, ya.",
            audio: "いいですね！でも、しょくけんきがありますね。まず、しょくけんをかいますね。"
          },
          {
            speaker: "Raka",
            jp: "そうですね。わたしは「ざるそば」にします。ビマさんは？",
            romaji: "Sou desu ne. Watashi wa 'zaru soba' ni shimasu. Bima-san wa?",
            id: "Betul. Saya pilih 'zaru soba'. Kalau Bima?",
            audio: "そうですね。わたしは「ざるそば」にします。ビマさんは？"
          },
          {
            speaker: "Bima",
            jp: "わたしは「てんぷらそば」にします！あと、おにぎりも1つかいます。",
            romaji: "Watashi wa 'tenpura soba' ni shimasu! Ato, onigiri mo hitotsu kaimasu.",
            id: "Saya pilih 'tempura soba'! Lalu, saya beli satu onigiri juga.",
            audio: "わたしは「てんぷらそば」にします！あと、おにぎりも1つかいます。"
          },
          {
            speaker: "Raka",
            jp: "すみません、おみずを2つおねがいします。",
            romaji: "Sumimasen, omizu o futatsu onegaishimasu.",
            id: "Permisi, tolong dua gelas air putih.",
            audio: "すみません、おみずを2つおねがいします。"
          },
          {
            speaker: "Staf",
            jp: "はい、どうぞ。しょくけんは、わたしにください。おしぼりもいりますか？",
            romaji: "Hai, douzo. Shokuken wa, watashi ni kudasai. Oshibori mo irimasu ka?",
            id: "Ya, silakan. Tiket makannya berikan kepada saya. Perlu lap tangan juga?",
            audio: "はい、どうぞ。しょくけんは、わたしにください。おしぼりもいりますか？"
          },
          {
            speaker: "Bima",
            jp: "はい、おしぼりを2つおねがいします。あと、とりざらもありますか？",
            romaji: "Hai, oshibori o futatsu onegaishimasu. Ato, torizara mo arimasu ka?",
            id: "Ya, tolong dua lap tangan. Lalu, apakah ada piring kecil juga?",
            audio: "はい、おしぼりを2つおねがいします。あと、とりざらもありますか？"
          },
          {
            speaker: "Staf",
            jp: "はい、ありますよ。すぐおもちしますね。",
            romaji: "Hai, arimasu yo. Sugu omochi shimasu ne.",
            id: "Ya, ada. Segera saya bawakan, ya.",
            audio: "はい、ありますよ。すぐおもちしますね。"
          }
        ]
      },
      {
        title: "Dialog 5 · Pesan Ramen di Mesin Tiket & Minta Tambah Nasi Tanpa Daun Bawang",
        context: "Raka dan Kenji makan siang di kedai ramen yang memakai mesin tiket makan (しょくけんき), lalu menyerahkan tiket kepada staf Watanabe sambil meminta porsi khusus.",
        note: "Kata しょくけんき (mesin tiket makan) sering terdengar cepat sebagai しょっけんき dalam percakapan sehari-hari. Setelah membeli tiket dan memberikannya kepada staf, Anda bisa menyesuaikan pesanan memakai akhiran 〜ぬき (tanpa ~, misalnya ねぎぬき) dan 〜おおめ (porsi lebih banyak, misalnya ごはんおおめ) atau 〜すくなめ (lebih sedikit).",
        lines: [
          {
            speaker: "Kenji",
            jp: "ラカさん、ここでしょっけんをかおう。しょうゆラーメンセット、おすすめだよ。",
            romaji: "Raka-san, koko de shokken o kaou. Shouyu raamen setto, osusume da yo.",
            id: "Raka, kita beli tiket makan di sini yuk. Paket ramen shoyu rekomendasinya, lho.",
            audio: "らかさん、ここでしょっけんをかおう。しょうゆらーめんせっと、おすすめだよ。"
          },
          {
            speaker: "Raka",
            jp: "いいですね！ごはんもつきますか？じゃあ、これにします。",
            romaji: "Ii desu ne! Gohan mo tsukimasu ka? Jaa, kore ni shimasu.",
            id: "Bagus! Dapat nasi juga? Kalau begitu saya pilih ini.",
            audio: "いいですね！ごはんもつきますか？じゃあ、これにします。"
          },
          {
            speaker: "Watanabe",
            jp: "いらっしゃいませ。しょっけん、おあずかりしますね。",
            romaji: "Irasshaimase. Shokken, oazukari shimasu ne.",
            id: "Selamat datang. Saya terima tiket makannya, ya.",
            audio: "いらっしゃいませ。しょっけん、おあずかりしますね。"
          },
          {
            speaker: "Raka",
            jp: "おねがいします。すみません、ごはんはおおめでいいですか？",
            romaji: "Onegaishimasu. Sumimasen, gohan wa oome de ii desu ka?",
            id: "Tolong ya. Maaf, boleh nasinya ditambah agak banyak?",
            audio: "おねがいします。すみません、ごはんはおおめでいいですか？"
          },
          {
            speaker: "Watanabe",
            jp: "はい、おおめはむりょうですよ。ほかにごきぼうはありますか？",
            romaji: "Hai, oome wa muryou desu yo. Hoka ni gokibou wa arimasu ka?",
            id: "Ya, tambah nasi gratis, lho. Ada permintaan lain?",
            audio: "はい、おおめはむりょうですよ。ほかにごきぼうはありますか？"
          },
          {
            speaker: "Raka",
            jp: "あと、ラーメンはねぎぬきでおねがいします！",
            romaji: "Ato, raamen wa neginuki de onegaishimasu!",
            id: "Lalu, tolong ramennya tanpa daun bawang, ya!",
            audio: "あと、らーめんはねぎぬきでおねがいします！"
          },
          {
            speaker: "Watanabe",
            jp: "かしこまりました。ごはんおおめ、ねぎぬきですね。しょうしょうおまちください。",
            romaji: "Kashikomarimashita. Gohan oome, neginuki desu ne. Shoushou omachi kudasai.",
            id: "Baik, dimengerti. Nasi banyak dan tanpa daun bawang, ya. Mohon tunggu sebentar.",
            audio: "かしこまりました。ごはんおおめ、ねぎぬきですね。しょうしょうおまちください。"
          }
        ]
      },
      {
        title: "Dialog 6 · Meminta Struk & Membagi Bayaran di Kasir Bersama Teman",
        context: "Selesai makan siang di kafe, Dina dan Fajar membayar di kasir yang dijaga Kobayashi. Mereka menanyakan pembayaran terpisah, metode kartu IC, dan meminta struk.",
        note: "Di kasir restoran Jepang, べつべつでおねがいします artinya tolong bayar terpisah (per orang), sedangkan いっしょにおねがいします untuk bayar digabung. Pada jam ramai, beberapa kedai lebih menyukai bayar digabung dulu lalu dibagi antarteman. Untuk meminta struk biasa gunakan レシート, bukan りょうしゅうしょ (kuitansi resmi bermerek perusahaan/kantor).",
        lines: [
          {
            speaker: "Dina",
            jp: "すみません、おかいけいをおねがいします。",
            romaji: "Sumimasen, okaikei o onegaishimasu.",
            id: "Permisi, kami mau bayar.",
            audio: "すみません、おかいけいをおねがいします。"
          },
          {
            speaker: "Kobayashi",
            jp: "ありがとうございます。おかいけいはごいっしょですか、べつべつですか？",
            romaji: "Arigatou gozaimasu. Okaikei wa goissho desu ka, betsubetsu desu ka?",
            id: "Terima kasih. Pembayarannya mau digabung atau terpisah?",
            audio: "ありがとうございます。おかいけいはごいっしょですか、べつべつですか？"
          },
          {
            speaker: "Fajar",
            jp: "べつべつでおねがいします。アイシーカードはつかえますか？",
            romaji: "Betsubetsu de onegaishimasu. Aishii kaado wa tsukaemasu ka?",
            id: "Tolong terpisah, ya. Apakah kartu IC bisa dipakai?",
            audio: "べつべつでおねがいします。あいしーかーどはつかえますか？"
          },
          {
            speaker: "Kobayashi",
            jp: "はい、つかえますよ。では、こちらへタッチをおねがいします。",
            romaji: "Hai, tsukaemasu yo. Dewa, kochira e tacchi o onegaishimasu.",
            id: "Ya, bisa dipakai. Kalau begitu, silakan tempelkan kartunya di sini.",
            audio: "はい、つかえますよ。では、こちらへたっちをおねがいします。"
          },
          {
            speaker: "Dina",
            jp: "わたしもカードで。あのう、レシートをいただけますか？",
            romaji: "Watashi mo kaado de. Anou, reshiito o itadakemasu ka?",
            id: "Saya juga pakai kartu. Anu, boleh saya minta struknya?",
            audio: "わたしもかーどで。あのう、れしーとをいただけますか？"
          },
          {
            speaker: "Kobayashi",
            jp: "はい、どうぞ。ありがとうございました！またおこしください。",
            romaji: "Hai, douzo. Arigatou gozaimashita! Mata okoshi kudasai.",
            id: "Ya, silakan. Terima kasih banyak! Silakan datang kembali.",
            audio: "はい、どうぞ。ありがとうございました！またおこしください。"
          }
        ]
      }
    ],
    phrases: [
      { jp: "これを1つください", romaji: "Kore o hitotsu kudasai", id: "Tolong yang ini satu", audio: "これをひとつください" },
      { jp: "えだまめ2つください", romaji: "Edamame futatsu kudasai", id: "Tolong edamame dua porsi", audio: "えだまめふたつください" },
      { jp: "わたしはカレーにします", romaji: "Watashi wa karee ni shimasu", id: "Saya putuskan pilih kari", audio: "わたしはかれーにします" },
      { jp: "てんないでたべます", romaji: "Tennai de tabemasu", id: "Makan di dalam toko (pajak 10%)", audio: "てんないでたべます" },
      { jp: "もちかえりでおねがいします", romaji: "Mochikaeri de onegaishimasu", id: "Bawa pulang / bungkus (pajak 8%)", audio: "もちかえりでおねがいします" },
      { jp: "おみずをください", romaji: "Omizu o kudasai", id: "Boleh minta air putih?", audio: "おみずをください" },
      { jp: "とりざらをおねがいします", romaji: "Torizara o onegaishimasu", id: "Tolong piring kecil untuk berbagi", audio: "とりざらをおねがいします" },
      { jp: "おかいけいおねがいします", romaji: "Okaikei onegaishimasu", id: "Minta bon / bayar di kasir, tolong", audio: "おかいけいおねがいします" }
    ],
    grammarNotes: [
      {
        title: "➊ N、おねがいします / N、ください",
        formula: "(Menu / Pilihan) + おねがいします ／ ください",
        explain: "Kedua pola ini dipakai untuk memesan sesuatu di restoran, kafe, atau minimarket. Sebutkan saja barang yang diinginkan lalu tambahkan ください atau おねがいします. Karena おねがいします bernuansa memohon bantuan seseorang, ia terdengar sedikit lebih sopan dan lembut daripada ください. Kamu juga dapat memakai pola ini untuk menjawab pertanyaan lanjutan kasir seperti ホット/アイス (panas/dingin), ukuran (S/M/L), atau pilihan もちかえり (bawa pulang).",
        pitfall: "Jangan menambahkan です di belakang ください atau おねがいします! Bentuk yang benar adalah コーヒー、おねがいします (tanpa です).",
        table: [
          { col1: "Situasi Kasir", col2: "Pertanyaan Staf", col3: "Contoh Jawaban" },
          { col1: "Suhu kopi", col2: "ホットですか？アイスですか？", col3: "アイス、おねがいします。" },
          { col1: "Ukuran gelas", col2: "サイズは？", col3: "エム、おねがいします。" },
          { col1: "Tempat makan", col2: "こちらでおめしあがりですか？", col3: "もちかえりでおねがいします。" }
        ],
        examples: [
          { jp: "ホットコーヒー、おねがいします。", romaji: "Hotto koohii, onegaishimasu.", id: "Tolong kopi panas.", audio: "ほっとこーひー、おねがいします。" },
          { jp: "ハンバーガーとコーラ、ください。", romaji: "Hanbaagaa to koora, kudasai.", id: "Tolong hamburger dan kola.", audio: "はんばーがーとこーら、ください。" },
          { jp: "これ、ください。", romaji: "Kore, kudasai.", id: "Saya pesan yang ini.", audio: "これ、ください。" }
        ]
      },
      {
        title: "➋ Nにします (Memutuskan Pilihan)",
        formula: "わたしは + (Menu) + にします ／ Tanya: なににしますか？",
        explain: "Pola 〜にします menyatakan bahwa kamu sudah membuat keputusan dari beberapa pilihan yang tersedia. Berasal dari kata kerja する (melakukan) yang diubah ke bentuk sopan します. Sangat berguna saat makan bersama teman dan tiba giliranmu memutuskan pesanan, atau saat staf menanyakan minuman dan ukuran yang kamu pilih.",
        pitfall: "Jangan tertukar dengan 〜になります (menjadi, dipakai untuk hal di luar keputusan kita atau perubahan otomatis) maupun 〜がすきです (menyatakan suka secara umum, belum tentu memesan itu hari ini).",
        examples: [
          { jp: "なににしますか？ — わたしはカレーにします。", romaji: "Nani ni shimasu ka? — Watashi wa karee ni shimasu.", id: "Mau pilih apa? — Saya pilih kari.", audio: "なににしますか？わたしはかれーにします。" },
          { jp: "のみものは？ — アイスコーヒーにします。", romaji: "Nomimono wa? — Aisu koohii ni shimasu.", id: "Minumannya? — Saya pilih es kopi.", audio: "のみものは？あいすこーひーにします。" },
          { jp: "じゃあ、からあげていしょくにします。", romaji: "Jaa, karaage teishoku ni shimasu.", id: "Kalau begitu, saya pilih paket ayam goreng.", audio: "じゃあ、からあげていしょくにします。" }
        ]
      },
      {
        title: "➌ N、(Jumlah) おねがいします / ください (Hitungan 1つ〜10つ)",
        formula: "(Menu) + (ひとつ / ふたつ / みっつ …) + おねがいします・ください",
        explain: "Saat memesan lebih dari satu porsi makanan atau minuman, gunakan hitungan benda umum 1つ〜10つ (bukan いち・に・さん!). Kelebihannya, hitungan ini berlaku untuk hampir semua porsi hidangan dan gelas tanpa perlu menghafal banyak satuan khusus. Pastikan urutan katanya selalu: NAMA BARANG dulu, baru JUMLAHNYA.",
        pitfall: "Pemula Indonesia hampir selalu mengucapkan ふたつコーヒーください karena menerjemahkan langsung 'dua kopi'. Di Jepang itu terdengar terbalik! Urutan yang benar selalu コーヒー2つ、おねがいします.",
        table: [
          { col1: "Jumlah", col2: "Hitungan Umum", col3: "Jumlah / Hitungan Umum" },
          { col1: "1つ", col2: "ひとつ", col3: "6つ → むっつ" },
          { col1: "2つ", col2: "ふたつ", col3: "7つ → ななつ" },
          { col1: "3つ", col2: "みっつ", col3: "8つ → やっつ" },
          { col1: "4つ", col2: "よっつ", col3: "9つ → ここのつ" },
          { col1: "5つ", col2: "いつつ", col3: "10 → とお ／ Tanya: いくつ" }
        ],
        examples: [
          { jp: "えだまめ2つ、ください。", romaji: "Edamame futatsu, kudasai.", id: "Tolong 2 porsi edamame.", audio: "えだまめふたつ、ください。" },
          { jp: "ウーロンちゃ1つと、からあげ3つ、おねがいします。", romaji: "Uuroncha hitotsu to, karaage mittsu, onegaishimasu.", id: "Tolong 1 teh oolong dan 3 porsi karaage.", audio: "うーろんちゃひとつと、からあげみっつ、おねがいします。" },
          { jp: "ホットコーヒー3つ、アイスコーヒー1つ、おねがいします。", romaji: "Hotto koohii mittsu, aisu koohii hitotsu, onegaishimasu.", id: "Tolong 3 kopi panas dan 1 es kopi.", audio: "ほっとこーひーみっつ、あいすこーひーひとつ、おねがいします。" }
        ]
      },
      {
        title: "➍ N (は) ありますか？ (Meminta Perlengkapan & Bumbu)",
        formula: "(Barang / Bumbu yang dibutuhkan) + (は) + ありますか？",
        explain: "Berasal dari kata kerja keberadaan ある (ada), pola ini dipakai di restoran untuk menanyakan ketersediaan barang mati seperti bumbu, tisu, piring kecil (とりざら), sendok, atau menu halal. Partikel は menjadikan barang itu sebagai topik pertanyaan, dan dalam percakapan nyata boleh dihilangkan agar terdengar lebih ringkas.",
        pitfall: "Gunakan ありますか hanya untuk benda mati dan makanan—jangan dipakai untuk orang atau hewan! Untuk menanyakan keberadaan staf/orang, gunakan いますか.",
        examples: [
          { jp: "マヨネーズ、ありますか？", romaji: "Mayoneezu, arimasu ka?", id: "Apakah ada mayones?", audio: "まよねーず、ありますか？" },
          { jp: "とりざら、ありますか？ — はい、おもちします。", romaji: "Torizara, arimasu ka? — Hai, omochi shimasu.", id: "Apakah ada piring kecil? — Ya, saya antarkan.", audio: "とりざら、ありますか？はい、おもちします。" },
          { jp: "フォークはありますか？", romaji: "Fooku wa arimasu ka?", id: "Apakah ada garpu?", audio: "ふぉーくはありますか？" }
        ]
      }
    ],
    realWorldCards: [
      {
        title: "Menu Fast Food & Harga Modern (2025–2026)",
        kind: "Menu Kedai",
        layout: "menu",
        keepKanji: true,
        note: "Kisaran harga restoran cepat saji terkini di Jepang. Ingat aturan pajak konsumsi: 店内[てんない] (makan di tempat) 10% vs 持[も]ち帰[かえ]り (bawa pulang) 8%.",
        lines: [
          { tag: "Paket", badge: "¥780", jp: "チーズバーガーセット（ポテト＋ドリンク）", romaji: "Chiizubaagaa setto", id: "Paket burger keju + kentang goreng + minuman", audio: "ちーずばーがーせっと、ななひゃくはちじゅうえん" },
          { tag: "Satuan", badge: "¥440", jp: "てりやきバーガー", romaji: "Teriyaki baagaa", id: "Burger saus teriyaki", audio: "てりやきばーがー、よんひゃくよんじゅうえん" },
          { tag: "Lauk", badge: "¥350", jp: "チキンナゲット（5ピース）", romaji: "Chikin nagetto", id: "Nugget ayam isi 5", audio: "ちきんなげっと、さんびゃくごじゅうえん" },
          { tag: "Minum", badge: "¥220", jp: "アイスコーヒー（M）", romaji: "Aisu koohii", id: "Es kopi ukuran sedang", audio: "あいすこーひー、にひゃくにじゅうえん" },
          { tag: "Pajak", badge: "8% / 10%", jp: "持[も]ち帰[かえ]り 8% ／ 店内[てんない] 10%", romaji: "Mochikaeri 8% / Tennai 10%", id: "Bawa pulang kena pajak 8%, makan di dalam kena 10%", audio: "もちかえりはちぱーせんと、てんないじゅっぱーせんと" }
        ]
      },
      {
        title: "Papan Jenis Kedai (看板[かんばん])",
        kind: "Rambu Jalan",
        layout: "signs",
        keepKanji: true,
        note: "Khusus papan kedai tetap memakai Kanji + furigana agar langsung familiar saat dilihat di Jepang!",
        lines: [
          { tag: "Mi", jp: "ラーメン", romaji: "Raamen", id: "Kedai ramen", audio: "らーめん" },
          { tag: "Paket Nasi", jp: "定食[ていしょく]", romaji: "Teishoku", id: "Paket nasi + lauk + sup miso", audio: "ていしょく" },
          { tag: "Malam", jp: "居酒屋[いざかや]", romaji: "Izakaya", id: "Kedai makan & minum gaya Jepang", audio: "いざかや" },
          { tag: "Sushi", jp: "回転寿司[かいてんずし]", romaji: "Kaitenzushi", id: "Restoran sushi berjalan (sering pakai tablet)", audio: "かいてんずし" },
          { tag: "Mi Tradisional", jp: "うどん・そば", romaji: "Udon / Soba", id: "Kedai udon & soba", audio: "うどん、そば" },
          { tag: "Minum", jp: "カフェ", romaji: "Kafe", id: "Kafe kopi & roti", audio: "かふぇ" }
        ]
      }
    ],
    lifeTips: [
      {
        title: "Restoran Burger Khas Jepang & Pajak 8% vs 10%",
        body: "Selain jaringan internasional, Jepang punya jaringan lokal populer seperti モスバーガー dan フレッシュネスバーガー. Ada pula menu unik Jepang: てりやきバーガー, つきみバーガー (pakai telur mata sapi), dan ライスバーガー (pengganti roti dari nasi!). Ingat saat kasir bertanya makan di sini atau bungkus: pajak makan di tempat 10%, sedangkan bawa pulang (もちかえり) 8%."
      },
      {
        title: "Mesin Tiket Makan (しょっけんき) & Pemesanan Tablet",
        body: "Kedai ramen, gyudon, dan soba banyak memakai しょっけんき dekat pintu masuk: masukkan uang, tekan menu, ambil tiket & kembalian, lalu serahkan tiket ke staf. Sebagian mesin tidak menerima pecahan besar ¥5.000/¥10.000 (minta tukar ke staf), namun mesin modern kini makin banyak mendukung pembayaran elektronik. Di restoran keluarga dan sushi berjalan, pesanan juga sering lewat tablet meja."
      },
      {
        title: "Alur Makan di いざかや (Izakaya)",
        body: "いざかや cocok untuk makan malam santai bersama karena pilihan menunya beragam dan ramah kantong. Alur umumnya: (1) sebut jumlah orang di pintu masuk, (2) pesan minuman dulu saat baru duduk, (3) pesan makanan sambil menunggu minuman tiba, (4) panggil staf atau tekan tablet setiap mau tambah pesanan, lalu (5) minta bon (おかいけい) dan bayar di kasir dekat pintu keluar."
      },
      {
        title: "Tentang からあげ & おつまみ (Camilan Pendamping)",
        body: "からあげ biasanya merujuk pada ayam goreng tepung tipis tanpa tulang bagian paha yang dibumbui kecap asin, bawang putih, dan jahe—lazim diberi perasan lemon atau mayones! Kalau memakai bahan lain, namanya disebut (contoh: タコのからあげ). Adapun おつまみ adalah lauk porsi kecil untuk berbagi di meja, misalnya えだまめ (kedelai muda rebus bersemprot garam)."
      },
      {
        title: "Budaya Memesan Bir di いざかや",
        body: "Di Jepang, banyak rombongan memulai acara makan malam di izakaya dengan bir untuk bersulang pertama (かんぱい). Jenis yang umum adalah びんビール (botol + gelas kecil, praktis buat berbagi) dan なまビール (bir keran segar ukuran だい / ちゅう / しょう; memesan 'ちゅうなま' artinya ukuran sedang ±350–500ml). Bagi yang tidak minum alkohol, pesan saja ウーロンちゃ atau ソフトドリンク tanpa sungkan!"
      },
      {
        title: "おしぼり & Air Putih Gratis",
        body: "Hampir semua restoran di Jepang langsung memberikan おしぼり (lap basah pembersih tangan) dan segelas air putih atau teh dingin gratis saat kamu duduk—jadi tidak perlu khawatir ada biaya tersembunyi. Di beberapa kedai cepat saji atau kedai ramen modern, gelas air dan tisu disediakan di sudut self-service."
      }
    ],
    quiz: [
      {
        prompt: "Kasir fast food bertanya: こちらでおめしあがりですか？ Kamu ingin membungkusnya untuk dimakan di rumah agar kena pajak 8%. Jawaban tepat adalah…",
        audio: "もちかえりでおねがいします",
        options: [
          "はい、10%ですね。",
          "もちかえりでおねがいします。",
          "とりざらをください。",
          "わたしはカレーにします。"
        ],
        optionRomajis: [
          "Hai, juppaasento desu ne.",
          "Mochikaeri de onegaishimasu.",
          "Torizara o kudasai.",
          "Watashi wa karee ni shimasu."
        ],
        answer: 1,
        explain: "もちかえり berarti bawa pulang/bungkus dengan pajak konsumsi 8%. Makan di dalam kedai (てんない) kena pajak 10%. とりざら adalah piring kecil berbagi."
      },
      {
        prompt: "Urutan kalimat yang BENAR saat memesan 'tolong 3 porsi edamame' adalah…",
        audio: "えだまめみっつください",
        options: [
          "3つえだまめください。",
          "えだまめ3つ、ください。",
          "えだまめさん、ください。",
          "えだまめがすきです。"
        ],
        optionRomajis: [
          "Mittsu edamame kudasai.",
          "Edamame mittsu, kudasai.",
          "Edamame-san, kudasai.",
          "Edamame ga suki desu."
        ],
        answer: 1,
        explain: "Dalam bahasa Jepang, sebutkan nama menu dulu baru jumlahnya: えだまめ3つ (みっつ), ください. Jangan menaruh angka di depan nama barang atau memakai hitungan biasa さん untuk porsi makanan."
      },
      {
        prompt: "Kamu ingin meminta piring kecil untuk berbagi lauk di meja dengan rekan kerja. Kalimat paling pas adalah…",
        audio: "すみません、とりざら、ありますか",
        options: [
          "すみません、とりざら、いますか？",
          "すみません、とりざら、ありますか？",
          "とりざらにします。",
          "とりざらはちょっと…"
        ],
        optionRomajis: [
          "Sumimasen, torizara, imasu ka?",
          "Sumimasen, torizara, arimasu ka?",
          "Torizara ni shimasu.",
          "Torizara wa chotto..."
        ],
        answer: 1,
        explain: "Untuk menanyakan ketersediaan benda mati di restoran, gunakan ありますか？. いますか hanya untuk makhluk hidup (orang/hewan), dan 〜にします berarti memilih menu makanan."
      },
      {
        prompt: "Kamu melihat papan kedai bertuliskan ていしょく di dekat stasiun. Tempat itu umumnya menjual…",
        audio: "ていしょく",
        options: [
          "Khusus kopi dan kue manis",
          "Paket nasi lengkap dengan lauk utama dan sup miso",
          "Perlengkapan kantor dan alat tulis",
          "Minuman ringan botol di minimarket"
        ],
        optionRomajis: [
          "Khusus kopi dan kue manis",
          "Paket nasi lengkap dengan lauk utama dan sup miso",
          "Perlengkapan kantor dan alat tulis",
          "Minuman ringan botol di minimarket"
        ],
        answer: 1,
        explain: "ていしょく adalah menu paket khas Jepang berisi nasi, lauk utama, sup miso, dan lauk pendamping kecil. Kopi & kue ada di カフェ."
      },
      {
        prompt: "Di kedai ramen yang memakai mesin しょっけんき, alur pemesanan yang benar adalah…",
        audio: "しょっけんき",
        options: [
          "Makan dulu baru bayar keesokan harinya",
          "Pilih & bayar di mesin tiket dekat pintu, lalu serahkan tiket ke staf",
          "Tunggu staf membawa buku menu bahasa Indonesia",
          "Tulis pesanan di kartu nama lalu tempel di dinding"
        ],
        optionRomajis: [
          "Makan dulu baru bayar keesokan harinya",
          "Pilih & bayar di mesin tiket dekat pintu, lalu serahkan tiket ke staf",
          "Tunggu staf membawa buku menu bahasa Indonesia",
          "Tulis pesanan di kartu nama lalu tempel di dinding"
        ],
        answer: 1,
        explain: "しょっけんき adalah mesin penjual tiket makan. Bayar di mesin dulu (gunakan uang kecil atau pembayaran elektronik), ambil tiketnya, lalu berikan kepada staf."
      },
      {
        prompt: "Rekan kerja bertanya: なににしますか？ Kamu memutuskan untuk memilih kari. Kalimat paling alami dalam bahasa Jepang adalah…",
        audio: "わたしはかれーにします",
        options: [
          "わたしはカレーにします。",
          "わたしはカレーがすんでいます。",
          "わたしはカレーからきました。",
          "わたしはカレーではありません。"
        ],
        optionRomajis: [
          "Watashi wa karee ni shimasu.",
          "Watashi wa karee ga sunde imasu.",
          "Watashi wa karee kara kimashita.",
          "Watashi wa karee dewa arimasen."
        ],
        answer: 0,
        explain: "Pola (Menu) + にします dipakai saat memutuskan pilihan di restoran atau kafe ('saya pilih kari')."
      },
      {
        prompt: "Sebutan hitungan umum (ひとつ〜ここのつ) yang BENAR untuk memesan 2 porsi kentang goreng adalah…",
        audio: "ふたつ",
        options: [
          "ひとつ",
          "よっつ",
          "ふたつ",
          "ななつ"
        ],
        optionRomajis: [
          "hitotsu",
          "yottsu",
          "futatsu",
          "nanatsu"
        ],
        answer: 2,
        explain: "Urutan hitungan benda/porsi: ひとつ (1), ふたつ (2), みっつ (3), よっつ (4), いつつ (5), むっつ (6), ななつ (7), やっつ (8), ここのつ (9)."
      },
      {
        prompt: "Kamu ingin makan burger langsung di dalam restoran cepat saji (pajak konsumsi 10%). Jawaban yang tepat saat kasir bertanya こちらでおめしあがりですか？ adalah…",
        audio: "はい、てんないでたべます",
        options: [
          "いいえ、もちかえりです。",
          "とりざらをおねがいします。",
          "おかいけいおねがいします。",
          "はい、てんないでたべます。"
        ],
        optionRomajis: [
          "Iie, mochikaeri desu.",
          "Torizara o onegaishimasu.",
          "Okaikei onegaishimasu.",
          "Hai, tennai de tabemasu."
        ],
        answer: 3,
        explain: "てんない berarti 'di dalam toko' (makan di tempat, kena pajak 10%). もちかえり / テイクアウト berarti bawa pulang (pajak 8%)."
      },
      {
        prompt: "Selesai makan malam bersama di izakaya, kamu ingin memanggil staf untuk membayar tagihan. Ungkapan yang tepat adalah…",
        audio: "すみません、おかいけいおねがいします",
        options: [
          "すみません、おかいけいおねがいします。",
          "すみません、はじめまして。",
          "すみません、いらっしゃいませ。",
          "すみません、おさきにしつれいします。"
        ],
        optionRomajis: [
          "Sumimasen, okaikei onegaishimasu.",
          "Sumimasen, hajimemashite.",
          "Sumimasen, irasshaimase.",
          "Sumimasen, osaki ni shitsurei shimasu."
        ],
        answer: 0,
        explain: "おかいけいおねがいします adalah ungkapan baku untuk meminta tagihan/membayar di restoran. いらっしゃいませ diucapkan oleh staf toko, bukan pelanggan."
      },
      {
        prompt: "Di papan menu fast food tertulis たんぴん dan セット. Perbedaan arti kedua istilah tersebut adalah…",
        audio: "たんぴん、せっと",
        options: [
          "たんぴん untuk bawa pulang, セット untuk makan di tempat",
          "たんぴん berarti minuman dingin, セット berarti minuman panas",
          "たんぴん berarti pesan satuan, セット berarti paket hemat (burger + kentang + minum)",
          "たんぴん berarti ukuran besar, セット berarti ukuran kecil"
        ],
        optionRomajis: ["", "", "", ""],
        answer: 2,
        explain: "たんぴん merujuk pada menu satuan (burger saja), sedangkan セット adalah paket lengkap biasanya berisi burger, kentang goreng, dan minuman."
      },
      {
        prompt: "Kamu ingin memesan 1 buah paket burger keju sambil menunjuk gambar di kasir. Kalimat singkat yang paling pas adalah…",
        audio: "これをひとつください",
        options: [
          "ここはひとつです。",
          "これはいくらですか？",
          "これはもちかえりません。",
          "これをひとつください。"
        ],
        optionRomajis: [
          "Koko wa hitotsu desu.",
          "Kore wa ikura desu ka?",
          "Kore wa mochikaerimasen.",
          "Kore o hitotsu kudasai."
        ],
        answer: 3,
        explain: "これをひとつください berarti 'tolong yang ini satu'. Jika memesan lebih dari satu tinggal ganti jumlahnya (ふたつ, みっつ, dst.)."
      },
      {
        prompt: "Menu izakaya berupa ayam goreng Jepang tanpa tulang yang biasa disajikan dengan perasan lemon atau mayones disebut…",
        audio: "からあげ",
        options: [
          "からあげ",
          "えだまめ",
          "やきとり",
          "ウーロンちゃ"
        ],
        optionRomajis: [
          "Karaage",
          "Edamame",
          "Yakitori",
          "Uuron-cha"
        ],
        answer: 0,
        explain: "からあげ adalah ayam goreng tepung tipis khas Jepang. えだまめ adalah kedelai rebus, やきとり adalah sate ayam, dan ウーロンちゃ adalah teh oolong."
      },
      {
        prompt: "Kamu ingin bertanya 'berapa porsi/buah?' saat memesan camilan untuk berbagi bersama teman. Kata tanya yang tepat adalah…",
        audio: "いくつにしますか",
        options: [
          "なんさいにしますか？",
          "だれにしますか？",
          "いくつにしますか？",
          "どこにしますか？"
        ],
        optionRomajis: [
          "Nansai ni shimasu ka?",
          "Dare ni shimasu ka?",
          "Ikutsu ni shimasu ka?",
          "Doko ni shimasu ka?"
        ],
        answer: 2,
        explain: "いくつ adalah kata tanya jumlah untuk sistem hitungan ひとつ, ふたつ, みっつ… (berbeda dengan なんさい yang menanyakan umur)."
      },
      {
        prompt: "Saat baru duduk di restoran Jepang, staf biasanya langsung memberikan lap basah pembersih tangan dan segelas air putih gratis. Lap basah tersebut disebut…",
        audio: "おしぼり",
        options: [
          "しょっけんき",
          "ていしょく",
          "おつまみ",
          "おしぼり"
        ],
        optionRomajis: [
          "Shokkenki",
          "Teishoku",
          "Otsumami",
          "Oshibori"
        ],
        answer: 3,
        explain: "おしぼり adalah handuk kecil/lap basah pembersih tangan yang diberikan gratis saat masuk restoran di Jepang."
      },
      {
        prompt: "Di kedai ramen, kamu tidak suka daun bawang sehingga ingin memesan tanpa daun bawang. Di papan menu/percakapan kamu bisa menambahkan permintaan seperti…",
        audio: "ねぎぬきでおねがいします",
        options: [
          "ねぎぬきでおねがいします。",
          "ねぎひとつください。",
          "ねぎはどこにすんでいますか？",
          "ねぎはなんさいですか？"
        ],
        optionRomajis: [
          "Negi-nuki de onegaishimasu.",
          "Negi hitotsu kudasai.",
          "Negi wa doko ni sunde imasu ka?",
          "Negi wa nansai desu ka?"
        ],
        answer: 0,
        explain: "Akhiran ぬき berarti 'tanpa', jadi ねぎぬきでおねがいします meminta pesanan disajikan tanpa daun bawang (ねぎ)."
      },
      {
        prompt: "Kamu dan temanmu makan siang di kafe lalu ingin membayar masing-masing secara terpisah. Frasa kasir yang paling tepat adalah…",
        audio: "べつべつでおねがいします",
        options: [
          "ぜんぶおねがいします。",
          "てんないでおねがいします。",
          "べつべつでおねがいします。",
          "おおもりでおねがいします。"
        ],
        optionRomajis: [
          "Zenbu onegaishimasu.",
          "Tennai de onegaishimasu.",
          "Betsubetsu de onegaishimasu.",
          "Oomori de onegaishimasu."
        ],
        answer: 2,
        explain: "べつべつ berarti 'terpisah masing-masing'. Jika ingin membayar jadi satu (disatukan), gunakan いっしょに."
      },
      {
        prompt: "Kamu melihat papan kedai bertuliskan かいてんずし di dekat stasiun. Pengalaman makan khas di tempat itu adalah…",
        audio: "かいてんずし",
        options: [
          "Kedai kopi tanpa kursi",
          "Restoran mi soba berdiri",
          "Toko buku bekas dan alat tulis",
          "Restoran sushi dengan ban berjalan (sering pakai tablet)"
        ],
        optionRomajis: ["", "", "", ""],
        answer: 3,
        explain: "かいてんずし berarti sushi berjalan/berputar, tempat pelanggan bisa mengambil piring sushi atau memesan lewat tablet layar sentuh."
      },
      {
        prompt: "Di izakaya, staf menyapamu dengan ramah saat kamu masuk: いらっしゃいませ！ Artinya adalah…",
        audio: "いらっしゃいませ",
        options: [
          "Selamat datang (di toko/restoran)",
          "Terima kasih sudah menunggu",
          "Permisi pulang duluan",
          "Pajak makan di tempat sepuluh persen"
        ],
        optionRomajis: ["", "", "", ""],
        answer: 0,
        explain: "いらっしゃいませ adalah sapaan baku staf toko atau restoran saat pelanggan masuk; pelanggan cukup mengangguk kecil atau langsung menyebut jumlah orang."
      },
      {
        prompt: "Hal penting yang perlu diperhatikan saat memakai mesin tiket makan (しょっけんき) di kedai ramen atau gyudon adalah…",
        audio: "しょっけんきはこぜにをつかいます",
        options: [
          "Semua mesin hanya menerima kartu kredit luar negeri",
          "Mesin berada di kamar mandi belakang",
          "Sebagian mesin tidak menerima uang kertas pecahan besar",
          "Kamu harus menelepon manajer sebelum menekan tombol"
        ],
        optionRomajis: ["", "", "", ""],
        answer: 2,
        explain: "Banyak しょっけんき tidak menerima uang pecahan besar (5.000/10.000 yen), jadi siapkan uang kecil, koin, atau kartu IC/QR bila tersedia."
      },
      {
        prompt: "Menu paket unik di jaringan restoran burger Jepang yang mengganti roti burger dengan nasi disebut…",
        audio: "らいすばーがー",
        options: [
          "チーズバーガー",
          "フィッシュバーガー",
          "アップルパイ",
          "ライスバーガー"
        ],
        optionRomajis: [
          "Chiizu baagaa",
          "Fisshu baagaa",
          "Appuru pai",
          "Raisu baagaa"
        ],
        answer: 3,
        explain: "ライスバーガー memakai nasi padat sebagai pengganti roti burger, menu populer khas jaringan lokal seperti モスバーガー."
      }
    ]
  };
})(window);
