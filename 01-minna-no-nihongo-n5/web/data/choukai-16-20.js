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
    ]
  };
})();
