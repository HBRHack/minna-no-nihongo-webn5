/* Irodori A1 — Bank Uji Can-do Gelombang 1 (Bab 1–6 / Can-do 01–25) */
(function () {
  "use strict";
  const tests = {
    "01": {
      candoNo: "01",
      lesson: 1,
      items: [
        {
          id: "c01-a",
          type: "type-answer",
          instruction: "Tulis salam yang tepat dalam bahasa Jepang.",
          scenario: "Pukul 08.30 pagi kamu baru masuk ruang kerja dan bertemu manajer.",
          prompt: "Ucapkan salam pagi dengan sopan kepada manajer.",
          accepted: ["おはようございます", "おはようございます。", "おはようございます！"],
          answer: "おはようございます",
          answerRomaji: "Ohayou gozaimasu",
          explain: "Kepada manajer gunakan bentuk sopan おはようございます. Bentuk pendek おはよう hanya untuk teman akrab atau keluarga."
        },
        {
          id: "c01-b",
          type: "audio-choice",
          instruction: "Dengarkan sapaan berikut, lalu pilih sapaan yang kamu dengar.",
          scenario: "Pukul 20.00 kamu bertemu rekan kerja di depan lift kantor.",
          audio: "こんばんは",
          options: ["おはようございます", "こんにちは", "こんばんは", "おやすみなさい"],
          optionRomajis: ["Ohayou gozaimasu", "Konnichiwa", "Konbanwa", "Oyasuminasai"],
          answer: 2,
          explain: "こんばんは dipakai saat bertemu orang pada malam hari. おやすみなさい dipakai saat berpisah atau mau tidur, bukan saat baru bertemu."
        }
      ]
    },
    "02": {
      candoNo: "02",
      lesson: 1,
      items: [
        {
          id: "c02-a",
          type: "type-answer",
          instruction: "Tulis kalimat pamit yang sesuai situasi.",
          scenario: "Shift kerjamu sudah selesai, tetapi rekan satu tim masih bekerja.",
          prompt: "Pamit pulang lebih dulu dengan sopan.",
          accepted: ["おさきにしつれいします", "おさきにしつれいします。", "おさきに しつれいします"],
          answer: "おさきにしつれいします",
          answerRomaji: "Osaki ni shitsurei shimasu",
          explain: "おさきにしつれいします adalah pamit baku saat pulang lebih dulu. Rekan yang tinggal biasanya membalas おつかれさまでした."
        },
        {
          id: "c02-b",
          type: "audio-choice",
          instruction: "Dengarkan balasan rekanmu, lalu pilih maknanya.",
          scenario: "Kamu baru saja pamit pulang dan rekan yang masih bekerja membalas.",
          audio: "おつかれさまでした",
          options: ["Selamat pagi, sudah makan?", "Terima kasih atas kerja kerasmu hari ini", "Maaf, saya pulang lebih dulu", "Sampai jumpa minggu depan"],
          optionRomajis: ["", "", "", ""],
          answer: 1,
          explain: "おつかれさまでした mengapresiasi kerja keras lawan bicara. Ini balasan alami untuk おさきにしつれいします."
        }
      ]
    },
    "03": {
      candoNo: "03",
      lesson: 1,
      items: [
        {
          id: "c03-a",
          type: "audio-choice",
          instruction: "Dengarkan ungkapan berikut, lalu pilih fungsinya.",
          scenario: "Kamu datang 10 menit terlambat ke tempat kerja.",
          audio: "おくれてすみません",
          options: ["Meminta maaf karena terlambat", "Mengucapkan selamat pagi", "Menawarkan minuman", "Meminta lawan bicara mengulang"],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "おくれてすみません berarti 'maaf saya terlambat'. Kata おくれて berasal dari おくれる yang berarti terlambat."
        },
        {
          id: "c03-b",
          type: "type-answer",
          instruction: "Tulis ungkapan terima kasih yang sopan.",
          scenario: "Senior membantumu mengangkat barang berat di gudang.",
          prompt: "Ucapkan terima kasih kepada senior.",
          accepted: ["ありがとうございます", "ありがとうございます。", "ありがとうございます！"],
          answer: "ありがとうございます",
          answerRomaji: "Arigatou gozaimasu",
          explain: "Kepada senior atau rekan kerja gunakan ありがとうございます. Bentuk ありがとう terlalu santai untuk situasi kerja."
        }
      ]
    },
    "04": {
      candoNo: "04",
      lesson: 1,
      items: [
        {
          id: "c04-a",
          type: "reading-choice",
          instruction: "Baca stiker chat berikut, lalu jawab pertanyaan.",
          materialTitle: "Stiker Chat di Grup Kerja",
          materialLines: [
            { jp: "おはよう！", romaji: "Ohayou!", id: "Selamat pagi! (santai)" },
            { jp: "ありがとう！", romaji: "Arigatou!", id: "Terima kasih! (santai)" },
            { jp: "おつかれさま！", romaji: "Otsukaresama!", id: "Kerja bagus hari ini!" },
            { jp: "ごめんね", romaji: "Gomen ne", id: "Maaf ya (ke teman dekat)" },
            { jp: "またね！", romaji: "Mata ne!", id: "Sampai nanti!" }
          ],
          question: "Rekan kerjamu mengirim stiker おつかれさま！ setelah shift selesai. Apa maksudnya?",
          options: ["Selamat pagi, sudah sarapan?", "Terima kasih atas kerja kerasmu hari ini", "Maaf saya datang terlambat", "Sampai jumpa besok pagi"],
          optionRomajis: ["", "", "", ""],
          answer: 1,
          explain: "おつかれさま (sopan: おつかれさまでした) dipakai untuk mengapresiasi kerja keras orang lain, terutama setelah shift atau pekerjaan selesai."
        },
        {
          id: "c04-b",
          type: "reading-choice",
          instruction: "Baca pesan singkat berikut, lalu jawab pertanyaan.",
          materialTitle: "Pesan di Grup Shift",
          materialLines: [
            { jp: "あしたは 9じに あいましょう。", romaji: "Ashita wa 9-ji ni aimashou.", id: "Besok kita bertemu jam 9." },
            { jp: "わかりました。でも、5ふん おくれます。すみません。", romaji: "Wakarimashita. Demo, 5-fun okuremasu. Sumimasen.", id: "Baik. Tapi saya terlambat 5 menit. Maaf." },
            { jp: "だいじょうぶです。また あした！", romaji: "Daijoubu desu. Mata ashita!", id: "Tidak apa-apa. Sampai besok!" }
          ],
          question: "Jam berapa mereka akan bertemu besok?",
          options: ["9じ", "8じ", "10じ", "5じ"],
          optionRomajis: ["9-ji", "8-ji", "10-ji", "5-ji"],
          answer: 0,
          explain: "Kalimat あしたは 9じに あいましょう berarti 'besok bertemu jam 9'. Angka 5ふん adalah keterlambatan, bukan jam pertemuan."
        }
      ]
    },
    "05": {
      candoNo: "05",
      lesson: 2,
      items: [
        {
          id: "c05-a",
          type: "type-answer",
          instruction: "Tulis permintaan yang sopan.",
          scenario: "Senior menjelaskan aturan kerja terlalu cepat dan kamu belum paham.",
          prompt: "Minta senior mengulang penjelasannya.",
          accepted: ["もういちどおねがいします", "もういちどおねがいします。", "すみません、もういちどおねがいします", "もういちど おねがいします"],
          answer: "もういちどおねがいします",
          answerRomaji: "Mou ichido onegaishimasu",
          explain: "もういちどおねがいします berarti 'tolong ulangi sekali lagi'. Menambahkan すみません di depan membuatnya lebih sopan."
        },
        {
          id: "c05-b",
          type: "audio-choice",
          instruction: "Dengarkan permintaan berikut, lalu pilih maksudnya.",
          scenario: "Kamu menelepon kantor dan petugas berbicara sangat cepat.",
          audio: "もうすこしゆっくりはなしてください",
          options: ["Tolong bicara sedikit lebih pelan", "Tolong ulangi dari awal", "Tolong tuliskan di sini", "Tolong tunggu sebentar"],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "もうすこしゆっくりはなしてください berarti 'tolong bicara sedikit lebih pelan'. ゆっくり = pelan, はなしてください = tolong bicara."
        }
      ]
    },
    "06": {
      candoNo: "06",
      lesson: 2,
      items: [
        {
          id: "c06-a",
          type: "type-answer",
          instruction: "Tulis jawaban yang sesuai.",
          scenario: "Petugas bertanya えいごがわかりますか？ Kamu hanya paham bahasa Inggris sedikit.",
          prompt: "Jawab bahwa kamu paham sedikit.",
          accepted: ["すこしわかります", "すこしわかります。", "はい、すこしわかります", "はい、すこし わかります"],
          answer: "すこしわかります",
          answerRomaji: "Sukoshi wakarimasu",
          explain: "すこしわかります berarti 'saya paham sedikit'. Untuk bahasa, gunakan partikel が: えいごがすこしわかります."
        },
        {
          id: "c06-b",
          type: "audio-choice",
          instruction: "Dengarkan pernyataan berikut, lalu jawab pertanyaan.",
          scenario: "Wawancara singkat tentang kemampuan bahasa di kantor.",
          audio: "にほんごがすこしわかります。えいごはわかりません。",
          options: ["Bahasa Jepang", "Bahasa Inggris", "Bahasa Indonesia", "Bahasa Mandarin"],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "Pembicara mengatakan にほんごがすこしわかります (paham sedikit bahasa Jepang) dan えいごはわかりません (tidak paham bahasa Inggris)."
        }
      ]
    },
    "07": {
      candoNo: "07",
      lesson: 2,
      items: [
        {
          id: "c07-a",
          type: "type-answer",
          instruction: "Tulis pertanyaan yang tepat.",
          scenario: "Kamu menunjuk sebuah benda di meja dan ingin tahu namanya dalam bahasa Jepang.",
          prompt: "Tanyakan 'Ini dalam bahasa Jepang disebut apa?'",
          accepted: ["これはにほんごでなんといいますか", "これはにほんごでなんといいますか？", "これは にほんごで なんと いいますか"],
          answer: "これはにほんごでなんといいますか",
          answerRomaji: "Kore wa Nihongo de nan to iimasu ka",
          explain: "Pola これはにほんごでなんといいますか？ dipakai saat menunjuk benda dan menanyakan sebutannya dalam bahasa Jepang."
        },
        {
          id: "c07-b",
          type: "audio-choice",
          instruction: "Dengarkan jawaban berikut, lalu pilih benda yang disebutkan.",
          scenario: "Rekan menjawab pertanyaanmu sambil menunjuk benda di meja.",
          audio: "それはえんぴつです",
          options: ["えんぴつ", "けしゴム", "ノート", "かさ"],
          optionRomajis: ["Enpitsu", "Keshigomu", "Nooto", "Kasa"],
          answer: 0,
          explain: "えんぴつ berarti pensil. けしゴム = penghapus, ノート = buku catatan, dan かさ = payung."
        }
      ]
    },
    "08": {
      candoNo: "08",
      lesson: 3,
      items: [
        {
          id: "c08-a",
          type: "type-answer",
          instruction: "Tulis perkenalan diri singkat.",
          scenario: "Hari pertama kerja. Namamu Raka dan kamu berasal dari Indonesia.",
          prompt: "Perkenalkan namamu dan asalmu dengan sopan.",
          accepted: ["わたしはらかです。いんどねしあからきました", "わたしはらかですいんどねしあからきました", "らかです。いんどねしあからきました", "らかですいんどねしあからきました"],
          answer: "わたしはらかです。いんどねしあからきました",
          answerRomaji: "Watashi wa Raka desu. Indoneshia kara kimashita.",
          explain: "Pola Nです untuk nama dan 〜からきました untuk asal. わたしは boleh dipakai sekali di awal, lalu tidak perlu diulang."
        },
        {
          id: "c08-b",
          type: "audio-choice",
          instruction: "Dengarkan perkenalan berikut, lalu jawab pertanyaan.",
          scenario: "Rekan baru memperkenalkan diri di ruang istirahat.",
          audio: "はじめまして。らかです。いんどねしあからきました。よろしくおねがいします。",
          options: ["Indonesia", "India", "Filipina", "Malaysia"],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "Pembicara mengatakan いんどねしあからきました, artinya 'saya datang dari Indonesia'."
        }
      ]
    },
    "09": {
      candoNo: "09",
      lesson: 3,
      items: [
        {
          id: "c09-a",
          type: "reading-choice",
          instruction: "Baca name tag berikut, lalu jawab pertanyaan.",
          materialTitle: "なふだ Staf Restoran",
          materialLines: [
            { jp: "なまえ：ラカ・プラタマ", romaji: "Namae: Raka Puratama", id: "Nama: Raka Puratama" },
            { jp: "ぶしょ：しょくひんサービスぶ", romaji: "Busho: Shokuhin saabisu-bu", id: "Divisi: Layanan Makanan" },
            { jp: "しゅっしん：インドネシア（ジャカルタ）", romaji: "Shusshin: Indoneshia (Jakaruta)", id: "Asal: Indonesia (Jakarta)" }
          ],
          question: "Dari mana asal pemilik name tag?",
          options: ["Jakarta, Indonesia", "Bandung, Indonesia", "Osaka, Jepang", "Bangkok, Thailand"],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "Baris しゅっしん：インドネシア（ジャカルタ） menunjukkan asal Indonesia, kota Jakarta."
        },
        {
          id: "c09-b",
          type: "reading-choice",
          instruction: "Baca kartu nama berikut, lalu jawab pertanyaan.",
          materialTitle: "めいし Rekan Baru",
          materialLines: [
            { jp: "タナカ ユキ", romaji: "Tanaka Yuki", id: "Nama: Tanaka Yuki" },
            { jp: "とうきょうしょくひん", romaji: "Toukyou shokuhin", id: "Perusahaan Makanan Tokyo" },
            { jp: "メール：yuki.tanaka@example.jp", romaji: "Meeru: yuki.tanaka@example.jp", id: "Email: yuki.tanaka@example.jp" }
          ],
          question: "Siapa nama orang pada kartu nama itu?",
          options: ["タナカ ユキ", "ラカ プラタマ", "サトウ ケンジ", "スズキ アヤ"],
          optionRomajis: ["Tanaka Yuki", "Raka Puratama", "Satou Kenji", "Suzuki Aya"],
          answer: 0,
          explain: "Baris pertama kartu nama menunjukkan タナカ ユキ. Baris lain berisi nama perusahaan dan alamat email."
        }
      ]
    },
    "10": {
      candoNo: "10",
      lesson: 3,
      items: [
        {
          id: "c10-a",
          type: "type-answer",
          instruction: "Tulis pertanyaan yang sopan.",
          scenario: "Kamu baru berkenalan dengan rekan kerja dan ingin tahu asal daerahnya.",
          prompt: "Tanyakan 'Asalnya dari mana?'",
          accepted: ["しゅっしんはどちらですか", "しゅっしんはどちらですか？", "しゅっしんは どちらですか"],
          answer: "しゅっしんはどちらですか",
          answerRomaji: "Shusshin wa dochira desu ka",
          explain: "しゅっしんはどちらですか？ adalah cara sopan menanyakan asal. どちら lebih halus daripada どこ."
        },
        {
          id: "c10-b",
          type: "audio-choice",
          instruction: "Dengarkan jawaban berikut, lalu jawab pertanyaan.",
          scenario: "Rekan menjawab pertanyaanmu tentang asal.",
          audio: "インドネシアのジャカルタからきました",
          options: ["Jakarta", "Bandung", "Surabaya", "Medan"],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "Pembicara mengatakan ジャカルタからきました, artinya 'saya datang dari Jakarta'."
        }
      ]
    },
    "11": {
      candoNo: "11",
      lesson: 3,
      items: [
        {
          id: "c11-a",
          type: "reading-choice",
          instruction: "Baca formulir berikut, lalu jawab pertanyaan.",
          materialTitle: "もうしこみしょ（Formulir Pendaftaran）",
          materialLines: [
            { jp: "しめい：＿＿＿＿", romaji: "Shimei: ____", id: "Nama lengkap" },
            { jp: "せいねんがっぴ：＿＿＿＿", romaji: "Seinengappi: ____", id: "Tanggal lahir" },
            { jp: "じゅうしょ：＿＿＿＿", romaji: "Juusho: ____", id: "Alamat" },
            { jp: "でんわばんごう：＿＿＿＿", romaji: "Denwa bangou: ____", id: "Nomor telepon" }
          ],
          question: "Kolom mana yang harus diisi dengan tanggal lahir?",
          options: ["しめい", "せいねんがっぴ", "じゅうしょ", "でんわばんごう"],
          optionRomajis: ["Shimei", "Seinengappi", "Juusho", "Denwa bangou"],
          answer: 1,
          explain: "せいねんがっぴ berarti tanggal lahir. しめい = nama, じゅうしょ = alamat, でんわばんごう = nomor telepon."
        },
        {
          id: "c11-b",
          type: "type-answer",
          instruction: "Tulis tanggal lahir dalam format bahasa Jepang.",
          scenario: "Formulir meminta tanggal lahir. Kamu lahir pada 12 Mei 2001.",
          prompt: "Tulis: tahun 2001, bulan 5, tanggal 12.",
          accepted: ["2001ねん5がつ12にち", "2001ねん5がつ12にち。", "2001ねん 5がつ 12にち", "2001ねん5がつ12にちです", "にせんいちねんごがつじゅうににち", "にせんいちねん ごがつ じゅうににち"],
          answer: "2001ねん5がつ12にち",
          answerRomaji: "Nisen ichi nen gogatsu juuni nichi",
          explain: "Urutan tanggal lahir bahasa Jepang: tahun + ねん, bulan + がつ, tanggal + にち. Jadi 2001ねん5がつ12にち."
        }
      ]
    },
    "12": {
      candoNo: "12",
      lesson: 4,
      items: [
        {
          id: "c12-a",
          type: "type-answer",
          instruction: "Tulis perkenalan keluarga singkat.",
          scenario: "Kamu menunjukkan foto keluarga: ayah, ibu, dan adik perempuan (3 orang).",
          prompt: "Katakan 'Keluarga saya 3 orang. Ada ayah, ibu, dan adik perempuan.'",
          accepted: ["かぞくはさんにんです。ちちとははといもうとです", "かぞくはさんにんですちちとははといもうとです", "かぞくはさんにんです。ちちとははといもうとがいます", "わたしのかぞくはさんにんです。ちちとははといもうとです"],
          answer: "かぞくはさんにんです。ちちとははといもうとです",
          answerRomaji: "Kazoku wa san-nin desu. Chichi to haha to imouto desu.",
          explain: "かぞくはさんにんです = keluarga saya 3 orang. Untuk keluarga sendiri gunakan ちち, はは, いもうと; partikel と menghubungkan anggotanya. Bisa juga memakai います untuk menyatakan keberadaan."
        },
        {
          id: "c12-b",
          type: "audio-choice",
          instruction: "Dengarkan cerita berikut, lalu jawab pertanyaan.",
          scenario: "Rekan menceritakan keluarganya sambil menunjukkan foto.",
          audio: "かぞくはよにんです。ちちとははとあねとわたしです。",
          options: ["さんにん", "よにん", "ごにん", "ふたり"],
          optionRomajis: ["San-nin", "Yo-nin", "Go-nin", "Futari"],
          answer: 1,
          explain: "Pembicara mengatakan かぞくはよにんです, artinya keluarganya 4 orang: ayah, ibu, kakak perempuan, dan dirinya."
        }
      ]
    },
    "13": {
      candoNo: "13",
      lesson: 4,
      items: [
        {
          id: "c13-a",
          type: "type-answer",
          instruction: "Tulis pertanyaan yang sopan.",
          scenario: "Kamu ingin tahu di mana rekan barumu tinggal.",
          prompt: "Tanyakan 'Tinggal di mana?'",
          accepted: ["どこにすんでいますか", "どこにすんでいますか？", "どこに すんでいますか"],
          answer: "どこにすんでいますか",
          answerRomaji: "Doko ni sunde imasu ka",
          explain: "どこにすんでいますか？ memakai partikel に untuk tempat tinggal dan bentuk すんでいます."
        },
        {
          id: "c13-b",
          type: "audio-choice",
          instruction: "Dengarkan jawaban berikut, lalu jawab pertanyaan.",
          scenario: "Rekan menjawab pertanyaanmu tentang tempat tinggal.",
          audio: "わたしはさいたまにすんでいます。かぞくとすんでいます。",
          options: ["Saitama", "Tokyo", "Chiba", "Osaka"],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "Pembicara mengatakan さいたまにすんでいます, artinya 'saya tinggal di Saitama'."
        }
      ]
    },
    "14": {
      candoNo: "14",
      lesson: 4,
      items: [
        {
          id: "c14-a",
          type: "type-answer",
          instruction: "Tulis deskripsi singkat tentang peliharaanmu.",
          scenario: "Kamu menunjukkan foto kucingmu bernama Mochi. Umurnya 2 tahun.",
          prompt: "Katakan 'Ini peliharaan saya, Mochi. Umurnya 2 tahun.'",
          accepted: ["これはぺっとのもちです。にさいです", "これはぺっとのもちですにさいです", "これは ぺっとのもちです。にさいです"],
          answer: "これはぺっとのもちです。にさいです",
          answerRomaji: "Kore wa petto no Mochi desu. Nisai desu.",
          explain: "Pola N1の N2 untuk label: ぺっとのもち = peliharaan saya, Mochi. にさい = 2 tahun."
        },
        {
          id: "c14-b",
          type: "audio-choice",
          instruction: "Dengarkan deskripsi berikut, lalu jawab pertanyaan.",
          scenario: "Rekan menunjukkan foto peliharaannya.",
          audio: "これはぺっとのいぬです。なまえはジョンです。ごさいです。",
          options: ["にさい", "さんさい", "ごさい", "はちさい"],
          optionRomajis: ["Nisai", "Sansai", "Gosai", "Hassai"],
          answer: 2,
          explain: "Pembicara mengatakan ごさいです, artinya peliharaannya berumur 5 tahun. いぬ = anjing."
        }
      ]
    },
    "15": {
      candoNo: "15",
      lesson: 4,
      items: [
        {
          id: "c15-a",
          type: "reading-choice",
          instruction: "Baca profil media sosial berikut, lalu jawab pertanyaan.",
          materialTitle: "プロフィール @nina_jp",
          materialLines: [
            { jp: "インドネシアしゅっしん。いまは ちばに すんでいます。", romaji: "Indoneshia shusshin. Ima wa Chiba ni sunde imasu.", id: "Asal Indonesia. Sekarang tinggal di Chiba." },
            { jp: "しゅみは りょうりと カフェめぐりです。", romaji: "Shumi wa ryouri to kafe meguri desu.", id: "Hobinya masak dan berkeliling kafe." },
            { jp: "にほんごを べんきょうしています。", romaji: "Nihongo o benkyou shite imasu.", id: "Sedang belajar bahasa Jepang." }
          ],
          question: "Di mana Nina tinggal sekarang?",
          options: ["Chiba", "Jakarta", "Tokyo", "Osaka"],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "Bio berbunyi いまは ちばに すんでいます, artinya 'sekarang tinggal di Chiba'."
        },
        {
          id: "c15-b",
          type: "reading-choice",
          instruction: "Baca postingan berikut, lalu jawab pertanyaan.",
          materialTitle: "とうこう @raka_jp",
          materialLines: [
            { jp: "これは じっかの ねこ「モチ」です！ 2さいです。", romaji: "Kore wa jikka no neko 'Mochi' desu! Nisai desu.", id: "Ini kucing di rumah orang tua, Mochi! Umurnya 2 tahun." },
            { jp: "いまは ちばに すんでいます。", romaji: "Ima wa Chiba ni sunde imasu.", id: "Sekarang tinggal di Chiba." }
          ],
          question: "Berapa umur Mochi?",
          options: ["1さい", "2さい", "3さい", "5さい"],
          optionRomajis: ["Issai", "Nisai", "Sansai", "Gosai"],
          answer: 1,
          explain: "Postingan menyebut 2さいです, jadi umur Mochi 2 tahun. ねこ = kucing."
        }
      ]
    },
    "16": {
      candoNo: "16",
      lesson: 5,
      items: [
        {
          id: "c16-a",
          type: "type-answer",
          instruction: "Tulis pernyataan tentang makanan kesukaanmu.",
          scenario: "Kamu ditanya makanan kesukaan. Kamu suka ikan dan tidak suka daging.",
          prompt: "Katakan 'Saya suka ikan. Saya tidak suka daging.'",
          accepted: ["さかながすきです。にくはすきじゃないです", "さかながすきですにくはすきじゃないです", "さかながすきです。にくはすきじゃありません"],
          answer: "さかながすきです。にくはすきじゃないです",
          answerRomaji: "Sakana ga suki desu. Niku wa suki janai desu.",
          explain: "Kalimat positif memakai が (さかながすきです), kalimat negatif memakai は (にくはすきじゃないです)."
        },
        {
          id: "c16-b",
          type: "audio-choice",
          instruction: "Dengarkan cerita berikut, lalu jawab pertanyaan.",
          scenario: "Rekan bercerita tentang makanan favoritnya saat makan siang.",
          audio: "わたしはやさいがすきです。にくはあまりすきじゃないです。",
          options: ["Daging", "Sayur", "Ikan", "Telur"],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "Pembicara suka sayur (やさいがすきです) dan tidak begitu suka daging (にくはあまりすきじゃないです)."
        }
      ]
    },
    "17": {
      candoNo: "17",
      lesson: 5,
      items: [
        {
          id: "c17-a",
          type: "type-answer",
          instruction: "Tulis pernyataan yang sesuai.",
          scenario: "Di restoran, kamu perlu memberi tahu bahwa kamu tidak bisa makan daging babi.",
          prompt: "Katakan 'Saya tidak bisa makan daging babi.'",
          accepted: ["ぶたにくはたべられません", "ぶたにくはたべられません。", "わたしはぶたにくがたべられません"],
          answer: "ぶたにくはたべられません",
          answerRomaji: "Butaniku wa taberaremasen",
          explain: "たべられません adalah bentuk negatif dari たべられます (bisa makan). ぶたにく = daging babi."
        },
        {
          id: "c17-b",
          type: "audio-choice",
          instruction: "Dengarkan pernyataan berikut, lalu jawab pertanyaan.",
          scenario: "Kamu makan bersama rekan kerja di restoran Jepang.",
          audio: "すみません、わたしはさしみがたべられません。",
          options: ["Sashimi", "Tempura", "Ramen", "Sushi"],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "Pembicara mengatakan さしみがたべられません, artinya tidak bisa makan sashimi."
        }
      ]
    },
    "18": {
      candoNo: "18",
      lesson: 5,
      items: [
        {
          id: "c18-a",
          type: "type-answer",
          instruction: "Tulis tawaran minuman yang sopan.",
          scenario: "Kamu menawarkan teh kepada tamu yang datang ke rumah.",
          prompt: "Tanyakan 'Mau minum teh?'",
          accepted: ["おちゃをのみますか", "おちゃをのみますか？", "おちゃ、のみますか", "おちゃのみますか"],
          answer: "おちゃをのみますか",
          answerRomaji: "Ocha o nomimasu ka",
          explain: "おちゃをのみますか？ adalah tawaran sopan. Dalam percakapan santai, partikel を sering dihilangkan: おちゃ、のみますか？"
        },
        {
          id: "c18-b",
          type: "audio-choice",
          instruction: "Dengarkan percakapan singkat berikut, lalu jawab pertanyaan.",
          scenario: "Rekan menawarkan kopi, tetapi kamu menolaknya dengan sopan.",
          audio: "コーヒーは いかがですか。 — いいえ、けっこうです。",
          options: ["Tidak usah, terima kasih", "Ya, saya mau", "Saya suka kopi", "Tolong dua kopi"],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "いいえ、けっこうです adalah penolakan sopan untuk tawaran makanan atau minuman, artinya 'tidak usah, terima kasih'."
        }
      ]
    },
    "19": {
      candoNo: "19",
      lesson: 5,
      items: [
        {
          id: "c19-a",
          type: "type-answer",
          instruction: "Tulis menu sarapanmu.",
          scenario: "Rekan bertanya apa yang kamu makan untuk sarapan. Kamu makan roti dan telur.",
          prompt: "Katakan 'Sarapan saya roti dan telur.'",
          accepted: ["あさごはんはぱんとたまごです", "あさごはんはぱんとたまごです。", "あさごはんは ぱんと たまごです"],
          answer: "あさごはんはぱんとたまごです",
          answerRomaji: "Asagohan wa pan to tamago desu",
          explain: "Pola あさごはんは N1と N2です. Partikel と menghubungkan roti (ぱん) dan telur (たまご)."
        },
        {
          id: "c19-b",
          type: "audio-choice",
          instruction: "Dengarkan cerita berikut, lalu jawab pertanyaan.",
          scenario: "Rekan menceritakan menu sarapannya di grup chat kantor.",
          audio: "あさごはんは ごはんと みそしるです。コーヒーも のみます。",
          options: ["Nasi dan sup miso", "Roti dan telur", "Sereal dan yogurt", "Udon dan tempura"],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "Pembicara mengatakan ごはんとみそしるです, artinya sarapannya nasi dan sup miso. Ia juga minum kopi."
        }
      ]
    },
    "20": {
      candoNo: "20",
      lesson: 5,
      items: [
        {
          id: "c20-a",
          type: "reading-choice",
          instruction: "Baca postingan makanan berikut, lalu jawab pertanyaan.",
          materialTitle: "とうこう @kenji_food",
          materialLines: [
            { jp: "きょうの おひるごはんは てんぷらうどん です！ さいこう！", romaji: "Kyou no ohirugohan wa tenpura udon desu! Saikou!", id: "Makan siang hari ini udon tempura! Mantap!" },
            { jp: "サト：からいですか？ わたしも いってみたいです。", romaji: "Sato: Karai desu ka? Watashi mo itte mitai desu.", id: "Sato: Apakah pedas? Aku juga ingin coba." },
            { jp: "ケンジ：からくないですよ。おいしいです！", romaji: "Kenji: Karakunai desu yo. Oishii desu!", id: "Kenji: Tidak pedas, kok. Enak!" }
          ],
          question: "Makanan apa yang diposting Kenji?",
          options: ["てんぷらうどん", "ラーメン", "カレー", "すし"],
          optionRomajis: ["Tenpura udon", "Raamen", "Karee", "Sushi"],
          answer: 0,
          explain: "Caption menyebut てんぷらうどん. Komentar Sato menanyakan apakah makanannya pedas, dan Kenji menjawab tidak pedas."
        },
        {
          id: "c20-b",
          type: "reading-choice",
          instruction: "Baca komentar foto makanan berikut, lalu jawab pertanyaan.",
          materialTitle: "コメント di Foto Makanan",
          materialLines: [
            { jp: "モモ：おいしそう！ どこの おみせですか？", romaji: "Momo: Oishisou! Doko no omise desu ka?", id: "Momo: Kelihatannya enak! Kedai yang mana?" },
            { jp: "ラカ：えきの ちかくの カフェです。", romaji: "Raka: Eki no chikaku no kafe desu.", id: "Raka: Kafe dekat stasiun." },
            { jp: "モモ：わたしも いきたいです！", romaji: "Momo: Watashi mo ikitai desu!", id: "Momo: Aku juga ingin pergi!" }
          ],
          question: "Di mana kedai yang dimaksud?",
          options: ["Dekat stasiun", "Dekat sekolah", "Di dalam mal", "Di depan rumah Momo"],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "Raka menjawab えきの ちかくの カフェです, artinya 'kafe dekat stasiun'."
        }
      ]
    },
    "21": {
      candoNo: "21",
      lesson: 6,
      items: [
        {
          id: "c21-a",
          type: "reading-choice",
          instruction: "Baca menu berikut, lalu jawab pertanyaan.",
          materialTitle: "メニュー Fast Food",
          materialLines: [
            { jp: "チーズバーガーセット ¥780", romaji: "Chiizubaagaa setto ¥780", id: "Paket burger keju ¥780" },
            { jp: "てりやきバーガー ¥440", romaji: "Teriyaki baagaa ¥440", id: "Burger teriyaki ¥440" },
            { jp: "チキンナゲット（5ピース） ¥350", romaji: "Chikin nagetto (5 piisu) ¥350", id: "Nugget ayam 5 potong ¥350" },
            { jp: "アイスコーヒー（M） ¥220", romaji: "Aisu koohii (M) ¥220", id: "Es kopi ukuran M ¥220" }
          ],
          question: "Berapa harga burger teriyaki?",
          options: ["¥220", "¥350", "¥440", "¥780"],
          optionRomajis: ["220 yen", "350 yen", "440 yen", "780 yen"],
          answer: 2,
          explain: "Baris てりやきバーガー ¥440 menunjukkan harga burger teriyaki 440 yen. ¥780 adalah harga paket."
        },
        {
          id: "c21-b",
          type: "reading-choice",
          instruction: "Baca papan pajak berikut, lalu jawab pertanyaan.",
          materialTitle: "Papan Pajak Kedai",
          materialLines: [
            { jp: "店内[てんない]で たべる：10%", romaji: "Tennai de taberu: 10%", id: "Makan di tempat: 10%" },
            { jp: "持[も]ち帰[かえ]り：8%", romaji: "Mochikaeri: 8%", id: "Bawa pulang: 8%" },
            { jp: "セット 780えん（ぜいぬき）", romaji: "Setto 780 en (zeinuki)", id: "Set 780 yen (belum termasuk pajak)" }
          ],
          question: "Kamu membeli set dan membawanya pulang. Pajak berapa yang dikenakan?",
          options: ["8%", "10%", "5%", "0%"],
          optionRomajis: ["8 percent", "10 percent", "5 percent", "0 percent"],
          answer: 0,
          explain: "もちかえり (bawa pulang) dikenakan pajak 8%, sedangkan てんない (makan di tempat) 10%."
        }
      ]
    },
    "22": {
      candoNo: "22",
      lesson: 6,
      items: [
        {
          id: "c22-a",
          type: "audio-choice",
          instruction: "Dengarkan pertanyaan kasir berikut, lalu pilih maksudnya.",
          scenario: "Kasir fast food bertanya sebelum menyiapkan pesananmu.",
          audio: "こちらで おめしあがりですか。",
          options: ["Apakah makan di tempat?", "Apakah mau tambah minuman?", "Apakah pesanan sudah selesai?", "Apakah mau bayar dengan kartu?"],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "こちらでおめしあがりですか？ berarti 'apakah Anda makan di tempat?'. Jawaban bawa pulang: もちかえりでおねがいします."
        },
        {
          id: "c22-b",
          type: "type-answer",
          instruction: "Tulis jawaban yang sesuai.",
          scenario: "Kasir bertanya こちらでおめしあがりですか？ Kamu ingin membungkus makanan dan membawanya pulang.",
          prompt: "Jawab bahwa kamu ingin bawa pulang.",
          accepted: ["もちかえりでおねがいします", "もちかえりでおねがいします。", "もちかえりで おねがいします"],
          answer: "もちかえりでおねがいします",
          answerRomaji: "Mochikaeri de onegaishimasu",
          explain: "もちかえりでおねがいします adalah jawaban sopan untuk memilih bawa pulang. Makan di tempat disebut てんない."
        }
      ]
    },
    "23": {
      candoNo: "23",
      lesson: 6,
      items: [
        {
          id: "c23-a",
          type: "type-answer",
          instruction: "Tulis pilihan menu kamu.",
          scenario: "Kamu makan bersama teman. Kamu sudah memutuskan memilih kari.",
          prompt: "Katakan 'Saya pilih kari.'",
          accepted: ["わたしはかれーにします", "わたしはかれーにします。", "かれーにします", "わたしはカレーにします"],
          answer: "わたしはかれーにします",
          answerRomaji: "Watashi wa karee ni shimasu",
          explain: "Pola Nにします menyatakan keputusan memilih menu. わたしはかれーにします = saya pilih kari."
        },
        {
          id: "c23-b",
          type: "audio-choice",
          instruction: "Dengarkan pilihan teman berikut, lalu jawab pertanyaan.",
          scenario: "Teman menyampaikan pilihannya saat kalian memesan makan siang.",
          audio: "わたしは てんぷらていしょくに します。あなたは？",
          options: ["Paket tempura", "Kari", "Ramen", "Sushi"],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "Teman mengatakan てんぷらていしょくにします, artinya 'saya pilih paket tempura'. あなたは？ = kalau kamu?"
        }
      ]
    },
    "24": {
      candoNo: "24",
      lesson: 6,
      items: [
        {
          id: "c24-a",
          type: "type-answer",
          instruction: "Tulis permintaan yang sopan.",
          scenario: "Di restoran, kamu ingin meminta air putih kepada pelayan.",
          prompt: "Minta air putih.",
          accepted: ["おみずをください", "おみずをください。", "すみません、おみずをください", "おみずおねがいします"],
          answer: "おみずをください",
          answerRomaji: "Omizu o kudasai",
          explain: "おみずをください berarti 'tolong air putih'. Bisa juga おみずおねがいします yang terdengar lebih lembut."
        },
        {
          id: "c24-b",
          type: "audio-choice",
          instruction: "Dengarkan permintaan berikut, lalu jawab pertanyaan.",
          scenario: "Rekan di meja memanggil pelayan saat makan bersama.",
          audio: "すみません、とりざらを おねがいします。",
          options: ["Piring kecil untuk berbagi", "Gelas tambahan", "Lap tangan basah", "Bon pembayaran"],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "とりざら adalah piring kecil untuk berbagi lauk. おしぼり = lap tangan basah, おかいけい = bon atau pembayaran."
        }
      ]
    },
    "25": {
      candoNo: "25",
      lesson: 6,
      items: [
        {
          id: "c25-a",
          type: "reading-choice",
          instruction: "Baca papan kedai berikut, lalu jawab pertanyaan.",
          materialTitle: "かんばん（Papan Kedai）",
          materialLines: [
            { jp: "ラーメン", romaji: "Raamen", id: "Kedai ramen" },
            { jp: "定食[ていしょく]", romaji: "Teishoku", id: "Paket nasi + lauk" },
            { jp: "カフェ", romaji: "Kafe", id: "Kafe" },
            { jp: "居酒屋[いざかや]", romaji: "Izakaya", id: "Kedai makan & minum" }
          ],
          question: "Papan mana yang berarti paket nasi lengkap dengan lauk?",
          options: ["らーめん", "ていしょく", "かふぇ", "いざかや"],
          optionRomajis: ["Raamen", "Teishoku", "Kafe", "Izakaya"],
          answer: 1,
          explain: "ていしょく adalah paket nasi lengkap dengan lauk utama dan sup miso. らーめん = kedai ramen, かふぇ = kafe, いざかや = kedai makan-minum."
        },
        {
          id: "c25-b",
          type: "reading-choice",
          instruction: "Baca papan kedai berikut, lalu jawab pertanyaan.",
          materialTitle: "みせの かんばん",
          materialLines: [
            { jp: "回転寿司[かいてんずし]", romaji: "Kaitenzushi", id: "Sushi berjalan" },
            { jp: "営業時間[えいぎょうじかん] 11:00〜22:00", romaji: "Eigyou jikan 11:00-22:00", id: "Jam buka 11.00-22.00" }
          ],
          question: "Kedai apa yang ditunjukkan papan itu?",
          options: ["Restoran sushi berjalan", "Kedai ramen", "Kafe", "Izakaya"],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "かいてんずし berarti restoran sushi berjalan. Papan juga mencantumkan jam buka 11.00-22.00."
        }
      ]
    }
  };
  const target = (window.MNN_IRODORI_A1_CANDO_TESTS = window.MNN_IRODORI_A1_CANDO_TESTS || {});
  Object.keys(tests).forEach((key) => { target[key] = tests[key]; });
})();
