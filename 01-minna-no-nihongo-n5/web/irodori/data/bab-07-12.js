/* Irodori A1 (にゅうもん) — Gelombang 2: Topik 4–6 · Bab 7–12 · Can-do 26–51
 * Adaptasi orisinal berbahasa Indonesia untuk situasi hidup & kerja di Jepang.
 * Mode percakapan Kana murni: 100% Hiragana & Katakana (0 Kanji), audio kana murni, romaji & arti lengkap.
 * Pengecualian Kanji ber-furigana hanya berlaku untuk kartu papan, tombol, memo, jadwal, dan poster nyata bertanda keepKanji: true.
 */
(function (root) {
  "use strict";

  const L = (root.MNN_IRODORI_A1_LESSONS = root.MNN_IRODORI_A1_LESSONS || {});

  /* =========================================================================
   * BAB 7 — ここは だいどころです (Can-do 26–30)
   * ========================================================================= */
  L[7] = {
    dialogs: [
      {
        title: "Dialog 1 · Tur Rumah & Ruangan Utama",
        context: "Raka baru pindah ke hunian staf dua lantai dan senior mengajaknya berkeliling sambil menjelaskan jumlah dan fungsi tiap ruangan.",
        note: "Saat memandu tamu masuk rumah di Jepang, tuan rumah selalu memulai dari げんかん dengan kalimat どうぞ、はいってください (silakan masuk). Perhatikan partikel に (lokasi) dan が (benda/ruangan) pada 1かいにへやが4つあります.",
        lines: [
          {
            speaker: "Senior",
            jp: "どうぞ、はいってください。ここはげんかんです。くつをぬいでください。",
            romaji: "Douzo, haitte kudasai. Koko wa genkan desu. Kutsu o nuide kudasai.",
            id: "Silakan masuk. Ini pintu masuk. Tolong lepas sepatu di sini, ya.",
            audio: "どうぞ、はいってください。ここはげんかんです。くつをぬいでください。"
          },
          {
            speaker: "Raka",
            jp: "おじゃまします！1かいにはなにがありますか？",
            romaji: "Ojama shimasu! Ikkai ni wa nani ga arimasu ka?",
            id: "Permisi (masuk)! Di lantai 1 ada apa saja?",
            audio: "おじゃまします！いっかいにはなにがありますか？"
          },
          {
            speaker: "Senior",
            jp: "ここはだいどころです。すぐとなりがおふろとトイレです。",
            romaji: "Koko wa daidokoro desu. Sugu tonari ga ofuro to toire desu.",
            id: "Ini dapur. Persis di sebelahnya ada kamar mandi dan toilet.",
            audio: "ここはだいどころです。すぐとなりがおふろとといれです。"
          },
          {
            speaker: "Raka",
            jp: "あ、ここにかいだんがありますね。2かいはどんなへやですか？",
            romaji: "A, koko ni kaidan ga arimasu ne. Nikai wa donna heya desu ka?",
            id: "Oh, di sini ada tangga, ya. Lantai 2 ruangannya seperti apa?",
            audio: "あ、ここにかいだんがありますね。にかいはどんなへやですか？"
          },
          {
            speaker: "Senior",
            jp: "2かいにへやが4つあります。おくのへやがラカさんのへやです。",
            romaji: "Nikai ni heya ga yottsu arimasu. Oku no heya ga Raka-san no heya desu.",
            id: "Di lantai 2 ada 4 kamar. Kamar paling dalam adalah kamarmu, Raka.",
            audio: "にかいにへやがよっつあります。おくのへやがらかさんのへやです。"
          },
          {
            speaker: "Raka",
            jp: "ベランダもあかるくていいですね！ありがとうございます。",
            romaji: "Beranda mo akarukute ii desu ne! Arigatou gozaimasu.",
            id: "Balkonnya juga terang dan bagus, ya! Terima kasih banyak.",
            audio: "べらんだもあかるくていいですね！ありがとうございます。"
          }
        ]
      },
      {
        title: "Dialog 2 · Mengecek Perlengkapan Rumah & Asrama",
        context: "Raka memastikan alat elektronik dan perlengkapan tidur yang sudah tersedia agar tahu barang apa saja yang perlu dibeli sendiri.",
        note: "Untuk menjawab negatif saat ditanya barang, staf boleh memakai ありません (lebih rapi/formal) atau ないです (sangat umum dan terasa akrab dalam percakapan sehari-hari).",
        lines: [
          {
            speaker: "Raka",
            jp: "すみません、キッチンにれいぞうこはありますか？",
            romaji: "Sumimasen, kitchin ni reizouko wa arimasu ka?",
            id: "Permisi, apakah di dapur ada kulkas?",
            audio: "すみません、きっちんにれいぞうこはありますか？"
          },
          {
            speaker: "Staf Asrama",
            jp: "はい、ありますよ。みんなでつかってください。",
            romaji: "Hai, arimasu yo. Minna de tsukatte kudasai.",
            id: "Ya, ada. Silakan dipakai bersama-sama, ya.",
            audio: "はい、ありますよ。みんなでつかってください。"
          },
          {
            speaker: "Raka",
            jp: "でんしレンジとトースターもありますか？",
            romaji: "Denshi renji to toosutaa mo arimasu ka?",
            id: "Apakah microwave dan pemanggang roti juga ada?",
            audio: "でんしれんじととーすたーもありますか？"
          },
          {
            speaker: "Staf Asrama",
            jp: "でんしレンジはあります。でも、トースターはありません。",
            romaji: "Denshi renji wa arimasu. Demo, toosutaa wa arimasen.",
            id: "Microwave ada. Tetapi pemanggang roti tidak ada.",
            audio: "でんしれんじはあります。でも、とーすたーはありません。"
          },
          {
            speaker: "Raka",
            jp: "なるほど。あのう、へやにワイファイはありますか？",
            romaji: "Naruhodo. Anou, heya ni waifai wa arimasu ka?",
            id: "Oh begitu. Anu, apakah di kamar ada Wi-Fi?",
            audio: "なるほど。あのう、へやにわいふぁいはありますか？"
          },
          {
            speaker: "Staf Asrama",
            jp: "はい、エアコンとワイファイはあります。ふとんはないですから、じゅんびしてくださいね。",
            romaji: "Hai, eakon to waifai wa arimasu. Futon wa nai desu kara, junbi shite kudasai ne.",
            id: "Ya, AC dan Wi-Fi ada. Futon tidak tersedia, jadi tolong siapkan sendiri, ya.",
            audio: "はい、えあこんとわいふぁいはあります。ふとんはないですから、じゅんびしてくださいね。"
          }
        ]
      },
      {
        title: "Dialog 3 · Menilai Suasana Kamar dengan Sopan",
        context: "Saat istirahat kerja, Yuki bertanya kesan Raka tentang kamar barunya di asrama dekat stasiun.",
        note: "Kata ちょっと di depan kata sifat agak negatif seperti せまい (sempit) atau ふるい (tua) berfungsi melembutkan kesan agar terdengar sopan. Ingat juga きれい (bersih/rapi) termasuk kata sifat な dan dilafalkan 'kiree'.",
        lines: [
          {
            speaker: "Yuki",
            jp: "ラカさん、あたらしいへやはどうですか？",
            romaji: "Raka-san, atarashii heya wa dou desu ka?",
            id: "Raka, bagaimana kamar barumu?",
            audio: "らかさん、あたらしいへやはどうですか？"
          },
          {
            speaker: "Raka",
            jp: "ちょっとせまいですが、とてもあかるいです。",
            romaji: "Chotto semai desu ga, totemo akarui desu.",
            id: "Agak sempit, tetapi sangat terang.",
            audio: "ちょっとせまいですが、とてもあかるいです。"
          },
          {
            speaker: "Yuki",
            jp: "まわりはしずかですか？",
            romaji: "Mawari wa shizuka desu ka?",
            id: "Apakah lingkungan sekitarnya tenang?",
            audio: "まわりはしずかですか？"
          },
          {
            speaker: "Raka",
            jp: "はい、しずかです。たてものはちょっとふるいですが、きれいじゃないですか？",
            romaji: "Hai, shizuka desu. Tatemono wa chotto furui desu ga, kirei ja nai desu ka?",
            id: "Ya, tenang. Bangunannya agak tua, tapi cukup bersih kan?",
            audio: "はい、しずかです。たてものはちょっとふるいですが、きれいじゃないですか？"
          },
          {
            speaker: "Yuki",
            jp: "うん、えきにもちかくてべんりですね！",
            romaji: "Un, eki ni mo chikakute benri desu ne!",
            id: "Iya, dekat juga dengan stasiun jadi praktis, ya!",
            audio: "うん、えきにもちかくてべんりですね！"
          }
        ]
      },
      {
        title: "Dialog 4 · Menceritakan Jenis Hunian & Lingkungan",
        context: "Raka dan rekannya Bima bertukar cerita tentang jenis tempat tinggal masing-masing di Jepang.",
        note: "Dalam bahasa Jepang, マンション tidak berarti rumah mewah, melainkan gedung apartemen beton bertingkat. Sebaliknya, アパート umumnya bangunan 2–3 lantai berstruktur kayu atau baja ringan, sedangkan いっこだて adalah rumah tapak terpisah.",
        lines: [
          {
            speaker: "Bima",
            jp: "ラカさんはいま、どこにすんでいますか？",
            romaji: "Raka-san wa ima, doko ni sunde imasu ka?",
            id: "Raka sekarang tinggal di mana?",
            audio: "らかさんはいま、どこにすんでいますか？"
          },
          {
            speaker: "Raka",
            jp: "さくらまちのアパートにすんでいます。2かいだてのアパートです。",
            romaji: "Sakuramachi no apaato ni sunde imasu. Nikaidate no apaato desu.",
            id: "Saya tinggal di apartemen di Sakuramachi. Apartemen 2 lantai.",
            audio: "さくらまちのあぱーとにすんでいます。にかいだてのあぱーとです。"
          },
          {
            speaker: "Bima",
            jp: "へえ、いいですね。わたしのマンションはえきからあまりちかくないです。",
            romaji: "Hee, ii desu ne. Watashi no manshon wa eki kara amari chikakunai desu.",
            id: "Wah, enak ya. Apartemen beton saya tidak begitu dekat dari stasiun.",
            audio: "へえ、いいですね。わたしのまんしょんはえきからあまりちかくないです。"
          },
          {
            speaker: "Raka",
            jp: "そうですか。でも、マンションはおとがしずかですか？",
            romaji: "Sou desu ka. Demo, manshon wa oto ga shizuka desu ka?",
            id: "Oh begitu. Tapi apartemen beton suasananya tenang dari suara luar?",
            audio: "そうですか。でも、まんしょんはおとがしずかですか？"
          },
          {
            speaker: "Bima",
            jp: "はい、しずかできれいですよ！ちかくにスーパーもあります。",
            romaji: "Hai, shizuka de kirei desu yo! Chikaku ni suupaa mo arimasu.",
            id: "Ya, tenang dan bersih, lho! Di dekatnya juga ada supermarket.",
            audio: "はい、しずかできれいですよ！ちかくにすーぱーもあります。"
          }
        ]
      },
      {
        title: "Dialog 5 · Membaca Tombol Mesin Cuci & Remote AC",
        context: "Hari pertama di asrama, Raka ingin mencuci pakaian dan menyalakan AC. Ia meminta Staf Asrama menjelaskan tulisan pada tombol mesin cuci serta remote AC di kamarnya.",
        note: "Tombol mesin cuci Jepang umumnya memakai kata でんげん (daya), コース (program), dan スタート (mulai). Pada remote AC, れいぼう berarti pendingin, だんぼう berarti pemanas, じょしつ berarti pengering udara, dan ていし berarti berhenti. Biasakan membaca label sebelum menekan agar tidak salah pilih program.",
        lines: [
          {
            speaker: "Raka",
            jp: "すみません、このせんたくきのつかいかたがわかりません。おしえてください。",
            romaji: "Sumimasen, kono sentakuki no tsukaikata ga wakarimasen. Oshiete kudasai.",
            id: "Permisi, saya tidak tahu cara memakai mesin cuci ini. Tolong ajari saya.",
            audio: "すみません、このせんたくきのつかいかたがわかりません。おしえてください。"
          },
          {
            speaker: "Staf Asrama",
            jp: "いいですよ。ここはせんたくきのへやです。まず、でんげんをいれます。",
            romaji: "Ii desu yo. Koko wa sentakuki no heya desu. Mazu, dengen o iremasu.",
            id: "Boleh. Ini ruang mesin cuci. Pertama, nyalakan dayanya.",
            audio: "いいですよ。ここはせんたくきのへやです。まず、でんげんをいれます。"
          },
          {
            speaker: "Raka",
            jp: "この「コース」はなんですか？",
            romaji: "Kono 'koosu' wa nan desu ka?",
            id: "Tombol 'program' ini apa?",
            audio: "この「コース」はなんですか？"
          },
          {
            speaker: "Staf Asrama",
            jp: "「コース」は、せんたくのしかたをえらぶボタンです。かんたんでべんりですよ。",
            romaji: "'Koosu' wa, sentaku no shikata o erabu botan desu. Kantan de benri desu yo.",
            id: "Tombol 'program' adalah tombol untuk memilih cara mencuci. Sederhana dan praktis, lho.",
            audio: "「コース」は、せんたくのしかたをえらぶボタンです。かんたんでべんりですよ。"
          },
          {
            speaker: "Raka",
            jp: "なるほど。あ、これは「スタート」ですね。ボタンがおおいですね。",
            romaji: "Naruhodo. A, kore wa 'sutaato' desu ne. Botan ga ooi desu ne.",
            id: "Oh begitu. Eh, ini 'mulai' ya. Tombolnya banyak sekali, ya.",
            audio: "なるほど。あ、これは「スタート」ですね。ボタンがおおいですね。"
          },
          {
            speaker: "Staf Asrama",
            jp: "そうですね。スタートは、ここにあります。あと、このボタンででんげんをきります。",
            romaji: "Sou desu ne. Sutaato wa, koko ni arimasu. Ato, kono botan de dengen o kirimasu.",
            id: "Betul. Tombol mulai ada di sini. Lalu, tombol ini mematikan dayanya.",
            audio: "そうですね。スタートは、ここにあります。あと、このボタンででんげんをきります。"
          },
          {
            speaker: "Raka",
            jp: "わかりました！あのう、へやのエアコンのリモコンもおしえてください。",
            romaji: "Wakarimashita! Anou, heya no eakon no rimokon mo oshiete kudasai.",
            id: "Mengerti! Anu, tolong ajari remote AC di kamar juga.",
            audio: "わかりました！あのう、へやのエアコンのリモコンもおしえてください。"
          },
          {
            speaker: "Staf Asrama",
            jp: "はい。この「れいぼう」は、すずしくするときのボタンです。「だんぼう」は、あたたかくするときです。",
            romaji: "Hai. Kono 'reibou' wa, suzushiku suru toki no botan desu. 'Danbou' wa, atatakaku suru toki desu.",
            id: "Baik. Tombol 'pendingin' ini dipakai saat ingin membuat sejuk. Kalau 'pemanas' dipakai saat ingin membuat hangat.",
            audio: "はい。この「れいぼう」は、すずしくするときのボタンです。「だんぼう」は、あたたかくするときです。"
          },
          {
            speaker: "Raka",
            jp: "「じょしつ」もありますね。これは、どういういみですか？",
            romaji: "'Joshitsu' mo arimasu ne. Kore wa, dou iu imi desu ka?",
            id: "Ada 'pengering udara' juga ya. Ini artinya apa?",
            audio: "「じょしつ」もありますね。これは、どういういみですか？"
          },
          {
            speaker: "Staf Asrama",
            jp: "しつどをさげるボタンです。とめるときは、「ていし」をおしてくださいね。",
            romaji: "Shitsudo o sageru botan desu. Tomeru toki wa, 'teishi' o oshite kudasai ne.",
            id: "Itu tombol untuk menurunkan kelembapan. Kalau mau mematikan, tekan 'berhenti', ya.",
            audio: "しつどをさげるボタンです。とめるときは、「ていし」をおしてくださいね。"
          },
          {
            speaker: "Raka",
            jp: "はい、わかりました！ありがとうございます。",
            romaji: "Hai, wakarimashita! Arigatou gozaimasu.",
            id: "Ya, sudah paham! Terima kasih banyak.",
            audio: "はい、わかりました！ありがとうございます。"
          }
        ]
      },
      {
        title: "Dialog 6 · Survei Apartemen Sewa: AC, Wi-Fi, & Jarak ke Stasiun",
        context: "Raka sedang melihat kamar apartemen sewa bersama Watanabe untuk mengecek fasilitas AC, Wi-Fi, dan jarak jalan kaki ke stasiun terdekat.",
        note: "Saat survei apartemen (ないけん), tanyakan fasilitas penting dengan pola (Benda)は ありますか？ dan durasi akses dengan えきまで あるいて どのくらいですか？. Perhatikan kata むりょう (gratis) untuk Wi-Fi serta perubahan bunyi 8ぷん yang dibaca はっぷん (happun), bukan hachifun.",
        lines: [
          {
            speaker: "Watanabe",
            jp: "こちらは、2かいのへやです。どうぞ、なかをみてください。",
            romaji: "Kochira wa, nikai no heya desu. Douzo, naka o mite kudasai.",
            id: "Ini kamar di lantai 2. Silakan lihat bagian dalamnya.",
            audio: "こちらは、にかいのへやです。どうぞ、なかをみてください。"
          },
          {
            speaker: "Raka",
            jp: "わあ、あかるくてきれいですね！あの、エアコンはありますか？",
            romaji: "Waa, akarukute kirei desu ne! Ano, eakon wa arimasu ka?",
            id: "Wah, terang dan bersih ya! Permisi, apakah ada AC?",
            audio: "わあ、あかるくてきれいですね！あの、エアコンはありますか？"
          },
          {
            speaker: "Watanabe",
            jp: "はい、あそこにエアコンがあります。あたらしいので、すぐすずしくなりますよ。",
            romaji: "Hai, asoko ni eakon ga arimasu. Atarashii node, sugu suzushiku narimasu yo.",
            id: "Ya, ada AC di sebelah sana. Karena masih baru, ruangannya cepat sejuk.",
            audio: "はい、あそこにエアコンがあります。あたらしいので、すぐすずしくなりますよ。"
          },
          {
            speaker: "Raka",
            jp: "よかった！それと、ワイファイはつかえますか？",
            romaji: "Yokatta! Soreto, waifai wa tsukaemasu ka?",
            id: "Syukurlah! Lalu, apakah Wi-Fi bisa dipakai?",
            audio: "よかった！それと、ワイファイはつかえますか？"
          },
          {
            speaker: "Watanabe",
            jp: "はい、むりょうのワイファイがあります。パスワードは、けいやくのときにわたしますね。",
            romaji: "Hai, muryou no waifai ga arimasu. Pasuwaado wa, keiyaku no toki ni watashimasu ne.",
            id: "Ya, ada Wi-Fi gratis. Kata sandinya akan saya serahkan saat tanda tangan kontrak, ya.",
            audio: "はい、むりょうのワイファイがあります。パスワードは、けいやくのときにわたしますね。"
          },
          {
            speaker: "Raka",
            jp: "ありがとうございます。えきまで、あるいてどのくらいですか？",
            romaji: "Arigatou gozaimasu. Eki made, aruite dono kurai desu ka?",
            id: "Terima kasih. Sampai stasiun, kira-kira berapa lama berjalan kaki?",
            audio: "ありがとうございます。えきまで、あるいてどのくらいですか？"
          },
          {
            speaker: "Watanabe",
            jp: "えきまであるいて8ぷんぐらいです。スーパーもちかいので、べんりですよ。",
            romaji: "Eki made aruite happun gurai desu. Suupaa mo chikai node, benri desu yo.",
            id: "Sampai stasiun sekitar 8 menit jalan kaki. Supermarketnya juga dekat, jadi praktis.",
            audio: "えきまであるいてはっぷんぐらいです。スーパーもちかいので、べんりですよ。"
          }
        ]
      }
    ],
    phrases: [
      { jp: "ここはだいどころです", romaji: "Koko wa daidokoro desu", id: "Ini adalah dapur", audio: "ここはだいどころです" },
      { jp: "でんしレンジはありますか？", romaji: "Denshi renji wa arimasu ka?", id: "Apakah ada microwave?", audio: "でんしれんじはありますか？" },
      { jp: "へやはちょっとせまいです", romaji: "Heya wa chotto semai desu", id: "Kamarnya agak sempit", audio: "へやはちょっとせまいです" },
      { jp: "あかるくてしずかです", romaji: "Akarukute shizuka desu", id: "Terang dan tenang", audio: "あかるくてしずかです" },
      { jp: "えきからちかくてべんりです", romaji: "Eki kara chikakute benri desu", id: "Dekat dari stasiun dan praktis", audio: "えきからちかくてべんりです" },
      { jp: "エアコンがありますか？", romaji: "Eakon ga arimasu ka?", id: "Apakah ada AC?", audio: "えあこんがありますか？" },
      { jp: "せんたくきはベランダにあります", romaji: "Sentakuki wa beranda ni arimasu", id: "Mesin cucinya ada di balkon", audio: "せんたくきはべらんだにあります" },
      { jp: "わたしはアパートにすんでいます", romaji: "Watashi wa apaato ni sunde imasu", id: "Saya tinggal di apartemen (apaato)", audio: "わたしはあぱーとにすんでいます" }
    ],
    grammarNotes: [
      {
        title: "➊ Menunjukkan Ruangan: ここは (Ruangan) です",
        formula: "ここは (Nama Ruangan / Tempat) です",
        explain: "Pola dasar untuk memperkenalkan ruangan tempat kamu dan lawan bicara sedang berdiri, misalnya saat tur asrama atau rumah baru. Kata ここ menunjuk lokasi yang dekat dengan pembicara. Kalau ingin menunjuk ruangan yang agak jauh di ujung lorong, kamu bisa memakai あちらは (di sebelah sana) atau あそこは (di sana) lalu diakhiri です.",
        pitfall: "Jangan menambahkan partikel に setelah ここ pada pola ini. Salah: ここにだいどころです. Benar: ここはだいどころです.",
        examples: [
          { jp: "ここはおふろです。", romaji: "Koko wa ofuro desu.", id: "Ini kamar mandi.", audio: "ここはおふろです。" },
          { jp: "ここはラカさんのへやです。どうぞ。", romaji: "Koko wa Raka-san no heya desu. Douzo.", id: "Ini kamar Raka. Silakan masuk.", audio: "ここはらかさんのへやです。どうぞ。" },
          { jp: "あちらはリビングとだいどころです。", romaji: "Achira wa ribingu to daidokoro desu.", id: "Di sebelah sana ruang tamu dan dapur.", audio: "あちらはりびんぐとだいどころです。" }
        ]
      },
      {
        title: "➋ Keberadaan & Jumlah Ruangan: (Tempat) に (Benda) が (Jumlah) あります",
        formula: "(Tempat) に (Benda/Ruangan) が (Jumlah) あります",
        explain: "Gunakan pola ini untuk menjelaskan fasilitas atau ruangan apa saja yang ada di suatu tempat. Partikel に menandai lokasi, sedangkan partikel が menandai benda yang berada di lokasi tersebut. Bila ingin menyebutkan jumlahnya, letakkan angka hitungan tepat sebelum あります tanpa partikel tambahan (misalnya へやが4つあります).",
        pitfall: "Banyak pembelajar Indonesia menyelipkan の di antara angka dan benda atau meletakkan angka setelah あります. Ingat urutannya: (Benda) が (Angka) あります.",
        table: [
          { col1: "Jumlah", col2: "Hitungan Umum (〜つ)", col3: "Contoh Kalimat" },
          { col1: "1", col2: "ひとつ (1つ)", col3: "だいどころがひとつあります。" },
          { col1: "2", col2: "ふたつ (2つ)", col3: "エアコンがふたつあります。" },
          { col1: "3", col2: "みっつ (3つ)", col3: "2かいにへやがみっつあります。" },
          { col1: "4", col2: "よっつ (4つ)", col3: "1かいにへやがよっつあります。" }
        ],
        examples: [
          { jp: "ここにかいだんがあります。", romaji: "Koko ni kaidan ga arimasu.", id: "Di sini ada tangga.", audio: "ここにかいだんがあります。" },
          { jp: "1かいにおふろとトイレとだいどころがあります。", romaji: "Ikkai ni ofuro to toire to daidokoro ga arimasu.", id: "Di lantai 1 ada kamar mandi, toilet, dan dapur.", audio: "いっかいにおふろとといれとだいどころがあります。" },
          { jp: "2かいにへやが3つあります。", romaji: "Nikai ni heya ga mittsu arimasu.", id: "Di lantai 2 ada 3 kamar.", audio: "にかいにへやがみっつあります。" }
        ]
      },
      {
        title: "➌ Menyatakan Tidak Ada: ありません ／ ないです",
        formula: "(Benda) は ありません ／ (Benda) は ないです",
        explain: "Untuk menjawab negatif atas pertanyaan ketersediaan alat (〜はありますか？), gunakan ありません atau ないです. Keduanya memiliki arti yang sama ('tidak ada'). Bentuk ありません terasa lebih formal dan rapi, sedangkan ないです sangat lazim dipakai dalam obrolan santai sehari-hari. Perhatikan pula bahwa dalam kalimat negatif, partikel が sering berubah menjadi は.",
        pitfall: "Jangan katakan ありますじゃありません! Bentuk negatif dari あります sudah tersendiri, yaitu ありません atau ないです.",
        examples: [
          { jp: "トースターはありません。", romaji: "Toosutaa wa arimasen.", id: "Pemanggang rotinya tidak ada.", audio: "とーすたーはありません。" },
          { jp: "ベッドはないです。", romaji: "Beddo wa nai desu.", id: "Tidak ada tempat tidur.", audio: "べっどはないです。" },
          { jp: "へやにワイファイはありますか？ — いいえ、ないです。", romaji: "Heya ni waifai wa arimasu ka? — Iie, nai desu.", id: "Apakah di kamar ada Wi-Fi? — Tidak ada.", audio: "へやにわいふぁいはありますか？いいえ、ないです。" }
        ]
      },
      {
        title: "➍ Mendeskripsikan Rumah dengan Kata Sifat な & い",
        formula: "(Topik) は (Kata Sifat な) です ／ (Kata Sifat い) です",
        explain: "Bahasa Jepang membagi kata sifat menjadi dua kelompok: kata sifat な (seperti しずか, べんり, きれい) dan kata sifat い (seperti せまい, ひろい, ふるい, あかるい, とおい). Saat ditaruh di akhir kalimat sopan, buang な lalu tambahkan です, sedangkan untuk kata sifat い cukup tambahkan です langsung setelah い. Tambahkan ちょっと untuk melembutkan kritik atau とても untuk menekankan kesan positif.",
        pitfall: "Jebakan paling sering: きれい memang berakhir dengan huruf い, tetapi termasuk kata sifat な! Pengucapannya pun panjang: kiree (bukan kire-i).",
        table: [
          { col1: "Kelompok", col2: "Contoh Kata", col3: "Kalimat Sopan" },
          { col1: "Kata Sifat な", col2: "しずか (tenang), べんり (praktis)", col3: "いえはしずかです。" },
          { col1: "Pengecualian な", col2: "きれい (bersih / rapi)", col3: "へやはとてもきれいです。" },
          { col1: "Kata Sifat い", col2: "せまい (sempit), ふるい (tua)", col3: "ちょっとせまいです。" }
        ],
        examples: [
          { jp: "いえはとてもしずかです。", romaji: "Ie wa totemo shizuka desu.", id: "Rumahnya sangat tenang.", audio: "いえはとてもしずかです。" },
          { jp: "キッチンはちょっとせまいです。", romaji: "Kitchin wa chotto semai desu.", id: "Dapurnya agak sempit.", audio: "きっちんはちょっとせまいです。" },
          { jp: "たてものはふるいですが、きれいです。", romaji: "Tatemono wa furui desu ga, kirei desu.", id: "Bangunannya tua, tetapi bersih.", audio: "たてものはふるいですが、きれいです。" }
        ]
      },
      {
        title: "➎ Bentuk Negatif Kata Sifat: 〜じゃないです ／ 〜くないです",
        formula: "Kata Sifat な → 〜じゃないです (じゃありません) ／ Kata Sifat い → 〜くないです (くありません)",
        explain: "Saat ingin menyangkal sifat hunian atau lingkungan, cara mengubahnya berbeda antara kedua kelompok. Kata sifat な cukup mengganti です menjadi じゃないです (atau じゃありません yang lebih formal). Kata sifat い mengganti huruf terakhir い menjadi くないです (atau くありません). Kamu juga dapat menambahkan あまり di depan kalimat negatif untuk arti 'tidak begitu'.",
        pitfall: "Karena きれい adalah kata sifat な, bentuk negatifnya adalah きれいじゃないです (BUKAN きれくないです!).",
        table: [
          { col1: "Kata Sifat", col2: "Positif", col3: "Negatif" },
          { col1: "しずか (な)", col2: "しずかです", col3: "しずかじゃないです" },
          { col1: "きれい (な)", col2: "きれいです", col3: "きれいじゃないです" },
          { col1: "ひろい (い)", col2: "ひろいです", col3: "ひろくないです" },
          { col1: "ちかい (い)", col2: "ちかいです", col3: "ちかくないです" }
        ],
        examples: [
          { jp: "アパートはあまりしずかじゃないです。", romaji: "Apaato wa amari shizuka ja nai desu.", id: "Apartemennya tidak begitu tenang.", audio: "あぱーとはあまりしずかじゃないです。" },
          { jp: "りょうはひろくないです。", romaji: "Ryou wa hirokunai desu.", id: "Asramanya tidak luas.", audio: "りょうはひろくないです。" },
          { jp: "かいしゃはおおきいですか？ — いえ、あまりおおきくないです。", romaji: "Kaisha wa ookii desu ka? — Ie, amari ookikunai desu.", id: "Apakah perusahaannya besar? — Tidak, tidak begitu besar.", audio: "かいしゃはおおきいですか？いえ、あまりおおきくないです。" }
        ]
      },
      {
        title: "Menggabungkan Dua Kesan Ruangan: 〜くて ／ 〜で",
        formula: "Kata Sifat い (buang い) + くて ／ Kata Sifat な + で",
        explain: "Ketika ingin memuji atau menjelaskan dua sifat sekaligus dalam satu kalimat agar terdengar lebih alami, sambungkan sifat pertama dengan bentuk sambung: kata sifat い berubah menjadi 〜くて (misalnya ひろくて, あかるくて, ちかくて), sedangkan kata sifat な ditambah で (しずかで, きれいで, べんりで). Kata khusus いい (bagus) berubah menjadi よくて.",
        pitfall: "Jangan menggabungkan dua kata sifat memakai と (contoh salah: ひろいとあかるい). Gunakan selalu 〜くて atau 〜で.",
        examples: [
          { jp: "このへやはひろくてあかるいです。", romaji: "Kono heya wa hirokute akarui desu.", id: "Kamar ini luas dan terang.", audio: "このへやはひろくてあかるいです。" },
          { jp: "まわりはしずかできれいです。", romaji: "Mawari wa shizuka de kirei desu.", id: "Lingkungannya tenang dan bersih.", audio: "まわりはしずかできれいです。" },
          { jp: "えきからちかくてべんりです。", romaji: "Eki kara chikakute benri desu.", id: "Dekat dari stasiun dan praktis.", audio: "えきからちかくてべんりです。" }
        ]
      }
    ],
    realWorldCards: [
      {
        title: "Tombol Mesin Cuci & Remote AC",
        kind: "Panel Alat Rumah",
        layout: "signs",
        keepKanji: true,
        note: "Tombol mesin cuci dan remote AC di Jepang hampir selalu ditulis dalam Kanji singkat tanpa bahasa Inggris. Hafalkan pasangan fungsi utamanya!",
        lines: [
          { tag: "AC & Cuci", badge: "ON", jp: "運転[うんてん]", romaji: "Unten", id: "Nyalakan / mulai jalankan alat", audio: "うんてん" },
          { tag: "AC & Cuci", badge: "OFF", jp: "停止[ていし]", romaji: "Teishi", id: "Matikan / hentikan alat", audio: "ていし" },
          { tag: "Remote AC", jp: "冷房[れいぼう]", romaji: "Reibou", id: "Mode pendingin (dipakai saat musim panas)", audio: "れいぼう" },
          { tag: "Remote AC", jp: "暖房[だんぼう]", romaji: "Danbou", id: "Mode pemanas (dipakai saat musim dingin)", audio: "だんぼう" },
          { tag: "Remote AC", jp: "除湿[じょしつ]", romaji: "Joshitsu", id: "Mode pengering udara (saat lembap / hujan)", audio: "じょしつ" },
          { tag: "Remote AC", jp: "風量[ふうりょう]", romaji: "Fuuryou", id: "Atur kekuatan embusan angin", audio: "ふうりょう" },
          { tag: "Mesin Cuci", jp: "洗濯[せんたく]", romaji: "Sentaku", id: "Proses mencuci pakaian", audio: "せんたく" },
          { tag: "Mesin Cuci", jp: "脱水[だっすい]", romaji: "Dassui", id: "Proses memeras air (spin)", audio: "だっすい" }
        ]
      }
    ],
    lifeTips: [
      {
        title: "Ciri Khas Rumah Jepang & Format Denah (2LDK)",
        body: "Mayoritas rumah di Jepang tetap berstruktur kayu. Denahnya ditulis singkat seperti 2LDK: angka adalah jumlah kamar tidur, L adalah ruang santai (リビング), D ruang makan (ダイニング), dan K dapur (キッチン). Ciri paling khas adalah げんかん (area masuk lebih rendah untuk melepas sepatu) serta ruang mandi (おふろ) yang biasanya terpisah dari toilet (トイレ)."
      },
      {
        title: "Tidur di Atas ふとん (Futon) & Perawatannya",
        body: "Di kamar beralas たたみ, alas bawah disebut しきぶとん dan selimut tebal di atas disebut かけぶとん. Biasakan melipat dan mengangkat ふとん setiap pagi agar kelembapan tidak terperangkap di lantai. Jika dibiarkan tergelar terus, jamur dan tungau mudah muncul. Jemur rutin di balkon atau gunakan ふとんかんそうき (mesin pengering futon)."
      },
      {
        title: "Bedanya アパート, マンション, & いっこだて",
        body: "Di Jepang, アパート umumnya bangunan sewa 2–3 lantai berbahan kayu/baja ringan tanpa lift dengan biaya lebih hemat. マンション adalah gedung apartemen beton bertingkat yang lebih kedap suara (gedung pencakar langit disebut タワマン). Sementara いっこだて adalah rumah tapak terpisah yang sering dipilih keluarga. Secara hukum sebenarnya tidak ada batas kaku antara istilah アパート dan マンション."
      },
      {
        title: "Hidup di Asrama Perusahaan (りょう)",
        body: "Banyak perusahaan dan sekolah menyediakan りょう (asrama staf atau siswa) dengan sewa sangat terjangkau. Umumnya penghuni mendapat kamar pribadi, sedangkan dapur, toilet, dan kamar mandi dipakai bersama. Ada pula asrama tanpa kamar pribadi (hanya pembagian tempat tidur) maupun asrama yang menyediakan makan harian di kantin."
      },
      {
        title: "Sistem Alamat Jepang (Dari Besar ke Kecil)",
        body: "Berbeda dari Indonesia, alamat Jepang diurutkan dari unit terbesar ke terkecil: kode pos 7 digit (〒 3+4 angka) → 47 prefektur (と khusus Tokyo, どう Hokkaido, ふ Osaka & Kyoto, けん untuk 43 sisanya) → kota/distrik/desa → kelurahan → nomor blok dan bangunan (ちょうめ・ばんち・ごう). Pastikan urutannya benar saat mengisi formulir paket atau bank."
      }
    ],
    quiz: [
      {
        prompt: "Saat musim panas di Jepang, tombol mana pada remote AC yang harus ditekan untuk mendinginkan kamar?",
        audio: "れいぼう",
        options: [
          "だんぼう",
          "れいぼう",
          "だっすい",
          "ていし"
        ],
        optionRomajis: [
          "Danbou",
          "Reibou",
          "Dassui",
          "Teishi"
        ],
        answer: 1,
        explain: "れいぼう adalah mode pendingin untuk musim panas. だんぼう adalah pemanas (musim dingin), だっすい adalah peras air di mesin cuci, dan ていし berarti berhenti/mati."
      },
      {
        prompt: "Kamu ingin mengecek apakah asrama menyediakan microwave. Kalimat tanya yang paling tepat adalah…",
        audio: "でんしれんじはありますか",
        options: [
          "でんしレンジはありますか？",
          "ここはでんしレンジです。",
          "でんしレンジはちょっとせまいです。",
          "でんしレンジにすんでいます。"
        ],
        optionRomajis: [
          "Denshi renji wa arimasu ka?",
          "Koko wa denshi renji desu.",
          "Denshi renji wa chotto semai desu.",
          "Denshi renji ni sunde imasu."
        ],
        answer: 0,
        explain: "Pola (Benda) はありますか？ dipakai untuk menanyakan keberadaan atau ketersediaan barang dan fasilitas di rumah maupun asrama."
      },
      {
        prompt: "Bagaimana bentuk negatif sopan yang benar untuk kalimat このへやはきれいです (Kamar ini bersih)?",
        audio: "このへやはきれいじゃないです",
        options: [
          "このへやはきれくないです。",
          "このへやはきれいじゃないです。",
          "このへやはきれいありません。",
          "このへやはきれいないです。"
        ],
        optionRomajis: [
          "Kono heya wa kirekunai desu.",
          "Kono heya wa kirei ja nai desu.",
          "Kono heya wa kirei arimasen.",
          "Kono heya wa kirei nai desu."
        ],
        answer: 1,
        explain: "Meskipun berakhiran huruf い, きれい termasuk kata sifat な (dibaca kiree). Karena itu bentuk negatifnya adalah きれいじゃないです atau きれいじゃありません."
      },
      {
        prompt: "Apa arti dari kalimat 2かいにへやが4つあります?",
        audio: "にかいにへやがよっつあります",
        options: [
          "Di lantai 4 ada 2 kamar",
          "Ada 2 kamar mandi di lantai 1",
          "Di lantai 2 ada 4 kamar",
          "Kamar nomor 2 berada di lantai 4"
        ],
        optionRomajis: [
          "Di lantai 4 ada 2 kamar",
          "Ada 2 kamar mandi di lantai 1",
          "Di lantai 2 ada 4 kamar",
          "Kamar nomor 2 berada di lantai 4"
        ],
        answer: 2,
        explain: "2かいに menunjukkan lokasi (di lantai 2), dan へやが4つあります menyebutkan jumlah bendanya (ada 4 kamar)."
      },
      {
        prompt: "Pada brosur apartemen tertulis 2LDK. Apa arti singkatan tersebut?",
        audio: "にえるでぃーけー",
        options: [
          "Apartemen 2 lantai dengan 2 lift",
          "2 kamar tidur, ruang santai, ruang makan, dan dapur",
          "2 toilet dan 2 kamar mandi terpisah",
          "Biaya sewa 2 bulan tanpa listrik"
        ],
        optionRomajis: [
          "Apartemen 2 lantai dengan 2 lift",
          "2 kamar tidur, ruang santai, ruang makan, dan dapur",
          "2 toilet dan 2 kamar mandi terpisah",
          "Biaya sewa 2 bulan tanpa listrik"
        ],
        answer: 1,
        explain: "Dalam format denah Jepang, angka menunjukkan jumlah kamar tidur, L berarti Living (ruang santai), D berarti Dining (ruang makan), dan K berarti Kitchen (dapur)."
      },
      {
        prompt: "Senior membuka pintu rumah sambil berkata どうぞ、はいってください。くつをぬいでください。 Apa jawaban paling alami saat kamu melangkah masuk?",
        audio: "どうぞ、はいってください。くつをぬいでください",
        options: [
          "おじゃまします！",
          "おさきにしつれいします！",
          "いってらっしゃい！",
          "おかえりなさい！"
        ],
        optionRomajis: [
          "Ojama shimasu!",
          "Osaki ni shitsurei shimasu!",
          "Itterasshai!",
          "Okaerinasai!"
        ],
        answer: 0,
        explain: "おじゃまします diucapkan tamu saat masuk rumah orang lain (setelah melepas sepatu di げんかん). おさきにしつれいします untuk pamit pulang kantor lebih dulu, いってらっしゃい melepas orang berangkat, dan おかえりなさい menyambut yang baru pulang."
      },
      {
        prompt: "Manakah kalimat yang benar saat memperkenalkan area dapur tempat kamu dan lawan bicara sedang berdiri?",
        audio: "ここはだいどころです",
        options: [
          "ここにだいどころです。",
          "ここはだいどころにいます。",
          "ここがだいどころであります。",
          "ここはだいどころです。"
        ],
        optionRomajis: [
          "Koko ni daidokoro desu.",
          "Koko wa daidokoro ni imasu.",
          "Koko ga daidokoro de arimasu.",
          "Koko wa daidokoro desu."
        ],
        answer: 3,
        explain: "Untuk memperkenalkan ruangan secara langsung digunakan pola ここは (Ruangan) です tanpa partikel に. Bentuk います salah karena dapur adalah tempat/benda mati, bukan orang."
      },
      {
        prompt: "Staf asrama berkata ふとんはないですから、じゅんびしてくださいね。 Apa maksud kalimat tersebut?",
        audio: "ふとんはないですから、じゅんびしてくださいね",
        options: [
          "Futon sudah dicuci, jadi tinggal pakai saja",
          "Kamar mandinya tidak ada air panas",
          "Futon tidak tersedia, jadi tolong siapkan sendiri",
          "Kasur lipat wajib ditinggal saat pindah"
        ],
        optionRomajis: [
          "Futon sudah dicuci, jadi tinggal pakai saja",
          "Kamar mandinya tidak ada air panas",
          "Futon tidak tersedia, jadi tolong siapkan sendiri",
          "Kasur lipat wajib ditinggal saat pindah"
        ],
        answer: 2,
        explain: "ないです berarti 'tidak ada' (bentuk percakapan dari ありません) dan じゅんびしてください artinya 'tolong siapkan'. Jadi kamu perlu menyiapkan ふとん sendiri."
      },
      {
        prompt: "Saat musim hujan udara kamar terasa sangat lembap. Tombol mana pada remote AC yang sebaiknya kamu tekan?",
        audio: "じょしつ",
        options: [
          "じょしつ",
          "だんぼう",
          "れいぼう",
          "ていし"
        ],
        optionRomajis: [
          "Joshitsu",
          "Danbou",
          "Reibou",
          "Teishi"
        ],
        answer: 0,
        explain: "じょしつ adalah mode pengering/penurun kelembapan udara (shitsudo). だんぼう untuk memanaskan, れいぼう untuk mendinginkan, dan ていし untuk mematikan AC."
      },
      {
        prompt: "Kamu ingin menggabungkan dua kesan positif: 'Kamar ini luas dan terang'. Manakah kalimat yang tata bahasanya tepat?",
        audio: "このへやはひろくてあかるいです",
        options: [
          "このへやはひろいとあかるいです。",
          "このへやはひろいで、あかるいです。",
          "このへやはひろくあかるいです。",
          "このへやはひろくてあかるいです。"
        ],
        optionRomajis: [
          "Kono heya wa hiroi to akarui desu.",
          "Kono heya wa hiroi de, akarui desu.",
          "Kono heya wa hiroku akarui desu.",
          "Kono heya wa hirokute akarui desu."
        ],
        answer: 3,
        explain: "Dua kata sifat い disambung dengan mengubah akhiran い menjadi 〜くて (ひろい → ひろくて). Jangan memakai と atau で untuk kata sifat い."
      },
      {
        prompt: "Pilih bentuk sambung kata sifat な yang benar untuk kalimat 'Lingkungannya tenang dan bersih'.",
        audio: "まわりはしずかできれいです",
        options: [
          "まわりはしずかくてきれいです。",
          "まわりはしずかときれいです。",
          "まわりはしずかできれいです。",
          "まわりはしずかなきれいです。"
        ],
        optionRomajis: [
          "Mawari wa shizukakute kirei desu.",
          "Mawari wa shizuka to kirei desu.",
          "Mawari wa shizuka de kirei desu.",
          "Mawari wa shizuka na kirei desu."
        ],
        answer: 2,
        explain: "Kata sifat な (seperti しずか dan べんり) disambungkan memakai partikel で (しずかで). Bentuk 〜くて hanya berlaku untuk kata sifat い."
      },
      {
        prompt: "Rekan kerja bertanya: へやにエアコンはありますか？ Jika tidak ada AC di kamarmu, jawaban sopan yang paling tepat adalah…",
        audio: "へやにえあこんはありますか",
        options: [
          "いいえ、ありますじゃありません。",
          "いいえ、ありません。",
          "いいえ、いません。",
          "いいえ、あかるくないです。"
        ],
        optionRomajis: [
          "Iie, arimasu ja arimasen.",
          "Iie, arimasen.",
          "Iie, imasen.",
          "Iie, akarukunai desu."
        ],
        answer: 1,
        explain: "Bentuk negatif dari あります adalah ありません atau ないです (bukan ありますじゃありません). Kata いません khusus untuk orang dan hewan."
      },
      {
        prompt: "Manakah kalimat negatif yang tepat untuk menyatakan 'Apartemen saya tidak begitu dekat dari stasiun'?",
        audio: "えきからあまりちかくないです",
        options: [
          "えきからあまりちかいじゃないです。",
          "えきからちかくありませんです。",
          "えきからとてもちかくないです。",
          "えきからあまりちかくないです。"
        ],
        optionRomajis: [
          "Eki kara amari chikai ja nai desu.",
          "Eki kara chikaku arimasen desu.",
          "Eki kara totemo chikakunai desu.",
          "Eki kara amari chikakunai desu."
        ],
        answer: 3,
        explain: "Kata sifat い (ちかい) berubah menjadi ちかくないです. Kata あまり berpasangan dengan bentuk negatif untuk arti 'tidak begitu'."
      },
      {
        prompt: "Apa fungsi kata ちょっと dalam kalimat へやはちょっとせまいですが、あかるいです?",
        audio: "へやはちょっとせまいですが、あかるいです",
        options: [
          "Melembutkan kesan negatif agar terdengar sopan",
          "Mengubah arti せまい menjadi sangat luas",
          "Menandakan bahwa kalimat masih berbentuk tanya",
          "Menunjukkan jumlah ruangan ada satu buah"
        ],
        optionRomajis: [
          "Melembutkan kesan negatif agar terdengar sopan",
          "Mengubah arti せまい menjadi sangat luas",
          "Menandakan bahwa kalimat masih berbentuk tanya",
          "Menunjukkan jumlah ruangan ada satu buah"
        ],
        answer: 0,
        explain: "Di depan kata sifat yang bernuansa kurang baik (せまい, ふるい, とおい), ちょっと ('agak') berfungsi memperhalus penilaian agar tidak terdengar kasar."
      },
      {
        prompt: "Apa arti istilah マンション dalam kehidupan sehari-hari di Jepang?",
        audio: "まんしょん",
        options: [
          "Rumah tapak kayu bertaman luas",
          "Asrama karyawan dengan dapur bersama",
          "Gedung apartemen beton bertingkat",
          "Rumah penginapan tradisional Jepang"
        ],
        optionRomajis: [
          "Rumah tapak kayu bertaman luas",
          "Asrama karyawan dengan dapur bersama",
          "Gedung apartemen beton bertingkat",
          "Rumah penginapan tradisional Jepang"
        ],
        answer: 2,
        explain: "Berbeda dari bahasa Inggris/Indonesia, マンション di Jepang merujuk pada gedung apartemen beton bertingkat. Rumah tapak disebut いっこだて dan apartemen kayu 2–3 lantai biasanya disebut アパート."
      },
      {
        prompt: "Pada panel mesin cuci Jepang tertulis tombol スタート dan だっすい. Arti kata だっすい adalah…",
        audio: "だっすい",
        options: [
          "Memilih mode pencucian lembut",
          "Menyalakan daya utama mesin",
          "Membilas pakaian dengan sabun",
          "Proses memeras air (spin)"
        ],
        optionRomajis: [
          "Memilih mode pencucian lembut",
          "Menyalakan daya utama mesin",
          "Membilas pakaian dengan sabun",
          "Proses memeras air (spin)"
        ],
        answer: 3,
        explain: "だっすい adalah tahap memeras air (spin) pada mesin cuci. Mencuci disebut せんたく, program pilihan disebut コース, dan mulai disebut スタート."
      },
      {
        prompt: "Saat survei apartemen sewa, kamu ingin bertanya 'Sampai stasiun, kira-kira berapa lama berjalan kaki?'. Kalimat yang tepat adalah…",
        audio: "えきまであるいてどのくらいですか",
        options: [
          "えきはなんじにおきますか？",
          "えきまでなにがありますか？",
          "えきまであるいてどのくらいですか？",
          "えきのどこにすんでいますか？"
        ],
        optionRomajis: [
          "Eki wa nanji ni okimasu ka?",
          "Eki made nani ga arimasu ka?",
          "Eki made aruite dono kurai desu ka?",
          "Eki no doko ni sunde imasu ka?"
        ],
        answer: 2,
        explain: "あるいてどのくらいですか？ dipakai untuk menanyakan perkiraan durasi jalan kaki menuju tujuan (misalnya dijawab えきまであるいて8ぷんぐらいです)."
      },
      {
        prompt: "Bagaimana pengucapan yang benar untuk '8 menit' pada kalimat えきまであるいて8ぷんぐらいです?",
        audio: "はっぷんぐらいです",
        options: [
          "はっぷん (happun)",
          "はちふん (hachifun)",
          "はちぶん (hachibun)",
          "やっぷん (yappun)"
        ],
        optionRomajis: [
          "Happun",
          "Hachifun",
          "Hachibun",
          "Yappun"
        ],
        answer: 0,
        explain: "Angka 8 dengan satuan menit (ふん) mengalami perubahan bunyi menjadi はっぷん (happun), bukan hachifun."
      },
      {
        prompt: "Urutan penulisan alamat surat atau formulir bank di Jepang yang benar adalah…",
        audio: "ゆうびんばんごう、とどうふけん、しちょうそん",
        options: [
          "Nomor kamar → nama jalan → kota → kode pos",
          "Kode pos → prefektur → kota/distrik → kelurahan → blok/bangunan",
          "Nama bangunan → kode pos → prefektur → nomor blok",
          "Negara → nomor blok → kota → kode pos"
        ],
        optionRomajis: [
          "Nomor kamar → nama jalan → kota → kode pos",
          "Kode pos → prefektur → kota/distrik → kelurahan → blok/bangunan",
          "Nama bangunan → kode pos → prefektur → nomor blok",
          "Negara → nomor blok → kota → kode pos"
        ],
        answer: 1,
        explain: "Berbeda dari Indonesia (kecil ke besar), alamat Jepang diurutkan dari unit terbesar ke terkecil dimulai dari kode pos 7 digit (〒) dan prefektur (と/どう/ふ/けん)."
      },
      {
        prompt: "Mengapa ふとん di kamar beralas たたみ sebaiknya dilipat dan diangkat setiap pagi?",
        audio: "まいあさふとんをたたみます",
        options: [
          "Karena aturan hukum melarang tidur di atas tatami",
          "Supaya remote AC bisa bekerja lebih dingin",
          "Agar mudah dipindahkan ke kamar mandi",
          "Agar kelembapan tidak terperangkap sehingga jamur dan tungau tidak muncul"
        ],
        optionRomajis: [
          "Karena aturan hukum melarang tidur di atas tatami",
          "Supaya remote AC bisa bekerja lebih dingin",
          "Agar mudah dipindahkan ke kamar mandi",
          "Agar kelembapan tidak terperangkap sehingga jamur dan tungau tidak muncul"
        ],
        answer: 3,
        explain: "Udara lembap yang terperangkap di bawah kasur tatami dapat memicu jamur dan tungau. Karena itu ふとん rutin dilipat setiap pagi dan dijemur atau dikeringkan."
      }
    ]
  };

  /* =========================================================================
   * BAB 8 — しょくどうに います (Can-do 31–34)
   * ========================================================================= */
  L[8] = {
    dialogs: [
      {
        title: "Dialog 1 · Tur Ruang Kantor & Fungsinya",
        context: "Senior mengajak Raka berkeliling di hari pertama kerja untuk mengenal ruangan penting beserta kegiatan yang dilakukan di masing-masing ruang.",
        note: "Untuk menjelaskan kegiatan yang dilakukan di sebuah ruangan, gunakan partikel で: ここでうちあわせをします (di sini kami briefing/rapat), ここできがえます (di sini berganti seragam).",
        lines: [
          {
            speaker: "Senior",
            jp: "ここはうけつけです。となりはじむしょです。",
            romaji: "Koko wa uketsuke desu. Tonari wa jimusho desu.",
            id: "Ini resepsionis. Di sebelahnya adalah kantor administrasi.",
            audio: "ここはうけつけです。となりはじむしょです。"
          },
          {
            speaker: "Raka",
            jp: "かいぎしつはどこですか？",
            romaji: "Kaigishitsu wa doko desu ka?",
            id: "Ruang rapatnya di mana?",
            audio: "かいぎしつはどこですか？"
          },
          {
            speaker: "Senior",
            jp: "そのおくです。ここでまいあさうちあわせをします。",
            romaji: "Sono oku desu. Koko de maiasa uchiawase o shimasu.",
            id: "Di bagian dalam sana. Di sini setiap pagi kami mengadakan briefing.",
            audio: "そのおくです。ここでまいあさうちあわせをします。"
          },
          {
            speaker: "Raka",
            jp: "こういしつとしょくどうはどこにありますか？",
            romaji: "Kouishitsu to shokudou wa doko ni arimasu ka?",
            id: "Ruang ganti dan kantinnya ada di mana?",
            audio: "こういしつとしょくどうはどこにありますか？"
          },
          {
            speaker: "Senior",
            jp: "こういしつは1かいです。ここできがえます。2かいはしょくどうときゅうけいしつです。",
            romaji: "Kouishitsu wa ikkai desu. Koko de kigaemasu. Nikai wa shokudou to kyuukeishitsu desu.",
            id: "Ruang ganti di lantai 1. Di sini kamu berganti seragam. Lantai 2 adalah kantin dan ruang istirahat.",
            audio: "こういしつはいっかいです。ここできがえます。にかいはしょくどうときゅうけいしつです。"
          },
          {
            speaker: "Raka",
            jp: "よくわかりました！きゅうとうしつもありますか？",
            romaji: "Yoku wakarimashita! Kyuutoushitsu mo arimasu ka?",
            id: "Sudah jelas sekali! Apakah ada pantry tempat air panas juga?",
            audio: "よくわかりました！きゅうとうしつもありますか？"
          }
        ]
      },
      {
        title: "Dialog 2 · Menanyakan Keberadaan Rekan Kerja",
        context: "Raka mencari Pak Tanaka untuk menyerahkan lembar presensi, tetapi beliau tidak ada di meja kerjanya.",
        note: "Untuk menanyakan keberadaan orang, gunakan どこにいますか？ (atau singkatnya どこですか？). Saat orang tersebut tidak ada, kamu bisa memakai いません atau いないです lalu memperkirakan tempatnya dengan たぶん (mungkin).",
        lines: [
          {
            speaker: "Raka",
            jp: "すみません、たなかさん、いますか？",
            romaji: "Sumimasen, Tanaka-san, imasu ka?",
            id: "Permisi, apakah Pak Tanaka ada?",
            audio: "すみません、たなかさん、いますか？"
          },
          {
            speaker: "Sato",
            jp: "たなかさんですか？じむしょにはいませんね。",
            romaji: "Tanaka-san desu ka? Jimusho ni wa imasen ne.",
            id: "Pak Tanaka ya? Di ruang kantor tidak ada, ya.",
            audio: "たなかさんですか？じむしょにはいませんね。"
          },
          {
            speaker: "Raka",
            jp: "そうですか。どこにいますか？",
            romaji: "Sou desu ka. Doko ni imasu ka?",
            id: "Oh begitu. Kira-kira beliau ada di mana?",
            audio: "そうですか。どこにいますか？"
          },
          {
            speaker: "Sato",
            jp: "いま、1じなので、たぶんしょくどうにいますよ。さっき、やまださんもそこへいきました。",
            romaji: "Ima, ichiji na node, tabun shokudou ni imasu yo. Sakki, Yamada-san mo soko e ikimashita.",
            id: "Sekarang jam 1, jadi mungkin ada di kantin. Tadi Pak Yamada juga pergi ke sana.",
            audio: "いま、いちじなので、たぶんしょくどうにいますよ。さっき、やまださんもそこへいきました。"
          },
          {
            speaker: "Raka",
            jp: "わかりました。みてきます。ありがとうございます！",
            romaji: "Wakarimashita. Mite kimasu. Arigatou gozaimasu!",
            id: "Mengerti. Saya cek ke sana. Terima kasih!",
            audio: "わかりました。みてきます。ありがとうございます！"
          }
        ]
      },
      {
        title: "Dialog 3 · Menanyakan Letak Alat Kerja (ここ・そこ・あそこ)",
        context: "Raka sedang menempel label pada paket dan mencari lem, gunting, serta mesin fotokopi.",
        note: "Perhatikan jarak pembicara dan pendengar: ここ (dekat saya), そこ (dekat kamu), dan あそこ (jauh dari kita berdua). Jika barang langsung ditemukan, seru saja あ、ありました! (oh, ketemu!).",
        lines: [
          {
            speaker: "Raka",
            jp: "すみません、のり、ありますか？",
            romaji: "Sumimasen, nori, arimasu ka?",
            id: "Permisi, apakah ada lem?",
            audio: "すみません、のり、ありますか？"
          },
          {
            speaker: "Kobayashi",
            jp: "あ、ここにありますよ。どうぞ。",
            romaji: "A, koko ni arimasu yo. Douzo.",
            id: "Oh, ada di sini (dekat saya). Silakan.",
            audio: "あ、ここにありますよ。どうぞ。"
          },
          {
            speaker: "Raka",
            jp: "ありがとうございます！はさみはどこにありますか？",
            romaji: "Arigatou gozaimasu! Hasami wa doko ni arimasu ka?",
            id: "Terima kasih! Guntingnya ada di mana?",
            audio: "ありがとうございます！はさみはどこにありますか？"
          },
          {
            speaker: "Kobayashi",
            jp: "はさみはそこにありますよ。しろいつくえのうえです。",
            romaji: "Hasami wa soko ni arimasu yo. Shiroi tsukue no ue desu.",
            id: "Guntingnya ada di situ (dekat kamu). Di atas meja putih.",
            audio: "はさみはそこにありますよ。しろいつくえのうえです。"
          },
          {
            speaker: "Raka",
            jp: "あ、ありました！コピーきはあそこですね。",
            romaji: "A, arimashita! Kopiiki wa asoko desu ne.",
            id: "Oh, ketemu! Mesin fotokopinya yang di sebelah sana itu, ya.",
            audio: "あ、ありました！こぴーきはあそこですね。"
          }
        ]
      },
      {
        title: "Dialog 4 · Menjelaskan Posisi Benda Secara Detail",
        context: "Raka diminta mengirim dokumen dengan mesin fax dan membuang kemasan kosong, sehingga bertanya letak detailnya.",
        note: "Saat menyebut lokasi spesifik di kantor, gabungkan benda acuan + の + kata posisi (うえ・した・なか・よこ・となり・まえ・うしろ) + にあります agar rekan kerja langsung menemukannya tanpa bingung.",
        lines: [
          {
            speaker: "Raka",
            jp: "すみません、ファックスはどこにありますか？",
            romaji: "Sumimasen, fakkusu wa doko ni arimasu ka?",
            id: "Permisi, mesin faxnya ada di mana?",
            audio: "すみません、ふぁっくすはどこにありますか？"
          },
          {
            speaker: "Watanabe",
            jp: "あそこです。コピーきのよこにあります。",
            romaji: "Asoko desu. Kopiiki no yoko ni arimasu.",
            id: "Di sana. Ada di samping mesin fotokopi.",
            audio: "あそこです。こぴーきのよこにあります。"
          },
          {
            speaker: "Raka",
            jp: "わかりました。あと、テープとごみばこもありますか？",
            romaji: "Wakarimashita. Ato, teepu to gomibako mo arimasu ka?",
            id: "Mengerti. Lalu, apakah ada selotip dan tempat sampah juga?",
            audio: "わかりました。あと、てーぷとごみばこもありますか？"
          },
          {
            speaker: "Watanabe",
            jp: "テープはひきだしのなかにあります。ごみばこはそのつくえのしたです。",
            romaji: "Teepu wa hikidashi no naka ni arimasu. Gomibako wa sono tsukue no shita desu.",
            id: "Selotip ada di dalam laci. Tempat sampah ada di bawah meja itu.",
            audio: "てーぷはひきだしのなかにあります。ごみばこはそのつくえのしたです。"
          },
          {
            speaker: "Raka",
            jp: "たすかりました！ありがとうございます。",
            romaji: "Tasukarimashita! Arigatou gozaimasu.",
            id: "Sangat membantu! Terima kasih banyak.",
            audio: "たすかりました！ありがとうございます。"
          }
        ]
      },
      {
        title: "Dialog 5 · Mencari Ruang Rapat dari Papan Pintu & Menanyakan Letak Barang",
        context: "Raka diminta menyiapkan teh untuk tamu di ruang rapat nomor 2. Ia membaca papan nama pintu di lorong, lalu bertanya kepada Sato tentang letak teko, cangkir, dan keberadaan Kobayashi.",
        note: "Papan pintu ruang kantor Jepang biasanya singkat, misalnya だい1かいぎしつ (Ruang Rapat 1), じむしつ (Ruang Administrasi), そうこ (Gudang), dan きゅうけいしつ (Ruang Istirahat). Jika mencari seseorang, sebut namanya dengan 〜さんはいますか？, lalu tanyakan letaknya dengan どこにいますか？.",
        lines: [
          {
            speaker: "Raka",
            jp: "すみません、さとうさん。だい2かいぎしつはどこですか？",
            romaji: "Sumimasen, Satou-san. Dai ni kaigishitsu wa doko desu ka?",
            id: "Permisi, Sato. Ruang rapat nomor 2 di mana?",
            audio: "すみません、さとうさん。だい2かいぎしつはどこですか？"
          },
          {
            speaker: "Sato",
            jp: "だい2かいぎしつですか？このろうかのおくのへやです。ドアに「だい2かいぎしつ」とありますよ。",
            romaji: "Dai ni kaigishitsu desu ka? Kono rouka no oku no heya desu. Doa ni 'dai ni kaigishitsu' to arimasu yo.",
            id: "Ruang rapat nomor 2 ya? Kamar di ujung lorong ini. Di pintunya tertulis 'Ruang Rapat 2'.",
            audio: "だい2かいぎしつですか？このろうかのおくのへやです。ドアに「だい2かいぎしつ」とありますよ。"
          },
          {
            speaker: "Raka",
            jp: "ありがとうございます！あのう、おちゃのコップとおぼんはどこにありますか？",
            romaji: "Arigatou gozaimasu! Anou, ocha no koppu to obon wa doko ni arimasu ka?",
            id: "Terima kasih! Anu, cangkir teh dan nampannya ada di mana?",
            audio: "ありがとうございます！あのう、おちゃのコップとおぼんはどこにありますか？"
          },
          {
            speaker: "Sato",
            jp: "コップはきゅうけいしつのなかにあります。おぼんはそのしたのひきだしです。",
            romaji: "Koppu wa kyuukeishitsu no naka ni arimasu. Obon wa sono shita no hikidashi desu.",
            id: "Cangkirnya ada di dalam ruang istirahat. Nampannya ada di laci bawahnya.",
            audio: "コップはきゅうけいしつのなかにあります。おぼんはそのしたのひきだしです。"
          },
          {
            speaker: "Raka",
            jp: "きゅうけいしつは、どこですか？わたしは、まだよくわかりません。",
            romaji: "Kyuukeishitsu wa, doko desu ka? Watashi wa, mada yoku wakarimasen.",
            id: "Ruang istirahatnya di mana? Saya masih belum begitu paham.",
            audio: "きゅうけいしつは、どこですか？わたしは、まだよくわかりません。"
          },
          {
            speaker: "Sato",
            jp: "じむしつのとなりです。コップとおぼんは、そこにありますよ。",
            romaji: "Jimushitsu no tonari desu. Koppu to obon wa, soko ni arimasu yo.",
            id: "Di sebelah ruang administrasi. Cangkir dan nampannya ada di situ, kok.",
            audio: "じむしつのとなりです。コップとおぼんは、そこにありますよ。"
          },
          {
            speaker: "Raka",
            jp: "そうですか。あ、コバヤシさんはどこにいますか？しりょうをわたします。",
            romaji: "Sou desu ka. A, Kobayashi-san wa doko ni imasu ka? Shiryou o watashimasu.",
            id: "Oh begitu. Eh, Kobayashi ada di mana? Saya mau menyerahkan dokumen.",
            audio: "そうですか。あ、コバヤシさんはどこにいますか？しりょうをわたします。"
          },
          {
            speaker: "Sato",
            jp: "コバヤシさんは、たぶんそうこにいますよ。さっき、そうこへいきましたから。",
            romaji: "Kobayashi-san wa, tabun souko ni imasu yo. Sakki, souko e ikimashita kara.",
            id: "Kobayashi mungkin ada di gudang. Soalnya tadi dia pergi ke gudang.",
            audio: "コバヤシさんは、たぶんそうこにいますよ。さっき、そうこへいきましたから。"
          },
          {
            speaker: "Raka",
            jp: "そうこはどこですか？ドアのひょうじをみますね。",
            romaji: "Souko wa doko desu ka? Doa no hyouji o mimasu ne.",
            id: "Gudangnya di mana? Saya lihat papan nama pintunya, ya.",
            audio: "そうこはどこですか？ドアのひょうじをみますね。"
          },
          {
            speaker: "Sato",
            jp: "1かいのうけつけのうしろです。ドアに「そうこ」とありますよ。",
            romaji: "Ikkai no uketsuke no ushiro desu. Doa ni 'souko' to arimasu yo.",
            id: "Di belakang resepsionis lantai 1. Di pintunya tertulis 'Gudang'.",
            audio: "1かいのうけつけのうしろです。ドアに「そうこ」とありますよ。"
          },
          {
            speaker: "Raka",
            jp: "わかりました！まずおちゃをよういします。それから、コバヤシさんにあいます。ありがとうございます！",
            romaji: "Wakarimashita! Mazu ocha o youi shimasu. Sorekara, Kobayashi-san ni aimasu. Arigatou gozaimasu!",
            id: "Mengerti! Pertama saya siapkan teh. Setelah itu, saya menemui Kobayashi. Terima kasih banyak!",
            audio: "わかりました！まずおちゃをよういします。それから、コバヤシさんにあいます。ありがとうございます！"
          }
        ]
      },
      {
        title: "Dialog 6 · Hari Pertama: Lokasi Loker, Ruang Istirahat, & Tempat Sampah",
        context: "Di hari pertama bekerja, Arif menanyakan letak loker, ruang istirahat, dan tempat pembuangan sampah kepada Kobayashi.",
        note: "Saat menjelaskan lokasi fasilitas di kantor atau pabrik, perhatikan penanda posisi seperti みぎ (kanan), いちばんおく (paling dalam), dan ドアのよこ (samping pintu). Di Jepang, pemilahan sampah (ぶんべつ) sangat ketat—もえるゴミ (sampah mudah terbakar) dan プラスチック (plastik) selalu dipisahkan.",
        lines: [
          {
            speaker: "Arif",
            jp: "コバヤシさん、すみません。ロッカーはどこにありますか？",
            romaji: "Kobayashi-san, sumimasen. Rokkaa wa doko ni arimasu ka?",
            id: "Bu Kobayashi, permisi. Loker ada di mana ya?",
            audio: "コバヤシさん、すみません。ロッカーはどこにありますか？"
          },
          {
            speaker: "Kobayashi",
            jp: "ロッカーは、1かいのいりぐちのみぎにありますよ。アリフさんのばんごうは、12ばんです。",
            romaji: "Rokkaa wa, ikkai no iriguchi no migi ni arimasu yo. Arif-san no bangou wa, juuniban desu.",
            id: "Loker ada di sebelah kanan pintu masuk lantai 1. Nomor loker Arif nomor 12.",
            audio: "ロッカーは、いっかいのいりぐちのみぎにありますよ。アリフさんのばんごうは、じゅうにばんです。"
          },
          {
            speaker: "Arif",
            jp: "12ばんですね、わかりました。きゅうけいしつも、1かいですか？",
            romaji: "Juuniban desu ne, wakarimashita. Kyuukeishitsu mo, ikkai desu ka?",
            id: "Nomor 12 ya, mengerti. Ruang istirahat juga di lantai 1?",
            audio: "じゅうにばんですね、わかりました。きゅうけいしつも、いっかいですか？"
          },
          {
            speaker: "Kobayashi",
            jp: "いいえ、きゅうけいしつは2かいのいちばんおくです。でんしレンジとれいぞうこもあります。",
            romaji: "Iie, kyuukeishitsu wa nikai no ichiban oku desu. Denshi renji to reizouko mo arimasu.",
            id: "Bukan, ruang istirahat ada di paling dalam lantai 2. Ada microwave dan kulkas juga.",
            audio: "いいえ、きゅうけいしつはにかいのいちばんおくです。でんしレンジとれいぞうこもあります。"
          },
          {
            speaker: "Arif",
            jp: "べんりですね！あと、ゴミはどこにすてますか？",
            romaji: "Benri desu ne! Ato, gomi wa doko ni sutemasu ka?",
            id: "Praktis ya! Lalu, sampah dibuang di mana?",
            audio: "べんりですね！あと、ゴミはどこにすてますか？"
          },
          {
            speaker: "Kobayashi",
            jp: "ゴミばこは、きゅうけいしつのドアのよこです。もえるゴミとプラスチックは、べつにしてくださいね。",
            romaji: "Gomibako wa, kyuukeishitsu no doa no yoko desu. Moeru gomi to purasuchikku wa, betsu ni shite kudasai ne.",
            id: "Tempat sampah ada di samping pintu ruang istirahat. Tolong pisahkan sampah yang bisa dibakar dan plastik, ya.",
            audio: "ゴミばこは、きゅうけいしつのドアのよこです。もえるゴミとプラスチックは、べつにしてくださいね。"
          },
          {
            speaker: "Arif",
            jp: "はい、きちんときをつけます！おしえてくださって、ありがとうございます。",
            romaji: "Hai, kichinto ki o tsukemasu! Oshiete kudasatte, arigatou gozaimasu.",
            id: "Baik, saya akan memperhatikannya dengan baik! Terima kasih sudah memberi tahu.",
            audio: "はい、きちんときをつけます！おしえてくださって、ありがとうございます。"
          }
        ]
      }
    ],
    phrases: [
      { jp: "たなかさんはしょくどうにいます", romaji: "Tanaka-san wa shokudou ni imasu", id: "Pak Tanaka ada di kantin", audio: "たなかさんはしょくどうにいます" },
      { jp: "いま、きゅうけいしつにいます", romaji: "Ima, kyuukeishitsu ni imasu", id: "Sekarang beliau ada di ruang istirahat", audio: "いま、きゅうけいしつにいます" },
      { jp: "ここはかいぎしつです", romaji: "Koko wa kaigishitsu desu", id: "Ini adalah ruang rapat", audio: "ここはかいぎしつです" },
      { jp: "こういしつはどこですか？", romaji: "Kouishitsu wa doko desu ka?", id: "Ruang gantinya di mana?", audio: "こういしつはどこですか？" },
      { jp: "はさみは、そこにあります", romaji: "Hasami wa, soko ni arimasu", id: "Guntingnya ada di situ", audio: "はさみは、そこにあります" },
      { jp: "つくえのうえにあります", romaji: "Tsukue no ue ni arimasu", id: "Ada di atas meja", audio: "つくえのうえにあります" },
      { jp: "たなのなかにあります", romaji: "Tana no naka ni arimasu", id: "Ada di dalam rak", audio: "たなのなかにあります" },
      { jp: "ちょっとまってください、みてきます", romaji: "Chotto matte kudasai, mite kimasu", id: "Tunggu sebentar ya, saya cek dulu", audio: "ちょっとまってください、みてきます" }
    ],
    grammarNotes: [
      {
        title: "➊ Tempat Melakukan Aktivitas: (Tempat) で V-ます",
        formula: "(Tempat) で + (Kata Kerja Aktivitas)",
        explain: "Partikel で diletakkan setelah nama tempat untuk menunjukkan di mana suatu kegiatan berlangsung, misalnya saat menjelaskan fungsi ruangan di tempat kerja. Contohnya: ここできがえます (di sini berganti baju), しょくどうでひるごはんをたべます (makan siang di kantin).",
        pitfall: "Jangan tertukar dengan に! Pakai に untuk menyatakan keberadaan diam (しょくどうにいます), tetapi pakai で untuk aktivitas yang dikerjakan di tempat itu (しょくどうでたべます).",
        examples: [
          { jp: "ここはしょくどうです。ここでひるごはんをたべます。", romaji: "Koko wa shokudou desu. Koko de hirugohan o tabemasu.", id: "Ini kantin. Di sini kita makan siang.", audio: "ここはしょくどうです。ここでひるごはんをたべます。" },
          { jp: "かいぎしつでうちあわせをします。", romaji: "Kaigishitsu de uchiawase o shimasu.", id: "Kami melakukan rapat koordinasi di ruang rapat.", audio: "かいぎしつでうちあわせをします。" },
          { jp: "こういしつできがえます。", romaji: "Kouishitsu de kigaemasu.", id: "Kami berganti seragam di ruang ganti.", audio: "こういしつできがえます。" }
        ]
      },
      {
        title: "➋ Lokasi Orang: (Orang) は (Tempat) に います",
        formula: "(Orang) は (Tempat) に います ／ (Orang) は どこに いますか？",
        explain: "Untuk menanyakan atau menjelaskan keberadaan seseorang di kantor atau pabrik, jadikan orang itu topik dengan は lalu tandai tempatnya dengan に dan akhiri dengan います (dari kata kerja いる). Dalam jawaban singkat yang alami, bagian にいます sering diganti cukup dengan です (misalnya かいぎしつです).",
        pitfall: "Wajib memakai います untuk manusia dan hewan, bukan あります! Kalimat たなかさんはしょくどうにあります terdengar lucu karena menganggap Pak Tanaka benda mati.",
        examples: [
          { jp: "やまださんはしょくどうにいます。", romaji: "Yamada-san wa shokudou ni imasu.", id: "Pak Yamada ada di kantin.", audio: "やまださんはしょくどうにいます。" },
          { jp: "たなかさんはどこにいますか？ — かいぎしつです。", romaji: "Tanaka-san wa doko ni imasu ka? — Kaigishitsu desu.", id: "Pak Tanaka ada di mana? — Di ruang rapat.", audio: "たなかさんはどこにいますか？かいぎしつです。" },
          { jp: "やましたさんはそうこにいますよ。", romaji: "Yamashita-san wa souko ni imasu yo.", id: "Pak Yamashita ada di gudang, lho.", audio: "やましたさんはそうこにいますよ。" }
        ]
      },
      {
        title: "➌ Menyatakan Orang Tidak Ada: いません ／ いないです",
        formula: "(Orang) は いません ／ (Orang) は いないです",
        explain: "Bentuk negatif dari います adalah いません (lebih formal dan rapi) atau いないです (lebih santai dan sering terdengar di antara rekan kerja). Bila kamu tidak tahu pasti di mana orang itu berada, kamu dapat menambahkan たぶん〜にいます (mungkin ada di …) atau ちょっとわかりません (maaf, saya kurang tahu).",
        pitfall: "Jangan lupa mengubah partikel menjadi は (atau mengosongkannya dalam obrolan akrab) ketika menyangkal: たなかさん、いますか？ → いま、いません.",
        examples: [
          { jp: "つじさんはいませんね。", romaji: "Tsuji-san wa imasen ne.", id: "Pak Tsuji tidak ada, ya.", audio: "つじさんはいませんね。" },
          { jp: "さとうさん、いないですね。", romaji: "Satou-san, inai desu ne.", id: "Bu Sato tidak ada, ya.", audio: "さとうさん、いないですね。" },
          { jp: "いま、いません。たぶんかいぎしつにいます。", romaji: "Ima, imasen. Tabun kaigishitsu ni imasu.", id: "Sekarang tidak ada. Mungkin beliau di ruang rapat.", audio: "いま、いません。たぶんかいぎしつにいます。" }
        ]
      },
      {
        title: "➍ Lokasi Benda & Kata Tunjuk: ここ ・ そこ ・ あそこ",
        formula: "(Benda) は ここ / そこ / あそこ に あります",
        explain: "Pemilihan ここ, そこ, atau あそこ bergantung pada jarak antara pembicara dan pendengar. Gunakan ここ bila benda dekat denganmu (pembicara), そこ bila dekat dengan lawan bicara (pendengar), dan あそこ bila jauh dari kalian berdua. Untuk bertanya, pakai どこにありますか？ atau どこですか？.",
        pitfall: "Jangan menyamakan そこ dengan 'di sana' tanpa melihat posisi pendengar. Jika benda ada tepat di sebelah temanmu, dalam bahasa Jepang wajib memakai そこ (bukan あそこ).",
        table: [
          { col1: "Kata Tunjuk", col2: "Posisi Relatif", col3: "Contoh" },
          { col1: "ここ", col2: "Dekat pembicara (saya)", col3: "のりはここにあります。" },
          { col1: "そこ", col2: "Dekat pendengar (kamu)", col3: "はさみはそこにあります。" },
          { col1: "あそこ", col2: "Jauh dari keduanya", col3: "コピーきはあそこです。" }
        ],
        examples: [
          { jp: "すみません、のり、ありますか？ — ここにあります。", romaji: "Sumimasen, nori, arimasu ka? — Koko ni arimasu.", id: "Permisi, ada lem? — Ada di sini.", audio: "すみません、のり、ありますか？ここにあります。" },
          { jp: "はさみはそこにありますよ。", romaji: "Hasami wa soko ni arimasu yo.", id: "Guntingnya ada di situ, lho.", audio: "はさみはそこにありますよ。" },
          { jp: "コピーきはどこにありますか？ — あそこです。", romaji: "Kopiiki wa doko ni arimasu ka? — Asoko desu.", id: "Mesin fotokopi ada di mana? — Di sebelah sana.", audio: "こぴーきはどこにありますか？あそこです。" }
        ]
      },
      {
        title: "➎ Posisi Spesifik Benda: (Acuan) の うえ・した・なか・よこ・となり・まえ・うしろ",
        formula: "(Benda Acuan) の (Posisi) に あります",
        explain: "Saat 'di sana' atau 'di situ' masih terlalu luas, perjelas posisi alat kerja memakai benda acuan ditambah partikel の lalu kata posisi. Kata posisi paling sering dipakai di kantor adalah うえ (atas), した (bawah), なか (dalam), よこ (samping), となり (sebelah sejajar), まえ (depan), dan うしろ (belakang).",
        pitfall: "Urutan kata bahasa Jepang terbalik dari bahasa Indonesia! Jangan katakan うえのつくえ (itu berarti 'meja bagian atas'). Ucapkan selalu つくえのうえ (atasnya meja).",
        table: [
          { col1: "Kata Posisi", col2: "Arti", col3: "Contoh" },
          { col1: "うえ / した", col2: "atas / bawah", col3: "つくえのうえ / つくえのした" },
          { col1: "なか", col2: "dalam", col3: "ひきだしのなか / たなのなか" },
          { col1: "よこ / となり", col2: "samping / sebelah", col3: "コピーきのよこ / じむしょのとなり" },
          { col1: "まえ / うしろ", col2: "depan / belakang", col3: "ドアのまえ / いすのうしろ" }
        ],
        examples: [
          { jp: "はさみはひきだしのなかにあります。", romaji: "Hasami wa hikidashi no naka ni arimasu.", id: "Guntingnya ada di dalam laci.", audio: "はさみはひきだしのなかにあります。" },
          { jp: "ファックスはコピーきのよこです。", romaji: "Fakkusu wa kopiiki no yoko desu.", id: "Mesin faxnya di samping mesin fotokopi.", audio: "ふぁっくすはこぴーきのよこです。" },
          { jp: "ごみばこはつくえのしたにあります。", romaji: "Gomibako wa tsukue no shita ni arimasu.", id: "Tempat sampah ada di bawah meja.", audio: "ごみばこはつくえのしたにあります。" },
          { jp: "かばんはいすのうしろにあります。", romaji: "Kaban wa isu no ushiro ni arimasu.", id: "Tasnya ada di belakang kursi.", audio: "かばんはいすのうしろにあります。" }
        ]
      },
      {
        title: "Perbandingan Lengkap: あります vs います",
        formula: "Benda mati / Ruangan → あります ／ Orang / Hewan → います",
        explain: "Ringkasan tiga pola inti agar kamu tidak pernah keliru membedakan あります dan います: (1) memperkenalkan apa/siapa yang ada di suatu tempat, (2) menanyakan lokasi seseorang atau barang, dan (3) menjelaskan di mana posisi pastinya. Perhatikan perbedaan partikel は (topik) saat bertanya lokasi dan が saat baru memperkenalkan keberadaan.",
        pitfall: "Hati-hati pada kalimat 'di kantor ada Pak Tanaka': gunakan じむしょにたなかさんがいます (bukan は dan bukan あります).",
        table: [
          { col1: "Fungsi Kalimat", col2: "あります (Benda Mati)", col3: "います (Orang / Hewan)" },
          { col1: "Sebut keberadaan", col2: "ここにれいぞうこがあります。", col3: "あそこにねこがいます。" },
          { col1: "Tanya lokasi", col2: "のりはどこにありますか？", col3: "やまださんはどこにいますか？" },
          { col1: "Jawab lokasi", col2: "のりはひきだしのなかにあります。", col3: "やまださんはしょくどうにいます。" }
        ],
        examples: [
          { jp: "あそこにねこがいます。", romaji: "Asoko ni neko ga imasu.", id: "Di sebelah sana ada kucing.", audio: "あそこにねこがいます。" },
          { jp: "ここにれいぞうこがあります。", romaji: "Koko ni reizouko ga arimasu.", id: "Di sini ada kulkas.", audio: "ここにれいぞうこがあります。" },
          { jp: "さとうさんはじむしょにいます。", romaji: "Satou-san wa jimusho ni imasu.", id: "Bu Sato ada di kantor administrasi.", audio: "さとうさんはじむしょにいます。" }
        ]
      }
    ],
    realWorldCards: [
      {
        title: "Papan Pintu Ruangan Kantor",
        kind: "Papan Nama Ruang",
        layout: "signs",
        keepKanji: true,
        note: "Papan nama di pintu kantor, pabrik, atau fasilitas kerja di Jepang memakai Kanji ringkas. Mengenalinya membuat kamu tidak salah masuk ruangan saat hari pertama.",
        lines: [
          { tag: "Rapat", jp: "会議室[かいぎしつ]", romaji: "Kaigishitsu", id: "Ruang rapat", audio: "かいぎしつ" },
          { tag: "Makan", jp: "食堂[しょくどう]", romaji: "Shokudou", id: "Kantin karyawan", audio: "しょくどう" },
          { tag: "Kerja", jp: "事務所[じむしょ]", romaji: "Jimusho", id: "Ruang kantor / administrasi", audio: "じむしょ" },
          { tag: "Loker", jp: "更衣室[こういしつ]", romaji: "Kouishitsu", id: "Ruang ganti pakaian & seragam", audio: "こういしつ" },
          { tag: "Rehat", jp: "休憩室[きゅうけいしつ]", romaji: "Kyuukeishitsu", id: "Ruang istirahat staf", audio: "きゅうけいしつ" },
          { tag: "Tamu", jp: "受付[うけつけ]", romaji: "Uketsuke", id: "Meja resepsionis / penerima tamu", audio: "うけつけ" },
          { tag: "Air & Teh", jp: "給湯室[きゅうとうしつ]", romaji: "Kyuutoushitsu", id: "Pantry / tempat air panas & teh kantor", audio: "きゅうとうしつ" }
        ]
      }
    ],
    lifeTips: [
      {
        title: "Seragam Kerja (せいふく) & Ruang Ganti (こういしつ)",
        body: "Di pabrik, hotel, restoran, dan panti perawatan di Jepang, staf biasanya berganti dari pakaian pribadi ke せいふく (seragam) di こういしつ demi keselamatan kerja, memudahkan pembedaan antara staf dan tamu, serta menumbuhkan rasa kebersamaan. Jika tempat kerjamu tidak berseragam, tanyakan aturan pakaian di hari pertama."
      },
      {
        title: "Budaya Teh di Jepang (りょくちゃ, むぎちゃ, まっちゃ)",
        body: "Kata おちゃ bisa berarti teh hijau (りょくちゃ) atau teh secara umum. Di musim panas orang gemar minum むぎちゃ (teh jelai dingin), sementara ウーロンちゃ dan teh campuran botol juga sangat populer. Penting diketahui: teh botol kemasan di Jepang (kecuali teh hitam/こうちゃ) umumnya tawar tanpa gula sehingga cocok menemani bento atau onigiri."
      },
      {
        title: "Cara Menyeduh Teh Hijau Hangat dengan Teko (きゅうす)",
        body: "Bila menyeduh teh hijau hangat di kantor atau rumah teman Jepang, ikuti urutan sederhana ini: (1) tuang air panas ke cangkir dulu, (2) masukkan daun teh ke teko きゅうす, (3) pindahkan air dari cangkir ke teko agar suhunya pas, (4) tunggu sebentar sampai daun mengembang, lalu (5) tuang merata ke cangkir. Untuk cara praktis, langkah 1 dan 3 boleh dilewati."
      },
      {
        title: "Mengapa Fax Masih Dipakai di Kantor & Instansi Jepang",
        body: "Walaupun komunikasi kantor modern sudah beralih ke email, chat kerja, dan kode QR, mesin fax masih aktif dipakai di sebagian kantor lama dan instansi pemerintahan Jepang. Alasannya karena fax dapat mengirimkan gambar cap resmi (はんこ) dan tulisan tangan secara langsung sehingga dianggap sebagian pihak lebih sah dan meyakinkan."
      }
    ],
    quiz: [
      {
        prompt: "Kamu mencari rekan kerja bernama Sato dan ingin berkata 'Bu Sato ada di ruang istirahat'. Kalimat yang benar adalah…",
        audio: "さとうさんはきゅうけいしつにいます",
        options: [
          "さとうさんはきゅうけいしつにあります。",
          "さとうさんはきゅうけいしつにいます。",
          "さとうさんはきゅうけいしつでいます。",
          "さとうさんはそこにあります。"
        ],
        optionRomajis: [
          "Satou-san wa kyuukeishitsu ni arimasu.",
          "Satou-san wa kyuukeishitsu ni imasu.",
          "Satou-san wa kyuukeishitsu de imasu.",
          "Satou-san wa soko ni arimasu."
        ],
        answer: 1,
        explain: "Keberadaan manusia wajib memakai います (bukan あります), dan partikel lokasi keberadaan selalu に (bukan で)."
      },
      {
        prompt: "Kamu perlu menjelaskan fungsi kantin kantor: 'Di sini kita makan siang'. Partikel yang tepat mengisi ここで / ここに adalah…",
        audio: "ここでひるごはんをたべます",
        options: [
          "ここにひるごはんをたべます。",
          "ここでひるごはんをたべます。",
          "ここがひるごはんをたべます。",
          "ここはひるごはんにあります。"
        ],
        optionRomajis: [
          "Koko ni hirugohan o tabemasu.",
          "Koko de hirugohan o tabemasu.",
          "Koko ga hirugohan o tabemasu.",
          "Koko wa hirugohan ni arimasu."
        ],
        answer: 1,
        explain: "Partikel で menandai tempat berlangsungnya suatu aktivitas atau perbuatan (makan, rapat, berganti baju)."
      },
      {
        prompt: "Barang yang dicari temanmu ada tepat di dekat bahu temanmu sendiri (bukan dekat kamu). Kata tunjuk yang tepat adalah…",
        audio: "そこにあります",
        options: [
          "ここにあります。",
          "そこにあります。",
          "あそこにあります。",
          "どこにあります。"
        ],
        optionRomajis: [
          "Koko ni arimasu.",
          "Soko ni arimasu.",
          "Asoko ni arimasu.",
          "Doko ni arimasu."
        ],
        answer: 1,
        explain: "ここ dipakai dekat pembicara, そこ dekat pendengar, dan あそこ jauh dari keduanya."
      },
      {
        prompt: "Kamu harus berganti seragam sebelum mulai shift. Papan pintu ruangan mana yang harus kamu tuju?",
        audio: "こういしつ",
        options: [
          "うけつけ",
          "しょくどう",
          "こういしつ",
          "きゅうとうしつ"
        ],
        optionRomajis: [
          "Uketsuke",
          "Shokudou",
          "Kouishitsu",
          "Kyuutoushitsu"
        ],
        answer: 2,
        explain: "こういしつ adalah ruang ganti seragam dan loker staf. きゅうとうしつ adalah pantry air panas/teh, うけつけ resepsionis, dan しょくどう kantin."
      },
      {
        prompt: "Arti dari kalimat ファックスはコピーきのよこにあります adalah…",
        audio: "ふぁっくすはこぴーきのよこにあります",
        options: [
          "Mesin faxnya ada di atas mesin fotokopi",
          "Mesin faxnya ada di dalam laci",
          "Mesin faxnya ada di samping mesin fotokopi",
          "Mesin fotokopinya ada di bawah meja"
        ],
        optionRomajis: [
          "Mesin faxnya ada di atas mesin fotokopi",
          "Mesin faxnya ada di dalam laci",
          "Mesin faxnya ada di samping mesin fotokopi",
          "Mesin fotokopinya ada di bawah meja"
        ],
        answer: 2,
        explain: "コピーきのよこ berarti 'di samping mesin fotokopi' (よこ = samping)."
      },
      {
        prompt: "Kamu mencari Pak Yamada, namun beliau tidak ada di ruang kantor. Manakah kalimat yang tepat?",
        audio: "やまださんはじむしょにはいません",
        options: [
          "やまださんはじむしょにはいません。",
          "やまださんはじむしょにはありません。",
          "やまださんはじむしょでありません。",
          "やまださんはじむしょにないです。"
        ],
        optionRomajis: [
          "Yamada-san wa jimusho ni wa imasen.",
          "Yamada-san wa jimusho ni wa arimasen.",
          "Yamada-san wa jimusho de arimasen.",
          "Yamada-san wa jimusho ni nai desu."
        ],
        answer: 0,
        explain: "Bentuk negatif keberadaan manusia adalah いません (atau いないです). ありません dan ないです hanya dipakai untuk benda mati atau ruangan."
      },
      {
        prompt: "Rekan kerja berkata さっき、やまださんもそこへいきました。 Apa maksud kalimat tersebut?",
        audio: "さっき、やまださんもそこへいきました",
        options: [
          "Besok Pak Yamada libur seharian",
          "Pak Yamada belum datang ke kantor hari ini",
          "Pak Yamada tidak boleh masuk ke sana",
          "Tadi Pak Yamada juga pergi ke sana"
        ],
        optionRomajis: [
          "Besok Pak Yamada libur seharian",
          "Pak Yamada belum datang ke kantor hari ini",
          "Pak Yamada tidak boleh masuk ke sana",
          "Tadi Pak Yamada juga pergi ke sana"
        ],
        answer: 3,
        explain: "さっき berarti 'baru saja/tadi', も berarti 'juga', dan そこへいきました berarti 'pergi ke sana'."
      },
      {
        prompt: "Urutan bahasa Jepang yang benar untuk mengungkapkan 'di dalam laci' adalah…",
        audio: "ひきだしのなかにあります",
        options: [
          "なかのひきだしにあります。",
          "ひきだしでなかにあります。",
          "ひきだしのなかにあります。",
          "ひきだしがなかです。"
        ],
        optionRomajis: [
          "Naka no hikidashi ni arimasu.",
          "Hikidashi de naka ni arimasu.",
          "Hikidashi no naka ni arimasu.",
          "Hikidashi ga naka desu."
        ],
        answer: 2,
        explain: "Struktur posisi Jepang selalu (Benda Acuan) の (Posisi). ひきだしのなか berarti 'dalamnya laci', sedangkan なかのひきだし berarti 'laci bagian dalam'."
      },
      {
        prompt: "Kamu ingin menjelaskan di mana kucing kantor berada: 'Di sebelah sana ada kucing'. Kalimat yang benar adalah…",
        audio: "あそこにねこがいます",
        options: [
          "あそこにねこがいます。",
          "あそこにねこがあります。",
          "あそこでねこがあります。",
          "あそこはねこにいます。"
        ],
        optionRomajis: [
          "Asoko ni neko ga imasu.",
          "Asoko ni neko ga arimasu.",
          "Asoko de neko ga arimasu.",
          "Asoko wa neko ni imasu."
        ],
        answer: 0,
        explain: "Hewan (ねこ) adalah makhluk hidup sehingga wajib memakai います (bukan あります), dengan partikel に untuk tempat dan が untuk subjek baru."
      },
      {
        prompt: "Kamu mencari ruang untuk menyeduh teh dan mengambil air panas di kantor. Papan ruangan mana yang harus dicari?",
        audio: "きゅうとうしつ",
        options: [
          "かいぎしつ",
          "そうこ",
          "うけつけ",
          "きゅうとうしつ"
        ],
        optionRomajis: [
          "Kaigishitsu",
          "Souko",
          "Uketsuke",
          "Kyuutoushitsu"
        ],
        answer: 3,
        explain: "きゅうとうしつ adalah pantry tempat air panas dan teh kantor. かいぎしつ ruang rapat, そうこ gudang, dan うけつけ resepsionis."
      },
      {
        prompt: "Arti dari kalimat ごみばこはつくえのしたにあります adalah…",
        audio: "ごみばこはつくえのしたにあります",
        options: [
          "Tempat sampah ada di atas meja",
          "Tempat sampah ada di bawah meja",
          "Tempat sampah ada di belakang kursi",
          "Tempat sampah ada di depan pintu"
        ],
        optionRomajis: [
          "Tempat sampah ada di atas meja",
          "Tempat sampah ada di bawah meja",
          "Tempat sampah ada di belakang kursi",
          "Tempat sampah ada di depan pintu"
        ],
        answer: 1,
        explain: "した berarti 'bawah'. うえ = atas, うしろ = belakang, dan まえ = depan."
      },
      {
        prompt: "Rekan kerja meminta tolong mencari Pak Tanaka, tetapi kamu belum yakin beliau ada di mana. Respon yang paling sopan dan kooperatif adalah…",
        audio: "ちょっとまってください、みてきます",
        options: [
          "ちょっとまってください、みてきます。",
          "しりません。どこかです。",
          "たなかさんはありません。",
          "ここはうけつけです。"
        ],
        optionRomajis: [
          "Chotto matte kudasai, mite kimasu.",
          "Shirimasen. Doko ka desu.",
          "Tanaka-san wa arimasen.",
          "Koko wa uketsuke desu."
        ],
        answer: 0,
        explain: "ちょっとまってください、みてきます ('tunggu sebentar ya, saya cek dulu') terdengar jauh lebih membantu dan profesional di tempat kerja daripada menjawab しりません."
      },
      {
        prompt: "Posisi loker yang dimaksud senior adalah 1かいのいりぐちのみぎ. Di manakah loker tersebut?",
        audio: "いっかいのいりぐちのみぎにあります",
        options: [
          "Di paling dalam lantai 2",
          "Di sebelah kiri pintu keluar",
          "Di sebelah kanan pintu masuk lantai 1",
          "Di belakang kantin karyawan"
        ],
        optionRomajis: [
          "Di paling dalam lantai 2",
          "Di sebelah kiri pintu keluar",
          "Di sebelah kanan pintu masuk lantai 1",
          "Di belakang kantin karyawan"
        ],
        answer: 2,
        explain: "いりぐち berarti pintu masuk dan みぎ berarti kanan (ひだり = kiri, おく = bagian dalam)."
      },
      {
        prompt: "Senior memintamu membuang sampah sambil berkata もえるゴミとプラスチックは、べつにしてくださいね。 Apa artinya?",
        audio: "もえるごみとぷらすちっくは、べつにしてくださいね",
        options: [
          "Gabungkan semua sampah dalam satu kantong",
          "Simpan sampah plastik di dalam loker",
          "Buang sampah hanya pada hari Minggu",
          "Pisahkan sampah yang mudah terbakar dan plastik"
        ],
        optionRomajis: [
          "Gabungkan semua sampah dalam satu kantong",
          "Simpan sampah plastik di dalam loker",
          "Buang sampah hanya pada hari Minggu",
          "Pisahkan sampah yang mudah terbakar dan plastik"
        ],
        answer: 3,
        explain: "もえるゴミ adalah sampah mudah terbakar dan べつにしてください artinya 'tolong pisahkan'. Di Jepang pemilahan sampah (ぶんべつ) sangat ketat."
      },
      {
        prompt: "Mesin fotokopi terletak di sudut yang jauh dari kamu dan temanmu. Kalimat tunjuk yang benar adalah…",
        audio: "こぴーきはあそこにあります",
        options: [
          "コピーきはあそこにあります。",
          "コピーきはここにあります。",
          "コピーきはそこにあります。",
          "コピーきはあそこにいます。"
        ],
        optionRomajis: [
          "Kopiiki wa asoko ni arimasu.",
          "Kopiiki wa koko ni arimasu.",
          "Kopiiki wa soko ni arimasu.",
          "Kopiiki wa asoko ni imasu."
        ],
        answer: 0,
        explain: "あそこ dipakai untuk menunjuk lokasi yang jauh dari pembicara maupun pendengar, dan mesin fotokopi memakai あります."
      },
      {
        prompt: "Arti dari kalimat こういしつできがえます adalah…",
        audio: "こういしつできがえます",
        options: [
          "Kami rapat pagi di ruang ganti",
          "Kami makan siang di kantin",
          "Kami berganti seragam di ruang ganti",
          "Kami menerima tamu di resepsionis"
        ],
        optionRomajis: [
          "Kami rapat pagi di ruang ganti",
          "Kami makan siang di kantin",
          "Kami berganti seragam di ruang ganti",
          "Kami menerima tamu di resepsionis"
        ],
        answer: 2,
        explain: "こういしつ adalah ruang ganti dan きがえます artinya berganti pakaian/seragam. Partikel で menandai tempat aktivitas berlangsung."
      },
      {
        prompt: "Kamu ingin menyatakan keberadaan lem yang sudah ketemu saat membantu teman mencari. Ungkapan paling alami adalah…",
        audio: "あ、ここにありました",
        options: [
          "のりはどこにいますか？",
          "のりはありませんね。",
          "のりはきがえます。",
          "あ、ここにありました！"
        ],
        optionRomajis: [
          "Nori wa doko ni imasu ka?",
          "Nori wa arimasen ne.",
          "Nori wa kigaemasu.",
          "A, koko ni arimashita!"
        ],
        answer: 3,
        explain: "Dalam bahasa Jepang, saat barang yang dicari akhirnya ditemukan, orang sering memakai bentuk lampau ありました! ('Oh, ketemu/ada di sini!')."
      },
      {
        prompt: "Jika rekan kerja mencari tempat menaruh tas dan tasnya ada di belakang kursi, kalimat yang benar adalah…",
        audio: "かばんはいすのうしろにあります",
        options: [
          "かばんはいすのまえにあります。",
          "かばんはいすのうしろにあります。",
          "かばんはいすのよこにいます。",
          "いすはかばんのうしろです。"
        ],
        optionRomajis: [
          "Kaban wa isu no mae ni arimasu.",
          "Kaban wa isu no ushiro ni arimasu.",
          "Kaban wa isu no yoko ni imasu.",
          "Isu wa kaban no ushiro desu."
        ],
        answer: 1,
        explain: "うしろ berarti 'belakang'. まえ adalah depan, dan います tidak tepat untuk benda mati seperti tas (かばん)."
      },
      {
        prompt: "Hal penting apa yang perlu kamu ketahui saat membeli teh hijau botol (りょくちゃ) di minimarket Jepang?",
        audio: "おちゃはあまくないです",
        options: [
          "Umumnya tawar tanpa gula",
          "Selalu dicampur susu manis",
          "Hanya dijual dalam bentuk panas sepanjang tahun",
          "Harus dimasak ulang dengan teko sebelum diminum"
        ],
        optionRomajis: [
          "Umumnya tawar tanpa gula",
          "Selalu dicampur susu manis",
          "Hanya dijual dalam bentuk panas sepanjang tahun",
          "Harus dimasak ulang dengan teko sebelum diminum"
        ],
        answer: 0,
        explain: "Hampir semua teh botol kemasan di Jepang (りょくちゃ, むぎちゃ, ウーロンちゃ) tawar tanpa gula, kecuali beberapa varian teh hitam (こうちゃ)."
      },
      {
        prompt: "Mengapa mesin fax masih dipakai di sebagian kantor lama dan instansi pemerintah Jepang?",
        audio: "ふぁっくすははんこやてがきをおくれます",
        options: [
          "Karena jaringan internet dilarang di Jepang",
          "Karena email tidak bisa dipakai untuk urusan kerja",
          "Karena biayanya selalu gratis ke seluruh dunia",
          "Karena bisa mengirim gambar cap resmi dan tulisan tangan secara langsung"
        ],
        optionRomajis: [
          "Karena jaringan internet dilarang di Jepang",
          "Karena email tidak bisa dipakai untuk urusan kerja",
          "Karena biayanya selalu gratis ke seluruh dunia",
          "Karena bisa mengirim gambar cap resmi dan tulisan tangan secara langsung"
        ],
        answer: 3,
        explain: "Sebagian kantor lama masih mengandalkan fax karena dapat mengirimkan gambar cap resmi (はんこ) dan tulisan tangan secara langsung."
      }
    ]
  };

  /* =========================================================================
   * BAB 9 — まいにち 6じに おきます (Can-do 35–38)
   * ========================================================================= */
  L[9] = {
    dialogs: [
      {
        title: "Dialog 1 · Jam Bangun, Berangkat, & Tidur",
        context: "Rekan kerja mengobrol santai tentang rutinitas bangun pagi dan waktu tidur sehari-hari.",
        note: "Gunakan partikel に setelah jam tepat (6じにおきます), dan ganti dengan ごろ jika jamnya hanya perkiraan (11じごろねます). Menambahkan だいたい di depan ごろ membuatnya terdengar makin alami.",
        lines: [
          {
            speaker: "Kenji",
            jp: "ラカさんは、あさなんじにおきますか？",
            romaji: "Raka-san wa, asa nanji ni okimasu ka?",
            id: "Raka, pagi bangun jam berapa?",
            audio: "らかさんは、あさなんじにおきますか？"
          },
          {
            speaker: "Raka",
            jp: "6じにおきます。7じ15ふんにうちをでます。",
            romaji: "Rokuji ni okimasu. Shichiji juugofun ni uchi o demasu.",
            id: "Saya bangun jam 6. Jam 7.15 berangkat dari rumah.",
            audio: "ろくじにおきます。しちじじゅうごふんにうちをでます。"
          },
          {
            speaker: "Kenji",
            jp: "はやいですね！よるはなんじにねますか？",
            romaji: "Hayai desu ne! Yoru wa nanji ni nemasu ka?",
            id: "Cepat juga, ya! Kalau malam tidur jam berapa?",
            audio: "はやいですね！よるはなんじにねますか？"
          },
          {
            speaker: "Raka",
            jp: "だいたい11じごろねます。ケンジさんは？",
            romaji: "Daitai juuichiji goro nemasu. Kenji-san wa?",
            id: "Kira-kira jam 11 tidur. Kalau Kenji?",
            audio: "だいたいじゅういちじごろねます。けんじさんは？"
          },
          {
            speaker: "Kenji",
            jp: "わたしは12じごろです。ちょっとおそいですね。",
            romaji: "Watashi wa juuniji goro desu. Chotto osoi desu ne.",
            id: "Saya sekitar jam 12. Agak larut, ya.",
            audio: "わたしはじゅうにじごろです。ちょっとおそいですね。"
          }
        ]
      },
      {
        title: "Dialog 2 · Menjelaskan Jadwal Kerja Harian",
        context: "Raka memastikan jam masuk, apel pagi, istirahat siang, dan jam pulang kerja minggu ini.",
        note: "Dalam jadwal kerja dan papan putih kantor di Jepang, jam sore sering ditulis dan disebut memakai format 24 jam (17じ = jam 5 sore). Pola から〜まで sangat praktis untuk menyebutkan rentang waktu.",
        lines: [
          {
            speaker: "Raka",
            jp: "すみません、あしたのしごとはなんじからですか？",
            romaji: "Sumimasen, ashita no shigoto wa nanji kara desu ka?",
            id: "Permisi, kerja besok mulai jam berapa?",
            audio: "すみません、あしたのしごとはなんじからですか？"
          },
          {
            speaker: "Senior",
            jp: "あさ9じからです。8じ45ふんにちょうれいがあります。",
            romaji: "Asa kuji kara desu. Hachiji yonjuugofun ni chourei ga arimasu.",
            id: "Mulai jam 9 pagi. Jam 8.45 ada apel pagi.",
            audio: "あさくじからです。はちじよんじゅうごふんにちょうれいがあります。"
          },
          {
            speaker: "Raka",
            jp: "ひるやすみはなんじからなんじまでですか？",
            romaji: "Hiruyasumi wa nanji kara nanji made desu ka?",
            id: "Istirahat siangnya dari jam berapa sampai jam berapa?",
            audio: "ひるやすみはなんじからなんじまでですか？"
          },
          {
            speaker: "Senior",
            jp: "12じから1じまで、ひるやすみです。",
            romaji: "Juuniji kara ichiji made, hiruyasumi desu.",
            id: "Dari jam 12 sampai jam 1 itu istirahat siang.",
            audio: "じゅうにじからいちじまで、ひるやすみです。"
          },
          {
            speaker: "Raka",
            jp: "しごとはなんじまでですか？",
            romaji: "Shigoto wa nanji made desu ka?",
            id: "Kerjanya sampai jam berapa?",
            audio: "しごとはなんじまでですか？"
          },
          {
            speaker: "Senior",
            jp: "ごご6じまでです。15じにも10ぷんきゅうけいがありますよ。",
            romaji: "Gogo rokuji made desu. Juugoji ni mo juppun kyuukei ga arimasu yo.",
            id: "Sampai jam 6 sore. Jam 15 (3 sore) juga ada istirahat 10 menit, lho.",
            audio: "ごごろくじまでです。じゅうごじにもじゅっぷんきゅうけいがありますよ。"
          }
        ]
      },
      {
        title: "Dialog 3 · Mengatur Hari yang Cocok untuk Acara",
        context: "Raka dan Yuki ingin makan malam dan belanja bersama minggu depan, lalu saling mencocokkan hari kosong.",
        note: "Untuk menyatakan hari atau jam yang cocok, gunakan (Hari/Jam) がいいです. Bila tidak cocok, jangan langsung bilang だめ! Cukup katakan 〜はちょっと… agar tetap terdengar ramah.",
        lines: [
          {
            speaker: "Yuki",
            jp: "ラカさん、らいしゅう、ごはん、いつがいいですか？",
            romaji: "Raka-san, raishuu, gohan, itsu ga ii desu ka?",
            id: "Raka, minggu depan makan bareng bagusnya kapan?",
            audio: "らかさん、らいしゅう、ごはん、いつがいいですか？"
          },
          {
            speaker: "Raka",
            jp: "どようびはしごとですから、わたしはにちようびがいいです。",
            romaji: "Doyoubi wa shigoto desu kara, watashi wa nichiyoubi ga ii desu.",
            id: "Karena Sabtu saya kerja, saya lebih cocok hari Minggu.",
            audio: "どようびはしごとですから、わたしはにちようびがいいです。"
          },
          {
            speaker: "Yuki",
            jp: "そうですか。すみません、にちようびはちょっと…。",
            romaji: "Sou desu ka. Sumimasen, nichiyoubi wa chotto...",
            id: "Oh begitu. Maaf, hari Minggu saya agak berhalangan…",
            audio: "そうですか。すみません、にちようびはちょっと。"
          },
          {
            speaker: "Raka",
            jp: "じゃあ、きんようびのよるはどうですか？",
            romaji: "Jaa, kinyoubi no yoru wa dou desu ka?",
            id: "Kalau begitu, bagaimana kalau Jumat malam?",
            audio: "じゃあ、きんようびのよるはどうですか？"
          },
          {
            speaker: "Yuki",
            jp: "きんようびはだいじょうぶです！7じごろあいましょう。",
            romaji: "Kinyoubi wa daijoubu desu! Shichiji goro aimashou.",
            id: "Hari Jumat aman! Kita ketemu kira-kira jam 7, ya.",
            audio: "きんようびはだいじょうぶです！しちじごろあいましょう。"
          }
        ]
      },
      {
        title: "Dialog 4 · Menentukan Jam Bertemu di Akhir Pekan",
        context: "Miki dan Raka sepakat menonton film di bioskop mall dan memastikan jam tayang serta waktu kumpul.",
        note: "Saat menawar jam baru yang cocok, cukup pakai kalimat singkat seperti 6じは？ (kalau jam 6?) dan konfirmasi dengan だいじょうぶです (oke / tidak masalah).",
        lines: [
          {
            speaker: "Miki",
            jp: "えいが、なんじがいいですか？6じは？",
            romaji: "Eiga, nanji ga ii desu ka? Rokuji wa?",
            id: "Nonton filmnya enaknya jam berapa? Kalau jam 6 bagaimana?",
            audio: "えいが、なんじがいいですか？ろくじは？"
          },
          {
            speaker: "Raka",
            jp: "すみません。6じはちょっと…。",
            romaji: "Sumimasen. Rokuji wa chotto...",
            id: "Maaf. Jam 6 agak kurang pas buat saya…",
            audio: "すみません。ろくじはちょっと。"
          },
          {
            speaker: "Miki",
            jp: "わかりました。じゃあ、7じは？",
            romaji: "Wakarimashita. Jaa, shichiji wa?",
            id: "Mengerti. Kalau begitu, jam 7?",
            audio: "わかりました。じゃあ、しちじは？"
          },
          {
            speaker: "Raka",
            jp: "7じはだいじょうぶです！18じ50ぷんにえいがかんのまえであいましょう。",
            romaji: "Shichiji wa daijoubu desu! Juuhachiji gojuppun ni eigakan no mae de aimashou.",
            id: "Jam 7 bisa! Kita ketemu di depan bioskop jam 18.50 (6.50 malam), ya.",
            audio: "しちじはだいじょうぶです！じゅうはちじごじゅっぷんにえいがかんのまえであいましょう。"
          },
          {
            speaker: "Miki",
            jp: "はい、6じ50ぷんですね。たのしみです！",
            romaji: "Hai, rokuji gojuppun desu ne. Tanoshimi desu!",
            id: "Siap, jam 6.50 malam, ya. Tidak sabar!",
            audio: "はい、ろくじごじゅっぷんですね。たのしみです！"
          }
        ]
      },
      {
        title: "Dialog 5 · Membaca Papan Jadwal Shift & Rencana ke Kolam Renang",
        context: "Raka melihat papan jadwal shift minggu depan di ruang istirahat. Ia memastikan jam shift pagi dan rapat hari Jumat kepada Yuki, lalu mereka mengatur rencana berenang pada hari Minggu.",
        note: "Papan jadwal di kantor Jepang sering memakai singkatan seperti あさ (shift pagi), ひる (siang), よる (malam), きゅう (libur), dan かいぎ (rapat). Pastikan selalu mengonfirmasi jam memakai 〜から〜までですね. Saat mengatur janji, gunakan 〜がいいです untuk menyebut hari atau jam yang paling cocok.",
        lines: [
          {
            speaker: "Raka",
            jp: "ゆきさん、このホワイトボードは、らいしゅうのよていひょうですか？",
            romaji: "Yuki-san, kono howaitoboodo wa, raishuu no yoteihyou desu ka?",
            id: "Yuki, papan tulis ini jadwal minggu depan ya?",
            audio: "ゆきさん、このホワイトボードは、らいしゅうのよていひょうですか？"
          },
          {
            speaker: "Yuki",
            jp: "はい、そうです。らいしゅうのしふとと、かいぎのよていですよ。",
            romaji: "Hai, sou desu. Raishuu no shifuto to, kaigi no yotei desu yo.",
            id: "Ya, betul. Ini jadwal shift dan rapat minggu depan.",
            audio: "はい、そうです。らいしゅうのしふとと、かいぎのよていですよ。"
          },
          {
            speaker: "Raka",
            jp: "わたしは、かようびがあさのしふとですね。なんじからですか？",
            romaji: "Watashi wa, kayoubi ga asa no shifuto desu ne. Nanji kara desu ka?",
            id: "Saya hari Selasa shift pagi, ya. Mulai jam berapa?",
            audio: "わたしは、かようびがあさのしふとですね。なんじからですか？"
          },
          {
            speaker: "Yuki",
            jp: "かようびは、あさ6じから、ごご2じまでです。はやいですね。",
            romaji: "Kayoubi wa, asa rokuji kara, gogo niji made desu. Hayai desu ne.",
            id: "Hari Selasa dari jam 6 pagi sampai jam 2 siang. Cepat juga, ya.",
            audio: "かようびは、あさ6じから、ごご2じまでです。はやいですね。"
          },
          {
            speaker: "Raka",
            jp: "そうですね。あ、きんようびは「かいぎ」とありますね。なんじからですか？",
            romaji: "Sou desu ne. A, kin'youbi wa 'kaigi' to arimasu ne. Nanji kara desu ka?",
            id: "Betul. Eh, hari Jumat tertulis 'rapat' ya. Mulai jam berapa?",
            audio: "そうですね。あ、きんようびは「かいぎ」とありますね。なんじからですか？"
          },
          {
            speaker: "Yuki",
            jp: "きんようびのかいぎは、15じから16じまでです。ごご3じからですね。",
            romaji: "Kin'youbi no kaigi wa, juugoji kara juurokuji made desu. Gogo sanji kara desu ne.",
            id: "Rapat hari Jumat dari jam 15 sampai jam 16. Artinya dari jam 3 siang, ya.",
            audio: "きんようびのかいぎは、15じから16じまでです。ごご3じからですね。"
          },
          {
            speaker: "Raka",
            jp: "わかりました。あ、にちようびは「きゅう」ですね。よかったです！",
            romaji: "Wakarimashita. A, nichiyoubi wa 'kyuu' desu ne. Yokatta desu!",
            id: "Mengerti. Eh, hari Minggu 'libur' ya. Syukurlah!",
            audio: "わかりました。あ、にちようびは「きゅう」ですね。よかったです！"
          },
          {
            speaker: "Yuki",
            jp: "にちようび、なにをしますか？",
            romaji: "Nichiyoubi, nani o shimasu ka?",
            id: "Hari Minggu mau melakukan apa?",
            audio: "にちようび、なにをしますか？"
          },
          {
            speaker: "Raka",
            jp: "しみんプールへいきます。ゆきさんもいっしょにいきますか？",
            romaji: "Shimin puuru e ikimasu. Yuki-san mo issho ni ikimasu ka?",
            id: "Saya akan pergi ke kolam renang umum. Yuki mau ikut pergi bersama?",
            audio: "しみんプールへいきます。ゆきさんもいっしょにいきますか？"
          },
          {
            speaker: "Yuki",
            jp: "いいですね！わたしはごご2じごろがいいです。ラカさんは？",
            romaji: "Ii desu ne! Watashi wa gogo niji goro ga ii desu. Raka-san wa?",
            id: "Seru! Kalau saya kira-kira jam 2 siang cocok. Kalau Raka?",
            audio: "いいですね！わたしはごご2じごろがいいです。ラカさんは？"
          },
          {
            speaker: "Raka",
            jp: "2じはだいじょうぶです！じゃあ、にちようびに、プールであいましょう。たのしみです！",
            romaji: "Niji wa daijoubu desu! Jaa, nichiyoubi ni, puuru de aimashou. Tanoshimi desu!",
            id: "Jam 2 aman! Kalau begitu, hari Minggu kita bertemu di kolam renang, ya. Tidak sabar!",
            audio: "2じはだいじょうぶです！じゃあ、にちようびに、プールであいましょう。たのしみです！"
          }
        ]
      },
      {
        title: "Dialog 6 · Konfirmasi Perubahan Shift & Jam Lembur Minggu Depan",
        context: "Fajar mengonfirmasi perubahan jadwal shift minggu depan dan kemungkinan jam lembur kepada Tanaka dengan bahasa ramah namun tetap sopan.",
        note: "Pembuka いま、ちょっといいですか？ sangat sopan dan alami untuk mengecek jadwal tanpa memutus pekerjaan lawan bicara. Bedakan 1じ (jam 1) dengan 1じかん (durasi 1 jam), dan kenali ungkapan halus おねがいするかもしれません (mungkin akan kami minta tolong) yang sering digunakan di tempat kerja Jepang.",
        lines: [
          {
            speaker: "Fajar",
            jp: "たなかさん、いまちょっといいですか？らいしゅうのシフトをかくにんしたいです。",
            romaji: "Tanaka-san, ima chotto ii desu ka? Raishuu no shifuto o kakunin shitai desu.",
            id: "Bu Tanaka, boleh bicara sebentar sekarang? Saya ingin mengonfirmasi shift minggu depan.",
            audio: "たなかさん、いまちょっといいですか？らいしゅうのシフトをかくにんしたいです。"
          },
          {
            speaker: "Tanaka",
            jp: "はい、どうぞ。かようびとすいようびのシフトが、すこしかわりましたよ。",
            romaji: "Hai, douzo. Kayoubi to suiyoubi no shifuto ga, sukoshi kawarimashita yo.",
            id: "Ya, silakan. Shift hari Selasa dan Rabu ada sedikit perubahan, lho.",
            audio: "はい、どうぞ。かようびとすいようびのシフトが、すこしかわりましたよ。"
          },
          {
            speaker: "Fajar",
            jp: "えっと、かようびはあさの9じからですか？",
            romaji: "Etto, kayoubi wa asa no kuji kara desu ka?",
            id: "Mmm, hari Selasa mulainya dari jam 9 pagi ya?",
            audio: "えっと、かようびはあさのくじからですか？"
          },
          {
            speaker: "Tanaka",
            jp: "いいえ、かようびは10じから6じまでです。すいようびは、まえとおなじ8じからです。",
            romaji: "Iie, kayoubi wa juuji kara rokuji made desu. Suiyoubi wa, mae to onaji hachiji kara desu.",
            id: "Tidak, hari Selasa dari jam 10 sampai jam 6. Hari Rabu sama seperti sebelumnya, mulai jam 8.",
            audio: "いいえ、かようびはじゅうじからろくじまでです。すいようびは、まえとおなじはちじからです。"
          },
          {
            speaker: "Fajar",
            jp: "わかりました！あの、もくようびはざんぎょうがありますか？",
            romaji: "Wakarimashita! Ano, mokuyoubi wa zangyou ga arimasu ka?",
            id: "Mengerti! Permisi, apakah hari Kamis ada lembur?",
            audio: "わかりました！あの、もくようびはざんぎょうがありますか？"
          },
          {
            speaker: "Tanaka",
            jp: "もくようびはいそがしいので、1じかんぐらいざんぎょうをおねがいするかもしれません。",
            romaji: "Mokuyoubi wa isogashii node, ichijikan gurai zangyou o onegai suru kamo shiremasen.",
            id: "Hari Kamis agak sibuk, jadi mungkin kami akan minta lembur sekitar 1 jam.",
            audio: "もくようびはいそがしいので、いちじかんぐらいざんぎょうをおねがいするかもしれません。"
          },
          {
            speaker: "Fajar",
            jp: "はい、りょうかいです。メモしておきますね。おつかれさまです！",
            romaji: "Hai, ryoukai desu. Memo shite okimasu ne. Otsukaresama desu!",
            id: "Baik, dimengerti. Saya catat dulu, ya. Terima kasih atas kerja kerasnya!",
            audio: "はい、りょうかいです。メモしておきますね。おつかれさまです！"
          }
        ]
      }
    ],
    phrases: [
      { jp: "まいにち6じにおきます", romaji: "Mainichi rokuji ni okimasu", id: "Setiap hari bangun jam 6", audio: "まいにちろくじにおきます" },
      { jp: "11じごろねます", romaji: "Juuichiji goro nemasu", id: "Tidur kira-kira jam 11", audio: "じゅういちじごろねます" },
      { jp: "しごとは9じから5じまでです", romaji: "Shigoto wa kuji kara goji made desu", id: "Jam kerja dari jam 9 sampai jam 5", audio: "しごとはくじからごじまでです" },
      { jp: "ひるやすみは12じからです", romaji: "Hiruyasumi wa juuniji kara desu", id: "Istirahat siang mulai jam 12", audio: "ひるやすみはじゅうにじからです" },
      { jp: "わたしはにちようびがいいです", romaji: "Watashi wa nichiyoubi ga ii desu", id: "Bagi saya, hari Minggu yang cocok", audio: "わたしはにちようびがいいです" },
      { jp: "どようびはちょっとつごうがわるいです", romaji: "Doyoubi wa chotto tsugou ga warui desu", id: "Hari Sabtu jadwal saya agak kurang pas", audio: "どようびはちょっとつごうがわるいです" },
      { jp: "げつようびからきんようびまではたらきます", romaji: "Getsuyoubi kara kinyoubi made hatarakimasu", id: "Bekerja dari hari Senin sampai Jumat", audio: "げつようびからきんようびまではたらきます" },
      { jp: "あしたのよていはなんですか？", romaji: "Ashita no yotei wa nan desu ka?", id: "Apa rencana atau jadwal besok?", audio: "あしたのよていはなんですか？" }
    ],
    grammarNotes: [
      {
        title: "➊ Jam Tepat vs Perkiraan: (Jam) に vs (Jam) ごろ",
        formula: "(Jam) に V-ます (tepat) ／ (Jam) ごろ V-ます (kira-kira)",
        explain: "Gunakan partikel に setelah angka waktu yang pasti (5じに, 7じ15ふんに). Bila jamnya hanya perkiraan atau memiliki rentang sebelum/sesudahnya, ganti に dengan ごろ (11じごろ = sekitar jam 11). Kamu juga dapat menambahkan kata だいたい di depannya untuk menekankan arti 'kurang lebih'.",
        pitfall: "Jangan menggabungkan keduanya menjadi 11じごろに! Dalam bahasa Jepang, ごろ tidak perlu diikuti partikel に lagi (langsung 11じごろねます).",
        table: [
          { col1: "Penanda", col2: "Nuansa Waktu", col3: "Contoh" },
          { col1: "に", col2: "Tepat / pasti", col3: "7じ15ふんにおきます。" },
          { col1: "ごろ", col2: "Kira-kira / sekitar", col3: "だいたい12じごろねます。" }
        ],
        examples: [
          { jp: "5じにおきます。", romaji: "Goji ni okimasu.", id: "Saya bangun jam 5.", audio: "ごじにおきます。" },
          { jp: "11じごろねます。", romaji: "Juuichiji goro nemasu.", id: "Saya tidur kira-kira jam 11.", audio: "じゅういちじごろねます。" },
          { jp: "あさは7じ15ふんにおきます。", romaji: "Asa wa shichiji juugofun ni okimasu.", id: "Pagi hari saya bangun jam 7.15.", audio: "あさはしちじじゅうごふんにおきます。" }
        ]
      },
      {
        title: "➋ Rentang Waktu Mulai–Selesai: 〜から 〜まで",
        formula: "(Waktu Mulai) から (Waktu Selesai) まで",
        explain: "Pola serbaguna untuk menjelaskan jam kerja, jam istirahat, durasi rapat, jam buka toko, maupun hari kerja mingguan. Partikel から menandai titik awal dan まで menandai titik akhir. Keduanya bisa pula dipakai terpisah sesuai pertanyaan, misalnya なんじからですか？ → あさ9じからです.",
        pitfall: "Untuk menyebut rentang jam, hindari hanya memakai と. Jangan bilang 12じと1じひるやすみです; selalu gunakan 12じから1じまでです.",
        table: [
          { col1: "Pola", col2: "Fungsi", col3: "Contoh" },
          { col1: "〜から", col2: "Hanya sebut jam mulai", col3: "しごとはあさ9じからです。" },
          { col1: "〜まで", col2: "Hanya sebut jam selesai", col3: "ごご6じまでです。" },
          { col1: "〜から〜まで", col2: "Sebut mulai & selesai", col3: "12じから1じまでひるやすみです。" }
        ],
        examples: [
          { jp: "12じから1じまで、ひるやすみです。", romaji: "Juuniji kara ichiji made, hiruyasumi desu.", id: "Dari jam 12 sampai jam 1 adalah istirahat siang.", audio: "じゅうにじからいちじまで、ひるやすみです。" },
          { jp: "しごとはなんじからですか？ — あさ9じからです。", romaji: "Shigoto wa nanji kara desu ka? — Asa kuji kara desu.", id: "Kerja mulai jam berapa? — Mulai jam 9 pagi.", audio: "しごとはなんじからですか？あさくじからです。" },
          { jp: "げつようびからきんようびまではたらきます。", romaji: "Getsuyoubi kara kinyoubi made hatarakimasu.", id: "Saya bekerja dari Senin sampai Jumat.", audio: "げつようびからきんようびまではたらきます。" }
        ]
      },
      {
        title: "➌ Memilih Jadwal yang Cocok: (Hari/Tanggal/Jam) が いいです",
        formula: "わたしは (Hari / Jam) が いいです",
        explain: "Ketika berdiskusi menyusun jadwal dengan rekan kerja atau teman (いつがいいですか？ / なんじがいいですか？), sebutkan pilihan hari, tanggal, atau jam yang nyaman bagimu lalu tambahkan がいいです. Pola ini menyatakan waktu tersebut cocok dan memungkinkan bagimu. Perhatikan bahwa kata tanya いつ (kapan) atau なんじ (jam berapa) juga selalu diikuti partikel が, bukan に.",
        pitfall: "Jangan katakan にちようびにいいです! Ketika menyatakan 'hari Minggu cocok untuk saya', partikel yang benar adalah が: にちようびがいいです.",
        examples: [
          { jp: "わたしはどようびがいいです。", romaji: "Watashi wa doyoubi ga ii desu.", id: "Saya lebih cocok hari Sabtu.", audio: "わたしはどようびがいいです。" },
          { jp: "なんじがいいですか？ — 6じがいいです。", romaji: "Nanji ga ii desu ka? — Rokuji ga ii desu.", id: "Jam berapa yang cocok? — Jam 6 cocok.", audio: "なんじがいいですか？ろくじがいいです。" },
          { jp: "らいしゅう、ごはん、いつがいいですか？", romaji: "Raishuu, gohan, itsu ga ii desu ka?", id: "Minggu depan makan bersama bagusnya kapan?", audio: "らいしゅう、ごはん、いつがいいですか？" }
        ]
      },
      {
        title: "Menolak Jadwal Lembut & Konversi Jam 12 vs 24 Jam",
        formula: "(Hari/Jam) は ちょっと… ／ (Jam) は だいじょうぶです",
        explain: "Jika waktu yang ditawarkan kurang pas, kamu dapat mengatakan 〜はだめです (kurang cocok, lebih langsung antar teman dekat) atau 〜はちょっと… (lebih sopan dan halus). Saat waktu lain sudah pas, konfirmasi dengan だいじょうぶです. Biasakan pula memadankan ucapan lisan 12 jam (ごぜん・ごご) dengan jadwal tertulis 24 jam (13じ〜23じ).",
        pitfall: "Waspadai salah baca shift kerja: 17じ bukan jam 7 sore, melainkan jam 5 sore (kurangi 12). Cek kembali angka 14:30 = ごご2じはん (setengah 3 siang).",
        table: [
          { col1: "Format 12 Jam (Lisan)", col2: "Format 24 Jam (Jadwal)", col3: "Waktu" },
          { col1: "ごご1じ", col2: "13じ (13:00)", col3: "Jam 1 siang" },
          { col1: "ごご2じはん", col2: "14じはん (14:30)", col3: "Jam 2.30 siang" },
          { col1: "ごご5じ", col2: "17じ (17:00)", col3: "Jam 5 sore" },
          { col1: "ごご9じ", col2: "21じ (21:00)", col3: "Jam 9 malam" }
        ],
        examples: [
          { jp: "すみません。6じはちょっと…。", romaji: "Sumimasen. Rokuji wa chotto...", id: "Maaf. Jam 6 agak kurang pas…", audio: "すみません。ろくじはちょっと。" },
          { jp: "じゃあ、7じは？ — だいじょうぶです。", romaji: "Jaa, shichiji wa? — Daijoubu desu.", id: "Kalau begitu, jam 7? — Bisa / aman.", audio: "じゃあ、しちじは？だいじょうぶです。" },
          { jp: "かいぎは14じはん、つまりごご2じはんです。", romaji: "Kaigi wa juuyojihan, tsumari gogo nijihan desu.", id: "Rapatnya jam 14.30, artinya jam 2.30 siang.", audio: "かいぎはじゅうよじはん、つまりごごにじはんです。" }
        ]
      }
    ],
    realWorldCards: [
      {
        title: "Schedule Board Kantor (予定表[よていひょう])",
        kind: "Papan Jadwal Kerja",
        layout: "form",
        keepKanji: true,
        note: "Banyak kantor dan pabrik memajang papan putih jadwal harian atau mingguan di dekat pintu masuk agar semua staf bisa langsung melihat agenda hari itu.",
        lines: [
          { tag: "Judul Papan", badge: "Harian", jp: "予定表[よていひょう]（げつようび）", romaji: "Yoteihyou (Getsuyoubi)", id: "Daftar jadwal kerja hari Senin", audio: "よていひょう、げつようび" },
          { tag: "08:45", badge: "Wajib", jp: "朝礼[ちょうれい]（10ぷん）", romaji: "Chourei (juppun)", id: "Apel pagi & pengingat kerja (10 menit)", audio: "ちょうれい、じゅっぷん" },
          { tag: "10:00", jp: "会議[かいぎ]（第[だい]2 会議室[かいぎしつ]）", romaji: "Kaigi (Dai-2 kaigishitsu)", id: "Rapat tim di ruang rapat nomor 2", audio: "かいぎ、だいに、かいぎしつ" },
          { tag: "12:00", badge: "Rehat", jp: "休憩[きゅうけい]（12:00〜13:00）", romaji: "Kyuukei", id: "Istirahat makan siang selama 1 jam", audio: "きゅうけい、じゅうにじからじゅうさんじ" },
          { tag: "16:30", jp: "そうじ・かたづけ", romaji: "Souji / katadzuke", id: "Bersih-bersih dan merapikan area kerja", audio: "そうじ、かたづけ" },
          { tag: "Sabtu–Minggu", badge: "Libur", jp: "休[やす]み", romaji: "Yasumi", id: "Hari libur kerja", audio: "やすみ" }
        ]
      }
    ],
    lifeTips: [
      {
        title: "Apel Pagi (ちょうれい) & Senam Radio (ラジオたいそう)",
        body: "Di banyak perusahaan Jepang, pagi hari dibuka dengan ちょうれい (apel singkat sekitar 5–10 menit) untuk saling menyapa, membagikan alur kerja hari itu, dan mengingatkan hal penting. Beberapa pabrik atau kantor juga menambahkan ラジオたいそう (senam radio NHK yang sudah akrab sejak masa sekolah) agar tubuh siap bekerja fisik."
      },
      {
        title: "Kolam Renang Umum (こうえいプール)",
        body: "Kolam renang terbuka milik pemerintah kota biasanya beroperasi pada Juli–Agustus dengan tarif murah (beberapa ratus yen saja). Ada kolam yang terbuka untuk siapa pun, ada pula yang khusus warga/pekerja wilayah tersebut. Selalu cek jam buka dan aturan kolam dulu karena banyak fasilitas mewajibkan topi renang dan melarang tabir surya."
      },
      {
        title: "Cara Menonton Film di Bioskop Modern (シネコン)",
        body: "Mayoritas bioskop di Jepang berbentuk シネコン (banyak layar di dalam mall) dengan kursi bernomor. Harga dewasa sekitar 1.800–1.900 yen (lebih hemat pada hari diskon tertentu). Sebelum film utama dimulai, biasanya ada iklan dan trailer sekitar 15 menit. Uniknya, penonton Jepang hampir selalu tetap duduk tenang hingga seluruh credit roll selesai dan lampu menyala."
      },
      {
        title: "Sistem Jam 24 Jam di Jadwal Kerja & Kereta",
        body: "Jadwal kereta, jam buka toko, dan papan shift kerja di Jepang hampir selalu memakai format 24 jam (13:00, 17:30, 21:00). Sementara dalam obrolan harian orang tetap kerap memakai format 12 jam. Membiasakan diri berpindah antara kedua sistem mencegah salah datang rapat atau tertinggal kereta."
      }
    ],
    quiz: [
      {
        prompt: "Arti dari kalimat あしたのしごとは9じから17じまでです adalah…",
        audio: "あしたのしごとはくじからじゅうしちじまでです",
        options: [
          "Besok libur sepanjang hari",
          "Kerja besok dari jam 9 pagi sampai jam 5 sore",
          "Besok rapat mulai jam 7 malam",
          "Kerja besok dimulai jam 17"
        ],
        optionRomajis: [
          "Besok libur sepanjang hari",
          "Kerja besok dari jam 9 pagi sampai jam 5 sore",
          "Besok rapat mulai jam 7 malam",
          "Kerja besok dimulai jam 17"
        ],
        answer: 1,
        explain: "Dalam format 24 jam, 17じ berarti jam 5 sore (17 − 12 = 5). Pola 〜から〜まで menyatakan rentang mulai hingga selesai."
      },
      {
        prompt: "Untuk menyatakan 'saya tidur kira-kira jam 11 malam', pilihan paling tepat adalah…",
        audio: "じゅういちじごろねます",
        options: [
          "11じごろにねます。",
          "11じごろねます。",
          "11じまでねます。",
          "11じがいいねます。"
        ],
        optionRomajis: [
          "Juuichiji goro ni nemasu.",
          "Juuichiji goro nemasu.",
          "Juuichiji made nemasu.",
          "Juuichiji ga ii nemasu."
        ],
        answer: 1,
        explain: "ごろ menyatakan perkiraan waktu dan menggantikan posisi に, sehingga langsung diikuti kata kerja (11じごろねます)."
      },
      {
        prompt: "Rekan kerja bertanya: いつがいいですか？ Kamu paling cocok hari Minggu. Jawaban yang benar adalah…",
        audio: "わたしはにちようびがいいです",
        options: [
          "わたしはにちようびがいいです。",
          "わたしはにちようびにいいです。",
          "にちようびからおきます。",
          "にちようびはちょっとせまいです。"
        ],
        optionRomajis: [
          "Watashi wa nichiyoubi ga ii desu.",
          "Watashi wa nichiyoubi ni ii desu.",
          "Nichiyoubi kara okimasu.",
          "Nichiyoubi wa chotto semai desu."
        ],
        answer: 0,
        explain: "Pola (Hari/Jam) がいいです memakai partikel が untuk menyampaikan jadwal pilihan yang cocok."
      },
      {
        prompt: "Jika teman menawarkan jam 6 dan jadwalmu kurang pas, cara menolak paling sopan dan alami adalah…",
        audio: "すみません。ろくじはちょっと。",
        options: [
          "6じはしずかじゃないです。",
          "すみません。6じはちょっと…。",
          "6じにおきます。",
          "いいえ、どういたしまして。"
        ],
        optionRomajis: [
          "Rokuji wa shizuka ja nai desu.",
          "Sumimasen. Rokuji wa chotto...",
          "Rokuji ni okimasu.",
          "Iie, dou itashimashite."
        ],
        answer: 1,
        explain: "Mengucapkan すみません。(Waktu) はちょっと… adalah cara sopan memberi tahu bahwa waktu tersebut kurang sesuai tanpa terdengar kasar."
      },
      {
        prompt: "Pada papan jadwal kerja kantor tertulis 14:30. Jam berapa itu dalam ucapan lisan 12 jam?",
        audio: "ごごにじはん",
        options: [
          "ごぜん2じはん (02.30 dini hari)",
          "ごご2じはん (14.30 / setengah 3 siang)",
          "ごご4じはん (16.30 / setengah 5 sore)",
          "ごご3じはん (15.30 / setengah 4 sore)"
        ],
        optionRomajis: [
          "Gozen niji han",
          "Gogo niji han",
          "Gogo yoji han",
          "Gogo sanji han"
        ],
        answer: 1,
        explain: "14 − 12 = 2, sehingga 14:30 sama dengan ごご2じはん (jam setengah 3 siang)."
      },
      {
        prompt: "Kamu ingin menyatakan 'Saya bangun tepat jam 6 setiap pagi'. Partikel mana yang benar?",
        audio: "まいにちろくじにおきます",
        options: [
          "まいにち6じでおきます。",
          "まいにち6じごろにおきます。",
          "まいにち6じにおきます。",
          "まいにち6じからおきます。"
        ],
        optionRomajis: [
          "Mainichi rokuji de okimasu.",
          "Mainichi rokuji goro ni okimasu.",
          "Mainichi rokuji ni okimasu.",
          "Mainichi rokuji kara okimasu."
        ],
        answer: 2,
        explain: "Waktu spesifik berupa jam tepat memakai partikel に (6じにおきます). Jangan menggabungkan ごろ dan に bersamaan."
      },
      {
        prompt: "Arti dari kalimat 8じ45ふんにちょうれいがあります adalah…",
        audio: "はちじよんじゅうごふんにちょうれいがあります",
        options: [
          "Jam 8.45 kantor mulai tutup",
          "Jam 8.45 istirahat makan siang dimulai",
          "Jam 9.45 ada rapat dengan pelanggan",
          "Jam 8.45 ada apel pagi"
        ],
        optionRomajis: [
          "Jam 8.45 kantor mulai tutup",
          "Jam 8.45 istirahat makan siang dimulai",
          "Jam 9.45 ada rapat dengan pelanggan",
          "Jam 8.45 ada apel pagi"
        ],
        answer: 3,
        explain: "ちょうれい adalah apel pagi singkat di tempat kerja Jepang untuk berbagi target harian dan pengingat keselamatan kerja."
      },
      {
        prompt: "Kamu ingin menanyakan jam istirahat siang secara lengkap. Kalimat yang paling tepat adalah…",
        audio: "ひるやすみはなんじからなんじまでですか",
        options: [
          "ひるやすみはなんじからなんじまでですか？",
          "ひるやすみはなんじにねますか？",
          "ひるやすみはいつがいいですか？",
          "ひるやすみはどこにありますか？"
        ],
        optionRomajis: [
          "Hiruyasumi wa nanji kara nanji made desu ka?",
          "Hiruyasumi wa nanji ni nemasu ka?",
          "Hiruyasumi wa itsu ga ii desu ka?",
          "Hiruyasumi wa doko ni arimasu ka?"
        ],
        answer: 0,
        explain: "Pola なんじからなんじまでですか？ dipakai untuk menanyakan rentang waktu mulai sampai selesai suatu jadwal."
      },
      {
        prompt: "Saat mengonfirmasi jam kerja, kamu mendengar 15じにも10ぷんきゅうけいがあります. Jam berapa itu?",
        audio: "じゅうごじにもじゅっぷんきゅうけいがあります",
        options: [
          "Jam 5 sore ada istirahat 15 menit",
          "Jam 1 siang ada istirahat 10 menit",
          "Jam 3 sore ada istirahat 10 menit",
          "Jam 3 pagi ada apel 10 menit"
        ],
        optionRomajis: [
          "Jam 5 sore ada istirahat 15 menit",
          "Jam 1 siang ada istirahat 10 menit",
          "Jam 3 sore ada istirahat 10 menit",
          "Jam 3 pagi ada apel 10 menit"
        ],
        answer: 2,
        explain: "15じ sama dengan jam 3 sore (15 − 12 = 3), dan 10ぷん berarti 10 menit (dibaca juppun)."
      },
      {
        prompt: "Apa perbedaan makna antara 1じ dan 1じかん dalam percakapan jadwal kerja?",
        audio: "いちじといちじかん",
        options: [
          "1じ adalah pagi hari, 1じかん adalah malam hari",
          "1じ untuk hari kerja, 1じかん untuk hari libur",
          "Keduanya selalu berarti jam 1 siang",
          "1じ menunjukkan titik waktu jam 1, 1じかん menunjukkan durasi 1 jam"
        ],
        optionRomajis: [
          "1じ adalah pagi hari, 1じかん adalah malam hari",
          "1じ untuk hari kerja, 1じかん untuk hari libur",
          "Keduanya selalu berarti jam 1 siang",
          "1じ menunjukkan titik waktu jam 1, 1じかん menunjukkan durasi 1 jam"
        ],
        answer: 3,
        explain: "〜じ menunjukkan pukul/jam ke berapa, sedangkan 〜じかん menyatakan lama durasi waktu (misalnya 1じかんぐらいざんぎょう = lembur sekitar 1 jam)."
      },
      {
        prompt: "Senior berkata もくようびはざんぎょうをおねがいするかもしれません. Apa maksudnya?",
        audio: "もくようびはざんぎょうをおねがいするかもしれません",
        options: [
          "Hari Kamis mungkin kami minta tolong lembur",
          "Hari Kamis libur lebih awal dari biasa",
          "Hari Kamis semua staf wajib lembur 3 jam",
          "Hari Kamis tidak ada pekerjaan sama sekali"
        ],
        optionRomajis: [
          "Hari Kamis mungkin kami minta tolong lembur",
          "Hari Kamis libur lebih awal dari biasa",
          "Hari Kamis semua staf wajib lembur 3 jam",
          "Hari Kamis tidak ada pekerjaan sama sekali"
        ],
        answer: 0,
        explain: "ざんぎょう berarti lembur, dan かもしれません berarti 'mungkin/barangkali'. Ungkapan ini halus dan sering dipakai atasan di Jepang."
      },
      {
        prompt: "Pada papan jadwal kerja minggu depan tertulis きゅう di kolom hari Minggu. Apa artinya?",
        audio: "にちようびはきゅうです",
        options: [
          "Shift pagi mulai jam 9",
          "Lembur wajib",
          "Libur kerja",
          "Rapat evaluasi"
        ],
        optionRomajis: [
          "Shift pagi mulai jam 9",
          "Lembur wajib",
          "Libur kerja",
          "Rapat evaluasi"
        ],
        answer: 2,
        explain: "Singkatan きゅう (やすみ) pada papan jadwal (よていひょう) menandakan hari libur kerja."
      },
      {
        prompt: "Rekan mengajak makan malam hari Jumat dan kamu tidak ada halangan. Balasan paling tepat adalah…",
        audio: "きんようびはだいじょうぶです",
        options: [
          "きんようびはちょっと…。",
          "きんようびはだいじょうぶです！",
          "きんようびはふざいです。",
          "きんようびはおそいです。"
        ],
        optionRomajis: [
          "Kinyoubi wa chotto...",
          "Kinyoubi wa daijoubu desu!",
          "Kinyoubi wa fuzai desu.",
          "Kinyoubi wa osoi desu."
        ],
        answer: 1,
        explain: "(Hari/Jam) はだいじょうぶです berarti 'hari/jam itu aman/saya bisa'. Bentuk はちょっと… justru dipakai untuk menolak secara halus."
      },
      {
        prompt: "Kamu ingin mengajak rekan kerja mengecek shift dengan sopan tanpa memutus pekerjaannya secara kasar. Pembuka terbaik adalah…",
        audio: "いま、ちょっといいですか",
        options: [
          "はやくみてください。",
          "シフトをおしえて。",
          "もうおわりましたか？",
          "たなかさん、いまちょっといいですか？"
        ],
        optionRomajis: [
          "Hayaku mite kudasai.",
          "Shifuto o oshiete.",
          "Mou owarimashita ka?",
          "Tanaka-san, ima chotto ii desu ka?"
        ],
        answer: 3,
        explain: "いま、ちょっといいですか？ ('boleh minta waktu sebentar sekarang?') adalah pembuka etika kerja Jepang sebelum bertanya atau konfirmasi jadwal."
      },
      {
        prompt: "Di buku presensi tertulis がいしゅつ dan ちこく. Apa arti pasangan istilah tersebut?",
        audio: "がいしゅつとちこく",
        options: [
          "Sedang keluar (urusan kerja) dan terlambat",
          "Pulang lebih awal dan hadir tepat waktu",
          "Cuti tahunan dan lembur malam",
          "Libur nasional dan shift pagi"
        ],
        optionRomajis: [
          "Sedang keluar (urusan kerja) dan terlambat",
          "Pulang lebih awal dan hadir tepat waktu",
          "Cuti tahunan dan lembur malam",
          "Libur nasional dan shift pagi"
        ],
        answer: 0,
        explain: "がいしゅつ berarti sedang keluar untuk urusan kerja, sedangkan ちこく berarti terlambat masuk. Pulang lebih awal disebut そうたい."
      },
      {
        prompt: "Urutan hari kerja Senin sampai Jumat dalam bahasa Jepang adalah…",
        audio: "げつようびからきんようびまではたらきます",
        options: [
          "にちようびからどようびまで",
          "かようびからすいようびまで",
          "げつようびからきんようびまで",
          "もくようびからにちようびまで"
        ],
        optionRomajis: [
          "Nichiyoubi kara doyoubi made",
          "Kayoubi kara suiyoubi made",
          "Getsuyoubi kara kinyoubi made",
          "Mokuyoubi kara nichiyoubi made"
        ],
        answer: 2,
        explain: "げつようび adalah Senin dan きんようび adalah Jumat. どようび Sabtu dan にちようび Minggu."
      },
      {
        prompt: "Kamu sepakat bertemu di depan bioskop pukul 18.50. Bagaimana pengucapan 12 jam yang setara?",
        audio: "ごごろくじごじゅっぷん",
        options: [
          "ごぜん6じ50ぷん",
          "ごご8じ50ぷん",
          "ごご6じ15ふん",
          "ごご6じ50ぷん"
        ],
        optionRomajis: [
          "Gozen rokuji gojuppun",
          "Gogo hachiji gojuppun",
          "Gogo rokuji juugofun",
          "Gogo rokuji gojuppun"
        ],
        answer: 3,
        explain: "18 − 12 = 6, sehingga 18:50 sama dengan ごご6じ50ぷん (dibaca gogo rokuji gojuppun)."
      },
      {
        prompt: "Rekan kerja menceritakan ia bangun jam 5 pagi setiap hari untuk lari. Respon ramah yang paling sesuai adalah…",
        audio: "はやいですね。まいにちたいへんですね",
        options: [
          "はやいですね！",
          "おそいですね。",
          "それはだめですね。",
          "いいえ、ないです。"
        ],
        optionRomajis: [
          "Hayai desu ne!",
          "Osoi desu ne.",
          "Sore wa dame desu ne.",
          "Iie, nai desu."
        ],
        answer: 0,
        explain: "はやい berarti awal/cepat (sebaliknya おそい berarti lambat/larut). Memuji dengan はやいですね！ membuat obrolan terasa akrab."
      },
      {
        prompt: "Teman menawarkan hari Minggu, tetapi kamu kerja hari Sabtu dan lebih cocok hari Minggu. Bagaimana responmu?",
        audio: "どようびはしごとですから、にちようびがいいです",
        options: [
          "どようびがいいです。",
          "にちようびはちょっと…。",
          "どようびはしごとですから、にちようびがいいです。",
          "まいにちやすみです。"
        ],
        optionRomajis: [
          "Doyoubi ga ii desu.",
          "Nichiyoubi wa chotto...",
          "Doyoubi wa shigoto desu kara, nichiyoubi ga ii desu.",
          "Mainichi yasumi desu."
        ],
        answer: 2,
        explain: "Menjelaskan alasan dengan から ('karena') lalu menyebutkan hari pilihan dengan 〜がいいです membuat pengaturan janji sangat jelas dan sopan."
      },
      {
        prompt: "Untuk mengatakan 'Mungkin jam 7 kita ketemu ya', kalimat alami yang memakai bentuk ajakan 〜ましょう adalah…",
        audio: "しちじごろあいましょう",
        options: [
          "7じごろにいきます。",
          "7じにおきます。",
          "7じからやすみます。",
          "7じごろあいましょう。"
        ],
        optionRomajis: [
          "Shichiji goro ni ikimasu.",
          "Shichiji ni okimasu.",
          "Shichiji kara yasumimasu.",
          "Shichiji goro aimashou."
        ],
        answer: 3,
        explain: "あいましょう berasal dari あいます (bertemu) + ましょう ('ayo kita bertemu'), dan ごろ dipakai tanpa partikel に."
      }
    ]
  };

  /* =========================================================================
   * BAB 10 — ちょっと てつだって ください (Can-do 39–43 · Prioritas Kerja/SSW)
   * ========================================================================= */
  L[10] = {
    dialogs: [
      {
        title: "Dialog 1 · Instruksi Kerja Sopan & Persiapan Ruang Rapat",
        context: "Menjelang rapat penting dengan tamu, senior memberi beberapa instruksi sopan (〜てください) kepada Raka.",
        note: "Pola V-てください adalah instruksi kerja yang sopan dan paling sering terdengar di kantor, pabrik, atau fasilitas layanan. Hafalkan pasangan kata kerja inti seperti おく (taruh), かたづける (rapikan), ならべる (tata/jajar), dan すてる (buang).",
        lines: [
          {
            speaker: "Senior",
            jp: "すみません。ちょっとてつだってください。",
            romaji: "Sumimasen. Chotto tetsudatte kudasai.",
            id: "Permisi. Tolong bantu sebentar, ya.",
            audio: "すみません。ちょっとてつだってください。"
          },
          {
            speaker: "Raka",
            jp: "はい！なにをしましょうか？",
            romaji: "Hai! Nani o shimashou ka?",
            id: "Siap! Apa yang harus saya lakukan?",
            audio: "はい！なにをしましょうか？"
          },
          {
            speaker: "Senior",
            jp: "そのだんぼーるをかいぎしつにおいてください。あと、テーブルのうえをかたづけてください。",
            romaji: "Sono danbooru o kaigishitsu ni oite kudasai. Ato, teeburu no ue o katadzukete kudasai.",
            id: "Tolong taruh kardus itu di ruang rapat. Lalu rapikan bagian atas meja.",
            audio: "そのだんぼーるをかいぎしつにおいてください。あと、てーぶるのうえをかたづけてください。"
          },
          {
            speaker: "Raka",
            jp: "わかりました。このかみはどうしますか？",
            romaji: "Wakarimashita. Kono kami wa dou shimasu ka?",
            id: "Mengerti. Kertas ini harus diapakan?",
            audio: "わかりました。このかみはどうしますか？"
          },
          {
            speaker: "Senior",
            jp: "いらないかみはすててください。あと、これはすずきさんにもっていってください。",
            romaji: "Iranai kami wa sutete kudasai. Ato, kore wa Suzuki-san ni motte itte kudasai.",
            id: "Buang kertas yang tidak terpakai. Lalu tolong bawakan ini ke Pak Suzuki.",
            audio: "いらないかみはすててください。あと、これはすずきさんにもっていってください。"
          },
          {
            speaker: "Raka",
            jp: "はい、わかりました。すぐやります！",
            romaji: "Hai, wakarimashita. Sugu yarimasu!",
            id: "Baik, mengerti. Segera saya kerjakan!",
            audio: "はい、わかりました。すぐやります！"
          }
        ]
      },
      {
        title: "Dialog 2 · Konfirmasi Ulang Jumlah & Waktu (SSW)",
        context: "Senior memberi tugas menyiapkan salinan dokumen, kursi ruang rapat, dan jadwal panggilan ke kantor administrasi.",
        note: "Dalam kerja di Jepang, mengulang angka dan jam memakai akhiran ですね (30まいですね, 10じですね) adalah kebiasaan emas untuk mencegah salah paham. Jika kurang jelas, segera tanya balik dengan いくつですか？ atau なんじですか？.",
        lines: [
          {
            speaker: "Senior",
            jp: "これ、コピー、30まいおねがいします。となりのへやは10じまでにかたづけてください。",
            romaji: "Kore, kopii, sanjuumai onegaishimasu. Tonari no heya wa juuji made ni katadzukete kudasai.",
            id: "Tolong fotokopi ini 30 lembar. Lalu ruang sebelah tolong dibereskan paling lambat jam 10.",
            audio: "これ、こぴー、さんじゅうまいおねがいします。となりのへやはじゅうじまでにかたづけてください。"
          },
          {
            speaker: "Raka",
            jp: "はい、コピーは30まい、かたづけは10じですね。",
            romaji: "Hai, kopii wa sanjuumai, katadzuke wa juuji desu ne.",
            id: "Baik, fotokopi 30 lembar, beres-beres selesai jam 10, ya.",
            audio: "はい、こぴーはさんじゅうまい、かたづけはじゅうじですね。"
          },
          {
            speaker: "Senior",
            jp: "そうです。それから、かいぎしつにいす、8つならべてくれる？",
            romaji: "Sou desu. Sore kara, kaigishitsu ni isu, yattsu narabete kureru?",
            id: "Betul. Lalu, bisa tolong tata 8 kursi di ruang rapat?",
            audio: "そうです。それから、かいぎしつにいす、やっつならべてくれる？"
          },
          {
            speaker: "Raka",
            jp: "すみません、いくつですか？もういちどおねがいします。",
            romaji: "Sumimasen, ikutsu desu ka? Mou ichido onegaishimasu.",
            id: "Maaf, berapa buah? Boleh diulangi sekali lagi?",
            audio: "すみません、いくつですか？もういちどおねがいします。"
          },
          {
            speaker: "Senior",
            jp: "8つです。あとで14じはんにじむしょにきてくださいね。",
            romaji: "Yattsu desu. Ato de juuyojihan ni jimusho ni kite kudasai ne.",
            id: "8 buah. Nanti jam 14.30 tolong datang ke kantor administrasi, ya.",
            audio: "やっつです。あとでじゅうよじはんにじむしょにきてくださいね。"
          },
          {
            speaker: "Raka",
            jp: "8つですね。14じはん、ごご2じはんですね。かくにんしました！",
            romaji: "Yattsu desu ne. Juuyojihan, gogo nijihan desu ne. Kakunin shimashita!",
            id: "8 buah, ya. Jam 14.30, artinya setengah 3 siang. Sudah saya konfirmasi!",
            audio: "やっつですね。じゅうよじはん、ごごにじはんですね。かくにんしました！"
          }
        ]
      },
      {
        title: "Dialog 3 · Instruksi Santai dari Senior & Respon Cepat",
        context: "Saat sibuk menata peralatan teknis, senior memakai bentuk santai V-て dan V-てくれる？ yang sangat sering muncul di lapangan.",
        note: "Jangan kaget jika senior di pabrik atau dapur sesekali menghilangkan ください (misalnya とって! / ごみ、すてて!). Itu bukan marah, melainkan bentuk akrab V-て atau V-てくれる？ saat suasana kerja sedang sibuk.",
        lines: [
          {
            speaker: "Senior",
            jp: "ラカさん、そこのドライバー、とって。",
            romaji: "Raka-san, soko no doraibaa, totte.",
            id: "Raka, tolong ambilkan obeng di situ.",
            audio: "らかさん、そこのどらいばー、とって。"
          },
          {
            speaker: "Raka",
            jp: "はい、どうぞ！",
            romaji: "Hai, douzo!",
            id: "Ya, ini silakan!",
            audio: "はい、どうぞ！"
          },
          {
            speaker: "Senior",
            jp: "ありがとう。あと、まど、しめてくれる？ちょっとさむいから。",
            romaji: "Arigatou. Ato, mado, shimete kureru? Chotto samui kara.",
            id: "Terima kasih. Lalu, bisa tolong tutup jendelanya? Soalnya agak dingin.",
            audio: "ありがとう。あと、まど、しめてくれる？ちょっとさむいから。"
          },
          {
            speaker: "Raka",
            jp: "はい、わかりました。いましめます。",
            romaji: "Hai, wakarimashita. Ima shimemasu.",
            id: "Baik, mengerti. Sekarang saya tutup.",
            audio: "はい、わかりました。いましめます。"
          },
          {
            speaker: "Senior",
            jp: "それと、プロジェクタとリモコン、もってきてくれる？",
            romaji: "Sore to, purojekuta to rimokon, motte kite kureru?",
            id: "Satu lagi, bisa tolong bawakan proyektor dan remotenya ke sini?",
            audio: "それと、ぷろじぇくたとりもこん、もってきてくれる？"
          },
          {
            speaker: "Raka",
            jp: "プロジェクタとリモコンですね。わかりました！すぐもってきます。",
            romaji: "Purojekuta to rimokon desu ne. Wakarimashita! Sugu motte kimasu.",
            id: "Proyektor dan remotenya, ya. Siap! Segera saya bawa ke sini.",
            audio: "ぷろじぇくたとりもこんですね。わかりました！すぐもってきます。"
          }
        ]
      },
      {
        title: "Dialog 4 · Meminjam Alat Kantor & Charger HP",
        context: "Raka merapikan berkas dan menyadari baterainya menipis, sehingga meminjam stapler, cutter, kalkulator, dan charger HP.",
        note: "Empat variasi alami saat meminjam alat di Jepang: (1) 〜かしてください (tolong pinjamkan), (2) 〜かりてもいいですか？ (boleh saya pinjam?), (3) これ、いいですか？ (ringkas sambil menunjuk), (4) 〜ありますか？ (apakah punya?).",
        lines: [
          {
            speaker: "Raka",
            jp: "すみません。ホチキス、かしてください。",
            romaji: "Sumimasen. Hochikisu, kashite kudasai.",
            id: "Permisi. Tolong pinjamkan stapler.",
            audio: "すみません。ほちきす、かしてください。"
          },
          {
            speaker: "Sato",
            jp: "どうぞ。",
            romaji: "Douzo.",
            id: "Silakan.",
            audio: "どうぞ。"
          },
          {
            speaker: "Raka",
            jp: "どうも。あのう、これ、いいですか？",
            romaji: "Doumo. Anou, kore, ii desu ka?",
            id: "Terima kasih. Anu, boleh pinjam ini?",
            audio: "どうも。あのう、これ、いいですか？"
          },
          {
            speaker: "Sato",
            jp: "カッター？いいよ、はい。",
            romaji: "Kattaa? Ii yo, hai.",
            id: "Cutter? Boleh, ini.",
            audio: "かったー？いいよ、はい。"
          },
          {
            speaker: "Raka",
            jp: "たすかります！あと、すみません、スマホのじゅうでんき、ありますか？かりてもいいですか？",
            romaji: "Tasukarimasu! Ato, sumimasen, sumaho no juudenki, arimasu ka? Karite mo ii desu ka?",
            id: "Terbantu sekali! Lalu, permisi, apakah ada charger HP? Boleh saya pinjam?",
            audio: "たすかります！あと、すみません、すまほのじゅうでんき、ありますか？かりてもいいですか？"
          },
          {
            speaker: "Sato",
            jp: "ありますよ、どうぞ！つかいおわったら、ここにもどしてくださいね。",
            romaji: "Arimasu yo, douzo! Tsukaiowattara, koko ni modoshite kudasai ne.",
            id: "Ada, silakan! Kalau sudah selesai dipakai, tolong kembalikan ke sini, ya.",
            audio: "ありますよ、どうぞ！つかいおわったら、ここにもどしてくださいね。"
          }
        ]
      },
      {
        title: "Dialog 5 · Membaca Memo Tugas & Cek Daftar Perlengkapan",
        context: "Raka menemukan memo tulisan tangan dari senior tentang tugas besok pagi. Ia meminta Sato membacakan isinya, mengonfirmasi jumlah dan jam, lalu mengecek daftar perlengkapan sebelum berangkat.",
        note: "Memo kerja di Jepang sering ditulis singkat tanpa partikel, misalnya あした 9じ そうこ はこ 20こ. Biasakan mengulang isi memo dengan 〜ですね untuk konfirmasi. Daftar periksa (チェックリスト) dibaca dari atas ke bawah; pastikan setiap barang diberi tanda centang sebelum berangkat.",
        lines: [
          {
            speaker: "Raka",
            jp: "すみません、さとうさん。このてがきのメモ、いみがよくわかりません。",
            romaji: "Sumimasen, Satou-san. Kono tegaki no memo, imi ga yoku wakarimasen.",
            id: "Permisi, Sato. Memo tulisan tangan ini artinya saya kurang paham.",
            audio: "すみません、さとうさん。このてがきのメモ、いみがよくわかりません。"
          },
          {
            speaker: "Sato",
            jp: "どれですか？ああ、これはあしたのしごとのメモですね。",
            romaji: "Dore desu ka? Aa, kore wa ashita no shigoto no memo desu ne.",
            id: "Yang mana? Oh, ini memo tugas besok, ya.",
            audio: "どれですか？ああ、これはあしたのしごとのメモですね。"
          },
          {
            speaker: "Raka",
            jp: "「あした9じそうこ2ばんはこ20こ」とありますね。20こ、ですね？",
            romaji: "'Ashita kuji souko niban hako nijuu ko' to arimasu ne. Nijuu ko, desu ne?",
            id: "Tertulis 'besok jam 9, gudang nomor 2, 20 kardus' ya. 20 kardus, kan?",
            audio: "「あした9じそうこ2ばんはこ20こ」とありますね。20こ、ですね？"
          },
          {
            speaker: "Sato",
            jp: "そうです。20こです。それから、「ながやまさんにでんわ」もありますよ。",
            romaji: "Sou desu. Nijuu ko desu. Sorekara, 'Nagayama-san ni denwa' mo arimasu yo.",
            id: "Betul. 20 kardus. Lalu, ada juga 'telepon Nagayama', lho.",
            audio: "そうです。20こです。それから、「ながやまさんにでんわ」もありますよ。"
          },
          {
            speaker: "Raka",
            jp: "わかりました。あしたの9じに、ながやまさんにでんわします。20こはこびます。",
            romaji: "Wakarimashita. Ashita no kuji ni, Nagayama-san ni denwa shimasu. Nijuu ko hakobimasu.",
            id: "Mengerti. Besok jam 9 saya telepon Nagayama. Saya bawa 20 kardus.",
            audio: "わかりました。あしたの9じに、ながやまさんにでんわします。20こはこびます。"
          },
          {
            speaker: "Sato",
            jp: "はい、だいじょうぶです。あ、でも9じはかいぎがありますよ。10じはどうですか？",
            romaji: "Hai, daijoubu desu. A, demo kuji wa kaigi ga arimasu yo. Juuji wa dou desu ka?",
            id: "Ya, oke. Eh, tapi jam 9 ada rapat, lho. Bagaimana kalau jam 10?",
            audio: "はい、だいじょうぶです。あ、でも9じはかいぎがありますよ。10じはどうですか？"
          },
          {
            speaker: "Raka",
            jp: "あ、そうですか！じゃあ、10じにします。メモにかきますね。",
            romaji: "A, sou desu ka! Jaa, juuji ni shimasu. Memo ni kakimasu ne.",
            id: "Oh, begitu ya! Kalau begitu saya jadikan jam 10. Saya tulis di memonya, ya.",
            audio: "あ、そうですか！じゃあ、10じにします。メモにかきますね。"
          },
          {
            speaker: "Sato",
            jp: "いいですね。あと、はこをはこぶまえに、チェックリストをみてください。",
            romaji: "Ii desu ne. Ato, hako o hakobu mae ni, chekkurisuto o mite kudasai.",
            id: "Bagus. Lalu, sebelum membawa kardus, lihat daftar perlengkapannya, ya.",
            audio: "いいですね。あと、はこをはこぶまえに、チェックリストをみてください。"
          },
          {
            speaker: "Raka",
            jp: "はい。「ぼうし、てぶくろ、トラックのかぎ、けいたいでんわ」…ぜんぶありますか？",
            romaji: "Hai. 'Boushi, tebukuro, torakku no kagi, keitai denwa'... Zenbu arimasu ka?",
            id: "Baik. 'Topi, sarung tangan, kunci truk, ponsel'... Semuanya ada?",
            audio: "はい。「ぼうし、てぶくろ、トラックのかぎ、けいたいでんわ」…ぜんぶありますか？"
          },
          {
            speaker: "Sato",
            jp: "トラックのかぎはじむしつのひきだしのなかにあります。ほかのものはここにありますよ。",
            romaji: "Torakku no kagi wa jimushitsu no hikidashi no naka ni arimasu. Hoka no mono wa koko ni arimasu yo.",
            id: "Kunci truk ada di dalam laci ruang administrasi. Barang lainnya ada di sini.",
            audio: "トラックのかぎはじむしつのひきだしのなかにあります。ほかのものはここにありますよ。"
          },
          {
            speaker: "Raka",
            jp: "わかりました！チェックリストにチェックして、じゅんびします。ありがとうございます！",
            romaji: "Wakarimashita! Chekkurisuto ni chekku shite, junbi shimasu. Arigatou gozaimasu!",
            id: "Mengerti! Saya centang di daftar periksa lalu bersiap. Terima kasih banyak!",
            audio: "わかりました！チェックリストにチェックして、じゅんびします。ありがとうございます！"
          }
        ]
      },
      {
        title: "Dialog 6 · Melaporkan Kesalahan Kecil & Konfirmasi Cara Memperbaiki",
        context: "Bima tidak sengaja menempel label yang salah pada kotak barang, lalu segera melapor kepada Hana dan meminta konfirmasi cara memperbaikinya.",
        note: "Dalam budaya kerja Jepang (ほう・れん・そう), melaporkan kesalahan kecil secepatnya jauh lebih dihargai daripada menutupinya. Pola ～てしまいました mengungkapkan tindakan yang tidak disengaja atau disesali, sedangkan ～てもいいですか？ sangat praktis untuk meminta konfirmasi ulang sebelum bertindak.",
        lines: [
          {
            speaker: "Bima",
            jp: "ハナさん、すみません。ちょっとまちがえてしまいました。",
            romaji: "Hana-san, sumimasen. Chotto machigaete shimaimashita.",
            id: "Kak Hana, mohon maaf. Saya tidak sengaja membuat kesalahan sedikit.",
            audio: "ハナさん、すみません。ちょっとまちがえてしまいました。"
          },
          {
            speaker: "Hana",
            jp: "どうしましたか？おちついて、はなしてくださいね。",
            romaji: "Dou shimashita ka? Ochitsuite, hanashite kudasai ne.",
            id: "Ada apa? Tenang dulu, ceritakan saja ya.",
            audio: "どうしましたか？おちついて、はなしてくださいね。"
          },
          {
            speaker: "Bima",
            jp: "この3つのはこに、べつのラベルをはってしまいました。",
            romaji: "Kono mittsu no hako ni, betsu no raberu o hatte shimaimashita.",
            id: "Di 3 kotak ini, saya telanjur menempel label yang berbeda.",
            audio: "このみっつのはこに、べつのラベルをはってしまいました。"
          },
          {
            speaker: "Hana",
            jp: "そうですか、すぐほうこくしてくれてありがとう。まず、そのラベルをゆっくりはがしてください。",
            romaji: "Sou desu ka, sugu houkoku shite kurete arigatou. Mazu, sono raberu o yukkuri hagashite kudasai.",
            id: "Begitu ya, terima kasih sudah langsung melapor. Pertama, tolong kelupas label itu pelan-pelan.",
            audio: "そうですか、すぐほうこくしてくれてありがとう。まず、そのラベルをゆっくりはがしてください。"
          },
          {
            speaker: "Bima",
            jp: "はい。はがしたあと、あおいラベルをはりなおしてもいいですか？",
            romaji: "Hai. Hagashita ato, aoi raberu o harinaoshite mo ii desu ka?",
            id: "Baik. Setelah dikelupas, boleh saya tempel ulang dengan label biru?",
            audio: "はい。はがしたあと、あおいラベルをはりなおしてもいいですか？"
          },
          {
            speaker: "Hana",
            jp: "そうです。はりなおしたら、わたしにみせてください。いっしょにかくにんしましょう。",
            romaji: "Sou desu. Harinaoshitara, watashi ni misete kudasai. Issho ni kakunin shimashou.",
            id: "Benar. Setelah ditempel ulang, tolong tunjukkan ke saya. Mari kita cek bersama.",
            audio: "そうです。はりなおしたら、わたしにみせてください。いっしょにかくにんしましょう。"
          },
          {
            speaker: "Bima",
            jp: "わかりました！すぐなおします。もうしわけありませんでした。",
            romaji: "Wakarimashita! Sugu naoshimasu. Moushiwake arimasen deshita.",
            id: "Mengerti! Segera saya perbaiki. Sekali lagi saya mohon maaf.",
            audio: "わかりました！すぐなおします。もうしわけありませんでした。"
          }
        ]
      }
    ],
    phrases: [
      { jp: "ちょっとてつだってください", romaji: "Chotto tetsudatte kudasai", id: "Tolong bantu sebentar", audio: "ちょっとてつだってください" },
      { jp: "ここにおいてください", romaji: "Koko ni oite kudasai", id: "Tolong taruh di sini", audio: "ここにおいてください" },
      { jp: "かたづけてください", romaji: "Katadzukete kudasai", id: "Tolong rapikan / bereskan", audio: "かたづけてください" },
      { jp: "ごみをすててください", romaji: "Gomi o sutete kudasai", id: "Tolong buang sampahnya", audio: "ごみをすててください" },
      { jp: "はこをかさねてください", romaji: "Hako o kasanete kudasai", id: "Tolong tumpuk kotaknya", audio: "はこをかさねてください" },
      { jp: "すみません、いくつですか？", romaji: "Sumimasen, ikutsu desu ka?", id: "Maaf, jumlahnya berapa buah?", audio: "すみません、いくつですか？" },
      { jp: "ぜんぶで12こですね。かくにんします", romaji: "Zenbu de juuniko desu ne. Kakunin shimasu", id: "Totalnya 12 buah, ya. Saya konfirmasi dulu", audio: "ぜんぶでじゅうにこですね。かくにんします" },
      { jp: "もういちどゆっくりおねがいします", romaji: "Mou ichido yukkuri onegaishimasu", id: "Tolong ulangi sekali lagi dengan lebih pelan", audio: "もういちどゆっくりおねがいします" },
      { jp: "わかりました。すぐやります", romaji: "Wakarimashita. Sugu yarimasu", id: "Baik, mengerti. Segera saya kerjakan", audio: "わかりました。すぐやります" },
      { jp: "スマホのじゅうでんき、ありますか？", romaji: "Sumaho no juudenki, arimasu ka?", id: "Apakah ada charger HP?", audio: "すまほのじゅうでんき、ありますか？" }
    ],
    grammarNotes: [
      {
        title: "➊ 3 Tingkat Instruksi Kerja: V-てください ／ V-て ／ V-てくれる？",
        formula: "Bentuk て + ください (formal) ／ Bentuk て (santai) ／ Bentuk て + くれる？ (minta tolong akrab)",
        explain: "Di tempat kerja Jepang, kamu akan mendengar tiga tingkat instruksi yang semuanya memakai kata kerja bentuk て: (1) 〜てください adalah permintaan sopan dan formal, (2) 〜て membuang ください sehingga terdengar santai kepada teman atau bawahan, dan (3) 〜てくれる？ dengan intonasi naik adalah permintaan ringan yang akrab. Fokus utama level A1 adalah langsung paham maksudnya saat mendengar di lapangan.",
        pitfall: "Sebagai pekerja baru atau saat bicara kepada atasan/senior yang belum akrab, selalu gunakan 〜てください (jangan memakai bentuk santai 〜て kepada manajer atau tamu).",
        table: [
          { col1: "Pola", col2: "Nuansa & Siapa yang Dipakai", col3: "Contoh" },
          { col1: "V-てください", col2: "Sopan & formal (umum)", col3: "ここになまえをかいてください。" },
          { col1: "V-て", col2: "Santai (teman / bawahan)", col3: "ちょっと、まって。" },
          { col1: "V-てくれる？", col2: "Permintaan ringan (akrab)", col3: "まど、しめてくれる？" }
        ],
        examples: [
          { jp: "ちょっとてつだってください。", romaji: "Chotto tetsudatte kudasai.", id: "Tolong bantu sebentar.", audio: "ちょっとてつだってください。" },
          { jp: "そこのドライバー、とって。", romaji: "Soko no doraibaa, totte.", id: "Ambilkan obeng di situ.", audio: "そこのどらいばー、とって。" },
          { jp: "まど、しめてくれる？", romaji: "Mado, shimete kureru?", id: "Bisa tolong tutup jendelanya?", audio: "まど、しめてくれる？" },
          { jp: "ここにでんわばんごうをかいてください。", romaji: "Koko ni denwa bangou o kaite kudasai.", id: "Tolong tulis nomor telepon di sini.", audio: "ここにでんわばんごうをかいてください。" }
        ]
      },
      {
        title: "Pola Bentuk て Inti untuk Tempat Kerja SSW",
        formula: "Bentuk ます → Bentuk て (untuk perintah & bantuan harian)",
        explain: "Walaupun aturan perubahan lengkap bentuk て dibahas mendalam di level berikutnya, menghafal sepuluh pasangan kata kerja kerjaan ini langsung membuatmu siap memahami instruksi harian di kantor, gudang, restoran, maupun pabrik.",
        pitfall: "Perhatikan perbedaan もってきます (bawa datang ke sini) dengan もっていきます (bawa pergi ke tempat lain). Jangan sampai terbalik arah gerak saat mengantar barang!",
        table: [
          { col1: "Bentuk ます", col2: "Bentuk て", col3: "Arti Instruksi Kerja" },
          { col1: "おきます", col2: "おいて", col3: "taruh / letakkan" },
          { col1: "かたづけます", col2: "かたづけて", col3: "rapikan / bereskan" },
          { col1: "すてます", col2: "すてて", col3: "buang" },
          { col1: "ならべます", col2: "ならべて", col3: "jajar / susun rapi" },
          { col1: "しめます", col2: "しめて", col3: "tutup" },
          { col1: "とります", col2: "とって", col3: "ambilkan" },
          { col1: "ふきます", col2: "ふいて", col3: "lap / bersihkan" },
          { col1: "もってきます", col2: "もってきて", col3: "bawakan ke sini" }
        ],
        examples: [
          { jp: "このいすを8つならべてください。", romaji: "Kono isu o yattsu narabete kudasai.", id: "Tolong tata 8 kursi ini.", audio: "このいすをやっつならべてください。" },
          { jp: "テーブルのうえをふいてください。", romaji: "Teeburu no ue o fuite kudasai.", id: "Tolong lap bagian atas meja.", audio: "てーぶるのうえをふいてください。" },
          { jp: "プロジェクタをもってきてください。", romaji: "Purojekuta o motte kite kudasai.", id: "Tolong bawakan proyektornya ke sini.", audio: "ぷろじぇくたをもってきてください。" }
        ]
      },
      {
        title: "➋ Konfirmasi Ulang Instruksi: (Informasi) ですね",
        formula: "はい、(Jumlah / Jam / Tempat) ですね ／ すみません、いくつですか？",
        explain: "Akhiran ね pada ですね menunjukkan bahwa kamu sedang memastikan informasi kepada pemberi tugas. Ulangi selalu poin kritis seperti jumlah lembar, jumlah barang, lokasi, dan tenggat waktu. Bila belum yakin atau terlalu cepat, langsung bertanya ulang memakai いくつですか？ (berapa buah?) atau なんじですか？ (jam berapa?).",
        pitfall: "Jangan sekadar menjawab はい、わかりました saat sebenarnya angka belum terdengar jelas. Pekerja Jepang sangat menghargai konfirmasi ulang daripada salah jumlah.",
        examples: [
          { jp: "コピー、30まいおねがい。 — はい、30ですね。", romaji: "Kopii, sanjuumai onegai. — Hai, sanjuu desu ne.", id: "Tolong fotokopi 30 lembar. — Baik, 30 ya.", audio: "こぴー、さんじゅうまいおねがい。はい、さんじゅうですね。" },
          { jp: "きょうのごご5じまでですね。", romaji: "Kyou no gogo goji made desu ne.", id: "Selesai paling lambat jam 5 sore hari ini, ya.", audio: "きょうのごごごじまでですね。" },
          { jp: "すみません、なんじですか？もういちどおねがいします。", romaji: "Sumimasen, nanji desu ka? Mou ichido onegaishimasu.", id: "Maaf, jam berapa? Tolong ulangi sekali lagi.", audio: "すみません、なんじですか？もういちどおねがいします。" }
        ]
      },
      {
        title: "➌ 4 Cara Meminjam Alat dengan Sopan",
        formula: "(Alat)、かしてください ／ かりてもいいですか？ ／ いいですか？ ／ ありますか？",
        explain: "Ada empat frasa praktis untuk meminjam barang di tempat kerja: (1) かしてください (tolong pinjamkan — dari kata kerja かす), (2) かりてもいいですか？ (boleh saya pinjam? — minta izin dari かりる), (3) これ、いいですか？ (versi ringkas sambil menunjuk barangnya), dan (4) ありますか？ (menanyakan apakah rekan punya alat tersebut sebelum meminjam).",
        pitfall: "Hati-hati jangan tertukar かす (meminjamkan) dan かりる (meminjam)! Saat kamu yang butuh barang, ucapkan かしてください (pinjamkan) atau かりてもいいですか？ (boleh saya pinjam?), BUKAN かりてください.",
        table: [
          { col1: "Ekspresi", col2: "Nuansa", col3: "Situasi Pakai" },
          { col1: "N、かしてください", col2: "Permintaan langsung sopan", col3: "ホチキス、かしてください。" },
          { col1: "N、かりてもいいですか？", col2: "Sangat sopan (minta izin)", col3: "じゅうでんき、かりてもいいですか？" },
          { col1: "N、いいですか？", col2: "Singkat sambil menunjuk", col3: "これ、いいですか？ (のり)" },
          { col1: "N、ありますか？", col2: "Cek ketersediaan dulu", col3: "でんたく、ありますか？" }
        ],
        examples: [
          { jp: "すみません、ホチキス、かしてください。", romaji: "Sumimasen, hochikisu, kashite kudasai.", id: "Permisi, tolong pinjamkan stapler.", audio: "すみません、ほちきす、かしてください。" },
          { jp: "すみません、これ、いいですか？ — のり？いいよ、どうぞ。", romaji: "Sumimasen, kore, ii desu ka? — Nori? Ii yo, douzo.", id: "Permisi, boleh ini? — Lem? Boleh, silakan.", audio: "すみません、これ、いいですか？のり？いいよ、どうぞ。" },
          { jp: "でんたく、ありますか？ — ありますよ。じゃあ、ちょっとかります。", romaji: "Dentaku, arimasu ka? — Arimasu yo. Jaa, chotto karimasu.", id: "Ada kalkulator? — Ada. Kalau begitu saya pinjam sebentar.", audio: "でんたく、ありますか？ありますよ。じゃあ、ちょっとかります。" },
          { jp: "スマホのじゅうでんき、かりてもいいですか？", romaji: "Sumaho no juudenki, karite mo ii desu ka?", id: "Boleh saya pinjam charger HP?", audio: "すまほのじゅうでんき、かりてもいいですか？" }
        ]
      },
      {
        title: "Kalimat Penyelamat SSW: Klarifikasi & Lapor Selesai",
        formula: "これであっていますか？ ／ おわりました。つぎはなにをしましょうか？",
        explain: "Selain memahami perintah, dua kebiasaan ini membuatmu terlihat proaktif di tempat kerja Jepang: memastikan pekerjaan dengan これであっていますか？ (apakah begini sudah benar?) dan melapor segera setelah selesai dengan おわりました (sudah selesai) lalu bertanya tugas berikutnya. Saat mengembalikan alat pinjaman, ucapkan おかえしします.",
        pitfall: "Jangan diam menunggu di meja ketika tugas sudah tuntas atau bingung setengah jalan. Melapor singkat jauh lebih disukai senior Jepang.",
        examples: [
          { jp: "すみません、これであっていますか？", romaji: "Sumimasen, kore de atte imasu ka?", id: "Permisi, apakah seperti ini sudah benar?", audio: "すみません、これであっていますか？" },
          { jp: "おわりました！つぎはなにをしましょうか？", romaji: "Owarimashita! Tsugi wa nani o shimashou ka?", id: "Sudah selesai! Selanjutnya apa yang harus saya kerjakan?", audio: "おわりました！つぎはなにをしましょうか？" },
          { jp: "ありがとうございました。おかりしたペン、かえします。", romaji: "Arigatou gozaimashita. Okarishita pen, kaeshimasu.", id: "Terima kasih. Saya kembalikan pulpen yang tadi dipinjam.", audio: "ありがとうございました。おかりしたぺん、かえします。" }
        ]
      }
    ],
    realWorldCards: [
      {
        title: "Memo Tulisan Tangan Kerja",
        kind: "Memo Meja / Tugas",
        layout: "list",
        keepKanji: true,
        note: "Di tempat kerja Jepang, senior sering meninggalkan memo singkat di meja atau papan pesan. Perhatikan kata kerja bentuk て dan tenggat waktu!",
        lines: [
          { tag: "Pesan", badge: "Penting", jp: "ラカさん、今日中[きょうじゅう]におねがいします。", romaji: "Raka-san, kyoujuu ni onegaishimasu.", id: "Raka, tolong dikerjakan hari ini juga, ya.", audio: "らかさん、きょうじゅうにおねがいします。" },
          { tag: "Tugas 1", jp: "しりょうは 会議室[かいぎしつ] のつくえに 置[お]いて ください。", romaji: "Shiryou wa kaigishitsu no tsukue ni oite kudasai.", id: "Tolong taruh dokumen di meja ruang rapat.", audio: "しりょうはかいぎしつのつくえにおいてください。" },
          { tag: "Tugas 2", jp: "人数[にんずう] と コップのかずを 確認[かくにん] してください。", romaji: "Ninzuu to koppu no kazu o kakunin shite kudasai.", id: "Tolong cek ulang jumlah peserta dan gelas.", audio: "にんずうとこっぷのかずをかくにんしてください。" },
          { tag: "Tugas 3", jp: "おわったら はこを 片付[かたづ]けて、ごみを 捨[す]てて ください。", romaji: "Owattara hako o katadzukete, gomi o sutete kudasai.", id: "Kalau sudah selesai, rapikan kotak dan buang sampahnya.", audio: "おわったらはこをかたづけて、ごみをすててください。" }
        ]
      },
      {
        title: "Checklist Perlengkapan Kerja",
        kind: "Formulir Cek Harian",
        layout: "form",
        keepKanji: true,
        note: "Daftar periksa sebelum masuk shift agar tidak ada perlengkapan kerja atau alat keselamatan yang tertinggal.",
        lines: [
          { tag: "Cek 1", badge: "Wajib", jp: "名札[なふだ]", romaji: "Nafuda", id: "Kartu nama dada karyawan", audio: "なふだ" },
          { tag: "Cek 2", badge: "Wajib", jp: "作業服[さぎょうふく]", romaji: "Sagyoufuku", id: "Seragam kerja bersih", audio: "さぎょうふく" },
          { tag: "Cek 3", badge: "APD", jp: "安全靴[あんぜんぐつ]", romaji: "Anzengutsu", id: "Sepatu keselamatan kerja", audio: "あんぜんぐつ" },
          { tag: "Cek 4", badge: "APD", jp: "手袋[てぶくろ]", romaji: "Tebukuro", id: "Sarung tangan kerja", audio: "てぶくろ" },
          { tag: "Cek 5", badge: "Tulis", jp: "筆記用具[ひっきようぐ]・メモ", romaji: "Hikki yougu / memo", id: "Alat tulis dan buku catatan saku", audio: "ひっきようぐ、めも" },
          { tag: "Cek 6", badge: "Bersih", jp: "マスク", romaji: "Masuku", id: "Masker penutup mulut", audio: "ますく" }
        ]
      }
    ],
    lifeTips: [
      {
        title: "Wasei-Eigo (わせいえいご): Kata Katakana Khas Jepang",
        body: "Banyak alat kantor tertulis dalam Katakana tetapi bukan bahasa Inggris asli: ホチキス (stapler, dari merek E.H. Hotchkiss), ガムテープ (lakban kertas/kain), ノートパソコン (laptop), マジック (spidol permanen), dan コンセント (stopkontak listrik). Kata マイ〜 juga dipakai unik untuk milik pribadi, misalnya マイバッグ (tas belanja sendiri), マイカー (mobil pribadi), dan マイホーム (rumah sendiri)."
      },
      {
        title: "4 Cara Mengisi Daya HP di Jepang (Jangan Asal Colok!)",
        body: "Bila baterai HP habis di luar: (1) gerai operator seperti docomo, au, atau SoftBank bisa membantu isi daya gratis untuk pelanggannya, (2) toko elektronik besar/Don Quijote menyediakan mesin cas koin, (3) jaringan kafe bercolokan seperti McDonald's atau Starbucks memperbolehkan cas memakai charger sendiri, dan (4) beli baterai portabel di konbini. Hati-hati: mencolok charger tanpa izin di restoran biasa bisa melanggar aturan atau dianggap ilegal."
      },
      {
        title: "Sistem 24 Jam vs 12 Jam dalam Instruksi Kerja",
        body: "Memo meja, jadwal rapat, email, dan pesan kerja tertulis di Jepang hampir selalu memakai format 24 jam (misalnya 14:30 atau 17:00). Namun saat bicara langsung, senior bisa mengatakan ごご2じはん maupun 14じはん. Selalu konfirmasi ulang dengan menyebut bentuk padanannya agar tidak salah jam."
      },
      {
        title: "Budaya ほうれんそう di Tempat Kerja Jepang",
        body: "ほうれんそう adalah singkatan tiga kebiasaan utama pekerja profesional di Jepang: ほうこく (laporkan hasil setelah tugas selesai), れんらく (hubungi segera bila ada kendala, telat, atau perubahan jadwal), dan そうだん (konsultasikan sebelum bertindak saat ragu). Atasan jauh lebih menghargai pekerja yang cepat bertanya daripada menebak lalu salah."
      },
      {
        title: "Kebiasaan Memo Saku & Etika Mengembalikan Alat",
        body: "Selalu bawa buku memo kecil dan pulpen di saku seragam. Saat menerima instruksi cepat (apalagi berisi angka, waktu, atau nama orang), catat sambil mengulanginya keras-keras: 12こですね、かくにんしました!. Setelah meminjam alat kerja, selalu kembalikan tepat ke posisi semula sambil mengucap ありがとうございました."
      }
    ],
    quiz: [
      {
        prompt: "Senior berkata: このかみ、すててください。 Apa yang harus kamu lakukan?",
        audio: "このかみ、すててください",
        options: [
          "Menyimpan kertas itu di dalam laci",
          "Membuang kertas itu ke tempat sampah",
          "Membawa kertas itu ke kantin",
          "Memfotokopi kertas itu 10 lembar"
        ],
        optionRomajis: [
          "Menyimpan kertas itu di dalam laci",
          "Membuang kertas itu ke tempat sampah",
          "Membawa kertas itu ke kantin",
          "Memfotokopi kertas itu 10 lembar"
        ],
        answer: 1,
        explain: "すててください berasal dari kata kerja すてます yang artinya membuang."
      },
      {
        prompt: "Kamu kurang yakin apakah kursi harus disiapkan 8 atau 12 buah. Cara terbaik memastikan ulang ke senior adalah…",
        audio: "すみません、いくつですか",
        options: [
          "Diam saja lalu siapkan 10 buah",
          "すみません、いくつですか？8つですか？",
          "おさきにしつれいします。",
          "はさみをかしてください。"
        ],
        optionRomajis: [
          "Diam saja lalu siapkan 10 buah",
          "Sumimasen, ikutsu desu ka? Yattsu desu ka?",
          "Osaki ni shitsurei shimasu.",
          "Hasami o kashite kudasai."
        ],
        answer: 1,
        explain: "Bertanya ulang dengan すみません、いくつですか？ menunjukkan ketelitian dan mencegah kesalahan kerja."
      },
      {
        prompt: "Kamu butuh meminjam stapler kepada rekan kerja. Kalimat yang benar adalah…",
        audio: "ほちきす、かしてください",
        options: [
          "ホチキス、かりてください。",
          "ホチキス、すててください。",
          "ホチキス、かしてください。",
          "ホチキス、しめてください。"
        ],
        optionRomajis: [
          "Hochikisu, karite kudasai.",
          "Hochikisu, sutete kudasai.",
          "Hochikisu, kashite kudasai.",
          "Hochikisu, shimete kudasai."
        ],
        answer: 2,
        explain: "かしてください berarti 'tolong pinjamkan kepada saya'. Jangan tertukar dengan かりてください ('tolong pinjam')."
      },
      {
        prompt: "Pada checklist perlengkapan kerja, arti dari あんぜんぐつ adalah…",
        audio: "あんぜんぐつ",
        options: [
          "Alat tulis & memo",
          "Kartu nama dada",
          "Sepatu keselamatan kerja",
          "Sarung tangan kerja"
        ],
        optionRomajis: [
          "Alat tulis & memo",
          "Kartu nama dada",
          "Sepatu keselamatan kerja",
          "Sarung tangan kerja"
        ],
        answer: 2,
        explain: "あんぜんぐつ adalah sepatu pelindung (safety shoes) yang wajib dipakai di pabrik, gudang, atau area konstruksi."
      },
      {
        prompt: "Memo di meja berbunyi かいぎしつにおいて、かくにんしてください. Apa maksudnya?",
        audio: "かいぎしつにおいて、かくにんしてください",
        options: [
          "Makan siang di ruang rapat",
          "Menaruh di ruang rapat lalu mengecek/mengonfirmasinya",
          "Membuang kursi dari ruang rapat",
          "Mengunci pintu kantor dan pulang"
        ],
        optionRomajis: [
          "Makan siang di ruang rapat",
          "Menaruh di ruang rapat lalu mengecek/mengonfirmasinya",
          "Membuang kursi dari ruang rapat",
          "Mengunci pintu kantor dan pulang"
        ],
        answer: 1,
        explain: "おいて artinya taruh/letakkan, dan かくにんしてください artinya tolong cek/pastikan."
      },
      {
        prompt: "Dalam budaya kerja Jepang, sikap ほうれんそう berarti…",
        audio: "ほうれんそう",
        options: [
          "Bekerja sendiri tanpa pernah bertanya",
          "Lapor hasil, hubungi jika ada perubahan/masalah, dan konsultasi bila ragu",
          "Pulang lebih cepat sebelum apel pagi",
          "Makan bayam bersama di kantin"
        ],
        optionRomajis: [
          "Bekerja sendiri tanpa pernah bertanya",
          "Lapor hasil, hubungi jika ada perubahan/masalah, dan konsultasi bila ragu",
          "Pulang lebih cepat sebelum apel pagi",
          "Makan bayam bersama di kantin"
        ],
        answer: 1,
        explain: "ほうれんそう (ほうこく・れんらく・そうだん) adalah prinsip komunikasi dasar agar kerja tim berjalan rapi dan minim kesalahan."
      },
      {
        prompt: "Senior meminta bantuan secara cepat dan akrab: これ、そこにおいて。 Bagaimana respon kerja yang paling baik?",
        audio: "はい、わかりました。すぐやります",
        options: [
          "はい、わかりました。すぐやります！",
          "おさきにしつれいします。",
          "すみません、どこにすんでいますか？",
          "いいえ、どういたしまして。"
        ],
        optionRomajis: [
          "Hai, wakarimashita. Sugu yarimasu!",
          "Osaki ni shitsurei shimasu.",
          "Sumimasen, doko ni sunde imasu ka?",
          "Iie, dou itashimashite."
        ],
        answer: 0,
        explain: "Merespon instruksi dengan はい、わかりました。すぐやります ('baik, mengerti, segera saya kerjakan') menunjukkan kesiapan dan etika kerja yang baik."
      },
      {
        prompt: "Kamu tidak sempat mendengar jelas instruksi senior karena suasana pabrik bising. Kalimat paling sopan untuk meminta pengulangan adalah…",
        audio: "もういちどゆっくりおねがいします",
        options: [
          "しりません。",
          "はやくいってください。",
          "なんですか、それは。",
          "すみません、もういちどゆっくりおねがいします。"
        ],
        optionRomajis: [
          "Shirimasen.",
          "Hayaku itte kudasai.",
          "Nan desu ka, sore wa.",
          "Sumimasen, mou ichido yukkuri onegaishimasu."
        ],
        answer: 3,
        explain: "もういちどゆっくりおねがいします meminta lawan bicara mengulang sekali lagi dengan lebih pelan secara sopan agar tidak terjadi salah kerja."
      },
      {
        prompt: "Manakah kalimat yang berarti 'Tolong tutup jendelanya'?",
        audio: "まどをしめてください",
        options: [
          "まどをあけてください。",
          "まどをすててください。",
          "まどをしめてください。",
          "まどをならべてください。"
        ],
        optionRomajis: [
          "Mado o akete kudasai.",
          "Mado o sutete kudasai.",
          "Mado o shimete kudasai.",
          "Mado o narabete kudasai."
        ],
        answer: 2,
        explain: "しめてください berasal dari しめます (menutup). Jangan tertukar dengan あけてください (membuka), すててください (membuang), atau ならべてください (menata)."
      },
      {
        prompt: "Kamu diminta menata kursi-kursi dan menyusun kardus bertumpuk. Kata kerja bentuk て yang artinya 'tumpuklah' adalah…",
        audio: "はこをかさねてください",
        options: [
          "かさねてください",
          "かえしてください",
          "かたづけてください",
          "かしてください"
        ],
        optionRomajis: [
          "Kasanete kudasai",
          "Kaeshite kudasai",
          "Katadzukete kudasai",
          "Kashite kudasai"
        ],
        answer: 0,
        explain: "かさねてください (dari かさねます) artinya menumpuk. かえす = mengembalikan, かたづける = merapikan, dan かす = meminjamkan."
      },
      {
        prompt: "Setelah menerima instruksi jumlah barang dari atasan, kamu mengulang angkanya dengan ぜんぶで12こですね。かくにんします。 Fungsi ungkapan tersebut adalah…",
        audio: "ぜんぶでじゅうにこですね。かくにんします",
        options: [
          "Menolak tugas karena jumlahnya terlalu banyak",
          "Meminjam kalkulator untuk menghitung ulang gaji",
          "Mengubah jadwal pengiriman menjadi besok",
          "Mengonfirmasi ulang jumlah agar tidak terjadi salah kirim atau salah siapkan"
        ],
        optionRomajis: [
          "Menolak tugas karena jumlahnya terlalu banyak",
          "Meminjam kalkulator untuk menghitung ulang gaji",
          "Mengubah jadwal pengiriman menjadi besok",
          "Mengonfirmasi ulang jumlah agar tidak terjadi salah kirim atau salah siapkan"
        ],
        answer: 3,
        explain: "Mengulang angka penting memakai 〜ですね lalu かくにんします (saya pastikan/cek) adalah bagian penting dari budaya ほうれんそう di tempat kerja Jepang."
      },
      {
        prompt: "Baterai HP-mu hampir habis saat istirahat. Bagaimana cara sopan menanyakan apakah rekan punya charger?",
        audio: "すまほのじゅうでんき、ありますか",
        options: [
          "スマホのじゅうでんき、ありますか？",
          "スマホのじゅうでんき、すててください。",
          "スマホのじゅうでんき、しめてください。",
          "スマホのじゅうでんき、いりません。"
        ],
        optionRomajis: [
          "Sumaho no juudenki, arimasu ka?",
          "Sumaho no juudenki, sutete kudasai.",
          "Sumaho no juudenki, shimete kudasai.",
          "Sumaho no juudenki, irimasen."
        ],
        answer: 0,
        explain: "じゅうでんき berarti charger/pengisi daya. Bertanya dengan 〜、ありますか？ adalah cara halus dan lazim sebelum meminjam barang."
      },
      {
        prompt: "Di checklist perlengkapan kerja tertulis なふだ dan さぎょうふく. Artinya adalah…",
        audio: "なふだとさぎょうふく",
        options: [
          "Sarung tangan dan masker",
          "Alat tulis dan buku memo",
          "Kartu nama dada dan seragam kerja",
          "Sepatu keselamatan dan helm"
        ],
        optionRomajis: [
          "Sarung tangan dan masker",
          "Alat tulis dan buku memo",
          "Kartu nama dada dan seragam kerja",
          "Sepatu keselamatan dan helm"
        ],
        answer: 2,
        explain: "なふだ adalah kartu nama dada karyawan (name tag) dan さぎょうふく adalah seragam kerja. Sarung tangan disebut てぶくろ dan alat tulis disebut ひっきようぐ."
      },
      {
        prompt: "Perhatikan 3 tingkat permintaan: (1) てつだってください, (2) てつだって, (3) てつだってくれる？. Bentuk mana yang paling sopan ke atasan atau orang baru?",
        audio: "てつだってください",
        options: [
          "てつだって",
          "てつだってくれる？",
          "てつだう？",
          "てつだってください"
        ],
        optionRomajis: [
          "Tetsudatte",
          "Tetsudatte kureru?",
          "Tetsudau?",
          "Tetsudatte kudasai"
        ],
        answer: 3,
        explain: "V-てください adalah bentuk permintaan sopan standar untuk atasan, rekan yang belum akrab, atau instruksi resmi. V-て dan V-てくれる？ dipakai secara akrab."
      },
      {
        prompt: "Kamu sudah selesai menata gelas di ruang rapat dan ingin memastikan hasilnya kepada senior. Kalimat terbaik adalah…",
        audio: "これでいいですか",
        options: [
          "これでわるいです。",
          "これでいいですか？",
          "もうかえります。",
          "わたしはしりません。"
        ],
        optionRomajis: [
          "Kore de warui desu.",
          "Kore de ii desu ka?",
          "Mou kaerimasu.",
          "Watashi wa shirimasen."
        ],
        answer: 1,
        explain: "これでいいですか？ berarti 'apakah begini sudah benar/oke?'. Sangat berguna untuk memastikan hasil kerja sebelum lanjut ke tugas lain."
      },
      {
        prompt: "Teman kesulitan mengangkat kardus berat. Kalimat mana yang tepat untuk menawarkan bantuan?",
        audio: "てつだいましょうか",
        options: [
          "てつだいましょうか？",
          "てつだってください。",
          "はこをすてますか？",
          "もうおわりました。"
        ],
        optionRomajis: [
          "Tetsudaimashou ka?",
          "Tetsudatte kudasai.",
          "Hako o sutemasu ka?",
          "Mou owarimashita."
        ],
        answer: 0,
        explain: "V-ましょうか？ berarti 'mau saya bantu ...?'. Jangan tertukar dengan 〜てください yang justru meminta orang lain membantu kita."
      },
      {
        prompt: "Arti dari memo tugas おわったら、はこをかたづけて、ごみをすててください adalah…",
        audio: "おわったら、はこをかたづけて、ごみをすててください",
        options: [
          "Sebelum mulai, beli kotak baru dan simpan sampahnya",
          "Jangan sentuh kotak dan biarkan sampahnya",
          "Kalau sudah rapat, pindahkan meja ke gudang",
          "Kalau sudah selesai, rapikan kotak dan buang sampahnya"
        ],
        optionRomajis: [
          "Sebelum mulai, beli kotak baru dan simpan sampahnya",
          "Jangan sentuh kotak dan biarkan sampahnya",
          "Kalau sudah rapat, pindahkan meja ke gudang",
          "Kalau sudah selesai, rapikan kotak dan buang sampahnya"
        ],
        answer: 3,
        explain: "おわったら = kalau sudah selesai, かたづけて = rapikan, dan すててください = tolong buang."
      },
      {
        prompt: "Kamu tidak sengaja membuat kesalahan kecil pada jumlah dokumen. Langkah paling sesuai etika kerja Jepang adalah…",
        audio: "すみません、まちがえました。すぐなおします",
        options: [
          "Menyembunyikannya agar tidak dimarahi",
          "Pulang lebih cepat tanpa memberi tahu siapa pun",
          "Segera melapor dengan すみません、まちがえました dan memastikan cara memperbaikinya",
          "Menunggu sampai akhir bulan baru bicara"
        ],
        optionRomajis: [
          "Menyembunyikannya agar tidak dimarahi",
          "Pulang lebih cepat tanpa memberi tahu siapa pun",
          "Segera melapor dengan sumimasen, machigaemashita dan memastikan cara memperbaikinya",
          "Menunggu sampai akhir bulan baru bicara"
        ],
        answer: 2,
        explain: "Dalam budaya ほうれんそう, kesalahan harus segera dilaporkan dan dikonfirmasi cara perbaikannya agar masalah tidak membesar."
      },
      {
        prompt: "Apa etika wajib setelah kamu selesai meminjam alat kerja seperti のり, カッター, atau ドライバー milik tim?",
        audio: "ありがとうございました。もとのばしょにかえします",
        options: [
          "Mengembalikannya ke posisi semula sambil mengucap ありがとうございました",
          "Membawanya pulang agar tidak hilang",
          "Menaruhnya di sembarang meja kosong",
          "Membuangnya jika sudah dipakai sekali"
        ],
        optionRomajis: [
          "Mengembalikannya ke posisi semula sambil mengucap arigatou gozaimashita",
          "Membawanya pulang agar tidak hilang",
          "Menaruhnya di sembarang meja kosong",
          "Membuangnya jika sudah dipakai sekali"
        ],
        answer: 0,
        explain: "Mengembalikan alat (かえす) tepat ke tempat semula sambil berterima kasih mencegah rekan lain kesulitan mencari alat saat dibutuhkan."
      },
      {
        prompt: "Manakah yang termasuk contoh alat makan di dapur/kantin Jepang?",
        audio: "はし、すぷーん、ふぉーく、ないふ",
        options: [
          "ふせん・のり・ホチキス",
          "せっけん・タオル・かみそり",
          "ドライバー・カッター・でんたく",
          "はし・スプーン・フォーク"
        ],
        optionRomajis: [
          "Fusen, nori, hochikisu",
          "Sekken, taoru, kamisori",
          "Doraibaa, kattaa, dentaku",
          "Hashi, supuun, fooku"
        ],
        answer: 3,
        explain: "はし (sumpit), スプーン (sendok), dan フォーク (garpu) adalah alat makan. ふせん/のり/ホチキス alat tulis kantor, sedangkan せっけん/タオル/かみそり alat mandi."
      }
    ]
  };

  /* =========================================================================
   * BAB 11 — しゅみは なんですか？ (Can-do 44–47)
   * ========================================================================= */
  L[11] = {
    dialogs: [
      {
        title: "Dialog 1 · Bertanya Hobi saat Istirahat",
        context: "Di ruang istirahat kantor, Miki dan Raka saling mengenal hobi masing-masing untuk pertama kali.",
        note: "Perhatikan bacaan kata tanya 'apa' (なん vs なに): sebelum ですか dibaca なん (しゅみはなんですか？). Untuk menyebut hobi berupa aktivitas, ubah kata kerja bentuk kamus ditambah こと (しゃしんをとることです).",
        lines: [
          {
            speaker: "Miki",
            jp: "ラカさん、しゅみはなんですか？",
            romaji: "Raka-san, shumi wa nan desu ka?",
            id: "Raka, hobinya apa?",
            audio: "らかさん、しゅみはなんですか？"
          },
          {
            speaker: "Raka",
            jp: "わたしのしゅみはしゃしんをとることです。あと、りょうりもすきです。",
            romaji: "Watashi no shumi wa shashin o toru koto desu. Ato, ryouri mo suki desu.",
            id: "Hobi saya memotret. Selain itu, saya juga suka memasak.",
            audio: "わたしのしゅみはしゃしんをとることです。あと、りょうりもすきです。"
          },
          {
            speaker: "Miki",
            jp: "いいですね！わたしのしゅみはどくしょです。",
            romaji: "Ii desu ne! Watashi no shumi wa dokusho desu.",
            id: "Bagus, ya! Kalau hobi saya membaca buku.",
            audio: "いいですね！わたしのしゅみはどくしょです。"
          },
          {
            speaker: "Raka",
            jp: "どんなほんをよくよみますか？",
            romaji: "Donna hon o yoku yomimasu ka?",
            id: "Biasanya sering baca buku yang seperti apa?",
            audio: "どんなほんをよくよみますか？"
          },
          {
            speaker: "Miki",
            jp: "ミステリーがだいすきです！こんどおすすめをおしえますね。",
            romaji: "Misuterii ga daisuki desu! Kondo osusume o oshiemasu ne.",
            id: "Saya suka banget buku misteri! Lain kali saya kasih tahu rekomendasinya, ya.",
            audio: "みすてりーがだいすきです！こんどおすすめをおしえますね。"
          }
        ]
      },
      {
        title: "Dialog 2 · Mengobrol Soal Manga, Anime, & Genre",
        context: "Kenji melihat gantungan kunci anime di tas Raka, lalu obrolan berlanjut ke manga dan genre favorit.",
        note: "Untuk menanyakan jenis atau genre kesukaan, gunakan どんな + (Kata Benda), contohnya どんなまんががすきですか？ atau どんなえいががすきですか？. Tingkat suka dapat dinyatakan dengan だいすき (suka banget) atau あまりすきじゃないです (tidak begitu suka).",
        lines: [
          {
            speaker: "Kenji",
            jp: "あ、アニメがすきですか？",
            romaji: "A, anime ga suki desu ka?",
            id: "Oh, kamu suka anime?",
            audio: "あ、あにめがすきですか？"
          },
          {
            speaker: "Raka",
            jp: "はい、だいすきです！まんがもよくよみます。",
            romaji: "Hai, daisuki desu! Manga mo yoku yomimasu.",
            id: "Ya, suka banget! Saya juga sering baca manga.",
            audio: "はい、だいすきです！まんがもよくよみます。"
          },
          {
            speaker: "Kenji",
            jp: "どんなまんががすきですか？",
            romaji: "Donna manga ga suki desu ka?",
            id: "Suka manga yang seperti apa?",
            audio: "どんなまんががすきですか？"
          },
          {
            speaker: "Raka",
            jp: "アクションまんががすきです。「ドラゴンボール」がだいすきです！",
            romaji: "Akushon manga ga suki desu. 'Doragon Booru' ga daisuki desu!",
            id: "Saya suka manga aksi. Saya suka banget 'Dragon Ball'!",
            audio: "あくしょんまんががすきです。どらごんぼーるがだいすきです！"
          },
          {
            speaker: "Kenji",
            jp: "すごい！わたしもこどもからよんでいます。えいがはどうですか？",
            romaji: "Sugoi! Watashi mo kodomo kara yonde imasu. Eiga wa dou desu ka?",
            id: "Keren! Saya juga baca sejak kecil. Kalau film bagaimana?",
            audio: "すごい！わたしもこどもからよんでいます。えいがはどうですか？"
          },
          {
            speaker: "Raka",
            jp: "えいがもすきですが、ホラーはあまりすきじゃないです。",
            romaji: "Eiga mo suki desu ga, horaa wa amari suki ja nai desu.",
            id: "Film juga suka, tapi horor saya tidak begitu suka.",
            audio: "えいがもすきですが、ほらーはあまりすきじゃないです。"
          }
        ]
      },
      {
        title: "Dialog 3 · Olahraga & Tingkat Kesukaan",
        context: "Saat istirahat makan siang, rekan kerja bertanya olahraga apa yang Raka suka dan seberapa sering menontonnya.",
        note: "Sebelum partikel が atau を, kata tanya 'apa' dibaca なに (スポーツはなにがすきですか？). Perhatikan juga あまり dan ぜんぜん wajib diikuti bentuk negatif.",
        lines: [
          {
            speaker: "Kenji",
            jp: "ラカさんは、スポーツはなにがすきですか？",
            romaji: "Raka-san wa, supootsu wa nani ga suki desu ka?",
            id: "Raka, untuk olahraga sukanya apa?",
            audio: "らかさんは、すぽーつはなにがすきですか？"
          },
          {
            speaker: "Raka",
            jp: "サッカーとバドミントンがすきです。",
            romaji: "Sakkaa to badominton ga suki desu.",
            id: "Saya suka sepak bola dan bulu tangkis.",
            audio: "さっかーとばどみんとんがすきです。"
          },
          {
            speaker: "Kenji",
            jp: "にほんのやきゅうはどうですか？みますか？",
            romaji: "Nihon no yakyuu wa dou desu ka? Mimasu ka?",
            id: "Kalau bisbol Jepang bagaimana? Suka nonton?",
            audio: "にほんのやきゅうはどうですか？みますか？"
          },
          {
            speaker: "Raka",
            jp: "やきゅうはあまりみません。テレビもぜんぜんみないですね。",
            romaji: "Yakyuu wa amari mimasen. Terebi mo zenzen minai desu ne.",
            id: "Bisbol jarang saya tonton. TV juga sama sekali tidak saya tonton.",
            audio: "やきゅうはあまりみません。てれびもぜんぜんみないですね。"
          },
          {
            speaker: "Kenji",
            jp: "そうですか！わたしはしゅうまつ、ともだちとラグビーをよくみますよ。",
            romaji: "Sou desu ka! Watashi wa shuumatsu, tomodachi to ragubii o yoku mimasu yo.",
            id: "Oh begitu! Kalau saya akhir pekan sering nonton rugbi bareng teman.",
            audio: "そうですか！わたしはしゅうまつ、ともだちとらぐびーをよくみますよ。"
          }
        ]
      },
      {
        title: "Dialog 4 · Kebiasaan Hari Libur Bersama Teman",
        context: "Menjelang akhir pekan, Miki dan Raka bercerita tentang bagaimana mereka menghabiskan hari libur.",
        note: "Urutan keterangan waktu, orang (と), dan tempat (で) di bahasa Jepang cukup bebas selama kata kerjanya diletakkan paling akhir kalimat.",
        lines: [
          {
            speaker: "Miki",
            jp: "やすみのひは、いつもなにをしますか？",
            romaji: "Yasumi no hi wa, itsumo nani o shimasu ka?",
            id: "Di hari libur, biasanya melakukan apa?",
            audio: "やすみのひは、いつもなにをしますか？"
          },
          {
            speaker: "Raka",
            jp: "たいてい、うちでゆっくりします。ときどき、カフェでにほんごをべんきょうします。",
            romaji: "Taitei, uchi de yukkuri shimasu. Tokidoki, kafe de Nihongo o benkyou shimasu.",
            id: "Sebagian besar bersantai di rumah. Kadang-kadang belajar bahasa Jepang di kafe.",
            audio: "たいてい、うちでゆっくりします。ときどき、かふぇでにほんごをべんきょうします。"
          },
          {
            speaker: "Miki",
            jp: "いいですね！わたしはにちようび、いつもおっととこうえんでテニスをします。",
            romaji: "Ii desu ne! Watashi wa nichiyoubi, itsumo otto to kouen de tenisu o shimasu.",
            id: "Enak ya! Kalau saya hari Minggu selalu main tenis bareng suami di taman.",
            audio: "いいですね！わたしはにちようび、いつもおっととこうえんでてにすをします。"
          },
          {
            speaker: "Raka",
            jp: "たのしそうですね！わたしはよる、かぞくとビデオでんわをします。",
            romaji: "Tanoshisou desu ne! Watashi wa yoru, kazoku to bideo denwa o shimasu.",
            id: "Kelihatannya seru! Kalau malam saya video call dengan keluarga.",
            audio: "たのしそうですね！わたしはよる、かぞくとびでおでんわをします。"
          },
          {
            speaker: "Miki",
            jp: "すてきなやすみのひですね！わたしはよくともだちとカラオケにもいきますよ。",
            romaji: "Suteki na yasumi no hi desu ne! Watashi wa yoku tomodachi to karaoke ni mo ikimasu yo.",
            id: "Hari libur yang indah, ya! Saya juga sering pergi karaoke bareng teman, lho.",
            audio: "すてきなやすみのひですね！わたしはよくともだちとからおけにもいきますよ。"
          }
        ]
      },
      {
        title: "Dialog 5 · Membaca Profil SNS & Ngobrol Soal Musik",
        context: "Miki menunjukkan profil SNS singkat seorang teman yang suka bermain gitar dan berkemah. Percakapan berlanjut ke selera musik dan kegiatan yang sering mereka lakukan saat libur.",
        note: "Profil SNS di Jepang sering memuat kalimat pendek tanpa subjek seperti しゅみはギターとキャンプ！. Untuk menanyakan genre, gunakan どんなおんがくをききますか？. Ingat bahwa あまり dan ぜんぜん harus diikuti bentuk negatif, misalnya あまりききません atau ぜんぜんききません.",
        lines: [
          {
            speaker: "Miki",
            jp: "ラカさん、エスエヌエスでこのひとのプロフィールをみてください。",
            romaji: "Raka-san, Esu Enu Esu de kono hito no purofiiru o mite kudasai.",
            id: "Raka, lihat profil SNS orang ini.",
            audio: "ラカさん、エスエヌエスでこのひとのプロフィールをみてください。"
          },
          {
            speaker: "Raka",
            jp: "どれですか？あ、「しゅみはギターとキャンプ」とありますね。",
            romaji: "Dore desu ka? A, 'shumi wa gitaa to kyanpu' to arimasu ne.",
            id: "Yang mana? Oh, tertulis 'hobi: gitar dan kamping' ya.",
            audio: "どれですか？あ、「しゅみはギターとキャンプ」とありますね。"
          },
          {
            speaker: "Miki",
            jp: "そうなんです。わたしのともだちで、まいにちギターをれんしゅうしています。",
            romaji: "Sou nan desu. Watashi no tomodachi de, mainichi gitaa o renshuu shite imasu.",
            id: "Betul. Dia teman saya, dan setiap hari berlatih gitar.",
            audio: "そうなんです。わたしのともだちで、まいにちギターをれんしゅうしています。"
          },
          {
            speaker: "Raka",
            jp: "すごいですね！どんなおんがくがすきですか？",
            romaji: "Sugoi desu ne! Donna ongaku ga suki desu ka?",
            id: "Hebat ya! Dia suka musik yang seperti apa?",
            audio: "すごいですね！どんなおんがくがすきですか？"
          },
          {
            speaker: "Miki",
            jp: "ロックがだいすきです。よくライブにいきますよ。ラカさんは？",
            romaji: "Rokku ga daisuki desu. Yoku raibu ni ikimasu yo. Raka-san wa?",
            id: "Dia sangat suka rock. Sering pergi ke konser, lho. Kalau Raka?",
            audio: "ロックがだいすきです。よくライブにいきますよ。ラカさんは？"
          },
          {
            speaker: "Raka",
            jp: "わたしはジャズをよくききます。でも、ヘビーメタルはぜんぜんききません。",
            romaji: "Watashi wa jazu o yoku kikimasu. Demo, hebii metaru wa zenzen kikimasen.",
            id: "Saya sering mendengarkan jazz. Tapi heavy metal sama sekali tidak saya dengar.",
            audio: "わたしはジャズをよくききます。でも、ヘビーメタルはぜんぜんききません。"
          },
          {
            speaker: "Miki",
            jp: "へえ、ジャズ、いいですね！わたしもときどきカフェでジャズをききます。",
            romaji: "Hee, jazu, ii desu ne! Watashi mo tokidoki kafe de jazu o kikimasu.",
            id: "Wah, jazz, bagus ya! Saya juga kadang mendengarkan jazz di kafe.",
            audio: "へえ、ジャズ、いいですね！わたしもときどきカフェでジャズをききます。"
          },
          {
            speaker: "Raka",
            jp: "いいですね。やすみのひは、よくなにをしますか？",
            romaji: "Ii desu ne. Yasumi no hi wa, yoku nani o shimasu ka?",
            id: "Enak ya. Di hari libur, biasanya melakukan apa?",
            audio: "いいですね。やすみのひは、よくなにをしますか？"
          },
          {
            speaker: "Miki",
            jp: "たいてい、うちでおんがくをききます。あと、ときどきともだちとキャンプにいきます。",
            romaji: "Taitei, uchi de ongaku o kikimasu. Ato, tokidoki tomodachi to kyanpu ni ikimasu.",
            id: "Biasanya mendengarkan musik di rumah. Lalu, kadang pergi berkemah bersama teman.",
            audio: "たいてい、うちでおんがくをききます。あと、ときどきともだちとキャンプにいきます。"
          },
          {
            speaker: "Raka",
            jp: "キャンプ、たのしそうですね！こんど、キャンプのしゃしんをみせてください。",
            romaji: "Kyanpu, tanoshisou desu ne! Kondo, kyanpu no shashin o misete kudasai.",
            id: "Kamping, kelihatannya seru ya! Lain kali tolong tunjukkan foto-foto kampingnya.",
            audio: "キャンプ、たのしそうですね！こんど、キャンプのしゃしんをみせてください。"
          },
          {
            speaker: "Miki",
            jp: "はい、いいですよ！",
            romaji: "Hai, ii desu yo!",
            id: "Ya, boleh!",
            audio: "はい、いいですよ！"
          }
        ]
      },
      {
        title: "Dialog 6 · Rekomendasi Film, Lagu, & Kebiasaan Akhir Pekan",
        context: "Saat jam istirahat, Nadia dan Kenji saling merekomendasikan film serta lagu favorit dan membahas seberapa sering berolahraga di akhir pekan.",
        note: "Kosakata frekuensi sangat berguna saat membahas hobi: よく (sering), ときどき (kadang-kadang), dan しゅうに2かいぐらい (sekitar 2 kali seminggu). Pola (Kata Kerja)ながら menghubungkan dua kegiatan bersamaan, misalnya ジョギングしながらポップスをききます (mendengarkan lagu pop sambil jogging).",
        lines: [
          {
            speaker: "Nadia",
            jp: "ケンジさんは、しゅうまつによくえいがをみますか？",
            romaji: "Kenji-san wa, shuumatsu ni yoku eiga o mimasu ka?",
            id: "Kenji, di akhir pekan apakah kamu sering menonton film?",
            audio: "ケンジさんは、しゅうまつによくえいがをみますか？"
          },
          {
            speaker: "Kenji",
            jp: "はい、だいすきです！ときどき、えいがかんでアクションえいがをみます。ナディアさんは？",
            romaji: "Hai, daisuki desu! Tokidoki, eigakan de akushon eiga o mimasu. Nadia-san wa?",
            id: "Ya, suka banget! Kadang saya menonton film aksi di bioskop. Kalau Nadia?",
            audio: "はい、だいすきです！ときどき、えいがかんでアクションえいがをみます。ナディアさんは？"
          },
          {
            speaker: "Nadia",
            jp: "わたしは、うちでにほんのドラマをみるのがすきです。このまえみたえいがが、とてもおもしろかったですよ！",
            romaji: "Watashi wa, uchi de nihon no dorama o miru no ga suki desu. Kono mae mita eiga ga, totemo omoshirokatta desu yo!",
            id: "Kalau saya suka menonton drama Jepang di rumah. Film yang saya tonton kemarin seru banget, lho!",
            audio: "わたしは、うちでにほんのドラマをみるのがすきです。このまえみたえいがが、とてもおもしろかったですよ！"
          },
          {
            speaker: "Kenji",
            jp: "へえ、いいですね！こんどタイトルをおしえてください。あと、おんがくはききますか？",
            romaji: "Hee, ii desu ne! Kondo taitoru o oshiete kudasai. Ato, ongaku wa kikimasu ka?",
            id: "Wah, asyik ya! Lain kali beri tahu judulnya, ya. Lalu, suka mendengarkan musik?",
            audio: "へえ、いいですね！こんどタイトルをおしえてください。あと、おんがくはききますか？"
          },
          {
            speaker: "Nadia",
            jp: "はい、ジョギングしながらよくポップスをききます。ケンジさんもスポーツをしますか？",
            romaji: "Hai, jogingu shinagara yoku poppusu o kikimasu. Kenji-san mo supootsu o shimasu ka?",
            id: "Ya, sambil jogging saya sering mendengarkan lagu pop. Kenji juga berolahraga?",
            audio: "はい、ジョギングしながらよくポップスをききます。ケンジさんもスポーツをしますか？"
          },
          {
            speaker: "Kenji",
            jp: "しゅうに2かいぐらい、ともだちとバドミントンをしています。いいうんどうになりますよ！",
            romaji: "Shuu ni nikai gurai, tomodachi to badominton o shite imasu. Ii undou ni narimasu yo!",
            id: "Sekitar 2 kali seminggu saya bermain bulu tangkis bersama teman. Olahraganya bagus banget, lho!",
            audio: "しゅうににかいぐらい、ともだちとバドミントンをしています。いいうんどうになりますよ！"
          },
          {
            speaker: "Nadia",
            jp: "たのしそうですね！わたしもこんど、ぜひさんかしたいです。",
            romaji: "Tanoshisou desu ne! Watashi mo kondo, zehi sanka shitai desu.",
            id: "Kelihatannya seru ya! Lain kali saya juga ingin sekali ikut.",
            audio: "たのしそうですね！わたしもこんど、ぜひさんかしたいです。"
          }
        ]
      }
    ],
    phrases: [
      { jp: "しゅみはなんですか？", romaji: "Shumi wa nan desu ka?", id: "Hobinya apa?", audio: "しゅみはなんですか？" },
      { jp: "わたしのしゅみはしゃしんをとることです", romaji: "Watashi no shumi wa shashin o toru koto desu", id: "Hobi saya memotret", audio: "わたしのしゅみはしゃしんをとることです" },
      { jp: "アニメやまんががすきです", romaji: "Anime ya manga ga suki desu", id: "Saya suka anime dan manga", audio: "あにめやまんががすきです" },
      { jp: "やすみのひはよくゲームをします", romaji: "Yasumi no hi wa yoku geemu o shimasu", id: "Di hari libur saya sering bermain game", audio: "やすみのひはよくげーむをします" },
      { jp: "ときどきカラオケにいきます", romaji: "Tokidoki karaoke ni ikimasu", id: "Kadang-kadang pergi karaoke", audio: "ときどきからおけにいきます" },
      { jp: "サッカーがすきです", romaji: "Sakkaa ga suki desu", id: "Saya suka sepak bola", audio: "さっかーがすきです" },
      { jp: "あまりテレビをみません", romaji: "Amari terebi o mimasen", id: "Saya jarang menonton TV", audio: "あまりてれびをみません" },
      { jp: "こんどおしえてください！", romaji: "Kondo oshiete kudasai!", id: "Lain kali ajari saya, ya!", audio: "こんどおしえてください！" }
    ],
    grammarNotes: [
      {
        title: "➊ Dua Cara Baca 'Apa': なん vs なに",
        formula: "N は なんですか？ ／ なにを・なにが + Kata Kerja",
        explain: "Kata tanya 'apa' memiliki dua cara baca: なん dan なに. Baca なん sebelum ですか dan saat digabung dengan kata bantu hitung atau penanda waktu (なんさい, なんまい, なんねん, なんがつ, なんにち, なんようび, なんじ, なんぷん). Baca なに ketika langsung diikuti partikel seperti を atau が (なにをたべますか？, なにがすきですか？).",
        pitfall: "Sering terdengar keliru: しゅみはなにですか？. Yang benar selalu なん sebelum ですか: しゅみはなんですか？.",
        table: [
          { col1: "Bacaan", col2: "Aturan Pemakaian", col3: "Contoh" },
          { col1: "なん", col2: "Sebelum ですか / satuan hitung", col3: "しゅみはなんですか？ / なんじ / なんまい" },
          { col1: "なに", col2: "Sebelum partikel を / が", col3: "なにをたべますか？ / なにがすきですか？" }
        ],
        examples: [
          { jp: "しゅみはなんですか？ — どくしょです。", romaji: "Shumi wa nan desu ka? — Dokusho desu.", id: "Hobinya apa? — Membaca buku.", audio: "しゅみはなんですか？どくしょです。" },
          { jp: "スポーツはなにがすきですか？ — サッカーがすきです。", romaji: "Supootsu wa nani ga suki desu ka? — Sakkaa ga suki desu.", id: "Olahraga sukanya apa? — Sepak bola.", audio: "すぽーつはなにがすきですか？さっかーがすきです。" },
          { jp: "「スマートフォン」はにほんごでなんですか？ — スマホです。", romaji: "'Sumaatofon' wa Nihongo de nan desu ka? — Sumaho desu.", id: "'Smartphone' bahasa Jepangnya apa? — Sumaho.", audio: "すまーとふぉんはにほんごでなんですか？すまほです。" }
        ]
      },
      {
        title: "➋ Menanyakan Jenis & Genre: どんな (Kata Benda)",
        formula: "どんな + (Kata Benda) + がすきですか？ / をよみますか？",
        explain: "Gunakan kata tanya どんな tepat di depan kata benda saat kamu ingin tahu penjelasan lebih spesifik seperti jenis, genre, atau contoh karya. Pola ini sangat membantu memperpanjang obrolan santai seputar olahraga, film, buku, musik, maupun anime.",
        pitfall: "Jangan katakan どんなすきですか？ tanpa kata benda! どんな wajib diikuti kata benda seperti どんなえいが atau どんなほん.",
        examples: [
          { jp: "どんなえいががすきですか？ — アクションえいががすきです。", romaji: "Donna eiga ga suki desu ka? — Akushon eiga ga suki desu.", id: "Suka film yang seperti apa? — Saya suka film aksi.", audio: "どんなえいががすきですか？あくしょんえいががすきです。" },
          { jp: "どんなほんをよくよみますか？ — ミステリーがすきです。", romaji: "Donna hon o yoku yomimasu ka? — Misuterii ga suki desu.", id: "Sering baca buku yang seperti apa? — Saya suka misteri.", audio: "どんなほんをよくよみますか？みすてりーがすきです。" },
          { jp: "どんなおんがくをききますか？", romaji: "Donna ongaku o kikimasu ka?", id: "Musik seperti apa yang biasanya kamu dengar?", audio: "どんなおんがくをききますか？" }
        ]
      },
      {
        title: "➌ Tingkat Kesukaan dengan Kata Sifat: とても ／ だいすき ／ あまり ／ ぜんぜん",
        formula: "とてもすきです / だいすきです ／ あまり〜じゃないです / ぜんぜん〜くないです",
        explain: "Untuk mengungkapkan seberapa suka atau seberapa kuat suatu sifat, pakai keterangan tingkat di depan kata sifat. とても berarti 'sangat' (bisa digabung すき atau kata sifat lain), だいすき berarti 'suka banget', あまり dengan negatif berarti 'tidak begitu', sedangkan ぜんぜん dengan negatif berarti 'sama sekali tidak'.",
        pitfall: "Jangan katakan とてもだいすきです! Kata だいすき sudah berarti 'sangat suka', jadi cukup ucapkan がだいすきです.",
        examples: [
          { jp: "スポーツはあまりすきじゃないです。", romaji: "Supootsu wa amari suki ja nai desu.", id: "Olahraga saya tidak begitu suka.", audio: "すぽーつはあまりすきじゃないです。" },
          { jp: "ホラーえいががだいすきです。", romaji: "Horaa eiga ga daisuki desu.", id: "Saya suka banget film horor.", audio: "ほらーえいががだいすきです。" },
          { jp: "へやはぜんぜんひろくないです。でも、とてもきれいです。", romaji: "Heya wa zenzen hirokunai desu. Demo, totemo kirei desu.", id: "Kamarnya sama sekali tidak luas. Tetapi sangat bersih.", audio: "へやはぜんぜんひろくないです。でも、とてもきれいです。" }
        ]
      },
      {
        title: "➍ Kata Keterangan Frekuensi: いつも・たいてい・よく・ときどき・あまり・ぜんぜん",
        formula: "(いつも/たいてい/よく/ときどき) + V-ます ／ (あまり/ぜんぜん) + V-ません",
        explain: "Untuk menggambarkan seberapa sering suatu aktivitas dilakukan saat hari libur, gunakan keterangan frekuensi tepat sebelum kata kerja. Tiga kata teratas (いつも selalu, たいてい biasanya, よく sering) bermakna tinggi, ときどき di tengah, dan dua terbawah (あまり jarang, ぜんぜん tidak pernah) wajib dipasangkan dengan bentuk negatif 〜ません.",
        pitfall: "Kesalahan paling umum: mengatakan あまりテレビをみます. Ingat aturan wajibnya: あまり dan ぜんぜん selalu menuntut bentuk negatif (みません / しません).",
        table: [
          { col1: "Skala", col2: "Frekuensi (+ Kata Kerja)", col3: "Tingkat (+ Kata Sifat)" },
          { col1: "Sangat tinggi", col2: "いつも (selalu) / たいてい (biasanya)", col3: "とても / だいすき" },
          { col1: "Tinggi – sedang", col2: "よく (sering) / ときどき (kadang)", col3: "—" },
          { col1: "Rendah (+ negatif)", col2: "あまり〜ません (jarang)", col3: "あまり〜じゃない / 〜くない" },
          { col1: "Nol (+ negatif)", col2: "ぜんぜん〜ません (tidak pernah)", col3: "ぜんぜん〜じゃない / 〜くない" }
        ],
        examples: [
          { jp: "やすみのひはたいていえいがをみます。", romaji: "Yasumi no hi wa taitei eiga o mimasu.", id: "Di hari libur saya biasanya menonton film.", audio: "やすみのひはたいていえいがをみます。" },
          { jp: "よるはよくほんをよみます。", romaji: "Yoru wa yoku hon o yomimasu.", id: "Malam hari saya sering membaca buku.", audio: "よるはよくほんをよみます。" },
          { jp: "テレビはあまりみません。", romaji: "Terebi wa amari mimasen.", id: "Saya jarang menonton TV.", audio: "てれびはあまりみません。" },
          { jp: "スポーツはぜんぜんしないですね。", romaji: "Supootsu wa zenzen shinai desu ne.", id: "Saya sama sekali tidak berolahraga, ya.", audio: "すぽーつはぜんぜんしないですね。" }
        ]
      },
      {
        title: "➎ Teman & Tempat Aktivitas: (Orang) と (Tempat) で V-ます",
        formula: "(Waktu) (Orang) と (Tempat) で (Aktivitas) V-ます",
        explain: "Partikel と setelah nama orang menunjukkan siapa yang menemanimu melakukan kegiatan ('bersama …'), sementara partikel で setelah nama tempat menunjukkan lokasi aktivitas itu ('di …'). Dalam kalimat kata kerja Jepang, inti tindakan (kata kerja) wajib berada paling akhir, tetapi urutan waktu, teman, dan tempat di depannya boleh dibolak-balik secara alami.",
        pitfall: "Jangan lupa memakai で (bukan に) untuk tempat melakukan aktivitas seperti bermain tenis, belajar di kafe, atau jalan-jalan di taman.",
        examples: [
          { jp: "おっととこうえんでテニスをします。", romaji: "Otto to kouen de tenisu o shimasu.", id: "Saya bermain tenis bersama suami di taman.", audio: "おっととこうえんでてにすをします。" },
          { jp: "やすみのひは、ときどきともだちとかいものをします。", romaji: "Yasumi no hi wa, tokidoki tomodachi to kaimono o shimasu.", id: "Di hari libur saya kadang berbelanja bersama teman.", audio: "やすみのひは、ときどきともだちとかいものをします。" },
          { jp: "よるはうちでおんがくをききます。", romaji: "Yoru wa uchi de ongaku o kikimasu.", id: "Malam hari saya mendengarkan musik di rumah.", audio: "よるはうちでおんがくをききます。" }
        ]
      },
      {
        title: "Menyatakan Hobi Berupa Aktivitas: (Kata Kerja Kamus) + ことです",
        formula: "しゅみは (Kata Kerja Bentuk Kamus) + ことです",
        explain: "Jika hobimu sudah berupa kata benda (contoh: どくしょ, サッカー, りょうり), kamu bisa langsung berkata しゅみは〜です. Namun bila hobimu berupa kegiatan berobjek (seperti memotret, mendengarkan musik, atau memasak), gunakan kata kerja bentuk kamus ditambah こと agar menjadi frasa kata benda sebelum です.",
        pitfall: "Jangan memakai bentuk ます sebelum こと! Salah: しゃしんをとりますことです. Benar: しゃしんをとることです.",
        examples: [
          { jp: "しゅみはしゃしんをとることです。", romaji: "Shumi wa shashin o toru koto desu.", id: "Hobi saya adalah memotret.", audio: "しゅみはしゃしんをとることです。" },
          { jp: "しゅみはおんがくをきくことです。", romaji: "Shumi wa ongaku o kiku koto desu.", id: "Hobi saya mendengarkan musik.", audio: "しゅみはおんがくをきくことです。" },
          { jp: "しゅみはりょうりをつくることです。", romaji: "Shumi wa ryouri o tsukuru koto desu.", id: "Hobi saya memasak.", audio: "しゅみはりょうりをつくることです。" }
        ]
      }
    ],
    realWorldCards: [
      {
        title: "Profil SNS Hobi & Akhir Pekan",
        kind: "Profil Media Sosial",
        layout: "sns",
        note: "Contoh bio singkat dan tagar hobi ala pengguna media sosial di Jepang — tanpa Kanji agar mudah kamu tiru untuk membuat profil perkenalan.",
        lines: [
          { tag: "@raka_tokyo", badge: "Profil", jp: "インドネシアしゅっしん。とうきょうでしごとをしています。", romaji: "Indoneshia shusshin. Toukyou de shigoto o shite imasu.", id: "Asal Indonesia. Sedang bekerja di Tokyo.", audio: "いんどねしあしゅっしん。とうきょうでしごとをしています。" },
          { tag: "Hobi", badge: "Suka", jp: "しゅみ：しゃしん・りょうり・アニメ・バドミントン", romaji: "Shumi: shashin, ryouri, anime, badominton", id: "Hobi: fotografi, masak, anime, dan bulu tangkis", audio: "しゅみ、しゃしん、りょうり、あにめ、ばどみんとん" },
          { tag: "Postingan", badge: "♥ 38", jp: "やすみのひはカフェでにほんごのべんきょう！おすすめのおみせをおしえてください。", romaji: "Yasumi no hi wa kafe de Nihongo no benkyou! Osusume no omise o oshiete kudasai.", id: "Hari libur belajar bahasa Jepang di kafe! Kasih tahu rekomendasi kedai, ya.", audio: "やすみのひはかふぇでにほんごのべんきょう！おすすめのおみせをおしえてください。" },
          { tag: "Komentar", jp: "ミキ：えきのちかくのカフェ、いいですよ！こんどいきましょう。", romaji: "Miki: Eki no chikaku no kafe, ii desu yo! Kondo ikimashou.", id: "Miki: Kafe dekat stasiun bagus, lho! Lain kali ke sana bareng.", audio: "えきのちかくのかふぇ、いいですよ！こんどいきましょう。" }
        ]
      }
    ],
    lifeTips: [
      {
        title: "Manga Jepang (にほんのマンガ)",
        body: "Konon sekitar sepertiga terbitan cetak di Jepang adalah manga, dan pembacanya tidak terbatas anak-anak tetapi juga orang dewasa dengan beragam genre mulai dari aksi, olahraga, misteri, sejarah, kuliner, hingga manga edukasi ekonomi dan sains. Serial baru terbit berkala di majalah lalu dibukukan per volume. Kini banyak pula yang membaca manga lewat aplikasi ponsel saat naik kereta."
      },
      {
        title: "Game Jepang & Karaoke",
        body: "Sejak Nintendo merilis konsol Famicom tahun 1983, budaya game Jepang tumbuh mendunia bersama judul ikonik seperti Super Mario, Dragon Quest, dan Final Fantasy. Kini gaya bermainnya makin sosial lewat ponsel (misalnya Pokémon GO) maupun konsol bersama teman. Di luar rumah, カラオケ juga menjadi hiburan favorit sepulang kerja untuk melepas penat."
      },
      {
        title: "Sastra Jepang Klasik & Modern",
        body: "Banyak karya sastra Jepang diterjemahkan ke berbagai bahasa dan mendunia, termasuk novel penulis modern seperti Murakami Haruki, pengarang era Meiji Natsume Soseki, peraih Nobel Sastra Kawabata Yasunari dan Oe Kenzaburo, hingga penulis misteri dan cerita pendek seperti Akagawa Jiro serta Hoshi Shinichi. Karya klasik berusia lebih dari 1.000 tahun seperti Genji Monogatari pun tetap dikenal luas."
      },
      {
        title: "Olahraga Populer: やきゅう, サッカー, & ラグビー",
        body: "Selain bisbol (やきゅう), sepak bola sangat populer sejak berdirinya liga profesional J.League pada 1993 yang memiliki sekitar 60 klub dari divisi J1 hingga J3 dengan nama kota asal masing-masing. Menariknya, jumlah pemain sepak bola di Jepang bahkan lebih banyak dari bisbol. Olahraga rugbi pun melonjak popularitasnya sejak kemenangan bersejarah tim Jepang di Piala Dunia 2015 dan saat menjadi tuan rumah tahun 2019."
      },
      {
        title: "Mengenal パチンコ (Pachinko)",
        body: "パチンコ adalah hiburan populer mirip pinball vertikal (dilarang untuk usia di bawah 18 tahun) yang tersebar di pusat belanja hingga pinggir jalan raya. Bila bola masuk lubang tertentu, bola bertambah banyak dan bisa ditukar hadiah. Karena hadiah tersebut dapat dijual kembali menjadi uang tunai di kios terpisah di dekatnya, secara praktis pachinko menyerupai judi—jadi tetaplah bijak jika sekadar ingin tahu."
      }
    ],
    quiz: [
      {
        prompt: "Manakah kalimat tanya yang bacaan 'apa'-nya (なに vs なん) benar untuk bertanya 'Olahraga sukanya apa?'",
        audio: "すぽーつはなにがすきですか",
        options: [
          "スポーツはなんがすきですか？",
          "スポーツはなにがすきですか？",
          "スポーツはどんながすきですか？",
          "しゅみはなにですか？"
        ],
        optionRomajis: [
          "Supootsu wa nan ga suki desu ka?",
          "Supootsu wa nani ga suki desu ka?",
          "Supootsu wa donna ga suki desu ka?",
          "Shumi wa nan desu ka?"
        ],
        answer: 1,
        explain: "Di depan partikel が atau を, kata tanya 'apa' dibaca なに (なにがすきですか？). Sedangkan di depan ですか dibaca なん (しゅみはなんですか？)."
      },
      {
        prompt: "Cara menyatakan 'Hobi saya adalah memasak' memakai pola 〜ことです adalah…",
        audio: "しゅみはりょうりをつくることです",
        options: [
          "しゅみはりょうりをつくりますことです。",
          "しゅみはりょうりをつくることです。",
          "しゅみはりょうりをつくってことです。",
          "しゅみはりょうりがすみます。"
        ],
        optionRomajis: [
          "Shumi wa ryouri o tsukurimasu koto desu.",
          "Shumi wa ryouri o tsukuru koto desu.",
          "Shumi wa ryouri o tsukutte koto desu.",
          "Shumi wa ryouri ga sumimasu."
        ],
        answer: 1,
        explain: "Sebelum こと, wajib memakai kata kerja bentuk kamus (つくる), bukan bentuk ます atau bentuk て."
      },
      {
        prompt: "Jika kamu jarang menonton TV, kalimat mana yang benar secara tata bahasa?",
        audio: "あまりてれびをみません",
        options: [
          "あまりテレビをみます。",
          "あまりテレビをみません。",
          "ぜんぜんテレビをみます。",
          "ときどきテレビをみません。"
        ],
        optionRomajis: [
          "Amari terebi o mimasu.",
          "Amari terebi o mimasen.",
          "Zenzen terebi o mimasu.",
          "Tokidoki terebi o mimasen."
        ],
        answer: 1,
        explain: "あまり (jarang / tidak begitu) dan ぜんぜん (tidak pernah) wajib dipasangkan dengan bentuk negatif (みません)."
      },
      {
        prompt: "Kamu ingin bertanya genre film kesukaan temanmu. Kalimat yang paling tepat adalah…",
        audio: "どんなえいががすきですか",
        options: [
          "どんなえいががすきですか？",
          "どんなすきですか？",
          "いつえいががいいですか？",
          "えいがはどこにいますか？"
        ],
        optionRomajis: [
          "Donna eiga ga suki desu ka?",
          "Donna suki desu ka?",
          "Itsu eiga ga ii desu ka?",
          "Eiga wa doko ni imasu ka?"
        ],
        answer: 0,
        explain: "どんな selalu diikuti kata benda untuk menanyakan jenis atau genre (どんなえいががすきですか？)."
      },
      {
        prompt: "Arti dari kalimat おっととこうえんでテニスをします adalah…",
        audio: "おっととこうえんでてにすをします",
        options: [
          "Saya pergi ke taman sendiri naik bus",
          "Saya bermain tenis bersama suami di taman",
          "Saya menonton tenis di rumah setiap malam",
          "Suami saya bekerja di toko olahraga"
        ],
        optionRomajis: [
          "Saya pergi ke taman sendiri naik bus",
          "Saya bermain tenis bersama suami di taman",
          "Saya menonton tenis di rumah setiap malam",
          "Suami saya bekerja di toko olahraga"
        ],
        answer: 1,
        explain: "Partikel と menandai teman aktivitas (おっとと = bersama suami), dan で menandai lokasi aktivitas (こうえんで = di taman)."
      },
      {
        prompt: "Rekan kerja bertanya しゅみはなんですか？ Manakah bacaan kata tanya yang benar?",
        audio: "しゅみはなんですか",
        options: [
          "しゅみはなにですか？",
          "しゅみはだれですか？",
          "しゅみはなんですか？",
          "しゅみはいつですか？"
        ],
        optionRomajis: [
          "Shumi wa nani desu ka?",
          "Shumi wa dare desu ka?",
          "Shumi wa nan desu ka?",
          "Shumi wa itsu desu ka?"
        ],
        answer: 2,
        explain: "Di depan です (bunyi d), kata tanya 'apa' selalu dibaca なん (なんですか？), bukan なにですか？."
      },
      {
        prompt: "Manakah kalimat yang bacaan なに-nya benar untuk bertanya 'Di hari libur kamu melakukan apa?'",
        audio: "やすみのひはなにをしますか",
        options: [
          "やすみのひはなにをしますか？",
          "やすみのひはなんをしますか？",
          "やすみのひはなんがすきですか？",
          "やすみのひはなにですか？"
        ],
        optionRomajis: [
          "Yasumi no hi wa nani o shimasu ka?",
          "Yasumi no hi wa nan o shimasu ka?",
          "Yasumi no hi wa nan ga suki desu ka?",
          "Yasumi no hi wa nani desu ka?"
        ],
        answer: 0,
        explain: "Di depan partikel を atau が, kata tanya 'apa' dibaca なに (なにをしますか？, なにがすきですか？)."
      },
      {
        prompt: "Kalimat mana yang benar untuk menyatakan 'Saya sama sekali tidak suka olahraga'?",
        audio: "すぽーつはぜんぜんすきじゃないです",
        options: [
          "スポーツはぜんぜんすきです。",
          "スポーツはぜんぜんすきくないです。",
          "スポーツはよくすきじゃないです。",
          "スポーツはぜんぜんすきじゃないです。"
        ],
        optionRomajis: [
          "Supootsu wa zenzen suki desu.",
          "Supootsu wa zenzen sukikunai desu.",
          "Supootsu wa yoku suki ja nai desu.",
          "Supootsu wa zenzen suki ja nai desu."
        ],
        answer: 3,
        explain: "ぜんぜん ('sama sekali tidak') wajib diikuti bentuk negatif. Karena すき adalah kata sifat な, negatifnya adalah すきじゃないです (bukan すきくないです)."
      },
      {
        prompt: "Apa arti dari kalimat ときどきカラオケにいきます?",
        audio: "ときどきからおけにいきます",
        options: [
          "Setiap hari pergi karaoke",
          "Sama sekali tidak pernah karaoke",
          "Kadang-kadang pergi karaoke",
          "Selalu menyanyi sendirian di rumah"
        ],
        optionRomajis: [
          "Setiap hari pergi karaoke",
          "Sama sekali tidak pernah karaoke",
          "Kadang-kadang pergi karaoke",
          "Selalu menyanyi sendirian di rumah"
        ],
        answer: 2,
        explain: "Urutan frekuensi dari tertinggi ke terendah: いつも (selalu) → たいてい (biasanya) → よく (sering) → ときどき (kadang-kadang) → あまり〜ません (jarang) → ぜんぜん〜ません (tidak pernah)."
      },
      {
        prompt: "Kamu ingin menyatakan 'Hobi saya adalah memotret'. Bentuk kata kerja kamus + ことです yang benar adalah…",
        audio: "わたしのしゅみはしゃしんをとることです",
        options: [
          "わたしのしゅみはしゃしんをとりますことです。",
          "わたしのしゅみはしゃしんをとってことです。",
          "わたしのしゅみはしゃしんをとることです。",
          "わたしのしゅみはしゃしんをとることがです。"
        ],
        optionRomajis: [
          "Watashi no shumi wa shashin o torimasu koto desu.",
          "Watashi no shumi wa shashin o totte koto desu.",
          "Watashi no shumi wa shashin o toru koto desu.",
          "Watashi no shumi wa shashin o toru koto ga desu."
        ],
        answer: 2,
        explain: "Sebelum ことです wajib memakai bentuk kamus (とり → とる). Jadi pola yang benar adalah しゅみはしゃしんをとることです."
      },
      {
        prompt: "Teman berkata: やすみのひはうちでごろごろします。 Apa maksud kalimat tersebut?",
        audio: "やすみのひはうちでごろごろします",
        options: [
          "Hari libur ia bersantai rebahan di rumah",
          "Hari libur ia membersihkan seluruh rumah",
          "Hari libur ia selalu mendaki gunung",
          "Hari libur ia bekerja lembur di kantor"
        ],
        optionRomajis: [
          "Hari libur ia bersantai rebahan di rumah",
          "Hari libur ia membersihkan seluruh rumah",
          "Hari libur ia selalu mendaki gunung",
          "Hari libur ia bekerja lembur di kantor"
        ],
        answer: 0,
        explain: "ごろごろします adalah ungkapan alami untuk bersantai santai/rebahan di rumah saat hari libur tanpa kegiatan berat."
      },
      {
        prompt: "Rekan kerja berkata まいにちうちでそうじとせんたくをします。 Respon pujian yang paling hangat dalam bahasa Jepang adalah…",
        audio: "えらいですね",
        options: [
          "ぜんぜんよくないです。",
          "たいへんだめですね。",
          "えらいですね！",
          "しゅみはなんですか？"
        ],
        optionRomajis: [
          "Zenzen yokunai desu.",
          "Taihen dame desu ne.",
          "Erai desu ne!",
          "Shumi wa nan desu ka?"
        ],
        answer: 2,
        explain: "えらいですね！ ('rajin sekali/patut dipuji!') sangat sering diucapkan sebagai pujian untuk kebiasaan positif atau kerja keras seseorang."
      },
      {
        prompt: "Pilih kalimat yang benar saat menyambung dua hobi menggunakan partikel や ('anime, manga, dan lain-lain').",
        audio: "あにめやまんががすきです",
        options: [
          "アニメやマンガをすきです。",
          "アニメやマンガですきです。",
          "アニメやマンガにすきです。",
          "アニメやマンガがすきです。"
        ],
        optionRomajis: [
          "Anime ya manga o suki desu.",
          "Anime ya manga de suki desu.",
          "Anime ya manga ni suki desu.",
          "Anime ya manga ga suki desu."
        ],
        answer: 3,
        explain: "や menyebut beberapa contoh dari banyak hal ('... dan lain-lain'), dan kata sifat すき selalu berpasangan dengan partikel が (bukan を)."
      },
      {
        prompt: "Apa arti dari kalimat やすみのひはカフェでにほんごをべんきょうします?",
        audio: "やすみのひはかふぇでにほんごをべんきょうします",
        options: [
          "Hari kerja saya minum kopi di kantor",
          "Hari libur saya belajar bahasa Jepang di kafe",
          "Hari libur saya pergi ke stasiun sendiri",
          "Setiap malam saya menonton film di kafe"
        ],
        optionRomajis: [
          "Hari kerja saya minum kopi di kantor",
          "Hari libur saya belajar bahasa Jepang di kafe",
          "Hari libur saya pergi ke stasiun sendiri",
          "Setiap malam saya menonton film di kafe"
        ],
        answer: 1,
        explain: "カフェで menunjukkan lokasi kegiatan belajar (べんきょうします), dan やすみのひ adalah hari libur."
      },
      {
        prompt: "Untuk menyatakan 'Saya sering bermain gim di hari libur', kata keterangan frekuensi yang tepat adalah…",
        audio: "やすみのひはよくげーむをします",
        options: [
          "あまりゲームをします。",
          "ぜんぜんゲームをします。",
          "よくゲームをします。",
          "いつもゲームをしません。"
        ],
        optionRomajis: [
          "Amari geemu o shimasu.",
          "Zenzen geemu o shimasu.",
          "Yoku geemu o shimasu.",
          "Itsumo geemu o shimasen."
        ],
        answer: 2,
        explain: "よく berarti 'sering' dan diikuti kata kerja positif (します). あまり dan ぜんぜん wajib diikuti bentuk negatif (しません)."
      },
      {
        prompt: "Teman punya hobi fotografi dan kamu ingin melihat karyanya lain kali. Kalimat yang paling akrab dan sopan adalah…",
        audio: "こんどみせてください",
        options: [
          "こんどみせてください！",
          "しゃしんをすててください。",
          "もうみません。",
          "あまりすきじゃないです。"
        ],
        optionRomajis: [
          "Kondo misete kudasai!",
          "Shashin o sutete kudasai.",
          "Mou mimasen.",
          "Amari suki ja nai desu."
        ],
        answer: 0,
        explain: "こんどみせてください！ ('lain kali tolong perlihatkan ya!') sangat alami untuk menjaga keakraban saat mengobrol soal hobi."
      },
      {
        prompt: "Arti kata ひとりで dalam kalimat ひとりでさんぽをします adalah…",
        audio: "ひとりでさんぽをします",
        options: [
          "Bersama keluarga",
          "Bersama rekan kerja",
          "Di luar ruangan",
          "Sendirian"
        ],
        optionRomajis: [
          "Bersama keluarga",
          "Bersama rekan kerja",
          "Di luar ruangan",
          "Sendirian"
        ],
        answer: 3,
        explain: "ひとりで berarti 'sendirian' (tanpa teman). Kata さんぽ berarti jalan-jalan santai, dan そと berarti luar ruangan."
      },
      {
        prompt: "Manakah kalimat yang artinya 'Rekan saya sangat suka membaca buku'?",
        audio: "どくしょがとてもすきです",
        options: [
          "すいえいがだいすきです。",
          "りょうりがあまりすきじゃないです。",
          "おんがくをききません。",
          "どくしょがとてもすきです。"
        ],
        optionRomajis: [
          "Suiei ga daisuki desu.",
          "Ryouri ga amari suki ja nai desu.",
          "Ongaku o kikimasen.",
          "Dokusho ga totemo suki desu."
        ],
        answer: 3,
        explain: "どくしょ adalah hobi membaca buku. すいえい adalah renang, りょうり memasak, dan おんがく musik."
      },
      {
        prompt: "Pada profil SNS teman tertulis おすすめのおみせをおしえてください。 Apa maksudnya?",
        audio: "おすすめのおみせをおしえてください",
        options: [
          "Tolong kasih tahu rekomendasi toko/kedai",
          "Tolong tutup toko lebih cepat hari ini",
          "Saya tidak suka belanja di toko dekat stasiun",
          "Toko itu terlalu jauh dari asrama"
        ],
        optionRomajis: [
          "Tolong kasih tahu rekomendasi toko/kedai",
          "Tolong tutup toko lebih cepat hari ini",
          "Saya tidak suka belanja di toko dekat stasiun",
          "Toko itu terlalu jauh dari asrama"
        ],
        answer: 0,
        explain: "おすすめ berarti 'rekomendasi', おみせ berarti 'toko/kedai', dan おしえてください berarti 'tolong beri tahu'."
      },
      {
        prompt: "Jika ingin berkata 'Saya biasanya mendengarkan musik sambil pulang kerja / di hari libur', kata kerja mana yang tepat untuk musik?",
        audio: "おんがくをききます",
        options: [
          "おんがくをよみます。",
          "おんがくをとります。",
          "おんがくをすてます。",
          "おんがくをききます。"
        ],
        optionRomajis: [
          "Ongaku o yomimasu.",
          "Ongaku o torimasu.",
          "Ongaku o sutemasu.",
          "Ongaku o kikimasu."
        ],
        answer: 3,
        explain: "Musik selalu berpasangan dengan kata kerja ききます (mendengarkan). よみます untuk buku/manga, dan とります untuk foto."
      }
    ]
  };

  /* =========================================================================
   * BAB 12 — いっしょに いきましょう (Can-do 48–51)
   * ========================================================================= */
  L[12] = {
    dialogs: [
      {
        title: "Dialog 1 · Membahas Info Acara dari Poster",
        context: "Raka dan Kenji melihat poster festival di papan pengumuman dekat stasiun lalu memeriksa waktu, lokasi, dan biayanya.",
        note: "Untuk mengabarkan lokasi berlangsungnya acara, gunakan partikel で (さくらこうえんであります), bukan に. Perhatikan juga kata waktu relatif seperti あした, こんばん, dan らいしゅう tidak memakai partikel に.",
        lines: [
          {
            speaker: "Raka",
            jp: "あ、にちようびにさくらこうえんでタイフェスティバルがありますね。",
            romaji: "A, nichiyoubi ni Sakurakouen de Tai fesutibaru ga arimasu ne.",
            id: "Eh, hari Minggu di Taman Sakura ada Festival Thailand, ya.",
            audio: "あ、にちようびにさくらこうえんでたいふぇすてぃばるがありますね。"
          },
          {
            speaker: "Kenji",
            jp: "ほんとうだ！なんじからありますか？",
            romaji: "Hontou da! Nanji kara arimasu ka?",
            id: "Benar juga! Mulainya dari jam berapa?",
            audio: "ほんとうだ！なんじからありますか？"
          },
          {
            speaker: "Raka",
            jp: "10じから17じまでです。さんかひはむりょうですよ。",
            romaji: "Juuji kara juushichiji made desu. Sankahi wa muryou desu yo.",
            id: "Dari jam 10 sampai jam 17 (5 sore). Biaya masuknya gratis, lho.",
            audio: "じゅうじからじゅうしちじまでです。さんかひはむりょうですよ。"
          },
          {
            speaker: "Kenji",
            jp: "あ、らいしゅうはなつまつりもありますね！どこでありますか？",
            romaji: "A, raishuu wa natsumatsuri mo arimasu ne! Doko de arimasu ka?",
            id: "Eh, minggu depan ada festival musim panas juga, ya! Diadakan di mana?",
            audio: "あ、らいしゅうはなつまつりもありますね！どこでありますか？"
          },
          {
            speaker: "Raka",
            jp: "ちゅうおうこうえんであります。あめのひはちゅうしです。",
            romaji: "Chuuou kouen de arimasu. Ame no hi wa chuushi desu.",
            id: "Diadakan di Taman Pusat. Kalau hujan, acaranya dibatalkan.",
            audio: "ちゅうおうこうえんであります。あめのひはちゅうしです。"
          }
        ]
      },
      {
        title: "Dialog 2 · Mengajak Makan & Nonton Festival Bersama",
        context: "Raka mengajak Miki pergi bersama ke festival musim panas dan makan yakiniku sesudahnya.",
        note: "Perhatikan dua pola tujuan ke suatu tempat: (Kata Benda) にいきます (なつまつりにいく) dan (Kata Kerja hapus ます) にいきます (やきにくをたべにいく). Ajakan 〜ませんか？ sangat sopan, lalu disambut dengan 〜ましょう.",
        lines: [
          {
            speaker: "Raka",
            jp: "ミキさん、どようびのなつまつり、いっしょにいきませんか？",
            romaji: "Miki-san, doyoubi no natsumatsuri, issho ni ikimasen ka?",
            id: "Miki, mau pergi bareng ke festival musim panas hari Sabtu nanti?",
            audio: "みきさん、どようびのなつまつり、いっしょにいきませんか？"
          },
          {
            speaker: "Miki",
            jp: "わあ、いいですね！ぜひいきたいです。",
            romaji: "Waa, ii desu ne! Zehi ikitai desu.",
            id: "Wah, seru banget! Saya benar-benar mau ikut.",
            audio: "わあ、いいですね！ぜひいきたいです。"
          },
          {
            speaker: "Raka",
            jp: "よかったです！そのあと、みんなでやきにくをたべにいきませんか？",
            romaji: "Yokatta desu! Sono ato, minna de yakiniku o tabe ni ikimasen ka?",
            id: "Syukurlah! Setelah itu, mau pergi makan yakiniku bareng semua orang?",
            audio: "よかったです！そのあと、みんなでやきにくをたべにいきませんか？"
          },
          {
            speaker: "Miki",
            jp: "もちろん！いっしょにたべにいきましょう。",
            romaji: "Mochiron! Issho ni tabe ni ikimashou.",
            id: "Tentu saja! Ayo kita pergi makan bareng.",
            audio: "もちろん！いっしょにたべにいきましょう。"
          },
          {
            speaker: "Raka",
            jp: "ケンジさんもさそいましょうか？",
            romaji: "Kenji-san mo sasoimashou ka?",
            id: "Kita ajak Kenji juga bagaimana?",
            audio: "けんじさんもさそいましょうか？"
          },
          {
            speaker: "Miki",
            jp: "はい、そうしましょう！たのしみです。",
            romaji: "Hai, sou shimashou! Tanoshimi desu.",
            id: "Ya, ayo begitu! Tidak sabar nih.",
            audio: "はい、そうしましょう！たのしみです。"
          }
        ]
      },
      {
        title: "Dialog 3 · Menentukan Tempat & Jam Pertemuan",
        context: "Miki dan Raka memastikan titik kumpul dan waktu berangkat agar tidak berpisah di keramaian festival.",
        note: "Sebelum acara besar di Jepang, orang biasa sepakat bertemu 5–10 menit lebih awal di tempat yang mudah dikenali seperti えきのまえ (depan stasiun) atau かいさつ (gerbang tiket).",
        lines: [
          {
            speaker: "Miki",
            jp: "どようび、なんじにどこであいますか？",
            romaji: "Doyoubi, nanji ni doko de aimasu ka?",
            id: "Hari Sabtu nanti, ketemu jam berapa dan di mana?",
            audio: "どようび、なんじにどこであいますか？"
          },
          {
            speaker: "Raka",
            jp: "16じにえきのまえであいましょう。まつりのはじまりは16じです。",
            romaji: "Juurokuji ni eki no mae de aimashou. Matsuri no hajimari wa juurokuji desu.",
            id: "Kita ketemu di depan stasiun jam 16 (4 sore). Festivalnya mulai jam 16.",
            audio: "じゅうろくじにえきのまえであいましょう。まつりのはじまりはじゅうろくじです。"
          },
          {
            speaker: "Miki",
            jp: "じゃ、ちょっとはやいですが、15じ50ぷんはいいですか？",
            romaji: "Ja, chotto hayai desu ga, juugoji gojuppun wa ii desu ka?",
            id: "Kalau begitu, agak lebih cepat ya, jam 15.50 boleh?",
            audio: "じゃ、ちょっとはやいですが、じゅうごじごじゅっぷんはいいですか？"
          },
          {
            speaker: "Raka",
            jp: "だいじょうぶです！わたしは5ふんまえにつきます。",
            romaji: "Daijoubu desu! Watashi wa gofun mae ni tsukimasu.",
            id: "Aman! Saya akan sampai 5 menit sebelumnya.",
            audio: "だいじょうぶです！わたしはごふんまえにつきます。"
          },
          {
            speaker: "Miki",
            jp: "わかりました。じゃあ、どようびに！",
            romaji: "Wakarimashita. Jaa, doyoubi ni!",
            id: "Mengerti. Kalau begitu, sampai hari Sabtu!",
            audio: "わかりました。じゃあ、どようびに！"
          }
        ]
      },
      {
        title: "Dialog 4 · Menolak Ajakan dengan Halus & Hangat",
        context: "Raka mengajak Sato ikut ke festival dan minum bersama, tetapi Sato sudah punya agenda keluarga di hari itu.",
        note: "Rumus 3 langkah menolak ajakan di Jepang: (1) terima kasih sudah diajak, (2) alasan ringan memakai ちょっとようじがあって… / 〜はちょっと…, (3) tutup dengan harapan lain kali (またこんどいきましょう!).",
        lines: [
          {
            speaker: "Raka",
            jp: "サトさん、こんしゅうのどようび、みんなではなびをみにいきませんか？",
            romaji: "Sato-san, konshuu no doyoubi, minna de hanabi o mi ni ikimasen ka?",
            id: "Sato, Sabtu minggu ini mau pergi lihat kembang api bareng semua orang?",
            audio: "さとさん、こんしゅうのどようび、みんなではなびをみにいきませんか？"
          },
          {
            speaker: "Sato",
            jp: "わあ、さそってくれてありがとうございます。",
            romaji: "Waa, sasotte kurete arigatou gozaimasu.",
            id: "Wah, terima kasih sudah mengajak saya.",
            audio: "わあ、さそってくれてありがとうございます。"
          },
          {
            speaker: "Sato",
            jp: "でも、どようびはちょっとようじがあって…。ざんねんですが、いけません。",
            romaji: "Demo, doyoubi wa chotto youji ga atte... Zannen desu ga, ikemasen.",
            id: "Tapi hari Sabtu saya ada sedikit urusan… Sayang sekali, saya tidak bisa ikut.",
            audio: "でも、どようびはちょっとようじがあって。ざんねんですが、いけません。"
          },
          {
            speaker: "Raka",
            jp: "そうですか。ざんねんですね！でも、またこんどいっしょにいきましょう。",
            romaji: "Sou desu ka. Zannen desu ne! Demo, mata kondo issho ni ikimashou.",
            id: "Oh begitu. Sayang sekali ya! Tapi lain kali kita pergi bareng lagi, ya.",
            audio: "そうですか。ざんねんですね！でも、またこんどいっしょにいきましょう。"
          },
          {
            speaker: "Sato",
            jp: "はい、ぜひ！またこんどさそってくださいね。",
            romaji: "Hai, zehi! Mata kondo sasotte kudasai ne.",
            id: "Ya, pasti! Lain kali ajak saya lagi, ya.",
            audio: "はい、ぜひ！またこんどさそってくださいね。"
          }
        ]
      },
      {
        title: "Dialog 5 · Balas Chat Ajakan Festival Masakan Dunia",
        context: "Raka melihat poster festival masakan dunia di balai komunitas lalu mengirim ajakan lewat chat kepada Dina. Dina membalas dengan antusias, tetapi meminta waktu pertemuan digeser ke sore karena ia bekerja pagi.",
        note: "Dalam chat bahasa Jepang, tanda tanya dan seru sering dipakai tanpa partikel lengkap. Untuk menerima ajakan dengan sopan, awali dengan ありがとうございます！いいですね！ lalu sebutkan kondisi waktu dengan 〜はだいじょうぶですか？. Jika harus menolak, beri alasan singkat dan tutup dengan またこんどおねがいします.",
        lines: [
          {
            speaker: "Raka",
            jp: "（チャットで）ディナさん、こんしゅうのにちようび、いっしょにいきませんか？",
            romaji: "(Chatto de) Dina-san, konshuu no nichiyoubi, issho ni ikimasen ka?",
            id: "(Lewat chat) Dina, hari Minggu minggu ini mau pergi bersama?",
            audio: "（チャットで）ディナさん、こんしゅうのにちようび、いっしょにいきませんか？"
          },
          {
            speaker: "Dina",
            jp: "ラカさん、ありがとうございます！どこにいきますか？",
            romaji: "Raka-san, arigatou gozaimasu! Doko ni ikimasu ka?",
            id: "Raka, terima kasih! Mau pergi ke mana?",
            audio: "ラカさん、ありがとうございます！どこにいきますか？"
          },
          {
            speaker: "Raka",
            jp: "しみんセンターで「せかいのりょうりフェスティバル」があります。10じから4じまでです。",
            romaji: "Shimin sentaa de 'sekai no ryouri fesutibaru' ga arimasu. Juuji kara yoji made desu.",
            id: "Di balai warga ada 'Festival Masakan Dunia'. Dari jam 10 sampai jam 4 sore.",
            audio: "しみんセンターで「せかいのりょうりフェスティバル」があります。10じから4じまでです。"
          },
          {
            speaker: "Dina",
            jp: "いいですね！いろいろなくにのりょうりがありますか？",
            romaji: "Ii desu ne! Iroiro na kuni no ryouri ga arimasu ka?",
            id: "Bagus sekali! Apakah ada masakan dari berbagai negara?",
            audio: "いいですね！いろいろなくにのりょうりがありますか？"
          },
          {
            speaker: "Raka",
            jp: "はい！インドネシアのりょうりもありますよ。にほんのカレーもあります。",
            romaji: "Hai! Indonesia no ryouri mo arimasu yo. Nihon no karee mo arimasu.",
            id: "Ada! Masakan Indonesia juga ada, lho. Kari Jepang juga ada.",
            audio: "はい！インドネシアのりょうりもありますよ。にほんのカレーもあります。"
          },
          {
            speaker: "Dina",
            jp: "わあ、たのしみです！でも、わたしはにちようびのあさ、しごとがあります。",
            romaji: "Waa, tanoshimi desu! Demo, watashi wa nichiyoubi no asa, shigoto ga arimasu.",
            id: "Wah, tidak sabar! Tapi hari Minggu pagi saya ada kerja.",
            audio: "わあ、たのしみです！でも、わたしはにちようびのあさ、しごとがあります。"
          },
          {
            speaker: "Dina",
            jp: "ごご1じごろは、だいじょうぶですか？",
            romaji: "Gogo ichiji goro wa, daijoubu desu ka?",
            id: "Kalau sekitar jam 1 siang, tidak masalah?",
            audio: "ごご1じごろは、だいじょうぶですか？"
          },
          {
            speaker: "Raka",
            jp: "もちろんだいじょうぶです！じゃあ、1じにしみんセンターのまえであいましょう。",
            romaji: "Mochiron daijoubu desu! Jaa, ichiji ni shimin sentaa no mae de aimashou.",
            id: "Tentu saja tidak masalah! Kalau begitu, jam 1 kita bertemu di depan balai warga, ya.",
            audio: "もちろんだいじょうぶです！じゃあ、1じにしみんセンターのまえであいましょう。"
          },
          {
            speaker: "Dina",
            jp: "はい、わかりました！1じにいきます。たのしみにしています！",
            romaji: "Hai, wakarimashita! Ichiji ni ikimasu. Tanoshimi ni shite imasu!",
            id: "Ya, mengerti! Saya pergi jam 1. Tidak sabar menunggunya!",
            audio: "はい、わかりました！1じにいきます。たのしみにしています！"
          },
          {
            speaker: "Raka",
            jp: "わたしもたのしみです！きをつけてきてくださいね。",
            romaji: "Watashi mo tanoshimi desu! Ki o tsukete kite kudasai ne.",
            id: "Saya juga tidak sabar! Hati-hati saat datang, ya.",
            audio: "わたしもたのしみです！きをつけてきてくださいね。"
          }
        ]
      },
      {
        title: "Dialog 6 · Ajak Makan Siang Konser & Rencana Cadangan Saat Hujan",
        context: "Rina mengajak Raka makan siang sebelum konser di taman akhir pekan ini, lalu keduanya menyepakati rencana cadangan bila hujan atau ada jadwal mendadak.",
        note: "Saat merencanakan acara luar ruangan, menyiapkan rencana cadangan (プランB) adalah kebiasaan praktis di Jepang. Gunakan pola もし～たら、どうしましょうか？ (kalau ..., bagaimana ya?) dan あめのときは～にしましょう (kalau hujan, ayo ... saja). Kalimat はれるといいですね (semoga cerah, ya) terdengar hangat untuk menutup janji akhir pekan.",
        lines: [
          {
            speaker: "Rina",
            jp: "ラカさん、こんしゅうのどようび、こうえんでコンサートがありますよ！ひるごはんもいっしょにたべませんか？",
            romaji: "Raka-san, konshuu no doyoubi, kouen de konsaato ga arimasu yo! Hirugohan mo issho ni tabemasen ka?",
            id: "Raka, hari Sabtu minggu ini ada konser di taman, lho! Mau makan siang bersama juga?",
            audio: "ラカさん、こんしゅうのどようび、こうえんでコンサートがありますよ！ひるごはんもいっしょにたべませんか？"
          },
          {
            speaker: "Raka",
            jp: "わあ、いいですね！ぜひいきたいです。なんじごろ、あいますか？",
            romaji: "Waa, ii desu ne! Zehi ikitai desu. Nanji goro, aimasu ka?",
            id: "Wah, seru ya! Saya mau sekali ikut. Kira-kira bertemu jam berapa?",
            audio: "わあ、いいですね！ぜひいきたいです。なんじごろ、あいますか？"
          },
          {
            speaker: "Rina",
            jp: "コンサートは2じからなので、12じにえきのまえでどうですか？",
            romaji: "Konsaato wa niji kara na node, juuniji ni eki no mae de dou desu ka?",
            id: "Karena konsernya mulai jam 2, bagaimana kalau jam 12 di depan stasiun?",
            audio: "コンサートはにじからなので、じゅうにじにえきのまえでどうですか？"
          },
          {
            speaker: "Raka",
            jp: "12じはだいじょうぶです！でも、もしあめがふったらどうしましょうか？",
            romaji: "Juuniji wa daijoubu desu! Demo, moshi ame ga futtara dou shimashou ka?",
            id: "Jam 12 aman! Tapi, kalau hujan turun bagaimana ya?",
            audio: "じゅうにじはだいじょうぶです！でも、もしあめがふったらどうしましょうか？"
          },
          {
            speaker: "Rina",
            jp: "あめのときは、えきのちかくのショッピングモールでランチにしましょう。そこなら、ぬれませんよ。",
            romaji: "Ame no toki wa, eki no chikaku no shoppingu mooru de ranchi ni shimashou. Soko nara, nuremasen yo.",
            id: "Kalau hujan, ayo makan siang di mal dekat stasiun saja. Di sana tidak kehujanan.",
            audio: "あめのときは、えきのちかくのショッピングモールでランチにしましょう。そこなら、ぬれませんよ。"
          },
          {
            speaker: "Raka",
            jp: "あんしんしました！あ、もしきゅうなしごとがはいったら、すぐれんらくしますね。",
            romaji: "Anshin shimashita! A, moshi kyuuna shigoto ga haittara, sugu renraku shimasu ne.",
            id: "Tenang rasanya! Oh, kalau tiba-tiba ada kerjaan mendadak, saya langsung hubungi ya.",
            audio: "あんしんしました！あ、もしきゅうなしごとがはいったら、すぐれんらくしますね。"
          },
          {
            speaker: "Rina",
            jp: "はい、もちろんです。そのときは、またべつのひにいきましょう！",
            romaji: "Hai, mochiron desu. Sono toki wa, mata betsu no hi ni ikimashou!",
            id: "Ya, tentu saja. Kalau begitu, kita pergi di hari lain saja!",
            audio: "はい、もちろんです。そのときは、またべつのひにいきましょう！"
          },
          {
            speaker: "Raka",
            jp: "ありがとうございます！はれるといいですね。たのしみにしています！",
            romaji: "Arigatou gozaimasu! Hareru to ii desu ne. Tanoshimi ni shite imasu!",
            id: "Terima kasih! Semoga cuacanya cerah, ya. Tidak sabar menunggunya!",
            audio: "ありがとうございます！はれるといいですね。たのしみにしています！"
          }
        ]
      }
    ],
    phrases: [
      { jp: "らいしゅう、なつまつりがありますね", romaji: "Raishuu, natsumatsuri ga arimasu ne", id: "Minggu depan ada festival musim panas, ya", audio: "らいしゅう、なつまつりがありますね" },
      { jp: "いっしょにいきませんか？", romaji: "Issho ni ikimasen ka?", id: "Mau pergi bersama?", audio: "いっしょにいきませんか？" },
      { jp: "いっしょにいきましょう！", romaji: "Issho ni ikimashou!", id: "Ayo pergi bersama!", audio: "いっしょにいきましょう！" },
      { jp: "いいですね！ぜひいきたいです", romaji: "Ii desu ne! Zehi ikitai desu", id: "Bagus sekali! Saya sangat ingin ikut", audio: "いいですね！ぜひいきたいです" },
      { jp: "ちょっとようじがあって…", romaji: "Chotto youji ga atte...", id: "Saya ada sedikit urusan, jadi… (alasan halus)", audio: "ちょっとようじがあって" },
      { jp: "ざんねんですが、いけません", romaji: "Zannen desu ga, ikemasen", id: "Sayang sekali, saya tidak bisa pergi", audio: "ざんねんですが、いけません" },
      { jp: "またこんどおねがいします！", romaji: "Mata kondo onegaishimasu!", id: "Lain kali ajak lagi, ya!", audio: "またこんどおねがいします！" },
      { jp: "なんじにどこであいますか？", romaji: "Nanji ni doko de aimasu ka?", id: "Ketemu jam berapa dan di mana?", audio: "なんじにどこであいますか？" }
    ],
    grammarNotes: [
      {
        title: "➊ Mengabarkan Acara: (Waktu) に (Tempat) で (Acara) が あります",
        formula: "(Tanggal / Hari / Jam) に (Tempat) で (Acara) が あります",
        explain: "Gunakan pola ini saat melihat poster atau mengabarkan sebuah acara. Tanggal, hari, dan jam diberi partikel に (kadang boleh dihilangkan dalam obrolan santai), sedangkan tempat acara selalu diberi partikel で. Perhatikan bahwa kata waktu relatif seperti あした (besok), こんばん (malam ini), dan らいしゅう (minggu depan) tidak memakai に.",
        pitfall: "Jangan menambahkan に setelah あした atau らいしゅう! Salah: あしたになつまつりがあります. Benar: あした、なつまつりがあります.",
        examples: [
          { jp: "にちようびにさくらこうえんでタイフェスティバルがありますね。", romaji: "Nichiyoubi ni Sakurakouen de Tai fesutibaru ga arimasu ne.", id: "Hari Minggu ada Festival Thailand di Taman Sakura, ya.", audio: "にちようびにさくらこうえんでたいふぇすてぃばるがありますね。" },
          { jp: "12がつ20かにかいしゃでぼうねんかいがあります。", romaji: "Juunigatsu hatsuka ni kaisha de bounenkai ga arimasu.", id: "Tanggal 20 Desember ada pesta akhir tahun di perusahaan.", audio: "じゅうにがつはつかにかいしゃでぼうねんかいがあります。" },
          { jp: "あした、なつまつりがあります。 — どこでありますか？", romaji: "Ashita, natsumatsuri ga arimasu. — Doko de arimasu ka?", id: "Besok ada festival musim panas. — Diadakan di mana?", audio: "あした、なつまつりがあります。どこでありますか？" }
        ]
      },
      {
        title: "Membedakan Partikel Tempat: に vs で",
        formula: "Keberadaan / Tempat Tinggal → に ／ Aktivitas / Acara → で",
        explain: "Di Bab 7 sampai 12, kamu sering bertemu dua partikel tempat yaitu に dan で. Cara paling mudah membedakannya adalah melihat arti kata kerja di belakangnya: pakai に untuk tempat tinggal dan keberadaan diam (すんでいます, あります benda), lalu pakai で untuk lokasi terjadinya aktivitas maupun berlangsungnya sebuah acara (サッカーをします, なつまつりがあります).",
        pitfall: "Jangan tertukar: でんしレンジはしょくどうにあります (benda diam pakai に), tetapi こんばん、こうえんでなつまつりがあります (acara pakai で)!",
        table: [
          { col1: "Partikel", col2: "Fungsi Utama", col3: "Contoh" },
          { col1: "に", col2: "Tempat tinggal / keberadaan benda", col3: "とうきょうにすんでいます。 / しょくどうにあります。" },
          { col1: "で", col2: "Tempat aktivitas dilakukan", col3: "こうえんでサッカーをします。" },
          { col1: "で", col2: "Tempat acara berlangsung", col3: "ちゅうおうこうえんでなつまつりがあります。" }
        ],
        examples: [
          { jp: "わたしはとうきょうにすんでいます。", romaji: "Watashi wa Toukyou ni sunde imasu.", id: "Saya tinggal di Tokyo.", audio: "わたしはとうきょうにすんでいます。" },
          { jp: "でんしレンジはしょくどうにあります。", romaji: "Denshi renji wa shokudou ni arimasu.", id: "Microwave ada di kantin.", audio: "でんしれんじはしょくどうにあります。" },
          { jp: "こんばん、ちゅうおうこうえんでなつまつりがあります。", romaji: "Konban, Chuuou kouen de natsumatsuri ga arimasu.", id: "Malam ini ada festival musim panas di Taman Pusat.", audio: "こんばん、ちゅうおうこうえんでなつまつりがあります。" }
        ]
      },
      {
        title: "➋ Pergi untuk Tujuan Kata Benda: (Kata Benda) に いきます",
        formula: "(Kegiatan / Acara berupa Kata Benda) に いきます",
        explain: "Partikel に juga dipakai untuk menyatakan tujuan kepergian seseorang bila diikuti kata benda berupa aktivitas atau acara, seperti かいもの (belanja), さんぽ (jalan-jalan), えいが (film), パーティー (pesta), しあい (pertandingan), atau ぼうねんかい (pesta akhir tahun).",
        pitfall: "Di sini に berarti 'untuk' (tujuan), bukan lokasi fisik! Kamu bisa menggabungkannya dengan teman: ともだちとえいがにいきます.",
        examples: [
          { jp: "まいあさ、さんぽにいきます。", romaji: "Maiasa, sanpo ni ikimasu.", id: "Setiap pagi saya pergi jalan-jalan.", audio: "まいあさ、さんぽにいきます。" },
          { jp: "あさって、ともだちとえいがにいきます。", romaji: "Asatte, tomodachi to eiga ni ikimasu.", id: "Lusa saya pergi nonton film bersama teman.", audio: "あさって、ともだちとえいがにいきます。" },
          { jp: "たなかさんのサッカーのしあいにいきますか？", romaji: "Tanaka-san no sakkaa no shiai ni ikimasu ka?", id: "Apakah kamu pergi menonton pertandingan sepak bola Tanaka?", audio: "たなかさんのさっかーのしあいにいきますか？" }
        ]
      },
      {
        title: "➌ Mengajak dengan Sopan: V-ませんか？",
        formula: "いっしょに (Kata Kerja) ませんか？ (intonasi naik)",
        explain: "Untuk mengajak rekan kerja atau teman secara sopan tanpa terkesan memaksa, ubah akhiran 〜ます menjadi 〜ませんか？ dengan intonasi naik di akhir. Dalam kehidupan sehari-hari, bentuk いきませんか？ adalah ajakan paling serbaguna karena memberi ruang bagi lawan bicara untuk menyesuaikan jadwalnya.",
        pitfall: "Meski terlihat negatif (ません), arti 〜ませんか？ adalah ajakan positif ('maukah pergi bersama?'), bukan bertanya 'apakah tidak pergi?'.",
        examples: [
          { jp: "いっしょにひるごはんにいきませんか？ — いいですね。", romaji: "Issho ni hirugohan ni ikimasen ka? — Ii desu ne.", id: "Mau pergi makan siang bareng? — Bagus, ya.", audio: "いっしょにひるごはんにいきませんか？いいですね。" },
          { jp: "にちようび、いっしょにかいものにいきませんか？", romaji: "Nichiyoubi, issho ni kaimono ni ikimasen ka?", id: "Hari Minggu, mau pergi belanja bareng?", audio: "にちようび、いっしょにかいものにいきませんか？" },
          { jp: "どようび、なつまつりにいきませんか？", romaji: "Doyoubi, natsumatsuri ni ikimasen ka?", id: "Hari Sabtu, mau pergi ke festival musim panas?", audio: "どようび、なつまつりにいきませんか？" }
        ]
      },
      {
        title: "➍ Menyetujui / Mengajak Langsung: V-ましょう",
        formula: "はい、いきましょう！ ／ またこんどいきましょう。",
        explain: "Gunakan 〜ましょう untuk menjawab positif setelah diajak (いいですね、いきましょう), menyarankan kesempatan lain setelah ajakan ditolak (じゃあ、またこんどいきましょう), maupun mengajak memulai aktivitas bersama di tempat kerja seperti はじめましょう (ayo mulai) atau ちょっとやすみましょう (ayo istirahat sebentar).",
        pitfall: "Bila kamu belum yakin rekan kerja sedang luang, ajak dulu memakai 〜ませんか？. Pakai 〜ましょう ketika arah kesepakatan sudah jelas atau antar teman akrab.",
        examples: [
          { jp: "こんど、みんなでハイキングにいきませんか？ — いいですね。いきましょう！", romaji: "Kondo, minna de haikingu ni ikimasen ka? — Ii desu ne. Ikimashou!", id: "Lain kali mau hiking bareng semua? — Bagus! Ayo pergi!", audio: "こんど、みんなでハイキングにいきませんか？いいですね。いきましょう！" },
          { jp: "そうですか。じゃあ、またこんどいきましょう。", romaji: "Sou desu ka. Jaa, mata kondo ikimashou.", id: "Oh begitu. Kalau begitu, lain kali kita pergi bareng, ya.", audio: "そうですか。じゃあ、またこんどいきましょう。" },
          { jp: "10じになりました。はじめましょう！", romaji: "Juuji ni narimashita. Hajimemashou!", id: "Sudah jam 10. Ayo kita mulai!", audio: "じゅうじになりました。はじめましょう！" }
        ]
      },
      {
        title: "➎ Pergi untuk Tujuan Kata Kerja: V(hapus ます) + に いきます",
        formula: "たべに / みに / ききに / のみに + いきます (atau いきませんか？)",
        explain: "Kalau tujuan bepergianmu dinyatakan dengan kata kerja, buang akhiran ます lalu tempelkan に sebelum いきます atau いきませんか？. Contoh yang paling sering digunakan adalah たべにいく (pergi makan), みにいく (pergi menonton), ききにいく (pergi mendengarkan), dan のみにいく. Catatan budaya: ungkapan のみにいく biasanya berarti pergi minum minuman beralkohol di restoran atau bar.",
        pitfall: "Jangan lupa menghapus ます terlebih dahulu! Salah: たべますにいきましょう. Benar: たべにいきましょう.",
        examples: [
          { jp: "みんなでいっしょにやきにくをたべにいきませんか？", romaji: "Minna de issho ni yakiniku o tabe ni ikimasen ka?", id: "Mau pergi makan yakiniku bareng semua orang?", audio: "みんなでいっしょにやきにくをたべにいきませんか？" },
          { jp: "はなびをみにいきましょう！", romaji: "Hanabi o mi ni ikimashou!", id: "Ayo pergi menonton kembang api!", audio: "はなびをみにいきましょう！" },
          { jp: "きんようび、みんなでのみにいきませんか？", romaji: "Kinyoubi, minna de nomi ni ikimasen ka?", id: "Hari Jumat, mau pergi minum/nongkrong bareng semua?", audio: "きんようび、みんなでのみにいきませんか？" }
        ]
      }
    ],
    realWorldCards: [
      {
        title: "Poster / Pengumuman Acara",
        kind: "Poster Komunitas",
        layout: "form",
        keepKanji: true,
        note: "Informasi utama di poster acara balai kota atau festival lokal hampir selalu memakai pola label yang seragam seperti berikut.",
        lines: [
          { tag: "Acara", badge: "Event", jp: "ちいきの 夏祭[なつまつ]り", romaji: "Chiiki no natsumatsuri", id: "Festival musim panas tingkat wilayah", audio: "ちいきのなつまつり" },
          { tag: "Waktu", badge: "Catat", jp: "日時[にちじ]：8がつ9にち（ど）16:00〜20:00", romaji: "Nichiji: 8-gatsu 9-nichi (do) 16:00-20:00", id: "Tanggal & jam: Sabtu, 9 Agustus pukul 16.00–20.00", audio: "にちじ、はちがつここのか、どようび、じゅうろくじからにじゅうじ" },
          { tag: "Lokasi", jp: "場所[ばしょ]：ちゅうおうこうえん", romaji: "Basho: chuuou kouen", id: "Tempat: Taman Pusat", audio: "ばしょ、ちゅうおうこうえん" },
          { tag: "Biaya", badge: "Gratis", jp: "参加費[さんかひ]：無料[むりょう]", romaji: "Sankahi: muryou", id: "Biaya partisipasi: gratis", audio: "さんかひ、むりょう" },
          { tag: "Daftar", jp: "申込[もうしこみ]：ふよう（そのままきてください）", romaji: "Moushikomi: fuyou", id: "Pendaftaran: tidak perlu (langsung datang saja)", audio: "もうしこみ、ふよう" },
          { tag: "Cuaca", badge: "Info", jp: "雨天中止[うてんちゅうし]", romaji: "Uten chuushi", id: "Dibatalkan apabila hujan", audio: "うてんちゅうし" }
        ]
      },
      {
        title: "Balasan Chat Undangan",
        kind: "Pesan Chat / Stiker",
        layout: "stickers",
        note: "Pilihan balasan cepat dan alami saat teman mengajak lewat grup chat.",
        lines: [
          { tag: "Ikut", jp: "いく！たのしみ〜", romaji: "Iku! Tanoshimi~", id: "Ikut! Tidak sabar nih!", audio: "いく！たのしみ" },
          { tag: "Tanya Jam", jp: "なんじにあう？", romaji: "Nanji ni au?", id: "Ketemuan jam berapa?", audio: "なんじにあう？" },
          { tag: "Cek Jadwal", jp: "ちょっとかくにんします", romaji: "Chotto kakunin shimasu", id: "Saya cek jadwal dulu ya", audio: "ちょっとかくにんします" },
          { tag: "Tolak Halus", jp: "ごめん、そのひはちょっと…", romaji: "Gomen, sono hi wa chotto...", id: "Maaf, hari itu saya agak berhalangan…", audio: "ごめん、そのひはちょっと" },
          { tag: "Lain Kali", jp: "またこんどいこう！", romaji: "Mata kondo ikou!", id: "Lain kali kita pergi bareng lagi!", audio: "またこんどいこう！" },
          { tag: "Pamit", jp: "じゃあ、あしたね！", romaji: "Jaa, ashita ne!", id: "Kalau begitu, sampai besok ya!", audio: "じゃあ、あしたね！" }
        ]
      }
    ],
    lifeTips: [
      {
        title: "Festival Musim Panas (なつまつり) & Kios Makanan",
        body: "Antara Juli dan Agustus, berbagai kota menggelar なつまつり besar seperti Nebuta (Aomori), Tanabata (Sendai), Gion (Kyoto), dan Awa Odori (Tokushima), hingga festival akrab di kuil lingkungan sekitar. Kamu bisa menikmati kios yakisoba, okonomiyaki, wataame, pisang cokelat, permainan tangkap ikan mas (きんぎょすくい), tarian bersama, dan pesta kembang api (はなび)."
      },
      {
        title: "Pegunungan Jepang & Wisata Onsen",
        body: "Sekitar 70 persen wilayah Jepang adalah pegunungan. Tiga puncak tertingginya adalah Gunung Fuji (3.776 m), Kitadake (3.193 m), dan Hotakadake (3.190 m). Selain jalur Alpen Jepang, ada banyak gunung ramah pemula dekat kota untuk pendakian sehari seperti Gunung Takao, Tsukuba, dan Rokko. Karena banyak gunung berapi, nikmatnya mendaki di Jepang sering ditutup dengan berendam di pemandian air panas (おんせん)."
      },
      {
        title: "Seni Bela Diri Karate (からて)",
        body: "Berasal dari Okinawa, karate mengutamakan pukulan dan tendangan. Terdapat dua aliran utama: aliran tradisional (seperti Shotokan, Wado-ryu, Shito-ryu, dan Goju-ryu) yang memakai teknik tahan pukulan serta jurus berurutan (かた), dan aliran kontak penuh (フルコンタクト) seperti Kyokushin yang mengenai lawan langsung. Bila ingin berlatih di dojo lokal, cek dulu alirannya agar sesuai keinginan."
      },
      {
        title: "Tata Krama Menolak Ajakan dengan Tetap Hangat",
        body: "Di Jepang, menolak mentah-mentah memakai いけません！ atau だめです terdengar terlalu tajam. Gunakan rumus tiga langkah agar hubungan kerja maupun pertemanan tetap nyaman: ucapkan terima kasih sudah diajak, sampaikan alasan ringan tanpa terlalu detail (ちょっとようじがあって…), lalu tutup dengan ajakan ulang またこんどおねがいします."
      },
      {
        title: "Film Klasik “Otoko wa Tsurai yo” & Acara Komunitas",
        body: "Seri 50 film 'Otoko wa Tsurai yo' (karakter Tora-san) memegang rekor Guinness sebagai seri film terbanyak dan kaya akan nilai rasa kewajiban sosial serta kehangatan masyarakat Jepang. Selain itu, manfaatkan acara komunitas balai kota (ちいきのイベント) yang sering gratis (さんかひむりょう) untuk melatih bahasa Jepang di luar jam kerja sekaligus menambah teman."
      }
    ],
    quiz: [
      {
        prompt: "Kamu ingin mengajak rekan kerja pergi ke festival musim panas secara sopan. Kalimat terbaik adalah…",
        audio: "いっしょにいきませんか",
        options: [
          "いっしょにいきませんか？",
          "いっしょにいきません。",
          "わたしはいきますか？",
          "どこにすんでいますか？"
        ],
        optionRomajis: [
          "Issho ni ikimasen ka?",
          "Issho ni ikimasen.",
          "Watashi wa ikimasu ka?",
          "Doko ni sunde imasu ka?"
        ],
        answer: 0,
        explain: "Pola 〜ませんか？ adalah kalimat ajakan sopan yang memberi keleluasaan bagi lawan bicara untuk menyesuaikan jadwalnya."
      },
      {
        prompt: "Kalimat mana yang penggunaan partikel tempat acaranya (で vs に) benar?",
        audio: "にちようびにさくらこうえんでなつまつりがあります",
        options: [
          "あしたになつまつりがあります。",
          "にちようびにさくらこうえんでなつまつりがあります。",
          "にちようびでさくらこうえんになつまつりがあります。",
          "らいしゅうになつまつりがあります。"
        ],
        optionRomajis: [
          "Ashita ni natsumatsuri ga arimasu.",
          "Nichiyoubi ni Sakurakouen de natsumatsuri ga arimasu.",
          "Nichiyoubi de Sakurakouen ni natsumatsuri ga arimasu.",
          "Raishuu ni natsumatsuri ga arimasu."
        ],
        answer: 1,
        explain: "Waktu spesifik (にちようび) memakai に, sedangkan lokasi berlangsungnya acara (さくらこうえん) wajib memakai で. Kata あした dan らいしゅう tidak memakai に."
      },
      {
        prompt: "Kamu ingin mengajak teman 'pergi makan yakiniku bersama'. Bentuk V-にいく yang benar adalah…",
        audio: "やきにくをたべにいきませんか",
        options: [
          "やきにくをたべますにいきませんか？",
          "やきにくをたべにいきませんか？",
          "やきにくをたべてにいきませんか？",
          "やきにくをたべでいきませんか？"
        ],
        optionRomajis: [
          "Yakiniku o tabemasu ni ikimasen ka?",
          "Yakiniku o tabe ni ikimasen ka?",
          "Yakiniku o tabete ni ikimasen ka?",
          "Yakiniku o tabe de ikimasen ka?"
        ],
        answer: 1,
        explain: "Untuk menyatakan tujuan bepergian dengan kata kerja, hapus ます lalu tambahkan に sebelum いきます atau いきませんか？ (たべにいきませんか？)."
      },
      {
        prompt: "Di poster acara tertulis さんかひ：むりょう dan うてんちゅうし. Artinya adalah…",
        audio: "さんかひむりょう、うてんちゅうし",
        options: [
          "Berbayar di lokasi dan tetap jalan saat hujan",
          "Gratis biaya masuk dan dibatalkan bila hujan",
          "Wajib mendaftar online dan khusus anak-anak",
          "Gratis parkir dan wajib membawa payung"
        ],
        optionRomajis: [
          "Berbayar di lokasi dan tetap jalan saat hujan",
          "Gratis biaya masuk dan dibatalkan bila hujan",
          "Wajib mendaftar online dan khusus anak-anak",
          "Gratis parkir dan wajib membawa payung"
        ],
        answer: 1,
        explain: "さんかひむりょう berarti biaya partisipasi gratis, dan うてんちゅうし berarti acara dibatalkan apabila turun hujan."
      },
      {
        prompt: "Teman mengajakmu pergi hari Sabtu, tetapi kamu ada urusan. Balasan yang paling halus dan sopan adalah…",
        audio: "ざんねんですが、ちょっとようじがあって",
        options: [
          "いやです。いきません。",
          "さそってくれてありがとう。でも、ちょっとようじがあって…またこんどおねがいします！",
          "むりょうですか？",
          "いいえ、どういたしまして。"
        ],
        optionRomajis: [
          "Iya desu. Ikimasen.",
          "Sasotte kurete arigatou. Demo, chotto youji ga atte... mata kondo onegaishimasu!",
          "Muryou desu ka?",
          "Iie, dou itashimashite."
        ],
        answer: 1,
        explain: "Rumus menolak halus: terima kasih sudah diajak + alasan ringan (ちょっとようじがあって…) + ajakan untuk lain kali."
      },
      {
        prompt: "Rekan kerja mengajak: いっしょにいきませんか？ Kamu sangat ingin ikut! Balasan paling bersemangat adalah…",
        audio: "いいですね。ぜひいきたいです",
        options: [
          "ざんねんですが、いけません。",
          "ちょっとかくにんします。",
          "いいですね！ぜひいきたいです。",
          "まだわかりません。"
        ],
        optionRomajis: [
          "Zannen desu ga, ikemasen.",
          "Chotto kakunin shimasu.",
          "Ii desu ne! Zehi ikitai desu.",
          "Mada wakarimasen."
        ],
        answer: 2,
        explain: "いいですね！ぜひいきたいです berarti 'bagus sekali! Saya benar-benar ingin ikut'. Pilihan lain berarti belum pasti atau menolak."
      },
      {
        prompt: "Untuk menyatakan tujuan pergi berupa kata benda acara ('pergi ke pertandingan karate'), kalimat yang benar adalah…",
        audio: "からてのしあいにいきます",
        options: [
          "からてのしあいでいきます。",
          "からてのしあいをいきます。",
          "からてのしあいがいきます。",
          "からてのしあいにいきます。"
        ],
        optionRomajis: [
          "Karate no shiai de ikimasu.",
          "Karate no shiai o ikimasu.",
          "Karate no shiai ga ikimasu.",
          "Karate no shiai ni ikimasu."
        ],
        answer: 3,
        explain: "Pola (Kata Benda Acara/Tujuan) にいきます memakai partikel に untuk menyatakan tujuan bepergian."
      },
      {
        prompt: "Pada poster acara tertulis もうしこみ：ふよう（そのままきてください）. Apa artinya?",
        audio: "もうしこみふよう。そのままきてください",
        options: [
          "Tidak perlu mendaftar, langsung datang saja",
          "Wajib mendaftar seminggu sebelumnya",
          "Acara khusus peserta yang membayar di muka",
          "Harus membawa kartu undangan resmi"
        ],
        optionRomajis: [
          "Tidak perlu mendaftar, langsung datang saja",
          "Wajib mendaftar seminggu sebelumnya",
          "Acara khusus peserta yang membayar di muka",
          "Harus membawa kartu undangan resmi"
        ],
        answer: 0,
        explain: "もうしこみ berarti pendaftaran dan ふよう berarti tidak diperlukan (そのままきてください = silakan langsung datang apa adanya)."
      },
      {
        prompt: "Manakah bentuk tujuan kata kerja yang benar untuk 'pergi menonton film'?",
        audio: "えいがをみにいきます",
        options: [
          "えいがをみますにいきます。",
          "えいがをみてにいきます。",
          "えいがをみにいきます。",
          "えいがをみでいきます。"
        ],
        optionRomajis: [
          "Eiga o mimasu ni ikimasu.",
          "Eiga o mite ni ikimasu.",
          "Eiga o mi ni ikimasu.",
          "Eiga o mi de ikimasu."
        ],
        answer: 2,
        explain: "Hapus ます dari みます menjadi み, lalu tambahkan にいきます → みにいきます."
      },
      {
        prompt: "Apa arti dari kalimat なんじにどこであいますか？",
        audio: "なんじにどこであいますか",
        options: [
          "Acara ini harganya berapa yen?",
          "Apakah acara ini ada setiap bulan?",
          "Siapa saja yang tinggal di dekat taman?",
          "Ketemuan jam berapa dan di mana?"
        ],
        optionRomajis: [
          "Acara ini harganya berapa yen?",
          "Apakah acara ini ada setiap bulan?",
          "Siapa saja yang tinggal di dekat taman?",
          "Ketemuan jam berapa dan di mana?"
        ],
        answer: 3,
        explain: "なんじに = jam berapa, どこで = di mana, dan あいますか = bertemu. Sangat sering dipakai saat mengatur janji pertemuan."
      },
      {
        prompt: "Dalam poster acara tertulis にゅうじょうむりょう dan かいじょう：ホール. Artinya adalah…",
        audio: "にゅうじょうむりょう、かいじょうはほーるです",
        options: [
          "Masuk gratis, lokasi acara di aula",
          "Tiket berbayar, lokasi di lapangan parkir",
          "Khusus undangan, lokasi di ruang rapat",
          "Buka jam 9 malam, dibatalkan saat hujan"
        ],
        optionRomajis: [
          "Masuk gratis, lokasi acara di aula",
          "Tiket berbayar, lokasi di lapangan parkir",
          "Khusus undangan, lokasi di ruang rapat",
          "Buka jam 9 malam, dibatalkan saat hujan"
        ],
        answer: 0,
        explain: "にゅうじょうむりょう berarti biaya masuk gratis, dan かいじょう berarti lokasi acara (ホール = aula/hall)."
      },
      {
        prompt: "Kamu belum yakin jadwal akhir pekanmu kosong atau tidak saat diajak teman. Balasan paling pas adalah…",
        audio: "ちょっとかくにんします",
        options: [
          "いや、いきません。",
          "ちょっとかくにんします。",
          "えいがはふるいです。",
          "はさみはそこにあります。"
        ],
        optionRomajis: [
          "Iya, ikimasen.",
          "Chotto kakunin shimasu.",
          "Eiga wa furui desu.",
          "Hasami wa soko ni arimasu."
        ],
        answer: 1,
        explain: "ちょっとかくにんします ('saya cek jadwal dulu ya') sopan dan jujur saat belum bisa langsung menjawab iya atau tidak."
      },
      {
        prompt: "Urutan kata keterangan waktu berikut yang artinya 'besok' lalu 'lusa' adalah…",
        audio: "あしたとあさって",
        options: [
          "きょう・こんしゅう",
          "こんばん・らいしゅう",
          "あした・あさって",
          "こんど・いつ"
        ],
        optionRomajis: [
          "Kyou, konshuu",
          "Konban, raishuu",
          "Ashita, asatte",
          "Kondo, itsu"
        ],
        answer: 2,
        explain: "きょう = hari ini, あした = besok, あさって = lusa. こんしゅう = minggu ini, らいしゅう = minggu depan, dan こんど = lain kali."
      },
      {
        prompt: "Untuk mengajak langsung dengan bersemangat setelah teman setuju ('Ayo kita pergi bersama!'), bentuk yang benar adalah…",
        audio: "いっしょにいきましょう",
        options: [
          "いっしょにいきません。",
          "いっしょにいきましたか？",
          "いっしょにいくでした。",
          "いっしょにいきましょう！"
        ],
        optionRomajis: [
          "Issho ni ikimasen.",
          "Issho ni ikimashita ka?",
          "Issho ni iku deshita.",
          "Issho ni ikimashou!"
        ],
        answer: 3,
        explain: "V-ましょう digunakan untuk menyetujui ajakan atau mengajak langsung secara akrab dan penuh semangat."
      },
      {
        prompt: "Manakah kalimat yang benar saat mengabarkan waktu dan tempat acara sekaligus?",
        audio: "はちがつここのかにちゅうおうこうえんでおまつりがあります",
        options: [
          "8がつ9かにちゅうおうこうえんでおまつりがあります。",
          "8がつ9かでちゅうおうこうえんにおまつりがあります。",
          "らいしゅうにこうえんにおまつりがあります。",
          "あしたにホールでおまつりがあります。"
        ],
        optionRomajis: [
          "Hachigatsu kokonoka ni Chuuoukouen de omatsuri ga arimasu.",
          "Hachigatsu kokonoka de Chuuoukouen ni omatsuri ga arimasu.",
          "Raishuu ni kouen ni omatsuri ga arimasu.",
          "Ashita ni hooru de omatsuri ga arimasu."
        ],
        answer: 0,
        explain: "Tanggal spesifik (8がつ9か) memakai に, lokasi berlangsungnya acara (ちゅうおうこうえん) memakai で, dan kata relatif (あした, らいしゅう) tidak memakai に."
      },
      {
        prompt: "Arti dari kalimat ぼうねんかいにさんかします adalah…",
        audio: "ぼうねんかいにさんかします",
        options: [
          "Membatalkan festival musim panas",
          "Berjalan santai di pegunungan",
          "Ikut serta dalam pesta akhir tahun",
          "Membeli tiket konser di aula"
        ],
        optionRomajis: [
          "Membatalkan festival musim panas",
          "Berjalan santai di pegunungan",
          "Ikut serta dalam pesta akhir tahun",
          "Membeli tiket konser di aula"
        ],
        answer: 2,
        explain: "ぼうねんかい adalah pesta akhir tahun (biasanya bersama rekan kantor) dan さんかします berarti ikut serta/berpartisipasi."
      },
      {
        prompt: "Pada chat undangan, teman menulis ごめん、そのひはちょっと…。 Apa nada maksudnya?",
        audio: "ごめん、そのひはちょっと",
        options: [
          "Ia langsung setuju datang tepat waktu",
          "Ia meminta kamu membelikan tiket untuknya",
          "Ia menanyakan alamat tempat acara",
          "Ia menolak secara halus karena berhalangan di hari itu"
        ],
        optionRomajis: [
          "Ia langsung setuju datang tepat waktu",
          "Ia meminta kamu membelikan tiket untuknya",
          "Ia menanyakan alamat tempat acara",
          "Ia menolak secara halus karena berhalangan di hari itu"
        ],
        answer: 3,
        explain: "Dalam chat akrab, ごめん、そのひはちょっと… adalah cara menolak lembut tanpa harus terdengar ketus."
      },
      {
        prompt: "Kamu ingin mengajak teman pergi minum kopi bersama dengan pola tujuan kata kerja. Kalimat yang tepat adalah…",
        audio: "こーひーをのみにいきませんか",
        options: [
          "コーヒーをのみにいきませんか？",
          "コーヒーをのみますにいきませんか？",
          "コーヒーをのんでにいきませんか？",
          "コーヒーをのみにいませんか？"
        ],
        optionRomajis: [
          "Koohii o nomi ni ikimasen ka?",
          "Koohii o nomimasu ni ikimasen ka?",
          "Koohii o nonde ni ikimasen ka?",
          "Koohii o nomi ni imasen ka?"
        ],
        answer: 0,
        explain: "のみます → hapus ます jadi のみ → tambah にいきませんか？. Jadi kalimatnya コーヒーをのみにいきませんか？."
      },
      {
        prompt: "Pada pengumuman acara tercantum ちゅうしゃじょう：あり. Apa artinya bagi pengunjung yang datang naik mobil?",
        audio: "ちゅうしゃじょうあり",
        options: [
          "Dilarang membawa kendaraan roda empat",
          "Lokasi hanya bisa dicapai jalan kaki",
          "Tersedia area parkir kendaraan",
          "Biaya masuk harus dibayar di pintu parkir"
        ],
        optionRomajis: [
          "Dilarang membawa kendaraan roda empat",
          "Lokasi hanya bisa dicapai jalan kaki",
          "Tersedia area parkir kendaraan",
          "Biaya masuk harus dibayar di pintu parkir"
        ],
        answer: 2,
        explain: "ちゅうしゃじょう berarti area parkir, dan あり berarti tersedia (lawannya なし = tidak tersedia)."
      },
      {
        prompt: "Manfaat besar mengikuti acara komunitas balai kota (ちいきのイベント) di Jepang bagi pendatang adalah…",
        audio: "ちいきのいべんとでともだちができます",
        options: [
          "Selalu menggantikan jam kerja wajib di pabrik",
          "Bisa membeli tiket kereta gratis seumur hidup",
          "Tidak perlu belajar bahasa Jepang sama sekali",
          "Melatih bahasa Jepang di luar jam kerja sekaligus menambah teman (sering gratis)"
        ],
        optionRomajis: [
          "Selalu menggantikan jam kerja wajib di pabrik",
          "Bisa membeli tiket kereta gratis seumur hidup",
          "Tidak perlu belajar bahasa Jepang sama sekali",
          "Melatih bahasa Jepang di luar jam kerja sekaligus menambah teman (sering gratis)"
        ],
        answer: 3,
        explain: "Acara komunitas balai kota (ちいきのイベント) sering gratis (さんかひむりょう) dan menjadi kesempatan alami untuk berinteraksi dan memperluas pertemanan di Jepang."
      }
    ]
  };
})(window);
