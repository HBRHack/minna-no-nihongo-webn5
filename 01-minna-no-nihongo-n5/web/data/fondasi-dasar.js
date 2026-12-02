/* Materi Basic Fondasi (Pondasi Nol Sebelum Bab 1) + 5 Trik Jitu Soal Pilihan Ganda N5
 * Seluruh kanji memakai format furigana ketat 漢字[かな].
 */
window.MNN_FONDASI = {
  title: "Fondasi Dasar Bahasa Jepang (Bab 0) & Trik Cepat Jawab Soal",
  subtitle: "Panduan pemula mutlak: struktur kalimat S-O-P terbalik, 3 aksara, 8 partikel kunci, peta konjugasi N5, & 5 trik cepat MCQ.",
  sections: [
    {
      id: "fondasi-order",
      badge: "Pilar 1 · Logika Kalimat",
      title: "Pola Kalimat Jepang: Predikat Selalu di Belakang (S-O-P)",
      summary: "Berbeda dengan bahasa Indonesia (Saya makan nasi), bahasa Jepang selalu menaruh kata kerja atau です di paling belakang (わたしは ごはんを たべます). Partikel menempel di BELAKANG kata benda yang dijelaskan.",
      points: [
        {
          label: "Rumus Urutan Baku",
          jp: "[Topik] は ＋ [Waktu] に ＋ [Tempat] で ＋ [Objek] を ＋ [Predikat].",
          romaji: "[Topik] wa + [Waktu] ni + [Tempat] de + [Objek] o + [Predikat].",
          id: "Topik/Subjek di depan, keterangan waktu & tempat di tengah, objek sebelum kata kerja, predikat paling akhir."
        },
        {
          label: "Contoh Lengkap",
          jp: "わたしは 7じに うちで パンを たべます。",
          romaji: "Watashi wa shichi-ji ni uchi de pan o tabemasu.",
          id: "Saya makan roti di rumah pada jam 7."
        },
        {
          label: "Kalimat Sopan vs Kasual",
          jp: "です / ます (Sopan Minna) ↔ だ / Bentuk Kamus (Kasual Teman)",
          romaji: "desu / masu ↔ da / jishokei",
          id: "Semua bab Minna memakai です/ます agar sopan ke atasan/guru/orang baru. Bentuk biasa dipakai untuk teman akrab atau anak kalimat (Bab 20–22)."
        }
      ],
      scripts: [
        {
          name: "ひらがな (Hiragana)",
          use: "Huruf lentur untuk kata asli Jepang, partikel (は・を・へ・に・で), dan akhiran tata bahasa.",
          example: "わたし・食[た]べます・おはよう"
        },
        {
          name: "カタカナ (Katakana)",
          use: "Huruf bersudut tajam untuk kata serapan asing, nama negara/orang asing, dan bunyi/penekanan.",
          example: "コーヒー・インドネシア・アパート"
        },
        {
          name: "漢字[かんじ] (Kanji)",
          use: "Huruf bermakna yang berasal dari Tiongkok. Di aplikasi ini, tiap Kanji disertai bacaan furigana agar mudah dibaca & dilafalkan.",
          example: "日本[にほん]・会社[かいしゃ]・勉強[べんきょう]"
        }
      ]
    },
    {
      id: "fondasi-particles",
      badge: "Pilar 2 · Peta Partikel",
      title: "8 Partikel Kunci N5 (Jangan Tertukar!)",
      summary: "Hampir separuh kesalahan soal pemula terjadi karena tertukar fungsi partikel. Cek kata sebelum DAN kata kerja sesudah kotak kosong.",
      particles: [
        {
          p: "は",
          romaji: "wa",
          role: "Penanda Topik",
          rule: "Menandai pokok bahasan ('mengenai...'). Ditulis は tetapi dibaca wa.",
          jp: "わたしは インドネシア人[じん]です。",
          exampleRomaji: "Watashi wa Indoneshia-jin desu.",
          id: "Saya orang Indonesia."
        },
        {
          p: "が",
          romaji: "ga",
          role: "Subjek & Perasaan/Kemampuan",
          rule: "Wajib bersama すき・きらい・じょうず・へた・わかります・ほしい・あります・います・できます.",
          jp: "にほんごが わかります。",
          exampleRomaji: "Nihongo ga wakarimasu.",
          id: "Saya mengerti bahasa Jepang."
        },
        {
          p: "を",
          romaji: "o",
          role: "Objek Langsung & Tempat Melintas",
          rule: "Menempel di benda yang dikenai aksi (dibaca 'o'), atau jalur keluar/melewati (へやを でます).",
          jp: "みずを のみます。",
          exampleRomaji: "Mizu o nomimasu.",
          id: "Saya minum air."
        },
        {
          p: "に",
          romaji: "ni",
          role: "Titik Waktu, Tujuan, Keberadaan",
          rule: "Dipakai untuk jam/hari bertanggal, tujuan penerima (あげます), & keberadaan diam (あります/います).",
          jp: "6じに おきます。つくえの うえに ほんが あります。",
          exampleRomaji: "Roku-ji ni okimasu. Tsukue no ue ni hon ga arimasu.",
          id: "Bangun jam 6. Di atas meja ada buku."
        },
        {
          p: "で",
          romaji: "de",
          role: "Tempat Aksi, Alat/Transportasi, Bahasa",
          rule: "Dipakai jika ada aktivitas dilakukan di tempat tersebut, atau menggunakan alat/kendaraan/bahasa.",
          jp: "バスで こうじょうへ いきます。にほんごで はなします。",
          exampleRomaji: "Basu de koujou e ikimasu. Nihongo de hanashimasu.",
          id: "Pergi ke pabrik naik bus. Berbicara dengan bahasa Jepang."
        },
        {
          p: "へ",
          romaji: "e",
          role: "Arah Pergerakan",
          rule: "Khusus untuk arah ke suatu tempat bersama いきます・きます・かえります. Dibaca 'e'.",
          jp: "にほんへ いきます。",
          exampleRomaji: "Nihon e ikimasu.",
          id: "Saya pergi ke Jepang."
        },
        {
          p: "と",
          romaji: "to",
          role: "Dan (Lengkap) / Bersama",
          rule: "Menghubungkan 2 kata benda ('A dan B') atau teman melakukan aksi ('bersama ...').",
          jp: "ともだちと にほんごを べんきょうします。",
          exampleRomaji: "Tomodachi to Nihongo o benkyou shimasu.",
          id: "Belajar bahasa Jepang bersama teman."
        },
        {
          p: "から・まで",
          romaji: "kara · made",
          role: "Dari / Mulai — Sampai",
          rule: "Menandai batas awal (から) dan batas akhir (まで) untuk waktu maupun jarak.",
          jp: "8じから 5じまで はたらきます。",
          exampleRomaji: "Hachi-ji kara go-ji made hatarakimasu.",
          id: "Bekerja dari jam 8 sampai jam 5."
        }
      ]
    },
    {
      id: "fondasi-verbs",
      badge: "Pilar 3 · Konjugasi Inti",
      title: "Peta Cepat Kata Kerja & Kata Sifat (Bab 4–25)",
      summary: "Kenali bentuk ujung kalimat terlebih dahulu untuk membaca makna waktu (kini/lampau) dan sikap (positif/negatif/ajakan/keharusan).",
      groups: [
        {
          label: "4 Bentuk Dasar Kata Kerja (Bab 4)",
          rows: [
            { form: "～ます", romaji: "-masu", meaning: "Akan / Kebiasaan (Positif)", example: "いきます (pergi)" },
            { form: "～ません", romaji: "-masen", meaning: "Tidak akan / Tidak (Negatif)", example: "いきません (tidak pergi)" },
            { form: "～ました", romaji: "-mashita", meaning: "Sudah (Lampau Positif)", example: "いきました (sudah pergi)" },
            { form: "～ませんでした", romaji: "-masen deshita", meaning: "Tidak jadi / Tidak (Lampau Negatif)", example: "いきませんでした (tidak pergi tadi)" }
          ]
        },
        {
          label: "3 Bentuk Sambung Lanjutan N5",
          rows: [
            { form: "て形[けい] (Bab 14–16)", romaji: "te-kei", meaning: "Tolong (～てください), sedang (～ています), izin (～てもいい), urutan aksi", example: "たべて ください" },
            { form: "ない形[けい] (Bab 17)", romaji: "nai-kei", meaning: "Jangan (～ないで), harus (～なければなりません), tidak perlu (～なくてもいい)", example: "いかないで ください" },
            { form: "た形[けい] (Bab 19)", romaji: "ta-kei", meaning: "Pernah (～たことがあります), kegiatan selang-seling (～たり～たり), kasual lampau", example: "いった ことが あります" }
          ]
        },
        {
          label: "Kata Sifat い vs Kata Sifat な (Wajib Hafal Jebakan!)",
          rows: [
            { form: "Kata Sifat い", romaji: "i-keiyoushi", meaning: "Negatif: coret い + くないです. Lampau: coret い + かったです.", example: "たかい → たかくないです / たかかったです" },
            { form: "Kata Sifat な", romaji: "na-keiyoushi", meaning: "Merangkai kata benda pakai な. Negatif: じゃありません. Lampau: でした.", example: "ひま → ひまな ひと / ひまじゃありません" },
            { form: "⚠️ 3 Kata Sifat な Berakhiran い", romaji: "jebakan klasik!", meaning: "きれい (bersih/cantik), ゆうめい (terkenal), きらい (benci) ADALAH sifat な, BUKAN い!", example: "きれいな へや (BENAR) · きれくない (SALAH!)" }
          ]
        }
      ]
    }
  ],
  tricks: [
    {
      id: "trick-01",
      no: 1,
      title: "Selalu Cek Akhir Kalimat Dulu Sebelum Membaca Awal Kalimat",
      rule: "Bahasa Jepang menentukan jenis kalimat (lampau, negatif, ajakan, izin, keharusan) di UJUNG kalimat. Membaca belakang terlebih dahulu langsung memangkas 2–3 opsi yang tidak cocok.",
      exampleJp: "きのう ともだちと えいがを （みませんでした）。",
      exampleRomaji: "Kinou tomodachi to eiga o (mimasen deshita).",
      exampleId: "Kemarin tidak menonton film bersama teman.",
      takeaway: "Lihat kata paling belakang untuk menebak pola grammar: ～ませんか = mengajak, ～てはいけません = melarang, ～なくてもいいです = tidak wajib."
    },
    {
      id: "trick-02",
      no: 2,
      title: "Kunci Penanda Waktu (きのう / あした / まいにち) Sebelum Pilih Tenses",
      rule: "Kata keterangan waktu hampir selalu mengunci akhiran kata kerja/kata sifat.",
      exampleJp: "せんしゅうの テストは むずかしかったです。",
      exampleRomaji: "Senshuu no tesuto wa muzukashikatta desu.",
      exampleId: "Tes minggu lalu sulit.",
      takeaway: "きのう / せんしゅう / 去年[きょねん] → wajib lampau (～ました / ～かった / ～でした). あした / らいしゅう / まいにち → non-lampau (～ます / ～ません)."
    },
    {
      id: "trick-03",
      no: 3,
      title: "Bedakan Partikel に vs で dengan Tes 'Ada Aksi atau Hanya Diam/Tujuan?'",
      rule: "Banyak soal menjebak siswa memakai に untuk tempat bekerja atau belajar. Ingat: tempat melakukan AKSI selalu pakai で, sedangkan keberadaan diam (あります・います・すみます) baru pakai に.",
      exampleJp: "わたしは おおさかの こうじょうで はたらきます。／ ほっかいどうに すんでいます。",
      exampleRomaji: "Watashi wa Oosaka no koujou de hatarakimasu. / Hokkaidou ni sunde imasu.",
      exampleId: "Saya bekerja di pabrik Osaka (aksi → で). / Tinggal di Hokkaido (keberadaan → に).",
      takeaway: "Ada aktivitas aktif (たべます・べんきょうします・はたらきます) = で. Hanya ada/tinggal/tujuan (あります・います・いきます/につきます) = に."
    },
    {
      id: "trick-04",
      no: 4,
      title: "Waspada Jebakan Huruf い pada Kata Kerja Kel. I & Sifat な",
      rule: "Pada Kata Kerja Kelompok I berakhiran い sebelum ます (かいます, はらいます, あいます), ubahan bentuk -Nai adalah わ (かわない), BUKAN あ (かあない)! Dan pada Kata Sifat, きれい・ゆうめい・きらい tetap memakai な dan じゃありません.",
      exampleJp: "おかねを はらわなければ なりません。／ ここは きれいな まちです。",
      exampleRomaji: "Okane o harawanakereba narimasen. / Koko wa kirei na machi desu.",
      exampleId: "Harus membayar uang. / Di sini kota yang bersih/indah.",
      takeaway: "Jangan pernah terjebak suara 'i' di akhir kata! Hafalkan: います → わない dan きれい・ゆうめい・きらい = Sifat な."
    },
    {
      id: "trick-05",
      no: 5,
      title: "Eliminasi 2 Opsi yang Bertolak Belakang Secara Tata Bahasa",
      rule: "Dalam 4 opsi MCQ (A/B/C/D), sering ada 1–2 opsi dengan bentuk mustahil (mis. kata kerja dicampur くない, atau bentuk ない + ていません bersamaan). Coret opsi yang salah bentuknya lebih dulu baru bandingkan artinya.",
      exampleJp: "くすりを （のまなければ） なりません。",
      exampleRomaji: "Kusuri o (nomanakereba) narimasen.",
      exampleId: "Harus minum obat.",
      takeaway: "Jika ragu arti, cek sambungan huruf terakhir: ～なければ pasangannya なりません, ～ても pasangannya いいです, ～ては pasangannya いけません."
    }
  ]
};
