import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const jsonPath = join(root, "web", "data", "bank", "bab-23.json");

const DATA = {
  "b23-15": {
    qa: "Di depan とき, kata kerja memakai bentuk biasa; karena tindakannya belum terjadi, pakai bentuk kamus かりる.",
    oe: [
      "SALAH: かります adalah bentuk sopan (bentuk-ます); di depan とき harus bentuk biasa かりる.",
      "SALAH: かりて adalah bentuk-て, tidak bisa langsung diikuti とき.",
      "BENAR: bentuk kamus かりる + とき menyatakan 'ketika akan meminjam'.",
      "SALAH: かり adalah bentuk-ます tanpa ます, bukan bentuk yang dipakai di depan とき."
    ]
  },
  "b23-16": {
    qa: "Bentuk negatif biasa dari わかります adalah わからない, lalu langsung disambung とき.",
    oe: [
      "SALAH: わかりません adalah bentuk sopan negatif; di depan とき harus bentuk biasa わからない.",
      "SALAH: わからなくて adalah bentuk-て negatif, tidak dipakai sebelum とき.",
      "SALAH: わかります termasuk Kelompok I, negatifnya わからない, bukan わかるない.",
      "BENAR: negatif biasa わからない + とき berarti 'ketika tidak mengerti'."
    ]
  },
  "b23-17": {
    qa: "Kata sifat-い langsung menempel pada とき tanpa な, の, atau perubahan bentuk.",
    oe: [
      "BENAR: いたい adalah KS-い dan langsung dipakai: いたい とき.",
      "SALAH: な bukan penghubung KS-い ke とき; な dipakai untuk KS-な.",
      "SALAH: の dipakai setelah kata benda, bukan setelah KS-い.",
      "SALAH: bentuk いたく dipakai untuk adverb atau negatif, bukan sebelum とき."
    ]
  },
  "b23-18": {
    qa: "ひま adalah kata sifat-な, jadi sebelum とき wajib memakai な.",
    oe: [
      "SALAH: の dipakai setelah kata benda, sedangkan ひま adalah KS-な.",
      "BENAR: ひまな とき adalah sambungan yang benar untuk KS-な.",
      "SALAH: だ tidak bisa langsung diikuti とき; KS-な memakai な di depan とき.",
      "SALAH: に bukan penghubung KS-な ke とき."
    ]
  },
  "b23-19": {
    qa: "こども adalah kata benda, sehingga sebelum とき memakai の.",
    oe: [
      "SALAH: な dipakai untuk KS-な, bukan untuk kata benda こども.",
      "SALAH: だ tidak dipakai di antara kata benda dan とき.",
      "BENAR: こどもの とき berarti 'ketika masih anak-anak'.",
      "SALAH: で menandai tempat atau alat, bukan penghubung kata benda ke とき."
    ]
  },
  "b23-20": {
    qa: "Kata benda memakai の sebelum とき, sedangkan kata sifat-な memakai な.",
    oe: [
      "SALAH: あめ adalah kata benda (butuh の) dan にぎやか adalah KS-な (butuh な); keduanya tertukar.",
      "SALAH: だ tidak bisa langsung diikuti とき pada kedua bagian.",
      "SALAH: に salah untuk あめ, sedangkan な benar untuk にぎやか.",
      "BENAR: あめの とき dan にぎやかな とき adalah pasangan yang tepat."
    ]
  },
  "b23-21": {
    qa: "Karena 「ただいま」 diucapkan setelah tiba di rumah, dipakai V-た + とき.",
    oe: [
      "BENAR: かえった とき berarti 'setelah pulang/tiba di rumah', tepat untuk ucapan ただいま.",
      "SALAH: かえる とき berarti 'saat masih dalam perjalanan pulang', belum tiba.",
      "SALAH: bentuk-て tidak bisa langsung diikuti とき.",
      "SALAH: bentuk sopan かえります tidak dipakai di depan とき."
    ]
  },
  "b23-22": {
    qa: "Karena membeli oleh-oleh terjadi di tengah perjalanan, dipakai V-る + とき.",
    oe: [
      "SALAH: かえった とき berarti setelah tiba, padahal membeli terjadi sebelum tiba.",
      "BENAR: かえる とき berarti 'saat dalam perjalanan pulang', sesuai とちゅう.",
      "SALAH: かえり adalah bentuk-ます tanpa ます, bukan bentuk sebelum とき.",
      "SALAH: bentuk negatif 'kalau tidak pulang' tidak sesuai makna kalimat."
    ]
  },
  "b23-23": {
    qa: "Karena 「いただきます」 diucapkan sebelum makan, dipakai V-る + とき.",
    oe: [
      "SALAH: たべた とき berarti setelah selesai makan (untuk ごちそうさま).",
      "SALAH: bentuk-て tidak bisa langsung diikuti とき.",
      "BENAR: たべる とき berarti 'sebelum/saat akan makan'.",
      "SALAH: bentuk sopan たべます tidak dipakai di depan とき."
    ]
  },
  "b23-24": {
    qa: "Karena bertemu teman masih dalam perjalanan ke kantor, dipakai V-る + とき.",
    oe: [
      "SALAH: いった とき berarti setelah tiba di kantor.",
      "SALAH: bentuk-て tidak bisa langsung diikuti とき.",
      "SALAH: bentuk sopan いきます tidak dipakai di depan とき.",
      "BENAR: いく とき berarti 'saat dalam perjalanan pergi', sesuai konteks."
    ]
  },
  "b23-25": {
    qa: "Pola akibat pasti memakai bentuk kamus + と: おす + と = おすと.",
    oe: [
      "BENAR: おす adalah bentuk kamus dari おします, lalu ditambah と.",
      "SALAH: おした adalah bentuk lampau; ～と akibat pasti memakai bentuk kamus.",
      "SALAH: bentuk-て tidak bisa digabung dengan と seperti ini.",
      "SALAH: bentuk sopan おします + と tidak dipakai dalam pola ini."
    ]
  },
  "b23-26": {
    qa: "Di depan と untuk akibat pasti atau gejala alam, kata kerja memakai bentuk kamus なる, bukan bentuk lampau.",
    oe: [
      "SALAH: bentuk lampau なった tidak dipakai pada pola ～と akibat pasti.",
      "BENAR: なると berarti 'kalau/begitu musim dingin tiba'.",
      "SALAH: bentuk-て tidak bisa langsung diikuti と.",
      "SALAH: なり adalah bentuk-ます tanpa ます, bukan bentuk kamus."
    ]
  },
  "b23-27": {
    qa: "Kondisi negatif dengan と memakai V-ない + と: まわさない + と.",
    oe: [
      "SALAH: bentuk sopan negatif まわしません tidak dipakai pada pola ～ないと.",
      "SALAH: bentuk lampau negatif tidak menyatakan kondisi 'kalau tidak'.",
      "BENAR: まわさない + と berarti 'kalau tidak memutar'.",
      "SALAH: bentuk-なくて tidak bisa langsung ditambah と."
    ]
  },
  "b23-28": {
    qa: "Kata kerja perpindahan seperti あるきます memakai partikel を untuk tempat yang dilalui.",
    oe: [
      "SALAH: に menandai tujuan atau keberadaan, bukan jalan yang dilalui.",
      "SALAH: で menandai tempat tindakan, bukan rute yang dilewati.",
      "SALAH: へ menandai arah tujuan, bukan jalan yang dilalui.",
      "BENAR: みちを あるきます berarti 'berjalan menyusuri jalan'."
    ]
  },
  "b23-29": {
    qa: "Tempat berbelok pada まがります ditandai partikel を.",
    oe: [
      "BENAR: かどを みぎへ まがります berarti 'belok kanan di tikungan'.",
      "SALAH: に tidak dipakai untuk titik tempat berbelok pada まがります.",
      "SALAH: へ menandai arah tujuan みぎ, bukan titik tikungan.",
      "SALAH: が menandai subjek, bukan tempat berbelok."
    ]
  },
  "b23-30": {
    qa: "さわります menandai benda yang disentuh dengan partikel に.",
    oe: [
      "SALAH: を adalah objek langsung, padahal さわります memakai に.",
      "BENAR: きかいに さわらないで ください berarti 'jangan menyentuh mesin'.",
      "SALAH: で menandai tempat atau alat, bukan sasaran sentuhan.",
      "SALAH: へ menandai arah, bukan benda yang disentuh."
    ]
  },
  "b23-31": {
    qa: "ききます yang berarti 'bertanya kepada' memakai partikel に.",
    oe: [
      "SALAH: を dipakai untuk ききます 'mendengar', bukan 'bertanya kepada'.",
      "SALAH: で menandai tempat atau alat, bukan orang yang ditanyai.",
      "BENAR: ひとに ききます berarti 'bertanya kepada orang'.",
      "SALAH: へ menandai arah gerak, bukan penerima pertanyaan."
    ]
  },
  "b23-32": {
    qa: "みっつ (tiga) + め (yang ke-) menghasilkan みっつめ, yaitu 'yang ketiga'.",
    oe: [
      "SALAH: こうさてん tidak disebut dalam frasa; みっつめ hanya urutan ketiga.",
      "SALAH: 'tikungan kedua' adalah ふたつめの かど.",
      "SALAH: 'jembatan' adalah はし dan tidak ada dalam frasa ini.",
      "BENAR: みっつめの しんごう berarti 'lampu lalu lintas yang ketiga'."
    ]
  },
  "b23-33": {
    qa: "つまみ = kenop, みぎへ まわすと = kalau diputar ke kanan, ちいさく なります = menjadi kecil.",
    oe: [
      "BENAR: arahnya ke kanan (みぎへ) dan hasilnya suara mengecil (ちいさく なります).",
      "SALAH: arahnya みぎ (kanan) dan hasilnya mengecil, bukan kiri dan membesar.",
      "SALAH: まわす berarti memutar, bukan menarik; suara mengecil, bukan mesin berhenti.",
      "SALAH: tidak ada kata 'rusak' (こわれる) dalam kalimat."
    ]
  },
  "b23-34": {
    qa: "さびしい とき berarti 'ketika kesepian' dan かぞくに でんわします berarti 'menelepon keluarga'.",
    oe: [
      "SALAH: さびしい bukan 'sibuk'; 'sibuk' adalah いそがしい.",
      "BENAR: さびしい とき = ketika kesepian, lalu menelepon keluarga.",
      "SALAH: でんわします adalah menelepon, bukan merasa sepi setelah pulang.",
      "SALAH: urutan terbalik; menelepon dilakukan saat kesepian."
    ]
  },
  "b23-35": {
    qa: "はしを わたって = menyeberangi jembatan, まっすぐ いくと = kalau jalan lurus, ひだりに = di sebelah kiri.",
    oe: [
      "SALAH: tidak ada まがって (belok), dan arah bank adalah ひだり (kiri).",
      "SALAH: tidak ada こうさてん (perempatan), dan banknya di kiri, bukan kanan.",
      "BENAR: menyeberangi jembatan lalu jalan lurus, bank ada di sebelah kiri.",
      "SALAH: わたって bukan 'berjalan di jembatan', dan tidak ada belok kanan."
    ]
  },
  "b23-36": {
    qa: "しごとが いそがしい とき = ketika pekerjaan sibuk; よく タクシーで かえります = sering pulang naik taksi.",
    oe: [
      "SALAH: いそがしい berarti sibuk, bukan 'sudah selesai'.",
      "SALAH: kalimatnya positif いそがしい, bukan 'tidak sibuk'.",
      "SALAH: tidak ada よびます (memanggil); かえります berarti pulang.",
      "BENAR: ketika pekerjaan sibuk, sering pulang naik taksi."
    ]
  },
  "b23-37": {
    qa: "びょうき adalah kata benda, jadi sebelum とき memakai の: びょうきの とき.",
    oe: [
      "BENAR: びょうきの とき adalah sambungan yang tepat untuk kata benda.",
      "SALAH: な dipakai untuk KS-な, bukan untuk kata benda びょうき.",
      "SALAH: だ tidak bisa langsung diikuti とき.",
      "SALAH: と di sini salah; yang dimaksud adalah とき, bukan pola ～と."
    ]
  },
  "b23-38": {
    qa: "Tempat berbelok memakai を (しんごうを), arah memakai へ (ひだりへ), lalu bentuk kamus + と (まがると).",
    oe: [
      "SALAH: しんごうに salah, dan arahnya みぎ (kanan), bukan kiri.",
      "BENAR: しんごうを ひだりへ まがると = kalau belok kiri di lampu lalu lintas itu.",
      "SALAH: まがったと memakai bentuk lampau, sedangkan pola ～と butuh bentuk kamus.",
      "SALAH: で salah untuk titik belok, dan arahnya kanan, bukan kiri."
    ]
  },
  "b23-39": {
    qa: "がくせい adalah kata benda sehingga がくせいの とき; karena masa lalu, predikat memakai すんでいました.",
    oe: [
      "SALAH: がくせいな とき salah karena がくせい kata benda; harus memakai の.",
      "SALAH: すみます bukan bentuk lampau, padahal cerita tentang masa lalu.",
      "BENAR: がくせいの とき + きょうとに すんでいました.",
      "SALAH: だった と salah; kata benda butuh の, dan bentuk lampau + と tidak sesuai."
    ]
  },
  "b23-40": {
    qa: "くるまに きを つけて = berhati-hati terhadap mobil; こうさてんを わたって ください = menyeberangi perempatan.",
    oe: [
      "SALAH: tidak ada とめます (memarkir); きを つけます berarti berhati-hati.",
      "SALAH: tidak ada まがります (belok) atau 'setelah mobil lewat'.",
      "SALAH: さわります (menyentuh) tidak ada; わたって berarti menyeberangi.",
      "BENAR: berhati-hatilah terhadap mobil saat menyeberangi perempatan."
    ]
  },
  "b23-41": {
    qa: "なんかいも = berkali-kali, よむと = kalau dibaca, おもしろく なります = menjadi menarik.",
    oe: [
      "BENAR: novel ini kalau dibaca berkali-kali menjadi menarik.",
      "SALAH: tidak ada kata 'sulit' atau 'tebal' dalam kalimat.",
      "SALAH: tidak ada keterangan 'saat kecil' (こどもの とき).",
      "SALAH: tidak ada かります (meminjam) atau としょかん (perpustakaan)."
    ]
  },
  "b23-42": {
    qa: "Membaca koran terjadi selama perjalanan menuju Tokyo, jadi memakai bentuk kamus いく とき.",
    oe: [
      "SALAH: いった とき berarti setelah tiba di Tokyo.",
      "BENAR: いく とき berarti 'dalam perjalanan pergi', belum sampai.",
      "SALAH: いく と adalah pola akibat pasti, bukan 'ketika'.",
      "SALAH: いきます とき memakai bentuk sopan di depan とき."
    ]
  },
  "b23-43": {
    qa: "～と tidak boleh diikuti ajakan (～ましょう/～ませんか), keinginan (～たい), atau perintah (～てください).",
    oe: [
      "BUKAN KUNCI: なると → あたたかく なります adalah akibat alami, sehingga sah.",
      "BUKAN KUNCI: おすと → でんきが つきます adalah akibat otomatis, sehingga sah.",
      "KUNCI: じかんが あると + ～ませんか salah karena ajakan tidak boleh setelah ～と; seharusnya じかんが ある とき.",
      "BUKAN KUNCI: いくと → たてものが あります adalah akibat dari arah jalan, sehingga sah."
    ]
  },
  "b23-44": {
    qa: "Sebelum とき: KS-い langsung, KS-な + な, kata benda + の, dan kata kerja bentuk biasa (bukan bentuk-ます).",
    oe: [
      "BUKAN KUNCI: しずかだ とき salah; しずか adalah KS-な sehingga harus しずかな とき.",
      "BUKAN KUNCI: にちようびな とき salah; にちようび kata benda sehingga harus にちようびの とき.",
      "BUKAN KUNCI: つかれます とき salah karena bentuk sopan; harus つかれた とき atau つかれる とき.",
      "KUNCI: ねむい とき benar karena KS-い langsung menempel pada とき."
    ]
  },
  "b23-45": {
    qa: "Untuk berbelok di tikungan dipakai かどを みぎへ まがって ください.",
    oe: [
      "BENAR: まがって ください berarti 'silakan belok'.",
      "SALAH: わたって berarti menyeberang, bukan berbelok.",
      "SALAH: さわって berarti menyentuh, tidak cocok untuk tikungan.",
      "SALAH: みぎを あるいて berarti 'berjalan di sisi kanan', bukan berbelok."
    ]
  },
  "b23-46": {
    qa: "Karena ada でも 'tetapi' setelah uang dimasukkan, tiketnya tidak keluar: でません.",
    oe: [
      "SALAH: でます adalah bentuk positif 'keluar', bertentangan dengan でも.",
      "BENAR: でません adalah negatif sopan 'tidak keluar', sesuai konteks.",
      "SALAH: まわします berarti memutar, tidak berhubungan dengan tiket.",
      "SALAH: わたります berarti menyeberang, tidak cocok di konteks mesin tiket."
    ]
  },
  "b23-47": {
    qa: "Karena kamera dibeli sebelum naik pesawat (まだ のる まえ), dipakai bentuk kamus いく とき.",
    oe: [
      "SALAH: いった とき berarti setelah tiba di Amerika.",
      "SALAH: bentuk-て tidak bisa langsung diikuti とき.",
      "BENAR: いく とき berarti 'saat akan/dalam perjalanan pergi'.",
      "SALAH: bentuk sopan いきます tidak dipakai di depan とき."
    ]
  },
  "b23-48": {
    qa: "Pertanyaan izin ～ても いいですか dijawab 'tidak' dengan larangan ～ては いけません.",
    oe: [
      "SALAH: つかわないと いけません berarti 'harus menggunakan', kebalikan dari jawaban 'tidak'.",
      "SALAH: つかわなくても いいです berarti 'tidak perlu menggunakan', bukan larangan.",
      "SALAH: つかっても いいです justru memberi izin, padahal jawabannya いいえ.",
      "BENAR: つかっては いけません berarti 'tidak boleh menggunakan' saat ujian."
    ]
  },
  "b23-49": {
    qa: "Tempat yang dilewati わたります, まがります, dan あるきます memakai partikel を, bukan に.",
    oe: [
      "KUNCI: はしを わたって ください benar karena わたります memakai を.",
      "BUKAN KUNCI: はしに わたって salah; に tidak dipakai untuk tempat yang diseberangi.",
      "BUKAN KUNCI: かどに ... まがって salah; titik belok memakai を (かどを).",
      "BUKAN KUNCI: みちに あるくと salah; jalan yang dilalui memakai を (みちを)."
    ]
  },
  "b23-50": {
    qa: "Negatif biasa KS-な dan kata benda adalah ～じゃ ない, jadi げんきじゃ ない とき.",
    oe: [
      "SALAH: ありません adalah bentuk sopan; di depan とき harus bentuk biasa ない.",
      "BENAR: げんきじゃ ない とき berarti 'ketika tidak sehat'.",
      "SALAH: bentuk lampau + の tidak dipakai di depan とき pada kalimat ini.",
      "SALAH: な bukan bentuk negatif; げんきじゃ な tidak bermakna."
    ]
  },
  "b23-51": {
    qa: "Karena 「おやすみなさい」 diucapkan sebelum tidur, dipakai bentuk kamus ねる とき.",
    oe: [
      "SALAH: ねた とき berarti setelah tidur.",
      "BENAR: ねる とき berarti 'sebelum/saat akan tidur'.",
      "SALAH: bentuk-て tidak bisa langsung diikuti とき.",
      "SALAH: bentuk sopan ねます tidak dipakai di depan とき."
    ]
  },
  "b23-52": {
    qa: "Karena 「いってきます」 diucapkan sebelum berangkat, dipakai bentuk kamus でる とき.",
    oe: [
      "SALAH: でた とき berarti setelah keluar rumah.",
      "SALAH: bentuk-て tidak bisa langsung diikuti とき.",
      "SALAH: bentuk sopan でます tidak dipakai di depan とき.",
      "BENAR: でる とき berarti 'saat akan meninggalkan rumah'."
    ]
  },
  "b23-53": {
    qa: "Karena pulang setelah pekerjaan selesai, dipakai V-た + とき: おわった とき.",
    oe: [
      "BENAR: おわった とき berarti 'setelah pekerjaan selesai'.",
      "SALAH: おわる とき berarti sebelum pekerjaan selesai.",
      "SALAH: bentuk-て tidak bisa langsung diikuti とき.",
      "SALAH: bentuk sopan おわります tidak dipakai di depan とき."
    ]
  },
  "b23-54": {
    qa: "Melepas pakaian terjadi sebelum masuk bak mandi, jadi dipakai bentuk kamus はいる とき.",
    oe: [
      "SALAH: はいった とき berarti setelah masuk.",
      "SALAH: bentuk-て tidak bisa langsung diikuti とき.",
      "BENAR: はいる とき berarti 'sebelum/saat akan masuk'.",
      "SALAH: bentuk sopan はいります tidak dipakai di depan とき."
    ]
  },
  "b23-55": {
    qa: "Karena memberi oleh-oleh dilakukan setelah tiba di negara asal, dipakai V-た + とき.",
    oe: [
      "SALAH: かえる とき berarti masih dalam perjalanan pulang.",
      "BENAR: かえった とき berarti 'setelah tiba di kampung halaman'.",
      "SALAH: bentuk-て tidak bisa langsung diikuti とき.",
      "SALAH: bentuk sopan かえります tidak dipakai di depan とき."
    ]
  },
  "b23-56": {
    qa: "Mencuci tangan dilakukan setelah tiba di rumah, jadi dipakai V-た + とき: かえった とき.",
    oe: [
      "SALAH: かえる とき berarti sebelum atau selama pulang.",
      "SALAH: bentuk-て tidak bisa langsung diikuti とき.",
      "SALAH: bentuk sopan かえります tidak dipakai di depan とき.",
      "BENAR: かえった とき berarti 'setelah pulang/tiba di rumah'."
    ]
  },
  "b23-57": {
    qa: "Mematikan lampu dilakukan sebelum tidur, jadi dipakai bentuk kamus ねる とき.",
    oe: [
      "BENAR: ねる とき berarti 'sebelum/saat akan tidur'.",
      "SALAH: ねた とき berarti setelah tidur.",
      "SALAH: bentuk-て tidak bisa langsung diikuti とき.",
      "SALAH: negatif ねない berarti 'kalau tidak tidur', tidak sesuai konteks."
    ]
  },
  "b23-58": {
    qa: "Saat meminum obat dipakai bentuk kamus のむ とき.",
    oe: [
      "SALAH: bentuk sopan のみます tidak dipakai di depan とき.",
      "SALAH: bentuk-て tidak bisa langsung diikuti とき.",
      "BENAR: のむ とき berarti 'ketika/saat minum obat'.",
      "SALAH: のんだ とき berarti setelah minum."
    ]
  },
  "b23-59": {
    qa: "Karena ujiannya masih besok (belum terjadi), dipakai bentuk kamus ある とき.",
    oe: [
      "SALAH: あった とき berarti setelah ujian berlangsung.",
      "BENAR: ある とき berarti 'ketika ujian akan berlangsung'.",
      "SALAH: bentuk sopan あります tidak dipakai di depan とき.",
      "SALAH: bentuk-て tidak bisa langsung diikuti とき."
    ]
  },
  "b23-60": {
    qa: "Negatif biasa dari あります adalah ない (bukan あらない), jadi おかねが ない とき.",
    oe: [
      "SALAH: ありません adalah bentuk sopan; di depan とき harus bentuk biasa ない.",
      "SALAH: あらない tidak ada; negatif dari あります adalah ない.",
      "SALAH: bentuk-て negatif なくて tidak dipakai sebelum とき.",
      "BENAR: おかねが ない とき berarti 'ketika tidak punya uang'."
    ]
  },
  "b23-61": {
    qa: "Kata sifat-い langsung menempel pada とき tanpa な, の, atau perubahan bentuk.",
    oe: [
      "BENAR: さむい adalah KS-い dan langsung dipakai: さむい とき.",
      "SALAH: な dipakai untuk KS-な, bukan untuk KS-い.",
      "SALAH: の dipakai setelah kata benda, bukan setelah KS-い.",
      "SALAH: さむく adalah bentuk adverb atau negatif, bukan sebelum とき."
    ]
  },
  "b23-62": {
    qa: "Negatif biasa KS-い いそがしい adalah いそがしくない, lalu langsung menempel pada とき.",
    oe: [
      "SALAH: いそがしくありません adalah bentuk sopan negatif, bukan bentuk biasa.",
      "SALAH: じゃない dipakai untuk KS-な atau kata benda, bukan KS-い.",
      "BENAR: いそがしくない とき berarti 'ketika tidak sibuk'.",
      "SALAH: bentuk-て negatif いそがしくなくて tidak dipakai sebelum とき."
    ]
  },
  "b23-63": {
    qa: "Pola akibat pasti memakai bentuk kamus + と: ひく + と = ひくと.",
    oe: [
      "SALAH: bentuk lampau ひいた tidak dipakai pada ～と akibat pasti.",
      "BENAR: ひく adalah bentuk kamus dari ひきます, lalu ditambah と.",
      "SALAH: bentuk-て tidak bisa langsung ditambah と.",
      "SALAH: bentuk sopan ひきます + と tidak dipakai dalam pola ini."
    ]
  },
  "b23-64": {
    qa: "Hasil otomatis mesin memakai bentuk kamus + と: おす + と = おすと.",
    oe: [
      "SALAH: おした tanpa と hanya bentuk lampau, tidak membentuk pola kondisi.",
      "SALAH: おして tanpa と tidak menyatakan akibat pasti.",
      "SALAH: bentuk sopan おします + と tidak dipakai dalam pola ini.",
      "BENAR: おすと berarti 'kalau menekan, maka...'."
    ]
  },
  "b23-65": {
    qa: "まわします adalah Kelompok I; bentuk kamusnya まわす, lalu + と = まわすと.",
    oe: [
      "BENAR: まわす adalah bentuk kamus dari まわします, lalu ditambah と.",
      "SALAH: bentuk lampau まわした tidak dipakai pada ～と.",
      "SALAH: bentuk-て tidak bisa langsung ditambah と.",
      "SALAH: まわさないと berarti 'kalau tidak memutar', bertentangan dengan hasil membesar."
    ]
  },
  "b23-66": {
    qa: "いれます adalah Kelompok II; bentuk-ない いれない + と = いれないと.",
    oe: [
      "SALAH: いれると berarti 'kalau memasukkan', padahal jam tidak bergerak kalau tidak dimasukkan.",
      "SALAH: bentuk sopan negatif いれません tidak dipakai pada pola ～ないと.",
      "BENAR: いれないと berarti 'kalau tidak memasukkan'.",
      "SALAH: bentuk lampau negatif いれなかった tidak menyatakan kondisi."
    ]
  },
  "b23-67": {
    qa: "みます adalah Kelompok II; bentuk-ない みない + と = みないと.",
    oe: [
      "SALAH: みると berarti 'kalau melihat', kebalikan dari makna yang dibutuhkan.",
      "BENAR: みないと berarti 'kalau tidak melihat'.",
      "SALAH: bentuk sopan negatif みません tidak dipakai pada pola ～ないと.",
      "SALAH: bentuk-なくて みなくて tidak bisa langsung ditambah と."
    ]
  },
  "b23-68": {
    qa: "まがります adalah Kelompok I; bentuk kamusnya まがる + と = まがると.",
    oe: [
      "SALAH: bentuk lampau まがった tidak dipakai pada ～と.",
      "SALAH: bentuk-て tidak bisa langsung ditambah と.",
      "SALAH: bentuk sopan まがります + と tidak dipakai dalam pola ini.",
      "BENAR: まがると berarti 'kalau belok, maka...'."
    ]
  },
  "b23-69": {
    qa: "わたります adalah Kelompok I; bentuk kamusnya わたる + と = わたると.",
    oe: [
      "BENAR: わたる adalah bentuk kamus dari わたります, lalu ditambah と.",
      "SALAH: bentuk lampau わたった tidak dipakai pada ～と.",
      "SALAH: わたらないと berarti 'kalau tidak menyeberang', tidak sesuai konteks.",
      "SALAH: わたり adalah bentuk-ます tanpa ます, bukan bentuk kamus."
    ]
  },
  "b23-70": {
    qa: "おきます adalah Kelompok II; bentuk kamusnya おきる + と = おきると.",
    oe: [
      "SALAH: bentuk lampau おきた tidak dipakai pada ～と.",
      "SALAH: bentuk-て tidak bisa langsung ditambah と.",
      "BENAR: おきる adalah bentuk kamus dari おきます, lalu ditambah と.",
      "SALAH: bentuk sopan おきます + と tidak dipakai dalam pola ini."
    ]
  },
  "b23-71": {
    qa: "Gejala alam atau musim memakai bentuk kamus + と: あたたかく なると.",
    oe: [
      "SALAH: bentuk lampau なった tidak dipakai pada pola ini.",
      "BENAR: なると berarti 'begitu menjadi hangat, maka...'.",
      "SALAH: bentuk-て tidak bisa langsung ditambah と.",
      "SALAH: ならないと berarti 'kalau tidak menjadi hangat', tidak sesuai konteks."
    ]
  },
  "b23-72": {
    qa: "Perubahan waktu rutin dengan akibat tetap memakai bentuk kamus + と: ひるに なると.",
    oe: [
      "SALAH: bentuk sopan なります + と tidak dipakai pada pola ini.",
      "SALAH: bentuk lampau なった tidak dipakai.",
      "SALAH: なるときの bukan pola akibat pasti dan tidak menyelesaikan kalimat.",
      "BENAR: ひるに なると berarti 'begitu siang tiba, maka...'."
    ]
  },
  "b23-73": {
    qa: "かえます adalah Kelompok II; bentuk kamusnya かえる + と = かえると.",
    oe: [
      "BENAR: かえる adalah bentuk kamus dari かえます, lalu ditambah と.",
      "SALAH: bentuk lampau かえた tidak dipakai pada ～と.",
      "SALAH: bentuk-て tidak bisa langsung ditambah と.",
      "SALAH: bentuk sopan かえます + と tidak dipakai dalam pola ini."
    ]
  },
  "b23-74": {
    qa: "Setelah ～と hanya boleh akibat alami; perintah ～てください, keinginan ～たい, dan ajakan ～ましょう tidak boleh.",
    oe: [
      "SALAH: ～てください adalah perintah dan tidak boleh setelah ～と.",
      "SALAH: ～たいです adalah keinginan dan tidak boleh setelah ～と.",
      "BENAR: とても ねむく なります adalah akibat alami yang sah.",
      "SALAH: ～ましょう adalah ajakan dan tidak boleh setelah ～と."
    ]
  },
  "b23-75": {
    qa: "ききます 'bertanya kepada' memakai partikel に untuk orang yang ditanyai.",
    oe: [
      "SALAH: を dipakai untuk ききます 'mendengar', bukan 'bertanya'.",
      "BENAR: ひとに ききます berarti 'bertanya kepada orang'.",
      "SALAH: で menandai tempat atau alat, bukan orang yang ditanyai.",
      "SALAH: へ menandai arah gerak, bukan penerima pertanyaan."
    ]
  },
  "b23-76": {
    qa: "さわります menandai benda yang disentuh dengan partikel に.",
    oe: [
      "SALAH: を adalah objek langsung, padahal さわります memakai に.",
      "SALAH: で menandai tempat atau alat, bukan sasaran sentuhan.",
      "SALAH: へ menandai arah, bukan benda yang disentuh.",
      "BENAR: おゆに さわらないで ください berarti 'jangan menyentuh air panas'."
    ]
  },
  "b23-77": {
    qa: "Ungkapan きを つけます 'berhati-hati terhadap' memakai partikel に.",
    oe: [
      "BENAR: くるまに きを つけて ください berarti 'berhati-hatilah terhadap mobil'.",
      "SALAH: を menandai objek き (perhatian), bukan sasaran くるま.",
      "SALAH: で menandai tempat atau alat, bukan sasaran kewaspadaan.",
      "SALAH: が menandai subjek, bukan sasaran kewaspadaan."
    ]
  },
  "b23-78": {
    qa: "Kata benda + の untuk まえ, lalu jalan yang dilalui あるきます memakai を.",
    oe: [
      "SALAH: たてものに まえ salah; posisi まえ dihubungkan dengan の.",
      "SALAH: まえに あるいて salah; jalan yang dilalui memakai を.",
      "BENAR: たてものの まえを あるいて いくと adalah sambungan yang tepat.",
      "SALAH: が dan で sama-sama tidak tepat untuk posisi dan rute."
    ]
  },
  "b23-79": {
    qa: "Urutan benda atau tikungan memakai bilangan ひとつ, ふたつ, みっつ + め.",
    oe: [
      "SALAH: ふたつの hanya berarti 'dua'; tanpa め tidak berarti 'yang kedua'.",
      "BENAR: ふたつめの かど berarti 'tikungan kedua'.",
      "SALAH: に bukan bilangan; bentuk yang ada adalah ふたつめ.",
      "SALAH: ふたり menghitung orang, bukan tikungan."
    ]
  },
  "b23-82": {
    qa: "ごちそうさまでした diucapkan setelah selesai makan atau minum sebagai terima kasih.",
    oe: [
      "SALAH: sebelum mulai makan dipakai いただきます.",
      "SALAH: tidak ada ungkapan khusus ごちそうさまでした saat baru masuk restoran.",
      "BENAR: diucapkan setelah selesai makan atau minum untuk berterima kasih.",
      "SALAH: meminta uang kembalian tidak berhubungan dengan ごちそうさまでした."
    ]
  },
  "b23-85": {
    qa: "Membeli tas dilakukan sebelum berangkat, jadi dipakai bentuk kamus いく とき.",
    oe: [
      "BENAR: がいこくへ いく とき berarti 'saat akan pergi ke luar negeri'.",
      "SALAH: いった とき berarti setelah tiba di luar negeri.",
      "SALAH: いく と adalah pola akibat pasti, bukan 'ketika'.",
      "SALAH: いきます とき memakai bentuk sopan di depan とき."
    ]
  },
  "b23-86": {
    qa: "Karena minum kopi terjadi setelah tiba di perusahaan, dipakai V-た + とき: きた とき.",
    oe: [
      "SALAH: くる とき berarti sebelum atau saat datang, belum tiba.",
      "SALAH: きた と memakai pola akibat pasti, bukan とき.",
      "BENAR: きた とき berarti 'setelah tiba di perusahaan'.",
      "SALAH: きて とき salah karena bentuk-て tidak bisa langsung diikuti とき."
    ]
  },
  "b23-87": {
    qa: "Jalan yang dilalui あるきます memakai を, lalu bentuk kamus あるく + と = あるくと.",
    oe: [
      "SALAH: みちに あるくと salah; rute yang dilalui memakai を.",
      "BENAR: みちを あるくと berarti 'kalau berjalan di jalan ini'.",
      "SALAH: あるいたと memakai bentuk lampau, sedangkan pola ～と butuh bentuk kamus.",
      "SALAH: みちで salah untuk rute, dan あるきる bukan bentuk yang tepat."
    ]
  },
  "b23-88": {
    qa: "こども adalah kata benda sehingga こどもの とき; karena masa kecil, predikat memakai lampau ありませんでした.",
    oe: [
      "SALAH: こどもな とき salah karena kata benda butuh の.",
      "SALAH: すきじゃ ありません bukan bentuk lampau, padahal cerita masa kecil.",
      "SALAH: こどもだ とき salah karena kata benda butuh の sebelum とき.",
      "BENAR: こどもの とき + すきじゃ ありませんでした."
    ]
  },
  "b23-89": {
    qa: "さむくて さびしい とき = ketika dingin dan kesepian; たべたく なります = menjadi ingin makan.",
    oe: [
      "BENAR: ketika dingin dan kesepian, saya jadi ingin makan masakan ibu.",
      "SALAH: subjeknya 'saya', bukan ibu, dan tidak ada つくります (memasak).",
      "SALAH: tidak ada ～ても (meskipun); さむくて menghubungkan dua sifat.",
      "SALAH: tidak ada かえります (pulang) atau rasa lapar dalam kalimat."
    ]
  },
  "b23-90": {
    qa: "まわさないと = kalau tidak memutar; おゆが でません = air panas tidak keluar.",
    oe: [
      "SALAH: まわさない adalah negatif, dan hasilnya でません (tidak keluar), bukan berhenti.",
      "SALAH: tidak ada bentuk lampau まわした atau makna 'air menjadi dingin'.",
      "BENAR: kalau tidak memutar kenop ini, air panas tidak keluar.",
      "SALAH: tidak ada larangan さわる atau pola ～ては いけません."
    ]
  },
  "b23-91": {
    qa: "あした つごうが わるい ときは = jika besok berhalangan; きょう せんせいに いって ください = beri tahu guru hari ini.",
    oe: [
      "SALAH: tidak ada いそがしい (sibuk) dan bukan larangan berbicara.",
      "BENAR: jika besok berhalangan, tolong beri tahu guru hari ini.",
      "SALAH: つごうが わるい berarti berhalangan, dan 'besok' adalah waktunya.",
      "SALAH: urutan waktunya terbalik dan いって ください berarti 'beri tahu'."
    ]
  },
  "b23-92": {
    qa: "さわります memakai partikel に (きかいに), lalu bentuk kamus さわる + と = さわると.",
    oe: [
      "SALAH: きかいを さわると salah karena さわります memakai に.",
      "SALAH: さわったと memakai bentuk lampau, sedangkan pola ～と butuh bentuk kamus.",
      "SALAH: きかいで salah karena で bukan partikel untuk sasaran sentuhan.",
      "BENAR: きかいに さわると berarti 'kalau menyentuh mesin ini'."
    ]
  },
  "b23-93": {
    qa: "Klausa ～と tidak boleh diikuti ajakan ～ましょう, keinginan ～たい, atau perintah ～てください.",
    oe: [
      "KUNCI: おわると + いきましょう salah karena ajakan tidak boleh setelah ～と.",
      "BUKAN KUNCI: ひくと → おゆが でます adalah akibat otomatis, sehingga sah.",
      "BUKAN KUNCI: なると → しずかに なります adalah perubahan alami, sehingga sah.",
      "BUKAN KUNCI: まがると → びょういんが あります adalah petunjuk arah, sehingga sah."
    ]
  },
  "b23-94": {
    qa: "Sebelum とき: kata kerja bentuk biasa, KS-い langsung, KS-な + な, dan kata benda + の.",
    oe: [
      "BUKAN KUNCI: ふりました とき salah karena bentuk sopan; harus ふった とき.",
      "BUKAN KUNCI: しんせつだ とき salah; しんせつ adalah KS-な sehingga harus しんせつな とき.",
      "KUNCI: わからない とき benar karena bentuk negatif biasa + とき.",
      "BUKAN KUNCI: びょうきな とき salah; びょうき kata benda sehingga harus びょうきの とき."
    ]
  },
  "b23-95": {
    qa: "Makan bekal terjadi selama perjalanan menuju Kyoto (belum tiba), jadi dipakai bentuk kamus いく とき.",
    oe: [
      "BUKAN KUNCI: いった とき berarti setelah tiba di Kyoto.",
      "KUNCI: いく とき berarti 'dalam perjalanan menuju Kyoto'.",
      "BUKAN KUNCI: いって とき salah; bentuk-て tidak bisa langsung diikuti とき.",
      "BUKAN KUNCI: いきます とき salah karena bentuk sopan di depan とき."
    ]
  },
  "b23-96": {
    qa: "Petunjuk arah dengan akibat pasti memakai bentuk kamus + と: わたる + と = わたると.",
    oe: [
      "SALAH: bentuk lampau わたった tidak dipakai pada ～と.",
      "SALAH: bentuk sopan わたります + と tidak dipakai dalam pola ini.",
      "SALAH: bentuk-て tidak bisa langsung ditambah と.",
      "BENAR: わたると berarti 'kalau menyeberang, maka...'."
    ]
  },
  "b23-97": {
    qa: "Penjelasan fungsi otomatis mesin memakai bentuk kamus + と: まわす + と = まわすと.",
    oe: [
      "BENAR: まわす adalah bentuk kamus dari まわします, lalu ditambah と.",
      "SALAH: bentuk lampau まわした tidak dipakai pada ～と.",
      "SALAH: bentuk sopan まわします + と tidak dipakai dalam pola ini.",
      "SALAH: bentuk-て tidak bisa langsung ditambah と."
    ]
  },
  "b23-98": {
    qa: "さびしい adalah KS-い, jadi langsung menempel pada とき tanpa の, だ, atau く.",
    oe: [
      "SALAH: さびしく とき salah; bentuk く tidak dipakai sebelum とき.",
      "SALAH: さびしいの とき salah; の dipakai setelah kata benda.",
      "BENAR: さびしい とき adalah sambungan yang tepat untuk KS-い.",
      "SALAH: さびしいだ とき salah; だ tidak bisa langsung diikuti とき."
    ]
  },
  "b23-99": {
    qa: "Orang yang ditanyai ditandai partikel に dengan kata kerja ききます.",
    oe: [
      "SALAH: でんきやを みます berarti melihat, bukan bertanya; を juga salah untuk orang.",
      "SALAH: でんきやを ききます salah karena 'bertanya kepada' memakai に, bukan を.",
      "BENAR: でんきやに ききます berarti 'bertanya kepada teknisi/toko elektronik'.",
      "SALAH: でんきやで さわります salah karena さわります berarti menyentuh dan memakai に."
    ]
  },
  "b23-100": {
    qa: "よる １０じに なると = begitu pukul 10 malam tiba; とめる ことが できません = tidak bisa memarkir.",
    oe: [
      "SALAH: tidak ada はし (jembatan) atau keterangan 'selalu ramai'.",
      "SALAH: maknanya terbalik; setelah pukul 10 justru tidak bisa memarkir.",
      "SALAH: kalimatnya できません (tidak bisa), bukan 'bisa'.",
      "BENAR: ada tempat parkir di sebelah gedung, tetapi setelah pukul 10 tidak bisa memarkir."
    ]
  },

  // ===== Kosakata Bab 23 (14 soal) =====
  "b23-05": {
    qa: "おゆ berarti air panas (sedangkan みず air biasa/dingin).",
    oe: [
      "BENAR: おゆ berarti air panas.",
      "SALAH: 'air dingin/biasa' adalah みず (atau つめたい みず).",
      "SALAH: 'suara keras' adalah おおきい おと, bukan おゆ.",
      "SALAH: 'uang kembalian' adalah おつり, bukan おゆ."
    ]
  },
  "b23-06": {
    qa: "こうさてん berarti perempatan / persimpangan jalan.",
    oe: [
      "SALAH: 'jembatan' adalah はし, bukan こうさてん.",
      "BENAR: こうさてん berarti perempatan / persimpangan jalan.",
      "SALAH: 'tempat parkir' adalah ちゅうしゃじょう, bukan こうさてん.",
      "SALAH: 'lampu lalu lintas' adalah しんごう, bukan こうさてん."
    ]
  },
  "b23-07": {
    qa: "しんごう berarti lampu lalu lintas.",
    oe: [
      "SALAH: かど berarti sudut atau tikungan jalan, bukan lampu lalu lintas.",
      "SALAH: たてもの berarti gedung/bangunan.",
      "BENAR: しんごう berarti lampu lalu lintas.",
      "SALAH: ちゅうしゃじょう berarti tempat parkir."
    ]
  },
  "b23-08": {
    qa: "かど berarti sudut atau tikungan jalan.",
    oe: [
      "SALAH: はし berarti jembatan (atau sumpit), bukan sudut tikungan.",
      "SALAH: みち berarti jalan atau rute.",
      "SALAH: おと berarti bunyi atau suara.",
      "BENAR: かど berarti sudut atau tikungan."
    ]
  },
  "b23-09": {
    qa: "きかい = mesin, こしょうします = rusak/mengalami kerusakan.",
    oe: [
      "BENAR: きかいが こしょうしました berarti mesinnya rusak.",
      "SALAH: 'bergerak cepat' adalah はやく うごきます, bukan こしょうしました.",
      "SALAH: 'mengeluarkan suara' memakai おとが します / でます, bukan こしょうしました.",
      "SALAH: 'sudah diganti' memakai かえました, bukan こしょうしました."
    ]
  },
  "b23-10": {
    qa: "おと berarti bunyi atau suara (benda/mesin).",
    oe: [
      "SALAH: 'ukuran' adalah サイズ, bukan おと.",
      "BENAR: おと berarti bunyi atau suara.",
      "SALAH: 'uang kembalian' adalah おつり, bukan おと.",
      "SALAH: 'tombol putar' adalah つまみ, bukan おと."
    ]
  },
  "b23-11": {
    qa: "つまみ berarti kenop atau tombol putar pada alat elektronik/mesin.",
    oe: [
      "SALAH: 'gedung tinggi' adalah たかい たてもの, bukan つまみ.",
      "SALAH: 'jembatan penyeberangan' adalah はし / ほどうきょう, bukan つまみ.",
      "BENAR: つまみ berarti kenop atau tombol putar.",
      "SALAH: 'kartu registrasi' adalah とうろくカード / カード, bukan つまみ."
    ]
  },
  "b23-12": {
    qa: "ちゅうしゃじょう berarti tempat parkir.",
    oe: [
      "SALAH: でんきや berarti toko elektronik atau teknisinya.",
      "SALAH: こうさてん berarti perempatan jalan.",
      "SALAH: たてもの berarti bangunan/gedung.",
      "BENAR: ちゅうしゃじょう berarti tempat parkir."
    ]
  },
  "b23-13": {
    qa: "わたります berarti menyeberang (jembatan/jalan).",
    oe: [
      "BENAR: わたります berarti menyeberang.",
      "SALAH: あるきます berarti berjalan kaki, bukan menyeberang.",
      "SALAH: まがります berarti berbelok, bukan menyeberang.",
      "SALAH: うごきます berarti bergerak atau mesin berfungsi."
    ]
  },
  "b23-14": {
    qa: "ひだり berarti kiri (lawan dari みぎ = kanan).",
    oe: [
      "SALAH: みぎ berarti kanan, kebalikan dari kiri.",
      "BENAR: ひだり berarti kiri.",
      "SALAH: まっすぐ berarti lurus terus.",
      "SALAH: となり berarti di sebelah."
    ]
  },
  "b23-80": {
    qa: "でんきや berarti toko elektronik sekaligus teknisi/petugas perbaikannya.",
    oe: [
      "SALAH: dokter spesialis disebut いしゃ, bukan でんきや.",
      "SALAH: petugas stasiun disebut えきいん, bukan でんきや.",
      "SALAH: sopir taksi disebut タクシーの うんてんしゅ, bukan でんきや.",
      "BENAR: でんきや berarti toko elektronik atau teknisinya yang dipanggil saat TV rusak."
    ]
  },
  "b23-81": {
    qa: "ひっこしします berarti pindah rumah atau pindah tempat tinggal.",
    oe: [
      "BENAR: ひっこしします berarti pindah rumah / pindah tempat tinggal.",
      "SALAH: 'membersihkan ruangan' adalah そうじします, bukan ひっこしします.",
      "SALAH: 'membayar uang sewa' adalah やちんを はらいます, bukan ひっこしします.",
      "SALAH: 'melihat-lihat gedung' adalah たてものを みます / けんがくします."
    ]
  },
  "b23-83": {
    qa: "とけいが うごきません berarti jamnya tidak bergerak / mati.",
    oe: [
      "SALAH: 'berbunyi keras' adalah おおきい おとが します, bukan うごきません.",
      "BENAR: うごきません pada jam berarti jarumnya tidak bergerak (mati).",
      "SALAH: 'terjatuh' memakai おちます, bukan うごきません.",
      "SALAH: tidak ada kata サイズ (ukuran) maupun ちいさい (kecil) di sini."
    ]
  },
  "b23-84": {
    qa: "なんかいも berarti berkali-kali atau berulang kali.",
    oe: [
      "BENAR: なんかいも berarti berkali-kali / berulang kali.",
      "SALAH: 'sebentar lagi' adalah もうすぐ, bukan なんかいも.",
      "SALAH: 'sama sekali tidak' adalah ぜんぜん / いちども + negatif.",
      "SALAH: 'kira-kira sekali' bukan makna penegas も pada なんかいも."
    ]
  }
};

const FURIGANA_PAIR_RE = /([0-9０-９,]*[\u4e00-\u9faf々ヶ]+)\[([\u3040-\u309f\u30a0-\u30ffー]+)\]/g;
const bareKanji = (s) => String(s).replace(FURIGANA_PAIR_RE, "").match(/[\u4e00-\u9faf]/);

const data = JSON.parse(readFileSync(jsonPath, "utf8"));
const byId = new Map(data.map((q) => [q.id, q]));
const problems = [];

for (const [id, entry] of Object.entries(DATA)) {
  const q = byId.get(id);
  if (!q) {
    problems.push(`${id}: id tidak ditemukan di bab-23.json`);
    continue;
  }
  if (!Array.isArray(q.options) || q.options.length !== 4) {
    problems.push(`${id}: options.length harus 4`);
    continue;
  }
  if (!Array.isArray(entry.oe) || entry.oe.length !== 4) {
    problems.push(`${id}: oe harus array 4 string`);
    continue;
  }
  if (!entry.qa || !entry.qa.trim()) problems.push(`${id}: qa kosong`);
  entry.oe.forEach((ex, i) => {
    if (!ex || !ex.trim()) problems.push(`${id}: oe[${i}] kosong`);
    const kanji = bareKanji(ex);
    if (kanji) problems.push(`${id}: oe[${i}] kanji telanjang (${kanji.join(", ")})`);
  });
  const qaKanji = bareKanji(entry.qa);
  if (qaKanji) problems.push(`${id}: qa kanji telanjang (${qaKanji.join(", ")})`);
}

// Pastikan semua soal non-kosakata yang belum punya upgrade ikut tercakup.
for (const q of data) {
  if (q.badge.includes("Kosakata")) continue;
  const done = q.quickAnswer && Array.isArray(q.optionExplains) && q.optionExplains.length === 4;
  if (!done && !DATA[q.id]) problems.push(`${q.id}: belum ada di DATA`);
}

if (problems.length) {
  console.error(`GAGAL: ${problems.length} masalah:`);
  problems.forEach((p) => console.error(`  - ${p}`));
  process.exit(1);
}

for (const [id, entry] of Object.entries(DATA)) {
  const q = byId.get(id);
  q.quickAnswer = entry.qa;
  q.optionExplains = entry.oe;
}

writeFileSync(jsonPath, JSON.stringify(data, null, 2) + "\n");

const nonKos = data.filter((q) => !q.badge.includes("Kosakata"));
const filled = nonKos.filter(
  (q) => q.quickAnswer && Array.isArray(q.optionExplains) && q.optionExplains.length === 4
);
console.log(`Terisi: ${filled.length}/${nonKos.length} soal non-kosakata.`);
console.log(`Entri diperbarui: ${Object.keys(DATA).length}.`);
