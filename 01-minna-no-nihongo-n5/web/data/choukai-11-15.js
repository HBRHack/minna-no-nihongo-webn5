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
    ],
    extraSessions: [
      {
        session: 2,
        label: "Situasi Sehari-hari / Kerja",
        title: "Perlengkapan Kantor, Durasi Pengiriman, & Jadwal Kerja",
        grammarFocus: "Bilangan (～つ・～人・～枚・～台・～回), durasi (～時間・～週間・～か月), どのくらいかかりますか, ～だけ",
        questions: [
          {
            id: "ch11_s2_1",
            mondaiType: "task",
            mondaiLabel: "Mondai 1: Pemahaman Tugas (課題理解)",
            situation: "Di kantor pos, seorang staf perusahaan mengirim dokumen dan kartu pos untuk kantor cabang.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "すみません。この 封筒[ふうとう]を 速達[そくたつ]で お願[ねが]いします。全部[ぜんぶ]で 3枚[まい] あります。",
                id: "Permisi. Tolong kirim amplop ini dengan pos kilat. Semuanya ada 3 lembar."
              },
              {
                speaker: "郵便局[ゆうびんきょく]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "はい、速達[そくたつ]が 3枚[まい]ですね。",
                id: "Baik, pos kilat 3 lembar ya."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "あ、すみません。1枚[まい]は きのう 出[だ]しましたから、2枚[まい]だけ お願[ねが]いします。それから、80円[えん]の 切手[きって]を 5枚[まい]と 絵[え]はがきを 四[よっ]つ ください。",
                id: "Oh, maaf. 1 lembar sudah dikirim kemarin, jadi tolong 2 lembar saja. Lalu, tolong 5 lembar prangko 80 yen dan 4 buah kartu pos bergambar."
              },
              {
                speaker: "郵便局[ゆうびんきょく]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "かしこまりました。速達[そくたつ]が 2枚[まい]、80円[えん]の 切手[きって]が 5枚[まい]、絵[え]はがきが 四[よっ]つですね。",
                id: "Baik, dimengerti. Pos kilat 2 lembar, prangko 80 yen 5 lembar, dan kartu pos bergambar 4 buah ya."
              }
            ],
            prompt: "男[おとこ]の 人[ひと]は 郵便局[ゆうびんきょく]で 何[なに]を お願[ねが]いしましたか。",
            promptId: "Apa yang dipesan oleh laki-laki tersebut di kantor pos?",
            options: [
              "速達[そくたつ]を 2枚[まい]と 80円[えん]の 切手[きって]を 5枚[まい]と 絵[え]はがきを 四[よっ]つ",
              "速達[そくたつ]を 3枚[まい]と 80円[えん]の 切手[きって]を 5枚[まい]と 絵[え]はがきを 四[よっ]つ",
              "速達[そくたつ]を 2枚[まい]と 80円[えん]の 切手[きって]を 4枚[まい]と 絵[え]はがきを 五[いつ]つ",
              "速達[そくたつ]を 2枚[まい]と 80円[えん]の 切手[きって]だけ"
            ],
            optionsId: [
              "Pos kilat 2 lembar, prangko 80 yen 5 lembar, dan kartu pos bergambar 4 buah",
              "Pos kilat 3 lembar, prangko 80 yen 5 lembar, dan kartu pos bergambar 4 buah",
              "Pos kilat 2 lembar, prangko 80 yen 4 lembar, dan kartu pos bergambar 5 buah",
              "Hanya pos kilat 2 lembar dan prangko 80 yen"
            ],
            answer: 0,
            quickAnswer: "Konfirmasi akhir petugas: 速達 2枚 (2 lembar), 80円切手 5枚 (5 lembar), 絵はがき 四つ (4 buah).",
            explain: "Laki-laki awalnya menyebut 3 lembar pos kilat (3枚), tetapi langsung mengoreksinya menjadi 2枚だけ karena 1 lembar sudah dikirim kemarin, lalu memesan 5 lembar prangko 80 yen dan 4 buah kartu pos bergambar.",
            optionExplains: [
              "Benar: sesuai konfirmasi final petugas di akhir dialog.",
              "Salah: 3 lembar adalah jumlah awal sebelum dikoreksi menjadi 2枚だけ.",
              "Salah: jumlah prangko dan kartu pos tertukar (seharusnya prangko 5枚, kartu pos 四つ).",
              "Salah: melupakan 4 buah kartu pos bergambar yang juga dibeli."
            ]
          },
          {
            id: "ch11_s2_2",
            mondaiType: "point",
            mondaiLabel: "Mondai 2: Pemahaman Poin (ポイント理解)",
            situation: "Dua rekan kantor membahas waktu tempuh perjalanan dinas dari Tokyo ke kantor cabang Nagoya.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "鈴木[すずき]さん、東京[とうきょう]から 名古屋[なごや]の 会社[かいしゃ]まで どのくらい かかりますか。",
                id: "Pak Suzuki, dari Tokyo sampai perusahaan di Nagoya memakan waktu berapa lama?"
              },
              {
                speaker: "鈴木[すずき]",
                gender: "male",
                slot: 1,
                jp: "新幹線[しんかんせん]で 名古屋駅[なごやえき]まで 1時間[じかん]40分[ぷん]ぐらい かかります。",
                id: "Naik shinkansen sampai Stasiun Nagoya memakan waktu sekitar 1 jam 40 menit."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "駅[えき]から 会社[かいしゃ]までは どうですか。",
                id: "Dari stasiun sampai perusahaan bagaimana?"
              },
              {
                speaker: "鈴木[すずき]",
                gender: "male",
                slot: 1,
                jp: "タクシーで 15分[ふん]ぐらいです。バスは 6時間[じかん]ぐらい かかりますが、新幹線[しんかんせん]は 速[はや]いですよ。",
                id: "Naik taksi sekitar 15 menit. Bus sekitar 6 jam, tapi shinkansen cepat lho."
              }
            ],
            prompt: "新幹線[しんかんせん]と タクシーで 東京[とうきょう]から 名古屋[なごや]の 会社[かいしゃ]まで どのくらい かかりますか。",
            promptId: "Berapa lama waktu tempuh dari Tokyo sampai perusahaan di Nagoya naik shinkansen dan taksi?",
            options: [
              "1時間[じかん]40分[ぷん]ぐらいです。",
              "1時間[じかん]55分[ふん]ぐらいです。",
              "2時間[じかん]15分[ふん]ぐらいです。",
              "6時間[じかん]15分[ふん]ぐらいです。"
            ],
            optionsId: [
              "Sekitar 1 jam 40 menit.",
              "Sekitar 1 jam 55 menit.",
              "Sekitar 2 jam 15 menit.",
              "Sekitar 6 jam 15 menit."
            ],
            answer: 1,
            quickAnswer: "Shinkansen 1時間40分 + taksi 15分 = sekitar 1時間55分.",
            explain: "Waktu tempuh shinkansen dari Tokyo ke Stasiun Nagoya adalah 1 jam 40 menit (1時間40分), ditambah taksi dari stasiun ke kantor cabang sekitar 15 menit (15分). Totalnya menjadi sekitar 1 jam 55 menit.",
            optionExplains: [
              "Salah: 1 jam 40 menit baru sampai Stasiun Nagoya, belum ditambah taksi ke kantor.",
              "Benar: 1 jam 40 menit ditambah 15 menit sama dengan 1 jam 55 menit.",
              "Salah: penjumlahan menit dan jam tidak sesuai data dialog.",
              "Salah: 6 jam adalah waktu jika naik bus dari Tokyo, bukan shinkansen."
            ]
          },
          {
            id: "ch11_s2_3",
            mondaiType: "quick_response",
            mondaiLabel: "Mondai 3: Respons Cepat (即時応答)",
            situation: "Seorang rekan kerja menanyakan berapa lama lawan bicaranya belajar bahasa Jepang di negara asal.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "タワポンさんは 国[くに]で どのくらい 日本語[にほんご]を 勉強[べんきょう]しましたか。",
                id: "Pak Thawaphon, di negara asal belajar bahasa Jepang berapa lama?"
              }
            ],
            prompt: "タワポンさんは 何[なん]と 答[こた]えますか。",
            promptId: "Apa yang dijawab oleh Pak Thawaphon?",
            options: [
              "6人[ろくにん] います。",
              "6回[ろっかい] 行[い]きました。",
              "6枚[ろくまい] 買[か]いました。",
              "6ヶ月[かげつ] 勉強[べんきょう]しました。"
            ],
            optionsId: [
              "Ada 6 orang.",
              "Sudah pergi 6 kali.",
              "Sudah membeli 6 lembar.",
              "Sudah belajar selama 6 bulan."
            ],
            answer: 3,
            quickAnswer: "Pertanyaan どのくらい (berapa lama) dijawab dengan durasi waktu seperti 6か月 (6 bulan).",
            explain: "Kata tanya どのくらい menanyakan jangka waktu atau durasi. Satuan durasi bulan adalah ～か月 (ろっかげつ untuk 6 bulan), bukan satuan orang (～人), frekuensi (～回), atau lembar (～枚).",
            optionExplains: [
              "Salah: ～人 menyatakan jumlah orang, bukan durasi belajar.",
              "Salah: ～回 menyatakan frekuensi (berapa kali), bukan lama waktu.",
              "Salah: ～枚 adalah kata bantu bilangan untuk benda tipis.",
              "Benar: 6か月 勉強しました menjawab durasi belajar dengan tepat."
            ]
          },
          {
            id: "ch11_s2_4",
            mondaiType: "nuance",
            mondaiLabel: "Mondai 4: Nuansa & Pemahaman Utuh (発話表現・意図)",
            situation: "Dua karyawan membicarakan jumlah staf di departemen dan jam kerja pada minggu ini.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "山田[やまだ]さんの 課[か]に 社員[しゃいん]が 何人[なんにん] いますか。",
                id: "Di bagian Pak/Bu Yamada ada berapa orang karyawan?"
              },
              {
                speaker: "山田[やまだ]",
                gender: "female",
                slot: 1,
                jp: "全部[ぜんぶ]で 8人[はちにん] います。女[おんな]の 人[ひと]は 2人[ふたり]だけです。男[おとこ]の 人[ひと]が 6人[ろくにん] います。",
                id: "Semuanya ada 8 orang. Perempuannya hanya 2 orang saja. Laki-lakinya ada 6 orang."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "そうですか。今週[こんしゅう]の 土曜日[どようび]も 会社[かいしゃ]へ 来[き]ますか。",
                id: "Begitu ya. Hari Sabtu minggu ini juga datang ke perusahaan?"
              },
              {
                speaker: "山田[やまだ]",
                gender: "female",
                slot: 1,
                jp: "ええ。でも、土曜日[どようび]は 午前[ごぜん] 3時間[じかん]だけ 働[はたら]きます。",
                id: "Ya. Tetapi, hari Sabtu saya bekerja hanya 3 jam pada pagi hari."
              }
            ],
            prompt: "山田[やまだ]さんの 話[はなし]で 正[ただ]しいのは どれですか。",
            promptId: "Manakah pernyataan yang benar tentang cerita Bu Yamada?",
            options: [
              "課[か]に 女[おんな]の 人[ひと]が 6人[ろくにん] います。",
              "土曜日[どようび]は 1日[いちにち] 会社[かいしゃ]を 休[やす]みます。",
              "課[か]に 社員[しゃいん]が 8人[はちにん] います。土曜日[どようび]は 3時間[じかん]だけ 働[はたら]きます。",
              "土曜日[どようび]は 8時間[じかん] 働[はたら]きます。"
            ],
            optionsId: [
              "Di bagian tersebut ada 6 orang karyawan perempuan.",
              "Hari Sabtu libur seharian dari perusahaan.",
              "Di bagian tersebut ada 8 orang karyawan. Hari Sabtu bekerja hanya 3 jam.",
              "Hari Sabtu bekerja selama 8 jam."
            ],
            answer: 2,
            quickAnswer: "Total karyawan 8人 (2 perempuan, 6 laki-laki) dan hari Sabtu kerja 午前 3時間だけ.",
            explain: "Bu Yamada menyatakan total staf di bagiannya ada 8 orang (8人), perempuan hanya 2 orang (2人だけ), dan pada hari Sabtu ia tetap masuk kantor tetapi bekerja hanya 3 jam di pagi hari (午前 3時間だけ 働きます).",
            optionExplains: [
              "Salah: 6 orang adalah jumlah karyawan laki-laki, sedangkan perempuannya 2 orang.",
              "Salah: ia tidak libur di hari Sabtu, melainkan tetap masuk selama 3 jam.",
              "Benar: kedua informasi mengenai jumlah karyawan dan jam kerja hari Sabtu sesuai ucapan Bu Yamada.",
              "Salah: durasi kerja hari Sabtu adalah 3 jam saja, bukan 8 jam."
            ]
          }
        ]
      },
      {
        session: 3,
        label: "Tantangan Gaya Ujian",
        title: "Uji Dengar: Pengecoh Angka, Frekuensi, & Pembatasan ～だけ",
        grammarFocus: "Perubahan jumlah di tengah dialog, perhitungan total durasi, frekuensi ～回, partikel ～だけ",
        questions: [
          {
            id: "ch11_s3_1",
            mondaiType: "task",
            mondaiLabel: "Mondai 1: Pemahaman Tugas (課題理解)",
            situation: "Di loket taman hiburan dan toko minuman, seorang pria memesan tiket serta makanan untuk teman-temannya.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "すみません。大人[おとな]の チケットを 4枚[まい] ください。それから、サンドイッチを 四[よっ]つ お願[ねが]いします。",
                id: "Permisi. Tolong tiket dewasa 4 lembar. Lalu, tolong roti lapis 4 buah."
              },
              {
                speaker: "店員[てんいん]",
                gender: "female",
                slot: 1,
                jp: "はい、チケット 4枚[まい]と サンドイッチ 四[よっ]つですね。",
                id: "Baik, tiket 4 lembar dan roti lapis 4 buah ya."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "あ、すみません。友達[ともだち]が 1人[ひとり] 来[き]ません。全部[ぜんぶ]で 3人[さんにん]です。ですから、チケットは 3枚[まい]だけ ください。サンドイッチは 4つで いいです。",
                id: "Oh, maaf. Teman saya 1 orang tidak datang. Semuanya jadi 3 orang. Jadi, tiketnya 3 lembar saja. Roti lapisnya tetap 4 buah saja."
              },
              {
                speaker: "店員[てんいん]",
                gender: "female",
                slot: 1,
                jp: "わかりました。チケットが 3枚[まい]と サンドイッチが 四[よっ]つですね。",
                id: "Dimengerti. Tiket 3 lembar dan roti lapis 4 buah ya."
              }
            ],
            prompt: "男[おとこ]の 人[ひと]は チケットと サンドイッチを いくつ 買[か]いますか。",
            promptId: "Berapa banyak tiket dan roti lapis yang dibeli oleh laki-laki tersebut?",
            options: [
              "チケットを 4枚[まい]と サンドイッチを 四[よっ]つ",
              "チケットを 3枚[まい]と サンドイッチを 四[よっ]つ",
              "チケットを 3枚[まい]と サンドイッチを 三[みっ]つ",
              "チケットを 1枚[まい]と サンドイッチを 三[みっ]つ"
            ],
            optionsId: [
              "Tiket 4 lembar dan roti lapis 4 buah",
              "Tiket 3 lembar dan roti lapis 4 buah",
              "Tiket 3 lembar dan roti lapis 3 buah",
              "Tiket 1 lembar dan roti lapis 3 buah"
            ],
            answer: 1,
            quickAnswer: "1 teman batal datang sehingga tiket berubah menjadi 3枚だけ, sedangkan roti lapis tetap 四つ.",
            explain: "Walaupun jumlah orang berkurang 1 menjadi 3 orang (3人) dan tiket dikurangi menjadi 3 lembar saja (3枚だけ), pembeli menegaskan bahwa roti lapis tetap 4 buah (サンドイッチは 4つで いいです).",
            optionExplains: [
              "Salah: 4 lembar adalah pesanan awal sebelum mengetahui 1 teman tidak datang.",
              "Benar: tiket dikurangi menjadi 3枚, sedangkan roti lapis tetap 四つ sesuai konfirmasi akhir.",
              "Salah: hanya tiket yang berkurang menjadi 3, roti lapis tidak ikut dikurangi.",
              "Salah: 1 orang adalah jumlah teman yang tidak jadi datang, bukan jumlah tiket yang dibeli."
            ]
          },
          {
            id: "ch11_s3_2",
            mondaiType: "point",
            mondaiLabel: "Mondai 2: Pemahaman Poin (ポイント理解)",
            situation: "Dua mahasiswa membahas jadwal kelas bahasa Jepang dan latihan renang pada minggu ini.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "アンさん、1週間[しゅうかん]に 何回[なんかい] 日本語[にほんご]の クラスが ありますか。",
                id: "An, dalam 1 minggu ada berapa kali kelas bahasa Jepang?"
              },
              {
                speaker: "アン",
                gender: "male",
                slot: 1,
                jp: "いつもは 火曜日[かようび]と 金曜日[きんようび]、1週間[しゅうかん]に 2回[にかい] あります。",
                id: "Biasanya hari Selasa dan Jumat, 2 kali dalam seminggu."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "今週[こんしゅう]も 2回[にかい] ありますか。",
                id: "Minggu ini juga ada 2 kali?"
              },
              {
                speaker: "アン",
                gender: "male",
                slot: 1,
                jp: "いいえ、今週[こんしゅう]の 金曜日[きんようび]は 休[やす]みですから、火曜日[かようび]の 1回[いっかい]だけです。日曜日[にちようび]は プールへ 1回[いっかい] 行[い]きます。",
                id: "Tidak, hari Jumat minggu ini libur, jadi hanya 1 kali pada hari Selasa saja. Hari Minggu saya pergi ke kolam renang 1 kali."
              }
            ],
            prompt: "今週[こんしゅう] 日本語[にほんご]の クラスは 何回[なんかい] ありますか。",
            promptId: "Minggu ini ada berapa kali kelas bahasa Jepang?",
            options: [
              "2回[にかい] あります。",
              "3回[さんかい] あります。",
              "今週[こんしゅう]は 休[やす]みです。",
              "一回[いっかい]だけ あります。"
            ],
            optionsId: [
              "Ada 2 kali.",
              "Ada 3 kali.",
              "Minggu ini libur semuanya.",
              "Hanya ada 1 kali."
            ],
            answer: 3,
            quickAnswer: "Biasanya 2回, tapi Jumat minggu ini libur sehingga hanya 火曜日の 1回だけ.",
            explain: "Pada jadwal normal kelas diadakan 2 kali seminggu, namun pertanyaan fokus pada minggu ini (今週). Karena Jumat libur, kelas bahasa Jepang minggu ini hanya berlangsung 1 kali pada hari Selasa (1回だけ).",
            optionExplains: [
              "Salah: 2 kali adalah jadwal biasanya (いつもは), bukan jadwal minggu ini.",
              "Salah: 3 kali tidak disebutkan (kegiatan renang tidak dihitung sebagai kelas bahasa Jepang).",
              "Salah: yang libur hanya hari Jumat, hari Selasa tetap ada kelas.",
              "Benar: sesuai pernyataan 今週の 金曜日は 休みですから、火曜日の 1回だけです."
            ]
          },
          {
            id: "ch11_s3_3",
            mondaiType: "quick_response",
            mondaiLabel: "Mondai 3: Respons Cepat (即時応答)",
            situation: "Seorang tamu menanyakan jumlah komputer yang tersedia di ruang kerja.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "この 事務所[じむしょ]に パソコンが 何台[なんだい] ありますか。",
                id: "Di kantor ini ada berapa unit komputer?"
              }
            ],
            prompt: "女[おんな]の 人[ひと]は 何[なん]と 答[こた]えますか。",
            promptId: "Apa jawaban perempuan tersebut?",
            options: [
              "10人[じゅうにん] います。",
              "10時間[じゅうじかん] かかります。",
              "10台[じゅうだい] あります。",
              "10枚[じゅうまい] ください。"
            ],
            optionsId: [
              "Ada 10 orang.",
              "Memakan waktu 10 jam.",
              "Ada 10 unit.",
              "Tolong 10 lembar."
            ],
            answer: 2,
            quickAnswer: "Pertanyaan 何台 ありますか (berapa unit) dijawab dengan satuan ～台 (10台 あります).",
            explain: "Mesin, kendaraan, dan perangkat elektronik seperti komputer dihitung memakai satuan ～台 (だい) dan kata kerja keberadaan benda mati あります.",
            optionExplains: [
              "Salah: ～人 dan います dipakai untuk menghitung orang.",
              "Salah: ～時間 かかります menyatakan durasi jam, bukan jumlah unit.",
              "Benar: menjawab jumlah unit komputer menggunakan 10台 あります.",
              "Salah: ～枚 adalah satuan benda tipis seperti kertas, serta ください tidak menjawab pertanyaan."
            ]
          },
          {
            id: "ch11_s3_4",
            mondaiType: "nuance",
            mondaiLabel: "Mondai 4: Nuansa & Pemahaman Utuh (発話表現・意図)",
            situation: "Seorang wanita mengirim buku dan surat ke luar negeri di kantor pos dan memilih jenis pengirimannya.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "カリナさん、その 荷物[にもつ]は 航空便[こうくうびん]で 出[だ]しますか。",
                id: "Karina, barang itu dikirim lewat pos udara?"
              },
              {
                speaker: "カリナ",
                gender: "female",
                slot: 1,
                jp: "いいえ、この 本[ほん]は 重[おも]いですから、船便[ふなびん]で 出[だ]します。",
                id: "Tidak, karena buku ini berat, saya kirim lewat pos laut."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "船便[ふなびん]は どのくらい かかりますか。",
                id: "Pos laut memakan waktu berapa lama?"
              },
              {
                speaker: "カリナ",
                gender: "female",
                slot: 1,
                jp: "1ヶ月[かげつ]ぐらい かかります。航空便[こうくうびん]は 1週間[しゅうかん]ぐらいですが、この 本[ほん]は すぐ 使[つか]いませんから。この 手紙[てがみ]だけ 航空便[こうくうびん]で 出[だ]します。",
                id: "Memakan waktu sekitar 1 bulan. Pos udara sekitar 1 minggu, tapi buku ini tidak langsung saya pakai. Hanya surat ini saja yang saya kirim lewat pos udara."
              }
            ],
            prompt: "カリナさんの 話[はなし]で 正[ただ]しいのは どれですか。",
            promptId: "Manakah pernyataan yang benar sesuai cerita Karina?",
            options: [
              "本[ほん]は 船便[ふなびん]で、手紙[てがみ]だけ 航空便[こうくうびん]で 出[だ]します。",
              "本[ほん]も 手紙[てがみ]も 航空便[こうくうびん]で 出[だ]します。",
              "船便[ふなびん]は 1週間[しゅうかん]ぐらい かかります。",
              "本[ほん]は 1週間[しゅうかん]で 国[くに]へ 着[つ]きます。"
            ],
            optionsId: [
              "Buku dikirim lewat pos laut, dan hanya surat saja yang dikirim lewat pos udara.",
              "Baik buku maupun surat dikirim lewat pos udara.",
              "Pos laut memakan waktu sekitar 1 minggu.",
              "Buku sampai di negara asal dalam 1 minggu."
            ],
            answer: 0,
            quickAnswer: "Buku dikirim via 船便 (1 bulan), dan hanya surat (手紙だけ) via 航空便 (1 minggu).",
            explain: "Karina membedakan cara pengiriman: buku yang berat dikirim lewat pos laut (船便, sekitar 1か月), sedangkan hanya suratnya saja yang dikirim lewat pos udara (手紙だけ 航空便で 出します).",
            optionExplains: [
              "Benar: membedakan pengiriman buku (船便) dan surat saja (手紙だけ 航空便) secara tepat.",
              "Salah: buku tidak dikirim lewat pos udara karena berat.",
              "Salah: 1 minggu adalah durasi pos udara, bukan pos laut (1か月).",
              "Salah: karena buku dikirim lewat pos laut, waktu tempuhnya sekitar 1 bulan, bukan 1 minggu."
            ]
          }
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
    ],
    extraSessions: [
      {
        session: 2,
        label: "Situasi Sehari-hari / Kerja",
        title: "Ulasan Restoran, Cuaca Perjalanan, & Perbandingan Kerja",
        grammarFocus: "Lampau kata sifat (～でした・～かったです・～くなかったです・～じゃありませんでした), perbandingan (～より～ほうが・どちらが・いちばん)",
        questions: [
          {
            id: "ch12_s2_1",
            mondaiType: "task",
            mondaiLabel: "Mondai 1: Pemahaman Tugas (課題理解)",
            situation: "Dua rekan kantor membicarakan kesan mereka setelah makan siang di dua restoran dekat kantor minggu lalu.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "先週[せんしゅう]、「桜[さくら]」と「富士[ふじ]」へ 昼[ひる]ごはんを 食[た]べに 行[い]きましたね。どうでしたか。",
                id: "Minggu lalu pergi makan siang ke 'Sakura' dan 'Fuji' ya. Bagaimana kesannya?"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "「桜[さくら]」は 安[やす]かったですが、人[ひと]が 多[おお]かったです。ちょっと うるさかったです。",
                id: "'Sakura' murah, tetapi orangnya banyak. Agak berisik."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "「富士[ふじ]」は どうでしたか。",
                id: "Kalau 'Fuji' bagaimana?"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "「富士[ふじ]」は「桜[さくら]」より 高[たか]かったです。でも、静[しず]かでした。それに、料理[りょうり]は「富士[ふじ]」の ほうが おいしかったです。",
                id: "'Fuji' lebih mahal daripada 'Sakura'. Tetapi, tenang. Lagipula, masakannya lebih enak 'Fuji'."
              }
            ],
            prompt: "「富士[ふじ]」は どうでしたか。",
            promptId: "Bagaimana kesan restoran 'Fuji' menurut laki-laki tersebut?",
            options: [
              "桜[さくら]より 安[やす]かったですが、うるさかったです。",
              "桜[さくら]より おいしくなかったですが、安[やす]かったです。",
              "桜[さくら]より 人[ひと]が 多[おお]かったです。",
              "桜[さくら]より 高[たか]かったです。でも、静[しず]かでした。料理[りょうり]も おいしかったです。"
            ],
            optionsId: [
              "Lebih murah daripada 'Sakura', tetapi berisik.",
              "Tidak lebih enak daripada 'Sakura', tetapi murah.",
              "Lebih banyak orang daripada 'Sakura'.",
              "Lebih mahal daripada 'Sakura', tetapi tenang dan enak."
            ],
            answer: 3,
            quickAnswer: "'富士' memang lebih mahal (高かった), namun tenang (静かでした) dan masakannya lebih enak (おいしかったです).",
            explain: "Laki-laki membandingkan kedua restoran dengan bentuk lampau kata sifat: 'Sakura' murah tapi ramai/berisik, sedangkan 'Fuji' lebih mahal daripada 'Sakura' tetapi suasananya tenang dan masakannya lebih lezat.",
            optionExplains: [
              "Salah: murah dan berisik adalah ciri restoran 'Sakura', bukan 'Fuji'.",
              "Salah: masakan 'Fuji' justru lebih enak (おいしかったです), bukan tidak enak.",
              "Salah: yang banyak orang adalah restoran 'Sakura'.",
              "Benar: merangkum dengan akurat tiga sifat 'Fuji' (lebih mahal, tenang, lebih enak)."
            ]
          },
          {
            id: "ch12_s2_2",
            mondaiType: "point",
            mondaiLabel: "Mondai 2: Pemahaman Poin (ポイント理解)",
            situation: "Dua teman membicarakan kota-kota di Jepang yang paling dingin saat mereka berwisata tahun lalu.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "ミラーさんは 去年[きょねん] 東京[とうきょう]と 京都[きょうと]と 札幌[さっぽろ]へ 行[い]きましたね。どこが いちばん 寒[さむ]かったですか。",
                id: "Bu Miller tahun lalu pergi ke Tokyo, Kyoto, dan Sapporo ya. Mana yang paling dingin?"
              },
              {
                speaker: "ミラー",
                gender: "female",
                slot: 1,
                jp: "東京[とうきょう]は あまり 寒[さむ]くなかったです。京都[きょうと]は 寒[さむ]かったですが、札幌[さっぽろ]が いちばん 寒[さむ]かったです。",
                id: "Tokyo tidak terlalu dingin. Kyoto dingin, tetapi Sapporo yang paling dingin."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "そうですか。札幌[さっぽろ]は どうでしたか。",
                id: "Begitu ya. Sapporo bagaimana?"
              },
              {
                speaker: "ミラー",
                gender: "female",
                slot: 1,
                jp: "とても きれいでした。魚[さかな]も いちばん おいしかったです。",
                id: "Sangat indah. Ikannya juga paling enak."
              }
            ],
            prompt: "ミラーさんの 話[はなし]で、どこが いちばん 寒[さむ]かったですか。",
            promptId: "Menurut cerita Bu Miller, di mana yang paling dingin?",
            options: [
              "札幌[さっぽろ]が いちばん 寒[さむ]かったです。",
              "京都[きょうと]が いちばん 寒[さむ]かったです。",
              "東京[とうきょう]が いちばん 寒[さむ]かったです。",
              "どこも あまり 寒[さむ]くなかったです。"
            ],
            optionsId: [
              "Sapporo yang paling dingin.",
              "Kyoto yang paling dingin.",
              "Tokyo yang paling dingin.",
              "Semuanya tidak terlalu dingin."
            ],
            answer: 0,
            quickAnswer: "Untuk 3 tempat (Tokyo, Kyoto, Sapporo), superlatifnya adalah 札幌が いちばん 寒かったです.",
            explain: "Saat membandingkan tiga kota atau lebih, digunakan kata tanya どこが いちばん ～ですか. Bu Miller menyebut Tokyo tidak terlalu dingin, Kyoto dingin, dan Sapporo yang paling dingin (札幌が いちばん 寒かったです).",
            optionExplains: [
              "Benar: Bu Miller secara langsung menyebut Sapporo paling dingin serta ikannya paling enak.",
              "Salah: Kyoto memang dingin, namun bukan yang paling dingin.",
              "Salah: Tokyo tidak terlalu dingin (あまり 寒くなかったです).",
              "Salah: Kyoto dan Sapporo sama-sama dingin."
            ]
          },
          {
            id: "ch12_s2_3",
            mondaiType: "quick_response",
            mondaiLabel: "Mondai 3: Respons Cepat (即時応答)",
            situation: "Seorang rekan kerja menanyakan suasana pesta penyambutan perusahaan kemarin.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "きのうの 会社[かいしゃ]の パーティーは にぎやかでしたか。",
                id: "Apakah pesta perusahaan kemarin ramai/meriah?"
              }
            ],
            prompt: "女[おんな]の 人[ひと]は 何[なん]と 答[こた]えますか。",
            promptId: "Apa jawaban perempuan tersebut?",
            options: [
              "はい、とても にぎやかです。",
              "いいえ、にぎやかじゃ ありません。",
              "いいえ、あまり にぎやかじゃ ありませんでした。",
              "いいえ、にぎやかじゃ くなかったです。"
            ],
            optionsId: [
              "Ya, sangat ramai (bentuk sekarang).",
              "Tidak, tidak ramai (bentuk sekarang).",
              "Tidak, tidak terlalu ramai (bentuk lampau).",
              "Tidak, tidak ramai (konjugasi keliru)."
            ],
            answer: 2,
            quickAnswer: "にぎやか adalah kata sifat-な sehingga bentuk negatif lampau resminya adalah にぎやかじゃ ありませんでした.",
            explain: "Pertanyaan tentang acara kemarin (きのう) memakai bentuk lampau ～でしたか. Karena にぎやか termasuk kata sifat-な, bentuk negatif lampaunya adalah ～じゃ ありませんでした (atau では ありませんでした), bukan ～くなかったです dan bukan bentuk sekarang.",
            optionExplains: [
              "Salah: memakai bentuk non-lampau です padahal membahas pesta kemarin.",
              "Salah: memakai bentuk negatif non-lampau じゃ ありません.",
              "Benar: bentuk negatif lampau kata sifat-な yang tepat adalah にぎやかじゃ ありませんでした.",
              "Salah: akhiran くなかったです hanya berlaku untuk kata sifat-い, tidak bisa dipakai untuk kata sifat-な."
            ]
          },
          {
            id: "ch12_s2_4",
            mondaiType: "nuance",
            mondaiLabel: "Mondai 4: Nuansa & Pemahaman Utuh (発話表現・意図)",
            situation: "Dua karyawan membandingkan kesibukan kerja bulan lalu dan minggu lalu.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "佐藤[さとう]さん、先月[せんげつ]の 仕事[しごと]は 忙[いそが]しかったですか。",
                id: "Pak Sato, apakah pekerjaan bulan lalu sibuk?"
              },
              {
                speaker: "佐藤[さとう]",
                gender: "male",
                slot: 1,
                jp: "はい、とても 忙[いそが]しかったです。毎日[まいにち] 大変[たいへん]でした。",
                id: "Ya, sangat sibuk. Setiap hari berat."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "先週[せんしゅう]も 忙[いそが]しかったですか。",
                id: "Minggu lalu juga sibuk?"
              },
              {
                speaker: "佐藤[さとう]",
                gender: "male",
                slot: 1,
                jp: "いいえ、先週[せんしゅう]は あまり 忙[いそが]しくなかったです。先月[せんげつ]より ずっと 暇[ひま]でした。",
                id: "Tidak, minggu lalu tidak terlalu sibuk. Jauh lebih senggang daripada bulan lalu."
              }
            ],
            prompt: "佐藤[さとう]さんの 仕事[しごと]は どうでしたか。",
            promptId: "Bagaimana pekerjaan Pak Sato?",
            options: [
              "先月[せんげつ]も 先週[せんしゅう]も とても 忙[いそが]しかったです。",
              "先月[せんげつ]は とても 忙[いそが]しかったですが、先週[せんしゅう]は あまり 忙[いそが]しくなかったです。",
              "先週[せんしゅう]は 先月[せんげつ]より 大変[たいへん]でした。",
              "先月[せんげつ]は 暇[ひま]でしたが、先週[せんしゅう]は 忙[いそが]しかったです。"
            ],
            optionsId: [
              "Baik bulan lalu maupun minggu lalu sangat sibuk.",
              "Bulan lalu sangat sibuk, tetapi minggu lalu tidak terlalu sibuk.",
              "Minggu lalu lebih berat daripada bulan lalu.",
              "Bulan lalu senggang, tetapi minggu lalu sibuk."
            ],
            answer: 1,
            quickAnswer: "先月は とても 忙しかった (bulan lalu sibuk), tetapi 先週は あまり 忙しくなかった (minggu lalu tidak terlalu sibuk).",
            explain: "Pak Sato membedakan kondisi dua waktu lampau: bulan lalu sangat sibuk dan berat (忙しかったです・大変でした), sedangkan minggu lalu tidak terlalu sibuk (あまり 忙しくなかったです) dan lebih senggang daripada bulan lalu.",
            optionExplains: [
              "Salah: minggu lalu tidak sibuk.",
              "Benar: membedakan kondisi bulan lalu dan minggu lalu dengan tepat.",
              "Salah: bulan lalu yang berat, bukan minggu lalu.",
              "Salah: waktunya terbalik antara bulan lalu dan minggu lalu."
            ]
          }
        ]
      },
      {
        session: 3,
        label: "Tantangan Gaya Ujian",
        title: "Uji Dengar: Perbandingan Kompleks & Negatif Lampau",
        grammarFocus: "Perbandingan dua hal (～より～ほうが), superlatif (～の中で～がいちばん), bentuk negatif lampau kata sifat-い dan -な",
        questions: [
          {
            id: "ch12_s3_1",
            mondaiType: "task",
            mondaiLabel: "Mondai 1: Pemahaman Tugas (課題理解)",
            situation: "Dua rekan membahas dua hotel tempat mereka menginap saat perjalanan dinas kemarin.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "きのうの ホテルは どうでしたか。「青[あお]いホテル」は 駅[えき]から 近[ちか]かったですか。",
                id: "Hotel kemarin bagaimana? Apakah 'Hotel Aoi' dekat dari stasiun?"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "いいえ、「青[あお]いホテル」は あまり 近[ちか]くなかったです。「みどりホテル」の ほうが 駅[えき]から 近[ちか]かったです。",
                id: "Tidak, 'Hotel Aoi' tidak terlalu dekat. 'Hotel Midori' lebih dekat dari stasiun."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "そうですか。部屋[へや]は どちらが 広[ひろ]かったですか。",
                id: "Begitu ya. Kamarnya mana yang lebih luas?"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "「みどりホテル」の ほうが 広[ひろ]かったですよ。でも、「青[あお]いホテル」の ほうが 新[あたら]しかったです。",
                id: "'Hotel Midori' lebih luas lho. Tetapi, 'Hotel Aoi' lebih baru."
              }
            ],
            prompt: "男[おとこ]の 人[ひと]の 話[はなし]で 正[ただ]しいのは どれですか。",
            promptId: "Manakah pernyataan yang benar sesuai cerita laki-laki tersebut?",
            options: [
              "青[あお]いホテルの ほうが 駅[えき]から 近[ちか]かったです。",
              "青[あお]いホテルの ほうが 部屋[へや]が 広[ひろ]かったです。",
              "みどりホテルは 駅[えき]から 近[ちか]かったです。部屋[へや]も 広[ひろ]かったです。でも、青[あお]いホテルの ほうが 新[あたら]しかったです。",
              "みどりホテルの ほうが 新[あたら]しかったです。"
            ],
            optionsId: [
              "'Hotel Aoi' lebih dekat dari stasiun.",
              "'Hotel Aoi' kamarnya lebih luas.",
              "'Hotel Midori' dekat dari stasiun dan luas, tetapi 'Hotel Aoi' lebih baru.",
              "'Hotel Midori' lebih baru."
            ],
            answer: 2,
            quickAnswer: "Hotel Midori: lebih dekat & lebih luas; Hotel Aoi: lebih baru (新しい).",
            explain: "Meskipun dugaan awal wanita adalah Hotel Aoi lebih dekat, pria menjelaskan bahwa Hotel Midori lebih dekat dari stasiun dan kamarnya lebih luas, sedangkan keunggulan Hotel Aoi adalah bangunannya lebih baru (新しかったです).",
            optionExplains: [
              "Salah: yang lebih dekat dari stasiun adalah Hotel Midori.",
              "Salah: kamar Hotel Midori yang lebih luas, bukan Hotel Aoi.",
              "Benar: seluruh poin perbandingan kedua hotel sesuai dengan isi dialog.",
              "Salah: yang lebih baru adalah Hotel Aoi."
            ]
          },
          {
            id: "ch12_s3_2",
            mondaiType: "point",
            mondaiLabel: "Mondai 2: Pemahaman Poin (ポイント理解)",
            situation: "Dua teman membicarakan olahraga yang disukai dan paling disukai masing-masing.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "グプタさんは スポーツの 中[なか]で 何[なに]が いちばん 好[す]きですか。",
                id: "Pak Gupta, di antara olahraga, apa yang paling Anda suka?"
              },
              {
                speaker: "グプタ",
                gender: "male",
                slot: 1,
                jp: "私[わたし]は テニスも サッカーも 好[す]きですが、水泳[すいえい]が いちばん 好[す]きです。",
                id: "Saya suka tenis maupun sepak bola, tetapi paling suka renang."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "そうですか。私[わたし]は バドミントンが いちばん 好[す]きです。",
                id: "Begitu ya. Saya paling suka bulu tangkis."
              },
              {
                speaker: "グプタ",
                gender: "male",
                slot: 1,
                jp: "バドミントンも いいですよね。でも、水泳[すいえい]は 夏[なつ] とても 気持[きも]ちが いいですから。",
                id: "Bulu tangkis juga bagus ya. Tapi, renang saat musim panas sangat terasa menyegarkan."
              }
            ],
            prompt: "グプタさんは どの スポーツが いちばん 好[す]きですか。",
            promptId: "Olahraga mana yang paling disukai oleh Pak Gupta?",
            options: [
              "テニスが いちばん 好[す]きです。",
              "水泳[すいえい]が いちばん 好[す]きです。",
              "サッカーが いちばん 好[す]きです。",
              "バドミントンが いちばん 好[す]きです。"
            ],
            optionsId: [
              "Paling suka tenis.",
              "Paling suka renang.",
              "Paling suka sepak bola.",
              "Paling suka bulu tangkis."
            ],
            answer: 1,
            quickAnswer: "Gupta suka tenis dan sepak bola, namun menyatakan 水泳が いちばん 好きです.",
            explain: "Tenis dan sepak bola memang disebutkan disukai, dan bulu tangkis adalah favorit si perempuan. Favorit utama Pak Gupta adalah renang (水泳が いちばん 好きです).",
            optionExplains: [
              "Salah: tenis hanya disebut disukai, bukan yang paling disukai.",
              "Benar: Pak Gupta menegaskan 水泳が いちばん 好きです.",
              "Salah: sepak bola bukan pilihan paling favoritnya.",
              "Salah: bulu tangkis adalah olahraga favorit lawan bicara perempuannya."
            ]
          },
          {
            id: "ch12_s3_3",
            mondaiType: "quick_response",
            mondaiLabel: "Mondai 3: Respons Cepat (即時応答)",
            situation: "Seorang teman menanyakan kesan tentang film yang ditonton minggu lalu.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "先週[せんしゅう]の 映画[えいが]は おもしろかったですか。",
                id: "Apakah film minggu lalu menarik?"
              }
            ],
            prompt: "男[おとこ]の 人[ひと]は 何[なん]と 答[こた]えますか。",
            promptId: "Apa jawaban laki-laki tersebut?",
            options: [
              "いいえ、あまり おもしろくなかったです。",
              "はい、あまり おもしろくなかったです。",
              "いいえ、おもしろいじゃ ありませんでした。",
              "はい、おもしろいです。"
            ],
            optionsId: [
              "Tidak, tidak terlalu menarik.",
              "Ya, tidak terlalu menarik.",
              "Tidak, tidak menarik (konjugasi keliru).",
              "Ya, menarik (bentuk non-lampau)."
            ],
            answer: 0,
            quickAnswer: "Negatif lampau kata sifat-い おもしろい adalah おもしろくなかったです (diawali いいえ).",
            explain: "Pertanyaan berbentuk lampau おもしろかったですか. Jika menjawab negatif, digunakan いいえ diikuti konjugasi negatif lampau kata sifat-い yaitu おもしろくなかったです.",
            optionExplains: [
              "Benar: konsisten antara いいえ dan konjugasi negatif lampau kata sifat-い.",
              "Salah: はい tidak cocok dipasangkan dengan bentuk negatif あまり ～くなかったです.",
              "Salah: kata sifat-い tidak boleh dikonjugasikan dengan じゃ ありませんでした.",
              "Salah: tidak memakai bentuk lampau (seharusnya おもしろかったです)."
            ]
          },
          {
            id: "ch12_s3_4",
            mondaiType: "nuance",
            mondaiLabel: "Mondai 4: Nuansa & Pemahaman Utuh (発話表現・意図)",
            situation: "Dua orang membandingkan cuaca musim panas tahun ini dengan tahun lalu.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "今年[ことし]の 夏[なつ]は 去年[きょねん]の 夏[なつ]より 暑[あつ]かったですか。",
                id: "Apakah musim panas tahun ini lebih panas daripada musim panas tahun lalu?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "いいえ、去年[きょねん]の ほうが ずっと 暑[あつ]かったです。雨[あめ]も 少[すく]なかったですから。",
                id: "Tidak, tahun lalu jauh lebih panas. Karena hujannya juga sedikit."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "そうですか。じゃあ、今年[ことし]は 涼[すず]しかったですね。",
                id: "Begitu ya. Kalau begitu, tahun ini sejuk ya."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "ええ。今年[ことし]の 夏[なつ]は 雨[あめ]が 多[おお]かったですから、去年[きょねん]より 涼[すず]しかったです。",
                id: "Ya. Musim panas tahun ini karena hujannya banyak, lebih sejuk daripada tahun lalu."
              }
            ],
            prompt: "去年[きょねん]の 夏[なつ]は どうでしたか。",
            promptId: "Bagaimana musim panas tahun lalu menurut dialog tersebut?",
            options: [
              "今年[ことし]より 涼[すず]しかったです。雨[あめ]も 多[おお]かったです。",
              "今年[ことし]と 同[おな]じぐらい 暑[あつ]かったです。",
              "あまり 暑[あつ]くなかったですが、雨[あめ]が 少[すく]なかったです。",
              "今年[ことし]より ずっと 暑[あつ]かったです。雨[あめ]も 少[すく]なかったです。"
            ],
            optionsId: [
              "Lebih sejuk daripada tahun ini, dan hujannya banyak.",
              "Sama panasnya dengan tahun ini.",
              "Tidak terlalu panas, tetapi hujannya sedikit.",
              "Jauh lebih panas daripada tahun ini, dan hujannya sedikit."
            ],
            answer: 3,
            quickAnswer: "Tahun lalu: 去年の ほうが ずっと 暑かった (jauh lebih panas) dan 雨も 少なかった (hujannya sedikit).",
            explain: "Perhatikan fokus pertanyaan: yang ditanyakan adalah musim panas tahun lalu (去年), bukan tahun ini. Perempuan menegaskan bahwa tahun lalu jauh lebih panas daripada tahun ini karena hujannya sedikit.",
            optionExplains: [
              "Salah: sejuk dan banyak hujan adalah kondisi musim panas tahun ini (今年).",
              "Salah: keduanya tidak sama panasnya; tahun lalu jauh lebih panas.",
              "Salah: tahun lalu sangat panas, bukan tidak terlalu panas.",
              "Benar: cocok dengan pernyataan 去年の ほうが ずっと 暑かったです dan 雨も 少なかったですから."
            ]
          }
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
    ],
    extraSessions: [
      {
        session: 2,
        label: "Situasi Sehari-hari / Kerja",
        title: "Keinginan Belanja, Istirahat Kerja, & Rencana Akhir Pekan",
        grammarFocus: "N が ほしいです, V-ます + たいです, Tempat へ V-ます / N に 行きます・来ます・帰ります",
        questions: [
          {
            id: "ch13_s2_1",
            mondaiType: "task",
            mondaiLabel: "Mondai 1: Pemahaman Tugas (課題理解)",
            situation: "Pada Jumat sore di kantor, dua rekan kerja membicarakan rencana kegiatan akhir pekan.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "田中[たなか]さん、あしたの 土曜日[どようび]は 何[なに]を しますか。",
                id: "Bu Tanaka, besok hari Sabtu mau melakukan apa?"
              },
              {
                speaker: "田中[たなか]",
                gender: "female",
                slot: 1,
                jp: "午前[ごぜん]は 駅[えき]の 前[まえ]の 本屋[ほんや]へ 日本語[にほんご]の 辞書[じしょ]を 買[か]いに 行[い]きます。",
                id: "Pagi hari saya pergi ke toko buku di depan stasiun untuk membeli kamus bahasa Jepang."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "そうですか。午後[ごご]は 一緒[いっしょ]に 美術館[びじゅつかん]へ 行[い]きませんか。",
                id: "Begitu ya. Siangnya mau pergi ke museum seni bersama?"
              },
              {
                speaker: "田中[たなか]",
                gender: "female",
                slot: 1,
                jp: "すみません。午後[ごご]は 公園[こうえん]へ 散歩[さんぽ]に 行[い]きたいです。天気[てんき]が いいですから。",
                id: "Maaf. Siangnya saya ingin pergi jalan-jalan ke taman. Karena cuacanya bagus."
              }
            ],
            prompt: "田中[たなか]さんは 土曜日[どようび]の 午後[ごご] どこへ 行[い]きますか。",
            promptId: "Ke mana Bu Tanaka pergi pada hari Sabtu siang/sore?",
            options: [
              "駅[えき]の 前[まえ]の 本屋[ほんや]へ 行[い]きます。",
              "公園[こうえん]へ 散歩[さんぽ]に 行[い]きます。",
              "美術館[びじゅつかん]へ 絵[え]を 見[み]に 行[い]きます。",
              "どこへも 行[い]きません。"
            ],
            optionsId: [
              "Pergi ke toko buku di depan stasiun.",
              "Pergi jalan-jalan ke taman.",
              "Pergi ke museum seni untuk melihat lukisan.",
              "Tidak pergi ke mana pun."
            ],
            answer: 1,
            quickAnswer: "Pagi ke toko buku (本屋), sedangkan siang/sore (午後) ingin jalan-jalan ke taman (公園へ 散歩に).",
            explain: "Pertanyaan menanyakan rencana pada Sabtu sore/siang (土曜日の 午後). Bu Tanaka pergi ke toko buku pada pagi hari (午前), lalu menolak ajakan ke museum seni dan memilih pergi jalan-jalan ke taman pada siang hari (午後は 公園へ 散歩に).",
            optionExplains: [
              "Salah: ke toko buku dilakukan pada pagi hari (午前), bukan siang/sore.",
              "Benar: sesuai ucapannya 午後は 公園へ 散歩に 行きたいです.",
              "Salah: ajakan ke museum seni ditolak dengan すみません.",
              "Salah: ia pergi ke dua tempat pada hari Sabtu."
            ]
          },
          {
            id: "ch13_s2_2",
            mondaiType: "point",
            mondaiLabel: "Mondai 2: Pemahaman Poin (ポイント理解)",
            situation: "Dua rekan kerja membicarakan barang yang sedang mereka inginkan saat ini.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "ワットさんは 今[いま] 何[なに]が いちばん 欲[ほ]しいですか。",
                id: "Pak Watt, sekarang apa yang paling Anda inginkan?"
              },
              {
                speaker: "ワット",
                gender: "male",
                slot: 1,
                jp: "そうですね。先月[せんげつ]までは 新[あたら]しい 自転車[じてんしゃ]が 欲[ほ]しかったです。",
                id: "Hmm, sampai bulan lalu saya menginginkan sepeda baru."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "じゃあ、自転車[じてんしゃ]を 買[か]いますか。",
                id: "Kalau begitu, mau membeli sepeda?"
              },
              {
                speaker: "ワット",
                gender: "male",
                slot: 1,
                jp: "いいえ、家[いえ]に 自転車[じてんしゃ]が ありますから、もう 大丈夫[だいじょうぶ]です。今[いま]は 新[あたら]しい パソコンが 欲[ほ]しいです。",
                id: "Tidak, di rumah ada sepeda, jadi sudah tidak perlu. Sekarang saya ingin komputer baru."
              }
            ],
            prompt: "ワットさんは 今[いま] 何[なに]が 欲[ほ]しいですか。",
            promptId: "Apa yang diinginkan oleh Pak Watt sekarang?",
            options: [
              "新[あたら]しい 自転車[じてんしゃ]が 欲[ほ]しいです。",
              "古[ふる]い 自転車[じてんしゃ]が 欲[ほ]しいです。",
              "新[あたら]しい パソコンが 欲[ほ]しいです。",
              "今[いま] 何[なに]も 欲[ほ]しくないです。"
            ],
            optionsId: [
              "Ingin sepeda baru.",
              "Ingin sepeda lama.",
              "Ingin komputer baru.",
              "Sekarang tidak ingin apa pun."
            ],
            answer: 2,
            quickAnswer: "Sampai bulan lalu ingin sepeda, tapi sekarang (今は) ingin komputer baru (パソコンが 欲しいです).",
            explain: "Perhatikan perbedaan waktu lampau 欲しかったです (dulu ingin sepeda sampai bulan lalu) dengan kondisi sekarang 今は 新しい パソコンが 欲しいです (sekarang ingin komputer baru).",
            optionExplains: [
              "Salah: sepeda baru adalah keinginan sampai bulan lalu (先月まで), bukan sekarang.",
              "Salah: sepeda lama sudah didapatkan dari kakaknya.",
              "Benar: Pak Watt menegaskan 今は 新しい パソコンが 欲しいです.",
              "Salah: ia tetap menginginkan komputer baru untuk pekerjaan."
            ]
          },
          {
            id: "ch13_s2_3",
            mondaiType: "quick_response",
            mondaiLabel: "Mondai 3: Respons Cepat (即時応答)",
            situation: "Seorang teman menanyakan keinginan kegiatan untuk akhir pekan ini.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "今度[こんど]の 日曜日[にちようび]は 何[なに]が したいですか。",
                id: "Hari Minggu mendatang ingin melakukan apa?"
              }
            ],
            prompt: "男[おとこ]の 人[ひと]は 何[なん]と 答[こた]えますか。",
            promptId: "Apa jawaban laki-laki tersebut?",
            options: [
              "海[うみ]へ 泳[およ]ぎに 行[い]きたいです。",
              "海[うみ]が 欲[ほ]しいです。",
              "海[うみ]を 泳[およ]ぎに 欲[ほ]しいです。",
              "はい、日曜日[にちようび]に したいです。"
            ],
            optionsId: [
              "Ingin pergi ke laut untuk berenang.",
              "Ingin laut.",
              "Ingin untuk berenang laut (tata bahasa keliru).",
              "Ya, ingin dilakukan hari Minggu."
            ],
            answer: 0,
            quickAnswer: "Pertanyaan 何が したいですか dijawab dengan kata kerja V-ます+たいです: 泳ぎに 行きたいです.",
            explain: "Pola 何が したいですか menanyakan keinginan melakukan suatu tindakan, sehingga dijawab memakai V-ます + たいです. Gabungan tujuan [Tempat] へ [V-ます] に 行きたいです (ingin pergi ke laut untuk berenang) sangat alami.",
            optionExplains: [
              "Benar: menggabungkan tujuan pergi (泳ぎに) dan keinginan tindakan (行きたいです) dengan tepat.",
              "Salah: ほしい dipakai untuk benda atau kepemilikan, tidak wajar mengatakan menginginkan laut.",
              "Salah: ほしい tidak bisa digabung langsung dengan V-ます+に.",
              "Salah: pertanyaan 何が したいですか tidak dijawab dengan はい."
            ]
          },
          {
            id: "ch13_s2_4",
            mondaiType: "nuance",
            mondaiLabel: "Mondai 4: Nuansa & Pemahaman Utuh (発話表現・意図)",
            situation: "Seorang mahasiswa asing bercerita tentang tujuan datang ke Jepang dan keinginannya saat hari libur.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "イーさんは 日本[にほん]へ 美術[びじゅつ]の 勉強[べんきょう]に 来[き]ましたね。",
                id: "Bu Lee datang ke Jepang untuk belajar seni rupa ya."
              },
              {
                speaker: "イー",
                gender: "female",
                slot: 1,
                jp: "ええ。ですから、休[やす]みの 日[ひ]に 京都[きょうと]の 美術館[びじゅつかん]へ 絵[え]を 見[み]に 行[い]きたいです。",
                id: "Ya. Oleh karena itu, pada hari libur saya ingin pergi ke museum seni di Kyoto untuk melihat lukisan."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "デパートへ 買[か]い物[もの]にも 行[い]きますか。",
                id: "Apakah pergi berbelanja juga ke department store?"
              },
              {
                speaker: "イー",
                gender: "female",
                slot: 1,
                jp: "いいえ、人[ひと]が 多[おお]いですから、デパートへは あまり 行[い]きたくないです。",
                id: "Tidak, karena orangnya banyak, saya tidak terlalu ingin pergi ke department store."
              }
            ],
            prompt: "イーさんは 休[やす]みの 日[ひ]に 何[なに]が したいですか。",
            promptId: "Apa yang ingin dilakukan Bu Lee pada hari libur?",
            options: [
              "デパートへ 買[か]い物[もの]に 行[い]きたいです。",
              "美術館[びじゅつかん]へ 美術[びじゅつ]の 勉強[べんきょう]を 教[おし]えに 行[い]きたいです。",
              "休[やす]みの 日[ひ]は どこへも 行[い]きたくないです。",
              "京都[きょうと]の 美術館[びじゅつかん]へ 絵[え]を 見[み]に 行[い]きたいです。"
            ],
            optionsId: [
              "Ingin pergi berbelanja ke department store.",
              "Ingin pergi ke museum seni untuk mengajar seni rupa.",
              "Pada hari libur tidak ingin pergi ke mana pun.",
              "Ingin pergi ke museum seni Kyoto untuk melihat lukisan."
            ],
            answer: 3,
            quickAnswer: "Bu Lee ingin melihat lukisan di museum seni Kyoto (絵を 見に 行きたい), tetapi tidak ingin ke dept. store.",
            explain: "Bu Lee menjelaskan bahwa ia datang ke Jepang untuk belajar seni (美術の 勉強に 来ました) dan pada hari libur ingin pergi melihat lukisan di museum seni Kyoto (絵を 見に 行きたい), sementara ia menolak pergi ke department store (あまり 行きたくないです).",
            optionExplains: [
              "Salah: ia justru menyatakan tidak terlalu ingin pergi ke department store.",
              "Salah: ia bukan mengajar seni rupa, melainkan ingin melihat lukisan.",
              "Salah: ia ingin pergi ke Kyoto, bukan tidak ke mana pun.",
              "Benar: sesuai dengan tujuan dan keinginannya di kalimat kedua."
            ]
          }
        ]
      },
      {
        session: 3,
        label: "Tantangan Gaya Ujian",
        title: "Uji Dengar: Keinginan vs Penolakan & Perubahan Rencana",
        grammarFocus: "Pembedaan N が ほしい vs V-ます+たい, bentuk negatif keinginan (～たくない), perubahan tujuan pergi",
        questions: [
          {
            id: "ch13_s3_1",
            mondaiType: "task",
            mondaiLabel: "Mondai 1: Pemahaman Tugas (課題理解)",
            situation: "Saat jam istirahat siang, dua rekan kerja mendiskusikan tempat makan siang.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "おなかが すきましたね。あそこの カレーの 店[みせ]へ 昼[ひる]ごはんを 食[た]べに 行[い]きませんか。",
                id: "Lapar ya. Bagaimana kalau pergi ke kedai kari di sana untuk makan siang?"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "すみません。きょうは ちょっと カレーを 食[た]べたくないです。きのうの 夜[よる]も カレーでしたから。",
                id: "Maaf. Hari ini saya agak tidak ingin makan kari. Karena tadi malam juga makan kari."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "そうですか。じゃあ、何[なに]が 食[た]べたいですか。",
                id: "Begitu ya. Kalau begitu, ingin makan apa?"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "今日[きょう]は 寒[さむ]いですから、駅[えき]の 近[ちか]くの ラーメン屋[や]へ 行[い]きたいです。",
                id: "Karena hari ini dingin, saya ingin pergi ke kedai ramen dekat stasiun."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "いいですよ。私[わたし]も ラーメンが 食[た]べたいですから、一緒[いっしょ]に 行[い]きましょう。",
                id: "Boleh. Saya juga ingin makan ramen, jadi ayo pergi bersama."
              }
            ],
            prompt: "2人[ふたり]は これから どこへ 何[なに]を しに 行[い]きますか。",
            promptId: "Ke mana mereka berdua pergi dan untuk apa setelah ini?",
            options: [
              "カレーの 店[みせ]へ カレーを 食[た]べに 行[い]きます。",
              "駅[えき]の 近[ちか]くの 喫茶店[きっさてん]へ コーヒーを 飲[の]みに 行[い]きます。",
              "駅[えき]の 近[ちか]くの ラーメン屋[や]へ ラーメンを 食[た]べに 行[い]きます。",
              "スーパーへ 晩[ばん]ごはんを 買[か]いに 行[い]きます。"
            ],
            optionsId: [
              "Pergi ke kedai kari untuk makan kari.",
              "Pergi ke kafe dekat stasiun untuk minum kopi.",
              "Pergi ke kedai ramen dekat stasiun untuk makan ramen.",
              "Pergi ke supermarket untuk membeli makan malam."
            ],
            answer: 2,
            quickAnswer: "Pria menolak kari (食べたくない) dan mengusulkan ラーメン屋; wanita setuju ikut (一緒に 行きましょう).",
            explain: "Meskipun awalnya wanita mengajak makan kari, pria menolaknya karena tadi malam sudah makan kari dan mengusulkan kedai ramen dekat stasiun. Wanita menyetujui usulan tersebut dengan 一緒に 行きましょう.",
            optionExplains: [
              "Salah: pria menolak makan kari dengan カレーを 食べたくないです.",
              "Salah: tidak ada pembicaraan mengenai kafe atau kopi.",
              "Benar: keduanya sepakat pergi ke kedai ramen dekat stasiun untuk makan ramen.",
              "Salah: tujuan mereka adalah makan siang sekarang, bukan membeli makan malam."
            ]
          },
          {
            id: "ch13_s3_2",
            mondaiType: "point",
            mondaiLabel: "Mondai 2: Pemahaman Poin (ポイント理解)",
            situation: "Percakapan tentang rencana liburan musim dingin seorang karyawan asing.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "ラオさん、冬休[ふゆやす]みに 家族[かぞく]に 会[あ]いに 国[くに]へ 帰[かえ]りますか。",
                id: "Pak Rao, saat liburan musim dingin apakah pulang ke negara asal untuk bertemu keluarga?"
              },
              {
                speaker: "ラオ",
                gender: "male",
                slot: 1,
                jp: "最初[さいしょ]は 帰[かえ]りたかったです。でも、飛行機[ひこうき]の 切符[きっぷ]が とても 高[たか]いですから、今年[ことし]は 帰[かえ]りません。",
                id: "Awalnya saya ingin pulang. Tetapi, karena tiket pesawat sangat mahal, tahun ini tidak pulang."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "そうですか。じゃあ、冬休[ふゆやす]みは 何[なに]を しますか。",
                id: "Begitu ya. Kalau begitu, saat liburan musim dingin mau melakukan apa?"
              },
              {
                speaker: "ラオ",
                gender: "male",
                slot: 1,
                jp: "友達[ともだち]と 京都[きょうと]へ 古[ふる]い お寺[てら]を 見[み]に 行[い]きたいです。",
                id: "Saya ingin pergi ke Kyoto bersama teman untuk melihat kuil tua."
              }
            ],
            prompt: "ラオさんは 冬休[ふゆやす]みに 何[なに]を しますか。",
            promptId: "Apa rencana Pak Rao pada liburan musim dingin?",
            options: [
              "友達[ともだち]と 京都[きょうと]へ お寺[てら]を 見[み]に 行[い]きたいです。",
              "家族[かぞく]に 会[あ]いに 国[くに]へ 帰[かえ]ります。",
              "国[くに]へ 飛行機[ひこうき]の 切符[きっぷ]を 買[か]いに 行[い]きます。",
              "会社[かいしゃ]へ 仕事[しごと]に 行[い]きます。"
            ],
            optionsId: [
              "Ingin pergi ke Kyoto bersama teman untuk melihat kuil.",
              "Pulang ke negara asal untuk bertemu keluarga.",
              "Pergi ke negara asal untuk membeli tiket pesawat.",
              "Pergi bekerja ke perusahaan."
            ],
            answer: 0,
            quickAnswer: "Awalnya ingin pulang (帰りたかった), tapi tiket mahal sehingga tidak pulang; ingin ke Kyoto melihat kuil.",
            explain: "Perhatikan bentuk lampau keinginan 帰りたかったです (tadinya ingin pulang) yang dibatalkan dengan 今年は 帰りません karena tiket mahal. Rencana finalnya adalah pergi ke Kyoto bersama teman untuk melihat kuil tua.",
            optionExplains: [
              "Benar: sesuai dengan pernyataan akhir Pak Rao mengenai rencana liburan musim dingin.",
              "Salah: ia menegaskan tahun ini tidak pulang ke negara asal (帰りません).",
              "Salah: justru karena tiket mahal ia tidak pulang.",
              "Salah: tidak ada pembicaraan bekerja saat liburan musim dingin."
            ]
          },
          {
            id: "ch13_s3_3",
            mondaiType: "quick_response",
            mondaiLabel: "Mondai 3: Respons Cepat (即時応答)",
            situation: "Seorang teman menanyakan tujuan tempat belanja.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "どこへ 買[か]い物[もの]に 行[い]きますか。",
                id: "Mau pergi berbelanja ke mana?"
              }
            ],
            prompt: "女[おんな]の 人[ひと]は 何[なん]と 答[こた]えますか。",
            promptId: "Apa jawaban perempuan tersebut?",
            options: [
              "果物[くだもの]が 欲[ほ]しいです。",
              "駅[えき]の 近[ちか]くの スーパーへ 行[い]きます。",
              "きのう 買[か]いに 行[い]きました。",
              "友達[ともだち]と 買[か]い物[もの]が したいです。"
            ],
            optionsId: [
              "Saya ingin buah-buahan.",
              "Saya pergi ke supermarket dekat stasiun.",
              "Kemarin saya sudah pergi membeli.",
              "Saya ingin berbelanja bersama teman."
            ],
            answer: 1,
            quickAnswer: "Pertanyaan どこへ ～に 行きますか menanyakan tempat tujuan, sehingga dijawab dengan [Tempat] へ 行きます.",
            explain: "Kata tanya どこへ menanyakan arah/tempat tujuan pergi. Jawaban yang paling langsung dan tepat adalah menyebutkan tempat tujuan diikuti partikel へ dan kata kerja 行きます.",
            optionExplains: [
              "Salah: menjawab barang yang diinginkan, bukan tempat tujuan.",
              "Benar: menyebutkan nama tempat tujuan (スーパーへ) secara tepat.",
              "Salah: pertanyaan memakai bentuk non-lampau 行きますか, bukan lampau.",
              "Salah: tidak menyebutkan ke mana perginya."
            ]
          },
          {
            id: "ch13_s3_4",
            mondaiType: "nuance",
            mondaiLabel: "Mondai 4: Nuansa & Pemahaman Utuh (発話表現・意図)",
            situation: "Dua orang membicarakan hobi fotografi, alasan datang ke Tokyo, dan barang yang diinginkan.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "シュミットさんは どうして 東京[とうきょう]へ 来[き]ましたか。",
                id: "Pak Schmidt, mengapa datang ke Tokyo?"
              },
              {
                speaker: "シュミット",
                gender: "male",
                slot: 1,
                jp: "会社[かいしゃ]の 仕事[しごと]に 来[き]ました。でも、週末[しゅうまつ]は よく 山[やま]の 写真[しゃしん]を 撮[と]りに 行[い]きます。",
                id: "Saya datang untuk pekerjaan perusahaan. Tetapi, akhir pekan saya sering pergi untuk memotret gunung."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "いいですね。今[いま]、何[なに]か 欲[ほ]しい ものが ありますか。",
                id: "Bagus ya. Sekarang apakah ada barang yang diinginkan?"
              },
              {
                speaker: "シュミット",
                gender: "male",
                slot: 1,
                jp: "はい、もっと きれいな 写真[しゃしん]を 撮[と]りたいですから、新[あたら]しい カメラが 欲[ほ]しいです。日本[にほん]の カメラが 欲[ほ]しいです。",
                id: "Ya, karena ingin mengambil foto yang lebih indah, saya ingin kamera baru. Saya ingin kamera Jepang."
              }
            ],
            prompt: "シュミットさんの 話[はなし]で 正[ただ]しいのは どれですか。",
            promptId: "Manakah pernyataan yang benar tentang Pak Schmidt?",
            options: [
              "写真[しゃしん]の 勉強[べんきょう]に 東京[とうきょう]へ 来[き]ました。",
              "週末[しゅうまつ]は 仕事[しごと]を しに 会社[かいしゃ]へ 行[い]きます。",
              "カメラは もう 欲[ほ]しくないです。",
              "仕事[しごと]に 東京[とうきょう]へ 来[き]ました。今[いま] 新[あたら]しい カメラが 欲[ほ]しいです。"
            ],
            optionsId: [
              "Datang ke Tokyo untuk belajar fotografi.",
              "Akhir pekan pergi ke perusahaan untuk bekerja.",
              "Sudah tidak menginginkan kamera lagi.",
              "Datang ke Tokyo untuk bekerja. Sekarang menginginkan kamera baru."
            ],
            answer: 3,
            quickAnswer: "Alasan ke Tokyo: 仕事に 来ました. Keinginan sekarang: 写真を撮りたいので 新しい カメラが 欲しい.",
            explain: "Pak Schmidt membedakan tujuan kedatangan ke Tokyo yaitu untuk bekerja di perusahaan (仕事に 来ました) dengan kegiatan akhir pekannya (memotret gunung), serta keinginannya sekarang untuk memiliki kamera Jepang yang baru.",
            optionExplains: [
              "Salah: datang ke Tokyo untuk bekerja (仕事に), bukan belajar fotografi.",
              "Salah: akhir pekan ia pergi memotret gunung, bukan bekerja di kantor.",
              "Salah: ia justru sangat menginginkan kamera baru.",
              "Benar: memadukan alasan kedatangan ke Tokyo dan barang yang diinginkan dengan akurat."
            ]
          }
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
    ],
    extraSessions: [
      {
        session: 2,
        label: "Situasi Sehari-hari / Kerja",
        title: "Instruksi Persiapan Kantor, Kegiatan Berlangsung, & Tawar Bantuan",
        grammarFocus: "Permintaan (～てください), aktivitas sedang berlangsung (～ています), menawarkan bantuan (～ましょうか)",
        questions: [
          {
            id: "ch14_s2_1",
            mondaiType: "task",
            mondaiLabel: "Mondai 1: Pemahaman Tugas (課題理解)",
            situation: "Di ruang kerja kantor, atasan memberi tugas persiapan rapat kepada seorang staf.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "鈴木[すずき]さん、これから 会議[かいぎ]が ありますから、部屋[へや]の エアコンを つけて ください。それから、この 資料[しりょう]を 5枚[まい] コピーして ください。",
                id: "Pak Suzuki, setelah ini ada rapat, jadi tolong nyalakan AC ruangan. Lalu, tolong fotokopi dokumen ini 5 lembar."
              },
              {
                speaker: "鈴木[すずき]",
                gender: "male",
                slot: 1,
                jp: "わかりました。田中[たなか]さんも 呼[よ]びましょうか。",
                id: "Dimengerti. Apakah saya panggil Pak Tanaka juga?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "いいえ、田中[たなか]さんは 今[いま] 外[そと]で 電話[でんわ]を かけて いますから、いいです。あとで 私[わたし]が 呼[よ]びます。",
                id: "Tidak, Pak Tanaka sekarang sedang menelepon di luar, jadi tidak usah. Nanti saya yang memanggil."
              }
            ],
            prompt: "鈴木[すずき]さんは これから 何[なに]を しますか。",
            promptId: "Apa yang akan dilakukan oleh Pak Suzuki setelah ini?",
            options: [
              "エアコンを つけます。それから、資料[しりょう]を コピーします。",
              "エアコンを 消[け]します。それから、田中[たなか]さんを 呼[よ]びます。",
              "田中[たなか]さんに 電話[でんわ]を かけます。",
              "資料[しりょう]を コピーしません。田中[たなか]さんを 呼[よ]びます。"
            ],
            optionsId: [
              "Menyalakan AC, lalu memfotokopi dokumen.",
              "Mematikan AC, lalu memanggil Pak Tanaka.",
              "Menelepon Pak Tanaka.",
              "Tidak memfotokopi dokumen. Memanggil Pak Tanaka."
            ],
            answer: 0,
            quickAnswer: "Dua perintah yang diterima: エアコンを つけて ください dan 資料を コピーして ください. Tawaran memanggil Tanaka ditolak.",
            explain: "Atasan meminta Pak Suzuki menyalakan AC (つけて ください) dan memfotokopi dokumen 5 lembar (コピーして ください). Saat Pak Suzuki menawarkan untuk memanggil Pak Tanaka (呼びましょうか), atasan menolak karena nanti ia sendiri yang memanggil.",
            optionExplains: [
              "Benar: kedua tugas yang diperintahkan kepada Pak Suzuki adalah menyalakan AC dan memfotokopi dokumen.",
              "Salah: AC diminta dinyalakan (つけて), bukan dimatikan (消して), dan memanggil Pak Tanaka ditolak.",
              "Salah: yang sedang menelepon adalah Pak Tanaka sendiri.",
              "Salah: memfotokopi dokumen justru termasuk tugas yang diminta."
            ]
          },
          {
            id: "ch14_s2_2",
            mondaiType: "point",
            mondaiLabel: "Mondai 2: Pemahaman Poin (ポイント理解)",
            situation: "Percakapan lewat telepon antara dua teman pada hari Minggu siang.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "もしもし、マリアさん。今[いま]、何[なに]を して いますか。",
                id: "Halo, Maria. Sekarang sedang melakukan apa?"
              },
              {
                speaker: "マリア",
                gender: "female",
                slot: 1,
                jp: "今[いま]、うちで 誕生日[たんじょうび]の ケーキを 作[つく]って います。",
                id: "Sekarang di rumah saya sedang membuat kue ulang tahun."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "そうですか。お姉[ねえ]さんも 一緒[いっしょ]に 作[つく]って いますか。",
                id: "Begitu ya. Kakak perempuan juga sedang membuat bersama?"
              },
              {
                speaker: "マリア",
                gender: "female",
                slot: 1,
                jp: "いいえ、姉[あね]は 部屋[へや]で 音楽[おんがく]を 聞[き]いて います。あとで 一緒[いっしょ]に ケーキを 食[た]べます。",
                id: "Tidak, kakak saya sedang mendengarkan musik di kamar. Nanti kami makan kue bersama."
              }
            ],
            prompt: "マリアさんは 今[いま] 何[なに]を して いますか。",
            promptId: "Apa yang sedang dilakukan Maria sekarang?",
            options: [
              "部屋[へや]で 音楽[おんがく]を 聞[き]いて います。",
              "友達[ともだち]と ケーキを 食[た]べて います。",
              "うちで ケーキを 作[つく]って います。",
              "店[みせ]で ケーキを 買[か]って います。"
            ],
            optionsId: [
              "Sedang mendengarkan musik di kamar.",
              "Sedang makan kue bersama teman.",
              "Sedang membuat kue di rumah.",
              "Sedang membeli kue di toko."
            ],
            answer: 2,
            quickAnswer: "Maria berkata: うちで ケーキを 作って います. Yang mendengarkan musik adalah kakaknya.",
            explain: "Pola ～ています di sini menunjukkan aktivitas yang sedang berlangsung saat percakapan terjadi. Maria sedang membuat kue di rumah (作って います), sedangkan kakaknya sedang mendengarkan musik (聞いて います).",
            optionExplains: [
              "Salah: yang sedang mendengarkan musik adalah kakak perempuan Maria, bukan Maria.",
              "Salah: makan kuenya dilakukan nanti (あとで), bukan sekarang.",
              "Benar: persis sesuai ucapan Maria うちで 誕生日の ケーキを 作って います.",
              "Salah: ia membuat kue di rumah, bukan membeli di toko."
            ]
          },
          {
            id: "ch14_s2_3",
            mondaiType: "quick_response",
            mondaiLabel: "Mondai 3: Respons Cepat (即時応答)",
            situation: "Di dalam ruang kelas atau kantor yang terasa dingin, seorang teman menawarkan menutup jendela.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "少[すこ]し 寒[さむ]いですね。窓[まど]を 閉[し]めましょうか。",
                id: "Agak dingin ya. Bolehkah saya tutup jendelanya?"
              }
            ],
            prompt: "女[おんな]の 人[ひと]は 何[なん]と 答[こた]えますか。",
            promptId: "Apa jawaban perempuan tersebut?",
            options: [
              "はい、閉[し]めて います。",
              "ええ、すみません。お願[ねが]いします。",
              "はい、私[わたし]が 閉[し]めましょうか。",
              "どうぞ、閉[し]めて ください。"
            ],
            optionsId: [
              "Ya, sedang menutup.",
              "Ya, maaf (merepotkan). Tolong ya.",
              "Ya, apakah saya yang menutup?",
              "Silakan, tutuplah."
            ],
            answer: 1,
            quickAnswer: "Menerima tawaran ～ましょうか dengan sopan menggunakan ええ、すみません。お願いします。",
            explain: "Saat lawan bicara menawarkan bantuan dengan ～ましょうか, ungkapan penerimaan yang sopan dan wajar adalah berterima kasih/meminta maaf ringan lalu mengiyakan dengan すみません。お願[ねが]いします.",
            optionExplains: [
              "Salah: 閉めて います menyatakan kondisi sedang menutup, bukan menerima tawaran.",
              "Benar: respons standar yang sopan untuk menerima tawaran bantuan.",
              "Salah: mengulang tawaran balik kepada orang yang sudah menawarkan.",
              "Salah: どうぞ、閉めて ください bernada menyuruh lawan bicara."
            ]
          },
          {
            id: "ch14_s2_4",
            mondaiType: "nuance",
            mondaiLabel: "Mondai 4: Nuansa & Pemahaman Utuh (発話表現・意図)",
            situation: "Seorang petugas stasiun menjelaskan langkah membeli karcis kereta di mesin otomatis.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "すみません。切符[きっぷ]の 買[か]い方[かた]を 教[おし]えて ください。",
                id: "Permisi. Tolong ajari cara membeli tiket."
              },
              {
                speaker: "駅員[えきいん]",
                gender: "female",
                slot: 1,
                jp: "はい。まず、ここに お金[かね]を 入[い]れて ください。",
                id: "Ya. Pertama, tolong masukkan uang di sini."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "はい、入[い]れました。次[つぎ]は どうしますか。",
                id: "Ya, sudah saya masukkan. Berikutnya bagaimana?"
              },
              {
                speaker: "駅員[えきいん]",
                gender: "female",
                slot: 1,
                jp: "次[つぎ]に、この 180円[えん]の ボタンを 押[お]して ください。最後[さいご]に、下[した]から 切符[きっぷ]を 取[と]って ください。",
                id: "Berikutnya, tolong tekan tombol 180 yen ini. Terakhir, tolong ambil tiketnya dari bawah."
              }
            ],
            prompt: "男[おとこ]の 人[ひと]は お金[かね]を 入[い]れました。次[つぎ]に 何[なに]を しますか。",
            promptId: "Laki-laki tersebut sudah memasukkan uang. Berikutnya ia melakukan apa?",
            options: [
              "もう 一度[いちど] お金[かね]を 入[い]れます。",
              "駅員[えきいん]に お金[かね]を 渡[わた]します。",
              "切符[きっぷ]を 機械[きかい]に 入[い]れます。",
              "180円[えん]の ボタンを 押[お]します。"
            ],
            optionsId: [
              "Memasukkan uang sekali lagi.",
              "Menyerahkan uang kepada petugas stasiun.",
              "Memasukkan tiket ke mesin.",
              "Menekan tombol 180 yen."
            ],
            answer: 3,
            quickAnswer: "Setelah memasukkan uang (入れました), instruksi berikutnya adalah 180円の ボタンを 押して ください.",
            explain: "Dalam rangkaian instruksi ～てください, laki-laki sudah menyelesaikan langkah pertama (memasukkan uang), sehingga langkah berikutnya (次に) adalah menekan tombol 180 yen sebelum mengambil tiket.",
            optionExplains: [
              "Salah: uang sudah dimasukkan pada langkah pertama.",
              "Salah: uang dimasukkan ke mesin, bukan diserahkan ke petugas.",
              "Salah: tiket diambil dari bawah di langkah terakhir, bukan dimasukkan.",
              "Benar: sesuai instruksi petugas 次に、この 180円の ボタンを 押して ください."
            ]
          }
        ]
      },
      {
        session: 3,
        label: "Tantangan Gaya Ujian",
        title: "Uji Dengar: Rangkaian Permintaan & Situasi Telepon",
        grammarFocus: "Menyeleksi instruksi yang diterima/ditolak pada ～てください dan ～ましょうか, keadaan ～ています",
        questions: [
          {
            id: "ch14_s3_1",
            mondaiType: "task",
            mondaiLabel: "Mondai 1: Pemahaman Tugas (課題理解)",
            situation: "Di ruang pertemuan, dua staf mempersiapkan ruangan sebelum tamu datang.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "ミラーさん、すみませんが、ホワイトボードに きょうの 予定[よてい]を 書[か]いて ください。",
                id: "Pak Miller, maaf, tolong tulis jadwal hari ini di papan tulis."
              },
              {
                speaker: "ミラー",
                gender: "male",
                slot: 1,
                jp: "はい、わかりました。コーヒーも 入[い]れましょうか。",
                id: "Ya, dimengerti. Apakah saya buatkan kopi juga?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "いいえ、コーヒーは もう ありますから、いいです。あ、それから、ドアを 閉[し]めて ください。",
                id: "Tidak, kopi sudah ada, jadi tidak usah. Oh, lalu, tolong tutup pintunya."
              },
              {
                speaker: "ミラー",
                gender: "male",
                slot: 1,
                jp: "はい。じゃあ、まず 予定[よてい]を 書[か]きます。",
                id: "Baik. Kalau begitu, pertama saya tulis jadwalnya."
              }
            ],
            prompt: "ミラーさんは 何[なに]を しますか。",
            promptId: "Apa saja yang dilakukan oleh Pak Miller?",
            options: [
              "コーヒーを 入[い]れます。それから、ドアを 閉[し]めます。",
              "ホワイトボードに 予定[よてい]を 書[か]きます。それから、コーヒーを 入[い]れます。",
              "ホワイトボードに 予定[よてい]を 書[か]きます。それから、ドアを 閉[し]めます。",
              "ドアを 開[あ]けます。それから、コーヒーを 買[か]います。"
            ],
            optionsId: [
              "Membuat kopi, lalu menutup pintu.",
              "Menulis jadwal di papan tulis. Lalu membuat kopi.",
              "Menulis jadwal di papan tulis. Lalu menutup pintu.",
              "Membuka pintu, lalu membeli kopi."
            ],
            answer: 2,
            quickAnswer: "Permintaan yang diterima: 予定を 書いて ください dan ドアを 閉めて ください; kopi ditolak.",
            explain: "Pak Miller menawarkan membuat kopi (入れましょうか), tetapi ditolak karena kopi sudah ada. Jadi tugas Pak Miller hanya menulis jadwal di papan tulis dan menutup pintu.",
            optionExplains: [
              "Salah: tawaran membuat kopi ditolak dengan いいえ、コーヒーは もう ありますから.",
              "Salah: tidak perlu membuat kopi.",
              "Benar: kedua perintah yang diminta kepada Pak Miller terpenuhi.",
              "Salah: ia diminta menutup pintu, bukan membuka atau membeli kopi."
            ]
          },
          {
            id: "ch14_s3_2",
            mondaiType: "point",
            mondaiLabel: "Mondai 2: Pemahaman Poin (ポイント理解)",
            situation: "Seseorang menelepon ke kantor untuk mencari Pak Yamada dan berbicara dengan resepsionis.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "もしもし、山田[やまだ]さんを お願[ねが]いします。",
                id: "Halo, tolong sambungkan ke Pak Yamada."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "すみません。山田[やまだ]は 今[いま]、会議室[かいぎしつ]で お客[きゃく]さんと 話[はな]して います。",
                id: "Maaf. Yamada sekarang sedang berbicara dengan tamu di ruang rapat."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "そうですか。じゃあ、30分[ぷん]ぐらい あとで もう 一度[いちど] かけます。",
                id: "Begitu ya. Kalau begitu, sekitar 30 menit lagi saya akan menelepon sekali lagi."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "はい、わかりました。よろしく お願[ねが]いします。",
                id: "Baik, dimengerti. Terima kasih."
              }
            ],
            prompt: "山田[やまだ]さんは 今[いま] 何[なに]を して いますか。",
            promptId: "Apa yang sedang dilakukan Pak Yamada sekarang?",
            options: [
              "会議室[かいぎしつ]で お客[きゃく]さんと 話[はな]して います。",
              "昼[ひる]ごはんを 食[た]べて います。",
              "外[そと]で 電話[でんわ]を かけて います。",
              "30分[ぷん]ぐらい 休[やす]んで います。"
            ],
            optionsId: [
              "Sedang berbicara dengan tamu di ruang rapat.",
              "Sedang makan siang.",
              "Sedang menelepon di luar.",
              "Sedang beristirahat sekitar 30 menit."
            ],
            answer: 0,
            quickAnswer: "Resepsionis menjelaskan: 山田は 今、会議室で お客さんと 話して います.",
            explain: "Informasi utama tentang keadaan Pak Yamada saat ini diungkapkan dengan bentuk ～ています oleh resepsionis: ia sedang berbicara dengan tamu di ruang rapat.",
            optionExplains: [
              "Benar: langsung sesuai dengan penjelasan resepsionis.",
              "Salah: makan siang tidak disebut dalam percakapan telepon.",
              "Salah: yang akan menelepon kembali adalah penelepon, bukan Pak Yamada.",
              "Salah: 30 menit adalah jeda waktu sampai penelepon menghubungi lagi."
            ]
          },
          {
            id: "ch14_s3_3",
            mondaiType: "quick_response",
            mondaiLabel: "Mondai 3: Respons Cepat (即時応答)",
            situation: "Seorang mahasiswa meminta temannya berbicara lebih pelan dan mengulangi penjelasannya.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "すみません、よく わかりません。もう 一度[いちど] ゆっくり 言[い]って ください。",
                id: "Maaf, saya kurang mengerti. Tolong katakan sekali lagi dengan pelan."
              }
            ],
            prompt: "女[おんな]の 人[ひと]は 何[なん]と 答[こた]えますか。",
            promptId: "Apa jawaban perempuan tersebut?",
            options: [
              "いいえ、言[い]って います。",
              "はい、もう 一度[いちど] 聞[き]きましょうか。",
              "いいえ、ゆっくり 歩[ある]きましょう。",
              "はい、わかりました。すみません。"
            ],
            optionsId: [
              "Tidak, sedang mengatakan.",
              "Ya, bolehkah saya mendengarkan sekali lagi?",
              "Tidak, ayo berjalan pelan.",
              "Ya, dimengerti. Maaf ya."
            ],
            answer: 3,
            quickAnswer: "Permintaan ～てください dijawab dengan persetujuan sopan: はい、わかりました。",
            explain: "Saat seseorang meminta mengulang ucapan dengan もう 一度 ゆっくり 言って ください, respons yang tepat dan sopan adalah はい、わかりました。すみません (Ya, dimengerti, maaf ya).",
            optionExplains: [
              "Salah: tidak menanggapi permintaan mengulang secara pelan.",
              "Salah: yang mendengarkan adalah penanya, bukan pembicara.",
              "Salah: kata kerja 歩きましょう (mari berjalan) tidak nyambung dengan konteks.",
              "Benar: menyanggupi permintaan dengan sopan."
            ]
          },
          {
            id: "ch14_s3_4",
            mondaiType: "nuance",
            mondaiLabel: "Mondai 4: Nuansa & Pemahaman Utuh (発話表現・意図)",
            situation: "Di meja resepsionis kantor atau klinik, petugas meminta tamu mengisi formulir dan menunggu.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "すみません。まず、この 紙[かみ]に お名前[なまえ]と 電話番号[でんわばんごう]を 書[か]いて ください。",
                id: "Permisi. Pertama, tolong tulis nama dan nomor telepon di kertas ini."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "はい。住所[じゅうしょ]も 書[か]きましょうか。",
                id: "Baik. Apakah saya tulis alamat juga?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "いいえ、住所[じゅうしょ]は いいです。それから、あちらの いすで 少[すこ]し 待[ま]って ください。今[いま]、担当者[たんとうしゃ]は ほかの方[かた]と 話[はな]して いますから。",
                id: "Tidak, alamat tidak usah. Lalu, tolong tunggu sebentar di kursi sebelah sana. Karena sekarang penanggung jawabnya sedang berbicara dengan orang lain."
              }
            ],
            prompt: "男[おとこ]の 人[ひと]は 何[なに]を しますか。",
            promptId: "Apa yang dilakukan oleh laki-laki tersebut?",
            options: [
              "紙[かみ]に 名前[なまえ]と 住所[じゅうしょ]を 書[か]きます。それから、いすで 待[ま]ちます。",
              "紙[かみ]に 名前[なまえ]と 電話番号[でんわばんごう]を 書[か]きます。それから、いすで 待[ま]ちます。",
              "すぐ 担当者[たんとうしゃ]と 話[はな]します。",
              "紙[かみ]に 電話番号[でんわばんごう]だけ 書[か]きます。それから、外[そと]へ 出[で]ます。"
            ],
            optionsId: [
              "Menulis nama dan alamat di kertas, lalu menunggu di kursi.",
              "Menulis nama dan nomor telepon di kertas, lalu menunggu di kursi.",
              "Langsung berbicara dengan penanggung jawab.",
              "Hanya menulis nomor telepon di kertas, lalu keluar."
            ],
            answer: 1,
            quickAnswer: "Tulis 名前 dan 電話番号 (alamat tidak perlu: 住所は いいです), lalu tunggu di kursi (いすで 待って ください).",
            explain: "Petugas meminta tamu menulis nama dan nomor telepon, menolak tawaran menulis alamat (住所は いいです), dan meminta menunggu di kursi karena penanggung jawab sedang berbicara dengan orang lain.",
            optionExplains: [
              "Salah: alamat ditolak oleh petugas (住所は いいです).",
              "Benar: memuat data yang diminta (nama & nomor telepon) dan instruksi menunggu di kursi.",
              "Salah: penanggung jawab sedang berbicara dengan orang lain (話して います), jadi harus menunggu.",
              "Salah: nama juga harus ditulis dan ia menunggu di kursi di dalam, bukan keluar."
            ]
          }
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
    ],
    extraSessions: [
      {
        session: 2,
        label: "Situasi Sehari-hari / Kerja",
        title: "Aturan Kantor, Izin Kerja, & Profil Rekan",
        grammarFocus: "Izin (～てもいいですか), larangan (～てはいけません), status (～ています・知りません)",
        questions: [
          {
            id: "ch15_s2_1",
            mondaiType: "task",
            mondaiLabel: "Mondai 1: Pemahaman Tugas (課題理解)",
            situation: "Seorang karyawan baru bertanya tentang peraturan di ruang kerja kepada seniornya.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "すみません。この 机[つくえ]で コーヒーを 飲[の]んでも いいですか。",
                id: "Permisi. Bolehkah minum kopi di meja ini?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "ええ、飲[の]んでも いいですよ。でも、ここで ごはんを 食[た]べては いけません。食堂[しょくどう]で 食[た]べて ください。",
                id: "Ya, boleh minum kok. Tetapi, di sini tidak boleh makan nasi/makan berat. Tolong makan di kantin."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "わかりました。あと、この 窓[まど]を 開[あ]けても いいですか。",
                id: "Dimengerti. Lalu, bolehkah membuka jendela ini?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "いいえ、開[あ]けては いけません。今[いま]、エアコンを つけて いますから。",
                id: "Tidak, tidak boleh dibuka. Karena sekarang AC sedang menyala."
              }
            ],
            prompt: "男[おとこ]の 人[ひと]は この 机[つくえ]の ところで 何[なに]を しても いいですか。",
            promptId: "Apa yang boleh dilakukan oleh laki-laki tersebut di area meja ini?",
            options: [
              "ごはんを 食[た]べても いいです。",
              "コーヒーを 飲[の]んでも いいです。",
              "窓[まど]を 開[あ]けても いいです。",
              "コーヒーも ごはんも ダメです。"
            ],
            optionsId: [
              "Boleh makan nasi.",
              "Boleh minum kopi.",
              "Boleh membuka jendela.",
              "Baik kopi maupun nasi tidak boleh."
            ],
            answer: 1,
            quickAnswer: "Minum kopi diizinkan (飲んでも いいですよ), tetapi makan di meja dan membuka jendela dilarang (～ては いけません).",
            explain: "Senior mengizinkan minum kopi di meja kerja dengan 飲んでも いいですよ, namun melarang makan (食べては いけません) dan melarang membuka jendela (開けては いけません) karena AC sedang dinyalakan.",
            optionExplains: [
              "Salah: makan di meja dilarang dan diarahkan ke kantin.",
              "Benar: minum kopi adalah satu-satunya aktivitas yang diizinkan di meja tersebut.",
              "Salah: membuka jendela dilarang karena AC menyala.",
              "Salah: minum kopi diizinkan, tidak dilarang semuanya."
            ]
          },
          {
            id: "ch15_s2_2",
            mondaiType: "point",
            mondaiLabel: "Mondai 2: Pemahaman Poin (ポイント理解)",
            situation: "Dua karyawan membicarakan tempat tinggal, status pernikahan, dan pekerjaan karyawan baru bernama Bu Maria.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "新[あたら]しい 社員[しゃいん]の マリアさんは どこに 住[す]んで いますか。",
                id: "Karyawan baru bernama Bu Maria tinggal di mana?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "横浜[よこはま]に 住[す]んで います。ご主人[しゅじん]と 2人[ふたり]で 住[す]んで いますよ。",
                id: "Tinggal di Yokohama. Tinggal berdua dengan suaminya lho."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "あ、もう 結婚[けっこん]して いますか。ご主人[しゅじん]の お仕事[しごと]は 何[なん]ですか。",
                id: "Oh, sudah menikah ya? Pekerjaan suaminya apa?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "はい、結婚[けっこん]して います。ご主人[しゅじん]は 横浜[よこはま]の 銀行[ぎんこう]で 働[はたら]いて います。",
                id: "Ya, sudah menikah. Suaminya bekerja di bank Yokohama."
              }
            ],
            prompt: "マリアさんの ご主人[しゅじん]は どこで 働[はたら]いて いますか。また、2人[ふたり]は どこに 住[す]んで いますか。",
            promptId: "Di mana suami Bu Maria bekerja, dan di mana mereka berdua tinggal?",
            options: [
              "東京[とうきょう]の 会社[かいしゃ]で 働[はたら]いて います。東京[とうきょう]に 住[す]んで います。",
              "病院[びょういん]で 働[はたら]いて います。横浜[よこはま]に 住[す]んで います。",
              "横浜[よこはま]の 銀行[ぎんこう]で 働[はたら]いて います。大阪[おおさか]に 住[す]んで います。",
              "横浜[よこはま]の 銀行[ぎんこう]で 働[はたら]いて います。横浜[よこはま]に 住[す]んで います。"
            ],
            optionsId: [
              "Bekerja di perusahaan Tokyo. Tinggal di Tokyo.",
              "Bekerja di rumah sakit. Tinggal di Yokohama.",
              "Bekerja di bank Yokohama. Tinggal di Osaka.",
              "Bekerja di bank Yokohama. Tinggal di Yokohama."
            ],
            answer: 3,
            quickAnswer: "Status keduanya: 横浜に 住んで います dan suaminya 横浜の 銀行で 働いて います.",
            explain: "Pola ～ています digunakan untuk status menetap (住んで います), pernikahan (結婚して います), dan pekerjaan (働いて います). Keduanya tinggal di Yokohama dan suaminya bekerja di bank Yokohama.",
            optionExplains: [
              "Salah: bukan di Tokyo.",
              "Salah: suaminya bekerja di bank, bukan rumah sakit.",
              "Salah: tempat tinggal mereka adalah Yokohama, bukan Osaka.",
              "Benar: kedua informasi tempat kerja suami dan tempat tinggal cocok."
            ]
          },
          {
            id: "ch15_s2_3",
            mondaiType: "quick_response",
            mondaiLabel: "Mondai 3: Respons Cepat (即時応答)",
            situation: "Seorang mahasiswa atau staf meminta izin pulang lebih awal karena sakit kepala.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "すみません。きょうは 頭[あたま]が 痛[いた]いですから、早[はや]く 帰[かえ]っても いいですか。",
                id: "Maaf. Hari ini kepala saya sakit, bolehkah saya pulang lebih cepat?"
              }
            ],
            prompt: "男[おとこ]の 人[ひと]は 何[なん]と 答[こた]えますか。",
            promptId: "Apa jawaban laki-laki tersebut?",
            options: [
              "ええ、いいですよ。お大事[だいじ]に。",
              "いいえ、帰[かえ]って います。",
              "ええ、帰[かえ]っては いけません。",
              "はい、知[し]りません。"
            ],
            optionsId: [
              "Ya, boleh kok. Semoga lekas sembuh.",
              "Tidak, sedang pulang.",
              "Ya, tidak boleh pulang.",
              "Ya, saya tidak tahu."
            ],
            answer: 0,
            quickAnswer: "Menyetujui izin ～ても いいですか disertai perhatian pada orang sakit: ええ、いいですよ。お大事に。",
            explain: "Permintaan izin ～ても いいですか dijawab dengan ええ、いいですよ saat mengizinkan, dan ungkapan お大事[だいじ]に (semoga lekas sembuh) sangat wajar diucapkan kepada seseorang yang kurang sehat.",
            optionExplains: [
              "Benar: memberikan izin dengan ramah serta mendoakan kesembuhannya.",
              "Salah: 帰って います berarti sedang pulang, bukan menjawab izin.",
              "Salah: bertentangan antara ええ (ya) dan いけません (dilarang).",
              "Salah: 知りません tidak nyambung dengan permintaan izin pulang."
            ]
          },
          {
            id: "ch15_s2_4",
            mondaiType: "nuance",
            mondaiLabel: "Mondai 4: Nuansa & Pemahaman Utuh (発話表現・意図)",
            situation: "Dua rekan kerja mencari lokasi restoran baru dan bertanya soal peta.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "佐藤[さとう]さん、駅[えき]の 南[みなみ]の 新[あたら]しい レストランを 知[し]って いますか。",
                id: "Bu Sato, apakah tahu restoran baru di selatan stasiun?"
              },
              {
                speaker: "佐藤[さとう]",
                gender: "female",
                slot: 1,
                jp: "いいえ、知[し]りません。でも、町[まち]の 地図[ちず]を 持[も]って いますよ。",
                id: "Tidak, saya tidak tahu. Tetapi, saya punya peta kota lho."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "本当[ほんとう]ですか。その 地図[ちず]を 見[み]ても いいですか。",
                id: "Benarkah? Bolehkah saya melihat peta itu?"
              },
              {
                speaker: "佐藤[さとう]",
                gender: "female",
                slot: 1,
                jp: "ええ、いいですよ。どうぞ。コピーしても いいですよ。",
                id: "Ya, boleh kok. Silakan. Mau difotokopi juga boleh."
              }
            ],
            prompt: "佐藤[さとう]さんの 話[はなし]で 正[ただ]しいのは どれですか。",
            promptId: "Manakah pernyataan yang benar tentang Bu Sato?",
            options: [
              "新[あたら]しい レストランを 知[し]って います。",
              "地図[ちず]を 持[も]って いません。",
              "レストランは 知[し]りませんが、地図[ちず]を 持[も]って います。",
              "地図[ちず]を コピーしては いけません。"
            ],
            optionsId: [
              "Tahu restoran baru tersebut.",
              "Tidak membawa/mempunyai peta.",
              "Tidak tahu restorannya, tetapi membawa/mempunyai peta.",
              "Tidak boleh memfotokopi peta."
            ],
            answer: 2,
            quickAnswer: "Bentuk negatif 知っています adalah 知りません; ia mengaku 知りません tetapi 地図を 持って います.",
            explain: "Perhatikan tata bahasa Bab 15: bentuk negatif dari 知って います adalah 知りません (bukan 知って いません). Bu Sato tidak tahu restorannya, tetapi membawa peta kota dan mengizinkan peta itu dilihat atau difotokopi.",
            optionExplains: [
              "Salah: Bu Sato jelas menjawab いいえ、知りません.",
              "Salah: ia mengatakan 町の 地図を 持って いますよ.",
              "Benar: merangkum dua status kepemilikan dan pengetahuan Bu Sato dengan tepat.",
              "Salah: ia justru mengizinkan dengan コピーしても いいですよ."
            ]
          }
        ]
      },
      {
        session: 3,
        label: "Tantangan Gaya Ujian",
        title: "Uji Dengar: Larangan Bersyarat, Penolakan Izin, & Status",
        grammarFocus: "Menolak izin dengan ～てはいけません, alasan ～から, status ～ています, negatif 知っています → 知りません",
        questions: [
          {
            id: "ch15_s3_1",
            mondaiType: "task",
            mondaiLabel: "Mondai 1: Pemahaman Tugas (課題理解)",
            situation: "Di perpustakaan universitas, seorang mahasiswa bertanya aturan penggunaan fasilitas kepada petugas.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "すみません。ここで パソコンを 使[つか]っても いいですか。",
                id: "Permisi. Bolehkah menggunakan laptop di sini?"
              },
              {
                speaker: "係[かかり]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "ええ、パソコンは 使[つか]っても いいですよ。でも、この 部屋[へや]で 電話[でんわ]を かけては いけません。",
                id: "Ya, laptop boleh dipakai kok. Tetapi, di ruangan ini tidak boleh menelepon."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "わかりました。あの 辞書[じしょ]を 借[か]りても いいですか。",
                id: "Dimengerti. Bolehkah meminjam kamus itu?"
              },
              {
                speaker: "係[かかり]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "いいえ、あの 辞書[じしょ]は ここで 読[よ]んで ください。外[そと]へ 出[だ]しては いけません。",
                id: "Tidak, kamus itu tolong dibaca di sini. Tidak boleh dibawa keluar."
              }
            ],
            prompt: "男[おとこ]の 人[ひと]は この 部屋[へや]で 何[なに]を しては いけませんか。",
            promptId: "Apa yang tidak boleh dilakukan oleh laki-laki tersebut di ruangan ini?",
            options: [
              "パソコンを 使[つか]っては いけません。辞書[じしょ]を 読[よ]んでは いけません。",
              "この 部屋[へや]で 辞書[じしょ]を 読[よ]んでは いけません。",
              "パソコンを 使[つか]っては いけません。",
              "電話[でんわ]を かけては いけません。辞書[じしょ]を 外[そと]へ 出[だ]しては いけません。"
            ],
            optionsId: [
              "Tidak boleh menggunakan laptop. Tidak boleh membaca kamus.",
              "Tidak boleh membaca kamus di ruangan ini.",
              "Tidak boleh menggunakan laptop.",
              "Tidak boleh menelepon. Tidak boleh membawa kamus ke luar."
            ],
            answer: 3,
            quickAnswer: "Dilarang (～てはいけません): menelepon (電話を かけては いけません) dan membawa kamus keluar (外へ 出しては いけません).",
            explain: "Petugas mengizinkan memakai laptop dan membaca kamus di dalam ruangan, tetapi melarang dua hal dengan pola ～ては いけません: menelepon di ruangan dan membawa kamus ke luar perpustakaan.",
            optionExplains: [
              "Salah: kedua aktivitas tersebut justru diizinkan di dalam ruangan.",
              "Salah: membaca kamus di dalam ruangan diizinkan (ここで 読んで ください).",
              "Salah: memakai laptop diizinkan dengan 使っても いいですよ.",
              "Benar: kedua larangan sesuai dengan ucapan petugas."
            ]
          },
          {
            id: "ch15_s3_2",
            mondaiType: "point",
            mondaiLabel: "Mondai 2: Pemahaman Poin (ポイント理解)",
            situation: "Dua rekan kerja membicarakan tempat tinggal dan pekerjaan kakak laki-laki Pak Miller saat ini.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "ミラーさんの お兄[にい]さんは 今[いま]、東京[とうきょう]に 住[す]んで いますか。",
                id: "Apakah kakak laki-laki Pak Miller sekarang tinggal di Tokyo?"
              },
              {
                speaker: "ミラー",
                gender: "male",
                slot: 1,
                jp: "いいえ、去年[きょねん]まで 東京[とうきょう]に 住[す]んで いましたが、今[いま]は 京都[きょうと]に 住[す]んで います。",
                id: "Tidak, sampai tahun lalu tinggal di Tokyo, tetapi sekarang tinggal di Kyoto."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "そうですか。お兄[にい]さんの お仕事[しごと]は 何[なん]ですか。",
                id: "Begitu ya. Pekerjaan kakak laki-laki Anda apa?"
              },
              {
                speaker: "ミラー",
                gender: "male",
                slot: 1,
                jp: "高校[こうこう]で 英語[えいご]を 教[おし]えて います。もう 結婚[けっこん]して いますよ。",
                id: "Mengajar bahasa Inggris di SMA. Sudah menikah juga lho."
              }
            ],
            prompt: "ミラーさんの お兄[にい]さんは 今[いま] どこに 住[す]んで いますか。また、何[なに]を して いますか。",
            promptId: "Di mana kakak laki-laki Pak Miller sekarang tinggal, dan apa pekerjaannya?",
            options: [
              "東京[とうきょう]に 住[す]んで います。高校[こうこう]で 英語[えいご]を 教[おし]えて います。",
              "京都[きょうと]に 住[す]んで います。銀行[ぎんこう]で 働[はたら]いて います。",
              "京都[きょうと]に 住[す]んで います。高校[こうこう]で 英語[えいご]を 教[おし]えて います。",
              "東京[とうきょう]に 住[す]んで います。まだ 独身[どくしん]です。"
            ],
            optionsId: [
              "Tinggal di Tokyo. Mengajar bahasa Inggris di SMA.",
              "Tinggal di Kyoto. Bekerja di bank.",
              "Tinggal di Kyoto. Mengajar bahasa Inggris di SMA.",
              "Tinggal di Tokyo. Masih lajang."
            ],
            answer: 2,
            quickAnswer: "Dulu sampai tahun lalu di Tokyo, tetapi sekarang 今は 京都に 住んで います dan 高校で 英語を 教えて います.",
            explain: "Perhatikan perubahan waktu: Tokyo adalah tempat tinggal sampai tahun lalu (去年まで), sedangkan tempat tinggal sekarang adalah Kyoto (今は 京都に 住んで います), dan profesinya adalah mengajar bahasa Inggris di SMA.",
            optionExplains: [
              "Salah: tinggal di Tokyo adalah kondisi sampai tahun lalu, bukan sekarang.",
              "Salah: profesinya adalah guru bahasa Inggris SMA, bukan pegawai bank.",
              "Benar: tempat tinggal sekarang (Kyoto) dan profesi (mengajar bahasa Inggris di SMA) akurat.",
              "Salah: bukan di Tokyo dan sudah menikah (結婚して います)."
            ]
          },
          {
            id: "ch15_s3_3",
            mondaiType: "quick_response",
            mondaiLabel: "Mondai 3: Respons Cepat (即時応答)",
            situation: "Di ruang ujian atau kantor, seseorang meminta izin menggunakan pensil di atas meja.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "すみません、この 鉛筆[えんぴつ]を 使[つか]っても いいですか。",
                id: "Permisi, bolehkah saya menggunakan pensil ini?"
              }
            ],
            prompt: "女[おんな]の 人[ひと]は 何[なん]と 答[こた]えますか。",
            promptId: "Apa jawaban perempuan tersebut?",
            options: [
              "はい、使[つか]って います。",
              "すみません、それは 使[つか]っては いけません。あちらの ペンを 使[つか]って ください。",
              "いいえ、知[し]りません。",
              "ええ、使[つか]っては いけません。"
            ],
            optionsId: [
              "Ya, sedang menggunakan.",
              "Maaf, itu tidak boleh digunakan. Tolong gunakan pena di sebelah sana.",
              "Tidak, saya tidak tahu.",
              "Ya, tidak boleh digunakan."
            ],
            answer: 1,
            quickAnswer: "Menolak permintaan izin secara sopan dengan すみません diikuti larangan ～ては いけません.",
            explain: "Untuk menolak izin ～ても いいですか dengan sopan, diawali dengan permintaan maaf ringan すみません lalu menyatakan larangan ～ては いけません dan menawarkan alternatif yang boleh dipakai.",
            optionExplains: [
              "Salah: 使って います menyatakan sedang menggunakan, bukan menjawab izin.",
              "Benar: pola penolakan izin yang sopan dan jelas beserta alternatifnya.",
              "Salah: 知りません tidak relevan dengan pertanyaan izin.",
              "Salah: kata ええ (ya) tidak cocok digabung dengan larangan いけません."
            ]
          },
          {
            id: "ch15_s3_4",
            mondaiType: "nuance",
            mondaiLabel: "Mondai 4: Nuansa & Pemahaman Utuh (発話表現・意図)",
            situation: "Di rumah sakit, seorang pasien bertanya kepada dokter tentang hal yang boleh dan tidak boleh dilakukan hari ini.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "先生[せんせい]、きょう お風呂[ふろ]に 入[はい]っても いいですか。",
                id: "Dokter, hari ini bolehkah saya mandi?"
              },
              {
                speaker: "医者[いしゃ]",
                gender: "male",
                slot: 1,
                jp: "いいえ、きょうは 入[はい]っては いけません。まだ 熱[ねつ]が ありますから。あしたは 入[はい]っても いいですよ。",
                id: "Tidak, hari ini tidak boleh mandi. Karena masih ada demam. Besok boleh mandi kok."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "わかりました。コーヒーを 飲[の]んでも いいですか。",
                id: "Dimengerti. Bolehkah saya minum kopi?"
              },
              {
                speaker: "医者[いしゃ]",
                gender: "male",
                slot: 1,
                jp: "いいえ、きょうは コーヒーも 飲[の]んでは いけません。お水[みず]や お茶[ちゃ]を 飲[の]んで ください。",
                id: "Tidak, hari ini kopi juga tidak boleh diminum. Tolong minum air putih atau teh."
              }
            ],
            prompt: "女[おんな]の 人[ひと]は きょう 何[なに]を しても いいですか。",
            promptId: "Apa yang boleh dilakukan oleh perempuan tersebut hari ini?",
            options: [
              "お水[みず]や お茶[ちゃ]を 飲[の]んでも いいです。",
              "お風呂[ふろ]に 入[はい]っても いいです。",
              "コーヒーを 飲[の]んでも いいです。",
              "熱[ねつ]が ありますから、何[なに]も 飲[の]んでは いけません。"
            ],
            optionsId: [
              "Boleh minum air putih atau teh.",
              "Boleh mandi.",
              "Boleh minum kopi.",
              "Karena demam, tidak boleh minum apa pun."
            ],
            answer: 0,
            quickAnswer: "Hari ini mandi (お風呂) dan kopi (コーヒー) dilarang, hanya air putih atau teh yang dianjurkan (飲んで ください).",
            explain: "Dokter melarang mandi hari ini (besok baru boleh) dan melarang minum kopi hari ini karena pasien masih demam. Sebagai gantinya, pasien diminta minum air putih atau teh (お水や お茶を 飲んで ください).",
            optionExplains: [
              "Benar: air putih dan teh adalah minuman yang diperbolehkan oleh dokter.",
              "Salah: mandi baru boleh besok (あしたは 入っても いいですよ), hari ini dilarang.",
              "Salah: kopi secara tegas dilarang dengan 飲んでは いけません.",
              "Salah: hanya kopi yang dilarang, air putih dan teh tetap boleh diminum."
            ]
          }
        ]
      }
    ]
  };
})();
