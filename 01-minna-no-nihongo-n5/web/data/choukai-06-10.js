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
    ],
    extraSessions: [
      {
        session: 2,
        label: "Situasi Sehari-hari / Kerja",
        title: "Aktivitas Harian, Belanja, & Ajakan di Kantor",
        grammarFocus: "N を V, N(tempat) で V, いっしょに Vませんか / Vましょう, どこで なにを しますか",
        questions: [
          {
            id: "ch6_s2_1",
            mondaiType: "task",
            mondaiLabel: "Soal Tugas (Task)",
            situation: "Takahashi dan Lee berbincang di kantor mengenai rencana setelah pulang kerja hari ini.",
            audioLines: [
              {
                speaker: "高橋[たかはし]",
                gender: "female",
                slot: 0,
                jp: "リーさん、今日[きょう]の 夜[よる] 何[なに]を しますか。",
                id: "Lee-san, malam ini mau melakukan apa?"
              },
              {
                speaker: "リー",
                gender: "male",
                slot: 1,
                jp: "スーパーで パンと 野菜[やさい]を 買[か]います。それから、うちで ごはんを 食[た]べます。",
                id: "Saya membeli roti dan sayuran di supermarket. Setelah itu, makan di rumah."
              },
              {
                speaker: "高橋[たかはし]",
                gender: "female",
                slot: 0,
                jp: "夜[よる] テレビを 見[み]ますか。",
                id: "Malamnya apakah menonton TV?"
              },
              {
                speaker: "リー",
                gender: "male",
                slot: 1,
                jp: "いいえ、見[み]ません。英語[えいご]の 本[ほん]を 読[よ]みます。",
                id: "Tidak, tidak menonton. Saya membaca buku bahasa Inggris."
              }
            ],
            prompt: "リーさんは 今日[きょう]の 夜[よる] 何[なに]を 読[よ]みますか。",
            promptId: "Malam ini Lee-san akan membaca apa?",
            options: [
              "新聞[しんぶん]を 読[よ]みます。",
              "日本語[にほんご]の 本[ほん]を 読[よ]みます。",
              "英語[えいご]の 本[ほん]を 読[よ]みます。",
              "雑誌[ざっし]を 読[よ]みます。"
            ],
            optionsId: [
              "Membaca koran.",
              "Membaca buku bahasa Jepang.",
              "Membaca buku bahasa Inggris.",
              "Membaca majalah."
            ],
            answer: 2,
            quickAnswer: "C: 英語[えいご]の 本[ほん]を 読[よ]みます (bukan menonton TV).",
            explain: "Perhatikan urutan aktivitas Lee pada malam hari: berbelanja di supermarket, makan di rumah, tidak menonton TV (見ません), lalu membaca buku bahasa Inggris (英語の 本を 読みます).",
            optionExplains: [
              "Salah: koran tidak disebutkan dalam percakapan.",
              "Salah: buku yang dibaca berbahasa Inggris, bukan bahasa Jepang.",
              "Benar: Lee menyatakan secara langsung 「英語の 本を 読みます」.",
              "Salah: majalah tidak disebutkan dalam dialog."
            ]
          },
          {
            id: "ch6_s2_2",
            mondaiType: "point",
            mondaiLabel: "Soal Poin Kunci (Point)",
            situation: "Suzuki bertanya kepada Karina tentang kegiatan yang dilakukannya kemarin.",
            audioLines: [
              {
                speaker: "鈴木[すずき]",
                gender: "male",
                slot: 0,
                jp: "カリナさん、昨日[きのう] 何[なに]を しましたか。",
                id: "Karina-san, kemarin melakukan apa?"
              },
              {
                speaker: "カリナ",
                gender: "female",
                slot: 1,
                jp: "午前[ごぜん] 公園[こうえん]で 写真[しゃしん]を 撮[と]りました。",
                id: "Pagi hari saya memotret di taman."
              },
              {
                speaker: "鈴木[すずき]",
                gender: "male",
                slot: 0,
                jp: "午後[ごご]は デパートへ 行[い]きましたか。",
                id: "Siangnya apakah pergi ke department store?"
              },
              {
                speaker: "カリナ",
                gender: "female",
                slot: 1,
                jp: "いいえ、行[い]きませんでした。図書館[としょかん]で 日本語[にほんご]の レポートを 書[か]きました。",
                id: "Tidak, saya tidak pergi. Saya menulis laporan bahasa Jepang di perpustakaan."
              }
            ],
            prompt: "カリナさんは 昨日[きのう]の 午後[ごご] どこで レポートを 書[か]きましたか。",
            promptId: "Kemarin siang Karina-san menulis laporan di mana?",
            options: [
              "図書館[としょかん]で 書[か]きました。",
              "公園[こうえん]で 書[か]きました。",
              "デパートで 書[か]きました。",
              "うちで 書[か]きました。"
            ],
            optionsId: [
              "Menulis di perpustakaan.",
              "Menulis di taman.",
              "Menulis di department store.",
              "Menulis di rumah."
            ],
            answer: 0,
            quickAnswer: "A: 図書館[としょかん]で 書[か]きました (pagi memotret di taman, siang menulis laporan di perpustakaan).",
            explain: "Partikel で menandai tempat terjadinya aktivitas. Pagi hari Karina memotret di taman (公園で 写真を撮りました), sedangkan siang hari ia menulis laporan di perpustakaan (図書館で レポートを 書きました).",
            optionExplains: [
              "Benar: Karina mengatakan 「図書館で 日本語の レポートを 書きました」.",
              "Salah: di taman Karina memotret pada pagi hari, bukan menulis laporan.",
              "Salah: Karina menyangkal pergi ke department store (行きませんでした).",
              "Salah: rumah tidak disebut sebagai tempat menulis laporan."
            ]
          },
          {
            id: "ch6_s2_3",
            mondaiType: "quick_response",
            mondaiLabel: "Soal Respons Cepat (Quick Response)",
            situation: "Seorang rekan kerja pria mengajak Anda minum kopi bersama di kantin kantor.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "いっしょに 食堂[しょくどう]で コーヒーを 飲[の]みませんか。",
                id: "Maukah minum kopi bersama di kantin?"
              }
            ],
            prompt: "男[おとこ]の 人[ひと]の 言葉[ことば]に どう 答[こた]えますか。",
            promptId: "Bagaimana cara menjawab ucapan pria tersebut?",
            options: [
              "いいえ、飲[の]みましょう。",
              "ええ、昨日[きのう] 飲[の]みました。",
              "ええ、どこで 飲[の]みますか。",
              "ええ、いいですね。飲[の]みましょう。"
            ],
            optionsId: [
              "Tidak, ayo minum.",
              "Ya, kemarin sudah minum.",
              "Ya, minum di mana?",
              "Ya, bagus sekali. Ayo minum."
            ],
            answer: 3,
            quickAnswer: "D: ええ、いいですね。飲[の]みましょう (menyetujui ajakan ～ませんか).",
            explain: "Untuk menyetujui ajakan 「～ませんか」, gunakan ungkapan 「ええ、いいですね」 diikuti 「V-ましょう」 (Ayo ~).",
            optionExplains: [
              "Salah: 「いいえ」 (menolak) bertentangan dengan 「飲みましょう」 (ayo minum).",
              "Salah: ajakan untuk sekarang/nanti tidak dijawab dengan lampau 「昨日 飲みました」.",
              "Salah: tempat sudah disebutkan dengan jelas dalam ajakan (食堂で).",
              "Benar: respons yang sopan, alami, dan sesuai pola 「～ませんか」 → 「～ましょう」."
            ]
          },
          {
            id: "ch6_s2_4",
            mondaiType: "nuance",
            mondaiLabel: "Soal Pemahaman Nuansa (Nuance)",
            situation: "Watanabe mengajak Miller minum teh besok di lobi kantor dan mereka menyesuaikan jamnya.",
            audioLines: [
              {
                speaker: "渡辺[わたなべ]",
                gender: "female",
                slot: 0,
                jp: "ミラーさん、あした いっしょに ロビーで お茶[ちゃ]を 飲[の]みませんか。",
                id: "Miller-san, besok maukah minum teh bersama di lobi?"
              },
              {
                speaker: "ミラー",
                gender: "male",
                slot: 1,
                jp: "ええ、いいですね。何時[なんじ]に 飲[の]みますか。",
                id: "Ya, bagus sekali. Minum jam berapa?"
              },
              {
                speaker: "渡辺[わたなべ]",
                gender: "female",
                slot: 0,
                jp: "12時[じゅうにじ]に 飲[の]みませんか。",
                id: "Maukah minum pada jam 12?"
              },
              {
                speaker: "ミラー",
                gender: "male",
                slot: 1,
                jp: "すみません、12時[じゅうにじ]は ちょっと……。3時[さんじ]に 飲[の]みませんか。",
                id: "Maaf, jam 12 agak (tidak bisa)... Maukah minum pada jam 3?"
              },
              {
                speaker: "渡辺[わたなべ]",
                gender: "female",
                slot: 0,
                jp: "ええ、3時[さんじ]に 飲[の]みましょう。",
                id: "Ya, ayo minum pada jam 3."
              }
            ],
            prompt: "二人[ふたり]は あした 何時[なんじ]に お茶[ちゃ]を 飲[の]みますか。",
            promptId: "Besok mereka berdua akan minum teh pada jam berapa?",
            options: [
              "12時[じゅうにじ]に 飲[の]みます。",
              "3時[さんじ]に 飲[の]みます。",
              "2時[にじ]に 飲[の]みます。",
              "4時[よじ]に 飲[の]みます。"
            ],
            optionsId: [
              "Minum pada jam 12.",
              "Minum pada jam 3.",
              "Minum pada jam 2.",
              "Minum pada jam 4."
            ],
            answer: 1,
            quickAnswer: "B: 3時[さんじ]に 飲[の]みます (jam 12 ditolak halus dengan 「ちょっと…」, lalu disepakati jam 3).",
            explain: "Miller menolak waktu jam 12 secara halus menggunakan 「12時は ちょっと……」 dan mengusulkan jam 3, lalu Watanabe menyetujuinya dengan 「3時に 飲みましょう」.",
            optionExplains: [
              "Salah: jam 12 ditolak halus oleh Miller.",
              "Benar: mereka sepakat minum teh pada jam 3 (3時に 飲みましょう).",
              "Salah: jam 2 tidak disebutkan dalam percakapan.",
              "Salah: jam 4 tidak disebutkan dalam percakapan."
            ]
          }
        ]
      },
      {
        session: 3,
        label: "Tantangan Gaya Ujian",
        title: "Latihan Ujian: Koreksi Rencana, Tempat Aksi, & Penolakan Halus",
        grammarFocus: "Pengecoh tempat (で vs へ), koreksi objek (を), penolakan halus ～は ちょっと……",
        questions: [
          {
            id: "ch6_s3_1",
            mondaiType: "task",
            mondaiLabel: "Soal Tugas (Task)",
            situation: "Seorang wanita dan seorang pria berdiskusi tentang tempat membeli dan memakan roti siang ini.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "いっしょに お昼[ひる]ごはんを 食[た]べませんか。",
                id: "Maukah makan siang bersama?"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "ええ、いいですね。どこで パンを 買[か]いますか。",
                id: "Ya, bagus sekali. Beli roti di mana?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "駅[えき]の パン屋[や]で 買[か]います。それから、会社[かいしゃ]の 食堂[しょくどう]で 食[た]べますか。",
                id: "Kita beli di toko roti stasiun. Setelah itu, apakah makan di kantin kantor?"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "いいえ、食堂[しょくどう]は ちょっと……。公園[こうえん]で 食[た]べましょう。",
                id: "Tidak, kantin agak (kurang pas)... Ayo makan di taman."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "ええ、公園[こうえん]で 食[た]べましょう。",
                id: "Ya, ayo makan di taman."
              }
            ],
            prompt: "二人[ふたり]は どこで パンを 食[た]べますか。",
            promptId: "Di mana mereka berdua akan makan roti?",
            options: [
              "駅[えき]の パン屋[や]で 食[た]べます。",
              "公園[こうえん]で 食[た]べます。",
              "会社[かいしゃ]の 食堂[しょくどう]で 食[た]べます。",
              "うちで 食[た]べます。"
            ],
            optionsId: [
              "Makan di toko roti stasiun.",
              "Makan di taman.",
              "Makan di kantin kantor.",
              "Makan di rumah."
            ],
            answer: 1,
            quickAnswer: "B: 公園[こうえん]で 食[た]べます (membeli di toko roti stasiun, batal di kantin, sepakat makan di taman).",
            explain: "Jangan tertukar antara tempat membeli (駅の パン屋で 買います) dan tempat makan. Usulan makan di kantin ditolak halus, lalu keduanya sepakat makan di taman (公園で 食べましょう).",
            optionExplains: [
              "Salah: toko roti di stasiun adalah tempat membeli roti, bukan tempat memakannya.",
              "Benar: keduanya menyepakati 「公園で 食べましょう」.",
              "Salah: kantin kantor ditolak dengan 「食堂は ちょっと……」.",
              "Salah: rumah tidak disebut dalam dialog."
            ]
          },
          {
            id: "ch6_s3_2",
            mondaiType: "point",
            mondaiLabel: "Soal Poin Kunci (Point)",
            situation: "Seorang pria menanyakan barang apa saja yang dibeli wanita kemarin di toko buku dan department store.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "昨日[きのう] 本屋[ほんや]で 雑誌[ざっし]を 買[か]いましたか。",
                id: "Kemarin apakah Anda membeli majalah di toko buku?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "いいえ、雑誌[ざっし]は 買[か]いませんでした。日本語[にほんご]の 辞書[じしょ]を 買[か]いました。",
                id: "Tidak, saya tidak membeli majalah. Saya membeli kamus bahasa Jepang."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "そうですか。CDも 買[か]いましたか。",
                id: "Begitu ya. Apakah membeli CD juga?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "いいえ、CDは デパートで 買[か]いました。",
                id: "Tidak, CD saya beli di department store."
              }
            ],
            prompt: "女[おんな]の 人[ひと]は 本屋[ほんや]で 何[なに]を 買[か]いましたか。",
            promptId: "Apa yang dibeli wanita tersebut di toko buku?",
            options: [
              "雑誌[ざっし]を 買[か]いました。",
              "CDを 買[か]いました。",
              "新聞[しんぶん]を 買[か]いました。",
              "日本語[にほんご]の 辞書[じしょ]を 買[か]いました。"
            ],
            optionsId: [
              "Membeli majalah.",
              "Membeli CD.",
              "Membeli koran.",
              "Membeli kamus bahasa Jepang."
            ],
            answer: 3,
            quickAnswer: "D: 日本語[にほんご]の 辞書[じしょ]を 買[か]いました (majalah tidak dibeli; CD dibeli di department store).",
            explain: "Perhatikan koreksi objek dan tempat: majalah disangkal (買いませんでした), CD dibeli di department store (デパートで), sehingga barang yang dibeli di toko buku (本屋で) adalah kamus bahasa Jepang.",
            optionExplains: [
              "Salah: wanita menyangkal membeli majalah (雑誌は 買いませんでした).",
              "Salah: CD dibeli di department store, bukan di toko buku.",
              "Salah: koran tidak disebut dalam percakapan.",
              "Benar: wanita berkata 「日本語の 辞書を 買いました」 untuk pembelian di toko buku."
            ]
          },
          {
            id: "ch6_s3_3",
            mondaiType: "quick_response",
            mondaiLabel: "Soal Respons Cepat (Quick Response)",
            situation: "Seorang rekan pria mengajak Anda menonton film besok malam, tetapi Anda tidak bisa.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "あしたの 夜[よる]、いっしょに 映画[えいが]を 見[み]ませんか。",
                id: "Besok malam, maukah menonton film bersama?"
              }
            ],
            prompt: "男[おとこ]の 人[ひと]の 言葉[ことば]に どう 答[こた]えますか。",
            promptId: "Bagaimana cara menjawab ucapan pria tersebut?",
            options: [
              "すみません、あしたの 夜[よる]は ちょっと……。",
              "いいえ、見[み]ましょう。",
              "はい、映画[えいが]を 聞[き]きません。",
              "すみません、昨日[きのう] 見[み]ました。"
            ],
            optionsId: [
              "Maaf, besok malam agak (tidak bisa)...",
              "Tidak, ayo tonton.",
              "Ya, tidak mendengarkan film.",
              "Maaf, kemarin sudah menonton."
            ],
            answer: 0,
            quickAnswer: "A: すみません、あしたの 夜[よる]は ちょっと…… (penolakan halus atas ajakan).",
            explain: "Untuk menolak ajakan 「～ませんか」 secara sopan dan alami dalam bahasa Jepang, gunakan 「すみません、[waktu]は ちょっと……」.",
            optionExplains: [
              "Benar: cara baku menolak ajakan secara halus tanpa mengatakan 「いいえ」 secara langsung.",
              "Salah: 「いいえ」 bertentangan dengan ajakan 「見ましょう」.",
              "Salah: kata kerja untuk film adalah 見ます, bukan 聞きます, dan bertentangan dengan 「はい」.",
              "Salah: ajakan besok menonton bersama tidak logis ditolak hanya dengan 「昨日 見ました」."
            ]
          },
          {
            id: "ch6_s3_4",
            mondaiType: "nuance",
            mondaiLabel: "Soal Pemahaman Nuansa (Nuance)",
            situation: "Tanaka dan Sato bernegosiasi menentukan jadwal bermain tenis akhir pekan ini.",
            audioLines: [
              {
                speaker: "田中[たなか]",
                gender: "male",
                slot: 0,
                jp: "佐藤[さとう]さん、土曜日[どようび] いっしょに テニスを しませんか。",
                id: "Sato-san, hari Sabtu maukah bermain tenis bersama?"
              },
              {
                speaker: "佐藤[さとう]",
                gender: "female",
                slot: 1,
                jp: "土曜日[どようび]ですか。午前[ごぜん]は ちょっと……。午後[ごご] しますか。",
                id: "Hari Sabtu ya? Paginya agak (tidak bisa)... Apakah kita main siang?"
              },
              {
                speaker: "田中[たなか]",
                gender: "male",
                slot: 0,
                jp: "すみません、午後[ごご]は 友達[ともだち]と 会[あ]います。じゃ、日曜日[にちようび]の 午前[ごぜん]に しませんか。",
                id: "Maaf, siang saya bertemu teman. Kalau begitu, maukah Minggu pagi?"
              },
              {
                speaker: "佐藤[さとう]",
                gender: "female",
                slot: 1,
                jp: "ええ、日曜日[にちようび]の 午前[ごぜん]は いいですね。しましょう。",
                id: "Ya, Minggu pagi bagus sekali. Ayo kita main."
              }
            ],
            prompt: "二人[ふたり]は いつ テニスを しますか。",
            promptId: "Kapan mereka berdua akan bermain tenis?",
            options: [
              "土曜日[どようび]の 午前[ごぜん]に します。",
              "土曜日[どようび]の 午後[ごご]に します。",
              "日曜日[にちようび]の 午前[ごぜん]に します。",
              "日曜日[にちようび]の 午後[ごご]に します。"
            ],
            optionsId: [
              "Bermain pada Sabtu pagi.",
              "Bermain pada Sabtu siang.",
              "Bermain pada Minggu pagi.",
              "Bermain pada Minggu siang."
            ],
            answer: 2,
            quickAnswer: "C: 日曜日[にちようび]の 午前[ごぜん]に します (Sabtu pagi dan Sabtu siang masing-masing berhalangan).",
            explain: "Sabtu pagi ditolak Sato, lalu Sabtu siang ditolak Tanaka karena ada janji bertemu teman. Akhirnya keduanya menyetujui usulan terakhir, yaitu Minggu pagi (日曜日の 午前).",
            optionExplains: [
              "Salah: Sabtu pagi ditolak Sato dengan 「午前は ちょっと……」.",
              "Salah: Sabtu siang tidak bisa karena Tanaka bertemu teman.",
              "Benar: Sato menyetujui jadwal Minggu pagi dengan 「ええ、日曜日の 午前は いいですね。しましょう」.",
              "Salah: Minggu siang tidak disebut dalam dialog."
            ]
          }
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
    ],
    extraSessions: [
      {
        session: 2,
        label: "Situasi Sehari-hari / Kerja",
        title: "Alat Kerja, Pinjam-Meminjam, & Hadiah di Kantor",
        grammarFocus: "Alat/bahasa で, Orang に かします/かります/あげます/もらいます, もう Vましたか",
        questions: [
          {
            id: "ch7_s2_1",
            mondaiType: "task",
            mondaiLabel: "Soal Tugas (Task)",
            situation: "Yamada menanyakan perkembangan makan siang dan penulisan laporan kepada Santos di kantor.",
            audioLines: [
              {
                speaker: "山田[やまだ]",
                gender: "female",
                slot: 0,
                jp: "サントスさん、もう 昼[ひる]ごはんを 食[た]べましたか。",
                id: "Santos-san, apakah sudah makan siang?"
              },
              {
                speaker: "サントス",
                gender: "male",
                slot: 1,
                jp: "いいえ、まだです。これから 食[た]べます。",
                id: "Belum. Saya akan makan sebentar lagi."
              },
              {
                speaker: "山田[やまだ]",
                gender: "female",
                slot: 0,
                jp: "そうですか。あ、レポートは もう ボールペンで 書[か]きましたか。",
                id: "Begitu ya. Oh, apakah laporannya sudah ditulis dengan pulpen?"
              },
              {
                speaker: "サントス",
                gender: "male",
                slot: 1,
                jp: "いいえ、パソコンで 書[か]きました。",
                id: "Bukan, saya menulisnya dengan komputer."
              }
            ],
            prompt: "サントスさんは 何[なに]で レポートを 書[か]きましたか。",
            promptId: "Dengan apa Santos-san menulis laporan?",
            options: [
              "ボールペンで 書[か]きました。",
              "パソコンで 書[か]きました。",
              "えんぴつで 書[か]きました。",
              "ファクスで 書[か]きました。"
            ],
            optionsId: [
              "Menulis dengan pulpen.",
              "Menulis dengan komputer.",
              "Menulis dengan pensil.",
              "Menulis dengan faks."
            ],
            answer: 1,
            quickAnswer: "B: パソコンで 書[か]きました (bukan dengan pulpen).",
            explain: "Partikel で digunakan untuk menyatakan alat atau sarana. Saat Yamada bertanya apakah laporan ditulis dengan pulpen (ボールペンで), Santos menyangkal dan menjawab menulisnya dengan komputer (パソコンで 書きました).",
            optionExplains: [
              "Salah: Santos menyangkal menulis dengan pulpen dengan 「いいえ」.",
              "Benar: Santos menjelaskan 「パソコンで 書きました」.",
              "Salah: pensil tidak disebutkan dalam percakapan.",
              "Salah: faks tidak disebutkan dalam percakapan."
            ]
          },
          {
            id: "ch7_s2_2",
            mondaiType: "point",
            mondaiLabel: "Soal Poin Kunci (Point)",
            situation: "Rao dan Hayashi berbincang tentang hadiah yang diterima dan diberikan kepada anggota keluarga.",
            audioLines: [
              {
                speaker: "ラオ",
                gender: "male",
                slot: 0,
                jp: "林[はやし]さん、その シャツ、だれに もらいましたか。",
                id: "Hayashi-san, kemeja itu Anda terima dari siapa?"
              },
              {
                speaker: "林[はやし]",
                gender: "female",
                slot: 1,
                jp: "母[はは]に もらいました。誕生日[たんじょうび]の プレゼントです。",
                id: "Saya menerimanya dari ibu. Hadiah ulang tahun."
              },
              {
                speaker: "ラオ",
                gender: "male",
                slot: 0,
                jp: "そうですか。わたしは 昨日[きのう]、妹[いもうと]に 花[はな]を あげました。",
                id: "Begitu ya. Kalau saya kemarin memberi bunga kepada adik perempuan."
              },
              {
                speaker: "林[はやし]",
                gender: "female",
                slot: 1,
                jp: "へえ、お父[とう]さんには 何[なに]を あげましたか。",
                id: "Wah, kalau kepada ayah memberi apa?"
              },
              {
                speaker: "ラオ",
                gender: "male",
                slot: 0,
                jp: "父[ちち]には 本[ほん]を あげました。",
                id: "Kepada ayah saya memberi buku."
              }
            ],
            prompt: "ラオさんは 妹[いもうと]に 何[なに]を あげましたか。",
            promptId: "Apa yang diberikan Rao-san kepada adik perempuannya?",
            options: [
              "シャツを あげました。",
              "本[ほん]を あげました。",
              "時計[とけい]を あげました。",
              "花[はな]を あげました。"
            ],
            optionsId: [
              "Memberi kemeja.",
              "Memberi buku.",
              "Memberi jam tangan.",
              "Memberi bunga."
            ],
            answer: 3,
            quickAnswer: "D: 花[はな]を あげました (kemeja diterima Hayashi dari ibu; buku diberikan Rao kepada ayah).",
            explain: "Perhatikan penerima hadiah yang ditanyakan: adik perempuan (妹). Rao memberi bunga kepada adik perempuannya dan memberi buku kepada ayahnya.",
            optionExplains: [
              "Salah: kemeja adalah barang yang diterima Hayashi dari ibunya.",
              "Salah: buku diberikan Rao kepada ayahnya (父には 本を あげました).",
              "Salah: jam tangan tidak disebutkan dalam dialog.",
              "Benar: Rao mengatakan 「妹に 花を あげました」."
            ]
          },
          {
            id: "ch7_s2_3",
            mondaiType: "quick_response",
            mondaiLabel: "Soal Respons Cepat (Quick Response)",
            situation: "Seorang teman wanita bertanya kepada siapa Anda belajar bahasa Jepang.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "だれに 日本語[にほんご]を 習[なら]いますか。",
                id: "Anda belajar bahasa Jepang kepada siapa?"
              }
            ],
            prompt: "女[おんな]の 人[ひと]の 質問[しつもん]に どう 答[こた]えますか。",
            promptId: "Bagaimana cara menjawab pertanyaan wanita tersebut?",
            options: [
              "ワット先生[せんせい]に 習[なら]います。",
              "ワット先生[せんせい]を 習[なら]います。",
              "ワット先生[せんせい]に 教[おし]えました。",
              "はい、日本[にほん]で 習[なら]います。"
            ],
            optionsId: [
              "Belajar kepada Guru Watt.",
              "Belajar (partikel salah) Guru Watt.",
              "Mengajar kepada Guru Watt.",
              "Ya, belajar di Jepang."
            ],
            answer: 0,
            quickAnswer: "A: ワット先生[せんせい]に 習[なら]います (sumber ilmu memakai partikel に).",
            explain: "Kata kerja 「習います」 (belajar dari/kepada) menggunakan partikel 「に」 untuk menandai orang yang mengajarinya, sedangkan bahasa yang dipelajari memakai 「を」. Pertanyaan kata tanya 「だれ」 juga tidak dijawab 「はい」.",
            optionExplains: [
              "Benar: pola tepat 「[Orang] に 習います」 dan langsung menjawab 「だれに」.",
              "Salah: partikel untuk orang pada kata kerja 習います seharusnya 「に」, bukan 「を」.",
              "Salah: 教えました berarti mengajar (kebalikan dari belajar/習います).",
              "Salah: pertanyaan 「だれに」 menanyakan orang, bukan tempat, dan tidak dijawab 「はい」."
            ]
          },
          {
            id: "ch7_s2_4",
            mondaiType: "nuance",
            mondaiLabel: "Soal Pemahaman Nuansa (Nuance)",
            situation: "Dua rekan berbincang tentang dari siapa tiket film dan CD diperoleh atau dipinjam.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "その 映画[えいが]の チケット、佐藤[さとう]さんに もらいましたか。",
                id: "Tiket film itu, apakah Anda menerimanya dari Sato-san?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "いいえ、佐藤[さとう]さんじゃありません。田中[たなか]さんに もらいました。",
                id: "Bukan, bukan dari Sato-san. Saya menerimanya dari Tanaka-san."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "そうですか。じゃ、その CDも 田中[たなか]さんに 借[か]りましたか。",
                id: "Begitu ya. Kalau begitu, apakah CD itu juga Anda pinjam dari Tanaka-san?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "いいえ、CDは 佐藤[さとう]さんに 借[か]りました。",
                id: "Tidak, kalau CD saya pinjam dari Sato-san."
              }
            ],
            prompt: "女[おんな]の 人[ひと]は だれに CDを 借[か]りましたか。",
            promptId: "Dari siapa wanita tersebut meminjam CD?",
            options: [
              "田中[たなか]さんに 借[か]りました。",
              "男[おとこ]の 人[ひと]に 借[か]りました。",
              "佐藤[さとう]さんに 借[か]りました。",
              "山田[やまだ]さんに 借[か]りました。"
            ],
            optionsId: [
              "Meminjam dari Tanaka-san.",
              "Meminjam dari pria tersebut.",
              "Meminjam dari Sato-san.",
              "Meminjam dari Yamada-san."
            ],
            answer: 2,
            quickAnswer: "C: 佐藤[さとう]さんに 借[か]りました (tiket dari Tanaka-san, sedangkan CD dipinjam dari Sato-san).",
            explain: "Perhatikan dua benda dan dua orang yang berbeda: tiket diterima dari Tanaka-san (もらいました), sedangkan CD dipinjam dari Sato-san (借りました).",
            optionExplains: [
              "Salah: Tanaka-san adalah orang yang memberi tiket film, bukan yang meminjamkan CD.",
              "Salah: pria lawan bicara hanya bertanya, bukan pemilik CD.",
              "Benar: wanita menjawab 「CDは 佐藤さんに 借りました」.",
              "Salah: Yamada-san tidak disebutkan dalam percakapan."
            ]
          }
        ]
      },
      {
        session: 3,
        label: "Tantangan Gaya Ujian",
        title: "Latihan Ujian: Arah Pemberi-Penerima (に) & Status もう／まだ",
        grammarFocus: "Pengecoh arah あげます vs もらいます・かします vs かります, dan pasangan もう／まだ",
        questions: [
          {
            id: "ch7_s3_1",
            mondaiType: "task",
            mondaiLabel: "Soal Tugas (Task)",
            situation: "Miller menanyakan kepada Kimura apakah tugas mengirim faks dan membeli oleh-oleh sudah selesai dilakukan.",
            audioLines: [
              {
                speaker: "ミラー",
                gender: "male",
                slot: 0,
                jp: "木村[きむら]さん、もう 鈴木[すずき]さんに ファクスを 送[おく]りましたか。",
                id: "Kimura-san, apakah sudah mengirim faks kepada Suzuki-san?"
              },
              {
                speaker: "木村[きむら]",
                gender: "female",
                slot: 1,
                jp: "いいえ、まだです。これから 送[おく]ります。",
                id: "Belum. Saya akan mengirimnya sekarang."
              },
              {
                speaker: "ミラー",
                gender: "male",
                slot: 0,
                jp: "そうですか。じゃ、おみやげは もう 買[か]いましたか。",
                id: "Begitu ya. Kalau begitu, apakah oleh-olehnya sudah dibeli?"
              },
              {
                speaker: "木村[きむら]",
                gender: "female",
                slot: 1,
                jp: "ええ、もう 買[か]いました。昨日[きのう] デパートで チョコレートを 買[か]いました。",
                id: "Ya, sudah beli. Kemarin saya membeli cokelat di department store."
              }
            ],
            prompt: "木村[きむら]さんは これから 何[なに]を しますか。",
            promptId: "Apa yang akan dilakukan Kimura-san setelah ini?",
            options: [
              "デパートで おみやげを 買[か]います。",
              "鈴木[すずき]さんに チョコレートを あげます。",
              "鈴木[すずき]さんに 電話[でんわ]を かけます。",
              "鈴木[すずき]さんに ファクスを 送[おく]ります。"
            ],
            optionsId: [
              "Membeli oleh-oleh di department store.",
              "Memberi cokelat kepada Suzuki-san.",
              "Menelepon Suzuki-san.",
              "Mengirim faks kepada Suzuki-san."
            ],
            answer: 3,
            quickAnswer: "D: 鈴木[すずき]さんに ファクスを 送[おく]ります (oleh-oleh sudah dibeli kemarin; faks belum dikirim).",
            explain: "Kata 「まだです。これから ～ます」 menandakan hal yang belum dilakukan dan akan dikerjakan setelah ini. Oleh-oleh sudah dibeli kemarin, sedangkan mengirim faks kepada Suzuki-san belum dilakukan.",
            optionExplains: [
              "Salah: oleh-oleh (cokelat) sudah dibeli kemarin di department store.",
              "Salah: memberi cokelat kepada Suzuki-san tidak disebutkan.",
              "Salah: telepon tidak disebut dalam percakapan.",
              "Benar: Kimura menjawab 「いいえ、まだです。これから 送ります」 terkait faks untuk Suzuki-san."
            ]
          },
          {
            id: "ch7_s3_2",
            mondaiType: "point",
            mondaiLabel: "Soal Poin Kunci (Point)",
            situation: "Seorang wanita bertanya arti beberapa ungkapan salam dalam bahasa Inggris kepada seorang pria.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "「ありがとう」は 英語[えいご]で 何[なん]ですか。",
                id: "'Arigatou' dalam bahasa Inggris apa?"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "「サンキュー」です。",
                id: "'Thank you'."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "じゃ、「おやすみなさい」は 英語[えいご]で 何[なん]ですか。",
                id: "Kalau begitu, 'oyasuminasai' dalam bahasa Inggris apa?"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "「グッドナイト」です。",
                id: "'Good night'."
              }
            ],
            prompt: "「おやすみなさい」は 英語[えいご]で 何[なん]ですか。",
            promptId: "Apa bahasa Inggris dari 'oyasuminasai' menurut dialog?",
            options: [
              "「サンキュー」です。",
              "「グッドナイト」です。",
              "「グッバイ」です。",
              "「ハロー」です。"
            ],
            optionsId: [
              "'Thank you'.",
              "'Good night'.",
              "'Goodbye'.",
              "'Hello'."
            ],
            answer: 1,
            quickAnswer: "B: 「グッドナイト」です (「ありがとう」 adalah 「サンキュー」).",
            explain: "Pola 「[Kata] は [Bahasa] で なんですか」 digunakan untuk menanyakan padanan kata dalam bahasa tertentu. Pastikan mencocokkan ungkapan kedua yang ditanyakan pada soal, yakni 「おやすみなさい」.",
            optionExplains: [
              "Salah: 「サンキュー」 adalah padanan untuk 「ありがとう」.",
              "Benar: pria tersebut menjawab langsung 「グッドナイト」です.",
              "Salah: 「グッバイ」 tidak disebut dalam dialog.",
              "Salah: 「ハロー」 tidak disebut dalam dialog."
            ]
          },
          {
            id: "ch7_s3_3",
            mondaiType: "quick_response",
            mondaiLabel: "Soal Respons Cepat (Quick Response)",
            situation: "Seorang wanita menanyakan apakah Anda sudah membaca koran pagi ini, dan Anda sudah membacanya.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "もう 今朝[けさ]の 新聞[しんぶん]を 読[よ]みましたか。",
                id: "Apakah sudah membaca koran pagi ini?"
              }
            ],
            prompt: "女[おんな]の 人[ひと]の 質問[しつもん]に どう 答[こた]えますか。",
            promptId: "Bagaimana cara menjawab pertanyaan wanita tersebut?",
            options: [
              "はい、まだです。",
              "いいえ、もう 読[よ]みました。",
              "はい、もう 読[よ]みました。",
              "いいえ、読[よ]みました。"
            ],
            optionsId: [
              "Ya, belum.",
              "Tidak, sudah membaca.",
              "Ya, sudah membaca.",
              "Tidak, sudah membaca."
            ],
            answer: 2,
            quickAnswer: "C: はい、もう 読[よ]みました (jawaban positif baku untuk 「もう Vましたか」).",
            explain: "Pasangan jawaban positif untuk 「もう V-ましたか」 adalah 「はい、もう V-ました」. Jangan mencampur 「はい」 dengan 「まだです」, atau 「いいえ」 dengan bentuk lampau positif 「読みました」.",
            optionExplains: [
              "Salah: 「はい」 tidak boleh dipasangkan dengan 「まだです」.",
              "Salah: 「いいえ」 tidak boleh dipasangkan dengan 「もう 読みました」.",
              "Benar: struktur lengkap dan alami untuk menyatakan sudah melakukan sesuatu.",
              "Salah: 「いいえ」 bertentangan dengan kalimat positif 「読みました」."
            ]
          },
          {
            id: "ch7_s3_4",
            mondaiType: "nuance",
            mondaiLabel: "Soal Pemahaman Nuansa (Nuance)",
            situation: "Dua orang saling bercerita tentang hadiah yang diterima dan diberikan kepada saudara kandung.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "去年[きょねん]、わたしは 姉[あね]に かさを もらいました。",
                id: "Tahun lalu, saya menerima payung dari kakak perempuan saya."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "そうですか。わたしは 先月[せんげつ]、妹[いもうと]に かさを あげました。",
                id: "Begitu ya. Kalau saya bulan lalu memberi payung kepada adik perempuan saya."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "へえ、弟[おとうと]さんには 何[なに]を あげましたか。",
                id: "Wah, kalau kepada adik laki-laki Anda memberi apa?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "弟[おとうと]には ネクタイを あげました。",
                id: "Kepada adik laki-laki saya memberi dasi."
              }
            ],
            prompt: "女[おんな]の 人[ひと]は 妹[いもうと]に 何[なに]を あげましたか。",
            promptId: "Apa yang diberikan wanita tersebut kepada adik perempuannya?",
            options: [
              "かさを あげました。",
              "ネクタイを あげました。",
              "かさを もらいました。",
              "ネクタイを もらいました。"
            ],
            optionsId: [
              "Memberi payung.",
              "Memberi dasi.",
              "Menerima payung.",
              "Menerima dasi."
            ],
            answer: 0,
            quickAnswer: "A: かさを あげました (yang menerima payung adalah pria dari kakaknya; wanita memberi payung kepada adiknya).",
            explain: "Waspadai perbedaan arah 「もらいます」 (menerima) dan 「あげます」 (memberi), serta perbedaan saudara: wanita memberi payung kepada adik perempuannya (妹に かさを あげました) dan memberi dasi kepada adik laki-lakinya.",
            optionExplains: [
              "Benar: wanita menyatakan 「先月、妹に かさを あげました」.",
              "Salah: dasi diberikan kepada adik laki-laki (弟), bukan adik perempuan.",
              "Salah: yang menerima payung adalah pria dari kakak perempuannya.",
              "Salah: menerima dasi tidak terjadi dalam percakapan."
            ]
          }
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
    ],
    extraSessions: [
      {
        session: 2,
        label: "Situasi Sehari-hari / Kerja",
        title: "Membahas Tempat Tinggal, Pekerjaan, & Barang Sehari-hari",
        grammarFocus: "Kata sifat-い & な, とても / あまり～ない, どんな N, S1 が、S2",
        questions: [
          {
            id: "ch8_s2_1",
            mondaiType: "task",
            mondaiLabel: "Soal Tugas (Task)",
            situation: "Yamada bertanya kepada Watt mengenai pekerjaan barunya di Universitas Sakura.",
            audioLines: [
              {
                speaker: "山田[やまだ]",
                gender: "female",
                slot: 0,
                jp: "ワットさん、桜大学[さくらだいがく]の 仕事[しごと]は どうですか。",
                id: "Watt-san, bagaimana pekerjaan di Universitas Sakura?"
              },
              {
                speaker: "ワット",
                gender: "male",
                slot: 1,
                jp: "とても おもしろいです。学生[がくせい]も みんな 親切[しんせつ]です。",
                id: "Sangat menarik. Para mahasiswa juga semuanya ramah."
              },
              {
                speaker: "山田[やまだ]",
                gender: "female",
                slot: 0,
                jp: "そうですか。忙[いそが]しいですか。",
                id: "Begitu ya. Apakah sibuk?"
              },
              {
                speaker: "ワット",
                gender: "male",
                slot: 1,
                jp: "ええ、ちょっと 忙[いそが]しいです。でも、楽[たの]しいです。",
                id: "Ya, agak sibuk. Tetapi, menyenangkan."
              }
            ],
            prompt: "ワットさんの 仕事[しごと]は どうですか。",
            promptId: "Bagaimana pekerjaan Watt-san?",
            options: [
              "あまり おもしろくないです。",
              "とても ひまです。",
              "ちょっと 忙[いそが]しいですが、楽[たの]しいです。",
              "あまり 楽[たの]しくないです。"
            ],
            optionsId: [
              "Tidak terlalu menarik.",
              "Sangat senggang.",
              "Agak sibuk, tetapi menyenangkan.",
              "Tidak terlalu menyenangkan."
            ],
            answer: 2,
            quickAnswer: "C: ちょっと 忙[いそが]しいですが、楽[たの]しいです (menggabungkan dua sifat kontras dengan が).",
            explain: "Partikel 「が」 di tengah kalimat menggabungkan dua pernyataan yang berlawanan (agak sibuk, tetapi menyenangkan). Watt juga menyebut pekerjaannya sangat menarik (とても おもしろい).",
            optionExplains: [
              "Salah: Watt justru menyebut pekerjaannya sangat menarik.",
              "Salah: Watt mengatakan pekerjaannya agak sibuk (ちょっと 忙しい), bukan senggang.",
              "Benar: merangkum tepat ucapan Watt 「ちょっと 忙しいです。でも、楽しいです」.",
              "Salah: Watt menyatakan pekerjaannya menyenangkan."
            ]
          },
          {
            id: "ch8_s2_2",
            mondaiType: "point",
            mondaiLabel: "Soal Poin Kunci (Point)",
            situation: "Seorang pelanggan wanita memilih kamera di toko elektronik.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "すみません、この 白[しろ]い カメラは いくらですか。",
                id: "Permisi, kamera putih ini berapa harganya?"
              },
              {
                speaker: "店員[てんいん]",
                gender: "male",
                slot: 1,
                jp: "35,000円[えん]です。新[あたら]しい カメラですよ。",
                id: "35.000 yen. Ini kamera baru lho."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "そうですか。ちょっと 高[たか]いですね。あの 青[あお]い カメラは どうですか。",
                id: "Begitu ya. Agak mahal ya. Bagaimana dengan kamera biru yang itu?"
              },
              {
                speaker: "店員[てんいん]",
                gender: "male",
                slot: 1,
                jp: "あれは 古[ふる]いですが、安[やす]いです。18,000円[えん]です。",
                id: "Yang itu lama, tetapi murah. Harganya 18.000 yen."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "じゃ、あの 青[あお]い カメラを 買[か]います。",
                id: "Kalau begitu, saya beli kamera biru yang itu."
              }
            ],
            prompt: "女[おんな]の 人[ひと]は どんな カメラを 買[か]いますか。",
            promptId: "Kamera yang seperti apa yang dibeli wanita tersebut?",
            options: [
              "古[ふる]いですが、安[やす]い カメラです。",
              "新[あたら]しい 白[しろ]い カメラです。",
              "35,000円[えん]の カメラです。",
              "高[たか]い 青[あお]い カメラです。"
            ],
            optionsId: [
              "Kamera yang lama, tetapi murah.",
              "Kamera putih yang baru.",
              "Kamera seharga 35.000 yen.",
              "Kamera biru yang mahal."
            ],
            answer: 0,
            quickAnswer: "A: 古[ふる]いですが、安[やす]い カメラです (kamera putih baru terlalu mahal, jadi memilih kamera biru yang murah).",
            explain: "Pelanggan merasa kamera putih (35.000 yen) agak mahal, lalu memilih kamera biru seharga 18.000 yen yang dideskripsikan pegawai sebagai lama tetapi murah (古いですが、安いです).",
            optionExplains: [
              "Benar: kamera biru yang dipilih bersifat 「古いですが、安い」.",
              "Salah: kamera putih baru batal dibeli karena dirasa mahal.",
              "Salah: 35.000 yen adalah harga kamera putih yang tidak jadi dibeli.",
              "Salah: kamera biru justru murah (18.000 yen), bukan mahal."
            ]
          },
          {
            id: "ch8_s2_3",
            mondaiType: "quick_response",
            mondaiLabel: "Soal Respons Cepat (Quick Response)",
            situation: "Seorang rekan kerja pria menanyakan pendapat Anda tentang masakan Jepang.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "日本[にほん]の 料理[りょうり]は どうですか。",
                id: "Bagaimana masakan Jepang?"
              }
            ],
            prompt: "男[おとこ]の 人[ひと]の 質問[しつもん]に どう 答[こた]えますか。",
            promptId: "Bagaimana cara menjawab pertanyaan pria tersebut?",
            options: [
              "はい、とても おいしいです。",
              "とても おいしいですが、ちょっと 高[たか]いです。",
              "いいえ、あまり おいしいです。",
              "はい、すしを 食[た]べます。"
            ],
            optionsId: [
              "Ya, sangat enak.",
              "Sangat enak, tetapi agak mahal.",
              "Tidak, tidak terlalu enak.",
              "Ya, saya makan sushi."
            ],
            answer: 1,
            quickAnswer: "B: とても おいしいですが、ちょっと 高[たか]いです (pertanyaan 「どうですか」 dijawab langsung tanpa 「はい/いいえ」).",
            explain: "「どうですか」 adalah pertanyaan terbuka yang menanyakan kesan, sehingga tidak dijawab 「はい」 atau 「いいえ」. Selain itu, 「あまり」 harus selalu diikuti bentuk negatif.",
            optionExplains: [
              "Salah: 「どうですか」 tidak dijawab dengan 「はい」.",
              "Benar: langsung memberikan penilaian dengan kata sifat dan kontras 「が」.",
              "Salah: memakai 「いいえ」, dan 「あまり」 tidak diikuti bentuk negatif (seharusnya おいしくないです).",
              "Salah: tidak menjawab kesan tentang masakan Jepang, dan memakai 「はい」."
            ]
          },
          {
            id: "ch8_s2_4",
            mondaiType: "nuance",
            mondaiLabel: "Soal Pemahaman Nuansa (Nuance)",
            situation: "Sato bertanya kepada Karina mengenai kesannya terhadap kota Nara.",
            audioLines: [
              {
                speaker: "佐藤[さとう]",
                gender: "female",
                slot: 0,
                jp: "カリナさん、奈良[なら]は どんな 町[まち]ですか。",
                id: "Karina-san, Nara adalah kota yang seperti apa?"
              },
              {
                speaker: "カリナ",
                gender: "female",
                slot: 1,
                jp: "とても 静[しず]かな 町[まち]です。お寺[てら]も とても きれいです。",
                id: "Kota yang sangat tenang. Kuil-kuilnya juga sangat indah."
              },
              {
                speaker: "佐藤[さとう]",
                gender: "female",
                slot: 0,
                jp: "人[ひと]は どうですか。",
                id: "Bagaimana orang-orangnya?"
              },
              {
                speaker: "カリナ",
                gender: "female",
                slot: 1,
                jp: "みんな とても 親切[しんせつ]です。でも、夜[よる]は あまり にぎやかじゃありません。",
                id: "Semuanya sangat ramah. Tetapi, malam harinya tidak terlalu ramai."
              }
            ],
            prompt: "奈良[なら]の 夜[よる]は どうですか。",
            promptId: "Bagaimana suasana malam hari di Nara?",
            options: [
              "とても にぎやかです。",
              "あまり 静[しず]かじゃありません。",
              "とても 便利[べんり]です。",
              "あまり にぎやかじゃありません。"
            ],
            optionsId: [
              "Sangat ramai.",
              "Tidak terlalu tenang.",
              "Sangat praktis.",
              "Tidak terlalu ramai."
            ],
            answer: 3,
            quickAnswer: "D: あまり にぎやかじゃありません (kata sifat-な negatif memakai ～じゃありません).",
            explain: "Kata sifat-な seperti 「にぎやか」 dan 「静か」 membentuk kalimat negatif dengan 「～じゃありません」. Karina menyebut kotanya sangat tenang dan pada malam hari tidak terlalu ramai.",
            optionExplains: [
              "Salah: berlawanan dengan ucapan Karina tentang malam hari di Nara.",
              "Salah: kotanya justru sangat tenang (とても 静かな 町).",
              "Salah: kepraktisan (便利) tidak dibahas dalam percakapan.",
              "Benar: Karina mengatakan secara langsung 「夜は あまり にぎやかじゃありません」."
            ]
          }
        ]
      },
      {
        session: 3,
        label: "Tantangan Gaya Ujian",
        title: "Latihan Ujian: Bentuk Negatif Kata Sifat & Pengecoh あまり",
        grammarFocus: "Negatif ～くない / よくない / ～じゃありません, pasangan wajib あまり～ない, penanya どの・どれ",
        questions: [
          {
            id: "ch8_s3_1",
            mondaiType: "task",
            mondaiLabel: "Soal Tugas (Task)",
            situation: "Seorang wanita menanyakan perbandingan dua hotel kepada seorang pria.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "「さくらホテル」は どうですか。便利[べんり]ですか。",
                id: "Bagaimana 'Sakura Hotel'? Apakah praktis?"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "ええ、とても 便利[べんり]です。部屋[へや]も きれいです。でも、とても 高[たか]いです。",
                id: "Ya, sangat praktis. Kamarnya juga bersih. Tetapi, sangat mahal."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "そうですか。じゃ、「富士[ふじ]ホテル」は どうですか。",
                id: "Begitu ya. Kalau begitu, bagaimana 'Fuji Hotel'?"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "部屋[へや]は あまり きれいじゃありませんが、安[やす]いです。そして、静[しず]かです。",
                id: "Kamarnya tidak terlalu bersih, tetapi murah. Lalu, tenang juga."
              }
            ],
            prompt: "「富士[ふじ]ホテル」は どんな ホテルですか。",
            promptId: "'Fuji Hotel' adalah hotel yang seperti apa?",
            options: [
              "あまり きれいじゃありませんが、安[やす]い ホテルです。",
              "とても きれいですが、高[たか]い ホテルです。",
              "あまり 静[しず]かじゃありませんが、便利[べんり]な ホテルです。",
              "高[たか]いですが、あまり 便利[べんり]じゃない ホテルです。"
            ],
            optionsId: [
              "Hotel yang tidak terlalu bersih, tetapi murah.",
              "Hotel yang sangat bersih, tetapi mahal.",
              "Hotel yang tidak terlalu tenang, tetapi praktis.",
              "Hotel yang mahal, tetapi tidak terlalu praktis."
            ],
            answer: 0,
            quickAnswer: "A: あまり きれいじゃありませんが、安[やす]い ホテルです (jangan tertukar dengan Sakura Hotel).",
            explain: "Perhatikan hotel yang ditanyakan: Fuji Hotel (富士ホテル). Sakura Hotel praktis, bersih, dan mahal, sedangkan Fuji Hotel tidak terlalu bersih tetapi murah dan tenang.",
            optionExplains: [
              "Benar: sesuai dengan deskripsi Fuji Hotel oleh pria tersebut.",
              "Salah: deskripsi tersebut adalah ciri-ciri Sakura Hotel.",
              "Salah: Fuji Hotel justru tenang (静かです), dan kepraktisan dibahas untuk Sakura Hotel.",
              "Salah: Fuji Hotel bersifat murah (安い), bukan mahal."
            ]
          },
          {
            id: "ch8_s3_2",
            mondaiType: "point",
            mondaiLabel: "Soal Poin Kunci (Point)",
            situation: "Tanaka menanyakan kesan Lee tentang buku bahasa Jepang yang sedang dibacanya.",
            audioLines: [
              {
                speaker: "田中[たなか]",
                gender: "male",
                slot: 0,
                jp: "リーさん、その 日本語[にほんご]の 本[ほん]は どうですか。難[むずか]しいですか。",
                id: "Lee-san, bagaimana buku bahasa Jepang itu? Apakah sulit?"
              },
              {
                speaker: "リー",
                gender: "female",
                slot: 1,
                jp: "漢字[かんじ]は ちょっと 難[むずか]しいですが、とても おもしろいです。",
                id: "Kanjinya agak sulit, tetapi sangat menarik."
              },
              {
                speaker: "田中[たなか]",
                gender: "male",
                slot: 0,
                jp: "そうですか。新[あたら]しい 本[ほん]ですか。",
                id: "Begitu ya. Apakah buku baru?"
              },
              {
                speaker: "リー",
                gender: "female",
                slot: 1,
                jp: "いいえ、新[あたら]しくないです。古[ふる]い 本[ほん]です。",
                id: "Bukan, tidak baru. Ini buku lama."
              }
            ],
            prompt: "その 日本語[にほんご]の 本[ほん]は どんな 本[ほん]ですか。",
            promptId: "Buku bahasa Jepang itu adalah buku yang seperti apa?",
            options: [
              "新[あたら]しいですが、あまり おもしろくない 本[ほん]です。",
              "易[やさ]しいですが、古[ふる]い 本[ほん]です。",
              "古[ふる]いですが、とても おもしろい 本[ほん]です。",
              "とても 難[むずか]しいですが、新[あたら]しい 本[ほん]です。"
            ],
            optionsId: [
              "Buku yang baru, tetapi tidak terlalu menarik.",
              "Buku yang mudah, tetapi lama.",
              "Buku yang lama, tetapi sangat menarik.",
              "Buku yang sangat sulit, tetapi baru."
            ],
            answer: 2,
            quickAnswer: "C: 古[ふる]いですが、とても おもしろい 本[ほん]です (tidak baru = lama; kanjinya agak sulit, tapi sangat menarik).",
            explain: "Lee menyangkal 「新しい」 dengan bentuk negatif kata sifat-い 「新しくないです」 dan menegaskan bahwa itu buku lama (古い 本). Meskipun kanjinya agak sulit, buku itu sangat menarik.",
            optionExplains: [
              "Salah: buku itu tidak baru dan sangat menarik.",
              "Salah: kanjinya agak sulit, bukan mudah (易しい).",
              "Benar: menggabungkan fakta bahwa buku tersebut lama tetapi sangat menarik.",
              "Salah: buku tersebut bukan buku baru."
            ]
          },
          {
            id: "ch8_s3_3",
            mondaiType: "quick_response",
            mondaiLabel: "Soal Respons Cepat (Quick Response)",
            situation: "Seorang rekan wanita menanyakan apakah laptop baru di kantor bagus.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "新[あたら]しい パソコンは いいですか。",
                id: "Apakah komputer barunya bagus?"
              }
            ],
            prompt: "女[おんな]の 人[ひと]の 質問[しつもん]に どう 答[こた]えますか。",
            promptId: "Bagaimana cara menjawab pertanyaan wanita tersebut?",
            options: [
              "いいえ、あまり いいじゃないです。",
              "いいえ、あまり いくないです。",
              "はい、あまり よくないです。",
              "いいえ、あまり よくないです。"
            ],
            optionsId: [
              "Tidak, tidak terlalu bagus (konjugasi salah).",
              "Tidak, tidak terlalu bagus (konjugasi salah).",
              "Ya, tidak terlalu bagus.",
              "Tidak, tidak terlalu bagus."
            ],
            answer: 3,
            quickAnswer: "D: いいえ、あまり よくないです (bentuk negatif dari いいです adalah よくないです).",
            explain: "Kata sifat 「いいです」 memiliki perubahan tidak beraturan: bentuk negatifnya adalah 「よくないです」 (bukan 「いくないです」 maupun 「いいじゃないです」). Selain itu, 「あまり～ない」 bersifat negatif sehingga dipasangkan dengan 「いいえ」.",
            optionExplains: [
              "Salah: kata sifat-い 「いい」 tidak dinegatifkan dengan 「～じゃないです」.",
              "Salah: perubahan negatif 「いい」 harus memakai pangkal 「よ」, bukan 「い」.",
              "Salah: 「はい」 bertentangan dengan kalimat negatif 「あまり よくないです」.",
              "Benar: memakai konjugasi tepat 「よくないです」 dan pasangan 「いいえ、あまり～」."
            ]
          },
          {
            id: "ch8_s3_4",
            mondaiType: "nuance",
            mondaiLabel: "Soal Pemahaman Nuansa (Nuance)",
            situation: "Dua orang mengidentifikasi tas milik Yamashita di antara beberapa tas di ruang tunggu.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "山下[やました]さんの かばんは どれですか。",
                id: "Tas milik Yamashita-san yang mana?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "あの 大[おお]きい 黒[くろ]い かばんですか。",
                id: "Apakah tas hitam besar yang itu?"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "いいえ、あれじゃありません。あの 小[ちい]さい 赤[あか]い かばんです。",
                id: "Bukan, bukan yang itu. Tas merah kecil yang itu."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "あ、とても すてきな かばんですね。",
                id: "Oh, tas yang sangat bagus ya."
              }
            ],
            prompt: "山下[やました]さんの かばんは どの かばんですか。",
            promptId: "Tas milik Yamashita-san adalah tas yang mana?",
            options: [
              "大[おお]きい 黒[くろ]い かばんです。",
              "小[ちい]さい 赤[あか]い かばんです。",
              "小[ちい]さい 黒[くろ]い かばんです。",
              "大[おお]きい 赤[あか]い かばんです。"
            ],
            optionsId: [
              "Tas hitam yang besar.",
              "Tas merah yang kecil.",
              "Tas hitam yang kecil.",
              "Tas merah yang besar."
            ],
            answer: 1,
            quickAnswer: "B: 小[ちい]さい 赤[あか]い かばんです (tas hitam besar disangkal dengan 「あれじゃありません」).",
            explain: "Perhatikan koreksi ciri fisik benda: tebakan wanita (tas hitam besar) disangkal dengan 「いいえ、あれじゃありません」, lalu pria menyebutkan ciri sebenarnya: kecil dan merah (小さい 赤い かばん).",
            optionExplains: [
              "Salah: tas hitam besar adalah tebakan awal wanita yang disangkal.",
              "Benar: pria menjelaskan 「あの 小さい 赤い かばんです」.",
              "Salah: warnanya merah, bukan hitam.",
              "Salah: ukurannya kecil, bukan besar."
            ]
          }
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
    ],
    extraSessions: [
      {
        session: 2,
        label: "Situasi Sehari-hari / Kerja",
        title: "Hobi, Kemampuan, & Alasan di Lingkungan Kerja",
        grammarFocus: "N が すき/きらい/じょうず/へた/わかります, adverbia tingkat, alasan ～から",
        questions: [
          {
            id: "ch9_s2_1",
            mondaiType: "task",
            mondaiLabel: "Soal Tugas (Task)",
            situation: "Santos dan Sato berbincang mengenai olahraga kesukaan dan aktivitas di hari Minggu.",
            audioLines: [
              {
                speaker: "サントス",
                gender: "male",
                slot: 0,
                jp: "佐藤[さとう]さんは どんな スポーツが 好[す]きですか。",
                id: "Sato-san suka olahraga yang seperti apa?"
              },
              {
                speaker: "佐藤[さとう]",
                gender: "female",
                slot: 1,
                jp: "わたしは テニスが 好[す]きです。でも、あまり 上手[じょうず]じゃありません。",
                id: "Saya suka tenis. Tetapi, tidak terlalu pandai."
              },
              {
                speaker: "サントス",
                gender: "male",
                slot: 0,
                jp: "そうですか。よく テニスを しますか。",
                id: "Begitu ya. Apakah sering bermain tenis?"
              },
              {
                speaker: "佐藤[さとう]",
                gender: "female",
                slot: 1,
                jp: "いいえ、あまり しません。日曜日[にちようび]は いつも アルバイトが ありますから。",
                id: "Tidak, tidak terlalu sering. Karena hari Minggu saya selalu ada kerja paruh waktu."
              }
            ],
            prompt: "佐藤[さとう]さんは どうして あまり テニスを しませんか。",
            promptId: "Mengapa Sato-san tidak terlalu sering bermain tenis?",
            options: [
              "テニスが あまり 好[す]きじゃありませんから。",
              "日曜日[にちようび]は アルバイトが ありますから。",
              "テニスが 全然[ぜんぜん] わかりませんから。",
              "仕事[しごと]が ひまですから。"
            ],
            optionsId: [
              "Karena tidak terlalu suka tenis.",
              "Karena pada hari Minggu ada kerja paruh waktu.",
              "Karena sama sekali tidak mengerti tenis.",
              "Karena pekerjaannya senggang."
            ],
            answer: 1,
            quickAnswer: "B: 日曜日[にちようび]は アルバイトが ありますから (alasan dengan から).",
            explain: "Meskipun Sato suka tenis, ia jarang memainkannya karena pada hari Minggu selalu ada kerja paruh waktu (アルバイトが ありますから).",
            optionExplains: [
              "Salah: Sato justru mengatakan ia suka tenis (テニスが 好きです).",
              "Benar: alasan langsung yang diucapkan Sato dengan partikel 「から」.",
              "Salah: tidak mengerti tenis tidak disebutkan dalam percakapan.",
              "Salah: pekerjaan tidak senggang karena ada kerja paruh waktu."
            ]
          },
          {
            id: "ch9_s2_2",
            mondaiType: "point",
            mondaiLabel: "Soal Poin Kunci (Point)",
            situation: "Kimura bertanya kepada Rao tentang kemampuan bahasa asing dan bahasa Jepangnya.",
            audioLines: [
              {
                speaker: "木村[きむら]",
                gender: "female",
                slot: 0,
                jp: "ラオさんは 英語[えいご]が わかりますか。",
                id: "Rao-san, apakah mengerti bahasa Inggris?"
              },
              {
                speaker: "ラオ",
                gender: "male",
                slot: 1,
                jp: "はい、よく わかります。アメリカで 働[はたら]きましたから。",
                id: "Ya, sangat mengerti. Karena saya pernah bekerja di Amerika."
              },
              {
                speaker: "木村[きむら]",
                gender: "female",
                slot: 0,
                jp: "そうですか。日本語[にほんご]も わかりますか。",
                id: "Begitu ya. Apakah mengerti bahasa Jepang juga?"
              },
              {
                speaker: "ラオ",
                gender: "male",
                slot: 1,
                jp: "ええ、ひらがなと カタカナは だいたい わかりますが、漢字[かんじ]は すこし わかります。",
                id: "Ya, hiragana dan katakana kira-kira mengerti, tetapi kanji mengerti sedikit."
              }
            ],
            prompt: "ラオさんは 何語[なにご]が よく わかりますか。",
            promptId: "Bahasa apa yang sangat dimengerti oleh Rao-san?",
            options: [
              "日本語[にほんご]です。",
              "中国語[ちゅうごくご]です。",
              "タイ語[ご]です。",
              "英語[えいご]です。"
            ],
            optionsId: [
              "Bahasa Jepang.",
              "Bahasa Mandarin.",
              "Bahasa Thai.",
              "Bahasa Inggris."
            ],
            answer: 3,
            quickAnswer: "D: 英語[えいご]です (bahasa Inggris 「よく わかります」, sedangkan bahasa Jepang hiragana/katakana 「だいたい」, kanji 「すこし」).",
            explain: "Perhatikan perbedaan tingkat pemahaman: 「よく わかります」 (sangat mengerti / paham betul) diucapkan Rao untuk bahasa Inggris, bukan bahasa Jepang.",
            optionExplains: [
              "Salah: untuk bahasa Jepang, Rao hanya kira-kira mengerti hiragana/katakana dan sedikit mengerti kanji.",
              "Salah: bahasa Mandarin tidak disebut dalam percakapan.",
              "Salah: bahasa Thai tidak disebut dalam percakapan.",
              "Benar: Rao mengatakan 「はい、よく わかります」 saat ditanya tentang bahasa Inggris."
            ]
          },
          {
            id: "ch9_s2_3",
            mondaiType: "quick_response",
            mondaiLabel: "Soal Respons Cepat (Quick Response)",
            situation: "Seorang rekan pria menanyakan alasan Anda tidak ikut pergi menonton film hari ini.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "どうして 映画[えいが]へ 行[い]きませんか。",
                id: "Kenapa Anda tidak pergi ke bioskop (menonton film)?"
              }
            ],
            prompt: "男[おとこ]の 人[ひと]の 質問[しつもん]に どう 答[こた]えますか。",
            promptId: "Bagaimana cara menjawab pertanyaan pria tersebut?",
            options: [
              "今日[きょう]は 用事[ようじ]が ありますから。",
              "今日[きょう]は 用事[ようじ]を ありますから。",
              "はい、時間[じかん]が ありますから。",
              "映画[えいが]が とても 好[す]きですから。"
            ],
            optionsId: [
              "Karena hari ini ada urusan.",
              "Karena hari ini ada (partikel salah) urusan.",
              "Ya, karena ada waktu.",
              "Karena sangat suka film."
            ],
            answer: 0,
            quickAnswer: "A: 今日[きょう]は 用事[ようじ]が ありますから (menjawab 「どうして」 dengan partikel が + から).",
            explain: "Pertanyaan alasan 「どうして～ませんか」 dijawab dengan kalimat alasan yang diakhiri 「から」. Kata kerja kepemilikan 「あります」 wajib memakai partikel 「が」, bukan 「を」.",
            optionExplains: [
              "Benar: memakai partikel 「が」 untuk 「用事が あります」 dan diakhiri 「から」 sebagai alasan tidak pergi.",
              "Salah: 「あります」 harus berpasangan dengan partikel 「が」, bukan 「を」.",
              "Salah: punya waktu dan 「はい」 tidak menjelaskan alasan mengapa tidak pergi.",
              "Salah: sangat suka film bertentangan dengan tidak pergi menonton film."
            ]
          },
          {
            id: "ch9_s2_4",
            mondaiType: "nuance",
            mondaiLabel: "Soal Pemahaman Nuansa (Nuance)",
            situation: "Wang dan Tanaka berbincang mengenai kepandaian memasak dan selera makanan.",
            audioLines: [
              {
                speaker: "ワン",
                gender: "female",
                slot: 0,
                jp: "田中[たなか]さんは 料理[りょうり]が 上手[じょうず]ですね。",
                id: "Tanaka-san pandai memasak ya."
              },
              {
                speaker: "田中[たなか]",
                gender: "male",
                slot: 1,
                jp: "いいえ、わたしは あまり 上手[じょうず]じゃありません。父[ちち]が とても 上手[じょうず]です。",
                id: "Tidak, saya tidak terlalu pandai. Ayah saya yang sangat pandai."
              },
              {
                speaker: "ワン",
                gender: "female",
                slot: 0,
                jp: "そうですか。田中[たなか]さんは どんな 料理[りょうり]が 好[す]きですか。",
                id: "Begitu ya. Tanaka-san suka masakan yang seperti apa?"
              },
              {
                speaker: "田中[たなか]",
                gender: "male",
                slot: 1,
                jp: "イタリア料理[りょうり]が 好[す]きです。でも、魚[さかな]料理[りょうり]は あまり 好[す]きじゃありません。",
                id: "Saya suka masakan Italia. Tetapi, masakan ikan tidak terlalu suka."
              }
            ],
            prompt: "だれが 料理[りょうり]が とても 上手[じょうず]ですか。",
            promptId: "Siapa yang sangat pandai memasak?",
            options: [
              "ワンさんです。",
              "田中[たなか]さんです。",
              "田中[たなか]さんの 父[ちち]です。",
              "田中[たなか]さんの 母[はは]です。"
            ],
            optionsId: [
              "Wang-san.",
              "Tanaka-san.",
              "Ayah Tanaka-san.",
              "Ibu Tanaka-san."
            ],
            answer: 2,
            quickAnswer: "C: 田中[たなか]さんの 父[ちち]です (Tanaka merendah dan menyebut ayahnya yang sangat pandai).",
            explain: "Saat dipuji Wang, Tanaka menyangkal bahwa dirinya pandai (あまり 上手じゃありません) dan menjelaskan bahwa ayahnya (父) yang sangat pandai memasak.",
            optionExplains: [
              "Salah: Wang adalah orang yang memuji Tanaka.",
              "Salah: Tanaka menyangkal bahwa dirinya pandai memasak.",
              "Benar: Tanaka mengatakan 「父が とても 上手です」.",
              "Salah: ibu Tanaka tidak disebutkan dalam percakapan."
            ]
          }
        ]
      },
      {
        session: 3,
        label: "Tantangan Gaya Ujian",
        title: "Latihan Ujian: Gradasi Adverbia, Partikel が, & Alasan Tersembunyi",
        grammarFocus: "Pengecoh よく/だいたい/すこし/ぜんぜん, partikel が vs を, alasan から",
        questions: [
          {
            id: "ch9_s3_1",
            mondaiType: "task",
            mondaiLabel: "Soal Tugas (Task)",
            situation: "Seorang pria mengajak rekan wanitanya pergi karaoke besok malam.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "あしたの 夜[よる]、カラオケへ 行[い]きませんか。",
                id: "Besok malam, maukah pergi ke karaoke?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "すみません。あしたの 夜[よる]は ちょっと……。",
                id: "Maaf. Besok malam agak (tidak bisa)..."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "どうしてですか。カラオケが 嫌[きら]いですか。",
                id: "Kenapa? Apakah benci karaoke?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "いいえ、好[す]きです。でも、仕事[しごと]が たくさん ありますから。",
                id: "Tidak, saya suka. Tetapi, karena ada banyak pekerjaan."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "そうですか。残念[ざんねん]ですね。",
                id: "Begitu ya. Sayang sekali ya."
              }
            ],
            prompt: "女[おんな]の 人[ひと]は どうして カラオケへ 行[い]きませんか。",
            promptId: "Mengapa wanita tersebut tidak pergi ke karaoke?",
            options: [
              "カラオケが 嫌[きら]いですから。",
              "歌[うた]が 全然[ぜんぜん] わかりませんから。",
              "お金[かね]が ありませんから。",
              "仕事[しごと]が たくさん ありますから。"
            ],
            optionsId: [
              "Karena benci karaoke.",
              "Karena sama sekali tidak mengerti lagu.",
              "Karena tidak punya uang.",
              "Karena ada banyak pekerjaan."
            ],
            answer: 3,
            quickAnswer: "D: 仕事[しごと]が たくさん ありますから (ia menyukai karaoke, bukan membencinya).",
            explain: "Pria tersebut sempat menebak bahwa wanita membenci karaoke (嫌いですか), namun wanita langsung menyangkal dan memberi alasan sebenarnya dengan 「仕事が たくさん ありますから」.",
            optionExplains: [
              "Salah: wanita menyangkal dan berkata ia justru suka karaoke (いいえ、好きです).",
              "Salah: lagu tidak dibahas dalam percakapan.",
              "Salah: masalah uang tidak disebut dalam percakapan.",
              "Benar: alasan langsung wanita tersebut memakai 「から」."
            ]
          },
          {
            id: "ch9_s3_2",
            mondaiType: "point",
            mondaiLabel: "Soal Poin Kunci (Point)",
            situation: "Seorang wanita bertanya kepada Gupta tentang tingkat pemahamannya terhadap bacaan dan percakapan bahasa Jepang.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "グプタさんは 日本[にほん]の 新聞[しんぶん]が わかりますか。",
                id: "Gupta-san, apakah Anda mengerti koran Jepang?"
              },
              {
                speaker: "グプタ",
                gender: "male",
                slot: 1,
                jp: "いいえ、新聞[しんぶん]は ぜんぜん わかりません。でも、ひらがなの 本[ほん]は すこし わかります。",
                id: "Tidak, koran sama sekali tidak mengerti. Tetapi, buku hiragana mengerti sedikit."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "そうですか。じゃ、日本語[にほんご]の 会話[かいわ]は どうですか。",
                id: "Begitu ya. Kalau begitu, bagaimana percakapan bahasa Jepang?"
              },
              {
                speaker: "グプタ",
                gender: "male",
                slot: 1,
                jp: "会話[かいわ]は だいたい わかります。",
                id: "Percakapan kira-kira (sebagian besar) mengerti."
              }
            ],
            prompt: "グプタさんは 何[なに]が ぜんぜん わかりませんか。",
            promptId: "Apa yang sama sekali tidak dimengerti oleh Gupta-san?",
            options: [
              "日本[にほん]の 新聞[しんぶん]です。",
              "ひらがなの 本[ほん]です。",
              "日本語[にほんご]の 会話[かいわ]です。",
              "英語[えいご]の 新聞[しんぶん]です。"
            ],
            optionsId: [
              "Koran Jepang.",
              "Buku hiragana.",
              "Percakapan bahasa Jepang.",
              "Koran bahasa Inggris."
            ],
            answer: 0,
            quickAnswer: "A: 日本[にほん]の 新聞[しんぶん]です (buku hiragana mengerti sedikit; percakapan kira-kira mengerti).",
            explain: "Bedakan ketiga kata keterangan tingkat: 「ぜんぜん わかりません」 (sama sekali tidak mengerti) untuk koran Jepang, 「すこし わかります」 (mengerti sedikit) untuk buku hiragana, dan 「だいたい わかります」 (kira-kira mengerti) untuk percakapan.",
            optionExplains: [
              "Benar: Gupta berkata 「新聞は ぜんぜん わかりません」.",
              "Salah: buku hiragana dimengerti sedikit (すこし わかります).",
              "Salah: percakapan kira-kira dimengerti (だいたい わかります).",
              "Salah: koran berbahasa Inggris tidak disebut dalam percakapan."
            ]
          },
          {
            id: "ch9_s3_3",
            mondaiType: "quick_response",
            mondaiLabel: "Soal Respons Cepat (Quick Response)",
            situation: "Seorang rekan pria bertanya apakah Anda mengerti bahasa Prancis.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "フランス語[ご]が わかりますか。",
                id: "Apakah Anda mengerti bahasa Prancis?"
              }
            ],
            prompt: "男[おとこ]の 人[ひと]の 質問[しつもん]に どう 答[こた]えますか。",
            promptId: "Bagaimana cara menjawab pertanyaan pria tersebut?",
            options: [
              "はい、ぜんぜん わかります。",
              "いいえ、ぜんぜん わかりません。",
              "いいえ、よく わかります。",
              "はい、フランス語[ご]を わかります。"
            ],
            optionsId: [
              "Ya, sama sekali mengerti.",
              "Tidak, sama sekali tidak mengerti.",
              "Tidak, sangat mengerti.",
              "Ya, mengerti (partikel salah) bahasa Prancis."
            ],
            answer: 1,
            quickAnswer: "B: いいえ、ぜんぜん わかりません (adverbia ぜんぜん wajib diikuti bentuk negatif).",
            explain: "Adverbia 「ぜんぜん」 (sama sekali tidak) dan 「あまり」 (tidak terlalu) wajib dipasangkan dengan kata kerja bentuk negatif (わかりません). Selain itu, objek 「わかります」 harus memakai 「が」, bukan 「を」.",
            optionExplains: [
              "Salah: 「ぜんぜん」 tidak boleh dipakai bersama kata kerja positif 「わかります」.",
              "Benar: pasangan lengkap dan tepat 「いいえ、ぜんぜん わかりません」.",
              "Salah: 「いいえ」 bertentangan dengan 「よく わかります」.",
              "Salah: kata kerja 「わかります」 wajib memakai partikel 「が」, bukan 「を」."
            ]
          },
          {
            id: "ch9_s3_4",
            mondaiType: "nuance",
            mondaiLabel: "Soal Pemahaman Nuansa (Nuance)",
            situation: "Lee bertanya mengapa Sato sering makan siang di restoran Sakura.",
            audioLines: [
              {
                speaker: "リー",
                gender: "male",
                slot: 0,
                jp: "佐藤[さとう]さんは よく 「さくら」で 昼[ひる]ごはんを 食[た]べますね。安[やす]いですか。",
                id: "Sato-san sering makan siang di 'Sakura' ya. Apakah murah?"
              },
              {
                speaker: "佐藤[さとう]",
                gender: "female",
                slot: 1,
                jp: "いいえ、あまり 安[やす]くないです。でも、料理[りょうり]が おいしいですから。それに、人[ひと]が とても 親切[しんせつ]ですから。",
                id: "Tidak, tidak terlalu murah. Tetapi, karena masakannya enak. Selain itu, karena orang-orangnya sangat ramah."
              }
            ],
            prompt: "佐藤[さとう]さんは どうして 「さくら」で ごはんを 食[た]べますか。",
            promptId: "Mengapa Sato-san makan di 'Sakura'?",
            options: [
              "とても 安[やす]いですから。",
              "会社[かいしゃ]の 食堂[しょくどう]ですから。",
              "料理[りょうり]が おいしいですから。",
              "いつも ひまですから。"
            ],
            optionsId: [
              "Karena sangat murah.",
              "Karena kantin kantor.",
              "Karena masakannya enak.",
              "Karena selalu senggang."
            ],
            answer: 2,
            quickAnswer: "C: 料理[りょうり]が おいしいですから (bukan karena murah, melainkan karena enak dan stafnya ramah).",
            explain: "Sato menyangkal bahwa restoran tersebut murah (あまり 安くないです) dan memberikan dua alasan dengan 「から」: masakannya enak dan orang-orangnya sangat ramah.",
            optionExplains: [
              "Salah: Sato menyatakan restoran itu tidak terlalu murah (あまり 安くないです).",
              "Salah: tidak disebutkan bahwa Sakura adalah kantin kantor.",
              "Benar: salah satu alasan langsung yang diberikan Sato dengan 「から」.",
              "Salah: kata 「ひま」 tidak disebut dalam dialog."
            ]
          }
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
    ],
    extraSessions: [
      {
        session: 2,
        label: "Situasi Sehari-hari / Kerja",
        title: "Lokasi Barang di Kantor, Lingkungan Sekitar, & Keberadaan",
        grammarFocus: "N が あります / います, 11 kata posisi (うえ/した/まえ/うしろ/みぎ/ひだり/なか/そと/となり/ちかく/あいだ), N1 や N2 など",
        questions: [
          {
            id: "ch10_s2_1",
            mondaiType: "task",
            mondaiLabel: "Soal Tugas (Task)",
            situation: "Yamada dan Takahashi mencari kunci ruang rapat yang hilang di kantor.",
            audioLines: [
              {
                speaker: "山田[やまだ]",
                gender: "female",
                slot: 0,
                jp: "高橋[たかはし]さん、会議室[かいぎしつ]の かぎが ありません。どこに ありますか。",
                id: "Takahashi-san, kunci ruang rapat tidak ada. Ada di mana ya?"
              },
              {
                speaker: "高橋[たかはし]",
                gender: "male",
                slot: 1,
                jp: "つくえの 上[うえ]に ありませんか。",
                id: "Apakah tidak ada di atas meja?"
              },
              {
                speaker: "山田[やまだ]",
                gender: "female",
                slot: 0,
                jp: "いいえ、つくえの 上[うえ]には パソコンや カレンダーなどが あります。かぎは ありません。",
                id: "Tidak, di atas meja ada komputer, kalender, dan lain-lain. Kuncinya tidak ada."
              },
              {
                speaker: "高橋[たかはし]",
                gender: "male",
                slot: 1,
                jp: "じゃ、その 箱[はこ]の 中[なか]は どうですか。",
                id: "Kalau begitu, bagaimana di dalam kotak itu?"
              },
              {
                speaker: "山田[やまだ]",
                gender: "female",
                slot: 0,
                jp: "あ、箱[はこ]の 中[なか]に ありました。",
                id: "Ah, ada di dalam kotak."
              }
            ],
            prompt: "会議室[かいぎしつ]の かぎは どこに ありましたか。",
            promptId: "Di mana kunci ruang rapat ditemukan?",
            options: [
              "つくえの 上[うえ]に ありました。",
              "つくえの 下[した]に ありました。",
              "箱[はこ]の 中[なか]に ありました。",
              "かばんの 中[なか]に ありました。"
            ],
            optionsId: [
              "Ada di atas meja.",
              "Ada di bawah meja.",
              "Ada di dalam kotak.",
              "Ada di dalam tas."
            ],
            answer: 2,
            quickAnswer: "C: 箱[はこ]の 中[なか]に ありました (di atas meja hanya ada komputer dan kalender).",
            explain: "Perhatikan kata posisi pada Bab 10: 上 (atas) dan 中 (dalam). Di atas meja hanya ada komputer, kalender, dan lain-lain (パソコンや カレンダーなど). Kunci ditemukan di dalam kotak (箱の 中).",
            optionExplains: [
              "Salah: di atas meja hanya ada komputer dan kalender, kuncinya tidak ada.",
              "Salah: bawah meja tidak disebutkan dalam dialog.",
              "Benar: Yamada menemukan kunci tersebut dan berkata 「箱の 中に ありました」.",
              "Salah: tas tidak disebut dalam dialog."
            ]
          },
          {
            id: "ch10_s2_2",
            mondaiType: "point",
            mondaiLabel: "Soal Poin Kunci (Point)",
            situation: "Miller menanyakan keberadaan beberapa rekan kerja di kantor saat ini kepada Sato.",
            audioLines: [
              {
                speaker: "ミラー",
                gender: "male",
                slot: 0,
                jp: "佐藤[さとう]さん、今[いま] 事務所[じむしょ]に だれが いますか。",
                id: "Sato-san, sekarang di ruang kantor ada siapa?"
              },
              {
                speaker: "佐藤[さとう]",
                gender: "female",
                slot: 1,
                jp: "ワットさんと 田中[たなか]さんが います。",
                id: "Ada Watt-san dan Tanaka-san."
              },
              {
                speaker: "ミラー",
                gender: "male",
                slot: 0,
                jp: "木村[きむら]さんも いますか。",
                id: "Apakah Kimura-san ada juga?"
              },
              {
                speaker: "佐藤[さとう]",
                gender: "female",
                slot: 1,
                jp: "いいえ、木村[きむら]さんは いません。ロビーに います。",
                id: "Tidak, Kimura-san tidak ada. Dia ada di lobi."
              }
            ],
            prompt: "今[いま] 木村[きむら]さんは どこに いますか。",
            promptId: "Sekarang Kimura-san ada di mana?",
            options: [
              "ロビーに います。",
              "事務所[じむしょ]に います。",
              "食堂[しょくどう]に います。",
              "会議室[かいぎしつ]に います。"
            ],
            optionsId: [
              "Ada di lobi.",
              "Ada di ruang kantor.",
              "Ada di kantin.",
              "Ada di ruang rapat."
            ],
            answer: 0,
            quickAnswer: "A: ロビーに います (di ruang kantor hanya ada Watt-san dan Tanaka-san).",
            explain: "Keberadaan manusia memakai 「います」. Sato menjelaskan bahwa di ruang kantor (事務所) ada Watt dan Tanaka, sedangkan Kimura tidak ada di sana karena sedang berada di lobi (ロビーに います).",
            optionExplains: [
              "Benar: Sato menyebutkan langsung 「ロビーに います」.",
              "Salah: di ruang kantor hanya ada Watt-san dan Tanaka-san; Kimura disangkal (いません).",
              "Salah: kantin tidak disebutkan dalam percakapan.",
              "Salah: ruang rapat tidak disebutkan dalam percakapan."
            ]
          },
          {
            id: "ch10_s2_3",
            mondaiType: "quick_response",
            mondaiLabel: "Soal Respons Cepat (Quick Response)",
            situation: "Seorang teman wanita menanyakan benda apa saja yang ada di dalam tas Anda.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "かばんの 中[なか]に 何[なに]が ありますか。",
                id: "Di dalam tas ada apa saja?"
              }
            ],
            prompt: "女[おんな]の 人[ひと]の 質問[しつもん]に どう 答[こた]えますか。",
            promptId: "Bagaimana cara menjawab pertanyaan wanita tersebut?",
            options: [
              "財布[さいふ]や かぎなどが います。",
              "はい、財布[さいふ]が あります。",
              "つくえの 上[うえ]に あります。",
              "財布[さいふ]や ハンカチなどが あります。"
            ],
            optionsId: [
              "Ada (います) dompet, kunci, dan lain-lain.",
              "Ya, ada dompet.",
              "Ada di atas meja.",
              "Ada dompet, sapu tangan, dan lain-lain."
            ],
            answer: 3,
            quickAnswer: "D: 財布[さいふ]や ハンカチなどが あります (benda mati memakai あります dan contoh memakai や～など).",
            explain: "Untuk menyebutkan beberapa contoh benda mati di dalam tas, gunakan pola 「N1 や N2 などが あります」. Jangan memakai 「います」 untuk benda mati, dan jangan menjawab pertanyaan 「何」 dengan 「はい」.",
            optionExplains: [
              "Salah: dompet dan kunci adalah benda mati sehingga tidak boleh memakai 「います」.",
              "Salah: pertanyaan kata tanya 「何」 tidak dijawab dengan 「はい」.",
              "Salah: pertanyaannya menanyakan isi tas (何が), bukan lokasi (どこに).",
              "Benar: memakai 「や～など」 dan kata kerja keberadaan benda mati 「あります」 secara tepat."
            ]
          },
          {
            id: "ch10_s2_4",
            mondaiType: "nuance",
            mondaiLabel: "Soal Pemahaman Nuansa (Nuance)",
            situation: "Seorang pria menanyakan lokasi minimarket dan bank di sekitar stasiun.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "すみません、この 近[ちか]くに コンビニが ありますか。",
                id: "Permisi, apakah di dekat sini ada minimarket?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "はい、駅[えき]の 前[まえ]に ありますよ。本屋[ほんや]の 右[みぎ]です。",
                id: "Ya, ada di depan stasiun lho. Di sebelah kanan toko buku."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "じゃ、銀行[ぎんこう]は どこに ありますか。",
                id: "Kalau begitu, bank ada di mana?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "銀行[ぎんこう]は 本屋[ほんや]の 左[ひだり]に あります。",
                id: "Bank ada di sebelah kiri toko buku."
              }
            ],
            prompt: "コンビニは どこに ありますか。",
            promptId: "Di mana letak minimarket tersebut?",
            options: [
              "本屋[ほんや]の 左[ひだり]に あります。",
              "本屋[ほんや]の 右[みぎ]に あります。",
              "銀行[ぎんこう]の 左[ひだり]に あります。",
              "駅[えき]の うしろに あります。"
            ],
            optionsId: [
              "Ada di sebelah kiri toko buku.",
              "Ada di sebelah kanan toko buku.",
              "Ada di sebelah kiri bank.",
              "Ada di belakang stasiun."
            ],
            answer: 1,
            quickAnswer: "B: 本屋[ほんや]の 右[みぎ]に あります (minimarket di kanan toko buku; bank di kiri toko buku).",
            explain: "Jangan tertukar arah 右 (kanan) dan 左 (kiri), serta objek yang dibandingkan: minimarket berada di depan stasiun dan di sebelah kanan toko buku, sedangkan bank berada di sebelah kiri toko buku.",
            optionExplains: [
              "Salah: yang berada di sebelah kiri toko buku adalah bank (銀行), bukan minimarket.",
              "Benar: wanita menjelaskan lokasi minimarket adalah 「本屋の 右です」.",
              "Salah: letak bank terhadap toko buku adalah di kiri, bukan minimarket di kiri bank.",
              "Salah: letaknya di depan (前) stasiun, bukan di belakang (うしろ)."
            ]
          }
        ]
      },
      {
        session: 3,
        label: "Tantangan Gaya Ujian",
        title: "Latihan Ujian: Posisi Relatif (みぎ/ひだり/まえ/うしろ/あいだ) & います vs あります",
        grammarFocus: "Pengecoh arah kanan/kiri/depan/belakang/antara, pasangan います vs あります, や～など",
        questions: [
          {
            id: "ch10_s3_1",
            mondaiType: "task",
            mondaiLabel: "Soal Tugas (Task)",
            situation: "Seorang wanita dan seorang pria mendeskripsikan benda serta hewan yang ada di atas meja.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "テーブルの 上[うえ]に 何[なに]が ありますか。",
                id: "Di atas meja ada apa saja?"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "テレビが あります。テレビの 左[ひだり]に 花[はな]が あります。",
                id: "Ada TV. Di sebelah kiri TV ada bunga."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "時計[とけい]も ありますか。",
                id: "Apakah ada jam juga?"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "はい、テレビの 右[みぎ]に あります。そして、花[はな]の 前[まえ]に ねこが いますよ。",
                id: "Ya, ada di sebelah kanan TV. Lalu, di depan bunga ada kucing lho."
              }
            ],
            prompt: "テレビの 右[みぎ]に 何[なに]が ありますか。",
            promptId: "Ada apa di sebelah kanan TV?",
            options: [
              "花[はな]が あります。",
              "ねこが います。",
              "時計[とけい]が あります。",
              "本[ほん]が あります。"
            ],
            optionsId: [
              "Ada bunga.",
              "Ada kucing.",
              "Ada jam.",
              "Ada buku."
            ],
            answer: 2,
            quickAnswer: "C: 時計[とけい]が あります (di kiri TV ada bunga; di depan bunga ada kucing; di kanan TV ada jam).",
            explain: "Petakan posisi dari kata acuan 「テレビ」: di sebelah kiri TV ada bunga, di depan bunga ada kucing, dan di sebelah kanan TV ada jam (時計).",
            optionExplains: [
              "Salah: bunga berada di sebelah kiri (左) TV, bukan sebelah kanan.",
              "Salah: kucing berada di depan bunga, bukan di sebelah kanan TV.",
              "Benar: saat ditanya apakah ada jam, pria menjawab 「はい、テレビの 右に あります」.",
              "Salah: buku tidak disebutkan dalam percakapan."
            ]
          },
          {
            id: "ch10_s3_2",
            mondaiType: "point",
            mondaiLabel: "Soal Poin Kunci (Point)",
            situation: "Hayashi menanyakan lokasi supermarket baru dan taman kepada Gupta.",
            audioLines: [
              {
                speaker: "林[はやし]",
                gender: "female",
                slot: 0,
                jp: "グプタさん、新[あたら]しい スーパーは どこに ありますか。",
                id: "Gupta-san, supermarket barunya ada di mana?"
              },
              {
                speaker: "グプタ",
                gender: "male",
                slot: 1,
                jp: "花屋[はなや]と パン屋[や]の 間[あいだ]に あります。",
                id: "Ada di antara toko bunga dan toko roti."
              },
              {
                speaker: "林[はやし]",
                gender: "female",
                slot: 0,
                jp: "そうですか。その スーパーの うしろに 公園[こうえん]が ありますか。",
                id: "Begitu ya. Apakah di belakang supermarket itu ada taman?"
              },
              {
                speaker: "グプタ",
                gender: "male",
                slot: 1,
                jp: "いいえ、うしろには ありません。公園[こうえん]は スーパーの 隣[となり]に あります。",
                id: "Tidak, di belakang tidak ada. Taman ada di sebelah supermarket."
              }
            ],
            prompt: "新[あたら]しい スーパーは どこに ありますか。",
            promptId: "Di mana letak supermarket baru tersebut?",
            options: [
              "花屋[はなや]と パン屋[や]の 間[あいだ]に あります。",
              "花屋[はなや]と パン屋[や]の うしろに あります。",
              "公園[こうえん]の 前[まえ]に あります。",
              "花屋[はなや]の 中[なか]に あります。"
            ],
            optionsId: [
              "Ada di antara toko bunga dan toko roti.",
              "Ada di belakang toko bunga dan toko roti.",
              "Ada di depan taman.",
              "Ada di dalam toko bunga."
            ],
            answer: 0,
            quickAnswer: "A: 花屋[はなや]と パン屋[や]の 間[あいだ]に あります (taman berada di sebelah supermarket, bukan di depan/belakangnya).",
            explain: "Pola 「A と B の 間 (あいだ) に」 menyatakan lokasi di antara dua tempat. Gupta langsung menjawab lokasi supermarket berada di antara toko bunga dan toko roti.",
            optionExplains: [
              "Benar: sesuai dengan jawaban Gupta 「花屋と パン屋の 間に あります」.",
              "Salah: letaknya di antara (間), bukan di belakang (うしろ).",
              "Salah: taman berada di sebelah (隣) supermarket, bukan di belakang sehingga supermarket bukan di depan taman.",
              "Salah: supermarket bukan di dalam (中) toko bunga."
            ]
          },
          {
            id: "ch10_s3_3",
            mondaiType: "quick_response",
            mondaiLabel: "Soal Respons Cepat (Quick Response)",
            situation: "Seseorang bertanya siapa yang sedang berada di luar ruangan.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "すみません、部屋[へや]の 外[そと]に だれが いますか。",
                id: "Permisi, di luar kamar ada siapa?"
              }
            ],
            prompt: "男[おとこ]の 人[ひと]の 質問[しつもん]に どう 答[こた]えますか。",
            promptId: "Bagaimana cara menjawab pertanyaan pria tersebut?",
            options: [
              "小[ちい]さい 犬[いぬ]が あります。",
              "田中[たなか]さんと 小[ちい]さい 犬[いぬ]が います。",
              "くつや かさなどが います。",
              "はい、田中[たなか]さんが います。"
            ],
            optionsId: [
              "Ada (あります) anjing kecil.",
              "Ada Tanaka-san dan anjing kecil.",
              "Ada (います) sepatu, payung, dan lain-lain.",
              "Ya, ada Tanaka-san."
            ],
            answer: 1,
            quickAnswer: "B: 田中[たなか]さんと 小[ちい]さい 犬[いぬ]が います (makhluk hidup memakai います, tanpa 「はい」 untuk kata tanya だれ).",
            explain: "Manusia dan hewan (田中さん, 犬) wajib memakai 「います」, sedangkan benda mati (くつ, かさ) memakai 「あります」. Pertanyaan 「だれが いますか」 juga tidak boleh dijawab dengan 「はい」.",
            optionExplains: [
              "Salah: anjing adalah makhluk hidup sehingga wajib memakai 「います」, bukan 「あります」.",
              "Benar: menyebut manusia dan hewan dengan kata kerja 「います」 serta menjawab 「だれ」 tanpa 「はい」.",
              "Salah: sepatu dan payung adalah benda mati yang harus memakai 「あります」.",
              "Salah: pertanyaan kata tanya 「だれ」 tidak dijawab dengan 「はい」."
            ]
          },
          {
            id: "ch10_s3_4",
            mondaiType: "nuance",
            mondaiLabel: "Soal Pemahaman Nuansa (Nuance)",
            situation: "Seorang wanita dan seorang pria melihat anak-anak dan seekor kucing di taman.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "あの 公園[こうえん]に 男[おとこ]の 子[こ]や 女[おんな]の 子[こ]などが いますね。",
                id: "Di taman itu ada anak laki-laki, anak perempuan, dan lain-lain ya."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "ええ、木[き]の 下[した]に 男[おとこ]の 子[こ]が います。",
                id: "Ya, di bawah pohon ada anak laki-laki."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "あ、いすの 上[うえ]に ねこも いますか。",
                id: "Oh, apakah di atas kursi ada kucing juga?"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "いいえ、いすの 上[うえ]には ねこは いません。かばんが あります。ねこは いすの 下[した]に いますよ。",
                id: "Tidak, di atas kursi tidak ada kucing. Ada tas. Kucingnya ada di bawah kursi lho."
              }
            ],
            prompt: "ねこは どこに いますか。",
            promptId: "Di mana kucing itu berada?",
            options: [
              "木[き]の 下[した]に います。",
              "いすの 上[うえ]に います。",
              "木[き]の 上[うえ]に います。",
              "いすの 下[した]に います。"
            ],
            optionsId: [
              "Ada di bawah pohon.",
              "Ada di atas kursi.",
              "Ada di atas pohon.",
              "Ada di bawah kursi."
            ],
            answer: 3,
            quickAnswer: "D: いすの 下[した]に います (di bawah pohon ada anak laki-laki; di atas kursi hanya ada tas).",
            explain: "Pria mengoreksi dugaan wanita: di atas kursi tidak ada kucing (いすの 上には ねこは いません), melainkan ada tas, sedangkan kucing berada di bawah kursi (いすの 下に います).",
            optionExplains: [
              "Salah: yang berada di bawah pohon adalah anak laki-laki, bukan kucing.",
              "Salah: di atas kursi terdapat tas, bukan kucing.",
              "Salah: di atas pohon tidak disebutkan dalam percakapan.",
              "Benar: pria menyatakan 「ねこは いすの 下に いますよ」."
            ]
          }
        ]
      }
    ]
  };
})();
