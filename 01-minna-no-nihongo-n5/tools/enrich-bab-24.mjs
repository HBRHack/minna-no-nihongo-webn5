import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const dataDir = join(root, "web", "data", "bank");
const file = join(dataDir, "bab-24.json");

const FURIGANA_PAIR_RE = /([0-9０-９,]*[\u4e00-\u9faf々ヶ]+)\[([\u3040-\u309f\u30a0-\u30ffー]+)\]/g;

function findBareKanji(str) {
  const stripped = String(str || "").replace(FURIGANA_PAIR_RE, "");
  return stripped.match(/[\u4e00-\u9faf々ヶ]+/g);
}

const DATA = {
  "b24-20": {
    qa: "おとうとが membantu saya, jadi memakai てつだって くれました.",
    oe: [
      "SALAH: あげました dipakai bila saya yang menolong orang lain.",
      "SALAH: もらいました dipakai bila saya penerima dan pemberinya ditandai に.",
      "SALAH: いきました tidak membentuk pola pemberian jasa.",
      "BENAR: てつだって くれました berarti adik membantu saya."
    ]
  },
  "b24-23": {
    qa: "Pemberi berupa organisasi ditandai から pada pola もらいます.",
    oe: [
      "SALAH: を menandai objek, bukan pemberi.",
      "SALAH: で menandai tempat/alat, bukan asal pemberian.",
      "BENAR: かいしゃから もらいました berarti 'menerima dari perusahaan'.",
      "SALAH: へ menandai arah tujuan."
    ]
  },
  "b24-24": {
    qa: "Pola ～て あげます memakai bentuk-て: よんで あげました.",
    oe: [
      "SALAH: よんでて tidak membentuk pola ini.",
      "SALAH: よみ adalah bentuk masu tanpa ます.",
      "SALAH: よむ adalah bentuk kamus.",
      "BENAR: よみます menjadi よんで + あげました."
    ]
  },
  "b24-25": {
    qa: "なおします bentuk-て nya なおして, lalu くれました.",
    oe: [
      "BENAR: なおします menjadi なおして + くれました.",
      "SALAH: なおって adalah bentuk-て dari なおります (sembuh).",
      "SALAH: なおした adalah bentuk lampau biasa.",
      "SALAH: なおす adalah bentuk kamus."
    ]
  },
  "b24-26": {
    qa: "おしえます (Kel. II) bentuk-て nya おしえて.",
    oe: [
      "SALAH: おしえてて tidak dipakai dalam pola ini.",
      "BENAR: おしえます menjadi おしえて + もらいます.",
      "SALAH: おしえた adalah bentuk lampau biasa.",
      "SALAH: おしえって keliru; Kelompok II cukup ditambah て."
    ]
  },
  "b24-28": {
    qa: "Pola ～とき memakai bentuk kamus: にほんへ くる とき.",
    oe: [
      "SALAH: きた とき berarti 'saat sudah datang', bukan sebelum keberangkatan.",
      "SALAH: きて とき tidak gramatikal.",
      "SALAH: きます adalah bentuk sopan, tidak menyambung とき.",
      "BENAR: くる とき berarti 'saat akan datang ke Jepang'."
    ]
  },
  "b24-29": {
    qa: "あねが membuatkan untuk saya, jadi つくって くれました.",
    oe: [
      "BENAR: あねが (pemberi) つくって くれました untuk saya.",
      "SALAH: あげました dipakai bila saya memberi kepada orang lain.",
      "SALAH: もらいました menempatkan saya sebagai penerima dengan pemberi ditandai に.",
      "SALAH: しました tidak membentuk pola pemberian jasa."
    ]
  },
  "b24-30": {
    qa: "Jawaban せんせいに menuntut pertanyaan だれに.",
    oe: [
      "SALAH: だれが menanyakan subjek, padahal jawabannya せんせいに.",
      "BENAR: だれに おしえて もらいましたか berarti 'dari siapa menerima ajaran?'.",
      "SALAH: だれを menandai objek orang.",
      "SALAH: だれで tidak dipakai untuk menanyakan pemberi."
    ]
  },
  "b24-31": {
    qa: "Pada ～て くれました, pemberi bantuan menjadi subjek: だれが.",
    oe: [
      "SALAH: だれに menandai penerima, bukan pelaku.",
      "SALAH: だれを menandai objek.",
      "BENAR: だれが てつだって くれましたか berarti 'siapa yang membantu?'.",
      "SALAH: だれから menandai asal, tidak cocok dengan くれました."
    ]
  },
  "b24-32": {
    qa: "Karena datang ke うち (posisi pembicara), dipakai つれて きました.",
    oe: [
      "SALAH: つれて いきました dipakai bila membawa menjauh dari pembicara.",
      "SALAH: おくって きました berarti 'mengantar lalu datang', bukan membawa anjing.",
      "SALAH: あんないして きました berarti 'memandu', bukan membawa hewan.",
      "BENAR: いぬも つれて きました berarti 'anjingnya juga dibawa datang'."
    ]
  },
  "b24-33": {
    qa: "わたしは せんせいに ～て もらいました berarti saya menerima jasa koreksi dari guru.",
    oe: [
      "BENAR: karangan saya dikoreksi oleh guru.",
      "SALAH: itu akan memakai あげました, yang berarti saya membantu guru.",
      "SALAH: tidak ada permintaan menulis karangan.",
      "SALAH: もらいました menandakan bantuan dari orang lain."
    ]
  },
  "b24-34": {
    qa: "たなかさんが わたしに みせて くれました berarti Tanaka memperlihatkan foto kepada saya.",
    oe: [
      "SALAH: subjeknya たなかさんが, bukan saya.",
      "BENAR: Tanaka (pemberi) memperlihatkan foto kepada saya.",
      "SALAH: みせました berarti 'memperlihatkan', bukan 'meminjam'.",
      "SALAH: tidak ada permintaan mengambil foto."
    ]
  },
  "b24-35": {
    qa: "わたしは おじいちゃんに ～て あげました berarti saya menyeduhkan kopi untuk kakek.",
    oe: [
      "SALAH: itu akan memakai いれて くれました.",
      "SALAH: tidak ada kata 'membeli' dalam kalimat.",
      "BENAR: saya (subjek) menyeduhkan kopi untuk kakek (に).",
      "SALAH: いれました berarti 'menuangkan/menyeduh', bukan 'mengantar'."
    ]
  },
  "b24-36": {
    qa: "ホストファミリーが ～て いって くれました berarti keluarga angkat mengajak saya ke berbagai tempat.",
    oe: [
      "SALAH: subjeknya ホストファミリーが, bukan saya.",
      "SALAH: つれて いって くれました menandakan ada yang mengajak.",
      "SALAH: tidak ada kata 'memperkenalkan teman'.",
      "BENAR: keluarga angkat berbaik hati mengajak saya ke berbagai tempat."
    ]
  },
  "b24-37": {
    qa: "Ibu (pemberi) membuatkan untuk saya, jadi つくって くれました.",
    oe: [
      "BENAR: ははが つくって くれました berarti ibu membuatkan untuk saya.",
      "SALAH: あげました dipakai bila saya yang memberi.",
      "SALAH: もらいました menempatkan ibu sebagai penerima.",
      "SALAH: ははに salah karena pemberi harus bertanda が."
    ]
  },
  "b24-38": {
    qa: "Saya (subjek) memperkenalkan teman kepada Kimura, jadi あげました.",
    oe: [
      "SALAH: くれました dipakai bila Kimura yang berbuat untuk saya.",
      "BENAR: わたしは きむらさんに ～て あげました.",
      "SALAH: きむらさんが ... もらいました membalik arah pemberian.",
      "SALAH: subjeknya jadi Kimura, bukan saya."
    ]
  },
  "b24-39": {
    qa: "Saya menerima penjelasan dari Sato, jadi ～て もらいました.",
    oe: [
      "SALAH: あげました berarti saya yang menjelaskan.",
      "SALAH: わたしは ... さとうさんが ... くれました menyisipkan subjek ganda dan tidak sesuai pola もらいます.",
      "BENAR: わたしは さとうさんに ～て もらいました berarti saya menerima penjelasan.",
      "SALAH: subjeknya さとうさんは, jadi arahnya terbalik."
    ]
  },
  "b24-40": {
    qa: "ともだちに つくって もらいました berarti dibuatkan teman; じぶんで berarti sendiri.",
    oe: [
      "SALAH: kue dibuatkan teman, bukan saya.",
      "SALAH: jus disiapkan sendiri, bukan oleh teman.",
      "SALAH: arahnya terbalik; saya tidak membuatkan untuk teman.",
      "BENAR: teman membuatkan kue, saya menyiapkan jus sendiri."
    ]
  },
  "b24-42": {
    qa: "～て もらいました setara dengan pemberi + が わたしに ～て くれました.",
    oe: [
      "SALAH: あげました berarti Maria memberi kepada orang lain, bukan saya.",
      "BENAR: Maria mengajari saya memasak, sama dengan saya diajari Maria.",
      "SALAH: もらいました menempatkan Maria sebagai penerima.",
      "SALAH: つくって berarti 'memasak', bukan 'mengajari'."
    ]
  },
  "b24-44": {
    qa: "くれます dipakai bila pemberi bukan pembicara; わたしは ... くれました salah.",
    oe: [
      "BUKAN KUNCI: あにが わたしに くれました benar, kakak memberi kepada saya.",
      "BUKAN KUNCI: せんせいが わたしに かして くれました benar.",
      "BUKAN KUNCI: ともだちが いもうとに くれました benar karena いもうと keluarga pembicara.",
      "KUNCI: わたしは ... くれました salah; seharusnya あげました."
    ]
  },
  "b24-46": {
    qa: "Kepada teman dekat, menawarkan bantuan boleh memakai ～て あげましょうか.",
    oe: [
      "SALAH: くれますか adalah meminta bantuan, bukan menawarkan.",
      "BENAR: わたしが おしえて あげましょうか berarti 'mau saya ajari?'.",
      "SALAH: もらいますか menanyakan apakah orang mau menerima, tidak wajar di sini.",
      "SALAH: くれました adalah lampau, bukan tawaran."
    ]
  },
  "b24-47": {
    qa: "Meminta bantuan halus memakai ～て くれませんか.",
    oe: [
      "SALAH: あげませんか menawarkan memberi, bukan meminta.",
      "SALAH: もらいませんか tidak lazim untuk meminta bantuan lawan bicara.",
      "BENAR: かいて くれませんか berarti 'maukah menuliskan untuk saya?'.",
      "SALAH: あげましょうか adalah menawarkan bantuan."
    ]
  },
  "b24-48": {
    qa: "Kisah きのう menuntut lampau; やまださんが untuk kami, jadi くれました.",
    oe: [
      "SALAH: あげました berarti kami yang membuat untuk Yamada.",
      "SALAH: もらいました menempatkan kami sebagai penerima dengan に, bukan が.",
      "SALAH: くれます adalah non-lampau, padahal きのう.",
      "BENAR: つくって くれました berarti Yamada membuatkan untuk kami."
    ]
  },
  "b24-49": {
    qa: "おじいさんが memberi kamera kepada saya, jadi くれました.",
    oe: [
      "BENAR: おじいさんが くれました berarti kakek memberi kepada saya.",
      "SALAH: あげました berarti kakek memberi kepada orang lain.",
      "SALAH: もらいました menempatkan kakek sebagai penerima.",
      "SALAH: かしました berarti 'meminjamkan', tidak sesuai konteks hadiah kamera."
    ]
  },
  "b24-50": {
    qa: "Jawaban いいえ atas 'difotokan teman?' diisi じぶんで とりました.",
    oe: [
      "SALAH: itu justru mengiyakan bahwa teman yang memfoto.",
      "BENAR: じぶんで とりました berarti 'saya memotretnya sendiri'.",
      "SALAH: ほかに とって あげました tidak menjawab pertanyaan.",
      "SALAH: ともだちに とって あげました berarti saya memfoto untuk teman."
    ]
  },
  "b24-51": {
    qa: "Kakek memberi kepada saya (わたしに), jadi くれます.",
    oe: [
      "SALAH: あげます dipakai bila pemberinya saya atau keluarga saya.",
      "SALAH: もらいます menempatkan kakek sebagai penerima.",
      "BENAR: おじいちゃんは わたしに くれます.",
      "SALAH: します bukan kata kerja pemberian."
    ]
  },
  "b24-52": {
    qa: "おとうと (keluarga pembicara) menerima dari Miller, jadi くれました.",
    oe: [
      "BENAR: Miller memberi kepada adik saya, jadi くれました.",
      "SALAH: あげました dipakai bila penerimanya orang luar.",
      "SALAH: もらいました menempatkan adik sebagai penerima dengan に.",
      "SALAH: かりました berarti 'meminjam', bukan 'memberi'."
    ]
  },
  "b24-53": {
    qa: "Ibu saya memberi kepada orang luar, jadi あげました.",
    oe: [
      "SALAH: くれました hanya bila penerimanya pembicara atau keluarga pembicara.",
      "SALAH: もらいました berarti ibu menerima.",
      "SALAH: のみました berarti 'minum', bukan 'memberi'.",
      "BENAR: ははは サントスさんの おくさんに あげました."
    ]
  },
  "b24-54": {
    qa: "Pemberi pada pola もらいます ditandai に (atau から).",
    oe: [
      "SALAH: が menandai subjek, sedangkan subjeknya わたしは.",
      "BENAR: あねに もらいました berarti 'menerima dari kakak'.",
      "SALAH: を menandai benda yang diterima.",
      "SALAH: へ menandai arah tujuan."
    ]
  },
  "b24-55": {
    qa: "Pada くれます, pemberi adalah subjek sehingga memakai が.",
    oe: [
      "SALAH: に menandai penerima (わたしに).",
      "SALAH: を menandai benda.",
      "BENAR: ともだちが わたしに くれました.",
      "SALAH: から menandai asal, bukan subjek pemberi."
    ]
  },
  "b24-56": {
    qa: "Pemberi pada もらった tetap ditandai に di dalam anak kalimat.",
    oe: [
      "BENAR: おばあちゃんに もらった とけい berarti 'jam yang saya terima dari nenek'.",
      "SALAH: が akan menandai nenek sebagai subjek, bukan pemberi pada もらう.",
      "SALAH: を menandai objek.",
      "SALAH: で menandai tempat/alat."
    ]
  },
  "b24-59": {
    qa: "Pemberi ちちが kepada わたしに, jadi くれた; sebelum kata benda dipakai bentuk biasa.",
    oe: [
      "SALAH: あげた berarti ayah memberi kepada orang lain.",
      "SALAH: もらった menempatkan ayah sebagai penerima.",
      "BENAR: ちちが わたしに くれた カメラ berarti 'kamera yang ayah berikan'.",
      "SALAH: くれました adalah bentuk sopan, tidak menyambung kata benda."
    ]
  },
  "b24-60": {
    qa: "A bertanya apa yang akan diberikan kepada teman, jadi あげますか.",
    oe: [
      "BENAR: ともだちに なにを あげますか berarti 'memberi apa kepada teman?'.",
      "SALAH: くれます dipakai bila teman memberi kepada pembicara.",
      "SALAH: もらいます berarti 'menerima'.",
      "SALAH: かります berarti 'meminjam'."
    ]
  },
  "b24-61": {
    qa: "Pemberi orang lain dan penerima わたしに, jadi くれました.",
    oe: [
      "SALAH: あげました dipakai bila pemberinya pembicara.",
      "SALAH: もらいました menempatkan istri Santos sebagai penerima.",
      "SALAH: いきました bukan kata kerja pemberian.",
      "BENAR: わたしに はなを くれました berarti 'memberi bunga kepada saya'."
    ]
  },
  "b24-62": {
    qa: "Pemberi dan penerima sama-sama pihak luar, jadi あげました.",
    oe: [
      "SALAH: くれました hanya untuk penerima pembicara atau keluarga pembicara.",
      "BENAR: やまださんは たなかさんに あげました.",
      "SALAH: いきました bukan kata kerja pemberian.",
      "SALAH: しました bukan kata kerja pemberian."
    ]
  },
  "b24-63": {
    qa: "いきます bentuk-て nya いって: つれて いって あげました.",
    oe: [
      "SALAH: いき adalah bentuk masu tanpa ます.",
      "SALAH: いった adalah bentuk lampau biasa.",
      "BENAR: つれて いって + あげました.",
      "SALAH: いく adalah bentuk kamus."
    ]
  },
  "b24-64": {
    qa: "おくります (Kel. I) bentuk-て nya おくって.",
    oe: [
      "BENAR: おくります menjadi おくって + くれました.",
      "SALAH: おくりて keliru; Kelompok I berakhiran り menjadi って.",
      "SALAH: おくった adalah bentuk lampau biasa.",
      "SALAH: おくいて keliru; bukan pola いて."
    ]
  },
  "b24-65": {
    qa: "Pelaku bantuan pada ～て もらいます ditandai に.",
    oe: [
      "SALAH: を menandai objek.",
      "SALAH: が menandai subjek, sedangkan subjeknya わたしは.",
      "SALAH: で menandai tempat/alat.",
      "BENAR: きむらさんに しょうかいして もらいました."
    ]
  },
  "b24-66": {
    qa: "Penerima ajaran pada ～て くれます ditandai に.",
    oe: [
      "SALAH: を menandai objek.",
      "BENAR: わたしに おしえて くれました berarti 'mengajari saya'.",
      "SALAH: が menandai pemberi (カリナさんが).",
      "SALAH: から menandai asal, bukan penerima."
    ]
  },
  "b24-67": {
    qa: "いれます (Kel. II) bentuk-て nya いれて.",
    oe: [
      "SALAH: いれって keliru; Kelompok II cukup ditambah て.",
      "SALAH: いれた adalah bentuk lampau biasa.",
      "BENAR: いれて + もらいました.",
      "SALAH: いれます adalah bentuk sopan."
    ]
  },
  "b24-68": {
    qa: "せつめいします (Kel. III) bentuk-て nya せつめいして.",
    oe: [
      "BENAR: せつめいして + あげました.",
      "SALAH: せつめいした adalah bentuk lampau biasa.",
      "SALAH: せつめいします adalah bentuk sopan.",
      "SALAH: せつめいしって keliru; します menjadi して."
    ]
  },
  "b24-69": {
    qa: "なおします bentuk-て nya なおして.",
    oe: [
      "SALAH: なおって berasal dari なおります (sembuh).",
      "SALAH: なおした adalah bentuk lampau biasa.",
      "SALAH: なおす adalah bentuk kamus.",
      "BENAR: なおして + くれました."
    ]
  },
  "b24-70": {
    qa: "てつだいます (Kel. I) bentuk-て nya てつだって.",
    oe: [
      "SALAH: てつだいて keliru; います berubah menjadi って.",
      "BENAR: てつだいます menjadi てつだって + くれました.",
      "SALAH: てつだった adalah bentuk lampau biasa.",
      "SALAH: てつだう adalah bentuk kamus."
    ]
  },
  "b24-71": {
    qa: "Penerima kebaikan pada ～て あげます ditandai に.",
    oe: [
      "SALAH: を menandai objek (しゃしんを).",
      "SALAH: が menandai subjek (わたしは).",
      "BENAR: ともだちに みせて あげました berarti 'memperlihatkan kepada teman'.",
      "SALAH: から menandai asal."
    ]
  },
  "b24-72": {
    qa: "あねは (pemberi) membawa わたしを, jadi つれて いって くれました.",
    oe: [
      "BENAR: kakak mengajak saya ke kafe, jadi くれました.",
      "SALAH: あげました berarti saya yang mengajak kakak.",
      "SALAH: つれて きて もらいました berarti saya meminta datang, arahnya keliru.",
      "SALAH: もらいました menempatkan kakak sebagai penerima."
    ]
  },
  "b24-73": {
    qa: "Sebelum もらって, kata kerja harus bentuk-て: うんてんして.",
    oe: [
      "SALAH: うんてんした adalah bentuk lampau biasa.",
      "SALAH: うんてんする adalah bentuk kamus.",
      "SALAH: うんてん adalah kata benda.",
      "BENAR: うんてんして もらって berarti 'minta diantar dengan mobil'."
    ]
  },
  "b24-74": {
    qa: "かきます (menggambar/menulis) bentuk-て nya かいて.",
    oe: [
      "SALAH: かって berasal dari かいます (membeli).",
      "BENAR: かきます menjadi かいて + くれました.",
      "SALAH: かきて keliru; きます menjadi いて, bukan きて.",
      "SALAH: かいた adalah bentuk lampau biasa."
    ]
  },
  "b24-76": {
    qa: "つくります (Kel. I) bentuk-て nya つくって.",
    oe: [
      "BENAR: つくって + あげました.",
      "SALAH: つくった adalah bentuk lampau biasa.",
      "SALAH: つくりて keliru; ります menjadi って.",
      "SALAH: つくります adalah bentuk sopan."
    ]
  },
  "b24-77": {
    qa: "Tanaka (pemberi) memandu saya, jadi あんないして くれました.",
    oe: [
      "SALAH: あげました berarti Tanaka memandu orang lain, bukan saya.",
      "SALAH: もらいました menempatkan Tanaka sebagai penerima.",
      "SALAH: たなかさんに わたしは ... くれました salah karena くれました butuh pemberi bertanda が.",
      "BENAR: たなかさんが わたしに あんないして くれました."
    ]
  },
  "b24-78": {
    qa: "Saya menerima jasa diantar kakak, jadi ～て もらいました.",
    oe: [
      "SALAH: くれました menuntut pemberi sebagai subjek, bukan わたしは.",
      "BENAR: わたしは あにに おくって もらいました berarti 'saya diantar kakak'.",
      "SALAH: あげました berarti saya mengantar kakak.",
      "SALAH: あにが ... もらいました salah; pemberi pada もらいます bertanda に."
    ]
  },
  "b24-79": {
    qa: "Saya membacakan untuk adik, jadi よんで あげました.",
    oe: [
      "SALAH: くれました dipakai bila adik yang membacakan untuk saya.",
      "SALAH: もらいました berarti saya menerima bacaan.",
      "BENAR: わたしは いもうとに よんで あげました.",
      "SALAH: subjeknya jadi adik, arahnya terbalik."
    ]
  },
  "b24-80": {
    qa: "Miller meminjamkan payung kepada saya, jadi かして くれました.",
    oe: [
      "BENAR: かして くれました berarti 'meminjamkan untuk saya'.",
      "SALAH: あげました berarti saya meminjamkan kepada Miller.",
      "SALAH: ミラーさんに わたしは ... くれました salah karena pemberi harus bertanda が.",
      "SALAH: かりて berarti 'meminjam', bukan 'meminjamkan'."
    ]
  },
  "b24-81": {
    qa: "Saya menyeduhkan kopi untuk tamu, jadi いれて あげました.",
    oe: [
      "SALAH: くれました dipakai bila tamu yang menyeduhkan untuk saya.",
      "SALAH: もらいました berarti saya menerima seduhan.",
      "SALAH: subjeknya tamu dan あげました, arahnya salah.",
      "BENAR: わたしは おきゃくさんに いれて あげました."
    ]
  },
  "b24-82": {
    qa: "やまださんが ～て くれました berarti Yamada berbaik hati membawakan barang saya.",
    oe: [
      "SALAH: tidak ada kata 'meminjam' dalam kalimat.",
      "BENAR: Yamada membawakan barang-barang saya dengan mobil.",
      "SALAH: subjeknya Yamada, bukan saya.",
      "SALAH: tidak ada kata 'menjual'."
    ]
  },
  "b24-83": {
    qa: "まいしゅう ～て もらっています berarti tiap minggu menerima jasa koreksi dari guru.",
    oe: [
      "SALAH: もらっています menandakan saya penerima, bukan pemberi.",
      "SALAH: tidak ada permintaan menulis ulang.",
      "BENAR: karangan saya dikoreksi guru setiap minggu.",
      "SALAH: せんせいに menandakan gurunya yang mengoreksi."
    ]
  },
  "b24-84": {
    qa: "ちちが おとうとを びょういんへ つれて いって くれました berarti ayah mengantar adik.",
    oe: [
      "BENAR: ayah (subjek) mengajak atau mengantar adik ke rumah sakit.",
      "SALAH: subjeknya ちちが, bukan saya.",
      "SALAH: subjeknya ayah, bukan adik.",
      "SALAH: つれて いきました berarti 'membawa pergi', bukan 'menjemput pulang'."
    ]
  },
  "b24-85": {
    qa: "ほかに だれが てつだって くれましたか berarti selain itu siapa lagi yang membantu.",
    oe: [
      "SALAH: arahnya terbalik; ini menanyakan yang membantu, bukan yang dibantu.",
      "SALAH: ほかに di sini berarti 'selain itu', bukan 'persiapan apa lagi'.",
      "SALAH: tidak ada pertanyaan apakah sudah selesai.",
      "BENAR: 'selain itu, siapa lagi yang membantu persiapan pesta?'."
    ]
  },
  "b24-86": {
    qa: "わたしは カリナさんに ～て あげました berarti saya membuatkan untuk Karina.",
    oe: [
      "SALAH: itu akan memakai つくって くれました.",
      "BENAR: saya (subjek) membuatkan kue untuk Karina (に).",
      "SALAH: tidak ada kata 'membeli'.",
      "SALAH: あげました menandakan pemberian sepihak, bukan kerja bersama."
    ]
  },
  "b24-87": {
    qa: "～て もらいました setara dengan pemberi + が わたしに ～て くれました.",
    oe: [
      "SALAH: あげました berarti kakak mengajari orang lain.",
      "SALAH: あねは ... もらいました menempatkan kakak sebagai penerima.",
      "BENAR: kakak mengajari saya, sama dengan saya diajari kakak.",
      "SALAH: あげました berarti saya mengajari kakak."
    ]
  },
  "b24-88": {
    qa: "Watt menggambar peta untuk saya, jadi saya menerima jasa itu dengan もらいました.",
    oe: [
      "BENAR: わたしは ワットさんに かいて もらいました.",
      "SALAH: あげました berarti saya yang menggambar untuk Watt.",
      "SALAH: わたしは ... くれました salah karena くれました butuh pemberi bertanda が.",
      "SALAH: ワットさんは ... もらいました menempatkan Watt sebagai penerima."
    ]
  },
  "b24-89": {
    qa: "Kalimat benar: さとうさんが わたしに パーティーの じゅんびを てつだって くれました.",
    oe: [
      "BUKAN KUNCI: あげました salah karena guru berbuat baik kepada saya; seharusnya くれました.",
      "BUKAN KUNCI: くれました salah karena subjeknya わたし; seharusnya あげました.",
      "BUKAN KUNCI: ともだちが salah; pada もらいます pemberi bertanda に.",
      "KUNCI: さとうさんが わたしに てつだって くれました sudah benar."
    ]
  },
  "b24-90": {
    qa: "くれました salah bila pemberi dan penerima sama-sama orang luar.",
    oe: [
      "BUKAN KUNCI: わたしは おじいさんに あげました benar.",
      "KUNCI: ミラーさんは サントスさんに くれました salah; seharusnya あげました.",
      "BUKAN KUNCI: たなかさんが わたしの いもうとに くれました benar karena いもうと keluarga pembicara.",
      "BUKAN KUNCI: かいしゃから もらいました benar."
    ]
  },
  "b24-91": {
    qa: "Bila orang lain berbuat baik kepada saya, tidak boleh memakai あげました.",
    oe: [
      "BUKAN KUNCI: ともだちが わたしを おくって くれました benar.",
      "BUKAN KUNCI: わたしは やまださんに ～て もらいました benar.",
      "KUNCI: ともだちは わたしに あげました salah; seharusnya くれました.",
      "BUKAN KUNCI: あねは じぶんで つくりました benar, tidak ada arah pemberian."
    ]
  },
  "b24-92": {
    qa: "Penerima pada かします ditandai に, jadi やまださんを salah.",
    oe: [
      "KUNCI: やまださんを salah; seharusnya やまださんに かして あげました.",
      "BUKAN KUNCI: すずきさんに なおして もらいました benar.",
      "BUKAN KUNCI: わたしに おしえて くれました benar.",
      "BUKAN KUNCI: わたしに くれました benar."
    ]
  },
  "b24-93": {
    qa: "～て あげましょうか kepada guru terasa kurang sopan; pakai ～ましょうか.",
    oe: [
      "BUKAN KUNCI: もちましょうか sopan.",
      "BUKAN KUNCI: よびましょうか sopan.",
      "BUKAN KUNCI: いれましょうか sopan.",
      "KUNCI: おしえて あげましょうか kurang sopan karena terkesan merendahkan."
    ]
  },
  "b24-94": {
    qa: "Ayah saya (keluarga pembicara) menerima dari Santos, jadi くれました.",
    oe: [
      "SALAH: あげました dipakai bila keluarga saya yang memberi.",
      "BENAR: Santos memberi kopi kepada ayah saya, jadi くれました.",
      "SALAH: もらいました berarti Santos yang menerima, arahnya terbalik.",
      "SALAH: いれました berarti 'menuangkan', bukan 'memberi'."
    ]
  },
  "b24-95": {
    qa: "Meminta bantuan lawan bicara memakai ～て くれませんか.",
    oe: [
      "SALAH: あげませんか menawarkan memberi.",
      "SALAH: もらいませんか tidak lazim untuk meminta bantuan.",
      "BENAR: おしえて くれませんか berarti 'maukah mengajari saya?'.",
      "SALAH: あげましょうか adalah menawarkan bantuan."
    ]
  },
  "b24-96": {
    qa: "Kepada atasan, menawarkan bantuan memakai ～ましょうか tanpa あげる.",
    oe: [
      "BENAR: ひとつ もちましょうか berarti 'mau saya bawa satu?'.",
      "SALAH: ～て あげましょうか kurang sopan kepada atasan.",
      "SALAH: くれませんか adalah meminta bantuan, bukan menawarkan.",
      "SALAH: もらいましたか menanyakan masa lalu."
    ]
  },
  "b24-97": {
    qa: "Jawaban はい dengan ともだちが diisi ぜんぶ てつだって くれました.",
    oe: [
      "SALAH: itu berarti tidak ada yang membantu, bertentangan dengan はい.",
      "SALAH: あげました berarti teman menerima bantuan, arahnya salah.",
      "SALAH: ひっこしを もらいました tidak wajar.",
      "BENAR: teman kantor membantu semuanya."
    ]
  },
  "b24-98": {
    qa: "Subjek わたしが dan jawaban 'tidak' diisi じぶんで つくりました.",
    oe: [
      "SALAH: ともだちに つくって くれました salah karena pemberi harus bertanda が.",
      "BENAR: じぶんで つくりました berarti 'saya membuatnya sendiri'.",
      "SALAH: ともだちに つくって あげました berarti saya membuatkan untuk teman.",
      "SALAH: ははに つくって もらいました berarti ibu yang membuatkan, bukan saya."
    ]
  },
  "b24-99": {
    qa: "おじいちゃんが membawa わたしを ke kuil, jadi つれて いって くれました.",
    oe: [
      "SALAH: あげました berarti saya yang mengajak kakek.",
      "SALAH: つれて きて もらいました arahnya terbalik.",
      "BENAR: kakek mengajak saya ke kuil.",
      "SALAH: おくって あげました berarti saya mengantar kakek."
    ]
  },
  "b24-100": {
    qa: "Kepada teman sebaya, menawarkan bantuan boleh memakai ～て あげましょうか.",
    oe: [
      "SALAH: くれませんか adalah meminta bantuan.",
      "SALAH: もらいますか tidak wajar untuk menawarkan.",
      "SALAH: くれました adalah lampau, bukan tawaran.",
      "BENAR: わたしが せつめいして あげましょうか berarti 'mau saya jelaskan?'."
    ]
  }
};

const data = JSON.parse(readFileSync(file, "utf8"));
const errors = [];
let updated = 0;

function isComplete(q) {
  return (
    typeof q.quickAnswer === "string" &&
    q.quickAnswer.trim() &&
    Array.isArray(q.optionExplains) &&
    q.optionExplains.length === 4
  );
}

const targets = data.filter(
  (q) => !String(q.badge || "").includes("Kosakata") && !isComplete(q)
);
const missing = targets.filter((q) => !DATA[q.id]);
if (missing.length) {
  errors.push(`soal non-kosakata belum tercakup: ${missing.map((q) => q.id).join(", ")}`);
}

for (const [key, val] of Object.entries(DATA)) {
  if (!/^b24-\d+$/.test(key)) {
    errors.push(`${key}: id bukan bab 24`);
    continue;
  }
  const q = data.find((x) => x.id === key);
  if (!q) {
    errors.push(`${key}: soal tidak ditemukan`);
    continue;
  }
  if (!Array.isArray(q.options) || q.options.length !== 4) {
    errors.push(`${key}: options bukan 4`);
    continue;
  }
  if (!Array.isArray(val.oe) || val.oe.length !== 4) {
    errors.push(`${key}: oe bukan 4`);
    continue;
  }
  if (typeof val.qa !== "string" || !val.qa.trim()) {
    errors.push(`${key}: qa kosong`);
    continue;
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
  errors.slice(0, 60).forEach((e) => console.error(`  - ${e}`));
  process.exitCode = 1;
} else {
  writeFileSync(file, JSON.stringify(data, null, 2) + "\n", "utf8");
  console.log(`OK: ${updated} soal dilengkapi quickAnswer + 4 optionExplains.`);
}
