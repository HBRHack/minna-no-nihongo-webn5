import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const dataDir = join(root, "web", "data", "bank");
const file = join(dataDir, "bab-18.json");

const DATA = {
  // ===== Bentuk Kamus =====
  "b18-05": {
    qa: "Kelompok I berakhiran います: bunyi い sebelum ます berubah menjadi う, jadi うたいます → うたう.",
    oe: [
      "SALAH: うたいる keliru karena menambah る pada bentuk ます; akhiran る hanya untuk Kelompok II.",
      "BENAR: うたう tepat: うたいます (Kelompok I) mengganti い sebelum ます dengan う.",
      "SALAH: うたわ adalah bentuk negatif (うたわない), bukan bentuk kamus.",
      "SALAH: うたる keliru karena Kelompok I tidak memakai る pada bentuk kamusnya."
    ]
  },
  "b18-06": {
    qa: "Kelompok I berakhiran します: し berubah menjadi す, jadi はなします → はなす.",
    oe: [
      "SALAH: はなしる salah karena menambah る; itu pola Kelompok II.",
      "SALAH: はなせる adalah bentuk potensial ('bisa berbicara'), bukan bentuk kamus.",
      "BENAR: はなす benar: し sebelum ます berubah menjadi す.",
      "SALAH: はなつ salah karena し tidak berubah menjadi つ."
    ]
  },
  "b18-07": {
    qa: "Kelompok II berbunyi -e sebelum ます: buang ます lalu tambah る, jadi あつめます → あつめる.",
    oe: [
      "BENAR: あつめる benar: あつめます (Kelompok II) cukup dibuang ます lalu ditambah る.",
      "SALAH: あつむ mengubah め menjadi む, pola Kelompok I yang tidak berlaku di sini.",
      "SALAH: あつまる adalah kata kerja lain (berkumpul), bukan bentuk kamus dari あつめます.",
      "SALAH: あつめう salah; bentuk kamus Kelompok II hanya ます → る."
    ]
  },
  "b18-08": {
    qa: "すてます termasuk Kelompok II (bunyi -e), jadi buang ます + る menjadi すてる.",
    oe: [
      "SALAH: すつ membuang て sepenuhnya; Kelompok II hanya membuang ます.",
      "BENAR: すてる benar: すてます → buang ます → tambah る.",
      "SALAH: すてう salah karena menambah う pada batang て.",
      "SALAH: すてす salah; akhiran す bukan bentuk kamus Kelompok II."
    ]
  },
  "b18-09": {
    qa: "みます dan かります adalah pengecualian Kelompok II walau berakhiran -i, jadi buang ます + る.",
    oe: [
      "SALAH: む dan かる memakai pola Kelompok I; keduanya justru Kelompok II.",
      "SALAH: みる benar, tetapi かる salah karena かります termasuk Kelompok II.",
      "SALAH: みう dan かりう salah; う tidak dipakai pada bentuk kamus Kelompok II.",
      "BENAR: みる・かりる benar: keduanya pengecualian Kelompok II, cukup ます → る."
    ]
  },
  "b18-10": {
    qa: "きます (datang) adalah Kelompok III dan bentuk kamusnya くる, jadi もって きます → もって くる.",
    oe: [
      "SALAH: もって きる salah karena memperlakukan きます seperti Kelompok II.",
      "SALAH: もって く salah; bentuk kamus きます bukan く.",
      "BENAR: もって くる benar: きます (Kelompok III) berubah menjadi くる.",
      "SALAH: もって する salah karena する bukan bentuk kamus dari きます."
    ]
  },
  "b18-11": {
    qa: "Kata kerja します (Kelompok III) berbentuk kamus する, jadi うんてんします → うんてんする.",
    oe: [
      "BENAR: うんてんする benar: します (Kelompok III) berubah menjadi する.",
      "SALAH: うんてんす salah karena し tidak boleh langsung dibuang.",
      "SALAH: うんてんしる salah; menambah る setelah し bukan pola Kelompok III.",
      "SALAH: うんてんくる salah karena くる hanya bentuk kamus dari きます (datang)."
    ]
  },
  "b18-12": {
    qa: "かえります adalah Kelompok I, jadi り berubah menjadi る → かえる; bentuk かえりる salah.",
    oe: [
      "BUKAN KUNCI: かえます adalah Kelompok II, jadi かえる memang benar.",
      "KUNCI: かえりる salah karena かえります (pulang) termasuk Kelompok I: り → る menjadi かえる.",
      "BUKAN KUNCI: ひきます (Kelompok I) benar berubah menjadi ひく.",
      "BUKAN KUNCI: よやくします (Kelompok III) benar berubah menjadi よやくする."
    ]
  },
  "b18-13": {
    qa: "Kelompok I: び berubah menjadi ぶ dan み berubah menjadi む, jadi あそぶ・よむ.",
    oe: [
      "BENAR: あそぶ・よむ benar: び → ぶ dan み → む pada Kelompok I.",
      "SALAH: あそびる・よみる salah karena menambah る pada kata kerja Kelompok I.",
      "SALAH: あそぶ benar, tetapi よみる salah; み harus berubah menjadi む.",
      "SALAH: あそぷ salah karena ぷ bukan perubahan sah; よむ benar."
    ]
  },
  "b18-14": {
    qa: "できます adalah pengecualian Kelompok II (bunyi -i), jadi buang ます + る → できる.",
    oe: [
      "SALAH: できう salah; う bukan akhiran bentuk kamus Kelompok II.",
      "SALAH: でく salah karena き tidak boleh dibuang seperti pola Kelompok I.",
      "BENAR: できる benar: できます (pengecualian Kelompok II) → buang ます → tambah る.",
      "SALAH: できす salah; す bukan bentuk kamus dari できます."
    ]
  },

  // ===== ことができます =====
  "b18-15": {
    qa: "Kata kerja yang dibendakan sebelum が できます memakai こと, bukan もの.",
    oe: [
      "SALAH: もの menunjuk barang fisik, bukan aktivitas abstrak seperti membaca.",
      "BENAR: こと membendakan よむ sehingga menjadi 'hal membaca kanji'.",
      "SALAH: とき berarti 'saat/waktu', bukan pembentuk nomina aktivitas.",
      "SALAH: ひと berarti 'orang', tidak menyambung kata kerja sebelum が できます."
    ]
  },
  "b18-16": {
    qa: "Rumus kemampuan [V-る こと] が できます; bentuk kamus ひきます adalah ひく.",
    oe: [
      "SALAH: ひきます adalah bentuk sopan, tidak boleh langsung diikuti こと.",
      "SALAH: ひいて adalah Bentuk-て, dipakai untuk sambung aksi, bukan sebelum こと.",
      "SALAH: ひかない adalah bentuk negatif, sehingga maknanya menjadi 'tidak bermain'.",
      "BENAR: ひく ことが できます benar: bentuk kamus ひく + ことが できます."
    ]
  },
  "b18-17": {
    qa: "できます menandai objek kemampuan dengan partikel が: [V-る こと] が できます.",
    oe: [
      "SALAH: を menandai objek aksi langsung, bukan penanda kemampuan できます.",
      "SALAH: に menandai tujuan atau waktu, tidak cocok sebelum できます.",
      "BENAR: が adalah partikel yang menandai こと sebagai objek kemampuan.",
      "SALAH: で menandai tempat atau alat, bukan penanda kemampuan."
    ]
  },
  "b18-18": {
    qa: "Kemampuan berupa kata benda langsung memakai [Kata Benda] が できます tanpa こと.",
    oe: [
      "BENAR: が tepat karena できます menandai kemampuan サッカー dengan が.",
      "SALAH: ことが hanya dipakai setelah kata kerja, bukan setelah kata benda.",
      "SALAH: を tidak dipakai karena できます bukan kata kerja tindakan langsung.",
      "SALAH: ので berarti 'karena', tidak berfungsi sebagai penanda kemampuan."
    ]
  },
  "b18-19": {
    qa: "はらいます (Kelompok I) berganti い → う menjadi はらう sebelum ことが できます.",
    oe: [
      "SALAH: はらい adalah batang bentuk ます tanpa ます, bukan bentuk kamus.",
      "SALAH: はらわない adalah bentuk negatif; maknanya jadi 'tidak membayar'.",
      "SALAH: はらって adalah Bentuk-て, tidak bisa langsung diikuti こと.",
      "BENAR: はらう ことが できます benar: はらいます → はらう + ことが できます."
    ]
  },
  "b18-20": {
    qa: "よやくします (Kelompok III) berbentuk kamus よやくする sebelum ことが できますか.",
    oe: [
      "SALAH: よやくしる salah karena menambah る pada し.",
      "SALAH: よやくして adalah Bentuk-て, tidak dipakai sebelum こと.",
      "SALAH: よやくします adalah bentuk sopan, tidak bisa langsung diikuti こと.",
      "BENAR: よやくする benar: します (Kelompok III) → する."
    ]
  },
  "b18-21": {
    qa: "Sebelum ことが できますか wajib bentuk kamus; およぎます (Kelompok I) menjadi およぐ.",
    oe: [
      "BENAR: およぐ benar: およぎます (Kelompok I) berganti ぎ → ぐ.",
      "SALAH: およぎ adalah batang ます tanpa ます, bukan bentuk kamus.",
      "SALAH: およいで adalah Bentuk-て dari およぐ, bukan bentuk kamus.",
      "SALAH: およぎます adalah bentuk sopan yang tidak bisa langsung diikuti こと."
    ]
  },
  "b18-22": {
    qa: "Rumus negatif kemampuan: [V-る] + ことが できません; かえます (Kelompok II) → かえる.",
    oe: [
      "SALAH: かえ memakai batang ます tanpa る, sehingga tidak sah sebelum こと.",
      "SALAH: ものが できません salah karena もの tidak dipakai untuk kemampuan aktivitas.",
      "SALAH: かえます adalah bentuk sopan, tidak boleh langsung diikuti こと.",
      "BENAR: かえる ことが できません benar: bentuk kamus かえる + ことが できません."
    ]
  },
  "b18-23": {
    qa: "Pertanyaan できますか dijawab singkat はい、できます atau いいえ、できません.",
    oe: [
      "SALAH: かえません berarti 'tidak menukar', bukan jawaban atas kemampuan.",
      "BENAR: できません menjawab langsung できますか dengan makna 'tidak bisa'.",
      "SALAH: ちがいます berarti 'beda/salah', bukan pola jawaban kemampuan.",
      "SALAH: ありません berarti 'tidak ada', tidak menjawab できますか."
    ]
  },

  // ===== Hobi =====
  "b18-25": {
    qa: "Hobi berupa tindakan memakai しゅみは [V-る] ことです.",
    oe: [
      "BENAR: ことです membendakan あつめる sehingga menjadi 'hobi mengoleksi'.",
      "SALAH: ものです menunjuk barang, bukan aktivitas mengoleksi.",
      "SALAH: ますです menggabungkan dua bentuk sopan sekaligus dan tidak gramatikal.",
      "SALAH: ときです berarti 'waktunya', bukan pembentuk nomina aktivitas."
    ]
  },
  "b18-26": {
    qa: "Sebelum ことです dipakai bentuk kamus; かきます (Kelompok I) menjadi かく.",
    oe: [
      "SALAH: かきます bentuk sopan, tidak boleh langsung diikuti ことです.",
      "BENAR: かく ことです benar: bentuk kamus かく + ことです.",
      "SALAH: かいて adalah Bentuk-て, bukan bentuk kamus.",
      "SALAH: かかない negatif, mengubah makna menjadi 'tidak menggambar'."
    ]
  },
  "b18-27": {
    qa: "Hobi berupa kata benda cukup しゅみは [Kata Benda] です, tanpa こと.",
    oe: [
      "BUKAN KUNCI: おんがく ことです salah karena こと hanya menyambung kata kerja.",
      "BUKAN KUNCI: おんがくの ものです salah; もの tidak dipakai untuk hobi kata benda.",
      "BUKAN KUNCI: ききますです salah karena bentuk ます tidak bisa ditambah です.",
      "KUNCI: おんがくです benar: kata benda langsung diikuti です."
    ]
  },
  "b18-28": {
    qa: "Menanyakan hobi memakai しゅみは なんですか.",
    oe: [
      "SALAH: どこ menanyakan tempat, bukan isi hobi.",
      "SALAH: だれ menanyakan orang, bukan kegiatan hobi.",
      "BENAR: なん menanyakan 'apa' isi hobinya.",
      "SALAH: いつ menanyakan waktu, bukan jenis hobi."
    ]
  },
  "b18-29": {
    qa: "Pola hobi memakai bentuk kamus: かきます → かく ことです.",
    oe: [
      "BENAR: かく ことです benar: かきます → かく + ことです.",
      "SALAH: かき adalah batang ます, bukan bentuk kamus.",
      "SALAH: かいて adalah Bentuk-て, tidak dipakai sebelum ことです.",
      "SALAH: かきます bentuk sopan, tidak boleh langsung diikuti ことです."
    ]
  },
  "b18-30": {
    qa: "うたいます (Kelompok I: い → う) menjadi うたう, lalu ditambah ことです.",
    oe: [
      "SALAH: うたいます adalah bentuk sopan yang tidak bisa langsung diikuti ことです.",
      "BENAR: うたう ことです benar: うたいます → うたう + ことです.",
      "SALAH: うたる salah karena い sebelum ます berubah menjadi う, bukan る.",
      "SALAH: ものです salah untuk hobi aktivitas; yang benar ことです."
    ]
  },
  "b18-31": {
    qa: "とります (Kelompok I) menjadi とる, lalu wajib diikuti ことです; bentuk ますです salah.",
    oe: [
      "SALAH: とり adalah batang ます tanpa る, bukan bentuk kamus.",
      "SALAH: ものです tidak dipakai untuk hobi aktivitas.",
      "BENAR: とる ことです benar: bentuk kamus とる + ことです.",
      "SALAH: とって adalah Bentuk-て, tidak bisa langsung diikuti ことです."
    ]
  },
  "b18-75": {
    qa: "Hobi berupa kata benda cukup しゅみは [Kata Benda] です.",
    oe: [
      "SALAH: りょこうを する memerlukan ことです untuk menjadi frasa nomina.",
      "SALAH: りょこう こと salah karena こと hanya menyambung kata kerja.",
      "BENAR: りょこう benar: kata benda langsung diikuti です.",
      "SALAH: りょこうの こと salah; の こと tidak membentuk pola hobi kata benda."
    ]
  },
  "b18-76": {
    qa: "Sebelum ことです dipakai bentuk kamus: みます → みる.",
    oe: [
      "BENAR: みる ことです benar: みます (Kelompok II) → みる + ことです.",
      "SALAH: み adalah batang ます tanpa る, belum menjadi bentuk kamus.",
      "SALAH: みて adalah Bentuk-て, tidak bisa langsung diikuti ことです.",
      "SALAH: みます bentuk sopan, tidak boleh langsung diikuti ことです."
    ]
  },
  "b18-77": {
    qa: "さんぽします (Kelompok III) berbentuk kamus さんぽする sebelum ことです.",
    oe: [
      "SALAH: さんぽしる salah karena menambah る pada し.",
      "BENAR: さんぽする benar: します (Kelompok III) → する.",
      "SALAH: さんぽして adalah Bentuk-て, tidak bisa langsung diikuti ことです.",
      "SALAH: さんぽします bentuk sopan, tidak langsung diikuti ことです."
    ]
  },
  "b18-78": {
    qa: "Sebelum ことです wajib bentuk kamus, jadi ひきます (Kelompok I: き → く) menjadi ひく.",
    oe: [
      "SALAH: ひきます bentuk sopan, tidak bisa langsung diikuti ことです.",
      "SALAH: ひいて adalah Bentuk-て, tidak bisa langsung diikuti ことです.",
      "SALAH: ひき adalah batang ます tanpa く, bukan bentuk kamus.",
      "BENAR: ひく ことです benar: ひきます → ひく + ことです."
    ]
  },
  "b18-79": {
    qa: "Sebelum ことです tidak boleh bentuk ます; かきます harus menjadi かく.",
    oe: [
      "BUKAN KUNCI: しゅみは りょうりです benar karena kata benda langsung diikuti です.",
      "BUKAN KUNCI: つくる ことです benar: bentuk kamus + ことです.",
      "KUNCI: かきます ことです salah karena bentuk ます tidak bisa langsung diikuti こと.",
      "BUKAN KUNCI: とる ことです benar: bentuk kamus + ことです."
    ]
  },
  "b18-80": {
    qa: "Tempat aktivitas memakai で, bentuk kamus およぎます adalah およぐ, lalu ことです.",
    oe: [
      "BENAR: うみで およぐ ことです benar: tempat dengan で + bentuk kamus + ことです.",
      "SALAH: およぎる salah karena menambah る pada kata kerja Kelompok I.",
      "SALAH: うみに salah karena tempat aktivitas memakai で, bukan に.",
      "SALAH: ものです salah untuk hobi aktivitas; yang benar ことです."
    ]
  },
  "b18-81": {
    qa: "Jawaban しゅみは なんですか untuk aktivitas memakai [V-る] ことです.",
    oe: [
      "SALAH: うたう です salah karena kata kerja tidak bisa langsung diikuti です.",
      "BENAR: うたう ことです benar: bentuk kamus + ことです.",
      "SALAH: ものです tidak dipakai untuk hobi aktivitas.",
      "SALAH: うたい adalah batang ます, bukan bentuk kamus."
    ]
  },
  "b18-82": {
    qa: "けんがくする ことです menyatakan hobi berkunjung/meninjau, dan おてら berarti kuil.",
    oe: [
      "SALAH: 'memotret' tidak ada dalam kalimat; けんがく bukan しゃしんを とる.",
      "SALAH: kalimat tidak menyatakan 'tidak bisa'.",
      "SALAH: tidak ada まえに atau ungkapan keinginan dalam kalimat.",
      "BENAR: kalimat menyatakan hobi mengunjungi kuil Buddha di Jepang."
    ]
  },

  // ===== まえに =====
  "b18-33": {
    qa: "Pola 'sebelum V1, V2' adalah [V1-る] + まえに + V2.",
    oe: [
      "BENAR: ねる langsung diikuti まえに karena ねる sudah bentuk kamus.",
      "SALAH: あとで berarti 'setelah', sehingga membalik urutan aksi.",
      "SALAH: の まえに hanya untuk kata benda, bukan setelah kata kerja.",
      "SALAH: まえの diikuti kata benda, bukan menutup frasa sebelum koma."
    ]
  },
  "b18-34": {
    qa: "Kata kerja sebelum まえに selalu bentuk kamus, walau kalimat utamanya lampau.",
    oe: [
      "SALAH: きます bentuk sopan non-lampau, bukan bentuk kamus.",
      "BENAR: くる adalah bentuk kamus yang wajib sebelum まえに.",
      "SALAH: きました lampau, padahal まえに tidak memakai bentuk lampau.",
      "SALAH: きて adalah Bentuk-て, bukan bentuk kamus."
    ]
  },
  "b18-35": {
    qa: "Kata benda sebelum まえに disambung partikel の: しょくじの まえに.",
    oe: [
      "SALAH: を menandai objek, bukan penghubung kata benda dengan まえに.",
      "SALAH: に menandai waktu atau tujuan, tidak dipakai untuk 'sebelum kegiatan'.",
      "BENAR: の menghubungkan しょくじ (kata benda) dengan まえに.",
      "SALAH: な hanya untuk kata sifat-な sebelum kata benda."
    ]
  },
  "b18-36": {
    qa: "Durasi waktu langsung diikuti まえに tanpa の: 3ねんまえに.",
    oe: [
      "BUKAN KUNCI: の tidak dipakai setelah angka durasi.",
      "BUKAN KUNCI: に tidak dipakai sebelum まえに pada durasi.",
      "BUKAN KUNCI: が tidak berfungsi menghubungkan durasi dengan まえに.",
      "KUNCI: 3ねんまえに benar: angka durasi langsung + まえに."
    ]
  },
  "b18-37": {
    qa: "Kata kerja bentuk kamus langsung diikuti まえに tanpa の: でかける まえに.",
    oe: [
      "BENAR: でかける まえに benar: bentuk kamus langsung + まえに.",
      "SALAH: の まえに hanya untuk kata benda.",
      "SALAH: あとで berarti 'setelah', bukan 'sebelum'.",
      "SALAH: ことが membentuk frasa nomina, tidak cocok dengan urutan aksi di sini."
    ]
  },
  "b18-38": {
    qa: "かいぎ adalah kata benda, jadi sebelum まえに memakai の: かいぎの まえに.",
    oe: [
      "SALAH: する の salah karena かいぎ sudah kata benda; する tidak diperlukan.",
      "BENAR: の menghubungkan かいぎ dengan まえに.",
      "SALAH: を menandai objek, bukan penghubung kata benda.",
      "SALAH: に menandai waktu atau tujuan, bukan penghubung dengan まえに."
    ]
  },
  "b18-39": {
    qa: "V1-る まえに V2 berarti V2 dilakukan sebelum V1.",
    oe: [
      "SALAH: 'setelah makan' akan memakai たべてから, bukan まえに.",
      "SALAH: 'sambil' memakai ながら, bukan まえに.",
      "BENAR: urutan まえに menempatkan berdoa sebelum makan.",
      "SALAH: kalimat tidak menyatakan larangan; します hanya menyatakan kebiasaan."
    ]
  },
  "b18-40": {
    qa: "Bentuk 'harus' dari かいます: かわない → かわなければ なりません.",
    oe: [
      "BENAR: かわなければ berasal dari bentuk negatif かわない (Kelompok I: い → わ).",
      "SALAH: かいなければ salah karena かいます tidak memakai い untuk bentuk negatif.",
      "SALAH: かうなければ salah karena bentuk kamus tidak dipakai untuk なければ.",
      "SALAH: かわなくても berarti 'tidak harus membeli', bukan 'harus'."
    ]
  },
  "b18-83": {
    qa: "Pola 'sebelum V' memakai bentuk kamus: のみます → のむ まえに.",
    oe: [
      "SALAH: のみます bentuk sopan, tidak bisa sebelum まえに.",
      "SALAH: のんで adalah Bentuk-て, bukan bentuk kamus yang wajib sebelum まえに.",
      "BENAR: のむ まえに benar: bentuk kamus のむ + まえに.",
      "SALAH: のまない negatif, mengubah makna menjadi 'sebelum tidak minum'."
    ]
  },
  "b18-84": {
    qa: "Kala kalimat ditentukan kata kerja akhir; karena きのう, dipakai あらいました.",
    oe: [
      "BENAR: あらいました lampau sopan dan sesuai dengan きのう.",
      "SALAH: あらいます non-lampau, bertentangan dengan きのう.",
      "SALAH: あらう bentuk kamus, tidak dipakai sebagai penutup sopan kalimat ini.",
      "SALAH: あらって Bentuk-て, membuat kalimat tidak punya penutup."
    ]
  },
  "b18-85": {
    qa: "Kata kerja sebelum まえに selalu bentuk kamus, walau kejadiannya lampau.",
    oe: [
      "SALAH: いきました lampau, padahal まえに menuntut bentuk kamus.",
      "BENAR: いく adalah bentuk kamus yang wajib sebelum まえに.",
      "SALAH: いって adalah Bentuk-て, bukan bentuk kamus yang wajib sebelum まえに.",
      "SALAH: いきます bentuk sopan, bukan bentuk kamus."
    ]
  },
  "b18-86": {
    qa: "Kata benda (りょこう) sebelum まえに disambung の: りょこうの まえに.",
    oe: [
      "SALAH: を menandai objek, bukan penghubung kata benda.",
      "SALAH: に menandai waktu atau tujuan.",
      "SALAH: で menandai tempat atau alat.",
      "BENAR: の menghubungkan りょこう dengan まえに."
    ]
  },
  "b18-87": {
    qa: "Angka durasi langsung diikuti まえに tanpa の, sedangkan kata benda memakai の.",
    oe: [
      "BUKAN KUNCI: 2しゅうかんの まえに salah; の hanya untuk kata benda.",
      "BUKAN KUNCI: 2しゅうかんに まえに salah karena に tidak dipakai.",
      "KUNCI: 2しゅうかん まえに benar: durasi langsung + まえに.",
      "BUKAN KUNCI: 2しゅうかん まえで salah karena untuk waktu dipakai まえに."
    ]
  },
  "b18-88": {
    qa: "Durasi waktu (30ぷん) langsung diikuti まえに tanpa の.",
    oe: [
      "BENAR: 30ぷん まえに benar: angka durasi langsung + まえに.",
      "SALAH: の まえに hanya untuk kata benda.",
      "SALAH: あとで berarti 'setelah', bukan 'yang lalu'.",
      "SALAH: まえで salah; untuk waktu dipakai まえに."
    ]
  },
  "b18-89": {
    qa: "Kata kerja sebelum まえに tidak boleh bentuk ます; いきます harus menjadi いく.",
    oe: [
      "BUKAN KUNCI: しょくじの まえに benar karena kata benda memakai の.",
      "KUNCI: いきます まえに salah karena bentuk sopan tidak bisa sebelum まえに.",
      "BUKAN KUNCI: ねる まえに benar: bentuk kamus langsung + まえに.",
      "BUKAN KUNCI: 10ねん まえに benar: durasi langsung + まえに."
    ]
  },
  "b18-90": {
    qa: "はいります (Kelompok I) menjadi はいる, lalu langsung diikuti まえに tanpa の.",
    oe: [
      "SALAH: はいります bentuk sopan, tidak bisa sebelum まえに.",
      "SALAH: はいり adalah batang ます tanpa る.",
      "SALAH: へやの はいる salah karena の tidak dipakai antara kata benda dan kata kerja.",
      "BENAR: はいる まえに benar: bentuk kamus + まえに."
    ]
  },
  "b18-91": {
    qa: "おわって adalah Bentuk-て, jadi rangkaian 'setelah selesai' memakai V-て から.",
    oe: [
      "SALAH: まえに menuntut bentuk kamus, bukan Bentuk-て.",
      "SALAH: の まえに hanya untuk kata benda.",
      "BENAR: おわって から berarti 'setelah selesai'.",
      "SALAH: こと tidak menyatakan urutan waktu."
    ]
  },

  // ===== Kemampuan (lanjutan) =====
  "b18-51": {
    qa: "Kelompok I berakhiran します: し berubah menjadi す → かえす・おす.",
    oe: [
      "BENAR: かえす・おす benar: し sebelum ます berubah menjadi す.",
      "SALAH: かえしる・おしる salah karena menambah る pada Kelompok I.",
      "SALAH: かえつ・おつ salah karena し tidak berubah menjadi つ.",
      "SALAH: かえう・おう salah; し tidak berubah menjadi う."
    ]
  },
  "b18-52": {
    qa: "Kelompok I: ち berubah menjadi つ → たちます = たつ, もちます = もつ.",
    oe: [
      "SALAH: たちる・もちる salah karena menambah る.",
      "SALAH: たう salah karena ち berubah menjadi つ, bukan う; もつ benar.",
      "BENAR: たつ・もつ benar: ち → つ pada kedua kata.",
      "SALAH: たす・もす salah karena ち tidak berubah menjadi す."
    ]
  },
  "b18-53": {
    qa: "Kelompok I berakhiran ぎ: ぎ berubah menjadi ぐ → ぬぐ・いそぐ.",
    oe: [
      "SALAH: ぬぎる・いそぎる salah karena menambah る pada Kelompok I.",
      "BENAR: ぬぐ・いそぐ benar: ぎ → ぐ pada kedua kata.",
      "SALAH: ぬく・いそく salah karena ぎ berubah menjadi ぐ, bukan く.",
      "SALAH: ぬがない・いそがない adalah bentuk negatif, bukan bentuk kamus."
    ]
  },
  "b18-54": {
    qa: "Kelompok I: り berubah menjadi る → つくります = つくる, はいります = はいる.",
    oe: [
      "SALAH: つくりる・はいりる salah karena menambah る setelah り.",
      "SALAH: つくる benar, tetapi はいりる salah; り harus langsung menjadi る.",
      "SALAH: つくう・はいう salah karena り tidak berubah menjadi う.",
      "BENAR: つくる・はいる benar: り → る pada kedua kata."
    ]
  },
  "b18-55": {
    qa: "かります pengecualian Kelompok II (かりる), かえります Kelompok I (り → る = かえる).",
    oe: [
      "BENAR: かりる・かえる benar: Kelompok II untuk かります dan Kelompok I untuk かえります.",
      "SALAH: かる salah karena かります termasuk pengecualian Kelompok II.",
      "SALAH: かえりる salah karena かえります termasuk Kelompok I.",
      "SALAH: かる dan かえりる keduanya salah."
    ]
  },
  "b18-56": {
    qa: "おります dan あびます pengecualian Kelompok II, jadi buang ます + る.",
    oe: [
      "SALAH: おる・あぶ memakai pola Kelompok I; keduanya justru Kelompok II.",
      "SALAH: おりう・あびう salah karena menambah う, bukan る.",
      "BENAR: おりる・あびる benar: keduanya pengecualian Kelompok II, cukup ます → る.",
      "SALAH: おりて・あびて adalah Bentuk-て, bukan bentuk kamus."
    ]
  },
  "b18-57": {
    qa: "Kelompok II berbunyi -e: buang ます lalu tambah る → おぼえる・わすれる.",
    oe: [
      "SALAH: おぼえう・わすれう salah karena memakai う.",
      "BENAR: おぼえる・わすれる benar: bunyi -e + る.",
      "SALAH: おぼう・わする salah karena mengubah bunyi -e menjadi -u.",
      "SALAH: おぼえない・わすれない adalah bentuk negatif, bukan bentuk kamus."
    ]
  },
  "b18-58": {
    qa: "きます (Kelompok III) → くる, tetapi ききます (Kelompok I) → きく.",
    oe: [
      "SALAH: きる・ききる salah: きます bukan Kelompok II, dan ききます juga bukan Kelompok II.",
      "SALAH: くる benar, tetapi ききる salah.",
      "SALAH: く salah untuk きます; きく benar untuk ききます.",
      "BENAR: くる・きく benar: Kelompok III untuk きます dan Kelompok I untuk ききます."
    ]
  },
  "b18-59": {
    qa: "Kata kerja します (Kelompok III) berbentuk kamus する, jadi kedua kata berubah menjadi ～する.",
    oe: [
      "BENAR: かいものする・しゅっちょうする benar: します → する.",
      "SALAH: ～しる salah karena menambah る pada し.",
      "SALAH: ～す salah karena し tidak boleh langsung diganti す.",
      "SALAH: ～くる salah; くる hanya bentuk kamus きます (datang)."
    ]
  },
  "b18-60": {
    qa: "Perhatikan bedanya: あります adalah Kelompok I (り → る = ある), sedangkan います adalah Kelompok II (ます → る = いる).",
    oe: [
      "SALAH: ありる salah karena menambah る pada Kelompok I.",
      "SALAH: い salah; bentuk kamus います adalah いる.",
      "BENAR: ある・いる benar: り → る untuk あります dan ます → る untuk います.",
      "SALAH: あう・いう salah karena mengubah り/い menjadi う."
    ]
  },
  "b18-61": {
    qa: "あびます adalah pengecualian Kelompok II, jadi bentuk kamusnya あびる, bukan あぶ.",
    oe: [
      "BUKAN KUNCI: けします (Kelompok I: し → す) memang benar menjadi けす.",
      "KUNCI: あぶ salah; あびます termasuk pengecualian Kelompok II sehingga menjadi あびる.",
      "BUKAN KUNCI: いれます (Kelompok II) benar menjadi いれる.",
      "BUKAN KUNCI: けんがくします (Kelompok III) benar menjadi けんがくする."
    ]
  },
  "b18-62": {
    qa: "Bunyi す pada bentuk kamus Kelompok I berasal dari し sebelum ます: だす → だします.",
    oe: [
      "SALAH: だるます・けるます salah karena menyisipkan る.",
      "SALAH: だります・けります salah karena す tidak berubah menjadi り.",
      "SALAH: だいます・けいます salah karena す tidak berubah menjadi い.",
      "BENAR: だします・けします benar: す → し + ます."
    ]
  },
  "b18-63": {
    qa: "Kemampuan lampau memakai [V-る こと] が できました.",
    oe: [
      "SALAH: ことが できますか adalah pertanyaan non-lampau, tidak cocok dengan konteks 'dulu'.",
      "SALAH: ものを できました salah karena こと, bukan もの, yang membendakan kata kerja.",
      "BENAR: ことが できました benar: こと + が + できました untuk kemampuan lampau.",
      "SALAH: ことに できました salah karena partikelnya harus が, bukan に."
    ]
  },
  "b18-64": {
    qa: "Karena konteks lampau (きのう) dan negatif (なにも), dipakai ことが できませんでした.",
    oe: [
      "BENAR: ことが できませんでした benar: bentuk lampau negatif dari kemampuan.",
      "SALAH: ことが できます non-lampau, tidak sesuai dengan きのう.",
      "SALAH: ことが しませんでした salah karena untuk kemampuan dipakai できません.",
      "SALAH: ものを できませんでした salah karena penominanya harus こと dan partikelnya が."
    ]
  },
  "b18-65": {
    qa: "できます menandai kemampuan kata benda dengan が: りょうりが できますか.",
    oe: [
      "SALAH: を menandai objek tindakan, bukan penanda kemampuan.",
      "BENAR: が menandai りょうり sebagai kemampuan pada できます.",
      "SALAH: に menandai waktu atau tujuan.",
      "SALAH: で menandai tempat atau alat."
    ]
  },
  "b18-66": {
    qa: "Walau penutupnya できません, kata kerja sebelum ことが tetap bentuk kamus: かく.",
    oe: [
      "SALAH: かきます bentuk sopan, tidak boleh sebelum こと.",
      "SALAH: かいて Bentuk-て, bukan bentuk kamus.",
      "SALAH: かかない negatif; maknanya jadi 'tidak menulis', bukan 'tidak bisa menulis'.",
      "BENAR: かく ことが できません benar: bentuk kamus + ことが できません."
    ]
  },
  "b18-67": {
    qa: "はし adalah alat, jadi memakai partikel で: はしで たべる ことが できます.",
    oe: [
      "SALAH: を menandai objek makanan, bukan alat.",
      "SALAH: が menandai subjek atau kemampuan, bukan alat.",
      "BENAR: で menandai はし sebagai alat untuk makan.",
      "SALAH: に menandai waktu atau tujuan, bukan alat."
    ]
  },
  "b18-68": {
    qa: "Sebelum ことが できます dipakai bentuk kamus: かきます → かく.",
    oe: [
      "BENAR: かく ことが できます benar: bentuk kamus + ことが できます.",
      "SALAH: かき adalah batang ます, bukan bentuk kamus.",
      "SALAH: かいて adalah Bentuk-て, bukan bentuk kamus yang wajib sebelum ことが できます.",
      "SALAH: かかない negatif, mengubah makna kalimat."
    ]
  },
  "b18-69": {
    qa: "いれます (Kelompok II) berbentuk kamus いれる sebelum ことが できます.",
    oe: [
      "SALAH: いれ adalah batang ます tanpa る.",
      "BENAR: いれる benar: いれます (Kelompok II) → buang ます + る.",
      "SALAH: いれます bentuk sopan, tidak bisa langsung diikuti こと.",
      "SALAH: いれて adalah Bentuk-て, bukan bentuk kamus yang wajib sebelum ことが できます."
    ]
  },
  "b18-70": {
    qa: "つくります (Kelompok I: り → る) menjadi つくる sebelum ことが できます.",
    oe: [
      "SALAH: つくり adalah batang ます tanpa る.",
      "SALAH: つくりる salah karena menambah る setelah り.",
      "SALAH: つくって adalah Bentuk-て (perubahan bunyi り → っ).",
      "BENAR: つくる benar: つくります → つくる."
    ]
  },
  "b18-71": {
    qa: "Pola kemampuan yang benar: [V-る] + こと + が + できます.",
    oe: [
      "BUKAN KUNCI: ひきます こと salah karena bentuk sopan tidak bisa langsung diikuti こと.",
      "BUKAN KUNCI: ひく ものが できます salah; もの tidak membendakan aktivitas.",
      "KUNCI: ひく ことが できます benar: bentuk kamus + こと + が.",
      "BUKAN KUNCI: ひく ことを できます salah karena partikelnya harus が, bukan を."
    ]
  },
  "b18-72": {
    qa: "かります (Kelompok II) menjadi かりる, dan tempat aktivitas memakai で.",
    oe: [
      "BENAR: としょかんで + かりる ことが できますか tepat.",
      "SALAH: かる salah karena かります termasuk Kelompok II (harus かりる).",
      "SALAH: としょかんに salah karena tempat aktivitas memakai で.",
      "SALAH: かります こと salah karena bentuk sopan tidak bisa langsung diikuti こと."
    ]
  },
  "b18-73": {
    qa: "およぎます (Kelompok I: ぎ → ぐ) menjadi およぐ, lalu ことが できません.",
    oe: [
      "SALAH: およぎる salah karena menambah る pada Kelompok I.",
      "BENAR: およぐ ことが できません benar: bentuk kamus + ことが できません.",
      "SALAH: ことが ありません salah karena kemampuan negatif memakai できません.",
      "SALAH: およいで adalah Bentuk-て, bukan bentuk kamus."
    ]
  },
  "b18-74": {
    qa: "Jawaban kemampuan memakai bentuk kamus + ことが できます: つくる ことが できます.",
    oe: [
      "SALAH: つくり adalah batang ます, bukan bentuk kamus.",
      "SALAH: つくって adalah Bentuk-て, bukan bentuk kamus yang wajib sebelum ことが できます.",
      "SALAH: ものが できます salah karena もの tidak dipakai untuk aktivitas.",
      "BENAR: つくる ことが できます benar: bentuk kamus + ことが できます."
    ]
  },

  // ===== Kata keterangan & dialog =====
  "b18-41": {
    qa: "なかなか + bentuk negatif berarti 'tidak kunjung/susah ~'.",
    oe: [
      "SALAH: ぜひ dipakai pada kalimat positif berisi harapan atau ajakan.",
      "BENAR: なかなか cocok dengan できません untuk makna 'tidak kunjung bisa'.",
      "SALAH: とても tidak menyatakan kesulitan pada kalimat negatif ini.",
      "SALAH: だいたい berarti 'kira-kira/sebagian besar', tidak cocok di sini."
    ]
  },
  "b18-42": {
    qa: "なかなか wajib berpasangan dengan bentuk negatif, jadi できません.",
    oe: [
      "SALAH: できます positif, bertentangan dengan なかなか.",
      "SALAH: できました positif lampau, tidak menyatakan kesulitan.",
      "BENAR: できません negatif sesuai aturan なかなか.",
      "SALAH: します bukan bentuk kemampuan dan tidak berpasangan dengan なかなか."
    ]
  },
  "b18-43": {
    qa: "ぜひ dipakai untuk keinginan atau ajakan positif seperti ～たいです.",
    oe: [
      "SALAH: なかなか dipakai dengan negatif, bukan いきたいです.",
      "SALAH: あまり dipakai dengan bentuk negatif.",
      "SALAH: ぜんぜん dipakai dengan bentuk negatif.",
      "BENAR: ぜひ menegaskan keinginan 'sangat ingin pergi'."
    ]
  },
  "b18-47": {
    qa: "へえ adalah ungkapan kagum saat mendengar informasi baru yang menarik.",
    oe: [
      "SALAH: おだいじに dipakai untuk mendoakan orang sakit.",
      "SALAH: どうしましたか menanyakan ada masalah apa.",
      "SALAH: ざんねんです menyatakan rasa sayang atau kecewa.",
      "BENAR: へえ menunjukkan kagum sebelum komentar おもしろいですね."
    ]
  },
  "b18-50": {
    qa: "それから menghubungkan informasi tambahan: 'lalu/selain itu'.",
    oe: [
      "SALAH: なかなか harus diikuti negatif, sedangkan kalimat ini positif.",
      "SALAH: まえに menyatakan urutan 'sebelum', bukan tambahan informasi.",
      "BENAR: それから menambahkan informasi kemampuan setelah hobi.",
      "SALAH: ほんとうですか adalah pertanyaan, tidak menyambung dua pernyataan."
    ]
  },
  "b18-92": {
    qa: "なかなか + negatif (わかりません) berarti 'tidak kunjung/susah dipahami'.",
    oe: [
      "BENAR: なかなか berpasangan dengan わかりません untuk menyatakan kesulitan.",
      "SALAH: ぜひ dipakai pada kalimat positif berisi harapan atau ajakan.",
      "SALAH: とくに berarti 'terutama', tidak menyatakan kesulitan.",
      "SALAH: だいたい berarti 'kira-kira', tidak cocok dengan negatif ini."
    ]
  },
  "b18-93": {
    qa: "なかなか wajib diikuti bentuk negatif, jadi ことが できません.",
    oe: [
      "SALAH: できます positif, tidak berpasangan dengan なかなか.",
      "BENAR: できません negatif sesuai aturan なかなか.",
      "SALAH: できました positif lampau, tidak menyatakan kesulitan.",
      "SALAH: したいです menyatakan keinginan, bukan kesulitan yang gagal."
    ]
  },
  "b18-94": {
    qa: "Ajakan positif ～て ください memakai ぜひ untuk menegaskan.",
    oe: [
      "SALAH: なかなか dipakai dengan bentuk negatif.",
      "SALAH: あまり dipakai dengan bentuk negatif.",
      "SALAH: ぜんぜん dipakai dengan bentuk negatif.",
      "BENAR: ぜひ menegaskan ajakan 'pastikan pergi'."
    ]
  },
  "b18-99": {
    qa: "ほんとうですか ('Benarkah?') natural sebelum ぜひ いきたいです saat mendengar kabar menarik.",
    oe: [
      "SALAH: なかなか butuh bentuk negatif.",
      "SALAH: どうしましたか menanyakan masalah, tidak cocok dengan kabar menyenangkan.",
      "BENAR: ほんとうですか menanyakan kepastian sebelum menyatakan keinginan pergi.",
      "SALAH: おだいじに dipakai untuk orang sakit."
    ]
  },
  "b18-100": {
    qa: "くる まえに = 'sebelum datang', dan なかなか できません = 'tidak kunjung bisa'.",
    oe: [
      "SALAH: 'setelah datang dan sudah lancar' bertentangan dengan できません.",
      "SALAH: まえに di sini bukan 'sebelum pulang', dan tidak ada makna 'harus'.",
      "SALAH: kalimat justru menyatakan sudah belajar sebelum datang ke Jepang.",
      "BENAR: sebelum datang sudah belajar, tetapi belum kunjung lancar berbicara."
    ]
  },

  // ===== Kosakata Bab 18 (11 soal) =====
  "b18-24": {
    qa: "げんきん berarti uang tunai.",
    oe: [
      "SALAH: 'kartu kredit' adalah クレジットカード, bukan げんきん.",
      "SALAH: 'buku harian' adalah にっき, bukan げんきん.",
      "BENAR: げんきん berarti uang tunai.",
      "SALAH: 'kunci mobil' memakai かぎ, bukan げんきん."
    ]
  },
  "b18-32": {
    qa: "ふるい とけいを あつめる ことです berarti mengoleksi/mengumpulkan jam tua.",
    oe: [
      "SALAH: 'memperbaiki' adalah なおします, bukan あつめます.",
      "SALAH: 'menjual' adalah うります, bukan あつめます.",
      "SALAH: 'membuang' adalah すてます, bukan あつめます.",
      "BENAR: あつめます berarti mengumpulkan atau mengoleksi jam tua."
    ]
  },
  "b18-44": {
    qa: "Jabatan tertinggi direktur utama / presiden direktur adalah しゃちょう.",
    oe: [
      "BENAR: しゃちょう berarti presiden direktur / direktur utama.",
      "SALAH: かいちょう berarti ketua umum/ketua dewan, di luar urutan inti Bab 18.",
      "SALAH: しゃいん berarti karyawan perusahaan biasa, bukan pimpinan tertinggi.",
      "SALAH: てんいん berarti pelayan toko, bukan jabatan pimpinan perusahaan."
    ]
  },
  "b18-45": {
    qa: "けんがくします berarti meninjau atau berkunjung untuk belajar.",
    oe: [
      "SALAH: 'memperbaiki mesin' memakai なおします, bukan けんがくします.",
      "BENAR: けんがくします berarti berkunjung untuk meninjau / belajar di lokasi.",
      "SALAH: 'memesan' memakai ちゅうもんします / よやくします, bukan けんがくします.",
      "SALAH: 'menyetir' adalah うんてんします, bukan けんがくします."
    ]
  },
  "b18-46": {
    qa: "どうぶつ berarti hewan dan うま berarti kuda.",
    oe: [
      "SALAH: 'bunga' adalah はな dan tumbuhan adalah しょくぶつ, bukan どうぶつ / うま.",
      "SALAH: 'peternakan' dan 'sapi' (うし) bukan arti dari どうぶつ / うま.",
      "SALAH: 'burung' adalah とり dan 'ikan' adalah さかな, bukan どうぶつ / うま.",
      "BENAR: どうぶつ berarti hewan dan うま berarti kuda."
    ]
  },
  "b18-48": {
    qa: "とくに berarti 'terutama / khususnya'.",
    oe: [
      "BENAR: とくに berarti 'terutama / khususnya'.",
      "SALAH: 'sebentar lagi' adalah もうすぐ, bukan とくに.",
      "SALAH: 'sekali pun tidak' adalah いちども + negatif, bukan とくに.",
      "SALAH: 'berangsur-angsur' adalah だんだん, bukan とくに."
    ]
  },
  "b18-49": {
    qa: "Kata yang berarti 'membuang' adalah すてます.",
    oe: [
      "SALAH: あつめます berarti mengumpulkan, bukan membuang.",
      "BENAR: すてます berarti membuang.",
      "SALAH: かえます berarti menukar/mengganti, bukan membuang.",
      "SALAH: あらいます berarti mencuci, bukan membuang."
    ]
  },
  "b18-95": {
    qa: "おいのり berarti doa (おいのりを します = berdoa).",
    oe: [
      "SALAH: 'olahraga' adalah スポーツ / うんどう, bukan おいのり.",
      "SALAH: 'mandi' memakai シャワーを あびます, bukan おいのり.",
      "BENAR: おいのり berarti doa.",
      "SALAH: 'buku harian' adalah にっき, bukan おいのり."
    ]
  },
  "b18-96": {
    qa: "にっき berarti buku harian dan かえます berarti menukar/mengganti.",
    oe: [
      "BENAR: にっき adalah buku harian dan かえます adalah menukar/mengganti.",
      "SALAH: 'surat kabar' adalah しんぶん dan 'mengembalikan' adalah かえします.",
      "SALAH: 'uang tunai' adalah げんきん dan 'membuang' adalah すてます.",
      "SALAH: peternakan bukan arti dari にっき, dan 'mencuci' adalah あらいます."
    ]
  },
  "b18-97": {
    qa: "ふるさと berarti kampung halaman dan インターネット berarti internet.",
    oe: [
      "SALAH: 'pabrik' adalah こうじょう dan 'televisi' adalah テレビ.",
      "BENAR: ふるさと berarti kampung halaman dan インターネット berarti internet.",
      "SALAH: 'taman' adalah こうえん dan 'kantor pos' adalah ゆうびんきょく.",
      "SALAH: 'kuil' adalah じんじゃ / おてら dan 'surat kabar' adalah しんぶん."
    ]
  },
  "b18-98": {
    qa: "メートル berarti meter (satuan panjang).",
    oe: [
      "SALAH: 'menit' adalah ふん / ぷん, bukan メートル.",
      "SALAH: 'kali' adalah かい, bukan メートル.",
      "SALAH: 'orang' adalah にん, bukan メートル.",
      "BENAR: メートル berarti meter."
    ]
  }
};

const FURIGANA_PAIR_RE = /([0-9０-９,]*[\u4e00-\u9faf々ヶ]+)\[([\u3040-\u309f\u30a0-\u30ffー]+)\]/g;
function hasBareKanji(str) {
  const stripped = String(str || "").replace(FURIGANA_PAIR_RE, "");
  return /[\u4e00-\u9faf々ヶ]/.test(stripped);
}

const data = JSON.parse(readFileSync(file, "utf8"));
const byId = new Map(data.map((q) => [q.id, q]));
const errors = [];
let applied = 0;

for (const [id, entry] of Object.entries(DATA)) {
  const q = byId.get(id);
  if (!q) {
    errors.push(`${id}: id tidak ditemukan`);
    continue;
  }
  if (!Array.isArray(q.options) || q.options.length !== 4) {
    errors.push(`${id}: options harus 4`);
    continue;
  }
  if (!Array.isArray(entry.oe) || entry.oe.length !== 4) {
    errors.push(`${id}: oe harus 4`);
    continue;
  }
  if (typeof entry.qa !== "string" || !entry.qa.trim()) {
    errors.push(`${id}: qa kosong`);
    continue;
  }
  const texts = [entry.qa, ...entry.oe];
  texts.forEach((t, i) => {
    if (typeof t !== "string" || !t.trim()) errors.push(`${id}: teks ${i} kosong`);
    if (hasBareKanji(t)) errors.push(`${id}: kanji telanjang di teks ${i}`);
  });
  q.quickAnswer = entry.qa;
  q.optionExplains = entry.oe.slice();
  applied++;
}

if (errors.length) {
  console.error("GAGAL:");
  errors.forEach((e) => console.error("  - " + e));
  process.exit(1);
}

writeFileSync(file, JSON.stringify(data, null, 2) + "\n", "utf8");
console.log(`Diterapkan: ${applied} soal pada ${file}`);
