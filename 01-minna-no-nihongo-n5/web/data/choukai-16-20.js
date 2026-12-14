/* DATA CHOUKAI (聴解 / UJI DENGAR) MINNA NO NIHONGO BAB 16–20 — STRICT FURIGANA & SILABUS N5 */
(function () {
  window.MNN_CHOUKAI = window.MNN_CHOUKAI || {};

  window.MNN_CHOUKAI["16"] = {
    bab: 16,
    title: "Bab 16 — Urutan Aksi (～て、～て / ～てから), Kata Sifat Sambung & Ciri Fisik",
    grammarFocus: "V1-て、V2-て / V1-てから、V2 / い-Adj(～くて)・な-Adj/N(～で) / N1は N2が Adj / どうやって / どれ",
    questions: [
      {
        id: "ch16_1",
        mondaiType: "task",
        mondaiLabel: "Pemahaman Tugas (Task)",
        situation: "Bu Maria bertanya kepada petugas stasiun bagaimana cara pergi ke Rumah Sakit Midori.",
        audioLines: [
          {
            speaker: "マリア",
            gender: "female",
            slot: 0,
            jp: "すみませんが、みどり病院[びょういん]へ どうやって 行[い]きますか。",
            id: "Permisi, bagaimana cara pergi ke Rumah Sakit Midori?"
          },
          {
            speaker: "駅員[えきいん]",
            gender: "male",
            slot: 1,
            jp: "ここから 2番[ばん]の バスに 乗[の]って、さくら町[まち]で 降[お]ります。",
            id: "Dari sini naik bus nomor 2, lalu turun di Sakuramachi."
          },
          {
            speaker: "マリア",
            gender: "female",
            slot: 0,
            jp: "さくら町[まち]で 降[お]りてから、どう しますか。",
            id: "Setelah turun di Sakuramachi, bagaimana selanjutnya?"
          },
          {
            speaker: "駅員[えきいん]",
            gender: "male",
            slot: 1,
            jp: "公園[こうえん]の 前[まえ]を まっすぐ 行[い]って、銀行[ぎんこう]の 角[かど]を 右[みぎ]へ 曲[ま]がって ください。病院[びょういん]は 左[ひだり]に あります。",
            id: "Jalan lurus melewati depan taman, lalu belok kanan di sudut bank. Rumah sakitnya ada di sebelah kiri."
          }
        ],
        prompt: "マリアさんは これから どうやって 病院[びょういん]へ 行[い]きますか。",
        promptId: "Bagaimana cara Bu Maria pergi ke rumah sakit setelah ini?",
        options: [
          "2番[ばん]の バスに 乗[の]って、銀行[ぎんこう]の 前[まえ]で 降[お]ります。",
          "2番[ばん]の バスに 乗[の]ってから、公園[こうえん]の 角[かど]を 左[ひだり]へ 曲[ま]がります。",
          "2番[ばん]の バスに 乗[の]って、さくら町[まち]で 降[お]りてから、銀行[ぎんこう]の 角[かど]を 右[みぎ]へ 曲[ま]がります。",
          "公園[こうえん]の 前[まえ]から バスに 乗[の]って、銀行[ぎんこう]の 左[ひだり]で 降[お]ります。"
        ],
        optionsId: [
          "Naik bus nomor 2, lalu turun di depan bank.",
          "Setelah naik bus nomor 2, belok kiri di sudut taman.",
          "Naik bus nomor 2, lalu setelah turun di Sakuramachi, belok kanan di sudut bank.",
          "Naik bus dari depan taman, lalu turun di sebelah kiri bank."
        ],
        answer: 2,
        quickAnswer: "Urutan tepatnya: naik bus no. 2 → turun di Sakuramachi → jalan lurus depan taman → belok kanan di sudut bank.",
        explain: "Petugas stasiun menjelaskan rute memakai urutan aksi Bab 16 (V1-て、V2 dan V1-てから、V2): (1) 2番の バスに 乗って (naik bus no. 2), (2) さくら町で 降ります (turun di Sakuramachi), (3) 公園の 前を まっすぐ 行って (lurus di depan taman), (4) 銀行の 角を 右へ 曲がって ください (belok kanan di sudut bank).",
        optionExplains: [
          "Salah tempat turun: turunnya di さくら町, bukan di depan bank.",
          "Salah titik belok dan arah: yang dibelokkan adalah sudut bank ke arah kanan, bukan sudut taman ke kiri.",
          "Benar! Seluruh urutan dari naik bus, turun di Sakuramachi, hingga belok kanan di sudut bank sesuai percakapan.",
          "Salah awal keberangkatan dan tempat turun: Maria berangkat dari stasiun, bukan dari depan taman."
        ]
      },
      {
        id: "ch16_2",
        mondaiType: "point",
        mondaiLabel: "Poin Penting (Point)",
        situation: "Bu Karina bertanya kepada Pak Yamada ciri-ciri fisik Pak Tanaka.",
        audioLines: [
          {
            speaker: "カリナ",
            gender: "female",
            slot: 0,
            jp: "山田[やまだ]さん、田中[たなか]さんは どの 人[ひと]ですか。",
            id: "Pak Yamada, Pak Tanaka orang yang mana ya?"
          },
          {
            speaker: "山田[やまだ]",
            gender: "male",
            slot: 1,
            jp: "あの 背[せ]が 高[たか]くて、髪[かみ]が 短[みじか]い 人[ひと]ですよ。",
            id: "Orang yang tinggi dan rambutnya pendek itu lho."
          },
          {
            speaker: "カリナ",
            gender: "female",
            slot: 0,
            jp: "めがねを かけて いますか。",
            id: "Apakah beliau memakai kacamata?"
          },
          {
            speaker: "山田[やまだ]",
            gender: "male",
            slot: 1,
            jp: "いいえ、めがねは かけて いません。黒[くろ]い シャツを 着[き]て いて、とても 明[あか]るい 人[ひと]です。",
            id: "Tidak, beliau tidak memakai kacamata. Beliau memakai kemeja hitam dan orangnya sangat ceria."
          }
        ],
        prompt: "田中[たなか]さんは どの 人[ひと]ですか。",
        promptId: "Manakah yang merupakan Pak Tanaka?",
        options: [
          "背[せ]が 高[たか]くて、髪[かみ]が 短[みじか]くて、黒[くろ]い シャツを 着[き]て いる 人[ひと]です。",
          "背[せ]が 高[たか]くて、めがねを かけて いる 人[ひと]です。",
          "髪[かみ]が 長[なが]くて、白[しろ]い シャツを 着[き]て いる 人[ひと]です。",
          "背[せ]が 低[ひく]くて、髪[かみ]が 短[みじか]くて、明[あか]るい 人[ひと]です。"
        ],
        optionsId: [
          "Orang yang tinggi, berambut pendek, dan memakai kemeja hitam.",
          "Orang yang tinggi dan memakai kacamata.",
          "Orang yang berambut panjang dan memakai kemeja putih.",
          "Orang yang pendek, berambut pendek, dan ceria."
        ],
        answer: 0,
        quickAnswer: "Ciri Pak Tanaka: 背が高い (tinggi), 髪が短い (rambut pendek), tidak berkacamata, memakai 黒いシャツ.",
        explain: "Soal ini melatih pola ciri fisik Bab 16 (N1は N2が Adj) dan sambungan kata sifat-い (高くて、短くて) serta kata kerja-て (着て いて). Pak Yamada menegaskan Pak Tanaka tidak berkacamata (かけて いません) dan memakai kemeja hitam.",
        optionExplains: [
          "Benar! Semua ciri (tinggi, rambut pendek, kemeja hitam) cocok persis dengan penjelasan Pak Yamada.",
          "Salah: Pak Yamada mengatakan いいえ、めがねは かけて いません (tidak memakai kacamata).",
          "Salah: rambutnya 短くて (pendek) dan kemejanya 黒い (hitam), bukan panjang dan putih.",
          "Salah: badannya 背が 高くて (tinggi), bukan 低くて (rendah/pendek)."
        ]
      },
      {
        id: "ch16_3",
        mondaiType: "quick_response",
        mondaiLabel: "Respons Cepat (Quick Response)",
        situation: "Pak Santos bertanya kepada rekan kerjanya cara mengoperasikan mesin kopi di kantor.",
        audioLines: [
          {
            speaker: "サントス",
            gender: "male",
            slot: 0,
            jp: "すみません、この コーヒーの きかいは どうやって 使[つか]いますか。",
            id: "Permisi, mesin kopi ini bagaimana cara pakainya ya?"
          }
        ],
        prompt: "正[ただ]しい 返事[へんじ]は どれですか。",
        promptId: "Manakah jawaban yang paling tepat?",
        options: [
          "昨日[きのう] 電気屋[でんきや]で 買[か]いました。",
          "コーヒーは あつくて おいしいです。",
          "はい、毎日[まいにち] 2杯[はい] 飲[の]んで います。",
          "お金[かね]を 入[い]れてから、好[す]きな ボタンを 押[お]して ください。"
        ],
        optionsId: [
          "Kemarin beli di toko elektronik.",
          "Kopinya panas dan enak.",
          "Ya, setiap hari minum dua cangkir.",
          "Setelah memasukkan uang, silakan tekan tombol yang disukai."
        ],
        answer: 3,
        quickAnswer: "Pertanyaan どうやって (bagaimana caranya) harus dijawab dengan langkah penggunaan (V1-てから、V2).",
        explain: "Kata tanya どうやって menanyakan cara atau prosedur melakukan sesuatu. Jawaban alaminya menggunakan urutan langkah dengan pola ～てから (setelah..., lalu...): お金を 入れてから、ボタンを 押して ください.",
        optionExplains: [
          "Tidak nyambung: menjawab tempat membeli (どこで), bukan cara memakai (どうやって).",
          "Tidak nyambung: mendeskripsikan rasa kopi, bukan prosedur mengoperasikan mesin.",
          "Tidak nyambung: menjawab kebiasaan minum kopi.",
          "Benar! Menjelaskan langkah memakai mesin kopi secara berurutan dengan ～てから."
        ]
      },
      {
        id: "ch16_4",
        mondaiType: "nuance",
        mondaiLabel: "Nuansa & Ekspresi (Nuance)",
        situation: "Bu Sato menanyakan kesan Pak Miller tentang restoran baru di dekat stasiun.",
        audioLines: [
          {
            speaker: "佐藤[さとう]",
            gender: "female",
            slot: 0,
            jp: "駅[えき]の 近[ちか]くの 新[あたら]しい レストランへ 行[い]きましたか。どうでしたか。",
            id: "Apakah Pak Miller sudah pergi ke restoran baru di dekat stasiun? Bagaimana?"
          },
          {
            speaker: "ミラー",
            gender: "male",
            slot: 1,
            jp: "ええ。店[みせ]は 狭[せま]くて 少[すこ]し 暗[くら]いですが、料理[りょうり]は 安[やす]くて とても おいしかったです。サービスも よかったですよ。",
            id: "Ya. Tokonya memang sempit dan agak gelap, tetapi masakannya murah dan sangat enak. Pelayanannya juga bagus lho."
          },
          {
            speaker: "佐藤[さとう]",
            gender: "female",
            slot: 0,
            jp: "そうですか。じゃ、あした 昼[ひる]ごはんに 行[い]きます。",
            id: "Oh begitu. Kalau begitu, besok saya akan pergi makan siang ke sana."
          }
        ],
        prompt: "新[あたら]しい レストランは どんな 店[みせ]ですか。",
        promptId: "Restoran baru itu toko yang seperti apa?",
        options: [
          "広[ひろ]くて 明[あか]るいですが、料理[りょうり]が 高[たか]いです。",
          "狭[せま]くて 暗[くら]いですが、安[やす]くて おいしいです。",
          "狭[せま]くて おいしくないですが、サービスが いいです。",
          "広[ひろ]くて きれいで、料理[りょうり]も 安[やす]いです。"
        ],
        optionsId: [
          "Luas dan terang, tetapi masakannya mahal.",
          "Sempit dan gelap, tetapi murah dan enak.",
          "Sempit dan tidak enak, tetapi pelayanannya bagus.",
          "Luas dan bersih, serta masakannya juga murah."
        ],
        answer: 1,
        quickAnswer: "Nuansa kontras memakai が: kekurangannya 狭くて暗い (sempit dan gelap), kelebihannya 安くておいしい (murah dan enak).",
        explain: "Dalam Bab 16, kata sifat yang senada digabung dengan ～くて (狭くて 暗い; 安くて おいしい), sedangkan dua hal yang berlawanan nuansanya (kekurangan ruang vs kelebihan rasa & harga) dihubungkan dengan ～が.",
        optionExplains: [
          "Terbalik total: Pak Miller bilang tokonya sempit dan gelap, sedangkan makanannya murah.",
          "Benar! Sesuai persis dengan deskripsi sisi minus (狭くて暗い) dan sisi plus (安くておいしい).",
          "Salah: masakannya とても おいしかったです (sangat enak), bukan tidak enak.",
          "Salah: tokonya sempit dan sedikit gelap, bukan luas dan bersih."
        ]
      }
    ],
    extraSessions: [
      {
        session: 2,
        label: "Situasi Sehari-hari / Kerja",
        title: "Bab 16 (Sesi 2) — Prosedur Kantor, Rute & Ciri Rekan",
        grammarFocus: "V1-て、V2 / V1-てから、V2 / い-Adj(～くて)・な-Adj/N(～で) / N1は N2が Adj / どうやって",
        questions: [
          {
            id: "ch16_s2_1",
            mondaiType: "task",
            mondaiLabel: "Pemahaman Tugas (Task)",
            situation: "Rina baru masuk kerja dan bertanya kepada Pak Tanaka cara menggunakan mesin fotokopi kantor.",
            audioLines: [
              {
                speaker: "リナ",
                gender: "female",
                slot: 0,
                jp: "田中[たなか]さん、すみません。この コピー機[き]は どうやって 使[つか]いますか。",
                id: "Pak Tanaka, permisi. Mesin fotokopi ini bagaimana cara pakainya ya?"
              },
              {
                speaker: "田中[たなか]",
                gender: "male",
                slot: 1,
                jp: "まず 電源[でんげん]を 入[い]れてから、ここに 紙[かみ]を 置[お]いて ください。",
                id: "Pertama, setelah menyalakan daya, silakan taruh kertasnya di sini."
              },
              {
                speaker: "リナ",
                gender: "female",
                slot: 0,
                jp: "はい、置[お]きました。それから、どう しますか。",
                id: "Baik, sudah saya taruh. Setelah itu, bagaimana?"
              },
              {
                speaker: "田中[たなか]",
                gender: "male",
                slot: 1,
                jp: "枚数[まいすう]の 数字[すうじ]を 押[お]して、この 緑[みどり]の ボタンを 押[お]します。",
                id: "Tekan angka jumlah lembar, lalu tekan tombol hijau ini."
              }
            ],
            prompt: "リナさんは 電源[でんげん]を 入[い]れてから、どう しますか。",
            promptId: "Setelah menyalakan daya, apa yang dilakukan Rina?",
            options: [
              "緑[みどり]の ボタンを 押[お]してから、紙[かみ]を 置[お]きます。",
              "紙[かみ]を 置[お]いて、枚数[まいすう]の 数字[すうじ]を 押[お]してから、緑[みどり]の ボタンを 押[お]します。",
              "枚数[まいすう]の 数字[すうじ]を 押[お]してから、電源[でんげん]を 消[け]します。",
              "紙[かみ]を 置[お]いてから、赤[あか]い ボタンを 押[お]します。"
            ],
            optionsId: [
              "Setelah menekan tombol hijau, menaruh kertas.",
              "Menaruh kertas, menekan angka jumlah lembar, lalu menekan tombol hijau.",
              "Setelah menekan angka jumlah lembar, mematikan daya.",
              "Setelah menaruh kertas, menekan tombol merah."
            ],
            answer: 1,
            quickAnswer: "Urutan setelah menyalakan daya: 紙を置いて (taruh kertas) → 枚数の数字を押して (tekan angka) → 緑のボタンを押します (tekan tombol hijau).",
            explain: "Pak Tanaka menjelaskan urutan langkah menggunakan pola Bab 16 (V1-てから、V2 dan V1-て、V2): menyalakan daya → menaruh kertas → menekan angka jumlah lembar → menekan tombol hijau.",
            optionExplains: [
              "Salah urutan: tombol hijau ditekan paling akhir, bukan sebelum menaruh kertas.",
              "Benar! Seluruh urutan setelah menyalakan daya sesuai dengan instruksi Pak Tanaka.",
              "Salah aksi: tidak ada instruksi mematikan daya setelah menekan angka.",
              "Salah warna tombol: tombol yang ditekan berwarna hijau (緑), bukan merah (赤)."
            ]
          },
          {
            id: "ch16_s2_2",
            mondaiType: "point",
            mondaiLabel: "Poin Penting (Point)",
            situation: "Pak Budi mencari Pak Nakamura, rekan kerja dari divisi penjualan, di ruang istirahat kantor.",
            audioLines: [
              {
                speaker: "ブディ",
                gender: "male",
                slot: 0,
                jp: "佐藤[さとう]さん、営業部[えいぎょうぶ]の 中村[なかむら]さんは どの 人[ひと]ですか。",
                id: "Bu Sato, Pak Nakamura dari divisi penjualan orang yang mana ya?"
              },
              {
                speaker: "佐藤[さとう]",
                gender: "female",
                slot: 1,
                jp: "あそこに 男[おとこ]の 人[ひと]が 二人[ふたり] いますね。背[せ]が 高[たか]くて、めがねを かけて いる 人[ひと]は 鈴木[すずき]さんです。",
                id: "Di sana ada dua orang pria ya. Yang tinggi dan memakai kacamata itu Pak Suzuki."
              },
              {
                speaker: "ブディ",
                gender: "male",
                slot: 0,
                jp: "じゃ、中村[なかむら]さんは 隣[となり]の 人[ひと]ですか。",
                id: "Kalau begitu, Pak Nakamura orang yang di sebelahnya?"
              },
              {
                speaker: "佐藤[さとう]",
                gender: "female",
                slot: 1,
                jp: "ええ。背[せ]が 少[すこ]し 低[ひく]くて、青[あお]い シャツを 着[き]て いる 人[ひと]です。とても 親切[しんせつ]で、話[はなし]が おもしろいですよ。",
                id: "Ya. Orang yang agak pendek dan memakai kemeja biru. Beliau sangat ramah dan obrolannya menarik lho."
              }
            ],
            prompt: "中村[なかむら]さんは どの 人[ひと]ですか。",
            promptId: "Manakah yang merupakan Pak Nakamura?",
            options: [
              "背[せ]が 高[たか]くて、めがねを かけて いる 人[ひと]です。",
              "背[せ]が 高[たか]くて、青[あお]い シャツを 着[き]て いる 人[ひと]です。",
              "背[せ]が 低[ひく]くて、めがねを かけて いる 人[ひと]です。",
              "背[せ]が 少[すこ]し 低[ひく]くて、青[あお]い シャツを 着[き]て いる 人[ひと]です。"
            ],
            optionsId: [
              "Orang yang tinggi dan memakai kacamata.",
              "Orang yang tinggi dan memakai kemeja biru.",
              "Orang yang pendek dan memakai kacamata.",
              "Orang yang agak pendek dan memakai kemeja biru."
            ],
            answer: 3,
            quickAnswer: "Ciri Pak Nakamura: 背が少し低くて (agak pendek) dan 青いシャツを着ている (memakai kemeja biru). Yang tinggi berkacamata adalah Pak Suzuki.",
            explain: "Dialog ini melatih pola ciri fisik Bab 16 (N1は N2が Adj) dan sambungan kata sifat-い (低くて). Perhatikan agar tidak tertukar dengan ciri Pak Suzuki yang disebutkan lebih dulu.",
            optionExplains: [
              "Salah orang: tinggi dan berkacamata adalah ciri Pak Suzuki.",
              "Salah ciri tinggi badan: Pak Nakamura agak pendek (少し低くて), bukan tinggi.",
              "Salah detail: yang memakai kacamata adalah Pak Suzuki.",
              "Benar! Sesuai persis dengan deskripsi Bu Sato tentang Pak Nakamura."
            ]
          },
          {
            id: "ch16_s2_3",
            mondaiType: "quick_response",
            mondaiLabel: "Respons Cepat (Quick Response)",
            situation: "Seorang rekan kerja bertanya langkah berikutnya setelah memeriksa barang kiriman di gudang.",
            audioLines: [
              {
                speaker: "山下[やました]",
                gender: "male",
                slot: 0,
                jp: "荷物[にもつ]を 全部[ぜんぶ] チェックしてから、どう しますか。",
                id: "Setelah mengecek semua barang, selanjutnya bagaimana?"
              }
            ],
            prompt: "正[ただ]しい 返事[へんじ]は どれですか。",
            promptId: "Manakah balasan yang paling tepat?",
            options: [
              "箱[はこ]に 入[い]れて、あの 車[くるま]に 乗[の]せて ください。",
              "荷物[にもつ]は 重[おも]くて、とても 大変[たいへん]でした。",
              "いいえ、きのうの 夕方[ゆうがた] 荷物[にもつ]が 来[き]ました。",
              "はい、全部[ぜんぶ]で 15箱[はこ] あります。"
            ],
            optionsId: [
              "Masukkan ke dalam kotak, lalu naikkan ke mobil itu.",
              "Barangnya berat dan sangat merepotkan.",
              "Tidak, kemarin sore barangnya datang.",
              "Ya, semuanya ada 15 kotak."
            ],
            answer: 0,
            quickAnswer: "Pertanyaan ～てから、どう しますか menanyakan urutan langkah berikutnya, dijawab dengan V1-て、V2.",
            explain: "Untuk menjawab pertanyaan prosedur (どう しますか), berikan instruksi langkah selanjutnya menggunakan sambungan bentuk-て (箱に入れて、車に乗せてください).",
            optionExplains: [
              "Benar! Menjelaskan langkah selanjutnya secara jelas dan berurutan.",
              "Tidak nyambung: hanya mengeluhkan berat barang, tidak menjawab langkah berikutnya.",
              "Tidak nyambung: menjawab waktu kedatangan barang kemarin.",
              "Tidak nyambung: menjawab jumlah kotak, bukan tindakan berikutnya."
            ]
          },
          {
            id: "ch16_s2_4",
            mondaiType: "nuance",
            mondaiLabel: "Nuansa & Ekspresi (Nuance)",
            situation: "Bu Karina menanyakan pendapat Pak Miller mengenai asrama perusahaan yang baru ditempatinya.",
            audioLines: [
              {
                speaker: "カリナ",
                gender: "female",
                slot: 0,
                jp: "ミラーさん、会社[かいしゃ]の 新[あたら]しい 寮[りょう]は どうですか。",
                id: "Pak Miller, asrama baru perusahaan bagaimana?"
              },
              {
                speaker: "ミラー",
                gender: "male",
                slot: 1,
                jp: "駅[えき]から 少[すこ]し 遠[とお]くて 不便[ふべん]ですが、部屋[へや]は 広[ひろ]くて とても きれいですよ。それに、静[しず]かで 安[やす]いです。",
                id: "Agak jauh dari stasiun dan kurang praktis sih, tetapi kamarnya luas dan sangat bersih lho. Selain itu, tenang dan murah."
              },
              {
                speaker: "カリナ",
                gender: "female",
                slot: 0,
                jp: "そうですか。それは いいですね。",
                id: "Begitu ya. Bagus sekali kalau begitu."
              }
            ],
            prompt: "新[あたら]しい 寮[りょう]は どんな 所[ところ]ですか。",
            promptId: "Asrama baru itu tempat yang seperti apa?",
            options: [
              "駅[えき]に 近[ちか]くて 便利[べんり]ですが、部屋[へや]が 狭[せま]いです。",
              "駅[えき]から 遠[とお]くて 古[ふる]いですが、広[ひろ]いです。",
              "駅[えき]から 遠[とお]くて 不便[ふべん]ですが、広[ひろ]くて 静[しず]かです。",
              "静[しず]かで 安[やす]いですが、部屋[へや]が 汚[きたな]いです。"
            ],
            optionsId: [
              "Dekat stasiun dan praktis, tetapi kamarnya sempit.",
              "Jauh dari stasiun dan tua, tetapi luas.",
              "Jauh dari stasiun dan kurang praktis, tetapi luas dan tenang.",
              "Tenang dan murah, tetapi kamarnya kotor."
            ],
            answer: 2,
            quickAnswer: "Kekurangan: 駅から少し遠くて不便 (agak jauh & kurang praktis). Kelebihan: 広くてきれい (luas & bersih), 静かで安い (tenang & murah).",
            explain: "Pola Bab 16 menggabungkan kata sifat-い dengan ～くて (遠くて、広くて) dan kata sifat-な dengan ～で (静かで), lalu menghubungkan sisi kontrasnya memakai ～が.",
            optionExplains: [
              "Terbalik total: asramanya justru jauh dari stasiun dan kamarnya luas.",
              "Salah: asramanya baru dan bersih (きれい), bukan tua (古い).",
              "Benar! Merangkum sisi minus dan sisi plus asrama sesuai ucapan Pak Miller.",
              "Salah: kamarnya sangat bersih (とてもきれい), bukan kotor (汚い)."
            ]
          }
        ]
      },
      {
        session: 3,
        label: "Tantangan Gaya Ujian",
        title: "Bab 16 (Sesi 3) — Tantangan Rute, Urutan & Deskripsi Ujian",
        grammarFocus: "V1-て、V2 / V1-てから、V2 / い-Adj(～くて)・な-Adj/N(～で) / どれ",
        questions: [
          {
            id: "ch16_s3_1",
            mondaiType: "task",
            mondaiLabel: "Pemahaman Tugas (Task)",
            situation: "Kepala bagian memberi instruksi persiapan rapat kepada Pak Watanabe, lalu mengoreksi urutan dan ruangannya.",
            audioLines: [
              {
                speaker: "課長[かちょう]",
                gender: "male",
                slot: 0,
                jp: "渡辺[わたなべ]さん、午後[ごご]の 会議[かいぎ]の 資料[しりょう]を コピーして、会議室[かいぎしつ]へ 持[も]って 行[い]って ください。",
                id: "Watanabe, tolong fotokopi dokumen rapat siang, lalu bawa ke ruang rapat."
              },
              {
                speaker: "渡辺[わたなべ]",
                gender: "male",
                slot: 1,
                jp: "はい。資料[しりょう]を コピーしてから、部長[ぶちょう]に メールを 送[おく]りますか。",
                id: "Baik. Setelah memfotokopi dokumen, apakah saya kirim email ke kepala departemen?"
              },
              {
                speaker: "課長[かちょう]",
                gender: "male",
                slot: 0,
                jp: "いいえ、部長[ぶちょう]への メールが 先[さき]ですよ。メールを 送[おく]ってから、コピーして ください。",
                id: "Tidak, email ke kepala departemen lebih dulu lho. Setelah mengirim email, baru fotokopi."
              },
              {
                speaker: "渡辺[わたなべ]",
                gender: "male",
                slot: 1,
                jp: "わかりました。いつもの 3階[かい]の 会議室[かいぎしつ]ですね。",
                id: "Mengerti. Ruang rapat lantai 3 seperti biasa ya."
              },
              {
                speaker: "課長[かちょう]",
                gender: "male",
                slot: 0,
                jp: "あ、すみません。今日[きょう]は 3階[かい]じゃなくて、4階[かい]の 会議室[かいぎしつ]へ 持[も]って 行[い]って ください。",
                id: "Ah, maaf. Hari ini bukan lantai 3, tolong bawa ke ruang rapat lantai 4."
              }
            ],
            prompt: "渡辺[わたなべ]さんは これから どう しますか。",
            promptId: "Apa yang akan dilakukan Pak Watanabe setelah ini?",
            options: [
              "資料[しりょう]を コピーしてから、部長[ぶちょう]に メールを 送[おく]って、3階[かい]へ 持[も]って 行[い]きます。",
              "部長[ぶちょう]に メールを 送[おく]ってから、資料[しりょう]を コピーして、3階[かい]へ 持[も]って 行[い]きます。",
              "部長[ぶちょう]に メールを 送[おく]ってから、資料[しりょう]を コピーして、4階[かい]へ 持[も]って 行[い]きます。",
              "4階[かい]の 会議室[かいぎしつ]へ 行[い]ってから、部長[ぶちょう]に メールを 送[おく]ります。"
            ],
            optionsId: [
              "Setelah memfotokopi dokumen, mengirim email ke kepala departemen, lalu membawanya ke lantai 3.",
              "Setelah mengirim email ke kepala departemen, memfotokopi dokumen, lalu membawanya ke lantai 3.",
              "Setelah mengirim email ke kepala departemen, memfotokopi dokumen, lalu membawanya ke lantai 4.",
              "Setelah pergi ke ruang rapat lantai 4, mengirim email ke kepala departemen."
            ],
            answer: 2,
            quickAnswer: "Ada 2 koreksi: (1) email dulu baru fotokopi (メールを送ってから、コピーして), (2) ruangan hari ini lantai 4 (4階じゃなくて→4階).",
            explain: "Soal gaya ujian JLPT sering menguji koreksi informasi di akhir percakapan. Pak Watanabe awalnya mengira fotokopi dulu dan lantai 3, tetapi kepala bagian meralat keduanya menjadi: kirim email dulu (メールを送ってから) → fotokopi → bawa ke lantai 4 (4階).",
            optionExplains: [
              "Salah urutan dan lantai: masih memakai dugaan awal Watanabe yang sudah diralat.",
              "Salah lantai: ruang rapat hari ini pindah ke lantai 4, bukan lantai 3.",
              "Benar! Mengikuti kedua ralat dari kepala bagian dengan tepat.",
              "Salah urutan: email ke kepala departemen harus dikirim paling awal."
            ]
          },
          {
            id: "ch16_s3_2",
            mondaiType: "point",
            mondaiLabel: "Poin Penting (Point)",
            situation: "Bu Maria ingin membeli tas baru di toko dan berdiskusi dengan petugas toko.",
            audioLines: [
              {
                speaker: "マリア",
                gender: "female",
                slot: 0,
                jp: "すみません、仕事[しごと]の かばんを 探[さが]して います。パソコンが 入[はい]る 大[おお]きいのが いいです。",
                id: "Permisi, saya sedang mencari tas kerja. Saya mau yang besar agar laptop bisa masuk."
              },
              {
                speaker: "店員[てんいん]",
                gender: "female",
                slot: 1,
                jp: "こちらは いかがですか。大[おお]きくて 丈夫[じょうぶ]ですよ。",
                id: "Bagaimana yang ini? Besar dan kuat lho."
              },
              {
                speaker: "マリア",
                gender: "female",
                slot: 0,
                jp: "うーん、デザインは いいですが、少[すこ]し 重[おも]いですね。もっと 軽[かる]くて 黒[くろ]いのは ありますか。",
                id: "Hmm, desainnya bagus sih, tapi agak berat ya. Apakah ada yang lebih ringan dan berwarna hitam?"
              },
              {
                speaker: "店員[てんいん]",
                gender: "female",
                slot: 1,
                jp: "では、あちらの 茶色[ちゃいろ]の 横[よこ]に ある 黒[くろ]い かばんは どうですか。とても 軽[かる]くて、ポケットも たくさん ありますよ。",
                id: "Kalau begitu, bagaimana tas hitam di sebelah tas cokelat di sana? Sangat ringan dan sakunya juga banyak lho."
              },
              {
                speaker: "マリア",
                gender: "female",
                slot: 0,
                jp: "あ、本当[ほんとう]ですね。軽[かる]くて 大[おお]きくて いいですね。これを ください。",
                id: "Oh, benar ya. Ringan dan besar, bagus sekali. Saya ambil yang ini."
              }
            ],
            prompt: "マリアさんは どの かばんを 買[か]いますか。",
            promptId: "Tas manakah yang dibeli Bu Maria?",
            options: [
              "黒[くろ]くて 軽[かる]くて 大[おお]きい かばんです。",
              "黒[くろ]くて 重[おも]くて 丈夫[じょうぶ]な かばんです。",
              "茶色[ちゃいろ]くて 軽[かる]くて 小[ちい]さい かばんです。",
              "大[おお]きくて 重[おも]いが、デザインがいい かばんです。"
            ],
            optionsId: [
              "Tas yang hitam, ringan, dan besar.",
              "Tas yang hitam, berat, dan kuat.",
              "Tas yang cokelat, ringan, dan kecil.",
              "Tas yang besar dan berat, tetapi desainnya bagus."
            ],
            answer: 0,
            quickAnswer: "Maria menolak tas yang 重い (berat) dan memilih tas di sebelah tas cokelat yang 黒くて、軽くて、大きい (hitam, ringan, besar).",
            explain: "Dalam soal pemilihan barang gaya ujian, dengarkan syarat yang dipertahankan (大きい, 黒い) dan syarat penggugur (少し重いのでやめる → とても軽いのを選ぶ).",
            optionExplains: [
              "Benar! Ketiga ciri (hitam, ringan, besar) cocok dengan tas yang akhirnya dibeli Bu Maria.",
              "Salah: Maria menolak tas yang berat (少し重いですね).",
              "Salah warna dan ukuran: tas cokelat hanya patokan letak, dan Maria butuh tas besar untuk laptop.",
              "Salah: tas pertama ditolak karena berat meskipun desainnya bagus."
            ]
          },
          {
            id: "ch16_s3_3",
            mondaiType: "quick_response",
            mondaiLabel: "Respons Cepat (Quick Response)",
            situation: "Seorang tamu bertanya kepada resepsionis cara menuju kantor pos terdekat.",
            audioLines: [
              {
                speaker: "客[きゃく]",
                gender: "male",
                slot: 0,
                jp: "すみませんが、この 近[ちか]くの 郵便局[ゆうびんきょく]まで どうやって 行[い]きますか。",
                id: "Permisi, bagaimana cara pergi ke kantor pos di dekat sini?"
              }
            ],
            prompt: "正[ただ]しい 返事[へんじ]は どれですか。",
            promptId: "Manakah jawaban yang paling tepat?",
            options: [
              "ここからは 歩[ある]いて 10分[ぷん]ぐらい かかります。",
              "郵便局[ゆうびんきょく]は 夕方[ゆうがた] 5時[じ]まで 開[あ]いて います。",
              "いいえ、今朝[けさ] 地下鉄[ちかてつ]で 来[き]ました。",
              "この 道[みち]を まっすぐ 行[い]って、二[ふた]つ目[め]の 角[かど]を 左[ひだり]へ 曲[ま]がって ください。"
            ],
            optionsId: [
              "Dari sini memakan waktu sekitar 10 menit jalan kaki.",
              "Kantor pos buka sampai jam 5 sore.",
              "Tidak, tadi pagi datang naik kereta bawah tanah.",
              "Jalan lurus di jalan ini, lalu belok kiri di sudut kedua."
            ],
            answer: 3,
            quickAnswer: "Pertanyaan どうやって 行きますか menanyakan rute/cara pergi, bukan durasi (どのくらい) atau jam buka (何時まで).",
            explain: "Dalam tes respons cepat, pengecoh sering menjawab pertanyaan yang mirip (seperti durasi waktu atau jam operasional). どうやって 行きますか wajib dijawab dengan petunjuk rute atau transportasi.",
            optionExplains: [
              "Pengecoh: menjawab durasi tempuh (どのくらい), bukan petunjuk arah/cara pergi (どうやって).",
              "Pengecoh: menjawab jam buka kantor pos.",
              "Tidak nyambung: menjawab cara datang pembicara tadi pagi.",
              "Benar! Memberikan rute jalan yang jelas menuju kantor pos."
            ]
          },
          {
            id: "ch16_s3_4",
            mondaiType: "nuance",
            mondaiLabel: "Nuansa & Ekspresi (Nuance)",
            situation: "Dua mahasiswa, Budi dan Kenji, membicarakan kesan mereka terhadap dosen bahasa Jepang yang baru.",
            audioLines: [
              {
                speaker: "ブディ",
                gender: "male",
                slot: 0,
                jp: "健二[けんじ]くん、今度[こんど]の 日本語[にほんご]の 先生[せんせい]は どんな 人[ひと]ですか。",
                id: "Kenji, guru bahasa Jepang yang baru orangnya seperti apa?"
              },
              {
                speaker: "健二[けんじ]",
                gender: "male",
                slot: 1,
                jp: "授業[じゅぎょう]は 少[すこ]し 厳[きび]しくて、宿題[しゅくだい]も 多[おお]いですが、説明[せつめい]が とても 上手[じょうず]で よく わかりますよ。",
                id: "Kelasnya agak tegas dan PR-nya juga banyak sih, tetapi penjelasannya sangat pandai sehingga mudah dipahami lho."
              },
              {
                speaker: "ブディ",
                gender: "male",
                slot: 0,
                jp: "そうですか。怖[こわ]い 人[ひと]じゃ ありませんか。",
                id: "Begitu ya. Apakah bukan orang yang menakutkan?"
              },
              {
                speaker: "健二[けんじ]",
                gender: "male",
                slot: 1,
                jp: "ええ、いつも 明[あか]るくて 親切[しんせつ]な 先生[せんせい]ですから、大丈夫[だいじょうぶ]ですよ。",
                id: "Ya, beliau guru yang selalu ceria dan ramah, jadi tidak apa-apa kok."
              }
            ],
            prompt: "新[あたら]しい 先生[せんせい]に ついて 正[ただ]しいのは どれですか。",
            promptId: "Manakah pernyataan yang benar tentang guru baru tersebut?",
            options: [
              "宿題[しゅくだい]は 少[すく]ないですが、とても 怖[こわ]くて 厳[きび]しいです。",
              "少[すこ]し 厳[きび]しいですが、説明[せつめい]が 上手[じょうず]で 親切[しんせつ]です。",
              "説明[せつめい]が あまり 上手[じょうず]じゃ ありませんが、優[やさ]しいです。",
              "いつも 静[しず]かで、授業[じゅぎょう]も とても 簡単[かんたん]です。"
            ],
            optionsId: [
              "PR-nya sedikit, tetapi sangat menakutkan dan tegas.",
              "Agak tegas, tetapi penjelasannya pandai dan ramah.",
              "Penjelasannya kurang pandai, tetapi baik hati.",
              "Selalu pendiam, dan kelasnya juga sangat mudah."
            ],
            answer: 1,
            quickAnswer: "Nuansa seimbang: 少し厳しくて宿題も多い (agak tegas & PR banyak), namun 説明が上手で親切 (penjelasan pandai & ramah, tidak menakutkan).",
            explain: "Perhatikan koreksi kekhawatiran Budi (怖い人じゃありませんか): Kenji menegaskan gurunya 明るくて親切 (ceria dan ramah), meskipun kelasnya agak ketat dan banyak PR.",
            optionExplains: [
              "Salah: PR-nya banyak (宿題も多い) dan gurunya tidak menakutkan.",
              "Benar! Menangkap nuansa tegas namun pandai menjelaskan dan ramah.",
              "Salah: penjelasannya justru sangat pandai (とても上手).",
              "Salah: gurunya ceria (明るい), bukan pendiam, dan tidak disebut mudah."
            ]
          }
        ]
      }
    ]
  };

  window.MNN_CHOUKAI["17"] = {
    bab: 17,
    title: "Bab 17 — Larangan (～ないでください), Kewajiban (～なければなりません) & Batas Waktu",
    grammarFocus: "V-ない形 / ～ないで ください / ～なければ なりません / ～なくても いいです / までに",
    questions: [
      {
        id: "ch17_1",
        mondaiType: "task",
        mondaiLabel: "Pemahaman Tugas (Task)",
        situation: "Bu Karina meminjam buku di perpustakaan dan mendengarkan aturan dari petugas.",
        audioLines: [
          {
            speaker: "カリナ",
            gender: "female",
            slot: 0,
            jp: "すみません、この 本[ほん]を 借[か]りたいです。あしたまでに 返[かえ]さなければ なりませんか。",
            id: "Permisi, saya ingin meminjam buku ini. Apakah harus dikembalikan paling lambat besok?"
          },
          {
            speaker: "職員[しょくいん]",
            gender: "male",
            slot: 1,
            jp: "いいえ、あした 返[かえ]さなくても いいですよ。来週[らいしゅう]の 火曜日[かようび]までに 返[かえ]して ください。",
            id: "Tidak, tidak usah dikembalikan besok kok. Tolong kembalikan paling lambat hari Selasa minggu depan."
          },
          {
            speaker: "カリナ",
            gender: "female",
            slot: 0,
            jp: "わかりました。あのう、ここに 名前[なまえ]を 書[か]きますか。",
            id: "Baik, mengerti. Anu, apakah saya menulis nama di sini?"
          },
          {
            speaker: "職員[しょくいん]",
            gender: "male",
            slot: 1,
            jp: "いいえ、本[ほん]には 書[か]かないで ください。この カードに 名前[なまえ]と 番号[ばんごう]を 書[か]いて ください。",
            id: "Jangan, tolong jangan menulis di bukunya. Silakan tulis nama dan nomor di kartu ini."
          }
        ],
        prompt: "カリナさんは 何[なに]を しなければ なりませんか。",
        promptId: "Apa yang harus dilakukan Bu Karina?",
        options: [
          "あしたまでに 本[ほん]を 返[かえ]して、本[ほん]に 名前[なまえ]を 書[か]きます。",
          "カードに 名前[なまえ]と 番号[ばんごう]を 書[か]いて、来週[らいしゅう]の 火曜日[かようび]までに 本[ほん]を 返[かえ]します。",
          "本[ほん]に 番号[ばんごう]を 書[か]いて、来週[らいしゅう]の 火曜日[かようび]までに カードを 返[かえ]します。",
          "本[ほん]に 名前[なまえ]を 書[か]いて、あした 図書館[としょかん]へ 持[も]って 行[い]きます。"
        ],
        optionsId: [
          "Mengembalikan buku paling lambat besok, dan menulis nama di buku.",
          "Menulis nama dan nomor di kartu, lalu mengembalikan buku paling lambat Selasa minggu depan.",
          "Menulis nomor di buku, lalu mengembalikan kartu paling lambat Selasa minggu depan.",
          "Menulis nama di buku, lalu membawanya ke perpustakaan besok."
        ],
        answer: 1,
        quickAnswer: "Tidak usah mengembalikan besok (返さなくてもいい), batas waktunya Selasa minggu depan (火曜日までに), dan menulisnya di kartu (bukan di buku).",
        explain: "Perhatikan tiga poin Bab 17: (1) あした 返さなくても いい (tidak perlu besok), (2) 来週の 火曜日までに (batas waktu paling lambat Selasa minggu depan), (3) 本には 書かないで ください (dilarang menulis di buku, harus di kartu).",
        optionExplains: [
          "Salah di kedua hal: bukan besok dan dilarang menulis di buku.",
          "Benar! Menulis nama dan nomor di kartu serta mengembalikan buku paling lambat Selasa minggu depan.",
          "Salah: nomor tidak ditulis di buku, dan yang dikembalikan adalah buku, bukan kartu.",
          "Salah: tidak boleh menulis di buku dan tidak harus mengembalikan besok."
        ]
      },
      {
        id: "ch17_2",
        mondaiType: "point",
        mondaiLabel: "Poin Penting (Point)",
        situation: "Pak Watt sedang demam dan berkonsultasi dengan dokter mengenai mandi dan minum obat.",
        audioLines: [
          {
            speaker: "ワット",
            gender: "male",
            slot: 0,
            jp: "先生[せんせい]、昨日[きのう]から 熱[ねつ]が あって、のどが 痛[いた]いです。今日[きょう] お風呂[ふろ]に 入[はい]っては いけませんか。",
            id: "Dokter, sejak kemarin saya demam dan tenggorokan sakit. Hari ini tidak boleh berendam mandi ya?"
          },
          {
            speaker: "医者[いしゃ]",
            gender: "female",
            slot: 1,
            jp: "ええ、今晩[こんばん]は お風呂[ふろ]に 入[はい]らないで ください。それから、この 薬[くすり]は 朝[あさ]と 夜[よる] 飲[の]まなければ なりませんが、昼[ひる]は 飲[の]まなくても いいです。",
            id: "Ya, malam ini tolong jangan mandi dulu. Lalu, obat ini harus diminum pagi dan malam, tetapi siang tidak usah diminum."
          },
          {
            speaker: "ワット",
            gender: "male",
            slot: 0,
            jp: "わかりました。あした 会社[かいしゃ]へ 行[い]っても いいですか。",
            id: "Mengerti. Besok bolehkah saya pergi ke kantor?"
          },
          {
            speaker: "医者[いしゃ]",
            gender: "female",
            slot: 1,
            jp: "熱[ねつ]が 高[たか]いですから、あしたは 会社[かいしゃ]を 休[やす]んで ください。",
            id: "Karena demamnya tinggi, besok tolong libur kerja dulu."
          }
        ],
        prompt: "ワットさんは 今晩[こんばん] 何[なに]を しますか。",
        promptId: "Malam ini apa yang dilakukan Pak Watt?",
        options: [
          "お風呂[ふろ]に 入[はい]って、昼[ひる]も 薬[くすり]を 飲[の]みます。",
          "会社[かいしゃ]へ 行[い]って、夜[よる] お風呂[ふろ]に 入[はい]ります。",
          "薬[くすり]を 飲[の]みません。すぐ 寝[ね]ます。",
          "夜[よる] 薬[くすり]を 飲[の]んで、お風呂[ふろ]に 入[はい]りません。"
        ],
        optionsId: [
          "Mandi, lalu siang juga minum obat.",
          "Pergi ke kantor, lalu malamnya mandi.",
          "Tidak minum obat. Langsung tidur.",
          "Minum obat malam, dan tidak mandi."
        ],
        answer: 3,
        quickAnswer: "Instruksi dokter untuk malam ini: お風呂に 入らないで ください (jangan mandi) dan 朝と 夜 飲まなければ なりません (wajib minum obat pagi & malam).",
        explain: "Dokter melarang mandi malam ini (お風呂に 入らないで ください), mewajibkan minum obat pagi dan malam (飲まなければ なりません), dan membebaskan minum obat siang (昼は 飲まなくても いいです).",
        optionExplains: [
          "Salah: malam ini dilarang mandi dan siang tidak usah minum obat.",
          "Salah: besok disuruh libur dan malam ini dilarang mandi.",
          "Salah: obat malam wajib diminum (飲まなければなりません).",
          "Benar! Minum obat malam dan tidak mandi sesuai larangan dokter."
        ]
      },
      {
        id: "ch17_3",
        mondaiType: "quick_response",
        mondaiLabel: "Respons Cepat (Quick Response)",
        situation: "Pak Miller hendak masuk ke sebuah ruangan di perusahaan dan bertanya apakah harus melepas sepatu.",
        audioLines: [
          {
            speaker: "ミラー",
            gender: "male",
            slot: 0,
            jp: "すみません、この 部屋[へや]で 靴[くつ]を 脱[ぬ]がなければ なりませんか。",
            id: "Permisi, apakah di ruangan ini harus melepas sepatu?"
          }
        ],
        prompt: "会社[かいしゃ]の 人[ひと]の 返事[へんじ]は どれですか。",
        promptId: "Manakah balasan yang tepat dari pegawai perusahaan?",
        options: [
          "いいえ、脱[ぬ]がなくても いいですよ。どうぞ 入[はい]って ください。",
          "はい、きのう 脱[ぬ]ぎませんでした。",
          "いいえ、5時[じ]までに 帰[かえ]らなければ なりません。",
          "はい、ここで 写真[しゃしん]を 撮[と]らないで ください。"
        ],
        optionsId: [
          "Tidak, tidak usah dilepas kok. Silakan masuk.",
          "Ya, kemarin tidak melepasnya.",
          "Tidak, harus pulang paling lambat jam 5.",
          "Ya, tolong jangan mengambil foto di sini."
        ],
        answer: 0,
        quickAnswer: "Pertanyaan kewajiban ～なければ なりませんか dijawab negatif dengan いいえ、～なくても いいです (tidak usah).",
        explain: "Ini adalah kaidah inti Bab 17: jawaban negatif untuk pertanyaan ～なければ なりません bukan ～てはいけません (dilarang), melainkan ～なくても いいです (tidak harus/tidak usah).",
        optionExplains: [
          "Benar! Memakai bentuk negatif yang tepat untuk menjawab kewajiban: 脱がなくても いいですよ.",
          "Tidak nyambung: memakai bentuk lampau (きのう) padahal yang ditanya aturan ruangan saat ini.",
          "Tidak nyambung: membahas jam pulang, bukan melepas sepatu.",
          "Tidak nyambung: tiba-tiba melarang memotret padahal yang ditanya tentang sepatu."
        ]
      },
      {
        id: "ch17_4",
        mondaiType: "nuance",
        mondaiLabel: "Nuansa & Ekspresi (Nuance)",
        situation: "Pak Lee bertanya kepada kepala bagian mengenai dokumen dan barang bawaan untuk dinas besok.",
        audioLines: [
          {
            speaker: "イー",
            gender: "male",
            slot: 0,
            jp: "課長[かちょう]、あしたの 出張[しゅっちょう]に パスポートを 持[も]って 行[い]かなければ なりませんか。",
            id: "Pak Kepala Bagian, untuk perjalanan dinas besok apakah saya harus membawa paspor?"
          },
          {
            speaker: "課長[かちょう]",
            gender: "male",
            slot: 1,
            jp: "国内[こくない]の 出張[しゅっちょう]ですから、パスポートは 持[も]って 行[い]かなくても いいですよ。でも、健康保険証[けんこうほけんしょう]は 忘[わす]れないで ください。",
            id: "Karena perjalanan dinas dalam negeri, paspor tidak usah dibawa kok. Tetapi, tolong jangan lupa kartu asuransi kesehatan."
          },
          {
            speaker: "イー",
            gender: "male",
            slot: 0,
            jp: "わかりました。今日[きょう] 5時[じ]までに 資料[しりょう]を 出[だ]します。",
            id: "Mengerti. Hari ini saya akan menyerahkan dokumennya paling lambat jam 5."
          }
        ],
        prompt: "正[ただ]しい 説明[せつめい]は どれですか。",
        promptId: "Manakah penjelasan yang benar?",
        options: [
          "イーさんは あした パスポートを 持[も]って 行[い]っては いけません。",
          "イーさんは 健康保険証[けんこうほけんしょう]を 持[も]って 行[い]かなくても いいです。",
          "イーさんは パスポートを 持[も]って 行[い]かなくても いいですが、健康保険証[けんこうほけんしょう]を 持[も]って 行[い]かなければ なりません。",
          "イーさんは 5時[じ]までに パスポートを 出[だ]さなければ なりません。"
        ],
        optionsId: [
          "Pak Lee besok dilarang membawa paspor.",
          "Pak Lee tidak usah membawa kartu asuransi kesehatan.",
          "Pak Lee tidak usah membawa paspor, tetapi harus membawa kartu asuransi kesehatan.",
          "Pak Lee harus menyerahkan paspor paling lambat jam 5."
        ],
        answer: 2,
        quickAnswer: "Bedakan ～なくてもいい (tidak wajib) dengan ～てはいけない (dilarang), serta 忘れないでください (jangan lupa = wajib dibawa).",
        explain: "Poin nuansa Bab 17: 持って 行かなくても いいです berarti 'tidak wajib dibawa' (bukan dilarang seperti 持って 行っては いけません). Sebaliknya, 健康保険証は 忘れないで ください bermakna wajib membawanya (持って 行かなければ なりません).",
        optionExplains: [
          "Salah nuansa: bukan dilarang (～てはいけません), melainkan tidak perlu/tidak wajib (～なくてもいい).",
          "Kebalik: kartu asuransi kesehatan justru tidak boleh dilupakan (wajib dibawa).",
          "Benar! Membedakan dengan tepat antara ketidakhadiran kewajiban (paspor) dan keharusan (kartu asuransi).",
          "Salah objek: yang harus diserahkan paling lambat jam 5 adalah 資料 (dokumen), bukan paspor."
        ]
      }
    ],
    extraSessions: [
      {
        session: 2,
        label: "Situasi Sehari-hari / Kerja",
        title: "Bab 17 (Sesi 2) — Aturan Tempat Kerja, Tenggat & Kesehatan",
        grammarFocus: "V-ない形 / ～ないで ください / ～なければ なりません / ～なくても いいです / までに",
        questions: [
          {
            id: "ch17_s2_1",
            mondaiType: "task",
            mondaiLabel: "Pemahaman Tugas (Task)",
            situation: "Adi, pegawai baru, bertanya tentang aturan memakai ruang istirahat di kantor.",
            audioLines: [
              {
                speaker: "アディ",
                gender: "male",
                slot: 0,
                jp: "すみません、この 部屋[へや]で コーヒーを 飲[の]んでも いいですか。",
                id: "Permisi, apakah boleh minum kopi di ruangan ini?"
              },
              {
                speaker: "先輩[せんぱい]",
                gender: "female",
                slot: 1,
                jp: "ええ、飲[の]んでも いいですよ。でも、においが 強[つよ]い 食[た]べ物[もの]は ここで 食[た]べないで ください。",
                id: "Ya, boleh minum kok. Tetapi, makanan yang baunya kuat tolong jangan dimakan di sini."
              },
              {
                speaker: "アディ",
                gender: "male",
                slot: 0,
                jp: "わかりました。帰[かえ]る まえに、机[つくえ]を 掃除[そうじ]しなければ なりませんか。",
                id: "Mengerti. Apakah harus membersihkan meja sebelum pulang?"
              },
              {
                speaker: "先輩[せんぱい]",
                gender: "female",
                slot: 1,
                jp: "いいえ、掃除[そうじ]の 人[ひと]が しますから、しなくても いいです。でも、電気[でんき]と エアコンは 必[かなら]ず 消[け]さなければ なりません。",
                id: "Tidak, petugas kebersihan yang melakukannya, jadi tidak usah. Tetapi, lampu dan AC wajib dimatikan."
              }
            ],
            prompt: "アディさんは この 部屋[へや]で 何[なに]を しなければ なりませんか。",
            promptId: "Apa yang harus dilakukan Adi di ruangan ini?",
            options: [
              "机[つくえ]を 掃除[そうじ]して、コーヒーを 飲[の]みます。",
              "においが 強[つよ]い 食[た]べ物[もの]を 持[も]って 帰[かえ]ります。",
              "電気[でんき]と エアコンを 消[け]します。",
              "掃除[そうじ]の 人[ひと]を 呼[よ]びます。"
            ],
            optionsId: [
              "Membersihkan meja, lalu minum kopi.",
              "Membawa pulang makanan yang berbau kuat.",
              "Mematikan lampu dan AC.",
              "Memanggil petugas kebersihan."
            ],
            answer: 2,
            quickAnswer: "Kebersihan meja しなくてもいい (tidak wajib), makan makanan berbau kuat 食べないでください (dilarang), dan lampu serta AC 消さなければなりません (wajib dimatikan).",
            explain: "Soal ini membedakan tiga aturan Bab 17: boleh (飲んでもいい), larangan (食べないでください), tidak wajib (しなくてもいい), dan kewajiban (消さなければなりません).",
            optionExplains: [
              "Salah: membersihkan meja tidak wajib dilakukan (しなくてもいい).",
              "Salah: tidak ada instruksi membawa pulang makanan.",
              "Benar! Mematikan lampu dan AC adalah kewajiban yang disebutkan (消さなければなりません).",
              "Salah: tidak diminta memanggil petugas kebersihan."
            ]
          },
          {
            id: "ch17_s2_2",
            mondaiType: "point",
            mondaiLabel: "Poin Penting (Point)",
            situation: "Bu Karina menanyakan batas waktu dan kelengkapan laporan proyek kepada kepala bagian.",
            audioLines: [
              {
                speaker: "カリナ",
                gender: "female",
                slot: 0,
                jp: "課長[かちょう]、この レポートは 金曜日[きんようび]までに 出[だ]さなければ なりませんか。",
                id: "Pak Kepala Bagian, apakah laporan ini harus diserahkan paling lambat hari Jumat?"
              },
              {
                speaker: "課長[かちょう]",
                gender: "male",
                slot: 1,
                jp: "あ、あしたから 出張[しゅっちょう]ですね。じゃ、今日[きょう]の 夕方[ゆうがた] 4時[じ]までに 出[だ]して ください。",
                id: "Oh, mulai besok dinas luar ya. Kalau begitu, tolong serahkan hari ini paling lambat jam 4 sore."
              },
              {
                speaker: "カリナ",
                gender: "female",
                slot: 0,
                jp: "はい。写真[しゃしん]も 今[いま] 全部[ぜんぶ] 入[い]れなければ なりませんか。",
                id: "Baik. Apakah fotonya juga harus dimasukkan semua sekarang?"
              },
              {
                speaker: "課長[かちょう]",
                gender: "male",
                slot: 1,
                jp: "いいえ、写真[しゃしん]は 来週[らいしゅう]でも いいですから、今日[きょう]は 入[い]れなくても いいですよ。",
                id: "Tidak, foto minggu depan juga tidak apa-apa, jadi hari ini tidak usah dimasukkan kok."
              }
            ],
            prompt: "カリナさんは 今日[きょう]の 4時[じ]までに 何[なに]を しなければ なりませんか。",
            promptId: "Apa yang harus dilakukan Bu Karina paling lambat jam 4 hari ini?",
            options: [
              "写真[しゃしん]を 入[い]れないで、レポートを 出[だ]します。",
              "写真[しゃしん]を 全部[ぜんぶ] 入[い]れてから、レポートを 出[だ]します。",
              "金曜日[きんようび]まで 待[ま]ってから、レポートを 出[だ]します。",
              "出張[しゅっちょう]の 切符[きっぷ]を 買[か]います。"
            ],
            optionsId: [
              "Menyerahkan laporan tanpa memasukkan foto.",
              "Setelah memasukkan semua foto, menyerahkan laporan.",
              "Menunggu sampai hari Jumat, lalu menyerahkan laporan.",
              "Membeli tiket perjalanan dinas."
            ],
            answer: 0,
            quickAnswer: "Tenggat laporan maju ke jam 4 sore hari ini (今日の4時までに), sedangkan foto tidak usah dimasukkan hari ini (入れなくてもいい).",
            explain: "Perhatikan perubahan tenggat dari hari Jumat menjadi hari ini jam 4 sore (今日の夕方4時までに), serta kelonggaran untuk foto yang tidak wajib dimasukkan hari ini.",
            optionExplains: [
              "Benar! Menyerahkan laporan hari ini paling lambat jam 4 tanpa perlu memasukkan foto.",
              "Salah: foto tidak usah dimasukkan hari ini (来週でもいい).",
              "Salah: karena mulai besok dinas luar, laporan diminta hari ini, bukan Jumat.",
              "Salah: tidak ada pembahasan membeli tiket dalam dialog."
            ]
          },
          {
            id: "ch17_s2_3",
            mondaiType: "quick_response",
            mondaiLabel: "Respons Cepat (Quick Response)",
            situation: "Pegawai baru bertanya apakah besok harus memakai jas saat kunjungan ke pabrik.",
            audioLines: [
              {
                speaker: "サントス",
                gender: "male",
                slot: 0,
                jp: "あしたの 工場[こうじょう] 見学[けんがく]は スーツを 着[き]て 行[い]かなければ なりませんか。",
                id: "Untuk peninjauan pabrik besok, apakah harus pergi memakai jas?"
              }
            ],
            prompt: "先輩[せんぱい]の 返事[へんじ]で 正[ただ]しいのは どれですか。",
            promptId: "Manakah balasan senior yang paling tepat?",
            options: [
              "はい、きのう スーツを 買[か]いました。",
              "いいえ、工場[こうじょう]で 写真[しゃしん]を 撮[と]らないで ください。",
              "いいえ、あしたは 工場[こうじょう]へ 行[い]きませんでした。",
              "いいえ、着[き]て 行[い]かなくても いいですよ。楽[らく]な 服[ふく]で 大丈夫[だいじょうぶ]です。"
            ],
            optionsId: [
              "Ya, kemarin membeli jas.",
              "Tidak, tolong jangan memotret di pabrik.",
              "Tidak, besok tidak pergi ke pabrik.",
              "Tidak, tidak usah memakai jas kok. Pakai baju yang nyaman tidak apa-apa."
            ],
            answer: 3,
            quickAnswer: "Pertanyaan kewajiban ～なければ なりませんか dijawab negatif dengan いいえ、～なくても いいですよ.",
            explain: "Kaidah Bab 17: jawaban negatif untuk pertanyaan ～なければ なりませんか adalah ～なくても いいです (tidak wajib/tidak usah).",
            optionExplains: [
              "Tidak nyambung: menjawab waktu membeli jas.",
              "Tidak nyambung: melarang memotret padahal yang ditanya aturan berpakaian.",
              "Salah kala: memakai bentuk lampau (行きませんでした) untuk rencana besok.",
              "Benar! Memakai pola なくてもいいです dengan tepat dan lanjutannya alami."
            ]
          },
          {
            id: "ch17_s2_4",
            mondaiType: "nuance",
            mondaiLabel: "Nuansa & Ekspresi (Nuance)",
            situation: "Petugas pabrik menjelaskan aturan keselamatan kepada para peserta kunjungan.",
            audioLines: [
              {
                speaker: "係員[かかりいん]",
                gender: "male",
                slot: 0,
                jp: "みなさんに お願[ねが]いが あります。工場[こうじょう]の 中[なか]では 危[あぶ]ないですから、機械[きかい]に さわらないで ください。",
                id: "Ada permohonan untuk semuanya. Di dalam pabrik berbahaya, jadi tolong jangan menyentuh mesin."
              },
              {
                speaker: "マリア",
                gender: "female",
                slot: 1,
                jp: "メモを 取[と]っても いいですか。",
                id: "Apakah boleh mencatat?"
              },
              {
                speaker: "係員[かかりいん]",
                gender: "male",
                slot: 0,
                jp: "ええ、メモは 取[と]っても いいですよ。でも、カメラで 写真[しゃしん]は 撮[と]らないで ください。それから、ヘルメットは 必[かなら]ず かぶらなければ なりません。",
                id: "Ya, mencatat boleh kok. Tetapi, tolong jangan mengambil foto dengan kamera. Lalu, helm wajib dipakai."
              }
            ],
            prompt: "工場[こうじょう]の 中[なか]の ルールと 合[あ]って いるのは どれですか。",
            promptId: "Manakah yang sesuai dengan aturan di dalam pabrik?",
            options: [
              "メモを 取[と]っては いけませんが、写真[しゃしん]を 撮[と]っても いいです。",
              "ヘルメットを かぶらなければ なりませんが、メモを 取[と]っても いいです。",
              "機械[きかい]に さわっても いいですが、写真[しゃしん]を 撮[と]らないで ください。",
              "ヘルメットは かぶらなくても いいです。"
            ],
            optionsId: [
              "Dilarang mencatat, tetapi boleh mengambil foto.",
              "Harus memakai helm, dan boleh mencatat.",
              "Boleh menyentuh mesin, tetapi jangan mengambil foto.",
              "Tidak usah memakai helm."
            ],
            answer: 1,
            quickAnswer: "Aturan pabrik: boleh mencatat (とってもいい), dilarang menyentuh mesin & memotret (ないでください), wajib pakai helm (かぶらなければなりません).",
            explain: "Perhatikan perbedaan nuansa antara izin (～てもいい), larangan (～ないでください), dan kewajiban (～なければなりません) pada keempat item dalam penjelasan petugas.",
            optionExplains: [
              "Terbalik: mencatat justru diperbolehkan, sedangkan memotret dilarang.",
              "Benar! Memakai helm wajib dan mencatat diperbolehkan.",
              "Salah: menyentuh mesin dilarang karena berbahaya.",
              "Salah: helm wajib dipakai (かぶらなければなりません)."
            ]
          }
        ]
      },
      {
        session: 3,
        label: "Tantangan Gaya Ujian",
        title: "Bab 17 (Sesi 3) — Tantangan Aturan, Tenggat & Pengecualian",
        grammarFocus: "～ないで ください / ～なければ なりません / ～なくても いいです / までに",
        questions: [
          {
            id: "ch17_s3_1",
            mondaiType: "task",
            mondaiLabel: "Pemahaman Tugas (Task)",
            situation: "Seorang mahasiswa asing bertanya di loket balai kota mengenai dokumen pengajuan kartu anggota.",
            audioLines: [
              {
                speaker: "学生[がくせい]",
                gender: "male",
                slot: 0,
                jp: "すみません、この 書類[しょるい]は いつまでに 出[だ]さなければ なりませんか。",
                id: "Permisi, dokumen ini paling lambat harus diserahkan kapan?"
              },
              {
                speaker: "職員[しょくいん]",
                gender: "female",
                slot: 1,
                jp: "今月[こんげつ]の 20日[はつか]までに 出[だ]して ください。それから、パスポートの コピーも 必要[ひつよう]です。",
                id: "Tolong serahkan paling lambat tanggal 20 bulan ini. Lalu, fotokopi paspor juga diperlukan."
              },
              {
                speaker: "学生[がくせい]",
                gender: "male",
                slot: 0,
                jp: "あのう、わたしは 留学生[りゅうがくせい]で、学生証[がくせいしょう]を 持[も]って います。",
                id: "Anu, saya mahasiswa asing dan membawa kartu mahasiswa."
              },
              {
                speaker: "職員[しょくいん]",
                gender: "female",
                slot: 1,
                jp: "あ、学生[がくせい]ですか。それなら、パスポートの コピーは 出[だ]さなくても いいですよ。学生証[がくせいしょう]を 見[み]せて ください。ただ、この 紙[かみ]には ペンで 書[か]かないで ください。鉛筆[えんぴつ]で お願[ねが]いします。",
                id: "Oh, mahasiswa ya. Kalau begitu, fotokopi paspor tidak usah diserahkan kok. Tolong perlihatkan kartu mahasiswa. Hanya saja, di kertas ini jangan menulis dengan pena. Tolong pakai pensil."
              }
            ],
            prompt: "学生[がくせい]は 何[なに]を しなければ なりませんか。",
            promptId: "Apa yang harus dilakukan mahasiswa tersebut?",
            options: [
              "20日[はつか]までに パスポートの コピーを 出[だ]して、ペンで 書[か]きます。",
              "学生証[がくせいしょう]を 見[み]せて、鉛筆[えんぴつ]で 書[か]いて、今月[こんげつ]の 20日[はつか]までに 書類[しょるい]を 出[だ]します。",
              "パスポートの コピーと 学生証[がくせいしょう]を 鉛筆[えんぴつ]で 書[か]きます。",
              "今月[こんげつ]の 20日[はつか]を 過[す]ぎてから、ペンで 書類[しょるい]を 出[だ]します。"
            ],
            optionsId: [
              "Menyerahkan fotokopi paspor paling lambat tanggal 20 dan menulis dengan pena.",
              "Memperlihatkan kartu mahasiswa, menulis dengan pensil, dan menyerahkan dokumen paling lambat tanggal 20 bulan ini.",
              "Menulis fotokopi paspor dan kartu mahasiswa dengan pensil.",
              "Setelah lewat tanggal 20 bulan ini, menyerahkan dokumen dengan pena."
            ],
            answer: 1,
            quickAnswer: "Pengecualian mahasiswa: tak perlu fotokopi paspor (出さなくてもいい), cukup tunjukkan kartu mahasiswa, tulis pakai pensil (ペンで書かないで), serahkan s.d. tanggal 20.",
            explain: "Dalam soal gaya ujian, informasi umum sering memiliki pengecualian (それなら～なくてもいい). Karena dia mahasiswa, fotokopi paspor dikecualikan, tetapi harus menulis dengan pensil (dilarang pakai pena) dan menyerahkan paling lambat tanggal 20.",
            optionExplains: [
              "Salah di dua hal: bebas fotokopi paspor dan dilarang menulis dengan pena.",
              "Benar! Memenuhi ketiga syarat akhir bagi mahasiswa.",
              "Tidak logis: kartu mahasiswa dan fotokopi paspor bukan ditulis dengan pensil.",
              "Salah tenggat dan alat tulis: maksimal tanggal 20 dan harus pakai pensil."
            ]
          },
          {
            id: "ch17_s3_2",
            mondaiType: "point",
            mondaiLabel: "Poin Penting (Point)",
            situation: "Seorang apoteker menjelaskan aturan minum dua jenis obat kepada Pak Lee.",
            audioLines: [
              {
                speaker: "薬剤師[やくざいし]",
                gender: "female",
                slot: 0,
                jp: "イーさん、今日[きょう]は 二[ふた]つの 薬[くすり]を 出[だ]しますね。白[しろ]い 薬[くすり]は 朝[あさ]と 夜[よる] ごはんの あとで 飲[の]んで ください。昼[ひる]は 飲[の]まなくても いいです。",
                id: "Pak Lee, hari ini saya berikan dua jenis obat ya. Obat putih silakan diminum pagi dan malam setelah makan. Siang tidak usah diminum."
              },
              {
                speaker: "イー",
                gender: "male",
                slot: 1,
                jp: "はい。こちらの 青[あお]い 薬[くすり]も 毎日[まいにち] 飲[の]まなければ なりませんか。",
                id: "Baik. Apakah obat biru yang ini juga harus diminum setiap hari?"
              },
              {
                speaker: "薬剤師[やくざいし]",
                gender: "female",
                slot: 0,
                jp: "いいえ、青[あお]い 薬[くすり]は おなかが 痛[いた]い ときだけ 飲[の]んで ください。痛[いた]くない ときは 飲[の]まないで ください。",
                id: "Tidak, obat biru silakan diminum hanya ketika perut sakit saja. Ketika tidak sakit tolong jangan diminum."
              }
            ],
            prompt: "おなかが 痛[いた]くない 昼[ひる]、イーさんは どの 薬[くすり]を 飲[の]みますか。",
            promptId: "Pada siang hari ketika perut tidak sakit, obat manakah yang diminum Pak Lee?",
            options: [
              "白[しろ]い 薬[くすり]だけ 飲[の]みます。",
              "青[あお]い 薬[くすり]だけ 飲[の]みます。",
              "白[しろ]い 薬[くすり]も 青[あお]い 薬[くすり]も 飲[の]みます。",
              "どちらも 飲[の]みません。"
            ],
            optionsId: [
              "Hanya minum obat putih.",
              "Hanya minum obat biru.",
              "Minum baik obat putih maupun obat biru.",
              "Tidak minum kedua-duanya."
            ],
            answer: 3,
            quickAnswer: "Siang: obat putih tidak usah diminum (昼は飲まなくてもいい). Perut tidak sakit: obat biru jangan diminum (痛くないときは飲まないで).",
            explain: "Soal ini menguji kemampuan menyaring dua syarat sekaligus: kondisi waktu (siang → obat putih tidak diminum) dan kondisi gejala (tidak sakit perut → obat biru dilarang diminum), sehingga hasilnya tidak minum keduanya.",
            optionExplains: [
              "Salah: obat putih hanya untuk pagi dan malam, siang tidak usah diminum.",
              "Salah: obat biru hanya diminum saat perut sakit.",
              "Salah: pada kondisi tersebut keduanya tidak diminum.",
              "Benar! Baik obat putih maupun biru tidak diminum pada siang hari saat tidak sakit perut."
            ]
          },
          {
            id: "ch17_s3_3",
            mondaiType: "quick_response",
            mondaiLabel: "Respons Cepat (Quick Response)",
            situation: "Seorang rekan kerja menanyakan batas waktu penyerahan dokumen rapat.",
            audioLines: [
              {
                speaker: "佐藤[さとう]",
                gender: "female",
                slot: 0,
                jp: "すみません、この 資料[しりょう]は いつまでに コピーしなければ なりませんか。",
                id: "Permisi, dokumen ini paling lambat harus difotokopi kapan ya?"
              }
            ],
            prompt: "正[ただ]しい 返事[へんじ]は どれですか。",
            promptId: "Manakah balasan yang paling tepat?",
            options: [
              "いいえ、全部[ぜんぶ]で 20枚[まい] コピーして ください。",
              "あしたの 朝[あさ] 9時[じ]から 5時[じ]まで 会議[かいぎ]が あります。",
              "今日[きょう]の 午後[ごご] 3時[じ]までに お願[ねが]いします。",
              "はい、コピー機[き]は 2階[かい]に あります。"
            ],
            optionsId: [
              "Tidak, tolong fotokopi semuanya 20 lembar.",
              "Besok ada rapat dari jam 9 pagi sampai jam 5.",
              "Tolong paling lambat jam 3 sore hari ini.",
              "Ya, mesin fotokopinya ada di lantai 2."
            ],
            answer: 2,
            quickAnswer: "Pertanyaan いつまでに (paling lambat kapan) harus dijawab dengan batas waktu menggunakan partikel までに.",
            explain: "Bedakan partikel までに (batas waktu paling lambat untuk aksi selesai) dengan ～から～まで (rentang durasi berlangsungnya kegiatan). Jawaban yang tepat adalah 今日の午後3時までに.",
            optionExplains: [
              "Salah: menjawab jumlah lembar (何枚), bukan batas waktu.",
              "Pengecoh: memakai ～まで untuk durasi rapat, bukan tenggat fotokopi.",
              "Benar! Menjawab tepat pertanyaan いつまでに dengan tenggat jam 3 sore hari ini.",
              "Salah: menjawab lokasi mesin fotokopi (どこ)."
            ]
          },
          {
            id: "ch17_s3_4",
            mondaiType: "nuance",
            mondaiLabel: "Nuansa & Ekspresi (Nuance)",
            situation: "Pak Yamada memberitahu Bu Sato mengenai jadwal akhir pekan dan tugas laporan.",
            audioLines: [
              {
                speaker: "山田[やまだ]",
                gender: "male",
                slot: 0,
                jp: "佐藤[さとう]さん、今週[こんしゅう]の 仕事[しごと]は もう 終[お]わりましたか。",
                id: "Bu Sato, pekerjaan minggu ini apakah sudah selesai?"
              },
              {
                speaker: "佐藤[さとう]",
                gender: "female",
                slot: 1,
                jp: "あ、あと 少[すこ]し 残[のこ]って います。土曜日[どようび]も 会社[かいしゃ]へ 来[こ]なければ なりませんか。",
                id: "Oh, masih tersisa sedikit. Apakah hari Sabtu juga saya harus datang ke kantor?"
              },
              {
                speaker: "山田[やまだ]",
                gender: "male",
                slot: 0,
                jp: "いいえ、土曜日[どようび]は 来[こ]なくても いいですよ。うちで できますから。ただ、月曜日[げつようび]の 朝[あさ] 9時[じ]までに メールを 忘[わす]れないで 送[おく]って ください。",
                id: "Tidak, hari Sabtu tidak usah datang kok. Soalnya bisa dikerjakan di rumah. Hanya saja, paling lambat Senin pagi jam 9 jangan lupa kirim emailnya ya."
              }
            ],
            prompt: "佐藤[さとう]さんに ついて 正[ただ]しいのは どれですか。",
            promptId: "Manakah pernyataan yang benar tentang Bu Sato?",
            options: [
              "土曜日[どようび]に 会社[かいしゃ]へ 来[こ]なくても いいですが、月曜日[げつようび]の 朝[あさ] 9時[じ]までに メールを 送[おく]らなければ なりません。",
              "土曜日[どようび]に 会社[かいしゃ]へ 来[こ]ては いけませんから、今日[きょう] 仕事[しごと]を 終[お]わります。",
              "土曜日[どようび]の 朝[あさ] 9時[じ]までに 会社[かいしゃ]へ 来[こ]なければ なりません。",
              "仕事[しごと]は もう 全部[ぜんぶ] 終[お]わりましたから、メールを 送[おく]らなくても いいです。"
            ],
            optionsId: [
              "Tidak usah datang ke kantor pada hari Sabtu, tetapi harus mengirim email paling lambat Senin pagi jam 9.",
              "Dilarang datang ke kantor pada hari Sabtu, jadi menyelesaikan pekerjaan hari ini.",
              "Harus datang ke kantor paling lambat Sabtu pagi jam 9.",
              "Pekerjaan sudah selesai semua, jadi tidak usah mengirim email."
            ],
            answer: 0,
            quickAnswer: "Sabtu tidak wajib ke kantor (来なくてもいい ≠ 来てはいけない), tetapi wajib mengirim email paling lambat Senin jam 9 (忘れないで送ってください).",
            explain: "Ujian sering menguji perbedaan nuansa antara ～なくてもいい (tidak usah/boleh tidak) dan ～てはいけない (dilarang). Di sini Bu Sato boleh tidak datang hari Sabtu dan mengerjakannya di rumah, tetapi wajib mengirim email Senin pagi.",
            optionExplains: [
              "Benar! Membedakan dengan tepat antara bebas ke kantor hari Sabtu dan kewajiban kirim email Senin pagi.",
              "Salah nuansa: bukan dilarang datang (来てはいけない), melainkan tidak usah datang (来なくてもいい).",
              "Salah hari dan kewajiban: jam 9 Senin adalah tenggat email, bukan jam datang hari Sabtu.",
              "Salah fakta: pekerjaan masih tersisa sedikit dan email tetap wajib dikirim."
            ]
          }
        ]
      }
    ]
  };

  window.MNN_CHOUKAI["18"] = {
    bab: 18,
    title: "Bab 18 — Bentuk Kamus (辞書形), Kemampuan (～ことができます), Hobi & ～まえに",
    grammarFocus: "V-辞書形 / N・V-辞書形 ことが できます / しゅみは ～ことです / Nの・V-辞書形 まえに",
    questions: [
      {
        id: "ch18_1",
        mondaiType: "point",
        mondaiLabel: "Poin Penting (Point)",
        situation: "Bu Maria dan Pak Santos mengobrol tentang kemampuan bahasa Jepang dan hobi masing-masing.",
        audioLines: [
          {
            speaker: "マリア",
            gender: "female",
            slot: 0,
            jp: "サントスさんは 日本語[にほんご]が 上手[じょうず]ですね。漢字[かんじ]も 読[よ]む ことが できますか。",
            id: "Pak Santos bahasa Jepangnya pandai ya. Apakah bisa membaca kanji juga?"
          },
          {
            speaker: "サントス",
            gender: "male",
            slot: 1,
            jp: "ひらがなと カタカナは 読[よ]む ことが できますが、漢字[かんじ]は まだ なかなか 読[よ]む ことが できません。",
            id: "Hiragana dan katakana saya bisa baca, tetapi kanji masih susah untuk dibaca."
          },
          {
            speaker: "マリア",
            gender: "female",
            slot: 0,
            jp: "そうですか。サントスさんの 趣味[しゅみ]は 何[なん]ですか。",
            id: "Begitu ya. Hobi Pak Santos apa?"
          },
          {
            speaker: "サントス",
            gender: "male",
            slot: 1,
            jp: "古[ふる]い 切手[きって]を 集[あつ]める ことです。マリアさんは？",
            id: "Mengumpulkan prangko tua. Kalau Bu Maria?"
          },
          {
            speaker: "マリア",
            gender: "female",
            slot: 0,
            jp: "わたしは ピアノを 弾[ひ]く ことです。毎日[まいにち] うちで 弾[ひ]いて います。",
            id: "Hobi saya bermain piano. Setiap hari saya memainkannya di rumah."
          }
        ],
        prompt: "サントスさんは 何[なに]が できますか。また、趣味[しゅみ]は 何[なん]ですか。",
        promptId: "Apa yang bisa dilakukan Pak Santos, dan apa hobinya?",
        options: [
          "漢字[かんじ]を 読[よ]む ことが できて、趣味[しゅみ]は ピアノを 弾[ひ]く ことです。",
          "ひらがなを 読[よ]む ことが できませんが、趣味[しゅみ]は 切手[きって]を 集[あつ]める ことです。",
          "ひらがなと カタカナを 読[よ]む ことが できて、趣味[しゅみ]は 古[ふる]い 切手[きって]を 集[あつ]める ことです。",
          "日本語[にほんご]の 新聞[しんぶん]を 全部[ぜんぶ] 読[よ]む ことが できます。"
        ],
        optionsId: [
          "Bisa membaca kanji, dan hobinya bermain piano.",
          "Tidak bisa membaca hiragana, tetapi hobinya mengumpulkan prangko.",
          "Bisa membaca hiragana dan katakana, dan hobinya mengumpulkan prangko tua.",
          "Bisa membaca seluruh koran bahasa Jepang."
        ],
        answer: 2,
        quickAnswer: "Santos bisa membaca ひらがな・カタカナ (tidak/belum bisa kanji), dan hobinya adalah 古い 切手を 集める こと.",
        explain: "Kalimat ini menggabungkan dua pola Bab 18: V-辞書形 + ことが できます (kemampuan) dan 趣味は V-辞書形 + ことです (hobi). Perhatikan kata なかなか + bentuk negatif (tidak mudah / belum bisa membaca kanji) serta tertukarnya hobi antara Maria (piano) dan Santos (prangko).",
        optionExplains: [
          "Salah: Santos belum bisa membaca kanji, dan bermain piano adalah hobi Maria.",
          "Salah: Santos justru bisa membaca hiragana dan katakana.",
          "Benar! Sesuai kemampuan dan hobi Pak Santos dalam percakapan.",
          "Salah: belum bisa membaca kanji sehingga tidak mungkin bisa membaca seluruh koran Jepang."
        ]
      },
      {
        id: "ch18_2",
        mondaiType: "task",
        mondaiLabel: "Pemahaman Tugas (Task)",
        situation: "Bu Karina berkonsultasi dengan petugas agen perjalanan sebelum berangkat ke Prancis.",
        audioLines: [
          {
            speaker: "カリナ",
            gender: "female",
            slot: 0,
            jp: "来月[らいげつ] フランスへ 旅行[りょこう]に 行[い]きます。旅行[りょこう]の まえに、何[なに]を しなければ なりませんか。",
            id: "Bulan depan saya pergi berwisata ke Prancis. Sebelum perjalanan, apa yang harus saya lakukan?"
          },
          {
            speaker: "係員[かかりいん]",
            gender: "male",
            slot: 1,
            jp: "日本[にほん]を 出[で]る まえに、まず ホテルを 予約[よやく]して ください。それから、飛行機[ひこうき]に 乗[の]る まえに、空港[くうこう]で 現金[げんきん]を 換[か]えなければ なりません。",
            id: "Sebelum meninggalkan Jepang, pertama silakan pesan hotel dulu. Lalu, sebelum naik pesawat, harus menukar uang tunai di bandara."
          },
          {
            speaker: "カリナ",
            gender: "female",
            slot: 0,
            jp: "はい、わかりました。じゃ、今日[きょう] うちへ 帰[かえ]る まえに、ホテルを 予約[よやく]します。",
            id: "Baik, mengerti. Kalau begitu, hari ini sebelum pulang ke rumah saya akan memesan hotel."
          }
        ],
        prompt: "カリナさんは 今日[きょう] まず 何[なに]を しますか。",
        promptId: "Hari ini apa yang pertama-tama akan dilakukan Bu Karina?",
        options: [
          "うちへ 帰[かえ]る まえに、ホテルを 予約[よやく]します。",
          "うちへ 帰[かえ]ってから、ホテルを 予約[よやく]します。",
          "空港[くうこう]で 現金[げんきん]を 換[か]えてから、ホテルを 予約[よやく]します。",
          "飛行機[ひこうき]に 乗[の]ってから、現金[げんきん]を 換[か]えます。"
        ],
        optionsId: [
          "Sebelum pulang ke rumah, memesan hotel.",
          "Setelah pulang ke rumah, memesan hotel.",
          "Setelah menukar uang tunai di bandara, memesan hotel.",
          "Setelah naik pesawat, menukar uang tunai."
        ],
        answer: 0,
        quickAnswer: "Karina berkata: うちへ 帰る まえに、ホテルを 予約します (memesan hotel dulu sebelum pulang).",
        explain: "Pola Bab 18 V1-辞書形 + まえに、V2 berarti 'sebelum V1, melakukan V2' (V2 terjadi lebih dulu daripada V1). Di sini 帰る まえに、予約します artinya memesan hotel lebih dulu sebelum pulang ke rumah.",
        optionExplains: [
          "Benar! Memesan hotel dilakukan sebelum pulang ke rumah (帰る まえに).",
          "Salah pola waktu: 帰ってから berarti pulang dulu baru memesan, kebalikan dari 帰る まえに.",
          "Salah urutan: menukar uang di bandara dilakukan saat mau naik pesawat, bukan sebelum memesan hotel.",
          "Salah: menukar uang dilakukan di bandara sebelum naik pesawat (乗る まえに), bukan setelahnya."
        ]
      },
      {
        id: "ch18_3",
        mondaiType: "quick_response",
        mondaiLabel: "Respons Cepat (Quick Response)",
        situation: "Bu Kimura bertanya apakah Pak Miller bisa mengemudikan mobil.",
        audioLines: [
          {
            speaker: "木村[きむら]",
            gender: "female",
            slot: 0,
            jp: "ミラーさん、車[くるま]を 運転[うんてん]する ことが できますか。",
            id: "Pak Miller, apakah Anda bisa menyetir mobil?"
          }
        ],
        prompt: "ミラーさんの 返事[へんじ]で 一番[いちばん] いいのは どれですか。",
        promptId: "Manakah balasan Pak Miller yang paling tepat?",
        options: [
          "はい、車[くるま]を 買[か]う まえに 帰[かえ]ります。",
          "いいえ、趣味[しゅみ]は 車[くるま]を 洗[あら]う ことです。",
          "はい、昨日[きのう] 工場[こうじょう]を 見学[けんがく]しました。",
          "はい、できます。でも、日本[にほん]では まだ 運転[うんてん]して いません。"
        ],
        optionsId: [
          "Ya, pulang sebelum membeli mobil.",
          "Tidak, hobi saya mencuci mobil.",
          "Ya, kemarin meninjau pabrik.",
          "Ya, bisa. Tetapi, di Jepang saya belum menyetir."
        ],
        answer: 3,
        quickAnswer: "Pertanyaan kemampuan ～ことが できますか dijawab singkat dengan はい、できます atau いいえ、できません.",
        explain: "Dalam percakapan Bab 18, pertanyaan V-辞書形 ことが できますか dijawab dengan はい、できます (ya, bisa) atau いいえ、できません (tidak bisa), lalu boleh ditambah keterangan tambahan yang relevan.",
        optionExplains: [
          "Tidak nyambung: membahas pulang sebelum beli mobil, bukan menjawab bisa menyetir atau tidak.",
          "Tidak nyambung: ditanya kemampuan menyetir, malah menjawab hobi mencuci mobil.",
          "Tidak nyambung: menjawab aktivitas meninjau pabrik kemarin.",
          "Benar! Menjawab langsung kemampuan (はい、できます) dan menambah informasi yang wajar."
        ]
      },
      {
        id: "ch18_4",
        mondaiType: "nuance",
        mondaiLabel: "Nuansa & Ekspresi (Nuance)",
        situation: "Bu Sato dan Pak Gupta mengobrol tentang kebiasaan menulis buku harian berbahasa Jepang.",
        audioLines: [
          {
            speaker: "佐藤[さとう]",
            gender: "female",
            slot: 0,
            jp: "グプタさんは 毎日[まいにち] 日本語[にほんご]で 日記[にっき]を 書[か]いて いますか。",
            id: "Pak Gupta, apakah setiap hari menulis buku harian dalam bahasa Jepang?"
          },
          {
            speaker: "グプタ",
            gender: "male",
            slot: 1,
            jp: "いいえ、書[か]きたいですが、仕事[しごと]が 忙[いそが]しくて、なかなか 書[か]く ことが できません。寝[ね]る まえに 15分[ふん]だけ 書[か]きたいです。",
            id: "Tidak, ingin menulis sih, tetapi pekerjaan sibuk sehingga susah sekali bisa menulisnya. Sebelum tidur saya ingin menulis 15 menit saja."
          },
          {
            speaker: "佐藤[さとう]",
            gender: "female",
            slot: 0,
            jp: "そうですか。毎日[まいにち] 少[すこ]しずつ 頑張[がんば]って ください。",
            id: "Begitu ya. Setiap hari semangat sedikit demi sedikit ya."
          }
        ],
        prompt: "グプタさんは どうして 日記[にっき]を 書[か]く ことが できませんか。",
        promptId: "Mengapa Pak Gupta tidak bisa menulis buku harian?",
        options: [
          "日本語[にほんご]の 日記[にっき]が 嫌[きら]いだからです。",
          "仕事[しごと]が 忙[いそが]しくて、時間[じかん]が あまり ないからです。",
          "寝[ね]る まえに、いつも ピアノを 弾[ひ]くからです。",
          "もう 15分[ふん] 日記[にっき]を 書[か]きましたから、書[か]きません。"
        ],
        optionsId: [
          "Karena tidak suka buku harian bahasa Jepang.",
          "Karena pekerjaannya sibuk sehingga tidak banyak punya waktu.",
          "Karena sebelum tidur selalu bermain piano.",
          "Karena sudah menulis buku harian selama 15 menit, jadi tidak menulis lagi."
        ],
        answer: 1,
        quickAnswer: "Kata なかなか + bentuk negatif menandakan 'sulit terwujud meski ingin', dan alasannya adalah 仕事が 忙しくて (pekerjaan sibuk).",
        explain: "Kata keterangan なかなか (Bab 18) selalu berpasangan dengan kalimat negatif (できません) untuk menunjukkan bahwa pembicara sebenarnya ingin melakukan sesuatu (書きたいですが), tetapi terhalang kondisi (仕事が 忙しくて) sehingga tidak mudah terwujud.",
        optionExplains: [
          "Salah nuansa: Pak Gupta justru bilang 書きたい (ingin menulis), bukan benci/tidak suka.",
          "Benar! Alasan langsung yang disebutkan adalah pekerjaan yang sibuk sehingga sulit menyempatkan waktu.",
          "Salah: tidak ada pembahasan bermain piano dalam dialog ini.",
          "Salah: 15分だけ 書きたいです adalah harapan/keinginan (ingin menulis 15 menit), bukan sesuatu yang sudah selesai dikerjakan."
        ]
      }
    ],
    extraSessions: [
      {
        session: 2,
        label: "Situasi Sehari-hari / Kerja",
        title: "Bab 18 (Sesi 2) — Kemampuan Kerja, Hobi & Persiapan Sebelum Acara",
        grammarFocus: "V-辞書形 / N・V-辞書形 ことが できます / 趣味は ～ことです / Nの・V-辞書形 まえに",
        questions: [
          {
            id: "ch18_s2_1",
            mondaiType: "task",
            mondaiLabel: "Pemahaman Tugas (Task)",
            situation: "Bu Kimura memberi arahan persiapan rapat kepada Pak Adi sebelum para tamu tiba.",
            audioLines: [
              {
                speaker: "木村[きむら]",
                gender: "female",
                slot: 0,
                jp: "アディさん、午後[ごご]の 会議[かいぎ]の まえに、会議室[かいぎしつ]の パソコンを 準備[じゅんび]して ください。",
                id: "Pak Adi, sebelum rapat siang nanti, tolong siapkan komputer di ruang rapat."
              },
              {
                speaker: "アディ",
                gender: "male",
                slot: 1,
                jp: "はい、わかりました。お茶[ちゃ]と おかしも 準備[じゅんび]しますか。",
                id: "Baik, mengerti. Apakah teh dan kue juga disiapkan?"
              },
              {
                speaker: "木村[きむら]",
                gender: "female",
                slot: 0,
                jp: "ええ、お客[きゃく]さんが 来[く]る まえに、お茶[ちゃ]を 入[い]れて ください。おかしは 会議[かいぎ]が 始[はじ]まってから 出[だ]しますから、今[いま] 出[だ]さなくても いいですよ。",
                id: "Ya, sebelum tamu datang, silakan seduh tehnya. Kue akan dikeluarkan setelah rapat dimulai, jadi sekarang tidak usah dikeluarkan kok."
              }
            ],
            prompt: "アディさんは お客[きゃく]さんが 来[く]る まえに 何[なに]を しますか。",
            promptId: "Apa yang dilakukan Pak Adi sebelum tamu datang?",
            options: [
              "おかしを 出[だ]して、会議[かいぎ]を 始[はじ]めます。",
              "パソコンを 準備[じゅんび]して、お茶[ちゃ]を 入[い]れます。",
              "お茶[ちゃ]を 飲[の]んでから、パソコンを 準備[じゅんび]します。",
              "会議[かいぎ]が 始[はじ]まってから、パソコンを 準備[じゅんび]します。"
            ],
            optionsId: [
              "Mengeluarkan kue dan memulai rapat.",
              "Menyiapkan komputer dan menyeduh teh.",
              "Setelah minum teh, menyiapkan komputer.",
              "Setelah rapat dimulai, menyiapkan komputer."
            ],
            answer: 1,
            quickAnswer: "Sebelum rapat/tamu datang (まえに): siapkan komputer dan seduh teh. Kue dikeluarkan nanti setelah rapat dimulai (始まってから).",
            explain: "Perhatikan perbedaan penanda waktu: まえに menandakan kegiatan yang harus selesai lebih dulu (menyiapkan komputer dan menyeduh teh), sedangkan ～てから menandakan kegiatan setelah rapat dimulai (mengeluarkan kue).",
            optionExplains: [
              "Salah waktu: kue baru dikeluarkan setelah rapat dimulai.",
              "Benar! Kedua tugas ini harus diselesaikan sebelum tamu datang.",
              "Salah arti: menyeduh teh (お茶を入れる) untuk tamu, bukan minum teh sendiri.",
              "Salah waktu: komputer harus disiapkan sebelum rapat (会議のまえに)."
            ]
          },
          {
            id: "ch18_s2_2",
            mondaiType: "point",
            mondaiLabel: "Poin Penting (Point)",
            situation: "Bu Sato mengobrol dengan pegawai baru bernama Lin tentang kemampuan bahasa dan hobinya.",
            audioLines: [
              {
                speaker: "佐藤[さとう]",
                gender: "female",
                slot: 0,
                jp: "リンさんは 外国語[がいこくご]が よく できますね。何語[なにご]を 話[はな]す ことが できますか。",
                id: "Lin pandai bahasa asing ya. Bisa berbicara bahasa apa saja?"
              },
              {
                speaker: "リン",
                gender: "female",
                slot: 1,
                jp: "中国語[ちゅうごくご]と 英語[えいご]を 話[はな]す ことが できます。日本語[にほんご]も 少[すこ]し 話[はな]せますが、漢字[かんじ]は まだ なかなか 書[か]く ことが できません。",
                id: "Saya bisa berbicara bahasa Mandarin dan Inggris. Bahasa Jepang juga bisa sedikit, tetapi kanji masih susah untuk ditulis."
              },
              {
                speaker: "佐藤[さとう]",
                gender: "female",
                slot: 0,
                jp: "そうですか。リンさんの 趣味[しゅみ]は 何[なん]ですか。",
                id: "Begitu ya. Hobi Lin apa?"
              },
              {
                speaker: "リン",
                gender: "female",
                slot: 1,
                jp: "わたしは 料理[りょうり]を 作[つく]る ことです。毎週[まいしゅう] 日曜日[にちようび]に 新[あたら]しい 料理[りょうり]を 作[つく]ります。",
                id: "Hobi saya memasak. Setiap hari Minggu saya membuat masakan baru."
              }
            ],
            prompt: "リンさんに ついて 正[ただ]しいのは どれですか。",
            promptId: "Manakah pernyataan yang benar tentang Lin?",
            options: [
              "日本語[にほんご]の 漢字[かんじ]を たくさん 書[か]く ことが できます。",
              "英語[えいご]は なかなか 話[はな]す ことが できません。",
              "中国語[ちゅうごくご]と 英語[えいご]を 話[はな]す ことが できて、趣味[しゅみ]は 料理[りょうり]を 作[つく]る ことです。",
              "趣味[しゅみ]は 毎日[まいにち] レストランで 食[た]べる ことです。"
            ],
            optionsId: [
              "Bisa menulis banyak kanji bahasa Jepang.",
              "Susah berbicara bahasa Inggris.",
              "Bisa berbicara bahasa Mandarin dan Inggris, dan hobinya membuat masakan.",
              "Hobinya makan di restoran setiap hari."
            ],
            answer: 2,
            quickAnswer: "Lin bisa berbicara bahasa Mandarin & Inggris (bukan kanji Jepang yang masih sulit), dan hobinya membuat masakan (料理を作ること).",
            explain: "Kalimat ini memadukan pola kemampuan (V-辞書形 ことが できます), keterangan なかなか + bentuk negatif (sulit menulis kanji), dan pola hobi (趣味は V-辞書形 ことです).",
            optionExplains: [
              "Salah: kanji masih belum mudah ditulis (まだなかなか書くことができません).",
              "Salah: bahasa Inggris justru dikuasai dengan baik oleh Lin.",
              "Benar! Sesuai kemampuan bahasa dan hobi yang disebutkan Lin.",
              "Salah: hobinya membuat masakan sendiri setiap Minggu, bukan makan di restoran."
            ]
          },
          {
            id: "ch18_s2_3",
            mondaiType: "quick_response",
            mondaiLabel: "Respons Cepat (Quick Response)",
            situation: "Pak Yamada menanyakan hobi rekan kerjanya, Pak Hayashi.",
            audioLines: [
              {
                speaker: "山田[やまだ]",
                gender: "male",
                slot: 0,
                jp: "林[はやし]さんは 休[やす]みの 日[ひ]、よく 何[なに]を しますか。趣味[しゅみ]は 何[なん]ですか。",
                id: "Pak Hayashi pada hari libur sering melakukan apa? Hobinya apa?"
              }
            ],
            prompt: "林[はやし]さんの 返事[へんじ]で 一番[いちばん] いいのは どれですか。",
            promptId: "Manakah balasan Pak Hayashi yang paling tepat?",
            options: [
              "はい、あした 映画[えいが]を 見[み]る ことが できます。",
              "映画[えいが]を 見[み]る ことです。毎週[まいしゅう] 一本[いっぽん] 見[み]ます。",
              "いいえ、趣味[しゅみ]の まえに 買[か]い物[もの]を します。",
              "先週[せんしゅう]の 日曜日[にちようび]は とても 楽[たの]しかったです。"
            ],
            optionsId: [
              "Ya, besok bisa menonton film.",
              "Menonton film. Setiap minggu saya menonton satu film.",
              "Tidak, sebelum hobi saya berbelanja.",
              "Hari Minggu minggu lalu sangat menyenangkan."
            ],
            answer: 1,
            quickAnswer: "Pertanyaan 趣味は 何ですか dijawab dengan bentuk kata benda dari kata kerja: V-辞書形 + ことです.",
            explain: "Dalam Bab 18, hobi berupa aktivitas dinyatakan dengan pola V-辞書形 + ことです (seperti 映画を 見ることです).",
            optionExplains: [
              "Tidak nyambung: menjawab kemampuan besok, bukan hobi.",
              "Benar! Memakai pola nominalisasi kata kerja V-辞書形 + ことです dengan tepat.",
              "Tidak masuk akal secara tata bahasa maupun makna.",
              "Tidak nyambung: hanya memberi kesan minggu lalu tanpa menyebut hobi."
            ]
          },
          {
            id: "ch18_s2_4",
            mondaiType: "nuance",
            mondaiLabel: "Nuansa & Ekspresi (Nuance)",
            situation: "Pak Budi bercerita kepada Bu Kimura mengenai kesulitan belajar bahasa Jepang sambil bekerja.",
            audioLines: [
              {
                speaker: "木村[きむら]",
                gender: "female",
                slot: 0,
                jp: "ブディさんは 日本[にほん]へ 来[く]る まえに、日本語[にほんご]を 勉強[べんきょう]しましたか。",
                id: "Pak Budi, sebelum datang ke Jepang, apakah sudah belajar bahasa Jepang?"
              },
              {
                speaker: "ブディ",
                gender: "male",
                slot: 1,
                jp: "ええ、国[くに]で 3か月[げつ]ぐらい 勉強[べんきょう]しました。でも、仕事[しごと]で 毎日[まいにち] 使[つか]いたいですが、まだ なかなか 上手[じょうず]に 話[はな]す ことが できません。",
                id: "Ya, di negara asal belajar sekitar 3 bulan. Tetapi, saya ingin memakainya setiap hari di pekerjaan sih, cuma masih susah untuk berbicara dengan lancar."
              }
            ],
            prompt: "ブディさんの 話[はなし]と 合[あ]って いるのは どれですか。",
            promptId: "Manakah yang sesuai dengan cerita Pak Budi?",
            options: [
              "日本[にほん]へ 来[く]る まえに 3か月[げつ] 勉強[べんきょう]しましたが、まだ あまり 上手[じょうず]に 話[はな]せません。",
              "仕事[しごと]で 日本語[にほんご]を 話[はな]したく ありません。",
              "国[くに]で 全然[ぜんぜん] 勉強[べんきょう]しませんでしたから、日本[にほん]へ 来[き]てから 始[はじ]めました。",
              "もう 仕事[しごと]で 上手[じょうず]に 日本語[にほんご]を 話[はな]す ことが できます。"
            ],
            optionsId: [
              "Sebelum datang ke Jepang sudah belajar 3 bulan, tetapi masih belum terlalu bisa berbicara dengan lancar.",
              "Tidak ingin berbicara bahasa Jepang di pekerjaan.",
              "Sama sekali tidak belajar di negara asal, jadi mulai setelah datang ke Jepang.",
              "Sudah bisa berbicara bahasa Jepang dengan lancar di pekerjaan."
            ],
            answer: 0,
            quickAnswer: "Budi belajar 3 bulan sebelum ke Jepang (来るまえに), namun sekarang masih sulit berbicara lancar (なかなか話すことができません).",
            explain: "Perhatikan nuansa なかなか + bentuk negatif (なかなか話すことができません) yang berarti 'meski ingin/sudah berusaha, belum mudah terwujud'. Juga catat bahwa prompt memakai frasa murni Bab 18 tanpa pola Bab 21.",
            optionExplains: [
              "Benar! Sesuai persis dengan latar belakang belajar dan kondisi kemampuan Budi saat ini.",
              "Salah nuansa: Budi justru mengatakan ingin memakainya setiap hari (使いたいです).",
              "Salah fakta: dia sudah belajar sekitar 3 bulan di negara asalnya.",
              "Salah fakta: dia masih kesulitan berbicara dengan lancar."
            ]
          }
        ]
      },
      {
        session: 3,
        label: "Tantangan Gaya Ujian",
        title: "Bab 18 (Sesi 3) — Tantangan Kemampuan, Hobi & Urutan Sebelum",
        grammarFocus: "V-辞書形 ことが できます / 趣味は ～ことです / ～まえに / なかなか",
        questions: [
          {
            id: "ch18_s3_1",
            mondaiType: "task",
            mondaiLabel: "Pemahaman Tugas (Task)",
            situation: "Petugas gedung olahraga menjelaskan prosedur kepada Pak Santos yang baru pertama kali datang.",
            audioLines: [
              {
                speaker: "サントス",
                gender: "male",
                slot: 0,
                jp: "すみません、ここで テニスを したいんですが、まず 何[なに]を しますか。",
                id: "Permisi, saya ingin bermain tenis di sini, pertama harus melakukan apa?"
              },
              {
                speaker: "係員[かかりいん]",
                gender: "female",
                slot: 1,
                jp: "体育館[たいいくかん]を 使[つか]う まえに、この 受付[うけつけ]で カードを 見[み]せて ください。それから、中[なか]へ 入[はい]る まえに、運動[うんどう]の 靴[くつ]に 換[か]えて ください。",
                id: "Sebelum memakai gedung olahraga, tolong tunjukkan kartu di resepsionis ini. Lalu, sebelum masuk ke dalam, silakan ganti ke sepatu olahraga."
              },
              {
                speaker: "サントス",
                gender: "male",
                slot: 0,
                jp: "わかりました。お金[かね]も 今[いま] 払[はら]いますか。",
                id: "Mengerti. Apakah uangnya juga dibayar sekarang?"
              },
              {
                speaker: "係員[かかりいん]",
                gender: "female",
                slot: 1,
                jp: "いいえ、お金[かね]は 運動[うんどう]が 終[お]わってから 払[はら]って ください。",
                id: "Tidak, uangnya silakan bayar setelah selesai berolahraga."
              }
            ],
            prompt: "サントスさんは 中[なか]へ 入[はい]る まえに、何[なに]を しますか。",
            promptId: "Apa yang dilakukan Pak Santos sebelum masuk ke dalam?",
            options: [
              "受付[うけつけ]で お金[かね]を 払[はら]ってから、中[なか]へ 入[はい]ります。",
              "カードを 見[み]せて、運動[うんどう]の 靴[くつ]に 換[か]えます。",
              "テニスを してから、運動[うんどう]の 靴[くつ]に 換[か]えます。",
              "カードは 運動[うんどう]が 終[お]わってから 見[み]せます。"
            ],
            optionsId: [
              "Setelah membayar uang di resepsionis, masuk ke dalam.",
              "Menunjukkan kartu dan mengganti ke sepatu olahraga.",
              "Setelah bermain tenis, mengganti ke sepatu olahraga.",
              "Menunjukkan kartu setelah selesai berolahraga."
            ],
            answer: 1,
            quickAnswer: "Sebelum masuk (まえに): tunjukkan kartu di resepsionis & ganti sepatu olahraga. Bayar uangnya setelah selesai olahraga (終わってから).",
            explain: "Soal ini mengontraskan ～まえに (harus dilakukan sebelum masuk: tunjukkan kartu dan ganti sepatu) dengan ～てから (dilakukan setelah olahraga selesai: membayar uang).",
            optionExplains: [
              "Salah waktu: membayar uang dilakukan setelah olahraga selesai, bukan sebelum masuk.",
              "Benar! Kedua hal tersebut wajib dilakukan sebelum masuk arena olahraga.",
              "Salah urutan: mengganti sepatu harus sebelum masuk, bukan setelah bermain tenis.",
              "Salah urutan: kartu ditunjukkan sebelum memakai fasilitas."
            ]
          },
          {
            id: "ch18_s3_2",
            mondaiType: "point",
            mondaiLabel: "Poin Penting (Point)",
            situation: "Bu Maria bertanya kepada petugas stasiun mengenai fungsi kartu transportasi prabayar yang baru dibelinya.",
            audioLines: [
              {
                speaker: "マリア",
                gender: "female",
                slot: 0,
                jp: "すみません、この カードで 電車[でんしゃ]に 乗[の]る ことが できますか。",
                id: "Permisi, dengan kartu ini apakah bisa naik kereta?"
              },
              {
                speaker: "駅員[えきいん]",
                gender: "male",
                slot: 1,
                jp: "ええ、電車[でんしゃ]も バスも 乗[の]る ことが できますよ。コンビニで 買[か]い物[もの]を する ことも できます。",
                id: "Ya, bisa naik kereta maupun bus kok. Bisa juga berbelanja di minimarket."
              },
              {
                speaker: "マリア",
                gender: "female",
                slot: 0,
                jp: "便利[べんり]ですね。じゃ、飛行機[ひこうき]の 切符[きっぷ]も 買[か]う ことが できますか。",
                id: "Praktis ya. Kalau begitu, apakah bisa membeli tiket pesawat juga?"
              },
              {
                speaker: "駅員[えきいん]",
                gender: "male",
                slot: 1,
                jp: "いいえ、それは できません。それから、インターネットで カードに お金[かね]を 入[い]れる ことも できませんから、駅[えき]の 機械[きかい]で 入[い]れて ください。",
                id: "Tidak, itu tidak bisa. Lalu, mengisi uang ke kartu lewat internet juga tidak bisa, jadi silakan isi di mesin stasiun."
              }
            ],
            prompt: "この カードで 何[なに]を する ことが できませんか。",
            promptId: "Apa yang tidak bisa dilakukan dengan kartu ini?",
            options: [
              "バスに 乗[の]る ことが できません。",
              "コンビニで 買[か]い物[もの]を する ことが できません。",
              "飛行機[ひこうき]の 切符[きっぷ]を 買[か]う ことが できません。",
              "駅[えき]の 機械[きかい]で お金[かね]を 入[い]れる ことが できません。"
            ],
            optionsId: [
              "Tidak bisa naik bus.",
              "Tidak bisa berbelanja di minimarket.",
              "Tidak bisa membeli tiket pesawat.",
              "Tidak bisa mengisi uang di mesin stasiun."
            ],
            answer: 2,
            quickAnswer: "Bisa: naik kereta, bus, belanja di minimarket, isi saldo di mesin stasiun. Tidak bisa: beli tiket pesawat & isi saldo via internet.",
            explain: "Perhatikan pertanyaan negatif (することが できませんか). Dalam dialog, petugas menyebut dua hal yang bisa dan dua hal yang tidak bisa dilakukan dengan kartu tersebut.",
            optionExplains: [
              "Salah: naik kereta dan bus justru bisa (乗ることができます).",
              "Salah: belanja di minimarket juga bisa.",
              "Benar! Membeli tiket pesawat tidak bisa dilakukan dengan kartu ini.",
              "Salah: mengisi uang justru harus lewat mesin stasiun (yang tidak bisa adalah lewat internet)."
            ]
          },
          {
            id: "ch18_s3_3",
            mondaiType: "quick_response",
            mondaiLabel: "Respons Cepat (Quick Response)",
            situation: "Teman sekelas bertanya apa yang akan dilakukan malam ini sebelum tidur karena besok ada ujian.",
            audioLines: [
              {
                speaker: "グプタ",
                gender: "male",
                slot: 0,
                jp: "あした 漢字[かんじ]の 試験[しけん]が ありますね。寝[ね]る まえに 何[なに]を しますか。",
                id: "Besok ada ujian kanji ya. Sebelum tidur kamu akan melakukan apa?"
              }
            ],
            prompt: "正[ただ]しい 返事[へんじ]は どれですか。",
            promptId: "Manakah balasan yang paling tepat?",
            options: [
              "もう一度[いちど] ノートを 復習[ふくしゅう]してから 寝[ね]ます。",
              "朝[あさ] 起[お]きてから、きのう 寝[ね]ます。",
              "はい、漢字[かんじ]を 書[か]く まえに 試験[しけん]が 終[お]わりました。",
              "いいえ、きのう 8時[じ]に 寝[ね]ました。"
            ],
            optionsId: [
              "Mengulang catatan sekali lagi baru tidur.",
              "Setelah bangun pagi, kemarin tidur.",
              "Ya, sebelum menulis kanji ujiannya sudah selesai.",
              "Tidak, kemarin tidur jam 8."
            ],
            answer: 0,
            quickAnswer: "Pertanyaan 寝るまえに 何をしますか dijawab alami dengan ～てから 寝ます (melakukan A dulu sebelum tidur).",
            explain: "Pola V1-てから、寝ます (melakukan V1 lalu tidur) sejalan maknanya dengan pertanyaan 寝るまえに 何をしますか (apa yang dilakukan sebelum tidur).",
            optionExplains: [
              "Benar! Menjawab rencana belajar sebelum tidur dengan urutan yang logis.",
              "Salah kala dan logika: mencampur bangun pagi dengan lampau kemarin.",
              "Tidak nyambung dan tidak logis.",
              "Tidak nyambung: pertanyaan menanyakan rencana malam ini, bukan jam tidur kemarin."
            ]
          },
          {
            id: "ch18_s3_4",
            mondaiType: "nuance",
            mondaiLabel: "Nuansa & Ekspresi (Nuance)",
            situation: "Bu Maria dan Pak Yamada membicarakan hobi bermain gitar Pak Anton.",
            audioLines: [
              {
                speaker: "マリア",
                gender: "female",
                slot: 0,
                jp: "山田[やまだ]さん、アントンさんは ギターを 弾[ひ]く ことが できますか。",
                id: "Pak Yamada, apakah Pak Anton bisa bermain gitar?"
              },
              {
                speaker: "山田[やまだ]",
                gender: "male",
                slot: 1,
                jp: "ええ、とても 上手[じょうず]ですよ。去年[きょねん]まで 毎日[まいにち] 練習[れんしゅう]して いましたから。でも、今[いま]は 仕事[しごと]が 忙[いそが]しくて、なかなか 弾[ひ]く ことが できません。",
                id: "Ya, sangat pandai lho. Soalnya sampai tahun lalu dia berlatih setiap hari. Tetapi, sekarang pekerjaannya sibuk sehingga susah sekali bisa memainkannya."
              },
              {
                speaker: "マリア",
                gender: "female",
                slot: 0,
                jp: "そうですか。休[やす]みの 日[ひ]に 少[すこ]し 弾[ひ]く ことが できると いいですね。",
                id: "Begitu ya. Semoga di hari libur bisa memainkannya sedikit ya."
              }
            ],
            prompt: "アントンさんに ついて 正[ただ]しいのは どれですか。",
            promptId: "Manakah yang benar tentang Pak Anton?",
            options: [
              "去年[きょねん]も 今[いま]も ギターを 弾[ひ]く ことが できません。",
              "仕事[しごと]が 忙[いそが]しくないですから、毎日[まいにち] ギターを 弾[ひ]いて います。",
              "ギターは 下手[へた]ですが、毎日[まいにち] 練習[れんしゅう]して います。",
              "ギターを 弾[ひ]く ことが できますが、今[いま]は 忙[いそが]しくて あまり 弾[ひ]けません。"
            ],
            optionsId: [
              "Baik tahun lalu maupun sekarang tidak bisa bermain gitar.",
              "Karena pekerjaannya tidak sibuk, setiap hari bermain gitar.",
              "Main gitarnya tidak pandai, tetapi setiap hari berlatih.",
              "Bisa bermain gitar, tetapi sekarang sibuk sehingga jarang bisa memainkannya."
            ],
            answer: 3,
            quickAnswer: "Anton bisa bermain gitar dengan pandai (とても上手), hanya saja sekarang sibuk bekerja sehingga sulit meluangkan waktu (なかなか弾くことができません).",
            explain: "Perhatikan perbedaan makna: なかなか 弾く ことが できません di sini bukan berarti tidak punya kemampuan, melainkan karena kesibukan kerja sehingga tidak sempat memainkannya.",
            optionExplains: [
              "Salah: Anton sebenarnya sangat pandai bermain gitar.",
              "Salah: dia berlatih setiap hari hanya sampai tahun lalu, sekarang sibuk.",
              "Salah: kemampuannya justru sangat pandai (とても上手).",
              "Benar! Menangkap perbedaan antara kemampuan dan keterbatasan waktu akibat sibuk."
            ]
          }
        ]
      }
    ]
  };

  window.MNN_CHOUKAI["19"] = {
    bab: 19,
    title: "Bab 19 — Pengalaman (～たことがあります), Contoh Aksi (～たり～たり) & Perubahan",
    grammarFocus: "V-た形 / V-た ことが あります / V1-たり、V2-たり します / Adj・N + なります",
    questions: [
      {
        id: "ch19_1",
        mondaiType: "point",
        mondaiLabel: "Poin Penting (Point)",
        situation: "Pak Yamada dan Bu Maria saling bercerita tentang pengalaman mendaki Gunung Fuji dan berkunjung ke Hokkaido.",
        audioLines: [
          {
            speaker: "山田[やまだ]",
            gender: "male",
            slot: 0,
            jp: "マリアさんは 富士山[ふじさん]に 登[のぼ]った ことが ありますか。",
            id: "Bu Maria, apakah pernah mendaki Gunung Fuji?"
          },
          {
            speaker: "マリア",
            gender: "female",
            slot: 1,
            jp: "ええ、去年[きょねん]の 夏[なつ] 一度[いちど] 登[のぼ]りました。とても きれいでしたよ。山田[やまだ]さんは？",
            id: "Ya, musim panas tahun lalu pernah mendaki satu kali. Sangat indah lho. Kalau Pak Yamada?"
          },
          {
            speaker: "山田[やまだ]",
            gender: "male",
            slot: 0,
            jp: "わたしは 一度[いちど]も 登[のぼ]った ことが ありません。北海道[ほっかいどう]へは 何回[なんかい]も 行[い]った ことが ありますが……。",
            id: "Saya belum pernah mendaki sekali pun. Kalau ke Hokkaido sih sudah pernah pergi berkali-kali..."
          },
          {
            speaker: "マリア",
            gender: "female",
            slot: 1,
            jp: "そうですか。わたしは 北海道[ほっかいどう]へ まだ 行[い]った ことが ありません。ぜひ 行[い]きたいです。",
            id: "Begitu ya. Saya belum pernah pergi ke Hokkaido. Saya sangat ingin pergi."
          }
        ],
        prompt: "会話[かいわ]と 合[あ]って いるのは どれですか。",
        promptId: "Manakah pernyataan yang sesuai dengan percakapan?",
        options: [
          "マリアさんは 北海道[ほっかいどう]へ 何回[なんかい]も 行[い]った ことが あります。",
          "山田[やまだ]さんは 富士山[ふじさん]に 一度[いちど] 登[のぼ]った ことが あります。",
          "マリアさんも 山田[やまだ]さんも 富士山[ふじさん]に 登[のぼ]った ことが ありません。",
          "マリアさんは 富士山[ふじさん]に 登[のぼ]った ことが ありますが、山田[やまだ]さんは ありません。"
        ],
        optionsId: [
          "Bu Maria pernah pergi ke Hokkaido berkali-kali.",
          "Pak Yamada pernah mendaki Gunung Fuji satu kali.",
          "Baik Bu Maria maupun Pak Yamada belum pernah mendaki Gunung Fuji.",
          "Bu Maria pernah mendaki Gunung Fuji, tetapi Pak Yamada belum pernah."
        ],
        answer: 3,
        quickAnswer: "Maria: pernah ke Gunung Fuji 1x ( belum ke Hokkaido). Yamada: belum pernah ke Gunung Fuji (一度も～ありません), sering ke Hokkaido.",
        explain: "Pola pengalaman Bab 19 menggunakan V-た ことが あります (pernah) dan 一度も V-た ことが ありません (belum pernah sama sekali). Perhatikan pertukaran pengalaman kedua pembicara antara Gunung Fuji dan Hokkaido.",
        optionExplains: [
          "Tertukar: yang sering ke Hokkaido adalah Pak Yamada, sedangkan Maria belum pernah.",
          "Tertukar: yang pernah mendaki Gunung Fuji adalah Bu Maria, sedangkan Pak Yamada belum pernah sekali pun.",
          "Salah: Bu Maria sudah pernah mendaki Gunung Fuji pada musim panas tahun lalu.",
          "Benar! Maria pernah mendaki Gunung Fuji, sedangkan Yamada belum pernah."
        ]
      },
      {
        id: "ch19_2",
        mondaiType: "task",
        mondaiLabel: "Pemahaman Tugas (Task)",
        situation: "Pak Thawaphon menceritakan kegiatannya selama berwisata di Kyoto pada akhir pekan.",
        audioLines: [
          {
            speaker: "佐藤[さとう]",
            gender: "female",
            slot: 0,
            jp: "タワポンさん、週末[しゅうまつ]は どこへ 行[い]きましたか。",
            id: "Thawaphon, akhir pekan kemarin pergi ke mana?"
          },
          {
            speaker: "タワポン",
            gender: "male",
            slot: 1,
            jp: "京都[きょうと]へ 行[い]きました。お寺[てら]を 見[み]たり、おいしい 料理[りょうり]を 食[た]べたり しました。それに、古[ふる]い ホテルに 泊[と]まりました。",
            id: "Pergi ke Kyoto. Saya melakukan hal seperti melihat kuil, makan masakan enak, dan sebagainya. Selain itu, saya menginap di hotel tua."
          },
          {
            speaker: "佐藤[さとう]",
            gender: "female",
            slot: 0,
            jp: "いいですね。買[か]い物[もの]も しましたか。",
            id: "Enaknya. Apakah berbelanja juga?"
          },
          {
            speaker: "タワポン",
            gender: "male",
            slot: 1,
            jp: "いいえ、買[か]い物[もの]は しませんでした。写真[しゃしん]を たくさん 撮[と]りました。",
            id: "Tidak, saya tidak berbelanja. Saya mengambil banyak foto."
          }
        ],
        prompt: "タワポンさんは 京都[きょうと]で 何[なに]を しましたか。",
        promptId: "Apa yang dilakukan Thawaphon di Kyoto?",
        options: [
          "お寺[てら]を 見[み]たり、買[か]い物[もの]を したり しました。",
          "お寺[てら]を 見[み]たり、おいしい 料理[りょうり]を 食[た]べたり しました。",
          "ホテルを 掃除[そうじ]したり、洗濯[せんたく]したり しました。",
          "写真[しゃしん]を 撮[と]ったり、山[やま]に 登[のぼ]ったり しました。"
        ],
        optionsId: [
          "Melihat kuil, berbelanja, dan sebagainya.",
          "Melihat kuil, makan masakan enak, dan sebagainya.",
          "Membersihkan hotel, mencuci baju, dan sebagainya.",
          "Mengambil foto, mendaki gunung, dan sebagainya."
        ],
        answer: 1,
        quickAnswer: "Thawaphon menyebutkan kegiatan yang dilakukan: お寺を見たり、おいしい料理を食べたり しました (tidak berbelanja).",
        explain: "Pola Bab 19 V1-たり、V2-たり しました digunakan untuk menyebutkan beberapa contoh aktivitas yang dilakukan secara tidak berurutan maupun tidak menyeluruh. Di sini Thawaphon menyebut melihat kuil dan makan makanan enak, dan secara tegas menyangkal berbelanja.",
        optionExplains: [
          "Salah: Thawaphon menyatakan 買い物は しませんでした (tidak berbelanja).",
          "Benar! Sesuai persis dengan kalimat yang diucapkan Thawaphon.",
          "Salah: membersihkan kamar dan mencuci baju tidak disebutkan di percakapan.",
          "Salah: memang memotret, tetapi tidak ada cerita mendaki gunung di Kyoto."
        ]
      },
      {
        id: "ch19_3",
        mondaiType: "nuance",
        mondaiLabel: "Nuansa & Ekspresi (Nuance)",
        situation: "Bu Kimura menanyakan kondisi kesehatan Bu Lee yang baru sembuh dari flu.",
        audioLines: [
          {
            speaker: "木村[きむら]",
            gender: "female",
            slot: 0,
            jp: "イーさん、かぜは もう よくなりましたか。",
            id: "Bu Lee, apakah flunya sudah membaik?"
          },
          {
            speaker: "イー",
            gender: "female",
            slot: 1,
            jp: "ええ、おかげさまで だいぶ よく なりました。まだ 少[すこ]し 眠[ねむ]いですが、もうすぐ 元気[げんき]に なります。",
            id: "Ya, berkat doa Anda sudah jauh lebih membaik. Masih agak mengantuk sih, tetapi sebentar lagi akan sehat kembali."
          },
          {
            speaker: "木村[きむら]",
            gender: "female",
            slot: 0,
            jp: "それは よかったですね。これから だんだん 寒[さむ]く なりますから、体[からだ]に 気[き]を つけて ください。",
            id: "Syukurlah kalau begitu. Mulai sekarang makin lama akan semakin dingin, jadi jaga kesehatan ya."
          }
        ],
        prompt: "イーさんの 体[からだ]の 調子[ちょうし]は どうですか。",
        promptId: "Bagaimana kondisi tubuh Bu Lee?",
        options: [
          "まだ 全然[ぜんぜん] よく なりません。",
          "もう 元気[げんき]に なりましたから、眠[ねむ]くないです。",
          "だいぶ よく なりましたが、まだ 少[すこ]し 眠[ねむ]いです。",
          "だんだん 悪[わる]く なりました。"
        ],
        optionsId: [
          "Masih belum membaik sama sekali.",
          "Sudah sehat kembali, jadi tidak mengantuk.",
          "Sudah jauh lebih baik, tetapi masih agak mengantuk.",
          "Lama-kelamaan menjadi memburuk."
        ],
        answer: 2,
        quickAnswer: "Bu Lee menjawab: だいぶ よく なりました (sudah jauh membaik), まだ 少し 眠いです (masih agak mengantuk), dan もうすぐ 元気に なります (sebentar lagi sembuh total).",
        explain: "Bab 19 mengajarkan perubahan keadaan: い-adj menjadi ～く なります (いい→よく なります, 寒い→寒く なります) dan な-adj menjadi ～に なります (元気→元気に なります). Perhatikan kata もうすぐ (sebentar lagi) berarti belum sepenuhnya prima sekarang.",
        optionExplains: [
          "Salah: justru sudah jauh membaik (だいぶ よくなりました).",
          "Salah: dia belum sepenuhnya sehat (baru もうすぐ = sebentar lagi) dan masih sedikit mengantuk.",
          "Benar! Menggambarkan kondisi saat ini yang membaik namun masih tersisa sedikit rasa kantuk.",
          "Salah: keadaannya membaik, bukan memburuk."
        ]
      },
      {
        id: "ch19_4",
        mondaiType: "quick_response",
        mondaiLabel: "Respons Cepat (Quick Response)",
        situation: "Pak Yamada bertanya kepada Pak Miller apakah dia pernah menonton pertandingan sumo.",
        audioLines: [
          {
            speaker: "山田[やまだ]",
            gender: "male",
            slot: 0,
            jp: "ミラーさん、日本[にほん]で すもうを 見[み]た ことが ありますか。",
            id: "Pak Miller, apakah Anda pernah menonton sumo di Jepang?"
          }
        ],
        prompt: "ミラーさんの 返事[へんじ]で 一番[いちばん] いいのは どれですか。",
        promptId: "Manakah balasan Pak Miller yang paling tepat?",
        options: [
          "いいえ、まだ 一度[いちど]も 見[み]た ことが ありません。ぜひ 見[み]たいです。",
          "いいえ、よく すもうを 見[み]たり 飲[の]んだり します。",
          "はい、すもうに なりたいですから、毎日[まいにち] 練習[れんしゅう]します。",
          "はい、これから すもうを 見[み]る ことが ありません。"
        ],
        optionsId: [
          "Belum, saya belum pernah menontonnya sekali pun. Saya sangat ingin menonton.",
          "Tidak, saya sering melakukan hal seperti menonton sumo dan minum.",
          "Ya, karena ingin menjadi sumo, saya berlatih setiap hari.",
          "Ya, mulai sekarang tidak pernah menonton sumo."
        ],
        answer: 0,
        quickAnswer: "Untuk menjawab belum pernah, gunakan いいえ、一度も ～た ことが ありません.",
        explain: "Pola pengalaman ～た ことが あります selalu memakai bentuk-た sebelum こと, bukan bentuk kamus (みる ことが ありません salah). Jika belum pernah sama sekali, gunakan まだ 一度も ～た ことが ありません.",
        optionExplains: [
          "Benar! Tata bahasa V-た ことが ありません tepat dan lanjutannya alami (ぜひ 見たいです).",
          "Salah makna dan logika: diawali いいえ lalu menyebut sering menonton sumo dan minum.",
          "Salah kata benda/arti: ingin menjadi sumo (olahraganya) tidak masuk akal dan tidak menjawab pertanyaan 'pernah menonton'.",
          "Salah tata bahasa: pola pengalaman wajib memakai bentuk-た (見た ことが), bukan bentuk kamus (見る)."
        ]
      }
    ],
    extraSessions: [
      {
        session: 2,
        label: "Situasi Sehari-hari / Kerja",
        title: "Bab 19 (Sesi 2) — Pengalaman, Aktivitas Akhir Pekan & Perubahan",
        grammarFocus: "V-た ことが あります / V1-たり、V2-たり します / い-Adj-く・な-Adj・N-に なります",
        questions: [
          {
            id: "ch19_s2_1",
            mondaiType: "point",
            mondaiLabel: "Poin Penting (Point)",
            situation: "Di ruang istirahat kantor, Bu Sakura dan Bu Rina mengobrol tentang pengalaman makan masakan Jepang.",
            audioLines: [
              {
                speaker: "さくら",
                gender: "female",
                slot: 0,
                jp: "リナさん、納豆[なっとう]を 食[た]べた ことが ありますか。",
                id: "Bu Rina, apakah pernah makan natto?"
              },
              {
                speaker: "リナ",
                gender: "female",
                slot: 1,
                jp: "いいえ、まだ 一度[いちど]も 食[た]べた ことが ありません。においが 少[すこ]し 苦手[にがて]です。さくらさんは？",
                id: "Belum, saya belum pernah memakannya sekali pun. Saya agak kurang tahan dengan baunya. Kalau Bu Sakura?"
              },
              {
                speaker: "さくら",
                gender: "female",
                slot: 0,
                jp: "わたしは 何度[なんど]も 食[た]べた ことが ありますよ。はじめは あまり 好[す]きじゃ ありませんでしたが、今[いま]は とても 好[す]きに なりました。",
                id: "Saya sudah pernah memakannya berkali-kali lho. Awalnya kurang suka sih, tetapi sekarang menjadi sangat suka."
              }
            ],
            prompt: "会話[かいわ]と 合[あ]って いるのは どれですか。",
            promptId: "Manakah pernyataan yang sesuai dengan percakapan?",
            options: [
              "リナさんは 納豆[なっとう]を 食[た]べた ことが ありませんが、さくらさんは 何度[なんど]も あります。",
              "リナさんも さくらさんも 納豆[なっとう]を 一度[いちど]も 食[た]べた ことが ありません。",
              "さくらさんは 納豆[なっとう]が 嫌[きら]いに なりました。",
              "リナさんは 納豆[なっとう]を 何度[なんど]も 食[た]べて、大好[だいす]きに なりました。"
            ],
            optionsId: [
              "Bu Rina belum pernah makan natto, tetapi Bu Sakura sudah berkali-kali.",
              "Baik Bu Rina maupun Bu Sakura belum pernah makan natto sekali pun.",
              "Bu Sakura menjadi benci natto.",
              "Bu Rina makan natto berkali-kali dan menjadi sangat suka."
            ],
            answer: 0,
            quickAnswer: "Rina: 一度も食べたことがありません (belum pernah). Sakura: 何度も食べたことがあります (berkali-kali) dan 今はとても好きになりました (jadi sangat suka).",
            explain: "Soal ini menggabungkan dua pola inti Bab 19: pola pengalaman (V-た ことが あります / 一度も ～た ことが ありません) dan pola perubahan perasaan (好きに なりました).",
            optionExplains: [
              "Benar! Sesuai persis dengan pengalaman masing-masing pembicara.",
              "Salah: Bu Sakura sudah makan natto berkali-kali.",
              "Kebalik: Bu Sakura justru berubah menjadi sangat suka (好きになりました).",
              "Tertukar: yang makan berkali-kali dan jadi suka adalah Bu Sakura, bukan Bu Rina."
            ]
          },
          {
            id: "ch19_s2_2",
            mondaiType: "task",
            mondaiLabel: "Pemahaman Tugas (Task)",
            situation: "Pak Yamada menanyakan rencana akhir pekan Pak Santos.",
            audioLines: [
              {
                speaker: "山田[やまだ]",
                gender: "male",
                slot: 0,
                jp: "サントスさん、今度[こんど]の 日曜日[にちようび]は 何[なに]を しますか。",
                id: "Pak Santos, hari Minggu nanti mau melakukan apa?"
              },
              {
                speaker: "サントス",
                gender: "male",
                slot: 1,
                jp: "午前[ごぜん]は 部屋[へや]を 掃除[そうじ]したり、洗濯[せんたく]したり します。午後[ごご]は 図書館[としょかん]へ 行[い]って、本[ほん]を 読[よ]んだり、日本語[にほんご]を 勉強[べんきょう]したり します。",
                id: "Pagi saya membersihkan kamar, mencuci baju, dan sebagainya. Siangnya saya pergi ke perpustakaan lalu membaca buku, belajar bahasa Jepang, dan sebagainya."
              },
              {
                speaker: "山田[やまだ]",
                gender: "male",
                slot: 0,
                jp: "スーパーへ 買[か]い物[もの]に 行[い]きませんか。",
                id: "Apakah tidak pergi berbelanja ke supermarket?"
              },
              {
                speaker: "サントス",
                gender: "male",
                slot: 1,
                jp: "ええ、買[か]い物[もの]は 土曜日[どようび]に しますから、日曜日[にちようび]は うちと 図書館[としょかん]だけです。",
                id: "Ya, berbelanjanya hari Sabtu saja, jadi hari Minggu hanya di rumah dan perpustakaan."
              }
            ],
            prompt: "サントスさんは 日曜日[にちようび]の 午後[ごご] 何[なに]を しますか。",
            promptId: "Apa yang dilakukan Pak Santos pada hari Minggu siang?",
            options: [
              "部屋[へや]を 掃除[そうじ]したり、洗濯[せんたく]したり します。",
              "スーパーへ 行[い]って、買[か]い物[もの]を します。",
              "図書館[としょかん]で 本[ほん]を 読[よ]んだり、日本語[にほんご]を 勉強[べんきょう]したり します。",
              "うちで テレビを 見[み]たり、料理[りょうり]を 作[つく]ったり します。"
            ],
            optionsId: [
              "Membersihkan kamar, mencuci baju, dan sebagainya.",
              "Pergi ke supermarket dan berbelanja.",
              "Membaca buku, belajar bahasa Jepang, dan sebagainya di perpustakaan.",
              "Menonton TV, membuat masakan, dan sebagainya di rumah."
            ],
            answer: 2,
            quickAnswer: "Minggu pagi: bersih-bersih & mencuci. Minggu siang: ke perpustakaan membaca buku & belajar bahasa Jepang (～たり～たりします). Belanja dilakukan hari Sabtu.",
            explain: "Perhatikan pembagian waktu antara Sabtu, Minggu pagi (午前), dan Minggu siang (午後) dengan pola contoh aktivitas Bab 19 (V1-たり、V2-たり します).",
            optionExplains: [
              "Salah waktu: membersihkan kamar dan mencuci dilakukan pada pagi hari (午前).",
              "Salah hari: berbelanja ke supermarket dilakukan pada hari Sabtu.",
              "Benar! Kegiatan Minggu siang Pak Santos adalah membaca buku dan belajar di perpustakaan.",
              "Salah: menonton TV dan memasak tidak disebutkan dalam percakapan."
            ]
          },
          {
            id: "ch19_s2_3",
            mondaiType: "quick_response",
            mondaiLabel: "Respons Cepat (Quick Response)",
            situation: "Bu Sato memuji perkembangan bahasa Jepang Pak Miller di kantor.",
            audioLines: [
              {
                speaker: "佐藤[さとう]",
                gender: "female",
                slot: 0,
                jp: "ミラーさん、日本語[にほんご]が とても 上手[じょうず]に なりましたね。",
                id: "Pak Miller, bahasa Jepangnya sudah menjadi sangat pandai ya."
              }
            ],
            prompt: "ミラーさんの 返事[へんじ]で 一番[いちばん] いいのは どれですか。",
            promptId: "Manakah balasan Pak Miller yang paling tepat?",
            options: [
              "はい、もう 日本人[にほんじん]と 同[おな]じに なりました。",
              "いいえ、まだまだです。でも、毎日[まいにち] 少[すこ]しずつ 勉強[べんきょう]して います。",
              "いいえ、日本語[にほんご]は まだ 一度[いちど]も 勉強[べんきょう]した ことが ありません。",
              "はい、あしたから 会社[かいしゃ]を 休[やす]みます。"
            ],
            optionsId: [
              "Ya, sudah menjadi sama dengan orang Jepang.",
              "Tidak, masih jauh dari cukup. Tetapi, setiap hari saya belajar sedikit demi sedikit.",
              "Tidak, saya belum pernah belajar bahasa Jepang sekali pun.",
              "Ya, mulai besok saya libur kerja."
            ],
            answer: 1,
            quickAnswer: "Pujian di Jepang (上手になりましたね) dijawab rendah hati dengan いいえ、まだまだです (masih jauh/belum seberapa).",
            explain: "Saat menerima pujian kemampuan (上手に なりましたね), ungkapan paling alami dan sopan dalam budaya Jepang adalah merendah dengan いいえ、まだまだです sebelum menambahkan keterangan usaha belajar.",
            optionExplains: [
              "Kurang alami secara budaya: mengiyakan pujian secara langsung terkesan sombong.",
              "Benar! Menjawab dengan ungkapan rendah hati yang alami (いいえ、まだまだです).",
              "Tidak masuk akal: kalau belum pernah belajar, tidak mungkin dipuji sudah pandai.",
              "Tidak nyambung: membahas libur kerja."
            ]
          },
          {
            id: "ch19_s2_4",
            mondaiType: "nuance",
            mondaiLabel: "Nuansa & Ekspresi (Nuance)",
            situation: "Dua rekan kerja mengobrol tentang perubahan musim dan suasana di sekitar stasiun.",
            audioLines: [
              {
                speaker: "田中[たなか]",
                gender: "male",
                slot: 0,
                jp: "最近[さいきん]、夜[よる]は だんだん 涼[すず]しく なりましたね。",
                id: "Akhir-akhir ini, malam hari lama-kelamaan menjadi sejuk ya."
              },
              {
                speaker: "イー",
                gender: "female",
                slot: 1,
                jp: "ええ。昼[ひる]は まだ 少[すこ]し 暑[あつ]いですが、朝[あさ]と 夜[よる]は とても いい 季節[きせつ]に なりましたね。",
                id: "Ya. Siang masih agak panas sih, tetapi pagi dan malam menjadi musim yang sangat nyaman ya."
              },
              {
                speaker: "田中[たなか]",
                gender: "male",
                slot: 0,
                jp: "そうですね。これから 木[き]の 葉[は]も 赤[あか]く なりますよ。",
                id: "Betul ya. Mulai sekarang daun-daun pohon juga akan menjadi merah lho."
              }
            ],
            prompt: "今[いま]の 天気[てんき]や 季節[きせつ]は どうですか。",
            promptId: "Bagaimana cuaca atau musim saat ini?",
            options: [
              "一日中[いちにちじゅう] とても 寒[さむ]く なりました。",
              "昼[ひる]も 夜[よる]も だんだん 暑[あつ]く なりました。",
              "もう 木[き]の 葉[は]が 全部[ぜんぶ] 赤[あか]く なりました。",
              "昼[ひる]は 少[すこ]し 暑[あつ]いですが、夜[よる]は 涼[すず]しく なりました。"
            ],
            optionsId: [
              "Sepanjang hari menjadi sangat dingin.",
              "Baik siang maupun malam lama-kelamaan menjadi panas.",
              "Semua daun pohon sudah menjadi merah.",
              "Siang agak panas, tetapi malam menjadi sejuk."
            ],
            answer: 3,
            quickAnswer: "昼はまだ少し暑い (siang masih agak panas), 夜はだんだん涼しくなりました (malam menjadi sejuk), dan daun akan memerah (これから).",
            explain: "Perhatikan kala dan keterangan waktu pada pola perubahan Bab 19 (～く なります / ～に なります): perubahan ke sejuk sudah terjadi di malam hari, sedangkan perubahan warna daun baru akan terjadi nanti (これから 赤く なります).",
            optionExplains: [
              "Salah: siang hari masih agak panas, belum dingin sepanjang hari.",
              "Salah: malam hari menjadi sejuk, bukan panas.",
              "Salah kala: daun baru akan memerah nanti (これから), belum seluruhnya merah sekarang.",
              "Benar! Sesuai dengan kontras antara siang dan malam pada dialog."
            ]
          }
        ]
      },
      {
        session: 3,
        label: "Tantangan Gaya Ujian",
        title: "Bab 19 (Sesi 3) — Tantangan Pengalaman, Contoh Aksi & Perubahan",
        grammarFocus: "V-た ことが あります / V1-たり、V2-たり します / ～く・～に なります",
        questions: [
          {
            id: "ch19_s3_1",
            mondaiType: "point",
            mondaiLabel: "Poin Penting (Point)",
            situation: "Bu Karina dan Pak Tanaka membandingkan pengalaman perjalanan mereka ke Okinawa dan Nara.",
            audioLines: [
              {
                speaker: "カリナ",
                gender: "female",
                slot: 0,
                jp: "田中[たなか]さんは 沖縄[おきなわ]へ 行[い]った ことが ありますか。",
                id: "Pak Tanaka, apakah pernah pergi ke Okinawa?"
              },
              {
                speaker: "田中[たなか]",
                gender: "male",
                slot: 1,
                jp: "いいえ、沖縄[おきなわ]へは 一度[いちど]も 行[い]った ことが ありません。奈良[なら]へは 2回[かい] 行[い]った ことが ありますが。",
                id: "Tidak, ke Okinawa belum pernah pergi sekali pun. Kalau ke Nara sih sudah pernah pergi dua kali."
              },
              {
                speaker: "カリナ",
                gender: "female",
                slot: 0,
                jp: "そうですか。わたしは 去年[きょねん]の 夏[なつ]、沖縄[おきなわ]へ 行[い]きました。海[うみ]が とても きれいでしたよ。奈良[なら]は まだ ありません。",
                id: "Begitu ya. Musim panas tahun lalu saya pergi ke Okinawa. Lautnya sangat indah lho. Kalau Nara saya belum pernah."
              }
            ],
            prompt: "会話[かいわ]の 内容[ないよう]と 合[あ]って いるのは どれですか。",
            promptId: "Manakah yang sesuai dengan isi percakapan?",
            options: [
              "田中[たなか]さんは 沖縄[おきなわ]へ 2回[かい] 行[い]った ことが あります。",
              "カリナさんは 沖縄[おきなわ]へも 奈良[なら]へも 行[い]った ことが あります。",
              "カリナさんは 沖縄[おきなわ]へ 行[い]った ことが ありますが、奈良[なら]へは ありません。",
              "田中[たなか]さんも カリナさんも 奈良[なら]へ 行[い]った ことが ありません。"
            ],
            optionsId: [
              "Pak Tanaka pernah pergi ke Okinawa dua kali.",
              "Bu Karina pernah pergi baik ke Okinawa maupun ke Nara.",
              "Bu Karina pernah pergi ke Okinawa, tetapi belum pernah ke Nara.",
              "Baik Pak Tanaka maupun Bu Karina belum pernah pergi ke Nara."
            ],
            answer: 2,
            quickAnswer: "Tanaka: Nara 2x, Okinawa 0x. Karina: Okinawa 1x (tahun lalu), Nara 0x (まだありません).",
            explain: "Dalam soal perbandingan pengalaman gaya ujian, buat tabel mental cepat: Siapa pernah ke tempat mana. Perhatikan kalimat elipsis 奈良は まだ ありません yang berarti belum pernah ke Nara.",
            optionExplains: [
              "Tertukar tempat: Pak Tanaka pergi ke Nara 2 kali, bukan Okinawa.",
              "Salah: Bu Karina belum pernah pergi ke Nara.",
              "Benar! Karina sudah ke Okinawa tahun lalu dan belum ke Nara.",
              "Salah: Pak Tanaka sudah pernah ke Nara 2 kali."
            ]
          },
          {
            id: "ch19_s3_2",
            mondaiType: "task",
            mondaiLabel: "Pemahaman Tugas (Task)",
            situation: "Seorang pelanggan bertanya kepada pegawai supermarket tentang perubahan jam buka mulai bulan depan.",
            audioLines: [
              {
                speaker: "客[きゃく]",
                gender: "female",
                slot: 0,
                jp: "すみません、来月[らいげつ]から この 店[みせ]の 時間[じかん]が 変[か]わりますか。",
                id: "Permisi, mulai bulan depan apakah jam buka toko ini berubah?"
              },
              {
                speaker: "店員[てんいん]",
                gender: "male",
                slot: 1,
                jp: "はい。今月[こんげつ]までは 夜[よる] 10時[じ]まで 開[あ]いて いますが、来月[らいげつ]からは 少[すこ]し 短[みじか]く なって、夜[よる] 8時[じ]までに なります。",
                id: "Ya. Sampai bulan ini buka sampai jam 10 malam, tetapi mulai bulan depan menjadi sedikit lebih pendek, yaitu sampai jam 8 malam."
              },
              {
                speaker: "客[きゃく]",
                gender: "female",
                slot: 0,
                jp: "そうですか。日曜日[にちようび]も 8時[じ]までですか。",
                id: "Begitu ya. Hari Minggu juga sampai jam 8?"
              },
              {
                speaker: "店員[てんいん]",
                gender: "male",
                slot: 1,
                jp: "いいえ、日曜日[にちようび]だけは もっと 早[はや]く なって、夕方[ゆうがた] 6時[じ]までに なります。気[き]を つけて ください。",
                id: "Tidak, khusus hari Minggu menjadi lebih cepat, yaitu sampai jam 6 sore. Mohon diperhatikan ya."
              }
            ],
            prompt: "来月[らいげつ]の 月曜日[げつようび]、この 店[みせ]は 何時[なんじ]までに なりますか。",
            promptId: "Pada hari Senin bulan depan, toko ini buka sampai jam berapa?",
            options: [
              "夜[よる] 8時[じ]までに なります。",
              "夜[よる] 10時[じ]までに なります。",
              "夕方[ゆうがた] 6時[じ]までに なります。",
              "朝[あさ] 8時[じ]までに なります。"
            ],
            optionsId: [
              "Menjadi sampai jam 8 malam.",
              "Menjadi sampai jam 10 malam.",
              "Menjadi sampai jam 6 sore.",
              "Menjadi sampai jam 8 pagi."
            ],
            answer: 0,
            quickAnswer: "Bulan ini: s.d. jam 10 malam. Bulan depan (Senin–Sabtu): menjadi s.d. jam 8 malam. Khusus Minggu: menjadi s.d. jam 6 sore.",
            explain: "Perhatikan hari dan bulan yang ditanyakan pada prompt: 来月の月曜日 (hari Senin bulan depan), sehingga jam tutupnya adalah jam 8 malam (bukan jam 10 bulan ini dan bukan jam 6 khusus hari Minggu).",
            optionExplains: [
              "Benar! Hari Senin bulan depan tutup jam 8 malam.",
              "Salah bulan: jam 10 malam berlaku sampai bulan ini saja.",
              "Salah hari: jam 6 sore hanya berlaku khusus hari Minggu (日曜日だけ).",
              "Salah waktu: tutupnya jam 8 malam (夜), bukan pagi (朝)."
            ]
          },
          {
            id: "ch19_s3_3",
            mondaiType: "quick_response",
            mondaiLabel: "Respons Cepat (Quick Response)",
            situation: "Bu Kimura bertanya kepada Pak Budi apa yang dilakukannya saat liburan kemarin.",
            audioLines: [
              {
                speaker: "木村[きむら]",
                gender: "female",
                slot: 0,
                jp: "ブディさん、きのうの 休[やす]みは 何[なに]を しましたか。",
                id: "Pak Budi, libur kemarin melakukan apa?"
              }
            ],
            prompt: "正[ただ]しい 返事[へんじ]は どれですか。",
            promptId: "Manakah balasan yang paling tepat?",
            options: [
              "うちで 本[ほん]を 読[よ]んで、音楽[おんがく]を 聞[き]いたり しました。",
              "うちで 本[ほん]を 読[よ]んだり、音楽[おんがく]を 聞[き]いた ことが あります。",
              "うちで 本[ほん]を 読[よ]んだり、音楽[おんがく]を 聞[き]いたり でした。",
              "うちで 本[ほん]を 読[よ]んだり、音楽[おんがく]を 聞[き]いたり しました。"
            ],
            optionsId: [
              "Membaca buku (bentuk-て), mendengarkan musik, dan sebagainya di rumah.",
              "Membaca buku, pernah mendengarkan musik di rumah.",
              "Membaca buku, mendengarkan musik adalah (bentuk salah) di rumah.",
              "Membaca buku, mendengarkan musik, dan sebagainya di rumah."
            ],
            answer: 3,
            quickAnswer: "Struktur wajib Bab 19: V1-たり、V2-たり します/しました (keduanya memakai -たり dan diakhiri dengan します/しました).",
            explain: "Soal ini menguji ketelitian tata bahasa Bab 19 secara audio: kata kerja pertama dan kedua harus sama-sama berbentuk -たり, dan kalimat ditutup dengan しました (bukan でした atau ことがあります).",
            optionExplains: [
              "Salah tata bahasa: kata kerja pertama memakai -て (読んで), padahal pola ～たり memerlukan -たり pada kedua kata kerja.",
              "Salah pola: mencampur -たり dengan pola pengalaman ことがあります.",
              "Salah penutup: pola ～たり～たり selalu diakhiri します/しました, bukan です/でした.",
              "Benar! Pola V1-たり、V2-たり しました tepat secara gramatikal dan sesuai pertanyaan."
            ]
          },
          {
            id: "ch19_s3_4",
            mondaiType: "nuance",
            mondaiLabel: "Nuansa & Ekspresi (Nuance)",
            situation: "Seorang ibu menceritakan perubahan kebiasaan makan dan kesehatan anaknya kepada dokter.",
            audioLines: [
              {
                speaker: "母[はは]",
                gender: "female",
                slot: 0,
                jp: "先生[せんせい]、この 子[こ]は 去年[きょねん]まで あまり 野菜[やさい]を 食[た]べませんでしたが、最近[さいきん]は よく 食[た]べます。",
                id: "Dokter, anak ini sampai tahun lalu tidak begitu makan sayur, tetapi akhir-akhir ini sering makan."
              },
              {
                speaker: "医者[いしゃ]",
                gender: "male",
                slot: 1,
                jp: "そうですか。それは よかったですね。",
                id: "Begitu ya. Syukurlah kalau begitu."
              },
              {
                speaker: "母[はは]",
                gender: "female",
                slot: 0,
                jp: "ええ、体[からだ]も 前[まえ]より ずっと 丈夫[じょうぶ]に なりました。かぜも あまり ひかなく なりました。",
                id: "Ya, badannya juga menjadi jauh lebih kuat dibanding sebelumnya, dan jarang masuk angin juga."
              }
            ],
            prompt: "この 子[こ]に ついて 正[ただ]しいのは どれですか。",
            promptId: "Manakah yang benar tentang anak ini?",
            options: [
              "去年[きょねん]も 今年[ことし]も 野菜[やさい]を 全然[ぜんぜん] 食[た]べません。",
              "最近[さいきん] よく 野菜[やさい]を 食[た]べて、体[からだ]が 丈夫[じょうぶ]に なりました。",
              "野菜[やさい]を よく 食[た]べますが、体[からだ]は まだ 弱[よわ]いです。",
              "最近[さいきん] 野菜[やさい]を あまり 食[た]べなく なりました。"
            ],
            optionsId: [
              "Baik tahun lalu maupun tahun ini sama sekali tidak makan sayur.",
              "Akhir-akhir ini sering makan sayur dan badannya menjadi kuat.",
              "Sering makan sayur, tetapi badannya masih lemah.",
              "Akhir-akhir ini menjadi tidak begitu makan sayur."
            ],
            answer: 1,
            quickAnswer: "Dulu kurang makan sayur, sekarang sering makan (よく食べます) sehingga badan menjadi jauh lebih kuat (丈夫になりました).",
            explain: "Perhatikan alur perubahan dari masa lalu (去年まで) hingga sekarang (最近は). Kata ずっと memperkuat perbandingan perubahan menuju kondisi yang lebih baik (丈夫に なりました).",
            optionExplains: [
              "Salah: sekarang anak itu sudah sering makan sayur.",
              "Benar! Menggambarkan kebiasaan baru dan perubahan kondisi tubuh anak dengan tepat.",
              "Salah: tubuhnya sudah menjadi jauh lebih kuat dibanding sebelumnya.",
              "Terbalik total: perubahan yang terjadi adalah dari jarang makan menjadi sering makan."
            ]
          }
        ]
      }
    ]
  };

  window.MNN_CHOUKAI["20"] = {
    bab: 20,
    title: "Bab 20 — Bentuk Biasa / Kasual (普通形) dalam Percakapan Teman & Keluarga",
    grammarFocus: "普通形 (V / い-Adj / な-Adj / N) / Intonasi Tanya tanpa か / うん・ううん / ～けど",
    questions: [
      {
        id: "ch20_1",
        mondaiType: "quick_response",
        mondaiLabel: "Respons Cepat (Quick Response)",
        situation: "Kobayashi menyapa temannya, Thawaphon, di koridor kampus dengan bahasa santai.",
        audioLines: [
          {
            speaker: "小林[こばやし]",
            gender: "male",
            slot: 0,
            jp: "タワポンくん、もう 昼[ひる]ごはん 食[た]べた？",
            id: "Thawaphon, sudah makan siang belum?"
          }
        ],
        prompt: "タワポンくんの 返事[へんじ]で 一番[いちばん] いいのは どれですか。",
        promptId: "Manakah balasan Thawaphon yang paling alami?",
        options: [
          "うん、まだ 食[た]べて いない。これから 食[た]べるよ。",
          "ううん、まだだよ。いっしょに 食堂[しょくどう]へ 行[い]かない？",
          "はい、まだ 食[た]べませんでした。",
          "ううん、もう 食[た]べたよ。とても おいしかった。"
        ],
        optionsId: [
          "Ya, belum makan. Nanti aku mau makan.",
          "Belum nih. Mau pergi ke kantin bareng enggak?",
          "Ya, belum makan (bentuk sopan).",
          "Enggak, sudah makan kok. Enak banget."
        ],
        answer: 1,
        quickAnswer: "Untuk menjawab belum dalam ragam kasual, pakai ううん、まだだよ (bukan うん) lalu bisa mengajak dengan ～ない？.",
        explain: "Dalam percakapan kasual Bab 20: うん berarti 'ya' (dari はい), sedangkan ううん berarti 'tidak/belum' (dari いいえ). Untuk mengajak teman secara santai dipakai bentuk negatif biasa dengan intonasi tanya: 行かない？ (setara 行きますか/行きませんか).",
        optionExplains: [
          "Kontradiktif: memakai うん (ya), tetapi kalimat berikutnya menyatakan belum makan.",
          "Benar! Memakai ううん、まだだよ yang alami lalu mengajak teman dengan 行かない？.",
          "Salah: mencampur はい + 食べませんでした (ragam sopan) serta tidak sesuai makna 'belum' dengan はい.",
          "Kontradiktif: memakai ううん (tidak/belum), tetapi kalimat berikutnya bilang sudah makan."
        ]
      },
      {
        id: "ch20_2",
        mondaiType: "point",
        mondaiLabel: "Poin Penting (Point)",
        situation: "Ibu dan anaknya, Kenji, mengobrol santai tentang rencana hari Sabtu besok.",
        audioLines: [
          {
            speaker: "母[はは]",
            gender: "female",
            slot: 0,
            jp: "健二[けんじ]、あした 土曜日[どようび]だね。ひま？",
            id: "Kenji, besok hari Sabtu ya. Senggang enggak?"
          },
          {
            speaker: "健二[けんじ]",
            gender: "male",
            slot: 1,
            jp: "ううん、午前[ごぜん]は サッカーの 練習[れんしゅう]が あるよ。午後[ごご]は ひまだけど……。",
            id: "Enggak, pagi ada latihan sepak bola. Kalau siang sih senggang..."
          },
          {
            speaker: "母[はは]",
            gender: "female",
            slot: 0,
            jp: "じゃ、午後[ごご] おじいちゃんの うちへ 行[い]かない？",
            id: "Kalau gitu, siang pergi ke rumah kakek yuk?"
          },
          {
            speaker: "健二[けんじ]",
            gender: "male",
            slot: 1,
            jp: "いいね。でも、おじいちゃんに おみやげが 要[い]る？",
            id: "Boleh tuh. Tapi, perlu oleh-oleh buat kakek enggak?"
          },
          {
            speaker: "母[はは]",
            gender: "female",
            slot: 0,
            jp: "ううん、要[い]らないよ。わたしは ケーキを 買[か]ったから。",
            id: "Enggak usah kok. Soalnya ibu sudah beli kue."
          }
        ],
        prompt: "健二[けんじ]くんは あした 何[なに]を しますか。",
        promptId: "Besok Kenji akan melakukan apa?",
        options: [
          "午前[ごぜん]は ひまで、午後[ごご]は サッカーの 練習[れんしゅう]を する。",
          "午後[ごご] ケーキを 買[か]って、おじいちゃんの うちへ 行[い]く。",
          "午前[ごぜん]は サッカーの 練習[れんしゅう]を して、午後[ごご]は おじいちゃんの うちへ 行[い]く。",
          "あしたは 一日[いちにち] ひまだから、ずっと うちに いる。"
        ],
        optionsId: [
          "Pagi senggang, dan siang latihan sepak bola.",
          "Siang membeli kue, lalu pergi ke rumah kakek.",
          "Pagi latihan sepak bola, dan siang pergi ke rumah kakek.",
          "Besok seharian senggang, jadi terus berada di rumah."
        ],
        answer: 2,
        quickAnswer: "Pagi Kenji ada latihan bola (サッカーの 練習が ある), siangnya senggang dan setuju (いいね) pergi ke rumah kakek.",
        explain: "Percakapan keluarga ini menggunakan bentuk biasa Bab 20 secara penuh: ひま？ (tanpa だ/ですか), ひまだけど (～けど dari ～が), 要る？ / 要らないよ (bentuk kamus & ない dari いります), serta 買ったから (bentuk-た + から).",
        optionExplains: [
          "Terbalik waktunya: latihan sepak bola pagi hari, sedangkan waktu senggangnya siang hari.",
          "Salah pelaku: yang sudah membeli kue adalah ibu (わたしは ケーキを 買ったから), bukan Kenji yang akan membeli besok siang.",
          "Benar! Pagi latihan sepak bola, lalu siang pergi ke rumah kakek.",
          "Salah: Kenji sibuk di pagi hari dan akan pergi ke rumah kakek di siang hari."
        ]
      },
      {
        id: "ch20_3",
        mondaiType: "nuance",
        mondaiLabel: "Nuansa & Ekspresi (Nuance)",
        situation: "Yumi menanyakan kesan temannya, Anna, tentang pesta kemarin malam.",
        audioLines: [
          {
            speaker: "ユミ",
            gender: "female",
            slot: 0,
            jp: "アンナ、昨日[きのう]の パーティーは どうだった？ にぎやかだった？",
            id: "Anna, pesta kemarin gimana? Ramai enggak?"
          },
          {
            speaker: "アンナ",
            gender: "female",
            slot: 1,
            jp: "ううん、あまり にぎやかじゃなかったよ。でも、料理[りょうり]は とても おいしかった！",
            id: "Enggak, enggak terlalu ramai kok. Tapi, masakannya enak banget!"
          },
          {
            speaker: "ユミ",
            gender: "female",
            slot: 0,
            jp: "そう？ よかったね。",
            id: "Oh ya? Syukurlah."
          }
        ],
        prompt: "昨日[きのう]の パーティーは どうでしたか。",
        promptId: "Bagaimana pesta kemarin?",
        options: [
          "とても にぎやかで、料理[りょうり]も おいしかった。",
          "にぎやかだったが、料理[りょうり]は あまり おいしくなかった。",
          "にぎやかじゃなくて、料理[りょうり]も おいしくなかった。",
          "あまり にぎやかじゃなかったが、料理[りょうり]は とても おいしかった。"
        ],
        optionsId: [
          "Sangat ramai, dan masakannya juga enak.",
          "Ramai, tetapi masakannya kurang enak.",
          "Tidak ramai, dan masakannya juga tidak enak.",
          "Kurang ramai, tetapi masakannya sangat enak."
        ],
        answer: 3,
        quickAnswer: "Pola lampau biasa: な-Adj negatif lampau にぎやかじゃなかった (kurang ramai), sedangkan い-Adj lampau おいしかった (enak).",
        explain: "Soal ini menguji konjugasi bentuk lampau biasa pada kata sifat: Kata Sifat-な (にぎやか) memakai ～だった / ～じゃなかった, sedangkan Kata Sifat-い (おいしい) memakai ～かった / ～くなかった.",
        optionExplains: [
          "Salah: Anna menjawab ううん、あまり にぎやかじゃなかった (tidak terlalu ramai).",
          "Terbalik total antara keramaian dan rasa masakan.",
          "Salah di bagian makanan: masakannya justru sangat enak (とても おいしかった).",
          "Benar! Pestanya tidak terlalu ramai, tetapi makanannya sangat enak."
        ]
      },
      {
        id: "ch20_4",
        mondaiType: "task",
        mondaiLabel: "Pemahaman Tugas (Task)",
        situation: "Dua sahabat, Budi dan Ken, berdiskusi santai mengenai rencana pemesanan hotel di Osaka.",
        audioLines: [
          {
            speaker: "ブディ",
            gender: "male",
            slot: 0,
            jp: "ケン、来週[らいしゅう]の 大阪[おおさか]の ホテル、もう 調[しら]べた？",
            id: "Ken, hotel di Osaka buat minggu depan sudah kamu cek belum?"
          },
          {
            speaker: "ケン",
            gender: "male",
            slot: 1,
            jp: "うん、調[しら]べたよ。駅[えき]の 近[ちか]くの ホテルは 高[たか]かったけど、少[すこ]し 遠[とお]い ホテルは 安[やす]かったよ。",
            id: "Ya, sudah dicek kok. Hotel dekat stasiun memang mahal sih, tapi hotel yang agak jauh murah lho."
          },
          {
            speaker: "ブディ",
            gender: "male",
            slot: 0,
            jp: "じゃ、そっちの 安[やす]い ホテルが いいね。今日[きょう] 予約[よやく] できる？",
            id: "Kalau gitu, hotel yang murah itu oke juga ya. Hari ini bisa pesan?"
          },
          {
            speaker: "ケン",
            gender: "male",
            slot: 1,
            jp: "うん、できるよ。今夜[こんや] 電話[でんわ] して 予約[よやく] するね。",
            id: "Iya, bisa kok. Nanti malam aku telepon buat pesan ya."
          }
        ],
        prompt: "ケンさんは 今夜[こんや] 何[なに]を しますか。",
        promptId: "Malam ini Ken akan melakukan apa?",
        options: [
          "安[やす]い ホテルを 電話[でんわ]で 予約[よやく] する。",
          "駅[えき]の 近[ちか]くの 高[たか]い ホテルを 予約[よやく] する。",
          "ブディさんに 電話[でんわ]を して、ホテルを 調[しら]べる。",
          "来週[らいしゅう] ホテルへ 行[い]ってから、値段[ねだん]を 調[しら]べる。"
        ],
        optionsId: [
          "Memesan hotel yang murah lewat telepon.",
          "Memesan hotel mahal di dekat stasiun.",
          "Menelepon Budi, lalu mengecek hotel.",
          "Setelah pergi ke hotel minggu depan, mengecek harganya."
        ],
        answer: 0,
        quickAnswer: "Mereka sepakat memilih そっちの 安い ホテル (hotel murah yang agak jauh), dan Ken akan menelepon untuk memesan malam ini.",
        explain: "Dalam percakapan kasual ini muncul berbagai ciri khas Bab 20: penghilangan partikel を (ホテル、もう 調べた？ / 電話 して 予約 する), kata ganti kasual そっち (yang itu/di sana), serta konektor ～けど (tapi).",
        optionExplains: [
          "Benar! Hotel yang dipilih adalah yang murah (sedikit jauh dari stasiun), dan Ken memesannya malam ini lewat telepon.",
          "Salah: mereka tidak memilih hotel dekat stasiun karena mahal (高かったけど).",
          "Salah: Ken sudah selesai mengecek hotel sebelumnya dan akan menelepon pihak hotel, bukan Budi.",
          "Salah: harga sudah dicek dan pemesanan dilakukan malam ini, bukan minggu depan."
        ]
      }
    ],
    extraSessions: [
      {
        session: 2,
        label: "Situasi Sehari-hari / Kerja",
        title: "Bab 20 (Sesi 2) — Obrolan Santai Teman & Rekan Akrab",
        grammarFocus: "普通形 (V・い-Adj・な-Adj・N) / うん・ううん / ～けど / こっち・そっち・どっち",
        questions: [
          {
            id: "ch20_s2_1",
            mondaiType: "task",
            mondaiLabel: "Pemahaman Tugas (Task)",
            situation: "Dua teman kampus, Dina dan Yuki, berdiskusi santai memilih tempat makan siang.",
            audioLines: [
              {
                speaker: "ユキ",
                gender: "female",
                slot: 0,
                jp: "ディナ、もう 昼[ひる]ごはん 食[た]べた？",
                id: "Dina, sudah makan siang belum?"
              },
              {
                speaker: "ディナ",
                gender: "female",
                slot: 1,
                jp: "ううん、まだだよ。駅[えき]の 前[まえ]の カレー屋[や]に 行[い]かない？",
                id: "Belum nih. Mau pergi ke kedai kari di depan stasiun enggak?"
              },
              {
                speaker: "ユキ",
                gender: "female",
                slot: 0,
                jp: "あそこは おいしいけど、今[いま] 人[ひと]が 多[おお]くて とても 混[こ]んで いるよ。こっちの ラーメン屋[や]の ほうが 早[はや]くて 安[やす]いよ。",
                id: "Di sana memang enak sih, tapi sekarang orangnya banyak dan sangat ramai lho. Kedai ramen sebelah sini lebih cepat dan murah lho."
              },
              {
                speaker: "ディナ",
                gender: "female",
                slot: 1,
                jp: "そう？ じゃ、そっちが いいね。ラーメン屋[や]へ 行[い]く！",
                id: "Oh ya? Kalau gitu, yang itu oke tuh. Ayo ke kedai ramen!"
              }
            ],
            prompt: "二人[ふたり]は これから どこへ 行[い]きますか。",
            promptId: "Setelah ini mereka berdua pergi ke mana?",
            options: [
              "駅[えき]の 前[まえ]の カレー屋[や]へ 行[い]く。",
              "早[はや]くて 安[やす]い ラーメン屋[や]へ 行[い]く。",
              "混[こ]んで いる レストランへ 行[い]く。",
              "もう 食[た]べたから、どこへも 行[い]かない。"
            ],
            optionsId: [
              "Pergi ke kedai kari di depan stasiun.",
              "Pergi ke kedai ramen yang cepat dan murah.",
              "Pergi ke restoran yang ramai.",
              "Karena sudah makan, tidak pergi ke mana-mana."
            ],
            answer: 1,
            quickAnswer: "Kedai kari enak tapi ramai (混んでいる), jadi mereka memilih kedai ramen yang cepat dan murah (こっち→そっちがいい).",
            explain: "Dalam percakapan santai Bab 20, kata tunjuk tempat memakai こっち (sini, dekat pembicara) dan そっち (situ, merujuk usulan lawan bicara), serta kontras memakai ～けど.",
            optionExplains: [
              "Salah: kedai kari ditolak karena sedang sangat ramai.",
              "Benar! Dina menyetujui usulan Yuki ke kedai ramen yang cepat dan murah.",
              "Salah: mereka justru menghindari tempat yang ramai.",
              "Salah: Dina menjawab ううん、まだだよ (belum makan)."
            ]
          },
          {
            id: "ch20_s2_2",
            mondaiType: "point",
            mondaiLabel: "Poin Penting (Point)",
            situation: "Ken dan Takashi mengobrol santai tentang rencana hari Minggu mereka.",
            audioLines: [
              {
                speaker: "ケン",
                gender: "male",
                slot: 0,
                jp: "タカシ、今週[こんしゅう]の 日曜日[にちようび] ひま？",
                id: "Takashi, hari Minggu minggu ini senggang enggak?"
              },
              {
                speaker: "タカシ",
                gender: "male",
                slot: 1,
                jp: "うん、午後[ごご]は ひまだよ。午前[ごぜん]は アルバイトが あるけど。",
                id: "Iya, kalau siang sih senggang kok. Pagi ada kerja paruh waktu tapi."
              },
              {
                speaker: "ケン",
                gender: "male",
                slot: 0,
                jp: "じゃ、午後[ごご] サッカーの 試合[しあい]を 見[み]に 行[い]かない？ チケットが 2枚[まい] あるよ。",
                id: "Kalau gitu, siang pergi nonton pertandingan sepak bola yuk? Aku punya 2 tiket nih."
              },
              {
                speaker: "タカシ",
                gender: "male",
                slot: 1,
                jp: "ほんとう？ ありがとう！ スタジアムへ 行[い]く まえに、駅[えき]で 昼[ひる]ごはんを 食[た]べない？",
                id: "Benaran? Makasih! Sebelum pergi ke stadion, mau makan siang di stasiun enggak?"
              },
              {
                speaker: "ケン",
                gender: "male",
                slot: 0,
                jp: "いいね。じゃ、12時[じ]に 駅[えき]で 会[あ]う？",
                id: "Boleh tuh. Kalau gitu, ketemu di stasiun jam 12 ya?"
              }
            ],
            prompt: "タカシくんは 日曜日[にちようび]に 何[なに]を しますか。",
            promptId: "Apa yang akan dilakukan Takashi pada hari Minggu?",
            options: [
              "一日中[いちにちじゅう] アルバイトを する。",
              "午前[ごぜん]は サッカーを 見[み]て、午後[ごご]は アルバイトを する。",
              "アルバイトの まえに、ケンくんと 昼[ひる]ごはんを 食[た]べる。",
              "午前[ごぜん]は アルバイトを して、午後[ごご]は サッカーの 試合[しあい]を 見[み]に 行[い]く。"
            ],
            optionsId: [
              "Kerja paruh waktu seharian.",
              "Pagi menonton sepak bola, dan siang kerja paruh waktu.",
              "Sebelum kerja paruh waktu, makan siang bersama Ken.",
              "Pagi kerja paruh waktu, dan siang pergi menonton pertandingan sepak bola."
            ],
            answer: 3,
            quickAnswer: "Pagi Takashi kerja paruh waktu (午前はアルバイトがある), siangnya senggang dan ikut menonton bola bersama Ken.",
            explain: "Dialog ini memadukan bentuk biasa Bab 20 (ひま？ / あるけど / 行かない？ / 食べない？) dengan urutan jadwal pagi dan siang.",
            optionExplains: [
              "Salah: kerja paruh waktunya hanya di pagi hari (午前).",
              "Terbalik waktunya: kerja paruh waktu pagi, menonton bola siang.",
              "Salah urutan: makan siang dilakukan jam 12 setelah kerja paruh waktu, sebelum ke stadion.",
              "Benar! Sesuai persis dengan rencana Takashi dari pagi hingga siang."
            ]
          },
          {
            id: "ch20_s2_3",
            mondaiType: "quick_response",
            mondaiLabel: "Respons Cepat (Quick Response)",
            situation: "Yumi bertanya kepada temannya tentang film yang ditonton kemarin.",
            audioLines: [
              {
                speaker: "ユミ",
                gender: "female",
                slot: 0,
                jp: "昨日[きのう] 見[み]た 映画[えいが]、おもしろかった？",
                id: "Film yang kamu tonton kemarin, seru enggak?"
              }
            ],
            prompt: "友達[ともだち]の 返事[へんじ]で 一番[いちばん] いいのは どれですか。",
            promptId: "Manakah balasan teman yang paling alami?",
            options: [
              "うん、すごく おもしろかったよ。もう 一回[いっかい] 見[み]たいよ。",
              "ううん、すごく おもしろかったよ。",
              "うん、ぜんぜん おもしろく なかったよ。",
              "ううん、あした 見[み]に 行[い]く ことが できない。"
            ],
            optionsId: [
              "Iya, seru banget lho. Pengen nonton sekali lagi deh.",
              "Enggak, seru banget lho.",
              "Iya, sama sekali enggak seru lho.",
              "Enggak, besok tidak bisa pergi menonton."
            ],
            answer: 0,
            quickAnswer: "Dalam ragam kasual, うん (ya) harus selaras dengan kalimat positif (おもしろかった), sedangkan ううん (tidak) selaras dengan negatif.",
            explain: "Penggunaan うん dan ううん sering menjebak pemula. Jika jawabannya setuju/membenarkan (seru), gunakan うん; jika menyangkal (tidak seru), baru gunakan ううん.",
            optionExplains: [
              "Benar! Pemakaian うん selaras dengan kesan positif dan ragam biasa Bab 20.",
              "Kontradiktif: memakai ううん (tidak), tetapi menyatakan sangat seru.",
              "Kontradiktif: memakai うん (ya), tetapi menyatakan sama sekali tidak seru.",
              "Tidak nyambung: pertanyaan menanyakan kesan film kemarin, bukan jadwal besok."
            ]
          },
          {
            id: "ch20_s2_4",
            mondaiType: "nuance",
            mondaiLabel: "Nuansa & Ekspresi (Nuance)",
            situation: "Budi menanyakan kesan temannya, Andi, tentang pekerjaan paruh waktu yang baru.",
            audioLines: [
              {
                speaker: "ブディ",
                gender: "male",
                slot: 0,
                jp: "アンディ、新[あたら]しい アルバイトは どう？ 大変[たいへん]？",
                id: "Andi, kerja paruh waktu yang baru gimana? Berat enggak?"
              },
              {
                speaker: "アンディ",
                gender: "male",
                slot: 1,
                jp: "ううん、そんなに 大変[たいへん]じゃ ないよ。みんな 親切[しんせつ]で、仕事[しごと]も すぐ 覚[おぼ]えたよ。ただ、お金[かね]は あまり 高[たか]く ないけどね。",
                id: "Enggak, enggak terlalu berat kok. Semuanya ramah dan pekerjaannya juga cepat kuhafal. Cuma, bayarannya enggak terlalu tinggi sih."
              }
            ],
            prompt: "アンディさんの アルバイトは どうですか。",
            promptId: "Bagaimana kerja paruh waktu Andi?",
            options: [
              "お金[かね]は 高[たか]いが、仕事[しごと]が とても 大変[たいへん]だ。",
              "みんな 親切[しんせつ]じゃ ないから、もう 辞[や]めたい。",
              "大変[たいへん]じゃ なくて みんな 親切[しんせつ]だけど、お金[かね]は あまり 高[たか]く ない。",
              "仕事[しごと]を 覚[おぼ]える ことが できなくて、毎日[まいにち] 困[こま]って いる。"
            ],
            optionsId: [
              "Bayarannya tinggi, tetapi pekerjaannya sangat berat.",
              "Karena semua orang tidak ramah, sudah ingin berhenti.",
              "Tidak berat dan semua orang ramah, tetapi bayarannya tidak terlalu tinggi.",
              "Tidak bisa menghafal pekerjaannya dan setiap hari kesulitan."
            ],
            answer: 2,
            quickAnswer: "Sisi plus: 大変じゃない (tidak berat), みんな親切 (ramah), kerja cepat dihafal. Sisi minus: お金はあまり高くない (bayaran kurang tinggi).",
            explain: "Dalam percakapan santai Bab 20, pembicara sering melunakkan keluhan di akhir kalimat memakai ～けどね (tapi sih...).",
            optionExplains: [
              "Terbalik total: pekerjaannya tidak berat dan bayarannya tidak tinggi.",
              "Salah: rekan kerjanya ramah (みんな親切) dan tidak ada niat berhenti.",
              "Benar! Menangkap sisi positif dan catatan kecil soal bayaran.",
              "Salah: pekerjaannya justru cepat dihafal (すぐ覚えた)."
            ]
          }
        ]
      },
      {
        session: 3,
        label: "Tantangan Gaya Ujian",
        title: "Bab 20 (Sesi 3) — Tantangan Percakapan Kasual & Nuansa Ujian",
        grammarFocus: "普通形 (V・い-Adj・な-Adj・N) / うん・ううん / ～けど / どっち",
        questions: [
          {
            id: "ch20_s3_1",
            mondaiType: "task",
            mondaiLabel: "Pemahaman Tugas (Task)",
            situation: "Dua sahabat, Maria dan Anna, berdiskusi santai tentang barang yang harus dibawa untuk piknik besok.",
            audioLines: [
              {
                speaker: "マリア",
                gender: "female",
                slot: 0,
                jp: "アンナ、あしたの ピクニック、カメラを 持[も]って 行[い]く？",
                id: "Anna, piknik besok bawa kamera enggak?"
              },
              {
                speaker: "アンナ",
                gender: "female",
                slot: 1,
                jp: "ううん、スマホで 撮[と]るから、カメラは 要[い]らないよ。おべんとうは どう する？ 買[か]って 行[い]く？",
                id: "Enggak, soalnya foto pakai ponsel, jadi enggak perlu kamera. Bekalnya gimana? Beli dulu enggak?"
              },
              {
                speaker: "マリア",
                gender: "female",
                slot: 0,
                jp: "おべんとうは わたしが 朝[あさ] 作[つく]るから、アンナは 買[か]わなくて いいよ。でも、飲[の]み物[もの]は 忘[わす]れないで ね。",
                id: "Bekalnya aku yang buat besok pagi, jadi Anna enggak usah beli ya. Tapi, minumannya jangan lupa ya."
              },
              {
                speaker: "アンナ",
                gender: "female",
                slot: 1,
                jp: "わかった！ じゃ、お茶[ちゃ]を 2本[ほん] 買[か]って 持[も]って 行[い]くね。",
                id: "Oke! Kalau gitu, aku beli dan bawa 2 botol teh ya."
              }
            ],
            prompt: "アンナさんは あした 何[なに]を 持[も]って 行[い]きますか。",
            promptId: "Besok Anna membawa apa?",
            options: [
              "カメラと おべんとうを 持[も]って 行[い]く。",
              "おべんとうと 飲[の]み物[もの]を 持[も]って 行[い]く。",
              "飲[の]み物[もの]を 持[も]って 行[い]く。",
              "カメラだけ 持[も]って 行[い]く。"
            ],
            optionsId: [
              "Membawa kamera dan bekal.",
              "Membawa bekal dan minuman.",
              "Membawa minuman.",
              "Hanya membawa kamera."
            ],
            answer: 2,
            quickAnswer: "Kamera: 要らない (tidak perlu). Bekal: Maria yang buat, jadi Anna 買わなくていい (tidak usah). Minuman: Anna beli 2 botol teh (飲み物は忘れないで).",
            explain: "Dialog ini menggabungkan bentuk kasual Bab 20 dengan pola Bab 17: 要らないよ (tidak butuh), 買わなくて いいよ (bentuk biasa dari 買わなくてもいいです), dan 忘れないで ね (bentuk biasa dari 忘れないでください).",
            optionExplains: [
              "Salah: kamera tidak dibawa dan bekal dibuat oleh Maria.",
              "Salah: bekal dibuat oleh Maria, Anna hanya membawa minuman.",
              "Benar! Anna membeli dan membawa dua botol teh (minuman).",
              "Salah: kamera justru diputuskan tidak perlu dibawa."
            ]
          },
          {
            id: "ch20_s3_2",
            mondaiType: "point",
            mondaiLabel: "Poin Penting (Point)",
            situation: "Dua mahasiswa, Kenji dan Budi, mengobrol santai saat hendak pulang dari kampus.",
            audioLines: [
              {
                speaker: "ブディ",
                gender: "male",
                slot: 0,
                jp: "健二[けんじ]、外[そと]は まだ 雨[あめ] 降[ふ]って いる？",
                id: "Kenji, di luar masih turun hujan enggak?"
              },
              {
                speaker: "健二[けんじ]",
                gender: "male",
                slot: 1,
                jp: "ううん、もう 降[ふ]って いないよ。でも、風[かぜ]が 強[つよ]くて、すごく 寒[さむ]く なったよ。",
                id: "Enggak, sudah enggak turun kok. Tapi, anginnya kencang dan jadi dingin banget lho."
              },
              {
                speaker: "ブディ",
                gender: "male",
                slot: 0,
                jp: "そうか。じゃ、今日[きょう]は 自転車[じてんしゃ]で 帰[かえ]らないで、バスで 帰[かえ]るよ。",
                id: "Oh gitu. Kalau gitu, hari ini enggak pulang naik sepeda, aku pulang naik bus aja deh."
              },
              {
                speaker: "健二[けんじ]",
                gender: "male",
                slot: 1,
                jp: "あ、7時[じ]の バスが 最後[さいご]だから、今[いま] すぐ 出[で]て！",
                id: "Eh, bus jam 7 itu yang terakhir, jadi keluar sekarang juga!"
              }
            ],
            prompt: "ブディさんは どうして バスで 帰[かえ]りますか。",
            promptId: "Mengapa Budi pulang naik bus?",
            options: [
              "雨[あめ]は 降[ふ]って いないが、風[かぜ]が 強[つよ]くて 寒[さむ]いから。",
              "今[いま]も 強[つよ]い 雨[あめ]が 降[ふ]って いるから。",
              "自転車[じてんしゃ]を 駅[えき]に 忘[わす]れたから。",
              "7時[じ]の バスが もう 出[で]たから。"
            ],
            optionsId: [
              "Karena meskipun hujan tidak turun, anginnya kencang dan dingin.",
              "Karena sekarang pun masih turun hujan lebat.",
              "Karena lupa meninggalkan sepeda di stasiun.",
              "Karena bus jam 7 sudah berangkat."
            ],
            answer: 0,
            quickAnswer: "Hujan sudah berhenti (もう降っていない), tetapi angin kencang dan dingin (風が強くてすごく寒くなった) sehingga Budi memilih naik bus.",
            explain: "Dalam soal sebab-akibat gaya ujian, waspadai pengecoh yang memakai fakta yang sudah berlalu (hujan tadi sudah berhenti, bukan masih hujan).",
            optionExplains: [
              "Benar! Alasan Budi naik bus adalah angin kencang dan udara menjadi sangat dingin.",
              "Salah: Kenji mengatakan hujan sudah tidak turun (もう降っていないよ).",
              "Salah: tidak ada cerita lupa sepeda di stasiun.",
              "Salah: bus jam 7 belum berangkat, masih sempat kalau keluar sekarang."
            ]
          },
          {
            id: "ch20_s3_3",
            mondaiType: "quick_response",
            mondaiLabel: "Respons Cepat (Quick Response)",
            situation: "Seorang teman bertanya dengan santai apakah kamu tahu cara membaca sebuah kanji.",
            audioLines: [
              {
                speaker: "小林[こばやし]",
                gender: "male",
                slot: 0,
                jp: "ねえ、この 漢字[かんじ]の 読[よ]み方[かた]、わかる？",
                id: "Hei, cara baca kanji ini kamu tahu enggak?"
              }
            ],
            prompt: "正[ただ]しい 返事[へんじ]は どれですか。",
            promptId: "Manakah balasan yang paling alami?",
            options: [
              "うん、ぜんぜん わからないよ。",
              "ううん、わからない。ちょっと 待[ま]って、今[いま] 辞書[じしょ]で 調[しら]べるよ。",
              "ううん、よく わかるよ。",
              "はい、きのう 書[か]きました。"
            ],
            optionsId: [
              "Iya, sama sekali enggak tahu nih.",
              "Enggak, enggak tahu. Tunggu sebentar, sekarang aku cek di kamus ya.",
              "Enggak, tahu banget kok.",
              "Ya, kemarin sudah saya tulis."
            ],
            answer: 1,
            quickAnswer: "Tidak tahu dalam ragam kasual: ううん、わからない (diikuti ajakan/tindakan alami dalam bentuk biasa: 調べるよ).",
            explain: "Periksa konsistensi antara kata seru kasual (うん/ううん), bentuk biasa (わからない・調べる), dan konteks pertanyaan (menanyakan cara baca kanji).",
            optionExplains: [
              "Kontradiktif: memakai うん (ya), tetapi diikuti わからない (tidak tahu).",
              "Benar! Selaras maknanya dan konsisten memakai ragam santai.",
              "Kontradiktif: memakai ううん (tidak), tetapi diikuti よくわかる (sangat tahu).",
              "Salah ragam dan tidak nyambung: memakai bentuk sopan dan menjawab soal menulis."
            ]
          },
          {
            id: "ch20_s3_4",
            mondaiType: "nuance",
            mondaiLabel: "Nuansa & Ekspresi (Nuance)",
            situation: "Dua teman, Adi dan Ken, membandingkan dua pilihan kamar apartemen secara santai.",
            audioLines: [
              {
                speaker: "アディ",
                gender: "male",
                slot: 0,
                jp: "ケン、この アパートと あの アパート、どっちが いい？",
                id: "Ken, apartemen ini dan apartemen itu, bagusan yang mana?"
              },
              {
                speaker: "ケン",
                gender: "male",
                slot: 1,
                jp: "うーん、こっちは 駅[えき]に 近[ちか]くて 便利[べんり]だけど、部屋[へや]が 狭[せま]くて 古[ふる]いね。あっちは 駅[えき]から 少[すこ]し 遠[とお]いけど、新[あたら]しくて 静[しず]かだよ。",
                id: "Hmm, yang ini dekat stasiun dan praktis sih, tapi kamarnya sempit dan tua ya. Yang sana agak jauh dari stasiun sih, tapi baru dan tenang lho."
              },
              {
                speaker: "アディ",
                gender: "male",
                slot: 0,
                jp: "そうか。わたしは 静[しず]かな 部屋[へや]が 好[す]きだから、少[すこ]し 遠[とお]くても あっちが いいよ。",
                id: "Oh gitu. Karena aku suka kamar yang tenang, meskipun agak jauh, yang sana aja deh."
              }
            ],
            prompt: "アディさんは どうして あっちの アパートが いいですか。",
            promptId: "Mengapa Adi memilih apartemen yang di sana (あっち)?",
            options: [
              "駅[えき]に 近[ちか]くて、とても 便利[べんり]だから。",
              "部屋[へや]が 狭[せま]くて、古[ふる]いから。",
              "こっちの アパートが 静[しず]かだから。",
              "あっちの 部屋[へや]が 新[あたら]しくて 静[しず]かだから。"
            ],
            optionsId: [
              "Karena dekat stasiun dan sangat praktis.",
              "Karena kamarnya sempit dan tua.",
              "Karena apartemen yang di sini tenang.",
              "Karena kamar yang di sana baru dan tenang."
            ],
            answer: 3,
            quickAnswer: "Adi lebih memilih lingkungan tenang (静かな部屋が好き), jadi meski agak jauh ia memilih あっち (baru & tenang) daripada こっち (dekat tapi sempit & tua).",
            explain: "Soal ini menggabungkan perbandingan こっち vs あっち dalam ragam kasual Bab 20 dengan kata sifat sambung Bab 16 (近くて・狭くて・新しくて) serta kata sambung ～けど.",
            optionExplains: [
              "Salah apartemen: dekat stasiun dan praktis adalah ciri こっち, bukan あっち.",
              "Salah: sempit dan tua adalah kekurangan こっち.",
              "Tertukar: yang tenang adalah あっち, bukan こっち.",
              "Benar! Adi memilih あっち karena menyukai kamar yang tenang (dan apartemen itu baru serta tenang)."
            ]
          }
        ]
      }
    ]
  };
})();
