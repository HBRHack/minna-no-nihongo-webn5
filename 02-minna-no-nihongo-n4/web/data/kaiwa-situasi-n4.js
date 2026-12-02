/* 10 SITUASI NYATA LEVEL N4 DI LUAR MINNA NO NIHONGO + 30 SOAL KUIS PEMAHAMAN */
window.MNN_N4_KAIWA_SITUASI = [
  {
    id: "sit-01",
    no: 1,
    category: "Klinik & Apotek",
    title: "病院[びょういん]と 薬局[やっきょく] — Klinik & Tebus Resep",
    scene: "Rudi memeriksakan demam dan sakit tenggorokan ke klinik di Jepang menggunakan ～んです dan ～てしまいました, lalu menebus resep di apotek.",
    grammarFocus: "～んです · ～てしまいました · ～たばかり · ～ておく",
    roles: [
      { id: "isha", name: "医者[いしゃ]・薬剤師[やくざいし]", label: "Dokter / Apoteker · Wanita (Tenang)", gender: "female", avatar: "👩‍⚕️", tempo: "tenang" },
      { id: "rudi", name: "ルディ", label: "Rudi · Pasien", gender: "male", avatar: "😷", tempo: "normal" }
    ],
    intro: { speaker: "ナレーター (Situasi N4 #1)", gender: "female", tempo: "tenang", jp: "状況[じょうきょう]1、病院[びょういん]と 薬局[やっきょく]。症状[しょうじょう]の 説明[せつめい]と 薬[くすり]の 飲[の]み方[かた]を 聞[き]きましょう。", tts: "じょうきょういち、びょういんと やっきょく。しょうじょうの せつめいと くすりの のみかたを ききましょう。", romaji: "Joukyou 1, Byouin to Yakkyoku. Shoujou no setsumei to kusuri no nomikata o kikimashou.", id: "Situasi 1: Klinik & Apotek. Simak cara menjelaskan gejala dan aturan minum obat." },
    lines: [
      { speakerId: "isha", speaker: "医者[いしゃ]", gender: "female", jp: "今日[きょう]は どう なさいましたか。", tts: "きょうは どう なさいましたか。", romaji: "Kyou wa dou nasaimashita ka.", id: "Hari ini ada keluhan apa?", note: "なさいましたか = bentuk hormat dari しましたか (Bab 49)." },
      { speakerId: "rudi", speaker: "ルディ", gender: "male", jp: "きのうから 熱[ねつ]が 出[で]て、のども 痛[いた]くなったんです。", tts: "きのうから ねつが でて、のども いたくなったんです。", romaji: "Kinou kara netsu ga dete, nodo mo itaku natta n desu.", id: "Sejak kemarin saya demam dan tenggorokan juga jadi sakit.", note: "～んです untuk menjelaskan situasi penyebab kedatangan (Bab 26)." },
      { speakerId: "isha", speaker: "医者[いしゃ]", gender: "female", jp: "そうですか。何[なに]か アレルギーの 薬[くすり]は ありますか。", tts: "そうですか。なにか アレルギーの くすりは ありますか。", romaji: "Sou desu ka. Nanika arerugii no kusuri wa arimasu ka.", id: "Begitu ya. Apakah ada alergi terhadap obat tertentu?" },
      { speakerId: "rudi", speaker: "ルディ", gender: "male", jp: "いえ、ありませんが、さっき お昼[ひる]ごはんを 抜[ぬ]いて しまいました。", tts: "いえ、ありませんが、さっき おひるごはんを ぬいて しまいました。", romaji: "Ie, arimasen ga, sakki ohirugohan o nuite shimaimashita.", id: "Tidak ada, tapi barusan saya melewatkan makan siang.", note: "～てしまいました menandakan penyesalan/tidak sengaja terlewat (Bab 29)." },
      { speakerId: "isha", speaker: "医者[いしゃ]", gender: "female", jp: "じゃあ、処方箋[しょほうせん]を 出[だ]して おきますね。薬局[やっきょく]で もらって ください。", tts: "じゃあ、しょほうせんを だして おきますね。やっきょくで もらって ください。", romaji: "Jaa, shohousen o dashite okimasu ne. Yakkyoku de moratte kudasai.", id: "Kalau begitu, saya siapkan resepnya ya. Silakan tebus di apotek.", note: "～ておきます = menyiapkan lebih dulu (Bab 30)." },
      { speakerId: "isha", speaker: "薬剤師[やくざいし]", gender: "female", jp: "この 薬[くすり]は 毎食後[まいしょくご]に 飲[の]んで ください。眠[ねむ]く なる ことが あるので、運転[うんてん]は しないで ください。", tts: "この くすりは まいしょくごに のんで ください。ねむく なる ことが あるので、うんてんは しないで ください。", romaji: "Kono kusuri wa maishokugo ni nonde kudasai. Nemuku naru koto ga aru node, unten wa shinaide kudasai.", id: "Obat ini diminum setiap habis makan ya. Karena bisa membuat mengantuk, jangan menyetir." },
      { speakerId: "rudi", speaker: "ルディ", gender: "male", jp: "わかりました。ありがとう ございます。", tts: "わかりました。ありがとう ございます。", romaji: "Wakarimashita. Arigatou gozaimasu.", id: "Baik, saya mengerti. Terima kasih." }
    ],
    outro: { speaker: "ナレーター", gender: "female", tempo: "tenang", jp: "症状[しょうじょう]を 「～んです」で 伝[つた]えると とても 自然[しぜん]です。", tts: "しょうじょうを んです で つたえると とても しぜんです。", romaji: "Shoujou o '-n desu' de tsutaeru to totemo shizen desu.", id: "Menjelaskan gejala sakit memakai '~n desu' sangat natural." },
    tips: ["処方箋 (しょほうせん) di Jepang berlaku 4 hari sejak dikeluarkan klinik.", "Jika tidak mengerti jenis obat, cek catatan alkohol/gelatin ke 薬剤師 (apoteker)."],
    quiz: [
      {
        id: "sit01_q1",
        prompt: "医者[いしゃ]が 「どう なさいましたか」と 聞[き]いた とき、ルディさんが 「～んです」を 使[つか]った 理由[りゆう]は どれですか。",
        promptRomaji: "Mengapa Rudi memakai ～んです saat menjawab dokter?",
        sub: "Fungsi utama ～んです pada Bab 26.",
        options: [
          { jp: "症状[しょうじょう]や 事情[じじょう]を 説明[せつめい]する ため", romaji: "shoujou ya jijou o setsumei suru tame" },
          { jp: "医者[いしゃ]に 命令[めいれい]する ため", romaji: "isha ni meirei suru tame" },
          { jp: "自分[じぶん]の 能力[のうりょく]を 自慢[じまん]する ため", romaji: "jibun no nouryoku o jiman suru tame" },
          { jp: "うわさを 伝[つた]える ため", romaji: "uwasa o tsutaeru tame" }
        ],
        answer: 0,
        quickAnswer: "～んです (Bab 26) dipakai untuk menjelaskan keadaan/alasan sakit kepada lawan bicara.",
        explain: "Kalimat 「のども痛くなったんです」 menjelaskan kondisi yang melatarbelakangi kedatangan Rudi ke klinik.",
        optionExplains: [
          "Benar: ～んです menjelaskan alasan atau kondisi yang terlihat/dialami.",
          "Salah: dokter tidak diperintah; bentuk perintah memakai 命令形.",
          "Salah: kata kerja potensial/memuji tidak dibentuk dengan 痛くなったんです.",
          "Salah: kabar angin memakai ～そうです (Bab 47), bukan ～んです."
        ]
      },
      {
        id: "sit01_q2",
        prompt: "薬剤師[やくざいし]の 注意[ちゅうい]として 正[ただ]しいのは どれですか。",
        promptRomaji: "Peringatan manakah yang disampaikan apoteker?",
        sub: "Perhatikan larangan ～ないで dan jadwal minum obat.",
        options: [
          { jp: "食前[しょくぜん]に 飲[の]んで、車[くるま]を 運転[うんてん]する こと", romaji: "shokuzen ni nonde, kuruma o unten suru koto" },
          { jp: "毎食後[まいしょくご]に 飲[の]み、運転[うんてん]は しない こと", romaji: "maishokugo ni nomi, unten wa shinai koto" },
          { jp: "熱[ねつ]が ある ときだけ 飲[の]む こと", romaji: "netsu ga aru toki dake nomu koto" },
          { jp: "お湯[ゆ]で 飲[の]んでは いけない こと", romaji: "oyu de nonde wa ikenai koto" }
        ],
        answer: 1,
        quickAnswer: "Apoteker berpesan minum 毎食後 (setelah makan) dan 運転はしないでください (jangan menyetir).",
        explain: "Pada dialog, obat diminum setiap sesudah makan dan menyebabkan kantuk sehingga dilarang menyetir.",
        optionExplains: [
          "Salah: 毎食後 berarti sesudah makan, bukan sebelum makan, dan menyetir dilarang.",
          "Benar: sesuai kalimat 「毎食後に飲んでください。運転はしないでください。」.",
          "Salah: tidak disebut hanya saat demam (tonpuku).",
          "Salah: tidak ada larangan air hangat dalam dialog."
        ]
      },
      {
        id: "sit01_q3",
        prompt: "「処方箋[しょほうせん]を 出[だ]して おきます」の 「～て おきます」の 意味[いみ]は どれですか。",
        promptRomaji: "Apa makna ～ておきます pada kalimat dokter tersebut?",
        sub: "Pola persiapan Bab 30.",
        options: [
          { jp: "失敗[しっぱい]して 後悔[こうかい]している", romaji: "shippai shite koukai shite iru" },
          { jp: "薬局[やっきょく]へ 行[い]く 前[まえ]に 準備[じゅんび]する", romaji: "yakkyoku e iku mae ni junbi suru" },
          { jp: "誰[だれ]かに 無理[むり]やり 出[だ]される", romaji: "dareka ni muriyari dasareru" },
          { jp: "ためしに 一度[いちど] やって みる", romaji: "tameshi ni ichido yatte miru" }
        ],
        answer: 1,
        quickAnswer: "～ておきます (Bab 30) berarti menyiapkan sesuatu terlebih dahulu sebelum langkah berikutnya.",
        explain: "Dokter menyiapkan surat resep agar Rudi siap menebusnya di apotek nanti.",
        optionExplains: [
          "Salah: penyesalan memakai ～てしまいます (Bab 29).",
          "Benar: kata kerja transitif + ておきます menyatakan aksi persiapan.",
          "Salah: dipaksa memakai kalimat pasif/kausatif-pasif.",
          "Salah: mencoba melakukan sesuatu memakai ～てみます (Bab 40)."
        ]
      }
    ]
  },
  {
    id: "sit-02",
    no: 2,
    category: "Bank & Balai Kota",
    title: "市役所[しやくしょ]で 転入届[てんにゅうとどけ] — Lapor Alamat di Balai Kota",
    scene: "Tama baru pindah kota dan melapor 転入届 di balai kota sambil meminta bantuan mengisi formulir.",
    grammarFocus: "～ていただけませんか · ～かどうか · ～ために",
    roles: [
      { id: "shokuin", name: "職員[しょくいん]", label: "Petugas Balai Kota · Pria", gender: "male", avatar: "👔", tempo: "tenang" },
      { id: "tama", name: "タマ", label: "Tama · Warga Baru", gender: "male", avatar: "🪪", tempo: "normal" }
    ],
    intro: { speaker: "ナレーター (Situasi N4 #2)", gender: "female", tempo: "tenang", jp: "状況[じょうきょう]2、市役所[しやくしょ]。住所[じゅうしょ]登録[とうろく]と 丁寧[ていねい]な お願[ねが]いを 聞[き]きましょう。", tts: "じょうきょうに、しやくしょ。じゅうしょ とうろくと ていねいな おねがいを ききましょう。", romaji: "Joukyou 2, Shiyakusho. Juusho touroku to teinei na onegai o kikimashou.", id: "Situasi 2: Balai Kota. Simak cara mendaftarkan domisili dan meminta bantuan dengan sopan." },
    lines: [
      { speakerId: "tama", speaker: "タマ", gender: "male", jp: "すみません。先週[せんしゅう] 引っ越[ひっこ]して きたんですが、何[なに]を 出[だ]せば いいですか。", tts: "すみません。せんしゅう ひっこして きたんですが、なにを だせば いいですか。", romaji: "Sumimasen. Senshuu hikkoshite kita n desu ga, nani o daseba ii desu ka.", id: "Permisi. Minggu lalu saya pindah kemari, dokumen apa yang harus diserahkan?", note: "～ばいいですか (Bab 35) = sebaiknya melakukan apa?" },
      { speakerId: "shokuin", speaker: "職員[しょくいん]", gender: "male", jp: "在留[ざいりゅう]カードと 転出[てんしゅつ]証明書[しょうめいしょ]を お持[も]ちに なりましたか。", tts: "ざいりゅうカードと てんしゅつしょうめいしょを おもちに なりましたか。", romaji: "Zairyuu kaado to tenshutsu shoumeisho o omochi ni narimashita ka.", id: "Apakah Anda membawa Residence Card dan surat pindah keluar?" },
      { speakerId: "tama", speaker: "タマ", gender: "male", jp: "はい、こちらです。あのう、漢字[かんじ]が 読[よ]めるか どうか 不安[ふあん]なので、見本[みほん]を 見[み]せて いただけませんか。", tts: "はい、こちらです。あのう、かんじが よめるか どうか ふあんなので、みほんを みせて いただけませんか。", romaji: "Hai, kochira desu. Anou, kanji ga yomeru ka dou ka fuan na node, mihon o misete itadakemasen ka.", id: "Ya, ini dia. Anu, karena ragu apakah bisa baca kanjinya atau tidak, bisakah tolong perlihatkan contoh isiannya?", note: "～かどうか (Bab 40) + ～ていただけませんか (Bab 48/sopan)." },
      { speakerId: "shokuin", speaker: "職員[しょくいん]", gender: "male", jp: "ええ、もちろんです。こちらが 英語[えいご]の 案内[あんない]です。番号[ばんごう]札[ふだ]を 取[と]って、お待[ま]ち ください。", tts: "ええ、もちろんです。こちらが えいごの あんないです。ばんごうふだを とって、おまち ください。", romaji: "Ee, mochiron desu. Kochira ga eigo no annai desu. Bangoufuda o totte, omachi kudasai.", id: "Ya, tentu. Ini panduan bahasa Inggrisnya. Silakan ambil nomor antrean dan tunggu ya." },
      { speakerId: "tama", speaker: "タマ", gender: "male", jp: "住民[じゅうみん]票[ひょう]も 銀行[ぎんこう]の 口座[こうざ]を 作[つく]る ために 1通[いっつう] お願[ねが]いします。", tts: "じゅうみんひょうも ぎんこうの こうざを つくる ために いっつう おねがいします。", romaji: "Juuminhyou mo ginkou no kouza o tsukuru tame ni ittsuu onegaishimasu.", id: "Saya juga minta 1 lembar surat domisili (Juuminhyou) untuk membuat rekening bank.", note: "V-kamus + ために menyatakan tujuan jelas (Bab 42)." },
      { speakerId: "shokuin", speaker: "職員[しょくいん]", gender: "male", jp: "承知[しょうち]いたしました。20分[ぷん]ほど かかりますので、呼ば[よ]れましたら カウンターへ お越[こ]し ください。", tts: "しょうち いたしました。にじゅっぷんほど かかりますので、よばれましたら カウンターへ おこし ください。", romaji: "Shouchi itashimashita. Nijuppun hodo kakarimasu node, yobaremashitara kauntaa e okoshi kudasai.", id: "Baik, dimengerti. Karena memakan waktu sekitar 20 menit, silakan datang ke loket begitu nama Anda dipanggil." }
    ],
    outro: { speaker: "ナレーター", gender: "female", tempo: "tenang", jp: "「～て いただけませんか」を 使[つか]うと、窓口[まどぐち]で とても 丁寧[ていねい]に お願[ねが]いできます。", tts: "て いただけませんか を つかうと、まどぐちで とても ていねいに おねがい できます。", romaji: "'~te itadakemasen ka' o tsukau to, madoguchi de totemo teinei ni onegai dekimasu.", id: "Memakai '~te itadakemasen ka' membuat permintaan di loket terdengar sangat sopan." },
    tips: ["転入届 wajib dilaporkan maksimal 14 hari sejak menempati alamat baru.", "住民票 biaya sekitar ¥300 dan sering diminta bank serta HR perusahaan."],
    quiz: [
      {
        id: "sit02_q1",
        prompt: "タマさんが 市役所[しやくしょ]へ 来[き]た 目的[もくてき]と 希望[きぼう]に 合[あ]うのは どれですか。",
        promptRomaji: "Apa tujuan dan permintaan Tama di balai kota?",
        sub: "Cek awal dan akhir dialog.",
        options: [
          { jp: "転入[てんにゅう]の 手続[てつづ]きと 住民[じゅうみん]票[ひょう]の 発行[はっこう]", romaji: "tennyuu no tetsuzuki to juuminhyou no hakkou" },
          { jp: "銀行[ぎんこう]で お金[かね]を 借[か]りる こと", romaji: "ginkou de okane o kariru koto" },
          { jp: "漢字[かんじ]の テストを 受[う]ける こと", romaji: "kanji no tesuto o ukeru koto" },
          { jp: "パスポートを 新[あたら]しく 買[か]う こと", romaji: "pasupooto o atarashiku kau koto" }
        ],
        answer: 0,
        quickAnswer: "Tama mengurus pindah masuk (転入) dan meminta 1 lembar 住民票 untuk buka rekening bank.",
        explain: "Ia menanyakan dokumen yang harus diserahkan setelah pindah lalu meminta 1 lembar 住民票.",
        optionExplains: [
          "Benar: Tama menyerahkan dokumen pindah dan meminta 住民票.",
          "Salah: ia hanya butuh surat domisili untuk nanti buka rekening di bank, bukan meminjam uang di balai kota.",
          "Salah: ia cuma meminta contoh formulir karena khawatir kanji.",
          "Salah: tidak ada urusan membeli paspor."
        ]
      },
      {
        id: "sit02_q2",
        prompt: "「見本[みほん]を 見[み]せて いただけませんか」と 同[おな]じくらい 丁寧[ていねい]な 頼[たの]み方[かた]は どれですか。",
        promptRomaji: "Mana ungkapan meminta tolong yang sopan ke petugas loket?",
        sub: "Pola sopan Bab 41/48.",
        options: [
          { jp: "見本[みほん]を 見[み]せろ。", romaji: "Mihon o misero." },
          { jp: "見本[みほん]を 見[み]せて くれない？", romaji: "Mihon o misete kurenai?" },
          { jp: "見本[みほん]を 見[み]せて くださいますか。", romaji: "Mihon o misete kudasaimasu ka." },
          { jp: "見本[みほん]を 見[み]るな。", romaji: "Mihon o miru na." }
        ],
        answer: 2,
        quickAnswer: "～てくださいますか / ～ていただけませんか sama-sama sopan kepada petugas.",
        explain: "見せてくださいますか memakai bentuk hormat くださいます (Bab 41).",
        optionExplains: [
          "Salah: 見せろ adalah perintah kasar (命令形).",
          "Salah: ～てくれない？ adalah gaya kasual ke teman dekat.",
          "Benar: ～てくださいますか adalah permintaan sopan yang tepat.",
          "Salah: 見るな berarti larangan kasar 'jangan lihat'."
        ]
      },
      {
        id: "sit02_q3",
        prompt: "タマさんが 「住民[じゅうみん]票[ひょう]」が 必要[ひつよう]な 理由[りゆう]は 何[なん]ですか。",
        promptRomaji: "Mengapa Tama membutuhkan Juuminhyou?",
        sub: "Perhatikan klausa sebelum 「ために」.",
        options: [
          { jp: "銀行[ぎんこう]の 口座[こうざ]を 作[つく]る ため", romaji: "ginkou no kouza o tsukuru tame" },
          { jp: "英語[えいご]を 勉強[べんきょう]する ため", romaji: "eigo o benkyou suru tame" },
          { jp: "電車[でんしゃ]に 乗[の]る ため", romaji: "densha ni noru tame" },
          { jp: "前[まえ]の 市[し]へ 戻[もど]る ため", romaji: "mae no shi e modoru tame" }
        ],
        answer: 0,
        quickAnswer: "「銀行の口座を作るために」= demi membuat rekening bank.",
        explain: "Tama menyebutkan secara langsung tujuannya adalah membuat rekening bank.",
        optionExplains: [
          "Benar: tertulis 「銀行の口座を作るために1通お願いします」.",
          "Salah: panduan bahasa Inggris hanya diberi petugas agar mudah mengisi form.",
          "Salah: surat domisili bukan untuk naik kereta.",
          "Salah: ia justru baru pindah ke kota ini."
        ]
      }
    ]
  },
  {
    id: "sit-03",
    no: 3,
    category: "Apartemen & Kurir",
    title: "部屋[へや]の トラブルと 再配達[さいはいたつ] — Lapor Kerusakan & Paket",
    scene: "Sinta menelepon perusahaan pengelola apartemen karena keran bocor, lalu membahas pengiriman ulang paket.",
    grammarFocus: "自動詞 + ています · ～てほしいんですが · ～やすい",
    roles: [
      { id: "shinta", name: "シンタ", label: "Sinta · Penghuni", gender: "female", avatar: "👩", tempo: "normal" },
      { id: "kanri", name: "管理[かんり]会社[がいしゃ]", label: "Staf Pengelola · Pria", gender: "male", avatar: "🛠️", tempo: "normal" }
    ],
    intro: { speaker: "ナレーター (Situasi N4 #3)", gender: "female", tempo: "tenang", jp: "状況[じょうきょう]3、アパートの 修理[しゅうり] 依頼[いらい]。故障[こしょう]の 伝[つた]え方[かた]を 聞[き]きましょう。", tts: "じょうきょうさん、アパートの しゅうり いらい。こしょうの つたえかたを ききましょう。", romaji: "Joukyou 3, Apaato no shuuri irai. Koshou no tsutaekata o kikimashou.", id: "Situasi 3: Lapor Kerusakan Apartemen. Simak cara melaporkan kerusakan secara sopan." },
    lines: [
      { speakerId: "shinta", speaker: "シンタ", gender: "female", jp: "もしもし、サクラハイツ 203号[ごう]室[しつ]の シンタと 申[もう]します。", tts: "もしもし、サクラハイツ にひゃくさんごうしつの シンタと もうします。", romaji: "Moshimoshi, Sakura Haitsu 203-goushitsu no Shinta to moushimasu.", id: "Halo, saya Sinta dari Sakura Heights kamar 203.", note: "～と申します = nama saya ~ (Kenjougo Bab 50)." },
      { speakerId: "kanri", speaker: "管理[かんり]会社[がいしゃ]", gender: "male", jp: "いつも お世話[せわ]に なって おります。いかが なさいましたか。", tts: "いつも おせわに なって おります。いかが なさいましたか。", romaji: "Itsumo osewa ni natte orimasu. Ikaga nasaimashita ka.", id: "Terima kasih selalu. Ada keperluan apa?" },
      { speakerId: "shinta", speaker: "シンタ", gender: "female", jp: "実[じつ]は、台所[だいどころ]の 水道[すいどう]が 壊[こわ]れて しまって、水[みず]が 止[と]まらないんです。", tts: "じつは、だいどころの すいどうが こわれて しまって、みずが とまらないんです。", romaji: "Jitsu wa, daidokoro no suidou ga kowarete shimatte, mizu ga tomaranai n desu.", id: "Sebenarnya, keran dapur rusak dan airnya tidak mau berhenti.", note: "壊れる dan 止まる adalah kata kerja intransitif (Bab 29)." },
      { speakerId: "kanri", speaker: "管理[かんり]会社[がいしゃ]", gender: "male", jp: "それは 大変[たいへん]ですね。明日[あした] 修理[しゅうり]の 人[ひと]を 行[い]かせますので、ご在宅[ざいたく]いただけますか。", tts: "それは たいへんですね。あした しゅうりの ひとを いかせますので、ございたく いただけますか。", romaji: "Sore wa taihen desu ne. Ashita shuuri no hito o ikasemasu node, gozaitaku itadakemasu ka.", id: "Wah gawat ya. Besok saya suruh teknisi ke sana, apakah Anda bisa berada di rumah?", note: "行かせます = kausatif menyuruh pergi (Bab 48)." },
      { speakerId: "shinta", speaker: "シンタ", gender: "female", jp: "はい、午前[ごぜん]中[ちゅう]なら ずっと 部屋[へや]に います。あと、宅配[たくはい]ボックスの 使い方[つかいかた]も 教[おし]えて ほしいんですが。", tts: "はい、ごぜんちゅうなら ずっと へやに います。あと、たくはいボックスの つかいかたも おしえて ほしいんですが。", romaji: "Hai, gozenchuu nara zutto heya ni imasu. Ato, takuhai bokkusu no tsukaikata mo oshiete hoshii n desu ga.", id: "Ya, kalau pagi sampai siang saya terus di kamar. Selain itu saya juga ingin diajari cara pakai loker paket.", note: "～なら (Bab 35 topik kondisi) + ～てほしい." },
      { speakerId: "kanri", speaker: "管理[かんり]会社[がいしゃ]", gender: "male", jp: "わかりました。操作[そうさ]が わかりやすい 説明書[せつめいしょ]を ポストに 入[い]れて おきます。", tts: "わかりました。そうさが わかりやすい せつめいしょを ポストに いれて おきます。", romaji: "Wakarimashita. Sousa ga wakariyasui setsumeisho o posuto ni irete okimasu.", id: "Baik. Nanti saya taruhkan buku panduan yang mudah dipahami cara pakainya di kotak surat Anda.", note: "わかりやすい = mudah dipahami (Bab 44)." }
    ],
    outro: { speaker: "ナレーター", gender: "female", tempo: "tenang", jp: "機械[きかい]が 壊[こわ]れた ときは 自動詞[じどうし] 「壊[こわ]れました・止[と]まりません」を 使[つか]います。", tts: "きかいが こわれた ときは じどうし こわれました、とまりません を つかいます。", romaji: "Kikai ga kowareta toki wa jidoushi 'kowaremashita / tomarimasen' o tsukaimasu.", id: "Saat alat rusak, gunakan kata kerja intransitif seperti 壊れました / 止まりません." },
    tips: ["Jangan pakai 壊しました (saya merusaknya) ke pengelola apartemen jika rusak alami! Pakai 自動詞 壊れました."],
    quiz: [
      {
        id: "sit03_q1",
        prompt: "台所[だいどころ]の 状態[じょうたい]を 表[あらわ]すのに 自然[しぜん]な 文[ぶん]は どれですか。",
        promptRomaji: "Kalimat manakah yang tepat menggambarkan keran rusak?",
        sub: "Pilih pasangan kata kerja intransitif (Bab 29).",
        options: [
          { jp: "水道[すいどう]を 壊[こわ]れて、水[みず]を 止[と]まりません。", romaji: "suidou o kowarete, mizu o tomarimasen." },
          { jp: "水道[すいどう]が 壊[こわ]れて、水[みず]が 止[と]まりません。", romaji: "suidou ga kowarete, mizu ga tomarimasen." },
          { jp: "水道[すいどう]が 壊[こわ]して、水[みず]が 止[と]めません。", romaji: "suidou ga kowashite, mizu ga tomemasen." },
          { jp: "水道[すいどう]を 壊[こわ]して しまいました。", romaji: "suidou o kowashite shimaimashita." }
        ],
        answer: 1,
        quickAnswer: "Subjek benda alami memakai partikel が + intransitif: 水道が壊れて、水が止まりません.",
        explain: "壊れる dan 止まる adalah intransitif sehingga memakai partikel が, bukan を.",
        optionExplains: [
          "Salah: kata kerja intransitif 壊れる/止まる tidak memakai partikel を.",
          "Benar: keduanya intransitif (N が V).",
          "Salah: 壊す dan 止める adalah transitif (aktor melakukan ke objek).",
          "Salah: itu berarti 'saya tidak sengaja merusaknya'."
        ]
      },
      {
        id: "sit03_q2",
        prompt: "管理[かんり]会社[がいしゃ]が 「修理[しゅうり]の 人[ひと]を 行[い]かせます」と 言[い]ったのは どんな 意味[いみ]ですか。",
        promptRomaji: "Apa arti 行かせます pada ucapan staf pengelola?",
        sub: "Bentuk kausatif 使役形 Bab 48.",
        options: [
          { jp: "シンタさんに 修理[しゅうり]して もらう", romaji: "Shinta-san ni shuuri shite morau" },
          { jp: "修理[しゅうり]スタッフに 部屋[へや]へ 行[い]くよう 指示[しじ]する", romaji: "shuuri sutaffu ni heya e iku you shiji suru" },
          { jp: "管理人[かんりにん]が 部屋[へや]から 逃[に]げる", romaji: "kanrinin ga heya kara nigeru" },
          { jp: "シンタさんが 会社[かいしゃ]へ 行[い]かなければ ならない", romaji: "Shinta-san ga kaisha e ikanakereba naranai" }
        ],
        answer: 1,
        quickAnswer: "行かせます (kausatif dari 行きます) berarti menyuruh/mengirim teknisi datang.",
        explain: "Staf pengelola menugaskan teknisi perbaikan datang besok pagi ke apartemen Sinta.",
        optionExplains: [
          "Salah: bukan Sinta yang memperbaiki.",
          "Benar: kausatif 行かせる bermakna mengutus/menyuruh teknisi pergi ke sana.",
          "Salah: tidak ada makna kabur.",
          "Salah: Sinta justru diminta menunggu di kamar."
        ]
      },
      {
        id: "sit03_q3",
        prompt: "説明書[せつめいしょ]に ついて 正[ただ]しい 説明[せつめい]は どれですか。",
        promptRomaji: "Keterangan manakah yang benar tentang buku panduan?",
        sub: "Perhatikan adjektiva ～やすい (Bab 44).",
        options: [
          { jp: "操作[そうさ]が 理解[りかい]しにくい", romaji: "sousa ga rikai shinikui" },
          { jp: "ポストに 入[い]れて おいて くれる", romaji: "posuto ni irete oite kureru" },
          { jp: "来月[らいげつ] 郵送[ゆうそう]される はずだ", romaji: "raigetsu yuusou sareru hazu da" },
          { jp: "シンタさんが 自分[じぶん]で 書[か]く", romaji: "Shinta-san ga jibun de kaku" }
        ],
        answer: 1,
        quickAnswer: "Staf akan menaruh panduan yang わかりやすい (mudah dipahami) ke kotak surat.",
        explain: "Kalimat terakhir menyatakan staf pengelola akan memasukkan panduan ke kotak surat.",
        optionExplains: [
          "Salah: わかりやすい berarti mudah dipahami, bukan sulit (にくい).",
          "Benar: staf berkata ポストに入れておきます.",
          "Salah: tidak disebut dikirim bulan depan lewat pos.",
          "Salah: pengelola yang menyediakannya."
        ]
      }
    ]
  },
  {
    id: "sit-04",
    no: 4,
    category: "SIM/Wi-Fi & NHK",
    title: "携帯[けいたい]ショップと NHKの 訪問[ほうもん] — Urus SIM & Tolak Sopan NHK",
    scene: "Andi menanyakan kontrak SIM murah lalu menghadapi petugas NHK yang mengetuk pintu apartemen saat ia tidak punya TV.",
    grammarFocus: "～かどうか · ～しか～ません · ～んです",
    roles: [
      { id: "staff", name: "店員[てんいん]・NHK担当[たんとう]", label: "Staf / Petugas · Pria", gender: "male", avatar: "📡", tempo: "normal" },
      { id: "andi", name: "アンディ", label: "Andi", gender: "male", avatar: "🙋‍♂️", tempo: "normal" }
    ],
    intro: { speaker: "ナレーター (Situasi N4 #4)", gender: "female", tempo: "tenang", jp: "状況[じょうきょう]4、携帯[けいたい]契約[けいやく]と NHK。丁寧[ていねい]な 確認[かくにん]と 断[ことわ]り方[かた]を 聞[き]きましょう。", tts: "じょうきょうよん、けいたい けいやくと エヌエイチケー。ていねいな かくにんと ことわりかたを ききましょう。", romaji: "Joukyou 4, Keitai keiyaku to NHK. Teinei na kakunin to kotowarikata o kikimashou.", id: "Situasi 4: Konter HP & Petugas NHK. Simak cara konfirmasi syarat dan menolak secara sopan." },
    lines: [
      { speakerId: "andi", speaker: "アンディ", gender: "male", jp: "あのう、この 格安[かくやす]SIMは クレジットカードしか 使[つか]えませんか。", tts: "あのう、この かくやすシムは クレジットカードしか つかえませんか。", romaji: "Anou, kono kakuyasu simu wa kurejitto kaado shika tsukaemasen ka.", id: "Permisi, apakah SIM murah ini hanya bisa dibayar pakai kartu kredit?", note: "～しか + negatif = hanya (Bab 27)." },
      { speakerId: "staff", speaker: "店員[てんいん]", gender: "male", jp: "いいえ、銀行[ぎんこう]の 口座[こうざ]振替[ふりかえ]でも お申[もう]し込[こ]みに なれますよ。", tts: "いいえ、ぎんこうの こうざふりかえでも おもうしこみに なれますよ。", romaji: "Ie, ginkou no kouza furikae demo omoushikomi ni naremasu yo.", id: "Tidak, Anda juga bisa mendaftar dengan autodebet rekening bank kok." },
      { speakerId: "andi", speaker: "アンディ", gender: "male", jp: "よかった！じゃあ、1年[ねん] 以内[いない]に 解約[かいやく]する 場合[ばあい]は、違約金[いやくきん]が かかりますか。", tts: "よかった！じゃあ、いちねん いないに かいやくする ばあいは、いやくきんが かかりますか。", romaji: "Yokatta! Jaa, ichinen inai ni kaiyaku suru baai wa, iyakukin ga kakarimasu ka.", id: "Syukurlah! Kalau berhenti langganan dalam 1 tahun, apakah kena denda?", note: "～場合は (Bab 45)." },
      { speakerId: "staff", speaker: "店員[てんいん]", gender: "male", jp: "いいえ、いつでも 無料[むりょう]で 解約[かいやく] できます。（後日[ごじつ] アパートの 玄関[げんかん]で）NHKの 受信料[じゅしんりょう]の ご案内[あんない]ですが、テレビは お持[も]ちですか。", tts: "いいえ、いつでも むりょうで かいやく できます。エヌエイチケーの じゅしんりょうの ごあんないですが、テレビは おもちですか。", romaji: "Ie, itsudemo muryou de kaiyaku dekimasu. NHK no jushinryou no goannai desu ga, terebi wa omochi desu ka.", id: "Tidak, bisa putus gratis kapan saja. (Lain hari di pintu) Ini info iuran NHK, apakah Anda punya TV?" },
      { speakerId: "andi", speaker: "アンディ", gender: "male", jp: "すみません、私[わたし]の 部屋[へや]には テレビが ありません。スマホと パソコンだけです。", tts: "すみません、わたしの へやには テレビが ありません。スマホと パソコンだけです。", romaji: "Sumimasen, watashi no heya ni wa terebi ga arimasen. Sumaho to pasokon dake desu.", id: "Maaf, di kamar saya tidak ada TV. Hanya ada ponsel dan laptop saja." },
      { speakerId: "staff", speaker: "NHK担当[たんとう]", gender: "male", jp: "ワンセグ付[つ]きの 機器[きき]も なければ 契約[けいやく]は 不要[ふよう]です。失礼[しつれい]しました。", tts: "ワンセグつきの ききも なければ けいやくは ふようです。しつれいしました。", romaji: "Wansegu-tsuki no kiki mo nakereba keiyaku wa fuyou desu. Shitsurei shimashita.", id: "Jika tidak punya perangkat ber-tuner TV (1seg) juga, maka kontrak tidak diperlukan. Permisi." }
    ],
    outro: { speaker: "ナレーター", gender: "female", tempo: "tenang", jp: "契約[けいやく]の 前[まえ]に 「～場合[ばあい]は」で キャンセル料[りょう]を 必[かなら]ず 確認[かくにん]しましょう。", tts: "けいやくの まえに ばあいは で キャンセルりょうを かならず かくにんしましょう。", romaji: "Keiyaku no mae ni '-baai wa' de kyanseruryou o kanarazu kakunin shimashou.", id: "Sebelum kontrak, selalu cek biaya pembatalan menggunakan pola '~baai wa'." },
    tips: ["Jangan tanda tangani form apa pun di pintu jika Anda tidak punya TV atau tuner siaran TV."],
    quiz: [
      {
        id: "sit04_q1",
        prompt: "格安[かくやす]SIMの 支払[しはら]いに ついて 正[ただ]しいのは どれですか。",
        promptRomaji: "Apa fakta yang benar soal pembayaran SIM murah tersebut?",
        sub: "Cek jawaban staf toko atas pertanyaan ～しか.",
        options: [
          { jp: "クレジットカードしか 使[つか]えない", romaji: "kurejitto kaado shika tsukaenai" },
          { jp: "銀行[ぎんこう]の 口座[こうざ]振替[ふりかえ]でも 申し込[もうしこ]める", romaji: "ginkou no kouza furikae demo moushikomeru" },
          { jp: "現金[げんきん]の 前払[まえばら]いしか できない", romaji: "genkin no maebarai shika dekinai" },
          { jp: "1年[ねん] 以内[いない]の 解約[かいやく]は 違約金[いやくきん]が 高[たか]い", romaji: "ichinen inai no kaiyaku wa iyakukin ga takai" }
        ],
        answer: 1,
        quickAnswer: "Staf menjawab bisa daftar lewat 口座振替 (autodebet rekening bank) juga.",
        explain: "Staf meluruskan bahwa pembayaran tidak terbatas kartu kredit, rekening bank juga bisa.",
        optionExplains: [
          "Salah: staf menjawab 「いいえ」 terhadap dugaan hanya kartu kredit.",
          "Benar: 口座振替でもお申し込みになれます.",
          "Salah: bukan tunai di muka melainkan autodebet rekening bank.",
          "Salah: bebas biaya pembatalan kapan saja (いつでも無料で解約できます)."
        ]
      },
      {
        id: "sit04_q2",
        prompt: "「解約[かいやく]する 場合[ばあい]は」の 「場合[ばあい]」の 意味[いみ]として 正[ただ]しいのは どれですか。",
        promptRomaji: "Apa arti ～場合は (Bab 45)?",
        sub: "Digunakan untuk kondisi/situasi khusus.",
        options: [
          { jp: "～した あとで", romaji: "~shita ato de" },
          { jp: "もし ～という 状況[じょうきょう]の ときは", romaji: "moshi ~to iu joukyou no toki wa" },
          { jp: "～している さいちゅうに", romaji: "~shite iru saichuu ni" },
          { jp: "～する ついでに", romaji: "~suru tsuide ni" }
        ],
        answer: 1,
        quickAnswer: "～場合は berarti 'dalam kasus / andaikata terjadi situasi ~'.",
        explain: "Bab 45 mengajarkan 場合は untuk menanyakan prosedur pada skenario tertentu.",
        optionExplains: [
          "Salah: urutan setelah melakukan memakai ～あとで.",
          "Benar: menggambarkan kondisi kasus tertentu.",
          "Salah: tepat di tengah proses memakai ～ているところです.",
          "Salah: bukan bermakna 'sekalian'."
        ]
      },
      {
        id: "sit04_q3",
        prompt: "アンディさんが NHKの 契約[けいやく]を しなくて いい 理由[りゆう]は 何[なん]ですか。",
        promptRomaji: "Mengapa Andi tidak perlu membuat kontrak NHK?",
        sub: "Cek jawaban petugas NHK.",
        options: [
          { jp: "留学生[りゅうがくせい]だから", romaji: "ryuugakusei dakara" },
          { jp: "テレビや ワンセグ機器[きき]を 持[も]って いないから", romaji: "terebi ya wansegu kiki o motte inai kara" },
          { jp: "日本語[にほんご]の ニュースを 見[み]ないから", romaji: "nihongo no nyuusu o minai kara" },
          { jp: "スマホを 持[も]って いないから", romaji: "sumaho o motte inai kara" }
        ],
        answer: 1,
        quickAnswer: "Tanpa TV maupun perangkat tuner 1seg (ワンセグ), kontrak NHK tidak wajib.",
        explain: "Petugas mengonfirmasi bahwa bila tidak ada perangkat penerima siaran TV maka tidak perlu kontrak.",
        optionExplains: [
          "Salah: status pelajar bukan alasan bebas biaya bila punya TV.",
          "Benar: tidak memiliki TV maupun penerima 1seg.",
          "Salah: kewajiban didasarkan kepemilikan alat, bukan minat menonton.",
          "Salah: Andi justru mengatakan punya ponsel dan PC tanpa tuner TV."
        ]
      }
    ]
  },
  {
    id: "sit-05",
    no: 5,
    category: "Kerja & Hourenso",
    title: "職場[しょくば]の 報連相[ほうれんそう]と 休暇[きゅうか] — Lapor Masalah & Izin Sopan",
    scene: "Budi segera melapor ke atasan saat alat produksi bermasalah dan mengajukan izin cuti dengan bahasa sopan.",
    grammarFocus: "報連相 · ～てしまいました · ～させていただけませんか",
    roles: [
      { id: "budi", name: "ブディ", label: "Budi · Karyawan", gender: "male", avatar: "👷", tempo: "normal" },
      { id: "tenchou", name: "店長[てんちょう]・上司[じょうし]", label: "Atasan · Pria (Berwibawa)", gender: "male", avatar: "👨‍💼", tempo: "berwibawa" }
    ],
    intro: { speaker: "ナレーター (Situasi N4 #5)", gender: "female", tempo: "tenang", jp: "状況[じょうきょう]5、職場[しょくば]の 報告[ほうこく]と 相談[そうだん]。ミスを した ときの 報連相[ほうれんそう]を 聞[き]きましょう。", tts: "じょうきょうご、しょくばの ほうこくと そうだん。ミスを した ときの ほうれんそうを ききましょう。", romaji: "Joukyou 5, Shokuba no houkoku to soudan. Misu o shita toki no hourensou o kikimashou.", id: "Situasi 5: Lapor Masalah & Konsultasi di Tempat Kerja. Simak cara Hourenso yang benar." },
    lines: [
      { speakerId: "budi", speaker: "ブディ", gender: "male", jp: "上司[じょうし]、今[いま] よろしいでしょうか。2番[ばん]の 機械[きかい]が 止[と]まって しまいました。", tts: "じょうし、いま よろしいでしょうか。にばんの きかいが とまって しまいました。", romaji: "Joushi, ima yoroshii deshou ka. Niban no kikai ga tomatte shimaimashita.", id: "Pak/Bu Atasan, apakah boleh minta waktunya sebentar? Mesin nomor 2 berhenti.", note: "Buka laporan dengan konfirmasi kesibukan atasan." },
      { speakerId: "tenchou", speaker: "上司[じょうし]", gender: "male", jp: "すぐ 報告[ほうこく]して くれて ありがとう。先[さき]に 電源[でんげん]を 切[き]って おいて ください。", tts: "すぐ ほうこくして くれて ありがとう。さきに でんげんを きって おいて ください。", romaji: "Sugu houkoku shite kurete arigatou. Saki ni dengen o kitte oite kudasai.", id: "Terima kasih langsung lapor. Tolong matikan daya listriknya dulu." },
      { speakerId: "budi", speaker: "ブディ", gender: "male", jp: "承知[しょうち]しました。すぐ 確認[かくにん]して まいります。", tts: "しょうち しました。すぐ かくにんして まいります。", romaji: "Shouchi shimashita. Sugu kakunin shite mairimasu.", id: "Baik, siap. Saya akan segera memeriksanya dan kembali.", note: "～てまいります = Kenjougo pergi lalu kembali (Bab 50)." },
      { speakerId: "tenchou", speaker: "上司[じょうし]", gender: "male", jp: "部品[ぶひん]の 交換[こうかん]だけで 直[なお]りそうですね。ほかに 相談[そうだん]は ありますか。", tts: "ぶひんの こうかんだけで なおリそうですね。ほかに そうだんは ありますか。", romaji: "Buhin no koukan dake de naorisou desu ne. Hoka ni soudan wa arimasu ka.", id: "Sepertinya bisa pulih hanya dengan ganti suku cadang ya. Ada konsultasi lain?" },
      { speakerId: "budi", speaker: "ブディ", gender: "male", jp: "はい。来週[らいしゅう]の 金曜日[きんようび]、市役所[しやくしょ]の 手続[てつづ]きが あるので、早退[そうたい]させて いただけませんか。", tts: "はい。らいしゅうの きんようび、しやくしょの てつづきが あるので、そうたいさせて いただけませんか。", romaji: "Hai. Raishuu no kinyoubi, shiyakusho no tetsuzuki ga aru node, soutai sasete itadakemasen ka.", id: "Ya. Jumat depan karena ada urusan di balai kota, bolehkah saya diizinkan pulang lebih awal?", note: "V-kausatif + させていただけませんか = minta izin sangat sopan (Bab 48)." },
      { speakerId: "tenchou", speaker: "上司[じょうし]", gender: "male", jp: "わかりました。スケジュールを 調整[ちょうせい]して おくので、メールで 連絡[れんらく]を 送[おく]って ください。", tts: "わかりました。スケジュールを ちょうせいして おくので、メールで れんらくを おくって ください。", romaji: "Wakarimashita. Sukejuuru o chousei shite oku node, meeru de renraku o okutte kudasai.", id: "Baik. Nanti saya sesuaikan jadwalnya, jadi tolong kirimkan konfirmasi via email ya." }
    ],
    outro: { speaker: "ナレーター", gender: "female", tempo: "tenang", jp: "トラブルは 隠[かく]さず すぐ 報告[ほうこく]、お休[やす]みの 許可[きょか]は 「～させて いただけませんか」が 基本[きほん]です。", tts: "トラブルは かくさず すぐ ほうこく、おやすみの きょかは させて いただけませんか が きほんです。", romaji: "Toraburu wa kakusazu sugu houkoku, oyasumi no kyoka wa '~sasete itadakemasen ka' ga kihon desu.", id: "Laporkan masalah tanpa menyembunyikan, dan mintalah izin dengan '~sasete itadakemasen ka'." },
    tips: ["Di tempat kerja Jepang, keterlambatan lapor kesalahan jauh lebih fatal daripada kesalahannya itu sendiri."],
    quiz: [
      {
        id: "sit05_q1",
        prompt: "ブディさんが 上司[じょうし]に ほめられた 理由[りゆう]は どれですか。",
        promptRomaji: "Mengapa Budi diapresiasi oleh atasannya?",
        sub: "Etos kerja 報連相.",
        options: [
          { jp: "自分[じぶん]ひとりで 機械[きかい]を 直[なお]したから", romaji: "jibun hitori de kikai o naoshita kara" },
          { jp: "問題[もんだい]を すぐ 報告[ほうこく]したから", romaji: "mondai o sugu houkoku shita kara" },
          { jp: "来週[らいしゅう] 休[やす]まないことに したから", romaji: "raishuu yasumanai koto ni shita kara" },
          { jp: "電源[でんげん]を つけて おいたから", romaji: "dengen o tsukete oita kara" }
        ],
        answer: 1,
        quickAnswer: "Atasan langsung berterima kasih karena Budi segera melapor (すぐ報告してくれて).",
        explain: "Kecepatan melaporkan masalah (報告) adalah kunci kepercayaan di tempat kerja Jepang.",
        optionExplains: [
          "Salah: Budi belum memperbaiki mesinnya sendirian.",
          "Benar: atasan mengucapkan 「すぐ報告してくれてありがとう」.",
          "Salah: Budi tetap meminta izin pulang lebih awal Jumat depan.",
          "Salah: atasan justru menyuruh mematikan daya dulu."
        ]
      },
      {
        id: "sit05_q2",
        prompt: "「早退[そうたい]させて いただけませんか」は どの 文法[ぶんぽう]を 使[つか]って いますか。",
        promptRomaji: "Pola apa yang dipakai dalam kalimat izin pulang awal tersebut?",
        sub: "Pola inti Bab 48.",
        options: [
          { jp: "受身形[うけみけい] (Pasif)", romaji: "ukemikei" },
          { jp: "使役形[しえきけい] ＋ いただけませんか (Minta Izin Kausatif)", romaji: "shiekikei + itadakemasen ka" },
          { jp: "命令形[めいれいけい] (Perintah)", romaji: "meireikei" },
          { jp: "可能形[かのうけい] (Potensial)", romaji: "kanoukei" }
        ],
        answer: 1,
        quickAnswer: "V-kausatif (～させる) + ていただけませんか dipakai untuk meminta izin dengan sangat sopan.",
        explain: "Pola Bab 48 ini memohon atasan untuk mengizinkan kita melakukan suatu hal.",
        optionExplains: [
          "Salah: bukan bentuk pasif.",
          "Benar: 早退させる adalah bentuk kausatif dari 早退する.",
          "Salah: bukan kalimat perintah ke atasan.",
          "Salah: potensial menyatakan kemampuan, bukan izin sopan."
        ]
      },
      {
        id: "sit05_q3",
        prompt: "来週[らいしゅう]の 早退[そうたい]に ついて、ブディさんは このあと 何[なに]を しますか。",
        promptRomaji: "Apa yang harus Budi lakukan setelah disetujui secara lisan?",
        sub: "Lihat instruksi penutup atasan.",
        options: [
          { jp: "メールで 連絡[れんらく]を 送[おく]る", romaji: "meeru de renraku o okuru" },
          { jp: "市役所[しやくしょ]へ 今[いま]すぐ 行[い]く", romaji: "shiyakusho e imasugu iku" },
          { jp: "部品[ぶひん]を インターネットで 買[か]う", romaji: "buhin o intaanetto de kau" },
          { jp: "誰[だれ]にも 言[い]わずに 早[はや]く 帰[かえ]る", romaji: "dare ni mo iwazu ni hayaku kaeru" }
        ],
        answer: 0,
        quickAnswer: "Atasan meminta Budi mengirimkan catatan izin lewat email (メールで連絡を送ってください).",
        explain: "Agar jadwal shift tercatat resmi, konfirmasi tertulis dikirim lewat email.",
        optionExplains: [
          "Benar: sesuai akhir dialog.",
          "Salah: urusan balai kota baru dilakukan Jumat minggu depan.",
          "Salah: tidak ada tugas membeli suku cadang.",
          "Salah: pulang tanpa kabar jelas melanggar aturan kantor."
        ]
      }
    ]
  },
  {
    id: "sit-06",
    no: 6,
    category: "Transportasi",
    title: "電車[でんしゃ]の 遅延[ちえん] — Minta Surat Telat & Kabari Kantor",
    scene: "Kereta mogok mendadak sehingga Rina meminta 遅延証明書 di gerbang stasiun lalu mengabari kantor.",
    grammarFocus: "～ので · ～はずです · ～かどうか",
    roles: [
      { id: "rina", name: "リナ", label: "Rina · Penumpang", gender: "female", avatar: "👜", tempo: "normal" },
      { id: "ekiin", name: "駅員[えきいん]", label: "Petugas Stasiun · Pria", gender: "male", avatar: "🚉", tempo: "normal" }
    ],
    intro: { speaker: "ナレーター (Situasi N4 #6)", gender: "female", tempo: "tenang", jp: "状況[じょうきょう]6、電車[でんしゃ]の 遅延[ちえん]。遅延[ちえん]証明書[しょうめいしょ]の もらい方[かた]を 聞[き]きましょう。", tts: "じょうきょうろく、でんしゃの ちえん。ちえん しょうめいしょの もらいかたを ききましょう。", romaji: "Joukyou 6, Densha no chien. Chien shoumeisho no moraikata o kikimashou.", id: "Situasi 6: Kereta Terlambat. Simak cara meminta surat keterangan telat dan melapor." },
    lines: [
      { speakerId: "rina", speaker: "リナ", gender: "female", jp: "すみません。この 電車[でんしゃ]、あと どれくらい 遅[おく]れるか 分[わ]かりますか。", tts: "すみません。この でんしゃ、あと どれくらい おくれるか わかりますか。", romaji: "Sumimasen. Kono densha, ato dore kurai okureru ka wakarimasu ka.", id: "Permisi. Apakah tahu kira-kira kereta ini terlambat berapa lama lagi?", note: "Kalimat tanya sisipan + か (Bab 40)." },
      { speakerId: "ekiin", speaker: "駅員[えきいん]", gender: "male", jp: "信号[しんごう]の 故障[こしょう]で 20分[ぷん]ほど 遅[おく]れて います。もうすぐ 動[うご]く はずです。", tts: "しんごうの こしょうで にじゅっぷんほど おくれて います。もうすぐ うごく はずです。", romaji: "Shingou no koshou de nijuppun hodo okurete imasu. Mousugu ugoku hazu desu.", id: "Terlambat sekitar 20 menit karena gangguan sinyal. Seharusnya sebentar lagi jalan.", note: "～はずです = dugaan berdasar info/alasan jelas (Bab 46)." },
      { speakerId: "rina", speaker: "リナ", gender: "female", jp: "会社[かいしゃ]に 遅刻[ちこく]しそうなので、遅延[ちえん]証明書[しょうめいしょ]を いただけませんか。", tts: "かいしゃに ちこくしそうなので、ちえん しょうめいしょを いただけませんか。", romaji: "Kaisha ni chikoku shisou na node, chien shoumeisho o itadakemasen ka.", id: "Karena sepertinya saya akan telat ke kantor, bisakah saya minta surat keterangan kereta terlambat?", note: "～そう (tampak/sepertinya Bab 43) + ～ので (Bab 39)." },
      { speakerId: "ekiin", speaker: "駅員[えきいん]", gender: "male", jp: "はい、改札[かいさつ]の そばで 配[くば]って います。ホームページでも 発行[はっこう] できますよ。", tts: "はい、かいさつの そばで くばって います。ホームページでも はっこう できますよ。", romaji: "Hai, kaisatsu no soba de kubatte imasu. Hoomupeeji demo hakkou dekimasu yo.", id: "Ya, sedang dibagikan di dekat gerbang tiket. Bisa juga diterbitkan via situs web resmi." },
      { speakerId: "rina", speaker: "リナ", gender: "female", jp: "ありがとう ございます。（会社[かいしゃ]へ 電話[でんわ]）電車[でんしゃ]が 遅[おく]れた ので、9時[くじ]15分[ふん]ごろ 着[つ]く 予定[よてい]です。", tts: "ありがとう ございます。でんしゃが おくれた ので、くじ じゅうごふんごろ つく よていです。", romaji: "Arigatou gozaimasu. Densha ga okureta node, kuji juugofun goro tsuku yotei desu.", id: "Terima kasih. (Telepon ke kantor) Karena kereta terlambat, diperkirakan saya tiba sekitar pukul 09.15.", note: "Bila telat karena kereta, selalu beri tahu estimasi jam tiba (予定)." }
    ],
    outro: { speaker: "ナレーター", gender: "female", tempo: "tenang", jp: "遅延[ちえん]証明書[しょうめいしょ]が あれば、電車[でんしゃ]の 遅[おく]れを 会社[かいしゃ]に 正[ただ]しく 証明[しょうめい]できます。", tts: "ちえん しょうめいしょが あれば、でんしゃの おくれを かいしゃに ただしく しょうめい できます。", romaji: "Chien shoumeisho ga areba, densha no okure o kaisha ni tadashiku shoumei dekimasu.", id: "Dengan surat keterangan telat, keterlambatan kereta dapat dibuktikan resmi ke perusahaan." },
    tips: ["Jika buru-buru pindah jalur, 遅延証明書 bisa diunduh gratis di website resmi operator kereta (JR/Tokyo Metro/dll) hari itu juga."],
    quiz: [
      {
        id: "sit06_q1",
        prompt: "電車[でんしゃ]が 遅[おく]れている 原因[げんいん]は 何[なん]ですか。",
        promptRomaji: "Apa penyebab kereta terlambat?",
        sub: "Simak penjelasan petugas stasiun.",
        options: [
          { jp: "台風[たいふう]が 来[き]たから", romaji: "taifuu ga kita kara" },
          { jp: "信号[しんごう]が 故障[こしょう]したから", romaji: "shingou ga koshou shita kara" },
          { jp: "リナさんが 寝坊[ねぼう]したから", romaji: "Rina-san ga nebou shita kara" },
          { jp: "改札[かいさつ]が 閉[し]まったから", romaji: "kaisatsu ga shimatta kara" }
        ],
        answer: 1,
        quickAnswer: "Petugas menjawab 「信号の故障で20分ほど遅れています」 (gangguan sinyal).",
        explain: "Partikel で pada 信号の故障で menunjukkan penyebab keterlambatan.",
        optionExplains: [
          "Salah: tidak ada info topan.",
          "Benar: karena gangguan sinyal (信号の故障).",
          "Salah: Rina tidak kesiangan.",
          "Salah: gerbang tiket tetap buka untuk membagikan surat telat."
        ]
      },
      {
        id: "sit06_q2",
        prompt: "遅延[ちえん]証明書[しょうめいしょ]は どこで 手[て]に 入[い]れますか。",
        promptRomaji: "Di mana mendapatkan surat keterangan keterlambatan?",
        sub: "Cek 2 cara yang disebutkan petugas.",
        options: [
          { jp: "改札[かいさつ]の そば、または ホームページ", romaji: "kaisatsu no soba, matawa hoomupeeji" },
          { jp: "会社[かいしゃ]の 受付[うけつけ]だけ", romaji: "kaisha no uketsuke dake" },
          { jp: "市役所[しやくしょ]の 窓口[まどぐち]", romaji: "shiyakusho no madoguchi" },
          { jp: "郵便局[ゆうびんきょく]", romaji: "yuubinkyoku" }
        ],
        answer: 0,
        quickAnswer: "Dibagikan di dekat 改札 (gerbang tiket) atau melalui ホームページ (situs web).",
        explain: "Stasiun di Jepang selalu membagikan kertas ini di gerbang tiket dan merilis PDF di situs webnya.",
        optionExplains: [
          "Benar: kedua tempat tersebut disebut petugas.",
          "Salah: perusahaan menerima surat itu, bukan menerbitkannya.",
          "Salah: balai kota bukan pengelola kereta.",
          "Salah: kantor pos tidak menerbitkan surat telat kereta."
        ]
      },
      {
        id: "sit06_q3",
        prompt: "「もうすぐ 動[うご]く はずです」の ニュアンスに 合[あ]うのは どれですか。",
        promptRomaji: "Apa nuansa ～はずです pada ucapan petugas?",
        sub: "Pola Bab 46.",
        options: [
          { jp: "理由[りゆう]が ある 確信[かくしん]・予定[よてい]", romaji: "riyuu ga aru kakushin / yotei" },
          { jp: "ただの 当[あ]てずっぽう", romaji: "tada no atezuppou" },
          { jp: "もう 動[うご]いて しまった 後悔[こうかい]", romaji: "mou ugoite shimatta koukai" },
          { jp: "動[うご]かないで ほしい 希望[きぼう]", romaji: "ugokanaide hoshii kibou" }
        ],
        answer: 0,
        quickAnswer: "～はずです menyatakan dugaan kuat berdasarkan kondisi/informasi operasional nyata.",
        explain: "Petugas punya informasi perbaikan sinyal sehingga yakin sebentar lagi kereta berangkat.",
        optionExplains: [
          "Benar: keyakinan beralasan kuat.",
          "Salah: tebak-tebakan sembarang lebih dekat ke かもしれません.",
          "Salah: tidak mengandung penyesalan.",
          "Salah: bukan keinginan agar berhenti."
        ]
      }
    ]
  },
  {
    id: "sit-07",
    no: 7,
    category: "Restoran & Pantangan",
    title: "レストランで 食材[しょくざい]の 確認[かくにん] — Tanya Bahan Halal / Alergi",
    scene: "Fajar menanyakan apakah ramen atau kare mengandung daging babi/alkohol dan meminta bahan tertentu dipisahkan atau dihilangkan.",
    grammarFocus: "～て あります · ～ずに / ～ないで · ～て いただけませんか",
    roles: [
      { id: "fajar", name: "ファジャル", label: "Fajar · Tamu", gender: "male", avatar: "🍜", tempo: "normal" },
      { id: "tenin", name: "店員[てんいん]", label: "Pelayan Restoran · Wanita", gender: "female", avatar: "👩‍🍳", tempo: "ramah" }
    ],
    intro: { speaker: "ナレーター (Situasi N4 #7)", gender: "female", tempo: "tenang", jp: "状況[じょうきょう]7、レストランでの 確認[かくにん]。アレルギーや 食[た]べられない ものの 伝[つた]え方[かた]を 聞[き]きましょう。", tts: "じょうきょうなな、レストランでの かくにん。アレルギーや たべられない ものの つたえかたを ききましょう。", romaji: "Joukyou 7, Resutoran de no kakunin. Arerugii ya taberarenai mono no tsutaekata o kikimashou.", id: "Situasi 7: Konfirmasi Bahan di Restoran. Simak cara bertanya alergi dan pantangan makanan." },
    lines: [
      { speakerId: "fajar", speaker: "ファジャル", gender: "male", jp: "すみません。この 野菜[やさい]カレーに 豚肉[ぶたにく]や お酒[さけ]は 入[はい]って いますか。", tts: "すみません。この やさいカレーに ぶたにくや おさけは はいって いますか。", romaji: "Sumimasen. Kono yasai karee ni butaniku ya osake wa haitte imasu ka.", id: "Permisi. Apakah dalam kare sayur ini ada daging babi atau alkoholnya?" },
      { speakerId: "tenin", speaker: "店員[てんいん]", gender: "female", jp: "確認[かくにん]して まいりますね。…お待[ま]たせしました。豚肉[ぶたにく]は 使[つか]って いませんが、スープに 動物[どうぶつ]性[せい]の 油[あぶら]が 使[つか]われて います。", tts: "かくにんして まいりますね。おまたせしました。ぶたにくは つかって いませんが、スープに どうぶつせいの あぶらが つかわれて います。", romaji: "Kakunin shite mairimasu ne. ...Omatase shimashita. Butaniku wa tsukatte imasen ga, suupu ni doubutsusei no abura ga tsukawarete imasu.", id: "Saya cek dulu ke dapur ya... Terima kasih sudah menunggu. Daging babi tidak dipakai, tapi kuahnya memakai minyak hewani.", note: "使われています = bentuk pasif (Bab 37) karena kuah dibuat dengan bahan tsb." },
      { speakerId: "fajar", speaker: "ファジャル", gender: "male", jp: "そうなんですね。では、シーフードの パスタは お酒[さけ]を 使[つか]わないで 作[つく]れますか。", tts: "そうなんですね。では、シーフードの パスタは おさけを つかわないで つくれますか。", romaji: "Sou nan desu ne. Dewa, shiifuudo no pasuta wa osake o tsukawanaide tsukuremasu ka.", id: "Oh begitu ya. Kalau begitu, apakah pasta seafood bisa dibuat tanpa memakai alkohol (mirin/wine)?", note: "～ないで (tanpa melakukan A, Bab 34) + 作れます (potensial Bab 27)." },
      { speakerId: "tenin", speaker: "店員[てんいん]", gender: "female", jp: "はい、白[しろ]ワインを 抜[ぬ]いて お作[つく]り できますよ。ただ、ちょっと 時間[じかん]が かかるかも しれません。", tts: "はい、しろワインを ぬいて おつくり できますよ。ただ、ちょっと じかんが かかるかも しれません。", romaji: "Hai, shiro wain o nuite otsukuri dekimasu yo. Tada, chotto jikan ga kakaru kamo shiremasen.", id: "Ya, bisa kami buatkan tanpa white wine kok. Cuma mungkin agak memakan waktu.", note: "～かもしれません (kemungkinan, Bab 32)." },
      { speakerId: "fajar", speaker: "ファジャル", gender: "male", jp: "はい、いくら 待[ま]っても かまいません。よろしく お願[ねが]いします！", tts: "はい、いくら まっても かまいません。よろしく おねがいします！", romaji: "Hai, ikura matte mo kamaimasen. Yoroshiku onegaishimasu!", id: "Ya, mau tunggu berapa lama pun tidak masalah. Mohon bantuannya!" }
    ],
    outro: { speaker: "ナレーター", gender: "female", tempo: "tenang", jp: "「～ないで 作[つく]れますか」や 「抜[ぬ]いて いただけませんか」は 外食[がいしょく]で とても 便利[べんり]です。", tts: "ないで つくれますか や ぬいて いただけませんか は がいしょくで とても べんりです。", romaji: "'~naide tsukuremasu ka' ya 'nuite itadakemasen ka' wa gaishoku de totemo benri desu.", id: "'Bisakah dibuat tanpa ~?' atau 'Bisakah dihilangkan ~nya?' sangat berguna saat makan di luar." },
    tips: ["Di restoran Jepang, bumbu dasar だし (kaldu) atau みりん (mirin mengandung alkohol) sering tersembunyi di menu sayur sekalipun—selalu cek!"],
    quiz: [
      {
        id: "sit07_q1",
        prompt: "野菜[やさい]カレーに ついて 正[ただ]しいのは どれですか。",
        promptRomaji: "Fakta apa yang benar mengenai menu kare sayur tadi?",
        sub: "Cek kalimat pelayan.",
        options: [
          { jp: "豚肉[ぶたにく]が たくさん 入[はい]っている", romaji: "butaniku ga takusan haitte iru" },
          { jp: "豚肉[ぶたにく]はないが、動物[どうぶつ]性[せい]の 油[あぶら]が 使[つか]われて いる", romaji: "butaniku wa nai ga, doubutsusei no abura ga tsukawarete iru" },
          { jp: "シーフードしか 入[はい]って いない", romaji: "shiifuudo shika haitte inai" },
          { jp: "すぐ 持[も]って 来[く]ることが できる", romaji: "sugu motte kuru koto ga dekiru" }
        ],
        answer: 1,
        quickAnswer: "Tidak ada daging babi langsung, namun kuahnya memakai minyak hewani (動物性の油).",
        explain: "Pelayan menjelaskan secara rinci agar tamu tidak salah makan kaldu/lemak hewani.",
        optionExplains: [
          "Salah: 豚肉は使っていません.",
          "Benar: minyak hewani masih dipakai di kuah kare.",
          "Salah: itu menu pasta di pilihan berikutnya.",
          "Salah: tidak membahas waktu penyajian kare."
        ]
      },
      {
        id: "sit07_q2",
        prompt: "ファジャルさんは 最終[さいしゅう]的[てき]に 何[なに]を 注文[ちゅうもん]しましたか。",
        promptRomaji: "Akhirnya Fajar memesan menu apa?",
        sub: "Cek pilihan setelah tahu kare ada minyak hewani.",
        options: [
          { jp: "野菜[やさい]カレー", romaji: "yasai karee" },
          { jp: "白[しろ]ワインを 抜[ぬ]いた シーフードパスタ", romaji: "shiro wain o nuita shiifuudo pasuta" },
          { jp: "豚肉[ぶたにく]の ラーメン", romaji: "butaniku no raamen" },
          { jp: "水[みず]だけ", romaji: "mizu dake" }
        ],
        answer: 1,
        quickAnswer: "Fajar memesan pasta seafood tanpa white wine (お酒を使わないで).",
        explain: "Koki bisa menghilangkan white wine dari pasta seafood meski butuh waktu sedikit lebih lama.",
        optionExplains: [
          "Salah: ditolak karena memakai minyak hewani.",
          "Benar: 「白ワインを抜いてお作りできます」.",
          "Salah: tidak ada ramen di dialog.",
          "Salah: ia bersedia menunggu pesanannya dimasak."
        ]
      },
      {
        id: "sit07_q3",
        prompt: "「確認[かくにん]して まいります」の 「まいります」は だれの 行動[こうどう]ですか。",
        promptRomaji: "Subjek kata まいります (Kenjougo) adalah siapa?",
        sub: "Aturan 謙譲語 Bab 50.",
        options: [
          { jp: "店員[てんいん] (自分[じぶん]側[がわ])", romaji: "ten'in (jibun-gawa)" },
          { jp: "お客[きゃく]さん (相手[あいて])", romaji: "okyakusan (aite)" },
          { jp: "厨房[ちゅうぼう]の お客[きゃく]さん", romaji: "chuubou no okyakusan" },
          { jp: "近所[きんじょ]の 店[みせ]", romaji: "kinjo no mise" }
        ],
        answer: 0,
        quickAnswer: "まいります adalah Kenjougo dari 行きます/来ます, selalu dipakai untuk aksi diri sendiri.",
        explain: "Pelayan merendahkan tindakannya sendiri saat pergi ke dapur mengecek lalu kembali.",
        optionExplains: [
          "Benar: Kenjougo hanya untuk diri/pihak pembicara.",
          "Salah: untuk lawan bicara dipakai Sonkeigo (いらっしゃいます).",
          "Salah: tidak ada tamu lain di dapur.",
          "Salah: tidak masuk akal."
        ]
      }
    ]
  },
  {
    id: "sit-08",
    no: 8,
    category: "Kerja & Senpai",
    title: "先輩[せんぱい]への 質問[しつもん] — Belajar Prosedur Baru dari Senpai",
    scene: "Dina menanyakan cara mengoperasikan mesin baru kepada Senpai menggunakan ～てみる dan ～ようにしています.",
    grammarFocus: "～てみます · ～とおりに · ～ようにしています",
    roles: [
      { id: "dina", name: "ディナ", label: "Dina · Junior", gender: "female", avatar: "👩‍🔧", tempo: "normal" },
      { id: "senpai", name: "高橋[たかはし]先輩[せんぱい]", label: "Senpai Takahashi · Wanita", gender: "female", avatar: "🧑‍🏫", tempo: "normal" }
    ],
    intro: { speaker: "ナレーター (Situasi N4 #8)", gender: "female", tempo: "tenang", jp: "状況[じょうきょう]8、先輩[せんぱい]との 会話[かいわ]。手順[てじゅん]の 習[なら]い方[かた]と メモの 取[と]り方[かた]を 聞[き]きましょう。", tts: "じょうきょうはち、せんぱいとの かいわ。てじゅんの ならいかたと メモの とりかたを ききましょう。", romaji: "Joukyou 8, Senpai to no kaiwa. Tejun no naraikata to memo no torikata o kikimashou.", id: "Situasi 8: Tanya Prosedur ke Senpai. Simak cara bertanya langkah kerja dan mencatat." },
    lines: [
      { speakerId: "dina", speaker: "ディナ", gender: "female", jp: "先輩[せんぱい]、さっき 教[おし]えて いただいた とおりに やって みたんですが、これで 合[あ]って いますか。", tts: "せんぱい、さっき おしえて いただいた とおりに やって みたんですが、これで あって いますか。", romaji: "Senpai, sakki oshiete itadaita toori ni yatte mita n desu ga, kore de atte imasu ka.", id: "Senpai, barusan saya sudah coba melakukan sesuai yang diajarkan, apakah ini sudah benar?", note: "～とおりに (sesuai cara Bab 34) + ～てみる (coba Bab 40)." },
      { speakerId: "senpai", speaker: "高橋[たかはし]", gender: "female", jp: "うん、バッチリだよ！でも、最後[さいご]に ロックを 確認[かくにん]する のを 忘[わす]れないで ね。", tts: "うん、バッチリだよ！でも、さいごに ロックを かくにんする のを わすれないで ね。", romaji: "Un, batchiri da yo! Demo, saigo ni rokku o kakunin suru no o wasurenaide ne.", id: "Yap, mantap banget! Tapi terakhir jangan lupa cek penguncinya ya.", note: "～のを忘れないで (nominalisasi の Bab 38)." },
      { speakerId: "dina", speaker: "ディナ", gender: "female", jp: "はい！ミスを 減[へ]らす ために、メモを 見[み]ながら 指[ゆび]差し[さし] 確認[かくにん]する ように して います。", tts: "はい！ミスを へらす ために、メモを みながら ゆびさし かくにんする ように して います。", romaji: "Hai! Misu o herasu tame ni, memo o minagara yubisashi kakunin suru you ni shite imasu.", id: "Baik! Demi mengurangi kesalahan, saya membiasakan cek sambil tunjuk jari melihat catatan.", note: "～ようにしています = membiasakan diri secara sadar (Bab 36)." },
      { speakerId: "senpai", speaker: "高橋[たかはし]", gender: "female", jp: "それ、すごく いい 習慣[しゅうかん]だね。わからない ことが あれば、いつでも 聞[き]いて ね。", tts: "それ、すごく いい しゅうかんだね。わからない ことが あれば、いつでも きいて ね。", romaji: "Sore, sugoku ii shuukan da ne. Wakaranai koto ga areba, itsudemo kiite ne.", id: "Itu kebiasaan yang bagus banget lho. Kalau ada yang tidak dimengerti, tanya kapan saja ya." },
      { speakerId: "dina", speaker: "ディナ", gender: "female", jp: "ありがとう ございます。もう 一度[いちど] 練習[れんしゅう]して おきます。", tts: "ありがとう ございます。もう いちど れんしゅうして おきます。", romaji: "Arigatou gozaimasu. Mou ichido renshuu shite okimasu.", id: "Terima kasih. Saya akan berlatih sekali lagi untuk persiapan." }
    ],
    outro: { speaker: "ナレーター", gender: "female", tempo: "tenang", jp: "「やって みます」や 「～ように しています」は 新人[しんじん]の やる気[き]が よく 伝[つた]わる 表現[ひょうげん]です。", tts: "やって みます や ように しています は しんじんの やるきが よく つたわる ひょうげんです。", romaji: "'Yatte mimasu' ya '~you ni shite imasu' wa shinjin no yaruki ga yoku tsutawaru hyougen desu.", id: "Ungkapan '~te mimasu' dan '~you ni shite imasu' menunjukkan semangat belajar yang baik." },
    tips: ["指差し確認 (yubisashi kakunin / menunjuk sambil mengecek) adalah budaya keselamatan wajib di pabrik dan transportasi Jepang."],
    quiz: [
      {
        id: "sit08_q1",
        prompt: "高橋[たかはし]先輩[せんぱい]の アドバイスは 何[なん]ですか。",
        promptRomaji: "Apa nasihat yang diberikan Senpai Takahashi?",
        sub: "Perhatikan kalimat yang memakai のを忘れないで.",
        options: [
          { jp: "ロックを 確認[かくにん]する のを 忘[わす]れない こと", romaji: "rokku o kakunin suru no o wasurenai koto" },
          { jp: "メモを 見[み]ないで 仕事[しごと]する こと", romaji: "memo o minaide shigoto suru koto" },
          { jp: "自分[じぶん]だけの 方法[ほうほう]に 変[か]える こと", romaji: "jibun dake no houhou ni kaeru koto" },
          { jp: "練習[れんしゅう]を やめる こと", romaji: "renshuu o yameru koto" }
        ],
        answer: 0,
        quickAnswer: "Senpai mengingatkan: 「最後にロックを確認するのを忘れないでね」.",
        explain: "Meski langkah Dina sudah benar, ia tidak boleh lupa mengecek pengunci di langkah terakhir.",
        optionExplains: [
          "Benar: persis seperti pesan Senpai di baris kedua.",
          "Salah: Senpai justru memuji kebiasaan Dina melihat catatan.",
          "Salah: Dina mengikuti sesuai yang diajarkan (とおりに).",
          "Salah: Dina berinisiatif latihan sekali lagi."
        ]
      },
      {
        id: "sit08_q2",
        prompt: "ディナさんが 毎日[まいにち] 心が[こころが]けて いる 習慣[しゅうかん]は どれですか。",
        promptRomaji: "Kebiasaan baik apa yang sedang dibiasakan Dina?",
        sub: "Pola ～ようにしています Bab 36.",
        options: [
          { jp: "メモを 見[み]ながら 指[ゆび]差し[さし] 確認[かくにん]を する", romaji: "memo o minagara yubisashi kakunin o suru" },
          { jp: "先輩[せんぱい]の 前[まえ]で だけ 練習[れんしゅう]する", romaji: "senpai no mae de dake renshuu suru" },
          { jp: "機械[きかい]を 使[つか]わない ように する", romaji: "kikai o tsukawanai you ni suru" },
          { jp: "毎日[まいにち] 残業[ざんぎょう]する ように する", romaji: "mainichi zangyou suru you ni suru" }
        ],
        answer: 0,
        quickAnswer: "Dina membiasakan diri melakukan penunjukan jari sambil melihat catatan.",
        explain: "～ながら (sambil, Bab 28) + ～ようにしています (membiasakan, Bab 36).",
        optionExplains: [
          "Benar: langsung diucapkan untuk mengurangi kesalahan (ミスを減らすために).",
          "Salah: tidak disebut hanya di depan Senpai.",
          "Salah: ia justru sedang melatih mengoperasikan mesin.",
          "Salah: tidak menyinggung lembur."
        ]
      },
      {
        id: "sit08_q3",
        prompt: "「教[おし]えて いただいた とおりに」の 「とおりに」の 意味[いみ]は どれですか。",
        promptRomaji: "Apa fungsi ～とおりに (Bab 34)?",
        sub: "Bentuk biasa lampau + とおりに.",
        options: [
          { jp: "～と まったく 同[おな]じ やり方[かた]で", romaji: "~to mattaku onaji yarikata de" },
          { jp: "～する 前[まえ]に 先[さき]に", romaji: "~suru mae ni saki ni" },
          { jp: "～しなくても いい", romaji: "~shinakute mo ii" },
          { jp: "～する つもりだ", romaji: "~suru tsumori da" }
        ],
        answer: 0,
        quickAnswer: "～とおりに berarti 'sama persis seperti / sesuai dengan'.",
        explain: "Bab 34 menggunakan とおりに untuk meniru cara yang diajarkan atau tertulis.",
        optionExplains: [
          "Benar: sesuai dengan cara yang diajarkan.",
          "Salah: sebelum ~ memakai 前に.",
          "Salah: tidak usah ~ memakai ～なくてもいい.",
          "Salah: niat memakai つもり."
        ]
      }
    ]
  },
  {
    id: "sit-09",
    no: 9,
    category: "Kasual Teman",
    title: "JLPTの 試験[しけん]と 引[ひ]っ越[こ]しの 相談[そうだん] — Curhat Kasual (タメ口)",
    scene: "Kenji dan Yoga mengobrol kasual di kafe tentang persiapan JLPT N4 dan gosip restoran baru dekat stasiun.",
    grammarFocus: "タメ口 · ～ばよかった · ～らしい / ～みたい",
    roles: [
      { id: "kenji", name: "ケンジ", label: "Kenji · Teman Jepang", gender: "male", avatar: "☕", tempo: "lincah" },
      { id: "yoga", name: "ヨガ", label: "Yoga · Teman Indonesia", gender: "male", avatar: "😎", tempo: "normal" }
    ],
    intro: { speaker: "ナレーター (Situasi N4 #9)", gender: "female", tempo: "tenang", jp: "状況[じょうきょう]9、友達[ともだち]との カジュアルな 会話[かいわ]。後悔[こうかい]や うわさの 表現[ひょうげん]を 聞[き]きましょう。", tts: "じょうきょうきゅう、ともだちとの カジュアルな かいわ。こうかいや うわさの ひょうげんを ききましょう。", romaji: "Joukyou 9, Tomodachi to no kajuaru na kaiwa. Koukai ya uwasa no hyougen o kikimashou.", id: "Situasi 9: Obrolan Kasual Teman. Simak ungkapan penyesalan dan kabar dalam bentuk biasa." },
    lines: [
      { speakerId: "kenji", speaker: "ケンジ", gender: "male", jp: "ヨガ、来月[らいげつ]の JLPT N4、受[う]ける つもり？", tts: "ヨガ、らいげつの ジェイエルピーティー エヌよん、うける つもり？", romaji: "Yoga, raigetsu no JLPT N4, ukeru tsumori?", id: "Yoga, bulan depan berniat ikut JLPT N4?", note: "Kasual tanpa です setelah つもり (Bab 31)." },
      { speakerId: "yoga", speaker: "ヨガ", gender: "male", jp: "うん、その つもり。でも、漢字[かんじ]が まだ 覚[おぼ]えられなくて さ。もっと 早[はや]く 始[はじ]めれば よかったよ。", tts: "うん、その つもり。でも、かんじが まだ おぼえられなくて さ。もっと はやく はじめれば よかったよ。", romaji: "Un, sono tsumori. Demo, kanji ga mada oboerarenakute sa. Motto hayaku hajimereba yokatta yo.", id: "Iya, niatnya gitu. Tapi kanjinya masih susah dihafal nih. Harusnya dulu mulai lebih awal ya.", note: "～ばよかった = penyesalan 'seharusnya dulu ~' (Bab 35)." },
      { speakerId: "kenji", speaker: "ケンジ", gender: "male", jp: "まだ 1か月[いっかげつ] あるから 間に合[まにあ]う はずだよ。毎日[まいにち] 5個[ごこ]ずつ 書[か]けば？", tts: "まだ いっかげつ あるから まにあう はずだよ。まいにち ごこずつ かけば？", romaji: "Mada ikkagetsu aru kara maniau hazu da yo. Mainichi goko zutsu kakeba?", id: "Kan masih ada 1 bulan jadi pasti keburu kok. Gimana kalau nulis 5 huruf tiap hari?", note: "～ば？ di akhir kalimat kasual berarti memberi saran ringan." },
      { speakerId: "yoga", speaker: "ヨガ", gender: "male", jp: "そう だね！ところで、駅前[えきまえ]に 新[あたら]しい カフェが できたらしいよ。すごく おいしいって。", tts: "そう だね！ところで、えきまえに あたらしい カフェが できたらしいよ。すごく おいしいって。", romaji: "Sou da ne! Tokoro de, ekimae ni atarashii kafee ga dekita rashii yo. Sugoku oishii tte.", id: "Bener juga ya! Ngomong-ngomong, katanya di depan stasiun buka kafe baru lho. Katanya enak banget." },
      { speakerId: "kenji", speaker: "ケンジ", gender: "male", jp: "えっ、行[い]って みたい！試験[しけん]が 終[お]わったら、一緒[いっしょ]に 行[い]こうよ。", tts: "えっ、いって みたい！しけんが おわったら、いっしょに いこうよ。", romaji: "E', itte mitai! Shiken ga owattara, issho ni ikou yo.", id: "Wah, pengin nyoba ke sana! Kalau ujiannya kelar, ayo bareng!", note: "行こう = bentuk ajakan kasual 意向形 (Bab 31)." }
    ],
    outro: { speaker: "ナレーター", gender: "female", tempo: "tenang", jp: "「～ば よかった」は 友達[ともだち]との 会話[かいわ]でも とても よく 出[で]て きます。", tts: "ば よかった は ともだちとの かいわでも とても よく でて きます。", romaji: "'-ba yokatta' wa tomodachi to no kaiwa de mo totemo yoku dete kimasu.", id: "'~ba yokatta' sangat sering muncul dalam obrolan kasual sehari-hari." },
    tips: ["Akhiran ～って di percakapan santai sering menggantikan kabar angin ～そうです/と聞きました."],
    quiz: [
      {
        id: "sit09_q1",
        prompt: "ヨガさんが 後悔[こうかい]している ことは 何[なん]ですか。",
        promptRomaji: "Apa hal yang disesali Yoga?",
        sub: "Lihat kalimat ～ばよかった.",
        options: [
          { jp: "もっと 早[はや]く 漢字[かんじ]の 勉強[べんきょう]を 始[はじ]めなかった こと", romaji: "motto hayaku kanji no benkyou o hajimenakatta koto" },
          { jp: "試験[しけん]に 申[もう]し込[こ]まなかった こと", romaji: "shiken ni moushikomanakatta koto" },
          { jp: "カフェへ 一人[ひとり]で 行[い]った こと", romaji: "kafee e hitori de itta koto" },
          { jp: "ケンジさんと ケンカした こと", romaji: "Kenji-san to kenka shita koto" }
        ],
        answer: 0,
        quickAnswer: "「もっと早く始めればよかった」 berarti menyesal tidak mulai belajar kanji lebih awal.",
        explain: "Pola V-ばよかった mengungkapkan penyesalan atas hal yang tidak dilakukan.",
        optionExplains: [
          "Benar: Yoga merasa belum hafal kanji dan menyesal tidak mulai lebih cepat.",
          "Salah: ia sudah berniat ikut ujian bulan depan.",
          "Salah: kafe baru saja buka dan belum dikunjungi.",
          "Salah: mereka mengobrol akrab."
        ]
      },
      {
        id: "sit09_q2",
        prompt: "ケンジさんの アドバイスは どれですか。",
        promptRomaji: "Apa saran dari Kenji?",
        sub: "Perhatikan kalimat berakhiran ～ば？.",
        options: [
          { jp: "毎日[まいにち] 5個[ごこ]ずつ 漢字[かんじ]を 書[か]く こと", romaji: "mainichi goko zutsu kanji o kaku koto" },
          { jp: "来年[らいねん]まで 試験[しけん]を 休[やす]む こと", romaji: "rainen made shiken o yasumu koto" },
          { jp: "カフェで アルバイトする こと", romaji: "kafee de arubaito suru koto" },
          { jp: "漢字[かんじ]は あきらめる こと", romaji: "kanji wa akirameru koto" }
        ],
        answer: 0,
        quickAnswer: "「毎日5個ずつ書けば？」= Bagaimana kalau menulis 5 kanji setiap hari?",
        explain: "Kenji menyarankan latihan menulis 5 huruf per hari karena masih ada waktu 1 bulan.",
        optionExplains: [
          "Benar: langsung diucapkan Kenji sebagai saran.",
          "Salah: ia optimistis Yoga masih sempat bulan depan.",
          "Salah: kafe hanya dibahas untuk dikunjungi setelah ujian.",
          "Salah: Kenji menyemangati, bukan menyuruh menyerah."
        ]
      },
      {
        id: "sit09_q3",
        prompt: "二人は いつ 新[あたら]しい カフェへ 行[い]く 予定[よてい]ですか。",
        promptRomaji: "Kapan mereka berdua berencana pergi ke kafe baru?",
        sub: "Perhatikan kondisi ～たら (Bab 25/N4).",
        options: [
          { jp: "試験[しけん]が 終[お]わった あとで", romaji: "shiken ga owatta ato de" },
          { jp: "今日[きょう]の 夜[よる]", romaji: "kyou no yoru" },
          { jp: "試験[しけん]の 前[まえ]の 日[ひ]", romaji: "shiken no mae no hi" },
          { jp: "来年[らいねん]の 春[はる]", romaji: "rainen no haru" }
        ],
        answer: 0,
        quickAnswer: "「試験が終わったら、一緒に行こうよ」= setelah ujian selesai.",
        explain: "Klausa berakhir -たら menyatakan waktu sesudah syarat/ujian berakhir.",
        optionExplains: [
          "Benar: akan merayakan setelah ujian selesai.",
          "Salah: tidak ada ajakan malam ini.",
          "Salah: sebelum ujian justru fokus belajar kanji.",
          "Salah: ujian dilakukan bulan depan, bukan musim semi tahun depan."
        ]
      }
    ]
  },
  {
    id: "sit-10",
    no: 10,
    category: "Telepon & Keigo",
    title: "会社[かいしゃ]への 電話[でんわ]予約[よやく] — Menelepon Resmi dengan Keigo",
    scene: "Tama menelepon perusahaan mitra memakai 尊敬語 & 謙譲語 (Bab 49–50) untuk mengonfirmasi jadwal kunjungan.",
    grammarFocus: "～と申します · いらっしゃいますか · 伺います (Keigo Bab 49–50)",
    roles: [
      { id: "tama", name: "タマ", label: "Tama · Penelpon", gender: "male", avatar: "📞", tempo: "normal" },
      { id: "uketsuke", name: "田中[たなか]（受付[うけつけ]）", label: "Resepsionis Tanaka · Wanita (Sopan)", gender: "female", avatar: "👩‍💼", tempo: "tenang" }
    ],
    intro: { speaker: "ナレーター (Situasi N4 #10)", gender: "female", tempo: "tenang", jp: "状況[じょうきょう]10、ビジネス電話[でんわ]。尊敬語[そんけいご]と 謙譲語[けんじょうご]の 使[つか]い分[わ]けを 聞[き]きましょう。", tts: "じょうきょうじゅう、ビジネスでんわ。そんけいごと けんじょうごの つかいわけを ききましょう。", romaji: "Joukyou 10, Bijinesu denwa. Sonkeigo to kenjougo no tsukaiwake o kikimashou.", id: "Situasi 10: Telepon Resmi Kantor. Simak pemakaian tepat Sonkeigo dan Kenjougo." },
    lines: [
      { speakerId: "uketsuke", speaker: "田中[たなか]", gender: "female", jp: "お電話[でんわ] ありがとう ございます。さくら貿易[ぼうえき]で ございます。", tts: "おでんわ ありがとう ございます。さくらぼうえきで ございます。", romaji: "Odenwa arigatou gozaimasu. Sakura Boueki de gozaimasu.", id: "Terima kasih sudah menelepon. Dengan Sakura Trading." },
      { speakerId: "tama", speaker: "タマ", gender: "male", jp: "いつも お世話[せわ]に なって おります。ABC社[しゃ]の タマと 申[もう]します。佐藤[さとう]部長[ぶちょう]は いらっしゃいますか。", tts: "いつも おせわに なって おります。エービーシーしゃの タマと もうします。さとうぶちょうは いらっしゃいますか。", romaji: "Itsumo osewa ni natte orimasu. ABC-sha no Tama to moushimasu. Satou-buchou wa irasshaimasu ka.", id: "Terima kasih atas kerja samanya selalu. Saya Tama dari PT ABC. Apakah Manajer Sato ada di tempat?", note: "申します (Kenjougo diri) vs いらっしゃいます (Sonkeigo lawan)." },
      { speakerId: "uketsuke", speaker: "田中[たなか]", gender: "female", jp: "大変[たいへん] 申[もう]し訳[わけ] ございません。佐藤[さとう]は ただいま 会議[かいぎ]に 出[で]て おりまして、15時[じ]ごろ 戻[もど]る 予定[よてい]でございます。", tts: "たいへん もうしわけ ございません。さとうは ただいま かいぎに でて おりまして、じゅうごじごろ もどる よていでございます。", romaji: "Taihen moushiwake gozaimasen. Satou wa tadaima kaigi ni dete orimashite, juugoji goro modoru yotei de gozaimasu.", id: "Mohon maaf sekali. Pak Sato saat ini sedang rapat, rencananya kembali sekitar pukul 15.00.", note: "Atasan sendiri ke pihak luar disebut tanpa '-san' + おります (Kenjougo)." },
      { speakerId: "tama", speaker: "タマ", gender: "male", jp: "さようでございますか。では、明日[あした]の 午前[ごぜん] 10時[じ]に 御社[おんしゃ]へ 伺[うかが]っても よろしいでしょうか。", tts: "さようでございますか。では、あしたの ごぜん じゅうじに おんしゃへ うかがっても よろしいでしょうか。", romaji: "Sayou de gozaimasu ka. Dewa, ashita no gozen juuji ni onsha e ukagatte mo yoroshii deshou ka.", id: "Oh begitu ya. Kalau begitu, apakah boleh besok pukul 10 pagi saya berkunjung ke kantor Anda?", note: "伺います = Kenjougo dari 行きます (Bab 50); 御社 (bahasa lisan)." },
      { speakerId: "uketsuke", speaker: "田中[たなか]", gender: "female", jp: "はい、佐藤[さとう]に 伝[つた]えて おきます。では、明日[あした] お待[ま]ちして おります。", tts: "はい、さとうに つたえて おきます。では、あした おまちして おります。", romaji: "Hai, Satou ni tsutaete okimasu. Dewa, ashita omachishite orimasu.", id: "Baik, saya sampaikan kepada Pak Sato. Kalau begitu kami tunggu kehadirannya besok." }
    ],
    outro: { speaker: "ナレーター", gender: "female", tempo: "tenang", jp: "電話[でんわ]では 相手[あいて]の 会社[かいしゃ]を 「御社[おんしゃ]」、自分[じぶん]の 行動[こうどう]を 「伺[うかが]います」と 言[い]います。", tts: "でんわでは あいての かいしゃを おんしゃ、じぶんの こうどうを うかがいます と いいます。", romaji: "Denwa de wa aite no kaisha o 'onsha', jibun no koudou o 'ukagaimasu' to iimasu.", id: "Dalam telepon, perusahaan lawan disebut 御社 (onsha) dan aksi berkunjung disebut 伺います (ukagaimasu)." },
    tips: ["Saat menelepon ke perusahaan luar, jangan menambahkan -さん / gelar 部長 saat menyebut atasan internal kita sendiri (pakai 「佐藤は…」)."],
    quiz: [
      {
        id: "sit10_q1",
        prompt: "田中[たなか]さんが 社外[しゃがい]の タマさんに 対[たい]して 「佐藤[さとう]は 出て おりまして」と 言[い]った 理由[りゆう]は 何[なん]ですか。",
        promptRomaji: "Mengapa Tanaka tidak memakai -部長 dan memakai おります untuk Pak Sato?",
        sub: "Aturan 内/外 (Uchi vs Soto) dalam Keigo Bab 50.",
        options: [
          { jp: "社外[しゃがい]の 人[ひと]には 自社[じしゃ]の 人[ひと]に 敬称[けいしょう]を つけず 謙譲語[けんじょうご]を 使[つか]うから", romaji: "shagai no hito ni wa jisha no hito ni keishou o tsukezu kenjougo o tsukau kara" },
          { jp: "田中[たなか]さんが 佐藤[さとう]部長[ぶちょう]より 偉[えら]いから", romaji: "Tanaka-san ga Satou-buchou yori erai kara" },
          { jp: "佐藤[さとう]さんは アルバイトだから", romaji: "Satou-san wa arubaito dakara" },
          { jp: "うっかり 敬語[けいご]を 忘[わす]れたから", romaji: "ukkari keigo o wasureta kara" }
        ],
        answer: 0,
        quickAnswer: "Atasan satu perusahaan dianggap pihak dalam (内) sehingga disebut tanpa gelar + Kenjougo ke pihak luar.",
        explain: "Ini aturan inti bisnis Jepang: menyebut staf/atasan sendiri ke klien tidak memakai -san/-buchou.",
        optionExplains: [
          "Benar: etiket bisnis 内/外 memakai 謙譲語 ke pihak luar.",
          "Salah: resepsionis tetap menghormati atasan di dalam kantor, tapi ke luar mengikuti aturan 内.",
          "Salah: jabatannya 部長 (Manajer).",
          "Salah: kalimat Tanaka sudah sangat sopan memakai おります・ございます."
        ]
      },
      {
        id: "sit10_q2",
        prompt: "タマさんの 「明日[あした] 10時[じ]に 伺[うかが]っても よろしいでしょうか」の 意味[いみ]は どれですか。",
        promptRomaji: "Apa makna kata 伺います (Bab 50)?",
        sub: "Kenjougo untuk pergi/berkunjung.",
        options: [
          { jp: "明日[あした] 10時[じ]に そちらへ 行[い]っても いいですか", romaji: "ashita 10-ji ni sochira e itte mo ii desu ka" },
          { jp: "明日[あした] 10時[じ]に 来[き]て ください", romaji: "ashita 10-ji ni kite kudasai" },
          { jp: "明日[あした] 10時[じ]に 見[み]ても いいですか", romaji: "ashita 10-ji ni mite mo ii desu ka" },
          { jp: "明日[あした] 10時[じ]に 食[た]べても いいですか", romaji: "ashita 10-ji ni tabete mo ii desu ka" }
        ],
        answer: 0,
        quickAnswer: "伺います (うかがいます) adalah bentuk merendah diri (謙譲語) dari 行きます atau 聞きます.",
        explain: "Tama meminta izin dengan sangat sopan untuk berkunjung ke Sakura Trading esok pukul 10.",
        optionExplains: [
          "Benar: mengunjungi kantor lawan bicara.",
          "Salah: menyuruh orang lain datang bukan memakai 伺う.",
          "Salah: merendah diri dari 見る adalah 拝見します.",
          "Salah: merendah diri dari 食べる adalah いただきます."
        ]
      },
      {
        id: "sit10_q3",
        prompt: "タマさんが 電話[でんわ]を かけた とき、佐藤[さとう]部長[ぶちょう]は 何[なに]を して いましたか。",
        promptRomaji: "Apa yang sedang dilakukan Manajer Sato saat Tama menelepon?",
        sub: "Simak jawaban resepsionis.",
        options: [
          { jp: "会議[かいぎ]に 出[で]て いた", romaji: "kaigi ni dete ita" },
          { jp: "もう 帰宅[きたく]して いた", romaji: "mou kitaku shite ita" },
          { jp: "昼[ひる]ごはんを 食[た]べて いた", romaji: "hirugohan o tabete ita" },
          { jp: "インドネシアへ 出張[しゅっちょう]して いた", romaji: "Indoneshia e shucchou shite ita" }
        ],
        answer: 0,
        quickAnswer: "「ただいま会議に出ておりまして」= sedang menghadiri rapat sampai sekitar jam 15.00.",
        explain: "Manajer Sato dijadwalkan kembali pukul 15.00 setelah rapat selesai.",
        optionExplains: [
          "Benar: sedang rapat (会議に出ております).",
          "Salah: ia kembali pukul 15.00.",
          "Salah: tidak sedang makan siang.",
          "Salah: tidak ada info perjalanan dinas ke Indonesia."
        ]
      }
    ]
  }
];
