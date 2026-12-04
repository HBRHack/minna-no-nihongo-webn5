import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const dataDir = join(root, "web", "data", "bank");
const file = join(dataDir, "bab-19.json");

const FURIGANA_PAIR_RE = /([0-9０-９,]*[\u4e00-\u9faf々ヶ]+)\[([\u3040-\u309f\u30a0-\u30ffー]+)\]/g;

function findBareKanji(str) {
  const stripped = String(str || "").replace(FURIGANA_PAIR_RE, "");
  return stripped.match(/[\u4e00-\u9faf々ヶ]+/g);
}

const DATA = {
  // ===== Bentuk -Ta: perubahan bunyi =====
  "b19-05": {
    qa: "Kata kerja Kelompok I berakhiran き (kecuali いきます) berubah menjadi いた pada Bentuk -Ta.",
    oe: [
      "SALAH: きった berasal dari きります (memotong), bukan ききます.",
      "BENAR: ききます berakhiran き, sehingga き → いた menghasilkan きいた.",
      "SALAH: きいだ memakai だ padahal akhiran き berubah menjadi いた tanpa dakuten.",
      "SALAH: ききた salah karena き tidak berubah; Kelompok I tidak menambah た langsung pada stem."
    ]
  },
  "b19-06": {
    qa: "Akhiran み・び・に pada Kelompok I berubah menjadi んだ.",
    oe: [
      "SALAH: あそった・よった memakai った, padahal akhiran び dan み berubah menjadi んだ.",
      "SALAH: あそびた・よみた salah karena menambah た langsung tanpa perubahan bunyi.",
      "BENAR: び dan み berubah menjadi んだ sehingga あそんだ dan よんだ.",
      "SALAH: あそいた・よいた salah karena akhiran び・み tidak berubah menjadi いた."
    ]
  },
  "b19-07": {
    qa: "Akhiran し pada Kelompok I berubah menjadi した.",
    oe: [
      "BENAR: はなします berakhiran し sehingga menjadi はなした.",
      "SALAH: はなった salah karena akhiran し berubah menjadi した, bukan った.",
      "SALAH: はないた salah karena akhiran し tidak berubah menjadi いた.",
      "SALAH: はなしだ salah karena hasilnya した tanpa dakuten."
    ]
  },
  "b19-08": {
    qa: "Akhiran い pada Kelompok I berubah menjadi った.",
    oe: [
      "SALAH: かいた・あいた memakai いた; かいた justru berasal dari かきます.",
      "SALAH: かんだ・あんだ memakai んだ, padahal akhiran い berubah menjadi った.",
      "BENAR: い → った sehingga かいます menjadi かった dan あいます menjadi あった.",
      "SALAH: あった benar tetapi かいた salah; かいます seharusnya かった."
    ]
  },
  "b19-09": {
    qa: "Kata kerja Kelompok II dibentuk dengan membuang ます lalu menambah た.",
    oe: [
      "SALAH: たべった・みった salah karena Kelompok II tidak memakai った.",
      "SALAH: たべんだ・みんだ salah karena Kelompok II tidak memakai んだ.",
      "SALAH: たべいた・みいた salah karena tidak ada perubahan bunyi pada Kelompok II.",
      "BENAR: buang ます dari たべます dan みます lalu tambah た menjadi たべた dan みた."
    ]
  },
  "b19-10": {
    qa: "Kelompok III: きます menjadi きた dan します menjadi した.",
    oe: [
      "SALAH: こた salah karena きます tidak berubah menjadi こた.",
      "BENAR: きます → きた dan そうじします → そうじした.",
      "SALAH: きった・そうじしった salah karena Kelompok III tidak memakai った.",
      "SALAH: そうじさた salah karena します berubah menjadi した, bukan さた."
    ]
  },
  "b19-11": {
    qa: "Akhiran ぎ berubah menjadi いだ dengan dakuten yang dipertahankan.",
    oe: [
      "BENAR: ぬぎます berakhiran ぎ sehingga menjadi ぬいだ.",
      "SALAH: ぬいた salah karena ぎ mempertahankan dakuten menjadi いだ, bukan いた.",
      "SALAH: ぬんだ salah karena ぎ bukan termasuk kelompok み・び・に.",
      "SALAH: ぬぎた salah karena menambah た langsung tanpa perubahan bunyi."
    ]
  },
  "b19-12": {
    qa: "Akhiran り pada Kelompok I berubah menjadi った.",
    oe: [
      "SALAH: とまりた salah karena り tidak berubah menjadi りた.",
      "SALAH: とまんだ salah karena り tidak berubah menjadi んだ.",
      "BENAR: とまります berakhiran り sehingga menjadi とまった.",
      "SALAH: とまた salah karena り harus berubah menjadi った."
    ]
  },
  "b19-13": {
    qa: "Akhiran き berubah menjadi いた, sehingga かきます menjadi かいた, bukan かった.",
    oe: [
      "BUKAN KUNCI: まちます berakhiran ち → まった, jadi pasangan ini benar.",
      "BUKAN KUNCI: のります berakhiran り → のった, jadi pasangan ini benar.",
      "BUKAN KUNCI: せんたくします termasuk Kelompok III → せんたくした, jadi benar.",
      "KUNCI: かきます berakhiran き → かいた; かった justru berasal dari かいます (membeli)."
    ]
  },
  "b19-14": {
    qa: "おります termasuk Kelompok II meski berakhiran -i, jadi cukup buang ます dan tambah た.",
    oe: [
      "SALAH: おった salah karena memperlakukan おります sebagai Kelompok I berakhiran り.",
      "BENAR: おります adalah Kelompok II sehingga menjadi おりた.",
      "SALAH: おりった salah karena menambah った pada stem Kelompok II.",
      "SALAH: おりんだ salah karena Kelompok II tidak memakai んだ."
    ]
  },

  // ===== Pengalaman ～たことがあります =====
  "b19-15": {
    qa: "Pola pengalaman memakai kata kerja Bentuk -Ta sebelum ことが あります.",
    oe: [
      "BENAR: のぼった adalah Bentuk -Ta dari のぼります, sesuai pola のぼった ことが あります.",
      "SALAH: のぼる adalah bentuk kamus, sehingga tidak membentuk pola pengalaman ～た ことが あります.",
      "SALAH: のぼって adalah Bentuk -て, bukan Bentuk -Ta untuk pola ことが あります.",
      "SALAH: のぼりた bukan bentuk sah; たい tidak disisipkan ke bentuk ます seperti itu."
    ]
  },
  "b19-16": {
    qa: "Pengalaman 'pernah melakukan' memakai kata benda こと: V-た ことが あります.",
    oe: [
      "SALAH: もの berarti 'benda' dan tidak membentuk pola pengalaman.",
      "SALAH: とき berarti 'saat' dan tidak dipakai dalam pola ～た ことが あります.",
      "BENAR: こと melengkapi pola のった ことが あります.",
      "SALAH: ひと berarti 'orang' dan tidak sesuai pola pengalaman."
    ]
  },
  "b19-17": {
    qa: "いちども menuntut kalimat negatif, jadi penutupnya ありません.",
    oe: [
      "SALAH: あります positif, bertentangan dengan いちども.",
      "SALAH: ありました positif lampau, juga bertentangan dengan いちども.",
      "SALAH: います dipakai untuk makhluk hidup, bukan untuk pola ことが あります.",
      "BENAR: いちども ... みた ことが ありません berarti 'sekali pun belum pernah menonton'."
    ]
  },
  "b19-18": {
    qa: "Waktu spesifik seperti きょねんの 8がつに menuntut bentuk lampau biasa V-ました, bukan pola pengalaman.",
    oe: [
      "SALAH: いった ことが あります menyatakan pengalaman umum, tidak cocok dengan waktu spesifik.",
      "BENAR: いきました sesuai keterangan waktu spesifik きょねんの 8がつに.",
      "SALAH: いく ことが あります non-lampau dan bukan pola pengalaman yang dimaksud.",
      "SALAH: いったり します menyatakan contoh kegiatan, bukan kejadian lampau tertentu."
    ]
  },
  "b19-19": {
    qa: "Kata kerja とまります menandai tempat menginap dengan partikel に.",
    oe: [
      "BENAR: りょかんに とまった menandai tempat menginap dengan に.",
      "SALAH: を menandai objek, bukan tempat menginap.",
      "SALAH: から berarti 'dari' dan tidak menandai tempat menginap.",
      "SALAH: へ menandai arah pergerakan, sedangkan とまります memakai に."
    ]
  },
  "b19-20": {
    qa: "なんかいも berarti 'berkali-kali' dan cocok untuk jawaban positif.",
    oe: [
      "SALAH: いちども hanya dipakai dengan bentuk negatif.",
      "SALAH: だんだん berarti 'lama-kelamaan', bukan keterangan frekuensi.",
      "BENAR: なんかいも berarti 'berkali-kali', sesuai 'Ya, pernah berkali-kali'.",
      "SALAH: もうすぐ berarti 'sebentar lagi', bukan keterangan frekuensi."
    ]
  },
  "b19-21": {
    qa: "Jawaban singkat ことが ありますか adalah はい、あります atau いいえ、ありません.",
    oe: [
      "SALAH: みません menjawab kata kerja みます, bukan pola ことが あります.",
      "BENAR: いいえ、ありません adalah jawaban singkat baku untuk ことが ありますか.",
      "SALAH: みませんでした tidak dipakai sebagai jawaban singkat pola pengalaman.",
      "SALAH: いません berarti 'tidak ada (orang)', bukan jawaban pola pengalaman."
    ]
  },
  "b19-22": {
    qa: "のみます berakhiran み sehingga Bentuk -Ta-nya のんだ, lalu diikuti ことが あります.",
    oe: [
      "SALAH: のった berasal dari のります (naik), bukan のみます.",
      "SALAH: のむ adalah bentuk kamus, bukan Bentuk -Ta untuk pola pengalaman.",
      "SALAH: のんで adalah Bentuk -て, bukan Bentuk -Ta sebelum こと.",
      "BENAR: のんだ ことが あります benar: み → んだ pada のみます."
    ]
  },

  // ===== ～たり～たりします =====
  "b19-23": {
    qa: "Pola ～たり～たり memakai Bentuk -Ta ditambah り: そうじします → そうじしたり.",
    oe: [
      "BENAR: そうじした + り = そうじしたり, sejajar dengan よんだり.",
      "SALAH: そうじして adalah Bentuk -て dan tidak memakai り.",
      "SALAH: そうじした tanpa り tidak membentuk pola ～たり.",
      "SALAH: そうじするり salah karena り ditempel pada bentuk kamus."
    ]
  },
  "b19-24": {
    qa: "ききます berakhiran き sehingga menjadi きいた, lalu ditambah り menjadi きいたり.",
    oe: [
      "SALAH: きったり berasal dari きります (memotong), bukan ききます.",
      "BENAR: きいた + り = きいたり sesuai pola ～たり.",
      "SALAH: ききたり salah karena き tidak berubah sebelum り.",
      "SALAH: きいてり salah karena memakai bentuk て + り."
    ]
  },
  "b19-25": {
    qa: "Tense pola ～たり～たり ditentukan kata penutup します; karena きのう, dipakai しました.",
    oe: [
      "SALAH: します non-lampau dan bertentangan dengan きのう.",
      "SALAH: あります tidak dipakai sebagai penutup pola ～たり.",
      "BENAR: しました lampau sesuai きのう dan menutup pola ～たり～たり.",
      "SALAH: でした tidak bisa menutup kata kerja ～たり."
    ]
  },
  "b19-26": {
    qa: "Keinginan pada pola ～たり～たり diungkapkan dengan mengganti penutup menjadi したいです.",
    oe: [
      "SALAH: した ことが あります menyatakan pengalaman, bukan keinginan.",
      "BENAR: したいです menyatakan 'ingin melakukan' kegiatan-kegiatan tersebut.",
      "SALAH: しています menyatakan sedang atau kebiasaan, bukan keinginan.",
      "SALAH: しませんでした negatif lampau dan bertentangan dengan makna 'ingin'."
    ]
  },
  "b19-27": {
    qa: "うたいます berakhiran い sehingga Bentuk -Ta-nya うたった, lalu ditambah り.",
    oe: [
      "BENAR: うたった + り = うたったり, sejajar dengan のんだり.",
      "SALAH: うたいたり salah karena akhiran い berubah menjadi った, bukan いた.",
      "SALAH: うたんだり salah karena い bukan termasuk kelompok み・び・に.",
      "SALAH: うたって adalah Bentuk -て tanpa り."
    ]
  },
  "b19-28": {
    qa: "V-て menyambung aksi berurutan, sedangkan V-たり menyebut contoh kegiatan yang tidak berurutan.",
    oe: [
      "SALAH: Keduanya bukan pembeda lampau vs masa depan; tense ditentukan kata penutup.",
      "SALAH: Pembagian ini tidak benar karena kedua pola berlaku untuk semua kelompok kata kerja.",
      "BENAR: V-て menunjukkan urutan kronologis, sedangkan V-たり menyebut contoh kegiatan acak.",
      "SALAH: Tidak ada makna 'tidak pernah' atau 'selalu' pada kedua pola itu."
    ]
  },
  "b19-29": {
    qa: "Kalimat ～たり～たり yang benar memakai Bentuk -Ta + り dan ditutup します atau しました.",
    oe: [
      "BUKAN KUNCI: Kalimat ini tidak punya penutup しました sehingga menggantung.",
      "KUNCI: のんだり dan うたったり benar serta ditutup しました.",
      "BUKAN KUNCI: よんでり dan かいものしたり salah karena mencampur bentuk て + り.",
      "BUKAN KUNCI: せんたくしてり dan そうじしてり salah karena memakai てり."
    ]
  },
  "b19-30": {
    qa: "たべます → たべたり dan のみます → のんだり, ditutup しました karena きのう.",
    oe: [
      "SALAH: します non-lampau dan tidak cocok dengan きのう.",
      "SALAH: たべてり dan のんでり salah karena memakai bentuk て + り.",
      "SALAH: のったり berasal dari のります (naik), bukan のみます.",
      "BENAR: たべたり、のんだり しました benar dan sesuai kala lampau."
    ]
  },

  // ===== なります =====
  "b19-31": {
    qa: "Kata sifat-い membuang い lalu menambah く sebelum なります.",
    oe: [
      "BENAR: あたたかい → あたたかく, lalu diikuti なります.",
      "SALAH: あたたかに memakai に yang khusus untuk kata sifat-な dan kata benda.",
      "SALAH: あたたかい masih utuh dan belum diubah sebelum なります.",
      "SALAH: あたたかいに mencampur bentuk い dengan に."
    ]
  },
  "b19-32": {
    qa: "さむい adalah kata sifat-い, jadi bentuknya さむく なります.",
    oe: [
      "SALAH: さむい belum diubah dan tidak bisa langsung diikuti なります.",
      "SALAH: さむいに mencampur い dengan に yang bukan untuk kata sifat-い.",
      "SALAH: さむに salah karena membuang い tanpa menambah く.",
      "BENAR: さむく mengganti い → く pada kata sifat-い sebelum なります."
    ]
  },
  "b19-33": {
    qa: "Kata sifat いい berakar pada よい, sehingga bentuk く-nya adalah よく.",
    oe: [
      "SALAH: いく bukan bentuk sah dari いい.",
      "SALAH: いに memakai に yang tidak dipakai kata sifat-い.",
      "BENAR: よく なりました berasal dari akar よい pada いい.",
      "SALAH: いいく salah karena いい tidak dikonjugasi dengan menambah く langsung."
    ]
  },
  "b19-34": {
    qa: "きれい adalah kata sifat-な, jadi sebelum なります ditambah に.",
    oe: [
      "SALAH: きれいく salah karena きれい bukan kata sifat-い.",
      "SALAH: きれく salah karena membuang い dari kata sifat-な.",
      "SALAH: きれいな memakai な yang tidak dipakai sebelum なります.",
      "BENAR: きれいに なりました benar untuk kata sifat-な."
    ]
  },
  "b19-35": {
    qa: "じょうず adalah kata sifat-な, sehingga memakai に sebelum なりました.",
    oe: [
      "BENAR: じょうずに なりました berarti 'menjadi mahir'.",
      "SALAH: じょうずく salah karena く hanya untuk kata sifat-い.",
      "SALAH: じょうずな memakai な yang tidak dipakai sebelum なります.",
      "SALAH: じょうずで memakai で untuk menyambung, bukan sebelum なります."
    ]
  },
  "b19-36": {
    qa: "Kata benda seperti 25さい memakai partikel に sebelum なります.",
    oe: [
      "SALAH: く hanya dipakai untuk kata sifat-い.",
      "BENAR: 25さいに なります menandai usia yang dicapai dengan に.",
      "SALAH: が menandai subjek, bukan penghubung ke なります.",
      "SALAH: を menandai objek dan tidak dipakai sebelum なります."
    ]
  },
  "b19-37": {
    qa: "ねむい adalah kata sifat-い, jadi bentuknya ねむく なりました.",
    oe: [
      "SALAH: ねむい belum diubah sebelum なりました.",
      "SALAH: ねむに salah karena membuang い tanpa menambah く.",
      "BENAR: ねむく mengganti い → く pada kata sifat-い sebelum なりました.",
      "SALAH: ねむいに mencampur bentuk い dengan に."
    ]
  },
  "b19-38": {
    qa: "Kata sifat-い memakai ～く なります, bukan ～いに なります.",
    oe: [
      "BUKAN KUNCI: つよい → つよく なりました, jadi benar.",
      "BUKAN KUNCI: げんき adalah kata sifat-な → げんきに なりました, jadi benar.",
      "BUKAN KUNCI: よる adalah kata benda → よるに なります, jadi benar.",
      "KUNCI: さむい adalah kata sifat-い, seharusnya さむく なりました, bukan さむいに."
    ]
  },
  "b19-40": {
    qa: "よわい adalah kata sifat-い, sehingga menjadi よわく sebelum なりました.",
    oe: [
      "SALAH: よわいに mencampur bentuk い dengan に.",
      "BENAR: よわく なりました mengganti い → く pada kata sifat-い sebelum なりました.",
      "SALAH: よわい なりました salah karena い tidak diubah menjadi く.",
      "SALAH: よわな なりました salah karena な bukan bentuk sambung kata sifat-い."
    ]
  },

  // ===== Ungkapan =====
  "b19-41": {
    qa: "ちょうしが いい berarti kondisi badan atau mesin sedang baik.",
    oe: [
      "SALAH: Makna harga murah tidak terkandung dalam ちょうし.",
      "SALAH: Cuaca cerah diungkapkan dengan てんきが いい, bukan ちょうし.",
      "BENAR: ちょうしが いい menyatakan kondisi kesehatan atau performa sedang baik.",
      "SALAH: Latihan berat tidak berhubungan dengan ちょうし."
    ]
  },
  "b19-42": {
    qa: "おかげさまで dipakai untuk berterima kasih atas doa atau bantuan yang membuat keadaan membaik.",
    oe: [
      "SALAH: おだいじに berarti 'semoga lekas sembuh', bukan ucapan syukur.",
      "SALAH: じつは berarti 'sebenarnya', bukan ungkapan terima kasih.",
      "SALAH: かんぱい adalah ajakan bersulang.",
      "BENAR: おかげさまで berarti 'berkat bantuan atau doa Anda', sesuai konteks."
    ]
  },
  "b19-45": {
    qa: "もうすぐ berarti 'sebentar lagi' dan cocok dengan なつやすみに なります.",
    oe: [
      "SALAH: だんだん berarti 'lama-kelamaan', bukan 'sebentar lagi'.",
      "SALAH: いちども hanya dipakai dengan bentuk negatif.",
      "BENAR: もうすぐ なつやすみに なります berarti 'sebentar lagi liburan musim panas'.",
      "SALAH: なかなか berarti 'sulit atau tidak kunjung', tidak cocok di sini."
    ]
  },
  "b19-46": {
    qa: "だんだん berarti 'lama-kelamaan' dan sering dipasangkan dengan ～く／に なります.",
    oe: [
      "SALAH: いちど berarti 'sekali', bukan proses bertahap.",
      "SALAH: じつは berarti 'sebenarnya', bukan keterangan proses.",
      "SALAH: ぜひ berarti 'mohon' atau 'tentu saja', bukan keterangan proses.",
      "BENAR: だんだん あたたかく なります berarti 'lama-kelamaan menjadi hangat'."
    ]
  },
  "b19-47": {
    qa: "かんぱい adalah ucapan bersulang saat mengangkat gelas bersama.",
    oe: [
      "BENAR: かんぱい！ berarti 'bersulang!' dan sesuai saat mengangkat gelas.",
      "SALAH: おだいじに dipakai untuk mendoakan orang sakit.",
      "SALAH: おかげさまで adalah ucapan terima kasih, bukan bersulang.",
      "SALAH: どうしましたか berarti 'ada apa?', bukan ucapan bersulang."
    ]
  },
  "b19-48": {
    qa: "Pada pola ～たり～たり しました, kata kerja kedua juga memakai Bentuk -Ta + り.",
    oe: [
      "SALAH: せんたくして adalah Bentuk -て tanpa り.",
      "BENAR: せんたくした + り = せんたくしたり, sejajar dengan そうじしたり.",
      "SALAH: せんたくした tanpa り tidak membentuk pola ～たり.",
      "SALAH: せんたくしない adalah bentuk negatif, bukan bentuk ～たり."
    ]
  },
  "b19-49": {
    qa: "たべます termasuk Kelompok II, sehingga たべた + り = たべたり.",
    oe: [
      "SALAH: たべて adalah Bentuk -て tanpa り.",
      "SALAH: たべるり salah karena り ditempel pada bentuk kamus.",
      "BENAR: たべたり しています benar dan sejajar dengan れんしゅうしたり.",
      "SALAH: たべった salah karena Kelompok II tidak memakai った."
    ]
  },

  // ===== Bentuk -Ta lanjutan =====
  "b19-51": {
    qa: "Akhiran ち dan り pada Kelompok I berubah menjadi った.",
    oe: [
      "BENAR: もちます → もった dan つくります → つくった.",
      "SALAH: もちた・つくりた salah karena menambah た langsung tanpa perubahan bunyi.",
      "SALAH: もんだ・つくんだ salah karena ち・り tidak berubah menjadi んだ.",
      "SALAH: もった benar tetapi つくりた salah; つくります seharusnya つくった."
    ]
  },
  "b19-52": {
    qa: "Akhiran み pada Kelompok I berubah menjadi んだ.",
    oe: [
      "SALAH: やすった・すった memakai った, padahal akhiran み berubah menjadi んだ.",
      "BENAR: み → んだ sehingga やすんだ dan すんだ.",
      "SALAH: やすみた・すみた salah karena menambah た langsung.",
      "SALAH: やすいた・すいだ salah karena み tidak berubah menjadi いた."
    ]
  },
  "b19-53": {
    qa: "Akhiran き berubah menjadi いた, sedangkan ぎ berubah menjadi いだ dengan dakuten.",
    oe: [
      "SALAH: いそいた menghilangkan dakuten; ぎ seharusnya menjadi いだ.",
      "SALAH: はたらった memakai った, padahal akhiran き berubah menjadi いた.",
      "BENAR: はたらきます → はたらいた dan いそぎます → いそいだ.",
      "SALAH: はたらきだ・いそぎだ salah karena akhiran tidak diubah."
    ]
  },
  "b19-54": {
    qa: "Akhiran し pada Kelompok I berubah menjadi した.",
    oe: [
      "SALAH: だった・かった memakai った, padahal akhiran し berubah menjadi した.",
      "SALAH: だいた・かいた memakai いた, bukan した.",
      "SALAH: だしだ・かしだ salah karena menambah だ.",
      "BENAR: し → した sehingga だした dan かした."
    ]
  },
  "b19-55": {
    qa: "Akhiran い pada Kelompok I berubah menjadi った.",
    oe: [
      "BENAR: あらいます → あらった dan もらいます → もらった.",
      "SALAH: あらいた・もらいた memakai いた, padahal akhiran い berubah menjadi った.",
      "SALAH: あらんだ・もらんだ memakai んだ, bukan った.",
      "SALAH: もらった benar tetapi あらいた salah; あらいます seharusnya あらった."
    ]
  },
  "b19-56": {
    qa: "Akhiran ち dan り pada Kelompok I berubah menjadi った.",
    oe: [
      "SALAH: たちた・すわりた salah karena menambah た langsung.",
      "BENAR: たちます → たった dan すわります → すわった.",
      "SALAH: たんだ・すわんだ salah karena ち・り tidak berubah menjadi んだ.",
      "SALAH: たいた・すわいた salah karena ち・り tidak berubah menjadi いた."
    ]
  },
  "b19-57": {
    qa: "Kata kerja Kelompok II dibentuk dengan membuang ます lalu menambah た.",
    oe: [
      "SALAH: おぼえった・わすれった salah karena Kelompok II tidak memakai った.",
      "SALAH: おぼえんだ・わすれんだ salah karena Kelompok II tidak memakai んだ.",
      "BENAR: buang ます dari おぼえます dan わすれます lalu tambah た.",
      "SALAH: おぼいた・わすいた salah karena vokal stem ikut berubah."
    ]
  },
  "b19-58": {
    qa: "あびます dan かります termasuk Kelompok II meski berakhiran -i, jadi cukup ます → た.",
    oe: [
      "SALAH: あんだ・かった salah karena memperlakukannya sebagai Kelompok I.",
      "SALAH: あびった・かりった salah karena Kelompok II tidak memakai った.",
      "SALAH: あぶた・かるた salah karena mengubah vokal stem.",
      "BENAR: あびます → あびた dan かります → かりた."
    ]
  },
  "b19-59": {
    qa: "します menjadi した dan きます menjadi きた pada Kelompok III.",
    oe: [
      "BENAR: れんしゅうします → れんしゅうした dan もって きます → もって きた.",
      "SALAH: もって こた salah karena きます berubah menjadi きた.",
      "SALAH: れんしゅうしった・きった salah karena Kelompok III tidak memakai った.",
      "SALAH: れんしゅうすた salah karena します berubah menjadi した."
    ]
  },
  "b19-60": {
    qa: "Bentuk -Ta いた berasal dari akhiran き, sedangkan いだ berasal dari akhiran ぎ.",
    oe: [
      "SALAH: いそきます berakhiran き, padahal いそいだ berasal dari いそぎます.",
      "BENAR: ひいた berasal dari ひきます (き) dan いそいだ dari いそぎます (ぎ).",
      "SALAH: ひります tidak menghasilkan ひいた; akhiran り berubah menjadi った.",
      "SALAH: ひいます bukan bentuk sah dari ひきます."
    ]
  },
  "b19-61": {
    qa: "かえります berakhiran り sebagai Kelompok I, sehingga Bentuk -Ta-nya かえった.",
    oe: [
      "BUKAN KUNCI: すてます adalah Kelompok II → すてた, jadi benar.",
      "BUKAN KUNCI: せんたくします adalah Kelompok III → せんたくした, jadi benar.",
      "KUNCI: かえります → かえりた salah; seharusnya かえった.",
      "BUKAN KUNCI: おします berakhiran し → おした, jadi benar."
    ]
  },
  "b19-62": {
    qa: "あります (Kelompok I, り → った) menjadi あった, sedangkan います (Kelompok II) menjadi いた.",
    oe: [
      "SALAH: ありた・いた salah karena あります tidak berubah menjadi ありた.",
      "SALAH: あった benar tetapi いった berasal dari いきます, bukan います.",
      "SALAH: あんだ・いんだ salah karena tidak sesuai aturan kelompoknya.",
      "BENAR: あります → あった dan います → いた."
    ]
  },

  // ===== Pengalaman lanjutan =====
  "b19-63": {
    qa: "Pola pengalaman memakai Bentuk -Ta sebelum ことが あります.",
    oe: [
      "BENAR: のぼった ことが あります benar: のぼります → のぼった.",
      "SALAH: のぼって adalah Bentuk -て, bukan Bentuk -Ta untuk pola pengalaman.",
      "SALAH: のぼる adalah bentuk kamus dan tidak membentuk pola ～た ことが あります.",
      "SALAH: のぼりた bukan bentuk sah; たい tidak disisipkan seperti itu."
    ]
  },
  "b19-64": {
    qa: "Untuk 'pernah sekali' pada kalimat positif dipakai いちど tanpa も.",
    oe: [
      "SALAH: いちども hanya dipakai bersama bentuk negatif.",
      "BENAR: いちど あります berarti 'pernah satu kali'.",
      "SALAH: だんだん berarti 'lama-kelamaan', bukan keterangan frekuensi.",
      "SALAH: もうすぐ berarti 'sebentar lagi'."
    ]
  },
  "b19-65": {
    qa: "Pada pola pengalaman negatif, kata kerja tetap Bentuk -Ta dan negatifnya ada di ありません.",
    oe: [
      "SALAH: する adalah bentuk kamus dan tidak membentuk pola ～た ことが ありません.",
      "SALAH: して adalah Bentuk -て, bukan Bentuk -Ta.",
      "BENAR: した ことが ありません benar; negatif diletakkan pada ありません.",
      "SALAH: しない sudah negatif sehingga ことが ありません menjadi berlebihan."
    ]
  },
  "b19-66": {
    qa: "Kalimat pengalaman yang benar memakai V-た ことが あります tanpa titik waktu spesifik.",
    oe: [
      "BUKAN KUNCI: いちど tanpa も dipakai pada kalimat negatif, jadi kalimat ini salah.",
      "BUKAN KUNCI: いく adalah bentuk kamus; pola pengalaman memerlukan いった.",
      "BUKAN KUNCI: きょねん adalah waktu spesifik, sehingga lebih tepat いきました.",
      "KUNCI: やすんだ ことが あります benar: Bentuk -Ta + ことが あります."
    ]
  },
  "b19-67": {
    qa: "V-た ことが あります menyatakan pengalaman, sedangkan V-る ことが できます menyatakan kemampuan.",
    oe: [
      "BENAR: のった ことが あります = pernah menunggangi; のる ことが できます = bisa menunggangi.",
      "SALAH: Keduanya tidak berarti 'sering' atau 'tidak pernah'.",
      "SALAH: Tidak ada makna 'ingin' pada kedua pola itu.",
      "SALAH: Keduanya tidak berkaitan dengan 'belum bisa' atau 'lupa'."
    ]
  },
  "b19-68": {
    qa: "みます adalah Kelompok II, sehingga Bentuk -Ta-nya みた dan diikuti ことが ありますか.",
    oe: [
      "SALAH: みる adalah bentuk kamus, bukan Bentuk -Ta untuk pola pengalaman.",
      "BENAR: みた ことが ありますか benar untuk menanyakan pengalaman.",
      "SALAH: みて adalah Bentuk -て, bukan Bentuk -Ta.",
      "SALAH: みった salah karena Kelompok II tidak memakai った."
    ]
  },
  "b19-69": {
    qa: "いちども menuntut bentuk negatif ありません, sedangkan kata kerjanya tetap した.",
    oe: [
      "SALAH: いちど tanpa も tidak menyatakan 'sama sekali tidak pernah'.",
      "SALAH: します adalah bentuk sopan non-lampau, bukan Bentuk -Ta.",
      "BENAR: いちども ... した ことが ありません benar dan lengkap.",
      "SALAH: なんかいも berarti 'berkali-kali', bukan 'sama sekali tidak pernah'."
    ]
  },
  "b19-70": {
    qa: "Pertanyaan ～た ことが ありますか dijawab singkat dengan はい、あります.",
    oe: [
      "SALAH: いきます menjawab pertanyaan tentang tindakan, bukan pola pengalaman.",
      "SALAH: いきました tidak dipakai sebagai jawaban singkat pola ことが ありますか.",
      "SALAH: いません berarti 'tidak ada (orang)'.",
      "BENAR: はい、あります berarti 'ya, pernah'."
    ]
  },

  // ===== たり lanjutan =====
  "b19-71": {
    qa: "Karena きょねんの なつやすみ lampau, penutup pola ～たり～たり memakai しました.",
    oe: [
      "BENAR: しました lampau dan menutup pola ～たり～たり.",
      "SALAH: します non-lampau dan bertentangan dengan きょねん.",
      "SALAH: ありました tidak dipakai sebagai penutup kata kerja ～たり.",
      "SALAH: います tidak menutup pola ～たり untuk kegiatan."
    ]
  },
  "b19-72": {
    qa: "Kebiasaan rutin seperti まいしゅう memakai penutup non-lampau します.",
    oe: [
      "SALAH: しました lampau dan tidak cocok dengan kebiasaan まいしゅう.",
      "BENAR: します menandai kebiasaan rutin setiap hari Minggu.",
      "SALAH: ありました tidak dipakai sebagai penutup kata kerja ～たり.",
      "SALAH: います tidak menutup pola ～たり untuk kegiatan."
    ]
  },
  "b19-73": {
    qa: "Setiap kata kerja contoh dalam pola ～たり～たり memakai Bentuk -Ta + り.",
    oe: [
      "SALAH: して・して memakai Bentuk -て tanpa り.",
      "SALAH: した・した tidak memakai り sehingga pola tidak terbentuk.",
      "BENAR: したり・したり benar dan ditutup しました.",
      "SALAH: する・する adalah bentuk kamus, bukan bentuk ～たり."
    ]
  },
  "b19-74": {
    qa: "きます menjadi きた lalu ditambah り; いったり きたり berarti bolak-balik.",
    oe: [
      "SALAH: くるり salah karena り ditempel pada bentuk kamus.",
      "SALAH: こたり salah karena きます berubah menjadi きた.",
      "SALAH: きて adalah Bentuk -て tanpa り.",
      "BENAR: きたり benar: きます → きた + り."
    ]
  },
  "b19-75": {
    qa: "かきます berakhiran き sehingga menjadi かいた, lalu ditambah り.",
    oe: [
      "BENAR: かいた + り = かいたり sesuai pola ～たり.",
      "SALAH: かったり berasal dari かいます (membeli), bukan かきます.",
      "SALAH: かきたり salah karena き tidak berubah sebelum り.",
      "SALAH: かいてり salah karena memakai bentuk て + り."
    ]
  },
  "b19-76": {
    qa: "あいます berakhiran い sehingga menjadi あった, lalu ditambah り.",
    oe: [
      "SALAH: あいたり memakai いた, padahal akhiran い berubah menjadi った.",
      "BENAR: あったり benar karena pola ～たり memakai Bentuk -Ta (あった) + り.",
      "SALAH: あんだり salah karena akhiran い tidak berubah menjadi んだ.",
      "SALAH: あうり salah karena り ditempel pada bentuk kamus."
    ]
  },
  "b19-77": {
    qa: "つくります berakhiran り sehingga menjadi つくった, lalu ditambah り.",
    oe: [
      "SALAH: つくりたり salah karena り tidak berubah menjadi りた.",
      "SALAH: つくって adalah Bentuk -て tanpa り.",
      "BENAR: つくったり benar karena pola ～たり memakai Bentuk -Ta (つくった) + り.",
      "SALAH: つくるり salah karena り ditempel pada bentuk kamus."
    ]
  },
  "b19-78": {
    qa: "Bentuk ～たり dibuat dari Bentuk -Ta + り, bukan dari ～ました + り.",
    oe: [
      "BUKAN KUNCI: よんだり dan かいものしたり benar.",
      "BUKAN KUNCI: のんだり dan みたり benar.",
      "BUKAN KUNCI: りょこうしたり dan きいたり benar.",
      "KUNCI: さんぽしましたり dan はなしましたり salah; seharusnya さんぽしたり、はなしたり."
    ]
  },
  "b19-79": {
    qa: "とまります → とまったり dan さんぽします → さんぽしたり, ditutup しました karena せんしゅう.",
    oe: [
      "BENAR: とまったり、さんぽしたり しました benar dan lampau.",
      "SALAH: します non-lampau dan tidak cocok dengan せんしゅう.",
      "SALAH: とまりたり salah karena り tidak berubah; seharusnya とまったり.",
      "SALAH: とまって adalah Bentuk -て dan tidak sejajar dengan さんぽしたり."
    ]
  },
  "b19-80": {
    qa: "Karena pertanyaannya lampau dan diawali あったり, lanjutannya ～たり dan ditutup しました.",
    oe: [
      "SALAH: いってり salah karena memakai bentuk て + り.",
      "BENAR: いったり しました sejajar dengan あったり dan sesuai kala lampau.",
      "SALAH: いったり します non-lampau dan tidak cocok dengan しましたか.",
      "SALAH: いった ことが あります menyatakan pengalaman, bukan rangkaian kegiatan."
    ]
  },

  // ===== なります lanjutan =====
  "b19-81": {
    qa: "おおきい adalah kata sifat-い, jadi bentuknya おおきく なりました.",
    oe: [
      "SALAH: おおきい belum diubah sebelum なります.",
      "SALAH: おおきいに mencampur bentuk い dengan に.",
      "BENAR: おおきく mengganti い → く pada kata sifat-い sebelum なりました.",
      "SALAH: おおきに salah karena membuang い tanpa menambah く."
    ]
  },
  "b19-82": {
    qa: "あかるい adalah kata sifat-い, sehingga menjadi あかるく sebelum なりました.",
    oe: [
      "SALAH: あかるいに mencampur bentuk い dengan に.",
      "SALAH: あかるい belum diubah sebelum なります.",
      "SALAH: あかるな salah karena な khusus untuk kata sifat-な.",
      "BENAR: あかるく mengganti い → く pada kata sifat-い sebelum なりました."
    ]
  },
  "b19-83": {
    qa: "みじかい adalah kata sifat-い, jadi bentuknya みじかく なります.",
    oe: [
      "BENAR: みじかく mengganti い → く pada kata sifat-い sebelum なります.",
      "SALAH: みじかに memakai に yang bukan untuk kata sifat-い.",
      "SALAH: みじかいに mencampur bentuk い dengan に.",
      "SALAH: みじかい belum diubah sebelum なります."
    ]
  },
  "b19-84": {
    qa: "しずか adalah kata sifat-な, sehingga memakai に sebelum なりました.",
    oe: [
      "SALAH: しずかく salah karena く hanya untuk kata sifat-い.",
      "BENAR: しずかに なりました benar untuk kata sifat-な.",
      "SALAH: しずかな memakai な yang tidak dipakai sebelum なります.",
      "SALAH: しずかで memakai で untuk menyambung, bukan sebelum なります."
    ]
  },
  "b19-85": {
    qa: "げんき adalah kata sifat-な, jadi bentuknya げんきに なりました.",
    oe: [
      "SALAH: げんきく salah karena く hanya untuk kata sifat-い.",
      "SALAH: げんきな memakai な yang tidak dipakai sebelum なります.",
      "BENAR: げんきに なりました berarti 'menjadi sehat'.",
      "SALAH: げんき tanpa partikel tidak bisa langsung diikuti なりました."
    ]
  },
  "b19-86": {
    qa: "Kata benda seperti いしゃ memakai partikel に sebelum なります.",
    oe: [
      "SALAH: いしゃく salah karena く hanya untuk kata sifat-い.",
      "SALAH: いしゃの memakai の yang tidak dipakai sebelum なります.",
      "SALAH: いしゃが menandai subjek, bukan penghubung ke なります.",
      "BENAR: いしゃに なります berarti 'menjadi dokter'."
    ]
  },
  "b19-87": {
    qa: "Waktu seperti 7じ memakai partikel に sebelum なります.",
    oe: [
      "BENAR: 7じに なります berarti 'menjadi pukul 7'.",
      "SALAH: く hanya dipakai untuk kata sifat-い.",
      "SALAH: を menandai objek dan tidak dipakai sebelum なります.",
      "SALAH: で menandai tempat atau cara, bukan perubahan waktu."
    ]
  },
  "b19-88": {
    qa: "わるい adalah kata sifat-い, jadi bentuknya わるく なりました.",
    oe: [
      "SALAH: わるいに mencampur bentuk い dengan に.",
      "BENAR: わるく mengganti い → く pada kata sifat-い sebelum なりました.",
      "SALAH: わるな salah karena な khusus untuk kata sifat-な.",
      "SALAH: わるい belum diubah sebelum なりました."
    ]
  },
  "b19-89": {
    qa: "Kata sifat-い memakai ～く なります tanpa に.",
    oe: [
      "BUKAN KUNCI: じょうず adalah kata sifat-な → じょうずに なりました, jadi tepat.",
      "BUKAN KUNCI: 18さい adalah kata benda → 18さいに なりました, jadi tepat.",
      "KUNCI: あつくに なりました salah; seharusnya あつく なりました tanpa に.",
      "BUKAN KUNCI: みじかい adalah kata sifat-い → みじかく なりました, jadi tepat."
    ]
  },
  "b19-90": {
    qa: "すくない adalah kata sifat-い menjadi すくなく, dan karena sudah terjadi dipakai なりました.",
    oe: [
      "SALAH: すくないに mencampur bentuk い dengan に.",
      "SALAH: なります non-lampau dan tidak cocok dengan はいってから yang sudah terjadi.",
      "SALAH: すくな なりました salah karena い dibuang tanpa menambah く.",
      "BENAR: すくなく なりました benar dan sesuai kala lampau."
    ]
  },
  "b19-91": {
    qa: "にぎやか adalah kata sifat-な, sehingga memakai に sebelum なりました.",
    oe: [
      "BENAR: にぎやかに なりました benar untuk kata sifat-な.",
      "SALAH: にぎやかく salah karena く hanya untuk kata sifat-い.",
      "SALAH: にぎやかな memakai な yang tidak dipakai sebelum なります.",
      "SALAH: にぎやか tanpa partikel tidak bisa langsung diikuti なりました."
    ]
  },

  // ===== Ungkapan lanjutan =====
  "b19-93": {
    qa: "でも di awal kalimat berarti 'tetapi' dan menghubungkan dua pernyataan yang berlawanan.",
    oe: [
      "SALAH: だんだん berarti 'lama-kelamaan', bukan penghubung pertentangan.",
      "SALAH: もうすぐ berarti 'sebentar lagi'.",
      "BENAR: でも berarti 'tetapi', sesuai pertentangan bisa berenang tetapi tidak cepat.",
      "SALAH: おかげさまで adalah ucapan terima kasih."
    ]
  },
  "b19-96": {
    qa: "じつは berarti 'sebenarnya' dan dipakai saat menjelaskan alasan.",
    oe: [
      "SALAH: もうすぐ berarti 'sebentar lagi'.",
      "BENAR: じつは membuka penjelasan alasan sedang diet.",
      "SALAH: いちども hanya dipakai dengan bentuk negatif.",
      "SALAH: おかげさまで adalah ucapan terima kasih dan tidak cocok di sini."
    ]
  },
  "b19-99": {
    qa: "からだに いい berarti 'baik untuk tubuh atau kesehatan'.",
    oe: [
      "BENAR: からだに いい berarti baik untuk tubuh atau kesehatan.",
      "SALAH: Makna 'tidak baik' akan memakai からだに わるい.",
      "SALAH: Tidak ada makna 'memaksakan tubuh' pada ungkapan ini.",
      "SALAH: Ungkapan ini menilai manfaat, bukan menyatakan tubuh sedang sakit."
    ]
  },
  "b19-100": {
    qa: "いちども ～た ことが ありません berarti belum pernah sama sekali, lalu ～たいです menyatakan keinginan.",
    oe: [
      "SALAH: Kalimat justru menyatakan belum pernah, bukan sudah berkali-kali.",
      "SALAH: Tidak ada pernyataan bahwa teman menolak menonton.",
      "SALAH: Kalimat menyatakan belum pernah, bukan pernah sekali bulan lalu.",
      "BENAR: Belum pernah menonton sumo, karena itu ingin pergi menonton bulan depan."
    ]
  },

  // ===== Kosakata Bab 19 (9 soal) =====
  "b19-39": {
    qa: "Lawan kata dari つよい (kuat) adalah よわい (lemah).",
    oe: [
      "BENAR: よわい berarti lemah, lawan dari つよい (kuat).",
      "SALAH: ねむい berarti mengantuk, bukan lawan dari kuat.",
      "SALAH: わるい berarti buruk/jelek, lawan dari いい.",
      "SALAH: あぶない berarti berbahaya, bukan lawan dari kuat."
    ]
  },
  "b19-43": {
    qa: "'Tidak baik untuk tubuh' adalah からだに よくないです.",
    oe: [
      "BENAR: よくないです adalah bentuk negatif dari いいです ('tidak baik').",
      "SALAH: いいです berarti baik, berlawanan dengan 'tidak baik'.",
      "SALAH: なります berarti 'menjadi', tidak menyatakan sifat baik/buruk di sini.",
      "SALAH: ちがいます berarti 'berbeda/salah', tidak cocok dengan からだに."
    ]
  },
  "b19-44": {
    qa: "じつは berarti 'sebenarnya' dan しかし berarti 'tetapi'.",
    oe: [
      "SALAH: 'sebentar lagi' adalah もうすぐ dan 'berkali-kali' adalah なんかいも.",
      "BENAR: じつは berarti 'sebenarnya' dan しかし berarti 'tetapi'.",
      "SALAH: 'berangsur-angsur' adalah だんだん dan 'sekali' adalah いちど.",
      "SALAH: 'bersulang' adalah かんぱい, bukan じつは."
    ]
  },
  "b19-50": {
    qa: "むりな しごと = memaksakan diri bekerja berlebihan, ちょうしが わるく なりました = kondisi menjadi buruk.",
    oe: [
      "SALAH: むり berarti memaksakan diri, bukan 'santai', dan わるい berarti buruk, bukan sehat.",
      "SALAH: kalimat menyatakan akibat dari kerja berlebihan, bukan tidak pernah bekerja.",
      "SALAH: tidak ada keterangan selesai kerja atau pulang cepat dalam kalimat.",
      "BENAR: bekerja berlebihan membuat kondisi tubuh menjadi buruk."
    ]
  },
  "b19-92": {
    qa: "れんしゅう berarti latihan (れんしゅうを します = berlatih).",
    oe: [
      "SALAH: 'pertandingan' adalah しあい, bukan れんしゅう.",
      "BENAR: れんしゅう berarti latihan.",
      "SALAH: 'kondisi' adalah ちょうし, bukan れんしゅう.",
      "SALAH: 'diet' adalah ダイエット, bukan れんしゅう."
    ]
  },
  "b19-94": {
    qa: "ちょうし berarti kondisi tubuh/mesin (からだの ちょうしが わるいです).",
    oe: [
      "SALAH: ひ berarti hari atau api, tidak membentuk ungkapan kondisi tubuh.",
      "SALAH: むり berarti paksaan/berlebihan, bukan kondisi tubuh.",
      "SALAH: しゅみ berarti hobi, tidak cocok dengan sakit kepala dan demam.",
      "BENAR: ちょうしが tepat untuk ungkapan からだの ちょうしが わるい (kondisi badan buruk)."
    ]
  },
  "b19-95": {
    qa: "ねむい berarti mengantuk (cocok karena hanya tidur 3 jam).",
    oe: [
      "BENAR: ねむい berarti mengantuk.",
      "SALAH: つよい berarti kuat, tidak sesuai konteks kurang tidur.",
      "SALAH: よわい berarti lemah, bukan perasaan ingin tidur.",
      "SALAH: いたい berarti sakit, bukan mengantuk."
    ]
  },
  "b19-97": {
    qa: "のぼります = mendaki gunung, とまります = menginap di hotel.",
    oe: [
      "SALAH: tidak ada とります (memotret) maupun かえります (pulang ke rumah).",
      "SALAH: のぼります berarti mendaki (bukan melihat), dan とまります berarti menginap di hotel (bukan beristirahat di rumah).",
      "BENAR: mendaki Gunung Fuji lalu menginap di hotel gunung.",
      "SALAH: tidak ada そうじします (membersihkan) dalam kalimat."
    ]
  },
  "b19-98": {
    qa: "すもう berarti gulat sumo dan おちゃ (Bab 19) berarti upacara minum teh.",
    oe: [
      "SALAH: 'renang' adalah すいえい dan 'kopi' adalah コーヒー, bukan すもう / おちゃ.",
      "SALAH: 'golf' adalah ゴルフ dan 'teh hitam' adalah こうちゃ, bukan makna di Bab 19.",
      "SALAH: 'tenis' adalah テニス dan 'kue' adalah ケーキ.",
      "BENAR: すもう berarti gulat sumo dan おちゃ berarti upacara minum teh."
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
  if (!/^b19-\d+$/.test(key)) {
    errors.push(`${key}: id bukan bab 19`);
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
