/* Irodori A1 - Buku Saku Darurat, Angka, Glosarium Rambu Papan, dan Simulasi Mini
 * Jalur percakapan praktis hidup dan kerja di Jepang.
 * Aturan teks: semua bagian selain signboardGlossary memakai Kana murni (0 Kanji, 0 kurung siku).
 * Khusus signboardGlossary memakai kebijakan keepKanji: true dengan furigana berpasangan penuh.
 * Semua kolom audio memakai Kana murni tanpa Kanji dan tanpa kurung siku.
 */
(function (root) {
  "use strict";

  const emergencyPhrases = [
    {
      jp: "もういちど おねがいします。",
      romaji: "Mou ichido onegaishimasu.",
      id: "Tolong ulangi sekali lagi.",
      audio: "もういちどおねがいします。",
      situation: "Minta ulang ucapan lawan bicara"
    },
    {
      jp: "もうすこし ゆっくり おねがいします。",
      romaji: "Mou sukoshi yukkuri onegaishimasu.",
      id: "Tolong bicara sedikit lebih pelan.",
      audio: "もうすこしゆっくりおねがいします。",
      situation: "Saat lawan bicara terlalu cepat"
    },
    {
      jp: "ここに かいて ください。",
      romaji: "Koko ni kaite kudasai.",
      id: "Tolong tuliskan di sini.",
      audio: "ここにかいてください。",
      situation: "Minta alamat, angka, atau instruksi tertulis"
    },
    {
      jp: "すみません、よく わかりません。",
      romaji: "Sumimasen, yoku wakarimasen.",
      id: "Maaf, saya kurang mengerti.",
      audio: "すみません、よくわかりません。",
      situation: "Mengaku belum paham dengan sopan"
    },
    {
      jp: "たすけて ください！けいさつは 110、きゅうきゅうしゃは 119 です。",
      romaji: "Tasukete kudasai! Keisatsu wa 110, kyuukyuusha wa 119 desu.",
      id: "Tolong saya! Nomor polisi 110 dan ambulans 119.",
      audio: "たすけてください！けいさつはひゃくとおばん、きゅうきゅうしゃはひゃくじゅうきゅうばんです。",
      situation: "Kondisi darurat, polisi (110), ambulans (119)"
    },
    {
      jp: "すみません、トイレは どこですか。",
      romaji: "Sumimasen, toire wa doko desu ka.",
      id: "Permisi, toiletnya di sebelah mana?",
      audio: "すみません、といれはどこですか。",
      situation: "Menanyakan lokasi toilet"
    },
    {
      jp: "すみません、これは いくらですか。",
      romaji: "Sumimasen, kore wa ikura desu ka.",
      id: "Permisi, ini harganya berapa?",
      audio: "すみません、これはいくらですか。",
      situation: "Menanyakan harga barang atau makanan"
    },
    {
      jp: "これに ぶたにくや おさけは はいっていますか。",
      romaji: "Kore ni butaniku ya osake wa haitte imasu ka.",
      id: "Apakah makanan ini mengandung daging babi atau alkohol?",
      audio: "これにぶたにくやおさけははいっていますか。",
      situation: "Mengecek kandungan babi atau alkohol"
    },
    {
      jp: "すみません、なんこですか。かくにん おねがいします。",
      romaji: "Sumimasen, nanko desu ka. Kakunin onegaishimasu.",
      id: "Permisi, berapa jumlahnya? Mohon konfirmasi kembali.",
      audio: "すみません、なんこですか。かくにんおねがいします。",
      situation: "Konfirmasi jumlah barang atau tugas kerja"
    },
    {
      jp: "すみません、ちょっと てつだって いただけますか。",
      romaji: "Sumimasen, chotto tetsudatte itadakemasu ka.",
      id: "Permisi, bisakah Anda membantu saya sebentar?",
      audio: "すみません、ちょっとてつだっていただけますか。",
      situation: "Meminta bantuan staf toko atau rekan kerja"
    }
  ];

  const numbersAndCounters = [
    {
      id: "basic-numbers",
      title: "Angka Dasar & Harga",
      note: "Untuk harga tambahkan えん di belakang angka. Perhatikan perubahan bunyi: 300えん (さんびゃくえん), 600えん (ろっぴゃくえん), 800えん (はっぴゃくえん), 3.000えん (さんぜんえん), dan 8.000えん (はっせんえん).",
      items: [
        { jp: "0 (ぜろ / れい)", romaji: "zero / rei", id: "0 (nol)", audio: "ぜろ" },
        { jp: "1 (いち)", romaji: "ichi", id: "1 (satu)", audio: "いち" },
        { jp: "2 (に)", romaji: "ni", id: "2 (dua)", audio: "に" },
        { jp: "3 (さん)", romaji: "san", id: "3 (tiga)", audio: "さん" },
        { jp: "4 (よん / し)", romaji: "yon / shi", id: "4 (empat)", audio: "よん" },
        { jp: "5 (ご)", romaji: "go", id: "5 (lima)", audio: "ご" },
        { jp: "6 (ろく)", romaji: "roku", id: "6 (enam)", audio: "ろく" },
        { jp: "7 (なな / しち)", romaji: "nana / shichi", id: "7 (tujuh)", audio: "なな" },
        { jp: "8 (はち)", romaji: "hachi", id: "8 (delapan)", audio: "はち" },
        { jp: "9 (きゅう / く)", romaji: "kyuu / ku", id: "9 (sembilan)", audio: "きゅう" },
        { jp: "10 (じゅう)", romaji: "juu", id: "10 (sepuluh)", audio: "じゅう" },
        { jp: "100 (ひゃく)", romaji: "hyaku", id: "100 (seratus · ひゃくえん = 100 yen)", audio: "ひゃく" },
        { jp: "1.000 (せん)", romaji: "sen", id: "1.000 (seribu · せんえん = 1.000 yen)", audio: "せん" },
        { jp: "10.000 (いちまん)", romaji: "ichiman", id: "10.000 (sepuluh ribu · いちまんえん = 10.000 yen)", audio: "いちまん" }
      ]
    },
    {
      id: "general-counters",
      title: "Hitungan Serbaguna (ひとつ〜とお)",
      note: "Dipakai saat memesan makanan, menghitung barang satuan, atau ketika lupa satuan khusus. Di atas 10, gunakan angka biasa.",
      items: [
        { jp: "ひとつ", romaji: "hitotsu", id: "1 buah / 1 porsi", audio: "ひとつ" },
        { jp: "ふたつ", romaji: "futatsu", id: "2 buah / 2 porsi", audio: "ふたつ" },
        { jp: "みっつ", romaji: "mittsu", id: "3 buah / 3 porsi", audio: "みっつ" },
        { jp: "よっつ", romaji: "yottsu", id: "4 buah / 4 porsi", audio: "よっつ" },
        { jp: "いつつ", romaji: "itsutsu", id: "5 buah / 5 porsi", audio: "いつつ" },
        { jp: "むっつ", romaji: "muttsu", id: "6 buah / 6 porsi", audio: "むっつ" },
        { jp: "ななつ", romaji: "nanatsu", id: "7 buah / 7 porsi", audio: "ななつ" },
        { jp: "やっつ", romaji: "yattsu", id: "8 buah / 8 porsi", audio: "やっつ" },
        { jp: "ここのつ", romaji: "kokonotsu", id: "9 buah / 9 porsi", audio: "ここのつ" },
        { jp: "とお", romaji: "too", id: "10 buah / 10 porsi", audio: "とお" },
        { jp: "いくつ", romaji: "ikutsu", id: "berapa buah? (tanya jumlah)", audio: "いくつ" }
      ]
    },
    {
      id: "time-clock",
      title: "Jam & Menit",
      note: "Fokus pada bunyi khusus: 4じ (よじ), 7じ (しちじ), dan 9じ (くじ). Untuk menit, akhiran berganti antara ふん dan ぷん sesuai angka.",
      items: [
        { jp: "1じ (いちじ)", romaji: "ichiji", id: "pukul 1", audio: "いちじ" },
        { jp: "4じ (よじ)", romaji: "yoji", id: "pukul 4 (bukan よんじ)", audio: "よじ" },
        { jp: "7じ (しちじ)", romaji: "shichiji", id: "pukul 7 (bukan ななじ)", audio: "しちじ" },
        { jp: "9じ (くじ)", romaji: "kuji", id: "pukul 9 (bukan きゅうじ)", audio: "くじ" },
        { jp: "5ふん (ごふん)", romaji: "gofun", id: "5 menit", audio: "ごふん" },
        { jp: "10ぷん (じゅっぷん)", romaji: "juppun", id: "10 menit", audio: "じゅっぷん" },
        { jp: "15ふん (じゅうごふん)", romaji: "juugofun", id: "15 menit", audio: "じゅうごふん" },
        { jp: "30ぷん / はん", romaji: "sanjuppun / han", id: "30 menit / setengah", audio: "さんじゅっぷん、はん" },
        { jp: "なんじ", romaji: "nanji", id: "jam berapa?", audio: "なんじ" }
      ]
    },
    {
      id: "days-of-week",
      title: "Hari dalam Seminggu",
      note: "Semua nama hari berakhiran ようび. Hafalkan juga tiga penanda waktu harian: きょう, あした, dan きのう.",
      items: [
        { jp: "げつようび", romaji: "getsuyoubi", id: "Senin", audio: "げつようび" },
        { jp: "かようび", romaji: "kayoubi", id: "Selasa", audio: "かようび" },
        { jp: "すいようび", romaji: "suiyoubi", id: "Rabu", audio: "すいようび" },
        { jp: "もくようび", romaji: "mokuyoubi", id: "Kamis", audio: "もくようび" },
        { jp: "きんようび", romaji: "kinyoubi", id: "Jumat", audio: "きんようび" },
        { jp: "どようび", romaji: "doyoubi", id: "Sabtu", audio: "どようび" },
        { jp: "にちようび", romaji: "nichiyoubi", id: "Minggu", audio: "にちようび" },
        { jp: "きょう", romaji: "kyou", id: "hari ini", audio: "きょう" },
        { jp: "あした", romaji: "ashita", id: "besok", audio: "あした" },
        { jp: "きのう", romaji: "kinou", id: "kemarin", audio: "きのう" },
        { jp: "なんようび", romaji: "nanyoubi", id: "hari apa?", audio: "なんようび" }
      ]
    }
  ];

  const signboardGlossary = [
    // Kategori 1: Kedai & Makanan (9)
    { category: "Kedai & Makanan", jp: "定食[ていしょく]", romaji: "teishoku", id: "Paket menu lengkap (nasi, lauk, sup)", audio: "ていしょく", keepKanji: true },
    { category: "Kedai & Makanan", jp: "居酒屋[いざかや]", romaji: "izakaya", id: "Kedai makan malam dan minuman", audio: "いざかや", keepKanji: true },
    { category: "Kedai & Makanan", jp: "回転寿司[かいてんずし]", romaji: "kaitenzushi", id: "Restoran sushi ban berjalan", audio: "かいてんずし", keepKanji: true },
    { category: "Kedai & Makanan", jp: "持[も]ち帰[かえ]り", romaji: "mochikaeri", id: "Bungkus / bawa pulang", audio: "もちかえり", keepKanji: true },
    { category: "Kedai & Makanan", jp: "店内[てんない]", romaji: "tennai", id: "Makan di tempat / di dalam toko", audio: "てんない", keepKanji: true },
    { category: "Kedai & Makanan", jp: "食券機[しょっけんき]", romaji: "shokkenki", id: "Mesin tiket pemesanan makanan", audio: "しょっけんき", keepKanji: true },
    { category: "Kedai & Makanan", jp: "豚肉[ぶたにく]", romaji: "butaniku", id: "Daging babi (cek label makanan)", audio: "ぶたにく", keepKanji: true },
    { category: "Kedai & Makanan", jp: "牛肉[ぎゅうにく]", romaji: "gyuuniku", id: "Daging sapi", audio: "ぎゅうにく", keepKanji: true },
    { category: "Kedai & Makanan", jp: "鶏肉[とりにく]", romaji: "toriniku", id: "Daging ayam", audio: "とりにく", keepKanji: true },

    // Kategori 2: Stasiun & Transportasi (9)
    { category: "Stasiun & Transportasi", jp: "入口[いりぐち]", romaji: "iriguchi", id: "Pintu masuk", audio: "いりぐち", keepKanji: true },
    { category: "Stasiun & Transportasi", jp: "出口[でぐち]", romaji: "deguchi", id: "Pintu keluar", audio: "でぐち", keepKanji: true },
    { category: "Stasiun & Transportasi", jp: "北口[きたぐち]", romaji: "kitaguchi", id: "Pintu keluar utara", audio: "きたぐち", keepKanji: true },
    { category: "Stasiun & Transportasi", jp: "南口[みなみぐち]", romaji: "minamiguchi", id: "Pintu keluar selatan", audio: "みなみぐち", keepKanji: true },
    { category: "Stasiun & Transportasi", jp: "東口[ひがしぐち]", romaji: "higashiguchi", id: "Pintu keluar timur", audio: "ひがしぐち", keepKanji: true },
    { category: "Stasiun & Transportasi", jp: "西口[にしぐち]", romaji: "nishiguchi", id: "Pintu keluar barat", audio: "にしぐち", keepKanji: true },
    { category: "Stasiun & Transportasi", jp: "改札[かいさつ]", romaji: "kaisatsu", id: "Gerbang tiket stasiun", audio: "かいさつ", keepKanji: true },
    { category: "Stasiun & Transportasi", jp: "乗[の]り換[か]え", romaji: "norikae", id: "Pindah jalur / transit kereta", audio: "のりかえ", keepKanji: true },
    { category: "Stasiun & Transportasi", jp: "切符[きっぷ]", romaji: "kippu", id: "Tiket perjalanan", audio: "きっぷ", keepKanji: true },

    // Kategori 3: Toko & Diskon (9)
    { category: "Toko & Diskon", jp: "営業中[えいぎょうちゅう]", romaji: "eigyouchuu", id: "Sedang buka / melayani", audio: "えいぎょうちゅう", keepKanji: true },
    { category: "Toko & Diskon", jp: "準備中[じゅんびちゅう]", romaji: "junbichuu", id: "Sedang persiapan / belum buka", audio: "じゅんびちゅう", keepKanji: true },
    { category: "Toko & Diskon", jp: "定休日[ていきゅうび]", romaji: "teikyuubi", id: "Hari libur rutin toko", audio: "ていきゅうび", keepKanji: true },
    { category: "Toko & Diskon", jp: "割引[わりびき]", romaji: "waribiki", id: "Diskon / potongan harga", audio: "わりびき", keepKanji: true },
    { category: "Toko & Diskon", jp: "半額[はんがく]", romaji: "hangaku", id: "Setengah harga (diskon 50%)", audio: "はんがく", keepKanji: true },
    { category: "Toko & Diskon", jp: "税込[ぜいこみ]", romaji: "zeikomi", id: "Harga sudah termasuk pajak", audio: "ぜいこみ", keepKanji: true },
    { category: "Toko & Diskon", jp: "税抜[ぜいぬき]", romaji: "zeinuki", id: "Harga belum termasuk pajak", audio: "ぜいぬき", keepKanji: true },
    { category: "Toko & Diskon", jp: "特売[とくばい]", romaji: "tokubai", id: "Obral / promo spesial hari ini", audio: "とくばい", keepKanji: true },
    { category: "Toko & Diskon", jp: "会計[かいけい]", romaji: "kaikei", id: "Kasir / pembayaran", audio: "かいけい", keepKanji: true },

    // Kategori 4: Kantor & Kerja SSW (9)
    { category: "Kantor & Kerja SSW", jp: "会議室[かいぎしつ]", romaji: "kaigishitsu", id: "Ruang rapat", audio: "かいぎしつ", keepKanji: true },
    { category: "Kantor & Kerja SSW", jp: "食堂[しょくどう]", romaji: "shokudou", id: "Kantin / ruang makan karyawan", audio: "しょくどう", keepKanji: true },
    { category: "Kantor & Kerja SSW", jp: "事務所[じむしょ]", romaji: "jimusho", id: "Ruang kantor administrasi", audio: "じむしょ", keepKanji: true },
    { category: "Kantor & Kerja SSW", jp: "更衣室[こういしつ]", romaji: "kouishitsu", id: "Ruang ganti seragam", audio: "こういしつ", keepKanji: true },
    { category: "Kantor & Kerja SSW", jp: "休憩室[きゅうけいしつ]", romaji: "kyuukeishitsu", id: "Ruang istirahat", audio: "きゅうけいしつ", keepKanji: true },
    { category: "Kantor & Kerja SSW", jp: "受付[うけつけ]", romaji: "uketsuke", id: "Meja resepsionis / pendaftaran", audio: "うけつけ", keepKanji: true },
    { category: "Kantor & Kerja SSW", jp: "朝礼[ちょうれい]", romaji: "chourei", id: "Apel pagi / pengarahan kerja", audio: "ちょうれい", keepKanji: true },
    { category: "Kantor & Kerja SSW", jp: "予定表[よていひょう]", romaji: "yoteihyou", id: "Papan jadwal kegiatan", audio: "よていひょう", keepKanji: true },
    { category: "Kantor & Kerja SSW", jp: "安全靴[あんぜんぐつ]", romaji: "anzengutsu", id: "Sepatu pelindung kerja", audio: "あんぜんぐつ", keepKanji: true },

    // Kategori 5: Rumah & Alat (9)
    { category: "Rumah & Alat", jp: "運転[うんてん]", romaji: "unten", id: "Jalankan / nyalakan alat", audio: "うんてん", keepKanji: true },
    { category: "Rumah & Alat", jp: "停止[ていし]", romaji: "teishi", id: "Hentikan / matikan alat", audio: "ていし", keepKanji: true },
    { category: "Rumah & Alat", jp: "冷房[れいぼう]", romaji: "reibou", id: "Pendingin ruangan (AC sejuk)", audio: "れいぼう", keepKanji: true },
    { category: "Rumah & Alat", jp: "暖房[だんぼう]", romaji: "danbou", id: "Pemanas ruangan", audio: "だんぼう", keepKanji: true },
    { category: "Rumah & Alat", jp: "除湿[じょしつ]", romaji: "joshitsu", id: "Mode pengurang kelembapan", audio: "じょしつ", keepKanji: true },
    { category: "Rumah & Alat", jp: "洗濯[せんたく]", romaji: "sentaku", id: "Cuci / mode pencucian", audio: "せんたく", keepKanji: true },
    { category: "Rumah & Alat", jp: "脱水[だっすい]", romaji: "dassui", id: "Peras / pengering putar", audio: "だっすい", keepKanji: true },
    { category: "Rumah & Alat", jp: "燃[も]えるゴミ", romaji: "moeru gomi", id: "Sampah yang bisa dibakar", audio: "もえるごみ", keepKanji: true },
    { category: "Rumah & Alat", jp: "燃[も]えないゴミ", romaji: "moenai gomi", id: "Sampah yang tidak bisa dibakar", audio: "もえないごみ", keepKanji: true },

    // Kategori 6: Fasilitas & Darurat (9)
    { category: "Fasilitas & Darurat", jp: "非常口[ひじょうぐち]", romaji: "hijouguchi", id: "Pintu keluar darurat", audio: "ひじょうぐち", keepKanji: true },
    { category: "Fasilitas & Darurat", jp: "化粧室[けしょうしつ]", romaji: "keshoushitsu", id: "Toilet / ruang rias", audio: "けしょうしつ", keepKanji: true },
    { category: "Fasilitas & Darurat", jp: "案内所[あんないじょ]", romaji: "annaijo", id: "Pusat informasi", audio: "あんないじょ", keepKanji: true },
    { category: "Fasilitas & Darurat", jp: "駐車場[ちゅうしゃじょう]", romaji: "chuushajou", id: "Tempat parkir kendaraan", audio: "ちゅうしゃじょう", keepKanji: true },
    { category: "Fasilitas & Darurat", jp: "禁煙[きんえん]", romaji: "kin'en", id: "Dilarang merokok", audio: "きんえん", keepKanji: true },
    { category: "Fasilitas & Darurat", jp: "押[お]す", romaji: "osu", id: "Dorong (tanda pada pintu)", audio: "おす", keepKanji: true },
    { category: "Fasilitas & Darurat", jp: "引[ひ]く", romaji: "hiku", id: "Tarik (tanda pada pintu)", audio: "ひく", keepKanji: true },
    { category: "Fasilitas & Darurat", jp: "立入禁止[たちいりきんし]", romaji: "tachiiri kinshi", id: "Area dilarang masuk", audio: "たちいりきんし", keepKanji: true },
    { category: "Fasilitas & Darurat", jp: "無料[むりょう]", romaji: "muryou", id: "Gratis / tanpa biaya", audio: "むりょう", keepKanji: true }
  ];

  const miniTasks = [
    {
      id: "form",
      bab: "Bab 3",
      title: "Isi Formulir もうしこみしょ",
      desc: "Latihan melengkapi data diri dasar dalam formulir pendaftaran kursus atau komunitas di Jepang.",
      fields: [
        {
          key: "name",
          label: "なまえ (Nama panggilan dengan katakana)",
          type: "text",
          placeholder: "contoh: リザ / アディ",
          defaultValue: "アディ"
        },
        {
          key: "country",
          label: "くに (Asal negara)",
          type: "text",
          placeholder: "contoh: インドネシア",
          defaultValue: "インドネシア"
        },
        {
          key: "city",
          label: "すんでいるところ (Kota tinggal di Jepang)",
          type: "text",
          placeholder: "contoh: おおさか",
          defaultValue: "おおさか"
        },
        {
          key: "birthday",
          label: "たんじょうび (Tanggal lahir)",
          type: "text",
          placeholder: "contoh: 5がつ 12にち",
          defaultValue: "5がつ 12にち"
        }
      ]
    },
    {
      id: "invite_reply",
      bab: "Bab 12",
      title: "Balas Chat Undangan",
      desc: "Simulasi menjawab ajakan teman kerja atau komunitas dengan sopan, baik saat menerima maupun menolak.",
      fields: [
        {
          key: "event",
          label: "Acara yang diajak",
          type: "select",
          defaultValue: "dinner",
          options: [
            { value: "dinner", jp: "ばんごはん", romaji: "bangohan", id: "makan malam" },
            { value: "movie", jp: "えいが", romaji: "eiga", id: "nonton film" },
            { value: "bbq", jp: "バーベキュー", romaji: "baabekyuu", id: "barbeku" },
            { value: "festival", jp: "おまつり", romaji: "omatsuri", id: "festival daerah" }
          ]
        },
        {
          key: "decision",
          label: "Jawaban kamu",
          type: "select",
          defaultValue: "yes",
          options: [
            { value: "yes", jp: "いいですね！いきます。", romaji: "Ii desu ne! Ikimasu.", id: "Boleh! Saya ikut." },
            { value: "maybe", jp: "ちょっと まって ください。スケジュールを みます。", romaji: "Chotto matte kudasai. Sukejuuru o mimasu.", id: "Tunggu sebentar, saya cek jadwal." },
            { value: "no", jp: "すみません、そのひは ちょっと……", romaji: "Sumimasen, sono hi wa chotto...", id: "Maaf, hari itu agak sulit..." }
          ]
        },
        {
          key: "reason",
          label: "Alasan singkat (jika menolak atau menunda)",
          type: "select",
          defaultValue: "work",
          options: [
            { value: "none", jp: "たのしみに しています。", romaji: "Tanoshimi ni shite imasu.", id: "Saya sangat menantikannya." },
            { value: "work", jp: "しごとが あります。", romaji: "Shigoto ga arimasu.", id: "Ada jadwal kerja." },
            { value: "plan", jp: "ようじが あります。", romaji: "Youji ga arimasu.", id: "Ada urusan lain." },
            { value: "tired", jp: "ちょっと つかれて います。", romaji: "Chotto tsukarete imasu.", id: "Saya agak lelah." }
          ]
        }
      ]
    },
    {
      id: "konbini_pay",
      bab: "Bab 6 & 16",
      title: "Simulasi Kasir Konbini/Fast Food",
      desc: "Berlatih menjawab 4 pertanyaan paling sering muncul dari kasir minimarket atau kedai cepat saji di Jepang.",
      fields: [
        {
          key: "dining",
          label: "Makan di tempat atau bungkus?",
          type: "select",
          defaultValue: "takeaway",
          options: [
            { value: "takeaway", jp: "もちかえりで おねがいします。", romaji: "Mochikaeri de onegaishimasu.", id: "Bungkus / bawa pulang." },
            { value: "dinein", jp: "てんないで たべます。", romaji: "Tennai de tabemasu.", id: "Makan di tempat." }
          ]
        },
        {
          key: "warm",
          label: "Perlu dihangatkan dengan microwave?",
          type: "select",
          defaultValue: "yes_warm",
          options: [
            { value: "yes_warm", jp: "はい、あたためて ください。", romaji: "Hai, atatamete kudasai.", id: "Ya, tolong hangatkan." },
            { value: "no_warm", jp: "いいえ、だいじょうぶです。", romaji: "Iie, daijoubu desu.", id: "Tidak usah, terima kasih." }
          ]
        },
        {
          key: "bag",
          label: "Perlu kantong plastik berbayar?",
          type: "select",
          defaultValue: "no_bag",
          options: [
            { value: "no_bag", jp: "いいえ、ふくろは いりません。", romaji: "Iie, fukuro wa irimasen.", id: "Tidak perlu kantong." },
            { value: "yes_bag", jp: "はい、いちまい おねがいします。", romaji: "Hai, ichimai onegaishimasu.", id: "Ya, satu lembar tolong." }
          ]
        },
        {
          key: "payment",
          label: "Cara pembayaran",
          type: "select",
          defaultValue: "ic",
          options: [
            { value: "cash", jp: "げんきんで おねがいします。", romaji: "Genkin de onegaishimasu.", id: "Bayar tunai." },
            { value: "ic", jp: "ICカードで おねがいします。", romaji: "Ai-shii kaado de onegaishimasu.", id: "Bayar pakai kartu transportasi." },
            { value: "card", jp: "カードで おねがいします。", romaji: "Kaado de onegaishimasu.", id: "Bayar pakai kartu kredit/debit." },
            { value: "qr", jp: "バーコードで おねがいします。", romaji: "Baakoodo de onegaishimasu.", id: "Bayar pakai kode QR." }
          ]
        }
      ]
    },
    {
      id: "ssw_confirm",
      bab: "Bab 10",
      title: "Konfirmasi Instruksi Kerja SSW",
      desc: "Latihan mengulang kembali perintah atasan (tindakan, jumlah, dan lokasi) agar tidak salah saat bekerja.",
      fields: [
        {
          key: "action",
          label: "Tindakan yang diminta",
          type: "select",
          defaultValue: "bring",
          options: [
            { value: "bring", jp: "もって いきます。", romaji: "Motte ikimasu.", id: "mengantar / membawa" },
            { value: "copy", jp: "コピーを します。", romaji: "Kopii o shimasu.", id: "memfotokopi" },
            { value: "clean", jp: "そうじを します。", romaji: "Souji o shimasu.", id: "membersihkan" },
            { value: "check", jp: "チェックを します。", romaji: "Chekku o shimasu.", id: "mengecek" }
          ]
        },
        {
          key: "count",
          label: "Jumlah yang harus dikerjakan",
          type: "select",
          defaultValue: "5",
          options: [
            { value: "1", jp: "1こ / ひとつ", romaji: "ikko / hitotsu", id: "1 buah / set" },
            { value: "3", jp: "3こ / みっつ", romaji: "sanko / mittsu", id: "3 buah / set" },
            { value: "5", jp: "5こ / いつつ", romaji: "goko / itsutsu", id: "5 buah / set" },
            { value: "10", jp: "10こ / とお", romaji: "jukko / too", id: "10 buah / set" }
          ]
        },
        {
          key: "place",
          label: "Lokasi tujuan",
          type: "select",
          defaultValue: "meeting",
          options: [
            { value: "meeting", jp: "かいぎしつ", romaji: "kaigishitsu", id: "ruang rapat" },
            { value: "office", jp: "じむしょ", romaji: "jimusho", id: "kantor administrasi" },
            { value: "cafeteria", jp: "しょくどう", romaji: "shokudou", id: "kantin" },
            { value: "reception", jp: "うけつけ", romaji: "uketsuke", id: "meja resepsionis" }
          ]
        }
      ]
    }
  ];

  root.MNN_IRODORI_A1_POCKET = {
    emergencyPhrases,
    numbersAndCounters,
    signboardGlossary,
    miniTasks
  };
})(window);
