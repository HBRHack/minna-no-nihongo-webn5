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
        },
        {
          id: "c01-c",
          type: "audio-choice",
          instruction: "Dengarkan sapaan berikut, lalu pilih maknanya.",
          scenario: "Pukul 13.00 kamu berpapasan dengan rekan dari divisi lain di koridor kantor.",
          audio: "こんにちは！おげんきですか？",
          options: [
            "Selamat pagi, hati-hati di jalan",
            "Selamat malam, mau pulang?",
            "Permisi, saya pulang duluan",
            "Halo / selamat siang, apa kabar?"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "こんにちは dipakai pada siang hari dan おげんきですか？ menanyakan kabar. Jangan tertukar dengan おはようございます (pagi / masuk shift pertama) atau おさきにしつれいします (pamit pulang)."
        },
        {
          id: "c01-d",
          type: "audio-choice",
          instruction: "Dengarkan sapaan berikut, lalu pilih tingkat kesopanannya.",
          scenario: "Pagi hari di ruang istirahat kamu mendengar dua rekan mengobrol.",
          audio: "おはよう！きょうもさむいね。",
          options: [
            "Salam pagi sangat formal untuk manajer",
            "Salam pagi santai untuk teman akrab atau sebaya",
            "Salam pamit setelah lembur malam",
            "Salam terima kasih setelah dibantu"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 1,
          explain: "Bentuk pendek おはよう dan akhiran ね hanya dipakai kepada teman akrab, sebaya, atau keluarga. Untuk atasan dan rekan kerja baru wajib gunakan おはようございます."
        },
        {
          id: "c01-e",
          type: "type-answer",
          instruction: "Tulis salam siang yang tepat dalam bahasa Jepang.",
          scenario: "Pukul 14.00 kamu bertemu tetangga apartemen di depan apotek.",
          prompt: "Ucapkan salam siang yang sopan dan umum.",
          accepted: ["こんにちは", "こんにちは。", "こんにちは！"],
          answer: "こんにちは",
          answerRomaji: "Konnichiwa",
          explain: "こんにちは adalah sapaan standar siang hari. Perhatikan ejaan akhir memakai は (dibaca 'wa'), bukan わ."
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
        },
        {
          id: "c02-c",
          type: "audio-choice",
          instruction: "Dengarkan ungkapan berikut, lalu pilih situasinya.",
          scenario: "Malam hari kamu mendengar teman sekamar menutup obrolan sebelum masuk kamar.",
          audio: "おやすみなさい。いいゆめを！",
          options: [
            "Menyapa saat baru tiba di kantor malam",
            "Meminta maaf karena datang terlambat",
            "Menanyakan kabar pada siang hari",
            "Mengucapkan selamat tidur / beristirahat malam"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "おやすみなさい dipakai saat berpisah malam hari atau hendak tidur, sering ditambah いいゆめを (semoga mimpi indah). Saat baru bertemu malam hari, gunakan こんばんは."
        },
        {
          id: "c02-d",
          type: "audio-choice",
          instruction: "Dengarkan ucapan pamit rekanmu, lalu jawab pertanyaan.",
          scenario: "Di depan stasiun kamu berpisah dengan rekan kerja setelah shift Jumat.",
          audio: "じゃあ、またらいしゅうね！",
          options: [
            "Besok pagi",
            "Malam ini",
            "Minggu depan",
            "Bulan depan"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "らいしゅう berarti minggu depan, sehingga またらいしゅうね artinya 'sampai minggu depan, ya'. Untuk besok gunakan またあした, dan hindari さようなら antarrekan kerja."
        },
        {
          id: "c02-e",
          type: "type-answer",
          instruction: "Tulis balasan yang tepat untuk rekan yang pamit.",
          scenario: "Rekan satu tim baru saja berkata おさきにしつれいします sebelum pulang lebih dulu.",
          prompt: "Balaslah dengan ungkapan sopan untuk mengapresiasi kerja kerasnya.",
          accepted: ["おつかれさまでした", "おつかれさまでした。", "おつかれさまです", "おつかれさまです。"],
          answer: "おつかれさまでした",
          answerRomaji: "Otsukaresama deshita",
          explain: "Pasangan baku untuk おさきにしつれいします adalah おつかれさまでした. Jangan menjawab さようなら karena itu terasa seperti perpisahan jangka panjang."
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
        },
        {
          id: "c03-c",
          type: "audio-choice",
          instruction: "Dengarkan ungkapan berikut, lalu pilih alasannya.",
          scenario: "Di kereta yang penuh, seorang penumpang berdiri dan menawarkan kursinya kepadamu.",
          audio: "すみません、ありがとうございます！",
          options: [
            "Pembicara ingin menanyakan jam berangkat kereta",
            "Pembicara marah karena kursinya dipakai orang lain",
            "Berterima kasih sekaligus merasa sungkan sudah merepotkan",
            "Pembicara sedang pamit pulang lebih dulu"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "Saat orang lain berkorban kecil untuk kita (seperti memberi kursi atau memungut barang jatuh), menggabungkan すみません dan ありがとうございます terdengar sangat alami. Namun saat dipuji, cukup ありがとうございます."
        },
        {
          id: "c03-d",
          type: "audio-choice",
          instruction: "Dengarkan balasan rekanmu, lalu pilih maknanya.",
          scenario: "Setelah mengucapkan terima kasih karena barangmu dipungutkan, rekanmu membalas.",
          audio: "いいえ、どういたしまして。",
          options: [
            "Maaf, saya tidak sengaja",
            "Tolong ulangi sekali lagi",
            "Permisi, boleh saya lewat?",
            "Tidak apa-apa, sama-sama"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "いいえ、どういたしまして adalah balasan formal untuk ucapan terima kasih, artinya 'sama-sama'. Jangan menggunakannya saat menerima pujian."
        },
        {
          id: "c03-e",
          type: "type-answer",
          instruction: "Tulis ungkapan permintaan maaf yang sopan.",
          scenario: "Di lorong sempit tempat kerja kamu tidak sengaja menyenggol tas rekan kerja.",
          prompt: "Minta maaf dengan sopan (bukan bentuk santai teman akrab).",
          accepted: ["すみません", "すみません。", "すみません！", "もうしわけありません"],
          answer: "すみません",
          answerRomaji: "Sumimasen",
          explain: "Untuk situasi kerja dan ruang publik, gunakan すみません. Hindari ごめんなさい atau ごめんね karena terdengar terlalu santai dan pribadi."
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
        },
        {
          id: "c04-c",
          type: "reading-choice",
          instruction: "Baca daftar stiker chat berikut, lalu jawab pertanyaan.",
          materialTitle: "Stiker Balasan Cepat di Grup Proyek",
          materialLines: [
            { jp: "OK! わかりました", romaji: "OK! Wakarimashita", id: "Siap, sudah paham!" },
            { jp: "ごめんね、おくれます", romaji: "Gomen ne, okuremasu", id: "Maaf ya, saya terlambat" },
            { jp: "おやすみなさい。またあした！", romaji: "Oyasuminasai. Mata ashita!", id: "Selamat tidur. Sampai besok!" }
          ],
          question: "Stiker mana yang paling tepat untuk mengonfirmasi bahwa kamu sudah memahami pesan supervisor?",
          options: [
            "ごめんね、おくれます",
            "おやすみなさい。またあした！",
            "またね！",
            "OK! わかりました"
          ],
          optionRomajis: ["Gomen ne, okuremasu", "Oyasuminasai. Mata ashita!", "Mata ne!", "OK! Wakarimashita"],
          answer: 3,
          explain: "OK! わかりました berarti 'siap, sudah paham'. Stiker ごめんね dipakai untuk minta maaf santai kepada teman dekat, dan おやすみなさい untuk waktu tidur."
        },
        {
          id: "c04-d",
          type: "type-answer",
          instruction: "Tulis balasan chat yang sesuai.",
          scenario: "Pukul 23.00 teman akrabmu mengirim pesan: もうねるね！(Aku mau tidur, ya!).",
          prompt: "Balaslah dengan ucapan selamat tidur yang sopan.",
          accepted: ["おやすみなさい", "おやすみなさい。", "おやすみ", "おやすみ！"],
          answer: "おやすみなさい",
          answerRomaji: "Oyasuminasai",
          explain: "おやすみなさい adalah bentuk sopan ucapan selamat tidur (versi santai: おやすみ). Jangan tertukar dengan こんばんは yang dipakai saat baru bertemu malam hari."
        },
        {
          id: "c04-e",
          type: "type-answer",
          instruction: "Tulis balasan salam singkat dalam bahasa Jepang.",
          scenario: "Di grup chat shift, rekan mengirim pesan: あしたまたあおうね！",
          prompt: "Balas singkat: 'Sampai besok!'",
          accepted: ["またあした", "またあした。", "またあした！", "またあしたね"],
          answer: "またあした",
          answerRomaji: "Mata ashita",
          explain: "またあした berarti 'sampai besok' dan sangat lazim untuk menutup chat harian. Hindari さようなら karena terdengar seperti tidak akan bertemu lama."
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
        },
        {
          id: "c05-c",
          type: "audio-choice",
          instruction: "Dengarkan permintaan berikut, lalu pilih maksudnya.",
          scenario: "Di konter balai kota, seseorang menunjuk formulir yang sulit dibaca.",
          audio: "すみません、ここにひらがなでかいてください。",
          options: [
            "Meminta petugas menelepon ulang nanti",
            "Meminta petugas menghapus nama di kertas",
            "Meminta dituliskan memakai huruf hiragana di sini",
            "Meminta petugas duduk sebentar"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "ひらがなでかいてください berarti 'tolong tuliskan dengan hiragana'. Partikel で menandai alat atau jenis tulisan yang dipakai."
        },
        {
          id: "c05-d",
          type: "audio-choice",
          instruction: "Dengarkan ucapan berikut, lalu jawab pertanyaan.",
          scenario: "Di telepon, supervisor sedang menyebutkan jam dan nomor ruang rapat.",
          audio: "ちょっとまってください。メモします。",
          options: [
            "Pembicara ingin langsung menutup telepon",
            "Pembicara meminta tunggu sebentar untuk mencatat",
            "Pembicara menolak datang ke rapat",
            "Pembicara sedang mencari alamat baru"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 1,
          explain: "ちょっとまってください = tunggu sebentar, dan メモします = saya catat. Menggabungkannya membantu lawan bicara tahu agar tidak berbicara terlalu cepat."
        },
        {
          id: "c05-e",
          type: "type-answer",
          instruction: "Tulis permintaan agar lawan bicara melambat.",
          scenario: "Di tempat kerja, senior menjelaskan langkah kerja dengan sangat cepat.",
          prompt: "Minta senior berbicara lebih pelan dengan sopan.",
          accepted: ["ゆっくりおねがいします", "ゆっくりおねがいします。", "もうすこしゆっくりおねがいします", "もうすこしゆっくりはなしてください", "ゆっくりはなしてください"],
          answer: "ゆっくりおねがいします",
          answerRomaji: "Yukkuri onegaishimasu",
          explain: "ゆっくりおねがいします adalah frasa penyelamat ringkas saat lawan bicara terlalu cepat. Menambahkan すみません di depan membuatnya semakin sopan."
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
        },
        {
          id: "c06-c",
          type: "audio-choice",
          instruction: "Dengarkan pernyataan tetangga berikut, lalu jawab pertanyaan.",
          scenario: "Di depan pintu apartemen, tetangga membicarakan bahasa yang ia kuasai.",
          audio: "わたしはいんどねしあごがわかりません。やさしいにほんごではなしますね。",
          options: [
            "Bahasa Jepang",
            "Bahasa Inggris",
            "Bahasa Mandarin",
            "Bahasa Indonesia"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "Pembicara berkata いんどねしあごがわかりません (tidak mengerti bahasa Indonesia), lalu menawarkan bicara memakai やさしいにほんご (bahasa Jepang yang mudah)."
        },
        {
          id: "c06-d",
          type: "audio-choice",
          instruction: "Dengarkan pertanyaan resepsionis berikut, lalu pilih maksudnya.",
          scenario: "Kamu baru tiba di klinik untuk mendaftar sebagai pasien baru.",
          audio: "えいごができますか？",
          options: [
            "Di mana Anda tinggal sekarang?",
            "Apakah Anda ingin minum air?",
            "Apakah Anda bisa bahasa Inggris?",
            "Siapa nama lengkap Anda?"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "えいごができますか？ menanyakan apakah bisa berbahasa Inggris. Perhatikan kata kerja できます memakai partikel が, bukan を."
        },
        {
          id: "c06-e",
          type: "type-answer",
          instruction: "Tulis pertanyaan tentang bahasa yang dikuasai.",
          scenario: "Kamu baru berkenalan dengan peserta baru dan ingin tahu apakah ia paham bahasa Jepang.",
          prompt: "Tanyakan dengan sopan: 'Apakah mengerti bahasa Jepang?'",
          accepted: ["にほんごがわかりますか", "にほんごがわかりますか？", "にほんご、わかりますか", "にほんごできますか", "にほんごができますか"],
          answer: "にほんごがわかりますか",
          answerRomaji: "Nihongo ga wakarimasu ka",
          explain: "Untuk menanyakan pemahaman bahasa gunakan partikel が dengan わかりますか (bukan partikel を seperti にほんごをわかりますか)."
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
        },
        {
          id: "c07-c",
          type: "audio-choice",
          instruction: "Dengarkan penjelasan senior berikut, lalu jawab pertanyaan.",
          scenario: "Saat membaca buku panduan kerja, kamu bertanya tentang arti kata きゅうけい.",
          audio: "きゅうけいは、しごとをちょっとやすむじかんですよ。",
          options: [
            "Jam mulai kerja pagi",
            "Ruang untuk menyimpan alat berat",
            "Nomor telepon darurat kantor",
            "Waktu istirahat sebentar dari kerja"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "しごとをちょっとやすむじかん berarti 'waktu untuk beristirahat sebentar dari pekerjaan'. Kata やすむ = beristirahat."
        },
        {
          id: "c07-d",
          type: "audio-choice",
          instruction: "Dengarkan penjelasan berikut, lalu pilih benda yang dimaksud.",
          scenario: "Rekan kerja menjelaskan sebuah singkatan Jepang kepadamu.",
          audio: "りもこんは、えあこんのすいっちのことですよ。",
          options: [
            "Pengisi daya ponsel",
            "Remot pengendali AC",
            "Mesin penjual otomatis",
            "Kartu izin tinggal"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 1,
          explain: "りもこん adalah singkatan dari リモートコントローラー (remot AC/TV). えあこん = AC, dan すいっち = tombol/sakelar."
        },
        {
          id: "c07-e",
          type: "type-answer",
          instruction: "Tulis pertanyaan untuk menanyakan cara baca suatu kata.",
          scenario: "Kamu menemukan tulisan di buku panduan kerja dan belum tahu cara membacanya.",
          prompt: "Sambil menunjuk tulisan itu, tanyakan: 'Ini dibaca apa?'",
          accepted: ["これ、なんてよみますか", "これ、なんてよみますか？", "これはなんてよみますか", "これはなんてよみますか？", "なんてよみますか"],
          answer: "これ、なんてよみますか",
          answerRomaji: "Kore, nante yomimasu ka",
          explain: "Pola これ、なんてよみますか？ dipakai untuk menanyakan cara baca tulisan. Kalau menanyakan arti, gunakan どういういみですか？."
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
        },
        {
          id: "c08-c",
          type: "audio-choice",
          instruction: "Dengarkan perkenalan berikut, lalu jawab pertanyaan.",
          scenario: "Seorang peserta baru memperkenalkan diri di acara pertukaran budaya.",
          audio: "はじめまして。びまです。ばんどんからきました。よろしくおねがいします。",
          options: [
            "Jakarta",
            "Surabaya",
            "Bandung",
            "Medan"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "Kalimat ばんどんからきました artinya 'saya datang dari Bandung'. Perhatikan partikel から selalu menempel di belakang nama tempat."
        },
        {
          id: "c08-d",
          type: "audio-choice",
          instruction: "Dengarkan ungkapan berikut, lalu pilih fungsinya.",
          scenario: "Kamu mendengar kalimat ini di akhir sesi perkenalan hari pertama.",
          audio: "どうぞよろしくおねがいします。",
          options: [
            "Meminta maaf karena terlambat",
            "Menutup perkenalan untuk mohon kerja sama",
            "Menanyakan harga makanan di menu",
            "Mengajak rekan makan siang bersama"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 1,
          explain: "どうぞよろしくおねがいします selalu menjadi penutup sopan perkenalan diri. Bentuk balasannya adalah こちらこそ、よろしくおねがいします."
        },
        {
          id: "c08-e",
          type: "type-answer",
          instruction: "Tulis salam pembuka perkenalan pertama kali.",
          scenario: "Hari pertama kerja, kamu berdiri di depan tim baru yang belum pernah kamu temui.",
          prompt: "Ucapkan salam pembuka: 'Perkenalkan / senang bertemu pertama kali.'",
          accepted: ["はじめまして", "はじめまして。", "はじめまして！"],
          answer: "はじめまして",
          answerRomaji: "Hajimemashite",
          explain: "はじめまして hanya diucapkan saat pertama kali bertemu seseorang. Setelahnya lanjutkan dengan nama tanpa menambahkan 〜さん pada nama sendiri."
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
        },
        {
          id: "c09-c",
          type: "reading-choice",
          instruction: "Baca name tag berikut, lalu jawab pertanyaan.",
          materialTitle: "なふだ Peserta Seminar",
          materialLines: [
            { jp: "なまえ：ミキ・サトウ", romaji: "Namae: Miki Satou", id: "Nama: Miki Sato" },
            { jp: "ぶしょ：えいぎょうぶ", romaji: "Busho: Eigyoubu", id: "Divisi: Pemasaran / Penjualan" },
            { jp: "しゅっしん：なごや", romaji: "Shusshin: Nagoya", id: "Asal: Nagoya" }
          ],
          question: "Di divisi mana Miki Sato bekerja?",
          options: [
            "なごや",
            "しょくひんサービスぶ",
            "とうきょうしょくひん",
            "えいぎょうぶ"
          ],
          optionRomajis: ["Nagoya", "Shokuhin saabisu-bu", "Toukyou shokuhin", "Eigyoubu"],
          answer: 3,
          explain: "Baris ぶしょ：えいぎょうぶ menunjukkan divisinya. なごや adalah kota asalnya pada baris しゅっしん."
        },
        {
          id: "c09-d",
          type: "type-answer",
          instruction: "Tulis pertanyaan konfirmasi berdasarkan name tag.",
          scenario: "Pada name tag rekan barumu tertulis しゅっしん：バンドン.",
          prompt: "Konfirmasi dengan sopan: 'Apakah Anda dari Bandung?'",
          accepted: ["ばんどんからですか", "ばんどんからですか？", "バンドンからですか", "バンドンからですか？", "ばんどんしゅっしんですか", "ばんどんしゅっしんですか？"],
          answer: "ばんどんからですか",
          answerRomaji: "Bandon kara desu ka",
          explain: "Pola (Tempat) からですか？ atau (Tempat) しゅっしんですか？ dipakai untuk mengonfirmasi asal seseorang. Jangan lupa か dan intonasi tanya."
        },
        {
          id: "c09-e",
          type: "type-answer",
          instruction: "Tulis koreksi nama yang sopan.",
          scenario: "Rekan salah membaca name tag-mu dan memanggilmu ありふさん, padahal namamu びま.",
          prompt: "Katakan: 'Tidak, saya bukan Arif. Saya Bima.'",
          accepted: ["いいえ、ありふじゃないです。びまです", "ありふじゃないです。びまです", "いいえ、ありふじゃありません。びまです", "いいえ、アリフじゃないです。ビマです", "いいえありふじゃないですびまです"],
          answer: "いいえ、ありふじゃないです。びまです",
          answerRomaji: "Iie, Arif janai desu. Bima desu.",
          explain: "Gunakan Nじゃないです (formal: じゃありません) untuk menyangkal tebakan nama yang salah. Jangan menambahkan 〜さん pada nama diri sendiri."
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
        },
        {
          id: "c10-c",
          type: "audio-choice",
          instruction: "Dengarkan cerita rekan kerjamu, lalu jawab pertanyaan.",
          scenario: "Saat makan siang, rekan Jepang menceritakan kota asal dan tempat tinggal lamanya.",
          audio: "わたしはなごやからきました。でも、まえはおおさかにすんでいました。",
          options: [
            "Nagoya",
            "Kyoto",
            "Tokyo",
            "Osaka"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "まえはおおさかにすんでいました berarti 'sebelumnya tinggal di Osaka'. Nagoya adalah kota asalnya (なごやからきました), bukan kota tempat tinggal sebelumnya."
        },
        {
          id: "c10-d",
          type: "audio-choice",
          instruction: "Dengarkan koreksi berikut, lalu jawab pertanyaan.",
          scenario: "Kamu menebak seorang rekan baru berasal dari Jakarta, lalu ia mengoreksi.",
          audio: "いいえ、じゃかるたじゃないです。すらばやからきました。",
          options: [
            "Jakarta",
            "Bandung",
            "Surabaya",
            "Yogyakarta"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "Pembicara menyangkal Jakarta dengan じゃかるたじゃないです, lalu menyebut kota asal sebenarnya yaitu すらばやからきました (Surabaya)."
        },
        {
          id: "c10-e",
          type: "type-answer",
          instruction: "Tulis jawaban bahwa asalmu sama.",
          scenario: "Rekan kerjamu berkata: いんどねしあからきました. Kamu juga berasal dari Indonesia.",
          prompt: "Jawab singkat: 'Saya juga dari Indonesia.'",
          accepted: ["わたしもいんどねしあです", "わたしもいんどねしあです。", "わたしもインドネシアです", "わたしもいんどねしあからきました", "わたしもです"],
          answer: "わたしもいんどねしあです",
          answerRomaji: "Watashi mo Indoneshia desu",
          explain: "Partikel も langsung menggantikan は untuk makna 'juga'. Jebakan umum: jangan menumpuk keduanya menjadi わたしはも."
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
        },
        {
          id: "c11-c",
          type: "reading-choice",
          instruction: "Baca formulir online berikut, lalu jawab pertanyaan.",
          materialTitle: "もうしこみフォーム（Kelas Komunitas）",
          materialLines: [
            { jp: "おなまえ（カタカナ）：＿＿＿＿", romaji: "Onamae (katakana): ____", id: "Nama (katakana)" },
            { jp: "ふりがな：＿＿＿＿", romaji: "Furigana: ____", id: "Cara baca kana" },
            { jp: "こくせき：＿＿＿＿", romaji: "Kokuseki: ____", id: "Kewarganegaraan" },
            { jp: "メール：＿＿＿＿", romaji: "Meeru: ____", id: "Alamat email" }
          ],
          question: "Kolom mana yang harus diisi dengan kewarganegaraan?",
          options: [
            "おなまえ",
            "ふりがな",
            "こくせき",
            "メール"
          ],
          optionRomajis: ["Onamae", "Furigana", "Kokuseki", "Meeru"],
          answer: 2,
          explain: "こくせき berarti kewarganegaraan (misalnya インドネシア). ふりがな adalah cara baca nama dalam hiragana atau katakana."
        },
        {
          id: "c11-d",
          type: "reading-choice",
          instruction: "Baca petunjuk formulir berikut, lalu jawab pertanyaan.",
          materialTitle: "あんない（Petunjuk Formulir Kelurahan）",
          materialLines: [
            { jp: "しめい：うえのわくに カタカナで かいてください", romaji: "Shimei: ue no waku ni katakana de kaite kudasai", id: "Nama lengkap: tulis di kotak atas dengan katakana" },
            { jp: "じゅうしょ：したのわくに かいてください", romaji: "Juusho: shita no waku ni kaite kudasai", id: "Alamat: tulis di kotak bawah" },
            { jp: "でんわばんごう：ハイフンなしで にゅうりょくしてください", romaji: "Denwa bangou: haifun nashi de nyuuryoku shite kudasai", id: "Nomor telepon: isi tanpa tanda hubung" }
          ],
          question: "Di mana nama lengkap harus ditulis?",
          options: [
            "Di kotak bawah tanpa katakana",
            "Di bagian belakang formulir",
            "Tidak perlu ditulis di formulir",
            "Di kotak bagian atas dengan katakana"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "うえのわく berarti kotak atas, dan カタカナで berarti menggunakan huruf katakana. したのわく (kotak bawah) diperuntukkan bagi じゅうしょ (alamat)."
        },
        {
          id: "c11-e",
          type: "type-answer",
          instruction: "Tulis pertanyaan konfirmasi saat mengisi formulir.",
          scenario: "Di konter kelurahan kamu menunjuk satu kotak kosong di formulir.",
          prompt: "Tanyakan dengan sopan: 'Apakah saya menulis nama di sini?'",
          accepted: ["ここになまえをかきますか", "ここになまえをかきますか？", "ここにおなまえをかきますか", "ここにおなまえをかきますか？", "ここに なまえを かきますか"],
          answer: "ここになまえをかきますか",
          answerRomaji: "Koko ni namae o kakimasu ka",
          explain: "Gunakan partikel に untuk titik tempat menulis (ここに) dan を untuk objek yang ditulis (なまえを)."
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
        },
        {
          id: "c12-c",
          type: "audio-choice",
          instruction: "Dengarkan cerita berikut, lalu jawab pertanyaan.",
          scenario: "Rekan kerja menceritakan saudara kandungnya saat makan siang.",
          audio: "わたしはあにがひとりいます。いま、ほっかいどうにすんでいます。",
          options: [
            "Adik perempuan pembicara",
            "Ayah pembicara",
            "Kakak perempuan pembicara",
            "Kakak laki-laki pembicara"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "あに berarti kakak laki-laki sendiri (sedangkan おにいさん untuk kakak laki-laki orang lain). Pembicara punya satu kakak laki-laki yang tinggal di Hokkaido."
        },
        {
          id: "c12-d",
          type: "audio-choice",
          instruction: "Dengarkan penjelasan foto berikut, lalu jawab pertanyaan.",
          scenario: "Rekan menunjukkan foto seorang anak kecil di ponselnya.",
          audio: "これはあねのこどものしゃしんです。ごさいです。",
          options: [
            "Adik laki-laki pembicara",
            "Teman kerja pembicara",
            "Anak dari kakak perempuan pembicara",
            "Anak dari rekan kantor pembicara"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "あねのこども berarti anak dari kakak perempuan (keponakan). Dalam urutan の bahasa Jepang, inti bendanya ada di paling belakang (こども)."
        },
        {
          id: "c12-e",
          type: "type-answer",
          instruction: "Tulis jawaban singkat tentang tempat tinggalmu.",
          scenario: "Rekan bertanya ごかぞくといっしょですか？ Kamu tinggal sendirian di Jepang.",
          prompt: "Jawab: 'Tidak, saya tinggal sendiri.'",
          accepted: ["いいえ、ひとりですんでいます", "いいえ、ひとりですんでいます。", "ひとりですんでいます", "いいえひとりですんでいます"],
          answer: "いいえ、ひとりですんでいます",
          answerRomaji: "Iie, hitori de sunde imasu",
          explain: "Gunakan ひとりで untuk menyatakan melakukan sesuatu sendirian, diikuti すんでいます. Jangan memakai ひとりと."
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
        },
        {
          id: "c13-c",
          type: "audio-choice",
          instruction: "Dengarkan keterangan umur berikut, lalu jawab pertanyaan.",
          scenario: "Peserta acara komunitas memperkenalkan usia anggota keluarganya.",
          audio: "いもうとははたちです。わたしはにじゅうごさいです。",
          options: [
            "2 tahun",
            "12 tahun",
            "25 tahun",
            "20 tahun"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "はたち adalah bacaan khusus untuk umur 20 tahun. Jangan tertukar dengan はつか (tanggal 20 di kalender) atau にじゅうごさい (25 tahun, umur pembicara)."
        },
        {
          id: "c13-d",
          type: "audio-choice",
          instruction: "Dengarkan penjelasan tempat tinggal berikut, lalu jawab pertanyaan.",
          scenario: "Di acara kerja bakti, Fajar menyebutkan jarak rumahnya dari stasiun.",
          audio: "みなみえきのちかくにすんでいます。あるいてじゅっぷんぐらいです。",
          options: [
            "5 menit jalan kaki",
            "10 menit jalan kaki",
            "20 menit naik kereta",
            "30 menit naik bus"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 1,
          explain: "あるいてじゅっぷんぐらいです berarti 'kira-kira 10 menit berjalan kaki'. のちかく berarti 'di dekat'."
        },
        {
          id: "c13-e",
          type: "type-answer",
          instruction: "Tulis pertanyaan usia yang paling sopan.",
          scenario: "Kamu sedang mengobrol dengan orang yang jauh lebih tua dan ingin menanyakan usianya dengan halus.",
          prompt: "Tanyakan usia dengan bentuk paling sopan.",
          accepted: ["おいくつですか", "おいくつですか？", "なんさいですか", "なんさいですか？"],
          answer: "おいくつですか",
          answerRomaji: "Oikutsu desu ka",
          explain: "おいくつですか？ lebih sopan dan halus daripada なんさいですか？ ketika bertanya kepada orang yang lebih tua atau belum akrab."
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
        },
        {
          id: "c14-c",
          type: "audio-choice",
          instruction: "Dengarkan cerita foto liburan berikut, lalu jawab pertanyaan.",
          scenario: "Miki memperlihatkan foto pantai biru di layar ponselnya.",
          audio: "これはおきなわのうみのしゃしんです。かぞくとともだちといきました。",
          options: [
            "Sendirian saja",
            "Keluarga dan teman",
            "Rekan kerja kantor",
            "Hanya kakak laki-laki"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 1,
          explain: "かぞくとともだちといきました berarti pergi bersama keluarga dan teman. Partikel と menghubungkan anggota yang ikut bersama."
        },
        {
          id: "c14-d",
          type: "audio-choice",
          instruction: "Dengarkan penjelasan foto berikut, lalu jawab pertanyaan.",
          scenario: "Rina menunjuk seorang remaja laki-laki di foto keluarganya.",
          audio: "このひとはおとうとです。じゅうろくさいで、こうこうせいです。",
          options: [
            "Anak TK",
            "Pegawai kantor",
            "Mahasiswa",
            "Siswa SMA"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "こうこうせい berarti siswa SMA. おとうと adalah adik laki-laki sendiri yang berumur 16 tahun (じゅうろくさい)."
        },
        {
          id: "c14-e",
          type: "type-answer",
          instruction: "Tulis pertanyaan tentang orang di dalam foto.",
          scenario: "Teman menunjukkan foto keluarga dan ada satu orang yang belum kamu kenal.",
          prompt: "Tanyakan dengan sopan: 'Orang ini siapa?'",
          accepted: ["このひとはだれですか", "このひとはだれですか？", "このひとは だれですか", "あのひとはだれですか"],
          answer: "このひとはだれですか",
          answerRomaji: "Kono hito wa dare desu ka",
          explain: "Gunakan この + kata benda (このひと = orang ini), bukan これひと. Kata tanya siapa adalah だれ."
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
        },
        {
          id: "c15-c",
          type: "reading-choice",
          instruction: "Baca postingan media sosial berikut, lalu jawab pertanyaan.",
          materialTitle: "とうこう @yuki_jp",
          materialLines: [
            { jp: "きょうは めいっこの たんじょうび！ 4さいに なりました。", romaji: "Kyou wa meikko no tanjoubi! Yonsai ni narimashita.", id: "Hari ini ulang tahun keponakan perempuan! Sekarang umur 4 tahun." },
            { jp: "あねのかぞくは いま なごやに すんでいます。", romaji: "Ane no kazoku wa ima Nagoya ni sunde imasu.", id: "Keluarga kakak perempuan sekarang tinggal di Nagoya." },
            { jp: "おめでとう！", romaji: "Omedetou!", id: "Selamat!" }
          ],
          question: "Siapa yang berulang tahun menurut postingan Yuki?",
          options: [
            "Yuki sendiri",
            "Kakak perempuan Yuki",
            "Keponakan perempuan Yuki yang berumur 4 tahun",
            "Kucing peliharaan Yuki"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "Kalimat pertama menyebut めいっこのたんじょうび (ulang tahun keponakan perempuan) dan 4さいになりました (sudah berusia 4 tahun)."
        },
        {
          id: "c15-d",
          type: "type-answer",
          instruction: "Tulis komentar pujian singkat di media sosial.",
          scenario: "Teman mengunggah foto kucing peliharaannya yang menggemaskan.",
          prompt: "Tulis komentar: 'Lucu sekali, ya!'",
          accepted: ["かわいいですね", "かわいいですね！", "かわいいね", "めっちゃかわいい"],
          answer: "かわいいですね",
          answerRomaji: "Kawaii desu ne",
          explain: "かわいいですね berarti 'lucu sekali, ya' dan terdengar ramah serta sopan untuk mengomentari foto teman atau rekan kerja."
        },
        {
          id: "c15-e",
          type: "type-answer",
          instruction: "Tulis kalimat bio singkat tentang tempat tinggalmu.",
          scenario: "Kamu memperbarui profil media sosial agar rekan baru tahu di mana kamu tinggal sekarang.",
          prompt: "Tulis: 'Sekarang saya tinggal di Tokyo.'",
          accepted: ["いまはとうきょうにすんでいます", "いまはとうきょうにすんでいます。", "とうきょうにすんでいます", "わたしはとうきょうにすんでいます"],
          answer: "いまはとうきょうにすんでいます",
          answerRomaji: "Ima wa Toukyou ni sunde imasu",
          explain: "Gunakan partikel に (bukan で) untuk kata kerja すんでいます. Kata いまは menekankan kondisi saat ini."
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
        },
        {
          id: "c16-c",
          type: "audio-choice",
          instruction: "Dengarkan komentar berikut, lalu pilih maksudnya.",
          scenario: "Di kantin, rekan kerja ditanya pendapatnya tentang natto.",
          audio: "てんぷらはだいすきです！でも、なっとうはちょっと…",
          options: [
            "Ia sangat menyukai natto",
            "Ia sedang memesan tempura dan natto",
            "Ia kurang suka natto dan menolaknya secara halus",
            "Ia tidak suka tempura sama sekali"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "Pola 〜はちょっと… dengan nada menggantung dipakai untuk menolak makanan secara halus tanpa berkata kasar きらいです."
        },
        {
          id: "c16-d",
          type: "audio-choice",
          instruction: "Dengarkan keterangan rasa berikut, lalu jawab pertanyaan.",
          scenario: "Bima menjelaskan rasa saus pada bekal makan siangnya.",
          audio: "このからいそーすは、すこしあまくておいしいですよ。",
          options: [
            "Sangat asin dan asam",
            "Tidak enak dan hambar",
            "Dingin dan pahit",
            "Pedas, sedikit manis, dan enak"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "からい = pedas, すこしあまい = sedikit manis, dan おいしい = enak. Jangan tertukar からい (pedas) dengan あまい (manis)."
        },
        {
          id: "c16-e",
          type: "type-answer",
          instruction: "Tulis pertanyaan tentang makanan favorit.",
          scenario: "Kamu sudah menyebutkan makanan Jepang favoritmu, lalu ingin bertanya balik kepada rekanmu.",
          prompt: "Tanyakan: 'Makanan Jepang apa yang kamu suka?'",
          accepted: ["にほんのたべもの、なにがすきですか", "にほんのたべもの、なにがすきですか？", "なにがすきですか", "なにがすきですか？", "にほんのりょうりでなにがすきですか"],
          answer: "にほんのたべもの、なにがすきですか",
          answerRomaji: "Nihon no tabemono, nani ga suki desu ka",
          explain: "Kata tanya なに berpasangan dengan partikel が sebelum すきですか (bukan を)."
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
        },
        {
          id: "c17-c",
          type: "audio-choice",
          instruction: "Dengarkan pertanyaan pelanggan berikut, lalu pilih maksudnya.",
          scenario: "Sebelum memesan ramen, pelanggan bertanya kepada staf kedai.",
          audio: "あのう、このらーめんにぶたにくやおさけははいっていますか？",
          options: [
            "Apakah ramen ini tersedia ukuran besar?",
            "Berapa harga satu mangkuk ramen ini?",
            "Apakah ramen ini mengandung daging babi atau alkohol?",
            "Apakah ada meja kosong di dalam kedai?"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "はいっていますか？ berarti 'apakah terkandung di dalamnya?'. Sangat penting untuk mengecek ぶたにく (daging babi) dan おさけ (alkohol)."
        },
        {
          id: "c17-d",
          type: "audio-choice",
          instruction: "Dengarkan pernyataan berikut, lalu jawab pertanyaan.",
          scenario: "Miki bercerita apakah ia bisa memakan hidangan pedas.",
          audio: "からいものはちょっとにがてです。でも、すこしだけならだいじょうぶです。",
          options: [
            "Ia tidak bisa makan sama sekali walaupun sedikit",
            "Ia agak kurang kuat pedas, tapi sedikit tidak apa-apa",
            "Ia sangat menyukai makanan ekstra pedas",
            "Ia hanya mau makan makanan manis"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 1,
          explain: "にがてです menyatakan kurang cocok/kurang kuat dengan halus, sedangkan すこしだけならだいじょうぶです berarti 'kalau sedikit saja tidak masalah'."
        },
        {
          id: "c17-e",
          type: "type-answer",
          instruction: "Tulis pertanyaan pengecekan bahan makanan.",
          scenario: "Di restoran Jepang kamu ingin memastikan kaldu sup tidak memakai babi atau alkohol.",
          prompt: "Tanyakan kepada staf: 'Apakah mengandung daging babi atau alkohol?'",
          accepted: ["ぶたにくやおさけははいっていますか", "ぶたにくやおさけははいっていますか？", "ぶたにくははいっていますか", "おさけははいっていますか"],
          answer: "ぶたにくやおさけははいっていますか",
          answerRomaji: "Butaniku ya osake wa haitte imasu ka",
          explain: "Partikel や dipakai untuk menyebut beberapa contoh bahan (daging babi, alkohol, dsb.), diikuti はいっていますか？ (apakah terkandung?)."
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
        },
        {
          id: "c18-c",
          type: "audio-choice",
          instruction: "Dengarkan tawaran berikut, lalu pilih maksudnya.",
          scenario: "Rekan kerja di pantry menyiapkan minuman hangat untuk tamu.",
          audio: "こーひーとこうちゃ、どちらがいいですか？",
          options: [
            "Apakah Anda suka minuman dingin?",
            "Berapa harga kopi dan teh hitam?",
            "Apakah Anda mau tambahan gula?",
            "Lebih suka kopi atau teh hitam?"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "Pola AとB、どちらがいいですか？ dipakai untuk menawarkan dua pilihan. こうちゃ adalah teh hitam, berbeda dari おちゃ (teh hijau)."
        },
        {
          id: "c18-d",
          type: "audio-choice",
          instruction: "Dengarkan pilihan minuman berikut, lalu jawab pertanyaan.",
          scenario: "Sore yang dingin, Hana memilih minuman di mesin penjual otomatis.",
          audio: "きょうはさむいですね。あったかいここあにします。",
          options: [
            "Es teh hijau",
            "Cokelat panas",
            "Kopi hitam dingin",
            "Jus jeruk"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 1,
          explain: "あったかい = hangat/panas (ditandai warna merah di mesin minuman), dan ここあ = cokelat minum. Lawannya adalah つめたい (dingin)."
        },
        {
          id: "c18-e",
          type: "type-answer",
          instruction: "Tulis permintaan minuman yang diinginkan.",
          scenario: "Rekan menanyakan minuman apa yang kamu mau setelah berolahraga.",
          prompt: "Jawab dengan sopan: 'Tolong air dingin.'",
          accepted: ["つめたいみずをおねがいします", "つめたいみずをおねがいします。", "つめたいみずをください", "つめたいみずください"],
          answer: "つめたいみずをおねがいします",
          answerRomaji: "Tsumetai mizu o onegaishimasu",
          explain: "つめたい berarti dingin untuk minuman/benda. Jangan tertukar dengan さむい yang dipakai untuk cuaca atau suhu udara."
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
        },
        {
          id: "c19-c",
          type: "audio-choice",
          instruction: "Dengarkan cerita kebiasaan pagi berikut, lalu jawab pertanyaan.",
          scenario: "Sebelum apel pagi, Yuki menceritakan rutinitas sarapannya.",
          audio: "わたしはあさごはんは、あまりたべません。",
          options: [
            "Selalu sarapan porsi besar",
            "Sering sarapan roti setiap pagi",
            "Jarang sekali sarapan",
            "Kadang-kadang makan udon pagi hari"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "Kata あまり wajib berpasangan dengan bentuk negatif (たべません / たべないです) yang berarti jarang atau tidak begitu sering."
        },
        {
          id: "c19-d",
          type: "audio-choice",
          instruction: "Dengarkan cerita berikut, lalu jawab pertanyaan.",
          scenario: "Dina menjelaskan menu sarapannya kepada teman kerja.",
          audio: "わたしはまいあさしりあるをたべます。ときどきくだものもたべます。",
          options: [
            "Sup miso",
            "Nasi goreng",
            "Ikan bakar",
            "Buah-buahan"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "ときどき = kadang-kadang, dan くだもの = buah-buahan. Setiap pagi (まいあさ) ia makan sereal (しりある)."
        },
        {
          id: "c19-e",
          type: "type-answer",
          instruction: "Tulis pertanyaan tentang kebiasaan sarapan.",
          scenario: "Kamu ingin tahu menu sarapan harian rekan kerjamu.",
          prompt: "Tanyakan dengan sopan: 'Biasanya sarapan apa?'",
          accepted: ["あさごはん、いつもなにをたべますか", "あさごはん、いつもなにをたべますか？", "あさごはんはいつもなにをたべますか", "いつもなにをたべますか", "あさごはんになにをたべますか"],
          answer: "あさごはん、いつもなにをたべますか",
          answerRomaji: "Asagohan, itsumo nani o tabemasu ka",
          explain: "いつも berarti 'selalu / biasanya'. Dalam percakapan cepat partikel を boleh dihilangkan, namun menuliskannya lengkap tetap paling baku."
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
        },
        {
          id: "c20-c",
          type: "reading-choice",
          instruction: "Baca postingan bekal dan komentarnya, lalu jawab pertanyaan.",
          materialTitle: "とうこう @bima_jp",
          materialLines: [
            { jp: "きょうの おべんとうは からあげと あまい たまごやき！", romaji: "Kyou no obentou wa karaage to amai tamagoyaki!", id: "Bekal hari ini karaage dan telur gulung manis!" },
            { jp: "サト：おいしそう！ じぶんで つくりましたか？", romaji: "Sato: Oishisou! Jibun de tsukurimashita ka?", id: "Sato: Kelihatannya enak! Bikin sendiri?" },
            { jp: "ビマ：はい、あさ つくりました！", romaji: "Bima: Hai, asa tsukurimashita!", id: "Bima: Ya, saya buat pagi tadi!" }
          ],
          question: "Kapan Bima membuat bekal tersebut?",
          options: [
            "Malam sebelumnya",
            "Siang di kantor",
            "Pagi hari",
            "Dibeli di minimarket"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "Balasan Bima berbunyi はい、あさ つくりました (ya, saya buat pagi tadi). あさ berarti pagi hari."
        },
        {
          id: "c20-d",
          type: "type-answer",
          instruction: "Tulis komentar singkat pada foto makanan.",
          scenario: "Teman mengunggah foto ramen yang tampak sangat menggugah selera.",
          prompt: "Tulis komentar: 'Kelihatannya enak, ya!'",
          accepted: ["おいしそうですね", "おいしそうですね！", "おいしそう", "おいしそう！"],
          answer: "おいしそうですね",
          answerRomaji: "Oishisou desu ne",
          explain: "Akhiran 〜そう pada おいしそう dipakai saat menilai dari tampilan foto (kelihatannya enak), bukan setelah mencicipinya langsung (おいしいです)."
        },
        {
          id: "c20-e",
          type: "type-answer",
          instruction: "Tulis pertanyaan singkat di kolom komentar.",
          scenario: "Kamu melihat foto kari berwarna merah yang diposting rekanmu dan penasaran soal rasanya.",
          prompt: "Tanyakan di komentar: 'Apakah pedas?'",
          accepted: ["からいですか", "からいですか？", "とてもからいですか", "からいですか。"],
          answer: "からいですか",
          answerRomaji: "Karai desu ka",
          explain: "からい berarti pedas (dan bisa juga asin di konteks lain). Untuk menjawab negatifnya, gunakan からくないです (tidak pedas)."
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
        },
        {
          id: "c21-c",
          type: "reading-choice",
          instruction: "Baca papan menu berikut, lalu jawab pertanyaan.",
          materialTitle: "メニュー カフェ＆おつまみ",
          materialLines: [
            { jp: "ホットコーヒー（S） ¥200 ／（M） ¥250", romaji: "Hotto koohii (S) ¥200 / (M) ¥250", id: "Kopi panas S ¥200 / M ¥250" },
            { jp: "えだまめ ¥320", romaji: "Edamame ¥320", id: "Edamame ¥320" },
            { jp: "からあげ（5こ） ¥420", romaji: "Karaage (5-ko) ¥420", id: "Karaage 5 potong ¥420" },
            { jp: "テイクアウト 8% ／ 店内[てんない] 10%", romaji: "Teikuauto 8% / Tennai 10%", id: "Bawa pulang 8% / makan di tempat 10%" }
          ],
          question: "Berapa harga satu gelas kopi panas ukuran M?",
          options: [
            "¥200",
            "¥250",
            "¥320",
            "¥420"
          ],
          optionRomajis: ["200 yen", "250 yen", "320 yen", "420 yen"],
          answer: 1,
          explain: "Baris pertama mencantumkan ukuran S ¥200 dan ukuran M ¥250. ¥320 adalah harga edamame dan ¥420 adalah karaage."
        },
        {
          id: "c21-d",
          type: "type-answer",
          instruction: "Tulis jawaban ukuran minuman saat memesan.",
          scenario: "Kasir fast food bertanya: サイズはいかがですか？ Kamu memilih ukuran sedang (M).",
          prompt: "Jawab dengan sopan: 'Ukuran M, tolong.'",
          accepted: ["えむ、おねがいします", "えむおねがいします", "エム、おねがいします", "エムおねがいします", "えむください"],
          answer: "えむ、おねがいします",
          answerRomaji: "Emu, onegaishimasu",
          explain: "Pola (Pilihan) + おねがいします dipakai tanpa menambahkan です di belakangnya. Jangan menulis えむ、おねがいしますです."
        },
        {
          id: "c21-e",
          type: "type-answer",
          instruction: "Tulis pilihan minuman yang ingin dipesan.",
          scenario: "Saat membaca menu minuman, kasir bertanya apakah kamu mau yang panas atau dingin.",
          prompt: "Pesan dengan sopan: 'Es kopi, tolong.'",
          accepted: ["あいすこーひー、おねがいします", "あいすこーひーおねがいします", "アイスコーヒー、おねがいします", "あいす、おねがいします", "あいすおねがいします"],
          answer: "あいすこーひー、おねがいします",
          answerRomaji: "Aisu koohii, onegaishimasu",
          explain: "あいす berarti versi dingin untuk kopi atau teh (lawannya ほっと = panas). Tambahkan おねがいします agar terdengar lembut."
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
        },
        {
          id: "c22-c",
          type: "audio-choice",
          instruction: "Dengarkan ucapan staf kedai ramen berikut, lalu pilih maksudnya.",
          scenario: "Kamu baru masuk kedai yang memakai mesin tiket makan (しょっけんき) dan duduk di meja.",
          audio: "いらっしゃいませ。しょっけん、おあずかりしますね。",
          options: [
            "Staf meminta Anda pindah ke lantai dua",
            "Staf bertanya apakah Anda mau bayar besok",
            "Staf menawarkan air minum gratis",
            "Staf menerima/meminta tiket makan yang sudah dibeli"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "しょっけん (tiket makan dari mesin しょっけんき) harus diserahkan kepada staf. おあずかりします berarti 'saya terima / saya ambil'."
        },
        {
          id: "c22-d",
          type: "audio-choice",
          instruction: "Dengarkan permintaan khusus pelanggan, lalu jawab pertanyaan.",
          scenario: "Seorang pelanggan menyesuaikan pesanannya di kedai ramen.",
          audio: "すみません、ごはんはおおめで、らーめんはねぎぬきでおねがいします。",
          options: [
            "Minta ramen pedas dan tanpa nasi",
            "Minta nasi agak banyak dan ramen tanpa daun bawang",
            "Minta ramen dingin dan sedikit nasi",
            "Minta dibungkus bawa pulang dua porsi"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 1,
          explain: "〜おおめ berarti porsi lebih banyak (ごはんおおめ = nasi banyak) dan 〜ぬき berarti tanpa bahan tertentu (ねぎぬき = tanpa daun bawang)."
        },
        {
          id: "c22-e",
          type: "type-answer",
          instruction: "Tulis jawaban untuk makan di dalam kedai.",
          scenario: "Kasir bertanya こちらでおめしあがりですか？ Kamu ingin makan langsung di dalam kedai (pajak 10%).",
          prompt: "Jawab: 'Makan di dalam toko.'",
          accepted: ["てんないでたべます", "てんないでたべます。", "てんないでおねがいします", "ここでたべます", "こちらでたべます"],
          answer: "てんないでたべます",
          answerRomaji: "Tennai de tabemasu",
          explain: "てんない berarti di dalam toko/restoran (pajak 10%), sedangkan もちかえり berarti bawa pulang (pajak 8%). Partikel で menandai tempat aktivitas makan."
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
        },
        {
          id: "c23-c",
          type: "audio-choice",
          instruction: "Dengarkan pesanan di izakaya berikut, lalu jawab pertanyaan.",
          scenario: "Rekan kerja memesan menu berbagi untuk satu meja.",
          audio: "すみません、えだまめふたつと、うーろんちゃみっつ、おねがいします。",
          options: [
            "1 gelas",
            "2 gelas",
            "3 gelas",
            "4 gelas"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "うーろんちゃみっつ berarti 3 gelas teh oolong. ふたつ (2) adalah jumlah edamame, jangan tertukar keduanya."
        },
        {
          id: "c23-d",
          type: "audio-choice",
          instruction: "Dengarkan pertanyaan kasir berikut, lalu pilih maksudnya.",
          scenario: "Selesai makan siang berdua dengan teman, kalian berdiri di depan kasir.",
          audio: "おかいけいはごいっしょですか、べつべつですか？",
          options: [
            "Apakah mau tambah minuman lagi?",
            "Apakah mau makan di sini atau bawa pulang?",
            "Apakah sudah mengambil struk belanja?",
            "Apakah pembayarannya digabung atau terpisah?"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "ごいっしょ berarti digabung jadi satu tagihan, sedangkan べつべつ berarti bayar terpisah per orang."
        },
        {
          id: "c23-e",
          type: "type-answer",
          instruction: "Tulis pesanan dengan urutan jumlah yang benar.",
          scenario: "Di izakaya, kamu dan teman sepakat memesan 2 porsi edamame untuk berbagi.",
          prompt: "Pesan: 'Tolong 2 porsi edamame.'",
          accepted: ["えだまめふたつください", "えだまめふたつください。", "えだまめふたつおねがいします", "えだまめをふたつください", "えだまめ、ふたつください"],
          answer: "えだまめふたつください",
          answerRomaji: "Edamame futatsu kudasai",
          explain: "Urutan bahasa Jepang selalu NAMA MENU dulu baru JUMLAH (えだまめふたつ), bukan ふたつえだまめ."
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
        },
        {
          id: "c24-c",
          type: "audio-choice",
          instruction: "Dengarkan permintaan temanmu di kasir, lalu jawab pertanyaan.",
          scenario: "Setelah selesai membayar dengan kartu, Dina berbicara kepada kasir.",
          audio: "あのう、れしーとをいただけますか？",
          options: [
            "Menu makan siang",
            "Lap tangan basah",
            "Struk belanja biasa",
            "Sendok tambahan"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "れしーと adalah struk belanja biasa dari mesin kasir. Untuk kuitansi resmi berstempel perusahaan digunakan istilah yang berbeda."
        },
        {
          id: "c24-d",
          type: "audio-choice",
          instruction: "Dengarkan pertanyaan berikut, lalu pilih maksudnya.",
          scenario: "Saat makan ayam goreng karaage, rekan memanggil pelayan.",
          audio: "すみません、まよねーず、ありますか？",
          options: [
            "Di mana letak toilet?",
            "Apakah ada mayones?",
            "Apakah boleh bayar terpisah?",
            "Apakah menu ini pedas?"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 1,
          explain: "Pola (Barang) ありますか？ menanyakan ketersediaan barang mati atau bumbu di restoran. Jangan memakai いますか karena itu hanya untuk makhluk hidup."
        },
        {
          id: "c24-e",
          type: "type-answer",
          instruction: "Tulis ungkapan untuk meminta bon pembayaran.",
          scenario: "Kamu dan rekan sudah selesai makan malam di izakaya dan ingin membayar.",
          prompt: "Ucapkan dengan sopan: 'Minta bon / tagihannya, tolong.'",
          accepted: ["おかいけいおねがいします", "おかいけいおねがいします。", "おかいけいをおねがいします", "すみません、おかいけいおねがいします"],
          answer: "おかいけいおねがいします",
          answerRomaji: "Okaikei onegaishimasu",
          explain: "おかいけいおねがいします dipakai untuk meminta tagihan atau membayar di kasir. Biasakan mengucapkan ごちそうさまでした sebelumnya."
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
        },
        {
          id: "c25-c",
          type: "reading-choice",
          instruction: "Baca papan kedai berikut, lalu jawab pertanyaan.",
          materialTitle: "かんばん（Kedai Dekat Stasiun）",
          materialLines: [
            { jp: "そば・うどん", romaji: "Soba / Udon", id: "Kedai soba dan udon" },
            { jp: "食券機[しょっけんき]あり", romaji: "Shokkenki ari", id: "Tersedia mesin tiket makan" },
            { jp: "持[も]ち帰[かえ]り OK", romaji: "Mochikaeri OK", id: "Bisa bawa pulang" }
          ],
          question: "Fasilitas apa yang tersedia menurut papan kedai itu?",
          options: [
            "Hanya menerima pembayaran di dalam lantai dua",
            "Tidak boleh membawa pulang makanan",
            "Khusus menjual kopi dan roti",
            "Ada mesin tiket makan dan bisa bawa pulang"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "しょっけんきあり artinya tersedia mesin tiket makan, dan もちかえり OK artinya pesanan bisa dibungkus bawa pulang."
        },
        {
          id: "c25-d",
          type: "type-answer",
          instruction: "Tulis ajakan makan berdasarkan papan kedai.",
          scenario: "Kamu dan teman melihat papan kedai bertuliskan そば di depan stasiun.",
          prompt: "Tanyakan kepada teman dengan sopan: 'Mau makan soba?'",
          accepted: ["そば、たべますか", "そば、たべますか？", "そばをたべますか", "そばたべますか", "そば、たべませんか"],
          answer: "そば、たべますか",
          answerRomaji: "Soba, tabemasu ka",
          explain: "Gunakan pola N (を) たべますか？ untuk menanyakan apakah lawan bicara mau makan sesuatu. Dalam percakapan lisan partikel を sering dihilangkan."
        },
        {
          id: "c25-e",
          type: "type-answer",
          instruction: "Tulis pertanyaan tentang papan nama kedai.",
          scenario: "Kamu menunjuk sebuah papan kedai di seberang jalan yang belum kamu kenali.",
          prompt: "Tanyakan dengan sopan: 'Itu kedai apa?'",
          accepted: ["あれはなんのみせですか", "あれはなんのみせですか？", "あのかんばんはなんのみせですか", "あのかんばんはなんのみせですか？", "なんのみせですか"],
          answer: "あれはなんのみせですか",
          answerRomaji: "Are wa nan no mise desu ka",
          explain: "Gunakan あれ untuk benda/papan yang jauh dari pembicara dan lawan bicara, diikuti なんのみせですか (toko/kedai apa)."
        }
      ]
    }
  };
  const target = (window.MNN_IRODORI_A1_CANDO_TESTS = window.MNN_IRODORI_A1_CANDO_TESTS || {});
  Object.keys(tests).forEach((key) => { target[key] = tests[key]; });
})();
