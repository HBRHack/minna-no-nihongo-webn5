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
      ]
    }
  });
})();
