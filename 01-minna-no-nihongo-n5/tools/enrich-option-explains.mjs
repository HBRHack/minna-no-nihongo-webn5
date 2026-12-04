import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const dataDir = join(root, "web", "data", "bank");

const DATA = {
  // ================= BAB 07 =================
  "b7-11": {
    qa: "Partikel で menandai alat yang dipakai untuk melakukan tindakan.",
    oe: [
      "SALAH: を menandai objek langsung, sedangkan はし adalah alat, bukan objek yang dimakan.",
      "BENAR: で menandai alat, sehingga はしで たべます berarti makan dengan sumpit.",
      "SALAH: と berarti 'dan/dengan', dipakai untuk menyebut teman atau menghubungkan benda, bukan alat.",
      "SALAH: に menandai waktu, tempat keberadaan, atau penerima; bukan alat."
    ]
  },
  "b7-17": {
    qa: "Pada あげます, orang yang menerima ditandai partikel に.",
    oe: [
      "SALAH: で menandai alat atau tempat tindakan, bukan orang yang menerima bunga.",
      "SALAH: を menandai objek yang diberikan (はな), bukan penerimanya.",
      "SALAH: から menandai asal atau pemberi, padahal きむらさん adalah penerima.",
      "BENAR: に menandai penerima pada あげます, jadi berarti 'kepada Sdr. Kimura'."
    ]
  },
  "b7-18": {
    qa: "Pada もらいます, pihak pemberi ditandai partikel に.",
    oe: [
      "SALAH: を menandai buku yang diterima, bukan orang yang memberinya.",
      "BENAR: に menandai sumber pemberian pada もらいます, berarti 'dari Sdr. Yamada'.",
      "SALAH: へ menandai arah gerak, tidak dipakai untuk pemberi pada もらいます.",
      "SALAH: で menandai tempat atau alat, bukan orang yang memberikan buku."
    ]
  },
  "b7-19": {
    qa: "Jika sumber peminjaman berupa institusi seperti bank, gunakan から.",
    oe: [
      "BENAR: から menandai asal peminjaman, jadi 'meminjam uang dari bank'.",
      "SALAH: で menandai tempat tindakan berlangsung, bukan asal pinjaman.",
      "SALAH: を menandai objek yang dipinjam (おかね), bukan sumbernya.",
      "SALAH: へ menandai arah menuju sesuatu, bukan asal pemberian."
    ]
  },
  "b7-35": {
    qa: "Karena subjek memberi kepada ibu, kata kerja yang tepat adalah あげました.",
    oe: [
      "BENAR: あげます berarti memberi; あげました sesuai arah pemberian dari saya ke ibu.",
      "SALAH: もらいます berarti menerima, sehingga arahnya terbalik.",
      "SALAH: ならいます berarti belajar atau menimba ilmu, bukan memberi bunga.",
      "SALAH: かります berarti meminjam, tidak cocok dengan pemberian bunga."
    ]
  },
  "b7-36": {
    qa: "Karena subjek menerima dari ayah, kata kerja yang tepat adalah もらいました.",
    oe: [
      "SALAH: かします berarti meminjamkan, arahnya justru memberi.",
      "SALAH: おしえます berarti mengajar atau memberitahu, bukan menerima jam.",
      "BENAR: もらいます berarti menerima; ちちに もらいました berarti menerima dari ayah.",
      "SALAH: あげます berarti memberi, sehingga arahnya terbalik."
    ]
  },
  "b7-37": {
    qa: "かします berarti meminjamkan, sehingga bentuk lampaunya かしました.",
    oe: [
      "BENAR: かします adalah meminjamkan, jadi saya meminjamkan uang kepada Sdr. Lee.",
      "SALAH: もらいます berarti menerima, bukan meminjamkan.",
      "SALAH: ならいます berarti belajar, tidak berhubungan dengan meminjamkan uang.",
      "SALAH: かります berarti meminjam (menerima pinjaman), arahnya terbalik."
    ]
  },
  "b7-38": {
    qa: "かります berarti meminjam, sehingga bentuk lampaunya かりました.",
    oe: [
      "SALAH: おしえます berarti mengajar, bukan meminjam kamus.",
      "SALAH: かします berarti meminjamkan, sedangkan di sini saya yang meminjam.",
      "SALAH: あげます berarti memberi, bukan meminjam.",
      "BENAR: かります berarti meminjam; せんせいに かりました berarti meminjam dari guru."
    ]
  },
  "b7-65": {
    qa: "Jika Kimura memberi kepada Miller, dari sisi Miller dipakai もらいました.",
    oe: [
      "BENAR: Dari sudut pandang Miller sebagai penerima, buku itu diterima dari Kimura.",
      "SALAH: あげました akan berarti Miller memberi kepada Kimura, arahnya terbalik.",
      "SALAH: かします berarti meminjamkan, bukan menerima pemberian.",
      "SALAH: おしえます berarti mengajar, tidak sesuai konteks memberi buku."
    ]
  },
  "b7-84": {
    qa: "Untuk pemberian dari orang lain kepada saya, gunakan わたしは ～に もらいました.",
    oe: [
      "BUKAN KUNCI: ともだちは わたしに あげました salah karena あげます tidak dipakai saat penerimanya わたし; seharusnya くれました.",
      "KUNCI: わたしは ともだちに もらいました benar karena saya sebagai penerima memakai もらいます.",
      "BUKAN KUNCI: わたしは ともだちを おみやげに あげました salah karena を menjadikan ともだち objek dan に salah pada おみやげ.",
      "BUKAN KUNCI: ともだちは わたしを おみやげに もらいました salah karena peran penerima dan pemberi kacau: dengan subjek ともだち, わたし harus ditandai に (pemberi) dan おみやげ ditandai を (objek), bukan sebaliknya."
    ]
  },
  "b7-98": {
    qa: "Pemberi ditandai に, sedangkan benda yang diterima ditandai を.",
    oe: [
      "SALAH: を pada はは membuat ibu menjadi objek, padahal ibu adalah pemberi.",
      "SALAH: で menandai alat atau tempat, bukan pemberi; を sudah benar untuk とけい.",
      "SALAH: が menandai subjek, bukan pemberi pada もらいます.",
      "BENAR: ははに menandai pemberi dan とけいを menandai benda yang diterima."
    ]
  },
  "b7-99": {
    qa: "Alat tulis ditandai で dan objek yang ditulis ditandai を.",
    oe: [
      "BENAR: ボールペンで menandai alat menulis dan てがみを menandai objek yang ditulis.",
      "SALAH: に menandai waktu atau tujuan, bukan alat menulis.",
      "SALAH: を pada ボールペン salah karena bolpoin adalah alat, bukan objek.",
      "SALAH: と menghubungkan benda atau menandai teman, bukan alat menulis."
    ]
  },

  // ================= BAB 08 =================
  "b8-15": {
    qa: "きれい adalah kata sifat-な, jadi sebelum kata benda memakai な.",
    oe: [
      "SALAH: い hanya untuk kata sifat-い; きれい bukan kata sifat-い meski berakhiran i.",
      "SALAH: の menghubungkan dua kata benda, bukan penanda kata sifat-な.",
      "BENAR: きれいな はな berarti bunga yang indah; な wajib sebelum kata benda.",
      "SALAH: で adalah bentuk sambung untuk kalimat, bukan untuk menerangkan kata benda."
    ]
  },
  "b8-16": {
    qa: "しずか adalah kata sifat-な, sehingga bentuk sebelum まち adalah しずかな.",
    oe: [
      "SALAH: い bukan penanda kata sifat-な; しずか bukan kata sifat-い.",
      "BENAR: しずかな まち berarti kota yang tenang; な menghubungkan しずか dengan まち.",
      "SALAH: の menghubungkan dua kata benda, tidak dipakai setelah kata sifat-な.",
      "SALAH: で dipakai untuk menyambung klausa, bukan menerangkan kata benda."
    ]
  },
  "b8-17": {
    qa: "ゆうめい termasuk kata sifat-な meski berakhiran i, jadi memakai な sebelum やま.",
    oe: [
      "SALAH: で bukan penghubung kata sifat-な dengan kata benda.",
      "SALAH: の menghubungkan kata benda dengan kata benda, bukan kata sifat-な.",
      "SALAH: い hanya untuk kata sifat-い; ゆうめい bukan kata sifat-い.",
      "BENAR: ゆうめいな やま berarti gunung yang terkenal."
    ]
  },
  "b8-19": {
    qa: "Kata sifat-い dinegatifkan dengan mengganti い menjadi くないです.",
    oe: [
      "SALAH: たかいじゃありません mencampur kata sifat-い dengan pola じゃありません.",
      "BENAR: たかい → たかくないです, bentuk negatif sopan yang benar.",
      "SALAH: たかないです menghilangkan い tanpa mengubahnya menjadi く.",
      "SALAH: たかではありません memakai pola kata benda atau kata sifat-な."
    ]
  },
  "b8-20": {
    qa: "おおきい dinegatifkan dengan mengganti い menjadi くないです.",
    oe: [
      "SALAH: おおきいじゃありません salah karena じゃありません bukan pola kata sifat-い.",
      "SALAH: おおきないです tidak mengubah い menjadi く.",
      "BENAR: おおきい → おおきくないです, sesuai aturan kata sifat-い.",
      "SALAH: おおきではありません memakai pola kata benda atau kata sifat-な."
    ]
  },
  "b8-26": {
    qa: "いい berubah tidak beraturan ke dasar よい, sehingga negatifnya よくないです.",
    oe: [
      "SALAH: よいないです tidak mengubah い menjadi く.",
      "SALAH: いいじゃありません salah karena いい adalah kata sifat-い, bukan kata sifat-な.",
      "SALAH: いくないです keliru karena dasar いい untuk bentuk negatif adalah よい.",
      "BENAR: よくないです berasal dari よい + くないです."
    ]
  },
  "b8-28": {
    qa: "Kata sifat-な dinegatifkan dengan じゃありません tanpa menambahkan な.",
    oe: [
      "SALAH: な tidak dipakai pada bentuk negatif; な hanya muncul sebelum kata benda.",
      "BENAR: しずかじゃありません adalah negatif sopan yang benar untuk kata sifat-な.",
      "SALAH: しずかないです tidak gramatikal; しずか adalah kata sifat-な (negatifnya memakai じゃありません), bukan bentuk langsung + ないです.",
      "SALAH: しずかくないです juga memakai pola kata sifat-い, bukan kata sifat-な."
    ]
  },
  "b8-30": {
    qa: "きれい adalah kata sifat-な meski berakhiran i, jadi negatifnya きれいじゃありません.",
    oe: [
      "BENAR: きれいじゃありません adalah negatif sopan yang benar untuk kata sifat-な.",
      "SALAH: きれいくないです memakai pola くない yang khusus kata sifat-い.",
      "SALAH: きれくないです salah karena きれい tidak boleh dipotong menjadi きれ.",
      "SALAH: きれいなじゃありません salah karena な tidak dipakai pada bentuk negatif."
    ]
  },
  "b8-34": {
    qa: "Kata sifat-な memakai な saat menerangkan kata benda: しずかな まち.",
    oe: [
      "KUNCI: しずかな adalah bentuk tepat sebelum kata benda seperti まち.",
      "BUKAN KUNCI: の menghubungkan dua kata benda, bukan mengubah kata sifat-な.",
      "BUKAN KUNCI: しずかい bukan bentuk yang ada; い bukan penanda kata sifat-な.",
      "BUKAN KUNCI: しずか tanpa な belum bisa langsung menerangkan まち."
    ]
  },
  "b8-38": {
    qa: "あまり berarti 'tidak terlalu' dan wajib diikuti bentuk negatif.",
    oe: [
      "SALAH: そして berarti 'lalu/dan', tidak menyatakan tingkat.",
      "SALAH: どれ adalah kata tanya 'yang mana', tidak cocok di depan おもしろくないです.",
      "SALAH: とても berarti 'sangat' dan biasanya dipakai dengan bentuk positif.",
      "BENAR: あまり おもしろくないです berarti 'tidak terlalu menarik'."
    ]
  },
  "b8-40": {
    qa: "どんな wajib langsung diikuti kata benda untuk menanyakan sifat.",
    oe: [
      "SALAH: どう menanyakan keadaan dan tidak langsung diikuti kata benda.",
      "SALAH: どれ menanyakan pilihan dari beberapa benda, bukan sifat せんせい.",
      "SALAH: なに menanyakan benda atau hal, tidak menerangkan せんせい.",
      "BENAR: どんな せんせい berarti 'guru yang seperti apa'."
    ]
  },
  "b8-63": {
    qa: "が menghubungkan dua klausa yang kontras, setara dengan 'tetapi'.",
    oe: [
      "BENAR: が menyambung やすいです dan いいです yang berlawanan kesannya.",
      "SALAH: と menghubungkan benda atau syarat, bukan kontras.",
      "SALAH: に menandai waktu, tempat, atau tujuan, bukan penghubung kontras.",
      "SALAH: を menandai objek, bukan penghubung antar klausa."
    ]
  },

  // ================= BAB 09 =================
  "b9-11": {
    qa: "すきです menandai objek yang disukai dengan partikel が.",
    oe: [
      "SALAH: に menandai waktu, tujuan, atau penerima, bukan objek kesukaan.",
      "SALAH: で menandai tempat atau alat, tidak dipakai dengan すきです.",
      "BENAR: おんがくが すきです berarti menyukai musik.",
      "SALAH: を tidak dipakai dengan すきです meski dalam bahasa Indonesia terasa seperti objek."
    ]
  },
  "b9-12": {
    qa: "きらいです juga memakai partikel が, bukan を.",
    oe: [
      "BENAR: やさいが きらいです berarti tidak suka sayur.",
      "SALAH: を tidak dipakai dengan きらいです.",
      "SALAH: へ menandai arah gerak, bukan objek ketidaksukaan.",
      "SALAH: で menandai tempat atau alat, bukan objek ketidaksukaan."
    ]
  },
  "b9-13": {
    qa: "じょうずです menandai bidang yang dikuasai dengan partikel が.",
    oe: [
      "SALAH: に tidak dipakai untuk bidang keahlian pada じょうずです.",
      "BENAR: スポーツが じょうずです berarti pandai olahraga.",
      "SALAH: と menghubungkan benda atau menandai teman, bukan bidang keahlian.",
      "SALAH: を tidak dipakai dengan じょうずです."
    ]
  },
  "b9-15": {
    qa: "わかります memakai partikel が untuk hal yang dimengerti.",
    oe: [
      "BENAR: にほんごが わかります berarti mengerti bahasa Jepang.",
      "SALAH: に tidak dipakai untuk hal yang dimengerti pada わかります.",
      "SALAH: を tidak dipakai dengan わかります meski terasa seperti objek.",
      "SALAH: で menandai alat atau tempat, bukan hal yang dimengerti."
    ]
  },
  "b9-17": {
    qa: "ありません memakai が untuk benda atau hal yang tidak ada.",
    oe: [
      "BENAR: じかんが ありません berarti tidak ada waktu.",
      "SALAH: を menandai objek tindakan, bukan keberadaan.",
      "SALAH: で menandai tempat atau alat, bukan penanda keberadaan.",
      "SALAH: に menandai waktu atau tempat keberadaan, bukan benda yang tidak ada."
    ]
  },
  "b9-18": {
    qa: "Orang yang disukai juga ditandai partikel が.",
    oe: [
      "SALAH: を tidak dipakai dengan すきです.",
      "BENAR: カリナさんが すきです berarti menyukai Karina.",
      "SALAH: で menandai tempat atau alat, bukan orang yang disukai.",
      "SALAH: と menandai teman atau penghubung, bukan objek kesukaan."
    ]
  },
  "b9-20": {
    qa: "から di akhir klausa pertama menyatakan alasan 'karena'.",
    oe: [
      "BENAR: じかんが ありませんから berarti 'karena tidak ada waktu'.",
      "SALAH: まで berarti 'sampai', bukan alasan.",
      "SALAH: で menandai tempat atau alat, bukan penghubung alasan.",
      "SALAH: と menghubungkan benda atau syarat, bukan alasan."
    ]
  },
  "b9-28": {
    qa: "Bentuk negatif あります adalah ありません, bukan あらないです.",
    oe: [
      "SALAH: あらないです bukan bentuk yang ada; あります tidak mengikuti pola itu.",
      "BENAR: ありません adalah bentuk negatif sopan dari あります.",
      "SALAH: ありました adalah bentuk lampau positif, bukan negatif.",
      "SALAH: あります adalah bentuk positif non-lampau."
    ]
  },
  "b9-33": {
    qa: "ぜんぜん harus diikuti bentuk negatif, yaitu わかりません.",
    oe: [
      "BENAR: ぜんぜん わかりません berarti sama sekali tidak mengerti.",
      "SALAH: すきです positif, tidak cocok dengan ぜんぜん.",
      "SALAH: わかります positif, sehingga ぜんぜん わかります tidak lazim.",
      "SALAH: じょうずです positif dan tidak berhubungan dengan mengerti."
    ]
  },
  "b9-53": {
    qa: "ききます adalah kata kerja transitif yang memakai を, sedangkan すきです memakai が.",
    oe: [
      "SALAH: が pada おんがく salah karena ききます butuh を.",
      "SALAH: が pertama pada おんがく salah karena ききます memakai を (bukan tertukar dengan クラシックが yang sudah benar).",
      "BENAR: おんがくを ききます dan クラシックが すきです keduanya tepat.",
      "SALAH: を pada クラシック salah karena すきです memakai が."
    ]
  },
  "b9-54": {
    qa: "じょうずです memakai が, sedangkan します (bermain) memakai を.",
    oe: [
      "SALAH: を pada やきゅう salah untuk じょうずです, dan が salah untuk します.",
      "SALAH: が pada やきゅう します salah karena します butuh を.",
      "SALAH: を pada じょうずです salah karena じょうずです memakai が.",
      "BENAR: やきゅうが じょうずです dan やきゅうを します keduanya tepat."
    ]
  },
  "b9-72": {
    qa: "すき memakai が dan termasuk kata sifat-な, sehingga negatifnya すきじゃありません.",
    oe: [
      "SALAH: スポーツを すきじゃありません salah karena すき memakai が, bukan を.",
      "BENAR: スポーツが (penanda objek suka) dan あまり すきじゃありません (negatif kata sifat-な) tepat seluruhnya.",
      "SALAH: すきくないです salah karena すき adalah kata sifat-な, bukan kata sifat-い.",
      "SALAH: とても すきじゃありません salah karena とても tidak cocok dengan negatif; yang tepat あまり."
    ]
  },

  // ================= BAB 10 =================
  "b10-15": {
    qa: "Keberadaan statis memakai に untuk tempat, bukan で.",
    oe: [
      "BENAR: へやに ベッドが あります menandai tempat keberadaan dengan に.",
      "SALAH: で dipakai untuk tempat berlangsungnya tindakan, bukan keberadaan statis.",
      "SALAH: を menandai objek tindakan, bukan tempat keberadaan.",
      "SALAH: へ menandai arah gerak, bukan tempat keberadaan."
    ]
  },
  "b10-20": {
    qa: "Kata posisi disambung dengan の: スーパーの となり.",
    oe: [
      "BENAR: スーパーの となりに berarti 'di sebelah supermarket'.",
      "SALAH: や menyebut contoh benda, bukan penghubung kata posisi.",
      "SALAH: に menandai tempat keberadaan, bukan penghubung となり.",
      "SALAH: と menghubungkan dua benda, bukan menempelkan となり pada スーパー."
    ]
  },
  "b10-21": {
    qa: "Pola A と B の あいだ memakai と untuk menghubungkan dua benda.",
    oe: [
      "SALAH: や menyebut contoh sebagian, bukan pasangan batas あいだ.",
      "SALAH: の hanya menghubungkan satu kata, tidak memisahkan A dan B.",
      "BENAR: スーパーと ぎんこうの あいだ berarti 'di antara supermarket dan bank'.",
      "SALAH: に menandai tempat, bukan penghubung dua benda."
    ]
  },
  "b10-22": {
    qa: "や berpasangan dengan など untuk menyebut sebagian contoh.",
    oe: [
      "SALAH: も berarti 'juga', bukan penanda daftar contoh.",
      "SALAH: の menghubungkan kata benda, bukan menyebut contoh.",
      "BENAR: てがみや しゃしんなど berarti 'surat, foto, dan lain-lain'.",
      "SALAH: と menyebut daftar lengkap, bukan sebagian contoh."
    ]
  },
  "b10-27": {
    qa: "Keberadaan benda mati memakai あります, sehingga negatifnya ありません.",
    oe: [
      "SALAH: じゃありません adalah negatif kata benda atau kata sifat-な, bukan untuk あります.",
      "SALAH: あります positif, sedangkan kalimat membutuhkan negatif.",
      "BENAR: テレビが ありません berarti tidak ada TV.",
      "SALAH: いません dipakai untuk makhluk hidup seperti orang atau hewan."
    ]
  },
  "b10-31": {
    qa: "いぬ adalah makhluk hidup, sehingga memakai います.",
    oe: [
      "SALAH: いきます berarti 'pergi', tidak menyatakan keberadaan.",
      "SALAH: あります dipakai untuk benda mati, bukan hewan.",
      "BENAR: いぬが います berarti ada anjing.",
      "SALAH: します berarti 'melakukan', tidak menyatakan keberadaan."
    ]
  },
  "b10-32": {
    qa: "つくえ adalah benda mati, sehingga memakai あります.",
    oe: [
      "SALAH: きます berarti 'datang', tidak menyatakan keberadaan.",
      "SALAH: います dipakai untuk makhluk hidup, bukan meja.",
      "SALAH: します berarti 'melakukan', tidak menyatakan keberadaan.",
      "BENAR: つくえが あります berarti ada meja."
    ]
  },
  "b10-46": {
    qa: "など dipasangkan dengan や untuk menutup daftar contoh.",
    oe: [
      "SALAH: しか berarti 'hanya' dan menuntut bentuk negatif.",
      "SALAH: より menandai pembanding, bukan penutup daftar.",
      "SALAH: だけ berarti 'hanya', bukan 'dan lain-lain'.",
      "BENAR: てがみや しゃしんなど berarti 'surat, foto, dan lain-lain'."
    ]
  },
  "b10-49": {
    qa: "だれ (orang) + も + negatif memakai いません.",
    oe: [
      "SALAH: ありません dipakai untuk benda, bukan orang.",
      "SALAH: あります positif dan dipakai untuk benda.",
      "SALAH: います positif, sedangkan だれも menuntut negatif.",
      "BENAR: だれも いません berarti tidak ada siapa pun."
    ]
  },
  "b10-50": {
    qa: "なに (benda) + も + negatif memakai ありません.",
    oe: [
      "SALAH: あります positif, sedangkan なにも menuntut negatif.",
      "SALAH: いません dipakai untuk orang, bukan benda.",
      "BENAR: なにも ありません berarti tidak ada apa pun.",
      "SALAH: います dipakai untuk orang atau hewan, bukan benda."
    ]
  },
  "b10-85": {
    qa: "や～など menyebut sebagian contoh, sedangkan と menyebut seluruh daftar.",
    oe: [
      "SALAH: や～など justru menyiratkan masih ada barang lain, bukan hanya roti.",
      "SALAH: と tidak berkaitan dengan jumlah barang; ia menyebut daftar lengkap.",
      "BENAR: や～など menyebut contoh sebagian, sedangkan と menyebut semua yang dimaksud.",
      "SALAH: keduanya berbeda; や～など tidak menyebut seluruh barang."
    ]
  },
  "b10-93": {
    qa: "Tempat keberadaan memakai に, posisi memakai のまえ, dan ねこ memakai います.",
    oe: [
      "BUKAN KUNCI: あります salah karena ねこ adalah makhluk hidup; まえに sudah benar.",
      "BUKAN KUNCI: で salah untuk keberadaan statis; seharusnya に, dan ねこ butuh います.",
      "KUNCI: まどの まえに ねこが います adalah kalimat yang benar.",
      "BUKAN KUNCI: まどに まえの ねこ salah karena まえ harus disambung の: まどの まえ."
    ]
  },

  // ================= BAB 11 =================
  "b11-17": {
    qa: "だけ berarti 'hanya' dan menggantikan partikel を.",
    oe: [
      "SALAH: も berarti 'juga', bukan 'hanya'.",
      "SALAH: を menandai objek, tetapi posisinya sudah digantikan だけ.",
      "BENAR: パンだけ たべました berarti hanya makan roti.",
      "SALAH: に menandai waktu atau tujuan, tidak menyatakan 'hanya'."
    ]
  },
  "b11-19": {
    qa: "に menandai kurun waktu pada pola frekuensi: 1しゅうかんに 2かい.",
    oe: [
      "SALAH: で menandai tempat atau alat, bukan kurun waktu frekuensi.",
      "SALAH: と menghubungkan benda atau teman, bukan kurun waktu.",
      "BENAR: 1しゅうかんに 2かい berarti dua kali dalam satu minggu.",
      "SALAH: を menandai objek, bukan kurun waktu."
    ]
  },
  "b11-25": {
    qa: "1かい dibaca いっかい karena いち berubah menjadi いっ.",
    oe: [
      "BENAR: いっかい adalah bacaan yang benar untuk 1かい.",
      "SALAH: ひとつ adalah hitungan benda umum 'satu buah', bukan 'satu kali'.",
      "SALAH: いちまい menghitung lembaran, bukan kali.",
      "SALAH: いちかい bukan bacaan baku; いち berubah menjadi いっ sebelum かい."
    ]
  },
  "b11-29": {
    qa: "4にん dibaca よにん, bukan よんにん.",
    oe: [
      "SALAH: よったり bukan bacaan untuk empat orang.",
      "SALAH: しにん berarti 'orang mati', bukan empat orang.",
      "SALAH: よんにん bukan bacaan baku untuk 4にん.",
      "BENAR: よにん adalah bacaan yang benar untuk empat orang."
    ]
  },
  "b11-33": {
    qa: "Sepuluh buah dibaca とお tanpa akhiran つ.",
    oe: [
      "BENAR: 10 かいました dibaca とお かいました untuk sepuluh butir.",
      "SALAH: ここのつ adalah sembilan, bukan sepuluh.",
      "SALAH: じゅうつ bukan bentuk hitungan yang ada.",
      "SALAH: とおつ salah karena とお tidak memakai akhiran つ."
    ]
  },
  "b11-39": {
    qa: "6かげつ dibaca ろっかげつ untuk durasi, sedangkan 6がつ adalah bulan Juni.",
    oe: [
      "SALAH: がつ dipakai untuk nama bulan, sehingga 6がつ berarti Juni.",
      "BENAR: ろっかげつ berarti 'enam bulan' sebagai durasi.",
      "SALAH: ねん menghitung tahun, bukan bulan.",
      "SALAH: じかん menghitung jam, bukan bulan."
    ]
  },
  "b11-44": {
    qa: "じかん menyatakan durasi, sedangkan じ menyatakan pukul.",
    oe: [
      "SALAH: keduanya tidak berarti dua hari; 'hari' adalah にち.",
      "BENAR: 2じかん berarti selama dua jam, sedangkan 2じ berarti pukul dua.",
      "SALAH: hanya 2じ yang berarti pukul dua.",
      "SALAH: urutannya terbalik; 2じかん adalah durasi dan 2じ adalah pukul."
    ]
  },
  "b11-68": {
    qa: "Benda yang dihitung dengan ひとつ・ふたつ・みっつ ditanyakan dengan いくつ.",
    oe: [
      "SALAH: なんにん menanyakan jumlah orang, bukan buah jeruk.",
      "BENAR: いくつ menanyakan jumlah みかん yang dihitung dengan みっつ.",
      "SALAH: いくら menanyakan harga, bukan jumlah.",
      "SALAH: なんまい menanyakan jumlah lembaran tipis, bukan buah."
    ]
  },
  "b11-69": {
    qa: "しゃしん adalah benda tipis, sehingga jumlahnya ditanyakan dengan なんまい.",
    oe: [
      "SALAH: なんだい menanyakan jumlah mesin atau kendaraan.",
      "SALAH: なんかい menanyakan berapa kali, bukan jumlah lembar.",
      "BENAR: なんまい menanyakan jumlah lembar foto.",
      "SALAH: なんにん menanyakan jumlah orang."
    ]
  },
  "b11-70": {
    qa: "Mesin atau elektronik seperti パソコン ditanyakan dengan なんだい.",
    oe: [
      "SALAH: なんまい menanyakan lembaran tipis, bukan unit komputer.",
      "SALAH: なんかい menanyakan berapa kali, bukan jumlah unit.",
      "SALAH: いくつ menanyakan jumlah benda umum, kurang tepat untuk unit mesin.",
      "BENAR: なんだい menanyakan jumlah unit パソコン."
    ]
  },
  "b11-92": {
    qa: "くるま adalah kendaraan, sehingga dihitung dengan ～だい, bukan ～まい.",
    oe: [
      "BUKAN KUNCI: 5まい benar untuk ふうとう (amplop) yang tipis.",
      "KUNCI: くるまが 2まい salah; seharusnya 2だい karena くるま adalah kendaraan.",
      "BUKAN KUNCI: よっつ benar untuk りんご yang dihitung dengan hitungan umum.",
      "BUKAN KUNCI: 1だい benar untuk パソコン sebagai mesin."
    ]
  },
  "b11-95": {
    qa: "Empat orang dibaca よにん, bukan よんにん.",
    oe: [
      "KUNCI: よんにん salah; bacaan yang benar untuk empat orang adalah よにん.",
      "BUKAN KUNCI: ひとり adalah bacaan benar untuk satu orang.",
      "BUKAN KUNCI: ふたり adalah bacaan benar untuk dua orang.",
      "BUKAN KUNCI: さんにん adalah bacaan benar untuk tiga orang."
    ]
  },

  // ================= BAB 12 =================
  "b12-11": {
    qa: "より menandai pembanding dan berarti 'daripada'.",
    oe: [
      "BENAR: でんしゃより はやいです berarti lebih cepat daripada kereta.",
      "SALAH: だけ berarti 'hanya', bukan pembanding.",
      "SALAH: から menandai asal atau alasan, bukan pembanding.",
      "SALAH: まで berarti 'sampai', bukan pembanding."
    ]
  },
  "b12-12": {
    qa: "Pola のほうが menandai pihak yang lebih disukai.",
    oe: [
      "SALAH: は hanya menandai topik, tidak membentuk pola のほうが.",
      "SALAH: に menandai waktu atau tujuan, bukan pihak yang lebih disukai.",
      "SALAH: が tidak membentuk pola ほうが dengan benar di sini.",
      "BENAR: コーヒーの ほうが すきです berarti lebih suka kopi."
    ]
  },
  "b12-13": {
    qa: "Untuk dua pilihan dipakai どちら, bukan どれ.",
    oe: [
      "SALAH: どれ dipakai untuk tiga pilihan atau lebih.",
      "SALAH: どこ menanyakan tempat, bukan pilihan.",
      "SALAH: なに menanyakan benda atau hal, bukan pilihan.",
      "BENAR: どちら menanyakan pilihan di antara dua hal."
    ]
  },
  "b12-19": {
    qa: "Kata benda lampau positif memakai でした.",
    oe: [
      "SALAH: かったです adalah lampau kata sifat-い, bukan kata benda.",
      "SALAH: だったです tidak dipakai dalam bentuk sopan; yang benar でした.",
      "BENAR: あめでした berarti 'kemarin hujan'.",
      "SALAH: じゃありませんでした adalah lampau negatif, bukan positif."
    ]
  },
  "b12-20": {
    qa: "Kata sifat-な lampau negatif memakai じゃありませんでした.",
    oe: [
      "SALAH: くなかったです adalah lampau negatif kata sifat-い.",
      "SALAH: じゃありません adalah negatif non-lampau, bukan lampau.",
      "BENAR: ひまじゃありませんでした berarti 'tidak senggang'.",
      "SALAH: でした adalah lampau positif, bukan negatif."
    ]
  },
  "b12-24": {
    qa: "Kata sifat-い lampau positif dibentuk dengan membuang い lalu menambah かったです.",
    oe: [
      "BENAR: あつい → あつかったです, lampau positif yang benar.",
      "SALAH: いでした salah karena い tidak dipertahankan lalu ditambah でした.",
      "SALAH: でした adalah pola kata benda atau kata sifat-な.",
      "SALAH: くなかったです adalah lampau negatif, bukan positif."
    ]
  },
  "b12-32": {
    qa: "いい berubah tidak beraturan menjadi よかったです pada bentuk lampau.",
    oe: [
      "BENAR: よかったです adalah lampau positif yang benar dari いい.",
      "SALAH: いいでした salah karena いい tidak memakai でした.",
      "SALAH: いかったです salah karena dasar lampaunya adalah よ, bukan い.",
      "SALAH: よいでした salah karena bentuk lampau よい adalah よかったです."
    ]
  },
  "b12-36": {
    qa: "きれい adalah kata sifat-な meski berakhiran i, jadi lampaunya きれいでした.",
    oe: [
      "SALAH: きれいくなかったです memakai pola kata sifat-い.",
      "SALAH: きれいかったでした salah karena きれい bukan kata sifat-い.",
      "SALAH: きれいかったです juga salah karena memakai pola かった kata sifat-い.",
      "BENAR: きれいでした adalah lampau positif yang benar untuk kata sifat-な."
    ]
  },
  "b12-45": {
    qa: "Pola A は B より [KS] です menyatakan A lebih ... daripada B.",
    oe: [
      "KUNCI: じてんしゃは くるまより やすいです berarti sepeda lebih murah daripada mobil.",
      "BUKAN KUNCI: くるまの ほうが やすいです justru berarti mobil lebih murah.",
      "BUKAN KUNCI: ほど dipakai untuk 'tidak se...' dengan bentuk negatif.",
      "BUKAN KUNCI: じてんしゃより くるまは やすいです berarti mobil lebih murah daripada sepeda."
    ]
  },
  "b12-47": {
    qa: "Pilihan yang disukai memakai のほうが, sedangkan pembandingnya memakai より.",
    oe: [
      "BUKAN KUNCI: コーヒーの ほうが ... こうちゃより berarti lebih suka kopi.",
      "KUNCI: こうちゃの ほうが コーヒーより すきです berarti lebih suka teh daripada kopi.",
      "BUKAN KUNCI: ほど dengan すき tidak menyatakan 'lebih suka'; pola itu untuk perbandingan negatif.",
      "BUKAN KUNCI: いちばん dipakai untuk superlatif, bukan perbandingan dua hal."
    ]
  },
  "b12-50": {
    qa: "Untuk dua pilihan dipakai どちら, bukan どれ.",
    oe: [
      "BUKAN KUNCI: どこ menanyakan tempat, bukan pilihan toko.",
      "BUKAN KUNCI: どれ dipakai untuk tiga pilihan atau lebih.",
      "KUNCI: どちらが いいですか tepat untuk memilih satu dari dua toko.",
      "BUKAN KUNCI: なに menanyakan benda atau hal, bukan pilihan di antara dua toko."
    ]
  },
  "b12-92": {
    qa: "ゆうめい adalah kata sifat-な, sehingga lampaunya ゆうめいでした, bukan ゆうめいかったです.",
    oe: [
      "BUKAN KUNCI: ゆうめいでした benar karena kata sifat-な memakai でした.",
      "KUNCI: ゆうめいかったです salah karena ゆうめい adalah kata sifat-な, bukan kata sifat-い.",
      "BUKAN KUNCI: おいしかったです benar karena おいしい adalah kata sifat-い.",
      "BUKAN KUNCI: しずかじゃありませんでした benar sebagai lampau negatif kata sifat-な."
    ]
  },

  // ================= BAB 13 =================
  "b13-13": {
    qa: "Objek keinginan pada ほしいです ditandai partikel が.",
    oe: [
      "BENAR: くるまが ほしいです berarti ingin mobil.",
      "SALAH: で menandai tempat atau alat, bukan objek keinginan.",
      "SALAH: を tidak dipakai dengan ほしいです.",
      "SALAH: に menandai waktu atau tujuan, bukan objek keinginan."
    ]
  },
  "b13-15": {
    qa: "くつ adalah objek langsung かいます, sehingga memakai を.",
    oe: [
      "SALAH: が menandai subjek, bukan objek yang dibeli.",
      "SALAH: に menandai waktu atau tujuan, bukan objek belanja.",
      "BENAR: くつを かいに いきます berarti pergi untuk membeli sepatu.",
      "SALAH: で menandai tempat atau alat, bukan objek yang dibeli."
    ]
  },
  "b13-17": {
    qa: "Orang yang ditemui pada あいます ditandai partikel に.",
    oe: [
      "SALAH: を tidak dipakai untuk orang yang ditemui pada あいます.",
      "SALAH: で menandai tempat atau alat, bukan orang yang ditemui.",
      "BENAR: ともだちに あいたいです berarti ingin bertemu teman.",
      "SALAH: へ menandai arah gerak, bukan orang yang ditemui."
    ]
  },
  "b13-21": {
    qa: "Bentuk たい dibentuk dengan membuang ます lalu menambah たいです.",
    oe: [
      "SALAH: たべたいでした salah karena たい tidak dilampaukan dengan でした.",
      "SALAH: たべますたいです salah karena ます harus dibuang lebih dulu.",
      "SALAH: たべるたいです salah karena bentuk kamus tidak dipakai sebelum たい.",
      "BENAR: たべたいです berarti 'ingin makan'."
    ]
  },
  "b13-29": {
    qa: "Negatif たい dibentuk たくないです, bukan ませんたい.",
    oe: [
      "SALAH: たべませんたいです salah karena ません dan たい tidak digabung begitu.",
      "SALAH: たべなくないです salah karena negatif たい bukan なくない.",
      "BENAR: たべたくないです berarti 'tidak ingin makan'.",
      "SALAH: たべたいじゃありません salah karena たい adalah bentuk kata sifat-い."
    ]
  },
  "b13-31": {
    qa: "Lampau たい berubah menjadi たかったです, bukan たいでした.",
    oe: [
      "BENAR: のみたかったです berarti 'dulu ingin minum'.",
      "SALAH: のみたかったでした salah karena たかった sudah mengandung makna lampau.",
      "SALAH: のみたいでした salah karena たい tidak dilampaukan dengan でした (bentuk lampaunya のみたかったです).",
      "SALAH: のみましたたいです salah karena bentuk ます dan たい tidak digabung begitu."
    ]
  },
  "b13-34": {
    qa: "ほしい dikonjugasikan seperti kata sifat-い, sehingga negatifnya ほしくないです.",
    oe: [
      "SALAH: ほしいじゃありません memakai pola kata sifat-な atau kata benda.",
      "SALAH: ほしくないでした salah karena ほしくない sudah bentuk negatif non-lampau.",
      "SALAH: ほしいくないです salah karena い harus diganti く, bukan ditambah く.",
      "BENAR: ほしくないです berarti 'tidak ingin'."
    ]
  },
  "b13-41": {
    qa: "かいます → かい + に 行[い]きます menyatakan tujuan.",
    oe: [
      "SALAH: かいますに salah karena bentuk ます tidak langsung ditambah に.",
      "SALAH: かうに salah karena bentuk kamus tidak dipakai pada pola tujuan ini.",
      "BENAR: かいに 行[い]きます berarti pergi untuk membeli.",
      "SALAH: かってに berarti 'sewenang-wenang', bukan bentuk tujuan."
    ]
  },
  "b13-56": {
    qa: "Tempat yang dilalui さんぽします ditandai partikel を.",
    oe: [
      "SALAH: に menandai tujuan atau waktu, bukan tempat yang dilalui.",
      "BENAR: こうえんを さんぽしたいです berarti ingin berjalan-jalan di taman.",
      "SALAH: へ menandai arah menuju, bukan tempat yang dilalui.",
      "SALAH: が menandai subjek, bukan tempat berjalan-jalan."
    ]
  },
  "b13-57": {
    qa: "Tujuan masuk pada はいります ditandai partikel に.",
    oe: [
      "SALAH: を menandai tempat keluar atau lintasan, bukan tujuan masuk.",
      "SALAH: で menandai tempat tindakan, bukan tujuan masuk.",
      "BENAR: きっさてんに はいります berarti masuk ke kedai kopi.",
      "SALAH: が menandai subjek, bukan tujuan masuk."
    ]
  },
  "b13-58": {
    qa: "Titik keluar pada でます ditandai partikel を.",
    oe: [
      "SALAH: に menandai tujuan atau waktu, bukan titik keluar.",
      "SALAH: で menandai tempat tindakan, bukan titik keluar.",
      "SALAH: へ menandai arah menuju, bukan titik keluar.",
      "BENAR: きっさてんを でます berarti keluar dari kedai kopi."
    ]
  },
  "b13-73": {
    qa: "Bentuk lampau ～たい adalah ～たかったです, bukan ～たいでした.",
    oe: [
      "BUKAN KUNCI: みたかったです benar sebagai lampau dari みたいです.",
      "BUKAN KUNCI: たべたくなかったです benar sebagai lampau negatif dari たべたいです.",
      "KUNCI: みたいでした salah; seharusnya みたかったです.",
      "BUKAN KUNCI: ほしかったです benar sebagai lampau dari ほしいです."
    ]
  },

  // ================= BAB 14 =================
  "b14-16": {
    qa: "いきます adalah pengecualian: bentuk-て-nya いって, bukan いいて.",
    oe: [
      "SALAH: いいて salah karena いきます tidak mengikuti pola き → いて.",
      "SALAH: いんで salah karena いきます bukan kata kerja berakhiran ぬ atau ぶ.",
      "BENAR: いって adalah bentuk-て yang benar untuk いきます.",
      "SALAH: いきて salah karena き pada いきます berubah menjadi っ."
    ]
  },
  "b14-17": {
    qa: "まちます Kelompok I berakhiran ち berubah menjadi まって.",
    oe: [
      "SALAH: まちて salah karena ち tidak dipertahankan.",
      "SALAH: まいて salah karena まちます bukan kata kerja berakhiran く.",
      "SALAH: まんで salah karena ち tidak berubah menjadi んで.",
      "BENAR: まって adalah bentuk-て yang benar dari まちます."
    ]
  },
  "b14-18": {
    qa: "よびます Kelompok I berakhiran び berubah menjadi よんで.",
    oe: [
      "SALAH: よびて salah karena び tidak dipertahankan.",
      "BENAR: よんで adalah bentuk-て yang benar dari よびます.",
      "SALAH: よって salah karena び berubah menjadi んで, bukan って.",
      "SALAH: よいで salah karena び berubah menjadi んで, bukan いで."
    ]
  },
  "b14-19": {
    qa: "かきます Kelompok I berakhiran き berubah menjadi かいて.",
    oe: [
      "BENAR: かいて adalah bentuk-て yang benar dari かきます.",
      "SALAH: かって salah karena き berubah menjadi いて, bukan って.",
      "SALAH: かいで salah karena き tidak menghasilkan bunyi dakuten.",
      "SALAH: かきて salah karena き tidak dipertahankan."
    ]
  },
  "b14-20": {
    qa: "いそぎます Kelompok I berakhiran ぎ berubah menjadi いそいで.",
    oe: [
      "SALAH: いそいて salah karena ぎ berubah menjadi いで, bukan いて.",
      "SALAH: いそって salah karena ぎ tidak berubah menjadi って.",
      "BENAR: いそいで adalah bentuk-て yang benar dari いそぎます.",
      "SALAH: いそんで salah karena ぎ berubah menjadi いで, bukan んで."
    ]
  },
  "b14-21": {
    qa: "はなします Kelompok I berakhiran し berubah menjadi はなして.",
    oe: [
      "SALAH: はなって salah karena し berubah menjadi して, bukan って.",
      "SALAH: はないて salah karena し tidak dipertahankan.",
      "SALAH: はなしって salah karena し dan って tidak digabung.",
      "BENAR: はなして adalah bentuk-て yang benar dari はなします."
    ]
  },
  "b14-22": {
    qa: "おしえます Kelompok II cukup membuang ます lalu menambah て.",
    oe: [
      "SALAH: おしえって salah karena Kelompok II tidak memakai perubahan って.",
      "BENAR: おしえて adalah bentuk-て yang benar dari おしえます.",
      "SALAH: おしえんで salah karena Kelompok II tidak memakai んで.",
      "SALAH: おして berasal dari kata lain dan bukan bentuk-て dari おしえます."
    ]
  },
  "b14-23": {
    qa: "みます adalah Kelompok II, sehingga bentuk-て-nya みて.",
    oe: [
      "BENAR: みて adalah bentuk-て yang benar dari みます.",
      "SALAH: みって salah karena Kelompok II tidak memakai って.",
      "SALAH: みんで salah karena Kelompok II tidak memakai んで.",
      "SALAH: みいて salah karena み tidak diubah menjadi みい."
    ]
  },
  "b14-24": {
    qa: "します termasuk Kelompok III dan berubah menjadi して, sehingga コピーします menjadi コピーして.",
    oe: [
      "SALAH: コピーしって salah karena します tidak memakai って.",
      "SALAH: コピーすて salah karena する bukan す.",
      "BENAR: コピーして adalah bentuk-て yang benar dari コピーします.",
      "SALAH: コピーしまして adalah bentuk sopan lain, bukan bentuk-て."
    ]
  },
  "b14-25": {
    qa: "きます (datang) termasuk Kelompok III dan bentuk-て-nya きて.",
    oe: [
      "SALAH: きって adalah bentuk-て dari きります (memotong), bukan きます.",
      "SALAH: きいて adalah bentuk-て dari ききます (mendengar).",
      "SALAH: くって bukan bentuk-て dari きます.",
      "BENAR: きて adalah bentuk-て yang benar untuk きます (datang)."
    ]
  },
  "b14-46": {
    qa: "かえります Kelompok I berubah menjadi かえって, sedangkan tiga pasangan lain salah kelompok.",
    oe: [
      "KUNCI: かえります → かえって benar karena termasuk Kelompok I.",
      "BUKAN KUNCI: かります adalah Kelompok II, jadi bentuk-て-nya かりて, bukan かって.",
      "BUKAN KUNCI: かいます adalah Kelompok I, jadi bentuk-て-nya かって, bukan かりて.",
      "BUKAN KUNCI: あびます adalah Kelompok II, jadi bentuk-て-nya あびて, bukan あびって."
    ]
  },
  "b14-66": {
    qa: "きります Kelompok I menjadi きって, sedangkan きます Kelompok III menjadi きて.",
    oe: [
      "BUKAN KUNCI: きて untuk きります salah karena きります bukan Kelompok III.",
      "BUKAN KUNCI: きって untuk きます salah karena きます bukan Kelompok I.",
      "BUKAN KUNCI: きいて adalah bentuk-て dari ききます (mendengar), bukan きります.",
      "KUNCI: きって ／ きて adalah pasangan yang benar untuk きります dan きます."
    ]
  },

  // ================= BAB 15 =================
  "b15-15": {
    qa: "つかいます Kelompok I berubah menjadi つかって, lalu ditambah も いいですか.",
    oe: [
      "SALAH: つかいても salah karena bentuk-て dari つかいます adalah つかって.",
      "BENAR: つかっても いいですか berarti 'bolehkah saya memakai?'.",
      "SALAH: つかっては membentuk pola larangan, bukan izin.",
      "SALAH: つかうても salah karena bentuk kamus tidak dipakai sebelum ても."
    ]
  },
  "b15-18": {
    qa: "Larangan memakai pola V-ては いけません; とります berubah menjadi とって.",
    oe: [
      "SALAH: とっても membentuk pola izin, bukan larangan.",
      "SALAH: とりては salah karena bentuk-て dari とります adalah とって.",
      "BENAR: とっては いけません berarti 'dilarang mengambil foto'.",
      "SALAH: とんでは salah karena とります tidak berubah menjadi とんで."
    ]
  },
  "b15-21": {
    qa: "Pola larangan wajib memakai は setelah bentuk-て: V-ては いけません.",
    oe: [
      "BENAR: すっては いけません adalah pola larangan yang benar.",
      "SALAH: も membentuk pola izin ても いいですか, bukan larangan.",
      "SALAH: を menandai objek, bukan partikel larangan.",
      "SALAH: に menandai waktu atau tujuan, bukan partikel larangan."
    ]
  },
  "b15-22": {
    qa: "Pola meminta izin wajib memakai も setelah bentuk-て: V-ても いいですか.",
    oe: [
      "SALAH: は membentuk pola larangan ては いけません.",
      "SALAH: が menandai subjek, bukan partikel izin.",
      "BENAR: もらっても いいですか berarti 'bolehkah saya menerima?'.",
      "SALAH: を menandai objek, bukan partikel izin."
    ]
  },
  "b15-23": {
    qa: "Kata kerja tempat tinggal すんで います selalu memakai partikel に.",
    oe: [
      "SALAH: で dipakai untuk tempat tindakan, bukan tempat tinggal.",
      "BENAR: きょうとに すんで います berarti tinggal di Kyoto.",
      "SALAH: を menandai objek atau lintasan, bukan tempat tinggal.",
      "SALAH: へ menandai arah menuju, bukan tempat tinggal."
    ]
  },
  "b15-26": {
    qa: "Untuk menanyakan pengetahuan saat ini, gunakan bentuk keadaan しって いますか.",
    oe: [
      "SALAH: しりて います salah karena bentuk-て dari しります adalah しって.",
      "SALAH: しります menanyakan tindakan 'akan mengetahui', bukan keadaan tahu.",
      "BENAR: しって いますか berarti 'apakah Anda tahu?'.",
      "SALAH: しんで います berasal dari しにます (mati), bukan しります."
    ]
  },
  "b15-27": {
    qa: "Bentuk negatif dari しって います adalah しりません, bukan しって いません.",
    oe: [
      "SALAH: しって いません bukan bentuk negatif yang lazim untuk pengetahuan.",
      "BENAR: しりません berarti 'tidak tahu'.",
      "SALAH: しって ありません salah karena あります tidak dipakai dengan しって.",
      "SALAH: しりて いません salah karena bentuk-て dari しります adalah しって."
    ]
  },
  "b15-33": {
    qa: "Titik tempat meletakkan benda dengan おきます memakai partikel に.",
    oe: [
      "SALAH: を menandai benda yang diletakkan (しりょう), bukan titik tempatnya.",
      "SALAH: で menandai tempat tindakan berlangsung, bukan titik tujuan meletakkan.",
      "SALAH: へ menandai arah gerak, kurang tepat untuk titik meletakkan.",
      "BENAR: つくえの うえに おきます berarti meletakkan di atas meja."
    ]
  },
  "b15-45": {
    qa: "Kalimat benar adalah ここに くるまを とめても いいですか; すみます butuh に, negatif しっています adalah しりません, dan larangan butuh は.",
    oe: [
      "BUKAN KUNCI: おおさかで すんで います salah karena すみます memakai に.",
      "BUKAN KUNCI: しって いません salah; bentuk negatifnya しりません.",
      "KUNCI: ここに くるまを とめても いいですか adalah kalimat yang benar.",
      "BUKAN KUNCI: とって いけません salah karena larangan wajib とっては いけません."
    ]
  },
  "b15-47": {
    qa: "すんで います selalu memakai partikel に untuk tempat tinggal.",
    oe: [
      "BUKAN KUNCI: で salah karena すみます memakai に, bukan で.",
      "BUKAN KUNCI: を salah karena tidak menandai tempat tinggal.",
      "BUKAN KUNCI: へ menandai arah menuju, bukan tempat tinggal.",
      "KUNCI: とうきょうに すんで います adalah jawaban yang benar."
    ]
  },
  "b15-48": {
    qa: "もって います dinegasikan secara normal menjadi もって いません, berbeda dengan しっています.",
    oe: [
      "BENAR: もって いません berarti 'tidak memiliki'.",
      "SALAH: もちません adalah negatif dari もちます, bukan bentuk keadaan もって います.",
      "SALAH: もって ありません salah karena あります tidak dipakai dengan もって.",
      "SALAH: しりません berarti 'tidak tahu', bukan 'tidak memiliki'."
    ]
  },
  "b15-86": {
    qa: "Izin memakai V-ても いいですか, sedangkan larangan memakai V-ては いけません.",
    oe: [
      "BUKAN KUNCI: のんでは いいですか salah karena izin memakai も, bukan は.",
      "KUNCI: のんでも いいですか adalah kalimat izin yang benar.",
      "BUKAN KUNCI: のんでも いけません salah karena larangan memakai は, bukan も.",
      "BUKAN KUNCI: のみては salah karena bentuk-て dari のみます adalah のんで."
    ]
  },

  // ================= BAB 17 =================
  "b17-01": {
    qa: "のみます Kelompok I: み berubah ke baris -a menjadi ま, lalu ditambah ない.",
    oe: [
      "SALAH: のみない salah karena み tidak diubah ke baris -a.",
      "BENAR: のまない berasal dari のみます dengan み → ま + ない.",
      "SALAH: のわない salah karena み berubah menjadi ま, bukan わ.",
      "SALAH: のめない memakai baris -e, bukan baris -a untuk bentuk -Nai."
    ]
  },
  "b17-02": {
    qa: "Pada Kelompok I, bunyi い sebelum ます berubah menjadi わ lalu ditambah ない.",
    oe: [
      "SALAH: はらあない salah karena い berubah menjadi わ, bukan あ.",
      "SALAH: はらいない salah karena い tidak dipertahankan.",
      "BENAR: はらわない berasal dari はらいます dengan い → わ + ない.",
      "SALAH: はらない menghilangkan い tanpa menggantinya menjadi わ."
    ]
  },
  "b17-03": {
    qa: "かいます Kelompok I dengan い sebelum ます berubah menjadi わ + ない.",
    oe: [
      "BENAR: かわない berasal dari かいます dengan い → わ + ない.",
      "SALAH: かあない salah karena い berubah menjadi わ, bukan あ.",
      "SALAH: かいない salah karena い tidak dipertahankan.",
      "SALAH: かない menghilangkan い tanpa menggantinya menjadi わ."
    ]
  },
  "b17-04": {
    qa: "Pengecualian mutlak: bentuk -Nai dari あります adalah ない.",
    oe: [
      "SALAH: あらない bukan bentuk yang ada untuk あります.",
      "SALAH: ありない salah karena あります tidak memakai pola ini.",
      "SALAH: あわない berasal dari kata lain dan bukan negatif あります.",
      "BENAR: ない adalah bentuk -Nai khusus dari あります."
    ]
  },
  "b17-05": {
    qa: "きます (datang) Kelompok III berubah menjadi こない, sehingga もって きます menjadi もって こない.",
    oe: [
      "SALAH: もって きない salah karena きます tidak mempertahankan き.",
      "BENAR: もって こない adalah bentuk -Nai yang benar.",
      "SALAH: もって かない salah karena きます berubah menjadi こない, bukan かない.",
      "SALAH: もって しない salah karena します bukan kata kerja di sini."
    ]
  },
  "b17-06": {
    qa: "おぼえます Kelompok II cukup membuang ます lalu menambah ない.",
    oe: [
      "SALAH: おぼらない memakai pola Kelompok I, bukan Kelompok II.",
      "SALAH: おぼわわない salah bentuk dan tidak berasal dari おぼえます.",
      "BENAR: おぼえない adalah bentuk -Nai yang benar untuk おぼえます.",
      "SALAH: おぼわない salah karena え tidak berubah menjadi わ."
    ]
  },
  "b17-07": {
    qa: "ぬぎます Kelompok I: ぎ turun ke baris -a menjadi が, lalu ditambah ない.",
    oe: [
      "BENAR: ぬがない adalah bentuk -Nai yang benar dengan dakuten tetap.",
      "SALAH: ぬぎない salah karena ぎ tidak diubah ke baris -a.",
      "SALAH: ぬかない salah karena dakuten hilang; ぎ berubah menjadi が, bukan か.",
      "SALAH: ぬぐない salah karena ぎ berubah menjadi が, bukan ぐ."
    ]
  },
  "b17-08": {
    qa: "かえします Kelompok I: し berubah menjadi さ lalu ditambah ない.",
    oe: [
      "SALAH: かえしない salah karena し tidak diubah ke baris -a.",
      "SALAH: かえらない berasal dari かえります, bukan かえします.",
      "BENAR: かえさない adalah bentuk -Nai yang benar untuk かえします.",
      "SALAH: かえない menghilangkan し tanpa menggantinya menjadi さ."
    ]
  },
  "b17-09": {
    qa: "みます adalah Kelompok II, jadi cukup membuang ます dan menambah ない.",
    oe: [
      "SALAH: まない salah karena みます adalah Kelompok II, sehingga cukup membuang ます + ない (み tidak diubah ke baris -a menjadi ま).",
      "SALAH: もわない salah bentuk dan tidak berasal dari みます.",
      "SALAH: みらない memakai pola Kelompok I, bukan Kelompok II.",
      "BENAR: みない adalah bentuk -Nai yang benar untuk みます."
    ]
  },
  "b17-12": {
    qa: "なくします adalah Kelompok I, sehingga bentuk -Nai-nya なくさない, bukan なくしない.",
    oe: [
      "BUKAN KUNCI: いきます → いかない benar karena いきます Kelompok I.",
      "BUKAN KUNCI: でかけます → でかけない benar karena でかけます Kelompok II.",
      "KUNCI: なくします → なくしない salah; seharusnya なくさない.",
      "BUKAN KUNCI: まちます → またない benar karena まちます Kelompok I."
    ]
  },
  "b17-32": {
    qa: "Aksi sekali dengan batas waktu memakai までに; durasi terus-menerus memakai まで.",
    oe: [
      "BUKAN KUNCI: 9じまでに はたらきます salah karena bekerja berlangsung sampai pukul 9, seharusnya まで.",
      "BUKAN KUNCI: まで untuk tenggat pembayaran salah; seharusnya までに.",
      "KUNCI: きんようびまでに レポートを ださなければ なりません tepat karena ada tenggat.",
      "BUKAN KUNCI: 9じから 12じまでに salah karena rentang berlangsung memakai まで."
    ]
  },
  "b17-50": {
    qa: "Bentuk 'tidak perlu' adalah ～なくても いいです, berasal dari ない yang い-nya diganti くても.",
    oe: [
      "BUKAN KUNCI: しないくても salah karena い pada しない harus diganti く.",
      "BUKAN KUNCI: しなくても なりません tidak gramatikal karena mencampur なくても dengan なりません; untuk menyatakan 'harus' dipakai しなければ なりません.",
      "BUKAN KUNCI: しないでも bukan bentuk baku; yang benar しなくても.",
      "KUNCI: しなくても いいです adalah bentuk 'tidak perlu' yang benar."
    ]
  },

  // ================= BAB 20 =================
  "b20-15": {
    qa: "Bentuk biasa positif non-lampau kata kerja adalah bentuk kamus: かいます → かう.",
    oe: [
      "SALAH: かい adalah bentuk ます tanpa ます, bukan bentuk kamus.",
      "SALAH: かった adalah bentuk lampau, bukan non-lampau.",
      "BENAR: かう adalah bentuk kamus dari かいます.",
      "SALAH: かいますだ salah karena bentuk sopan tidak ditambah だ."
    ]
  },
  "b20-19": {
    qa: "のみません → のまない, lalu い diganti かった menjadi のまなかった.",
    oe: [
      "SALAH: のまない adalah negatif non-lampau, bukan lampau.",
      "SALAH: のんだ adalah positif lampau, bukan negatif.",
      "BENAR: のまなかった adalah bentuk biasa lampau negatif yang benar.",
      "SALAH: のみなかった salah karena み tidak diubah menjadi ま."
    ]
  },
  "b20-20": {
    qa: "Bentuk -Nai dari あります adalah ない, sehingga lampau negatifnya なかった.",
    oe: [
      "SALAH: あらなかった bukan bentuk negatif dari あります.",
      "SALAH: ないだった salah karena ない tidak ditambah だった.",
      "SALAH: ありなかった salah karena あります memakai bentuk khusus ない.",
      "BENAR: なかった adalah bentuk biasa lampau negatif dari あります."
    ]
  },
  "b20-23": {
    qa: "Kata sifat-い bentuk biasa positif cukup membuang です tanpa menambah だ.",
    oe: [
      "SALAH: おいしいだ salah karena kata sifat-い tidak memakai だ.",
      "SALAH: おいしかった adalah lampau, bukan non-lampau.",
      "BENAR: おいしい adalah bentuk biasa positif yang benar.",
      "SALAH: おいしく adalah bentuk sambung, bukan bentuk akhir kalimat."
    ]
  },
  "b20-24": {
    qa: "Kata sifat-い negatif non-lampau biasa cukup membuang です: あつくないです → あつくない.",
    oe: [
      "SALAH: あついじゃない memakai pola kata sifat-な atau kata benda.",
      "SALAH: あつくなかった adalah lampau negatif, bukan non-lampau.",
      "SALAH: あついだ salah karena kata sifat-い tidak memakai だ.",
      "BENAR: あつくない adalah bentuk biasa negatif non-lampau yang benar."
    ]
  },
  "b20-27": {
    qa: "いい berkonjugasi dari dasar よい, sehingga lampaunya よかった.",
    oe: [
      "SALAH: いかった salah karena dasar lampau いい adalah よ, bukan い.",
      "SALAH: いいだった salah karena いい tidak memakai だった.",
      "BENAR: よかった adalah bentuk biasa lampau yang benar dari いい.",
      "SALAH: いくなかった salah karena dasar negatif いい adalah よく, bukan いく."
    ]
  },
  "b20-29": {
    qa: "Kata sifat-な dan kata benda positif non-lampau mengganti です dengan だ.",
    oe: [
      "BENAR: にぎやかだ adalah bentuk biasa yang benar.",
      "SALAH: にぎやかな hanya dipakai sebelum kata benda, bukan di akhir kalimat.",
      "SALAH: にぎやかだった adalah bentuk lampau, bukan non-lampau.",
      "SALAH: にぎやかじゃない adalah bentuk negatif, bukan positif."
    ]
  },
  "b20-30": {
    qa: "Kata benda dan kata sifat-な negatif non-lampau mengubah じゃ ありません menjadi じゃない.",
    oe: [
      "SALAH: だ adalah bentuk positif, bukan negatif.",
      "BENAR: じゃない adalah bentuk biasa negatif non-lampau yang benar.",
      "SALAH: だった adalah lampau positif, bukan negatif.",
      "SALAH: じゃなかった adalah lampau negatif, bukan non-lampau."
    ]
  },
  "b20-33": {
    qa: "Pertanyaan kasual kata sifat-な dan kata benda membuang だ dan か, lalu intonasi naik.",
    oe: [
      "KUNCI: あした、ひま？ adalah pertanyaan kasual yang benar.",
      "BUKAN KUNCI: ひまだ？ salah karena だ harus dibuang dalam pertanyaan kasual.",
      "BUKAN KUNCI: ひまな？ salah karena な hanya dipakai sebelum kata benda.",
      "BUKAN KUNCI: ひまか？ salah karena partikel か tidak dipakai dalam pertanyaan kasual."
    ]
  },
  "b20-43": {
    qa: "Kata sifat-い tidak boleh ditempeli だ; bentuk biasa positifnya cukup おいしい.",
    oe: [
      "BUKAN KUNCI: あめだった benar karena kata benda lampau memakai だった.",
      "BUKAN KUNCI: がっこうへ いく benar sebagai bentuk kamus.",
      "KUNCI: おいしいだ salah karena kata sifat-い tidak memakai だ.",
      "BUKAN KUNCI: ひまじゃない benar sebagai negatif kata sifat-な."
    ]
  },
  "b20-44": {
    qa: "Negatif lampau あります adalah なかった, bukan あらなかった.",
    oe: [
      "BUKAN KUNCI: じかんが ない benar sebagai negatif non-lampau.",
      "BUKAN KUNCI: さむかった benar sebagai lampau kata sifat-い.",
      "BUKAN KUNCI: やすみじゃない benar sebagai negatif kata benda.",
      "KUNCI: あらなかった salah; seharusnya なかった."
    ]
  },
  "b20-45": {
    qa: "Pertanyaan kasual kata benda membuang だ, jadi かいしゃいんだ？ salah.",
    oe: [
      "KUNCI: かいしゃいんだ？ salah karena だ harus dibuang menjadi かいしゃいん？",
      "BUKAN KUNCI: どこへ いった？ benar sebagai pertanyaan kasual kata kerja.",
      "BUKAN KUNCI: おいしかった？ benar sebagai pertanyaan kasual kata sifat-い.",
      "BUKAN KUNCI: いそがしい？ benar karena kata sifat-い tidak memakai だ."
    ]
  },

  // ================= BAB 24 =================
  "b24-14": {
    qa: "Jika pemberinya orang lain dan penerimanya わたし, kata kerja yang tepat adalah くれました.",
    oe: [
      "SALAH: あげました dipakai saat saya memberi kepada orang lain, bukan sebaliknya.",
      "BENAR: くれました dipakai karena サントスさん memberi kepada saya.",
      "SALAH: もらいました berarti saya menerima, tetapi subjek kalimat adalah サントスさん.",
      "SALAH: しました berarti 'melakukan', tidak menyatakan pemberian."
    ]
  },
  "b24-15": {
    qa: "Jika orang lain memberi kepada keluarga pembicara, tetap dipakai くれました.",
    oe: [
      "SALAH: もらいました berarti いもうと menerima, tetapi subjeknya やまださん.",
      "SALAH: あげました dipakai saat pihak dalam memberi kepada pihak luar.",
      "BENAR: くれました dipakai karena やまださん memberi kepada adik saya.",
      "SALAH: かりました berarti meminjam, tidak menyatakan pemberian boneka."
    ]
  },
  "b24-16": {
    qa: "Jika saya memberi kepada orang lain, termasuk anggota keluarga, dipakai あげました.",
    oe: [
      "SALAH: くれました dipakai saat orang lain memberi kepada saya atau keluarga saya.",
      "SALAH: もらいました berarti saya menerima, padahal saya yang memberi.",
      "SALAH: きました berarti 'datang', tidak menyatakan pemberian.",
      "BENAR: あげました dipakai karena saya memberi bunga kepada ibu."
    ]
  },
  "b24-17": {
    qa: "Jika saya melakukan jasa untuk orang lain, dipakai V-てあげました.",
    oe: [
      "BENAR: もって あげました berarti saya membawakan barang untuk nenek.",
      "SALAH: くれました dipakai saat orang lain memberi jasa kepada saya.",
      "SALAH: もらいました berarti saya menerima jasa, bukan memberikannya.",
      "SALAH: しました tidak menyatakan arah pemberian jasa."
    ]
  },
  "b24-18": {
    qa: "Jika saya menerima jasa dari orang lain, dipakai V-てもらいました.",
    oe: [
      "SALAH: あげました berarti saya memberikan jasa kepada Tanaka.",
      "BENAR: なおして もらいました berarti saya menerima jasa perbaikan dari Tanaka.",
      "SALAH: くれました dipakai saat Tanaka yang menjadi subjek pemberi jasa.",
      "SALAH: しました tidak menyatakan arah penerimaan jasa."
    ]
  },
  "b24-19": {
    qa: "Jika orang lain (ayah) memberi jasa kepada saya, dipakai V-てくれました.",
    oe: [
      "SALAH: あげました berarti ayah memberi kepada pihak lain, bukan kepada saya.",
      "SALAH: もらいました berarti saya menerima, tetapi subjeknya ちちが.",
      "BENAR: かって くれました berarti ayah membelikan kamus untuk saya.",
      "SALAH: しました tidak menyatakan arah pemberian jasa."
    ]
  },
  "b24-21": {
    qa: "Pada pola V-てもらいます, orang yang memberi jasa ditandai partikel に.",
    oe: [
      "BENAR: やまださんに menandai orang yang melakukan jasa untuk saya.",
      "SALAH: を menandai objek tindakan, bukan pemberi jasa.",
      "SALAH: が menandai subjek, bukan pemberi jasa pada pola もらいます.",
      "SALAH: へ menandai arah gerak, bukan pemberi jasa."
    ]
  },
  "b24-22": {
    qa: "Pada V-てくれます, orang yang memberi jasa adalah subjek dan ditandai が.",
    oe: [
      "SALAH: に menandai penerima atau pemberi pada pola lain, bukan subjek di sini.",
      "BENAR: すずきさんが menandai Suzuki sebagai pemberi jasa.",
      "SALAH: を menandai objek, bukan subjek pemberi jasa.",
      "SALAH: から menandai asal, bukan subjek pemberi jasa pada くれます."
    ]
  },
  "b24-27": {
    qa: "Jika pemberi dan penerima sama-sama orang lain, dipakai あげました, bukan くれました.",
    oe: [
      "SALAH: くれました hanya dipakai jika penerimanya saya atau keluarga saya.",
      "SALAH: もらいました berarti Tanaka menerima, padahal Tanaka yang memberi.",
      "BENAR: あげました dipakai karena Tanaka memberi kepada Watt, keduanya pihak lain.",
      "SALAH: とりました berarti 'mengambil', tidak menyatakan pemberian."
    ]
  },
  "b24-41": {
    qa: "やまださんが ～て くれました setara dengan わたしは やまださんに ～て もらいました.",
    oe: [
      "BENAR: わたしは やまださんに なおして もらいました memiliki makna yang sama karena pembicara (わたし) menerima perbaikan sepeda dari Yamada (に).",
      "SALAH: なおして あげました berarti saya yang memperbaiki untuk Yamada, arahnya terbalik.",
      "SALAH: やまださんは わたしに もらいました salah karena Yamada bukan penerima.",
      "SALAH: kalimat itu tentang mengantar dengan sepeda, bukan memperbaiki sepeda."
    ]
  },
  "b24-43": {
    qa: "あげました tidak boleh dipakai jika penerimanya わたしに; harus くれました.",
    oe: [
      "BUKAN KUNCI: わたしは ともだちに あげました benar karena saya memberi kepada teman.",
      "BUKAN KUNCI: おばあちゃんは わたしに くれました benar karena orang lain memberi kepada saya.",
      "KUNCI: ミラーさんは わたしに あげました salah; seharusnya くれました.",
      "BUKAN KUNCI: わたしは せんせいに もらいました benar karena saya menerima dari guru."
    ]
  },
  "b24-45": {
    qa: "Menawarkan bantuan dengan sopan memakai ～ましょうか, bukan ～てあげましょうか yang terdengar sombong.",
    oe: [
      "KUNCI: にもつを もちましょうか adalah tawaran bantuan yang sopan.",
      "BUKAN KUNCI: もって あげましょうか terdengar seperti memamerkan jasa kepada guru.",
      "BUKAN KUNCI: もって くれませんか meminta guru melakukan sesuatu, bukan menawarkan bantuan.",
      "BUKAN KUNCI: もって もらいましょうか salah karena meminta izin menerima bantuan, bukan menawarkan."
    ]
  }
};

const FURIGANA_PAIR_RE = /([0-9０-９,]*[\u4e00-\u9faf々ヶ]+)\[([\u3040-\u309f\u30a0-\u30ffー]+)\]/g;
function findBareKanji(str) {
  const stripped = String(str || "").replace(FURIGANA_PAIR_RE, "");
  return stripped.match(/[\u4e00-\u9faf々ヶ]+/g);
}

const files = new Map();
for (const bab of [7, 8, 9, 10, 11, 12, 13, 14, 15, 17, 20, 24]) {
  const num = String(bab).padStart(2, "0");
  files.set(num, JSON.parse(readFileSync(join(dataDir, `bab-${num}.json`), "utf8")));
}

let updated = 0;
const errors = [];
for (const [key, val] of Object.entries(DATA)) {
  const m = key.match(/^b(\d+)-(\d+)$/);
  if (!m) { errors.push(`${key}: id tidak valid`); continue; }
  const num = String(m[1]).padStart(2, "0");
  const data = files.get(num);
  if (!data) { errors.push(`${key}: bab ${num} tidak diproses`); continue; }
  const q = data.find((x) => x.id === key);
  if (!q) { errors.push(`${key}: soal tidak ditemukan`); continue; }
  if (!Array.isArray(q.options) || q.options.length !== 4) {
    errors.push(`${key}: options bukan 4`); continue;
  }
  if (!Array.isArray(val.oe) || val.oe.length !== 4) {
    errors.push(`${key}: oe bukan 4`); continue;
  }
  if (typeof val.qa !== "string" || !val.qa.trim()) {
    errors.push(`${key}: qa kosong`); continue;
  }
  for (const [i, text] of [val.qa, ...val.oe].entries()) {
    const bare = findBareKanji(text);
    if (bare) errors.push(`${key} [${i}]: kanji tanpa furigana (${bare.join(", ")})`);
  }
  q.quickAnswer = val.qa;
  q.optionExplains = val.oe;
  updated++;
}

if (errors.length) {
  console.error(`GAGAL: ${errors.length} masalah:`);
  errors.slice(0, 50).forEach((e) => console.error(`  - ${e}`));
  process.exitCode = 1;
} else {
  for (const [num, data] of files) {
    writeFileSync(join(dataDir, `bab-${num}.json`), JSON.stringify(data, null, 2) + "\n", "utf8");
  }
  console.log(`OK: ${updated} soal dilengkapi quickAnswer + 4 optionExplains.`);
}
