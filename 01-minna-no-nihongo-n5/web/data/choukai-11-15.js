/* DATA CHOUKAI (聴解 / UJI DENGAR) MINNA NO NIHONGO N5 BAB 11–15 */
(function () {
  window.MNN_CHOUKAI = window.MNN_CHOUKAI || {};

  window.MNN_CHOUKAI["11"] = {
    bab: 11,
    title: "Bilangan, Durasi Waktu, & ～だけ",
    grammarFocus: "Bilangan (～つ・～人・～まい・～だい・～回), durasi (～時間・～週間・～か月・～年), どのくらいかかりますか, ～だけ",
    questions: [
      {
        id: "ch11_1",
        mondaiType: "task",
        mondaiLabel: "Mondai 1: Pemahaman Tugas (課題理解)",
        situation: "Di toko buah dan alat tulis, seorang pembeli memesan beberapa barang kepada petugas toko.",
        audioLines: [
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "すみません。この りんごを 四[よっ]つと、みかんを 五[いつ]つ ください。",
            id: "Permisi. Tolong apel ini 4 buah dan jeruk 5 buah."
          },
          {
            speaker: "店員[てんいん]",
            gender: "female",
            slot: 1,
            jp: "はい。りんごが 四[よっ]つと みかんが 五[いつ]つですね。全部[ぜんぶ]で 九[ここの]つですね。",
            id: "Baik. Apel 4 buah dan jeruk 5 buah ya. Semuanya jadi 9 buah ya."
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "あ、すみません。りんごは 三[みっ]つだけ ください。それから、この 絵[え]はがきも 2枚[まい] お願[ねが]いします。",
            id: "Oh, maaf. Apelnya 3 buah saja. Lalu, tolong kartu pos bergambar ini juga 2 lembar."
          },
          {
            speaker: "店員[てんいん]",
            gender: "female",
            slot: 1,
            jp: "かしこまりました。りんごが 三[みっ]つ、みかんが 五[いつ]つ、絵[え]はがきが 2枚[まい]ですね。",
            id: "Baik, dimengerti. Apel 3 buah, jeruk 5 buah, dan kartu pos bergambar 2 lembar ya."
          }
        ],
        prompt: "男[おとこ]の 人[ひと]は 何[なに]を 買[か]いますか。",
        promptId: "Apa yang dibeli oleh laki-laki tersebut?",
        options: [
          "りんごを 四[よっ]つと みかんを 五[いつ]つと 絵[え]はがきを 2枚[まい]",
          "りんごを 三[みっ]つと みかんを 五[いつ]つと 絵[え]はがきを 2枚[まい]",
          "りんごを 三[みっ]つと みかんを 四[よっ]つと 絵[え]はがきを 2枚[まい]",
          "りんごを 四[よっ]つと みかんを 五[いつ]つだけ"
        ],
        optionsId: [
          "Apel 4 buah, jeruk 5 buah, dan kartu pos 2 lembar",
          "Apel 3 buah, jeruk 5 buah, dan kartu pos 2 lembar",
          "Apel 3 buah, jeruk 4 buah, dan kartu pos 2 lembar",
          "Hanya apel 4 buah dan jeruk 5 buah"
        ],
        answer: 1,
        quickAnswer: "Pesanan akhir: りんご 三つ (3 buah), みかん 五つ (5 buah), dan 絵はがき 2枚 (2 lembar).",
        explain: "Pembeli awalnya meminta 4 buah apel (四つ) dan 5 buah jeruk (五つ), tetapi kemudian mengubahnya menjadi 3 buah apel saja (三つだけ) ditambah 2 lembar kartu pos (絵はがきも 2枚). Petugas mengonfirmasi ulang jumlah final tersebut di kalimat terakhir.",
        optionExplains: [
          "Salah: 4 buah apel (四つ) adalah pesanan awal sebelum diubah menjadi 3 buah saja (三つだけ).",
          "Benar: sesuai konfirmasi akhir petugas, yaitu apel 3 buah (三つ), jeruk 5 buah (五つ), dan kartu pos 2 lembar (2枚).",
          "Salah: jumlah jeruknya tetap 5 buah (五つ), bukan 4 buah (四つ).",
          "Salah: melupakan perubahan apel menjadi 3 buah serta tambahan 2 lembar kartu pos."
        ]
      },
      {
        id: "ch11_2",
        mondaiType: "point",
        mondaiLabel: "Mondai 2: Pemahaman Poin (ポイント理解)",
        situation: "Dua rekan kantor membicarakan waktu tempuh dari Osaka ke Tokyo dengan shinkansen dan pesawat.",
        audioLines: [
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "ミラーさん、大阪[おおさか]から 東京[とうきょう]まで 新幹線[しんかんせん]で どのくらい かかりますか。",
            id: "Pak Miller, dari Osaka ke Tokyo naik shinkansen memakan waktu berapa lama?"
          },
          {
            speaker: "ミラー",
            gender: "male",
            slot: 1,
            jp: "2時間半[じかんはん]ぐらい かかります。",
            id: "Memakan waktu sekitar 2 setengah jam."
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "飛行機[ひこうき]は どうですか。",
            id: "Kalau pesawat bagaimana?"
          },
          {
            speaker: "ミラー",
            gender: "male",
            slot: 1,
            jp: "飛行機[ひこうき]は 1時間[じかん]15分[ふん]ぐらいです。でも、空港[くうこう]から 会社[かいしゃ]まで バスで 1時間[じかん]ぐらい かかります。",
            id: "Pesawat sekitar 1 jam 15 menit. Tetapi, dari bandara sampai perusahaan naik bus memakan waktu sekitar 1 jam."
          }
        ],
        prompt: "飛行機[ひこうき]と バスで 大阪[おおさか]から 会社[かいしゃ]まで どのくらい かかりますか。",
        promptId: "Berapa lama waktu tempuh dari Osaka sampai ke perusahaan naik pesawat dan bus?",
        options: [
          "1時間[じかん]15分[ふん]ぐらいです。",
          "2時間半[じかんはん]ぐらいです。",
          "2時間[じかん]15分[ふん]ぐらいです。",
          "3時間[じかん]15分[ふん]ぐらいです。"
        ],
        optionsId: [
          "Sekitar 1 jam 15 menit.",
          "Sekitar 2 setengah jam.",
          "Sekitar 2 jam 15 menit.",
          "Sekitar 3 jam 15 menit."
        ],
        answer: 2,
        quickAnswer: "Pesawat 1時間15分 + bus 1時間 = sekitar 2時間15分.",
        explain: "Naik pesawat dari Osaka ke bandara Tokyo memakan waktu 1 jam 15 menit (1時間15分), lalu naik bus dari bandara ke perusahaan memakan waktu 1 jam (1時間). Totalnya adalah 2 jam 15 menit (2時間15分ぐらい).",
        optionExplains: [
          "Salah: 1 jam 15 menit hanya waktu penerbangan pesawat, belum termasuk bus ke perusahaan.",
          "Salah: 2 setengah jam (2時間半) adalah waktu tempuh naik shinkansen, bukan pesawat dan bus.",
          "Benar: 1 jam 15 menit (pesawat) ditambah 1 jam (bus) sama dengan sekitar 2 jam 15 menit.",
          "Salah: penjumlahannya berlebih 1 jam dari total waktu yang disebutkan."
        ]
      },
      {
        id: "ch11_3",
        mondaiType: "quick_response",
        mondaiLabel: "Mondai 3: Respons Cepat (即時応答)",
        situation: "Seorang teman menanyakan jumlah karyawan asing yang ada di perusahaan Pak Wang.",
        audioLines: [
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "ワンさんの 会社[かいしゃ]に 外国人[がいこくじん]の 社員[しゃいん]が 何人[なんにん] いますか。",
            id: "Di perusahaan Pak Wang ada berapa orang karyawan asing?"
          }
        ],
        prompt: "ワンさんは 何[なん]と 言[い]いますか。",
        promptId: "Apa yang dikatakan oleh Pak Wang?",
        options: [
          "4人[よにん] います。みんな インドネシア人[じん]です。",
          "4台[よんだい] あります。",
          "4週間[よんしゅうかん] かかります。",
          "4回[よんかい] 行[い]きました。"
        ],
        optionsId: [
          "Ada 4 orang. Semuanya orang Indonesia.",
          "Ada 4 unit.",
          "Memakan waktu 4 minggu.",
          "Sudah pergi 4 kali."
        ],
        answer: 0,
        quickAnswer: "Pertanyaan 何人 いますか (berapa orang) dijawab dengan satuan ～人 (4人 = よにん).",
        explain: "Kata tanya 何人 (なんにん) menanyakan jumlah orang. Satuan untuk orang adalah ～人, dengan pengecualian bacaan 4 orang yaitu よにん (bukan よんにん), serta memakai kata kerja います untuk makhluk hidup.",
        optionExplains: [
          "Benar: menjawab jumlah orang menggunakan 4人 (よにん) dan kata kerja keberadaan います.",
          "Salah: ～台 (だい) dipakai untuk mesin atau kendaraan dan memakai あります, bukan untuk orang.",
          "Salah: ～週間 (しゅうかん) menyatakan durasi minggu, bukan jumlah orang.",
          "Salah: ～回 (かい) menyatakan frekuensi (berapa kali), bukan jumlah orang."
        ]
      },
      {
        id: "ch11_4",
        mondaiType: "nuance",
        mondaiLabel: "Mondai 4: Nuansa & Pemahaman Utuh (発話表現・意図)",
        situation: "Ibu Sato bercerita tentang jadwal kerja, hari libur, dan frekuensi bermain tenisnya.",
        audioLines: [
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "佐藤[さとう]さん、毎日[まいにち] テニスを しますか。",
            id: "Bu Sato, apakah setiap hari bermain tenis?"
          },
          {
            speaker: "佐藤[さとう]",
            gender: "female",
            slot: 1,
            jp: "いいえ。仕事[しごと]が 忙[いそが]しいですから、1週間[しゅうかん]に 1回[いっかい]、日曜日[にちようび]だけ テニスを します。",
            id: "Tidak. Karena pekerjaan sibuk, dalam seminggu 1 kali, hanya hari Minggu saja saya bermain tenis."
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "そうですか。土曜日[どようび]も 休[やす]みですか。",
            id: "Begitu ya. Hari Sabtu juga libur?"
          },
          {
            speaker: "佐藤[さとう]",
            gender: "female",
            slot: 1,
            jp: "いいえ、休[やす]みは 日曜日[にちようび]だけです。土曜日[どようび]は 午前[ごぜん]だけ 仕事[しごと]を します。",
            id: "Tidak, liburnya hanya hari Minggu saja. Hari Sabtu bekerja pada pagi hari saja."
          }
        ],
        prompt: "佐藤[さとう]さんの 話[はなし]で 正[ただ]しいのは どれですか。",
        promptId: "Manakah pernyataan yang benar tentang cerita Bu Sato?",
        options: [
          "日曜日[にちようび]と 土曜日[どようび]に テニスを します。",
          "土曜日[どようび]は 1日[いちにち] 休[やす]みです。",
          "1週間[しゅうかん]に 2回[にかい] テニスを します。",
          "休[やす]みは 日曜日[にちようび]だけです。日曜日[にちようび]に テニスを します。"
        ],
        optionsId: [
          "Bermain tenis pada hari Minggu dan Sabtu.",
          "Hari Sabtu libur seharian.",
          "Bermain tenis 2 kali dalam seminggu.",
          "Liburnya hanya hari Minggu saja. Pada hari Minggu bermain tenis."
        ],
        answer: 3,
        quickAnswer: "だけ berarti 'hanya': 休みは 日曜日だけ (libur hanya Minggu), 日曜日だけ テニスをします.",
        explain: "Partikel だけ berarti 'hanya/saja'. Bu Sato menjelaskan bahwa ia hanya bermain tenis 1 kali seminggu pada hari Minggu saja (日曜日だけ), liburnya hanya hari Minggu (日曜日だけ), dan pada hari Sabtu ia masih bekerja pada pagi hari saja (午前だけ).",
        optionExplains: [
          "Salah: ia hanya bermain tenis di hari Minggu, bukan hari Sabtu.",
          "Salah: hari Sabtu ia tidak libur penuh karena masih bekerja pada pagi hari (午前だけ).",
          "Salah: frekuensinya adalah 1 kali seminggu (1週間に 1回), bukan 2 kali.",
          "Benar: sesuai dengan kedua pernyataan Bu Sato mengenai penggunaan だけ pada hari Minggu."
        ]
      }
    ]
  };

  window.MNN_CHOUKAI["12"] = {
    bab: 12,
    title: "Bentuk Lampau Kata Sifat & Perbandingan",
    grammarFocus: "Lampau kata benda & kata sifat (～でした・～かったです), perbandingan (～より～ほうが, どちらが, いちばん)",
    questions: [
      {
        id: "ch12_1",
        mondaiType: "task",
        mondaiLabel: "Mondai 1: Pemahaman Tugas (課題理解)",
        situation: "Dua teman membicarakan kesan perjalanan minggu lalu ke Kyoto dan Nara.",
        audioLines: [
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "先週[せんしゅう] 京都[きょうと]と 奈良[なら]へ 行[い]きましたね。どうでしたか。",
            id: "Minggu lalu kamu pergi ke Kyoto dan Nara ya. Bagaimana kesannya?"
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 1,
            jp: "どちらも とても 静[しず]かでした。天気[てんき]も よかったです。",
            id: "Dua-duanya sangat tenang. Cuacanya juga bagus."
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "京都[きょうと]と 奈良[なら]と どちらが おもしろかったですか。",
            id: "Antara Kyoto dan Nara, mana yang lebih menarik?"
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 1,
            jp: "奈良[なら]の ほうが おもしろかったです。京都[きょうと]より 人[ひと]が 少[すく]なかったですから。",
            id: "Nara lebih menarik. Karena orangnya lebih sedikit daripada Kyoto."
          }
        ],
        prompt: "男[おとこ]の 人[ひと]の 話[はなし]で 正[ただ]しいのは どれですか。",
        promptId: "Manakah pernyataan yang sesuai dengan cerita laki-laki tersebut?",
        options: [
          "京都[きょうと]は 奈良[なら]より 静[しず]かでした。",
          "奈良[なら]は 京都[きょうと]より 人[ひと]が 多[おお]かったです。",
          "奈良[なら]の ほうが 京都[きょうと]より おもしろかったです。",
          "京都[きょうと]も 奈良[なら]も 天気[てんき]が よくなかったです。"
        ],
        optionsId: [
          "Kyoto lebih tenang daripada Nara.",
          "Nara lebih banyak orang daripada Kyoto.",
          "Nara lebih menarik daripada Kyoto.",
          "Cuaca di Kyoto maupun Nara tidak bagus."
        ],
        answer: 2,
        quickAnswer: "奈良の ほうが おもしろかったです (Nara lebih menarik) karena 京都より 人が 少なかった.",
        explain: "Pada pertanyaan perbandingan lampau どちらが おもしろかったですか, laki-laki menjawab 奈良の ほうが おもしろかったです (Nara lebih menarik) dengan alasan jumlah orang di sana lebih sedikit daripada Kyoto (京都より 人が 少なかった).",
        optionExplains: [
          "Salah: ia mengatakan keduanya sama-sama tenang (どちらも とても 静かでした), tidak membandingkan mana yang lebih tenang.",
          "Salah: justru di Nara orangnya lebih sedikit (少なかった), bukan lebih banyak.",
          "Benar: secara tegas ia menyatakan 奈良の ほうが おもしろかったです.",
          "Salah: cuacanya bagus (天気も よかったです), bukan よくなかったです."
        ]
      },
      {
        id: "ch12_2",
        mondaiType: "point",
        mondaiLabel: "Mondai 2: Pemahaman Poin (ポイント理解)",
        situation: "Percakapan tentang musim favorit Karina dalam setahun dan suhu udara kemarin.",
        audioLines: [
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "カリナさんは 1年[いちねん]で どの 季節[きせつ]が いちばん 好[す]きですか。",
            id: "Karina, dalam setahun musim mana yang paling kamu suka?"
          },
          {
            speaker: "カリナ",
            gender: "female",
            slot: 1,
            jp: "秋[あき]が いちばん 好[す]きです。春[はる]も きれいですが、秋[あき]の ほうが 涼[すず]しいですから。",
            id: "Saya paling suka musim gugur. Musim semi juga indah, tetapi musim gugur lebih sejuk."
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "そうですか。きのうは 寒[さむ]かったですね。",
            id: "Begitu ya. Kemarin dingin ya."
          },
          {
            speaker: "カリナ",
            gender: "female",
            slot: 1,
            jp: "ええ、とても 寒[さむ]かったです。おとといより 寒[さむ]かったですよ。",
            id: "Ya, sangat dingin. Lebih dingin daripada dua hari yang lalu lho."
          }
        ],
        prompt: "カリナさんは どの 季節[きせつ]が いちばん 好[す]きですか。また、きのうは どうでしたか。",
        promptId: "Musim apa yang paling disukai Karina, dan bagaimana cuaca kemarin?",
        options: [
          "秋[あき]が いちばん 好[す]きです。きのうは おとといより 寒[さむ]かったです。",
          "春[はる]が いちばん 好[す]きです。きのうは おとといより 暖[あたた]かかったです。",
          "秋[あき]が いちばん 好[す]きです。きのうは おとといより 寒[さむ]くなかったです。",
          "冬[ふゆ]が いちばん 好[す]きです。きのうは とても 涼[すず]しかったです。"
        ],
        optionsId: [
          "Paling suka musim gugur. Kemarin lebih dingin daripada dua hari yang lalu.",
          "Paling suka musim semi. Kemarin lebih hangat daripada dua hari yang lalu.",
          "Paling suka musim gugur. Kemarin tidak lebih dingin daripada dua hari yang lalu.",
          "Paling suka musim dingin. Kemarin sangat sejuk."
        ],
        answer: 0,
        quickAnswer: "Musim favorit: 秋がいちばん好き. Cuaca kemarin: おとといより 寒かったです.",
        explain: "Karina menyebutkan 秋がいちばん好きです (paling suka musim gugur) dan mengenai kemarin ia menegaskan おとといより 寒かったですよ (lebih dingin daripada dua hari yang lalu).",
        optionExplains: [
          "Benar: kedua informasi tentang musim gugur dan suhu kemarin yang lebih dingin cocok sepenuhnya.",
          "Salah: musim semi hanya disebut indah, bukan yang paling disukai, dan kemarin dingin bukan hangat.",
          "Salah: bentuk negatif lampau 寒くなかったです (tidak dingin) berlawanan dengan とても 寒かったです.",
          "Salah: musim dingin tidak disebut sebagai favorit Karina."
        ]
      },
      {
        id: "ch12_3",
        mondaiType: "quick_response",
        mondaiLabel: "Mondai 3: Respons Cepat (即時応答)",
        situation: "Seseorang menanyakan pilihan minuman favorit antara kopi dan teh hitam.",
        audioLines: [
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "コーヒーと 紅茶[こうちゃ]と どちらが 好[す]きですか。",
            id: "Antara kopi dan teh hitam, mana yang lebih kamu suka?"
          }
        ],
        prompt: "女[おんな]の 人[ひと]は 何[なん]と 答[こた]えますか。",
        promptId: "Apa jawaban perempuan tersebut?",
        options: [
          "はい、コーヒーです。",
          "コーヒーが いちばん 安[やす]かったです。",
          "いいえ、紅茶[こうちゃ]じゃありませんでした。",
          "紅茶[こうちゃ]の ほうが 好[す]きです。"
        ],
        optionsId: [
          "Ya, kopi.",
          "Kopi yang paling murah.",
          "Tidak, bukan teh hitam.",
          "Saya lebih suka teh hitam."
        ],
        answer: 3,
        quickAnswer: "Pertanyaan Aと Bと どちらが ～ですか dijawab dengan A/B の ほうが ～です.",
        explain: "Untuk membandingkan dua hal dengan pola Aと Bと どちらが ～ですか, jawabannya bukan はい/いいえ dan bukan いちばん (untuk 3 hal atau lebih), melainkan menyebutkan pilihan diikuti ～の ほうが ～です.",
        optionExplains: [
          "Salah: pertanyaan どちらが adalah pertanyaan memilih, bukan pertanyaan ya/tidak (はい).",
          "Salah: tidak menjawab tentang kesukaan, serta keliru memakai いちばん untuk 2 pilihan.",
          "Salah: pertanyaan pilihan tidak dijawab dengan いいえ dan tidak membahas bentuk lampau.",
          "Benar: menjawab pilihan dengan pola baku [Pilihan] の ほうが 好[す]きです."
        ]
      },
      {
        id: "ch12_4",
        mondaiType: "nuance",
        mondaiLabel: "Mondai 4: Nuansa & Pemahaman Utuh (発話表現・意図)",
        situation: "Dua mahasiswa membahas kesan tentang ujian bahasa Jepang kemarin.",
        audioLines: [
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "きのうの 日本語[にほんご]の 試験[しけん]は 難[むずか]しかったですか。",
            id: "Apakah ujian bahasa Jepang kemarin sulit?"
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 1,
            jp: "いいえ、あまり 難[むずか]しくなかったです。簡単[かんたん]でした。",
            id: "Tidak, tidak terlalu sulit. Mudah kok."
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "そうですか。漢字[かんじ]も 簡単[かんたん]でしたか。",
            id: "Begitu ya. Kanjinya juga mudah?"
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 1,
            jp: "漢字[かんじ]は ちょっと 多[おお]かったです。でも、問題[もんだい]は 難[むずか]しくなかったですから、大丈夫[だいじょうぶ]でした。",
            id: "Kanjinya agak banyak. Tetapi, karena soalnya tidak sulit, tidak apa-apa."
          }
        ],
        prompt: "きのうの 試験[しけん]は どうでしたか。",
        promptId: "Bagaimana ujian kemarin menurut laki-laki tersebut?",
        options: [
          "とても 難[むずか]しかったです。漢字[かんじ]も 少[すく]なかったです。",
          "漢字[かんじ]は ちょっと 多[おお]かったですが、試験[しけん]は あまり 難[むずか]しくなかったです。",
          "漢字[かんじ]も 問題[もんだい]も 難[むずか]しかったです。",
          "試験[しけん]は 簡単[かんたん]じゃありませんでした。"
        ],
        optionsId: [
          "Sangat sulit. Kanjinya juga sedikit.",
          "Kanjinya agak banyak, tetapi ujiannya tidak terlalu sulit.",
          "Baik kanji maupun soalnya sulit.",
          "Ujiannya tidak mudah."
        ],
        answer: 1,
        quickAnswer: "漢字は ちょっと 多かった (kanji agak banyak), tapi 試験は あまり 難しくなかった (ujian tidak terlalu sulit).",
        explain: "Laki-laki menggunakan kata sifat-な bentuk lampau 簡単でした (mudah) dan bentuk negatif lampau kata sifat-い 難しくなかったです (tidak sulit), sambil memberi catatan bahwa jumlah kanjinya agak banyak (ちょっと 多かったです).",
        optionExplains: [
          "Salah: ujiannya tidak sulit dan kanjinya banyak, bukan sedikit.",
          "Benar: merangkum dengan tepat dua poin utama yang diucapkan laki-laki tersebut.",
          "Salah: soal ujiannya jelas dikatakan tidak sulit (難しくなかった).",
          "Salah: 簡単じゃありませんでした berarti 'tidak mudah', padahal ia bilang 簡単でした."
        ]
      }
    ]
  };

  window.MNN_CHOUKAI["13"] = {
    bab: 13,
    title: "Keinginan (ほしい・～たい) & Tujuan Pergi",
    grammarFocus: "N が ほしいです, V-ます + たいです, Tempat へ V-ます / N に 行きます・来ます・帰ります",
    questions: [
      {
        id: "ch13_1",
        mondaiType: "task",
        mondaiLabel: "Mondai 1: Pemahaman Tugas (課題理解)",
        situation: "Dua teman membicarakan rencana kegiatan pada hari Minggu.",
        audioLines: [
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "ミラーさん、日曜日[にちようび]に どこかへ 行[い]きますか。",
            id: "Bu Miller, hari Minggu mau pergi ke suatu tempat?"
          },
          {
            speaker: "ミラー",
            gender: "female",
            slot: 1,
            jp: "ええ。デパートへ 冬[ふゆ]の コートを 買[か]いに 行[い]きます。",
            id: "Ya. Saya mau pergi ke department store untuk membeli mantel musim dingin."
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "そうですか。その後[あと]、映画[えいが]を 見[み]ませんか。",
            id: "Begitu ya. Setelah itu, mau menonton film bersama?"
          },
          {
            speaker: "ミラー",
            gender: "female",
            slot: 1,
            jp: "すみません。日曜日[にちようび]の 午後[ごご]は 友[とも]だちの 家[いえ]へ 遊[あそ]びに 行[い]きます。",
            id: "Maaf. Minggu sore saya pergi ke rumah teman untuk bermain."
          }
        ],
        prompt: "女[おんな]の 人[ひと]は 日曜日[にちようび]に 何[なに]を しますか。",
        promptId: "Apa yang dilakukan perempuan tersebut pada hari Minggu?",
        options: [
          "デパートへ コートを 買[か]いに 行[い]きます。その後[あと]、友[とも]だちの 家[いえ]へ 行[い]きます。",
          "デパートへ 映画[えいが]を 見[み]に 行[い]きます。",
          "男[おとこ]の 人[ひと]と 映画[えいが]を 見[み]ます。",
          "日曜日[にちようび]は どこへも 行[い]きません。"
        ],
        optionsId: [
          "Pergi ke department store untuk membeli mantel. Setelah itu, pergi ke rumah teman.",
          "Pergi ke department store untuk menonton film.",
          "Menonton film bersama laki-laki tersebut.",
          "Hari Minggu tidak pergi ke mana pun."
        ],
        answer: 0,
        quickAnswer: "Pergi ke department store membeli mantel (買いに 行きます), lalu ke rumah teman (遊びに 行きます).",
        explain: "Pola [Tempat] へ [V-ます] に 行きます menyatakan tujuan pergi. Ia pergi ke department store untuk membeli mantel (買いに 行きます), lalu menolak ajakan nonton film karena sorenya pergi bermain ke rumah teman (遊びに 行きます).",
        optionExplains: [
          "Benar: kedua rencana hari Minggu—membeli mantel di department store lalu ke rumah teman—disebutkan berurutan.",
          "Salah: ke department store untuk membeli mantel, bukan menonton film.",
          "Salah: ia menolak ajakan menonton film dengan すみません karena sudah ada rencana sore.",
          "Salah: ia pergi ke dua tempat pada hari Minggu."
        ]
      },
      {
        id: "ch13_2",
        mondaiType: "point",
        mondaiLabel: "Mondai 2: Pemahaman Poin (ポイント理解)",
        situation: "Percakapan tentang alasan datang ke Jepang dan rencana liburan musim panas Rao.",
        audioLines: [
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "ラオさんは どうして 日本[にほん]へ 来[き]ましたか。",
            id: "Pak Rao, mengapa datang ke Jepang?"
          },
          {
            speaker: "ラオ",
            gender: "male",
            slot: 1,
            jp: "経済[けいざい]の 勉強[べんきょう]に 来[き]ました。大学[だいがく]で 勉強[べんきょう]します。",
            id: "Saya datang untuk belajar ekonomi. Saya belajar di universitas."
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "そうですか。夏休[なつやす]みに 国[くに]へ 帰[かえ]りますか。",
            id: "Begitu ya. Pada liburan musim panas apakah pulang ke negara asal?"
          },
          {
            speaker: "ラオ",
            gender: "male",
            slot: 1,
            jp: "いいえ、帰[かえ]りません。夏休[なつやす]みは 北海道[ほっかいどう]へ 行[い]きたいです。おいしい 海[うみ]の 魚[さかな]を 食[た]べたいですから。",
            id: "Tidak, saya tidak pulang. Liburan musim panas ini saya ingin pergi ke Hokkaido. Karena ingin makan ikan laut yang enak."
          }
        ],
        prompt: "男[おとこ]の 人[ひと]は 夏休[なつやす]みに どこへ 行[い]きたいですか。",
        promptId: "Ke mana laki-laki tersebut ingin pergi saat liburan musim panas?",
        options: [
          "国[くに]へ 帰[かえ]りたいです。",
          "大学[だいがく]へ 経済[けいざい]の 勉強[べんきょう]に 行[い]きます。",
          "国[くに]へ 魚[さかな]を 食[た]べに 帰[かえ]ります。",
          "北海道[ほっかいどう]へ 魚[さかな]を 食[た]べに 行[い]きたいです。"
        ],
        optionsId: [
          "Ingin pulang ke negara asal.",
          "Pergi ke universitas untuk belajar ekonomi.",
          "Pulang ke negara asal untuk makan ikan.",
          "Ingin pergi ke Hokkaido untuk makan ikan."
        ],
        answer: 3,
        quickAnswer: "Tidak pulang ke negara asal (帰りません), tapi ingin ke 北海道 untuk makan ikan (食べたい).",
        explain: "Saat ditanya rencana liburan musim panas, Rao menjawab tidak pulang ke negara asal (帰りません), melainkan ingin pergi ke Hokkaido (北海道へ 行きたいです) karena ingin makan ikan laut yang lezat (食べたいですから).",
        optionExplains: [
          "Salah: ia dengan jelas mengatakan いいえ、帰りません (tidak pulang).",
          "Salah: belajar ekonomi di universitas adalah alasan ia datang ke Jepang secara umum, bukan tujuan liburan musim panas.",
          "Salah: ia tidak pulang ke negara asal.",
          "Benar: menggabungkan tujuan tempat (北海道へ 行きたい) dan maksud kegiatannya (魚を 食べに)."
        ]
      },
      {
        id: "ch13_3",
        mondaiType: "quick_response",
        mondaiLabel: "Mondai 3: Respons Cepat (即時応答)",
        situation: "Seorang teman menanyakan barang yang paling diinginkan untuk ulang tahun.",
        audioLines: [
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "誕生日[たんじょうび]に 何[なに]が いちばん 欲[ほ]しいですか。",
            id: "Untuk ulang tahun, apa yang paling kamu inginkan?"
          }
        ],
        prompt: "男[おとこ]の 人[ひと]は 何[なん]と 答[こた]えますか。",
        promptId: "Apa jawaban laki-laki tersebut?",
        options: [
          "新[あたら]しい カメラを 欲[ほ]しいです。",
          "新[あたら]しい カメラが 欲[ほ]しいです。",
          "友[とも]だちに あげたいです。",
          "カメラを 買[か]いに 行[い]きました。"
        ],
        optionsId: [
          "Saya ingin kamera baru (partikel を keliru).",
          "Saya ingin kamera baru.",
          "Saya ingin memberikannya kepada teman.",
          "Saya sudah pergi membeli kamera."
        ],
        answer: 1,
        quickAnswer: "Pola kata sifat ほしい wajib menggunakan partikel が: [Benda] が ほしいです.",
        explain: "Pertanyaan 何が ほしいですか dijawab dengan [Kata Benda] が ほしいです. Karena ほしい adalah kata sifat-い, objek yang diinginkan selalu ditandai oleh partikel が, bukan を.",
        optionExplains: [
          "Salah: partikel を tidak bisa dipakai sebelum ほしいです.",
          "Benar: menggunakan partikel yang tepat yaitu カメラが 欲[ほ]しいです.",
          "Salah: tidak menjawab barang apa yang diinginkan untuk ulang tahun sendiri.",
          "Salah: menggunakan bentuk lampau pergi membeli kamera, bukan menjawab keinginan."
        ]
      },
      {
        id: "ch13_4",
        mondaiType: "nuance",
        mondaiLabel: "Mondai 4: Nuansa & Pemahaman Utuh (発話表現・意図)",
        situation: "Saat jam istirahat makan siang di kantor, dua rekan membicarakan keinginan makan atau minum.",
        audioLines: [
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "もう 12時[じゅうにじ]ですね。おなかが すきましたね。何[なに]か 食[た]べませんか。",
            id: "Sudah jam 12 ya. Lapar ya. Bagaimana kalau makan sesuatu?"
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 1,
            jp: "すみません、私[わたし]は 今[いま] あまり 食[た]べたくないです。でも、のどが 渇[かわ]きましたから、何[なに]か 冷[つめ]たい 飲[の]み物[もの]が 欲[ほ]しいです。",
            id: "Maaf, saya sekarang tidak terlalu ingin makan. Tapi, karena haus, saya ingin minuman dingin sesuatu."
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "じゃあ、あそこの 喫茶店[きっさてん]へ コーヒーを 飲[の]みに 行[い]きませんか。",
            id: "Kalau begitu, bagaimana kalau kita pergi ke kafe di sana untuk minum kopi?"
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 1,
            jp: "ええ、いいですよ。行[い]きましょう。",
            id: "Ya, boleh. Ayo pergi."
          }
        ],
        prompt: "女[おんな]の 人[ひと]は 今[いま] どうですか。",
        promptId: "Bagaimana keadaan/keinginan perempuan tersebut sekarang?",
        options: [
          "おなかが すきましたから、レストランへ 昼[ひる]ごはんを 食[た]べに 行[い]きたいです。",
          "何[なに]も 飲[の]みたくないですが、ごはんが 食[た]べたいです。",
          "今[いま] あまり 食[た]べたくないですが、冷[つめ]たい 飲[の]み物[もの]が 欲[ほ]しいです。",
          "喫茶店[きっさてん]へ 行[い]きたくないです。"
        ],
        optionsId: [
          "Karena lapar, ingin pergi ke restoran untuk makan siang.",
          "Tidak ingin minum apa pun, tetapi ingin makan nasi.",
          "Sekarang tidak terlalu ingin makan, tetapi menginginkan minuman dingin.",
          "Tidak ingin pergi ke kafe."
        ],
        answer: 2,
        quickAnswer: "今 あまり 食べたくない (tidak terlalu ingin makan), tapi 冷たい 飲み物が 欲しい (ingin minuman dingin).",
        explain: "Perempuan tersebut mengatakan bentuk negatif keinginan あまり 食べたくないです (tidak terlalu ingin makan) karena tidak lapar, namun ia haus sehingga menginginkan minuman dingin (冷たい 飲み物が 欲しいです) dan setuju pergi ke kafe.",
        optionExplains: [
          "Salah: yang mengatakan lapar (おなかが すきました) adalah laki-laki, sedangkan perempuannya tidak ingin makan.",
          "Salah: kebalikan dari apa yang ia ucapkan.",
          "Benar: sesuai dengan pernyataan あまり 食べたくないです dan 冷たい 飲み物が 欲しいです.",
          "Salah: ia justru menyetujui ajakan ke kafe dengan ええ、いいですよ。行きましょう."
        ]
      }
    ]
  };

  window.MNN_CHOUKAI["14"] = {
    bab: 14,
    title: "Bentuk-て (～てください・～ています・～ましょうか)",
    grammarFocus: "Konjugasi Bentuk-て, ～てください (permintaan), ～ています (sedang berlangsung), ～ましょうか (menawarkan bantuan)",
    questions: [
      {
        id: "ch14_1",
        mondaiType: "task",
        mondaiLabel: "Mondai 1: Pemahaman Tugas (課題理解)",
        situation: "Seorang ibu meminta bantuan kepada Pak Sato di dalam ruangan.",
        audioLines: [
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "佐藤[さとう]さん、すみませんが、ちょっと 手伝[てつだ]って ください。",
            id: "Pak Sato, maaf, tolong bantu sebentar."
          },
          {
            speaker: "佐藤[さとう]",
            gender: "male",
            slot: 1,
            jp: "はい、何[なん]ですか。",
            id: "Ya, ada apa?"
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "まず、この 荷物[にもつ]を あの テーブルの 上[うえ]に 置[お]いて ください。それから、窓[まど]を 閉[し]めて ください。エアコンを つけますから。",
            id: "Pertama, tolong letakkan barang ini di atas meja itu. Lalu, tolong tutup jendela. Karena saya akan menyalakan AC."
          },
          {
            speaker: "佐藤[さとう]",
            gender: "male",
            slot: 1,
            jp: "わかりました。電気[でんき]も つけましょうか。",
            id: "Dimengerti. Apakah saya nyalakan lampunya juga?"
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "いいえ、電気[でんき]は いいです。まだ 明[あか]るいですから。",
            id: "Tidak, lampunya tidak usah. Karena masih terang."
          }
        ],
        prompt: "佐藤[さとう]さんは 何[なに]を しますか。",
        promptId: "Apa yang akan dilakukan oleh Pak Sato?",
        options: [
          "荷物[にもつ]を 置[お]きます。それから、電気[でんき]を つけます。",
          "窓[まど]を 開[あ]けます。それから、エアコンを つけます。",
          "電気[でんき]を つけます。それから、窓[まど]を 閉[し]めます。",
          "荷物[にもつ]を テーブルの 上[うえ]に 置[お]きます。それから、窓[まど]を 閉[し]めます。"
        ],
        optionsId: [
          "Meletakkan barang. Lalu menyalakan lampu.",
          "Membuka jendela. Lalu menyalakan AC.",
          "Menyalakan lampu. Lalu menutup jendela.",
          "Meletakkan barang di atas meja. Lalu menutup jendela."
        ],
        answer: 3,
        quickAnswer: "Instruksi untuk Sato: 荷物を 置いて ください (letakkan barang) dan 窓を 閉めて ください (tutup jendela).",
        explain: "Perempuan meminta Pak Sato melakukan dua hal dengan ～てください: meletakkan barang di atas meja (置いて ください) dan menutup jendela (閉めて ください). Saat Sato menawarkan menyalakan lampu (つけましょうか), perempuan menolak karena masih terang.",
        optionExplains: [
          "Salah: tawaran menyalakan lampu ditolak dengan 電気は いいです.",
          "Salah: ia diminta menutup jendela (閉めて), bukan membuka (開けて), dan AC dinyalakan oleh si perempuan.",
          "Salah: lampu tidak jadi dinyalakan.",
          "Benar: kedua perintah yang diterima Pak Sato adalah meletakkan barang di meja lalu menutup jendela."
        ]
      },
      {
        id: "ch14_2",
        mondaiType: "point",
        mondaiLabel: "Mondai 2: Pemahaman Poin (ポイント理解)",
        situation: "Percakapan melalui telepon menanyakan kegiatan yang sedang dilakukan sekarang.",
        audioLines: [
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "もしもし、カリナさんですか。今[いま]、何[なに]を して いますか。",
            id: "Halo, apakah ini Karina? Sekarang sedang melakukan apa?"
          },
          {
            speaker: "カリナ",
            gender: "female",
            slot: 1,
            jp: "今[いま]、駅[えき]の 前[まえ]の 喫茶店[きっさてん]で 友達[ともだち]を 待[ま]って います。",
            id: "Sekarang saya sedang menunggu teman di kafe depan stasiun."
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "そうですか。外[そと]は 雨[あめ]が 降[ふ]って いますか。",
            id: "Begitu ya. Apakah di luar sedang turun hujan?"
          },
          {
            speaker: "カリナ",
            gender: "female",
            slot: 1,
            jp: "ええ、今[いま] たくさん 降[ふ]って います。",
            id: "Ya, sekarang sedang turun deras."
          }
        ],
        prompt: "カリナさんは 今[いま] 何[なに]を して いますか。",
        promptId: "Apa yang sedang dilakukan Karina sekarang?",
        options: [
          "家[いえ]で 友達[ともだち]に 電話[でんわ]を かけて います。",
          "駅[えき]の 前[まえ]の 喫茶店[きっさてん]で 友達[ともだち]を 待[ま]って います。",
          "雨[あめ]の 中[なか]を 歩[ある]いて います。",
          "図書館[としょかん]で 日本語[にほんご]を 勉強[べんきょう]して います。"
        ],
        optionsId: [
          "Sedang menelepon teman di rumah.",
          "Sedang menunggu teman di kafe depan stasiun.",
          "Sedang berjalan di tengah hujan.",
          "Sedang belajar bahasa Jepang di perpustakaan."
        ],
        answer: 1,
        quickAnswer: "Karina berkata: 駅の 前の 喫茶店で 友達を 待って います.",
        explain: "Pola ～ています di Bab 14 menyatakan aksi yang sedang berlangsung saat ini. Karina menjawab secara langsung bahwa ia sedang menunggu temannya (待って います) di kafe depan stasiun.",
        optionExplains: [
          "Salah: ia berada di kafe depan stasiun, bukan di rumah, dan bukan dia yang menelepon.",
          "Benar: persis sesuai ucapan Karina 駅の 前の 喫茶店で 友達を 待って います.",
          "Salah: ia sedang di dalam kafe, bukan berjalan di tengah hujan.",
          "Salah: perpustakaan dan belajar bahasa Jepang tidak disebutkan dalam dialog."
        ]
      },
      {
        id: "ch14_3",
        mondaiType: "quick_response",
        mondaiLabel: "Mondai 3: Respons Cepat (即時応答)",
        situation: "Seseorang menawarkan bantuan untuk membawakan salah satu barang bawaan yang banyak.",
        audioLines: [
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "わあ、荷物[にもつ]が たくさん ありますね。一[ひと]つ 持[も]ちましょうか。",
            id: "Wah, barangnya banyak sekali ya. Bolehkah saya bawakan satu?"
          }
        ],
        prompt: "男[おとこ]の 人[ひと]は 何[なん]と 答[こた]えますか。",
        promptId: "Apa jawaban laki-laki tersebut?",
        options: [
          "すみません。お願[ねが]いします。",
          "いいえ、持[も]って います。",
          "はい、私[わたし]が 持[も]ちましょうか。",
          "どうぞ、持[も]って ください。"
        ],
        optionsId: [
          "Maaf (terima kasih). Tolong ya.",
          "Tidak, saya sedang membawanya.",
          "Ya, bolehkah saya yang membawanya?",
          "Silakan, bawalah."
        ],
        answer: 0,
        quickAnswer: "Menerima tawaran ～ましょうか dijawab dengan sopan: すみません。お願いします。",
        explain: "Saat seseorang menawarkan bantuan dengan pola V-ましょうか (もちましょうか), cara menerima bantuan yang wajar dan sopan adalah mengucapkan すみません。お願[ねが]いします (Maaf merepotkan, tolong ya).",
        optionExplains: [
          "Benar: respons standar yang sopan untuk menerima tawaran bantuan ～ましょうか.",
          "Salah: tidak nyambung dengan tawaran bantuan untuk meringankan barang.",
          "Salah: justru mengulang tawaran balik seolah-olah menawari lawan bicara.",
          "Salah: どうぞ、持ってください terdengar memerintah orang yang berniat membantu."
        ]
      },
      {
        id: "ch14_4",
        mondaiType: "nuance",
        mondaiLabel: "Mondai 4: Nuansa & Pemahaman Utuh (発話表現・意図)",
        situation: "Seorang pria bertanya cara membaca kanji dan meminta dituliskan dalam huruf hiragana.",
        audioLines: [
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "すみません、この 漢字[かんじ]の 読[よ]み方[かた]を 教[おし]えて ください。",
            id: "Permisi, tolong ajari cara membaca kanji ini."
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 1,
            jp: "はい、「ゆうびんきょく」ですよ。手紙[てがみ]を 出[だ]しますか。",
            id: "Ya, dibaca 'yuubinkyoku' lho. Mau mengirim surat?"
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "ええ。すみませんが、紙[かみ]に ひらがなで 書[か]いて ください。",
            id: "Ya. Maaf, tolong tuliskan di kertas dengan hiragana."
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 1,
            jp: "いいですよ。ちょっと 待[ま]って ください。",
            id: "Boleh. Tunggu sebentar ya."
          }
        ],
        prompt: "女[おんな]の 人[ひと]は これから 何[なに]を しますか。",
        promptId: "Apa yang akan dilakukan perempuan tersebut setelah ini?",
        options: [
          "郵便局[ゆうびんきょく]へ 手紙[てがみ]を 出[だ]しに 行[い]きます。",
          "男[おとこ]の 人[ひと]の 手紙[てがみ]を 読[よ]みます。",
          "漢字[かんじ]の 読[よ]み方[かた]を 紙[かみ]に ひらがなで 書[か]きます。",
          "郵便局[ゆうびんきょく]の 場所[ばしょ]を 地図[ちず]に 書[か]きます。"
        ],
        optionsId: [
          "Pergi ke kantor pos untuk mengirim surat.",
          "Membaca surat milik laki-laki tersebut.",
          "Menuliskan cara baca kanji di kertas dengan huruf hiragana.",
          "Menggambar lokasi kantor pos di peta."
        ],
        answer: 2,
        quickAnswer: "Pria meminta 紙に ひらがなで 書いて ください dan wanita menjawab いいですよ.",
        explain: "Pria tersebut meminta 紙に ひらがなで 書いて ください (tolong tuliskan di kertas dengan hiragana), dan perempuan menyetujuinya dengan いいですよ。ちょっと 待って ください (boleh, tunggu sebentar).",
        optionExplains: [
          "Salah: yang hendak mengirim surat adalah pria tersebut, bukan perempuannya.",
          "Salah: bukan membaca isi surat, melainkan menuliskan cara baca kanji 郵便局.",
          "Benar: menyanggupi permintaan untuk menuliskan cara baca kanjinya dengan hiragana di kertas.",
          "Salah: pria meminta cara baca kanji dengan hiragana, bukan peta lokasi."
        ]
      }
    ]
  };

  window.MNN_CHOUKAI["15"] = {
    bab: 15,
    title: "Izin (～てもいい), Larangan (～てはいけない), & Status (～ています)",
    grammarFocus: "～ても いいですか (izin), ～ては いけません (larangan), ～て います (status pernikahan, tinggal, pekerjaan)",
    questions: [
      {
        id: "ch15_1",
        mondaiType: "task",
        mondaiLabel: "Mondai 1: Pemahaman Tugas (課題理解)",
        situation: "Di sebuah ruang pameran museum, seorang pengunjung bertanya tentang aturan kepada petugas.",
        audioLines: [
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "すみません。ここで 写真[しゃしん]を 撮[と]っても いいですか。",
            id: "Permisi. Bolehkah mengambil foto di sini?"
          },
          {
            speaker: "案内[あんない]の 人[ひと]",
            gender: "female",
            slot: 1,
            jp: "すみません、写真[しゃしん]は ちょっと…。ここで 撮[と]っては いけません。",
            id: "Maaf, kalau foto agak sulit... Tidak boleh memotret di sini."
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "あ、そうですか。では、あの 絵[え]の 名前[なまえ]を ノートに 書[か]いても いいですか。",
            id: "Oh, begitu ya. Kalau begitu, bolehkah saya mencatat nama lukisan itu di buku catatan?"
          },
          {
            speaker: "案内[あんない]の 人[ひと]",
            gender: "female",
            slot: 1,
            jp: "ええ、書[か]いても いいですよ。でも、ボールペンは 使[つか]っては いけません。鉛筆[えんぴつ]を 使[つか]って ください。",
            id: "Ya, boleh menulisnya kok. Tetapi, tidak boleh memakai pulpen. Tolong pakai pensil."
          }
        ],
        prompt: "男[おとこ]の 人[ひと]は この 部屋[へや]で 何[なに]を しても いいですか。",
        promptId: "Apa yang boleh dilakukan oleh laki-laki tersebut di ruangan ini?",
        options: [
          "写真[しゃしん]を 撮[と]っても いいです。",
          "ボールペンで 絵[え]の 名前[なまえ]を 書[か]いても いいです。",
          "鉛筆[えんぴつ]で 絵[え]の 名前[なまえ]を ノートに 書[か]いても いいです。",
          "写真[しゃしん]も ノートも ダメです。"
        ],
        optionsId: [
          "Boleh mengambil foto.",
          "Boleh menulis nama lukisan dengan pulpen.",
          "Boleh menulis nama lukisan di buku catatan dengan pensil.",
          "Baik foto maupun buku catatan tidak boleh."
        ],
        answer: 2,
        quickAnswer: "Foto dilarang (撮っては いけません), pulpen dilarang (使っては いけません), boleh mencatat memakai pensil.",
        explain: "Petugas melarang memotret (撮っては いけません) dan melarang memakai pulpen (ボールペンは 使っては いけません), tetapi mengizinkan menulis catatan jika memakai pensil (鉛筆を 使って ください).",
        optionExplains: [
          "Salah: memotret secara tegas dilarang dengan 撮っては いけません.",
          "Salah: memakai pulpen dilarang dengan ボールペンは 使っては いけません.",
          "Benar: mencatat di buku catatan diizinkan asalkan menggunakan pensil.",
          "Salah: menulis catatan diizinkan, tidak dilarang semuanya."
        ]
      },
      {
        id: "ch15_2",
        mondaiType: "point",
        mondaiLabel: "Mondai 2: Pemahaman Poin (ポイント理解)",
        situation: "Percakapan tentang tempat tinggal, status pernikahan, dan pekerjaan kakak perempuan Thawaphon.",
        audioLines: [
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "タワポンさん、お姉[ねえ]さんは 今[いま] どちらに 住[す]んで いますか。",
            id: "Pak Thawaphon, kakak perempuan Anda sekarang tinggal di mana?"
          },
          {
            speaker: "タワポン",
            gender: "male",
            slot: 1,
            jp: "大阪[おおさか]に 住[す]んで います。もう 結婚[けっこん]して います。子供[こども]も 2人[ふたり] います。",
            id: "Tinggal di Osaka. Sudah menikah. Anaknya juga ada 2 orang."
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "そうですか。お仕事[しごと]は 何[なん]ですか。",
            id: "Begitu ya. Pekerjaannya apa?"
          },
          {
            speaker: "タワポン",
            gender: "male",
            slot: 1,
            jp: "デパートで 働[はたら]いて います。毎日[まいにち]、靴[くつ]や かばんを 売[う]って います。",
            id: "Bekerja di department store. Setiap hari menjual sepatu, tas, dan lain-lain."
          }
        ],
        prompt: "タワポンさんの お姉[ねえ]さんは どこで 働[はたら]いて いますか。また、結婚[けっこん]して いますか。",
        promptId: "Di mana kakak perempuan Thawaphon bekerja, dan apakah sudah menikah?",
        options: [
          "デパートで 働[はたら]いて います。結婚[けっこん]して います。",
          "病院[びょういん]で 働[はたら]いて います。結婚[けっこん]して いません。",
          "大阪[おおさか]の 銀行[ぎんこう]で 働[はたら]いて います。独身[どくしん]です。",
          "デパートで 働[はたら]いて います。まだ 独身[どくしん]です。"
        ],
        optionsId: [
          "Bekerja di department store. Sudah menikah.",
          "Bekerja di rumah sakit. Belum menikah.",
          "Bekerja di bank Osaka. Masih lajang.",
          "Bekerja di department store. Masih lajang."
        ],
        answer: 0,
        quickAnswer: "Status kakak: もう 結婚して います (sudah menikah) dan デパートで 働いて います (bekerja di dept. store).",
        explain: "Pada Bab 15, ～ています dipakai untuk menyatakan status berkelanjutan seperti tinggal (住んで います), menikah (結婚して います), bekerja (働いて います), dan profesi menjual barang (売って います).",
        optionExplains: [
          "Benar: bekerja di department store dan statusnya sudah menikah.",
          "Salah: tidak bekerja di rumah sakit dan sudah menikah.",
          "Salah: tidak bekerja di bank dan bukan lajang (独身).",
          "Salah: tempat kerjanya benar di department store, tetapi ia sudah menikah (bukan 独身)."
        ]
      },
      {
        id: "ch15_3",
        mondaiType: "quick_response",
        mondaiLabel: "Mondai 3: Respons Cepat (即時応答)",
        situation: "Di pameran atau toko, seorang pengunjung meminta izin mengambil katalog.",
        audioLines: [
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "すみません、その カタログを もらっても いいですか。",
            id: "Permisi, bolehkah saya meminta katalog itu?"
          }
        ],
        prompt: "女[おんな]の 人[ひと]は 何[なん]と 言[い]いますか。",
        promptId: "Apa yang dikatakan oleh perempuan tersebut?",
        options: [
          "はい、もらって ください。",
          "いいえ、読[よ]んでは いけません。",
          "ええ、借[か]りて います。",
          "ええ、いいですよ。どうぞ。"
        ],
        optionsId: [
          "Ya, silakan minta/terima.",
          "Tidak, tidak boleh membaca.",
          "Ya, saya sedang meminjam.",
          "Ya, boleh kok. Silakan."
        ],
        answer: 3,
        quickAnswer: "Menyetujui izin ～ても いいですか dijawab secara alami dengan ええ、いいですよ。どうぞ。",
        explain: "Pertanyaan izin ～ても いいですか dijawab dengan ええ、いいですよ (ya, boleh) diikuti どうぞ (silakan) saat menyerahkan barang. Tidak wajar memakai もらって ください karena sudut pandang pemberi adalah あげる/どうぞ.",
        optionExplains: [
          "Salah: もらってください tidak wajar diucapkan oleh pihak yang memberi katalog.",
          "Salah: menolak membaca tidak nyambung dengan permintaan meminta katalog.",
          "Salah: 借りています berarti 'sedang meminjam', tidak menjawab izin.",
          "Benar: ungkapan izin yang paling tepat dan alami untuk menyetujui ～ても いいですか."
        ]
      },
      {
        id: "ch15_4",
        mondaiType: "nuance",
        mondaiLabel: "Mondai 4: Nuansa & Pemahaman Utuh (発話表現・意図)",
        situation: "Seorang mahasiswi menanyakan nomor telepon dosen dan hendak masuk ke ruang kelas.",
        audioLines: [
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "あのう、田中[たなか]先生[せんせい]の 電話番号[でんわばんごう]を 知[し]って いますか。",
            id: "Permisi, apakah tahu nomor telepon Pak Tanaka?"
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 1,
            jp: "いいえ、知[し]りません。事務所[じむしょ]の 人[ひと]は 知[し]って いますよ。今[いま]、教室[きょうしつ]に 入[はい]っても いいですか。",
            id: "Tidak, saya tidak tahu. Orang kantor tahu lho. Eh, sekarang apakah boleh masuk ke ruang kelas?"
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "いいえ、今[いま]は 入[はい]っては いけません。テストを して いますから。",
            id: "Tidak, sekarang tidak boleh masuk. Karena sedang ujian."
          }
        ],
        prompt: "どうして 教室[きょうしつ]に 入[はい]っては いけませんか。",
        promptId: "Mengapa tidak boleh masuk ke ruang kelas?",
        options: [
          "田中[たなか]先生[せんせい]が 電話番号[でんわばんごう]を 知[し]りませんから。",
          "今[いま]、教室[きょうしつ]で テストを して いますから。",
          "事務所[じむしょ]の 人[ひと]が いませんから。",
          "テストは もう 終[お]わりましたから。"
        ],
        optionsId: [
          "Karena Pak Tanaka tidak tahu nomor telepon.",
          "Karena sekarang di kelas sedang ujian.",
          "Karena orang kantor tidak ada.",
          "Karena ujian sudah selesai."
        ],
        answer: 1,
        quickAnswer: "Larangan 入っては いけません disebabkan oleh alasan テストを して いますから.",
        explain: "Perempuan melarang masuk kelas dengan pola ～ては いけません dan menjelaskan alasannya memakai ～から yaitu テストを して いますから (karena sedang melaksanakan tes). Perhatikan pula bentuk negatif 知っています dalam Bab 15 adalah 知りません.",
        optionExplains: [
          "Salah: yang tidak tahu nomor telepon Pak Tanaka adalah si laki-laki (知りません), bukan alasan larangan masuk kelas.",
          "Benar: sesuai dengan kalimat alasan テストを して いますから.",
          "Salah: tidak ada pernyataan bahwa petugas kantor tidak ada.",
          "Salah: ujiannya justru sedang berlangsung (しています), belum selesai."
        ]
      }
    ]
  };
})();
