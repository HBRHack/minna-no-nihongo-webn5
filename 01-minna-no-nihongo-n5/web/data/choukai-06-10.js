(function () {
  window.MNN_CHOUKAI = window.MNN_CHOUKAI || {};

  window.MNN_CHOUKAI["6"] = {
    bab: 6,
    title: "Objek (を), Tempat Aksi (で), & Ajakan (～ませんか・～ましょう)",
    grammarFocus: "N を V, N で (tempat aksi), なにを / なんですか, ～ませんか / ～ましょう",
    questions: [
      {
        id: "ch6_1",
        mondaiType: "task",
        mondaiLabel: "Soal Tugas (Task)",
        situation: "Sato dan Miller berbicara tentang rencana hari Minggu besok.",
        audioLines: [
          {
            speaker: "佐藤[さとう]",
            gender: "female",
            slot: 0,
            jp: "ミラーさん、あしたは 日曜日[にちようび]ですね。何[なに]を しますか。",
            id: "Miller-san, besok hari Minggu ya. Mau melakukan apa?"
          },
          {
            speaker: "ミラー",
            gender: "male",
            slot: 1,
            jp: "友達[ともだち]と 駅[えき]で 会[あ]います。それから、レストランで 昼[ひる]ごはんを 食[た]べます。",
            id: "Saya bertemu teman di stasiun. Setelah itu, makan siang di restoran."
          },
          {
            speaker: "佐藤[さとう]",
            gender: "female",
            slot: 0,
            jp: "午後[ごご]は 何[なに]を しますか。",
            id: "Siangnya mau melakukan apa?"
          },
          {
            speaker: "ミラー",
            gender: "male",
            slot: 1,
            jp: "図書館[としょかん]へ 行[い]きます。本[ほん]を 読[よ]みます。",
            id: "Saya pergi ke perpustakaan. Membaca buku."
          }
        ],
        prompt: "ミラーさんは あした 友達[ともだち]と どこで ごはんを 食[た]べますか。",
        promptId: "Besok Miller-san makan bersama teman di mana?",
        options: [
          "駅[えき]で 食[た]べます。",
          "レストランで 食[た]べます。",
          "図書館[としょかん]で 食[た]べます。",
          "うちで 食[た]べます。"
        ],
        optionsId: [
          "Makan di stasiun.",
          "Makan di restoran.",
          "Makan di perpustakaan.",
          "Makan di rumah."
        ],
        answer: 1,
        quickAnswer: "B: レストランで 食[た]べます (makan siang di restoran).",
        explain: "Gunakan partikel で untuk menandai tempat terjadinya aksi aktif. Perhatikan urutan aktivitas Miller: bertemu teman di stasiun (駅で 会います), makan siang di restoran (レストランで 食べます), lalu pergi ke perpustakaan untuk membaca buku.",
        optionExplains: [
          "Salah: di stasiun Miller hanya bertemu teman (駅で 会います), bukan makan.",
          "Benar: Miller secara jelas mengatakan 「レストランで 昼ごはんを 食べます」.",
          "Salah: di perpustakaan Miller membaca buku (本を 読みます), bukan makan.",
          "Salah: rumah (うち) tidak disebut dalam percakapan."
        ]
      },
      {
        id: "ch6_2",
        mondaiType: "point",
        mondaiLabel: "Soal Poin Kunci (Point)",
        situation: "Yamada bertanya kepada Tanaka tentang kebiasaan makan dan minum setiap pagi.",
        audioLines: [
          {
            speaker: "山田[やまだ]",
            gender: "female",
            slot: 0,
            jp: "田中[たなか]さん、毎朝[まいあさ] 何[なに]を 食[た]べますか。",
            id: "Tanaka-san, setiap pagi makan apa?"
          },
          {
            speaker: "田中[たなか]",
            gender: "male",
            slot: 1,
            jp: "パンと 卵[たまご]を 食[た]べます。それから、牛乳[ぎゅうにゅう]を 飲[の]みます。",
            id: "Saya makan roti dan telur. Setelah itu, minum susu."
          },
          {
            speaker: "山田[やまだ]",
            gender: "female",
            slot: 0,
            jp: "コーヒーは 飲[の]みませんか。",
            id: "Apakah tidak minum kopi?"
          },
          {
            speaker: "田中[たなか]",
            gender: "male",
            slot: 1,
            jp: "いいえ、朝[あさ]は 飲[の]みません。会社[かいしゃ]で 飲[の]みます。",
            id: "Tidak, pagi tidak minum. Saya minum di kantor."
          }
        ],
        prompt: "田中[たなか]さんは 朝[あさ] 何[なに]を 飲[の]みますか。",
        promptId: "Tanaka-san minum apa pada pagi hari?",
        options: [
          "コーヒーを 飲[の]みます。",
          "ジュースを 飲[の]みます。",
          "牛乳[ぎゅうにゅう]を 飲[の]みます。",
          "お茶[ちゃ]を 飲[の]みます。"
        ],
        optionsId: [
          "Minum kopi.",
          "Minum jus.",
          "Minum susu.",
          "Minum teh."
        ],
        answer: 2,
        quickAnswer: "C: 牛乳[ぎゅうにゅう]を 飲[の]みます (minum susu).",
        explain: "Poin kuncinya ada pada jebakan kata 「コーヒー」. Tanaka memang minum kopi, tetapi dilakukan di kantor (会社で 飲みます), bukan pada pagi hari. Pada pagi hari ia minum susu (牛乳を 飲みます).",
        optionExplains: [
          "Salah: Tanaka menyangkal minum kopi pada pagi hari (朝は 飲みません); ia meminumnya di kantor.",
          "Salah: jus tidak disebutkan dalam dialog.",
          "Benar: setelah makan roti dan telur, Tanaka mengatakan 「牛乳を 飲みます」.",
          "Salah: teh (お茶) tidak disebutkan dalam dialog."
        ]
      },
      {
        id: "ch6_3",
        mondaiType: "quick_response",
        mondaiLabel: "Soal Respons Cepat (Quick Response)",
        situation: "Seorang rekan kerja wanita mengajak Anda makan siang bersama.",
        audioLines: [
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "いっしょに お昼[ひる]ごはんを 食[た]べませんか。",
            id: "Maukah makan siang bersama?"
          }
        ],
        prompt: "女[おんな]の 人[ひと]の 言葉[ことば]に どう 答[こた]えますか。",
        promptId: "Bagaimana cara menjawab ucapan wanita tersebut?",
        options: [
          "ええ、いいですね。食[た]べましょう。",
          "いいえ、食[た]べましょう。",
          "はい、昨日[きのう] 食[た]べました。",
          "ええ、何[なに]を 飲[の]みますか。"
        ],
        optionsId: [
          "Ya, bagus sekali. Ayo makan.",
          "Tidak, ayo makan.",
          "Ya, kemarin sudah makan.",
          "Ya, mau minum apa?"
        ],
        answer: 0,
        quickAnswer: "A: ええ、いいですね。食[た]べましょう (menyetujui ajakan ～ませんか dengan ～ましょう).",
        explain: "Pola ajakan 「V-ませんか」 dijawab untuk menyetujui dengan ungkapan 「ええ、いいですね」 lalu diikuti 「V-ましょう」 (Ayo ~).",
        optionExplains: [
          "Benar: 「ええ、いいですね。食べましょう」 adalah respons alami dan tepat untuk menyetujui ajakan.",
          "Salah: 「いいえ」 (menolak) bertentangan dengan 「食べましょう」 (ayo makan).",
          "Salah: ajakan untuk nanti tidak dijawab dengan bentuk lampau 「昨日 食べました」.",
          "Salah: ajakannya makan siang (食べませんか), bukan menanyakan minuman."
        ]
      },
      {
        id: "ch6_4",
        mondaiType: "nuance",
        mondaiLabel: "Soal Pemahaman Nuansa (Nuance)",
        situation: "Gupta mengajak Kimura menonton film pada akhir pekan.",
        audioLines: [
          {
            speaker: "グプタ",
            gender: "male",
            slot: 0,
            jp: "木村[きむら]さん、土曜日[どようび] いっしょに 映画[えいが]を 見[み]ませんか。",
            id: "Kimura-san, hari Sabtu maukah menonton film bersama?"
          },
          {
            speaker: "木村[きむら]",
            gender: "female",
            slot: 1,
            jp: "土曜日[どようび]ですか。すみません、土曜日[どようび]は ちょっと……。",
            id: "Hari Sabtu ya? Maaf, hari Sabtu agak (tidak bisa)..."
          },
          {
            speaker: "グプタ",
            gender: "male",
            slot: 0,
            jp: "そうですか。じゃ、日曜日[にちようび] いっしょに 見[み]ませんか。",
            id: "Begitu ya. Kalau begitu, hari Minggu maukah menonton bersama?"
          },
          {
            speaker: "木村[きむら]",
            gender: "female",
            slot: 1,
            jp: "日曜日[にちようび]ですか。ええ、いいですね。見[み]ましょう。",
            id: "Hari Minggu ya. Ya, bagus sekali. Ayo kita tonton."
          }
        ],
        prompt: "二人[ふたり]は いつ 映画[えいが]を 見[み]ますか。",
        promptId: "Kapan mereka berdua akan menonton film?",
        options: [
          "今日[きょう] 見[み]ます。",
          "金曜日[きんようび]に 見[み]ます。",
          "土曜日[どようび]に 見[み]ます。",
          "日曜日[にちようび]に 見[み]ます。"
        ],
        optionsId: [
          "Menonton hari ini.",
          "Menonton pada hari Jumat.",
          "Menonton pada hari Sabtu.",
          "Menonton pada hari Minggu."
        ],
        answer: 3,
        quickAnswer: "D: 日曜日[にちようび]に 見[み]ます (hari Sabtu ditolak halus dengan 「ちょっと…」, lalu disepakati hari Minggu).",
        explain: "Dalam bahasa Jepang, 「すみません、[hari]は ちょっと……」 adalah cara menolak ajakan secara halus tanpa mengucapkan kata tidak secara langsung. Karena Sabtu ditolak, mereka sepakat menonton pada hari Minggu.",
        optionExplains: [
          "Salah: hari ini (今日) tidak dibahas sebagai jadwal menonton.",
          "Salah: hari Jumat tidak disebutkan dalam percakapan.",
          "Salah: hari Sabtu ditolak secara halus oleh Kimura dengan 「土曜日は ちょっと……」.",
          "Benar: saat Gupta mengajak untuk hari Minggu, Kimura menyetujuinya dengan 「ええ、いいですね。見ましょう」."
        ]
      }
    ]
  };

  window.MNN_CHOUKAI["7"] = {
    bab: 7,
    title: "Alat & Bahasa (で), Memberi-Menerima (あげます・もらいます), & もう／まだ",
    grammarFocus: "Alat & bahasa で, あげます / もらいます / かします / かります (に), もう Vました / まだです",
    questions: [
      {
        id: "ch7_1",
        mondaiType: "task",
        mondaiLabel: "Soal Tugas (Task)",
        situation: "Karina bertanya kepada Watt tentang barang-barang yang ia terima sebagai hadiah.",
        audioLines: [
          {
            speaker: "カリナ",
            gender: "female",
            slot: 0,
            jp: "ワットさん、その ネクタイ、だれに もらいましたか。",
            id: "Watt-san, dasi itu Anda terima dari siapa?"
          },
          {
            speaker: "ワット",
            gender: "male",
            slot: 1,
            jp: "会社[かいしゃ]の 佐藤[さとう]さんに もらいました。",
            id: "Saya menerimanya dari Sato-san di kantor."
          },
          {
            speaker: "カリナ",
            gender: "female",
            slot: 0,
            jp: "へえ、佐藤[さとう]さんですか。",
            id: "Wah, dari Sato-san ya."
          },
          {
            speaker: "ワット",
            gender: "male",
            slot: 1,
            jp: "はい。そして、この 時計[とけい]は 姉[あね]に もらいました。誕生日[たんじょうび]の プレゼントです。",
            id: "Ya. Lalu, jam tangan ini saya terima dari kakak perempuan saya. Ini hadiah ulang tahun."
          }
        ],
        prompt: "ワットさんは ネクタイを だれに もらいましたか。",
        promptId: "Watt-san menerima dasi dari siapa?",
        options: [
          "カリナさんに もらいました。",
          "姉[あね]に もらいました。",
          "佐藤[さとう]さんに もらいました。",
          "友達[ともだち]に もらいました。"
        ],
        optionsId: [
          "Menerima dari Karina-san.",
          "Menerima dari kakak perempuan.",
          "Menerima dari Sato-san.",
          "Menerima dari teman."
        ],
        answer: 2,
        quickAnswer: "C: 佐藤[さとう]さんに もらいました (dasi dari Sato-san; jam tangan dari kakak perempuan).",
        explain: "Pola 「[Orang] に もらいます」 menyatakan menerima sesuatu dari seseorang. Perhatikan barang yang ditanyakan pada soal adalah dasi (ネクタイ), bukan jam tangan (時計).",
        optionExplains: [
          "Salah: Karina adalah lawan bicara yang bertanya, bukan pemberi dasi.",
          "Salah: kakak perempuan (姉) memberi jam tangan (時計), bukan dasi.",
          "Benar: Watt menjawab langsung bahwa dasi diterima dari Sato-san di kantor.",
          "Salah: teman tidak disebutkan dalam percakapan."
        ]
      },
      {
        id: "ch7_2",
        mondaiType: "point",
        mondaiLabel: "Soal Poin Kunci (Point)",
        situation: "Santos bertanya kepada Yamada tentang cara makan dan nama makanan Jepang dalam bahasa Jepang.",
        audioLines: [
          {
            speaker: "サントス",
            gender: "male",
            slot: 0,
            jp: "山田[やまだ]さん、これを ナイフと フォークで 食[た]べますか。",
            id: "Yamada-san, apakah ini dimakan dengan pisau dan garpu?"
          },
          {
            speaker: "山田[やまだ]",
            gender: "female",
            slot: 1,
            jp: "いいえ、日本[にほん]では はしで 食[た]べます。",
            id: "Bukan, di Jepang dimakan dengan sumpit."
          },
          {
            speaker: "サントス",
            gender: "male",
            slot: 0,
            jp: "そうですか。あのう、これは 日本語[にほんご]で 何[なん]ですか。",
            id: "Begitu ya. Permisi, kalau yang ini dalam bahasa Jepang apa?"
          },
          {
            speaker: "山田[やまだ]",
            gender: "female",
            slot: 1,
            jp: "「おにぎり」です。手[て]で 食[た]べますよ。",
            id: "Ini 'onigiri'. Dimakan dengan tangan ya."
          }
        ],
        prompt: "サントスさんは 何[なに]で 「おにぎり」を 食[た]べますか。",
        promptId: "Dengan apa onigiri dimakan menurut penjelasan Yamada?",
        options: [
          "手[て]で 食[た]べます。",
          "はしで 食[た]べます。",
          "スプーンで 食[た]べます。",
          "ナイフと フォークで 食[た]べます。"
        ],
        optionsId: [
          "Dimakan dengan tangan.",
          "Dimakan dengan sumpit.",
          "Dimakan dengan sendok.",
          "Dimakan dengan pisau dan garpu."
        ],
        answer: 0,
        quickAnswer: "A: 手[て]で 食[た]べます (onigiri dimakan dengan tangan).",
        explain: "Partikel で digunakan untuk alat atau sarana (はしで, 手で, 日本語で). Meskipun awalnya Yamada menyebut sumpit untuk makanan pertama, makanan kedua yang ditanyakan adalah 「おにぎり」 yang dimakan dengan tangan (手で 食べます).",
        optionExplains: [
          "Benar: untuk 「おにぎり」, Yamada menjelaskan 「手で 食べますよ」.",
          "Salah: sumpit (はし) adalah untuk makanan pertama sebelum onigiri ditanyakan.",
          "Salah: sendok (スプーン) tidak disebut dalam dialog.",
          "Salah: pisau dan garpu (ナイフと フォーク) disangkal dengan 「いいえ」."
        ]
      },
      {
        id: "ch7_3",
        mondaiType: "quick_response",
        mondaiLabel: "Soal Respons Cepat (Quick Response)",
        situation: "Senior di kantor menanyakan apakah Anda sudah menulis laporan.",
        audioLines: [
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "もう レポートを 書[か]きましたか。",
            id: "Apakah Anda sudah menulis laporan?"
          }
        ],
        prompt: "男[おとこ]の 人[ひと]の 質問[しつもん]に どう 答[こた]えますか。",
        promptId: "Bagaimana cara menjawab pertanyaan pria tersebut?",
        options: [
          "はい、まだです。",
          "いいえ、もう 書[か]きました。",
          "はい、書[か]きませんでした。",
          "いいえ、まだです。"
        ],
        optionsId: [
          "Ya, belum.",
          "Tidak, sudah menulis.",
          "Ya, tidak menulis.",
          "Belum (belum menulis)."
        ],
        answer: 3,
        quickAnswer: "D: いいえ、まだです (jawaban negatif baku untuk 「もう Vましたか」).",
        explain: "Pertanyaan 「もう V-ましたか」 (Apakah sudah ~?) hanya memiliki dua pasangan jawaban baku: 「はい、もう V-ました」 (Ya, sudah) atau 「いいえ、まだです」 (Belum). Jangan mencampur 「はい」 dengan 「まだです」 atau 「いいえ」 dengan 「もう」.",
        optionExplains: [
          "Salah: 「はい」 tidak bisa dipasangkan dengan 「まだです」.",
          "Salah: 「いいえ」 tidak bisa dipasangkan dengan 「もう 書きました」.",
          "Salah: 「はい」 bertentangan dengan bentuk negatif 「書きませんでした」.",
          "Benar: 「いいえ、まだです」 adalah jawaban yang tepat untuk menyatakan belum selesai."
        ]
      },
      {
        id: "ch7_4",
        mondaiType: "nuance",
        mondaiLabel: "Soal Pemahaman Nuansa (Nuance)",
        situation: "Dua rekan kerja bercerita tentang meminjam, meminjamkan barang, dan menelepon Tanaka.",
        audioLines: [
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "昨日[きのう]、田中[たなか]さんに 日本語[にほんご]の 本[ほん]を 借[か]りました。",
            id: "Kemarin, saya meminjam buku bahasa Jepang dari Tanaka-san."
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 1,
            jp: "そうですか。わたしは 先週[せんしゅう] 田中[たなか]さんに ノートを 貸[か]しました。",
            id: "Begitu ya. Kalau saya, minggu lalu meminjamkan buku catatan kepada Tanaka-san."
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "あ、そうですか。じゃ、今日[きょう] 田中[たなか]さんに 電話[でんわ]を かけますか。",
            id: "Oh, begitu ya. Kalau begitu, apakah hari ini Anda akan menelepon Tanaka-san?"
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 1,
            jp: "いいえ、もう かけました。",
            id: "Tidak, saya sudah meneleponnya."
          }
        ],
        prompt: "男[おとこ]の 人[ひと]は 先週[せんしゅう] 何[なに]を しましたか。",
        promptId: "Apa yang dilakukan pria tersebut minggu lalu?",
        options: [
          "田中[たなか]さんに 本[ほん]を 借[か]りました。",
          "田中[たなか]さんに ノートを 貸[か]しました。",
          "女[おんな]の 人[ひと]に 電話[でんわ]を かけました。",
          "女[おんな]の 人[ひと]に 本[ほん]を あげました。"
        ],
        optionsId: [
          "Meminjam buku dari Tanaka-san.",
          "Meminjamkan buku catatan kepada Tanaka-san.",
          "Menelepon wanita tersebut.",
          "Memberikan buku kepada wanita tersebut."
        ],
        answer: 1,
        quickAnswer: "B: 田中[たなか]さんに ノートを 貸[か]しました (meminjamkan catatan minggu lalu).",
        explain: "Waspadai pasangan kata kerja yang mirip bunyinya: 借ります (meminjam dari ~) dan 貸します (meminjamkan kepada ~). Wanita meminjam buku kemarin, sedangkan pria meminjamkan buku catatan minggu lalu.",
        optionExplains: [
          "Salah: yang meminjam buku kemarin adalah wanita, bukan pria.",
          "Benar: pria menyatakan 「先週 田中さんに ノートを 貸しました」.",
          "Salah: pria sudah menelepon Tanaka-san hari ini, bukan menelepon wanita minggu lalu.",
          "Salah: memberi buku (あげました) tidak terjadi dalam dialog."
        ]
      }
    ]
  };

  window.MNN_CHOUKAI["8"] = {
    bab: 8,
    title: "Kata Sifat-い & な, とても／あまり, どう／どんな, & が (Tetapi)",
    grammarFocus: "Kata sifat-い & な (positif/negatif), とても / あまり～ない, どうですか / どんな N, ～が～",
    questions: [
      {
        id: "ch8_1",
        mondaiType: "point",
        mondaiLabel: "Soal Poin Kunci (Point)",
        situation: "Sato bertanya kepada Miller mengenai kamar apartemen barunya.",
        audioLines: [
          {
            speaker: "佐藤[さとう]",
            gender: "female",
            slot: 0,
            jp: "ミラーさん、新[あたら]しい 部屋[へや]は どうですか。",
            id: "Miller-san, bagaimana kamar barunya?"
          },
          {
            speaker: "ミラー",
            gender: "male",
            slot: 1,
            jp: "とても きれいです。そして、静[しず]かです。でも、あまり 大[おお]きくないです。",
            id: "Sangat bersih dan indah. Lalu, tenang juga. Tetapi, tidak terlalu besar."
          },
          {
            speaker: "佐藤[さとう]",
            gender: "female",
            slot: 0,
            jp: "そうですか。会社[かいしゃ]まで 便利[べんり]ですか。",
            id: "Begitu ya. Apakah praktis sampai ke kantor?"
          },
          {
            speaker: "ミラー",
            gender: "male",
            slot: 1,
            jp: "ええ、とても 便利[べんり]です。",
            id: "Ya, sangat praktis."
          }
        ],
        prompt: "ミラーさんの 新[あたら]しい 部屋[へや]は どんな 部屋[へや]ですか。",
        promptId: "Kamar baru Miller-san adalah kamar yang seperti apa?",
        options: [
          "大[おお]きい 部屋[へや]です。そして、にぎやかです。",
          "きれいな 部屋[へや]です。でも、あまり 大[おお]きくないです。",
          "ふるい 部屋[へや]です。あまり 便利[べんり]じゃありません。",
          "あまり きれいじゃありません。でも、大[おお]きいです。"
        ],
        optionsId: [
          "Kamar yang besar. Lalu, ramai.",
          "Kamar yang bersih. Tetapi, tidak terlalu besar.",
          "Kamar yang lama. Tidak terlalu praktis.",
          "Tidak terlalu bersih. Tetapi, besar."
        ],
        answer: 1,
        quickAnswer: "B: きれいな 部屋[へや]です。でも、あまり 大[おお]きくないです (bersih, tapi tidak terlalu besar).",
        explain: "Perhatikan penggabungan kata sifat dengan kata benda: kata sifat-な memakai 「な」 sebelum kata benda (きれいな 部屋), sedangkan bentuk negatif kata sifat-い adalah 「～くないです」 (大きくないです) yang sering berpasangan dengan 「あまり」.",
        optionExplains: [
          "Salah: kamar Miller tidak besar dan sifatnya tenang (静か), bukan ramai (にぎやか).",
          "Benar: sesuai dengan ucapan Miller bahwa kamarnya sangat bersih (とても きれい) namun tidak terlalu besar (あまり 大きくないです).",
          "Salah: kamarnya baru (新しい) dan sangat praktis (とても 便利).",
          "Salah: deskripsinya terbalik dari kenyataan di dialog."
        ]
      },
      {
        id: "ch8_2",
        mondaiType: "task",
        mondaiLabel: "Soal Tugas (Task)",
        situation: "Seorang pelanggan wanita menanyakan harga payung di toko dan memilih satu untuk dibeli.",
        audioLines: [
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "すみません、あの 黒[くろ]い かさは いくらですか。",
            id: "Permisi, payung hitam yang itu harganya berapa?"
          },
          {
            speaker: "店員[てんいん]",
            gender: "male",
            slot: 1,
            jp: "どれですか。これですか。",
            id: "Yang mana ya? Apakah yang ini?"
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "いいえ、それじゃありません。あの 大[おお]きい かさです。",
            id: "Bukan, bukan yang itu. Payung besar yang itu."
          },
          {
            speaker: "店員[てんいん]",
            gender: "male",
            slot: 1,
            jp: "ああ、これですね。2,000円[えん]です。",
            id: "Oh, yang ini ya. Harganya 2.000 yen."
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "そうですか。ちょっと 高[たか]いですね。あの 赤[あか]い かさを 買[か]います。あれは 1,200円[えん]ですね。",
            id: "Begitu ya. Agak mahal ya. Saya beli payung merah yang itu. Yang itu 1.200 yen ya."
          }
        ],
        prompt: "女[おんな]の 人[ひと]は どのかさを 買[か]いますか。",
        promptId: "Payung mana yang dibeli oleh wanita tersebut?",
        options: [
          "大[おお]きい 黒[くろ]い かさです。",
          "高[たか]い 黒[くろ]い かさです。",
          "2,000円[えん]の かさです。",
          "1,200円[えん]の 赤[あか]い かさです。"
        ],
        optionsId: [
          "Payung hitam yang besar.",
          "Payung hitam yang mahal.",
          "Payung seharga 2.000 yen.",
          "Payung merah seharga 1.200 yen."
        ],
        answer: 3,
        quickAnswer: "D: 1,200円[えん]の 赤[あか]い かさです (payung hitam besar terlalu mahal, jadi ia membeli yang merah).",
        explain: "Pelanggan awalnya menanyakan payung hitam besar (2.000 yen), tetapi merasa agak mahal (ちょっと 高いですね), lalu memutuskan membeli payung merah seharga 1.200 yen.",
        optionExplains: [
          "Salah: payung hitam besar hanya ditanyakan harganya, tidak jadi dibeli.",
          "Salah: payung hitam tersebut dianggap mahal sehingga batal dibeli.",
          "Salah: 2.000 yen adalah harga payung hitam yang tidak jadi dibeli.",
          "Benar: ia menyatakan 「あの 赤い かさを 買います」 dan menyebut harganya 1.200 yen."
        ]
      },
      {
        id: "ch8_3",
        mondaiType: "quick_response",
        mondaiLabel: "Soal Respons Cepat (Quick Response)",
        situation: "Seorang teman menanyakan kesan Anda tentang kehidupan di Jepang.",
        audioLines: [
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "日本[にほん]の 生活[せいかつ]は どうですか。",
            id: "Bagaimana kehidupan di Jepang?"
          }
        ],
        prompt: "男[おとこ]の 人[ひと]の 質問[しつもん]に どう 答[こた]えますか。",
        promptId: "Bagaimana cara menjawab pertanyaan pria tersebut?",
        options: [
          "はい、とても おもしろいです。",
          "いいえ、あまり 静[しず]かです。",
          "とても 楽[たの]しいです。でも、ちょっと 忙[いそが]しいです。",
          "はい、日本[にほん]へ 行[い]きます。"
        ],
        optionsId: [
          "Ya, sangat menarik.",
          "Tidak, tidak terlalu tenang.",
          "Sangat menyenangkan. Tetapi, agak sibuk.",
          "Ya, saya pergi ke Jepang."
        ],
        answer: 2,
        quickAnswer: "C: とても 楽[たの]しいです。でも、ちょっと 忙[いそが]しいです (pertanyaan 「どうですか」 tidak dijawab 「はい/いいえ」).",
        explain: "「どうですか」 menanyakan kesan atau pendapat (pertanyaan terbuka), sehingga tidak boleh dijawab dengan 「はい」 atau 「いいえ」. Selain itu, kata keterangan 「あまり」 wajib diikuti bentuk negatif.",
        optionExplains: [
          "Salah: pertanyaan 「どうですか」 tidak dijawab dengan 「はい」.",
          "Salah: memakai 「いいえ」 dan 「あまり」 tidak diikuti bentuk negatif (seharusnya 静かじゃありません).",
          "Benar: langsung memberi kesan dengan kata sifat 「楽しい」 dan kontras 「でも、ちょっと 忙しい」.",
          "Salah: tidak menjawab kesan tentang kehidupan, dan memakai 「はい」."
        ]
      },
      {
        id: "ch8_4",
        mondaiType: "nuance",
        mondaiLabel: "Soal Pemahaman Nuansa (Nuance)",
        situation: "Karina bertanya kepada Gupta mengenai restoran Sakura.",
        audioLines: [
          {
            speaker: "カリナ",
            gender: "female",
            slot: 0,
            jp: "グプタさん、さくらレストランは どうですか。おいしいですか。",
            id: "Gupta-san, bagaimana Restoran Sakura? Apakah enak?"
          },
          {
            speaker: "グプタ",
            gender: "male",
            slot: 1,
            jp: "ええ、とても おいしいです。そして、安[やす]いです。",
            id: "Ya, sangat enak. Lalu, murah juga."
          },
          {
            speaker: "カリナ",
            gender: "female",
            slot: 0,
            jp: "そうですか。店[みせ]は 静[しず]かですか。",
            id: "Begitu ya. Apakah tokonya tenang?"
          },
          {
            speaker: "グプタ",
            gender: "male",
            slot: 1,
            jp: "いいえ、あまり 静[しず]かじゃありません。いつも にぎやかです。でも、人[ひと]は とても 親切[しんせつ]ですよ。",
            id: "Tidak, tidak terlalu tenang. Selalu ramai. Tetapi, orang-orangnya sangat ramah lho."
          }
        ],
        prompt: "さくらレストランは どんな 店[みせ]ですか。",
        promptId: "Restoran Sakura adalah toko yang seperti apa?",
        options: [
          "おいしい 店[みせ]です。でも、あまり 静[しず]かじゃありません。",
          "静[しず]かな 店[みせ]です。でも、あまり おいしくないです。",
          "とても 高[たか]い 店[みせ]です。そして、静[しず]かです。",
          "おいしくない 店[みせ]です。人[ひと]も あまり 親切[しんせつ]じゃありません。"
        ],
        optionsId: [
          "Toko yang enak. Tetapi, tidak terlalu tenang.",
          "Toko yang tenang. Tetapi, tidak terlalu enak.",
          "Toko yang sangat mahal. Lalu, tenang.",
          "Toko yang tidak enak. Orangnya juga tidak terlalu ramah."
        ],
        answer: 0,
        quickAnswer: "A: おいしい 店[みせ]です。でも、あまり 静[しず]かじゃありません.",
        explain: "Gupta memuji rasa makanan (とても おいしい), harga (安い), dan keramahan staf (親切), tetapi mengakui suasananya selalu ramai / tidak terlalu tenang (あまり 静かじゃありません).",
        optionExplains: [
          "Benar: tepat merangkum poin positif (enak) dan kekurangan suasananya (tidak terlalu tenang).",
          "Salah: keterangannya terbalik antara tenang dan enak.",
          "Salah: restoran ini murah (安い) dan ramai (にぎやか), bukan mahal dan tenang.",
          "Salah: makanan restoran enak dan orang-orangnya sangat ramah."
        ]
      }
    ]
  };

  window.MNN_CHOUKAI["9"] = {
    bab: 9,
    title: "Partikel が (Suka, Pandai, Mengerti), Adverbia Tingkat, & Alasan から",
    grammarFocus: "N が わかります / あります / すき / きらい / じょうず / へた, よく/だいたい/すこし/ぜんぜん, ～から",
    questions: [
      {
        id: "ch9_1",
        mondaiType: "task",
        mondaiLabel: "Soal Tugas (Task)",
        situation: "Watt mengajak Hayashi pergi ke konser musik klasik besok malam.",
        audioLines: [
          {
            speaker: "ワット",
            gender: "male",
            slot: 0,
            jp: "林[はやし]さん、あしたの 夜[よる]、クラシックの コンサートへ 行[い]きませんか。チケットが ありますよ。",
            id: "Hayashi-san, besok malam maukah pergi ke konser musik klasik? Saya punya tiketnya lho."
          },
          {
            speaker: "林[はやし]",
            gender: "female",
            slot: 1,
            jp: "すみません。あしたの 夜[よる]は ちょっと……。",
            id: "Maaf. Besok malam agak (tidak bisa)..."
          },
          {
            speaker: "ワット",
            gender: "male",
            slot: 0,
            jp: "どうしてですか。",
            id: "Kenapa?"
          },
          {
            speaker: "林[はやし]",
            gender: "female",
            slot: 1,
            jp: "あしたは 友達[ともだち]と 約束[やくそく]が ありますから。",
            id: "Karena besok saya ada janji dengan teman."
          },
          {
            speaker: "ワット",
            gender: "male",
            slot: 0,
            jp: "そうですか。残念[ざんねん]ですね。",
            id: "Begitu ya. Sayang sekali ya."
          }
        ],
        prompt: "林[はやし]さんは どうして コンサートへ 行[い]きませんか。",
        promptId: "Mengapa Hayashi-san tidak pergi ke konser?",
        options: [
          "クラシックが あまり 好[す]きじゃありませんから。",
          "お金[かね]が 全然[ぜんぜん] ありませんから。",
          "友達[ともだち]と 約束[やくそく]が ありますから。",
          "仕事[しごと]が 忙[いそが]しいですから。"
        ],
        optionsId: [
          "Karena tidak terlalu suka musik klasik.",
          "Karena sama sekali tidak punya uang.",
          "Karena ada janji dengan teman.",
          "Karena pekerjaannya sibuk."
        ],
        answer: 2,
        quickAnswer: "C: 友達[ともだち]と 約束[やくそく]が ありますから (alasan dengan partikel から).",
        explain: "Pertanyaan alasan 「どうしてですか」 dijawab dengan meletakkan 「から」 di akhir kalimat alasan. Di sini, alasan Hayashi adalah ada janji dengan teman (友達と 約束が ありますから).",
        optionExplains: [
          "Salah: Hayashi tidak mengatakan bahwa ia tidak suka musik klasik.",
          "Salah: masalah uang tidak dibahas, apalagi Watt sudah memiliki tiketnya.",
          "Benar: Hayashi menjawab pertanyaan 「どうしてですか」 dengan 「友達と 約束が ありますから」.",
          "Salah: pekerjaan sibuk tidak disebutkan oleh Hayashi."
        ]
      },
      {
        id: "ch9_2",
        mondaiType: "point",
        mondaiLabel: "Soal Poin Kunci (Point)",
        situation: "Seorang wanita memuji kemampuan bahasa Jepang Miller dan bertanya tentang kanji serta lagu Jepang.",
        audioLines: [
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "ミラーさんは 日本語[にほんご]が とても 上手[じょうず]ですね。漢字[かんじ]も わかりますか。",
            id: "Miller-san sangat pandai berbahasa Jepang ya. Apakah mengerti kanji juga?"
          },
          {
            speaker: "ミラー",
            gender: "male",
            slot: 1,
            jp: "いいえ、ひらがなと カタカナは だいたい わかりますが、漢字[かんじ]は あまり わかりません。",
            id: "Tidak, hiragana dan katakana kira-kira mengerti, tetapi kanji tidak terlalu mengerti."
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "そうですか。じゃ、日本[にほん]の 歌[うた]は 好[す]きですか。",
            id: "Begitu ya. Kalau begitu, apakah suka lagu Jepang?"
          },
          {
            speaker: "ミラー",
            gender: "male",
            slot: 1,
            jp: "ええ、よく 聞[き]きます。でも、歌[うた]は あまり 上手[じょうず]じゃありません。",
            id: "Ya, saya sering mendengarkannya. Tetapi, menyanyinya tidak terlalu pandai."
          }
        ],
        prompt: "ミラーさんは 何[なに]が あまり わかりませんか。",
        promptId: "Apa yang tidak terlalu dimengerti oleh Miller-san?",
        options: [
          "漢字[かんじ]です。",
          "ひらがなです。",
          "カタカナです。",
          "日本[にほん]の 歌[うた]です。"
        ],
        optionsId: [
          "Kanji.",
          "Hiragana.",
          "Katakana.",
          "Lagu Jepang."
        ],
        answer: 0,
        quickAnswer: "A: 漢字[かんじ]です (hiragana dan katakana kira-kira mengerti, kanji tidak terlalu mengerti).",
        explain: "Pahami tingkat kemampuan dari kata keterangan: 「だいたい わかります」 (kira-kira/sebagian besar mengerti) untuk hiragana & katakana, sedangkan 「あまり わかりません」 (tidak terlalu mengerti) untuk kanji.",
        optionExplains: [
          "Benar: Miller berkata 「漢字は あまり わかりません」.",
          "Salah: hiragana kira-kira dimengerti oleh Miller (だいたい わかります).",
          "Salah: katakana juga kira-kira dimengerti oleh Miller.",
          "Salah: lagu Jepang sering ia dengarkan dan disukai; yang kurang hanya kepandaian bernyanyinya (上手じゃありません)."
        ]
      },
      {
        id: "ch9_3",
        mondaiType: "quick_response",
        mondaiLabel: "Soal Respons Cepat (Quick Response)",
        situation: "Teman wanita bertanya tentang jenis olahraga yang Anda sukai.",
        audioLines: [
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "どんな スポーツが 好[す]きですか。",
            id: "Anda suka olahraga yang seperti apa?"
          }
        ],
        prompt: "女[おんな]の 人[ひと]の 質問[しつもん]に どう 答[こた]えますか。",
        promptId: "Bagaimana cara menjawab pertanyaan wanita tersebut?",
        options: [
          "はい、サッカーを します。",
          "テニスが 好[す]きです。",
          "テニスを 上手[じょうず]です。",
          "いいえ、スポーツが 嫌[きら]いです。"
        ],
        optionsId: [
          "Ya, saya bermain sepak bola.",
          "Saya suka tenis.",
          "Saya pandai (partikel salah) tenis.",
          "Tidak, saya benci olahraga."
        ],
        answer: 1,
        quickAnswer: "B: テニスが 好[す]きです (menjawab 「どんな N が すきですか」 dengan partikel が).",
        explain: "Kata sifat 「好きです・嫌いです・上手です・下手です」 wajib memakai partikel 「が」 untuk objeknya, bukan 「を」. Selain itu, pertanyaan 「どんな～ですか」 tidak dijawab dengan 「はい」 atau 「いいえ」.",
        optionExplains: [
          "Salah: pertanyaan 「どんな スポーツ」 tidak dijawab 「はい」, dan tidak menyebutkan rasa suka.",
          "Benar: menyebutkan nama olahraga dan menggunakan pola tepat 「N が 好きです」.",
          "Salah: partikel untuk 「上手です」 harusnya 「が」, bukan 「を」.",
          "Salah: pertanyaan terbuka 「どんな～」 tidak dijawab dengan 「いいえ」."
        ]
      },
      {
        id: "ch9_4",
        mondaiType: "nuance",
        mondaiLabel: "Soal Pemahaman Nuansa (Nuance)",
        situation: "Wang heran melihat Tanaka sering minum kopi setiap hari padahal belum tentu menyukainya.",
        audioLines: [
          {
            speaker: "ワン",
            gender: "female",
            slot: 0,
            jp: "田中[たなか]さん、よく コーヒーを 飲[の]みますね。コーヒーが 好[す]きですか。",
            id: "Tanaka-san, Anda sering minum kopi ya. Apakah suka kopi?"
          },
          {
            speaker: "田中[たなか]",
            gender: "male",
            slot: 1,
            jp: "いいえ、あまり 好[す]きじゃありません。でも、毎日[まいにち] 飲[の]みます。",
            id: "Tidak, tidak terlalu suka. Tetapi, saya minum setiap hari."
          },
          {
            speaker: "ワン",
            gender: "female",
            slot: 0,
            jp: "どうしてですか。",
            id: "Kenapa?"
          },
          {
            speaker: "田中[たなか]",
            gender: "male",
            slot: 1,
            jp: "会社[かいしゃ]の コーヒーは 安[やす]いですから。それに、仕事[しごと]が とても 忙[いそが]しいですから。",
            id: "Karena kopi di kantor murah. Selain itu, karena pekerjaan sangat sibuk."
          }
        ],
        prompt: "田中[たなか]さんは どうして 毎日[まいにち] コーヒーを 飲[の]みますか。",
        promptId: "Mengapa Tanaka-san minum kopi setiap hari?",
        options: [
          "コーヒーが とても 好[す]きですから。",
          "毎日[まいにち] 時間[じかん]が たくさん ありますから。",
          "お茶[ちゃ]が 全然[ぜんぜん] ありませんから。",
          "会社[かいしゃ]の コーヒーは 安[やす]いですから。"
        ],
        optionsId: [
          "Karena sangat suka kopi.",
          "Karena setiap hari punya banyak waktu.",
          "Karena sama sekali tidak ada teh.",
          "Karena kopi di kantor murah."
        ],
        answer: 3,
        quickAnswer: "D: 会社[かいしゃ]の コーヒーは 安[やす]いですから (bukan karena suka, melainkan karena murah dan sibuk).",
        explain: "Walaupun Tanaka sering minum kopi, ia menegaskan tidak terlalu menyukainya (あまり 好きじゃありません). Alasan sebenarnya adalah harga kopi di kantor murah dan pekerjaannya sibuk.",
        optionExplains: [
          "Salah: Tanaka justru mengatakan ia tidak terlalu suka kopi.",
          "Salah: pekerjaannya justru sangat sibuk (忙しい), bukan punya banyak waktu.",
          "Salah: teh tidak disebut sama sekali dalam percakapan.",
          "Benar: sesuai dengan salah satu alasan langsung yang diberikan Tanaka dengan 「から」."
        ]
      }
    ]
  };

  window.MNN_CHOUKAI["10"] = {
    bab: 10,
    title: "Keberadaan (あります・います), 11 Posisi, & や～など",
    grammarFocus: "N が あります / います, posisi (うえ/した/まえ/うしろ/みぎ/ひだり/なか/そと/となり/ちかく/あいだ), N1 や N2 など",
    questions: [
      {
        id: "ch10_1",
        mondaiType: "task",
        mondaiLabel: "Soal Tugas (Task)",
        situation: "Seorang wanita mencari tasnya yang tidak terlihat di kamar dan meminta bantuan pria untuk mencarinya.",
        audioLines: [
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "あれ、わたしの かばんが ありません。どこに ありますか。",
            id: "Lho, tas saya tidak ada. Ada di mana ya?"
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 1,
            jp: "つくえの 下[した]に ありませんか。",
            id: "Apakah tidak ada di bawah meja?"
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "いいえ、つくえの 下[した]には 本[ほん]や ノートなどが あります。かばんは ありません。",
            id: "Tidak, di bawah meja ada buku, catatan, dan lain-lain. Tasnya tidak ada."
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 1,
            jp: "じゃ、いすの 上[うえ]は……。あ、いすの うしろに ありますよ。",
            id: "Kalau begitu, di atas kursi... Ah, ada di belakang kursi lho."
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "あ、ありました！ ありがとう ございます。",
            id: "Ah, ketemu! Terima kasih banyak."
          }
        ],
        prompt: "女[おんな]の 人[ひと]の かばんは どこに ありますか。",
        promptId: "Di mana letak tas milik wanita tersebut?",
        options: [
          "いすの うしろに あります。",
          "いすの 上[うえ]に あります。",
          "つくえの 下[した]に あります。",
          "つくえの 上[うえ]に あります。"
        ],
        optionsId: [
          "Ada di belakang kursi.",
          "Ada di atas kursi.",
          "Ada di bawah meja.",
          "Ada di atas meja."
        ],
        answer: 0,
        quickAnswer: "A: いすの うしろに あります (bukan di bawah meja maupun di atas kursi).",
        explain: "Pahami kata posisi pada Bab 10: 下 (bawah), 上 (atas), うしろ (belakang). Di bawah meja hanya ada buku dan catatan (本や ノートなど). Pria tersebut sempat memeriksa ke arah atas kursi sebelum melihat tas di belakang kursi.",
        optionExplains: [
          "Benar: pria tersebut menemukan tas dan berkata 「いすの うしろに ありますよ」.",
          "Salah: pria baru sempat menyebut 「いすの 上は……」 lalu langsung melihatnya di belakang kursi.",
          "Salah: di bawah meja hanya ada buku, buku catatan, dan lain-lain.",
          "Salah: di atas meja tidak disebut dalam dialog."
        ]
      },
      {
        id: "ch10_2",
        mondaiType: "point",
        mondaiLabel: "Soal Poin Kunci (Point)",
        situation: "Miller dan Sato melihat pemandangan di taman dan membicarakan siapa serta apa yang ada di sana.",
        audioLines: [
          {
            speaker: "ミラー",
            gender: "male",
            slot: 0,
            jp: "佐藤[さとう]さん、あの 木[き]の 下[した]に だれが いますか。",
            id: "Sato-san, di bawah pohon itu ada siapa?"
          },
          {
            speaker: "佐藤[さとう]",
            gender: "female",
            slot: 1,
            jp: "小[ちい]さい 男[おとこ]の 子[こ]が います。そして、男[おとこ]の 子[こ]の 隣[となり]に 犬[いぬ]が います。",
            id: "Ada anak laki-laki kecil. Lalu, di sebelah anak laki-laki itu ada anjing."
          },
          {
            speaker: "ミラー",
            gender: "male",
            slot: 0,
            jp: "ねこも いますか。",
            id: "Apakah ada kucing juga?"
          },
          {
            speaker: "佐藤[さとう]",
            gender: "female",
            slot: 1,
            jp: "いいえ、ねこは いません。あ、ベンチの 上[うえ]に 男[おとこ]の 人[ひと]が いますよ。",
            id: "Tidak, kucing tidak ada. Ah, di atas bangku ada seorang pria lho."
          }
        ],
        prompt: "木[き]の 下[した]の 男[おとこ]の 子[こ]の 隣[となり]に 何[なに]が いますか。",
        promptId: "Ada apa di sebelah anak laki-laki yang berada di bawah pohon?",
        options: [
          "ねこが います。",
          "男[おとこ]の 人[ひと]が います。",
          "犬[いぬ]が います。",
          "ベンチが あります。"
        ],
        optionsId: [
          "Ada kucing.",
          "Ada seorang pria.",
          "Ada anjing.",
          "Ada bangku."
        ],
        answer: 2,
        quickAnswer: "C: 犬[いぬ]が います (di sebelah anak laki-laki ada anjing; kata kerja keberadaan makhluk hidup memakai います).",
        explain: "Makhluk hidup (manusia dan hewan seperti anak laki-laki, anjing, kucing) wajib memakai 「います」, sedangkan benda mati/tumbuhan memakai 「あります」. Perhatikan posisi yang ditanya: di sebelah (隣) anak laki-laki di bawah pohon.",
        optionExplains: [
          "Salah: Sato menjawab 「ねこは いません」 (kucing tidak ada).",
          "Salah: pria berada di atas bangku (ベンチの 上), bukan di sebelah anak laki-laki.",
          "Benar: Sato menjelaskan 「男の 子の 隣に 犬が います」.",
          "Salah: bangku adalah benda tempat pria berada, bukan di sebelah anak laki-laki."
        ]
      },
      {
        id: "ch10_3",
        mondaiType: "quick_response",
        mondaiLabel: "Soal Respons Cepat (Quick Response)",
        situation: "Seseorang bertanya kepada Anda di mana letak kantor pos.",
        audioLines: [
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "すみません、郵便局[ゆうびんきょく]は どこに ありますか。",
            id: "Permisi, kantor pos ada di mana?"
          }
        ],
        prompt: "男[おとこ]の 人[ひと]の 質問[しつもん]に どう 答[こた]えますか。",
        promptId: "Bagaimana cara menjawab pertanyaan pria tersebut?",
        options: [
          "郵便局[ゆうびんきょく]は 銀行[ぎんこう]の 隣[となり]に います。",
          "銀行[ぎんこう]と スーパーの 間[あいだ]に あります。",
          "郵便局[ゆうびんきょく]の 中[なか]に 銀行[ぎんこう]が あります。",
          "はい、近[ちか]くに あります。"
        ],
        optionsId: [
          "Kantor pos ada (います) di sebelah bank.",
          "Ada di antara bank dan supermarket.",
          "Di dalam kantor pos ada bank.",
          "Ya, ada di dekat sini."
        ],
        answer: 1,
        quickAnswer: "B: 銀行[ぎんこう]と スーパーの 間[あいだ]に あります (bangunan memakai あります dan posisi 「A と B の 間」).",
        explain: "Kantor pos adalah bangunan (benda mati), sehingga wajib memakai 「あります」, bukan 「います」. Pola 「N1 と N2 の 間 (あいだ) に」 berarti 'di antara N1 dan N2'. Pertanyaan 「どこに」 juga tidak dijawab dengan 「はい」.",
        optionExplains: [
          "Salah: bangunan tidak boleh memakai 「います」.",
          "Benar: menunjukkan lokasi dengan tepat menggunakan 「～と ～の 間に あります」.",
          "Salah: maknanya terbalik (bank berada di dalam kantor pos) dan tidak menjawab lokasi kantor pos.",
          "Salah: pertanyaan kata tanya 「どこ」 tidak dijawab dengan 「はい」."
        ]
      },
      {
        id: "ch10_4",
        mondaiType: "nuance",
        mondaiLabel: "Soal Pemahaman Nuansa (Nuance)",
        situation: "Seorang wanita memeriksa isi kulkas bersama seorang pria sebelum berbelanja.",
        audioLines: [
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "れいぞうこの 中[なか]に 何[なに]が ありますか。",
            id: "Di dalam kulkas ada apa saja?"
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 1,
            jp: "りんごや みかんなどが あります。",
            id: "Ada apel, jeruk, dan lain-lain."
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "牛乳[ぎゅうにゅう]や ビールも ありますか。",
            id: "Apakah ada susu dan bir juga?"
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 1,
            jp: "いいえ、牛乳[ぎゅうにゅう]は ありますが、ビールは ありません。",
            id: "Tidak, susu sih ada, tetapi bir tidak ada."
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "そうですか。じゃ、スーパーで ビールを 買[か]います。",
            id: "Begitu ya. Kalau begitu, saya beli bir di supermarket."
          }
        ],
        prompt: "れいぞうこの 中[なか]に 何[なに]が ありませんか。",
        promptId: "Apa yang tidak ada di dalam kulkas?",
        options: [
          "りんごが ありません。",
          "みかんが ありません。",
          "牛乳[ぎゅうにゅう]が ありません。",
          "ビールが ありません。"
        ],
        optionsId: [
          "Tidak ada apel.",
          "Tidak ada jeruk.",
          "Tidak ada susu.",
          "Tidak ada bir."
        ],
        answer: 3,
        quickAnswer: "D: ビールが ありません (susu ada, sedangkan bir tidak ada sehingga harus dibeli di supermarket).",
        explain: "Pola 「N1 や N2 など」 menyebut beberapa contoh benda (apel, jeruk, dll.). Saat ditanya soal susu dan bir, pria mengontraskan dengan 「牛乳は ありますが、ビールは ありません」 (susu ada, tetapi bir tidak ada).",
        optionExplains: [
          "Salah: apel disebutkan ada di dalam kulkas.",
          "Salah: jeruk juga disebutkan ada di dalam kulkas.",
          "Salah: susu ada di dalam kulkas (牛乳は あります).",
          "Benar: bir tidak ada (ビールは ありません), sehingga wanita memutuskan membelinya di supermarket."
        ]
      }
    ]
  };
})();
