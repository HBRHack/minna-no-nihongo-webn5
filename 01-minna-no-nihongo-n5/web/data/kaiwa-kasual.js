/* Kaiwa Kasual (Luar Minna no Nihongo) + Bank Kuis Pemahaman Kaiwa Buku & Kasual
 * - window.MNN_KAIWA_CASUAL: 10 skenario percakapan sehari-hari di Jepang (teman, konbini, stasiun, restoran, chat, kerja, dll)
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
        explain: "Di percakapan kasual, 食べましたか berubah ke bentuk -Ta kasual 「もう たべた？」 tanpa akhiran か.",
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
        quickAnswer: "はやばん (早番) = shift pagi; lawannya おそばん (遅番) = shift siang/malam.",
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
      "しちゃく (試着) = mencoba baju di fitting room (しちゃくしつ)."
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
        quickAnswer: "よてい (予定) = rencana/jadwal kegiatan.",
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
        quickAnswer: "ようじ (用事) = urusan pribadi; cara sopan menolak tanpa perlu merinci hal pribadi.",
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
