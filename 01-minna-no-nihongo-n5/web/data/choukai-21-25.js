(function () {
  window.MNN_CHOUKAI = window.MNN_CHOUKAI || {};

  window.MNN_CHOUKAI["21"] = {
    bab: 21,
    title: "～と おもいます・～と いいました・～でしょう？・Tempat で Acara が あります",
    grammarFocus: "Menyatakan pendapat (～と思います), mengutip ucapan (～と言いました), meminta konfirmasi (～でしょう？), dan tempat berlangsungnya acara (Tempat で Acara が あります)",
    questions: [
      {
        id: "ch21_1",
        mondaiType: "point",
        mondaiLabel: "Poin Informasi",
        situation: "Bu Hayashi dan Pak Tanaka berbicara di kantor tentang perkiraan cuaca besok dan rencana berangkat naik sepeda.",
        audioLines: [
          {
            speaker: "林[はやし]",
            gender: "female",
            slot: 0,
            jp: "田中[たなか]さん、あしたは 雨[あめ]が 降[ふ]ると 思[おも]いますか。",
            id: "Pak Tanaka, menurut Anda apakah besok akan turun hujan?"
          },
          {
            speaker: "田中[たなか]",
            gender: "male",
            slot: 1,
            jp: "うーん、今[いま]の 天気[てんき]は いいですが、夜[よる]から 寒[さむ]く なりましたね。あしたは 降[ふ]らないと 思[おも]いますよ。",
            id: "Hmm, cuaca sekarang memang bagus, tetapi sejak malam jadi dingin ya. Saya rasa besok tidak akan turun hujan kok."
          },
          {
            speaker: "林[はやし]",
            gender: "female",
            slot: 0,
            jp: "そうですか。わたしも そう 思[おも]います。じゃ、自転車[じてんしゃ]で 来[き]ても いいですね。",
            id: "Begitu ya. Saya juga berpikir begitu. Kalau begitu, boleh datang naik sepeda ya."
          },
          {
            speaker: "田中[たなか]",
            gender: "male",
            slot: 1,
            jp: "ええ、いいと 思[おも]います。でも、風[かぜ]が 強[つよ]いでしょう？気[き]を つけて くださいね。",
            id: "Ya, menurut saya boleh. Tetapi anginnya kencang, kan? Hati-hati ya."
          }
        ],
        prompt: "田中[たなか]さんは あしたの 天気[てんき]に ついて 何[なに]と 言[い]いましたか。",
        promptId: "Apa yang dikatakan Pak Tanaka tentang cuaca besok?",
        options: [
          "あしたは 雨[あめ]が 降[ふ]ると 思[おも]います。",
          "あしたは いい 天気[てんき]に なると 思[おも]いません。",
          "あしたは 雨[あめ]が 降[ふ]らないと 思[おも]います。",
          "あしたは 自転車[じてんしゃ]で 来[き]ない 方[ほう]が いいです。"
        ],
        optionsId: [
          "Menurut saya besok akan turun hujan.",
          "Saya tidak berpikir besok akan menjadi cuaca yang bagus.",
          "Menurut saya besok tidak akan turun hujan.",
          "Besok sebaiknya tidak datang naik sepeda."
        ],
        answer: 2,
        quickAnswer: "Pak Tanaka berkata, 'あしたは 降らないと 思います' (Saya rasa besok tidak akan turun hujan).",
        explain: "Untuk menyangkal isi pendapat dalam pola ～と思います, bentuk negatif diletakkan pada kata kerja di dalam kutipan (降らないと思います), bukan pada akhir kalimat (降ると思いません).",
        optionExplains: [
          "Salah: kebalikan dari pendapat Pak Tanaka yang memperkirakan tidak hujan.",
          "Salah: Pak Tanaka tidak mengatakan cuaca besok tidak akan bagus.",
          "Benar: Pak Tanaka secara eksplisit menyatakan 「あしたは 降らないと 思いますよ」.",
          "Salah: Pak Tanaka justru menyetujui Bu Hayashi datang naik sepeda, hanya mengingatkan soal angin."
        ]
      },
      {
        id: "ch21_2",
        mondaiType: "task",
        mondaiLabel: "Pemahaman Tugas",
        situation: "Petugas resepsionis menyampaikan pesan telepon dari Pak Suzuki kepada Karina tentang lokasi rapat hari ini dan pesta malam.",
        audioLines: [
          {
            speaker: "受付[うけつけ]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "カリナさん、さっき 鈴木[すずき]さんから 電話[でんわ]が ありましたよ。",
            id: "Karina, tadi ada telepon dari Pak Suzuki lho."
          },
          {
            speaker: "カリナ",
            gender: "female",
            slot: 1,
            jp: "えっ、鈴木[すずき]さんは 何[なに]と 言[い]いましたか。",
            id: "Eh, Pak Suzuki bilang apa?"
          },
          {
            speaker: "受付[うけつけ]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "「きょうの 会議[かいぎ]は 三階[さんがい]の 会議室[かいぎしつ]で あります。あと、夜[よる]の パーティーは 駅[えき]の 近[ちか]くの レストランで あります」と 言[い]いました。",
            id: "Beliau berkata, 'Rapat hari ini diadakan di ruang rapat lantai 3. Lalu, pesta malamnya diadakan di restoran dekat stasiun.'"
          },
          {
            speaker: "カリナ",
            gender: "female",
            slot: 1,
            jp: "わかりました。じゃ、まず 三階[さんがい]へ 行[い]きます。",
            id: "Mengerti. Kalau begitu, pertama-tama saya pergi ke lantai 3."
          }
        ],
        prompt: "きょうの 会議[かいぎ]は どこで ありますか。",
        promptId: "Di mana rapat hari ini diadakan?",
        options: [
          "駅[えき]の 近[ちか]くの レストランです。",
          "三階[さんがい]の 会議室[かいぎしつ]です。",
          "一階[いっかい]の ロビーです。",
          "鈴木[すずき]さんの 会社[かいしゃ]です。"
        ],
        optionsId: [
          "Di restoran dekat stasiun.",
          "Di ruang rapat lantai 3.",
          "Di lobi lantai 1.",
          "Di perusahaan Pak Suzuki."
        ],
        answer: 1,
        quickAnswer: "Rapat hari ini diadakan di ruang rapat lantai 3 (三階の 会議室で あります).",
        explain: "Pola 「Tempat で Acara が あります」 dipakai untuk menyatakan tempat berlangsungnya suatu kegiatan atau acara seperti 会議 (rapat) dan パーティー (pesta). Jangan tertukar antara tempat rapat dan tempat pesta.",
        optionExplains: [
          "Salah: restoran dekat stasiun adalah tempat pesta malam, bukan tempat rapat.",
          "Benar: dalam kutipan pesan Pak Suzuki disebutkan rapat berlangsung di ruang rapat lantai 3.",
          "Salah: lobi lantai 1 tidak disebut dalam percakapan.",
          "Salah: tidak ada keterangan bahwa rapat dilakukan di perusahaan Pak Suzuki."
        ]
      },
      {
        id: "ch21_3",
        mondaiType: "quick_response",
        mondaiLabel: "Respons Cepat",
        situation: "Rekan kerja pria melihat pengumuman festival di taman dan meminta persetujuan Anda.",
        audioLines: [
          {
            speaker: "同僚[どうりょう]",
            gender: "male",
            slot: 0,
            jp: "あした 公園[こうえん]で お祭[まつ]りが ありますね。とても にぎやかでしょう？",
            id: "Besok ada festival di taman ya. Pasti sangat meriah, kan?"
          }
        ],
        prompt: "どう 答[こた]えますか。",
        promptId: "Bagaimana Anda menjawab?",
        options: [
          "ええ、そう 思[おも]います。いっしょに 行[い]きませんか。",
          "いいえ、お祭[まつ]りに ありましょう。",
          "ええ、公園[こうえん]へ 住[す]んで います。",
          "はい、きのう 降[ふ]りましたと 言[い]いました。"
        ],
        optionsId: [
          "Ya, saya juga berpikir begitu. Bagaimana kalau pergi bersama?",
          "Tidak, mari ada di festival.",
          "Ya, saya tinggal ke taman.",
          "Ya, saya bilang kemarin turun hujan."
        ],
        answer: 0,
        quickAnswer: "Jawablah dengan 「ええ、そう 思います」(Ya, saya juga berpikir begitu) untuk menyetujui konfirmasi ～でしょう？.",
        explain: "Ungkapan 「～でしょう？」 dengan intonasi naik digunakan untuk meminta persetujuan lawan bicara terhadap hal yang sama-sama diperkirakan. Respons yang paling alami adalah 「ええ、そう 思います」 atau 「ええ、わたしも そう 思います」.",
        optionExplains: [
          "Benar: menyetujui dugaan dengan 「そう 思います」 lalu dilanjutkan ajakan yang wajar.",
          "Salah: bentuk 「ありましょう」 dan partikel 「に」 untuk acara tidak gramatikal.",
          "Salah: tidak nyambung dengan topik festival dan partikel 「へ」 keliru untuk 「住んでいます」.",
          "Salah: tidak relevan dengan pertanyaan serta memakai bentuk sopan di dalam kutipan langsung tanpa tanda kutip."
        ]
      },
      {
        id: "ch21_4",
        mondaiType: "nuance",
        mondaiLabel: "Nuansa & Pemahaman",
        situation: "Pak Miller dan Bu Yamada membicarakan restoran baru di depan stasiun serta komentar dari Pak Watt.",
        audioLines: [
          {
            speaker: "ミラー",
            gender: "male",
            slot: 0,
            jp: "山田[やまだ]さん、駅[えき]の 前[まえ]の 新[あたら]しい レストランへ 行[い]きましたか。",
            id: "Bu Yamada, sudah pergi ke restoran baru di depan stasiun?"
          },
          {
            speaker: "山田[やまだ]",
            gender: "female",
            slot: 1,
            jp: "いいえ、まだです。先週[せんしゅう] ワットさんが 行[い]きました。「料理[りょうり]は おいしいですが、少[すこ]し 高[たか]い」と 言[い]いました。",
            id: "Belum. Minggu lalu Pak Watt pergi ke sana. Beliau bilang, 'Masakannya enak, tapi agak mahal.'"
          },
          {
            speaker: "ミラー",
            gender: "male",
            slot: 0,
            jp: "そうですか。でも、わたしは 昼[ひる]ごはんは 安[やす]いと 思[おも]いますよ。きょう ひとりで 行[い]って、メニューを 見[み]ましたから。",
            id: "Begitu ya. Tetapi menurut saya makan siangnya murah kok. Soalnya hari ini saya pergi sendiri dan melihat menunya."
          }
        ],
        prompt: "ミラーさんは 新[あたら]しい レストランに ついて どう 思[おも]いますか。",
        promptId: "Bagaimana pendapat Pak Miller tentang restoran baru itu?",
        options: [
          "料理[りょうり]は おいしいですが、高[たか]いと 思[おも]います。",
          "まだ 行[い]って いませんから、わからないと 言[い]いました。",
          "昼[ひる]ごはんも 夜[よる]ごはんも 高[たか]いと 思[おも]います。",
          "昼[ひる]ごはんは 安[やす]いと 思[おも]います。"
        ],
        optionsId: [
          "Menurut beliau masakannya enak, tapi mahal.",
          "Karena belum pernah pergi, beliau bilang tidak tahu.",
          "Menurut beliau baik makan siang maupun makan malam mahal.",
          "Menurut beliau makan siangnya murah."
        ],
        answer: 3,
        quickAnswer: "Menurut Pak Miller, makan siangnya murah (昼ごはんは 安いと 思います).",
        explain: "Soal ini melatih pembedaan antara kutipan ucapan orang ketiga (「～と 言いました」 milik Pak Watt) dan pendapat pembicara sendiri (「～と 思います」 milik Pak Miller).",
        optionExplains: [
          "Salah: itu adalah ucapan Pak Watt yang dikutip oleh Bu Yamada, bukan pendapat Pak Miller.",
          "Salah: yang belum pergi adalah Bu Yamada; Pak Miller sudah pergi melihat menunya hari ini.",
          "Salah: bertentangan dengan pernyataan Pak Miller tentang harga makan siang.",
          "Benar: Pak Miller dengan jelas menyatakan 「わたしは 昼ごはんは 安いと 思いますよ」."
        ]
      }
    ]
  };

  window.MNN_CHOUKAI["22"] = {
    bab: 22,
    title: "めいし しゅうしょく（Anak Kalimat Modifikasi Kata Benda）・Pakaian",
    grammarFocus: "Modifikasi kata benda dengan kalimat bentuk biasa (Kalimat biasa + Kata Benda) dan kata kerja pakaian (着ます・はきます・かぶります・かけます)",
    questions: [
      {
        id: "ch22_1",
        mondaiType: "point",
        mondaiLabel: "Poin Informasi",
        situation: "Di lobi kantor, Karina bertanya kepada Bu Sato yang mana Pak Takahashi di antara beberapa orang.",
        audioLines: [
          {
            speaker: "カリナ",
            gender: "female",
            slot: 0,
            jp: "佐藤[さとう]さん、高橋[たかはし]さんは どの 人[ひと]ですか。",
            id: "Bu Sato, Pak Takahashi yang mana?"
          },
          {
            speaker: "佐藤[さとう]",
            gender: "female",
            slot: 1,
            jp: "あそこに いますよ。白[しろ]い シャツを 着[き]て いる 人[ひと]です。",
            id: "Ada di sebelah sana kok. Orang yang memakai kemeja putih."
          },
          {
            speaker: "カリナ",
            gender: "female",
            slot: 0,
            jp: "あ、黒[くろ]い 帽子[ぼうし]を かぶって いる 人[ひと]ですか。",
            id: "Oh, orang yang memakai topi hitam itu?"
          },
          {
            speaker: "佐藤[さとう]",
            gender: "female",
            slot: 1,
            jp: "いいえ、あの 人[ひと]は わたしの 課長[かちょう]です。高橋[たかはし]さんは めがねを かけて いて、青[あお]い ジーンズを はいて いる 人[ひと]です。",
            id: "Bukan, orang itu kepala seksi saya. Pak Takahashi adalah orang yang memakai kacamata dan memakai celana jins biru."
          }
        ],
        prompt: "高橋[たかはし]さんは どの 人[ひと]ですか。",
        promptId: "Pak Takahashi adalah orang yang mana?",
        options: [
          "黒[くろ]い 帽子[ぼうし]を かぶって いる 人[ひと]です。",
          "めがねを かけて いて、青[あお]い ジーンズを はいて いる 人[ひと]です。",
          "白[しろ]い シャツを 着[き]て いる 課長[かちょう]です。",
          "めがねを かけて いない 人[ひと]です。"
        ],
        optionsId: [
          "Orang yang memakai topi hitam.",
          "Orang yang memakai kacamata dan celana jins biru.",
          "Kepala seksi yang memakai kemeja putih.",
          "Orang yang tidak memakai kacamata."
        ],
        answer: 1,
        quickAnswer: "Pak Takahashi adalah orang yang memakai kemeja putih, berkacamata, dan memakai jins biru.",
        explain: "Dalam Bab 22, kata kerja pakaian dipakai sesuai bagian tubuh dan dimodifikasikan ke kata benda 「人」: シャツを 着ている 人 (atasan), ジーンズを はいている 人 (bawahan/sepatu), 帽子を かぶっている 人 (kepala), めがねを かけている 人 (kacamata).",
        optionExplains: [
          "Salah: orang yang memakai topi hitam adalah kepala seksi (課長) Bu Sato.",
          "Benar: sesuai penjelasan terakhir Bu Sato tentang ciri Pak Takahashi.",
          "Salah: kepala seksi Bu Sato adalah orang yang memakai topi hitam, bukan Pak Takahashi.",
          "Salah: Bu Sato menyebut Pak Takahashi justru memakai kacamata (めがねを かけて いて)."
        ]
      },
      {
        id: "ch22_2",
        mondaiType: "task",
        mondaiLabel: "Pemahaman Tugas",
        situation: "Pak Santos mengembalikan buku kepada Bu Kimura dan membicarakan rencananya hari ini.",
        audioLines: [
          {
            speaker: "サントス",
            gender: "male",
            slot: 0,
            jp: "木村[きむら]さん、これ、先週[せんしゅう] 木村[きむら]さんから 借[か]りた 本[ほん]です。おもしろかったです。ありがとう ございました。",
            id: "Bu Kimura, ini buku yang minggu lalu saya pinjam dari Anda. Menarik sekali. Terima kasih."
          },
          {
            speaker: "木村[きむら]",
            gender: "female",
            slot: 1,
            jp: "どういたしまして。サントスさん、きょう これから いっしょに お茶[ちゃ]を 飲[の]みませんか。",
            id: "Sama-sama. Pak Santos, hari ini setelah ini mau minum teh bersama?"
          },
          {
            speaker: "サントス",
            gender: "male",
            slot: 0,
            jp: "すみません。きょうは 五時[ごじ]に 歯医者[はいしゃ]へ 行[い]く 約束[やくそく]が ありますから、時間[じかん]が ありません。",
            id: "Maaf. Hari ini jam 5 ada janji pergi ke dokter gigi, jadi saya tidak punya waktu."
          },
          {
            speaker: "木村[きむら]",
            gender: "female",
            slot: 1,
            jp: "そうですか。じゃ、また 来週[らいしゅう] 行[い]きましょう。",
            id: "Begitu ya. Kalau begitu, ayo pergi minggu depan saja."
          }
        ],
        prompt: "サントスさんは これから 何[なに]を しますか。",
        promptId: "Setelah ini, apa yang akan dilakukan Pak Santos?",
        options: [
          "木村[きむら]さんから 新[あたら]しい 本[ほん]を 借[か]ります。",
          "木村[きむら]さんと いっしょに お茶[ちゃ]を 飲[の]みます。",
          "先週[せんしゅう] 買[か]った 本[ほん]を 読[よ]みます。",
          "歯医者[はいしゃ]へ 行[い]きます。"
        ],
        optionsId: [
          "Meminjam buku baru dari Bu Kimura.",
          "Minum teh bersama Bu Kimura.",
          "Membaca buku yang dibeli minggu lalu.",
          "Pergi ke dokter gigi."
        ],
        answer: 3,
        quickAnswer: "Pak Santos akan pergi ke dokter gigi karena ada janji jam 5.",
        explain: "Pola 「V-る 約束 / 時間」 (janji/waktu untuk melakukan V) adalah ciri khas Bab 22. Di sini 「五時に 歯医者へ 行く 約束が あります」 menjelaskan isi janji Pak Santos.",
        optionExplains: [
          "Salah: Pak Santos mengembalikan buku yang dipinjam, bukan meminjam buku baru.",
          "Salah: Pak Santos menolak ajakan minum teh karena ada janji lain.",
          "Salah: buku tersebut dipinjam dari Bu Kimura dan sudah selesai dibaca.",
          "Benar: Pak Santos memiliki janji pergi ke dokter gigi pada pukul 5."
        ]
      },
      {
        id: "ch22_3",
        mondaiType: "quick_response",
        mondaiLabel: "Respons Cepat",
        situation: "Seorang teman wanita memuji sepatu yang sedang Anda pakai hari ini.",
        audioLines: [
          {
            speaker: "友[とも]だち",
            gender: "female",
            slot: 0,
            jp: "すてきな 靴[くつ]ですね。きのう 買[か]った 靴[くつ]ですか。",
            id: "Sepatu yang bagus ya. Apakah itu sepatu yang kamu beli kemarin?"
          }
        ],
        prompt: "どう 答[こた]えますか。",
        promptId: "Bagaimana Anda menjawab?",
        options: [
          "いいえ、これは 先月[せんげつ] 姉[あね]が 買[か]った 靴[くつ]です。",
          "ええ、けさ 駅[えき]の 前[まえ]で 着[き]ました。",
          "いいえ、頭[あたま]に かぶって いません。",
          "ええ、めがねを かける 時間[じかん]が ありません。"
        ],
        optionsId: [
          "Bukan, ini sepatu yang dibeli kakak perempuan saya bulan lalu.",
          "Ya, tadi pagi saya mengenakannya di depan stasiun.",
          "Tidak, saya tidak memakainya di kepala.",
          "Ya, tidak ada waktu untuk memakai kacamata."
        ],
        answer: 0,
        quickAnswer: "Jawab secara alami dengan klausa modifikasi 「これは 先月 姉が 買った 靴です」.",
        explain: "Pada anak kalimat modifikasi kata benda (先月 姉が 買った 靴), subjek di dalam anak kalimat ditandai partikel 「が」, bukan 「は」.",
        optionExplains: [
          "Benar: menjawab pertanyaan dengan anak kalimat modifikasi kata benda yang tepat dan partikel 「が」 untuk subjek anak kalimat.",
          "Salah: kata kerja untuk memakai sepatu adalah 「はきます」, bukan 「着ます」.",
          "Salah: 「かぶります」 dipakai untuk topi atau helm, bukan sepatu.",
          "Salah: membicarakan kacamata sehingga tidak nyambung dengan topik sepatu."
        ]
      },
      {
        id: "ch22_4",
        mondaiType: "nuance",
        mondaiLabel: "Nuansa & Pemahaman",
        situation: "Bu Yamada dan Pak Kobayashi berbincang tentang apartemen yang ditinggali Pak Kobayashi sekarang serta keinginannya untuk pindah.",
        audioLines: [
          {
            speaker: "山田[やまだ]",
            gender: "female",
            slot: 0,
            jp: "小林[こばやし]さん、今[いま] 住[す]んでいる アパートは どうですか。",
            id: "Pak Kobayashi, bagaimana apartemen yang Anda tinggali sekarang?"
          },
          {
            speaker: "小林[こばやし]",
            gender: "male",
            slot: 1,
            jp: "駅[えき]から 近[ちか]くて 便利[べんり]ですが、少[すこ]し 狭[せま]いです。それで、友[とも]だちが 住[す]んでいる 広[ひろ]い マンションに 住[す]みたいと 思[おも]います。でも、今週[こんしゅう]は 見[み]に 行[い]く 時間[じかん]が ありません。",
            id: "Dekat dari stasiun dan praktis, tapi agak sempit. Karena itu, saya ingin tinggal di kondominium luas yang ditinggali teman saya. Tapi minggu ini tidak ada waktu untuk pergi melihatnya."
          },
          {
            speaker: "山田[やまだ]",
            gender: "female",
            slot: 0,
            jp: "そうですか。わたしも 庭[にわ]が ある うちが ほしいですね。",
            id: "Begitu ya. Saya juga ingin rumah yang ada halamannya lho."
          }
        ],
        prompt: "小林[こばやし]さんは 今[いま] 住[す]んでいる アパートに ついて どう 思[おも]いますか。",
        promptId: "Bagaimana pendapat Pak Kobayashi tentang apartemen yang ditinggalinya sekarang?",
        options: [
          "駅[えき]から 遠[とお]くて 不便[ふべん]だと 思[おも]います。",
          "部屋[へや]が 広[ひろ]くて 静[しず]かだと 思[おも]います。",
          "便利[べんり]ですが、少[すこ]し 狭[せま]いと 思[おも]います。",
          "友[とも]だちと いっしょに 住[す]む 約束[やくそく]が あります。"
        ],
        optionsId: [
          "Menurut beliau jauh dari stasiun dan tidak praktis.",
          "Menurut beliau kamarnya luas dan tenang.",
          "Menurut beliau praktis, tetapi agak sempit.",
          "Beliau punya janji untuk tinggal bersama teman."
        ],
        answer: 2,
        quickAnswer: "Apartemen sekarang dekat dari stasiun dan praktis, namun agak sempit (便利ですが、少し 狭いです).",
        explain: "Kalimat 「今 住んでいる アパート」 (apartemen yang sedang ditinggali sekarang) memodifikasi kata benda 「アパート」. Perhatikan kontrasnya dengan 「友だちが 住んでいる 広い マンション」 (kondominium luas yang ditinggali temannya).",
        optionExplains: [
          "Salah: justru apartemen sekarang dekat dari stasiun dan praktis.",
          "Salah: yang luas adalah kondominium temannya, bukan apartemen Pak Kobayashi sekarang.",
          "Benar: persis sesuai ucapan Pak Kobayashi 「駅から 近くて 便利ですが、少し 狭いです」.",
          "Salah: Pak Kobayashi hanya ingin tinggal di kondominium seperti yang ditinggali temannya, bukan berjanji tinggal serumah."
        ]
      }
    ]
  };

  window.MNN_CHOUKAI["23"] = {
    bab: 23,
    title: "～とき・～と・場所[ばしょ] を V",
    grammarFocus: "Menyatakan waktu dengan ～とき (V-る/V-た/A/N), kondisi otomatis/petunjuk arah dengan ～と, dan gerak melewati tempat (場所 を V)",
    questions: [
      {
        id: "ch23_1",
        mondaiType: "task",
        mondaiLabel: "Pemahaman Tugas",
        situation: "Seorang pria menanyakan arah menuju kantor pos terdekat kepada seorang wanita di jalan.",
        audioLines: [
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "すみません、この 近[ちか]くに 郵便局[ゆうびんきょく]が ありますか。",
            id: "Permisi, apakah di dekat sini ada kantor pos?"
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 1,
            jp: "ええ。この 道[みち]を まっすぐ 行[い]って、二[ふた]つ目[め]の 交差点[こうさてん]を 左[ひだり]へ 曲[ま]がって ください。",
            id: "Ya. Jalan lurus di jalan ini, lalu belok kiri di persimpangan kedua."
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "二[ふた]つ目[め]の 交差点[こうさてん]を 左[ひだり]ですね。",
            id: "Belok kiri di persimpangan kedua ya."
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 1,
            jp: "はい。それから、小[ちい]さい 橋[はし]を 渡[わた]ると、右[みぎ]に 大[おお]きい 病院[びょういん]が あります。郵便局[ゆうびんきょく]は その 病院[びょういん]の 隣[となり]です。",
            id: "Ya. Setelah itu, kalau menyeberangi jembatan kecil, di sebelah kanan ada rumah sakit besar. Kantor posnya di sebelah rumah sakit itu."
          }
        ],
        prompt: "男[おとこ]の 人[ひと]は どうやって 郵便局[ゆうびんきょく]へ 行[い]きますか。",
        promptId: "Bagaimana cara pria itu pergi ke kantor pos?",
        options: [
          "一[ひと]つ目[め]の 交差点[こうさてん]を 左[ひだり]へ 曲[ま]がって、橋[はし]を 渡[わた]ります。",
          "二[ふた]つ目[め]の 交差点[こうさてん]を 右[みぎ]へ 曲[ま]がって、橋[はし]を 渡[わた]ります。",
          "二[ふた]つ目[め]の 交差点[こうさてん]を 左[ひだり]へ 曲[ま]がって、橋[はし]を 渡[わた]ります。",
          "病院[びょういん]の 前[まえ]を 右[みぎ]へ 曲[ま]がって、まっすぐ 行[い]きます。"
        ],
        optionsId: [
          "Belok kiri di persimpangan pertama, lalu menyeberangi jembatan.",
          "Belok kanan di persimpangan kedua, lalu menyeberangi jembatan.",
          "Belok kiri di persimpangan kedua, lalu menyeberangi jembatan.",
          "Belok kanan di depan rumah sakit, lalu berjalan lurus."
        ],
        answer: 2,
        quickAnswer: "Jalan lurus, belok kiri di persimpangan kedua, lalu menyeberangi jembatan kecil.",
        explain: "Kata kerja gerak yang melewati atau melintasi suatu tempat memakai partikel 「を」: 道[みち]を まっすぐ 行[い]きます, 交差点[こうさてん]を 曲[ま]がります, dan 橋[はし]を 渡[わた]ります. Bentuk 「橋を 渡ると」 menunjukkan hasil yang pasti terlihat setelah menyeberang.",
        optionExplains: [
          "Salah: persimpangan yang dimaksud adalah persimpangan kedua (二つ目), bukan pertama.",
          "Salah: arah beloknya ke kiri (左へ), bukan ke kanan.",
          "Benar: persis sesuai urutan petunjuk jalan dari wanita tersebut.",
          "Salah: kantor pos berada di sebelah rumah sakit setelah jembatan, bukan belok kanan di depan rumah sakit."
        ]
      },
      {
        id: "ch23_2",
        mondaiType: "nuance",
        mondaiLabel: "Nuansa & Pemahaman",
        situation: "Pak Lee bertanya kepada Bu Watanabe kapan dan di mana ia membeli kamera barunya saat perjalanan ke Osaka.",
        audioLines: [
          {
            speaker: "イ",
            gender: "male",
            slot: 0,
            jp: "渡辺[わたなべ]さん、すてきな カメラですね。旅行[りょこう]の とき、大阪[おおさか]で 買[か]いましたか。",
            id: "Bu Watanabe, kamera yang bagus ya. Apakah Anda membelinya di Osaka saat berwisata?"
          },
          {
            speaker: "渡辺[わたなべ]",
            gender: "female",
            slot: 1,
            jp: "いいえ。これは 大阪[おおさか]へ 行[い]く とき、東京駅[とうきょうえき]の 店[みせ]で 買[か]いました。大阪[おおさか]へ 着[つ]いた とき、すぐに 写真[しゃしん]を 撮[と]りたかったですから。",
            id: "Bukan. Ini saya beli di toko di Stasiun Tokyo waktu berangkat menuju Osaka. Soalnya waktu sudah tiba di Osaka, saya ingin langsung memfoto."
          },
          {
            speaker: "イ",
            gender: "male",
            slot: 0,
            jp: "なるほど！大阪[おおさか]へ 着[つ]く 前[まえ]に 買[か]いましたね。",
            id: "Oh begitu! Anda membelinya sebelum tiba di Osaka ya."
          }
        ],
        prompt: "渡辺[わたなべ]さんは いつ カメラを 買[か]いましたか。",
        promptId: "Kapan Bu Watanabe membeli kamera?",
        options: [
          "大阪[おおさか]へ 行[い]く とき、東京駅[とうきょうえき]の 店[みせ]で 買[か]いました。",
          "大阪[おおさか]へ 行[い]った とき、大阪[おおさか]の 店[みせ]で 買[か]いました。",
          "大阪[おおさか]から 帰[かえ]る とき、空港[くうこう]で 買[か]いました。",
          "大阪[おおさか]へ 着[つ]いた とき、友[とも]だちの 店[みせ]で 買[か]いました。"
        ],
        optionsId: [
          "Waktu berangkat ke Osaka, membelinya di toko di Stasiun Tokyo.",
          "Setelah sampai di Osaka, membelinya di toko di Osaka.",
          "Waktu pulang dari Osaka, membelinya di bandara.",
          "Waktu sudah tiba di Osaka, membelinya di toko teman."
        ],
        answer: 0,
        quickAnswer: "Bu Watanabe membelinya di Stasiun Tokyo ketika hendak berangkat ke Osaka (大阪へ 行く とき).",
        explain: "Perhatikan perbedaan penting Bab 23: 「V-る とき」 (大阪へ 行く とき) berarti sebelum tiba atau dalam perjalanan menuju tujuan, sedangkan 「V-た とき」 (大阪へ 着いた とき) berarti setelah tiba di tujuan.",
        optionExplains: [
          "Benar: 「大阪へ 行く とき」 bermakna sebelum sampai di Osaka, yaitu di Stasiun Tokyo saat berangkat.",
          "Salah: Bu Watanabe menegaskan ia tidak membelinya di Osaka.",
          "Salah: ia membelinya saat berangkat, bukan saat pulang di bandara.",
          "Salah: saat sudah tiba di Osaka (着いた とき), ia langsung memakai kamera tersebut untuk memfoto."
        ]
      },
      {
        id: "ch23_3",
        mondaiType: "quick_response",
        mondaiLabel: "Respons Cepat",
        situation: "Di stasiun, seorang pria bingung karena karcis belum keluar dari mesin otomatis setelah ia memasukkan uang.",
        audioLines: [
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "すみません、お金[かね]を 入[い]れましたが、きっぷが 出[で]ません。どう しますか。",
            id: "Permisi, saya sudah memasukkan uang, tapi karcisnya tidak keluar. Bagaimana ya?"
          }
        ],
        prompt: "どう 答[こた]えますか。",
        promptId: "Bagaimana Anda menjawab?",
        options: [
          "その 赤[あか]い ボタンを 押[お]した とき、おつりが あります。",
          "その 赤[あか]い ボタンを 押[お]すと、きっぷが 出[で]ますよ。",
          "その 赤[あか]い ボタンを 押[お]す とき、きっぷを 入[い]れて ください。",
          "その 赤[あか]い ボタンを 押[お]さないと、駅[えき]を 歩[ある]きます。"
        ],
        optionsId: [
          "Saat sudah menekan tombol merah itu, ada uang kembalian.",
          "Kalau menekan tombol merah itu, karcisnya akan keluar kok.",
          "Waktu akan menekan tombol merah itu, silakan masukkan karcis.",
          "Kalau tidak menekan tombol merah itu, berjalan kaki di stasiun."
        ],
        answer: 1,
        quickAnswer: "Gunakan pola akibat otomatis 「V-る と」: 「その 赤い ボタンを 押すと、きっぷが 出ますよ」.",
        explain: "Pola 「V-る / V-ない + と」 digunakan untuk menjelaskan mekanisme mesin atau akibat yang pasti terjadi apabila suatu tindakan dilakukan.",
        optionExplains: [
          "Salah: 「押した とき」 hanya menunjukkan waktu lampau, tidak menjelaskan cara mengeluarkan karcis dengan mekanisme mesin.",
          "Benar: menjelaskan secara tepat bahwa menekan tombol merah otomatis mengeluarkan karcis.",
          "Salah: pengguna mesin memasukkan uang, bukan memasukkan karcis.",
          "Salah: konsekuensinya tidak masuk akal dan tidak membantu pengguna mesin."
        ]
      },
      {
        id: "ch23_4",
        mondaiType: "point",
        mondaiLabel: "Poin Informasi",
        situation: "Bu Hayashi dan Pak Kimura berbincang tentang hal yang biasa mereka lakukan pada kondisi waktu atau perasaan tertentu.",
        audioLines: [
          {
            speaker: "林[はやし]",
            gender: "female",
            slot: 0,
            jp: "木村[きむら]さんは 暇[ひま]な とき、何[なに]を しますか。",
            id: "Pak Kimura, ketika senggang, Anda melakukan apa?"
          },
          {
            speaker: "木村[きむら]",
            gender: "male",
            slot: 1,
            jp: "天気[てんき]が いい とき、よく 近[ちか]くの 公園[こうえん]を 散歩[さんぽ]します。林[はやし]さんは？",
            id: "Ketika cuacanya bagus, saya sering berjalan-jalan di taman dekat sini. Kalau Bu Hayashi?"
          },
          {
            speaker: "林[はやし]",
            gender: "female",
            slot: 0,
            jp: "わたしは 疲[つか]れた とき、うちで クラシックを 聞[き]きます。あと、眠[ねむ]い とき、熱[あつ]い コーヒーを 飲[の]みます。",
            id: "Saya, ketika lelah, mendengarkan musik klasik di rumah. Lalu, ketika mengantuk, saya minum kopi panas."
          }
        ],
        prompt: "林[はやし]さんは 眠[ねむ]い とき、何[なに]を しますか。",
        promptId: "Ketika mengantuk, apa yang dilakukan Bu Hayashi?",
        options: [
          "近[ちか]くの 公園[こうえん]を 散歩[さんぽ]します。",
          "うちで クラシックを 聞[き]きます。",
          "早[はや]く ベッドで 寝[ね]ます。",
          "熱[あつ]い コーヒーを 飲[の]みます。"
        ],
        optionsId: [
          "Berjalan-jalan di taman dekat sini.",
          "Mendengarkan musik klasik di rumah.",
          "Tidur cepat di tempat tidur.",
          "Minum kopi panas."
        ],
        answer: 3,
        quickAnswer: "Ketika mengantuk (眠い とき), Bu Hayashi minum kopi panas (熱い コーヒーを 飲みます).",
        explain: "Kata sifat-i langsung disambungkan dengan 「とき」 (眠い とき), sedangkan kata sifat-na memakai 「な」 (暇な とき). Perhatikan kondisi yang ditanyakan pada soal: 「眠い とき」, bukan 「疲れた とき」.",
        optionExplains: [
          "Salah: berjalan-jalan di taman adalah kebiasaan Pak Kimura saat cuaca bagus.",
          "Salah: mendengarkan musik klasik dilakukan Bu Hayashi ketika lelah (疲れた とき), bukan ketika mengantuk.",
          "Salah: tidur cepat tidak disebutkan dalam percakapan.",
          "Benar: Bu Hayashi berkata 「眠い とき、熱い コーヒーを 飲みます」."
        ]
      }
    ]
  };

  window.MNN_CHOUKAI["24"] = {
    bab: 24,
    title: "くれます・～て あげます・～て もらいます・～て くれます",
    grammarFocus: "Memberi kepada saya/keluarga (くれます), memberi jasa (～てあげます), menerima jasa (～てもらいます), dan menerima jasa dari sudut pemberi untuk saya/keluarga (～てくれます)",
    questions: [
      {
        id: "ch24_1",
        mondaiType: "point",
        mondaiLabel: "Poin Informasi",
        situation: "Pak Santos dan Karina membicarakan ulang tahun adik laki-laki Karina kemarin.",
        audioLines: [
          {
            speaker: "サントス",
            gender: "male",
            slot: 0,
            jp: "カリナさん、きのうは 弟[おとうと]さんの 誕生日[たんじょうび]でしたね。何[なに]か あげましたか。",
            id: "Karina, kemarin ulang tahun adik laki-laki Anda ya. Apakah Anda memberinya sesuatu?"
          },
          {
            speaker: "カリナ",
            gender: "female",
            slot: 1,
            jp: "ええ。わたしは 弟[おとうと]に 日本語[にほんご]の 辞書[じしょ]を あげました。それから、母[はは]が おいしい ケーキを 作[つく]って くれました。",
            id: "Ya. Saya memberi adik kamus bahasa Jepang. Lalu, ibu membuatkan kue yang enak untuk kami."
          },
          {
            speaker: "サントス",
            gender: "male",
            slot: 0,
            jp: "いいですね。お父[とう]さんは 何[なに]を しましたか。",
            id: "Bagus ya. Ayah Anda melakukan apa?"
          },
          {
            speaker: "カリナ",
            gender: "female",
            slot: 1,
            jp: "父[ちち]は 弟[おとうと]に 新[あたら]しい 自転車[じてんしゃ]を 買[か]って くれました。",
            id: "Ayah membelikan sepeda baru untuk adik."
          }
        ],
        prompt: "カリナさんの お母[かあ]さんは 何[なに]を しましたか。",
        promptId: "Apa yang dilakukan ibu Karina?",
        options: [
          "弟[おとうと]さんに 辞書[じしょ]を あげました。",
          "おいしい ケーキを 作[つく]って くれました。",
          "新[あたら]しい 自転車[じてんしゃ]を 買[か]って くれました。",
          "弟[おとうと]さんに ケーキを もらいました。"
        ],
        optionsId: [
          "Memberi kamus kepada adik.",
          "Membuatkan kue yang enak.",
          "Membelikan sepeda baru.",
          "Menerima kue dari adik."
        ],
        answer: 1,
        quickAnswer: "Ibu Karina membuatkan kue yang enak (おいしい ケーキを 作って くれました).",
        explain: "Karena adik, ibu, dan ayah termasuk keluarga pembicara (u-chi / pihak dalam), tindakan ibu dan ayah yang memberi kebaikan kepada adik atau keluarga memakai 「～て くれました」.",
        optionExplains: [
          "Salah: yang memberi kamus kepada adik adalah Karina sendiri, bukan ibunya.",
          "Benar: Karina mengatakan 「母が おいしい ケーキを 作って くれました」.",
          "Salah: yang membelikan sepeda baru untuk adik adalah ayah Karina.",
          "Salah: ibu yang membuatkan kue, bukan menerima kue dari adik."
        ]
      },
      {
        id: "ch24_2",
        mondaiType: "task",
        mondaiLabel: "Pemahaman Tugas",
        situation: "Pak Miller kesulitan membaca kanji pada dokumen kantor, lalu Bu Yamada menawarkan bantuan.",
        audioLines: [
          {
            speaker: "ミラー",
            gender: "male",
            slot: 0,
            jp: "山田[やまだ]さん、この 書類[しょるい]の 漢字[かんじ]が 難[むずか]しくて、よく わかりません。",
            id: "Bu Yamada, kanji di dokumen ini sulit, saya kurang mengerti."
          },
          {
            speaker: "山田[やまだ]",
            gender: "female",
            slot: 1,
            jp: "そうですか。じゃ、わたしが 漢字[かんじ]の 意味[いみ]を 教[おし]えて あげましょう。",
            id: "Begitu ya. Kalau begitu, biar saya ajari arti kanjinya."
          },
          {
            speaker: "ミラー",
            gender: "male",
            slot: 0,
            jp: "すみません、お願[ねが]いします。あ、佐藤[さとう]さんも さっき まちがいを 直[なお]して くれました。",
            id: "Maaf, mohon bantuannya. Oh, Bu Sato juga tadi sudah memperbaiki kesalahan saya."
          },
          {
            speaker: "山田[やまだ]",
            gender: "female",
            slot: 1,
            jp: "よかったですね。じゃ、今[いま]から いっしょに 書[か]きましょう。",
            id: "Syukurlah. Kalau begitu, ayo menulis bersama sekarang."
          }
        ],
        prompt: "山田[やまだ]さんは これから ミラーさんに 何[なに]を して あげますか。",
        promptId: "Setelah ini, apa yang akan dilakukan Bu Yamada untuk Pak Miller?",
        options: [
          "書類[しょるい]の まちがいを 直[なお]して あげます。",
          "佐藤[さとう]さんを 紹介[しょうかい]して あげます。",
          "漢字[かんじ]の 意味[いみ]を 教[おし]えて あげます。",
          "駅[えき]まで 車[くるま]で 送[おく]って あげます。"
        ],
        optionsId: [
          "Memperbaiki kesalahan dokumen untuknya.",
          "Memperkenalkan Bu Sato kepadanya.",
          "Mengajari arti kanji untuknya.",
          "Mengantarkannya ke stasiun dengan mobil."
        ],
        answer: 2,
        quickAnswer: "Bu Yamada akan mengajari Pak Miller arti kanji (漢字の 意味を 教えて あげます).",
        explain: "Pola 「～て あげましょう」 digunakan saat menawarkan jasa kepada orang lain (biasanya teman, rekan dekat, atau bawahan). Jangan tertukar antara jasa yang sudah dilakukan Bu Sato (直して くれました) dan jasa yang akan dilakukan Bu Yamada (教えて あげます).",
        optionExplains: [
          "Salah: yang memperbaiki kesalahan dokumen tadi adalah Bu Sato, bukan Bu Yamada.",
          "Salah: Pak Miller sudah mengenal Bu Sato dan tidak ada perkenalan.",
          "Benar: Bu Yamada menawarkan 「わたしが 漢字の 意味を 教えて あげましょう」.",
          "Salah: tidak ada pembicaraan mengenai mengantar ke stasiun."
        ]
      },
      {
        id: "ch24_3",
        mondaiType: "quick_response",
        mondaiLabel: "Respons Cepat",
        situation: "Rekan kerja wanita memuji kemampuan bahasa Jepang Anda dan menanyakan siapa yang mengajari.",
        audioLines: [
          {
            speaker: "同僚[どうりょう]",
            gender: "female",
            slot: 0,
            jp: "わあ、きれいな 日本語[にほんご]ですね。だれに 教[おし]えて もらいましたか。",
            id: "Wah, bahasa Jepangnya bagus sekali ya. Anda diajari oleh siapa?"
          }
        ],
        prompt: "どう 答[こた]えますか。",
        promptId: "Bagaimana Anda menjawab?",
        options: [
          "大学[だいがく]の 先生[せんせい]に 教[おし]えて もらいました。",
          "大学[だいがく]の 先生[せんせい]に 教[おし]えて あげました。",
          "大学[だいがく]の 先生[せんせい]を 教[おし]えて くれました。",
          "大学[だいがく]の 先生[せんせい]から 辞書[じしょ]を くれました。"
        ],
        optionsId: [
          "Saya diajari oleh dosen universitas.",
          "Saya mengajari dosen universitas.",
          "Dosen universitas diajari untuk saya (kalimat keliru).",
          "Saya memberi/menerima kamus dari dosen (kalimat keliru)."
        ],
        answer: 0,
        quickAnswer: "Jawab pertanyaan 「だれに ～て もらいましたか」 dengan 「人に ～て もらいました」.",
        explain: "Dalam pola 「A は B に V-て もらいます」, A adalah penerima jasa dan B (ditandai 「に」) adalah pemberi jasa. Jika memakai 「くれます」, pemberi jasa harus ditandai 「が」, bukan 「を」 atau 「から」.",
        optionExplains: [
          "Benar: menjawab tepat sesuai pola penerima jasa dengan partikel 「に」.",
          "Salah: 「～て あげました」 berarti Anda yang mengajari dosen, kebalikan dari makna yang dimaksud.",
          "Salah: partikel 「を」 sebelum 「教えて くれました」 salah secara tata bahasa.",
          "Salah: 「くれます」 tidak dipakai dengan pemberi bertanda 「から」 untuk subjek 「わたし」, dan tidak menjawab pertanyaan."
        ]
      },
      {
        id: "ch24_4",
        mondaiType: "nuance",
        mondaiLabel: "Nuansa & Pemahaman",
        situation: "Bu Kobayashi dan Pak Tanaka membicarakan pembagian tugas untuk menyambut tamu dari Indonesia minggu depan.",
        audioLines: [
          {
            speaker: "小林[こばやし]",
            gender: "female",
            slot: 0,
            jp: "田中[たなか]さん、来週[らいしゅう] インドネシアから お客[きゃく]さんが 来[き]ますね。だれが 空港[くうこう]へ 迎[むか]えに 行[い]きますか。",
            id: "Pak Tanaka, minggu depan ada tamu datang dari Indonesia ya. Siapa yang pergi menjemput ke bandara?"
          },
          {
            speaker: "田中[たなか]",
            gender: "male",
            slot: 1,
            jp: "わたしは 仕事[しごと]が ありますから、新[あたら]しい 社員[しゃいん]の 鈴木[すずき]さんに 行[い]って もらいます。",
            id: "Saya ada pekerjaan, jadi saya minta karyawan baru, Pak Suzuki, yang pergi."
          },
          {
            speaker: "小林[こばやし]",
            gender: "female",
            slot: 0,
            jp: "そうですか。じゃ、午後[ごご] わたしが 工場[こうじょう]を 案内[あんない]して あげますよ。",
            id: "Begitu ya. Kalau begitu, siang nanti saya yang akan memandu mereka berkeliling pabrik."
          },
          {
            speaker: "田中[たなか]",
            gender: "male",
            slot: 1,
            jp: "ほんとうですか。ありがとう ございます。",
            id: "Benarkah? Terima kasih banyak."
          }
        ],
        prompt: "この 会話[かいわ]に ついて 正[ただ]しい 説明[せつめい]は どれですか。",
        promptId: "Penjelasan manakah yang benar tentang percakapan ini?",
        options: [
          "田中[たなか]さんは 空港[くうこう]へ 行[い]って あげます。",
          "鈴木[すずき]さんは 小林[こばやし]さんに 工場[こうじょう]を 案内[あんない]して もらいます。",
          "小林[こばやし]さんは お客[きゃく]さんを 空港[くうこう]へ 迎[むか]えに 行[い]きます。",
          "田中[たなか]さんは 鈴木[すずき]さんに 空港[くうこう]へ 行[い]って もらって、小林[こばやし]さんが 工場[こうじょう]を 案内[あんない]して あげます。"
        ],
        optionsId: [
          "Pak Tanaka pergi ke bandara untuk menjemput mereka.",
          "Pak Suzuki dipandu berkeliling pabrik oleh Bu Kobayashi.",
          "Bu Kobayashi pergi ke bandara untuk menjemput tamu.",
          "Pak Tanaka meminta Pak Suzuki pergi ke bandara, lalu Bu Kobayashi yang memandu berkeliling pabrik."
        ],
        answer: 3,
        quickAnswer: "Pak Suzuki diminta pergi ke bandara (行って もらいます), sedangkan Bu Kobayashi memandu pabrik (案内して あげます).",
        explain: "Perhatikan arah pelaku dan penerima jasa: Pak Tanaka menerima bantuan dari Pak Suzuki untuk pergi ke bandara (鈴木さんに 行って もらいます), sementara Bu Kobayashi menawarkan jasa memandu tamu di pabrik (案内して あげます).",
        optionExplains: [
          "Salah: Pak Tanaka sibuk bekerja sehingga tidak bisa pergi ke bandara.",
          "Salah: yang dipandu berkeliling pabrik oleh Bu Kobayashi adalah tamu dari Indonesia, bukan Pak Suzuki.",
          "Salah: yang menjemput di bandara adalah Pak Suzuki, bukan Bu Kobayashi.",
          "Benar: merangkum tepat peran Pak Tanaka, Pak Suzuki, dan Bu Kobayashi sesuai pola Bab 24."
        ]
      }
    ]
  };

  window.MNN_CHOUKAI["25"] = {
    bab: 25,
    title: "～たら・～ても",
    grammarFocus: "Menyatakan syarat/pengandaian dan kejadian setelah selesai (～たら) serta konsesi/pertentangan 'walaupun/meskipun' (～ても)",
    questions: [
      {
        id: "ch25_1",
        mondaiType: "task",
        mondaiLabel: "Pemahaman Tugas",
        situation: "Pak Watanabe dan Bu Sato membicarakan rencana hari Minggu besok tergantung pada cuaca.",
        audioLines: [
          {
            speaker: "渡辺[わたなべ]",
            gender: "male",
            slot: 0,
            jp: "佐藤[さとう]さん、あしたは 日曜日[にちようび]ですね。テニスを しますか。",
            id: "Bu Sato, besok hari Minggu ya. Apakah kita main tenis?"
          },
          {
            speaker: "佐藤[さとう]",
            gender: "female",
            slot: 1,
            jp: "ええ。でも、あしたは 雨[あめ]が 降[ふ]ると 思[おも]いますよ。もし 雨[あめ]が 降[ふ]ったら、テニスは やめます。",
            id: "Ya. Tetapi menurut saya besok akan turun hujan lho. Kalau hujan turun, kita batalkan saja tenisnya."
          },
          {
            speaker: "渡辺[わたなべ]",
            gender: "male",
            slot: 0,
            jp: "そうですね。雨[あめ]が 降[ふ]ったら、デパートへ 買[か]い物[もの]に 行[い]きませんか。",
            id: "Benar ya. Kalau hujan turun, bagaimana kalau kita pergi berbelanja ke department store?"
          },
          {
            speaker: "佐藤[さとう]",
            gender: "female",
            slot: 1,
            jp: "いいですね。わたしも 雨[あめ]が 降[ふ]っても、外[そと]へ 出[で]たいです。じゃ、あした 十時[じゅうじ]に 駅[えき]で 会[あ]いましょう。",
            id: "Bagus juga. Saya pun walaupun hujan turun, ingin keluar. Kalau begitu, besok jam 10 bertemu di stasiun ya."
          }
        ],
        prompt: "あした 雨[あめ]が 降[ふ]ったら、二人[ふたり]は 何[なに]を しますか。",
        promptId: "Kalau besok hujan turun, apa yang akan mereka berdua lakukan?",
        options: [
          "デパートへ 買[か]い物[もの]に 行[い]きます。",
          "テニスを します。",
          "うちで 映画[えいが]を 見[み]ます。",
          "駅[えき]の 喫茶店[きっさてん]で テニスの 話[はなし]を します。"
        ],
        optionsId: [
          "Pergi berbelanja ke department store.",
          "Bermain tenis.",
          "Menonton film di rumah.",
          "Membicarakan tenis di kedai kopi stasiun."
        ],
        answer: 0,
        quickAnswer: "Kalau hujan turun (雨が 降ったら), mereka membatalkan tenis dan pergi berbelanja ke department store.",
        explain: "Pola 「V-た + ら」 (降ったら) menyatakan syarat pengandaian 'kalau...'. Sebaliknya, 「V-ても」 (降っても) menyatakan 'walaupun hujan turun' tetap ingin keluar rumah.",
        optionExplains: [
          "Benar: Pak Watanabe mengajak berbelanja ke department store jika hujan, dan Bu Sato menyetujuinya.",
          "Salah: Bu Sato menyatakan 「雨が 降ったら、テニスは やめます」 (kalau hujan, tenis dibatalkan).",
          "Salah: Bu Sato ingin keluar meskipun hujan (雨が 降っても、外へ 出たいです).",
          "Salah: stasiun hanya tempat janji bertemu jam 10, bukan tujuan kegiatan."
        ]
      },
      {
        id: "ch25_2",
        mondaiType: "point",
        mondaiLabel: "Poin Informasi",
        situation: "Di kantor menjelang pulang, Pak Takahashi bertanya tentang rencana Bu Hayashi setelah pekerjaan selesai.",
        audioLines: [
          {
            speaker: "高橋[たかはし]",
            gender: "male",
            slot: 0,
            jp: "林[はやし]さん、きょうは 仕事[しごと]が 終[お]わったら、すぐ うちへ 帰[かえ]りますか。",
            id: "Bu Hayashi, hari ini kalau pekerjaan sudah selesai, apakah langsung pulang ke rumah?"
          },
          {
            speaker: "林[はやし]",
            gender: "female",
            slot: 1,
            jp: "いいえ。仕事[しごと]が 終[お]わったら、銀行[ぎんこう]へ 行[い]って、それから スーパーで 晩[ばん]ごはんを 買[か]います。",
            id: "Tidak. Setelah pekerjaan selesai, saya pergi ke bank, lalu membeli makan malam di supermarket."
          },
          {
            speaker: "高橋[たかはし]",
            gender: "male",
            slot: 0,
            jp: "そうですか。うちへ 帰[かえ]ったら、何[なに]を しますか。",
            id: "Begitu ya. Setelah sampai di rumah, Anda melakukan apa?"
          },
          {
            speaker: "林[はやし]",
            gender: "female",
            slot: 1,
            jp: "シャワーを 浴[あ]びて、晩[ばん]ごはんを 食[た]べます。きょうは 疲[つか]れましたから、早[はや]く 寝[ね]ます。",
            id: "Mandi shower, lalu makan malam. Hari ini saya lelah, jadi tidur cepat."
          }
        ],
        prompt: "林[はやし]さんは 仕事[しごと]が 終[お]わったら、まず 何[なに]を しますか。",
        promptId: "Setelah pekerjaan selesai, apa yang pertama-tama dilakukan Bu Hayashi?",
        options: [
          "すぐ うちへ 帰[かえ]って、寝[ね]ます。",
          "シャワーを 浴[あ]びて、晩[ばん]ごはんを 食[た]べます。",
          "銀行[ぎんこう]へ 行[い]きます。",
          "高橋[たかはし]さんと 晩[ばん]ごはんを 食[た]べます。"
        ],
        optionsId: [
          "Langsung pulang ke rumah dan tidur.",
          "Mandi shower lalu makan malam.",
          "Pergi ke bank.",
          "Makan malam bersama Pak Takahashi."
        ],
        answer: 2,
        quickAnswer: "Setelah pekerjaan selesai, hal pertama yang dilakukan Bu Hayashi adalah pergi ke bank (銀行へ 行きます).",
        explain: "Selain untuk pengandaian, 「～たら」 juga digunakan untuk menyatakan tindakan yang akan dilakukan setelah suatu kejadian selesai (仕事が 終わったら、～; うちへ 帰ったら、～). Urutannya: selesai kerja → bank → supermarket → pulang → mandi → makan malam → tidur.",
        optionExplains: [
          "Salah: Bu Hayashi menjawab 「いいえ」, tidak langsung pulang.",
          "Salah: mandi dan makan malam dilakukan setelah pulang ke rumah (うちへ 帰ったら).",
          "Benar: Bu Hayashi berkata 「仕事が 終わったら、銀行へ 行って...」.",
          "Salah: tidak ada rencana makan bersama Pak Takahashi."
        ]
      },
      {
        id: "ch25_3",
        mondaiType: "quick_response",
        mondaiLabel: "Respons Cepat",
        situation: "Seorang teman menanyakan apakah Anda mau membeli komputer yang agak mahal tetapi sangat praktis.",
        audioLines: [
          {
            speaker: "友[とも]だち",
            gender: "male",
            slot: 0,
            jp: "この コンピューターは 少[すこ]し 高[たか]いですが、とても 便利[べんり]ですよ。買[か]いますか。",
            id: "Komputer ini agak mahal, tetapi sangat praktis lho. Apakah kamu mau membelinya?"
          }
        ],
        prompt: "どう 答[こた]えますか。",
        promptId: "Bagaimana Anda menjawab?",
        options: [
          "ええ、高[たか]かったら、買[か]いません。",
          "ええ、高[たか]くても、便利[べんり]だったら 買[か]います。",
          "いいえ、高[たか]いでも、買[か]いたいです。",
          "はい、安[やす]かったら、いくら 使[つか]っても 悪[わる]いです。"
        ],
        optionsId: [
          "Ya, kalau mahal, saya tidak beli.",
          "Ya, walaupun mahal, kalau praktis saya beli.",
          "Tidak, walaupun mahal, saya ingin membelinya.",
          "Ya, kalau murah, seberapa pun dipakai tetap jelek."
        ],
        answer: 1,
        quickAnswer: "Gunakan kombinasi 「高[たか]くても」 (kata sifat-i + ても) dan 「便利[べんり]だったら」 (kata sifat-na + だったら).",
        explain: "Aturan sambungan ～ても: kata sifat-i berubah menjadi ～くても (高い → 高くても), sedangkan kata sifat-na dan kata benda memakai ～でも (便利でも・日曜日でも). Untuk ～たら, kata sifat-na dan kata benda memakai ～だったら.",
        optionExplains: [
          "Salah: menjawab 「ええ」 (ya, beli) tetapi kalimat berikutnya justru menyatakan tidak membeli.",
          "Benar: bentuk sambungan 「高くても」 dan 「便利だったら」 tepat serta maknanya sangat wajar.",
          "Salah: bentuk 「高いでも」 salah secara tata bahasa (seharusnya 「高くても」), dan kontradiktif dengan 「いいえ」.",
          "Salah: makna tidak logis dan tidak menjawab pertanyaan teman."
        ]
      },
      {
        id: "ch25_4",
        mondaiType: "nuance",
        mondaiLabel: "Nuansa & Pemahaman",
        situation: "Bu Yamada dan Pak Miller berbicara tentang seandainya memiliki libur panjang serta kesibukan di perusahaan.",
        audioLines: [
          {
            speaker: "山田[やまだ]",
            gender: "female",
            slot: 0,
            jp: "ミラーさん、もし 一ヶ月[いっかげつ] 休[やす]みが あったら、何[なに]を したいですか。",
            id: "Pak Miller, seandainya ada libur satu bulan, apa yang ingin Anda lakukan?"
          },
          {
            speaker: "ミラー",
            gender: "male",
            slot: 1,
            jp: "そうですね。時間[じかん]が あったら、日本[にほん]の いろいろな 所[ところ]へ 旅行[りょこう]したいです。でも、会社[かいしゃ]が 忙[いそが]しいですから、難[むずか]しいです。",
            id: "Hmm, ya. Kalau ada waktu, saya ingin berwisata ke berbagai tempat di Jepang. Tetapi perusahaan sedang sibuk, jadi sulit."
          },
          {
            speaker: "山田[やまだ]",
            gender: "female",
            slot: 0,
            jp: "そうですか。わたしも 毎日[まいにち] いくら がんばっても、なかなか 休[やす]む ことが できません。",
            id: "Begitu ya. Saya juga setiap hari seberapa pun berusaha keras, tetap susah untuk bisa libur."
          }
        ],
        prompt: "ミラーさんと 山田[やまだ]さんに ついて 正[ただ]しい 文[ぶん]は どれですか。",
        promptId: "Kalimat manakah yang benar tentang Pak Miller dan Bu Yamada?",
        options: [
          "ミラーさんは 来月[らいげつ] 一ヶ月[いっかげつ] 休[やす]んで、旅行[りょこう]します。",
          "山田[やまだ]さんは 毎日[まいにち] がんばったら、すぐ 休[やす]む ことが できます。",
          "ミラーさんは 休[やす]みが あっても、旅行[りょこう]したく ありません。",
          "ミラーさんは もし 休[やす]みが あったら、旅行[りょこう]したいですが、今[いま]は 忙[いそが]しいです。"
        ],
        optionsId: [
          "Pak Miller bulan depan akan libur satu bulan dan berwisata.",
          "Kalau berusaha keras setiap hari, Bu Yamada bisa langsung libur.",
          "Walaupun ada libur, Pak Miller tidak ingin berwisata.",
          "Seandainya ada libur, Pak Miller ingin berwisata, tetapi sekarang sedang sibuk."
        ],
        answer: 3,
        quickAnswer: "Pak Miller ingin berwisata kalau ada libur (もし 休みが あったら、旅行したい), namun saat ini sibuk.",
        explain: "Pola 「もし ～たら」 menandai pengandaian yang belum tentu terjadi, sementara 「いくら ～ても」 (seberapa pun berusaha, tetap...) menekankan kondisi yang sulit berubah.",
        optionExplains: [
          "Salah: libur satu bulan hanya pengandaian (もし ～たら), bukan rencana pasti bulan depan.",
          "Salah: Bu Yamada justru mengeluh bahwa seberapa pun berusaha (いくら がんばっても), tetap sulit libur.",
          "Salah: Pak Miller justru ingin berwisata jika ada waktu luang.",
          "Benar: merangkum dengan tepat pengandaian Pak Miller sekaligus kenyataan bahwa perusahaannya sedang sibuk."
        ]
      }
    ]
  };
})();
