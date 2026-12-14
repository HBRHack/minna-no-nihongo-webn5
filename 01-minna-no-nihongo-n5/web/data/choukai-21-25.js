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
    ],
    extraSessions: [
      {
        session: 2,
        label: "Situasi Sehari-hari / Kerja",
        title: "Rapat Kantor & Acara Akhir Pekan — ～と 思[おも]います・～と 言[い]いました",
        grammarFocus: "Menyampaikan pendapat (～と思います), mengutip pesan atasan/rekan (～と言いました), meminta persetujuan (～でしょう？), dan tempat acara (Tempat で Acara が あります)",
        questions: [
          {
            id: "ch21_s2_1",
            mondaiType: "point",
            mondaiLabel: "Poin Informasi",
            situation: "Di kantor, Bu Kimura dan Pak Watanabe berdiskusi mengenai jumlah salinan materi rapat besok dan ruang tempat rapat berlangsung.",
            audioLines: [
              {
                speaker: "木村[きむら]",
                gender: "female",
                slot: 0,
                jp: "渡辺[わたなべ]さん、あしたの 会議[かいぎ]の 資料[しりょう]は もう コピーしましたか。",
                id: "Pak Watanabe, apakah materi rapat besok sudah difotokopi?"
              },
              {
                speaker: "渡辺[わたなべ]",
                gender: "male",
                slot: 1,
                jp: "いいえ、まだです。十枚[じゅうまい]ぐらい 必要[ひつよう]だと 思[おも]います。あしたの 会議[かいぎ]は どこで ありますか。",
                id: "Belum. Menurut saya perlu sekitar sepuluh lembar. Rapat besok diadakan di mana?"
              },
              {
                speaker: "木村[きむら]",
                gender: "female",
                slot: 0,
                jp: "さっき 課長[かちょう]が 「二階[にかい]の 小[ちい]さい 部屋[へや]で ある」と 言[い]いましたよ。人[ひと]が あまり 来[こ]ないと 思[おも]いますから、資料[しりょう]は 五枚[ごまい]で いいでしょう？",
                id: "Tadi kepala seksi bilang, 'Diadakan di ruangan kecil lantai 2.' Karena saya rasa tidak banyak orang yang datang, materinya cukup lima lembar saja, kan?"
              },
              {
                speaker: "渡辺[わたなべ]",
                gender: "male",
                slot: 1,
                jp: "そうですね。じゃ、五枚[ごまい] だけ コピーします。",
                id: "Benar ya. Kalau begitu, saya fotokopi lima lembar saja."
              }
            ],
            prompt: "二人[ふたり]は 資料[しりょう]を 何枚[なんまい] コピーしますか。",
            promptId: "Berapa lembar materi yang akan mereka fotokopi?",
            options: [
              "十枚[じゅうまい] コピーします。",
              "五枚[ごまい] コピーします。",
              "二枚[にまい] コピーします。",
              "コピーしなくても いいです。"
            ],
            optionsId: [
              "Memfotokopi sepuluh lembar.",
              "Memfotokopi lima lembar.",
              "Memfotokopi dua lembar.",
              "Tidak perlu memfotokopi."
            ],
            answer: 1,
            quickAnswer: "Mereka memutuskan untuk memfotokopi lima lembar (五枚 だけ コピーします).",
            explain: "Pak Watanabe awalnya mengira perlu sepuluh lembar (十枚ぐらい 必要だと 思います), tetapi setelah Bu Kimura menjelaskan rapat ada di ruangan kecil lantai 2 dan mengajak sepakat dengan 「五枚で いいでしょう？」, mereka sepakat cukup lima lembar.",
            optionExplains: [
              "Salah: sepuluh lembar hanyalah perkiraan awal Pak Watanabe sebelum mendengar info dari Bu Kimura.",
              "Benar: Pak Watanabe akhirnya memutuskan 「五枚 だけ コピーします」.",
              "Salah: angka dua merujuk pada lantai 2 (二階), bukan jumlah lembar materi.",
              "Salah: materi tetap perlu difotokopi sebanyak lima lembar."
            ]
          },
          {
            id: "ch21_s2_2",
            mondaiType: "task",
            mondaiLabel: "Pemahaman Tugas",
            situation: "Pak Santos menyampaikan pesan kepala bagian kepada Bu Hayashi mengenai rapat siang dan rencana makan siang bersama.",
            audioLines: [
              {
                speaker: "サントス",
                gender: "male",
                slot: 0,
                jp: "林[はやし]さん、部長[ぶちょう]から メッセージが ありましたよ。",
                id: "Bu Hayashi, ada pesan dari kepala bagian lho."
              },
              {
                speaker: "林[はやし]",
                gender: "female",
                slot: 1,
                jp: "えっ、部長[ぶちょう]は 何[なに]と 言[い]いましたか。",
                id: "Eh, kepala bagian bilang apa?"
              },
              {
                speaker: "サントス",
                gender: "male",
                slot: 0,
                jp: "「午後[ごご] 二時[にじ]から ロビーで 大事[だいじ]な 会議[かいぎ]が あります。その 前[まえ]に、みんなで 食堂[しょくどう]で 昼[ひる]ごはんを 食[た]べましょう」と 言[い]いました。",
                id: "Beliau bilang, 'Pukul 2 siang ada rapat penting di lobi. Sebelum itu, mari kita makan siang bersama di kantin.'"
              },
              {
                speaker: "林[はやし]",
                gender: "female",
                slot: 1,
                jp: "わかりました。じゃ、今[いま]から すぐ 食堂[しょくどう]へ 行[い]きます。",
                id: "Mengerti. Kalau begitu, sekarang saya langsung pergi ke kantin."
              }
            ],
            prompt: "部長[ぶちょう]は 会議[かいぎ]の 前[まえ]に 何[なに]を すると 言[い]いましたか。",
            promptId: "Apa yang dikatakan kepala bagian akan dilakukan sebelum rapat?",
            options: [
              "みんなで 食堂[しょくどう]で 昼[ひる]ごはんを 食[た]べます。",
              "午後[ごご] 二時[にじ]から ロビーで 会議[かいぎ]を します。",
              "午後[ごご] 二時[にじ]まで 喫茶店[きっさてん]で コーヒーを 飲[の]みます。",
              "ロビーで お客[きゃく]さんを 待[ま]ちます。"
            ],
            optionsId: [
              "Makan siang bersama di kantin.",
              "Mengadakan rapat di lobi mulai pukul 2 siang.",
              "Minum kopi di kedai kopi sampai pukul 2 siang.",
              "Menunggu tamu di lobi."
            ],
            answer: 0,
            quickAnswer: "Sebelum rapat, kepala bagian mengajak makan siang bersama di kantin (食堂で 昼ごはんを 食べましょう).",
            explain: "Perhatikan urutan waktu dalam kutipan 「～と 言いました」: rapat diadakan jam 2 siang di lobi, dan sebelumnya (その 前に) mereka makan siang bersama di kantin.",
            optionExplains: [
              "Benar: persis sesuai ucapan kepala bagian mengenai kegiatan sebelum rapat.",
              "Salah: itu adalah jadwal rapatnya sendiri, bukan kegiatan sebelum rapat.",
              "Salah: kedai kopi tidak disebut dalam pesan tersebut.",
              "Salah: tidak ada pembicaraan mengenai menunggu tamu di lobi."
            ]
          },
          {
            id: "ch21_s2_3",
            mondaiType: "quick_response",
            mondaiLabel: "Respons Cepat",
            situation: "Rekan kerja pria mengajak Anda makan siang santai di taman karena cuaca cerah.",
            audioLines: [
              {
                speaker: "同僚[どうりょう]",
                gender: "male",
                slot: 0,
                jp: "きょうは いい 天気[てんき]ですね。昼[ひる]やすみに 公園[こうえん]で サンドイッチでも 食[た]べませんか。",
                id: "Hari ini cuacanya bagus ya. Saat istirahat siang, bagaimana kalau kita makan sandwich atau semacamnya di taman?"
              }
            ],
            prompt: "どう 答[こた]えますか。",
            promptId: "Bagaimana Anda menjawab?",
            options: [
              "いいえ、公園[こうえん]は とても にぎやかだと 言[い]いません。",
              "ええ、サンドイッチを 飲[の]みたいと 思[おも]います。",
              "はい、あした 公園[こうえん]で テストが ありましょう。",
              "ええ、いいと 思[おも]います。とても 気持[きも]ちが いいでしょうね。"
            ],
            optionsId: [
              "Tidak, saya tidak bilang taman sangat ramai.",
              "Ya, saya pikir saya ingin minum sandwich.",
              "Ya, besok mari ada ujian di taman.",
              "Ya, menurut saya bagus. Pasti sangat menyegarkan ya."
            ],
            answer: 3,
            quickAnswer: "Setujui ajakan secara alami dengan 「ええ、いいと 思います」.",
            explain: "Ajakan ringan dengan 「～でも 食べませんか」 ditanggapi dengan persetujuan 「ええ、いいと 思います」 diikuti dugaan yang wajar menggunakan 「～でしょうね」.",
            optionExplains: [
              "Salah: tidak menanggapi ajakan makan siang dan pemakaian 「言いません」 tidak tepat.",
              "Salah: sandwich dimakan (食べます), bukan diminum (飲みます).",
              "Salah: 「ありましょう」 tidak gramatikal untuk acara/ujian, serta tidak nyambung dengan ajakan.",
              "Benar: merespons ajakan dengan pendapat positif dan komentar alami tentang suasana taman."
            ]
          },
          {
            id: "ch21_s2_4",
            mondaiType: "nuance",
            mondaiLabel: "Nuansa & Pemahaman",
            situation: "Pak Takahashi dan Bu Yamada berbicara tentang konser di aula kota malam ini serta perkiraan ketersediaan tiket.",
            audioLines: [
              {
                speaker: "高橋[たかはし]",
                gender: "male",
                slot: 0,
                jp: "山田[やまだ]さん、今晩[こんばん] 市民[しみん]ホールで コンサートが ありますね。行[い]きますか。",
                id: "Bu Yamada, malam ini ada konser di aula warga ya. Apakah Anda pergi?"
              },
              {
                speaker: "山田[やまだ]",
                gender: "female",
                slot: 1,
                jp: "いいえ。田中[たなか]さんは 「とても おもしろいと 思[おも]う」と 言[い]いましたが、わたしは 仕事[しごと]が 忙[いそが]しいですから。",
                id: "Tidak. Pak Tanaka memang bilang 'Menurutku sangat menarik', tapi saya sedang sibuk bekerja."
              },
              {
                speaker: "高橋[たかはし]",
                gender: "male",
                slot: 0,
                jp: "そうですか。今晩[こんばん]は 人[ひと]が 多[おお]いでしょう？",
                id: "Begitu ya. Malam ini pasti ramai orang, kan?"
              },
              {
                speaker: "山田[やまだ]",
                gender: "female",
                slot: 1,
                jp: "ええ、有名[ゆうめい]な 歌手[かしゅ]が 来[き]ますから、チケットは もう ないと 思[おも]いますよ。",
                id: "Ya, karena penyanyi terkenal datang, menurut saya tiketnya sudah habis kok."
              }
            ],
            prompt: "山田[やまだ]さんは 今晩[こんばん]の コンサートに ついて どう 思[おも]いますか。",
            promptId: "Bagaimana pendapat Bu Yamada tentang konser malam ini?",
            options: [
              "とても おもしろいですから、ぜひ 行[い]きたいと 思[おも]います。",
              "今晩[こんばん]は 人[ひと]が 少[すく]ないと 思[おも]います。",
              "チケットは もう ないと 思[おも]います。",
              "田中[たなか]さんは 仕事[しごと]が 忙[いそが]しいから 来[こ]ないと 思[おも]います。"
            ],
            optionsId: [
              "Karena sangat menarik, beliau ingin sekali pergi.",
              "Menurut beliau malam ini orangnya sedikit.",
              "Menurut beliau tiketnya sudah tidak ada.",
              "Menurut beliau Pak Tanaka tidak datang karena sibuk bekerja."
            ],
            answer: 2,
            quickAnswer: "Menurut Bu Yamada, tiketnya sudah habis (チケットは もう ないと 思います).",
            explain: "Pisahkan pendapat orang lain yang dikutip (「とても おもしろいと 思う」 adalah ucapan Pak Tanaka) dari pendapat pembicara sendiri (「チケットは もう ないと 思います」 milik Bu Yamada).",
            optionExplains: [
              "Salah: Bu Yamada justru menjawab 「いいえ」 dan tidak pergi karena sibuk.",
              "Salah: ia menyetujui bahwa malam ini akan banyak orang karena penyanyinya terkenal.",
              "Benar: Bu Yamada menyatakan 「チケットは もう ないと 思いますよ」.",
              "Salah: yang sibuk bekerja adalah Bu Yamada sendiri, bukan Pak Tanaka."
            ]
          }
        ]
      },
      {
        session: 3,
        label: "Tantangan Gaya Ujian",
        title: "Jebakan Kutipan & Dugaan — Tantangan Gaya Ujian",
        grammarFocus: "Membedakan pendapat pembicara vs kutipan orang ketiga (～と思います vs ～と言いました), bentuk negatif dalam kutipan (～ないと思います), dan informasi acara",
        questions: [
          {
            id: "ch21_s3_1",
            mondaiType: "point",
            mondaiLabel: "Poin Informasi",
            situation: "Seorang pria dan wanita membahas pertandingan sepak bola antaruniversitas akhir pekan ini.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "今週[こんしゅう]の 土曜日[どようび]、さくら大学[だいがく]の グラウンドで サッカーの 試合[しあい]が ありますね。",
                id: "Sabtu minggu ini ada pertandingan sepak bola di lapangan Universitas Sakura ya."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "ええ。あおい大学[だいがく]の チームは とても 強[つよ]いでしょう？",
                id: "Ya. Tim Universitas Aoi sangat kuat, kan?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "そうですね。でも、姉[あね]は 「さくら大学[だいがく]が 勝[か]つと 思[おも]う」と 言[い]いました。わたしは あおい大学[だいがく]の 選手[せんしゅ]は とても 速[はや]いですから、さくら大学[だいがく]は 勝[か]たないと 思[おも]います。",
                id: "Benar ya. Tetapi kakak perempuan saya bilang, 'Menurutku Universitas Sakura yang menang.' Kalau saya, karena pemain Universitas Aoi sangat cepat, saya rasa Universitas Sakura tidak akan menang."
              }
            ],
            prompt: "女[おんな]の 人[ひと]は どの チームが 勝[か]つと 思[おも]って いますか。",
            promptId: "Menurut wanita itu, tim mana yang akan menang?",
            options: [
              "さくら大学[だいがく]が 勝[か]つと 思[おも]って います。",
              "どちらの チームも 弱[よわ]いと 思[おも]って います。",
              "あおい大学[だいがく]が 勝[か]つと 思[おも]って います。",
              "試合[しあい]は 土曜日[どようび]に ないと 思[おも]って います。"
            ],
            optionsId: [
              "Ia berpikir Universitas Sakura akan menang.",
              "Ia berpikir kedua tim lemah.",
              "Ia berpikir Universitas Aoi akan menang.",
              "Ia berpikir pertandingan tidak diadakan hari Sabtu."
            ],
            answer: 2,
            quickAnswer: "Wanita itu memperkirakan Universitas Aoi yang menang karena ia berkata Universitas Sakura tidak akan menang.",
            explain: "Perhatikan jebakan dua sisi: kakaknya mengira Universitas Sakura menang, sedangkan si wanita menyangkal dengan 「さくら大学は 勝たないと 思います」—artinya ia memperkirakan Universitas Aoi yang akan menang.",
            optionExplains: [
              "Salah: itu pendapat kakak perempuannya, bukan pendapat si wanita.",
              "Salah: ia justru memuji pemain Universitas Aoi sangat cepat.",
              "Benar: karena ia menilai Universitas Sakura tidak akan menang, tim pemenang menurutnya adalah Universitas Aoi.",
              "Salah: jadwal pertandingan hari Sabtu adalah fakta yang disepakati di awal."
            ]
          },
          {
            id: "ch21_s3_2",
            mondaiType: "task",
            mondaiLabel: "Pemahaman Tugas",
            situation: "Dua rekan kerja memeriksa pengumuman pemadaman listrik besok dan instruksi presiden direktur.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "すみません、あしたの 午後[ごご] 会社[かいしゃ]で 電気[でんき]の 工事[こうじ]が ありますね。",
                id: "Permisi, besok siang di perusahaan ada perbaikan listrik ya."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "はい。二時[にじ]から 四時[よじ]まで 電気[でんき]を 使[つか]う ことが できません。",
                id: "Ya. Dari pukul 2 sampai pukul 4 listrik tidak bisa digunakan."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "じゃ、あしたは 二時[にじ]に うちへ 帰[かえ]っても いいですか。",
                id: "Kalau begitu, apakah besok boleh pulang ke rumah pukul 2?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "さっき 社長[しゃちょう]は 「みんな 午前[ごぜん]に 仕事[しごと]を して ください。午後[ごご]は 休[やす]みだ」と 言[い]いましたよ。でも、朝[あさ] 八時[はちじ]から 会議[かいぎ]が ありますから、忘[わす]れないで くださいね。",
                id: "Tadi direktur bilang, 'Semuanya silakan bekerja di pagi hari. Siangnya libur.' Tetapi mulai pukul 8 pagi ada rapat, jadi jangan lupa ya."
              }
            ],
            prompt: "男[おとこ]の 人[ひと]は あしたの 朝[あさ] まず 何[なに]を しなければ なりませんか。",
            promptId: "Besok pagi, apa yang pertama-tama harus dilakukan pria itu?",
            options: [
              "電気[でんき]の 工事[こうじ]を しなければ なりません。",
              "八時[はちじ]から 会議[かいぎ]に 出[で]なければ なりません。",
              "午後[ごご] 二時[にじ]から 仕事[しごと]を しなければ なりません。",
              "うちで 工事[こうじ]を 見[み]なければ なりません。"
            ],
            optionsId: [
              "Harus melakukan perbaikan listrik.",
              "Harus menghadiri rapat mulai pukul 8.",
              "Harus bekerja mulai pukul 2 siang.",
              "Harus melihat perbaikan di rumah."
            ],
            answer: 1,
            quickAnswer: "Besok pagi pukul 8 ada rapat, jadi ia harus menghadiri rapat tersebut.",
            explain: "Meski pertanyaan dimulai dari informasi pemadaman siang dan libur siang, informasi kunci yang ditanyakan untuk besok pagi adalah kalimat terakhir: 「朝 八時から 会議が あります」.",
            optionExplains: [
              "Salah: perbaikan listrik dilakukan oleh teknisi, bukan tugas pria tersebut.",
              "Benar: besok pagi pukul 8 ia harus mengikuti rapat.",
              "Salah: pukul 2 siang justru sudah libur karena listrik mati.",
              "Salah: perbaikan listrik berlangsung di perusahaan, bukan di rumah."
            ]
          },
          {
            id: "ch21_s3_3",
            mondaiType: "quick_response",
            mondaiLabel: "Respons Cepat",
            situation: "Seorang mahasiswa terlihat cemas menjelang ujian dan meminta konfirmasi kepada Anda.",
            audioLines: [
              {
                speaker: "学生[がくせい]",
                gender: "female",
                slot: 0,
                jp: "きょうの 日本語[にほんご]の テスト、とても 難[むずか]しいでしょう？",
                id: "Tes bahasa Jepang hari ini pasti sangat sulit, kan?"
              }
            ],
            prompt: "どう 答[こた]えますか。",
            promptId: "Bagaimana Anda menjawab?",
            options: [
              "いいえ、テストは 教室[きょうしつ]に ありますと 言[い]いました。",
              "ええ、あまり 難[むずか]しくないでしょう？",
              "うーん、きのう よく 勉強[べんきょう]しましたから、あまり 難[むずか]しくないと 思[おも]いますよ。",
              "はい、きょうは テストを しなくても いいと 思[おも]いません。"
            ],
            optionsId: [
              "Tidak, saya bilang tesnya ada di ruang kelas.",
              "Ya, tidak terlalu sulit, kan?",
              "Hmm, karena kemarin sudah belajar dengan baik, saya rasa tidak terlalu sulit kok.",
              "Ya, saya tidak berpikir hari ini boleh tidak ikut tes."
            ],
            answer: 2,
            quickAnswer: "Nyatakan perkiraan dengan bentuk negatif di dalam kutipan: 「あまり 難しくないと 思いますよ」.",
            explain: "Untuk menyangkal kata sifat-i dalam ～と思います, ubah 「難しい」 menjadi 「難しくない」 sebelum 「と 思います」.",
            optionExplains: [
              "Salah: tidak menjawab dugaan soal kesulitan tes dan memakai partikel 「に」 untuk tempat acara 「あります」.",
              "Salah: menjawab 「ええ」 (setuju) lalu membalikkan dengan 「難しくないでしょう？」 terasa janggal.",
              "Benar: menyanggah kekhawatiran secara sopan dengan alasan yang jelas dan tata bahasa tepat.",
              "Salah: tidak nyambung dengan pertanyaan serta meletakkan bentuk negatif di akhir 「思いません」."
            ]
          },
          {
            id: "ch21_s3_4",
            mondaiType: "nuance",
            mondaiLabel: "Nuansa & Pemahaman",
            situation: "Dua orang membicarakan berita pagi tentang festival kembang api malam ini dan perkiraan mereka karena angin kencang.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "今朝[けさ]の テレビで 「きょうの 夜[よる]、川[かわ]の 近[ちか]くで 花火[はなび]大会[たいかい]が ある」と 言[い]いましたよ。",
                id: "Di TV tadi pagi dikatakan, 'Malam ini ada festival kembang api di dekat sungai.'"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "ほんとうですか。でも、今[いま] 風[かぜ]が とても 強[つよ]いですから、きょうは できないと 思[おも]いますよ。隣[となり]の 佐藤[さとう]さんも 「たぶん あしたに なる」と 言[い]いました。",
                id: "Benarkah? Tetapi sekarang anginnya sangat kencang, jadi saya rasa hari ini tidak bisa diadakan kok. Tetangga kita Pak Sato juga bilang, 'Mungkin jadi besok.'"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "そうですか。じゃ、行[い]く 前[まえ]に 電話[でんわ]で 聞[き]きましょう。",
                id: "Begitu ya. Kalau begitu, sebelum pergi mari kita tanya lewat telepon."
              }
            ],
            prompt: "男[おとこ]の 人[ひと]は 花火[はなび]大会[たいかい]に ついて どう 思[おも]って いますか。",
            promptId: "Bagaimana pendapat pria itu tentang festival kembang api?",
            options: [
              "風[かぜ]が 強[つよ]いから、きょうは できないと 思[おも]って います。",
              "今朝[けさ]の テレビと 同[おな]じで、きょう 夜[よる] あると 思[おも]って います。",
              "佐藤[さとう]さんと いっしょに 川[かわ]へ 行[い]きたいと 思[おも]って います。",
              "あしたも 風[かぜ]が 強[つよ]いから、見[み]ない 方[ほう]が いいと 思[おも]って います。"
            ],
            optionsId: [
              "Karena angin kencang, ia berpikir hari ini tidak bisa diadakan.",
              "Sama seperti berita TV pagi, ia berpikir malam ini tetap ada.",
              "Ia berpikir ingin pergi ke sungai bersama Pak Sato.",
              "Karena besok juga angin kencang, ia berpikir sebaiknya tidak menonton."
            ],
            answer: 0,
            quickAnswer: "Pria itu berpikir hari ini tidak bisa diadakan karena anginnya kencang (きょうは できないと 思います).",
            explain: "Perhatikan kontras antara kutipan berita TV pagi (hari ini ada) dan pendapat pembicara sekarang (karena angin kencang, hari ini tidak bisa terlaksana).",
            optionExplains: [
              "Benar: sesuai ucapan pria tersebut 「風が とても 強いですから、きょうは できないと 思いますよ」.",
              "Salah: pria itu justru meragukan berita TV pagi karena kondisi angin sekarang.",
              "Salah: Pak Sato hanya dikutip pendapatnya soal kemungkinan ditunda ke besok.",
              "Salah: tidak ada pernyataan bahwa besok juga berangin kencang atau sebaiknya tidak menonton."
            ]
          }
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
    ],
    extraSessions: [
      {
        session: 2,
        label: "Situasi Sehari-hari / Kerja",
        title: "Menjemput Tamu & Janji Kantor — めいし しゅうしょく・Pakaian",
        grammarFocus: "Mengidentifikasi orang lewat ciri pakaian (着ている・はいている・かぶっている・かけている) serta modifikasi kata benda untuk tempat dan jadwal (V-る 時間・約束・用事)",
        questions: [
          {
            id: "ch22_s2_1",
            mondaiType: "point",
            mondaiLabel: "Poin Informasi",
            situation: "Di lobi kedatangan bandara, Bu Kobayashi dan Pak Lee mencari Pak Aoki, tamu dari perusahaan mitra.",
            audioLines: [
              {
                speaker: "小林[こばやし]",
                gender: "female",
                slot: 0,
                jp: "イさん、きょう わたしたちが 迎[むか]えに 来[き]た 青木[あおき]さんは どの 人[ひと]ですか。",
                id: "Pak Lee, Pak Aoki yang hari ini kita jemput adalah orang yang mana?"
              },
              {
                speaker: "イ",
                gender: "male",
                slot: 1,
                jp: "さあ... あ、あそこに 黒[くろ]い コートを 着[き]て いる 人[ひと]が いますね。",
                id: "Entahlah... Oh, di sana ada orang yang memakai mantel hitam ya."
              },
              {
                speaker: "小林[こばやし]",
                gender: "female",
                slot: 0,
                jp: "白[しろ]い 帽子[ぼうし]を かぶって いる 人[ひと]ですか。あの 人[ひと]は 背[せ]が 高[たか]くて、めがねを かけて いますね。",
                id: "Orang yang memakai topi putih itu? Orang itu tinggi dan berkacamata ya."
              },
              {
                speaker: "イ",
                gender: "male",
                slot: 1,
                jp: "いや、青木[あおき]さんは 帽子[ぼうし]を かぶって いませんよ。黒[くろ]い コートを 着[き]て、茶色[ちゃいろ]い かばんを 持[も]って いる 人[ひと]です。あ、めがねも かけて います。",
                id: "Bukan, Pak Aoki tidak memakai topi kok. Beliau orang yang memakai mantel hitam dan membawa tas cokelat. Oh, beliau juga memakai kacamata."
              }
            ],
            prompt: "青木[あおき]さんは どの 人[ひと]ですか。",
            promptId: "Pak Aoki adalah orang yang mana?",
            options: [
              "白[しろ]い 帽子[ぼうし]を かぶって、黒[くろ]い コートを 着[き]て いる 人[ひと]です。",
              "黒[くろ]い コートを 着[き]て、めがねを かけて いない 人[ひと]です。",
              "黒[くろ]い コートを 着[き]て、めがねを かけて、茶色[ちゃいろ]い かばんを 持[も]って いる 人[ひと]です。",
              "白[しろ]い コートを 着[き]て、茶色[ちゃいろ]い 靴[くつ]を はいて いる 人[ひと]です。"
            ],
            optionsId: [
              "Orang yang memakai topi putih dan mantel hitam.",
              "Orang yang memakai mantel hitam dan tidak berkacamata.",
              "Orang yang memakai mantel hitam, berkacamata, dan membawa tas cokelat.",
              "Orang yang memakai mantel putih dan sepatu cokelat."
            ],
            answer: 2,
            quickAnswer: "Pak Aoki memakai mantel hitam, berkacamata, membawa tas cokelat, dan tidak bertopi.",
            explain: "Gabungkan seluruh ciri positif dan negatif: 「帽子を かぶって いません」「黒い コートを 着て」「茶色い かばんを 持って いる」「めがねも かけて います」.",
            optionExplains: [
              "Salah: Pak Lee menegaskan bahwa Pak Aoki tidak memakai topi.",
              "Salah: di kalimat terakhir disebutkan bahwa Pak Aoki juga memakai kacamata.",
              "Benar: seluruh ciri pakaian dan barang bawaan sesuai deskripsi Pak Lee.",
              "Salah: mantelnya hitam (bukan putih) dan sepatu cokelat tidak disebut."
            ]
          },
          {
            id: "ch22_s2_2",
            mondaiType: "task",
            mondaiLabel: "Pemahaman Tugas",
            situation: "Pak Miller menanyakan restoran makan siang kepada Bu Sato, namun Bu Sato memiliki urusan lain setelah ini.",
            audioLines: [
              {
                speaker: "ミラー",
                gender: "male",
                slot: 0,
                jp: "佐藤[さとう]さん、この 近[ちか]くで 安[やす]くて おいしい 店[みせ]を 知[し]って いますか。",
                id: "Bu Sato, apakah Anda tahu toko yang murah dan enak di dekat sini?"
              },
              {
                speaker: "佐藤[さとう]",
                gender: "female",
                slot: 1,
                jp: "ええ。駅[えき]の 南[みなみ]に ある カレーの 店[みせ]は どうですか。会社[かいしゃ]の 人[ひと]が よく 行[い]く 店[みせ]です。",
                id: "Ya. Bagaimana dengan toko kari yang ada di sebelah selatan stasiun? Itu toko yang sering dikunjungi orang-orang kantor."
              },
              {
                speaker: "ミラー",
                gender: "male",
                slot: 0,
                jp: "いいですね。きょう いっしょに 行[い]きませんか。",
                id: "Bagus ya. Hari ini mau pergi bersama?"
              },
              {
                speaker: "佐藤[さとう]",
                gender: "female",
                slot: 1,
                jp: "すみません。きょうは これから 銀行[ぎんこう]へ 行[い]く 用事[ようじ]が ありますから、行[い]く 時間[じかん]が ありません。あした いっしょに 行[い]きましょう。",
                id: "Maaf. Hari ini setelah ini saya ada urusan pergi ke bank, jadi tidak ada waktu untuk pergi. Besok mari kita pergi bersama."
              }
            ],
            prompt: "佐藤[さとう]さんは これから 何[なに]を しますか。",
            promptId: "Setelah ini, apa yang akan dilakukan Bu Sato?",
            options: [
              "銀行[ぎんこう]へ 行[い]きます。",
              "ミラーさんと カレーの 店[みせ]へ 行[い]きます。",
              "駅[えき]の 北[きた]の レストランで 昼[ひる]ごはんを 食[た]べます。",
              "会社[かいしゃ]で 会議[かいぎ]の 資料[しりょう]を 書[か]きます。"
            ],
            optionsId: [
              "Pergi ke bank.",
              "Pergi ke toko kari bersama Pak Miller.",
              "Makan siang di restoran di utara stasiun.",
              "Menulis materi rapat di kantor."
            ],
            answer: 0,
            quickAnswer: "Bu Sato akan pergi ke bank karena memiliki urusan (銀行へ 行く 用事が あります).",
            explain: "Pola 「V-る 用事[ようじ] / 時間[じかん]が あります」 menjelaskan rencana kegiatan. Bu Sato menolak ajakan makan siang hari ini dan berjanji pergi besok.",
            optionExplains: [
              "Benar: Bu Sato berkata 「きょうは これから 銀行へ 行く 用事が あります」.",
              "Salah: makan bersama di toko kari baru akan dilakukan besok, bukan sekarang.",
              "Salah: toko kari berada di selatan stasiun (南), bukan utara, dan ia tidak ke sana sekarang.",
              "Salah: penulisan materi rapat tidak dibahas."
            ]
          },
          {
            id: "ch22_s2_3",
            mondaiType: "quick_response",
            mondaiLabel: "Respons Cepat",
            situation: "Seorang rekan kerja memuji jaket yang Anda pakai dan menanyakan asal-usulnya dengan klausa modifikasi.",
            audioLines: [
              {
                speaker: "同僚[どうりょう]",
                gender: "female",
                slot: 0,
                jp: "すてきな ジャケットですね。どこで 買[か]った ジャケットですか。",
                id: "Jaket yang bagus ya. Itu jaket yang dibeli di mana?"
              }
            ],
            prompt: "どう 答[こた]えますか。",
            promptId: "Bagaimana Anda menjawab?",
            options: [
              "ええ、きのう デパートで はいた ジャケットです。",
              "先月[せんげつ] 姉[あね]が 東京[とうきょう]で 買[か]った ジャケットです。",
              "いいえ、あした 会社[かいしゃ]へ かぶる ジャケットです。",
              "はい、友[とも]だちは もう かけました。"
            ],
            optionsId: [
              "Ya, ini jaket yang saya pakai (untuk bawahan) di department store kemarin.",
              "Ini jaket yang dibeli kakak perempuan saya di Tokyo bulan lalu.",
              "Bukan, ini jaket yang akan saya pakai (di kepala) ke kantor besok.",
              "Ya, teman saya sudah memakainya (untuk kacamata)."
            ],
            answer: 1,
            quickAnswer: "Jawab menggunakan modifikasi kata benda dan partikel 「が」 untuk subjeknya: 「先月 姉が 東京で 買った ジャケットです」.",
            explain: "Jaket memakai kata kerja 「着ます」, bukan 「はきます」 (celana/sepatu), 「かぶります」 (topi), atau 「かけます」 (kacamata). Di dalam anak kalimat modifikasi, subjek 「姉」 menggunakan 「が」.",
            optionExplains: [
              "Salah: kata kerja 「はきます」 khusus untuk bawahan atau alas kaki, dan tidak menjawab tempat pembelian.",
              "Benar: tata bahasa anak kalimat modifikasi 「姉が 東京で 買った ジャケット」 tepat serta menjawab lokasi pembelian.",
              "Salah: kata kerja 「かぶります」 hanya untuk penutup kepala seperti topi.",
              "Salah: 「かけます」 dipakai untuk kacamata dan tidak menjawab pertanyaan."
            ]
          },
          {
            id: "ch22_s2_4",
            mondaiType: "nuance",
            mondaiLabel: "Nuansa & Pemahaman",
            situation: "Bu Hayashi dan Pak Tanaka saling bercerita tentang tipe rumah yang ingin mereka tinggali.",
            audioLines: [
              {
                speaker: "林[はやし]",
                gender: "female",
                slot: 0,
                jp: "田中[たなか]さんは どんな うちに 住[す]みたいですか。",
                id: "Pak Tanaka, Anda ingin tinggal di rumah yang seperti apa?"
              },
              {
                speaker: "田中[たなか]",
                gender: "male",
                slot: 1,
                jp: "わたしは 駅[えき]から 少[すこ]し 遠[とお]いですが、木[き]が たくさん ある 静[しず]かな うちに 住[す]みたいです。林[はやし]さんは？",
                id: "Saya ingin tinggal di rumah yang agak jauh dari stasiun tetapi tenang dan banyak pohon. Kalau Bu Hayashi?"
              },
              {
                speaker: "林[はやし]",
                gender: "female",
                slot: 0,
                jp: "わたしは 仕事[しごと]が 忙[いそが]しいですから、会社[かいしゃ]へ すぐ 行[い]く ことが できる 便利[べんり]な マンションが いいです。",
                id: "Karena pekerjaan saya sibuk, saya lebih suka kondominium praktis yang bisa langsung pergi ke kantor."
              },
              {
                speaker: "田中[たなか]",
                gender: "male",
                slot: 1,
                jp: "そうですね。でも、駅[えき]の 近[ちか]くの マンションは 高[たか]いと 思[おも]いますよ。",
                id: "Benar ya. Tapi kondominium di dekat stasiun menurut saya mahal lho."
              }
            ],
            prompt: "林[はやし]さんが 住[す]みたい うちは どんな うちですか。",
            promptId: "Rumah seperti apakah yang ingin ditinggali Bu Hayashi?",
            options: [
              "駅[えき]から 遠[とお]くて、木[き]が たくさん ある うちです。",
              "庭[にわ]が 広[ひろ]くて、とても 静[しず]かな うちです。",
              "安[やす]くて、会社[かいしゃ]から 遠[とお]い アパートです。",
              "会社[かいしゃ]へ すぐ 行[い]く ことが できる 便利[べんり]な マンションです。"
            ],
            optionsId: [
              "Rumah yang jauh dari stasiun dan banyak pohon.",
              "Rumah yang halamannya luas dan sangat tenang.",
              "Apartemen yang murah dan jauh dari perusahaan.",
              "Kondominium praktis yang bisa langsung pergi ke kantor."
            ],
            answer: 3,
            quickAnswer: "Bu Hayashi ingin tinggal di kondominium yang praktis dan dekat akses ke kantor.",
            explain: "Jangan tertukar antara keinginan Pak Tanaka (tenang dan banyak pohon) dan keinginan Bu Hayashi (「会社へ すぐ 行く ことが できる 便利な マンション」).",
            optionExplains: [
              "Salah: itu adalah rumah idaman Pak Tanaka, bukan Bu Hayashi.",
              "Salah: halaman luas dan tenang bukan kriteria yang disebut Bu Hayashi.",
              "Salah: Bu Hayashi justru menghindari tempat yang jauh dari kantor karena sibuk.",
              "Benar: persis merangkum klausa modifikasi yang diucapkan Bu Hayashi."
            ]
          }
        ]
      },
      {
        session: 3,
        label: "Tantangan Gaya Ujian",
        title: "Pencocokan Ciri & Jadwal — Tantangan Gaya Ujian",
        grammarFocus: "Membedakan subjek dalam klausa modifikasi (～が V-た/V-ている N), kata kerja pakaian, dan manajemen waktu (V-る 約束・時間)",
        questions: [
          {
            id: "ch22_s3_1",
            mondaiType: "point",
            mondaiLabel: "Poin Informasi",
            situation: "Seorang wanita mencari buku catatannya yang hilang di meja dan mengonfirmasinya kepada rekan prianya.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "すみません、きのう わたしが この 机[つくえ]の 上[うえ]に 置[お]いた 青[あお]い ノートを 見[み]ましたか。",
                id: "Permisi, apakah Anda melihat buku catatan biru yang kemarin saya taruh di atas meja ini?"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "青[あお]い ノートですか。今[いま]、山田[やまだ]さんが 読[よ]んで いる ノートじゃ ありませんか。",
                id: "Buku catatan biru? Bukankah itu buku catatan yang sedang dibaca Bu Yamada sekarang?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "あ、あれは 今朝[けさ] 田中[たなか]さんが 買[か]った ノートですよ。わたしの ノートは 少[すこ]し 古[ふる]くて、中[なか]に 日本語[にほんご]の 単語[たんご]が たくさん あります。",
                id: "Oh, itu buku catatan yang dibeli Pak Tanaka tadi pagi kok. Buku catatan saya agak lama dan di dalamnya ada banyak kosakata bahasa Jepang."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "ああ、その ノートは さっき 課長[かちょう]が 会議室[かいぎしつ]へ 持[も]って 行[い]きましたよ。",
                id: "Oh, buku catatan itu tadi dibawa kepala seksi ke ruang rapat lho."
              }
            ],
            prompt: "女[おんな]の 人[ひと]が 探[さが]して いる ノートは どれですか。",
            promptId: "Buku catatan manakah yang sedang dicari wanita itu?",
            options: [
              "今朝[けさ] 田中[たなか]さんが 買[か]った 新[あたら]しい ノートです。",
              "きのう 机[つくえ]の 上[うえ]に 置[お]いた 古[ふる]い 青[あお]い ノートです。",
              "きょう 図書館[としょかん]から 借[か]りた 本[ほん]です。",
              "課長[かちょう]が きのう 買[か]った 白[しろ]い ノートです。"
            ],
            optionsId: [
              "Buku catatan baru yang dibeli Pak Tanaka tadi pagi.",
              "Buku catatan biru agak lama yang ditaruh di atas meja kemarin.",
              "Buku yang dipinjam dari perpustakaan hari ini.",
              "Buku catatan putih yang dibeli kepala seksi kemarin."
            ],
            answer: 1,
            quickAnswer: "Ia mencari buku catatan biru agak lama yang ia taruh di meja kemarin (dan kini dibawa kepala seksi).",
            explain: "Klausa modifikasi membantu membedakan benda sejenis: buku yang dibaca Bu Yamada adalah milik Pak Tanaka yang dibeli tadi pagi, sedangkan yang dicari si wanita adalah buku biru agak lama yang ditaruhnya di meja kemarin.",
            optionExplains: [
              "Salah: itu adalah buku yang sedang dibaca Bu Yamada, bukan buku yang dicari.",
              "Benar: sesuai ciri yang dijelaskan wanita itu di awal dan tengah percakapan.",
              "Salah: buku pinjaman perpustakaan tidak disebut dalam dialog.",
              "Salah: kepala seksi membawa buku si wanita ke ruang rapat, bukan membeli buku putih."
            ]
          },
          {
            id: "ch22_s3_2",
            mondaiType: "task",
            mondaiLabel: "Pemahaman Tugas",
            situation: "Dua teman mengatur jam menonton film hari Minggu agar tidak bentrok dengan jadwal lain.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "今週[こんしゅう]の 日曜日[にちようび]、いっしょに 映画[えいが]を 見[み]に 行[い]きませんか。",
                id: "Hari Minggu minggu ini, mau pergi menonton film bersama?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "日曜日[にちようび]ですか。午前[ごぜん]は 友[とも]だちと テニスを する 約束[やくそく]が あります。午後[ごご] 二時[にじ]からは アルバイトが あります。",
                id: "Hari Minggu ya? Pagi ada janji bermain tenis dengan teman. Mulai pukul 2 siang ada kerja paruh waktu."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "そうですか。じゃ、夜[よる] 七時[しちじ]ごろは どうですか。",
                id: "Begitu ya. Kalau begitu, sekitar pukul 7 malam bagaimana?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "六時[ろくじ]に アルバイトが 終[お]わりますから、七時[しちじ]は 大丈夫[だいじょうぶ]です。七時[しちじ]の 映画[えいが]を 見[み]ましょう。",
                id: "Karena kerja paruh waktunya selesai pukul 6, pukul 7 bisa. Ayo menonton film pukul 7."
              }
            ],
            prompt: "二人[ふたり]は 日曜日[にちようび]の 何時[なんじ]に 映画[えいが]を 見[み]ますか。",
            promptId: "Pukul berapa mereka berdua akan menonton film pada hari Minggu?",
            options: [
              "午前[ごぜん] 十時[じゅうじ]に 見[み]ます。",
              "午後[ごご] 二時[にじ]に 見[み]ます。",
              "午後[ごご] 六時[ろくじ]に 見[み]ます。",
              "午後[ごご] 七時[しちじ]に 見[み]ます。"
            ],
            optionsId: [
              "Menonton pukul 10 pagi.",
              "Menonton pukul 2 siang.",
              "Menonton pukul 6 sore.",
              "Menonton pukul 7 malam."
            ],
            answer: 3,
            quickAnswer: "Mereka menonton film pukul 7 malam setelah kerja paruh waktu selesai pukul 6.",
            explain: "Perhatikan seluruh jadwal penghalang: pagi bermain tenis, pukul 2-6 kerja paruh waktu, dan pukul 7 malam adalah waktu yang disepakati.",
            optionExplains: [
              "Salah: pagi hari wanita itu sudah ada janji bermain tenis.",
              "Salah: pukul 2 siang adalah jam mulai kerja paruh waktu.",
              "Salah: pukul 6 sore adalah jam selesainya kerja paruh waktu, bukan jam film.",
              "Benar: wanita itu menyetujui 「七時の 映画を 見ましょう」."
            ]
          },
          {
            id: "ch22_s3_3",
            mondaiType: "quick_response",
            mondaiLabel: "Respons Cepat",
            situation: "Seseorang menunjuk seorang pria berdasi merah di dalam foto dan menanyakan siapa dia.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "この 写真[しゃしん]の 中[なか]で、赤[あか]い ネクタイを して いる 人[ひと]は だれですか。",
                id: "Di dalam foto ini, orang yang memakai dasi merah itu siapa?"
              }
            ],
            prompt: "どう 答[こた]えますか。",
            promptId: "Bagaimana Anda menjawab?",
            options: [
              "先月[せんげつ] インドネシアから 来[き]た ミラーさんです。",
              "いいえ、赤[あか]い ネクタイを かぶって いません。",
              "社長[しゃちょう]が 部長[ぶちょう]に はいて います。",
              "きのう 駅[えき]へ 行[い]く 約束[やくそく]が ありません。"
            ],
            optionsId: [
              "Itu Pak Miller yang datang dari Indonesia bulan lalu.",
              "Tidak, tidak memakai (di kepala) dasi merah.",
              "Direktur memakainya (untuk bawahan) kepada kepala bagian.",
              "Kemarin tidak ada janji pergi ke stasiun."
            ],
            answer: 0,
            quickAnswer: "Jawab pertanyaan 「だれですか」 dengan klausa modifikasi yang menjelaskan identitas orang tersebut.",
            explain: "Untuk dasi, jam tangan, dan aksesori serupa dipakai kata kerja 「します」 (ネクタイを して いる 人). Jawaban alami menjelaskan siapa orang itu dengan klausa modifikasi 「先月 インドネシアから 来た ミラーさん」.",
            optionExplains: [
              "Benar: menjawab identitas orang secara tepat dan gramatikal.",
              "Salah: dasi tidak memakai 「かぶります」 dan pertanyaan menanyakan siapa, bukan ya/tidak.",
              "Salah: 「はきます」 untuk bawahan/sepatu dan struktur kalimat tidak masuk akal.",
              "Salah: tidak menjawab pertanyaan mengenai orang dalam foto."
            ]
          },
          {
            id: "ch22_s3_4",
            mondaiType: "nuance",
            mondaiLabel: "Nuansa & Pemahaman",
            situation: "Dua orang melihat foto kamar apartemen baru milik Bu Suzuki yang masih kosong tanpa perabot.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "これ、鈴木[すずき]さんが 先週[せんしゅう] 引[ひ]っ越[こ]した 新[あたら]しい アパートの 写真[しゃしん]ですよ。",
                id: "Ini foto apartemen baru tempat Bu Suzuki pindah minggu lalu lho."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "わあ、きれいですね。でも、部屋[へや]の 中[なか]に テーブルや いすが 全然[ぜんぜん] ありませんね。",
                id: "Wah, bersih ya. Tetapi di dalam kamar sama sekali tidak ada meja maupun kursi ya."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "ええ。鈴木[すずき]さんは 「仕事[しごと]が 忙[いそが]しくて、家具[かぐ]を 買[か]う 時間[じかん]が まだ ない」と 言[い]いました。今週[こんしゅう]の 土曜日[どようび]に デパートへ 買[か]いに 行[い]くと 言[い]いました。",
                id: "Ya. Bu Suzuki bilang, 'Karena pekerjaan sibuk, saya belum ada waktu untuk membeli perabot.' Beliau bilang hari Sabtu minggu ini akan pergi membelinya ke department store."
              }
            ],
            prompt: "鈴木[すずき]さんの 部屋[へや]に どうして テーブルや いすが ありませんか。",
            promptId: "Mengapa di kamar Bu Suzuki belum ada meja atau kursi?",
            options: [
              "鈴木[すずき]さんは テーブルや いすが 嫌[きら]いですから。",
              "新[あたら]しい アパートの 部屋[へや]が とても 狭[せま]いですから。",
              "仕事[しごと]が 忙[いそが]しくて、買[か]う 時間[じかん]が まだ ありませんから。",
              "今週[こんしゅう]の 土曜日[どようび]に 友[とも]だちが 住[す]む 約束[やくそく]が ありますから。"
            ],
            optionsId: [
              "Karena Bu Suzuki membenci meja dan kursi.",
              "Karena kamar apartemen barunya sangat sempit.",
              "Karena sibuk bekerja sehingga belum ada waktu untuk membeli.",
              "Karena pada hari Sabtu minggu ini ada janji teman akan tinggal di sana."
            ],
            answer: 2,
            quickAnswer: "Karena sibuk bekerja sehingga belum ada waktu untuk membeli perabot (買う 時間が まだ ない).",
            explain: "Pola 「V-る 時間[じかん]が ありません」 (tidak ada waktu untuk...) dipakai di dalam kutipan ucapan Bu Suzuki untuk menjelaskan alasan kamarnya masih kosong.",
            optionExplains: [
              "Salah: ia bukan tidak suka, melainkan justru akan membelinya hari Sabtu nanti.",
              "Salah: ukuran kamar sempit tidak pernah disebut.",
              "Benar: persis sesuai alasan yang dikutip dari Bu Suzuki.",
              "Salah: hari Sabtu itu ia akan pergi membeli perabot ke department store, bukan janji teman tinggal."
            ]
          }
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
    ],
    extraSessions: [
      {
        session: 2,
        label: "Situasi Sehari-hari / Kerja",
        title: "Mesin Kantor, Rute & Kebiasaan — ～とき・～と・場所[ばしょ] を V",
        grammarFocus: "Urutan penggunaan alat kantor dan petunjuk jalan dengan ～と dan partikel gerak を, serta kebiasaan waktu dengan ～とき",
        questions: [
          {
            id: "ch23_s2_1",
            mondaiType: "task",
            mondaiLabel: "Pemahaman Tugas",
            situation: "Di kantor, resepsionis mengajari Pak Santos langkah menggunakan mesin fotokopi baru.",
            audioLines: [
              {
                speaker: "サントス",
                gender: "male",
                slot: 0,
                jp: "すみません、この 新[あたら]しい コピー機[き]の 使[つか]い方[かた]が わかりません。",
                id: "Permisi, saya tidak tahu cara menggunakan mesin fotokopi baru ini."
              },
              {
                speaker: "受付[うけつけ]",
                gender: "female",
                slot: 1,
                jp: "まず 紙[かみ]を ここに 置[お]いて、右[みぎ]の 小[ちい]さい ところへ 社員[しゃいん]カードを 入[い]れて ください。カードが ないと、コピーが できません。",
                id: "Pertama-tama letakkan kertas di sini, lalu masukkan kartu karyawan ke tempat kecil di sebelah kanan. Kalau tidak ada kartu, tidak bisa memfotokopi."
              },
              {
                speaker: "サントス",
                gender: "male",
                slot: 0,
                jp: "わかりました。カードを 入[い]れて、それから どう しますか。",
                id: "Mengerti. Setelah memasukkan kartu, lalu bagaimana?"
              },
              {
                speaker: "受付[うけつけ]",
                gender: "female",
                slot: 1,
                jp: "緑[みどり]の ボタンを 押[お]すと、すぐ コピーが 出[で]ますよ。",
                id: "Kalau menekan tombol hijau, fotokopinya langsung keluar kok."
              }
            ],
            prompt: "コピーを する とき、最初[さいしょ]に 何[なに]を しますか。",
            promptId: "Saat memfotokopi, apa yang dilakukan pertama kali?",
            options: [
              "緑[みどり]の ボタンを 押[お]します。",
              "コピーしたい 紙[かみ]を 置[お]きます。",
              "社員[しゃいん]カードを 外[そと]へ 出[だ]します。",
              "赤[あか]い ボタンを 押[お]して、紙[かみ]を 切[き]ります。"
            ],
            optionsId: [
              "Menekan tombol hijau.",
              "Meletakkan kertas yang ingin difotokopi.",
              "Mengeluarkan kartu karyawan ke luar.",
              "Menekan tombol merah lalu memotong kertas."
            ],
            answer: 1,
            quickAnswer: "Langkah pertama adalah meletakkan kertas (まず 紙を ここに 置いて).",
            explain: "Perhatikan urutan instruksi: (1) letakkan kertas (まず 紙を 置いて), (2) masukkan kartu karyawan, (3) tekan tombol hijau sehingga fotokopi otomatis keluar (押すと、すぐ コピーが 出ます).",
            optionExplains: [
              "Salah: menekan tombol hijau adalah langkah terakhir untuk mengeluarkan hasil fotokopi.",
              "Benar: resepsionis memulai instruksi dengan 「まず 紙を ここに 置いて」.",
              "Salah: kartu karyawan harus dimasukkan (入れて), bukan dikeluarkan.",
              "Salah: tombol merah dan memotong kertas tidak ada dalam penjelasan."
            ]
          },
          {
            id: "ch23_s2_2",
            mondaiType: "point",
            mondaiLabel: "Poin Informasi",
            situation: "Bu Kimura menanyakan rute dari stasiun menuju restoran tempat makan malam kantor kepada Pak Takahashi.",
            audioLines: [
              {
                speaker: "木村[きむら]",
                gender: "female",
                slot: 0,
                jp: "高橋[たかはし]さん、きょうの 夜[よる]の レストランは 駅[えき]から どうやって 行[い]きますか。",
                id: "Pak Takahashi, bagaimana cara pergi dari stasiun ke restoran malam ini?"
              },
              {
                speaker: "高橋[たかはし]",
                gender: "male",
                slot: 1,
                jp: "駅[えき]の 北口[きたぐち]を 出[で]て、大[おお]きい 通[とお]りを まっすぐ 行[い]きます。",
                id: "Keluar dari pintu utara stasiun, lalu berjalan lurus menyusuri jalan besar."
              },
              {
                speaker: "木村[きむら]",
                gender: "female",
                slot: 0,
                jp: "北口[きたぐち]ですね。それから どこで 曲[ま]がりますか。",
                id: "Pintu utara ya. Setelah itu belok di mana?"
              },
              {
                speaker: "高橋[たかはし]",
                gender: "male",
                slot: 1,
                jp: "銀行[ぎんこう]の 角[かど]を 右[みぎ]へ 曲[ま]がると、左[ひだり]に 小[ちい]さい 公園[こうえん]が あります。レストランは その 公園[こうえん]の 前[まえ]です。",
                id: "Kalau belok kanan di sudut bank, di sebelah kiri ada taman kecil. Restorannya ada di depan taman itu."
              }
            ],
            prompt: "高橋[たかはし]さんの 説明[せつめい]と 合[あ]って いるのは どれですか。",
            promptId: "Manakah yang sesuai dengan penjelasan Pak Takahashi?",
            options: [
              "駅[えき]の 南口[みなみぐち]を 出[で]て、左[ひだり]へ 曲[ま]がります。",
              "公園[こうえん]の 角[かど]を 左[ひだり]へ 曲[ま]がると、右[みぎ]に 銀行[ぎんこう]が あります。",
              "駅[えき]の 前[まえ]の 橋[はし]を 渡[わた]ると、すぐ レストランが あります。",
              "銀行[ぎんこう]の 角[かど]を 右[みぎ]へ 曲[ま]がると、左[ひだり]に 公園[こうえん]が あります。"
            ],
            optionsId: [
              "Keluar dari pintu selatan stasiun, lalu belok kiri.",
              "Kalau belok kiri di sudut taman, di kanan ada bank.",
              "Kalau menyeberangi jembatan di depan stasiun, langsung ada restoran.",
              "Kalau belok kanan di sudut bank, di kiri ada taman."
            ],
            answer: 3,
            quickAnswer: "Belok kanan di sudut bank, lalu di sebelah kiri ada taman kecil (レストランは 公園の 前).",
            explain: "Dalam penunjuk arah Bab 23, titik keluar/melintas memakai 「を」 (北口を 出て、通りを まっすぐ 行きます、角を 右へ 曲がります) dan penanda hal yang langsung terlihat memakai 「～と」.",
            optionExplains: [
              "Salah: pintu keluarnya adalah pintu utara (北口) dan belok ke kanan (右へ), bukan selatan dan kiri.",
              "Salah: sudut belokannya di bank (銀行の 角), bukan di taman, dan beloknya ke kanan.",
              "Salah: tidak ada jembatan yang disebut dalam rute.",
              "Benar: persis sesuai kalimat terakhir Pak Takahashi."
            ]
          },
          {
            id: "ch23_s2_3",
            mondaiType: "quick_response",
            mondaiLabel: "Respons Cepat",
            situation: "Seorang rekan kerja bertanya apa yang Anda lakukan saat menemukan kanji yang tidak diketahui artinya.",
            audioLines: [
              {
                speaker: "同僚[どうりょう]",
                gender: "male",
                slot: 0,
                jp: "仕事[しごと]で わからない 漢字[かんじ]が ある とき、どう しますか。",
                id: "Saat di pekerjaan ada kanji yang tidak kamu mengerti, bagaimana kamu mengatasinya?"
              }
            ],
            prompt: "どう 答[こた]えますか。",
            promptId: "Bagaimana Anda menjawab?",
            options: [
              "すぐ 辞書[じしょ]を 見[み]たり、同僚[どうりょう]に 聞[き]いたり します。",
              "きのう 漢字[かんじ]を 書[か]いた とき、ペンが あります。",
              "漢字[かんじ]を 忘[わす]れないと、橋[はし]を 渡[わた]ります。",
              "わからない とき、いつ 辞書[じしょ]に 住[す]みます。"
            ],
            optionsId: [
              "Saya langsung melihat kamus atau bertanya kepada rekan kerja.",
              "Kemarin waktu menulis kanji, ada pulpen.",
              "Kalau tidak lupa kanji, saya menyeberangi jembatan.",
              "Ketika tidak mengerti, kapan tinggal di kamus."
            ],
            answer: 0,
            quickAnswer: "Jawab kebiasaan Anda dengan pola yang wajar seperti 「辞書を 見たり、同僚に 聞いたり します」.",
            explain: "Pertanyaan menggunakan 「～とき、どう しますか」 menanyakan kebiasaan atau langkah yang diambil saat kondisi tertentu terjadi.",
            optionExplains: [
              "Benar: menjawab kebiasaan yang sangat wajar dan alami saat menemui kanji sulit.",
              "Salah: hanya menyebut kejadian kemarin dan ada pulpen, tidak menjawab pertanyaan kebiasaan.",
              "Salah: tidak masuk akal antara lupa kanji dan menyeberangi jembatan.",
              "Salah: kalimat tidak bermakna secara logika maupun tata bahasa."
            ]
          },
          {
            id: "ch23_s2_4",
            mondaiType: "nuance",
            mondaiLabel: "Nuansa & Pemahaman",
            situation: "Bu Yamada dan Pak Watanabe saling bercerita tentang kebiasaan saat keluar rumah, pulang ke rumah, dan ketika sakit.",
            audioLines: [
              {
                speaker: "山田[やまだ]",
                gender: "female",
                slot: 0,
                jp: "渡辺[わたなべ]さんは いつも 朝[あさ] うちを 出[で]る とき、何[なに]を しますか。",
                id: "Pak Watanabe, biasanya pagi hari saat keluar rumah, Anda melakukan apa?"
              },
              {
                speaker: "渡辺[わたなべ]",
                gender: "male",
                slot: 1,
                jp: "うちを 出[で]る とき、窓[まど]と 電気[でんき]を チェックして、「いってきます」と 言[い]います。山田[やまだ]さんは？",
                id: "Saat mau keluar rumah, saya memeriksa jendela dan lampu, lalu berkata 'Ittekimasu.' Kalau Bu Yamada?"
              },
              {
                speaker: "山田[やまだ]",
                gender: "female",
                slot: 0,
                jp: "わたしは うちへ 帰[かえ]った とき、すぐ 手[て]を 洗[あら]います。でも、病気[びょうき]の とき、料理[りょうり]を 作[つく]る 元気[げんき]が ありませんから、スーパーで お弁当[べんとう]を 買[か]います。",
                id: "Saya saat sudah pulang ke rumah langsung mencuci tangan. Tapi saat sakit, saya tidak punya tenaga untuk memasak, jadi saya membeli bento di supermarket."
              }
            ],
            prompt: "山田[やまだ]さんは うちへ 帰[かえ]った とき、すぐ 何[なに]を しますか。",
            promptId: "Saat sudah pulang ke rumah, apa yang langsung dilakukan Bu Yamada?",
            options: [
              "窓[まど]と 電気[でんき]を チェックします。",
              "すぐ スーパーへ お弁当[べんとう]を 買[か]いに 行[い]きます。",
              "すぐ 手[て]を 洗[あら]います。",
              "「いってきます」と 言[い]います。"
            ],
            optionsId: [
              "Memeriksa jendela dan lampu.",
              "Langsung pergi ke supermarket membeli bento.",
              "Langsung mencuci tangan.",
              "Mengucapkan 'Ittekimasu.'"
            ],
            answer: 2,
            quickAnswer: "Saat pulang ke rumah, Bu Yamada langsung mencuci tangan (すぐ 手を 洗います).",
            explain: "Perhatikan tiga kondisi 「～とき」 berbeda dalam dialog: keluar rumah (Pak Watanabe), pulang ke rumah (Bu Yamada: cuci tangan), dan saat sakit (Bu Yamada: beli bento).",
            optionExplains: [
              "Salah: memeriksa jendela dan lampu adalah kebiasaan Pak Watanabe saat keluar rumah.",
              "Salah: membeli bento di supermarket dilakukan saat sedang sakit (病気の とき).",
              "Benar: Bu Yamada berkata 「うちへ 帰った とき、すぐ 手を 洗います」.",
              "Salah: 「いってきます」 diucapkan Pak Watanabe saat keluar rumah."
            ]
          }
        ]
      },
      {
        session: 3,
        label: "Tantangan Gaya Ujian",
        title: "Kontras V-る/V-た とき & Arah — Tantangan Gaya Ujian",
        grammarFocus: "Membedakan waktu sebelum vs sesudah aksi (V-る とき vs V-た とき), petunjuk belokan dengan ～ないで dan ～と, serta aturan ruangan",
        questions: [
          {
            id: "ch23_s3_1",
            mondaiType: "nuance",
            mondaiLabel: "Nuansa & Pemahaman",
            situation: "Dua teman membicarakan waktu Pak Miller membeli kartu pos bergambar saat berkunjung ke museum kemarin.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "ミラーさん、きのう 博物館[はくぶつかん]で すてきな 絵葉書[えはがき]を 買[か]いましたね。見学[けんがく]の 前[まえ]に 買[か]いましたか。",
                id: "Pak Miller kemarin membeli kartu pos bergambar yang bagus di museum ya. Apakah membelinya sebelum berkeliling melihat pameran?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "あ、わたしも いっしょに 行[い]きましたよ。ミラーさんは 博物館[はくぶつかん]へ 入[はい]る とき、きっぷを 買[か]いました。それから、絵[え]を 全部[ぜんぶ] 見[み]て 博物館[はくぶつかん]から 出[で]た とき、売店[ばいてん]で 絵葉書[えはがき]を 買[か]いましたよ。",
                id: "Oh, saya juga ikut pergi lho. Saat masuk ke museum, Pak Miller membeli tiket. Lalu setelah melihat semua lukisan dan keluar dari museum, ia membeli kartu pos di kios."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "そうですか。見学[けんがく]の 帰[かえ]りに 買[か]いましたね。",
                id: "Begitu ya. Membelinya waktu pulang setelah berkeliling ya."
              }
            ],
            prompt: "ミラーさんは いつ 絵葉書[えはがき]を 買[か]いましたか。",
            promptId: "Kapan Pak Miller membeli kartu pos bergambar?",
            options: [
              "博物館[はくぶつかん]へ 入[はい]る 前[まえ]に 買[か]いました。",
              "博物館[はくぶつかん]から 出[で]た とき、買[か]いました。",
              "博物館[はくぶつかん]へ 入[はい]る とき、きっぷと いっしょに 買[か]いました。",
              "絵[え]を 見[み]て いる とき、売店[ばいてん]で 買[か]いました。"
            ],
            optionsId: [
              "Membelinya sebelum masuk ke museum.",
              "Membelinya saat sudah keluar dari museum.",
              "Membelinya bersama tiket saat hendak masuk ke museum.",
              "Membelinya di kios saat sedang melihat lukisan."
            ],
            answer: 1,
            quickAnswer: "Pak Miller membeli kartu pos ketika sudah keluar dari museum (出た とき) setelah selesai melihat pameran.",
            explain: "Kontras klasik Bab 23: 「入る とき」 (saat hendak masuk) membeli tiket, sedangkan 「出た とき」 (setelah keluar) membeli kartu pos.",
            optionExplains: [
              "Salah: sebelum masuk, ia hanya membeli tiket masuk.",
              "Benar: persis sesuai ucapan 「博物館から 出た とき、売店で 絵葉書を 買いました」.",
              "Salah: kartu pos tidak dibeli bersamaan dengan tiket masuk.",
              "Salah: ia membelinya setelah selesai melihat semua lukisan dan keluar."
            ]
          },
          {
            id: "ch23_s3_2",
            mondaiType: "task",
            mondaiLabel: "Pemahaman Tugas",
            situation: "Seorang pejalan kaki menanyakan arah ke perpustakaan kepada polisi di pos polisi.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "すみません、図書館[としょかん]は どこですか。",
                id: "Permisi, di mana perpustakaan?"
              },
              {
                speaker: "警官[けいかん]",
                gender: "male",
                slot: 1,
                jp: "この 道[みち]を まっすぐ 行[い]って ください。少[すこ]し 行[い]くと、左[ひだり]に 大[おお]きい デパートが あります。その デパートの 前[まえ]の 交差点[こうさてん]を 左[ひだり]へ 曲[ま]がらないで、右[みぎ]へ 曲[ま]がって ください。",
                id: "Jalan lurus di jalan ini. Kalau jalan sebentar, di sebelah kiri ada department store besar. Di persimpangan depan department store itu jangan belok kiri, beloklah ke kanan."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "右[みぎ]ですね。それから どう しますか。",
                id: "Ke kanan ya. Setelah itu bagaimana?"
              },
              {
                speaker: "警官[けいかん]",
                gender: "male",
                slot: 1,
                jp: "右[みぎ]へ 曲[ま]がって、川[かわ]の 橋[はし]を 渡[わた]ると、すぐ 左[ひだり]に 図書館[としょかん]が あります。",
                id: "Setelah belok kanan, kalau menyeberangi jembatan sungai, langsung di sebelah kiri ada perpustakaan."
              }
            ],
            prompt: "女[おんな]の 人[ひと]は デパートの 前[まえ]の 交差点[こうさてん]を どう しますか。",
            promptId: "Apa yang harus dilakukan wanita itu di persimpangan depan department store?",
            options: [
              "右[みぎ]へ 曲[ま]がって、橋[はし]を 渡[わた]ります。",
              "左[ひだり]へ 曲[ま]がって、橋[はし]を 渡[わた]ります。",
              "曲[ま]がらないで、まっすぐ 行[い]きます。",
              "デパートの 前[まえ]で 警官[けいかん]を 待[ま]ちます。"
            ],
            optionsId: [
              "Belok kanan, lalu menyeberangi jembatan.",
              "Belok kiri, lalu menyeberangi jembatan.",
              "Tidak berbelok, berjalan lurus terus.",
              "Menunggu polisi di depan department store."
            ],
            answer: 0,
            quickAnswer: "Ia harus belok kanan (jangan belok kiri!), lalu menyeberangi jembatan sungai.",
            explain: "Soal ini mengetes perhatian terhadap penyangkalan arah 「左へ 曲がらないで、右へ 曲がって ください」 agar tidak tertukar dengan posisi department store yang ada di sebelah kiri jalan.",
            optionExplains: [
              "Benar: setelah belok kanan di persimpangan depan department store, ia menyeberangi jembatan.",
              "Salah: department store memang di kiri, tetapi polisi melarang belok kiri (左へ 曲がらないで).",
              "Salah: ia harus belok kanan di persimpangan tersebut.",
              "Salah: tidak ada instruksi untuk menunggu polisi."
            ]
          },
          {
            id: "ch23_s3_3",
            mondaiType: "quick_response",
            mondaiLabel: "Respons Cepat",
            situation: "Seorang teman kedinginan dan menanyakan cara mematikan AC di ruangan.",
            audioLines: [
              {
                speaker: "友[とも]だち",
                gender: "male",
                slot: 0,
                jp: "部屋[へや]が とても 寒[さむ]いですね。この エアコン、どうやって 消[け]しますか。",
                id: "Kamarnya dingin sekali ya. AC ini bagaimana cara mematikannya?"
              }
            ],
            prompt: "どう 答[こた]えますか。",
            promptId: "Bagaimana Anda menjawab?",
            options: [
              "その 電源[でんげん]を 消[け]した とき、とても 寒[さむ]く なりました。",
              "部屋[へや]へ 入[はい]らないと、エアコンを つけますよ。",
              "上[うえ]の 四角[しかく]い ボタンを 押[お]すと、止[と]まりますよ。",
              "エアコンを 止[と]める とき、窓[まど]を 渡[わた]って ください。"
            ],
            optionsId: [
              "Saat mematikan dayanya, menjadi sangat dingin.",
              "Kalau tidak masuk kamar, menyalakan AC lho.",
              "Kalau menekan tombol persegi di bagian atas, akan berhenti kok.",
              "Saat mematikan AC, silakan seberangi jendela."
            ],
            answer: 2,
            quickAnswer: "Jelaskan mekanisme alat dengan 「V-る と」: 「上の 四角い ボタンを 押すと、止まりますよ」.",
            explain: "Untuk menjawab cara mengoperasikan alat elektronik atau tombol, pola 「～と」 (jika melakukan X, pasti terjadi Y) adalah pola yang paling natural di Bab 23.",
            optionExplains: [
              "Salah: mematikan AC tidak membuat ruangan jadi dingin dan bentuk 「～た とき」 tidak menjelaskan cara kerja tombol.",
              "Salah: tidak masuk kamar lalu menyalakan AC tidak menjawab cara mematikan AC.",
              "Benar: menjelaskan secara tepat tombol mana yang ditekan beserta akibat otomatisnya.",
              "Salah: 「窓を 渡って」 (menyeberangi jendela) salah pemakaian kata kerja dan tidak masuk akal."
            ]
          },
          {
            id: "ch23_s3_4",
            mondaiType: "point",
            mondaiLabel: "Poin Informasi",
            situation: "Dua mahasiswa membahas aturan menggunakan ruang komputer kampus dan cara mematikan perangkat.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "この パソコンの 部屋[へや]に 入[はい]る とき、靴[くつ]を 脱[ぬ]がなければ なりませんか。",
                id: "Saat masuk ke ruang komputer ini, apakah harus melepas sepatu?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "いいえ、靴[くつ]は 脱[ぬ]がなくても いいです。でも、飲[の]み物[もの]を 持[も]って 入[はい]っては いけません。それから、帰[かえ]る とき、部屋[へや]の 電気[でんき]を 消[け]して ください。",
                id: "Tidak, tidak perlu melepas sepatu. Tetapi tidak boleh masuk sambil membawa minuman. Lalu, saat pulang, tolong matikan lampu ruangan."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "わかりました。机[つくえ]の 上[うえ]の パソコンも 消[け]しますか。",
                id: "Mengerti. Apakah komputer di atas meja juga dimatikan?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "ええ、この ボタンを 押[お]すと、パソコンが 止[と]まりますから、帰[かえ]る とき 押[お]して ください。",
                id: "Ya, kalau menekan tombol ini komputer akan berhenti, jadi silakan tekan saat hendak pulang."
              }
            ],
            prompt: "この 部屋[へや]で しては いけない ことは 何[なに]ですか。",
            promptId: "Hal apa yang tidak boleh dilakukan di ruangan ini?",
            options: [
              "靴[くつ]を はいて 部屋[へや]に 入[はい]ることです。",
              "帰[かえ]る とき 部屋[へや]の 電気[でんき]を 消[け]すことです。",
              "ボタンを 押[お]して パソコンを 止[と]めることです。",
              "飲[の]み物[もの]を 持[も]って 部屋[へや]に 入[はい]ることです。"
            ],
            optionsId: [
              "Memakai sepatu lalu masuk ke ruangan.",
              "Mematikan lampu ruangan saat hendak pulang.",
              "Menekan tombol untuk mematikan komputer.",
              "Membawa minuman lalu masuk ke ruangan."
            ],
            answer: 3,
            quickAnswer: "Hal yang dilarang adalah masuk membawa minuman (飲み物を 持って 入っては いけません).",
            explain: "Bedakan izin 「～なくても いいです」 (sepatu tidak perlu dilepas) dan kewajiban 「～て ください」 (matikan lampu dan komputer) dari larangan 「～ては いけません」 (dilarang membawa minuman).",
            optionExplains: [
              "Salah: melepas sepatu tidak wajib, jadi masuk memakai sepatu diperbolehkan.",
              "Salah: mematikan lampu saat pulang justru merupakan aturan yang harus dilakukan.",
              "Salah: mematikan komputer saat pulang justru diperintahkan.",
              "Benar: wanita itu melarang dengan tegas 「飲み物を 持って 入っては いけません」."
            ]
          }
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
    ],
    extraSessions: [
      {
        session: 2,
        label: "Situasi Sehari-hari / Kerja",
        title: "Saling Membantu di Kantor & Liburan — くれます・～て あげます/もらいます",
        grammarFocus: "Menentukan pemberi dan penerima barang maupun jasa di lingkungan kerja dan keluarga (くれます・～てあげます・～てもらいます・～てくれます)",
        questions: [
          {
            id: "ch24_s2_1",
            mondaiType: "point",
            mondaiLabel: "Poin Informasi",
            situation: "Di kantor, Pak Santos dan Bu Sato membicarakan persiapan materi presentasi hari ini dan pembagian bantuan antarrekan.",
            audioLines: [
              {
                speaker: "サントス",
                gender: "male",
                slot: 0,
                jp: "佐藤[さとう]さん、きょうの 発表[はっぴょう]の 資料[しりょう]は もう できましたか。",
                id: "Bu Sato, apakah materi presentasi hari ini sudah selesai?"
              },
              {
                speaker: "佐藤[さとう]",
                gender: "female",
                slot: 1,
                jp: "ええ、きのう 先輩[せんぱい]の 山田[やまだ]さんが 日本語[にほんご]の まちがいを 直[なお]して くれました。それで、グラフは わたしが 後輩[こうはい]の イさんに 作[つく]って もらいました。",
                id: "Ya, kemarin senior saya Bu Yamada memperbaiki kesalahan bahasa Jepangnya. Lalu, grafiknya saya minta dibuatkan oleh junior saya, Pak Lee."
              },
              {
                speaker: "サントス",
                gender: "male",
                slot: 0,
                jp: "そうですか。それは よかったですね。じゃ、今[いま]から 会議室[かいぎしつ]へ 椅子[いす]を 持[も]って 行[い]きましょうか。わたしが 手伝[てつだ]って あげますよ。",
                id: "Begitu ya. Syukurlah. Kalau begitu, sekarang mari kita bawa kursi ke ruang rapat. Saya bantu ya."
              },
              {
                speaker: "佐藤[さとう]",
                gender: "female",
                slot: 1,
                jp: "ありがとう ございます。お願[ねが]いします。",
                id: "Terima kasih banyak. Mohon bantuannya."
              }
            ],
            prompt: "グラフは だれが 作[つく]りましたか。",
            promptId: "Siapakah yang membuat grafik?",
            options: [
              "山田[やまだ]さんが 作[つく]りました。",
              "イさんが 作[つく]りました。",
              "佐藤[さとう]さんが 作[つく]りました。",
              "サントスさんが 作[つく]りました。"
            ],
            optionsId: [
              "Bu Yamada yang membuatnya.",
              "Pak Lee yang membuatnya.",
              "Bu Sato yang membuatnya.",
              "Pak Santos yang membuatnya."
            ],
            answer: 1,
            quickAnswer: "Pak Lee yang membuat grafik karena Bu Sato berkata 「イさんに 作って もらいました」.",
            explain: "Dalam 「A は B に V-て もらいます」, pelakunya adalah B (yang ditandai partikel 「に」). Jadi Bu Sato menerima bantuan berupa pembuatan grafik dari Pak Lee (イさん).",
            optionExplains: [
              "Salah: Bu Yamada membantu memperbaiki kesalahan bahasa Jepang, bukan membuat grafik.",
              "Benar: dari kalimat 「イさんに 作って もらいました」, pembuat grafiknya adalah Pak Lee.",
              "Salah: Bu Sato adalah penerima bantuan yang meminta Pak Lee membuatkan grafik.",
              "Salah: Pak Santos baru akan membantu membawa kursi ke ruang rapat."
            ]
          },
          {
            id: "ch24_s2_2",
            mondaiType: "task",
            mondaiLabel: "Pemahaman Tugas",
            situation: "Bu Hayashi melihat Pak Miller membawa barang berat di kantor dan menanyakan bantuan apa yang diperlukan.",
            audioLines: [
              {
                speaker: "林[はやし]",
                gender: "female",
                slot: 0,
                jp: "ミラーさん、とても 大[おお]きくて 重[おも]い 荷物[にもつ]ですね。どこへ 持[も]って 行[い]きますか。",
                id: "Pak Miller, barang yang sangat besar dan berat ya. Mau dibawa ke mana?"
              },
              {
                speaker: "ミラー",
                gender: "male",
                slot: 1,
                jp: "ええ、三階[さんがい]の 会議室[かいぎしつ]です。さっき 課長[かちょう]が 部屋[へや]を 案内[あんない]して くれました。",
                id: "Ya, ke ruang rapat lantai 3. Tadi kepala seksi sudah menunjukkan ruangannya kepada saya."
              },
              {
                speaker: "林[はやし]",
                gender: "female",
                slot: 0,
                jp: "そうですか。じゃ、わたしも いっしょに エレベーターまで 持[も]って あげましょうか。",
                id: "Begitu ya. Kalau begitu, mau saya bantu bawakan sampai lift bersama-sama?"
              },
              {
                speaker: "ミラー",
                gender: "male",
                slot: 1,
                jp: "すみません。でも、もうすぐ 田中[たなか]さんが 来[き]て 手伝[てつだ]って くれますから、大丈夫[だいじょうぶ]です。それより、ドアを 開[あ]けて くれませんか。",
                id: "Maaf. Tetapi sebentar lagi Pak Tanaka akan datang membantu saya, jadi tidak apa-apa. Daripada itu, maukah Anda membukakan pintunya?"
              },
              {
                speaker: "林[はやし]",
                gender: "female",
                slot: 0,
                jp: "はい、わかりました。今[いま] 開[あ]けますね。",
                id: "Baik, mengerti. Sekarang saya bukakan ya."
              }
            ],
            prompt: "林[はやし]さんは これから ミラーさんに 何[なに]を して あげますか。",
            promptId: "Setelah ini, apa yang akan dilakukan Bu Hayashi untuk Pak Miller?",
            options: [
              "三階[さんがい]の 会議室[かいぎしつ]を 案内[あんない]して あげます。",
              "エレベーターまで 荷物[にもつ]を 持[も]って あげます。",
              "ドアを 開[あ]けて あげます。",
              "田中[たなか]さんを 呼[よ]んで あげます。"
            ],
            optionsId: [
              "Memandu ke ruang rapat lantai 3.",
              "Membawakan barang sampai lift.",
              "Membukakan pintu untuknya.",
              "Memanggilkan Pak Tanaka untuknya."
            ],
            answer: 2,
            quickAnswer: "Bu Hayashi akan membukakan pintu (ドアを 開けて あげます).",
            explain: "Pak Miller menolak tawaran Bu Hayashi untuk membawakan barang karena Pak Tanaka akan membantunya, lalu ia meminta bantuan lain dengan 「ドアを 開けて くれませんか」.",
            optionExplains: [
              "Salah: kepala seksi yang tadi memandu ke ruang rapat lantai 3.",
              "Salah: tawaran membawa barang ke lift ditolak secara halus oleh Pak Miller.",
              "Benar: Bu Hayashi menyanggupi permintaan 「ドアを 開けて くれませんか」.",
              "Salah: Pak Tanaka memang akan datang sendiri sebentar lagi, tidak perlu dipanggil."
            ]
          },
          {
            id: "ch24_s2_3",
            mondaiType: "quick_response",
            mondaiLabel: "Respons Cepat",
            situation: "Seorang rekan kerja memuji payung baru Anda dan menanyakan dari siapa Anda menerimanya.",
            audioLines: [
              {
                speaker: "同僚[どうりょう]",
                gender: "female",
                slot: 0,
                jp: "すてきな 傘[かさ]ですね。だれに もらいましたか。",
                id: "Payung yang bagus ya. Dapat dari siapa?"
              }
            ],
            prompt: "どう 答[こた]えますか。",
            promptId: "Bagaimana Anda menjawab?",
            options: [
              "きのう 母[はは]に 買[か]って あげました。",
              "きのう わたしが 母[はは]に くれました。",
              "きのう 母[はは]を 駅[えき]まで 送[おく]って もらいました。",
              "きのう 誕生日[たんじょうび]に 母[はは]が くれました。"
            ],
            optionsId: [
              "Kemarin saya membelikannya untuk ibu.",
              "Kemarin saya memberikannya kepada ibu.",
              "Kemarin ibu diantar sampai stasiun (kalimat keliru).",
              "Kemarin saat ulang tahun, ibu memberikannya kepada saya."
            ],
            answer: 3,
            quickAnswer: "Gunakan 「母が くれました」 untuk menyatakan ibu memberi benda kepada saya.",
            explain: "Pertanyaan 「だれに もらいましたか」 dapat dijawab dengan 「母に もらいました」 atau dari sudut pemberi menggunakan 「母が くれました」. Subjek pemberi pada 「くれます」 selalu memakai 「が/は」.",
            optionExplains: [
              "Salah: 「買って あげました」 berarti Anda yang membelikan untuk ibu, berlawanan dengan makna menerima.",
              "Salah: 「くれます」 tidak pernah digunakan saat 「わたし」 sebagai pemberi.",
              "Salah: partikel 「を」 salah untuk pola 「～て もらいました」 dan topiknya tidak nyambung dengan payung.",
              "Benar: menggunakan 「母が くれました」 secara tepat untuk pemberian kepada diri sendiri."
            ]
          },
          {
            id: "ch24_s2_4",
            mondaiType: "nuance",
            mondaiLabel: "Nuansa & Pemahaman",
            situation: "Bu Kimura dan Pak Watanabe menceritakan perjalanan Pak Watanabe ke Kyoto bersama temannya minggu lalu.",
            audioLines: [
              {
                speaker: "木村[きむら]",
                gender: "female",
                slot: 0,
                jp: "渡辺[わたなべ]さん、先週[せんしゅう]の 京都[きょうと]の 旅行[りょこう]は どうでしたか。",
                id: "Pak Watanabe, bagaimana perjalanan ke Kyoto minggu lalu?"
              },
              {
                speaker: "渡辺[わたなべ]",
                gender: "male",
                slot: 1,
                jp: "とても 楽[たの]しかったです。京都[きょうと]に 住[す]んで いる 友[とも]だちが 車[くるま]で 駅[えき]まで 迎[むか]えに 来[き]て くれて、いろいろな お寺[てら]を 案内[あんない]して くれました。",
                id: "Sangat menyenangkan. Teman saya yang tinggal di Kyoto datang menjemput ke stasiun dengan mobil, lalu memandu ke berbagai kuil."
              },
              {
                speaker: "木村[きむら]",
                gender: "female",
                slot: 0,
                jp: "それは いいですね。お礼[れい]に 何[なに]か しましたか。",
                id: "Bagus sekali ya. Apakah Anda melakukan sesuatu sebagai ucapan terima kasih?"
              },
              {
                speaker: "渡辺[わたなべ]",
                gender: "male",
                slot: 1,
                jp: "ええ、東京[とうきょう]で 買[か]った お菓子[かし]を あげました。それから、カメラで 友[とも]だちの 写真[しゃしん]を たくさん 撮[と]って あげました。",
                id: "Ya, saya memberinya kue yang dibeli di Tokyo. Lalu, saya memotretkan banyak foto teman saya dengan kamera."
              }
            ],
            prompt: "渡辺[わたなべ]さんは 友[とも]だちに 何[なに]を して あげましたか。",
            promptId: "Apa yang dilakukan Pak Watanabe untuk temannya?",
            options: [
              "お菓子[かし]を あげて、写真[しゃしん]を 撮[と]って あげました。",
              "車[くるま]で 駅[えき]まで 迎[むか]えに 行[い]って あげました。",
              "京都[きょうと]の お寺[てら]を 案内[あんない]して あげました。",
              "東京[とうきょう]から 切符[きっぷ]を 買[か]って もらいました。"
            ],
            optionsId: [
              "Memberi kue dan memotretkan foto untuknya.",
              "Menjemputnya ke stasiun dengan mobil.",
              "Memandunya berkeliling kuil-kuil di Kyoto.",
              "Menerima bantuan pembelian tiket dari Tokyo."
            ],
            answer: 0,
            quickAnswer: "Pak Watanabe memberi kue dari Tokyo dan memotretkan banyak foto temannya (～て あげました).",
            explain: "Perhatikan dua arah yang berlawanan: teman memberi jasa kepada Pak Watanabe (迎えに 来て くれて・案内して くれました), sedangkan Pak Watanabe membalas kebaikan kepada teman (あげました・撮って あげました).",
            optionExplains: [
              "Benar: merangkum dua tindakan Pak Watanabe untuk temannya sebagai ucapan terima kasih.",
              "Salah: yang menjemput ke stasiun adalah temannya (来て くれて), bukan Pak Watanabe.",
              "Salah: yang memandu berkeliling kuil adalah temannya (案内して くれました).",
              "Salah: pembelian tiket dari Tokyo tidak disebut."
            ]
          }
        ]
      },
      {
        session: 3,
        label: "Tantangan Gaya Ujian",
        title: "Jebakan Arah Pemberi-Penerima — Tantangan Gaya Ujian",
        grammarFocus: "Membedakan arah jasa bertingkat antar beberapa tokoh (～てくれます・～てもらいます・～てあげます) dan kalimat penawaran bantuan",
        questions: [
          {
            id: "ch24_s3_1",
            mondaiType: "nuance",
            mondaiLabel: "Nuansa & Pemahaman",
            situation: "Pak Yamada menceritakan bagaimana adiknya dan tetangga membantunya saat pindahan bulan lalu.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "山田[やまだ]さん、先月[せんげつ]の 引[ひ]っ越[こ]しは 大変[たいへん]でしたか。",
                id: "Pak Yamada, apakah pindahan bulan lalu merepotkan?"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "いいえ、弟[おとうと]が 車[くるま]を 借[か]りて、手伝[てつだ]って くれました。それに、隣[となり]の 部屋[へや]の 鈴木[すずき]さんが 近[ちか]くの 安[やす]い スーパーを 教[おし]えて くれましたよ。",
                id: "Tidak, adik laki-laki saya menyewa mobil dan membantu saya. Selain itu, Pak Suzuki dari kamar sebelah memberitahu saya supermarket murah di dekat sini lho."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "それは 親切[しんせつ]ですね。山田[やまだ]さんは 弟[おとうと]さんに 何[なに]か あげましたか。",
                id: "Baik hati sekali ya. Apakah Pak Yamada memberi sesuatu kepada adik Anda?"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "ええ、お礼[れい]に 晩[ばん]ごはんを 作[つく]って あげました。そして、弟[おとうと]に お皿[さら]を 洗[あら]って もらいましたよ。",
                id: "Ya, sebagai terima kasih saya memasakkan makan malam untuknya. Lalu, saya meminta adik mencuci piringnya."
              }
            ],
            prompt: "山田[やまだ]さんが 弟[おとうと]さんに して あげた ことは 何[なに]ですか。",
            promptId: "Apa yang dilakukan Pak Yamada untuk adiknya?",
            options: [
              "鈴木[すずき]さんに 安[やす]い スーパーを 教[おし]えて もらいました。",
              "お皿[さら]を 洗[あら]って あげました。",
              "お礼[れい]に 晩[ばん]ごはんを 作[つく]って あげました。",
              "車[くるま]を 借[か]りて、引[ひ]っ越[こ]しを 手伝[てつだ]って あげました。"
            ],
            optionsId: [
              "Diberitahu supermarket murah oleh Pak Suzuki.",
              "Mencucikan piring untuknya.",
              "Memasakkan makan malam untuknya sebagai ucapan terima kasih.",
              "Menyewa mobil lalu membantunya pindahan."
            ],
            answer: 2,
            quickAnswer: "Pak Yamada memasakkan makan malam untuk adiknya (晩ごはんを 作って あげました).",
            explain: "Soal ini memisahkan empat jasa: adik menyewa mobil & membantu (弟が くれて), Pak Suzuki memberi tahu supermarket (鈴木さんが くれて), Pak Yamada memasak makan malam (作って あげました), dan adik mencuci piring (弟に 洗って もらいました).",
            optionExplains: [
              "Salah: ini adalah bantuan dari Pak Suzuki kepada Pak Yamada, bukan hal yang dilakukan Pak Yamada untuk adiknya.",
              "Salah: yang mencuci piring adalah adiknya (弟に 洗って もらいました), bukan Pak Yamada.",
              "Benar: Pak Yamada menyatakan 「お礼に 晩ごはんを 作って あげました」.",
              "Salah: yang menyewa mobil dan membantu pindahan adalah adiknya."
            ]
          },
          {
            id: "ch24_s3_2",
            mondaiType: "task",
            mondaiLabel: "Pemahaman Tugas",
            situation: "Dua mahasiswa membagi tugas pembuatan kartu undangan pesta perpisahan minggu depan.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "リーさん、来週[らいしゅう]の パーティーの カードは もう 全部[ぜんぶ] 書[か]きましたか。",
                id: "Lee, apakah kartu untuk pesta minggu depan sudah ditulis semua?"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "いや、まだ 十枚[じゅうまい] 残[のこ]って います。絵[え]は 好[す]きですが、日本語[にほんご]の 文[ぶん]が 難[むずか]しいです。",
                id: "Belum, masih tersisa sepuluh lembar. Menggambar sih saya suka, tapi kalimat bahasa Jepangnya sulit."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "じゃ、わたしが 日本語[にほんご]の 文[ぶん]を 書[か]いて あげます。そして、リーさんに カードの 絵[え]を かいて もらいます。いいですか。",
                id: "Kalau begitu, saya tuliskan kalimat bahasa Jepangnya untukmu. Lalu, saya minta kamu menggambar ilustrasi kartunya. Bagaimana?"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "ええ、ぜひ お願[ねが]いします！",
                id: "Ya, mohon bantuannya!"
              }
            ],
            prompt: "これから 女[おんな]の 人[ひと]は 何[なに]を しますか。",
            promptId: "Setelah ini, apa yang akan dilakukan wanita itu?",
            options: [
              "カードに 日本語[にほんご]の 文[ぶん]を 書[か]きます。",
              "カードに きれいな 絵[え]を かきます。",
              "リーさんから 絵[え]の かき方[かた]を 習[なら]います。",
              "パーティーの 料理[りょうり]を 作[つく]って あげます。"
            ],
            optionsId: [
              "Menulis kalimat bahasa Jepang di kartu.",
              "Menggambar ilustrasi yang bagus di kartu.",
              "Belajar cara menggambar dari Lee.",
              "Membuatkan makanan pesta untuknya."
            ],
            answer: 0,
            quickAnswer: "Wanita itu akan menuliskan kalimat bahasa Jepang di kartu (日本語の 文を 書いて あげます).",
            explain: "Perhatikan pembagian peran antara 「～て あげます」 (penutur melakukan = menulis kalimat) dan 「～に ～て もらいます」 (lawan bicara melakukan = Lee menggambar).",
            optionExplains: [
              "Benar: wanita itu menawarkan 「わたしが 日本語の 文を 書いて あげます」.",
              "Salah: menggambar ilustrasi adalah tugas yang diminta wanita itu kepada Lee.",
              "Salah: tidak ada pembicaraan mengenai belajar menggambar.",
              "Salah: tidak ada pembahasan tentang membuat masakan pesta."
            ]
          },
          {
            id: "ch24_s3_3",
            mondaiType: "quick_response",
            mondaiLabel: "Respons Cepat",
            situation: "Di kereta, seorang nenek kesulitan menaruh tas belanjaannya yang berat di rak atas.",
            audioLines: [
              {
                speaker: "おばあさん",
                gender: "female",
                slot: 0,
                jp: "すみません、この 荷物[にもつ]が 重[おも]くて、上[うえ]に 置[お]く ことが できません。",
                id: "Permisi, barang ini berat, saya tidak bisa menaruhnya di atas."
              }
            ],
            prompt: "どう 言[い]いますか。",
            promptId: "Apa yang Anda katakan?",
            options: [
              "いいえ、わたしが 上[うえ]に 置[お]いて もらいましょうか。",
              "じゃ、わたしが 置[お]いて あげましょうか。",
              "どうぞ、おばあさんが わたしに 置[お]いて ください。",
              "すみませんが、わたしが 上[うえ]に 置[お]いて くれました。"
            ],
            optionsId: [
              "Tidak, apakah saya yang meminta Anda menaruhnya di atas?",
              "Kalau begitu, biar saya bantu taruhkan di atas ya?",
              "Silakan, nenek taruhlah kepada saya.",
              "Maaf, saya sudah menaruhkannya untuk saya (kalimat keliru)."
            ],
            answer: 1,
            quickAnswer: "Tawarkan bantuan secara sopan dengan 「～て あげましょうか」.",
            explain: "Pola 「わたしが V-て あげましょうか」 digunakan saat pembicara menawarkan jasa secara langsung kepada orang yang membutuhkan bantuan.",
            optionExplains: [
              "Salah: 「もらいましょうか」 berarti meminta orang lain menaruhkannya untuk kita, bukan menawarkan bantuan.",
              "Benar: menawarkan bantuan dengan pola 「わたしが 置いて あげましょうか」 yang paling tepat.",
              "Salah: struktur kalimat dan maknanya terbalik.",
              "Salah: 「～て くれました」 tidak bisa dipakai dengan subjek 「わたしが」 untuk diri sendiri."
            ]
          },
          {
            id: "ch24_s3_4",
            mondaiType: "point",
            mondaiLabel: "Poin Informasi",
            situation: "Seorang pria bercerita tentang hadiah-hadiah yang diterima adik perempuannya saat masuk universitas.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "今月[こんげつ]、妹[いもうと]が 大学[だいがく]に 入[はい]りました。それで、父[ちち]が 妹[いもうと]に パソコンを 買[か]って くれました。",
                id: "Bulan ini adik perempuan saya masuk universitas. Lalu, ayah membelikan laptop untuk adik."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "わあ、いいですね。お母[かあ]さんは 何[なに]を あげましたか。",
                id: "Wah, bagus sekali ya. Ibu Anda memberi apa?"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "母[はは]は きれいな 時計[とけい]を くれました。あ、わたしは 妹[いもうと]に 新[あたら]しい かばんを 買[か]って あげましたよ。妹[いもうと]の 友[とも]だちは みんな 花[はな]を くれました。",
                id: "Ibu memberi jam tangan yang cantik. Oh, saya membelikan tas baru untuk adik lho. Teman-teman adik semuanya memberi bunga."
              }
            ],
            prompt: "男[おとこ]の 人[ひと]が 妹[いもうと]さんに あげた ものは 何[なに]ですか。",
            promptId: "Benda apakah yang diberikan pria itu kepada adik perempuannya?",
            options: [
              "パソコンです。",
              "きれいな 時計[とけい]です。",
              "花[はな]です。",
              "新[あたら]しい かばんです。"
            ],
            optionsId: [
              "Laptop.",
              "Jam tangan yang cantik.",
              "Bunga.",
              "Tas baru."
            ],
            answer: 3,
            quickAnswer: "Pria itu membelikan tas baru untuk adiknya (妹に 新しい かばんを 買って あげました).",
            explain: "Perhatikan seluruh pemberi hadiah kepada adik (pihak keluarga): ayah membelikan laptop, ibu memberi jam tangan, teman-teman memberi bunga, dan pria itu sendiri membelikan tas baru.",
            optionExplains: [
              "Salah: laptop dibelikan oleh ayah (父が 買って くれました).",
              "Salah: jam tangan yang cantik diberikan oleh ibu (母が くれました).",
              "Salah: bunga diberikan oleh teman-teman adiknya.",
              "Benar: pria itu mengatakan 「わたしは 妹に 新しい かばんを 買って あげましたよ」."
            ]
          }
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
    ],
    extraSessions: [
      {
        session: 2,
        label: "Situasi Sehari-hari / Kerja",
        title: "Rencana Kerja & Kondisi Cuaca — ～たら・～ても",
        grammarFocus: "Urutan kerja setelah selesai (V-たら), syarat negatif (V-なかったら), serta konsesi dengan kata sifat dan kata kerja (～ても)",
        questions: [
          {
            id: "ch25_s2_1",
            mondaiType: "task",
            mondaiLabel: "Pemahaman Tugas",
            situation: "Bu Kobayashi dan Pak Santos membicarakan apa yang harus dilakukan setelah rapat sore selesai jika kepala bagian belum kembali.",
            audioLines: [
              {
                speaker: "小林[こばやし]",
                gender: "female",
                slot: 0,
                jp: "サントスさん、きょうの 午後[ごご] 四時[よじ]の 会議[かいぎ]が 終[お]わったら、すぐ 帰[かえ]りますか。",
                id: "Pak Santos, hari ini kalau rapat pukul 4 sore sudah selesai, apakah Anda langsung pulang?"
              },
              {
                speaker: "サントス",
                gender: "male",
                slot: 1,
                jp: "いいえ。会議[かいぎ]が 終[お]わったら、部長[ぶちょう]に メールを 送[おく]らなければ なりません。",
                id: "Tidak. Setelah rapat selesai, saya harus mengirim email kepada kepala bagian."
              },
              {
                speaker: "小林[こばやし]",
                gender: "female",
                slot: 0,
                jp: "部長[ぶちょう]は きょう 出張[しゅっちょう]ですよ。今[いま] 電話[でんわ]を かけても、たぶん 出[で]ないと 思[おも]います。もし 五時[ごじ]までに 帰[かえ]らなかったら、あしたの 朝[あさ] 話[はな]しても いいですよ。",
                id: "Kepala bagian hari ini sedang dinas luar kota lho. Sekarang menelepon pun, saya rasa mungkin tidak diangkat. Kalau tidak kembali sampai pukul 5, besok pagi bicara dengannya juga boleh kok."
              },
              {
                speaker: "サントス",
                gender: "male",
                slot: 1,
                jp: "そうですか。じゃ、五時[ごじ]まで 待[ま]って、帰[かえ]らなかったら あした 話[はな]します。",
                id: "Begitu ya. Kalau begitu, saya tunggu sampai pukul 5, dan kalau tidak kembali, saya bicara besok."
              }
            ],
            prompt: "部長[ぶちょう]が 五時[ごじ]までに 帰[かえ]らなかったら、サントスさんは どう しますか。",
            promptId: "Kalau kepala bagian tidak kembali sampai pukul 5, apa yang akan dilakukan Pak Santos?",
            options: [
              "四時[よじ]に 部長[ぶちょう]へ 電話[でんわ]を かけます。",
              "あしたの 朝[あさ]、部長[ぶちょう]に 話[はな]します。",
              "会議[かいぎ]が 終[お]わったら、すぐ 部長[ぶちょう]の うちへ 行[い]きます。",
              "五時[ごじ]に なったら、小林[こばやし]さんに メールを 送[おく]ります。"
            ],
            optionsId: [
              "Menelepon kepala bagian pada pukul 4.",
              "Berbicara kepada kepala bagian besok pagi.",
              "Setelah rapat selesai, langsung pergi ke rumah kepala bagian.",
              "Setelah pukul 5, mengirim email kepada Bu Kobayashi."
            ],
            answer: 1,
            quickAnswer: "Jika kepala bagian belum kembali sampai pukul 5, Pak Santos akan berbicara dengannya besok pagi.",
            explain: "Pola 「V-なかったら」 (帰らなかったら) menyatakan pengandaian negatif 'jika tidak kembali', sedangkan 「V-ても」 (かけても) menyatakan 'walaupun menelepon'.",
            optionExplains: [
              "Salah: Bu Kobayashi mengingatkan bahwa menelepon sekarang pun kemungkinan tidak diangkat.",
              "Benar: Pak Santos memutuskan menunggu hingga pukul 5 dan berbicara besok jika beliau belum kembali.",
              "Salah: tidak ada rencana pergi ke rumah kepala bagian.",
              "Salah: email awalnya ditujukan kepada kepala bagian, bukan Bu Kobayashi."
            ]
          },
          {
            id: "ch25_s2_2",
            mondaiType: "point",
            mondaiLabel: "Poin Informasi",
            situation: "Pak Tanaka dan Bu Hayashi membahas rencana mendaki gunung akhir pekan dan rencana cadangan jika turun hujan.",
            audioLines: [
              {
                speaker: "田中[たなか]",
                gender: "male",
                slot: 0,
                jp: "林[はやし]さん、今週[こんしゅう]の 土曜日[どようび]、みんなで 山[やま]へ 登[のぼ]りますね。もし 天気[てんき]が 悪[わる]かったら、どう しますか。",
                id: "Bu Hayashi, hari Sabtu minggu ini kita semua mendaki gunung ya. Seandainya cuacanya buruk, bagaimana?"
              },
              {
                speaker: "林[はやし]",
                gender: "female",
                slot: 1,
                jp: "少[すこ]し 風[かぜ]が 強[つよ]くても、雨[あめ]が 降[ふ]らなかったら、山[やま]へ 行[い]きます。でも、雨[あめ]が 降[ふ]ったら、美術館[びじゅつかん]へ 行[い]きます。",
                id: "Walaupun anginnya agak kencang, kalau tidak turun hujan, kita pergi ke gunung. Tetapi kalau turun hujan, kita pergi ke museum seni."
              },
              {
                speaker: "田中[たなか]",
                gender: "male",
                slot: 0,
                jp: "なるほど。じゃ、山[やま]へ 登[のぼ]ったら、上[うえ]で お弁当[べんとう]を 食[た]べますね。",
                id: "Oh begitu. Kalau begitu, setelah mendaki gunung, di atas kita makan bento ya."
              },
              {
                speaker: "林[はやし]",
                gender: "female",
                slot: 1,
                jp: "ええ。とても 寒[さむ]かったら、レストランで 熱[あつ]い ラーメンを 食[た]べましょう。",
                id: "Ya. Kalau sangat dingin, ayo makan ramen panas di restoran."
              }
            ],
            prompt: "雨[あめ]が 降[ふ]らなかったら、みんなは どこへ 行[い]きますか。",
            promptId: "Kalau tidak turun hujan, ke mana mereka semua akan pergi?",
            options: [
              "美術館[びじゅつかん]へ 行[い]きます。",
              "駅[えき]の 近[ちか]くの レストランへ 行[い]きます。",
              "うちで お弁当[べんとう]を 食[た]べます。",
              "少[すこ]し 風[かぜ]が 強[つよ]くても、山[やま]へ 行[い]きます。"
            ],
            optionsId: [
              "Pergi ke museum seni.",
              "Pergi ke restoran dekat stasiun.",
              "Makan bento di rumah.",
              "Meskipun angin agak kencang, pergi ke gunung."
            ],
            answer: 3,
            quickAnswer: "Kalau tidak hujan (降らなかったら), meskipun angin agak kencang mereka tetap pergi ke gunung.",
            explain: "Perhatikan kondisi syaratnya: hujan → museum seni; tidak hujan (meski berangin: 風が 強くても) → tetap ke gunung.",
            optionExplains: [
              "Salah: museum seni adalah tujuan jika turun hujan (雨が 降ったら).",
              "Salah: restoran hanya disebut sebagai pilihan makan jika sangat dingin, bukan di dekat stasiun.",
              "Salah: bento dimakan di puncak gunung, bukan di rumah.",
              "Benar: sesuai kalimat Bu Hayashi 「少し 風が 強くても、雨が 降らなかったら、山へ 行きます」."
            ]
          },
          {
            id: "ch25_s2_3",
            mondaiType: "quick_response",
            mondaiLabel: "Respons Cepat",
            situation: "Seorang teman menanyakan apakah Anda berhalangan datang ke pesta ulang tahunnya jika sibuk bekerja hari Minggu.",
            audioLines: [
              {
                speaker: "友[とも]だち",
                gender: "female",
                slot: 0,
                jp: "日曜日[にちようび]の パーティー、仕事[しごと]が 忙[いそが]しかったら 来[き]ませんか。",
                id: "Pesta hari Minggu nanti, kalau pekerjaan sibuk apakah kamu tidak datang?"
              }
            ],
            prompt: "どう 答[こた]えますか。",
            promptId: "Bagaimana Anda menjawab?",
            options: [
              "いいえ、いくら 忙[いそが]しくても、仕事[しごと]が 終[お]わったら すぐ 行[い]きますよ。",
              "ええ、日曜日[にちようび]でも 忙[いそが]しかったら 行[い]きたいです。",
              "はい、暇[ひま]でも、パーティーへ 行[い]きません。",
              "いいえ、時間[じかん]が あったら、行[い]く ことが できません。"
            ],
            optionsId: [
              "Tidak, seberapa pun sibuknya, setelah pekerjaan selesai saya langsung pergi kok.",
              "Ya, walaupun hari Minggu kalau sibuk saya ingin pergi.",
              "Ya, walaupun senggang saya tidak pergi ke pesta.",
              "Tidak, kalau ada waktu saya tidak bisa pergi."
            ],
            answer: 0,
            quickAnswer: "Jawab dengan 「いくら 忙しくても、仕事が 終わったら すぐ 行きますよ」 untuk menunjukkan tekad tetap hadir.",
            explain: "Pertanyaan negatif 「来ませんか」 (tidak datang?) dijawab 「いいえ」 jika maksudnya 'tidak (maksud saya, saya akan datang)', lalu diperkuat dengan 「いくら A-くても」 (seberapa pun sibuknya).",
            optionExplains: [
              "Benar: konjugasi 「忙しくても」 dan 「終わったら」 tepat serta menjawab maksud pertanyaan dengan wajar.",
              "Salah: menjawab 「ええ」 berarti menyetujui bahwa Anda tidak datang, bertolak belakang dengan lanjutan kalimatnya.",
              "Salah: tidak masuk akal dan kurang sopan menolak tanpa alasan jelas.",
              "Salah: maknanya kontradiktif (kalau ada waktu justru tidak bisa pergi)."
            ]
          },
          {
            id: "ch25_s2_4",
            mondaiType: "nuance",
            mondaiLabel: "Nuansa & Pemahaman",
            situation: "Bu Yamada menyarankan kamus elektronik baru kepada Pak Miller yang kesulitan menghafal kanji.",
            audioLines: [
              {
                speaker: "山田[やまだ]",
                gender: "female",
                slot: 0,
                jp: "ミラーさん、漢字[かんじ]の 勉強[べんきょう]は どうですか。",
                id: "Pak Miller, bagaimana belajar kanjinya?"
              },
              {
                speaker: "ミラー",
                gender: "male",
                slot: 1,
                jp: "毎日[まいにち] いくら 練習[れんしゅう]しても、なかなか 覚[おぼ]える ことが できません。",
                id: "Setiap hari seberapa pun berlatih, tetap susah untuk menghafalnya."
              },
              {
                speaker: "山田[やまだ]",
                gender: "female",
                slot: 0,
                jp: "そうですか。でも、この 新[あたら]しい 電子[でんし]辞書[じしょ]は とても 便利[べんり]ですよ。少[すこ]し 高[たか]くても、これを 買[か]ったら 勉強[べんきょう]が 楽[たの]しく なると 思[おも]います。",
                id: "Begitu ya. Tetapi kamus elektronik baru ini sangat praktis lho. Walaupun agak mahal, kalau membeli ini menurut saya belajarnya jadi menyenangkan."
              },
              {
                speaker: "ミラー",
                gender: "male",
                slot: 1,
                jp: "ほんとうですか。じゃ、来月[らいげつ] お給料[きゅうりょう]を もらったら、買[か]います！",
                id: "Benarkah? Kalau begitu, bulan depan setelah menerima gaji, saya beli!"
              }
            ],
            prompt: "ミラーさんは いつ 新[あたら]しい 電子[でんし]辞書[じしょ]を 買[か]いますか。",
            promptId: "Kapan Pak Miller akan membeli kamus elektronik baru?",
            options: [
              "きょうの 練習[れんしゅう]が 終[お]わったら 買[か]います。",
              "漢字[かんじ]を 全部[ぜんぶ] 覚[おぼ]えたら 買[か]います。",
              "来月[らいげつ] お給料[きゅうりょう]を もらったら 買[か]います。",
              "安[やす]かったら、今[いま] すぐ 買[か]います。"
            ],
            optionsId: [
              "Setelah latihan hari ini selesai akan membelinya.",
              "Setelah hafal semua kanji akan membelinya.",
              "Bulan depan setelah menerima gaji akan membelinya.",
              "Kalau murah, akan langsung membelinya sekarang."
            ],
            answer: 2,
            quickAnswer: "Pak Miller akan membelinya bulan depan setelah menerima gaji (来月 お給料を もらったら).",
            explain: "Pola 「V-たら」 di sini menyatakan urutan kejadian di masa depan: setelah peristiwa menerima gaji bulan depan selesai dilakukan, barulah ia membeli kamus.",
            optionExplains: [
              "Salah: tidak ada rencana membeli setelah latihan hari ini.",
              "Salah: ia justru ingin membeli kamus untuk membantu menghafal kanji.",
              "Benar: persis sesuai kalimat penutup Pak Miller.",
              "Salah: Bu Yamada menyebut kamus itu agak mahal (少し 高くても) dan Pak Miller menunggu gaji bulan depan."
            ]
          }
        ]
      },
      {
        session: 3,
        label: "Tantangan Gaya Ujian",
        title: "Jebakan Syarat & Konsesi — Tantangan Gaya Ujian",
        grammarFocus: "Membedakan syarat positif/negatif (～たら vs ～なかったら) dan konsesi (～ても vs ～なくても) dalam dialog bertingkat gaya JLPT",
        questions: [
          {
            id: "ch25_s3_1",
            mondaiType: "point",
            mondaiLabel: "Poin Informasi",
            situation: "Seorang siswa bertanya kepada staf sekolah tentang prosedur izin sakit dan pengumpulan tugas.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "すみません、あしたの 日本語[にほんご]の クラスですが、もし 熱[ねつ]が あったら、休[やす]んでも いいですか。",
                id: "Permisi, untuk kelas bahasa Jepang besok, seandainya saya demam, apakah boleh libur?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "ええ、休[やす]んでも いいですよ。でも、熱[ねつ]が なくても、気分[きぶん]が 悪[わる]かったら うちで 休[やす]んで ください。",
                id: "Ya, boleh libur kok. Tetapi walaupun tidak demam, kalau merasa tidak enak badan, silakan beristirahat di rumah."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "わかりました。休[やす]んだら、宿題[しゅくだい]は どう しますか。",
                id: "Mengerti. Kalau saya libur, PR-nya bagaimana?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "次[つぎ]の 日[ひ]に 来[き]た とき、先生[せんせい]に 出[だ]して ください。あ、休[やす]む とき、朝[あさ] 九時[くじ]までに 学校[がっこう]へ 電話[でんわ]を して くださいね。",
                id: "Saat datang di hari berikutnya, silakan kumpulkan ke guru. Oh, saat libur, tolong telepon ke sekolah sebelum pukul 9 pagi ya."
              }
            ],
            prompt: "男[おとこ]の 人[ひと]が クラスを 休[やす]んだら、何[なに]を しなければ なりませんか。",
            promptId: "Jika pria itu absen dari kelas, apa yang harus dilakukannya?",
            options: [
              "クラスを 休[やす]む 日[ひ]に、宿題[しゅくだい]を 持[も]って 学校[がっこう]へ 行[い]きます。",
              "熱[ねつ]が なかったら、学校[がっこう]へ 来[き]なければ なりません。",
              "朝[あさ] 九時[くじ]までに 学校[がっこう]へ 電話[でんわ]を します。",
              "気分[きぶん]が 悪[わる]くても、先生[せんせい]に 会[あ]いに 行[い]きます。"
            ],
            optionsId: [
              "Pada hari absen, pergi ke sekolah membawa PR.",
              "Kalau tidak demam, harus datang ke sekolah.",
              "Menelepon sekolah sebelum pukul 9 pagi.",
              "Walaupun merasa tidak enak badan, pergi menemui guru."
            ],
            answer: 2,
            quickAnswer: "Jika absen, ia harus menelepon sekolah sebelum pukul 9 pagi (朝 九時までに 電話を して ください).",
            explain: "Perhatikan seluruh syarat: tidak demam pun boleh libur jika tidak enak badan (熱が なくても), PR dikumpulkan saat datang berikutnya, dan kewajibannya saat libur adalah menelepon sebelum jam 9.",
            optionExplains: [
              "Salah: PR dikumpulkan pada hari berikutnya saat sudah masuk (次の 日に 来た とき).",
              "Salah: staf justru berkata meski tidak demam (熱が なくても), jika tidak enak badan boleh beristirahat di rumah.",
              "Benar: persis sesuai pesan terakhir staf sekolah.",
              "Salah: jika tidak enak badan, ia diminta beristirahat di rumah."
            ]
          },
          {
            id: "ch25_s3_2",
            mondaiType: "task",
            mondaiLabel: "Pemahaman Tugas",
            situation: "Dua rekan kerja memeriksa prosedur sebelum mengirim paket dokumen penting ke kantor pos.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "田中[たなか]さん、この 荷物[にもつ]は もう 郵便局[ゆうびんきょく]へ 持[も]って 行[い]きますか。",
                id: "Pak Tanaka, apakah paket ini sudah dibawa ke kantor pos?"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "いや、まだです。中[なか]の 書類[しょるい]を もう 一度[いちど] 見[み]て、まちがいが なかったら、箱[はこ]を 閉[し]めます。",
                id: "Belum. Saya periksa dokumen di dalamnya sekali lagi, dan kalau tidak ada kesalahan, baru menutup kotaknya."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "じゃ、わたしも 手伝[てつだ]いますよ。箱[はこ]を 閉[し]めたら、すぐ 郵便局[ゆうびんきょく]へ 行[い]きますか。",
                id: "Kalau begitu, saya juga bantu ya. Setelah kotaknya ditutup, apakah langsung pergi ke kantor pos?"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "はい。でも、郵便局[ゆうびんきょく]へ 行[い]く 前[まえ]に、課長[かちょう]が 部屋[へや]に いたら、課長[かちょう]に 見[み]せて ください。いなかったら、そのまま 出[だ]しても いいです。",
                id: "Ya. Tetapi sebelum pergi ke kantor pos, kalau kepala seksi ada di ruangan, tolong perlihatkan ke kepala seksi. Kalau tidak ada, boleh langsung dikirim begitu saja."
              }
            ],
            prompt: "箱[はこ]を 閉[し]めた とき、課長[かちょう]が 部屋[へや]に いたら どう しますか。",
            promptId: "Saat kotak sudah ditutup, jika kepala seksi ada di ruangan, apa yang harus dilakukan?",
            options: [
              "郵便局[ゆうびんきょく]へ 行[い]く 前[まえ]に、課長[かちょう]に 見[み]せます。",
              "課長[かちょう]に 見[み]せないで、すぐ 郵便局[ゆうびんきょく]へ 持[も]って 行[い]きます。",
              "中[なか]の 書類[しょるい]を もう 一度[いちど] 書[か]き直[なお]します。",
              "課長[かちょう]が 帰[かえ]る まで、荷物[にもつ]を 出[だ]しません。"
            ],
            optionsId: [
              "Sebelum pergi ke kantor pos, memperlihatkannya kepada kepala seksi.",
              "Tanpa memperlihatkan ke kepala seksi, langsung membawanya ke kantor pos.",
              "Menulis ulang dokumen di dalamnya sekali lagi.",
              "Tidak mengirim paket sampai kepala seksi pulang."
            ],
            answer: 0,
            quickAnswer: "Jika kepala seksi ada (いたら), perlihatkan dulu kepadanya sebelum pergi ke kantor pos.",
            explain: "Dialog membedakan dua cabang syarat dengan 「いたら」 (jika ada → perlihatkan ke kepala seksi) dan 「いなかったら」 (jika tidak ada → langsung kirim). Soal menanyakan cabang 「いたら」.",
            optionExplains: [
              "Benar: sesuai instruksi 「課長が 部屋に いたら、課長に 見せて ください」.",
              "Salah: langsung mengirim ke kantor pos hanya dilakukan jika kepala seksi tidak ada (いなかったら).",
              "Salah: dokumen hanya diperiksa ulang sebelum kotak ditutup, bukan ditulis ulang setelah ditutup.",
              "Salah: jika kepala seksi tidak ada, paket tetap boleh langsung dikirim tanpa menunggu."
            ]
          },
          {
            id: "ch25_s3_3",
            mondaiType: "quick_response",
            mondaiLabel: "Respons Cepat",
            situation: "Seorang rekan kerja menanyakan apakah Anda mau pergi ke restoran baru meski letaknya agak jauh dari stasiun.",
            audioLines: [
              {
                speaker: "同僚[どうりょう]",
                gender: "male",
                slot: 0,
                jp: "あの 新[あたら]しい 店[みせ]、駅[えき]から 少[すこ]し 遠[とお]いですが、今晩[こんばん] 行[い]きますか。",
                id: "Toko baru itu agak jauh dari stasiun sih, apakah malam ini kamu mau pergi?"
              }
            ],
            prompt: "どう 答[こた]えますか。",
            promptId: "Bagaimana Anda menjawab?",
            options: [
              "ええ、遠[とお]いでも、料理[りょうり]が おいしかったら 行[い]きます。",
              "いいえ、駅[えき]から 近[ちか]かったら、歩[ある]いて 行[い]きません。",
              "はい、高[たか]くても、お金[かね]が なかったら 食[た]べましょう。",
              "ええ、少[すこ]し 遠[とお]くても、安[やす]くて おいしかったら 行[い]きたいです。"
            ],
            optionsId: [
              "Ya, walaupun jauh, kalau masakannya enak saya pergi (bentuk sambungan keliru).",
              "Tidak, kalau dekat dari stasiun saya tidak berjalan kaki.",
              "Ya, walaupun mahal, kalau tidak punya uang mari makan.",
              "Ya, walaupun agak jauh, kalau murah dan enak saya ingin pergi."
            ],
            answer: 3,
            quickAnswer: "Gunakan bentuk konsesi kata sifat-i 「遠くても」 dan syarat 「安くて おいしかったら」.",
            explain: "Kata sifat-i 「遠い」 berubah menjadi 「遠くても」 (bukan 「遠いでも」), sedangkan kata sifat-i 「おいしい」 pada syarat ～たら menjadi 「おいしかったら」.",
            optionExplains: [
              "Salah: konjugasi 「遠いでも」 salah secara tata bahasa (seharusnya 「遠くても」).",
              "Salah: maknanya tidak nyambung dengan kondisi restoran yang sebenarnya jauh dari stasiun.",
              "Salah: maknanya tidak logis (mahal dan tidak punya uang tetapi mengajak makan).",
              "Benar: seluruh bentuk konjugasi 「遠くても」 dan 「おいしかったら」 tepat serta maknanya alami."
            ]
          },
          {
            id: "ch25_s3_4",
            mondaiType: "nuance",
            mondaiLabel: "Nuansa & Pemahaman",
            situation: "Seorang pria dan wanita berandai-andai mengenai bonus dan rencana berwisata ke Hokkaido.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "もし ボーナスを たくさん もらったら、何[なに]を したいですか。",
                id: "Seandainya mendapat bonus banyak, apa yang ingin Anda lakukan?"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "わたしは 北海道[ほっかいどう]へ 旅行[りょこう]したいです。でも、会社[かいしゃ]から 長[なが]い 休[やす]みを もらう ことが できたら... ですね。休[やす]みが なかったら、いくら お金[かね]が あっても 行[い]く ことが できませんから。",
                id: "Saya ingin berwisata ke Hokkaido. Tetapi, kalau bisa mendapat libur panjang dari perusahaan... ya. Soalnya kalau tidak ada libur, seberapa pun uangnya tetap tidak bisa pergi."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "ほんとうですね。休[やす]みが 短[みじか]かったら、近[ちか]くの 温泉[おんせん]へ 行[い]ったら どうですか。",
                id: "Betul ya. Kalau liburnya pendek, bagaimana kalau pergi ke pemandian air panas terdekat?"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "ああ、それも いいですね。",
                id: "Oh, itu juga bagus ya."
              }
            ],
            prompt: "男[おとこ]の 人[ひと]に ついて 正[ただ]しい のは どれですか。",
            promptId: "Manakah pernyataan yang benar mengenai pria tersebut?",
            options: [
              "お金[かね]が あったら、休[やす]みが なくても 北海道[ほっかいどう]へ 行[い]きます。",
              "ボーナスと 長[なが]い 休[やす]みが あったら、北海道[ほっかいどう]へ 行[い]きたいです。",
              "休[やす]みが 短[みじか]くても、遠[とお]い 北海道[ほっかいどう]へ 行[い]く つもりです。",
              "温泉[おんせん]は 嫌[きら]いですから、行[い]きたく ありません。"
            ],
            optionsId: [
              "Kalau ada uang, walaupun tidak ada libur tetap pergi ke Hokkaido.",
              "Kalau ada bonus dan libur panjang, ingin pergi ke Hokkaido.",
              "Walaupun liburnya pendek, berencana pergi ke Hokkaido yang jauh.",
              "Karena tidak suka pemandian air panas, tidak ingin pergi."
            ],
            answer: 1,
            quickAnswer: "Untuk ke Hokkaido, ia memerlukan bonus sekaligus libur panjang (お金も 長い 休みも 必要).",
            explain: "Pria itu menekankan dua syarat agar bisa ke Hokkaido: mendapat bonus banyak dan bisa mendapat libur panjang (休みが なかったら、いくら お金が あっても 行く ことが できません).",
            optionExplains: [
              "Salah: pria itu menegaskan tanpa libur, seberapa banyak pun uangnya tetap tidak bisa pergi.",
              "Benar: merangkum dengan tepat syarat uang (bonus) dan waktu (libur panjang) yang disebutnya.",
              "Salah: jika liburnya pendek, ia justru setuju dengan saran pergi ke pemandian air panas terdekat.",
              "Salah: ia merespons positif saran pergi ke pemandian air panas dengan 「それも いいですね」."
            ]
          }
        ]
      }
    ]
  };
})();
