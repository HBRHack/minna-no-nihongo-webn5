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
      ],
      "extraSessions": [
        {
          "session": 2,
          "label": "Situasi Sehari-hari / Kerja",
          "title": "Daftar Tamu & Kartu ID Karyawan Baru",
          "grammarFocus": "N1 は N2 です / じゃ ありません / ～も / ～の / ～歳[さい] / どなた",
          "passage": [
            {
              "jp": "みなさん、おはようございます。わたしは パワー電気[でんき]の 佐藤[さとう]です。",
              "id": "Selamat pagi semuanya. Saya Sato dari Power Electric."
            },
            {
              "jp": "あのかたは アンドレさんです。アンドレさんは パワー電気[でんき]の エンジニアです。",
              "id": "Beliau itu adalah Pak Andre. Pak Andre adalah insinyur Power Electric."
            },
            {
              "jp": "アンドレさんは インドネシア人[じん]です。24歳[さい]です。",
              "id": "Pak Andre adalah orang Indonesia. Umurnya 24 tahun."
            },
            {
              "jp": "リーさんも インドネシア人[じん]ですか。いいえ、リーさんは ベトナム人[じん]です。",
              "id": "Apakah Pak Lee juga orang Indonesia? Bukan, Pak Lee adalah orang Vietnam."
            },
            {
              "jp": "リーさんは 社員[しゃいん]じゃ ありません。さくら大学[だいがく]の 研究者[けんきゅうしゃ]です。",
              "id": "Pak Lee bukan karyawan perusahaan. Beliau adalah peneliti Universitas Sakura."
            },
            {
              "jp": "リンさんは さくら病院[びょういん]の 医者[いしゃ]です。29歳[さい]です。",
              "id": "Bu Lin adalah dokter Rumah Sakit Sakura. Umurnya 29 tahun."
            },
            {
              "jp": "キムさんも 医者[いしゃ]じゃ ありません。富士[ふじ]銀行[ぎんこう]の 銀行員[ぎんこういん]です。",
              "id": "Pak Kim juga bukan dokter. Beliau adalah pegawai bank Bank Fuji."
            }
          ],
          "questions": [
            {
              "id": "d1_s2_1",
              "prompt": "パワー電気[でんき]の エンジニアは どなたですか。",
              "promptId": "Siapakah insinyur Power Electric?",
              "options": [
                "佐藤[さとう]さんです。",
                "アンドレさんです。",
                "リーさんです。",
                "キムさんです。"
              ],
              "optionsId": [
                "Bu Sato.",
                "Pak Andre.",
                "Pak Lee.",
                "Pak Kim."
              ],
              "answer": 1,
              "quickAnswer": "アンドレさんです (Pak Andre) — disebutkan di kalimat ke-2.",
              "explain": "Kalimat ke-2 menyatakan 「アンドレさんは パワー電気[でんき]の エンジニアです。」 Jadi insinyur Power Electric adalah Pak Andre.",
              "optionExplains": [
                "Salah: Sato adalah pembicara/perwakilan dari Power Electric, tidak disebut sebagai insinyur.",
                "Benar: Pak Andre adalah insinyur Power Electric.",
                "Salah: Pak Lee adalah peneliti Universitas Sakura.",
                "Salah: Pak Kim adalah pegawai bank Bank Fuji."
              ]
            },
            {
              "id": "d1_s2_2",
              "prompt": "リーさんは インドネシア人[じん]ですか。",
              "promptId": "Apakah Pak Lee orang Indonesia?",
              "options": [
                "はい、インドネシア人[じん]です。",
                "いいえ、日本[にほん]人[じん]です。",
                "はい、さくら大学[だいがく]の 学生[がくせい]です。",
                "いいえ、ベトナム人[じん]です。"
              ],
              "optionsId": [
                "Ya, orang Indonesia.",
                "Bukan, orang Jepang.",
                "Ya, mahasiswa Universitas Sakura.",
                "Bukan, orang Vietnam."
              ],
              "answer": 3,
              "quickAnswer": "いいえ、ベトナム人[じん]です (Bukan, orang Vietnam) — tertulis di kalimat ke-4.",
              "explain": "Kalimat ke-4 menanyakan dan langsung menjawab 「いいえ、リーさんは ベトナム人[じん]です。」 Yang orang Indonesia adalah Pak Andre.",
              "optionExplains": [
                "Salah: Orang Indonesia di teks adalah Pak Andre, bukan Pak Lee.",
                "Salah: Tidak disebutkan Pak Lee adalah orang Jepang.",
                "Salah: Pak Lee adalah peneliti (研究者), bukan mahasiswa.",
                "Benar: Pak Lee adalah orang Vietnam."
              ]
            },
            {
              "id": "d1_s2_3",
              "prompt": "リンさんは なんさいですか。",
              "promptId": "Berapakah umur Bu Lin?",
              "options": [
                "29歳[さい]です。",
                "24歳[さい]です。",
                "28歳[さい]です。",
                "30歳[さい]です。"
              ],
              "optionsId": [
                "29 tahun.",
                "24 tahun.",
                "28 tahun.",
                "30 tahun."
              ],
              "answer": 0,
              "quickAnswer": "29歳[さい]です (29 tahun) — tercantum di kalimat ke-6.",
              "explain": "Kalimat ke-6 menyatakan 「リンさんは さくら病院[びょういん]の 医者[いしゃ]です。29歳[さい]です。」 Jangan tertukar dengan umur Pak Andre (24 tahun).",
              "optionExplains": [
                "Benar: Umur Bu Lin adalah 29 tahun.",
                "Salah: 24 tahun adalah umur Pak Andre.",
                "Salah: Umur 28 tahun tidak disebutkan dalam bacaan.",
                "Salah: Umur 30 tahun tidak ada dalam bacaan."
              ]
            },
            {
              "id": "d1_s2_4",
              "prompt": "キムさんは 銀行員[ぎんこういん]ですか。",
              "promptId": "Apakah Pak Kim pegawai bank?",
              "options": [
                "いいえ、さくら病院[びょういん]の 医者[いしゃ]です。",
                "いいえ、さくら大学[だいがく]の 研究者[けんきゅうしゃ]です。",
                "はい、富士[ふじ]銀行[ぎんこう]の 銀行員[ぎんこういん]です。",
                "いいえ、パワー電気[でんき]の 社員[しゃいん]です。"
              ],
              "optionsId": [
                "Bukan, dokter Rumah Sakit Sakura.",
                "Bukan, peneliti Universitas Sakura.",
                "Ya, pegawai bank Bank Fuji.",
                "Bukan, karyawan Power Electric."
              ],
              "answer": 2,
              "quickAnswer": "はい、富士[ふじ]銀行[ぎんこう]の 銀行員[ぎんこういん]です (Ya, pegawai Bank Fuji).",
              "explain": "Kalimat terakhir menjelaskan bahwa Pak Kim bukan dokter, melainkan pegawai Bank Fuji (富士銀行の 銀行員です).",
              "optionExplains": [
                "Salah: Dokter Rumah Sakit Sakura adalah Bu Lin, bukan Pak Kim.",
                "Salah: Peneliti Universitas Sakura adalah Pak Lee.",
                "Benar: Pak Kim adalah pegawai bank di Bank Fuji.",
                "Salah: Pak Kim tidak bekerja di Power Electric."
              ]
            }
          ]
        },
        {
          "session": 3,
          "label": "Tantangan Gaya Ujian",
          "title": "Profil Peserta Seminar Internasional",
          "grammarFocus": "N1 は N2 です / じゃ ありません / ～も / ～の / どなた / 何歳[なんさい]",
          "passage": [
            {
              "jp": "わたしは 山田[やまだ]です。AKCの 研究者[けんきゅうしゃ]です。31歳[さい]です。",
              "id": "Saya Yamada. Saya peneliti AKC. Umur saya 31 tahun."
            },
            {
              "jp": "鈴木[すずき]さんも 研究者[けんきゅうしゃ]ですか。いいえ、鈴木[すずき]さんは 研究者[けんきゅうしゃ]じゃ ありません。",
              "id": "Apakah Bu Suzuki juga peneliti? Bukan, Bu Suzuki bukan peneliti."
            },
            {
              "jp": "鈴木[すずき]さんは 神戸[こうべ]病院[びょういん]の 医者[いしゃ]です。31歳[さい]じゃ ありません。34歳[さい]です。",
              "id": "Bu Suzuki adalah dokter Rumah Sakit Kobe. Beliau bukan berumur 31 tahun. Umurnya 34 tahun."
            },
            {
              "jp": "あのかたは タワポンさんです。タイ人[じん]です。",
              "id": "Beliau itu adalah Pak Thawaphon. Beliau orang Thailand."
            },
            {
              "jp": "タワポンさんは 富士[ふじ]大学[だいがく]の 先生[せんせい]じゃ ありません。富士[ふじ]大学[だいがく]の 学生[がくせい]です。",
              "id": "Pak Thawaphon bukan dosen Universitas Fuji. Beliau adalah mahasiswa Universitas Fuji."
            },
            {
              "jp": "グプタさんも 富士[ふじ]大学[だいがく]の 学生[がくせい]ですか。いいえ、グプタさんは さくら大学[だいがく]の 先生[せんせい]です。",
              "id": "Apakah Pak Gupta juga mahasiswa Universitas Fuji? Bukan, Pak Gupta adalah dosen Universitas Sakura."
            },
            {
              "jp": "グプタさんは インド人[じん]です。28歳[さい]です。タワポンさんは 22歳[さい]です。",
              "id": "Pak Gupta adalah orang India. Umurnya 28 tahun. Pak Thawaphon berumur 22 tahun."
            }
          ],
          "questions": [
            {
              "id": "d1_s3_1",
              "prompt": "鈴木[すずき]さんは なんさいですか。",
              "promptId": "Berapakah umur Bu Suzuki?",
              "options": [
                "31歳[さい]です。",
                "28歳[さい]です。",
                "34歳[さい]です。",
                "22歳[さい]です。"
              ],
              "optionsId": [
                "31 tahun.",
                "28 tahun.",
                "34 tahun.",
                "22 tahun."
              ],
              "answer": 2,
              "quickAnswer": "34歳[さい]です (34 tahun) — ditegaskan di kalimat ke-3.",
              "explain": "Kalimat ke-3 menjebak dengan menyebut 31歳じゃ ありません (bukan 31 tahun), lalu menegaskan umurnya 34歳[さい]です.",
              "optionExplains": [
                "Salah: 31 tahun adalah umur Yamada, dan teks menegaskan Bu Suzuki bukan 31 tahun.",
                "Salah: 28 tahun adalah umur Pak Gupta.",
                "Benar: Umur Bu Suzuki adalah 34 tahun.",
                "Salah: 22 tahun adalah umur Pak Thawaphon."
              ]
            },
            {
              "id": "d1_s3_2",
              "prompt": "富士[ふじ]大学[だいがく]の 学生[がくせい]は どなたですか。",
              "promptId": "Siapakah mahasiswa Universitas Fuji?",
              "options": [
                "タワポンさんです。",
                "グプタさんです。",
                "山田[やまだ]さんです。",
                "鈴木[すずき]さんです。"
              ],
              "optionsId": [
                "Pak Thawaphon.",
                "Pak Gupta.",
                "Yamada.",
                "Bu Suzuki."
              ],
              "answer": 0,
              "quickAnswer": "タワポンさんです (Pak Thawaphon) — disebutkan di kalimat ke-5.",
              "explain": "Kalimat ke-5 menyatakan 「タワポンさんは 富士[ふじ]大学[だいがく]の 先生[せんせい]じゃ ありません。富士[ふじ]大学[だいがく]の 学生[がくせい]です。」",
              "optionExplains": [
                "Benar: Pak Thawaphon adalah mahasiswa Universitas Fuji.",
                "Salah: Pak Gupta adalah dosen Universitas Sakura.",
                "Salah: Yamada adalah peneliti AKC.",
                "Salah: Bu Suzuki adalah dokter Rumah Sakit Kobe."
              ]
            },
            {
              "id": "d1_s3_3",
              "prompt": "グプタさんは 富士[ふじ]大学[だいがく]の 先生[せんせい]ですか。",
              "promptId": "Apakah Pak Gupta dosen Universitas Fuji?",
              "options": [
                "はい、富士[ふじ]大学[だいがく]の 先生[せんせい]です。",
                "いいえ、富士[ふじ]大学[だいがく]の 学生[がくせい]です。",
                "いいえ、AKCの 研究者[けんきゅうしゃ]です。",
                "いいえ、さくら大学[だいがく]の 先生[せんせい]です。"
              ],
              "optionsId": [
                "Ya, dosen Universitas Fuji.",
                "Bukan, mahasiswa Universitas Fuji.",
                "Bukan, peneliti AKC.",
                "Bukan, dosen Universitas Sakura."
              ],
              "answer": 3,
              "quickAnswer": "いいえ、さくら大学[だいがく]の 先生[せんせい]です (Bukan, dosen Universitas Sakura).",
              "explain": "Perhatikan nama universitasnya: di kalimat ke-6 Pak Gupta memang dosen (先生), tetapi bukan di Universitas Fuji melainkan di Universitas Sakura (さくら大学).",
              "optionExplains": [
                "Salah: Beliau dosen di Universitas Sakura, bukan Universitas Fuji.",
                "Salah: Mahasiswa Universitas Fuji adalah Pak Thawaphon.",
                "Salah: Peneliti AKC adalah Yamada.",
                "Benar: Pak Gupta bukan dari Universitas Fuji, melainkan dosen Universitas Sakura."
              ]
            },
            {
              "id": "d1_s3_4",
              "prompt": "研究者[けんきゅうしゃ]は どなたですか。",
              "promptId": "Siapakah yang merupakan peneliti?",
              "options": [
                "鈴木[すずき]さんです。",
                "山田[やまだ]さんです。",
                "グプタさんです。",
                "タワポンさんです。"
              ],
              "optionsId": [
                "Bu Suzuki.",
                "Yamada.",
                "Pak Gupta.",
                "Pak Thawaphon."
              ],
              "answer": 1,
              "quickAnswer": "山田[やまだ]さんです (Yamada) — tertulis di kalimat pertama.",
              "explain": "Kalimat ke-1 menyebut Yamada adalah peneliti AKC, sedangkan kalimat ke-2 menolak anggapan bahwa Bu Suzuki juga peneliti.",
              "optionExplains": [
                "Salah: Kalimat ke-2 menegaskan Bu Suzuki bukan peneliti (じゃ ありません).",
                "Benar: Yamada adalah peneliti AKC.",
                "Salah: Pak Gupta adalah dosen Universitas Sakura.",
                "Salah: Pak Thawaphon adalah mahasiswa Universitas Fuji."
              ]
            }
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
      ],
      "extraSessions": [
        {
          "session": 2,
          "label": "Situasi Sehari-hari / Kerja",
          "title": "Serah Terima Barang di Ruang Rapat",
          "grammarFocus": "これ/それ/あれ / この/その/あの / そうです / ちがいます / 何[なん]の～ / だれの～",
          "passage": [
            {
              "jp": "木村[きむら]さん、これは だれの 手帳[てちょう]ですか。わたしのですか。",
              "id": "Bu Kimura, ini buku catatan saku milik siapa? Apakah milik saya?"
            },
            {
              "jp": "いいえ、ちがいます。その 手帳[てちょう]は 高橋[たかはし]さんのです。",
              "id": "Bukan, bukan itu. Buku catatan saku itu milik Pak Takahashi."
            },
            {
              "jp": "この 名刺[めいし]も 高橋[たかはし]さんのですか。はい、そうです。",
              "id": "Apakah kartu nama ini juga milik Pak Takahashi? Ya, betul."
            },
            {
              "jp": "それは 英語[えいご]の 本[ほん]ですか、日本語[にほんご]の 本[ほん]ですか。",
              "id": "Apakah itu buku bahasa Inggris atau buku bahasa Jepang?"
            },
            {
              "jp": "英語[えいご]の 本[ほん]じゃ ありません。コンピューターの 本[ほん]です。",
              "id": "Bukan buku bahasa Inggris. Ini buku tentang komputer."
            },
            {
              "jp": "あの カメラは 木村[きむら]さんのですか。いいえ、そうじゃ ありません。鈴木[すずき]さんの カメラです。",
              "id": "Apakah kamera yang di sana itu milik Bu Kimura? Bukan, bukan begitu. Itu kamera milik Pak Suzuki."
            },
            {
              "jp": "この コーヒーは 鈴木[すずき]さんのですか。いいえ、あなたのです。どうぞ。",
              "id": "Apakah kopi ini milik Pak Suzuki? Bukan, ini milik Anda. Silakan."
            }
          ],
          "questions": [
            {
              "id": "d2_s2_1",
              "prompt": "その 手帳[てちょう]は だれのですか。",
              "promptId": "Buku catatan saku itu milik siapa?",
              "options": [
                "木村[きむら]さんのです。",
                "鈴木[すずき]さんのです。",
                "高橋[たかはし]さんのです。",
                "あなたのです。"
              ],
              "optionsId": [
                "Milik Bu Kimura.",
                "Milik Pak Suzuki.",
                "Milik Pak Takahashi.",
                "Milik Anda."
              ],
              "answer": 2,
              "quickAnswer": "高橋[たかはし]さんのです (Milik Pak Takahashi) — tertulis di kalimat ke-2.",
              "explain": "Kalimat ke-2 menjawab 「いいえ、ちがいます。その 手帳[てちょう]は 高橋[たかはし]さんのです。」",
              "optionExplains": [
                "Salah: Bu Kimura adalah lawan bicara yang ditanya pemilik buku tersebut.",
                "Salah: Pak Suzuki adalah pemilik kamera.",
                "Benar: Buku catatan saku tersebut adalah milik Pak Takahashi.",
                "Salah: Teks menampik dengan kata ちがいます (bukan)."
              ]
            },
            {
              "id": "d2_s2_2",
              "prompt": "それは 何[なん]の 本[ほん]ですか。",
              "promptId": "Itu buku tentang apa?",
              "options": [
                "英語[えいご]の 本[ほん]です。",
                "コンピューターの 本[ほん]です。",
                "日本語[にほんご]の 本[ほん]です。",
                "カメラの 本[ほん]です。"
              ],
              "optionsId": [
                "Buku bahasa Inggris.",
                "Buku komputer.",
                "Buku bahasa Jepang.",
                "Buku kamera."
              ],
              "answer": 1,
              "quickAnswer": "コンピューターの 本[ほん]です (Buku komputer) — tertulis di kalimat ke-5.",
              "explain": "Meskipun pertanyaannya memilih antara bahasa Inggris atau bahasa Jepang, kalimat ke-5 menegaskan bahwa buku itu adalah buku komputer (コンピューターの本).",
              "optionExplains": [
                "Salah: Kalimat ke-5 menyebut 「英語[えいご]の 本[ほん]じゃ ありません」.",
                "Benar: Buku tersebut adalah buku tentang komputer.",
                "Salah: Bahasa Jepang hanya muncul sebagai pilihan pada pertanyaan di kalimat ke-4.",
                "Salah: Kamera yang disebut di teks adalah benda kamera, bukan buku tentang kamera."
              ]
            },
            {
              "id": "d2_s2_3",
              "prompt": "あの カメラは 木村[きむら]さんのですか。",
              "promptId": "Apakah kamera di sana itu milik Bu Kimura?",
              "options": [
                "はい、木村[きむら]さんのです。",
                "いいえ、高橋[たかはし]さんのです。",
                "はい、そうです。",
                "いいえ、鈴木[すずき]さんのです。"
              ],
              "optionsId": [
                "Ya, milik Bu Kimura.",
                "Bukan, milik Pak Takahashi.",
                "Ya, betul.",
                "Bukan, milik Pak Suzuki."
              ],
              "answer": 3,
              "quickAnswer": "いいえ、鈴木[すずき]さんのです (Bukan, milik Pak Suzuki) — kalimat ke-6.",
              "explain": "Kalimat ke-6 menjawab dengan 「いいえ、そうじゃ ありません。鈴木[すずき]さんの カメラです。」",
              "optionExplains": [
                "Salah: Teks secara tegas menjawab いいえ、そうじゃ ありません.",
                "Salah: Pak Takahashi adalah pemilik buku catatan saku dan kartu nama.",
                "Salah: Jawaban yang benar adalah negatif (いいえ).",
                "Benar: Kamera tersebut adalah milik Pak Suzuki."
              ]
            },
            {
              "id": "d2_s2_4",
              "prompt": "この 名刺[めいし]は だれのですか。",
              "promptId": "Kartu nama ini milik siapa?",
              "options": [
                "高橋[たかはし]さんのです。",
                "木村[きむら]さんのです。",
                "鈴木[すずき]さんのです。",
                "わたしのです。"
              ],
              "optionsId": [
                "Milik Pak Takahashi.",
                "Milik Bu Kimura.",
                "Milik Pak Suzuki.",
                "Milik saya."
              ],
              "answer": 0,
              "quickAnswer": "高橋[たかはし]さんのです (Milik Pak Takahashi) — tertulis di kalimat ke-3.",
              "explain": "Kalimat ke-3 menyatakan 「この 名刺[めいし]も 高橋[たかはし]さんのですか。はい、そうです。」 sehingga pemiliknya adalah Pak Takahashi.",
              "optionExplains": [
                "Benar: Kartu nama itu juga milik Pak Takahashi.",
                "Salah: Tidak disebutkan milik Bu Kimura.",
                "Salah: Pak Suzuki adalah pemilik kamera.",
                "Salah: Pemiliknya adalah Pak Takahashi, bukan pembicara."
              ]
            }
          ]
        },
        {
          "session": 3,
          "label": "Tantangan Gaya Ujian",
          "title": "Catatan Barang Tertinggal di Kantor",
          "grammarFocus": "これ/それ/あれ / この/その/あの / ～か、～か / 何[なん]の～ / だれの～",
          "passage": [
            {
              "jp": "わたしは 森[もり]です。この ノートは わたしの ノートじゃ ありません。",
              "id": "Saya Mori. Buku tulis ini bukan buku tulis milik saya."
            },
            {
              "jp": "林[はやし]さんの ノートですか。いいえ、林[はやし]さんの じゃ ありません。小川[おがわ]さんの ノートです。",
              "id": "Apakah ini buku tulis milik Bu Hayashi? Bukan, bukan milik Bu Hayashi. Ini buku tulis milik Pak Ogawa."
            },
            {
              "jp": "それは 日本語[にほんご]の 新聞[しんぶん]ですか、英語[えいご]の 新聞[しんぶん]ですか。",
              "id": "Apakah itu koran bahasa Jepang atau koran bahasa Inggris?"
            },
            {
              "jp": "英語[えいご]の 新聞[しんぶん]じゃ ありません。インドネシア語[ご]の 新聞[しんぶん]です。",
              "id": "Bukan koran bahasa Inggris. Itu koran bahasa Indonesia."
            },
            {
              "jp": "その 新聞[しんぶん]は リナさんのです。この 辞書[じしょ]も リナさんのですか。",
              "id": "Koran itu milik Rina. Apakah kamus ini juga milik Rina?"
            },
            {
              "jp": "いいえ、ちがいます。この 辞書[じしょ]は わたしのです。日本語[にほんご]の 辞書[じしょ]です。",
              "id": "Bukan, bukan begitu. Kamus ini milik saya. Ini kamus bahasa Jepang."
            },
            {
              "jp": "あの かばんは だれのですか。小川[おがわ]さんのですか。いいえ、林[はやし]さんのです。",
              "id": "Tas yang di sana itu milik siapa? Milik Pak Ogawa? Bukan, itu milik Bu Hayashi."
            },
            {
              "jp": "その ボールペンも 林[はやし]さんのですか。はい、そうです。",
              "id": "Apakah pulpen itu juga milik Bu Hayashi? Ya, betul."
            }
          ],
          "questions": [
            {
              "id": "d2_s3_1",
              "prompt": "この ノートは だれのですか。",
              "promptId": "Buku tulis ini milik siapa?",
              "options": [
                "森[もり]さんのです。",
                "林[はやし]さんのです。",
                "リナさんのです。",
                "小川[おがわ]さんのです。"
              ],
              "optionsId": [
                "Milik Mori.",
                "Milik Bu Hayashi.",
                "Milik Rina.",
                "Milik Pak Ogawa."
              ],
              "answer": 3,
              "quickAnswer": "小川[おがわ]さんのです (Milik Pak Ogawa) — tertulis di kalimat ke-2.",
              "explain": "Kalimat ke-1 dan ke-2 menampik kepemilikan Mori dan Bu Hayashi, lalu menegaskan 「小川[おがわ]さんの ノートです。」",
              "optionExplains": [
                "Salah: Kalimat ke-1 menyatakan bukan milik Mori.",
                "Salah: Kalimat ke-2 menyatakan bukan milik Bu Hayashi.",
                "Salah: Rina adalah pemilik koran, bukan buku tulis.",
                "Benar: Buku tulis tersebut adalah milik Pak Ogawa."
              ]
            },
            {
              "id": "d2_s3_2",
              "prompt": "それは 何[なん]の 新聞[しんぶん]ですか。",
              "promptId": "Itu koran bahasa apa?",
              "options": [
                "日本語[にほんご]の 新聞[しんぶん]です。",
                "英語[えいご]の 新聞[しんぶん]です。",
                "インドネシア語[ご]の 新聞[しんぶん]です。",
                "フランス語[ご]の 新聞[しんぶん]です。"
              ],
              "optionsId": [
                "Koran bahasa Jepang.",
                "Koran bahasa Inggris.",
                "Koran bahasa Indonesia.",
                "Koran bahasa Prancis."
              ],
              "answer": 2,
              "quickAnswer": "インドネシア語[ご]の 新聞[しんぶん]です (Koran bahasa Indonesia) — kalimat ke-4.",
              "explain": "Kalimat ke-4 menyatakan 「英語[えいご]の 新聞[しんぶん]じゃ ありません。インドネシア語[ご]の 新聞[しんぶん]です。」",
              "optionExplains": [
                "Salah: Bahasa Jepang adalah isi kamus milik Mori, bukan koran.",
                "Salah: Teks menegaskan bukan koran bahasa Inggris.",
                "Benar: Koran itu berbahasa Indonesia.",
                "Salah: Bahasa Prancis tidak disebut di bacaan."
              ]
            },
            {
              "id": "d2_s3_3",
              "prompt": "この 辞書[じしょ]は だれの 辞書[じしょ]ですか。",
              "promptId": "Kamus ini kamus milik siapa?",
              "options": [
                "森[もり]さんの 辞書[じしょ]です。",
                "リナさんの 辞書[じしょ]です。",
                "林[はやし]さんの 辞書[じしょ]です。",
                "小川[おがわ]さんの 辞書[じしょ]です。"
              ],
              "optionsId": [
                "Kamus milik Mori.",
                "Kamus milik Rina.",
                "Kamus milik Bu Hayashi.",
                "Kamus milik Pak Ogawa."
              ],
              "answer": 0,
              "quickAnswer": "森[もり]さんの 辞書[じしょ]です (Kamus milik Mori) — わたし = 森[もり].",
              "explain": "Pada kalimat ke-1 penulis adalah 森[もり] (わたし). Di kalimat ke-6 tertulis 「いいえ、ちがいます。この 辞書[じしょ]は わたしのです。」 sehingga kamus itu milik Mori.",
              "optionExplains": [
                "Benar: 「わたし」 merujuk pada Mori di kalimat pertama.",
                "Salah: Teks menampik bahwa kamus itu milik Rina (ちがいます).",
                "Salah: Bu Hayashi adalah pemilik tas dan pulpen.",
                "Salah: Pak Ogawa adalah pemilik buku tulis."
              ]
            },
            {
              "id": "d2_s3_4",
              "prompt": "小川[おがわ]さんの かばんは あれですか。",
              "promptId": "Apakah tas Pak Ogawa yang di sana itu?",
              "options": [
                "はい、小川[おがわ]さんの かばんです。",
                "いいえ、林[はやし]さんの かばんです。",
                "いいえ、森[もり]さんの かばんです。",
                "はい、リナさんの かばんです。"
              ],
              "optionsId": [
                "Ya, tas milik Pak Ogawa.",
                "Bukan, tas milik Bu Hayashi.",
                "Bukan, tas milik Mori.",
                "Ya, tas milik Rina."
              ],
              "answer": 1,
              "quickAnswer": "いいえ、林[はやし]さんの かばんです (Bukan, tas milik Bu Hayashi).",
              "explain": "Kalimat ke-7 menyebut 「あの かばんは だれのですか。小川[おがわ]さんのですか。いいえ、林[はやし]さんのです。」 Jadi tas di sana itu milik Bu Hayashi.",
              "optionExplains": [
                "Salah: Teks secara eksplisit menolak dugaan bahwa tas itu milik Pak Ogawa.",
                "Benar: Tas tersebut milik Bu Hayashi.",
                "Salah: Mori adalah pemilik kamus bahasa Jepang.",
                "Salah: Rina adalah pemilik koran bahasa Indonesia."
              ]
            }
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
      ],
      "extraSessions": [
        {
          "session": 2,
          "label": "Situasi Sehari-hari / Kerja",
          "title": "Panduan Gedung Kantor & Daftar Harga Kantin",
          "grammarFocus": "ここ/そこ/あそこ/こちら / どこ/どちら / ～階[かい] / いくら",
          "passage": [
            {
              "jp": "ここは パワー電気[でんき]の 一階[いっかい]の ロビーです。",
              "id": "Di sini adalah lobi lantai 1 Power Electric."
            },
            {
              "jp": "受付[うけつけ]は こちらです。エレベーターは あちらです。",
              "id": "Resepsionis di sebelah sini. Lift di sebelah sana."
            },
            {
              "jp": "トイレも 一階[いっかい]ですか。いいえ、トイレは 二階[にかい]です。",
              "id": "Apakah toilet juga di lantai 1? Bukan, toilet ada di lantai 2."
            },
            {
              "jp": "事務所[じむしょ]は 三階[さんがい]です。会議室[かいぎしつ]も 三階[さんがい]です。",
              "id": "Kantor administrasi ada di lantai 3. Ruang rapat juga ada di lantai 3."
            },
            {
              "jp": "地下[ちか]一階[いっかい]は 社員[しゃいん]の 食堂[しょくどう]です。",
              "id": "Lantai basement 1 (B1) adalah kantin karyawan."
            },
            {
              "jp": "食堂[しょくどう]の コーヒーは 150円[えん]です。サンドイッチは 380円[えん]です。",
              "id": "Kopi di kantin harganya 150 yen. Sandwich harganya 380 yen."
            },
            {
              "jp": "この カメラは 会社[かいしゃ]の カメラです。日本[にほん]のです。65,000円[えん]です。",
              "id": "Kamera ini adalah kamera perusahaan. Ini buatan Jepang. Harganya 65.000 yen."
            }
          ],
          "questions": [
            {
              "id": "d3_s2_1",
              "prompt": "トイレは 何階[なんがい]ですか。",
              "promptId": "Toilet ada di lantai berapa?",
              "options": [
                "一階[いっかい]です。",
                "二階[にかい]です。",
                "三階[さんがい]です。",
                "地下[ちか]一階[いっかい]です。"
              ],
              "optionsId": [
                "Lantai 1.",
                "Lantai 2.",
                "Lantai 3.",
                "Lantai basement 1 (B1)."
              ],
              "answer": 1,
              "quickAnswer": "二階[にかい]です (Lantai 2) — tertulis di kalimat ke-3.",
              "explain": "Kalimat ke-3 menyatakan 「いいえ、トイレは 二階[にかい]です。」 Jadi toilet tidak berada di lantai 1, melainkan di lantai 2.",
              "optionExplains": [
                "Salah: Di lantai 1 hanya ada lobi, resepsionis, dan akses lift.",
                "Benar: Toilet berada di lantai 2.",
                "Salah: Lantai 3 adalah kantor administrasi dan ruang rapat.",
                "Salah: Lantai B1 adalah kantin karyawan."
              ]
            },
            {
              "id": "d3_s2_2",
              "prompt": "食堂[しょくどう]は どこですか。",
              "promptId": "Kantin ada di mana?",
              "options": [
                "地下[ちか]一階[いっかい]です。",
                "一階[いっかい]です。",
                "二階[にかい]です。",
                "三階[さんがい]です。"
              ],
              "optionsId": [
                "Lantai basement 1 (B1).",
                "Lantai 1.",
                "Lantai 2.",
                "Lantai 3."
              ],
              "answer": 0,
              "quickAnswer": "地下[ちか]一階[いっかい]です (Lantai B1) — tercantum di kalimat ke-5.",
              "explain": "Kalimat ke-5 berbunyi 「地下[ちか]一階[いっかい]は 社員[しゃいん]の 食堂[しょくどう]です。」",
              "optionExplains": [
                "Benar: Kantin karyawan berada di lantai basement 1 (地下一階).",
                "Salah: Lantai 1 adalah lobi dan resepsionis.",
                "Salah: Lantai 2 adalah tempat toilet.",
                "Salah: Lantai 3 adalah kantor administrasi dan ruang rapat."
              ]
            },
            {
              "id": "d3_s2_3",
              "prompt": "サンドイッチは いくらですか。",
              "promptId": "Berapakah harga sandwich?",
              "options": [
                "150円[えん]です。",
                "65,000円[えん]です。",
                "530円[えん]です。",
                "380円[えん]です。"
              ],
              "optionsId": [
                "150 yen.",
                "65.000 yen.",
                "530 yen.",
                "380 yen."
              ],
              "answer": 3,
              "quickAnswer": "380円[えん]です (380 yen) — tercantum di kalimat ke-6.",
              "explain": "Kalimat ke-6 menyebutkan harga kopi 150 yen dan harga sandwich 380 yen (サンドイッチは 380円[えん]です).",
              "optionExplains": [
                "Salah: 150 yen adalah harga kopi.",
                "Salah: 65.000 yen adalah harga kamera perusahaan.",
                "Salah: 530 yen adalah total keduanya, bukan harga sandwich saja.",
                "Benar: Harga sandwich adalah 380 yen."
              ]
            },
            {
              "id": "d3_s2_4",
              "prompt": "会議室[かいぎしつ]は 一階[いっかい]ですか。",
              "promptId": "Apakah ruang rapat ada di lantai 1?",
              "options": [
                "はい、一階[いっかい]です。",
                "いいえ、二階[にかい]です。",
                "いいえ、三階[さんがい]です。",
                "いいえ、地下[ちか]一階[いっかい]です。"
              ],
              "optionsId": [
                "Ya, di lantai 1.",
                "Bukan, di lantai 2.",
                "Bukan, di lantai 3.",
                "Bukan, di lantai B1."
              ],
              "answer": 2,
              "quickAnswer": "いいえ、三階[さんがい]です (Bukan, di lantai 3) — kalimat ke-4.",
              "explain": "Kalimat ke-4 menyatakan 「事務所[じむしょ]は 三階[さんがい]です。会議室[かいぎしつ]も 三階[さんがい]です。」",
              "optionExplains": [
                "Salah: Lantai 1 adalah lobi dan resepsionis.",
                "Salah: Di lantai 2 terdapat toilet.",
                "Benar: Ruang rapat berada di lantai 3 bersama kantor administrasi.",
                "Salah: Di lantai B1 terdapat kantin karyawan."
              ]
            }
          ]
        },
        {
          "session": 3,
          "label": "Tantangan Gaya Ujian",
          "title": "Direktori Pusat Perbelanjaan & Produk Impor",
          "grammarFocus": "ここ/そこ/あそこ / どこ/どちら / いくら / どこの～",
          "passage": [
            {
              "jp": "ここは あおばデパートの 二階[にかい]です。",
              "id": "Di sini adalah lantai 2 Department Store Aoba."
            },
            {
              "jp": "二階[にかい]は 時計[とけい]の うりばじゃ ありません。かばんの うりばです。",
              "id": "Lantai 2 bukan konter jam tangan. Ini adalah konter tas."
            },
            {
              "jp": "この かばんは イタリアのです。32,000円[えん]です。",
              "id": "Tas ini buatan Italia. Harganya 32.000 yen."
            },
            {
              "jp": "時計[とけい]の うりばは 四階[よんかい]です。スイスの 時計[とけい]は 48,000円[えん]です。",
              "id": "Konter jam tangan ada di lantai 4. Jam tangan buatan Swiss harganya 48.000 yen."
            },
            {
              "jp": "日本[にほん]の 時計[とけい]は 19,500円[えん]です。",
              "id": "Jam tangan buatan Jepang harganya 19.500 yen."
            },
            {
              "jp": "くつの うりばは 三階[さんがい]です。この くつは イギリスのです。24,000円[えん]です。",
              "id": "Konter sepatu ada di lantai 3. Sepatu ini buatan Inggris. Harganya 24.000 yen."
            },
            {
              "jp": "一階[いっかい]は ネクタイの うりばです。あちらの ネクタイは フランスのです。7,800円[えん]です。",
              "id": "Lantai 1 adalah konter dasi. Dasi di sebelah sana buatan Prancis. Harganya 7.800 yen."
            },
            {
              "jp": "地下[ちか]一階[いっかい]は コーヒーの うりばです。ブラジルの コーヒーは 1,200円[えん]です。",
              "id": "Lantai basement 1 adalah konter kopi. Kopi buatan Brasil harganya 1.200 yen."
            }
          ],
          "questions": [
            {
              "id": "d3_s3_1",
              "prompt": "ここ（二階[にかい]）は 何[なん]の うりばですか。",
              "promptId": "Di sini (lantai 2) adalah konter apa?",
              "options": [
                "時計[とけい]の うりばです。",
                "くつの うりばです。",
                "ネクタイの うりばです。",
                "かばんの うりばです。"
              ],
              "optionsId": [
                "Konter jam tangan.",
                "Konter sepatu.",
                "Konter dasi.",
                "Konter tas."
              ],
              "answer": 3,
              "quickAnswer": "かばんの うりばです (Konter tas) — tertulis di kalimat ke-2.",
              "explain": "Kalimat ke-1 dan ke-2 menyebut pembicara berada di lantai 2, dan lantai 2 bukanlah konter jam tangan melainkan konter tas (かばんの うりば).",
              "optionExplains": [
                "Salah: Kalimat ke-2 menegaskan lantai 2 bukan konter jam tangan (konternya di lantai 4).",
                "Salah: Konter sepatu berada di lantai 3.",
                "Salah: Konter dasi berada di lantai 1.",
                "Benar: Lantai 2 adalah konter tas."
              ]
            },
            {
              "id": "d3_s3_2",
              "prompt": "日本[にほん]の 時計[とけい]は いくらですか。",
              "promptId": "Berapakah harga jam tangan buatan Jepang?",
              "options": [
                "48,000円[えん]です。",
                "19,500円[えん]です。",
                "32,000円[えん]です。",
                "24,000円[えん]です。"
              ],
              "optionsId": [
                "48.000 yen.",
                "19.500 yen.",
                "32.000 yen.",
                "24.000 yen."
              ],
              "answer": 1,
              "quickAnswer": "19,500円[えん]です (19.500 yen) — tertulis di kalimat ke-5.",
              "explain": "Kalimat ke-4 menyebut jam tangan Swiss (48.000 yen), sedangkan kalimat ke-5 menyebut jam tangan Jepang (19.500 yen).",
              "optionExplains": [
                "Salah: 48.000 yen adalah harga jam tangan buatan Swiss.",
                "Benar: Jam tangan buatan Jepang berharga 19.500 yen.",
                "Salah: 32.000 yen adalah harga tas buatan Italia.",
                "Salah: 24.000 yen adalah harga sepatu buatan Inggris."
              ]
            },
            {
              "id": "d3_s3_3",
              "prompt": "くつの うりばは 何階[なんがい]ですか。",
              "promptId": "Konter sepatu ada di lantai berapa?",
              "options": [
                "一階[いっかい]です。",
                "二階[にかい]です。",
                "三階[さんがい]です。",
                "四階[よんかい]です。"
              ],
              "optionsId": [
                "Lantai 1.",
                "Lantai 2.",
                "Lantai 3.",
                "Lantai 4."
              ],
              "answer": 2,
              "quickAnswer": "三階[さんがい]です (Lantai 3) — tertulis di kalimat ke-6.",
              "explain": "Kalimat ke-6 menyatakan 「くつの うりばは 三階[さんがい]です。」",
              "optionExplains": [
                "Salah: Lantai 1 adalah konter dasi.",
                "Salah: Lantai 2 adalah konter tas.",
                "Benar: Konter sepatu berada di lantai 3.",
                "Salah: Lantai 4 adalah konter jam tangan."
              ]
            },
            {
              "id": "d3_s3_4",
              "prompt": "スイスの 時計[とけい]の うりばは どこですか。",
              "promptId": "Di mana konter jam tangan buatan Swiss?",
              "options": [
                "四階[よんかい]です。",
                "三階[さんがい]です。",
                "二階[にかい]です。",
                "地下[ちか]一階[いっかい]です。"
              ],
              "optionsId": [
                "Lantai 4.",
                "Lantai 3.",
                "Lantai 2.",
                "Lantai basement 1 (B1)."
              ],
              "answer": 0,
              "quickAnswer": "四階[よんかい]です (Lantai 4) — tertulis di kalimat ke-4.",
              "explain": "Kalimat ke-4 menyatakan 「時計[とけい]の うりばは 四階[よんかい]です。スイスの 時計[とけい]は 48,000円[えん]です。」",
              "optionExplains": [
                "Benar: Konter jam tangan (termasuk buatan Swiss) ada di lantai 4.",
                "Salah: Lantai 3 adalah konter sepatu.",
                "Salah: Lantai 2 adalah konter tas.",
                "Salah: Lantai B1 adalah konter kopi."
              ]
            }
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
      ],
      "extraSessions": [
        {
          "session": 2,
          "label": "Situasi Sehari-hari / Kerja",
          "title": "Pengumuman Jam Buka Perpustakaan & Jadwal Kerja",
          "grammarFocus": "～時[じ]～分[ふん] / ～曜日[ようび] / から～まで / ます・ません・ました・ませんでした",
          "passage": [
            {
              "jp": "ここは さくら図書館[としょかん]です。",
              "id": "Di sini adalah Perpustakaan Sakura."
            },
            {
              "jp": "火曜日[かようび]から 日曜日[にちようび]まで 午前[ごぜん] 9時[じ]半[はん]から 午後[ごご] 8時[じ]までです。",
              "id": "Dari hari Selasa sampai Minggu buka dari pukul 9:30 pagi sampai pukul 8:00 malam."
            },
            {
              "jp": "月曜日[げつようび]は 休[やす]みです。日曜日[にちようび]は 午後[ごご] 5時[じ]に 終[お]わります。",
              "id": "Hari Senin libur. Hari Minggu tutup (selesai) pada pukul 5:00 sore."
            },
            {
              "jp": "わたしは あきらです。図書館[としょかん]の 社員[しゃいん]です。毎朝[まいあさ] 8時[じ]45分[ふん]から 働[はたら]きます。",
              "id": "Saya Akira. Saya karyawan perpustakaan. Setiap pagi saya bekerja mulai pukul 8:45."
            },
            {
              "jp": "昼休[ひるやす]みは 午後[ごご] 12時[じ]半[はん]から 1時[じ]半[はん]までです。",
              "id": "Istirahat siang dari pukul 12:30 siang sampai pukul 1:30 siang."
            },
            {
              "jp": "きのうは 日曜日[にちようび]でした。わたしは 働[はたら]きませんでした。",
              "id": "Kemarin hari Minggu. Saya tidak bekerja."
            },
            {
              "jp": "きょうの 会議[かいぎ]は 午後[ごご] 2時[じ]15分[ふん]から 3時[じ]45分[ふん]までです。",
              "id": "Rapat hari ini dari pukul 2:15 siang sampai pukul 3:45 sore."
            }
          ],
          "questions": [
            {
              "id": "d4_s2_1",
              "prompt": "さくら図書館[としょかん]の 休[やす]みは 何曜日[なんようび]ですか。",
              "promptId": "Hari libur Perpustakaan Sakura hari apa?",
              "options": [
                "日曜日[にちようび]です。",
                "火曜日[かようび]です。",
                "月曜日[げつようび]です。",
                "土曜日[どようび]です。"
              ],
              "optionsId": [
                "Hari Minggu.",
                "Hari Selasa.",
                "Hari Senin.",
                "Hari Sabtu."
              ],
              "answer": 2,
              "quickAnswer": "月曜日[げつようび]です (Hari Senin) — tertulis di kalimat ke-3.",
              "explain": "Kalimat ke-3 menyatakan 「月曜日[げつようび]は 休[やす]みです。」 sehingga hari libur perpustakaan adalah hari Senin.",
              "optionExplains": [
                "Salah: Pada hari Minggu perpustakaan tetap buka hingga pukul 5:00 sore.",
                "Salah: Hari Selasa perpustakaan buka mulai pukul 9:30 pagi.",
                "Benar: Hari Senin adalah hari libur Perpustakaan Sakura.",
                "Salah: Hari Sabtu termasuk hari buka (Selasa–Minggu)."
              ]
            },
            {
              "id": "d4_s2_2",
              "prompt": "日曜日[にちようび]は 何時[なんじ]に 終[お]わりますか。",
              "promptId": "Pada hari Minggu perpustakaan tutup pukul berapa?",
              "options": [
                "午後[ごご] 5時[じ]に 終[お]わります。",
                "午後[ごご] 8時[じ]に 終[お]わります。",
                "午前[ごぜん] 9時[じ]半[はん]に 終[お]わります。",
                "午後[ごご] 3時[じ]45分[ふん]に 終[お]わります。"
              ],
              "optionsId": [
                "Tutup pukul 5:00 sore.",
                "Tutup pukul 8:00 malam.",
                "Tutup pukul 9:30 pagi.",
                "Tutup pukul 3:45 sore."
              ],
              "answer": 0,
              "quickAnswer": "午後[ごご] 5時[じ]に 終[お]わります (Tutup pukul 5:00 sore) — kalimat ke-3.",
              "explain": "Meskipun di kalimat ke-2 tertulis buka sampai pukul 8 malam, kalimat ke-3 memberi pengecualian khusus hari Minggu: 「日曜日[にちようび]は 午後[ごご] 5時[じ]に 終[お]わります。」",
              "optionExplains": [
                "Benar: Khusus hari Minggu, perpustakaan selesai/tutup pukul 5:00 sore.",
                "Salah: Pukul 8:00 malam adalah jam tutup hari biasa (Selasa–Sabtu).",
                "Salah: Pukul 9:30 pagi adalah jam buka perpustakaan.",
                "Salah: Pukul 3:45 sore adalah jam selesai rapat hari ini."
              ]
            },
            {
              "id": "d4_s2_3",
              "prompt": "昼休[ひるやす]みは 何時[なんじ]から 何時[なんじ]までですか。",
              "promptId": "Istirahat siang dari pukul berapa sampai pukul berapa?",
              "options": [
                "午前[ごぜん] 8時[じ]45分[ふん]から 9時[じ]半[はん]までです。",
                "午後[ごご] 12時[じ]から 1時[じ]までです。",
                "午後[ごご] 2時[じ]15分[ふん]から 3時[じ]45分[ふん]までです。",
                "午後[ごご] 12時[じ]半[はん]から 1時[じ]半[はん]までです。"
              ],
              "optionsId": [
                "Dari 8:45 pagi sampai 9:30 pagi.",
                "Dari 12:00 siang sampai 1:00 siang.",
                "Dari 2:15 siang sampai 3:45 sore.",
                "Dari 12:30 siang sampai 1:30 siang."
              ],
              "answer": 3,
              "quickAnswer": "午後[ごご] 12時[じ]半[はん]から 1時[じ]半[はん]までです (Pukul 12:30–1:30 siang).",
              "explain": "Kalimat ke-5 menyebutkan 「昼休[ひるやす]みは 午後[ごご] 12時[じ]半[はん]から 1時[じ]半[はん]までです。」",
              "optionExplains": [
                "Salah: 8:45 pagi adalah jam mulai bekerja Akira, dan 9:30 adalah jam buka perpustakaan.",
                "Salah: Di teks tertulis 半 (setengah), bukan tepat pukul 12:00–1:00.",
                "Salah: Pukul 2:15–3:45 sore adalah jadwal rapat hari ini.",
                "Benar: Istirahat siang berlangsung pukul 12:30 sampai 1:30 siang."
              ]
            },
            {
              "id": "d4_s2_4",
              "prompt": "きのう、あきらさんは 働[はたら]きましたか。",
              "promptId": "Kemarin, apakah Akira bekerja?",
              "options": [
                "はい、午前[ごぜん] 8時[じ]45分[ふん]から 働[はたら]きました。",
                "いいえ、働[はたら]きませんでした。",
                "はい、午後[ごご] 5時[じ]まで 働[はたら]きました。",
                "いいえ、月曜日[げつようび]に 働[はたら]きました。"
              ],
              "optionsId": [
                "Ya, ia bekerja mulai pukul 8:45 pagi.",
                "Tidak, ia tidak bekerja.",
                "Ya, ia bekerja sampai pukul 5:00 sore.",
                "Tidak, ia bekerja pada hari Senin."
              ],
              "answer": 1,
              "quickAnswer": "いいえ、働[はたら]きませんでした (Tidak, ia tidak bekerja) — kalimat ke-6.",
              "explain": "Kalimat ke-6 menyatakan 「きのうは 日曜日[にちようび]でした。わたしは 働[はたら]きませんでした。」",
              "optionExplains": [
                "Salah: Pukul 8:45 pagi adalah jadwal masuk kerja hariannya, bukan kejadian kemarin.",
                "Benar: Kemarin hari Minggu dan Akira tidak bekerja.",
                "Salah: Akira tidak bekerja kemarin.",
                "Salah: Hari Senin justru hari libur perpustakaan."
              ]
            }
          ]
        },
        {
          "session": 3,
          "label": "Tantangan Gaya Ujian",
          "title": "Jadwal Ujian, Belajar, & Istirahat Kaito",
          "grammarFocus": "～時[じ]～分[ふん] / から～まで / ます・ません・ました・ませんでした / に / と",
          "passage": [
            {
              "jp": "わたしは カイトです。毎朝[まいあさ] 6時[じ]10分[ぷん]に 起[お]きます。",
              "id": "Saya Kaito. Setiap pagi saya bangun pukul 6:10."
            },
            {
              "jp": "月曜日[げつようび]と 水曜日[すいようび]と 金曜日[きんようび]は 午前[ごぜん] 9時[じ]から 午後[ごご] 3時[じ]まで 勉強[べんきょう]します。",
              "id": "Hari Senin, Rabu, dan Jumat saya belajar dari pukul 9:00 pagi sampai pukul 3:00 sore."
            },
            {
              "jp": "火曜日[かようび]と 木曜日[もくようび]は 午後[ごご] 1時[じ]から 6時[じ]まで 働[はたら]きます。",
              "id": "Hari Selasa dan Kamis saya bekerja dari pukul 1:00 siang sampai pukul 6:00 sore."
            },
            {
              "jp": "今朝[けさ]は 7時[じ]に 起[お]きました。6時[じ]10分[ぷん]じゃ ありませんでした。",
              "id": "Tadi pagi saya bangun pukul 7:00. Bukan pukul 6:10."
            },
            {
              "jp": "おとといは 火曜日[かようび]でした。でも、会社[かいしゃ]は 休[やす]みでした。働[はたら]きませんでした。",
              "id": "Dua hari yang lalu adalah hari Selasa. Tetapi, kantor libur. Saya tidak bekerja."
            },
            {
              "jp": "きょうは 木曜日[もくようび]です。試験[しけん]は 午前[ごぜん] 10時[じ]半[はん]から 11時[じ]45分[ふん]までです。",
              "id": "Hari ini hari Kamis. Ujiannya dari pukul 10:30 pagi sampai pukul 11:45."
            },
            {
              "jp": "あしたの 映画[えいが]は 午後[ごご] 5時[じ]から 7時[じ]15分[ふん]までです。",
              "id": "Film besok dari pukul 5:00 sore sampai pukul 7:15 malam."
            },
            {
              "jp": "毎晩[まいばん] 11時[じ]半[はん]に 寝[ね]ます。でも、きのうの 晩[ばん]は 12時[じ]に 寝[ね]ました。",
              "id": "Setiap malam saya tidur pukul 11:30. Tetapi, tadi malam saya tidur pukul 12:00."
            }
          ],
          "questions": [
            {
              "id": "d4_s3_1",
              "prompt": "今朝[けさ]、カイトさんは 何時[なんじ]に 起[お]きましたか。",
              "promptId": "Tadi pagi, Kaito bangun pukul berapa?",
              "options": [
                "6時[じ]10分[ぷん]に 起[お]きました。",
                "7時[じ]に 起[お]きました。",
                "9時[じ]に 起[お]きました。",
                "10時[じ]半[はん]に 起[お]きました。"
              ],
              "optionsId": [
                "Bangun pukul 6:10.",
                "Bangun pukul 7:00.",
                "Bangun pukul 9:00.",
                "Bangun pukul 10:30."
              ],
              "answer": 1,
              "quickAnswer": "7時[じ]に 起[お]きました (Bangun pukul 7:00) — tertulis di kalimat ke-4.",
              "explain": "Meskipun setiap pagi (毎朝) bangun pukul 6:10, kalimat ke-4 menegaskan khusus tadi pagi (今朝) ia bangun pukul 7:00.",
              "optionExplains": [
                "Salah: Pukul 6:10 adalah kebiasaan setiap pagi (毎朝), dan teks menampik 6時10分じゃ ありませんでした.",
                "Benar: Tadi pagi Kaito bangun pukul 7:00.",
                "Salah: Pukul 9:00 adalah jam mulai belajar pada hari Senin/Rabu/Jumat.",
                "Salah: Pukul 10:30 adalah jam mulai ujian hari ini."
              ]
            },
            {
              "id": "d4_s3_2",
              "prompt": "おととい、カイトさんは 働[はたら]きましたか。",
              "promptId": "Dua hari yang lalu, apakah Kaito bekerja?",
              "options": [
                "はい、午後[ごご] 1時[じ]から 6時[じ]まで 働[はたら]きました。",
                "はい、午前[ごぜん] 9時[じ]から 午後[ごご] 3時[じ]まで 働[はたら]きました。",
                "いいえ、勉強[べんきょう]しました。",
                "いいえ、休[やす]みでした。働[はたら]きませんでした。"
              ],
              "optionsId": [
                "Ya, ia bekerja dari pukul 1:00 siang sampai pukul 6:00 sore.",
                "Ya, ia bekerja dari pukul 9:00 pagi sampai pukul 3:00 sore.",
                "Tidak, ia belajar.",
                "Tidak, kantor libur. Ia tidak bekerja."
              ],
              "answer": 3,
              "quickAnswer": "いいえ、休[やす]みでした。働[はたら]きませんでした (Tidak, libur; ia tidak bekerja).",
              "explain": "Kalimat ke-3 menyebut Selasa adalah hari kerja, tetapi kalimat ke-5 menyatakan pengecualian untuk dua hari lalu (おととい): kantor libur sehingga ia tidak bekerja.",
              "optionExplains": [
                "Salah: Itu jadwal kerja biasanya di hari Selasa/Kamis, bukan kenyataan dua hari lalu.",
                "Salah: Pukul 9:00–3:00 adalah jadwal belajar hari Senin/Rabu/Jumat.",
                "Salah: Teks tidak menyebut ia belajar pada hari itu.",
                "Benar: Dua hari lalu kantor libur dan ia tidak bekerja."
              ]
            },
            {
              "id": "d4_s3_3",
              "prompt": "きょうの 試験[しけん]は 何時[なんじ]に 終[お]わりますか。",
              "promptId": "Ujian hari ini selesai pukul berapa?",
              "options": [
                "午前[ごぜん] 11時[じ]45分[ふん]に 終[お]わります。",
                "午前[ごぜん] 10時[じ]半[はん]に 終[お]わります。",
                "午後[ごご] 3時[じ]に 終[お]わります。",
                "午後[ごご] 7時[じ]15分[ふん]に 終[お]わります。"
              ],
              "optionsId": [
                "Selesai pukul 11:45 pagi.",
                "Selesai pukul 10:30 pagi.",
                "Selesai pukul 3:00 sore.",
                "Selesai pukul 7:15 malam."
              ],
              "answer": 0,
              "quickAnswer": "午前[ごぜん] 11時[じ]45分[ふん]に 終[お]わります (Selesai pukul 11:45 pagi).",
              "explain": "Kalimat ke-6 menyatakan ujian hari ini dari pukul 10:30 pagi sampai pukul 11:45 (11時[じ]45分[ふん]までです). Jadi selesainya pukul 11:45.",
              "optionExplains": [
                "Benar: Ujian berakhir pada pukul 11:45 pagi.",
                "Salah: Pukul 10:30 pagi adalah jam mulai ujian.",
                "Salah: Pukul 3:00 sore adalah jam selesai belajar hari Senin/Rabu/Jumat.",
                "Salah: Pukul 7:15 malam adalah jam selesai film besok."
              ]
            },
            {
              "id": "d4_s3_4",
              "prompt": "きのうの 晩[ばん]、カイトさんは 何時[なんじ]に 寝[ね]ましたか。",
              "promptId": "Tadi malam, Kaito tidur pukul berapa?",
              "options": [
                "11時[じ]半[はん]に 寝[ね]ました。",
                "11時[じ]に 寝[ね]ました。",
                "12時[じ]に 寝[ね]ました。",
                "7時[じ]15分[ふん]に 寝[ね]ました。"
              ],
              "optionsId": [
                "Tidur pukul 11:30.",
                "Tidur pukul 11:00.",
                "Tidur pukul 12:00.",
                "Tidur pukul 7:15."
              ],
              "answer": 2,
              "quickAnswer": "12時[じ]に 寝[ね]ました (Tidur pukul 12:00) — tertulis di kalimat ke-8.",
              "explain": "Kalimat ke-8 membedakan kebiasaan (毎晩 11時半) dan kenyataan tadi malam: 「でも、きのうの 晩[ばん]は 12時[じ]に 寝[ね]ました。」",
              "optionExplains": [
                "Salah: Pukul 11:30 adalah jam tidur biasanya (毎晩), bukan tadi malam.",
                "Salah: Pukul 11:00 tidak tercantum di teks.",
                "Benar: Tadi malam Kaito tidur pukul 12:00.",
                "Salah: Pukul 7:15 adalah jam selesai film besok."
              ]
            }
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
      ],
      "extraSessions": [
        {
          "session": 2,
          "label": "Situasi Sehari-hari / Kerja",
          "title": "Memo Perjalanan Dinas & Kedatangan Teman",
          "grammarFocus": "へ 行[い]きます・来[き]ます・帰[かえ]ります / で (transportasi) / と (bersama) / ～月[がつ]～日[にち]",
          "passage": [
            {
              "jp": "わたしは 山本[やまもと]です。来週[らいしゅう]の 月曜日[げつようび]（5月[がつ]12日[にち]）に 会社[かいしゃ]の 人[ひと]と 大阪[おおさか]へ 行[い]きます。",
              "id": "Saya Yamamoto. Hari Senin minggu depan (12 Mei) saya pergi ke Osaka bersama rekan kantor."
            },
            {
              "jp": "大阪[おおさか]へ 飛行機[ひこうき]で 行[い]きますか。いいえ、新幹線[しんかんせん]で 行[い]きます。",
              "id": "Apakah pergi ke Osaka naik pesawat? Tidak, saya pergi naik Shinkansen."
            },
            {
              "jp": "5月[がつ]十四日[じゅうよっか]に 東京[とうきょう]へ 帰[かえ]ります。ひとりじゃ ありません。会社[かいしゃ]の 人[ひと]と 帰[かえ]ります。",
              "id": "Pada tanggal 14 Mei saya pulang ke Tokyo. Tidak sendirian. Saya pulang bersama rekan kantor."
            },
            {
              "jp": "わたしは 毎日[まいにち] 地下鉄[ちかてつ]で 会社[かいしゃ]へ 行[い]きます。うちから 駅[えき]まで 歩[ある]いて 行[い]きます。",
              "id": "Setiap hari saya pergi ke kantor naik kereta bawah tanah. Dari rumah ke stasiun saya pergi dengan berjalan kaki."
            },
            {
              "jp": "先週[せんしゅう]の 金曜日[きんようび]は タクシーで 会社[かいしゃ]へ 行[い]きました。",
              "id": "Hari Jumat minggu lalu saya pergi ke kantor naik taksi."
            },
            {
              "jp": "6月[がつ]二十日[はつか]に 友達[ともだち]の アンナさんは インドネシアから 日本[にほん]へ 来[き]ます。",
              "id": "Pada tanggal 20 Juni teman saya, Anna, datang dari Indonesia ke Jepang."
            },
            {
              "jp": "アンナさんの 誕生日[たんじょうび]は 6月[がつ]22日[にち]です。22日[にち]に わたしは アンナさんと デパートへ 行[い]きます。",
              "id": "Ulang tahun Anna tanggal 22 Juni. Pada tanggal 22 saya pergi ke department store bersama Anna."
            }
          ],
          "questions": [
            {
              "id": "d5_s2_1",
              "prompt": "山本[やまもと]さんは 何[なん]で 大阪[おおさか]へ 行[い]きますか。",
              "promptId": "Yamamoto pergi ke Osaka naik apa?",
              "options": [
                "飛行機[ひこうき]で 行[い]きます。",
                "地下鉄[ちかてつ]で 行[い]きます。",
                "新幹線[しんかんせん]で 行[い]きます。",
                "タクシーで 行[い]きます。"
              ],
              "optionsId": [
                "Pergi naik pesawat.",
                "Pergi naik kereta bawah tanah.",
                "Pergi naik Shinkansen.",
                "Pergi naik taksi."
              ],
              "answer": 2,
              "quickAnswer": "新幹線[しんかんせん]で 行[い]きます (Pergi naik Shinkansen) — kalimat ke-2.",
              "explain": "Kalimat ke-2 menjawab 「大阪[おおさか]へ 飛行機[ひこうき]で 行[い]きますか。いいえ、新幹線[しんかんせん]で 行[い]きます。」",
              "optionExplains": [
                "Salah: Teks menegaskan tidak naik pesawat (いいえ).",
                "Salah: Kereta bawah tanah adalah transportasi hariannya ke kantor.",
                "Benar: Yamamoto pergi ke Osaka naik Shinkansen.",
                "Salah: Taksi dipakai pada hari Jumat minggu lalu ke kantor."
              ]
            },
            {
              "id": "d5_s2_2",
              "prompt": "山本[やまもと]さんは だれと 東京[とうきょう]へ 帰[かえ]りますか。",
              "promptId": "Yamamoto pulang ke Tokyo bersama siapa?",
              "options": [
                "会社[かいしゃ]の 人[ひと]と 帰[かえ]ります。",
                "ひとりで 帰[かえ]ります。",
                "友達[ともだち]と 帰[かえ]ります。",
                "家族[かぞく]と 帰[かえ]ります。"
              ],
              "optionsId": [
                "Pulang bersama rekan kantor.",
                "Pulang sendirian.",
                "Pulang bersama teman.",
                "Pulang bersama keluarga."
              ],
              "answer": 0,
              "quickAnswer": "会社[かいしゃ]の 人[ひと]と 帰[かえ]ります (Pulang bersama rekan kantor).",
              "explain": "Kalimat ke-3 menyatakan 「ひとりじゃ ありません。会社[かいしゃ]の 人[ひと]と 帰[かえ]ります。」",
              "optionExplains": [
                "Benar: Ia pulang ke Tokyo bersama rekan kantor.",
                "Salah: Teks menegaskan bukan sendirian (ひとりじゃ ありません).",
                "Salah: Teman (Anna) baru datang pada tanggal 20 Juni.",
                "Salah: Keluarga tidak disebutkan dalam bacaan."
              ]
            },
            {
              "id": "d5_s2_3",
              "prompt": "山本[やまもと]さんは うちから 駅[えき]まで 何[なん]で 行[い]きますか。",
              "promptId": "Yamamoto pergi dari rumah ke stasiun dengan apa?",
              "options": [
                "自転車[じてんしゃ]で 行[い]きます。",
                "バスで 行[い]きます。",
                "タクシーで 行[い]きます。",
                "歩[ある]いて 行[い]きます。"
              ],
              "optionsId": [
                "Pergi naik sepeda.",
                "Pergi naik bus.",
                "Pergi naik taksi.",
                "Pergi dengan berjalan kaki."
              ],
              "answer": 3,
              "quickAnswer": "歩[ある]いて 行[い]きます (Pergi dengan berjalan kaki) — kalimat ke-4.",
              "explain": "Kalimat ke-4 membedakan rute: dari rumah ke stasiun berjalan kaki (歩[ある]いて 行[い]きます), lalu ke kantor naik kereta bawah tanah.",
              "optionExplains": [
                "Salah: Sepeda tidak disebutkan dalam bacaan.",
                "Salah: Bus tidak disebutkan dalam bacaan.",
                "Salah: Taksi dipakai Jumat minggu lalu ke kantor, bukan dari rumah ke stasiun setiap hari.",
                "Benar: Dari rumah ke stasiun ia berjalan kaki."
              ]
            },
            {
              "id": "d5_s2_4",
              "prompt": "アンナさんは いつ 日本[にほん]へ 来[き]ますか。",
              "promptId": "Kapan Anna datang ke Jepang?",
              "options": [
                "5月[がつ]十四日[じゅうよっか]です。",
                "6月[がつ]二十日[はつか]です。",
                "6月[がつ]22日[にち]です。",
                "5月[がつ]12日[にち]です。"
              ],
              "optionsId": [
                "Tanggal 14 Mei.",
                "Tanggal 20 Juni.",
                "Tanggal 22 Juni.",
                "Tanggal 12 Mei."
              ],
              "answer": 1,
              "quickAnswer": "6月[がつ]二十日[はつか]です (Tanggal 20 Juni) — kalimat ke-6.",
              "explain": "Kalimat ke-6 menyatakan 「6月[がつ]二十日[はつか]に 友達[ともだち]の アンナさんは インドネシアから 日本[にほん]へ 来[き]ます。」 Tanggal 22 Juni adalah hari ulang tahun Anna.",
              "optionExplains": [
                "Salah: Tanggal 14 Mei adalah tanggal kepulangan Yamamoto ke Tokyo.",
                "Benar: Anna tiba di Jepang pada tanggal 20 Juni.",
                "Salah: Tanggal 22 Juni adalah ulang tahun Anna.",
                "Salah: Tanggal 12 Mei adalah jadwal keberangkatan ke Osaka."
              ]
            }
          ]
        },
        {
          "session": 3,
          "label": "Tantangan Gaya Ujian",
          "title": "Catatan Perjalanan Akhir Pekan & Rencana Tahun Depan",
          "grammarFocus": "へ 行[い]きます・来[き]ます・帰[かえ]ります / で / と / どこへも～ません / いつ",
          "passage": [
            {
              "jp": "わたしは ミラーです。去年[きょねん]の 10月[がつ]五日[いつか]に アメリカから 日本[にほん]へ 来[き]ました。",
              "id": "Saya Miller. Pada tanggal 5 Oktober tahun lalu saya datang dari Amerika ke Jepang."
            },
            {
              "jp": "先週[せんしゅう]の 土曜日[どようび]、わたしは 友達[ともだち]と 神戸[こうべ]へ 行[い]きました。",
              "id": "Hari Sabtu minggu lalu, saya pergi ke Kobe bersama teman."
            },
            {
              "jp": "電車[でんしゃ]で 行[い]きました。新幹線[しんかんせん]じゃ ありませんでした。急行[きゅうこう]の 電車[でんしゃ]でした。",
              "id": "Saya pergi naik kereta. Bukan naik Shinkansen. Keretanya kereta ekspres."
            },
            {
              "jp": "日曜日[にちようび]は どこへも 行[い]きませんでした。午前[ごぜん] 10時[じ]に 起[お]きました。",
              "id": "Hari Minggu saya tidak pergi ke mana pun. Saya bangun pukul 10:00 pagi."
            },
            {
              "jp": "来月[らいげつ]の 7月[がつ]15日[にち]に わたしは ひとりで 九州[きゅうしゅう]へ 行[い]きます。",
              "id": "Pada tanggal 15 Juli bulan depan saya pergi ke Kyushu sendirian."
            },
            {
              "jp": "大阪[おおさか]から 船[ふね]で 行[い]きます。7月[がつ]19日[にち]に 飛行機[ひこうき]で 大阪[おおさか]へ 帰[かえ]ります。",
              "id": "Dari Osaka saya pergi naik kapal laut. Pada tanggal 19 Juli saya pulang ke Osaka naik pesawat."
            },
            {
              "jp": "来年[らいねん]の 4月[がつ]に わたしの 家族[かぞく]は アメリカから 日本[にほん]へ 来[き]ます。",
              "id": "Pada bulan April tahun depan keluarga saya datang dari Amerika ke Jepang."
            },
            {
              "jp": "きょうは 5時[じ]に 自転車[じてんしゃ]で うちへ 帰[かえ]ります。",
              "id": "Hari ini saya pulang ke rumah naik sepeda pukul 5:00."
            }
          ],
          "questions": [
            {
              "id": "d5_s3_1",
              "prompt": "先週[せんしゅう]の 土曜日[どようび]、ミラーさんは 何[なん]で 神戸[こうべ]へ 行[い]きましたか。",
              "promptId": "Hari Sabtu minggu lalu, Miller pergi ke Kobe naik apa?",
              "options": [
                "新幹線[しんかんせん]で 行[い]きました。",
                "船[ふね]で 行[い]きました。",
                "バスで 行[い]きました。",
                "急行[きゅうこう]の 電車[でんしゃ]で 行[い]きました。"
              ],
              "optionsId": [
                "Pergi naik Shinkansen.",
                "Pergi naik kapal laut.",
                "Pergi naik bus.",
                "Pergi naik kereta ekspres."
              ],
              "answer": 3,
              "quickAnswer": "急行[きゅうこう]の 電車[でんしゃ]で 行[い]きました (Pergi naik kereta ekspres).",
              "explain": "Kalimat ke-3 menyatakan 「電車[でんしゃ]で 行[い]きました。新幹線[しんかんせん]じゃ ありませんでした。急行[きゅうこう]の 電車[でんしゃ]でした。」",
              "optionExplains": [
                "Salah: Teks secara tegas menampik Shinkansen (新幹線じゃ ありませんでした).",
                "Salah: Kapal laut dipakai bulan depan untuk pergi ke Kyushu.",
                "Salah: Bus tidak disebutkan dalam bacaan.",
                "Benar: Ia pergi ke Kobe naik kereta ekspres."
              ]
            },
            {
              "id": "d5_s3_2",
              "prompt": "ミラーさんは だれと 九州[きゅうしゅう]へ 行[い]きますか。",
              "promptId": "Miller pergi ke Kyushu bersama siapa?",
              "options": [
                "友達[ともだち]と 行[い]きます。",
                "ひとりで 行[い]きます。",
                "家族[かぞく]と 行[い]きます。",
                "会社[かいしゃ]の 人[ひと]と 行[い]きます。"
              ],
              "optionsId": [
                "Pergi bersama teman.",
                "Pergi sendirian.",
                "Pergi bersama keluarga.",
                "Pergi bersama rekan kantor."
              ],
              "answer": 1,
              "quickAnswer": "ひとりで 行[い]きます (Pergi sendirian) — tertulis di kalimat ke-5.",
              "explain": "Kalimat ke-5 menyatakan 「わたしは ひとりで 九州[きゅうしゅう]へ 行[い]きます。」 Bersama teman adalah saat ke Kobe minggu lalu.",
              "optionExplains": [
                "Salah: Bersama teman adalah perjalanan ke Kobe Sabtu minggu lalu.",
                "Benar: Miller pergi ke Kyushu sendirian.",
                "Salah: Keluarga baru akan datang ke Jepang tahun depan.",
                "Salah: Rekan kantor tidak disebutkan dalam bacaan."
              ]
            },
            {
              "id": "d5_s3_3",
              "prompt": "ミラーさんは いつ 九州[きゅうしゅう]から 大阪[おおさか]へ 帰[かえ]りますか。",
              "promptId": "Kapan Miller pulang dari Kyushu ke Osaka?",
              "options": [
                "7月[がつ]19日[にち]に 帰[かえ]ります。",
                "7月[がつ]15日[にち]に 帰[かえ]ります。",
                "10月[がつ]五日[いつか]に 帰[かえ]ります。",
                "来年[らいねん]の 4月[がつ]に 帰[かえ]ります。"
              ],
              "optionsId": [
                "Pulang pada tanggal 19 Juli.",
                "Pulang pada tanggal 15 Juli.",
                "Pulang pada tanggal 5 Oktober.",
                "Pulang pada bulan April tahun depan."
              ],
              "answer": 0,
              "quickAnswer": "7月[がつ]19日[にち]に 帰[かえ]ります (Pulang tanggal 19 Juli) — kalimat ke-6.",
              "explain": "Kalimat ke-5 dan ke-6 membedakan tanggal berangkat (15 Juli ke Kyushu) dan tanggal pulang (19 Juli ke Osaka).",
              "optionExplains": [
                "Benar: Miller pulang ke Osaka pada tanggal 19 Juli naik pesawat.",
                "Salah: Tanggal 15 Juli adalah tanggal keberangkatan ke Kyushu.",
                "Salah: Tanggal 5 Oktober tahun lalu adalah kedatangan Miller ke Jepang.",
                "Salah: Bulan April tahun depan adalah kedatangan keluarga Miller ke Jepang."
              ]
            },
            {
              "id": "d5_s3_4",
              "prompt": "ミラーさんの 家族[かぞく]は いつ 日本[にほん]へ 来[き]ますか。",
              "promptId": "Kapan keluarga Miller datang ke Jepang?",
              "options": [
                "去年[きょねん]の 10月[がつ]五日[いつか]です。",
                "来月[らいげつ]の 7月[がつ]15日[にち]です。",
                "来年[らいねん]の 4月[がつ]です。",
                "先週[せんしゅう]の 土曜日[どようび]です。"
              ],
              "optionsId": [
                "Tanggal 5 Oktober tahun lalu.",
                "Tanggal 15 Juli bulan depan.",
                "Bulan April tahun depan.",
                "Hari Sabtu minggu lalu."
              ],
              "answer": 2,
              "quickAnswer": "来年[らいねん]の 4月[がつ]です (Bulan April tahun depan) — kalimat ke-7.",
              "explain": "Kalimat ke-7 menyatakan 「来年[らいねん]の 4月[がつ]に わたしの 家族[かぞく]は アメリカから 日本[にほん]へ 来[き]ます。」",
              "optionExplains": [
                "Salah: 5 Oktober tahun lalu adalah kedatangan Miller sendiri, bukan keluarganya.",
                "Salah: 15 Juli bulan depan adalah keberangkatan Miller ke Kyushu.",
                "Benar: Keluarga Miller datang ke Jepang pada bulan April tahun depan.",
                "Salah: Sabtu minggu lalu Miller pergi ke Kobe bersama teman."
              ]
            }
          ]
        }
      ]
    }
  });
})();
