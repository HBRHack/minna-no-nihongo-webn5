/* MODUL LENGKAP MINNA NO NIHONGO II (N4) BAB 31 – 35 — EDISI 2 (第2版) */
window.MNN_N4_MODULES = window.MNN_N4_MODULES || [];
window.MNN_N4_MODULES.push(
  {
    "num": 31,
    "block": "31-35",
    "ed": [2],
    "title": "Bentuk Maksud (意向形), Niat (つもり), & Jadwal (予定)",
    "shortSummary": "Konjugasi Bentuk Maksud (意向形), rencana hati V-意向形 + と思っています, tekad V-辞書形/ない形 + つもりです, jadwal 予定です, serta まだ～ていません.",
    "cheatSheet": {
      "title": "Cheat Sheet Bab 31: Konjugasi 意向形 & Pembeda つもり vs 予定",
      "takeaway": "意向形 + と思っています selalu POSITIF; untuk niat negatif pakai 「V-ない + つもりです」!",
      "tables": [
        {
          "heading": "1. Rumus Konjugasi Bentuk Maksud (意向形)",
          "headers": ["Golongan", "Aturan", "Contoh"],
          "rows": [
            ["Golongan I", "Vokal -i → -o + う", "書[か]きます → 書[か]こう ｜ 習[なら]います → 習[なら]おう"],
            ["Golongan II", "ます → よう", "食[た]べます → 食[た]べよう ｜ 見[み]ます → 見[み]よう"],
            ["Golongan III", "Tak beraturan", "します → しよう ｜ 来[き]ます → 来[こ]よう (koyou)"]
          ]
        }
      ]
    },
    "lab": {
      "id": "lab_ikoukei",
      "title": "Lab Konjugasi Bab 31: Bentuk Maksud (意向形)",
      "items": [
        { "group": "I", "base": "書[か]きます", "volitional": "書[か]こう", "intention": "書[か]こうと 思[おも]っています", "note": "ki → ko + u" },
        { "group": "I", "base": "習[なら]います", "volitional": "習[なら]おう", "intention": "習[なら]おうと 思[おも]っています", "note": "i → o + u (Ed. 2!)" },
        { "group": "I", "base": "泳[およ]ぎます", "volitional": "泳[およ]ごう", "intention": "泳[およ]ごうと 思[おも]っています", "note": "gi → go + u" },
        { "group": "II", "base": "食[た]べます", "volitional": "食[た]べよう", "intention": "食[た]べようと 思[おも]っています", "note": "masu → you" },
        { "group": "II", "base": "続[つづ]けます", "volitional": "続[つづ]けよう", "intention": "続[つづ]けようと 思[おも]っています", "note": "masu → you" },
        { "group": "III", "base": "します", "volitional": "しよう", "intention": "しようと 思[おも]っています", "note": "Tak beraturan" },
        { "group": "III", "base": "来[き]ます", "volitional": "来[こ]よう", "intention": "来[こ]ようと 思[おも]っています", "note": "Baca: koyou!" }
      ]
    },
    "grammar": [
      {
        "num": "POIN 01",
        "title": "Rencana Hati yang Berlangsung: V-意向形 + と 思っています",
        "formula": "V-意向形 + と 思[おも]っています",
        "formulaRomaji": "V-ikoukei + to omotte imasu",
        "formulaId": "Berencana / berpikir untuk melakukan V (sudah dipikirkan dan masih dipikirkan).",
        "explain": "Dipakai untuk menyatakan niat pribadi maupun niat orang ketiga. Untuk niat yang baru terlintas detik itu, gunakan ～と思います.",
        "examples": [
          { "jp": "土曜日[どようび]から 料理[りょうり]を 習[なら]おうと 思[おも]っています。", "romaji": "Doyoubi kara ryouri o naraou to omotte imasu.", "id": "Mulai hari Sabtu saya berencana belajar memasak." }
        ],
        "trap": "Bentuk maksud tidak pernah dinegatifkan di depan と 思っています!"
      },
      {
        "num": "POIN 02",
        "title": "Tekad Pribadi (つもりです) vs Jadwal Resmi (予定です)",
        "formula": "V-辞書形 / V-ない形 + つもりです   |   V-辞書形 / N の + 予定[よてい]です",
        "formulaRomaji": "V-jisho / V-nai + tsumori desu | V-jisho / N no + yotei desu",
        "formulaId": "Tekad bulat pribadi (atau berniat tidak melakukan) vs Jadwal tetap.",
        "explain": "つもりです menekankan tekad subjek, sedangkan 予定です dipakai untuk jadwal perjalanan, rapat, atau kalender.",
        "examples": [
          { "jp": "月[つき]に 2、3回[かい] 家[いえ]へ 帰[かえ]る つもりです。", "romaji": "Tsuki ni ni, sankai ie e kaeru tsumori desu.", "id": "Saya berniat pulang ke rumah 2–3 kali sebulan." },
          { "jp": "来年[らいねん]の 3月[がつ]に 卒業[そつぎょう]する 予定[よてい]です。", "romaji": "Rainen no sangatsu ni sotsugyou suru yotei desu.", "id": "Dijadwalkan lulus bulan Maret tahun depan." }
        ],
        "trap": "Kata kerja untuk 予定です wajib Bentuk Kamus (bukan Bentuk Maksud)!"
      }
    ]
  },

  {
    "num": 32,
    "block": "31-35",
    "ed": [2],
    "title": "Saran (～ほうがいいです) & Dugaan (～でしょう / ～かもしれません)",
    "shortSummary": "Memberi nasihat V-た形 / V-ない形 + ほうがいいです serta tingkat keyakinan dugaan ～でしょう dan ～かもしれません.",
    "cheatSheet": {
      "title": "Cheat Sheet Bab 32: V-た vs V-ない & Aturan Dugaan",
      "takeaway": "Saran positif WAJIB pakai V-た (bukan kamus); N & KS-な membuang だ sebelum でしょう/かもしれません!",
      "tables": [
        {
          "heading": "1. Ringkasan Saran & Dugaan",
          "headers": ["Pola", "Rumus Sambung", "Contoh"],
          "rows": [
            ["Saran (+)", "V-た形 + ほうが いいです", "病院[びょういん]へ 行[い]った ほうが いいです"],
            ["Saran (-)", "V-ない形 + ほうが いいです", "無理[むり]を しない ほうが いいです"],
            ["Dugaan Yakin (~75%)", "Bentuk Biasa (tanpa だ) + でしょう", "あしたは 晴[は]れでしょう"],
            ["Kemungkinan (~40%)", "Bentuk Biasa (tanpa だ) + かもしれません", "熱[ねつ]が あるかも しれません"]
          ]
        }
      ]
    },
    "grammar": [
      {
        "num": "POIN 01",
        "title": "Memberi Saran / Nasihat: V-た形 / V-ない形 + ほうがいいです",
        "formula": "(+) V-た形 + ほうが いいです   |   (-) V-ない形 + ほうが いいです",
        "formulaRomaji": "(+) V-ta hou ga ii desu | (-) V-nai hou ga ii desu",
        "formulaId": "Sebaiknya melakukan V / Sebaiknya jangan melakukan V.",
        "explain": "Dipakai untuk menyarankan pilihan yang dianggap paling baik bagi lawan bicara (sering soal kesehatan atau studi).",
        "examples": [
          { "jp": "すぐ 病院[びょういん]へ 行[い]った ほうが いいですよ。", "romaji": "Sugu byouin e itta hou ga ii desu yo.", "id": "Sebaiknya segera pergi ke rumah sakit lho." },
          { "jp": "今夜[こんや]は 遅[おそ]くまで 残業[ざんぎょう]しない ほうが いいです。", "romaji": "Kon'ya wa osoku made zangyou shinai hou ga ii desu.", "id": "Malam ini sebaiknya jangan lembur sampai larut." }
        ],
        "trap": "Untuk saran positif, JANGAN gunakan Bentuk Kamus (行くほうがいい ✕ → 行ったほうがいい ✓)."
      },
      {
        "num": "POIN 02",
        "title": "Perkiraan & Kemungkinan: ～でしょう vs ～かもしれません",
        "formula": "[V / KS-い (Biasa) / N / KS-な (tanpa だ)] + でしょう / かもしれません",
        "formulaRomaji": "...deshou (~75% yakin) | ...kamo shiremasen (~40% mungkin)",
        "formulaId": "Sepertinya... (dugaan kuat) vs Mungkin saja... (kemungkinan).",
        "explain": "でしょう lebih yakin berdasarkan perkiraan/data (cuaca/jadwal); かもしれません sering disertai kata keterangan もしかしたら.",
        "examples": [
          { "jp": "もしかしたら、インフルエンザかも しれません。", "romaji": "Moshikashitara, infuruenza kamo shiremasen.", "id": "Jangan-jangan mungkin saja flu berat." }
        ],
        "trap": "Baik でしょう maupun かもしれません SAMA-SAMA membuang だ untuk Kata Benda & KS-な positif non-lampau."
      }
    ]
  },

  {
    "num": 33,
    "block": "31-35",
    "ed": [2],
    "title": "Perintah (命令形), Larangan (禁止形), & Menyampaikan Pesan",
    "shortSummary": "Konjugasi Bentuk Perintah & Larangan, membaca papan tulisan (～と書いてあります / 読みます / という意味です), serta kutipan pesan.",
    "cheatSheet": {
      "title": "Cheat Sheet Bab 33: 命令形・禁止形 & Kutipan Rambu",
      "takeaway": "禁止形 paling gampang: Bentuk Kamus + な untuk SEMUA golongan!",
      "tables": [
        {
          "heading": "1. Tabel Konjugasi Perintah & Larangan",
          "headers": ["Golongan", "命令形 (Perintah!)", "禁止形 (Jangan!)"],
          "rows": [
            ["Golongan I", "Vokal -i → -e (書[か]け / 走[はし]れ)", "V-辞書形 + な (書[か]くな / 走[はし]るな)"],
            ["Golongan II", "ます → ろ (見[み]ろ / 食[た]べろ)", "V-辞書形 + な (見[み]るな / 食[た]べるな)"],
            ["Golongan III", "しろ ｜ 来[こ]い (koi)", "するな ｜ 来[く]るな (kuru na)"]
          ]
        }
      ]
    },
    "lab": {
      "id": "lab_meirei_kinshi",
      "title": "Lab Konjugasi Bab 33: Perintah (命令形) & Larangan (禁止形)",
      "items": [
        { "group": "I", "base": "逃[に]げます → 走[はし]ります", "imperative": "走[はし]れ", "prohibitive": "走[はし]るな", "note": "Grp I: ri → re" },
        { "group": "I", "base": "入[はい]ります", "imperative": "入[はい]れ", "prohibitive": "入[はい]るな", "note": "Grp I: ri → re" },
        { "group": "II", "base": "逃[に]げます", "imperative": "逃[に]げろ", "prohibitive": "逃[に]げるな", "note": "Grp II: masu → ro" },
        { "group": "II", "base": "止[と]めます", "imperative": "止[と]めろ", "prohibitive": "止[と]めるな", "note": "Grp II: masu → ro" },
        { "group": "III", "base": "します", "imperative": "しろ", "prohibitive": "するな", "note": "Tak beraturan" },
        { "group": "III", "base": "来[き]ます", "imperative": "来[こ]い", "prohibitive": "来[く]るな", "note": "Perintah: koi ｜ Larangan: kuru na" }
      ]
    },
    "grammar": [
      {
        "num": "POIN 01",
        "title": "Bentuk Perintah (命令形) & Larangan Keras (禁止形)",
        "formula": "Grp I(-e) / II(-ro) / III(しろ・来[こ]い)   |   V-辞書形 + な (Semua Golongan)",
        "formulaRomaji": "Meireikei vs V-jisho + na (Kinshikei)",
        "formulaId": "Perintah tegas & larangan keras (darurat, rambu, sorakan, atasan ke bawahan).",
        "explain": "Dipakai pada rambu peringatan, kondisi darurat (逃げろ!), sorakan pertandingan (頑張れ!), atau atasan/pria akrab.",
        "examples": [
          { "jp": "火事[かじ]だ！ 早[はや]く 逃[に]げろ！", "romaji": "Kaji da! Hayaku nigero!", "id": "Kebakaran! Cepat lari!" },
          { "jp": "危険[きけん]ですから、ここに 入[はい]るな。", "romaji": "Kiken desu kara, koko ni hairu na.", "id": "Karena berbahaya, jangan masuk ke sini!" }
        ],
        "trap": "Untuk Bentuk Larangan, jangan pakai bentuk -nai atau bentuk -i — wajib Bentuk KAMUS + な (例: 来るな, bukan 来ないな/来な)!"
      },
      {
        "num": "POIN 02",
        "title": "Membaca Tulisan, Mengartikan Rambu, & Titip Pesan",
        "formula": "～と 読[よ]みます / 書[か]いて あります   |   ～という 意味[いみ]です   |   ～と 伝[つた]えて いただけませんか",
        "formulaRomaji": "...to yomimasu / kaite arimasu | ...to iu imi desu | ...to tsutaete itadakemasen ka",
        "formulaId": "Dibaca ..., Tertulis ..., Artinya ..., & Tolong sampaikan pesan ....",
        "explain": "Sangat berguna saat membaca tanda kanji di Jepang atau menitipkan pesan lisan kepada pihak ketiga.",
        "examples": [
          { "jp": "「使用禁止[しようきんし]」は 「使[つか]うな」と いう 意味[いみ]です。", "romaji": "\"Shiyou kinshi\" wa \"tsukau na\" to iu imi desu.", "id": "'Shiyou kinshi' artinya 'jangan menggunakan'." }
        ],
        "trap": "Kutipan pesan pihak ketiga memakai Bentuk Biasa sebelum と 言っていました / 伝えて いただけませんか."
      }
    ]
  },

  {
    "num": 34,
    "block": "31-35",
    "ed": [2],
    "title": "Mengikuti Cara (～とおりに), Setelah (～あとで), & Tanpa (～ないで)",
    "shortSummary": "Meniru instruksi ～とおりに, urutan V-た形 + あとで vs 前に, serta dua fungsi V-て / V-ないで (kondisi menyertai & alternatif).",
    "cheatSheet": {
      "title": "Cheat Sheet Bab 34: とおりに, あとで, & ～ないで",
      "takeaway": "まえに pakai V-辞書形, sedangkan あとで WAJIB V-た形 atau N の! Tanpa V1 pakai V-ないで (bukan なくて).",
      "tables": [
        {
          "heading": "1. Tiga Pola Sambung Bab 34",
          "headers": ["Pola", "Bentuk Sebelumnya", "Contoh"],
          "rows": [
            ["～とおりに (sesuai)", "V-た形 / V-辞書形 / N の", "わたしが した とおりに / 説明書[せつめいしょ]の とおりに"],
            ["～あとで (setelah)", "V-た形 / N の", "お茶[ちゃ]を 飲[の]んだ あとで / 授業[じゅぎょう]の あとで"],
            ["～て / ～ないで (kondisi/pilih)", "V-て / V-ない形 + で", "しょうゆを つけないで 食[た]べます"]
          ]
        }
      ]
    },
    "grammar": [
      {
        "num": "POIN 01",
        "title": "Sama Persis Seperti Panduan: V-た / N の + とおりに",
        "formula": "V-た形 / V-辞書形 / N の + とおりに",
        "formulaRomaji": "V-ta / V-jisho / N no + toori ni",
        "formulaId": "Melakukan sesuatu persis seperti contoh atau buku panduan.",
        "explain": "Dipakai ketika melihat gerakan seseorang (したとおりに) atau membaca diagram/manual (図のとおりに).",
        "examples": [
          { "jp": "説明書[せつめいしょ]の とおりに 組[く]み 立[た]てました。", "romaji": "Setsumeisho no toori ni kumitatemashita.", "id": "Saya merakitnya sesuai dengan buku petunjuk." }
        ],
        "trap": "Jangan lupa partikel の untuk Kata Benda: 線のとおりに (✓), bukan 線とおりに (✕)!"
      },
      {
        "num": "POIN 02",
        "title": "Setelah (～あとで) & Tanpa / Alih-Alih (～ないで)",
        "formula": "V-た形 / N の + あとで   |   V1-ないで V2",
        "formulaRomaji": "V-ta / N no + ato de | V1-naide V2",
        "formulaId": "Setelah menyelesaikan V1 lalu melakukan V2 | Melakukan V2 tanpa melakukan V1.",
        "explain": "あとで selalu menggunakan bentuk lampau た atau の; ないで dipakai untuk keadaan menyertai tanpa V1 atau memilih V2 alih-alih V1.",
        "examples": [
          { "jp": "傘[かさ]を ささないで 歩[ある]いています。", "romaji": "Kasa o sasanaide aruite imasu.", "id": "Berjalan tanpa memakai payung." }
        ],
        "trap": "Untuk 'tanpa melakukan V1 lalu V2', WAJIB memakai ないで (bukan なくて sebab-akibat!)."
      }
    ]
  },

  {
    "num": 35,
    "block": "31-35",
    "ed": [2],
    "title": "Bentuk Bersyarat (条件形 ～ば), Rekomendasi (～なら), & ～ば～ほど",
    "shortSummary": "Konjugasi Bentuk Syarat ～ば untuk Golongan I/II/III/KS/N, meminta arahan Kata Tanya + V-ばいいですか, rekomendasi N なら, & semakin ～ば～ほど.",
    "cheatSheet": {
      "title": "Cheat Sheet Bab 35: Bentuk ～ば, よければ, & ～ば～ほど",
      "takeaway": "いい selalu berubah menjadi よければ! Di kalimat ～ば untuk aksi sengaja, predikat belakang dilarang berisi keinginan/perintah.",
      "tables": [
        {
          "heading": "1. Rumus Lengkap Bentuk Bersyarat",
          "headers": ["Jenis", "Aturan", "Contoh"],
          "rows": [
            ["Kata Kerja I", "Vokal -i → -e + ば", "行[い]きます → 行[い]けば ｜ 読[よ]みます → 読[よ]めば"],
            ["Kata Kerja II", "ます → れば", "食[た]べます → 食[た]べれば ｜ 見[み]ます → 見[み]れば"],
            ["Kata Kerja III", "Tak beraturan", "します → すれば ｜ 来[き]ます → 来[く]れば (kureba)"],
            ["Negatif / KS-い", "い → ければ", "安[やす]ければ ｜ いい → よければ (khusus!)"],
            ["KS-な / N", "Langsung + なら", "暇[ひま]なら ｜ 温泉[おんせん]なら"]
          ]
        }
      ]
    },
    "lab": {
      "id": "lab_joukenkei",
      "title": "Lab Konjugasi Bab 35: Bentuk Bersyarat (条件形 ～ば)",
      "items": [
        { "group": "I", "base": "行[い]きます", "ba": "行[い]けば", "neg_ba": "行[い]かなければ", "note": "ki → ke + ba" },
        { "group": "I", "base": "急[いそ]ぎます", "ba": "急[いそ]げば", "neg_ba": "急[いそ]がなければ", "note": "gi → ge + ba" },
        { "group": "II", "base": "見[み]ます", "ba": "見[み]れば", "neg_ba": "見[み]なければ", "note": "masu → reba" },
        { "group": "III", "base": "します", "ba": "すれば", "neg_ba": "しなければ", "note": "Tak beraturan" },
        { "group": "III", "base": "来[き]ます", "ba": "来[く]れば", "neg_ba": "来[こ]なければ", "note": "Baca: kureba!" },
        { "group": "KS-い", "base": "早[はや]い / いい", "ba": "早[はや]ければ / よければ", "neg_ba": "早[はや]くなければ / よくなければ", "note": "Pengecualian いい → よければ" }
      ]
    },
    "grammar": [
      {
        "num": "POIN 01",
        "title": "Syarat Logis & Tanya Arahan: ～ば / Kata Tanya + V-ば いいですか",
        "formula": "Syarat ～ば + Hasil logis   |   どこへ 行[い]けば いいですか",
        "formulaRomaji": "V-eba / Adj-kereba / N nara",
        "formulaId": "Jika kondisi terpenuhi maka hasil muncul | Sebaiknya melakukan apa/di mana?",
        "explain": "Bentuk syarat Bab 35 fokus pada kondisi kausal logis atau meminta petunjuk praktis.",
        "examples": [
          { "jp": "駅前[えきまえ]の 旅行社[りょこうしゃ]へ 行[い]けば わかりますよ。", "romaji": "Ekimae no ryokousha e ikeba wakarimasu yo.", "id": "Kalau pergi ke agen perjalanan di depan stasiun, nanti langsung tahu kok." }
        ],
        "trap": "Jangan ubah KS-い `いい` menjadi `いければ`! Selalu pakai `よければ`."
      },
      {
        "num": "POIN 02",
        "title": "Rekomendasi Topik (N なら) & Semakin (～ば ～ほど)",
        "formula": "N なら、～   |   [Bentuk ～ば] + [Kata Sama Bentuk Biasa] + ほど",
        "formulaRomaji": "N nara... | V-ba V-jisho hodo / Adj-kereba Adj-i hodo",
        "formulaId": "Kalau soal N itu... | Semakin A, semakin B.",
        "explain": "N なら menyambut kata benda dari lawan bicara untuk memberi saran; ～ば～ほど menyatakan perbandingan berbanding lurus.",
        "examples": [
          { "jp": "温泉[おんせん]なら、草津[くさつ]が いいですよ。", "romaji": "Onsen nara, Kusatsu ga ii desu yo.", "id": "Kalau soal pemandian air panas, Kusatsu bagus lho!" },
          { "jp": "予約[よやく]は 早[はや]ければ 早[はや]いほど いいですよ。", "romaji": "Yoyaku wa hayakereba hayai hodo ii desu yo.", "id": "Pemesanannya semakin cepat semakin baik lho!" }
        ],
        "trap": "Untuk KS-な pada pola semakin, bagian kedua wajib memakai な sebelum ほど (例: 簡単なら 簡単なほど いいです)."
      }
    ]
  }
);
