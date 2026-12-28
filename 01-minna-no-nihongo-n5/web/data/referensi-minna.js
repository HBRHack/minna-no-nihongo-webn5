/* REFERENSI PENTING MINNA NO NIHONGO I (参考語彙と情報 / Sankou Goi & Lampiran I–V)
 * 21 Kategori Referensi Lengkap (Bab 1–25) + 210 Soal Kuis Interaktif (10 soal per kategori, tanpa timer!)
 */
window.MNN_REFERENCES = [
  // ==================== 1. WARNA & RASA ====================
  {
    id: "warna",
    icon: "🎨",
    title: "Warna & Rasa (色と味)",
    refSource: "Ref. Bab 8 & Lampiran Minna",
    summary: "13 warna lengkap (termasuk aturan 6 warna KS-い vs warna pakai の) + 5 rasa makanan.",
    tip: "Hanya 6 warna yang bisa menjadi Kata Sifat-い: あかい, しろい, くろい, あおい, きいろい, ちゃいろい. Warna lain (みどり, ピンク, オレンジ, むらさき, グレー) adalah Kata Benda sehingga di depan benda wajib memakai の (contoh: みどりの かばん)!",
    groups: [
      {
        name: "6 Warna yang Punya Bentuk Kata Sifat-い",
        isColor: true,
        items: [
          { jp: "あか / あかい", kanji: "赤 / 赤い", romaji: "aka / akai", arti: "merah", hex: "#d63b30" },
          { jp: "しろ / しろい", kanji: "白 / 白い", romaji: "shiro / shiroi", arti: "putih", hex: "#f4f4f0" },
          { jp: "くろ / くろい", kanji: "黒 / 黒い", romaji: "kuro / kuroi", arti: "hitam", hex: "#1f2228" },
          { jp: "あお / あおい", kanji: "青 / 青い", romaji: "ao / aoi", arti: "biru", hex: "#2563c9" },
          { jp: "きいろ / きいろい", kanji: "黄色 / 黄色い", romaji: "kiiro / kiiroi", arti: "kuning", hex: "#eab308" },
          { jp: "ちゃいろ / ちゃいろい", kanji: "茶色 / 茶色い", romaji: "chairo / chairoi", arti: "cokelat", hex: "#8b5a2b" }
        ]
      },
      {
        name: "Warna Kata Benda (Di Depan Benda Wajib Pakai の!)",
        isColor: true,
        items: [
          { jp: "みどり（の～）", kanji: "緑", romaji: "midori", arti: "hijau (contoh: みどりの シャツ)", hex: "#2d9a57" },
          { jp: "むらさき（の～）", kanji: "紫", romaji: "murasaki", arti: "ungu", hex: "#7c3aed" },
          { jp: "ピンク（の～）", kanji: "ピンク", romaji: "pinku", arti: "merah muda / pink", hex: "#ec6fa5" },
          { jp: "オレンジ（の～）", kanji: "オレンジ", romaji: "orenji", arti: "oranye / jingga", hex: "#f07b22" },
          { jp: "はいいろ / グレー", kanji: "灰色", romaji: "haiiro / guree", arti: "abu-abu", hex: "#7b828d" },
          { jp: "みずいろ", kanji: "水色", romaji: "mizuiro", arti: "biru muda (warna air)", hex: "#54b8e8" },
          { jp: "きんいろ / ぎんいろ", kanji: "金色 / 銀色", romaji: "kiniro / giniro", arti: "warna emas / warna perak", hex: "#d4af37" }
        ]
      },
      {
        name: "5 Rasa Makanan (味 / あじ — Semua KS-い)",
        items: [
          { jp: "あまい", kanji: "甘い", romaji: "amai", arti: "manis" },
          { jp: "からい", kanji: "辛い", romaji: "karai", arti: "pedas" },
          { jp: "しょっぱい", kanji: "塩っぱい", romaji: "shoppai", arti: "asin" },
          { jp: "すっぱい", kanji: "酸っぱい", romaji: "suppai", arti: "asam / kecut" },
          { jp: "にがい", kanji: "苦い", romaji: "nigai", arti: "pahit" }
        ]
      }
    ],
    questions: [
      { id: "rw_1", type: "mcq", badge: "Warna · Aturan の", prompt: "Bagaimana cara mengatakan 「tas berwarna hijau (みどり)」 yang BENAR?", promptRomaji: "midori + kaban", sub: "みどり termasuk Kata Benda warna, bukan KS-い!", options: [{ jp: "みどりい かばん", romaji: "midorii kaban" }, { jp: "みどりの かばん", romaji: "midori no kaban" }, { jp: "みどりな かばん", romaji: "midori na kaban" }, { jp: "みどり かばん", romaji: "midori kaban" }], answer: 1, explain: "BENAR: みどりの かばん (hanya 6 warna dasar yang bisa jadi KS-い; みどり wajib pakai の!)." },
      { id: "rw_2", type: "mcq", badge: "Warna · Kosakata", prompt: "Pasangan arti untuk 「ちゃいろ」 dan 「むらさき」 adalah...", promptRomaji: "chairo & murasaki", sub: "Ingat: ちゃ (teh) + いろ (warna)!", options: [{ jp: "kuning & abu-abu", romaji: "" }, { jp: "cokelat & ungu", romaji: "" }, { jp: "hijau & biru muda", romaji: "" }, { jp: "merah muda & emas", romaji: "" }], answer: 1, explain: "BENAR: ちゃいろ = cokelat, むらさき = ungu!" },
      { id: "rw_3", type: "mcq", badge: "Warna · KS-い", prompt: "Manakah di antara warna berikut yang BISA berubah menjadi Kata Sifat-い?", promptRomaji: "Cek 6 warna dasar KS-い!", sub: "あかい・しろい・くろい・あおい・きいろい・ちゃいろい.", options: [{ jp: "みどり", romaji: "midori" }, { jp: "きいろ", romaji: "kiiro" }, { jp: "ピンク", romaji: "pinku" }, { jp: "むらさき", romaji: "murasaki" }], answer: 1, explain: "BENAR: きいろ → きいろい (kuning) bisa jadi KS-い!" },
      { id: "rw_4", type: "mcq", badge: "Warna · Kosakata", prompt: "「はいいろ」 (灰色) dan 「みずいろ」 (水色) artinya...", promptRomaji: "haiiro & mizuiro", sub: "はい = abu, みず = air.", options: [{ jp: "emas & perak", romaji: "" }, { jp: "abu-abu & biru muda", romaji: "" }, { jp: "hitam & putih", romaji: "" }, { jp: "ungu & hijau", romaji: "" }], answer: 1, explain: "BENAR: はいいろ = abu-abu, みずいろ = biru muda!" },
      { id: "rw_5", type: "mcq", badge: "Rasa · Kosakata", prompt: "「この コーヒーは （　　　） です。」 (Kopi ini PAHIT.)", promptRomaji: "Pahit = ?", sub: "5 rasa makanan dasar.", options: [{ jp: "あまい", romaji: "amai" }, { jp: "からい", romaji: "karai" }, { jp: "にがい", romaji: "nigai" }, { jp: "すっぱい", romaji: "suppai" }], answer: 2, explain: "BENAR: にがい = pahit!" },
      { id: "rw_6", type: "mcq", badge: "Rasa · Kosakata", prompt: "「レモンは （　　　　） です。」 (Lemon itu ASAM/KECUT.)", promptRomaji: "Asam = ?", sub: "Bedakan しょっぱい (asin) vs すっぱい (asam)!", options: [{ jp: "しょっぱい", romaji: "shoppai" }, { jp: "すっぱい", romaji: "suppai" }, { jp: "にがい", romaji: "nigai" }, { jp: "あまい", romaji: "amai" }], answer: 1, explain: "BENAR: すっぱい = asam, しょっぱい = asin!" },
      { id: "rw_7", type: "mcq", badge: "Rasa · Kosakata", prompt: "「この スープは しおが おおいですから、（　　　　　）。」 (Karena banyak garam, ASIN.)", promptRomaji: "Asin = ?", sub: "しお = garam.", options: [{ jp: "しょっぱいです", romaji: "shoppai desu" }, { jp: "すっぱいです", romaji: "suppai desu" }, { jp: "あまいです", romaji: "amai desu" }, { jp: "にがいです", romaji: "nigai desu" }], answer: 0, explain: "BENAR: しょっぱい = asin!" },
      { id: "rw_8", type: "mcq", badge: "Warna · Emas/Perak", prompt: "「Warna emas」 dan 「warna perak」 dalam bahasa Jepang adalah...", promptRomaji: "きん (emas) / ぎん (perak)", sub: "Perhatikan tenten (゛)!", options: [{ jp: "ぎんいろ ・ きんいろ", romaji: "giniro · kiniro" }, { jp: "きんいろ ・ ぎんいろ", romaji: "kiniro · giniro" }, { jp: "きいろ ・ ぎんいろ", romaji: "kiiro · giniro" }, { jp: "ちゃいろ ・ はいいろ", romaji: "chairo · haiiro" }], answer: 1, explain: "BENAR: きんいろ = emas, ぎんいろ = perak!" },
      { id: "rw_9", type: "mcq", badge: "Warna · Kalimat", prompt: "「Kemeja berwarna merah muda (ピンク)」 dalam bahasa Jepang:", promptRomaji: "pinku + shatsu", sub: "ピンク adalah kata serapan (Kata Benda).", options: [{ jp: "ピンクい シャツ", romaji: "pinkui shatsu" }, { jp: "ピンクの シャツ", romaji: "pinku no shatsu" }, { jp: "ピンクな シャツ", romaji: "pinku na shatsu" }, { jp: "ピンク シャツ", romaji: "pinku shatsu" }], answer: 1, explain: "BENAR: ピンクの シャツ!" },
      { id: "rw_10", type: "input", badge: "Ketik · Warna", prompt: "Ketik bahasa Jepang untuk warna 「HIJAU」!", promptRomaji: "Hijau = ?", sub: "Ketik Hiragana atau Romaji.", placeholder: "Ketik jawaban…", accepted: ["みどり", "midori"], displayAnswer: "みどり (midori)", explain: "BENAR: みどり (hijau)!" }
    ]
  },

  // ==================== 2. ANGKA & SATUAN HITUNG (助数詞) ====================
  {
    id: "angka",
    icon: "🔢",
    title: "Angka Besar & Satuan Hitung (数・助数詞)",
    refSource: "Lampiran I & II Minna no Nihongo I",
    summary: "Konverter angka interaktif 0–99.999 + tabel satuan hitung wajib N5 (ほん・ひき・はい・さつ・こ).",
    tip: "Ingat pola perubahan bunyi 1–3–6–8–10 pada satuan berawalan 'h' (ほん・ひき・はい): 1/6/8/10 sering jadi っぽん/っぴき/っぱい, sedangkan 3 jadi ぼん/びき/ばい!",
    interactiveWidget: "number_converter",
    groups: [
      {
        name: "Angka Dasar & Pengecualian Besar",
        items: [
          { jp: "ゼロ / れい", kanji: "零", romaji: "zero / rei", arti: "0 (nol)" },
          { jp: "いち・に・さん・よん（し）・ご", kanji: "一〜五", romaji: "ichi, ni, san, yon(shi), go", arti: "1, 2, 3, 4, 5" },
          { jp: "ろく・なな（しち）・はち・きゅう（く）・じゅう", kanji: "六〜十", romaji: "roku, nana(shichi), hachi, kyuu(ku), juu", arti: "6, 7, 8, 9, 10" },
          { jp: "ひゃく / さんびゃく / ろっぴゃく / はっぴゃく", kanji: "百 / 300 / 600 / 800", romaji: "hyaku / sanbyaku / roppyaku / happyaku", arti: "100 / 300 / 600 / 800 (pengecualian!)" },
          { jp: "せん / さんぜん / はっせん", kanji: "千 / 3000 / 8000", romaji: "sen / sanzen / hassen", arti: "1.000 / 3.000 / 8.000 (pengecualian!)" },
          { jp: "いちまん / じゅうまん / ひゃくまん / いちおく", kanji: "一万 / 十万 / 百万 / 一億", romaji: "ichiman / juuman / hyakuman / ichioku", arti: "10.000 / 100.000 / 1.000.000 / 100.000.000" }
        ]
      },
      {
        name: "Satuan Hitung Wajib Lampiran Minna no Nihongo (助数詞)",
        items: [
          { jp: "～ほん (benda panjang: pulpen, payung, botol)", kanji: "～本", romaji: "1:いっぽん, 3:さんぼん, 6:ろっぽん, 8:はっぽん, 10:じゅっぽん", arti: "batang / buah (tanya: なんぼん)" },
          { jp: "～ひき (hewan kecil: kucing, anjing, ikan)", kanji: "～匹", romaji: "1:いっぴき, 3:さんびき, 6:ろっぴき, 8:はっぴき, 10:じゅっぴき", arti: "ekor (tanya: なんびき)" },
          { jp: "～はい (gelas/mangkuk berisi minuman/nasi)", kanji: "～杯", romaji: "1:いっぱい, 3:さんばい, 6:ろっぱい, 8:はっぱい, 10:じゅっぱい", arti: "gelas / cangkir / mangkuk (tanya: なんばい)" },
          { jp: "～さつ (buku, majalah, kamus, buku tulis)", kanji: "～冊", romaji: "1:いっさつ, 8:はっさつ, 10:じゅっさつ", arti: "jilid / buah buku (tanya: なんさつ)" },
          { jp: "～こ (benda kecil bulat/kotak: apel, telur, permen)", kanji: "～個", romaji: "1:いっこ, 6:ろっこ, 8:はっこ, 10:じゅっこ", arti: "buah / butir (tanya: なんこ)" },
          { jp: "～そく (sepasang sepatu / kaus kaki)", kanji: "～足", romaji: "1:いっそく, 3:さんぞく, 8:はっそく, 10:じゅっそく", arti: "pasang (tanya: なんぞく)" },
          { jp: "～けん (rumah / toko / gedung kecil)", kanji: "～軒", romaji: "1:いっけん, 3:さんげん, 6:ろっけん, 10:じゅっけん", arti: "unit bangunan (tanya: なんげん)" }
        ]
      },
      {
        name: "Satuan Hitung Dasar Wajib (～つ・～にん・～だい・～まい・～かい・～さい・～ふん)",
        items: [
          { jp: "～つ (benda umum 1–10)", kanji: "一つ〜十", romaji: "hitotsu, futatsu, mittsu, yottsu, itsutsu, muttsu, nanatsu, yattsu, kokonotsu, too", arti: "buah (tanya: いくつ · 11 ke atas pakai angka biasa)" },
          { jp: "～にん (jumlah orang)", kanji: "～人", romaji: "1:ひとり, 2:ふたり, 3:さんにん, 4:よにん, 7:しちにん/ななにん", arti: "orang (waspadai 1, 2, & 4! · tanya: なんにん)" },
          { jp: "～だい (mesin & kendaraan)", kanji: "～台", romaji: "ichidai, nidai, sandai, yondai, ...", arti: "unit (mobil, sepeda, TV, laptop · tanya: なんだい)" },
          { jp: "～まい (benda tipis & datar)", kanji: "～枚", romaji: "ichimai, nimai, sanmai, yonmai, ...", arti: "lembar / helai (kertas, prangko, kemeja, piring · tanya: なんまい)" },
          { jp: "～かい (lantai gedung & frekuensi)", kanji: "～階 / ～回", romaji: "1:いっかい, 3:さんがい (lantai) / さんかい (kali), 6:ろっかい, 8:はっかい, 10:じゅっかい", arti: "lantai / kali (tanya: なんがい / なんかい)" },
          { jp: "～さい (umur / usia)", kanji: "～歳", romaji: "1:いっさい, 8:はっさい, 10:じゅっさい, 20:はたち (khusus!)", arti: "tahun usia (tanya: なんさい / おいくつ)" },
          { jp: "～ふん / ～ぷん (menit)", kanji: "～分", romaji: "1:いっぷん, 3:さんぷん, 4:よんぷん, 6:ろっぷん, 8:はっぷん, 10:じゅっぷん", arti: "menit (tanya: なんぷん)" }
        ]
      }
    ],
    questions: [
      { id: "ra_1", type: "mcq", badge: "Satuan · ～ほん", prompt: "「3 batang pulpen」 dan 「1 batang payung」 memakai satuan ～ほん. Bacaan yang BENAR:", promptRomaji: "3本 & 1本 = ?", sub: "1 → いっぽん, 3 → さんぼん!", options: [{ jp: "さんほん ・ いちほん", romaji: "sanhon · ichihon" }, { jp: "さんぼん ・ いっぽん", romaji: "sanbon · ippon" }, { jp: "さんぽん ・ いっぼん", romaji: "sanpon · ibbon" }, { jp: "みっつ ・ ひとつ", romaji: "mittsu · hitotsu" }], answer: 1, explain: "BENAR: 3本 = さんぼん, 1本 = いっぽん!" },
      { id: "ra_2", type: "mcq", badge: "Satuan · ～ひき", prompt: "「Ada 1 ekor kucing dan 3 ekor anjing」 memakai satuan ～ひき:", promptRomaji: "1匹 & 3匹 = ?", sub: "Sama polanya dengan ～ほん!", options: [{ jp: "いちひき ・ さんひき", romaji: "ichihiki · sanhiki" }, { jp: "いっぴき ・ さんびき", romaji: "ippiki · sanbiki" }, { jp: "いっびき ・ さんぴき", romaji: "ibbiki · sanpiki" }, { jp: "いっこ ・ さんこ", romaji: "ikko · sanko" }], answer: 1, explain: "BENAR: 1匹 = いっぴき, 3匹 = さんびき!" },
      { id: "ra_3", type: "mcq", badge: "Satuan · ～はい", prompt: "「Minta 1 cangkir kopi」: コーヒーを （　　　　） ください。", promptRomaji: "1杯 = ?", sub: "Satuan gelas/cangkir/mangkuk.", options: [{ jp: "いちはい", romaji: "ichihai" }, { jp: "いっぱい", romaji: "ippai" }, { jp: "いっばい", romaji: "ibbai" }, { jp: "いっぽん", romaji: "ippon" }], answer: 1, explain: "BENAR: いっぱい (1 cangkir/gelas)!" },
      { id: "ra_4", type: "mcq", badge: "Satuan · ～さつ", prompt: "Buku, kamus, dan majalah dihitung menggunakan satuan...", promptRomaji: "ほんを 2[?] かいました", sub: "1 buku = いっさつ.", options: [{ jp: "～まい", romaji: "~mai" }, { jp: "～さつ", romaji: "~satsu" }, { jp: "～ほん", romaji: "~hon" }, { jp: "～だい", romaji: "~dai" }], answer: 1, explain: "BENAR: ～さつ (buku/majalah/kamus)!" },
      { id: "ra_5", type: "mcq", badge: "Satuan · ～そく", prompt: "「1 pasang sepatu (くつ)」 menggunakan satuan...", promptRomaji: "くつを 1[?] かいました", sub: "Sepasang sepatu / kaus kaki.", options: [{ jp: "いっそく", romaji: "issoku" }, { jp: "いっさつ", romaji: "issatsu" }, { jp: "いっぽん", romaji: "ippon" }, { jp: "いっぴき", romaji: "ippiki" }], answer: 0, explain: "BENAR: いっそく (1 pasang sepatu)!" },
      { id: "ra_6", type: "mcq", badge: "Angka Besar", prompt: "Angka 「100,000」 (seratus ribu) dalam bahasa Jepang adalah...", promptRomaji: "10 × 10.000 (まん)!", sub: "Kelompokkan 4 angka nol di belakang!", options: [{ jp: "ひゃくせん", romaji: "hyakusen" }, { jp: "じゅうまん", romaji: "juuman" }, { jp: "いちまん", romaji: "ichiman" }, { jp: "ひゃくまん", romaji: "hyakuman" }], answer: 1, explain: "BENAR: 100.000 = じゅうまん (10 × 10.000)!" },
      { id: "ra_7", type: "mcq", badge: "Angka Besar", prompt: "Angka 「1,000,000」 (satu juta) dalam bahasa Jepang adalah...", promptRomaji: "100 × 10.000 (まん)!", sub: "Potong 4 nol dari belakang → sisa 100!", options: [{ jp: "いちおく", romaji: "ichioku" }, { jp: "ひゃくまん", romaji: "hyakuman" }, { jp: "じゅうまん", romaji: "juuman" }, { jp: "せんまん", romaji: "senman" }], answer: 1, explain: "BENAR: 1.000.000 = ひゃくまん (100 × 10.000)!" },
      { id: "ra_8", type: "mcq", badge: "Angka Pengecualian", prompt: "Bagaimana bacaan yang BENAR untuk 「8,600」?", promptRomaji: "8.000 + 600", sub: "Dua-duanya pengecualian!", options: [{ jp: "はちせん ろくひゃく", romaji: "hachisen rokuhyaku" }, { jp: "はっせん ろっぴゃく", romaji: "hassen roppyaku" }, { jp: "はっせん ろくぴゃく", romaji: "hassen rokupyaku" }, { jp: "はちぜん ろっぴゃく", romaji: "hachizen roppyaku" }], answer: 1, explain: "BENAR: はっせん ろっぴゃく!" },
      { id: "ra_9", type: "mcq", badge: "Satuan · ～こ", prompt: "「6 buah permen / apel kecil」 dengan satuan ～こ dibaca...", promptRomaji: "6個 = ?", sub: "1=いっこ, 6=ろっこ, 8=はっこ, 10=じゅっこ.", options: [{ jp: "ろくこ", romaji: "rokuko" }, { jp: "ろっこ", romaji: "rokko" }, { jp: "むっこ", romaji: "mukko" }, { jp: "ろっぽ", romaji: "roppo" }], answer: 1, explain: "BENAR: 6個 = ろっこ!" },
      { id: "ra_10", type: "input", badge: "Ketik · 100 Juta", prompt: "Ketik bacaan bahasa Jepang untuk 「100,000,000」 (100 juta — Bab 25)!", promptRomaji: "1億 = ?", sub: "Ketik Hiragana atau Romaji.", placeholder: "Ketik jawaban…", accepted: ["いちおく", "ichioku"], displayAnswer: "いちおく (ichioku)", explain: "BENAR: いちおく (100 juta)!" }
    ]
  },

  // ==================== 3. KALENDER, TANGGAL 1–31, & WAKTU ====================
  {
    id: "tanggal",
    icon: "📅",
    title: "Kalender Lengkap: Tanggal 1–31, Bulan, Hari, & Jam",
    refSource: "Lampiran III Minna no Nihongo I",
    summary: "Kalender klik-interaktif Tanggal 1–31 + tabel 12 bulan, 7 hari, dan bacaan jam/menit.",
    tip: "Semua tanggal 1–10 punya bacaan khusus, ditambah 14 (じゅうよっか), 20 (はつか), dan 24 (にじゅうよっか). Semua tanggal lainnya tinggal Angka + にち!",
    interactiveWidget: "date_picker",
    groups: [
      {
        name: "12 Bulan (～がつ) — Waspadai 4, 7, 9!",
        items: [
          { jp: "1がつ / 2がつ / 3がつ", kanji: "1月・2月・3月", romaji: "ichigatsu / nigatsu / sangatsu", arti: "Januari / Februari / Maret" },
          { jp: "4がつ (しがつ!) / 5がつ / 6がつ", kanji: "4月・5月・6月", romaji: "SHIGATSU / gogatsu / rokugatsu", arti: "April (khusus!) / Mei / Juni" },
          { jp: "7がつ (しちがつ!) / 8がつ / 9がつ (くがつ!)", kanji: "7月・8月・9月", romaji: "SHICHIGATSU / hachigatsu / KUGATSU", arti: "Juli (khusus!) / Agustus / September (khusus!)" },
          { jp: "10がつ / 11がつ / 12がつ", kanji: "10月・11月・12月", romaji: "juugatsu / juuichigatsu / juunigatsu", arti: "Oktober / November / Desember" }
        ]
      },
      {
        name: "7 Hari dalam Seminggu (～ようび) & Makna Kanjinya",
        items: [
          { jp: "げつようび / かようび / すいようび", kanji: "月・火・水曜日", romaji: "getsuyoubi / kayoubi / suiyoubi", arti: "Senin (Bulan) / Selasa (Api) / Rabu (Air)" },
          { jp: "もくようび / きんようび / どようび / にちようび", kanji: "木・金・土・日曜日", romaji: "mokuyoubi / kinyoubi / doyoubi / nichiyoubi", arti: "Kamis (Pohon) / Jumat (Emas) / Sabtu (Tanah) / Minggu (Matahari)" }
        ]
      },
      {
        name: "Kata Waktu Relatif (Hari, Minggu, Bulan, Tahun)",
        items: [
          { jp: "おととい / きのう / きょう / あした / あさって", kanji: "一昨日・昨日・今日・明日・明後日", romaji: "ototoi / kinou / kyou / ashita / asatte", arti: "kemarin lusa / kemarin / hari ini / besok / lusa" },
          { jp: "せんせんしゅう / せんしゅう / こんしゅう / らいしゅう / さらいしゅう", kanji: "先々週〜再来週", romaji: "sensenshuu / senshuu / konshuu / raishuu / saraishuu", arti: "2 minggu lalu / minggu lalu / minggu ini / minggu depan / 2 minggu lagi" },
          { jp: "せんせんげつ / せんげつ / こんげつ / らいげつ / さらいげつ", kanji: "先々月〜再来月", romaji: "sensengetsu / sengetsu / kongetsu / raigetsu / saraigetsu", arti: "2 bulan lalu / bulan lalu / bulan ini / bulan depan / 2 bulan lagi" },
          { jp: "おととし / きょねん / ことし / らいねん / さらいねん", kanji: "一昨年・去年・今年・来年・再来年", romaji: "ototoshi / kyonen / kotoshi / rainen / sarainen", arti: "2 tahun lalu / tahun lalu / tahun ini / tahun depan / 2 tahun lagi" }
        ]
      },
      {
        name: "Jam, Menit, & Durasi Waktu (～じ・～ふん・～じかん・～かげつ)",
        items: [
          { jp: "4じ (よじ!) / 7じ (しちじ!) / 9じ (くじ!)", kanji: "4時・7時・9時", romaji: "YOJI / SHICHIJI / KUJI", arti: "jam 4 / jam 7 / jam 9 (pengecualian wajib!)" },
          { jp: "ごぜん / ごご / ～じはん / ～じまえ / ～じすぎ", kanji: "午前・午後・半", romaji: "gozen / gogo / ~jihan / ~jimae / ~jisugi", arti: "AM (pagi) / PM (siang–malam) / lewat 30 mnt / sebelum jam / lewat jam" },
          { jp: "～じかん / ～しゅうかん / ～かげつ / ～ねんかん", kanji: "～時間・～週間・～か月・～年間", romaji: "~jikan / ~shuukan / ~kagetsu / ~nenkan", arti: "durasi jam / minggu / bulan (1: いっかげつ, 6: ろっかげつ) / tahun" }
        ]
      }
    ],
    questions: [
      { id: "rt_1", type: "mcq", badge: "Tanggal · 1–5", prompt: "Tanggal 「2日」 dan 「3日」 dibaca...", promptRomaji: "Tanggal 2 & 3", sub: "Tanggal 1–10 punya bacaan khusus.", options: [{ jp: "ににち ・ さんにち", romaji: "ninichi · sannichi" }, { jp: "ふつか ・ みっか", romaji: "futsuka · mikka" }, { jp: "むいか ・ なのか", romaji: "muika · nanoka" }, { jp: "よっか ・ いつか", romaji: "yokka · itsuka" }], answer: 1, explain: "BENAR: 2日 = ふつか, 3日 = みっか!" },
      { id: "rt_2", type: "mcq", badge: "Tanggal · 5 & 6", prompt: "Tanggal 「5日」 dan 「6日」 dibaca...", promptRomaji: "Tanggal 5 & 6", sub: "Tanggal 1–10 punya bacaan khusus.", options: [{ jp: "いつか ・ むいか", romaji: "itsuka · muika" }, { jp: "ごにち ・ ろくにち", romaji: "gonichi · rokunichi" }, { jp: "いつか ・ みっか", romaji: "itsuka · mikka" }, { jp: "なのか ・ ようか", romaji: "nanoka · youka" }], answer: 0, explain: "BENAR: 5日 = いつか, 6日 = むいか!" },
      { id: "rt_3", type: "mcq", badge: "Tanggal · 7 & 8", prompt: "Tanggal 「7日」 dan 「8日」 dibaca...", promptRomaji: "Tanggal 7 & 8", sub: "7日 dan 8日 punya bacaan khusus.", options: [{ jp: "しちにち ・ はちにち", romaji: "shichinichi · hachinichi" }, { jp: "なのか ・ ようか", romaji: "nanoka · youka" }, { jp: "なのか ・ よっか", romaji: "nanoka · yokka" }, { jp: "むいか ・ ここのか", romaji: "muika · kokonoka" }], answer: 1, explain: "BENAR: 7日 = なのか, 8日 = ようか!" },
      { id: "rt_4", type: "mcq", badge: "Tanggal · 14 & 24", prompt: "Tanggal 「14日」 dan 「24日」 dibaca...", promptRomaji: "Tanggal 14 & 24", sub: "Tanggal berakhiran 4 mengikuti pola khusus.", options: [{ jp: "じゅうよんにち ・ にじゅうよんにち", romaji: "juuyonnichi · nijuuyonnichi" }, { jp: "じゅうよっか ・ にじゅうよっか", romaji: "juuyokka · nijuuyokka" }, { jp: "じゅうようか ・ にじゅうようか", romaji: "juuyouka · nijuuyouka" }, { jp: "じゅうよっか ・ はつかよっか", romaji: "juuyokka · hatsukayokka" }], answer: 1, explain: "BENAR: じゅうよっか dan にじゅうよっか!" },
      { id: "rt_5", type: "mcq", badge: "Tanggal · 19 & 29", prompt: "Bagaimana bacaan tanggal 「19日」?", promptRomaji: "19日 = ?", sub: "Tanggal 19 dan 29 bukan pola biasa.", options: [{ jp: "じゅうここのか", romaji: "juukokonoka" }, { jp: "じゅうくにち", romaji: "juukunichi" }, { jp: "じゅうきゅうか", romaji: "juukyuuka" }, { jp: "じゅうここのにち", romaji: "juukokononichi" }], answer: 1, explain: "BENAR: 19日 = じゅうくにち, 29日 = にじゅうくにち!" },
      { id: "rt_6", type: "mcq", badge: "Bulan Khusus", prompt: "「Bulan Juli」 dan 「Bulan September」 dibaca...", promptRomaji: "7月 & 9月", sub: "Dua bulan pengecualian!", options: [{ jp: "なながつ ・ きゅうがつ", romaji: "nanagatsu · kyuugatsu" }, { jp: "しちがつ ・ くがつ", romaji: "shichigatsu · kugatsu" }, { jp: "しがつ ・ くがつ", romaji: "shigatsu · kugatsu" }, { jp: "しちがつ ・ きゅうがつ", romaji: "shichigatsu · kyuugatsu" }], answer: 1, explain: "BENAR: 7月 = しちがつ, 9月 = くがつ!" },
      { id: "rt_7", type: "mcq", badge: "Hari · Kanji", prompt: "「かようび (火曜日)」 dan 「どようび (土曜日)」 adalah hari...", promptRomaji: "kayoubi & doyoubi", sub: "Perhatikan kanji unsur alam pada nama hari.", options: [{ jp: "Senin & Minggu", romaji: "" }, { jp: "Selasa & Sabtu", romaji: "" }, { jp: "Rabu & Jumat", romaji: "" }, { jp: "Kamis & Sabtu", romaji: "" }], answer: 1, explain: "BENAR: かようび = Selasa, どようび = Sabtu!" },
      { id: "rt_8", type: "mcq", badge: "Jam & Menit", prompt: "Pukul 「04:08」 dibaca...", promptRomaji: "4時8分", sub: "Perhatikan bacaan khusus jam 4 dan menit 8.", options: [{ jp: "よんじ はちふん", romaji: "yonji hachifun" }, { jp: "よじ はっぷん", romaji: "yoji happun" }, { jp: "しじ はっぷん", romaji: "shiji happun" }, { jp: "よじ はちぷん", romaji: "yoji hachipun" }], answer: 1, explain: "BENAR: よじ はっぷん!" },
      { id: "rt_9", type: "mcq", badge: "Tanggal · 1日 vs 1日間", prompt: "Apa beda 「ついたち (1日)」 dengan 「いちにち (1日)」?", promptRomaji: "tsuitachi vs ichinichi", sub: "Pilih perbedaan makna yang tepat.", options: [{ jp: "ついたち = tanggal 1 · いちにち = selama 1 hari", romaji: "" }, { jp: "ついたち = selama 1 hari · いちにち = tanggal 1", romaji: "" }, { jp: "Keduanya sama saja", romaji: "" }, { jp: "ついたち = bulan 1 · いちにち = tanggal 1", romaji: "" }], answer: 0, explain: "BENAR: ついたち = tanggal 1, いちにち = durasi 1 hari penuh!" },
      { id: "rt_10", type: "input", badge: "Ketik · Tanggal 10", prompt: "Ketik bacaan bahasa Jepang untuk tanggal 「10日」 (tanggal 10)!", promptRomaji: "10日 = ?", sub: "Ketik Hiragana atau Romaji.", placeholder: "Ketik jawaban…", accepted: ["とおか", "tooka"], displayAnswer: "とおか (tooka)", explain: "BENAR: 10日 = とおか!" }
    ]
  },

  // ==================== 4. MAKANAN: DAGING, IKAN, SAYUR, BUAH, MENU ====================
  {
    id: "makanan",
    icon: "🍱",
    title: "Makanan: Daging, Ikan, Sayur, Buah, & Menu Jepang",
    refSource: "Reference Words Bab 6 & Bab 11 Minna no Nihongo I",
    summary: "Daftar resmi bahan makanan di buku Minna no Nihongo (ぎゅうにく, さけ, じゃがいも, いちご, てんぷら, dll.).",
    tip: "Nama daging sangat mudah dihafal: [Nama Hewan] + にく (肉)! うし/ぎゅう (sapi) → ぎゅうにく, ぶた (babi) → ぶたにく, とり (ayam) → とりにく!",
    groups: [
      {
        name: "Daging (にく / 肉) & Ikan/Seafood (さかな / 魚) — Ref. Bab 6",
        items: [
          { jp: "ぎゅうにく / ぶたにく / とりにく", kanji: "牛肉 / 豚肉 / 鶏肉", romaji: "gyuuniku / butaniku / toriniku", arti: "daging sapi / daging babi / daging ayam" },
          { jp: "ハム / ソーセージ", kanji: "ハム / ソーセージ", romaji: "hamu / sooseeji", arti: "ham / sosis" },
          { jp: "さけ / まぐろ / さば / あじ", kanji: "鮭 / 鮪 / 鯖 / 鯵", romaji: "sake / maguro / saba / aji", arti: "ikan salmon / tuna / makarel / kembung-horse mackerel" },
          { jp: "えび / かに / いか / たこ", kanji: "海老 / 蟹 / 烏賊 / 蛸", romaji: "ebi / kani / ika / tako", arti: "udang / kepiting / cumi-cumi / gurita" }
        ]
      },
      {
        name: "Sayuran (やさい / 野菜) — Ref. Bab 6",
        items: [
          { jp: "きゅうり / トマト / なす / まめ", kanji: "胡瓜 / 茄子 / 豆", romaji: "kyuuri / tomato / nasu / mame", arti: "mentimun / tomat / terong / kacang-kacangan" },
          { jp: "キャベツ / はくさい / ほうれんそう / レタス", kanji: "白菜 / 菠薐草", romaji: "kyabetsu / hakusai / hourensou / retasu", arti: "kubis / sawi putih / bayam / selada" },
          { jp: "じゃがいも / だいこん / にんじん / たまねぎ / ねぎ", kanji: "大根 / 人参 / 玉ねぎ / 葱", romaji: "jagaimo / daikon / ninjin / tamanegi / negi", arti: "kentang / lobak putih / wortel / bawang bombai / daun bawang" }
        ]
      },
      {
        name: "Buah-buahan (くだもの / 果物) — Ref. Bab 6",
        items: [
          { jp: "いちご / もも / すいか / ぶどう", kanji: "苺 / 桃 / 西瓜 / 葡萄", romaji: "ichigo / momo / suika / budou", arti: "stroberi / persik / semangka / anggur" },
          { jp: "なし / かき / みかん / りんご / バナナ", kanji: "梨 / 柿 / 蜜柑 / 林檎", romaji: "nashi / kaki / mikan / ringo / banana", arti: "pir / kesemek / jeruk / apel / pisang" }
        ]
      },
      {
        name: "Menu Restoran Jepang (メニュー) — Ref. Bab 11",
        items: [
          { jp: "てんぷら / すきやき / さしみ / すし", kanji: "天ぷら / すき焼き / 刺身 / 寿司", romaji: "tenpura / sukiyaki / sashimi / sushi", arti: "gorengan tepung / rebusan daging / ikan mentah iris / sushi" },
          { jp: "うどん / そば / ラーメン / やきそば", kanji: "うどん / 蕎麦 / 焼きそば", romaji: "udon / soba / raamen / yakisoba", arti: "mi udon tebal / mi soba / ramen / mi goreng" },
          { jp: "ぎゅうどん / おやこどん / とんかつ / カレーライス / ていしょく", kanji: "牛丼 / 親子丼 / 定食", romaji: "gyuudon / oyakodon / tonkatsu / kareeraisu / teishoku", arti: "nasi mangkuk sapi / nasi ayam+telur / katsu babi / nasi kari / paket set menu" }
        ]
      }
    ],
    questions: [
      { id: "rm_1", type: "mcq", badge: "Daging · Ref. Bab 6", prompt: "Pasangan yang TEPAT untuk 「ぎゅうにく」 dan 「とりにく」 adalah...", promptRomaji: "gyuuniku & toriniku", sub: "ぎゅう (sapi), ぶた (babi), とり (ayam).", options: [{ jp: "daging babi & daging sapi", romaji: "" }, { jp: "daging sapi & daging ayam", romaji: "" }, { jp: "daging ayam & daging ikan", romaji: "" }, { jp: "daging sapi & daging babi", romaji: "" }], answer: 1, explain: "BENAR: ぎゅうにく = daging sapi, とりにく = daging ayam (ぶたにく = daging babi)!" },
      { id: "rm_2", type: "mcq", badge: "Ikan & Seafood", prompt: "「まぐろ」 dan 「えび」 adalah...", promptRomaji: "maguro & ebi", sub: "Sering ada di menu sushi & tempura!", options: [{ jp: "salmon & kepiting", romaji: "" }, { jp: "ikan tuna & udang", romaji: "" }, { jp: "cumi-cumi & gurita", romaji: "" }, { jp: "makarel & udang", romaji: "" }], answer: 1, explain: "BENAR: まぐろ = tuna, えび = udang (さけ = salmon, かに = kepiting)!" },
      { id: "rm_3", type: "mcq", badge: "Seafood", prompt: "「たこやき」 dibuat dari 「たこ」. Apa arti 「たこ」 dan 「いか」?", promptRomaji: "tako & ika", sub: "Dua seafood bertentakel.", options: [{ jp: "udang & kepiting", romaji: "" }, { jp: "gurita & cumi-cumi", romaji: "" }, { jp: "salmon & tuna", romaji: "" }, { jp: "ikan & ayam", romaji: "" }], answer: 1, explain: "BENAR: たこ = gurita, いか = cumi-cumi!" },
      { id: "rm_4", type: "mcq", badge: "Sayuran · Ref. Bab 6", prompt: "「じゃがいも」 dan 「たまねぎ」 artinya...", promptRomaji: "jagaimo & tamanegi", sub: "Bahan wajib kari Jepang!", options: [{ jp: "timun & terong", romaji: "" }, { jp: "kentang & bawang bombai", romaji: "" }, { jp: "kubis & bayam", romaji: "" }, { jp: "lobak & wortel", romaji: "" }], answer: 1, explain: "BENAR: じゃがいも = kentang, たまねぎ = bawang bombai!" },
      { id: "rm_5", type: "mcq", badge: "Sayuran · Ref. Bab 6", prompt: "Apa bahasa Jepang untuk 「wortel」 dan 「bayam」?", promptRomaji: "wortel & bayam", sub: "Kosakata sayur Ref. Bab 6.", options: [{ jp: "だいこん ・ はくさい", romaji: "daikon · hakusai" }, { jp: "にんじん ・ ほうれんそう", romaji: "ninjin · hourensou" }, { jp: "きゅうり ・ なす", romaji: "kyuuri · nasu" }, { jp: "ねぎ ・ キャベツ", romaji: "negi · kyabetsu" }], answer: 1, explain: "BENAR: にんじん = wortel, ほうれんそう = bayam!" },
      { id: "rm_6", type: "mcq", badge: "Buah · Ref. Bab 6", prompt: "「いちご」, 「すいか」, dan 「ぶどう」 artinya...", promptRomaji: "ichigo, suika, budou", sub: "Buah populer di Jepang.", options: [{ jp: "apel, jeruk, pisang", romaji: "" }, { jp: "stroberi, semangka, anggur", romaji: "" }, { jp: "persik, pir, kesemek", romaji: "" }, { jp: "stroberi, persik, pir", romaji: "" }], answer: 1, explain: "BENAR: いちご = stroberi, すいか = semangka, ぶどう = anggur!" },
      { id: "rm_7", type: "mcq", badge: "Menu Jepang · Ref. Bab 11", prompt: "「おやこどん」 (親子丼) secara harfiah berarti 'mangkuk orang tua & anak', karena isinya adalah...", promptRomaji: "おや (orang tua) + こ (anak) + どん (nasi mangkuk)", sub: "Menu populer di restoran Jepang.", options: [{ jp: "daging sapi & bawang", romaji: "" }, { jp: "daging ayam & telur", romaji: "" }, { jp: "ikan salmon & nasi", romaji: "" }, { jp: "mi goreng & sayur", romaji: "" }], answer: 1, explain: "BENAR: Ayam (orang tua) & telur (anak) di atas nasi hangat!" },
      { id: "rm_8", type: "mcq", badge: "Menu Jepang · Ref. Bab 11", prompt: "Saat kamu memesan 「ていしょく」 (定食) di restoran Jepang, maksudnya adalah...", promptRomaji: "teishoku = ?", sub: "Sering muncul di menu makan siang Jepang.", options: [{ jp: "makanan penutup", romaji: "" }, { jp: "paket makan lengkap (nasi, lauk, sup miso, acar)", romaji: "" }, { jp: "minuman isi ulang", romaji: "" }, { jp: "makanan mentah", romaji: "" }], answer: 1, explain: "BENAR: ていしょく = set menu / paket makan lengkap!" },
      { id: "rm_9", type: "mcq", badge: "Daging · Halal Check", prompt: "Jika kamu ingin memastikan tidak memakan daging babi, kata yang wajib kamu kenali di komposisi makanan adalah...", promptRomaji: "Daging babi = ?", sub: "Sangat penting saat tinggal/wisata di Jepang!", options: [{ jp: "ぎゅうにく", romaji: "gyuuniku" }, { jp: "ぶたにく", romaji: "butaniku" }, { jp: "とりにく", romaji: "toriniku" }, { jp: "さかな", romaji: "sakana" }], answer: 1, explain: "BENAR: ぶたにく (豚肉 / ポーク) = daging babi!" },
      { id: "rm_10", type: "input", badge: "Ketik · Daging Ayam", prompt: "Ketik bahasa Jepang untuk 「daging ayam」!", promptRomaji: "Daging ayam = ?", sub: "Ketik Hiragana atau Romaji.", placeholder: "Ketik jawaban…", accepted: ["とりにく", "toriniku"], displayAnswer: "とりにく (toriniku)", explain: "BENAR: とりにく (鶏肉)!" }
    ]
  },

  // ==================== 5. OLAHRAGA, MUSIK, & FILM ====================
  {
    id: "olahraga",
    icon: "⚽",
    title: "Olahraga, Musik, & Film (スポーツ・音楽・映画)",
    refSource: "Reference Words Bab 9 & Bab 10 Minna no Nihongo I",
    summary: "Cabang olahraga Jepang & internasional, genre musik, dan genre film.",
    tip: "Sebagian besar olahraga modern pakai Katakana (サッカー, テニス, バスケットボール), tapi olahraga tradisional & renang/bisbol pakai kata Jepang/Kanji (やきゅう, すいえい, じゅうどう, からて, けんどう, たっきゅう)!",
    groups: [
      {
        name: "Olahraga (スポーツ) — Ref. Bab 9 & 10",
        items: [
          { jp: "サッカー / テニス / ゴルフ / ボーリング", kanji: "—", romaji: "sakkaa / tenisu / gorufu / booringu", arti: "sepak bola / tenis / golf / bowling" },
          { jp: "バスケットボール / バレーボール / バドミントン", kanji: "—", romaji: "basukettobooru / bareebooru / badominton", arti: "bola basket / bola voli / bulu tangkis" },
          { jp: "やきゅう / たっきゅう / すいえい", kanji: "野球 / 卓球 / 水泳", romaji: "yakyuu / takkyuu / suiei", arti: "bisbol / tenis meja (pingpong) / renang" },
          { jp: "じゅうどう / からて / けんどう / すもう", kanji: "柔道 / 空手 / 剣道 / 相撲", romaji: "juudou / karate / kendou / sumou", arti: "judo / karate / kendo / sumo" },
          { jp: "スキー / スケート / マラソン / ジョギング", kanji: "—", romaji: "sukii / sukeeto / marason / jogingu", arti: "ski / seluncur es / maraton / joging" }
        ]
      },
      {
        name: "Genre Musik (おんがく) & Film (えいが) — Ref. Bab 9",
        items: [
          { jp: "ポップス / ロック / ジャズ / クラシック", kanji: "—", romaji: "poppusu / rokku / jazu / kurashikku", arti: "pop / rock / jazz / musik klasik" },
          { jp: "ラテン / ミンヨウ / えんか", kanji: "民謡 / 演歌", romaji: "raten / minyou / enka", arti: "musik Latin / lagu rakyat / lagu tradisional enka" },
          { jp: "アクション / コメディー / ホラー / アニメ / SF", kanji: "—", romaji: "akushon / komedii / horaa / anime / esu-efu", arti: "laga / komedi / horor / animasi / fiksi ilmiah" },
          { jp: "れんあい / ミステリー / ドキュメンタリー", kanji: "恋愛", romaji: "ren'ai / misuterii / dokyumentarii", arti: "romantis / misteri / dokumenter" }
        ]
      }
    ],
    questions: [
      { id: "ro_1", type: "mcq", badge: "Olahraga · Kanji", prompt: "「すいえい」 (水泳) dan 「たっきゅう」 (卓球) artinya...", promptRomaji: "suiei & takkyuu", sub: "水 = air, 卓 = meja + 球 = bola!", options: [{ jp: "bisbol & sepak bola", romaji: "" }, { jp: "renang & tenis meja (pingpong)", romaji: "" }, { jp: "judo & karate", romaji: "" }, { jp: "basket & voli", romaji: "" }], answer: 1, explain: "BENAR: すいえい = renang, たっきゅう = tenis meja!" },
      { id: "ro_2", type: "mcq", badge: "Olahraga · Jepang", prompt: "Olahraga paling populer di Jepang: 「やきゅう」 (野球) adalah...", promptRomaji: "yakyuu = ?", sub: "野 = lapangan + 球 = bola.", options: [{ jp: "sepak bola", romaji: "" }, { jp: "bisbol (baseball)", romaji: "" }, { jp: "bola voli", romaji: "" }, { jp: "tenis", romaji: "" }], answer: 1, explain: "BENAR: やきゅう = bisbol!" },
      { id: "ro_3", type: "mcq", badge: "Bela Diri Jepang", prompt: "「けんどう」 (剣道) adalah seni bela diri Jepang yang menggunakan...", promptRomaji: "剣 (ken) = pedang!", sub: "じゅうどう vs からて vs けんどう.", options: [{ jp: "tangan kosong", romaji: "" }, { jp: "pedang bambu (kendo)", romaji: "" }, { jp: "bantingan sumo", romaji: "" }, { jp: "panah", romaji: "" }], answer: 1, explain: "BENAR: けんどう = seni pedang (kendo)!" },
      { id: "ro_4", type: "mcq", badge: "Olahraga · Katakana", prompt: "「バレーボール」 dan 「バスケットボール」 adalah...", promptRomaji: "bareebooru & basukettobooru", sub: "Serapan bahasa Inggris.", options: [{ jp: "bola voli & bola basket", romaji: "" }, { jp: "bulu tangkis & sepak bola", romaji: "" }, { jp: "bisbol & tenis", romaji: "" }, { jp: "bowling & golf", romaji: "" }], answer: 0, explain: "BENAR: バレーボール = voli, バスケットボール = basket!" },
      { id: "ro_5", type: "mcq", badge: "Musik · Ref. Bab 9", prompt: "「えんか」 (演歌) adalah genre musik khas Jepang berupa...", promptRomaji: "enka = ?", sub: "Musik balada tradisional populer Jepang.", options: [{ jp: "musik rock keras", romaji: "" }, { jp: "lagu balada tradisional Jepang", romaji: "" }, { jp: "musik klasik Eropa", romaji: "" }, { jp: "musik jazz modern", romaji: "" }], answer: 1, explain: "BENAR: えんか = musik balada tradisional Jepang!" },
      { id: "ro_6", type: "mcq", badge: "Film · Ref. Bab 9", prompt: "Film bergenre 「ホラー」 dan 「れんあい」 (恋愛) artinya...", promptRomaji: "horaa & ren'ai", sub: "Genre film Ref. Bab 9.", options: [{ jp: "komedi & laga", romaji: "" }, { jp: "horor & romantis", romaji: "" }, { jp: "dokumenter & misteri", romaji: "" }, { jp: "animasi & sci-fi", romaji: "" }], answer: 1, explain: "BENAR: ホラー = horor, れんあい = romantis!" },
      { id: "ro_7", type: "mcq", badge: "Kata Kerja Olahraga", prompt: "「Saya bermain sepak bola」 memakai partikel dan kata kerja...", promptRomaji: "サッカー [?] [?]", sub: "Olahraga selalu dipasangkan dengan を します!", options: [{ jp: "サッカーが します", romaji: "sakkaa ga shimasu" }, { jp: "サッカーを します", romaji: "sakkaa o shimasu" }, { jp: "サッカーに します", romaji: "sakkaa ni shimasu" }, { jp: "サッカーで します", romaji: "sakkaa de shimasu" }], answer: 1, explain: "BENAR: サッカーを します!" },
      { id: "ro_8", type: "mcq", badge: "Olahraga · Musim Dingin", prompt: "Dua olahraga musim dingin di Jepang: 「スキー」 dan 「スケート」 artinya...", promptRomaji: "sukii & sukeeto", sub: "Dimainkan di salju & es.", options: [{ jp: "ski & seluncur es", romaji: "" }, { jp: "renang & selancar", romaji: "" }, { jp: "maraton & joging", romaji: "" }, { jp: "golf & bowling", romaji: "" }], answer: 0, explain: "BENAR: スキー = ski, スケート = seluncur es!" },
      { id: "ro_9", type: "mcq", badge: "Bulu Tangkis", prompt: "Bahasa Jepang (Katakana) untuk 「bulu tangkis」 adalah...", promptRomaji: "Badminton → Katakana", sub: "Perhatikan bunyi d/t!", options: [{ jp: "バドミントン", romaji: "badominton" }, { jp: "バスケット", romaji: "basuketto" }, { jp: "ボーリング", romaji: "booringu" }, { jp: "バレーボール", romaji: "bareebooru" }], answer: 0, explain: "BENAR: バドミントン!" },
      { id: "ro_10", type: "input", badge: "Ketik · Renang", prompt: "Ketik bahasa Jepang untuk olahraga 「renang」 (水泳)!", promptRomaji: "Renang = ?", sub: "Ketik Hiragana atau Romaji.", placeholder: "Ketik jawaban…", accepted: ["すいえい", "suiei"], displayAnswer: "すいえい (suiei)", explain: "BENAR: すいえい (水泳)!" }
    ]
  },

  // ==================== 6. KELUARGA SENDIRI VS KELUARGA ORANG LAIN ====================
  {
    id: "keluarga",
    icon: "👨‍👩‍👧‍👦",
    title: "Keluarga Sendiri vs Keluarga Orang Lain (家族)",
    refSource: "Reference Words Bab 7 & Bab 11 Minna no Nihongo I",
    summary: "15 pasangan istilah keluarga (merendah untuk keluarga sendiri vs hormat untuk keluarga orang lain).",
    tip: "Aturan emas budaya Jepang: Saat membicarakan keluarga SENDIRI ke orang luar, pakai bentuk merendah (ちち, はは, あに, あね, おっと, つま). Saat menyebut keluarga ORANG LAIN (atau memanggil langsung di rumah), pakai bentuk hormat (おとうさん, おかあさん, おにいさん, おねえさん, ごしゅじん, おくさん)!",
    groups: [
      {
        name: "Orang Tua, Kakek-Nenek, & Kakak-Adik",
        items: [
          { jp: "ちち ↔ おとうさん", kanji: "父 / お父さん", romaji: "chichi ↔ otousan", arti: "ayah saya ↔ ayah orang lain" },
          { jp: "はは ↔ おかあさん", kanji: "母 / お母さん", romaji: "haha ↔ okaasan", arti: "ibu saya ↔ ibu orang lain" },
          { jp: "りょうしん ↔ ごりょうしん", kanji: "両親 / ご両親", romaji: "ryoushin ↔ goryoushin", arti: "orang tua saya ↔ orang tua orang lain" },
          { jp: "そふ ↔ おじいさん", kanji: "祖父 / お祖父さん", romaji: "sofu ↔ ojiisan", arti: "kakek saya ↔ kakek orang lain" },
          { jp: "そぼ ↔ おばあさん", kanji: "祖母 / お祖母さん", romaji: "sobo ↔ obaasan", arti: "nenek saya ↔ nenek orang lain" },
          { jp: "あに ↔ おにいさん", kanji: "兄 / お兄さん", romaji: "ani ↔ oniisan", arti: "kakak laki-laki saya ↔ kakak lk orang lain" },
          { jp: "あね ↔ おねえさん", kanji: "姉 / お姉さん", romaji: "ane ↔ oneesan", arti: "kakak perempuan saya ↔ kakak pr orang lain" },
          { jp: "おとうと ↔ おとうとさん", kanji: "弟 / 弟さん", romaji: "otouto ↔ otoutosan", arti: "adik laki-laki saya ↔ adik lk orang lain" },
          { jp: "いもうと ↔ いもうとさん", kanji: "妹 / 妹さん", romaji: "imouto ↔ imoutosan", arti: "adik perempuan saya ↔ adik pr orang lain" },
          { jp: "きょうだい ↔ ごきょうだい", kanji: "兄弟 / ご兄弟", romaji: "kyoudai ↔ gokyoudai", arti: "saudara kandung saya ↔ saudara orang lain" }
        ]
      },
      {
        name: "Pasangan (Suami-Istri) & Anak",
        items: [
          { jp: "おっと（しゅじん） ↔ ごしゅじん", kanji: "夫（主人） / ご主人", romaji: "otto (shujin) ↔ goshujin", arti: "suami saya ↔ suami orang lain" },
          { jp: "つま（かない） ↔ おくさん", kanji: "妻（家内） / 奥さん", romaji: "tsuma (kanai) ↔ okusan", arti: "istri saya ↔ istri orang lain" },
          { jp: "こども ↔ おこさん", kanji: "子供 / お子さん", romaji: "kodomo ↔ okosan", arti: "anak saya ↔ anak orang lain" },
          { jp: "むすこ ↔ むすこさん", kanji: "息子 / 息子さん", romaji: "musuko ↔ musukosan", arti: "putra saya ↔ putra orang lain" },
          { jp: "むすめ ↔ むすめさん", kanji: "娘 / 娘さん", romaji: "musume ↔ musumesan", arti: "putri saya ↔ putri orang lain" }
        ]
      }
    ],
    questions: [
      { id: "rk_1", type: "mcq", badge: "Keluarga · Sendiri vs Orang", prompt: "Kamu bertanya kepada Sdr. Yamada tentang ISTRINYA: 「やまださんの （　　　　）は おげんきですか。」", promptRomaji: "Istri orang lain = ?", sub: "つま/かない (istri saya) vs おくさん (istri orang lain)!", options: [{ jp: "つま", romaji: "tsuma" }, { jp: "かない", romaji: "kanai" }, { jp: "おくさん", romaji: "okusan" }, { jp: "はは", romaji: "haha" }], answer: 2, explain: "BENAR: おくさん (istri orang lain)!" },
      { id: "rk_2", type: "mcq", badge: "Keluarga · Sendiri vs Orang", prompt: "Kamu bertanya kepada Sdr. Sato tentang SUAMINYA: 「（　　　　　）の おしごとは なんですか。」", promptRomaji: "Suami orang lain = ?", sub: "Bentuk hormat untuk suami orang lain.", options: [{ jp: "おっと", romaji: "otto" }, { jp: "ごしゅじん", romaji: "goshujin" }, { jp: "ちち", romaji: "chichi" }, { jp: "おとうさん", romaji: "otousan" }], answer: 1, explain: "BENAR: ごしゅじん!" },
      { id: "rk_3", type: "mcq", badge: "Keluarga · Kakak Sendiri", prompt: "Kamu bercerita ke teman: 「Kakak laki-laki SAYA bekerja di bank.」", promptRomaji: "Kakak laki-laki saya = ?", sub: "あに vs おにいさん!", options: [{ jp: "おにいさんは ぎんこういんです。", romaji: "Oniisan wa ginkouin desu." }, { jp: "あには ぎんこういんです。", romaji: "Ani wa ginkouin desu." }, { jp: "おとうとは ぎんこういんです。", romaji: "Otouto wa ginkouin desu." }, { jp: "ちちは ぎんこういんです。", romaji: "Chichi wa ginkouin desu." }], answer: 1, explain: "BENAR: あには ぎんこういんです (あに = kakak laki-laki saya)!" },
      { id: "rk_4", type: "mcq", badge: "Keluarga · Kakak Pr & Adik Pr", prompt: "Pasangan arti 「あね」 dan 「いもうと」 adalah...", promptRomaji: "ane & imouto", sub: "Kakak perempuan vs adik perempuan sendiri.", options: [{ jp: "adik pr & kakak pr", romaji: "" }, { jp: "kakak perempuan & adik perempuan", romaji: "" }, { jp: "kakak laki-laki & adik laki-laki", romaji: "" }, { jp: "ibu & nenek", romaji: "" }], answer: 1, explain: "BENAR: あね = kakak perempuan, いもうと = adik perempuan!" },
      { id: "rk_5", type: "mcq", badge: "Keluarga · Kakek Nenek", prompt: "Bentuk merendah untuk menyebut 「kakek saya」 dan 「nenek saya」 kepada orang luar adalah...", promptRomaji: "祖父 & 祖母", sub: "Lawan dari おじいさん & おばあさん.", options: [{ jp: "そふ ・ そぼ", romaji: "sofu · sobo" }, { jp: "ちち ・ はは", romaji: "chichi · haha" }, { jp: "あに ・ あね", romaji: "ani · ane" }, { jp: "おっと ・ つま", romaji: "otto · tsuma" }], answer: 0, explain: "BENAR: そふ (kakek saya) dan そぼ (nenek saya)!" },
      { id: "rk_6", type: "mcq", badge: "Keluarga · Putra & Putri", prompt: "「むすこ」 (息子) dan 「むすめ」 (娘) artinya...", promptRomaji: "musuko & musume", sub: "Anak laki-laki & anak perempuan sendiri.", options: [{ jp: "adik lk & adik pr", romaji: "" }, { jp: "putra (anak lk) & putri (anak pr)", romaji: "" }, { jp: "suami & istri", romaji: "" }, { jp: "kakek & nenek", romaji: "" }], answer: 1, explain: "BENAR: むすこ = putra, むすめ = putri!" },
      { id: "rk_7", type: "mcq", badge: "Keluarga · Orang Tua", prompt: "Kamu bertanya ke teman: 「（　　　　　）は どちらに すんでいますか。」 (Orang tua ANDA tinggal di mana?)", promptRomaji: "Orang tua orang lain = ?", sub: "りょうしん ditambah awalan hormat ご!", options: [{ jp: "りょうしん", romaji: "ryoushin" }, { jp: "ごりょうしん", romaji: "goryoushin" }, { jp: "おりょうしん", romaji: "oryoushin" }, { jp: "ごきょうだい", romaji: "gokyoudai" }], answer: 1, explain: "BENAR: ごりょうしん (orang tua Anda)!" },
      { id: "rk_8", type: "mcq", badge: "Keluarga · Anak Orang Lain", prompt: "Bentuk sopan dari 「こども」 untuk menyebut anak orang lain adalah...", promptRomaji: "こども ↔ ?", sub: "Ditambah お + さん!", options: [{ jp: "こどもさん", romaji: "kodomosan" }, { jp: "おこさん", romaji: "okosan" }, { jp: "ごこども", romaji: "gokodomo" }, { jp: "むすこ", romaji: "musuko" }], answer: 1, explain: "BENAR: おこさん (anak Anda/orang lain)!" },
      { id: "rk_9", type: "mcq", badge: "Keluarga · Saudara Kandung", prompt: "「ごきょうだいは なんにんですか。」 artinya...", promptRomaji: "Gokyoudai wa nannin desu ka.", sub: "きょうだい = saudara kandung.", options: [{ jp: "Orang tua Anda berapa orang?", romaji: "" }, { jp: "Saudara kandung Anda berapa orang?", romaji: "" }, { jp: "Anak Anda berapa orang?", romaji: "" }, { jp: "Keluarga Anda di mana?", romaji: "" }], answer: 1, explain: "BENAR: Saudara kandung Anda berapa orang?" },
      { id: "rk_10", type: "input", badge: "Ketik · Adik Laki-laki", prompt: "Ketik bahasa Jepang untuk 「adik laki-laki saya」!", promptRomaji: "Adik laki-laki saya = ?", sub: "Ketik Hiragana atau Romaji.", placeholder: "Ketik jawaban…", accepted: ["おとうと", "otouto"], displayAnswer: "おとうと (otouto)", explain: "BENAR: おとうと (弟)!" }
    ]
  },

  // ==================== 7. TUBUH, PENYAKIT, & PAKAIAN ====================
  {
    id: "tubuh",
    icon: "🩺",
    title: "Tubuh, Gejala Sakit, & Pakaian (体・病気・服)",
    refSource: "Reference Words Bab 16, 17, & 22 Minna no Nihongo I",
    summary: "Anggota tubuh lengkap, keluhan sakit di dokter/klinik, dan daftar pakaian + kata kerja pasangnya.",
    tip: "Untuk bilang bagian tubuh sakit: [Bagian Tubuh] が いたいです (contoh: あたまが いたいです = sakit kepala, のどが いたいです = sakit tenggorokan)!",
    groups: [
      {
        name: "Anggota Tubuh (からだ / 体) — Ref. Bab 16 & 17",
        items: [
          { jp: "あたま / かみ / かお / め / みみ / はな / くち / は", kanji: "頭・髪・顔・目・耳・鼻・口・歯", romaji: "atama / kami / kao / me / mimi / hana / kuchi / ha", arti: "kepala / rambut / wajah / mata / telinga / hidung / mulut / gigi" },
          { jp: "のど / くび / かた / うで / て / ゆび", kanji: "喉・首・肩・腕・手・指", romaji: "nodo / kubi / kata / ude / te / yubi", arti: "tenggorokan / leher / bahu / lengan / tangan / jari" },
          { jp: "むね / せなか / おなか / こし / あし / ひざ", kanji: "胸・背中・お腹・腰・足・膝", romaji: "mune / senaka / onaka / koshi / ashi / hiza", arti: "dada / punggung / perut / pinggang / kaki / lutut" }
        ]
      },
      {
        name: "Gejala & Kondisi Sakit (びょうき / 病気) — Ref. Bab 17",
        items: [
          { jp: "かぜを ひきます / ねつが あります", kanji: "風邪を引きます / 熱があります", romaji: "kaze o hikimasu / netsu ga arimasu", arti: "masuk angin, flu / mengalami demam" },
          { jp: "せきが でます / はなみずが でます", kanji: "咳が出ます / 鼻水が出ます", romaji: "seki ga demasu / hanamizu ga demasu", arti: "batuk / pilek (ingusan)" },
          { jp: "あたまが いたいです / おなかが いたいです / はが いたいです", kanji: "頭・お腹・歯が痛い", romaji: "atama / onaka / ha ga itai desu", arti: "sakit kepala / sakit perut / sakit gigi" },
          { jp: "けが / やけど / げり / アレルギー / ちゅうしゃ", kanji: "怪我 / 火傷 / 下痢 / 注射", romaji: "kega / yakedo / geri / arerugii / chuusha", arti: "luka-cedera / luka bakar / diare / alergi / suntikan" }
        ]
      },
      {
        name: "Pakaian & Aksesoris (ふく / 服) — Ref. Bab 22",
        items: [
          { jp: "ジャケット / うわぎ / したぎ / セーター / コート / スーツ", kanji: "上着 / 下着", romaji: "jaketto / uwagi / shitagi / seetaa / kooto / suutsu", arti: "jaket / baju luar / pakaian dalam / sweter / mantel / jas (pakai きます!)" },
          { jp: "ズボン / ジーンズ / スカート / くつ / くつした / ブーツ", kanji: "靴 / 靴下", romaji: "zubon / jiinzu / sukaato / kutsu / kutsushita / buutsu", arti: "celana panjang / jeans / rok / sepatu / kaus kaki / sepatu bot (pakai はきます!)" },
          { jp: "ぼうし / めがね / マフラー / てぶくろ / ゆびわ", kanji: "帽子 / 眼鏡 / 手袋 / 指輪", romaji: "boushi / megane / mafuraa / tebukuro / yubiwa", arti: "topi (かぶります) / kacamata (かけます) / syal / sarung tangan / cincin (します)" }
        ]
      },
      {
        name: "Nama Poli Rumah Sakit di Jepang (びょういんの か)",
        items: [
          { jp: "ないか / げか", kanji: "内科 / 外科", romaji: "naika / geka", arti: "poli penyakit dalam / poli bedah" },
          { jp: "しか (はいしゃ) / がんか", kanji: "歯科 / 眼科", romaji: "shika (haisha) / ganka", arti: "poli gigi / poli mata" },
          { jp: "じびか (じびいんこうか)", kanji: "耳鼻科", romaji: "jibika", arti: "poli THT (telinga, hidung, tenggorokan)" },
          { jp: "しょうにか / ひふか", kanji: "小児科 / 皮膚科", romaji: "shounika / hifuka", arti: "poli anak / poli kulit" }
        ]
      },
      {
        name: "6 Kata Kerja Memakai & Melepas Pakaian (Ref. Bab 22 — Sering Tertukar!)",
        items: [
          { jp: "きます (上着・シャツ)", kanji: "着ます", romaji: "kimasu", arti: "memakai atasan (kemeja, jaket, sweter, mantel, kimono)" },
          { jp: "はきます (ズボン・くつ)", kanji: "履きます", romaji: "hakimasu", arti: "memakai bawahan & alas kaki (celana, rok, kaus kaki, sepatu)" },
          { jp: "かぶります (ぼうし)", kanji: "被ります", romaji: "kaburimasu", arti: "memakai di kepala (topi, helm)" },
          { jp: "かけます (めがね)", kanji: "掛けます", romaji: "kakemasu", arti: "mengenakan kacamata" },
          { jp: "します (ネクタイ・とけい・ゆびわ)", kanji: "します", romaji: "shimasu", arti: "memasang aksesoris (dasi, jam tangan, cincin, sabuk)" },
          { jp: "ぬぎます (ふく・くつ)", kanji: "脱ぎます", romaji: "nugimasu", arti: "melepas pakaian / sepatu / topi" }
        ]
      }
    ],
    questions: [
      { id: "rb_1", type: "mcq", badge: "Tubuh · Ref. Bab 16", prompt: "Pasangan arti 「のど」, 「かた」, dan 「せなか」 adalah...", promptRomaji: "nodo, kata, senaka", sub: "Bagian tubuh bagian atas.", options: [{ jp: "perut, kaki, lutut", romaji: "" }, { jp: "tenggorokan, bahu, punggung", romaji: "" }, { jp: "mata, telinga, hidung", romaji: "" }, { jp: "jari, tangan, lengan", romaji: "" }], answer: 1, explain: "BENAR: のど = tenggorokan, かた = bahu, せなか = punggung!" },
      { id: "rb_2", type: "mcq", badge: "Tubuh · Ref. Bab 16", prompt: "「ゆび」 (指) dan 「ひざ」 (膝) artinya...", promptRomaji: "yubi & hiza", sub: "ゆびわ (cincin) dipasang di ゆび!", options: [{ jp: "leher & dada", romaji: "" }, { jp: "jari & lutut", romaji: "" }, { jp: "mulut & gigi", romaji: "" }, { jp: "pinggang & bahu", romaji: "" }], answer: 1, explain: "BENAR: ゆび = jari, ひざ = lutut!" },
      { id: "rb_3", type: "mcq", badge: "Sakit · Ref. Bab 17", prompt: "「Saya sedang demam dan batuk」 dalam bahasa Jepang:", promptRomaji: "demam = ねつ, batuk = せき", sub: "Pasangan kata kerja masing-masing!", options: [{ jp: "ねつが あります。せきが でます。", romaji: "Netsu ga arimasu. Seki ga demasu." }, { jp: "ねつを ひきます。せきが あります。", romaji: "Netsu o hikimasu..." }, { jp: "かぜが あります。ねつが でます。", romaji: "Kaze ga arimasu..." }, { jp: "ねつが いたいです。", romaji: "Netsu ga itai desu." }], answer: 0, explain: "BENAR: ねつが あります (demam), せきが でます (batuk), かぜを ひきます (masuk angin)!" },
      { id: "rb_4", type: "mcq", badge: "Sakit · Ref. Bab 17", prompt: "「けが」 dan 「やけど」 artinya...", promptRomaji: "kega & yakedo", sub: "Sering muncul di keselamatan kerja di Jepang!", options: [{ jp: "flu & demam", romaji: "" }, { jp: "luka/cedera & luka bakar", romaji: "" }, { jp: "sakit gigi & sakit perut", romaji: "" }, { jp: "alergi & suntikan", romaji: "" }], answer: 1, explain: "BENAR: けが = luka/cedera, やけど = luka bakar!" },
      { id: "rb_5", type: "mcq", badge: "Sakit · Keluhan", prompt: "Jika kamu sakit gigi dan pergi ke dokter gigi (はいしゃ), kamu berkata...", promptRomaji: "Gigi = は, Sakit = いたい", sub: "Pola [Bagian tubuh] が いたいです.", options: [{ jp: "はを いたいです。", romaji: "Ha o itai desu." }, { jp: "はが いたいです。", romaji: "Ha ga itai desu." }, { jp: "はなを いたいです。", romaji: "Hana o itai desu." }, { jp: "はで いたいです。", romaji: "Ha de itai desu." }], answer: 1, explain: "BENAR: はが いたいです!" },
      { id: "rb_6", type: "mcq", badge: "Pakaian · Ref. Bab 22", prompt: "「くつした」 (靴下) dan 「てぶくろ」 (手袋) artinya...", promptRomaji: "kutsushita & tebukuro", sub: "くつ(sepatu)+した(bawah) & て(tangan)+ふくろ(kantong)!", options: [{ jp: "sepatu & topi", romaji: "" }, { jp: "kaus kaki & sarung tangan", romaji: "" }, { jp: "celana & jaket", romaji: "" }, { jp: "syal & cincin", romaji: "" }], answer: 1, explain: "BENAR: くつした = kaus kaki, てぶくろ = sarung tangan!" },
      { id: "rb_7", type: "mcq", badge: "Pakaian · Ref. Bab 22", prompt: "Untuk memakai 「ズボン」 (celana panjang) dan 「くつした」 (kaus kaki), kata kerja yang benar adalah...", promptRomaji: "Pakaian bagian bawah pinggang!", sub: "きます vs はきます vs かぶります.", options: [{ jp: "きます", romaji: "kimasu" }, { jp: "はきます", romaji: "hakimasu" }, { jp: "かぶります", romaji: "kaburimasu" }, { jp: "かけます", romaji: "kakemasu" }], answer: 1, explain: "BENAR: はきます (untuk semua pakaian bawah pinggang & kaki)!" },
      { id: "rb_8", type: "mcq", badge: "Tubuh · Mirip", prompt: "Hati-hati homonim! 「はな」 pada tubuh artinya...", promptRomaji: "hana (鼻)", sub: "Bedakan dengan はな (bunga) & は (gigi)!", options: [{ jp: "telinga", romaji: "" }, { jp: "hidung", romaji: "" }, { jp: "mulut", romaji: "" }, { jp: "rambut", romaji: "" }], answer: 1, explain: "BENAR: はな (鼻) = hidung!" },
      { id: "rb_9", type: "mcq", badge: "Sakit · Diare/Suntik", prompt: "「ちゅうしゃ」 (注射) artinya...", promptRomaji: "chuusha (di klinik/rumah sakit)", sub: "Jangan tertukar dengan ちゅうしゃじょう (parkiran)!", options: [{ jp: "tempat parkir", romaji: "" }, { jp: "suntikan (injeksi)", romaji: "" }, { jp: "obat minum", romaji: "" }, { jp: "resep dokter", romaji: "" }], answer: 1, explain: "BENAR: ちゅうしゃ (注射) = suntikan!" },
      { id: "rb_10", type: "input", badge: "Ketik · Sakit Perut", prompt: "Lengkapi: 「（　　　）が いたいです。」 (Saya sakit perut.)", promptRomaji: "( ___ ) ga itai desu.", sub: "Ketik bahasa Jepang untuk 'perut' (Hiragana atau Romaji).", placeholder: "Ketik jawaban…", accepted: ["おなか", "onaka"], displayAnswer: "おなか (onaka)", explain: "BENAR: おなかが いたいです!" }
    ]
  },

  // ==================== 8. NEGARA, BAHASA, & SALAM BUDAYA JEPANG ====================
  {
    id: "budaya",
    icon: "🇯🇵",
    title: "Negara & Salam Sehari-hari Budaya Jepang (国・あいさつ)",
    refSource: "Reference Words Bab 1 & Ungkapan Harian Minna no Nihongo I",
    summary: "Daftar negara populer (Kanji & Katakana) + 14 salam wajib etika hidup & kerja di Jepang.",
    tip: "Orang Jepang memakai salam berpasangan persis: 「いってきます」↔「いってらっしゃい」 saat berangkat keluar rumah, dan 「ただいま」↔「おかえりなさい」 saat pulang ke rumah!",
    groups: [
      {
        name: "Negara Penting (+ じん = Orang, + ご = Bahasa) — Ref. Bab 1",
        items: [
          { jp: "にほん / インドネシア / マレーシア / タイ", kanji: "日本", romaji: "Nihon / Indoneshia / Mareeshia / Tai", arti: "Jepang / Indonesia / Malaysia / Thailand" },
          { jp: "ベトナム / フィリピン / シンガポール / インド", kanji: "—", romaji: "Betonamu / Firipin / Shingapooru / Indo", arti: "Vietnam / Filipina / Singapura / India" },
          { jp: "ちゅうごく / かんこく / たいわん", kanji: "中国 / 韓国 / 台湾", romaji: "Chuugoku / Kankoku / Taiwan", arti: "Tiongkok / Korea Selatan / Taiwan" },
          { jp: "アメリカ / イギリス / フランス / ドイツ / ブラジル / オーストラリア", kanji: "—", romaji: "Amerika / Igirisu / Furansu / Doitsu / Burajiru / Oosutoraria", arti: "AS / Inggris / Prancis / Jerman / Brasil / Australia" }
        ]
      },
      {
        name: "Salam & Etika Sehari-hari Wajib Tahu di Jepang (あいさつ)",
        items: [
          { jp: "おはようございます / こんにちは / こんばんは / おやすみなさい", kanji: "—", romaji: "ohayou gozaimasu / konnichiwa / konbanwa / oyasuminasai", arti: "selamat pagi / siang / malam / selamat tidur" },
          { jp: "いただきます ↔ ごちそうさまでした", kanji: "—", romaji: "itadakimasu ↔ gochisousama deshita", arti: "sebelum makan ↔ selesai makan (terima kasih atas hidangannya)" },
          { jp: "いってきます ↔ いってらっしゃい", kanji: "行って来ます / 行ってらっしゃい", romaji: "ittekimasu ↔ itterasshai", arti: "saya berangkat ya ↔ hati-hati di jalan" },
          { jp: "ただいま ↔ おかえりなさい", kanji: "只今 / お帰りなさい", romaji: "tadaima ↔ okaerinasai", arti: "saya pulang ↔ selamat datang kembali" },
          { jp: "おつかれさまでした / おさきに しつれいします", kanji: "お疲れ様でした / お先に失礼します", romaji: "otsukaresama deshita / osaki ni shitsurei shimasu", arti: "terima kasih atas kerja kerasnya / permisi saya pulang duluan (etika kantor!)" },
          { jp: "おじゃまします / しつれいします / おだいじに", kanji: "お邪魔します / 失礼します / お大事に", romaji: "ojama shimasu / shitsurei shimasu / odaiji ni", arti: "permisi masuk rumah orang / permisi masuk ruangan / semoga lekas sembuh" }
        ]
      }
    ],
    questions: [
      { id: "rc_1", type: "mcq", badge: "Negara · Ref. Bab 1", prompt: "「ドイツ」 dan 「イギリス」 adalah nama negara...", promptRomaji: "Doitsu & Igirisu", sub: "Serapan sejarah bahasa Belanda/Portugis ke Jepang!", options: [{ jp: "Belanda & Irlandia", romaji: "" }, { jp: "Jerman & Inggris", romaji: "" }, { jp: "Prancis & Italia", romaji: "" }, { jp: "Australia & Amerika", romaji: "" }], answer: 1, explain: "BENAR: ドイツ = Jerman, イギリス = Inggris!" },
      { id: "rc_2", type: "mcq", badge: "Negara · Kanji", prompt: "「かんこく」 (韓国) dan 「ちゅうごく」 (中国) adalah...", promptRomaji: "Kankoku & Chuugoku", sub: "Dua negara tetangga Jepang di Asia Timur.", options: [{ jp: "Korea Selatan & Tiongkok", romaji: "" }, { jp: "Tiongkok & Taiwan", romaji: "" }, { jp: "Thailand & Vietnam", romaji: "" }, { jp: "Jepang & Korea", romaji: "" }], answer: 0, explain: "BENAR: かんこく = Korea Selatan, ちゅうごく = Tiongkok!" },
      { id: "rc_3", type: "mcq", badge: "Salam · Pasangan", prompt: "Teman serumahmu hendak pergi keluar dan berkata 「いってきます」. Balasan yang TEPAT adalah...", promptRomaji: "Ittekimasu ↔ ?", sub: "Salam berpasangan saat berangkat.", options: [{ jp: "おかえりなさい", romaji: "okaerinasai" }, { jp: "いってらっしゃい", romaji: "itterasshai" }, { jp: "ごちそうさまでした", romaji: "gochisousama deshita" }, { jp: "おだいじに", romaji: "odaiji ni" }], answer: 1, explain: "BENAR: いってらっしゃい (hati-hati di jalan)!" },
      { id: "rc_4", type: "mcq", badge: "Salam · Pasangan", prompt: "Saat kamu pulang sampai di pintu rumah, kamu mengucapkan 「ただいま」. Orang di rumah membalas...", promptRomaji: "Tadaima ↔ ?", sub: "Salam berpasangan saat pulang.", options: [{ jp: "いってらっしゃい", romaji: "itterasshai" }, { jp: "おかえりなさい", romaji: "okaerinasai" }, { jp: "おじゃまします", romaji: "ojama shimasu" }, { jp: "いただきます", romaji: "itadakimasu" }], answer: 1, explain: "BENAR: おかえりなさい (selamat datang kembali di rumah)!" },
      { id: "rc_5", type: "mcq", badge: "Salam · Makan", prompt: "Ucapan yang diucapkan SETELAH selesai makan adalah...", promptRomaji: "いただきます (sebelum) ↔ ? (sesudah)", sub: "Ungkapan syukur atas makanan.", options: [{ jp: "いただきます", romaji: "itadakimasu" }, { jp: "ごちそうさまでした", romaji: "gochisousama deshita" }, { jp: "おつかれさまでした", romaji: "otsukaresama deshita" }, { jp: "しつれいします", romaji: "shitsurei shimasu" }], answer: 1, explain: "BENAR: ごちそうさまでした!" },
      { id: "rc_6", type: "mcq", badge: "Salam · Kerja", prompt: "Di kantor/pabrik Jepang, saat pulang kerja lebih dulu dari rekan lain, ucapan sopan yang wajib dikatakan adalah...", promptRomaji: "Etika pulang kantor Jepang!", sub: "Permisi saya pulang duluan.", options: [{ jp: "おさきに しつれいします", romaji: "osaki ni shitsurei shimasu" }, { jp: "おじゃまします", romaji: "ojama shimasu" }, { jp: "おだいじに", romaji: "odaiji ni" }, { jp: "はじめまして", romaji: "hajimemashite" }], answer: 0, explain: "BENAR: おさきに しつれいします (dan rekan menjawab おつかれさまでした)!" },
      { id: "rc_7", type: "mcq", badge: "Salam · Bertamu", prompt: "Saat masuk ke dalam rumah orang Jepang yang mengundangmu bertamu, ucapan sopannya adalah...", promptRomaji: "Permisi mengganggu (masuk rumah orang).", sub: "Sangat sering dipakai di Jepang.", options: [{ jp: "おじゃまします", romaji: "ojama shimasu" }, { jp: "ただいま", romaji: "tadaima" }, { jp: "ごちそうさまでした", romaji: "gochisousama deshita" }, { jp: "おだいじに", romaji: "odaiji ni" }], answer: 0, explain: "BENAR: おじゃまします (dan saat pamit keluar: おじゃましました)!" },
      { id: "rc_8", type: "mcq", badge: "Salam · Sakit", prompt: "Temanmu sedang flu dan izin pulang istirahat. Ucapan 「Semoga lekas sembuh」 dalam bahasa Jepang adalah...", promptRomaji: "Diucapkan ke orang sakit (Bab 17).", sub: "Jaga kesehatan baik-baik / lekas sembuh.", options: [{ jp: "おめでとうございます", romaji: "omedetou gozaimasu" }, { jp: "おだいじに", romaji: "odaiji ni" }, { jp: "おつかれさまでした", romaji: "otsukaresama deshita" }, { jp: "おかげさまで", romaji: "okagesama de" }], answer: 1, explain: "BENAR: おだいじに (semoga lekas sembuh)!" },
      { id: "rc_9", type: "mcq", badge: "Bahasa · Negara", prompt: "Bagaimana cara menyebut 「bahasa Inggris」 dan 「bahasa Indonesia」?", promptRomaji: "Hati-hati: Inggris bukan イギリスご!", sub: "Inggris = えいご!", options: [{ jp: "イギリスご ・ インドネシアご", romaji: "Igirisugo · Indoneshiago" }, { jp: "えいご ・ インドネシアご", romaji: "Eigo · Indoneshiago" }, { jp: "アメリカご ・ インドネシアじん", romaji: "Amerikago · Indoneshiajin" }, { jp: "えいじん ・ インドネシアご", romaji: "Eijin · Indoneshiago" }], answer: 1, explain: "BENAR: えいご (bahasa Inggris) dan インドネシアご (bahasa Indonesia)!" },
      { id: "rc_10", type: "input", badge: "Ketik · Kerja Keras", prompt: "Ketik salam selesai kerja paling penting di Jepang: 「Terima kasih atas kerja kerasnya」!", promptRomaji: "Salam selesai kerja = ?", sub: "Ketik Hiragana atau Romaji.", placeholder: "Ketik jawaban…", accepted: ["おつかれさまでした", "otsukaresama deshita", "otsukaresamadeshita"], displayAnswer: "おつかれさまでした (otsukaresama deshita)", explain: "BENAR: おつかれさまでした!" }
    ]
  },

  // ==================== 9. LAWAN KATA SIFAT WAJIB N5 (ANTONIM) ====================
  {
    id: "antonim",
    icon: "⚖️",
    title: "Lawan Kata Sifat Wajib N5 (形容詞のペア)",
    refSource: "Kosakata Bab 8 & Bab 12 Minna no Nihongo I",
    summary: "24 pasangan kata sifat-i dan kata sifat-na berlawanan yang paling sering diujikan di JLPT N5.",
    tip: "Awas jebakan 「あつい」: untuk cuaca panas lawan katanya 「さむい」, sedangkan untuk benda/minuman panas lawan katanya 「つめたい」! Dan lawan kata 「たかい」: untuk harga mahal 「やすい」, tapi untuk tinggi gedung/badan 「ひくい」!",
    groups: [
      {
        name: "Kata Sifat-i: Ukuran, Panjang, Tinggi, Jarak, & Berat",
        items: [
          { jp: "おおきい ↔ ちいさい", kanji: "大きい ↔ 小さい", romaji: "ookii ↔ chiisai", arti: "besar ↔ kecil" },
          { jp: "ながい ↔ みじかい", kanji: "長い ↔ 短い", romaji: "nagai ↔ mijikai", arti: "panjang ↔ pendek" },
          { jp: "ひろい ↔ せまい", kanji: "広い ↔ 狭い", romaji: "hiroi ↔ semai", arti: "luas ↔ sempit" },
          { jp: "たかい ↔ ひくい", kanji: "高い ↔ 低い", romaji: "takai ↔ hikui", arti: "tinggi ↔ rendah (gedung/suara/badan)" },
          { jp: "とおい ↔ ちかい", kanji: "遠い ↔近い", romaji: "tooi ↔ chikai", arti: "jauh ↔ dekat" },
          { jp: "はやい ↔ おそい", kanji: "速い・早い ↔ 遅い", romaji: "hayai ↔ osoi", arti: "cepat / pagi ↔ lambat / terlambat" },
          { jp: "おもい ↔ かるい", kanji: "重い ↔ 軽い", romaji: "omoi ↔ karui", arti: "berat ↔ ringan" },
          { jp: "おおい ↔ すくない", kanji: "多い ↔ 少ない", romaji: "ooi ↔ sukunai", arti: "banyak ↔ sedikit (orang/jumlah)" }
        ]
      },
      {
        name: "Kata Sifat-i: Suhu, Harga, Rasa, & Kualitas",
        items: [
          { jp: "あつい ↔ さむい", kanji: "暑い ↔ 寒い", romaji: "atsui ↔ samui", arti: "panas ↔ dingin (untuk CUACA / udara)" },
          { jp: "あつい ↔ つめたい", kanji: "熱い ↔ 冷たい", romaji: "atsui ↔ tsumetai", arti: "panas ↔ dingin (untuk BENDA / minuman)" },
          { jp: "あたたかい ↔ すずしい", kanji: "暖かい ↔ 涼しい", romaji: "atatakai ↔ suzushii", arti: "hangat ↔ sejuk" },
          { jp: "あたらしい ↔ ふるい", kanji: "新しい ↔ 古い", romaji: "atarashii ↔ furui", arti: "baru ↔ lama/kuno (bukan untuk umur orang!)" },
          { jp: "いい（よい） ↔ わるい", kanji: "良い ↔ 悪い", romaji: "ii (yoi) ↔ warui", arti: "bagus/baik ↔ buruk/jelek" },
          { jp: "たかい ↔ やすい", kanji: "高い ↔ 安い", romaji: "takai ↔ yasui", arti: "mahal ↔ murah (HARGA)" },
          { jp: "あかるい ↔ くらい", kanji: "明るい ↔ 暗い", romaji: "akarui ↔ kurai", arti: "terang ↔ gelap" },
          { jp: "つよい ↔ よわい", kanji: "強い ↔ 弱い", romaji: "tsuyoi ↔ yowai", arti: "kuat ↔ lemah" },
          { jp: "むずかしい ↔ やさしい", kanji: "難しい ↔ 易しい", romaji: "muzukashii ↔ yasashii", arti: "sulit ↔ mudah (ingat: やさしい juga berarti ramah)" },
          { jp: "おもしろい ↔ つまらない", kanji: "面白い ↔ 詰まらない", romaji: "omoshiroi ↔ tsumaranai", arti: "menarik ↔ membosankan" },
          { jp: "おいしい ↔ まずい", kanji: "美味しい ↔ まずい", romaji: "oishii ↔ mazui", arti: "enak ↔ tidak enak" },
          { jp: "あまい ↔ からい", kanji: "甘い ↔ 辛い", romaji: "amai ↔ karai", arti: "manis ↔ pedas" }
        ]
      },
      {
        name: "Kata Sifat-na & Padanan Berlawanan",
        items: [
          { jp: "しずか［な］ ↔ にぎやか［な］", kanji: "静か ↔ 賑やか", romaji: "shizuka ↔ nigiyaka", arti: "tenang/sepi ↔ ramai/meriah" },
          { jp: "べんり［な］ ↔ ふべん［な］", kanji: "便利 ↔ 不便", romaji: "benri ↔ fuben", arti: "praktis ↔ tidak praktis" },
          { jp: "ひま［な］ ↔ いそがしい", kanji: "暇 ↔ 忙しい", romaji: "hima ↔ isogashii", arti: "senggang (Sifat-na) ↔ sibuk (Sifat-i!)" },
          { jp: "すき［な］ ↔ きらい［な］", kanji: "好き ↔ 嫌い", romaji: "suki ↔ kirai", arti: "suka ↔ benci/tidak suka" },
          { jp: "じょうず［な］ ↔ へた［な］", kanji: "上手 ↔ 下手", romaji: "jouzu ↔ heta", arti: "pandai/mahir ↔ tidak mahir/buruk" },
          { jp: "あんぜん［な］ ↔ きけん［な］", kanji: "安全 ↔ 危険", romaji: "anzen ↔ kiken", arti: "aman ↔ berbahaya" }
        ]
      }
    ],
    questions: [
      { id: "rant_1", type: "mcq", badge: "Antonim · Suhu Minuman", prompt: "Lawan kata dari 「あつい おちゃ」 (teh panas) adalah...", promptRomaji: "atsui ocha ↔ ?", sub: "Hati-hati: ini MINUMAN, bukan cuaca!", options: [{ jp: "さむい おちゃ", romaji: "samui ocha" }, { jp: "つめたい おちゃ", romaji: "tsumetai ocha" }, { jp: "すずしい おちゃ", romaji: "suzushii ocha" }, { jp: "ふるい おちゃ", romaji: "furui ocha" }], answer: 1, explain: "BENAR: Untuk benda/minuman/air, dingin = つめたい; untuk cuaca/udara = さむい!" },
      { id: "rant_2", type: "mcq", badge: "Antonim · Suhu Cuaca", prompt: "きょうは さむいですね。 (Hari ini dingin ya.) Lawan kata 「さむい」 di sini adalah...", promptRomaji: "samui (cuaca) ↔ ?", sub: "Konteks suhu cuaca/hari.", options: [{ jp: "あつい", romaji: "atsui" }, { jp: "つめたい", romaji: "tsumetai" }, { jp: "ひろい", romaji: "hiroi" }, { jp: "くらい", romaji: "kurai" }], answer: 0, explain: "BENAR: Lawan kata cuaca dingin (さむい) adalah cuaca panas (あつい)!" },
      { id: "rant_3", type: "mcq", badge: "Antonim · Tinggi vs Harga", prompt: "Lawan kata untuk 「せが たかい」 (badannya tinggi) adalah...", promptRomaji: "se ga takai ↔ ?", sub: "Tinggi badan/gedung, bukan harga barang!", options: [{ jp: "やすい", romaji: "yasui" }, { jp: "ひくい", romaji: "hikui" }, { jp: "ちいさい", romaji: "chiisai" }, { jp: "みじかい", romaji: "mijikai" }], answer: 1, explain: "BENAR: Untuk tinggi badan atau gedung, lawan kata たかい adalah ひくい (pendek/rendah)!" },
      { id: "rant_4", type: "mcq", badge: "Antonim · Ruang", prompt: "「この へやは せまいですね。」 Lawan kata dari 「せまい」 adalah...", promptRomaji: "semai ↔ ?", sub: "Kamar ini sempit ↔ luas.", options: [{ jp: "おおきい", romaji: "ookii" }, { jp: "ひろい", romaji: "hiroi" }, { jp: "ながい", romaji: "nagai" }, { jp: "とおい", romaji: "tooi" }], answer: 1, explain: "BENAR: せまい (sempit) ↔ ひろい (luas)!" },
      { id: "rant_5", type: "mcq", badge: "Antonim · Berat", prompt: "Pasangan arti 「おもい」 dan 「かるい」 adalah...", promptRomaji: "omoi ↔ karui", sub: "Sering dipakai untuk koper atau tas.", options: [{ jp: "panjang ↔ pendek", romaji: "" }, { jp: "berat ↔ ringan", romaji: "" }, { jp: "terang ↔ gelap", romaji: "" }, { jp: "sulit ↔ mudah", romaji: "" }], answer: 1, explain: "BENAR: おもい = berat, かるい = ringan!" },
      { id: "rant_6", type: "mcq", badge: "Antonim · Suasana", prompt: "Lawan kata dari 「にぎやか（な）」 (ramai/meriah) adalah...", promptRomaji: "nigiyaka ↔ ?", sub: "Sering muncul untuk kota/tempat (Bab 8).", options: [{ jp: "ひま（な）", romaji: "hima" }, { jp: "しずか（な）", romaji: "shizuka" }, { jp: "べんり（な）", romaji: "benri" }, { jp: "さむい", romaji: "samui" }], answer: 1, explain: "BENAR: にぎやか (ramai) ↔ しずか (tenang/sepi)!" },
      { id: "rant_7", type: "mcq", badge: "Antonim · Benda & Cahaya", prompt: "「あかるい へや」 lawan katanya adalah...", promptRomaji: "akarui heya ↔ ?", sub: "Cahaya ruangan: terang ↔ gelap.", options: [{ jp: "ふるい へや", romaji: "furui heya" }, { jp: "くらい へや", romaji: "kurai heya" }, { jp: "わるい へや", romaji: "warui heya" }, { jp: "せまい へや", romaji: "semai heya" }], answer: 1, explain: "BENAR: あかるい (terang) ↔ くらい (gelap)!" },
      { id: "rant_8", type: "mcq", badge: "Antonim · Sifat-na & Sifat-i", prompt: "Lawan kata 「ひま［な］」 (waktu luang/senggang) adalah...", promptRomaji: "hima ↔ ?", sub: "Hati-hati pasangan ini beda jenis kata sifat!", options: [{ jp: "いそがしい", romaji: "isogashii" }, { jp: "むずかしい", romaji: "muzukashii" }, { jp: "ふべん［な］", romaji: "fuben" }, { jp: "つまらない", romaji: "tsumaranai" }], answer: 0, explain: "BENAR: ひま［な］ (senggang, kata sifat-na) ↔ いそがしい (sibuk, kata sifat-i)!" },
      { id: "rant_9", type: "input", badge: "Ketik Antonim", prompt: "Ketik lawan kata dari 「あたらしい」 (baru)!", promptRomaji: "atarashii ↔ ?", sub: "Ketik Hiragana atau Romaji (untuk benda lama/kuno).", placeholder: "Ketik jawaban…", accepted: ["ふるい", "furui"], displayAnswer: "ふるい (furui)", explain: "BENAR: あたらしい (baru) ↔ ふるい (lama/kuno)!" },
      { id: "rant_10", type: "input", badge: "Ketik Antonim", prompt: "Ketik lawan kata dari 「とおい」 (jauh)!", promptRomaji: "tooi ↔ ?", sub: "Ketik Hiragana atau Romaji ('dekat').", placeholder: "Ketik jawaban…", accepted: ["ちかい", "chikai"], displayAnswer: "ちかい (chikai)", explain: "BENAR: とおい (jauh) ↔ ちかい (dekat)!" }
    ]
  },

  // ==================== 10. MASTER KATA TANYA & ADVERBIA N5 ====================
  {
    id: "tanya_adverbia",
    icon: "❓",
    title: "Master Kata Tanya & Adverbia N5 (疑問詞・副詞)",
    refSource: "Rangkuman Kata Tanya & Keterangan Bab 1–25 Minna no Nihongo I",
    summary: "Membedakan kata tanya kembar (どれ・どの・どちら, どう・どんな) dan adverbia yang wajib berpasangan dengan positif atau negatif.",
    tip: "「どれ」 berdiri sendiri tanpa kata benda, sedangkan 「どの」 dan 「どんな」 WAJIB diikuti kata benda! Untuk adverbia: 「あまり」 dan 「ぜんぜん」 di level N5 WAJIB diakhiri kalimat NEGATIF (～ません / ～くないです)!",
    groups: [
      {
        name: "Kata Tanya Kembar (Jangan Pernah Tertukar!)",
        items: [
          { jp: "どれ vs どの + [Kata Benda]", kanji: "—", romaji: "dore vs dono + KB", arti: "yang mana (berdiri sendiri, ≥3 benda) vs yang mana (+ benda: どの かさ)" },
          { jp: "どちら (＋ どなた)", kanji: "—", romaji: "dochira (+ donata)", arti: "yang mana (dari 2 pilihan) / sebelah mana / sopan untuk どこ・だれ" },
          { jp: "どう vs どんな + [Kata Benda]", kanji: "—", romaji: "dou vs donna + KB", arti: "bagaimana (sifat/kesan: にほんは どうですか) vs seperti apa (+ benda: どんな ひと)" },
          { jp: "いくら vs いくつ vs どのくらい", kanji: "—", romaji: "ikura vs ikutsu vs dono kurai", arti: "berapa harga vs berapa buah/umur vs berapa lama/jauh" },
          { jp: "いつ vs なんじ / なんようび", kanji: "何時・何曜日", romaji: "itsu vs nanji / nanyoubi", arti: "kapan (TANPA に!) vs jam berapa / hari apa (pakai に jika jam spesifik)" },
          { jp: "どうして ～か → ～からです", kanji: "—", romaji: "doushite ~ka → ~kara desu", arti: "mengapa ~? → jawab dengan ~から(です)!" }
        ]
      },
      {
        name: "Adverbia Frekuensi & Derajat (Pasangan Positif vs Negatif)",
        items: [
          { jp: "いつも / よく / ときどき （＋ Positif）", kanji: "時々", romaji: "itsumo / yoku / tokidoki", arti: "selalu / sering / kadang-kadang (dipakai bersama bentuk positif)" },
          { jp: "あまり ＋ Negatif", kanji: "余り", romaji: "amari + Negatif", arti: "tidak begitu ~ (Contoh: あまり たべません / あまり おおきくないです)" },
          { jp: "ぜんぜん ＋ Negatif", kanji: "全然", romaji: "zenzen + Negatif", arti: "sama sekali tidak ~ (Contoh: ぜんぜん わかりません)" },
          { jp: "とても / たいへん （＋ Positif）", kanji: "大変", romaji: "totemo / taihen", arti: "sangat ~ (untuk kalimat positif)" },
          { jp: "すこし / ちょっと （＋ Positif）", kanji: "少し", romaji: "sukoshi / chotto", arti: "sedikit ~ (hampir selalu positif; ちょっと juga berarti 'permisi / agak sulit')" },
          { jp: "もう ＋ ました ↔ まだ ＋ ていません", kanji: "—", romaji: "mou + mashita ↔ mada + te imasen", arti: "sudah selesai ↔ masih belum dilakukan" }
        ]
      },
      {
        name: "Adverbia Cara, Urutan, & Kepastian Wajib N5",
        items: [
          { jp: "すぐ / ゆっくり", kanji: "直ぐ", romaji: "sugu / yukkuri", arti: "segera / dengan pelan-pelan atau santai" },
          { jp: "だんだん / もうすぐ", kanji: "段々", romaji: "dandan / mou sugu", arti: "lama-kelamaan (berangsur) / sebentar lagi" },
          { jp: "なかなか ＋ Negatif", kanji: "中々", romaji: "nakanaka + Negatif", arti: "tidak mudah / tidak kunjung ~ (misal: バスが なかなか きません)" },
          { jp: "たぶん（＋ でしょう）/ きっと", kanji: "多分", romaji: "tabun (~deshou) / kitto", arti: "mungkin (~でしょう) / pasti ~" },
          { jp: "ぜひ （＋ たいです / ください）", kanji: "是非", romaji: "zehi", arti: "benar-benar ingin / sangat berharap (dipasangkan dengan ～たい atau ～てください)" },
          { jp: "いちばん / ずっと", kanji: "一番", romaji: "ichiban / zutto", arti: "paling #1 (superlatif) / jauh lebih ~ (perbandingan) atau terus-terusan" }
        ]
      }
    ],
    questions: [
      { id: "rqa_1", type: "mcq", badge: "Kata Tanya · どれ vs どの", prompt: "「（　　）かばんが あなたの ですか。」 (Tas yang mana punyamu?)", promptRomaji: "( ___ ) kaban ga anata no desu ka.", sub: "Perhatikan ada kata benda 「かばん」 tepat di belakangnya!", options: [{ jp: "どれ", romaji: "dore" }, { jp: "どの", romaji: "dono" }, { jp: "どこ", romaji: "doko" }, { jp: "どう", romaji: "dou" }], answer: 1, explain: "BENAR: Karena langsung diikuti kata benda 「かばん」, wajib pakai 「どの」 (どの かばん)!" },
      { id: "rqa_2", type: "mcq", badge: "Kata Tanya · どう vs どんな", prompt: "「にほんの たべものは （　　）ですか。」 (Bagaimana makanan Jepang?)", promptRomaji: "Nihon no tabemono wa ( ___ ) desu ka.", sub: "Tidak ada kata benda sesudah titik-titik!", options: [{ jp: "どんな", romaji: "donna" }, { jp: "どう", romaji: "dou" }, { jp: "どれ", romaji: "dore" }, { jp: "どの", romaji: "dono" }], answer: 1, explain: "BENAR: Menanyakan kesan tanpa diikuti kata benda memakai 「どうですか」 (jika ada kata benda → どんな たべもの)!" },
      { id: "rqa_3", type: "mcq", badge: "Adverbia · Pasangan Negatif", prompt: "「えいごが （　　） わかりません。」 (Saya sama sekali tidak mengerti bahasa Inggris.)", promptRomaji: "Eigo ga ( ___ ) wakarimasen.", sub: "Sama sekali tidak ~ (+ bentuk negatif).", options: [{ jp: "いつも", romaji: "itsumo" }, { jp: "ぜんぜん", romaji: "zenzen" }, { jp: "とても", romaji: "totemo" }, { jp: "すこし", romaji: "sukoshi" }], answer: 1, explain: "BENAR: ぜんぜん + negatif = sama sekali tidak ~!" },
      { id: "rqa_4", type: "mcq", badge: "Adverbia · あまり", prompt: "Pilih kalimat yang GRAMATIS BENAR untuk kata 「あまり」:", promptRomaji: "amari + ?", sub: "「あまり」 wajib diakhiri bentuk negatif.", options: [{ jp: "テレビを あまり みます。", romaji: "Terebi o amari mimasu." }, { jp: "テレビを あまり みません。", romaji: "Terebi o amari mimasen." }, { jp: "あまり おいしいです。", romaji: "Amari oishii desu." }, { jp: "きょうは あまり あついです。", romaji: "Kyou wa amari atsui desu." }], answer: 1, explain: "BENAR: あまり みません (tidak begitu sering menonton)!" },
      { id: "rqa_5", type: "mcq", badge: "Adverbia · もう vs まだ", prompt: "A:「もう ひるごはんを たべましたか。」 B:「いいえ、（　　）。」", promptRomaji: "Sudah makan siang? — Belum.", sub: "Pasangan jawaban negatif untuk 「もう ～ましたか」!", options: [{ jp: "もう たべました", romaji: "mou tabemashita" }, { jp: "まだです（まだ たべていません）", romaji: "mada desu (mada tabete imasen)" }, { jp: "ぜんぜん たべます", romaji: "zenzen tabemasu" }, { jp: "すこし たべません", romaji: "sukoshi tabemasen" }], answer: 1, explain: "BENAR: Jawaban belum atas pertanyaan 「もう ～ましたか」 adalah 「いいえ、まだです」 / 「まだ ～ていません」!" },
      { id: "rqa_6", type: "mcq", badge: "Kata Tanya · Durasi vs Harga", prompt: "「ここから えきまで （　　） かかりますか。」 (Dari sini ke stasiun memakan waktu berapa lama?)", promptRomaji: "Koko kara eki made ( ___ ) kakarimasu ka.", sub: "Menanyakan durasi waktu (bukan harga!).", options: [{ jp: "いくら", romaji: "ikura" }, { jp: "いくつ", romaji: "ikutsu" }, { jp: "どのくらい", romaji: "dono kurai" }, { jp: "どちら", romaji: "dochira" }], answer: 2, explain: "BENAR: どのくらい (kira-kira berapa lama/jauh)!" },
      { id: "rqa_7", type: "mcq", badge: "Adverbia · ぜひ", prompt: "「（　　） にほんへ いきたいです。」 (Saya benar-benar ingin sekali pergi ke Jepang.)", promptRomaji: "( ___ ) Nihon e ikitai desu.", sub: "Adverbia penegas keinginan kuat / ajakan.", options: [{ jp: "あまり", romaji: "amari" }, { jp: "ぜひ", romaji: "zehi" }, { jp: "たぶん", romaji: "tabun" }, { jp: "ぜんぜん", romaji: "zenzen" }], answer: 1, explain: "BENAR: ぜひ berpasangan erat dengan ～たいです atau ～てください!" },
      { id: "rqa_8", type: "mcq", badge: "Adverbia · なかなか", prompt: "「バスが （　　） きませんね。」 (Busnya tidak kunjung datang ya.)", promptRomaji: "Basu ga ( ___ ) kimasen ne.", sub: "Sesuatu yang sulit terjadi/tak kunjung tiba (+ negatif).", options: [{ jp: "すぐ", romaji: "sugu" }, { jp: "なかなか", romaji: "nakanaka" }, { jp: "よく", romaji: "yoku" }, { jp: "とても", romaji: "totemo" }], answer: 1, explain: "BENAR: なかなか + negatif = tidak kunjung / sulit sekali ~!" },
      { id: "rqa_9", type: "input", badge: "Ketik · Kata Tanya", prompt: "Ketik kata tanya sopan untuk menanyakan 'siapa' atau 'Yang mana dari 2 pilihan': (dari どこ・だれ → どなた / ？)", promptRomaji: "yang mana dari 2 pilihan = do...", sub: "Ketik Hiragana atau Romaji untuk 'sebelah mana / yang mana dari 2 pilihan'.", placeholder: "Ketik jawaban…", accepted: ["どちら", "dochira"], displayAnswer: "どちら (dochira)", explain: "BENAR: どちら (dipakai untuk 2 pilihan, arah sopan, atau menanyakan nama negara/perusahaan secara sopan)!" },
      { id: "rqa_10", type: "input", badge: "Ketik · Adverbia", prompt: "Ketik adverbia untuk 「lama-kelamaan / berangsur-angsur」 (contoh: ____ あたたかくなります)!", promptRomaji: "lama-kelamaan = da...", sub: "Ketik Hiragana atau Romaji.", placeholder: "Ketik jawaban…", accepted: ["だんだん", "dandan"], displayAnswer: "だんだん (dandan)", explain: "BENAR: だんだん (lama-kelamaan / sedikit demi sedikit)!" }
    ]
  },

  // ==================== 11. SURVIVAL JEPANG: KELAS, KASIR, & RAMBU ====================
  {
    id: "survival",
    icon: "🏪",
    title: "Survival Jepang: Kelas, Konbini, Restoran & Rambu",
    refSource: "Ungkapan Kelas & Situasi Praktis Sehari-hari di Jepang",
    summary: "Kalimat penyelamat di kelas bahasa Jepang, saat belanja di konbini/kasir, makan di restoran, dan membaca rambu kanji umum.",
    tip: "Di konbini Jepang, kasir hampir selalu menanyakan 「ふくろは ごりょうですか」(Perlu kantong belanja?) dan 「あたためますか」(Mau dihangatkan?). Kuasai cara menjawabnya dengan percaya diri!",
    groups: [
      {
        name: "Ungkapan Bertahan Hidup di Kelas Bahasa Jepang",
        items: [
          { jp: "もういちど おねがいします", kanji: "もう一度 お願いします", romaji: "mou ichido onegaishimasu", arti: "tolong ulangi sekali lagi" },
          { jp: "もっと ゆっくり いって ください", kanji: "—", romaji: "motto yukkuri itte kudasai", arti: "tolong ucapkan lebih pelan lagi" },
          { jp: "「～」は にほんごで なんですか", kanji: "「～」は 日本語で 何ですか", romaji: "'~' wa Nihongo de nan desu ka", arti: "'~' dalam bahasa Jepang apa?" },
          { jp: "しつもんが あります", kanji: "質問が あります", romaji: "shitsumon ga arimasu", arti: "saya ada pertanyaan" },
          { jp: "わかりました ↔ すみません、わかりません", kanji: "分かりました / 分かりません", romaji: "wakarimashita ↔ sumimasen, wakarimasen", arti: "saya mengerti ↔ maaf, saya tidak mengerti" },
          { jp: "ちょっと まって ください", kanji: "ちょっと 待って ください", romaji: "chotto matte kudasai", arti: "tolong tunggu sebentar" }
        ]
      },
      {
        name: "Belanja di Konbini & Makan di Restoran",
        items: [
          { jp: "いらっしゃいませ", kanji: "—", romaji: "irasshaimase", arti: "selamat datang! (diucapkan pegawai toko/restoran)" },
          { jp: "これを ください / これを おねがいします", kanji: "—", romaji: "kore o kudasai / kore o onegaishimasu", arti: "saya beli ini / saya pesan yang ini" },
          { jp: "ふくろは いりません / おねがいします", kanji: "袋は 要りません", romaji: "fukuro wa irimasen / onegaishimasu", arti: "tidak perlu kantong belanja / ya, tolong pakai kantong" },
          { jp: "あたためますか → はい、おねがいします", kanji: "温めますか", romaji: "atatamemasu ka → hai, onegaishimasu", arti: "mau dihangatkan (bento)? → ya, tolong" },
          { jp: "おかいけい（おかんじょう）を おねがいします", kanji: "お会計 / お勘定", romaji: "okaikei (okanjou) o onegaishimasu", arti: "minta tagihan / mau bayar di restoran" },
          { jp: "べつべつに おねがいします", kanji: "別々に お願いします", romaji: "betsubetsu ni onegaishimasu", arti: "tolong bayarnya dipisah (masing-masing)" }
        ]
      },
      {
        name: "Rambu & Kanji Umum Wajib Tahu di Jepang",
        items: [
          { jp: "入口 ↔ 出口", kanji: "入口（いりぐち） / 出口（でぐち）", romaji: "iriguchi ↔ deguchi", arti: "pintu masuk ↔ pintu keluar" },
          { jp: "非常口", kanji: "非常口（ひじょうぐち）", romaji: "hijouguchi", arti: "pintu keluar darurat" },
          { jp: "押す ↔ 引く", kanji: "押す（おす） / 引く（ひく）", romaji: "osu ↔ hiku", arti: "dorong ↔ tarik (tulisan di pintu kaca)" },
          { jp: "禁煙 / 喫煙所", kanji: "禁煙（きんえん） / 喫煙所（きつえんじょ）", romaji: "kin'en / kitsuenjo", arti: "dilarang merokok / ruang khusus merokok" },
          { jp: "立入禁止", kanji: "立入禁止（たちいりきんし）", romaji: "tachiiri kinshi", arti: "dilarang masuk (area terlarang)" },
          { jp: "営業中 ↔ 準備中", kanji: "営業中（えいぎょうちゅう） / 準備中", romaji: "eigyouchuu ↔ junbichuu", arti: "sedang buka (beroperasi) ↔ sedang persiapan (belum buka)" },
          { jp: "無料 ↔ 有料 / 半額", kanji: "無料 / 有料 / 半額", romaji: "muryou ↔ yuuryou / hangaku", arti: "gratis ↔ berbayar / diskon setengah harga (50%)" }
        ]
      }
    ],
    questions: [
      { id: "rsur_1", type: "mcq", badge: "Kelas · Minta Ulang", prompt: "Saat sensei berbicara terlalu cepat dan kamu ingin minta diulang sekali lagi dengan lebih pelan:", promptRomaji: "Ungkapan kelas dasar.", sub: "Gabungan 'sekali lagi' + 'lebih pelan'.", options: [{ jp: "もういちど、ゆっくり おねがいします。", romaji: "Mou ichido, yukkuri onegaishimasu." }, { jp: "いらっしゃいませ。", romaji: "Irasshaimase." }, { jp: "おさきに しつれいします。", romaji: "Osaki ni shitsurei shimasu." }, { jp: "ごちそうさまでした。", romaji: "Gochisousama deshita." }], answer: 0, explain: "BENAR: もういちど (sekali lagi)、ゆっくり (pelan-pelan) おねがいします!" },
      { id: "rsur_2", type: "mcq", badge: "Konbini · Kantong", prompt: "Kamu bawa tas belanja sendiri dan tidak butuh kantong plastik dari kasir. Jawaban yang sopan adalah...", promptRomaji: "Tidak perlu kantong = ?", sub: "いります (perlu) → bentuk negatifsopannya.", options: [{ jp: "ふくろは ありません。", romaji: "Fukuro wa arimasen." }, { jp: "ふくろは いりません。", romaji: "Fukuro wa irimasen." }, { jp: "ふくろは しりません。", romaji: "Fukuro wa shirimasen." }, { jp: "ふくろは できません。", romaji: "Fukuro wa dekimasen." }], answer: 1, explain: "BENAR: ふくろは いりません (Saya tidak perlu kantong plastik; kata kerja いります = butuh)!" },
      { id: "rsur_3", type: "mcq", badge: "Konbini · Bento", prompt: "Kasir konbini bertanya 「おべんとう、あたためますか。」 Maksud pertanyaan itu adalah...", promptRomaji: "Obentou, atatamemasu ka.", sub: "Layanan microwave gratis di konbini Jepang.", options: [{ jp: "Mau pakai sumpit?", romaji: "" }, { jp: "Mau dihangatkan bentonya?", romaji: "" }, { jp: "Mau bayar pakai kartu?", romaji: "" }, { jp: "Mau dibungkus kado?", romaji: "" }], answer: 1, explain: "BENAR: あたためますか = Apakah mau dihangatkan?" },
      { id: "rsur_4", type: "mcq", badge: "Restoran · Bayar", prompt: "Saat makan bareng teman di restoran dan ingin minta tagihan dibayar PISAH masing-masing, ucapkan...", promptRomaji: "Bayar pisah!", sub: "Kata keterangan 'secara terpisah'.", options: [{ jp: "いっしょに おねがいします。", romaji: "Issho ni onegaishimasu." }, { jp: "べつべつに おねがいします。", romaji: "Betsubetsu ni onegaishimasu." }, { jp: "もういちど おねがいします。", romaji: "Mou ichido onegaishimasu." }, { jp: "おだいじに。", romaji: "Odaiji ni." }], answer: 1, explain: "BENAR: べつべつに おねがいします (pisah-pisah ya; kalau digabung = いっしょに)!" },
      { id: "rsur_5", type: "mcq", badge: "Rambu · Pintu", prompt: "Di pintu kaca toko tertulis 「押す (おす)」 dan di sisi baliknya 「引く (ひく)」. Artinya adalah...", promptRomaji: "Osu ↔ Hiku", sub: "Jangan sampai salah dorong/tarik di Jepang!", options: [{ jp: "Masuk ↔ Keluar", romaji: "" }, { jp: "Dorong ↔ Tarik", romaji: "" }, { jp: "Buka ↔ Tutup", romaji: "" }, { jp: "Gratis ↔ Bayar", romaji: "" }], answer: 1, explain: "BENAR: 押す (おす) = dorong, 引く (ひく) = tarik!" },
      { id: "rsur_6", type: "mcq", badge: "Rambu · Stasiun/Gedung", prompt: "Pasangan kanji 「入口（いりぐち）」 dan 「出口（でぐち）」 artinya...", promptRomaji: "Iriguchi ↔ Deguchi", sub: "Kanji paling penting di stasiun Jepang.", options: [{ jp: "Pintu Masuk ↔ Pintu Keluar", romaji: "" }, { jp: "Dorong ↔ Tarik", romaji: "" }, { jp: "Buka ↔ Tutup", romaji: "" }, { jp: "Toilet Pria ↔ Toilet Wanita", romaji: "" }], answer: 0, explain: "BENAR: 入口 (いりぐち) = pintu masuk, 出口 (でぐち) = pintu keluar!" },
      { id: "rsur_7", type: "mcq", badge: "Rambu · Larangan", prompt: "Rambu 「禁煙（きんえん）」 dan 「立入禁止（たちいりきんし）」 berarti...", promptRomaji: "Kin'en & Tachiiri kinshi", sub: "Kedua kanji mengandung 「禁」 (dilarang).", options: [{ jp: "Dilarang parkir & dilarang memotret", romaji: "" }, { jp: "Dilarang merokok & dilarang masuk", romaji: "" }, { jp: "Dilarang makan & dilarang berisik", romaji: "" }, { jp: "Pintu darurat & tangga berjalan", romaji: "" }], answer: 1, explain: "BENAR: 禁煙 = dilarang merokok, 立入禁止 = dilarang masuk!" },
      { id: "rsur_8", type: "mcq", badge: "Rambu · Toko", prompt: "Di depan kedai ramen tertulis 「準備中（じゅんびちゅう）」. Artinya kedai tersebut...", promptRomaji: "Junbichuu vs Eigyouchuu", sub: "Bandingkan dengan 「営業中」.", options: [{ jp: "Sudah buka dan siap melayani", romaji: "" }, { jp: "Sedang persiapan / belum buka (atau istirahat)", romaji: "" }, { jp: "Sedang diskon 50%", romaji: "" }, { jp: "Gratis masuk", romaji: "" }], answer: 1, explain: "BENAR: 準備中 = sedang persiapan (belum buka); kalau sedang buka tertulis 営業中!" },
      { id: "rsur_9", type: "input", badge: "Ketik · Memesan", prompt: "Ketik cara menunjuk barang/menu yang ingin kamu beli atau pesan: 「Yang ini tolong」 → （　　　）ください。", promptRomaji: "( ___ ) kudasai.", sub: "Ketik 'yang ini + partikel を' dalam Hiragana atau Romaji.", placeholder: "Ketik jawaban…", accepted: ["これを", "kore o", "koreo", "kore wo"], displayAnswer: "これを (kore o)", explain: "BENAR: これを ください! (atau これを おねがいします!)" },
      { id: "rsur_10", type: "input", badge: "Ketik · Tanda Diskon", prompt: "Di supermarket malam hari sering ada stiker 「無料」 dan 「半額」. Apa arti kata 「無料 (むりょう)」?", promptRomaji: "muryou = ?", sub: "Ketik 1 kata dalam bahasa Indonesia.", placeholder: "Ketik jawaban…", accepted: ["gratis", "cuma-cuma"], displayAnswer: "gratis", explain: "BENAR: 無料 (むりょう) = gratis; 有料 (ゆうりょう) = berbayar; 半額 (はんがく) = setengah harga (diskon 50%)!" }
    ]
  },

  // ==================== 12. AISATSU LENGKAP (SALAM, KABAR, & UCAPAN SELAMAT) ====================
  {
    id: "aisatsu",
    icon: "🙏",
    title: "Aisatsu: Salam Harian, Kabar & Ucapan Selamat (挨拶)",
    refSource: "Bab 1–25 & Salam Budaya Wajib Jepang",
    summary: "Salam pagi/siang/malam/tidur, pergi & pulang rumah, kabar/kesehatan, makan, ucapan selamat (ultah, lulus, nikah, tahun baru), kerja keras, semangat & belasungkawa.",
    tip: "Ingat pasangan salam yang tidak boleh tertukar: yang pergi mengucap いってきます (yang tinggal membalas いってらっしゃい); yang pulang mengucap ただいま (yang di rumah membalas おかえりなさい)!",
    groups: [
      {
        name: "Salam Waktu (Pagi, Siang, Malam, & Tidur)",
        items: [
          { jp: "おはようございます / おはよう", kanji: "お早うございます", romaji: "ohayou gozaimasu / ohayou", arti: "selamat pagi (sopan ke guru/atasan · kasual ke teman/keluarga)" },
          { jp: "こんにちは", kanji: "今日は", romaji: "konnichiwa", arti: "selamat siang / halo siang hari" },
          { jp: "こんばんは", kanji: "今晩は", romaji: "konbanwa", arti: "selamat malam (saat bertemu malam hari)" },
          { jp: "おやすみなさい / おやすみ", kanji: "お休みなさい", romaji: "oyasuminasai / oyasumi", arti: "selamat tidur / selamat beristirahat malam" }
        ]
      },
      {
        name: "Berangkat, Pulang Rumah, Tamu & Selamat Datang",
        items: [
          { jp: "いってきます ↔ いってらっしゃい", kanji: "行ってきます ↔ 行ってらっしゃい", romaji: "ittekimasu ↔ itterasshai", arti: "saya pergi/berangkat dulu ↔ hati-hati di jalan / selamat jalan" },
          { jp: "ただいま ↔ おかえりなさい（おかえり）", kanji: "只今 ↔ お帰りなさい", romaji: "tadaima ↔ okaerinasai (okaeri)", arti: "saya sudah pulang ↔ selamat datang kembali di rumah" },
          { jp: "ようこそ / いらっしゃい（ませ）", kanji: "—", romaji: "youkoso / irasshai(mase)", arti: "selamat datang (acara/kota · tamu di rumah · pelanggan toko)" },
          { jp: "おじゃまします ↔ よく いらっしゃいました", kanji: "お邪魔します", romaji: "ojama shimasu ↔ yoku irasshaimashita", arti: "permisi masuk bertamu ↔ selamat datang / terima kasih sudah berkunjung" }
        ]
      },
      {
        name: "Kabar, Lama Tak Jumpa & Kondisi Kesehatan",
        items: [
          { jp: "おげんきですか → はい、おかげさまで げんきです", kanji: "お元気ですか → お陰様で元気です", romaji: "ogenki desu ka → hai, okagesama de genki desu", arti: "apa kabar / sehat? → ya, berkat doa Anda saya sehat" },
          { jp: "おひさしぶりです（ごぶさたしております）", kanji: "お久しぶりです / ご無沙汰しております", romaji: "ohisashiburi desu / gobusata shite orimasu", arti: "lama tidak berjumpa! (sopan ke teman · sangat sopan/formal)" },
          { jp: "ちょうしは どうですか / だいじょうぶですか", kanji: "調子はどうですか / 大丈夫ですか", romaji: "choushi wa dou desu ka / daijoubu desu ka", arti: "bagaimana kondisinya? / apakah baik-baik saja?" },
          { jp: "おだいじに（なさってください）", kanji: "お大事に", romaji: "odaiji ni (nasatte kudasai)", arti: "semoga lekas sembuh / jaga kesehatan ya (untuk orang sakit)" }
        ]
      },
      {
        name: "Ucapan Selamat (Ulang Tahun, Kelulusan, Nikah, Tahun Baru)",
        items: [
          { jp: "おたんじょうび おめでとうございます", kanji: "お誕生日おめでとうございます", romaji: "otanjoubi omedetou gozaimasu", arti: "selamat ulang tahun! (kasual: 誕生日おめでとう)" },
          { jp: "ごそつぎょう おめでとうございます", kanji: "ご卒業おめでとうございます", romaji: "gosotsugyou omedetou gozaimasu", arti: "selamat atas kelulusannya!" },
          { jp: "ごけっこん おめでとうございます", kanji: "ご結婚おめでとうございます", romaji: "gokekkon omedetou gozaimasu", arti: "selamat menikah!" },
          { jp: "ごにゅうがく / ごしゅうしょく おめでとうございます", kanji: "ご入学 / ご就職おめでとうございます", romaji: "gonyuugaku / goshuushoku omedetou gozaimasu", arti: "selamat masuk sekolah/kuliah / selamat diterima kerja!" },
          { jp: "あけましておめでとうございます（ことしもよろしく）", kanji: "明けましておめでとうございます", romaji: "akemashite omedetou gozaimasu", arti: "selamat Tahun Baru! (mohon bantuannya di tahun ini)" }
        ]
      },
      {
        name: "Makan, Kerja Keras, Semangat & Belasungkawa",
        items: [
          { jp: "いただきます ↔ ごちそうさまでした", kanji: "頂きます ↔ ご馳走様でした", romaji: "itadakimasu ↔ gochisousama deshita", arti: "selamat makan (sebelum makan) ↔ terima kasih atas makanannya (sesudah makan)" },
          { jp: "かんぱい！", kanji: "乾杯！", romaji: "kanpai!", arti: "bersulang! / cheers!" },
          { jp: "おつかれさまでした / おさきに しつれいします", kanji: "お疲れ様でした / お先に失礼します", romaji: "otsukaresama deshita / osaki ni shitsurei shimasu", arti: "terima kasih kerja kerasnya / saya izin pulang duluan" },
          { jp: "おせわに なりました / よろしく おねがいします", kanji: "お世話になりました / お願いします", romaji: "osewa ni narimashita / yoroshiku onegaishimasu", arti: "terima kasih atas bantuannya / mohon kerja samanya" },
          { jp: "がんばりましょう！ / がんばってください", kanji: "頑張りましょう / 頑張って下さい", romaji: "ganbarimashou! / ganbatte kudasai", arti: "mari kita berusaha semangat! / semangat ya!" },
          { jp: "ごしゅうしょうさまです（おみまい もうしあげます）", kanji: "ご愁傷様です / お見舞い申し上げます", romaji: "goshuushousama desu / omimai moushiagemasu", arti: "turut berduka cita (atas kematian) / semoga tabah atas musibah/sakit" }
        ]
      }
    ],
    questions: [
      { id: "rais_1", type: "mcq", badge: "Aisatsu · Rumah", prompt: "Saat kamu berangkat keluar rumah ke sekolah/kantor, kamu mengucap 「いってきます」. Keluarga di rumah membalas...", promptRomaji: "Ittekimasu → ?", sub: "Berangkat ↔ hati-hati di jalan.", options: [{ jp: "おかえりなさい", romaji: "okaerinasai" }, { jp: "いってらっしゃい", romaji: "itterasshai" }, { jp: "おじゃまします", romaji: "ojama shimasu" }, { jp: "ただいま", romaji: "tadaima" }], answer: 1, explain: "BENAR: いってきます dibalas いってらっしゃい!" },
      { id: "rais_2", type: "mcq", badge: "Aisatsu · Pulang", prompt: "Kamu baru tiba kembali di rumah dan membuka pintu. Kamu mengucap 「（　　　）」, lalu keluarga menjawab 「おかえりなさい」.", promptRomaji: "? → Okaerinasai", sub: "Saya sudah pulang = ?", options: [{ jp: "いってきます", romaji: "ittekimasu" }, { jp: "ただいま", romaji: "tadaima" }, { jp: "おやすみなさい", romaji: "oyasuminasai" }, { jp: "ごちそうさまでした", romaji: "gochisousama deshita" }], answer: 1, explain: "BENAR: ただいま (saya pulang) → おかえりなさい (selamat datang kembali)!" },
      { id: "rais_3", type: "mcq", badge: "Aisatsu · Tidur", prompt: "Sebelum pergi tidur malam hari, salam yang tepat diucapkan adalah...", promptRomaji: "Selamat tidur = ?", sub: "Bukan こんばんは (selamat malam saat bertemu).", options: [{ jp: "おはようございます", romaji: "ohayou gozaimasu" }, { jp: "こんにちは", romaji: "konnichiwa" }, { jp: "おやすみなさい", romaji: "oyasuminasai" }, { jp: "いらっしゃいませ", romaji: "irasshaimase" }], answer: 2, explain: "BENAR: おやすみなさい = selamat tidur / beristirahat!" },
      { id: "rais_4", type: "mcq", badge: "Aisatsu · Kabar", prompt: "Teman lama bertanya 「おげんきですか。」 Jawaban sopan standar Bahasa Jepang adalah...", promptRomaji: "Ogenki desu ka → ?", sub: "Memakai frasa 'berkat doa Anda'.", options: [{ jp: "はい、おかげさまで げんきです。", romaji: "Hai, okagesama de genki desu." }, { jp: "おだいじに。", romaji: "Odaiji ni." }, { jp: "ごちそうさまでした。", romaji: "Gochisousama deshita." }, { jp: "いってらっしゃい。", romaji: "Itterasshai." }], answer: 0, explain: "BENAR: はい、おかげさまで げんきです (Ya, berkat Anda saya sehat)!" },
      { id: "rais_5", type: "mcq", badge: "Aisatsu · Sakit", prompt: "Rekanmu sedang demam dan ingin beristirahat di rumah. Ucapan kepedulian yang tepat adalah...", promptRomaji: "Semoga lekas sembuh = ?", sub: "Ungkapan untuk orang sakit.", options: [{ jp: "おめでとうございます", romaji: "omedetou gozaimasu" }, { jp: "おだいじに", romaji: "odaiji ni" }, { jp: "いただきます", romaji: "itadakimasu" }, { jp: "ようこそ", romaji: "youkoso" }], answer: 1, explain: "BENAR: おだいじに (semoga lekas sembuh / jaga kesehatan)!" },
      { id: "rais_6", type: "mcq", badge: "Aisatsu · Selamat Ultah", prompt: "Bagaimana mengucapkan 「Selamat Ulang Tahun!」 dengan sopan dalam bahasa Jepang?", promptRomaji: "Ulang tahun = たんじょうび", sub: "お + kata benda + おめでとうございます.", options: [{ jp: "ごそつぎょう おめでとうございます", romaji: "gosotsugyou omedetou gozaimasu" }, { jp: "おたんじょうび おめでとうございます", romaji: "otanjoubi omedetou gozaimasu" }, { jp: "あけましておめでとうございます", romaji: "akemashite omedetou gozaimasu" }, { jp: "ごけっこん おめでとうございます", romaji: "gokekkon omedetou gozaimasu" }], answer: 1, explain: "BENAR: おたんじょうび おめでとうございます!" },
      { id: "rais_7", type: "mcq", badge: "Aisatsu · Kelulusan", prompt: "Temanmu baru saja lulus wisuda kuliah. Ucapan selamat yang tepat adalah...", promptRomaji: "Lulus = そつぎょう", sub: "Cek kata kerja/benda kelulusan!", options: [{ jp: "ごそつぎょう おめでとうございます", romaji: "gosotsugyou omedetou gozaimasu" }, { jp: "ごけっこん おめでとうございます", romaji: "gokekkon omedetou gozaimasu" }, { jp: "ごしゅうしょうさまです", romaji: "goshuushousama desu" }, { jp: "おひさしぶりです", romaji: "ohisashiburi desu" }], answer: 0, explain: "BENAR: ごそつぎょう おめでとうございます = Selamat atas kelulusannya!" },
      { id: "rais_8", type: "mcq", badge: "Aisatsu · Duka", prompt: "Saat mendengar berita duka ada anggota keluarga kenalan Jepang meninggal dunia, ucapan belasungkawa resminya adalah...", promptRomaji: "Turut berduka cita = ?", sub: "Jangan salah ucap おめでとう atau おだいじに!", options: [{ jp: "ごしゅうしょうさまです", romaji: "goshuushousama desu" }, { jp: "かんぱい", romaji: "kanpai" }, { jp: "おじゃまします", romaji: "ojama shimasu" }, { jp: "いらっしゃいませ", romaji: "irasshaimase" }], answer: 0, explain: "BENAR: ごしゅうしょうさまです (Turut berduka cita sedalam-dalamnya)." },
      { id: "rais_9", type: "input", badge: "Ketik · Sebelum Makan", prompt: "Ketik ucapan yang wajib diucapkan tepat SEBELUM mulai makan/minum di Jepang!", promptRomaji: "Selamat makan = ?", sub: "Ketik Hiragana atau Romaji.", placeholder: "Ketik jawaban…", accepted: ["いただきます", "itadakimasu"], displayAnswer: "いただきます (itadakimasu)", explain: "BENAR: いただきます (sebelum makan), lalu sesudah makan → ごちそうさまでした!" },
      { id: "rais_10", type: "input", badge: "Ketik · Lama Tak Jumpa", prompt: "Ketik salam 「Lama tidak berjumpa!」 dalam bahasa Jepang (pakai ひさしぶり)!", promptRomaji: "o + hisashiburi + desu", sub: "Ketik Hiragana atau Romaji.", placeholder: "Ketik jawaban…", accepted: ["おひさしぶりです", "ohisashiburi desu", "ohisashiburi"], displayAnswer: "おひさしぶりです (ohisashiburi desu)", explain: "BENAR: おひさしぶりです!" }
    ]
  },

  // ==================== 13. DI DALAM RUMAH & PERABOT (いえの なか) ====================
  {
    id: "rumah",
    icon: "🏠",
    title: "Di Dalam Rumah & Perabot (いえの なか)",
    refSource: "Reference Words Bab 10 Minna no Nihongo I",
    summary: "Bagian-bagian rumah Jepang tradisional & modern serta perabot wajib untuk pola posisi Bab 10.",
    tip: "Kombinasikan dengan pola Bab 10: [Ruangan/Perabot] の [うえ/した/なか/となり] に [Benda] が あります! Ingat, masuk rumah di Jepang wajib melepas sepatu di げんかん (genkan).",
    groups: [
      {
        name: "Ruangan & Bagian Rumah (へや・ばしょ)",
        items: [
          { jp: "げんかん / ろうか / かいだん", kanji: "玄関 / 廊下 / 階段", romaji: "genkan / rouka / kaidan", arti: "teras pintu masuk (lepas sepatu) / koridor / tangga" },
          { jp: "だいどころ (キッチン) / いま (リビング)", kanji: "台所 / 居間", romaji: "daidokoro / ima (ribingu)", arti: "dapur / ruang keluarga (tamu)" },
          { jp: "しんしつ / おふろ / せんめんじょ", kanji: "寝室 / お風呂 / 洗面所", romaji: "shinshitsu / ofuro / senmenjo", arti: "kamar tidur / kamar mandi (bak rendam) / tempat cuci muka & mesin cuci" },
          { jp: "ベランダ / にわ / ものおき", kanji: "庭 / 物置", romaji: "beranda / niwa / monooki", arti: "balkon / halaman kebun / gudang kecil" }
        ]
      },
      {
        name: "Perabot & Ciri Khas Rumah Jepang (かぐ)",
        items: [
          { jp: "おしいれ / クローゼット / ほんだな / タンス", kanji: "押入れ / 本棚", romaji: "oshiire / kuroozetto / hondana / tansu", arti: "lemari dinding geser futon / lemari pakaian / rak buku / laci lemari" },
          { jp: "たたみ / ふすま / しょうじ / ふとん", kanji: "畳 / 襖 / 障子 / 布団", romaji: "tatami / fusuma / shouji / futon", arti: "tikar jerami lantai / pintu geser kertas tebal / pintu kertas cahaya / kasur lipat Jepang" },
          { jp: "れいぞうこ / でんしレンジ / すいはんき", kanji: "冷蔵庫 / 電子レンジ / 炊飯器", romaji: "reizoko / denshi renji / suihanki", arti: "kulkas / microwave / penanak nasi (rice cooker)" },
          { jp: "せんたくき / そうじき / エアコン", kanji: "洗濯機 / 掃除機", romaji: "sentakuki / soujiki / eakon", arti: "mesin cuci / penyedot debu / AC" }
        ]
      }
    ],
    questions: [
      { id: "rrmh_1", type: "mcq", badge: "Rumah · Ref. Bab 10", prompt: "Area pintu masuk rumah Jepang tempat melepas sepatu sebelum naik ke lantai utama disebut...", promptRomaji: "玄関 = ?", sub: "Wajib diingat dalam etika rumah Jepang.", options: [{ jp: "ろうか", romaji: "rouka" }, { jp: "げんかん", romaji: "genkan" }, { jp: "ベランダ", romaji: "beranda" }, { jp: "いま", romaji: "ima" }], answer: 1, explain: "BENAR: げんかん (genkan) adalah area pintu masuk tempat melepas sepatu." },
      { id: "rrmh_2", type: "mcq", badge: "Rumah · Ruangan", prompt: "Pasangan arti untuk 「だいどころ」 dan 「しんしつ」 adalah...", promptRomaji: "daidokoro & shinshitsu", sub: "台所 & 寝室.", options: [{ jp: "dapur & kamar tidur", romaji: "" }, { jp: "kamar mandi & balkon", romaji: "" }, { jp: "ruang tamu & koridor", romaji: "" }, { jp: "halaman & gudang", romaji: "" }], answer: 0, explain: "BENAR: だいどころ = dapur, しんしつ = kamar tidur." },
      { id: "rrmh_3", type: "mcq", badge: "Rumah · Tradisional", prompt: "Tikar jerami khas lantai kamar Jepang disebut...", promptRomaji: "畳 = ?", sub: "Kamar berlantai ini disebut わしつ.", options: [{ jp: "ふとん", romaji: "futon" }, { jp: "たたみ", romaji: "tatami" }, { jp: "タンス", romaji: "tansu" }, { jp: "おしいれ", romaji: "oshiire" }], answer: 1, explain: "BENAR: たたみ (tatami) adalah tikar jerami lantai khas Jepang." },
      { id: "rrmh_4", type: "mcq", badge: "Rumah · Lemari", prompt: "「ほんだな」 dan 「おしいれ」 artinya...", promptRomaji: "hondana & oshiire", sub: "ほん = buku, おしいれ = lemari futon.", options: [{ jp: "kulkas & microwave", romaji: "" }, { jp: "rak buku & lemari geser dinding", romaji: "" }, { jp: "meja makan & kursi", romaji: "" }, { jp: "mesin cuci & bak mandi", romaji: "" }], answer: 1, explain: "BENAR: ほんだな = rak buku, おしいれ = lemari dinding geser untuk menyimpan futon." },
      { id: "rrmh_5", type: "mcq", badge: "Rumah · Elektronik", prompt: "Alat dapur 「すいはんき」 digunakan untuk...", promptRomaji: "suihanki (炊飯器)", sub: "Alat wajib di dapur Jepang.", options: [{ jp: "menanak nasi", romaji: "" }, { jp: "mencuci baju", romaji: "" }, { jp: "mendinginkan ruangan", romaji: "" }, { jp: "menyedot debu", romaji: "" }], answer: 0, explain: "BENAR: すいはんき = penanak nasi (rice cooker)." },
      { id: "rrmh_6", type: "mcq", badge: "Rumah · Posisi", prompt: "「せんたくき」 (mesin cuci) biasanya diletakkan di...", promptRomaji: "sentakuki", sub: "Area mencuci muka/kamar ganti.", options: [{ jp: "せんめんじょ", romaji: "senmenjo" }, { jp: "にわ", romaji: "niwa" }, { jp: "ほんだな", romaji: "hondana" }, { jp: "げんかん", romaji: "genkan" }], answer: 0, explain: "BENAR: せんめんじょ (senmenjo) = ruang wastafel/cuci baju." },
      { id: "rrmh_7", type: "mcq", badge: "Rumah · Lantai", prompt: "Benda untuk naik-turun antar lantai di dalam rumah adalah...", promptRomaji: "階段 = ?", sub: "Bukan エレベーター.", options: [{ jp: "かいだん", romaji: "kaidan" }, { jp: "ろうか", romaji: "rouka" }, { jp: "にわ", romaji: "niwa" }, { jp: "しょうじ", romaji: "shouji" }], answer: 0, explain: "BENAR: かいだん (kaidan) = tangga." },
      { id: "rrmh_8", type: "mcq", badge: "Rumah · Kebersihan", prompt: "「そうじき」 dan 「れいぞうこ」 artinya...", promptRomaji: "soujiki & reizouko", sub: "そうじ = bersih-bersih.", options: [{ jp: "AC & pemanas", romaji: "" }, { jp: "penyedot debu & kulkas", romaji: "" }, { jp: "kompor & kulkas", romaji: "" }, { jp: "kipas angin & mesin cuci", romaji: "" }], answer: 1, explain: "BENAR: そうじき = penyedot debu (vacuum), れいぞうこ = kulkas." },
      { id: "rrmh_9", type: "mcq", badge: "Rumah · Luar", prompt: "Di apartemen Jepang, tempat menjemur baju di luar kamar disebut...", promptRomaji: "beranda", sub: "Kata serapan.", options: [{ jp: "おふろ", romaji: "ofuro" }, { jp: "ベランダ", romaji: "beranda" }, { jp: "タンス", romaji: "tansu" }, { jp: "いま", romaji: "ima" }], answer: 1, explain: "BENAR: ベランダ (beranda) = balkon." },
      { id: "rrmh_10", type: "mcq", badge: "Rumah · Kalimat Bab 10", prompt: "「Buku ada di dalam rak buku」: 本は （　　　　） の なかに あります。", promptRomaji: "rak buku = ?", sub: "Gunakan kosakata Bab 10.", options: [{ jp: "ほんだな", romaji: "hondana" }, { jp: "でんしレンジ", romaji: "denshi renji" }, { jp: "おふろ", romaji: "ofuro" }, { jp: "ベランダ", romaji: "beranda" }], answer: 0, explain: "BENAR: ほんだなの なかに あります = ada di dalam rak buku." }
    ]
  },

  // ==================== 14. STASIUN, KERETA & TIKET JEPANG (えき) ====================
  {
    id: "stasiun",
    icon: "🚉",
    title: "Stasiun, Kereta & Tiket Jepang (えき)",
    refSource: "Reference Words Bab 14 Minna no Nihongo I",
    summary: "Kosakata penting di stasiun Jepang: pembelian tiket, gerbang IC, jenis kereta, dan jadwal keberangkatan.",
    tip: "Bedakan jenis kereta dari paling cepat ke paling lambat: とっきゅう (ekspres terbatas) → きゅうこう (ekspres) → ふつう (lokal berhenti di tiap stasiun).",
    groups: [
      {
        name: "Fasilitas Stasiun & Gerbang (えきの なか)",
        items: [
          { jp: "きっぷうりば / じどうはんばいき", kanji: "切符売り場 / 自動販売機", romaji: "kippu uriba / jidou hanbaiki", arti: "loket/mesin penjual tiket / mesin penjual otomatis" },
          { jp: "かいさつぐち / せいさんき", kanji: "改札口 / 精算機", romaji: "kaisatsuguchi / seisanki", arti: "gerbang tiket / mesin penyesuaian kekurangan tarif" },
          { jp: "ホーム / のりば / でぐち / いりぐち", kanji: "乗り場 / 出口 / 入口", romaji: "hoomu / noriba / deguchi / iriguchi", arti: "peron / tempat naik / pintu keluar / pintu masuk" },
          { jp: "じこくひょう / コインロッカー", kanji: "時刻表", romaji: "jikokuhyou / koin rokkaa", arti: "tabel jadwal kereta / loker koin" }
        ]
      },
      {
        name: "Jenis Kereta & Tiket (でんしゃ・きっぷ)",
        items: [
          { jp: "しんかんせん / とっきゅう / きゅうこう / ふつう", kanji: "新幹線 / 特急 / 急行 / 普通", romaji: "shinkansen / tokkyuu / kyuukou / futsuu", arti: "kereta cepat peluru / ekspres terbatas / ekspres / lokal (semua stasiun)" },
          { jp: "ていきけん / かいすうけん", kanji: "定期券 / 回数券", romaji: "teikiken / kaisuuken", arti: "tiket langganan bulanan / buku tiket kupon" },
          { jp: "かたみち / おうふく", kanji: "片道 / 往復", romaji: "katamichi / oufuku", arti: "tiket sekali jalan / pulang-pergi (PP)" },
          { jp: "ICカード / していせき / じゆうせき", kanji: "指定席 / 自由席", romaji: "IC kaado / shiteiseki / jiyuuseki", arti: "kartu tap (Suica/ICOCA) / kursi bernomor / kursi bebas" }
        ]
      }
    ],
    questions: [
      { id: "rsts_1", type: "mcq", badge: "Stasiun · Ref. Bab 14", prompt: "Gerbang tempat menempelkan ICカード atau memasukkan tiket di stasiun disebut...", promptRomaji: "改札口 = ?", sub: "Ada di pintu masuk/keluar peron.", options: [{ jp: "かいさつぐち", romaji: "kaisatsuguchi" }, { jp: "じこくひょう", romaji: "jikokuhyou" }, { jp: "のりば", romaji: "noriba" }, { jp: "きっぷうりば", romaji: "kippu uriba" }], answer: 0, explain: "BENAR: かいさつぐち (kaisatsuguchi) = gerbang tiket." },
      { id: "rsts_2", type: "mcq", badge: "Stasiun · Mesin", prompt: "Kalau saldo tiketmu kurang saat mau keluar stasiun, kamu bayar selisihnya di...", promptRomaji: "精算機 = ?", sub: "Mesin di dekat gerbang keluar.", options: [{ jp: "せいさんき", romaji: "seisanki" }, { jp: "コインロッカー", romaji: "koin rokkaa" }, { jp: "ホーム", romaji: "hoomu" }, { jp: "していせき", romaji: "shiteiseki" }], answer: 0, explain: "BENAR: せいさんき (seisanki) = mesin penyesuaian tarif." },
      { id: "rsts_3", type: "mcq", badge: "Kereta · Kecepatan", prompt: "Kereta lokal yang berhenti di SEMUA stasiun adalah...", promptRomaji: "普通電車 = ?", sub: "Lawan dari きゅうこう / とっきゅう.", options: [{ jp: "とっきゅう", romaji: "tokkyuu" }, { jp: "きゅうこう", romaji: "kyuukou" }, { jp: "ふつう", romaji: "futsuu" }, { jp: "しんかんせん", romaji: "shinkansen" }], answer: 2, explain: "BENAR: ふつう (futsuu) = kereta lokal." },
      { id: "rsts_4", type: "mcq", badge: "Tiket · Arah", prompt: "Pasangan arti 「かたみち」 dan 「おうふく」 adalah...", promptRomaji: "katamichi & oufuku", sub: "片道 & 往復.", options: [{ jp: "sekali jalan & pulang-pergi", romaji: "" }, { jp: "kursi bebas & kursi pesan", romaji: "" }, { jp: "tiket anak & tiket dewasa", romaji: "" }, { jp: "kereta cepat & lokal", romaji: "" }], answer: 0, explain: "BENAR: かたみち = sekali jalan, おうふく = pulang-pergi." },
      { id: "rsts_5", type: "mcq", badge: "Tiket · Langganan", prompt: "Karyawan & pelajar Jepang biasa memakai tiket langganan bulanan bernama...", promptRomaji: "定期券 = ?", sub: "Untuk rute pulang-pergi rutin.", options: [{ jp: "ていきけん", romaji: "teikiken" }, { jp: "じこくひょう", romaji: "jikokuhyou" }, { jp: "ふつう", romaji: "futsuu" }, { jp: "ホーム", romaji: "hoomu" }], answer: 0, explain: "BENAR: ていきけん (teikiken) = tiket terusan/langganan." },
      { id: "rsts_6", type: "mcq", badge: "Stasiun · Kursi", prompt: "Saat naik Shinkansen, kursi yang nomor kursinya sudah dipesan disebut...", promptRomaji: "指定席 = ?", sub: "Lawan dari じゆうせき (bebas).", options: [{ jp: "じゆうせき", romaji: "jiyuuseki" }, { jp: "していせき", romaji: "shiteiseki" }, { jp: "かいさつぐち", romaji: "kaisatsuguchi" }, { jp: "おうふく", romaji: "oufuku" }], answer: 1, explain: "BENAR: していせき (shiteiseki) = kursi reservasi bernomor." },
      { id: "rsts_7", type: "mcq", badge: "Stasiun · Jadwal", prompt: "Untuk mengecek jam keberangkatan kereta, kita melihat...", promptRomaji: "時刻表 = ?", sub: "Ada di peron & dekat loket.", options: [{ jp: "じこくひょう", romaji: "jikokuhyou" }, { jp: "せいさんき", romaji: "seisanki" }, { jp: "ていきけん", romaji: "teikiken" }, { jp: "じどうはんばいき", romaji: "jidou hanbaiki" }], answer: 0, explain: "BENAR: じこくひょう (jikokuhyou) = jadwal keberangkatan." },
      { id: "rsts_8", type: "mcq", badge: "Stasiun · Tempat Naik", prompt: "Peron tempat menunggu kereta datang dalam bahasa Jepang disebut...", promptRomaji: "hoomu / noriba", sub: "1ばんせん = jalur 1.", options: [{ jp: "ホーム", romaji: "hoomu" }, { jp: "かいさつぐち", romaji: "kaisatsuguchi" }, { jp: "かたみち", romaji: "katamichi" }, { jp: "きっぷうりば", romaji: "kippu uriba" }], answer: 0, explain: "BENAR: ホーム (hoomu) = peron kereta." },
      { id: "rsts_9", type: "mcq", badge: "Stasiun · Mesin", prompt: "「じどうはんばいき」 artinya...", promptRomaji: "jidou hanbaiki", sub: "Sering ada di stasiun maupun pinggir jalan Jepang.", options: [{ jp: "mesin penjual otomatis (vending machine)", romaji: "" }, { jp: "mesin cuci koin", romaji: "" }, { jp: "loket informasi wisata", romaji: "" }, { jp: "loker penitipan tas", romaji: "" }], answer: 0, explain: "BENAR: じどうはんばいき = vending machine." },
      { id: "rsts_10", type: "mcq", badge: "Stasiun · Ekspres", prompt: "Urutan kereta dari PALING CEPAT ke PALING LAMBAT yang tepat adalah...", promptRomaji: "とっきゅう / きゅうこう / ふつう", sub: "Berhenti paling sedikit → semua stasiun.", options: [{ jp: "ふつう → きゅうこう → とっきゅう", romaji: "" }, { jp: "とっきゅう → きゅうこう → ふつう", romaji: "" }, { jp: "きゅうこう → ふつう → とっきゅう", romaji: "" }, { jp: "とっきゅう → ふつう → きゅうこう", romaji: "" }], answer: 1, explain: "BENAR: とっきゅう (tercepat) → きゅうこう → ふつう (lokal)." }
    ]
  },

  // ==================== 15. FASILITAS KOTA & BANGUNAN UMUM (まちの なか) ====================
  {
    id: "kota",
    icon: "🏙️",
    title: "Fasilitas Kota & Bangunan Umum (まちの なか)",
    refSource: "Reference Words Bab 13 Minna no Nihongo I",
    summary: "Nama-nama gedung layanan publik, fasilitas umum, dan tempat ibadah di kota Jepang.",
    tip: "Akhiran ～かん (館) menandai gedung publik besar (としょかん, びじゅつかん, はくぶつかん). Akhiran ～しょ (署/所) menandai kantor layanan resmi (しやくしょ, けいさつしょ, しょうぼうしょ).",
    groups: [
      {
        name: "Kantor Resmi & Layanan Publik",
        items: [
          { jp: "しやくしょ / くやくしょ", kanji: "市役所 / 区役所", romaji: "shiyakusho / kuyakusho", arti: "balai kota / kantor distrik" },
          { jp: "けいさつしょ / こうばん / しょうぼうしょ", kanji: "警察署 / 交番 / 消防署", romaji: "keisatsusho / kouban / shoubousho", arti: "kantor polisi / pos polisi kecil / pemadam kebakaran" },
          { jp: "びょういん / ぎんこう / ゆうびんきょく", kanji: "病院 / 銀行 / 郵便局", romaji: "byouin / ginkou / yuubinkyoku", arti: "rumah sakit / bank / kantor pos" }
        ]
      },
      {
        name: "Budaya, Wisata & Tempat Ibadah",
        items: [
          { jp: "としょかん / びじゅつかん / はくぶつかん", kanji: "図書館 / 美術館 / 博物館", romaji: "toshokan / bijutsukan / hakubutsukan", arti: "perpustakaan / museum seni / museum sejarah & sains" },
          { jp: "どうぶつえん / しょくぶつえん / こうえん", kanji: "動物園 / 植物園 / 公園", romaji: "doubutsuen / shokubutsuen / kouen", arti: "kebun binatang / kebun raya / taman" },
          { jp: "じんじゃ / おてら / きょうかい", kanji: "神社 / お寺 / 教会", romaji: "jinja / otera / kyoukai", arti: "kuil Shinto (gerbang torii) / kuil Buddha / gereja" }
        ]
      }
    ],
    questions: [
      { id: "rkot_1", type: "mcq", badge: "Kota · Ref. Bab 13", prompt: "Untuk mengurus registrasi tempat tinggal di Jepang, kamu datang ke...", promptRomaji: "市役所 = ?", sub: "Kantor pemerintah kota.", options: [{ jp: "しやくしょ", romaji: "shiyakusho" }, { jp: "こうばん", romaji: "kouban" }, { jp: "びじゅつかん", romaji: "bijutsukan" }, { jp: "じんじゃ", romaji: "jinja" }], answer: 0, explain: "BENAR: しやくしょ (shiyakusho) = balai kota." },
      { id: "rkot_2", type: "mcq", badge: "Kota · Keamanan", prompt: "Pos polisi kecil yang sering ada di dekat stasiun Jepang disebut...", promptRomaji: "交番 = ?", sub: "Tempat melapor barang hilang.", options: [{ jp: "しょうぼうしょ", romaji: "shoubousho" }, { jp: "こうばん", romaji: "kouban" }, { jp: "ゆうびんきょく", romaji: "yuubinkyoku" }, { jp: "おてら", romaji: "otera" }], answer: 1, explain: "BENAR: こうばん (kouban) = pos polisi lingkungan." },
      { id: "rkot_3", type: "mcq", badge: "Kota · Museum", prompt: "Pasangan arti 「びじゅつかん」 dan 「はくぶつかん」 adalah...", promptRomaji: "bijutsukan & hakubutsukan", sub: "美術館 & 博物館.", options: [{ jp: "museum seni & museum umum/sejarah", romaji: "" }, { jp: "perpustakaan & taman kota", romaji: "" }, { jp: "kebun binatang & akuarium", romaji: "" }, { jp: "kantor pos & bank", romaji: "" }], answer: 0, explain: "BENAR: びじゅつかん = museum seni, はくぶつかん = museum sejarah/ilmu." },
      { id: "rkot_4", type: "mcq", badge: "Kota · Ibadah", prompt: "Kuil Shinto yang bercirikan gerbang merah torii disebut...", promptRomaji: "神社 = ?", sub: "Bedakan dengan おてら (Buddha).", options: [{ jp: "おてら", romaji: "otera" }, { jp: "きょうかい", romaji: "kyoukai" }, { jp: "じんじゃ", romaji: "jinja" }, { jp: "としょかん", romaji: "toshokan" }], answer: 2, explain: "BENAR: じんじゃ (jinja) = kuil Shinto." },
      { id: "rkot_5", type: "mcq", badge: "Kota · Darurat", prompt: "「しょうぼうしょ」 adalah kantor untuk...", promptRomaji: "消防署 = ?", sub: "Nomor darurat 119.", options: [{ jp: "pemadam kebakaran", romaji: "" }, { jp: "perpustakaan umum", romaji: "" }, { jp: "kantor pajak", romaji: "" }, { jp: "museum seni", romaji: "" }], answer: 0, explain: "BENAR: しょうぼうしょ (shoubousho) = stasiun pemadam kebakaran." },
      { id: "rkot_6", type: "mcq", badge: "Kota · Wisata", prompt: "「どうぶつえん」 (動物園) dan 「しょくぶつえん」 (植物園) artinya...", promptRomaji: "doubutsuen & shokubutsuen", sub: "どうぶつ = hewan, しょくぶつ = tumbuhan.", options: [{ jp: "kebun binatang & kebun raya", romaji: "" }, { jp: "taman bermain & bioskop", romaji: "" }, { jp: "rumah sakit & apotek", romaji: "" }, { jp: "pasar & minimarket", romaji: "" }], answer: 0, explain: "BENAR: どうぶつえん = kebun binatang, しょくぶつえん = kebun raya." },
      { id: "rkot_7", type: "mcq", badge: "Kota · Surat", prompt: "Untuk mengirim paket dan membeli prangko, kamu pergi ke...", promptRomaji: "郵便局 = ?", sub: "Lambangnya 〒.", options: [{ jp: "ぎんこう", romaji: "ginkou" }, { jp: "ゆうびんきょく", romaji: "yuubinkyoku" }, { jp: "けいさつしょ", romaji: "keisatsusho" }, { jp: "こうえん", romaji: "kouen" }], answer: 1, explain: "BENAR: ゆうびんきょく (yuubinkyoku) = kantor pos." },
      { id: "rkot_8", type: "mcq", badge: "Kota · Buddha", prompt: "Tempat ibadah umat Buddha (biasanya ada lonceng & kuburan keluarga) adalah...", promptRomaji: "お寺 = ?", sub: "Bukan じんじゃ.", options: [{ jp: "おてら", romaji: "otera" }, { jp: "じんじゃ", romaji: "jinja" }, { jp: "きょうかい", romaji: "kyoukai" }, { jp: "しやくしょ", romaji: "shiyakusho" }], answer: 0, explain: "BENAR: おてら (otera) = kuil Buddha." },
      { id: "rkot_9", type: "mcq", badge: "Kota · Buku", prompt: "Tempat meminjam buku secara gratis di kota adalah...", promptRomaji: "図書館 = ?", sub: "Jangan tertukar dengan ほんや (toko buku).", options: [{ jp: "ほんや", romaji: "honya" }, { jp: "としょかん", romaji: "toshokan" }, { jp: "びじゅつかん", romaji: "bijutsukan" }, { jp: "はくぶつかん", romaji: "hakubutsukan" }], answer: 1, explain: "BENAR: としょかん (toshokan) = perpustakaan." },
      { id: "rkot_10", type: "mcq", badge: "Kota · Gereja", prompt: "「きょうかい」 (教会) adalah...", promptRomaji: "kyoukai", sub: "Tempat ibadah.", options: [{ jp: "gereja", romaji: "" }, { jp: "kantor polisi", romaji: "" }, { jp: "bank", romaji: "" }, { jp: "balai kota", romaji: "" }], answer: 0, explain: "BENAR: きょうかい (kyoukai) = gereja." }
    ]
  },

  // ==================== 16. DAFTAR PROFESI & PEKERJAAN (しょくぎょう) ====================
  {
    id: "profesi",
    icon: "👩‍💼",
    title: "Daftar Profesi & Pekerjaan (しょくぎょう)",
    refSource: "Reference Words Bab 15 Minna no Nihongo I",
    summary: "17 nama profesi penting untuk perkenalan diri, mensetsu, dan soal bacaan N5.",
    tip: "Banyak profesi memakai akhiran ～いん (員 = pegawai: かいしゃいん, てんいん, えきいん), ～し (師/士 = tenaga ahli bersertifikat: ちょうりし, びようし, べんごし, かんごし), atau Katakana.",
    groups: [
      {
        name: "Pegawai, Kantor & Layanan Publik (～いん・～し)",
        items: [
          { jp: "かいしゃいん / こうむいん", kanji: "会社員 / 公務員", romaji: "kaishain / koumuin", arti: "karyawan perusahaan / pegawai negeri (PNS)" },
          { jp: "ぎんこういん / えきいん / てんいん", kanji: "銀行員 / 駅員 / 店員", romaji: "ginkouin / ekiin / tenin", arti: "pegawai bank / petugas stasiun / pelayan toko" },
          { jp: "ちょうりし / びようし / うんてんしゅ", kanji: "調理師 / 美容師 / 運転手", romaji: "chourishi / biyoushi / untenshu", arti: "koki (juru masak) / penata rambut / sopir" },
          { jp: "けいさつかん / べんごし / きょうし", kanji: "警察官 / 弁護士 / 教師", romaji: "keisatsukan / bengoshi / kyoushi", arti: "polisi / pengacara / guru (sebutan profesi sendiri)" }
        ]
      },
      {
        name: "Medis, Riset & Profesi Modern",
        items: [
          { jp: "いしゃ / かんごし / けんきゅうしゃ", kanji: "医者 / 看護師 / 研究者", romaji: "isha / kangoshi / kenkyuusha", arti: "dokter / perawat / peneliti" },
          { jp: "エンジニア / デザイナー", kanji: "", romaji: "enjinia / dezainaa", arti: "insinyur (engineer) / desainer" },
          { jp: "スポーツせんしゅ / さっか / ジャーナリスト", kanji: "スポーツ選手 / 作家", romaji: "supootsu senshu / sakka / jaanarisuto", arti: "atlet olahraga / penulis novel / jurnalis" }
        ]
      }
    ],
    questions: [
      { id: "rprf_1", type: "mcq", badge: "Profesi · Ref. Bab 15", prompt: "Pasangan arti untuk 「こうむいん」 dan 「てんいん」 adalah...", promptRomaji: "koumuin & tenin", sub: "公務員 & 店員.", options: [{ jp: "PNS & pelayan toko", romaji: "" }, { jp: "dokter & perawat", romaji: "" }, { jp: "sopir & polisi", romaji: "" }, { jp: "koki & pengacara", romaji: "" }], answer: 0, explain: "BENAR: こうむいん = pegawai negeri, てんいん = pegawai/pelayan toko." },
      { id: "rprf_2", type: "mcq", badge: "Profesi · Tenaga Ahli", prompt: "「ちょうりし」 (調理師) adalah profesi...", promptRomaji: "chourishi", sub: "Bekerja di restoran / dapur.", options: [{ jp: "penata rambut", romaji: "" }, { jp: "koki / juru masak", romaji: "" }, { jp: "pengacara", romaji: "" }, { jp: "sopir bus", romaji: "" }], answer: 1, explain: "BENAR: ちょうりし = koki / juru masak bersertifikat." },
      { id: "rprf_3", type: "mcq", badge: "Profesi · Salon", prompt: "Orang yang pekerjaannya memotong & menata rambut di salon adalah...", promptRomaji: "美容師 = ?", sub: "Bekerja di びよういん.", options: [{ jp: "びようし", romaji: "biyoushi" }, { jp: "びょういん", romaji: "byouin" }, { jp: "べんごし", romaji: "bengoshi" }, { jp: "かんごし", romaji: "kangoshi" }], answer: 0, explain: "BENAR: びようし (biyoushi) = penata rambut." },
      { id: "rprf_4", type: "mcq", badge: "Profesi · Medis", prompt: "Di rumah sakit, asisten medis yang merawat pasien bersama dokter adalah...", promptRomaji: "看護師 = ?", sub: "Bedakan dengan いしゃ (dokter).", options: [{ jp: "かんごし", romaji: "kangoshi" }, { jp: "けいさつかん", romaji: "keisatsukan" }, { jp: "うんてんしゅ", romaji: "untenshu" }, { jp: "えきいん", romaji: "ekiin" }], answer: 0, explain: "BENAR: かんごし (kangoshi) = perawat." },
      { id: "rprf_5", type: "mcq", badge: "Profesi · Hukum", prompt: "「べんごし」 (弁護士) artinya...", promptRomaji: "bengoshi", sub: "Profesi hukum.", options: [{ jp: "hakim", romaji: "" }, { jp: "pengacara", romaji: "" }, { jp: "polisi", romaji: "" }, { jp: "peneliti", romaji: "" }], answer: 1, explain: "BENAR: べんごし = pengacara." },
      { id: "rprf_6", type: "mcq", badge: "Profesi · Transportasi", prompt: "Sopir taksi atau bus disebut...", promptRomaji: "運転手 = ?", sub: "うんてん = menyetir.", options: [{ jp: "うんてんしゅ", romaji: "untenshu" }, { jp: "えきいん", romaji: "ekiin" }, { jp: "こうむいん", romaji: "koumuin" }, { jp: "デザイナー", romaji: "dezainaa" }], answer: 0, explain: "BENAR: うんてんしゅ (untenshu) = pengemudi/sopir." },
      { id: "rprf_7", type: "mcq", badge: "Profesi · Stasiun", prompt: "Petugas yang membantu penumpang di stasiun kereta disebut...", promptRomaji: "駅員 = ?", sub: "えき + いん.", options: [{ jp: "てんいん", romaji: "tenin" }, { jp: "えきいん", romaji: "ekiin" }, { jp: "ぎんこういん", romaji: "ginkouin" }, { jp: "かいしゃいん", romaji: "kaishain" }], answer: 1, explain: "BENAR: えきいん (ekiin) = petugas stasiun." },
      { id: "rprf_8", type: "mcq", badge: "Profesi · Guru", prompt: "Saat menyebut profesi DIRI SENDIRI 'Saya guru' di hadapan orang lain, paling tepat memakai...", promptRomaji: "きょうし vs せんせい", sub: "Jangan meninggikan diri sendiri dengan せんせい!", options: [{ jp: "きょうし", romaji: "kyoushi" }, { jp: "せんせい", romaji: "sensei" }, { jp: "けんきゅうしゃ", romaji: "kenkyuusha" }, { jp: "さっか", romaji: "sakka" }], answer: 0, explain: "BENAR: きょうし (kyoushi) dipakai menyebut profesi guru untuk diri sendiri." },
      { id: "rprf_9", type: "mcq", badge: "Profesi · Olahraga", prompt: "「スポーツせんしゅ」 artinya...", promptRomaji: "supootsu senshu", sub: "せんしゅ = pemain/atlet.", options: [{ jp: "atlet / pemain olahraga", romaji: "" }, { jp: "jurnalis", romaji: "" }, { jp: "penulis buku", romaji: "" }, { jp: "desainer", romaji: "" }], answer: 0, explain: "BENAR: スポーツせんしゅ = atlet olahraga." },
      { id: "rprf_10", type: "mcq", badge: "Profesi · Seni & Tulis", prompt: "Pasangan arti 「さっか」 dan 「けんきゅうしゃ」 adalah...", promptRomaji: "sakka & kenkyuusha", sub: "作家 & 研究者.", options: [{ jp: "penulis & peneliti", romaji: "" }, { jp: "polisi & PNS", romaji: "" }, { jp: "koki & pegawai bank", romaji: "" }, { jp: "dokter & insinyur", romaji: "" }], answer: 0, explain: "BENAR: さっか = penulis/pengarang, けんきゅうしゃ = peneliti." }
    ]
  },

  // ==================== 17. ATM BANK, TELEPON DARURAT & KANTOR POS ====================
  {
    id: "atm_pos",
    icon: "🏧",
    title: "ATM Bank, Telepon Darurat & Kantor Pos (ATM・でんわ・てがみ)",
    refSource: "Reference Words Bab 4, 11 & 16 Minna no Nihongo I",
    summary: "Panduan tombol layar ATM Jepang, nomor telepon darurat/informasi penting, dan istilah pengiriman surat/paket pos.",
    tip: "Di ATM Jepang, 3 tombol yang paling sering dipakai adalah おひきだし (tarik tunai), おあずけいれ (setor tunai), dan ざんだかしょうかい (cek saldo). Jika salah tekan, tekan とりけし (batal)!",
    groups: [
      {
        name: "Tombol Layar ATM Bank Jepang (ATM の つかいかた — Ref. Bab 16)",
        items: [
          { jp: "おひきだし / おあずけいれ", kanji: "お引き出し / お預入れ", romaji: "ohikidashi / oazukeire", arti: "tarik tunai / setor tunai" },
          { jp: "おふりこみ / ざんだかしょうかい", kanji: "お振込み / 残高照会", romaji: "ofurikomi / zandaka shoukai", arti: "transfer bank / cek saldo" },
          { jp: "つうちょうきにゅう / あんしょうばんごう", kanji: "通帳記入 / 暗証番号", romaji: "tsuuchou kinyuu / anshou bangou", arti: "cetak buku tabungan / nomor PIN rahasia" },
          { jp: "きんがく / かくにん / とりけし", kanji: "金額 / 確認 / 取消", romaji: "kingaku / kakunin / torikeshi", arti: "jumlah uang / konfirmasi (OK) / batal" }
        ]
      },
      {
        name: "Nomor Telepon Darurat & Layanan Jepang (Ref. Bab 4)",
        items: [
          { jp: "110ばん (けいさつ) / 119ばん (きゅうきゅう・かじ)", kanji: "110番 / 119番", romaji: "hyaku-tou-ban / hyaku-juukyuu-ban", arti: "110: Polisi / 119: Ambulans & Pemadam Kebakaran" },
          { jp: "117ばん (じほう) / 177ばん (てんきよほう) / 104ばん", kanji: "117番 / 177番 / 104番", romaji: "117 / 177 / 104", arti: "117: Cek jam tepat / 177: Prakiraan cuaca / 104: Informasi nomor telepon" }
        ]
      },
      {
        name: "Kantor Pos & Pengiriman Surat/Paket (Ref. Bab 11)",
        items: [
          { jp: "はがき / きって / ふうとう", kanji: "葉書 / 切手 / 封筒", romaji: "hagaki / kitte / fuutou", arti: "kartu pos / prangko / amplop" },
          { jp: "こうくうびん (エアメール) / ふなびん", kanji: "航空便 / 船便", romaji: "koukuubin / funabin", arti: "pos udara (cepat) / pos laut (murah, lebih lama)" },
          { jp: "かきとめ / そくたつ / こづつみ", kanji: "書留 / 速達 / 小包", romaji: "kakitome / sokutatsu / kodzutsumi", arti: "surat tercatat / kilat ekspres / paket pos kecil" }
        ]
      }
    ],
    questions: [
      { id: "ratm_1", type: "mcq", badge: "ATM · Ref. Bab 16", prompt: "Untuk mengambil uang tunai dari ATM Jepang, tombol yang harus kamu tekan adalah...", promptRomaji: "お引き出し = ?", sub: "Lawan dari おあずけいれ (setor).", options: [{ jp: "おひきだし", romaji: "ohikidashi" }, { jp: "おあずけいれ", romaji: "oazukeire" }, { jp: "おふりこみ", romaji: "ofurikomi" }, { jp: "とりけし", romaji: "torikeshi" }], answer: 0, explain: "BENAR: おひきだし (ohikidashi) = tarik tunai." },
      { id: "ratm_2", type: "mcq", badge: "ATM · PIN & Saldo", prompt: "「あんしょうばんごう」 dan 「ざんだかしょうかい」 artinya...", promptRomaji: "anshou bangou & zandaka shoukai", sub: "暗証番号 & 残高照会.", options: [{ jp: "nomor PIN & cek saldo", romaji: "" }, { jp: "transfer & batal", romaji: "" }, { jp: "jumlah uang & cetak buku", romaji: "" }, { jp: "kartu ATM & buku tabungan", romaji: "" }], answer: 0, explain: "BENAR: あんしょうばんごう = PIN, ざんだかしょうかい = cek saldo." },
      { id: "ratm_3", type: "mcq", badge: "ATM · Tombol", prompt: "Kalau kamu salah memasukkan nominal uang di ATM, tombol untuk membatalkan adalah...", promptRomaji: "取消 = ?", sub: "Bukan かくにん (konfirmasi).", options: [{ jp: "かくにん", romaji: "kakunin" }, { jp: "とりけし", romaji: "torikeshi" }, { jp: "きんがく", romaji: "kingaku" }, { jp: "つうちょうきにゅう", romaji: "tsuuchou kinyuu" }], answer: 1, explain: "BENAR: とりけし (torikeshi) = batal." },
      { id: "ratm_4", type: "mcq", badge: "ATM · Transfer", prompt: "Istilah untuk melakukan transfer uang antar rekening di ATM adalah...", promptRomaji: "お振込み = ?", sub: "Penting untuk bayar sewa/tagihan di Jepang.", options: [{ jp: "おふりこみ", romaji: "ofurikomi" }, { jp: "おひきだし", romaji: "ohikidashi" }, { jp: "ざんだかしょうかい", romaji: "zandaka shoukai" }, { jp: "あんしょうばんごう", romaji: "anshou bangou" }], answer: 0, explain: "BENAR: おふりこみ (ofurikomi) = transfer bank." },
      { id: "ratm_5", type: "mcq", badge: "Darurat · Ref. Bab 4", prompt: "Saat terjadi kecelakaan lalu lintas dan butuh AMBULANS di Jepang, nomor yang ditekan adalah...", promptRomaji: "110 vs 119", sub: "110 = Polisi, 119 = Ambulans & Damkar.", options: [{ jp: "110ばん", romaji: "110" }, { jp: "119ばん", romaji: "119" }, { jp: "117ばん", romaji: "117" }, { jp: "177ばん", romaji: "177" }], answer: 1, explain: "BENAR: 119ばん untuk ambulans & pemadam kebakaran!" },
      { id: "ratm_6", type: "mcq", badge: "Telepon · Layanan", prompt: "Nomor telepon 「177ばん」 di Jepang digunakan untuk mendengar...", promptRomaji: "177", sub: "117 = jam, 177 = cuaca.", options: [{ jp: "prakiraan cuaca", romaji: "" }, { jp: "waktu / jam tepat", romaji: "" }, { jp: "polisi", romaji: "" }, { jp: "nomor telepon toko", romaji: "" }], answer: 0, explain: "BENAR: 177ばん = layanan prakiraan cuaca." },
      { id: "ratm_7", type: "mcq", badge: "Pos · Ref. Bab 11", prompt: "Pasangan arti 「こうくうびん」 dan 「ふなびん」 adalah...", promptRomaji: "koukuubin & funabin", sub: "航空便 & 船便.", options: [{ jp: "pos udara & pos laut", romaji: "" }, { jp: "surat tercatat & paket", romaji: "" }, { jp: "prangko & amplop", romaji: "" }, { jp: "kartu pos & kilat", romaji: "" }], answer: 0, explain: "BENAR: こうくうびん = pos udara (airmail), ふなびん = pos laut (surface mail)." },
      { id: "ratm_8", type: "mcq", badge: "Pos · Amplop", prompt: "Untuk memasukkan surat sebelum ditempeli prangko (きって), kita memakai...", promptRomaji: "封筒 = ?", sub: "はがき = kartu pos (tanpa amplop).", options: [{ jp: "ふうとう", romaji: "fuutou" }, { jp: "はがき", romaji: "hagaki" }, { jp: "かきとめ", romaji: "kakitome" }, { jp: "こづつみ", romaji: "kodzutsumi" }], answer: 0, explain: "BENAR: ふうとう (fuutou) = amplop." },
      { id: "ratm_9", type: "mcq", badge: "Pos · Cepat", prompt: "Kalau ingin surat sampai lebih cepat (ekspres kilat), kamu meminta...", promptRomaji: "速達 = ?", sub: "そく = cepat.", options: [{ jp: "そくたつ", romaji: "sokutatsu" }, { jp: "ふなびん", romaji: "funabin" }, { jp: "きんがく", romaji: "kingaku" }, { jp: "かきとめ", romaji: "kakitome" }], answer: 0, explain: "BENAR: そくたつ (sokutatsu) = layanan kilat ekspres." },
      { id: "ratm_10", type: "mcq", badge: "ATM · Konfirmasi", prompt: "Sebelum ATM memproses transaksi, layar meminta kamu menekan tombol konfirmasi OK bertuliskan...", promptRomaji: "確認 = ?", sub: "Bukan とりけし.", options: [{ jp: "かくにん", romaji: "kakunin" }, { jp: "とりけし", romaji: "torikeshi" }, { jp: "おあずけいれ", romaji: "oazukeire" }, { jp: "ふなびん", romaji: "funabin" }], answer: 0, explain: "BENAR: かくにん (kakunin) = konfirmasi / OK." }
    ]
  },

  // ==================== 18. JALAN RAYA, ARAH & RAMBU LALU LINTAS ====================
  {
    id: "lalu_lintas",
    icon: "🚦",
    title: "Jalan Raya, Arah & Rambu Lalu Lintas (どうろ・こうつう)",
    refSource: "Reference Words Bab 23 Minna no Nihongo I",
    summary: "Kosakata petunjuk jalan (pasangan pola と Bab 23) serta rambu lalu lintas paling sering ditemui di Jepang.",
    tip: "Gabungkan dengan pola Bab 23: 「しんごうを みぎへ まがると、はしが あります」(Kalau belok kanan di lampu merah, ada jembatan)!",
    groups: [
      {
        name: "Bagian Jalan & Penunjuk Arah (みちあんない)",
        items: [
          { jp: "こうさてん / しんごう / かど", kanji: "交差点 / 信号 / 角", romaji: "kousaten / shingou / kado", arti: "persimpangan / lampu lalu lintas / tikungan sudut jalan" },
          { jp: "おうだんほどう / ほどうきょう / はし", kanji: "横断歩道 / 歩道橋 / 橋", romaji: "oudan hodou / hodoukyou / hashi", arti: "zebra cross / jembatan penyeberangan / jembatan" },
          { jp: "ちゅうしゃじょう / ちゅうりんじょう / たてもの", kanji: "駐車場 / 駐輪場 / 建物", romaji: "chuushajou / chuurinjou / tatemono", arti: "parkir mobil / parkir sepeda / gedung" }
        ]
      },
      {
        name: "Rambu Lalu Lintas Umum di Jepang (ひょうしき)",
        items: [
          { jp: "とまれ", kanji: "止まれ", romaji: "tomare", arti: "BERHENTI! (rambu segitiga merah)" },
          { jp: "しんにゅうきんし / つうこうどめ", kanji: "進入禁止 / 通行止め", romaji: "shinnyuu kinshi / tsuukoudome", arti: "dilarang masuk / jalan ditutup" },
          { jp: "いっぽうつうこう / ちゅうしゃきんし", kanji: "一方通行 / 駐車禁止", romaji: "ippou tsuukou / chuusha kinshi", arti: "satu arah / dilarang parkir" }
        ]
      }
    ],
    questions: [
      { id: "rll_1", type: "mcq", badge: "Jalan · Ref. Bab 23", prompt: "「こうさてん」 dan 「しんごう」 artinya...", promptRomaji: "kousaten & shingou", sub: "交差点 & 信号.", options: [{ jp: "persimpangan & lampu lalu lintas", romaji: "" }, { jp: "jembatan & parkir sepeda", romaji: "" }, { jp: "trotoar & rambu berhenti", romaji: "" }, { jp: "tikungan & stasiun", romaji: "" }], answer: 0, explain: "BENAR: こうさてん = persimpangan, しんごう = lampu lalu lintas." },
      { id: "rll_2", type: "mcq", badge: "Jalan · Penyeberangan", prompt: "Jalur garis putih di jalan untuk pejalan kaki menyeberang (zebra cross) adalah...", promptRomaji: "横断歩道 = ?", sub: "おうだん = menyeberang.", options: [{ jp: "おうだんほどう", romaji: "oudan hodou" }, { jp: "ほどうきょう", romaji: "hodoukyou" }, { jp: "ちゅうりんじょう", romaji: "chuurinjou" }, { jp: "かど", romaji: "kado" }], answer: 0, explain: "BENAR: おうだんほどう (oudan hodou) = zebra cross." },
      { id: "rll_3", type: "mcq", badge: "Jalan · Parkir", prompt: "Bedakan! Tempat parkir khusus SEPEDA di dekat stasiun Jepang disebut...", promptRomaji: "駐輪場 vs 駐車場", sub: "輪 (りん) = roda sepeda!", options: [{ jp: "ちゅうしゃじょう", romaji: "chuushajou" }, { jp: "ちゅうりんじょう", romaji: "chuurinjou" }, { jp: "こうさてん", romaji: "kousaten" }, { jp: "つうこうどめ", romaji: "tsuukoudome" }], answer: 1, explain: "BENAR: ちゅうりんじょう = parkir sepeda, ちゅうしゃじょう = parkir mobil." },
      { id: "rll_4", type: "mcq", badge: "Rambu · Wajib", prompt: "Rambu segitiga merah bertuliskan 「止まれ (とまれ)」 berarti...", promptRomaji: "tomare", sub: "Banyak di persimpangan kecil Jepang.", options: [{ jp: "berhenti sepenuhnya", romaji: "" }, { jp: "dilarang parkir", romaji: "" }, { jp: "satu arah", romaji: "" }, { jp: "jalan ditutup", romaji: "" }], answer: 0, explain: "BENAR: とまれ = berhenti!" },
      { id: "rll_5", type: "mcq", badge: "Rambu · Arah", prompt: "Rambu 「一方通行 (いっぽうつうこう)」 artinya...", promptRomaji: "ippou tsuukou", sub: "一方 = satu arah.", options: [{ jp: "satu arah", romaji: "" }, { jp: "dilarang masuk", romaji: "" }, { jp: "belok kanan saja", romaji: "" }, { jp: "batas kecepatan", romaji: "" }], answer: 0, explain: "BENAR: いっぽうつうこう = jalan satu arah." },
      { id: "rll_6", type: "mcq", badge: "Rambu · Larangan", prompt: "「駐車禁止 (ちゅうしゃきんし)」 melarang kita untuk...", promptRomaji: "chuusha kinshi", sub: "きんし = dilarang.", options: [{ jp: "memarkir mobil", romaji: "" }, { jp: "menyeberang jalan", romaji: "" }, { jp: "berjalan lurus", romaji: "" }, { jp: "berhenti di lampu merah", romaji: "" }], answer: 0, explain: "BENAR: ちゅうしゃきんし = dilarang parkir!" },
      { id: "rll_7", type: "mcq", badge: "Rambu · Tutup", prompt: "Jika ada perbaikan jalan sehingga tidak boleh dilewati, terpasang papan...", promptRomaji: "通行止め = ?", sub: "つうこう = lalu lintas.", options: [{ jp: "つうこうどめ", romaji: "tsuukoudome" }, { jp: "いっぽうつうこう", romaji: "ippou tsuukou" }, { jp: "おうだんほどう", romaji: "oudan hodou" }, { jp: "かど", romaji: "kado" }], answer: 0, explain: "BENAR: つうこうどめ (tsuukoudome) = jalan ditutup." },
      { id: "rll_8", type: "mcq", badge: "Jalan · Jembatan", prompt: "「ほどうきょう」 (歩道橋) adalah...", promptRomaji: "hodoukyou", sub: "ほどう (trotoar) + きょう (jembatan).", options: [{ jp: "jembatan penyeberangan orang (JPO)", romaji: "" }, { jp: "zebra cross", romaji: "" }, { jp: "parkir mobil", romaji: "" }, { jp: "sudut jalan", romaji: "" }], answer: 0, explain: "BENAR: ほどうきょう = jembatan penyeberangan orang." },
      { id: "rll_9", type: "mcq", badge: "Jalan · Sudut", prompt: "「みぎの （　　） を まがって ください」 (Tolong belok di SUDUT kanan).", promptRomaji: "sudut = ?", sub: "角.", options: [{ jp: "かど", romaji: "kado" }, { jp: "はし", romaji: "hashi" }, { jp: "しんごう", romaji: "shingou" }, { jp: "とまれ", romaji: "tomare" }], answer: 0, explain: "BENAR: かど (kado) = sudut/pojok jalan." },
      { id: "rll_10", type: "mcq", badge: "Rambu · Masuk", prompt: "「進入禁止 (しんにゅうきんし)」 artinya...", promptRomaji: "shinnyuu kinshi", sub: "Tanda bulat merah dengan garis putih horizontal.", options: [{ jp: "dilarang masuk", romaji: "" }, { jp: "dilarang merokok", romaji: "" }, { jp: "dilarang memotret", romaji: "" }, { jp: "bebas parkir", romaji: "" }], answer: 0, explain: "BENAR: しんにゅうきんし = dilarang masuk." }
    ]
  },

  // ==================== 19. DEPARTMENT STORE, HARI LIBUR & FESTIVAL JEPANG ====================
  {
    id: "depato_libur",
    icon: "🏬",
    title: "Department Store, Hari Libur & Festival Jepang (デパート・しゅくじつ・まつり)",
    refSource: "Reference Words Bab 3, 5, 12 & 19 Minna no Nihongo I",
    summary: "Lantai & bagian belanja department store Jepang, hari libur nasional, perayaan musiman, dan budaya tradisional.",
    tip: "Di department store Jepang, makanan lezat (depachika) hampir selalu berada di ちかいっかい (B1F), dan taman/atap ada di おくじょう (RF)!",
    groups: [
      {
        name: "Lantai & Bagian Department Store (Ref. Bab 3)",
        items: [
          { jp: "ちかいっかい (B1F) / いっかい (1F) / おくじょう (RF)", kanji: "地下一階 / 一階 / 屋上", romaji: "chika ikkai / ikkai / okujou", arti: "basement 1 / lantai 1 / atap gedung" },
          { jp: "しょくりょうひん / けしょうひん", kanji: "食料品 / 化粧品", romaji: "shokuryouhin / keshouhin", arti: "bahan makanan & bento / kosmetik" },
          { jp: "しんしふく / ふじんふく / こどもふく / スポーツようひん", kanji: "紳士服 / 婦人服 / 子供服", romaji: "shinshifuku / fujinfuku / kodomofuku / supootsu youhin", arti: "baju pria / baju wanita / baju anak / alat olahraga" }
        ]
      },
      {
        name: "Hari Libur Nasional Jepang (しゅくじつ — Ref. Bab 5)",
        items: [
          { jp: "がんじつ (1/1) / せいじんのひ", kanji: "元日 / 成人の日", romaji: "ganjitsu / seijin no hi", arti: "Tahun Baru (1 Jan) / Hari Kedewasaan (Senin ke-2 Jan)" },
          { jp: "しゅんぶんのひ / こどものひ (5/5)", kanji: "春分の日 / こどもの日", romaji: "shunbun no hi / kodomo no hi", arti: "Ekuinoks Musim Semi / Hari Anak (5 Mei)" },
          { jp: "うみのひ / やまのひ / けいろうのひ", kanji: "海の日 / 山の日 / 敬老の日", romaji: "umi no hi / yama no hi / keirou no hi", arti: "Hari Laut / Hari Gunung / Hari Menghormati Lansia" },
          { jp: "ぶんかのひ (11/3) / てんのうたんじょうび (2/23)", kanji: "文化の日 / 天皇誕生日", romaji: "bunka no hi / tennou tanjoubi", arti: "Hari Kebudayaan / Hari Ulang Tahun Kaisar" }
        ]
      },
      {
        name: "Festival & Budaya Tradisional (Ref. Bab 12 & 19)",
        items: [
          { jp: "おしょうがつ / せつぶん / ひなまつり", kanji: "お正月 / 節分 / 雛祭り", romaji: "oshougatsu / setsubun / hinamatsuri", arti: "Tahun Baru / lempar kacang usir roh jahat / festival boneka anak perempuan (3/3)" },
          { jp: "おはなみ / たなばた / おぼん / おおみそか", kanji: "お花見 / 七夕 / お盆 / 大晦日", romaji: "ohanami / tanabata / obon / oomisoka", arti: "lihat sakura / festival bintang (7/7) / libur arwah leluhur (Ags) / malam pergantian tahun (31/12)" },
          { jp: "さどう / かどう / しょどう / かぶき / おりがみ / しょうぎ", kanji: "茶道 / 華道 / 書道 / 歌舞伎 / 将棋", romaji: "sadou / kadou / shodou / kabuki / origami / shougi", arti: "upacara teh / merangkai bunga / kaligrafi / teater kabuki / lipat kertas / catur Jepang" }
        ]
      }
    ],
    questions: [
      { id: "rdep_1", type: "mcq", badge: "Depato · Ref. Bab 3", prompt: "Lantai paling bawah (B1F) di department store Jepang yang terkenal menjual bento & kue adalah...", promptRomaji: "地下一階 = ?", sub: "Lawan dari おくじょう (atap).", options: [{ jp: "ちかいっかい", romaji: "chika ikkai" }, { jp: "おくじょう", romaji: "okujou" }, { jp: "いっかい", romaji: "ikkai" }, { jp: "さんがい", romaji: "sangai" }], answer: 0, explain: "BENAR: ちかいっかい (chika ikkai) = lantai basement 1 (B1F)." },
      { id: "rdep_2", type: "mcq", badge: "Depato · Bagian", prompt: "Pasangan arti 「けしょうひん」 dan 「しょくりょうひん」 adalah...", promptRomaji: "keshouhin & shokuryouhin", sub: "化粧品 & 食料品.", options: [{ jp: "kosmetik & bahan makanan", romaji: "" }, { jp: "baju pria & baju wanita", romaji: "" }, { jp: "alat tulis & mainan", romaji: "" }, { jp: "sepatu & tas", romaji: "" }], answer: 0, explain: "BENAR: けしょうひん = kosmetik, しょくりょうひん = bahan makanan." },
      { id: "rdep_3", type: "mcq", badge: "Depato · Pakaian", prompt: "Bagian lantai yang menjual baju wanita (pakaian ibu/perempuan) adalah...", promptRomaji: "婦人服 = ?", sub: "しんし = pria, ふじん = wanita.", options: [{ jp: "しんしふく", romaji: "shinshifuku" }, { jp: "ふじんふく", romaji: "fujinfuku" }, { jp: "こどもふく", romaji: "kodomofuku" }, { jp: "おくじょう", romaji: "okujou" }], answer: 1, explain: "BENAR: ふじんふく = pakaian wanita." },
      { id: "rdep_4", type: "mcq", badge: "Libur · Ref. Bab 5", prompt: "Tanggal 5 Mei adalah 「こどものひ」, yaitu hari libur...", promptRomaji: "kodomo no hi", sub: "Biasa ada bendera ikan koinobori.", options: [{ jp: "Hari Anak-anak", romaji: "" }, { jp: "Hari Gunung", romaji: "" }, { jp: "Hari Laut", romaji: "" }, { jp: "Hari Kebudayaan", romaji: "" }], answer: 0, explain: "BENAR: こどものひ = Hari Anak-anak (5 Mei)." },
      { id: "rdep_5", type: "mcq", badge: "Libur · Lansia", prompt: "「けいろうのひ」 (敬老の日) artinya...", promptRomaji: "keirou no hi", sub: "老 = orang tua / lansia.", options: [{ jp: "Hari Menghormati Lansia", romaji: "" }, { jp: "Hari Kedewasaan", romaji: "" }, { jp: "Tahun Baru", romaji: "" }, { jp: "Hari Ulang Tahun Kaisar", romaji: "" }], answer: 0, explain: "BENAR: けいろうのひ = Hari Menghormati Lansia." },
      { id: "rdep_6", type: "mcq", badge: "Festival · Ref. Bab 12", prompt: "Tradisi melihat bunga sakura mekar sambil piknik di bawah pohon disebut...", promptRomaji: "お花見 = ?", sub: "はな = bunga, み = melihat.", options: [{ jp: "おはなみ", romaji: "ohanami" }, { jp: "たなばた", romaji: "tanabata" }, { jp: "おぼん", romaji: "obon" }, { jp: "せつぶん", romaji: "setsubun" }], answer: 0, explain: "BENAR: おはなみ (ohanami) = menikmati bunga sakura." },
      { id: "rdep_7", type: "mcq", badge: "Festival · Akhir Tahun", prompt: "Malam tanggal 31 Desember (malam pergantian tahun di Jepang) disebut...", promptRomaji: "大晦日 = ?", sub: "Biasa makan toshikoshi soba.", options: [{ jp: "おおみそか", romaji: "oomisoka" }, { jp: "がんじつ", romaji: "ganjitsu" }, { jp: "ひなまつり", romaji: "hinamatsuri" }, { jp: "おぼん", romaji: "obon" }], answer: 0, explain: "BENAR: おおみそか (oomisoka) = malam tahun baru (31 Des)." },
      { id: "rdep_8", type: "mcq", badge: "Budaya · Ref. Bab 19", prompt: "Pasangan arti 「さどう」, 「かどう」, dan 「しょどう」 adalah...", promptRomaji: "sadou, kadou, shodou", sub: "茶道, 華道, 書道.", options: [{ jp: "upacara teh, merangkai bunga, kaligrafi", romaji: "" }, { jp: "catur Jepang, karate, sumo", romaji: "" }, { jp: "teater kabuki, origami, judo", romaji: "" }, { jp: "festival bintang, sakura, obon", romaji: "" }], answer: 0, explain: "BENAR: さどう = upacara teh, かどう = merangkai bunga (ikebana), しょどう = kaligrafi." },
      { id: "rdep_9", type: "mcq", badge: "Budaya · Permainan", prompt: "Permainan papan catur tradisional Jepang disebut...", promptRomaji: "将棋 = ?", sub: "Bukan おりがみ.", options: [{ jp: "しょうぎ", romaji: "shougi" }, { jp: "かぶき", romaji: "kabuki" }, { jp: "おりがみ", romaji: "origami" }, { jp: "ひなまつり", romaji: "hinamatsuri" }], answer: 0, explain: "BENAR: しょうぎ (shougi) = catur tradisional Jepang." },
      { id: "rdep_10", type: "mcq", badge: "Festival · Musim Panas", prompt: "Festival bintang tanggal 7 Juli di mana orang menulis harapan di kertas warna-warni adalah...", promptRomaji: "七夕 = ?", sub: "Dipasang di ranting bambu.", options: [{ jp: "たなばた", romaji: "tanabata" }, { jp: "せつぶん", romaji: "setsubun" }, { jp: "ひなまつり", romaji: "hinamatsuri" }, { jp: "おしょうがつ", romaji: "oshougatsu" }], answer: 0, explain: "BENAR: たなばた (tanabata) = festival bintang 7 Juli." }
    ]
  },

  // ==================== 20. GERAKAN TUBUH, SAPAAN ORANG, BERITA & TAHAPAN HIDUP ====================
  {
    id: "aksi_sapaan",
    icon: "🏃",
    title: "Gerakan Tubuh, Sapaan Orang, Berita & Tahapan Hidup (うごき・よびかた・じんせい)",
    refSource: "Reference Words Bab 18, 20, 21, 24 & 25 Minna no Nihongo I",
    summary: "Kumpulan kata kerja gerakan dasar, cara memanggil orang dengan tepat, kosakata berita/bencana, hadiah, & siklus hidup.",
    tip: "Hati-hati memanggil orang asing di Jepang: pakai ～さん / おにいさん / おばさん sesuai konteks, dan JANGAN sembarangan memakai きみ atau おれ ke orang yang belum akrab atau atasan!",
    groups: [
      {
        name: "Gerakan Tubuh / Aksi Fisik (うごき — Ref. Bab 18)",
        items: [
          { jp: "とぶ / のぼる / はしる / およぐ", kanji: "飛ぶ / 登る / 走る / 泳ぐ", romaji: "tobu / noboru / hashiru / oyogu", arti: "melompat/terbang / memanjat/mendaki / berlari / berenang" },
          { jp: "ける / なげる / たたく / ひく / おす", kanji: "蹴る / 投げる / 叩く / 引く / 押す", romaji: "keru / nageru / tataku / hiku / osu", arti: "menendang / melempar / memukul/menepuk / menarik / mendorong" },
          { jp: "まげる / ころぶ / ふりむく", kanji: "曲げる / 転ぶ / 振り向く", romaji: "mageru / korobu / furimuku", arti: "menekuk / terjatuh/terpeleset / menoleh ke belakang" }
        ]
      },
      {
        name: "Sapaan & Panggilan Orang (ひとを よぶ とき — Ref. Bab 20)",
        items: [
          { jp: "～さん / ～ちゃん / ～くん / ～せんせい", kanji: "～先生", romaji: "~san / ~chan / ~kun / ~sensei", arti: "sopan umum / akrab (anak/cewek) / anak laki-laki & junior / guru-dokter" },
          { jp: "おにいさん / おねえさん / おじさん / おばさん", kanji: "お兄さん / お姉さん", romaji: "oniisan / oneesan / ojisan / obasan", arti: "panggilan ramah ke mas / mbak / bapak / ibu" },
          { jp: "ぼく / きみ / おれ (Kasual — Laki-laki/Teman)", kanji: "僕 / 君 / 俺", romaji: "boku / kimi / ore", arti: "aku (cowok sopan) / kamu (ke teman/junior) / gue (sangat kasual)" }
        ]
      },
      {
        name: "Berita, Bencana, Hadiah & Siklus Hidup (Ref. Bab 21, 24 & 25)",
        items: [
          { jp: "せいじ / けいざい / せんきょ / ニュース", kanji: "政治 / 経済 / 選挙", romaji: "seiji / keizai / senkyo / nyuusu", arti: "politik / ekonomi / pemilu / berita" },
          { jp: "じこ / じけん / じしん / たいふう / てんきよほう", kanji: "事故 / 事件 / 地震 / 台風 / 天気予報", romaji: "jiko / jiken / jishin / taifuu / tenki yohou", arti: "kecelakaan / kasus kriminal / gempa bumi / topan / prakiraan cuaca" },
          { jp: "しゅっさんいわい / けっこんいわい / おみまい / おみやげ", kanji: "出産祝い / 結婚祝い / お見舞い / お土産", romaji: "shussan iwai / kekkon iwai / omimai / omiyage", arti: "hadiah kelahiran / hadiah nikah / bingkisan jenguk sakit / oleh-oleh" },
          { jp: "おちゅうげん / おせいぼ / おとしだま", kanji: "お中元 / お歳暮 / お年玉", romaji: "ochuugen / oseibo / otoshidama", arti: "hadiah pertengahan tahun / hadiah akhir tahun / uang angpao Tahun Baru" },
          { jp: "うまれます → にゅうがく → そつぎょう → しゅうしょく → けっこん → ていねん", kanji: "生まれます・入学・卒業・就職・結婚・定年", romaji: "umaremasu → nyuugaku → sotsugyou → shuushoku → kekkon → teinen", arti: "lahir → masuk sekolah → lulus → dapat kerja → menikah → pensiun" }
        ]
      }
    ],
    questions: [
      { id: "raks_1", type: "mcq", badge: "Gerakan · Ref. Bab 18", prompt: "Pasangan arti 「なげる」 dan 「ける」 adalah...", promptRomaji: "nageru & keru", sub: "Sering muncul dalam olahraga baseball/sepak bola.", options: [{ jp: "melempar & menendang", romaji: "" }, { jp: "menarik & mendorong", romaji: "" }, { jp: "melompat & berenang", romaji: "" }, { jp: "menekuk & terjatuh", romaji: "" }], answer: 0, explain: "BENAR: なげる = melempar, ける = menendang." },
      { id: "raks_2", type: "mcq", badge: "Gerakan · Ref. Bab 18", prompt: "「ころぶ」 (転ぶ) artinya...", promptRomaji: "korobu", sub: "Hati-hati saat jalan licin/bersalju.", options: [{ jp: "terjatuh / terpeleset", romaji: "" }, { jp: "berlari cepat", romaji: "" }, { jp: "menoleh ke belakang", romaji: "" }, { jp: "mendaki gunung", romaji: "" }], answer: 0, explain: "BENAR: ころぶ = terjatuh / terpeleset." },
      { id: "raks_3", type: "mcq", badge: "Sapaan · Ref. Bab 20", prompt: "Saat memanggil nama sendiri maupun rekan kerja baru secara sopan dan netral, akhiran yang wajib dipakai adalah...", promptRomaji: "~san vs ~chan / ~kun", sub: "Standar umum di kantor & perkenalan.", options: [{ jp: "～さん", romaji: "~san" }, { jp: "～ちゃん", romaji: "~chan" }, { jp: "きみ", romaji: "kimi" }, { jp: "おれ", romaji: "ore" }], answer: 0, explain: "BENAR: ～さん adalah akhiran sopan standar di segala situasi." },
      { id: "raks_4", type: "mcq", badge: "Berita · Ref. Bab 21", prompt: "「じしん」 (地震) dan 「たいふう」 (台風) adalah berita tentang...", promptRomaji: "jishin & taifuu", sub: "Bencana alam yang sering terjadi di Jepang.", options: [{ jp: "gempa bumi & topan", romaji: "" }, { jp: "politik & ekonomi", romaji: "" }, { jp: "pemilu & kecelakaan", romaji: "" }, { jp: "kasus kriminal & cuaca cerah", romaji: "" }], answer: 0, explain: "BENAR: じしん = gempa bumi, たいふう = badai topan." },
      { id: "raks_5", type: "mcq", badge: "Berita · Ref. Bab 21", prompt: "Pasangan arti 「じこ」 dan 「せんきょ」 adalah...", promptRomaji: "jiko & senkyo", sub: "事故 & 選挙.", options: [{ jp: "kecelakaan & pemilu", romaji: "" }, { jp: "ekonomi & politik", romaji: "" }, { jp: "gempa & banjir", romaji: "" }, { jp: "berita & koran", romaji: "" }], answer: 0, explain: "BENAR: じこ = kecelakaan, せんきょ = pemilihan umum." },
      { id: "raks_6", type: "mcq", badge: "Hadiah · Ref. Bab 24", prompt: "Uang hadiah/angpao yang diberikan kepada anak-anak saat Tahun Baru di Jepang disebut...", promptRomaji: "お年玉 = ?", sub: "Tradisi tiap bulan Januari.", options: [{ jp: "おとしだま", romaji: "otoshidama" }, { jp: "おみまい", romaji: "omimai" }, { jp: "おちゅうげん", romaji: "ochuugen" }, { jp: "おみやげ", romaji: "omiyage" }], answer: 0, explain: "BENAR: おとしだま (otoshidama) = uang angpao Tahun Baru." },
      { id: "raks_7", type: "mcq", badge: "Hadiah · Sakit", prompt: "Saat menjenguk teman yang sedang dirawat di rumah sakit, bingkisan yang dibawa disebut...", promptRomaji: "お見舞い = ?", sub: "Bedakan dengan おみやげ (oleh-oleh liburan).", options: [{ jp: "おみまい", romaji: "omimai" }, { jp: "おみやげ", romaji: "omiyage" }, { jp: "しゅっさんいわい", romaji: "shussan iwai" }, { jp: "おせいぼ", romaji: "oseibo" }], answer: 0, explain: "BENAR: おみまい (omimai) = hadiah/kunjungan jenguk orang sakit." },
      { id: "raks_8", type: "mcq", badge: "Hadiah · Musim", prompt: "Pasangan tradisi hadiah musiman 「おちゅうげん」 dan 「おせいぼ」 diberikan pada...", promptRomaji: "ochuugen & oseibo", sub: "Ucapan terima kasih ke atasan/relasi.", options: [{ jp: "pertengahan tahun & akhir tahun", romaji: "" }, { jp: "pernikahan & kelahiran", romaji: "" }, { jp: "kelulusan & masuk sekolah", romaji: "" }, { jp: "ulang tahun & wisuda", romaji: "" }], answer: 0, explain: "BENAR: おちゅうげん = pertengahan tahun (Juli), おせいぼ = akhir tahun (Desember)." },
      { id: "raks_9", type: "mcq", badge: "Hidup · Ref. Bab 25", prompt: "Urutan tahapan hidup 「しゅうしょく → けっこん → ていねん」 artinya...", promptRomaji: "shuushoku → kekkon → teinen", sub: "就職 → 結婚 → 定年.", options: [{ jp: "dapat kerja → menikah → pensiun", romaji: "" }, { jp: "lahir → lulus → masuk sekolah", romaji: "" }, { jp: "masuk kuliah → lulus → lahir", romaji: "" }, { jp: "pensiun → menikah → kerja", romaji: "" }], answer: 0, explain: "BENAR: しゅうしょく = dapat kerja, けっこん = menikah, ていねん = pensiun." },
      { id: "raks_10", type: "mcq", badge: "Aksi · Menoleh", prompt: "「ふりむく」 (振り向く) berarti...", promptRomaji: "furimuku", sub: "Saat dipanggil dari belakang.", options: [{ jp: "menoleh ke belakang", romaji: "" }, { jp: "melompat ke depan", romaji: "" }, { jp: "duduk bersila", romaji: "" }, { jp: "menarik pintu", romaji: "" }], answer: 0, explain: "BENAR: ふりむく = menoleh ke belakang." }
    ]
  },

  // ==================== 21. LAMPIRAN MASTER: KONJUGASI, PARTIKEL & TRANSITIF/INTRANSITIF ====================
  {
    id: "konjugasi_partikel",
    icon: "🧩",
    title: "Lampiran Master: 6 Bentuk Kata Kerja, Partikel Penjebak & Kata Sifat",
    refSource: "Lampiran IV & V Minna no Nihongo I (Bab 1–25)",
    summary: "Rujukan ringkas sekali lihat + kuis khusus untuk 6 bentuk kata kerja (Grup I/II/III), 4 kontras partikel rawan tertukar, dan 3 sifat な penjebak.",
    tip: "Kuasai 3 bentuk kunci (て・ない・辞書) untuk Grup I terlebih dahulu: begitu て形 (te) beres, た形 (ta) tinggal ganti て→た dan で→だ!",
    groups: [
      {
        name: "6 Bentuk Konjugasi Kata Kerja N5 (Grup I, II, & III)",
        items: [
          { jp: "Grup I (い/ち/り → って・った)", kanji: "買います / 待ちます / 帰ります", romaji: "kaimasu → katte / kawanai / kau / katta", arti: "V-i/chi/ri berubah jadi ～って (te), ～った (ta), dan ～わない (khusus い → わ!)" },
          { jp: "Grup I (み/び/に → んで・んだ)", kanji: "飲みます / 遊びます / 死にます", romaji: "nomimasu → nonde / nomanai / nomu / nonda", arti: "V-mi/bi/ni berubah jadi ～んで (de), ～んだ (da)" },
          { jp: "Grup I (き → いて, ぎ → いで, し → して)", kanji: "書きます / 泳ぎます / 話します", romaji: "kakimasu → kaite | oyogimasu → oyoide | ikimasu → itte (khusus!)", arti: "Waspadai pengecualian wajib: 行きます → いって / いった!" },
          { jp: "Grup II (Buang ます + akhiran)", kanji: "食べます / 見ます / 起きます", romaji: "tabemasu → tabete / tabenai / taberu / tabeta", arti: "Paling gampang! Cukup lepas ます lalu tempel て / ない / る / た" },
          { jp: "Grup III (Hanya 2 kata: します & きます)", kanji: "します / 来ます", romaji: "shimasu → shite / shinai / suru / shita | kimasu → kite / konai / kuru / kita", arti: "Perhatikan bacaan き → こ pada こない (tidak datang)!" }
        ]
      },
      {
        name: "4 Pasangan Partikel Penjebak N5 (Wajib Hafal Kontrasnya!)",
        items: [
          { jp: "に (diam / titik waktu) vs で (aksi / alat)", kanji: "に vs で", romaji: "ni vs de", arti: "つくえに あります (ada diam) · レストランで たべます (aksi di tempat) · バスで いきます (alat)" },
          { jp: "は (topik) vs が (subjek baru / suka-bisa-ada)", kanji: "は vs が", romaji: "wa vs ga", arti: "わたしは インドネシア人です (topik) · コーヒーが すきです / わかります / あります" },
          { jp: "を (objek aksi / melintas) vs に (masuk / bertemu)", kanji: "を vs に", romaji: "o vs ni", arti: "こうえんを さんぽします / でんしゃを おります ↔ でんしゃに のります / ともだちに あいます" },
          { jp: "～から (alasan) vs ～まで (sampai batas)", kanji: "から vs まで", romaji: "kara vs made", arti: "9じから 5じまで (rentang waktu) · あめが ふりますから (karena hujan)" }
        ]
      },
      {
        name: "3 Kata Sifat な Berujung Bunyi -i & Pengecualian いい",
        items: [
          { jp: "きれい / ゆうめい / きらい (+ な)", kanji: "綺麗 / 有名 / 嫌い", romaji: "kirei / yuumei / kirai (+ na)", arti: "Ketiganya kata sifat な! Negatif: じゃありません (BUKAN くない!)" },
          { jp: "いい (よい) → よくない / よかった / よくて", kanji: "良い", romaji: "ii (yoi) → yokunai / yokatta / yokute", arti: "Semua perubahan いい WAJIB memakai akar よ (yo)!" }
        ]
      }
    ],
    questions: [
      { id: "rkon_1", type: "mcq", badge: "Konjugasi · Pengecualian", prompt: "Bentuk て形 (te-kei) dan た形 (ta-kei) yang benar untuk 「いきます (pergi)」 adalah...", promptRomaji: "ikimasu → ?", sub: "Pengecualian wajib Grup I!", options: [{ jp: "いいて ・ いいた", romaji: "iite · iita" }, { jp: "いって ・ いった", romaji: "itte · itta" }, { jp: "いで ・ いだ", romaji: "ide · ida" }, { jp: "いきって ・ いきた", romaji: "ikitte · ikita" }], answer: 1, explain: "BENAR: いって / いった (satu-satunya pengecualian di pola ～き!)." },
      { id: "rkon_2", type: "mcq", badge: "Konjugasi · Grup III", prompt: "Bentuk ない形 (negatif biasa) untuk 「きます (datang)」 adalah...", promptRomaji: "kimasu → ?", sub: "Bunyi depan berubah dari ki ke ko!", options: [{ jp: "きない", romaji: "kinai" }, { jp: "こない", romaji: "konai" }, { jp: "くらない", romaji: "kuranai" }, { jp: "かいない", romaji: "kainai" }], answer: 1, explain: "BENAR: きます → こない (konai)." },
      { id: "rkon_3", type: "mcq", badge: "Konjugasi · Grup I (い)", prompt: "Bentuk ない形 (negatif biasa) untuk 「かいます (membeli)」 adalah...", promptRomaji: "kaimasu → ?", sub: "Huruf い berubah menjadi わ, bukan あ!", options: [{ jp: "かあない", romaji: "kaanai" }, { jp: "かわない", romaji: "kawanai" }, { jp: "かない", romaji: "kanai" }, { jp: "かえない", romaji: "kaenai" }], answer: 1, explain: "BENAR: かいます → かわない (kawanai)." },
      { id: "rkon_4", type: "mcq", badge: "Konjugasi · Grup I (み/び/に)", prompt: "Bentuk て形 untuk 「よびます (memanggil)」 adalah...", promptRomaji: "yobimasu → ?", sub: "Pola mi/bi/ni → んで!", options: [{ jp: "よびて", romaji: "yobite" }, { jp: "よんで", romaji: "yonde" }, { jp: "よって", romaji: "yotte" }, { jp: "よんて", romaji: "yonte" }], answer: 1, explain: "BENAR: よびます → よんで (yonde)." },
      { id: "rkon_5", type: "mcq", badge: "Partikel · Naik/Turun", prompt: "Pilih pasangan partikel yang benar: 「でんしゃ （　） のります。／ でんしゃ （　） おります。」", promptRomaji: "Naik kereta / Turun kereta", sub: "のります pakai に, おります pakai を!", options: [{ jp: "に ・ を", romaji: "ni · o" }, { jp: "を ・ に", romaji: "o · ni" }, { jp: "で ・ から", romaji: "de · kara" }, { jp: "へ ・ が", romaji: "e · ga" }], answer: 0, explain: "BENAR: でんしゃに のります (naik) dan でんしゃを おります (turun)!" },
      { id: "rkon_6", type: "mcq", badge: "Partikel · Tempat", prompt: "「こうえんの なか （　） さんぽします。」 (Jalan-jalan menyusuri taman).", promptRomaji: "Kata kerja bergerak melewati area!", sub: "さんぽします / わたります / でます.", options: [{ jp: "を", romaji: "o" }, { jp: "に", romaji: "ni" }, { jp: "へ", romaji: "e" }, { jp: "と", romaji: "to" }], answer: 0, explain: "BENAR: を (o) dipakai untuk area yang dilintasi seperti さんぽします!" },
      { id: "rkon_7", type: "mcq", badge: "Partikel · Kemampuan", prompt: "「わたしは りょうり （　） じょうずです。」 (Saya pandai memasak).", promptRomaji: "じょうず / へた / すき / わかります", sub: "Wajib partikel fokus kemampuan.", options: [{ jp: "が", romaji: "ga" }, { jp: "を", romaji: "o" }, { jp: "で", romaji: "de" }, { jp: "に", romaji: "ni" }], answer: 0, explain: "BENAR: が (ga) berpasangan dengan じょうず / へた / すき / きらい / わかります." },
      { id: "rkon_8", type: "mcq", badge: "KS · Pengecualian いい", prompt: "Bentuk lampau dan negatif dari 「いいです (bagus)」 adalah...", promptRomaji: "ii → ?", sub: "Wajib pakai akar よ (yo)!", options: [{ jp: "いいかったです ・ いいくないです", romaji: "iikatta · iikunai" }, { jp: "よかったです ・ よくないです", romaji: "yokatta desu · yokunai desu" }, { jp: "いいでした ・ いいじゃありません", romaji: "ii deshita · ii ja arimasen" }, { jp: "よったです ・ よないです", romaji: "yotta · yonai" }], answer: 1, explain: "BENAR: よかったです / よくないです (pakai akar よ)." },
      { id: "rkon_9", type: "mcq", badge: "KS · な Berujung -i", prompt: "Bentuk negatif yang benar untuk 「ゆうめい (terkenal)」 adalah...", promptRomaji: "yuumei (sifat な)", sub: "Jangan terkecoh bunyi -ei!", options: [{ jp: "ゆうめくないです", romaji: "yuumekunai desu" }, { jp: "ゆうめいじゃありません", romaji: "yuumei ja arimasen" }, { jp: "ゆうめいくないです", romaji: "yuumeikunai desu" }, { jp: "ゆうめいなありません", romaji: "yuumei na arimasen" }], answer: 1, explain: "BENAR: ゆうめいじゃありません (karena ゆうめい adalah kata sifat な)." },
      { id: "rkon_10", type: "mcq", badge: "Partikel · Bertemu", prompt: "「えきで ともだち （　） あいます。」 (Bertemu teman di stasiun).", promptRomaji: "tomodachi (?) aimasu", sub: "Target bertemu memakai に!", options: [{ jp: "に", romaji: "ni" }, { jp: "を", romaji: "o" }, { jp: "で", romaji: "de" }, { jp: "から", romaji: "kara" }], answer: 0, explain: "BENAR: ともだちに あいます (target bertemu memakai に)." }
    ]
  },
  {
    id: "pronomina_kosoado",
    icon: "👉",
    title: "Kata Ganti Orang & Kata Tunjuk こそあど (代名詞・指示語)",
    refSource: "Ref. Minna no Nihongo I · Bab 1, 2, 3, 16 & Etika Sapaan",
    summary: "Mengapa menerjemahkan 'kamu' mentah-mentah ke あなた (anata) sering terdengar kaku atau tidak sopan di Jepang? Dan mengapa bahasa Jepang membagi jarak tunjuk menjadi 3 zona (こ ko, そ so, あ a), bukan 2 (ini/itu)? Modul ini merangkum aku, kamu, dia, kami/kita, mereka, serta sistem こそあど (kosoado) secara manusiawi agar kalimatmu langsung terdengar alami.",
    tip: "Analogi 3 zona jarak: こ (ko) = gelembung pembicara ('ini', dekat aku) · そ (so) = gelembung lawan bicara ('itu', dekat kamu) · あ (a) = jauh dari aku dan kamu ('itu jauh di sana') · ど (do) = tanda tanya ('mana'). Aturan emas: hindari あなた (anata) ke atasan/guru/orang asing — ganti dengan [Nama]+さん (san) atau jabatan! Waspadai juga かれ (kare) / かのじょ (kanojo) karena dalam obrolan sering berarti 'pacar'.",
    groups: [
      {
        name: "1. Kata Ganti Orang — Aku & Kamu (わたし・ぼく・おれ・あなた・きみ・なまえ+さん)",
        items: [
          { jp: "わたし", kanji: "私", romaji: "watashi", arti: "aku / saya — netral & sopan, aman untuk pria/wanita di semua situasi (kantor, kelas, orang baru)" },
          { jp: "ぼく", kanji: "僕", romaji: "boku", arti: "aku — dipakai pria dalam situasi kasual-sopan (ke teman, adik kelas, atau obrolan santai)" },
          { jp: "おれ", kanji: "俺", romaji: "ore", arti: "gue / aku — dipakai pria sangat kasual atau kasar (hanya teman sangat akrab; hindari di kantor & ke senior)" },
          { jp: "あなた", kanji: "—", romaji: "anata", arti: "kamu / Anda — PERINGATAN: hindari ke atasan, guru, atau orang asing karena terasa menjaga jarak/tidak sopan; lazim dipakai istri ke suami atau pada iklan/formulir" },
          { jp: "きみ", kanji: "君", romaji: "kimi", arti: "kamu — dipakai atasan/orang lebih tua ke bawahan atau antar teman akrab (jangan dipakai ke senior/guru)" },
          { jp: "たなかさん", kanji: "田中さん", romaji: "Tanaka-san", arti: "contoh pengganti alami 'kamu' — di Jepang panggil [Nama]+さん (san) atau jabatan seperti せんせい (sensei, guru) / てんちょう (tenchou, manajer toko)" }
        ]
      },
      {
        name: "2. Kata Ganti Orang — Dia, Kami/Kita & Mereka (かれ・かのじょ・あのひと・わたしたち・かれら・みなさん)",
        items: [
          { jp: "かれ", kanji: "彼", romaji: "kare", arti: "dia (laki-laki) — JEBAKAN: dalam percakapan sering berarti 'pacar laki-laki'; lebih aman sebut [Nama]+さん atau あのひと (ano hito)" },
          { jp: "かのじょ", kanji: "彼女", romaji: "kanojo", arti: "dia (perempuan) — JEBAKAN: dalam percakapan sering berarti 'pacar perempuan'; gunakan [Nama]+さん atau あのひと (ano hito)" },
          { jp: "あのひと", kanji: "あの人", romaji: "ano hito", arti: "dia / orang itu — alternatif netral & aman; bentuk lebih sopan: あのかた (ano kata, beliau)" },
          { jp: "わたしたち", kanji: "私たち", romaji: "watashitachi", arti: "kami / kita — bahasa Jepang tidak memisahkan inklusif vs eksklusif, ditentukan dari konteks" },
          { jp: "ぼくら", kanji: "僕ら", romaji: "bokura", arti: "kami / kita (pria, kasual) — versi akrab dari わたしたち (watashitachi)" },
          { jp: "かれら", kanji: "彼ら", romaji: "karera", arti: "mereka — bernuansa buku/tulisan; dalam lisan sehari-hari lebih alami pakai あのひとたち (ano hitotachi)" },
          { jp: "みなさん", kanji: "皆さん", romaji: "minasan", arti: "kalian / hadirin sekalian (sopan) — versi akrab/kasual: みんな (minna, semua)" }
        ]
      },
      {
        name: "3. Kata Tunjuk こそあど — Benda Mandiri (これ・それ・あれ・どれ)",
        items: [
          { jp: "これ", kanji: "—", romaji: "kore", arti: "ini (benda dekat pembicara / zona こ) — berdiri sendiri, TIDAK langsung diikuti kata benda" },
          { jp: "それ", kanji: "—", romaji: "sore", arti: "itu (benda dekat lawan bicara / zona そ) — berdiri sendiri, dipakai saat benda ada di tangan/dekat lawan bicara" },
          { jp: "あれ", kanji: "—", romaji: "are", arti: "itu jauh di sana (jauh dari pembicara & lawan bicara / zona あ) — berdiri sendiri" },
          { jp: "どれ", kanji: "—", romaji: "dore", arti: "yang mana (untuk 3 pilihan atau lebih / zona ど) — berdiri sendiri" }
        ]
      },
      {
        name: "4. Kata Tunjuk こそあど — Penunjuk + Kata Benda (この・その・あの・どの)",
        items: [
          { jp: "このほん", kanji: "この本", romaji: "kono hon", arti: "buku ini — pola この (kono) + kata benda, untuk benda dekat pembicara" },
          { jp: "そのかばん", kanji: "—", romaji: "sono kaban", arti: "tas itu (dekat kamu) — pola その (sono) + kata benda, untuk benda dekat lawan bicara" },
          { jp: "あのたてもの", kanji: "あの建物", romaji: "ano tatemono", arti: "gedung itu (jauh di sana) — pola あの (ano) + kata benda, jauh dari keduanya" },
          { jp: "どのペン", kanji: "—", romaji: "dono pen", arti: "pulpen yang mana — pola どの (dono) + kata benda, untuk bertanya 3 pilihan atau lebih" }
        ]
      },
      {
        name: "5. Kata Tunjuk こそあど — Tempat, Arah Sopan & Jenis (ここ・こちら・こんな)",
        items: [
          { jp: "ここ", kanji: "—", romaji: "koko", arti: "di sini (zona こ) — pasangan lengkap: そこ (soko, di situ dekatmu) · あそこ (asoko, di sana jauh) · どこ (doko, di mana)" },
          { jp: "そこ", kanji: "—", romaji: "soko", arti: "di situ (zona そ, dekat lawan bicara)" },
          { jp: "あそこ", kanji: "—", romaji: "asoko", arti: "di sana jauh (zona あ, jauh dari pembicara & lawan bicara)" },
          { jp: "どこ", kanji: "—", romaji: "doko", arti: "di mana (zona ど, kata tanya tempat)" },
          { jp: "こちら", kanji: "—", romaji: "kochira", arti: "sebelah sini / orang ini (sopan) — pasangan: そちら (sochira) · あちら (achira) · どちら (dochira, sebelah mana / mana dari 2 pilihan)" },
          { jp: "どちら", kanji: "—", romaji: "dochira", arti: "yang mana (dari 2 pilihan) / sebelah mana (sopan) — beda dengan どれ (dore) yang untuk 3 pilihan atau lebih" },
          { jp: "こんな", kanji: "—", romaji: "konna", arti: "yang seperti ini (+ kata benda) — pasangan: そんな (sonna, seperti itu) · あんな (anna, seperti itu jauh) · どんな (donna, yang seperti apa)" },
          { jp: "どんな", kanji: "—", romaji: "donna", arti: "yang seperti apa (+ kata benda) — contoh: どんな たべものが すきですか (donna tabemono ga suki desu ka)" }
        ]
      },
      {
        name: "6. Kontras & Batas Salah (Bandingkan yang Benar vs yang Salah)",
        items: [
          { jp: "このほんです", kanji: "この本です", romaji: "kono hon desu", arti: "BENAR: 'ini buku ini' (この + kata benda) · SALAH: これ ほん です (kore hon desu) karena これ tidak boleh langsung menempel ke kata benda" },
          { jp: "せんせいのおなまえはなんですか", kanji: "先生のお名前は何ですか", romaji: "sensei no onamae wa nan desu ka", arti: "BENAR: bertanya ke guru memakai jabatan · SALAH: あなたの なまえは なんですか (anata no namae wa...) terdengar tidak sopan" },
          { jp: "あのひとはたなかさんです", kanji: "あの人は田中さんです", romaji: "ano hito wa Tanaka-san desu", arti: "BENAR: memperkenalkan rekan secara netral · WASPADA: かれ/かのじょ (kare/kanojo) sering disalahartikan sebagai pacar" },
          { jp: "どちらのほうがすきですか", kanji: "どちらの方が好きですか", romaji: "dochira no hou ga suki desu ka", arti: "BENAR: memilih di antara 2 opsi (misal kopi atau teh) · SALAH: どれの ほうが... (dore dipakai untuk 3 pilihan atau lebih)" }
        ]
      },
      {
        name: "7. Kepemilikan, Subjek–Objek & Refleksif Dasar (の・もの・は/が/を/に・じぶん)",
        items: [
          { jp: "わたしの", kanji: "私の", romaji: "watashi no", arti: "milikku / kepunyaanku (my + kata benda) — contoh: わたしの ほん (buku milikku)" },
          { jp: "わたしの もの", kanji: "私の物", romaji: "watashi no mono", arti: "punyaku (mine, berdiri sendiri) — bisa juga disingkat menjadi わたしの です (milik saya)" },
          { jp: "わたしたちの", kanji: "私たちの", romaji: "watashitachi no", arti: "milik kami / milik kita (our) — bentuk mandiri (ours): わたしたちの もの" },
          { jp: "あなたの / [なまえ]さんの", kanji: "あなたの / ～さんの", romaji: "anata no / ~san no", arti: "milikmu (your) — dalam percakapan nyata lebih sopan pakai [Nama]さんの" },
          { jp: "かれの / かのじょの", kanji: "彼の / 彼女の", romaji: "kare no / kanojo no", arti: "miliknya pria / miliknya wanita (his / her) — bentuk mandiri: かれの もの / かのじょの もの" },
          { jp: "かれらの / あのひとたちの", kanji: "彼らの / あの人たちの", romaji: "karera no / ano hitotachi no", arti: "milik mereka (their) — lisan harian lebih alami pakai あのひとたちの" },
          { jp: "だれの", kanji: "誰の", romaji: "dare no", arti: "milik siapa? (whose) — contoh: これは だれの かさですか (ini payung siapa?)" },
          { jp: "じぶんで", kanji: "自分で", romaji: "jibun de", arti: "sendiri (myself / by myself) — contoh: じぶんで つくりました (saya buat sendiri)" },
          { jp: "わたしは / わたしが", kanji: "私は / 私が", romaji: "watashi wa / watashi ga", arti: "subjek (I) — は menandai topik umum, が menegaskan pelaku atau informasi baru" },
          { jp: "わたしを / わたしに", kanji: "私を / 私に", romaji: "watashi o / watashi ni", arti: "objek (me) — を objek aksi langsung, に penerima atau arah (mis. わたしに ください)" }
        ]
      }
    ],
    questions: [
      { id: "rpro_1", type: "mcq", badge: "Sapaan · Etika", prompt: "Saat bertanya nama kepada guru atau atasan yang belum kita kenal baik, mana ungkapan yang paling sopan dan alami?", promptRomaji: "Hindari あなた (anata)!", sub: "Gunakan jabatan atau [Nama]+さん.", options: [{ jp: "あなたの なまえは なんですか", romaji: "anata no namae wa nan desu ka" }, { jp: "きみの なまえは なんですか", romaji: "kimi no namae wa nan desu ka" }, { jp: "せんせいの おなまえは なんですか", romaji: "sensei no onamae wa nan desu ka" }, { jp: "かれの なまえは なんですか", romaji: "kare no namae wa nan desu ka" }], answer: 2, explain: "BENAR: せんせいの おなまえは なんですか (sensei no onamae wa nan desu ka). Hindari あなた (anata) dan きみ (kimi) ke guru/atasan." },
      { id: "rpro_2", type: "mcq", badge: "Refleksif · Sendiri", prompt: "「この ケーキは （　） つくりました。」 (Kue ini saya buat sendiri.)", promptRomaji: "by myself / sendiri", sub: "Gunakan kata refleksif じぶん + partikel cara.", options: [{ jp: "わたしを", romaji: "watashi o" }, { jp: "じぶんで", romaji: "jibun de" }, { jp: "だれの", romaji: "dare no" }, { jp: "わたしの", romaji: "watashi no" }], answer: 1, explain: "BENAR: じぶんで (jibun de) = sendiri / dengan tangan sendiri (by myself)." },
      { id: "rpro_3", type: "mcq", badge: "Dia · Jebakan", prompt: "Kalau kamu bilang 「かのじょは わたしと おなじ かいしゃです」 dalam obrolan santai, pendengar Jepang bisa mengira かのじょ berarti...", promptRomaji: "kanojo = dia perempuan / ?", sub: "Waspadai makna ganda かれ & かのじょ!", options: [{ jp: "bos / atasan", romaji: "joushi" }, { jp: "pacar perempuan", romaji: "kanojo (girlfriend)" }, { jp: "guru bahasa", romaji: "sensei" }, { jp: "tetangga rumah", romaji: "tonari no hito" }], answer: 1, explain: "BENAR: かのじょ (kanojo) juga berarti 'pacar perempuan', dan かれ (kare) berarti 'pacar laki-laki'. Gunakan [Nama]+さん atau あのひと (ano hito) agar aman." },
      { id: "rpro_4", type: "mcq", badge: "Kepemilikan · Whose", prompt: "「これは （　） かさですか。」 — 「わたしの ものです。」 (Ini payung siapa? — Punyaku.)", promptRomaji: "whose = ?", sub: "Kata tanya kepemilikan + partikel の.", options: [{ jp: "だれの", romaji: "dare no" }, { jp: "どれの", romaji: "dore no" }, { jp: "どこの", romaji: "doko no" }, { jp: "なにの", romaji: "nani no" }], answer: 0, explain: "BENAR: だれの (dare no) = milik siapa? (whose). Jawabannya memakai わたしの もの (watashi no mono, punyaku / mine) atau disingkat わたしの です." },
      { id: "rpro_5", type: "mcq", badge: "こそあど · Jarak", prompt: "Benda yang kamu tunjuk sedang dipegang oleh lawan bicara (dekat dia, agak jauh darimu). Kata tunjuk mandiri yang tepat adalah...", promptRomaji: "Zona そ (so)", sub: "Benda dekat lawan bicara = ?", options: [{ jp: "これ", romaji: "kore" }, { jp: "それ", romaji: "sore" }, { jp: "あれ", romaji: "are" }, { jp: "どれ", romaji: "dore" }], answer: 1, explain: "BENAR: それ (sore) dipakai untuk benda di zona そ (dekat lawan bicara)." },
      { id: "rpro_6", type: "mcq", badge: "こそあど · Kontras", prompt: "Pilih frasa bahasa Jepang yang BENAR untuk mengatakan 'buku ini':", promptRomaji: "これ vs この", sub: "Ingat: kata benda butuh この/その/あの/どの!", options: [{ jp: "これ ほん", romaji: "kore hon" }, { jp: "この ほん", romaji: "kono hon" }, { jp: "ここ ほん", romaji: "koko hon" }, { jp: "こんな ほん です", romaji: "konna hon desu" }], answer: 1, explain: "BENAR: この ほん (kono hon). これ (kore) berdiri sendiri dan tidak boleh langsung menempel ke kata benda." },
      { id: "rpro_7", type: "mcq", badge: "こそあど · Tempat", prompt: "Kantin terletak jauh di ujung gedung (jauh dari pembicara maupun lawan bicara). Kata tempat yang tepat adalah...", promptRomaji: "Zona あ (a)", sub: "しょくどうは （　）です。", options: [{ jp: "ここ", romaji: "koko" }, { jp: "そこ", romaji: "soko" }, { jp: "あそこ", romaji: "asoko" }, { jp: "どこ", romaji: "doko" }], answer: 2, explain: "BENAR: あそこ (asoko) = di sana jauh (zona あ, jauh dari keduanya)." },
      { id: "rpro_8", type: "mcq", badge: "こそあど · 2 Pilihan", prompt: "Memilih di antara DUA benda (kopi atau teh), kata tanya yang paling tepat adalah...", promptRomaji: "どちら vs どれ", sub: "2 pilihan vs 3 pilihan atau lebih.", options: [{ jp: "どれ", romaji: "dore" }, { jp: "どの", romaji: "dono" }, { jp: "どちら", romaji: "dochira" }, { jp: "どんな", romaji: "donna" }], answer: 2, explain: "BENAR: どちら (dochira) dipakai untuk 2 pilihan (contoh: どちらの ほうが すきですか). どれ (dore) untuk 3 pilihan atau lebih." },
      { id: "rpro_9", type: "mcq", badge: "こそあど · Jenis", prompt: "「（　） おんがくが すきですか。」 (Kamu suka musik yang seperti apa?)", promptRomaji: "(?) ongaku ga suki desu ka", sub: "Menanyakan jenis / sifat suatu kata benda.", options: [{ jp: "どれ", romaji: "dore" }, { jp: "どこ", romaji: "doko" }, { jp: "どんな", romaji: "donna" }, { jp: "だれ", romaji: "dare" }], answer: 2, explain: "BENAR: どんな (donna) + kata benda berarti 'yang seperti apa'." },
      { id: "rpro_10", type: "mcq", badge: "Kontras · Salah vs Benar", prompt: "Manakah kalimat yang BENAR untuk memperkenalkan rekan kerja baru secara sopan?", promptRomaji: "Pilih yang paling tepat & sopan", sub: "Perhatikan kesopanan こちら (kochira) & あのひと.", options: [{ jp: "これ たなかさんです", romaji: "kore Tanaka-san desu" }, { jp: "こちらは たなかさんです", romaji: "kochira wa Tanaka-san desu" }, { jp: "あなたの たなかさんです", romaji: "anata no Tanaka-san desu" }, { jp: "ここは たなかさんです", romaji: "koko wa Tanaka-san desu" }], answer: 1, explain: "BENAR: こちらは たなかさんです (kochira wa Tanaka-san desu). こちら (kochira) adalah bentuk sopan untuk memperkenalkan orang." }
    ]
  },
  {
    id: "konjungsi_n5",
    icon: "🔗",
    title: "Konjungsi & Kata Sambung Wajib N5 (接続詞・接続表現)",
    refSource: "Ref. Minna no Nihongo I · Bab 1–25 + JapanesePod101 (6 Kategori)",
    summary: "Mengapa kalimat N5 sering terasa patah-patah seperti robot tanpa kata sambung? Modul ini menyatukan pola sambung inti Minna no Nihongo I (Bab 1–25) dengan 6 kategori konjungsi dari JapanesePod101: Daftar Kata Benda, Tambah & Urut, Syarat, Sebab-Akibat, Kontras, Pilihan, hingga Transisi Percakapan — lengkap dengan label register [Inti N5], [Catatan Formal], [Catatan Transisi], dan [Catatan Kasual].",
    tip: "Analogi 6 rambu lalu lintas kalimat: 1) Daftar = と (to) · や (ya) · 〜か〜 (~ka~) · 〜も (~mo) | 2) Lanjut/Urut = そして (soshite) · それから (sorekara) · それに (soreni) · また (mata) · 〜て (~te) · 〜てから (~tekara) | 3) Syarat = もし〜たら (moshi ~tara) · 〜と (~to) · 〜ても (~temo) | 4) Sebab-Akibat = 〜から (~kara) · だから/ですから (dakara/desukara) · それで (sorede) · 〜ので (~node) | 5) Putar Balik = でも (demo) · 〜が (~ga) · 〜けど (~kedo) · しかし (shikashi) · それでも (soredemo) | 6) Pilihan & Transisi = それとも (soretomo) · または (matawa) · ところで (tokorode) · それでは/じゃあ (soredewa/jaa) · たとえば (tatoeba) · つまり (tsumari). PERINGATAN: だって (datte) dan 〜たって (tatte) bersifat kasual — saat ujian N5 wajib pakai 〜から dan 〜ても!",
    groups: [
      {
        name: "1. Penghubung Kata Benda & Daftar (と・や・など・〜か〜・〜も) [Inti N5]",
        items: [
          { jp: "パンとたまご", kanji: "パンと卵", romaji: "pan to tamago", arti: "[Inti N5 · Bab 4/10] と (to) = dan (daftar LENGKAP — hanya menyebutkan semua item yang ada)" },
          { jp: "パンやたまごなど", kanji: "パンや卵など", romaji: "pan ya tamago nado", arti: "[Inti N5 · Bab 10] や〜など (ya ~ nado) = dan lain-lain (contoh SEBAGIAN dari banyak benda)" },
          { jp: "コーヒーかこうちゃ", kanji: "コーヒーか紅茶", romaji: "koohii ka koucha", arti: "[Inti N5] 〜か〜 (~ka~) = atau (memilih satu di antara kata benda dalam 1 kalimat)" },
          { jp: "わたしもにほんごをべんきょうします", kanji: "私も日本語を勉強します", romaji: "watashi mo nihongo o benkyou shimasu", arti: "[Inti N5 · Bab 1] 〜も (~mo) = juga / baik A maupun B (partikel penyama)" }
        ]
      },
      {
        name: "2. Menambah & Mengurutkan (そして・それから・それに・また・〜て・〜てから・〜まえに・〜あとで)",
        items: [
          { jp: "そして", kanji: "—", romaji: "soshite", arti: "[Inti N5] そして (soshite) = dan / lalu — menyambung dua informasi atau sifat setara di awal kalimat baru" },
          { jp: "それから", kanji: "—", romaji: "sorekara", arti: "[Inti N5] それから (sorekara) = setelah itu / dan lagi — menyatakan urutan waktu atau menambah daftar baru" },
          { jp: "それに", kanji: "—", romaji: "soreni", arti: "[Inti N5] それに (soreni) = selain itu / lagi pula — memperkuat alasan atau keunggulan yang searah" },
          { jp: "また", kanji: "—", romaji: "mata", arti: "[Catatan Transisi] また (mata) = selain itu / juga (menambah poin setara). Catatan: sebagai adverbia berarti 'lagi'" },
          { jp: "あさおきて、あさごはんをたべます", kanji: "朝起きて、朝ご飯を食べます", romaji: "asa okite, asagohan o tabemasu", arti: "[Inti N5 · Bab 16] 〜て (~te) = lalu / dan — menyambung aksi berurutan atau dua kata sifat dalam 1 kalimat" },
          { jp: "てをあらってからたべます", kanji: "手を洗ってから食べます", romaji: "te o aratte kara tabemasu", arti: "[Inti N5 · Bab 16] 〜てから (~te kara) = setelah selesai melakukan A, baru melakukan B" },
          { jp: "ねるまえにはをみがきます", kanji: "寝る前に歯を磨きます", romaji: "neru mae ni ha o migakimasu", arti: "[Inti N5 · Bab 18] 〜まえに (~mae ni) = sebelum melakukan... (kata kerja selalu bentuk kamus!)" },
          { jp: "しごとのあとでのみにいきます", kanji: "仕事の後で飲みに行きます", romaji: "shigoto no ato de nomi ni ikimasu", arti: "[Inti N5 · Bab 19/20] 〜あとで (~ato de) = sesudah melakukan... (KB の あとで / KK bentuk-た + あとで)" }
        ]
      },
      {
        name: "3. Syarat & Pengandaian (もし〜たら・〜たら・〜と・〜ても) [Inti N5 Bab 23 & 25]",
        items: [
          { jp: "もしあめがふったら、いきません", kanji: "もし雨が降ったら、行きません", romaji: "moshi ame ga futtara, ikimasen", arti: "[Inti N5 · Bab 25] もし〜たら (moshi ~tara) = kalau / seandainya... paling serbaguna, boleh diikuti ajakan, keinginan, atau perintah" },
          { jp: "いえにかえったら、でんわします", kanji: "家に帰ったら、電話します", romaji: "ie ni kaettara, denwa shimasu", arti: "[Inti N5 · Bab 25] 〜たら (~tara) = kalau sudah / nanti setelah... (syarat waktu pasti di masa depan)" },
          { jp: "このボタンをおすと、おつりがでます", kanji: "このボタンを押すと、おつりが出ます", romaji: "kono botan o osu to, otsuri ga demasu", arti: "[Inti N5 · Bab 23] 〜と (~to) = kalau A terjadi, otomatis B (mesin, petunjuk jalan, hukum alam — dilarang diikuti ajakan!)" },
          { jp: "あめがふってもいきます", kanji: "雨が降っても行きます", romaji: "ame ga futte mo ikimasu", arti: "[Inti N5 · Bab 25] 〜ても (~te mo) = meskipun / walaupun — bentuk baku wajib N5" }
        ]
      },
      {
        name: "4. Sebab & Akibat (〜から・だから・ですから・それで・〜ので)",
        items: [
          { jp: "じかんがありませんから、タクシーでいきます", kanji: "時間がありませんから、タクシーで行きます", romaji: "jikan ga arimasen kara, takushii de ikimasu", arti: "[Inti N5 · Bab 9] 〜から (~kara) = karena — menempel langsung di akhir klausa alasan" },
          { jp: "だから", kanji: "—", romaji: "dakara", arti: "[Inti N5] だから (dakara) = oleh karena itu / jadi — membuka kalimat akibat (kasual-netral)" },
          { jp: "ですから", kanji: "—", romaji: "desukara", arti: "[Inti N5] ですから (desukara) = oleh karena itu — bentuk sopan/formal dari だから, aman untuk kantor & kelas" },
          { jp: "それで", kanji: "—", romaji: "sorede", arti: "[Catatan Transisi] それで (sorede) = karena itu / jadilah... — menyatakan akibat alami berurutan dari kejadian sebelumnya" },
          { jp: "あめがふっているので、うちでやすみます", kanji: "雨が降っているので、家で休みます", romaji: "ame ga futte iru node, uchi de yasumimasu", arti: "[Catatan Transisi N5→N4] 〜ので (~node) = karena (lembut & objektif) — lebih halus daripada 〜から saat meminta izin atau alasan sopan" }
        ]
      },
      {
        name: "5. Pertentangan & Kontras (でも・〜が・〜けど・しかし・それでも)",
        items: [
          { jp: "でも", kanji: "—", romaji: "demo", arti: "[Inti N5] でも (demo) = tetapi / namun — berdiri sendiri di awal kalimat baru (percakapan harian)" },
          { jp: "にほんのたべものはおいしいですが、たかいです", kanji: "日本の食べ物はおいしいですが、高いです", romaji: "nihon no tabemono wa oishii desu ga, takai desu", arti: "[Inti N5 · Bab 8] 〜が (~ga) = tetapi — menyambung 2 klausa di tengah 1 kalimat sopan" },
          { jp: "おいしいけど、ちょっとたかいです", kanji: "おいしいけど、ちょっと高いです", romaji: "oishii kedo, chotto takai desu", arti: "[Catatan Percakapan] 〜けど / けれども (~kedo / keredomo) = tapi / walaupun — versi lisan lembut dari 〜が di tengah kalimat" },
          { jp: "しかし", kanji: "—", romaji: "shikashi", arti: "[Catatan Formal] しかし (shikashi) = namun / akan tetapi — lebih formal & tegas daripada でも, sering muncul di tulisan & berita" },
          { jp: "それでも", kanji: "—", romaji: "soredemo", arti: "[Catatan Transisi] それでも (soredemo) = meski begitu tetap saja... — kontras kuat di balik hambatan" }
        ]
      },
      {
        name: "6. Pilihan & Ragam Aksi (それとも・または・〜たり〜たりします)",
        items: [
          { jp: "コーヒーにしますか。それとも、おちゃにしますか", kanji: "コーヒーにしますか。それとも、お茶にしますか", romaji: "koohii ni shimasu ka. soretomo, ocha ni shimasu ka", arti: "[Inti N5] それとも (soretomo) = ataukah... — menghubungkan 2 pilihan dalam kalimat tanya" },
          { jp: "でんしゃまたはバスでいきます", kanji: "電車またはバスで行きます", romaji: "densha matawa basu de ikimasu", arti: "[Catatan Formal] または (matawa) = atau — lazim di tulisan/formulir. Versi sangat formal: もしくは (moshikuwa) / あるいは (aruiwa)" },
          { jp: "にちようびはそうじをしたり、せんたくをしたりします", kanji: "日曜日は掃除をしたり、洗濯をしたりします", romaji: "nichiyoubi wa souji o shitari, sentaku o shitari shimasu", arti: "[Inti N5 · Bab 19] 〜たり〜たりします (~tari ~tari shimasu) = melakukan A, B, dan lain-lain" }
        ]
      },
      {
        name: "7. Transisi Percakapan, Contoh, Ringkasan & Catatan Kasual (ところで・それでは・たとえば・つまり・だって・〜たって)",
        items: [
          { jp: "ところで、しゅうまつはなにかよていがありますか", kanji: "ところで、週末は何か予定がありますか", romaji: "tokorode, shuumatsu wa nanika yotei ga arimasu ka", arti: "[Inti N5] ところで (tokorode) = ngomong-ngomong / omong-omong — berpindah topik percakapan dengan halus" },
          { jp: "それでは、はじめましょう", kanji: "それでは、始めましょう", romaji: "soredewa, hajimemashou", arti: "[Inti N5] それでは (soredewa) = kalau begitu / baiklah (sopan, rapat/kelas). Versi akrab: じゃあ (jaa)" },
          { jp: "たとえば、すしやラーメンがすきです", kanji: "例えば、寿司やラーメンが好きです", romaji: "tatoeba, sushi ya raamen ga suki desu", arti: "[Inti N5] たとえば (tatoeba) = misalnya / contohnya — membuka contoh konkret" },
          { jp: "つまり、あしたはやすみです", kanji: "つまり、明日は休みです", romaji: "tsumari, ashita wa yasumi desu", arti: "[Catatan Transisi] つまり (tsumari) = dengan kata lain / intinya — merangkum ucapan sebelumnya" },
          { jp: "だって、じかんがなかったんだもん", kanji: "—", romaji: "datte, jikan ga nakatta n da mon", arti: "[Catatan Kasual] だって (datte) = 'soalnya / tapi kan...' (membela diri ke teman/keluarga). PERINGATAN: formal/ujian N5 wajib pakai 〜から / ですから" },
          { jp: "いそいだってまにあわないよ", kanji: "急いだって間に合わないよ", romaji: "isoidatte maniawanai yo", arti: "[Catatan Kasual] 〜たって (~tatte) = versi kasual dari 〜ても (~temo, 'meskipun/kalaupun...'). PERINGATAN: formal/ujian N5 wajib pakai 〜ても" }
        ]
      },
      {
        name: "8. Kontras & Batas Salah Khusus N5 (Wajib Hafal untuk Ujian)",
        items: [
          { jp: "パンやたまごをかいました", kanji: "パンや卵を買いました", romaji: "pan ya tamago o kaimashita", arti: "BENAR: や (ya) untuk contoh sebagian · BEDA dengan と (to) yang berarti daftar lengkap cuma 2 benda itu saja" },
          { jp: "たかいです。でも、おいしいです", kanji: "高いです。でも、おいしいです", romaji: "takai desu. demo, oishii desu", arti: "BENAR: でも (demo) & しかし (shikashi) membuka kalimat baru · BEDA dengan 〜が (~ga) & 〜けど (~kedo) di tengah 1 kalimat" },
          { jp: "あめがふりました。ですから、いきません", kanji: "雨が降りました。ですから、行きません", romaji: "ame ga furimashita. desukara, ikimasen", arti: "BENAR: だから/ですから di awal kalimat akibat · BEDA dengan 〜から (~kara) yang menempel di akhir alasan" },
          { jp: "もしじかんがあったら、いきましょう", kanji: "もし時間があったら、行きましょう", romaji: "moshi jikan ga attara, ikimashou", arti: "BENAR: 〜たら (~tara) BOLEH diikuti ajakan/keinginan · SALAH bila memakai 〜と (~to) diikuti ajakan!" },
          { jp: "あつくてもがんばります", kanji: "暑くても頑張ります", romaji: "atsukute mo ganbarimasu", arti: "BENAR (baku N5): 〜ても (~temo) = meskipun · bentuk kasual 〜たって (~tatte) jangan dipakai saat ujian" }
        ]
      }
    ],
    questions: [
      { id: "rknj_1", type: "mcq", badge: "Daftar · と vs や", prompt: "Kamu membeli roti, telur, DAN masih banyak barang lain lagi (hanya menyebut contoh sebagian). Partikel penghubung yang paling tepat adalah...", promptRomaji: "パン （　） たまご （　） を かいました", sub: "Daftar lengkap = と · contoh sebagian = ?", options: [{ jp: "と", romaji: "to" }, { jp: "や", romaji: "ya" }, { jp: "か", romaji: "ka" }, { jp: "も", romaji: "mo" }], answer: 1, explain: "BENAR: や (ya) dipakai untuk menyebut contoh sebagian dari banyak benda (sering berpasangan dengan など nado). と (to) untuk daftar lengkap." },
      { id: "rknj_2", type: "mcq", badge: "Urutan · Waktu", prompt: "「あさごはんを たべました。（　）、かいしゃへ いきます。」 (Saya sarapan. Setelah itu, saya pergi ke kantor.)", promptRomaji: "Urutan setelah melakukan A", sub: "Konjungsi penanda urutan di awal kalimat.", options: [{ jp: "でも", romaji: "demo" }, { jp: "それから", romaji: "sorekara" }, { jp: "だから", romaji: "dakara" }, { jp: "だって", romaji: "datte" }], answer: 1, explain: "BENAR: それから (sorekara) = setelah itu / lalu (menyatakan urutan waktu)." },
      { id: "rknj_3", type: "mcq", badge: "Tambahan · Alasan", prompt: "「この カフェは やすいです。（　）、コーヒーも おいしいです。」 (Kafe ini murah. Selain itu, kopinya juga enak.)", promptRomaji: "Memperkuat alasan searah", sub: "Arti: selain itu / lagi pula.", options: [{ jp: "それに", romaji: "soreni" }, { jp: "でも", romaji: "demo" }, { jp: "だから", romaji: "dakara" }, { jp: "それとも", romaji: "soretomo" }], answer: 0, explain: "BENAR: それに (soreni) = selain itu / lagi pula (menambah keunggulan/alasan yang searah)." },
      { id: "rknj_4", type: "mcq", badge: "Urutan · 〜てから", prompt: "Pilih kalimat yang benar untuk 'Setelah mencuci tangan, saya makan':", promptRomaji: "Pola 〜てから (Bab 16)", sub: "Bentuk-て + から.", options: [{ jp: "てを あらってから たべます", romaji: "te o aratte kara tabemasu" }, { jp: "てを あらうから たべます", romaji: "te o arau kara tabemasu" }, { jp: "てを あらってまえに たべます", romaji: "te o aratte mae ni tabemasu" }, { jp: "てを あらいながら たべます", romaji: "te o arainagara tabemasu" }], answer: 0, explain: "BENAR: てを あらってから たべます (te o aratte kara tabemasu). 〜てから = setelah melakukan A, baru B." },
      { id: "rknj_5", type: "mcq", badge: "Waktu · 〜まえに", prompt: "「（　） まえに、はを みがきます。」 (Sebelum tidur, saya menggosok gigi.)", promptRomaji: "(?) mae ni, ha o migakimasu", sub: "Wajib bentuk kamus sebelum まえに!", options: [{ jp: "ねた", romaji: "neta" }, { jp: "ねる", romaji: "neru" }, { jp: "ねて", romaji: "nete" }, { jp: "ねます", romaji: "nemasu" }], answer: 1, explain: "BENAR: ねる まえに (neru mae ni). Di depan まえに (mae ni), kata kerja selalu memakai bentuk kamus (bukan bentuk lampau た)." },
      { id: "rknj_6", type: "mcq", badge: "Syarat · 〜たら vs 〜と", prompt: "「もし じかんが （　）、いっしょに えいがを みに いきましょう。」 (Kalau ada waktu, ayo pergi nonton film bersama.)", promptRomaji: "Diikuti ajakan 〜ましょう!", sub: "Ingat: 〜と tidak boleh diikuti ajakan!", options: [{ jp: "あると", romaji: "aru to" }, { jp: "あったら", romaji: "attara" }, { jp: "あってから", romaji: "atte kara" }, { jp: "あるまえに", romaji: "aru mae ni" }], answer: 1, explain: "BENAR: あったら (attara, pola もし〜たら Bab 25). Karena ada ajakan いきましょう, wajib memakai 〜たら (bukan 〜と)." },
      { id: "rknj_7", type: "mcq", badge: "Pilihan · Tanya", prompt: "「コーヒーに しますか。（　）、おちゃに しますか。」 (Mau kopi? Ataukah teh?)", promptRomaji: "Pilihan dalam kalimat tanya", sub: "Arti: atau / ataukah.", options: [{ jp: "それとも", romaji: "soretomo" }, { jp: "それで", romaji: "sorede" }, { jp: "それでも", romaji: "soredemo" }, { jp: "つまり", romaji: "tsumari" }], answer: 0, explain: "BENAR: それとも (soretomo) dipakai untuk menghubungkan 2 pilihan dalam kalimat tanya." },
      { id: "rknj_8", type: "mcq", badge: "Kontras · でも vs 〜が", prompt: "「にほんごは むずかしいです。（　）、おもしろいです。」 (Bahasa Jepang sulit. Tetapi, menarik.)", promptRomaji: "Awal kalimat baru!", sub: "Pertentangan yang membuka kalimat kedua.", options: [{ jp: "が", romaji: "ga" }, { jp: "でも", romaji: "demo" }, { jp: "だから", romaji: "dakara" }, { jp: "それに", romaji: "soreni" }], answer: 1, explain: "BENAR: でも (demo) berdiri sendiri di awal kalimat baru. 〜が (~ga) & 〜けど (~kedo) dipakai di tengah 1 kalimat." },
      { id: "rknj_9", type: "mcq", badge: "Transisi · Ganti Topik", prompt: "「（　）、こんしゅうまつは なにか よていが ありますか。」 (Ngomong-ngomong, apakah ada rencana akhir pekan ini?)", promptRomaji: "Mengalihkan topik obrolan", sub: "Arti: ngomong-ngomong / omong-omong.", options: [{ jp: "たとえば", romaji: "tatoeba" }, { jp: "つまり", romaji: "tsumari" }, { jp: "ところで", romaji: "tokorode" }, { jp: "しかし", romaji: "shikashi" }], answer: 2, explain: "BENAR: ところで (tokorode) berarti 'ngomong-ngomong' untuk berpindah topik dengan halus." },
      { id: "rknj_10", type: "mcq", badge: "Register · Baku vs Kasual", prompt: "Dalam ujian N5 / situasi formal, bentuk baku pengganti kata kasual 「〜たって」 ('meskipun') dan 「だって」 ('soalnya') berturut-turut adalah...", promptRomaji: "〜たって → ? · だって → ?", sub: "Jangan pakai bentuk kasual saat ujian!", options: [{ jp: "〜ても ・ 〜から", romaji: "~temo · ~kara" }, { jp: "〜と ・ 〜が", romaji: "~to · ~ga" }, { jp: "〜たり ・ 〜まえに", romaji: "~tari · ~mae ni" }, { jp: "〜てから ・ 〜も", romaji: "~tekara · ~mo" }], answer: 0, explain: "BENAR: 〜たって (~tatte) = versi kasual dari 〜ても (~temo, meskipun), dan だって (datte) = versi kasual dari 〜から (~kara, karena/soalnya)." }
    ]
  },
  {
    id: "imbuhan_dasar_n5",
    icon: "🧩",
    title: "Imbuhan Awalan & Akhiran Dasar N5 (接頭語・接尾語)",
    refSource: "Minna no Nihongo I (Bab 1–25)",
    summary: "Banyak kosakata Jepang terasa lebih mudah ditebak jika kamu mengenali awalan sopan (お〜 / ご〜), penanda rutinitas (まい〜), serta akhiran warga negara (〜じん), bahasa (〜ご), toko (〜や), urutan (〜め), hingga cara melakukan sesuatu (〜かた).",
    tip: "Patokan cepat お vs ご: kata asli Jepang (おかね, おちゃ, おなまえ) memakai お〜; kata serapan bunyi kanji (ごかぞく, ごしゅじん, ごしゅっしん) memakai ご〜. Gunakan 〜ちゅう untuk kegiatan yang sedang berlangsung (じゅぎょうちゅう) dan 〜じゅう untuk mencakup seluruh durasi/wilayah (いちにちじゅう).",
    groups: [
      {
        name: "1. Awalan Sopan, Rutin & Negatif Dasar (お〜・ご〜・まい〜・ふ〜)",
        items: [
          { jp: "お〜", kanji: "お〜", romaji: "o-", arti: "awalan sopan untuk kata asli Jepang — contoh: おかね (uang), おちゃ (teh), おなまえ (nama)" },
          { jp: "ご〜", kanji: "ご〜", romaji: "go-", arti: "awalan sopan untuk kata bunyi kanji — contoh: ごかぞく (keluarga Anda), ごしゅじん (suami Anda)" },
          { jp: "まい〜", kanji: "毎〜", romaji: "mai-", arti: "setiap — contoh: まいにち (setiap hari), まいあさ (setiap pagi), まいしゅう (setiap minggu)" },
          { jp: "ふ〜", kanji: "不〜", romaji: "fu-", arti: "tidak / kurang (pengantar N4) — contoh: ふべん (tidak praktis), ふあん (cemas)" }
        ]
      },
      {
        name: "2. Akhiran Orang, Bahasa, Jamak & Toko (〜じん・〜ご・〜さん・〜たち・〜や)",
        items: [
          { jp: "〜じん", kanji: "〜人", romaji: "-jin", arti: "warga negara — contoh: にほんじん (orang Jepang), インドネシアじん (orang Indonesia)" },
          { jp: "〜ご", kanji: "〜語", romaji: "-go", arti: "bahasa — contoh: にほんご (bahasa Jepang), えいご (bahasa Inggris)" },
          { jp: "〜さん / 〜ちゃん / 〜くん", kanji: "—", romaji: "-san / -chan / -kun", arti: "sapaan nama — さん (netral sopan), ちゃん (anak/akrab), くん (anak/laki-laki lebih muda)" },
          { jp: "〜たち", kanji: "〜達", romaji: "-tachi", arti: "jamak orang — contoh: わたしたち (kami/kita), こどもたち (anak-anak)" },
          { jp: "〜や", kanji: "〜屋", romaji: "-ya", arti: "toko / penjual — contoh: ほんや (toko buku), はなや (toko bunga), パンや (toko roti)" }
        ]
      },
      {
        name: "3. Akhiran Umur, Urutan, Durasi & Cara (〜さい・〜め・〜ちゅう・〜かた・〜じゅう)",
        items: [
          { jp: "〜さい", kanji: "〜歳", romaji: "-sai", arti: "umur / tahun — contoh: 25さい (25 tahun); bacaan khusus: はたち (20 tahun)" },
          { jp: "〜め", kanji: "〜目", romaji: "-me", arti: "urutan ke- — contoh: ひとつめ (yang pertama), ふたつめ (yang kedua), いつつめ (yang kelima)" },
          { jp: "〜ちゅう", kanji: "〜中", romaji: "-chuu", arti: "sedang berlangsung — contoh: じゅぎょうちゅう (sedang pelajaran), しごとちゅう (sedang kerja)" },
          { jp: "〜かた", kanji: "〜方", romaji: "-kata", arti: "cara melakukan (jembatan ke N4) — akar ます + かた: かきかた (cara menulis), よみかた (cara membaca)" },
          { jp: "〜じゅう", kanji: "〜中", romaji: "-juu", arti: "sepanjang / seluruh — contoh: いちにちじゅう (sepanjang hari), せかいじゅう (seluruh dunia)" }
        ]
      }
    ],
    questions: [
      { id: "rimb_1", type: "mcq", badge: "Awalan · Sopan", prompt: "Manakah awalan sopan yang paling tepat untuk kata かぞく (keluarga orang lain)?", promptRomaji: "お〜 vs ご〜", sub: "Kata bunyi kanji memakai ご〜.", options: [{ jp: "おかぞく", romaji: "okazoku" }, { jp: "ごかぞく", romaji: "gokazoku" }, { jp: "まいかぞく", romaji: "maikazoku" }, { jp: "ふかぞく", romaji: "fukazoku" }], answer: 1, explain: "BENAR: ごかぞく (gokazoku) karena かぞく adalah kata bunyi kanji (kango)." },
      { id: "rimb_2", type: "mcq", badge: "Awalan · Rutin", prompt: "Untuk menyatakan 'setiap pagi', imbuhan yang tepat pada あさ (pagi) adalah...", promptRomaji: "setiap = ?", sub: "Sama dengan pola 'setiap hari'.", options: [{ jp: "おあさ", romaji: "oasa" }, { jp: "ごあさ", romaji: "goasa" }, { jp: "まいあさ", romaji: "maiasa" }, { jp: "ふあさ", romaji: "fuasa" }], answer: 2, explain: "BENAR: まいあさ (maiasa) = setiap pagi." },
      { id: "rimb_3", type: "mcq", badge: "Akhiran · Negara", prompt: "Arti dari kata インドネシアじん adalah...", promptRomaji: "negara + じん", sub: "Bedakan 〜じん vs 〜ご.", options: [{ jp: "bahasa Indonesia", romaji: "Indoneshiago" }, { jp: "orang Indonesia", romaji: "Indoneshiajin" }, { jp: "toko Indonesia", romaji: "Indoneshiaya" }, { jp: "cara Indonesia", romaji: "Indoneshiakata" }], answer: 1, explain: "BENAR: 〜じん (-jin) menunjukkan warga negara / orang dari negara tersebut." },
      { id: "rimb_4", type: "mcq", badge: "Akhiran · Bahasa", prompt: "Untuk menyebut 'bahasa Jepang', akhiran yang menempel setelah にほん adalah...", promptRomaji: "にほん + ?", sub: "Bahasa = 〜ご.", options: [{ jp: "〜じん", romaji: "-jin" }, { jp: "〜ご", romaji: "-go" }, { jp: "〜や", romaji: "-ya" }, { jp: "〜め", romaji: "-me" }], answer: 1, explain: "BENAR: にほんご (nihongo) = bahasa Jepang." },
      { id: "rimb_5", type: "mcq", badge: "Akhiran · Toko", prompt: "「はなを かいに （　）へ いきます。」 (Saya pergi ke toko bunga untuk membeli bunga.)", promptRomaji: "toko bunga = ?", sub: "Nama benda + 〜や.", options: [{ jp: "はなや", romaji: "hanaya" }, { jp: "はなじん", romaji: "hanajin" }, { jp: "はなかた", romaji: "hanakata" }, { jp: "はなちゅう", romaji: "hanachuu" }], answer: 0, explain: "BENAR: はなや (hanaya) = toko bunga." },
      { id: "rimb_6", type: "mcq", badge: "Akhiran · Urutan", prompt: "Arti dari ungkapan ふたつめ adalah...", promptRomaji: "bilangan + め", sub: "Contoh: persimpangan kedua.", options: [{ jp: "2 buah", romaji: "futatsu" }, { jp: "yang kedua", romaji: "futatsume" }, { jp: "2 orang", romaji: "futari" }, { jp: "2 tahun", romaji: "nisai" }], answer: 1, explain: "BENAR: ふたつめ (futatsume) = yang kedua (urutan ke-2)." },
      { id: "rimb_7", type: "mcq", badge: "Akhiran · Umur", prompt: "Bacaan khusus yang BENAR untuk umur '20 tahun' di Jepang adalah...", promptRomaji: "20さい = ?", sub: "Bentuk pengecualian wajib N5!", options: [{ jp: "にじゅっさい", romaji: "nijussai" }, { jp: "はたち", romaji: "hatachi" }, { jp: "にじゅうめ", romaji: "nijuume" }, { jp: "ふたつさい", romaji: "futatsusai" }], answer: 1, explain: "BENAR: はたち (hatachi) adalah bacaan khusus untuk umur 20 tahun." },
      { id: "rimb_8", type: "mcq", badge: "Akhiran · Sedang", prompt: "「いま じゅぎょう（　）ですから、しずかに してください。」 (Sekarang sedang pelajaran, harap tenang.)", promptRomaji: "sedang berlangsung = ?", sub: "Bedakan 〜ちゅう vs 〜じゅう.", options: [{ jp: "ちゅう", romaji: "chuu" }, { jp: "かた", romaji: "kata" }, { jp: "や", romaji: "ya" }, { jp: "たち", romaji: "tachi" }], answer: 0, explain: "BENAR: じゅぎょうちゅう (jugyouchuu) = sedang berlangsung pelajaran." },
      { id: "rimb_9", type: "mcq", badge: "Akhiran · Sepanjang", prompt: "「きのうは あめが いちにち（　） ふりました。」 (Kemarin hujan turun sepanjang hari.)", promptRomaji: "seluruh hari = ?", sub: "Menunjukkan cakupan seluruh durasi.", options: [{ jp: "じゅう", romaji: "juu" }, { jp: "かた", romaji: "kata" }, { jp: "め", romaji: "me" }, { jp: "ご", romaji: "go" }], answer: 0, explain: "BENAR: いちにちじゅう (ichinichijuu) = sepanjang hari." },
      { id: "rimb_10", type: "mcq", badge: "Akhiran · Cara", prompt: "Manakah kata yang berarti 'cara membaca kanji' (jembatan N5 → N4)?", promptRomaji: "よみます + かた", sub: "Buang ます lalu tambahkan 〜かた.", options: [{ jp: "よむかた", romaji: "yomukata" }, { jp: "よみかた", romaji: "yomikata" }, { jp: "よんでかた", romaji: "yondekata" }, { jp: "よみちゅう", romaji: "yomichuu" }], answer: 1, explain: "BENAR: よみかた (yomikata) = cara membaca. Rumusnya: bentuk ます tanpa ます + かた." }
    ]
  },
  {
    id: "antonim_doushi",
    icon: "⚡",
    title: "Lawan Kata Kerja Wajib N5 (動詞のペア)",
    refSource: "Minna no Nihongo I (Bab 4–25)",
    summary: "Topik antonim N5 sebelumnya hanya memuat kata sifat. Di sini terkumpul 14 pasangan lawan kata kerja inti N5 yang paling sering muncul dan tertukar dalam soal partikel, membaca, dan mendengarkan.",
    tip: "Hafalkan pasangan beserta partikelnya: はいります (masuk) pakai に, でます (keluar) pakai を; のります (naik) pakai に, おります (turun) pakai を; かします (meminjamkan) ke penerima に, かります (meminjam) dari pemberi に/から.",
    groups: [
      {
        name: "1. Gerak, Transportasi & Ruangan",
        items: [
          { jp: "いきます ↔ きます", kanji: "行きます ↔ 来ます", romaji: "ikimasu ↔ kimasu", arti: "pergi ↔ datang" },
          { jp: "はいります ↔ でます", kanji: "入ります ↔ 出ます", romaji: "hairimasu ↔ demasu", arti: "masuk (に) ↔ keluar (を)" },
          { jp: "のります ↔ おります", kanji: "乗ります ↔ 降ります", romaji: "norimasu ↔ orimasu", arti: "naik kendaraan (に) ↔ turun kendaraan (を)" },
          { jp: "あけます ↔ しめます", kanji: "開けます ↔ 閉めます", romaji: "akemasu ↔ shimemasu", arti: "membuka ↔ menutup (pintu, jendela)" },
          { jp: "つけます ↔ けします", kanji: "点けます ↔ 消します", romaji: "tsukemasu ↔ keshimasu", arti: "menyalakan ↔ mematikan (lampu, AC)" },
          { jp: "いれます ↔ だします", kanji: "入れます ↔ 出します", romaji: "iremasu ↔ dashimasu", arti: "memasukkan ↔ mengeluarkan" },
          { jp: "おきます ↔ ねます", kanji: "起きます ↔ 寝ます", romaji: "okimasu ↔ nemasu", arti: "bangun tidur ↔ tidur" }
        ]
      },
      {
        name: "2. Transaksi, Belajar & Aktivitas",
        items: [
          { jp: "かします ↔ かります", kanji: "貸します ↔ 借ります", romaji: "kashimasu ↔ karimasu", arti: "meminjamkan ↔ meminjam" },
          { jp: "あげます ↔ もらいます", kanji: "—", romaji: "agemasu ↔ moraimasu", arti: "memberi ↔ menerima" },
          { jp: "おしえます ↔ ならいます", kanji: "教えます ↔ 習います", romaji: "oshiemasu ↔ naraimasu", arti: "mengajar ↔ belajar dari orang" },
          { jp: "うります ↔ かいます", kanji: "売ります ↔ 買います", romaji: "urimasu ↔ kaimasu", arti: "menjual ↔ membeli" },
          { jp: "はじめます ↔ おわります", kanji: "始めます ↔ 終わります", romaji: "hajimemasu ↔ owarimasu", arti: "memulai ↔ selesai / berakhir" },
          { jp: "すわります ↔ たちます", kanji: "座ります ↔ 立ちます", romaji: "suwarimasu ↔ tachimasu", arti: "duduk ↔ berdiri" },
          { jp: "おぼえます ↔ わすれます", kanji: "覚えます ↔ 忘れます", romaji: "oboemasu ↔ wasuremasu", arti: "mengingat / menghafal ↔ lupa" }
        ]
      }
    ],
    questions: [
      { id: "rantv_1", type: "mcq", badge: "Gerak · Lawan", prompt: "Lawan kata dari はいります (masuk) adalah...", promptRomaji: "はいります ↔ ?", sub: "Dipakai dengan partikel を saat keluar ruangan.", options: [{ jp: "おります", romaji: "orimasu" }, { jp: "でます", romaji: "demasu" }, { jp: "しめます", romaji: "shimemasu" }, { jp: "けします", romaji: "keshimasu" }], answer: 1, explain: "BENAR: はいります (masuk) ↔ でます (keluar)." },
      { id: "rantv_2", type: "mcq", badge: "Transpor · Lawan", prompt: "「えきで でんしゃを （　）。」 (Turun kereta di stasiun.) Lawan dari のります adalah...", promptRomaji: "のります ↔ ?", sub: "Waspada: partikel untuk turun kendaraan adalah を.", options: [{ jp: "おります", romaji: "orimasu" }, { jp: "でます", romaji: "demasu" }, { jp: "きます", romaji: "kimasu" }, { jp: "たちます", romaji: "tachimasu" }], answer: 0, explain: "BENAR: のります (naik) ↔ おります (turun kendaraan)." },
      { id: "rantv_3", type: "mcq", badge: "Listrik · Lawan", prompt: "Saat keluar ruangan kita mematikan lampu. Lawan dari つけます (menyalakan) adalah...", promptRomaji: "つけます ↔ ?", sub: "Lampu/AC: でんきを 〜.", options: [{ jp: "しめます", romaji: "shimemasu" }, { jp: "けします", romaji: "keshimasu" }, { jp: "だします", romaji: "dashimasu" }, { jp: "おわります", romaji: "owarimasu" }], answer: 1, explain: "BENAR: つけます (menyalakan) ↔ けします (mematikan)." },
      { id: "rantv_4", type: "mcq", badge: "Pintu · Lawan", prompt: "Lawan dari あけます (membuka pintu/jendela) adalah...", promptRomaji: "あけます ↔ ?", sub: "Jangan tertukar dengan けします!", options: [{ jp: "けします", romaji: "keshimasu" }, { jp: "いれます", romaji: "iremasu" }, { jp: "しめます", romaji: "shimemasu" }, { jp: "かります", romaji: "karimasu" }], answer: 2, explain: "BENAR: あけます (membuka) ↔ しめます (menutup)." },
      { id: "rantv_5", type: "mcq", badge: "Transaksi · Pinjam", prompt: "「ともだちに かさを （　）。」 (Saya meminjamkan payung kepada teman.) Lawan dari かります adalah...", promptRomaji: "かります ↔ ?", sub: "Meminjamkan = ?.", options: [{ jp: "かします", romaji: "kashimasu" }, { jp: "かいます", romaji: "kaimasu" }, { jp: "うります", romaji: "urimasu" }, { jp: "あげます", romaji: "agemasu" }], answer: 0, explain: "BENAR: かります (meminjam) ↔ かします (meminjamkan)." },
      { id: "rantv_6", type: "mcq", badge: "Beri-Terima · Lawan", prompt: "Lawan dari あげます (memberi kepada orang lain) adalah...", promptRomaji: "あげます ↔ ?", sub: "Menerima = ?.", options: [{ jp: "ならいます", romaji: "naraimasu" }, { jp: "もらいます", romaji: "moraimasu" }, { jp: "かります", romaji: "karimasu" }, { jp: "かいます", romaji: "kaimasu" }], answer: 1, explain: "BENAR: あげます (memberi) ↔ もらいます (menerima)." },
      { id: "rantv_7", type: "mcq", badge: "Belajar · Lawan", prompt: "「やまださんに にほんごを （　）。」 (Belajar bahasa Jepang dari Ibu Yamada.) Lawan dari おしえます adalah...", promptRomaji: "おしえます ↔ ?", sub: "Belajar dari guru/orang lain.", options: [{ jp: "おぼえます", romaji: "oboemasu" }, { jp: "ならいます", romaji: "naraimasu" }, { jp: "わすれます", romaji: "wasuremasu" }, { jp: "はじめます", romaji: "hajimemasu" }], answer: 1, explain: "BENAR: おしえます (mengajar) ↔ ならいます (belajar dari orang)." },
      { id: "rantv_8", type: "mcq", badge: "Jual-Beli · Lawan", prompt: "Lawan kata dari かいます (membeli) adalah...", promptRomaji: "かいます ↔ ?", sub: "Jangan tertukar dengan かします!", options: [{ jp: "うります", romaji: "urimasu" }, { jp: "かします", romaji: "kashimasu" }, { jp: "だします", romaji: "dashimasu" }, { jp: "かります", romaji: "karimasu" }], answer: 0, explain: "BENAR: かいます (membeli) ↔ うります (menjual)." },
      { id: "rantv_9", type: "mcq", badge: "Postur · Lawan", prompt: "Lawan kata dari すわります (duduk) adalah...", promptRomaji: "すわります ↔ ?", sub: "Berdiri di kelas/kereta.", options: [{ jp: "おきます", romaji: "okimasu" }, { jp: "たちます", romaji: "tachimasu" }, { jp: "ねます", romaji: "nemasu" }, { jp: "きます", romaji: "kimasu" }], answer: 1, explain: "BENAR: すわります (duduk) ↔ たちます (berdiri)." },
      { id: "rantv_10", type: "mcq", badge: "Ingatan · Lawan", prompt: "Lawan kata dari おぼえます (mengingat / menghafal) adalah...", promptRomaji: "おぼえます ↔ ?", sub: "Lupa tugas/payung.", options: [{ jp: "おわります", romaji: "owarimasu" }, { jp: "わすれます", romaji: "wasuremasu" }, { jp: "いれます", romaji: "iremasu" }, { jp: "しめます", romaji: "shimemasu" }], answer: 1, explain: "BENAR: おぼえます (mengingat/menghafal) ↔ わすれます (lupa)." }
    ]
  },
  {
    id: "sinonim_n5",
    icon: "🔁",
    title: "Sinonim & Persamaan Kata Dasar N5 (類義語・にた ことば)",
    refSource: "Minna no Nihongo I (Bab 1–25) & Persiapan JFT A1",
    summary: "Mengenali pasangan kata yang artinya berdekatan membantu menjawab soal JFT A1 dan menghindari kesalahan nuansa — misalnya kapan memakai とても vs たいへん, わかる vs しっている, atau すみません vs ごめんなさい.",
    tip: "Ingat dua jebakan paling sering di N5: 1) きく punya 2 arti (mendengar dengan を vs bertanya kepada orang dengan に); 2) わかる berarti memahami maknanya (tidak pakai しる untuk kemampuan bahasa), sedangkan しっている berarti tahu informasi atau kenal seseorang.",
    groups: [
      {
        name: "1. Kata Sifat & Adverbia Mirip",
        items: [
          { jp: "とても ≒ たいへん", kanji: "とても ≒ 大変", romaji: "totemo ≈ taihen", arti: "sangat — とても netral sehari-hari; たいへん sedikit lebih formal/tertulis" },
          { jp: "すこし ≒ ちょっと", kanji: "少し ≒ ちょっと", romaji: "sukoshi ≈ chotto", arti: "sedikit — ちょっと lebih lisan & halus saat menolak atau meminta maaf" },
          { jp: "たくさん ≒ おおい", kanji: "沢山 ≒ 多い", romaji: "takusan ≈ ooi", arti: "banyak — たくさん dipakai sebagai adverbia/benda; おおい adalah kata sifat い di predikat" },
          { jp: "すぐ ≒ はやく", kanji: "すぐ ≒ 早く", romaji: "sugu ≈ hayaku", arti: "segera (tanpa menunda) vs cepat (kecepatan atau lebih awal waktunya)" },
          { jp: "きれい ≒ うつくしい", kanji: "綺麗 ≒ 美しい", romaji: "kirei ≈ utsukushii", arti: "cantik / bersih harian (きれい termasuk KS-な!) vs indah mendalam (puitis/sastra)" }
        ]
      },
      {
        name: "2. Kata Kerja Mirip yang Sering Tertukar",
        items: [
          { jp: "みる ≒ よむ", kanji: "見る ≒ 読む", romaji: "miru ≈ yomu", arti: "melihat / menonton gambar & TV vs membaca teks (buku, koran, email)" },
          { jp: "きく (dengar) ≒ きく (tanya)", kanji: "聞く ≒ 訊く", romaji: "kiku ≈ kiku", arti: "mendengar (おんがくを きく) vs bertanya (せんせいに きく) — bedakan dari partikel!" },
          { jp: "はなす ≒ いう", kanji: "話す ≒ 言う", romaji: "hanasu ≈ iu", arti: "berbicara / bercakap / bahasa vs mengucapkan kata atau kalimat kutipan" },
          { jp: "わかる ≒ しっている", kanji: "分かる ≒ 知っている", romaji: "wakaru ≈ shitte iru", arti: "mengerti / paham maknanya vs tahu informasi atau mengenal seseorang" },
          { jp: "かえる ≒ もどる", kanji: "帰る ≒ 戻る", romaji: "kaeru ≈ modoru", arti: "pulang ke rumah / negara asal vs kembali ke titik atau tempat sebelumnya" }
        ]
      },
      {
        name: "3. Ungkapan & Nuansa Harian N5",
        items: [
          { jp: "もう ≒ すでに", kanji: "もう ≒ 既に", romaji: "mou ≈ sudeni", arti: "sudah — もう paling umum di lisan N5; すでに lebih resmi/tertulis" },
          { jp: "いつも ≒ まいにち", kanji: "いつも ≒ 毎日", romaji: "itsumo ≈ mainichi", arti: "selalu (di setiap kesempatan) vs setiap hari (rutinitas harian)" },
          { jp: "すみません ≒ ごめんなさい", kanji: "—", romaji: "sumimasen ≈ gomen nasai", arti: "maaf / permisi sopan ke siapa saja vs maaf akrab ke teman dekat atau keluarga" },
          { jp: "おわる ≒ やめる", kanji: "終わる ≒ 辞める", romaji: "owaru ≈ yameru", arti: "selesai alami sampai akhir vs berhenti / menghentikan di tengah jalan" }
        ]
      }
    ],
    questions: [
      { id: "rsin_1", type: "mcq", badge: "Adverbia · Formal", prompt: "Kata yang artinya sama dengan とても ('sangat') tetapi terdengar lebih formal atau tertulis adalah...", promptRomaji: "とても ≒ ?", sub: "Sering dipakai di berita/surat sopan.", options: [{ jp: "ちょっと", romaji: "chotto" }, { jp: "たいへん", romaji: "taihen" }, { jp: "いつも", romaji: "itsumo" }, { jp: "すぐ", romaji: "sugu" }], answer: 1, explain: "BENAR: たいへん (taihen) = sangat (lebih formal dari とても)." },
      { id: "rsin_2", type: "mcq", badge: "Adverbia · Lisan", prompt: "Versi lebih lisan dan halus dari すこし ('sedikit') yang sering dipakai saat menolak tawaran adalah...", promptRomaji: "すこし ≒ ?", sub: "Contoh: あしたは （　） いそがしいです。", options: [{ jp: "ちょっと", romaji: "chotto" }, { jp: "もう", romaji: "mou" }, { jp: "たくさん", romaji: "takusan" }, { jp: "すでに", romaji: "sudeni" }], answer: 0, explain: "BENAR: ちょっと (chotto) adalah padanan lisan dari すこし yang sangat halus saat menolak ajakan." },
      { id: "rsin_3", type: "mcq", badge: "Banyak · Pemakaian", prompt: "Pilih kalimat yang BENAR menggunakan kata sifat おおい ('banyak'):", promptRomaji: "たくさん vs おおい", sub: "おおい tidak bisa langsung menempel di depan KB dengan を!", options: [{ jp: "ひとが おおいです", romaji: "hito ga ooi desu" }, { jp: "おおい ひとを みました", romaji: "ooi hito o mimashita" }, { jp: "おおい りんごを たべます", romaji: "ooi ringo o tabemasu" }, { jp: "りんごが たくさん です", romaji: "ringo ga takusan desu" }], answer: 0, explain: "BENAR: ひとが おおいです (hito ga ooi desu). おおい dipakai sebagai predikat; untuk jumlah di depan kata kerja gunakan たくさん." },
      { id: "rsin_4", type: "mcq", badge: "Kerja · Paham vs Tahu", prompt: "「にほんごが （　） か。」 (Apakah kamu mengerti bahasa Jepang?)", promptRomaji: "わかる vs しっている", sub: "Kemampuan memahami makna bahasa!", options: [{ jp: "わかります", romaji: "wakarimasu" }, { jp: "しっています", romaji: "shitte imasu" }, { jp: "よみます", romaji: "yomimasu" }, { jp: "もどります", romaji: "modorimasu" }], answer: 0, explain: "BENAR: わかります (wakarimasu) dipakai untuk kemampuan memahami bahasa/makna. しっています untuk mengetahui informasi atau mengenal orang." },
      { id: "rsin_5", type: "mcq", badge: "Kerja · Pulang vs Kembali", prompt: "Untuk menyatakan 'pulang ke rumah / negara asal', kata kerja yang paling tepat adalah...", promptRomaji: "かえる vs もどる", sub: "Kembali ke tempat asal tinggal.", options: [{ jp: "かえる", romaji: "kaeru" }, { jp: "もどる", romaji: "modoru" }, { jp: "やめる", romaji: "yameru" }, { jp: "おわる", romaji: "owaru" }], answer: 0, explain: "BENAR: かえる (kaeru) = pulang ke rumah atau negara asal. もどる (modoru) = kembali ke titik sebelumnya." },
      { id: "rsin_6", type: "mcq", badge: "Kerja · Bicara vs Ucap", prompt: "「わたしは えいごを （　） ことができます。」 (Saya bisa berbicara bahasa Inggris.)", promptRomaji: "はなす vs いう", sub: "Untuk kemampuan bahasa gunakan...", options: [{ jp: "いう", romaji: "iu" }, { jp: "はなす", romaji: "hanasu" }, { jp: "きく", romaji: "kiku" }, { jp: "みる", romaji: "miru" }], answer: 1, explain: "BENAR: はなす (hanasu) dipakai untuk bercakap-cakap atau berbicara suatu bahasa. いう (iu) untuk mengucapkan kalimat/kutipan." },
      { id: "rsin_7", type: "mcq", badge: "Maaf · Kesopanan", prompt: "Ungkapan minta maaf yang paling aman dan sopan untuk orang asing, guru, atau atasan adalah...", promptRomaji: "すみません vs ごめんなさい", sub: "Bisa juga dipakai untuk 'permisi'!", options: [{ jp: "ごめんなさい", romaji: "gomen nasai" }, { jp: "すみません", romaji: "sumimasen" }, { jp: "やめます", romaji: "yamemasu" }, { jp: "もう", romaji: "mou" }], answer: 1, explain: "BENAR: すみません (sumimasen) sopan dipakai ke siapa saja (termasuk untuk memanggil pelayan atau permisi). ごめんなさい lebih akrab." },
      { id: "rsin_8", type: "mcq", badge: "Kerja · Selesai vs Berhenti", prompt: "「しごとが 5じに （　）。」 (Pekerjaan selesai secara alami pada jam 5.)", promptRomaji: "おわる vs やめる", sub: "Tuntas sesuai jadwal.", options: [{ jp: "おわります", romaji: "owarimasu" }, { jp: "やめます", romaji: "yamemasu" }, { jp: "もどります", romaji: "modorimasu" }, { jp: "かります", romaji: "karimasu" }], answer: 0, explain: "BENAR: おわります (owarimasu) = selesai alami sampai akhir. やめます (yamemasu) = berhenti di tengah jalan atau menghentikan kebiasaan." },
      { id: "rsin_9", type: "mcq", badge: "Kerja · Makna Ganda", prompt: "Pada kalimat 「せんせいに ききます」, arti kata きく adalah...", promptRomaji: "おんがくを きく vs せんせいに きく", sub: "Perhatikan partikel に sebelum きく!", options: [{ jp: "mendengar", romaji: "listen" }, { jp: "bertanya", romaji: "ask" }, { jp: "membaca", romaji: "read" }, { jp: "menulis", romaji: "write" }], answer: 1, explain: "BENAR: Dengan partikel に (kepada guru), ききます berarti 'bertanya'. Dengan を (おんがくを ききます), artinya 'mendengar'." },
      { id: "rsin_10", type: "mcq", badge: "Waktu · Sudah", prompt: "「（　） ひるごはんを たべました。」 (Saya sudah makan siang.)", promptRomaji: "もう ≒ すでに", sub: "Kata sehari-hari paling umum di N5.", options: [{ jp: "もう", romaji: "mou" }, { jp: "いつも", romaji: "itsumo" }, { jp: "すぐ", romaji: "sugu" }, { jp: "ちょっと", romaji: "chotto" }], answer: 0, explain: "BENAR: もう (mou) = sudah (harian N5). Padanan lebih formal/tertulisnya adalah すでに (sudeni)." }
    ]
  }
];
