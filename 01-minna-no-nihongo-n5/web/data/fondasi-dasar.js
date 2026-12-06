/* Materi Basic Fondasi (Pondasi Nol Sebelum Bab 1) + 5 Trik Jitu Soal Pilihan Ganda N5
 * Seluruh kanji memakai format furigana ketat 漢字[かな], seluruh frasa Jepang disertai romaji,
 * dan mengikuti 5 urutan kognitif penjelasan manusiawi tanpa singkatan rumus kaku.
 */
window.MNN_FONDASI = {
  title: "Fondasi Dasar Bahasa Jepang (Bab 0) & Trik Cepat Jawab Soal",
  subtitle: "Panduan pemula mutlak dengan alur intuitif: logika kalimat terbalik, 3 aksara lengkap, 8 partikel kunci, peta konjugasi N5, & 5 trik cepat MCQ.",
  sections: [
    {
      id: "fondasi-order",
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
