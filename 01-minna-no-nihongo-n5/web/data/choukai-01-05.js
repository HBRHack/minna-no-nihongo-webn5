/* DATA CHOUKAI (聴解 / Uji Dengar) MINNA NO NIHONGO BAB 1–5
 * 4 soal per bab (20 soal total) dengan strict furigana 漢字[かな], gender/slot speaker,
 * serta terjemahan dan pembahasan lengkap bahasa Indonesia.
 */
(function () {
  window.MNN_CHOUKAI = window.MNN_CHOUKAI || {};

  window.MNN_CHOUKAI["1"] = {
    bab: 1,
    title: "Bab 1: Perkenalan Diri & Kalimat Nominal",
    grammarFocus: "N1 は N2 です / じゃありません, ～か, ～も, ～の, ～さい, ～さん",
    questions: [
      {
        id: "ch1_1",
        mondaiType: "point",
        mondaiLabel: "Pemahaman Poin (ポイント理解)",
        situation: "Di lobi perusahaan IMC, Yamada dan Karina saling memperkenalkan diri, lalu Yamada memperkenalkan rekan kerjanya, Sato.",
        audioLines: [
          {
            speaker: "山田[やまだ]",
            gender: "male",
            slot: 0,
            jp: "はじめまして。山田[やまだ]です。IMCの 社員[しゃいん]です。",
            id: "Perkenalkan. Saya Yamada. Saya karyawan IMC."
          },
          {
            speaker: "カリナ",
            gender: "female",
            slot: 1,
            jp: "はじめまして。カリナです。富士大学[ふじだいがく]の 学生[がくせい]です。",
            id: "Perkenalkan. Saya Karina. Saya mahasiswi Universitas Fuji."
          },
          {
            speaker: "山田[やまだ]",
            gender: "male",
            slot: 0,
            jp: "こちらは 佐藤[さとう]さんです。佐藤[さとう]さんも IMCの 社員[しゃいん]です。",
            id: "Ini Ibu Sato. Ibu Sato juga karyawan IMC."
          },
          {
            speaker: "カリナ",
            gender: "female",
            slot: 1,
            jp: "どうぞ よろしく お願[ねが]いします。",
            id: "Senang berkenalan dengan Anda."
          }
        ],
        prompt: "佐藤[さとう]さんは 富士大学[ふじだいがく]の 学生[がくせい]ですか。",
        promptId: "Apakah Ibu Sato mahasiswi Universitas Fuji?",
        options: [
          "はい、富士大学[ふじだいがく]の 学生[がくせい]です。",
          "いいえ、IMCの 社員[しゃいん]です。",
          "はい、さくら大学[だいがく]の 学生[がくせい]です。",
          "いいえ、医者[いしゃ]です。"
        ],
        optionsId: [
          "Ya, mahasiswi Universitas Fuji.",
          "Bukan, karyawan IMC.",
          "Ya, mahasiswi Universitas Sakura.",
          "Bukan, dokter."
        ],
        answer: 1,
        quickAnswer: "Bukan; melalui partikel も, Yamada menjelaskan bahwa Sato juga karyawan IMC.",
        explain: "Pada baris ke-3, Yamada berkata 「佐藤さんも IMCの 社員です」 yang menggunakan partikel も ('juga') karena sebelumnya Yamada sudah menyebut dirinya karyawan IMC. Jadi Ibu Sato bukan mahasiswi Universitas Fuji, melainkan karyawan IMC.",
        optionExplains: [
          "A (はい、富士大学の 学生です): Salah, yang merupakan mahasiswi Universitas Fuji adalah Karina, bukan Sato.",
          "B (いいえ、IMCの 社員です): Benar, partikel も pada 佐藤さんも IMCの 社員です menegaskan statusnya sama dengan Yamada.",
          "C (はい、さくら大学の 学生です): Salah, Universitas Sakura tidak disebutkan dalam percakapan.",
          "D (いいえ、医者です): Salah, profesi dokter tidak disebutkan dalam percakapan."
        ]
      },
      {
        id: "ch1_2",
        mondaiType: "task",
        mondaiLabel: "Pemahaman Tugas (課題理解)",
        situation: "Di meja resepsionis klinik, petugas mengonfirmasi nama, kebangsaan, dan usia Mike Miller.",
        audioLines: [
          {
            speaker: "受付[うけつけ]",
            gender: "female",
            slot: 0,
            jp: "お名前[なまえ]は ミラーさんですか。",
            id: "Apakah nama Anda Bapak Miller?"
          },
          {
            speaker: "ミラー",
            gender: "male",
            slot: 1,
            jp: "はい、マイク・ミラーです。アメリカ人[じん]です。",
            id: "Ya, saya Mike Miller. Saya orang Amerika."
          },
          {
            speaker: "受付[うけつけ]",
            gender: "female",
            slot: 0,
            jp: "ミラーさんは おいくつですか。28歳[さい]ですか。",
            id: "Bapak Miller usianya berapa? Apakah 28 tahun?"
          },
          {
            speaker: "ミラー",
            gender: "male",
            slot: 1,
            jp: "いいえ、28歳[さい]じゃ ありません。29歳[さい]です。",
            id: "Bukan, bukan 28 tahun. Saya 29 tahun."
          }
        ],
        prompt: "ミラーさんは 何歳[なんさい]ですか。",
        promptId: "Berapa usia Bapak Miller?",
        options: [
          "27歳[さい]です。",
          "28歳[さい]です。",
          "30歳[さい]です。",
          "29歳[さい]です。"
        ],
        optionsId: [
          "27 tahun.",
          "28 tahun.",
          "30 tahun.",
          "29 tahun."
        ],
        answer: 3,
        quickAnswer: "29 tahun; Miller menyangkal usia 28 tahun dengan じゃ ありません.",
        explain: "Resepsionis menanyakan usia secara sopan dengan 「おいくつですか」 lalu menebak 「28歳ですか」. Miller menyangkal tebakan tersebut dengan pola negatif 「28歳じゃ ありません」 dan menyebutkan usia sebenarnya: 「29歳です」.",
        optionExplains: [
          "A (27歳です): Salah, angka 27 tidak disebutkan di audio.",
          "B (28歳です): Salah, 28歳 adalah tebakan resepsionis yang langsung dibantah oleh Miller.",
          "C (30歳です): Salah, angka 30 tidak disebutkan di audio.",
          "D (29歳です): Benar, Miller menegaskan di kalimat terakhir bahwa usianya 29 tahun."
        ]
      },
      {
        id: "ch1_3",
        mondaiType: "quick_response",
        mondaiLabel: "Respons Cepat (即時応答)",
        situation: "Dalam acara perkenalan, Tanaka menyapa Wang lalu menanyakan apakah Wang juga mahasiswa Universitas Sakura.",
        audioLines: [
          {
            speaker: "田中[たなか]",
            gender: "male",
            slot: 0,
            jp: "はじめまして。わたしは 田中[たなか]です。",
            id: "Perkenalkan. Saya Tanaka."
          },
          {
            speaker: "ワン",
            gender: "male",
            slot: 1,
            jp: "はじめまして。ワンです。",
            id: "Perkenalkan. Saya Wang."
          },
          {
            speaker: "田中[たなか]",
            gender: "male",
            slot: 0,
            jp: "ワンさんも さくら大学[だいがく]の 学生[がくせい]ですか。",
            id: "Apakah Bapak Wang juga mahasiswa Universitas Sakura?"
          }
        ],
        prompt: "ワンさんの 返事[へんじ]は？",
        promptId: "Manakah respons yang tepat dari Wang?",
        options: [
          "いいえ、わたしは 神戸病院[こうべびょういん]の 医者[いしゃ]です。",
          "はい、田中[たなか]さんも 医者[いしゃ]じゃ ありません。",
          "いいえ、わたしは ワンじゃ ありません。",
          "はい、さくら大学[だいがく]の 学生[がくせい]じゃ ありません。"
        ],
        optionsId: [
          "Bukan, saya dokter di Rumah Sakit Kobe.",
          "Ya, Bapak Tanaka juga bukan dokter.",
          "Bukan, saya bukan Wang.",
          "Ya, bukan mahasiswa Universitas Sakura."
        ],
        answer: 0,
        quickAnswer: "Respons A logis dan gramatikal: menyangkal dengan いいえ lalu menyebut identitas sebenarnya.",
        explain: "Pertanyaan 「～ですか」 dijawab dengan 「はい」 atau 「いいえ」 secara konsisten. Jika bukan mahasiswa, Wang menjawab 「いいえ」 lalu memperkenalkan profesinya dengan pola 「N1 の N2 です」.",
        optionExplains: [
          "A (いいえ、わたしは 神戸病院の 医者です): Benar, menyangkal secara sopan lalu memberi informasi identitas yang benar.",
          "B (はい、田中さんも 医者じゃ ありません): Salah, kalimat ini melenceng dari pertanyaan tentang diri Wang dan memakai はい dengan kalimat negatif.",
          "C (いいえ、わたしは ワンじゃ ありません): Salah, bertentangan dengan perkenalan Wang sendiri pada baris ke-2.",
          "D (はい、さくら大学の 学生じゃ ありません): Salah, tidak konsisten antara jawaban mengiyakan はい dan predikat negatif じゃ ありません."
        ]
      },
      {
        id: "ch1_4",
        mondaiType: "nuance",
        mondaiLabel: "Nuansa & Konteks (概要・ニュアンス)",
        situation: "Di ruang kerja, Kimura memperkenalkan Lee kepada Santos, lalu Santos dan Lee saling mengenal kewarganegaraan dan profesi masing-masing.",
        audioLines: [
          {
            speaker: "木村[きむら]",
            gender: "female",
            slot: 0,
            jp: "サントスさん、こちらは イーさんです。",
            id: "Pak Santos, ini Ibu Lee."
          },
          {
            speaker: "イー",
            gender: "female",
            slot: 1,
            jp: "はじめまして。イーです。韓国人[かんこくじん]です。どうぞ よろしく お願[ねが]いします。",
            id: "Perkenalkan. Saya Lee. Saya orang Korea. Senang berkenalan dengan Anda."
          },
          {
            speaker: "サントス",
            gender: "male",
            slot: 0,
            jp: "サントスです。ブラジル人[じん]です。イーさんは 会社員[かいしゃいん]ですか。",
            id: "Saya Santos. Saya orang Brasil. Apakah Ibu Lee karyawan perusahaan?"
          },
          {
            speaker: "イー",
            gender: "female",
            slot: 1,
            jp: "いいえ、会社員[かいしゃいん]じゃ ありません。教師[きょうし]です。",
            id: "Bukan, saya bukan karyawan perusahaan. Saya pengajar."
          }
        ],
        prompt: "イーさんは だれですか。",
        promptId: "Siapakah Ibu Lee?",
        options: [
          "ブラジル人[じん]の 会社員[かいしゃいん]です。",
          "韓国人[かんこくじん]の 会社員[かいしゃいん]です。",
          "韓国人[かんこくじん]の 教師[きょうし]です。",
          "日本人[にほんじん]の 教師[きょうし]です。"
        ],
        optionsId: [
          "Karyawan perusahaan orang Brasil.",
          "Karyawan perusahaan orang Korea.",
          "Pengajar orang Korea.",
          "Pengajar orang Jepang."
        ],
        answer: 2,
        quickAnswer: "Ibu Lee adalah orang Korea (韓国人) dan profesinya pengajar (教師).",
        explain: "Lee memperkenalkan diri sebagai 「韓国人です」 dan menyangkal dugaan Santos (「会社員じゃ ありません」) lalu menyatakan profesinya adalah 「教師です」. Gabungan dua fakta ini adalah 「韓国人の 教師です」.",
        optionExplains: [
          "A (ブラジル人の 会社員です): Salah, orang Brasil adalah Santos, dan Lee bukan karyawan perusahaan.",
          "B (韓国人の 会社員です): Salah, Lee menyatakan dirinya 会社員じゃ ありません.",
          "C (韓国人の 教師です): Benar, sesuai dengan kebangsaan (韓国人) dan profesi (教師) Lee.",
          "D (日本人の 教師です): Salah, Lee adalah orang Korea, bukan orang Jepang."
        ]
      }
    ]
  };

  window.MNN_CHOUKAI["2"] = {
    bab: 2,
    title: "Bab 2: Kata Tunjuk Benda & Kepemilikan",
    grammarFocus: "これ・それ・あれ, この・その・あの, ～か・～か, そうです・ちがいます, なんの～",
    questions: [
      {
        id: "ch2_1",
        mondaiType: "point",
        mondaiLabel: "Pemahaman Poin (ポイント理解)",
        situation: "Di ruang kantor, Yamada menanyakan benda yang dipegang Miller dan tas yang ada di kejauhan.",
        audioLines: [
          {
            speaker: "山田[やまだ]",
            gender: "male",
            slot: 0,
            jp: "ミラーさん、それは 辞書[じしょ]ですか。",
            id: "Pak Miller, apakah itu (di tangan Anda) kamus?"
          },
          {
            speaker: "ミラー",
            gender: "male",
            slot: 1,
            jp: "いいえ、辞書[じしょ]じゃ ありません。手帳[てちょう]です。",
            id: "Bukan, bukan kamus. Ini buku agenda."
          },
          {
            speaker: "山田[やまだ]",
            gender: "male",
            slot: 0,
            jp: "そうですか。あの かばんも ミラーさんのですか。",
            id: "Begitu ya. Apakah tas itu (di sana) juga milik Pak Miller?"
          },
          {
            speaker: "ミラー",
            gender: "male",
            slot: 1,
            jp: "はい、わたしのです。",
            id: "Ya, milik saya."
          }
        ],
        prompt: "「それ」は 辞書[じしょ]ですか、手帳[てちょう]ですか。",
        promptId: "Benda 'sore' (yang dipegang Miller) itu kamus atau buku agenda?",
        options: [
          "辞書[じしょ]です。",
          "雑誌[ざっし]です。",
          "手帳[てちょう]です。",
          "ノートです。"
        ],
        optionsId: [
          "Kamus.",
          "Majalah.",
          "Buku agenda.",
          "Buku catatan."
        ],
        answer: 2,
        quickAnswer: "Buku agenda (手帳); Miller membantah bahwa benda itu kamus.",
        explain: "Yamada menunjuk benda di dekat Miller dengan 「それ」 dan mengira itu kamus (「辞書ですか」). Miller membenarkan jenis benda yang sebenarnya adalah 「手帳です」 (buku agenda).",
        optionExplains: [
          "A (辞書です): Salah, Miller menyangkal dengan 「辞書じゃ ありません」.",
          "B (雑誌です): Salah, majalah tidak dibicarakan.",
          "C (手帳です): Benar, sesuai jawaban Miller 「手帳です」.",
          "D (ノートです): Salah, buku catatan tidak disebutkan."
        ]
      },
      {
        id: "ch2_2",
        mondaiType: "task",
        mondaiLabel: "Pemahaman Tugas (課題理解)",
        situation: "Di meja resepsionis, petugas menanyakan pemilik payung dan majalah yang ada di dekatnya.",
        audioLines: [
          {
            speaker: "受付[うけつけ]",
            gender: "female",
            slot: 0,
            jp: "佐藤[さとう]さん、この 傘[かさ]は 佐藤[さとう]さんのですか。",
            id: "Ibu Sato, apakah payung ini milik Ibu Sato?"
          },
          {
            speaker: "佐藤[さとう]",
            gender: "female",
            slot: 1,
            jp: "いいえ、ちがいます。この 傘[かさ]は 田中[たなか]さんのです。",
            id: "Bukan, salah. Payung ini milik Pak Tanaka."
          },
          {
            speaker: "受付[うけつけ]",
            gender: "female",
            slot: 0,
            jp: "そうですか。じゃあ、その 雑誌[ざっし]は だれのですか。",
            id: "Begitu ya. Kalau begitu, majalah itu milik siapa?"
          },
          {
            speaker: "佐藤[さとう]",
            gender: "female",
            slot: 1,
            jp: "ああ、これは わたしのです。",
            id: "Oh, ini milik saya."
          }
        ],
        prompt: "この 傘[かさ]は だれのですか。",
        promptId: "Milik siapakah payung ini?",
        options: [
          "田中[たなか]さんのです。",
          "佐藤[さとう]さんのです。",
          "受付[うけつけ]の 人[ひと]のです。",
          "ミラーさんのです。"
        ],
        optionsId: [
          "Milik Pak Tanaka.",
          "Milik Ibu Sato.",
          "Milik petugas resepsionis.",
          "Milik Pak Miller."
        ],
        answer: 0,
        quickAnswer: "Milik Pak Tanaka (田中さんのです); Sato menyangkal kepemilikan payung dengan ちがいます.",
        explain: "Perhatikan perbedaan dua benda yang ditanyakan: payung (この 傘) bukan milik Sato melainkan milik Tanaka (「この 傘は 田中さんのです」), sedangkan milik Sato adalah majalah (その 雑誌).",
        optionExplains: [
          "A (田中さんのです): Benar, Sato menyebut langsung bahwa payung itu milik Tanaka.",
          "B (佐藤さんのです): Salah, milik Sato adalah majalah, bukan payung.",
          "C (受付の 人のです): Salah, resepsionis justru bertanya siapa pemiliknya.",
          "D (ミラーさんのです): Salah, Miller tidak muncul dalam percakapan ini."
        ]
      },
      {
        id: "ch2_3",
        mondaiType: "quick_response",
        mondaiLabel: "Respons Cepat (即時応答)",
        situation: "Karina menunjuk buku yang sedang dipegang Miller dan menanyakan jenis atau isi buku tersebut.",
        audioLines: [
          {
            speaker: "カリナ",
            gender: "female",
            slot: 0,
            jp: "ミラーさん、それは 何[なん]の 本[ほん]ですか。",
            id: "Pak Miller, itu buku tentang apa?"
          }
        ],
        prompt: "ミラーさんの 返事[へんじ]は？",
        promptId: "Manakah respons yang tepat dari Miller?",
        options: [
          "はい、わたしの 本[ほん]です。",
          "いいえ、ちがいます。雑誌[ざっし]です。",
          "はい、そうです。本[ほん]です。",
          "日本語[にほんご]の 本[ほん]です。"
        ],
        optionsId: [
          "Ya, ini buku saya.",
          "Bukan, salah. Ini majalah.",
          "Ya, betul. Ini buku.",
          "Ini buku bahasa Jepang."
        ],
        answer: 3,
        quickAnswer: "Pertanyaan 何の 本ですか menanyakan isi/topik buku, jadi tidak dijawab dengan はい/いいえ.",
        explain: "Pola 「何の N ですか」 menggunakan kata tanya 「何」 untuk menanyakan topik atau isi suatu benda. Pertanyaan kata tanya tidak boleh dijawab dengan 「はい」 atau 「いいえ」, melainkan langsung menyebutkan isinya: 「日本語の 本です」.",
        optionExplains: [
          "A (はい、わたしの 本です): Salah, menjawab pertanyaan kata tanya 何の dengan はい dan menyebut pemilik tidak nyambung.",
          "B (いいえ、ちがいます。雑誌です): Salah, penanya tidak bertanya 'apakah ini buku?', melainkan 'buku tentang apa?'.",
          "C (はい、そうです。本です): Salah, はい、そうです hanya dipakai untuk pertanyaan ya/tidak.",
          "D (日本語の 本です): Benar, langsung menjelaskan topik buku dengan pola N1 の N2 です."
        ]
      },
      {
        id: "ch2_4",
        mondaiType: "nuance",
        mondaiLabel: "Nuansa & Konteks (概要・ニュアンス)",
        situation: "Sato bertanya tentang alat tulis Miller, lalu Miller memberikan bingkisan kecil sebagai tanda perkenalan.",
        audioLines: [
          {
            speaker: "佐藤[さとう]",
            gender: "female",
            slot: 0,
            jp: "ミラーさん、それは ボールペンですか、シャープペンシルですか。",
            id: "Pak Miller, apakah itu pulpen atau pensil mekanik?"
          },
          {
            speaker: "ミラー",
            gender: "male",
            slot: 1,
            jp: "シャープペンシルです。あのう、これ、ほんの 気持[きも]ちです。どうぞ。",
            id: "Ini pensil mekanik. Anu, ini sekadar tanda hati (bingkisan kecil). Silakan."
          },
          {
            speaker: "佐藤[さとう]",
            gender: "female",
            slot: 0,
            jp: "えっ、何[なん]ですか。",
            id: "Eh, apa ini?"
          },
          {
            speaker: "ミラー",
            gender: "male",
            slot: 1,
            jp: "アメリカの チョコレートです。",
            id: "Cokelat dari Amerika."
          }
        ],
        prompt: "「これ、ほんの 気持[きも]ちです」は 何[なん]ですか。",
        promptId: "Apakah yang dimaksud dengan 'kore, hon no kimochi desu'?",
        options: [
          "シャープペンシルです。",
          "アメリカの チョコレートです。",
          "ボールペンです。",
          "日本[にほん]の 本[ほん]です。"
        ],
        optionsId: [
          "Pensil mekanik.",
          "Cokelat Amerika.",
          "Pulpen.",
          "Buku Jepang."
        ],
        answer: 1,
        quickAnswer: "Bingkisan yang diberikan Miller dengan ungkapan ほんの 気持ちです adalah cokelat Amerika.",
        explain: "Ungkapan 「ほんの 気持ちです」 dipakai saat memberikan hadiah atau oleh-oleh dengan rendah hati. Ketika Sato bertanya 「何ですか」, Miller menjawab 「アメリカの チョコレートです」.",
        optionExplains: [
          "A (シャープペンシルです): Salah, pensil mekanik adalah benda milik Miller yang ditanyakan Sato di awal, bukan oleh-oleh.",
          "B (アメリカの チョコレートです): Benar, itulah isi bingkisan yang diserahkan Miller.",
          "C (ボールペンです): Salah, pulpen hanyalah pilihan pembanding di pertanyaan awal.",
          "D (日本の 本です): Salah, tidak disebutkan dalam percakapan."
        ]
      }
    ]
  };

  window.MNN_CHOUKAI["3"] = {
    bab: 3,
    title: "Bab 3: Tempat, Arah Sopan, Asal Produk & Harga",
    grammarFocus: "ここ・そこ・あそこ, こちら・そちら・あちら, どこ・どちら, いくら, どこの N",
    questions: [
      {
        id: "ch3_1",
        mondaiType: "task",
        mondaiLabel: "Pemahaman Tugas (課題理解)",
        situation: "Di pusat perbelanjaan, seorang pengunjung perempuan menanyakan lantai bagian tas dan bagian sepatu.",
        audioLines: [
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "すみません。かばん売[う]り場[ば]は どこですか。",
            id: "Permisi. Di mana bagian penjualan tas?"
          },
          {
            speaker: "店員[てんいん]",
            gender: "male",
            slot: 1,
            jp: "かばん売[う]り場[ば]は 3階[がい]です。",
            id: "Bagian penjualan tas ada di lantai 3."
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "靴[くつ]売[う]り場[ば]も 3階[がい]ですか。",
            id: "Apakah bagian penjualan sepatu juga di lantai 3?"
          },
          {
            speaker: "店員[てんいん]",
            gender: "male",
            slot: 1,
            jp: "いいえ、靴[くつ]売[う]り場[ば]は 2階[かい]です。",
            id: "Bukan, bagian penjualan sepatu ada di lantai 2."
          }
        ],
        prompt: "靴[くつ]売[う]り場[ば]は 何階[なんがい]ですか。",
        promptId: "Di lantai berapakah bagian penjualan sepatu?",
        options: [
          "1階[かい]です。",
          "2階[かい]です。",
          "3階[がい]です。",
          "地下[ちか]1階[かい]です。"
        ],
        optionsId: [
          "Lantai 1.",
          "Lantai 2.",
          "Lantai 3.",
          "Lantai B1 (basement 1)."
        ],
        answer: 1,
        quickAnswer: "Lantai 2 (2階); bagian tas di lantai 3, tetapi bagian sepatu di lantai 2.",
        explain: "Waspadai pengecoh 「3階」! Lantai 3 adalah lokasi bagian tas (かばん売り場). Ketika ditanya apakah sepatu juga di lantai 3, pramuniaga menjawab 「いいえ、靴売り場は 2階です」. Perhatikan juga cara baca 「3階[がい]」 dan 「何階[なんがい]」.",
        optionExplains: [
          "A (1階です): Salah, lantai 1 tidak disebutkan.",
          "B (2階です): Benar, sesuai koreksi pramuniaga pada baris terakhir.",
          "C (3階です): Salah, lantai 3 adalah bagian tas, bukan sepatu.",
          "D (地下1階です): Salah, basement tidak disebutkan."
        ]
      },
      {
        id: "ch3_2",
        mondaiType: "point",
        mondaiLabel: "Pemahaman Poin (ポイント理解)",
        situation: "Di toko jam tangan, seorang pembeli pria menanyakan negara asal dan harga sebuah jam tangan.",
        audioLines: [
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "すみません。この 時計[とけい]は どこのですか。",
            id: "Permisi. Jam tangan ini buatan mana?"
          },
          {
            speaker: "店員[てんいん]",
            gender: "female",
            slot: 1,
            jp: "それは スイスの 時計[とけい]です。",
            id: "Itu jam tangan buatan Swiss."
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "そうですか。いくらですか。",
            id: "Begitu ya. Berapa harganya?"
          },
          {
            speaker: "店員[てんいん]",
            gender: "female",
            slot: 1,
            jp: "25,000円[えん]です。あちらの 日本[にほん]の 時計[とけい]は 18,000円[えん]です。",
            id: "25.000 yen. Jam tangan Jepang yang di sebelah sana 18.000 yen."
          }
        ],
        prompt: "スイスの 時計[とけい]は いくらですか。",
        promptId: "Berapakah harga jam tangan buatan Swiss?",
        options: [
          "25,000円[えん]です。",
          "18,000円[えん]です。",
          "2,500円[えん]です。",
          "15,000円[えん]です。"
        ],
        optionsId: [
          "25.000 yen.",
          "18.000 yen.",
          "2.500 yen.",
          "15.000 yen."
        ],
        answer: 0,
        quickAnswer: "25.000 yen (25,000円); 18.000 yen adalah harga jam buatan Jepang.",
        explain: "Pembeli memegang/menunjuk jam buatan Swiss (「この 時計は どこのですか」 → 「スイスの 時計です」) lalu menanyakan harganya. Pramuniaga menyebut 「25,000円です」 sebelum membandingkannya dengan jam Jepang yang harganya 18.000 yen.",
        optionExplains: [
          "A (25,000円です): Benar, harga jam Swiss yang ditanyakan pembeli adalah 25.000 yen.",
          "B (18,000円です): Salah, itu harga jam buatan Jepang (あちらの 日本の 時計).",
          "C (2,500円です): Salah, keliru nilai ribuan vs puluhan ribu (にまんごせん vs にせんごひゃく).",
          "D (15,000円です): Salah, angka ini tidak disebutkan."
        ]
      },
      {
        id: "ch3_3",
        mondaiType: "quick_response",
        mondaiLabel: "Respons Cepat (即時応答)",
        situation: "Di meja resepsionis, petugas menanyakan negara asal tamu secara sopan menggunakan kata tanya どちら.",
        audioLines: [
          {
            speaker: "受付[うけつけ]",
            gender: "female",
            slot: 0,
            jp: "失礼[しつれい]ですが、お国[くに]は どちらですか。",
            id: "Maaf mengganggu, dari negara manakah asal Anda?"
          }
        ],
        prompt: "男[おとこ]の 人[ひと]の 返事[へんじ]は？",
        promptId: "Manakah respons yang tepat dari pria tersebut?",
        options: [
          "2階[かい]です。",
          "パワー電気[でんき]の 社員[しゃいん]です。",
          "10,000円[えん]です。",
          "インドネシアです。"
        ],
        optionsId: [
          "Lantai 2.",
          "Karyawan Power Denki.",
          "10.000 yen.",
          "Indonesia."
        ],
        answer: 3,
        quickAnswer: "お国は どちらですか adalah cara sopan menanyakan negara asal, dijawab dengan nama negara.",
        explain: "Di Bab 3, 「どちら」 merupakan bentuk sopan dari 「どこ」. Saat dipasangkan dengan 「お国」 ('negara Anda'), artinya menanyakan asal negara seseorang secara sopan.",
        optionExplains: [
          "A (2階です): Salah, menjawab lokasi lantai padahal yang ditanyakan adalah お国 (negara).",
          "B (パワー電気の 社員です): Salah, itu jawaban untuk pertanyaan 会社は どちらですか (perusahaan apa).",
          "C (10,000円です): Salah, itu jawaban untuk pertanyaan harga (いくらですか).",
          "D (インドネシアです): Benar, langsung menyebutkan nama negara asal dengan tepat."
        ]
      },
      {
        id: "ch3_4",
        mondaiType: "nuance",
        mondaiLabel: "Nuansa & Konteks (概要・ニュアンス)",
        situation: "Di gedung kampus, Karina mengira tempat mereka berdiri adalah ruang kelas, lalu Tanaka meluruskan nama ruangan tersebut.",
        audioLines: [
          {
            speaker: "カリナ",
            gender: "female",
            slot: 0,
            jp: "すみません。教室[きょうしつ]は ここですか。",
            id: "Permisi. Apakah ruang kelasnya di sini?"
          },
          {
            speaker: "田中[たなか]",
            gender: "male",
            slot: 1,
            jp: "いいえ、ここは 事務所[じむしょ]です。",
            id: "Bukan, di sini kantor tata usaha."
          },
          {
            speaker: "カリナ",
            gender: "female",
            slot: 0,
            jp: "そうですか。じゃあ、教室[きょうしつ]は どこですか。",
            id: "Begitu ya. Kalau begitu, di mana ruang kelasnya?"
          },
          {
            speaker: "田中[たなか]",
            gender: "male",
            slot: 1,
            jp: "あちらです。食堂[しょくどう]は 2階[かい]です。",
            id: "Di sebelah sana. Kantin ada di lantai 2."
          }
        ],
        prompt: "ここは どこですか。",
        promptId: "Di manakah tempat mereka berada ('koko')?",
        options: [
          "教室[きょうしつ]です。",
          "食堂[しょくどう]です。",
          "事務所[じむしょ]です。",
          "図書館[としょかん]です。"
        ],
        optionsId: [
          "Ruang kelas.",
          "Kantin.",
          "Kantor tata usaha.",
          "Perpustakaan."
        ],
        answer: 2,
        quickAnswer: "Mereka berada di kantor tata usaha (事務所), bukan di ruang kelas.",
        explain: "Kata tunjuk tempat 「ここ」 merujuk pada lokasi pembicara saat ini. Tanaka menjawab 「いいえ、ここは 事務所です」, sedangkan ruang kelas ada di arah lain yang jauh (「あちらです」).",
        optionExplains: [
          "A (教室です): Salah, ruang kelas berada di sebelah sana (あちら), bukan di sini.",
          "B (食堂です): Salah, kantin berada di lantai 2.",
          "C (事務所です): Benar, Tanaka menjelaskan langsung bahwa 「ここは 事務所です」.",
          "D (図書館です): Salah, perpustakaan tidak disebutkan dalam dialog."
        ]
      }
    ]
  };

  window.MNN_CHOUKAI["4"] = {
    bab: 4,
    title: "Bab 4: Jam, Hari, & 4 Bentuk Kata Kerja ます",
    grammarFocus: "～時～分, ～曜日, ます/ません/ました/ませんでした, から～まで, に (waktu)",
    questions: [
      {
        id: "ch4_1",
        mondaiType: "task",
        mondaiLabel: "Pemahaman Tugas (課題理解)",
        situation: "Sato bertanya kepada petugas perpustakaan mengenai jam buka dan hari tutup perpustakaan.",
        audioLines: [
          {
            speaker: "佐藤[さとう]",
            gender: "female",
            slot: 0,
            jp: "すみません、図書館[としょかん]は 何時[なんじ]から 何時[なんじ]までですか。",
            id: "Permisi, perpustakaan buka dari jam berapa sampai jam berapa?"
          },
          {
            speaker: "職員[しょくいん]",
            gender: "male",
            slot: 1,
            jp: "午前[ごぜん] 9時[じ]から 午後[ごご] 6時[じ]までです。",
            id: "Dari jam 9 pagi sampai jam 6 sore."
          },
          {
            speaker: "佐藤[さとう]",
            gender: "female",
            slot: 0,
            jp: "休[やす]みは 何曜日[なんようび]ですか。",
            id: "Hari liburnya hari apa?"
          },
          {
            speaker: "職員[しょくいん]",
            gender: "male",
            slot: 1,
            jp: "月曜日[げつようび]です。土曜日[どようび]と 日曜日[にちようび]は 休[やす]みじゃ ありません。",
            id: "Hari Senin. Hari Sabtu dan Minggu tidak libur."
          }
        ],
        prompt: "図書館[としょかん]の 休[やす]みは 何曜日[なんようび]ですか。",
        promptId: "Hari apakah perpustakaan libur?",
        options: [
          "土曜日[どようび]と 日曜日[にちようび]です。",
          "日曜日[にちようび]です。",
          "月曜日[げつようび]です。",
          "金曜日[きんようび]です。"
        ],
        optionsId: [
          "Hari Sabtu dan Minggu.",
          "Hari Minggu.",
          "Hari Senin.",
          "Hari Jumat."
        ],
        answer: 2,
        quickAnswer: "Hari Senin (月曜日); Sabtu dan Minggu justru buka (休みじゃ ありません).",
        explain: "Saat Sato bertanya hari libur dengan 「休みは 何曜日ですか」, petugas menjawab 「月曜日です」 lalu menambahkan penegasan bahwa Sabtu dan Minggu tidak libur (「土曜日と 日曜日は 休みじゃ ありません」).",
        optionExplains: [
          "A (土曜日と 日曜日です): Salah, petugas menegaskan Sabtu dan Minggu tidak libur.",
          "B (日曜日です): Salah, hari Minggu perpustakaan buka.",
          "C (月曜日です): Benar, sesuai jawaban petugas pada baris terakhir.",
          "D (金曜日です): Salah, hari Jumat tidak disebutkan."
        ]
      },
      {
        id: "ch4_2",
        mondaiType: "point",
        mondaiLabel: "Pemahaman Poin (ポイント理解)",
        situation: "Di kantor, Yamada menanyakan jam bangun rutin Miller, jam bangun pagi ini, dan jam tidurnya tadi malam.",
        audioLines: [
          {
            speaker: "山田[やまだ]",
            gender: "male",
            slot: 0,
            jp: "ミラーさんは 毎朝[まいあさ] 何時[なんじ]に 起[お]きますか。",
            id: "Pak Miller tiap pagi bangun jam berapa?"
          },
          {
            speaker: "ミラー",
            gender: "male",
            slot: 1,
            jp: "6時[じ]半[はん]に 起[お]きます。でも、けさ 7時[じ]15分[ふん]に 起[お]きました。",
            id: "Saya bangun jam 6.30. Tetapi, pagi ini saya bangun jam 7.15."
          },
          {
            speaker: "山田[やまだ]",
            gender: "male",
            slot: 0,
            jp: "そうですか。きのうの 晩[ばん] 何時[なんじ]に 寝[ね]ましたか。",
            id: "Begitu ya. Tadi malam tidur jam berapa?"
          },
          {
            speaker: "ミラー",
            gender: "male",
            slot: 1,
            jp: "12時[じ]半[はん]に 寝[ね]ました。",
            id: "Saya tidur jam 12.30 (malam)."
          }
        ],
        prompt: "ミラーさんは けさ 何時[なんじ]に 起[お]きましたか。",
        promptId: "Jam berapakah Miller bangun pagi ini ('kesa')?",
        options: [
          "7時[じ]15分[ふん]に 起[お]きました。",
          "6時[じ]半[はん]に 起[お]きました。",
          "12時[じ]半[はん]に 起[お]きました。",
          "7時[じ]半[はん]に 起[お]きました。"
        ],
        optionsId: [
          "Bangun jam 7.15.",
          "Bangun jam 6.30.",
          "Bangun jam 12.30.",
          "Bangun jam 7.30."
        ],
        answer: 0,
        quickAnswer: "Jam 7.15 (7時15分); jam 6.30 adalah kebiasaan setiap pagi (毎朝), bukan pagi ini.",
        explain: "Soal ini menguji pembedaan waktu kebiasaan (「毎朝 6時半に 起きます」) dengan kejadian spesifik pagi ini (「けさ 7時15分に 起きました」). Jam 12.30 adalah jam tidur tadi malam.",
        optionExplains: [
          "A (7時15分に 起きました): Benar, sesuai kalimat 「けさ 7時15分に 起きました」.",
          "B (6時半に 起きました): Salah, 6.30 adalah jadwal bangun rutin setiap pagi, bukan pagi ini.",
          "C (12時半に 起きました): Salah, 12.30 adalah waktu Miller tidur tadi malam (寝ました).",
          "D (7時半に 起きました): Salah, bukan jam setengah delapan melainkan 7.15."
        ]
      },
      {
        id: "ch4_3",
        mondaiType: "quick_response",
        mondaiLabel: "Respons Cepat (即時応答)",
        situation: "Kimura menanyakan kepada Miller apakah kemarin malam ia belajar.",
        audioLines: [
          {
            speaker: "木村[きむら]",
            gender: "female",
            slot: 0,
            jp: "ミラーさん、きのうの 晩[ばん] 勉強[べんきょう]しましたか。",
            id: "Pak Miller, apakah tadi malam belajar?"
          }
        ],
        prompt: "ミラーさんの 返事[へんじ]は？",
        promptId: "Manakah respons yang tepat dari Miller?",
        options: [
          "はい、毎晩[まいばん] 勉強[べんきょう]しません。",
          "いいえ、勉強[べんきょう]しませんでした。",
          "はい、7時[じ]に 勉強[べんきょう]しません。",
          "いいえ、きのう 勉強[べんきょう]します。"
        ],
        optionsId: [
          "Ya, setiap malam tidak belajar.",
          "Tidak, tidak belajar (lampau).",
          "Ya, jam 7 tidak belajar.",
          "Tidak, kemarin akan belajar."
        ],
        answer: 1,
        quickAnswer: "Pertanyaan lampau 勉強しましたか harus dijawab dengan bentuk lampau: 勉強しました atau 勉強しませんでした.",
        explain: "Kala (tense) pada pertanyaan harus cocok dengan jawabannya. Karena 「きのうの 晩」 dan 「勉強しましたか」 adalah bentuk lampau, jawaban negatifnya wajib menggunakan 「～ませんでした」.",
        optionExplains: [
          "A (はい、毎晩 勉強しません): Salah, kontradiksi antara はい dan bentuk negatif, serta bukan bentuk lampau.",
          "B (いいえ、勉強しませんでした): Benar, menjawab pertanyaan lampau dengan bentuk negatif lampau secara tepat.",
          "C (はい、7時に 勉強しません): Salah, kontradiksi antara はい dan ません serta salah kala.",
          "D (いいえ、きのう 勉強します): Salah, kata lampau きのう tidak boleh dipasangkan dengan bentuk non-lampau します."
        ]
      },
      {
        id: "ch4_4",
        mondaiType: "nuance",
        mondaiLabel: "Nuansa & Konteks (概要・ニュアンス)",
        situation: "Tanaka dan Santos mengobrol tentang jam kerja harian dan apakah Santos bekerja dua hari yang lalu (Minggu).",
        audioLines: [
          {
            speaker: "田中[たなか]",
            gender: "male",
            slot: 0,
            jp: "サントスさんは 毎日[まいにち] 何時[なんじ]から 何時[なんじ]まで 働[はたら]きますか。",
            id: "Pak Santos tiap hari bekerja dari jam berapa sampai jam berapa?"
          },
          {
            speaker: "サントス",
            gender: "male",
            slot: 1,
            jp: "9時[じ]から 5時[じ]まで 働[はたら]きます。昼休[ひるやす]みは 12時[じ]から 1時[じ]までです。",
            id: "Saya bekerja dari jam 9 sampai jam 5. Istirahat siang dari jam 12 sampai jam 1."
          },
          {
            speaker: "田中[たなか]",
            gender: "male",
            slot: 0,
            jp: "おとといは 日曜日[にちようび]でしたね。働[はたら]きましたか。",
            id: "Dua hari yang lalu hari Minggu ya. Apakah bekerja?"
          },
          {
            speaker: "サントス",
            gender: "male",
            slot: 1,
            jp: "いいえ、働[はたら]きませんでした。休[やす]みました。",
            id: "Tidak, tidak bekerja. Saya beristirahat (libur)."
          }
        ],
        prompt: "サントスさんは おととい 働[はたら]きましたか。",
        promptId: "Apakah Pak Santos bekerja dua hari yang lalu?",
        options: [
          "はい、9時[じ]から 5時[じ]まで 働[はたら]きました。",
          "はい、12時[じ]から 1時[じ]まで 働[はたら]きました。",
          "いいえ、おととい 働[はたら]きません。",
          "いいえ、働[はたら]きませんでした。休[やす]みました。"
        ],
        optionsId: [
          "Ya, bekerja dari jam 9 sampai jam 5.",
          "Ya, bekerja dari jam 12 sampai jam 1.",
          "Tidak, dua hari yang lalu tidak bekerja (non-lampau).",
          "Tidak, tidak bekerja. Beristirahat."
        ],
        answer: 3,
        quickAnswer: "Tidak; Santos tidak bekerja dua hari yang lalu (働きませんでした) karena hari Minggu ia libur.",
        explain: "Jam 9 sampai jam 5 adalah jam kerja harian Santos, sedangkan jam 12 sampai jam 1 adalah jam istirahat siang. Untuk hari Minggu dua hari lalu (おととい), Santos menegaskan ia tidak bekerja (「いいえ、働きませんでした。休みました」).",
        optionExplains: [
          "A (はい、9時から 5時まで 働きました): Salah, 9–5 adalah jadwal kerja harian, bukan aktivitas hari Minggu kemarin lusa.",
          "B (はい、12時から 1時まで 働きました): Salah, 12–1 justru jam istirahat siang.",
          "C (いいえ、おととい 働きません): Salah secara tata bahasa karena おととい (lampau) tidak cocok dengan 働きません (non-lampau).",
          "D (いいえ、働きませんでした。休みました): Benar, sesuai isi percakapan dan menggunakan bentuk lampau yang tepat."
        ]
      }
    ]
  };

  window.MNN_CHOUKAI["5"] = {
    bab: 5,
    title: "Bab 5: Perpindahan, Transportasi, & Kalender",
    grammarFocus: "へ 行きます・来ます・帰ります, で (transportasi), と (bersama), ～月～日, いつ",
    questions: [
      {
        id: "ch5_1",
        mondaiType: "task",
        mondaiLabel: "Pemahaman Tugas (課題理解)",
        situation: "Miller menanyakan rencana perjalanan Karina ke Kyoto Sabtu depan dan sarana transportasi yang akan dipakai.",
        audioLines: [
          {
            speaker: "ミラー",
            gender: "male",
            slot: 0,
            jp: "カリナさん、来週[らいしゅう]の 土曜日[どようび] どこへ 行[い]きますか。",
            id: "Karina, Sabtu minggu depan pergi ke mana?"
          },
          {
            speaker: "カリナ",
            gender: "female",
            slot: 1,
            jp: "京都[きょうと]へ 行[い]きます。美術館[びじゅつかん]へ 行[い]きます。",
            id: "Saya pergi ke Kyoto. Saya pergi ke museum seni."
          },
          {
            speaker: "ミラー",
            gender: "male",
            slot: 0,
            jp: "新幹線[しんかんせん]で 行[い]きますか。",
            id: "Apakah pergi naik Shinkansen?"
          },
          {
            speaker: "カリナ",
            gender: "female",
            slot: 1,
            jp: "いいえ、新幹線[しんかんせん]じゃ ありません。普通[ふつう]の 電車[でんしゃ]で 行[い]きます。",
            id: "Bukan, bukan Shinkansen. Saya pergi naik kereta biasa."
          }
        ],
        prompt: "カリナさんは 何[なん]で 京都[きょうと]へ 行[い]きますか。",
        promptId: "Naik apakah Karina pergi ke Kyoto?",
        options: [
          "新幹線[しんかんせん]で 行[い]きます。",
          "バスで 行[い]きます。",
          "タクシーで 行[い]きます。",
          "普通[ふつう]の 電車[でんしゃ]で 行[い]きます。"
        ],
        optionsId: [
          "Pergi naik Shinkansen.",
          "Pergi naik bus.",
          "Pergi naik taksi.",
          "Pergi naik kereta biasa."
        ],
        answer: 3,
        quickAnswer: "Naik kereta biasa (普通の 電車で); Karina membantah naik Shinkansen.",
        explain: "Pertanyaan 「何で」 menanyakan alat transportasi, dijawab dengan partikel 「で」. Saat Miller menebak 「新幹線で 行きますか」, Karina menyangkal dan menjawab 「普通の 電車で 行きます」.",
        optionExplains: [
          "A (新幹線で 行きます): Salah, Shinkansen adalah tebakan Miller yang dibantah oleh Karina.",
          "B (バスで 行きます): Salah, bus tidak disebutkan dalam dialog.",
          "C (タクシーで 行きます): Salah, taksi tidak disebutkan dalam dialog.",
          "D (普通の 電車で 行きます): Benar, sesuai pernyataan Karina di baris terakhir."
        ]
      },
      {
        id: "ch5_2",
        mondaiType: "point",
        mondaiLabel: "Pemahaman Poin (ポイント理解)",
        situation: "Yamada menanyakan tanggal kepulangan Kimura dan dengan siapa ia akan pulang.",
        audioLines: [
          {
            speaker: "山田[やまだ]",
            gender: "male",
            slot: 0,
            jp: "木村[きむら]さん、いつ うちへ 帰[かえ]りますか。",
            id: "Ibu Kimura, kapan pulang ke rumah?"
          },
          {
            speaker: "木村[きむら]",
            gender: "female",
            slot: 1,
            jp: "来月[らいげつ]の 8日[ようか]に 帰[かえ]ります。",
            id: "Saya pulang pada tanggal 8 bulan depan."
          },
          {
            speaker: "山田[やまだ]",
            gender: "male",
            slot: 0,
            jp: "そうですか。だれと 帰[かえ]りますか。",
            id: "Begitu ya. Pulang bersama siapa?"
          },
          {
            speaker: "木村[きむら]",
            gender: "female",
            slot: 1,
            jp: "一人[ひとり]で 帰[かえ]りません。友達[ともだち]と 帰[かえ]ります。",
            id: "Saya tidak pulang sendirian. Saya pulang bersama teman."
          }
        ],
        prompt: "木村[きむら]さんは いつ だれと うちへ 帰[かえ]りますか。",
        promptId: "Kapan dan bersama siapa Kimura pulang ke rumah?",
        options: [
          "来月[らいげつ]の 4日[よっか]に 一人[ひとり]で 帰[かえ]ります。",
          "来月[らいげつ]の 8日[ようか]に 友達[ともだち]と 帰[かえ]ります。",
          "今月[こんげつ]の 8日[ようか]に 家族[かぞく]と 帰[かえ]ります。",
          "来月[らいげつ]の 20日[はつか]に 友達[ともだち]と 帰[かえ]ります。"
        ],
        optionsId: [
          "Pulang sendirian pada tanggal 4 bulan depan.",
          "Pulang bersama teman pada tanggal 8 bulan depan.",
          "Pulang bersama keluarga pada tanggal 8 bulan ini.",
          "Pulang bersama teman pada tanggal 20 bulan depan."
        ],
        answer: 1,
        quickAnswer: "Tanggal 8 bulan depan (来月の 8日[ようか]) bersama teman (友達と).",
        explain: "Waspadai perbedaan bacaan tanggal khusus: 「4日[よっか]」 (tgl 4) dan 「8日[ようか]」 (tgl 8) sering tertukar saat mendengar. Kimura berkata 「来月の 8日[ようか]」 dan menambahkan 「一人で 帰りません。友達と 帰ります」.",
        optionExplains: [
          "A (来月の 4日に 一人で 帰ります): Salah, bukan tanggal 4 (よっか) dan bukan sendirian (一人で).",
          "B (来月の 8日に 友達と 帰ります): Benar, bulan depan (来月), tanggal 8 (ようか), bersama teman (友達と).",
          "C (今月の 8日に 家族と 帰ります): Salah, waktunya bulan depan (来月) bukan bulan ini (今月), dan bersama teman bukan keluarga.",
          "D (来月の 20日に 友達と 帰ります): Salah, tanggal 20 (はつか) tidak disebutkan."
        ]
      },
      {
        id: "ch5_3",
        mondaiType: "quick_response",
        mondaiLabel: "Respons Cepat (即時応答)",
        situation: "Sato bertanya kepada Miller apakah ia pergi ke suatu tempat pada hari Minggu kemarin.",
        audioLines: [
          {
            speaker: "佐藤[さとう]",
            gender: "female",
            slot: 0,
            jp: "ミラーさん、きのうの 日曜日[にちようび] どこか 行[い]きましたか。",
            id: "Pak Miller, apakah kemarin hari Minggu pergi ke suatu tempat?"
          }
        ],
        prompt: "ミラーさんの 返事[へんじ]は？",
        promptId: "Manakah respons yang tepat dari Miller?",
        options: [
          "いいえ、どこへも 行[い]きませんでした。",
          "はい、どこも 行[い]きませんでした。",
          "いいえ、どこへ 行[い]きました。",
          "はい、あした デパートへ 行[い]きません。"
        ],
        optionsId: [
          "Tidak, saya tidak pergi ke mana pun.",
          "Ya, tidak pergi ke mana pun.",
          "Tidak, saya pergi ke mana.",
          "Ya, besok tidak pergi ke toserba."
        ],
        answer: 0,
        quickAnswer: "Penyangkalan total dari どこか 行きましたか adalah いいえ、どこへも 行きませんでした.",
        explain: "Di Bab 5, untuk menjawab negatif atas pertanyaan 「どこか」 ('ke suatu tempat?'), kita memakai pola 「どこ［へ］も ＋ bentuk negatif」. Karena pertanyaannya lampau (きのう), gunakan 「行きませんでした」.",
        optionExplains: [
          "A (いいえ、どこへも 行きませんでした): Benar, pola penyangkalan total tempat sekaligus cocok dengan kala lampau.",
          "B (はい、どこも 行きませんでした): Salah, kontradiksi antara はい dan kalimat negatif 行きませんでした.",
          "C (いいえ、どこへ 行きました): Salah, どこへ tanpa も tidak bisa dipakai di kalimat pernyataan biasa dan tidak cocok dengan いいえ.",
          "D (はい、あした デパートへ 行きません): Salah, waktunya tidak cocok (pertanyaan tentang kemarin きのう) serta はい bertentangan dengan 行きません."
        ]
      },
      {
        id: "ch5_4",
        mondaiType: "nuance",
        mondaiLabel: "Nuansa & Konteks (概要・ニュアンス)",
        situation: "Tanaka dan Santos mengobrol tentang tanggal kedatangan Santos ke Jepang serta hari ulang tahun mereka berdua.",
        audioLines: [
          {
            speaker: "田中[たなか]",
            gender: "male",
            slot: 0,
            jp: "サントスさんは いつ 日本[にほん]へ 来[き]ましたか。",
            id: "Pak Santos kapan datang ke Jepang?"
          },
          {
            speaker: "サントス",
            gender: "male",
            slot: 1,
            jp: "去年[きょねん]の 4月[がつ] 15日[にち]に 来[き]ました。",
            id: "Saya datang pada tanggal 15 April tahun lalu."
          },
          {
            speaker: "田中[たなか]",
            gender: "male",
            slot: 0,
            jp: "そうですか。サントスさんの 誕生日[たんじょうび]は いつですか。",
            id: "Begitu ya. Kapan ulang tahun Pak Santos?"
          },
          {
            speaker: "サントス",
            gender: "male",
            slot: 1,
            jp: "9月[がつ] 5日[いつか]です。田中[たなか]さんは？",
            id: "Tanggal 5 September. Kalau Pak Tanaka?"
          },
          {
            speaker: "田中[たなか]",
            gender: "male",
            slot: 0,
            jp: "わたしは 11月[がつ] 20日[はつか]です。",
            id: "Saya tanggal 20 November."
          }
        ],
        prompt: "サントスさんの 誕生日[たんじょうび]は いつですか。",
        promptId: "Kapankah ulang tahun Pak Santos?",
        options: [
          "4月[がつ] 15日[にち]です。",
          "11月[がつ] 20日[はつか]です。",
          "9月[がつ] 5日[いつか]です。",
          "9月[がつ] 9日[ここのか]です。"
        ],
        optionsId: [
          "Tanggal 15 April.",
          "Tanggal 20 November.",
          "Tanggal 5 September.",
          "Tanggal 9 September."
        ],
        answer: 2,
        quickAnswer: "Tanggal 5 September (9月 5日[いつか]); 15 April adalah tanggal tiba di Jepang, dan 20 November adalah ulang tahun Tanaka.",
        explain: "Ada tiga tanggal dalam percakapan ini: 15 April tahun lalu (kedatangan Santos ke Jepang), 5 September (ulang tahun Santos), dan 20 November (ulang tahun Tanaka). Dengarkan siapa pemilik masing-masing tanggal dengan cermat.",
        optionExplains: [
          "A (4月 15日です): Salah, 15 April adalah tanggal kedatangan Santos ke Jepang (日本へ 来ました).",
          "B (11月 20日です): Salah, 20 November adalah ulang tahun Tanaka, bukan Santos.",
          "C (9月 5日です): Benar, sesuai jawaban Santos 「9月 5日です」.",
          "D (9月 9日です): Salah, bukan tanggal 9 (ここのか) melainkan tanggal 5 (いつか)."
        ]
      }
    ]
  };
})();
