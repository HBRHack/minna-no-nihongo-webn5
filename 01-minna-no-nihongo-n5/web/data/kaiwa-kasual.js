/* Kaiwa Kasual (Luar Minna no Nihongo) + Bank Kuis Pemahaman Kaiwa Buku & Kasual
 * - window.MNN_KAIWA_CASUAL: 20 skenario percakapan sehari-hari di Jepang (teman, konbini, stasiun, restoran, klinik, pos, bank, apartemen, kerja, darurat, dll)
 * - window.MNN_KAIWA_BOOK_QUIZ: kuis pemahaman untuk dialog Kaiwa Buku Bab 1–25
 * Seluruh kanji memakai format furigana ketat 漢字[かな].
 */
window.MNN_KAIWA_CASUAL = [
  {
    id: "kasual-01",
    no: 1,
    category: "Pertemanan",
    title: "ともだちとの さそい — Ngobrol Santai dengan Teman (タメ口[ぐち])",
    scene: "Kenji dan Dika adalah teman akrab yang mengobrol saat jam makan siang memakai bahasa kasual tanpa です/ます.",
    levelNote: "Minna no Nihongo Bab 1–19 memakai です/ます. Di luar kantor/dengan teman sebaya di Jepang, akhir kalimat dipendekkan menjadi Bentuk Biasa (Bab 20 / タメ口[ぐち]).",
    roles: [
      { id: "kenji", name: "けんじ", label: "Kenji · Teman Jepang", avatar: "🧑", gender: "male", tempo: "lincah" },
      { id: "dika", name: "ディカ", label: "Dika · Teman Indonesia", avatar: "🙋‍♂️", gender: "male", tempo: "normal" }
    ],
    lines: [
      {
        speakerId: "kenji",
        speaker: "けんじ",
        gender: "male",
        jp: "おー、ディカ！きょう ひるごはん、もう たべた？",
        romaji: "Oo, Dika! Kyou hirugohan, mou tabeta?",
        id: "Hei, Dika! Hari ini makan siang udah makan belum?",
        politeJp: "もう たべましたか。",
        note: "たべましたか → たべた？ dengan intonasi naik di akhir."
      },
      {
        speakerId: "dika",
        speaker: "ディカ",
        gender: "male",
        jp: "ううん、まだだよ。けんじは？",
        romaji: "Uun, mada da yo. Kenji wa?",
        id: "Belum nih. Kenji sendiri?",
        politeJp: "いいえ、まだです。けんじさんは？",
        note: "ううん = enggak (kasual dari いいえ). Partikel よ memberi kesan akrab."
      },
      {
        speakerId: "kenji",
        speaker: "けんじ",
        gender: "male",
        jp: "おれも まだ。いまから コンビニに いかない？",
        romaji: "Ore mo mada. Ima kara konbini ni ikanai?",
        id: "Aku juga belum. Mau ke konbini sekarang enggak?",
        politeJp: "わたしも まだです。これから コンビニへ いきませんか。",
        note: "いかない？ adalah ajakan kasual dari いきませんか."
      },
      {
        speakerId: "dika",
        speaker: "ディカ",
        gender: "male",
        jp: "いいね！あそこの セブン、おにぎりが おいしいよね。",
        romaji: "Ii ne! Asoko no Sebun, onigiri ga oishii yo ne.",
        id: "Boleh tuh! Seven-Eleven di sana onigirinya enak kan.",
        politeJp: "いいですね。おいしいですね。",
        note: "いい + ね! sangat sering dipakai saat setuju antusias."
      },
      {
        speakerId: "kenji",
        speaker: "けんじ",
        gender: "male",
        jp: "うん、ツナマヨが さいこう！じゃあ、いこうぜ。",
        romaji: "Un, tsunamayo ga saikou! Jaa, ikou ze.",
        id: "Iya, tuna mayo-nya juara! Yuk berangkat!",
        politeJp: "はい。では、いきましょう。",
        note: "いこう = bentuk ajakan kasual dari いきましょう."
      },
      {
        speakerId: "dika",
        speaker: "ディカ",
        gender: "male",
        jp: "おっけー！ちょっと まって、さいふ もってくる。",
        romaji: "Okkee! Chotto matte, saifu motte kuru.",
        id: "Oke! Tunggu bentar, aku ambil dompet dulu.",
        politeJp: "すみません、すこし まって ください。",
        note: "まって = bentuk pendek dari まって ください."
      }
    ],
    tips: [
      "Jangan gunakan タメ口[ぐち] (bahasa kasual) ke bos, guru, atau orang yang baru dikenal; pakai ke teman dekat/sebaya saja.",
      "Kata はい menjadi うん (un), dan いいえ menjadi ううん (uun) dalam obrolan santai."
    ],
    quiz: [
      {
        id: "kq-01-1",
        prompt: "Dalam percakapan kasual antarteman, 「もう たべましたか」 biasa disingkat menjadi apa?",
        promptRomaji: "Mou tabemashita ka -> ?",
        speakText: "もう たべた？",
        options: [
          { jp: "もう たべた？", romaji: "Mou tabeta?" },
          { jp: "もう たべます？", romaji: "Mou tabemasu?" },
          { jp: "もう たべないで。", romaji: "Mou tabenaide." },
          { jp: "もう たべるますか。", romaji: "Mou taberumasu ka." }
        ],
        answer: 0,
        quickAnswer: "Lampau sopan ～ましたか disingkat menjadi Bentuk -Ta (たべた？) dengan intonasi naik.",
        explain: "Di percakapan kasual, 食[た]べましたか berubah ke bentuk -Ta kasual 「もう たべた？」 tanpa akhiran か.",
        optionExplains: [
          "BENAR: たべた？ adalah bentuk biasa lampau dari たべましたか.",
          "SALAH: Bentuk ます menunjukkan kalimat sopan dan maknanya bukan lampau ('sudah').",
          "SALAH: たべないで berarti larangan ('jangan makan').",
          "SALAH: Penggabungan たべる + ます adalah bentuk tata bahasa tidak sah."
        ]
      },
      {
        id: "kq-01-2",
        prompt: "Kata 「ううん」 yang diucapkan Dika dalam dialog berarti apa?",
        promptRomaji: "Uun = ?",
        speakText: "ううん、まだだよ。",
        options: [
          { jp: "いいえ (Enggak / Tidak)", romaji: "Iie" },
          { jp: "はい (Iya)", romaji: "Hai" },
          { jp: "ありがとう (Terima kasih)", romaji: "Arigatou" },
          { jp: "すみません (Permisi)", romaji: "Sumimasen" }
        ],
        answer: 0,
        quickAnswer: "ううん (uun) = bentuk kasual dari いいえ (tidak/enggak), sedangkan うん (un) = はい (iya).",
        explain: "Perhatikan panjang-pendeknya: 1 suku kata うん berarti 'ya', sedangkan berayun ううん berarti 'enggak'.",
        optionExplains: [
          "BENAR: ううん dipakai saat menjawab negatif secara akrab.",
          "SALAH: 'Ya' dalam bahasa kasual adalah うん (lebih pendek).",
          "SALAH: Tidak bermakna terima kasih.",
          "SALAH: Tidak bermakna permisi."
        ]
      },
      {
        id: "kq-01-3",
        prompt: "Ajakan kasual untuk menggantikan 「コンビニへ いきませんか」 di dialog tersebut adalah...",
        promptRomaji: "Konbini ni ikanai?",
        speakText: "コンビニに いかない？",
        options: [
          { jp: "コンビニに いかない？", romaji: "Konbini ni ikanai?" },
          { jp: "コンビニを のまない？", romaji: "Konbini o nomanai?" },
          { jp: "コンビニが あった？", romaji: "Konbini ga atta?" },
          { jp: "コンビニは しりません。", romaji: "Konbini wa shirimasen." }
        ],
        answer: 0,
        quickAnswer: "V-ませんか (ajakan sopan) berubah menjadi V-ない？ (ajakan kasual).",
        explain: "いきます → いかない？ dipakai akrab seperti 'yuk pergi / mau pergi enggak?'.",
        optionExplains: [
          "BENAR: Bentuk -Nai dengan intonasi tanya menjadi ajakan santai.",
          "SALAH: のまない berarti 'tidak minum'.",
          "SALAH: あった berarti 'ada (lampau)'.",
          "SALAH: Menyatakan 'tidak tahu'."
        ]
      }
    ]
  },
  {
    id: "kasual-02",
    no: 2,
    category: "Belanja Harian",
    title: "コンビニの レジ — Di Kasir Konbini (Hangatkan Bento & Kantong)",
    scene: "Kalimat wajib sehari-hari saat membayar makan siang di Seven-Eleven, Lawson, atau FamilyMart Jepang.",
    levelNote: "Kasir berbicara cepat memakai bahasa layanan (敬語[けいご] ringan), tetapi pembeli cukup merespons ringkas & jelas.",
    roles: [
      { id: "tenin", name: "てんいん", label: "Kasir Konbini · Wanita", avatar: "👩‍🏪", gender: "female", tempo: "normal" },
      { id: "kyaku", name: "あなた", label: "Pembeli · Kamu", avatar: "🛍️", gender: "male", tempo: "normal" }
    ],
    lines: [
      {
        speakerId: "tenin",
        speaker: "てんいん",
        gender: "female",
        jp: "いらっしゃいませ。おべんとう、あたためますか。",
        romaji: "Irasshaimase. Obentou, atatamemasu ka.",
        id: "Selamat datang. Bentonya mau dihangatkan?"
      },
      {
        speakerId: "kyaku",
        speaker: "あなた",
        gender: "male",
        jp: "はい、おねがいします。",
        romaji: "Hai, onegaishimasu.",
        id: "Ya, tolong hangatkan."
      },
      {
        speakerId: "tenin",
        speaker: "てんいん",
        gender: "female",
        jp: "レジぶくろは ごりように なりますか。",
        romaji: "Rejibukuro wa goriyou ni narimasu ka.",
        id: "Apakah Anda perlu kantong plastik belanja?"
      },
      {
        speakerId: "kyaku",
        speaker: "あなた",
        gender: "male",
        jp: "あ、いいです。マイバッグが あります。",
        romaji: "A, ii desu. Mai baggu ga arimasu.",
        id: "Oh, tidak usah (cukup). Saya bawa tas belanja sendiri.",
        note: "Di kasir, 「いいです」 dengan nada menolak sopan berarti 'tidak perlu / sudah cukup'."
      },
      {
        speakerId: "tenin",
        speaker: "てんいん",
        gender: "female",
        jp: "かしこまりました。おしはらいは どう なさいますか。",
        romaji: "Kashikomarimashita. Oshiharai wa dou nasaimasu ka.",
        id: "Baik. Pembayarannya mau menggunakan apa?"
      },
      {
        speakerId: "kyaku",
        speaker: "あなた",
        gender: "male",
        jp: "PayPayで おねがいします。",
        romaji: "Peipei de onegaishimasu.",
        id: "Pakai PayPay (QR), tolong."
      }
    ],
    tips: [
      "Di konbini Jepang, kantong plastik (レジぶくろ) berbayar 3–5 yen. Jika tidak perlu, ucapkan 「だいじょうぶです」 atau 「いりません」.",
      "Jika membayar tunai cukup bilang 「げんきんで」; jika kartu transportasi/IC bilang 「Suicaで」."
    ],
    quiz: [
      {
        id: "kq-02-1",
        prompt: "Saat kasir bertanya 「おべんとう、あたためますか」, apa maksudnya?",
        promptRomaji: "Atatamemasu ka = ?",
        speakText: "おべんとう、あたためますか。",
        options: [
          { jp: "Apakah bentonya mau dihangatkan (microwave)?", romaji: "Hangatkan bento" },
          { jp: "Apakah bentonya mau dibuang?", romaji: "Buang bento" },
          { jp: "Apakah bentonya pedas?", romaji: "Apakah pedas" },
          { jp: "Apakah mau tambah dua porsi?", romaji: "Tambah porsi" }
        ],
        answer: 0,
        quickAnswer: "あたためます berarti 'menghangatkan' (di microwave konbini).",
        explain: "Hampir semua kasir konbini menanyakan kalimat ini begitu melihat bento atau onigiri daging.",
        optionExplains: [
          "BENAR: あたためます = menghangatkan makanan.",
          "SALAH: Membuang = すてます.",
          "SALAH: Pedas = からいです.",
          "SALAH: Tidak menanyakan jumlah porsi."
        ]
      },
      {
        id: "kq-02-2",
        prompt: "Jika kamu membawa tas sendiri dan menolak kantong plastik berbayar (レジぶくろ), jawaban paling natural adalah...",
        promptRomaji: "No plastic bag -> ?",
        speakText: "あ、いいです。マイバッグが あります。",
        options: [
          { jp: "いいです / だいじょうぶです。", romaji: "Ii desu / Daijoubu desu." },
          { jp: "はい、3まい ください。", romaji: "Hai, san-mai kudasai." },
          { jp: "わかりません。", romaji: "Wakarimasen." },
          { jp: "ごめんなさい、たべません。", romaji: "Gomennasai, tabemasen." }
        ],
        answer: 0,
        quickAnswer: "Saat ditawari di kasir, 「いいです」 atau 「だいじょうぶです」 berarti 'tidak usah, terima kasih'.",
        explain: "Di situasi penawaran jasa/kantong, いいです bermakna menolak halus ('sudah cukup').",
        optionExplains: [
          "BENAR: Penolakan halus paling umum di konbini Jepang.",
          "SALAH: Justru meminta 3 lembar plastik.",
          "SALAH: Berarti 'tidak mengerti'.",
          "SALAH: Berarti 'tidak makan', tidak nyambung dengan pertanyaan kantong."
        ]
      },
      {
        id: "kq-02-3",
        prompt: "Untuk menyatakan membayar dengan uang tunai saat ditanya 「おしはらいは」, kamu bisa bilang...",
        promptRomaji: "Pay by cash -> ?",
        speakText: "げんきんで おねがいします。",
        options: [
          { jp: "げんきんで おねがいします。", romaji: "Genkin de onegaishimasu." },
          { jp: "まいにちで おねがいします。", romaji: "Mainichi de onegaishimasu." },
          { jp: "でんしゃで おねがいします。", romaji: "Densha de onegaishimasu." },
          { jp: "しずかで おねがいします。", romaji: "Shizuka de onegaishimasu." }
        ],
        answer: 0,
        quickAnswer: "げんきん (genkin) + で = dengan uang tunai.",
        explain: "Partikel で menandai alat/metode pembayaran: げんきんで (tunai), カードで (kartu).",
        optionExplains: [
          "BENAR: げんきん artinya uang tunai/cash.",
          "SALAH: まいにち berarti setiap hari.",
          "SALAH: でんしゃ berarti kereta api.",
          "SALAH: しずか berarti tenang/sepi."
        ]
      }
    ]
  },
  {
    id: "kasual-03",
    no: 3,
    category: "Transportasi",
    title: "えきで のりかえ — Tanya Peron & Kereta Ekspres di Stasiun",
    scene: "Kamu terburu-buru di stasiun besar Jepang dan menanyakan jalur transit kepada petugas/orang setempat.",
    levelNote: "Membedakan ふつう (kereta lokal berhenti tiap stasiun) dan きゅうこう (kereta ekspres yang melompati stasiun kecil).",
    roles: [
      { id: "kamu", name: "あなた", label: "Penumpang · Kamu", avatar: "🎒", gender: "male", tempo: "normal" },
      { id: "ekiin", name: "えきいん", label: "Petugas Stasiun · Pria", avatar: "👮‍♂️", gender: "male", tempo: "tenang" }
    ],
    lines: [
      {
        speakerId: "kamu",
        speaker: "あなた",
        gender: "male",
        jp: "すみません、しぶやへ いく でんしゃは なんばんせんですか。",
        romaji: "Sumimasen, Shibuya e iku densha wa nan-bansen desu ka.",
        id: "Permisi, kereta menuju Shibuya di peron nomor berapa ya?"
      },
      {
        speakerId: "ekiin",
        speaker: "えきいん",
        gender: "male",
        jp: "3ばんせんですよ。つぎの きゅうこうが はやいです。",
        romaji: "San-bansen desu yo. Tsugi no kyuukou ga hayai desu.",
        id: "Di peron 3 ya. Kereta ekspres berikutnya yang paling cepat."
      },
      {
        speakerId: "kamu",
        speaker: "あなた",
        gender: "male",
        jp: "あ、その きゅうこうは はらじゅくにも とまりますか。",
        romaji: "A, sono kyuukou wa Harajuku ni mo tomarimasu ka.",
        id: "Oh, ekspres itu berhenti di Harajuku juga?"
      },
      {
        speakerId: "ekiin",
        speaker: "えきいん",
        gender: "male",
        jp: "いや、はらじゅくには とまらないよ。各駅停車[かくえきていしゃ]に のってね。",
        romaji: "Iya, Harajuku ni wa tomaranai yo. Kakueki teisha ni notte ne.",
        id: "Enggak, di Harajuku enggak berhenti. Naik kereta lokal yang berhenti di setiap stasiun ya."
      },
      {
        speakerId: "kamu",
        speaker: "あなた",
        gender: "male",
        jp: "わかりました！じゃあ、あっちの ほんだなの ほうですね。",
        romaji: "Wakarimashita! Jaa, acchi no kaidan no hou desu ne.",
        id: "Mengerti! Kalau begitu ke arah tangga sebelah sana ya."
      },
      {
        speakerId: "ekiin",
        speaker: "えきいん",
        gender: "male",
        jp: "そうそう、きいろい せんの うちがわで まってね。",
        romaji: "Sou sou, kiiroi sen no uchigawa de matte ne.",
        id: "Betul, tunggu di sebelah dalam garis kuning ya."
      }
    ],
    tips: [
      "Hafalkan 「～にとまりますか」 (apakah berhenti di stasiun ~?) supaya tidak salah naik ekspres lalu terlewat!",
      "なんばんせん = peron jalur nomor berapa."
    ],
    quiz: [
      {
        id: "kq-03-1",
        prompt: "Arti pertanyaan 「その でんしゃは はらじゅくに とまりますか」 adalah...",
        promptRomaji: "Tomarimasu ka = ?",
        speakText: "はらじゅくに とまりますか。",
        options: [
          { jp: "Apakah kereta itu berhenti di Stasiun Harajuku?", romaji: "Berhenti di Harajuku?" },
          { jp: "Apakah kereta itu dijual di Harajuku?", romaji: "Dijual?" },
          { jp: "Berapa harga tiket ke Harajuku?", romaji: "Harga tiket?" },
          { jp: "Di mana pintu keluar Harajuku?", romaji: "Pintu keluar?" }
        ],
        answer: 0,
        quickAnswer: "とまります (tomarimasu) = berhenti (dipakai untuk kereta/bus berhenti di halte atau stasiun).",
        explain: "Wajib pakai sebelum naik きゅうこう (ekspres) atau とっきゅう (limited express) agar tidak kebablasan.",
        optionExplains: [
          "BENAR: とまります berarti berhenti (menghentikan laju kereta/bus).",
          "SALAH: Dijual/berjual = うっています.",
          "SALAH: Harga = いくらですか.",
          "SALAH: Pintu keluar = でぐち."
        ]
      },
      {
        id: "kq-03-2",
        prompt: "Kalau petugas menyebut 「各駅停車[かくえきていしゃ]」, artinya kereta yang bagaimana?",
        promptRomaji: "Kakueki teisha = ?",
        speakText: "かくえきていしゃに のって ください。",
        options: [
          { jp: "Kereta lokal yang berhenti di setiap stasiun", romaji: "Berhenti di setiap stasiun" },
          { jp: "Kereta super cepat Shinkansen", romaji: "Shinkansen" },
          { jp: "Kereta terakhir tengah malam", romaji: "Kereta terakhir" },
          { jp: "Kereta khusus barang", romaji: "Kereta barang" }
        ],
        answer: 0,
        quickAnswer: "各駅[かくえき] = setiap stasiun, 停車[ていしゃ] = berhenti → kereta lokal berhenti di semua stasiun.",
        explain: "Sering disingkat 「各停[かくてい]」 atau disebut 「ふつう」 pada papan elektronik stasiun.",
        optionExplains: [
          "BENAR: Berhenti di seluruh stasiun sehingga pasti singgah di stasiun kecil.",
          "SALAH: Shinkansen hanya berhenti di stasiun kota besar.",
          "SALAH: Kereta terakhir = しゅうでん.",
          "SALAH: Kereta barang = かもつれっしゃ."
        ]
      },
      {
        id: "kq-03-3",
        prompt: "Arti peringatan stasiun 「きいろい せんの うちがわで まってね」 adalah...",
        promptRomaji: "Kiiroi sen no uchigawa = ?",
        speakText: "きいろい せんの うちがわで まって ください。",
        options: [
          { jp: "Tunggu di sebelah dalam garis kuning (menjauh dari rel)", romaji: "Dalam garis kuning" },
          { jp: "Duduk di atas rel kereta", romaji: "Di atas rel" },
          { jp: "Lompat melewati garis kuning", romaji: "Lompati garis" },
          { jp: "Beli tiket di mesin kuning", romaji: "Mesin tiket" }
        ],
        answer: 0,
        quickAnswer: "きいろい せん (garis kuning) の うちがわ (bagian dalam) → demi keselamatan jangan berdiri melewati garis kuning.",
        explain: "Pengumuman paling sering terdengar di seluruh stasiun JR dan kereta bawah tanah Jepang.",
        optionExplains: [
          "BENAR: Peringatan keselamatan berdiri di peron.",
          "SALAH: Sangat berbahaya dan ilegal.",
          "SALAH: Kebalikan dari isi himbauan.",
          "SALAH: せん adalah garis, bukan mesin tiket."
        ]
      }
    ]
  },
  {
    id: "kasual-04",
    no: 4,
    category: "Restoran & Kantin",
    title: "しょくどうで ちゅうもん — Pesan Makan, Minta Tambah Air, & Bayar Terpisah",
    scene: "Makan bersama teman di restoran murah atau kantin pabrik: memanggil pelayan, tanya kandungan bahan makanan, dan bayar masing-masing (別々[べつべつ]).",
    levelNote: "Ungkapan 「すみません！」 dipakai memanggil pelayan restoran Jepang (tidak dianggap tidak sopan). Istilah 「べつべつで」 sangat berguna saat patungan.",
    roles: [
      { id: "kamu", name: "あなた", label: "Pembeli · Kamu", avatar: "🍛", gender: "male", tempo: "normal" },
      { id: "staff", name: "スタッフ", label: "Pelayan · Wanita", avatar: "👩‍🍳", gender: "female", tempo: "normal" }
    ],
    lines: [
      {
        speakerId: "kamu",
        speaker: "あなた",
        gender: "male",
        jp: "すみません！この カレーに ぶたにくは はいっていますか。",
        romaji: "Sumimasen! Kono karee ni butaniku wa haitte imasu ka.",
        id: "Permisi! Apakah di kari ini ada daging babi?"
      },
      {
        speakerId: "staff",
        speaker: "スタッフ",
        gender: "female",
        jp: "いいえ、チキンカレーなので ぶたにくは はいっていませんよ。",
        romaji: "Iie, chikin karee nanode butaniku wa haitte imasen yo.",
        id: "Tidak, karena ini kari ayam jadi tidak ada daging babinya."
      },
      {
        speakerId: "kamu",
        speaker: "あなた",
        gender: "male",
        jp: "よかった！じゃあ、これ ひとつと、おみずを おかわり おねがいします。",
        romaji: "Yokatta! Jaa, kore hitotsu to, omizu o okawari onegaishimasu.",
        id: "Syukurlah! Kalau begitu, ini satu porsi, dan tolong tambah air putihnya ya."
      },
      {
        speakerId: "staff",
        speaker: "スタッフ",
        gender: "female",
        jp: "はい、かしこまりました。ごはんの りょうは ふつうで いいですか。",
        romaji: "Hai, kashikomarimashita. Gohan no ryou wa futsuu de ii desu ka.",
        id: "Baik, dimengerti. Porsi nasinya biasa saja tidak apa-apa?"
      },
      {
        speakerId: "kamu",
        speaker: "あなた",
        gender: "male",
        jp: "おおもりで おねがいします！それと、おかいけいは べつべつで。",
        romaji: "Oomori de onegaishimasu! Soreto, okaikei wa betsubetsu de.",
        id: "Porsi besar ya! Lalu bayarnya nanti masing-masing (pisah bon)."
      },
      {
        speakerId: "staff",
        speaker: "スタッフ",
        gender: "female",
        jp: "わかりました、ごゆっくり どうぞ。",
        romaji: "Wakarimashita, goyukkuri douzo.",
        id: "Mengerti, silakan dinikmati santai ya."
      }
    ],
    tips: [
      "Hafalkan kalimat penyelamat muslim di restoran Jepang: 「ぶたにくと アルコールは はいっていますか」 (ada daging babi/alkohol?).",
      "おかわり = minta tambah/refill · おおもり = porsi besar · べつべつで = bayar terpisah."
    ],
    quiz: [
      {
        id: "kq-04-1",
        prompt: "Cara menanyakan 'Apakah makanan ini mengandung daging babi?' yang benar adalah...",
        promptRomaji: "Contains pork -> ?",
        speakText: "ぶたにくは はいっていますか。",
        options: [
          { jp: "ぶたにくは はいっていますか。", romaji: "Butaniku wa haitte imasu ka." },
          { jp: "ぶたにくは どこに すんでいますか。", romaji: "Butaniku wa doko ni sunde imasu ka." },
          { jp: "ぶたにくを あげますか。", romaji: "Butaniku o agemasu ka." },
          { jp: "ぶたにくが じょうずですか。", romaji: "Butaniku ga jouzu desu ka." }
        ],
        answer: 0,
        quickAnswer: "はいっていますか = apakah termasuk / terkandung di dalamnya?",
        explain: "Bisa dipakai untuk menanyakan kandungan ぶたにく (babi) maupun アルコール (alkohol).",
        optionExplains: [
          "BENAR: はいっています artinya masuk/terkandung dalam hidangan.",
          "SALAH: すんでいます artinya bertempat tinggal.",
          "SALAH: あげます berarti memberi.",
          "SALAH: じょうず berarti pandai/mahir."
        ]
      },
      {
        id: "kq-04-2",
        prompt: "Saat makan bareng teman lalu ingin meminta kasir memisah struk bayarnya (bayar sendiri-sendiri), katakan...",
        promptRomaji: "Pay separately -> ?",
        speakText: "おかいけいは べつべつで おねがいします。",
        options: [
          { jp: "べつべつで おねがいします。", romaji: "Betsubetsu de onegaishimasu." },
          { jp: "おおもりで おねがいします。", romaji: "Oomori de onegaishimasu." },
          { jp: "おなかが いっぱいです。", romaji: "Onaka ga ippai desu." },
          { jp: "ごちそうさまでした、また あした。", romaji: "Gochisousama deshita, mata ashita." }
        ],
        answer: 0,
        quickAnswer: "べつべつ (betsubetsu) = terpisah / masing-masing.",
        explain: "Lawannya adalah いっしょに (dijadikan satu bon).",
        optionExplains: [
          "BENAR: Ungkapan standar di kasir restoran Jepang untuk pisah tagihan.",
          "SALAH: おおもり artinya minta porsi besar/extra nasi.",
          "SALAH: Artinya sudah kenyang.",
          "SALAH: Tidak meminta pemisahan pembayaran."
        ]
      },
      {
        id: "kq-04-3",
        prompt: "Jika ingin meminta air putih tambahan di restoran, kata apa yang digunakan?",
        promptRomaji: "Refill -> ?",
        speakText: "おみずの おかわりを おねがいします。",
        options: [
          { jp: "おかわり", romaji: "okawari" },
          { jp: "おてあらい", romaji: "otearai" },
          { jp: "おみやげ", romaji: "omiyage" },
          { jp: "おつり", romaji: "otsuri" }
        ],
        answer: 0,
        quickAnswer: "おかわり (okawari) = porsi/gelas tambahan.",
        explain: "Di banyak restoran Jepang air putih gratis, tinggal bilang 「おみず、おかわり おねがいします」.",
        optionExplains: [
          "BENAR: Artinya tambah/refill makanan atau minuman.",
          "SALAH: おてあらい = toilet.",
          "SALAH: おみやげ = oleh-oleh.",
          "SALAH: おつり = uang kembalian."
        ]
      }
    ]
  },
  {
    id: "kasual-05",
    no: 5,
    category: "Chat & Janjian",
    title: "LINEチャット — Chat Kasual Janjian & Kabar Telat (ごめん、おくれる！)",
    scene: "Percakapan WhatsApp/LINE khas pekerja & mahasiswa di Jepang saat sedikit terlambat di stasiun pertemuan.",
    levelNote: "Di chat LINE Jepang, orang sering membuang kata kerja penuh dan memakai ~そう (sepertinya) serta bentuk santai りょうかい (oke/siap).",
    roles: [
      { id: "yuna", name: "ゆな", label: "Yuna · Teman Jepang", avatar: "👩", gender: "female", tempo: "lincah" },
      { id: "dika", name: "ディカ", label: "Dika · Kamu", avatar: "📱", gender: "male", tempo: "normal" }
    ],
    lines: [
      {
        speakerId: "yuna",
        speaker: "ゆな",
        gender: "female",
        jp: "いま えきに ついたよ！どこらへんに いる？",
        romaji: "Ima eki ni tsuita yo! Dokorahen ni iru?",
        id: "Aku baru sampai stasiun nih! Kamu di sekitaran mana?"
      },
      {
        speakerId: "dika",
        speaker: "ディカ",
        gender: "male",
        jp: "ごめん、バスが こんでて、10ぷんぐらい おくれそう！",
        romaji: "Gomen, basu ga kondete, juppun gurai okuresou!",
        id: "Maaf banget, busnya macet, kayaknya bakal telat sekitar 10 menit!"
      },
      {
        speakerId: "yuna",
        speaker: "ゆな",
        gender: "female",
        jp: "りょうかい！ぜんぜん だいじょうぶだよ。さきに カフェで まってるね。",
        romaji: "Ryoukai! Zenzen daijoubu da yo. Saki ni kafe de matteru ne.",
        id: "Oke siap! Enggak masalah sama sekali kok. Aku tunggu di kafe duluan ya."
      },
      {
        speakerId: "dika",
        speaker: "ディカ",
        gender: "male",
        jp: "ありがとう、たすかる！ついたら また れんらくする。",
        romaji: "Arigatou, tasukaru! Tsuitara mata renraku suru.",
        id: "Makasih banyak, ngebantu banget! Begitu sampai aku kabari lagi."
      },
      {
        speakerId: "yuna",
        speaker: "ゆな",
        gender: "female",
        jp: "うん、きを つけて きてね。",
        romaji: "Un, ki o tsukete kite ne.",
        id: "Iya, hati-hati di jalan ya."
      },
      {
        speakerId: "dika",
        speaker: "ディカ",
        gender: "male",
        jp: "いま ひがしぐちに ついた！すぐ いくね。",
        romaji: "Ima higashiguchi ni tsuita! Sugu iku ne.",
        id: "Barusan nyampe pintu timur! Segera ke sana ya."
      }
    ],
    tips: [
      "「りょうかい！」 (ryoukai) dan 「オッケー」 dipakai antarteman; untuk atasan tetap pakai 「かしこまりました」 atau 「しょうちしました」.",
      "「まってる」 adalah singkatan lisan dari 「まっている」 (huruf い hilang di percakapan cepat)."
    ],
    quiz: [
      {
        id: "kq-05-1",
        prompt: "Dalam percakapan kasual & chat, 「まっています」 sering dipendekkan menjadi...",
        promptRomaji: "Matte imasu -> ?",
        speakText: "カフェで まってるね。",
        options: [
          { jp: "まってる", romaji: "matteru" },
          { jp: "まった", romaji: "matta" },
          { jp: "まつない", romaji: "matsunai" },
          { jp: "まちたい", romaji: "machitai" }
        ],
        answer: 0,
        quickAnswer: "Bentuk V-ている dalam obrolan lisan hampir selalu kehilangan huruf い menjadi V-てる (まってる).",
        explain: "Sama seperti こんで(い)て dan たべて(い)る — menghilangkan い adalah ciri utama Kaiwa kasual.",
        optionExplains: [
          "BENAR: まってる = sedang menunggu (kasual).",
          "SALAH: まった adalah bentuk lampau ('tadi menunggu').",
          "SALAH: Bentuk negatif harusnya またない.",
          "SALAH: まちたい artinya ingin menunggu."
        ]
      },
      {
        id: "kq-05-2",
        prompt: "Apa arti ungkapan akrab 「たすかる！」 ketika teman bersedia menunggumu?",
        promptRomaji: "Tasukaru = ?",
        speakText: "ありがとう、たすかる！",
        options: [
          { jp: "Membantu banget / sangat terbantu!", romaji: "Sangat terbantu!" },
          { jp: "Awas bahaya!", romaji: "Bahaya!" },
          { jp: "Sampai jumpa besok!", romaji: "Sampai besok!" },
          { jp: "Sudah kenyang!", romaji: "Kenyang!" }
        ],
        answer: 0,
        quickAnswer: "たすかる (tasukaru) saat berterima kasih artinya 'aku sangat terbantu / lega banget!'.",
        explain: "Sangat natural diucapkan saat teman mau menggantikan atau menunggu.",
        optionExplains: [
          "BENAR: Ekspresi syukur yang terdengar sangat alami ala penutur asli.",
          "SALAH: Bahaya = あぶない.",
          "SALAH: Bukan salam perpisahan.",
          "SALAH: Tidak berhubungan dengan makanan."
        ]
      },
      {
        id: "kq-05-3",
        prompt: "Kalimat chat 「りょうかい！」 digunakan dengan siapa dan apa artinya?",
        promptRomaji: "Ryoukai = ?",
        speakText: "りょうかい！だいじょうぶだよ。",
        options: [
          { jp: "Oke siap / dimengerti (ke teman sebaya)", romaji: "Siap/Oke (ke teman)" },
          { jp: "Saya mau pulang sekarang (ke direktur)", romaji: "Mau pulang" },
          { jp: "Saya tidak setuju", romaji: "Tidak setuju" },
          { jp: "Saya sakit perut", romaji: "Sakit perut" }
        ],
        answer: 0,
        quickAnswer: "りょうかい (ryoukai) artinya 'oke/mengerti' — dipakai ke teman atau bawahan, jangan ke direktur!",
        explain: "Ke atasan gunakan 「かしこまりました」 atau 「しょうちしました」.",
        optionExplains: [
          "BENAR: Tepat guna untuk teman sebaya/chat santai.",
          "SALAH: Bukan arti pulang maupun bahasa ke direktur.",
          "SALAH: Justru menyatakan persetujuan paham.",
          "SALAH: Tidak terkait sakit."
        ]
      }
    ]
  },
  {
    id: "kasual-06",
    no: 6,
    category: "Kerja & Shift",
    title: "シフト・れんらく — Konfirmasi Jam Shift & Minta Tolong Senpai",
    scene: "Komunikasi sehari-hari di luar buku teks saat kerja sambilan atau pabrik: cek jadwal besok dan izin pulang duluan setelah tugas beres.",
    levelNote: "Meskipun akrab dengan senior (せんぱい), gunakan campuran sopan santai (~ます/です) + frasa wajib おつかれさま.",
    roles: [
      { id: "dika", name: "ディカ", label: "Karyawan Baru", avatar: "👷", gender: "male", tempo: "normal" },
      { id: "senpai", name: "たなか", label: "Tanaka-senpai", avatar: "🧑‍🏭", gender: "male", tempo: "tenang" }
    ],
    lines: [
      {
        speakerId: "dika",
        speaker: "ディカ",
        gender: "male",
        jp: "たなかさん、いま すこし いいですか。あしたの シフトを かくにんしたいです。",
        romaji: "Tanaka-san, ima sukoshi ii desu ka. Ashita no shifuto o kakunin shitai desu.",
        id: "Mas Tanaka, ada waktu sebentar? Saya mau memastikan jadwal shift besok."
      },
      {
        speakerId: "senpai",
        speaker: "たなか",
        gender: "male",
        jp: "ああ、ディカくん。あしたは あさ 8じから はやばん だよ。",
        romaji: "Aa, Dika-kun. Ashita wa asa hachi-ji kara hayaban da yo.",
        id: "Oh, Dika. Besok mulai jam 8 pagi masuk shift pagi ya."
      },
      {
        speakerId: "dika",
        speaker: "ディカ",
        gender: "male",
        jp: "わかりました。7じはんごろ げんばに きますね。",
        romaji: "Wakarimashita. Shichi-ji han goro genba ni kimasu ne.",
        id: "Mengerti. Saya akan tiba di lokasi kerja sekitar jam 7.30 ya."
      },
      {
        speakerId: "senpai",
        speaker: "たなか",
        gender: "male",
        jp: "お、たのもしいね。きょうの かたづけは もう おわった？",
        romaji: "O, tanomoshii ne. Kyou no katazuke wa mou owatta?",
        id: "Wah, bisa diandalkan nih. Beres-beres hari ini sudah selesai?"
      },
      {
        speakerId: "dika",
        speaker: "ディカ",
        gender: "male",
        jp: "はい、ぜんぶ おわりました。おさきに しつれいしても いいですか。",
        romaji: "Hai, zenbu owarimashita. Osaki ni shitsurei shite mo ii desu ka.",
        id: "Ya, semua sudah selesai. Boleh saya permisi pulang duluan?"
      },
      {
        speakerId: "senpai",
        speaker: "たなか",
        gender: "male",
        jp: "うん、お疲[つか]れ！また あした よろしくな。",
        romaji: "Un, otsukare! Mata ashita yoroshiku na.",
        id: "Iya, terima kasih kerja kerasnya! Besok kerja sama lagi ya."
      }
    ],
    tips: [
      "Selalu buka pertanyaan ke senior dengan 「いま すこし いいですか」 (apakah sekarang boleh minta waktu sebentar?).",
      "はやばん = shift pagi · おそばん = shift siang/sore · やきん = shift malam."
    ],
    quiz: [
      {
        id: "kq-06-1",
        prompt: "Kalimat pembuka paling sopan saat ingin bertanya ke senior/atasan yang sedang kerja adalah...",
        promptRomaji: "May I have a moment? -> ?",
        speakText: "いま すこし いいですか。",
        options: [
          { jp: "いま すこし いいですか。", romaji: "Ima sukoshi ii desu ka." },
          { jp: "はやく こたえて。", romaji: "Hayaku kotaete." },
          { jp: "おまえ、しってる？", romaji: "Omae, shitteru?" },
          { jp: "しごとを やめて ください。", romaji: "Shigoto o yamete kudasai." }
        ],
        answer: 0,
        quickAnswer: "「いま すこし いいですか」 = permisi, bolehkah saya mengganggu waktu sebentar?",
        explain: "Kalimat ini memberi kesempatan atasan menyelesaikan fokus kerjanya 2 detik sebelum mendengar pertanyaanmu.",
        optionExplains: [
          "BENAR: Etika nomor satu dalam dunia kerja Jepang.",
          "SALAH: Memerintah senior dengan nada kasar sangat tidak sopan.",
          "SALAH: Kata おまえ kasar dan terlarang dipakai ke senior/atasan.",
          "SALAH: Artinya menyuruh berhenti bekerja."
        ]
      },
      {
        id: "kq-06-2",
        prompt: "Apa arti istilah kerja 「はやばん」 pada jadwal shift?",
        promptRomaji: "Hayaban = ?",
        speakText: "あしたは 8じから はやばんです。",
        options: [
          { jp: "Shift pagi (masuk lebih awal)", romaji: "Shift pagi" },
          { jp: "Hari libur nasional", romaji: "Hari libur" },
          { jp: "Uang lembur", romaji: "Uang lembur" },
          { jp: "Alat pelindung diri", romaji: "Alat K3" }
        ],
        answer: 0,
        quickAnswer: "はやばん (早番[はやばん]) = shift pagi; lawannya おそばん (遅番[おそばん]) = shift siang/malam.",
        explain: "Sangat sering tertulis di papan jadwal kerja pabrik, konbini, maupun kaigo.",
        optionExplains: [
          "BENAR: はやい (awal) + ばん (giliran) = giliran shift pagi.",
          "SALAH: Hari libur = やすみ / きゅうじつ.",
          "SALAH: Lembur = ざんぎょう.",
          "SALAH: Bukan nama alat."
        ]
      },
      {
        id: "kq-06-3",
        prompt: "Saat pulang lebih dulu ketika rekan kerja masih di ruangan, frasa wajibnya adalah...",
        promptRomaji: "Excuse me for leaving first -> ?",
        speakText: "おさきに しつれいします。",
        options: [
          { jp: "おさきに しつれいします。", romaji: "Osaki ni shitsurei shimasu." },
          { jp: "いらっしゃいませ。", romaji: "Irasshaimase." },
          { jp: "ごめんください。", romaji: "Gomen kudasai." },
          { jp: "おめでとうございます。", romaji: "Omedetou gozaimasu." }
        ],
        answer: 0,
        quickAnswer: "「おさきに しつれいします」 wajib diucapkan sebelum meninggalkan kantor/pabrik.",
        explain: "Senior biasanya membalas dengan 「おつかれさま(でした)」.",
        optionExplains: [
          "BENAR: Salam wajib saat pamit pulang kerja.",
          "SALAH: Salam menyambut tamu/pembeli.",
          "SALAH: Salam saat bertamu mengetuk pintu rumah orang.",
          "SALAH: Ucapan selamat atas pencapaian."
        ]
      }
    ]
  },
  {
    id: "kasual-07",
    no: 7,
    category: "Belanja Baju",
    title: "ふくやで かいもの — Tanya Ukuran & Boleh Coba di Toko Baju (しちゃく)",
    scene: "Berbelanja jaket musim dingin di Uniqlo atau GU: menanyakan ukuran lebih besar/kecil dan mencoba di ruang pas.",
    levelNote: "Ungkapan 「これ、しちゃく できますか」 dan 「もう すこし おおきい サイズ」 paling sering terpakai saat awal tinggal di Jepang.",
    roles: [
      { id: "kamu", name: "あなた", label: "Pembeli · Kamu", avatar: "🧥", gender: "male", tempo: "normal" },
      { id: "tenin", name: "てんいん", label: "Pramuniaga · Wanita", avatar: "👩‍💼", gender: "female", tempo: "normal" }
    ],
    lines: [
      {
        speakerId: "kamu",
        speaker: "あなた",
        gender: "male",
        jp: "すみません、これ、しちゃく しても いいですか。",
        romaji: "Sumimasen, kore, shichaku shite mo ii desu ka.",
        id: "Permisi, baju ini boleh saya coba pakai?"
      },
      {
        speakerId: "tenin",
        speaker: "てんいん",
        gender: "female",
        jp: "はい、どうぞ！しちゃくしつは あちらです。",
        romaji: "Hai, douzo! Shichakushitsu wa achira desu.",
        id: "Ya, silakan! Ruang pasnya di sebelah sana."
      },
      {
        speakerId: "kamu",
        speaker: "あなた",
        gender: "male",
        jp: "ありがとうございます。……あ、ちょっと きついですね。もう すこし おおきい サイズは ありますか。",
        romaji: "Arigatou gozaimasu. ...A, chotto kitsui desu ne. Mou sukoshi ookii saizu wa arimasu ka.",
        id: "Terima kasih. ...Eh, agak kekecilan ya. Apakah ada ukuran yang sedikit lebih besar?"
      },
      {
        speakerId: "tenin",
        speaker: "てんいん",
        gender: "female",
        jp: "いま Mサイズですので、Lサイズを もって きますね。",
        romaji: "Ima M-saizu desu node, L-saizu o motte kimasu ne.",
        id: "Sekarang ukuran M ya, saya ambilkan ukuran L sebentar."
      },
      {
        speakerId: "kamu",
        speaker: "あなた",
        gender: "male",
        jp: "これ、ぴったりです！ほかには どんな いろが ありますか。",
        romaji: "Kore, pittari desu! Hoka ni wa donna iro ga arimasu ka.",
        id: "Yang ini pas banget! Selain ini ada warna apa lagi ya?"
      },
      {
        speakerId: "tenin",
        speaker: "てんいん",
        gender: "female",
        jp: "くろと こんいろが ありますよ。",
        romaji: "Kuro to kon'iro ga arimasu yo.",
        id: "Ada warna hitam dan biru dongker ya."
      }
    ],
    tips: [
      "きつい = sempit/kekecilan · ぴったり = pas banget · だぼだぼ = kebesaran.",
      "しちゃく (試着[しちゃく]) = mencoba baju di fitting room (しちゃくしつ)."
    ],
    quiz: [
      {
        id: "kq-07-1",
        prompt: "Kalau jaket yang dicoba terasa kesempitan di badan, kata sifat yang tepat adalah...",
        promptRomaji: "Too tight = ?",
        speakText: "ちょっと きついですね。",
        options: [
          { jp: "きつい", romaji: "kitsui" },
          { jp: "おいしい", romaji: "oishii" },
          { jp: "かるい", romaji: "karui" },
          { jp: "ねむい", romaji: "nemui" }
        ],
        answer: 0,
        quickAnswer: "きつい (kitsui) pada pakaian berarti sempit/ketat/kekecilan.",
        explain: "Lawannya kalau sangat cocok dan nyaman adalah 「ぴったり！」.",
        optionExplains: [
          "BENAR: きつい artinya ketat atau sempit.",
          "SALAH: Artinya enak/lezat.",
          "SALAH: Artinya ringan.",
          "SALAH: Artinya mengantuk."
        ]
      },
      {
        id: "kq-07-2",
        prompt: "Apa arti 「しちゃくしつ」 di toko pakaian Jepang?",
        promptRomaji: "Shichakushitsu = ?",
        speakText: "しちゃくしつは あちらです。",
        options: [
          { jp: "Ruang pas / ruang ganti untuk mencoba baju", romaji: "Ruang pas" },
          { jp: "Gudang penyimpanan sepatu", romaji: "Gudang" },
          { jp: "Kasir pembayaran kredit", romaji: "Kasir" },
          { jp: "Toilet umum", romaji: "Toilet" }
        ],
        answer: 0,
        quickAnswer: "しちゃく (mencoba pakaian) + しつ (ruang) = ruang pas / fitting room.",
        explain: "Jangan memakai sepatu luar saat masuk karpet ruang pas Jepang.",
        optionExplains: [
          "BENAR: Ruang khusus mencoba pakaian sebelum beli.",
          "SALAH: Bukan gudang.",
          "SALAH: Kasir adalah レジ.",
          "SALAH: Toilet adalah トイレ / おてあらい."
        ]
      },
      {
        id: "kq-07-3",
        prompt: "Saat ukuran baju terasa sangat pas di badan, ungkapan naturalnya adalah...",
        promptRomaji: "Fits perfectly = ?",
        speakText: "これ、ぴったりです！",
        options: [
          { jp: "ぴったりです！", romaji: "Pittari desu!" },
          { jp: "ざんねんです。", romaji: "Zannen desu." },
          { jp: "おなかが すきました。", romaji: "Onaka ga sukimashita." },
          { jp: "うるさいです。", romaji: "Urusai desu." }
        ],
        answer: 0,
        quickAnswer: "ぴったり = pas sekali (ukuran baju, jadwal, maupun selera).",
        explain: "Kata onomatope ini sangat sering dipakai di toko baju dan sepatu Jepang.",
        optionExplains: [
          "BENAR: Menunjukkan ukuran sesuai sempurna.",
          "SALAH: Artinya sayang sekali.",
          "SALAH: Artinya lapar.",
          "SALAH: Artinya berisik."
        ]
      }
    ]
  },
  {
    id: "kasual-08",
    no: 8,
    category: "Obrolan Ringan",
    title: "てんきと たいちょう — Mengeluh Cuaca Panas/Dingin & Ngantuk",
    scene: "Basa-basi pagi paling umum antarrekan kerja atau teman sekolah soal cuaca dan kondisi badan.",
    levelNote: "Di Jepang, obrolan cuaca adalah pembuka paling aman untuk mencairkan suasana. Perhatikan 「～すぎ」 (terlalu ~).",
    roles: [
      { id: "saki", name: "さき", label: "Saki · Teman", avatar: "👧", gender: "female", tempo: "normal" },
      { id: "dika", name: "ディカ", label: "Dika · Teman", avatar: "😪", gender: "male", tempo: "normal" }
    ],
    lines: [
      {
        speakerId: "saki",
        speaker: "さき",
        gender: "female",
        jp: "きょう、さむすぎない？ふゆが きたって かんじだね。",
        romaji: "Kyou, samusuginai? Fuyu ga kita tte kanji da ne.",
        id: "Hari ini dingin banget enggak sih? Berasa musim dingin udah datang ya."
      },
      {
        speakerId: "dika",
        speaker: "ディカ",
        gender: "male",
        jp: "ほんとだよね！おれ、あさ ふとんから でられなくて さ。",
        romaji: "Honto da yo ne! Ore, asa futon kara derarenakute sa.",
        id: "Bener banget! Aku tadi pagi enggak bisa keluar dari selimut nih."
      },
      {
        speakerId: "saki",
        speaker: "さき",
        gender: "female",
        jp: "わかるー！それに きょう なんだか ねむいし。",
        romaji: "Wakaru~! Sore ni kyou nandaka nemui shi.",
        id: "Paham banget! Mana hari ini rasanya ngantuk lagi."
      },
      {
        speakerId: "dika",
        speaker: "ディカ",
        gender: "male",
        jp: "きのう おそくまで 起[お]きてたの？",
        romaji: "Kinou osoku made okiteta no?",
        id: "Kemarin begadang sampai malem ya?"
      },
      {
        speakerId: "saki",
        speaker: "さき",
        gender: "female",
        jp: "うん、ちょっとね。あたたかい コーヒーでも のんで しゃきっと しよう。",
        romaji: "Un, chotto ne. Atatakai koohii de mo nonde shakitto shiyou.",
        id: "Iya, dikit. Yuk minum kopi hangat biar seger lagi."
      },
      {
        speakerId: "dika",
        speaker: "ディカ",
        gender: "male",
        jp: "さんせい！かぜ ひかない ように きを つけようね。",
        romaji: "Sansei! Kaze hikanai you ni ki o tsukeyou ne.",
        id: "Setuju! Hati-hati jangan sampai masuk angin ya."
      }
    ],
    tips: [
      "「わかるー！」 (wakaru!) = 'aku relate/paham banget!' — ekspresi akrab paling sering dipakai anak muda Jepang.",
      "Akhiran kata sifat い diganti ~すぎる artinya 'terlalu ~': さむい → さむすぎる (terlalu dingin) / あつい → あつすぎる."
    ],
    quiz: [
      {
        id: "kq-08-1",
        prompt: "Arti respon singkat 「わかるー！」 saat teman mengeluh mengantuk di pagi dingin adalah...",
        promptRomaji: "Wakaru! = ?",
        speakText: "あー、わかる！ねむいよね。",
        options: [
          { jp: "Paham banget / setuju sama kamu!", romaji: "Relate / paham banget!" },
          { jp: "Kamu salah hitung!", romaji: "Salah hitung!" },
          { jp: "Saya tidak dengar.", romaji: "Tidak dengar." },
          { jp: "Ayo lari cepat!", romaji: "Ayo lari!" }
        ],
        answer: 0,
        quickAnswer: "わかる (wakaru) dalam obrolan santai sering berarti 'aku merasakan hal yang sama / relate banget!'.",
        explain: "Dipakai untuk menunjukkan empati ringan agar obrolan terasa akrab.",
        optionExplains: [
          "BENAR: Respon empatik alami saat sepakat dengan cerita teman.",
          "SALAH: Tidak berarti menyalahkan.",
          "SALAH: Tidak terdengar = きこえない.",
          "SALAH: Tidak bermakna mengajak lari."
        ]
      },
      {
        id: "kq-08-2",
        prompt: "Apa makna perubahan kata sifat 「さむい」 menjadi 「さむすぎる / さむすぎ」?",
        promptRomaji: "Samusugiru = ?",
        speakText: "きょうは さむすぎるよ。",
        options: [
          { jp: "Terlalu dingin / dingin banget kebangetan", romaji: "Terlalu dingin" },
          { jp: "Sedikit hangat", romaji: "Sedikit hangat" },
          { jp: "Tidak dingin sama sekali", romaji: "Tidak dingin" },
          { jp: "Dingin kemarin saja", romaji: "Kemarin" }
        ],
        answer: 0,
        quickAnswer: "Akhiran ～すぎる = terlalu ~ / kelewatan (coret い pada kata sifat い lalu + すぎる).",
        explain: "Contoh lain: たかすぎる (terlalu mahal), おおきすぎる (kebesaran).",
        optionExplains: [
          "BENAR: ～すぎる menyatakan tingkat berlebihan.",
          "SALAH: Hangat = あたたかい.",
          "SALAH: Tidak dingin = さむくない.",
          "SALAH: Bukan penanda waktu kemarin."
        ]
      },
      {
        id: "kq-08-3",
        prompt: "Arti ucapan perhatian 「かぜ ひかない ように きを つけて」 adalah...",
        promptRomaji: "Kaze hikanai you ni = ?",
        speakText: "かぜ ひかない ように きを つけてね。",
        options: [
          { jp: "Jaga kesehatan jangan sampai masuk angin/flu ya", romaji: "Jangan sampai masuk angin" },
          { jp: "Buka jendela biar angin masuk", romaji: "Buka jendela" },
          { jp: "Ayo main di hujan deras", romaji: "Main hujan" },
          { jp: "Jangan minum air hari ini", romaji: "Jangan minum air" }
        ],
        answer: 0,
        quickAnswer: "かぜを ひきます = masuk angin / pilek. Digabung ～ないように artinya agar tidak terkena flu.",
        explain: "Sangat bagus diucapkan ke teman atau rekan kerja saat musim dingin atau pergantian musim.",
        optionExplains: [
          "BENAR: Ungkapan perhatian paling umum soal cuaca dingin.",
          "SALAH: かぜ di sini bermakna penyakit pilek/masuk angin, bukan sekadar angin.",
          "SALAH: Kebalikan dari maksud menjaga kesehatan.",
          "SALAH: Tidak berkaitan dengan larangan minum."
        ]
      }
    ]
  },
  {
    id: "kasual-09",
    no: 9,
    category: "Hobi & Nongkrong",
    title: "しゅうまつ — Ngobrol Hobi, Anime, & Ngajak Nongkrong Akhir Pekan",
    scene: "Mengobrol saat istirahat kerja tentang kegiatan libur Minggu dan mengajak makan bareng.",
    levelNote: "Memakai 「～たりする」 (Bab 19 bentuk biasa) dan 「～ない？」 untuk ajakan santai.",
    roles: [
      { id: "kenji", name: "けんじ", label: "Kenji · Rekan Sebaya", avatar: "🎮", gender: "male", tempo: "lincah" },
      { id: "dika", name: "ディカ", label: "Dika · Rekan Indonesia", avatar: "🍜", gender: "male", tempo: "normal" }
    ],
    lines: [
      {
        speakerId: "kenji",
        speaker: "けんじ",
        gender: "male",
        jp: "こんしゅうの にちようび、なにか よてい ある？",
        romaji: "Konshuu no nichiyoubi, nanika yotei aru?",
        id: "Hari Minggu minggu ini ada rencana sesuatu enggak?"
      },
      {
        speakerId: "dika",
        speaker: "ディカ",
        gender: "male",
        jp: "とくに ないよ。たぶん へやで アニメを みたり、せんたくしたり する かな。",
        romaji: "Toku ni nai yo. Tabun heya de anime o mitari, sentaku shitari suru ka na.",
        id: "Enggak ada yang khusus sih. Paling di kamar nonton anime, nyuci, gitu aja kali."
      },
      {
        speakerId: "kenji",
        speaker: "けんじ",
        gender: "male",
        jp: "へえ、おれも その アニメ ハマってるんだ！めっちゃ おもしろいよね。",
        romaji: "Hee, ore mo sono anime hamatteru nda! Meccha omoshiroi yo ne.",
        id: "Oh ya, aku juga lagi ketagihan anime itu loh! Seru banget kan."
      },
      {
        speakerId: "dika",
        speaker: "ディカ",
        gender: "male",
        jp: "まじで？！じゃあ ひるから えきまえで ごはんでも たべない？",
        romaji: "Maji de?! Jaa hiru kara ekimae de gohan de mo tabenai?",
        id: "Seriusan?! Kalau gitu siang nanti makan bareng di depan stasiun yuk?"
      },
      {
        speakerId: "kenji",
        speaker: "けんじ",
        gender: "male",
        jp: "お、いくいく！なんじごろに する？",
        romaji: "O, iku iku! Nanji goro ni suru?",
        id: "Wah, gas ikut! Jam berapa enaknya?"
      },
      {
        speakerId: "dika",
        speaker: "ディカ",
        gender: "male",
        jp: "12じごろは どう？あとで ばしょ おくるね！",
        romaji: "Juuni-ji goro wa dou? Ato de basho okuru ne!",
        id: "Sekitar jam 12 gimana? Nanti aku kirim lokasinya lewat chat ya!"
      }
    ],
    tips: [
      "「ハマってる」 = lagi keranjingan/hobi berat sama sesuatu (game, anime, kopi, masakan).",
      "「めっちゃ」 (dialek Kansai yang populer se-Jepang) = sangat/banget (setara とても versi sangat kasual)."
    ],
    quiz: [
      {
        id: "kq-09-1",
        prompt: "Kata gaul Jepang 「めっちゃ おもしろい！」 setara dengan ungkapan buku yang mana?",
        promptRomaji: "Meccha = ?",
        speakText: "この アニメ、めっちゃ おもしろいね。",
        options: [
          { jp: "とても おもしろいです。", romaji: "Totemo omoshiroi desu." },
          { jp: "あまり おもしろくないです。", romaji: "Amari omoshirokunai desu." },
          { jp: "すこし つまらないです。", romaji: "Sukoshi tsumaranai desu." },
          { jp: "ぜんぜん みません。", romaji: "Zenzen mimasen." }
        ],
        answer: 0,
        quickAnswer: "めっちゃ (meccha) berarti 'sangat/banget' dalam bahasa kasual anak muda.",
        explain: "Dipakai antarteman; jangan gunakan めっちゃ saat wawancara kerja (tetap pakai とても).",
        optionExplains: [
          "BENAR: めっちゃ sama artinya dengan とても (sangat).",
          "SALAH: あまり dipakai bersama bentuk negatif ('tidak terlalu').",
          "SALAH: つまらない berarti membosankan.",
          "SALAH: Berarti tidak menonton sama sekali."
        ]
      },
      {
        id: "kq-09-2",
        prompt: "Ungkapan terkejut akrab 「まじで？！」 saat teman sepakat hobi sama artinya adalah...",
        promptRomaji: "Maji de?! = ?",
        speakText: "まじで？！おれも すきだよ。",
        options: [
          { jp: "Seriusan?! / Beneran nih?! (「ほんとうですか？」 versi gaul)", romaji: "Seriusan?!" },
          { jp: "Maafkan saya!", romaji: "Maaf!" },
          { jp: "Permisi saya lewat!", romaji: "Permisi!" },
          { jp: "Jangan datang lagi!", romaji: "Jangan datang!" }
        ],
        answer: 0,
        quickAnswer: "まじで？ (maji de?) = beneran? / serius? — versi santai dari ほんとうですか.",
        explain: "Hanya dipakai dengan teman sebaya yang akrab.",
        optionExplains: [
          "BENAR: Menunjukkan rasa kaget positif secara santai.",
          "SALAH: Maaf = ごめん / すみません.",
          "SALAH: Bukan meminta jalan.",
          "SALAH: Tidak bermakna mengusir."
        ]
      },
      {
        id: "kq-09-3",
        prompt: "Apa arti 「よてい ある？」 di awal percakapan?",
        promptRomaji: "Yotei aru? = ?",
        speakText: "にちようび、なにか よてい ある？",
        options: [
          { jp: "Apakah ada rencana/agenda?", romaji: "Ada rencana?" },
          { jp: "Apakah punya uang?", romaji: "Punya uang?" },
          { jp: "Apakah sudah makan?", romaji: "Sudah makan?" },
          { jp: "Apakah sedang sakit?", romaji: "Sedang sakit?" }
        ],
        answer: 0,
        quickAnswer: "よてい (予定[よてい]) = rencana/jadwal kegiatan.",
        explain: "Sering dipakai sebelum mengajak teman pergi di akhir pekan.",
        optionExplains: [
          "BENAR: Menanyakan kesibukan/jadwal teman.",
          "SALAH: Uang = おかね.",
          "SALAH: Tidak menanyakan makan.",
          "SALAH: Sakit = びょうき."
        ]
      }
    ]
  },
  {
    id: "kasual-10",
    no: 10,
    category: "Etika Halus",
    title: "ていねいに ことわる — Menolak Ajakan dengan Halus (ちょっと むりかも…)",
    scene: "Saat diajak nongkrong atau minum setelah kerja, tetapi kamu lelah, tidak minum alkohol, atau ada jadwal lain.",
    levelNote: "Di Jepang, menolak langsung dengan 「いやだ / だめ」 terasa keras. Pakai kata lunak seperti 「ちょっと…」, 「ざんねんだけど…」, dan tawarkan lain kali.",
    roles: [
      { id: "kenta", name: "けんた", label: "Kenta · Rekan Kerja", avatar: "🍻", gender: "male", tempo: "lincah" },
      { id: "dika", name: "ディカ", label: "Dika · Kamu", avatar: "🙏", gender: "male", tempo: "normal" }
    ],
    lines: [
      {
        speakerId: "kenta",
        speaker: "けんた",
        gender: "male",
        jp: "きょう しごとの あと、みんなで いざかやに いかない？",
        romaji: "Kyou shigoto no ato, minna de izakaya ni ikanai?",
        id: "Hari ini pulang kerja mau ikut ke izakaya bareng teman-teman enggak?"
      },
      {
        speakerId: "dika",
        speaker: "ディカ",
        gender: "male",
        jp: "さそって くれて ありがとう！でも きょうは ちょっと ようじが あって さ。",
        romaji: "Sasotte kurete arigatou! Demo kyou wa chotto youji ga atte sa.",
        id: "Makasih udah ngajak! Tapi hari ini ada urusan sebentar nih."
      },
      {
        speakerId: "kenta",
        speaker: "けんた",
        gender: "male",
        jp: "あ、そうなんだ？じゃ、また こんど いこうよ！",
        romaji: "A, sou nan da? Ja, mata kondo ikou yo!",
        id: "Oh, gitu ya? Ya udah, lain kali pergi bareng ya!"
      },
      {
        speakerId: "dika",
        speaker: "ディカ",
        gender: "male",
        jp: "うん！でも おれ、おさけは のめないから、ラーメンやなら いきたいな。",
        romaji: "Un! Demo ore, osake wa nomenai kara, raamen-ya nara ikitai na.",
        id: "Iya! Tapi aku enggak bisa minum alkohol, jadi kalau kedai ramen atau kafe aku mau banget tuh."
      },
      {
        speakerId: "kenta",
        speaker: "けんた",
        gender: "male",
        jp: "なるほど！それなら だいじょうぶ。こんど うまい つけめんや しょうかいするよ。",
        romaji: "Naruhodo! Sore nara daijoubu. Kondo umai tsukemen-ya shoukai suru yo.",
        id: "Oh paham! Kalau gitu enggak masalah. Lain kali aku kenalin kedai tsukemen enak deh."
      },
      {
        speakerId: "dika",
        speaker: "ディカ",
        gender: "male",
        jp: "やった、たのしみ！みんなにも よろしく つたえてね。",
        romaji: "Yatta, tanoshimi! Minna ni mo yoroshiku tsutaete ne.",
        id: "Asyik, ditunggu ya! Salam buat teman-teman yang lain."
      }
    ],
    tips: [
      "Rumus menolak halus ala Jepang: (1) Ucapkan terima kasih sudah diajak 「さそって くれて ありがとう」, (2) Beri alasan halus 「ちょっと ようじが あって…」, (3) Tawarkan alternatif atau lain kali 「また こんど！」.",
      "Jika tidak minum alkohol/pantangan babi, sampaikan dengan jujur dan ramah agar rekan Jepang langsung paham memilih tempat makan."
    ],
    quiz: [
      {
        id: "kq-10-1",
        prompt: "Urutan paling sopan saat menolak ajakan teman di Jepang adalah...",
        promptRomaji: "Polite refusal -> ?",
        speakText: "さそって くれて ありがとう。でも きょうは ちょっと ようじが あって。",
        options: [
          { jp: "Terima kasih sudah mengajak → alasan halus (ちょっと…) → tawarkan lain kali", romaji: "Apresiasi + alasan halus + lain kali" },
          { jp: "Bilang langsung 「いやだ、あなたと いきたくない！」", romaji: "Tolak kasar langsung" },
          { jp: "Mengabaikan pesan dan tidak membalas sama sekali", romaji: "Diam mengabaikan" },
          { jp: "Berjanji datang lalu membatalkan tanpa kabar", romaji: "Batal sepihak tanpa kabar" }
        ],
        answer: 0,
        quickAnswer: "Menolak halus ala Jepang selalu pakai 「ありがとう」 + 「ちょっと ようじが あって…」 + 「また こんど」.",
        explain: "Menghargai ajakan terlebih dahulu menjaga hubungan pertemanan tetap hangat meski tidak bisa ikut.",
        optionExplains: [
          "BENAR: Etika penolakan lembut yang menjaga perasaan kedua pihak.",
          "SALAH: Terlalu agresif dan melukai perasaan teman.",
          "SALAH: Mengabaikan ajakan membuat rekan bingung.",
          "SALAH: Membatalkan janji sepihak (ドタキャン) sangat dibenci di Jepang."
        ]
      },
      {
        id: "kq-10-2",
        prompt: "Apa arti alasan populer 「きょうは ちょっと ようじが あって…」?",
        promptRomaji: "Youji ga atte = ?",
        speakText: "きょうは ちょっと ようじが あって。",
        options: [
          { jp: "Hari ini kebetulan ada keperluan/urusan lain…", romaji: "Ada urusan/keperluan" },
          { jp: "Hari ini uangku dicuri…", romaji: "Uang hilang" },
          { jp: "Hari ini saya mau tidur di pabrik…", romaji: "Tidur di pabrik" },
          { jp: "Hari ini kereta semuanya rusak…", romaji: "Kereta rusak" }
        ],
        answer: 0,
        quickAnswer: "ようじ (用事[ようじ]) = urusan pribadi; cara sopan menolak tanpa perlu merinci hal pribadi.",
        explain: "Dalam budaya Jepang, lawan bicara langsung paham tidak perlu menanyakan detail urusannya.",
        optionExplains: [
          "BENAR: Alasan standar yang sopan dan privasi tetap terjaga.",
          "SALAH: Tidak bermakna kehilangan uang.",
          "SALAH: Tidak berhubungan dengan tidur di pabrik.",
          "SALAH: Tidak membicarakan kereta."
        ]
      },
      {
        id: "kq-10-3",
        prompt: "Kalau ingin bilang 'Aku tidak minum alkohol, jadi ayo pilih tempat makan saja', frasa yang tepat adalah...",
        promptRomaji: "Cannot drink alcohol -> ?",
        speakText: "おさけは のめないから、ラーメンやなら いきたいな。",
        options: [
          { jp: "おさけは のめないから、ごはんなら いきたいな。", romaji: "Osake wa nomenai kara, gohan nara ikitai na." },
          { jp: "おさけを 10ぽん のみます。", romaji: "Osake o juppon nomimasu." },
          { jp: "ラーメンは きらいです。", romaji: "Raamen wa kirai desu." },
          { jp: "おさけだけ ください。", romaji: "Osake dake kudasai." }
        ],
        answer: 0,
        quickAnswer: "のめない (tidak bisa minum) + ～なら (kalau tempat makan saja mau) → jujur tanpa menyinggung!",
        explain: "Memberi alternatif tempat makan membuat ajakan kumpul tetap menyenangkan bagi semua.",
        optionExplains: [
          "BENAR: Menyatakan batasan dengan jelas sekaligus antusias bertemu di tempat makan biasa.",
          "SALAH: Berarti ingin minum 10 botol alkohol.",
          "SALAH: Justru menolak makanan.",
          "SALAH: Meminta alkohol saja."
        ]
      }
    ]
  },
  {
    id: "kasual-11",
    no: 11,
    category: "Klinik & Apotek",
    title: "びょういん・やっきょく — Periksa ke Klinik & Ambil Obat di Apotek",
    scene: "Kamu demam dan batuk ringan lalu pergi ke klinik ditemani teman, kemudian menebus resep obat di apotek sebelah.",
    levelNote: "Di klinik dan apotek Jepang, jelaskan gejala singkat dengan 「〜が あります / 痛[いた]いです」. Untuk teman akrab tetap pakai bahasa santai.",
    roles: [
      { id: "dika", name: "ディカ", label: "Dika · Pasien", avatar: "🤒", gender: "male", tempo: "normal" },
      { id: "yuna", name: "ゆな", label: "Yuna · Apoteker / Teman", avatar: "💊", gender: "female", tempo: "tenang" }
    ],
    lines: [
      {
        speakerId: "yuna",
        speaker: "ゆな",
        gender: "female",
        jp: "ディカくん、かおいろが わるいよ。きょう、ねつが あるの？",
        romaji: "Dika-kun, kaoiro ga warui yo. Kyou, netsu ga aru no?",
        id: "Dika, mukamu kelihatan pucat. Hari ini ada demam ya?",
        politeJp: "ディカさん、かおいろが よくないですね。きょう、ねつが ありますか。",
        note: "ねつが あるの？ = bentuk tanya santai menanyakan apakah sedang demam."
      },
      {
        speakerId: "dika",
        speaker: "ディカ",
        gender: "male",
        jp: "うん、きのうの よるから のどが いたくて、せきも でてるんだ。",
        romaji: "Un, kinou no yoru kara nodo ga itakute, seki mo deteru n da.",
        id: "Iya, sejak semalam tenggorokanku sakit dan batuk juga keluar terus nih.",
        politeJp: "はい、きのうの よるから のどが いたくて、せきも でています。",
        note: "～んだ dipakai untuk menjelaskan kondisi/alasan secara akrab."
      },
      {
        speakerId: "yuna",
        speaker: "ゆな",
        gender: "female",
        jp: "それは つらいね。ほけんしょうを もって、ちかくの クリニックへ いこう。",
        romaji: "Sore wa tsurai ne. Hokenshou o motte, chikaku no kurinikku e ikou.",
        id: "Kasihan banget. Bawa kartu asuransi, yuk ke klinik dekat sini.",
        politeJp: "それは たいへんですね。ほけんしょうを もって、ちかくの びょういんへ いきましょう。",
        note: "ほけんしょう (保険証[ほけんしょう]) = kartu asuransi kesehatan wajib dibawa saat berobat di Jepang."
      },
      {
        speakerId: "dika",
        speaker: "ディカ",
        gender: "male",
        jp: "ありがとう！この 薬[くすり]は 1日[にち] なんかい のむの？",
        romaji: "Arigatou! Kono kusuri wa ichinichi nankai nomu no?",
        id: "Makasih! Obat ini diminum berapa kali sehari?",
        politeJp: "ありがとうございます。この くすりは いちにち なんかい のみますか。",
        note: "Minum obat dalam bahasa Jepang memakai kata kerja のむ (minum), bukan たべる."
      },
      {
        speakerId: "yuna",
        speaker: "ゆな",
        gender: "female",
        jp: "あさ・ひる・よるの ごはんの あと、しょくごに 1じょうずつ のんでね。",
        romaji: "Asa, hiru, yoru no gohan no ato, shokugo ni ichijou zutsu nonde ne.",
        id: "Setelah makan pagi, siang, dan malam—minum 1 tablet tiap sesudah makan ya.",
        politeJp: "あさ・ひる・よるの しょくじの あとで、いっかい いちじょう のんで ください。",
        note: "しょくご (食後[しょくご]) = sesudah makan; しょくぜん (食前[しょくぜん]) = sebelum makan."
      },
      {
        speakerId: "dika",
        speaker: "ディカ",
        gender: "male",
        jp: "わかった、しょくごだね。きょうは あったかくして はやく ねるよ。",
        romaji: "Wakatta, shokugo da ne. Kyou wa attakakushite hayaku neru yo.",
        id: "Oke, sesudah makan ya. Hari ini aku hangatkan badan dan tidur cepat deh.",
        politeJp: "わかりました、しょくごですね。きょうは あたたかくして はやく ねます。",
        note: "あったかくして = bentuk kasual dari あたたかくして (menghangatkan diri)."
      }
    ],
    tips: [
      "Di Jepang, klinik dan apotek sering terpisah: periksa di klinik lalu bawa kertas resep (処方箋[しょほうせん]) ke apotek.",
      "Selalu bawa kartu asuransi (ほけんしょう) dan kartu berobat (しんさつけん) agar biaya berobat hanya ditanggung 30%."
    ],
    quiz: [
      {
        id: "kq-11-1",
        prompt: "Arti instruksi obat 「しょくごに 1じょう のんでね」 adalah...",
        promptRomaji: "Shokugo ni ichijou nonde ne = ?",
        speakText: "しょくごに いちじょう のんでね。",
        options: [
          { jp: "Minum 1 tablet sebelum makan", romaji: "Sebelum makan" },
          { jp: "Minum 1 tablet sesudah makan", romaji: "Sesudah makan" },
          { jp: "Minum 3 tablet sekaligus sebelum tidur", romaji: "Sebelum tidur" },
          { jp: "Oleskan obat ke tenggorokan", romaji: "Obat oles" }
        ],
        answer: 1,
        quickAnswer: "しょくご (食後[しょくご]) berarti sesudah makan, dan 1じょう berarti 1 tablet.",
        explain: "Bedakan しょくご (sesudah makan) dengan しょくぜん (sebelum makan) pada bungkus obat apotek Jepang.",
        optionExplains: [
          "SALAH: Sebelum makan adalah しょくぜん (食前[しょくぜん]), bukan しょくご.",
          "BENAR: しょくご (食後[しょくご]) = sesudah makan; 1じょう = 1 butir/tablet.",
          "SALAH: Tidak menyebut 3 tablet maupun waktu sebelum tidur.",
          "SALAH: のむ berarti meminum obat, bukan mengoles."
        ]
      },
      {
        id: "kq-11-2",
        prompt: "Dokumen penting yang wajib dibawa saat berobat ke klinik di Jepang adalah...",
        promptRomaji: "Wajib dibawa ke klinik -> ?",
        speakText: "ほけんしょうを もって クリニックへ いこう。",
        options: [
          { jp: "ほけんしょう (Kartu asuransi kesehatan)", romaji: "Hokenshou" },
          { jp: "チケット (Tiket konser)", romaji: "Chiketto" },
          { jp: "メニュー (Buku menu)", romaji: "Menyuu" },
          { jp: "めいし (Kartu nama bisnis)", romaji: "Meishi" }
        ],
        answer: 0,
        quickAnswer: "ほけんしょう (保険証[ほけんしょう]) wajib ditunjukkan di resepsionis agar biaya berobat dicover 70%.",
        explain: "Tanpa ほけんしょう, pasien sementara harus membayar 100% biaya berobat terlebih dahulu.",
        optionExplains: [
          "BENAR: ほけんしょう adalah kartu asuransi kesehatan resmi.",
          "SALAH: Tiket tidak dipakai di klinik.",
          "SALAH: Buku menu hanya ada di restoran.",
          "SALAH: Kartu nama bukan syarat berobat."
        ]
      },
      {
        id: "kq-11-3",
        prompt: "Bagaimana bilang ke teman secara santai 'Tenggorokanku sakit dan batuk juga keluar'?",
        promptRomaji: "Throat hurts & coughing -> ?",
        speakText: "のどが いたくて、せきも でてるんだ。",
        options: [
          { jp: "あしが ながくて、おなかも すいてるんだ。", romaji: "Ashi ga nagakute, onaka mo suiteru n da." },
          { jp: "みみが 大[おお]きくて、めも いいんだ。", romaji: "Mimi ga ookikute, me mo ii n da." },
          { jp: "のどが いたくて、せきも でてるんだ。", romaji: "Nodo ga itakute, seki mo deteru n da." },
          { jp: "てが きれいで、かみも ながいんだ。", romaji: "Te ga kirei de, kami mo nagai n da." }
        ],
        answer: 2,
        quickAnswer: "のどが いたい = sakit tenggorokan; せきが でる = keluar batuk.",
        explain: "Bentuk て pada いたい menjadi いたくて untuk menyambungkan dua keluhan sekaligus.",
        optionExplains: [
          "SALAH: Artinya 'kaki panjang dan perut lapar'.",
          "SALAH: Artinya 'telinga besar dan mata bagus'.",
          "BENAR: のど (tenggorokan) sakit + せき (batuk) sedang keluar.",
          "SALAH: Artinya 'tangan bersih dan rambut panjang'."
        ]
      }
    ]
  },
  {
    id: "kasual-12",
    no: 12,
    category: "Kantor Pos & Paket",
    title: "ゆうびんきょく・たくきゅうびん — Kirim Paket & Pilih Jam Sampai",
    scene: "Kamu ingin mengirim paket pakaian dan oleh-oleh ke teman di kota lain melalui kantor pos Jepang sambil dibantu rekan sekamar.",
    levelNote: "Di Jepang, pengirim bisa memilih waktu paket tiba (じかんしてい) dan membayar di muka atau bayar di tujuan (ちゃくばらい).",
    roles: [
      { id: "risa", name: "りさ", label: "Risa · Teman Jepang", avatar: "📦", gender: "female", tempo: "normal" },
      { id: "dika", name: "ディカ", label: "Dika · Pengirim", avatar: "📮", gender: "male", tempo: "normal" }
    ],
    lines: [
      {
        speakerId: "dika",
        speaker: "ディカ",
        gender: "male",
        jp: "りさ、おおさかの ともだちに この はこを おくりたいんだけど、どこへ もっていけば いい？",
        romaji: "Risa, Oosaka no tomodachi ni kono hako o okuritai n da kedo, doko e motte ikeba ii?",
        id: "Risa, aku mau kirim kotak ini ke temanku di Osaka, sebaiknya bawa ke mana ya?",
        politeJp: "りささん、おおさかの ともだちに この はこを おくりたいんですが、どこへ もって いったら いいですか。",
        note: "～たいんだけど dipakai untuk membuka pertanyaan atau minta saran secara akrab."
      },
      {
        speakerId: "risa",
        speaker: "りさ",
        gender: "female",
        jp: "それなら えきの まえの ゆうびんきょくか コンビニから だせるよ。",
        romaji: "Sore nara eki no mae no yuubinkyoku ka konbini kara daseru yo.",
        id: "Kalau gitu bisa dikirim dari kantor pos depan stasiun atau dari konbini lho.",
        politeJp: "それでしたら、えきの まえの ゆうびんきょくか コンビニから だすことが できますよ。",
        note: "だせる (potensial dari だす) = bisa mengirimkan surat/paket."
      },
      {
        speakerId: "dika",
        speaker: "ディカ",
        gender: "male",
        jp: "へえ、コンビニでも だいじょうぶなんだ！でんぴょうは どうやって かくの？",
        romaji: "Hee, konbini demo daijoubu nan da! Denpyou wa dou yatte kaku no?",
        id: "Wah, dari konbini juga bisa toh! Cara nulis resi pengirimannya gimana?",
        politeJp: "そうですか、コンビニでも だいじょうぶなんですね。でんぴょうは どのように かきますか。",
        note: "でんぴょう (伝票[でんぴょう]) = lembar alamat/resi paket."
      },
      {
        speakerId: "risa",
        speaker: "りさ",
        gender: "female",
        jp: "あいての ゆうびんばんごうと じゅうしょ、それから じぶんの なまえを かくんだよ。",
        romaji: "Aite no yuubinbangou to juusho, sorekara jibun no namae o kaku n da yo.",
        id: "Tulis kode pos dan alamat penerima, lalu tulis nama kamu sendiri ya.",
        politeJp: "おあいての ゆうびんばんごうと ごじゅうしょ、それから おなまえを おかき ください。",
        note: "ゆうびんばんごう = kode pos (format 〒000-0000 di Jepang)."
      },
      {
        speakerId: "dika",
        speaker: "ディカ",
        gender: "male",
        jp: "あ、かれは ひるま るすだから、よるの 7時[じ]ごろに つくように できる？",
        romaji: "A, kare wa hiruma rusu dakara, yoru no shichiji goro ni tsuku you ni dekiru?",
        id: "Eh, dia siang enggak di rumah, bisa diatur biar sampai sekitar jam 7 malam?",
        politeJp: "あの、ひるまは るすですので、よるの 7じごろに つくように できますか。",
        note: "るす (留守[るす]) = tidak ada di rumah; cocok dipakai saat menentukan jam pengiriman."
      },
      {
        speakerId: "risa",
        speaker: "りさ",
        gender: "female",
        jp: "うん！『19時[じ]〜21時[じ]』の じかんしていに チェックすれば ばっちりだよ。",
        romaji: "Un! 'Juukuji kara nijuichiji' no jikanshitei ni chekku sureba bacchiri da yo.",
        id: "Bisa! Tinggal centang pilihan jam '19:00–21:00', beres deh.",
        politeJp: "はい。『19じ〜21じ』の じかんしていを えらんで いただければ だいじょうぶです。",
        note: "じかんしてい (時間指定[じかんしてい]) = penentuan rentang jam kedatangan paket."
      }
    ],
    tips: [
      "Di Jepang tersedia pilihan じかんしてい (pilih jam antar) gratis pada layanan ゆうパック dan Takkyubin (Kuroneko Yamato).",
      "Jika penerima tidak di rumah, kurir akan menaruh kertas 不在連絡票[ふざいれんらくひょう] (slip gagal antar) di kotak surat untuk jadwal ulang."
    ],
    quiz: [
      {
        id: "kq-12-1",
        prompt: "Apa maksudnya saat Dika berkata 「かれは ひるま るすだから…」?",
        promptRomaji: "Hiruma rusu = ?",
        speakText: "かれは ひるま るすだから。",
        options: [
          { jp: "Dia sedang tidur pulas siang hari", romaji: "Tidur siang" },
          { jp: "Dia bekerja di kantor pos", romaji: "Kerja di kantor pos" },
          { jp: "Dia tidak ada di rumah pada siang hari", romaji: "Tidak di rumah siang hari" },
          { jp: "Dia tidak mau menerima paket", romaji: "Menolak paket" }
        ],
        answer: 2,
        quickAnswer: "るす (留守[るす]) artinya sedang tidak ada di rumah / keluar rumah.",
        explain: "Karena siang tidak di rumah, pengirim memakai fitur じかんしてい agar paket tiba malam hari.",
        optionExplains: [
          "SALAH: Tidur siang adalah ひるね, bukan るす.",
          "SALAH: Tidak menyebut pekerjaan di kantor pos.",
          "BENAR: るす berarti penghuni rumah sedang keluar/tidak di tempat.",
          "SALAH: Bukan berarti menolak kiriman."
        ]
      },
      {
        id: "kq-12-2",
        prompt: "Lembar form alamat yang harus diisi sebelum mengirim paket disebut...",
        promptRomaji: "Shipping label/form = ?",
        speakText: "でんぴょうは どうやって かくの？",
        options: [
          { jp: "でんぴょう (Resi/form pengiriman)", romaji: "Denpyou" },
          { jp: "じしょ (Kamus)", romaji: "Jisho" },
          { jp: "さいふ (Dompet)", romaji: "Saifu" },
          { jp: "かぎ (Kunci)", romaji: "Kagi" }
        ],
        answer: 0,
        quickAnswer: "でんぴょう (伝票[でんぴょう]) = form/slip pengiriman berisi kode pos, alamat, nama pengirim & penerima.",
        explain: "Ada dua warna umum resi di Jepang: もとばらい (bayar pengirim) dan ちゃくばらい (bayar penerima).",
        optionExplains: [
          "BENAR: でんぴょう adalah slip resi pengiriman barang.",
          "SALAH: じしょ berarti kamus.",
          "SALAH: さいふ berarti dompet.",
          "SALAH: かぎ berarti kunci."
        ]
      },
      {
        id: "kq-12-3",
        prompt: "Selain di kantor pos, di mana kita juga bisa mengirim paket secara praktis di Jepang?",
        promptRomaji: "Kirim paket selain kantor pos -> ?",
        speakText: "ゆうびんきょくか コンビニから だせるよ。",
        options: [
          { jp: "びょういん (Rumah sakit)", romaji: "Byouin" },
          { jp: "コンビニ (Minimarket 24 jam)", romaji: "Konbini" },
          { jp: "こうえん (Taman kota)", romaji: "Kouen" },
          { jp: "えいがかん (Bioskop)", romaji: "Eigakan" }
        ],
        answer: 1,
        quickAnswer: "Sebagian besar コンビニ di Jepang melayani penerimaan & pengiriman paket 24 jam.",
        explain: "Seven-Eleven dan FamilyMart bekerja sama dengan Kuroneko Yamato; Lawson bekerja sama dengan Yu-Pack.",
        optionExplains: [
          "SALAH: Rumah sakit bukan tempat mengirim paket.",
          "BENAR: Konbini di Jepang melayani kirim paket dan bayar tagihan.",
          "SALAH: Taman tidak memiliki loket pengiriman.",
          "SALAH: Bioskop tidak melayani pos paket."
        ]
      }
    ]
  },
  {
    id: "kasual-13",
    no: 13,
    category: "Bank & ATM",
    title: "ぎんこう・ATM — Tarik Tunai, Transfer, & Cek Biaya Admin",
    scene: "Kamu pertama kali memakai ATM bank di Jepang untuk membayar sewa kamar dan dibimbing teman tentang biaya admin (てすうりょう).",
    levelNote: "Di ATM Jepang, penarikan/transfer di luar jam kerja atau akhir pekan sering terkena biaya admin (てすうりょう) sekitar 110–220 yen.",
    roles: [
      { id: "dika", name: "ディカ", label: "Dika · Nasabah Baru", avatar: "💳", gender: "male", tempo: "normal" },
      { id: "kenji", name: "けんじ", label: "Kenji · Teman Jepang", avatar: "🏦", gender: "male", tempo: "lincah" }
    ],
    lines: [
      {
        speakerId: "dika",
        speaker: "ディカ",
        gender: "male",
        jp: "けんじ、ATMで おかねを おろしたいんだけど、この ボタンで あってる？",
        romaji: "Kenji, ATM de okane o oroshitai n da kedo, kono botan de atteru?",
        id: "Kenji, aku mau tarik uang di ATM, tombol yang ini udah bener belum?",
        politeJp: "けんじさん、ATMで おかねを ひきだしたいんですが、この ボタンで いいですか。",
        note: "おかねを おろす (menarik uang dari ATM) sangat umum di obrolan sehari-hari."
      },
      {
        speakerId: "kenji",
        speaker: "けんじ",
        gender: "male",
        jp: "うん、『おひきだし』を おせば いいよ。あと、あんしょうばんごう わすれないでね。",
        romaji: "Un, 'ohikidashi' o oseba ii yo. Ato, anshoubangou wasurenaide ne.",
        id: "Iya, tinggal tekan tombol 'Penarikan (Ohikidashi)'. Terus, jangan lupa PIN-nya ya.",
        politeJp: "はい、『おひきだし』を おして ください。あんしょうばんごうも おねがいします。",
        note: "おひきだし = Penarikan tunai; おあずけいれ = Setor tunai; おふりこみ = Transfer."
      },
      {
        speakerId: "dika",
        speaker: "ディカ",
        gender: "male",
        jp: "おっけー！あ、やちんの ふりこみも いま ここで できる？",
        romaji: "Okkee! A, yachin no furikomi mo ima koko de dekiru?",
        id: "Oke! Eh, transfer uang sewa kamar juga bisa sekalian di sini sekarang?",
        politeJp: "わかりました。やちんの ふりこみも ここで できますか。",
        note: "やちん (家賃[やちん]) = uang sewa apartemen/kos; ふりこみ (振込[ふりこみ]) = transfer bank."
      },
      {
        speakerId: "kenji",
        speaker: "けんじ",
        gender: "male",
        jp: "できるけど、きょうは どようびだから てすうりょうが かかるよ。",
        romaji: "Dekiru kedo, kyou wa doyoubi dakara tesuuryou ga kakaru yo.",
        id: "Bisa sih, tapi hari ini Sabtu jadi kena biaya admin lho.",
        politeJp: "できますが、きょうは どようびですので てすうりょうが かかります。",
        note: "てすうりょうが かかる = dikenai biaya admin/jasa transaksi."
      },
      {
        speakerId: "dika",
        speaker: "ディカ",
        gender: "male",
        jp: "えっ、もったいない！じゃあ へいじつの ひるに おろした ほうが おとくかな。",
        romaji: "E, mottainai! Jaa heijitsu no hiru ni oroshita hou ga otoku ka na.",
        id: "Wah, sayang banget! Kalau gitu lebih untung tarik pas hari kerja siang aja kali ya.",
        politeJp: "そうですか、もったいないですね。へいじつの ひるに ひきだした ほうが いいですね。",
        note: "へいじつ (平日[へいじつ]) = hari kerja (Senin–Jumat)."
      },
      {
        speakerId: "kenji",
        speaker: "けんじ",
        gender: "male",
        jp: "そうだね！おなじ ぎんこうなら へいじつ 18時[じ]まで むりょうの ところが おおいよ。",
        romaji: "Sou da ne! Onaji ginkou nara heijitsu juuhachiji made muryou no tokoro ga ooi yo.",
        id: "Bener! Kalau banknya sama, banyak yang gratis sampai jam 6 sore di hari kerja.",
        politeJp: "そうですね。おなじ ぎんこうでしたら、へいじつの 18じまで むりょうの ばあいが おおいです。",
        note: "むりょう (無料[むりょう]) = gratis, tidak kena potongan."
      }
    ],
    tips: [
      "Hafalkan 4 tombol inti ATM Jepang: おひきだし (Tarik), おあずけいれ (Setor), おふりこみ (Transfer), dan ざんだかしょうかい (Cek Saldo).",
      "PIN ATM di Jepang (あんしょうばんごう) umumnya tepat 4 digit dan salah berkali-kali dapat memblokir kartu."
    ],
    quiz: [
      {
        id: "kq-13-1",
        prompt: "Tombol di layar ATM Jepang untuk melakukan 'Tarik Tunai' adalah...",
        promptRomaji: "Withdraw cash -> ?",
        speakText: "おひきだしを おせば いいよ。",
        options: [
          { jp: "おあずけいれ (Setor tunai)", romaji: "Oazukeire" },
          { jp: "おふりこみ (Transfer)", romaji: "Ofurikomi" },
          { jp: "おひきだし (Tarik tunai)", romaji: "Ohikidashi" },
          { jp: "てすうりょう (Biaya admin)", romaji: "Tesuuryou" }
        ],
        answer: 2,
        quickAnswer: "おひきだし (お引[ひ]き出[だ]し) adalah tombol menarik uang tunai dari ATM.",
        explain: "Pasangannya: おあずけいれ untuk memasukkan uang (setor), おふりこみ untuk transfer ke rekening lain.",
        optionExplains: [
          "SALAH: おあずけいれ artinya setor uang tunai ke mesin ATM.",
          "SALAH: おふりこみ artinya kirim/transfer ke rekening tujuan.",
          "BENAR: おひきだし artinya menarik uang tunai.",
          "SALAH: てすうりょう artinya biaya administrasi bank."
        ]
      },
      {
        id: "kq-13-2",
        prompt: "Apa arti peringatan Kenji 「てすうりょうが かかるよ」?",
        promptRomaji: "Tesuuryou ga kakaru = ?",
        speakText: "てすうりょうが かかるよ。",
        options: [
          { jp: "ATM-nya sedang rusak", romaji: "ATM rusak" },
          { jp: "Akan dikenai biaya administrasi", romaji: "Kena biaya admin" },
          { jp: "Uangnya langsung dobel", romaji: "Uang dobel" },
          { jp: "Kartu ATM tertelan mesin", romaji: "Kartu tertelan" }
        ],
        answer: 1,
        quickAnswer: "てすうりょう (手数料[てすうりょう]) = biaya admin; かかる di sini berarti 'memakan biaya'.",
        explain: "Di akhir pekan atau malam hari, tarik tunai di ATM bank/konbini biasanya memotong 110–220 yen.",
        optionExplains: [
          "SALAH: ATM rusak adalah こしょう (故障[こしょう]).",
          "BENAR: Transaksi akan memakan biaya administrasi tambahan.",
          "SALAH: Tidak bermakna uang berlipat.",
          "SALAH: Tidak membahas kartu tertelan."
        ]
      },
      {
        id: "kq-13-3",
        prompt: "Istilah Bahasa Jepang untuk nomor PIN ATM (4 digit) adalah...",
        promptRomaji: "ATM PIN -> ?",
        speakText: "あんしょうばんごう わすれないでね。",
        options: [
          { jp: "でんわばんごう", romaji: "Denwabangou" },
          { jp: "ゆうびんばんごう", romaji: "Yuubinbangou" },
          { jp: "へやばんごう", romaji: "Heyabangou" },
          { jp: "あんしょうばんごう", romaji: "Anshoubangou" }
        ],
        answer: 3,
        quickAnswer: "あんしょうばんごう (暗証番号[あんしょうばんごう]) = nomor sandi rahasia / PIN.",
        explain: "Jangan tertukar dengan ゆうびんばんごう (kode pos) atau でんわばんごう (nomor telepon).",
        optionExplains: [
          "SALAH: でんわばんごう adalah nomor telepon.",
          "SALAH: ゆうびんばんごう adalah kode pos.",
          "SALAH: へやばんごう adalah nomor kamar.",
          "BENAR: あんしょうばんごう berarti nomor PIN rahasia."
        ]
      }
    ]
  },
  {
    id: "kasual-14",
    no: 14,
    category: "Apartemen & Sampah",
    title: "アパート・ゴミだし — Salam Tetangga & Aturan Pemilahan Sampah",
    scene: "Kamu baru pindah ke apartemen (アパート) dan tetangga sebelah memberi tahu aturan jadwal buang sampah yang sangat ketat.",
    levelNote: "Aturan sampah (ゴミだし) di Jepang sangat ketat per kota. Jika salah hari atau salah kategori, sampah tidak akan diangkut petugas dan diberi stiker peringatan.",
    roles: [
      { id: "dika", name: "ディカ", label: "Dika · Penghuni Baru", avatar: "🏠", gender: "male", tempo: "normal" },
      { id: "sato", name: "さとう", label: "Bu Sato · Tetangga Sebelah", avatar: "👩", gender: "female", tempo: "tenang" }
    ],
    lines: [
      {
        speakerId: "dika",
        speaker: "ディカ",
        gender: "male",
        jp: "すみません、きょう となりに ひっこしてきた ディカです。よろしく おねがいします。",
        romaji: "Sumimasen, kyou tonari ni hikkoshite kita Dika desu. Yoroshiku onegaishimasu.",
        id: "Permisi, saya Dika yang hari ini baru pindah ke sebelah. Mohon bantuannya ya.",
        politeJp: "はじめまして、となりに ひっこして まいりました ディカと もうします。",
        note: "Kepada tetangga baru, tetap gunakan gaya sopan です/ます sampai sudah benar-benar akrab."
      },
      {
        speakerId: "sato",
        speaker: "さとう",
        gender: "female",
        jp: "こちらこそ！よろしくね。ゴミの ルールは もう みた？",
        romaji: "Kochira koso! Yoroshiku ne. Gomi no ruuru wa mou mita?",
        id: "Sama-sama! Salam kenal ya. Aturan buang sampahnya sudah kamu lihat belum?",
        politeJp: "こちらこそ よろしく おねがいします。ゴミだしの ルールは ごらんに なりましたか。",
        note: "Tetangga yang ramah kadang menjawab santai untuk mencairkan suasana."
      },
      {
        speakerId: "dika",
        speaker: "ディカ",
        gender: "male",
        jp: "まだなんです。もえる ゴミは なんようびに だせば いいですか。",
        romaji: "Mada nan desu. Moeru gomi wa nanyoubi ni daseba ii desu ka.",
        id: "Belum nih. Sampah yang bisa dibakar (organik/kertas) dibuang hari apa ya?",
        politeJp: "まだなんです。もえる ゴミは なんようびに だしたら いいでしょうか。",
        note: "もえる ゴミ = sampah mudah terbakar (sisa makanan, tisu, kertas kotor)."
      },
      {
        speakerId: "sato",
        speaker: "さとう",
        gender: "female",
        jp: "ここは かようびと きんようびの あさ 8時[じ]までに だすんだよ。",
        romaji: "Koko wa kayoubi to kinyoubi no asa hachiji made ni dasu n da yo.",
        id: "Di sini dibuang paling lambat jam 8 pagi setiap hari Selasa dan Jumat lho.",
        politeJp: "こちらは かようびと きんようびの あさ 8じまでに おだし ください。",
        note: "Jam 8 pagi biasanya batas truk sampah datang; buang malam sebelumnya sering dilarang."
      },
      {
        speakerId: "dika",
        speaker: "ディカ",
        gender: "male",
        jp: "ペットボトルや プラスチックは べつの ふくろに わけるんですね。",
        romaji: "Pettobotoru ya purasuchikku wa betsu no fukuro ni wakeru n desu ne.",
        id: "Botol PET dan plastik dipisah ke kantong yang berbeda ya.",
        politeJp: "ペットボトルや プラスチックは べつの ふくろに ぶんべつしますか。",
        note: "わける / ぶんべつする = memilah/memisahkan sampah berdasarkan jenisnya."
      },
      {
        speakerId: "sato",
        speaker: "さとう",
        gender: "female",
        jp: "そうそう！ラベルを はがして、なかを あらってから だしてね。",
        romaji: "Sou sou! Raberu o hagashite, naka o aratte kara dashite ne.",
        id: "Betul banget! Lepas labelnya, lalu cuci bersih bagian dalamnya sebelum dibuang ya.",
        politeJp: "はい。ラベルを はがして、なかを かるく あらってから だして ください。",
        note: "Botol PET di Jepang wajib dibuka tutupnya, dilepas labelnya, dan dibilas dulu."
      }
    ],
    tips: [
      "Kenali 3 kategori sampah utama di Jepang: もえるゴミ (bisa dibakar), もえないゴミ (tidak bisa dibakar), dan しげんゴミ (daur ulang: botol PET, kaleng, kardus).",
      "Membeli kantong sampah resmi kota (していゴミぶくろ) sering diwajibkan di banyak daerah Jepang; cek papan pengumuman apartemen."
    ],
    quiz: [
      {
        id: "kq-14-1",
        prompt: "Apa arti kategori sampah 「もえる ゴミ」?",
        promptRomaji: "Moeru gomi = ?",
        speakText: "もえる ゴミは かようびと きんようびです。",
        options: [
          { jp: "Sampah logam dan beling pecah", romaji: "Logam & beling" },
          { jp: "Sampah yang dapat dibakar (sisa makanan, tisu)", romaji: "Sampah mudah terbakar" },
          { jp: "Perabotan besar seperti kulkas/kasur", romaji: "Barang besar" },
          { jp: "Baterai bekas dan barang elektronik", romaji: "Baterai & elektronik" }
        ],
        answer: 1,
        quickAnswer: "もえる (燃[も]える) = terbakar; meliputi sisa makanan dapur, kertas kotor, dan kayu kecil.",
        explain: "Belajar memilah もえるゴミ vs もえないゴミ vs しげんゴミ adalah keterampilan bertahan hidup wajib di Jepang.",
        optionExplains: [
          "SALAH: Logam dan beling masuk ke もえないゴミ (tidak bisa dibakar).",
          "BENAR: もえるゴミ adalah sampah mudah terbakar.",
          "SALAH: Perabotan besar disebut そだいゴミ (sampah besar, berbayar).",
          "SALAH: Baterai masuk sampah berbahaya/tidak terbakar khusus."
        ]
      },
      {
        id: "kq-14-2",
        prompt: "Apa yang diminta Bu Sato sebelum membuang botol plastik (ペットボトル)?",
        promptRomaji: "Pet bottle rule -> ?",
        speakText: "ラベルを はがして、なかを あらってから だしてね。",
        options: [
          { jp: "Lepas labelnya lalu cuci dalamnya", romaji: "Lepas label & cuci" },
          { jp: "Masukkan ke sampah sisa makanan", romaji: "Campur sisa makanan" },
          { jp: "Buang tengah malam jam 1 pagi saja", romaji: "Buang tengah malam" },
          { jp: "Isi botol dengan air sampai penuh", romaji: "Isi penuh air" }
        ],
        answer: 0,
        quickAnswer: "Botol PET di Jepang wajib dilepas label & tutupnya, dibilas, dan dipipihkan bila perlu.",
        explain: "Urutan kalimat 「あらってから だす」 berarti 'cuci dulu, setelah itu baru buang'.",
        optionExplains: [
          "BENAR: ラベルを はがす (lepas label) + なかを あらう (cuci dalam).",
          "SALAH: Botol PET tidak boleh dicampur ke sampah basah.",
          "SALAH: Sampah harus ditaruh pagi hari sesuai batas jam, bukan sembarang malam.",
          "SALAH: Botol dikosongkan dan dibilas, bukan diisi penuh."
        ]
      },
      {
        id: "kq-14-3",
        prompt: "Batas waktu membuang sampah yang disebutkan Bu Sato adalah...",
        promptRomaji: "Deadline buang sampah -> ?",
        speakText: "かようびと きんようびの あさ 8じまでに だすんだよ。",
        options: [
          { jp: "Senin & Kamis malam jam 10", romaji: "Senin & Kamis 22:00" },
          { jp: "Setiap hari jam 5 sore", romaji: "Setiap hari 17:00" },
          { jp: "Minggu siang jam 12", romaji: "Minggu 12:00" },
          { jp: "Selasa & Jumat paling lambat jam 8 pagi", romaji: "Selasa & Jumat maks 08:00" }
        ],
        answer: 3,
        quickAnswer: "かようび (Selasa) dan きんようび (Jumat) pada あさ 8じまでに (paling lambat jam 8 pagi).",
        explain: "Partikel までに menandakan batas akhir waktu ('paling lambat').",
        optionExplains: [
          "SALAH: Bukan Senin-Kamis malam.",
          "SALAH: Truk sampah kota tidak mengangkut setiap hari jam 5 sore.",
          "SALAH: Tidak sesuai ucapan Bu Sato.",
          "BENAR: Selasa dan Jumat maksimal pukul 08.00 pagi."
        ]
      }
    ]
  },
  {
    id: "kasual-15",
    no: 15,
    category: "Izakaya & Nomikai",
    title: "いざかや・のみかい — Pesan Minuman Non-Alkohol & Kanpai",
    scene: "Kamu ikut acara makan malam tim (飲み会[のみかい]) di Izakaya, memesan teh oolong sebagai minuman pertama, dan menyampaikan pantangan makanan dengan santai.",
    levelNote: "Di Jepang ada tradisi memesan minuman dulu sebelum makanan, lalu bersulang 「かんぱい！」. Jika tidak minum alkohol atau tidak makan babi, sampaikan jelas sejak awal.",
    roles: [
      { id: "kenta", name: "けんた", label: "Kenta · Rekan Kerja", avatar: "🍺", gender: "male", tempo: "lincah" },
      { id: "dika", name: "ディカ", label: "Dika · Kamu", avatar: "🍵", gender: "male", tempo: "normal" }
    ],
    lines: [
      {
        speakerId: "kenta",
        speaker: "けんた",
        gender: "male",
        jp: "さあ、きょうは のみかい だね！ディカは さいしょの のみもの、なにに する？",
        romaji: "Saa, kyou wa nomikai da ne! Dika wa saisho no nomimono, nani ni suru?",
        id: "Nah, hari ini acara nomikai nih! Dika minuman pertamanya mau pesan apa?",
        politeJp: "さあ、きょうは のみかいですね。ディカさんは さいしょの おのみもの、なにに しますか。",
        note: "～に する？ = memutuskan/memilih apa (saat pesan makanan/minuman)."
      },
      {
        speakerId: "dika",
        speaker: "ディカ",
        gender: "male",
        jp: "おれは ウーロンちゃに するよ。おさけは のめないんだ。",
        romaji: "Ore wa Uuroncha ni suru yo. Osake wa nomenai n da.",
        id: "Aku teh oolong aja ya. Aku enggak bisa minum alkohol soalnya.",
        politeJp: "わたしは ウーロンちゃに します。おさけは のめないんです。",
        note: "ウーロンちゃ (teh oolong) & オレンジジュース adalah pilihan aman terpopuler bagi non-alkohol."
      },
      {
        speakerId: "kenta",
        speaker: "けんた",
        gender: "male",
        jp: "りょうかい！じゃ、ビールが 3つと、ウーロンちゃが 1つね！",
        romaji: "Ryoukai! Ja, biiru ga mittsu to, Uuroncha ga hitotsu ne!",
        id: "Siap! Jadi bir 3 gelas dan teh oolong 1 gelas ya!",
        politeJp: "かしこまりました。なまビール 3つと ウーロンちゃ 1つ おねがいします。",
        note: "りょうかい！ = 'Siap / oke paham' secara akrab antarteman."
      },
      {
        speakerId: "dika",
        speaker: "ディカ",
        gender: "male",
        jp: "あ、ちなみに おれ、ぶたにくが たべられないから、とりにくの やきとりに しよう。",
        romaji: "A, chinamini ore, butaniku ga taberarenai kara, toriniku no yakitori ni shiyou.",
        id: "Oh ya ngomong-ngomong, aku enggak bisa makan daging babi, jadi pilih sate ayam (yakitori) aja yuk.",
        politeJp: "あの、わたしは ぶたにくが たべられませんので、とりにくの りょうりに しましょう。",
        note: "ぶたにくが たべられない = tidak bisa makan daging babi (penting untuk pekerja Muslim)."
      },
      {
        speakerId: "kenta",
        speaker: "けんた",
        gender: "male",
        jp: "いいよ、ぜんぜん だいじょうぶ！からあげと えだまめも たのむ？",
        romaji: "Ii yo, zenzen daijoubu! Karaage to edamame mo tanomu?",
        id: "Boleh dong, sama sekali enggak masalah! Pesan ayam goreng (karaage) sama edamame juga enggak?",
        politeJp: "もちろんです、まったく だいじょうぶですよ。からあげと えだまめも ちゅうもん しましょうか。",
        note: "えだまめ (kedelai rebus) adalah menu pembuka paling aman dan populer di izakaya."
      },
      {
        speakerId: "dika",
        speaker: "ディカ",
        gender: "male",
        jp: "うん、たのもう！それじゃ みんな、きょうも おつかれさま、かんぱい！",
        romaji: "Un, tanomou! Sore ja minna, kyou mo otsukaresama, kanpai!",
        id: "Yuk pesan! Kalau begitu semuanya, kerja bagus hari ini, bersulang (kanpai)!",
        politeJp: "はい、おねがいします。では みなさま、きょうも おつかれさまでした。かんぱい。",
        note: "Tidak perlu memesan alkohol untuk ikut bersulang 「かんぱい！」 — cukup angkat gelas tehmu."
      }
    ],
    tips: [
      "Di Izakaya sering ada hidangan pembuka kecil otomatis bernama おとおし (semacam charge meja ~300–500 yen); tanyakan isinya bila punya pantangan makanan.",
      "Untuk menyatakan pantangan secara jelas dan sopan ke staf restoran, pakai 「ぶたにくと アルコールは だめです」(Babi dan alkohol tidak boleh)."
    ],
    quiz: [
      {
        id: "kq-15-1",
        prompt: "Bagaimana cara bilang 'Aku pilih teh oolong saja' saat memesan minuman di izakaya?",
        promptRomaji: "Choose oolong tea -> ?",
        speakText: "おれは ウーロンちゃに するよ。",
        options: [
          { jp: "ウーロンちゃに するよ。", romaji: "Uuroncha ni suru yo." },
          { jp: "ウーロンちゃを かきます。", romaji: "Uuroncha o kakimasu." },
          { jp: "ウーロンちゃが すみます。", romaji: "Uuroncha ga sumimasu." },
          { jp: "ウーロンちゃへ かえります。", romaji: "Uuroncha e kaerimasu." }
        ],
        answer: 0,
        quickAnswer: "Pola 「[Menu] + に する」 adalah kalimat standar saat memilih pesanan.",
        explain: "Sama dengan bentuk sopan 「〜に します」(Bab 19/20), dalam obrolan akrab menjadi 「〜に する」.",
        optionExplains: [
          "BENAR: Pola ～にする dipakai langsung untuk memilih pesanan makanan/minuman.",
          "SALAH: かきます berarti menulis/menggambar.",
          "SALAH: すみます berarti tinggal.",
          "SALAH: かえります berarti pulang."
        ]
      },
      {
        id: "kq-15-2",
        prompt: "Bagaimana cara menyampaikan bahwa kamu tidak bisa makan daging babi?",
        promptRomaji: "Cannot eat pork -> ?",
        speakText: "ぶたにくが たべられないんだ。",
        options: [
          { jp: "とりにくが だいすきです。", romaji: "Toriniku ga daisuki desu." },
          { jp: "ぶたにくが たべられない。", romaji: "Butaniku ga taberarenai." },
          { jp: "さかなを つくりました。", romaji: "Sakana o tsukurimashita." },
          { jp: "ぎゅうにくを かいました。", romaji: "Gyuuniku o kaimashita." }
        ],
        answer: 1,
        quickAnswer: "ぶたにく = daging babi; たべられない = bentuk potensial negatif ('tidak bisa makan').",
        explain: "Jauh lebih aman menggunakan たべられない (memang pantangan/tidak bisa makan) dibanding きらい (sekadar tidak suka).",
        optionExplains: [
          "SALAH: Artinya 'suka sekali daging ayam'.",
          "BENAR: Menyatakan tidak bisa memakan daging babi.",
          "SALAH: Artinya 'sudah membuat ikan'.",
          "SALAH: Artinya 'sudah membeli daging sapi'."
        ]
      },
      {
        id: "kq-15-3",
        prompt: "Ucapan yang biasa diucapkan saat semua orang mengangkat gelas bersama di awal acara adalah...",
        promptRomaji: "Cheers! -> ?",
        speakText: "きょうも おつかれさま、かんぱい！",
        options: [
          { jp: "ただいま！", romaji: "Tadaima!" },
          { jp: "おやすみなさい！", romaji: "Oyasuminasai!" },
          { jp: "かんぱい！", romaji: "Kanpai!" },
          { jp: "いってきます！", romaji: "Ittekimasu!" }
        ],
        answer: 2,
        quickAnswer: "かんぱい！(乾杯[かんぱい]) = Bersulang! Diucapkan serentak sebelum mulai minum.",
        explain: "Walaupun isi gelasmu teh atau jus, di Jepang ikut mengangkat gelas saat 「かんぱい」 adalah tanda kebersamaan.",
        optionExplains: [
          "SALAH: ただいま dipakai saat pulang ke rumah.",
          "SALAH: おやすみなさい dipakai sebelum tidur malam.",
          "BENAR: かんぱい adalah ucapan bersulang saat mulai minum bersama.",
          "SALAH: いってきます dipakai saat berangkat keluar rumah."
        ]
      }
    ]
  },
  {
    id: "kasual-16",
    no: 16,
    category: "Koban & Barang Hilang",
    title: "こうばん・おとしもの — Lapor Kehilangan Dompet di Pos Polisi",
    scene: "Dompetmu tertinggal di kereta atau jatuh di dekat stasiun. Temanmu menemani kamu melapor ke Koban (pos polisi) terdekat.",
    levelNote: "Jepang terkenal sangat aman: barang hilang (おとしもの) sering ditemukan dan diserahkan ke Koban atau kantor stasiun.",
    roles: [
      { id: "dika", name: "ディカ", label: "Dika · Pemilik Barang", avatar: "👛", gender: "male", tempo: "lincah" },
      { id: "yuna", name: "ゆな", label: "Yuna · Teman Penolong", avatar: "👮‍♀️", gender: "female", tempo: "normal" }
    ],
    lines: [
      {
        speakerId: "dika",
        speaker: "ディカ",
        gender: "male",
        jp: "やばい！さいふを なくしちゃった。さっきまで ポケットに あったのに！",
        romaji: "Yabai! Saifu o nakushichatta. Sakki made poketto ni atta noni!",
        id: "Gawat! Dompetku hilang nih. Padahal barusan masih ada di saku!",
        politeJp: "たいへんです。さいふを なくして しまいました。さきほどまで ありましたのに。",
        note: "～ちゃった adalah bentuk kasual dari ～て しまった (penyesalan tidak sengaja)."
      },
      {
        speakerId: "yuna",
        speaker: "ゆな",
        gender: "female",
        jp: "おちついて！えきの こうばんへ いって、とどけでを だそう。",
        romaji: "Ochitsuite! Eki no kouban e itte, todokede o dasou.",
        id: "Tenang dulu! Yuk ke pos polisi (Koban) di stasiun, kita buat laporan kehilangan.",
        politeJp: "おちついて ください。えきの こうばんへ いって、いしつぶつとどけを だしましょう。",
        note: "こうばん (交番[こうばん]) = pos polisi lingkungan yang tersebar di depan hampir tiap stasiun."
      },
      {
        speakerId: "dika",
        speaker: "ディカ",
        gender: "male",
        jp: "そうだね。くろい かわの さいふで、なかに ざいりゅうカードも はいってるんだ。",
        romaji: "Sou da ne. Kuroi kawa no saifu de, naka ni zairyuukaado mo haitteru n da.",
        id: "Bener juga. Dompet kulit warna hitam, di dalamnya ada kartu izin tinggal (Zairyuu Card) juga.",
        politeJp: "はい。くろい かわの さいふで、なかに ざいりゅうカードが はいっています。",
        note: "ざいりゅうカード (在留[ざいりゅう]カード) = kartu izin tinggal wajib bagi warga asing di Jepang."
      },
      {
        speakerId: "yuna",
        speaker: "ゆな",
        gender: "female",
        jp: "いつ、どの へんで おとしたか おぼえてる？あと、カード会社[がいしゃ]にも れんらくしよう。",
        romaji: "Itsu, dono hen de otoshita ka oboeteru? Ato, kaadogaisha ni mo renraku shiyou.",
        id: "Ingat enggak jatuh kapan dan di sekitar mana? Terus, hubungi perusahaan kartu banknya juga ya.",
        politeJp: "いつ、どのあたりで おとされたか おぼえていますか。カードがいしゃへも れんらく しましょう。",
        note: "おとす = menjatuhkan/kehilangan barang di jalan."
      },
      {
        speakerId: "dika",
        speaker: "ディカ",
        gender: "male",
        jp: "えきの かいさつを でた ところだと おもう。あ、けいたいに でんわが きた！",
        romaji: "Eki no kaisatsu o deta tokoro da to omou. A, keitai ni denwa ga kita!",
        id: "Kayaknya di tempat setelah keluar gerbang tiket stasiun. Eh, ada telepon masuk ke HP-ku!",
        politeJp: "えきの かいさつぐちを でた あたりだと おもいます。あ、でんわが かかって きました。",
        note: "かいさつ (改札[かいさつ]) = gerbang tap kartu masuk/keluar stasiun kereta."
      },
      {
        speakerId: "yuna",
        speaker: "ゆな",
        gender: "female",
        jp: "よかった！えきいんさんが ひろって おいてくれたのかも！いそいで いこう！",
        romaji: "Yokatta! Ekiin-san ga hirotte oite kureta no kamo! Isoide ikou!",
        id: "Syukurlah! Jangan-jangan petugas stasiun yang menemukan dan menyimpannya! Ayo cepat ke sana!",
        politeJp: "よかったですね。えきいんさんが ひろって くださったのかも しれません。",
        note: "ひろう = memungut/menemukan barang yang jatuh di jalan."
      }
    ],
    tips: [
      "Selalu laporkan kehilangan ざいりゅうカード atau dompet ke こうばん (Koban) agar mendapat surat tanda lapor resmi.",
      "Jika tertinggal di dalam kereta, segera lapor ke petugas gerbang tiket (えきいん) dan sebutkan jam naik serta arah tujuan kereta."
    ],
    quiz: [
      {
        id: "kq-16-1",
        prompt: "Apa arti teriakan Dika 「さいふを なくしちゃった！」?",
        promptRomaji: "Saifu o nakushichatta = ?",
        speakText: "さいふを なくしちゃった。",
        options: [
          { jp: "Dompetku kemahalan harganya", romaji: "Dompet mahal" },
          { jp: "Dompetku hilang (sayang sekali)", romaji: "Dompet hilang" },
          { jp: "Dompetku penuh sekali", romaji: "Dompet penuh" },
          { jp: "Dompetku baru dibeli", romaji: "Dompet baru" }
        ],
        answer: 1,
        quickAnswer: "なくす = menghilangkan/kehilangan; ～ちゃった = bentuk penyesalan kasual dari ～てしまった.",
        explain: "Akhiran ～ちゃった sering dipakai saat barang hilang, telat, atau lupa sesuatu.",
        optionExplains: [
          "SALAH: Mahal adalah たかい, bukan なくす.",
          "BENAR: Menyatakan kehilangan dompet dengan nada menyesal/panik.",
          "SALAH: Penuh adalah いっぱい.",
          "SALAH: Baru dibeli adalah かったばかり."
        ]
      },
      {
        id: "kq-16-2",
        prompt: "Tempat pos polisi kecil di depan stasiun atau perumahan di Jepang disebut...",
        promptRomaji: "Police box -> ?",
        speakText: "えきの こうばんへ いこう。",
        options: [
          { jp: "こうばん (Pos polisi)", romaji: "Kouban" },
          { jp: "かいさつ (Gerbang tiket)", romaji: "Kaisatsu" },
          { jp: "ゆうびんきょく (Kantor pos)", romaji: "Yuubinkyoku" },
          { jp: "としょかん (Perpustakaan)", romaji: "Toshokan" }
        ],
        answer: 0,
        quickAnswer: "こうばん (交番[こうばん]) adalah pos polisi kecil tempat lapor kehilangan dan tanya arah jalan.",
        explain: "Polisi di Koban juga sering membantu warga yang tersesat menunjukkan peta alamat.",
        optionExplains: [
          "BENAR: こうばん adalah pos polisi lokal Jepang.",
          "SALAH: かいさつ adalah pintu gerbang tiket stasiun.",
          "SALAH: ゆうびんきょく adalah kantor pos.",
          "SALAH: としょかん adalah perpustakaan."
        ]
      },
      {
        id: "kq-16-3",
        prompt: "Kartu identitas izin tinggal wajib bagi orang asing di Jepang adalah...",
        promptRomaji: "Residence card -> ?",
        speakText: "なかに ざいりゅうカードも はいってるんだ。",
        options: [
          { jp: "ポイントカード", romaji: "Pointo kaado" },
          { jp: "ざいりゅうカード", romaji: "Zairyuu kaado" },
          { jp: "クレジットカード", romaji: "Kurejitto kaado" },
          { jp: "テレホンカード", romaji: "Terehon kaado" }
        ],
        answer: 1,
        quickAnswer: "ざいりゅうカード (在留[ざいりゅう]カード) wajib selalu dibawa ke mana pun saat tinggal di Jepang.",
        explain: "Jika kartu ini hilang bersama dompet, wajib melapor ke polisi dan imigrasi dalam 14 hari.",
        optionExplains: [
          "SALAH: Kartu poin belanja tidak wajib untuk identitas hukum.",
          "BENAR: ざいりゅうカード adalah kartu izin tinggal resmi.",
          "SALAH: Kartu kredit bukan kartu izin tinggal.",
          "SALAH: Kartu telepon umum sudah jarang dipakai."
        ]
      }
    ]
  },
  {
    id: "kasual-17",
    no: 17,
    category: "Salon & Rambut",
    title: "びようしつ・とこや — Potong Rambut & Minta Panjang Sesuai Keinginan",
    scene: "Rambutmu sudah gondrong dan kamu datang ke salon potong rambut cepat (1000-yen cut / salon) bersama teman.",
    levelNote: "Saat potong rambut di Jepang, tunjukkan foto model rambut dari HP adalah cara paling aman, ditambah kalimat 「これぐらい 短[みじか]く して ください」.",
    roles: [
      { id: "yuna", name: "ゆな", label: "Yuna · Penata Rambut / Teman", avatar: "💇", gender: "female", tempo: "normal" },
      { id: "dika", name: "ディカ", label: "Dika · Pelanggan", avatar: "💈", gender: "male", tempo: "normal" }
    ],
    lines: [
      {
        speakerId: "yuna",
        speaker: "ゆな",
        gender: "female",
        jp: "ディカくん、きょうは どの くらい きる？しゃしんとか ある？",
        romaji: "Dika-kun, kyou wa dono kurai kiru? Shashin toka aru?",
        id: "Dika, hari ini mau potong seberapa banyak? Ada foto contohnya enggak?",
        politeJp: "きょうは どの くらい きりますか。ごきぼうの しゃしんなど ありますか。",
        note: "どの くらい きる？ = mau potong kira-kira seberapa panjang?"
      },
      {
        speakerId: "dika",
        speaker: "ディカ",
        gender: "male",
        jp: "ぜんたいを 2センチぐらい みじかく して、よこは すっきり させてほしいな。",
        romaji: "Zentai o nisenchi gurai mijikaku shite, yoko wa sukkiri sasete hoshii na.",
        id: "Bagian keseluruhan dipendekkan sekitar 2 senti, terus bagian sampingnya dirapikan ya.",
        politeJp: "ぜんたいを 2センチぐらい みじかく して、よこを すっきり おねがいします。",
        note: "～センチ = sentimeter; すっきり = rapi, ringan, tidak tebal."
      },
      {
        speakerId: "yuna",
        speaker: "ゆな",
        gender: "female",
        jp: "りょうかい！まえがみは めが かくれない ぐらいで いい？",
        romaji: "Ryoukai! Maegami wa me ga kakurenai gurai de ii?",
        id: "Siap! Poni depannya sebatas tidak menutupi mata cukup enggak?",
        politeJp: "かしこまりました。まえがみは めが かくれない ながさで よろしいですか。",
        note: "まえがみ = rambut depan/poni; よこ = samping; うしろ = belakang."
      },
      {
        speakerId: "dika",
        speaker: "ディカ",
        gender: "male",
        jp: "うん、それで おねがい！あと、あたまも あらって もらえるかな。",
        romaji: "Un, sore de onegai! Ato, atama mo aratte moraeru ka na.",
        id: "Iya, segitu aja tolong! Terus, sekalian keramas bisa enggak ya?",
        politeJp: "はい、それで おねがいします。シャンプーも おねがい できますか。",
        note: "Di Jepang, layanan cuci rambut biasa disebut シャンプー."
      },
      {
        speakerId: "yuna",
        speaker: "ゆな",
        gender: "female",
        jp: "もちろん！カットと シャンプーで 30分[ぷん]ぐらい かかるよ。",
        romaji: "Mochiron! Katto to shanpuu de sanjuppun gurai kakaru yo.",
        id: "Tentu! Potong sama keramas kira-kira makan waktu 30 menit ya.",
        politeJp: "もちろんです。カットと シャンプーで 30ぷんほど おじかんを いただきます。",
        note: "カット = potong rambut; シャンプー = cuci rambut/keramas."
      },
      {
        speakerId: "dika",
        speaker: "ディカ",
        gender: "male",
        jp: "わあ、さっぱりした！すごく きにいったよ、ありがとう！",
        romaji: "Waa, sappari shita! Sugoku kiniitta yo, arigatou!",
        id: "Wah, jadi seger banget! Aku suka banget hasilnya, makasih ya!",
        politeJp: "すっきり しました。とても きに いりました。ありがとうございます。",
        note: "さっぱりした = terasa segar/enteng setelah potong rambut atau mandi."
      }
    ],
    tips: [
      "Kosakata wajib di pangkas rambut: まえがみ (depan/poni), よこ (samping), うしろ (belakang), みじかく (lebih pendek), すく (menipiskan).",
      "Banyak tempat pangkas rambut cepat (1000円[えん]カット / QB HOUSE) tidak menyediakan keramas, hanya potong 10 menit dan sedot rambut."
    ],
    quiz: [
      {
        id: "kq-17-1",
        prompt: "Jika ingin bilang 'Tolong pendekkan 2 cm', kata yang digunakan untuk memendekkan adalah...",
        promptRomaji: "Make it shorter -> ?",
        speakText: "2センチぐらい みじかく して ください。",
        options: [
          { jp: "ながく する", romaji: "Nagaku suru" },
          { jp: "みじかく する", romaji: "Mijikaku suru" },
          { jp: "おおきく する", romaji: "Ookiku suru" },
          { jp: "おもく する", romaji: "Omoku suru" }
        ],
        answer: 1,
        quickAnswer: "Kata sifat い 「みじかい」 berubah menjadi 「みじかく する」 (membuat jadi lebih pendek).",
        explain: "Pola Bab 19: K.Sifat い (-い → -く) + する artinya menjadikan suatu keadaan berubah.",
        optionExplains: [
          "SALAH: ながく する berarti memanjangkan.",
          "BENAR: みじかく する berarti memendekkan.",
          "SALAH: おおきく する berarti membesarkan.",
          "SALAH: おもく する berarti memberatkan."
        ]
      },
      {
        id: "kq-17-2",
        prompt: "Dalam istilah salon Jepang, bagian poni/rambut depan disebut...",
        promptRomaji: "Bangs/front hair -> ?",
        speakText: "まえがみは めが かくれない ぐらいで いい？",
        options: [
          { jp: "まえがみ", romaji: "Maegami" },
          { jp: "うしろ", romaji: "Ushiro" },
          { jp: "よこ", romaji: "Yoko" },
          { jp: "つめ", romaji: "Tsume" }
        ],
        answer: 0,
        quickAnswer: "まえ (depan) + かみ (rambut) → まえがみ (poni/rambut depan).",
        explain: "Untuk sisi kanan-kiri kepala sebut 「よこ」, sedangkan tengkuk belakang sebut 「うしろ」.",
        optionExplains: [
          "BENAR: まえがみ berarti bagian poni depan.",
          "SALAH: うしろ berarti bagian belakang.",
          "SALAH: よこ berarti bagian samping kanan/kiri.",
          "SALAH: つめ berarti kuku."
        ]
      },
      {
        id: "kq-17-3",
        prompt: "Ekspresi alami saat puas merasa segar sesudah potong rambut adalah...",
        promptRomaji: "Feel refreshed -> ?",
        speakText: "わあ、さっぱりした！",
        options: [
          { jp: "おなかが すいた！", romaji: "Onaka ga suita!" },
          { jp: "ねむくなった！", romaji: "Nemukunatta!" },
          { jp: "さっぱりした！", romaji: "Sappari shita!" },
          { jp: "こわくなった！", romaji: "Kowakunatta!" }
        ],
        answer: 2,
        quickAnswer: "さっぱりした = terasa bersih, segar, dan enteng (cocok setelah potong rambut atau mandi).",
        explain: "Juga sering diucapkan ketika selesai mencuci muka atau makan makanan yang rasanya segar tidak berminyak.",
        optionExplains: [
          "SALAH: Artinya 'perutku lapar'.",
          "SALAH: Artinya 'jadi mengantuk'.",
          "BENAR: さっぱりした berarti segar dan ringan.",
          "SALAH: Artinya 'jadi takut'."
        ]
      }
    ]
  },
  {
    id: "kasual-18",
    no: 18,
    category: "Supermarket & Diskon",
    title: "スーパー・わりびき — Belanja Malam & Cari Stiker Setengah Harga",
    scene: "Sepulang kerja malam, kamu dan temanmu berbelanja di supermarket dan berburu stiker diskon bento serta bahan masak.",
    levelNote: "Supermarket Jepang biasanya mulai menempel stiker diskon 20% (2割引[わりび]き) sampai 50% (半額[はんがく]) untuk bento/roti pada jam 7–9 malam.",
    roles: [
      { id: "risa", name: "りさ", label: "Risa · Teman Belanja", avatar: "🛒", gender: "female", tempo: "lincah" },
      { id: "dika", name: "ディカ", label: "Dika · Pembeli", avatar: "🏷️", gender: "male", tempo: "normal" }
    ],
    lines: [
      {
        speakerId: "dika",
        speaker: "ディカ",
        gender: "male",
        jp: "りさ、きょうの ばんごはん、スーパーで なにか つくる材料[ざいりょう] かおうか。",
        romaji: "Risa, kyou no bangohan, suupaa de nanika tsukuru zairyou kaou ka.",
        id: "Risa, makan malam hari ini kita beli bahan buat masak sesuatu di supermarket yuk?",
        politeJp: "りささん、きょうの ばんごはんの ざいりょうを スーパーで かいましょうか。",
        note: "かおうか = bentuk ajakan santai (~ようか, Bab 31 dasar/N5 akhir)."
      },
      {
        speakerId: "risa",
        speaker: "りさ",
        gender: "female",
        jp: "いいね！いま 8時[じ]すぎだから、おべんとうが はんがくに なってるかもよ！",
        romaji: "Ii ne! Ima hachiji sugi dakara, obentou ga hangaku ni natteru kamo yo!",
        id: "Boleh! Sekarang udah lewat jam 8 malam, bento-bento mungkin udah kena diskon setengah harga lho!",
        politeJp: "いいですね。8じすぎですから、おべんとうが はんがくに なっているかも しれません。",
        note: "はんがく (半額[はんがく]) = setengah harga (50% OFF)."
      },
      {
        speakerId: "dika",
        speaker: "ディカ",
        gender: "male",
        jp: "ほんとだ！こっちの やきざかな、3わりびきの シールが はってある！",
        romaji: "Honto da! Kocchi no yakizakana, sanwaribiki no shiiru ga hatte aru!",
        id: "Beneran! Ikan bakar yang sebelah sini ada tempelan stiker diskon 30% nih!",
        politeJp: "ほんとうですね。こちらの やきざかなには 3わりびきの シールが はって あります。",
        note: "○わりびき (○割引[わりび]き) artinya diskon kelipatan 10%: 2わりびき = 20%, 3わりびき = 30%."
      },
      {
        speakerId: "risa",
        speaker: "りさ",
        gender: "female",
        jp: "あと しょうゆと たまごは どこに あるかな。あっちの たなを みてみよう。",
        romaji: "Ato shouyu to tamago wa doko ni aru ka na. Acchi no tana o mite miyou.",
        id: "Terus kecap asin sama telur ada di mana ya? Coba kita lihat rak sebelah sana yuk.",
        politeJp: "しょうゆと たまごは どちらに ありますか。あちらの たなを みて みましょう。",
        note: "たな = rak barang di toko/supermarket."
      },
      {
        speakerId: "dika",
        speaker: "ディカ",
        gender: "male",
        jp: "エコバッグ もってきたから、レジぶくろは いらないね。セルフレジに いこう。",
        romaji: "Ekobaggu motte kita kara, rejibukuro wa iranai ne. Serufureji ni ikou.",
        id: "Kita udah bawa tas belanja sendiri, jadi enggak butuh kantong plastik kasir ya. Yuk ke kasir mandiri.",
        politeJp: "エコバッグを もって きましたので、レジぶくろは けっこうです。",
        note: "セルフレジ = kasir scan sendiri (self-checkout) yang sangat umum di supermarket Jepang."
      },
      {
        speakerId: "risa",
        speaker: "りさ",
        gender: "female",
        jp: "うん！ポイントカード スキャンするのも わすれないでね。",
        romaji: "Un! Pointo kaado sukyan suru no mo wasurenaide ne.",
        id: "Oke! Jangan lupa scan kartu poinnya juga ya.",
        politeJp: "はい、ポイントカードの スキャンも おわすれなく。",
        note: "Saat di kasir, cek layar atau suara mesin apakah pembayaran sudah selesai sebelum mengambil struk."
      }
    ],
    tips: [
      "Hati-hati perbedaan stiker diskon: 「半額[はんがく]」 = diskon 50%, sedangkan 「2割引[わりび]き」 = diskon 20% (BUKAN 2% — 1 割[わり] = 10%).",
      "Untuk mengecek kehalalan bumbu seperti しょうゆ (kecap asin) atau みりん, baca daftar bahan baku (原材料[げんざいりょう]) dan cari tulisan アルコール/酒精[しゅせい] atau 豚[ぶた]."
    ],
    quiz: [
      {
        id: "kq-18-1",
        prompt: "Jika pada kotak bento ditempel stiker 「はんがく (半額[はんがく])」, artinya...",
        promptRomaji: "Hangaku = ?",
        speakText: "おべんとうが はんがくに なってるよ。",
        options: [
          { jp: "Gratis tidak perlu bayar", romaji: "Gratis" },
          { jp: "Diskon setengah harga (50% OFF)", romaji: "Setengah harga 50%" },
          { jp: "Harganya naik dua kali lipat", romaji: "Naik 2x lipat" },
          { jp: "Diskon hanya 5% saja", romaji: "Diskon 5%" }
        ],
        answer: 1,
        quickAnswer: "はんがく (半額[はんがく]) = setengah harga (50% dari harga tertera).",
        explain: "Stiker paling dicari anak kos & pekerja di supermarket Jepang menjelang tutup!",
        optionExplains: [
          "SALAH: Gratis adalah むりょう / ただ.",
          "BENAR: はんがく berarti 50% OFF.",
          "SALAH: Bukan naik harga.",
          "SALAH: Diskon 5% adalah 5パーセントオフ."
        ]
      },
      {
        id: "kq-18-2",
        prompt: "Berapa besar diskon jika tertulis 「3わりびき (3割引[わりび]き)」?",
        promptRomaji: "3-waribiki = ?",
        speakText: "3わりびきの シールが はってある！",
        options: [
          { jp: "30% OFF", romaji: "30 persen" },
          { jp: "3% OFF", romaji: "3 persen" },
          { jp: "3 yen potongan", romaji: "3 yen" },
          { jp: "70% OFF", romaji: "70 persen" }
        ],
        answer: 0,
        quickAnswer: "1 わり (割[わり]) = 10%, sehingga 3わりびき berarti diskon 30%.",
        explain: "Jangan salah kira 2わりびき itu 2% — sistem tradisional Jepang 割[わり] memakai basis puluhan persen.",
        optionExplains: [
          "BENAR: 3 × 10% = 30% diskon.",
          "SALAH: 3% adalah 3パーセント引[び]き.",
          "SALAH: 3 yen adalah 3円引[えんび]き.",
          "SALAH: 70% OFF adalah 7わりびき."
        ]
      },
      {
        id: "kq-18-3",
        prompt: "Apa istilah kasir scan barang sendiri di supermarket Jepang?",
        promptRomaji: "Self-checkout -> ?",
        speakText: "セルフレジに いこう。",
        options: [
          { jp: "エコバッグ", romaji: "Ekobaggu" },
          { jp: "ポイントカード", romaji: "Pointo kaado" },
          { jp: "セルフレジ", romaji: "Serufureji" },
          { jp: "レシート", romaji: "Reshiito" }
        ],
        answer: 2,
        quickAnswer: "セルフレジ (Self-register) = kasir mandiri scan & bayar sendiri.",
        explain: "Selain itu ada セミセルフレジ, di mana kasir memindai barang lalu pembeli membayar di mesin terpisah.",
        optionExplains: [
          "SALAH: エコバッグ adalah tas belanja pakai ulang.",
          "SALAH: ポイントカード adalah kartu member poin.",
          "BENAR: セルフレジ adalah mesin kasir scan mandiri.",
          "SALAH: レシート adalah struk kertas bukti bayar."
        ]
      }
    ]
  },
  {
    id: "kasual-19",
    no: 19,
    category: "Izin Sakit & Kerja",
    title: "たいちょうふりょう・けっきん — Chat & Telepon Izin Sakit Shift",
    scene: "Pagi-pagi badanmu panas 38°C tidak kuat masuk shift. Kamu berdiskusi dengan teman sekamar lalu mengabari senior (せんぱい) secara sopan.",
    levelNote: "Di Jepang, terlambat atau izin sakit kerja (欠勤[けっきん]) WAJIB dikabari sebelum jam kerja dimulai via telepon langsung, bukan sekadar chat diam-diam.",
    roles: [
      { id: "dika", name: "ディカ", label: "Dika · Pekerja", avatar: "🤒", gender: "male", tempo: "tenang" },
      { id: "kenta", name: "けんた", label: "Kenta · Senpai Shift", avatar: "👷", gender: "male", tempo: "normal" }
    ],
    lines: [
      {
        speakerId: "dika",
        speaker: "ディカ",
        gender: "male",
        jp: "けんたさん、おはようございます。朝[あさ]から ねつが 38度[ど] あって、きょう やすませて いただけませんか。",
        romaji: "Kenta-san, ohayou gozaimasu. Asa kara netsu ga sanjuuhachido atte, kyou yasumasete itadakemasen ka.",
        id: "Mas Kenta, selamat pagi. Sejak pagi saya demam 38 derajat, bolehkah saya izin libur hari ini?",
        politeJp: "おつかれさまです。けさ 38どの ねつが あり、ほんじつ おやすみを いただきたいです。",
        note: "Ke atasan atau senior kerja tetap wajib memakai bahasa sopan です/ます."
      },
      {
        speakerId: "kenta",
        speaker: "けんた",
        gender: "male",
        jp: "えっ、38度[ど]！？それは だいじょうぶ？むり しないで ゆっくり やすんでね。",
        romaji: "E, sanjuuhachido!? Sore wa daijoubu? Muri shinaide yukkuri yasunde ne.",
        id: "Hah, 38 derajat!? Kamu enggak apa-apa? Jangan dipaksain, istirahat pelan-pelan ya.",
        politeJp: "それは たいへんですね。むりを しないで、しっかり やすんで ください。",
        note: "むり しないで = jangan memaksakan diri (ungkapan perhatian umum di Jepang)."
      },
      {
        speakerId: "dika",
        speaker: "ディカ",
        gender: "male",
        jp: "すみません、みんなに めいわくを かけて しまって… きょうの シフト、だれかに かわって もらえますか。",
        romaji: "Sumimasen, minna ni meiwaku o kakete shimatte... Kyou no shifuto, dareka ni kawatte moraemasu ka.",
        id: "Maaf ya jadi merepotkan semuanya… Shift hari ini bisa minta digantikan seseorang enggak ya?",
        politeJp: "ごめいわくを おかけして もうしわけ ありません。かわりは どう いたしましょうか。",
        note: "めいわくを かける = merepotkan/menyusahkan orang lain (kalimat etika wajib saat izin)."
      },
      {
        speakerId: "kenta",
        speaker: "けんた",
        gender: "male",
        jp: "その へんは おれが てんちょうに れんらくしとくから、しんぱい しなくて いいよ。",
        romaji: "Sono hen wa ore ga tenchou ni renraku shitoku kara, shinpai shinakute ii yo.",
        id: "Soal itu nanti aku yang kabari manajer toko dulu, jadi enggak usah khawatir ya.",
        politeJp: "てんちょうには わたしが れんらくして おきますので、しんぱい なさらないで ください。",
        note: "～しとく adalah singkatan kasual dari ～して おく (menyiapkan lebih dulu)."
      },
      {
        speakerId: "dika",
        speaker: "ディカ",
        gender: "male",
        jp: "ほんとうに 助[たす]かります。これから びょういんへ いって、また けっかを れんらくします。",
        romaji: "Hontou ni tasukarimasu. Kore kara byouin e itte, mata kekka o renraku shimasu.",
        id: "Benar-benar terbantu sekali. Habis ini saya ke rumah sakit, nanti hasilnya saya kabari lagi.",
        politeJp: "ありがとうございます。これから じゅしんして、あとで ごほうこく いたします。",
        note: "たすかります = sangat tertolong (sopan & hangat dipakai di lingkungan kerja)."
      },
      {
        speakerId: "kenta",
        speaker: "けんた",
        gender: "male",
        jp: "うん、わかった！おだいじに ね。よくなったら また れんらくして。",
        romaji: "Un, wakatta! Odaijini ne. Yokunattara mata renraku shite.",
        id: "Oke, sip! Cepat sembuh ya (Odaijini). Kalau sudah baikan kabari lagi ya.",
        politeJp: "はい、承知[しょうち]しました。どうぞ おだいじに なさって ください。",
        note: "おだいじに = semoga lekas sembuh (khusus untuk orang yang sedang sakit/terluka)."
      }
    ],
    tips: [
      "Aturan emas kerja di Jepang (報連相[ほうれんそう]): telepon minimal 1–2 jam sebelum shift jika sakit, sampaikan permohonan maaf sudah merepotkan (ごめいわくを おかけします), lalu kabari hasil periksa dokter.",
      "Kata 「おだいじに」 hanya dipakai untuk orang sakit — jangan gunakan untuk orang yang akan berangkat kerja atau liburan."
    ],
    quiz: [
      {
        id: "kq-19-1",
        prompt: "Apa arti frasa perhatian 「おだいじに」 saat teman/rekanmu sedang sakit?",
        promptRomaji: "Odaijini = ?",
        speakText: "むり しないで やすんでね。おだいじに。",
        options: [
          { jp: "Selamat jalan hati-hati", romaji: "Selamat jalan" },
          { jp: "Semoga lekas sembuh / jaga kesehatan", romaji: "Semoga lekas sembuh" },
          { jp: "Selamat makan", romaji: "Selamat makan" },
          { jp: "Selamat ulang tahun", romaji: "Selamat ulang tahun" }
        ],
        answer: 1,
        quickAnswer: "おだいじに (お大事[だいじ]に) = ucapan semoga lekas sembuh untuk orang sakit.",
        explain: "Diucapkan dokter, apoteker, teman, dan atasan ketika kita berpamitan saat sedang kurang sehat.",
        optionExplains: [
          "SALAH: Selamat jalan adalah いってらっしゃい.",
          "BENAR: おだいじに artinya jaga kesehatan / semoga cepat sembuh.",
          "SALAH: Selamat makan adalah いただきます.",
          "SALAH: Ulang tahun adalah たんじょうび おめでとう."
        ]
      },
      {
        id: "kq-19-2",
        prompt: "Dalam percakapan kasual, bentuk 「れんらくしとく」 berasal dari ungkapan apa?",
        promptRomaji: "Renraku shitoku = ?",
        speakText: "てんちょうに れんらくしとくから。",
        options: [
          { jp: "れんらくして おく (menghubungi lebih dulu / bersiap)", romaji: "Renraku shite oku" },
          { jp: "れんらくしたくない (tidak mau menghubungi)", romaji: "Shitakunai" },
          { jp: "れんらくできない (tidak bisa menghubungi)", romaji: "Dekinai" },
          { jp: "れんらくをやめる (berhenti menghubungi)", romaji: "Yameru" }
        ],
        answer: 0,
        quickAnswer: "～て おく dalam lisan kasual Jepang dipendekkan menjadi ～とく (しとく = しておく).",
        explain: "Sama seperti ～て いく → ～てく dan ～て しまう → ～ちゃう.",
        optionExplains: [
          "BENAR: しとく adalah bentuk pendek lisan dari して おく.",
          "SALAH: Bentuk keinginan negatif adalah したくない.",
          "SALAH: Bukan bentuk tidak mampu.",
          "SALAH: Bukan berarti berhenti."
        ]
      },
      {
        id: "kq-19-3",
        prompt: "Ungkapan sopan yang tepat saat berterima kasih karena rekan membantumu menggantikan urusan shift adalah...",
        promptRomaji: "Really helpful -> ?",
        speakText: "ほんとうに たすかります。",
        options: [
          { jp: "ほんとうに おいしいです。", romaji: "Hontou ni oishii desu." },
          { jp: "ほんとうに ねむいです。", romaji: "Hontou ni nemui desu." },
          { jp: "ほんとうに たすかります。", romaji: "Hontou ni tasukarimasu." },
          { jp: "ほんとうに さむいです。", romaji: "Hontou ni samui desu." }
        ],
        answer: 2,
        quickAnswer: "たすかります (助[たす]かります) = 'Sangat membantu / menolong sekali', lebih alami daripada ありがとう biasa di tempat kerja.",
        explain: "Diucapkan ketika seseorang mengambil alih pekerjaan atau membantu di situasi sulit.",
        optionExplains: [
          "SALAH: Artinya 'enak sekali'.",
          "SALAH: Artinya 'mengantuk sekali'.",
          "BENAR: Artinya 'sangat tertolong/terbantu'.",
          "SALAH: Artinya 'dingin sekali'."
        ]
      }
    ]
  },
  {
    id: "kasual-20",
    no: 20,
    category: "Darurat & Jalan",
    title: "きんきゅう・みちあんない — Tersesat & Baterai HP Habis di Jalan",
    scene: "Baterai ponselmu habis saat mencari jalan pulang ke stasiun terdekat, sehingga kamu meminta bantuan orang di sekitar.",
    levelNote: "Walau sedang panik, buka sapaan ke orang asing di jalan dengan 「すみません、ちょっと よろしいですか」 agar langsung mendapat respons ramah.",
    roles: [
      { id: "dika", name: "ディカ", label: "Dika · Tersesat", avatar: "📍", gender: "male", tempo: "normal" },
      { id: "risa", name: "りさ", label: "Risa · Warga Lokal", avatar: "🧭", gender: "female", tempo: "tenang" }
    ],
    lines: [
      {
        speakerId: "dika",
        speaker: "ディカ",
        gender: "male",
        jp: "すみません！ちょっと たすけて ほしいんですが、スマホの でんちが きれてしまって…",
        romaji: "Sumimasen! Chotto tasukete hoshii n desu ga, sumaho no denchi ga kirete shimatte...",
        id: "Permisi! Tolong bantu sebentar ya, baterai HP saya kebetulan habis total…",
        politeJp: "すみませんが、すこし おうかがい しても よろしいでしょうか。けいたいの じゅうでんが きれまして。",
        note: "でんちが きれる / じゅうでんが きれる = baterai habis total."
      },
      {
        speakerId: "risa",
        speaker: "りさ",
        gender: "female",
        jp: "あら、それは こまったね！どこへ いきたいの？",
        romaji: "Ara, sore wa komatta ne! Doko e ikitai no?",
        id: "Wah, repot juga ya! Kamu mau pergi ke mana?",
        politeJp: "それは おこまりですね。どちらへ いきたいですか。",
        note: "こまった / おこまり = kesusahan/kebingungan menghadapi masalah."
      },
      {
        speakerId: "dika",
        speaker: "ディカ",
        gender: "male",
        jp: "いちばん ちかい えきまで いきたいんです。ここから あるいて いけますか。",
        romaji: "Ichiban chikai eki made ikitai n desu. Koko kara aruite ikemasu ka.",
        id: "Saya mau ke stasiun paling dekat. Dari sini bisa jalan kaki enggak ya?",
        politeJp: "もよりの えきまで いきたいのですが、とほで いけますか。",
        note: "いちばん ちかい えき = stasiun terdekat (di berita/rambu juga disebut もよりえき)."
      },
      {
        speakerId: "risa",
        speaker: "りさ",
        gender: "female",
        jp: "うん、いけるよ！この みちを まっすぐ いって、ふたつめの しんごうを みぎに まがってね。",
        romaji: "Un, ikeru yo! Kono michi o massugu itte, futatsume no shingou o migi ni magatte ne.",
        id: "Bisa dong! Jalan lurus terus di jalan ini, lalu di lampu merah kedua belok kanan ya.",
        politeJp: "はい、いけますよ。まっすぐ いって、ふたつめの しんごうを みぎへ まがって ください。",
        note: "しんごう (信号[しんごう]) = lampu lalu lintas; ふたつめ = yang kedua."
      },
      {
        speakerId: "dika",
        speaker: "ディカ",
        gender: "male",
        jp: "しんごうを みぎですね。えきまで だいたい 何分[なんぷん]ぐらい かかりますか。",
        romaji: "Shingou o migi desu ne. Eki made daitai nanpun gurai kakarimasu ka.",
        id: "Di lampu merah belok kanan ya. Sampai stasiun kira-kira makan waktu berapa menit?",
        politeJp: "ふたつめの しんごうを みぎですね。あるいて 何[なん]ぷんぐらい でしょうか。",
        note: "Ulangi arah penting (「しんごうを みぎですね」) untuk memastikan kamu tidak salah dengar."
      },
      {
        speakerId: "risa",
        speaker: "りさ",
        gender: "female",
        jp: "あるいて 5分[ふん]ぐらいだよ。コンビニに じゅうでんきも うってるから きを つけて ね！",
        romaji: "Aruite gofun gurai da yo. Konbini ni juudenki mo utteru kara ki o tsukete ne!",
        id: "Jalan kaki sekitar 5 menit kok. Di konbini juga dijual charger/sewa powerbank, hati-hati ya!",
        politeJp: "とほ 5ふんほどです。お気[き]を つけて おかえり ください。",
        note: "Di hampir semua konbini Jepang ada layanan sewa powerbank portabel (ChargeSPOT) maupun kabel charger."
      }
    ],
    tips: [
      "Hafalkan 4 penunjuk arah wajib: まっすぐ (lurus), みぎ (kanan), ひだり (kiri), dan しんごう (lampu lalu lintas) atau かど (sudut/belokan).",
      "Untuk kondisi darurat medis/kebakaran hubungi **119**, sedangkan kecelakaan/kriminal/polisi hubungi **110** (gratis dari telepon umum)."
    ],
    quiz: [
      {
        id: "kq-20-1",
        prompt: "Apa arti kendala yang disampaikan Dika 「スマホの でんちが きれてしまって…」?",
        promptRomaji: "Denchi ga kireta = ?",
        speakText: "スマホの でんちが きれてしまって。",
        options: [
          { jp: "Layar HP-nya retak jatuh", romaji: "Layar retak" },
          { jp: "HP-nya tertinggal di kamar", romaji: "HP tertinggal" },
          { jp: "Baterai HP-nya habis total", romaji: "Baterai HP habis" },
          { jp: "Pulsa paket datanya mahal", romaji: "Paket data mahal" }
        ],
        answer: 2,
        quickAnswer: "でんちが きれる (atau じゅうでんが きれる) = baterai habis daya.",
        explain: "Kata きれる juga dipakai untuk barang yang masa/isinya habis seperti karcis habis waktu atau baterai jam mati.",
        optionExplains: [
          "SALAH: Layar retak/pecah adalah がめんが われた.",
          "SALAH: Tertinggal di kamar adalah わすれて きた.",
          "BENAR: でんちが きれる berarti baterai habis.",
          "SALAH: Tidak membicarakan harga paket data."
        ]
      },
      {
        id: "kq-20-2",
        prompt: "Petunjuk jalan 「ふたつめの しんごうを みぎに まがって」 artinya...",
        promptRomaji: "Futatsume no shingou o migi -> ?",
        speakText: "ふたつめの しんごうを みぎに まがってね。",
        options: [
          { jp: "Di lampu merah kedua belok kanan", romaji: "Lampu merah kedua belok kanan" },
          { jp: "Di lampu merah pertama belok kiri", romaji: "Lampu merah pertama belok kiri" },
          { jp: "Terus jalan lurus melewati jembatan", romaji: "Lurus lewat jembatan" },
          { jp: "Naik taksi di depan lampu merah", romaji: "Naik taksi" }
        ],
        answer: 0,
        quickAnswer: "ふたつめ = kedua; しんごう = lampu lalu lintas; みぎに まがる = belok kanan.",
        explain: "Bilangan urutan penunjuk jalan: ひとつめ (ke-1), ふたつめ (ke-2), みっつめ (ke-3).",
        optionExplains: [
          "BENAR: Lampu lalu lintas ke-2 belok ke kanan.",
          "SALAH: Salah urutan (ke-2, bukan ke-1) dan salah arah (kanan, bukan kiri).",
          "SALAH: Tidak menyebut jembatan (はし).",
          "SALAH: Tidak menyuruh naik taksi."
        ]
      },
      {
        id: "kq-20-3",
        prompt: "Jika menghadapi kondisi darurat polisi vs ambulans/pemadam di Jepang, nomor panggilan daruratnya adalah...",
        promptRomaji: "Emergency numbers -> ?",
        speakText: "きんきゅうの ときは 110ばんか 119ばんです。",
        options: [
          { jp: "Polisi 911 · Ambulans 112", romaji: "911 / 112" },
          { jp: "Polisi 110 · Ambulans/Pemadam 119", romaji: "110 / 119" },
          { jp: "Polisi 119 · Ambulans 110", romaji: "119 / 110" },
          { jp: "Semua darurat pakai 100", romaji: "100" }
        ],
        answer: 1,
        quickAnswer: "110 (ひゃくとおばん) = Polisi; 119 (ひゃくじゅうきゅうばん) = Ambulans & Pemadam Kebakaran.",
        explain: "Jangan tertukar antara 110 dan 119! Keduanya bisa ditelepon gratis dari kotak telepon umum meski tanpa koin.",
        optionExplains: [
          "SALAH: 911 dan 112 bukan nomor darurat Jepang.",
          "BENAR: 110 untuk Polisi, 119 untuk Ambulans/Pemadam Kebakaran.",
          "SALAH: Nomornya terbalik.",
          "SALAH: 100 bukan nomor darurat."
        ]
      }
    ]
  }
];

/* Kuis Pemahaman Kaiwa Buku (Bab 1–25)
 * Terhubung langsung dengan isi dialog window.MNN_KAIWA[1..25].
 */
window.MNN_KAIWA_BOOK_QUIZ = {
  "1": [
    {
      id: "kb-01-1",
      prompt: "Di Kaiwa Bab 1, bagaimana Sato menanyakan siapa tamu baru di samping Yamada secara sopan?",
      promptRomaji: "Sato-san no shitsumon",
      speakText: "山田[やまだ]さん、こちらは どなたですか。",
      options: [
        { jp: "こちらは どなたですか。", romaji: "Kochira wa donata desu ka." },
        { jp: "あいつは だれ？", romaji: "Aitsu wa dare?" },
        { jp: "わたしは マイクです。", romaji: "Watashi wa Maiku desu." },
        { jp: "どちらへ いきますか。", romaji: "Dochira e ikimasu ka." }
      ],
      answer: 0,
      quickAnswer: "こちらは (beliau ini) dan どなた (siapa - sopan) dipakai saat memperkenalkan orang dewasa di kantor.",
      explain: "Di Bab 1, Sato memakai bentuk hormat こちら dan どなた alih-alih このひと dan だれ.",
      optionExplains: [
        "BENAR: Ungkapan hormat yang diucapkan Sato kepada Yamada.",
        "SALAH: Bahasa sangat kasar.",
        "SALAH: Kalimat ini diucapkan Miller untuk mengenalkan diri sendiri.",
        "SALAH: Menanyakan arah pergi, bukan identitas orang."
      ]
    },
    {
      id: "kb-01-2",
      prompt: "Frasa penutup yang diucapkan Miller setelah memperkenalkan nama dan asalnya adalah...",
      promptRomaji: "Saigo no aisatsu",
      speakText: "どうぞ よろしく おねがいします。",
      options: [
        { jp: "どうぞ よろしく おねがいします。", romaji: "Douzo yoroshiku onegaishimasu." },
        { jp: "ごめん ください。", romaji: "Gomen kudasai." },
        { jp: "おげんきですか。", romaji: "Ogenki desu ka." },
        { jp: "いくらですか。", romaji: "Ikura desu ka." }
      ],
      answer: 0,
      quickAnswer: "「どうぞ よろしく おねがいします」 selalu menutup perkenalan pertama.",
      explain: "Diucapkan sambil membungkuk ringan setelah menyebutkan asal negara.",
      optionExplains: [
        "BENAR: Kalimat penutup wajib perkenalan.",
        "SALAH: Salam saat bertamu di pintu rumah orang (Bab 2/7).",
        "SALAH: Menanyakan kabar.",
        "SALAH: Menanyakan harga."
      ]
    }
  ],
  "2": [
    {
      id: "kb-02-1",
      prompt: "Saat Santos pindah ke kamar 408 dan bertamu ke tetangga Yamada (Bab 2), salam bertetangga apa yang ia ucapkan?",
      promptRomaji: "Tonari no hito e no aisatsu",
      speakText: "これから おせわに なります。",
      options: [
        { jp: "これから おせわに なります。", romaji: "Korekara osewa ni narimasu." },
        { jp: "さようなら、また らいねん。", romaji: "Sayounara, mata rainen." },
        { jp: "おなかが すきました。", romaji: "Onaka ga sukimashita." },
        { jp: "トイレは どこですか。", romaji: "Toire wa doko desu ka." }
      ],
      answer: 0,
      quickAnswer: "「これから おせわに なります」 diucapkan saat baru pindah/masuk lingkungan baru.",
      explain: "Artinya 'mulai sekarang saya akan banyak merepotkan/dibantu Anda'.",
      optionExplains: [
        "BENAR: Ungkapan khas bertetangga baru di Bab 2.",
        "SALAH: Salam perpisahan tahun depan.",
        "SALAH: Mengatakan lapar tidak cocok.",
        "SALAH: Bukan salam bertetangga."
      ]
    },
    {
      id: "kb-02-2",
      prompt: "Saat Yamada mempersilakan Santos masuk ke rumah, ia mengucapkan...",
      promptRomaji: "Please come in",
      speakText: "どうぞ おはいり ください。",
      options: [
        { jp: "どうぞ おはいり ください。", romaji: "Douzo ohairi kudasai." },
        { jp: "どうぞ おかえり ください。", romaji: "Douzo okaeri kudasai." },
        { jp: "どうぞ のらないで。", romaji: "Douzo noranaide." },
        { jp: "いいえ、けっこうです。", romaji: "Iie, kekkou desu." }
      ],
      answer: 0,
      quickAnswer: "おはいり ください = silakan masuk.",
      explain: "Yamada membalas salam dengan ramah lalu mempersilakan masuk.",
      optionExplains: [
        "BENAR: Bentuk sopan mempersilakan masuk ke dalam rumah.",
        "SALAH: Berarti silakan pulang.",
        "SALAH: Berarti jangan naik.",
        "SALAH: Penolakan."
      ]
    }
  ],
  "3": [
    {
      id: "kb-03-1",
      prompt: "Di departemen store (Bab 3), apa yang ditanyakan Maria kepada pramuniaga pertama?",
      promptRomaji: "Maria-san no shitsumon",
      speakText: "すみません。ワインうりばは どこですか。",
      options: [
        { jp: "ワインうりばは どこですか。", romaji: "Wain uriba wa doko desu ka." },
        { jp: "ここは トイレですか。", romaji: "Koko wa toire desu ka." },
        { jp: "ワインは ありませんか。", romaji: "Wain wa arimasen ka." },
        { jp: "ぎんこうは なんじまでですか。", romaji: "Ginkou wa nanji made desu ka." }
      ],
      answer: 0,
      quickAnswer: "[Barang] + うりばは どこですか untuk menanyakan lokasi konter di mal.",
      explain: "Pramuniaga lalu menjawab konter wine ada di 「ちか 1かい」 (basement 1).",
      optionExplains: [
        "BENAR: Kalimat persis Maria di Kaiwa Bab 3.",
        "SALAH: Menanyakan toilet.",
        "SALAH: Tidak menanyakan stok.",
        "SALAH: Menanyakan jam bank."
      ]
    },
    {
      id: "kb-03-2",
      prompt: "Ungkapan apa yang dipakai Maria ketika menunjuk barang yang dipilih untuk dibeli?",
      promptRomaji: "Please give me this",
      speakText: "じゃあ、これを ください。",
      options: [
        { jp: "これを ください。", romaji: "Kore o kudasai." },
        { jp: "これを あげます。", romaji: "Kore o agemasu." },
        { jp: "これを かします。", romaji: "Kore o kashimasu." },
        { jp: "これじゃ ありません。", romaji: "Kore ja arimasen." }
      ],
      answer: 0,
      quickAnswer: "これを ください = tolong beri saya yang ini (kalimat membeli barang).",
      explain: "Ini juga menjadi judul Kaiwa Bab 3.",
      optionExplains: [
        "BENAR: Kalimat inti membeli barang di Bab 3.",
        "SALAH: あげます berarti saya yang memberi ke orang lain.",
        "SALAH: かします berarti meminjamkan.",
        "SALAH: Berarti bukan yang ini."
      ]
    }
  ]
};

/* Pastikan Bab 4–25 juga memiliki pertanyaan kuis dialog kontekstual berbasis window.MNN_KAIWA */
(function seedRemainingBookQuizzes() {
  if (!window.MNN_KAIWA || !window.MNN_KAIWA_BOOK_QUIZ) return;
  for (let b = 4; b <= 25; b++) {
    if (Array.isArray(window.MNN_KAIWA_BOOK_QUIZ[b]) && window.MNN_KAIWA_BOOK_QUIZ[b].length > 0) continue;
    const k = window.MNN_KAIWA[b];
    if (!k || !Array.isArray(k.lines) || k.lines.length < 4) continue;
    const quizList = [];
    const pickIndices = [1, Math.min(3, k.lines.length - 1)];
    pickIndices.forEach((idx, qNum) => {
      const targetLine = k.lines[idx];
      const distractors = k.lines.filter((_, i) => i !== idx).slice(0, 3);
      if (!targetLine || distractors.length < 3) return;
      const options = [
        { jp: targetLine.jp, romaji: targetLine.romaji },
        ...distractors.map((d) => ({ jp: d.jp, romaji: d.romaji }))
      ];
      quizList.push({
        id: `kb-${String(b).padStart(2, "0")}-${qNum + 1}`,
        prompt: `Pada dialog Bab ${b}, kalimat mana yang diucapkan ${targetLine.speaker} dengan arti: "${targetLine.id}"?`,
        promptRomaji: `${targetLine.speaker} (${targetLine.romaji})`,
        speakText: targetLine.jp,
        options,
        answer: 0,
        quickAnswer: `Arti "${targetLine.id}" sesuai dengan baris dialog: ${targetLine.jp}`,
        explain: targetLine.note || `Kalimat ini diucapkan oleh ${targetLine.speaker} pada dialog Bab ${b}.`,
        optionExplains: [
          `BENAR: Kalimat ini artinya "${targetLine.id}".`,
          `SALAH: Kalimat ini artinya "${distractors[0].id}".`,
          `SALAH: Kalimat ini artinya "${distractors[1].id}".`,
          `SALAH: Kalimat ini artinya "${distractors[2].id}".`
        ]
      });
    });
    if (quizList.length > 0) {
      window.MNN_KAIWA_BOOK_QUIZ[String(b)] = quizList;
    }
  }
})();
