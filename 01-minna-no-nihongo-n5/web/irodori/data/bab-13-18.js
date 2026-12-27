/* Irodori A1 (にゅうもん) — Gelombang 3: Topik 7–9 · Bab 13–18 · Can-do 52–79
 * Adaptasi orisinal berbahasa Indonesia untuk situasi hidup & kerja di Jepang modern (2025–2026).
 * Mode percakapan Kana murni: 100% Hiragana & Katakana (0 Kanji), pengecualian hanya untuk kartu
 * papan/rambu nyata bertanda keepKanji: true dengan furigana wajib. Audio kana murni, romaji & arti lengkap.
 */
(function (root) {
  "use strict";

  const L = (root.MNN_IRODORI_A1_LESSONS = root.MNN_IRODORI_A1_LESSONS || {});

  /* =========================================================================
   * BAB 13 — このバスは くうこうに いきますか？ / なんばんせんですか？ (Can-do 52–56)
   * ========================================================================= */
  L[13] = {
    dialogs: [
      {
        title: "Dialog 1 · Tanya Peron & Tujuan Kereta di Stasiun",
        context: "Bima sedang transit di stasiun besar pada pagi hari dan memastikan kepada petugas apakah kereta di peron depan menuju Shinjuku serta jalur mana yang benar.",
        note: "Gunakan pola この + (kendaraan) は (tempat) にいきますか？ untuk mengecek tujuan. Di stasiun Jepang, imbuhan いき setelah nama kota berarti 'jurusan ...', dan imbuhan せん setelah nomor berarti 'peron nomor ...'. Saat keluar area gerbang tidak perlu dilakukan, petugas sering menjawab でなくていいです (tidak perlu keluar).",
        lines: [
          {
            speaker: "Bima",
            jp: "すみません。このでんしゃは、しんじゅくにいきますか？",
            romaji: "Sumimasen. Kono densha wa, Shinjuku ni ikimasu ka?",
            id: "Permisi. Apakah kereta ini pergi ke Shinjuku?",
            audio: "すみません。このでんしゃは、しんじゅくにいきますか？"
          },
          {
            speaker: "Petugas",
            jp: "いいえ、これはうえのいきです。しんじゅくいきは、4ばんせんですよ。",
            romaji: "Iie, kore wa Ueno-iki desu. Shinjuku-iki wa, yonban-sen desu yo.",
            id: "Tidak, ini jurusan Ueno. Kereta jurusan Shinjuku ada di peron nomor 4.",
            audio: "いいえ、これはうえのいきです。しんじゅくいきは、よんばんせんですよ。"
          },
          {
            speaker: "Bima",
            jp: "4ばんせんは、どこですか？かいさつをでますか？",
            romaji: "Yonban-sen wa, doko desu ka? Kaisatsu o demasu ka?",
            id: "Peron nomor 4 ada di sebelah mana? Apakah harus keluar dari gerbang tiket?",
            audio: "よんばんせんは、どこですか？かいさつをでますか？"
          },
          {
            speaker: "Petugas",
            jp: "いいえ、でなくていいです。あのかいだんをのぼって、みぎへいってください。",
            romaji: "Iie, denakute ii desu. Ano kaidan o nobotte, migi e itte kudasai.",
            id: "Tidak, tidak perlu keluar. Silakan naik tangga yang itu, lalu jalan ke kanan.",
            audio: "いいえ、でなくていいです。あのかいだんをのぼって、みぎへいってください。"
          },
          {
            speaker: "Bima",
            jp: "わかりました。かいそくですか、かくえきていしゃですか？",
            romaji: "Wakarimashita. Kaisoku desu ka, kakueki-teisha desu ka?",
            id: "Baik, saya mengerti. Apakah keretanya cepat (kaisoku) atau lokal (berhenti di semua stasiun)?",
            audio: "わかりました。かいそくですか、かくえきていしゃですか？"
          },
          {
            speaker: "Petugas",
            jp: "つぎにくるのは、かいそくです。15ふんぐらいでつきますよ。",
            romaji: "Tsugi ni kuru no wa, kaisoku desu. Juugofun gurai de tsukimasu yo.",
            id: "Yang datang berikutnya adalah kereta cepat. Kira-kira 15 menit sudah sampai.",
            audio: "つぎにくるのは、かいそくです。じゅうごふんぐらいでつきますよ。"
          },
          {
            speaker: "Bima",
            jp: "たすかりました！ありがとうございます。",
            romaji: "Tasukarimashita! Arigatou gozaimasu.",
            id: "Sangat membantu! Terima kasih banyak.",
            audio: "たすかりました！ありがとうございます。"
          }
        ]
      },
      {
        title: "Dialog 2 · Pengumuman Kereta & Cek Posisi Saat Ini",
        context: "Saat sibuk melihat ponsel di dalam kereta yang ramai, Bima mendengar pengumuman dan memastikan posisi stasiun saat ini kepada penumpang di sebelahnya.",
        note: "Bedakan ここはどこですか？ (sekarang ada di mana?) dan つぎはどこですか？ (berhenti berikutnya di mana?). Penumpang Jepang umumnya sangat ramah bila diajak bicara diawali すみません. Jika terlewat, cukup tenang—di Jepang ada sistem せいさん (penyesuaian selisih tarif) tanpa denda.",
        lines: [
          {
            speaker: "Pengumuman",
            jp: "まもなく、よよぎ、よよぎです。おでぐちは、ひだりがわです。",
            romaji: "Mamonaku, Yoyogi, Yoyogi desu. Odeguchi wa, hidarigawa desu.",
            id: "Sebentar lagi tiba di Yoyogi, Yoyogi. Pintu keluar ada di sebelah kiri.",
            audio: "まもなく、よよぎ、よよぎです。おでぐちは、ひだりがわです。"
          },
          {
            speaker: "Bima",
            jp: "すみません、いま ここはどこですか？しぶやは、もうすぎましたか？",
            romaji: "Sumimasen, ima koko wa doko desu ka? Shibuya wa, mou sugimashita ka?",
            id: "Permisi, sekarang ini kita ada di mana ya? Apakah Shibuya sudah terlewat?",
            audio: "すみません、いまここはどこですか？しぶやは、もうすぎましたか？"
          },
          {
            speaker: "Penumpang",
            jp: "いま、よよぎですよ。しぶやは、2つまえのえきです。",
            romaji: "Ima, Yoyogi desu yo. Shibuya wa, futatsu mae no eki desu.",
            id: "Sekarang di Yoyogi. Shibuya sudah lewat 2 stasiun sebelumnya.",
            audio: "いま、よよぎですよ。しぶやは、ふたつまえのえきです。"
          },
          {
            speaker: "Bima",
            jp: "あっ、ほんとうですか！つぎは、しんじゅくですか？",
            romaji: "A, hontou desu ka! Tsugi wa, Shinjuku desu ka?",
            id: "Oh, benarkah! Berikutnya Stasiun Shinjuku ya?",
            audio: "あっ、ほんとうですか！つぎは、しんじゅくですか？"
          },
          {
            speaker: "Penumpang",
            jp: "はい。でも、ここでおりて、はんたいのでんしゃにのればすぐもどれますよ。",
            romaji: "Hai. Demo, koko de orite, hantai no densha ni noreba sugu modoremasu yo.",
            id: "Ya. Tapi kalau turun di sini lalu naik kereta arah sebaliknya, bisa cepat kembali kok.",
            audio: "はい。でも、ここでおりて、はんたいのでんしゃにのればすぐもどれますよ。"
          },
          {
            speaker: "Bima",
            jp: "そうですね！つぎのえきでおります。ありがとうございました！",
            romaji: "Sou desu ne! Tsugi no eki de orimasu. Arigatou gozaimashita!",
            id: "Benar juga! Saya akan turun di stasiun berikutnya. Terima kasih banyak!",
            audio: "そうですね！つぎのえきでおります。ありがとうございました！"
          }
        ]
      },
      {
        title: "Dialog 3 · Tanya Rute & Durasi Perjalanan ke Balai Kota",
        context: "Bima perlu mengurus dokumen kependudukan dan bertanya kepada rekan kerjanya, Tanaka, tentang cara paling praktis menuju balai kota beserta perkiraan waktunya.",
        note: "Untuk menanyakan rute secara utuh, gunakan どうやっていきますか？ (bagaimana cara pergi ke ...?) atau なんでいきますか？ (naik apa?). Pola (titik awal) から (titik akhir) まで sangat jelas untuk menjelaskan rute gabungan kereta, bus, lalu jalan kaki.",
        lines: [
          {
            speaker: "Bima",
            jp: "たなかさん、ここからしやくしょまで、どうやっていきますか？",
            romaji: "Tanaka-san, koko kara shiyakusho made, dou yatte ikimasu ka?",
            id: "Pak/Bu Tanaka, dari sini ke balai kota bagaimana cara perginya?",
            audio: "たなかさん、ここからしやくしょまで、どうやっていきますか？"
          },
          {
            speaker: "Tanaka",
            jp: "まず、えきからしんみなとえきまで、でんしゃにのります。",
            romaji: "Mazu, eki kara Shin-Minato-eki made, densha ni norimasu.",
            id: "Pertama, naik kereta dari stasiun sini sampai Stasiun Shin-Minato.",
            audio: "まず、えきからしんみなとえきまで、でんしゃにのります。"
          },
          {
            speaker: "Bima",
            jp: "しんみなとえきで、おりるんですね。それから、どうしますか？",
            romaji: "Shin-Minato-eki de, oriru n desu ne. Sore kara, dou shimasu ka?",
            id: "Turun di Stasiun Shin-Minato ya. Setelah itu bagaimana?",
            audio: "しんみなとえきで、おりるんですね。それから、どうしますか？"
          },
          {
            speaker: "Tanaka",
            jp: "きたぐちから12ばんのバスにのります。バスセンターで、バスをおります。",
            romaji: "Kitaguchi kara juuniban no basu ni norimasu. Basusentaa de, basu o orimasu.",
            id: "Naik bus nomor 12 dari pintu utara. Lalu turun bus di halte pusat bus (bus center).",
            audio: "きたぐちからじゅうにばんのばすにのります。ばすせんたーで、ばすをおります。"
          },
          {
            speaker: "Bima",
            jp: "ぜんぶで、どのぐらいかかりますか？",
            romaji: "Zenbu de, dono gurai kakarimasu ka?",
            id: "Semuanya kira-kira memakan waktu berapa lama?",
            audio: "ぜんぶで、どのぐらいかかりますか？"
          },
          {
            speaker: "Tanaka",
            jp: "でんしゃが25ふん、バスが15ふん、あるいて10ぷんです。1じかんぐらいですね。",
            romaji: "Densha ga nijuugofun, basu ga juugofun, aruite juppun desu. Ichijikan gurai desu ne.",
            id: "Kereta 25 menit, bus 15 menit, jalan kaki 10 menit. Total sekitar 1 jam ya.",
            audio: "でんしゃがにじゅうごふん、ばすがじゅうごふん、あるいてじゅっぷんです。いちじかんぐらいですね。"
          }
        ]
      },
      {
        title: "Dialog 4 · Naik Bus Lokal & Taksi saat Hujan",
        context: "Pulang dari balai kota hujan turun deras, sehingga Bima bertanya arah kepada sopir bus lalu memutuskan naik taksi ketika antrean bus sangat panjang.",
        note: "Saat naik taksi di Jepang, jangan membuka atau menutup pintu sendiri karena pintu belakang digerakkan otomatis oleh sopir! Cari tanda くうしゃ berwarna merah di dekat kaca depan yang berarti taksi kosong. Tidak ada budaya memberi tip di Jepang.",
        lines: [
          {
            speaker: "Bima",
            jp: "すみません、このバスは、さくらえきにいきますか？",
            romaji: "Sumimasen, kono basu wa, Sakura-eki ni ikimasu ka?",
            id: "Permisi, apakah bus ini pergi ke Stasiun Sakura?",
            audio: "すみません、このばすは、さくらえきにいきますか？"
          },
          {
            speaker: "Sopir Bus",
            jp: "はい、いきますよ。うしろからのって、せいりけんをとってください。",
            romaji: "Hai, ikimasu yo. Ushiro kara notte, seiriken o totte kudasai.",
            id: "Ya, lewat sana kok. Silakan naik dari pintu belakang dan ambil karcis bernomor.",
            audio: "はい、いきますよ。うしろからのって、せいりけんをとってください。"
          },
          {
            speaker: "Bima",
            jp: "ありがとうございます。あ、でもバスはとてもこんでいますね。タクシーでいきます。",
            romaji: "Arigatou gozaimasu. A, demo basu wa totemo konde imasu ne. Takushii de ikimasu.",
            id: "Terima kasih. Oh, tapi busnya sangat penuh ya. Saya naik taksi saja.",
            audio: "ありがとうございます。あ、でもばすはとてもこんでいますね。たくしーでいきます。"
          },
          {
            speaker: "Sopir Taksi",
            jp: "いらっしゃいませ。どちらまでですか？",
            romaji: "Irasshaimase. Dochira made desu ka?",
            id: "Selamat datang. Mau diantar ke mana?",
            audio: "いらっしゃいませ。どちらまでですか？"
          },
          {
            speaker: "Bima",
            jp: "さくらえきまで、おねがいします。Suicaはつかえますか？",
            romaji: "Sakura-eki made, onegaishimasu. Suica wa tsukaemasu ka?",
            id: "Tolong antar ke Stasiun Sakura. Apakah bisa bayar pakai Suica?",
            audio: "さくらえきまで、おねがいします。すいかはつかえますか？"
          },
          {
            speaker: "Sopir Taksi",
            jp: "はい、だいじょうぶですよ。10ぷんぐらいでつきます。",
            romaji: "Hai, daijoubu desu yo. Juppun gurai de tsukimasu.",
            id: "Ya, bisa kok. Kira-kira 10 menit sudah sampai.",
            audio: "はい、だいじょうぶですよ。じゅっぷんぐらいでつきます。"
          }
        ]
      },
      {
        title: "Dialog 5 · Salah Peron saat Transit: Kereta Ekspres vs Lokal",
        context: "Bima turun untuk transit di stasiun penghubung menuju Yokohama dan bingung membedakan kereta ekspres terbatas (とっきゅう) dengan kereta lokal (かくえきていしゃ) di papan jadwal.",
        note: "Perhatikan tiga jenis kereta utama: とっきゅう (ekspres terbatas, sering butuh tiket tambahan), かいそく (cepat, tanpa biaya tambahan), dan かくえきていしゃ (lokal, berhenti di semua stasiun). Kalau stasiun tujuanmu kecil, pastikan bertanya (nama stasiun) にとまりますか？ agar tidak kebablasan.",
        lines: [
          {
            speaker: "Bima",
            jp: "すみません、よこはまへいきたいんですが、のりかえがちょっとわかりません。",
            romaji: "Sumimasen, Yokohama e ikitai n desu ga, norikae ga chotto wakarimasen.",
            id: "Permisi, saya ingin pergi ke Yokohama, tapi saya agak bingung cara transitnya.",
            audio: "すみません、よこはまへいきたいんですが、のりかえがちょっとわかりません。"
          },
          {
            speaker: "Petugas",
            jp: "よこはまいきは、6ばんせんです。でも、つぎのとっきゅうはとまりませんよ。",
            romaji: "Yokohama-iki wa, rokuban-sen desu. Demo, tsugi no tokkyuu wa tomarimasen yo.",
            id: "Kereta jurusan Yokohama ada di peron nomor 6. Tapi kereta ekspres terbatas berikutnya tidak berhenti di sana lho.",
            audio: "よこはまいきは、ろくばんせんです。でも、つぎのとっきゅうはとまりませんよ。"
          },
          {
            speaker: "Bima",
            jp: "あっ、そうなんですか！とっきゅうはべつりょうきんがかかりますか？",
            romaji: "A, sou nan desu ka! Tokkyuu wa betsu-ryoukin ga kakarimasu ka?",
            id: "Oh, begitu ya! Apakah kereta ekspres terbatas dikenakan biaya tambahan?",
            audio: "あっ、そうなんですか！とっきゅうはべつりょうきんがかかりますか？"
          },
          {
            speaker: "Petugas",
            jp: "はい、かかります。みどりえきでおりるなら、かくえきていしゃにのってください。",
            romaji: "Hai, kakarimasu. Midori-eki de oriru nara, kakueki-teisha ni notte kudasai.",
            id: "Ya, ada biaya tambahan. Kalau mau turun di Stasiun Midori, silakan naik kereta lokal.",
            audio: "はい、かかります。みどりえきでおりるなら、かくえきていしゃにのってください。"
          },
          {
            speaker: "Bima",
            jp: "わかりました。6ばんせんのエレベーターは、どこにありますか？",
            romaji: "Wakarimashita. Rokuban-sen no erebeetaa wa, doko ni arimasu ka?",
            id: "Baik, saya mengerti. Lift menuju peron nomor 6 ada di sebelah mana ya?",
            audio: "わかりました。ろくばんせんのえれべーたーは、どこにありますか？"
          },
          {
            speaker: "Petugas",
            jp: "まっすぐいって、ひだりです。かくえきていしゃなら、22ふんぐらいでつきますよ。",
            romaji: "Massugu itte, hidari desu. Kakueki-teisha nara, nijuunifun gurai de tsukimasu yo.",
            id: "Jalan lurus lalu belok kiri. Kalau naik kereta lokal, sekitar 22 menit sudah sampai.",
            audio: "まっすぐいって、ひだりです。かくえきていしゃなら、にじゅうにふんぐらいでつきますよ。"
          },
          {
            speaker: "Bima",
            jp: "ていねいにおしえてくれて、ありがとうございます！",
            romaji: "Teinei ni oshiete kurete, arigatou gozaimasu!",
            id: "Terima kasih sudah menjelaskan dengan ramah!",
            audio: "ていねいにおしえてくれて、ありがとうございます！"
          }
        ]
      },
      {
        title: "Dialog 6 · Naik Bus ke Bandara: Tanya Waktu & Ongkos",
        context: "Raka akan menjemput temannya di bandara. Ia bertanya di loket bus tentang bus yang menuju bandara, lama perjalanan, ongkos, dan tempat turun yang tepat.",
        note: "Di terminal bus Jepang, pastikan tujuan bus dengan このバスは〜にいきますか？. Untuk menanyakan durasi gunakan どのぐらいかかりますか？, dan untuk ongkos dari stasiun keberangkatan sampai tujuan gunakan 〜から〜までいくらですか？. Saat naik dan turun bus, gunakan にのります dan でおります.",
        lines: [
          {
            speaker: "Raka",
            jp: "すみません、このバスはくうこうにいきますか？",
            romaji: "Sumimasen, kono basu wa kuukou ni ikimasu ka?",
            id: "Permisi, apakah bus ini pergi ke bandara?",
            audio: "すみません、このバスはくうこうにいきますか？"
          },
          {
            speaker: "Petugas",
            jp: "はい、くうこうにいきますよ。",
            romaji: "Hai, kuukou ni ikimasu yo.",
            id: "Ya, bus ini pergi ke bandara, kok.",
            audio: "はい、くうこうにいきますよ。"
          },
          {
            speaker: "Raka",
            jp: "とうきょうえきからくうこうまで、どのぐらいかかりますか？",
            romaji: "Toukyou eki kara kuukou made, dono gurai kakarimasu ka?",
            id: "Dari Stasiun Tokyo sampai bandara, kira-kira berapa lama?",
            audio: "とうきょうえきからくうこうまで、どのぐらいかかりますか？"
          },
          {
            speaker: "Petugas",
            jp: "1じかんぐらいかかります。あさ8じにとうきょうえきをでますよ。",
            romaji: "Ichijikan gurai kakarimasu. Asa hachiji ni Toukyou eki o demasu yo.",
            id: "Sekitar 1 jam. Bus berangkat dari Stasiun Tokyo jam 8 pagi, lho.",
            audio: "1じかんぐらいかかります。あさ8じにとうきょうえきをでますよ。"
          },
          {
            speaker: "Raka",
            jp: "そうですか。いくらですか？",
            romaji: "Sou desu ka. Ikura desu ka?",
            id: "Oh begitu. Berapa ongkosnya?",
            audio: "そうですか。いくらですか？"
          },
          {
            speaker: "Petugas",
            jp: "とうきょうえきからくうこうまで、1,200えんです。",
            romaji: "Toukyou eki kara kuukou made, sen nihyaku en desu.",
            id: "Dari Stasiun Tokyo sampai bandara, 1.200 yen.",
            audio: "とうきょうえきからくうこうまで、1,200えんです。"
          },
          {
            speaker: "Raka",
            jp: "わかりました。どこでのりかえますか？",
            romaji: "Wakarimashita. Doko de norikaemasu ka?",
            id: "Mengerti. Di mana saya harus pindah bus?",
            audio: "わかりました。どこでのりかえますか？"
          },
          {
            speaker: "Petugas",
            jp: "いいえ、のりかえはありません。くうこうまでちょくつうですよ。",
            romaji: "Iie, norikae wa arimasen. Kuukou made chokutsuu desu yo.",
            id: "Tidak, tidak perlu pindah. Bus ini langsung sampai bandara, kok.",
            audio: "いいえ、のりかえはありません。くうこうまでちょくつうですよ。"
          },
          {
            speaker: "Raka",
            jp: "そうですか。じゃあ、このバスにのります。くうこうのどこでおりますか？",
            romaji: "Sou desu ka. Jaa, kono basu ni norimasu. Kuukou no doko de orimasu ka?",
            id: "Oh begitu. Kalau begitu saya naik bus ini. Turun di mana di bandara?",
            audio: "そうですか。じゃあ、このバスにのります。くうこうのどこでおりますか？"
          },
          {
            speaker: "Petugas",
            jp: "くうこうのまえでおりますよ。きをつけて！",
            romaji: "Kuukou no mae de orimasu yo. Ki o tsukete!",
            id: "Turun di depan bandara, ya. Hati-hati di jalan!",
            audio: "くうこうのまえでおりますよ。きをつけて！"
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
        title: "➊ Cek Tujuan Kendaraan: この (kendaraan) は (tempat) にいきますか？",
        formula: "この + (alat transportasi) + は、(tujuan) + に いきますか？",
        explain: "Pola ini dipakai di halte atau peron untuk memastikan apakah kereta atau bus di depan mata memang menuju lokasi yang kamu tuju. Kata tunjuk この selalu berdiri langsung di depan kata benda yang dekat dengan pembicara, seperti このバス (bus ini) atau このでんしゃ (kereta ini). Partikel に di belakang nama tempat menandai tujuan akhir perjalanan. Jika ragu atau belum paham, banyak warga menjawab ramah dengan あー、ちょっとわかりません (waduh, kurang tahu juga ya).",
        pitfall: "Jangan menulis これバス atau バスにいきますか tanpa subjek yang jelas. Untuk menempel di depan kata benda, wajib pakai この (bukan これ). Selain itu, jangan tertukar antara partikel に untuk tujuan pergi dengan で untuk lokasi aktivitas.",
        table: [
          { col1: "Fungsi Partikel に", col2: "Contoh Kalimat", col3: "Arti" },
          { col1: "Tempat tinggal / ada", col2: "とうきょうに すんでいます / いま えきにいます", col3: "Tinggal di Tokyo / ada di stasiun" },
          { col1: "Waktu spesifik", col2: "7じに おきます", col3: "Bangun jam 7" },
          { col1: "Tujuan kegiatan", col2: "のみに いきませんか", col3: "Mau pergi minum?" },
          { col1: "Tujuan kendaraan", col2: "くうこうに いきますか", col3: "Pergi ke bandara?" }
        ],
        examples: [
          { jp: "このバスは、くうこうにいきますか？", romaji: "Kono basu wa, kuukou ni ikimasu ka?", id: "Apakah bus ini pergi ke bandara?", audio: "このばすは、くうこうにいきますか？" },
          { jp: "このでんしゃは、とうきょうにいきますか？", romaji: "Kono densha wa, Toukyou ni ikimasu ka?", id: "Apakah kereta ini pergi ke Tokyo?", audio: "このでんしゃは、とうきょうにいきますか？" },
          {
            jp: "いいえ、これはちがいますよ。となりのホームです。",
            romaji: "Iie, kore wa chigaimasu yo. Tonari no hoomu desu.",
            id: "Tidak, bukan yang ini. Di peron sebelah.",
            audio: "いいえ、これはちがいますよ。となりのほーむです。"
          },
          {
            jp: "なんばんせんのバスが、しやくしょにいきますか？",
            romaji: "Nanban-sen no basu ga, shiyakusho ni ikimasu ka?",
            id: "Bus jalur nomor berapa yang pergi ke balai kota?",
            audio: "なんばんせんのばすが、しやくしょにいきますか？"
          }
        ]
      },
      {
        title: "➋ Mengecek Posisi di Dalam Kendaraan: ここはどこですか？ vs つぎはどこですか？",
        formula: "ここは (tempat / どこ) ですか？ · つぎは (tempat / どこ) ですか？",
        explain: "Ketika sedang berada di dalam bus atau kereta dan kehilangan patokan arah, gunakan ここは (di sini) untuk menanyakan stasiun atau halte tempat kendaraan berhenti sekarang. Jika ingin bersiap turun sebelum tiba, ganti menjadi つぎは (berikutnya) seperti つぎは、どこですか？ atau つぎは、しんじゅくですか？. Pola pendek ini sangat mudah didengar staf maupun sesama penumpang meskipun suasana gerbong agak bising.",
        pitfall: "Pemelajar Indonesia sering bingung memakai いま (sekarang) atau ここ (di sini). Keduanya boleh digabung menjadi いま、ここはどこですか？, tetapi hindari berkata ここはなんじですか？ kalau maksudnya bertanya nama tempat.",
        examples: [
          { jp: "すみません、ここはどこですか？", romaji: "Sumimasen, koko wa doko desu ka?", id: "Permisi, ini sekarang di mana ya?", audio: "すみません、ここはどこですか？" },
          { jp: "ここは、おおみやえきです。", romaji: "Koko wa, Oomiya-eki desu.", id: "Di sini adalah Stasiun Oomiya.", audio: "ここは、おおみやえきです。" },
          { jp: "つぎは、しぶやですか？", romaji: "Tsugi wa, Shibuya desu ka?", id: "Stasiun berikutnya Shibuya ya?", audio: "つぎは、しぶやですか？" },
          {
            jp: "いいえ、つぎははらじゅくです。しぶやは、そのつぎです。",
            romaji: "Iie, tsugi wa Harajuku desu. Shibuya wa, sono tsugi desu.",
            id: "Tidak, berikutnya Harajuku. Shibuya satu stasiun setelah itu.",
            audio: "いいえ、つぎははらじゅくです。しぶやは、そのつぎです。"
          }
        ]
      },
      {
        title: "➌ Cara & Alat Transportasi: (kendaraan) で いきます / あるいて",
        formula: "(Kendaraan) + で いきます / きます · どうやって / なんで いきますか？",
        explain: "Partikel で memiliki dua fungsi besar di level A1: menyatakan tempat berlangsungnya aktivitas (misalnya こうえんで) dan menyatakan sarana atau cara (misalnya でんしゃで, バイクで, バスで). Pengecualian wajib dihafal adalah berjalan kaki: kita tidak pernah memakai で, melainkan bentuk sambung kata kerja あるいて. Untuk menanyakan caranya, gunakan どうやって (bagaimana caranya?) atau なんで (naik apa?).",
        pitfall: "Kesalahan paling klasik adalah mengucapkan あるきでいきます atau とほで (terlalu kaku untuk obrolan harian). Biasakan refleks mengucapkan あるいていきます atau あるいて10ぷんです saat tidak memakai kendaraan.",
        table: [
          { col1: "Fungsi Partikel で", col2: "Contoh Kalimat", col3: "Arti" },
          { col1: "Tempat aktivitas", col2: "こうえんで テニスをします", col3: "Main tenis di taman" },
          { col1: "Alat transportasi", col2: "バスと でんしゃで きます", col3: "Datang naik bus dan kereta" },
          { col1: "Pengecualian jalan kaki", col2: "まいにち あるいて いきます", col3: "Setiap hari pergi jalan kaki" }
        ],
        examples: [
          { jp: "うちからかいしゃまで、どうやってきますか？", romaji: "Uchi kara kaisha made, dou yatte kimasu ka?", id: "Dari rumah ke kantor datangnya naik apa?", audio: "うちからかいしゃまで、どうやってきますか？" },
          { jp: "じてんしゃとでんしゃできます。", romaji: "Jitensha to densha de kimasu.", id: "Saya datang naik sepeda dan kereta.", audio: "じてんしゃとでんしゃできます。" },
          { jp: "がっこうまで、なんでいきますか？", romaji: "Gakkou made, nan de ikimasu ka?", id: "Pergi ke sekolah naik apa?", audio: "がっこうまで、なんでいきますか？" },
          { jp: "えきまで、まいにちあるいていきます。", romaji: "Eki made, mainichi aruite ikimasu.", id: "Ke stasiun setiap hari saya berjalan kaki.", audio: "えきまで、まいにちあるいていきます。" }
        ]
      },
      {
        title: "➍ Durasi Waktu Perjalanan: (durasi) かかります / どのぐらい",
        formula: "(Durasi waktu) + ぐらい かかります · どのぐらい かかりますか？",
        explain: "Untuk menyebutkan lama waktu tempuh maupun biaya yang diperlukan, gunakan kata kerja かかります. Perhatikan beda penunjuk jam dan durasi: 〜じ menyatakan titik jam (7じ = pukul 7), sedangkan 〜じかん menyatakan durasi (1じかん = selama 1 jam). Uniknya, 〜ふん bisa dipakai untuk keduanya (7じ10ぷん maupun 10ぷんかかります). Tambahkan ぐらい di belakang durasi supaya terdengar alami sebagai perkiraan.",
        pitfall: "Jangan lupa menambah かん saat menyebut durasi jam! Mengucapkan 1じかかります berarti 'butuh pukul 1', bukan 'butuh 1 jam'. Selalu pakai 1じかんかかります atau 2じかんはんかかります.",
        table: [
          { col1: "Jenis Waktu", col2: "Pola", col3: "Contoh" },
          { col1: "Titik jam (o'clock)", col2: "〜じ", col3: "7じ10ぷん (pukul 07.10)" },
          { col1: "Durasi jam", col2: "〜じかん", col3: "1じかんはんかかります (butuh 1,5 jam)" },
          { col1: "Menit (keduanya)", col2: "〜ふん / 〜ぷん", col3: "30ぷんぐらいかかります (sekitar 30 menit)" }
        ],
        examples: [
          {
            jp: "ここからくうこうまで、どのぐらいかかりますか？",
            romaji: "Koko kara kuukou made, dono gurai kakarimasu ka?",
            id: "Dari sini ke bandara kira-kira butuh berapa lama?",
            audio: "ここからくうこうまで、どのぐらいかかりますか？"
          },
          { jp: "バスで1じかんはんぐらいかかります。", romaji: "Basu de ichijikan han gurai kakarimasu.", id: "Naik bus kira-kira butuh satu setengah jam.", audio: "ばすでいちじかんはんぐらいかかります。" },
          { jp: "あるいて15ふんです。", romaji: "Aruite juugofun desu.", id: "Kalau jalan kaki 15 menit.", audio: "あるいてじゅうごふんです。" },
          {
            jp: "しんかんせんなら、2じかんぐらいでつきます。",
            romaji: "Shinkansen nara, nijikan gurai de tsukimasu.",
            id: "Kalau naik Shinkansen, tiba sekitar 2 jam.",
            audio: "しんかんせんなら、にじかんぐらいでつきます。"
          }
        ]
      },
      {
        title: "➎ Naik, Turun, & Pindah Jalur: にのります · をおります · にのりかえます",
        formula: "(Tempat) で (kendaraan) に のります / (kendaraan) を おります",
        explain: "Pasangan partikel di sini sangat wajib dihafalkan sebagai satu paket. Saat naik kendaraan, objek kendaraannya memakai partikel に (でんしゃにのります). Saat turun dari kendaraan, kendaraannya memakai partikel を (バスをおります). Adapun tempat kamu naik atau turun selalu ditandai partikel で (バスセンターでおります). Ketika transit ke jalur kereta lain, gunakan にのりかえます.",
        pitfall: "Pemelajar sering mengira 'naik' memakai を (でんしゃをのります) karena terjemahan bahasa Indonesia 'naik kereta' tidak punya kata depan. Di bahasa Jepang, wajib に untuk のります dan を untuk おります!",
        table: [
          { col1: "Aktivitas", col2: "Partikel Wajib", col3: "Contoh" },
          { col1: "Naik kendaraan", col2: "に のります", col3: "12ばんの バスに のります" },
          { col1: "Turun kendaraan", col2: "を おります", col3: "えきで バスを おります" },
          { col1: "Transit / pindah jalur", col2: "に のりかえます", col3: "ちかてつに のりかえます" }
        ],
        examples: [
          { jp: "えきまえで、12ばんのバスにのります。", romaji: "Ekimae de, juuniban no basu ni norimasu.", id: "Di depan stasiun, naik bus nomor 12.", audio: "えきまえで、じゅうにばんのばすにのります。" },
          { jp: "しみんびょういんまえで、バスをおります。", romaji: "Shiminbyouin-mae de, basu o orimasu.", id: "Turun bus di halte depan Rumah Sakit Umum.", audio: "しみんびょういんまえで、ばすをおります。" },
          {
            jp: "しぶやえきで、ちかてつにのりかえます。",
            romaji: "Shibuya-eki de, chikatetsu ni norikaemasu.",
            id: "Di Stasiun Shibuya, pindah ke kereta bawah tanah.",
            audio: "しぶやえきで、ちかてつにのりかえます。"
          },
          { jp: "どこでおりればいいですか？", romaji: "Doko de orireba ii desu ka?", id: "Sebaiknya saya turun di mana ya?", audio: "どこでおりればいいですか？" }
        ]
      },
      {
        title: "➏ Rentang Rute & Jarak: (tempat A) から (tempat B) まで",
        formula: "(Titik awal) + から (Titik akhir) + まで (durasi / transportasi)",
        explain: "Pasangan から (dari) dan まで (sampai) tidak hanya dipakai untuk jam buka toko, tetapi juga untuk menyebut rentang jarak geografis dan rute perjalanan. Pola ini sangat memudahkan saat menjelaskan perjalanan bertahap, misalnya dari bandara sampai hotel, atau dari rumah sampai stasiun. Kamu juga boleh memakai hanya salah satunya jika konteks sudah jelas, seperti えきまで (sampai stasiun).",
        pitfall: "Jangan terbalik menaruh から dan まで, dan hindari menambahkan へ tepat setelah まで (bukan までへいきます). Cukup akhiri dengan kata kerja seperti いきます, のります, atau durasi かかります.",
        examples: [
          {
            jp: "ここからしんみなとえきまで、でんしゃにのります。",
            romaji: "Koko kara Shin-Minato-eki made, densha ni norimasu.",
            id: "Dari sini sampai Stasiun Shin-Minato, naik kereta.",
            audio: "ここからしんみなとえきまで、でんしゃにのります。"
          },
          {
            jp: "くうこうからホテルまで、シャトルバスで30ぷんです。",
            romaji: "Kuukou kara hoteru made, shatoru basu de sanjuppun desu.",
            id: "Dari bandara sampai hotel 30 menit naik shuttle bus.",
            audio: "くうこうからほてるまで、しゃとるばすでさんじゅっぷんです。"
          },
          {
            jp: "とうきょうからきょうとまで、しんかんせんでいきます。",
            romaji: "Toukyou kara Kyouto made, shinkansen de ikimasu.",
            id: "Dari Tokyo sampai Kyoto pergi naik Shinkansen.",
            audio: "とうきょうからきょうとまで、しんかんせんでいきます。"
          },
          {
            jp: "きょうしつからえきまで、あるいて5ふんです。",
            romaji: "Kyoushitsu kara eki made, aruite gofun desu.",
            id: "Dari ruang kelas sampai stasiun 5 menit jalan kaki.",
            audio: "きょうしつからえきまで、あるいてごふんです。"
          }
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
        title: "Etika & Kondisi Komuter Jam Sibuk di Kota Besar",
        body: "Di daerah pinggiran Jepang mobil pribadi sangat penting, tetapi di kota besar seperti Tokyo dan Osaka mayoritas pekerja naik kereta. Jam tersibuk berlangsung sekitar pukul 07.30–09.00 dan 17.30–19.30 dengan rata-rata waktu tempuh komuter Tokyo sekitar 1 jam. Kini keramaian mulai berkurang berkat jam kerja fleksibel dan kerja jarak jauh, namun tetap biasakan mengantre sesuai garis peron dan memeluk ransel di depan dada."
      },
      {
        title: "Cara Naik Kereta, Kartu IC, & Mesin せいさんき",
        body: "Cara paling praktis adalah menempelkan kartu IC atau versi digital di HP saat masuk dan keluar gerbang tiket. Jika memakai tiket kertas dan tarifnya kurang di stasiun tujuan, jangan panik—di Jepang hal ini tidak didenda! Cukup datangi mesin せいさんき (penyesuaian tarif) dekat gerbang, masukkan tiket atau kartu IC untuk membayar selisihnya, lalu keluar dengan tenang. Periksa juga jenis kereta: かくえきていしゃ (lokal), かいそく (cepat), atau とっきゅう (ekspres terbatas)."
      },
      {
        title: "Panduan Naik Bus Jepang: せいりけん & Tarif Rata",
        body: "Sistem bus Jepang bervariasi tiap kota. Untuk bus bertarif jarak jauh, biasanya kamu naik dari pintu belakang, mengambil せいりけん (karcis bernomor) atau menempel kartu IC, menekan tombol turun saat halte diumumkan, lalu melihat nomor tiket pada papan layar depan sebelum membayar di kotak samping sopir. Untuk bus bertarif rata di kota besar, biasanya naik dan bayar di depan lalu turun dari pintu belakang. Kotak uang bisa menukar pecahan ¥1.000 menjadi koin kecil."
      },
      {
        title: "Taksi Jepang: Pintu Otomatis, くうしゃ, & Tanpa Tip",
        body: "Jika ingin menyetop taksi di pinggir jalan, perhatikan lampu tulisan di kaca depan dekat kursi penumpang: jika menyala merah bertuliskan くうしゃ, artinya taksi kosong dan bisa dipanggil. Pintu belakang taksi Jepang bergerak otomatis sehingga penumpang tidak perlu menarik atau membantingnya. Tarif dihitung jujur sesuai argo (ditambah biaya tol atau malam jika ada) dan tidak ada budaya memberi tip sama sekali. Banyak taksi kini juga menerima kartu IC, QR, atau kartu kredit."
      }
    ],
    quiz: [
      {
        prompt: "Kamu berdiri di depan halte dan ingin memastikan bus ini menuju bandara. Pertanyaan yang paling tepat adalah…",
        audio: "このばすはくうこうにいきますか",
        options: [
          "このバスは、くうこうにいきますか？",
          "これバスは、くうこうでいくらですか？",
          "このバスは、なんじにおきますか？",
          "くうこうから、きましたか？"
        ],
        optionRomajis: [
          "Kono basu wa, kuukou ni ikimasu ka?",
          "Kore basu wa, kuukou de ikura desu ka?",
          "Kono basu wa, nanji ni okimasu ka?",
          "Kuukou kara, kimashita ka?"
        ],
        answer: 0,
        explain: "Gunakan この di depan kata benda (このバス) dan partikel に untuk tujuan perjalanan (くうこうにいきますか？)."
      },
      {
        prompt: "Temanmu berkata: ここからしやくしょまで、バスで1じかんはんぐらいかかります。 Arti kalimat tersebut adalah…",
        audio: "ここからしやくしょまでばすでいちじかんはんぐらいかかります",
        options: [
          "Tiket bus dari balai kota harganya 1.500 yen",
          "Balai kota hanya buka selama 1 jam setengah",
          "Bus terakhir ke balai kota pukul 01.30",
          "Dari sini ke balai kota naik bus kira-kira butuh 1,5 jam"
        ],
        optionRomajis: [
          "Tiket bus dari balai kota harganya 1.500 yen",
          "Balai kota hanya buka selama 1 jam setengah",
          "Bus terakhir ke balai kota pukul 01.30",
          "Dari sini ke balai kota naik bus kira-kira butuh 1,5 jam"
        ],
        answer: 3,
        explain: "1じかんはん berarti 1 jam setengah (90 menit), ぐらい artinya kira-kira, dan かかります artinya membutuhkan waktu."
      },
      {
        prompt: "Pilih pasangan partikel yang benar untuk kalimat 'Naik bus di stasiun, lalu turun bus di depan rumah sakit'.",
        audio: "えきでばすにのってびょういんまえでばすをおります",
        options: [
          "えきで バスを のって、びょういんまえで バスに おります。",
          "えきに バスで のって、びょういんまえを バスで おります。",
          "えきで バスに のって、びょういんまえで バスを おります。",
          "えきから バスへ のって、びょういんまえまで バスで おります。"
        ],
        optionRomajis: [
          "Eki de basu o notte, byouin-mae de basu ni orimasu.",
          "Eki ni basu de notte, byouin-mae o basu de orimasu.",
          "Eki de basu ni notte, byouin-mae de basu o orimasu.",
          "Eki kara basu e notte, byouin-mae made basu de orimasu."
        ],
        answer: 2,
        explain: "Lokasi naik/turun memakai で, naik kendaraan memakai にのります, dan turun kendaraan memakai をおります."
      },
      {
        prompt: "Saat keluar gerbang tiket kereta, saldo kartu IC kurang sehingga gerbang tertutup. Apa yang harus kamu cari?",
        audio: "せいさんき",
        options: [
          "Loker koin di luar stasiun",
          "Mesin せいさんき (penyesuaian tarif) di samping gerbang",
          "Kios suvenir di dalam peron",
          "Tanda くうしゃ di dekat pintu keluar"
        ],
        optionRomajis: [
          "Loker koin di luar stasiun",
          "Mesin seisanki (penyesuaian tarif) di samping gerbang",
          "Kios suvenir di dalam peron",
          "Tanda kuusha di dekat pintu keluar"
        ],
        answer: 1,
        explain: "せいさんき dipakai untuk membayar selisih tarif atau mengisi kekurangan saldo IC sebelum keluar gerbang tiket."
      },
      {
        prompt: "Kamu pergi ke minimarket dekat apartemen tanpa kendaraan (jalan kaki 5 menit). Kalimat paling alami adalah…",
        audio: "あるいてごふんです",
        options: [
          "あるきで 5ふんです。",
          "あるくで 5じです。",
          "あるくに 5ふんです。",
          "あるいて 5ふんです。"
        ],
        optionRomajis: [
          "Aruki de gofun desu.",
          "Aruku de goji desu.",
          "Aruku ni gofun desu.",
          "Aruite gofun desu."
        ],
        answer: 3,
        explain: "Untuk 'berjalan kaki', jangan pernah memakai partikel で—selalu gunakan bentuk-て あるいて."
      },
      {
        prompt: "Saat memanggil taksi di pinggir jalan Jepang, tanda apa yang menunjukkan taksi sedang kosong?",
        audio: "くうしゃ",
        options: [
          "Lampu merah bertuliskan くうしゃ di dekat kaca depan",
          "Pintu belakang terbuka lebar sambil melaju",
          "Papan kertas bertuliskan せいりけん",
          "Rambu hijau bertuliskan のりかえ"
        ],
        optionRomajis: [
          "Lampu merah bertuliskan kuusha di dekat kaca depan",
          "Pintu belakang terbuka lebar sambil melaju",
          "Papan kertas bertuliskan seiriken",
          "Rambu hijau bertuliskan norikae"
        ],
        answer: 0,
        explain: "Tanda くうしゃ berwarna merah menunjukkan taksi tidak membawa penumpang dan siap dinaiki. Ingat juga pintunya otomatis!"
      },
      {
        prompt: "Petugas stasiun berkata: しんじゅくいきは、4ばんせんですよ。 Kamu ingin memastikan apakah harus keluar gerbang tiket dulu. Kalimat yang tepat adalah…",
        audio: "かいさつをでますか",
        options: [
          "かいさつに、のりますか？",
          "かいさつを、でますか？",
          "かいさつは、いくらですか？",
          "かいさつで、かえますか？"
        ],
        optionRomajis: [
          "Kaisatsu ni, norimasu ka?",
          "Kaisatsu o, demasu ka?",
          "Kaisatsu wa, ikura desu ka?",
          "Kaisatsu de, kaemasu ka?"
        ],
        answer: 1,
        explain: "Untuk 'keluar dari gerbang tiket', gunakan partikel を dengan kata kerja でます (かいさつをでますか？). Jebakan: のります berarti naik kendaraan, bukan keluar gerbang."
      },
      {
        prompt: "Di dalam kereta terdengar pengumuman: まもなく、よよぎ、よよぎです。おでぐちは、ひだりがわです。 Artinya…",
        audio: "まもなくよよぎです。おでぐちはひだりがわです。",
        options: [
          "Kereta jurusan Yoyogi ditunda 15 menit",
          "Pintu kanan akan ditutup sebentar lagi di Yoyogi",
          "Sebentar lagi tiba di Yoyogi, pintu keluar ada di sebelah kiri",
          "Stasiun Yoyogi sudah terlewat dua stasiun yang lalu"
        ],
        optionRomajis: [
          "Kereta jurusan Yoyogi ditunda 15 menit",
          "Pintu kanan akan ditutup sebentar lagi di Yoyogi",
          "Sebentar lagi tiba di Yoyogi, pintu keluar ada di sebelah kiri",
          "Stasiun Yoyogi sudah terlewat dua stasiun yang lalu"
        ],
        answer: 2,
        explain: "まもなく berarti sebentar lagi tiba, おでぐち adalah pintu keluar, dan ひだりがわ berarti sebelah kiri (みぎがわ = sebelah kanan)."
      },
      {
        prompt: "Kamu tertidur di bus dan ingin memastikan nama halte tempat bus berhenti saat ini. Pertanyaan paling tepat adalah…",
        audio: "すみません、いまここはどこですか",
        options: [
          "すみません、いま ここは どこですか？",
          "すみません、いま ここは なんじですか？",
          "すみません、いま ここは いくらですか？",
          "すみません、いま ここは だれですか？"
        ],
        optionRomajis: [
          "Sumimasen, ima koko wa doko desu ka?",
          "Sumimasen, ima koko wa nanji desu ka?",
          "Sumimasen, ima koko wa ikura desu ka?",
          "Sumimasen, ima koko wa dare desu ka?"
        ],
        answer: 0,
        explain: "Gunakan ここはどこですか？ untuk menanyakan posisi saat ini. Kalau ingin tanya perhentian berikutnya, ganti ここは menjadi つぎは (つぎはどこですか？)."
      },
      {
        prompt: "Penumpang di sebelahmu menjawab: つぎははらじゅくです。しぶやは、そのつぎです。 Artinya…",
        audio: "つぎははらじゅくです。しぶやはそのつぎです。",
        options: [
          "Shibuya sudah terlewat satu stasiun",
          "Harajuku tidak dilayani kereta ini",
          "Kereta langsung berhenti di Shibuya sekarang",
          "Stasiun berikutnya Harajuku, dan Shibuya satu stasiun setelahnya"
        ],
        optionRomajis: [
          "Shibuya sudah terlewat satu stasiun",
          "Harajuku tidak dilayani kereta ini",
          "Kereta langsung berhenti di Shibuya sekarang",
          "Stasiun berikutnya Harajuku, dan Shibuya satu stasiun setelahnya"
        ],
        answer: 3,
        explain: "つぎ berarti berikutnya, dan そのつぎ berarti satu stasiun setelah perhentian berikutnya itu."
      },
      {
        prompt: "Pilih kalimat dengan partikel yang benar untuk 'Pindah ke kereta bawah tanah di Stasiun Shibuya'.",
        audio: "しぶやえきでちかてつにのりかえます",
        options: [
          "しぶやえきに、ちかてつを のりかえます。",
          "しぶやえきへ、ちかてつで のりかえます。",
          "しぶやえきで、ちかてつに のりかえます。",
          "しぶやえきを、ちかてつから のりかえます。"
        ],
        optionRomajis: [
          "Shibuya-eki ni, chikatetsu o norikaemasu.",
          "Shibuya-eki e, chikatetsu de norikaemasu.",
          "Shibuya-eki de, chikatetsu ni norikaemasu.",
          "Shibuya-eki o, chikatetsu kara norikaemasu."
        ],
        answer: 2,
        explain: "Tempat transit memakai で (しぶやえきで), sedangkan jalur tujuan pindah memakai に (ちかてつにのりかえます)."
      },
      {
        prompt: "Pilih kalimat yang tepat untuk menyatakan durasi perjalanan 'naik kereta kira-kira butuh 1 jam'.",
        audio: "でんしゃでいちじかんぐらいかかります",
        options: [
          "でんしゃで 1じ ぐらい かかります。",
          "でんしゃで 1じかん ぐらい かかります。",
          "でんしゃに 1じかん ぐらい かかります。",
          "でんしゃで 1じぷん ぐらい かかります。"
        ],
        optionRomajis: [
          "Densha de ichiji gurai kakarimasu.",
          "Densha de ichijikan gurai kakarimasu.",
          "Densha ni ichijikan gurai kakarimasu.",
          "Densha de ichijipun gurai kakarimasu."
        ],
        answer: 1,
        explain: "Untuk durasi jam wajib tambah かん (1じかん), bukan 1じ (pukul 1). Alat transportasi memakai partikel で."
      },
      {
        prompt: "Kamu ingin turun di stasiun kecil dan memastikan kepada petugas apakah kereta cepat itu berhenti di sana. Kalimat yang tepat adalah…",
        audio: "みどりえきにとまりますか",
        options: [
          "みどりえきに とまりますか？",
          "みどりえきで おきますか？",
          "みどりえきを はしりますか？",
          "みどりえきから おりますか？"
        ],
        optionRomajis: [
          "Midori-eki ni tomarimasu ka?",
          "Midori-eki de okimasu ka?",
          "Midori-eki o hashirimasu ka?",
          "Midori-eki kara orimasu ka?"
        ],
        answer: 0,
        explain: "Gunakan (nama stasiun) にとまりますか？ untuk mengecek apakah kereta atau bus berhenti di stasiun tersebut."
      },
      {
        prompt: "Kamu ingin bertanya rute lengkap dari sini ke balai kota kepada rekan kerja. Kalimat paling alami adalah…",
        audio: "ここからしやくしょまでどうやっていきますか",
        options: [
          "しやくしょは、なんばんせんですか？",
          "しやくしょまで、だれといきますか？",
          "しやくしょは、いつやすみますか？",
          "ここから しやくしょまで、どうやっていきますか？"
        ],
        optionRomajis: [
          "Shiyakusho wa, nanban-sen desu ka?",
          "Shiyakusho made, dare to ikimasu ka?",
          "Shiyakusho wa, itsu yasumimasu ka?",
          "Koko kara shiyakusho made, dou yatte ikimasu ka?"
        ],
        answer: 3,
        explain: "どうやっていきますか？ menanyakan cara dan urutan rute secara utuh, berbeda dengan だれと (dengan siapa) atau いつ (kapan)."
      },
      {
        prompt: "Petugas mengingatkan: とっきゅうは、べつりょうきんがかかります。 Arti peringatan tersebut adalah…",
        audio: "とっきゅうはべつりょうきんがかかります",
        options: [
          "Kereta ekspres terbatas hanya jalan saat hujan",
          "Kereta ekspres terbatas dikenakan biaya tambahan",
          "Kereta ekspres terbatas gratis dengan kartu IC",
          "Kereta ekspres terbatas berhenti di semua stasiun kecil"
        ],
        optionRomajis: [
          "Kereta ekspres terbatas hanya jalan saat hujan",
          "Kereta ekspres terbatas dikenakan biaya tambahan",
          "Kereta ekspres terbatas gratis dengan kartu IC",
          "Kereta ekspres terbatas berhenti di semua stasiun kecil"
        ],
        answer: 1,
        explain: "とっきゅう adalah kereta ekspres terbatas dan べつりょうきん berarti biaya tambahan terpisah. Kereta lokal yang berhenti di semua stasiun adalah かくえきていしゃ."
      },
      {
        prompt: "Saat naik bus bertarif jarak jauh di banyak kota Jepang, urutan yang benar adalah…",
        audio: "うしろからのってせいりけんをとります",
        options: [
          "Naik dari pintu depan tanpa tiket, bayar di luar halte",
          "Naik dan turun selalu lewat jendela darurat belakang",
          "Naik dari pintu belakang, ambil せいりけん, lalu bayar sesuai nomor di layar depan",
          "Memberi tip langsung kepada sopir sebelum duduk"
        ],
        optionRomajis: [
          "Naik dari pintu depan tanpa tiket, bayar di luar halte",
          "Naik dan turun selalu lewat jendela darurat belakang",
          "Naik dari pintu belakang, ambil seiriken, lalu bayar sesuai nomor di layar depan",
          "Memberi tip langsung kepada sopir sebelum duduk"
        ],
        answer: 2,
        explain: "せいりけん adalah karcis bernomor yang menunjukkan halte tempat naik agar tarif akhir sesuai jarak di papan layar depan bus."
      },
      {
        prompt: "Etika yang benar saat naik taksi di Jepang adalah…",
        audio: "たくしーのとびらはじどうです",
        options: [
          "Jangan membuka atau membanting pintu belakang sendiri karena otomatis, dan tidak perlu memberi tip",
          "Wajib membuka pintu belakang sekuat tenaga lalu memberi tip 10%",
          "Mengetuk kaca depan tiga kali sebelum menyuruh sopir berhenti",
          "Membayar hanya menggunakan karcis せいりけん dari bus"
        ],
        optionRomajis: [
          "Jangan membuka atau membanting pintu belakang sendiri karena otomatis, dan tidak perlu memberi tip",
          "Wajib membuka pintu belakang sekuat tenaga lalu memberi tip 10%",
          "Mengetuk kaca depan tiga kali sebelum menyuruh sopir berhenti",
          "Membayar hanya menggunakan karcis seiriken dari bus"
        ],
        answer: 0,
        explain: "Pintu belakang taksi Jepang digerakkan otomatis oleh sopir dan tarif dihitung jujur sesuai argo tanpa budaya tip."
      },
      {
        prompt: "Pilih kalimat rentang rute yang benar (bebas jebakan partikel ganda) untuk 'Dari Tokyo sampai Kyoto naik Shinkansen'.",
        audio: "とうきょうからきょうとまでしんかんせんでいきます",
        options: [
          "とうきょうまで、きょうとから しんかんせんで いきます。",
          "とうきょうから きょうとまで、しんかんせんで いきます。",
          "とうきょうから きょうとまでへ、しんかんせんで いきます。",
          "とうきょうに きょうとから、しんかんせんで いきます。"
        ],
        optionRomajis: [
          "Toukyou made, Kyouto kara shinkansen de ikimasu.",
          "Toukyou kara Kyouto made, shinkansen de ikimasu.",
          "Toukyou kara Kyouto made e, shinkansen de ikimasu.",
          "Toukyou ni Kyouto kara, shinkansen de ikimasu."
        ],
        answer: 1,
        explain: "Gunakan urutan (awal) から (akhir) まで dan jangan pernah menambah へ tepat setelah まで (bukan までへ)."
      },
      {
        prompt: "Begitu kamu masuk taksi, sopir menyapa: いらっしゃいませ。どちらまでですか？ Jawaban paling sopan dan jelas adalah…",
        audio: "さくらえきまでおねがいします",
        options: [
          "さくらえきから、きました。",
          "さくらえきは、しずかですね。",
          "さくらえきで、おりてあります。",
          "さくらえきまで、おねがいします。"
        ],
        optionRomajis: [
          "Sakura-eki kara, kimashita.",
          "Sakura-eki wa, shizuka desu ne.",
          "Sakura-eki de, orite arimasu.",
          "Sakura-eki made, onegaishimasu."
        ],
        answer: 3,
        explain: "どちらまでですか？ menanyakan tujuan antar. Jawab dengan (tujuan) まで、おねがいします agar sopan dan langsung jelas."
      },
      {
        prompt: "Kamu melihat rambu stasiun bertuliskan のりかえ dan きたぐち. Arti keduanya berturut-turut adalah…",
        audio: "のりかえときたぐち",
        options: [
          "Pintu masuk dan mesin tiket",
          "Tiket kertas dan ruang tunggu",
          "Transit pindah jalur dan pintu utara",
          "Pintu keluar selatan dan peron akhir"
        ],
        optionRomajis: [
          "Pintu masuk dan mesin tiket",
          "Tiket kertas dan ruang tunggu",
          "Transit pindah jalur dan pintu utara",
          "Pintu keluar selatan dan peron akhir"
        ],
        answer: 2,
        explain: "のりかえ berarti transit atau pindah jalur kereta/bus, sedangkan きたぐち adalah pintu utara (みなみぐち = selatan)."
      }
    ]
  };

  /* =========================================================================
   * BAB 14 — おおきな たてものですね / いま、かいさつの まえに います (Can-do 57–60)
   * ========================================================================= */
  L[14] = {
    dialogs: [
      {
        title: "Dialog 1 · Tanya Lokasi ATM, Toilet, & Coin Locker",
        context: "Dina baru tiba di stasiun besar dan bertanya kepada staf di sekitar gerbang tentang keberadaan ATM, loker penyimpanan koper, dan toilet.",
        note: "Untuk menanyakan ada tidaknya suatu fasilitas di sekitar kita, pakai このちかくに (N) はありますか？. Jawaban seperti このさき (di depan sana), このおく (di bagian dalam sana), dan あっち (bentuk santai dari あちら) sangat sering muncul di percakapan nyata.",
        lines: [
          {
            speaker: "Dina",
            jp: "すみません。このちかくに、ATMはありますか？",
            romaji: "Sumimasen. Kono chikaku ni, ee-tii-emu wa arimasu ka?",
            id: "Permisi. Apakah ada ATM di dekat sini?",
            audio: "すみません。このちかくに、えーてぃーえむはありますか？"
          },
          {
            speaker: "Staf",
            jp: "はい、このさきにコンビニがありますよ。そのなかにあります。",
            romaji: "Hai, kono saki ni konbini ga arimasu yo. Sono naka ni arimasu.",
            id: "Ya, di depan sana ada minimarket. ATM-nya ada di dalam sana.",
            audio: "はい、このさきにこんびにがありますよ。そのなかにあります。"
          },
          {
            speaker: "Dina",
            jp: "ありがとうございます。コインロッカーは、どこにありますか？",
            romaji: "Arigatou gozaimasu. Koin rokkaa wa, doko ni arimasu ka?",
            id: "Terima kasih. Loker koinnya ada di sebelah mana ya?",
            audio: "ありがとうございます。こいんろっかーは、どこにありますか？"
          },
          {
            speaker: "Staf",
            jp: "コインロッカーは、あちらです。きたぐちのよこですよ。",
            romaji: "Koin rokkaa wa, achira desu. Kitaguchi no yoko desu yo.",
            id: "Loker koin ada di sebelah sana. Tepat di samping pintu utara.",
            audio: "こいんろっかーは、あちらです。きたぐちのよこですよ。"
          },
          { speaker: "Dina", jp: "あと、おてあらいもどこですか？", romaji: "Ato, otearai mo doko desu ka?", id: "Lalu, toiletnya juga di mana ya?", audio: "あと、おてあらいもどこですか？" },
          {
            speaker: "Staf",
            jp: "おてあらいは、このおくです。かいだんのうしろにあります。",
            romaji: "Otearai wa, kono oku desu. Kaidan no ushiro ni arimasu.",
            id: "Toilet ada di bagian dalam sana. Letaknya di belakang tangga.",
            audio: "おてあらいは、このおくです。かいだんのうしろにあります。"
          }
        ]
      },
      {
        title: "Dialog 2 · Janjian di Stasiun & Kabari Posisi via Telepon",
        context: "Dina janjian bertemu Kenji sepulang kerja di stasiun ramai. Mereka menggunakan bangunan patokan di sekitar gerbang tiket agar cepat saling menemukan.",
        note: "Saat memberi tahu posisi diri sendiri, selalu pakai います (bukan あります), atau versi singkatnya cukup 〜のまえです. Gunakan kata patokan yang mencolok seperti かいさつ (gerbang tiket), ほんや (toko buku), atau インフォメーション (meja informasi).",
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
            jp: "いま、かいさつのまえにいます。みなみぐちのほうです。",
            romaji: "Ima, kaisatsu no mae ni imasu. Minamiguchi no hou desu.",
            id: "Sekarang saya ada di depan gerbang tiket. Bagian pintu selatan.",
            audio: "いま、かいさつのまえにいます。みなみぐちのほうです。"
          },
          {
            speaker: "Kenji",
            jp: "あ、みなみぐちですね。わたしは、ほんやのとなりにいます。",
            romaji: "A, minamiguchi desu ne. Watashi wa, honya no tonari ni imasu.",
            id: "Oh, pintu selatan ya. Saya ada di sebelah toko buku.",
            audio: "あ、みなみぐちですね。わたしは、ほんやのとなりにいます。"
          },
          {
            speaker: "Dina",
            jp: "ほんやのとなりですか？ちかくにじどうはんばいきはありますか？",
            romaji: "Honya no tonari desu ka? Chikaku ni jidouhanbaiki wa arimasu ka?",
            id: "Di sebelah toko buku ya? Apakah ada mesin penjual otomatis di dekat sana?",
            audio: "ほんやのとなりですか？ちかくにじどうはんばいきはありますか？"
          },
          {
            speaker: "Kenji",
            jp: "はい、パンやのまえに、あおいじどうはんばいきがあります。そこにいます！",
            romaji: "Hai, pan-ya no mae ni, aoi jidouhanbaiki ga arimasu. Soko ni imasu!",
            id: "Ya, di depan toko roti ada mesin penjual otomatis berwarna biru. Saya di situ!",
            audio: "はい、ぱんやのまえに、あおいじどうはんばいきがあります。そこにいます！"
          },
          { speaker: "Dina", jp: "みえました！すぐいきますね。", romaji: "Miemashita! Sugu ikimasu ne.", id: "Sudah kelihatan! Saya segera ke sana ya.", audio: "みえました！すぐいきますね。" }
        ]
      },
      {
        title: "Dialog 3 · Berjalan di Kota & Memberi Kesan Bangunan",
        context: "Kenji mengajak Dina berkeliling melewati jalan perbelanjaan lokal (しょうてんがい), taman besar, serta kuil kayu tua yang tenang di tengah kota.",
        note: "Perhatikan perubahan kata sifat sebelum kata benda: kata sifat な memakai 〜な (にぎやかなとおり, きれいなおてら), sedangkan kata sifat い langsung menempel (ひろいこうえん). Kata おおきい dan ちいさい unik karena bisa menjadi おおきな／おおきい dan ちいさな／ちいさい.",
        lines: [
          {
            speaker: "Dina",
            jp: "わあ、とてもにぎやかなとおりですね！おみせがたくさんあります。",
            romaji: "Waa, totemo nigiyaka na toori desu ne! Omise ga takusan arimasu.",
            id: "Wah, jalanan yang sangat ramai ya! Banyak sekali toko.",
            audio: "わあ、とてもにぎやかなとおりですね！おみせがたくさんあります。"
          },
          {
            speaker: "Kenji",
            jp: "ここはむかしからのしょうてんがいですよ。やすくておいしいコロッケもあります。",
            romaji: "Koko wa mukashi kara no shoutengai desu yo. Yasukute oishii korokke mo arimasu.",
            id: "Ini jalan perbelanjaan lokal sejak dulu. Ada kroket murah dan enak juga lho.",
            audio: "ここはむかしからのしょうてんがいですよ。やすくておいしいころっけもあります。"
          },
          {
            speaker: "Dina",
            jp: "あそこに、おおきなたてものがありますね。なんですか？",
            romaji: "Asoko ni, ookina tatemono ga arimasu ne. Nan desu ka?",
            id: "Di sana ada gedung yang besar sekali ya. Itu gedung apa?",
            audio: "あそこに、おおきなたてものがありますね。なんですか？"
          },
          {
            speaker: "Kenji",
            jp: "あたらしいぎんこうです。そして、うしろにひろいこうえんがありますよ。",
            romaji: "Atarashii ginkou desu. Soshite, ushiro ni hiroi kouen ga arimasu yo.",
            id: "Itu bank baru. Lalu di belakangnya ada taman yang luas.",
            audio: "あたらしいぎんこうです。そして、うしろにひろいこうえんがありますよ。"
          },
          {
            speaker: "Dina",
            jp: "あ、あちらにふるいおてらもありますね。しずかで、きれいなおてらですね。",
            romaji: "A, achira ni furui otera mo arimasu ne. Shizuka de, kirei na otera desu ne.",
            id: "Oh, di sana ada kuil tua juga ya. Kuil yang tenang dan indah sekali.",
            audio: "あ、あちらにふるいおてらもありますね。しずかで、きれいなおてらですね。"
          },
          {
            speaker: "Kenji",
            jp: "そうですね。にほんでは、こういうしずかできれいなばしょがだいじにされています。",
            romaji: "Sou desu ne. Nihon de wa, kou iu shizuka de kirei na basho ga daiji ni sarete imasu.",
            id: "Benar sekali. Di Jepang, tempat tenang dan bersahaja seperti ini sangat dihargai.",
            audio: "そうですね。にっぽんでは、こういうしずかできれいなばしょがだいじにされています。"
          }
        ]
      },
      {
        title: "Dialog 4 · Istirahat Dekat Sungai & Gedung Tinggi",
        context: "Menjelang sore, mereka mampir ke sungai yang bersih lalu menikmati pemandangan kota dari lantai observasi gedung tinggi.",
        note: "Untuk menggabungkan dua kesan sekaligus, gunakan 〜で bagi kata sifat な (しずかで、きれい) dan ubah 〜い menjadi 〜くて bagi kata sifat い (ひろくて、あかるい). Akhiran ですね mengajak lawan bicara ikut setuju dengan kesan kita.",
        lines: [
          {
            speaker: "Dina",
            jp: "このかわ、みずがきれいで、ながれがはやいですね。",
            romaji: "Kono kawa, mizu ga kirei de, nagare ga hayai desu ne.",
            id: "Sungai ini airnya jernih dan arusnya deras ya.",
            audio: "このかわ、みずがきれいで、ながれがはやいですね。"
          },
          {
            speaker: "Kenji",
            jp: "そうなんです。にほんのかわは、やまからうみまでみじかいですからね。",
            romaji: "Sou nan desu. Nihon no kawa wa, yama kara umi made mijikai desu kara ne.",
            id: "Betul. Sungai-sungai di Jepang jaraknya pendek dari gunung sampai ke laut soalnya.",
            audio: "そうなんです。にほんのかわは、やまからうみまでみじかいですからね。"
          },
          {
            speaker: "Dina",
            jp: "このまちは、べんりで、たのしかったです！つぎは、たかいビルにもいきたいです。",
            romaji: "Kono machi wa, benri de, tanoshikatta desu! Tsugi wa, takai biru ni mo ikitai desu.",
            id: "Kota ini praktis dan menyenangkan! Berikutnya saya juga ingin ke gedung tingginya.",
            audio: "このまちは、べんりで、たのしかったです！つぎは、たかいびるにもいきたいです。"
          },
          {
            speaker: "Kenji",
            jp: "じゃあ、とちょうのてんぼうしつにいきましょう。むりょうで、やけいがみえますよ。",
            romaji: "Jaa, tochou no tenboushitsu ni ikimashou. Muryou de, yakei ga miemasu yo.",
            id: "Kalau begitu ayo ke ruang observasi Gedung Pemerintah Tokyo. Gratis dan bisa lihat pemandangan malam lho.",
            audio: "じゃあ、とちょうのてんぼうしつにいきましょう。むりょうで、やけいがみえますよ。"
          },
          {
            speaker: "Dina",
            jp: "えっ、むりょうですか！すてきですね。ぜひいきたいです！",
            romaji: "E, muryou desu ka! Suteki desu ne. Zehi ikitai desu!",
            id: "Hah, gratis?! Keren sekali. Saya pasti mau ke sana!",
            audio: "えっ、むりょうですか！すてきですね。ぜひいきたいです！"
          }
        ]
      },
      {
        title: "Dialog 5 · Koordinasi Ketemuan di Pintu Keluar Lewat Telepon",
        context: "Stasiun tempat Dina dan Kenji janjian punya dua pintu keluar yang mirip. Mereka menelepon sambil menyebutkan patokan bangunan mencolok di dekat keluar stasiun.",
        note: "Saat menelepon untuk janjian di stasiun besar Jepang, sebutkan nama pintu arah mata angin (きたぐち, みなみぐち, ひがしぐち, にしぐち) lalu tambahkan patokan visual yang jelas seperti おおきなとけい (jam besar), あかいポスト (kotak pos merah), atau こうばん (pos polisi). Kata みえました (sudah kelihatan) paling pas untuk menutup obrolan telepon!",
        lines: [
          {
            speaker: "Dina",
            jp: "もしもし、けんじさん？にしぐちにつきましたが、ひとがおおいですね。",
            romaji: "Moshi moshi, Kenji-san? Nishiguchi ni tsukimashita ga, hito ga ooi desu ne.",
            id: "Halo, Kenji? Saya sudah tiba di pintu barat, tapi orangnya ramai sekali ya.",
            audio: "もしもし、けんじさん？にしぐちにつきましたが、ひとがおおいですね。"
          },
          {
            speaker: "Kenji",
            jp: "ぼくは、にしぐちのそとにいますよ。おおきなとけいのしたにいます。",
            romaji: "Boku wa, nishiguchi no soto ni imasu yo. Ookina tokei no shita ni imasu.",
            id: "Saya ada di luar pintu barat kok. Saya berdiri di bawah jam besar.",
            audio: "ぼくは、にしぐちのそとにいますよ。おおきなとけいのしたにいます。"
          },
          {
            speaker: "Dina",
            jp: "おおきなとけいですね。あ、ちかくにこうばんはありますか？",
            romaji: "Ookina tokei desu ne. A, chikaku ni kouban wa arimasu ka?",
            id: "Jam besar ya. Oh, apakah ada pos polisi di dekat situ?",
            audio: "おおきなとけいですね。あ、ちかくにこうばんはありますか？"
          },
          {
            speaker: "Kenji",
            jp: "はい、こうばんのとなりです。まえに、あかいポストもありますよ。",
            romaji: "Hai, kouban no tonari desu. Mae ni, akai posuto mo arimasu yo.",
            id: "Ya, di sebelah pos polisi. Di depannya juga ada kotak pos merah lho.",
            audio: "はい、こうばんのとなりです。まえに、あかいぽすともありますよ。"
          },
          {
            speaker: "Dina",
            jp: "わかりました！いま、エスカレーターのよこをあるいています。",
            romaji: "Wakarimashita! Ima, esukareetaa no yoko o aruite imasu.",
            id: "Mengerti! Sekarang saya sedang berjalan di samping eskalator.",
            audio: "わかりました！いま、えすかれーたーのよこをあるいています。"
          },
          {
            speaker: "Kenji",
            jp: "ドラッグストアのまえをとおりましたか？",
            romaji: "Doraggusutoa no mae o toorimashita ka?",
            id: "Apakah sudah melewati depan toko obat (drugstore)?",
            audio: "どらっぐすとあのまえをとおりましたか？"
          },
          {
            speaker: "Dina",
            jp: "はい、いまドラッグストアのまえです。あ、けんじさんがみえました！",
            romaji: "Hai, ima doraggusutoa no mae desu. A, Kenji-san ga miemashita!",
            id: "Ya, sekarang pas di depan toko obat. Oh, Kenji sudah kelihatan!",
            audio: "はい、いまどらっぐすとあのまえです。あ、けんじさんがみえました！"
          },
          {
            speaker: "Kenji",
            jp: "よかった！じゃあ、こっちです。てをふっていますよ！",
            romaji: "Yokatta! Jaa, kocchi desu. Te o futte imasu yo!",
            id: "Syukurlah! Nah, sebelah sini. Saya sedang melambaikan tangan nih!",
            audio: "よかった！じゃあ、こっちです。てをふっていますよ！"
          }
        ]
      },
      {
        title: "Dialog 6 · Mencari Perpustakaan Kota & Kafe di Lantai Atas",
        context: "Raka dan Yuki mencari perpustakaan kota dari stasiun. Mereka bertanya kepada petugas tentang letak gedung, ciri bangunannya, ruang baca, dan kafe di dalamnya.",
        note: "Saat menanyakan bangunan di sekitar stasiun, gunakan このちかくに〜はありますか？. Untuk menjelaskan ciri bangunan, gabungkan kata sifat dengan 〜くて (い-kata sifat) atau 〜で (な-kata sifat), misalnya しろくておおきいビル atau しずかできれいなビル. Letak di dalam bangunan memakai 〜のなかにあります.",
        lines: [
          {
            speaker: "Yuki",
            jp: "すみません、このちかくにしりつとしょかんはありますか？",
            romaji: "Sumimasen, kono chikaku ni shiritsu toshokan wa arimasu ka?",
            id: "Permisi, apakah di dekat sini ada perpustakaan kota?",
            audio: "すみません、このちかくにしりつとしょかんはありますか？"
          },
          {
            speaker: "Petugas",
            jp: "はい、ありますよ。えきのきたがわにあります。",
            romaji: "Hai, arimasu yo. Eki no kitagawa ni arimasu.",
            id: "Ya, ada. Letaknya di sisi utara stasiun.",
            audio: "はい、ありますよ。えきのきたがわにあります。"
          },
          {
            speaker: "Raka",
            jp: "どんなビルですか？",
            romaji: "Donna biru desu ka?",
            id: "Gedungnya seperti apa?",
            audio: "どんなビルですか？"
          },
          {
            speaker: "Petugas",
            jp: "あのしろくておおきいビルです。しずかできれいなビルですね。",
            romaji: "Ano shirokute ookii biru desu. Shizuka de kirei na biru desu ne.",
            id: "Gedung putih yang besar itu. Gedungnya tenang dan bersih, ya.",
            audio: "あのしろくておおきいビルです。しずかできれいなビルですね。"
          },
          {
            speaker: "Yuki",
            jp: "そうですか。としょかんのなかにカフェはありますか？",
            romaji: "Sou desu ka. Toshokan no naka ni kafe wa arimasu ka?",
            id: "Oh begitu. Apakah di dalam perpustakaan ada kafe?",
            audio: "そうですか。としょかんのなかにカフェはありますか？"
          },
          {
            speaker: "Petugas",
            jp: "はい、5かいのひがしがわにあります。おいしいコーヒーのみせですよ。",
            romaji: "Hai, gokai no higashigawa ni arimasu. Oishii koohii no mise desu yo.",
            id: "Ya, ada di lantai 5 sisi timur. Kedainya menjual kopi yang enak, lho.",
            audio: "はい、5かいのひがしがわにあります。おいしいコーヒーのみせですよ。"
          },
          {
            speaker: "Raka",
            jp: "いいですね！ほんをよむへやはどこですか？",
            romaji: "Ii desu ne! Hon o yomu heya wa doko desu ka?",
            id: "Bagus juga! Ruang baca bukunya di mana?",
            audio: "いいですね！ほんをよむへやはどこですか？"
          },
          {
            speaker: "Petugas",
            jp: "2かいと3かいに、ほんをよむへやがあります。",
            romaji: "Nikai to sankai ni, hon o yomu heya ga arimasu.",
            id: "Di lantai 2 dan lantai 3 ada ruang baca buku.",
            audio: "2かいと3かいに、ほんをよむへやがあります。"
          },
          {
            speaker: "Yuki",
            jp: "わかりました。わたしたちはえきからあるいていきます。",
            romaji: "Wakarimashita. Watashitachi wa eki kara aruite ikimasu.",
            id: "Mengerti. Kami akan berjalan kaki dari stasiun.",
            audio: "わかりました。わたしたちはえきからあるいていきます。"
          },
          {
            speaker: "Petugas",
            jp: "えきからあるいて5ふんぐらいですよ。",
            romaji: "Eki kara aruite gofun gurai desu yo.",
            id: "Dari stasiun sekitar 5 menit jalan kaki, lho.",
            audio: "えきからあるいて5ふんぐらいですよ。"
          },
          {
            speaker: "Raka",
            jp: "ありがとうございます！じゃあ、いきます！",
            romaji: "Arigatou gozaimasu! Jaa, ikimasu!",
            id: "Terima kasih banyak! Kalau begitu, kami pergi!",
            audio: "ありがとうございます！じゃあ、いきます！"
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
        title: "➊ Menanya Keberadaan Fasilitas: (tempat) に N は ありますか？",
        formula: "このちかくに、(fasilitas) + は ありますか？ · (fasilitas) は どこに ありますか？",
        explain: "Pola pertama dipakai saat kamu belum tahu apakah suatu fasilitas ada di sekitar situ (ATM, minimarket, kotak pos, toilet). Jika kamu yakin barang atau tempat itu ada dan hanya butuh arah pastinya, tanyakan langsung dengan 〜は、どこにありますか？ atau bentuk ringkas 〜は、どこですか？. Kosakata arah praktis yang sering muncul sebagai jawaban adalah このさき (di depan sana), このおく (di bagian dalam sana), serta あちら／あっち (di sana).",
        pitfall: "Jangan lupa memakai partikel に setelah penunjuk area seperti このちかくに. Selain itu, gunakan すみません sebagai pembuka sopan—di percakapan kasual kamu mungkin mendengar warga Jepang mengucapkan すいません.",
        examples: [
          {
            jp: "すみません。このちかくに、ATMはありますか？",
            romaji: "Sumimasen. Kono chikaku ni, ee-tii-emu wa arimasu ka?",
            id: "Permisi. Apakah ada ATM di dekat sini?",
            audio: "すみません。このちかくに、えーてぃーえむはありますか？"
          },
          { jp: "ええ、このさきにコンビニがありますよ。", romaji: "Ee, kono saki ni konbini ga arimasu yo.", id: "Ya, di depan sana ada minimarket.", audio: "ええ、このさきにこんびにがありますよ。" },
          {
            jp: "あのう、じどうはんばいきは、どこにありますか？",
            romaji: "Anou, jidouhanbaiki wa, doko ni arimasu ka?",
            id: "Anu, mesin penjual otomatis ada di mana ya?",
            audio: "あのう、じどうはんばいきは、どこにありますか？"
          },
          { jp: "トイレは、このおくです。", romaji: "Toire wa, kono oku desu.", id: "Toiletnya ada di bagian dalam sana.", audio: "といれは、このおくです。" }
        ]
      },
      {
        title: "➋ Menyebut Posisi Orang & Titik Temu: N の (lokasi) にいます",
        formula: "(Patokan) + の まえ / うしろ / となり / よこ / なか / ちかく + に います",
        explain: "Saat janjian di stasiun atau mal besar, sebutkan dulu bangunan patokan yang mudah dikenali seperti かいさつ (gerbang tiket), インフォメーション (meja informasi), atau コンビニ, lalu partikel の dan kata posisinya. Gunakan います untuk orang, diri sendiri, dan hewan; gunakan あります untuk bangunan, toko, dan mesin mati. Saat terburu-buru di telepon, 〜にいます juga bisa disingkat menjadi 〜です.",
        pitfall: "Kesalahan tersering pemelajar adalah menjawab lokasi diri sendiri dengan いま、かいさつのまえにあります. Itu terdengar seperti kamu adalah benda mati! Pastikan selalu memakai います untuk manusia.",
        table: [
          { col1: "Subjek", col2: "Kata Kerja", col3: "Contoh" },
          { col1: "Orang / hewan / diri", col2: "に います", col3: "かいさつの まえに います" },
          { col1: "Gedung / toko / mesin", col2: "に あります", col3: "えきの よこに ATMが あります" },
          { col1: "Versi singkat lisan", col2: "〜です", col3: "インフォメーションの まえです" }
        ],
        examples: [
          { jp: "いま、かいさつのまえにいます。", romaji: "Ima, kaisatsu no mae ni imasu.", id: "Sekarang saya sedang di depan gerbang tiket.", audio: "いま、かいさつのまえにいます。" },
          { jp: "わたしは、コンビニのなかにいます。", romaji: "Watashi wa, konbini no naka ni imasu.", id: "Saya ada di dalam minimarket.", audio: "わたしは、こんびにのなかにいます。" },
          { jp: "ほんやのよこに、ポストがあります。", romaji: "Honya no yoko ni, posuto ga arimasu.", id: "Di samping toko buku ada kotak pos.", audio: "ほんやのよこに、ぽすとがあります。" },
          { jp: "みちのまえに、おおきいきがあります。", romaji: "Michi no mae ni, ookii ki ga arimasu.", id: "Di depan jalan ada pohon besar.", audio: "みちのまえに、おおきいきがあります。" }
        ]
      },
      {
        title: "➌ Menyampaikan Kesan Tempat: ナA-な N / イA-い N ですね",
        formula: "Kata sifat な + な + N ですね · Kata sifat い + N ですね",
        explain: "Untuk memuji atau menggambarkan sebuah jalan, gedung, atau taman, tempatkan kata sifat langsung di depan kata benda lalu akhiri ですね agar lawan bicara ikut merasakan suasana. Kata sifat な wajib memakai な di tengahnya (にぎやかなとおり, ゆうめいなおてら), sedangkan kata sifat い langsung menempel (ひろいこうえん, ふるいたてもの). Pengecualian khusus: おおきい dan ちいさい boleh menjadi おおきな／おおきい dan ちいさな／ちいさい di depan kata benda.",
        pitfall: "Hati-hati dengan kata きれい (bersih/indah) dan ゆうめい (terkenal)! Meskipun berakhiran huruf い, keduanya adalah kata sifat な—jadi bentuknya きれいなおてら (bukan きれいおてら) dan ゆうめいなこうえん.",
        table: [
          { col1: "Golongan", col2: "Di Akhir Kalimat", col3: "Di Depan Kata Benda" },
          { col1: "Kata sifat な (にぎやか)", col2: "にぎやかです / じゃないです", col3: "にぎやかな とおり" },
          { col1: "Kata sifat な (きれい)", col2: "きれいです / じゃないです", col3: "きれいな おてら" },
          { col1: "Kata sifat い (ひろい)", col2: "ひろいです / ひろくないです", col3: "ひろい こうえん" },
          { col1: "Khusus (おおきい/ちいさい)", col2: "おおきいです / ちいさいです", col3: "おおきな・おおきい たてもの" }
        ],
        examples: [
          { jp: "にぎやかなとおりですね。", romaji: "Nigiyaka na toori desu ne.", id: "Jalanan yang ramai sekali ya.", audio: "にぎやかなとおりですね。" },
          { jp: "ひろいこうえんがありますね。", romaji: "Hiroi kouen ga arimasu ne.", id: "Ada taman yang luas ya.", audio: "ひろいこうえんがありますね。" },
          { jp: "あそこに、ふるいたてものがありますね。", romaji: "Asoko ni, furui tatemono ga arimasu ne.", id: "Di sana ada bangunan tua ya.", audio: "あそこに、ふるいたてものがありますね。" },
          { jp: "しずかで、きれいなまちですね。", romaji: "Shizuka de, kirei na machi desu ne.", id: "Kota yang tenang dan bersih ya.", audio: "しずかで、きれいなまちですね。" }
        ]
      },
      {
        title: "➍ Menggabungkan Dua Kesan Sekaligus: 〜で dan 〜くて",
        formula: "Kata sifat な → + で · Kata sifat い → buang い + くて (いい → よくて)",
        explain: "Saat bercerita tentang sebuah kota, satu kata sifat sering terasa kurang lengkap. Untuk menyambungkan dua sifat dalam satu kalimat, cukup ubah kata sifat pertama: golongan な ditambah で (べんりで、あかるい), sedangkan golongan い membuang い terakhir lalu ditambah くて (ひろくて、きれい). Untuk kata いい (bagus), bentuk sambungnya selalu menjadi よくて.",
        pitfall: "Jangan menggabungkan dua kata sifat dengan partikel と (bukan にぎやかときれい) dan jangan mengubah kata sifat な menjadi 〜く (bukan にぎやかく). Cek juga akhiran kata sifat terakhir sesuai waktu kejadian (〜です untuk sekarang, 〜でした／〜かったです untuk kesan lampau).",
        examples: [
          { jp: "ここはべんりで、たのしいまちです。", romaji: "Koko wa benri de, tanoshii machi desu.", id: "Di sini adalah kota yang praktis dan menyenangkan.", audio: "ここはべんりで、たのしいまちです。" },
          { jp: "みちがひろくて、あるきやすいです。", romaji: "Michi ga hirokute, arukiyasui desu.", id: "Jalannya lebar dan nyaman untuk berjalan kaki.", audio: "みちがひろくて、あるきやすいです。" },
          {
            jp: "きょうはてんきがよくて、きもちがいいです。",
            romaji: "Kyou wa tenki ga yokute, kimochi ga ii desu.",
            id: "Hari ini cuacanya bagus dan terasa nyaman.",
            audio: "きょうはてんきがよくて、きもちがいいです。"
          },
          { jp: "しずかできれいなおてらですね。", romaji: "Shizuka de kirei na otera desu ne.", id: "Kuil yang tenang dan indah ya.", audio: "しずかできれいなおてらですね。" }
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
        title: "Loker Koin & ATM di Sekitar Stasiun",
        body: "Hampir semua stasiun, terminal, mal, hingga area bawah tanah di Jepang menyediakan コインロッカー dengan tarif sekitar ¥300–¥400 (kecil) hingga ¥700–¥900 (koper besar); versi terbaru menerima IC digital dan QR. Untuk tarik tunai, ATM bank di stasiun kadang tutup lebih cepat atau mengenakan biaya di luar jam kerja, sedangkan ATM di minimarket besar (7-Eleven, Lawson, FamilyMart) buka 24 jam dan banyak menerima kartu internasional."
      },
      {
        title: "Mesin Penjual Otomatis (じどうはんばいき)",
        body: "じどうはんばいき berdiri di mana saja, bahkan di gang perumahan sepi. Label merah (あったか〜い) menandakan minuman panas seperti kopi kaleng atau sup jagung, sedangkan label biru (つめた〜い) menandakan dingin. Ada juga mesin mi instan, es krim, payung, hingga baterai. Khusus mesin rokok, pembeli wajib menempelkan kartu verifikasi usia dewasa (taspo) terlebih dahulu."
      },
      {
        title: "しょうてんがい, Sungai Deras, & Gedung Tinggi",
        body: "Dekat stasiun lama sering ada しょうてんがい (lorong toko lokal beratap) dengan harga ramah dan suasana hangat. Karena Jepang bergunung-gunung dan sempit, sungainya pendek dan berarus deras—salah satu yang paling jernih adalah Sungai Shimanto di Kochi. Untuk gedung pencakar langit, datanglah ke area barat Shinjuku atau ruang observasi Gedung Pemerintah Tokyo (202 m, gratis!), selain Abeno Harukas di Osaka (300 m)."
      },
      {
        title: "Estetika わび・さび: Keindahan Sederhana & Tenang",
        body: "Saat orang Jepang memuji kuil kayu tua atau taman lumut yang bersahaja dengan いいおてらですね, mereka sedang merasakan nilai わび・さび—cara pandang yang menemukan keindahan dalam kesederhanaan, ketenangan, dan jejak waktu. Contoh populernya di Kyoto adalah perbandingan dua kuil terkenal: kemegahan emas berkilau di Kinkakuji berhadapan dengan keanggunan kayu tenang bersahaja di Ginkakuji."
      }
    ],
    quiz: [
      {
        prompt: "Temanmu menelepon: いま、どこにいますか？ Kamu sedang menunggu di depan gerbang tiket. Jawaban paling tepat adalah…",
        audio: "いまかいさつのまえにいます",
        options: [
          "いま、かいさつのまえにあります。",
          "きのう、かいさつをみました。",
          "いま、かいさつのまえにいます。",
          "かいさつは、このちかくですか？"
        ],
        optionRomajis: [
          "Ima, kaisatsu no mae ni arimasu.",
          "Kinou, kaisatsu o mimashita.",
          "Ima, kaisatsu no mae ni imasu.",
          "Kaisatsu wa, kono chikaku desu ka?"
        ],
        answer: 2,
        explain: "Keberadaan manusia (termasuk diri sendiri) selalu memakai います, sedangkan あります hanya untuk benda atau tempat."
      },
      {
        prompt: "Pilih kalimat yang benar untuk menyatakan 'ada kuil yang indah dan tenang di sana'.",
        audio: "あそこにしずかできれいなおてらがあります",
        options: [
          "あそこに、しずかのきれいおてらがあります。",
          "あそこに、しずかで、きれいなおてらがあります。",
          "あそこに、しずかくて、きれいなおてらがあります。",
          "あそこに、しずかな、きれいおてらがあります。"
        ],
        optionRomajis: [
          "Asoko ni, shizuka no kirei otera ga arimasu.",
          "Asoko ni, shizuka de, kirei na otera ga arimasu.",
          "Asoko ni, shizukakute, kirei na otera ga arimasu.",
          "Asoko ni, shizuka na, kirei otera ga arimasu."
        ],
        answer: 1,
        explain: "Baik しずか maupun きれい adalah kata sifat な: yang pertama disambung dengan で, dan sebelum kata benda wajib memakai な."
      },
      {
        prompt: "Saat bertanya lokasi toilet kepada staf stasiun, beliau menjawab: トイレはこのおくです。 Artinya…",
        audio: "といれはこのおくです",
        options: [
          "Toiletnya ada di bagian dalam sebelah sana",
          "Toiletnya ada di lantai atap",
          "Toiletnya sedang diperbaiki",
          "Toiletnya berbayar 100 yen"
        ],
        optionRomajis: [
          "Toiletnya ada di bagian dalam sebelah sana",
          "Toiletnya ada di lantai atap",
          "Toiletnya sedang diperbaiki",
          "Toiletnya berbayar 100 yen"
        ],
        answer: 0,
        explain: "このおく berarti masuk ke bagian dalam lorong atau belakang area tersebut."
      },
      {
        prompt: "Pada mesin penjual otomatis Jepang, label tombol warna merah bertuliskan あったか〜い menandakan…",
        audio: "あったかいのみもの",
        options: [
          "Minuman dingin berkarbonasi",
          "Minuman khusus diskon malam",
          "Minuman sudah habis terjual",
          "Minuman hangat / panas"
        ],
        optionRomajis: [
          "Minuman dingin berkarbonasi",
          "Minuman khusus diskon malam",
          "Minuman sudah habis terjual",
          "Minuman hangat / panas"
        ],
        answer: 3,
        explain: "Merah (あったか〜い) artinya hangat, biru (つめた〜い) artinya dingin."
      },
      {
        prompt: "Pilih kata sifat bentuk yang tepat untuk memuji jalan yang lebar: ( … ) こうえんですね。",
        audio: "ひろいこうえんですね",
        options: [
          "ひろな",
          "ひろで",
          "ひろい",
          "ひろく"
        ],
        optionRomajis: [
          "Hiro na",
          "Hiro de",
          "Hiroi",
          "Hiroku"
        ],
        answer: 2,
        explain: "ひろい adalah kata sifat い, sehingga langsung menempel di depan kata benda こうえん tanpa tambahan な."
      },
      {
        prompt: "Konsep keindahan Jepang yang menghargai suasana sederhana, tenang, dan bersahaja pada kuil kayu tua disebut…",
        audio: "わびさび",
        options: [
          "せいりけん",
          "わび・さび",
          "しょうてんがい",
          "コインロッカー"
        ],
        optionRomajis: [
          "Seiriken",
          "Wabi-sabi",
          "Shoutengai",
          "Koin rokkaa"
        ],
        answer: 1,
        explain: "わび・さび adalah nilai estetika Jepang yang melihat keindahan dalam kesederhanaan, ketenangan, dan kealamian."
      },
      {
        prompt: "Kamu belum tahu apakah ada ATM di sekitar stasiun dan ingin bertanya kepada pejalan kaki. Kalimat yang tepat adalah…",
        audio: "このちかくにえーてぃーえむはありますか",
        options: [
          "すみません。このちかくに、ATMは ありますか？",
          "すみません。このちかくで、ATMは いますか？",
          "すみません。ATMは、なんがいですか？",
          "すみません。ATMは、にぎやかですか？"
        ],
        optionRomajis: [
          "Sumimasen. Kono chikaku ni, ee-tii-emu wa arimasu ka?",
          "Sumimasen. Kono chikaku de, ee-tii-emu wa imasu ka?",
          "Sumimasen. Ee-tii-emu wa, nangai desu ka?",
          "Sumimasen. Ee-tii-emu wa, nigiyaka desu ka?"
        ],
        answer: 0,
        explain: "Gunakan このちかくに〜はありますか？ untuk mengecek keberadaan fasilitas atau mesin mati di sekitar. Jangan pakai います karena ATM bukan makhluk hidup."
      },
      {
        prompt: "Temanmu menunjukkan lokasi dengan berkata: みちのまえに、おおきいきがあります。 Artinya…",
        audio: "みちのまえにおおきいきがあります",
        options: [
          "Di belakang pohon ada gedung baru",
          "Di sebelah jalan ada minimarket buka 24 jam",
          "Di dalam toko ada loker koin besar",
          "Di depan jalan ada pohon besar"
        ],
        optionRomajis: [
          "Di belakang pohon ada gedung baru",
          "Di sebelah jalan ada minimarket buka 24 jam",
          "Di dalam toko ada loker koin besar",
          "Di depan jalan ada pohon besar"
        ],
        answer: 3,
        explain: "みちのまえ berarti di depan jalan, dan おおきいき adalah pohon besar. Hati-hati tertukar dengan となり (sebelah) atau うしろ (belakang)."
      },
      {
        prompt: "Pilih kalimat yang benar (waspada jebakan kata sifat な berakhiran い) untuk 'Di sini kuil yang terkenal'.",
        audio: "ここはゆうめいなおてらですね",
        options: [
          "ここは、ゆうめい おてら ですね。",
          "ここは、ゆうめいくて おてら ですね。",
          "ここは、ゆうめいな おてら ですね。",
          "ここは、ゆうめいで おてら ですね。"
        ],
        optionRomajis: [
          "Koko wa, yuumei otera desu ne.",
          "Koko wa, yuumeikute otera desu ne.",
          "Koko wa, yuumei na otera desu ne.",
          "Koko wa, yuumei de otera desu ne."
        ],
        answer: 2,
        explain: "Sama seperti きれい, kata ゆうめい berakhiran huruf い tetapi termasuk kata sifat な! Jadi wajib memakai な di depan kata benda."
      },
      {
        prompt: "Pilih bentuk sambung yang tepat untuk kata sifat khusus いい: 'Hari ini cuacanya bagus dan terasa nyaman'.",
        audio: "きょうはてんきがよくてきもちがいいです",
        options: [
          "きょうは てんきが いいくて、きもちが いいです。",
          "きょうは てんきが よくて、きもちが いいです。",
          "きょうは てんきが いいで、きもちが いいです。",
          "きょうは てんきが いいと、きもちが いいです。"
        ],
        optionRomajis: [
          "Kyou wa tenki ga iikute, kimochi ga ii desu.",
          "Kyou wa tenki ga yokute, kimochi ga ii desu.",
          "Kyou wa tenki ga ii de, kimochi ga ii desu.",
          "Kyou wa tenki ga ii to, kimochi ga ii desu."
        ],
        answer: 1,
        explain: "Bentuk sambung dari いい selalu berubah menjadi よくて (bukan いいくて), dan dua kata sifat tidak disambung dengan と."
      },
      {
        prompt: "Saat menelepon teman untuk ketemuan di pintu barat stasiun, kamu akhirnya melihat dia melambaikan tangan. Ungkapan paling alami adalah…",
        audio: "あっ、けんじさんがみえました",
        options: [
          "あ、けんじさんが みえました！",
          "あ、けんじさんが おります！",
          "あ、けんじさんが かかりました！",
          "あ、けんじさんが あらいました！"
        ],
        optionRomajis: [
          "A, Kenji-san ga miemashita!",
          "A, Kenji-san ga orimasu!",
          "A, Kenji-san ga kakarimashita!",
          "A, Kenji-san ga araimashita!"
        ],
        answer: 0,
        explain: "みえました berarti 'sudah kelihatan' dan sangat pas untuk menutup telepon saat akhirnya saling menemukan di tengah keramaian."
      },
      {
        prompt: "Di pintu depan sebuah restoran ramen tergantung papan kayu bertuliskan じゅんびちゅう. Apa artinya?",
        audio: "じゅんびちゅう",
        options: [
          "Restoran buka 24 jam penuh tanpa libur",
          "Restoran hanya menerima pembayaran QR",
          "Restoran sudah pindah ke kota sebelah",
          "Restoran sedang persiapan atau istirahat (belum buka)"
        ],
        optionRomajis: [
          "Restoran buka 24 jam penuh tanpa libur",
          "Restoran hanya menerima pembayaran QR",
          "Restoran sudah pindah ke kota sebelah",
          "Restoran sedang persiapan atau istirahat (belum buka)"
        ],
        answer: 3,
        explain: "じゅんびちゅう menandakan toko sedang bersiap atau istirahat sebelum jam layanan berikutnya. Jika sedang buka, papannya bertuliskan えいぎょうちゅう."
      },
      {
        prompt: "Perbedaan arti antara papan ていきゅうび dan ねんじゅうむきゅう di pintu toko Jepang adalah…",
        audio: "ていきゅうびとねんじゅうむきゅう",
        options: [
          "ていきゅうび = jam buka pagi; ねんじゅうむきゅう = tutup saat hujan",
          "ていきゅうび = hari libur rutin mingguan; ねんじゅうむきゅう = buka setiap hari sepanjang tahun tanpa libur",
          "ていきゅうび = ruang merokok; ねんじゅうむきゅう = area parkir sepeda",
          "ていきゅうび = promo spesial; ねんじゅうむきゅう = tutup sementara"
        ],
        optionRomajis: [
          "Teikyuubi = jam buka pagi; nenjuu mukyuu = tutup saat hujan",
          "Teikyuubi = hari libur rutin mingguan; nenjuu mukyuu = buka setiap hari sepanjang tahun tanpa libur",
          "Teikyuubi = ruang merokok; nenjuu mukyuu = area parkir sepeda",
          "Teikyuubi = promo spesial; nenjuu mukyuu = tutup sementara"
        ],
        answer: 1,
        explain: "Cek ていきゅうび agar tidak datang di hari libur rutin toko, sedangkan ねんじゅうむきゅう berarti buka terus sepanjang tahun."
      },
      {
        prompt: "Pada malam hari atau akhir pekan, tempat paling praktis mencari ATM yang buka 24 jam dan menerima banyak kartu internasional adalah…",
        audio: "こんびにのえーてぃーえむ",
        options: [
          "Loket karcis di pintu belakang bus",
          "Ruang loker koin di bawah tanah",
          "ATM di minimarket besar seperti 7-Eleven, Lawson, atau FamilyMart",
          "Mesin penjual otomatis minuman di pinggir gang"
        ],
        optionRomajis: [
          "Loket karcis di pintu belakang bus",
          "Ruang loker koin di bawah tanah",
          "ATM di minimarket besar seperti 7-Eleven, Lawson, atau FamilyMart",
          "Mesin penjual otomatis minuman di pinggir gang"
        ],
        answer: 2,
        explain: "ATM bank di stasiun sering tutup lebih cepat atau berbiaya di luar jam kerja, sedangkan ATM minimarket besar buka 24 jam."
      },
      {
        prompt: "Pilih kalimat yang benar untuk menjelaskan posisi kotak pos di samping toko buku.",
        audio: "ほんやのよこにぽすとがあります",
        options: [
          "ほんやの よこに、ポストが あります。",
          "ほんやの よこに、ポストが います。",
          "ほんやと よこを、ポストが あります。",
          "ほんやで よこは、ポストが います。"
        ],
        optionRomajis: [
          "Honya no yoko ni, posuto ga arimasu.",
          "Honya no yoko ni, posuto ga imasu.",
          "Honya to yoko o, posuto ga arimasu.",
          "Honya de yoko wa, posuto ga imasu."
        ],
        answer: 0,
        explain: "Gunakan pola (patokan) の (posisi) に dan kata kerja あります karena kotak pos adalah benda mati, bukan orang."
      },
      {
        prompt: "Petugas menunjukkan gedung perpustakaan: あの ( … ) ビルです。 Bentuk gabungan dua kata sifat い (しろい + おおきい) yang tepat adalah…",
        audio: "あのしろくておおきいびるです",
        options: [
          "しろいで おおきい",
          "しろいな おおきい",
          "しろく おおきい",
          "しろくて おおきい"
        ],
        optionRomajis: [
          "Shiroi de ookii",
          "Shiroi na ookii",
          "Shiroku ookii",
          "Shirokute ookii"
        ],
        answer: 3,
        explain: "Untuk menyambung kata sifat い, buang い terakhir lalu tambah くて (しろい → しろくて)."
      },
      {
        prompt: "Setelah jalan-jalan sore bersama teman, kamu ingin bilang 'Kota ini praktis dan tadi menyenangkan!'. Kalimat paling tepat adalah…",
        audio: "このまちはべんりでたのしかったです",
        options: [
          "このまちは、べんりくて、たのしかったです！",
          "このまちは、べんりで、たのしかったです！",
          "このまちは、べんりな、たのしいでした！",
          "このまちは、べんりの、たのしかったでした！"
        ],
        optionRomajis: [
          "Kono machi wa, benrikute, tanoshikatta desu!",
          "Kono machi wa, benri de, tanoshikatta desu!",
          "Kono machi wa, benri na, tanoshii deshita!",
          "Kono machi wa, benri no, tanoshikatta deshita!"
        ],
        answer: 1,
        explain: "Kata sifat な (べんり) disambung dengan で, dan penunjuk waktu lampau cukup ditaruh di kata sifat terakhir (たのしかったです)."
      },
      {
        prompt: "Kenji mengajak: とちょうのてんぼうしつにいきましょう。むりょうで、やけいがみえますよ。 Apa keuntungan yang dia sebutkan?",
        audio: "むりょうでやけいがみえますよ",
        options: [
          "Ada diskon makanan 50% untuk turis asing",
          "Bisa berendam di pemandian air panas umum",
          "Buka khusus Senin saja dan wajib beli karcis",
          "Gratis dan bisa melihat pemandangan malam kota"
        ],
        optionRomajis: [
          "Ada diskon makanan 50% untuk turis asing",
          "Bisa berendam di pemandian air panas umum",
          "Buka khusus Senin saja dan wajib beli karcis",
          "Gratis dan bisa melihat pemandangan malam kota"
        ],
        answer: 3,
        explain: "むりょう berarti gratis (¥0), dan やけい berarti pemandangan malam kota."
      },
      {
        prompt: "Di dekat stasiun lama di Jepang, apa yang dimaksud dengan しょうてんがい?",
        audio: "しょうてんがい",
        options: [
          "Lorong deretan toko lokal beratap dengan harga ramah",
          "Jalur kereta bawah tanah khusus bandara",
          "Gedung pencakar langit berisi kantor pemerintah",
          "Area pemandian air panas luar ruangan"
        ],
        optionRomajis: [
          "Lorong deretan toko lokal beratap dengan harga ramah",
          "Jalur kereta bawah tanah khusus bandara",
          "Gedung pencakar langit berisi kantor pemerintah",
          "Area pemandian air panas luar ruangan"
        ],
        answer: 0,
        explain: "しょうてんがい adalah kawasan pertokoan atau lorong toko lokal tradisional yang sering berada dekat stasiun lama."
      },
      {
        prompt: "Sebaliknya, tombol warna biru pada mesin penjual otomatis Jepang bertuliskan つめた〜い berarti…",
        audio: "つめたいのみもの",
        options: [
          "Minuman khusus hangat",
          "Minuman tanpa gula",
          "Minuman dingin",
          "Minuman sudah habis"
        ],
        optionRomajis: [
          "Minuman khusus hangat",
          "Minuman tanpa gula",
          "Minuman dingin",
          "Minuman sudah habis"
        ],
        answer: 2,
        explain: "Label biru (つめた〜い) menandakan minuman dingin, kebalikan dari label merah (あったか〜い) yang hangat."
      }
    ]
  };

  /* =========================================================================
   * BAB 15 — でんちが ほしいんですが… / カメラは なんがいですか？ (Can-do 61–65)
   * ========================================================================= */
  L[15] = {
    dialogs: [
      {
        title: "Dialog 1 · Tanya Toko Tempat Membeli Barang Harian",
        context: "Arif baru pindah ke apartemennya dan ingin tahu tempat terbaik membeli baterai, payung lipat, serta perlengkapan dapur yang terjangkau.",
        note: "Pola 〜がほしいんですが、どこでかえますか？ sangat sopan dan alami untuk meminta saran toko sekaligus lokasi barang. Perhatikan objek di depan ほしい selalu memakai partikel が, bukan を!",
        lines: [
          {
            speaker: "Arif",
            jp: "すみません。でんちがほしいんですが、どこでかえますか？",
            romaji: "Sumimasen. Denchi ga hoshii n desu ga, doko de kaemasu ka?",
            id: "Permisi. Saya butuh baterai, kira-kira bisa beli di mana ya?",
            audio: "すみません。でんちがほしいんですが、どこでかえますか？"
          },
          {
            speaker: "Yuka",
            jp: "でんちなら、コンビニにも100えんショップにもありますよ。",
            romaji: "Denchi nara, konbini ni mo hyaku-en shoppu ni mo arimasu yo.",
            id: "Kalau baterai, di minimarket maupun toko 100 yen ada kok.",
            audio: "でんちなら、こんびにもひゃくえんしょっぷにもありますよ。"
          },
          {
            speaker: "Arif",
            jp: "そうですか！あと、おさらやコップ、おりたたみがさもほしいです。",
            romaji: "Sou desu ka! Ato, osara ya koppu, oritatami-gasa mo hoshii desu.",
            id: "Begitu ya! Lalu saya juga butuh piring, gelas, dan payung lipat.",
            audio: "そうですか！あと、おさらやこっぷ、おりたたみがさもほしいです。"
          },
          {
            speaker: "Yuka",
            jp: "それなら、えきのまえの100きんがべんりです。やすくていいものがたくさんありますよ。",
            romaji: "Sore nara, eki no mae no hyakkin ga benri desu. Yasukute ii mono ga takusan arimasu yo.",
            id: "Kalau begitu, toko 100 yen (hyakkin) di depan stasiun praktis banget. Banyak barang bagus dan murah.",
            audio: "それなら、えきのまえのひゃっきんがべんりです。やすくていいものがたくさんありますよ。"
          },
          { speaker: "Arif", jp: "くすりやシャンプーも、そこですか？", romaji: "Kusuri ya shanpuu mo, soko desu ka?", id: "Apakah obat dan sampo juga di sana?", audio: "くすりやしゃんぷーも、そこですか？" },
          {
            speaker: "Yuka",
            jp: "くすりは、となりのドラッグストアでかえますよ。セールもよくやっています。",
            romaji: "Kusuri wa, tonari no doraggusutoa de kaemasu yo. Seeru mo yoku yatte imasu.",
            id: "Obat bisa dibeli di apotek/drugstore sebelahnya. Sering ada diskon juga.",
            audio: "くすりは、となりのどらっぐすとあでかえますよ。せーるもよくやっています。"
          }
        ]
      },
      {
        title: "Dialog 2 · Tanya Rak & Lantai di Toko Elektronik / Mal",
        context: "Arif mencari kabel sambungan, kamera, dan ruang makan siang di gedung perbelanjaan bertingkat bersama resepsionis.",
        note: "Di dalam toko besar, cukup berkata (barang) がほしいんですが… sambil tersenyum, staf otomatis mengerti dan langsung mengarahkanmu. Perhatikan perubahan bunyi lantai: 1かい (いっかい), 3がい (さんがい), dan kata tanya なんがい.",
        lines: [
          {
            speaker: "Arif",
            jp: "すみません。えんちょうコードがほしいんですが…",
            romaji: "Sumimasen. Enchou koodo ga hoshii n desu ga...",
            id: "Permisi. Saya sedang mencari kabel sambungan (extension cord)...",
            audio: "すみません。えんちょうこーどがほしいんですが"
          },
          {
            speaker: "Resepsionis",
            jp: "えんちょうコードとカメラは、5かいでございます。",
            romaji: "Enchou koodo to kamera wa, gokai de gozaimasu.",
            id: "Kabel sambungan dan kamera ada di lantai 5.",
            audio: "えんちょうこーどとかめらは、ごかいでございます。"
          },
          {
            speaker: "Arif",
            jp: "ありがとうございます。あと、くつはなんがいですか？",
            romaji: "Arigatou gozaimasu. Ato, kutsu wa nangai desu ka?",
            id: "Terima kasih. Lalu, bagian sepatu di lantai berapa?",
            audio: "ありがとうございます。あと、くつはなんがいですか？"
          },
          {
            speaker: "Resepsionis",
            jp: "くつは3がい、レストランは7かいです。しょくひんうりばは、ちか1かいにあります。",
            romaji: "Kutsu wa sangai, resutoran wa nanakai desu. Shokuhin uriba wa, chika ikkai ni arimasu.",
            id: "Sepatu di lantai 3, restoran di lantai 7. Area makanan ada di basemen 1 (B1F).",
            audio: "くつはさんがい、れすとらんはななかいです。しょくひんうりばは、ちかいっかいにあります。"
          },
          { speaker: "Arif", jp: "けしょうしつは、どこですか？", romaji: "Keshoushitsu wa, doko desu ka?", id: "Toilet / ruang riasnya di mana ya?", audio: "けしょうしつは、どこですか？" },
          {
            speaker: "Resepsionis",
            jp: "エレベーターのよこにございます。どうぞ、ごあんないします。",
            romaji: "Erebeetaa no yoko ni gozaimasu. Douzo, go-annai shimasu.",
            id: "Ada di samping lift. Mari saya antar/tunjukkan.",
            audio: "えれべーたーのよこにございます。どうぞ、ごあんないします。"
          }
        ]
      },
      {
        title: "Dialog 3 · Menahan Pintu Lift & Cari Barang di Toko",
        context: "Saat naik lift menuju lantai 5 bersama seorang ibu membawa kereta bayi, Arif membantu menahan tombol buka pintu dengan sopan.",
        note: "Di Jepang, orang yang berdiri dekat panel lift hampir selalu menahan tombol あく (buka) sampai semua penumpang selesai masuk atau keluar. Jangan salah menekan しまる (tutup) ketika masih ada orang yang berjalan masuk!",
        lines: [
          {
            speaker: "Arif",
            jp: "あ、どうぞおはいりください！あくボタンをおしています。",
            romaji: "A, douzo ohairi kudasai! Aku botan o oshite imasu.",
            id: "Oh, silakan masuk! Saya tahan tombol bukanya.",
            audio: "あ、どうぞおはいりください！あくぼたんをおしています。"
          },
          {
            speaker: "Penumpang",
            jp: "ありがとうございます。たすかります。なんがいですか？",
            romaji: "Arigatou gozaimasu. Tasukarimasu. Nangai desu ka?",
            id: "Terima kasih, sangat membantu. Mau ke lantai berapa?",
            audio: "ありがとうございます。たすかります。なんがいですか？"
          },
          { speaker: "Arif", jp: "5かいをおねがいします。", romaji: "Gokai o onegaishimasu.", id: "Tolong lantai 5.", audio: "ごかいをおねがいします。" },
          {
            speaker: "Penumpang",
            jp: "はい、おしましたよ。きょうはあめですね。",
            romaji: "Hai, oshimashita yo. Kyou wa ame desu ne.",
            id: "Sudah saya tekan ya. Hari ini hujan ya.",
            audio: "はい、おしましたよ。きょうはあめですね。"
          },
          {
            speaker: "Arif",
            jp: "そうですね。いりぐちのかさたてに、かさをいれてきました。",
            romaji: "Sou desu ne. Iriguchi no kasatate ni, kasa o irete kimashita.",
            id: "Benar. Saya sudah menaruh payung di rak payung pintu masuk tadi.",
            audio: "そうですね。いりぐちのかさたてに、かさをいれてきました。"
          }
        ]
      },
      {
        title: "Dialog 4 · Berkomentar & Memilih Barang Bersama Teman",
        context: "Selesai membeli kabel, Arif dan Yuka mampir ke bagian pakaian dan tas untuk memilih tas kerja baru sambil saling memberi pendapat.",
        note: "Untuk berkata spontan pada diri sendiri cukup ucapkan かわいい！ atau すてき！ tanpa ですね. Jika mengajak teman berdiskusi, tambahkan ですね agar meminta empati. Pola warna/ukuran + の (くろいの, おおきいの) mencegah kita mengulang nama barang terus-menerus.",
        lines: [
          {
            speaker: "Arif",
            jp: "あ、このコート、おしゃれですね！このくろいバッグも、かっこいい！",
            romaji: "A, kono kooto, oshare desu ne! Kono kuroi baggu mo, kakkoii!",
            id: "Oh, mantel ini modis banget ya! Tas hitam ini juga keren!",
            audio: "あ、このこーと、おしゃれですね！このくろいばっぐも、かっこいい！"
          },
          {
            speaker: "Yuka",
            jp: "ほんとう。それに、とてもかるそうですね。このバッグ、どうですか？",
            romaji: "Hontou. Sore ni, totemo karusou desu ne. Kono baggu, dou desu ka?",
            id: "Iya betul. Selain itu kelihatannya ringan banget. Kalau tas ini bagaimana?",
            audio: "ほんとう。それに、とてもかるそうですね。このばっぐ、どうですか？"
          },
          {
            speaker: "Arif",
            jp: "あおいのも、かわいいですね。でも、ちょっとちいさいですね。",
            romaji: "Aoi no mo, kawaii desu ne. Demo, chotto chiisai desu ne.",
            id: "Yang biru juga lucu ya. Tapi ukurannya agak kecil sedikit.",
            audio: "あおいのも、かわいいですね。でも、ちょっとちいさいですね。"
          },
          {
            speaker: "Yuka",
            jp: "じゃあ、てんいんさんにききましょう。もうすこしおおきいのは、ありますか？",
            romaji: "Jaa, ten'in-san ni kikimashou. Mou sukoshi ookii no wa, arimasu ka?",
            id: "Kalau begitu ayo tanya stafnya. Apakah ada yang sedikit lebih besar?",
            audio: "じゃあ、てんいんさんにききましょう。もうすこしおおきいのは、ありますか？"
          },
          {
            speaker: "Staf",
            jp: "はい、こちらにございます。しろいのとくろいのが、にんきですよ。",
            romaji: "Hai, kochira ni gozaimasu. Shiroi no to kuroi no ga, ninki desu yo.",
            id: "Ya, ada di sebelah sini. Yang putih dan yang hitam sedang populer lho.",
            audio: "はい、こちらにございます。しろいのとくろいのが、にんきですよ。"
          }
        ]
      },
      {
        title: "Dialog 5 · Minta Ukuran & Warna Lain lalu Coba di Ruang Pas",
        context: "Arif mencari jaket kasual di toko pakaian. Karena ukuran di rak terasa kekecilan, ia meminta ukuran dan warna lain kepada staf lalu mencobanya di ruang pas (しちゃくしつ).",
        note: "Ungkapan wajib saat belanja baju di Jepang: べつのサイズはありますか？ (apakah ada ukuran lain?), べつのいろはありますか？ (apakah ada warna lain?), dan しちゃくしてもいいですか？ (bolehkah dicoba?). Di ruang pas (しちゃくしつ), biasanya kamu wajib melepas sepatu sebelum naik ke atas karpet dan memakai penutup wajah (フェイスカバー) untuk atasan berwarna terang.",
        lines: [
          {
            speaker: "Arif",
            jp: "すみません。このジャケットの、Lサイズはありますか？",
            romaji: "Sumimasen. Kono jaketto no, eru-saizu wa arimasu ka?",
            id: "Permisi. Apakah ada ukuran L untuk jaket ini?",
            audio: "すみません。このじゃけっとの、えるさいずはありますか？"
          },
          {
            speaker: "Staf",
            jp: "しょうしょうおまちください。あ、はい、こちらにLサイズがございます。",
            romaji: "Shoushou omachi kudasai. A, hai, kochira ni eru-saizu ga gozaimasu.",
            id: "Mohon tunggu sebentar ya. Oh ya, ukuran L-nya ada di sini.",
            audio: "しょうしょうおまちください。あ、はい、こちらにえるさいずがございます。"
          },
          {
            speaker: "Arif",
            jp: "ありがとうございます。べつのいろはありますか？",
            romaji: "Arigatou gozaimasu. Betsu no iro wa arimasu ka?",
            id: "Terima kasih. Apakah ada warna lain?",
            audio: "ありがとうございます。べつのいろはありますか？"
          },
          {
            speaker: "Staf",
            jp: "はい、くろいのと、こんいろのがございますよ。",
            romaji: "Hai, kuroi no to, kon'iro no ga gozaimasu yo.",
            id: "Ya, ada yang warna hitam dan yang warna biru dongker (navy).",
            audio: "はい、くろいのと、こんいろのがございますよ。"
          },
          {
            speaker: "Arif",
            jp: "こんいろのもすてきですね。これ、しちゃくしてもいいですか？",
            romaji: "Kon'iro no mo suteki desu ne. Kore, shichaku shite mo ii desu ka?",
            id: "Yang warna biru dongker juga keren ya. Bolehkah saya coba yang ini?",
            audio: "こんいろのもすてきですね。これ、しちゃくしてもいいですか？"
          },
          {
            speaker: "Staf",
            jp: "はい、どうぞ。しちゃくしつは、あのおくにございます。くつをぬいでどうぞ。",
            romaji: "Hai, douzo. Shichakushitsu wa, ano oku ni gozaimasu. Kutsu o nuide douzo.",
            id: "Ya, silakan. Ruang pas ada di bagian dalam sana. Silakan lepas sepatu terlebih dahulu.",
            audio: "はい、どうぞ。しちゃくしつは、あのおくにございます。くつをぬいでどうぞ。"
          },
          {
            speaker: "Arif",
            jp: "（しちゃくのあと）サイズはちょうどいいです！このこんいろのをかいます。",
            romaji: "(Shichaku no ato) Saizu wa choudo ii desu! Kono kon'iro no o kaimasu.",
            id: "(Setelah mencoba) Ukurannya pas sekali! Saya beli yang warna biru dongker ini.",
            audio: "さいずはちょうどいいです！このこんいろのをかいます。"
          },
          {
            speaker: "Staf",
            jp: "かしこまりました。おかいけいは、あちらのレジへどうぞ！",
            romaji: "Kashikomarimashita. Okaikei wa, achira no reji e douzo!",
            id: "Baik, saya mengerti. Untuk pembayaran silakan ke kasir sebelah sana!",
            audio: "かしこまりました。おかいけいは、あちらのれじへどうぞ！"
          }
        ]
      },
      {
        title: "Dialog 6 · Cari Suvenir di Toko Serba Ada: Lantai & Warna",
        context: "Arif ingin membeli suvenir untuk keluarganya di toko serba ada. Ia menanyakan lantai tempat suvenir, jenis barang yang dijual, lalu memilih kotak merah dan membeli dua buah.",
        note: "Untuk menyatakan barang yang diinginkan dengan sopan, gunakan 〜がほしいんですが…. Menanyakan lantai memakai なんがいですか？, sedangkan nama lantai memakai 1がい, 2がい, dan seterusnya. Saat membandingkan warna atau bentuk, gunakan kata sifat + の seperti あかいの.",
        lines: [
          {
            speaker: "Arif",
            jp: "すみません、おみやげがほしいんですが、おみやげはなんがいですか？",
            romaji: "Sumimasen, omiyage ga hoshii n desu ga, omiyage wa nangai desu ka?",
            id: "Permisi, saya ingin membeli suvenir, suvenir ada di lantai berapa?",
            audio: "すみません、おみやげがほしいんですが、おみやげはなんがいですか？"
          },
          {
            speaker: "Staf",
            jp: "おみやげは2がいです。エスカレーターのちかくにありますよ。",
            romaji: "Omiyage wa nigai desu. Esukareetaa no chikaku ni arimasu yo.",
            id: "Suvenir ada di lantai 2. Letaknya dekat eskalator, lho.",
            audio: "おみやげは2がいです。エスカレーターのちかくにありますよ。"
          },
          {
            speaker: "Arif",
            jp: "どんなものがありますか？",
            romaji: "Donna mono ga arimasu ka?",
            id: "Barang apa saja yang ada?",
            audio: "どんなものがありますか？"
          },
          {
            speaker: "Staf",
            jp: "おかしやおちゃ、それからちいさいはこなどがあります。",
            romaji: "Okashi ya ocha, sorekara chiisai hako nado ga arimasu.",
            id: "Ada kue, teh, lalu kotak kecil, dan lain-lain.",
            audio: "おかしやおちゃ、それからちいさいはこなどがあります。"
          },
          {
            speaker: "Arif",
            jp: "あかいのがほしいんですが…ありますか？",
            romaji: "Akai no ga hoshii n desu ga... arimasu ka?",
            id: "Saya ingin yang merah… ada?",
            audio: "あかいのがほしいんですが…ありますか？"
          },
          {
            speaker: "Staf",
            jp: "はい、ありますよ。こちらです。あかいのはとてもきれいですね！",
            romaji: "Hai, arimasu yo. Kochira desu. Akai no wa totemo kirei desu ne!",
            id: "Ya, ada. Ini dia. Yang merah sangat bagus, ya!",
            audio: "はい、ありますよ。こちらです。あかいのはとてもきれいですね！"
          },
          {
            speaker: "Arif",
            jp: "わあ、かわいい！これはいくらですか？",
            romaji: "Waa, kawaii! Kore wa ikura desu ka?",
            id: "Wah, lucu! Ini berapa harganya?",
            audio: "わあ、かわいい！これはいくらですか？"
          },
          {
            speaker: "Staf",
            jp: "1つ800えんです。",
            romaji: "Hitotsu happyaku en desu.",
            id: "Satu buah 800 yen.",
            audio: "1つ800えんです。"
          },
          {
            speaker: "Arif",
            jp: "じゃあ、これを2つください。かぞくへのおみやげです。",
            romaji: "Jaa, kore o futatsu kudasai. Kazoku e no omiyage desu.",
            id: "Kalau begitu, tolong dua buah ini. Ini suvenir untuk keluarga.",
            audio: "じゃあ、これを2つください。かぞくへのおみやげです。"
          },
          {
            speaker: "Staf",
            jp: "ありがとうございます！かわいいふくろにいれますね。",
            romaji: "Arigatou gozaimasu! Kawaii fukuro ni iremasu ne.",
            id: "Terima kasih banyak! Saya masukkan ke kantong yang lucu, ya.",
            audio: "ありがとうございます！かわいいふくろにいれますね。"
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
        title: "➊ Menyatakan Barang yang Dicari: N がほしいんですが…",
        formula: "(Barang) + が ほしいんですが、どこで かえますか？ / どこに ありますか？",
        explain: "Pola 〜がほしいんですが digunakan untuk menjelaskan kebutuhan kita dengan sopan sekaligus meminta saran atau bantuan lawan bicara. Seperti halnya kata すき, benda yang diinginkan selalu ditandai partikel が (でんちがほしい). Saat mencari tahu toko mana yang menjualnya, lanjutkan dengan どこでかえますか？ (bisa dibeli di mana?). Saat sudah berada di dalam toko, cukup ucapkan 〜がほしいんですが… agar staf langsung mengarahkanmu ke raknya.",
        pitfall: "Banyak pemelajar Indonesia keliru mengucapkan でんちをほしいんですが. Ingat selalu memakai partikel が untuk ほしい! Jangan pula lupa kata んですが di ujungnya agar permintaan terdengar lembut dan bukan seperti perintah.",
        examples: [
          {
            jp: "ドライバーがほしいんですが、どこでかえますか？",
            romaji: "Doraibaa ga hoshii n desu ga, doko de kaemasu ka?",
            id: "Saya butuh obeng, bisa beli di mana ya?",
            audio: "どらいばーがほしいんですが、どこでかえますか？"
          },
          { jp: "ホームセンターにありますよ。", romaji: "Hoomu sentaa ni arimasu yo.", id: "Ada di toko perkakas (home center) kok.", audio: "ほーむせんたーにありますよ。" },
          {
            jp: "ドライヤーがほしいんですが、なんがいですか？",
            romaji: "Doraiyaa ga hoshii n desu ga, nangai desu ka?",
            id: "Saya mencari pengering rambut, di lantai berapa ya?",
            audio: "どらいやーがほしいんですが、なんがいですか？"
          },
          {
            jp: "すみません。USBメモリがほしいんですが…",
            romaji: "Sumimasen. Yuu-esu-bii memori ga hoshii n desu ga...",
            id: "Permisi. Saya sedang mencari flashdisk USB...",
            audio: "すみません。ゆーえすびーめもりがほしいんですが"
          }
        ]
      },
      {
        title: "➋ Mengungkapkan Kesan Barang: 〜ですね vs 〜！",
        formula: "Ajak bicara teman: ナA / イA-い + ですね · Spontan: かわいい！ / すてき！",
        explain: "Saat melihat barang di toko bersama teman, tambahkan akhiran ですね untuk menyampaikan kesan sekaligus mengundang tanggapan mereka (おしゃれですね, おもしろいですね). Sebaliknya, ketika perasaan terucap secara spontan begitu saja tanpa mengharapkan persetujuan khusus, cukup katakan bentuk pendeknya seperti かわいい！ atau かっこいい！. Membedakan keduanya membuat bahasa Jepangmu terasa sangat luwes dan alami.",
        pitfall: "Hindari memakai ですね ketika sedang bergumam sendirian tanpa lawan bicara. Selain itu, perhatikan untuk kata sifat な tidak perlu menambah な sebelum ですね (katakan おしゃれですね, bukan おしゃれなですね).",
        examples: [
          { jp: "このコート、おしゃれですね。", romaji: "Kono kooto, oshare desu ne.", id: "Mantel ini modis sekali ya.", audio: "このこーと、おしゃれですね。" },
          { jp: "このかさ、おもしろいですね。", romaji: "Kono kasa, omoshiroi desu ne.", id: "Payung ini unik sekali ya.", audio: "このかさ、おもしろいですね。" },
          { jp: "このバッグ、かわいい！", romaji: "Kono baggu, kawaii!", id: "Tas ini lucu banget!", audio: "このばっぐ、かわいい！" },
          {
            jp: "このシャツ、かっこいい！それに、やすいですね。",
            romaji: "Kono shatsu, kakkoii! Sore ni, yasui desu ne.",
            id: "Kemeja ini keren! Selain itu, murah juga ya.",
            audio: "このしゃつ、かっこいい！それに、やすいですね。"
          }
        ]
      },
      {
        title: "➌ Menghitung Lantai Gedung: 〜かい / 〜がい & なんがい",
        formula: "1かい (いっかい) · 3がい (さんがい) · 6かい (ろっかい) · 8かい (はっかい) · 10かい (じゅっかい)",
        explain: "Di Jepang, lantai dasar langsung dihitung lantai 1 (1F = いっかい), tidak memakai istilah G/LG. Beberapa angka mengalami perubahan bunyi agar lebih mudah diucapkan cepat: angka 1, 6, 8, dan 10 mengalami bunyi ganda (っ), sedangkan angka 3 dan kata tanya なん berubah menjadi bunyi tebal がい (さんがい, なんがい). Untuk lantai bawah tanah tambahkan ちか di depannya, misalnya B1F disebut ちかいっかい.",
        pitfall: "Kesalahan paling umum adalah membaca 3F sebagai さんかい atau bertanya なんかいですか？. Biasakan lidah dengan suara 'g': さんがい (3F) dan なんがい (lantai berapa?).",
        table: [
          { col1: "Lantai", col2: "Cara Baca Kana", col3: "Catatan" },
          { col1: "1F / B1F", col2: "いっかい / ちかいっかい", col3: "Lantai dasar / basemen 1" },
          { col1: "3F", col2: "さんがい", col3: "Bunyi berubah ke 'g'" },
          { col1: "6F / 8F / 10F", col2: "ろっかい / はっかい / じゅっかい", col3: "Pakai konsonan ganda っ" },
          { col1: "Tanya lantai", col2: "なんがい？", col3: "Pakai bunyi 'g'" }
        ],
        examples: [
          { jp: "カメラは、なんがいですか？", romaji: "Kamera wa, nangai desu ka?", id: "Bagian kamera ada di lantai berapa?", audio: "かめらは、なんがいですか？" },
          { jp: "くつは、3がいにあります。", romaji: "Kutsu wa, sangai ni arimasu.", id: "Sepatu ada di lantai 3.", audio: "くつは、さんがいにあります。" },
          { jp: "しょくひんは、ちか1かいです。", romaji: "Shokuhin wa, chika ikkai desu.", id: "Area makanan ada di basemen 1.", audio: "しょくひんは、ちかいっかいです。" },
          { jp: "レストランは、7かいにございます。", romaji: "Resutoran wa, nanakai ni gozaimasu.", id: "Restoran berada di lantai 7.", audio: "れすとらんは、ななかいにございます。" }
        ]
      },
      {
        title: "➍ Kata Ganti Barang Supaya Tidak Berulang: (sifat) + の",
        formula: "Kata sifat い + の / Kata sifat な + な + の (contoh: くろいの, おおきいの, きれいなの)",
        explain: "Saat sedang menunjuk beberapa pilihan warna, ukuran, atau harga di rak yang sama, kita tidak perlu terus-menerus mengulang kata benda seperti くろいバッグやあおいバッグ. Cukup ganti nama barangnya dengan partikel の di belakang kata sifat: くろいの (yang hitam), もうすこしおおきいの (yang sedikit lebih besar), atau やすいの (yang murah). Pola ringkas ini amat membantu saat berbelanja pakaian atau sepatu.",
        pitfall: "Jika yang dipakai adalah kata sifat な (seperti きれい atau おしゃれ), wajib sisipkan な sebelum の menjadi きれいなの atau おしゃれなの, jangan langsung きれいの.",
        examples: [
          { jp: "このくろいの、いいですね！", romaji: "Kono kuroi no, ii desu ne!", id: "Yang hitam ini bagus ya!", audio: "このくろいの、いいですね！" },
          { jp: "もうすこしおおきいのは、ありますか？", romaji: "Mou sukoshi ookii no wa, arimasu ka?", id: "Apakah ada yang sedikit lebih besar?", audio: "もうすこしおおきいのは、ありますか？" },
          { jp: "あかいのも、とてもすてきですよ。", romaji: "Akai no mo, totemo suteki desu yo.", id: "Yang merah juga sangat keren lho.", audio: "あかいのも、とてもすてきですよ。" },
          { jp: "かるくてやすいのがほしいです。", romaji: "Karukute yasui no ga hoshii desu.", id: "Saya ingin yang ringan dan murah.", audio: "かるくてやすいのがほしいです。" }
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
          {
            tag: "B1F",
            badge: "Depachika",
            jp: "地下[ちか]1階[いっかい]・食品[しょくひん]",
            romaji: "Chika ikkai / Shokuhin",
            id: "Lantai basemen 1: bahan makanan, bento, & kue",
            audio: "ちかいっかい、しょくひん"
          }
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
        title: "Kenali Jenis Toko Harian di Jepang",
        body: "Jepang punya spesialisasi toko yang praktis sekali: コンビニ buka 24 jam untuk makanan cepat saji, cetak dokumen, hingga bayar tagihan. Toko 100えんショップ (disingkat 100きん) menjual barang dapur, alat tulis, dan perlengkapan rumah super lengkap dengan harga dasar ¥100 sebelum pajak. ドラッグストア menjual obat bebas, kosmetik, bahkan camilan murah, sedangkan かでんりょうはんてん (toko elektronik besar) adalah surga gadget dan peralatan rumah tangga."
      },
      {
        title: "Kode Lantai (1F/B1F/RF) & Tombol Lift",
        body: "Berbeda dengan beberapa gedung di negara lain yang memakai huruf G atau LG, di Jepang lantai sejajar tanah langsung disebut 1F (いっかい). Lantai basemen ditulis B1F (ちかいっかい) yang di mal besar terkenal sebagai surga makanan siap saji, sedangkan RF/R (おくじょう) adalah atap. Di dalam lift, kenali tombol あく (buka) dan しまる (tutup)—tahanlah あく saat masih ada orang masuk atau keluar."
      },
      {
        title: "Budaya Payung & Rak Payung saat Hujan",
        body: "Saat gerimis saja, banyak orang Jepang langsung membuka payung lipat (おりたたみがさ) yang selalu disimpan di tas. Jika lupa membawa, payung plastik transparan murah bisa dibeli di minimarket (sekitar ¥300–¥500) maupun toko 100 yen. Saat masuk toko atau restoran ketika hujan, jangan bawa payung basah menetes—masukkan ke kantong plastik payung di pintu masuk atau simpan di rak payung (かさたて)."
      },
      {
        title: "Ragam Sebutan Toilet & Toilet Multifungsi",
        body: "Di papan petunjuk Jepang kamu akan menemukan beberapa istilah untuk toilet gratis: トイレ (santai/umum), おてあらい (sopan sehari-hari), dan けしょうしつ (halus di mal atau hotel). Hindari istilah lama yang terlalu langsung. Perhatikan juga fasilitas だれでもトイレ atau たきのうトイレ (bertanda hijau) yang luas untuk kursi roda, kereta bayi, maupun ganti popok; cukup tekan tombol buka dan kunci dari dalam."
      }
    ],
    quiz: [
      {
        prompt: "Kamu ingin memberi tahu staf bahwa kamu mencari baterai dan menanyakan tempat membelinya. Kalimat paling alami adalah…",
        audio: "でんちがほしいんですがどこでかえますか",
        options: [
          "でんちをほしいんですが、なんがいですか？",
          "でんちで、おります。",
          "でんちは、おもしろいですね。",
          "でんちがほしいんですが、どこでかえますか？"
        ],
        optionRomajis: [
          "Denchi o hoshii n desu ga, nangai desu ka?",
          "Denchi de, orimasu.",
          "Denchi wa, omoshiroi desu ne.",
          "Denchi ga hoshii n desu ga, doko de kaemasu ka?"
        ],
        answer: 3,
        explain: "Benda yang diinginkan selalu memakai partikel が di depan ほしい, dan tempat membeli ditanyakan dengan どこでかえますか？."
      },
      {
        prompt: "Cara baca yang benar untuk 3F, B1F, dan pertanyaan 'lantai berapa?' adalah…",
        audio: "さんがいとちかいっかいとなんがい",
        options: [
          "さんかい · ちかいちかい · なんかい",
          "さんがい · ちかいっかい · なんがい",
          "さんはい · しかいっかい · なんぱい",
          "さんがい · ちかいちかい · なんかい"
        ],
        optionRomajis: [
          "Sankai · chika ichikai · nankai",
          "Sangai · chika ikkai · nangai",
          "Sanhai · shika ikkai · nanpai",
          "Sangai · chika ichikai · nankai"
        ],
        answer: 1,
        explain: "3F dibaca さんがい, B1F dibaca ちかいっかい, dan lantai berapa dibaca なんがい."
      },
      {
        prompt: "Kamu melihat papan toilet hijau bertuliskan たきのうトイレ (atau だれでもトイレ). Artinya fasilitas ini…",
        audio: "たきのうといれ",
        options: [
          "Toilet luas multifungsi ramah kursi roda & kereta bayi",
          "Toilet khusus karyawan gedung saja",
          "Toilet berbayar menggunakan kartu IC",
          "Pintu darurat khusus kebakaran"
        ],
        optionRomajis: [
          "Toilet luas multifungsi ramah kursi roda & kereta bayi",
          "Toilet khusus karyawan gedung saja",
          "Toilet berbayar menggunakan kartu IC",
          "Pintu darurat khusus kebakaran"
        ],
        answer: 0,
        explain: "たきのうトイレ adalah toilet multifungsi yang luas dengan fasilitas ramah disabilitas dan orang tua membawa bayi."
      },
      {
        prompt: "Di rak tas, kamu ingin bertanya 'Apakah ada yang sedikit lebih besar?' tanpa mengulang kata バッグ. Kalimat yang tepat adalah…",
        audio: "もうすこしおおきいのはありますか",
        options: [
          "もうすこし おおきく は、ありますか？",
          "もうすこし おおきいな は、ありますか？",
          "もうすこし おおきいの は、ありますか？",
          "もうすこし おおきい を、きますか？"
        ],
        optionRomajis: [
          "Mou sukoshi ookiku wa, arimasu ka?",
          "Mou sukoshi ookii na wa, arimasu ka?",
          "Mou sukoshi ookii no wa, arimasu ka?",
          "Mou sukoshi ookii o, kimasu ka?"
        ],
        answer: 2,
        explain: "Tambahkan の langsung setelah kata sifat い (おおきいの) untuk menggantikan nama barang yang sudah jelas."
      },
      {
        prompt: "Untuk membeli perlengkapan dapur murah dan alat tulis harian seharga sekitar ¥100 per item, toko paling cocok adalah…",
        audio: "ひゃくえんしょっぷ",
        options: [
          "かでんりょうはんてん",
          "100えんショップ (100きん)",
          "あんないじょ",
          "コインロッカー"
        ],
        optionRomajis: [
          "Kadenryouhanten",
          "Hyaku-en shoppu (hyakkin)",
          "Annaijo",
          "Koin rokkaa"
        ],
        answer: 1,
        explain: "100えんショップ (sering disingkat 100きん) menyediakan kebutuhan rumah tangga lengkap dengan harga sangat terjangkau."
      },
      {
        prompt: "Saat hujan di Jepang dan baru masuk toko, ada seorang nenek hendak ikut masuk lift tepat di depanmu. Tombol yang kamu tekan adalah…",
        audio: "あく",
        options: [
          "Tombol しまる agar lift segera jalan",
          "Tombol darurat di sudut atas",
          "Tombol RF ke atap gedung",
          "Tombol あく untuk menahan pintu tetap terbuka"
        ],
        optionRomajis: [
          "Tombol shimaru agar lift segera jalan",
          "Tombol darurat di sudut atas",
          "Tombol RF ke atap gedung",
          "Tombol aku untuk menahan pintu tetap terbuka"
        ],
        answer: 3,
        explain: "Menahan tombol あく (buka) sampai penumpang lain masuk dengan aman adalah etika dasar lift di Jepang."
      },
      {
        prompt: "Ukuran jaket yang dipajang di rak terlalu kecil. Kalimat paling tepat untuk menanyakan ukuran L kepada staf adalah…",
        audio: "このじゃけっとのえるさいずはありますか",
        options: [
          "すみません。このジャケットの、Lサイズは ありますか？",
          "すみません。このジャケットは、なんがいですか？",
          "すみません。このジャケットを、おしてください。",
          "すみません。このジャケットは、どこでおりますか？"
        ],
        optionRomajis: [
          "Sumimasen. Kono jaketto no, eru-saizu wa arimasu ka?",
          "Sumimasen. Kono jaketto wa, nangai desu ka?",
          "Sumimasen. Kono jaketto o, oshite kudasai.",
          "Sumimasen. Kono jaketto wa, doko de orimasu ka?"
        ],
        answer: 0,
        explain: "Gunakan pola (barang) の (ukuran) はありますか？ untuk mengecek ketersediaan ukuran lain di toko pakaian."
      },
      {
        prompt: "Staf membawakan jaket berwarna biru dongker. Kamu ingin meminta izin mencobanya di ruang pas. Ucapkan…",
        audio: "これ、しちゃくしてもいいですか",
        options: [
          "これ、かえっても いいですか？",
          "これ、やめても いいですか？",
          "これ、しちゃくしても いいですか？",
          "これ、あたためても いいですか？"
        ],
        optionRomajis: [
          "Kore, kaette mo ii desu ka?",
          "Kore, yamete mo ii desu ka?",
          "Kore, shichaku shite mo ii desu ka?",
          "Kore, atatamete mo ii desu ka?"
        ],
        answer: 2,
        explain: "しちゃくします berarti mencoba pakaian di toko. Jebakan: あたためます adalah menghangatkan makanan di minimarket."
      },
      {
        prompt: "Saat masuk ke dalam ruang pas (しちゃくしつ) toko pakaian di Jepang, etika yang paling umum adalah…",
        audio: "くつをぬいでどうぞ",
        options: [
          "Membawa minuman panas terbuka agar tidak haus",
          "Melepas sepatu sebelum naik ke karpet dan memakai penutup wajah untuk atasan berwarna terang",
          "Meninggalkan semua gantungan baju di luar pintu toko",
          "Membayar dulu di kasir sebelum mencoba ukuran"
        ],
        optionRomajis: [
          "Membawa minuman panas terbuka agar tidak haus",
          "Melepas sepatu sebelum naik ke karpet dan memakai penutup wajah untuk atasan berwarna terang",
          "Meninggalkan semua gantungan baju di luar pintu toko",
          "Membayar dulu di kasir sebelum mencoba ukuran"
        ],
        answer: 1,
        explain: "Penutup wajah mencegah noda riasan menempel di baju terang, dan sepatu dilepas agar karpet ruang pas tetap bersih."
      },
      {
        prompt: "Saat memilih jaket, kamu berkata: こんいろのも、すてきですね。 Arti kalimat tersebut adalah…",
        audio: "こんいろのもすてきですね",
        options: [
          "Yang ukuran kecil harganya terlalu mahal",
          "Yang warna hitam sedang habis stok",
          "Yang ini agak aneh bentuknya",
          "Yang warna biru dongker juga menawan / bagus ya"
        ],
        optionRomajis: [
          "Yang ukuran kecil harganya terlalu mahal",
          "Yang warna hitam sedang habis stok",
          "Yang ini agak aneh bentuknya",
          "Yang warna biru dongker juga menawan / bagus ya"
        ],
        answer: 3,
        explain: "こんいろ adalah biru dongker (navy), の menggantikan kata benda jaket, dan すてき berarti bagus sekali/menawan."
      },
      {
        prompt: "Pada papan panduan lantai mal (フロアガイド), arti istilah おくじょう dan ふじんふく berturut-turut adalah…",
        audio: "おくじょうとふじんふく",
        options: [
          "Atap gedung (area istirahat) dan pakaian wanita",
          "Basemen 1 makanan dan pakaian olahraga",
          "Pusat informasi dan toko obat harian",
          "Pintu keluar darurat dan ruang menyusui"
        ],
        optionRomajis: [
          "Atap gedung (area istirahat) dan pakaian wanita",
          "Basemen 1 makanan dan pakaian olahraga",
          "Pusat informasi dan toko obat harian",
          "Pintu keluar darurat dan ruang menyusui"
        ],
        answer: 0,
        explain: "おくじょう biasanya menjadi taman terbuka di atap gedung (RF), sedangkan ふじんふく adalah area pakaian wanita."
      },
      {
        prompt: "Perbedaan penomoran lantai sejajar tanah di gedung Jepang dibanding beberapa negara lain adalah…",
        audio: "いっかいとちかいっかい",
        options: [
          "Selalu memakai huruf G (Ground)",
          "Tidak memiliki lantai basemen sama sekali",
          "Lantai sejajar tanah langsung disebut 1F (いっかい), dan bawah tanah pertama disebut B1F (ちかいっかい)",
          "Semua gedung mal memakai huruf L untuk lantai pertama"
        ],
        optionRomajis: [
          "Selalu memakai huruf G (Ground)",
          "Tidak memiliki lantai basemen sama sekali",
          "Lantai sejajar tanah langsung disebut 1F (ikkai), dan bawah tanah pertama disebut B1F (chika ikkai)",
          "Semua gedung mal memakai huruf L untuk lantai pertama"
        ],
        answer: 2,
        explain: "Di Jepang jangan mencari tombol G di lift karena lantai dasar langsung ditulis 1F (いっかい)."
      },
      {
        prompt: "Setelah kamu memutuskan membeli jaket, staf berkata: おかいけいは、あちらのレジへどうぞ！ Artinya…",
        audio: "おかいけいはあちらのれじへどうぞ",
        options: [
          "Ruang pas ada di lantai paling atas",
          "Untuk pembayaran silakan menuju kasir sebelah sana",
          "Silakan menunggu jaket baru minggu depan",
          "Silakan lepas sepatu sebelum keluar gedung"
        ],
        optionRomajis: [
          "Ruang pas ada di lantai paling atas",
          "Untuk pembayaran silakan menuju kasir sebelah sana",
          "Silakan menunggu jaket baru minggu depan",
          "Silakan lepas sepatu sebelum keluar gedung"
        ],
        answer: 1,
        explain: "おかいけい adalah pembayaran di toko/restoran, dan レジ adalah meja kasir."
      },
      {
        prompt: "Kamu ingin membeli obat flu dan sampo sekaligus dengan banyak promo diskon. Toko yang paling pas dituju adalah…",
        audio: "どらっぐすとあ",
        options: [
          "ドラッグストア",
          "ふるほんや",
          "バスセンター",
          "コインロッカー"
        ],
        optionRomajis: [
          "Doraggusutoa",
          "Furuhon'ya",
          "Basusentaa",
          "Koin rokkaa"
        ],
        answer: 0,
        explain: "ドラッグストア (toko obat/drugstore) menjual obat bebas, sampo, kosmetik, hingga kebutuhan harian dan sering mengadakan セール."
      },
      {
        prompt: "Saat berada di pusat perbelanjaan (mal) atau hotel berbintang, sebutan paling halus untuk toilet pada papan petunjuk adalah…",
        audio: "けしょうしつ",
        options: [
          "あんないじょ",
          "ひじょうぐち",
          "うりば",
          "けしょうしつ"
        ],
        optionRomajis: [
          "Annaijo",
          "Hijouguchi",
          "Uriba",
          "Keshoushitsu"
        ],
        answer: 3,
        explain: "Urutan kehalusan sebutan toilet di Jepang: トイレ (umum/santai), おてあらい (sopan harian), dan けしょうしつ (halus di mal atau hotel)."
      },
      {
        prompt: "Rambu berwarna hijau dengan gambar orang berlari bertuliskan ひじょうぐち di dalam gedung menunjukkan…",
        audio: "ひじょうぐち",
        options: [
          "Lift khusus barang berat",
          "Tempat parkir sepeda motor",
          "Pintu keluar darurat",
          "Toko buku bekas"
        ],
        optionRomajis: [
          "Lift khusus barang berat",
          "Tempat parkir sepeda motor",
          "Pintu keluar darurat",
          "Toko buku bekas"
        ],
        answer: 2,
        explain: "ひじょうぐち adalah pintu keluar darurat yang penting dikenali saat berada di mal, hotel, atau stasiun bawah tanah."
      },
      {
        prompt: "Apa perbedaan nuansa antara mengucapkan かわいい！ dan かわいいですね。 saat melihat tas di toko?",
        audio: "かわいいですね",
        options: [
          "かわいい！ diucapkan spontan pada diri sendiri, sedangkan かわいいですね mengajak teman ikut setuju",
          "かわいい！ hanya dipakai staf kasir, sedangkan かわいいですね dipakai pelanggan",
          "かわいい！ berarti sangat mahal, sedangkan かわいいですね berarti sangat murah",
          "Keduanya hanya boleh digunakan untuk bangunan tua"
        ],
        optionRomajis: [
          "Kawaii! diucapkan spontan pada diri sendiri, sedangkan kawaii desu ne mengajak teman ikut setuju",
          "Kawaii! hanya dipakai staf kasir, sedangkan kawaii desu ne dipakai pelanggan",
          "Kawaii! berarti sangat mahal, sedangkan kawaii desu ne berarti sangat murah",
          "Keduanya hanya boleh digunakan untuk bangunan tua"
        ],
        answer: 0,
        explain: "Akhiran ですね berfungsi meminta empati atau persetujuan lawan bicara terhadap kesan kita."
      },
      {
        prompt: "Keluar dari ruang pas, Arif berkata tersenyum: サイズはちょうどいいです！ Artinya…",
        audio: "さいずはちょうどいいです",
        options: [
          "Ukurannya terlalu sempit di bahu",
          "Ukurannya kebesaran satu nomor",
          "Ukurannya pas sekali",
          "Warnanya berbeda dari di rak"
        ],
        optionRomajis: [
          "Ukurannya terlalu sempit di bahu",
          "Ukurannya kebesaran satu nomor",
          "Ukurannya pas sekali",
          "Warnanya berbeda dari di rak"
        ],
        answer: 2,
        explain: "ちょうどいい berarti tepat sekali atau pas (tidak kebesaran dan tidak kekecilan)."
      },
      {
        prompt: "Pilih kalimat yang benar untuk bertanya 'Apakah ada warna lain?' lalu meminta 'yang warna hitam'.",
        audio: "べつのいろはありますか。くろいのをください。",
        options: [
          "べつな いろは ありますか？ くろい で ください。",
          "べつの いろは ありますか？ くろいの を ください。",
          "べつの いろが おりますか？ くろく を ください。",
          "べつを いろは ありますか？ くろな のを ください。"
        ],
        optionRomajis: [
          "Betsu na iro wa arimasu ka? Kuroi de kudasai.",
          "Betsu no iro wa arimasu ka? Kuroi no o kudasai.",
          "Betsu no iro ga orimasu ka? Kuroku o kudasai.",
          "Betsu o iro wa arimasu ka? Kuro na no o kudasai."
        ],
        answer: 1,
        explain: "Gunakan べつのいろ (warna lain) dan くろいの (yang hitam) agar tidak perlu mengulang nama barang."
      },
      {
        prompt: "Saat hujan, Arif berkata: いりぐちのかさたてに、かさをいれてきました。 Apa yang dia lakukan?",
        audio: "いりぐちのかさたてにかさをいれてきました",
        options: [
          "Membeli payung baru di lantai 5",
          "Mengembalikan payung milik temannya ke kasir",
          "Meninggalkan payung di dalam gerbong kereta",
          "Menaruh payungnya di rak payung dekat pintu masuk"
        ],
        optionRomajis: [
          "Membeli payung baru di lantai 5",
          "Mengembalikan payung milik temannya ke kasir",
          "Meninggalkan payung di dalam gerbong kereta",
          "Menaruh payungnya di rak payung dekat pintu masuk"
        ],
        answer: 3,
        explain: "かさたて adalah rak payung yang biasanya tersedia di depan pintu masuk toko atau gedung agar lantai tidak basah."
      }
    ]
  };

  /* =========================================================================
   * BAB 16 — これ、いくらですか？ / ひきにく 200グラム ください (Can-do 66–70 · Modernisasi 2025–2026)
   * ========================================================================= */
  L[16] = {
    dialogs: [
      {
        title: "Dialog 1 · Tanya Harga, Berat, & Pesan Jumlah Sama (〜ずつ)",
        context: "Rina berbelanja bahan makan malam di supermarket lokal dan membeli beberapa macam buah, daging cincang, serta kue dalam jumlah sama.",
        note: "Perhatikan pemakaian これ (dekat saya), それ (dekat staf), dan あれ (jauh dari keduanya). Saat membeli beberapa jenis barang dalam jumlah sama, tambahkan ずつ di belakang jumlahnya (contoh: 300グラムずつ, 2こずつ) supaya kalimat lebih ringkas dan alami.",
        lines: [
          { speaker: "Rina", jp: "すみません。これは、いくらですか？", romaji: "Sumimasen. Kore wa, ikura desu ka?", id: "Permisi. Yang ini harganya berapa ya?", audio: "すみません。これは、いくらですか？" },
          {
            speaker: "Staf",
            jp: "そのりんごですか？1こ198えんです。きょうはとくばいですよ。",
            romaji: "Sono ringo desu ka? Ikko hyakukyuujuuhachi-en desu. Kyou wa tokubai desu yo.",
            id: "Apel yang itu? Satunya 198 yen. Hari ini sedang promo spesial lho.",
            audio: "そのりんごですか？いっこひゃくきゅうじゅうはちえんです。きょうはとくばいですよ。"
          },
          {
            speaker: "Rina",
            jp: "わあ、やすいですね！じゃあ、あのあかいりんごを2こください。",
            romaji: "Waa, yasui desu ne! Jaa, ano akai ringo o niko kudasai.",
            id: "Wah, murah ya! Kalau begitu, tolong apel merah yang itu 2 buah.",
            audio: "わあ、やすいですね！じゃあ、あのあかいりんごをにこください。"
          },
          { speaker: "Staf", jp: "はい。おにくも、いかがですか？", romaji: "Hai. Oniku mo, ikaga desu ka?", id: "Baik. Apakah dagingnya juga mau sekalian?", audio: "はい。おにくも、いかがですか？" },
          {
            speaker: "Rina",
            jp: "じゃあ、とりにくのひきにくとぎゅうにくを、300グラムずつおねがいします。",
            romaji: "Jaa, toriniku no hikiniku to gyuuniku o, sanbyakuguramu zutsu onegaishimasu.",
            id: "Kalau begitu, tolong daging ayam cincang dan daging sapi masing-masing 300 gram.",
            audio: "じゃあ、とりにくのひきにくとぎゅうにくを、さんびゃくぐらむずつおねがいします。"
          },
          {
            speaker: "Staf",
            jp: "かしこまりました！すぐにおつくりします。",
            romaji: "Kashikomarimashita! Sugu ni otsukuri shimasu.",
            id: "Baik, siap dilaksanakan! Segera saya siapkan.",
            audio: "かしこまりました！すぐにおつくりします。"
          }
        ]
      },
      {
        title: "Dialog 2 · Kasir Konbini: Hangatkan Bento, Sumpit, & Kantong",
        context: "Saat istirahat makan siang, Rina membeli bento, onigiri, dan botol teh hijau di minimarket dekat kantornya.",
        note: "Di kasir konbini, tiga pertanyaan langganan staf adalah: あたためますか？ (hangatkan?), おはし／スプーンはいりますか？ (perlu sumpit/sendok?), dan レジぶくろはごりようですか？ (butuh kantong plastik berbayar?). Menolak dengan いいえ、だいじょうぶです terdengar sangat sopan.",
        lines: [
          {
            speaker: "Kasir",
            jp: "いらっしゃいませ。こちらのおべんとう、あたためますか？",
            romaji: "Irasshaimase. Kochira no obentou, atatamemasu ka?",
            id: "Selamat datang. Bento yang ini apakah mau dihangatkan?",
            audio: "いらっしゃいませ。こちらのおべんとう、あたためますか？"
          },
          {
            speaker: "Rina",
            jp: "はい、おねがいします。あと、おはしも1ぜんください。",
            romaji: "Hai, onegaishimasu. Ato, ohashi mo ichizen kudasai.",
            id: "Ya, tolong dihangatkan. Lalu, tolong sumpit juga satu pasang.",
            audio: "はい、おねがいします。あと、おはしもいちぜんください。"
          },
          {
            speaker: "Kasir",
            jp: "かしこまりました。おにぎりは、こんぶとうめ、2つずつでよろしいですか？",
            romaji: "Kashikomarimashita. Onigiri wa, konbu to ume, futatsu zutsu de yoroshii desu ka?",
            id: "Baik. Onigirinya rumput laut (konbu) dan plum asin (ume), masing-masing 2 buah ya?",
            audio: "かしこまりました。おにぎりは、こんぶとうめ、ふたつずつでよろしいですか？"
          },
          { speaker: "Rina", jp: "はい、そうです。おねがいします。", romaji: "Hai, sou desu. Onegaishimasu.", id: "Ya, betul. Terima kasih.", audio: "はい、そうです。おねがいします。" },
          {
            speaker: "Kasir",
            jp: "レジぶくろは、ごりようですか？",
            romaji: "Rejibukuro wa, goriyou desu ka?",
            id: "Apakah memerlukan kantong plastik belanja? (berbayar ¥3–¥5)",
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
        title: "Dialog 3 · Modern セルフレジ, PayPay/QR & Suica/PASMO di HP",
        context: "Jam pulang kerja antrean kasir mengular panjang. Staf mengarahkan Rina ke mesin kasir mandiri khusus non-tunai untuk mempercepat transaksi.",
        note: "Di Jepang tahun 2025–2026, hampir semua konbini dan supermarket besar menyediakan セルフレジ (self-checkout) bertanda キャッシュレスせんよう (khusus non-tunai). Pastikan memilih tombol metode bayar di layar sebelum menempelkan HP untuk Suica/PASMO atau memindai kode QR PayPay.",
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
            id: "Permisi, apakah bisa membayar pakai PayPay?",
            audio: "すみません、ぺいぺいはつかえますか？"
          },
          {
            speaker: "Staf",
            jp: "はい、PayPayなどのQRコードけっさいも、スマホのSuicaやPASMOもつかえます。",
            romaji: "Hai, Peipei nado no kyuu-aaru koodo kessai mo, sumaho no Suica ya PASMO mo tsukaemasu.",
            id: "Ya, pembayaran kode QR seperti PayPay maupun Suica dan PASMO digital di HP semuanya bisa dipakai.",
            audio: "はい、ぺいぺいなどのきゅーあーるこーどけっさいも、すまほのすいかやぱすももつかえます。"
          },
          {
            speaker: "Rina",
            jp: "ぜんぶで、1,280えんですね。きょうはスマホのSuicaではらいます！",
            romaji: "Zenbu de, sen-nihyakuhachijuu-en desu ne. Kyou wa sumaho no Suica de haraimasu!",
            id: "Totalnya 1.280 yen ya. Hari ini saya bayar pakai Suica di HP saja!",
            audio: "ぜんぶで、せんにひゃくはちじゅうえんですね。きょうはすまほのすいかではらいます！"
          },
          {
            speaker: "Staf",
            jp: "がめんの「でんしマネー」をおして、ここにタップしてください。",
            romaji: "Gamen no denshi manee o oshite, koko ni tappu shite kudasai.",
            id: "Silakan tekan tombol 'uang elektronik' di layar, lalu tempelkan di sini.",
            audio: "がめんのでんしまねーをおして、ここにたっぷしてください。"
          },
          {
            speaker: "Rina",
            jp: "あ、できました！レシートもとりますね。ありがとうございます！",
            romaji: "A, dekimashita! Reshiito mo torimasu ne. Arigatou gozaimasu!",
            id: "Oh, berhasil! Saya ambil struknya juga ya. Terima kasih banyak!",
            audio: "あ、できました！れしーともとりますね。ありがとうございます！"
          }
        ]
      },
      {
        title: "Dialog 4 · Tanya Harga di Pasar Lokal & Cek Stiker Diskon Malam",
        context: "Akhir pekan, Rina mampir ke kios sayur petani lokal dan toko kue tradisional yang kadang tidak memasang label harga besar, lalu mengecek total dengan pajak.",
        note: "Di pasar tradisional atau toko kecil, bila angka harga terdengar terlalu cepat, jangan ragu meminta staf menunjukkannya di kalkulator atau menulisnya! Ingat juga label ぜいこみ (sudah termasuk pajak) dan ぜいぬき (belum termasuk pajak).",
        lines: [
          {
            speaker: "Rina",
            jp: "すみません。そのカレンダーと、あれはいくらですか？",
            romaji: "Sumimasen. Sono karendaa to, are wa ikura desu ka?",
            id: "Permisi. Kalender yang itu, lalu barang yang di sana harganya berapa?",
            audio: "すみません。そのかれんだーと、あれはいくらですか？"
          },
          {
            speaker: "Penjual",
            jp: "カレンダーは500えん、あのまねきねこは1,200えんです。ぜいこみですよ。",
            romaji: "Karendaa wa gohyaku-en, ano maneki-neko wa sen-nihyaku-en desu. Zeikomi desu yo.",
            id: "Kalendernya 500 yen, patung kucing keberuntungan itu 1.200 yen. Sudah termasuk pajak kok.",
            audio: "かれんだーはごひゃくえん、あのまねきねこはせんにひゃくえんです。ぜいこみですよ。"
          },
          {
            speaker: "Rina",
            jp: "あ、すみません、もういちどおねがいします。スマホでみせてもらえますか？",
            romaji: "A, sumimasen, mou ichido onegaishimasu. Sumaho de misete moraemasu ka?",
            id: "Maaf, boleh diulang sekali lagi? Bisa ditunjukkan angkanya di HP/kalkulator?",
            audio: "あ、すみません、もういちどおねがいします。すまほでみせてもらえますか？"
          },
          {
            speaker: "Penjual",
            jp: "いいですよ。あわせて1,700えんです。あ、たいやきもありますよ。",
            romaji: "Ii desu yo. Awasete sen-nanahyaku-en desu. A, taiyaki mo arimasu yo.",
            id: "Boleh kok. Semuanya jadi 1.700 yen. Oh, ada taiyaki juga lho.",
            audio: "いいですよ。あわせてせんななひゃくえんです。あ、たいやきもありますよ。"
          },
          {
            speaker: "Rina",
            jp: "じゃあ、たいやきを2つください！しんせんえんさつで、だいじょうぶですか？",
            romaji: "Jaa, taiyaki o futatsu kudasai! Shin-sen'en-satsu de, daijoubu desu ka?",
            id: "Kalau begitu, tolong taiyaki 2 buah! Apakah tidak masalah pakai uang kertas 1.000 yen baru?",
            audio: "じゃあ、たいやきをふたつください！しんせんえんさつで、だいじょうぶですか？"
          },
          {
            speaker: "Penjual",
            jp: "はい、だいじょうぶですよ！ありがとうございます。",
            romaji: "Hai, daijoubu desu yo! Arigatou gozaimasu.",
            id: "Ya, tidak masalah kok! Terima kasih banyak.",
            audio: "はい、だいじょうぶですよ！ありがとうございます。"
          }
        ]
      },
      {
        title: "Dialog 5 · Atasi Error Pembayaran di セルフレジ (Suica / PayPay)",
        context: "Saat membayar belanjaan di kasir mandiri supermarket, muncul bunyi error karena saldo Suica kurang. Rina memanggil staf untuk dibantu pindah pembayaran ke PayPay.",
        note: "Jangan panik jika layar セルフレジ berbunyi error atau lampu indikator di atas mesin berkedip merah—staf akan segera datang membantu! Masalah tersering adalah ざんだかぶそく (saldo kartu IC kurang) atau lupa menekan tombol metode bayar sebelum memindai kode QR. Cukup ucapkan すみません、エラーがでました atau はらいかたをかえたいです.",
        lines: [
          {
            speaker: "Rina",
            jp: "あっ、ピッていって、とまりました…すみません、エラーがでました。",
            romaji: "A, pi tte itte, tomarimashita... sumimasen, eraa ga demashita.",
            id: "Oh, berbunyi 'tit' lalu berhenti... permisi, muncul pesan error.",
            audio: "あっ、ぴっていって、とまりました。すみません、えらーがでました。"
          },
          {
            speaker: "Staf",
            jp: "はい、どうされましたか？あっ、Suicaのざんだかがたりないですね。",
            romaji: "Hai, dou saremashita ka? A, Suica no zandaka ga tarinai desu ne.",
            id: "Ya, ada kendala apa ya? Oh, saldo Suica-nya tidak cukup ya.",
            audio: "はい、どうされましたか？あっ、すいかのざんだかがたりないですね。"
          },
          {
            speaker: "Rina",
            jp: "そうなんですか！ここで、PayPayにかえてもいいですか？",
            romaji: "Sou nan desu ka! Koko de, Peipei ni kaete mo ii desu ka?",
            id: "Oh begitu ya! Bolehkah saya ganti bayar pakai PayPay di sini?",
            audio: "そうなんですか！ここで、ぺいぺいにかえてもいいですか？"
          },
          {
            speaker: "Staf",
            jp: "はい、だいじょうぶですよ。まず、がめんの「もどる」をおしてください。",
            romaji: "Hai, daijoubu desu yo. Mazu, gamen no modoru o oshite kudasai.",
            id: "Ya, tidak masalah kok. Pertama, silakan tekan tombol 'kembali' di layar.",
            audio: "はい、だいじょうぶですよ。まず、がめんのもどるをおしてください。"
          },
          {
            speaker: "Rina",
            jp: "もどる、ですね。そのあと、QRコードけっさいをおせばいいですか？",
            romaji: "Modoru, desu ne. Sono ato, kyuu-aaru koodo kessai o oseba ii desu ka?",
            id: "Tombol kembali ya. Setelah itu, tinggal tekan pembayaran kode QR ya?",
            audio: "もどる、ですね。そのあと、きゅーあーるこーどけっさいをおせばいいですか？"
          },
          {
            speaker: "Staf",
            jp: "はい、そうです。スマホのQRコードを、ここのリーダーにみせてください。",
            romaji: "Hai, sou desu. Sumaho no kyuu-aaru koodo o, koko no riidaa ni misete kudasai.",
            id: "Ya, betul. Silakan arahkan kode QR di HP ke pemindai di sini.",
            audio: "はい、そうです。すまほのきゅーあーるこーどを、ここのりーだーにみせてください。"
          },
          {
            speaker: "Rina",
            jp: "あ、おとがなりました！はらえました。たすかりました、ありがとうございます！",
            romaji: "A, oto ga narimashita! Haraemashita. Tasukarimashita, arigatou gozaimasu!",
            id: "Oh, bunyinya sudah keluar! Pembayarannya berhasil. Sangat membantu, terima kasih banyak!",
            audio: "あ、おとがなりました！はらえました。たすかりました、ありがとうございます！"
          }
        ]
      },
      {
        title: "Dialog 6 · Beli Obat di Apotek & Bayar dengan Kartu",
        context: "Rina sedang pilek dan mampir ke apotek dekat stasiun. Ia menanyakan obat batuk yang cocok, membandingkan harga, lalu membeli satu kotak dan membayar dengan kartu kredit.",
        note: "Di apotek Jepang, tunjukkan gejala dengan kata seperti せきがでます. Untuk memilih barang, gunakan この/その/あの N atau これ/それ/あれ. Jika membayar non-tunai, sebutkan クレジットカードではらいます. Saat membeli beberapa jenis barang masing-masing satu, gunakan 1つずつ.",
        lines: [
          {
            speaker: "Rina",
            jp: "すみません、せきがでます。このみせにせきのくすりはありますか？",
            romaji: "Sumimasen, seki ga demasu. Kono mise ni seki no kusuri wa arimasu ka?",
            id: "Permisi, saya batuk. Apakah di toko ini ada obat batuk?",
            audio: "すみません、せきがでます。このみせにせきのくすりはありますか？"
          },
          {
            speaker: "Staf",
            jp: "はい、ありますよ。これはどうですか？よくききますよ。",
            romaji: "Hai, arimasu yo. Kore wa dou desu ka? Yoku kikimasu yo.",
            id: "Ya, ada. Bagaimana kalau yang ini? Manjur, lho.",
            audio: "はい、ありますよ。これはどうですか？よくききますよ。"
          },
          {
            speaker: "Rina",
            jp: "これはいくらですか？",
            romaji: "Kore wa ikura desu ka?",
            id: "Ini berapa harganya?",
            audio: "これはいくらですか？"
          },
          {
            speaker: "Staf",
            jp: "それは1,200えんです。あちらのあおいはこは800えんです。",
            romaji: "Sore wa sen nihyaku en desu. Achira no aoi hako wa happyaku en desu.",
            id: "Yang itu 1.200 yen. Kotak biru di sana 800 yen.",
            audio: "それは1,200えんです。あちらのあおいはこは800えんです。"
          },
          {
            speaker: "Rina",
            jp: "あのあおいはこはやすくていいですね。",
            romaji: "Ano aoi hako wa yasukute ii desu ne.",
            id: "Kotak biru di sana murah dan bagus, ya.",
            audio: "あのあおいはこはやすくていいですね。"
          },
          {
            speaker: "Staf",
            jp: "ええ、おすすめですよ。のみかたはかんたんです。",
            romaji: "Ee, osusume desu yo. Nomikata wa kantan desu.",
            id: "Iya, itu rekomendasi, kok. Cara minumnya sederhana.",
            audio: "ええ、おすすめですよ。のみかたはかんたんです。"
          },
          {
            speaker: "Rina",
            jp: "じゃあ、あのあおいはこを1つください。それと、このあかいのどあめとあおいのどあめを1つずつください。",
            romaji: "Jaa, ano aoi hako o hitotsu kudasai. Sore to, kono akai nodoame to aoi nodoame o hitotsu zutsu kudasai.",
            id: "Kalau begitu, tolong satu kotak biru di sana. Lalu, tolong satu permen tenggorokan merah dan satu yang biru ini, masing-masing satu.",
            audio: "じゃあ、あのあおいはこを1つください。それと、このあかいのどあめとあおいのどあめを1つずつください。"
          },
          {
            speaker: "Staf",
            jp: "はい、1つずつですね。おかねはどうしますか？",
            romaji: "Hai, hitotsu zutsu desu ne. Okane wa dou shimasu ka?",
            id: "Baik, masing-masing satu ya. Untuk pembayarannya bagaimana?",
            audio: "はい、1つずつですね。おかねはどうしますか？"
          },
          {
            speaker: "Rina",
            jp: "クレジットカードではらいます。つかえますか？",
            romaji: "Kurejitto kaado de haraimasu. Tsukaemasu ka?",
            id: "Saya bayar dengan kartu kredit. Bisa dipakai?",
            audio: "クレジットカードではらいます。つかえますか？"
          },
          {
            speaker: "Staf",
            jp: "はい、つかえますよ。ありがとうございます！",
            romaji: "Hai, tsukaemasu yo. Arigatou gozaimasu!",
            id: "Ya, bisa dipakai. Terima kasih banyak!",
            audio: "はい、つかえますよ。ありがとうございます！"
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
        title: "➊ Kata Tunjuk Benda: これ · それ · あれ (は) いくらですか？",
        formula: "これ / それ / あれ + は いくらですか？",
        explain: "Sama seperti ここ／そこ／あそこ untuk tempat, trio これ／それ／あれ dipakai menunjuk benda berdasarkan jaraknya dari pembicara dan lawan bicara. これ untuk barang dekat saya, それ untuk barang dekat lawan bicara, dan あれ untuk barang yang jauh dari keduanya. Tambahkan はいくらですか？ untuk bertanya harga secara langsung. Jika kamu dan lawan bicara berdiri berdampingan melihat rak yang sama, barang terdekat tetap これ, agak jauh それ, dan paling jauh あれ.",
        pitfall: "Jangan lupa menyesuaikan sudut pandang saat menjawab! Jika pembeli menunjuk barang di dekatnya dengan これ、いくらですか？, staf akan menunjuk barang itu dari posisinya dengan それ atau menyebut namanya.",
        table: [
          { col1: "Jarak", col2: "Benda (Mandiri) / + N", col3: "Tempat / Arah Sopan" },
          { col1: "こ (dekat saya)", col2: "これ / この N", col3: "ここ / こちら (こっち)" },
          { col1: "そ (dekat lawan)", col2: "それ / その N", col3: "そこ / そちら (そっち)" },
          { col1: "あ (jauh dari keduanya)", col2: "あれ / あの N", col3: "あそこ / あちら (あっち)" }
        ],
        examples: [
          { jp: "これ、いくらですか？", romaji: "Kore, ikura desu ka?", id: "Ini harganya berapa?", audio: "これ、いくらですか？" },
          {
            jp: "あれは、いくらですか？ — あれは6,800えんです。",
            romaji: "Are wa, ikura desu ka? — Are wa rokusen-happyaku-en desu.",
            id: "Yang itu berapa? — Yang itu 6.800 yen.",
            audio: "あれは、いくらですか？あれはろくせんはっぴゃくえんです。"
          },
          { jp: "それ、いいですね。あたらしいバッグですか？", romaji: "Sore, ii desu ne. Atarashii baggu desu ka?", id: "Yang itu bagus ya. Apakah tas baru?", audio: "それ、いいですね。あたらしいばっぐですか？" },
          { jp: "これは、ぜいこみで1,100えんです。", romaji: "Kore wa, zeikomi de sen-hyaku-en desu.", id: "Ini sudah termasuk pajak jadi 1.100 yen.", audio: "これは、ぜいこみでせんひゃくえんです。" }
        ]
      },
      {
        title: "➋ Kata Tunjuk di Depan Kata Benda: この · その · あの N",
        formula: "この / その / あの + (Nama Barang) + は いくらですか？",
        explain: "Bila kamu ingin menyebutkan nama barangnya secara spesifik supaya staf tidak salah melihat objek, jangan memakai これ／それ／あれ, melainkan gunakan この／その／あの tepat di depan kata bendanya. Contohnya そのカレンダー (kalender yang itu), あのバッグ (tas yang di sana), atau このおかし (kue ini). Pola ini juga amat praktis saat meminta staf memperlihatkan barang di etalase kaca dengan 〜をみせてください.",
        pitfall: "Kesalahan tersering adalah mengucapkan これバッグ atau それカレンダー. Ingat aturan emas: これ／それ／あれ berdiri sendiri tanpa kata benda langsung di belakangnya, sedangkan この／その／あの WAJIB diikuti kata benda.",
        examples: [
          { jp: "そのカレンダー、いくらですか？", romaji: "Sono karendaa, ikura desu ka?", id: "Kalender yang itu harganya berapa?", audio: "そのかれんだー、いくらですか？" },
          {
            jp: "すみません。そのとけいをみせてください。",
            romaji: "Sumimasen. Sono tokei o misete kudasai.",
            id: "Permisi. Tolong perlihatkan jam tangan yang itu.",
            audio: "すみません。そのとけいをみせてください。"
          },
          {
            jp: "このおかし、おいしいですか？ — もちろんです！",
            romaji: "Kono okashi, oishii desu ka? — Mochiron desu!",
            id: "Kue ini enak tidak? — Tentu saja enak!",
            audio: "このおかし、おいしいですか？もちろんです！"
          },
          {
            jp: "あのくろいジャケットは、3,980えんです。",
            romaji: "Ano kuroi jaketto wa, sanzen-kyuuhyakuhachijuu-en desu.",
            id: "Jaket hitam di sana harganya 3.980 yen.",
            audio: "あのくろいじゃけっとは、さんぜんきゅうひゃくはちじゅうえんです。"
          }
        ]
      },
      {
        title: "➌ Membeli Beberapa Jenis dalam Jumlah Sama: (jumlah) + ずつ",
        formula: "(Barang A) と (Barang B)、(Jumlah/Berat) + ずつ おねがいします / ください",
        explain: "Ketika memesan dua atau lebih jenis barang dengan jumlah maupun berat yang persis sama, kita tidak perlu mengulang angkanya berkali-kali. Cukup sebutkan daftar barangnya lalu tambahkan ずつ setelah takarannya! Gunakan こ untuk benda bulat kecil, つ untuk hitungan umum, dan グラム untuk daging/lauk timbangan. Contoh: チョコレートケーキとチーズケーキ、2こずつおねがいします (masing-masing 2 potong).",
        pitfall: "Jangan lupa meletakkan ずつ persis setelah kata satuan/berat (2こずつ, 300グラムずつ), bukan di depan barangnya. Untuk angka ratusan dan ribuan yen, waspadai perubahan bunyi: 300 (さんびゃく), 600 (ろっぴゃく), 800 (はっぴゃく), 3.000 (さんぜん).",
        table: [
          { col1: "Satuan / Takaran", col2: "Contoh Pemakaian", col3: "Arti" },
          { col1: "〜こ (benda kecil)", col2: "2こずつ ください", col3: "Masing-masing 2 buah" },
          { col1: "〜つ (hitungan umum)", col2: "3つずつ おねがいします", col3: "Masing-masing 3 buah" },
          { col1: "〜グラム (berat)", col2: "300グラムずつ ください", col3: "Masing-masing 300 gram" }
        ],
        examples: [
          {
            jp: "チョコレートケーキとチーズケーキ、2こずつおねがいします。",
            romaji: "Chokoreeto keeki to chiizu keeki, niko zutsu onegaishimasu.",
            id: "Kue cokelat dan kue keju, tolong masing-masing 2 potong.",
            audio: "ちょこれーとけーきとちーずけーき、にこずつおねがいします。"
          },
          {
            jp: "こんぶとたらことうめ、3つずつください。",
            romaji: "Konbu to tarako to ume, mittsu zutsu kudasai.",
            id: "Onigiri konbu, tarako, dan ume, tolong masing-masing 3.",
            audio: "こんぶとたらことうめ、みっつずつください。"
          },
          {
            jp: "とりにくとぎゅうにく、300グラムずつおねがいします。",
            romaji: "Toriniku to gyuuniku, sanbyakuguramu zutsu onegaishimasu.",
            id: "Daging ayam dan sapi, tolong masing-masing 300 gram.",
            audio: "とりにくとぎゅうにく、さんびゃくぐらむずつおねがいします。"
          },
          { jp: "りんごは、1こ198えんです。", romaji: "Ringo wa, ikko hyakukyuujuuhachi-en desu.", id: "Apel harganya 198 yen per buah.", audio: "りんごは、いっこひゃくきゅうじゅうはちえんです。" }
        ]
      },
      {
        title: "➍ Metode Bayar Modern & Respons Cepat Kasir: 〜で はらいます",
        formula: "(Metode bayar) + で おねがいします / はらいます · いいえ、だいじょうぶです",
        explain: "Partikel で menunjukkan alat pembayaran yang dipakai: げんきんで (tunai), クレジットカードで (kartu kredit), QRコードで / PayPayで (kode QR), dan Suicaで / PASMOで (uang elektronik IC). Saat kasir menawarkan penghangat bento, sumpit, atau kantong berbayar, jawab ramah はい、おねがいします (ya, tolong) atau いいえ、だいじょうぶです (tidak, tidak usah). Kalimat ini jauh lebih sopan dibanding hanya mengatakan いらない.",
        pitfall: "Pemelajar kadang mengucapkan げんきんをはらいます padahal maksudnya membayar memakai tunai. Yang benar adalah げんきんではらいます (pakai で). Bila saldo IC habis, pakai istilah チャージ (isi saldo).",
        examples: [
          { jp: "PayPayでおねがいします。", romaji: "Peipei de onegaishimasu.", id: "Saya bayar pakai PayPay, tolong.", audio: "ぺいぺいでおねがいします。" },
          { jp: "スマホのSuicaではらいます。", romaji: "Sumaho no Suica de haraimasu.", id: "Saya bayar pakai Suica digital di HP.", audio: "すまほのすいかではらいます。" },
          {
            jp: "ふくろはつけますか？ — いいえ、だいじょうぶです。",
            romaji: "Fukuro wa tsukemasu ka? — Iie, daijoubu desu.",
            id: "Pakai kantong? — Tidak, tidak usah terima kasih.",
            audio: "ふくろはつけますか？いいえ、だいじょうぶです。"
          },
          {
            jp: "PASMOを、2,000えんチャージしたいです。",
            romaji: "PASMO o, nisen-en chaaji shitai desu.",
            id: "Saya ingin mengisi saldo PASMO sebesar 2.000 yen.",
            audio: "ぱすもを、にせんえんちゃーじしたいです。"
          }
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
          {
            tag: "IC Card",
            badge: "Tap HP",
            jp: "電子[でんし]マネー（Suica・PASMO）",
            romaji: "Denshi manee",
            id: "Kartu IC fisik atau digital di HP tinggal tap di mesin",
            audio: "でんしまねー、すいか、ぱすも"
          },
          {
            tag: "QR",
            badge: "Scan",
            jp: "コード決済[けっさい]（PayPay など）",
            romaji: "Koodo kessai",
            id: "Pembayaran kode QR populer (PayPay, d-barai, Rakuten Pay)",
            audio: "こーどけっさい、ぺいぺいなど"
          },
          {
            tag: "Kantong",
            badge: "¥3–¥5",
            jp: "レジ袋[ぶくろ] ¥3–¥5",
            romaji: "Rejibukuro 3-5 en",
            id: "Harga kantong plastik standar di konbini & supermarket",
            audio: "れじぶくろ、さんからごえん"
          }
        ]
      }
    ],
    lifeTips: [
      {
        title: "Uang Kertas Baru Jepang (2024–2026) & Koin",
        body: "Jepang memakai uang kertas ¥10.000, ¥5.000, ¥1.000 (serta uang ¥2.000 yang sangat jarang beredar karena banyak mesin tidak menerimanya) dan koin ¥500, ¥100, ¥50, ¥10, ¥5, ¥1. Sejak Juli 2024 hadir seri uang kertas baru dengan potret Eiichi Shibusawa (¥10.000), Umeko Tsuda (¥5.000), dan Shibasaburo Kitasato (¥1.000). Uang lama tetap sah dipakai, meski beberapa mesin tiket tua mungkin belum mendukung seri baru."
      },
      {
        title: "Cara Tanya Harga & Budaya Jarang Menawar",
        body: "Di hampir semua toko, konbini, dan supermarket Jepang, harga sudah tertera jelas di rak atau stiker produk sehingga pembeli biasanya tidak perlu bertanya harga maupun menawar. Pengecualian kecil ada di pasar loak, kios petani langsung, toko pribadi lama, atau negosiasi ringan di toko elektronik besar. Kalau angka harga yang diucapkan staf terlalu cepat, cukup minta mereka mengetiknya di layar kalkulator atau ponsel."
      },
      {
        title: "Kasir Mandiri セルフレジ, PayPay/QR, Suica/PASMO & Diskon Malam",
        body: "Di Jepang modern (2025–2026), pembayaran non-tunai sangat cepat dan meluas lewat QR code (PayPay, d-barai, Rakuten Pay) maupun Suica dan PASMO digital di HP, sering dipadukan dengan mesin セルフレジ khusus non-tunai. Tetap siapkan sedikit uang tunai untuk kedai ramen kecil atau kuil. Pantau juga stiker はんがく (setengah harga) di supermarket menjelang malam untuk menghemat biaya makan harian."
      },
      {
        title: "まねきねこ & Jajanan Klasik: たいやき, コロッケ, おにぎり",
        body: "Patung kucing melambaikan tangan まねきねこ sering dipajang di pintu toko karena dipercaya mengundang rezeki dan pelanggan. Sambil jalan-jalan, coba tiga jajanan legendaris Jepang: たいやき (kue ikan hangat berisi pasta kacang merah manis), コロッケ (kentang tumbuk dicampur daging cincang berbalut tepung roti goreng—saudaranya yang tanpa kentang disebut メンチカツ), dan おにぎり (nasi kepal segitiga isi konbu, ume, atau tuna di konbini)."
      }
    ],
    quiz: [
      {
        prompt: "Kamu menunjuk kalender yang sedang dipegang oleh staf di seberang meja kasir. Kalimat bertanya harga yang tepat adalah…",
        audio: "そのかれんだーはいくらですか",
        options: [
          "このカレンダーは、いくらですか？",
          "それカレンダーは、いくらですか？",
          "そのカレンダーは、いくらですか？",
          "ここカレンダーは、いくらですか？"
        ],
        optionRomajis: [
          "Kono karendaa wa, ikura desu ka?",
          "Sore karendaa wa, ikura desu ka?",
          "Sono karendaa wa, ikura desu ka?",
          "Koko karendaa wa, ikura desu ka?"
        ],
        answer: 2,
        explain: "Karena barang berada dekat lawan bicara dan disebut langsung nama bendanya (カレンダー), wajib pakai その."
      },
      {
        prompt: "Kamu ingin membeli 300 gram daging ayam dan 300 gram daging sapi sekaligus. Ungkapan paling ringkas adalah…",
        audio: "とりにくとぎゅうにくをさんびゃくぐらむずつください",
        options: [
          "とりにくとぎゅうにく、300グラムずつください。",
          "とりにくとぎゅうにく、300えんです。",
          "とりにくとぎゅうにく、ずつ300グラム。",
          "とりにくとぎゅうにく、あたためますか？"
        ],
        optionRomajis: [
          "Toriniku to gyuuniku, sanbyakuguramu zutsu kudasai.",
          "Toriniku to gyuuniku, sanbyaku-en desu.",
          "Toriniku to gyuuniku, zutsu sanbyakuguramu.",
          "Toriniku to gyuuniku, atatamemasu ka?"
        ],
        answer: 0,
        explain: "Tambahkan ずつ tepat di belakang jumlah/berat untuk menyatakan 'masing-masing' bagi beberapa jenis barang."
      },
      {
        prompt: "Di depan area pembayaran supermarket tertulis セルフレジ (キャッシュレスせんよう). Artinya…",
        audio: "せるふれじきゃっしゅれすせんよう",
        options: [
          "Kasir khusus penukaran uang kertas ¥2.000",
          "Loket pengembalian botol minuman",
          "Meja gratis mengambil kantong plastik",
          "Kasir mandiri khusus pembayaran non-tunai (PayPay/QR, Suica/PASMO, kartu)"
        ],
        optionRomajis: [
          "Kasir khusus penukaran uang kertas 2.000 yen",
          "Loket pengembalian botol minuman",
          "Meja gratis mengambil kantong plastik",
          "Kasir mandiri khusus pembayaran non-tunai (PayPay/QR, Suica/PASMO, kartu)"
        ],
        answer: 3,
        explain: "セルフレジ berarti scan dan bayar sendiri, dan キャッシュレスせんよう artinya hanya menerima metode non-tunai."
      },
      {
        prompt: "Kasir minimarket bertanya: レジぶくろはごりようですか？ Kamu membawa tas belanja sendiri. Jawaban paling sopan adalah…",
        audio: "いいえ、だいじょうぶです。まいばっぐがあります。",
        options: [
          "いいえ、はんがくですね。",
          "いいえ、だいじょうぶです。マイバッグがあります。",
          "いいえ、ちか1かいです。",
          "はい、300グラムずつください。"
        ],
        optionRomajis: [
          "Iie, hangaku desu ne.",
          "Iie, daijoubu desu. Mai baggu ga arimasu.",
          "Iie, chika ikkai desu.",
          "Hai, sanbyakuguramu zutsu kudasai."
        ],
        answer: 1,
        explain: "Menolak kantong plastik berbayar dengan いいえ、だいじょうぶです jauh lebih sopan dan alami."
      },
      {
        prompt: "Di malam hari, bento berlabel awal ¥700 ditempeli stiker はんがく. Harga dasarnya sebelum pajak menjadi…",
        audio: "はんがく",
        options: [
          "¥560",
          "¥630",
          "¥350",
          "¥770"
        ],
        optionRomajis: [
          "560 en",
          "630 en",
          "350 en",
          "770 en"
        ],
        answer: 2,
        explain: "はんがく artinya diskon setengah harga (50%), sehingga ¥700 menjadi ¥350."
      },
      {
        prompt: "Perbedaan arti label harga ぜいこみ dan ぜいぬき di toko Jepang adalah…",
        audio: "ぜいこみとぜいぬき",
        options: [
          "ぜいこみ = sudah termasuk pajak; ぜいぬき = belum termasuk pajak",
          "ぜいこみ = bayar QR; ぜいぬき = bayar tunai",
          "ぜいこみ = produk impor; ぜいぬき = produk lokal",
          "ぜいこみ = promo member; ぜいぬき = harga reguler"
        ],
        optionRomajis: [
          "Zeikomi = sudah termasuk pajak; zeinuki = belum termasuk pajak",
          "Zeikomi = bayar QR; zeinuki = bayar tunai",
          "Zeikomi = produk impor; zeinuki = produk lokal",
          "Zeikomi = promo member; zeinuki = harga reguler"
        ],
        answer: 0,
        explain: "Selalu cek ぜいこみ (total akhir sudah masuk pajak) agar tidak kaget dengan nominal sedikit lebih tinggi di kasir."
      },
      {
        prompt: "Kamu menunjuk kue di etalase kaca yang jauh dari dirimu maupun staf toko. Kalimat bertanya harga yang tepat adalah…",
        audio: "あれはいくらですか",
        options: [
          "ここは、いくらですか？",
          "あれは、いくらですか？",
          "これは、いくらですか？",
          "それは、いくらですか？"
        ],
        optionRomajis: [
          "Koko wa, ikura desu ka?",
          "Are wa, ikura desu ka?",
          "Kore wa, ikura desu ka?",
          "Sore wa, ikura desu ka?"
        ],
        answer: 1,
        explain: "これ dekat pembicara, それ dekat lawan bicara, dan あれ untuk benda yang jauh dari keduanya. ここ dipakai untuk tempat, bukan benda."
      },
      {
        prompt: "Pilih kalimat yang tepat untuk memesan 2 buah nasi kepal (おにぎり) di konter toko.",
        audio: "おにぎりをにこください",
        options: [
          "おにぎりを 2まい ください。",
          "おにぎりを 2ほん ください。",
          "おにぎりを 2グラム ください。",
          "おにぎりを 2こ ください。"
        ],
        optionRomajis: [
          "Onigiri o nimai kudasai.",
          "Onigiri o nihon kudasai.",
          "Onigiri o niguramu kudasai.",
          "Onigiri o niko kudasai."
        ],
        answer: 3,
        explain: "Satuan 〜こ dipakai untuk benda kecil/bulat seperti onigiri, apel, atau kroket. 〜まい untuk benda tipis, 〜ほん untuk benda panjang/botol."
      },
      {
        prompt: "Di minimarket, kasir mengambil bentomu lalu bertanya: こちら、あたためますか？ Artinya…",
        audio: "こちらあたためますか",
        options: [
          "Apakah mau membayar dengan uang tunai?",
          "Apakah ingin dibungkus sebagai kado?",
          "Apakah yang ini mau dihangatkan?",
          "Apakah mau memakai kartu poin?"
        ],
        optionRomajis: [
          "Apakah mau membayar dengan uang tunai?",
          "Apakah ingin dibungkus sebagai kado?",
          "Apakah yang ini mau dihangatkan?",
          "Apakah mau memakai kartu poin?"
        ],
        answer: 2,
        explain: "あたためます berarti menghangatkan di microwave. Kamu bisa menjawab はい、おねがいします (ya, tolong) atau いいえ、だいじょうぶです (tidak usah)."
      },
      {
        prompt: "Pilih partikel yang tepat untuk menyatakan metode pembayaran dengan kartu IC: 'Saya bayar pakai Suica'.",
        audio: "すいかではらいます",
        options: [
          "Suicaで はらいます。",
          "Suicaに はらいます。",
          "Suicaを はらいます。",
          "Suicaの はらいます。"
        ],
        optionRomajis: [
          "Suica de haraimasu.",
          "Suica ni haraimasu.",
          "Suica o haraimasu.",
          "Suica no haraimasu."
        ],
        answer: 0,
        explain: "Sama seperti alat transportasi, sarana atau metode pembayaran memakai partikel で (げんきんで, Suicaで, PayPayで)."
      },
      {
        prompt: "Sebelum mengantre di kedai makan, kamu ingin memastikan apakah bisa bayar memakai QR PayPay. Tanyakan…",
        audio: "ぺいぺいはつかえますか",
        options: [
          "PayPayは、いくらですか？",
          "PayPayは、なんがいですか？",
          "PayPayは、あしたですか？",
          "PayPayは、つかえますか？"
        ],
        optionRomajis: [
          "PayPay wa, ikura desu ka?",
          "PayPay wa, nangai desu ka?",
          "PayPay wa, ashita desu ka?",
          "PayPay wa, tsukaemasu ka?"
        ],
        answer: 3,
        explain: "つかえますか？ berarti 'apakah bisa digunakan?'. Ungkapan ini berlaku juga untuk Suica, PASMO, maupun kartu kredit."
      },
      {
        prompt: "Cara baca bunyi khusus yang benar untuk harga ¥300, ¥600, dan ¥800 adalah…",
        audio: "さんびゃくえんとろっぴゃくえんとはっぴゃくえん",
        options: [
          "さんひゃくえん · ろくひゃくえん · はちひゃくえん",
          "さんびゃくえん · ろっぴゃくえん · はっぴゃくえん",
          "さんぴゃくえん · ろくびゃくえん · はちぴゃくえん",
          "さんびゃくえん · ろくひゃくえん · はっぴゃくえん"
        ],
        optionRomajis: [
          "Sanhyaku-en · rokuhyaku-en · hachihyaku-en",
          "Sanbyaku-en · roppyaku-en · happyaku-en",
          "Sanpyaku-en · rokubyaku-en · hachipyaku-en",
          "Sanbyaku-en · rokuhyaku-en · happyaku-en"
        ],
        answer: 1,
        explain: "Tiga ratusan yang wajib dihafal perubahan bunyinya adalah 300 (さんびゃく), 600 (ろっぴゃく), dan 800 (はっぴゃく)."
      },
      {
        prompt: "Sebuah paket sushi seharga awal ¥1.000 diberi label 20%びき. Harga dasarnya sebelum pajak menjadi…",
        audio: "にじゅっぱーせんとびき",
        options: [
          "¥200",
          "¥500",
          "¥800",
          "¥980"
        ],
        optionRomajis: [
          "200 en",
          "500 en",
          "800 en",
          "980 en"
        ],
        answer: 2,
        explain: "20%びき artinya dipotong 20% (hemat ¥200 dari ¥1.000), sehingga harga dasarnya menjadi ¥800."
      },
      {
        prompt: "Selain いいえ、だいじょうぶです, ungkapan sopan lain untuk menolak tawaran kantong plastik atau sendok ekstra dari kasir adalah…",
        audio: "いいえ、けっこうです",
        options: [
          "いいえ、けっこうです。",
          "いいえ、おねがいします。",
          "いいえ、かしこまりました。",
          "いいえ、いらっしゃいませ。"
        ],
        optionRomajis: [
          "Iie, kekkou desu.",
          "Iie, onegaishimasu.",
          "Iie, kashikomarimashita.",
          "Iie, irasshaimase."
        ],
        answer: 0,
        explain: "けっこうです adalah cara sopan menolak tawaran. Hati-hati: かしこまりました dan いらっしゃいませ adalah ungkapan staf toko."
      },
      {
        prompt: "Tentang uang kertas Jepang (2024–2026), pernyataan mana yang benar?",
        audio: "にせんえんさつはめずらしいです",
        options: [
          "Uang kertas lama langsung dilarang dipakai sejak Juli 2024",
          "Koin ¥500 sudah diganti menjadi koin plastik",
          "Toko di Jepang hanya menerima pecahan ¥5.000",
          "Uang ¥2.000 sangat jarang beredar karena banyak mesin tidak menerimanya, dan uang lama tetap sah"
        ],
        optionRomajis: [
          "Uang kertas lama langsung dilarang dipakai sejak Juli 2024",
          "Koin 500 yen sudah diganti menjadi koin plastik",
          "Toko di Jepang hanya menerima pecahan 5.000 yen",
          "Uang 2.000 yen sangat jarang beredar karena banyak mesin tidak menerimanya, dan uang lama tetap sah"
        ],
        answer: 3,
        explain: "Sejak Juli 2024 hadir seri uang kertas baru (¥10.000, ¥5.000, ¥1.000), namun uang lama tetap sah dipakai; uang ¥2.000 jarang dipakai di mesin otomatis."
      },
      {
        prompt: "Jika staf menyebut angka harga terlalu cepat sehingga kamu kurang menangkapnya, langkah paling praktis di Jepang adalah…",
        audio: "もういちどおねがいします",
        options: [
          "Langsung meninggalkan barang di meja kasir tanpa bicara",
          "Meminta staf mengetik atau menunjukkannya di layar kalkulator atau ponsel",
          "Menawar harga menjadi setengah tanpa alasan",
          "Membayar pakai tiket kereta lama"
        ],
        optionRomajis: [
          "Langsung meninggalkan barang di meja kasir tanpa bicara",
          "Meminta staf mengetik atau menunjukkannya di layar kalkulator atau ponsel",
          "Menawar harga menjadi setengah tanpa alasan",
          "Membayar pakai tiket kereta lama"
        ],
        answer: 1,
        explain: "Di Jepang budaya menawar sangat jarang, namun meminta staf menampilkan angka di kalkulator atau layar kasir sangat lumrah."
      },
      {
        prompt: "Di antara jajanan klasik Jepang berikut, yang berbentuk ikan hangat berisi pasta kacang merah manis adalah…",
        audio: "たいやき",
        options: [
          "おにぎり",
          "コロッケ",
          "たいやき",
          "メンチカツ"
        ],
        optionRomajis: [
          "Onigiri",
          "Korokke",
          "Taiyaki",
          "Menchikatsu"
        ],
        answer: 2,
        explain: "たいやき adalah kue panggang berbentuk ikan isi pasta kacang merah manis. コロッケ adalah kentang goreng tepung roti, dan おにぎり adalah nasi kepal."
      },
      {
        prompt: "Saat melihat papan supermarket bertuliskan とくばい dan ねさげかかく, artinya…",
        audio: "とくばいとねさげかかく",
        options: [
          "Khusus bayar tunai dan tidak menerima kartu",
          "Produk sedang habis dan akan datang besok",
          "Khusus anggota berusia di atas 60 tahun",
          "Penjualan khusus/promo harian dan harga turun/diskon"
        ],
        optionRomajis: [
          "Khusus bayar tunai dan tidak menerima kartu",
          "Produk sedang habis dan akan datang besok",
          "Khusus anggota berusia di atas 60 tahun",
          "Penjualan khusus/promo harian dan harga turun/diskon"
        ],
        answer: 3,
        explain: "とくばい menandai promo spesial hari itu, dan ねさげかかく berarti harga sedang diturunkan."
      },
      {
        prompt: "Kamu berkata di mesin stasiun: PASMOをチャージします。 Apa yang sedang kamu lakukan?",
        audio: "ぱすもをちゃーじします",
        options: [
          "Mengembalikan kartu PASMO permanen",
          "Mengisi ulang saldo kartu PASMO",
          "Menukarkan koin ¥10 menjadi uang kertas",
          "Mencetak tiket masuk museum"
        ],
        optionRomajis: [
          "Mengembalikan kartu PASMO permanen",
          "Mengisi ulang saldo kartu PASMO",
          "Menukarkan koin 10 yen menjadi uang kertas",
          "Mencetak tiket masuk museum"
        ],
        answer: 1,
        explain: "チャージします adalah kata serapan modern untuk mengisi ulang (top up) saldo kartu IC seperti Suica atau PASMO."
      },
      {
        prompt: "Setelah selesai membayar di kasir, kamu membutuhkan bukti pembelian untuk laporan kerja. Kalimat yang tepat adalah…",
        audio: "れしーとをおねがいします",
        options: [
          "レシートを おねがいします。",
          "レシートを あたためますか？",
          "レシートは、なんがいですか？",
          "レシートに、のりかえます。"
        ],
        optionRomajis: [
          "Reshiito o onegaishimasu.",
          "Reshiito o atatamemasu ka?",
          "Reshiito wa, nangai desu ka?",
          "Reshiito ni, norikaemasu."
        ],
        answer: 0,
        explain: "レシートをおねがいします adalah ungkapan standar dan sopan untuk meminta struk pembayaran."
      }
    ]
  };

  /* =========================================================================
   * BAB 17 — えいがを みに いきました / たのしかったです (Can-do 71–75)
   * ========================================================================= */
  L[17] = {
    dialogs: [
      {
        title: "Dialog 1 · Cerita Kegiatan Akhir Pekan: Akuarium & Taiyaki",
        context: "Senin pagi di ruang istirahat kantor, Hana menanyakan kegiatan akhir pekan Fajar beserta kesannya.",
        note: "Untuk bercerita kegiatan yang sudah selesai, ubah 〜ます menjadi 〜ました. Kata sifat い bentuk lampau berubah menjadi 〜かったです (たのしい → たのしかったです), dan kata khusus いい selalu berubah menjadi よかったです.",
        lines: [
          {
            speaker: "Hana",
            jp: "ファジャルさん、しゅうまつは なにをしましたか？",
            romaji: "Fajaru-san, shuumatsu wa nani o shimashita ka?",
            id: "Fajar, akhir pekan kemarin kamu melakukan apa?",
            audio: "ふぁじゃるさん、しゅうまつはなにをしましたか？"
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
            jp: "わあ、いいですね！すいぞくかんは、どうでしたか？",
            romaji: "Waa, ii desu ne! Suizokukan wa, dou deshita ka?",
            id: "Wah, asyik sekali! Akuariumnya bagaimana kesannya?",
            audio: "わあ、いいですね！すいぞくかんは、どうでしたか？"
          },
          {
            speaker: "Fajar",
            jp: "とてもたのしかったです！イルカショーがすごかったですよ。",
            romaji: "Totemo tanoshikatta desu! Iruka shoo ga sugokatta desu yo.",
            id: "Sangat menyenangkan! Pertunjukan lumba-lumbanya keren sekali lho.",
            audio: "とてもたのしかったです！いるかしょーがすごかったですよ。"
          },
          { speaker: "Hana", jp: "おきゃくさんは、おおかったですか？", romaji: "Okyakusan wa, ookatta desu ka?", id: "Apakah pengunjungnya ramai sekali?", audio: "おきゃくさんは、おおかったですか？" },
          {
            speaker: "Fajar",
            jp: "いいえ、あまりおおくなかったです。ゆっくりみられました。",
            romaji: "Iie, amari ookunakatta desu. Yukkuri miraremashita.",
            id: "Tidak, tidak terlalu ramai kok. Jadi bisa menonton dengan santai.",
            audio: "いいえ、あまりおおくなかったです。ゆっくりみられました。"
          }
        ]
      },
      {
        title: "Dialog 2 · Santai di Rumah & Manga-kissa Saat Hujan",
        context: "Fajar balik bertanya kepada Hana mengenai libur panjangnya yang dihabiskan dengan tenang karena hujan turun sepanjang Sabtu.",
        note: "Pola negasi kuat なにも V-ませんでした (tidak melakukan apa-apa) dan どこにもいきませんでした (tidak pergi ke mana-mana) sangat sering dipakai menjawab pertanyaan akhir pekan saat kita hanya bersantai di rumah.",
        lines: [
          {
            speaker: "Fajar",
            jp: "ハナさんは、しゅうまつどこかへいきましたか？",
            romaji: "Hana-san wa, shuumatsu dokoka e ikimashita ka?",
            id: "Kalau Hana, akhir pekan kemarin pergi ke suatu tempat?",
            audio: "はなさんは、しゅうまつどこかへいきましたか？"
          },
          {
            speaker: "Hana",
            jp: "いいえ、どようびはあめでしたから、どこにもいきませんでした。",
            romaji: "Iie, doyoubi wa ame deshita kara, doko ni mo ikimasen deshita.",
            id: "Tidak, karena hari Sabtu hujan, saya tidak pergi ke mana-mana.",
            audio: "いいえ、どようびはあめでしたから、どこにもいきませんでした。"
          },
          { speaker: "Fajar", jp: "いえで、ゆっくりしましたか？", romaji: "Ie de, yukkuri shimashita ka?", id: "Apakah bersantai saja di rumah?", audio: "いえで、ゆっくりしましたか？" },
          {
            speaker: "Hana",
            jp: "はい、なにもしませんでした。でも、にちようびはマンガきっさへいきました。",
            romaji: "Hai, nani mo shimasen deshita. Demo, nichiyoubi wa mangakissa e ikimashita.",
            id: "Ya, tidak melakukan apa-apa. Tapi hari Minggu saya pergi ke manga-kissa (kafe komik).",
            audio: "はい、なにもしませんでした。でも、にちようびはまんがきっさへいきました。"
          },
          { speaker: "Fajar", jp: "どうでしたか？たいへんでしたか？", romaji: "Dou deshita ka? Taihen deshita ka?", id: "Bagaimana? Apakah ramai/melelahkan?", audio: "どうでしたか？たいへんでしたか？" },
          {
            speaker: "Hana",
            jp: "いいえ、あまりたいへんじゃなかったです。しずかで、よかったですよ。",
            romaji: "Iie, amari taihen ja nakatta desu. Shizuka de, yokatta desu yo.",
            id: "Tidak, tidak repot kok. Tenang dan nyaman sekali.",
            audio: "いいえ、あまりたいへんじゃなかったです。しずかで、よかったですよ。"
          }
        ]
      },
      {
        title: "Dialog 3 · Nonton Film ゴジラ & Kasih Komentar Jujur",
        context: "Saat makan siang, seorang rekan kerja bercerita tentang film monster klasik Jepang yang baru saja ia tonton di bioskop.",
        note: "Untuk memberi kesan netral atau jujur agak kurang puas tanpa terdengar kasar, orang Jepang sering memakai まあまあでした (lumayan lah) atau いまいちでした (agak kurang memuaskan). Kata benda lampau seperti あめでした atau やすみでした juga sangat sering muncul.",
        lines: [
          { speaker: "Rekan", jp: "きのう、えいがをみにいきました。", romaji: "Kinou, eiga o mi ni ikimashita.", id: "Kemarin saya pergi menonton film.", audio: "きのう、えいがをみにいきました。" },
          { speaker: "Fajar", jp: "なにをみましたか？", romaji: "Nani o mimashita ka?", id: "Menonton film apa?", audio: "なにをみましたか？" },
          {
            speaker: "Rekan",
            jp: "「ゴジラ」をみました！にほんのゆうめいなえいがです。",
            romaji: "Gojira o mimashita! Nihon no yuumei na eiga desu.",
            id: "Saya menonton 'Godzilla'! Itu film terkenal dari Jepang.",
            audio: "ごじらをみました！にほんのゆうめいなえいがです。"
          },
          { speaker: "Fajar", jp: "おもしろかったですか？", romaji: "Omoshirokatta desu ka?", id: "Apakah filmnya seru/menarik?", audio: "おもしろかったですか？" },
          {
            speaker: "Rekan",
            jp: "まあまあでした。でも、そのあとのりょうりは、あまりおいしくなかったです。",
            romaji: "Maamaa deshita. Demo, sono ato no ryouri wa, amari oishikunakatta desu.",
            id: "Lumayan lah. Tapi makanan yang saya makan setelahnya kurang begitu enak.",
            audio: "まあまあでした。でも、そのあとのりょうりは、あまりおいしくなかったです。"
          },
          {
            speaker: "Fajar",
            jp: "そうだったんですね。ざんねんでしたね！",
            romaji: "Sou datta n desu ne. Zannen deshita ne!",
            id: "Oh begitu ya. Sayang sekali ya!",
            audio: "そうだったんですね。ざんねんでしたね！"
          }
        ]
      },
      {
        title: "Dialog 4 · Minta Tolong Foto Bareng & Tunjukkan Foto Keluarga",
        context: "Di halaman museum seni saat hari libur cerah, Fajar meminta tolong pengunjung lain mengambilkan foto kenang-kenangan lalu menunjukkannya kepada Hana.",
        note: "Saat meminta orang lain memotretkan kita, gunakan 〜てくれますか？ (boleh tolong fotokan?). Saat meminta izin memotret tempat atau karya seni, gunakan 〜てもいいですか？ (boleh foto di sini?). Jangan lupa cek tanda larangan foto di museum!",
        lines: [
          {
            speaker: "Fajar",
            jp: "すみません、ここでしゃしんをとってもいいですか？",
            romaji: "Sumimasen, koko de shashin o totte mo ii desu ka?",
            id: "Permisi, apakah boleh mengambil foto di sini?",
            audio: "すみません、ここでしゃしんをとってもいいですか？"
          },
          {
            speaker: "Staf",
            jp: "はい、フラッシュなしならだいじょうぶですよ。",
            romaji: "Hai, furasshu nashi nara daijoubu desu yo.",
            id: "Ya, kalau tanpa lampu kilat (flash) tidak masalah kok.",
            audio: "はい、ふらっしゅなしならだいじょうぶですよ。"
          },
          {
            speaker: "Fajar",
            jp: "ありがとうございます！あ、すみません、1まいとってくれますか？",
            romaji: "Arigatou gozaimasu! A, sumimasen, ichimai totte kuremasu ka?",
            id: "Terima kasih! Oh, permisi, boleh tolong ambilkan satu foto kami?",
            audio: "ありがとうございます！あ、すみません、いちまいとってくれますか？"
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
            jp: "いいしゃしん！てんきもとてもよかったです。あ、これはぼくのちちとははです。",
            romaji: "Ii shashin! Tenki mo totemo yokatta desu. A, kore wa boku no chichi to haha desu.",
            id: "Foto yang bagus! Cuacanya juga sangat bagus. Oh, ini foto ayah dan ibu saya.",
            audio: "いいしゃしん！てんきもとてもよかったです。あ、これはぼくのちちとははです。"
          },
          {
            speaker: "Hana",
            jp: "わあ、たのしそうですね！かえったら、しゃしんをおくってくださいね。",
            romaji: "Waa, tanoshisou desu ne! Kaettara, shashin o okutte kudasai ne.",
            id: "Wah, kelihatan bahagia sekali ya! Nanti kalau sudah pulang, tolong kirim fotonya ya.",
            audio: "わあ、たのしそうですね！かえったら、しゃしんをおくってくださいね。"
          }
        ]
      },
      {
        title: "Dialog 5 · Berbagi Foto Liburan Akhir Pekan & Kesan di Kantor",
        context: "Senin pagi saat jam istirahat di kantor, Fajar menunjukkan beberapa foto perjalanan sehari ke Kamakura dari ponselnya kepada rekan kerjanya, Ibu Sato.",
        note: "Saat mengomentari foto teman dalam bahasa Jepang, gunakan pola 〜そう (kelihatan ...) seperti おいしそうですね atau たのしそうですね untuk hal yang tampak dari foto, lalu gunakan bentuk lampau (〜かったです / 〜でした) saat menceritakan pengalaman langsungnya. Kalau ingin minta dikirim foto, ucapkan おくってください.",
        lines: [
          {
            speaker: "Sato",
            jp: "ファジャルさん、しゅうまつは、どこかいきましたか？",
            romaji: "Fajaru-san, shuumatsu wa, dokoka ikimashita ka?",
            id: "Fajar, akhir pekan kemarin pergi ke mana-mana?",
            audio: "ふぁじゃるさん、しゅうまつは、どこかいきましたか？"
          },
          {
            speaker: "Fajar",
            jp: "はい、かまくらへあそびにいきました。このしゃしん、みてください！",
            romaji: "Hai, Kamakura e asobi ni ikimashita. Kono shashin, mite kudasai!",
            id: "Ya, saya pergi jalan-jalan ke Kamakura. Lihat foto ini deh!",
            audio: "はい、かまくらへあそびにいきました。このしゃしん、みてください！"
          },
          {
            speaker: "Sato",
            jp: "わあ、きれいですね！うみとおてらのしゃしん、どこでとりましたか？",
            romaji: "Waa, kirei desu ne! Umi to otera no shashin, doko de torimashita ka?",
            id: "Wah, cantik sekali ya! Foto laut dan kuilnya diambil di mana?",
            audio: "わあ、きれいですね！うみとおてらのしゃしん、どこでとりましたか？"
          },
          {
            speaker: "Fajar",
            jp: "えきのちかくのおてらです。そのあと、うみのそばでまっちゃアイスをたべました。",
            romaji: "Eki no chikaku no otera desu. Sono ato, umi no soba de maccha aisu o tabemashita.",
            id: "Di kuil dekat stasiun. Setelah itu, saya makan es krim matcha di tepi laut.",
            audio: "えきのちかくのおてらです。そのあと、うみのそばでまっちゃあいすをたべました。"
          },
          {
            speaker: "Sato",
            jp: "おいしそうですね！てんきもよかったですか？",
            romaji: "Oishisou desu ne! Tenki mo yokatta desu ka?",
            id: "Kelihatannya enak sekali! Cuacanya juga bagus ya?",
            audio: "おいしそうですね！てんきもよかったですか？"
          },
          {
            speaker: "Fajar",
            jp: "はい、はれていました。ちょっとひとがおおかったですが、とてもたのしかったです！",
            romaji: "Hai, harete imashita. Chotto hito ga ookatta desu ga, totemo tanoshikatta desu!",
            id: "Ya, cuacanya cerah. Memang agak ramai orang, tapi sangat menyenangkan!",
            audio: "はい、はれていました。ちょっとひとがおおかったですが、とてもたのしかったです！"
          },
          {
            speaker: "Sato",
            jp: "いいですね。わたしも、つぎのやすみにいってみたいです！",
            romaji: "Ii desu ne. Watashi mo, tsugi no yasumi ni itte mitai desu!",
            id: "Bagus sekali ya. Saya juga ingin coba pergi ke sana di hari libur berikutnya!",
            audio: "いいですね。わたしも、つぎのやすみにいってみたいです！"
          }
        ]
      },
      {
        title: "Dialog 6 · Cerita Festival Musim Panas di Kampung",
        context: "Senin pagi, Hana bercerita kepada Fajar tentang festival musim panas di kampungnya akhir pekan lalu. Festivalnya ramai dan menyenangkan, tetapi makanannya kurang enak dan ia tidak membeli apa-apa.",
        note: "Untuk bercerita tentang masa lalu, ingat perbedaan bentuk lampau: い-kata sifat menjadi 〜かったです (たのしかったです), な-kata sifat dan kata benda memakai 〜でした (にぎやかでした). Bentuk negatif lampau menjadi 〜くなかったです atau 〜じゃなかったです. Kata なにも dan どこにも harus diikuti predikat negatif.",
        lines: [
          {
            speaker: "Fajar",
            jp: "ハナさん、しゅうまつはなにをしましたか？",
            romaji: "Hana-san, shuumatsu wa nani o shimashita ka?",
            id: "Hana, akhir pekan kemarin kamu melakukan apa?",
            audio: "ハナさん、しゅうまつはなにをしましたか？"
          },
          {
            speaker: "Hana",
            jp: "まちのなつまつりにいきました。",
            romaji: "Machi no natsumatsuri ni ikimashita.",
            id: "Saya pergi ke festival musim panas di kota.",
            audio: "まちのなつまつりにいきました。"
          },
          {
            speaker: "Fajar",
            jp: "どうでしたか？にぎやかでしたか？",
            romaji: "Dou deshita ka? Nigiyaka deshita ka?",
            id: "Bagaimana? Apakah ramai?",
            audio: "どうでしたか？にぎやかでしたか？"
          },
          {
            speaker: "Hana",
            jp: "はい、とてもにぎやかでした。ひとがおおくて、しずかじゃなかったです。",
            romaji: "Hai, totemo nigiyaka deshita. Hito ga ookute, shizuka ja nakatta desu.",
            id: "Ya, sangat ramai. Banyak orang, jadi tidak tenang.",
            audio: "はい、とてもにぎやかでした。ひとがおおくて、しずかじゃなかったです。"
          },
          {
            speaker: "Fajar",
            jp: "たのしかったですか？",
            romaji: "Tanoshikatta desu ka?",
            id: "Apakah menyenangkan?",
            audio: "たのしかったですか？"
          },
          {
            speaker: "Hana",
            jp: "はい、たのしかったです！でも、たべものはあまりおいしくなかったです。",
            romaji: "Hai, tanoshikatta desu! Demo, tabemono wa amari oishiku nakatta desu.",
            id: "Ya, menyenangkan! Tapi makanannya kurang enak.",
            audio: "はい、たのしかったです！でも、たべものはあまりおいしくなかったです。"
          },
          {
            speaker: "Fajar",
            jp: "そうですか。なにをかいましたか？",
            romaji: "Sou desu ka. Nani o kaimashita ka?",
            id: "Oh begitu. Ada yang kamu beli?",
            audio: "そうですか。なにをかいましたか？"
          },
          {
            speaker: "Hana",
            jp: "いいえ、なにもかいませんでした。まつりのあと、どこにもいきませんでした。",
            romaji: "Iie, nanimo kaimasen deshita. Matsuri no ato, doko ni mo ikimasen deshita.",
            id: "Tidak, tidak membeli apa-apa. Setelah festival, saya tidak pergi ke mana-mana.",
            audio: "いいえ、なにもかいませんでした。まつりのあと、どこにもいきませんでした。"
          },
          {
            speaker: "Fajar",
            jp: "そうなんですね。でも、まつりはよかったですね。",
            romaji: "Sou nan desu ne. Demo, matsuri wa yokatta desu ne.",
            id: "Oh begitu, ya. Tapi festivalnya seru juga, ya.",
            audio: "そうなんですね。でも、まつりはよかったですね。"
          },
          {
            speaker: "Hana",
            jp: "はい！またいきます！",
            romaji: "Hai! Mata ikimasu!",
            id: "Ya! Tahun depan saya pergi lagi!",
            audio: "はい！またいきます！"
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
        title: "➊ Bentuk Lampau Kata Kerja: 〜ました / 〜ませんでした",
        formula: "Positif: 〜ます → 〜ました · Negatif: 〜ません → 〜ませんでした",
        explain: "Bahasa Jepang hanya membagi waktu kata kerja menjadi dua: non-lampau (kebiasaan sekarang atau rencana masa depan) dan lampau (kejadian yang sudah berlalu). Untuk menceritakan aktivitas akhir pekan atau kemarin, ubah akhiran sopan 〜ます menjadi 〜ました (dilakukan) dan 〜ません menjadi 〜ませんでした (tidak dilakukan). Pola ini sama untuk semua kelompok kata kerja tanpa pengecualian!",
        pitfall: "Pemelajar kadang mengucapkan いきましたない atau いきませんした. Bentuk negatif lampau sopan selalu diakhiri 〜ませんでした (empat suku kata penuh di akhir).",
        table: [
          { col1: "Bentuk", col2: "Non-Lampau (Sekarang/Nanti)", col3: "Lampau (Sudah Berlalu)" },
          { col1: "Positif", col2: "テレビを みます", col3: "テレビを みました" },
          { col1: "Negatif", col2: "テレビは みません (みないです)", col3: "テレビは みませんでした" },
          { col1: "Tanya kegiatan", col2: "なにを しますか", col3: "なにを しましたか" }
        ],
        examples: [
          { jp: "どにちは、ジムでうんどうしました。", romaji: "Donichi wa, jimu de undou shimashita.", id: "Sabtu dan Minggu saya berolahraga di gym.", audio: "どにちは、じむでうんどうしました。" },
          {
            jp: "しゅうまつは、なにをしましたか？ — えいがをみました。",
            romaji: "Shuumatsu wa, nani o shimashita ka? — Eiga o mimashita.",
            id: "Akhir pekan melakukan apa? — Saya menonton film.",
            audio: "しゅうまつは、なにをしましたか？えいがをみました。"
          },
          { jp: "きのうは、おさけをのみませんでした。", romaji: "Kinou wa, osake o nomimasen deshita.", id: "Kemarin saya tidak minum alkohol.", audio: "きのうは、おさけをのみませんでした。" },
          { jp: "ともだちと、こうえんをさんぽしました。", romaji: "Tomodachi to, kouen o sanpo shimashita.", id: "Saya jalan santai di taman bersama teman.", audio: "ともだちと、こうえんをさんぽしました。" }
        ]
      },
      {
        title: "➋ Negasi Kuat Saat Bercerita: なにも / どこにも + V-ませんでした",
        formula: "なにも + (kata kerja negatif) · どこにも + いきませんでした",
        explain: "Ketika teman bertanya aktivitas akhir pekan tetapi kamu hanya diam beristirahat di rumah, gunakan kata penguat negasi ini. なにも yang selalu dipasangkan dengan kata kerja negatif berarti 'tidak melakukan apa pun', sedangkan どこにも dipasangkan dengan いきませんでした (atau いきません) untuk menyatakan 'tidak pergi ke mana pun'. Pola ini membuat jawaban terasa jauh lebih jelas dan alami dibanding sekadar berkata いいえ.",
        pitfall: "Jangan pernah memasangkan なにも atau どこにも dengan kata kerja positif (bukan なにもしました atau どこにもいきました)! Keduanya wajib berpasangan dengan bentuk negatif 〜ません atau 〜ませんでした.",
        examples: [
          {
            jp: "しゅうまつは、なにもしませんでした。いえでゆっくりしました。",
            romaji: "Shuumatsu wa, nani mo shimasen deshita. Ie de yukkuri shimashita.",
            id: "Akhir pekan saya tidak melakukan apa-apa. Santai saja di rumah.",
            audio: "しゅうまつは、なにもしませんでした。いえでゆっくりしました。"
          },
          { jp: "わたしは、どこにもいきませんでした。", romaji: "Watashi wa, doko ni mo ikimasen deshita.", id: "Saya tidak pergi ke mana-mana.", audio: "わたしは、どこにもいきませんでした。" },
          {
            jp: "れんきゅうは、どこにいきましたか？ — どこにもいきませんでした。",
            romaji: "Renkyuu wa, doko ni ikimashita ka? — Doko ni mo ikimasen deshita.",
            id: "Libur panjang pergi ke mana? — Tidak ke mana-mana.",
            audio: "れんきゅうは、どこにいきましたか？どこにもいきませんでした。"
          },
          {
            jp: "あさ、いそがしかったですから、なにもたべませんでした。",
            romaji: "Asa, isogashikatta desu kara, nani mo tabemasen deshita.",
            id: "Karena pagi sibuk, saya tidak makan apa-apa.",
            audio: "あさ、いそがしかったですから、なにもたべませんでした。"
          }
        ]
      },
      {
        title: "➌ Kesan Lampau Kata Sifat: イA-かったです vs ナA-でした",
        formula: "Kata sifat い → buang い + かったです (いい → よかったです) · Kata sifat な → + でした",
        explain: "Ini pola utama untuk membagikan kesan setelah mengunjungi tempat wisata, menonton film, atau mencoba makanan baru. Golongan kata sifat い membuang い terakhir lalu ditambah かったです (たのしい → たのしかったです, おいしい → おいしかったです), sedangkan golongan な cukup mengganti です menjadi でした (しずかでした, まあまあでした). Pengecualian wajib: いい (bagus) berubah menjadi よかったです.",
        pitfall: "Kesalahan paling klasik adalah mengucapkan たのしいでした atau おもしろいでした! Kata sifat い tidak pernah langsung diikuti でした. Khusus いい, ingat akarnya berasal dari よい sehingga selalu menjadi よかったです (bukan いかったです).",
        table: [
          { col1: "Golongan", col2: "Positif Lampau", col3: "Negatif Lampau" },
          { col1: "イA (たのしい)", col2: "たのしかったです", col3: "たのしくなかったです" },
          { col1: "イA khusus (いい)", col2: "よかったです", col3: "よくなかったです" },
          { col1: "ナA (たいへん)", col2: "たいへんでした", col3: "たいへんじゃなかったです" },
          { col1: "N (あめ / やすみ)", col2: "あめでした / やすみでした", col3: "やすみじゃなかったです" }
        ],
        examples: [
          {
            jp: "こくさいフェスティバルは、とてもたのしかったです。",
            romaji: "Kokusai fesutibaru wa, totemo tanoshikatta desu.",
            id: "Festival internasionalnya sangat menyenangkan.",
            audio: "こくさいふぇすてぃばるは、とてもたのしかったです。"
          },
          { jp: "「ゴジラ」は、まあまあでした。", romaji: "Gojira wa, maamaa deshita.", id: "Film Godzilla-nya lumayan lah.", audio: "ごじらは、まあまあでした。" },
          {
            jp: "ハイキングにいきました。とてもよかったです。",
            romaji: "Haikingu ni ikimashita. Totemo yokatta desu.",
            id: "Saya pergi hiking. Sangat menyenangkan.",
            audio: "はいきんぐにいきました。とてもよかったです。"
          },
          {
            jp: "えいがはどうでしたか？ — いまいちでした。",
            romaji: "Eiga wa dou deshita ka? — Imaichi deshita.",
            id: "Filmnya bagaimana? — Agak kurang memuaskan.",
            audio: "えいがはどうでしたか？いまいちでした。"
          }
        ]
      },
      {
        title: "➍ Kalimat Kata Benda Bentuk Lampau: N でした",
        formula: "(Kata benda) + でした (contoh: あめでした · やすみでした · たんじょうびでした)",
        explain: "Tidak hanya kata kerja dan kata sifat, kalimat kata benda pun wajib diubah ke lampau saat membicarakan peristiwa kemarin atau akhir pekan. Cukup ganti akhiran 〜です menjadi 〜でした! Pola ini sangat berguna saat menyebut cuaca lampau (あめでした = kemarin hujan), status toko (みせはやすみでした = tokonya tutup), atau hari spesial (きのうはちちのたんじょうびでした = kemarin ulang tahun ayah).",
        pitfall: "Banyak pemelajar lupa mengubah cuaca lampau sehingga berkata きのうはあめです. Meski lawan bicara paham konteksnya, mengubah menjadi あめでした membuat tata bahasamu terdengar jauh lebih rapi.",
        examples: [
          { jp: "とてもいいてんきでした。", romaji: "Totemo ii tenki deshita.", id: "Cuacanya sangat cerah waktu itu.", audio: "とてもいいてんきでした。" },
          {
            jp: "きのうは、ちちのたんじょうびでした。みんなでケーキをたべました。",
            romaji: "Kinou wa, chichi no tanjoubi deshita. Minna de keeki o tabemashita.",
            id: "Kemarin ulang tahun ayah saya. Kami semua makan kue bersama.",
            audio: "きのうは、ちちのたんじょうびでした。みんなでけーきをたべました。"
          },
          {
            jp: "カラオケにいきましたが、みせはやすみでした。",
            romaji: "Karaoke ni ikimashita ga, mise wa yasumi deshita.",
            id: "Saya pergi ke karaoke, tetapi tokonya tutup.",
            audio: "からおけにいきましたが、みせはやすみでした。"
          },
          { jp: "てんきはどうでしたか？ — あめでした。", romaji: "Tenki wa dou deshita ka? — Ame deshita.", id: "Cuacanya bagaimana? — Hujan.", audio: "てんきはどうでしたか？あめでした。" }
        ]
      },
      {
        title: "➎ Bentuk Lampau Negatif: 〜じゃなかったです & 〜くなかったです",
        formula: "N / ナA → + じゃなかったです · イA → buang い + くなかったです",
        explain: "Untuk menyampaikan kesan yang 'tidak begitu ...' di masa lalu (misalnya tidak terlalu ramai, tidak repot, atau makanannya tidak terlalu enak), ubah bentuk negatif biasa menjadi bentuk lampau. Kata benda dan kata sifat な mengubah 〜じゃないです menjadi 〜じゃなかったです, sedangkan kata sifat い mengubah 〜くないです menjadi 〜くなかったです. Tambahkan あまり di depannya supaya kritik terdengar lembut dan sopan! Padanan lebih formalnya memakai 〜ありませんでした.",
        pitfall: "Jangan lupa membuang い sebelum menambahkan くなかったです (おいしくない → おいしくなかったです, bukan おいしいくなかったです). Untuk kata いい, negatif lampaunya selalu よくなかったです.",
        examples: [
          { jp: "おきゃくさんは、あまりおおくなかったです。", romaji: "Okyakusan wa, amari ookunakatta desu.", id: "Pengunjungnya tidak terlalu banyak.", audio: "おきゃくさんは、あまりおおくなかったです。" },
          {
            jp: "おんせんにはいりました。でも、ろてんぶろじゃなかったです。",
            romaji: "Onsen ni hairimashita. Demo, rotenburo ja nakatta desu.",
            id: "Saya masuk onsen. Tapi bukan kolam ruang terbuka.",
            audio: "おんせんにはいりました。でも、ろてんぶろじゃなかったです。"
          },
          {
            jp: "ふじさんはたいへんでしたか？ — いえ、あまりたいへんじゃなかったです。",
            romaji: "Fujisan wa taihen deshita ka? — Ie, amari taihen ja nakatta desu.",
            id: "Gunung Fuji berat tidak? — Tidak, tidak terlalu berat kok.",
            audio: "ふじさんはたいへんでしたか？いえ、あまりたいへんじゃなかったです。"
          },
          { jp: "りょうりは、あまりおいしくなかったです。", romaji: "Ryouri wa, amari oishikunakatta desu.", id: "Masakannya tidak begitu enak.", audio: "りょうりは、あまりおいしくなかったです。" }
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
          {
            tag: "Jadwal",
            badge: "Tutup",
            jp: "休館日[きゅうかんび]：月曜[げつよう]",
            romaji: "Kyuukanbi: Getsuyou",
            id: "Hari tutup gedung rutin (banyak museum tutup Senin)",
            audio: "きゅうかんび、げつようび"
          }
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
          {
            tag: "Istirahat",
            jp: "おつかれさま、ゆっくりやすんでね",
            romaji: "Otsukaresama, yukkuri yasunde ne",
            id: "Terima kasih hari ini, istirahat yang cukup ya!",
            audio: "おつかれさま、ゆっくりやすんでね"
          }
        ]
      }
    ],
    lifeTips: [
      {
        title: "ゴジラ: Ikon Film Monster Klasik Jepang",
        body: "ゴジラ (Godzilla) adalah seri film monster legendaris yang pertama kali tayang tahun 1954 di bawah arahan sutradara Ishiro Honda. Film pertamanya bukan sekadar hiburan, melainkan karya serius yang menggambarkan kengerian senjata nuklir. Hingga kini banyak patung dan mural ゴジラ menghiasi area wisata seperti Shinjuku di Tokyo."
      },
      {
        title: "すいぞくかん (Akuarium) Favorit Akhir Pekan",
        body: "Karena wilayah Jepang dikelilingi lautan, hampir setiap prefektur punya akuarium modern yang keren. Di Tokyo saja ada lebih dari 10 akuarium, sementara salah satu yang paling terkenal di seluruh dunia adalah Akuarium Churaumi di Okinawa. Karena sebagian besar areanya di dalam ruangan yang sejuk, akuarium sangat pas dikunjungi saat musim panas terik maupun musim hujan."
      },
      {
        title: "マンガきっさ / Kafe Komik & Internet",
        body: "マンガきっさ adalah tempat sewa bilik pribadi tempat pengunjung bebas membaca ribuan judul komik, memakai internet cepat, dan mengambil minuman ringan sepuasnya (drink bar). Banyak orang memakainya untuk bersantai di akhir pekan, tidur siang singkat, atau bahkan beristirahat menunggu kereta pertama saat ketinggalan kereta malam."
      },
      {
        title: "Etika Berfoto & Chat Kabar Pulang",
        body: "Di museum, kuil bagian dalam, dan toko tertentu, selalu cek dulu apakah boleh memotret atau wajib mematikan lampu kilat. Saat meminta bantuan orang lain memotret rombongan, gunakan しゃしんをとってくれますか？. Setelah selesai jalan bersama teman dan tiba kembali di kamar, mengirim chat singkat seperti いま、いえにつきました！ adalah kebiasaan hangat yang sangat dihargai di Jepang."
      }
    ],
    quiz: [
      {
        prompt: "Ubah kalimat 'りょうりはおいしいです' menjadi bentuk lampau negatif yang lembut (kurang begitu enak).",
        audio: "りょうりはあまりおいしくなかったです",
        options: [
          "りょうりは、あまり おいしいくなかったです。",
          "りょうりは、あまり おいしくなかったです。",
          "りょうりは、あまり おいしじゃなかったです。",
          "りょうりは、あまり おいしかったです。"
        ],
        optionRomajis: [
          "Ryouri wa, amari oishiikunakatta desu.",
          "Ryouri wa, amari oishikunakatta desu.",
          "Ryouri wa, amari oishi ja nakatta desu.",
          "Ryouri wa, amari oishikatta desu."
        ],
        answer: 1,
        explain: "Kata sifat い membentuk negatif lampau dengan membuang い terakhir lalu menambah くなかったです."
      },
      {
        prompt: "Temanmu bertanya: れんきゅうは、どこにいきましたか？ Kamu hanya di rumah saja. Jawaban paling tepat adalah…",
        audio: "どこにもいきませんでした",
        options: [
          "どこにも いきました。",
          "なにも いきました。",
          "どこで いきませんでした。",
          "どこにも いきませんでした。"
        ],
        optionRomajis: [
          "Doko ni mo ikimashita.",
          "Nani mo ikimashita.",
          "Doko de ikimasen deshita.",
          "Doko ni mo ikimasen deshita."
        ],
        answer: 3,
        explain: "どこにも wajib dipasangkan dengan bentuk negatif いきませんでした untuk menegaskan 'tidak pergi ke mana-mana'."
      },
      {
        prompt: "Bentuk lampau yang benar dari kata sifat khusus いい (misal 'cuacanya bagus sekali') adalah…",
        audio: "てんきがよかったです",
        options: [
          "てんきが いいでした。",
          "てんきが いかったです。",
          "てんきが よかったです。",
          "てんきが いいました。"
        ],
        optionRomajis: [
          "Tenki ga ii deshita.",
          "Tenki ga ikatta desu.",
          "Tenki ga yokatta desu.",
          "Tenki ga iimashita."
        ],
        answer: 2,
        explain: "いい adalah pengecualian khusus: bentuk lampau positifnya selalu よかったです, bukan いかったです."
      },
      {
        prompt: "Untuk menyatakan 'Kemarin mendaki Gunung Fuji tidak terlalu berat (たいへん)', kalimat paling tepat adalah…",
        audio: "あまりたいへんじゃなかったです",
        options: [
          "あまり たいへんじゃなかったです。",
          "あまり たいへんくなかったです。",
          "あまり たいへんないでした。",
          "あまり たいへんでした。"
        ],
        optionRomajis: [
          "Amari taihen ja nakatta desu.",
          "Amari taihenkunakatta desu.",
          "Amari taihen nai deshita.",
          "Amari taihen deshita."
        ],
        answer: 0,
        explain: "たいへん adalah kata sifat な, sehingga bentuk lampau negatifnya memakai じゃなかったです."
      },
      {
        prompt: "Di depan loket museum tertulis きゅうかんび：げつようび dan tarif anak balita むりょう. Artinya…",
        audio: "きゅうかんびとむりょう",
        options: [
          "Khusus rombongan sekolah setiap Senin",
          "Buka khusus Senin, balita wajib bayar setengah",
          "Diskon Senin, balita dilarang masuk",
          "Tutup tiap Senin, tarif balita gratis (¥0)"
        ],
        optionRomajis: [
          "Khusus rombongan sekolah setiap Senin",
          "Buka khusus Senin, balita wajib bayar setengah",
          "Diskon Senin, balita dilarang masuk",
          "Tutup tiap Senin, tarif balita gratis (0 yen)"
        ],
        answer: 3,
        explain: "きゅうかんび berarti hari tutup gedung rutin, sedangkan むりょう berarti gratis."
      },
      {
        prompt: "Saat meminta bantuan pengunjung lain mengambilkan foto rombonganmu di depan akuarium, ucapkan…",
        audio: "すみません、しゃしんをとってくれますか",
        options: [
          "すみません、しゃしんは なんがいですか？",
          "すみません、しゃしんを とってくれますか？",
          "すみません、しゃしんを たべますか？",
          "すみません、しゃしんの まえにいます。"
        ],
        optionRomajis: [
          "Sumimasen, shashin wa nangai desu ka?",
          "Sumimasen, shashin o totte kuremasu ka?",
          "Sumimasen, shashin o tabemasu ka?",
          "Sumimasen, shashin no mae ni imasu."
        ],
        answer: 1,
        explain: "しゃしんをとってくれますか？ adalah cara sopan meminta seseorang memotretkan kita."
      },
      {
        prompt: "Rekan kerja bertanya: しゅうまつは、なにをしましたか？ Kamu ingin menjawab 'Saya pergi menonton film'.",
        audio: "えいがをみにいきました",
        options: [
          "えいがを みに いきました。",
          "えいがを みに いきます。",
          "えいがで みて いません。",
          "えいがに みに おきました。"
        ],
        optionRomajis: [
          "Eiga o mi ni ikimashita.",
          "Eiga o mi ni ikimasu.",
          "Eiga de mite imasen.",
          "Eiga ni mi ni okimashita."
        ],
        answer: 0,
        explain: "Karena ditanya aktivitas akhir pekan lalu (しましたか), wajib jawab dengan bentuk lampau 〜ました (いきました)."
      },
      {
        prompt: "Pilih kalimat negasi kuat yang benar untuk 'Kemarin saya tidak makan apa-apa'.",
        audio: "きのうはなにもたべませんでした",
        options: [
          "きのうは、なにも たべました。",
          "きのうは、どこにも たべませんでした。",
          "きのうは、なにも たべませんでした。",
          "きのうは、なにを たべましたか。"
        ],
        optionRomajis: [
          "Kinou wa, nani mo tabemashita.",
          "Kinou wa, doko ni mo tabemasen deshita.",
          "Kinou wa, nani mo tabemasen deshita.",
          "Kinou wa, nani o tabemashita ka."
        ],
        answer: 2,
        explain: "なにも (tidak apa-apa) selalu berpasangan dengan bentuk negatif ませんでした. Gunakan どこにも hanya untuk tempat."
      },
      {
        prompt: "Ubah kalimat kata benda 'きのうは、あめです' (kemarin hujan) menjadi bentuk lampau yang benar.",
        audio: "きのうはあめでした",
        options: [
          "きのうは、あめかったです。",
          "きのうは、あめでした。",
          "きのうは、あめくなかったです。",
          "きのうは、あめました。"
        ],
        optionRomajis: [
          "Kinou wa, amekatta desu.",
          "Kinou wa, ame deshita.",
          "Kinou wa, amekunakatta desu.",
          "Kinou wa, amemashita."
        ],
        answer: 1,
        explain: "Kata benda membentuk kalimat lampau positif dengan でした (あめでした), bukan 〜かったです."
      },
      {
        prompt: "Pilih bentuk lampau positif yang tepat untuk kata sifat な: 'Di sana kemarin sangat tenang (しずか)'.",
        audio: "そこはとてもしずかでした",
        options: [
          "そこは、とても しずかかったです。",
          "そこは、とても しずか でしたか？",
          "そこは、とても しずかなくでした。",
          "そこは、とても しずかでした。"
        ],
        optionRomajis: [
          "Soko wa, totemo shizukakatta desu.",
          "Soko wa, totemo shizuka deshita ka?",
          "Soko wa, totemo shizukanaku deshita.",
          "Soko wa, totemo shizuka deshita."
        ],
        answer: 3,
        explain: "Kata sifat な memakai でした untuk bentuk lampau positif (sama seperti kata benda), bukan 〜かったです."
      },
      {
        prompt: "Ucapkan 'Sangat menyenangkan, tapi agak capek sedikit' setelah pulang jalan-jalan akhir pekan.",
        audio: "とてもたのしかったです。でも、ちょっとつかれました。",
        options: [
          "とても たのしかったです。でも、ちょっと つかれました。",
          "とても たのしいでした。それに、ちょっと つかれます。",
          "とても たのしくなかったです。でも、ちょっと げんきです。",
          "とても たのしかったです。でも、ちょっと つかれませんでした。"
        ],
        optionRomajis: [
          "Totemo tanoshikatta desu. Demo, chotto tsukaremashita.",
          "Totemo tanoshii deshita. Sore ni, chotto tsukaremasu.",
          "Totemo tanoshikunakatta desu. Demo, chotto genki desu.",
          "Totemo tanoshikatta desu. Demo, chotto tsukaremasen deshita."
        ],
        answer: 0,
        explain: "たのしい (kata sifat い) → たのしかったです, lalu gunakan でも (tetapi) untuk menyambung kesan yang sedikit berlawanan (つかれました)."
      },
      {
        prompt: "Pilih bentuk lampau negatif yang tepat untuk 'Minggu lalu tidak begitu sibuk (いそがしい)'.",
        audio: "せんしゅうはあまりいそがしくなかったです",
        options: [
          "せんしゅうは、あまり いそがしいじゃなかったです。",
          "せんしゅうは、あまり いそがしいかったです。",
          "せんしゅうは、あまり いそがしくなかったです。",
          "せんしゅうは、あまり いそがしくありません。"
        ],
        optionRomajis: [
          "Senshuu wa, amari isogashii ja nakatta desu.",
          "Senshuu wa, amari isogashiikatta desu.",
          "Senshuu wa, amari isogashikunakatta desu.",
          "Senshuu wa, amari isogashiku arimasen."
        ],
        answer: 2,
        explain: "Buang huruf い terakhir pada いそがしい lalu tambah くなかったです. Bentuk 〜くありません adalah bentuk sekarang, bukan lampau."
      },
      {
        prompt: "Di depan restoran yakiniku tertulis たべほうだい・のみほうだい. Apa artinya?",
        audio: "たべほうだいのみほうだい",
        options: [
          "Makan sepuasnya dan minum sepuasnya",
          "Makan di tempat dilarang, hanya bawa pulang",
          "Khusus pemesanan tiket lewat internet",
          "Diskon 50% setelah pukul 9 malam"
        ],
        optionRomajis: [
          "Makan sepuasnya dan minum sepuasnya",
          "Makan di tempat dilarang, hanya bawa pulang",
          "Khusus pemesanan tiket lewat internet",
          "Diskon 50% setelah pukul 9 malam"
        ],
        answer: 0,
        explain: "たべほうだい berarti makan sepuasnya dan のみほうだい berarti minum sepuasnya (biasanya dibatasi waktu tertentu)."
      },
      {
        prompt: "Apa itu マンガきっさ yang populer untuk bersantai akhir pekan di Jepang?",
        audio: "まんがきっさ",
        options: [
          "Toko khusus menjual tiket kereta Shinkansen",
          "Tempat sewa bilik pribadi untuk membaca komik, memakai internet, dan minum sepuasnya",
          "Kantor pengiriman barang lintas prefektur",
          "Kolam pemandian air panas luar ruangan"
        ],
        optionRomajis: [
          "Toko khusus menjual tiket kereta Shinkansen",
          "Tempat sewa bilik pribadi untuk membaca komik, memakai internet, dan minum sepuasnya",
          "Kantor pengiriman barang lintas prefektur",
          "Kolam pemandian air panas luar ruangan"
        ],
        answer: 1,
        explain: "マンガきっさ (kafe komik dan internet) menyewakan こしつ (ruang privat) dengan sistem パック (paket durasi)."
      },
      {
        prompt: "Pada tabel tarif masuk akuarium (りょうきんひょう), arti kolom おとな dan こうこうせい adalah…",
        audio: "おとなとこうこうせい",
        options: [
          "Balita gratis dan lansia",
          "Anak SD dan wisatawan asing",
          "Rombongan malam dan hari libur",
          "Dewasa dan pelajar SMA"
        ],
        optionRomajis: [
          "Balita gratis dan lansia",
          "Anak SD dan wisatawan asing",
          "Rombongan malam dan hari libur",
          "Dewasa dan pelajar SMA"
        ],
        answer: 3,
        explain: "おとな adalah dewasa (18 tahun ke atas), こうこうせい adalah pelajar SMA (biasanya perlu menunjukkan kartu pelajar), dan こども adalah anak SD/SMP."
      },
      {
        prompt: "Setelah selesai jalan bersama, teman mengirim chat: いま、いえにつきました！ Artinya…",
        audio: "いまいえにつきました",
        options: [
          "Sekarang saya baru berangkat dari rumah",
          "Besok saya tidak jadi keluar rumah",
          "Sekarang saya sudah sampai rumah!",
          "Saya lupa membawa kunci rumah"
        ],
        optionRomajis: [
          "Sekarang saya baru berangkat dari rumah",
          "Besok saya tidak jadi keluar rumah",
          "Sekarang saya sudah sampai rumah!",
          "Saya lupa membawa kunci rumah"
        ],
        answer: 2,
        explain: "つきました berarti 'sudah tiba/sampai'. Mengirim kabar sudah sampai rumah sangat lazim dalam etika pertemanan di Jepang."
      },
      {
        prompt: "Di dalam museum, kamu ingin memastikan apakah boleh memotret pameran. Kalimat sopan yang tepat adalah…",
        audio: "しゃしんをとってもいいですか",
        options: [
          "すみません、しゃしんを とっても いいですか？",
          "すみません、しゃしんを おくりますか？",
          "すみません、しゃしんは つまらないですか？",
          "すみません、しゃしんを みましたか？"
        ],
        optionRomajis: [
          "Sumimasen, shashin o totte mo ii desu ka?",
          "Sumimasen, shashin o okurimasu ka?",
          "Sumimasen, shashin wa tsumaranai desu ka?",
          "Sumimasen, shashin o mimashita ka?"
        ],
        answer: 0,
        explain: "Gunakan pola V-てもいいですか？ (とります → とってもいいですか？) untuk meminta izin memotret sebelum menyalakan kamera."
      },
      {
        prompt: "Teman mengirim chat: きょうはありがとう！すごくたのしかったよ！ Balasan hangat yang paling alami adalah…",
        audio: "おつかれさま、ゆっくりやすんでね。しゃしんおくりますね。",
        options: [
          "いいえ、ちか1かいです。",
          "もういちど、かいさつをでてください。",
          "おつかれさま、ゆっくりやすんでね！しゃしん、おくりますね！",
          "あまり、おいしくなかったです。"
        ],
        optionRomajis: [
          "Iie, chika ikkai desu.",
          "Mou ichido, kaisatsu o dete kudasai.",
          "Otsukaresama, yukkuri yasunde ne! Shashin, okurimasu ne!",
          "Amari, oishikunakatta desu."
        ],
        answer: 2,
        explain: "おつかれさま (terima kasih atas hari ini) dan ゆっくりやすんでね (istirahat yang cukup ya) adalah penutup chat pulang yang sangat hangat."
      },
      {
        prompt: "Bercerita tentang akhir pekan, temanmu berkata: すいぞくかんで、ペンギンとクラゲをみました。 Apa yang dia lihat?",
        audio: "すいぞくかんでぺんぎんとくらげをみました",
        options: [
          "Kucing hoki dan anjing laut di stasiun",
          "Penguin dan ubur-ubur di akuarium",
          "Pemandian air panas dan bunga sakura",
          "Pameran robot di gedung pemerintah"
        ],
        optionRomajis: [
          "Kucing hoki dan anjing laut di stasiun",
          "Penguin dan ubur-ubur di akuarium",
          "Pemandian air panas dan bunga sakura",
          "Pameran robot di gedung pemerintah"
        ],
        answer: 1,
        explain: "すいぞくかん berarti akuarium wisata, ペンギン adalah penguin, dan クラゲ adalah ubur-ubur."
      },
      {
        prompt: "Ikon film monster klasik Jepang ゴジラ (Godzilla) pertama kali tayang pada tahun…",
        audio: "ごじらのえいが",
        options: [
          "1988",
          "2004",
          "2024",
          "1954"
        ],
        optionRomajis: [
          "1988",
          "2004",
          "2024",
          "1954"
        ],
        answer: 3,
        explain: "Film pertama ゴジラ tayang pada tahun 1954 di bawah arahan sutradara Ishiro Honda dan menjadi ikon budaya populer Jepang."
      }
    ]
  };

  /* =========================================================================
   * BAB 18 — おんせんに はいりたいです / にほんで なにが したい？ (Can-do 76–79)
   * ========================================================================= */
  L[18] = {
    dialogs: [
      {
        title: "Dialog 1 · Rencana Liburan Golden Week & Shinkansen",
        context: "Menjelang akhir April, Nadia dan rekan kerjanya berbincang tentang rencana liburan panjang Golden Week serta persiapan tiket dan kartu asuransi.",
        note: "Untuk menyebut hal yang ingin dilakukan gunakan akar kata kerja + たいです. Untuk menghubungkan dua keinginan atau tambahan informasi secara lisan, pakai kata sambung あと (lalu/selain itu). Jangan lupa menyebut dokumen modern マイナほけんしょう saat bepergian jauh!",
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
            jp: "わあ、いいですね！チケットは、もうよやくしましたか？",
            romaji: "Waa, ii desu ne! Chiketto wa, mou yoyaku shimashita ka?",
            id: "Wah, seru sekali! Tiketnya sudah dipesan?",
            audio: "わあ、いいですね！ちけっとは、もうよやくしましたか？"
          },
          {
            speaker: "Nadia",
            jp: "はい、スマホでよやくしました。おおきいスーツケースのせきもとりました。",
            romaji: "Hai, sumaho de yoyaku shimashita. Ookii suutsukeesu no seki mo torimashita.",
            id: "Ya, sudah saya pesan lewat HP. Kursi khusus koper besar juga sudah saya ambil.",
            audio: "はい、すまほでよやくしました。おおきいすーつけーすのせきもとりました。"
          },
          {
            speaker: "Rekan",
            jp: "じゅんびばんたんですね！マイナほけんしょうも、わすれないでくださいね。",
            romaji: "Junbi bantan desu ne! Maina hokenshou mo, wasurenaide kudasai ne.",
            id: "Persiapannya matang sekali ya! Kartu asuransi My Number (Maina Hokenshou) juga jangan sampai lupa dibawa ya.",
            audio: "じゅんびばんたんですね！まいなほけんしょうも、わすれないでくださいね。"
          },
          {
            speaker: "Nadia",
            jp: "はい、まいにちさいふにいれています。すごくたのしみです！",
            romaji: "Hai, mainichi saifu ni irete imasu. Sugoku tanoshimi desu!",
            id: "Ya, setiap hari saya taruh di dompet. Tidak sabar banget!",
            audio: "はい、まいにちさいふにいれています。すごくたのしみです！"
          }
        ]
      },
      {
        title: "Dialog 2 · Daftar Impian di Jepang: Gunung Fuji, Onsen, & Anime",
        context: "Saat istirahat makan siang di kantin, mereka saling bercerita tempat wisata dan pengalaman yang ingin dirasakan selama tinggal di Jepang.",
        note: "Perhatikan pergeseran partikel を menjadi が saat memakai 〜たいです (misal すいはんきが かいたいです atau ゆきが みたいです). Pola どこか + kata kerja dipakai ketika tempat atau tujuan belum ditetapkan secara spesifik.",
        lines: [
          {
            speaker: "Rekan",
            jp: "ナディアさんは、にほんで なにがしたいですか？",
            romaji: "Nadia-san wa, Nihon de nani ga shitai desu ka?",
            id: "Selama di Jepang, Nadia paling ingin melakukan apa?",
            audio: "なでぃあさんは、にほんでなにがしたいですか？"
          },
          {
            speaker: "Nadia",
            jp: "ふじさんにのぼりたいです！あと、おんせんにもはいりたいです。",
            romaji: "Fujisan ni noboritai desu! Ato, onsen ni mo hairitai desu.",
            id: "Saya ingin mendaki Gunung Fuji! Selain itu, saya juga ingin berendam di onsen.",
            audio: "ふじさんにのぼりたいです！あと、おんせんにもはいりたいです。"
          },
          {
            speaker: "Rekan",
            jp: "いいですね！ほっかいどうで、ゆきもみたいですか？",
            romaji: "Ii desu ne! Hokkaidou de, yuki mo mitai desu ka?",
            id: "Asyik sekali! Apakah juga ingin melihat salju di Hokkaido?",
            audio: "いいですね！ほっかいどうで、ゆきもみたいですか？"
          },
          {
            speaker: "Nadia",
            jp: "はい、ゆきがみたいです。あと、よこはまでおいしいどらやきもたべたいです！",
            romaji: "Hai, yuki ga mitai desu. Ato, Yokohama de oishii dorayaki mo tabetai desu!",
            id: "Ya, saya ingin lihat salju. Lalu, ingin makan dorayaki enak di Yokohama juga!",
            audio: "はい、ゆきがみたいです。あと、よこはまでおいしいどらやきもたべたいです！"
          },
          {
            speaker: "Rekan",
            jp: "こんどのやすみ、とうきょうディズニーリゾートへもいきたいですね。",
            romaji: "Kondo no yasumi, Toukyou Dizunii Rizooto e mo ikitai desu ne.",
            id: "Liburan nanti, seru juga ya kalau pergi ke Tokyo Disney Resort.",
            audio: "こんどのやすみ、とうきょうでぃずにーりぞーとへもいきたいですね。"
          },
          {
            speaker: "Nadia",
            jp: "ぜひ！わたしはアニメがすきですから、せいちもどこかへいってみたいです。",
            romaji: "Zehi! Watashi wa anime ga suki desu kara, seichi mo dokoka e itte mitai desu.",
            id: "Pasti mau! Karena saya suka anime, saya juga ingin mencoba pergi ke suatu lokasi latar anime.",
            audio: "ぜひ！わたしはあにめがすきですから、せいちもどこかへいってみたいです。"
          }
        ]
      },
      {
        title: "Dialog 3 · Bercerita Urutan Perjalanan dengan それから",
        context: "Seusai liburan panjang di Kyoto, Nadia menceritakan urutan aktivitasnya dari pagi hingga sore kepada rekan kerja.",
        note: "Kata sambung それから (setelah itu/kemudian) digunakan untuk mengurutkan kejadian secara kronologis (S1 dilakukan dulu, baru S2). Bedakan dengan あと (tambahan) dan それに (menambah kesan yang sejalan).",
        lines: [
          {
            speaker: "Rekan",
            jp: "おかえりなさい！きょうとで、なにをしましたか？",
            romaji: "Okaerinasai! Kyouto de, nani o shimashita ka?",
            id: "Selamat kembali! Di Kyoto melakukan apa saja?",
            audio: "おかえりなさい！きょうとで、なにをしましたか？"
          },
          {
            speaker: "Nadia",
            jp: "あさ、ふるいおてらをみました。それから、ちかくのにほんりょうりのおみせへいきました。",
            romaji: "Asa, furui otera o mimashita. Sore kara, chikaku no Nihon ryouri no omise e ikimashita.",
            id: "Pagi hari saya melihat kuil tua. Setelah itu, saya pergi ke restoran masakan Jepang di dekatnya.",
            audio: "あさ、ふるいおてらをみました。それから、ちかくのにほんりょうりのおみせへいきました。"
          },
          {
            speaker: "Rekan",
            jp: "おお、たのしそうですね。おみやげもかいましたか？",
            romaji: "Oo, tanoshisou desu ne. Omiyage mo kaimashita ka?",
            id: "Wah, kelihatannya seru sekali. Apakah beli oleh-oleh juga?",
            audio: "おお、たのしそうですね。おみやげもかいましたか？"
          },
          {
            speaker: "Nadia",
            jp: "はい、すこしおかしをかいました。それから、まちでしゃしんをたくさんとりました。",
            romaji: "Hai, sukoshi okashi o kaimashita. Sore kara, machi de shashin o takusan torimashita.",
            id: "Ya, saya beli sedikit kue. Setelah itu, saya mengambil banyak foto di kota.",
            audio: "はい、すこしおかしをかいました。それから、まちでしゃしんをたくさんとりました。"
          },
          { speaker: "Rekan", jp: "にほんりょこうは、どうでしたか？", romaji: "Nihon ryokou wa, dou deshita ka?", id: "Bagaimana kesan perjalanan wisatanya?", audio: "にほんりょこうは、どうでしたか？" },
          {
            speaker: "Nadia",
            jp: "おいしかったです。でも、ひとがおおくてちょっとたかかったです。",
            romaji: "Oishikatta desu. Demo, hito ga ookute chotto takakatta desu.",
            id: "Makanannya enak. Tapi pengunjungnya ramai dan harganya agak mahal sedikit.",
            audio: "おいしかったです。でも、ひとがおおくてちょっとたかかったです。"
          }
        ]
      },
      {
        title: "Dialog 4 · Pengalaman Pertama Onsen & ろてんぶろ",
        context: "Setelah mengunjungi Hakone, Nadia berbagi kesan mendalam tentang pemandian air panas ruang terbuka dengan pemandangan Gunung Fuji.",
        note: "Untuk menggabungkan dua kesan yang searah positif, gunakan それに (selain itu juga). Untuk menggabungkan kesan yang berlawanan (positif lalu catatan negatif), gunakan でも (tetapi). Ingat etiket onsen: mandi sabun dulu sampai bersih sebelum berendam!",
        lines: [
          { speaker: "Rekan", jp: "はこねのたびは、どうでしたか？", romaji: "Hakone no tabi wa, dou deshita ka?", id: "Perjalanan ke Hakone bagaimana?", audio: "はこねのたびは、どうでしたか？" },
          {
            speaker: "Nadia",
            jp: "さいこうでした！はじめて、ろてんぶろにはいりました。",
            romaji: "Saikou deshita! Hajimete, rotenburo ni hairimashita.",
            id: "Luar biasa! Pertama kalinya saya masuk pemandian air panas ruang terbuka (rotenburo).",
            audio: "さいこうでした！はじめて、ろてんぶろにはいりました。"
          },
          {
            speaker: "Rekan",
            jp: "きもちよかったですか？やまがみえましたか？",
            romaji: "Kimochi yokatta desu ka? Yama ga miemashita ka?",
            id: "Apakah terasa nyaman? Apakah gunungnya terlihat?",
            audio: "きもちよかったですか？やまがみえましたか？"
          },
          {
            speaker: "Nadia",
            jp: "きもちよかったです！それに、てんきがよくて、ふじさんがきれいにみえました。",
            romaji: "Kimochi yokatta desu! Sore ni, tenki ga yokute, Fujisan ga kirei ni miemashita.",
            id: "Nyaman sekali! Selain itu, cuacanya cerah sehingga Gunung Fuji terlihat indah.",
            audio: "きもちよかったです！それに、てんきがよくて、ふじさんがきれいにみえました。"
          },
          {
            speaker: "Rekan",
            jp: "わあ、うらやましいです！あと、おんせんのまえにからだをあらうルールはわかりましたか？",
            romaji: "Waa, urayamashii desu! Ato, onsen no mae ni karada o arau ruuru wa wakarimashita ka?",
            id: "Wah, jadi iri! Oh ya, apakah sudah paham aturan mencuci badan sebelum masuk onsen?",
            audio: "わあ、うらやましいです！あと、おんせんのまえにからだをあらうるーるはわかりましたか？"
          },
          {
            speaker: "Nadia",
            jp: "はい、ちゃんとあらって、タオルはおゆにいれませんでした。またいきたいです！",
            romaji: "Hai, chanto aratte, taoru wa oyu ni iremasen deshita. Mata ikitai desu!",
            id: "Ya, sudah saya cuci bersih, dan handuk kecilnya tidak saya celupkan ke kolam. Saya ingin pergi lagi!",
            audio: "はい、ちゃんとあらって、たおるはおゆにいれませんでした。またいきたいです！"
          }
        ]
      },
      {
        title: "Dialog 5 · Persiapan Obat Perjalanan & Cek マイナほけんしょう di Klinik",
        context: "Menjelang liburan ke Hokkaido minggu depan, Nadia mampir ke klinik dan apotek dekat rumah untuk mengambil obat sambil menggunakan マイナほけんしょう.",
        note: "Sebelum perjalanan jauh di dalam negeri Jepang, selalu siapkan マイナほけんしょう (kartu My Number terintegrasi asuransi kesehatan) dan おくすりてちょう (buku catatan obat). Di meja resepsionis klinik atau apotek, cukup letakkan kartu di alat カードリーダー lalu pilih かおにんしょう (verifikasi wajah) atau あんしょうばんごう (PIN 4 digit).",
        lines: [
          {
            speaker: "Nadia",
            jp: "こんにちは。らいしゅう、ほっかいどうへりょこうにいきたいので、くすりをもらいにきました。",
            romaji: "Konnichiwa. Raishuu, Hokkaidou e ryokou ni ikitai node, kusuri o morai ni kimashita.",
            id: "Halo. Minggu depan saya ingin berlibur ke Hokkaido, jadi saya datang untuk mengambil obat.",
            audio: "こんにちは。らいしゅう、ほっかいどうへりょこうにいきたいので、くすりをもらいにきました。"
          },
          {
            speaker: "Petugas",
            jp: "かしこまりました。マイナほけんしょうは、おもちですか？",
            romaji: "Kashikomarimashita. Maina hokenshou wa, omochi desu ka?",
            id: "Baik. Apakah Anda membawa kartu asuransi My Number (Maina Hokenshou)?",
            audio: "かしこまりました。まいなほけんしょうは、おもちですか？"
          },
          {
            speaker: "Nadia",
            jp: "はい、これです。ここのカードリーダーにおけばいいですか？",
            romaji: "Hai, kore desu. Koko no kaado riidaa ni okeba ii desu ka?",
            id: "Ya, ini kartunya. Apakah cukup diletakkan di alat pembaca kartu ini?",
            audio: "はい、これです。ここのかーどりーだーにおけばいいですか？"
          },
          {
            speaker: "Petugas",
            jp: "はい。おいたら、かおにんしょうか、あんしょうばんごうをえらんでください。",
            romaji: "Hai. Oitara, kaoninshou ka, anshoubangou o erande kudasai.",
            id: "Ya. Setelah diletakkan, silakan pilih verifikasi wajah atau nomor PIN.",
            audio: "はい。おいたら、かおにんしょうか、あんしょうばんごうをえらんでください。"
          },
          {
            speaker: "Nadia",
            jp: "わかりました。あ、おくすりてちょうもありますよ。りょこうのときももっていきますか？",
            romaji: "Wakarimashita. A, okusuri techou mo arimasu yo. Ryokou no toki mo motte ikimasu ka?",
            id: "Baik, mengerti. Oh, saya juga bawa buku catatan obat. Apakah sebaiknya dibawa saat liburan juga?",
            audio: "わかりました。あ、おくすりてちょうもありますよ。りょこうのときももっていきますか？"
          },
          {
            speaker: "Petugas",
            jp: "はい、マイナほけんしょうといっしょに、もっていったほうがいいですよ。",
            romaji: "Hai, Maina hokenshou to issho ni, motte itta hou ga ii desu yo.",
            id: "Ya, sebaiknya dibawa bersama kartu Maina Hokenshou Anda.",
            audio: "はい、まいなほけんしょうといっしょに、もっていったほうがいいですよ。"
          },
          {
            speaker: "Nadia",
            jp: "ありがとうございます！これで、あんしんしてりょこうをたのしめます。",
            romaji: "Arigatou gozaimasu! Kore de, anshin shite ryokou o tanoshimemasu.",
            id: "Terima kasih banyak! Dengan begini saya bisa menikmati liburan dengan tenang.",
            audio: "ありがとうございます！これで、あんしんしてりょこうをたのしめます。"
          }
        ]
      },
      {
        title: "Dialog 6 · Rencana Musim Panas: Ingin ke Pantai & Coba Snorkeling",
        context: "Saat istirahat makan siang, Nadia dan Fajar saling bertukar rencana liburan musim panas. Nadia ingin pergi ke Okinawa, berenang, dan mencoba snorkeling, sedangkan Fajar ingin pulang ke Indonesia untuk bertemu keluarga.",
        note: "Untuk menyatakan keinginan, gunakan V-ます tanpa ます + たいです, misalnya いきたいです dan たべたいです. Jika ingin menyebut 'ke suatu tempat', pakai どこかへいきたいです. Saat menyambung beberapa rencana, gunakan あと、, それに、dan でも.",
        lines: [
          {
            speaker: "Fajar",
            jp: "ナディアさん、なつやすみはどこかへいきたいですか？",
            romaji: "Nadia-san, natsuyasumi wa dokoka e ikitai desu ka?",
            id: "Nadia, apakah kamu ingin pergi ke suatu tempat saat liburan musim panas?",
            audio: "ナディアさん、なつやすみはどこかへいきたいですか？"
          },
          {
            speaker: "Nadia",
            jp: "はい！わたしはおきなわへいきたいです。",
            romaji: "Hai! Watashi wa Okinawa e ikitai desu.",
            id: "Ya! Saya ingin pergi ke Okinawa.",
            audio: "はい！わたしはおきなわへいきたいです。"
          },
          {
            speaker: "Fajar",
            jp: "おきなわでなにをしたいですか？",
            romaji: "Okinawa de nani o shitai desu ka?",
            id: "Di Okinawa mau melakukan apa?",
            audio: "おきなわでなにをしたいですか？"
          },
          {
            speaker: "Nadia",
            jp: "うみでおよぎたいです。それに、シュノーケリングもしたいです。",
            romaji: "Umi de oyogitai desu. Sore ni, shunookeringu mo shitai desu.",
            id: "Saya ingin berenang di laut. Selain itu, saya juga ingin mencoba snorkeling.",
            audio: "うみでおよぎたいです。それに、シュノーケリングもしたいです。"
          },
          {
            speaker: "Fajar",
            jp: "いいですね！あと、なにをしたいですか？",
            romaji: "Ii desu ne! Ato, nani o shitai desu ka?",
            id: "Bagus sekali! Lalu, mau melakukan apa lagi?",
            audio: "いいですね！あと、なにをしたいですか？"
          },
          {
            speaker: "Nadia",
            jp: "おいしいくだものをたくさんたべたいです。でも、チケットがたかいです。",
            romaji: "Oishii kudamono o takusan tabetai desu. Demo, chiketto ga takai desu.",
            id: "Saya ingin makan banyak buah yang enak. Tapi tiketnya mahal.",
            audio: "おいしいくだものをたくさんたべたいです。でも、チケットがたかいです。"
          },
          {
            speaker: "Fajar",
            jp: "そうですね。わたしはインドネシアへかえりたいです。かぞくにあいたいです。",
            romaji: "Sou desu ne. Watashi wa Indonesia e kaeritai desu. Kazoku ni aitai desu.",
            id: "Betul. Saya ingin pulang ke Indonesia. Saya ingin bertemu keluarga.",
            audio: "そうですね。わたしはインドネシアへかえりたいです。かぞくにあいたいです。"
          },
          {
            speaker: "Nadia",
            jp: "いいですね！わたしもいつかインドネシアへいきたいです。",
            romaji: "Ii desu ne! Watashi mo itsuka Indonesia e ikitai desu.",
            id: "Bagus! Suatu hari saya juga ingin pergi ke Indonesia.",
            audio: "いいですね！わたしもいつかインドネシアへいきたいです。"
          },
          {
            speaker: "Fajar",
            jp: "じゃあ、またいっしょにりょこうしましょう！",
            romaji: "Jaa, mata issho ni ryokou shimashou!",
            id: "Kalau begitu, suatu saat kita traveling bersama lagi, yuk!",
            audio: "じゃあ、またいっしょにりょこうしましょう！"
          },
          {
            speaker: "Nadia",
            jp: "はい！なつやすみがたのしみです！",
            romaji: "Hai! Natsuyasumi ga tanoshimi desu!",
            id: "Ya! Saya tidak sabar menunggu liburan musim panas!",
            audio: "はい！なつやすみがたのしみです！"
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
        title: "➊ Menyatakan Keinginan & Impian: V-たいです",
        formula: "Akar kata kerja (buang ます) + たいです · objek を sering berubah menjadi が",
        explain: "Pola V-たいです dipakai untuk mengungkapkan hal yang ingin dilakukan oleh diri sendiri, baik untuk liburan akhir pekan maupun impian selama tinggal di Jepang. Cukup hapus akhiran ます lalu tambahkan たいです (いきます → いきたいです, のぼります → のぼりたいです). Seperti kata sifat ほしい, partikel objek を sangat sering berubah menjadi が ketika menyatakan keinginan (すいはんきをかいます → すいはんきがかいたいです).",
        pitfall: "Pola 〜たいです hanya dipakai untuk keinginan diri sendiri atau bertanya langsung pada lawan bicara (なにがしたいですか？). Hindari memakainya langsung untuk menebak keinginan orang ketiga (seperti たなかさんはいきたいです)—itu terdengar tidak alami.",
        table: [
          { col1: "Kata Kerja Sopan", col2: "Bentuk Keinginan (たい)", col3: "Arti" },
          { col1: "いきます (pergi)", col2: "いきたいです", col3: "Ingin pergi" },
          { col1: "たべます (makan)", col2: "たべたいです", col3: "Ingin makan" },
          { col1: "みます (melihat)", col2: "みたいです", col3: "Ingin melihat" },
          { col1: "のぼります (mendaki)", col2: "のぼりたいです", col3: "Ingin mendaki" }
        ],
        examples: [
          { jp: "すいはんきがかいたいです。", romaji: "Suihanki ga kaitai desu.", id: "Saya ingin membeli penanak nasi (rice cooker).", audio: "すいはんきがかいたいです。" },
          { jp: "にちようびは、いえでゆっくりしたいです。", romaji: "Nichiyoubi wa, ie de yukkuri shitai desu.", id: "Hari Minggu saya ingin bersantai di rumah.", audio: "にちようびは、いえでゆっくりしたいです。" },
          { jp: "ほっかいどうへいって、うまにのりたいです。", romaji: "Hokkaidou e itte, uma ni noritai desu.", id: "Saya ingin pergi ke Hokkaido dan naik kuda.", audio: "ほっかいどうへいって、うまにのりたいです。" },
          { jp: "おんせんにはいってみたいです。", romaji: "Onsen ni haitte mitai desu.", id: "Saya ingin mencoba berendam di onsen.", audio: "おんせんにはいってみたいです。" }
        ]
      },
      {
        title: "➋ Tempat Tidak Spesifik: どこか + V (vs どこ · どこにも)",
        formula: "どこか (suatu tempat) + kata kerja positif/tanya · なにか (sesuatu)",
        explain: "Saat ingin mengajak teman jalan-jalan atau menyebut keinginan bepergian tanpa menentukan tujuan kota secara pasti, gunakan どこか (ke suatu tempat). Perhatikan perbandingan trio kata tanya yang sangat sering muncul bersama di Irodori A1: どこ (di mana/ke mana?), どこか (suatu tempat), dan どこにも (tidak ke mana pun, wajib kalimat negatif). Pola serupa berlaku untuk なに, なにか, dan なにも.",
        pitfall: "Jangan lupa! どこにも dan なにも selalu menuntut kalimat negatif (いきません / たべませんでした), sedangkan どこか dipakai di kalimat positif atau pertanyaan ajakan seperti どこかへいきませんか？.",
        table: [
          { col1: "Fungsi", col2: "Lokasi (どこ)", col3: "Benda (なに)" },
          { col1: "Tanya spesifik", col2: "どこに いきますか", col3: "なにを たべましたか" },
          { col1: "Tidak spesifik (positif)", col2: "どこか いきたいです", col3: "なにか たべたいです" },
          { col1: "Negasi kuat (negatif)", col2: "どこにも いきません", col3: "なにも たべませんでした" }
        ],
        examples: [
          { jp: "どこか、りょこうしたいです。", romaji: "Dokoka, ryokou shitai desu.", id: "Saya ingin berwisata ke suatu tempat.", audio: "どこか、りょこうしたいです。" },
          {
            jp: "にちようび、いっしょにどこかいきませんか？",
            romaji: "Nichiyoubi, issho ni dokoka ikimasen ka?",
            id: "Hari Minggu mau pergi ke suatu tempat bareng tidak?",
            audio: "にちようび、いっしょにどこかいきませんか？"
          },
          {
            jp: "こんどのやすみ、どこかへいきたいですね。",
            romaji: "Kondo no yasumi, dokoka e ikitai desu ne.",
            id: "Liburan nanti enak juga ya pergi ke suatu tempat.",
            audio: "こんどのやすみ、どこかへいきたいですね。"
          },
          { jp: "あさごはんは、なにもたべませんでした。", romaji: "Asagohan wa, nani mo tabemasen deshita.", id: "Tadi pagi saya tidak makan apa-apa.", audio: "あさごはんは、なにもたべませんでした。" }
        ]
      },
      {
        title: "➌ Menambah Informasi Secara Lisan: S1。あと、S2。",
        formula: "Kalimat 1。あと、Kalimat 2。",
        explain: "Ketika ingin menambahkan satu lagi keinginan, makanan pesanan, atau informasi tanpa membuat kalimat yang rumit, pakai kata sambung あと (dan juga / selain itu). Kata ini sangat sering digunakan dalam percakapan lisan Jepang karena terasa ringan dan akrab. Di restoran pun kita sering menambahkan pesanan dengan pola あと、サラダもおねがいします.",
        pitfall: "Jangan mengacaukan あと (kata sambung tambahan 'dan juga') dengan そのあと (urutan waktu 'setelah itu'). Saat mendaftar impian acak (ingin lihat salju, juga ingin mandi onsen), gunakan あと.",
        examples: [
          {
            jp: "ゆきがみたいです。あと、おんせんにはいりたいです。",
            romaji: "Yuki ga mitai desu. Ato, onsen ni hairitai desu.",
            id: "Saya ingin melihat salju. Dan juga ingin masuk onsen.",
            audio: "ゆきがみたいです。あと、おんせんにはいりたいです。"
          },
          {
            jp: "おいしいおすしがたべたいです。あと、ラーメンもたべたいです。",
            romaji: "Oishii osushi ga tabetai desu. Ato, raamen mo tabetai desu.",
            id: "Saya ingin makan sushi enak. Juga ingin makan ramen.",
            audio: "おいしいおすしがたべたいです。あと、らーめんもたべたいです。"
          },
          {
            jp: "えだまめを2つください。あと、サラダもおねがいします。",
            romaji: "Edamame o futatsu kudasai. Ato, sarada mo onegaishimasu.",
            id: "Tolong edamame 2 porsi. Lalu, salad juga ya.",
            audio: "えだまめをふたつください。あと、さらだもおねがいします。"
          },
          {
            jp: "きょうとは、おてらをみたいです。あと、しゃしんもとりたいです。",
            romaji: "Kyouto wa, otera o mitai desu. Ato, shashin mo toritai desu.",
            id: "Di Kyoto ingin melihat kuil. Selain itu ingin ambil banyak foto juga.",
            audio: "きょうとは、おてらをみたいです。あと、しゃしんもとりたいです。"
          }
        ]
      },
      {
        title: "➍ Arah Perjalanan & Pasangan Partikel Wajib: (tempat) へいきます",
        formula: "(Tempat) + へ (dibaca 'e') + いきます / きます / かえります",
        explain: "Partikel へ ditulis menggunakan huruf Hiragana he namun selalu dibaca 'e'. Partikel ini menyatakan arah gerak dan berpasangan dengan kata kerja perpindahan seperti いきます (pergi), きます (datang), dan かえります (pulang). Dalam banyak kalimat, へ dapat diganti dengan に tanpa mengubah arti utama. Hafalkan juga pasangan tetap kata kerja dan partikel yang dirangkum di akhir buku Irodori A1 pada tabel berikut.",
        pitfall: "Jangan lupa membaca へ sebagai 'e' (bukan 'he') saat bertindak sebagai partikel! Selain itu, perhatikan kata kerja のぼります dan はいります memakai partikel に (ふじさんにのぼる, おんせんにはいる), bukan を.",
        table: [
          { col1: "Partikel", col2: "Fungsi", col3: "Pasangan Kata Kerja" },
          { col1: "を", col2: "Objek / titik turun", col3: "かいます · バスを おります" },
          { col1: "へ", col2: "Arah tujuan", col3: "いきます · きます · かえります" },
          { col1: "に", col2: "Titik akhir / masuk / temu", col3: "のります · はいります · のぼります · あいます" }
        ],
        examples: [
          { jp: "きょうとへいきたいです。", romaji: "Kyouto e ikitai desu.", id: "Saya ingin pergi ke Kyoto.", audio: "きょうとへいきたいです。" },
          { jp: "おきなわへいきたいです。", romaji: "Okinawa e ikitai desu.", id: "Saya ingin pergi ke Okinawa.", audio: "おきなわへいきたいです。" },
          {
            jp: "いつ、くにへかえりますか？ — まだわかりません。",
            romaji: "Itsu, kuni e kaerimasu ka? — Mada wakarimasen.",
            id: "Kapan pulang ke negara asal? — Masih belum tahu.",
            audio: "いつ、くにへかえりますか？まだわかりません。"
          },
          { jp: "こんど、うちへあそびにきてください。", romaji: "Kondo, uchi e asobi ni kite kudasai.", id: "Lain kali silakan main ke rumah saya ya.", audio: "こんど、うちへあそびにきてください。" }
        ]
      },
      {
        title: "➎ Urutan Kejadian Kronologis: S1。それから、S2。",
        formula: "Aksi pertama。それから、Aksi kedua。",
        explain: "Saat menceritakan pengalaman perjalanan atau urutan instruksi kerja dari awal sampai akhir, hubungkan kalimat memakai それから (lalu / setelah itu). Berbeda dari あと yang hanya menambah daftar bebas, それから selalu menegaskan urutan waktu yang jelas: aksi S1 selesai terlebih dahulu, barulah aksi S2 terjadi berikutnya.",
        pitfall: "Pemelajar kadang menaruh それから di tengah kalimat setelah koma tanpa mengakhiri kalimat pertama. Biasakan mengakhiri dulu S1 dengan titik (〜ました。それから、〜ました。) agar struktur cerita lebih jernih.",
        examples: [
          {
            jp: "ろてんぶろにはいりました。それから、とりのてんぷらをたべました。",
            romaji: "Rotenburo ni hairimashita. Sore kara, tori no tenpura o tabemashita.",
            id: "Saya berendam di pemandian terbuka. Setelah itu, makan tempura ayam.",
            audio: "ろてんぶろにはいりました。それから、とりのてんぷらをたべました。"
          },
          {
            jp: "おてらをみました。それから、にほんりょうりのみせへいきました。",
            romaji: "Otera o mimashita. Sore kara, Nihon ryouri no mise e ikimashita.",
            id: "Saya melihat kuil. Lalu pergi ke restoran masakan Jepang.",
            audio: "おてらをみました。それから、にほんりょうりのみせへいきました。"
          },
          {
            jp: "まず、テーブルをかたづけてください。それから、いすをならべてください。",
            romaji: "Mazu, teeburu o katazukete kudasai. Sore kara, isu o narabete kudasai.",
            id: "Pertama tolong rapikan meja. Setelah itu susun kursinya.",
            audio: "まず、てーぶるをかたづけてください。それから、いすをならべてください。"
          },
          {
            jp: "きょうとは、えきでおみやげをかいました。それから、しんかんせんにのりました。",
            romaji: "Kyouto wa, eki de omiyage o kaimashita. Sore kara, shinkansen ni norimashita.",
            id: "Di Kyoto saya beli oleh-oleh di stasiun. Setelah itu naik Shinkansen.",
            audio: "きょうとは、えきでおみやげをかいました。それから、しんかんせんにのりました。"
          }
        ]
      },
      {
        title: "➏ Menggabungkan Kesan Searah vs Berlawanan: それに vs でも",
        formula: "Searah: S1。それに、S2。 · Berlawanan: S1。でも、S2。",
        explain: "Untuk menyampaikan ulasan perjalanan yang lebih hidup daripada sekadar satu kata sifat, gunakan dua kata sambung penutup ini. Gunakan それに (selain itu / tambahan pula) saat dua kalimat sama-sama positif atau sama-sama negatif. Sebaliknya, gunakan でも (tetapi) saat kesan kedua berlawanan dengan kesan pertama—misalnya makanannya enak, tetapi harganya agak mahal.",
        pitfall: "Jangan memakai それに saat kesan berubah arah dari positif ke negatif (contoh: おいしかったです。それに、たかかったです terdengar aneh bila maksudnya komplain harga). Ganti dengan でも untuk kontras yang tepat!",
        examples: [
          {
            jp: "きもちよかったです。それに、けしきもきれいでした。",
            romaji: "Kimochi yokatta desu. Sore ni, keshiki mo kirei deshita.",
            id: "Rasanya nyaman sekali. Selain itu, pemandangannya juga indah.",
            audio: "きもちよかったです。それに、けしきもきれいでした。"
          },
          {
            jp: "おいしかったです。でも、ちょっとたかかったです。",
            romaji: "Oishikatta desu. Demo, chotto takakatta desu.",
            id: "Rasanya enak. Tetapi harganya agak mahal sedikit.",
            audio: "おいしかったです。でも、ちょっとたかかったです。"
          },
          {
            jp: "べんりなホテルでした。それに、えきからちかかったです。",
            romaji: "Benri na hoteru deshita. Sore ni, eki kara chikakatta desu.",
            id: "Hotelnya praktis sekali. Selain itu, dekat dari stasiun.",
            audio: "べんりなほてるでした。それに、えきからちかかったです。"
          },
          {
            jp: "たのしかったです。でも、とてもつかれました。",
            romaji: "Tanoshikatta desu. Demo, totemo tsukaremashita.",
            id: "Sangat menyenangkan. Tapi saya sangat kelelahan.",
            audio: "たのしかったです。でも、とてもつかれました。"
          }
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
          {
            tag: "Lokasi",
            badge: "はこね",
            jp: "ゴールデンウィークは、はこねにいきました！",
            romaji: "Gooruden Wiiku wa, Hakone ni ikimashita!",
            id: "Golden Week kali ini pergi ke Hakone!",
            audio: "ごーるでんうぃーくは、はこねにいきました！"
          },
          {
            tag: "Aktivitas",
            badge: "おんせん",
            jp: "はじめて、ろてんぶろにはいりました。さいこう！",
            romaji: "Hajimete, rotenburo ni hairimashita. Saikou!",
            id: "Pertama kali masuk rotenburo. Mantap banget!",
            audio: "はじめて、ろてんぶろにはいりました。さいこう！"
          },
          {
            tag: "Pemandangan",
            badge: "ふじさん",
            jp: "てんきがよくて、ふじさんがきれいにみえました。",
            romaji: "Tenki ga yokute, Fujisan ga kirei ni miemashita.",
            id: "Cuacanya cerah, Gunung Fuji terlihat indah sekali.",
            audio: "てんきがよくて、ふじさんがきれいにみえました。"
          },
          {
            tag: "Tagar",
            badge: "SNS",
            jp: "#にほんりょこう #おんせん #たのしかった",
            romaji: "#nihonryokou #onsen #tanoshikatta",
            id: "#WisataJepang #Onsen #Menyenangkan",
            audio: "にほんりょこう、おんせん、たのしかった"
          }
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
        title: "Golden Week & Tokyo Disney Resort",
        body: "Golden Week adalah rangkaian hari libur nasional berdekatan dari akhir April sampai awal Mei (Hari Showa, Konstitusi, Hijau, dan Anak). Harga tiket dan hotel melonjak serta cepat habis, jadi pesan jauh-jauh hari. Salah satu tujuan terpopuler adalah Tokyo Disney Resort di Urayasu, Chiba, yang punya dua taman besar berbeda: Tokyo Disneyland dan Tokyo DisneySea (unik bertema lautan dan pelabuhan!)."
      },
      {
        title: "Shinkansen: Cepat, Tepat, & Reservasi Bagasi",
        body: "Kereta peluru しんかんせん menghubungkan kota-kota besar Jepang dengan kecepatan 250–300 km/jam dan saat ini punya sembilan jalur aktif. Perjalanan Tokyo–Kyoto atau Osaka hanya memakan sekitar 2–2,5 jam dengan ketepatan luar biasa. Untuk penumpang yang membawa koper berukuran ekstra besar, beberapa jalur mewajibkan pemesanan kursi khusus ruang bagasi sebelumnya secara daring."
      },
      {
        title: "Mendaki Gunung Fuji (3.776 m)",
        body: "Gunung tertinggi di Jepang ini menjulang 3.776 meter dan sangat populer karena jalurnya memungkinkan pemula mencapai puncak saat musim pendakian resmi dibuka (sekitar awal Juli hingga awal September). Di luar musim tersebut, mendaki ke puncak dilarang demi keselamatan akibat salju dan badai es. Periksa aturan batas kuota harian, reservasi daring, dan biaya masuk terbaru sebelum berangkat."
      },
      {
        title: "Etiket Onsen & ろてんぶろ",
        body: "Karena berada di jalur gunung berapi, Jepang memiliki sekitar 3.000 kawasan pemandian air panas (おんせん) termasuk kolam terbuka ろてんぶろ. Aturan wajibnya: jangan pakai baju renang, bilas dan sabuni badan sampai bersih di area pancuran duduk sebelum masuk kolam, serta jangan mencelupkan handuk kecil ke air kolam. Jika memiliki tato, cek dulu kebijakan penginapan (sebagian menawarkan stiker penutup atau onsen privat)."
      },
      {
        title: "Anime, どらやき, & Pesona Yokohama",
        body: "Banyak pemelajar mulai jatuh cinta pada Jepang lewat anime seperti Kimi no Na wa. dan Doraemon. Camilan favorit Doraemon, どらやき (dua kue lembut berisi pasta kacang merah manis), mudah ditemukan di konbini maupun toko kue tradisional. Bila punya waktu senggang dekat Tokyo, kunjungi Yokohama (30 menit kereta)—kota pelabuhan terbesar kedua di Jepang dengan pemandangan laut dan pecinan meriah."
      },
      {
        title: "Catatan Modern 2025–2026: マイナほけんしょう",
        body: "Untuk kamu yang tinggal dan bekerja di Jepang dengan asuransi kesehatan publik, sistem kartu asuransi kertas lama secara bertahap telah terintegrasi ke マイナほけんしょう (kartu My Number yang didaftarkan sebagai kartu asuransi kesehatan). Saat bepergian jauh ke luar kota pada liburan panjang, biasakan selalu membawa マイナほけんしょう atau dokumen konfirmasi resmi asuransi agar kunjungan darurat ke klinik berjalan lancar."
      }
    ],
    quiz: [
      {
        prompt: "Ubah kalimat keinginan berikut menjadi paling alami: 'Saya ingin membeli penanak nasi (すいはんき)'.",
        audio: "すいはんきがかいたいです",
        options: [
          "すいはんきが かいたいです。",
          "すいはんきを かいますたいです。",
          "すいはんきは かいませんでした。",
          "すいはんきに かいたいです。"
        ],
        optionRomajis: [
          "Suihanki ga kaitai desu.",
          "Suihanki o kaimasutai desu.",
          "Suihanki wa kaimasen deshita.",
          "Suihanki ni kaitai desu."
        ],
        answer: 0,
        explain: "Hapus ます lalu tambah たいです (かいます → かいたいです). Dengan 〜たいです, objek を umumnya berubah menjadi が."
      },
      {
        prompt: "Pilih kata sambung paling tepat untuk dua kesan berlawanan: 'Makanannya enak. ( … ), harganya agak mahal.'",
        audio: "おいしかったです。でも、ちょっとたかかったです。",
        options: [
          "それに",
          "それから",
          "でも",
          "あと"
        ],
        optionRomajis: [
          "Sore ni",
          "Sore kara",
          "Demo",
          "Ato"
        ],
        answer: 2,
        explain: "でも (tetapi) digunakan saat kesan kedua kontras dengan kesan pertama. Gunakan それに hanya jika keduanya searah."
      },
      {
        prompt: "Urutan kalimat yang tepat untuk 'Saya masuk rotenburo, setelah itu makan tempura ayam' adalah…",
        audio: "ろてんぶろにはいりました。それから、とりのてんぷらをたべました。",
        options: [
          "ろてんぶろにいきませんでした。なにものぼりました。",
          "ろてんぶろにはいりました。でも、とりのてんぷらをたべました。",
          "ろてんぶろをはいりました。どこにもたべました。",
          "ろてんぶろにはいりました。それから、とりのてんぷらをたべました。"
        ],
        optionRomajis: [
          "Rotenburo ni ikimasen deshita. Nani mo noborimashita.",
          "Rotenburo ni hairimashita. Demo, tori no tenpura o tabemashita.",
          "Rotenburo o hairimashita. Doko ni mo tabemashita.",
          "Rotenburo ni hairimashita. Sore kara, tori no tenpura o tabemashita."
        ],
        answer: 3,
        explain: "Gunakan partikel に untuk はいります dan kata sambung それから untuk menyusun urutan kejadian secara kronologis."
      },
      {
        prompt: "Saat masuk pemandian air panas umum (おんせん) bertirai biru bertuliskan おとこゆ, aturan paling wajib adalah…",
        audio: "おんせんのまえにからだをあらいます",
        options: [
          "Masuk kolam bersama baju renang dan handuk besar",
          "Membilas dan menyabuni badan sampai bersih sebelum masuk kolam utama",
          "Mencelupkan handuk kecil langsung ke dalam air panas",
          "Hanya boleh masuk bagi pendaki Gunung Fuji"
        ],
        optionRomajis: [
          "Masuk kolam bersama baju renang dan handuk besar",
          "Membilas dan menyabuni badan sampai bersih sebelum masuk kolam utama",
          "Mencelupkan handuk kecil langsung ke dalam air panas",
          "Hanya boleh masuk bagi pendaki Gunung Fuji"
        ],
        answer: 1,
        explain: "Kolam onsen dipakai bersama murni untuk berendam santai dalam kondisi tubuh yang sudah benar-benar bersih."
      },
      {
        prompt: "Untuk mengajak teman jalan di hari Minggu tanpa menentukan nama kota tertentu, ungkapan paling alami adalah…",
        audio: "にちようび、いっしょにどこかいきませんか",
        options: [
          "にちようび、いっしょに どこか いきませんか？",
          "にちようび、いっしょに どこにも いきませんか？",
          "にちようび、いっしょに なにも いきませんか？",
          "にちようび、いっしょに どこも いきませんでした。"
        ],
        optionRomajis: [
          "Nichiyoubi, issho ni dokoka ikimasen ka?",
          "Nichiyoubi, issho ni doko ni mo ikimasen ka?",
          "Nichiyoubi, issho ni nani mo ikimasen ka?",
          "Nichiyoubi, issho ni dokomo ikimasen deshita."
        ],
        answer: 0,
        explain: "どこか berarti 'suatu tempat' untuk lokasi yang belum diputuskan secara spesifik."
      },
      {
        prompt: "Dokumen modern (2025–2026) yang sebaiknya selalu dibawa pekerja/penduduk Jepang saat liburan jauh jika mendadak harus ke klinik adalah…",
        audio: "まいなほけんしょう",
        options: [
          "せいりけん",
          "レシート",
          "マイナほけんしょう",
          "カードキー"
        ],
        optionRomajis: [
          "Seiriken",
          "Reshiito",
          "Maina hokenshou",
          "Kaadokii"
        ],
        answer: 2,
        explain: "マイナほけんしょう adalah kartu My Number terintegrasi asuransi kesehatan publik Jepang yang praktis dibawa saat bepergian."
      },
      {
        prompt: "Rekan kerja bertanya: にほんで、なにがしたいですか？ Kamu ingin menjawab 'Saya ingin mendaki Gunung Fuji'.",
        audio: "ふじさんにのぼりたいです",
        options: [
          "ふじさんに のぼりますたいです。",
          "ふじさんに のぼりたいです。",
          "ふじさんを のぼりませんでした。",
          "ふじさんで のぼりたくないです。"
        ],
        optionRomajis: [
          "Fujisan ni noborimasutai desu.",
          "Fujisan ni noboritai desu.",
          "Fujisan o noborimasen deshita.",
          "Fujisan de noboritakunai desu."
        ],
        answer: 1,
        explain: "Hapus ます dari kata kerja lalu tambah たいです (のぼります → のぼりたいです). Jangan menggabungkan ますたい."
      },
      {
        prompt: "Untuk menyatakan 'Saya ingin mencoba naik Shinkansen', kalimat yang paling alami adalah…",
        audio: "しんかんせんにのってみたいです",
        options: [
          "しんかんせんを のりましたいです。",
          "しんかんせんに のらたいです。",
          "しんかんせんは もうすぎました。",
          "しんかんせんに のってみたいです。"
        ],
        optionRomajis: [
          "Shinkansen o norimashitai desu.",
          "Shinkansen ni noratai desu.",
          "Shinkansen wa mou sugimashita.",
          "Shinkansen ni notte mitai desu."
        ],
        answer: 3,
        explain: "Pola V-てみたいです menyatakan keinginan untuk mencoba pengalaman baru, dan naik kendaraan tetap memakai partikel に."
      },
      {
        prompt: "Pilih kata yang tepat untuk tempat yang belum ditentukan: 'Saya ingin makan di suatu tempat'.",
        audio: "どこかでごはんをたべたいです",
        options: [
          "どこにも で、ごはんを たべたいです。",
          "なにも で、ごはんを たべたいです。",
          "どこか で、ごはんを たべたいです。",
          "だれか に、ごはんを たべませんでした。"
        ],
        optionRomajis: [
          "Doko ni mo de, gohan o tabetai desu.",
          "Nani mo de, gohan o tabetai desu.",
          "Dokoka de, gohan o tabetai desu.",
          "Dareka ni, gohan o tabemasen deshita."
        ],
        answer: 2,
        explain: "どこか berarti 'suatu tempat' untuk lokasi yang belum diputuskan. どこにも hanya dipakai dengan kalimat negatif (〜ません)."
      },
      {
        prompt: "Pilih kata sambung yang tepat untuk dua kesan searah: 'Pemandangannya indah. ( … ), makanannya juga enak.'",
        audio: "けしきがきれいでした。それに、ごはんもおいしかったです。",
        options: [
          "それに",
          "でも",
          "あまり",
          "どこにも"
        ],
        optionRomajis: [
          "Sore ni",
          "Demo",
          "Amari",
          "Doko ni mo"
        ],
        answer: 0,
        explain: "それに (selain itu) dipakai untuk menumpuk dua kesan yang sama-sama positif atau sama-sama negatif. Gunakan でも bila berlawanan."
      },
      {
        prompt: "Kamu sudah menyebut satu rencana, lalu ingin menambahkan satu keinginan lain secara lisan: 'Saya ingin mendaki Gunung Fuji. ( … ), saya juga ingin masuk onsen.'",
        audio: "ふじさんにのぼりたいです。あと、おんせんにもはいりたいです。",
        options: [
          "でも",
          "とても",
          "ぜひ",
          "あと"
        ],
        optionRomajis: [
          "Demo",
          "Totemo",
          "Zehi",
          "Ato"
        ],
        answer: 3,
        explain: "あと (lalu / selain itu juga) sangat alami untuk menambah informasi atau rencana baru dalam percakapan lisan."
      },
      {
        prompt: "Pilih kalimat dengan partikel arah tujuan yang benar untuk 'Bulan depan saya pergi ke Hiroshima'.",
        audio: "らいげつひろしまへいきます",
        options: [
          "らいげつ、ひろしまを いきます。",
          "らいげつ、ひろしまへ いきます。",
          "らいげつ、ひろしまの いきます。",
          "らいげつ、ひろしまが いきました。"
        ],
        optionRomajis: [
          "Raigetsu, Hiroshima o ikimasu.",
          "Raigetsu, Hiroshima e ikimasu.",
          "Raigetsu, Hiroshima no ikimasu.",
          "Raigetsu, Hiroshima ga ikimashita."
        ],
        answer: 1,
        explain: "Tujuan arah pergi memakai partikel へ (atau に). Jangan memakai を untuk kata kerja いきます."
      },
      {
        prompt: "Saat ditanya soal persiapan hotel untuk Golden Week, temanmu menjawab: もうよやくしました。 Artinya…",
        audio: "もうよやくしました",
        options: [
          "Saya belum tahu tempatnya",
          "Saya tidak jadi pergi berlibur",
          "Sudah saya pesan / reservasi",
          "Saya lupa membawa tiket pulang"
        ],
        optionRomajis: [
          "Saya belum tahu tempatnya",
          "Saya tidak jadi pergi berlibur",
          "Sudah saya pesan / reservasi",
          "Saya lupa membawa tiket pulang"
        ],
        answer: 2,
        explain: "もう berarti sudah, dan よやくしました adalah sudah memesan/reservasi (hotel, tiket, atau restoran)."
      },
      {
        prompt: "Di postingan SNS perjalanan tertulis: てんきがよくて、ふじさんがきれいにみえました。 Artinya…",
        audio: "てんきがよくてふじさんがきれいにみえました",
        options: [
          "Cuacanya cerah sehingga Gunung Fuji terlihat indah",
          "Karena hujan deras, Gunung Fuji tidak terlihat sama sekali",
          "Gunung Fuji ditutup karena salju tebal",
          "Perjalanan ke Gunung Fuji sangat macet"
        ],
        optionRomajis: [
          "Cuacanya cerah sehingga Gunung Fuji terlihat indah",
          "Karena hujan deras, Gunung Fuji tidak terlihat sama sekali",
          "Gunung Fuji ditutup karena salju tebal",
          "Perjalanan ke Gunung Fuji sangat macet"
        ],
        answer: 0,
        explain: "てんきがよくて berarti cuacanya bagus, dan きれいにみえました berarti terlihat dengan indah."
      },
      {
        prompt: "Pada rambu pemandian air panas (おんせんサイン), arti だついじょ dan おんなゆ adalah…",
        audio: "だついじょとおんなゆ",
        options: [
          "Kolam luar ruangan dan meja makan malam",
          "Pemandian pria dan resepsionis tiket",
          "Area sepatu luar dan toko oleh-oleh",
          "Ruang melepas pakaian/loker dan area pemandian wanita (tirai merah/oranye)"
        ],
        optionRomajis: [
          "Kolam luar ruangan dan meja makan malam",
          "Pemandian pria dan resepsionis tiket",
          "Area sepatu luar dan toko oleh-oleh",
          "Ruang melepas pakaian/loker dan area pemandian wanita (tirai merah/oranye)"
        ],
        answer: 3,
        explain: "おんなゆ bertirai merah/oranye untuk wanita (おとこゆ biru/abu-abu untuk pria), dan だついじょ adalah ruang ganti dan loker."
      },
      {
        prompt: "Rangkaian hari libur panjang Golden Week berlangsung pada akhir April hingga awal Mei. Saran paling penting sebelum berwisata saat itu adalah…",
        audio: "ごーるでんうぃーくのよやく",
        options: [
          "Datang langsung ke hotel tanpa reservasi agar lebih murah",
          "Pesan tiket dan hotel jauh-jauh hari karena harga melonjak dan cepat habis",
          "Semua taman hiburan tutup selama Golden Week",
          "Tidak boleh naik Shinkansen selama bulan Mei"
        ],
        optionRomajis: [
          "Datang langsung ke hotel tanpa reservasi agar lebih murah",
          "Pesan tiket dan hotel jauh-jauh hari karena harga melonjak dan cepat habis",
          "Semua taman hiburan tutup selama Golden Week",
          "Tidak boleh naik Shinkansen selama bulan Mei"
        ],
        answer: 1,
        explain: "Golden Week adalah musim puncak liburan domestik Jepang, jadi tiket kereta/pesawat dan kamar hotel wajib dipesan sejak awal."
      },
      {
        prompt: "Saat naik Shinkansen di beberapa jalur utama dengan membawa koper berukuran ekstra besar, hal yang wajib diperhatikan adalah…",
        audio: "しんかんせんのおおきなにもつ",
        options: [
          "Koper boleh ditaruh di tengah lorong pintu keluar",
          "Koper wajib dikirim terpisah ke bandara saja",
          "Penumpang dilarang membawa koper sama sekali",
          "Pesan kursi khusus ruang bagasi sebelumnya secara daring"
        ],
        optionRomajis: [
          "Koper boleh ditaruh di tengah lorong pintu keluar",
          "Koper wajib dikirim terpisah ke bandara saja",
          "Penumpang dilarang membawa koper sama sekali",
          "Pesan kursi khusus ruang bagasi sebelumnya secara daring"
        ],
        answer: 3,
        explain: "Beberapa jalur Shinkansen mewajibkan reservasi kursi khusus ruang bagasi bagi koper berukuran ekstra besar."
      },
      {
        prompt: "Musim pendakian resmi Gunung Fuji (3.776 m) yang memungkinkan pemula naik ke puncak dibuka sekitar…",
        audio: "ふじさんのなつやすみとざん",
        options: [
          "Awal Juli hingga awal September",
          "Awal Desember hingga akhir Februari",
          "Sepanjang tahun tanpa penutupan",
          "Hanya satu minggu saat Tahun Baru"
        ],
        optionRomajis: [
          "Awal Juli hingga awal September",
          "Awal Desember hingga akhir Februari",
          "Sepanjang tahun tanpa penutupan",
          "Hanya satu minggu saat Tahun Baru"
        ],
        answer: 0,
        explain: "Di luar awal Juli–awal September, jalur puncak Gunung Fuji ditutup demi keselamatan akibat salju dan badai es."
      },
      {
        prompt: "Camilan tradisional favorit karakter Doraemon dan kota pelabuhan terbesar kedua di Jepang dekat Tokyo berturut-turut adalah…",
        audio: "どらやきとよこはま",
        options: [
          "たいやき dan Beppu",
          "どらやき dan Yokohama",
          "コロッケ dan Hiroshima",
          "おにぎり dan Nara"
        ],
        optionRomajis: [
          "Taiyaki dan Beppu",
          "Dorayaki dan Yokohama",
          "Korokke dan Hiroshima",
          "Onigiri dan Nara"
        ],
        answer: 1,
        explain: "どらやき adalah dua kue lembut isi pasta kacang merah manis, dan Yokohama berjarak sekitar 30 menit kereta dari Tokyo."
      },
      {
        prompt: "Teman mengajakmu ke Kyoto dan kamu sangat bersemangat menjawab: ぜひいきたいです！ Nuansa kata ぜひ adalah…",
        audio: "ぜひいきたいです",
        options: [
          "Sepertinya tidak sempat pergi",
          "Mungkin lain kali saja",
          "Sangat ingin / pasti mau sekali pergi",
          "Sudah pernah bosan ke sana"
        ],
        optionRomajis: [
          "Sepertinya tidak sempat pergi",
          "Mungkin lain kali saja",
          "Sangat ingin / pasti mau sekali pergi",
          "Sudah pernah bosan ke sana"
        ],
        answer: 2,
        explain: "ぜひ menambahkan penekanan antusiasme ('pasti / sangat ingin / jangan sampai dilewatkan')."
      }
    ]
  };
})(window);
