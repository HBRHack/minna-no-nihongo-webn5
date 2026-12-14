(function () {
  window.MNN_DOKKAI = window.MNN_DOKKAI || {};
  Object.assign(window.MNN_DOKKAI, {
    "6": {
      bab: 6,
      title: "日曜日[にちようび]の お花見[はなみ] (Melihat Bunga Sakura di Hari Minggu)",
      grammarFocus: "N を V / N で (tempat aksi) / ～ませんか / ～ましょう / ～に 会[あ]います",
      passage: [
        {
          jp: "あしたは 日曜日[にちようび]です。",
          id: "Besok adalah hari Minggu."
        },
        {
          jp: "わたしは 朝[あさ] 9時[じ]に スーパーへ 行[い]きます。",
          id: "Pukul 9 pagi saya pergi ke supermarket."
        },
        {
          jp: "スーパーで パンと くだものを 買[か]います。",
          id: "Di supermarket saya membeli roti dan buah-buahan."
        },
        {
          jp: "それから 11時[じ]に 駅[えき]で 友達[ともだち]の マリアさんに 会[あ]います。",
          id: "Setelah itu, pukul 11 saya bertemu teman saya, Maria, di stasiun."
        },
        {
          jp: "わたしと マリアさんは 公園[こうえん]で お花見[はなみ]を します。",
          id: "Saya dan Maria melihat bunga sakura (o-hanami) di taman."
        },
        {
          jp: "ミラーさんも いっしょに 公園[こうえん]へ 行[い]きませんか。",
          id: "Pak Miller juga, maukah pergi ke taman bersama?"
        },
        {
          jp: "公園[こうえん]で いっしょに 昼[ひる]ごはんを 食[た]べましょう。",
          id: "Mari makan siang bersama di taman."
        }
      ],
      questions: [
        {
          id: "d6_1",
          prompt: "わたしは 朝[あさ] 9時[じ]に どこへ 行[い]きますか。",
          promptId: "Pukul 9 pagi, ke mana saya pergi?",
          options: [
            "駅[えき]",
            "スーパー",
            "公園[こうえん]",
            "デパート"
          ],
          optionsId: [
            "Stasiun",
            "Supermarket",
            "Taman",
            "Department store"
          ],
          answer: 1,
          quickAnswer: "Supermarket (スーパー) — tertulis jelas pada kalimat ke-2: 「朝 9時に スーパーへ 行きます」.",
          explain: "Pada kalimat kedua disebutkan: 「わたしは 朝 9時に スーパーへ 行きます」. Jadi pukul 9 pagi tujuannya adalah supermarket.",
          optionExplains: [
            "駅[えき] salah: pergi ke stasiun pukul 11 untuk bertemu Maria, bukan pukul 9.",
            "スーパー benar: pukul 9 pagi pergi ke supermarket untuk membeli roti dan buah-buahan.",
            "公園[こうえん] salah: ke taman adalah setelah bertemu Maria di stasiun.",
            "デパート salah: department store tidak disebutkan dalam bacaan ini."
          ]
        },
        {
          id: "d6_2",
          prompt: "スーパーで 何[なに]を 買[か]いますか。",
          promptId: "Di supermarket, apa yang dibeli?",
          options: [
            "おちゃと くだもの",
            "パンと たまご",
            "パンと くだもの",
            "にくと やさい"
          ],
          optionsId: [
            "Teh hijau dan buah-buahan",
            "Roti dan telur",
            "Roti dan buah-buahan",
            "Daging dan sayur"
          ],
          answer: 2,
          quickAnswer: "Roti dan buah-buahan (パンと くだもの) — objek sebelum 買[か]います ditandai partikel を.",
          explain: "Kalimat ketiga berbunyi: 「スーパーで パンと くだものを 買います」 yang artinya membeli roti dan buah-buahan di supermarket.",
          optionExplains: [
            "おちゃと くだもの salah: teks menyebutkan パン (roti), bukan おちゃ (teh hijau).",
            "パンと たまご salah: teks menyebutkan くだもの (buah-buahan), bukan たまご (telur).",
            "パンと くだもの benar: sesuai persis dengan kalimat ketiga 「パンと くだものを 買います」.",
            "にくと やさい salah: daging dan sayur tidak disebutkan dalam teks."
          ]
        },
        {
          id: "d6_3",
          prompt: "11時[じ]に 駅[えき]で だれに 会[あ]いますか。",
          promptId: "Pukul 11 di stasiun, bertemu dengan siapa?",
          options: [
            "マリアさん",
            "ミラーさん",
            "佐藤[さとう]さん",
            "母[はは]"
          ],
          optionsId: [
            "Maria",
            "Pak Miller",
            "Bu Sato",
            "Ibu"
          ],
          answer: 0,
          quickAnswer: "Maria (マリアさん) — kata kerja 会[あ]います menggunakan partikel に untuk orang yang ditemui.",
          explain: "Kalimat keempat berbunyi: 「それから 11時に 駅で 友達の マリアさんに 会います」. Jadi yang ditemui di stasiun pukul 11 adalah Maria.",
          optionExplains: [
            "マリアさん benar: teman bernama Maria yang ditemui pukul 11 di stasiun.",
            "ミラーさん salah: Pak Miller adalah orang yang diajak ikut pergi ke taman pada kalimat ke-6.",
            "佐藤[さとう]さん salah: Bu Sato tidak disebutkan di dalam bacaan.",
            "母[はは] salah: ibu tidak disebutkan di dalam bacaan."
          ]
        },
        {
          id: "d6_4",
          prompt: "公園[こうえん]で いっしょに 何[なに]を しますか。",
          promptId: "Di taman, bersama-sama melakukan apa?",
          options: [
            "サッカーを します",
            "本[ほん]を 読[よ]みます",
            "テニスを します",
            "お花見[はなみ]を します"
          ],
          optionsId: [
            "Bermain sepak bola",
            "Membaca buku",
            "Bermain tenis",
            "Melihat bunga sakura (o-hanami)"
          ],
          answer: 3,
          quickAnswer: "Melihat bunga sakura (お花見[はなみ]を します) — selain itu juga makan siang bersama di taman.",
          explain: "Kalimat kelima berbunyi: 「わたしと マリアさんは 公園で お花見を します」, lalu dilanjutkan ajakan 「公園で いっしょに 昼ごはんを 食べましょう」.",
          optionExplains: [
            "サッカーを します salah: sepak bola tidak disebutkan dalam bacaan.",
            "本[ほん]を 読[よ]みます salah: membaca buku tidak disebutkan dalam bacaan.",
            "テニスを します salah: tenis tidak disebutkan dalam bacaan.",
            "お花見[はなみ]を します benar: kegiatan utama di taman adalah melihat bunga sakura (dan makan siang)."
          ]
        }
      ],
      extraSessions: [
        {
          session: 2,
          label: "Situasi Sehari-hari / Kerja",
          title: "会社[かいしゃ]の 昼[ひる]やすみ (Istirahat Siang di Kantor)",
          grammarFocus: "N を V / N で (tempat aksi) / ～ませんか / ～ましょう / ～に 会[あ]います",
          passage: [
            {
              jp: "きょうは 金曜日[きんようび]です。",
              id: "Hari ini adalah hari Jumat."
            },
            {
              jp: "わたしは いつも 12時[じ]から 1時[じ]まで 会社[かいしゃ]の 食堂[しょくどう]で 昼[ひる]ごはんを 食[た]べます。",
              id: "Saya selalu makan siang dari pukul 12 sampai pukul 1 di kantin kantor."
            },
            {
              jp: "きょうは 食堂[しょくどう]へ 行[い]きません。",
              id: "Hari ini saya tidak pergi ke kantin."
            },
            {
              jp: "12時[じ]15分[ふん]に 駅[えき]の レストランで 会社[かいしゃ]の 鈴木[すずき]さんに 会[あ]います。",
              id: "Pukul 12.15 saya bertemu rekan kantor, Pak Suzuki, di restoran stasiun."
            },
            {
              jp: "鈴木[すずき]さん、きょう いっしょに その レストランで 昼[ひる]ごはんを 食[た]べませんか。",
              id: "Pak Suzuki, maukah hari ini makan siang bersama di restoran itu?"
            },
            {
              jp: "それから、コーヒーも 飲[の]みましょう。",
              id: "Setelah itu, mari minum kopi juga."
            },
            {
              jp: "1時[じ]に いっしょに 会社[かいしゃ]へ 帰[かえ]ります。",
              id: "Pukul 1 kita pulang ke kantor bersama-sama."
            }
          ],
          questions: [
            {
              id: "d6_s2_1",
              prompt: "わたしは いつも どこで 昼[ひる]ごはんを 食[た]べますか。",
              promptId: "Saya biasanya makan siang di mana?",
              options: [
                "駅[えき]の レストラン",
                "会社[かいしゃ]の 食堂[しょくどう]",
                "デパートの 食堂[しょくどう]",
                "喫茶店[きっさてん]"
              ],
              optionsId: [
                "Restoran stasiun",
                "Kantin kantor",
                "Kantin department store",
                "Kafe"
              ],
              answer: 1,
              quickAnswer: "Kantin kantor (会社[かいしゃ]の 食堂[しょくどう]) — tertulis dengan kata いつも (selalu) pada kalimat ke-2.",
              explain: "Kalimat kedua berbunyi: 「わたしは いつも 12時から 1時まで 会社の 食堂で 昼ごはんを 食べます」. Restoran stasiun hanya dikunjungi khusus hari ini.",
              optionExplains: [
                "駅[えき]の レストラン salah: restoran stasiun adalah tempat pertemuan khusus hari ini, bukan kebiasaan sehari-hari.",
                "会社[かいしゃ]の 食堂[しょくどう] benar: sesuai kata いつも pada kalimat kedua.",
                "デパートの 食堂[しょくどう] salah: department store tidak disebutkan dalam bacaan.",
                "喫茶店[きっさてん] salah: kafe tidak disebutkan dalam bacaan."
              ]
            },
            {
              id: "d6_s2_2",
              prompt: "きょうは 何時[なんじ]に 鈴木[すずき]さんに 会[あ]いますか。",
              promptId: "Hari ini pukul berapa bertemu dengan Pak Suzuki?",
              options: [
                "12時[じ]",
                "1時[じ]",
                "12時[じ]15分[ふん]",
                "12時[じ]30分[ぷん]"
              ],
              optionsId: [
                "Pukul 12.00",
                "Pukul 1.00",
                "Pukul 12.15",
                "Pukul 12.30"
              ],
              answer: 2,
              quickAnswer: "Pukul 12.15 (12時[じ]15分[ふん]) — tertulis jelas pada kalimat ke-4.",
              explain: "Kalimat keempat berbunyi: 「12時15分に 駅の レストランで 会社の 鈴木さんに 会います」.",
              optionExplains: [
                "12時[じ] salah: pukul 12.00 adalah jam mulai makan siang biasanya di kantin.",
                "1時[じ] salah: pukul 1.00 adalah waktu kembali bersama ke kantor.",
                "12時[じ]15分[ふん] benar: waktu pertemuan dengan Pak Suzuki sesuai kalimat keempat.",
                "12時[じ]30分[ぷん] salah: pukul 12.30 tidak disebutkan dalam bacaan."
              ]
            },
            {
              id: "d6_s2_3",
              prompt: "きょうは どこで 鈴木[すずき]さんと 昼[ひる]ごはんを 食[た]べますか。",
              promptId: "Hari ini di mana makan siang bersama Pak Suzuki?",
              options: [
                "駅[えき]の レストラン",
                "会社[かいしゃ]の 食堂[しょくどう]",
                "公園[こうえん]",
                "鈴木[すずき]さんの うち"
              ],
              optionsId: [
                "Restoran stasiun",
                "Kantin kantor",
                "Taman",
                "Rumah Pak Suzuki"
              ],
              answer: 0,
              quickAnswer: "Restoran stasiun (駅[えき]の レストラン) — tempat mereka bertemu sekaligus makan siang bersama.",
              explain: "Pada kalimat ke-3 dinyatakan hari ini tidak pergi ke kantin, lalu pada kalimat ke-4 dan ke-5 mengajak Pak Suzuki makan siang di restoran stasiun (その レストラン).",
              optionExplains: [
                "駅[えき]の レストラン benar: sesuai kalimat keempat dan ajakan pada kalimat kelima.",
                "会社[かいしゃ]の 食堂[しょくどう] salah: kalimat ketiga jelas menyatakan 「きょうは 食堂へ 行きません」.",
                "公園[こうえん] salah: taman tidak disebutkan dalam bacaan ini.",
                "鈴木[すずき]さんの うち salah: rumah Pak Suzuki tidak disebutkan dalam bacaan."
              ]
            },
            {
              id: "d6_s2_4",
              prompt: "レストランで 何[なに]を 飲[の]みますか。",
              promptId: "Di restoran, minum apa?",
              options: [
                "おちゃ",
                "ジュース",
                "牛乳[ぎゅうにゅう]",
                "コーヒー"
              ],
              optionsId: [
                "Teh hijau",
                "Jus",
                "Susu",
                "Kopi"
              ],
              answer: 3,
              quickAnswer: "Kopi (コーヒー) — ajakan pada kalimat ke-6: 「コーヒーも 飲[の]みましょう」.",
              explain: "Kalimat keenam berbunyi: 「それから、コーヒーも 飲みましょう」 yang berarti 'Setelah itu, mari minum kopi juga'.",
              optionExplains: [
                "おちゃ salah: teh hijau tidak disebutkan dalam bacaan.",
                "ジュース salah: jus tidak disebutkan dalam bacaan.",
                "牛乳[ぎゅうにゅう] salah: susu tidak disebutkan dalam bacaan.",
                "コーヒー benar: sesuai ajakan 「コーヒーも 飲みましょう」 pada kalimat keenam."
              ]
            }
          ]
        },
        {
          session: 3,
          label: "Tantangan Gaya Ujian",
          title: "土曜日[どようび]の 予定[よてい] (Rencana Hari Sabtu)",
          grammarFocus: "N を V / N で / ～ましょう / Kalimat negatif & pemisahan subjek",
          passage: [
            {
              jp: "あしたは 土曜日[どようび]です。わたしは 朝[あさ] 9時[じ]に 図書館[としょかん]へ 行[い]きます。",
              id: "Besok adalah hari Sabtu. Pukul 9 pagi saya pergi ke perpustakaan."
            },
            {
              jp: "図書館[としょかん]で 日本語[にほんご]の 本[ほん]を 読[よ]みます。新聞[しんぶん]は 読[よ]みません。",
              id: "Di perpustakaan saya membaca buku bahasa Jepang. Saya tidak membaca koran."
            },
            {
              jp: "12時[じ]に 図書館[としょかん]の ロビーで 友達[ともだち]の カリナさんに 会[あ]います。",
              id: "Pukul 12 di lobi perpustakaan saya bertemu teman saya, Karina."
            },
            {
              jp: "わたしと カリナさんは バスで 美術館[びじゅつかん]へ 行[い]きます。",
              id: "Saya dan Karina pergi ke museum seni naik bus."
            },
            {
              jp: "1時[じ]に 美術館[びじゅつかん]の 喫茶店[きっさてん]で いっしょに 昼[ひる]ごはんを 食[た]べましょう。",
              id: "Pukul 1 mari makan siang bersama di kafe museum seni."
            },
            {
              jp: "午後[ごご] 2時[じ]から 4時[じ]まで 美術館[びじゅつかん]で 写真[しゃしん]を 見[み]ます。",
              id: "Dari pukul 2 sampai pukul 4 siang kami melihat foto-foto di museum seni."
            },
            {
              jp: "カリナさんは 5時[じ]に 電車[でんしゃ]で うちへ 帰[かえ]ります。わたしは 帰[かえ]りません。デパートで くだものを 買[か]います。",
              id: "Pukul 5 Karina pulang ke rumah naik kereta. Saya tidak pulang. Saya membeli buah-buahan di department store."
            }
          ],
          questions: [
            {
              id: "d6_s3_1",
              prompt: "わたしは 朝[あさ] 図書館[としょかん]で 何[なに]を しますか。",
              promptId: "Pada pagi hari di perpustakaan, saya melakukan apa?",
              options: [
                "新聞[しんぶん]を 読[よ]みます",
                "写真[しゃしん]を 見[み]ます",
                "日本語[にほんご]の 本[ほん]を 読[よ]みます",
                "昼[ひる]ごはんを 食[た]べます"
              ],
              optionsId: [
                "Membaca koran",
                "Melihat foto-foto",
                "Membaca buku bahasa Jepang",
                "Makan siang"
              ],
              answer: 2,
              quickAnswer: "Membaca buku bahasa Jepang (日本語[にほんご]の 本[ほん]を 読[よ]みます) — bukan koran.",
              explain: "Kalimat kedua menyatakan: 「図書館で 日本語の 本を 読みます。新聞は 読みません」. Perhatikan bentuk negatif 「読みません」 sebagai jebakan.",
              optionExplains: [
                "新聞[しんぶん]を 読[よ]みます salah: teks jelas menyatakan 「新聞は 読みません」 (tidak membaca koran).",
                "写真[しゃしん]を 見[み]ます salah: melihat foto dilakukan pada siang hari pukul 2–4 di museum seni.",
                "日本語[にほんご]の 本[ほん]を 読[よ]みます benar: kegiatan yang dilakukan di perpustakaan pada pagi hari.",
                "昼[ひる]ごはんを 食[た]べます salah: makan siang dilakukan pukul 1 di kafe museum seni."
              ]
            },
            {
              id: "d6_s3_2",
              prompt: "どこで カリナさんに 会[あ]いますか。",
              promptId: "Di mana bertemu dengan Karina?",
              options: [
                "図書館[としょかん]の ロビー",
                "美術館[びじゅつかん]の 喫茶店[きっさてん]",
                "バス停[てい]",
                "デパート"
              ],
              optionsId: [
                "Lobi perpustakaan",
                "Kafe museum seni",
                "Halte bus",
                "Department store"
              ],
              answer: 0,
              quickAnswer: "Lobi perpustakaan (図書館[としょかん]の ロビー) — tertulis pada kalimat ke-3.",
              explain: "Kalimat ketiga berbunyi: 「12時に 図書館の ロビーで 友達の カリナさんに 会います」. Setelah bertemu di sana barulah mereka naik bus ke museum seni.",
              optionExplains: [
                "図書館[としょかん]の ロビー benar: tempat bertemu Karina pada pukul 12.",
                "美術館[びじゅつかん]の 喫茶店[きっさてん] salah: tempat makan siang bersama pukul 1, bukan tempat bertemu awal.",
                "バス停[てい] salah: halte bus tidak disebutkan dalam bacaan.",
                "デパート salah: department store dikunjungi penulis sendirian setelah pukul 5."
              ]
            },
            {
              id: "d6_s3_3",
              prompt: "午後[ごご] 2時[じ]から 4時[じ]まで 何[なに]を しますか。",
              promptId: "Dari pukul 2 sampai pukul 4 siang melakukan apa?",
              options: [
                "喫茶店[きっさてん]で 昼[ひる]ごはんを 食[た]べます",
                "デパートで くだものを 買[か]います",
                "電車[でんしゃ]で うちへ 帰[かえ]ります",
                "美術館[びじゅつかん]で 写真[しゃしん]を 見[み]ます"
              ],
              optionsId: [
                "Makan siang di kafe",
                "Membeli buah-buahan di department store",
                "Pulang ke rumah naik kereta",
                "Melihat foto-foto di museum seni"
              ],
              answer: 3,
              quickAnswer: "Melihat foto-foto di museum seni (美術館[びじゅつかん]で 写真[しゃしん]を 見[み]ます).",
              explain: "Kalimat keenam berbunyi: 「午後 2時から 4時まで 美術館で 写真を 見ます」.",
              optionExplains: [
                "喫茶店[きっさてん]で 昼[ひる]ごはんを 食[た]べます salah: makan siang dilakukan pukul 1, sebelum pukul 2.",
                "デパートで くだものを 買[か]います salah: belanja buah dilakukan setelah pukul 5.",
                "電車[でんしゃ]で うちへ 帰[かえ]ります salah: pulang ke rumah dilakukan Karina pukul 5.",
                "美術館[びじゅつかん]で 写真[しゃしん]を 見[み]ます benar: sesuai rentang waktu pukul 2 hingga 4 siang."
              ]
            },
            {
              id: "d6_s3_4",
              prompt: "5時[じ]に だれが うちへ 帰[かえ]りますか。",
              promptId: "Pukul 5, siapa yang pulang ke rumah?",
              options: [
                "わたし",
                "カリナさん",
                "わたしと カリナさん",
                "だれも 帰[かえ]りません"
              ],
              optionsId: [
                "Saya",
                "Karina",
                "Saya dan Karina",
                "Tidak ada yang pulang"
              ],
              answer: 1,
              quickAnswer: "Karina (カリナさん) — penulis tidak pulang karena pergi membeli buah di department store.",
              explain: "Kalimat terakhir menyatakan: 「カリナさんは 5時に 電車で うちへ 帰ります。わたしは 帰りません」. Jadi hanya Karina yang pulang pukul 5.",
              optionExplains: [
                "わたし salah: penulis menyatakan 「わたしは 帰りません」.",
                "カリナさん benar: Karina pulang pukul 5 naik kereta.",
                "わたしと カリナさん salah: hanya Karina yang pulang, sedangkan penulis pergi ke department store.",
                "だれも 帰[かえ]りません salah: Karina pulang pukul 5."
              ]
            }
          ]
        }
      ]
    },
    "7": {
      bab: 7,
      title: "誕生日[たんじょうび]の プレゼント (Hadiah Ulang Tahun)",
      grammarFocus: "Alat & bahasa で / あげます・もらいます・かります / もう・まだ",
      passage: [
        {
          jp: "きょうは 友達[ともだち]の リンさんの 誕生日[たんじょうび]です。",
          id: "Hari ini adalah hari ulang tahun teman saya, Rin."
        },
        {
          jp: "先月[せんげつ]、わたしは リンさんから 日本語[にほんご]の 辞書[じしょ]を もらいました。",
          id: "Bulan lalu, saya menerima kamus bahasa Jepang dari Rin."
        },
        {
          jp: "それから、リンさんに パソコンも かりました。",
          id: "Setelah itu, saya juga meminjam komputer dari Rin."
        },
        {
          jp: "わたしは その パソコンで レポートを 書[か]きました。",
          id: "Saya menulis laporan dengan komputer itu."
        },
        {
          jp: "きょう わたしは もう リンさんに プレゼントを あげました。",
          id: "Hari ini saya sudah memberikan hadiah kepada Rin."
        },
        {
          jp: "プレゼントは 花[はな]と シャツです。そして、日本語[にほんご]で 手紙[てがみ]を 書[か]きました。",
          id: "Hadiahnya adalah bunga dan kemeja. Lalu, saya menulis surat dalam bahasa Jepang."
        },
        {
          jp: "昼[ひる]ごはんは まだです。これから リンさんと レストランへ 行[い]きます。",
          id: "Makan siangnya belum. Mulai sekarang saya pergi ke restoran bersama Rin."
        }
      ],
      questions: [
        {
          id: "d7_1",
          prompt: "わたしは 先月[せんげつ]、リンさんから 何[なに]を もらいましたか。",
          promptId: "Bulan lalu, apa yang saya terima dari Rin?",
          options: [
            "花[はな]と シャツ",
            "日本語[にほんご]の 辞書[じしょ]",
            "レポート",
            "手紙[てがみ]"
          ],
          optionsId: [
            "Bunga dan kemeja",
            "Kamus bahasa Jepang",
            "Laporan",
            "Surat"
          ],
          answer: 1,
          quickAnswer: "Kamus bahasa Jepang (日本語[にほんご]の 辞書[じしょ]) — kalimat ke-2 memakai 「リンさんから ～ もらいました」.",
          explain: "Kalimat kedua menyatakan: 「先月、わたしは リンさんから 日本語の 辞書を もらいました」. Jadi bulan lalu penulis menerima kamus bahasa Jepang dari Rin.",
          optionExplains: [
            "花[はな]と シャツ salah: bunga dan kemeja adalah hadiah yang diberikan penulis kepada Rin hari ini.",
            "日本語[にほんご]の 辞書[じしょ] benar: diterima penulis dari Rin pada bulan lalu.",
            "レポート salah: laporan adalah tugas yang ditulis penulis menggunakan komputer.",
            "手紙[てがみ] salah: surat ditulis oleh penulis untuk Rin dalam bahasa Jepang."
          ]
        },
        {
          id: "d7_2",
          prompt: "わたしは 何[なに]で レポートを 書[か]きましたか。",
          promptId: "Dengan alat apa saya menulis laporan?",
          options: [
            "パソコンで 書[か]きました",
            "ケータイで 書[か]きました",
            "えんぴつで 書[か]きました",
            "はさみで 書[か]きました"
          ],
          optionsId: [
            "Menulis dengan komputer",
            "Menulis dengan HP",
            "Menulis dengan pensil",
            "Menulis dengan gunting"
          ],
          answer: 0,
          quickAnswer: "Dengan komputer (パソコンで) — partikel で menandai alat yang dipakai.",
          explain: "Kalimat keempat berbunyi: 「わたしは その パソコンで レポートを 書きました」. Partikel で setelah パソコン menunjukkan alat.",
          optionExplains: [
            "パソコンで 書[か]きました benar: penulis meminjam komputer dari Rin lalu menulis laporan dengannya.",
            "ケータイで 書[か]きました salah: HP (ケータイ) tidak disebutkan dalam bacaan.",
            "えんぴつで 書[か]きました salah: pensil tidak disebutkan dalam bacaan.",
            "はさみで 書[か]きました salah: gunting tidak dipakai untuk menulis laporan dan tidak ada di teks."
          ]
        },
        {
          id: "d7_3",
          prompt: "わたしは 何語[なにご]で 手紙[てがみ]を 書[か]きましたか。",
          promptId: "Dalam bahasa apa saya menulis surat?",
          options: [
            "英語[えいご]で 書[か]きました",
            "中国語[ちゅうごくご]で 書[か]きました",
            "日本語[にほんご]で 書[か]きました",
            "インドネシア語[ご]で 書[か]きました"
          ],
          optionsId: [
            "Menulis dalam bahasa Inggris",
            "Menulis dalam bahasa Mandarin",
            "Menulis dalam bahasa Jepang",
            "Menulis dalam bahasa Indonesia"
          ],
          answer: 2,
          quickAnswer: "Dalam bahasa Jepang (日本語[にほんご]で) — partikel で juga digunakan untuk bahasa.",
          explain: "Kalimat keenam berbunyi: 「日本語で 手紙を 書きました」. Partikel で setelah nama bahasa berarti 'dengan/dalam bahasa tersebut'.",
          optionExplains: [
            "英語[えいご]で 書[か]きました salah: bahasa Inggris tidak disebutkan dalam teks.",
            "中国語[ちゅうごくご]で 書[か]きました salah: bahasa Mandarin tidak disebutkan dalam teks.",
            "日本語[にほんご]で 書[か]きました benar: sesuai kalimat 「日本語で 手紙を 書きました」.",
            "インドネシア語[ご]で 書[か]きました salah: bahasa Indonesia tidak disebutkan dalam teks."
          ]
        },
        {
          id: "d7_4",
          prompt: "昼[ひる]ごはんは もう 食[た]べましたか。",
          promptId: "Apakah makan siangnya sudah dimakan?",
          options: [
            "はい、もう 食[た]べました",
            "はい、もう レストランへ 行[い]きました",
            "いいえ、もう 食[た]べません",
            "いいえ、まだです"
          ],
          optionsId: [
            "Ya, sudah makan",
            "Ya, sudah pergi ke restoran",
            "Tidak, sudah tidak makan",
            "Belum (masih belum)"
          ],
          answer: 3,
          quickAnswer: "Belum (いいえ、まだです) — setelah itu baru akan pergi ke restoran bersama Rin.",
          explain: "Kalimat terakhir berbunyi: 「昼ごはんは まだです。これから リンさんと レストランへ 行きます」. Jadi makan siangnya belum dilakukan.",
          optionExplains: [
            "はい、もう 食[た]べました salah: berlawanan dengan pernyataan 「昼ごはんは まだです」.",
            "はい、もう レストランへ 行[い]きました salah: mereka baru akan pergi sekarang (これから 行きます).",
            "いいえ、もう 食[た]べません salah: pola penolakan 「もう ～ません」 tidak sesuai konteks Bab 7 maupun isi teks.",
            "いいえ、まだです benar: jawaban tepat untuk menyatakan hal yang ditanyakan 「もう ～ましたか」 belum terjadi."
          ]
        }
      ],
      extraSessions: [
        {
          session: 2,
          label: "Situasi Sehari-hari / Kerja",
          title: "オフィスでの 貸[か]し借[か]り (Pinjam-Meminjam di Kantor)",
          grammarFocus: "Alat & bahasa で / あげます・もらいます・かします・かります / もう・まだ",
          passage: [
            {
              jp: "きょう 会社[かいしゃ]で わたしは 佐藤[さとう]さんに はさみと ホッチキスを かりました。",
              id: "Hari ini di kantor saya meminjam gunting dan stapler dari Bu Sato."
            },
            {
              jp: "それから、佐藤[さとう]さんから 紙[かみ]を もらいました。",
              id: "Setelah itu, saya menerima kertas dari Bu Sato."
            },
            {
              jp: "わたしは その はさみで 紙[かみ]を 切[き]りました。",
              id: "Saya memotong kertas dengan gunting itu."
            },
            {
              jp: "それから、パソコンで 日本語[にほんご]の メールを 書[か]きました。",
              id: "Setelah itu, saya menulis email berbahasa Jepang dengan komputer."
            },
            {
              jp: "もう 田中[たなか]さんに メールを 送[おく]りました。",
              id: "Saya sudah mengirim email tersebut kepada Pak Tanaka."
            },
            {
              jp: "きょうの レポートは まだです。",
              id: "Laporan hari ini belum (selesai/dikirim)."
            },
            {
              jp: "これから ケータイで 田中[たなか]さんに 電話[でんわ]を かけます。",
              id: "Mulai sekarang saya menelepon Pak Tanaka dengan HP."
            }
          ],
          questions: [
            {
              id: "d7_s2_1",
              prompt: "わたしは 佐藤[さとう]さんから 何[なに]を もらいましたか。",
              promptId: "Apa yang saya terima dari Bu Sato?",
              options: [
                "はさみ",
                "ホッチキス",
                "紙[かみ]",
                "レポート"
              ],
              optionsId: [
                "Gunting",
                "Stapler",
                "Kertas",
                "Laporan"
              ],
              answer: 2,
              quickAnswer: "Kertas (紙[かみ]) — gunting dan stapler dipinjam (かりました), sedangkan kertas diterima (もらいました).",
              explain: "Kalimat pertama memakai kata kerja かりました (meminjam) untuk gunting dan stapler, sedangkan kalimat kedua memakai もらいました (menerima) untuk kertas.",
              optionExplains: [
                "はさみ salah: gunting adalah barang yang dipinjam (かりました), bukan diterima sebagai pemberian.",
                "ホッチキス salah: stapler adalah barang yang dipinjam (かりました), bukan diterima sebagai pemberian.",
                "紙[かみ] benar: sesuai kalimat kedua 「佐藤さんから 紙を もらいました」.",
                "レポート salah: laporan adalah tugas kerja yang belum selesai."
              ]
            },
            {
              id: "d7_s2_2",
              prompt: "わたしは 何[なに]で 紙[かみ]を 切[き]りましたか。",
              promptId: "Dengan alat apa saya memotong kertas?",
              options: [
                "はさみで 切[き]りました",
                "ナイフで 切[き]りました",
                "ホッチキスで 切[き]りました",
                "手[て]で 切[き]りました"
              ],
              optionsId: [
                "Memotong dengan gunting",
                "Memotong dengan pisau",
                "Memotong dengan stapler",
                "Memotong dengan tangan"
              ],
              answer: 0,
              quickAnswer: "Dengan gunting (はさみで 切[き]りました) — partikel で menandai alat pemotong.",
              explain: "Kalimat ketiga berbunyi: 「わたしは その はさみで 紙を 切りました」.",
              optionExplains: [
                "はさみで 切[き]りました benar: sesuai persis dengan kalimat ketiga.",
                "ナイフで 切[き]りました salah: pisau tidak disebutkan dalam bacaan.",
                "ホッチキスで 切[き]りました salah: stapler dipinjam, tetapi bukan alat untuk memotong kertas.",
                "手[て]で 切[き]りました salah: tidak memotong dengan tangan."
              ]
            },
            {
              id: "d7_s2_3",
              prompt: "きょうの レポートは もう 終[お]わりましたか。",
              promptId: "Apakah laporan hari ini sudah selesai?",
              options: [
                "はい、もう 送[おく]りました",
                "はい、もう 書[か]きました",
                "いいえ、もう かりません",
                "いいえ、まだです"
              ],
              optionsId: [
                "Ya, sudah dikirim",
                "Ya, sudah ditulis",
                "Tidak, sudah tidak meminjam",
                "Belum (masih belum)"
              ],
              answer: 3,
              quickAnswer: "Belum (いいえ、まだです) — email sudah dikirim, tetapi laporan hari ini belum.",
              explain: "Kalimat ke-5 menyebut email sudah dikirim, lalu kalimat ke-6 menegaskan 「きょうの レポートは まだです」.",
              optionExplains: [
                "はい、もう 送[おく]りました salah: yang sudah dikirim adalah email untuk Pak Tanaka, bukan laporan.",
                "はい、もう 書[か]きました salah: laporan hari ini dinyatakan 「まだです」.",
                "いいえ、もう かりません salah: tidak menjawab pertanyaan dan tidak sesuai konteks.",
                "いいえ、まだです benar: sesuai kalimat 「きょうの レポートは まだです」."
              ]
            },
            {
              id: "d7_s2_4",
              prompt: "これから 何[なに]で 田中[たなか]さんに 電話[でんわ]を かけますか。",
              promptId: "Mulai sekarang menelepon Pak Tanaka dengan alat apa?",
              options: [
                "パソコンで かけます",
                "ケータイで かけます",
                "会社[かいしゃ]の 電話[でんわ]で かけます",
                "メールで かけます"
              ],
              optionsId: [
                "Menelepon dengan komputer",
                "Menelepon dengan HP",
                "Menelepon dengan telepon kantor",
                "Menelepon dengan email"
              ],
              answer: 1,
              quickAnswer: "Dengan HP (ケータイで かけます) — tertulis pada kalimat terakhir.",
              explain: "Kalimat ketujuh berbunyi: 「これから ケータイで 田中さんに 電話を かけます」.",
              optionExplains: [
                "パソコンで かけます salah: komputer digunakan untuk menulis email, bukan menelepon.",
                "ケータイで かけます benar: sesuai persis dengan kalimat terakhir.",
                "会社[かいしゃ]の 電話[でんわ]で かけます salah: teks menyebutkan ケータイ (HP).",
                "メールで かけます salah: email tidak digunakan untuk kata kerja 「電話を かけます」."
              ]
            }
          ]
        },
        {
          session: 3,
          label: "Tantangan Gaya Ujian",
          title: "12月[がつ]の プレゼントと 年賀状[ねんがじょう] (Hadiah Bulan Desember dan Kartu Tahun Baru)",
          grammarFocus: "あげます・もらいます・かします・ならいます / Bahasa で / もう・まだ",
          passage: [
            {
              jp: "きょうは 12月[がつ]です。もうすぐ クリスマスです。",
              id: "Sekarang adalah bulan Desember. Sebentar lagi Natal."
            },
            {
              jp: "きょう わたしは 母[はは]に 花[はな]を あげました。",
              id: "Hari ini saya memberi ibu bunga."
            },
            {
              jp: "それから、わたしは 父[ちち]から 時計[とけい]を もらいました。",
              id: "Setelah itu, saya menerima jam tangan dari ayah."
            },
            {
              jp: "わたしは 毎週[まいしゅう] 木曜日[もくようび]に 山田[やまだ] 先生[せんせい]に 日本語[にほんご]を ならいます。",
              id: "Setiap hari Kamis saya belajar bahasa Jepang dari Guru Yamada."
            },
            {
              jp: "きょう わたしは 山田[やまだ] 先生[せんせい]に えんぴつを かしました。",
              id: "Hari ini saya meminjamkan pensil kepada Guru Yamada."
            },
            {
              jp: "わたしは もう 山田[やまだ] 先生[せんせい]に 日本語[にほんご]で 年賀状[ねんがじょう]を 書[か]きました。",
              id: "Saya sudah menulis kartu tahun baru dalam bahasa Jepang untuk Guru Yamada."
            },
            {
              jp: "母[はは]と 父[ちち]の 年賀状[ねんがじょう]は まだです。あした 英語[えいご]で 書[か]きます。",
              id: "Kartu tahun baru untuk ibu dan ayah belum. Besok saya akan menulisnya dalam bahasa Inggris."
            }
          ],
          questions: [
            {
              id: "d7_s3_1",
              prompt: "わたしは だれに 花[はな]を あげましたか。",
              promptId: "Kepada siapa saya memberikan bunga?",
              options: [
                "母[はは]",
                "父[ちち]",
                "山田[やまだ] 先生[せんせい]",
                "友達[ともだち]"
              ],
              optionsId: [
                "Ibu",
                "Ayah",
                "Guru Yamada",
                "Teman"
              ],
              answer: 0,
              quickAnswer: "Ibu (母[はは]) — hati-hati arah kata kerja: kepada ibu memberi bunga, dari ayah menerima jam tangan.",
              explain: "Kalimat kedua menyatakan: 「きょう わたしは 母に 花を あげました」. Dari ayah justru penulis menerima jam tangan (もらいました).",
              optionExplains: [
                "母[はは] benar: sesuai kalimat 「母に 花を あげました」.",
                "父[ちち] salah: dari ayah penulis menerima jam tangan (父から 時計を もらいました).",
                "山田[やまだ] 先生[せんせい] salah: kepada Guru Yamada penulis meminjamkan pensil dan menulis kartu tahun baru.",
                "友達[ともだち] salah: teman tidak disebutkan dalam bacaan."
              ]
            },
            {
              id: "d7_s3_2",
              prompt: "わたしは 山田[やまだ] 先生[せんせい]に 何[なに]を かしましたか。",
              promptId: "Apa yang saya pinjamkan kepada Guru Yamada?",
              options: [
                "時計[とけい]",
                "花[はな]",
                "年賀状[ねんがじょう]",
                "えんぴつ"
              ],
              optionsId: [
                "Jam tangan",
                "Bunga",
                "Kartu tahun baru",
                "Pensil"
              ],
              answer: 3,
              quickAnswer: "Pensil (えんぴつ) — perhatikan subjek 「わたしは 先生に ～ かしました」 (saya meminjamkan kepada guru).",
              explain: "Kalimat kelima berbunyi: 「きょう わたしは 山田 先生に えんぴつを かしました」.",
              optionExplains: [
                "時計[とけい] salah: jam tangan diterima dari ayah, bukan dipinjamkan ke guru.",
                "花[はな] salah: bunga diberikan kepada ibu.",
                "年賀状[ねんがじょう] salah: kartu tahun baru sudah ditulis untuk Guru Yamada, bukan dipinjamkan.",
                "えんぴつ benar: sesuai persis dengan kalimat kelima."
              ]
            },
            {
              id: "d7_s3_3",
              prompt: "わたしは 何語[なにご]で 山田[やまだ] 先生[せんせい]の 年賀状[ねんがじょう]を 書[か]きましたか。",
              promptId: "Dalam bahasa apa saya menulis kartu tahun baru Guru Yamada?",
              options: [
                "英語[えいご]で 書[か]きました",
                "日本語[にほんご]で 書[か]きました",
                "中国語[ちゅうごくご]で 書[か]きました",
                "まだ 書[か]きません"
              ],
              optionsId: [
                "Menulis dalam bahasa Inggris",
                "Menulis dalam bahasa Jepang",
                "Menulis dalam bahasa Mandarin",
                "Belum menulis"
              ],
              answer: 1,
              quickAnswer: "Dalam bahasa Jepang (日本語[にほんご]で 書[か]きました) — sedangkan untuk orang tua besok dalam bahasa Inggris.",
              explain: "Kalimat keenam menyebut kartu tahun baru Guru Yamada sudah ditulis dalam bahasa Jepang. Bahasa Inggris adalah untuk kartu ayah dan ibu besok.",
              optionExplains: [
                "英語[えいご]で 書[か]きました salah: bahasa Inggris digunakan besok untuk kartu ibu dan ayah.",
                "日本語[にほんご]で 書[か]きました benar: sesuai kalimat 「山田 先生に 日本語で 年賀状を 書きました」.",
                "中国語[ちゅうごくご]で 書[か]きました salah: bahasa Mandarin tidak disebutkan dalam bacaan.",
                "まだ 書[か]きません salah: kartu Guru Yamada sudah ditulis (もう 書きました)."
              ]
            },
            {
              id: "d7_s3_4",
              prompt: "母[はは]と 父[ちち]の 年賀状[ねんがじょう]は もう 書[か]きましたか。",
              promptId: "Apakah kartu tahun baru untuk ibu dan ayah sudah ditulis?",
              options: [
                "はい、もう 書[か]きました",
                "はい、もう 送[おく]りました",
                "いいえ、まだです",
                "いいえ、書[か]きません"
              ],
              optionsId: [
                "Ya, sudah ditulis",
                "Ya, sudah dikirim",
                "Belum (masih belum)",
                "Tidak, tidak menulis"
              ],
              answer: 2,
              quickAnswer: "Belum (いいえ、まだです) — baru akan ditulis besok dalam bahasa Inggris.",
              explain: "Kalimat ketujuh berbunyi: 「母と 父の 年賀状は まだです。あした 英語で 書きます」.",
              optionExplains: [
                "はい、もう 書[か]きました salah: yang sudah ditulis adalah kartu untuk Guru Yamada.",
                "はい、もう 送[おく]りました salah: belum ditulis dan belum dikirim.",
                "いいえ、まだです benar: sesuai pernyataan 「母と 父の 年賀状は まだです」.",
                "いいえ、書[か]きません salah: besok tetap akan menulisnya dalam bahasa Inggris (あした 書きます)."
              ]
            }
          ]
        }
      ]
    },
    "8": {
      bab: 8,
      title: "わたしの 町[まち]と 大学[だいがく] (Kotaku dan Universitasku)",
      grammarFocus: "Kata sifat-い & な / とても・あまり / どんな / ～が～ (tetapi) / そして",
      passage: [
        {
          jp: "わたしの 町[まち]は 小[ちい]さい 町[まち]ですが、とても きれいです。",
          id: "Kota saya adalah kota yang kecil, tetapi sangat bersih dan indah."
        },
        {
          jp: "あまり にぎやかじゃありません。そして、とても 静[しず]かです。",
          id: "Tidak terlalu ramai. Dan lagi, sangat tenang."
        },
        {
          jp: "わたしは この 町[まち]の 桜[さくら]大学[だいがく]で 日本語[にほんご]を 勉強[べんきょう]します。",
          id: "Saya belajar bahasa Jepang di Universitas Sakura di kota ini."
        },
        {
          jp: "桜[さくら]大学[だいがく]は 古[ふる]い 大学[だいがく]ですが、とても 有名[ゆうめい]です。",
          id: "Universitas Sakura adalah universitas yang tua, tetapi sangat terkenal."
        },
        {
          jp: "大学[だいがく]の 先生[せんせい]は とても 親切[しんせつ]です。",
          id: "Para dosen di universitas sangat ramah."
        },
        {
          jp: "日本語[にほんご]の 勉強[べんきょう]は あまり やさしくないですが、とても おもしろいです。",
          id: "Pelajaran bahasa Jepang tidak terlalu mudah, tetapi sangat menarik."
        },
        {
          jp: "食堂[しょくどう]の 食[た]べ物[もの]は 安[やす]いです。そして、とても おいしいです。",
          id: "Makanan di kantin murah. Dan lagi, sangat enak."
        }
      ],
      questions: [
        {
          id: "d8_1",
          prompt: "わたしの 町[まち]は どんな 町[まち]ですか。",
          promptId: "Kota saya adalah kota yang seperti apa?",
          options: [
            "大[おお]きい 町[まち]です",
            "にぎやかな 町[まち]です",
            "静[しず]かな 町[まち]です",
            "新[あたら]しい 町[まち]です"
          ],
          optionsId: [
            "Kota yang besar",
            "Kota yang ramai",
            "Kota yang tenang",
            "Kota yang baru"
          ],
          answer: 2,
          quickAnswer: "Kota yang tenang (静[しず]かな 町[まち]) — tidak terlalu ramai, kecil, dan bersih.",
          explain: "Kalimat 1–2 menjelaskan bahwa kota penulis kecil tetapi sangat bersih (きれい), tidak terlalu ramai (あまり にぎやかじゃありません), dan sangat tenang (とても 静かです).",
          optionExplains: [
            "大[おお]きい 町[まち]です salah: teks menyebut 小さい 町 (kota kecil), bukan besar.",
            "にぎやかな 町[まち]です salah: teks menyebut あまり にぎやかじゃありません (tidak terlalu ramai).",
            "静[しず]かな 町[まち]です benar: sesuai kalimat 「とても 静かです」.",
            "新[あたら]しい 町[まち]です salah: kota baru tidak disebutkan dalam bacaan."
          ]
        },
        {
          id: "d8_2",
          prompt: "桜[さくら]大学[だいがく]は どんな 大学[だいがく]ですか。",
          promptId: "Universitas Sakura adalah universitas yang bagaimana?",
          options: [
            "新[あたら]しい 大学[だいがく]です",
            "古[ふる]い 大学[だいがく]ですが、有名[ゆうめい]です",
            "あまり 有名[ゆうめい]じゃありません",
            "小[ちい]さい 大学[だいがく]です"
          ],
          optionsId: [
            "Universitas yang baru",
            "Universitas yang tua, tetapi terkenal",
            "Tidak terlalu terkenal",
            "Universitas yang kecil"
          ],
          answer: 1,
          quickAnswer: "Universitas tua tetapi terkenal (古[ふる]い 大学[だいがく]ですが、有名[ゆうめい]です).",
          explain: "Kalimat keempat berbunyi: 「桜大学は 古い 大学ですが、とても 有名です」. Partikel が menghubungkan dua sifat yang kontras.",
          optionExplains: [
            "新[あたら]しい 大学[だいがく]です salah: teks menyatakan 古い 大学 (universitas tua).",
            "古[ふる]い 大学[だいがく]ですが、有名[ゆうめい]です benar: sesuai persis dengan kalimat keempat.",
            "あまり 有名[ゆうめい]じゃありません salah: kebalikannya, universitas itu とても 有名です (sangat terkenal).",
            "小[ちい]さい 大学[だいがく]です salah: 小さい adalah untuk 町 (kota), bukan universitas."
          ]
        },
        {
          id: "d8_3",
          prompt: "日本語[にほんご]の 勉強[べんきょう]は どうですか。",
          promptId: "Bagaimana pelajaran bahasa Jepang?",
          options: [
            "とても やさしいです",
            "あまり おもしろくないです",
            "とても 悪[わる]いです",
            "あまり やさしくないですが、おもしろいです"
          ],
          optionsId: [
            "Sangat mudah",
            "Tidak terlalu menarik",
            "Sangat buruk",
            "Tidak terlalu mudah, tetapi menarik"
          ],
          answer: 3,
          quickAnswer: "Tidak terlalu mudah, tetapi menarik (あまり やさしくないですが、おもしろいです).",
          explain: "Kalimat keenam berbunyi: 「日本語の 勉強は あまり やさしくないですが、とても おもしろいです」. Perhatikan bentuk negatif KS-い: やさしい → やさしくないです.",
          optionExplains: [
            "とても やさしいです salah: teks mengatakan あまり やさしくない (tidak terlalu mudah).",
            "あまり おもしろくないです salah: teks mengatakan とても おもしろいです (sangat menarik).",
            "とても 悪[わる]いです salah: tidak disebutkan buruk.",
            "あまり やさしくないですが、おもしろいです benar: sesuai dengan isi kalimat keenam."
          ]
        },
        {
          id: "d8_4",
          prompt: "食堂[しょくどう]の 食[た]べ物[もの]は どうですか。",
          promptId: "Bagaimana makanan di kantin?",
          options: [
            "安[やす]いです。そして、おいしいです",
            "高[たか]いです。そして、おいしくないです",
            "あまり 安[やす]くないです",
            "あまり おいしくないです"
          ],
          optionsId: [
            "Murah. Dan lagi, enak",
            "Mahal. Dan lagi, tidak enak",
            "Tidak terlalu murah",
            "Tidak terlalu enak"
          ],
          answer: 0,
          quickAnswer: "Murah dan enak (安[やす]いです。そして、おいしいです).",
          explain: "Kalimat ketujuh berbunyi: 「食堂の 食べ物は 安いです。そして、とても おいしいです」. Kata そして menyambungkan dua penilaian positif.",
          optionExplains: [
            "安[やす]いです。そして、おいしいです benar: sesuai persis dengan kalimat ketujuh.",
            "高[たか]いです。そして、おいしくないです salah: berlawanan dengan isi teks (murah dan enak).",
            "あまり 安[やす]くないです salah: teks menyatakan 安いです (murah).",
            "あまり おいしくないです salah: teks menyatakan とても おいしいです (sangat enak)."
          ]
        }
      ],
      extraSessions: [
        {
          session: 2,
          label: "Situasi Sehari-hari / Kerja",
          title: "新[あたら]しい パソコンと 寮[りょう]の 部屋[へや] (Komputer Baru dan Kamar Asrama)",
          grammarFocus: "Kata sifat-い & な / とても・あまり / どんな / ～が～ / そして",
          passage: [
            {
              jp: "わたしの 寮[りょう]は 古[ふる]い 寮[りょう]ですが、とても きれいです。",
              id: "Asrama saya adalah asrama yang tua, tetapi sangat bersih."
            },
            {
              jp: "部屋[へや]は あまり 大[おお]きくないですが、静[しず]かです。そして、とても いい 部屋[へや]です。",
              id: "Kamarnya tidak terlalu besar, tetapi tenang. Dan lagi, kamar yang sangat bagus."
            },
            {
              jp: "きょう わたしは 新[あたら]しい パソコンを 買[か]いました。",
              id: "Hari ini saya membeli komputer baru."
            },
            {
              jp: "この パソコンは 高[たか]いですが、とても 便利[べんり]です。",
              id: "Komputer ini mahal, tetapi sangat praktis."
            },
            {
              jp: "毎日[まいにち]の お仕事[しごと]は とても 忙[いそが]しいですが、おもしろいです。",
              id: "Pekerjaan setiap hari sangat sibuk, tetapi menarik."
            },
            {
              jp: "会社[かいしゃ]の 人[ひと]は とても 親切[しんせつ]です。そして、元気[げんき]です。",
              id: "Orang-orang di kantor sangat ramah. Dan lagi, bersemangat/sehat."
            },
            {
              jp: "日本[にほん]の 生活[せいかつ]は とても 楽[たの]しいです。",
              id: "Kehidupan di Jepang sangat menyenangkan."
            }
          ],
          questions: [
            {
              id: "d8_s2_1",
              prompt: "わたしの 部屋[へや]は どんな 部屋[へや]ですか。",
              promptId: "Kamar saya adalah kamar yang seperti apa?",
              options: [
                "とても 大[おお]きい 部屋[へや]です",
                "あまり 大[おお]きくないですが、静[しず]かな 部屋[へや]です",
                "にぎやかな 部屋[へや]です",
                "あまり よくない 部屋[へや]です"
              ],
              optionsId: [
                "Kamar yang sangat besar",
                "Kamar yang tidak terlalu besar, tetapi tenang",
                "Kamar yang ramai",
                "Kamar yang tidak terlalu bagus"
              ],
              answer: 1,
              quickAnswer: "Tidak terlalu besar, tetapi tenang (あまり 大[おお]きくないですが、静[しず]かな 部屋[へや]です).",
              explain: "Kalimat kedua menyatakan: 「部屋は あまり 大きくないですが、静かです。そして、とても いい 部屋です」. Perhatikan kata sambung な sebelum kata benda untuk KS-な (静かな 部屋).",
              optionExplains: [
                "とても 大[おお]きい 部屋[へや]です salah: teks menyebut あまり 大きくない (tidak terlalu besar).",
                "あまり 大[おお]きくないですが、静[しず]かな 部屋[へや]です benar: sesuai persis dengan kalimat kedua.",
                "にぎやかな 部屋[へや]です salah: kamarnya tenang (静か), bukan ramai.",
                "あまり よくない 部屋[へや]です salah: teks menyebut とても いい 部屋です (kamar yang sangat bagus)."
              ]
            },
            {
              id: "d8_s2_2",
              prompt: "新[あたら]しい パソコンは どうですか。",
              promptId: "Bagaimana komputer barunya?",
              options: [
                "安[やす]いですが、あまり 便利[べんり]じゃありません",
                "古[ふる]いですが、安[やす]いです",
                "あまり 高[たか]くないです",
                "高[たか]いですが、とても 便利[べんり]です"
              ],
              optionsId: [
                "Murah, tetapi tidak terlalu praktis",
                "Tua, tetapi murah",
                "Tidak terlalu mahal",
                "Mahal, tetapi sangat praktis"
              ],
              answer: 3,
              quickAnswer: "Mahal, tetapi sangat praktis (高[たか]いですが、とても 便利[べんり]です).",
              explain: "Kalimat keempat berbunyi: 「この パソコンは 高いですが、とても 便利です」.",
              optionExplains: [
                "安[やす]いですが、あまり 便利[べんり]じゃありません salah: kebalikan dari isi bacaan.",
                "古[ふる]いですが、安[やす]いです salah: komputer ini baru dibeli (新しい) dan mahal (高い).",
                "あまり 高[たか]くないです salah: teks menyatakan 高いです (mahal).",
                "高[たか]いですが、とても 便利[べんり]です benar: sesuai persis dengan kalimat keempat."
              ]
            },
            {
              id: "d8_s2_3",
              prompt: "毎日[まいにち]の お仕事[しごと]は どうですか。",
              promptId: "Bagaimana pekerjaan setiap hari?",
              options: [
                "とても 忙[いそが]しいですが、おもしろいです",
                "ひまですが、あまり おもしろくないです",
                "あまり 忙[いそが]しくないです",
                "とても 悪[わる]いです"
              ],
              optionsId: [
                "Sangat sibuk, tetapi menarik",
                "Senggang, tetapi tidak terlalu menarik",
                "Tidak terlalu sibuk",
                "Sangat buruk"
              ],
              answer: 0,
              quickAnswer: "Sangat sibuk, tetapi menarik (とても 忙[いそが]しいですが、おもしろいです).",
              explain: "Kalimat kelima berbunyi: 「毎日の お仕事は とても 忙しいですが、おもしろいです」.",
              optionExplains: [
                "とても 忙[いそが]しいですが、おもしろいです benar: sesuai dengan isi kalimat kelima.",
                "ひまですが、あまり おもしろくないです salah: pekerjaannya sibuk dan menarik, bukan senggang.",
                "あまり 忙[いそが]しくないです salah: teks menyatakan とても 忙しいです.",
                "とても 悪[わる]いです salah: tidak disebutkan buruk; hidup di Jepang justru sangat menyenangkan."
              ]
            },
            {
              id: "d8_s2_4",
              prompt: "会社[かいしゃ]の 人[ひと]は どんな 人[ひと]ですか。",
              promptId: "Orang-orang di kantor adalah orang yang seperti apa?",
              options: [
                "静[しず]かな 人[ひと]です",
                "あまり 親切[しんせつ]じゃありません",
                "親切[しんせつ]です。そして、元気[げんき]です",
                "ひまな 人[ひと]です"
              ],
              optionsId: [
                "Orang yang pendiam/tenang",
                "Tidak terlalu ramah",
                "Ramah. Dan lagi, bersemangat",
                "Orang yang senggang"
              ],
              answer: 2,
              quickAnswer: "Ramah dan bersemangat (親切[しんせつ]です。そして、元気[げんき]です).",
              explain: "Kalimat keenam berbunyi: 「会社の 人は とても 親切です。そして、元気です」. Kata そして menghubungkan dua sifat positif.",
              optionExplains: [
                "静[しず]かな 人[ひと]です salah: 静か dipakai untuk mendeskripsikan kamar asrama, bukan orang kantor.",
                "あまり 親切[しんせつ]じゃありません salah: kebalikannya, mereka sangat ramah (とても 親切です).",
                "親切[しんせつ]です。そして、元気[げんき]です benar: sesuai persis dengan kalimat keenam.",
                "ひまな 人[ひと]です salah: tidak disebutkan senggang."
              ]
            }
          ]
        },
        {
          session: 3,
          label: "Tantangan Gaya Ujian",
          title: "レストラン「さくら」と 「ふじ」 (Restoran Sakura dan Fuji)",
          grammarFocus: "Perbandingan dua hal dengan KS-い & KS-な / あまり + negatif / ～が～ / そして",
          passage: [
            {
              jp: "わたしの 町[まち]の 有名[ゆうめい]な レストランは 「さくら」と 「ふじ」です。",
              id: "Restoran terkenal di kota saya adalah 'Sakura' dan 'Fuji'."
            },
            {
              jp: "「さくら」は 新[あたら]しい レストランです。そして、とても にぎやかです。",
              id: "'Sakura' adalah restoran yang baru. Dan lagi, sangat ramai."
            },
            {
              jp: "「さくら」の 食[た]べ物[もの]は とても おいしいですが、あまり 安[やす]くないです。",
              id: "Makanan di 'Sakura' sangat enak, tetapi tidak terlalu murah."
            },
            {
              jp: "「ふじ」は 古[ふる]い レストランですが、とても 静[しず]かです。",
              id: "'Fuji' adalah restoran yang tua, tetapi sangat tenang."
            },
            {
              jp: "「ふじ」の 食[た]べ物[もの]は とても 安[やす]いです。そして、おいしいです。",
              id: "Makanan di 'Fuji' sangat murah. Dan lagi, enak."
            },
            {
              jp: "「さくら」の おちゃは あまり おいしくないですが、「ふじ」の おちゃは とても おいしいです。",
              id: "Teh di 'Sakura' tidak terlalu enak, tetapi teh di 'Fuji' sangat enak."
            },
            {
              jp: "わたしは よく 「ふじ」へ 行[い]きます。",
              id: "Saya sering pergi ke 'Fuji'."
            }
          ],
          questions: [
            {
              id: "d8_s3_1",
              prompt: "「さくら」は どんな レストランですか。",
              promptId: "'Sakura' adalah restoran yang bagaimana?",
              options: [
                "古[ふる]いです。そして、とても にぎやかです",
                "新[あたら]しいです。そして、とても 静[しず]かです",
                "新[あたら]しいです。そして、とても にぎやかです",
                "古[ふる]いです。そして、あまり 静[しず]かじゃありません"
              ],
              optionsId: [
                "Tua. Dan lagi, sangat ramai",
                "Baru. Dan lagi, sangat tenang",
                "Baru. Dan lagi, sangat ramai",
                "Tua. Dan lagi, tidak terlalu tenang"
              ],
              answer: 2,
              quickAnswer: "Baru dan sangat ramai (新[あたら]しいです。そして、とても にぎやかです) — jangan tertukar dengan ciri 'Fuji' (tua dan tenang).",
              explain: "Kalimat kedua menyatakan: 「『さくら』は 新しい レストランです。そして、とても にぎやかです」.",
              optionExplains: [
                "古[ふる]いです。そして、とても にぎやかです salah: 古い adalah ciri restoran 'Fuji', bukan 'Sakura'.",
                "新[あたら]しいです。そして、とても 静[しず]かです salah: 静か adalah ciri restoran 'Fuji', sedangkan 'Sakura' ramai (にぎやか).",
                "新[あたら]しいです。そして、とても にぎやかです benar: sesuai persis dengan kalimat kedua.",
                "古[ふる]いです。そして、あまり 静[しず]かじゃありません salah: 'Sakura' adalah restoran baru, bukan tua."
              ]
            },
            {
              id: "d8_s3_2",
              prompt: "「ふじ」の 食[た]べ物[もの]は どうですか。",
              promptId: "Bagaimana makanan di 'Fuji'?",
              options: [
                "安[やす]いですが、あまり おいしくないです",
                "とても 安[やす]いです。そして、おいしいです",
                "あまり 安[やす]くないですが、おいしいです",
                "とても 高[たか]いです。そして、おいしくないです"
              ],
              optionsId: [
                "Murah, tetapi tidak terlalu enak",
                "Sangat murah. Dan lagi, enak",
                "Tidak terlalu murah, tetapi enak",
                "Sangat mahal. Dan lagi, tidak enak"
              ],
              answer: 1,
              quickAnswer: "Sangat murah dan enak (とても 安[やす]いです。そして、おいしいです).",
              explain: "Kalimat kelima menyatakan: 「『ふじ』の 食べ物は とても 安いです。そして、おいしいです」.",
              optionExplains: [
                "安[やす]いですが、あまり おいしくないです salah: makanan di 'Fuji' dinyatakan おいしい (enak).",
                "とても 安[やす]いです。そして、おいしいです benar: sesuai persis dengan kalimat kelima.",
                "あまり 安[やす]くないですが、おいしいです salah: ini adalah penilaian untuk makanan di 'Sakura', bukan 'Fuji'.",
                "とても 高[たか]いです。そして、おいしくないです salah: bertentangan sepenuhnya dengan teks."
              ]
            },
            {
              id: "d8_s3_3",
              prompt: "「さくら」と 「ふじ」の おちゃは どうですか。",
              promptId: "Bagaimana teh di 'Sakura' dan 'Fuji'?",
              options: [
                "「さくら」の おちゃは とても おいしいです",
                "「ふじ」の おちゃは あまり おいしくないです",
                "「さくら」も 「ふじ」も おいしいです",
                "「ふじ」の おちゃは とても おいしいです"
              ],
              optionsId: [
                "Teh 'Sakura' sangat enak",
                "Teh 'Fuji' tidak terlalu enak",
                "Baik 'Sakura' maupun 'Fuji' enak",
                "Teh 'Fuji' sangat enak"
              ],
              answer: 3,
              quickAnswer: "Teh di 'Fuji' sangat enak (「ふじ」の おちゃは とても おいしいです).",
              explain: "Kalimat keenam berbunyi: 「『さくら』の おちゃは あまり おいしくないですが、『ふじ』の おちゃは とても おいしいです」.",
              optionExplains: [
                "「さくら」の おちゃは とても おいしいです salah: teh di 'Sakura' tidak terlalu enak (あまり おいしくない).",
                "「ふじ」の おちゃは あまり おいしくないです salah: terbalik dengan isi kalimat keenam.",
                "「さくら」も 「ふじ」も おいしいです salah: hanya teh 'Fuji' yang sangat enak.",
                "「ふじ」の おちゃは とても おいしいです benar: sesuai dengan bagian kedua kalimat keenam."
              ]
            },
            {
              id: "d8_s3_4",
              prompt: "わたしは よく どこへ 行[い]きますか。",
              promptId: "Ke mana saya sering pergi?",
              options: [
                "レストラン「ふじ」",
                "レストラン「さくら」",
                "「さくら」と 「ふじ」",
                "どこへも 行[い]きません"
              ],
              optionsId: [
                "Restoran 'Fuji'",
                "Restoran 'Sakura'",
                "'Sakura' dan 'Fuji'",
                "Tidak pergi ke mana pun"
              ],
              answer: 0,
              quickAnswer: "Restoran 'Fuji' (レストラン「ふじ」) — tertulis pada kalimat terakhir bacaan.",
              explain: "Kalimat ketujuh berbunyi: 「わたしは よく 『ふじ』へ 行きます」.",
              optionExplains: [
                "レストラン「ふじ」 benar: sesuai kalimat terakhir bacaan.",
                "レストラン「さくら」 salah: penulis tidak mengatakan sering pergi ke 'Sakura'.",
                "「さくら」と 「ふじ」 salah: yang disebut sering dikunjungi hanya 'Fuji'.",
                "どこへも 行[い]きません salah: penulis sering pergi ke 'Fuji'."
              ]
            }
          ]
        }
      ]
    },
    "9": {
      bab: 9,
      title: "音楽[おんがく]と 漢字[かんじ] (Musik dan Kanji)",
      grammarFocus: "が (好[す]き・上手[じょうず]・わかります・あります) / adverbia tingkat / ～から (alasan)",
      passage: [
        {
          jp: "わたしは 音楽[おんがく]が とても 好[す]きです。",
          id: "Saya sangat suka musik."
        },
        {
          jp: "妻[つま]も 音楽[おんがく]が 好[す]きです。そして、妻[つま]は 歌[うた]が とても 上手[じょうず]です。",
          id: "Istri saya juga suka musik. Dan lagi, istri saya sangat pandai menyanyi."
        },
        {
          jp: "わたしは 歌[うた]が ぜんぜん 上手[じょうず]じゃありません。",
          id: "Saya sama sekali tidak pandai menyanyi."
        },
        {
          jp: "わたしは ひらがなと カタカナが よく わかりますが、漢字[かんじ]は 少[すこ]し わかります。",
          id: "Saya mengerti hiragana dan katakana dengan baik, tetapi kanji hanya mengerti sedikit."
        },
        {
          jp: "きょうは 時間[じかん]が たくさん ありますから、これから 漢字[かんじ]を 勉強[べんきょう]します。",
          id: "Hari ini karena ada banyak waktu, mulai sekarang saya akan belajar kanji."
        },
        {
          jp: "今晩[こんばん]は コンサートの チケットが ありますから、妻[つま]と 行[い]きます。",
          id: "Malam ini karena ada tiket konser, saya akan pergi bersama istri."
        },
        {
          jp: "あしたは 朝[あさ] 用事[ようじ]が ありますから、今晩[こんばん] 早[はや]く 寝[ね]ます。",
          id: "Besok pagi karena ada urusan, malam ini saya tidur lebih awal."
        }
      ],
      questions: [
        {
          id: "d9_1",
          prompt: "歌[うた]が とても 上手[じょうず]な 人[ひと]は だれですか。",
          promptId: "Siapa orang yang sangat pandai menyanyi?",
          options: [
            "わたし",
            "妻[つま]",
            "友達[ともだち]",
            "先生[せんせい]"
          ],
          optionsId: [
            "Saya",
            "Istri saya",
            "Teman",
            "Guru/Dosen"
          ],
          answer: 1,
          quickAnswer: "Istri saya (妻[つま]) — tertulis pada kalimat ke-2: 「妻は 歌が とても 上手です」.",
          explain: "Kalimat kedua menyatakan: 「妻は 歌が とても 上手です」, sedangkan pada kalimat ketiga penulis berkata dirinya sama sekali tidak pandai menyanyi.",
          optionExplains: [
            "わたし salah: penulis menyatakan 「歌が ぜんぜん 上手じゃありません」 (sama sekali tidak pandai).",
            "妻[つま] benar: istri penulis sangat pandai menyanyi.",
            "友達[ともだち] salah: teman tidak disebutkan dalam bacaan.",
            "先生[せんせい] salah: guru/dosen tidak disebutkan dalam bacaan."
          ]
        },
        {
          id: "d9_2",
          prompt: "わたしは 漢字[かんじ]が どうですか。",
          promptId: "Bagaimana pemahaman saya terhadap huruf kanji?",
          options: [
            "よく わかります",
            "だいたい わかります",
            "少[すこ]し わかります",
            "ぜんぜん わかりません"
          ],
          optionsId: [
            "Mengerti dengan baik",
            "Kira-kira mengerti",
            "Mengerti sedikit",
            "Sama sekali tidak mengerti"
          ],
          answer: 2,
          quickAnswer: "Mengerti sedikit (少[すこ]し わかります) — sedangkan hiragana & katakana mengerti dengan baik.",
          explain: "Kalimat keempat berbunyi: 「わたしは ひらがなと カタカナが よく わかりますが、漢字は 少し わかります」.",
          optionExplains: [
            "よく わかります salah: よく わかります berlaku untuk hiragana dan katakana, bukan kanji.",
            "だいたい わかります salah: adverbia yang dipakai untuk kanji di teks adalah 少し (sedikit).",
            "少[すこ]し わかります benar: sesuai persis dengan kalimat keempat.",
            "ぜんぜん わかりません salah: penulis tetap mengerti sedikit, bukan sama sekali tidak mengerti."
          ]
        },
        {
          id: "d9_3",
          prompt: "どうして きょうは これから 漢字[かんじ]を 勉強[べんきょう]しますか。",
          promptId: "Mengapa hari ini mulai sekarang belajar kanji?",
          options: [
            "時間[じかん]が たくさん ありますから",
            "用事[ようじ]が ありますから",
            "チケットが ありますから",
            "漢字[かんじ]が とても やさしいですから"
          ],
          optionsId: [
            "Karena ada banyak waktu",
            "Karena ada urusan",
            "Karena ada tiket",
            "Karena kanji sangat mudah"
          ],
          answer: 0,
          quickAnswer: "Karena ada banyak waktu (時間[じかん]が たくさん ありますから).",
          explain: "Kalimat kelima menjelaskan alasannya dengan ～から: 「きょうは 時間が たくさん ありますから、これから 漢字を 勉強します」.",
          optionExplains: [
            "時間[じかん]が たくさん ありますから benar: alasan langsung belajar kanji pada kalimat kelima.",
            "用事[ようじ]が ありますから salah: urusan adalah alasan untuk tidur lebih awal (untuk besok pagi).",
            "チケットが ありますから salah: tiket konser adalah alasan pergi bersama istri malam ini.",
            "漢字[かんじ]が とても やさしいですから salah: tidak disebutkan kanji mudah."
          ]
        },
        {
          id: "d9_4",
          prompt: "どうして 今晩[こんばん] 早[はや]く 寝[ね]ますか。",
          promptId: "Mengapa malam ini tidur lebih awal?",
          options: [
            "時間[じかん]が ありませんから",
            "コンサートへ 行[い]きませんから",
            "あした 日曜日[にちようび]ですから",
            "あした 朝[あさ] 用事[ようじ]が ありますから"
          ],
          optionsId: [
            "Karena tidak punya waktu",
            "Karena tidak pergi ke konser",
            "Karena besok hari Minggu",
            "Karena besok pagi ada urusan"
          ],
          answer: 3,
          quickAnswer: "Karena besok pagi ada urusan (あした 朝[あさ] 用事[ようじ]が ありますから).",
          explain: "Kalimat ketujuh berbunyi: 「あしたは 朝 用事が ありますから、今晩 早く 寝ます」. Kata 早[はや]く berarti lebih awal/cepat.",
          optionExplains: [
            "時間[じかん]が ありませんから salah: hari ini justru ada banyak waktu.",
            "コンサートへ 行[い]きませんから salah: mereka pergi ke konser karena punya tiket.",
            "あした 日曜日[にちようび]ですから salah: hari Minggu tidak disebutkan di bacaan Bab 9.",
            "あした 朝[あさ] 用事[ようじ]が ありますから benar: sesuai alasan di kalimat terakhir."
          ]
        }
      ],
      extraSessions: [
        {
          session: 2,
          label: "Situasi Sehari-hari / Kerja",
          title: "週末[しゅうまつ]の 約束[やくそく]と 料理[りょうり] (Janji Akhir Pekan dan Masakan)",
          grammarFocus: "が (好[す]き・上手[じょうず]・わかります・あります) / ～から / どうして",
          passage: [
            {
              jp: "わたしは スポーツと 料理[りょうり]が 好[す]きです。",
              id: "Saya suka olahraga dan memasak."
            },
            {
              jp: "わたしは 料理[りょうり]が あまり 上手[じょうず]じゃありませんが、妻[つま]は とても 上手[じょうず]です。",
              id: "Saya tidak terlalu pandai memasak, tetapi istri saya sangat pandai."
            },
            {
              jp: "わたしの 子[こ]どもは 魚[さかな]が あまり 好[す]きじゃありません。肉[にく]が とても 好[す]きです。",
              id: "Anak saya tidak terlalu suka ikan. Dia sangat suka daging."
            },
            {
              jp: "わたしは 英語[えいご]が よく わかりますが、妻[つま]は 少[すこ]し わかります。",
              id: "Saya mengerti bahasa Inggris dengan baik, tetapi istri saya mengerti sedikit."
            },
            {
              jp: "今週[こんしゅう]の 土曜日[どようび]は 午前[ごぜん] 用事[ようじ]が ありますから、テニスを しません。",
              id: "Sabtu minggu ini pada pagi hari karena ada urusan, saya tidak bermain tenis."
            },
            {
              jp: "日曜日[にちようび]は 用事[ようじ]が ありません。",
              id: "Hari Minggu tidak ada urusan."
            },
            {
              jp: "時間[じかん]が たくさん ありますから、妻[つま]と 子[こ]どもと レストランへ 行[い]きます。",
              id: "Karena ada banyak waktu, saya pergi ke restoran bersama istri dan anak."
            }
          ],
          questions: [
            {
              id: "d9_s2_1",
              prompt: "だれが 料理[りょうり]が とても 上手[じょうず]ですか。",
              promptId: "Siapa yang sangat pandai memasak?",
              options: [
                "わたし",
                "子[こ]ども",
                "友達[ともだち]",
                "妻[つま]"
              ],
              optionsId: [
                "Saya",
                "Anak",
                "Teman",
                "Istri saya"
              ],
              answer: 3,
              quickAnswer: "Istri saya (妻[つま]) — penulis suka memasak tetapi tidak terlalu pandai; istrinya yang sangat pandai.",
              explain: "Kalimat kedua menyatakan: 「わたしは 料理が あまり 上手じゃありませんが、妻は とても 上手です」.",
              optionExplains: [
                "わたし salah: penulis suka memasak, tetapi menyatakan dirinya 「あまり 上手じゃありません」.",
                "子[こ]ども salah: teks hanya membahas makanan kesukaan anak (daging), bukan kemampuan memasak.",
                "友達[ともだち] salah: teman tidak disebutkan dalam bacaan.",
                "妻[つま] benar: sesuai kalimat kedua 「妻は とても 上手です」."
              ]
            },
            {
              id: "d9_s2_2",
              prompt: "子[こ]どもは 何[なに]が とても 好[す]きですか。",
              promptId: "Anak sangat suka apa?",
              options: [
                "肉[にく]",
                "魚[さかな]",
                "テニス",
                "英語[えいご]"
              ],
              optionsId: [
                "Daging",
                "Ikan",
                "Tenis",
                "Bahasa Inggris"
              ],
              answer: 0,
              quickAnswer: "Daging (肉[にく]) — tidak terlalu suka ikan, sangat suka daging.",
              explain: "Kalimat ketiga menyatakan: 「わたしの 子どもは 魚が あまり 好きじゃありません。肉が とても 好きです」.",
              optionExplains: [
                "肉[にく] benar: sesuai kalimat ketiga 「肉が とても 好きです」.",
                "魚[さかな] salah: ikan dinyatakan 「あまり 好きじゃありません」 (tidak terlalu suka).",
                "テニス salah: tenis adalah olahraga yang batal dimainkan penulis pada hari Sabtu.",
                "英語[えいご] salah: bahasa Inggris dibahas untuk kemampuan penulis dan istrinya."
              ]
            },
            {
              id: "d9_s2_3",
              prompt: "どうして 土曜日[どようび]に テニスを しませんか。",
              promptId: "Mengapa pada hari Sabtu tidak bermain tenis?",
              options: [
                "スポーツが きらいですから",
                "時間[じかん]が たくさん ありますから",
                "午前[ごぜん] 用事[ようじ]が ありますから",
                "日曜日[にちようび]に レストランへ 行[い]きますから"
              ],
              optionsId: [
                "Karena benci olahraga",
                "Karena ada banyak waktu",
                "Karena pagi hari ada urusan",
                "Karena hari Minggu pergi ke restoran"
              ],
              answer: 2,
              quickAnswer: "Karena pagi hari ada urusan (午前[ごぜん] 用事[ようじ]が ありますから).",
              explain: "Kalimat kelima menjelaskan alasannya dengan ～から: 「今週の 土曜日は 午前 用事が ありますから、テニスを しません」.",
              optionExplains: [
                "スポーツが きらいですから salah: kalimat pertama menyebut penulis justru suka olahraga.",
                "時間[じかん]が たくさん ありますから salah: punya banyak waktu adalah kondisi pada hari Minggu.",
                "午前[ごぜん] 用事[ようじ]が ありますから benar: alasan langsung pada kalimat kelima.",
                "日曜日[にちようび]に レストランへ 行[い]きますから salah: pergi ke restoran pada hari Minggu bukan alasan tidak bermain tenis hari Sabtu."
              ]
            },
            {
              id: "d9_s2_4",
              prompt: "妻[つま]は 英語[えいご]が どうですか。",
              promptId: "Bagaimana pemahaman istri terhadap bahasa Inggris?",
              options: [
                "よく わかります",
                "少[すこ]し わかります",
                "だいたい わかります",
                "ぜんぜん わかりません"
              ],
              optionsId: [
                "Mengerti dengan baik",
                "Mengerti sedikit",
                "Kira-kira mengerti",
                "Sama sekali tidak mengerti"
              ],
              answer: 1,
              quickAnswer: "Mengerti sedikit (少[すこ]し わかります) — sedangkan penulis mengerti dengan baik (よく わかります).",
              explain: "Kalimat keempat berbunyi: 「わたしは 英語が よく わかりますが、妻は 少し わかります」.",
              optionExplains: [
                "よく わかります salah: よく わかります adalah tingkat pemahaman penulis, bukan istrinya.",
                "少[すこ]し わかります benar: sesuai persis dengan kalimat keempat.",
                "だいたい わかります salah: teks memakai adverbia 少し, bukan だいたい.",
                "ぜんぜん わかりません salah: istri tetap mengerti sedikit."
              ]
            }
          ]
        },
        {
          session: 3,
          label: "Tantangan Gaya Ujian",
          title: "カラオケと 野球[やきゅう]の チケット (Karaoke dan Tiket Bisbol)",
          grammarFocus: "が (好[す]き・上手[じょうず]・あります・わかります) / Adverbia tingkat / ～から",
          passage: [
            {
              jp: "ミラーさんと ワットさんは 音楽[おんがく]が とても 好[す]きです。",
              id: "Pak Miller dan Pak Watt sangat suka musik."
            },
            {
              jp: "ミラーさんは 歌[うた]が とても 上手[じょうず]ですが、ワットさんは あまり 上手[じょうず]じゃありません。",
              id: "Pak Miller sangat pandai menyanyi, tetapi Pak Watt tidak terlalu pandai."
            },
            {
              jp: "ワットさんは カラオケが あまり 好[す]きじゃありませんから、きょうは カラオケへ 行[い]きません。",
              id: "Pak Watt karena tidak terlalu suka karaoke, hari ini tidak pergi ke karaoke."
            },
            {
              jp: "わたしは スポーツが ぜんぜん 上手[じょうず]じゃありません。",
              id: "Saya sama sekali tidak pandai olahraga."
            },
            {
              jp: "でも、野球[やきゅう]の ルールは だいたい わかります。そして、野球[やきゅう]が とても 好[す]きです。",
              id: "Tetapi, aturan bisbol kira-kira saya mengerti. Dan lagi, saya sangat suka bisbol."
            },
            {
              jp: "きょう、わたしは 野球[やきゅう]の チケットが あります。",
              id: "Hari ini, saya punya tiket bisbol."
            },
            {
              jp: "ワットさんは きょう 仕事[しごと]が ありませんから、わたしと いっしょに 東京[とうきょう]ドームへ 行[い]きます。",
              id: "Pak Watt hari ini karena tidak ada pekerjaan, pergi ke Tokyo Dome bersama saya."
            },
            {
              jp: "あしたは 朝[あさ] 7時[じ]に 会社[かいしゃ]へ 行[い]きますから、きょうは お酒[さけ]を 飲[の]みません。",
              id: "Besok pagi karena pergi ke kantor pukul 7, hari ini saya tidak minum minuman beralkohol."
            }
          ],
          questions: [
            {
              id: "d9_s3_1",
              prompt: "どうして ワットさんは きょう カラオケへ 行[い]きませんか。",
              promptId: "Mengapa Pak Watt hari ini tidak pergi ke karaoke?",
              options: [
                "音楽[おんがく]が ぜんぜん 好[す]きじゃありませんから",
                "カラオケが あまり 好[す]きじゃありませんから",
                "きょう 仕事[しごと]が ありますから",
                "あした 朝[あさ] 7時[じ]に 会社[かいしゃ]へ 行[い]きますから"
              ],
              optionsId: [
                "Karena sama sekali tidak suka musik",
                "Karena tidak terlalu suka karaoke",
                "Karena hari ini ada pekerjaan",
                "Karena besok pagi pukul 7 pergi ke kantor"
              ],
              answer: 1,
              quickAnswer: "Karena tidak terlalu suka karaoke (カラオケが あまり 好[す]きじゃありませんから).",
              explain: "Kalimat ketiga berbunyi: 「ワットさんは カラオケが あまり 好きじゃありませんから、きょうは カラオケへ 行きません」. Meskipun suka musik (kalimat 1), beliau tidak terlalu suka karaoke.",
              optionExplains: [
                "音楽[おんがく]が ぜんぜん 好[す]きじゃありませんから salah: kalimat pertama menyatakan Pak Watt sangat suka musik.",
                "カラオケが あまり 好[す]きじゃありませんから benar: alasan langsung pada kalimat ketiga.",
                "きょう 仕事[しごと]が ありますから salah: kalimat ketujuh menyatakan Pak Watt hari ini tidak ada pekerjaan.",
                "あした 朝[あさ] 7時[じ]に 会社[かいしゃ]へ 行[い]きますから salah: ini adalah alasan penulis tidak minum alkohol hari ini."
              ]
            },
            {
              id: "d9_s3_2",
              prompt: "わたしは 野球[やきゅう]が どうですか。",
              promptId: "Bagaimana kemampuan dan kesukaan saya terhadap bisbol?",
              options: [
                "とても 上手[じょうず]です。そして、好[す]きです",
                "ルールが ぜんぜん わかりません",
                "ルールが だいたい わかります。そして、とても 好[す]きです",
                "あまり 好[す]きじゃありません"
              ],
              optionsId: [
                "Sangat pandai. Dan lagi, suka",
                "Sama sekali tidak mengerti aturannya",
                "Kira-kira mengerti aturannya. Dan lagi, sangat suka",
                "Tidak terlalu suka"
              ],
              answer: 2,
              quickAnswer: "Kira-kira mengerti aturannya dan sangat suka (ルールが だいたい わかります。そして、とても 好[す]きです).",
              explain: "Kalimat ke-4 menyatakan penulis sama sekali tidak pandai olahraga, tetapi pada kalimat ke-5 dinyatakan kira-kira mengerti aturan bisbol (だいたい わかります) dan sangat menyukainya.",
              optionExplains: [
                "とても 上手[じょうず]です。そして、好[す]きです salah: penulis menyatakan 「スポーツが ぜんぜん 上手じゃありません」.",
                "ルールが ぜんぜん わかりません salah: penulis mengerti aturannya secara garis besar (だいたい わかります).",
                "ルールが だいたい わかります。そして、とても 好[す]きです benar: sesuai kalimat kelima.",
                "あまり 好[す]きじゃありません salah: penulis sangat menyukai bisbol."
              ]
            },
            {
              id: "d9_s3_3",
              prompt: "きょう、わたしは だれと 東京[とうきょう]ドームへ 行[い]きますか。",
              promptId: "Hari ini saya pergi ke Tokyo Dome bersama siapa?",
              options: [
                "ワットさん",
                "ミラーさん",
                "ミラーさんと ワットさん",
                "ひとりで行[い]きます"
              ],
              optionsId: [
                "Pak Watt",
                "Pak Miller",
                "Pak Miller dan Pak Watt",
                "Pergi sendirian"
              ],
              answer: 0,
              quickAnswer: "Pak Watt (ワットさん) — tertulis pada kalimat ke-7.",
              explain: "Kalimat ketujuh berbunyi: 「ワットさんは きょう 仕事が ありませんから、わたしと いっしょに 東京ドームへ 行きます」.",
              optionExplains: [
                "ワットさん benar: Pak Watt tidak ada kerja hari ini sehingga pergi bersama penulis.",
                "ミラーさん salah: Pak Miller tidak disebutkan pergi ke Tokyo Dome.",
                "ミラーさんと ワットさん salah: hanya Pak Watt yang ikut pergi ke Tokyo Dome.",
                "ひとりで行[い]きます salah: penulis pergi bersama Pak Watt."
              ]
            },
            {
              id: "d9_s3_4",
              prompt: "どうして きょうは お酒[さけ]を 飲[の]みませんか。",
              promptId: "Mengapa hari ini tidak minum minuman beralkohol?",
              options: [
                "お酒[さけ]が きらいですから",
                "野球[やきゅう]の チケットが ありませんから",
                "きょう 仕事[しごと]が ありますから",
                "あした 朝[あさ] 7時[じ]に 会社[かいしゃ]へ 行[い]きますから"
              ],
              optionsId: [
                "Karena benci minuman beralkohol",
                "Karena tidak ada tiket bisbol",
                "Karena hari ini ada pekerjaan",
                "Karena besok pagi pukul 7 pergi ke kantor"
              ],
              answer: 3,
              quickAnswer: "Karena besok pagi pukul 7 pergi ke kantor (あした 朝[あさ] 7時[じ]に 会社[かいしゃ]へ 行[い]きますから).",
              explain: "Kalimat kedelapan menyatakan alasannya: 「あしたは 朝 7時に 会社へ 行きますから、きょうは お酒を 飲みません」.",
              optionExplains: [
                "お酒[さけ]が きらいですから salah: tidak disebutkan membenci alkohol.",
                "野球[やきゅう]の チケットが ありませんから salah: penulis justru punya tiket bisbol (kalimat ke-6).",
                "きょう 仕事[しごと]が ありますから salah: bukan pekerjaan hari ini, melainkan jadwal masuk kantor besok pagi pukul 7.",
                "あした 朝[あさ] 7時[じ]に 会社[かいしゃ]へ 行[い]きますから benar: sesuai alasan langsung pada kalimat terakhir."
              ]
            }
          ]
        }
      ]
    },
    "10": {
      bab: 10,
      title: "わたしの 部屋[へや]と 町[まち] (Kamarku dan Kotaku)",
      grammarFocus: "あります・います / Kata posisi (上[うえ]・下[した]・前[まえ]・間[あいだ]・中[なか]・近[ちか]く) / N1 や N2 など",
      passage: [
        {
          jp: "わたしの うちは 駅[えき]の 近[ちか]くに あります。",
          id: "Rumah saya ada di dekat stasiun."
        },
        {
          jp: "駅[えき]の 前[まえ]に 大[おお]きい スーパーが あります。",
          id: "Di depan stasiun ada supermarket yang besar."
        },
        {
          jp: "スーパーと 銀行[ぎんこう]の 間[あいだ]に 本屋[ほんや]と 喫茶店[きっさてん]が あります。",
          id: "Di antara supermarket dan bank ada toko buku dan kafe."
        },
        {
          jp: "わたしの 部屋[へや]に ベッドや テーブルなどが あります。",
          id: "Di kamar saya ada tempat tidur, meja makan, dan lain-lain."
        },
        {
          jp: "テーブルの 上[うえ]に パソコンと 日本語[にほんご]の 辞書[じしょ]が あります。",
          id: "Di atas meja makan ada komputer dan kamus bahasa Jepang."
        },
        {
          jp: "テーブルの 下[した]に 小[ちい]さい 箱[はこ]が あります。箱[はこ]の 中[なか]に 電池[でんち]や かぎなどが あります。",
          id: "Di bawah meja makan ada kotak kecil. Di dalam kotak ada baterai, kunci, dan lain-lain."
        },
        {
          jp: "いま、ベッドの 上[うえ]に わたしの ねこが います。",
          id: "Sekarang, di atas tempat tidur ada kucing saya."
        },
        {
          jp: "庭[にわ]の 木[き]の 下[した]に いぬも います。",
          id: "Di bawah pohon di halaman ada anjing juga."
        }
      ],
      questions: [
        {
          id: "d10_1",
          prompt: "本屋[ほんや]と 喫茶店[きっさてん]は どこに ありますか。",
          promptId: "Di mana letak toko buku dan kafe?",
          options: [
            "駅[えき]の 前[まえ]に あります",
            "スーパーと 銀行[ぎんこう]の 間[あいだ]に あります",
            "うちの 隣[となり]に あります",
            "庭[にわ]の 近[ちか]くに あります"
          ],
          optionsId: [
            "Ada di depan stasiun",
            "Ada di antara supermarket dan bank",
            "Ada di sebelah rumah",
            "Ada di dekat halaman"
          ],
          answer: 1,
          quickAnswer: "Di antara supermarket dan bank (スーパーと 銀行[ぎんこう]の 間[あいだ]に あります).",
          explain: "Kalimat ketiga berbunyi: 「スーパーと 銀行の 間に 本屋と 喫茶店が あります」. Kata 間[あいだ] berarti 'di antara'.",
          optionExplains: [
            "駅[えき]の 前[まえ]に あります salah: yang ada di depan stasiun adalah supermarket besar.",
            "スーパーと 銀行[ぎんこう]の 間[あいだ]に あります benar: sesuai persis dengan kalimat ketiga.",
            "うちの 隣[となり]に あります salah: sebelah rumah tidak disebutkan dalam bacaan.",
            "庭[にわ]の 近[ちか]くに あります salah: toko buku dan kafe bukan di dekat halaman."
          ]
        },
        {
          id: "d10_2",
          prompt: "箱[はこ]の 中[なか]に 何[なに]が ありますか。",
          promptId: "Di dalam kotak ada apa?",
          options: [
            "電池[でんち]や かぎなど",
            "パソコンと 辞書[じしょ]",
            "ベッドや テーブルなど",
            "ねこや いぬなど"
          ],
          optionsId: [
            "Baterai, kunci, dan lain-lain",
            "Komputer dan kamus",
            "Tempat tidur, meja makan, dan lain-lain",
            "Kucing, anjing, dan lain-lain"
          ],
          answer: 0,
          quickAnswer: "Baterai, kunci, dan lain-lain (電池[でんち]や かぎなど) — pola ～や～など menyebut sebagian contoh benda.",
          explain: "Kalimat keenam menyebutkan: 「箱の 中に 電池や かぎなどが あります」. Partikel 中[なか] berarti 'di dalam'.",
          optionExplains: [
            "電池[でんち]や かぎなど benar: sesuai dengan isi kalimat keenam.",
            "パソコンと 辞書[じしょ] salah: komputer dan kamus ada di atas meja (テーブルの 上), bukan di dalam kotak.",
            "ベッドや テーブルなど salah: tempat tidur dan meja makan adalah perabot di dalam kamar.",
            "ねこや いぬなど salah: hewan menggunakan います, dan mereka ada di atas tempat tidur dan di bawah pohon."
          ]
        },
        {
          id: "d10_3",
          prompt: "いま、ねこは どこに いますか。",
          promptId: "Sekarang, kucing berada di mana?",
          options: [
            "テーブルの 下[した]に います",
            "箱[はこ]の 中[なか]に います",
            "ベッドの 上[うえ]に います",
            "木[き]の 下[した]に います"
          ],
          optionsId: [
            "Ada di bawah meja makan",
            "Ada di dalam kotak",
            "Ada di atas tempat tidur",
            "Ada di bawah pohon"
          ],
          answer: 2,
          quickAnswer: "Di atas tempat tidur (ベッドの 上[うえ]に います) — makhluk hidup wajib memakai います.",
          explain: "Kalimat ketujuh berbunyi: 「いま、ベッドの 上に わたしの ねこが います」. Karena kucing adalah makhluk hidup, kata kerjanya います.",
          optionExplains: [
            "テーブルの 下[した]に います salah: di bawah meja makan ada kotak kecil.",
            "箱[はこ]の 中[なか]に います salah: di dalam kotak ada baterai dan kunci.",
            "ベッドの 上[うえ]に います benar: sesuai kalimat ketujuh.",
            "木[き]の 下[した]に います salah: yang berada di bawah pohon adalah anjing (いぬ)."
          ]
        },
        {
          id: "d10_4",
          prompt: "庭[にわ]の 木[き]の 下[した]に 何[なに]が いますか。",
          promptId: "Di bawah pohon di halaman ada apa?",
          options: [
            "ねこが います",
            "男[おとこ]の 子[こ]が います",
            "女[おんな]の 人[ひと]が います",
            "いぬが います"
          ],
          optionsId: [
            "Ada kucing",
            "Ada anak laki-laki",
            "Ada orang perempuan",
            "Ada anjing"
          ],
          answer: 3,
          quickAnswer: "Ada anjing (いぬが います) — sesuai kalimat terakhir bacaan.",
          explain: "Kalimat kedelapan berbunyi: 「庭の 木の 下に いぬも います」. Anjing adalah hewan, sehingga memakai います.",
          optionExplains: [
            "ねこが います salah: kucing ada di atas tempat tidur di dalam kamar.",
            "男[おとこ]の 子[こ]が います salah: anak laki-laki tidak disebutkan dalam bacaan.",
            "女[おんな]の 人[ひと]が います salah: orang perempuan tidak disebutkan dalam bacaan.",
            "いぬが います benar: sesuai persis dengan kalimat terakhir 「庭の 木の 下に いぬも います」."
          ]
        }
      ],
      extraSessions: [
        {
          session: 2,
          label: "Situasi Sehari-hari / Kerja",
          title: "会社[かいしゃ]の 事務所[じむしょ]と 会議室[かいぎしつ] (Kantor dan Ruang Rapat)",
          grammarFocus: "あります・います / Kata posisi (上・下・隣・中・外・うしろ) / N1 や N2 など",
          passage: [
            {
              jp: "わたしの 会社[かいしゃ]は 桜[さくら]ビルの 3階[かい]に あります。",
              id: "Kantor saya berada di lantai 3 Gedung Sakura."
            },
            {
              jp: "一階[いっかい]に 喫茶店[きっさてん]や 郵便局[ゆうびんきょく]などが あります。",
              id: "Di lantai 1 ada kafe, kantor pos, dan lain-lain."
            },
            {
              jp: "事務所[じむしょ]の 隣[となり]に 小[ちい]さい 会議室[かいぎしつ]が あります。",
              id: "Di sebelah ruang kantor ada ruang rapat kecil."
            },
            {
              jp: "会議室[かいぎしつ]の 中[なか]に 大[おお]きい テーブルが あります。",
              id: "Di dalam ruang rapat ada meja besar."
            },
            {
              jp: "テーブルの 上[うえ]に ノートや ペンなどが あります。",
              id: "Di atas meja ada buku catatan, pulpen, dan lain-lain."
            },
            {
              jp: "ドアの うしろに 棚[たな]が あります。棚[たな]の 上[うえ]に 辞書[じしょ]が あります。",
              id: "Di belakang pintu ada rak. Di atas rak ada kamus."
            },
            {
              jp: "いま、会議室[かいぎしつ]の 中[なか]に 山田[やまだ]さんと 女[おんな]の 人[ひと]が います。",
              id: "Sekarang, di dalam ruang rapat ada Pak Yamada dan seorang perempuan."
            },
            {
              jp: "男[おとこ]の 人[ひと]は 会議室[かいぎしつ]の 外[そと]に います。",
              id: "Seorang laki-laki berada di luar ruang rapat."
            }
          ],
          questions: [
            {
              id: "d10_s2_1",
              prompt: "一階[いっかい]に 何[なに]が ありますか。",
              promptId: "Di lantai 1 ada apa?",
              options: [
                "喫茶店[きっさてん]や 郵便局[ゆうびんきょく]など",
                "事務所[じむしょ]と 会議室[かいぎしつ]",
                "大[おお]きい テーブルと 棚[たな]",
                "ノートや ペンなど"
              ],
              optionsId: [
                "Kafe, kantor pos, dan lain-lain",
                "Ruang kantor dan ruang rapat",
                "Meja besar dan rak",
                "Buku catatan, pulpen, dan lain-lain"
              ],
              answer: 0,
              quickAnswer: "Kafe, kantor pos, dan lain-lain (喫茶店[きっさてん]や 郵便局[ゆうびんきょく]など) — di lantai 1 gedung.",
              explain: "Kalimat kedua menyatakan: 「一階に 喫茶店や 郵便局などが あります」. Ruang kantor berada di lantai 3.",
              optionExplains: [
                "喫茶店[きっさてん]や 郵便局[ゆうびんきょく]など benar: sesuai persis dengan kalimat kedua.",
                "事務所[じむしょ]と 会議室[かいぎしつ] salah: kantor dan ruang rapat berada di lantai 3.",
                "大[おお]きい テーブルと 棚[たな] salah: meja dan rak ada di dalam ruang rapat.",
                "ノートや ペンなど salah: buku catatan dan pulpen ada di atas meja di ruang rapat."
              ]
            },
            {
              id: "d10_s2_2",
              prompt: "会議室[かいぎしつ]は どこに ありますか。",
              promptId: "Di mana letak ruang rapat?",
              options: [
                "一階[いっかい]に あります",
                "ドアの うしろに あります",
                "郵便局[ゆうびんきょく]の 隣[となり]に あります",
                "事務所[じむしょ]の 隣[となり]に あります"
              ],
              optionsId: [
                "Ada di lantai 1",
                "Ada di belakang pintu",
                "Ada di sebelah kantor pos",
                "Ada di sebelah ruang kantor"
              ],
              answer: 3,
              quickAnswer: "Di sebelah ruang kantor (事務所[じむしょ]の 隣[となり]に あります).",
              explain: "Kalimat ketiga berbunyi: 「事務所の 隣に 小さい 会議室が あります」.",
              optionExplains: [
                "一階[いっかい]に あります salah: yang ada di lantai 1 adalah kafe dan kantor pos.",
                "ドアの うしろに あります salah: yang ada di belakang pintu adalah rak (棚).",
                "郵便局[ゆうびんきょく]の 隣[となり]に あります salah: kantor pos ada di lantai 1, bukan di sebelah ruang rapat.",
                "事務所[じむしょ]の 隣[となり]に あります benar: sesuai persis dengan kalimat ketiga."
              ]
            },
            {
              id: "d10_s2_3",
              prompt: "辞書[じしょ]は どこに ありますか。",
              promptId: "Di mana letak kamus?",
              options: [
                "テーブルの 上[うえ]に あります",
                "棚[たな]の 上[うえ]に あります",
                "テーブルの 下[した]に あります",
                "ドアの 前[まえ]に あります"
              ],
              optionsId: [
                "Ada di atas meja",
                "Ada di atas rak",
                "Ada di bawah meja",
                "Ada di depan pintu"
              ],
              answer: 1,
              quickAnswer: "Di atas rak (棚[たな]の 上[うえ]に あります) — bukan di atas meja.",
              explain: "Kalimat keenam berbunyi: 「ドアの うしろに 棚が あります。棚の 上に 辞書が あります」. Di atas meja hanya ada buku catatan dan pulpen.",
              optionExplains: [
                "テーブルの 上[うえ]に あります salah: di atas meja ada buku catatan dan pulpen.",
                "棚[たな]の 上[うえ]に あります benar: sesuai kalimat keenam.",
                "テーブルの 下[した]に あります salah: bawah meja tidak disebutkan dalam bacaan.",
                "ドアの 前[まえ]に あります salah: rak berada di belakang pintu (ドアの うしろ)."
              ]
            },
            {
              id: "d10_s2_4",
              prompt: "いま、会議室[かいぎしつ]の 中[なか]に だれが いますか。",
              promptId: "Sekarang, siapa yang berada di dalam ruang rapat?",
              options: [
                "男[おとこ]の 人[ひと]",
                "山田[やまだ]さんと 男[おとこ]の 人[ひと]",
                "山田[やまだ]さんと 女[おんな]の 人[ひと]",
                "だれも いません"
              ],
              optionsId: [
                "Seorang laki-laki",
                "Pak Yamada dan seorang laki-laki",
                "Pak Yamada dan seorang perempuan",
                "Tidak ada siapa pun"
              ],
              answer: 2,
              quickAnswer: "Pak Yamada dan seorang perempuan (山田[やまだ]さんと 女[おんな]の 人[ひと]) — orang laki-laki berada di luar.",
              explain: "Kalimat ketujuh menyebut Pak Yamada dan seorang perempuan ada di dalam ruang rapat, sedangkan kalimat kedelapan menyebut laki-laki ada di luar (外).",
              optionExplains: [
                "男[おとこ]の 人[ひと] salah: laki-laki berada di luar ruang rapat (会議室の 外).",
                "山田[やまだ]さんと 男[おとこ]の 人[ひと] salah: laki-laki ada di luar, bukan di dalam.",
                "山田[やまだ]さんと 女[おんな]の 人[ひと] benar: sesuai persis dengan kalimat ketujuh.",
                "だれも いません salah: di dalam ada Pak Yamada dan seorang perempuan."
              ]
            }
          ]
        },
        {
          session: 3,
          label: "Tantangan Gaya Ujian",
          title: "駅[えき]の 近[ちか]くと 部屋[へや]の 中[なか] (Di Dekat Stasiun dan Di Dalam Kamar)",
          grammarFocus: "あります・います / Relasi posisi berantai (左・右・前・うしろ・間・外・中) / ～や～など",
          passage: [
            {
              jp: "駅[えき]の 前[まえ]に 大[おお]きい デパートが あります。",
              id: "Di depan stasiun ada department store yang besar."
            },
            {
              jp: "デパートの 右[みぎ]に 銀行[ぎんこう]が あります。左[ひだり]に 本屋[ほんや]が あります。",
              id: "Di sebelah kanan department store ada bank. Di sebelah kirinya ada toko buku."
            },
            {
              jp: "銀行[ぎんこう]と 郵便局[ゆうびんきょく]の 間[あいだ]に バス乗[の]り場[ば]が あります。",
              id: "Di antara bank dan kantor pos ada halte bus."
            },
            {
              jp: "わたしの うちは 本屋[ほんや]の うしろに あります。",
              id: "Rumah saya ada di belakang toko buku."
            },
            {
              jp: "わたしの 部屋[へや]の ドアの 隣[となり]に 大[おお]きい 冷蔵庫[れいぞうこ]が あります。",
              id: "Di sebelah pintu kamar saya ada kulkas yang besar."
            },
            {
              jp: "冷蔵庫[れいぞうこ]の 上[うえ]に 小[ちい]さい 箱[はこ]が あります。箱[はこ]の 中[なか]に 電池[でんち]や フィルムなどが あります。",
              id: "Di atas kulkas ada kotak kecil. Di dalam kotak ada baterai, film kamera, dan lain-lain."
            },
            {
              jp: "冷蔵庫[れいぞうこ]の 中[なか]に リンゴや 牛乳[ぎゅうにゅう]などが あります。",
              id: "Di dalam kulkas ada apel, susu, dan lain-lain."
            },
            {
              jp: "いま、うちの 外[そと]に 男[おとこ]の 子[こ]と 犬[いぬ]が います。女[おんな]の 子[こ]は 部屋[へや]の 中[なか]に います。",
              id: "Sekarang, di luar rumah ada anak laki-laki dan anjing. Anak perempuan ada di dalam kamar."
            }
          ],
          questions: [
            {
              id: "d10_s3_1",
              prompt: "デパートは どこに ありますか。",
              promptId: "Di mana letak department store?",
              options: [
                "本屋[ほんや]と 銀行[ぎんこう]の 間[あいだ]に あります",
                "銀行[ぎんこう]と 郵便局[ゆうびんきょく]の 間[あいだ]に あります",
                "本屋[ほんや]の うしろに あります",
                "駅[えき]の うしろに あります"
              ],
              optionsId: [
                "Ada di antara toko buku dan bank",
                "Ada di antara bank dan kantor pos",
                "Ada di belakang toko buku",
                "Ada di belakang stasiun"
              ],
              answer: 0,
              quickAnswer: "Di antara toko buku dan bank (本屋[ほんや]と 銀行[ぎんこう]の 間[あいだ]に あります) — di kanan ada bank, di kiri ada toko buku.",
              explain: "Kalimat kedua menyatakan di kanan department store ada bank dan di kirinya ada toko buku. Artinya, posisi department store berada di antara toko buku dan bank.",
              optionExplains: [
                "本屋[ほんや]と 銀行[ぎんこう]の 間[あいだ]に あります benar: simpulan logis dari kanan = bank, kiri = toko buku.",
                "銀行[ぎんこう]と 郵便局[ゆうびんきょく]の 間[あいだ]に あります salah: yang ada di antara bank dan kantor pos adalah halte bus.",
                "本屋[ほんや]の うしろに あります salah: yang ada di belakang toko buku adalah rumah penulis.",
                "駅[えき]の うしろに あります salah: department store berada di depan stasiun (駅の前)."
              ]
            },
            {
              id: "d10_s3_2",
              prompt: "わたしの うちは どこに ありますか。",
              promptId: "Di mana letak rumah saya?",
              options: [
                "銀行[ぎんこう]の うしろに あります",
                "デパートの 左[ひだり]に あります",
                "本屋[ほんや]の うしろに あります",
                "郵便局[ゆうびんきょく]の 隣[となり]に あります"
              ],
              optionsId: [
                "Ada di belakang bank",
                "Ada di sebelah kiri department store",
                "Ada di belakang toko buku",
                "Ada di sebelah kantor pos"
              ],
              answer: 2,
              quickAnswer: "Di belakang toko buku (本屋[ほんや]の うしろに あります) — tertulis pada kalimat ke-4.",
              explain: "Kalimat keempat berbunyi: 「わたしの うちは 本屋の うしろに あります」.",
              optionExplains: [
                "銀行[ぎんこう]の うしろに あります salah: tidak disebutkan ada di belakang bank.",
                "デパートの 左[ひだり]に あります salah: yang berada di sebelah kiri department store adalah toko buku.",
                "本屋[ほんや]の うしろに あります benar: sesuai persis dengan kalimat keempat.",
                "郵便局[ゆうびんきょく]の 隣[となり]に あります salah: tidak disebutkan di sebelah kantor pos."
              ]
            },
            {
              id: "d10_s3_3",
              prompt: "電池[でんち]は どこに ありますか。",
              promptId: "Di mana letak baterai?",
              options: [
                "冷蔵庫[れいぞうこ]の 中[なか]に あります",
                "箱[はこ]の 中[なか]に あります",
                "ドアの うしろに あります",
                "テーブルの 下[した]に あります"
              ],
              optionsId: [
                "Ada di dalam kulkas",
                "Ada di dalam kotak",
                "Ada di belakang pintu",
                "Ada di bawah meja"
              ],
              answer: 1,
              quickAnswer: "Di dalam kotak (箱[はこ]の 中[なか]に あります) — kotak kecil itu ada di atas kulkas.",
              explain: "Kalimat keenam menjelaskan bahwa kotak kecil ada di atas kulkas, dan di dalam kotak (箱の 中) terdapat baterai dan film kamera. Di dalam kulkas hanya ada apel dan susu.",
              optionExplains: [
                "冷蔵庫[れいぞうこ]の 中[なか]に あります salah: di dalam kulkas ada apel dan susu, sedangkan baterai ada di dalam kotak di atas kulkas.",
                "箱[はこ]の 中[なか]に あります benar: sesuai kalimat keenam 「箱の 中に 電池や フィルムなどが あります」.",
                "ドアの うしろに あります salah: kulkas berada di sebelah pintu, bukan baterai di belakang pintu.",
                "テーブルの 下[した]に あります salah: meja tidak disebutkan dalam bacaan ini."
              ]
            },
            {
              id: "d10_s3_4",
              prompt: "いま、部屋[へや]の 中[なか]に だれが いますか。",
              promptId: "Sekarang, siapa yang berada di dalam kamar?",
              options: [
                "男[おとこ]の 子[こ]",
                "男[おとこ]の 子[こ]と 犬[いぬ]",
                "女[おんな]の 子[こ]と 犬[いぬ]",
                "女[おんな]の 子[こ]"
              ],
              optionsId: [
                "Anak laki-laki",
                "Anak laki-laki dan anjing",
                "Anak perempuan dan anjing",
                "Anak perempuan"
              ],
              answer: 3,
              quickAnswer: "Anak perempuan (女[おんな]の 子[こ]) — anak laki-laki dan anjing ada di luar rumah.",
              explain: "Kalimat terakhir menyatakan: 「いま、うちの 外に 男の 子と 犬が います。女の 子は 部屋の 中に います」.",
              optionExplains: [
                "男[おとこ]の 子[こ] salah: anak laki-laki ada di luar rumah (うちの 外).",
                "男[おとこ]の 子[こ]と 犬[いぬ] salah: keduanya berada di luar rumah.",
                "女[おんな]の 子[こ]と 犬[いぬ] salah: anjing berada di luar rumah bersama anak laki-laki.",
                "女[おんな]の 子[こ] benar: anak perempuan berada di dalam kamar."
              ]
            }
          ]
        }
      ]
    }
  });
})();
