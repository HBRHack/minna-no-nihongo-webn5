/* Materi Basic Fondasi (Pondasi Nol Sebelum Bab 1) + 5 Trik Jitu Soal Pilihan Ganda N5
 * Seluruh kanji memakai format furigana ketat 漢字[かな], seluruh frasa Jepang disertai romaji,
 * dan mengikuti 5 urutan kognitif penjelasan manusiawi tanpa singkatan rumus kaku.
 */
window.MNN_FONDASI = {
  title: "Fondasi Dasar Bahasa Jepang (Bab 0) & Trik Cepat Jawab Soal",
  subtitle: "Panduan pemula mutlak hingga kit merakit kalimat Bab 1–25: logika kalimat, 3 aksara, 8 partikel, konjugasi, keinginan & izin, sambung kalimat, pendapat & memberi-menerima, waktu & syarat, perubahan kata, 5W+1H & berapa, angka/satuan hitung, plus 5 trik cepat MCQ.",
  categories: [
    { id: "dasar", label: "🧱 Dasar & Partikel", desc: "Logika kalimat, 3 aksara, 8 partikel kunci & pengantar bentuk" },
    { id: "perubahan", label: "🔄 Perubahan & Negatif/Lampau", desc: "Matriks 4 waktu (positif, negatif, lampau, negatif lampau), kata kerja, kata sifat & kata keterangan" },
    { id: "kalimat", label: "✍️ Merakit Kalimat (Bab 13–25)", desc: "Keinginan, izin/larangan, sambung kalimat, pendapat, memberi-menerima, waktu & syarat" },
    { id: "tanya_angka", label: "❓ 5W+1H, Berapa & Satuan", desc: "Kata tanya 5W+1H, いくら/いくつ/どのくらい, angka besar & 10 satuan hitung" },
    { id: "trik", label: "⚡ 5 Trik Cepat MCQ", desc: "5 jurus eliminasi & kunci ekor kalimat untuk tes N5" }
  ],
  sections: [
    {
      id: "fondasi-order",
      category: "dasar",
      badge: "Pilar 1 · Logika Kalimat",
      title: "Pola Kalimat Jepang: Predikat Selalu di Belakang",
      summary: "Berbeda dengan bahasa Indonesia (Saya makan roti), bahasa Jepang selalu menaruh kata kerja atau です (desu) di paling belakang. Partikel menempel di belakang setiap kata untuk menandai perannya.",
      why: "Pernah merasa bingung saat menerjemahkan kalimat Jepang kata demi kata dari depan ke belakang, lalu artinya terasa terbalik? Itu karena pembelajar Indonesia terbiasa menaruh kata kerja tepat setelah subjek, sedangkan penutur Jepang menyimpan inti aksi atau simpulan kalimat di paling akhir.",
      analogy: "Bayangkan kalimat Jepang seperti rangkaian kereta api: gerbong depan membawa penumpang dan barang ([Subjek/Topik], [Keterangan Waktu], [Tempat], [Objek]), lalu setiap gerbong ditempeli stiker label partikel di belakangnya (は wa, に ni, で de, を o). Lokomotif penentu arah kalimat ([Kata Kerja] atau です desu) selalu ditaruh di gerbong paling belakang. Sebelum mendengar ujung kalimat, kita belum tahu apakah aksi itu positif, negatif, lampau, atau pertanyaan!",
      microChunk: {
        label: "Rumus Inti Urutan Kalimat",
        jp: "[Subjek/Topik] ＋ は ＋ [Keterangan Waktu] ＋ に ＋ [Tempat] ＋ で ＋ [Objek] ＋ を ＋ [Kata Kerja]",
        romaji: "[Subjek/Topik] + wa + [Keterangan Waktu] + ni + [Tempat] + de + [Objek] + o + [Kata Kerja]",
        id: "Topik/Subjek di depan, keterangan waktu & tempat di tengah, objek tepat sebelum kata kerja, dan predikat selalu paling akhir."
      },
      points: [
        {
          label: "Rumus Kalimat Kata Benda (Perkenalan & Fakta)",
          jp: "[Subjek/Topik] ＋ は ＋ [Predikat (Kata Benda)] ＋ です",
          romaji: "[Subjek/Topik] + wa + [Predikat (Kata Benda)] + desu",
          id: "Dipakai untuk menyatakan identitas, profesi, asal negara, atau kepemilikan tanpa kata kerja."
        },
        {
          label: "Contoh Lengkap 3 Aksara (Kalimat Beraksi)",
          jp: "わたしは 7時[しちじ]に ホテルで コーヒーと パンを 食[た]べます。",
          romaji: "Watashi wa shichi-ji ni hoteru de koohii to pan o tabemasu.",
          id: "Saya minum kopi dan makan roti di hotel pada jam 7."
        },
        {
          label: "Kalimat Sopan vs Kasual",
          jp: "[Predikat]-ます／です (Sopan) ↔ [Bentuk Kamus (Jishokei)]／だ (da) (Kasual Teman)",
          romaji: "[Predikat]-masu / desu (Sopan) ↔ [Bentuk Kamus (Jishokei)] / da (Kasual Teman)",
          id: "Semua materi awal Minna memakai です (desu) / ます (masu) agar sopan kepada guru, atasan, dan orang baru. Bentuk kasual dipakai untuk teman akrab atau anak kalimat (Bab 20–22)."
        }
      ],
      scripts: [
        {
          name: "ひらがな (Hiragana)",
          use: "Huruf lentur untuk kata asli Jepang, partikel penunjuk peran (は wa・を o・へ e・に ni・で de), serta akhiran perubahan kata kerja dan kata sifat.",
          example: "わたし・食[た]べます・おはよう",
          exampleRomaji: "watashi · tabemasu · ohayou",
          sentenceJp: "わたしは まいあさ はやく おきます。",
          sentenceRomaji: "Watashi wa maiasa hayaku okimasu.",
          sentenceId: "Saya setiap pagi bangun lebih awal."
        },
        {
          name: "カタカナ (Katakana)",
          use: "Huruf bersudut tegas untuk kata serapan bahasa asing (seperti コーヒー koohii 'kopi', バス basu 'bus', ホテル hoteru 'hotel'), nama negara dan nama orang asing, serta penekanan bunyi.",
          example: "コーヒー・インドネシア・アパート・ホテル",
          exampleRomaji: "koohii · Indoneshia · apaato · hoteru",
          sentenceJp: "ホテルの ロビーで コーヒーを のみます。",
          sentenceRomaji: "Hoteru no robii de koohii o nomimasu.",
          sentenceId: "Minum kopi di lobi hotel."
        },
        {
          name: "漢字[かんじ] (Kanji)",
          use: "Huruf bermakna padat yang berasal dari Tiongkok. Di aplikasi ini setiap Kanji dilengkapi bacaan furigana di atasnya agar langsung terbaca tanpa menebak-nebak.",
          example: "日本[にほん]・会社[かいしゃ]・勉強[べんきょう]",
          exampleRomaji: "Nihon · kaisha · benkyou",
          sentenceJp: "日本[にほん]の 会社[かいしゃ]で 日本語[にほんご]を 勉強[べんきょう]します。",
          sentenceRomaji: "Nihon no kaisha de Nihongo o benkyou shimasu.",
          sentenceId: "Belajar bahasa Jepang di perusahaan Jepang."
        }
      ],
      nonExamples: [
        {
          rightJp: "わたしは ホテルで コーヒーを のみます。",
          rightRomaji: "Watashi wa hoteru de koohii o nomimasu.",
          rightId: "Saya minum kopi di hotel.",
          wrongJp: "わたしは のみます コーヒーを ホテルで。",
          wrongRomaji: "Watashi wa nomimasu koohii o hoteru de.",
          why: "Salah karena kata kerja のみます (nomimasu) ditaruh di tengah meniru urutan bahasa Indonesia. Di bahasa Jepang, kata kerja wajib di akhir kalimat."
        },
        {
          rightJp: "ホテルで バスを 待[ま]ちます。",
          rightRomaji: "Hoteru de basu o machimasu.",
          rightId: "Menunggu bus di hotel.",
          wrongJp: "ほてるで ばすを 待[ま]ちます。",
          wrongRomaji: "hoteru de basu o machimasu.",
          why: "Kata serapan asing seperti ホテル (hoteru) dan バス (basu) secara alami ditulis dengan Katakana, bukan Hiragana."
        }
      ],
      miniCheck: [
        {
          id: "fc_order_1",
          prompt: "Susun kalimat yang wajar dan benar untuk arti: 'Saya minum kopi di restoran.'",
          promptJp: "わたしは （　　　　　　　　　　　）。",
          promptRomaji: "Watashi wa ( ... ).",
          options: [
            { jp: "レストランで コーヒーを のみます", romaji: "resutoran de koohii o nomimasu" },
            { jp: "のみます コーヒーを レストランで", romaji: "nomimasu koohii o resutoran de" },
            { jp: "コーヒーを のみます レストランで", romaji: "koohii o nomimasu resutoran de" }
          ],
          answer: 0,
          feedbackRight: "Tepat! Tempat (レストランで resutoran de) dan objek (コーヒーを koohii o) berada di depan, sedangkan kata kerja のみます (nomimasu) mengunci di paling akhir.",
          feedbackWrong: "Ingat kereta api Jepang: lokomotif kata kerja のみます (nomimasu) harus selalu berada di gerbong paling belakang, jadi pilih 「レストランで コーヒーを のみます」(resutoran de koohii o nomimasu)."
        },
        {
          id: "fc_order_2",
          prompt: "Manakah penulisan kata serapan 'kopi' dan 'hotel' yang tepat dalam aksara Jepang?",
          promptJp: "ホテル · コーヒー vs ほてる · こーひー",
          promptRomaji: "hoteru · koohii",
          options: [
            { jp: "カタカナ：ホテル・コーヒー", romaji: "Katakana: hoteru · koohii" },
            { jp: "ひらがな：ほてる・こーひー", romaji: "Hiragana: hoteru · koohii" }
          ],
          answer: 0,
          feedbackRight: "Benar! Kata serapan dari bahasa asing ditulis memakai カタカナ (Katakana): ホテル (hoteru) dan コーヒー (koohii).",
          feedbackWrong: "Kata serapan asing (seperti hotel dan kopi) memakai カタカナ (Katakana) yang bersudut tegas, bukan Hiragana."
        }
      ]
    },
    {
      id: "fondasi-particles",
      category: "dasar",
      badge: "Pilar 2 · Peta Partikel",
      title: "8 Partikel Kunci N5 (Kenali Peran, Jangan Tertukar!)",
      summary: "Hampir separuh kesalahan pemula terjadi karena tertukar partikel. Selalu periksa kata benda SEBELUM kotak kosong dan predikat/kata kerja SESUDAH kotak kosong.",
      why: "Dalam bahasa Indonesia, kita mengandalkan posisi dan kata depan seperti 'di', 'ke', atau 'dengan'. Di bahasa Jepang, jika urutan kata benda digeser sedikit, maknanya tetap jelas berkat partikel. Begitu salah menempelkan partikel, peran pelaku dan objek bisa tertukar total.",
      analogy: "Anggap partikel seperti label pengenal di stasiun: は (wa) adalah lampu sorot topik ('mengenai...'); が (ga) adalah panah fokus untuk hal yang disukai, dimengerti, atau ada; に (ni) adalah pin koordinat diam di peta; sedangkan で (de) adalah panggung tempat sebuah aksi sedang berlangsung atau alat yang dipakai.",
      microChunk: {
        label: "Rumus Inti Membaca Partikel",
        jp: "[Kata Benda / Keterangan] ＋ [Partikel Penentu Peran] ＋ ... ＋ [Predikat (Kata Kerja / Kata Sifat)]",
        romaji: "[Kata Benda / Keterangan] + [Partikel Penentu Peran] + ... + [Predikat (Kata Kerja / Kata Sifat)]",
        id: "Partikel selalu menempel di BELAKANG kata benda yang dijelaskannya, dan pilihannya sering dikunci oleh kata kerja di akhir kalimat."
      },
      particles: [
        {
          p: "は",
          romaji: "wa",
          role: "Penanda Topik",
          formula: "[Subjek/Topik] ＋ は ＋ [Predikat]",
          formulaRomaji: "[Subjek/Topik] + wa + [Predikat]",
          rule: "Menandai pokok bahasan ('mengenai...'). Ditulis huruf は (ha), namun saat menjadi partikel topik wajib dibaca wa.",
          jp: "わたしは インドネシア人[じん]です。",
          exampleRomaji: "Watashi wa Indoneshia-jin desu.",
          id: "Saya orang Indonesia."
        },
        {
          p: "が",
          romaji: "ga",
          role: "Subjek & Perasaan/Kemampuan",
          formula: "[Subjek/Sasaran] ＋ が ＋ [Kata Sifat/Kata Kerja Perasaan & Keberadaan]",
          formulaRomaji: "[Subjek/Sasaran] + ga + [Kata Sifat/Kata Kerja Perasaan & Keberadaan]",
          rule: "Pasangan alami untuk すき (suki 'suka'), きらい (kirai 'benci'), じょうず (jouzu 'pandai'), へた (heta 'kurang mahir'), わかります (wakarimasu 'mengerti'), ほしい (hoshii 'ingin'), あります (arimasu 'ada benda mati'), います (imasu 'ada makhluk hidup'), dan できます (dekimasu 'bisa').",
          jp: "日本語[にほんご]が わかります。",
          exampleRomaji: "Nihongo ga wakarimasu.",
          id: "Saya mengerti bahasa Jepang."
        },
        {
          p: "を",
          romaji: "o",
          role: "Objek Langsung & Jalur Melintas",
          formula: "[Objek] ＋ を ＋ [Kata Kerja Aksi]",
          formulaRomaji: "[Objek] + o + [Kata Kerja Aksi]",
          rule: "Menempel di belakang benda yang dikenai aksi (dibaca 'o'), atau jalur yang ditinggalkan/dilalui seperti へやを でます (heya o demasu 'keluar dari kamar').",
          jp: "コーヒーを のみます。",
          exampleRomaji: "Koohii o nomimasu.",
          id: "Saya minum kopi."
        },
        {
          p: "に",
          romaji: "ni",
          role: "Titik Waktu, Penerima, & Keberadaan Diam",
          formula: "[Jam/Tanggal/Lokasi Diam/Penerima] ＋ に ＋ [Kata Kerja]",
          formulaRomaji: "[Jam/Tanggal/Lokasi Diam/Penerima] + ni + [Kata Kerja]",
          rule: "Dipakai untuk waktu berangka seperti 6時[ろくじ]に (roku-ji ni 'pada jam 6'), penerima aksi seperti あげます (agemasu 'memberi'), serta posisi diam bersama あります (arimasu 'ada') dan います (imasu 'ada').",
          jp: "6時[ろくじ]に おきます。つくえの うえに ノートが あります。",
          exampleRomaji: "Roku-ji ni okimasu. Tsukue no ue ni nooto ga arimasu.",
          id: "Bangun pada jam 6. Di atas meja ada buku catatan."
        },
        {
          p: "で",
          romaji: "de",
          role: "Tempat Aksi, Alat/Transportasi, & Bahasa",
          formula: "[Tempat Aksi / Kendaraan / Alat / Bahasa] ＋ で ＋ [Kata Kerja Aksi]",
          formulaRomaji: "[Tempat Aksi / Kendaraan / Alat / Bahasa] + de + [Kata Kerja Aksi]",
          rule: "Dipakai saat ada aktivitas aktif di suatu tempat, atau menunjukkan alat/kendaraan/bahasa yang dipakai untuk melakukan aksi.",
          jp: "バスで 工場[こうじょう]へ 行[い]きます。日本語[にほんご]で 話[はな]します。",
          exampleRomaji: "Basu de koujou e ikimasu. Nihongo de hanashimasu.",
          id: "Pergi ke pabrik naik bus. Berbicara dengan bahasa Jepang."
        },
        {
          p: "へ",
          romaji: "e",
          role: "Arah Pergerakan",
          formula: "[Tempat Tujuan] ＋ へ ＋ [行[い]きます／来[き]ます／帰[かえ]ります]",
          formulaRomaji: "[Tempat Tujuan] + e + [ikimasu / kimasu / kaerimasu]",
          rule: "Khusus menandai arah tujuan perpindahan bersama 行[い]きます (ikimasu 'pergi'), 来[き]ます (kimasu 'datang'), dan 帰[かえ]ります (kaerimasu 'pulang'). Ditulis へ (he) tapi dibaca 'e'.",
          jp: "日本[にほん]へ 行[い]きます。",
          exampleRomaji: "Nihon e ikimasu.",
          id: "Saya pergi ke Jepang."
        },
        {
          p: "と",
          romaji: "to",
          role: "Dan (Lengkap) / Bersama",
          formula: "[Kata Benda 1] ＋ と ＋ [Kata Benda 2]   |   [Orang] ＋ と ＋ [Kata Kerja]",
          formulaRomaji: "[Kata Benda 1] + to + [Kata Benda 2]   |   [Orang] + to + [Kata Kerja]",
          rule: "Menghubungkan dua kata benda secara lengkap ('A dan B') atau menyebut teman yang melakukan aktivitas bersama.",
          jp: "ともだちと 日本語[にほんご]を 勉強[べんきょう]します。",
          exampleRomaji: "Tomodachi to Nihongo o benkyou shimasu.",
          id: "Belajar bahasa Jepang bersama teman."
        },
        {
          p: "から・まで",
          romaji: "kara · made",
          role: "Dari / Mulai — Sampai",
          formula: "[Titik Awal] ＋ から ＋ [Titik Akhir] ＋ まで ＋ [Predikat]",
          formulaRomaji: "[Titik Awal] + kara + [Titik Akhir] + made + [Predikat]",
          rule: "から (kara) menandai batas mulai dan まで (made) menandai batas akhir, baik untuk rentang waktu maupun jarak tempat.",
          jp: "8時[はちじ]から 5時[ごじ]まで 働[はたら]きます。",
          exampleRomaji: "Hachi-ji kara go-ji made hatarakimasu.",
          id: "Bekerja dari jam 8 sampai jam 5."
        }
      ],
      nonExamples: [
        {
          rightJp: "レストランで パンを 食[た]べます。",
          rightRomaji: "Resutoran de pan o tabemasu.",
          rightId: "Makan roti di restoran.",
          wrongJp: "レストランに パンを 食[た]べます。",
          wrongRomaji: "Resutoran ni pan o tabemasu.",
          why: "Salah karena 食[た]べます (tabemasu 'makan') adalah aksi aktif di tempat tersebut, sehingga wajib memakai で (de), bukan に (ni)."
        },
        {
          rightJp: "わたしは 日本語[にほんご]が すきです。",
          rightRomaji: "Watashi wa Nihongo ga suki desu.",
          rightId: "Saya suka bahasa Jepang.",
          wrongJp: "わたしは 日本語[にほんご]を すきです。",
          wrongRomaji: "Watashi wa Nihongo o suki desu.",
          why: "すきです (suki desu 'suka') bukan kata kerja aksi fisik, melainkan kata sifat perasaan — sasarannya ditandai が (ga), bukan を (o)."
        }
      ],
      miniCheck: [
        {
          id: "fc_part_1",
          prompt: "Pilih partikel yang tepat untuk kalimat: 'Saya makan roti di kafe.'",
          promptJp: "わたしは カフェ（　　） パンを 食[た]べます。",
          promptRomaji: "Watashi wa kafe ( _ ) pan o tabemasu.",
          options: [
            { jp: "で", romaji: "de" },
            { jp: "に", romaji: "ni" },
            { jp: "へ", romaji: "e" }
          ],
          answer: 0,
          feedbackRight: "Tepat! Ada aksi aktif 食[た]べます (tabemasu 'makan') di kafe, jadi panggung aksinya memakai で (de).",
          feedbackWrong: "Karena di kafe terjadi aksi aktif (makan), gunakan partikel panggung aksi で (de), bukan に (ni) atau へ (e)."
        },
        {
          id: "fc_part_2",
          prompt: "Pilih partikel yang tepat di depan kata わかります (wakarimasu 'mengerti'):",
          promptJp: "わたしは カタカナ（　　） わかります。",
          promptRomaji: "Watashi wa katakana ( _ ) wakarimasu.",
          options: [
            { jp: "が", romaji: "ga" },
            { jp: "を", romaji: "o" },
            { jp: "で", romaji: "de" }
          ],
          answer: 0,
          feedbackRight: "Benar! Kata kemampuan seperti わかります (wakarimasu) selalu berpasangan dengan が (ga).",
          feedbackWrong: "わかる／わかります (wakaru / wakarimasu 'mengerti') menyatakan kemampuan/pemahaman, sehingga sasarannya memakai が (ga), bukan を (o)."
        }
      ]
    },
    {
      id: "fondasi-verbs",
      category: "dasar",
      badge: "Pilar 3 · Konjugasi Inti",
      title: "Peta Cepat Kata Kerja & Kata Sifat (Bab 4–25)",
      summary: "Kenali bentuk ujung kalimat terlebih dahulu untuk langsung membaca makna waktu (kini atau lampau) dan sikap pembicara (positif, negatif, ajakan, atau keharusan).",
      why: "Dalam bahasa Indonesia, kata kerja 'makan' tidak pernah berubah bentuk — kita menambah kata 'sudah', 'tidak', atau 'jangan' di depannya. Di bahasa Jepang, semua informasi itu melebur ke ekor kata kerja dan kata sifat.",
      analogy: "Anggap ekor kata kerja seperti tuas transmisi mobil: bagian depan kata tetap sama (misal い・き・た・べ), sedangkan ujung belakangnya digeser posisinya untuk memberi tahu pendengar apakah itu rencana/kebiasaan (ます masu), tidak melakukan (ません masen), sudah kejadian (ました mashita), atau larangan/keharusan (ない nai / て te).",
      microChunk: {
        label: "Rumus Inti Membaca Ujung Kalimat",
        jp: "[Subjek/Topik] ＋ は ＋ [Keterangan Waktu] ＋ [Kata Kerja / Kata Sifat ＋ Akhiran Sikap & Waktu]",
        romaji: "[Subjek/Topik] + wa + [Keterangan Waktu] + [Kata Kerja / Kata Sifat + Akhiran Sikap & Waktu]",
        id: "Keterangan waktu di depan (seperti kemarin/besok) harus selalu selaras dengan akhiran di paling belakang."
      },
      groups: [
        {
          label: "4 Bentuk Dasar Kata Kerja Sopan (Bab 4)",
          rows: [
            {
              form: "～ます",
              romaji: "-masu",
              formula: "[Kata Kerja] ＋ ます",
              formulaRomaji: "[Kata Kerja] + masu",
              meaning: "Akan / Kebiasaan (Positif Non-Lampau)",
              example: "スーパーへ 行[い]きます",
              exampleRomaji: "Suupaa e ikimasu",
              exampleId: "Pergi ke supermarket."
            },
            {
              form: "～ません",
              romaji: "-masen",
              formula: "[Kata Kerja] ＋ ません",
              formulaRomaji: "[Kata Kerja] + masen",
              meaning: "Tidak akan / Tidak (Negatif Non-Lampau)",
              example: "コーヒーを のみません",
              exampleRomaji: "Koohii o nomimasen",
              exampleId: "Tidak minum kopi."
            },
            {
              form: "～ました",
              romaji: "-mashita",
              formula: "[Kata Kerja] ＋ ました",
              formulaRomaji: "[Kata Kerja] + mashita",
              meaning: "Sudah (Positif Lampau)",
              example: "ホテルへ 行[い]きました",
              exampleRomaji: "Hoteru e ikimashita",
              exampleId: "Sudah pergi ke hotel."
            },
            {
              form: "～ませんでした",
              romaji: "-masen deshita",
              formula: "[Kata Kerja] ＋ ませんでした",
              formulaRomaji: "[Kata Kerja] + masen deshita",
              meaning: "Tidak jadi / Tidak melakukan tadi (Negatif Lampau)",
              example: "きのう 勉強[べんきょう]しませんでした",
              exampleRomaji: "Kinou benkyou shimasen deshita",
              exampleId: "Kemarin tidak belajar."
            }
          ]
        },
        {
          label: "3 Bentuk Sambung Lanjutan N5",
          rows: [
            {
              form: "て形[けい] (Bab 14–16)",
              romaji: "te-kei",
              formula: "[Kata Kerja] ＋ て ＋ ください／います／もいいです",
              formulaRomaji: "[Kata Kerja] + te + kudasai / imasu / mo ii desu",
              meaning: "Bentuk sambung untuk meminta tolong ～てください (-te kudasai), sedang berlangsung ～ています (-te imasu), izin ～てもいい (-te mo ii), dan urutan aksi.",
              example: "パンを 食[た]べて ください",
              exampleRomaji: "Pan o tabete kudasai",
              exampleId: "Tolong makan rotinya."
            },
            {
              form: "ない形[けい] (Bab 17)",
              romaji: "nai-kei",
              formula: "[Kata Kerja] ＋ ない ＋ で ください／なければ なりません",
              formulaRomaji: "[Kata Kerja] + nai + de kudasai / nakereba narimasen",
              meaning: "Bentuk dasar negatif untuk melarang halus ～ないで (-nai de 'jangan'), keharusan ～なければなりません (-nakereba narimasen 'harus'), dan tidak perlu ～なくてもいい (-nakute mo ii).",
              example: "ここへ 来[こ]ないで ください",
              exampleRomaji: "Koko e konaide kudasai",
              exampleId: "Tolong jangan datang ke sini."
            },
            {
              form: "た形[けい] (Bab 19)",
              romaji: "ta-kei",
              formula: "[Kata Kerja] ＋ た ＋ ことが あります／り～たり します",
              formulaRomaji: "[Kata Kerja] + ta + koto ga arimasu / -ri ~ -tari shimasu",
              meaning: "Bentuk dasar lampau untuk pengalaman ～たことがあります (-ta koto ga arimasu 'pernah'), aktivitas selang-seling ～たり～たり (-tari ~ -tari), serta lampau kasual.",
              example: "日本[にほん]へ 行[い]った ことが あります",
              exampleRomaji: "Nihon e itta koto ga arimasu",
              exampleId: "Pernah pergi ke Jepang."
            }
          ]
        },
        {
          label: "Kata Sifat い (i) vs Kata Sifat な (na) — Pola Logis, Bukan Hafalan Buta",
          rows: [
            {
              form: "Kata Sifat い",
              romaji: "i-keiyoushi",
              formula: "[Kata Sifat い tanpa い] ＋ くないです／かったです",
              formulaRomaji: "[Kata Sifat i tanpa i] + kunai desu / katta desu",
              meaning: "Negatif: lepas huruf い (i) lalu tambah くないです (kunai desu). Lampau: lepas い (i) lalu tambah かったです (katta desu). Saat merangkai kata benda langsung menempel tanpa な (na).",
              example: "たかい → たかくないです / たかかったです",
              exampleRomaji: "takai → takakunai desu / takakatta desu",
              exampleId: "mahal → tidak mahal / dulu mahal"
            },
            {
              form: "Kata Sifat な",
              romaji: "na-keiyoushi",
              formula: "[Kata Sifat な] ＋ な ＋ [Kata Benda]   |   [Kata Sifat な] ＋ じゃありません／でした",
              formulaRomaji: "[Kata Sifat na] + na + [Kata Benda]   |   [Kata Sifat na] + ja arimasen / deshita",
              meaning: "Merangkai kata benda wajib memakai な (na). Negatif memakai じゃありません (ja arimasen) dan lampau memakai でした (deshita), persis seperti kata benda.",
              example: "ひま → ひまな 人[ひと] / ひまじゃありません",
              exampleRomaji: "hima → hima na hito / hima ja arimasen",
              exampleId: "senggang → orang yang senggang / tidak senggang"
            },
            {
              form: "Jembatan Logika 3 Sifat な Berujung -i",
              romaji: "kirei · yuumei · kirai",
              formula: "きれい (kirei) / ゆうめい (yuumei) / きらい (kirai) ＋ な ＋ [Kata Benda]",
              formulaRomaji: "kirei / yuumei / kirai + na + [Kata Benda]",
              meaning: "Kenapa きれい (kirei 'cantik/bersih') dan ゆうめい (yuumei 'terkenal') adalah sifat な (na) meski berbunyi -i? Karena bunyi -ei adalah pelafalan kata 2-Kanji (綺麗[きれい] kirei, 有名[ゆうめい] yuumei), bukan akhiran kata sifat い! Sedangkan きらい (kirai 'benci') berasal dari bentuk kata benda, sehingga ketiganya ikut aturan sifat な (na).",
              example: "きれいな ホテル (BENAR) · きれくない (SALAH!)",
              exampleRomaji: "kirei na hoteru (BENAR) · kirekunai (SALAH!)",
              exampleId: "hotel yang bersih/indah (BENAR)"
            }
          ]
        }
      ],
      nonExamples: [
        {
          rightJp: "きのう コーヒーを のみませんでした。",
          rightRomaji: "Kinou koohii o nomimasen deshita.",
          rightId: "Kemarin tidak minum kopi.",
          wrongJp: "きのう コーヒーを のみません。",
          wrongRomaji: "Kinou koohii o nomimasen.",
          why: "Ada kata keterangan waktu lampau きのう (kinou 'kemarin'), jadi bentuk negatifnya wajib ditambah でした (deshita) menjadi のみませんでした (nomimasen deshita)."
        },
        {
          rightJp: "この 公園[こうえん]は きれいじゃありません。",
          rightRomaji: "Kono kouen wa kirei ja arimasen.",
          rightId: "Taman ini tidak bersih/indah.",
          wrongJp: "この 公園[こうえん]は きれくないです。",
          wrongRomaji: "Kono kouen wa kirekunai desu.",
          why: "きれい (kirei) termasuk kata sifat な (na) karena akhiran -ei adalah bagian bunyi Kanji, sehingga negatifnya memakai じゃありません (ja arimasen), bukan くないです (-kunai desu)."
        }
      ],
      miniCheck: [
        {
          id: "fc_verb_1",
          prompt: "Kalimat diawali きのう (kinou 'kemarin'). Bentuk negatif mana yang benar?",
          promptJp: "きのう わたしは テレビを （　　　　　）。",
          promptRomaji: "Kinou watashi wa terebi o ( _____ ).",
          options: [
            { jp: "みませんでした", romaji: "mimasen deshita" },
            { jp: "みません", romaji: "mimasen" },
            { jp: "みます", romaji: "mimasu" }
          ],
          answer: 0,
          feedbackRight: "Tepat! Penanda waktu lampau きのう (kinou 'kemarin') mengunci ekor kalimat ke negatif lampau みませんでした (mimasen deshita).",
          feedbackWrong: "Karena ada きのう (kinou 'kemarin'), negatifnya harus memakai bentuk lampau ～ませんでした (-masen deshita), jadi jawabannya みませんでした (mimasen deshita)."
        },
        {
          id: "fc_verb_2",
          prompt: "Bagaimana cara bilang 'kamar yang bersih/indah' dengan kata きれい (kirei)?",
          promptJp: "（　　　　　） へや",
          promptRomaji: "( _____ ) heya",
          options: [
            { jp: "きれいな", romaji: "kirei na" },
            { jp: "きれいい", romaji: "kirei i" },
            { jp: "きれいの", romaji: "kirei no" }
          ],
          answer: 0,
          feedbackRight: "Benar! きれい (kirei) berujung bunyi Kanji -ei dan masuk sifat な (na), jadi menempel ke kata benda pakai な (na): きれいな へや (kirei na heya).",
          feedbackWrong: "Ingat jembatan logikanya: きれい (kirei) adalah sifat な (na), sehingga untuk menyambung kata benda へや (heya) harus diselipkan な (na) → きれいな へや (kirei na heya)."
        }
      ]
    },
    {
      id: "fondasi-intent",
      category: "kalimat",
      badge: "Pilar 4 · Keinginan & Aturan (Bab 13–17)",
      title: "Kit Merakit Kalimat: Keinginan, Permintaan, Izin & Larangan",
      summary: "Kelompok pola paling sering dipakai untuk berbicara soal kebutuhan, meminta bantuan, menjelaskan aktivitas yang sedang terjadi, dan menyebutkan aturan boleh/tidak boleh.",
      why: "Begitu melewati Bab 12, kalimatmu tidak lagi hanya menceritakan fakta ('Saya makan roti'), tetapi mulai menyatakan mau apa, minta tolong apa, sedang ngapain, dan aturan apa yang wajib atau dilarang di Jepang.",
      analogy: "Bayangkan 6 tombol sikap di ujung kalimat Jepang: tombol 'mau benda' (ほしい hoshii), tombol 'mau aksi' (たい tai), tombol 'minta tolong' (てください te kudasai / ないでください naide kudasai), tombol 'sedang berlangsung' (ています te imasu), lampu hijau 'boleh' (てもいい te mo ii), dan lampu merah 'dilarang' (てはいけません te wa ikemasen).",
      microChunk: {
        label: "Rumus Inti Sikap Kalimat (Bab 13–17)",
        jp: "[Benda] ＋ が ほしいです  |  [Akar ます]-たいです  |  [て形[けい]] ＋ ください／います／も いいです／は いけません",
        romaji: "[Benda] + ga hoshii desu | [Akar masu]-tai desu | [te-kei] + kudasai / imasu / mo ii desu / wa ikemasen",
        id: "Semua permintaan, proses, izin, dan larangan memakai gerbang て形[けい] (te-kei). Kewajiban & tidak perlu memakai gerbang ない形[けい] (nai-kei)."
      },
      groups: [
        {
          label: "Keinginan & Aktivitas Berlangsung (Bab 13–15)",
          rows: [
            {
              form: "～が ほしいです (Bab 13)",
              romaji: "~ga hoshii desu",
              formula: "[Kata Benda] ＋ が ほしいです",
              formulaRomaji: "[Kata Benda] + ga hoshii desu",
              meaning: "Menyatakan ingin memiliki sesuatu (benda). Objek keinginan wajib memakai が (ga), bukan を (o).",
              example: "わたしは あたらしい くるまが ほしいです。",
              exampleRomaji: "Watashi wa atarashii kuruma ga hoshii desu.",
              exampleId: "Saya ingin mobil baru."
            },
            {
              form: "～たいです (Bab 13)",
              romaji: "~tai desu",
              formula: "[Kata Kerja tanpa ます] ＋ たいです",
              formulaRomaji: "[Kata Kerja tanpa masu] + tai desu",
              meaning: "Menyatakan ingin melakukan suatu aksi. Objek boleh pakai を (o) atau が (ga).",
              example: "日本[にほん]へ 行[い]きたいです。／ すしを（が） 食[た]べたいです。",
              exampleRomaji: "Nihon e ikitai desu. / Sushi o (ga) tabetai desu.",
              exampleId: "Saya ingin pergi ke Jepang. / Saya ingin makan sushi."
            },
            {
              form: "～て います (Bab 14–15)",
              romaji: "~te imasu",
              formula: "[て形[けい]] ＋ います",
              formulaRomaji: "[te-kei] + imasu",
              meaning: "Dipakai untuk aksi yang sedang berlangsung sekarang, kondisi menetap (menikah, tinggal, punya), atau kebiasaan rutin / profesi.",
              example: "いま あめが ふって います。／ おおさかに すんで います。",
              exampleRomaji: "Ima ame ga futte imasu. / Oosaka ni sunde imasu.",
              exampleId: "Sekarang sedang turun hujan. / Tinggal di Osaka."
            }
          ]
        },
        {
          label: "Permintaan, Izin, Larangan & Kewajiban (Bab 14, 15, 17)",
          rows: [
            {
              form: "～て ください / ～ないで ください (Bab 14 & 17)",
              romaji: "~te kudasai / ~naide kudasai",
              formula: "[て形[けい]] ＋ ください   |   [ない形[けい]] ＋ で ください",
              formulaRomaji: "[te-kei] + kudasai | [nai-kei] + de kudasai",
              meaning: "Permintaan sopan: 'tolong lakukan' (て ください te kudasai) dan 'tolong jangan lakukan' (ないで ください naide kudasai).",
              example: "ここに なまえを 書[か]いて ください。／ しゃしんを とらないで ください。",
              exampleRomaji: "Koko ni namae o kaite kudasai. / Shashin o toranaide kudasai.",
              exampleId: "Tolong tulis nama di sini. / Tolong jangan memotret."
            },
            {
              form: "～ても いいです vs ～ては いけません (Bab 15)",
              romaji: "~te mo ii desu vs ~te wa ikemasen",
              formula: "[て形[けい]] ＋ も いいです   |   [て形[けい]] ＋ は いけません",
              formulaRomaji: "[te-kei] + mo ii desu | [te-kei] + wa ikemasen",
              meaning: "Lampu hijau izin ('boleh melakukan') vs lampu merah larangan aturan ('tidak boleh / dilarang').",
              example: "しゃしんを とっても いいですか。／ ここで たばこを すっては いけません。",
              exampleRomaji: "Shashin o tottemo ii desu ka. / Koko de tabako o sutte wa ikemasen.",
              exampleId: "Bolehkah memotret? / Di sini tidak boleh merokok."
            },
            {
              form: "～なければ なりません vs ～なくても いいです (Bab 17)",
              romaji: "~nakereba narimasen vs ~nakute mo ii desu",
              formula: "[ない形[けい] tanpa い] ＋ ければ なりません   |   ＋ くても いいです",
              formulaRomaji: "[nai-kei tanpa i] + kereba narimasen | + kute mo ii desu",
              meaning: "Kewajiban ('harus melakukan') vs bebas dari kewajiban ('tidak perlu / tidak apa-apa tidak melakukan').",
              example: "くすりを のまなければ なりません。／ あしたは こなくても いいです。",
              exampleRomaji: "Kusuri o nomanakereba narimasen. / Ashita wa konakute mo ii desu.",
              exampleId: "Harus minum obat. / Besok tidak perlu datang."
            }
          ]
        }
      ],
      nonExamples: [
        {
          rightJp: "わたしは あたらしい パソコンが ほしいです。",
          rightRomaji: "Watashi wa atarashii pasokon ga hoshii desu.",
          rightId: "Saya ingin laptop baru.",
          wrongJp: "わたしは あたらしい パソコンを ほしいです。",
          wrongRomaji: "Watashi wa atarashii pasokon o hoshii desu.",
          why: "ほしい (hoshii) adalah kata sifat-い (bukan kata kerja), jadi objek keinginannya wajib memakai partikel が (ga), bukan を (o)."
        },
        {
          rightJp: "ここで たばこを すっては いけません。",
          rightRomaji: "Koko de tabako o sutte wa ikemasen.",
          rightId: "Di sini dilarang merokok.",
          wrongJp: "ここで たばこを すわないで いけません。",
          wrongRomaji: "Koko de tabako o suwanaide ikemasen.",
          why: "Larangan aturan selalu memakai gerbang て形[けい] ＋ は いけません (te-kei + wa ikemasen), bukan ないで (naide)."
        }
      ],
      miniCheck: [
        {
          id: "fc_intent_1",
          prompt: "Bagaimana mengatakan 'Saya ingin kamera baru' dengan benar?",
          promptJp: "わたしは あたらしい カメラ （　） ほしいです。",
          promptRomaji: "Watashi wa atarashii kamera ( ) hoshii desu.",
          options: [
            { jp: "が", romaji: "ga" },
            { jp: "を", romaji: "o" },
            { jp: "に", romaji: "ni" }
          ],
          answer: 0,
          feedbackRight: "Benar! Kata sifat ほしい (hoshii 'ingin') wajib berpasangan dengan partikel が (ga).",
          feedbackWrong: "Karena ほしい (hoshii) bukan kata kerja aksi, objek benda yang diinginkan memakai が (ga), bukan を (o)."
        },
        {
          id: "fc_intent_2",
          prompt: "Pilih kalimat untuk arti: 'Besok tidak perlu datang ke kantor.'",
          promptJp: "あした 会社[かいしゃ]へ （　　　　　　　　　）。",
          promptRomaji: "Ashita kaisha e ( _____ ).",
          options: [
            { jp: "こなくても いいです", romaji: "konakute mo ii desu" },
            { jp: "きては いけません", romaji: "kite wa ikemasen" },
            { jp: "こなければ なりません", romaji: "konakereba narimasen" }
          ],
          answer: 0,
          feedbackRight: "Tepat! ～なくても いいです (-nakute mo ii desu) berarti 'tidak perlu / tidak wajib'.",
          feedbackWrong: "きては いけません (kite wa ikemasen) berarti 'dilarang datang', sedangkan 'tidak perlu datang' adalah こなくても いいです (konakute mo ii desu)."
        }
      ]
    },
    {
      id: "fondasi-connectors",
      category: "kalimat",
      badge: "Pilar 5 · Sambung Kalimat & Pengalaman (Bab 8, 9, 16, 18, 19)",
      title: "Kit Merakit Kalimat: Urutan Aksi, Alasan, Kemampuan & Pengalaman",
      summary: "Berhenti membuat kalimat pendek terputus-putus. Kuasai sambungan て (te), くて (kute), から (kara), が (ga), まえに (mae ni), ことができます (koto ga dekimasu), dan たことがあります (ta koto ga arimasu).",
      why: "Di percakapan nyata, JLPT N5, dan dokkai, hampir semua kalimat panjang hanyalah 2 potongan kalimat pendek yang dijahit memakai konektor di tengah.",
      analogy: "Anggap sambungan Jepang seperti lem khusus tiap jenis kata: kata kerja pakai て (te) atau てから (te kara) untuk antrean aksi; kata sifat い (i) melepas い lalu pakai くて (kute); kata sifat な (na) dan kata benda pakai で (de); alasan pakai から (kara) di belakang sebabnya.",
      microChunk: {
        label: "Rumus Inti Menjahit 2 Kalimat",
        jp: "[Aksi 1]-て、[Aksi 2]  |  [Alasan] から、[Akibat]  |  [辞書形[じしょけい]] まえに  |  [た形[けい]] ことが あります",
        romaji: "[Aksi 1]-te, [Aksi 2] | [Alasan] kara, [Akibat] | [jishokei] mae ni | [ta-kei] koto ga arimasu",
        id: "Urutan waktu, alasan, dan sebelum/sesudah selalu dikunci oleh bentuk kata kerja tepat di depan konektornya."
      },
      groups: [
        {
          label: "Menyambung Aksi, Kata Sifat, Alasan & Kontras",
          rows: [
            {
              form: "～て、～ / ～てから (Bab 16)",
              romaji: "~te, ~ / ~te kara",
              formula: "[Aksi 1 (て形[けい])] ＋ から、[Aksi 2]",
              formulaRomaji: "[Aksi 1 (te-kei)] + kara, [Aksi 2]",
              meaning: "～て (-te) menyambung aksi beruntun ('lalu'). ～てから (-te kara) menegaskan aksi pertama selesai dulu baru lanjut aksi kedua ('setelah').",
              example: "てを あらってから、ごはんを 食[た]べます。",
              exampleRomaji: "Te o aratte kara, gohan o tabemasu.",
              exampleId: "Setelah mencuci tangan, makan nasi."
            },
            {
              form: "～くて / ～で (Bab 16)",
              romaji: "~kute / ~de",
              formula: "[Kata Sifat い tanpa い] ＋ くて   |   [Kata Sifat な / Kata Benda] ＋ で",
              formulaRomaji: "[Kata Sifat i tanpa i] + kute | [Kata Sifat na / Kata Benda] + de",
              meaning: "Menyambung 2 sifat/identitas dalam satu kalimat ('dan / lalu'). Perhatian: いい (ii) berubah jadi よくて (yokute).",
              example: "この みせは やすくて、おいしいです。／ しずかで、きれいな こうえんです。",
              exampleRomaji: "Kono mise wa yasukute, oishii desu. / Shizuka de, kirei na kouen desu.",
              exampleId: "Toko ini murah dan enak. / Taman yang tenang dan bersih."
            },
            {
              form: "～から / ～が、～ (Bab 8 & 9)",
              romaji: "~kara / ~ga, ~",
              formula: "[Alasan] ＋ から、[Akibat]   |   [Kalimat A] ＋ が、[Kalimat B]",
              formulaRomaji: "[Alasan] + kara, [Akibat] | [Kalimat A] + ga, [Kalimat B]",
              meaning: "から (kara) ditaruh di belakang ALASAN ('karena...'). が (ga) di tengah kalimat menyambung kontras sopan ('tetapi...').",
              example: "じかんが ありませんから、タクシーで 行[い]きます。／ たかいですが、おいしいです。",
              exampleRomaji: "Jikan ga arimasen kara, takushii de ikimasu. / Takai desu ga, oishii desu.",
              exampleId: "Karena tidak ada waktu, pergi naik taksi. / Mahal sih, tetapi enak."
            }
          ]
        },
        {
          label: "Sebelum, Kemampuan, Pengalaman & Contoh Aksi (Bab 18–19)",
          rows: [
            {
              form: "～まえに (Bab 18)",
              romaji: "~mae ni",
              formula: "[辞書形[じしょけい]] ＋ まえに   |   [Kata Benda] ＋ の まえに",
              formulaRomaji: "[jishokei] + mae ni | [Kata Benda] + no mae ni",
              meaning: "Menyatakan 'sebelum melakukan...'. Meski kejadian utama sudah lampau, kata kerja di depan まえに (mae ni) WAJIB tetap Bentuk Kamus!",
              example: "ねる まえに、はを みがきます。／ しょくじの まえに、てを あらいます。",
              exampleRomaji: "Neru mae ni, ha o migakimasu. / Shokuji no mae ni, te o araimasu.",
              exampleId: "Sebelum tidur, menggosok gigi. / Sebelum makan, mencuci tangan."
            },
            {
              form: "～ことが できます (Bab 18)",
              romaji: "~koto ga dekimasu",
              formula: "[辞書形[じしょけい]] ＋ ことが できます",
              formulaRomaji: "[jishokei] + koto ga dekimasu",
              meaning: "Menyatakan kemampuan atau hal yang diizinkan ('bisa melakukan...').",
              example: "わたしは かんじを 100こ 書[か]く ことが できます。",
              exampleRomaji: "Watashi wa kanji o hyakko kaku koto ga dekimasu.",
              exampleId: "Saya bisa menulis 100 huruf kanji."
            },
            {
              form: "～た ことが あります & ～たり、～たり します (Bab 19)",
              romaji: "~ta koto ga arimasu & ~tari, ~tari shimasu",
              formula: "[た形[けい]] ＋ ことが あります   |   [た形[けい]] ＋ り、[た形[けい]] ＋ り します",
              formulaRomaji: "[ta-kei] + koto ga arimasu | [ta-kei] + ri, [ta-kei] + ri shimasu",
              meaning: "たことがあります (ta koto ga arimasu) = 'pernah mengalami'. ～たり～たり (-tari ~ -tari) = menyebutkan 2–3 contoh kegiatan secara santai.",
              example: "ふじさんに のぼった ことが あります。／ にちようびは 本[ほん]を よんだり、テレビを みたり します。",
              exampleRomaji: "Fujisan ni nobotta koto ga arimasu. / Nichiyoubi wa hon o yondari, terebi o mitari shimasu.",
              exampleId: "Pernah mendaki Gunung Fuji. / Hari Minggu biasanya membaca buku, menonton TV, dll."
            }
          ]
        }
      ],
      nonExamples: [
        {
          rightJp: "この りんごは やすくて おいしいです。",
          rightRomaji: "Kono ringo wa yasukute oishii desu.",
          rightId: "Apel ini murah dan enak.",
          wrongJp: "この りんごは やすいて おいしいです。",
          wrongRomaji: "Kono ringo wa yasuitae oishii desu.",
          why: "Kata sifat い (i) tidak memakai て (te) langsung, melainkan mengganti huruf い (i) menjadi くて (kute): やすい → やすくて (yasukute)."
        },
        {
          rightJp: "きのう ねる まえに、本[ほん]を よみました。",
          rightRomaji: "Kinou neru mae ni, hon o yomimashita.",
          rightId: "Kemarin sebelum tidur, membaca buku.",
          wrongJp: "きのう ねた まえに、本[ほん]を よみました。",
          wrongRomaji: "Kinou neta mae ni, hon o yomimashita.",
          why: "Di depan まえに (mae ni 'sebelum'), kata kerja selalu tetap Bentuk Kamus (ねる neru), meskipun ekor kalimatnya lampau (よみました yomimashita)."
        }
      ],
      miniCheck: [
        {
          id: "fc_conn_1",
          prompt: "Kalimat untuk arti: 'Sebelum makan nasi, mencuci tangan.'",
          promptJp: "ごはんを （　　　） まえに、てを あらいます。",
          promptRomaji: "Gohan o ( _____ ) mae ni, te o araimasu.",
          options: [
            { jp: "食[た]べる", romaji: "taberu" },
            { jp: "食[た]べた", romaji: "tabeta" },
            { jp: "食[た]べて", romaji: "tabete" }
          ],
          answer: 0,
          feedbackRight: "Benar! Sebelum まえに (mae ni) wajib Bentuk Kamus (辞書形[じしょけい] jishokei): 食[た]べる まえに (taberu mae ni).",
          feedbackWrong: "Ingat rumus emasnya: まえに (mae ni) selalu menarik Bentuk Kamus (食[た]べる taberu), bukan bentuk た (ta) atau て (te)."
        },
        {
          id: "fc_conn_2",
          prompt: "Pilih sambungan kata sifat yang tepat untuk: 'Kota yang tenang dan indah.'",
          promptJp: "しずか（　） きれいな まち",
          promptRomaji: "shizuka ( ) kirei na machi",
          options: [
            { jp: "で", romaji: "de" },
            { jp: "くて", romaji: "kute" },
            { jp: "て", romaji: "te" }
          ],
          answer: 0,
          feedbackRight: "Tepat! しずか (shizuka) adalah kata sifat な (na), jadi menyambungnya memakai で (de).",
          feedbackWrong: "くて (-kute) khusus untuk kata sifat い (i). Karena しずか (shizuka) adalah kata sifat な (na), sambungannya memakai で (de)."
        }
      ]
    },
    {
      id: "fondasi-clauses",
      category: "kalimat",
      badge: "Pilar 6 · Pendapat, Modifikasi & Memberi-Menerima (Bab 7, 20–22, 24)",
      title: "Kit Merakit Kalimat: Anak Kalimat, Pendapat & Kompas Memberi-Menerima",
      summary: "Tiga lompatan besar dari kalimat pemula ke kalimat alami N5: membungkus kalimat biasa ke dalam pendapat/kutipan, menaruh penjelas di depan kata benda, dan menjaga arah あげます / もらいます / くれます.",
      why: "Saat masuk Bab 20–24, banyak pembelajar bingung kenapa bentuk sopan ます (masu) tiba-tiba hilang di tengah kalimat, atau kenapa 'teman memberi saya' tidak boleh memakai あげました (agemashita).",
      analogy: "Bayangkan Bentuk Biasa (普通形[ふつうけい] futsuukei) seperti koper ringkas untuk memasukkan satu kalimat ke dalam kalimat lain. Dan bayangkan 3 panah kompas: あげます (agemasu) = panah keluar dari saya; もらいます (moraimasu) = panah masuk dari sudut pandang penerima; くれます (kuremasu) = panah hadiah yang datang MENUJU saya/keluarga saya.",
      microChunk: {
        label: "Rumus Inti Kalimat Majemuk (Bab 20–22, 24)",
        jp: "[普通形[ふつうけい]] と おもいます／いいました  |  [普通形[ふつうけい]] ＋ [Kata Benda]  |  [Pemberi] は わたしに くれます",
        romaji: "[futsuukei] to omoimasu / iimashita | [futsuukei] + [Kata Benda] | [Pemberi] wa watashi ni kuremasu",
        id: "Semua isi pikiran, kutipan, dan anak kalimat penjelas benda memakai Bentuk Biasa (普通形[ふつうけい] futsuukei) — bukan ます/です."
      },
      groups: [
        {
          label: "Pendapat, Kutipan & Penjelas Kata Benda (Bab 20–22)",
          rows: [
            {
              form: "普通形[ふつうけい] ＋ と おもいます / と いいました (Bab 21)",
              romaji: "futsuukei + to omoimasu / to iimashita",
              formula: "[Kalimat Bentuk Biasa] ＋ と おもいます／いいました",
              formulaRomaji: "[Kalimat Bentuk Biasa] + to omoimasu / iimashita",
              meaning: "Menyatakan pendapat ('menurut saya...') atau kutipan tidak langsung ('berkata bahwa...'). Kata benda & sifat な wajib pakai だ (da) sebelum と (to)!",
              example: "あしたは あめが ふると おもいます。／ たなかさんは ひまだと いいました。",
              exampleRomaji: "Ashita wa ame ga furu to omoimasu. / Tanaka-san wa hima da to iimashita.",
              exampleId: "Saya rasa besok akan turun hujan. / Tanaka bilang sedang senggang."
            },
            {
              form: "普通形[ふつうけい] ＋ でしょう？ (Bab 21)",
              romaji: "futsuukei + deshou?",
              formula: "[Kata Kerja / Kata Sifat い (biasa)] ＋ でしょう？   |   [Kata Benda / Sifat な tanpa だ] ＋ でしょう？",
              formulaRomaji: "[KK / KS-i biasa] + deshou? | [KB / KS-na tanpa da] + deshou?",
              meaning: "Meminta persetujuan atau memastikan prediksi dengan akrab ('...kan?'). Perhatikan: だ (da) dilepas sebelum でしょう (deshou).",
              example: "あした パーティーに 行[い]くでしょう？／ きょうは あついでしょう？",
              exampleRomaji: "Ashita paatii ni iku deshou? / Kyou wa atsui deshou?",
              exampleId: "Besok kamu pergi ke pesta, kan? / Hari ini panas, kan?"
            },
            {
              form: "[Kalimat Bentuk Biasa] ＋ [Kata Benda] (Bab 22)",
              romaji: "[futsuukei] + [Kata Benda]",
              formula: "[Kalimat Penjelas Bentuk Biasa] ＋ [Kata Benda yang Dijelaskan]",
              formulaRomaji: "[Kalimat Penjelas Bentuk Biasa] + [Kata Benda]",
              meaning: "Kebalikan bahasa Indonesia! 'Kue yang saya buat kemarin' → 'kemarin-saya-buat kue'. Subjek dalam anak kalimat memakai が (ga) / の (no).",
              example: "これは わたしが きのう かった ほんです。",
              exampleRomaji: "Kore wa watashi ga kinou katta hon desu.",
              exampleId: "Ini adalah buku yang saya beli kemarin."
            }
          ]
        },
        {
          label: "Kompas Arah Memberi & Menerima (Bab 7 & 24)",
          rows: [
            {
              form: "あげます vs もらいます vs くれます (Bab 7 & 24)",
              romaji: "agemasu vs moraimasu vs kuremasu",
              formula: "[Saya] は [Orang] に あげます  |  [Saya] は [Orang] に もらいます  |  [Orang] は [Saya] に くれます",
              formulaRomaji: "[Saya] wa [Orang] ni agemasu | [Saya] wa [Orang] ni moraimasu | [Orang] wa [Saya] ni kuremasu",
              meaning: "あげる (ageru) = memberi keluar. もらう (morau) = menerima (sudut pandang penerima). くれる (kureru) = orang lain memberi ke SAYA/keluarga saya.",
              example: "ともだちが わたしに プレゼントを くれました。",
              exampleRomaji: "Tomodachi ga watashi ni purezento o kuremashita.",
              exampleId: "Teman memberi saya hadiah."
            },
            {
              form: "～て あげます / ～て もらいます / ～て くれます (Bab 24)",
              romaji: "~te agemasu / ~te moraimasu / ~te kuremasu",
              formula: "[て形[けい]] ＋ あげます／もらいます／くれます",
              formulaRomaji: "[te-kei] + agemasu / moraimasu / kuremasu",
              meaning: "Sama seperti kompas di atas, tetapi yang diberikan adalah BANTUAN/TINDAKAN kebaikan (mis. mengantar, mengajari, meminjamkan).",
              example: "せんせいが 日本語[にほんご]を おしえて くれました。／ ともだちに しゃしんを とって もらいました。",
              exampleRomaji: "Sensei ga Nihongo o oshiete kuremashita. / Tomodachi ni shashin o totte moraimashita.",
              exampleId: "Guru berbaik hati mengajari saya bahasa Jepang. / Saya dibantu teman memotret."
            }
          ]
        }
      ],
      nonExamples: [
        {
          rightJp: "あしたは 晴[は]れると おもいます。",
          rightRomaji: "Ashita wa hareru to omoimasu.",
          rightId: "Saya rasa besok akan cerah.",
          wrongJp: "あしたは 晴[は]れますと おもいます。",
          wrongRomaji: "Ashita wa haremasu to omoimasu.",
          why: "Di depan と おもいます (to omoimasu), kata kerja wajib diubah ke Bentuk Biasa (晴[は]れる hareru), bukan bentuk sopan ます (masu)."
        },
        {
          rightJp: "やまださんは わたしに じしょを くれました。",
          rightRomaji: "Yamada-san wa watashi ni jisho o kuremashita.",
          rightId: "Pak Yamada memberi saya kamus.",
          wrongJp: "やまださんは わたしに じしょを あげました。",
          wrongRomaji: "Yamada-san wa watashi ni jisho o agemashita.",
          why: "Ketika penerimanya adalah SAYA (わたし watashi) atau keluarga saya, wajib memakai くれます (kuremashita), tidak boleh memakai あげます (agemashita)."
        }
      ],
      miniCheck: [
        {
          id: "fc_clause_1",
          prompt: "Kalimat untuk arti: 'Teman memberi saya bunga.'",
          promptJp: "ともだちが わたしに はなを （　　　　　）。",
          promptRomaji: "Tomodachi ga watashi ni hana o ( _____ ).",
          options: [
            { jp: "くれました", romaji: "kuremashita" },
            { jp: "あげました", romaji: "agemashita" },
            { jp: "もらいました", romaji: "moraimashita" }
          ],
          answer: 0,
          feedbackRight: "Benar! Pemberinya orang lain (ともだち tomodachi) dan penerimanya saya (わたし watashi) → wajib くれました (kuremashita).",
          feedbackWrong: "Karena penerimanya adalah わたし (watashi 'saya') dan subjek depannya pemberi, gunakan くれました (kuremashita)."
        },
        {
          id: "fc_clause_2",
          prompt: "Pilih kalimat pendapat yang benar: 'Menurut saya, film ini menarik.'",
          promptJp: "この えいがは （　　　　　） と おもいます。",
          promptRomaji: "Kono eiga wa ( _____ ) to omoimasu.",
          options: [
            { jp: "おもしろい", romaji: "omoshiroi" },
            { jp: "おもしろいです", romaji: "omoshiroi desu" },
            { jp: "おもしろいだ", romaji: "omoshiroi da" }
          ],
          answer: 0,
          feedbackRight: "Tepat! Kata sifat い (i) sebelum と おもいます (to omoimasu) tidak memakai です (desu) maupun だ (da).",
          feedbackWrong: "Kata sifat い (i) langsung menempel tanpa です (desu) atau だ (da): おもしろいと おもいます (omoshiroi to omoimasu)."
        }
      ]
    },
    {
      id: "fondasi-conditions",
      category: "kalimat",
      badge: "Pilar 7 · Waktu 'Saat' & Syarat 'Kalau/Walaupun' (Bab 23 & 25)",
      title: "Kit Merakit Kalimat: とき (Ketika), と (Otomatis), たら (Kalau) & ても (Walaupun)",
      summary: "Penutup seluruh tata bahasa N5: membedakan dua arti とき (toki) dan memilih syarat yang paling tepat antara と (to), たら (tara), dan ても (temo).",
      why: "Dalam ujian JLPT N5, bagian ini adalah jebakan favorit karena dalam bahasa Indonesia semuanya mirip ('kalau / saat / ketika'). Padahal batas fungsinya sangat rapi.",
      analogy: "Anggap 3 sakelar kondisi: と (to) adalah mesin otomatis (tekan tombol → langsung keluar hasil, tidak boleh untuk menyuruh orang); たら (tara) adalah rencana/syarat manusia (bebas dipakai untuk ajakan, permintaan, keinginan); ても (temo) adalah perisai pantang menyerah ('meskipun begitu, tetap...').",
      microChunk: {
        label: "Rumus Inti Kondisi & Waktu (Bab 23 & 25)",
        jp: "[辞書形[じしょけい]／た形[けい]] とき  |  [辞書形[じしょけい]] と (Otomatis)  |  [た形[けい]] ら (Bebas)  |  [て形[けい]] も (Walaupun)",
        romaji: "[jishokei / ta-kei] toki | [jishokei] to (Otomatis) | [ta-kei] ra (Bebas) | [te-kei] mo (Walaupun)",
        id: "Cek ujung kalimat belakang: bila ada ください / ましょう / たいです, selalu pakai たら (-tara), JANGAN pakai と (to)!"
      },
      groups: [
        {
          label: "4 Konektor Waktu & Pengandaian Bab 23 & 25",
          rows: [
            {
              form: "辞書形[じしょけい] ＋ とき vs た形[けい] ＋ とき (Bab 23)",
              romaji: "jishokei + toki vs ta-kei + toki",
              formula: "[Aksi belum selesai] ＋ とき   |   [Aksi sudah selesai/tiba] ＋ とき",
              formulaRomaji: "[Aksi belum selesai] + toki | [Aksi sudah selesai/tiba] + toki",
              meaning: "日本[にほん]へ 行[い]く とき = saat hendak pergi / sebelum sampai Jepang. 行[い]った とき = saat sudah tiba di Jepang.",
              example: "日本[にほん]へ 行[い]く とき、カメラを かいました。／ 日本[にほん]へ 行[い]った とき、かばんを かいました。",
              exampleRomaji: "Nihon e iku toki, kamera o kaimashita. / Nihon e itta toki, kaban o kaimashita.",
              exampleId: "Saat mau pergi ke Jepang (di tanah air), beli kamera. / Saat sudah di Jepang, beli tas."
            },
            {
              form: "辞書形[じしょけい] ＋ と (Bab 23)",
              romaji: "jishokei + to",
              formula: "[辞書形[じしょけい] / ない形[けい]] ＋ と、[Hasil Otomatis / Arah Jalan]",
              formulaRomaji: "[jishokei / nai-kei] + to, [Hasil Otomatis / Arah Jalan]",
              meaning: "Menyatakan sebab-akibat yang pasti terjadi otomatis (tombol mesin, hukum alam, petunjuk arah jalan). Kalimat belakang TIDAK boleh perintah/ajakan!",
              example: "この ボタンを おすと、おつりが でます。／ まっすぐ 行[い]くと、えきが あります。",
              exampleRomaji: "Kono botan o osu to, otsuri ga demasu. / Massugu iku to, eki ga arimasu.",
              exampleId: "Kalau menekan tombol ini, uang kembalian keluar. / Kalau jalan lurus, ada stasiun."
            },
            {
              form: "た形[けい] ＋ ら (Bab 25)",
              romaji: "ta-kei + ra",
              formula: "[た形[けい]] ＋ ら、[Hasil / Ajakan / Permintaan / Keinginan]",
              formulaRomaji: "[ta-kei] + ra, [Hasil / Ajakan / Permintaan / Keinginan]",
              meaning: "Syarat serbaguna ('kalau / setelah...'). Boleh diikuti ください (kudasai), ましょう (mashou), たいです (tai desu), dan bisa dipakai untuk kata benda/sifat (ひまだったら hima dattara, やすかったら yasukattara).",
              example: "あめが ふったら、でかけません。／ じかんが あったら、あそびに きて ください。",
              exampleRomaji: "Ame ga futtara, dekakemasen. / Jikan ga attara, asobi ni kite kudasai.",
              exampleId: "Kalau hujan, tidak pergi keluar. / Kalau ada waktu, silakan mampir."
            },
            {
              form: "て形[けい] ＋ も (Bab 25)",
              romaji: "te-kei + mo",
              formula: "[て形[けい]] ＋ も   |   [Kata Sifat い → くて] ＋ も   |   [Kata Benda / Sifat な ＋ で] ＋ も",
              formulaRomaji: "[te-kei] + mo | [KS-i → kute] + mo | [KB / KS-na + de] + mo",
              meaning: "Menyatakan kondisi berlawanan dengan hasil ('walaupun / meskipun...').",
              example: "あめが ふっても、サッカーを します。／ たかくても、かいます。",
              exampleRomaji: "Ame ga futtemo, sakkaa o shimasu. / Takakutemo, kaimasu.",
              exampleId: "Walaupun hujan turun, tetap main sepak bola. / Walaupun mahal, tetap membeli."
            }
          ]
        }
      ],
      nonExamples: [
        {
          rightJp: "あめが ふったら、うちへ かえって ください。",
          rightRomaji: "Ame ga futtara, uchi e kaette kudasai.",
          rightId: "Kalau hujan turun, tolong pulang ke rumah.",
          wrongJp: "あめが ふると、うちへ かえって ください。",
          wrongRomaji: "Ame ga furu to, uchi e kaette kudasai.",
          why: "Ada permintaan ～て ください (-te kudasai) di belakang kalimat, sehingga syaratnya wajib memakai たら (-tara), bukan と (to)."
        },
        {
          rightJp: "やすかったら、かいます。",
          rightRomaji: "Yasukattara, kaimasu.",
          rightId: "Kalau murah, saya beli.",
          wrongJp: "やすいくたら、かいます。",
          wrongRomaji: "Yasuikutara, kaimasu.",
          why: "Bentuk たら (-tara) pada kata sifat い (i) dibentuk dari bentuk lampau (やすかった yasukatta) + ら (ra) → やすかったら (yasukattara)."
        }
      ],
      miniCheck: [
        {
          id: "fc_cond_1",
          prompt: "Ada tombol mesin otomatis: 'Kalau menekan tombol ini, tiket keluar.'",
          promptJp: "この ボタンを （　　）、きっぷが でます。",
          promptRomaji: "Kono botan o ( ), kippu ga demasu.",
          options: [
            { jp: "おすと", romaji: "osu to" },
            { jp: "おしても", romaji: "oshitemo" },
            { jp: "おして", romaji: "oshite" }
          ],
          answer: 0,
          feedbackRight: "Benar! Hasil otomatis tombol mesin memakai Bentuk Kamus + と (to): おすと (osu to).",
          feedbackWrong: "Untuk hasil pasti/otomatis pada mesin atau arah jalan, gunakan Bentuk Kamus + と (to) → おすと (osu to)."
        },
        {
          id: "fc_cond_2",
          prompt: "Pilih kalimat untuk arti: 'Walaupun mahal, saya ingin membelinya.'",
          promptJp: "（　　　　）、かいたいです。",
          promptRomaji: "( _____ ), kaitai desu.",
          options: [
            { jp: "たかくても", romaji: "takakutemo" },
            { jp: "たかかったら", romaji: "takakattara" },
            { jp: "たかいと", romaji: "takai to" }
          ],
          answer: 0,
          feedbackRight: "Tepat! 'Walaupun mahal' memakai ～くても (-kutemo): たかくても (takakutemo).",
          feedbackWrong: "たかかったら (takakattara) berarti 'kalau mahal'. Untuk makna 'walaupun mahal', pakai たかくても (takakutemo)."
        }
      ]
    },
    {
      id: "fondasi-transforms",
      category: "perubahan",
      badge: "Pilar 8 · Perubahan Kata Kerja, Sifat & Keterangan",
      title: "Peta Perubahan Lengkap: Kata Kerja, Kata Sifat & Kata Keterangan",
      summary: "Satu halaman rujukan cepat untuk melihat cara berubahnya 3 jenis kata utama Jepang: kata kerja (Grup I/II/III), kata sifat (い vs な), serta perubahan menjadi kata keterangan (adverbia) dan kata keterangan pengunci kalimat.",
      why: "Saat merakit kalimat sendiri, hambatan terbesar pemula adalah: 'kata kerja ini masuk grup mana?', 'kok いい jadi よく?', dan 'kapan harus pakai く vs に untuk kata keterangan?'. Memahami polanya sekali menyelamatkanmu di seluruh Bab 4–25.",
      analogy: "Anggap 3 kata ini punya sakelar perubahan sendiri: kata kerja berubah dari vokal sebelum ます (masu), kata sifat い (i) mengganti ekor い dengan く (ku) saat bertemu kata kerja, dan kata sifat な (na) tinggal menempelkan に (ni) seperti memasang stiker 'dengan cara...'.",
      microChunk: {
        label: "Rumus Inti Kata Sifat → Kata Keterangan",
        jp: "[Kata Sifat い tanpa い] ＋ く ＋ [Kata Kerja]   |   [Kata Sifat な] ＋ に ＋ [Kata Kerja]   |   いい → よく",
        romaji: "[KS-i tanpa i] + ku + [Kata Kerja] | [KS-na] + ni + [Kata Kerja] | ii → yoku",
        id: "Pola yang sama persis dipakai untuk 'menjadi...': ～く なります (KS-i) dan ～に なります (KS-na / Kata Benda)."
      },
      groups: [
        {
          label: "1. Matriks 4 Waktu: Positif, Negatif, Lampau, & Negatif Lampau (Sopan & Kasual)",
          rows: [
            {
              form: "Kata Kerja (Sopan & Kasual)",
              romaji: "masu / masen / mashita / masen deshita",
              formula: "Sopan: ～ます / ～ません / ～ました / ～ませんでした   |   Kasual: ～る / ～ない / ～た / ～なかった",
              formulaRomaji: "Sopan: -masu / -masen / -mashita / -masen deshita | Kasual: -ru / -nai / -ta / -nakatta",
              meaning: "Perhatikan khusus **Negatif Lampau**: bentuk sopan menambahkan でした (deshita) di belakang ません (masen) → ～ませんでした (-masen deshita). Bentuk kasual mengganti い (i) di belakang ない (nai) menjadi かった (katta) → ～なかった (-nakatta)!",
              example: "きのう コーヒーを のみませんでした。（Kasual: のまなかった）",
              exampleRomaji: "Kinou koohii o nomimasen deshita. (Kasual: nomanakatta.)",
              exampleId: "Kemarin tidak minum kopi."
            },
            {
              form: "Kata Benda (Sopan & Kasual)",
              romaji: "desu / ja arimasen / deshita / ja arimasen deshita",
              formula: "Sopan: ～です / ～じゃありません / ～でした / ～じゃありませんでした   |   Kasual: ～だ / ～じゃない / ～だった / ～じゃなかった",
              formulaRomaji: "Sopan: desu / ja arimasen / deshita / ja arimasen deshita | Kasual: da / ja nai / datta / ja nakatta",
              meaning: "Dipakai untuk identitas, cuaca, hari, dan kondisi ('kemarin bukan hari Minggu', 'kemarin tidak hujan'). Negatif lampau kasualnya memakai ～じゃなかった (-ja nakatta).",
              example: "きのうは あめじゃありませんでした。（Kasual: あめじゃなかった）",
              exampleRomaji: "Kinou wa ame ja arimasen deshita. (Kasual: ame ja nakatta.)",
              exampleId: "Kemarin tidak hujan."
            },
            {
              form: "Kata Sifat い + Pengecualian いい (4 Waktu Lengkap)",
              romaji: "takai / takakunai / takakatta / takakunakatta",
              formula: "たかいです / たかくないです / たかかったです / たかくなかったです   |   いい → よくない / よかった / よくなかった",
              formulaRomaji: "takai desu / takakunai desu / takakatta desu / takakunakatta desu | ii → yokunai / yokatta / yokunakatta",
              meaning: "Negatif lampau KS-い dibentuk dengan mengganti い (i) menjadi ～くなかった (-kunakatta). Pengecualian いい (ii) selalu memakai akar よ (yo) → よくなかったです (yokunakatta desu).",
              example: "きのうの てんきは よくなかったです。（Kasual: よくなかった）",
              exampleRomaji: "Kinou no tenki wa yokunakatta desu. (Kasual: yokunakatta.)",
              exampleId: "Cuaca kemarin tidak bagus."
            },
            {
              form: "Kata Sifat な + 3 Penjebak (きれい・ゆうめい・きらい)",
              romaji: "hima desu / ja arimasen / deshita / ja arimasen deshita",
              formula: "ひまです / ひまじゃありません / ひまでした / ひまじゃありませんでした（Kasual: ひまじゃなかった）",
              formulaRomaji: "hima desu / hima ja arimasen / hima deshita / hima ja arimasen deshita (Kasual: hima ja nakatta)",
              meaning: "Sifat な (termasuk きれい kirei, ゆうめい yuumei, きらい kirai) persis seperti Kata Benda: lampau negatif sopan memakai じゃありませんでした (ja arimasen deshita), kasual memakai じゃなかった (ja nakatta).",
              example: "せんしゅうの へやは きれいじゃありませんでした。",
              exampleRomaji: "Senshuu no heya wa kirei ja arimasen deshita.",
              exampleId: "Kamar minggu lalu tidak bersih."
            },
            {
              form: "Kata Keterangan Negatif di Masa Lampau (あまり・ぜんぜん)",
              romaji: "amari / zenzen + Lampau Negatif",
              formula: "あまり／ぜんぜん ＋ ～ませんでした ／ ～くなかったです ／ ～じゃありませんでした",
              formulaRomaji: "amari / zenzen + -masen deshita / -kunakatta desu / ja arimasen deshita",
              meaning: "Saat kalimat mengandung penanda lampau (きのう kinou, せんしゅう senshuu, きょねん kyonen) DAN kata keterangan negatif (あまり amari / ぜんぜん zenzen), ujung kalimat wajib bentuk **NEGATIF LAMPAU**!",
              example: "きのう あまり ねませんでした。／ テストは ぜんぜん むずかしくなかったです。",
              exampleRomaji: "Kinou amari nemasen deshita. / Tesuto wa zenzen muzukashikunakatta desu.",
              exampleId: "Kemarin saya tidak begitu banyak tidur. / Tesnya sama sekali tidak sulit."
            }
          ]
        },
        {
          label: "2. Perubahan Kata Kerja (Grup I, II & III → 5 Bentuk Inti)",
          rows: [
            {
              form: "Grup I (い・ち・り → って／った／わない)",
              romaji: "i / chi / ri → tte / tta / wanai",
              formula: "かいます → かって・かった・かわない・かう",
              formulaRomaji: "kaimasu → katte / katta / kawanai / kau",
              meaning: "Vokal sebelum ます (masu) berupa い (i), ち (chi), atau り (ri) berubah jadi ～って (-tte) dan ～った (-tta). Khusus い (i) menjadi わ (wa) di bentuk ない (-nai).",
              example: "かいます → かって ／ まちます → まって ／ かえります → かえって",
              exampleRomaji: "kaimasu → katte / machimasu → matte / kaerimasu → kaette",
              exampleId: "membeli / menunggu / pulang"
            },
            {
              form: "Grup I (み・び・に → んで／んだ & き・ぎ・し)",
              romaji: "mi/bi/ni → nde | ki → ite | gi → ide | shi → shite",
              formula: "のみます → のんで  |  かきます → かいて  |  およぎます → およいで  |  はなします → はなして",
              formulaRomaji: "nomimasu → nonde | kakimasu → kaite | oyogimasu → oyoide | hanashimasu → hanashite",
              meaning: "み・び・に (mi/bi/ni) berubah menjadi ～んで (-nde). き (ki) → いて (-ite), ぎ (gi) → いで (-ide), し (shi) → して (-shite). Pengecualian wajib: 行[い]きます → 行[い]って!",
              example: "ほんを よんで、かいて、はなします。／ 日本[にほん]へ 行[い]って きました。",
              exampleRomaji: "Hon o yonde, kaite, hanashimasu. / Nihon e itte kimashita.",
              exampleId: "Membaca, menulis, lalu berbicara. / Telah pergi ke Jepang."
            },
            {
              form: "Grup II (Paling Mudah: Lepas ます + Akhiran)",
              romaji: "Buang -masu + -te / -nai / -ru / -ta",
              formula: "たべます → たべて・たべない・たべる・たべた",
              formulaRomaji: "tabemasu → tabete / tabenai / taberu / tabeta",
              meaning: "Cukup buang ます (masu) lalu tempelkan akhiran apa pun tanpa perubahan bunyi! Berlaku untuk hampir semua kata kerja berujung -e-masu dan beberapa -i-masu (みます, おきます, かります, います, できます, かります).",
              example: "朝[あさ] 7時[しちじ]に おきて、パンを たべます。",
              exampleRomaji: "Asa shichi-ji ni okite, pan o tabemasu.",
              exampleId: "Pagi bangun jam 7, lalu makan roti."
            },
            {
              form: "Grup III (Hanya 2 Kata Kerja Tidak Beraturan)",
              romaji: "shimasu & kimasu",
              formula: "します → して・しない・する・した   |   来[き]ます → 来[き]て・来[こ]ない・来[く]る・来[き]た",
              formulaRomaji: "shimasu → shite / shinai / suru / shita | kimasu → kite / konai / kuru / kita",
              meaning: "Hanya します (shimasu 'melakukan') dan 来[き]ます (kimasu 'datang') beserta gabungannya seperti 勉強[べんきょう]します (benkyou shimasu). Hati-hati: bacaan 来[こ]ない (konai) dan 来[く]る (kuru)!",
              example: "あしたは こないですが、らいしゅう くる と おもいます。",
              exampleRomaji: "Ashita wa konai desu ga, raishuu kuru to omoimasu.",
              exampleId: "Besok tidak datang, tetapi saya rasa minggu depan akan datang."
            }
          ]
        },
        {
          label: "3. Perubahan Kata Sifat (4 Waktu + Sambung + Pengecualian いい)",
          rows: [
            {
              form: "Kata Sifat い (4 Bentuk Waktu + Sambung)",
              romaji: "i-keiyoushi",
              formula: "たかい ／ たかくない ／ たかかった ／ たかくなかった ／ たかくて",
              formulaRomaji: "takai / takakunai / takakatta / takakunakatta / takakute",
              meaning: "Positif kini tetap い (i). Negatif kini: ～くない (-kunai). Lampau positif: ～かった (-katta). Lampau negatif: ～くなかった (-kunakatta). Sambung sifat: ～くて (-kute).",
              example: "きのうは さむくなかったですが、きょうは さむいです。",
              exampleRomaji: "Kinou wa samukunakatta desu ga, kyou wa samui desu.",
              exampleId: "Kemarin tidak dingin, tetapi hari ini dingin."
            },
            {
              form: "Kata Sifat な (4 Bentuk Waktu + Sambung)",
              romaji: "na-keiyoushi",
              formula: "ひまです ／ ひまじゃありません ／ ひまでした ／ ひまじゃありませんでした ／ ひまで",
              formulaRomaji: "hima desu / hima ja arimasen / hima deshita / hima ja arimasen deshita / hima de",
              meaning: "Mengikuti pola Kata Benda: negatif じゃありません (ja arimasen), lampau でした (deshita), sambung で (de), dan menempel benda pakai な (na). Waspadai 3 sifat な berujung -i: きれい (kirei), ゆうめい (yuumei), きらい (kirai)!",
              example: "この へやは しずかで きれいです。",
              exampleRomaji: "Kono heya wa shizuka de kirei desu.",
              exampleId: "Kamar ini tenang dan bersih."
            },
            {
              form: "Pengecualian Wajib: いい (Baik / Bagus)",
              romaji: "ii (yoi) → yoku-",
              formula: "いいです ／ よくないです ／ よかったです ／ よくなかったです ／ よくて",
              formulaRomaji: "ii desu / yokunai desu / yokatta desu / yokunakatta desu / yokute",
              meaning: "Semua perubahan kata いい (ii) WAJIB kembali ke akar lamanya yaitu よ (yo). Tidak pernah ada bentuk 'iikunai' atau 'iikatta'!",
              example: "きのうの てんきは とても よかったです。",
              exampleRomaji: "Kinou no tenki wa totemo yokatta desu.",
              exampleId: "Cuaca kemarin sangat bagus."
            }
          ]
        },
        {
          label: "4. Perubahan Kata Sifat → Kata Keterangan (Adverbia) & Pengunci Kalimat",
          rows: [
            {
              form: "KS-い → Adverbia (Buang い + く)",
              romaji: "hayai → hayaku | ookii → ookiku | ii → yoku",
              formula: "はやい → はやく   |   おおきい → おおきく   |   いい → よく",
              formulaRomaji: "hayai → hayaku | ookii → ookiku | ii → yoku",
              meaning: "Mengubah sifat menjadi cara melakukan aksi ('dengan...') atau perubahan kondisi ('menjadi...'). はやく = dengan cepat/lebih awal, おおきく = menjadi besar, よく = dengan baik / sering.",
              example: "もっと はやく あるいて ください。／ こえが おおきく なりました。",
              exampleRomaji: "Motto hayaku aruite kudasai. / Koe ga ookiku narimashita.",
              exampleId: "Tolong jalan lebih cepat. / Suaranya menjadi besar."
            },
            {
              form: "KS-な → Adverbia (+ に)",
              romaji: "shizuka → shizuka ni | kirei → kirei ni | jouzu → jouzu ni",
              formula: "しずか → しずかに   |   きれい → きれいに   |   じょうず → じょうずに",
              formulaRomaji: "shizuka → shizuka ni | kirei → kirei ni | jouzu → jouzu ni",
              meaning: "Tambahkan に (ni) agar sifat な (na) menjelaskan kata kerja ('dengan tenang', 'dengan rapi/bersih', 'dengan mahir'). Juga dipakai bersama なります (narimasu 'menjadi').",
              example: "へやを きれいに そうじしました。／ 日本語[にほんご]が じょうずに なりました。",
              exampleRomaji: "Heya o kirei ni souji shimashita. / Nihongo ga jouzu ni narimashita.",
              exampleId: "Membersihkan kamar hingga rapi. / Bahasa Jepang menjadi mahir."
            },
            {
              form: "Kata Keterangan Pengunci Positif vs Wajib Negatif",
              romaji: "itsumo / yoku / totemo vs amari / zenzen / nakanaka",
              formula: "いつも・よく・ときどき・とても ＋ [Positif]   |   あまり・ぜんぜん・なかなか ＋ [Negatif!]",
              formulaRomaji: "itsumo / yoku / tokidoki / totemo + [Positif] | amari / zenzen / nakanaka + [Negatif!]",
              meaning: "あまり (amari 'tidak begitu'), ぜんぜん (zenzen 'sama sekali tidak'), dan なかなか (nakanaka 'tidak mudah / belum juga') WAJIB diikuti bentuk negatif di ujung kalimat! Pasangan waktu: もう ＋ ました (sudah) vs まだ ＋ ていません (belum).",
              example: "わたしは あまり おさけを のみません。／ ぜんぜん わかりません。",
              exampleRomaji: "Watashi wa amari osake o nomimasen. / Zenzen wakarimasen.",
              exampleId: "Saya tidak begitu minum alkohol. / Sama sekali tidak mengerti."
            }
          ]
        }
      ],
      nonExamples: [
        {
          rightJp: "としょかんでは しずかに はなして ください。",
          rightRomaji: "Toshokan de wa shizuka ni hanashite kudasai.",
          rightId: "Di perpustakaan, tolong berbicara dengan tenang.",
          wrongJp: "としょかんでは しずかく はなして ください。",
          wrongRomaji: "Toshokan de wa shizukaku hanashite kudasai.",
          why: "しずか (shizuka) adalah kata sifat な (na), jadi saat berubah menjadi kata keterangan wajib memakai に (ni) → しずかに (shizuka ni), bukan く (ku)."
        },
        {
          rightJp: "この テストは あまり むずかしくありません。",
          rightRomaji: "Kono tesuto wa amari muzukashiku arimasen.",
          rightId: "Tes ini tidak begitu sulit.",
          wrongJp: "この テストは あまり むずかしいです。",
          wrongRomaji: "Kono tesuto wa amari muzukashii desu.",
          why: "Kata keterangan あまり (amari 'tidak begitu') wajib mengunci akhir kalimat ke bentuk NEGATIF."
        },
        {
          rightJp: "きのうの テストは あまり むずかしくなかったです。",
          rightRomaji: "Kinou no tesuto wa amari muzukashikunakatta desu.",
          rightId: "Tes kemarin tidak begitu sulit.",
          wrongJp: "きのうの テストは あまり むずかしくないです。",
          wrongRomaji: "Kinou no tesuto wa amari muzukashikunai desu.",
          why: "Ada penanda lampau きのう (kinou 'kemarin') sekaligus あまり (amari 'tidak begitu'), sehingga wajib memakai bentuk **Negatif Lampau** ～くなかったです (-kunakatta desu), bukan kini."
        }
      ],
      miniCheck: [
        {
          id: "fc_trans_1",
          prompt: "Ubah kata sifat きれい (kirei 'bersih/rapi') menjadi kata keterangan: 'Tolong bersihkan meja hingga rapi!'",
          promptJp: "つくえを （　　　　） して ください。",
          promptRomaji: "Tsukue o ( _____ ) shite kudasai.",
          options: [
            { jp: "きれいに", romaji: "kirei ni" },
            { jp: "きれいく", romaji: "kireiku" },
            { jp: "きれいな", romaji: "kirei na" }
          ],
          answer: 0,
          feedbackRight: "Benar! きれい (kirei) adalah sifat な (na), jadi di depan kata kerja します (shimasu) berubah menjadi きれいに (kirei ni).",
          feedbackWrong: "Karena きれい (kirei) masuk kata sifat な (na), kata keterangannya memakai に (ni) → きれいに (kirei ni)."
        },
        {
          id: "fc_trans_2",
          prompt: "Pilih kata keterangan yang tepat untuk kalimat negatif: 'Saya sama sekali tidak mengerti kanji ini.'",
          promptJp: "この かんじが （　　　　） わかりません。",
          promptRomaji: "Kono kanji ga ( _____ ) wakarimasen.",
          options: [
            { jp: "ぜんぜん", romaji: "zenzen" },
            { jp: "とても", romaji: "totemo" },
            { jp: "いつも", romaji: "itsumo" }
          ],
          answer: 0,
          feedbackRight: "Tepat! ぜんぜん (zenzen) selalu berpasangan dengan bentuk negatif ('sama sekali tidak').",
          feedbackWrong: "とても (totemo) dan いつも (itsumo) khusus kalimat positif. Untuk kalimat negatif gunakan ぜんぜん (zenzen)."
        },
        {
          id: "fc_trans_3",
          prompt: "Ada kata きのう (kemarin) dan あまり (tidak begitu). Pilih bentuk negatif lampau yang benar:",
          promptJp: "きのう わたしは あまり （　　　　　　）。",
          promptRomaji: "Kinou watashi wa amari ( _____ ).",
          options: [
            { jp: "ねませんでした", romaji: "nemasen deshita" },
            { jp: "ねません", romaji: "nemasen" },
            { jp: "ねました", romaji: "nemashita" }
          ],
          answer: 0,
          feedbackRight: "Benar! Kombinasi きのう (lampau) + あまり (negatif) wajib ditutup dengan bentuk negatif lampau ねませんでした (nemasen deshita).",
          feedbackWrong: "ねません (nemasen) masih bentuk sekarang, dan ねました (nemashita) bentuk positif. Wajib pakai negatif lampau ねませんでした (nemasen deshita)."
        }
      ]
    },
    {
      id: "fondasi-5w1h",
      category: "tanya_angka",
      badge: "Pilar 9 · Pertanyaan 5W + 1H & Berapa",
      title: "Master Pertanyaan 5W + 1H & Semua Jenis 'Berapa' (いくら・いくつ・なん～)",
      summary: "Dalam bahasa Jepang, kata tanya TIDAK pindah ke depan kalimat seperti bahasa Inggris. Cukup taruh kata tanya tepat di posisi benda/waktu/angka yang ingin kamu tanyakan, lalu tambah か (ka) di belakang!",
      why: "Pemula Indonesia sering tertukar antara いくら (ikura 'berapa harga'), いくつ (ikutsu 'berapa buah / umur'), どのくらい (donokurai 'berapa lama/jauh'), dan kapan harus memakai に (ni) bersama kata tanya waktu.",
      analogy: "Bayangkan sebuah kalimat jawaban yang satu kotaknya ditutup stiker tanda tanya: 'わたしは [りんご] を たべます' → cukup tukar [りんご] menjadi なに (nani), sehingga menjadi 'わたしは なにを たべますか'. Urutan kalimatnya TIDAK pernah dibolak-balik!",
      microChunk: {
        label: "Rumus Inti Pertanyaan 5W + 1H",
        jp: "[Kalimat Biasa dengan Kata Tanya di Posisi Target] ＋ か  |  いくら (Harga)  ·  いくつ (Buah/Umur)  ·  どのくらい (Lama/Jauh)",
        romaji: "[Kalimat Biasa + Kata Tanya di Posisi Target] + ka | ikura (Harga) · ikutsu (Buah/Umur) · donokurai (Lama/Jauh)",
        id: "Pengecualian partikel: いつ (itsu 'kapan') dan いくら (ikura 'berapa harga') TIDAK memakai partikel に (ni) / を (o)!"
      },
      groups: [
        {
          label: "1. Pertanyaan 5W Inti (What, Who, Where, When, Why)",
          rows: [
            {
              form: "What (Apa): なに vs なん",
              romaji: "nani vs nan",
              formula: "なに ＋ を／が   |   なん ＋ です／の／で／と／[Satuan]",
              formulaRomaji: "nani + o/ga | nan + desu / no / de / to / [Satuan]",
              meaning: "Dibaca なん (nan) bila bertemu です (desu), の (no), で (de), と (to), atau satuan angka (なんじ, なんにん, なんがい). Dibaca なに (nani) di depan を (o) / が (ga).",
              example: "これは なんですか。／ なにを たべますか。",
              exampleRomaji: "Kore wa nan desu ka. / Nani o tabemasu ka.",
              exampleId: "Ini apa? / Mau makan apa?"
            },
            {
              form: "Who (Siapa): だれ vs どなた",
              romaji: "dare vs donata",
              formula: "だれ／どなた ＋ が／は／と／に／の",
              formulaRomaji: "dare / donata + ga / wa / to / ni / no",
              meaning: "だれ (dare) untuk situasi biasa/akrab. どなた (donata) adalah bentuk sopannya (guru, tamu, orang baru dikenal).",
              example: "あの ひと は だれ（どなた）ですか。／ だれと 行[い]きますか。",
              exampleRomaji: "Ano hito wa dare (donata) desu ka. / Dare to ikimasu ka.",
              exampleId: "Orang itu siapa? / Pergi bersama siapa?"
            },
            {
              form: "Where (Di mana / Ke mana): どこ vs どちら",
              romaji: "doko vs dochira",
              formula: "どこ／どちら ＋ です／に／で／へ",
              formulaRomaji: "doko / dochira + desu / ni / de / e",
              meaning: "どこ (doko) biasa; どちら (dochira) sopan untuk menanyakan asal negara/perusahaan/arah atau 'yang mana dari 2 pilihan'.",
              example: "トイレは どこですか。／ おくには どちらですか。",
              exampleRomaji: "Toire wa doko desu ka. / Okuni wa dochira desu ka.",
              exampleId: "Toilet di mana? / Berasal dari negara mana (sopan)?"
            },
            {
              form: "When (Kapan): いつ vs なんじに / なんようびに",
              romaji: "itsu vs nan-ji ni / nan-youbi ni",
              formula: "いつ ＋ [Kata Kerja] (TANPA に!)   |   なんじ ＋ に   |   なんがつ なんにち ＋ に",
              formulaRomaji: "itsu + [KK] (TANPA ni!) | nan-ji + ni | nan-gatsu nan-nichi + ni",
              meaning: "いつ (itsu 'kapan') adalah kata tanya umum yang DILARANG memakai に (ni). Kalau menanyakan angka jam/tanggal spesifik baru memakai に (ni).",
              example: "いつ 日本[にほん]へ 行[い]きますか。／ なんじに おきますか。",
              exampleRomaji: "Itsu Nihon e ikimasu ka. / Nan-ji ni okimasu ka.",
              exampleId: "Kapan pergi ke Jepang? / Bangun jam berapa?"
            },
            {
              form: "Why (Kenapa): どうして",
              romaji: "doushite",
              formula: "どうして ＋ [Kalimat] ＋ か  →  [Alasan] ＋ からです。",
              formulaRomaji: "doushite + [Kalimat] + ka → [Alasan] + kara desu.",
              meaning: "Menanyakan alasan. Saat menjawab pertanyaan どうして (doushite), selalu tutup alasan dengan ～から (kara) atau ～からです (kara desu).",
              example: "どうして おくれましたか。→ バスが こなかったからです。",
              exampleRomaji: "Doushite okuremashita ka. → Basu ga konakatta kara desu.",
              exampleId: "Kenapa terlambat? → Karena busnya tidak datang."
            }
          ]
        },
        {
          label: "2. Pertanyaan 1H (How / Which) & Semua Jenis 'Berapa'",
          rows: [
            {
              form: "How (Bagaimana / Seperti apa): どう vs どんな",
              romaji: "dou vs donna + [KB]",
              formula: "どう ＋ です／します   |   どんな ＋ [Kata Benda]",
              formulaRomaji: "dou + desu / shimasu | donna + [Kata Benda]",
              meaning: "どう (dou) menanyakan kesan/cara ('bagaimana rasanya/caranya'). どんな (donna) WAJIB diikuti kata benda ('...yang seperti apa?').",
              example: "日本[にほん]の せいかつは どうですか。／ どんな まちですか。",
              exampleRomaji: "Nihon no seikatsu wa dou desu ka. / Donna machi desu ka.",
              exampleId: "Bagaimana kehidupan di Jepang? / Kota yang seperti apa?"
            },
            {
              form: "Which (Yang mana): どれ vs どちら vs どの",
              romaji: "dore vs dochira vs dono + [KB]",
              formula: "どれ (3+ benda)  |  どちら (2 benda)  |  どの ＋ [Kata Benda]",
              formulaRomaji: "dore (3+) | dochira (2) | dono + [Kata Benda]",
              meaning: "どれ (dore) untuk memilih dari 3 barang atau lebih. どちら (dochira) khusus 2 pilihan. どの (dono) wajib langsung menempel di depan kata benda.",
              example: "あなたのかさは どれですか。／ どの かばんですか。",
              exampleRomaji: "Anata no kasa wa dore desu ka. / Dono kaban desu ka.",
              exampleId: "Payungmu yang mana? / Tas yang mana?"
            },
            {
              form: "Berapa HARGA: いくら",
              romaji: "ikura",
              formula: "[Benda] ＋ は ＋ いくらですか。",
              formulaRomaji: "[Benda] + wa + ikura desu ka.",
              meaning: "KHUSUS menanyakan nominal uang/harga barang, tiket, atau sewa.",
              example: "この りんごは いくらですか。→ ひとつ 150えん です。",
              exampleRomaji: "Kono ringo wa ikura desu ka. → Hitotsu hyaku-gojuu-en desu.",
              exampleId: "Apel ini harganya berapa? → Satu buah 150 yen."
            },
            {
              form: "Berapa BUAH / UMUR (Sopan): いくつ",
              romaji: "ikutsu",
              formula: "[Benda] ＋ が ＋ いくつ ありますか。  |  おいくつですか。(Umur sopan)",
              formulaRomaji: "[Benda] + ga + ikutsu arimasu ka. | o-ikutsu desu ka. (Umur sopan)",
              meaning: "Dipakai untuk menanyakan jumlah benda umum (dijawab pakai ひとつ..とお) dan menanyakan umur secara sopan (おいくつ o-ikutsu).",
              example: "みかんを いくつ かいましたか。／ おいくつですか。",
              exampleRomaji: "Mikan o ikutsu kaimashita ka. / O-ikutsu desu ka.",
              exampleId: "Membeli jeruk berapa buah? / Berapa usia Anda?"
            },
            {
              form: "Berapa LAMA / JAUH / BANYAK: どのくらい",
              romaji: "donokurai",
              formula: "[Waktu/Jarak/Proses] ＋ は ＋ どのくらい かかりますか。",
              formulaRomaji: "[Waktu/Jarak/Proses] + wa + donokurai kakarimasu ka.",
              meaning: "Menanyakan durasi waktu, lamanya belajar/tinggal, perkiraan jarak, atau kira-kira berapa banyak.",
              example: "えきから うちまで どのくらい かかりますか。→ 15ふん くらいです。",
              exampleRomaji: "Eki kara uchi made donokurai kakarimasu ka. → Juugo-fun kurai desu.",
              exampleId: "Dari stasiun ke rumah butuh waktu berapa lama? → Sekitar 15 menit."
            },
            {
              form: "Berapa [Satuan Spesifik]: なん ＋ [Satuan]",
              romaji: "nan + [Satuan]",
              formula: "なんにん (orang) · なんまい (lembar) · なんぼん (batang) · なんだい (unit) · なんさい (umur)",
              formulaRomaji: "nannin (orang) · nanmai (lembar) · nanbon (batang) · nandai (unit) · nansai (umur)",
              meaning: "Jika satuan benda sudah spesifik, cukup pasang なん (nan) tepat di depan satuan tersebut! Perhatikan perubahan bunyi なんぼん (nanbon), なんびき (nanbiki), なんばい (nanbai), なんがい (nangai).",
              example: "かぞくは なんにん ですか。／ きってを なんまい かいましたか。",
              exampleRomaji: "Kazoku wa nan-nin desu ka. / Kitte o nan-mai kaimashita ka.",
              exampleId: "Keluargamu ada berapa orang? / Membeli prangko berapa lembar?"
            }
          ]
        }
      ],
      nonExamples: [
        {
          rightJp: "いつ 日本[にほん]へ 行[い]きますか。",
          rightRomaji: "Itsu Nihon e ikimasu ka.",
          rightId: "Kapan pergi ke Jepang?",
          wrongJp: "いつに 日本[にほん]へ 行[い]きますか。",
          wrongRomaji: "Itsu ni Nihon e ikimasu ka.",
          why: "Kata tanya いつ (itsu 'kapan') TIDAK pernah diikuti partikel に (ni). Hanya kata tanya berangka spesifik seperti なんじに (nan-ji ni) yang memakai に (ni)."
        },
        {
          rightJp: "りんごは いくらですか。(Harga) ／ いくつ ありますか。(Jumlah)",
          rightRomaji: "Ringo wa ikura desu ka. / Ikutsu arimasu ka.",
          rightId: "Apelnya berapa harganya? / Ada berapa buah?",
          wrongJp: "りんごは いくら ありますか。",
          wrongRomaji: "Ringo wa ikura arimasu ka.",
          why: "いくら (ikura) khusus untuk menanyakan HARGA uang, bukan jumlah buah. Untuk jumlah buah gunakan いくつ (ikutsu)."
        }
      ],
      miniCheck: [
        {
          id: "fc_5w_1",
          prompt: "Pelanggan ingin tahu HARGA tas ini. Kata tanya mana yang benar?",
          promptJp: "この かばんは （　　　　） ですか。",
          promptRomaji: "Kono kaban wa ( _____ ) desu ka.",
          options: [
            { jp: "いくら", romaji: "ikura" },
            { jp: "いくつ", romaji: "ikutsu" },
            { jp: "どのくらい", romaji: "donokurai" }
          ],
          answer: 0,
          feedbackRight: "Benar! Menanyakan harga uang wajib memakai いくら (ikura).",
          feedbackWrong: "いくつ (ikutsu) untuk jumlah buah/umur, どのくらい (donokurai) untuk durasi/perkiraan. Harga selalu memakai いくら (ikura)."
        },
        {
          id: "fc_5w_2",
          prompt: "Pilih kata tanya untuk arti: 'Dari rumah ke kantor butuh waktu BERAPA LAMA?'",
          promptJp: "うちから かいしゃまで （　　　　　） かかりますか。",
          promptRomaji: "Uchi kara kaisha made ( _____ ) kakarimasu ka.",
          options: [
            { jp: "どのくらい", romaji: "donokurai" },
            { jp: "いくら", romaji: "ikura" },
            { jp: "なんまい", romaji: "nanmai" }
          ],
          answer: 0,
          feedbackRight: "Tepat! Menanyakan durasi waktu memakai どのくらい (donokurai).",
          feedbackWrong: "いくら (ikura) untuk harga, なんまい (nanmai) untuk lembar. Untuk menanyakan durasi waktu gunakan どのくらい (donokurai)."
        }
      ]
    },
    {
      id: "fondasi-counters",
      category: "tanya_angka",
      badge: "Pilar 10 · Angka & Satuan Hitung (Buah, Lembar, dll.)",
      title: "Peta Angka & 10 Satuan Hitung Wajib dalam Kalimat N5",
      summary: "Dalam bahasa Jepang, kamu tidak bisa langsung bilang '3 apel' hanya dengan さん りんご. Setiap kelompok benda punya pasangan satuan hitung (buah, lembar, batang, unit, orang, ekor, gelas, buku, pasang) dan posisi khususnya di dalam kalimat.",
      why: "Dua kesalahan paling umum pemula adalah: (1) menempelkan partikel を (o) atau が (ga) SETELAH angka satuan, dan (2) lupa perubahan bunyi khusus 1–3–6–8–10 seperti いっぽん (ippon) atau さんびき (sanbiki).",
      analogy: "Bayangkan angka + satuan hitung sebagai paket jumlah yang melayang tepat DI DEPAN kata kerja: sebutkan dulu bendanya dengan を (o) / が (ga), lalu tempelkan angka + satuannya TANPA partikel apa pun, baru tutup dengan kata kerjanya.",
      microChunk: {
        label: "Rumus Inti Menaruh Jumlah di Kalimat",
        jp: "[Kata Benda] ＋ を／が ＋ [Angka ＋ Satuan] ＋ [Kata Kerja]   (TANPA partikel di belakang satuan!)",
        romaji: "[Kata Benda] + o/ga + [Angka + Satuan] + [Kata Kerja] (TANPA partikel di belakang satuan!)",
        id: "Contoh: きってを 3まい かいました (Membeli 3 lembar prangko) — BUKAN きってを 3まいを かいました!"
      },
      groups: [
        {
          label: "1. Angka Besar & Pengecualian Bunyi",
          rows: [
            {
              form: "Ratusan (ひゃく) & Ribuan (せん)",
              romaji: "300 sanbyaku · 600 roppyaku · 800 happyaku · 3000 sanzen · 8000 hassen",
              formula: "300: さんびゃく · 600: ろっぴゃく · 800: はっぴゃく  |  3.000: さんぜん · 8.000: はっせん",
              formulaRomaji: "300 sanbyaku · 600 roppyaku · 800 happyaku | 3000 sanzen · 8000 hassen",
              meaning: "Di atas 10.000, Jepang mengelompokkan tiap 4 nol (まん man): 10.000 = いちまん, 100.000 = じゅうまん, 1.000.000 = ひゃくまん, 100.000.000 = いちおく.",
              example: "この パソコンは はっせんえん じゃありません、じゅうまんえん です。",
              exampleRomaji: "Kono pasokon wa hassen-en ja arimasen, juuman-en desu.",
              exampleId: "Laptop ini bukan 8.000 yen, tetapi 100.000 yen."
            }
          ]
        },
        {
          label: "2. 10 Satuan Hitung Wajib (Buah, Lembar, Batang, Unit, Orang, dll.)",
          rows: [
            {
              form: "Buah (umum 1–10): ～つ",
              romaji: "hitotsu..too (tanya: ikutsu)",
              formula: "ひとつ(1)・ふたつ(2)・みっつ(3)・よっつ(4)・いつつ(5)・むっつ(6)・ななつ(7)・やっつ(8)・ここのつ(9)・とお(10)",
              formulaRomaji: "hitotsu, futatsu, mittsu, yottsu, itsutsu, muttsu, nanatsu, yattsu, kokonotsu, too",
              meaning: "Satuan paling aman untuk benda umum berukuran sedang (apel, kue, kursi, tas). Untuk 11 ke atas pakai angka biasa saja.",
              example: "りんごを みっつ かいました。",
              exampleRomaji: "Ringo o mittsu kaimashita.",
              exampleId: "Membeli 3 buah apel."
            },
            {
              form: "Buah (benda kecil): ～こ",
              romaji: "ikko(1) · rokko(6) · hakko(8) · jukko(10) (tanya: nanko)",
              formula: "1:いっこ · 2:にこ · 3:さんこ · 6:ろっこ · 8:はっこ · 10:じゅっこ",
              formulaRomaji: "1 ikko · 2 niko · 3 sanko · 6 rokko · 8 hakko · 10 jukko",
              meaning: "Untuk benda kecil bulat/kotak: telur, permen, jeruk, baterai, kotak kecil.",
              example: "たまごが ろっこ あります。",
              exampleRomaji: "Tamago ga rokko arimasu.",
              exampleId: "Ada 6 butir telur."
            },
            {
              form: "Lembar (benda tipis datar): ～まい",
              romaji: "ichimai · nimai · sanmai (tanya: nanmai)",
              formula: "1:いちまい · 2:にまい · 3:さんまい · 4:よんまい (tidak ada bunyi khusus!)",
              formulaRomaji: "1 ichimai · 2 nimai · 3 sanmai · 4 yonmai",
              meaning: "Kertas, tiket, foto, prangko, kartu, kemeja, piring, handuk.",
              example: "しゃしんを 5まい とりました。",
              exampleRomaji: "Shashin o go-mai torimashita.",
              exampleId: "Memotret 5 lembar foto."
            },
            {
              form: "Batang (benda panjang): ～ほん",
              romaji: "ippon(1) · sanbon(3) · roppon(6) · happon(8) · juppon(10) (tanya: nanbon)",
              formula: "1:いっぽん · 2:にほん · 3:さんぼん · 6:ろっぽん · 8:はっぽん · 10:じゅっぽん",
              formulaRomaji: "1 ippon · 2 nihon · 3 sanbon · 6 roppon · 8 happon · 10 juppon",
              meaning: "Pulpen, pensil, payung, botol, pisang, pohon, jalan.",
              example: "ボールペンを さんぼん かいました。",
              exampleRomaji: "Boorupen o sanbon kaimashita.",
              exampleId: "Membeli 3 batang bolpoin."
            },
            {
              form: "Unit (mesin & kendaraan): ～だい",
              romaji: "ichidai · nidai · sandai (tanya: nandai)",
              formula: "1:いちだい · 2:にだい · 3:さんだい · 4:よんだい",
              formulaRomaji: "1 ichidai · 2 nidai · 3 sandai · 4 yondai",
              meaning: "Mobil, sepeda, motor, komputer/laptop, TV, kulkas, mesin.",
              example: "うちには じてんしゃが にだい あります。",
              exampleRomaji: "Uchi ni wa jitensha ga nidai arimasu.",
              exampleId: "Di rumah ada 2 unit sepeda."
            },
            {
              form: "Orang: ～にん",
              romaji: "hitori(1) · futari(2) · sannin(3) · yonin(4) (tanya: nannin)",
              formula: "1:ひとり · 2:ふたり · 3:さんにん · 4:よにん · 7:しちにん／ななにん",
              formulaRomaji: "1 hitori · 2 futari · 3 sannin · 4 yonin · 7 shichinin / nananin",
              meaning: "Menghitung jumlah orang. Waspadai 1 (ひとり hitori), 2 (ふたり futari), dan 4 (よにん yonin — bukan yonnin!).",
              example: "かぞくは よにん です。",
              exampleRomaji: "Kazoku wa yonin desu.",
              exampleId: "Keluarga saya 4 orang."
            },
            {
              form: "Ekor (hewan kecil): ～ひき",
              romaji: "ippiki(1) · sanbiki(3) · roppiki(6) · happiki(8) (tanya: nanbiki)",
              formula: "1:いっぴき · 2:にひき · 3:さんびき · 6:ろっぴき · 8:はっぴき · 10:じゅっぴき",
              formulaRomaji: "1 ippiki · 2 nihiki · 3 sanbiki · 6 roppiki · 8 happiki · 10 juppiki",
              meaning: "Kucing, anjing, ikan, serangga, kelinci (benda hidup kecil–sedang).",
              example: "ねこが いっぴき います。",
              exampleRomaji: "Neko ga ippiki imasu.",
              exampleId: "Ada 1 ekor kucing."
            },
            {
              form: "Gelas / Mangkuk: ～はい",
              romaji: "ippai(1) · sanbai(3) · roppai(6) · happai(8) (tanya: nanbai)",
              formula: "1:いっぱい · 2:にはい · 3:さんばい · 6:ろっぱい · 8:はっぱい",
              formulaRomaji: "1 ippai · 2 nihai · 3 sanbai · 6 roppai · 8 happai",
              meaning: "Secangkir kopi, segelas air, semangkuk nasi/ramen.",
              example: "コーヒーを いっぱい ください。",
              exampleRomaji: "Koohii o ippai kudasai.",
              exampleId: "Minta 1 cangkir kopi."
            },
            {
              form: "Buku / Jilid: ～さつ",
              romaji: "issatsu(1) · hassatsu(8) · jussatsu(10) (tanya: nansatsu)",
              formula: "1:いっさつ · 2:にさつ · 3:さんさつ · 8:はっさつ · 10:じゅっさつ",
              formulaRomaji: "1 issatsu · 2 nisatsu · 3 sansatsu · 8 hassatsu · 10 jussatsu",
              meaning: "Buku cetak, kamus, majalah, buku catatan.",
              example: "じしょを いっさつ かいました。",
              exampleRomaji: "Jisho o issatsu kaimashita.",
              exampleId: "Membeli 1 buah kamus."
            },
            {
              form: "Pasang (～そく) · Lantai (～かい) · Umur (～さい)",
              romaji: "issoku / sanzoku · ikkai / sangai · isssai / hatachi(20)",
              formula: "1 pasang: いっそく · 3: さんぞく  |  1F: いっかい · 3F: さんがい  |  20 thn: はたち",
              formulaRomaji: "1 pasang: issoku · 3 sanzoku | 1F ikkai · 3F sangai | 20 thn: hatachi",
              meaning: "Sepatu/kaus kaki pakai ～そく (-soku). Lantai gedung pakai ～かい (-kai, khusus 3F = さんがい). Umur 20 tahun punya bacaan khusus はたち (hatachi)!",
              example: "くつを いっそく かいました。／ きょうしつは さんがい に あります。",
              exampleRomaji: "Kutsu o issoku kaimashita. / Kyoushitsu wa sangai ni arimasu.",
              exampleId: "Membeli 1 pasang sepatu. / Ruang kelas ada di lantai 3."
            }
          ]
        }
      ],
      nonExamples: [
        {
          rightJp: "きってを にまい かいました。",
          rightRomaji: "Kitte o nimai kaimashita.",
          rightId: "Membeli 2 lembar prangko.",
          wrongJp: "きってを にまいを かいました。",
          wrongRomaji: "Kitte o nimai o kaimashita.",
          why: "Setelah angka + satuan hitung (にまい nimai), JANGAN menambahkan partikel を (o) atau が (ga) lagi!"
        },
        {
          rightJp: "ペンを さんぼん もって います。",
          rightRomaji: "Pen o sanbon motte imasu.",
          rightId: "Mempunyai 3 batang pulpen.",
          wrongJp: "ペンを さんほん もって います。",
          wrongRomaji: "Pen o sanhon motte imasu.",
          why: "Pada satuan ～ほん (-hon), angka 3 wajib berubah bunyi menjadi さんぼん (sanbon), bukan さんほん (sanhon)."
        }
      ],
      miniCheck: [
        {
          id: "fc_cnt_1",
          prompt: "Kalimat mana yang benar untuk arti: 'Membeli 4 lembar tiket.'?",
          promptJp: "きっぷを （　　　　） かいました。",
          promptRomaji: "Kippu o ( _____ ) kaimashita.",
          options: [
            { jp: "よんまい", romaji: "yonmai" },
            { jp: "よんまいを", romaji: "yonmai o" },
            { jp: "よんほん", romaji: "yonhon" }
          ],
          answer: 0,
          feedbackRight: "Benar! Tiket itu tipis datar (～まい mai), dan tanpa partikel tambahan di belakang satuan → よんまい (yonmai).",
          feedbackWrong: "Gunakan ～まい (mai) untuk tiket/benda tipis dan jangan tambahkan を (o) di belakang angka satuan."
        },
        {
          id: "fc_cnt_2",
          prompt: "Pilih satuan & bacaan yang benar untuk '3 batang payung':",
          promptJp: "かさが （　　　　） あります。",
          promptRomaji: "Kasa ga ( _____ ) arimasu.",
          options: [
            { jp: "さんぼん", romaji: "sanbon" },
            { jp: "さんほん", romaji: "sanhon" },
            { jp: "さんまい", romaji: "sanmai" }
          ],
          answer: 0,
          feedbackRight: "Tepat! Payung itu panjang (～ほん hon), dan angka 3 berubah jadi さんぼん (sanbon).",
          feedbackWrong: "Payung memakai ～ほん (-hon), dengan pengecualian bunyi angka 3 → さんぼん (sanbon)."
        }
      ]
    },
    {
      id: "fondasi-bridge-n4",
      category: "kalimat",
      badge: "Pilar 11 · Jembatan N5 → N4",
      title: "Jembatan N5 → N4: Checklist 4 Modal Wajib Sebelum Bab 26–50",
      summary: "Penutup seluruh N5 (Bab 1–25) sekaligus batu loncatan langsung menuju N4 (Bab 26–50). Jika 4 modal ini sudah mantap — Bentuk Biasa (普通形[ふつうけい]), Kepemilikan の・もの, Kompas Partikel Dasar, dan Peta Pola Lanjutan — maka belajar N4 akan terasa dua kali lebih ringan.",
      why: "Di N4 Bab 26–50, hampir semua pola baru (〜んです, 〜はず, 〜ように, 〜のに, 〜らしい) menempel langsung pada Bentuk Biasa (普通形[ふつうけい]) dari N5. Pelajar yang melompat ke N4 tanpa mengunci 4 kelas kata bentuk biasa dan partikel dasar akan kewalahan di tengah jalan.",
      analogy: "Anggap N5 sebagai fondasi lantai 1 rumahmu: 4 tiang sudutnya adalah Kata Kerja, Kata Sifat い, Kata Sifat な, dan Kata Benda dalam bentuk biasa. Tanpa mengunci baut ke-4 tiang itu, lantai 2 (N4) akan mudah goyang saat bertemu tata bahasa majemuk.",
      microChunk: {
        label: "Rumus Jembatan Wajib N5 → N4",
        jp: "[普通形[ふつうけい] 4 クラス] ＋ [～んです / ～と おもいます / ～とき / ～まえに]",
        romaji: "[Futsuukei 4 kelas] + [-ndesu / -to omoimasu / -toki / -mae ni]",
        id: "Pastikan kamu bisa mengubah 4 kelas kata (KK, KS-い, KS-な, KB) ke positif/negatif/lampau/negatif-lampau tanpa ragu sebelum membuka N4 Bab 26."
      },
      groups: [
        {
          label: "1. Rekap Bentuk Biasa (普通形[ふつうけい]) 4 Kelas Kata",
          rows: [
            {
              form: "Kata Kerja (動詞[どうし])",
              romaji: "nomu / nomanai / nonda / nomanakatta",
              formula: "のむ / のまない / のんだ / のまなかった",
              formulaRomaji: "nomu / nomanai / nonda / nomanakatta",
              meaning: "Di N4, bentuk ini langsung dipakai di depan ～んです, ～よう, ～かもしれない, ～のに, dan ～こと.",
              example: "あした いく。／ きのう いかなくて、ざんねんだった。",
              exampleRomaji: "Ashita iku. / Kinou ikanakute, zannen datta.",
              exampleId: "Besok pergi. / Kemarin tidak pergi, sayang sekali."
            },
            {
              form: "Kata Sifat い (い形容詞[けいようし])",
              romaji: "takai / takakunai / takakatta / takakunakatta",
              formula: "たかい / たかくない / たかかった / たかくなかった（いい → よくない）",
              formulaRomaji: "takai / takakunai / takakatta / takakunakatta (ii → yokunai)",
              meaning: "Cukup lepas です dari bentuk sopan! Wajib hafal pengecualian いい → よ (yo) untuk semua perubahan.",
              example: "きのうの てんきは よかった。／ さむくなかった。",
              exampleRomaji: "Kinou no tenki wa yokatta. / Samukunakatta.",
              exampleId: "Cuaca kemarin bagus. / Tidak dingin."
            },
            {
              form: "Kata Sifat な & Kata Benda (な形容詞[けいようし]・名詞[めいし])",
              romaji: "da / ja nai / datta / ja nakatta",
              formula: "だ / じゃない / だった / じゃなかった（～な・～の sebelum ～んです/～ので!）",
              formulaRomaji: "da / ja nai / datta / ja nakatta (-na / -no sebelum -ndesu / -node)",
              meaning: "Jebakan nomor 1 di N4: だ (da) WAJIB berubah jadi な (na) sebelum ～んです / ～ので / ～のに (contoh: ひまな んです, あめな ので)!",
              example: "あしたは あめだ。→ あしたは あめな んです。",
              exampleRomaji: "Ashita wa ame da. → Ashita wa ame na n desu.",
              exampleId: "Besok hujan. → Soalnya besok hujan."
            }
          ]
        },
        {
          label: "2. Kepemilikan の・もの & Kompas Partikel Dasar",
          rows: [
            {
              form: "Kepemilikan & Refleksif",
              romaji: "watashi no / watashi no mono / dare no / jibun de",
              formula: "わたしの ＋ KB   |   わたしの もの   |   だれの？   |   じぶんで",
              formulaRomaji: "watashi no + KB | watashi no mono | dare no? | jibun de",
              meaning: "Siapkan refleks my/mine/whose/by myself sebelum masuk ke kalimat penerima/pemberi dan pasif di N4.",
              example: "これは わたしの ものです。／ じぶんで やります。",
              exampleRomaji: "Kore wa watashi no mono desu. / Jibun de yarimasu.",
              exampleId: "Ini milikku. / Saya kerjakan sendiri."
            },
            {
              form: "5 Partikel Penentu Arah (に・で・を・は・が)",
              romaji: "ni / de / o / wa / ga",
              formula: "に (diam/tujuan/waktu) · で (tempat aksi/alat) · を (objek/keluar) · は (topik) · が (subjek baru/bisa/suka)",
              formulaRomaji: "ni / de / o / wa / ga",
              meaning: "Modal mutlak saat belajar pasangan kata kerja otomatis vs sengaja (自動詞[じどうし]・他動詞[たどうし]) di N4 Bab 29.",
              example: "えきで でんしゃを おります。／ にほんごが わかります。",
              exampleRomaji: "Eki de densha o orimasu. / Nihongo ga wakarimasu.",
              exampleId: "Turun kereta di stasiun. / Mengerti bahasa Jepang."
            }
          ]
        },
        {
          label: "3. Peta Pola N5 yang Langsung Naik Level di N4 Bab 26–50",
          rows: [
            {
              form: "～ことができます → Bentuk Potensial (可能形[かのうけい])",
              romaji: "hanasu koto ga dekimasu → hanasemasu",
              formula: "N5: はなす ことが できます  →  N4 (Bab 27): はなせます",
              formulaRomaji: "N5: hanasu koto ga dekimasu → N4 (Bab 27): hanasemasu",
              meaning: "Ekspresi kemampuan N5 diringkas menjadi 1 kata di N4, tetap memakai partikel が (ga).",
              example: "わたしは かんじが よめます。",
              exampleRomaji: "Watashi wa kanji ga yomemasu.",
              exampleId: "Saya bisa membaca kanji."
            },
            {
              form: "～から (Alasan) → ～んです / ～ので / ～のに",
              romaji: "-kara → -ndesu / -node / -noni",
              formula: "N5: あめですから  →  N4 (Bab 26/39/45): あめな んです / あめな ので",
              formulaRomaji: "N5: ame desu kara → N4 (Bab 26/39/45): ame na n desu / ame na node",
              meaning: "Menambah nuansa sopan, objektif, dan penjelasan alasan alami dalam percakapan kerja Jepang.",
              example: "ねつが あるので、やすみます。",
              exampleRomaji: "Netsu ga aru node, yasumimasu.",
              exampleId: "Karena demam, saya izin istirahat."
            },
            {
              form: "～あげます/もらいます/くれます → Keigo (敬語[けいご])",
              romaji: "agemasu/moraimasu/kuremasu → keigo (Bab 41, 49–50)",
              formula: "N5 (Bab 24): ～て もらいます  →  N4 (Bab 41/49): ～て いただきます / そんけいご・けんじょうご",
              formulaRomaji: "N5 (Bab 24): -te moraimasu → N4 (Bab 41/49): -te itadakimasu",
              meaning: "Kompas memberi-menerima N5 diperluas menjadi bahasa hormat dunia kerja di akhir N4.",
              example: "しゃちょうに おしえて いただきました。",
              exampleRomaji: "Shachou ni oshiete itadakimashita.",
              exampleId: "Saya diajari oleh direktur."
            }
          ]
        }
      ],
      nonExamples: [
        {
          rightJp: "あしたは やすみな んです。",
          rightRomaji: "Ashita wa yasumi na n desu.",
          rightId: "Soalnya besok libur.",
          wrongJp: "あしたは やすみだ んです。",
          wrongRomaji: "Ashita wa yasumi da n desu.",
          why: "Di depan ～んです (ndan), ～ので (node), dan ～のに (noni), Kata Benda & KS-な memakai な (na), BUKAN だ (da)!"
        },
        {
          rightJp: "きのうの しけんは よくなかったです。",
          rightRomaji: "Kinou no shiken wa yokunakatta desu.",
          rightId: "Ujian kemarin tidak bagus.",
          wrongJp: "きのうの しけんは いくなかったです。",
          wrongRomaji: "Kinou no shiken wa ikunakatta desu.",
          why: "いい selalu berubah lewat akar よ (yo): よくない / よかった / よくなかった."
        },
        {
          rightJp: "でんしゃを おります。",
          rightRomaji: "Densha o orimasu.",
          rightId: "Turun dari kereta.",
          wrongJp: "でんしゃに おります。",
          wrongRomaji: "Densha ni orimasu.",
          why: "Naik memakai に (でんしゃに のります), sedangkan turun/keluar memakai を (でんしゃを おります)."
        }
      ],
      miniCheck: [
        {
          id: "fc_br_1",
          prompt: "Saat masuk ke pola N4 ～んです, perubahan Kata Benda やすみ (libur) yang BENAR adalah...",
          promptJp: "あしたは （　　　　） んです。",
          promptRomaji: "Ashita wa ( _____ ) n desu.",
          options: [
            { jp: "やすみだ", romaji: "yasumi da" },
            { jp: "やすみな", romaji: "yasumi na" },
            { jp: "やすみの", romaji: "yasumi no" }
          ],
          answer: 1,
          feedbackRight: "Tepat! Kata Benda dan KS-な wajib memakai な (na) di depan ～んです, ～ので, dan ～のに.",
          feedbackWrong: "Ingat jebakan N5→N4: だ (da) berubah menjadi な (na) sebelum ～んです → やすみな んです."
        },
        {
          id: "fc_br_2",
          prompt: "Bentuk negatif lampau biasa (普通形[ふつうけい]) dari いい (bagus) adalah...",
          promptJp: "きのうは てんきが （　　　　）。",
          promptRomaji: "Kinou wa tenki ga ( _____ ).",
          options: [
            { jp: "いくなかった", romaji: "ikunakatta" },
            { jp: "よくなかった", romaji: "yokunakatta" },
            { jp: "よかったじゃない", romaji: "yokatta ja nai" }
          ],
          answer: 1,
          feedbackRight: "Benar! いい selalu memakai akar よ (yo): よくない → よくなかった.",
          feedbackWrong: "Pengecualian wajib N5: jangan pernah membentuk いい dari い → gunakan akar よ (よくなかった)."
        },
        {
          id: "fc_br_3",
          prompt: "Partikel yang tepat untuk kalimat 'Turun dari bus di depan stasiun' adalah...",
          promptJp: "えきの まえで バス（　） おります。",
          promptRomaji: "Eki no mae de basu ( _ ) orimasu.",
          options: [
            { jp: "を", romaji: "o" },
            { jp: "に", romaji: "ni" },
            { jp: "で", romaji: "de" }
          ],
          answer: 0,
          feedbackRight: "Mantap! Keluar atau turun dari kendaraan memakai partikel を (o).",
          feedbackWrong: "Naik memakai に (バスに のります), tetapi turun memakai を (バスを おります)."
        }
      ]
    }
  ],
  tricks: [
    {
      id: "trick-01",
      no: 1,
      title: "Selalu Cek Akhir Kalimat Dulu Sebelum Membaca Awal Kalimat",
      formula: "[Awal Kalimat & Konteks] ... ＋ [Ekor Penentu Makna (～ませんか / ～てはいけません / ～ました)]",
      formulaRomaji: "[Awal Kalimat & Konteks] ... + [Ekor Penentu Makna (-masen ka / -te wa ikemasen / -mashita)]",
      rule: "Bahasa Jepang meletakkan jenis kalimat (lampau, negatif, ajakan, izin, keharusan) di UJUNG kalimat. Membaca ekor kalimat terlebih dahulu langsung memangkas 2–3 opsi yang tidak cocok sebelum kamu menerjemahkan kata depan.",
      exampleJp: "きのう ともだちと えいがを （みませんでした）。",
      exampleRomaji: "Kinou tomodachi to eiga o (mimasen deshita).",
      exampleId: "Kemarin tidak menonton film bersama teman.",
      takeaway: "Lihat kata paling belakang untuk menebak pola: ～ませんか (-masen ka) = mengajak, ～てはいけません (-te wa ikemasen) = melarang, ～なくてもいいです (-nakute mo ii desu) = tidak wajib."
    },
    {
      id: "trick-02",
      no: 2,
      title: "Kunci Penanda Waktu (きのう kinou / あした ashita / まいにち mainichi) Sebelum Pilih Tenses",
      formula: "[Keterangan Waktu Lampau] ＋ [Kata Kerja] ＋ ました／ませんでした   |   [Waktu Rutin/Depan] ＋ [Kata Kerja] ＋ ます／ません",
      formulaRomaji: "[Keterangan Waktu Lampau] + [Kata Kerja] + mashita / masen deshita   |   [Waktu Rutin/Depan] + [Kata Kerja] + masu / masen",
      rule: "Kata keterangan waktu di bagian depan kalimat hampir selalu mengunci jenis akhiran kata kerja atau kata sifat di ujung belakang.",
      exampleJp: "せんしゅうの テストは むずかしかったです。",
      exampleRomaji: "Senshuu no tesuto wa muzukashikatta desu.",
      exampleId: "Tes minggu lalu sulit.",
      takeaway: "きのう (kinou 'kemarin') / せんしゅう (senshuu 'minggu lalu') / 去年[きょねん] (kyonen 'tahun lalu') → wajib lampau ～ました (-mashita) / ～かった (-katta) / ～でした (-deshita). あした (ashita 'besok') / らいしゅう (raishuu 'minggu depan') / まいにち (mainichi 'setiap hari') → non-lampau ～ます (-masu) / ～ません (-masen)."
    },
    {
      id: "trick-03",
      no: 3,
      title: "Bedakan Partikel に (ni) vs で (de) dengan Tes 'Ada Aksi atau Hanya Diam/Tujuan?'",
      formula: "[Tempat Aksi] ＋ で ＋ [Kata Kerja Aksi]   |   [Tempat Diam/Tinggal] ＋ に ＋ [あります／います／すんでいます]",
      formulaRomaji: "[Tempat Aksi] + de + [Kata Kerja Aksi]   |   [Tempat Diam/Tinggal] + ni + [arimasu / imasu / sunde imasu]",
      rule: "Banyak soal menjebak pemula memakai に (ni) untuk tempat bekerja atau belajar. Ingat peta analoginya: tempat melakukan AKSI selalu pakai で (de), sedangkan keberadaan diam seperti あります (arimasu 'ada'), います (imasu 'ada'), atau すみます (sumimasu 'tinggal') baru pakai に (ni).",
      exampleJp: "わたしは おおさかの 工場[こうじょう]で 働[はたら]きます。／ ほっかいどうに すんでいます。",
      exampleRomaji: "Watashi wa Oosaka no koujou de hatarakimasu. / Hokkaidou ni sunde imasu.",
      exampleId: "Saya bekerja di pabrik Osaka (aksi → で de). / Tinggal di Hokkaido (keberadaan → に ni).",
      takeaway: "Ada aktivitas aktif seperti 食[た]べます (tabemasu 'makan')・勉強[べんきょう]します (benkyou shimasu 'belajar')・働[はたら]きます (hatarakimasu 'bekerja') = で (de). Hanya ada, tinggal, atau titik tujuan seperti あります (arimasu)・います (imasu)・行[い]きます (ikimasu)・つきます (tsukimasu 'tiba') = に (ni)."
    },
    {
      id: "trick-04",
      no: 4,
      title: "Jembatan Logika Bunyi い (i) pada Kata Kerja Kelompok I & Sifat な (na)",
      formula: "[Kata Kerja akhiran -います (-imasu)] → [-わない (-wanai)]   |   [きれい／ゆうめい／きらい] ＋ な",
      formulaRomaji: "[Kata Kerja akhiran -imasu] → [-wanai]   |   [kirei / yuumei / kirai] + na",
      rule: "Pada Kata Kerja Kelompok I yang sebelum ます (masu) berbunyi い (i) seperti かいます (kaimasu 'membeli'), はらいます (haraimasu 'membayar'), dan あいます (aimasu 'bertemu'), saat diubah ke bentuk ない (nai) vokal -i tidak menjadi あ (a) melainkan わ (wa) agar dua vokal 'a-a' tidak tersendat di lidah (はらわない harawanai, bukan はらあない!). Untuk kata sifat きれい (kirei 'bersih/cantik'), ゆうめい (yuumei 'terkenal'), dan きらい (kirai 'benci'), ketiganya bukan berakhiran huruf sifat い melainkan bunyi -ei/-ai bawaan kata dasar sehingga memakai な (na) dan じゃありません (ja arimasen).",
      exampleJp: "おかねを はらわなければ なりません。／ ここは きれいな まちです。",
      exampleRomaji: "Okane o harawanakereba narimasen. / Koko wa kirei na machi desu.",
      exampleId: "Harus membayar uang. / Di sini kota yang bersih/indah.",
      takeaway: "Pola bunyinya jelas: akhir vokal ganda -います (-imasu) berubah menjadi -わない (-wanai) agar mulus diucapkan, sedangkan きれい (kirei)・ゆうめい (yuumei)・きらい (kirai) mengikuti pola kata sifat な (na)."
    },
    {
      id: "trick-05",
      no: 5,
      title: "Eliminasi 2 Opsi yang Bertolak Belakang Secara Tata Bahasa",
      formula: "[～なければ] ＋ [なりません]   |   [～ても] ＋ [いいです]   |   [～ては] ＋ [いけません]",
      formulaRomaji: "[-nakereba] + [narimasen]   |   [-te mo] + [ii desu]   |   [-te wa] + [ikemasen]",
      rule: "Dalam 4 pilihan ganda (A/B/C/D), sering ada 1–2 opsi dengan sambungan bentuk yang mustahil (misalnya kata kerja dicampur くない kunai, atau bentuk ない nai bertemu ていません te imasen bersamaan). Coret opsi yang salah sambungannya lebih dulu, baru bandingkan artinya.",
      exampleJp: "くすりを （のまなければ） なりません。",
      exampleRomaji: "Kusuri o (nomanakereba) narimasen.",
      exampleId: "Harus minum obat.",
      takeaway: "Jika ragu arti, cek pasangan sambungan ekornya: ～なければ (-nakereba) pasangannya なりません (narimasen), ～ても (-te mo) pasangannya いいです (ii desu), ～ては (-te wa) pasangannya いけません (ikemasen)."
    }
  ]
};
