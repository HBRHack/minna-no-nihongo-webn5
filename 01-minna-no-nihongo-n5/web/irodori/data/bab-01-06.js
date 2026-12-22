/* Irodori A1 (にゅうもん) — Gelombang 1: Topik 1–3 · Bab 1–6 · Can-do 01–25
 * Adaptasi orisinal berbahasa Indonesia untuk situasi hidup & kerja di Jepang.
 * Mode percakapan Kana murni: 100% Hiragana & Katakana (0 Kanji), audio kana murni, romaji & arti lengkap.
 */
(function (root) {
  "use strict";

  const L = (root.MNN_IRODORI_A1_LESSONS = root.MNN_IRODORI_A1_LESSONS || {});

  /* =========================================================================
   * BAB 1 — おはようございます (Can-do 01–04)
   * ========================================================================= */
  L[1] = {
    dialogs: [
      {
        title: "Dialog 1 · Sapa Pagi & Siang di Tempat Kerja",
        context: "Raka bertemu rekan kerja di pagi hari saat masuk shift, lalu menyapa staf bagian lain pada siang hari.",
        lines: [
          {
            speaker: "Raka",
            jp: "おはようございます！",
            romaji: "Ohayou gozaimasu!",
            id: "Selamat pagi!",
            audio: "おはようございます！"
          },
          {
            speaker: "Tanaka",
            jp: "おはようございます。きょうもよろしくおねがいします。",
            romaji: "Ohayou gozaimasu. Kyou mo yoroshiku onegaishimasu.",
            id: "Selamat pagi. Mohon kerja samanya hari ini juga, ya.",
            audio: "おはようございます。きょうもよろしくおねがいします。"
          },
          {
            speaker: "Raka",
            jp: "こんにちは！おげんきですか？",
            romaji: "Konnichiwa! Ogenki desu ka?",
            id: "Halo / selamat siang! Apa kabar?",
            audio: "こんにちは！おげんきですか？"
          },
          {
            speaker: "Sato",
            jp: "はい、げんきです。ありがとうございます。",
            romaji: "Hai, genki desu. Arigatou gozaimasu.",
            id: "Ya, saya sehat. Terima kasih.",
            audio: "はい、げんきです。ありがとうございます。"
          }
        ]
      },
      {
        title: "Dialog 2 · Pamit Pulang Kerja",
        context: "Shift Raka selesai lebih dulu dari rekan-rekannya, sehingga ia berpamitan sebelum meninggalkan ruangan.",
        lines: [
          {
            speaker: "Raka",
            jp: "おさきにしつれいします。",
            romaji: "Osaki ni shitsurei shimasu.",
            id: "Permisi, saya pulang duluan, ya.",
            audio: "おさきにしつれいします。"
          },
          {
            speaker: "Tanaka",
            jp: "おつかれさまでした。またあした！",
            romaji: "Otsukaresama deshita. Mata ashita!",
            id: "Terima kasih atas kerja kerasnya hari ini. Sampai besok!",
            audio: "おつかれさまでした。またあした！"
          },
          {
            speaker: "Raka",
            jp: "おつかれさまでした。じゃあ、またあした！",
            romaji: "Otsukaresama deshita. Jaa, mata ashita!",
            id: "Terima kasih juga atas kerja kerasnya. Kalau begitu, sampai besok!",
            audio: "おつかれさまでした。じゃあ、またあした！"
          }
        ]
      },
      {
        title: "Dialog 3 · Terima Kasih & Minta Maaf",
        context: "Seorang rekan memungut pulpen Raka yang jatuh, lalu Raka tanpa sengaja menyenggol kotak kosong di lorong.",
        lines: [
          {
            speaker: "Sato",
            jp: "これ、おちましたよ。",
            romaji: "Kore, ochimashita yo.",
            id: "Ini, jatuh tadi, lho.",
            audio: "これ、おちましたよ。"
          },
          {
            speaker: "Raka",
            jp: "あっ、すみません！ありがとうございます。",
            romaji: "A, sumimasen! Arigatou gozaimasu.",
            id: "Oh, maaf merepotkan! Terima kasih banyak.",
            audio: "あっ、すみません！ありがとうございます。"
          },
          {
            speaker: "Sato",
            jp: "いいえ、どういたしまして。",
            romaji: "Iie, dou itashimashite.",
            id: "Tidak apa-apa, sama-sama.",
            audio: "いいえ、どういたしまして。"
          },
          {
            speaker: "Raka",
            jp: "あ、ごめんなさい！だいじょうぶですか？",
            romaji: "A, gomennasai! Daijoubu desu ka?",
            id: "Aduh, maaf! Kamu tidak apa-apa?",
            audio: "あ、ごめんなさい！だいじょうぶですか？"
          }
        ]
      }
    ],
    phrases: [
      { jp: "おはようございます", romaji: "Ohayou gozaimasu", id: "Selamat pagi (sopan, juga dipakai saat pertama kali masuk shift di tempat kerja)", audio: "おはようございます" },
      { jp: "こんにちは", romaji: "Konnichiwa", id: "Halo / selamat siang", audio: "こんにちは" },
      { jp: "こんばんは", romaji: "Konbanwa", id: "Selamat malam (saat bertemu)", audio: "こんばんは" },
      { jp: "おやすみなさい", romaji: "Oyasuminasai", id: "Selamat tidur / selamat beristirahat malam", audio: "おやすみなさい" },
      { jp: "おさきにしつれいします", romaji: "Osaki ni shitsurei shimasu", id: "Permisi pulang duluan", audio: "おさきにしつれいします" },
      { jp: "おつかれさまでした", romaji: "Otsukaresama deshita", id: "Terima kasih atas kerja kerasnya", audio: "おつかれさまでした" },
      { jp: "ありがとうございます", romaji: "Arigatou gozaimasu", id: "Terima kasih banyak (sopan)", audio: "ありがとうございます" },
      { jp: "すみません", romaji: "Sumimasen", id: "Maaf / permisi / terima kasih sudah merepotkan", audio: "すみません" },
      { jp: "またあした", romaji: "Mata ashita", id: "Sampai ketemu besok", audio: "またあした" }
    ],
    grammarNotes: [
      {
        title: "Pola Salam Sopan vs Santai",
        formula: "Sapaan + ございます / でした (bentuk sopan)",
        explain: "Di tempat kerja atau kepada orang yang baru dikenal, selalu pakai bentuk sopan seperti おはようございます dan ありがとうございます. Kepada teman akrab, cukup versi pendeknya seperti おはよう atau ありがとう.",
        examples: [
          { jp: "おはよう！(ke teman akrab)", romaji: "Ohayou!", id: "Pagi!", audio: "おはよう" },
          { jp: "おはようございます。(ke atasan/rekan kerja)", romaji: "Ohayou gozaimasu.", id: "Selamat pagi.", audio: "おはようございます。" }
        ]
      },
      {
        title: "Tiga Fungsi Utama すみません",
        formula: "すみません = Permisi / Maaf / Terima kasih kecil",
        explain: "Selain untuk minta maaf ringan, すみません dipakai untuk memanggil staf restoran atau berterima kasih saat seseorang melakukan kebaikan kecil (misalnya membukakan pintu atau memungut barang jatuh).",
        examples: [
          { jp: "すみません、これおちましたよ。", romaji: "Sumimasen, kore ochimashita yo.", id: "Permisi, barang ini terjatuh.", audio: "すみません、これおちましたよ。" },
          { jp: "あ、すみません。たすかりました！", romaji: "A, sumimasen. Tasukarimashita!", id: "Oh, maaf merepotkan. Sangat membantu!", audio: "あ、すみません。たすかりました！" }
        ]
      }
    ],
    realWorldCards: [
      {
        title: "Stiker Chat (メッセージスタンプ)",
        kind: "Chat LINE / Stiker",
        layout: "stickers",
        note: "Dalam chat kerja atau grup teman di Jepang, stiker singkat sering dipakai untuk merespons cepat tanpa mengetik kalimat panjang.",
        lines: [
          { tag: "Pagi", jp: "おはよう！", romaji: "Ohayou!", id: "Selamat pagi! (santai)", audio: "おはよう！" },
          { tag: "Terima Kasih", jp: "ありがとう！", romaji: "Arigatou!", id: "Makasih banyak!", audio: "ありがとう！" },
          { tag: "Selesai Kerja", jp: "おつかれさま！", romaji: "Otsukaresama!", id: "Kerja bagus hari ini!", audio: "おつかれさま！" },
          { tag: "Minta Maaf", jp: "ごめんね", romaji: "Gomen ne", id: "Maaf ya (ke teman dekat)", audio: "ごめんね" },
          { tag: "Setuju", jp: "OK! わかりました", romaji: "OK! Wakarimashita", id: "Siap, sudah paham!", audio: "おーけー！わかりました" },
          { tag: "Pamit Chat", jp: "またね！", romaji: "Mata ne!", id: "Sampai nanti!", audio: "またね！" }
        ]
      }
    ],
    lifeTips: [
      {
        title: "Etika Membungkuk (おじぎ)",
        body: "Saat mengucapkan salam di Jepang, cukup condongkan tubuh sedikit ke depan sambil menjaga kontak mata sebentar di awal. Untuk sapaan santai ke rekan kerja cukup anggukan kecil sekitar 15 derajat, sedangkan untuk minta maaf serius atau ke pelanggan membungkuk lebih dalam (30–45 derajat)."
      },
      {
        title: "Kenapa Jarang Memakai さようなら?",
        body: "Di kehidupan sehari-hari dan tempat kerja, orang Jepang jarang mengucapkan さようなら kepada orang yang akan bertemu lagi keesokan harinya karena terasa seperti perpisahan lama. Lebih alami memakai おさきにしつれいします, おつかれさまでした, atau またあした!"
      },
      {
        title: "Bedanya すみません vs ごめんなさい",
        body: "すみません jauh lebih serbaguna dan aman untuk situasi kerja maupun ke orang yang belum akrab. ごめんなさい terasa lebih personal dan santai, jadi biasanya dipakai ke teman dekat, pasangan, atau keluarga."
      }
    ],
    quiz: [
      {
        prompt: "Shift kerja kamu sudah selesai, tetapi rekan satu tim masih bekerja. Kalimat pamit yang paling tepat adalah…",
        audio: "おさきにしつれいします",
        options: [
          "さようなら、またこんど！",
          "おさきにしつれいします。",
          "こんばんは、おげんきですか？",
          "どういたしまして。"
        ],
        optionRomajis: [
          "Sayounara, mata kondo!",
          "Osaki ni shitsurei shimasu.",
          "Konbanwa, ogenki desu ka?",
          "Dou itashimashite."
        ],
        answer: 1,
        explain: "おさきにしつれいします (osaki ni shitsurei shimasu) adalah ungkapan standar dan sopan saat pulang kerja lebih dulu daripada rekan lain."
      },
      {
        prompt: "Rekan kerja membantu membawakan barang berat dan berkata こちらにおきますね (saya taruh di sini ya). Balasan terbaikmu adalah…",
        audio: "ありがとうございます",
        options: [
          "おやすみなさい。",
          "すみません、ありがとうございます！",
          "ごめんね、またあした。",
          "こんにちは。"
        ],
        optionRomajis: [
          "Oyasuminasai.",
          "Sumimasen, arigatou gozaimasu!",
          "Gomen ne, mata ashita.",
          "Konnichiwa."
        ],
        answer: 1,
        explain: "Menggabungkan すみません dan ありがとうございます sangat alami di Jepang saat menerima bantuan karena menunjukkan rasa terima kasih sekaligus menghargai tenaga lawan bicara."
      },
      {
        prompt: "Kamu menerima stiker chat bertuliskan おつかれさま！ dari senior setelah jam kerja selesai. Makna yang paling tepat adalah…",
        audio: "おつかれさま",
        options: [
          "Maaf saya datang terlambat",
          "Terima kasih atas kerja kerasmu hari ini",
          "Sampai ketemu bulan depan",
          "Selamat pagi, apakah sudah makan?"
        ],
        optionRomajis: [
          "Maaf saya datang terlambat",
          "Terima kasih atas kerja kerasmu hari ini",
          "Sampai ketemu bulan depan",
          "Selamat pagi, apakah sudah makan?"
        ],
        answer: 1,
        explain: "おつかれさま (bentuk sopan: おつかれさまでした) berarti mengapresiasi usaha atau kerja keras lawan bicara hari itu."
      },
      {
        prompt: "Saat baru masuk ruang kerja jam 08.30 pagi, salam pertama yang diucapkan adalah…",
        audio: "おはようございます",
        options: [
          "こんにちは",
          "こんばんは",
          "おはようございます",
          "おやすみなさい"
        ],
        optionRomajis: [
          "Konnichiwa",
          "Konbanwa",
          "Ohayou gozaimasu",
          "Oyasuminasai"
        ],
        answer: 2,
        explain: "Di tempat kerja Jepang, おはようございます dipakai sepanjang pagi—bahkan saat pertama kali bertemu rekan shift siang/malam pun kadang tetap dipakai!"
      }
    ]
  };

  /* =========================================================================
   * BAB 2 — もういちど、おねがいします (Can-do 05–07)
   * ========================================================================= */
  L[2] = {
    dialogs: [
      {
        title: "Dialog 1 · Minta Ulang & Bicara Lebih Pelan",
        context: "Raka menerima penjelasan di loket balai kota namun kecepatan bicara petugas terlalu cepat.",
        lines: [
          {
            speaker: "Petugas",
            jp: "こちらにざいりゅうカードのばんごうをごきにゅうください。",
            romaji: "Kochira ni zairyuu kaado no bangou o gokinyuu kudasai.",
            id: "Silakan tulis nomor Kartu Izin Tinggal di bagian ini.",
            audio: "こちらにざいりゅうかーどのばんごうをごきにゅうください。"
          },
          {
            speaker: "Raka",
            jp: "すみません、もういちどおねがいします。",
            romaji: "Sumimasen, mou ichido onegaishimasu.",
            id: "Maaf, boleh diulangi sekali lagi?",
            audio: "すみません、もういちどおねがいします。"
          },
          {
            speaker: "Petugas",
            jp: "あ、しつれいしました。ここにカードのかずをかいてください。",
            romaji: "A, shitsurei shimashita. Koko ni kaado no kazu o kaite kudasai.",
            id: "Oh, maaf. Tolong tulis nomor kartunya di sini.",
            audio: "あ、しつれいしました。ここにかーどのかずをかいてください。"
          },
          {
            speaker: "Raka",
            jp: "もうすこしゆっくりおねがいします。メモします。",
            romaji: "Mou sukoshi yukkuri onegaishimasu. Memo shimasu.",
            id: "Tolong sedikit lebih pelan ya. Saya catat dulu.",
            audio: "もうすこしゆっくりおねがいします。めもします。"
          }
        ]
      },
      {
        title: "Dialog 2 · Tanya Bahasa yang Dipahami",
        context: "Raka bertemu tetangga baru di apartemen dan mereka mencari bahasa yang paling nyaman dipakai.",
        lines: [
          {
            speaker: "Tetangga",
            jp: "えいごがわかりますか？",
            romaji: "Eigo ga wakarimasu ka?",
            id: "Apakah kamu mengerti bahasa Inggris?",
            audio: "えいごがわかりますか？"
          },
          {
            speaker: "Raka",
            jp: "はい、すこしわかります。にほんごもすこしできます。",
            romaji: "Hai, sukoshi wakarimasu. Nihongo mo sukoshi dekimasu.",
            id: "Ya, saya mengerti sedikit. Bahasa Jepang juga bisa sedikit.",
            audio: "はい、すこしわかります。にほんごもすこしできます。"
          },
          {
            speaker: "Tetangga",
            jp: "すごいですね！わたしはインドネシアごがわかりません。",
            romaji: "Sugoi desu ne! Watashi wa Indoneshia-go ga wakarimasen.",
            id: "Hebat, ya! Saya tidak mengerti bahasa Indonesia.",
            audio: "すごいですね！わたしはいんどねしあごがわかりません。"
          }
        ]
      },
      {
        title: "Dialog 3 · Tanya Istilah Benda dalam Bahasa Jepang",
        context: "Raka menunjukkan foto alat kerja di HP kepada seniornya untuk menanyakan sebutannya.",
        lines: [
          {
            speaker: "Raka",
            jp: "すみません、これはにほんごでなんといいますか？",
            romaji: "Sumimasen, kore wa Nihongo de nan to iimasu ka?",
            id: "Permisi, ini disebut apa dalam bahasa Jepang?",
            audio: "すみません、これはにほんごでなんといいますか？"
          },
          {
            speaker: "Senior",
            jp: "それは「ホチキス」といいますよ。",
            romaji: "Sore wa 'hochikisu' to iimasu yo.",
            id: "Itu disebut 'hochikisu' (stapler), lho.",
            audio: "それはほちきすといいますよ。"
          },
          {
            speaker: "Raka",
            jp: "ホチキス、ですね。ありがとうございます！",
            romaji: "Hochikisu, desu ne. Arigatou gozaimasu!",
            id: "Hochikisu, ya. Terima kasih!",
            audio: "ほちきす、ですね。ありがとうございます！"
          }
        ]
      }
    ],
    phrases: [
      { jp: "もういちどおねがいします", romaji: "Mou ichido onegaishimasu", id: "Tolong ulangi sekali lagi", audio: "もういちどおねがいします" },
      { jp: "ゆっくりおねがいします", romaji: "Yukkuri onegaishimasu", id: "Tolong bicara lebih pelan", audio: "ゆっくりおねがいします" },
      { jp: "わかりました", romaji: "Wakarimashita", id: "Saya mengerti / paham", audio: "わかりました" },
      { jp: "わかりません", romaji: "Wakarimasen", id: "Saya tidak mengerti", audio: "わかりません" },
      { jp: "えいごがわかりますか？", romaji: "Eigo ga wakarimasu ka?", id: "Apakah mengerti bahasa Inggris?", audio: "えいごがわかりますか？" },
      { jp: "すこしわかります", romaji: "Sukoshi wakarimasu", id: "Mengerti sedikit", audio: "すこしわかります" },
      { jp: "これはにほんごでなんといいますか？", romaji: "Kore wa Nihongo de nan to iimasu ka?", id: "Ini dalam bahasa Jepang disebut apa?", audio: "これはにほんごでなんといいますか？" },
      { jp: "かいてください", romaji: "Kaite kudasai", id: "Tolong tuliskan", audio: "かいてください" }
    ],
    grammarNotes: [
      {
        title: "Menanyakan Nama Istilah: 〜は にほんごで なんと いいますか？",
        formula: "Benda (これ/それ) + は + (Bahasa) で + なんと いいますか？",
        explain: "Partikel で di sini menandai 'menggunakan bahasa apa'. Sangat berguna saat menunjuk barang asli, gambar, atau foto di HP untuk menambah kosakata langsung di tempat kerja.",
        examples: [
          { jp: "これはにほんごでなんといいますか？", romaji: "Kore wa Nihongo de nan to iimasu ka?", id: "Ini dalam bahasa Jepang disebut apa?", audio: "これはにほんごでなんといいますか？" },
          { jp: "「おにぎり」はえいごでなんといいますか？", romaji: "'Onigiri' wa Eigo de nan to iimasu ka?", id: "'Onigiri' dalam bahasa Inggris disebut apa?", audio: "おにぎりはえいごでなんといいますか？" }
        ]
      },
      {
        title: "Menyatakan Paham & Kemampuan Bahasa",
        formula: "(Bahasa) が わかります / すこし わかります / わかりません",
        explain: "Dengan kata kerja わかります (mengerti), objeknya memakai partikel が (bukan を). Tambahkan すこし (sedikit) agar terdengar rendah hati dan realistis.",
        examples: [
          { jp: "にほんごがすこしわかります。", romaji: "Nihongo ga sukoshi wakarimasu.", id: "Saya mengerti sedikit bahasa Jepang.", audio: "にほんごがすこしわかります。" },
          { jp: "ちゅうごくごはわかりません。", romaji: "Chuugokugo wa wakarimasen.", id: "Kalau bahasa Mandarin saya tidak mengerti.", audio: "ちゅうごくごはわかりません。" }
        ]
      }
    ],
    realWorldCards: [
      {
        title: "Kartu Frasa Penyelamat & Singkatan Jepang",
        kind: "Referensi Cepat",
        layout: "list",
        note: "Kata-kata singkatan ini dipakai setiap hari di percakapan maupun tanda petunjuk di Jepang.",
        lines: [
          { tag: "Singkatan", badge: "スマホ", jp: "スマートフォン → スマホ", romaji: "Sumaatofon → Sumaho", id: "Smartphone / ponsel pintar", audio: "すまほ" },
          { tag: "Singkatan", badge: "コンビニ", jp: "コンビニエンスストア → コンビニ", romaji: "Konbiniensu sutoa → Konbini", id: "Minimarket 24 jam", audio: "こんびに" },
          { tag: "Singkatan", badge: "バイト", jp: "アルバイト → バイト", romaji: "Arubaito → Baito", id: "Kerja paruh waktu", audio: "ばいと" },
          { tag: "Dokumen", badge: "WAJIB", jp: "ざいりゅうカード", romaji: "Zairyuu kaado", id: "Kartu Izin Tinggal — wajib selalu dibawa saat keluar rumah", audio: "ざいりゅうかーど" }
        ]
      }
    ],
    lifeTips: [
      {
        title: "Wajib Membawa ざいりゅうカード (Residence Card)",
        body: "Bagi warga asing yang tinggal di Jepang lebih dari 3 bulan, ざいりゅうカード wajib selalu dibawa ke mana pun (seperti KTP). Kartu ini juga sering diminta saat membuka rekening bank, daftar nomor HP, atau urusan balai kota."
      },
      {
        title: "Fokus Hiragana & Katakana untuk Percakapan",
        body: "Di jalur percakapan Irodori ini semua teks memakai ひらがな (tata bahasa & kata asli) dan カタカナ (kata serapan, menu, & nama asing) tanpa Kanji agar kamu bisa cepat membaca dan langsung latihan bicara & listening!"
      }
    ],
    quiz: [
      {
        prompt: "Senior menjelaskan aturan kerja terlalu cepat dan kamu belum sempat menangkap semuanya. Kalimat paling sopan untuk memintanya melambat adalah…",
        audio: "もうすこしゆっくりおねがいします",
        options: [
          "もうすこしゆっくりおねがいします。",
          "えいごはわかりません。",
          "これはにほんごでなんですか？",
          "わかりました、さようなら。"
        ],
        optionRomajis: [
          "Mou sukoshi yukkuri onegaishimasu.",
          "Eigo wa wakarimasen.",
          "Kore wa Nihongo de nan desu ka?",
          "Wakarimashita, sayounara."
        ],
        answer: 0,
        explain: "もうすこしゆっくりおねがいします artinya 'tolong sedikit lebih pelan ya'. Bisa ditambahkan もういちど jika ingin sekaligus diulang."
      },
      {
        prompt: "Kamu melihat alat pembersih di gudang dan ingin tahu nama Jepangnya sambil menunjuk alat itu. Kalimat yang tepat adalah…",
        audio: "これはにほんごでなんといいますか",
        options: [
          "これはいくらですか？",
          "これはにほんごでなんといいますか？",
          "にほんごがわかりますか？",
          "ここにかいてください。"
        ],
        optionRomajis: [
          "Kore wa ikura desu ka?",
          "Kore wa Nihongo de nan to iimasu ka?",
          "Nihongo ga wakarimasu ka?",
          "Koko ni kaite kudasai."
        ],
        answer: 1,
        explain: "Pola これはにほんごでなんといいますか？ langsung menanyakan sebutan suatu benda dalam bahasa Jepang."
      },
      {
        prompt: "Petugas bertanya: えいごがわかりますか？ Kamu paham bahasa Inggris sedikit saja. Jawaban paling pas adalah…",
        audio: "えいごがわかりますか",
        options: [
          "はい、インドネシアごです。",
          "はい、すこしわかります。",
          "いいえ、どういたしまして。",
          "おさきにしつれいします。"
        ],
        optionRomajis: [
          "Hai, Indoneshia-go desu.",
          "Hai, sukoshi wakarimasu.",
          "Iie, dou itashimashite.",
          "Osaki ni shitsurei shimasu."
        ],
        answer: 1,
        explain: "はい、すこしわかります menyatakan 'ya, saya mengerti sedikit' dengan sopan."
      },
      {
        prompt: "Dokumen resmi warga asing yang wajib selalu dibawa saat bepergian di Jepang adalah…",
        audio: "ざいりゅうかーど",
        options: [
          "コンビニ",
          "ホチキス",
          "ざいりゅうカード",
          "スタンプ"
        ],
        optionRomajis: [
          "Konbini",
          "Hochikisu",
          "Zairyuu kaado",
          "Sutanpu"
        ],
        answer: 2,
        explain: "ざいりゅうカード (Zairyuu Kaado / Residence Card) adalah kartu izin tinggal resmi yang wajib selalu dibawa oleh penduduk asing di Jepang."
      }
    ]
  };

  /* =========================================================================
   * BAB 3 — はじめまして (Can-do 08–11)
   * ========================================================================= */
  L[3] = {
    dialogs: [
      {
        title: "Dialog 1 · Perkenalan Hari Pertama Kerja",
        context: "Raka memperkenalkan diri di depan tim baru pada hari pertamanya bekerja di Jepang.",
        lines: [
          {
            speaker: "Raka",
            jp: "はじめまして。ラカともうします。インドネシアからきました。",
            romaji: "Hajimemashite. Raka to moushimasu. Indoneshia kara kimashita.",
            id: "Perkenalkan. Nama saya Raka. Saya datang dari Indonesia.",
            audio: "はじめまして。らかともうします。いんどねしあからきました。"
          },
          {
            speaker: "Raka",
            jp: "どうぞよろしくおねがいします。",
            romaji: "Douzo yoroshiku onegaishimasu.",
            id: "Mohon bimbingan dan kerja samanya.",
            audio: "どうぞよろしくおねがいします。"
          },
          {
            speaker: "Kobayashi",
            jp: "こばやしです。こちらこそよろしくおねがいします！",
            romaji: "Kobayashi desu. Kochira koso yoroshiku onegaishimasu!",
            id: "Saya Kobayashi. Saya juga mohon kerja samanya!",
            audio: "こばやしです。こちらこそよろしくおねがいします！"
          }
        ]
      },
      {
        title: "Dialog 2 · Menanyakan Asal Negara & Kota",
        context: "Saat istirahat makan siang, rekan kerja bertanya lebih lanjut tentang asal Raka.",
        lines: [
          {
            speaker: "Kobayashi",
            jp: "ラカさん、ごしゅっしんはどちらですか？",
            romaji: "Raka-san, goshusshin wa dochira desu ka?",
            id: "Raka, asalnya dari mana?",
            audio: "らかさん、ごしゅっしんはどちらですか？"
          },
          {
            speaker: "Raka",
            jp: "ジャカルタしゅっしんです。こばやしさんは？",
            romaji: "Jakaruta shusshin desu. Kobayashi-san wa?",
            id: "Saya berasal dari Jakarta. Kalau Kobayashi?",
            audio: "じゃかるたしゅっしんです。こばやしさんは？"
          },
          {
            speaker: "Kobayashi",
            jp: "わたしはおおさかです。",
            romaji: "Watashi wa Oosaka desu.",
            id: "Saya dari Osaka.",
            audio: "わたしはおおさかです。"
          }
        ]
      },
      {
        title: "Dialog 3 · Mengisi Formulir Pendaftaran",
        context: "Raka mendaftar menjadi anggota kelas bahasa daerah menggunakan formulir kertas atau tautan QR.",
        lines: [
          {
            speaker: "Staf",
            jp: "こちらのもうしこみしょにおなまえとでんわばんごうをごきにゅうください。QRコードでもにゅうりょくできます。",
            romaji: "Kochira no moushikomisho ni onamae to denwa bangou o gokinyuu kudasai. QR koodo demo nyuuryoku dekimasu.",
            id: "Silakan isi nama dan nomor telepon pada formulir ini. Bisa juga mengisi lewat kode QR.",
            audio: "こちらのもうしこみしょにおなまえとでんわばんごうをごきにゅうください。きゅーあーるこーどでもにゅうりょくできます。"
          },
          {
            speaker: "Raka",
            jp: "わかりました。せいねんがっぴはせいれきでいいですか？",
            romaji: "Wakarimashita. Seinengappi wa seireki de ii desu ka?",
            id: "Baik. Apakah tanggal lahirnya boleh ditulis dengan tahun Masehi?",
            audio: "わかりました。せいねんがっぴはせいれきでいいですか？"
          },
          {
            speaker: "Staf",
            jp: "はい、せいれきでだいじょうぶです。",
            romaji: "Hai, seireki de daijoubu desu.",
            id: "Ya, tahun Masehi tidak masalah.",
            audio: "はい、せいれきでだいじょうぶです。"
          }
        ]
      }
    ],
    phrases: [
      { jp: "はじめまして", romaji: "Hajimemashite", id: "Perkenalkan / senang bertemu pertama kali", audio: "はじめまして" },
      { jp: "〜ともうします", romaji: "~ to moushimasu", id: "Nama saya ~ (sangat sopan/formal)", audio: "ともうします" },
      { jp: "インドネシアからきました", romaji: "Indoneshia kara kimashita", id: "Saya datang dari Indonesia", audio: "いんどねしあからきました" },
      { jp: "どうぞよろしくおねがいします", romaji: "Douzo yoroshiku onegaishimasu", id: "Mohon kerja sama / bimbingannya", audio: "どうぞよろしくおねがいします" },
      { jp: "こちらこそよろしくおねがいします", romaji: "Kochira koso yoroshiku onegaishimasu", id: "Saya juga mohon kerja samanya", audio: "こちらこそよろしくおねがいします" },
      { jp: "しゅっしんはどちらですか？", romaji: "Shusshin wa dochira desu ka?", id: "Asalnya dari mana?", audio: "しゅっしんはどちらですか？" },
      { jp: "おなまえはなんですか？", romaji: "Onamae wa nan desu ka?", id: "Siapa namanya?", audio: "おなまえはなんですか？" },
      { jp: "もういちどおなまえをおねがいします", romaji: "Mou ichido onamae o onegaishimasu", id: "Boleh ulangi namanya sekali lagi?", audio: "もういちどおなまえをおねがいします" }
    ],
    grammarNotes: [
      {
        title: "Kerangka Perkenalan Diri 3 Langkah",
        formula: "はじめまして。→ (Nama) です / ともうします。→ (Negara) からきました。→ よろしくおねがいします。",
        explain: "Cukup 3 kalimat pendek ini untuk perkenalan yang rapi dan sopan. Untuk diri sendiri, jangan pernah menambahkan 〜さん setelah nama sendiri!",
        examples: [
          { jp: "はじめまして。アミナです。インドネシアからきました。", romaji: "Hajimemashite. Amina desu. Indoneshia kara kimashita.", id: "Perkenalkan. Saya Amina. Saya datang dari Indonesia.", audio: "はじめまして。あみなです。いんどねしあからきました。" },
          { jp: "よろしくおねがいします。", romaji: "Yoroshiku onegaishimasu.", id: "Mohon kerja samanya.", audio: "よろしくおねがいします。" }
        ]
      },
      {
        title: "Tanya Asal dengan Sopan",
        formula: "(Negara/Kota) + しゅっしんです / からきました",
        explain: "Saat bertanya asal kepada orang lain, どちら adalah versi lebih sopan dari どこ.",
        examples: [
          { jp: "ごしゅっしんはどちらですか？", romaji: "Goshusshin wa dochira desu ka?", id: "Asal Anda dari mana?", audio: "ごしゅっしんはどちらですか？" },
          { jp: "バンドンしゅっしんです。", romaji: "Bandon shusshin desu.", id: "Saya asal Bandung.", audio: "ばんどんしゅっしんです。" }
        ]
      }
    ],
    realWorldCards: [
      {
        title: "Name Tag Karyawan / Peserta (なふだ)",
        kind: "Kartu Nama Dada",
        layout: "nametag",
        note: "Nama asing biasanya ditulis dalam Katakana agar rekan kerja dan pelanggan mudah memanggil dengan benar.",
        lines: [
          { tag: "ぶしょ · Divisi", badge: "スタッフ", jp: "しょくひんサービスぶ", romaji: "Shokuhin saabisu-bu", id: "Divisi Layanan Makanan", audio: "しょくひんさーびすぶ" },
          { tag: "なまえ · Nama", jp: "ラカ・プラタマ", romaji: "Raka Puratama", id: "Nama panggilan yang mudah dibaca staf", audio: "らか、ぷらたま" },
          { tag: "しゅっしん · Asal", jp: "インドネシア（ジャカルタ）", romaji: "Indoneshia (Jakaruta)", id: "Indonesia (Jakarta)", audio: "いんどねしあ、じゃかるた" }
        ]
      },
      {
        title: "Formulir Data Diri (もうしこみしょ)",
        kind: "Formulir / QR Online",
        layout: "form",
        note: "Banyak balai kota, klinik, dan gym modern (2025–2026) kini memakai formulir online lewat QR, namun istilah kolomnya tetap sama persis dengan versi kertas.",
        lines: [
          { tag: "Kolom 1", badge: "Wajib", jp: "しめい（ふりがな）", romaji: "Shimei (furigana)", id: "Nama lengkap beserta cara baca hiragana/katakana", audio: "しめい、ふりがな" },
          { tag: "Kolom 2", badge: "Wajib", jp: "せいねんがっぴ", romaji: "Seinengappi", id: "Tanggal lahir (contoh: 2001ねん5がつ12にち)", audio: "せいねんがっぴ" },
          { tag: "Kolom 3", badge: "Wajib", jp: "じゅうしょ・〒", romaji: "Juusho", id: "Alamat lengkap diawali kode pos 7 digit", audio: "じゅうしょ" },
          { tag: "Kolom 4", badge: "Wajib", jp: "でんわばんごう・メール", romaji: "Denwa bangou / meeru", id: "Nomor HP Jepang dan alamat email aktif", audio: "でんわばんごう、めーる" }
        ]
      }
    ],
    lifeTips: [
      {
        title: "Cara Memanggil Orang: 〜さん",
        body: "Di Jepang, hampir selalu tambahkan 〜さん di belakang nama keluarga atau nama panggilan orang lain (contoh: たなかさん, ラカさん). Jangan pernah memakai 〜さん untuk nama diri sendiri, dan hindari memanggil tanpa akhiran kecuali diminta langsung oleh teman dekat."
      },
      {
        title: "Era Tahun Jepang (れいわ / へいせい)",
        body: "Di dokumen resmi seperti formulir bank atau balai kota, sering tertulis era Jepang: れいわ (Reiwa, 2019–sekarang; 2026 = れいわ8ねん) dan へいせい (Heisei, 1989–2019). Simpan konversi tahun lahirmu di catatan HP agar cepat mengisi formulir!"
      },
      {
        title: "Kota-kota Besar Jepang",
        body: "Empat kota utama yang sering disebut saat perkenalan: とうきょう (ibu kota, timur), おおさか (kuliner & ramah, barat), なごや (industri otomotif, tengah), dan ふくおか (pintu gerbang Kyushu, selatan)."
      }
    ],
    quiz: [
      {
        prompt: "Pada formulir pendaftaran (もうしこみしょ), kolom yang meminta kamu mengisi tanggal lahir adalah…",
        audio: "せいねんがっぴ",
        options: [
          "じゅうしょ",
          "でんわばんごう",
          "せいねんがっぴ",
          "しゅっしん"
        ],
        optionRomajis: [
          "Juusho",
          "Denwa bangou",
          "Seinengappi",
          "Shusshin"
        ],
        answer: 2,
        explain: "せいねんがっぴ (seinengappi) berarti tanggal lahir (ねん = tahun, がつ = bulan, にち = hari)."
      },
      {
        prompt: "Kalimat perkenalan diri yang PALING BENAR secara etika Jepang adalah…",
        audio: "はじめまして。らかです。",
        options: [
          "はじめまして。ラカさんです。",
          "はじめまして。ラカです。よろしくおねがいします。",
          "さようなら。ラカともうします。",
          "おさきにしつれいします。インドネシアです。"
        ],
        optionRomajis: [
          "Hajimemashite. Raka-san desu.",
          "Hajimemashite. Raka desu. Yoroshiku onegaishimasu.",
          "Sayounara. Raka to moushimasu.",
          "Osaki ni shitsurei shimasu. Indoneshia desu."
        ],
        answer: 1,
        explain: "Jangan menambahkan 〜さん pada nama diri sendiri. Gunakan はじめまして。ラカです。よろしくおねがいします。"
      },
      {
        prompt: "Jika tahun 2026 dalam kalender Jepang (れいわ) dimulai dari 2019 = れいわがんねん (tahun 1), maka 2026 adalah…",
        audio: "れいわはちねん",
        options: [
          "れいわ6ねん",
          "れいわ7ねん",
          "れいわ8ねん",
          "へいせい8ねん"
        ],
        optionRomajis: [
          "Reiwa 6-nen",
          "Reiwa 7-nen",
          "Reiwa 8-nen",
          "Heisei 8-nen"
        ],
        answer: 2,
        explain: "Rumus cepat れいわ: tahun Masehi dikurangi 2018. Jadi 2026 - 2018 = れいわ8ねん!"
      },
      {
        prompt: "Rekan kerja berkata どうぞよろしくおねがいします！ Balasan yang ramah dan alami adalah…",
        audio: "こちらこそよろしくおねがいします",
        options: [
          "こちらこそよろしくおねがいします。",
          "いいえ、わかりません。",
          "おやすみなさい。",
          "ジャカルタしゅっしんですか？"
        ],
        optionRomajis: [
          "Kochira koso yoroshiku onegaishimasu.",
          "Iie, wakarimasen.",
          "Oyasuminasai.",
          "Jakaruta shusshin desu ka?"
        ],
        answer: 0,
        explain: "こちらこそ berarti 'justru saya juga / sama-sama', pasangan ideal untuk membalas よろしくおねがいします."
      }
    ]
  };

  /* =========================================================================
   * BAB 4 — とうきょうにすんでいます (Can-do 12–15)
   * ========================================================================= */
  L[4] = {
    dialogs: [
      {
        title: "Dialog 1 · Keluarga & Tempat Tinggal",
        context: "Saat ngobrol santai setelah jam kerja, Yuki menanyakan tempat tinggal dan keluarga Raka.",
        lines: [
          {
            speaker: "Yuki",
            jp: "ラカさんはいま、どこにすんでいますか？",
            romaji: "Raka-san wa ima, doko ni sunde imasu ka?",
            id: "Raka sekarang tinggal di mana?",
            audio: "らかさんはいま、どこにすんでいますか？"
          },
          {
            speaker: "Raka",
            jp: "とうきょうのあだちくにすんでいます。",
            romaji: "Toukyou no Adachi-ku ni sunde imasu.",
            id: "Saya tinggal di Adachi-ku, Tokyo.",
            audio: "とうきょうのあだちくにすんでいます。"
          },
          {
            speaker: "Yuki",
            jp: "ごかぞくといっしょですか？",
            romaji: "Gokazoku to issho desu ka?",
            id: "Apakah tinggal bersama keluarga?",
            audio: "ごかぞくといっしょですか？"
          },
          {
            speaker: "Raka",
            jp: "いいえ、ひとりですんでいます。かぞくは4にんで、インドネシアにいます。",
            romaji: "Iie, hitori de sunde imasu. Kazoku wa yonin de, Indoneshia ni imasu.",
            id: "Tidak, saya tinggal sendiri. Keluarga saya berempat, ada di Indonesia.",
            audio: "いいえ、ひとりですんでいます。かぞくはよにんで、いんどねしあにいます。"
          }
        ]
      },
      {
        title: "Dialog 2 · Menunjukkan Foto Keluarga & Hewan Peliharaan",
        context: "Raka menunjukkan foto adik dan kucing kesayangannya dari layar HP.",
        lines: [
          {
            speaker: "Raka",
            jp: "これ、わたしのかぞくのしゃしんです。ちちとははといもうとです。",
            romaji: "Kore, watashi no kazoku no shashin desu. Chichi to haha to imouto desu.",
            id: "Ini foto keluarga saya. Ada ayah, ibu, dan adik perempuan saya.",
            audio: "これ、わたしのかぞくのしゃしんです。ちちとははといもうとです。"
          },
          {
            speaker: "Yuki",
            jp: "すてきなしゃしんですね！いもうとさんはなんさいですか？",
            romaji: "Suteki na shashin desu ne! Imouto-san wa nansai desu ka?",
            id: "Foto yang hangat ya! Adik perempuanmu umur berapa?",
            audio: "すてきなしゃしんですね！いもうとさんはなんさいですか？"
          },
          {
            speaker: "Raka",
            jp: "いもうとははたちです。そして、このこはうちのねこです。",
            romaji: "Imouto wa hatachi desu. Soshite, kono ko wa uchi no neko desu.",
            id: "Adik saya berumur 20 tahun. Lalu, yang ini kucing kami.",
            audio: "いもうとははたちです。そして、このこはうちのねこです。"
          },
          {
            speaker: "Yuki",
            jp: "わあ、かわいいですね！",
            romaji: "Waa, kawaii desu ne!",
            id: "Wah, lucu sekali ya!",
            audio: "わあ、かわいいですね！"
          }
        ]
      }
    ],
    phrases: [
      { jp: "とうきょうにすんでいます", romaji: "Toukyou ni sunde imasu", id: "Saya tinggal di Tokyo", audio: "とうきょうにすんでいます" },
      { jp: "ひとりですんでいます", romaji: "Hitori de sunde imasu", id: "Saya tinggal sendiri", audio: "ひとりですんでいます" },
      { jp: "かぞくは4にんです", romaji: "Kazoku wa yonin desu", id: "Keluarga saya 4 orang", audio: "かぞくはよにんです" },
      { jp: "ちちとははがいます", romaji: "Chichi to haha ga imasu", id: "Ada ayah dan ibu", audio: "ちちとははがいます" },
      { jp: "いもうとははたちです", romaji: "Imouto wa hatachi desu", id: "Adik perempuan saya berusia 20 tahun", audio: "いもうとははたちです" },
      { jp: "ねこをかっています", romaji: "Neko o katte imasu", id: "Saya memelihara kucing", audio: "ねこをかっています" },
      { jp: "これはかぞくのしゃしんです", romaji: "Kore wa kazoku no shashin desu", id: "Ini foto keluarga saya", audio: "これはかぞくのしゃしんです" },
      { jp: "かわいいですね！", romaji: "Kawaii desu ne!", id: "Lucu sekali, ya!", audio: "かわいいですね！" }
    ],
    grammarNotes: [
      {
        title: "Menyatakan Tempat Tinggal: 〜に すんでいます",
        formula: "(Nama Kota/Negara) + に + すんでいます",
        explain: "Gunakan bentuk 〜ています (sunde imasu) untuk kondisi tempat tinggal saat ini—bukan bentuk kamus atau masu biasa. Untuk menyatakan bersama siapa, gunakan 〜と atau ひとりで (sendiri).",
        examples: [
          { jp: "よこはまにすんでいます。", romaji: "Yokohama ni sunde imasu.", id: "Saya tinggal di Yokohama.", audio: "よこはまにすんでいます。" },
          { jp: "あねとすんでいます。", romaji: "Ane to sunde imasu.", id: "Saya tinggal bersama kakak perempuan.", audio: "あねとすんでいます。" }
        ]
      },
      {
        title: "Keluarga Sendiri vs Keluarga Orang Lain",
        formula: "Sendiri: ちち・はは・あに・あね・おとうと・いもうと",
        explain: "Saat menceritakan keluarga sendiri kepada orang lain, pakai bentuk sederhana (ちち, はは). Saat menyebut keluarga lawan bicara, pakai bentuk hormat (おとうさん, おかあさん, おにいさん, おねえさん).",
        examples: [
          { jp: "あにはおおさかにいます。", romaji: "Ani wa Oosaka ni imasu.", id: "Kakak laki-laki saya ada di Osaka.", audio: "あにはおおさかにいます。" },
          { jp: "おねえさんはおげんきですか？", romaji: "Onee-san wa ogenki desu ka?", id: "Apakah kakak perempuanmu sehat?", audio: "おねえさんはおげんきですか？" }
        ]
      }
    ],
    realWorldCards: [
      {
        title: "Postingan Profil Sosmed Singkat",
        kind: "Postingan SNS",
        layout: "sns",
        note: "Contoh bio dan caption pendek ala pengguna Jepang di media sosial yang sering muncul saat berkenalan.",
        lines: [
          { tag: "@nina_jp", badge: "Bio", jp: "インドネシアしゅっしん🇮🇩 いまはちばにすんでいます。", romaji: "Indoneshia shusshin. Ima wa Chiba ni sunde imasu.", id: "Asal Indonesia. Sekarang tinggal di Chiba.", audio: "いんどねしあしゅっしん。いまはちばにすんでいます。" },
          { tag: "Caption Foto", badge: "♥ 24", jp: "これはじっかのねこ「モチ」です！2さいです。", romaji: "Kore wa jikka no neko 'Mochi' desu! Nisai desu.", id: "Ini kucing di rumah orang tua, 'Mochi'! Umurnya 2 tahun.", audio: "これはじっかのねこ、もちです！にさいです。" },
          { tag: "Komentar", jp: "モモ: わあ、めっちゃかわいい！あいたい！", romaji: "Momo: Waa, meccha kawaii! Aitai!", id: "Momo: Wah, lucu banget! Pengin ketemu!", audio: "わあ、めっちゃかわいい！あいたい！" }
        ]
      }
    ],
    lifeTips: [
      {
        title: "Etika Menanyakan Umur di Jepang",
        body: "Di Jepang, menanyakan umur kepada orang yang baru dikenal (apalagi atasan atau rekan perempuan) sering dianggap kurang sopan bila tanpa alasan jelas. Jika perlu tahu untuk keperluan administrasi, pakai bahasa halus おいくつですか？ alih-alih なんさいですか？."
      },
      {
        title: "Geografi Singkat Jepang: 4 Pulau Utama",
        body: "Dari utara ke selatan, Jepang terdiri atas 4 pulau besar: ほっかいどう (paling utara, terkenal salju & susu), ほんしゅう (terbesar: Tokyo, Osaka, Kyoto), しこく (pulau tenang di barat daya), dan きゅうしゅう (paling selatan: Fukuoka & banyak onsen)."
      }
    ],
    quiz: [
      {
        prompt: "Bagaimana cara menyatakan 'Saya tinggal di Nagoya' dengan pola yang paling alami?",
        audio: "なごやにすんでいます",
        options: [
          "なごやにすんでいます。",
          "なごやですみます。",
          "なごやはきました。",
          "なごやからすみました。"
        ],
        optionRomajis: [
          "Nagoya ni sunde imasu.",
          "Nagoya de sumimasu.",
          "Nagoya wa kimashita.",
          "Nagoya kara sumimashita."
        ],
        answer: 0,
        explain: "Gunakan partikel に dan bentuk sedang berlangsung すんでいます untuk menyatakan lokasi tempat tinggal saat ini."
      },
      {
        prompt: "Sebutan khusus untuk usia 20 tahun dalam percakapan bahasa Jepang adalah…",
        audio: "はたち",
        options: [
          "にじゅっさい",
          "はつか",
          "はたち",
          "ふたつ"
        ],
        optionRomajis: [
          "nijussai",
          "hatsuka",
          "hatachi",
          "futatsu"
        ],
        answer: 2,
        explain: "はたち (hatachi) adalah sebutan khusus untuk umur 20 tahun. (はつか adalah tanggal 20!)."
      },
      {
        prompt: "Kamu ingin menceritakan bahwa ayahmu (sendiri) tinggal di Surabaya. Sebutan yang tepat untuk 'ayah saya' adalah…",
        audio: "ちちはすらばやにすんでいます",
        options: [
          "おとうさん",
          "ちち",
          "おにいさん",
          "あに"
        ],
        optionRomajis: [
          "Otousan",
          "Chichi",
          "Oniisan",
          "Ani"
        ],
        answer: 1,
        explain: "Saat bercerita ke orang luar tentang ayah sendiri, gunakan ちち (chichi), bukan おとうさん."
      },
      {
        prompt: "Urutan 4 pulau utama Jepang dari utara ke selatan adalah…",
        audio: "ほっかいどう、ほんしゅう、しこく、きゅうしゅう",
        options: [
          "きゅうしゅう → しこく → ほんしゅう → ほっかいどう",
          "ほっかいどう → ほんしゅう → しこく → きゅうしゅう",
          "ほんしゅう → ほっかいどう → きゅうしゅう → しこく",
          "しこく → きゅうしゅう → ほんしゅう → ほっかいどう"
        ],
        optionRomajis: [
          "Kyuushuu → Shikoku → Honshuu → Hokkaidou",
          "Hokkaidou → Honshuu → Shikoku → Kyuushuu",
          "Honshuu → Hokkaidou → Kyuushuu → Shikoku",
          "Shikoku → Kyuushuu → Honshuu → Hokkaidou"
        ],
        answer: 1,
        explain: "Dari utara ke selatan: ほっかいどう (paling utara), ほんしゅう (tengah), しこく (barat daya), dan きゅうしゅう (paling selatan)."
      }
    ]
  };

  /* =========================================================================
   * BAB 5 — さかな、すきですか？ (Can-do 16–20)
   * ========================================================================= */
  L[5] = {
    dialogs: [
      {
        title: "Dialog 1 · Makanan Suka, Tidak Suka, & Menolak Halus",
        context: "Saat makan bersama rekan di kantin, mereka membicarakan selera makan dan makanan Jepang.",
        lines: [
          {
            speaker: "Kenji",
            jp: "ラカさん、さかな、すきですか？",
            romaji: "Raka-san, sakana, suki desu ka?",
            id: "Raka, apakah suka ikan?",
            audio: "らかさん、さかな、すきですか？"
          },
          {
            speaker: "Raka",
            jp: "はい、すきです！でも、わさびは、ちょっと…",
            romaji: "Hai, suki desu! Demo, wasabi wa, chotto...",
            id: "Ya, suka! Tapi kalau wasabi, agak kurang bisa…",
            audio: "はい、すきです！でも、わさびは、ちょっと"
          },
          {
            speaker: "Kenji",
            jp: "なるほど！なっとうはどうですか？",
            romaji: "Naruhodo! Nattou wa dou desu ka?",
            id: "Oh begitu! Kalau natto bagaimana?",
            audio: "なるほど！なっとうはどうですか？"
          },
          {
            speaker: "Raka",
            jp: "まだたべたことがないです。こんどためしてみたいです。",
            romaji: "Mada tabeta koto ga nai desu. Kondo tameshite mitai desu.",
            id: "Belum pernah coba. Lain kali ingin mencoba.",
            audio: "まだたべたことがないです。こんどためしてみたいです。"
          }
        ]
      },
      {
        title: "Dialog 2 · Menawarkan Minuman",
        context: "Rekan kerja mengundang Raka ke ruang istirahat dan menawarkan minuman hangat.",
        lines: [
          {
            speaker: "Yuki",
            jp: "コーヒーとこうちゃ、どちらがいいですか？",
            romaji: "Koohii to koucha, dochira ga ii desu ka?",
            id: "Kopi atau teh hitam, lebih suka yang mana?",
            audio: "こーひーとこうちゃ、どちらがいいですか？"
          },
          {
            speaker: "Raka",
            jp: "おちゃをおねがいします。ありがとうございます。",
            romaji: "Ocha o onegaishimasu. Arigatou gozaimasu.",
            id: "Boleh teh hijau saja. Terima kasih.",
            audio: "おちゃをおねがいします。ありがとうございます。"
          },
          {
            speaker: "Yuki",
            jp: "はい、どうぞ！つめたいの？あたたかいの？",
            romaji: "Hai, douzo! Tsumetai no? Atatakai no?",
            id: "Ini, silakan! Yang dingin atau yang hangat?",
            audio: "はい、どうぞ！つめたいの？あたたかいの？"
          },
          {
            speaker: "Raka",
            jp: "あたたかいのをおねがいします。",
            romaji: "Atatakai no o onegaishimasu.",
            id: "Yang hangat saja, tolong.",
            audio: "あたたかいのをおねがいします。"
          }
        ]
      },
      {
        title: "Dialog 3 · Kebiasaan Sarapan",
        context: "Di pagi hari sebelum mulai kerja, mereka ngobrol singkat tentang menu sarapan.",
        lines: [
          {
            speaker: "Kenji",
            jp: "ラカさんはあさごはん、いつもなにをたべますか？",
            romaji: "Raka-san wa asagohan, itsumo nani o tabemasu ka?",
            id: "Raka biasanya sarapan apa?",
            audio: "らかさんはあさごはん、いつもなにをたべますか？"
          },
          {
            speaker: "Raka",
            jp: "パンとたまごをたべます。ときどきくだものもたべます。",
            romaji: "Pan to tamago o tabemasu. Tokidoki kudamono mo tabemasu.",
            id: "Saya makan roti dan telur. Kadang-kadang makan buah juga.",
            audio: "ぱんとたまごをたべます。ときどきくだものもたべます。"
          },
          {
            speaker: "Kenji",
            jp: "いいあさごはんですね。わたしはいつもごはんとみそしるです。",
            romaji: "Ii asagohan desu ne. Watashi wa itsumo gohan to misoshiru desu.",
            id: "Sarapan yang enak ya. Saya biasanya nasi dan sup miso.",
            audio: "いいあさごはんですね。わたしはいつもごはんとみそしるです。"
          }
        ]
      }
    ],
    phrases: [
      { jp: "さかながすきです", romaji: "Sakana ga suki desu", id: "Saya suka ikan", audio: "さかながすきです" },
      { jp: "わさびは、ちょっと…", romaji: "Wasabi wa, chotto...", id: "Kalau wasabi, agak kurang cocok… (penolakan halus)", audio: "わさびは、ちょっと" },
      { jp: "からいりょうりがだいすきです", romaji: "Karai ryouri ga daisuki desu", id: "Saya sangat suka makanan pedas", audio: "からいりょうりがだいすきです" },
      { jp: "ぶたにくはたべられません", romaji: "Butaniku wa taberaremasen", id: "Saya tidak bisa makan daging babi", audio: "ぶたにくはたべられません" },
      { jp: "ぶたにくやおさけははいっていますか？", romaji: "Butaniku ya osake wa haitte imasu ka?", id: "Apakah mengandung daging babi atau alkohol?", audio: "ぶたにくやおさけははいっていますか？" },
      { jp: "つめたいみずをおねがいします", romaji: "Tsumetai mizu o onegaishimasu", id: "Tolong air dingin", audio: "つめたいみずをおねがいします" },
      { jp: "あさごはんはパンとたまごです", romaji: "Asagohan wa pan to tamago desu", id: "Sarapan saya roti dan telur", audio: "あさごはんはぱんとたまごです" },
      { jp: "おいしそうですね！", romaji: "Oishisou desu ne!", id: "Kelihatannya enak sekali!", audio: "おいしそうですね！" }
    ],
    grammarNotes: [
      {
        title: "Menolak Makanan dengan Halus: 〜は、ちょっと…",
        formula: "(Makanan/Bahan) + は、ちょっと…",
        explain: "Orang Jepang jarang langsung bilang きらいです (benci) di depan teman makan. Mengatakan 〜は、ちょっと… adalah cara sopan untuk menyampaikan bahwa kamu tidak suka atau tidak bisa memakannya.",
        examples: [
          { jp: "なまのさかなは、ちょっと…", romaji: "Nama no sakana wa, chotto...", id: "Kalau ikan mentah, saya agak kurang bisa…", audio: "なまのさかなは、ちょっと" },
          { jp: "あまいコーヒーは、ちょっと…", romaji: "Amai koohii wa, chotto...", id: "Kalau kopi manis, agak kurang suka…", audio: "あまいこーひーは、ちょっと" }
        ]
      },
      {
        title: "Memilih Salah Satu dari Dua Tawaran",
        formula: "(A) と (B)、どちらが いいですか？ → (A) が いいです",
        explain: "Saat menawarkan dua minuman atau menu, gunakan どちら (yang mana dari dua pilihan).",
        examples: [
          { jp: "みずとおちゃ、どちらがいいですか？", romaji: "Mizu to ocha, dochira ga ii desu ka?", id: "Air atau teh, mau yang mana?", audio: "みずとおちゃ、どちらがいいですか？" },
          { jp: "おみずがいいです。", romaji: "Omizu ga ii desu.", id: "Air putih saja.", audio: "おみずがいいです。" }
        ]
      }
    ],
    realWorldCards: [
      {
        title: "Postingan Foto Makanan & Komentar Singkat",
        kind: "Postingan SNS",
        layout: "sns",
        note: "Caption singkat makanan yang sering muncul di media sosial maupun grup chat kantor.",
        lines: [
          { tag: "Foto · Makan Siang", badge: "♥ 41", jp: "きょうのおひるごはんはてんぷらうどんです！さいこう！", romaji: "Kyou no ohirugohan wa tempura udon desu! Saikou!", id: "Makan siang hari ini udon tempura! Mantap banget!", audio: "きょうのおひるごはんはてんぷらうどんです！さいこう！" },
          { tag: "Komentar 1", jp: "ケンジ: おいしそう！どこのおみせですか？", romaji: "Kenji: Oishisou! Doko no omise desu ka?", id: "Kenji: Kelihatannya enak! Kedai yang mana?", audio: "おいしそう！どこのおみせですか？" },
          { tag: "Komentar 2", jp: "サト: からいですか？わたしもいってみたいです。", romaji: "Sato: Karai desu ka? Watashi mo itte mitai desu.", id: "Sato: Apakah pedas? Aku juga pengin coba.", audio: "からいですか？わたしもいってみたいです。" }
        ]
      }
    ],
    lifeTips: [
      {
        title: "Hidangan Jepang Populer & Sarapan",
        body: "Menu yang sering ditemui: すし (sushi), てんぷら (tempura goreng renyah), うどん (mi gandum tebal), そば (mi gandum kuda), dan どんぶり (nasi dengan lauk di atasnya). Sarapan tradisional Jepang biasanya nasi, sup miso, ikan bakar atau なっとう (kedelai fermentasi)."
      },
      {
        title: "Catatan Halal & Bahan Alkohol bagi Muslim",
        body: "Banyak kaldu ramen, saus, atau lauk Jepang memakai ぶたにく (daging babi), とんこつ (kaldu tulang babi), おさけ (sake masak), atau みりん (bumbu manis beralkohol). Jangan ragu bertanya: ぶたにくやおさけははいっていますか？ (Apakah mengandung babi atau alkohol?)."
      }
    ],
    quiz: [
      {
        prompt: "Teman menawarkan wasabi, tetapi kamu kurang suka. Cara menolak paling halus dan sopan adalah…",
        audio: "わさびは、ちょっと",
        options: [
          "わさび、だいきらいです！",
          "わさびは、ちょっと…",
          "わさび、おいしそう！",
          "わさびをおねがいします。"
        ],
        optionRomajis: [
          "Wasabi, daikirai desu!",
          "Wasabi wa, chotto...",
          "Wasabi, oishisou!",
          "Wasabi o onegaishimasu."
        ],
        answer: 1,
        explain: "Ungkapan 〜は、ちょっと… melembutkan penolakan agar suasana tetap nyaman di meja makan."
      },
      {
        prompt: "Saat ingin memastikan apakah sebuah sup ramen mengandung daging babi atau alkohol, kamu bisa bertanya…",
        audio: "ぶたにくやおさけははいっていますか",
        options: [
          "ぶたにくやおさけははいっていますか？",
          "ぶたにくはどこですか？",
          "おさけとみず、どちらがいいですか？",
          "あさごはんになにをたべますか？"
        ],
        optionRomajis: [
          "Butaniku ya osake wa haitte imasu ka?",
          "Butaniku wa doko desu ka?",
          "Osake to mizu, dochira ga ii desu ka?",
          "Asagohan ni nani o tabemasu ka?"
        ],
        answer: 0,
        explain: "はいっていますか？ berarti 'apakah terdapat / terkandung di dalamnya?'. Kalimat ini sangat penting untuk mengecek pantangan makanan."
      },
      {
        prompt: "Melihat foto hidangan teman di media sosial, komentar pujian yang paling tepat adalah…",
        audio: "おいしそうですね",
        options: [
          "おつかれさまでした！",
          "おいしそうですね！",
          "もういちどおねがいします。",
          "わたしはとうきょうにすんでいます。"
        ],
        optionRomajis: [
          "Otsukaresama deshita!",
          "Oishisou desu ne!",
          "Mou ichido onegaishimasu.",
          "Watashi wa Toukyou ni sunde imasu."
        ],
        answer: 1,
        explain: "おいしそうですね！ berarti 'kelihatannya enak sekali!' (karena belum dicicipi, pakai 〜そう)."
      },
      {
        prompt: "Tuan rumah bertanya: コーヒーとこうちゃ、どちらがいいですか？ Kamu ingin memilih teh hitam. Jawaban yang benar adalah…",
        audio: "こうちゃがいいです",
        options: [
          "こうちゃがいいです。",
          "こうちゃにすんでいます。",
          "こうちゃはちょっと…",
          "こうちゃしゅっしんです。"
        ],
        optionRomajis: [
          "Koucha ga ii desu.",
          "Koucha ni sunde imasu.",
          "Koucha wa chotto...",
          "Koucha shusshin desu."
        ],
        answer: 0,
        explain: "Pola jawaban untuk どちらがいいですか？ adalah (Pilihan) + がいいです."
      }
    ]
  };

  /* =========================================================================
   * BAB 6 — えだまめ2つください (Can-do 21–25)
   * ========================================================================= */
  L[6] = {
    dialogs: [
      {
        title: "Dialog 1 · Pesan di Fast Food (Makan di Tempat vs Bawa Pulang)",
        context: "Raka memesan paket burger di kedai cepat saji. Di Jepang, pajak konsumsi berbeda antara makan di tempat (10%) dan bawa pulang (8%).",
        lines: [
          {
            speaker: "Kasir",
            jp: "いらっしゃいませ！ごちゅうもんはおきまりですか？",
            romaji: "Irasshaimase! Gochuumon wa okimari desu ka?",
            id: "Selamat datang! Apakah sudah menentukan pesanan?",
            audio: "いらっしゃいませ！ごちゅうもんはおきまりですか？"
          },
          {
            speaker: "Raka",
            jp: "チーズバーガーのセットを1つおねがいします。のみものはアイスコーヒーで。",
            romaji: "Chiizubaagaa no setto o hitotsu onegaishimasu. Nomimono wa aisu koohii de.",
            id: "Tolong satu paket burger keju. Minumannya es kopi.",
            audio: "ちーずばーがーのせっとをひとつおねがいします。のみものはあいすこーひーで。"
          },
          {
            speaker: "Kasir",
            jp: "こちらでおめしあがりですか？もちかえりですか？",
            romaji: "Kochira de omeshiagari desu ka? Mochikaeri desu ka?",
            id: "Dimakan di sini atau dibawa pulang?",
            audio: "こちらでおめしあがりですか？もちかえりですか？"
          },
          {
            speaker: "Raka",
            jp: "もちかえりでおねがいします。",
            romaji: "Mochikaeri de onegaishimasu.",
            id: "Bawa pulang, tolong. (Pajak 8%!)",
            audio: "もちかえりでおねがいします。"
          }
        ]
      },
      {
        title: "Dialog 2 · Pesan Bareng Teman di Restoran / Izakaya",
        context: "Raka dan dua temannya memesan makanan bersama untuk makan malam.",
        lines: [
          {
            speaker: "Yuki",
            jp: "わたしはカレーにします。ラカさんは？",
            romaji: "Watashi wa karee ni shimasu. Raka-san wa?",
            id: "Saya pilih kari. Kalau Raka?",
            audio: "わたしはかれーにします。らかさんは？"
          },
          {
            speaker: "Raka",
            jp: "じゃ、わたしはからあげていしょくにします。",
            romaji: "Ja, watashi wa karaage teishoku ni shimasu.",
            id: "Kalau begitu, saya pilih paket set ayam goreng.",
            audio: "じゃ、わたしはからあげていしょくにします。"
          },
          {
            speaker: "Raka",
            jp: "すみません！えだまめ2つと、からあげていしょくを1つください。",
            romaji: "Sumimasen! Edamame futatsu to, karaage teishoku o hitotsu kudasai.",
            id: "Permisi! Tolong 2 porsi edamame dan 1 paket ayam goreng.",
            audio: "すみません！えだまめふたつと、からあげていしょくをひとつください。"
          }
        ]
      },
      {
        title: "Dialog 3 · Meminta Air, Piring Kecil, & Oshibori",
        context: "Makanan untuk berbagi sudah tiba, lalu Raka meminta piring kecil dan air minum ke staf.",
        lines: [
          {
            speaker: "Raka",
            jp: "すみません、おみずを2つください。",
            romaji: "Sumimasen, omizu o futatsu kudasai.",
            id: "Permisi, boleh minta 2 gelas air putih?",
            audio: "すみません、おみずをふたつください。"
          },
          {
            speaker: "Raka",
            jp: "あと、とりざらとおしぼりも1つおねがいします。",
            romaji: "Ato, torizara to oshibori mo hitotsu onegaishimasu.",
            id: "Lalu, tolong piring kecil dan 1 lap tangan basah juga.",
            audio: "あと、とりざらとおしぼりもひとつおねがいします。"
          },
          {
            speaker: "Staf",
            jp: "かしこまりました。すぐおもちします。",
            romaji: "Kashikomarimashita. Sugu omochi shimasu.",
            id: "Baik, segera saya antarkan.",
            audio: "かしこまりました。すぐおもちします。"
          }
        ]
      }
    ],
    phrases: [
      { jp: "これを1つください", romaji: "Kore o hitotsu kudasai", id: "Tolong yang ini satu", audio: "これをひとつください" },
      { jp: "えだまめ2つください", romaji: "Edamame futatsu kudasai", id: "Tolong edamame dua porsi", audio: "えだまめふたつください" },
      { jp: "わたしはカレーにします", romaji: "Watashi wa karee ni shimasu", id: "Saya putuskan pilih kari", audio: "わたしはかれーにします" },
      { jp: "てんないでたべます", romaji: "Tennai de tabemasu", id: "Makan di dalam toko (pajak 10%)", audio: "てんないでたべます" },
      { jp: "もちかえりでおねがいします", romaji: "Mochikaeri de onegaishimasu", id: "Bawa pulang / bungkus (pajak 8%)", audio: "もちかえりでおねがいします" },
      { jp: "おみずをください", romaji: "Omizu o kudasai", id: "Boleh minta air putih?", audio: "おみずをください" },
      { jp: "とりざらをおねがいします", romaji: "Torizara o onegaishimasu", id: "Tolong piring kecil untuk berbagi", audio: "とりざらをおねがいします" },
      { jp: "おかいけいおねがいします", romaji: "Okaikei onegaishimasu", id: "Minta bon / bayar di kasir, tolong", audio: "おかいけいおねがいします" }
    ],
    grammarNotes: [
      {
        title: "Menyebut Pesanan: 〜を (Jumlah) ください",
        formula: "1つ (ひとつ) · 2つ (ふたつ) · 3つ (みっつ) · 4つ (よっつ) · 5つ (いつつ)",
        explain: "Hitungan umum benda/porsi (ひとつ〜とお) adalah senjata paling praktis di restoran mana pun—tanpa perlu menghafal kata bantu bilangan yang rumit!",
        examples: [
          { jp: "ラーメンを2つください。", romaji: "Raamen o futatsu kudasai.", id: "Tolong 2 mangkuk ramen.", audio: "らーめんをふたつください。" },
          { jp: "ポテトを1つおねがいします。", romaji: "Poteto o hitotsu onegaishimasu.", id: "Tolong 1 porsi kentang goreng.", audio: "ぽてとをひとつおねがいします。" }
        ]
      },
      {
        title: "Memutuskan Pilihan Menu: 〜にします",
        formula: "わたしは + (Menu) + にします",
        explain: "Saat teman-teman sudah selesai memilih menu dan giliranmu menyebutkan keputusan, gunakan 〜にします ('saya pilih yang ini saja').",
        examples: [
          { jp: "わたしはうどんにします。", romaji: "Watashi wa udon ni shimasu.", id: "Saya pilih udon saja.", audio: "わたしはうどんにします。" },
          { jp: "じゃあ、アイスティーにします。", romaji: "Jaa, aisu tii ni shimasu.", id: "Kalau begitu, saya pilih es teh.", audio: "じゃあ、あいすてぃーにします。" }
        ]
      }
    ],
    realWorldCards: [
      {
        title: "Menu Fast Food & Harga Modern (2025–2026)",
        kind: "Menu Kedai",
        layout: "menu",
        keepKanji: true,
        note: "Kisaran harga restoran cepat saji terkini di Jepang. Ingat aturan pajak konsumsi: 店内[てんない] (makan di tempat) 10% vs 持[も]ち帰[かえ]り (bawa pulang) 8%.",
        lines: [
          { tag: "Paket", badge: "¥780", jp: "チーズバーガーセット（ポテト＋ドリンク）", romaji: "Chiizubaagaa setto", id: "Paket burger keju + kentang goreng + minuman", audio: "ちーずばーがーせっと、ななひゃくはちじゅうえん" },
          { tag: "Satuan", badge: "¥440", jp: "てりやきバーガー", romaji: "Teriyaki baagaa", id: "Burger saus teriyaki", audio: "てりやきばーがー、よんひゃくよんじゅうえん" },
          { tag: "Lauk", badge: "¥350", jp: "チキンナゲット（5ピース）", romaji: "Chikin nagetto", id: "Nugget ayam isi 5", audio: "ちきんなげっと、さんびゃくごじゅうえん" },
          { tag: "Minum", badge: "¥220", jp: "アイスコーヒー（M）", romaji: "Aisu koohii", id: "Es kopi ukuran sedang", audio: "あいすこーひー、にひゃくにじゅうえん" },
          { tag: "Pajak", badge: "8% / 10%", jp: "持[も]ち帰[かえ]り 8% ／ 店内[てんない] 10%", romaji: "Mochikaeri 8% / Tennai 10%", id: "Bawa pulang kena pajak 8%, makan di dalam kena 10%", audio: "もちかえりはちぱーせんと、てんないじゅっぱーせんと" }
        ]
      },
      {
        title: "Papan Jenis Kedai (看板[かんばん])",
        kind: "Rambu Jalan",
        layout: "signs",
        keepKanji: true,
        note: "Khusus papan kedai tetap memakai Kanji + furigana agar langsung familiar saat dilihat di Jepang!",
        lines: [
          { tag: "Mi", jp: "ラーメン", romaji: "Raamen", id: "Kedai ramen", audio: "らーめん" },
          { tag: "Paket Nasi", jp: "定食[ていしょく]", romaji: "Teishoku", id: "Paket nasi + lauk + sup miso", audio: "ていしょく" },
          { tag: "Malam", jp: "居酒屋[いざかや]", romaji: "Izakaya", id: "Kedai makan & minum gaya Jepang", audio: "いざかや" },
          { tag: "Sushi", jp: "回転寿司[かいてんずし]", romaji: "Kaitenzushi", id: "Restoran sushi berjalan (sering pakai tablet)", audio: "かいてんずし" },
          { tag: "Mi Tradisional", jp: "うどん・そば", romaji: "Udon / Soba", id: "Kedai udon & soba", audio: "うどん、そば" },
          { tag: "Minum", jp: "カフェ", romaji: "Kafe", id: "Kafe kopi & roti", audio: "かふぇ" }
        ]
      }
    ],
    lifeTips: [
      {
        title: "Oshibori & Air Putih Gratis di Restoran",
        body: "Hampir semua restoran di Jepang langsung memberikan おしぼり (lap basah untuk membersihkan tangan) dan segelas air putih atau teh dingin gratis begitu kamu duduk—tidak perlu takut ada tambahan biaya! Sebagian kedai modern menaruhnya di meja self-service."
      },
      {
        title: "Mesin Tiket Makan (しょっけんき) & Tablet",
        body: "Kedai ramen, gyudon, dan soba banyak memakai しょっけんき (mesin beli tiket makan) di dekat pintu masuk: bayar dulu, ambil struk/tiket, lalu serahkan ke staf. Di restoran keluarga atau sushi modern, pemesanan juga banyak lewat tablet meja atau QR dari HP."
      },
      {
        title: "Budaya いざかや (Izakaya)",
        body: "いざかや adalah tempat makan santai sambil berbagi lauk kecil (おつまみ) seperti えだまめ dan からあげ (karaage). Perhatikan kadang ada biaya kecil pembuka (おとおし / otoushi) berupa lauk pembuka ringan saat duduk."
      }
    ],
    quiz: [
      {
        prompt: "Kasir fast food bertanya: こちらでおめしあがりですか？ Kamu ingin membungkusnya untuk dimakan di rumah. Jawaban yang tepat adalah…",
        audio: "こちらでおめしあがりですか",
        options: [
          "はい、10%ですね。",
          "もちかえりでおねがいします。",
          "とりざらをください。",
          "わたしはカレーにします。"
        ],
        optionRomajis: [
          "Hai, juppaasento desu ne.",
          "Mochikaeri de onegaishimasu.",
          "Torizara o kudasai.",
          "Watashi wa karee ni shimasu."
        ],
        answer: 1,
        explain: "もちかえり (mochikaeri) berarti bawa pulang/bungkus, dengan tarif pajak konsumsi 8% (lebih hemat daripada 10% untuk makan di tempat)."
      },
      {
        prompt: "Cara memesan 'tolong 2 porsi edamame' dalam bahasa Jepang yang benar adalah…",
        audio: "えだまめふたつください",
        options: [
          "えだまめ1つください。",
          "えだまめ2つください。",
          "えだまめはどこですか？",
          "えだまめがすきです。"
        ],
        optionRomajis: [
          "Edamame hitotsu kudasai.",
          "Edamame futatsu kudasai.",
          "Edamame wa doko desu ka?",
          "Edamame ga suki desu."
        ],
        answer: 1,
        explain: "2つ dibaca ふたつ (futatsu). Pola 〜を2つください atau 〜2つください adalah cara termudah memesan dua porsi."
      },
      {
        prompt: "Kamu sudah melihat papan bertuliskan ていしょく di depan kedai. Artinya tempat itu menjual…",
        audio: "ていしょく",
        options: [
          "Khusus kopi dan kue manis",
          "Paket nasi lengkap dengan lauk dan sup miso",
          "Toko perlengkapan kantor",
          "Apotek dan obat bebas"
        ],
        optionRomajis: [
          "Khusus kopi dan kue manis",
          "Paket nasi lengkap dengan lauk dan sup miso",
          "Toko perlengkapan kantor",
          "Apotek dan obat bebas"
        ],
        answer: 1,
        explain: "ていしょく (teishoku) adalah menu paket khas Jepang yang berisi nasi, lauk utama, sup miso, dan acar/lauk pendamping."
      },
      {
        prompt: "Di kedai ramen yang memakai mesin しょっけんき, alur pemesanan yang biasa dilakukan adalah…",
        audio: "しょっけんき",
        options: [
          "Makan dulu lalu bayar keesokan harinya",
          "Beli tiket menu di mesin dekat pintu, lalu serahkan ke staf",
          "Tunggu staf membawa buku menu bahasa Indonesia",
          "Tulis pesanan di kartu nama lalu tempel di dinding"
        ],
        optionRomajis: [
          "Makan dulu lalu bayar keesokan harinya",
          "Beli tiket menu di mesin dekat pintu, lalu serahkan ke staf",
          "Tunggu staf membawa buku menu bahasa Indonesia",
          "Tulis pesanan di kartu nama lalu tempel di dinding"
        ],
        answer: 1,
        explain: "しょっけんき adalah mesin penjual tiket makan. Pilih menu dan bayar di mesin dulu, lalu serahkan tiketnya kepada staf dapur/pelayan."
      }
    ]
  };
})(window);
