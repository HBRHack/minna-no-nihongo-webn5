/* Irodori A1 — Bank Uji Can-do Gelombang 2 (Bab 7–12 / Can-do 26–51) */
(function () {
  "use strict";

  const tests = {
    /* ================= BAB 7 ================= */
    "26": {
      candoNo: "26",
      lesson: 7,
      items: [
        {
          id: "c26-a",
          type: "type-answer",
          instruction: "Tulis jawabanmu dalam bahasa Jepang memakai kana.",
          scenario: "Kamu baru pindah ke rumah staf dua lantai. Senior memintamu memperkenalkan isi rumah.",
          prompt: "Perkenalkan: 'Di lantai 1 ada dapur. Di lantai 2 ada dua kamar.'",
          accepted: [
            "いっかいにだいどころがあります。にかいにへやがふたつあります。",
            "いっかいに だいどころが あります。にかいに へやが ふたつ あります。",
            "いっかいにだいどころがありますにかいにへやがふたつあります",
            "いっかいにだいどころがあって、にかいにへやがふたつあります。"
          ],
          answer: "いっかいにだいどころがあります。にかいにへやがふたつあります。",
          answerRomaji: "Ikkai ni daidokoro ga arimasu. Nikai ni heya ga futatsu arimasu.",
          explain: "Pola (tempat) に (benda) が (jumlah) あります dipakai untuk menyebut isi rumah. ふたつ adalah hitungan untuk dua kamar."
        },
        {
          id: "c26-b",
          type: "audio-choice",
          instruction: "Dengarkan penjelasan singkat, lalu pilih jawaban yang benar.",
          scenario: "Saat berkeliling rumah barunya, Raka mendengar penjelasan dari senior.",
          audio: "ここはげんかんです。くつをぬいでください。こちらはだいどころです。",
          options: [
            "Melepas sepatu di pintu masuk",
            "Langsung masuk ke dapur",
            "Menaruh tas di kamar",
            "Membuka jendela dapur"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "Kalimat くつをぬいでください berarti 'tolong lepas sepatu'. げんかん adalah pintu masuk rumah."
        },
        {
          id: "c26-c",
          type: "audio-choice",
          instruction: "Dengarkan penjelasan denah rumah berikut, lalu pilih lokasi kamar mandi yang benar.",
          scenario: "Seorang teman memperkenalkan ruang di lantai 1 rumahnya.",
          audio: "ここはりびんぐです。となりがおふろです。といれは、べらんだのちかくです。",
          options: [
            "Di lantai 2",
            "Di dekat pintu masuk",
            "Di sebelah ruang tamu",
            "Di depan dapur"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "となりがおふろです berarti sebelahnya ruang tamu (りびんぐ) adalah kamar mandi. Jebakannya adalah mencampur といれ (di dekat balkon) dengan おふろ."
        },
        {
          id: "c26-d",
          type: "audio-choice",
          instruction: "Dengarkan penjelasan rumah staf berikut. Pilih jumlah kamar di lantai 2.",
          scenario: "Senior menjelaskan jumlah ruangan saat tur singkat rumah staf.",
          audio: "いっかいにおふろとといれがあります。にかいにへやがみっつあります。",
          options: [
            "ふたつ",
            "みっつ",
            "よっつ",
            "ひとつ"
          ],
          optionRomajis: [
            "Futatsu",
            "Mittsu",
            "Yottsu",
            "Hitotsu"
          ],
          answer: 1,
          explain: "にかいにへやがみっつあります berarti di lantai 2 ada 3 kamar. Jangan tertukar dengan ふたつ (2) atau よっつ (4)."
        },
        {
          id: "c26-e",
          type: "type-answer",
          instruction: "Tulis jawabanmu dalam bahasa Jepang memakai kana.",
          scenario: "Kamu menunjukkan bagian rumah staf kepada penghuni baru.",
          prompt: "Perkenalkan: 'Ini adalah tangga. Di lantai 2 ada tiga kamar.'",
          accepted: [
            "ここはかいだんです。にかいにへやがみっつあります。",
            "ここは かいだんです。にかいに へやが みっつ あります。",
            "ここはかいだんです。にかいにへやがみっつあります"
          ],
          answer: "ここはかいだんです。にかいにへやがみっつあります。",
          answerRomaji: "Koko wa kaidan desu. Nikai ni heya ga mittsu arimasu.",
          explain: "Gunakan ここは (ruangan/bagian) です tanpa partikel に. Untuk jumlah kamar di lantai 2, gunakan urutan にかいにへやがみっつあります."
        }
      ]
    },
    "27": {
      candoNo: "27",
      lesson: 7,
      items: [
        {
          id: "c27-a",
          type: "type-answer",
          instruction: "Tulis pertanyaanmu dalam bahasa Jepang memakai kana.",
          scenario: "Kamu menanyakan fasilitas kamar kepada staf asrama.",
          prompt: "Tanyakan: 'Apakah di kamar ada AC?'",
          accepted: [
            "へやにえあこんがありますか。",
            "へやにえあこんはありますか。",
            "へやに えあこんが ありますか。"
          ],
          answer: "へやにえあこんがありますか。",
          answerRomaji: "Heya ni eakon ga arimasu ka.",
          explain: "Pola (benda) が ありますか dipakai untuk menanyakan keberadaan barang. Partikel は juga lazim bila barangnya sudah menjadi topik."
        },
        {
          id: "c27-b",
          type: "audio-choice",
          instruction: "Dengarkan percakapan berikut. Pilih pernyataan yang sesuai.",
          scenario: "Raka menanyakan peralatan dapur kepada staf asrama.",
          audio: "きっちんにでんしれんじはありますか。はい、あります。でも、とーすたーはありません。",
          options: [
            "でんしれんじはありますが、とーすたーはありません",
            "でんしれんじもとーすたーもあります",
            "でんしれんじはありませんが、とーすたーはあります",
            "きっちんにれいぞうこがありません"
          ],
          optionRomajis: [
            "Denshi renji wa arimasu ga, toosutaa wa arimasen",
            "Denshi renji mo toosutaa mo arimasu",
            "Denshi renji wa arimasen ga, toosutaa wa arimasu",
            "Kitchin ni reizouko ga arimasen"
          ],
          answer: 0,
          explain: "あります berarti ada, ありません berarti tidak ada. Jadi microwave ada, tetapi pemanggang roti tidak ada."
        },
        {
          id: "c27-c",
          type: "audio-choice",
          instruction: "Dengarkan percakapan tentang fasilitas kamar. Pilih pernyataan yang benar.",
          scenario: "Raka mengecek ketersediaan internet dan perlengkapan tidur di asrama.",
          audio: "へやにわいふぁいはありますか。はい、あります。でも、ふとんはないです。",
          options: [
            "Wi-Fi dan futon keduanya tidak ada",
            "Futon ada, tetapi Wi-Fi tidak ada",
            "Wi-Fi dan futon keduanya ada",
            "Wi-Fi ada, tetapi futon tidak ada"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "はい、あります merujuk pada わいふぁい, lalu でも、ふとんはないです berarti futon tidak tersedia (ないです = ありません)."
        },
        {
          id: "c27-d",
          type: "audio-choice",
          instruction: "Dengarkan jawaban staf asrama. Pilih lokasi mesin cuci.",
          scenario: "Kamu menanyakan apakah mesin cuci ditaruh di dalam kamar.",
          audio: "せんたくきはへやにありますか。いいえ、べらんだにありますよ。",
          options: [
            "Di dalam kamar",
            "Di balkon",
            "Di dapur",
            "Di pintu masuk"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 1,
          explain: "べらんだにあります berarti ada di balkon. いいえ menandakan mesin cuci bukan di dalam kamar."
        },
        {
          id: "c27-e",
          type: "type-answer",
          instruction: "Tulis jawabanmu dalam bahasa Jepang memakai kana.",
          scenario: "Penghuni baru bertanya apakah ada tempat tidur di kamar asrama.",
          prompt: "Jawab dengan sopan: 'Tidak, tempat tidur tidak ada.'",
          accepted: [
            "いいえ、べっどはありません。",
            "いいえ、べっどはないです。",
            "いいえ、べっどは ありません。",
            "べっどはありません。"
          ],
          answer: "いいえ、べっどはありません。",
          answerRomaji: "Iie, beddo wa arimasen.",
          explain: "Bentuk negatif dari あります adalah ありません atau ないです. Jangan memakai ありますじゃありません."
        }
      ]
    },
    "28": {
      candoNo: "28",
      lesson: 7,
      items: [
        {
          id: "c28-a",
          type: "type-answer",
          instruction: "Tulis deskripsimu dalam bahasa Jepang memakai kana.",
          scenario: "Rekan kerja bertanya tentang kamar barumu.",
          prompt: "Ceritakan: 'Kamar saya agak sempit, tetapi terang dan bersih.'",
          accepted: [
            "わたしのへやはちょっとせまいですが、あかるくてきれいです。",
            "わたしのへやはちょっとせまいです。でも、あかるくてきれいです。",
            "わたしのへやは ちょっと せまいですが、あかるくて きれいです。"
          ],
          answer: "わたしのへやはちょっとせまいですが、あかるくてきれいです。",
          answerRomaji: "Watashi no heya wa chotto semai desu ga, akarukute kirei desu.",
          explain: "ちょっと melembutkan kesan negatif. Kata sifat い あかるい berubah menjadi あかるくて untuk menyambung, lalu diakhiri きれいです."
        },
        {
          id: "c28-b",
          type: "audio-choice",
          instruction: "Dengarkan deskripsi kamar berikut. Pilih kesan yang benar.",
          scenario: "Temanmu bercerita tentang kamar tempat tinggalnya.",
          audio: "わたしのへやはちょっとせまいですが、とてもしずかで、あかるいです。",
          options: [
            "Sempit tetapi tenang dan terang",
            "Luas dan sangat terang",
            "Sempit dan gelap",
            "Luas tetapi berisik"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "せまい = sempit, しずか = tenang, あかるい = terang. Kata とても menegaskan kesan positif."
        },
        {
          id: "c28-c",
          type: "audio-choice",
          instruction: "Dengarkan kesan tentang bangunan apartemen berikut. Pilih ringkasan yang benar.",
          scenario: "Bima menjelaskan kondisi tempat tinggal barunya saat makan siang.",
          audio: "たてものはちょっとふるいですが、えきからちかくてべんりです。",
          options: [
            "Bangunannya baru dan sangat luas",
            "Jauh dari stasiun tetapi murah",
            "Agak tua, tetapi dekat stasiun dan praktis",
            "Dekat stasiun tetapi tidak praktis"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "ちょっとふるい berarti agak tua. Bentuk sambung ちかくてべんりです menggabungkan dua kesan positif: dekat stasiun dan praktis."
        },
        {
          id: "c28-d",
          type: "audio-choice",
          instruction: "Dengarkan deskripsi kamar berikut. Pilih pernyataan yang tepat.",
          scenario: "Temanmu menilai ukuran dan kebersihan kamarnya.",
          audio: "わたしのへやはあまりひろくないです。でも、とてもきれいです。",
          options: [
            "Luas dan sangat bersih",
            "Tidak begitu bersih tetapi luas",
            "Agak kotor dan sempit",
            "Tidak begitu luas tetapi sangat bersih"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "あまり〜ない berarti tidak begitu, jadi あまりひろくないです = tidak begitu luas. きれい berarti bersih, bukan cantik saja dalam konteks kamar."
        },
        {
          id: "c28-e",
          type: "type-answer",
          instruction: "Tulis deskripsimu dalam bahasa Jepang memakai kana.",
          scenario: "Senior bertanya bagaimana kesanmu terhadap kamar barumu.",
          prompt: "Ceritakan: 'Kamar saya tidak begitu besar, tetapi praktis.'",
          accepted: [
            "わたしのへやはあまりおおきくないですが、べんりです。",
            "わたしのへやはあまりおおきくないです。でも、べんりです。",
            "へやはあまりおおきくないですが、べんりです。",
            "わたしのへやは あまり おおきくないですが、べんりです。"
          ],
          answer: "わたしのへやはあまりおおきくないですが、べんりです。",
          answerRomaji: "Watashi no heya wa amari ookikunai desu ga, benri desu.",
          explain: "Kata sifat い おおきい berubah menjadi おおきくない untuk bentuk negatif. Tambahkan あまり di depan negatif untuk arti 'tidak begitu'."
        }
      ]
    },
    "29": {
      candoNo: "29",
      lesson: 7,
      items: [
        {
          id: "c29-a",
          type: "type-answer",
          instruction: "Tulis jawabanmu dalam bahasa Jepang memakai kana.",
          scenario: "Kamu memperkenalkan tempat tinggalmu kepada teman.",
          prompt: "Ceritakan: 'Saya tinggal di apartemen dekat stasiun.'",
          accepted: [
            "えきのちかくのあぱーとにすんでいます。",
            "えきのちかくのアパートにすんでいます。",
            "えきのちかくの あぱーとに すんでいます。"
          ],
          answer: "えきのちかくのあぱーとにすんでいます。",
          answerRomaji: "Eki no chikaku no apaato ni sunde imasu.",
          explain: "すんでいます dipakai untuk tempat tinggal dan memakai partikel に. Partikel の menghubungkan えきのちかく dengan あぱーと."
        },
        {
          id: "c29-b",
          type: "audio-choice",
          instruction: "Dengarkan perkenalan berikut. Pilih jenis hunian yang benar.",
          scenario: "Seorang rekan memperkenalkan tempat tinggalnya saat istirahat.",
          audio: "わたしはかいしゃのりょうにすんでいます。まんしょんじゃありません。",
          options: [
            "Asrama perusahaan",
            "Manshon dekat stasiun",
            "Apartemen dua lantai",
            "Rumah keluarga besar"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "りょう berarti asrama. まんしょんじゃありません berarti 'bukan manshon'."
        },
        {
          id: "c29-c",
          type: "audio-choice",
          instruction: "Dengarkan cerita berikut. Pilih jenis rumah yang ditinggali pembicara.",
          scenario: "Rekan kerja menceritakan tempat tinggal keluarganya.",
          audio: "わたしはいっこだてにすんでいます。ちかくにすーぱーもあります。",
          options: [
            "Asrama perusahaan",
            "Rumah tapak terpisah",
            "Apartemen kayu 2 lantai",
            "Apartemen beton bertingkat"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 1,
          explain: "いっこだて berarti rumah tapak terpisah (umumnya untuk keluarga). Jangan tertukar dengan まんしょん (apartemen beton)."
        },
        {
          id: "c29-d",
          type: "audio-choice",
          instruction: "Dengarkan perkenalan hunian berikut. Pilih pernyataan yang benar.",
          scenario: "Temanmu bercerita tentang jarak rumahnya dari stasiun.",
          audio: "わたしはまんしょんにすんでいます。えきからとおいですが、おとがしずかです。",
          options: [
            "Tinggal di asrama dekat stasiun",
            "Tinggal di manshon yang berisik",
            "Tinggal di apartemen beton yang jauh dari stasiun tetapi tenang",
            "Tinggal di rumah tapak di dekat stasiun"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "まんしょん adalah apartemen beton bertingkat. えきからとおい = jauh dari stasiun, dan おとがしずか = suaranya tenang."
        },
        {
          id: "c29-e",
          type: "type-answer",
          instruction: "Tulis jawabanmu dalam bahasa Jepang memakai kana.",
          scenario: "Teman bertanya jenis tempat tinggalmu di kota baru.",
          prompt: "Ceritakan: 'Saya tinggal di apartemen beton 3 lantai.'",
          accepted: [
            "さんかいだてのまんしょんにすんでいます。",
            "わたしはさんかいだてのまんしょんにすんでいます。",
            "さんかいだての まんしょんに すんでいます。",
            "3かいだてのまんしょんにすんでいます。"
          ],
          answer: "さんかいだてのまんしょんにすんでいます。",
          answerRomaji: "Sankaidate no manshon ni sunde imasu.",
          explain: "Pola jumlah lantai bangunan memakai 〜かいだて, lalu dihubungkan dengan の ke まんしょん. Tempat tinggal selalu memakai partikel に."
        }
      ]
    },
    "30": {
      candoNo: "30",
      lesson: 7,
      items: [
        {
          id: "c30-a",
          type: "reading-choice",
          instruction: "Baca panel tombol berikut, lalu pilih jawaban yang benar.",
          materialTitle: "リモコンとせんたくきのボタン",
          materialLines: [
            { jp: "運転[うんてん]　停止[ていし]", romaji: "Unten / Teishi", id: "Mulai jalankan / hentikan alat" },
            { jp: "冷房[れいぼう]　暖房[だんぼう]　除湿[じょしつ]", romaji: "Reibou / Danbou / Joshitsu", id: "Pendingin / pemanas / pengering udara" },
            { jp: "洗濯[せんたく]　脱水[だっすい]", romaji: "Sentaku / Dassui", id: "Mencuci / memeras air" },
            { jp: "風量[ふうりょう]", romaji: "Fuuryou", id: "Kekuatan embusan angin" }
          ],
          question: "Kamar terasa panas di musim panas. Tombol mana yang harus ditekan?",
          options: ["れいぼう", "だんぼう", "じょしつ", "だっすい"],
          optionRomajis: ["Reibou", "Danbou", "Joshitsu", "Dassui"],
          answer: 0,
          explain: "れいぼう adalah mode pendingin. だんぼう untuk musim dingin, じょしつ untuk mengeringkan udara, dan だっすい untuk memeras cucian."
        },
        {
          id: "c30-b",
          type: "audio-choice",
          instruction: "Dengarkan instruksi berikut. Pilih tombol yang harus ditekan selanjutnya.",
          scenario: "Mesin cuci selesai mencuci. Kamu mendengar instruksi rekan kerja.",
          audio: "せんたくがおわりました。つぎは、だっすいをおしてください。",
          options: ["だっすい", "せんたく", "かんそう", "よやく"],
          optionRomajis: ["Dassui", "Sentaku", "Kansou", "Yoyaku"],
          answer: 0,
          explain: "だっすい berarti memeras air. Pola つぎは〜をおしてください berarti 'selanjutnya tolong tekan ...'."
        },
        {
          id: "c30-c",
          type: "reading-choice",
          instruction: "Baca label tombol mesin cuci berikut, lalu pilih tombol yang benar.",
          materialTitle: "せんたくきのぱねる",
          materialLines: [
            { jp: "電源[でんげん]", romaji: "Dengen", id: "Menyalakan / mematikan daya" },
            { jp: "コース", romaji: "Koosu", id: "Memilih program mencuci" },
            { jp: "予約[よやく]", romaji: "Yoyaku", id: "Mengatur jadwal mulai" },
            { jp: "スタート", romaji: "Sutaato", id: "Memulai pencucian" }
          ],
          question: "Kamu sudah memilih program cuci. Tombol mana yang harus ditekan untuk langsung mulai?",
          options: ["でんげん", "こーす", "よやく", "すたーと"],
          optionRomajis: ["Dengen", "Koosu", "Yoyaku", "Sutaato"],
          answer: 3,
          explain: "すたーと memulai pencucian sekarang juga. よやく hanya mengatur jadwal nanti, sedangkan でんげん untuk daya utama."
        },
        {
          id: "c30-d",
          type: "type-answer",
          instruction: "Tulis instruksimu dalam bahasa Jepang memakai kana.",
          scenario: "AC di kamar masih menyala saat teman hendak keluar.",
          prompt: "Ucapkan dengan sopan: 'Tolong tekan tombol berhenti.'",
          accepted: [
            "ていしぼたんをおしてください。",
            "ていしをおしてください。",
            "ていしのぼたんをおしてください。",
            "ていし ぼたんを おしてください。"
          ],
          answer: "ていしぼたんをおしてください。",
          answerRomaji: "Teishi botan o oshite kudasai.",
          explain: "ていし berarti berhenti/matikan alat. Pola (tombol) をおしてください dipakai untuk meminta seseorang menekan tombol."
        },
        {
          id: "c30-e",
          type: "type-answer",
          instruction: "Tulis permintaanmu dalam bahasa Jepang memakai kana.",
          scenario: "Kamu baru pertama kali memakai mesin cuci Jepang di asrama.",
          prompt: "Katakan: 'Saya tidak tahu cara memakai mesin cuci ini. Tolong ajari saya.'",
          accepted: [
            "このせんたくきのつかいかたがわかりません。おしえてください。",
            "せんたくきのつかいかたがわかりません。おしえてください。",
            "このせんたくきの つかいかたが わかりません。おしえてください。"
          ],
          answer: "このせんたくきのつかいかたがわかりません。おしえてください。",
          answerRomaji: "Kono sentakuki no tsukaikata ga wakarimasen. Oshiete kudasai.",
          explain: "つかいかた berarti 'cara memakai'. Sebelum わかりません selalu memakai partikel が, bukan を."
        }
      ]
    },

    /* ================= BAB 8 ================= */
    "31": {
      candoNo: "31",
      lesson: 8,
      items: [
        {
          id: "c31-a",
          type: "audio-choice",
          instruction: "Dengarkan penjelasan saat berkeliling kantor. Pilih pernyataan yang benar.",
          scenario: "Hari pertama kerja, senior mengajakmu berkeliling kantor.",
          audio: "ここはじむしょです。となりがかいぎしつです。しょくどうはにかいにあります。",
          options: [
            "Kantin ada di lantai 2",
            "Ruang rapat ada di lantai 2",
            "Kantin ada di sebelah kantor administrasi",
            "Ruang rapat ada di lantai 1"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "しょくどうはにかいにあります berarti kantin ada di lantai 2. となりがかいぎしつ berarti sebelahnya ruang rapat."
        },
        {
          id: "c31-b",
          type: "reading-choice",
          instruction: "Baca papan panduan gedung berikut, lalu pilih jawaban yang benar.",
          materialTitle: "あんないず（1かい・2かい）",
          materialLines: [
            { jp: "1かい：受付[うけつけ]・事務所[じむしょ]", romaji: "1-kai: Uketsuke / Jimusho", id: "Lantai 1: resepsionis dan kantor administrasi" },
            { jp: "2かい：会議室[かいぎしつ]・食堂[しょくどう]", romaji: "2-kai: Kaigishitsu / Shokudou", id: "Lantai 2: ruang rapat dan kantin" },
            { jp: "3かい：更衣室[こういしつ]・休憩室[きゅうけいしつ]", romaji: "3-kai: Kouishitsu / Kyuukeishitsu", id: "Lantai 3: ruang ganti dan ruang istirahat" }
          ],
          question: "Kamu ingin makan siang di kantin. Ke lantai berapa?",
          options: ["1かい", "2かい", "3かい", "ちか1かい"],
          optionRomajis: ["1-kai", "2-kai", "3-kai", "Chika 1-kai"],
          answer: 1,
          explain: "Kantin adalah しょくどう dan tertulis di baris 2かい."
        },
        {
          id: "c31-c",
          type: "reading-choice",
          instruction: "Baca papan panduan gedung berikut, lalu pilih lantai yang benar.",
          materialTitle: "たてもののあんない",
          materialLines: [
            { jp: "1かい：受付[うけつけ]・更衣室[こういしつ]", romaji: "1-kai: Uketsuke / Kouishitsu", id: "Lantai 1: resepsionis dan ruang ganti" },
            { jp: "2かい：食堂[しょくどう]・休憩室[きゅうけいしつ]", romaji: "2-kai: Shokudou / Kyuukeishitsu", id: "Lantai 2: kantin dan ruang istirahat" },
            { jp: "3かい：会議室[かいぎしつ]・給湯室[きゅうとうしつ]", romaji: "3-kai: Kaigishitsu / Kyuutoushitsu", id: "Lantai 3: ruang rapat dan pantry air panas" }
          ],
          question: "Kamu ingin mengambil air panas untuk teh di pantry. Ke lantai berapa?",
          options: ["1かい", "2かい", "3かい", "4かい"],
          optionRomajis: ["1-kai", "2-kai", "3-kai", "4-kai"],
          answer: 2,
          explain: "Pantry air panas adalah きゅうとうしつ yang tertulis di lantai 3 (3かい). Jangan tertukar dengan しょくどう (kantin) di lantai 2."
        },
        {
          id: "c31-d",
          type: "type-answer",
          instruction: "Tulis penjelasanmu dalam bahasa Jepang memakai kana.",
          scenario: "Kamu memandu rekan baru mengenal ruang ganti seragam.",
          prompt: "Jelaskan: 'Ini adalah ruang ganti. Di sini saya berganti seragam.'",
          accepted: [
            "ここはこういしつです。ここできがえます。",
            "ここは こういしつです。ここで きがえます。",
            "ここはこういしつです。ここできがえます"
          ],
          answer: "ここはこういしつです。ここできがえます。",
          answerRomaji: "Koko wa kouishitsu desu. Koko de kigaemasu.",
          explain: "Untuk memperkenalkan ruangan dipakai ここは〜です, sedangkan tempat melakukan kegiatan memakai partikel で (ここできがえます)."
        },
        {
          id: "c31-e",
          type: "type-answer",
          instruction: "Tulis penjelasanmu dalam bahasa Jepang memakai kana.",
          scenario: "Teman baru bertanya letak kantin dan ruang istirahat di tempat kerja.",
          prompt: "Jelaskan: 'Kantin ada di lantai 2. Ruang istirahat ada di sebelahnya.'",
          accepted: [
            "しょくどうはにかいにあります。きゅうけいしつはとなりにあります。",
            "しょくどうは にかいに あります。きゅうけいしつは となりに あります。",
            "しょくどうは2かいにあります。きゅうけいしつはとなりにあります。",
            "しょくどうはにかいにあります。となりはきゅうけいしつです。"
          ],
          answer: "しょくどうはにかいにあります。きゅうけいしつはとなりにあります。",
          answerRomaji: "Shokudou wa nikai ni arimasu. Kyuukeishitsu wa tonari ni arimasu.",
          explain: "Untuk menyebut letak ruangan dipakai (ruangan) は (tempat) にあります. となり berarti tepat di sebelah."
        }
      ]
    },
    "32": {
      candoNo: "32",
      lesson: 8,
      items: [
        {
          id: "c32-a",
          type: "type-answer",
          instruction: "Tulis pertanyaanmu dalam bahasa Jepang memakai kana.",
          scenario: "Kamu mencari Pak Tanaka di kantor.",
          prompt: "Tanyakan kepada rekan kerja: 'Di mana Pak Tanaka?'",
          accepted: [
            "たなかさんはどこにいますか。",
            "たなかさんはどこですか。",
            "たなかさんは どこに いますか。"
          ],
          answer: "たなかさんはどこにいますか。",
          answerRomaji: "Tanaka-san wa doko ni imasu ka.",
          explain: "Untuk orang dipakai います, bukan あります. Jawaban singkat yang alami boleh cukup かいぎしつです."
        },
        {
          id: "c32-b",
          type: "audio-choice",
          instruction: "Dengarkan percakapan berikut. Pilih tempat Yamada berada.",
          scenario: "Kamu bertanya kepada rekan kerja tentang keberadaan Pak Yamada.",
          audio: "やまださんはどこにいますか。きゅうけいしつにいますよ。",
          options: ["きゅうけいしつ", "かいぎしつ", "しょくどう", "じむしょ"],
          optionRomajis: ["Kyuukeishitsu", "Kaigishitsu", "Shokudou", "Jimusho"],
          answer: 0,
          explain: "きゅうけいしつにいます berarti 'ada di ruang istirahat'. います dipakai untuk orang."
        },
        {
          id: "c32-c",
          type: "audio-choice",
          instruction: "Dengarkan percakapan berikut. Pilih keberadaan Bu Sato.",
          scenario: "Kamu mencari Bu Sato untuk menyerahkan dokumen.",
          audio: "さとうさんはいますか。じむしょにはいません。たぶん、かいぎしつにいますよ。",
          options: [
            "Sedang berada di kantor administrasi",
            "Sudah pulang ke rumah",
            "Ada di ruang istirahat",
            "Tidak di kantor, mungkin di ruang rapat"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "じむしょにはいません = tidak ada di kantor. たぶん、かいぎしつにいます = mungkin ada di ruang rapat."
        },
        {
          id: "c32-d",
          type: "audio-choice",
          instruction: "Dengarkan percakapan singkat ini. Pilih tempat Mira berada.",
          scenario: "Rekan kerja menjawab pertanyaanmu tentang posisi Mira.",
          audio: "みらさんはどこですか。きゅうとうしつにいます。いま、おちゃをいれています。",
          options: [
            "しょくどう",
            "きゅうとうしつ",
            "うけつけ",
            "こういしつ"
          ],
          optionRomajis: [
            "Shokudou",
            "Kyuutoushitsu",
            "Uketsuke",
            "Kouishitsu"
          ],
          answer: 1,
          explain: "きゅうとうしつにいます berarti sedang ada di pantry air panas untuk menyeduh teh (おちゃをいれています)."
        },
        {
          id: "c32-e",
          type: "type-answer",
          instruction: "Tulis jawabanmu dalam bahasa Jepang memakai kana.",
          scenario: "Temanmu mencari Bu Sato di ruang kantor, tetapi beliau sedang makan siang.",
          prompt: "Jawab: 'Bu Sato tidak ada di kantor. Beliau ada di kantin.'",
          accepted: [
            "さとうさんはじむしょにいません。しょくどうにいます。",
            "さとうさんはじむしょにはいません。しょくどうにいます。",
            "さとうさんは じむしょに いません。しょくどうに います。"
          ],
          answer: "さとうさんはじむしょにいません。しょくどうにいます。",
          answerRomaji: "Satou-san wa jimusho ni imasen. Shokudou ni imasu.",
          explain: "Untuk orang dipakai います (ada) dan いません (tidak ada). Jebakan utama adalah memakai あります/ありません untuk orang."
        }
      ]
    },
    "33": {
      candoNo: "33",
      lesson: 8,
      items: [
        {
          id: "c33-a",
          type: "type-answer",
          instruction: "Tulis pertanyaanmu dalam bahasa Jepang memakai kana.",
          scenario: "Kamu butuh gunting dan bertanya kepada rekan kerja.",
          prompt: "Tanyakan: 'Di mana gunting?'",
          accepted: [
            "はさみはどこにありますか。",
            "はさみはどこですか。",
            "はさみは どこに ありますか。"
          ],
          answer: "はさみはどこにありますか。",
          answerRomaji: "Hasami wa doko ni arimasu ka.",
          explain: "Untuk benda dipakai あります. どこにありますか menanyakan lokasi barang."
        },
        {
          id: "c33-b",
          type: "audio-choice",
          instruction: "Dengarkan jawaban berikut. Pilih letak gunting yang benar.",
          scenario: "Rekan kerja memberitahu letak gunting di meja kerja.",
          audio: "はさみは、つくえのひきだしのなかにあります。",
          options: [
            "Di dalam laci meja",
            "Di atas meja",
            "Di belakang kursi",
            "Di dalam tas"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "ひきだし = laci, のなか = di dalam. Jadi gunting ada di dalam laci meja."
        },
        {
          id: "c33-c",
          type: "audio-choice",
          instruction: "Dengarkan penjelasan rekan kerja. Pilih posisi stapler yang benar.",
          scenario: "Kamu menanyakan letak stapler di area kerja bersama.",
          audio: "ほちきすはどこですか。こぴーきのよこにありますよ。",
          options: [
            "Di bawah mesin fotokopi",
            "Di atas rak",
            "Di samping mesin fotokopi",
            "Di dalam laci meja"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "のよこ berarti di samping. Jangan tertukar dengan のした (di bawah) atau のなか (di dalam)."
        },
        {
          id: "c33-d",
          type: "audio-choice",
          instruction: "Dengarkan instruksi singkat ini. Pilih posisi kotak merah.",
          scenario: "Senior menunjukkan tempat menyimpan kotak stok di gudang.",
          audio: "あかいはこはどこにありますか。たなのしたにあります。",
          options: [
            "Di atas rak",
            "Di belakang rak",
            "Di depan rak",
            "Di bawah rak"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "たなのした berarti di bawah rak. Perhatikan urutan bahasa Jepang: acuan + の + posisi."
        },
        {
          id: "c33-e",
          type: "type-answer",
          instruction: "Tulis jawabanmu dalam bahasa Jepang memakai kana.",
          scenario: "Rekan kerja bertanya di mana letak lem di meja kerjamu.",
          prompt: "Jawab: 'Lem ada di atas meja.'",
          accepted: [
            "のりはつくえのうえにあります。",
            "つくえのうえにあります。",
            "のりは つくえの うえに あります。"
          ],
          answer: "のりはつくえのうえにあります。",
          answerRomaji: "Nori wa tsukue no ue ni arimasu.",
          explain: "Urutan posisi benda selalu (acuan) の (posisi) にあります. Di atas meja = つくえのうえに."
        }
      ]
    },
    "34": {
      candoNo: "34",
      lesson: 8,
      items: [
        {
          id: "c34-a",
          type: "reading-choice",
          instruction: "Baca papan pintu ruangan berikut, lalu pilih jawaban yang benar.",
          materialTitle: "ドアプレート（3かい）",
          materialLines: [
            { jp: "会議室[かいぎしつ]", romaji: "Kaigishitsu", id: "Ruang rapat" },
            { jp: "更衣室[こういしつ]", romaji: "Kouishitsu", id: "Ruang ganti seragam" },
            { jp: "給湯室[きゅうとうしつ]", romaji: "Kyuutoushitsu", id: "Pantry air panas dan teh" },
            { jp: "受付[うけつけ]", romaji: "Uketsuke", id: "Resepsionis" }
          ],
          question: "Kamu harus berganti seragam sebelum shift. Ruangan mana yang kamu tuju?",
          options: ["かいぎしつ", "こういしつ", "きゅうとうしつ", "うけつけ"],
          optionRomajis: ["Kaigishitsu", "Kouishitsu", "Kyuutoushitsu", "Uketsuke"],
          answer: 1,
          explain: "こういしつ adalah ruang ganti pakaian dan seragam. きゅうとうしつ adalah pantry."
        },
        {
          id: "c34-b",
          type: "type-answer",
          instruction: "Tulis pertanyaanmu dalam bahasa Jepang memakai kana.",
          scenario: "Kamu mencari ruang rapat di kantor.",
          prompt: "Tanyakan kepada staf: 'Di mana ruang rapat?'",
          accepted: [
            "かいぎしつはどこですか。",
            "かいぎしつはどこにありますか。",
            "かいぎしつは どこですか。"
          ],
          answer: "かいぎしつはどこですか。",
          answerRomaji: "Kaigishitsu wa doko desu ka.",
          explain: "かいぎしつ = ruang rapat. どこですか menanyakan lokasi ruangan secara singkat dan alami."
        },
        {
          id: "c34-c",
          type: "reading-choice",
          instruction: "Baca papan pintu ruangan berikut, lalu pilih ruangan yang tepat.",
          materialTitle: "どあぷれーと（2かい）",
          materialLines: [
            { jp: "事務所[じむしょ]", romaji: "Jimusho", id: "Kantor administrasi" },
            { jp: "食堂[しょくどう]", romaji: "Shokudou", id: "Kantin" },
            { jp: "受付[うけつけ]", romaji: "Uketsuke", id: "Resepsionis" },
            { jp: "休憩室[きゅうけいしつ]", romaji: "Kyuukeishitsu", id: "Ruang istirahat" }
          ],
          question: "Kamu lelah setelah bekerja dan ingin duduk santai saat jam istirahat. Ruangan mana yang kamu tuju?",
          options: ["じむしょ", "しょくどう", "うけつけ", "きゅうけいしつ"],
          optionRomajis: ["Jimusho", "Shokudou", "Uketsuke", "Kyuukeishitsu"],
          answer: 3,
          explain: "きゅうけいしつ adalah ruang istirahat staf. しょくどう adalah kantin untuk makan, dan うけつけ adalah meja resepsionis."
        },
        {
          id: "c34-d",
          type: "audio-choice",
          instruction: "Dengarkan arahan staf kantor berikut. Pilih letak pantry.",
          scenario: "Kamu menanyakan letak pantry setelah membaca papan pintu.",
          audio: "すみません、きゅうとうしつはどこですか。かいぎしつのうしろにあります。",
          options: [
            "Di depan ruang rapat",
            "Di samping ruang rapat",
            "Di belakang ruang rapat",
            "Di dalam ruang rapat"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "のうしろ berarti di belakang. Jangan tertukar dengan のまえ (di depan) atau のなか (di dalam)."
        },
        {
          id: "c34-e",
          type: "type-answer",
          instruction: "Tulis pertanyaanmu dalam bahasa Jepang memakai kana.",
          scenario: "Kamu mencari ruang ganti seragam sebelum mulai shift pertama.",
          prompt: "Tanyakan dengan sopan: 'Permisi, di mana ruang ganti?'",
          accepted: [
            "すみません、こういしつはどこですか。",
            "すみません、こういしつはどこにありますか。",
            "こういしつはどこですか。",
            "すみません、こういしつは どこですか。"
          ],
          answer: "すみません、こういしつはどこですか。",
          answerRomaji: "Sumimasen, kouishitsu wa doko desu ka.",
          explain: "こういしつ berarti ruang ganti. Awali dengan すみません agar terdengar sopan saat bertanya kepada staf."
        }
      ]
    },

    /* ================= BAB 9 ================= */
    "35": {
      candoNo: "35",
      lesson: 9,
      items: [
        {
          id: "c35-a",
          type: "type-answer",
          instruction: "Tulis rutinitas harianmu dalam bahasa Jepang memakai kana.",
          scenario: "Rekan kerja bertanya tentang rutinitas harianmu.",
          prompt: "Ceritakan: 'Setiap hari saya bangun jam 6, lalu tidur sekitar jam 11.'",
          accepted: [
            "まいにちろくじにおきます。それから、じゅういちじごろねます。",
            "まいにちろくじにおきます。じゅういちじごろねます。",
            "まいにち ろくじに おきます。そして、じゅういちじごろ ねます。"
          ],
          answer: "まいにちろくじにおきます。それから、じゅういちじごろねます。",
          answerRomaji: "Mainichi rokuji ni okimasu. Sorekara, juuichiji goro nemasu.",
          explain: "Jam tepat memakai に (ろくじに), sedangkan perkiraan memakai ごろ tanpa に (じゅういちじごろ)."
        },
        {
          id: "c35-b",
          type: "audio-choice",
          instruction: "Dengarkan rutinitas berikut. Pilih jam bangunnya.",
          scenario: "Temanmu menceritakan jadwal tidurnya setiap hari.",
          audio: "わたしはまいにちごぜんろくじにおきます。よるはじゅういちじごろねます。",
          options: ["ろくじ", "しちじ", "じゅういちじ", "ごじ"],
          optionRomajis: ["Rokuji", "Shichiji", "Juuichiji", "Goji"],
          answer: 0,
          explain: "ごぜんろくじにおきます berarti bangun jam 6 pagi. じゅういちじごろ adalah waktu tidurnya."
        },
        {
          id: "c35-c",
          type: "audio-choice",
          instruction: "Dengarkan cerita rutinitas pagi berikut. Pilih jam berangkat dari rumah.",
          scenario: "Rekan kerja menceritakan waktu berangkatnya ke kantor.",
          audio: "わたしはしちじはんにいえをでます。はちじごろ、かいしゃにつきます。",
          options: [
            "7:00",
            "7:30",
            "8:00",
            "8:30"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 1,
          explain: "しちじはんにいえをでます berarti berangkat dari rumah jam 7.30. はちじごろ adalah perkiraan jam tiba di kantor."
        },
        {
          id: "c35-d",
          type: "audio-choice",
          instruction: "Dengarkan kegiatan malam berikut. Pilih jam mandi pembicara.",
          scenario: "Teman asrama menceritakan jadwal malamnya.",
          audio: "まいばん、はちじにばんごはんをたべます。じゅうじはんにおふろにはいります。",
          options: [
            "8:00",
            "8:30",
            "10:00",
            "10:30"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "じゅうじはんにおふろにはいります berarti mandi jam 10.30. Jam 8.00 adalah jam makan malam (ばんごはん)."
        },
        {
          id: "c35-e",
          type: "type-answer",
          instruction: "Tulis rutinitasmu dalam bahasa Jepang memakai kana.",
          scenario: "Senior bertanya jam berapa kamu berangkat dari asrama setiap pagi.",
          prompt: "Ceritakan: 'Saya berangkat dari rumah jam 7 lewat 30.'",
          accepted: [
            "しちじはんにいえをでます。",
            "わたしはしちじはんにいえをでます。",
            "しちじはんに いえを でます。",
            "ななじはんにいえをでます。"
          ],
          answer: "しちじはんにいえをでます。",
          answerRomaji: "Shichiji han ni ie o demasu.",
          explain: "はん berarti setengah jam (30 menit). Kata kerja いえをでます memakai partikel を, dan jam tepat memakai に."
        }
      ]
    },
    "36": {
      candoNo: "36",
      lesson: 9,
      items: [
        {
          id: "c36-a",
          type: "type-answer",
          instruction: "Tulis penjelasan jadwalmu dalam bahasa Jepang memakai kana.",
          scenario: "Kamu menjelaskan jadwal kerjamu kepada teman.",
          prompt: "Jelaskan: 'Kerja dari jam 9 sampai jam 5. Istirahat siang dari jam 12 sampai jam 1.'",
          accepted: [
            "しごとはくじからごじまでです。ひるやすみはじゅうにじからいちじまでです。",
            "しごとは くじから ごじまでです。ひるやすみは じゅうにじから いちじまでです。",
            "しごとはくじからごじまでです。ひるやすみはじゅうにじからいちじまでです"
          ],
          answer: "しごとはくじからごじまでです。ひるやすみはじゅうにじからいちじまでです。",
          answerRomaji: "Shigoto wa kuji kara goji made desu. Hiruyasumi wa juuniji kara ichiji made desu.",
          explain: "Pola 〜から〜まで menyatakan rentang waktu mulai sampai selesai. ごじ berarti jam 5 sore."
        },
        {
          id: "c36-b",
          type: "audio-choice",
          instruction: "Dengarkan jadwal kerja berikut. Pilih jam selesainya istirahat siang.",
          scenario: "Senior menjelaskan jadwal kerja satu hari di kantor.",
          audio: "しごとはくじからごじまでです。ひるやすみはじゅうにじからいちじまでです。",
          options: ["いちじ", "じゅうにじ", "ごじ", "くじ"],
          optionRomajis: ["Ichiji", "Juuniji", "Goji", "Kuji"],
          answer: 0,
          explain: "ひるやすみはじゅうにじからいちじまで berarti istirahat siang dari jam 12 sampai jam 1, jadi selesai jam 1."
        },
        {
          id: "c36-c",
          type: "audio-choice",
          instruction: "Dengarkan jadwal kerja mingguan berikut. Pilih hari liburnya.",
          scenario: "Staf menjelaskan hari kerja dan hari libur perusahaan.",
          audio: "げつようびからきんようびまではたらきます。どようびとにちようびはやすみです。",
          options: [
            "Senin dan Selasa",
            "Rabu dan Kamis",
            "Sabtu dan Minggu",
            "Jumat dan Sabtu"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "どようびとにちようびはやすみです berarti hari liburnya Sabtu dan Minggu. Senin sampai Jumat adalah hari kerja."
        },
        {
          id: "c36-d",
          type: "audio-choice",
          instruction: "Dengarkan jadwal shift sore berikut. Pilih jam selesai kerja.",
          scenario: "Pemimpin shift menjelaskan jam kerja siang sampai sore.",
          audio: "ごごのしごとはいちじからごじはんまでです。きゅうけいはさんじじゅうごふんです。",
          options: [
            "15:15",
            "17:30",
            "17:00",
            "13:00"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 1,
          explain: "ごじはんまで berarti selesai jam 5.30 sore (17.30). Jam 15.15 (さんじじゅうごふん) adalah waktu istirahat."
        },
        {
          id: "c36-e",
          type: "type-answer",
          instruction: "Tulis jadwal kerjamu dalam bahasa Jepang memakai kana.",
          scenario: "Teman bertanya hari apa saja kamu bekerja setiap minggu.",
          prompt: "Jelaskan: 'Saya bekerja dari hari Senin sampai Jumat.'",
          accepted: [
            "げつようびからきんようびまではたらきます。",
            "げつようびから きんようびまで はたらきます。",
            "わたしはげつようびからきんようびまではたらきます。"
          ],
          answer: "げつようびからきんようびまではたらきます。",
          answerRomaji: "Getsuyoubi kara kinyoubi made hatarakimasu.",
          explain: "Gunakan 〜から (dari) dan 〜まで (sampai) untuk rentang hari kerja, ditutup kata kerja はたらきます."
        }
      ]
    },
    "37": {
      candoNo: "37",
      lesson: 9,
      items: [
        {
          id: "c37-a",
          type: "reading-choice",
          instruction: "Baca papan jadwal berikut, lalu pilih jawaban yang benar.",
          materialTitle: "よていひょう（げつようび）",
          materialLines: [
            { jp: "08:45　朝礼[ちょうれい]（10ぷん）", romaji: "08:45 Chourei (10 pun)", id: "Apel pagi 10 menit" },
            { jp: "10:00　会議[かいぎ]（第[だい]2会議室[かいぎしつ]）", romaji: "10:00 Kaigi (Dai-2 kaigishitsu)", id: "Rapat di ruang rapat nomor 2" },
            { jp: "12:00　休憩[きゅうけい]（12:00〜13:00）", romaji: "12:00 Kyuukei", id: "Istirahat siang" },
            { jp: "16:30　そうじ・かたづけ", romaji: "16:30 Souji / katadzuke", id: "Bersih-bersih dan merapikan" }
          ],
          question: "Jam berapa rapat hari Senin dimulai?",
          options: ["10:00", "8:45", "12:00", "16:30"],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "かいぎ berarti rapat, dan pada papan tertulis 10:00. 08:45 adalah apel pagi."
        },
        {
          id: "c37-b",
          type: "audio-choice",
          instruction: "Dengarkan pengumuman perubahan jadwal. Pilih jam apel pagi besok.",
          scenario: "Supervisor mengumumkan perubahan jadwal untuk besok pagi.",
          audio: "あしたのあさ、ちょうれいははちじはんからです。かいぎはじゅうじからです。",
          options: ["8:30", "10:00", "9:00", "8:45"],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "はちじはん berarti jam 8 lewat 30 menit, yaitu 08.30. かいぎはじゅうじから berarti rapat mulai jam 10."
        },
        {
          id: "c37-c",
          type: "reading-choice",
          instruction: "Baca papan shift mingguan berikut, lalu pilih hari liburmu.",
          materialTitle: "しふとひょう（ラカさん）",
          materialLines: [
            { jp: "火[か]ようび：早番[はやばん] 07:00〜16:00", romaji: "Kayoubi: hayaban 07:00-16:00", id: "Selasa: shift pagi 07.00–16.00" },
            { jp: "水[すい]ようび：遅番[おそばん] 11:00〜20:00", romaji: "Suiyoubi: osoban 11:00-20:00", id: "Rabu: shift siang-malam 11.00–20.00" },
            { jp: "金[きん]ようび：通常[つうじょう] 09:00〜18:00", romaji: "Kinyoubi: tsuujou 09:00-18:00", id: "Jumat: shift biasa 09.00–18.00" },
            { jp: "木[もく]ようび：休[やす]み", romaji: "Mokuyoubi: yasumi", id: "Kamis: libur" }
          ],
          question: "Menurut papan shift tersebut, hari apa kamu libur?",
          options: ["かようび", "すいようび", "きんようび", "もくようび"],
          optionRomajis: ["Kayoubi", "Suiyoubi", "Kinyoubi", "Mokuyoubi"],
          answer: 3,
          explain: "Baris もくようび tertulis やすみ (libur). Selasa shift pagi, Rabu shift siang-malam, dan Jumat shift biasa."
        },
        {
          id: "c37-d",
          type: "type-answer",
          instruction: "Tulis pertanyaanmu dalam bahasa Jepang memakai kana.",
          scenario: "Kamu mengecek papan jadwal bersama rekan shift.",
          prompt: "Tanyakan: 'Apa rencana atau jadwal besok?'",
          accepted: [
            "あしたのよていはなんですか。",
            "あしたのよていは なんですか。",
            "あしたのよていはなんですか"
          ],
          answer: "あしたのよていはなんですか。",
          answerRomaji: "Ashita no yotei wa nan desu ka.",
          explain: "よてい berarti jadwal atau rencana. Sebelum ですか dipakai なん, bukan なに."
        },
        {
          id: "c37-e",
          type: "type-answer",
          instruction: "Tulis informasi jadwal dalam bahasa Jepang memakai kana.",
          scenario: "Kamu menyampaikan waktu mulai apel pagi kepada teman baru.",
          prompt: "Jelaskan: 'Apel pagi mulai jam 8 lewat 45.'",
          accepted: [
            "ちょうれいははちじよんじゅうごふんからです。",
            "ちょうれいは はちじ よんじゅうごふんからです。",
            "ちょうれいは8じ45ふんからです。"
          ],
          answer: "ちょうれいははちじよんじゅうごふんからです。",
          answerRomaji: "Chourei wa hachiji yonjuugofun kara desu.",
          explain: "ちょうれい berarti apel pagi. Waktu mulai selalu diikuti から, lalu です di akhir kalimat."
        }
      ]
    },
    "38": {
      candoNo: "38",
      lesson: 9,
      items: [
        {
          id: "c38-a",
          type: "audio-choice",
          instruction: "Dengarkan percakapan berikut. Pilih hari yang akhirnya disepakati.",
          scenario: "Kamu dan rekan kerja sedang mengatur hari untuk makan bersama.",
          audio: "どようびはどうですか。すみません、どようびはちょっとつごうがわるいです。じゃあ、にちようびは？はい、だいじょうぶです。",
          options: ["にちようび", "どようび", "げつようび", "きんようび"],
          optionRomajis: ["Nichiyoubi", "Doyoubi", "Getsuyoubi", "Kinyoubi"],
          answer: 0,
          explain: "Hari Sabtu ditolak dengan ちょっとつごうがわるいです, lalu hari Minggu disetujui dengan だいじょうぶです."
        },
        {
          id: "c38-b",
          type: "type-answer",
          instruction: "Tulis jawabanmu dalam bahasa Jepang memakai kana.",
          scenario: "Rekan kerja mengajak makan bersama hari Sabtu, tetapi kamu tidak bisa.",
          prompt: "Tolak dengan sopan, lalu tawarkan hari Minggu.",
          accepted: [
            "すみません、どようびはちょっとつごうがわるいです。にちようびはどうですか。",
            "すみません。どようびはちょっと。にちようびはどうですか。",
            "すみません、どようびはちょっとつごうがわるいです。じゃあ、にちようびはどうですか。"
          ],
          answer: "すみません、どようびはちょっとつごうがわるいです。にちようびはどうですか。",
          answerRomaji: "Sumimasen, doyoubi wa chotto tsugou ga warui desu. Nichiyoubi wa dou desu ka.",
          explain: "〜はちょっとつごうがわるいです adalah cara halus menolak jadwal. 〜はどうですか dipakai untuk menawarkan hari lain."
        },
        {
          id: "c38-c",
          type: "audio-choice",
          instruction: "Dengarkan diskusi jam bertemu berikut. Pilih jam yang disepakati.",
          scenario: "Kamu dan teman menentukan jam bertemu pada hari Minggu.",
          audio: "にちようびのじゅうじはどうですか。じゅうじはちょっと。じゃあ、じゅういちじはどうですか。はい、いいです。",
          options: [
            "9:00",
            "10:00",
            "11:00",
            "12:00"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "Jam 10 ditolak halus dengan じゅうじはちょっと, lalu jam 11 disetujui dengan はい、いいです."
        },
        {
          id: "c38-d",
          type: "reading-choice",
          instruction: "Baca percakapan chat berikut, lalu pilih hari yang disepakati.",
          materialTitle: "ひにちのそうだん（ちゃっと）",
          materialLines: [
            { jp: "たなか：らいしゅうの水[すい]ようび、ひるごはんいきませんか。", romaji: "Tanaka: Raishuu no suiyoubi, hirugohan ikimasen ka.", id: "Tanaka: Rabu depan, mau makan siang bareng?" },
            { jp: "らか：すいようびはちょっとざんぎょうです。", romaji: "Raka: Suiyoubi wa chotto zangyou desu.", id: "Raka: Hari Rabu saya agak lembur." },
            { jp: "たなか：じゃあ、木[もく]ようびはどうですか。", romaji: "Tanaka: Jaa, mokuyoubi wa dou desu ka.", id: "Tanaka: Kalau begitu, hari Kamis bagaimana?" },
            { jp: "らか：もくようびがいいです！", romaji: "Raka: Mokuyoubi ga ii desu!", id: "Raka: Hari Kamis cocok!" }
          ],
          question: "Hari apa mereka sepakat makan siang bersama?",
          options: ["すいようび", "もくようび", "かようび", "きんようび"],
          optionRomajis: ["Suiyoubi", "Mokuyoubi", "Kayoubi", "Kinyoubi"],
          answer: 1,
          explain: "すいようび ditolak karena lembur (ざんぎょう), lalu もくようびがいいです menandakan hari Kamis yang dipilih."
        },
        {
          id: "c38-e",
          type: "type-answer",
          instruction: "Tulis jawabanmu dalam bahasa Jepang memakai kana.",
          scenario: "Teman bertanya hari apa yang cocok untuk berkumpul minggu ini.",
          prompt: "Jawab: 'Bagi saya, hari Minggu yang cocok.'",
          accepted: [
            "わたしはにちようびがいいです。",
            "にちようびがいいです。",
            "わたしは にちようびが いいです。"
          ],
          answer: "わたしはにちようびがいいです。",
          answerRomaji: "Watashi wa nichiyoubi ga ii desu.",
          explain: "Pola (hari) がいいです dipakai untuk memilih jadwal yang cocok. Pastikan memakai partikel が sebelum いいです."
        }
      ]
    },

    /* ================= BAB 10 ================= */
    "39": {
      candoNo: "39",
      lesson: 10,
      items: [
        {
          id: "c39-a",
          type: "audio-choice",
          instruction: "Dengarkan instruksi kerja berikut. Pilih dua pekerjaan yang diminta.",
          scenario: "Senior memberi instruksi singkat di gudang.",
          audio: "このはこを、あそこにおいてください。それから、ごみをすててください。",
          options: [
            "Menaruh kotak di sana dan membuang sampah",
            "Membawa kotak pulang dan mencuci gelas",
            "Menutup jendela dan menyapu lantai",
            "Menumpuk kursi dan mematikan lampu"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "おいてください berarti taruh/letakkan, dan すててください berarti buang. Keduanya adalah instruksi kerja."
        },
        {
          id: "c39-b",
          type: "audio-choice",
          instruction: "Dengarkan instruksi berikut. Pilih jumlah kursi yang harus disiapkan.",
          scenario: "Kamu membantu menyiapkan ruang rapat.",
          audio: "いすをやっつならべてください。それから、てーぶるのうえをふいてください。",
          options: ["やっつ", "よっつ", "むっつ", "ふたつ"],
          optionRomajis: ["Yattsu", "Yottsu", "Muttsu", "Futatsu"],
          answer: 0,
          explain: "やっつ berarti 8 buah. ならべてください berarti tolong deretkan atau tata."
        },
        {
          id: "c39-c",
          type: "audio-choice",
          instruction: "Dengarkan instruksi kerja berikut. Pilih dua tugas yang diminta.",
          scenario: "Senior memberi instruksi penutupan area kerja sore hari.",
          audio: "はこをここにみっつかさねてください。それから、まどをしめてください。",
          options: [
            "Membuka jendela dan membuang kotak",
            "Memindahkan 3 meja dan mematikan AC",
            "Menghitung 3 kotak dan membersihkan lantai",
            "Menumpuk 3 kotak di sini dan menutup jendela"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "かさねてください berarti tolong tumpuk, dan まどをしめてください berarti tolong tutup jendela."
        },
        {
          id: "c39-d",
          type: "type-answer",
          instruction: "Tulis instruksi kerja dalam bahasa Jepang memakai kana.",
          scenario: "Kotak-kotak di meja rapat masih berantakan setelah acara.",
          prompt: "Minta dengan sopan: 'Tolong rapikan kotak ini.'",
          accepted: [
            "このはこをかたづけてください。",
            "このはこを かたづけてください。",
            "はこをかたづけてください。"
          ],
          answer: "このはこをかたづけてください。",
          answerRomaji: "Kono hako o katadzukete kudasai.",
          explain: "かたづけてください berarti tolong rapikan atau bereskan. Jangan tertukar dengan すててください (buang)."
        },
        {
          id: "c39-e",
          type: "type-answer",
          instruction: "Tulis tanggapan kerja dalam bahasa Jepang memakai kana.",
          scenario: "Senior baru saja memberi instruksi singkat kepadamu.",
          prompt: "Balas dengan sigap: 'Baik, mengerti. Segera saya kerjakan.'",
          accepted: [
            "わかりました。すぐやります。",
            "はい、わかりました。すぐやります。",
            "わかりました。すぐ やります。"
          ],
          answer: "わかりました。すぐやります。",
          answerRomaji: "Wakarimashita. Sugu yarimasu.",
          explain: "すぐやります berarti segera saya kerjakan. Ungkapan ini sangat alami saat merespons instruksi cepat di tempat kerja."
        }
      ]
    },
    "40": {
      candoNo: "40",
      lesson: 10,
      items: [
        {
          id: "c40-a",
          type: "audio-choice",
          instruction: "Dengarkan instruksi dan konfirmasi berikut. Pilih jumlah yang dikonfirmasi.",
          scenario: "Senior meminta fotokopi, lalu kamu mengulang jumlahnya untuk memastikan.",
          audio: "このかみ、さんじゅうまいコピーしてください。はい、さんじゅうまいですね。",
          options: ["さんじゅうまい", "じゅうさんまい", "さんまい", "ひゃくまい"],
          optionRomajis: ["Sanjuumai", "Juusanmai", "Sanmai", "Hyakumai"],
          answer: 0,
          explain: "さんじゅうまい berarti 30 lembar. Akhiran ですね dipakai untuk mengonfirmasi ulang jumlah."
        },
        {
          id: "c40-b",
          type: "type-answer",
          instruction: "Tulis pertanyaanmu dalam bahasa Jepang memakai kana.",
          scenario: "Kamu tidak jelas jam selesai tugas. Kamu bertanya ulang kepada senior.",
          prompt: "Tanyakan dengan sopan: 'Maaf, jam berapa? Tolong ulangi sekali lagi.'",
          accepted: [
            "すみません、なんじですか。もういちどおねがいします。",
            "すみません、なんじですか。もういちど おねがいします。",
            "すみません、なんじですか。"
          ],
          answer: "すみません、なんじですか。もういちどおねがいします。",
          answerRomaji: "Sumimasen, nanji desu ka. Mou ichido onegaishimasu.",
          explain: "もういちどおねがいします berarti 'tolong ulangi sekali lagi'. Konfirmasi ulang mencegah kesalahan kerja."
        },
        {
          id: "c40-c",
          type: "audio-choice",
          instruction: "Dengarkan konfirmasi jumlah berikut. Pilih jumlah gelas yang dikonfirmasi.",
          scenario: "Kamu mengecek ulang kebutuhan ruang rapat bersama staf.",
          audio: "かみはにじゅうまい、こっぷはじゅうにこですね。はい、そうです。",
          options: [
            "にじゅうこ",
            "じゅうにこ",
            "じゅうこ",
            "にこ"
          ],
          optionRomajis: [
            "Nijuuko",
            "Juuniko",
            "Juuko",
            "Niko"
          ],
          answer: 1,
          explain: "こっぷはじゅうにこですね berarti gelasnya 12 buah. にじゅうまい (20 lembar) adalah jumlah kertas."
        },
        {
          id: "c40-d",
          type: "audio-choice",
          instruction: "Dengarkan instruksi waktu berikut. Pilih batas jam selesai tugas.",
          scenario: "Senior menyerahkan paket dan menyebut tenggat waktu pengantaran.",
          audio: "このにもつ、よじまでにおねがいします。よじまでですね。わかりました。",
          options: [
            "Jam 2",
            "Jam 3",
            "Jam 5",
            "Jam 4"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "よじまでにおねがいします berarti mohon diselesaikan sebelum jam 4 (4 = よじ, bukan しじ atau よんじ)."
        },
        {
          id: "c40-e",
          type: "type-answer",
          instruction: "Tulis pertanyaan konfirmasi dalam bahasa Jepang memakai kana.",
          scenario: "Kamu tidak mendengar jelas jumlah barang yang diminta senior.",
          prompt: "Tanyakan dengan sopan: 'Maaf, jumlahnya berapa buah?'",
          accepted: [
            "すみません、いくつですか。",
            "すみません、なんこですか。",
            "すみません、いくつですか"
          ],
          answer: "すみません、いくつですか。",
          answerRomaji: "Sumimasen, ikutsu desu ka.",
          explain: "いくつですか menanyakan jumlah buah secara umum (1–10 dan umum). なんこですか juga diterima untuk benda kecil."
        }
      ]
    },
    "41": {
      candoNo: "41",
      lesson: 10,
      items: [
        {
          id: "c41-a",
          type: "reading-choice",
          instruction: "Baca memo tulisan tangan berikut, lalu pilih jawaban yang benar.",
          materialTitle: "でんごんメモ",
          materialLines: [
            { jp: "ラカさん、今日中[きょうじゅう]におねがいします。", romaji: "Raka-san, kyoujuu ni onegaishimasu.", id: "Raka, tolong selesaikan hari ini juga." },
            { jp: "しりょうは会議室[かいぎしつ]のつくえに置[お]いてください。", romaji: "Shiryou wa kaigishitsu no tsukue ni oite kudasai.", id: "Taruh dokumen di meja ruang rapat." },
            { jp: "おわったら、ごみを捨[す]ててください。", romaji: "Owattara, gomi o sutete kudasai.", id: "Kalau sudah selesai, buang sampahnya." }
          ],
          question: "Apa yang harus dilakukan dengan dokumen?",
          options: [
            "Diletakkan di meja ruang rapat",
            "Dibuang ke tempat sampah",
            "Dibawa pulang ke rumah",
            "Disimpan di dalam loker"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "おいてください berarti 'tolong letakkan/taruh'. Yang dibuang adalah sampah (ごみ), bukan dokumen."
        },
        {
          id: "c41-b",
          type: "reading-choice",
          instruction: "Baca memo telepon berikut, lalu pilih jawaban yang benar.",
          materialTitle: "でんわメモ",
          materialLines: [
            { jp: "15:20　ヤマダさんから電話[でんわ]", romaji: "15:20 Yamada-san kara denwa", id: "Telepon dari Pak Yamada jam 15.20" },
            { jp: "あとで、こちらから電話[でんわ]してください。", romaji: "Ato de, kochira kara denwa shite kudasai.", id: "Nanti, tolong telepon balik dari pihak kita." },
            { jp: "かいぎは16:00からです。", romaji: "Kaigi wa 16:00 kara desu.", id: "Rapat mulai jam 16.00." }
          ],
          question: "Apa yang harus kamu lakukan setelah membaca memo?",
          options: [
            "Menelepon balik Pak Yamada",
            "Mengirim email ke Pak Yamada",
            "Pergi ke rumah Pak Yamada",
            "Membatalkan rapat jam 16.00"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "こちらからでんわしてください berarti 'tolong telepon balik dari pihak kita'. Jadi kamu perlu menelepon Pak Yamada."
        },
        {
          id: "c41-c",
          type: "reading-choice",
          instruction: "Baca memo tugas berikut, lalu pilih barang yang harus dibawa ke lantai 1.",
          materialTitle: "さぎょうめも",
          materialLines: [
            { jp: "サトシさんへ", romaji: "Satoshi-san e", id: "Untuk Satoshi" },
            { jp: "人数[にんずう]とコップのかずを確認[かくにん]してください。", romaji: "Ninzuu to koppu no kazu o kakunin shite kudasai.", id: "Tolong cek jumlah peserta dan gelas." },
            { jp: "会議[かいぎ]のあと、テーブルを拭[ふ]いてください。", romaji: "Kaigi no ato, teeburu o fuite kudasai.", id: "Setelah rapat, tolong lap meja." },
            { jp: "ゴミは1かいへ持[も]っていってください。", romaji: "Gomi wa 1-kai e motte itte kudasai.", id: "Tolong bawa sampah ke lantai 1." }
          ],
          question: "Apa yang diminta untuk dibawa ke lantai 1?",
          options: ["こっぷ", "てーぶる", "ごみ", "しりょう"],
          optionRomajis: ["Koppu", "Teeburu", "Gomi", "Shiryou"],
          answer: 2,
          explain: "Baris terakhir menulis ごみは1かいへもっていってください (tolong bawa sampah ke lantai 1). こっぷ hanya dicek jumlahnya."
        },
        {
          id: "c41-d",
          type: "type-answer",
          instruction: "Tulis instruksi memo dalam bahasa Jepang memakai kana.",
          scenario: "Kamu meninggalkan pesan singkat untuk rekan yang menyiapkan ruang rapat.",
          prompt: "Tulis: 'Tolong cek ulang jumlah gelas.'",
          accepted: [
            "こっぷのかずをかくにんしてください。",
            "こっぷのかずを かくにんしてください。",
            "コップのかずをかくにんしてください。"
          ],
          answer: "こっぷのかずをかくにんしてください。",
          answerRomaji: "Koppu no kazu o kakunin shite kudasai.",
          explain: "かくにんしてください berarti tolong cek atau konfirmasi. かず berarti jumlah."
        },
        {
          id: "c41-e",
          type: "type-answer",
          instruction: "Tulis ungkapan batas waktu dalam bahasa Jepang memakai kana.",
          scenario: "Kamu ingin meminta tugas pada memo diselesaikan hari ini juga.",
          prompt: "Tulis: 'Tolong kerjakan hari ini juga.'",
          accepted: [
            "きょうじゅうにおねがいします。",
            "きょうじゅうに おねがいします。",
            "きょうじゅうにおねがいします"
          ],
          answer: "きょうじゅうにおねがいします。",
          answerRomaji: "Kyoujuu ni onegaishimasu.",
          explain: "きょうじゅうに berarti dalam hari ini juga (tidak boleh lewat ke besok). Kata おねがいします membuatnya sopan."
        }
      ]
    },
    "42": {
      candoNo: "42",
      lesson: 10,
      items: [
        {
          id: "c42-a",
          type: "type-answer",
          instruction: "Tulis permintaanmu dalam bahasa Jepang memakai kana.",
          scenario: "Kamu butuh stapler milik rekan kerja.",
          prompt: "Minta pinjam stapler dengan sopan.",
          accepted: [
            "すみません、ほちきすをかしてください。",
            "すみません、ほちきす、かしてください。",
            "すみません、ほちきすをかりてもいいですか。"
          ],
          answer: "すみません、ほちきすをかしてください。",
          answerRomaji: "Sumimasen, hochikisu o kashite kudasai.",
          explain: "かしてください berarti 'tolong pinjamkan'. かりてもいいですか berarti 'boleh saya pinjam?'. Jangan memakai かりてください."
        },
        {
          id: "c42-b",
          type: "audio-choice",
          instruction: "Dengarkan percakapan berikut. Pilih barang yang dipinjam.",
          scenario: "Kamu meminjam sesuatu kepada rekan kerja di meja sebelah.",
          audio: "すみません、じゅうでんき、かりてもいいですか。はい、どうぞ。ありがとうございます。",
          options: ["じゅうでんき", "ほちきす", "のり", "でんたく"],
          optionRomajis: ["Juudenki", "Hochikisu", "Nori", "Dentaku"],
          answer: 0,
          explain: "じゅうでんき berarti pengisi daya atau charger. かりてもいいですか adalah permintaan izin meminjam."
        },
        {
          id: "c42-c",
          type: "audio-choice",
          instruction: "Dengarkan percakapan singkat berikut. Pilih barang yang dipinjam.",
          scenario: "Rekan kerja meminjam alat tulis di meja resepsionis.",
          audio: "すみません、くろいぺんをかしてください。はい、どうぞ。あとでかえします。",
          options: [
            "Kertas fotokopi",
            "Penghapus",
            "Pena hitam",
            "Penghitung kalkulator"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "くろいぺん berarti pena hitam. あとでかえします berarti nanti saya kembalikan."
        },
        {
          id: "c42-d",
          type: "audio-choice",
          instruction: "Dengarkan percakapan berikut. Apa alasan barang belum bisa dipinjam?",
          scenario: "Kamu ingin meminjam gunting milik rekan meja sebelah.",
          audio: "はさみ、ちょっとつかってもいいですか。すみません、いまつかっています。",
          options: [
            "Guntingnya hilang",
            "Sedang dipakai saat ini",
            "Ada di lantai 1",
            "Sudah dipinjam Pak Tanaka"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 1,
          explain: "いまつかっています berarti sekarang sedang dipakai. Jadi permintaannya ditolak dengan sopan."
        },
        {
          id: "c42-e",
          type: "type-answer",
          instruction: "Tulis permintaan izin dalam bahasa Jepang memakai kana.",
          scenario: "Baterai HP kamu hampir habis saat istirahat kerja.",
          prompt: "Tanyakan dengan sopan: 'Boleh saya pinjam charger HP?'",
          accepted: [
            "すまほのじゅうでんきをかりてもいいですか。",
            "すみません、すまほのじゅうでんきをかりてもいいですか。",
            "じゅうでんきをかりてもいいですか。",
            "スマホのじゅうでんきをかりてもいいですか。"
          ],
          answer: "すまほのじゅうでんきをかりてもいいですか。",
          answerRomaji: "Sumaho no juudenki o karite mo ii desu ka.",
          explain: "かりてもいいですか berarti 'boleh saya pinjam?'. Jangan tertukar dengan かしてください ('tolong pinjamkan')."
        }
      ]
    },
    "43": {
      candoNo: "43",
      lesson: 10,
      items: [
        {
          id: "c43-a",
          type: "reading-choice",
          instruction: "Baca daftar periksa berikut, lalu pilih jawaban yang benar.",
          materialTitle: "もちものチェックリスト",
          materialLines: [
            { jp: "☑ 名札[なふだ]", romaji: "Nafuda", id: "Kartu nama dada" },
            { jp: "☑ 作業服[さぎょうふく]", romaji: "Sagyoufuku", id: "Seragam kerja" },
            { jp: "☐ 安全靴[あんぜんぐつ]", romaji: "Anzengutsu", id: "Sepatu keselamatan" },
            { jp: "☑ 手袋[てぶくろ]", romaji: "Tebukuro", id: "Sarung tangan" }
          ],
          question: "Barang apa yang belum dicentang?",
          options: ["あんぜんぐつ", "なふだ", "さぎょうふく", "てぶくろ"],
          optionRomajis: ["Anzengutsu", "Nafuda", "Sagyoufuku", "Tebukuro"],
          answer: 0,
          explain: "Tanda ☐ berarti belum dicentang. あんぜんぐつ adalah sepatu keselamatan kerja."
        },
        {
          id: "c43-b",
          type: "type-answer",
          instruction: "Tulis pertanyaanmu dalam bahasa Jepang memakai kana.",
          scenario: "Kamu sudah menyiapkan perlengkapan dan ingin memastikan hasilnya kepada senior.",
          prompt: "Tanyakan: 'Permisi, apakah ini sudah benar?'",
          accepted: [
            "すみません、これであっていますか。",
            "これであっていますか。",
            "すみません、これで あっていますか。"
          ],
          answer: "すみません、これであっていますか。",
          answerRomaji: "Sumimasen, kore de atte imasu ka.",
          explain: "これであっていますか dipakai untuk memastikan pekerjaan sudah benar sebelum dilaporkan ke senior."
        },
        {
          id: "c43-c",
          type: "reading-choice",
          instruction: "Baca daftar periksa perlengkapan kerja berikut, lalu pilih item yang belum siap.",
          materialTitle: "さぎょうまえちぇっくりすと",
          materialLines: [
            { jp: "☑ マスク", romaji: "Masuku", id: "Masker penutup mulut" },
            { jp: "☑ 手袋[てぶくろ]", romaji: "Tebukuro", id: "Sarung tangan kerja" },
            { jp: "☑ 名札[なふだ]", romaji: "Nafuda", id: "Kartu nama dada" },
            { jp: "☐ 筆記用具[ひっきようぐ]・メモ", romaji: "Hikki yougu / memo", id: "Alat tulis dan buku catatan saku" }
          ],
          question: "Perlengkapan mana yang belum dicentang?",
          options: ["ますく", "てぶくろ", "なふだ", "ひっきようぐ・めも"],
          optionRomajis: ["Masuku", "Tebukuro", "Nafuda", "Hikki yougu / memo"],
          answer: 3,
          explain: "Tanda ☐ berarti belum dicek/belum siap. ひっきようぐ・めも adalah alat tulis dan buku catatan saku."
        },
        {
          id: "c43-d",
          type: "audio-choice",
          instruction: "Dengarkan pengecekan sebelum shift berikut. Pilih barang yang terlupa.",
          scenario: "Pemimpin shift memeriksa kelengkapan seragam karyawan.",
          audio: "なふだはつけていますか。はい。でも、ますくをわすれました。じゃあ、じむしょでもらってください。",
          options: [
            "Kartu nama dada",
            "Sepatu keselamatan",
            "Masker",
            "Sarung tangan"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "ますくをわすれました berarti lupa membawa masker. なふだ sudah dipakai (はい)."
        },
        {
          id: "c43-e",
          type: "type-answer",
          instruction: "Tulis pertanyaan pengecekan dalam bahasa Jepang memakai kana.",
          scenario: "Kamu selesai menghitung stok dan ingin memastikan jumlahnya kepada senior.",
          prompt: "Tanyakan: 'Maaf, apakah jumlah ini sudah benar?'",
          accepted: [
            "すみません、このかずであっていますか。",
            "このかずであっていますか。",
            "すみません、この かずで あっていますか。"
          ],
          answer: "すみません、このかずであっていますか。",
          answerRomaji: "Sumimasen, kono kazu de atte imasu ka.",
          explain: "〜であっていますか dipakai untuk memastikan kebenaran angka, langkah, atau barang. かず berarti jumlah."
        }
      ]
    },

    /* ================= BAB 11 ================= */
    "44": {
      candoNo: "44",
      lesson: 11,
      items: [
        {
          id: "c44-a",
          type: "type-answer",
          instruction: "Tulis pertanyaanmu dalam bahasa Jepang memakai kana.",
          scenario: "Kamu berbincang dengan rekan kerja baru.",
          prompt: "Tanyakan hobinya: 'Hobi Anda apa?'",
          accepted: [
            "しゅみはなんですか。",
            "しゅみは なんですか。",
            "しゅみはなんですか"
          ],
          answer: "しゅみはなんですか。",
          answerRomaji: "Shumi wa nan desu ka.",
          explain: "Sebelum ですか dipakai なん, bukan なに. Jadi bentuk yang benar adalah しゅみはなんですか."
        },
        {
          id: "c44-b",
          type: "audio-choice",
          instruction: "Dengarkan percakapan berikut. Pilih hobi orang tersebut.",
          scenario: "Dua rekan kerja berbincang tentang hobi saat istirahat.",
          audio: "しゅみはなんですか。しゃしんをとることです。",
          options: ["しゃしん", "りょうり", "どくしょ", "おんがく"],
          optionRomajis: ["Shashin", "Ryouri", "Dokusho", "Ongaku"],
          answer: 0,
          explain: "しゃしんをとることです berarti hobinya memotret atau fotografi."
        },
        {
          id: "c44-c",
          type: "audio-choice",
          instruction: "Dengarkan perkenalan hobi berikut. Pilih hobi pembicara.",
          scenario: "Seorang rekan kerja menceritakan kegiatannya saat istirahat siang.",
          audio: "しゅみはりょうりをつくることです。とくに、いんどねしありょうりがすきです。",
          options: [
            "Fotografi",
            "Memasak",
            "Bermain musik",
            "Membaca buku"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 1,
          explain: "りょうりをつくることです berarti hobinya memasak, khususnya masakan Indonesia."
        },
        {
          id: "c44-d",
          type: "audio-choice",
          instruction: "Dengarkan percakapan singkat berikut. Pilih hobi orang tersebut.",
          scenario: "Dua teman baru berkenalan di ruang istirahat.",
          audio: "しゅみはなんですか。よるにまんがをよむことです。",
          options: [
            "Menonton film di malam hari",
            "Berolahraga di pagi hari",
            "Membaca manga di malam hari",
            "Bernyanyi karaoke"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "まんがをよむことです berarti hobinya membaca manga. よるに menandai waktu malam hari."
        },
        {
          id: "c44-e",
          type: "type-answer",
          instruction: "Tulis jawabanmu dalam bahasa Jepang memakai kana.",
          scenario: "Rekan kerja bertanya tentang hobimu.",
          prompt: "Jawab: 'Hobi saya mendengarkan musik.'",
          accepted: [
            "わたしのしゅみはおんがくをきくことです。",
            "しゅみはおんがくをきくことです。",
            "わたしのしゅみは おんがくを きくことです。"
          ],
          answer: "わたしのしゅみはおんがくをきくことです。",
          answerRomaji: "Watashi no shumi wa ongaku o kiku koto desu.",
          explain: "Untuk menyatakan hobi berupa aktivitas, ubah kata kerja ke bentuk kamus lalu tambah ことです (きくことです)."
        }
      ]
    },
    "45": {
      candoNo: "45",
      lesson: 11,
      items: [
        {
          id: "c45-a",
          type: "type-answer",
          instruction: "Tulis jawabanmu dalam bahasa Jepang memakai kana.",
          scenario: "Teman bertanya tentang olahraga kesukaanmu.",
          prompt: "Jawab: 'Saya suka bulu tangkis.'",
          accepted: [
            "ばどみんとんがすきです。",
            "スポーツはばどみんとんがすきです。",
            "ばどみんとんが すきです。"
          ],
          answer: "ばどみんとんがすきです。",
          answerRomaji: "Badominton ga suki desu.",
          explain: "Pola (benda) がすきです menyatakan kesukaan. スポーツは boleh ditambahkan di depan sebagai topik."
        },
        {
          id: "c45-b",
          type: "audio-choice",
          instruction: "Dengarkan percakapan tentang anime. Pilih genre yang disukai.",
          scenario: "Kamu dan teman membicarakan anime favorit.",
          audio: "どんなアニメがすきですか。あくしょんアニメがすきです。",
          options: ["あくしょん", "ほらー", "らぶこめ", "みすてりー"],
          optionRomajis: ["Akushon", "Horaa", "Rabukome", "Misuterii"],
          answer: 0,
          explain: "どんな〜がすきですか menanyakan jenis atau genre. あくしょん berarti aksi."
        },
        {
          id: "c45-c",
          type: "audio-choice",
          instruction: "Dengarkan percakapan tentang musik. Pilih pernyataan yang tepat.",
          scenario: "Kamu mengobrol soal genre musik dengan rekan kerja.",
          audio: "どんなおんがくがすきですか。ろっくがだいすきです。でも、じゃずはあまりききません。",
          options: [
            "Sangat suka jazz dan jarang dengar rock",
            "Suka keduanya sama banyak",
            "Tidak suka musik sama sekali",
            "Sangat suka rock tetapi jarang dengar jazz"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "だいすき berarti sangat suka. あまりききません berarti jarang mendengarkan (bukan tidak pernah sama sekali)."
        },
        {
          id: "c45-d",
          type: "audio-choice",
          instruction: "Dengarkan percakapan olahraga berikut. Pilih olahraga yang disukai.",
          scenario: "Dua teman membicarakan olahraga favorit mereka.",
          audio: "さっかーはすきですか。ううん、ぜんぜんすきじゃないです。ばすけっとぼーるがすきです。",
          options: [
            "さっかー",
            "ばすけっとぼーる",
            "ばどみんとん",
            "てにす"
          ],
          optionRomajis: [
            "Sakkaa",
            "Basukettobooru",
            "Badominton",
            "Tenisu"
          ],
          answer: 1,
          explain: "ぜんぜんすきじゃないです = sama sekali tidak suka sepak bola. Olahraga yang disukai adalah ばすけっとぼーる (bola basket)."
        },
        {
          id: "c45-e",
          type: "type-answer",
          instruction: "Tulis ceritamu dalam bahasa Jepang memakai kana.",
          scenario: "Teman bertanya hiburan apa yang paling kamu sukai.",
          prompt: "Ceritakan: 'Saya sangat suka manga. Tetapi saya jarang menonton TV.'",
          accepted: [
            "まんががだいすきです。でも、てれびはあまりみません。",
            "わたしはまんががだいすきです。でも、てれびはあまりみません。",
            "まんががだいすきです。でも、テレビはあまりみません。",
            "まんがが だいすきです。でも、てれびは あまり みません。"
          ],
          answer: "まんががだいすきです。でも、てれびはあまりみません。",
          answerRomaji: "Manga ga daisuki desu. Demo, terebi wa amari mimasen.",
          explain: "だいすき berarti sangat suka. Kata keterangan あまり selalu berpasangan dengan kata kerja negatif (あまりみません)."
        }
      ]
    },
    "46": {
      candoNo: "46",
      lesson: 11,
      items: [
        {
          id: "c46-a",
          type: "type-answer",
          instruction: "Tulis ceritamu dalam bahasa Jepang memakai kana.",
          scenario: "Rekan kerja bertanya kegiatanmu di hari libur.",
          prompt: "Ceritakan: 'Di hari libur saya biasanya menonton film di rumah. Kadang saya memasak bersama teman.'",
          accepted: [
            "やすみのひはたいていうちでえいがをみます。ときどきともだちとりょうりをします。",
            "やすみのひは たいてい うちで えいがを みます。ときどき ともだちと りょうりを します。",
            "やすみのひはたいていうちでえいがをみます。ときどき、ともだちとりょうりをします。"
          ],
          answer: "やすみのひはたいていうちでえいがをみます。ときどきともだちとりょうりをします。",
          answerRomaji: "Yasumi no hi wa taitei uchi de eiga o mimasu. Tokidoki tomodachi to ryouri o shimasu.",
          explain: "たいてい berarti biasanya, ときどき berarti kadang-kadang. Tempat aktivitas memakai で (うちで)."
        },
        {
          id: "c46-b",
          type: "audio-choice",
          instruction: "Dengarkan cerita berikut. Pilih kegiatan yang biasanya dilakukan.",
          scenario: "Temanmu menceritakan kebiasaannya pada hari libur.",
          audio: "やすみのひはたいていこうえんでてにすをします。ときどきともだちとりょうりをします。",
          options: [
            "Bermain tenis di taman",
            "Memasak di rumah setiap hari",
            "Menonton film di kafe",
            "Berbelanja di stasiun"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "たいてい berarti biasanya, jadi kegiatan utamanya bermain tenis di taman. Memasak hanya ときどき."
        },
        {
          id: "c46-c",
          type: "audio-choice",
          instruction: "Dengarkan cerita hari libur berikut. Pilih pernyataan yang sesuai.",
          scenario: "Seorang rekan kerja berbagi kebiasaan akhir pekannya.",
          audio: "やすみのひはよくかいものにいきます。ときどき、ともだちとからおけにもいきます。",
          options: [
            "Jarang belanja dan selalu karaoke",
            "Tidak pernah keluar rumah saat libur",
            "Sering belanja dan kadang karaoke bersama teman",
            "Belanja sendirian setiap pagi"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "よく berarti sering (frekuensi tinggi), sedangkan ときどき berarti kadang-kadang."
        },
        {
          id: "c46-d",
          type: "audio-choice",
          instruction: "Dengarkan kebiasaan hari Minggu berikut. Di mana ia belajar bahasa Jepang?",
          scenario: "Temanmu menceritakan tempat favoritnya di hari libur.",
          audio: "まいしゅうにちようびは、えきのちかくのかふぇでにほんごをべんきょうします。",
          options: [
            "Di rumah",
            "Di perpustakaan kantor",
            "Di taman kota",
            "Di kafe dekat stasiun"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "えきのちかくのかふぇで menunjukkan tempat belajarnya adalah kafe dekat stasiun."
        },
        {
          id: "c46-e",
          type: "type-answer",
          instruction: "Tulis kebiasaanmu dalam bahasa Jepang memakai kana.",
          scenario: "Teman bertanya kegiatan yang sering kamu lakukan saat libur.",
          prompt: "Ceritakan: 'Di hari libur saya sering bermain game di rumah.'",
          accepted: [
            "やすみのひはよくうちでげーむをします。",
            "やすみのひはよくいえでげーむをします。",
            "やすみのひは よく うちで げーむを します。",
            "やすみのひはよくうちでゲームをします。"
          ],
          answer: "やすみのひはよくうちでげーむをします。",
          answerRomaji: "Yasumi no hi wa yoku uchi de geemu o shimasu.",
          explain: "よく menyatakan frekuensi sering. Tempat melakukan aktivitas selalu memakai partikel で (うちで)."
        }
      ]
    },
    "47": {
      candoNo: "47",
      lesson: 11,
      items: [
        {
          id: "c47-a",
          type: "reading-choice",
          instruction: "Baca profil media sosial berikut, lalu pilih jawaban yang benar.",
          materialTitle: "プロフィール（ラカ）",
          materialLines: [
            { jp: "なまえ：ラカ", romaji: "Namae: Raka", id: "Nama: Raka" },
            { jp: "しゅみ：しゃしん・りょうり・アニメ", romaji: "Shumi: shashin, ryouri, anime", id: "Hobi: fotografi, memasak, anime" },
            { jp: "すきなスポーツ：バドミントン", romaji: "Suki na supootsu: badominton", id: "Olahraga favorit: bulu tangkis" },
            { jp: "やすみのひはカフェでにほんごをべんきょうします。", romaji: "Yasumi no hi wa kafe de Nihongo o benkyou shimasu.", id: "Hari libur belajar bahasa Jepang di kafe" }
          ],
          question: "Kegiatan apa yang TIDAK termasuk hobi Raka?",
          options: ["てにす", "しゃしん", "りょうり", "アニメ"],
          optionRomajis: ["Tenis", "Shashin", "Ryouri", "Anime"],
          answer: 0,
          explain: "Hobi yang tertulis adalah しゃしん, りょうり, dan アニメ. てにす tidak ada; olahraga favoritnya バドミントン."
        },
        {
          id: "c47-b",
          type: "audio-choice",
          instruction: "Dengarkan isi unggahan profil berikut. Pilih hobinya.",
          scenario: "Kamu mendengarkan teman membacakan profil media sosialnya.",
          audio: "わたしのしゅみはおんがくをきくことです。まいしゅうどようびにコンサートにいきます。",
          options: ["おんがく", "しゃしん", "どくしょ", "りょうり"],
          optionRomajis: ["Ongaku", "Shashin", "Dokusho", "Ryouri"],
          answer: 0,
          explain: "おんがくをきくことです berarti hobinya mendengarkan musik. まいしゅうどようびに berarti setiap hari Sabtu."
        },
        {
          id: "c47-c",
          type: "reading-choice",
          instruction: "Baca profil media sosial berikut, lalu pilih kegiatan Mika di kafe.",
          materialTitle: "ぷろふぃーる（ミカ）",
          materialLines: [
            { jp: "なまえ：ミカ（おおさか）", romaji: "Namae: Mika (Oosaka)", id: "Nama: Mika (Osaka)" },
            { jp: "しゅみ：えいが・りょこう", romaji: "Shumi: eiga, ryokou", id: "Hobi: film, wisata" },
            { jp: "すきなスポーツ：すいえい", romaji: "Suki na supootsu: suiei", id: "Olahraga favorit: berenang" },
            { jp: "やすみのひ：カフェでどくしょ", romaji: "Yasumi no hi: kafe de dokusho", id: "Hari libur: membaca buku di kafe" }
          ],
          question: "Apa yang dilakukan Mika di kafe pada hari libur?",
          options: ["りょこう", "どくしょ", "すいえい", "えいが"],
          optionRomajis: ["Ryokou", "Dokusho", "Suiei", "Eiga"],
          answer: 1,
          explain: "Baris terakhir menulis かふぇでどくしょ (membaca buku di kafe). すいえい adalah olahraga favoritnya."
        },
        {
          id: "c47-d",
          type: "type-answer",
          instruction: "Tulis kalimat singkat untuk profilmu memakai kana.",
          scenario: "Kamu menulis minatmu di bio media sosial baru.",
          prompt: "Tulis: 'Saya suka anime dan manga.'",
          accepted: [
            "あにめやまんががすきです。",
            "アニメやまんががすきです。",
            "あにめとまんががすきです。",
            "わたしはあにめやまんががすきです。"
          ],
          answer: "あにめやまんががすきです。",
          answerRomaji: "Anime ya manga ga suki desu.",
          explain: "Partikel や dipakai untuk menyebut contoh dari beberapa hal yang disukai (anime, manga, dan sejenisnya). Gunakan が sebelum すきです."
        },
        {
          id: "c47-e",
          type: "type-answer",
          instruction: "Tulis komentar singkatmu dalam bahasa Jepang memakai kana.",
          scenario: "Kamu melihat hobi fotografi teman di profil media sosialnya dan tertarik belajar.",
          prompt: "Komentar: 'Lain kali ajari saya, ya!'",
          accepted: [
            "こんどおしえてください。",
            "こんど おしえてください。",
            "こんどおしえてください"
          ],
          answer: "こんどおしえてください。",
          answerRomaji: "Kondo oshiete kudasai.",
          explain: "こんど berarti lain kali/nanti, dan おしえてください berarti tolong ajari atau beri tahu."
        }
      ]
    },

    /* ================= BAB 12 ================= */
    "48": {
      candoNo: "48",
      lesson: 12,
      items: [
        {
          id: "c48-a",
          type: "reading-choice",
          instruction: "Baca poster acara berikut, lalu pilih jawaban yang benar.",
          materialTitle: "ちいきのなつまつり（ポスター）",
          materialLines: [
            { jp: "日時[にちじ]：8がつ9にち（どようび）16:00〜20:00", romaji: "Nichiji: 8-gatsu 9-nichi (doyoubi) 16:00-20:00", id: "Sabtu, 9 Agustus, pukul 16.00–20.00" },
            { jp: "場所[ばしょ]：ちゅうおうこうえん", romaji: "Basho: Chuuou kouen", id: "Tempat: Taman Pusat" },
            { jp: "参加費[さんかひ]：無料[むりょう]", romaji: "Sankahi: muryou", id: "Biaya partisipasi: gratis" },
            { jp: "雨天中止[うてんちゅうし]", romaji: "Uten chuushi", id: "Dibatalkan apabila hujan" }
          ],
          question: "Kapan festival dimulai?",
          options: ["16:00", "18:00", "20:00", "8:00"],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "にちじ menunjukkan tanggal dan jam. Acara mulai pukul 16.00 dan selesai pukul 20.00."
        },
        {
          id: "c48-b",
          type: "type-answer",
          instruction: "Tulis pengumumanmu dalam bahasa Jepang memakai kana.",
          scenario: "Kamu mengabarkan poster festival kepada teman.",
          prompt: "Kabarkan: 'Hari Sabtu ada festival musim panas di Taman Pusat.'",
          accepted: [
            "どようびにちゅうおうこうえんでなつまつりがあります。",
            "どようび、ちゅうおうこうえんでなつまつりがあります。",
            "どようびに ちゅうおうこうえんで なつまつりが あります。"
          ],
          answer: "どようびにちゅうおうこうえんでなつまつりがあります。",
          answerRomaji: "Doyoubi ni Chuuou kouen de natsumatsuri ga arimasu.",
          explain: "Acara memakai pola (waktu) に (tempat) で (acara) が あります. Tempat berlangsungnya acara memakai で."
        },
        {
          id: "c48-c",
          type: "reading-choice",
          instruction: "Baca poster festival berikut, lalu pilih biaya masuknya.",
          materialTitle: "せかいのごはんふぇすてぃばる",
          materialLines: [
            { jp: "日時[にちじ]：10がつ12にち（にち）11:00〜17:00", romaji: "Nichiji: 10-gatsu 12-nichi (nichi) 11:00-17:00", id: "Minggu, 12 Oktober, pukul 11.00–17.00" },
            { jp: "場所[ばしょ]：えきまえひろば", romaji: "Basho: Ekimae hiroba", id: "Tempat: alun-alun depan stasiun" },
            { jp: "参加費[さんかひ]：500えん", romaji: "Sankahi: 500-en", id: "Biaya partisipasi: 500 yen" },
            { jp: "申込[もうしこみ]：ふよう（そのままきてください）", romaji: "Moushikomi: fuyou (sono mama kite kudasai)", id: "Pendaftaran: tidak perlu (langsung datang)" }
          ],
          question: "Berapa biaya untuk ikut acara tersebut?",
          options: ["むりょう", "100えん", "500えん", "1000えん"],
          optionRomajis: ["Muryou", "100-en", "500-en", "1000-en"],
          answer: 2,
          explain: "さんかひ tertulis 500えん. Jangan tertukar dengan poster lain yang menulis むりょう (gratis)."
        },
        {
          id: "c48-d",
          type: "audio-choice",
          instruction: "Dengarkan pengumuman acara berikut. Apa yang terjadi jika hujan?",
          scenario: "Ada pengumuman acara akhir pekan di papan informasi kantor.",
          audio: "らいしゅうのにちようび、こうえんでこんさーとがあります。あめのときはちゅうしです。",
          options: [
            "Dipindahkan ke dalam gedung",
            "Dimulai lebih awal",
            "Tetap berjalan seperti biasa",
            "Dibatalkan"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "あめのときはちゅうしです berarti dibatalkan apabila hujan (sama artinya dengan istilah poster うてんちゅうし)."
        },
        {
          id: "c48-e",
          type: "type-answer",
          instruction: "Tulis pengumumanmu dalam bahasa Jepang memakai kana.",
          scenario: "Kamu memberi tahu rekan kerja tentang acara konser minggu ini.",
          prompt: "Kabarkan: 'Hari Minggu ada konser di alun-alun depan stasiun.'",
          accepted: [
            "にちようびにえきまえひろばでこんさーとがあります。",
            "にちようび、えきまえひろばでこんさーとがあります。",
            "にちようびに えきまえひろばで こんさーとが あります。"
          ],
          answer: "にちようびにえきまえひろばでこんさーとがあります。",
          answerRomaji: "Nichiyoubi ni ekimae hiroba de konsaato ga arimasu.",
          explain: "Waktu acara memakai に (にちようびに), sedangkan tempat berlangsungnya acara memakai で (えきまえひろばで), bukan に."
        }
      ]
    },
    "49": {
      candoNo: "49",
      lesson: 12,
      items: [
        {
          id: "c49-a",
          type: "type-answer",
          instruction: "Tulis pertanyaanmu dalam bahasa Jepang memakai kana.",
          scenario: "Kamu ingin tahu apakah temanmu ikut festival hari Sabtu.",
          prompt: "Tanyakan: 'Apakah kamu ikut festival hari Sabtu?'",
          accepted: [
            "どようびのまつりにいきますか。",
            "どようびのなつまつりにいきますか。",
            "どようびの まつりに いきますか。"
          ],
          answer: "どようびのまつりにいきますか。",
          answerRomaji: "Doyoubi no matsuri ni ikimasu ka.",
          explain: "Pola (acara) にいきますか menanyakan apakah seseorang pergi ke acara. Partikel の menghubungkan どようび dan まつり."
        },
        {
          id: "c49-b",
          type: "audio-choice",
          instruction: "Dengarkan percakapan berikut. Pilih pernyataan yang benar tentang teman itu.",
          scenario: "Kamu menanyakan rencana teman untuk festival hari Sabtu.",
          audio: "どようびのまつりにいきますか。はい、いきます。ともだちもいきます。",
          options: [
            "Dia ikut festival dan temannya juga ikut",
            "Dia tidak ikut festival",
            "Dia ikut festival sendirian",
            "Temannya ikut, tetapi dia tidak ikut"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "はい、いきます berarti dia ikut. ともだちもいきます berarti temannya juga ikut."
        },
        {
          id: "c49-c",
          type: "audio-choice",
          instruction: "Dengarkan percakapan singkat berikut. Pilih pernyataan yang benar.",
          scenario: "Kamu menanyakan festival film minggu depan kepada rekan kerja.",
          audio: "らいしゅうのえいがさい、しっていますか。いいえ、しりません。いつですか。",
          options: [
            "Dia sudah membeli tiketnya",
            "Dia tidak tahu tentang acara itu",
            "Dia tidak ingin pergi ke acara itu",
            "Dia yang menyelenggarakan acaranya"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 1,
          explain: "いいえ、しりません berarti 'tidak, saya tidak tahu' (bentuk negatif dari しっています adalah しりません, bukan しっていません)."
        },
        {
          id: "c49-d",
          type: "audio-choice",
          instruction: "Dengarkan jawaban temanmu berikut. Apakah dia sudah pasti ikut?",
          scenario: "Kamu mengonfirmasi kehadiran teman di pesta besok.",
          audio: "あしたのぱーてぃーにいきますか。まだわかりません。きょうのよる、かくにんします。",
          options: [
            "Sudah pasti ikut",
            "Sudah pasti tidak ikut",
            "Belum pasti, akan mengecek nanti malam",
            "Akan datang terlambat besok malam"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "まだわかりません berarti belum tahu/belum pasti, lalu きょうのよる、かくにんします = akan saya cek nanti malam."
        },
        {
          id: "c49-e",
          type: "type-answer",
          instruction: "Tulis pertanyaanmu dalam bahasa Jepang memakai kana.",
          scenario: "Kamu membuka obrolan dengan menanyakan apakah teman tahu acara budaya.",
          prompt: "Tanyakan: 'Apakah kamu tahu festival masakan dunia?'",
          accepted: [
            "せかいのりょうりのまつり、しっていますか。",
            "せかいのりょうりのまつりをしっていますか。",
            "せかいのりょうりのまつり、しっていますか"
          ],
          answer: "せかいのりょうりのまつり、しっていますか。",
          answerRomaji: "Sekai no ryouri no matsuri, shitte imasu ka.",
          explain: "しっていますか dipakai untuk menanyakan apakah lawan bicara mengetahui suatu informasi atau acara."
        }
      ]
    },
    "50": {
      candoNo: "50",
      lesson: 12,
      items: [
        {
          id: "c50-a",
          type: "type-answer",
          instruction: "Tulis ajakanmu dalam bahasa Jepang memakai kana.",
          scenario: "Kamu mengajak rekan kerja makan bersama.",
          prompt: "Ajak: 'Mau pergi makan yakiniku bersama?'",
          accepted: [
            "いっしょにやきにくをたべにいきませんか。",
            "やきにくをたべにいきませんか。",
            "みんなでやきにくをたべにいきませんか。"
          ],
          answer: "いっしょにやきにくをたべにいきませんか。",
          answerRomaji: "Issho ni yakiniku o tabe ni ikimasen ka.",
          explain: "Pola kata kerja (tanpa ます) + にいきませんか dipakai untuk mengajak. たべにいきませんか berarti 'mau pergi makan?'."
        },
        {
          id: "c50-b",
          type: "audio-choice",
          instruction: "Dengarkan ajakan berikut. Pilih kegiatan yang diajakkan.",
          scenario: "Rekan kerja mengajakmu melakukan sesuatu setelah kerja.",
          audio: "こんど、みんなでやきにくをたべにいきませんか。いいですね。いきましょう。",
          options: [
            "Makan yakiniku bersama",
            "Menonton film bersama",
            "Belanja di mal",
            "Memasak di kantor"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "やきにくをたべにいきませんか adalah ajakan pergi makan yakiniku. いきましょう berarti 'ayo pergi'."
        },
        {
          id: "c50-c",
          type: "audio-choice",
          instruction: "Dengarkan percakapan ajakan makan siang berikut. Mengapa ajakannya ditolak?",
          scenario: "Kamu mengajak rekan kerja makan ramen saat jam istirahat.",
          audio: "おひる、いっしょにらーめんをたべにいきませんか。ごめん、きょうはおべんとうがあります。",
          options: [
            "Tidak suka ramen",
            "Tidak ada jam istirahat",
            "Sudah janji dengan atasan",
            "Membawa bekal hari ini"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "きょうはおべんとうがあります berarti hari ini membawa bekal, jadi tidak bisa ikut makan ramen di luar."
        },
        {
          id: "c50-d",
          type: "audio-choice",
          instruction: "Dengarkan ajakan berikut. Apa tujuan pergi ke taman?",
          scenario: "Seorang teman mengajakmu pergi besok pagi.",
          audio: "あした、こうえんにしゃしんをとりにいきましょう。いいですね、ぜひいきたいです。",
          options: [
            "Bermain tenis",
            "Memotret",
            "Makan siang",
            "Menonton konser"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 1,
          explain: "しゃしんをとりにいきましょう menggunakan pola (kata kerja hapus ます) + にいきます untuk tujuan pergi, yaitu memotret."
        },
        {
          id: "c50-e",
          type: "type-answer",
          instruction: "Tulis ajakanmu dalam bahasa Jepang memakai kana.",
          scenario: "Kamu mengajak teman menonton film di akhir pekan.",
          prompt: "Ajak dengan antusias: 'Ayo pergi menonton film bersama!'",
          accepted: [
            "いっしょにえいがをみにいきましょう。",
            "えいがをみにいきましょう。",
            "いっしょに えいがを みに いきましょう。",
            "いっしょにえいがにいきましょう。"
          ],
          answer: "いっしょにえいがをみにいきましょう。",
          answerRomaji: "Issho ni eiga o mi ni ikimashou.",
          explain: "Kata kerja みます diubah menjadi み (hapus ます) lalu diikuti にいきましょう untuk ajakan 'ayo pergi menonton'."
        }
      ]
    },
    "51": {
      candoNo: "51",
      lesson: 12,
      items: [
        {
          id: "c51-a",
          type: "reading-choice",
          instruction: "Baca percakapan chat berikut, lalu pilih balasan yang paling tepat.",
          materialTitle: "グループチャットのさそい",
          materialLines: [
            { jp: "ミキ：どようび、いっしょにえいがにいきませんか？", romaji: "Miki: Doyoubi, issho ni eiga ni ikimasen ka?", id: "Miki: Sabtu, mau pergi nonton film bareng?" },
            { jp: "ラカ：いいですね！なんじにあいますか？", romaji: "Raka: Ii desu ne! Nanji ni aimasu ka?", id: "Raka: Bagus! Ketemuan jam berapa?" },
            { jp: "ミキ：ごご2じにえきでどうですか？", romaji: "Miki: Gogo niji ni eki de dou desu ka?", id: "Miki: Jam 2 siang di stasiun, bagaimana?" }
          ],
          question: "Balasan mana yang paling tepat untuk menyetujui ajakan Miki?",
          options: [
            "はい、いきます。ごご2じにえきであいましょう。",
            "いいえ、いきません。ありがとう。",
            "ごめん、そのひはちょっと。",
            "なんじですか。わかりません。"
          ],
          optionRomajis: [
            "Hai, ikimasu. Gogo niji ni eki de aimashou.",
            "Iie, ikimasen. Arigatou.",
            "Gomen, sono hi wa chotto.",
            "Nanji desu ka. Wakarimasen."
          ],
          answer: 0,
          explain: "Persetujuan yang jelas menyebut ikut serta mengulang waktu dan tempat. Opsi lain menolak atau tidak menjawab ajakan."
        },
        {
          id: "c51-b",
          type: "type-answer",
          instruction: "Tulis balasan chat-mu dalam bahasa Jepang memakai kana.",
          scenario: "Teman mengajakmu ke festival hari Sabtu, tetapi hari itu kamu ada urusan.",
          prompt: "Tolak dengan halus, lalu ajak lain kali.",
          accepted: [
            "ごめんなさい、どようびはちょっとようじがあります。またこんどいきましょう。",
            "ごめん、そのひはちょっとようじがあって。またこんどいこう。",
            "ごめんなさい、どようびはちょっと。またこんどいきましょう。"
          ],
          answer: "ごめんなさい、どようびはちょっとようじがあります。またこんどいきましょう。",
          answerRomaji: "Gomen nasai, doyoubi wa chotto youji ga arimasu. Mata kondo ikimashou.",
          explain: "Rumus menolak halus: minta maaf + alasan ringan (ちょっとようじがあります) + ajakan lain kali (またこんどいきましょう)."
        },
        {
          id: "c51-c",
          type: "reading-choice",
          instruction: "Baca balasan chat undangan berikut, lalu pilih maksud balasan terakhir Rina.",
          materialTitle: "ちゃっとのへんしん",
          materialLines: [
            { jp: "けんた：らいしゅうのまつり、いく？", romaji: "Kenta: Raishuu no matsuri, iku?", id: "Kenta: Festival minggu depan, ikut?" },
            { jp: "りな：いく！たのしみ。", romaji: "Rina: Iku! Tanoshimi.", id: "Rina: Ikut! Tidak sabar nih." },
            { jp: "けんた：じゃあ、よじにえきであおう。", romaji: "Kenta: Jaa, yoji ni eki de aou.", id: "Kenta: Kalau begitu, ketemu jam 4 di stasiun ya." },
            { jp: "りな：ちょっとかくにんします。", romaji: "Rina: Chotto kakunin shimasu.", id: "Rina: Saya cek jadwal dulu ya." }
          ],
          question: "Apa arti pesan terakhir Rina?",
          options: [
            "Membatalkan rencana ikut festival",
            "Menyetujui bertemu jam 4 tanpa syarat",
            "Akan mengecek jadwalnya dulu",
            "Meminta bertemu di tempat lain"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "ちょっとかくにんします dipakai untuk mengatakan akan mengecek jadwal dulu sebelum mengonfirmasi jam pertemuan."
        },
        {
          id: "c51-d",
          type: "audio-choice",
          instruction: "Dengarkan balasan undangan berikut. Mengapa pembicara tidak bisa ikut?",
          scenario: "Temanmu membalas ajakan pergi menonton konser besok.",
          audio: "あしたのこんさーと、どうですか。ざんねんですが、あしたはしごとでいけません。またこんどおねがいします。",
          options: [
            "Sedang sakit",
            "Harus belajar untuk ujian",
            "Tidak tertarik menonton konser",
            "Tidak bisa karena bekerja"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "あしたはしごとでいけません berarti besok tidak bisa pergi karena ada pekerjaan. またこんどおねがいします menutup penolakan dengan hangat."
        },
        {
          id: "c51-e",
          type: "type-answer",
          instruction: "Tulis balasan persetujuanmu dalam bahasa Jepang memakai kana.",
          scenario: "Rekan kerja mengajakmu ikut festival makanan dunia akhir pekan ini.",
          prompt: "Balas dengan antusias: 'Bagus sekali! Saya sangat ingin ikut.'",
          accepted: [
            "いいですね。ぜひいきたいです。",
            "いいですね！ぜひいきたいです。",
            "いいですね。ぜひ いきたいです。",
            "ぜひいきたいです。"
          ],
          answer: "いいですね。ぜひいきたいです。",
          answerRomaji: "Ii desu ne. Zehi ikitai desu.",
          explain: "ぜひ menegaskan keinginan kuat ('sangat ingin / pasti mau') saat menyetujui ajakan dengan hangat."
        }
      ]
    }
  };

  const target = (window.MNN_IRODORI_A1_CANDO_TESTS = window.MNN_IRODORI_A1_CANDO_TESTS || {});
  Object.keys(tests).forEach((key) => {
    target[key] = tests[key];
  });
})();
