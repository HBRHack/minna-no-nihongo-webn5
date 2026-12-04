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
  "b24-05": {
    qa: "せつめいします berarti menjelaskan.",
    oe: [
      "BENAR: せつめいします berarti menjelaskan (misalnya いみを せつめいします).",
      "SALAH: 'mempersiapkan' adalah じゅんびします (atau よういします), bukan せつめいします.",
      "SALAH: 'mengingat' adalah おぼえます, bukan せつめいします.",
      "SALAH: 'mengirimkan' adalah おくります, bukan せつめいします."
    ]
  },
  "b24-06": {
    qa: "つれて いきます berarti mengajak atau membawa pergi seseorang (atau hewan).",
    oe: [
      "SALAH: 'mengirimkan hadiah' memakai おくります, bukan つれて いきます.",
      "BENAR: つれて いきます berarti mengajak atau membawa pergi seseorang ke suatu tempat.",
      "SALAH: 'menjemput' adalah むかえます / むかえに いきます, bukan つれて いきます.",
      "SALAH: 'mengajari cara pergi' adalah いきかたを おしえます, bukan つれて いきます."
    ]
  },
  "b24-07": {
    qa: "ひとを おくります berarti mengantar seseorang (sampai stasiun/rumah/bandara).",
    oe: [
      "SALAH: 'menunggu' adalah まちます, sedangkan おくります berarti mengantar.",
      "SALAH: 'mengajak pergi' adalah つれて いきます, bukan おくります.",
      "BENAR: ともだちを えきまで おくります berarti mengantar teman sampai stasiun.",
      "SALAH: 'menjemput' adalah むかえに いきます, kebalikan dari mengantar (おくります)."
    ]
  },
  "b24-08": {
    qa: "ひっこし berarti pindah rumah.",
    oe: [
      "SALAH: じゅんび berarti persiapan, bukan pindah rumah.",
      "SALAH: ホームステイ berarti homestay (tinggal bersama keluarga angkat), bukan pindah rumah.",
      "SALAH: おべんとう berarti nasi bekal, bukan pindah rumah.",
      "BENAR: ひっこし berarti pindahan atau pindah rumah."
    ]
  },
  "b24-09": {
    qa: "じぶんで berarti sendiri atau oleh diri sendiri.",
    oe: [
      "BENAR: じぶんで berarti 'sendiri / oleh diri sendiri' tanpa bantuan orang lain.",
      "SALAH: 'semuanya' adalah ぜんぶ, bukan じぶんで.",
      "SALAH: 'bersama keluarga' adalah かぞくと いっしょに, bukan じぶんで.",
      "SALAH: 'selain itu' adalah ほかに, bukan じぶんで."
    ]
  },
  "b24-10": {
    qa: "ぜんぶ berarti semuanya atau seluruhnya.",
    oe: [
      "SALAH: 'selain itu' adalah ほかに, bukan ぜんぶ.",
      "BENAR: ぜんぶ berarti semuanya atau seluruhnya.",
      "SALAH: 'persiapan' adalah じゅんび, bukan ぜんぶ.",
      "SALAH: 'camilan' adalah おかし, bukan ぜんぶ."
    ]
  },
  "b24-11": {
    qa: "おかし berarti kue, permen, atau camilan.",
    oe: [
      "SALAH: おゆ berarti air panas, bukan kue/camilan.",
      "SALAH: おべんとう berarti nasi bekal, bukan kue/camilan.",
      "BENAR: おかし berarti kue-kue, permen, atau camilan.",
      "SALAH: おみやげ berarti oleh-oleh, bukan kue/camilan."
    ]
  },
  "b24-12": {
    qa: "じゅんび berarti persiapan.",
    oe: [
      "SALAH: いみ berarti arti/makna, bukan persiapan.",
      "SALAH: ほかに berarti selain itu, bukan persiapan.",
      "SALAH: ひっこし berarti pindah rumah, bukan persiapan.",
      "BENAR: じゅんび berarti persiapan (じゅんびします = mempersiapkan)."
    ]
  },
  "b24-13": {
    qa: "コーヒーを いれます berarti menyeduh atau membuatkan kopi.",
    oe: [
      "BENAR: コーヒーを いれます berarti menyeduh atau membuatkan kopi (juga dipakai untuk おちゃ).",
      "SALAH: 'membeli' adalah かいます, sedangkan いれます berarti menyeduh.",
      "SALAH: 'mengirimkan' adalah おくります, bukan いれます.",
      "SALAH: 'meminum' adalah のみます, bukan いれます."
    ]
  },
  "b24-20": {
    qa: "おとうとが membantu saya, jadi memakai てつだって くれました.",
    oe: [
      "SALAH: あげました berarti おとうとが menolong orang lain (bukan pembicara); jika menolong saya wajib くれました.",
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
      "SALAH: よんでて menggandakan て secara tidak baku; pola ini memakai bentuk-て tunggal よんで + あげました.",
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
      "SALAH: おしえてて menggandakan て secara tidak baku; pola ini memakai bentuk-て tunggal おしえて + もらいます.",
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
      "SALAH: あげました berarti あねが membuatkan untuk orang lain (bukan pembicara); untuk saya wajib くれました.",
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
      "BENAR: わたしは せんせいに ～を なおして もらいました berarti menerima jasa koreksi dari guru ('karangan saya dikoreksi oleh guru').",
      "SALAH: itu akan memakai あげました, yang berarti saya membantu guru.",
      "SALAH: なおして berarti 'mengoreksi', bukan meminta menulis karangan.",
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
      "SALAH: あげました berarti ははが membuatkan untuk orang lain (bukan pembicara); untuk saya wajib くれました.",
      "SALAH: もらいました menempatkan ibu sebagai penerima.",
      "SALAH: ははに salah karena pemberi harus bertanda が."
    ]
  },
  "b24-38": {
    qa: "Saya (subjek) memperkenalkan teman kepada Kimura, jadi あげました.",
    oe: [
      "SALAH: くれました dipakai bila Kimura yang berbuat untuk saya.",
      "BENAR: わたしは きむらさんに ～て あげました.",
      "SALAH: pada もらいました pemberi harus bertanda に (きむらさんに, bukan が), dan もらいました membalik arah menjadi saya yang menerima.",
      "SALAH: subjeknya jadi Kimura, bukan saya."
    ]
  },
  "b24-39": {
    qa: "Saya menerima penjelasan dari Sato, jadi ～て もらいました.",
    oe: [
      "SALAH: あげました berarti saya yang menjelaskan.",
      "SALAH: pola わたしは ... さとうさんが ... くれました bentrok subjek/topik; dengan topik わたしは pakai さとうさんに ～ もらいました, atau さとうさんが わたしに ～ くれました.",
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
      "BENAR: ともだちに つくって もらいました ('dibuatkan teman') dan じぶんで よういしました ('menyiapkan sendiri')."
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
    qa: "くれます dipakai bila pemberi bukan pembicara DAN penerima pembicara/keluarganya; わたしは ... くれました salah.",
    oe: [
      "BUKAN KUNCI: あにが わたしに くれました benar, kakak memberi kepada saya.",
      "BUKAN KUNCI: せんせいが (pemberi pihak lain) + わたしに (penerima pembicara) + かして くれました sudah benar.",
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
      "SALAH: dengan subjek やまださんが (pihak lain) dan penerima kami, あげました tidak boleh dipakai; wajib くれました.",
      "SALAH: subjek やまださんが + もらいました berarti Yamada yang menerima masakan dari orang lain, bukan membuatkan untuk kami.",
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
      "SALAH: あげます dipakai bila penerimanya bukan pembicara; karena penerimanya わたしに wajib memakai くれます.",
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
      "SALAH: もらいました menjadikan ミラーさんは sebagai penerima dan おとうとに sebagai pemberi (arah pemberian terbalik).",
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
  "b24-57": {
    qa: "Penerima memakai に; bentuk negatif 'tidak kepada siapa pun' memakai だれにも.",
    oe: [
      "SALAH: が menandai subjek, bukan penerima pada あげませんでした.",
      "SALAH: を menandai benda yang diberikan (はなを), bukan penerima.",
      "SALAH: で menandai tempat/alat, bukan penerima.",
      "BENAR: penerima pada あげます memakai に, lalu + も dalam kalimat negatif menjadi だれにも."
    ]
  },
  "b24-58": {
    qa: "おべんとう (nasi bekal) cocok sebagai objek kata kerja つくって あげました ('membuatkan').",
    oe: [
      "SALAH: ひっこし berarti pindahan rumah, bukan benda yang dibuat dengan つくります.",
      "BENAR: おべんとう ('nasi bekal') cocok sebagai hadiah makanan yang dibuatkan untuk ibu.",
      "SALAH: ホームステイ berarti homestay, tidak cocok sebagai objek つくります.",
      "SALAH: いみ berarti arti/makna, bukan sesuatu yang dibuat untuk ibu."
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
      "SALAH: あげました dipakai bila penerimanya orang lain (bukan pembicara); karena penerimanya わたしに wajib くれました.",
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
      "SALAH: subjeknya あねは (pihak lain) dan penerimanya わたしを, sehingga あげました tidak boleh dipakai; wajib くれました.",
      "SALAH: subjek あねは + もらいました menjadikan kakak sebagai penerima, dan わたしを salah partikel (pemberi pada もらいます bertanda に) serta つれて きて berarti membawa datang.",
      "SALAH: subjek あねは + もらいました menjadikan kakak sebagai penerima (dan わたしを tidak cocok sebagai pemberi pada もらいます)."
    ]
  },
  "b24-73": {
    qa: "Sebelum もらって, kata kerja harus bentuk-て: うんてんして.",
    oe: [
      "SALAH: うんてんした adalah bentuk lampau biasa.",
      "SALAH: うんてんする adalah bentuk kamus.",
      "SALAH: うんてん adalah kata benda.",
      "BENAR: うんてんして (bentuk-て) + もらって (bentuk-て penyambung) berarti 'disetirkan mobilnya oleh Sdr. Kimura, lalu pergi ke stasiun'."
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
  "b24-75": {
    qa: "じぶんで berarti 'oleh diri sendiri' (sesuai dengan tidak dibantu siapa pun).",
    oe: [
      "SALAH: ほかに berarti 'selain itu', tidak sesuai konteks mengerjakan tanpa bantuan.",
      "SALAH: ぜんぶで berarti 'semuanya total', dipakai untuk jumlah/harga, bukan 'sendiri'.",
      "BENAR: じぶんで ('sendiri') selaras dengan だれにも てつだって もらいませんでした ('tidak dibantu siapa pun').",
      "SALAH: だれかに berarti 'oleh seseorang', bertentangan dengan kalimat kedua bahwa tidak ada yang membantu."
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
      "SALAH: たなかさんに わたしは ... くれました membalik partikel; pemberi wajib bertanda が (たなかさんが) dan penerima わたしに, karena わたしは tidak bisa menjadi subjek くれます.",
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
      "SALAH: subjeknya ミラーさんが (pihak lain) dan penerimanya わたしに, sehingga あげました tidak boleh dipakai; wajib くれました.",
      "SALAH: ミラーさんに わたしは ... くれました membalik partikel; pemberi wajib ミラーさんが dan penerima わたしに, karena わたしは tidak bisa menjadi subjek くれます.",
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
      "BENAR: やまださんが (subjek pemberi) + くるまで ('dengan mobil') + もって いって くれました ('membawakan untuk saya').",
      "SALAH: subjeknya Yamada, bukan saya.",
      "SALAH: tidak ada kata 'menjual'."
    ]
  },
  "b24-83": {
    qa: "まいしゅう ～て もらっています berarti tiap minggu menerima jasa koreksi dari guru.",
    oe: [
      "SALAH: もらっています menandakan saya penerima, bukan pemberi.",
      "SALAH: tidak ada permintaan menulis ulang.",
      "BENAR: まいしゅう + なおして もらっています berarti rutin setiap minggu karangan saya dikoreksi oleh guru (せんせいに).",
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
      "BENAR: ほかに ('selain itu') + だれが てつだって くれましたか ('siapa yang membantu kami'): 'Selain itu, siapa lagi yang membantu persiapan pesta?'."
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
      "SALAH: わたしは ... くれました dilarang karena わたし tidak bisa menjadi subjek くれます untuk memberi kepada orang lain (ワットさんに); seharusnya もらいました.",
      "SALAH: ワットさんは ... もらいました menempatkan Watt sebagai penerima."
    ]
  },
  "b24-89": {
    qa: "Kalimat benar: さとうさんが わたしに パーティーの じゅんびを てつだって くれました.",
    oe: [
      "BUKAN KUNCI: あげました salah karena guru berbuat baik kepada saya; seharusnya くれました.",
      "BUKAN KUNCI: くれました salah karena subjeknya わたし; seharusnya あげました.",
      "BUKAN KUNCI: ともだちが salah; pada もらいます pemberi bertanda に.",
      "KUNCI: pemberi pihak lain (さとうさんが) + penerima pembicara (わたしに) + てつだって くれました sudah tepat."
    ]
  },
  "b24-90": {
    qa: "くれました salah bila pemberi dan penerima sama-sama orang luar.",
    oe: [
      "BUKAN KUNCI: subjek わたしは memberi kepada おじいさんに memakai ～て あげました sudah benar.",
      "KUNCI: ミラーさんは サントスさんに くれました salah; seharusnya あげました.",
      "BUKAN KUNCI: たなかさんが わたしの いもうとに くれました benar karena いもうと keluarga pembicara.",
      "BUKAN KUNCI: わたしは + かいしゃから (asal organisasi) + もらいました sudah benar."
    ]
  },
  "b24-91": {
    qa: "Bila orang lain berbuat baik kepada saya, tidak boleh memakai あげました.",
    oe: [
      "BUKAN KUNCI: subjek ともだちが + penerima わたしを + おくって くれました sudah benar.",
      "BUKAN KUNCI: わたしは (penerima) + やまださんに (pemberi) + ～て もらいました sudah benar.",
      "KUNCI: ともだちは わたしに あげました salah; seharusnya くれました.",
      "BUKAN KUNCI: あねは じぶんで つくりました benar, tidak ada arah pemberian."
    ]
  },
  "b24-92": {
    qa: "Penerima pada かします ditandai に, jadi やまださんを salah.",
    oe: [
      "KUNCI: やまださんを salah; seharusnya やまださんに かして あげました.",
      "BUKAN KUNCI: わたしは + すずきさんに (pemberi bertanda に) + なおして もらいました sudah benar.",
      "BUKAN KUNCI: きむらさんが (pemberi) + わたしに (penerima bertanda に) + おしえて くれました sudah benar.",
      "BUKAN KUNCI: おばあちゃんは (pemberi) + わたしに (penerima bertanda に) + くれました sudah benar."
    ]
  },
  "b24-93": {
    qa: "～て あげましょうか kepada guru terasa kurang sopan; pakai ～ましょうか.",
    oe: [
      "BUKAN KUNCI: pola V-ましょうか (もちましょうか) sopan dipakai kepada guru tanpa あげる.",
      "BUKAN KUNCI: pola V-ましょうか (よびましょうか) sopan dipakai kepada guru tanpa あげる.",
      "BUKAN KUNCI: pola V-ましょうか (いれましょうか) sopan dipakai kepada guru tanpa あげる.",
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
      "SALAH: あんないします berarti memandu (bukan membantu pindahan), dan あげました berarti memberi sehingga dilarang bila ともだちが menolong pembicara.",
      "SALAH: ひっこしを もらいました tidak gramatikal; menerima bantuan tindakan memakai V-て もらいました (てつだって もらいました), dan subjeknya ともだちが.",
      "BENAR: dengan subjek かいしゃの ともだちが dan jawaban はい, dipakai ぜんぶ てつだって くれました ('membantu semuanya')."
    ]
  },
  "b24-98": {
    qa: "Subjek わたしが dan jawaban 'tidak' diisi じぶんで つくりました.",
    oe: [
      "SALAH: くれました tidak boleh dipakai saat subjeknya わたし dan penerimanya orang lain (ともだちに); untuk 'saya membuatkan teman' harusnya あげました.",
      "BENAR: じぶんで つくりました berarti 'saya membuatnya sendiri'.",
      "SALAH: ともだちに つくって あげました berarti saya membuatkan untuk teman.",
      "SALAH: ははに つくって もらいました berarti ibu yang membuatkan, bukan saya."
    ]
  },
  "b24-99": {
    qa: "おじいちゃんが membawa わたしを ke kuil, jadi つれて いって くれました.",
    oe: [
      "SALAH: subjeknya おじいちゃんが (pihak lain) dan penerimanya わたしを, sehingga あげました tidak boleh dipakai; wajib くれました.",
      "SALAH: つれて きて もらいました arahnya terbalik.",
      "BENAR: subjek おじいちゃんが (pihak lain) + わたしを + つれて いって くれました berarti kakek berbaik hati mengajak saya ke kuil.",
      "SALAH: おくって berarti mengantar pulang (bukan mengajak ke kuil), dan subjek おじいちゃんが kepada わたしを tidak boleh memakai あげました."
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

const targets = data.filter((q) => !isComplete(q));
const missing = targets.filter((q) => !DATA[q.id]);
if (missing.length) {
  errors.push(`soal belum tercakup: ${missing.map((q) => q.id).join(", ")}`);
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
