/* DATA DOKKAI (MEMBACA) MINNA NO NIHONGO BAB 1–5
 * 5 bacaan (1 per Bab) × 4 soal pemahaman = 20 soal total.
 * Setiap kanji wajib memakai strict furigana 漢字[かな] dan tata bahasa dibatasi ketat sampai Bab terkait.
 */
(function () {
  window.MNN_DOKKAI = window.MNN_DOKKAI || {};
  Object.assign(window.MNN_DOKKAI, {
    "1": {
      "bab": 1,
      "title": "Kartu Perkenalan Peserta Pertukaran",
      "grammarFocus": "N1 は N2 です / じゃ ありません / ～も / ～の / ～歳[さい] / ～さん",
      "passage": [
        {
          "jp": "はじめまして。わたしは ケンジです。",
          "id": "Perkenalkan. Saya Kenji."
        },
        {
          "jp": "さくら大学[だいがく]の 学生[がくせい]です。22歳[さい]です。",
          "id": "Saya mahasiswa Universitas Sakura. Umur saya 22 tahun."
        },
        {
          "jp": "あのかたは アリさんです。アリさんも さくら大学[だいがく]の 学生[がくせい]です。",
          "id": "Beliau itu adalah Pak Ali. Pak Ali juga mahasiswa Universitas Sakura."
        },
        {
          "jp": "アリさんは インドネシア人[じん]です。21歳[さい]です。",
          "id": "Pak Ali adalah orang Indonesia. Umurnya 21 tahun."
        },
        {
          "jp": "ワットさんは 学生[がくせい]じゃ ありません。さくら大学[だいがく]の 先生[せんせい]です。",
          "id": "Pak Watt bukan mahasiswa. Beliau dosen Universitas Sakura."
        },
        {
          "jp": "ミラーさんも 学生[がくせい]じゃ ありません。IMCの 社員[しゃいん]です。",
          "id": "Pak Miller juga bukan mahasiswa. Beliau karyawan IMC."
        },
        {
          "jp": "サントスさんも 社員[しゃいん]です。IMCの 社員[しゃいん]じゃ ありません。ブラジルエアーの 社員[しゃいん]です。",
          "id": "Pak Santos juga karyawan. Beliau bukan karyawan IMC. Beliau karyawan Brazil Air."
        }
      ],
      "questions": [
        {
          "id": "d1_1",
          "prompt": "さくら大学[だいがく]の 先生[せんせい]は どなたですか。",
          "promptId": "Siapakah dosen Universitas Sakura?",
          "options": [
            "ケンジさんです。",
            "アリさんです。",
            "ワットさんです。",
            "ミラーさんです。"
          ],
          "optionsId": [
            "Kenji.",
            "Pak Ali.",
            "Pak Watt.",
            "Pak Miller."
          ],
          "answer": 2,
          "quickAnswer": "ワットさんです (Pak Watt) — disebutkan di kalimat ke-5 bahwa beliau dosen Universitas Sakura.",
          "explain": "Pada kalimat ke-5 tertulis 「ワットさんは 学生[がくせい]じゃ ありません。さくら大学[だいがく]の 先生[せんせい]です。」 Jadi dosen Universitas Sakura adalah Pak Watt.",
          "optionExplains": [
            "Salah: Kenji adalah mahasiswa (学生) Universitas Sakura, bukan dosen.",
            "Salah: Pak Ali juga mahasiswa (学生) Universitas Sakura.",
            "Benar: Pak Watt bukan mahasiswa, melainkan dosen (先生) Universitas Sakura.",
            "Salah: Pak Miller adalah karyawan perusahaan IMC."
          ]
        },
        {
          "id": "d1_2",
          "prompt": "アリさんは なんさいですか。",
          "promptId": "Berapakah umur Pak Ali?",
          "options": [
            "21歳[さい]です。",
            "22歳[さい]です。",
            "二十歳[はたち]です。",
            "25歳[さい]です。"
          ],
          "optionsId": [
            "21 tahun.",
            "22 tahun.",
            "20 tahun.",
            "25 tahun."
          ],
          "answer": 0,
          "quickAnswer": "21歳[さい]です (21 tahun) — tercantum di kalimat ke-4.",
          "explain": "Kalimat ke-4 menyatakan 「アリさんは インドネシア人[じん]です。21歳[さい]です。」 Jangan tertukar dengan umur Kenji (22 tahun).",
          "optionExplains": [
            "Benar: Umur Pak Ali adalah 21 tahun (21歳).",
            "Salah: 22 tahun adalah umur Kenji, bukan Pak Ali.",
            "Salah: Umur 20 tahun (はたち) tidak disebutkan dalam teks.",
            "Salah: Umur 25 tahun tidak ada dalam bacaan."
          ]
        },
        {
          "id": "d1_3",
          "prompt": "サントスさんは IMCの 社員[しゃいん]ですか。",
          "promptId": "Apakah Pak Santos karyawan IMC?",
          "options": [
            "はい、IMCの 社員[しゃいん]です。",
            "はい、さくら大学[だいがく]の 学生[がくせい]です。",
            "いいえ、さくら大学[だいがく]の 先生[せんせい]です。",
            "いいえ、ブラジルエアーの 社員[しゃいん]です。"
          ],
          "optionsId": [
            "Ya, beliau karyawan IMC.",
            "Ya, beliau mahasiswa Universitas Sakura.",
            "Bukan, beliau dosen Universitas Sakura.",
            "Bukan, beliau karyawan Brazil Air."
          ],
          "answer": 3,
          "quickAnswer": "いいえ、ブラジルエアーの 社員[しゃいん]です (Bukan, beliau karyawan Brazil Air).",
          "explain": "Kalimat terakhir menjelaskan: 「IMCの 社員[しゃいん]じゃ ありません。ブラジルエアーの 社員[しゃいん]です。」 Jadi Pak Santos bekerja di Brazil Air, bukan di IMC.",
          "optionExplains": [
            "Salah: Teks secara tegas menyebut IMCの 社員じゃ ありません (bukan karyawan IMC).",
            "Salah: Pak Santos adalah karyawan (社員), bukan mahasiswa.",
            "Salah: Dosen Universitas Sakura adalah Pak Watt.",
            "Benar: Pak Santos adalah karyawan Brazil Air."
          ]
        },
        {
          "id": "d1_4",
          "prompt": "IMCの 社員[しゃいん]は どなたですか。",
          "promptId": "Siapakah karyawan IMC?",
          "options": [
            "サントスさんです。",
            "ミラーさんです。",
            "ワットさんです。",
            "アリさんです。"
          ],
          "optionsId": [
            "Pak Santos.",
            "Pak Miller.",
            "Pak Watt.",
            "Pak Ali."
          ],
          "answer": 1,
          "quickAnswer": "ミラーさんです (Pak Miller) — disebutkan di kalimat ke-6.",
          "explain": "Kalimat ke-6 menyatakan 「ミラーさんも 学生[がくせい]じゃ ありません。IMCの 社員[しゃいん]です。」 yang berarti Pak Miller adalah karyawan IMC.",
          "optionExplains": [
            "Salah: Pak Santos adalah karyawan Brazil Air, bukan IMC.",
            "Benar: Pak Miller adalah karyawan IMC.",
            "Salah: Pak Watt adalah dosen Universitas Sakura.",
            "Salah: Pak Ali adalah mahasiswa Universitas Sakura."
          ]
        }
      ]
    },
    "2": {
      "bab": 2,
      "title": "Memo Meja Kerja & Barang Bawaan",
      "grammarFocus": "これ/それ/あれ / この/その/あの / ～か、～か / 何[なん]の～ / だれの～",
      "passage": [
        {
          "jp": "わたしは スミスです。これは わたしの かばんです。その かばんは 田中[たなか]さんのです。",
          "id": "Saya Smith. Ini adalah tas saya. Tas itu adalah milik Pak Tanaka."
        },
        {
          "jp": "これは 英語[えいご]の 辞書[じしょ]じゃ ありません。日本語[にほんご]の 辞書[じしょ]です。",
          "id": "Ini bukan kamus bahasa Inggris. Ini kamus bahasa Jepang."
        },
        {
          "jp": "あの 雑誌[ざっし]は 車[くるま]の 雑誌[ざっし]です。山田[やまだ]さんの 雑誌[ざっし]です。",
          "id": "Majalah yang di sana itu adalah majalah mobil. Itu majalah milik Pak Yamada."
        },
        {
          "jp": "それは ボールペンですか、シャープペンシルですか。",
          "id": "Apakah itu pulpen atau pensil mekanik?"
        },
        {
          "jp": "いいえ、ボールペンじゃ ありません。シャープペンシルです。",
          "id": "Bukan, bukan pulpen. Itu pensil mekanik."
        },
        {
          "jp": "この かぎは 自動車[じどうしゃ]の かぎです。山田[やまだ]さんの じゃ ありません。佐藤[さとう]さんのです。",
          "id": "Kunci ini adalah kunci mobil. Bukan milik Pak Yamada. Ini milik Bu Sato."
        },
        {
          "jp": "あれは 田中[たなか]さんの 傘[かさ]ですか。いいえ、田中[たなか]さんの じゃ ありません。わたしのです。",
          "id": "Apakah yang di sana itu payung Pak Tanaka? Bukan, bukan milik Pak Tanaka. Itu milik saya."
        }
      ],
      "questions": [
        {
          "id": "d2_1",
          "prompt": "これは 何[なん]の 辞書[じしょ]ですか。",
          "promptId": "Ini kamus bahasa/tentang apa?",
          "options": [
            "英語[えいご]の 辞書[じしょ]です。",
            "日本語[にほんご]の 辞書[じしょ]です。",
            "車[くるま]の 辞書[じしょ]です。",
            "カメラの 辞書[じしょ]です。"
          ],
          "optionsId": [
            "Kamus bahasa Inggris.",
            "Kamus bahasa Jepang.",
            "Kamus mobil.",
            "Kamus kamera."
          ],
          "answer": 1,
          "quickAnswer": "日本語[にほんご]の 辞書[じしょ]です (Kamus bahasa Jepang).",
          "explain": "Kalimat ke-2 menyatakan 「これは 英語[えいご]の 辞書[じしょ]じゃ ありません。日本語[にほんご]の 辞書[じしょ]です。」 Pola 何[なん]の N menanyakan isi atau topik benda tersebut.",
          "optionExplains": [
            "Salah: Disebutkan bahwa kamus ini bukan (じゃ ありません) kamus bahasa Inggris.",
            "Benar: Kamus ini adalah kamus bahasa Jepang.",
            "Salah: Mobil (車) adalah topik majalah, bukan kamus.",
            "Salah: Kamera tidak disebutkan di dalam bacaan."
          ]
        },
        {
          "id": "d2_2",
          "prompt": "あの 雑誌[ざっし]は 何[なん]の 雑誌[ざっし]ですか。",
          "promptId": "Majalah yang di sana itu majalah tentang apa?",
          "options": [
            "コンピューターの 雑誌[ざっし]です。",
            "日本語[にほんご]の 雑誌[ざっし]です。",
            "時計[とけい]の 雑誌[ざっし]です。",
            "車[くるま]の 雑誌[ざっし]です。"
          ],
          "optionsId": [
            "Majalah komputer.",
            "Majalah bahasa Jepang.",
            "Majalah jam.",
            "Majalah mobil."
          ],
          "answer": 3,
          "quickAnswer": "車[くるま]の 雑誌[ざっし]です (Majalah mobil) — tertulis di kalimat ke-3.",
          "explain": "Kalimat ke-3 menyatakan 「あの 雑誌[ざっし]は 車[くるま]の 雑誌[ざっし]です。」 Partikel の di sini menunjukkan isi/tema majalah.",
          "optionExplains": [
            "Salah: Komputer tidak disebut dalam memo.",
            "Salah: Bahasa Jepang adalah isi kamus, bukan majalah.",
            "Salah: Jam tidak disebut dalam bacaan.",
            "Benar: Majalah di sana itu adalah majalah tentang mobil."
          ]
        },
        {
          "id": "d2_3",
          "prompt": "この かぎは だれのですか。",
          "promptId": "Kunci ini milik siapa?",
          "options": [
            "佐藤[さとう]さんのです。",
            "山田[やまだ]さんのです。",
            "田中[たなか]さんのです。",
            "スミスさんのです。"
          ],
          "optionsId": [
            "Milik Bu Sato.",
            "Milik Pak Yamada.",
            "Milik Pak Tanaka.",
            "Milik Smith."
          ],
          "answer": 0,
          "quickAnswer": "佐藤[さとう]さんのです (Milik Bu Sato) — disebutkan di kalimat ke-6.",
          "explain": "Kalimat ke-6 berbunyi 「山田[やまだ]さんの じゃ ありません。佐藤[さとう]さんのです。」 Saat kata benda (かぎ) sudah jelas, cukup ditulis 佐藤さんのです.",
          "optionExplains": [
            "Benar: Kunci mobil tersebut adalah milik Bu Sato.",
            "Salah: Teks menegaskan bukan milik Pak Yamada (山田さんの じゃ ありません).",
            "Salah: Pak Tanaka adalah pemilik tas yang satu lagi (その かばん).",
            "Salah: Smith adalah pemilik tas (これ) dan payung."
          ]
        },
        {
          "id": "d2_4",
          "prompt": "あれは だれの 傘[かさ]ですか。",
          "promptId": "Yang di sana itu payung milik siapa?",
          "options": [
            "田中[たなか]さんの 傘[かさ]です。",
            "佐藤[さとう]さんの 傘[かさ]です。",
            "スミスさんの 傘[かさ]です。",
            "山田[やまだ]さんの 傘[かさ]です。"
          ],
          "optionsId": [
            "Payung milik Pak Tanaka.",
            "Payung milik Bu Sato.",
            "Payung milik Smith.",
            "Payung milik Pak Yamada."
          ],
          "answer": 2,
          "quickAnswer": "スミスさんの 傘[かさ]です (Payung milik Smith) — penulis teks (わたし = スミス).",
          "explain": "Pada kalimat ke-1 penulis memperkenalkan diri 「わたしは スミスです。」 Lalu pada kalimat ke-7 tertulis 「いいえ、田中[たなか]さんの じゃ ありません。わたしのです。」 Jadi payung itu milik Smith.",
          "optionExplains": [
            "Salah: Teks menampik bahwa payung itu milik Pak Tanaka.",
            "Salah: Bu Sato adalah pemilik kunci mobil.",
            "Benar: 「わたし」 merujuk pada Smith di kalimat pertama.",
            "Salah: Pak Yamada adalah pemilik majalah mobil."
          ]
        }
      ]
    },
    "3": {
      "bab": 3,
      "title": "Panduan Lantai & Harga di Department Store",
      "grammarFocus": "ここ/そこ/あそこ/こちら / どこ/どちら / いくら / asalnya ～の",
      "passage": [
        {
          "jp": "ここは さくらデパートの 一階[いっかい]です。",
          "id": "Di sini adalah lantai 1 Department Store Sakura."
        },
        {
          "jp": "こちらは くつの うりばです。この くつは イタリアのです。18,000円[えん]です。",
          "id": "Di sebelah sini adalah konter sepatu. Sepatu ini buatan Italia. Harganya 18.000 yen."
        },
        {
          "jp": "あちらは かばんの うりばです。あそこの かばんは フランスのです。",
          "id": "Di sebelah sana adalah konter tas. Tas di sana itu buatan Prancis."
        },
        {
          "jp": "ネクタイの うりばは ここじゃ ありません。二階[にかい]です。",
          "id": "Konter dasi bukan di sini. Konternya di lantai 2."
        },
        {
          "jp": "二階[にかい]の ネクタイは 日本[にほん]のです。4,500円[えん]です。",
          "id": "Dasi di lantai 2 adalah buatan Jepang. Harganya 4.500 yen."
        },
        {
          "jp": "時計[とけい]の うりばは 三階[さんがい]です。カメラの うりばも 三階[さんがい]です。",
          "id": "Konter jam tangan ada di lantai 3. Konter kamera juga ada di lantai 3."
        },
        {
          "jp": "地下[ちか]一階[いっかい]は ワインの うりばです。ドイツの ワインは 3,200円[えん]です。",
          "id": "Lantai B1 (bawah tanah 1) adalah konter wine. Wine buatan Jerman harganya 3.200 yen."
        }
      ],
      "questions": [
        {
          "id": "d3_1",
          "prompt": "ネクタイの うりばは どこですか。",
          "promptId": "Konter dasi ada di mana?",
          "options": [
            "一階[いっかい]です。",
            "三階[さんがい]です。",
            "二階[にかい]です。",
            "地下[ちか]一階[いっかい]です。"
          ],
          "optionsId": [
            "Lantai 1.",
            "Lantai 3.",
            "Lantai 2.",
            "Lantai basement 1 (B1)."
          ],
          "answer": 2,
          "quickAnswer": "二階[にかい]です (Lantai 2) — tertulis di kalimat ke-4.",
          "explain": "Kalimat ke-4 menyatakan 「ネクタイの うりばは ここじゃ ありません。二階[にかい]です。」 Jadi konter dasi terletak di lantai 2.",
          "optionExplains": [
            "Salah: Lantai 1 adalah konter sepatu dan tas.",
            "Salah: Lantai 3 adalah konter jam tangan dan kamera.",
            "Benar: Konter dasi berada di lantai 2.",
            "Salah: Lantai B1 adalah konter wine."
          ]
        },
        {
          "id": "d3_2",
          "prompt": "イタリアの くつは いくらですか。",
          "promptId": "Berapakah harga sepatu buatan Italia?",
          "options": [
            "4,500円[えん]です。",
            "18,000円[えん]です。",
            "3,200円[えん]です。",
            "8,100円[えん]です。"
          ],
          "optionsId": [
            "4.500 yen.",
            "18.000 yen.",
            "3.200 yen.",
            "8.100 yen."
          ],
          "answer": 1,
          "quickAnswer": "18,000円[えん]です (18.000 yen) — disebutkan di kalimat ke-2.",
          "explain": "Pada kalimat ke-2 tercantum 「この くつは イタリアのです。18,000円[えん]です。」",
          "optionExplains": [
            "Salah: 4.500 yen adalah harga dasi buatan Jepang.",
            "Benar: Sepatu buatan Italia berharga 18.000 yen.",
            "Salah: 3.200 yen adalah harga wine buatan Jerman.",
            "Salah: 8.100 yen tidak tercantum di teks."
          ]
        },
        {
          "id": "d3_3",
          "prompt": "かばんは どこのですか。",
          "promptId": "Tasnya buatan mana?",
          "options": [
            "イタリアのです。",
            "日本[にほん]のです。",
            "ドイツのです。",
            "フランスのです。"
          ],
          "optionsId": [
            "Buatan Italia.",
            "Buatan Jepang.",
            "Buatan Jerman.",
            "Buatan Prancis."
          ],
          "answer": 3,
          "quickAnswer": "フランスのです (Buatan Prancis) — tertulis di kalimat ke-3.",
          "explain": "Kalimat ke-3 menyatakan 「あそこの かばんは フランスのです。」 Pola どこの digunakan untuk menanyakan negara atau merek pembuatnya.",
          "optionExplains": [
            "Salah: Barang buatan Italia adalah sepatu.",
            "Salah: Barang buatan Jepang adalah dasi.",
            "Salah: Barang buatan Jerman adalah wine.",
            "Benar: Tas di konter tersebut buatan Prancis."
          ]
        },
        {
          "id": "d3_4",
          "prompt": "一階[いっかい]は ワインの うりばですか。",
          "promptId": "Apakah lantai 1 merupakan konter wine?",
          "options": [
            "いいえ、くつの うりばです。",
            "はい、ワインの うりばです。",
            "いいえ、ネクタイの うりばです。",
            "いいえ、カメラの うりばです。"
          ],
          "optionsId": [
            "Bukan, konter sepatu.",
            "Ya, konter wine.",
            "Bukan, konter dasi.",
            "Bukan, konter kamera."
          ],
          "answer": 0,
          "quickAnswer": "いいえ、くつの うりばです (Bukan, konter sepatu) — konter wine ada di B1.",
          "explain": "Di kalimat ke-1 dan ke-2 dijelaskan bahwa 「ここ（一階）」 memiliki konter sepatu dan tas, sedangkan konter wine berada di 「地下[ちか]一階[いっかい]」 (B1).",
          "optionExplains": [
            "Benar: Di lantai 1 terdapat konter sepatu (dan tas), bukan konter wine.",
            "Salah: Konter wine ada di lantai basement 1 (地下一階).",
            "Salah: Konter dasi berada di lantai 2.",
            "Salah: Konter kamera berada di lantai 3."
          ]
        }
      ]
    },
    "4": {
      "bab": 4,
      "title": "Jadwal Harian & Akhir Pekan Maria",
      "grammarFocus": "～時[じ]～分[ふん] / ～曜日[ようび] / ます・ません・ました・ませんでした / から～まで / に",
      "passage": [
        {
          "jp": "わたしは マリアです。毎日[まいにち] 午前[ごぜん] 6時[じ]半[はん]に 起[お]きます。",
          "id": "Saya Maria. Setiap hari saya bangun pada pukul 6:30 pagi."
        },
        {
          "jp": "月曜日[げつようび]から 金曜日[きんようび]まで 午前[ごぜん] 9時[じ]から 午後[ごご] 5時[じ]まで 働[はたら]きます。",
          "id": "Dari hari Senin sampai Jumat, saya bekerja dari pukul 9 pagi sampai pukul 5 sore."
        },
        {
          "jp": "昼休[ひるやす]みは 12時[じ]から 1時[じ]までです。",
          "id": "Istirahat siang dari pukul 12 sampai pukul 1."
        },
        {
          "jp": "毎晩[まいばん] 8時[じ]から 9時[じ]半[はん]まで 勉強[べんきょう]します。",
          "id": "Setiap malam saya belajar dari pukul 8 sampai pukul 9:30."
        },
        {
          "jp": "土曜日[どようび]と 日曜日[にちようび]は 働[はたら]きません。会社[かいしゃ]は 休[やす]みです。",
          "id": "Hari Sabtu dan Minggu saya tidak bekerja. Kantor libur."
        },
        {
          "jp": "きのうの 晩[ばん]は 10時[じ]15分[ふん]に 寝[ね]ました。勉強[べんきょう]しませんでした。",
          "id": "Tadi malam saya tidur pukul 10:15. Saya tidak belajar."
        },
        {
          "jp": "きょうは 午前[ごぜん] 7時[じ]に 起[お]きました。きょうの 勉強[べんきょう]は 午後[ごご] 4時[じ]に 終[お]わります。",
          "id": "Hari ini saya bangun pukul 7 pagi. Belajar hari ini selesai pada pukul 4 sore."
        }
      ],
      "questions": [
        {
          "id": "d4_1",
          "prompt": "マリアさんは 毎日[まいにち] 何時[なんじ]に 起[お]きますか。",
          "promptId": "Setiap hari Maria bangun pukul berapa?",
          "options": [
            "午前[ごぜん] 7時[じ]に 起[お]きます。",
            "午前[ごぜん] 9時[じ]に 起[お]きます。",
            "午後[ごご] 6時[じ]半[はん]に 起[お]きます。",
            "午前[ごぜん] 6時[じ]半[はん]に 起[お]きます。"
          ],
          "optionsId": [
            "Bangun pukul 7:00 pagi.",
            "Bangun pukul 9:00 pagi.",
            "Bangun pukul 6:30 sore.",
            "Bangun pukul 6:30 pagi."
          ],
          "answer": 3,
          "quickAnswer": "午前[ごぜん] 6時[じ]半[はん]に 起[お]きます (Bangun pukul 6:30 pagi).",
          "explain": "Kalimat pertama menyatakan kebiasaan setiap hari (毎日): 「午前[ごぜん] 6時[じ]半[はん]に 起[お]きます。」 Pukul 7 pagi pada kalimat ke-7 adalah khusus hari ini (きょう), bukan setiap hari.",
          "optionExplains": [
            "Salah: Pukul 7:00 pagi adalah jam bangun khusus hari ini (きょう), bukan kebiasaan setiap hari.",
            "Salah: Pukul 9:00 pagi adalah jam mulai bekerja.",
            "Salah: 午後 berarti sore/malam, padahal Maria bangun pagi (午前).",
            "Benar: Kebiasaan bangun setiap hari Maria adalah pukul 6:30 pagi."
          ]
        },
        {
          "id": "d4_2",
          "prompt": "昼休[ひるやす]みは 何時[なんじ]から 何時[なんじ]までですか。",
          "promptId": "Istirahat siang dari pukul berapa sampai pukul berapa?",
          "options": [
            "11時[じ]から 12時[じ]までです。",
            "12時[じ]から 1時[じ]までです。",
            "1時[じ]から 2時[じ]までです。",
            "8時[じ]から 9時[じ]半[はん]までです。"
          ],
          "optionsId": [
            "Dari pukul 11 sampai pukul 12.",
            "Dari pukul 12 sampai pukul 1.",
            "Dari pukul 1 sampai pukul 2.",
            "Dari pukul 8 sampai pukul 9:30."
          ],
          "answer": 1,
          "quickAnswer": "12時[じ]から 1時[じ]までです (Dari pukul 12 sampai pukul 1).",
          "explain": "Kalimat ke-3 secara jelas menyebut 「昼休[ひるやす]みは 12時[じ]から 1時[じ]までです。」",
          "optionExplains": [
            "Salah: Tidak sesuai dengan jam istirahat di kalimat ke-3.",
            "Benar: Istirahat siang berlangsung pukul 12:00 hingga 1:00.",
            "Salah: Pukul 1 adalah jam berakhirnya istirahat siang.",
            "Salah: Pukul 8:00–9:30 malam adalah jam belajar rutin."
          ]
        },
        {
          "id": "d4_3",
          "prompt": "マリアさんは 何曜日[なんようび]に 働[はたら]きませんか。",
          "promptId": "Pada hari apa sajakah Maria tidak bekerja?",
          "options": [
            "土曜日[どようび]と 日曜日[にちようび]です。",
            "月曜日[げつようび]と 金曜日[きんようび]です。",
            "水曜日[すいようび]と 木曜日[もくようび]です。",
            "日曜日[にちようび]と 月曜日[げつようび]です。"
          ],
          "optionsId": [
            "Hari Sabtu dan Minggu.",
            "Hari Senin dan Jumat.",
            "Hari Rabu dan Kamis.",
            "Hari Minggu dan Senin."
          ],
          "answer": 0,
          "quickAnswer": "土曜日[どようび]と 日曜日[にちようび]です (Hari Sabtu dan Minggu).",
          "explain": "Kalimat ke-5 menyebutkan 「土曜日[どようび]と 日曜日[にちようび]は 働[はたら]きません。」 karena kantor libur.",
          "optionExplains": [
            "Benar: Maria tidak bekerja pada hari Sabtu dan Minggu.",
            "Salah: Senin sampai Jumat adalah hari kerja Maria.",
            "Salah: Rabu dan Kamis termasuk hari kerja (Senin–Jumat).",
            "Salah: Hari Senin Maria tetap bekerja."
          ]
        },
        {
          "id": "d4_4",
          "prompt": "きのうの 晩[ばん]、マリアさんは 勉強[べんきょう]しましたか。",
          "promptId": "Tadi malam, apakah Maria belajar?",
          "options": [
            "はい、8時[じ]から 9時[じ]半[はん]まで 勉強[べんきょう]しました。",
            "はい、10時[じ]15分[ふん]まで 勉強[べんきょう]しました。",
            "いいえ、勉強[べんきょう]しませんでした。10時[じ]15分[ふん]に 寝[ね]ました。",
            "いいえ、8時[じ]に 寝[ね]ました。"
          ],
          "optionsId": [
            "Ya, ia belajar dari pukul 8 sampai pukul 9:30.",
            "Ya, ia belajar sampai pukul 10:15.",
            "Tidak, ia tidak belajar. Ia tidur pukul 10:15.",
            "Tidak, ia tidur pukul 8:00."
          ],
          "answer": 2,
          "quickAnswer": "いいえ、勉強[べんきょう]しませんでした (Tidak, ia tidak belajar; ia tidur pukul 10:15).",
          "explain": "Kalimat ke-6 memakai bentuk lampau negatif: 「きのうの 晩[ばん]は 10時[じ]15分[ふん]に 寝[ね]ました。勉強[べんきょう]しませんでした。」 Meskipun biasanya belajar pukul 8–9:30, tadi malam ia tidak belajar.",
          "optionExplains": [
            "Salah: Pukul 8:00–9:30 adalah jadwal biasanya (毎晩), bukan kenyataan tadi malam.",
            "Salah: Pukul 10:15 adalah waktu tidur tadi malam, bukan waktu belajar.",
            "Benar: Sesuai kalimat ke-6, tadi malam ia tidak belajar dan tidur pukul 10:15.",
            "Salah: Ia tidur pukul 10:15, bukan pukul 8:00."
          ]
        }
      ]
    },
    "5": {
      "bab": 5,
      "title": "Rencana Perjalanan & Kebiasaan Pergi Tanaka",
      "grammarFocus": "へ 行[い]きます・来[き]ます・帰[かえ]ります / で (transportasi) / と (bersama) / ～月[がつ]～日[にち]",
      "passage": [
        {
          "jp": "わたしは 田中[たなか]です。3月[がつ]15日[にち]に 友達[ともだち]と 京都[きょうと]へ 行[い]きます。",
          "id": "Saya Tanaka. Pada tanggal 15 Maret saya akan pergi ke Kyoto bersama teman."
        },
        {
          "jp": "東京[とうきょう]から 新幹線[しんかんせん]で 行[い]きます。",
          "id": "Dari Tokyo saya pergi naik Shinkansen."
        },
        {
          "jp": "3月[がつ]18日[にち]に 飛行機[ひこうき]で 東京[とうきょう]へ 帰[かえ]ります。",
          "id": "Pada tanggal 18 Maret saya pulang ke Tokyo naik pesawat."
        },
        {
          "jp": "4月[がつ]五日[いつか]に 友達[ともだち]の リナさんは インドネシアから 日本[にほん]へ 来[き]ます。",
          "id": "Pada tanggal 5 April teman saya, Rina, datang dari Indonesia ke Jepang."
        },
        {
          "jp": "わたしは 毎日[まいにち] 自転車[じてんしゃ]で 会社[かいしゃ]へ 行[い]きます。",
          "id": "Setiap hari saya pergi ke kantor naik sepeda."
        },
        {
          "jp": "でも、きのうは バスで 会社[かいしゃ]へ 行[い]きました。",
          "id": "Tetapi, kemarin saya pergi ke kantor naik bus."
        },
        {
          "jp": "先週[せんしゅう]の 土曜日[どようび]は 家族[かぞく]と デパートへ 行[い]きました。日曜日[にちようび]は どこへも 行[い]きませんでした。",
          "id": "Hari Sabtu minggu lalu saya pergi ke department store bersama keluarga. Hari Minggu saya tidak pergi ke mana pun."
        }
      ],
      "questions": [
        {
          "id": "d5_1",
          "prompt": "田中[たなか]さんは 何[なん]で 京都[きょうと]へ 行[い]きますか。",
          "promptId": "Tanaka pergi ke Kyoto naik apa?",
          "options": [
            "飛行機[ひこうき]で 行[い]きます。",
            "新幹線[しんかんせん]で 行[い]きます。",
            "バスで 行[い]きます。",
            "自転車[じてんしゃ]で 行[い]きます。"
          ],
          "optionsId": [
            "Pergi naik pesawat.",
            "Pergi naik Shinkansen.",
            "Pergi naik bus.",
            "Pergi naik sepeda."
          ],
          "answer": 1,
          "quickAnswer": "新幹線[しんかんせん]で 行[い]きます (Pergi naik Shinkansen) — tertulis di kalimat ke-2.",
          "explain": "Kalimat ke-1 dan ke-2 menerangkan bahwa Tanaka pergi ke Kyoto dari Tokyo menggunakan Shinkansen (新幹線で 行きます). Pesawat dipakai saat pulang ke Tokyo.",
          "optionExplains": [
            "Salah: Pesawat (飛行機) dipakai saat pulang ke Tokyo tanggal 18 Maret.",
            "Benar: Ia berangkat ke Kyoto naik Shinkansen.",
            "Salah: Bus adalah transportasi yang ia pakai kemarin ke kantor.",
            "Salah: Sepeda adalah transportasi hariannya ke kantor."
          ]
        },
        {
          "id": "d5_2",
          "prompt": "田中[たなか]さんは いつ 東京[とうきょう]へ 帰[かえ]りますか。",
          "promptId": "Kapankah Tanaka pulang ke Tokyo?",
          "options": [
            "3月[がつ]15日[にち]です。",
            "4月[がつ]五日[いつか]です。",
            "先週[せんしゅう]の 土曜日[どようび]です。",
            "3月[がつ]18日[にち]です。"
          ],
          "optionsId": [
            "Tanggal 15 Maret.",
            "Tanggal 5 April.",
            "Hari Sabtu minggu lalu.",
            "Tanggal 18 Maret."
          ],
          "answer": 3,
          "quickAnswer": "3月[がつ]18日[にち]です (Tanggal 18 Maret) — tercantum di kalimat ke-3.",
          "explain": "Kalimat ke-3 menyatakan 「3月[がつ]18日[にち]に 飛行機[ひこうき]で 東京[とうきょう]へ 帰[かえ]ります。」",
          "optionExplains": [
            "Salah: Tanggal 15 Maret adalah tanggal keberangkatan ke Kyoto.",
            "Salah: Tanggal 5 April adalah tanggal kedatangan Rina ke Jepang.",
            "Salah: Sabtu minggu lalu ia pergi ke department store bersama keluarga.",
            "Benar: Tanggal 18 Maret adalah jadwal kepulangan Tanaka ke Tokyo."
          ]
        },
        {
          "id": "d5_3",
          "prompt": "きのう、田中[たなか]さんは 何[なん]で 会社[かいしゃ]へ 行[い]きましたか。",
          "promptId": "Kemarin, Tanaka pergi ke kantor naik apa?",
          "options": [
            "自転車[じてんしゃ]で 行[い]きました。",
            "電車[でんしゃ]で 行[い]きました。",
            "バスで 行[い]きました。",
            "歩[ある]いて 行[い]きました。"
          ],
          "optionsId": [
            "Pergi naik sepeda.",
            "Pergi naik kereta.",
            "Pergi naik bus.",
            "Pergi dengan berjalan kaki."
          ],
          "answer": 2,
          "quickAnswer": "バスで 行[い]きました (Pergi naik bus) — tertulis di kalimat ke-6.",
          "explain": "Meskipun setiap hari (毎日) ia naik sepeda, kalimat ke-6 menegaskan 「でも、きのうは バスで 会社[かいしゃ]へ 行[い]きました。」",
          "optionExplains": [
            "Salah: Sepeda dipakai setiap hari (毎日), bukan kemarin.",
            "Salah: Kereta biasa (電車) tidak disebutkan di teks.",
            "Benar: Kemarin ia pergi ke kantor naik bus.",
            "Salah: Berjalan kaki (歩いて) tidak disebutkan di bacaan."
          ]
        },
        {
          "id": "d5_4",
          "prompt": "先週[せんしゅう]の 日曜日[にちようび]、田中[たなか]さんは どこへ 行[い]きましたか。",
          "promptId": "Hari Minggu minggu lalu, Tanaka pergi ke mana?",
          "options": [
            "どこへも 行[い]きませんでした。",
            "家族[かぞく]と デパートへ 行[い]きました。",
            "友達[ともだち]と 京都[きょうと]へ 行[い]きました。",
            "会社[かいしゃ]へ 行[い]きました。"
          ],
          "optionsId": [
            "Tidak pergi ke mana pun.",
            "Pergi ke department store bersama keluarga.",
            "Pergi ke Kyoto bersama teman.",
            "Pergi ke kantor."
          ],
          "answer": 0,
          "quickAnswer": "どこへも 行[い]きませんでした (Tidak pergi ke mana pun) — tertulis di kalimat ke-7.",
          "explain": "Kalimat ke-7 membedakan hari Sabtu dan Minggu: Sabtu pergi ke department store bersama keluarga, sedangkan 「日曜日[にちようび]は どこへも 行[い]きませんでした。」",
          "optionExplains": [
            "Benar: Pada hari Minggu minggu lalu ia tidak pergi ke mana-mana.",
            "Salah: Pergi ke department store bersama keluarga dilakukan pada hari Sabtu.",
            "Salah: Pergi ke Kyoto bersama teman adalah rencana tanggal 15 Maret.",
            "Salah: Ia tidak pergi ke kantor pada hari Minggu tersebut."
          ]
        }
      ]
    }
  });
})();
