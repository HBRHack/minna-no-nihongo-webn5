/* Simulasi Mensetsu — 33 Pertanyaan Wawancara Kerja Jepang (30 Papan Tulis SKOP + 3 Wajib Pelengkap)
 * Dilengkapi Audio TTS Jepang pewawancara & jawaban, template jawaban, cara menjawab & saran,
 * Red Flag diskualifikasi (khususnya No. 18 min. Bab 20 & No. 29 HRD vs Manajer), serta kuis situasi.
 * Seluruh kanji memakai format furigana ketat 漢字[かな].
 */
window.MNN_MENSETSU = {
  meta: {
    title: "Simulasi Mensetsu Jepang — 33 Pertanyaan Wajib & Tips Anti-Diskualifikasi",
    subtitle: "30 pertanyaan inti wawancara LPK/SKOP + 3 pertanyaan pembuka/penutup. Lengkap dengan audio pewawancara, template jawaban siap baca, dan peringatan Red Flag.",
    total: 33,
    criticalWarnings: [
      {
        no: 18,
        title: "⚠️ WAJIB MINIMAL BAB 20 (Hindari Diskualifikasi!)",
        detail: "Untuk pertanyaan #18 (にほんごは どこまで べんきょうしましたか), jawab minimal Bab 20 (だいにじゅっかまで) hingga Bab 25/N5 selesai dan kuasai materinya. Menjawab baru Bab 10 atau 15 berisiko langsung DIDISKUALIFIKASI (kasus nyata)."
      },
      {
        no: 29,
        title: "📌 Bedakan Pertanyaan ke HRD/Kumiai vs Manajer Lapangan (#29)",
        detail: "Saat ditanya なにか しつもんは ありますか: ke HRD/Kumiai wajar menanyakan cuti tahunan (有給休暇[ゆうきゅうきゅうか]), libur hari raya/Idulfitri, dan prosedur libur secara sopan; ke Manajer/Genba utamakan tanya tools kerja, keselamatan, beban fisik, dan persiapan bahasa Jepang."
      }
    ]
  },
  categories: [
    { id: "all", label: "Semua (33)" },
    { id: "pribadi", label: "Profil & Keluarga" },
    { id: "kerja", label: "Kerja, Ibadah & Fisik" },
    { id: "jepang", label: "Pengetahuan Jepang" },
    { id: "komitmen", label: "Komitmen & Penutup" }
  ],
  questions: [
    {
      id: "ms-01",
      no: 1,
      category: "pribadi",
      isBonus: false,
      isCriticalRedFlag: false,
      jp: "ごりょうしんの しごとは なんですか。",
      romaji: "Goryoushin no shigoto wa nan desu ka.",
      idText: "Apa pekerjaan orang tua Anda?",
      templateJp: "ちちは のうかです。ははは しゅふです。りょうしんとも にほんへ いくことを おうえんして います。",
      templateRomaji: "Chichi wa nouka desu. Haha wa shufu desu. Ryoushin tomo Nihon e iku koto o ouen shite imasu.",
      templateId: "Ayah saya petani. Ibu saya ibu rumah tangga. Kedua orang tua mendukung penuh kepergian saya ke Jepang.",
      tips: "Jawab singkat, jujur, dan spesifik (petani, wiraswasta, karyawan, guru). Tambahkan kalimat bahwa orang tua mendukung penuh agar pewawancara tenang soal izin keluarga.",
      redFlag: "Hindari menjawab berbelit-belit, bingung profesi orang tua, atau terkesan keluarga menolak keberangkatanmu ke Jepang.",
      quiz: {
        prompt: "Pewawancara: 「ごりょうしんの しごとは なんですか。」 Respon yang paling tepat & sopan?",
        options: [
          { jp: "ちちは じえいぎょうで、ははは しゅふです。にほんへ いくのを おうえんして くれます。", romaji: "Chichi wa jieigyou de, haha wa shufu desu. Nihon e iku no o ouen shite kuremasu.", label: "Jujur & sopan + dukungan keluarga" },
          { jp: "わかりません。きいた ことが ありません。", romaji: "Wakarimasen. Kiita koto ga arimasen.", label: "Tidak tahu pekerjaan orang tua" },
          { jp: "おかねもちだから しごとは していません。", romaji: "Okanemochi dakara shigoto wa shite imasen.", label: "Nada sombong" },
          { jp: "あした しごとを やめます。", romaji: "Ashita shigoto o yamemasu.", label: "Tidak nyambung" }
        ],
        answer: 0,
        quickAnswer: "Sebutkan pekerjaan ayah & ibu secara jelas (pakai ちち/はは untuk orang tua sendiri) + dukungan mereka.",
        explain: "Saat menyebut orang tua sendiri ke orang luar, gunakan ちち (ayah) dan はは (ibu), bukan おとうさん/おかあさん.",
        optionExplains: [
          "BENAR: Menggunakan istilah rendah hati ちち/はは dengan jelas dan menambah dukungan orang tua.",
          "SALAH: Mengaku tidak tahu pekerjaan orang tua memberi kesan kurang peduli dan tidak siap wawancara.",
          "SALAH: Jawaban bernada sombong dan tidak profesional untuk wawancara kerja Jepang.",
          "SALAH: Tidak menjawab pertanyaan tentang profesi orang tua."
        ]
      }
    },
    {
      id: "ms-02",
      no: 2,
      category: "pribadi",
      isBonus: false,
      isCriticalRedFlag: false,
      jp: "ごりょうしんの きゅうりょうは いくらですか。",
      romaji: "Goryoushin no kyuuryou wa ikura desu ka.",
      idText: "Berapa gaji atau penghasilan orang tua Anda?",
      templateJp: "ちちの きゅうりょうは 1かげつに 4まんえん ぐらいです。かぞくの せいかつは だいじょうぶです。",
      templateRomaji: "Chichi no kyuuryou wa ikkagetsu ni yon-man en gurai desu. Kazoku no seikatsu wa daijoubu desu.",
      templateId: "Penghasilan ayah saya sekitar 4 man yen (sekitar 4 juta rupiah) per bulan. Kehidupan keluarga baik-baik saja.",
      tips: "Konversikan kisaran gaji per bulan ke Yen (mis. 1 juta rupiah ≈ 1 man yen) dengan tenang dan wajar. Pewawancara menilai kejujuran dan motivasi ekonomi yang sehat.",
      redFlag: "Jangan mengarang angka fantastis yang tidak masuk akal atau menjawab 'rahasia / tidak mau jawab'.",
      quiz: {
        prompt: "Mengapa pewawancara menanyakan penghasilan orang tua dan bagaimana cara menjawabnya?",
        options: [
          { jp: "まいつき だいたい 3まんえん〜5まんえん ぐらいですと しょうじきに こたえる。", romaji: "Maitsuki daitai san-man en ~ go-man en gurai desu to shoujiki ni kotaeru.", label: "Menjawab kisaran bulanan yang wajar & jujur" },
          { jp: "プライベートの もんだいなので こたえられません。", romaji: "Puraibeeto no mondai nanode kotaeraremasen.", label: "Menolak menjawab pertanyaan" },
          { jp: "1かげつに 100まんえん あります。", romaji: "Ikkagetsu ni hyaku-man en arimasu.", label: "Melebih-lebihkan angka" },
          { jp: "わたしは きゅうりょうが ほしくないです。", romaji: "Watashi wa kyuuryou ga hoshikunai desu.", label: "Tidak relevan" }
        ],
        answer: 0,
        quickAnswer: "Jawab kisaran penghasilan bulanan orang tua secara jujur dan wajar (dalam man yen / rupiah).",
        explain: "Perusahaan Jepang ingin memastikan kondisi keluarga stabil dan kamu punya tujuan menabung yang realistis.",
        optionExplains: [
          "BENAR: Menyebut kisaran bulanan yang jujur dan wajar menunjukkan keterbukaan dan kesiapan.",
          "SALAH: Menolak menjawab pertanyaan standar wawancara LPK akan dianggap kurang kooperatif.",
          "SALAH: Angka yang dilebih-lebihkan terlihat tidak jujur saat dicocokkan dengan dokumen keluarga.",
          "SALAH: Jawaban menyimpang dari pertanyaan pewawancara."
        ]
      }
    },
    {
      id: "ms-03",
      no: 3,
      category: "kerja",
      isBonus: false,
      isCriticalRedFlag: true,
      jp: "しごとの とき どうやって おいのりを したり、だんじきを したり しますか。",
      romaji: "Shigoto no toki douyatte oinori o shitari, danjiki o shitari shimasu ka.",
      idText: "Saat bekerja nanti, bagaimana cara Anda beribadah (salat) atau berpuasa?",
      templateJp: "おいのりは きゅうけいじかんや しごとの あとに します。だんじきの ときも たいちょうに きを つけて、ふつうに しごとが できます。",
      templateRomaji: "Oinori wa kyuukei jikan ya shigoto no ato ni shimasu. Danjiki no toki mo taichou ni ki o tsukete, futsuu ni shigoto ga dekimasu.",
      templateId: "Salat dilakukan saat waktu istirahat atau setelah jam kerja. Saat puasa pun saya menjaga kondisi tubuh dan tetap bisa bekerja normal.",
      tips: "Kunci lolos: tegaskan ibadah TIDAK menghentikan line produksi/jam kerja (pakai waktu kyuukei atau jamak/qadha sesuai aturan kerja), dan saat puasa tetap kuat bekerja aman.",
      redFlag: "⚠️ RED FLAG: Mengatakan 'saya akan meninggalkan mesin/kerja kapan saja saat azan tanpa izin' atau 'saat puasa saya tidak kuat bekerja berat'.",
      quiz: {
        prompt: "Saat ditanya soal salat & puasa di jam kerja (「しごとの とき おいのりや だんじきは どうしますか」), mana jawaban yang aman?",
        options: [
          { jp: "きゅうけいじかんに します。しごとの じゃまに なりません。", romaji: "Kyuukei jikan ni shimasu. Shigoto no jama ni narimasen.", label: "Menggunakan waktu istirahat & tidak mengganggu kerja" },
          { jp: "じかんに なったら しごとを とめて 5かい かならず いきます。", romaji: "Jikan ni nattara shigoto o tomete go-kai kanarazu ikimasu.", label: "Menghentikan kerja di tengah line" },
          { jp: "だんじきの ときは 1かげつ やすみます。", romaji: "Danjiki no toki wa ikkagetsu yasumimasu.", label: "Minta libur sebulan penuh" },
          { jp: "にほんでは おいのりを しません。", romaji: "Nihon de wa oinori o shimasen.", label: "Jawaban kurang jujur jika sebenarnya rutin beribadah" }
        ],
        answer: 0,
        quickAnswer: "Tegaskan ibadah dilakukan saat istirahat/pulang kerja agar tidak mengganggu jalannya produksi.",
        explain: "Pabrik Jepang sangat menghargai toleransi selama keselamatan kerja dan jadwal line produksi tetap terjaga.",
        optionExplains: [
          "BENAR: Menunjukkan kamu taat beribadah sekaligus disiplin menghargai jam kerja perusahaan.",
          "SALAH: Menghentikan mesin/pekerjaan secara sepihak berbahaya dan menjadi alasan penolakan utama.",
          "SALAH: Tidak realistis meminta libur 1 bulan penuh saat Ramadan di Jepang.",
          "SALAH: Mengatakan tidak akan beribadah sama sekali bisa terasa tidak jujur bila nanti tetap memerlukan waktu salat."
        ]
      }
    },
    {
      id: "ms-04",
      no: 4,
      category: "kerja",
      isBonus: false,
      isCriticalRedFlag: false,
      jp: "どうして この しごとを したいですか。",
      romaji: "Doushite kono shigoto o shitai desu ka.",
      idText: "Mengapa Anda ingin melakukan pekerjaan ini?",
      templateJp: "わたしは ものづくりが すきで、にほんの たかい ぎじゅつと きりつを まなびたいですから、この しごとを えらびました。",
      templateRomaji: "Watashi wa monozukuri ga suki de, Nihon no takai gijutsu to kiritsu o manabitai desu kara, kono shigoto o erabimashita.",
      templateId: "Saya menyukai bidang pekerjaan ini dan ingin mempelajari teknik serta kedisiplinan kerja Jepang yang tinggi, sehingga saya memilih pekerjaan ini.",
      tips: "Sesuaikan dengan bidang yang dilamar (manufaktur/konstruksi/pengolahan makanan/kaigo), lalu gabungkan minat pribadimu dengan keinginan belajar etos kerja Jepang.",
      redFlag: "Hindari menjawab 'asal berangkat ke Jepang saja, kerja apa saja tidak tahu'.",
      quiz: {
        prompt: "Alasan terbaik saat ditanya 「どうして この しごとを したいですか」 adalah...",
        options: [
          { jp: "けいけんを いかして、にほんの ぎじゅつを まなびたいです。", romaji: "Keiken o ikashite, Nihon no gijutsu o manabitai desu.", label: "Menghubungkan kemampuan/minat dengan belajar teknik Jepang" },
          { jp: "どの しごとか まだ しりません。", romaji: "Dono shigoto ka mada shirimasen.", label: "Mengaku tidak tahu bidangnya" },
          { jp: "ともだちが おうぼしたからです。", romaji: "Tomodachi ga oubo shita kara desu.", label: "Hanya ikut-ikutan teman" },
          { jp: "いちばん らくそうだからです。", romaji: "Ichiban raku sou dakara desu.", label: "Mengira kerjanya santai" }
        ],
        answer: 0,
        quickAnswer: "Gabungkan minat/keunggulan dirimu dengan motivasi belajar teknologi & kedisiplinan bidang tersebut.",
        explain: "Pewawancara mencari kandidat yang benar-benar memahami bidang yang dipilih, bukan asal ikut-ikutan.",
        optionExplains: [
          "BENAR: Positif, spesifik, dan menunjukkan kesiapan belajar jangka panjang.",
          "SALAH: Tidak mengetahui pekerjaan yang dilamar menunjukkan kurang persiapan.",
          "SALAH: Sekadar ikut teman membuat perusahaan khawatir kamu mudah mengundurkan diri.",
          "SALAH: Menganggap pekerjaan di Jepang 'paling santai' bertolak belakang dengan kenyataan."
        ]
      }
    },
    {
      id: "ms-05",
      no: 5,
      category: "pribadi",
      isBonus: false,
      isCriticalRedFlag: false,
      jp: "しゅみは なんですか。",
      romaji: "Shumi wa nan desu ka.",
      idText: "Apa hobi Anda?",
      templateJp: "わたしの しゅみは サッカーを することです。まいしゅう ともだちと うんどうをして たいりょくを つけて います。",
      templateRomaji: "Watashi no shumi wa sakkaa o suru koto desu. Maishuu tomodachi to undou o shite tairyoku o tsukete imasu.",
      templateId: "Hobi saya bermain sepak bola. Setiap minggu saya berolahraga bersama teman untuk menjaga stamina tubuh.",
      tips: "Pakai pola Bab 18 「しゅみは V-ることです」. Pilih hobi aktif/positif (lari, sepak bola, memasak, membaca, belajar bahasa) dan sebutkan manfaatnya.",
      redFlag: "Hindari menjawab 'tidur seharian' atau 'main game sampai pagi' karena memberi kesan malas dan kurang istirahat.",
      quiz: {
        prompt: "Pola tata bahasa Minna Bab 18 untuk menyatakan hobi yang tepat adalah...",
        options: [
          { jp: "わたしの しゅみは りょうりを つくる ことです。", romaji: "Watashi no shumi wa ryouri o tsukuru koto desu.", label: "Bentuk Kamus + ことです" },
          { jp: "わたしの しゅみは りょうりを つくります ことです。", romaji: "Watashi no shumi wa ryouri o tsukurimasu koto desu.", label: "Salah bentuk sebelum ことです" },
          { jp: "わたしの しゅみは ねるばかりです。", romaji: "Watashi no shumi wa neru bakari desu.", label: "Hobi hanya tidur terus" },
          { jp: "しゅみは ぜったい ありません。", romaji: "Shumi wa zettai arimasen.", label: "Tidak punya hobi" }
        ],
        answer: 0,
        quickAnswer: "Gunakan pola Bab 18: しゅみは [Kata Kerja Bentuk Kamus] + ことです, pilih hobi positif/sehat.",
        explain: "Sebelum ことです wajib memakai Bentuk Kamus (つくります → つくる), sekaligus tampilkan hobi yang mendukung fisik/disiplin.",
        optionExplains: [
          "BENAR: Memakai bentuk kamus つくる + ことです dan hobinya positif (memasak).",
          "SALAH: Bentuk ます tidak boleh diletakkan langsung sebelum ことです.",
          "SALAH: Hobi hanya tidur memberi kesan pasif dan kurang bugar.",
          "SALAH: Kesan kaku dan menyia-nyiakan kesempatan menunjukkan kepribadian positif."
        ]
      }
    },
    {
      id: "ms-06",
      no: 6,
      category: "komitmen",
      isBonus: false,
      isCriticalRedFlag: false,
      jp: "ゆめは なんですか。",
      romaji: "Yume wa nan desu ka.",
      idText: "Apa impian atau cita-cita Anda?",
      templateJp: "わたしの ゆめは にほんの ぎじゅつと ちょきんを もって かえり、くにで じぶんの みせを ひらく ことです。",
      templateRomaji: "Watashi no yume wa Nihon no gijutsu to chokin o motte kaeri, kuni de jibun no mise o hiraku koto desu.",
      templateId: "Impian saya adalah pulang membawa ilmu teknik dan tabungan dari Jepang untuk membuka usaha sendiri di negara asal.",
      tips: "Hubungkan cita-cita dengan hasil kerja keras di Jepang dan rencana masa depan setelah kontrak selesai (buka usaha, membahagiakan orang tua, beli lahan).",
      redFlag: "Hindari menjawab 'ingin menetap ilegal' atau 'tidak punya rencana apa-apa'.",
      quiz: {
        prompt: "Cita-cita mana yang paling memberi kesan positif bagi perusahaan penerima Jepang?",
        options: [
          { jp: "にほんの けいけんと ちょきんで、くにに かえって じぎょうを はじめたいです。", romaji: "Nihon no keiken to chokin de, kuni ni kaette jigyou o hajimetai desu.", label: "Menghubungkan pengalaman & tabungan untuk masa depan pulang" },
          { jp: "ただ あそびに いきたいだけです。", romaji: "Tada asobi ni ikitai dake desu.", label: "Hanya ingin jalan-jalan" },
          { jp: "ゆめなんか ありません。", romaji: "Yume nanka arimasen.", label: "Tidak punya impian sama sekali" },
          { jp: "はたらかないで おかねを もらいたいです。", romaji: "Hatarakanaide okane o moraitai desu.", label: "Ingin uang tanpa bekerja" }
        ],
        answer: 0,
        quickAnswer: "Tunjukkan target konkret setelah kontrak selesai: pulang membawa ilmu, disiplin, dan modal usaha.",
        explain: "Program magang/kerja Jepang dirancang untuk transfer keterampilan dan peningkatan ekonomi saat pulang.",
        optionExplains: [
          "BENAR: Jelas, terukur, dan selaras dengan tujuan program kerja di Jepang.",
          "SALAH: Berkesan tidak serius bekerja.",
          "SALAH: Terlihat kurang motivasi menghadapi tantangan kerja.",
          "SALAH: Jawaban tidak profesional dan berlawanan dengan etos kerja."
        ]
      }
    },
    {
      id: "ms-07",
      no: 7,
      category: "komitmen",
      isBonus: false,
      isCriticalRedFlag: false,
      jp: "日本[にほん]で はたらいたら、まいつき いくら ちょきんしたいですか。",
      romaji: "Nihon de hataraitara, maitsuki ikura chokin shitai desu ka.",
      idText: "Jika bekerja di Jepang, setiap bulan ingin menabung berapa?",
      templateJp: "せいかつひを ひいて、まいつき 8まんえんから 10まんえん ぐらい ちょきんしたいです。",
      templateRomaji: "Seikatsuhi o hiite, maitsuki hachi-man en kara juu-man en gurai chokin shitai desu.",
      templateId: "Setelah dipotong biaya hidup, saya ingin menabung sekitar 8 sampai 10 man yen per bulan.",
      tips: "Berikan angka realistis setelah dikurangi pajak, asuransi, sewa kamar, dan makan (umumnya 7–12 man yen). Ini menunjukkan kamu paham hitungan biaya hidup di Jepang.",
      redFlag: "Jangan menyebut angka melebihi gaji bersih rata-rata (mis. ingin nabung 30 man yen sebulan padahal gaji pokok lebih kecil).",
      quiz: {
        prompt: "Mengapa menyebut angka tabungan 8–10 man yen/bulan dianggap paling realistis?",
        options: [
          { jp: "やちんや しょくひを かんがえた うえでの げんじつてきな きんがくだからです。", romaji: "Yachin ya shokuhi o kangaeta ue de no genjitsuteki na kingaku dakara desu.", label: "Memperhitungkan sewa kamar, pajak, dan makan" },
          { jp: "にほんの せいかつひは 0えんだからです。", romaji: "Nihon no seikatsuhi wa zero-en dakara desu.", label: "Menganggap biaya hidup gratis" },
          { jp: "30まんえん ぜんぶ ちょきんできるからです。", romaji: "Sanjuu-man en zenbu chokin dekiru kara desu.", label: "Menghitung tanpa potongan pajak & makan" },
          { jp: "ちょきんする つもりは ありません。", romaji: "Chokin suru tsumori wa arimasen.", label: "Tidak berniat menabung" }
        ],
        answer: 0,
        quickAnswer: "Sebutkan target 7–12 man yen/bulan setelah memperhitungkan sewa kamar, makan, dan potongan wajib.",
        explain: "Perusahaan mengecek apakah ekspektasi uangmu realistis agar tidak kecewa lalu bermasalah setelah tiba di Jepang.",
        optionExplains: [
          "BENAR: Menunjukkan literasi keuangan dan pemahaman potongan biaya hidup di Jepang.",
          "SALAH: Biaya listrik, air, gas, pajak, dan makan tetap ada.",
          "SALAH: Ekspektasi jauh di atas gaji bersih memicu kekhawatiran pewawancara.",
          "SALAH: Tidak punya rencana keuangan terkesan boros."
        ]
      }
    },
    {
      id: "ms-08",
      no: 8,
      category: "kerja",
      isBonus: false,
      isCriticalRedFlag: true,
      jp: "日本[にほん]で はたらいて いる とき、もんだいが あったら どうしますか。",
      romaji: "Nihon de hataraite iru toki, mondai ga attara dou shimasu ka.",
      idText: "Saat bekerja di Jepang, jika ada masalah, apa yang akan Anda lakukan?",
      templateJp: "すぐに せんぱいや しゃちょう、くみあいの ひとに ほうこくして、そうだんします。ひとりで かかえこみません。",
      templateRomaji: "Sugu ni senpai ya shachou, kumiai no hito ni houkoku shite, soudan shimasu. Hitori de kakaekomimasen.",
      templateId: "Saya akan segera melapor dan berkonsultasi kepada senior (senpai), direktur/atasan, atau pihak kumiai. Saya tidak akan memendamnya sendirian.",
      tips: "Gunakan prinsip emas budaya kerja Jepang: Hou-Ren-Sou (ほうこく Lapor · れんらく Hubungi · そうだん Konsultasi). Sebutkan kata そうだんします (konsultasi) dan ほうこくします (lapor).",
      redFlag: "⚠️ RED FLAG: Menjawab 'diam saja', 'menyelesaikan sendiri tanpa lapor atasan', atau 'pulang ke Indonesia / kabur dari perusahaan'.",
      quiz: {
        prompt: "Saat ada masalah di tempat kerja Jepang (「もんだいが あったら」), langkah wajib sesuai Hou-Ren-Sou adalah...",
        options: [
          { jp: "すぐ せんぱいや じょうし、くみあいに ほうこく・そうだんします。", romaji: "Sugu senpai ya joushi, kumiai ni houkoku・soudan shimasu.", label: "Segera melapor & berkonsultasi ke senior/atasan/kumiai" },
          { jp: "だれにも いわないで だまって います。", romaji: "Dare ni mo iwanaide damatte imasu.", label: "Diam saja tanpa melapor" },
          { jp: "しごとを むだんけっきん します。", romaji: "Shigoto o mudan kekkin shimasu.", label: "Bolos tanpa kabar" },
          { jp: "べつの かいしゃへ にげます。", romaji: "Betsu no kaisha e nigemasu.", label: "Kabur ke tempat lain" }
        ],
        answer: 0,
        quickAnswer: "Terapkan Hou-Ren-Sou: segera ほうこく (lapor) & そうだん (konsultasi) ke senpai, atasan, atau kumiai.",
        explain: "Dalam kerja Jepang, memendam masalah sendirian dianggap berbahaya karena bisa memperbesar kerusakan atau kecelakaan.",
        optionExplains: [
          "BENAR: Prinsip Hou-Ren-Sou yang dicari oleh setiap perusahaan Jepang.",
          "SALAH: Diam saat ada masalah menghambat solusi dan membahayakan tim.",
          "SALAH: Absen tanpa izin melanggar disiplin berat.",
          "SALAH: Kabur/tousou adalah pelanggaran paling ditakuti perusahaan penerima."
        ]
      }
    },
    {
      id: "ms-09",
      no: 9,
      category: "pribadi",
      isBonus: false,
      isCriticalRedFlag: false,
      jp: "ほかの ひとと いっしょに すんだ ことが ありますか。",
      romaji: "Hoka no hito to issho ni sunda koto ga arimasu ka.",
      idText: "Pernahkah Anda tinggal bersama orang lain (asrama/kos)?",
      templateJp: "はい、あります。けんしゅうセンターの りょうで みんなと そうじや せんたくの ルールを まもって せいかつしました。",
      templateRomaji: "Hai, arimasu. Kenshuu sentaa no ryou de minna to souji ya sentaku no ruuru o mamotte seikatsu shimashita.",
      templateId: "Ya, pernah. Di asrama LPK saya hidup bersama teman-teman dengan menaati aturan piket kebersihan dan cuci.",
      tips: "Pakai pola pengalaman Bab 19 「～た ことが あります」. Ceritakan kebersamaan menjaga kebersihan, antre mandi/dapur, dan menghormati jam tidur teman.",
      redFlag: "Hindari mengaku pernah bertengkar dengan teman sekamar atau membenci hidup berkelompok.",
      quiz: {
        prompt: "Poin penting yang dinilai pewawancara dari pertanyaan tinggal bersama orang lain adalah...",
        options: [
          { jp: "きょうどうせいかつの ルールを まもり、まわりと きょうりょくできること。", romaji: "Kyoudou seikatsu no ruuru o mamori, mawari to kyouryoku dekiru koto.", label: "Mampu menaati aturan asrama & bekerja sama dengan teman" },
          { jp: "ひとりじめ したいという せいかく。", romaji: "Hitorijime shitai to iu seikaku.", label: "Sifat ingin menang sendiri" },
          { jp: "よる おそくまで さわぐこと。", romaji: "Yoru osoku made sawagu koto.", label: "Berisik hingga larut malam" },
          { jp: "そうじを まったく しないこと。", romaji: "Souji o mattaku shinai koto.", label: "Tidak mau ikut piket" }
        ],
        answer: 0,
        quickAnswer: "Tekankan kemampuan beradaptasi, antre, menjaga kebersihan, dan mematuhi aturan hidup bersama.",
        explain: "Di Jepang, pekerja sering tinggal berdua/bertiga di apartemen perusahaan sehingga toleransi sangat menentukan kelancaran kerja.",
        optionExplains: [
          "BENAR: Membuktikan kamu siap tinggal harmonis di asrama/apato perusahaan.",
          "SALAH: Egois memicu konflik sesama rekan asrama.",
          "SALAH: Berisik malam hari sering membuat tetangga Jepang melapor ke polisi atau perusahaan.",
          "SALAH: Kebersihan bersama adalah kewajiban di apartemen Jepang."
        ]
      }
    },
    {
      id: "ms-10",
      no: 10,
      category: "pribadi",
      isBonus: false,
      isCriticalRedFlag: false,
      jp: "りょうりが できますか。",
      romaji: "Ryouri ga dekimasu ka.",
      idText: "Bisakah Anda memasak?",
      templateJp: "はい、できます。やきめしや やさいいためなど、かんたんな りょうりなら まいにち つくれます。",
      templateRomaji: "Hai, dekimasu. Yakimeshi ya yasai itame nado, kantan na ryouri nara mainichi tsukuremasu.",
      templateId: "Ya, bisa. Masakan sederhana seperti nasi goreng atau tumis sayur bisa saya buat setiap hari.",
      tips: "Jawab tegas 「はい、できます」 dan sebut 2 menu nyata. Masak sendiri di Jepang menghemat biaya makan dan memudahkan memilih bahan halal.",
      redFlag: "Menjawab 'sama sekali tidak bisa masak' membuat pewawancara ragu terhadap kemandirianmu hidup jauh dari orang tua.",
      quiz: {
        prompt: "Partikel wajib sebelum できます untuk menyatakan bisa memasak adalah...",
        options: [
          { jp: "りょうりが できます。", romaji: "Ryouri ga dekimasu.", label: "Partikel が" },
          { jp: "りょうりを できます。", romaji: "Ryouri o dekimasu.", label: "Partikel を (salah)" },
          { jp: "りょうりで できます。", romaji: "Ryouri de dekimasu.", label: "Partikel で (salah)" },
          { jp: "りょうりへ できます。", romaji: "Ryouri e dekimasu.", label: "Partikel へ (salah)" }
        ],
        answer: 0,
        quickAnswer: "Gunakan partikel が bersama kata kemampuan できます: りょうりが できます。",
        explain: "Sesuai Minna Bab 9 & 18, kata kerja potensi/kemampuan できます selalu berpasangan dengan objek bertanda が.",
        optionExplains: [
          "BENAR: Kata kemampuan できます wajib memakai partikel が.",
          "SALAH: できます bukan kata kerja aksi transitif berpartikel を.",
          "SALAH: で menandai alat atau tempat aksi, bukan objek できます.",
          "SALAH: へ hanya untuk arah perpindahan."
        ]
      }
    },
    {
      id: "ms-11",
      no: 11,
      category: "jepang",
      isBonus: false,
      isCriticalRedFlag: false,
      jp: "日本[にほん]に ついて なにを しって いますか。",
      romaji: "Nihon ni tsuite nani o shitte imasu ka.",
      idText: "Apa yang Anda ketahui tentang Jepang?",
      templateJp: "にほんは じかんを まもって、あんぜんと きりつが とても すぐれている くにだと しって います。",
      templateRomaji: "Nihon wa jikan o mamotte, anzen to kiritsu ga totemo sugurete iru kuni da to shitte imasu.",
      templateId: "Saya tahu Jepang adalah negara yang tepat waktu serta sangat unggul dalam keselamatan kerja dan kedisiplinan.",
      tips: "Sebutkan 2–3 hal positif yang relevan dengan dunia kerja: tepat waktu (じかんを まもる), bersih, aman, dan teknologi maju.",
      redFlag: "Hindari hanya menjawab hal dangkal seperti 'gajinya mahal saja' atau 'tahu anime saja'.",
      quiz: {
        prompt: "Hal tentang Jepang yang paling tepat ditonjolkan dalam wawancara kerja adalah...",
        options: [
          { jp: "じかんを きびしく まもり、まちが きれいで、ぎじゅつが すばらしいことです。", romaji: "Jikan o kibishiku mamori, machi ga kirei de, gijutsu ga subarashii koto desu.", label: "Disiplin waktu, kebersihan, dan kemajuan teknologi" },
          { jp: "なにも しりません。", romaji: "Nani mo shirimasen.", label: "Tidak tahu apa-apa tentang Jepang" },
          { jp: "ただ おかねが たかい ところだと しっています。", romaji: "Tada okane ga takai tokoro da to shitte imasu.", label: "Hanya tahu uangnya besar" },
          { jp: "にほんは いつでも やすめると ききました。", romaji: "Nihon wa itsudemo yasumeru to kikimashita.", label: "Informasi keliru" }
        ],
        answer: 0,
        quickAnswer: "Tonjolkan etos kerja positif Jepang: tepat waktu, aman, bersih, disiplin, dan teknologi maju.",
        explain: "Pewawancara melihat apakah kamu mengagumi budaya kerja yang ingin kamu pelajari selama di Jepang.",
        optionExplains: [
          "BENAR: Relevan dengan lingkungan industri Jepang dan menunjukkan minat belajar yang sehat.",
          "SALAH: Terlihat tidak melakukan persiapan sebelum melamar kerja ke Jepang.",
          "SALAH: Terlalu berfokus pada uang tanpa memahami etos kerja.",
          "SALAH: Faktanya jadwal kerja dan cuti di Jepang mengikuti aturan ketat."
        ]
      }
    },
    {
      id: "ms-12",
      no: 12,
      category: "jepang",
      isBonus: false,
      isCriticalRedFlag: false,
      jp: "にほんの たべものに ついて なにを しって いますか。",
      romaji: "Nihon no tabemono ni tsuite nani o shitte imasu ka.",
      idText: "Apa yang Anda ketahui tentang makanan Jepang?",
      templateJp: "すしや うどん、てんぷらなどを しって います。にほんへ いったら、シーフードや おいしい わしょくを たべて みたいです。",
      templateRomaji: "Sushi ya udon, tenpura nado o shitte imasu. Nihon e ittara, shiifuudo ya oishii washoku o tabete mitai desu.",
      templateId: "Saya tahu sushi, udon, tempura, dan lainnya. Jika ke Jepang nanti saya ingin mencoba makanan laut dan masakan Jepang yang halal/lezat.",
      tips: "Sebut 2–3 contoh makanan umum (すし・うどん・てんぷら・たこやき) dan tunjukkan antusiasme adaptasi makanan (termasuk memilih ikan/seafood jika muslim).",
      redFlag: "Hindari berkata 'saya tidak mau makan makanan Jepang sama sekali'.",
      quiz: {
        prompt: "Cara menjawab soal makanan Jepang yang menunjukkan sikap adaptif adalah...",
        options: [
          { jp: "すしや てんぷらを しっています。さかな りょうりを たべて みたいです。", romaji: "Sushi ya tenpura o shitte imasu. Sakana ryouri o tabete mitai desu.", label: "Menyebut contoh nyata & antusias mencoba menu yang cocok" },
          { jp: "にほんの たべものは ぜんぶ きらいです。", romaji: "Nihon no tabemono wa zenbu kirai desu.", label: "Menolak semua makanan Jepang" },
          { jp: "ラーメンだけ 1ねんじゅう たべます。", romaji: "Raamen dake ichinenjuu tabemasu.", label: "Jawaban kurang sehat/kurang realistis" },
          { jp: "インドネシアの ごはんしか たべません。", romaji: "Indoneshia no gohan shika tabemasen.", label: "Kesan sulit beradaptasi" }
        ],
        answer: 0,
        quickAnswer: "Sebut 2–3 makanan Jepang (sushi, udon, tempura) lalu nyatakan ingin mencoba masakan ikan/halal di sana.",
        explain: "Sikap terbuka mencoba makanan setempat mengurangi kekhawatiran perusahaan soal kesehatan & adaptasi.",
        optionExplains: [
          "BENAR: Menunjukkan pengetahuan dasar + sikap positif menghormati kuliner setempat.",
          "SALAH: Menolak mentah-mentah budaya makanan negara tujuan memberi kesan sulit beradaptasi.",
          "SALAH: Jawaban bercanda/tidak menjaga gizi selama kontrak kerja.",
          "SALAH: Tidak fleksibel dengan lingkungan hidup di Jepang."
        ]
      }
    },
    {
      id: "ms-13",
      no: 13,
      category: "jepang",
      isBonus: false,
      isCriticalRedFlag: false,
      jp: "にほんの のみものに ついて なにを しって いますか。",
      romaji: "Nihon no nomimono ni tsuite nani o shitte imasu ka.",
      idText: "Apa yang Anda ketahui tentang minuman Jepang?",
      templateJp: "りょくちゃや まっちゃ、むぎちゃを しって います。じどうはんばいきの あたたかい コーヒーも ゆうめいですね。",
      templateRomaji: "Ryokucha ya matcha, mugicha o shitte imasu. Jidouhanbaiki no atatakai koohii mo yuumei desu ne.",
      templateId: "Saya tahu teh hijau (ryokucha/matcha) dan mugicha. Kopi hangat dari mesin penjual otomatis juga terkenal ya.",
      tips: "Sebutkan りょくちゃ (teh hijau), まっちゃ (matcha), むぎちゃ (teh gandum musim panas), atau カルピス/ラムネ. Bagi muslim, hindari menyebut sake/bir sebagai favorit.",
      redFlag: "Jangan menjawab bingung atau mengira tidak ada minuman non-alkohol di Jepang.",
      quiz: {
        prompt: "Pilihan minuman khas Jepang yang aman & umum disebutkan di Mensetsu adalah...",
        options: [
          { jp: "おちゃ（りょくちゃ・まっちゃ）や むぎちゃ。", romaji: "Ocha (ryokucha・matcha) ya mugicha.", label: "Teh hijau Jepang & teh jelai musim panas" },
          { jp: "ガソリンと みず。", romaji: "Gasorin to mizu.", label: "Ngawur" },
          { jp: "なにも ありません。", romaji: "Nani mo arimasen.", label: "Tidak tahu apa-apa" },
          { jp: "おさけだけ まいにち のみます。", romaji: "Osake dake mainichi nomimasu.", label: "Kesan peminum berat" }
        ],
        answer: 0,
        quickAnswer: "Sebut teh hijau (りょくちゃ/まっちゃ) atau むぎちゃ yang sangat populer di tempat kerja Jepang.",
        explain: "Teh hijau dan mugicha adalah minuman sehari-hari di kantor, pabrik, dan mesin vending Jepang.",
        optionExplains: [
          "BENAR: Autentik Jepang, sopan, dan relevan dengan keseharian di tempat kerja.",
          "SALAH: Bensin bukan minuman.",
          "SALAH: Terkesan kurang wawasan tentang negara tujuan.",
          "SALAH: Mengaku minum alkohol tiap hari berisiko terhadap kedisiplinan keselamatan kerja."
        ]
      }
    },
    {
      id: "ms-14",
      no: 14,
      category: "jepang",
      isBonus: false,
      isCriticalRedFlag: false,
      jp: "にほんの ぶんかに ついて なにを しって いますか。",
      romaji: "Nihon no bunka ni tsuite nani o shitte imasu ka.",
      idText: "Apa yang Anda ketahui tentang budaya Jepang?",
      templateJp: "おじぎや あいさつの ぶんか、ごみの ぶんべつ、そして はる・なつ・あき・ふゆの しきを しって います。",
      templateRomaji: "Ojigi ya aisatsu no bunka, gomi no bunbetsu, soshite haru, natsu, aki, fuyu no shiki o shitte imasu.",
      templateId: "Saya tahu budaya membungkuk (ojigi) dan salam, pemilahan sampah (gomi bunbetsu), serta empat musim di Jepang.",
      tips: "Menyebut おじぎ (ojigi), あいさつ (salam), dan ごみの ぶんべつ (memilah sampah) memberi nilai tambah besar karena langsung terpakai di asrama & pabrik.",
      redFlag: "Hindari menjawab hal negatif atau melupakan budaya salam/etika dasar.",
      quiz: {
        prompt: "Budaya keseharian Jepang yang paling langsung memengaruhi penilaian hidup di apartemen/pabrik adalah...",
        options: [
          { jp: "あいさつ、おじぎ、そして ごみの ぶんべつを まもる ぶんか。", romaji: "Aisatsu, ojigi, soshite gomi no bunbetsu o mamoru bunka.", label: "Salam sopan, membungkuk, & pemilahan sampah" },
          { jp: "ごみを どこにでも すてる ぶんか。", romaji: "Gomi o doko ni demo suteru bunka.", label: "Kebalikan dari fakta Jepang" },
          { jp: "あいさつを しない ぶんか。", romaji: "Aisatsu o shinai bunka.", label: "Tidak memberi salam" },
          { jp: "じかんに おくれる ぶんか。", romaji: "Jikan ni okureru bunka.", label: "Terlambat" }
        ],
        answer: 0,
        quickAnswer: "Sebut budaya あいさつ (salam), おじぎ (membungkuk), dan ごみの ぶんべつ (pilah sampah).",
        explain: "Tiga budaya ini paling sering menjadi poin evaluasi kedisiplinan peserta magang/tokutei ginou di Jepang.",
        optionExplains: [
          "BENAR: Akurat dan menunjukkan kamu siap mempraktikkan etika harian Jepang.",
          "SALAH: Jepang punya aturan pemilahan sampah yang sangat ketat.",
          "SALAH: Salam (Ohayou/Otsukaresama) wajib di tempat kerja.",
          "SALAH: Ketepatan waktu adalah kunci budaya kerja Jepang."
        ]
      }
    },
    {
      id: "ms-15",
      no: 15,
      category: "jepang",
      isBonus: false,
      isCriticalRedFlag: false,
      jp: "にほんの ばしょに ついて なにを しって いますか。",
      romaji: "Nihon no basho ni tsuite nani o shitte imasu ka.",
      idText: "Tempat atau daerah apa di Jepang yang Anda ketahui?",
      templateJp: "とうきょうや おおさか、ふじさんを しって います。こんかいの かいしゃが ある あいちけんの ことも しらべました。",
      templateRomaji: "Toukyou ya Oosaka, Fujisan o shitte imasu. Konkai no kaisha ga aru Aichi-ken no koto mo shirabemashita.",
      templateId: "Saya tahu Tokyo, Osaka, dan Gunung Fuji. Saya juga sudah mencari tahu prefektur tempat perusahaan ini berada.",
      tips: "Trik jitu: sebutkan kota besar + HAFALKAN nama prefektur/kota perusahaan wawancara yang sedang kamu lamar! Pewawancara pasti terkesan.",
      redFlag: "Tidak tahu sama sekali di prefektur mana perusahaan tempatmu melamar berada.",
      quiz: {
        prompt: "Nilai tambah paling cerdas saat menjawab pertanyaan tempat terkenal Jepang (「にほんの ばしょ」) adalah...",
        options: [
          { jp: "とうきょう・ふじさんに くわえて、おうぼする かいしゃの けんや まちを いう。", romaji: "Toukyou・Fujisan ni kuwaete, oubo suru kaisha no ken ya machi o iu.", label: "Menyebut juga nama kota/prefektur perusahaan tujuan" },
          { jp: "バリとうと ジャカルタです。", romaji: "Bari-tou to Jakaruta desu.", label: "Kota di Indonesia" },
          { jp: "とうきょうしか いきません。", romaji: "Toukyou shika ikimasen.", label: "Memaksakan hanya mau ke Tokyo" },
          { jp: "にほんの まちは ひとつも しりません。", romaji: "Nihon no machi wa hitotsu mo shirimasen.", label: "Tidak tahu satu pun" }
        ],
        answer: 0,
        quickAnswer: "Sebut Tokyo/Osaka/Gunung Fuji + nama prefektur lokasi perusahaan yang mewawancaraimu.",
        explain: "Mengenal lokasi perusahaan tujuan membuktikan keseriusanmu menyiapkan wawancara.",
        optionExplains: [
          "BENAR: Menunjukkan riset serius terhadap tempat kerjamu nanti.",
          "SALAH: Bali dan Jakarta berada di Indonesia, bukan Jepang.",
          "SALAH: Terkesan membatasi lokasi penempatan kerja.",
          "SALAH: Menunjukkan kurang persiapan."
        ]
      }
    },
    {
      id: "ms-16",
      no: 16,
      category: "kerja",
      isBonus: false,
      isCriticalRedFlag: false,
      jp: "なんキロまで もてますか。",
      romaji: "Nan kiro made motemasu ka.",
      idText: "Sampai berapa kilogram Anda kuat mengangkat beban?",
      templateJp: "はい、30キロぐらいまで だいじょうぶです。こしを まもって あんぜんに もちあげることが できます。",
      templateRomaji: "Hai, sanjuu-kiro gurai made daijoubu desu. Koshi o mamotte anzen ni mochiageru koto ga dekimasu.",
      templateId: "Ya, sampai sekitar 30 kg saya kuat. Saya bisa mengangkatnya dengan aman sambil menjaga posisi pinggang.",
      tips: "Jawab tegas dan realistis sesuai kondisi fisikmu (umumnya 25–30 kg untuk pria, 15–20 kg untuk wanita) tanpa ragu.",
      redFlag: "Menjawab terlalu kecil (mis. 'hanya 3 kg') untuk bidang berat, atau asal pamer '200 kg' yang mustahil.",
      quiz: {
        prompt: "Cara menjawab soal kekuatan angkat beban (「なんキロまで もてますか」) yang bijak adalah...",
        options: [
          { jp: "25キロ〜30キロぐらい だいじょうぶです。ただしい しせいで あんぜんに はこびます。", romaji: "Nijuugo-kiro ~ sanjuu-kiro gurai daijoubu desu. Tadashii shisei de anzen ni hakobimasu.", label: "Angka realistis + memperhatikan teknik angkat aman" },
          { jp: "500キロまで もてます。", romaji: "Gohyaku-kiro made motemasu.", label: "Angka tidak masuk akal" },
          { jp: "おもい ものは ぜんぜん もてません。", romaji: "Omoi mono wa zenzen motemasen.", label: "Tidak kuat angkat barang" },
          { jp: "こしが いたいので はこびたくありません。", romaji: "Koshi ga itai node hakobitaku arimasen.", label: "Mengeluh sakit pinggang saat melamar kerja fisik" }
        ],
        answer: 0,
        quickAnswer: "Jawab angka realistis sesuai fisik (mis. 25–30 kg) disertai kesadaran keselamatan kerja.",
        explain: "Perusahaan mengecek kesiapan fisik sekaligus apakah kamu peduli teknik angkat yang tidak mencederai pinggang.",
        optionExplains: [
          "BENAR: Realistis, percaya diri, dan mengutamakan K3/keselamatan.",
          "SALAH: Jelas bohong dan tidak serius.",
          "SALAH: Berisiko gugur jika pekerjaan menuntut angkat material/kardus.",
          "SALAH: Mengaku punya keluhan fisik berat langsung memicu eliminasi medis."
        ]
      }
    },
    {
      id: "ms-17",
      no: 17,
      category: "pribadi",
      isBonus: false,
      isCriticalRedFlag: false,
      jp: "アパートで どのように せいかつしますか。せつめいして ください。",
      romaji: "Apaato de dono you ni seikatsu shimasu ka. Setsumei shite kudasai.",
      idText: "Bagaimana Anda akan menjalani kehidupan di apartemen/asrama? Tolong jelaskan.",
      templateJp: "はやね はやおきを して、へやを きれいに そうじします。ごみの ぶんべつと よるの しずかな じかんを きちんと まもります。",
      templateRomaji: "Hayane hayaoki o shite, heya o kirei ni souji shimasu. Gomi no bunbetsu to yoru no shizuka na jikan o kichinto mamorimasu.",
      templateId: "Saya tidur lebih awal dan bangun pagi, membersihkan kamar dengan rapi, serta mematuhi pemilahan sampah dan ketenangan malam hari.",
      tips: "4 kata kunci emas: (1) Bangun pagi tepat waktu, (2) Jaga kebersihan kamar/dapur, (3) Pilah sampah sesuai hari/warna kantong, (4) Jangan berisik malam hari.",
      redFlag: "Tidak peduli aturan sampah atau mengatakan sering mengadakan pesta/telepon keras-keras tengah malam.",
      quiz: {
        prompt: "4 poin utama saat menjelaskan tata cara hidup di apartemen Jepang adalah...",
        options: [
          { jp: "はやおき、そうじ、ごみの ぶんべつ、よる しずかに すること。", romaji: "Hayaoki, souji, gomi no bunbetsu, yoru shizuka ni suru koto.", label: "Bangun pagi, kebersihan, pilah sampah, tidak berisik malam" },
          { jp: "まいばん ともだちと おおごえで うたうこと。", romaji: "Maiban tomodachi to oogoe de utau koto.", label: "Bernyanyi keras tiap malam" },
          { jp: "ごみを ぜんぶ まどから なげること。", romaji: "Gomi o zenbu mado kara nageru koto.", label: "Membuang sampah sembarangan" },
          { jp: "1しゅうかんに 1かいしか おきません。", romaji: "Isshuukan ni ikkai shika okimasen.", label: "Bercanda" }
        ],
        answer: 0,
        quickAnswer: "Sebut 4 poin emas: bangun pagi, bersih-bersih, pilah sampah (ぶんべつ), dan tenang di malam hari.",
        explain: "Keluhan tetangga apartemen di Jepang paling sering dipicu suara berisik malam hari dan salah buang sampah.",
        optionExplains: [
          "BENAR: Menjawab langsung kekhawatiran terbesar perusahaan saat menempatkan pekerja di apartemen.",
          "SALAH: Suara keras malam hari melanggar ketertiban dan bisa berujung teguran polisi.",
          "SALAH: Membuang sampah sembarangan adalah pelanggaran serius di Jepang.",
          "SALAH: Tidak menjawab dengan serius."
        ]
      }
    },
    {
      id: "ms-18",
      no: 18,
      category: "komitmen",
      isBonus: false,
      isCriticalRedFlag: true,
      jp: "にほんごは どこまで べんきょうしましたか。",
      romaji: "Nihongo wa doko made benkyou shimashita ka.",
      idText: "Belajar bahasa Jepang sudah sampai bab atau level mana?",
      templateJp: "『みんなの にほんご』の だいにじゅっかまで（または だいにじゅうごかまで）べんきょうしました。これからも まいにち ふくしゅうします。",
      templateRomaji: "\"Minna no Nihongo\" no dai-nijukka made (matawa dai-nijuugoka made) benkyou shimashita. Kore kara mo mainichi fukushuu shimasu.",
      templateId: "Saya sudah belajar Minna no Nihongo sampai Bab 20 (atau Bab 25 selesai). Mulai sekarang pun saya akan mengulang setiap hari.",
      tips: "🚨 WAJIB MINIMAL BAB 20 KE ATAS (だいにじゅっか〜だいにじゅうごか)! Kasus nyata membuktikan peserta yang menjawab baru sampai di bawah Bab 20 (mis. Bab 10/15) sering langsung DIDISKUALIFIKASI karena dianggap belum siap paham instruksi kerja. Pastikan juga benar-benar menguasai materi Bab 1–25!",
      redFlag: "⛔ DISKUALIFIKASI NYATA: Menjawab di bawah Bab 20 (baru Bab 5, Bab 10, atau Bab 14) atau berbohong Bab 25 tetapi tidak paham soal dasar saat diuji!",
      quiz: {
        prompt: "🚨 WAJIB TAHU! Batas minimum jawaban aman untuk 「にほんごは どこまで べんきょうしましたか」 agar tidak gugur/diskualifikasi adalah...",
        options: [
          { jp: "すくなくとも だいにじゅっか（Bab 20）いじょう、できれば 25か（N5しゅうりょう）まで べんきょうした。", romaji: "Sukunakutomo dai-nijukka (Bab 20) ijou, dekireba 25-ka (N5 shuuryou) made benkyou shita.", label: "Minimal Bab 20 ke atas (dan menguasai materinya)" },
          { jp: "だいごか（Bab 5）まで べんきょうしました。", romaji: "Dai-goka (Bab 5) made benkyou shimashita.", label: "Baru Bab 5 (di bawah standar)" },
          { jp: "だいにじゅっかは まだです、だいじゅっか（Bab 10）だけです。", romaji: "Dai-nijukka wa mada desu, dai-jukka (Bab 10) dake desu.", label: "Baru Bab 10 (berisiko diskualifikasi!)" },
          { jp: "まだ ひらがなも おぼえて いません。", romaji: "Mada hiragana mo oboete imasen.", label: "Belum hafal Hiragana sama sekali" }
        ],
        answer: 0,
        quickAnswer: "🚨 WAJIB minimal Bab 20 (だいにじゅっか) hingga Bab 25! Di bawah Bab 20 berisiko langsung didiskualifikasi.",
        explain: "Pada kasus nyata seleksi kerja Jepang, batas minimum yang dipercaya mampu berkomunikasi dasar kerja adalah Bab 20 (bentuk kamus, ない, た, 普通形 dasar).",
        optionExplains: [
          "BENAR: Minimal Bab 20–25 sesuai standar komunikasi kerja dasar dan membuktikan kesiapan mengikuti tes lisan.",
          "SALAH (DISKUALIFIKASI): Bab 5 baru mencakup jam dan perpindahan dasar — sangat jauh dari cukup.",
          "SALAH (DISKUALIFIKASI): Di bawah Bab 20 sering langsung digugurkan pada tahap wawancara awal.",
          "SALAH (DISKUALIFIKASI): Belum bisa membaca Hiragana berarti belum siap berangkat maupun pelatihan teknis."
        ]
      }
    },
    {
      id: "ms-19",
      no: 19,
      category: "kerja",
      isBonus: false,
      isCriticalRedFlag: false,
      jp: "この しごとは たいへんですが、だいじょうぶですか。",
      romaji: "Kono shigoto wa taihen desu ga, daijoubu desu ka.",
      idText: "Pekerjaan ini berat/melelahkan, apakah Anda tidak apa-apa?",
      templateJp: "はい、だいじょうぶです！わたしは からだが じょうぶで、たいへんな しごとにも なれて いますから、いっしょうけんめい がんばります。",
      templateRomaji: "Hai, daijoubu desu! Watashi wa karada ga joubu de, taihen na shigoto ni mo narete imasu kara, isshoukenmei ganbarimasu.",
      templateId: "Ya, tidak masalah! Tubuh saya sehat dan kuat, dan saya sudah terbiasa kerja keras, jadi saya akan berusaha semaksimal mungkin.",
      tips: "Jawab langsung dengan suara lantang dan tatapan yakin: 「はい、だいじょうぶです！」 Jangan jeda ragu atau mengernyitkan dahi.",
      redFlag: "Ragu-ragu ('eeeh, chotto...') langsung menandai dirimu mudah menyerah.",
      quiz: {
        prompt: "Pewawancara: 「この しごとは たいへんですが、だいじょうぶですか。」 Sikap & jawaban terbaik adalah...",
        options: [
          { jp: "「はい、だいじょうぶです！からだも じょうぶですから、がんばります。」", romaji: "\"Hai, daijoubu desu! Karada mo joubu desu kara, ganbarimasu.\"", label: "Tegas, semangat, tanpa ragu" },
          { jp: "「うーん、ちょっと たいへんなら いやです。」", romaji: "\"Uun, chotto taihen nara iya desu.\"", label: "Ragu dan menolak kerja berat" },
          { jp: "「やすみが おおければ だいじょうぶです。」", romaji: "\"Yasumi ga ookereba daijoubu desu.\"", label: "Minta syarat libur dulu" },
          { jp: "「たぶん 1しゅうかんで かえります。」", romaji: "\"Tabun isshuukan de kaerimasu.\"", label: "Mengaku tidak betah" }
        ],
        answer: 0,
        quickAnswer: "Jawab tegas 「はい、だいじょうぶです！」 tanpa ragu dan yakinkan fisikmu siap bekerja keras.",
        explain: "Pertanyaan ini adalah uji mental; jeda ragu selama 2 detik saja bisa membuat pewawancara menilai kamu kurang siap.",
        optionExplains: [
          "BENAR: Mantap, penuh semangat, dan meyakinkan pewawancara soal daya tahan fisik.",
          "SALAH: Mengaku tidak suka kerja berat berarti langsung tidak cocok.",
          "SALAH: Terlihat mencari santai daripada kesungguhan kerja.",
          "SALAH: Berisiko kabur atau putus kontrak di minggu pertama."
        ]
      }
    },
    {
      id: "ms-20",
      no: 20,
      category: "pribadi",
      isBonus: false,
      isCriticalRedFlag: false,
      jp: "どんな スポーツが すきですか。",
      romaji: "Donna supootsu ga suki desu ka.",
      idText: "Olahraga seperti apa yang Anda sukai?",
      templateJp: "バドミントンと ランニングが すきです。たいりょくを つける ために、しゅうに 3かい はしって います。",
      templateRomaji: "Badominton to ranningu ga suki desu. Tairyoku o tsukeru tame ni, shuu ni sankai hashitte imasu.",
      templateId: "Saya suka bulu tangkis dan lari. Untuk membangun stamina, saya berlari tiga kali seminggu.",
      tips: "Pilih olahraga yang rutin kamu lakukan (lari, sepak bola, bulu tangkis, berenang) untuk membuktikan fisik bugar & terbiasa kerja tim.",
      redFlag: "Mengaku benci semua olahraga atau tidak pernah berolahraga sama sekali.",
      quiz: {
        prompt: "Mengapa olahraga tim atau lari sangat bagus disebut pada #20 (「どんな スポーツが すきですか」)?",
        options: [
          { jp: "チームワークと きそたいりょくが あることを アピールできるからです。", romaji: "Chiimuwaaku to kiso tairyoku ga aru koto o apiiru dekiru kara desu.", label: "Menunjukkan kerja sama tim & stamina fisik terjaga" },
          { jp: "スポーツを すると しごとを わすれるからです。", romaji: "Supootsu o suru to shigoto o wasureru kara desu.", label: "Alasan tidak profesional" },
          { jp: "ゲームが スポーツだと おもうからです。", romaji: "Geemu ga supootsu da to omou kara desu.", label: "Menyamakan tidur/game dengan kebugaran" },
          { jp: "まったく うんどうしません。", romaji: "Mattaku undou shimasen.", label: "Tidak pernah bergerak" }
        ],
        answer: 0,
        quickAnswer: "Sebut olahraga rutin (lari, sepak bola, bulu tangkis) untuk membuktikan stamina dan kerja sama tim.",
        explain: "Olahraga rutin membuktikan kamu mampu menjaga kebugaran selama kontrak kerja di Jepang.",
        optionExplains: [
          "BENAR: Mendukung citra kandidat sehat, aktif, dan kompak dalam tim.",
          "SALAH: Bukan alasan kerja.",
          "SALAH: Pewawancara menanyakan kebugaran fisik nyata.",
          "SALAH: Tidak membantu meyakinkan kesiapan fisik."
        ]
      }
    },
    {
      id: "ms-21",
      no: 21,
      category: "kerja",
      isBonus: false,
      isCriticalRedFlag: false,
      jp: "しごとの けいけんに ついて おしえて ください。",
      romaji: "Shigoto no keiken ni tsuite oshiete kudasai.",
      idText: "Tolong ceritakan pengalaman kerja Anda.",
      templateJp: "インドネシアで 2ねんかん こうじょうで はたらきました。きかいの そうさと けんぴんを たんとうして いました。",
      templateRomaji: "Indoneshia de ninenkan koujou de hatarakimashita. Kikai no sousa to kenpin o tantou shite imashita.",
      templateId: "Di Indonesia saya bekerja selama 2 tahun di pabrik. Saya bertugas mengoperasikan mesin dan mengecek kualitas barang.",
      tips: "Sebutkan secara urut: bidang/tempat kerja, durasi (berapa tahun/bulan), dan tugas inti. Jika belum pernah kerja (baru lulus), ceritakan PKL/magang/organisasi sekolah.",
      redFlag: "Menjelaskan pengalaman tidak cocok dengan riwayat hidup (CV / Rirekisho) atau menjelek-jelekkan bos/pabrik lama.",
      quiz: {
        prompt: "Hal yang WAJIB dihindari ketika menceritakan pengalaman kerja sebelumnya adalah...",
        options: [
          { jp: "まえの かいしゃや しゃちょうの わるぐちを いうこと。", romaji: "Mae no kaisha ya shachou no waruguchi o iu koto.", label: "Menjelek-jelekkan perusahaan atau atasan sebelumnya" },
          { jp: "はたらいた きかんと しごとの ないようを せつめいすること。", romaji: "Hataraita kikan to shigoto no naiyou o setsumei suru koto.", label: "Menjelaskan durasi & tugas" },
          { jp: "じぶんの けいけんから まなんだことを はなすこと。", romaji: "Jibun no keiken kara mananda koto o hanasu koto.", label: "Menyebut pembelajaran kerja" },
          { jp: "CVと おなじ ないようを こたえること。", romaji: "CV to onaji naiyou o kotaeru koto.", label: "Konsisten dengan CV" }
        ],
        answer: 0,
        quickAnswer: "Ceritakan tempat, lama kerja, & tugas sesuai CV. Jangan pernah menjelek-jelekkan tempat kerja lama!",
        explain: "Menjelek-jelekkan atasan sebelumnya membuat perusahaan baru takut kamu akan melakukan hal sama terhadap mereka.",
        optionExplains: [
          "BENAR (yang harus dihindari!): Memburukkan perusahaan lama selalu dianggap sinyal merah karakter.",
          "SALAH: Justru durasi & tugas itulah inti jawaban yang dicari.",
          "SALAH: Berbagi pelajaran positif justru disukai.",
          "SALAH: Konsistensi lisan dengan CV wajib dijaga."
        ]
      }
    },
    {
      id: "ms-22",
      no: 22,
      category: "kerja",
      isBonus: false,
      isCriticalRedFlag: false,
      jp: "この しごとと おなじような しごとを した ことが ありますか。",
      romaji: "Kono shigoto to onaji you na shigoto o shita koto ga arimasu ka.",
      idText: "Pernahkah melakukan pekerjaan yang sama atau mirip seperti pekerjaan ini?",
      templateJp: "いいえ、まだ ありませんが、しごとの ながれは べんきょうしました。にほんへ いったら いっしょうけんめい おぼえます。",
      templateRomaji: "Iie, mada arimasen ga, shigoto no nagare wa benkyou shimashita. Nihon e ittara isshoukenmei oboemasu.",
      templateId: "Belum pernah, tetapi saya sudah mempelajari alur kerjanya. Setelah sampai di Jepang saya akan menghafal dan mempelajarinya dengan sungguh-sungguh.",
      tips: "Jika pernah: jelaskan singkat persamaannya. Jika belum pernah: JANGAN berbohong mengaku pernah—jujur belum pernah lalu tunjukkan tekad cepat belajar.",
      redFlag: "Berbohong mengaku ahli mesin/las padahal belum pernah, lalu ketahuan saat tes praktik.",
      quiz: {
        prompt: "Jika kamu belum pernah melakukan pekerjaan serupa, respon paling jujur dan mengesankan adalah...",
        options: [
          { jp: "いいえ、まだ ありませんが、いっしょうけんめい おぼえます。", romaji: "Iie, mada arimasen ga, isshoukenmei oboemasu.", label: "Jujur belum pernah + tekad sungguh-sungguh belajar" },
          { jp: "やった ことが ないので ぜったい できません。", romaji: "Yatta koto ga nai node zettai dekimasen.", label: "Pesimis langsung menyerah" },
          { jp: "うそを ついて 10ねん けいけんが あると いう。", romaji: "Uso o tsuite juunen keiken ga aru to iu.", label: "Berbohong soal pengalaman" },
          { jp: "しりません。", romaji: "Shirimasen.", label: "Terlalu ketus" }
        ],
        answer: 0,
        quickAnswer: "Jika belum pernah, jawab jujur 「まだ ありませんが…」 lalu susul komitmen kuat 「いっしょうけんめい おぼえます」.",
        explain: "Perusahaan Jepang sangat menghargai kejujuran dan kemauan keras belajar dari nol dibandingkan klaim pengalaman palsu.",
        optionExplains: [
          "BENAR: Jujur sekaligus menunjukkan sikap pantang menyerah.",
          "SALAH: Langsung menutup kemungkinan untuk belajar hal baru.",
          "SALAH: Kebohongan cepat terbongkar saat melihat cara memegang alat.",
          "SALAH: Terkesan kurang sopan dalam wawancara formal."
        ]
      }
    },
    {
      id: "ms-23",
      no: 23,
      category: "komitmen",
      isBonus: false,
      isCriticalRedFlag: false,
      jp: "どうして にほんへ いきたいですか。",
      romaji: "Doushite Nihon e ikitai desu ka.",
      idText: "Mengapa Anda ingin pergi ke Jepang?",
      templateJp: "かぞくの ために ちょきんを したいのと、にほんの すぐれた ぎじゅつや しごとの しかたを まなびたいからです。",
      templateRomaji: "Kazoku no tame ni chokin o shitai no to, Nihon no sugureta gijutsu ya shigoto no shikata o manabitai kara desu.",
      templateId: "Karena saya ingin menabung untuk keluarga serta mempelajari teknologi unggul dan cara kerja di Jepang.",
      tips: "Seimbangkan 2 hal: motivasi keluarga/ekonomi (tanggung jawab) + motivasi belajar etos kerja/keterampilan Jepang.",
      redFlag: "Hanya menjawab 'karena gajinya besar' tanpa menyebut pembelajaran atau disiplin kerja.",
      quiz: {
        prompt: "Kombinasi alasan terbaik untuk 「どうして にほんへ いきたいですか」 adalah...",
        options: [
          { jp: "かぞくのための ちょきん ＋ にほんの ぎじゅつ・マナーを まなぶこと。", romaji: "Kazoku no tame no chokin + Nihon no gijutsu・manaa o manabu koto.", label: "Ekonomi keluarga + belajar teknik & etos kerja" },
          { jp: "おかねだけが もくてきです。", romaji: "Okane dake ga mokuteki desu.", label: "Hanya uang semata" },
          { jp: "さくらを みて まいにち あそびたいです。", romaji: "Sakura o mite mainichi asobitai desu.", label: "Hanya ingin berwisata" },
          { jp: "くにに いたくないからです。", romaji: "Kuni ni itakunai kara desu.", label: "Alasan negatif terhadap negara asal" }
        ],
        answer: 0,
        quickAnswer: "Padukan tujuan menabung untuk keluarga + keinginan belajar teknologi & kedisiplinan Jepang.",
        explain: "Kombinasi tanggung jawab keluarga dan semangat belajar dinilai lebih kokoh saat menghadapi masa berat di Jepang.",
        optionExplains: [
          "BENAR: Seimbang, dewasa, dan jelas tujuannya.",
          "SALAH: Kandidat yang hanya memikirkan uang lebih rentan pindah/kabur demi upah ilegal.",
          "SALAH: Kurang serius untuk tujuan bekerja.",
          "SALAH: Memberi kesan lari dari masalah."
        ]
      }
    },
    {
      id: "ms-24",
      no: 24,
      category: "kerja",
      isBonus: false,
      isCriticalRedFlag: false,
      jp: "この しごとに ついて しって いますか。",
      romaji: "Kono shigoto ni tsuite shitte imasu ka.",
      idText: "Apakah Anda tahu tentang pekerjaan ini?",
      templateJp: "はい、しって います。おもに [ぶひんの くみたて / かこう / けんせつ] を おこない、せいひんの ひんしつと あんぜんを まもる しごとです。",
      templateRomaji: "Hai, shitte imasu. Omo ni [buhin no kumitate / kakou / kensetsu] o okonai, seihin no hinshitsu to anzen o mamoru shigoto desu.",
      templateId: "Ya, saya tahu. Tugas utamanya meliputi [perakitan komponen / pengolahan / konstruksi] serta menjaga kualitas produk dan keselamatan kerja.",
      tips: "Pelajari job desk dari LPK sebelum masuk ruangan! Sebutkan tugas harian dan kesadaran terhadap risiko tempat kerja (panas, dingin, berdiri lama, atau teliti).",
      redFlag: "Mengira kerjanya duduk di kantor ber-AC padahal melamar pekerjaan lapangan atau pabrik.",
      quiz: {
        prompt: "Apa yang sebaiknya ditekankan saat menjawab 「この しごとに ついて しって いますか」?",
        options: [
          { jp: "おもな さぎょう ないようと、げんばの あんぜん・ひんしつの たいせつさ。", romaji: "Omo na sagyou naiyou to, genba no anzen・hinshitsu no taisetsusa.", label: "Garis besar tugas harian + kesiapan menghadapi kondisi lapangan" },
          { jp: "しごとを はじめてから おぼえれば いいです。", romaji: "Shigoto o hajimete kara oboereba ii desu.", label: "Tidak mau mencari tahu sebelum masuk ruang tes" },
          { jp: "たぶん パソコンを みるだけだと おもいます。", romaji: "Tabun pasokon o miru dake da to omoimasu.", label: "Salah memahami deskripsi kerja pabrik/lapangan" },
          { jp: "きゅうりょうしか みて いません。", romaji: "Kyuuryou shika mite imasen.", label: "Hanya melihat angka gaji di lowongan" }
        ],
        answer: 0,
        quickAnswer: "Jelaskan garis besar tugas harian, kondisi lingkungan kerja, dan pentingnya kualitas + keselamatan.",
        explain: "Membuktikan kamu melamar dengan sadar dan siap mental terhadap kondisi nyata pekerjaan.",
        optionExplains: [
          "BENAR: Tepat sasaran dan menenangkan pewawancara bahwa kamu tahu apa yang akan dihadapi.",
          "SALAH: Menunjukkan kurang persiapan menghadapi seleksi.",
          "SALAH: Salah paham besar soal lapangan kerja fisik.",
          "SALAH: Terlihat tidak peduli dengan isi pekerjaan itu sendiri."
        ]
      }
    },
    {
      id: "ms-25",
      no: 25,
      category: "jepang",
      isBonus: false,
      isCriticalRedFlag: false,
      jp: "日本[にほん]で しんぱいな ことが ありますか。",
      romaji: "Nihon de shinpai na koto ga arimasu ka.",
      idText: "Apakah ada hal yang Anda khawatirkan di Jepang?",
      templateJp: "ふゆの さむさと にほんごの はなしが すこし しんぱいですが、あたたかい ふくを じゅんびして、まいにち にほんごを べんきょうします。",
      templateRomaji: "Fuyu no samusa to Nihongo no hanashi ga sukoshi shinpai desu ga, atatakai fuku o junbi shite, mainichi Nihongo o benkyou shimasu.",
      templateId: "Saya sedikit khawatir dengan dinginnya musim dingin dan percakapan bahasa Jepang, namun saya menyiapkan pakaian hangat dan belajar bahasa Jepang setiap hari.",
      tips: "Sebut 1 kekhawatiran wajar (cuaca dingin / bahasa / makanan) lalu LANGSUNG tutup dengan solusi konkret yang sudah kamu lakukan.",
      redFlag: "Mengatakan 'sangat takut tidak betah lalu ingin pulang' tanpa solusi.",
      quiz: {
        prompt: "Rumus paling cerdas menjawab 「しぱいな ことが ありますか」 adalah...",
        options: [
          { jp: "ちいさな しんぱい（さむさ・ことば） ＋ じぶんの たいさく（べんきょう・じゅんび）。", romaji: "Chiisana shinpai (samusa・kotoba) + jibun no taisaku (benkyou・junbi).", label: "Sebut 1 hal wajar + langsung beri solusinya" },
          { jp: "かぞくに あえないので まいにち なくと おもいます。", romaji: "Kazoku ni aenai node mainichi naku to omoimasu.", label: "Mengaku tidak tahan rindu rumah" },
          { jp: "ぜんぶ こわくて どうしようも ありません。", romaji: "Zenbu kowakute doushiyou mo arimasen.", label: "Panik tanpa solusi" },
          { jp: "しんぱいは 1000こ あります。", romaji: "Shinpai wa sen-ko arimasu.", label: "Terlalu banyak keluhan" }
        ],
        answer: 0,
        quickAnswer: "Akui 1 kekhawatiran wajar (musim dingin / bahasa) lalu langsung ikuti tindakan solusimu.",
        explain: "Pola 'kekhawatiran wajar + solusi konkret' menunjukkan kedewasaan berpikir dan kesiapan mental.",
        optionExplains: [
          "BENAR: Realistis, rendah hati, sekaligus proaktif.",
          "SALAH: Terkesan sangat rapuh jika jauh dari keluarga.",
          "SALAH: Tidak menunjukkan kesiapan penyelesaian masalah.",
          "SALAH: Memberi kesan negatif dan penuh keraguan."
        ]
      }
    },
    {
      id: "ms-26",
      no: 26,
      category: "komitmen",
      isBonus: false,
      isCriticalRedFlag: true,
      jp: "にほんの どこで はたらきたいですか。",
      romaji: "Nihon no doko de hatarakitai desu ka.",
      idText: "Di daerah mana di Jepang Anda ingin bekerja?",
      templateJp: "にほんの どこでも だいじょうぶです。かいしゃが きめた ばしょで いっしょうけんめい はたらきます。",
      templateRomaji: "Nihon no doko demo daijoubu desu. Kaisha ga kimeta basho de isshoukenmei hatarakimasu.",
      templateId: "Di mana saja di Jepang tidak masalah. Saya siap bekerja sungguh-sungguh di lokasi yang ditetapkan perusahaan.",
      tips: "🚨 Trik kunci: WAJIB jawab 「どこでも だいじょうぶです」 (di mana saja siap). Jika ingin menambah nilai plus, tambahkan bahwa kamu siap mengikuti penempatan perusahaan.",
      redFlag: "⛔ RED FLAG: Memilih-milih kota tertentu (mis. 'saya hanya mau bekerja di Tokyo saja, selain itu tidak mau').",
      quiz: {
        prompt: "Jawaban paling aman untuk 「にほんの どこで はたらきたいですか」 adalah...",
        options: [
          { jp: "どこでも だいじょうぶです。かいしゃの きまりに したがいます。", romaji: "Doko demo daijoubu desu. Kaisha no kimari ni shitagaimasu.", label: "Siap ditempatkan di mana saja" },
          { jp: "とうきょうの どまんなかじゃなければ いきません。", romaji: "Toukyou no domannaka ja nakereba ikimasen.", label: "Memaksa hanya mau pusat Tokyo" },
          { jp: "さむい ところは ぜったい いやです。", romaji: "Samui tokoro wa zettai iya desu.", label: "Menolak daerah dingin" },
          { jp: "ともだちが すんでいる ところだけがいいです。", romaji: "Tomodachi ga sunde iru tokoro dake ga ii desu.", label: "Hanya mau dekat teman" }
        ],
        answer: 0,
        quickAnswer: "Jawab tegas 「どこでも だいじょうぶです」 — siap ditempatkan di daerah mana pun.",
        explain: "Lokasi pabrik/lapangan banyak berada di prefektur daerah (chihou). Kandidat yang memilih-milih kota otomatis gugur.",
        optionExplains: [
          "BENAR: Fleksibel, profesional, dan siap ditempatkan sesuai kebutuhan perusahaan.",
          "SALAH: Mayoritas industri magang berada di luar pusat Tokyo.",
          "SALAH: Membatasi area penempatan perusahaan.",
          "SALAH: Memberi kesan tidak fokus bekerja jika di luar daerah teman."
        ]
      }
    },
    {
      id: "ms-27",
      no: 27,
      category: "pribadi",
      isBonus: false,
      isCriticalRedFlag: false,
      jp: "にほんに しりあいが いますか。",
      romaji: "Nihon ni shiriai ga imasu ka.",
      idText: "Apakah ada kenalan di Jepang?",
      templateJp: "はい、おおさかに ともだちが ひとり いますが、わたしは じぶんの しごとに しゅうちゅうして、きゅうじつしか れんらくしません。",
      templateRomaji: "Hai, Oosaka ni tomodachi ga hitori imasu ga, watashi wa jibun no shigoto ni shuuchuu shite, kyuujitsu shika renraku shimasen.",
      templateId: "Ya, ada satu teman di Osaka, tetapi saya akan fokus penuh pada pekerjaan saya dan hanya menghubungi di hari libur.",
      tips: "Jawab JUJUR (jika tidak ada katakan 「いいえ、いません」). Jika ada teman/saudara, tegaskan kamu tetap fokus pada perusahaanmu dan tidak akan terpengaruh ajakan pindah/kabur.",
      redFlag: "Berbohong menyembunyikan saudara yang ternyata tercatat di dokumen, atau terlihat ingin menyusul teman ke kota lain.",
      quiz: {
        prompt: "Jika memang memiliki kenalan di Jepang, apa hal penting yang perlu kamu tambahkan setelah menjawab jujur?",
        options: [
          { jp: "じぶんの かいしゃと しごとに しゅうちゅうし、しごとちゅうは れんらくしません。", romaji: "Jibun no kaisha to shigoto ni shuuchuu shi, shigotochuu wa renraku shimasen.", label: "Menegaskan tetap fokus kerja & patuh aturan" },
          { jp: "ついたら すぐ ともだちの かいしゃへ うつりたいです。", romaji: "Tsuitara sugu tomodachi no kaisha e utsuritai desu.", label: "Ingin pindah ke tempat teman" },
          { jp: "まいばん ともだちを アパートに よびます。", romaji: "Maiban tomodachi o apaato ni yobimasu.", label: "Menginapkan orang luar tanpa izin" },
          { jp: "ひみつなので おしえません。", romaji: "Himitsu nanode oshiemasen.", label: "Menyembunyikan fakta" }
        ],
        answer: 0,
        quickAnswer: "Jawab jujur ada/tidak; bila ada, tegaskan tetap fokus kerja di perusahaanmu dan taat aturan asrama.",
        explain: "Perusahaan mewaspadai kasus pekerja terpengaruh ajakan teman di kota lain untuk kabur atau menginapkan orang tanpa izin.",
        optionExplains: [
          "BENAR: Jujur sekaligus menenangkan kekhawatiran perusahaan terhadap pengaruh luar.",
          "SALAH: Niat pindah kerja sebelum berangkat pasti menggugurkan kandidat.",
          "SALAH: Menginapkan tamu di asrama perusahaan tanpa izin melanggar kontrak.",
          "SALAH: Terlihat tidak jujur."
        ]
      }
    },
    {
      id: "ms-28",
      no: 28,
      category: "komitmen",
      isBonus: false,
      isCriticalRedFlag: false,
      jp: "じこアピールを して ください。",
      romaji: "Jiko apiiru o shite kudasai.",
      idText: "Tolong sampaikan promosi diri atau keunggulan diri Anda.",
      templateJp: "わたしの つよみは じかんを かならず まもることと、あきらめずに さいごまで やりぬく ところです。よろしく おねがいします。",
      templateRomaji: "Watashi no tsuyomi wa jikan o kanarazu mamoru koto to, akiramezu ni saigo made yarinuku tokoro desu. Yoroshiku onegaishimasu.",
      templateId: "Keunggulan saya adalah selalu menepati waktu dan tekun menyelesaikan tugas hingga tuntas tanpa menyerah. Mohon dukungannya.",
      tips: "Pilih 1–2 keunggulan paling dicari pabrik Jepang (tepat waktu, teliti, fisik kuat, jujur, cepat akrab) lalu tutup dengan tekad bekerja keras.",
      redFlag: "Menjawab terlalu singkat ('tidak tahu kelebihan saya') atau pamer berlebihan tanpa bukti sikap.",
      quiz: {
        prompt: "Nilai jual diri (「じこアピール」) yang paling kuat untuk kandidat kerja Jepang adalah...",
        options: [
          { jp: "じかんを まもり、あきらめずに さいごまで がんばる つよみを 1〜2つ 伝[つた]える。", romaji: "Jikan o mamori, akiramezu ni saigo made ganbaru tsuyomi o 1~2-tsu tsutaeru.", label: "1–2 keunggulan relevan (disiplin waktu, pantang menyerah, teliti)" },
          { jp: "なにも できないので たすけて ください。", romaji: "Nani mo dekinai node tasukete kudasai.", label: "Merendah berlebihan hingga terkesan tidak mampu" },
          { jp: "わたしが せかいで いちばん えらいです。", romaji: "Watashi ga sekai de ichiban erai desu.", label: "Sombong berlebihan" },
          { jp: "とくに ありません。", romaji: "Toku ni arimasen.", label: "Pasrah tanpa promosi diri" }
        ],
        answer: 0,
        quickAnswer: "Tonjolkan 1–2 keunggulan utama (disiplin waktu, tekun, teliti) dalam kalimat padat dan percaya diri.",
        explain: "Jiko apiiru adalah kesempatanmu membuktikan nilai tambah dibandingkan pelamar lainnya.",
        optionExplains: [
          "BENAR: Singkat, terfokus pada karakter kerja Jepang, dan mudah diingat.",
          "SALAH: Perusahaan merekrut pekerja siap latih, bukan yang pesimis.",
          "SALAH: Sikap sombong bertolak belakang dengan kerendahan hati budaya kerja Jepang.",
          "SALAH: Melewatkan panggung utama untuk meyakinkan pewawancara."
        ]
      }
    },
    {
      id: "ms-29",
      no: 29,
      category: "komitmen",
      isBonus: false,
      isCriticalRedFlag: true,
      jp: "なにか しつもんは ありますか。",
      romaji: "Nanika shitsumon wa arimasu ka.",
      idText: "Apakah ada pertanyaan (untuk kami)?",
      templateJp: "【HRD/Kumiai】ゆうきゅうきゅうかや やすみの とりかたの ルールを おしえて いただけますか。\n【Manajer/Genba】にゅうしゃまでに じゅんびすべき にほんごや、どうぐ・しごとの ながれを おしえて ください。",
      templateRomaji: "[HRD/Kumiai] Yuukyuukyuuka ya yasumi no torikata no ruuru o oshiete itadakemasu ka. / [Manajer] Nyuusha made ni junbi subeki Nihongo ya, dougu・shigoto no nagare o oshiete kudasai.",
      templateId: "[HRD/Kumiai] Bolehkah saya mengetahui aturan cuti tahunan (yuukyuu kyuuka) dan cara pengajuan liburnya? / [Manajer/Lapangan] Bahasa Jepang, alat kerja, dan alur tugas apa yang perlu saya siapkan sebelum masuk kerja?",
      tips: "🚨 WAJIB SIAPKAN 1–2 PERTANYAAN SOPAN (jangan cuma bilang 'tidak ada' jika masih ada kesempatan!). BEDAKAN LAWAN BICARA:\n• Ke HRD / Admin / Kumiai: wajar & BOLEH menanyakan hak cuti tahunan (ゆうきゅうきゅうか), aturan libur hari raya/Idulfitri, jadwal libur perusahaan, dan prosedur izin secara sopan ingin memahami aturan.\n• Ke Manajer / Kepala Lapangan (現場[げんば]): fokus tanya persiapan bahasa Jepang khusus bidang, tools/alat kerja, keselamatan, beban fisik, dan kebiasaan kerja harian di lokasi.",
      redFlag: "⛔ HINDARI diam kaku ('ないです' dengan wajah tegang) atau bertanya dengan nada menuntut ('Harus boleh libur panjang & harus gaji tinggi'). Sesuaikan topik antara HRD/Kumiai (cuti/libur/aturan) vs Manajer Lapangan (bahasa/tools/beban kerja).",
      quiz: {
        prompt: "📌 Saat ditanya 「なにか しつもんは ありますか」 (#29), cara terbaik membedakan pertanyaan ke HRD/Kumiai vs Manajer Lapangan adalah...",
        options: [
          { jp: "HRDには ゆうきゅうきゅうかや きゅうじつの ルールを ていねいに きき、げんば ちょうには にほんごや どうぐ・しごとの じゅんびを きく。", romaji: "HRD ni wa yuukyuukyuuka ya kyuujitsu no ruuru o teinei ni kiki, genba-chou ni wa Nihongo ya dougu・shigoto no junbi o kiku.", label: "HRD: cuti tahunan/libur hari raya secara sopan · Manajer: bahasa, tools, & beban kerja" },
          { jp: "げんばの しゃちょうに 「まいにち やすみを ください」と たのむ。", romaji: "Genba no shachou ni 'mainichi yasumi o kudasai' to tanomu.", label: "Menuntut libur terus dengan nada memaksa" },
          { jp: "HRDに しつもんするのは わるいので ぜんぶ がまんする。", romaji: "HRD ni shitsumon suru no wa warui node zenbu gaman suru.", label: "Takut bertanya hak libur/cuti ke HRD padahal ingin tahu aturannya" },
          { jp: "なにも かんがえて いないので、ただ だまっている。", romaji: "Nani mo kangaete inai node, tada damatte iru.", label: "Diam membisu tanpa persiapan" }
        ],
        answer: 0,
        quickAnswer: "Siapkan 1–2 pertanyaan sopan: cuti tahunan/hari raya boleh ke HRD/Kumiai; ke Manajer tanya bahasa, tools & beban kerja.",
        explain: "Pertanyaan sopan soal aturan cuti (ゆうきゅう) dan libur hari raya wajar diajukan ke HRD/Kumiai agar hak & prosedur jelas sejak awal, sedangkan Manajer lapangan paling suka ditanya soal kesiapan tools, keselamatan, beban kerja, dan bahasa Jepang.",
        optionExplains: [
          "BENAR: Menempatkan pertanyaan pada porsi orang yang tepat secara sopan — baik kepada HRD maupun Manajer Lapangan.",
          "SALAH: Nada menuntut libur merusak citra motivasi kerja.",
          "SALAH: Menanyakan aturan cuti tahunan dan libur hari raya ke HRD/Kumiai adalah hal sah dan wajar asalkan disampaikan dengan sopan.",
          "SALAH: Diam kaku kehilangan poin antusiasme dan keingintahuan kerja."
        ]
      }
    },
    {
      id: "ms-30",
      no: 30,
      category: "komitmen",
      isBonus: false,
      isCriticalRedFlag: false,
      jp: "もし ごうかくしたら どうしますか。",
      romaji: "Moshi goukaku shitara dou shimasu ka.",
      idText: "Jika dinyatakan lulus, apa yang akan Anda lakukan?",
      templateJp: "まず りょうしんに ほうこくして おれいを いいます。それから にほんごの べんきょうと たいりょくづくりを もっと がんばります。",
      templateRomaji: "Mazu ryoushin ni houkoku shite orei o iimasu. Sorekara Nihongo no benkyou to tairyokuzukuri o motto ganbarimasu.",
      templateId: "Pertama saya akan melapor dan berterima kasih kepada orang tua. Setelah itu saya akan belajar bahasa Jepang dan melatih fisik lebih giat lagi.",
      tips: "Sebutkan 3 aksi nyata setelah lulus: (1) Lapor & terima kasih ke orang tua, (2) Tingkatkan belajar bahasa Jepang menjelang berangkat, (3) Jaga kesehatan & kebugaran tubuh.",
      redFlag: "Menjawab 'langsung pesta pora dan berhenti belajar bahasa Jepang karena sudah lulus'.",
      quiz: {
        prompt: "3 langkah terbaik setelah lulus wawancara (「もし ごうかくしたら」) adalah...",
        options: [
          { jp: "りょうしんへ ほうこく ＋ にほんごの さらなる べんきょう ＋ けんこう・たいりょく かんり。", romaji: "Ryoushin e houkoku + Nihongo no saranaru benkyou + kenkou・tairyoku kanri.", label: "Lapor orang tua, perkuat bahasa Jepang, jaga kesehatan" },
          { jp: "べんきょうを ぜんぶ やめて ねます。", romaji: "Benkyou o zenbu yamete nemasu.", label: "Berhenti belajar setelah lulus" },
          { jp: "パスポートを つくりません。", romaji: "Pasupooto o tsukurimasen.", label: "Tidak mengurus dokumen" },
          { jp: "あそびほうだいです。", romaji: "Asobihoudai desu.", label: "Hanya bersenang-senang" }
        ],
        answer: 0,
        quickAnswer: "Sebut 3 langkah: lapor orang tua, lebih giat belajar bahasa Jepang, dan menjaga kondisi fisik/kesehatan.",
        explain: "Jeda waktu antara lulus hingga terbang masih beberapa bulan sehingga belajar bahasa & menjaga fisik sangat krusial.",
        optionExplains: [
          "BENAR: Menunjukkan rasa syukur, kedisiplinan lanjutan, dan tanggung jawab hingga hari keberangkatan.",
          "SALAH: Banyak kandidat batal berangkat jika kemampuan bahasanya menurun saat pra-keberangkatan.",
          "SALAH: Menghambat administrasi visa.",
          "SALAH: Kurang bertanggung jawab terhadap persiapan keberangkatan."
        ]
      }
    },
    {
      id: "ms-31",
      no: 31,
      category: "pribadi",
      isBonus: true,
      isCriticalRedFlag: false,
      jp: "じこしょうかいを おねがいします。",
      romaji: "Jikoshoukai o onegaishimasu.",
      idText: "Tolong perkenalkan diri Anda (Jikoshoukai).",
      templateJp: "はじめまして。わたしの なまえは [なまえ] です。インドネシアの [しゅっしん] から きました。22さいです。しゅみは うんどうです。どうぞ よろしく おねがいします。",
      templateRomaji: "Hajimemashite. Watashi no namae wa [Nama] desu. Indoneshia no [Asal] kara kimashita. Nijuu-ni-sai desu. Shumi wa undou desu. Douzo yoroshiku onegaishimasu.",
      templateId: "Perkenalkan. Nama saya [Nama]. Saya datang dari [Asal], Indonesia. Usia 22 tahun. Hobi saya olahraga. Mohon bimbingannya.",
      tips: "Gunakan urutan baku ~30 detik dengan suara lantang & senyum sopan: Hajimemashite → Nama → Asal kota → Usia → Hobi/pengalaman singkat → 'Douzo yoroshiku onegaishimasu' sambil membungkuk (ojigi) 30–45 derajat.",
      redFlag: "Suara pelan/gumam, lupa ojigi, atau menghafal terlalu cepat seperti robot tanpa kontak mata.",
      quiz: {
        prompt: "Urutan standar Jikoshoukai yang rapi dalam wawancara Jepang ditutup dengan frasa dan sikap...",
        options: [
          { jp: "「どうぞ よろしく おねがいします」と いって、ていねいに おじぎをする。", romaji: "\"Douzo yoroshiku onegaishimasu\" to itte, teinei ni ojigi o suru.", label: "Douzo yoroshiku onegaishimasu + membungkuk sopan" },
          { jp: "「バイバイ」と いって てを ふる。", romaji: "\"Baibai\" to itte te o furu.", label: "Melambaikan tangan santai" },
          { jp: "「さようなら」で おわる。", romaji: "\"Sayounara\" de owaru.", label: "Mengucapkan selamat tinggal" },
          { jp: "なにも いわず すわる。", romaji: "Nani mo iwazu suwaru.", label: "Duduk tanpa penutup" }
        ],
        answer: 0,
        quickAnswer: "Struktur Jikoshoukai: Hajimemashite → Nama/Asal/Usia/Hobi singkat → どうぞ よろしく おねがいします + ojigi.",
        explain: "30 detik pertama Jikoshoukai membentuk kesan pertama (dai-ichi inshou) terkuat di hadapan pewawancara Jepang.",
        optionExplains: [
          "BENAR: Etika penutup perkenalan paling baku dan sopan.",
          "SALAH: Terlalu kasual dan tidak sopan untuk wawancara resmi.",
          "SALAH: Sayounara bukan penutup perkenalan.",
          "SALAH: Mengabaikan etika salam."
        ]
      }
    },
    {
      id: "ms-32",
      no: 32,
      category: "pribadi",
      isBonus: true,
      isCriticalRedFlag: false,
      jp: "あなたの ちょうしょと たんしょは なんですか。",
      romaji: "Anata no chousho to tansho wa nan desu ka.",
      idText: "Apa kelebihan dan kekurangan Anda?",
      templateJp: "ちょうしょは まじめで じかんを まもる ところです。たんしょは ときどき きんちょうしやすい ところですが、メモを とって じゅんびする ように して います。",
      templateRomaji: "Chousho wa majime de jikan o mamoru tokoro desu. Tansho wa tokidoki kinchou shiyasui tokoro desu ga, memo o totte junbi suru you ni shite imasu.",
      templateId: "Kelebihan saya adalah tekun dan menepati waktu. Kekurangan saya terkadang mudah gugup, tetapi saya menyiasatinya dengan mencatat memo dan bersiap lebih awal.",
      tips: "Kelebihan: pilih yang mendukung kerja. Kekurangan: JANGAN sebut sifat fatal (pemalas, pemarah, sering telat). Sebut kekurangan ringan (gugup / agak pelupa) lalu langsung sertakan cara mengatasinya!",
      redFlag: "Menyebut kekurangan fatal seperti 'saya malas, gampang emosi, dan suka terlambat'.",
      quiz: {
        prompt: "Saat ditanya kekurangan diri (「たんしょは なんですか」), contoh jawaban paling aman adalah...",
        options: [
          { jp: "すこし わすれやすい ところがありますが、いつも メモ帳[ちょう]に かいて かくにんします。", romaji: "Sukoshi wasureyasui tokoro ga arimasu ga, itsumo memochou ni kaite kakunin shimasu.", label: "Kekurangan ringan + kebiasaan mencatat memo sebagai solusi" },
          { jp: "よく ちこくして、おこりやすいです。", romaji: "Yoku chikoku shite, okoriyasui desu.", label: "Mengaku sering telat & pemarah" },
          { jp: "あさ おきられません。", romaji: "Asa okiraremasen.", label: "Mengaku tidak bisa bangun pagi" },
          { jp: "うそを つくことが おおいです。", romaji: "Uso o tsuku koto ga ooi desu.", label: "Kekurangan integritas fatal" }
        ],
        answer: 0,
        quickAnswer: "Jangan sebut sifat fatal (telat/malas/pemarah); sebut kekurangan ringan lalu tutup dengan cara mengatasinya.",
        explain: "Pewawancara melihat kesadaran diri dan upayamu memperbaiki kelemahan melalui tindakan nyata (seperti mencatat di memo).",
        optionExplains: [
          "BENAR: Jujur sekaligus membalik kelemahan menjadi kebiasaan kerja teliti (mencatat memo).",
          "SALAH: Telat dan pemarah adalah sifat yang dihindari di lingkungan pabrik/tim.",
          "SALAH: Sulit bangun pagi berisiko keterlambatan shift kerja.",
          "SALAH: Ketidakjujuran merusak seluruh kepercayaan wawancara."
        ]
      }
    },
    {
      id: "ms-33",
      no: 33,
      category: "pribadi",
      isBonus: true,
      isCriticalRedFlag: false,
      jp: "おさけや たばこは すいますか。",
      romaji: "O-sake ya tabako wa suimasu ka.",
      idText: "Apakah Anda minum alkohol atau merokok?",
      templateJp: "いいえ、おさけは のみませんし、たばこも すいません。",
      templateRomaji: "Iie, o-sake wa nomimasen shi, tabako mo suimasen.",
      templateId: "Tidak, saya tidak minum alkohol dan tidak merokok juga.",
      tips: "Jawab jujur & jelas. Bagi yang tidak minum dan tidak merokok, gunakan pola ~し ~し agar rapi. Jika merokok, sampaikan jujur hanya di area merokok khusus (kitsuenjo) di waktu istirahat saja.",
      redFlag: "Mengaku minum alkohol tiap malam atau merokok sembarangan di dalam ruangan/asrama tanpa izin.",
      quiz: {
        prompt: "Kalimat paling rapi & sopan untuk menjawab tidak minum alkohol dan tidak merokok adalah...",
        options: [
          { jp: "いいえ、おさけは のみませんし、たばこも すいません。", romaji: "Iie, o-sake wa nomimasen shi, tabako mo suimasen.", label: "Jelas, santun, membedakan のみます & すいます" },
          { jp: "いいえ、おさけを すいません。", romaji: "Iie, o-sake o suimasen.", label: "Salah kata kerja (alkohol tidak 'dihisap')" },
          { jp: "へやの なかで いつも たばこを すいます。", romaji: "Heya no naka de itsumo tabako o suimasu.", label: "Merokok di dalam kamar asrama" },
          { jp: "しごとの まえに おさけを のみます。", romaji: "Shigoto no mae ni o-sake o nomimasu.", label: "Minum alkohol sebelum bekerja" }
        ],
        answer: 0,
        quickAnswer: "Pasangkan kata kerja dengan benar: おさけ → のみます, たばこ → すいます.",
        explain: "Pewawancara mengecek kesehatan, kepatuhan aturan larangan merokok di pabrik/asrama, sekaligus ketepatan tata bahasa.",
        optionExplains: [
          "BENAR: Kata kerja tepat (のみません untuk alkohol, すいません untuk rokok) dan rapi.",
          "SALAH: Rokok memakai すいます, sedangkan alkohol memakai のみます.",
          "SALAH: Merokok di kamar apartemen Jepang melanggar kontrak dan memicu alarm asap.",
          "SALAH: Bekerja dalam pengaruh alkohol adalah pelanggaran keselamatan kerja berat."
        ]
      }
    }
  ]
};
