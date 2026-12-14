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
    ],
    extraSessions: [
      {
        session: 2,
        label: "Situasi Sehari-hari / Kerja",
        title: "Bab 1 (Sesi 2): Resepsionis Kantor & Perkenalan Rekan",
        grammarFocus: "N1 は N2 です / じゃ ありません, ～も, ～の, ～歳[さい], おいくつ, どなた",
        questions: [
          {
            id: "ch1_s2_1",
            mondaiType: "task",
            mondaiLabel: "Pemahaman Tugas (課題理解)",
            situation: "Di meja resepsionis kantor IMC, petugas mengonfirmasi nama, perusahaan, dan pekerjaan tamu bernama Suzuki.",
            audioLines: [
              {
                speaker: "受付[うけつけ]",
                gender: "female",
                slot: 0,
                jp: "失礼[しつれい]ですが、お名前[なまえ]は 鈴木[すずき]さんですか。",
                id: "Maaf mengganggu, apakah nama Anda Bapak Suzuki?"
              },
              {
                speaker: "鈴木[すずき]",
                gender: "male",
                slot: 1,
                jp: "はい、鈴木[すずき]です。AKCの 社員[しゃいん]です。",
                id: "Ya, saya Suzuki. Saya karyawan AKC."
              },
              {
                speaker: "受付[うけつけ]",
                gender: "female",
                slot: 0,
                jp: "鈴木[すずき]さんは 研究者[けんきゅうしゃ]ですか。",
                id: "Apakah Bapak Suzuki peneliti?"
              },
              {
                speaker: "鈴木[すずき]",
                gender: "male",
                slot: 1,
                jp: "いいえ、研究者[けんきゅうしゃ]じゃ ありません。エンジニアです。",
                id: "Bukan, saya bukan peneliti. Saya insinyur."
              }
            ],
            prompt: "鈴木[すずき]さんは どこの だれですか。",
            promptId: "Dari manakah dan apakah pekerjaan Bapak Suzuki?",
            options: [
              "IMCの 研究者[けんきゅうしゃ]です。",
              "AKCの 研究者[けんきゅうしゃ]です。",
              "AKCの エンジニアです。",
              "IMCの エンジニアです。"
            ],
            optionsId: [
              "Peneliti di IMC.",
              "Peneliti di AKC.",
              "Insinyur di AKC.",
              "Insinyur di IMC."
            ],
            answer: 2,
            quickAnswer: "Insinyur di AKC (AKCの エンジニアです); Suzuki menyangkal profesi peneliti.",
            explain: "Suzuki mengonfirmasi bahwa ia karyawan AKC (「AKCの 社員です」), lalu menyangkal dugaan resepsionis tentang profesinya dengan 「研究者じゃ ありません。エンジニアです」.",
            optionExplains: [
              "A (IMCの 研究者です): Salah, perusahaan maupun profesinya tidak sesuai dengan keterangan Suzuki.",
              "B (AKCの 研究者です): Salah, Suzuki membantah bahwa dirinya peneliti.",
              "C (AKCの エンジニアです): Benar, sesuai perusahaan (AKC) dan profesi (エンジニア) yang disebutkan Suzuki.",
              "D (IMCの エンジニアです): Salah, IMC adalah kantor tempat resepsionis bekerja, bukan perusahaan Suzuki."
            ]
          },
          {
            id: "ch1_s2_2",
            mondaiType: "point",
            mondaiLabel: "Pemahaman Poin (ポイント理解)",
            situation: "Di ruang istirahat kantor, Kobayashi memperkenalkan dua rekan baru, Maria dan Gupta, beserta usia mereka.",
            audioLines: [
              {
                speaker: "小林[こばやし]",
                gender: "female",
                slot: 0,
                jp: "こちらは マリアさんです。ブラジル人[じん]です。24歳[さい]です。",
                id: "Ini Ibu Maria. Dia orang Brasil. Usianya 24 tahun."
              },
              {
                speaker: "マリア",
                gender: "female",
                slot: 1,
                jp: "はじめまして。パワー電気[でんき]の 社員[しゃいん]です。どうぞ よろしく お願[ねが]いします。",
                id: "Perkenalkan. Saya karyawan Power Denki. Senang berkenalan dengan Anda."
              },
              {
                speaker: "小林[こばやし]",
                gender: "female",
                slot: 0,
                jp: "あのかたは グプタさんです。インド人[じん]です。",
                id: "Orang yang di sebelah sana Bapak Gupta. Dia orang India."
              },
              {
                speaker: "グプタ",
                gender: "male",
                slot: 1,
                jp: "グプタです。わたしは 26歳[さい]です。AKCの 研究者[けんきゅうしゃ]です。",
                id: "Saya Gupta. Saya berusia 26 tahun. Saya peneliti di AKC."
              }
            ],
            prompt: "グプタさんは 何歳[なんさい]ですか。",
            promptId: "Berapakah usia Bapak Gupta?",
            options: [
              "26歳[さい]です。",
              "24歳[さい]です。",
              "25歳[さい]です。",
              "28歳[さい]です。"
            ],
            optionsId: [
              "26 tahun.",
              "24 tahun.",
              "25 tahun.",
              "28 tahun."
            ],
            answer: 0,
            quickAnswer: "26 tahun (26歳); 24 tahun adalah usia Maria.",
            explain: "Pada baris pertama disebutkan bahwa Maria berusia 24 tahun (「24歳です」), sedangkan pada baris terakhir Gupta sendiri menyebutkan usianya: 「わたしは 26歳です」.",
            optionExplains: [
              "A (26歳です): Benar, sesuai pernyataan langsung Gupta di akhir dialog.",
              "B (24歳です): Salah, 24 tahun adalah usia Maria.",
              "C (25歳です): Salah, angka 25 tidak disebutkan.",
              "D (28歳です): Salah, angka 28 tidak disebutkan."
            ]
          },
          {
            id: "ch1_s2_3",
            mondaiType: "quick_response",
            mondaiLabel: "Respons Cepat (即時応答)",
            situation: "Di acara pertukaran akademis, Takahashi bertanya apakah Schmidt juga dosen di Universitas Fuji.",
            audioLines: [
              {
                speaker: "高橋[たかはし]",
                gender: "male",
                slot: 0,
                jp: "シュミットさんも 富士大学[ふじだいがく]の 先生[せんせい]ですか。",
                id: "Apakah Bapak Schmidt juga dosen di Universitas Fuji?"
              }
            ],
            prompt: "シュミットさんの 返事[へんじ]は？",
            promptId: "Manakah respons yang tepat dari Schmidt?",
            options: [
              "はい、富士大学[ふじだいがく]の 先生[せんせい]じゃ ありません。",
              "いいえ、シュミットさんも 富士大学[ふじだいがく]です。",
              "はい、わたしは 研究者[けんきゅうしゃ]じゃ ありません。",
              "いいえ、わたしは 富士大学[ふじだいがく]の 研究者[けんきゅうしゃ]です。"
            ],
            optionsId: [
              "Ya, bukan dosen Universitas Fuji.",
              "Bukan, Bapak Schmidt juga Universitas Fuji.",
              "Ya, saya bukan peneliti.",
              "Bukan, saya peneliti di Universitas Fuji."
            ],
            answer: 3,
            quickAnswer: "Menjawab いいえ lalu menjelaskan posisi sebenarnya dengan pola N1 の N2 です.",
            explain: "Pertanyaan ya/tidak harus konsisten antara kata jawab (はい/いいえ) dan predikatnya. Pilihan D menyangkal dugaan dosen dengan 「いいえ」 lalu memberi keterangan profesi yang benar (「富士大学の 研究者です」).",
            optionExplains: [
              "A (はい、富士大学の 先生じゃ ありません): Salah, kata はい tidak cocok dipasangkan dengan kalimat negatif じゃ ありません.",
              "B (いいえ、シュミットさんも 富士大学です): Salah, pembicara menyebut dirinya sendiri dengan わたし, bukan menyebut namanya dengan も.",
              "C (はい、わたしは 研究者じゃ ありません): Salah, bertentangan antara はい dan negatif serta tidak menjawab tentang status dosen.",
              "D (いいえ、わたしは 富士大学の 研究者です): Benar, konsisten dan alami sebagai respons sopan."
            ]
          },
          {
            id: "ch1_s2_4",
            mondaiType: "nuance",
            mondaiLabel: "Nuansa & Konteks (概要・ニュアンス)",
            situation: "Di loket administrasi, petugas menanyakan usia dan status pekerjaan Anna.",
            audioLines: [
              {
                speaker: "職員[しょくいん]",
                gender: "male",
                slot: 0,
                jp: "アンナさんは おいくつですか。",
                id: "Ibu Anna usianya berapa?"
              },
              {
                speaker: "アンナ",
                gender: "female",
                slot: 1,
                jp: "22歳[さい]です。",
                id: "Saya 22 tahun."
              },
              {
                speaker: "職員[しょくいん]",
                gender: "male",
                slot: 0,
                jp: "学生[がくせい]ですか。",
                id: "Apakah Anda mahasiswi?"
              },
              {
                speaker: "アンナ",
                gender: "female",
                slot: 1,
                jp: "いいえ、学生[がくせい]じゃ ありません。銀行員[ぎんこういん]です。",
                id: "Bukan, saya bukan mahasiswi. Saya pegawai bank."
              }
            ],
            prompt: "アンナさんは だれですか。",
            promptId: "Siapakah Ibu Anna?",
            options: [
              "22歳[さい]の 学生[がくせい]です。",
              "22歳[さい]の 銀行員[ぎんこういん]です。",
              "23歳[さい]の 銀行員[ぎんこういん]です。",
              "22歳[さい]の 会社員[かいしゃいん]です。"
            ],
            optionsId: [
              "Mahasiswi berusia 22 tahun.",
              "Pegawai bank berusia 22 tahun.",
              "Pegawai bank berusia 23 tahun.",
              "Karyawan perusahaan berusia 22 tahun."
            ],
            answer: 1,
            quickAnswer: "Pegawai bank berusia 22 tahun (22歳の 銀行員です).",
            explain: "Anna menjawab usianya 「22歳です」 dan menyangkal status mahasiswi (「学生じゃ ありません」) dengan menyebut profesinya sebagai pegawai bank (「銀行員です」).",
            optionExplains: [
              "A (22歳の 学生です): Salah, Anna menyangkal bahwa ia mahasiswi.",
              "B (22歳の 銀行員です): Benar, usia dan profesinya sesuai dengan percakapan.",
              "C (23歳の 銀行員です): Salah, usianya 22 tahun, bukan 23 tahun.",
              "D (22歳の 会社員です): Salah, Anna menyebut dirinya 銀行員 (pegawai bank), bukan 会社員."
            ]
          }
        ]
      },
      {
        session: 3,
        label: "Tantangan Gaya Ujian",
        title: "Bab 1 (Sesi 3): Tantangan Perkenalan & Koreksi Data",
        grammarFocus: "N1 は N2 です / じゃ ありません, ～も, ～の, どなた, おいくつ",
        questions: [
          {
            id: "ch1_s3_1",
            mondaiType: "point",
            mondaiLabel: "Pemahaman Poin (ポイント理解)",
            situation: "Petugas registrasi memeriksa kartu nama Yamada dan Sato, lalu Yamada mengoreksi afiliasi perusahaan mereka.",
            audioLines: [
              {
                speaker: "受付[うけつけ]",
                gender: "female",
                slot: 0,
                jp: "山田[やまだ]さんは パワー電気[でんき]の 社員[しゃいん]ですか。",
                id: "Apakah Bapak Yamada karyawan Power Denki?"
              },
              {
                speaker: "山田[やまだ]",
                gender: "male",
                slot: 1,
                jp: "いいえ、ちがいます。わたしは IMCの 社員[しゃいん]です。",
                id: "Bukan, salah. Saya karyawan IMC."
              },
              {
                speaker: "受付[うけつけ]",
                gender: "female",
                slot: 0,
                jp: "すみません。佐藤[さとう]さんは 富士大学[ふじだいがく]の 先生[せんせい]ですね。",
                id: "Maaf. Ibu Sato dosen Universitas Fuji, ya."
              },
              {
                speaker: "山田[やまだ]",
                gender: "male",
                slot: 1,
                jp: "いいえ、佐藤[さとう]さんも IMCの 社員[しゃいん]です。",
                id: "Bukan, Ibu Sato juga karyawan IMC."
              }
            ],
            prompt: "佐藤[さとう]さんは どこの だれですか。",
            promptId: "Siapakah Ibu Sato dan di mana ia bekerja?",
            options: [
              "パワー電気[でんき]の 社員[しゃいん]です。",
              "IMCの 社員[しゃいん]です。",
              "富士大学[ふじだいがく]の 先生[せんせい]です。",
              "富士大学[ふじだいがく]の 学生[がくせい]です。"
            ],
            optionsId: [
              "Karyawan Power Denki.",
              "Karyawan IMC.",
              "Dosen Universitas Fuji.",
              "Mahasiswi Universitas Fuji."
            ],
            answer: 1,
            quickAnswer: "Karyawan IMC (IMCの 社員です); dua dugaan petugas dibantah Yamada.",
            explain: "Petugas dua kali salah menebak: mengira Yamada di Power Denki dan mengira Sato dosen Universitas Fuji. Yamada meluruskan keduanya dan menegaskan dengan partikel も bahwa Sato juga karyawan IMC.",
            optionExplains: [
              "A (パワー電気の 社員です): Salah, Power Denki adalah tebakan keliru untuk Yamada.",
              "B (IMCの 社員です): Benar, sesuai koreksi Yamada di baris terakhir.",
              "C (富士大学の 先生です): Salah, tebakan petugas ini langsung dibantah Yamada.",
              "D (富士大学の 学生です): Salah, status mahasiswa tidak disebutkan."
            ]
          },
          {
            id: "ch1_s3_2",
            mondaiType: "task",
            mondaiLabel: "Pemahaman Tugas (課題理解)",
            situation: "Saat pendataan peserta seminar, panitia mengonfirmasi usia Tanaka yang tertulis keliru di daftar.",
            audioLines: [
              {
                speaker: "係[かかり]",
                gender: "female",
                slot: 0,
                jp: "田中[たなか]さんは 32歳[さい]ですね。",
                id: "Bapak Tanaka berusia 32 tahun, ya."
              },
              {
                speaker: "田中[たなか]",
                gender: "male",
                slot: 1,
                jp: "いいえ、32歳[さい]じゃ ありません。31歳[さい]です。",
                id: "Bukan, bukan 32 tahun. Saya 31 tahun."
              },
              {
                speaker: "係[かかり]",
                gender: "female",
                slot: 0,
                jp: "あ、すみません。31歳[さい]ですね。山田[やまだ]さんも 31歳[さい]ですか。",
                id: "Oh, maaf. 31 tahun, ya. Apakah Bapak Yamada juga 31 tahun?"
              },
              {
                speaker: "田中[たなか]",
                gender: "male",
                slot: 1,
                jp: "いいえ、山田[やまだ]さんは 33歳[さい]です。",
                id: "Bukan, Bapak Yamada 33 tahun."
              }
            ],
            prompt: "田中[たなか]さんは 何歳[なんさい]ですか。",
            promptId: "Berapakah usia Bapak Tanaka?",
            options: [
              "32歳[さい]です。",
              "33歳[さい]です。",
              "30歳[さい]です。",
              "31歳[さい]です。"
            ],
            optionsId: [
              "32 tahun.",
              "33 tahun.",
              "30 tahun.",
              "31 tahun."
            ],
            answer: 3,
            quickAnswer: "31 tahun (31歳); 32 tahun adalah data keliru dan 33 tahun adalah usia Yamada.",
            explain: "Soal ini memuat tiga angka berdekatan (32, 31, 33). Dengarkan dengan teliti siapa pemilik masing-masing angka: Tanaka mengoreksi 32 menjadi 31 tahun, sementara 33 tahun adalah usia Yamada.",
            optionExplains: [
              "A (32歳です): Salah, angka 32 adalah catatan keliru yang dibantah Tanaka.",
              "B (33歳です): Salah, 33 tahun adalah usia Yamada.",
              "C (30歳です): Salah, angka 30 tidak disebutkan.",
              "D (31歳です): Benar, Tanaka menegaskan usianya 31 tahun."
            ]
          },
          {
            id: "ch1_s3_3",
            mondaiType: "quick_response",
            mondaiLabel: "Respons Cepat (即時応答)",
            situation: "Di koridor kampus, Karina menunjuk seorang tamu dan bertanya dengan bentuk sopan どなた.",
            audioLines: [
              {
                speaker: "カリナ",
                gender: "female",
                slot: 0,
                jp: "すみません。あのかたは どなたですか。",
                id: "Permisi. Siapakah orang (beliau) yang di sebelah sana?"
              }
            ],
            prompt: "男[おとこ]の 人[ひと]の 返事[へんじ]は？",
            promptId: "Manakah respons yang tepat dari pria tersebut?",
            options: [
              "さくら大学[だいがく]の ワット先生[せんせい]です。",
              "はい、あのかたは ワット先生[せんせい]です。",
              "いいえ、わたしは ワット先生[せんせい]じゃ ありません。",
              "ワット先生[せんせい]も 45歳[さい]じゃ ありません。"
            ],
            optionsId: [
              "Beliau Pak Watt, dosen Universitas Sakura.",
              "Ya, beliau Pak Watt.",
              "Bukan, saya bukan Pak Watt.",
              "Pak Watt juga bukan 45 tahun."
            ],
            answer: 0,
            quickAnswer: "どなたですか adalah kata tanya sopan ('siapa'), sehingga langsung dijawab menyebut nama/identitas tanpa はい/いいえ.",
            explain: "「あのかたは どなたですか」 merupakan bentuk sopan dari 「あの人は だれですか」. Karena memakai kata tanya 「どなた」, respons tidak boleh diawali 「はい」 atau 「いいえ」.",
            optionExplains: [
              "A (さくら大学の ワット先生です): Benar, langsung menyebutkan nama dan afiliasi beliau dengan sopan.",
              "B (はい、あのかたは ワット先生です): Salah, pertanyaan kata tanya どなた tidak dijawab dengan はい.",
              "C (いいえ、わたしは ワット先生じゃ ありません): Salah, tidak menggunakan いいえ dan pertanyaannya menanyakan orang lain (あのかた), bukan lawan bicara.",
              "D (ワット先生も 45歳じゃ ありません): Salah, tidak menjawab pertanyaan tentang siapa orang tersebut."
            ]
          },
          {
            id: "ch1_s3_4",
            mondaiType: "nuance",
            mondaiLabel: "Nuansa & Konteks (概要・ニュアンス)",
            situation: "Kimura dan Watanabe membahas kewarganegaraan dan profesi dua peserta baru, Lee dan Wang.",
            audioLines: [
              {
                speaker: "木村[きむら]",
                gender: "female",
                slot: 0,
                jp: "ワンさんも 韓国人[かんこくじん]ですか。",
                id: "Apakah Bapak Wang juga orang Korea?"
              },
              {
                speaker: "渡辺[わたなべ]",
                gender: "male",
                slot: 1,
                jp: "いいえ、イーさんは 韓国人[かんこくじん]です。ワンさんは 中国人[ちゅうごくじん]です。",
                id: "Bukan, Ibu Lee orang Korea. Bapak Wang orang Tiongkok."
              },
              {
                speaker: "木村[きむら]",
                gender: "female",
                slot: 0,
                jp: "そうですか。ワンさんは 大学[だいがく]の 学生[がくせい]ですか。",
                id: "Begitu ya. Apakah Bapak Wang mahasiswa universitas?"
              },
              {
                speaker: "渡辺[わたなべ]",
                gender: "male",
                slot: 1,
                jp: "いいえ、学生[がくせい]じゃ ありません。神戸病院[こうべびょういん]の 医者[いしゃ]です。イーさんは 研究者[けんきゅうしゃ]です。",
                id: "Bukan, dia bukan mahasiswa. Dia dokter di Rumah Sakit Kobe. Ibu Lee adalah peneliti."
              }
            ],
            prompt: "ワンさんは だれですか。",
            promptId: "Siapakah Bapak Wang?",
            options: [
              "韓国人[かんこくじん]の 研究者[けんきゅうしゃ]です。",
              "中国人[ちゅうごくじん]の 学生[がくせい]です。",
              "中国人[ちゅうごくじん]の 医者[いしゃ]です。",
              "韓国人[かんこくじん]の 医者[いしゃ]です。"
            ],
            optionsId: [
              "Peneliti orang Korea.",
              "Mahasiswa orang Tiongkok.",
              "Dokter orang Tiongkok.",
              "Dokter orang Korea."
            ],
            answer: 2,
            quickAnswer: "Dokter orang Tiongkok (中国人の 医者です); peneliti orang Korea adalah Ibu Lee.",
            explain: "Dialog ini membandingkan dua orang sekaligus (Lee dan Wang). Lee = orang Korea + peneliti, sedangkan Wang = orang Tiongkok + dokter di Rumah Sakit Kobe.",
            optionExplains: [
              "A (韓国人の 研究者です): Salah, itu adalah identitas Ibu Lee, bukan Bapak Wang.",
              "B (中国人の 学生です): Salah, Watanabe menyangkal bahwa Wang mahasiswa.",
              "C (中国人の 医者です): Benar, sesuai kewarganegaraan (中国人) dan profesi (医者) Bapak Wang.",
              "D (韓国人の 医者です): Salah, kewarganegaraan Wang adalah Tiongkok, bukan Korea."
            ]
          }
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
    ],
    extraSessions: [
      {
        session: 2,
        label: "Situasi Sehari-hari / Kerja",
        title: "Bab 2 (Sesi 2): Perlengkapan Kantor & Meja Kerja",
        grammarFocus: "これ・それ・あれ, この・その・あの, そうです・ちがいます, ～の N, ～か・～か",
        questions: [
          {
            id: "ch2_s2_1",
            mondaiType: "task",
            mondaiLabel: "Pemahaman Tugas (課題理解)",
            situation: "Di meja kerja kantor, Sato menanyakan pemilik kunci dan kartu yang tertinggal kepada Miller.",
            audioLines: [
              {
                speaker: "佐藤[さとう]",
                gender: "female",
                slot: 0,
                jp: "ミラーさん、この 鍵[かぎ]は ミラーさんのですか。",
                id: "Pak Miller, apakah kunci ini milik Pak Miller?"
              },
              {
                speaker: "ミラー",
                gender: "male",
                slot: 1,
                jp: "いいえ、ちがいます。その 鍵[かぎ]は 田中[たなか]さんのです。",
                id: "Bukan, salah. Kunci itu milik Pak Tanaka."
              },
              {
                speaker: "佐藤[さとう]",
                gender: "female",
                slot: 0,
                jp: "そうですか。じゃあ、その カードも 田中[たなか]さんのですか。",
                id: "Begitu ya. Kalau begitu, apakah kartu itu juga milik Pak Tanaka?"
              },
              {
                speaker: "ミラー",
                gender: "male",
                slot: 1,
                jp: "いいえ、これは わたしのです。",
                id: "Bukan, ini milik saya."
              }
            ],
            prompt: "この 鍵[かぎ]は だれのですか。",
            promptId: "Milik siapakah kunci ini?",
            options: [
              "ミラーさんのです。",
              "佐藤[さとう]さんのです。",
              "山田[やまだ]さんのです。",
              "田中[たなか]さんのです。"
            ],
            optionsId: [
              "Milik Pak Miller.",
              "Milik Ibu Sato.",
              "Milik Pak Yamada.",
              "Milik Pak Tanaka."
            ],
            answer: 3,
            quickAnswer: "Milik Pak Tanaka (田中さんのです); milik Miller adalah kartu (カード).",
            explain: "Miller menyangkal kepemilikan kunci dengan 「ちがいます。その 鍵は 田中さんのです」 dan menjelaskan bahwa benda miliknya adalah kartu (「これは わたしのです」).",
            optionExplains: [
              "A (ミラーさんのです): Salah, milik Miller adalah kartu, bukan kunci.",
              "B (佐藤さんのです): Salah, Sato hanya menanyakan pemilik barang-barang tersebut.",
              "C (山田さんのです): Salah, Yamada tidak disebutkan dalam dialog.",
              "D (田中さんのです): Benar, sesuai jawaban Miller 「その 鍵は 田中さんのです」."
            ]
          },
          {
            id: "ch2_s2_2",
            mondaiType: "point",
            mondaiLabel: "Pemahaman Poin (ポイント理解)",
            situation: "Di ruang rapat, Kimura menanyakan alat tulis dan buku yang ada di meja kepada Yamada.",
            audioLines: [
              {
                speaker: "木村[きむら]",
                gender: "female",
                slot: 0,
                jp: "山田[やまだ]さん、それは ボールペンですか、シャープペンシルですか。",
                id: "Pak Yamada, apakah itu pulpen atau pensil mekanik?"
              },
              {
                speaker: "山田[やまだ]",
                gender: "male",
                slot: 1,
                jp: "シャープペンシルです。",
                id: "Ini pensil mekanik."
              },
              {
                speaker: "木村[きむら]",
                gender: "female",
                slot: 0,
                jp: "そうですか。あの 本[ほん]は 何[なん]の 本[ほん]ですか。",
                id: "Begitu ya. Buku yang di sana itu buku tentang apa?"
              },
              {
                speaker: "山田[やまだ]",
                gender: "male",
                slot: 1,
                jp: "あれは コンピューターの 本[ほん]です。",
                id: "Itu buku tentang komputer."
              }
            ],
            prompt: "「あの 本[ほん]」は 何[なん]の 本[ほん]ですか。",
            promptId: "Buku tentang apakah 'ano hon'?",
            options: [
              "コンピューターの 本[ほん]です。",
              "英語[えいご]の 本[ほん]です。",
              "日本語[にほんご]の 本[ほん]です。",
              "カメラの 本[ほん]です。"
            ],
            optionsId: [
              "Buku komputer.",
              "Buku bahasa Inggris.",
              "Buku bahasa Jepang.",
              "Buku kamera."
            ],
            answer: 0,
            quickAnswer: "Buku komputer (コンピューターの 本です).",
            explain: "Saat Kimura menunjuk buku yang jauh dengan 「あの 本は 何の 本ですか」, Yamada menjawab langsung dengan pola 「N1 の N2 です」: 「あれは コンピューターの 本です」.",
            optionExplains: [
              "A (コンピューターの 本です): Benar, sesuai jawaban Yamada pada baris terakhir.",
              "B (英語の 本です): Salah, bahasa Inggris tidak disebutkan.",
              "C (日本語の 本です): Salah, bahasa Jepang tidak disebutkan.",
              "D (カメラの 本です): Salah, kamera tidak disebutkan."
            ]
          },
          {
            id: "ch2_s2_3",
            mondaiType: "quick_response",
            mondaiLabel: "Respons Cepat (即時応答)",
            situation: "Di meja resepsionis, petugas menyerahkan sebuah kartu nama kepada Yamada dan menanyakan kepemilikannya.",
            audioLines: [
              {
                speaker: "受付[うけつけ]",
                gender: "female",
                slot: 0,
                jp: "山田[やまだ]さん、これは 山田[やまだ]さんの 名刺[めいし]ですか。",
                id: "Pak Yamada, apakah ini kartu nama Pak Yamada?"
              }
            ],
            prompt: "山田[やまだ]さんの 返事[へんじ]は？",
            promptId: "Manakah respons yang tepat dari Yamada?",
            options: [
              "はい、これは 名刺[めいし]じゃ ありません。",
              "いいえ、わたしの 名刺[めいし]です。",
              "はい、そうです。わたしの 名刺[めいし]です。",
              "いいえ、日本語[にほんご]の 雑誌[ざっし]です。"
            ],
            optionsId: [
              "Ya, ini bukan kartu nama.",
              "Bukan, ini kartu nama saya.",
              "Ya, betul. Ini kartu nama saya.",
              "Bukan, ini majalah bahasa Jepang."
            ],
            answer: 2,
            quickAnswer: "はい、そうです。わたしの 名刺です adalah jawaban konfirmasi yang tepat dan konsisten.",
            explain: "Pertanyaan ya/tidak 「～は ～ですか」 dijawab dengan 「はい、そうです」 jika benar. Pilihan lain kontradiktif antara はい/いいえ dan isi kalimatnya.",
            optionExplains: [
              "A (はい、これは 名刺じゃ ありません): Salah, bertentangan antara はい dan じゃ ありません.",
              "B (いいえ、わたしの 名刺です): Salah, menyangkal dengan いいえ tetapi isinya membenarkan milik sendiri.",
              "C (はい、そうです。わたしの 名刺です): Benar, mengonfirmasi secara tepat dan sopan.",
              "D (いいえ、日本語の 雑誌です): Salah, kartu nama jelas bukan majalah."
            ]
          },
          {
            id: "ch2_s2_4",
            mondaiType: "nuance",
            mondaiLabel: "Nuansa & Konteks (概要・ニュアンス)",
            situation: "Saat berkunjung ke rumah rekan kerja, Santos menyerahkan oleh-oleh kecil kepada Takahashi.",
            audioLines: [
              {
                speaker: "サントス",
                gender: "male",
                slot: 0,
                jp: "高橋[たかはし]さん、これ、ほんの 気持[きも]ちです。どうぞ。",
                id: "Pak Takahashi, ini sekadar tanda hati. Silakan."
              },
              {
                speaker: "高橋[たかはし]",
                gender: "male",
                slot: 1,
                jp: "どうも ありがとう ございます。何[なん]ですか。",
                id: "Terima kasih banyak. Apa ini?"
              },
              {
                speaker: "サントス",
                gender: "male",
                slot: 0,
                jp: "ブラジルの コーヒーです。",
                id: "Ini kopi dari Brasil."
              },
              {
                speaker: "高橋[たかはし]",
                gender: "male",
                slot: 1,
                jp: "そうですか。どうも。",
                id: "Begitu ya. Terima kasih."
              }
            ],
            prompt: "「これ、ほんの 気持[きも]ちです」は 何[なん]ですか。",
            promptId: "Apakah isi bingkisan yang diberikan Santos kepada Takahashi?",
            options: [
              "アメリカの チョコレートです。",
              "ブラジルの コーヒーです。",
              "ブラジルの チョコレートです。",
              "日本[にほん]の コーヒーです。"
            ],
            optionsId: [
              "Cokelat Amerika.",
              "Kopi Brasil.",
              "Cokelat Brasil.",
              "Kopi Jepang."
            ],
            answer: 1,
            quickAnswer: "Kopi Brasil (ブラジルの コーヒーです).",
            explain: "Ketika Takahashi bertanya 「何ですか」, Santos menjelaskan isi bingkisannya secara langsung: 「ブラジルの コーヒーです」.",
            optionExplains: [
              "A (アメリカの チョコレートです): Salah, tidak disebutkan dalam percakapan ini.",
              "B (ブラジルの コーヒーです): Benar, sesuai jawaban Santos.",
              "C (ブラジルの チョコレートです): Salah, bukan cokelat melainkan kopi.",
              "D (日本の コーヒーです): Salah, asal kopinya adalah Brasil, bukan Jepang."
            ]
          }
        ]
      },
      {
        session: 3,
        label: "Tantangan Gaya Ujian",
        title: "Bab 2 (Sesi 3): Tantangan Kata Tunjuk & Kepemilikan",
        grammarFocus: "これ・それ・あれ, この・その・あの, 何[なん]の N, ちがいます",
        questions: [
          {
            id: "ch2_s3_1",
            mondaiType: "point",
            mondaiLabel: "Pemahaman Poin (ポイント理解)",
            situation: "Di meja perpustakaan, Watanabe menebak jenis buku di dekat Kimura, lalu Kimura meluruskan perbedaan dua benda tersebut.",
            audioLines: [
              {
                speaker: "渡辺[わたなべ]",
                gender: "male",
                slot: 0,
                jp: "木村[きむら]さん、それは 英語[えいご]の 辞書[じしょ]ですか。",
                id: "Ibu Kimura, apakah itu kamus bahasa Inggris?"
              },
              {
                speaker: "木村[きむら]",
                gender: "female",
                slot: 1,
                jp: "いいえ、ちがいます。これは 日本語[にほんご]の 雑誌[ざっし]です。",
                id: "Bukan, salah. Ini majalah bahasa Jepang."
              },
              {
                speaker: "渡辺[わたなべ]",
                gender: "male",
                slot: 0,
                jp: "そうですか。じゃあ、これは？",
                id: "Begitu ya. Kalau begitu, ini (yang di tangan saya)?"
              },
              {
                speaker: "木村[きむら]",
                gender: "female",
                slot: 1,
                jp: "ああ、それは 英語[えいご]の 辞書[じしょ]です。",
                id: "Oh, itulah kamus bahasa Inggris."
              }
            ],
            prompt: "木村[きむら]さんの 手[て]の 「これ」は 何[なん]ですか。",
            promptId: "Benda apakah yang dipegang Kimura ('kore')?",
            options: [
              "英語[えいご]の 辞書[じしょ]です。",
              "日本語[にほんご]の 雑誌[ざっし]です。",
              "日本語[にほんご]の 辞書[じしょ]です。",
              "英語[えいご]の 新聞[しんぶん]です。"
            ],
            optionsId: [
              "Kamus bahasa Inggris.",
              "Majalah bahasa Jepang.",
              "Kamus bahasa Jepang.",
              "Koran bahasa Inggris."
            ],
            answer: 1,
            quickAnswer: "Majalah bahasa Jepang (日本語の 雑誌です); kamus bahasa Inggris adalah benda di tangan Watanabe.",
            explain: "Perhatikan sudut pandang こ/そ: Watanabe menunjuk benda di dekat Kimura dengan 「それ」 dan mengiranya kamus Inggris. Kimura membantah bahwa benda di dekatnya (「これ」) adalah majalah bahasa Jepang (「日本語の 雑誌です」).",
            optionExplains: [
              "A (英語の 辞書です): Salah, kamus bahasa Inggris adalah benda di tangan Watanabe.",
              "B (日本語の 雑誌です): Benar, sesuai penjelasan Kimura pada baris ke-2.",
              "C (日本語の 辞書です): Salah, jenis bendanya majalah (雑誌), bukan kamus (辞書).",
              "D (英語の 新聞です): Salah, koran tidak disebutkan."
            ]
          },
          {
            id: "ch2_s3_2",
            mondaiType: "task",
            mondaiLabel: "Pemahaman Tugas (課題理解)",
            situation: "Di loker kantor, petugas menanyakan pemilik beberapa tas dan buku agenda kepada Kobayashi.",
            audioLines: [
              {
                speaker: "係[かかり]",
                gender: "female",
                slot: 0,
                jp: "小林[こばやし]さん、その かばんは 小林[こばやし]さんのですか。",
                id: "Pak Kobayashi, apakah tas itu milik Pak Kobayashi?"
              },
              {
                speaker: "小林[こばやし]",
                gender: "male",
                slot: 1,
                jp: "いいえ、ちがいます。この かばんは 鈴木[すずき]さんのです。あの かばんは わたしのです。",
                id: "Bukan, salah. Tas ini milik Pak Suzuki. Tas yang di sana itu milik saya."
              },
              {
                speaker: "係[かかり]",
                gender: "female",
                slot: 0,
                jp: "そうですか。あの 傘[かさ]も 小林[こばやし]さんのですか。",
                id: "Begitu ya. Apakah payung yang di sana juga milik Pak Kobayashi?"
              },
              {
                speaker: "小林[こばやし]",
                gender: "male",
                slot: 1,
                jp: "いいえ、あれは 田中[たなか]さんのです。",
                id: "Bukan, itu milik Pak Tanaka."
              }
            ],
            prompt: "「この かばん」は だれのですか。",
            promptId: "Milik siapakah tas yang di dekat Kobayashi ('kono kaban')?",
            options: [
              "小林[こばやし]さんのです。",
              "田中[たなか]さんのです。",
              "鈴木[すずき]さんのです。",
              "係[かかり]の 人[ひと]のです。"
            ],
            optionsId: [
              "Milik Pak Kobayashi.",
              "Milik Pak Tanaka.",
              "Milik Pak Suzuki.",
              "Milik petugas."
            ],
            answer: 2,
            quickAnswer: "Milik Pak Suzuki (鈴木さんのです); milik Kobayashi adalah 'ano kaban'.",
            explain: "Kobayashi membedakan dua tas: tas di dekatnya (「この かばん」) adalah milik Suzuki, sedangkan tas miliknya sendiri berada di tempat jauh (「あの かばん」). Payung di sana milik Tanaka.",
            optionExplains: [
              "A (小林さんのです): Salah, milik Kobayashi adalah tas yang jauh (あの かばん).",
              "B (田中さんのです): Salah, milik Tanaka adalah payung (あの 傘).",
              "C (鈴木さんのです): Benar, Kobayashi menyebut langsung 「この かばんは 鈴木さんのです」.",
              "D (係の 人のです): Salah, petugas tidak memiliki tas tersebut."
            ]
          },
          {
            id: "ch2_s3_3",
            mondaiType: "quick_response",
            mondaiLabel: "Respons Cepat (即時応答)",
            situation: "Sato menunjuk kartu di atas meja dan menanyakan apakah kartu itu kartu telepon atau kartu bank.",
            audioLines: [
              {
                speaker: "佐藤[さとう]",
                gender: "female",
                slot: 0,
                jp: "ミラーさん、この カードは テレホンカードですか、銀行[ぎんこう]の カードですか。",
                id: "Pak Miller, apakah kartu ini kartu telepon atau kartu bank?"
              }
            ],
            prompt: "ミラーさんの 返事[へんじ]は？",
            promptId: "Manakah respons yang tepat dari Miller?",
            options: [
              "銀行[ぎんこう]の カードです。",
              "はい、テレホンカードです。",
              "いいえ、そうです。",
              "はい、銀行[ぎんこう]の カードじゃ ありません。"
            ],
            optionsId: [
              "Kartu bank.",
              "Ya, kartu telepon.",
              "Bukan, betul.",
              "Ya, bukan kartu bank."
            ],
            answer: 0,
            quickAnswer: "Pertanyaan pilihan (～ですか、～ですか) dijawab langsung dengan memilih salah satu tanpa はい atau いいえ.",
            explain: "Dalam bahasa Jepang, kalimat tanya alternatif 「A ですか、B ですか」 tidak boleh dijawab dengan 「はい」 maupun 「いいえ」, melainkan langsung menyebut pilihannya (「銀行の カードです」).",
            optionExplains: [
              "A (銀行の カードです): Benar, langsung menyebutkan salah satu pilihan dengan tepat.",
              "B (はい、テレホンカードです): Salah, pertanyaan pilihan tidak menggunakan はい.",
              "C (いいえ、そうです): Salah, kontradiksi antara いいえ dan そうです, serta bukan jawaban pertanyaan pilihan.",
              "D (はい、銀行の カードじゃ ありません): Salah, menggunakan はい pada kalimat negatif dan tidak menjawab pertanyaan pilihan."
            ]
          },
          {
            id: "ch2_s3_4",
            mondaiType: "nuance",
            mondaiLabel: "Nuansa & Konteks (概要・ニュアンス)",
            situation: "Yamada menanyakan beberapa benda di meja Miller: buku catatan, koran, dan kamera.",
            audioLines: [
              {
                speaker: "山田[やまだ]",
                gender: "male",
                slot: 0,
                jp: "ミラーさん、その ノートと 新聞[しんぶん]は ミラーさんのですか。",
                id: "Pak Miller, apakah buku catatan dan koran itu milik Pak Miller?"
              },
              {
                speaker: "ミラー",
                gender: "male",
                slot: 1,
                jp: "はい、わたしのです。",
                id: "Ya, milik saya."
              },
              {
                speaker: "山田[やまだ]",
                gender: "male",
                slot: 0,
                jp: "あの カメラも ミラーさんのですか。",
                id: "Apakah kamera yang di sana itu juga milik Pak Miller?"
              },
              {
                speaker: "ミラー",
                gender: "male",
                slot: 1,
                jp: "いいえ、ちがいます。あれは カリナさんの カメラです。",
                id: "Bukan, salah. Itu kamera milik Karina."
              }
            ],
            prompt: "カリナさんのものは 何[なん]ですか。",
            promptId: "Benda apakah yang merupakan milik Karina?",
            options: [
              "ノートです。",
              "新聞[しんぶん]です。",
              "ノートと 新聞[しんぶん]です。",
              "カメラです。"
            ],
            optionsId: [
              "Buku catatan.",
              "Koran.",
              "Buku catatan dan koran.",
              "Kamera."
            ],
            answer: 3,
            quickAnswer: "Kamera (カメラです); buku catatan dan koran milik Miller.",
            explain: "Miller membenarkan bahwa buku catatan dan koran adalah miliknya (「はい、わたしのです」), tetapi membantah kamera tersebut dan menyebutnya milik Karina (「あれは カリナさんの カメラです」).",
            optionExplains: [
              "A (ノートです): Salah, buku catatan milik Miller.",
              "B (新聞です): Salah, koran milik Miller.",
              "C (ノートと 新聞です): Salah, keduanya milik Miller.",
              "D (カメラです): Benar, sesuai kalimat terakhir Miller."
            ]
          }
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
    ],
    extraSessions: [
      {
        session: 2,
        label: "Situasi Sehari-hari / Kerja",
        title: "Bab 3 (Sesi 2): Lantai Toko, Arah Sopan & Harga Barang",
        grammarFocus: "ここ・そこ・あそこ, こちら・そちら・あちら, 何階[なんがい], いくら, どこの N",
        questions: [
          {
            id: "ch3_s2_1",
            mondaiType: "task",
            mondaiLabel: "Pemahaman Tugas (課題理解)",
            situation: "Di pusat perbelanjaan, seorang pengunjung menanyakan letak elevator, bagian dasi, dan bagian anggur.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "すみません。ネクタイ売[う]り場[ば]は 何階[なんがい]ですか。",
                id: "Permisi. Bagian penjualan dasi di lantai berapa?"
              },
              {
                speaker: "店員[てんいん]",
                gender: "male",
                slot: 1,
                jp: "4階[かい]です。エレベーターは あちらです。",
                id: "Di lantai 4. Elevator ada di sebelah sana."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "ワイン売[う]り場[ば]も 4階[かい]ですか。",
                id: "Apakah bagian penjualan anggur juga di lantai 4?"
              },
              {
                speaker: "店員[てんいん]",
                gender: "male",
                slot: 1,
                jp: "いいえ、ワイン売[う]り場[ば]は 地下[ちか] 1階[かい]です。",
                id: "Bukan, bagian penjualan anggur ada di lantai basement 1."
              }
            ],
            prompt: "ワイン売[う]り場[ば]は 何階[なんがい]ですか。",
            promptId: "Di lantai berapakah bagian penjualan anggur?",
            options: [
              "地下[ちか] 1階[かい]です。",
              "4階[かい]です。",
              "1階[かい]です。",
              "3階[がい]です。"
            ],
            optionsId: [
              "Lantai B1 (basement 1).",
              "Lantai 4.",
              "Lantai 1.",
              "Lantai 3."
            ],
            answer: 0,
            quickAnswer: "Lantai B1 (地下 1階); lantai 4 adalah bagian penjualan dasi.",
            explain: "Lantai 4 adalah lokasi bagian dasi (ネクタイ売り場). Untuk bagian anggur (ワイン売り場), pramuniaga menyangkal lantai 4 dan menyebut 「地下 1階です」.",
            optionExplains: [
              "A (地下 1階です): Benar, sesuai jawaban pramuniaga di baris terakhir.",
              "B (4階です): Salah, lantai 4 adalah bagian dasi, bukan anggur.",
              "C (1階です): Salah, bukan lantai 1 biasa melainkan basement 1 (地下 1階).",
              "D (3階です): Salah, lantai 3 tidak disebutkan."
            ]
          },
          {
            id: "ch3_s2_2",
            mondaiType: "point",
            mondaiLabel: "Pemahaman Poin (ポイント理解)",
            situation: "Di toko barang impor, seorang pembeli menanyakan negara asal dan harga sebuah dasi dan sebuah tas.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "すみません。この ネクタイは どこのですか。",
                id: "Permisi. Dasi ini buatan mana?"
              },
              {
                speaker: "店員[てんいん]",
                gender: "female",
                slot: 1,
                jp: "それは イタリアの ネクタイです。4,800円[えん]です。",
                id: "Itu dasi buatan Italia. Harganya 4.800 yen."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "あの かばんは いくらですか。",
                id: "Tas yang di sana itu berapa harganya?"
              },
              {
                speaker: "店員[てんいん]",
                gender: "female",
                slot: 1,
                jp: "あちらは フランスの かばんです。12,000円[えん]です。",
                id: "Yang di sana itu tas buatan Prancis. Harganya 12.000 yen."
              }
            ],
            prompt: "イタリアの ネクタイは いくらですか。",
            promptId: "Berapakah harga dasi buatan Italia?",
            options: [
              "12,000円[えん]です。",
              "4,500円[えん]です。",
              "4,800円[えん]です。",
              "8,400円[えん]です。"
            ],
            optionsId: [
              "12.000 yen.",
              "4.500 yen.",
              "4.800 yen.",
              "8.400 yen."
            ],
            answer: 2,
            quickAnswer: "4.800 yen (4,800円); 12.000 yen adalah harga tas buatan Prancis.",
            explain: "Pramuniaga menyebut langsung bahwa dasi Italia berharga 「4,800円です」 (よんせんはっぴゃくえん). Angka 12.000 yen merujuk pada tas Prancis di kalimat terakhir.",
            optionExplains: [
              "A (12,000円です): Salah, 12.000 yen adalah harga tas Prancis.",
              "B (4,500円です): Salah, angka 4.500 tidak disebutkan.",
              "C (4,800円です): Benar, sesuai informasi harga dasi Italia.",
              "D (8,400円です): Salah, urutan angkanya terbalik."
            ]
          },
          {
            id: "ch3_s2_3",
            mondaiType: "quick_response",
            mondaiLabel: "Respons Cepat (即時応答)",
            situation: "Di meja resepsionis acara bisnis, petugas menanyakan nama perusahaan tamu secara sopan.",
            audioLines: [
              {
                speaker: "受付[うけつけ]",
                gender: "female",
                slot: 0,
                jp: "失礼[しつれい]ですが、会社[かいしゃ]は どちらですか。",
                id: "Maaf mengganggu, dari perusahaan manakah Anda?"
              }
            ],
            prompt: "男[おとこ]の 人[ひと]の 返事[へんじ]は？",
            promptId: "Manakah respons yang tepat dari pria tersebut?",
            options: [
              "インドネシアです。",
              "パワー電気[でんき]です。",
              "2階[かい]です。",
              "15,000円[えん]です。"
            ],
            optionsId: [
              "Indonesia.",
              "Power Denki.",
              "Lantai 2.",
              "15.000 yen."
            ],
            answer: 1,
            quickAnswer: "会社は どちらですか menanyakan nama perusahaan, bukan negara atau lantai.",
            explain: "Pada Bab 3, 「どちら」 digunakan untuk menanyakan nama perusahaan atau lembaga afiliasi secara sopan (「会社は どちらですか」). Jadi jawabannya langsung menyebut nama perusahaannya.",
            optionExplains: [
              "A (インドネシアです): Salah, nama negara menjawab pertanyaan お国は どちらですか.",
              "B (パワー電気です): Benar, langsung menyebut nama perusahaan dengan tepat.",
              "C (2階です): Salah, lantai menjawab pertanyaan 何階ですか.",
              "D (15,000円です): Salah, nominal uang menjawab pertanyaan いくらですか."
            ]
          },
          {
            id: "ch3_s2_4",
            mondaiType: "nuance",
            mondaiLabel: "Nuansa & Konteks (概要・ニュアンス)",
            situation: "Di gedung perkantoran, seorang tamu menanyakan lokasi ruang rapat dan toilet kepada pegawai.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "すみません。会議室[かいぎしつ]は どこですか。",
                id: "Permisi. Di mana ruang rapatnya?"
              },
              {
                speaker: "社員[しゃいん]",
                gender: "male",
                slot: 1,
                jp: "会議室[かいぎしつ]は 5階[かい]です。エレベーターは あちらです。",
                id: "Ruang rapat ada di lantai 5. Elevator ada di sebelah sana."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "そうですか。お手洗[てあら]いも 5階[かい]ですか。",
                id: "Begitu ya. Apakah toilet juga di lantai 5?"
              },
              {
                speaker: "社員[しゃいん]",
                gender: "male",
                slot: 1,
                jp: "いいえ、お手洗[てあら]いは そちらです。",
                id: "Bukan, toilet ada di sebelah situ (dekat Anda)."
              }
            ],
            prompt: "会議室[かいぎしつ]は どこですか。",
            promptId: "Di manakah ruang rapat berada?",
            options: [
              "そちらです。",
              "地下[ちか] 1階[かい]です。",
              "1階[かい]です。",
              "5階[かい]です。"
            ],
            optionsId: [
              "Di sebelah situ.",
              "Di lantai B1.",
              "Di lantai 1.",
              "Di lantai 5."
            ],
            answer: 3,
            quickAnswer: "Di lantai 5 (5階); yang di sebelah situ (そちら) adalah toilet.",
            explain: "Pegawai menjelaskan ruang rapat ada di 「5階です」, sedangkan yang berada di dekat penanya (「そちら」) adalah toilet (お手洗い).",
            optionExplains: [
              "A (そちらです): Salah, di sebelah situ adalah lokasi toilet, bukan ruang rapat.",
              "B (地下 1階です): Salah, basement tidak disebutkan.",
              "C (1階です): Salah, lantai 1 tidak disebutkan.",
              "D (5階です): Benar, sesuai jawaban pegawai 「会議室は 5階です」."
            ]
          }
        ]
      },
      {
        session: 3,
        label: "Tantangan Gaya Ujian",
        title: "Bab 3 (Sesi 3): Tantangan Lokasi, Lantai & Harga",
        grammarFocus: "ここ・そこ・あそこ, こちら・そちら・あちら, いくら, どこの N",
        questions: [
          {
            id: "ch3_s3_1",
            mondaiType: "task",
            mondaiLabel: "Pemahaman Tugas (課題理解)",
            situation: "Di toserba, pramuniaga sempat keliru menyebutkan lantai bagian kamera lalu segera mengoreksinya.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "すみません。カメラ売[う]り場[ば]は 何階[なんがい]ですか。",
                id: "Permisi. Bagian penjualan kamera di lantai berapa?"
              },
              {
                speaker: "店員[てんいん]",
                gender: "female",
                slot: 1,
                jp: "3階[がい]です。あ、すみません、3階[がい]は 時計[とけい]売[う]り場[ば]です。",
                id: "Lantai 3. Eh, maaf, lantai 3 adalah bagian penjualan jam."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "えっ、じゃあ、カメラは どこですか。",
                id: "Eh, kalau begitu, kamera di mana?"
              },
              {
                speaker: "店員[てんいん]",
                gender: "female",
                slot: 1,
                jp: "カメラ売[う]り場[ば]は 4階[かい]です。どうも すみません。",
                id: "Bagian penjualan kamera di lantai 4. Mohon maaf sekali."
              }
            ],
            prompt: "カメラ売[う]り場[ば]は 何階[なんがい]ですか。",
            promptId: "Di lantai berapakah bagian penjualan kamera?",
            options: [
              "3階[がい]です。",
              "2階[かい]です。",
              "4階[かい]です。",
              "5階[かい]です。"
            ],
            optionsId: [
              "Lantai 3.",
              "Lantai 2.",
              "Lantai 4.",
              "Lantai 5."
            ],
            answer: 2,
            quickAnswer: "Lantai 4 (4階); lantai 3 diralat karena merupakan bagian jam tangan.",
            explain: "Dalam soal ujian, informasi awal sering diralat di tengah dialog. Pramuniaga awalnya menyebut 「3階です」, tetapi langsung meralatnya menjadi 「3階は 時計売り場です」 dan memberikan lokasi kamera yang benar: 「4階です」.",
            optionExplains: [
              "A (3階です): Salah, lantai 3 adalah bagian jam tangan yang diralat pramuniaga.",
              "B (2階です): Salah, lantai 2 tidak disebutkan.",
              "C (4階です): Benar, sesuai ralat pramuniaga pada baris terakhir.",
              "D (5階です): Salah, lantai 5 tidak disebutkan."
            ]
          },
          {
            id: "ch3_s3_2",
            mondaiType: "point",
            mondaiLabel: "Pemahaman Poin (ポイント理解)",
            situation: "Di toko minuman, seorang pembeli membandingkan harga dua botol anggur sebelum memutuskan membeli salah satunya.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "すみません。この ワインは いくらですか。",
                id: "Permisi. Anggur ini berapa harganya?"
              },
              {
                speaker: "店員[てんいん]",
                gender: "male",
                slot: 1,
                jp: "その 日本[にほん]の ワインは 2,300円[えん]です。あちらの フランスの ワインは 3,500円[えん]です。",
                id: "Anggur Jepang itu 2.300 yen. Anggur Prancis yang di sana 3.500 yen."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "そうですか。じゃ、日本[にほん]の ワインを ください。",
                id: "Begitu ya. Kalau begitu, saya beli anggur Jepang."
              }
            ],
            prompt: "女[おんな]の 人[ひと]の ワインは いくらですか。",
            promptId: "Berapakah harga anggur yang dibeli wanita tersebut?",
            options: [
              "3,500円[えん]です。",
              "2,300円[えん]です。",
              "2,500円[えん]です。",
              "3,200円[えん]です。"
            ],
            optionsId: [
              "3.500 yen.",
              "2.300 yen.",
              "2.500 yen.",
              "3.200 yen."
            ],
            answer: 1,
            quickAnswer: "2.300 yen (2,300円); ia memilih membeli anggur Jepang, bukan anggur Prancis.",
            explain: "Pramuniaga menyebut dua harga: anggur Jepang 2.300 yen dan anggur Prancis 3.500 yen. Pembeli akhirnya berkata 「じゃ、日本の ワインを ください」, sehingga harganya adalah 2.300 yen.",
            optionExplains: [
              "A (3,500円です): Salah, 3.500 yen adalah harga anggur Prancis.",
              "B (2,300円です): Benar, sesuai harga anggur Jepang yang dipilih pembeli.",
              "C (2,500円です): Salah, angka ini mencampur dua harga di audio.",
              "D (3,200円です): Salah, angka ini tidak disebutkan."
            ]
          },
          {
            id: "ch3_s3_3",
            mondaiType: "quick_response",
            mondaiLabel: "Respons Cepat (即時応答)",
            situation: "Seorang pengunjung gedung menanyakan letak toilet kepada petugas.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "すみません。トイレは どこですか。",
                id: "Permisi. Di mana toiletnya?"
              }
            ],
            prompt: "店員[てんいん]の 返事[へんじ]は？",
            promptId: "Manakah respons yang tepat dari petugas?",
            options: [
              "3,000円[えん]です。",
              "スイスの トイレです。",
              "はい、トイレじゃ ありません。",
              "1階[かい]です。あちらです。"
            ],
            optionsId: [
              "3.000 yen.",
              "Toilet buatan Swiss.",
              "Ya, bukan toilet.",
              "Di lantai 1. Di sebelah sana."
            ],
            answer: 3,
            quickAnswer: "Pertanyaan どこですか dijawab dengan penunjuk tempat atau lantai (1階です。あちらです).",
            explain: "Kata tanya 「どこ」 menanyakan lokasi, sehingga harus dijawab dengan keterangan tempat/lantai atau kata tunjuk arah sopan (「あちらです」).",
            optionExplains: [
              "A (3,000円です): Salah, menjawab harga padahal yang ditanyakan lokasi.",
              "B (スイスの トイレです): Salah, menjawab asal negara tidak sesuai konteks lokasi ruangan.",
              "C (はい、トイレじゃ ありません): Salah, kata tanya どこ tidak dijawab dengan はい serta kontradiktif.",
              "D (1階です。あちらです): Benar, menjelaskan lantai sekaligus arah menuju toilet."
            ]
          },
          {
            id: "ch3_s3_4",
            mondaiType: "nuance",
            mondaiLabel: "Nuansa & Konteks (概要・ニュアンス)",
            situation: "Seorang tamu menanyakan ruangan tempat mereka berdiri saat ini dan letak lobi serta kantin.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "すみません。ここは ロビーですか。",
                id: "Permisi. Apakah di sini lobi?"
              },
              {
                speaker: "受付[うけつけ]",
                gender: "female",
                slot: 1,
                jp: "いいえ、ここは 受付[うけつけ]です。ロビーは あそこです。",
                id: "Bukan, di sini meja resepsionis. Lobi ada di sebelah sana."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "そうですか。食堂[しょくどう]も あそこですか。",
                id: "Begitu ya. Apakah kantin juga di sana?"
              },
              {
                speaker: "受付[うけつけ]",
                gender: "female",
                slot: 1,
                jp: "いいえ、食堂[しょくどう]は 地下[ちか] 1階[かい]です。",
                id: "Bukan, kantin ada di lantai basement 1."
              }
            ],
            prompt: "ここは どこですか。",
            promptId: "Di manakah posisi mereka berada ('koko')?",
            options: [
              "受付[うけつけ]です。",
              "ロビーです。",
              "食堂[しょくどう]です。",
              "事務所[じむしょ]です。"
            ],
            optionsId: [
              "Meja resepsionis.",
              "Lobi.",
              "Kantin.",
              "Kantor tata usaha."
            ],
            answer: 0,
            quickAnswer: "Meja resepsionis (受付); lobi ada di sebelah sana dan kantin ada di B1.",
            explain: "Kata 「ここ」 merujuk pada lokasi tempat pembicara berdiri. Resepsionis menyatakan langsung 「いいえ、ここは 受付です」.",
            optionExplains: [
              "A (受付です): Benar, sesuai pernyataan resepsionis.",
              "B (ロビーです): Salah, lobi berada di sebelah sana (あそこ).",
              "C (食堂です): Salah, kantin ada di lantai basement 1.",
              "D (事務所です): Salah, kantor tata usaha tidak disebutkan dalam dialog ini."
            ]
          }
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
    ],
    extraSessions: [
      {
        session: 2,
        label: "Situasi Sehari-hari / Kerja",
        title: "Bab 4 (Sesi 2): Jam Operasional & Jadwal Kerja",
        grammarFocus: "～時[じ]～分[ふん], ～曜日[ようび], から～まで, ます/ません/ました/ませんでした",
        questions: [
          {
            id: "ch4_s2_1",
            mondaiType: "task",
            mondaiLabel: "Pemahaman Tugas (課題理解)",
            situation: "Seorang nasabah menelepon untuk menanyakan jam buka dan hari libur Apple Bank.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "すみません、アップル銀行[ぎんこう]は 何時[なんじ]から 何時[なんじ]までですか。",
                id: "Permisi, Bank Apple buka dari jam berapa sampai jam berapa?"
              },
              {
                speaker: "職員[しょくいん]",
                gender: "male",
                slot: 1,
                jp: "午前[ごぜん] 9時[じ]から 午後[ごご] 3時[じ]までです。",
                id: "Dari jam 9 pagi sampai jam 3 sore."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "土曜日[どようび]も 働[はたら]きますか。",
                id: "Apakah hari Sabtu juga buka (bekerja)?"
              },
              {
                speaker: "職員[しょくいん]",
                gender: "male",
                slot: 1,
                jp: "いいえ、土曜日[どようび]と 日曜日[にちようび]は 休[やす]みです。",
                id: "Tidak, hari Sabtu dan Minggu libur."
              }
            ],
            prompt: "アップル銀行[ぎんこう]は 何時[なんじ]までですか。",
            promptId: "Sampai jam berapakah Bank Apple buka?",
            options: [
              "午前[ごぜん] 9時[じ]までです。",
              "午後[ごご] 3時[じ]までです。",
              "午後[ごご] 5時[じ]までです。",
              "午後[ごご] 6時[じ]までです。"
            ],
            optionsId: [
              "Sampai jam 9 pagi.",
              "Sampai jam 3 sore.",
              "Sampai jam 5 sore.",
              "Sampai jam 6 sore."
            ],
            answer: 1,
            quickAnswer: "Sampai jam 3 sore (午後 3時まで); jam 9 pagi adalah jam buka (～から).",
            explain: "Perhatikan partikel 「から」 ('dari') dan 「まで」 ('sampai'). Bank buka dari jam 9 pagi (午前 9時から) sampai jam 3 sore (午後 3時まで).",
            optionExplains: [
              "A (午前 9時までです): Salah, jam 9 pagi adalah jam buka (から), bukan jam tutup (まで).",
              "B (午後 3時までです): Benar, sesuai jawaban petugas 「午後 3時までです」.",
              "C (午後 5時までです): Salah, jam 5 tidak disebutkan.",
              "D (午後 6時までです): Salah, jam 6 tidak disebutkan."
            ]
          },
          {
            id: "ch4_s2_2",
            mondaiType: "point",
            mondaiLabel: "Pemahaman Poin (ポイント理解)",
            situation: "Di kantor, Takahashi menanyakan jam selesai kerja rutin Sato dan jam selesainya kemarin.",
            audioLines: [
              {
                speaker: "高橋[たかはし]",
                gender: "male",
                slot: 0,
                jp: "佐藤[さとう]さんは 毎日[まいにち] 何時[なんじ]に 終[お]わりますか。",
                id: "Ibu Sato tiap hari selesai jam berapa?"
              },
              {
                speaker: "佐藤[さとう]",
                gender: "female",
                slot: 1,
                jp: "毎日[まいにち] 5時[じ]半[はん]に 終[お]わります。でも、きのうは 7時[じ] 45分[ふん]に 終[お]わりました。",
                id: "Setiap hari selesai jam 5.30. Tetapi, kemarin selesai jam 7.45."
              },
              {
                speaker: "高橋[たかはし]",
                gender: "male",
                slot: 0,
                jp: "大変[たいへん]ですね。",
                id: "Berat sekali ya."
              }
            ],
            prompt: "佐藤[さとう]さんは きのう 何時[なんじ]に 終[お]わりましたか。",
            promptId: "Jam berapakah Ibu Sato selesai bekerja kemarin?",
            options: [
              "5時[じ]半[はん]に 終[お]わりました。",
              "7時[じ] 15分[ふん]に 終[お]わりました。",
              "6時[じ] 45分[ふん]に 終[お]わりました。",
              "7時[じ] 45分[ふん]に 終[お]わりました。"
            ],
            optionsId: [
              "Selesai jam 5.30.",
              "Selesai jam 7.15.",
              "Selesai jam 6.45.",
              "Selesai jam 7.45."
            ],
            answer: 3,
            quickAnswer: "Jam 7.45 (7時 45分); jam 5.30 adalah jadwal harian (毎日).",
            explain: "Sato membandingkan jadwal rutin (「毎日 5時半に 終わります」) dengan kejadian khusus kemarin (「きのうは 7時 45分に 終わりました」).",
            optionExplains: [
              "A (5時半に 終わりました): Salah, 5.30 adalah jam selesai setiap hari, bukan kemarin.",
              "B (7時 15分に 終わりました): Salah, menitnya 45 (よんじゅうごふん), bukan 15.",
              "C (6時 45分に 終わりました): Salah, jamnya 7 (しちじ), bukan 6.",
              "D (7時 45分に 終わりました): Benar, sesuai keterangan Sato tentang hari kemarin."
            ]
          },
          {
            id: "ch4_s2_3",
            mondaiType: "quick_response",
            mondaiLabel: "Respons Cepat (即時応答)",
            situation: "Seorang mahasiswa menanyakan hari tutup kantor pos kepada petugas.",
            audioLines: [
              {
                speaker: "学生[がくせい]",
                gender: "male",
                slot: 0,
                jp: "すみません、郵便局[ゆうびんきょく]の 休[やす]みは 何曜日[なんようび]ですか。",
                id: "Permisi, hari libur kantor pos hari apa?"
              }
            ],
            prompt: "職員[しょくいん]の 返事[へんじ]は？",
            promptId: "Manakah respons yang tepat dari petugas?",
            options: [
              "土曜日[どようび]と 日曜日[にちようび]です。",
              "午前[ごぜん] 9時[じ]からです。",
              "はい、日曜日[にちようび]です。",
              "いいえ、休[やす]みませんでした。"
            ],
            optionsId: [
              "Hari Sabtu dan Minggu.",
              "Dari jam 9 pagi.",
              "Ya, hari Minggu.",
              "Tidak, tidak beristirahat."
            ],
            answer: 0,
            quickAnswer: "何曜日ですか menanyakan nama hari, dijawab langsung dengan hari libur tanpa はい/いいえ.",
            explain: "Kata tanya 「何曜日」 menanyakan hari dalam seminggu. Oleh karena itu, jawabannya harus menyebut nama hari (seperti 「土曜日と 日曜日です」) tanpa diawali 「はい」 atau 「いいえ」.",
            optionExplains: [
              "A (土曜日と 日曜日です): Benar, langsung menyebutkan hari libur kantor pos.",
              "B (午前 9時からです): Salah, menjawab jam buka padahal pertanyaannya menanyakan hari.",
              "C (はい、日曜日です): Salah, pertanyaan kata tanya 何曜日 tidak dijawab dengan はい.",
              "D (いいえ、休みませんでした): Salah, menggunakan いいえ dan kala lampau yang tidak relevan."
            ]
          },
          {
            id: "ch4_s2_4",
            mondaiType: "nuance",
            mondaiLabel: "Nuansa & Konteks (概要・ニュアンス)",
            situation: "Yamada menanyakan kebiasaan belajar malam Miller dan apakah ia belajar tadi malam.",
            audioLines: [
              {
                speaker: "山田[やまだ]",
                gender: "male",
                slot: 0,
                jp: "ミラーさんは 毎晩[まいばん] 勉強[べんきょう]しますか。",
                id: "Apakah Pak Miller belajar setiap malam?"
              },
              {
                speaker: "ミラー",
                gender: "male",
                slot: 1,
                jp: "はい、毎晩[まいばん] 8時[じ]から 9時[じ]半[はん]まで 勉強[べんきょう]します。",
                id: "Ya, setiap malam saya belajar dari jam 8 sampai jam 9.30."
              },
              {
                speaker: "山田[やまだ]",
                gender: "male",
                slot: 0,
                jp: "きのうの 晩[ばん]も 勉強[べんきょう]しましたか。",
                id: "Apakah tadi malam juga belajar?"
              },
              {
                speaker: "ミラー",
                gender: "male",
                slot: 1,
                jp: "いいえ、きのうの 晩[ばん]は 勉強[べんきょう]しませんでした。10時[じ]に 寝[ね]ました。",
                id: "Tidak, tadi malam tidak belajar. Saya tidur jam 10."
              }
            ],
            prompt: "ミラーさんは きのうの 晩[ばん] 勉強[べんきょう]しましたか。",
            promptId: "Apakah Miller belajar tadi malam?",
            options: [
              "はい、8時[じ]から 9時[じ]半[はん]まで 勉強[べんきょう]しました。",
              "はい、10時[じ]まで 勉強[べんきょう]しました。",
              "いいえ、勉強[べんきょう]しませんでした。",
              "いいえ、勉強[べんきょう]しません。"
            ],
            optionsId: [
              "Ya, belajar dari jam 8 sampai jam 9.30.",
              "Ya, belajar sampai jam 10.",
              "Tidak, tidak belajar (lampau).",
              "Tidak, tidak belajar (non-lampau)."
            ],
            answer: 2,
            quickAnswer: "Tidak, tadi malam tidak belajar (いいえ、勉強しませんでした).",
            explain: "Meskipun rutin belajar setiap malam jam 8–9.30, tadi malam Miller tidak belajar dan tidur jam 10. Karena waktunya lampau (きのうの 晩), bentuknya wajib 「勉強しませんでした」.",
            optionExplains: [
              "A (はい、8時から 9時半まで 勉強しました): Salah, jam 8–9.30 adalah jadwal rutin setiap malam, bukan tadi malam.",
              "B (はい、10時まで 勉強しました): Salah, jam 10 adalah waktu tidur Miller tadi malam.",
              "C (いいえ、勉強しませんでした): Benar, sesuai isi percakapan dan menggunakan bentuk lampau negatif.",
              "D (いいえ、勉強しません): Salah kala (tense); pertanyaannya tentang tadi malam (lampau)."
            ]
          }
        ]
      },
      {
        session: 3,
        label: "Tantangan Gaya Ujian",
        title: "Bab 4 (Sesi 3): Tantangan Jam Buka, Kala & Revisi Jadwal",
        grammarFocus: "～時[じ]～分[ふん], ～曜日[ようび], きのう・きょう・あした, 4 bentuk ます",
        questions: [
          {
            id: "ch4_s3_1",
            mondaiType: "task",
            mondaiLabel: "Pemahaman Tugas (課題理解)",
            situation: "Seorang pengunjung menelepon Museum Seni Yamato untuk memastikan jam tutup khusus hari ini (Jumat).",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "すみません。やまと美術館[びじゅつかん]は 何時[なんじ]から 何時[なんじ]までですか。",
                id: "Permisi. Museum Seni Yamato buka dari jam berapa sampai jam berapa?"
              },
              {
                speaker: "職員[しょくいん]",
                gender: "male",
                slot: 1,
                jp: "午前[ごぜん] 10時[じ]から 午後[ごご] 5時[じ]までです。でも、金曜日[きんようび]は 午後[ごご] 7時[じ]までです。",
                id: "Dari jam 10 pagi sampai jam 5 sore. Tetapi, hari Jumat sampai jam 7 malam."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "きょうは 金曜日[きんようび]ですね。",
                id: "Hari ini hari Jumat ya."
              },
              {
                speaker: "職員[しょくいん]",
                gender: "male",
                slot: 1,
                jp: "はい、そうです。きょうは 7時[じ]までです。",
                id: "Ya, betul. Hari ini sampai jam 7."
              }
            ],
            prompt: "きょう やまと美術館[びじゅつかん]は 何時[なんじ]までですか。",
            promptId: "Sampai jam berapakah Museum Seni Yamato buka hari ini?",
            options: [
              "午前[ごぜん] 10時[じ]までです。",
              "午後[ごご] 5時[じ]までです。",
              "午後[ごご] 7時[じ]までです。",
              "午後[ごご] 8時[じ]までです。"
            ],
            optionsId: [
              "Sampai jam 10 pagi.",
              "Sampai jam 5 sore.",
              "Sampai jam 7 malam.",
              "Sampai jam 8 malam."
            ],
            answer: 2,
            quickAnswer: "Sampai jam 7 malam (午後 7時まで) karena hari ini adalah hari Jumat.",
            explain: "Jam tutup reguler adalah jam 5 sore, tetapi terdapat pengecualian untuk hari Jumat yaitu sampai jam 7 malam. Karena dialog menegaskan hari ini hari Jumat, jawaban yang benar adalah jam 7 malam.",
            optionExplains: [
              "A (午前 10時までです): Salah, jam 10 pagi adalah jam buka (から).",
              "B (午後 5時までです): Salah, jam 5 adalah jam tutup hari biasa selain Jumat.",
              "C (午後 7時までです): Benar, hari ini Jumat sehingga museum buka sampai jam 7 malam.",
              "D (午後 8時までです): Salah, jam 8 tidak disebutkan."
            ]
          },
          {
            id: "ch4_s3_2",
            mondaiType: "point",
            mondaiLabel: "Pemahaman Poin (ポイント理解)",
            situation: "Di meja informasi kota, petugas menjelaskan jam tutup bank, kantor pos, dan toserba.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "すみません。銀行[ぎんこう]と 郵便局[ゆうびんきょく]は 何時[なんじ]に 終[お]わりますか。",
                id: "Permisi. Bank dan kantor pos tutup jam berapa?"
              },
              {
                speaker: "係[かかり]",
                gender: "female",
                slot: 1,
                jp: "銀行[ぎんこう]は 午後[ごご] 3時[じ]に 終[お]わります。郵便局[ゆうびんきょく]は 午後[ごご] 5時[じ]に 終[お]わります。",
                id: "Bank tutup jam 3 sore. Kantor pos tutup jam 5 sore."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "デパートも 5時[じ]までですか。",
                id: "Apakah toserba juga sampai jam 5?"
              },
              {
                speaker: "係[かかり]",
                gender: "female",
                slot: 1,
                jp: "いいえ、デパートは 午後[ごご] 8時[じ]までです。",
                id: "Tidak, toserba sampai jam 8 malam."
              }
            ],
            prompt: "郵便局[ゆうびんきょく]は 何時[なんじ]に 終[お]わりますか。",
            promptId: "Jam berapakah kantor pos tutup?",
            options: [
              "午後[ごご] 5時[じ]に 終[お]わります。",
              "午後[ごご] 3時[じ]に 終[お]わります。",
              "午後[ごご] 8時[じ]に 終[お]わります。",
              "午前[ごぜん] 9時[じ]に 終[お]わります。"
            ],
            optionsId: [
              "Tutup jam 5 sore.",
              "Tutup jam 3 sore.",
              "Tutup jam 8 malam.",
              "Tutup jam 9 pagi."
            ],
            answer: 0,
            quickAnswer: "Jam 5 sore (午後 5時); jam 3 adalah bank dan jam 8 adalah toserba.",
            explain: "Ada tiga fasilitas dengan jam tutup berbeda: bank jam 3 sore, kantor pos jam 5 sore, dan toserba jam 8 malam. Pastikan mencocokkan 「郵便局」 dengan 「午後 5時」.",
            optionExplains: [
              "A (午後 5時に 終わります): Benar, sesuai keterangan petugas tentang kantor pos.",
              "B (午後 3時に 終わります): Salah, jam 3 adalah jam tutup bank (銀行).",
              "C (午後 8時に 終わります): Salah, jam 8 adalah jam tutup toserba (デパート).",
              "D (午前 9時に 終わります): Salah, jam 9 pagi tidak disebutkan."
            ]
          },
          {
            id: "ch4_s3_3",
            mondaiType: "quick_response",
            mondaiLabel: "Respons Cepat (即時応答)",
            situation: "Kimura menanyakan apakah Miller akan bekerja mulai jam 9 besok.",
            audioLines: [
              {
                speaker: "木村[きむら]",
                gender: "female",
                slot: 0,
                jp: "ミラーさん、あした 9時[じ]から 働[はたら]きますか。",
                id: "Pak Miller, apakah besok bekerja mulai jam 9?"
              }
            ],
            prompt: "ミラーさんの 返事[へんじ]は？",
            promptId: "Manakah respons yang tepat dari Miller?",
            options: [
              "はい、働[はたら]きました。",
              "いいえ、働[はたら]きませんでした。",
              "はい、9時[じ]に 休[やす]みます。",
              "いいえ、あしたは 休[やす]みます。"
            ],
            optionsId: [
              "Ya, saya sudah bekerja (lampau).",
              "Tidak, saya tidak bekerja (lampau).",
              "Ya, saya istirahat jam 9.",
              "Tidak, besok saya libur."
            ],
            answer: 3,
            quickAnswer: "Pertanyaan tentang besok (あした) harus dijawab dengan bentuk non-lampau (ます/ません).",
            explain: "Karena kata waktunya 「あした」 ('besok'), bentuk kata kerja wajib non-lampau. Pilihan D menjawab 「いいえ、あしたは 休みます」 secara alami dan tepat secara tata bahasa.",
            optionExplains: [
              "A (はい、働きました): Salah, 働きました adalah bentuk lampau padahal pertanyaannya tentang besok.",
              "B (いいえ、働きませんでした): Salah, 働きませんでした adalah bentuk lampau.",
              "C (はい、9時に 休みます): Salah, kontradiksi antara はい dan makna beristirahat/libur.",
              "D (いいえ、あしたは 休みます): Benar, kala non-lampau cocok dengan あした serta maknanya logis."
            ]
          },
          {
            id: "ch4_s3_4",
            mondaiType: "nuance",
            mondaiLabel: "Nuansa & Konteks (概要・ニュアンス)",
            situation: "Di kantor cabang internasional, Tanaka dan Santos mengecek perbedaan jam saat ini di Tokyo, London, dan New York.",
            audioLines: [
              {
                speaker: "田中[たなか]",
                gender: "male",
                slot: 0,
                jp: "サントスさん、東京[とうきょう]は 今[いま] 何時[なんじ]ですか。",
                id: "Pak Santos, di Tokyo sekarang jam berapa?"
              },
              {
                speaker: "サントス",
                gender: "male",
                slot: 1,
                jp: "午後[ごご] 5時[じ] 20分[ぷん]です。ロンドンは 午前[ごぜん] 9時[じ] 20分[ぷん]です。",
                id: "Jam 5.20 sore. Di London jam 9.20 pagi."
              },
              {
                speaker: "田中[たなか]",
                gender: "male",
                slot: 0,
                jp: "ニューヨークも 午前[ごぜん] 9時[じ] 20分[ぷん]ですか。",
                id: "Apakah di New York juga jam 9.20 pagi?"
              },
              {
                speaker: "サントス",
                gender: "male",
                slot: 1,
                jp: "いいえ、ニューヨークは 午前[ごぜん] 4時[じ] 20分[ぷん]です。",
                id: "Bukan, di New York jam 4.20 pagi."
              }
            ],
            prompt: "ロンドンは 今[いま] 何時[なんじ]ですか。",
            promptId: "Jam berapakah sekarang di London?",
            options: [
              "午後[ごご] 5時[じ] 20分[ぷん]です。",
              "午前[ごぜん] 9時[じ] 20分[ぷん]です。",
              "午前[ごぜん] 4時[じ] 20分[ぷん]です。",
              "午後[ごご] 9時[じ] 20分[ぷん]です。"
            ],
            optionsId: [
              "Jam 5.20 sore.",
              "Jam 9.20 pagi.",
              "Jam 4.20 pagi.",
              "Jam 9.20 malam."
            ],
            answer: 1,
            quickAnswer: "Jam 9.20 pagi (午前 9時 20分); perhatikan perbedaan 午前 (pagi) dan 午後 (malam/sore).",
            explain: "Santos menyebutkan tiga zona waktu: Tokyo 午後 5時 20分, London 午前 9時 20分, dan New York 午前 4時 20分. Waspadai pengecoh antara 午前 dan 午後 pada pilihan D.",
            optionExplains: [
              "A (午後 5時 20分です): Salah, itu adalah waktu di Tokyo.",
              "B (午前 9時 20分です): Benar, sesuai keterangan Santos untuk kota London.",
              "C (午前 4時 20分です): Salah, itu adalah waktu di New York.",
              "D (午後 9時 20分です): Salah, di London sedang pagi (午前), bukan malam (午後)."
            ]
          }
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
    ],
    extraSessions: [
      {
        session: 2,
        label: "Situasi Sehari-hari / Kerja",
        title: "Bab 5 (Sesi 2): Komuter Harian & Rencana Perjalanan",
        grammarFocus: "へ 行[い]きます・来[き]ます・帰[かえ]ります, で (transportasi), と (bersama), ～月～日, いつ",
        questions: [
          {
            id: "ch5_s2_1",
            mondaiType: "task",
            mondaiLabel: "Pemahaman Tugas (課題理解)",
            situation: "Di lobi kantor, Watanabe menanyakan cara Sato berangkat ke kantor setiap hari dan cara ia datang hari ini.",
            audioLines: [
              {
                speaker: "渡辺[わたなべ]",
                gender: "male",
                slot: 0,
                jp: "佐藤[さとう]さんは 毎日[まいにち] 何[なん]で 会社[かいしゃ]へ 来[き]ますか。",
                id: "Ibu Sato setiap hari datang ke kantor naik apa?"
              },
              {
                speaker: "佐藤[さとう]",
                gender: "female",
                slot: 1,
                jp: "毎日[まいにち] 地下鉄[ちかてつ]で 来[き]ます。",
                id: "Setiap hari saya datang naik kereta bawah tanah."
              },
              {
                speaker: "渡辺[わたなべ]",
                gender: "male",
                slot: 0,
                jp: "きょうも 地下鉄[ちかてつ]で 来[き]ましたか。",
                id: "Apakah hari ini juga datang naik kereta bawah tanah?"
              },
              {
                speaker: "佐藤[さとう]",
                gender: "female",
                slot: 1,
                jp: "いいえ、きょうは 歩[ある]いて 来[き]ました。",
                id: "Tidak, hari ini saya datang dengan berjalan kaki."
              }
            ],
            prompt: "佐藤[さとう]さんは きょう 何[なん]で 会社[かいしゃ]へ 来[き]ましたか。",
            promptId: "Bagaimanakah Ibu Sato datang ke kantor hari ini?",
            options: [
              "地下鉄[ちかてつ]で 来[き]ました。",
              "バスで 来[き]ました。",
              "歩[ある]いて 来[き]ました。",
              "自転車[じてんしゃ]で 来[き]ました。"
            ],
            optionsId: [
              "Datang naik kereta bawah tanah.",
              "Datang naik bus.",
              "Datang dengan berjalan kaki.",
              "Datang naik sepeda."
            ],
            answer: 2,
            quickAnswer: "Berjalan kaki (歩いて 来ました); catatan khusus Bab 5: 歩いて tidak memakai partikel で.",
            explain: "Setiap hari Sato naik kereta bawah tanah (地下鉄で 来ます), tetapi hari ini ia menyangkal dan datang dengan berjalan kaki (「きょうは 歩いて 来ました」). Ingat bahwa 「歩いて」 tidak disertai partikel 「で」.",
            optionExplains: [
              "A (地下鉄で 来ました): Salah, kereta bawah tanah adalah transportasi rutinnya setiap hari, bukan hari ini.",
              "B (バスで 来ました): Salah, bus tidak disebutkan.",
              "C (歩いて 来ました): Benar, sesuai jawaban Sato pada baris terakhir.",
              "D (自転車で 来ました): Salah, sepeda tidak disebutkan."
            ]
          },
          {
            id: "ch5_s2_2",
            mondaiType: "point",
            mondaiLabel: "Pemahaman Poin (ポイント理解)",
            situation: "Di stasiun, seorang penumpang menanyakan peron keberangkatan kereta biasa, kereta ekspres, dan kereta super ekspres.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "すみません。次[つぎ]の 急行[きゅうこう]は 何番線[なんばんせん]ですか。",
                id: "Permisi. Kereta ekspres berikutnya di peron nomor berapa?"
              },
              {
                speaker: "駅員[えきいん]",
                gender: "male",
                slot: 1,
                jp: "急行[きゅうこう]は 3番線[ばんせん]です。普通[ふつう]は 1番線[ばんせん]です。",
                id: "Kereta ekspres di peron 3. Kereta biasa di peron 1."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "特急[とっきゅう]も 3番線[ばんせん]ですか。",
                id: "Apakah kereta super ekspres juga di peron 3?"
              },
              {
                speaker: "駅員[えきいん]",
                gender: "male",
                slot: 1,
                jp: "いいえ、特急[とっきゅう]は 5番線[ばんせん]です。",
                id: "Bukan, kereta super ekspres di peron 5."
              }
            ],
            prompt: "次[つぎ]の 急行[きゅうこう]は 何番線[なんばんせん]ですか。",
            promptId: "Di peron nomor berapakah kereta ekspres berikutnya?",
            options: [
              "1番線[ばんせん]です。",
              "3番線[ばんせん]です。",
              "5番線[ばんせん]です。",
              "2番線[ばんせん]です。"
            ],
            optionsId: [
              "Peron 1.",
              "Peron 3.",
              "Peron 5.",
              "Peron 2."
            ],
            answer: 1,
            quickAnswer: "Peron 3 (3番線); peron 1 untuk kereta biasa (普通) dan peron 5 untuk kereta super ekspres (特急).",
            explain: "Petugas stasiun menyebutkan tiga jenis kereta dan peronnya masing-masing: 普通 (biasa) di peron 1, 急行 (ekspres) di peron 3, dan 特急 (super ekspres) di peron 5.",
            optionExplains: [
              "A (1番線です): Salah, peron 1 adalah untuk kereta biasa (普通).",
              "B (3番線です): Benar, sesuai jawaban petugas stasiun untuk kereta ekspres (急行).",
              "C (5番線です): Salah, peron 5 adalah untuk kereta super ekspres (特急).",
              "D (2番線です): Salah, peron 2 tidak disebutkan."
            ]
          },
          {
            id: "ch5_s2_3",
            mondaiType: "quick_response",
            mondaiLabel: "Respons Cepat (即時応答)",
            situation: "Sato bertanya kepada Miller bersama siapa ia akan pergi ke supermarket pada hari Minggu.",
            audioLines: [
              {
                speaker: "佐藤[さとう]",
                gender: "female",
                slot: 0,
                jp: "ミラーさん、日曜日[にちようび] だれと スーパーへ 行[い]きますか。",
                id: "Pak Miller, hari Minggu pergi ke supermarket bersama siapa?"
              }
            ],
            prompt: "ミラーさんの 返事[へんじ]は？",
            promptId: "Manakah respons yang tepat dari Miller?",
            options: [
              "はい、友達[ともだち]と 行[い]きます。",
              "バスで 行[い]きます。",
              "来月[らいげつ]の 3日[みっか]に 行[い]きます。",
              "一人[ひとり]で 行[い]きます。"
            ],
            optionsId: [
              "Ya, pergi bersama teman.",
              "Pergi naik bus.",
              "Pergi pada tanggal 3 bulan depan.",
              "Pergi sendirian."
            ],
            answer: 3,
            quickAnswer: "Pertanyaan だれと dijawab dengan [orang] + と atau 一人で ('sendirian') tanpa はい/いいえ.",
            explain: "Pertanyaan 「だれと」 menanyakan teman seperjalanan, jadi tidak boleh memakai 「はい」 dan tidak dijawab dengan alat transportasi atau tanggal. Jika pergi sendiri, gunakan ungkapan 「一人で 行きます」.",
            optionExplains: [
              "A (はい、友達と 行きます): Salah, pertanyaan kata tanya だれと tidak dijawab dengan はい.",
              "B (バスで 行きます): Salah, menjawab sarana transportasi (何で), bukan bersama siapa.",
              "C (来月の 3日に 行きます): Salah, menjawab tanggal (いつ), bukan bersama siapa.",
              "D (一人で 行きます): Benar, ungkapan tepat jika pergi tanpa teman."
            ]
          },
          {
            id: "ch5_s2_4",
            mondaiType: "nuance",
            mondaiLabel: "Nuansa & Konteks (概要・ニュアンス)",
            situation: "Di kantor, Tanaka menjelaskan rencana perjalanan dinasnya ke Tokyo kepada Miller.",
            audioLines: [
              {
                speaker: "ミラー",
                gender: "male",
                slot: 0,
                jp: "田中[たなか]さん、いつ 東京[とうきょう]へ 行[い]きますか。",
                id: "Pak Tanaka, kapan pergi ke Tokyo?"
              },
              {
                speaker: "田中[たなか]",
                gender: "male",
                slot: 1,
                jp: "3月[がつ] 14日[じゅうよっか]に 行[い]きます。16日[にち]に 大阪[おおさか]へ 帰[かえ]ります。",
                id: "Saya pergi tanggal 14 Maret. Tanggal 16 pulang ke Osaka."
              },
              {
                speaker: "ミラー",
                gender: "male",
                slot: 0,
                jp: "一人[ひとり]で 行[い]きますか。",
                id: "Apakah pergi sendirian?"
              },
              {
                speaker: "田中[たなか]",
                gender: "male",
                slot: 1,
                jp: "いいえ、山田[やまだ]さんと 新幹線[しんかんせん]で 行[い]きます。",
                id: "Tidak, saya pergi bersama Pak Yamada naik Shinkansen."
              }
            ],
            prompt: "田中[たなか]さんは いつ だれと 東京[とうきょう]へ 行[い]きますか。",
            promptId: "Kapan dan bersama siapakah Tanaka pergi ke Tokyo?",
            options: [
              "3月[がつ] 14日[じゅうよっか]に 山田[やまだ]さんと 行[い]きます。",
              "3月[がつ] 16日[にち]に 山田[やまだ]さんと 行[い]きます。",
              "3月[がつ] 14日[じゅうよっか]に 一人[ひとり]で 行[い]きます。",
              "3月[がつ] 4日[よっか]に ミラーさんと 行[い]きます。"
            ],
            optionsId: [
              "Pergi bersama Pak Yamada pada tanggal 14 Maret.",
              "Pergi bersama Pak Yamada pada tanggal 16 Maret.",
              "Pergi sendirian pada tanggal 14 Maret.",
              "Pergi bersama Pak Miller pada tanggal 4 Maret."
            ],
            answer: 0,
            quickAnswer: "Tanggal 14 Maret (3月 14日[じゅうよっか]) bersama Yamada (山田さんと); tanggal 16 Maret adalah tanggal pulang.",
            explain: "Tanaka berangkat ke Tokyo tanggal 14 Maret (「3月 14日[じゅうよっか]」) dan pulang ke Osaka tanggal 16 Maret. Ia tidak pergi sendirian melainkan bersama Yamada naik Shinkansen.",
            optionExplains: [
              "A (3月 14日に 山田さんと 行きます): Benar, tanggal keberangkatan dan teman seperjalanannya tepat.",
              "B (3月 16日に 山田さんと 行きます): Salah, 16 Maret adalah tanggal kembali ke Osaka.",
              "C (3月 14日に 一人で 行きます): Salah, Tanaka menyangkal pergi sendirian.",
              "D (3月 4日に ミラーさんと 行きます): Salah, bukan tanggal 4 (よっか) dan bukan bersama Miller."
            ]
          }
        ]
      },
      {
        session: 3,
        label: "Tantangan Gaya Ujian",
        title: "Bab 5 (Sesi 3): Tantangan Tanggal Khusus, Rute & Revisi Rencana",
        grammarFocus: "へ 行[い]きます・来[き]ます・帰[かえ]ります, どこ［へ］も～ません, で, と, ～月～日",
        questions: [
          {
            id: "ch5_s3_1",
            mondaiType: "task",
            mondaiLabel: "Pemahaman Tugas (課題理解)",
            situation: "Karina menceritakan rencana perjalanannya ke Hiroshima kepada Miller, lalu mengubah tanggal dan transportasinya di tengah percakapan.",
            audioLines: [
              {
                speaker: "ミラー",
                gender: "male",
                slot: 0,
                jp: "カリナさん、7月[がつ] 20日[はつか]に 広島[ひろしま]へ 行[い]きますか。",
                id: "Karina, apakah tanggal 20 Juli pergi ke Hiroshima?"
              },
              {
                speaker: "カリナ",
                gender: "female",
                slot: 1,
                jp: "はい、新幹線[しんかんせん]で 行[い]きます。あ、すみません、20日[はつか]じゃ ありません。7月[がつ] 24日[にじゅうよっか]です。",
                id: "Ya, naik Shinkansen. Eh, maaf, bukan tanggal 20. Tanggal 24 Juli."
              },
              {
                speaker: "ミラー",
                gender: "male",
                slot: 0,
                jp: "24日[にじゅうよっか]ですね。新幹線[しんかんせん]で 行[い]きますか。",
                id: "Tanggal 24 ya. Pergi naik Shinkansen?"
              },
              {
                speaker: "カリナ",
                gender: "female",
                slot: 1,
                jp: "いいえ、新幹線[しんかんせん]じゃ ありません。飛行機[ひこうき]で 行[い]きます。",
                id: "Bukan, bukan Shinkansen. Saya pergi naik pesawat."
              }
            ],
            prompt: "カリナさんは いつ 何[なん]で 広島[ひろしま]へ 行[い]きますか。",
            promptId: "Kapan dan naik apakah Karina pergi ke Hiroshima?",
            options: [
              "7月[がつ] 20日[はつか]に 新幹線[しんかんせん]で 行[い]きます。",
              "7月[がつ] 24日[にじゅうよっか]に 飛行機[ひこうき]で 行[い]きます。",
              "7月[がつ] 24日[にじゅうよっか]に 新幹線[しんかんせん]で 行[い]きます。",
              "7月[がつ] 20日[はつか]に 飛行機[ひこうき]で 行[い]きます。"
            ],
            optionsId: [
              "Pergi pada tanggal 20 Juli naik Shinkansen.",
              "Pergi pada tanggal 24 Juli naik pesawat.",
              "Pergi pada tanggal 24 Juli naik Shinkansen.",
              "Pergi pada tanggal 20 Juli naik pesawat."
            ],
            answer: 1,
            quickAnswer: "Tanggal 24 Juli (24日[にじゅうよっか]) naik pesawat (飛行機で); baik tanggal 20 maupun Shinkansen diralat.",
            explain: "Karina meralat dua hal sekaligus: tanggal 20 Juli (はつか) diubah menjadi 24 Juli (にじゅうよっか), dan transportasi Shinkansen diralat menjadi pesawat (飛行機で 行きます).",
            optionExplains: [
              "A (7月 20日に 新幹線で 行きます): Salah, keduanya adalah rencana awal sebelum diralat.",
              "B (7月 24日に 飛行機で 行きます): Benar, sesuai dua ralat yang disampaikan Karina.",
              "C (7月 24日に 新幹線で 行きます): Salah, transportasinya juga diubah menjadi pesawat, bukan Shinkansen.",
              "D (7月 20日に 飛行機で 行きます): Salah, tanggalnya bukan tanggal 20 melainkan 24 Juli."
            ]
          },
          {
            id: "ch5_s3_2",
            mondaiType: "point",
            mondaiLabel: "Pemahaman Poin (ポイント理解)",
            situation: "Tanaka dan Santos membicarakan tanggal penting di bulan Mei: hari kedatangan ke Jepang dan ulang tahun.",
            audioLines: [
              {
                speaker: "田中[たなか]",
                gender: "male",
                slot: 0,
                jp: "サントスさんは 5月[がつ] 8日[ようか]に 日本[にほん]へ 来[き]ましたね。",
                id: "Pak Santos datang ke Jepang pada tanggal 8 Mei ya."
              },
              {
                speaker: "サントス",
                gender: "male",
                slot: 1,
                jp: "はい、そうです。わたしの 誕生日[たんじょうび]は 5月[がつ] 2日[ふつか]です。",
                id: "Ya, betul. Ulang tahun saya tanggal 2 Mei."
              },
              {
                speaker: "田中[たなか]",
                gender: "male",
                slot: 0,
                jp: "そうですか。彼女[かのじょ]の 誕生日[たんじょうび]も 5月[がつ]ですか。",
                id: "Begitu ya. Apakah ulang tahun pacar Anda juga di bulan Mei?"
              },
              {
                speaker: "サントス",
                gender: "male",
                slot: 1,
                jp: "はい、5月[がつ] 20日[はつか]です。",
                id: "Ya, tanggal 20 Mei."
              }
            ],
            prompt: "彼女[かのじょ]の 誕生日[たんじょうび]は いつですか。",
            promptId: "Kapankah ulang tahun pacar Pak Santos?",
            options: [
              "5月[がつ] 8日[ようか]です。",
              "5月[がつ] 2日[ふつか]です。",
              "5月[がつ] 4日[よっか]です。",
              "5月[がつ] 20日[はつか]です。"
            ],
            optionsId: [
              "Tanggal 8 Mei.",
              "Tanggal 2 Mei.",
              "Tanggal 4 Mei.",
              "Tanggal 20 Mei."
            ],
            answer: 3,
            quickAnswer: "Tanggal 20 Mei (5月 20日[はつか]); 2 Mei ulang tahun Santos dan 8 Mei tanggal tiba di Jepang.",
            explain: "Soal ini menguji pendengaran terhadap bacaan tanggal khusus bulan Mei: 8日 (ようか, tiba di Jepang), 2日 (ふつか, ulang tahun Santos), dan 20日 (はつか, ulang tahun pacarnya).",
            optionExplains: [
              "A (5月 8日です): Salah, 8 Mei adalah tanggal kedatangan Santos ke Jepang.",
              "B (5月 2日です): Salah, 2 Mei adalah ulang tahun Santos sendiri.",
              "C (5月 4日です): Salah, tanggal 4 (よっか) tidak disebutkan.",
              "D (5月 20日です): Benar, sesuai jawaban Santos di baris terakhir."
            ]
          },
          {
            id: "ch5_s3_3",
            mondaiType: "quick_response",
            mondaiLabel: "Respons Cepat (即時応答)",
            situation: "Yamada bertanya kepada Miller apakah ia akan pergi ke suatu tempat pada siang/sore hari ini.",
            audioLines: [
              {
                speaker: "山田[やまだ]",
                gender: "male",
                slot: 0,
                jp: "ミラーさん、きょうの 午後[ごご] どこかへ 行[い]きますか。",
                id: "Pak Miller, apakah siang/sore ini pergi ke suatu tempat?"
              }
            ],
            prompt: "ミラーさんの 返事[へんじ]は？",
            promptId: "Manakah respons yang tepat dari Miller?",
            options: [
              "いいえ、どこへも 行[い]きませんでした。",
              "はい、どこへも 行[い]きません。",
              "いいえ、どこへも 行[い]きません。",
              "いいえ、あした 学校[がっこう]へ 行[い]きます。"
            ],
            optionsId: [
              "Tidak, saya tidak pergi ke mana pun (lampau).",
              "Ya, tidak pergi ke mana pun.",
              "Tidak, saya tidak pergi ke mana pun.",
              "Tidak, besok pergi ke sekolah."
            ],
            answer: 2,
            quickAnswer: "Penyangkalan どこかへ 行きますか (non-lampau) adalah いいえ、どこへも 行きません.",
            explain: "Pertanyaan memakai kala non-lampau (「きょうの 午後 … 行きますか」), sehingga penyangkalan totalnya wajib memakai 「いいえ、どこへも 行きません」 dan bukan bentuk lampau 「行きませんでした」.",
            optionExplains: [
              "A (いいえ、どこへも 行きませんでした): Salah kala (tense), pertanyaannya tentang nanti siang/sore (non-lampau).",
              "B (はい、どこへも 行きません): Salah, kontradiksi antara はい dan 行きません.",
              "C (いいえ、どこへも 行きません): Benar, pola penyangkalan total tempat sekaligus sesuai kala non-lampau.",
              "D (いいえ、あした 学校へ 行きます): Salah, tidak menjawab rencana hari ini melainkan berbicara soal besok."
            ]
          },
          {
            id: "ch5_s3_4",
            mondaiType: "nuance",
            mondaiLabel: "Nuansa & Konteks (概要・ニュアンス)",
            situation: "Gupta dan Anna saling bertanya tentang kegiatan mereka pada hari Minggu minggu lalu.",
            audioLines: [
              {
                speaker: "グプタ",
                gender: "male",
                slot: 0,
                jp: "アンナさん、先週[せんしゅう]の 日曜日[にちようび] どこかへ 行[い]きましたか。",
                id: "Anna, apakah hari Minggu minggu lalu pergi ke suatu tempat?"
              },
              {
                speaker: "アンナ",
                gender: "female",
                slot: 1,
                jp: "いいえ、どこへも 行[い]きませんでした。休[やす]みました。",
                id: "Tidak, saya tidak pergi ke mana pun. Saya beristirahat."
              },
              {
                speaker: "グプタ",
                gender: "male",
                slot: 0,
                jp: "そうですか。わたしは 家族[かぞく]と 自転車[じてんしゃ]で デパートへ 行[い]きました。",
                id: "Begitu ya. Saya pergi ke toserba bersama keluarga naik sepeda."
              }
            ],
            prompt: "アンナさんは 先週[せんしゅう]の 日曜日[にちようび] どこへ 行[い]きましたか。",
            promptId: "Ke manakah Anna pergi pada hari Minggu minggu lalu?",
            options: [
              "どこへも 行[い]きませんでした。",
              "デパートへ 行[い]きました。",
              "学校[がっこう]へ 行[い]きました。",
              "駅[えき]へ 行[い]きました。"
            ],
            optionsId: [
              "Tidak pergi ke mana pun.",
              "Pergi ke toserba.",
              "Pergi ke sekolah.",
              "Pergi ke stasiun."
            ],
            answer: 0,
            quickAnswer: "Tidak pergi ke mana pun (どこへも 行きませんでした); yang pergi ke toserba adalah Gupta.",
            explain: "Anna menjawab langsung 「いいえ、どこへも 行きませんでした」. Toserba (デパート) adalah tempat yang dikunjungi Gupta bersama keluarganya, bukan Anna.",
            optionExplains: [
              "A (どこへも 行きませんでした): Benar, sesuai jawaban Anna.",
              "B (デパートへ 行きました): Salah, yang pergi ke toserba adalah Gupta.",
              "C (学校へ 行きました): Salah, sekolah tidak disebutkan.",
              "D (駅へ 行きました): Salah, stasiun tidak disebutkan."
            ]
          }
        ]
      }
    ]
  };
})();
