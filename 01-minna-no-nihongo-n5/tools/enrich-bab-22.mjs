import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const dataDir = join(root, "web", "data", "bank");
const jsonPath = join(dataDir, "bab-22.json");

// Hanya soal NON-KOSAKATA (badge tidak mengandung "Kosakata").
const DATA = {
  "b22-13": {
    qa: "Pakaian bagian atas seperti セーター memakai kata kerja きます, dan bentuk ～ている-nya adalah きている.",
    oe: [
      "BENAR: セーター termasuk pakaian tubuh bagian atas, sehingga kata kerjanya きます dan bentuk sedang memakainya きている.",
      "SALAH: はきます dipakai untuk pakaian bagian bawah seperti ズボン atau くつ, bukan セーター.",
      "SALAH: かぶります dipakai untuk ぼうし (topi), tidak untuk セーター.",
      "SALAH: かけます dipakai untuk めがね atau aksesoris yang digantungkan, bukan セーター."
    ]
  },
  "b22-14": {
    qa: "Pakaian bagian bawah seperti ズボン memakai はきます sehingga bentuk ～ている-nya はいている.",
    oe: [
      "SALAH: きている dipakai untuk pakaian bagian atas, padahal ズボン dipakai di kaki.",
      "BENAR: ズボン termasuk pakaian bagian bawah, jadi kata kerjanya はきます dan menjadi はいている.",
      "SALAH: している dipakai untuk ネクタイ atau aksesoris, bukan ズボン.",
      "SALAH: かぶっている hanya untuk topi (ぼうし), bukan celana."
    ]
  },
  "b22-15": {
    qa: "Kacamata (めがね) memakai kata kerja かけます, sehingga bentuk ～ている-nya かけている.",
    oe: [
      "SALAH: かぶっている dipakai untuk topi, bukan kacamata.",
      "SALAH: きている dipakai untuk baju, bukan kacamata.",
      "BENAR: めがね memakai かけます dan bentuk sedang memakainya adalah かけている.",
      "SALAH: はいている dipakai untuk celana atau sepatu, bukan kacamata."
    ]
  },
  "b22-16": {
    qa: "Dasi dan aksesoris seperti ネクタイ memakai kata kerja します, bentuk ～ている-nya している.",
    oe: [
      "SALAH: きている dipakai untuk baju, bukan dasi.",
      "SALAH: かぶっている dipakai untuk topi, bukan dasi.",
      "SALAH: かけている dipakai untuk kacamata, bukan dasi.",
      "BENAR: ネクタイ termasuk aksesoris sehingga memakai します dan menjadi している."
    ]
  },
  "b22-17": {
    qa: "かぶります adalah kata kerja Kelompok I berakhiran -り, sehingga bentuk -te-nya かぶって.",
    oe: [
      "BENAR: かぶります termasuk Kelompok I dengan akhiran り, dan bentuk -te-nya かぶって.",
      "SALAH: かぶいて salah karena akhiran り tidak berubah menjadi い pada bentuk -te.",
      "SALAH: かぶりて keliru; kata kerja Kelompok I tidak memakai て langsung setelah り.",
      "SALAH: かぶて kehilangan bunyi り sehingga bentuknya tidak sah."
    ]
  },
  "b22-18": {
    qa: "きます 'memakai baju' adalah kata kerja Kelompok II, jadi bentuk -te-nya きて.",
    oe: [
      "SALAH: きって berasal dari きります (memotong), bukan dari きます (memakai).",
      "BENAR: きます Kelompok II hanya membuang ます lalu menambah て, sehingga menjadi きて.",
      "SALAH: きいて berasal dari ききます (mendengar), bukan きます.",
      "SALAH: きんで bukan bentuk -te dari きます dan tidak sah untuk kata kerja ini."
    ]
  },
  "b22-19": {
    qa: "Sepatu (くつ) memakai はきます Kelompok I, dan bentuk -te-nya はいて.",
    oe: [
      "SALAH: きて dipakai untuk baju bagian atas, bukan sepatu.",
      "SALAH: かぶって dipakai untuk topi, bukan sepatu.",
      "BENAR: くつ memakai はきます dan bentuk -te dari はきます adalah はいて.",
      "SALAH: かけて dipakai untuk kacamata, bukan sepatu."
    ]
  },
  "b22-20": {
    qa: "Untuk ciri orang yang sedang memakai pakaian, スーツ memakai きます dan dibentuk ～ている menjadi きている ひと.",
    oe: [
      "SALAH: きる ひと berarti orang yang akan memakai, bukan yang sedang memakainya.",
      "SALAH: はいている hanya untuk pakaian bagian bawah, padahal スーツ memakai きます.",
      "SALAH: かけている dipakai untuk kacamata, bukan setelan jas.",
      "BENAR: スーツ memakai きます dan bentuk ～ている menunjukkan keadaan sedang memakainya."
    ]
  },
  "b22-21": {
    qa: "Kondisi sekarang sedang berkacamata dinyatakan dengan ～ている, yaitu かけている ひと.",
    oe: [
      "BENAR: かけている menyatakan keadaan sekarang kacamata sedang terpasang di wajah.",
      "SALAH: かける adalah bentuk kamus 'akan memakai', belum menunjukkan keadaan sekarang.",
      "SALAH: かけた berarti tadi atau sempat memakai, bukan kondisi saat ini.",
      "SALAH: かけない berarti tidak memakai, kebalikan dari yang ditanyakan."
    ]
  },
  "b22-22": {
    qa: "スカート dipakai di bagian bawah sehingga berpasangan dengan はきます, bukan きます.",
    oe: [
      "BUKAN KUNCI: ぼうしを かぶります benar karena topi memakai かぶります.",
      "KUNCI: スカートを きます salah karena rok dipakai di bagian bawah sehingga harus はきます.",
      "BUKAN KUNCI: めがねを かけます benar karena kacamata memakai かけます.",
      "BUKAN KUNCI: ネクタイを します benar karena dasi termasuk aksesoris yang memakai します."
    ]
  },
  "b22-23": {
    qa: "Subjek di dalam anak kalimat penjelas kata benda wajib memakai が, bukan は.",
    oe: [
      "SALAH: は tidak boleh dipakai untuk subjek di dalam anak kalimat penjelas ini.",
      "SALAH: を menandai objek, padahal はは adalah pelaku yang membuat.",
      "BENAR: ははが つくった membentuk anak kalimat penjelas, dan subjeknya memakai が.",
      "SALAH: で menandai tempat atau alat, bukan pelaku pembuat."
    ]
  },
  "b22-24": {
    qa: "Kata kerja di depan kata benda penjelas memakai Bentuk Biasa tanpa の, sehingga かった ケーキ.",
    oe: [
      "SALAH: かいました adalah bentuk sopan dan tidak boleh menempel langsung pada kata benda dalam anak kalimat.",
      "SALAH: かって adalah bentuk -te, bukan bentuk lampau biasa yang menjelaskan kata benda.",
      "SALAH: かったの salah karena の tidak dipakai setelah kata kerja biasa di posisi ini.",
      "BENAR: かった adalah bentuk lampau biasa yang langsung menjelaskan ケーキ."
    ]
  },
  "b22-25": {
    qa: "Bentuk kamus menempel langsung pada kata benda, dan sebelum です tidak boleh ada partikel tambahan.",
    oe: [
      "BENAR: たべる レストラン tepat karena bentuk kamus langsung menjelaskan kata benda.",
      "SALAH: たべます adalah bentuk sopan yang tidak dipakai di dalam anak kalimat penjelas.",
      "SALAH: たべる レストランを salah karena を membuat kalimat tidak selesai sebelum です.",
      "SALAH: たべる レストランが salah karena partikel が berlebih sebelum です."
    ]
  },
  "b22-26": {
    qa: "Kata sifat-な yang menjelaskan kata benda memakai な, sehingga しずかな まち.",
    oe: [
      "SALAH: しずかだ tidak bisa langsung di depan kata benda; だ harus diganti な.",
      "BENAR: しずかな まち tepat karena KS-な memakai な saat menjelaskan kata benda.",
      "SALAH: しずか tanpa な tidak cukup untuk menjelaskan kata benda.",
      "SALAH: しずかの salah karena の bukan penghubung untuk KS-な."
    ]
  },
  "b22-27": {
    qa: "Kata benda yang menjelaskan kata benda lain disambung dengan の, bukan だ atau な.",
    oe: [
      "SALAH: アメリカじんだ tidak dipakai karena だ tidak bisa menempel langsung pada kata benda penjelas.",
      "SALAH: アメリカじんな salah karena な hanya untuk kata sifat-な.",
      "BENAR: アメリカじんの ひと tepat karena kata benda disambung dengan の.",
      "SALAH: アメリカじん ひと tanpa の tidak gramatikal."
    ]
  },
  "b22-28": {
    qa: "Bentuk negatif biasa KS-い (おいしくない) langsung dapat menjelaskan kata benda.",
    oe: [
      "SALAH: おいしくないだ salah karena だ tidak ditambahkan pada KS-い negatif.",
      "SALAH: おいしくなくて adalah bentuk -te untuk menyambung, bukan penjelas akhir sebelum kata benda.",
      "SALAH: おいしくありません adalah bentuk sopan yang tidak dipakai di anak kalimat penjelas.",
      "BENAR: おいしくない adalah bentuk negatif biasa KS-い yang langsung menjelaskan やさい."
    ]
  },
  "b22-29": {
    qa: "Bentuk biasa lampau ～ていた (すんでいた) langsung menjelaskan kata benda.",
    oe: [
      "BENAR: すんでいた adalah bentuk biasa lampau dari すんで いました dan langsung menjelaskan うち.",
      "SALAH: すんでいる menyatakan sekarang, bukan keadaan dulu.",
      "SALAH: すんでいました adalah bentuk sopan yang tidak boleh di depan kata benda penjelas.",
      "SALAH: すんでいて adalah bentuk -te, bukan penjelas akhir."
    ]
  },
  "b22-30": {
    qa: "Karena peristiwanya kemarin, kata kerja memakai bentuk lampau biasa とった sebelum kata benda.",
    oe: [
      "SALAH: とる adalah bentuk kamus untuk kejadian sekarang atau akan datang.",
      "BENAR: とった adalah bentuk lampau biasa yang sesuai dengan きのう dan menjelaskan しゃしん.",
      "SALAH: とりました adalah bentuk sopan yang tidak boleh di dalam anak kalimat.",
      "SALAH: とっている menyatakan sedang berlangsung, bukan kejadian kemarin yang selesai."
    ]
  },
  "b22-31": {
    qa: "いった ことが ある berarti 'pernah pergi', dan frasa itu menjelaskan ひと dalam ひとは だれですか.",
    oe: [
      "SALAH: Ini menafsirkan 'sedang menuju', padahal いった ことが ある berarti pengalaman pernah pergi.",
      "SALAH: Kalimat tidak menanyakan waktu, melainkan menanyakan siapa orangnya.",
      "BENAR: いった ことが ある berarti pernah pergi, dan kalimat menanyakan siapa orang yang pernah ke Tembok Besar Tiongkok.",
      "SALAH: Tidak ada たい (ingin) dalam kalimat, jadi bukan 'ingin pergi'."
    ]
  },
  "b22-32": {
    qa: "ほしい adalah kata sifat-い, sehingga langsung menempel pada もの untuk menyatakan keinginan sekarang.",
    oe: [
      "SALAH: ほしいだ salah karena だ tidak dipakai setelah KS-い.",
      "SALAH: ほしかった menyatakan keinginan lampau, padahal kalimat memakai いま.",
      "SALAH: ほしくて adalah bentuk -te untuk menyambung, bukan penjelas akhir.",
      "BENAR: ほしい langsung menjelaskan もの dan sesuai dengan いま."
    ]
  },
  "b22-33": {
    qa: "Kebiasaan dengan よく memakai bentuk kamus di depan kata benda, sehingga する スポーツ.",
    oe: [
      "BENAR: する adalah bentuk kamus yang tepat untuk kebiasaan 'sering melakukan'.",
      "SALAH: します adalah bentuk sopan yang tidak dipakai di dalam anak kalimat penjelas.",
      "SALAH: した menyatakan lampau, padahal よく menunjukkan kebiasaan sekarang.",
      "SALAH: するな adalah bentuk larangan, bukan penjelas kata benda."
    ]
  },
  "b22-34": {
    qa: "Bentuk kamus いく ひと berarti orang yang akan pergi, sedangkan いった sudah pergi dan いっている sedang pergi.",
    oe: [
      "SALAH: いった ひと berarti orang yang sudah pergi, bukan yang akan pergi.",
      "BENAR: いく ひと memakai bentuk kamus yang menyatakan akan pergi.",
      "SALAH: いっている ひと berarti sedang pergi atau sedang berada di sana.",
      "SALAH: いかない ひと berarti orang yang tidak pergi."
    ]
  },
  "b22-35": {
    qa: "Kata benda inti ada di akhir, sehingga ちちが はたらいて いる かいしゃ berarti perusahaan tempat ayah bekerja sekarang.",
    oe: [
      "SALAH: Ini membalik struktur; yang dijelaskan adalah かいしゃ, bukan ちち.",
      "SALAH: はたらいて いる menyatakan sekarang, bukan pekerjaan dulu.",
      "BENAR: Kata benda inti かいしゃ dijelaskan oleh ちちが はたらいて いる, jadi perusahaan tempat ayah bekerja sekarang.",
      "SALAH: Tidak ada kata kerja 'mengunjungi' dalam kalimat."
    ]
  },
  "b22-36": {
    qa: "Kata kerja yang menjelaskan sifat atau fungsi benda memakai bentuk kamus, sehingga つくる ロボット.",
    oe: [
      "SALAH: つくります adalah bentuk sopan yang tidak dipakai di dalam anak kalimat.",
      "SALAH: つくって adalah bentuk -te, bukan penjelas akhir sebelum kata benda.",
      "SALAH: つくり adalah bentuk dasar ます yang tidak bisa langsung menjelaskan kata benda.",
      "BENAR: つくる adalah bentuk kamus yang tepat untuk menjelaskan fungsi ロボット."
    ]
  },
  "b22-37": {
    qa: "Kata sifat-い terakhir sebelum kata benda kembali ke bentuk kamus tanpa -て, sehingga ちかい へや.",
    oe: [
      "BENAR: ちかい adalah bentuk kamus KS-い yang tepat sebagai penjelas terakhir sebelum へや.",
      "SALAH: ちかいだ salah karena だ tidak dipakai setelah KS-い.",
      "SALAH: ちかくて adalah bentuk -te; karena sudah ada あかるくて, penjelas terakhir harus bentuk kamus.",
      "SALAH: ちかかった menyatakan lampau, padahal yang diminta kamar sekarang."
    ]
  },
  "b22-38": {
    qa: "じょうず adalah kata sifat-な, sehingga di depan kata benda memakai な: じょうずな ともだち.",
    oe: [
      "SALAH: じょうずだ tidak bisa langsung di depan kata benda; だ harus diganti な.",
      "BENAR: じょうずな ともだち tepat karena KS-な memakai な sebagai penjelas.",
      "SALAH: じょうずの salah karena の bukan penghubung KS-な.",
      "SALAH: じょうず tanpa な tidak cukup menjelaskan kata benda."
    ]
  },
  "b22-39": {
    qa: "Karena ada きのう, bentuk negatif lampau biasa しなかった dipakai sebelum kata benda.",
    oe: [
      "SALAH: しない adalah negatif sekarang, tidak sesuai dengan きのう.",
      "SALAH: しませんでした adalah bentuk sopan yang tidak dipakai di anak kalimat.",
      "BENAR: しなかった adalah negatif lampau biasa yang sesuai dengan きのう.",
      "SALAH: しなかっただ salah karena だ tidak ditambahkan setelah bentuk biasa."
    ]
  },
  "b22-40": {
    qa: "Di dalam anak kalimat pendek, partikel subjek が boleh diganti dengan の.",
    oe: [
      "SALAH: を menandai objek, bukan subjek.",
      "SALAH: は tidak boleh menggantikan subjek di dalam anak kalimat penjelas.",
      "SALAH: で menandai tempat atau alat, bukan subjek.",
      "BENAR: の di sini sama fungsinya dengan が sebagai penanda subjek."
    ]
  },
  "b22-41": {
    qa: "Di depan じかん, やくそく, dan ようじ, kata kerja selalu memakai bentuk kamus.",
    oe: [
      "BENAR: よむ adalah bentuk kamus yang wajib sebelum じかん.",
      "SALAH: よみます adalah bentuk sopan yang tidak boleh sebelum じかん.",
      "SALAH: よんで adalah bentuk -te, bukan bentuk kamus.",
      "SALAH: よんだ adalah bentuk lampau, padahal pola ini memakai bentuk kamus."
    ]
  },
  "b22-42": {
    qa: "Pola 'ada janji untuk melakukan' memakai bentuk kamus + やくそくが あります.",
    oe: [
      "SALAH: みます adalah bentuk sopan yang tidak dipakai dalam pola ini.",
      "BENAR: みる adalah bentuk kamus yang tepat sebelum やくそく.",
      "SALAH: みて adalah bentuk -te, bukan bentuk kamus.",
      "SALAH: みた adalah bentuk lampau, bukan bentuk kamus yang diminta pola."
    ]
  },
  "b22-43": {
    qa: "Di depan ようじ (urusan untuk ~), kata kerja memakai bentuk kamus: いく ようじが あります.",
    oe: [
      "SALAH: いきます adalah bentuk sopan yang tidak dipakai sebelum ようじ.",
      "SALAH: いって adalah bentuk -te, bukan bentuk kamus.",
      "BENAR: いく adalah bentuk kamus yang tepat sebelum ようじ.",
      "SALAH: いった adalah bentuk lampau, bukan bentuk kamus."
    ]
  },
  "b22-44": {
    qa: "Untuk keperluan resmi seperti pergi ke balai kota, kata benda yang tepat adalah ようじ (urusan).",
    oe: [
      "SALAH: おしいれ berarti lemari dinding, tidak berhubungan dengan keperluan bepergian.",
      "SALAH: つごう berarti keadaan atau ketersediaan waktu, bukan urusan yang harus dilakukan.",
      "SALAH: やちん berarti uang sewa, bukan urusan.",
      "BENAR: ようじ berarti urusan atau keperluan, cocok untuk pergi ke balai kota."
    ]
  },
  "b22-45": {
    qa: "Anak kalimat penjelas yang benar memakai subjek が, bentuk biasa, dan tanpa partikel tambahan sebelum です.",
    oe: [
      "KUNCI: Kalimat ini benar karena memakai サントスさんが, bentuk lampau biasa かった, dan tanpa partikel tambahan.",
      "BUKAN KUNCI: Kalimat ini salah karena memakai は sebagai subjek anak kalimat.",
      "BUKAN KUNCI: Kalimat ini salah karena ada が berlebih sebelum です.",
      "BUKAN KUNCI: Kalimat ini salah karena menyisipkan の setelah つくった."
    ]
  },
  "b22-46": {
    qa: "にぎやか adalah kata sifat-な, sehingga di depan kata benda wajib memakai な, bukan だ.",
    oe: [
      "BUKAN KUNCI: Kalimat ini benar karena topi memakai かぶっている dan bentuknya tepat.",
      "KUNCI: Kalimat ini salah karena にぎやかだ tidak bisa langsung di depan まち; seharusnya にぎやかな まち.",
      "BUKAN KUNCI: Kalimat ini benar karena あう やくそく memakai bentuk kamus.",
      "BUKAN KUNCI: Kalimat ini benar karena かった (lampau biasa) menjelaskan コート."
    ]
  },
  "b22-47": {
    qa: "おしいれが あって, やちんが あまり たかくない, dan さがして います menunjukkan sedang mencari apartemen murah yang punya lemari dinding.",
    oe: [
      "SALAH: Kalimat tidak menyatakan sudah tinggal dan tidak menyebut sewa mahal.",
      "SALAH: Tidak ada kata kerja membersihkan; さがして います berarti sedang mencari.",
      "BENAR: Ketiga bagian kalimat sesuai: punya lemari dinding, sewa tidak terlalu mahal, dan sedang mencari.",
      "SALAH: Tidak ada ほしい dan justru disebut punya おしいれ."
    ]
  },
  "b22-48": {
    qa: "とっている ひと adalah orang yang sedang memotret, dan わたしの あに menjelaskan siapa orang itu.",
    oe: [
      "SALAH: Kalimat menyatakan kakak sedang memotret, bukan akan memotret orang.",
      "SALAH: とっている menyatakan sedang, bukan sudah selesai.",
      "SALAH: Yang menjadi subjek adalah ひと, bukan しゃしん.",
      "BENAR: とっている ひと berarti orang yang sedang memotret, dan orang itu adalah kakak laki-laki saya."
    ]
  },
  "b22-49": {
    qa: "Meski kalimat lampau, kata kerja di depan じかん tetap bentuk kamus: でんわする じかん.",
    oe: [
      "BENAR: でんわする adalah bentuk kamus yang benar sebelum じかん, dan ありませんでした membuat kalimat lampau.",
      "SALAH: でんわした salah karena di depan じかん harus bentuk kamus.",
      "SALAH: でんわして adalah bentuk -te dan tidak menyambung dengan benar ke じかん.",
      "SALAH: でんわします adalah bentuk sopan yang tidak boleh sebelum じかん."
    ]
  },
  "b22-50": {
    qa: "かります adalah Kelompok II, sehingga bentuk lampaunya かりた dan langsung menempel pada ほん.",
    oe: [
      "SALAH: かりる adalah bentuk kamus, padahal peristiwanya minggu lalu.",
      "BENAR: かりた adalah bentuk lampau biasa Kelompok II yang tepat menjelaskan ほん.",
      "SALAH: かりった salah karena かります tidak mengalami perubahan bunyi konsonan ganda.",
      "SALAH: かりた ほんが です salah karena ada が berlebih sebelum です."
    ]
  },
  "b22-51": {
    qa: "Kondisi negatif yang sedang berlangsung di depan kata benda memakai bentuk biasa ～ていない.",
    oe: [
      "SALAH: かけないだ salah karena だ tidak ditambahkan setelah bentuk negatif.",
      "SALAH: かけていません adalah bentuk sopan yang tidak dipakai di anak kalimat.",
      "BENAR: かけていない adalah bentuk biasa negatif ～ていない yang menjelaskan ひと.",
      "SALAH: かぶっていない memakai kata kerja untuk topi, bukan kacamata."
    ]
  },
  "b22-52": {
    qa: "Keadaan sedang berdiri dinyatakan dengan bentuk biasa ～ている: たっている ひと.",
    oe: [
      "BENAR: たっている menyatakan orang yang sedang berdiri dan langsung menjelaskan ひと.",
      "SALAH: たちます adalah bentuk sopan yang tidak dipakai di anak kalimat.",
      "SALAH: たって adalah bentuk -te, bukan penjelas akhir sebelum kata benda.",
      "SALAH: たっているだ salah karena だ tidak dipakai setelah bentuk biasa."
    ]
  },
  "b22-53": {
    qa: "こどもが いない menjelaskan いえ, sehingga berarti rumah yang tidak ada anaknya.",
    oe: [
      "SALAH: Tidak ada makna larangan masuk dalam kalimat.",
      "SALAH: Yang dijelaskan adalah いえ, bukan こども.",
      "SALAH: いない menyatakan tidak ada sekarang, bukan pengalaman dulu.",
      "BENAR: こどもが いない menjelaskan いえ, jadi rumah yang tidak memiliki anak."
    ]
  },
  "b22-54": {
    qa: "だれも dengan predikat negatif すんでいない berarti tidak ada siapa pun yang tinggal.",
    oe: [
      "SALAH: だれも ～ない berarti tidak ada seorang pun, bukan semua orang.",
      "BENAR: だれも すんでいない menjelaskan アパート sebagai apartemen yang tidak ditinggali siapa pun.",
      "SALAH: Tidak ada bentuk keinginan たい dalam kalimat.",
      "SALAH: Yang dijelaskan adalah アパート, bukan orang."
    ]
  },
  "b22-55": {
    qa: "Karena ada きのう, kata kerja memakai bentuk lampau biasa つくった sebelum りょうり.",
    oe: [
      "SALAH: つくる adalah bentuk kamus untuk sekarang atau akan datang.",
      "SALAH: つくりました adalah bentuk sopan yang tidak dipakai di anak kalimat.",
      "BENAR: つくった adalah bentuk lampau biasa yang sesuai dengan きのう.",
      "SALAH: つくって adalah bentuk -te, bukan penjelas akhir."
    ]
  },
  "b22-56": {
    qa: "つかいます berakhiran -います sehingga bentuk negatifnya つかわない, dan langsung menjelaskan ことば.",
    oe: [
      "BENAR: つかわない adalah bentuk negatif biasa yang benar dari つかいます.",
      "SALAH: つかいな bukan bentuk negatif; bentuk itu tidak sah di posisi ini.",
      "SALAH: つかいません adalah bentuk sopan yang tidak dipakai di anak kalimat.",
      "SALAH: つかない berasal dari つく, bukan dari つかいます."
    ]
  },
  "b22-57": {
    qa: "Bentuk negatif biasa KS-い とおい adalah とおくない, dan langsung menjelaskan ところ.",
    oe: [
      "SALAH: とおいじゃない salah karena KS-い tidak memakai じゃない.",
      "SALAH: とおくありません adalah bentuk sopan yang tidak dipakai di anak kalimat.",
      "SALAH: とおくなくて adalah bentuk -te, bukan penjelas akhir.",
      "BENAR: とおくない adalah negatif biasa KS-い yang tepat sebelum ところ."
    ]
  },
  "b22-58": {
    qa: "きれい adalah kata sifat-な, sehingga negatif biasanya きれいじゃない dan tanpa な di depan kata benda.",
    oe: [
      "SALAH: きれいなくない salah karena menambahkan な pada bentuk negatif.",
      "BENAR: きれいじゃない adalah negatif biasa KS-な yang langsung menjelaskan アパート.",
      "SALAH: きれいじゃありません adalah bentuk sopan yang tidak dipakai di anak kalimat.",
      "SALAH: きれいくない salah karena きれい bukan KS-い."
    ]
  },
  "b22-59": {
    qa: "KS-な lampau biasa sebelum kata benda memakai だった: しずかだった まち.",
    oe: [
      "SALAH: しずかでした adalah bentuk sopan yang tidak dipakai di anak kalimat.",
      "SALAH: しずかなった salah karena KS-な tidak berubah seperti KS-い.",
      "BENAR: しずかだった adalah bentuk lampau biasa KS-な yang tepat sebelum まち.",
      "SALAH: しずかだ tidak menyatakan lampau dan tidak bisa langsung menjelaskan kata benda."
    ]
  },
  "b22-60": {
    qa: "Kata benda lampau di depan kata benda lain memakai だった, bukan の.",
    oe: [
      "BENAR: びょうきだった adalah bentuk lampau biasa kata benda yang tepat sebelum がくせい.",
      "SALAH: びょうきの menyatakan keadaan sekarang atau kepemilikan, bukan lampau.",
      "SALAH: びょうきな salah karena な hanya untuk kata sifat-な.",
      "SALAH: びょうきでした adalah bentuk sopan yang tidak dipakai di anak kalimat."
    ]
  },
  "b22-61": {
    qa: "Subjek pelaku di dalam anak kalimat penjelas memakai が, bukan は.",
    oe: [
      "SALAH: は tidak boleh dipakai untuk subjek di dalam anak kalimat penjelas.",
      "BENAR: が menandai ワットさん sebagai subjek dari かいた di dalam anak kalimat.",
      "SALAH: を menandai objek, padahal ワットさん adalah pelaku.",
      "SALAH: に menandai penerima atau tempat, bukan pelaku penulis."
    ]
  },
  "b22-62": {
    qa: "これ sebagai topik kalimat utama memakai は, sedangkan subjek anak kalimat memakai が.",
    oe: [
      "SALAH: Pasangan ini terbalik; これ harus は dan カリナさん harus が.",
      "SALAH: カリナさん tidak boleh memakai は karena ia subjek anak kalimat.",
      "SALAH: を menandai objek, bukan subjek yang menggambar.",
      "BENAR: これは menandai topik utama dan カリナさんが menjadi subjek anak kalimat penjelas."
    ]
  },
  "b22-63": {
    qa: "Seluruh frasa film yang akan ditonton menjadi objek よやくしました, sehingga ditandai を.",
    oe: [
      "SALAH: が akan menjadikannya subjek, padahal ia objek dari よやくしました.",
      "SALAH: に menandai waktu atau penerima, bukan objek pemesanan.",
      "BENAR: を menandai frasa えいが sebagai objek kata kerja よやくしました.",
      "SALAH: で menandai tempat atau alat, bukan objek."
    ]
  },
  "b22-64": {
    qa: "Lokasi keberadaan dengan あります ditandai partikel に.",
    oe: [
      "BENAR: に menandai lokasi keberadaan taman di kota dengan kata kerja あります.",
      "SALAH: を menandai objek, padahal まち adalah lokasi.",
      "SALAH: へ menandai arah menuju, bukan tempat keberadaan.",
      "SALAH: と berarti 'dan/dengan', bukan penanda lokasi."
    ]
  },
  "b22-65": {
    qa: "Tempat berlangsungnya aktivitas makan ditandai partikel で.",
    oe: [
      "SALAH: に menandai tempat keberadaan, bukan tempat berlangsungnya たべましょう.",
      "BENAR: で menandai こうえん sebagai tempat berlangsungnya kegiatan makan.",
      "SALAH: へ menandai arah menuju, bukan tempat melakukan kegiatan.",
      "SALAH: が menandai subjek, bukan tempat."
    ]
  },
  "b22-66": {
    qa: "Objek yang diinginkan dengan ほしいです ditandai partikel が.",
    oe: [
      "SALAH: を tidak dipakai dengan ほしい; ほしい memakai が.",
      "SALAH: に menandai penerima atau lokasi, bukan benda yang diinginkan.",
      "SALAH: で menandai tempat atau alat, bukan objek keinginan.",
      "BENAR: が menandai じしょ sebagai benda yang diinginkan dengan ほしいです."
    ]
  },
  "b22-67": {
    qa: "きむらさん adalah subjek di dalam anak kalimat sehingga memakai が, sedangkan しゃしん menjadi topik utama dengan は.",
    oe: [
      "SALAH: きむらさん bukan objek dan しゃしん bukan kata kerja.",
      "SALAH: Kedua partikel tidak bisa ditukar bebas karena fungsinya berbeda.",
      "BENAR: きむらさん adalah subjek anak kalimat (が) dan しゃしん adalah topik utama kalimat (は).",
      "SALAH: Kata kerja とった tidak mewajibkan は setelah kata benda."
    ]
  },
  "b22-68": {
    qa: "Karena predikatnya tanggal, kata benda yang dijelaskan adalah ひ (hari).",
    oe: [
      "BENAR: ひ berarti hari, cocok dengan predikat tanggal ５がつ １０か.",
      "SALAH: ひと berarti orang, tidak cocok dengan tanggal.",
      "SALAH: ところ berarti tempat, tidak cocok dengan tanggal.",
      "SALAH: もの berarti benda, tidak cocok dengan tanggal."
    ]
  },
  "b22-69": {
    qa: "Karena predikatnya せんせい (orang), kata benda yang dijelaskan adalah ひと.",
    oe: [
      "SALAH: ところ berarti tempat, tidak cocok dengan せんせい.",
      "SALAH: もの berarti benda, bukan orang.",
      "SALAH: こと berarti hal, bukan orang.",
      "BENAR: ひと berarti orang, cocok dengan predikat あたらしい せんせい."
    ]
  },
  "b22-70": {
    qa: "Karena diikuti へ dan りょこうしたいです, kata benda yang tepat adalah ところ (tempat).",
    oe: [
      "SALAH: ひと berarti orang, tidak cocok dengan へ りょこうしたい.",
      "BENAR: ところ berarti tempat, cocok dengan partikel tujuan へ dan keinginan berwisata.",
      "SALAH: じかん berarti waktu, tidak memakai partikel へ.",
      "SALAH: ようじ berarti urusan, bukan tempat tujuan wisata."
    ]
  },
  "b22-71": {
    qa: "コート memakai きます (きて) dan ぼうし memakai かぶります (かぶっている).",
    oe: [
      "SALAH: はいて untuk celana atau sepatu, bukan mantel.",
      "SALAH: かけている untuk kacamata, bukan topi.",
      "BENAR: きて tepat untuk コート dan かぶっている tepat untuk ぼうし.",
      "SALAH: して untuk dasi dan はいている untuk celana, tidak cocok untuk mantel dan topi."
    ]
  },
  "b22-72": {
    qa: "きもの memakai きます Kelompok II, sehingga bentuk -te-nya きて.",
    oe: [
      "BENAR: きもの memakai きます dan bentuk -te Kelompok II adalah きて.",
      "SALAH: きって berasal dari きります (memotong), bukan きます.",
      "SALAH: はいて dipakai untuk pakaian bagian bawah, bukan きもの.",
      "SALAH: かけて dipakai untuk kacamata, bukan きもの."
    ]
  },
  "b22-73": {
    qa: "スーツ memakai きます, dan bentuk lampau sopannya きました.",
    oe: [
      "SALAH: はきました dipakai untuk pakaian bagian bawah, bukan setelan jas.",
      "SALAH: かぶりました dipakai untuk topi, bukan setelan jas.",
      "SALAH: かけました dipakai untuk kacamata, bukan setelan jas.",
      "BENAR: スーツ memakai きます dan bentuk lampau sopannya きました."
    ]
  },
  "b22-74": {
    qa: "Dua KS-い disambung dengan bentuk -te pada yang pertama, dan KS-い terakhir tetap bentuk kamus.",
    oe: [
      "SALAH: ダイニングキッチンだ salah karena だ tidak dipakai sebelum kata benda.",
      "BENAR: やすくて menyambung KS-い pertama dan ちかい tetap bentuk kamus sebelum アパート.",
      "SALAH: ちかくて di akhir membuat penjelas tidak selesai sebelum kata benda.",
      "SALAH: あたらしいで salah karena KS-い disambung dengan くて, bukan で."
    ]
  },
  "b22-77": {
    qa: "Kata kerja sebelum じかん selalu memakai bentuk kamus, sehingga のむ じかん.",
    oe: [
      "SALAH: のみます adalah bentuk sopan yang tidak dipakai sebelum じかん.",
      "SALAH: のんで adalah bentuk -te, bukan bentuk kamus.",
      "SALAH: のんだ adalah bentuk lampau, bukan bentuk kamus.",
      "BENAR: のむ adalah bentuk kamus yang wajib sebelum じかん."
    ]
  },
  "b22-78": {
    qa: "Meski kalimat lampau, kata kerja sebelum やくそく tetap bentuk kamus たべる.",
    oe: [
      "SALAH: たべた adalah bentuk lampau, padahal pola やくそく memakai bentuk kamus.",
      "BENAR: たべる adalah bentuk kamus yang tepat sebelum やくそく meski ありました lampau.",
      "SALAH: たべて adalah bentuk -te, bukan bentuk kamus.",
      "SALAH: たべます adalah bentuk sopan yang tidak dipakai sebelum やくそく."
    ]
  },
  "b22-80": {
    qa: "おとうとが うまれた まち berarti kota tempat adik lahir, dan しずかな ところでした berarti tempat yang sangat tenang.",
    oe: [
      "BENAR: Kalimat menyatakan kota kelahiran adik adalah tempat yang sangat tenang.",
      "SALAH: Kalimat menyebut kota itu tenang, bukan ramai.",
      "SALAH: うまれた berarti lahir, bukan tinggal.",
      "SALAH: Tidak ada たい (ingin) dalam kalimat."
    ]
  },
  "b22-81": {
    qa: "Topi (ぼうし) memakai かぶります, dan keadaan sedang memakainya かぶっている.",
    oe: [
      "SALAH: きている dipakai untuk baju, bukan topi.",
      "SALAH: かぶる adalah bentuk kamus, bukan keadaan sedang memakai.",
      "SALAH: かけている dipakai untuk kacamata, bukan topi.",
      "BENAR: かぶっている menyatakan orang yang sedang memakai topi putih."
    ]
  },
  "b22-82": {
    qa: "Subjek anak kalimat memakai が dan kata kerja lampau biasa つくった langsung menempel pada りょうり tanpa の.",
    oe: [
      "SALAH: あねは salah karena subjek anak kalimat harus memakai が.",
      "BENAR: あねが menandai subjek anak kalimat dan つくった menjelaskan りょうり.",
      "SALAH: つくる adalah bentuk kamus, padahal peristiwanya kemarin.",
      "SALAH: つくったの salah karena の tidak dipakai setelah kata kerja biasa."
    ]
  },
  "b22-83": {
    qa: "Pola urusan untuk melakukan sesuatu memakai bentuk kamus sebelum ようじ.",
    oe: [
      "SALAH: いった adalah bentuk lampau, padahal pola ようじ memakai bentuk kamus.",
      "SALAH: いきます adalah bentuk sopan yang tidak dipakai sebelum ようじ.",
      "BENAR: いく adalah bentuk kamus yang tepat sebelum ようじ.",
      "SALAH: いって adalah bentuk -te dan bukan bentuk kamus yang diminta."
    ]
  },
  "b22-84": {
    qa: "Subjek klausa memakai が, tempat memakai で, dan kata kerja lampau biasa かった menjelaskan くつ.",
    oe: [
      "BENAR: わたしが, パリで, dan かった semuanya tepat untuk anak kalimat penjelas くつ.",
      "SALAH: わたしは salah karena subjek anak kalimat harus memakai が.",
      "SALAH: パリに dan かう salah; tempat membeli memakai で dan peristiwanya lampau.",
      "SALAH: かいました adalah bentuk sopan yang tidak dipakai di anak kalimat."
    ]
  },
  "b22-85": {
    qa: "KS-な disambung dengan bentuk -te しずかで, lalu penjelas terakhir いない tetap bentuk biasa sebelum こうえん.",
    oe: [
      "SALAH: しずかなで salah karena KS-な memakai で, bukan なで.",
      "SALAH: いません adalah bentuk sopan, padahal penjelas terakhir harus bentuk biasa.",
      "SALAH: しずかだ tidak bisa menyambung klausa berikutnya; harus しずかで.",
      "BENAR: しずかで menyambung dua penjelas dan ひとが いない dalam bentuk biasa menjelaskan こうえん."
    ]
  },
  "b22-86": {
    qa: "あげる プレゼント adalah hadiah yang akan diberikan, dan かいに デパートへ いきます berarti pergi ke department store untuk membeli.",
    oe: [
      "BENAR: Subjek saya pergi membeli hadiah yang akan diberikan kepada teman besok.",
      "SALAH: Arah pemberian terbalik; saya yang memberi, bukan teman.",
      "SALAH: あげる dan あした menunjukkan akan memberi besok, bukan sudah membeli.",
      "SALAH: Tidak ada kata bertemu atau bertukar hadiah dalam kalimat."
    ]
  },
  "b22-87": {
    qa: "まだ ～ていない berarti belum melakukan, sehingga よんでいない ほん adalah buku yang belum saya baca.",
    oe: [
      "SALAH: まだ よんでいない berarti belum membaca, bukan sudah membaca, dan うえ bukan した.",
      "BENAR: Buku yang belum saya baca itu ada di atas meja.",
      "SALAH: Kata kerjanya よむ (membaca), bukan かう (membeli).",
      "SALAH: ～ていない menyatakan belum selesai, bukan sedang membaca."
    ]
  },
  "b22-88": {
    qa: "２０ねん まえに すんでいた いえ berarti rumah tempat kami tinggal 20 tahun yang lalu.",
    oe: [
      "BENAR: Kalimat menyatakan rumah tempat kami tinggal 20 tahun lalu.",
      "SALAH: Tidak ada kata membeli atau belum ditinggali dalam kalimat.",
      "SALAH: Kalimat memakai まえ (lalu), bukan あと (yang akan datang).",
      "SALAH: Yang tinggal adalah kami (わたしたち), bukan teman."
    ]
  },
  "b22-89": {
    qa: "にほんごが じょうずな dan インドネシアじんの sama-sama menjelaskan ともだち.",
    oe: [
      "SALAH: Kebangsaan dan bahasa tertukar; yang pandai bahasa Jepang adalah orang Indonesia.",
      "SALAH: Kalimat menyebut satu teman, bukan banyak teman yang belajar.",
      "BENAR: Saya punya teman orang Indonesia yang pandai berbahasa Jepang.",
      "SALAH: Kalimat memakai います (ada atau punya), bukan たい (ingin)."
    ]
  },
  "b22-90": {
    qa: "りょうり adalah subjek anak kalimat sehingga memakai が, dan dua KS-い disambung dengan くて.",
    oe: [
      "SALAH: りょうりは salah karena subjek anak kalimat penjelas harus memakai が.",
      "BENAR: りょうりが menandai subjek klausa dan やすくて おいしい menjelaskan レストラン.",
      "SALAH: やすいで salah karena KS-い disambung dengan くて, bukan で.",
      "SALAH: おいしいな salah karena な hanya dipakai untuk KS-な."
    ]
  },
  "b22-91": {
    qa: "Kalimat benar memakai bentuk biasa yang tepat, subjek anak kalimat が, dan tanpa の atau だ yang salah.",
    oe: [
      "BUKAN KUNCI: Kalimat ini salah karena menyisipkan の setelah かった.",
      "BUKAN KUNCI: Kalimat ini salah karena memakai は untuk subjek anak kalimat.",
      "BUKAN KUNCI: Kalimat ini salah karena memakai しんせつだ di depan ひと; seharusnya しんせつな.",
      "KUNCI: Kalimat ini benar karena memakai ともだちに もらった dan bentuk lampau biasa yang tepat."
    ]
  },
  "b22-92": {
    qa: "Di dalam anak kalimat penjelas kata benda, kata kerja wajib bentuk biasa, bukan bentuk sopan ～ました.",
    oe: [
      "KUNCI: Kalimat ini salah karena memakai bentuk sopan すんでいました di depan アパート.",
      "BUKAN KUNCI: Kalimat ini benar karena する じかん memakai bentuk kamus.",
      "BUKAN KUNCI: Kalimat ini benar karena きている menjelaskan ひと dengan tepat.",
      "BUKAN KUNCI: Kalimat ini benar karena べんりな menjelaskan じしょ dengan な."
    ]
  },
  "b22-93": {
    qa: "Dasi (ネクタイ) memakai します, bukan きます.",
    oe: [
      "BUKAN KUNCI: Kalimat ini benar karena セーター memakai きて います.",
      "BUKAN KUNCI: Kalimat ini benar karena くつ memakai はいて.",
      "KUNCI: Kalimat ini salah karena ネクタイ harus memakai して います, bukan きて います.",
      "BUKAN KUNCI: Kalimat ini benar karena ぼうし memakai かぶって."
    ]
  },
  "b22-94": {
    qa: "Kalimat benar memakai bentuk biasa yang tepat, subjek anak kalimat が, dan tanpa partikel berlebih.",
    oe: [
      "BUKAN KUNCI: Kalimat ini salah karena ada が berlebih sebelum です.",
      "KUNCI: Kalimat ini benar karena りょうりが じょうずな ひと memakai な dan partikel yang tepat.",
      "BUKAN KUNCI: Kalimat ini salah karena のぼります adalah bentuk sopan sebelum やくそく; seharusnya のぼる.",
      "BUKAN KUNCI: Kalimat ini salah karena ちちは dipakai sebagai subjek anak kalimat; seharusnya ちちが."
    ]
  },
  "b22-95": {
    qa: "Lanjutan dialog harus berisi kriteria kamar: dekat stasiun dan uang sewanya tidak terlalu mahal.",
    oe: [
      "SALAH: Ini menyatakan tidak punya waktu membayar sewa, bukan kriteria kamar.",
      "SALAH: Ini menceritakan kacamata di lemari, tidak berhubungan dengan kriteria.",
      "SALAH: ふとんが すんでいます salah karena yang tinggal adalah orang, bukan futon.",
      "BENAR: Kalimat ini melanjutkan kriteria dengan やちんが あまり たかくない へや."
    ]
  },
  "b22-96": {
    qa: "Kacamata memakai かけます (かけて) dan kemeja memakai きます (きている).",
    oe: [
      "SALAH: めがねを はいて dan シャツを かぶっている salah karena kata kerja tertukar.",
      "SALAH: めがねを かぶって dan シャツを はいている salah karena kata kerja tertukar.",
      "SALAH: めがねを して dan シャツを かけている salah untuk kedua benda itu.",
      "BENAR: めがねを かけて dan しろい シャツを きている memakai kata kerja yang tepat."
    ]
  },
  "b22-97": {
    qa: "Penolakan halus memakai やくそくが ありますから、つごうが わるいです.",
    oe: [
      "SALAH: Ini justru mengajak pergi, bukan menolak.",
      "SALAH: つごうが いいですから、いけません bertentangan; alasan baik tidak membuat tidak bisa.",
      "BENAR: ともだちと あう やくそくが ありますから、つごうが わるいです adalah alasan menolak yang wajar.",
      "SALAH: ようじが ありません berarti tidak ada urusan, tidak mendukung penolakan."
    ]
  },
  "b22-98": {
    qa: "Kata benda たんじょうび menjelaskan ともだち dengan partikel の.",
    oe: [
      "SALAH: たんじょうびだ salah karena だ tidak dipakai untuk menyambung kata benda.",
      "BENAR: たんじょうびの ともだち tepat karena kata benda disambung dengan の.",
      "SALAH: たんじょうびな salah karena な hanya untuk kata sifat-な.",
      "SALAH: たんじょうび ともだち tanpa の tidak gramatikal."
    ]
  },
  "b22-99": {
    qa: "Untuk mengucapkan selamat atas pernikahan dipakai おめでとうございます.",
    oe: [
      "SALAH: おさがしですか berarti 'sedang mencari?', bukan ucapan selamat.",
      "SALAH: しかたが ありません berarti 'tidak ada cara', bukan ucapan selamat.",
      "BENAR: おめでとうございます adalah ucapan selamat yang tepat untuk kabar pernikahan.",
      "SALAH: ひさしぶりですね berarti 'lama tak bertemu', bukan ucapan selamat."
    ]
  },
  "b22-100": {
    qa: "Dua anak kalimat menjelaskan ともだち lalu てがみ, sehingga surat itu ditulis teman yang tahun lalu belajar di Jepang.",
    oe: [
      "SALAH: Arahnya terbalik; saya yang menerima surat, bukan menulisnya.",
      "SALAH: Kalimat memakai きょねん (tahun lalu), bukan tahun depan.",
      "SALAH: Tidak ada pernyataan teman sedang mencari tempat kuliah.",
      "BENAR: りゅうがくした menjelaskan ともだち dan かいた menjelaskan てがみ, jadi surat itu ditulis teman yang tahun lalu belajar di Jepang."
    ]
  },

  // ===== Kosakata Bab 22 (11 soal) =====
  "b22-05": {
    qa: "つごうが わるいです berarti waktunya tidak cocok atau sedang berhalangan.",
    oe: [
      "BENAR: つごうが わるいです berarti tidak ada waktu atau berhalangan.",
      "SALAH: 'cuaca kurang bagus' adalah てんきが わるいです, bukan つごうが わるいです.",
      "SALAH: 'uang sewa' adalah やちん, bukan つごう.",
      "SALAH: 'kamar dibersihkan' adalah へやを そうじして います, bukan つごうが わるいです."
    ]
  },
  "b22-06": {
    qa: "おめでとうございます adalah ucapan selamat (ulang tahun, pernikahan, kelulusan, dll.).",
    oe: [
      "SALAH: おさがしですか berarti 'Apakah Anda sedang mencari sesuatu?', dipakai pelayan toko.",
      "BENAR: おめでとうございます berarti 'Selamat!' atas ulang tahun.",
      "SALAH: しつれいしました berarti 'Permisi / maaf lancang', bukan ucapan selamat.",
      "SALAH: ざんねんですね berarti 'Sayang sekali ya', dipakai untuk hal mengecewakan."
    ]
  },
  "b22-07": {
    qa: "おさがしですか adalah bentuk sopan dari さがして いますか ('Sedang mencari apa?').",
    oe: [
      "SALAH: おわかりですか menanyakan apakah mengerti, bukan menawarkan bantuan mencari barang.",
      "SALAH: おめでとうございます adalah ucapan selamat, bukan pertanyaan pelayan.",
      "BENAR: おさがしですか tepat dipakai pelayan untuk menanyakan apa yang sedang dicari tamu.",
      "SALAH: おやすみですか menanyakan apakah sedang libur/beristirahat."
    ]
  },
  "b22-08": {
    qa: "よく selain berarti 'dengan baik', dengan kalimat positif juga berarti 'sering'.",
    oe: [
      "SALAH: あまり dipakai bersama bentuk negatif ('tidak terlalu ~'), tidak cocok dengan します.",
      "SALAH: ぜんぜん dipakai bersama bentuk negatif ('sama sekali tidak').",
      "SALAH: もうすぐ berarti 'sebentar lagi', tidak cocok dengan kebiasaan まいしゅう (setiap minggu).",
      "BENAR: よく berarti 'sering' untuk kebiasaan bermain tenis setiap minggu."
    ]
  },
  "b22-09": {
    qa: "コート (mantel/coat) hangat untuk musim dingin dan memakai kata kerja きます.",
    oe: [
      "BENAR: コート adalah mantel musim dingin yang dipakai dengan きます.",
      "SALAH: ぼうし (topi) memakai かぶります, bukan きます.",
      "SALAH: くつ (sepatu) memakai はきます, bukan きます.",
      "SALAH: めがね (kacamata) memakai かけます, bukan きます."
    ]
  },
  "b22-10": {
    qa: "ダイニングキッチン berarti dapur yang menyatu dengan ruang makan.",
    oe: [
      "SALAH: kamar mandi dan toilet adalah おふろ dan トイレ, bukan ダイニングキッチン.",
      "BENAR: ダイニングキッチン (dining kitchen) adalah dapur sekaligus ruang makan.",
      "SALAH: ruang tamu bertatami disebut わしつ (和室[わしつ]).",
      "SALAH: lemari dinding penyimpan futon adalah おしいれ."
    ]
  },
  "b22-11": {
    qa: "わたしたち berarti 'kami / kita', jadi わたしたちの がっこう = sekolah kami / kita.",
    oe: [
      "SALAH: 'saya sendiri' adalah わたし, bukan わたしたち.",
      "SALAH: 'mereka' adalah あのひとたち / かれら, bukan わたしたち.",
      "BENAR: わたしたち berarti kami atau kita.",
      "SALAH: 'teman' adalah ともだち, bukan わたしたち."
    ]
  },
  "b22-12": {
    qa: "では berarti 'Kalau begitu', dan こちら bentuk sopan dari これ saat menawarkan apartemen.",
    oe: [
      "SALAH: えーと ('hmm') dan あっち (kasual untuk arah jauh) kurang sopan bagi staf properti.",
      "SALAH: ううん ('tidak/bukan', kasual) dan そっち tidak sesuai konteks tawaran staf.",
      "SALAH: そして ('lalu') dan あちら menunjuk yang jauh, kurang alami dibanding penawaran langsung.",
      "BENAR: では berarti 'kalau begitu' dan こちら menunjuk pilihan apartemen secara sopan."
    ]
  },
  "b22-75": {
    qa: "ユーモアが ある ひと berarti orang yang humoris / punya selera humor.",
    oe: [
      "SALAH: 'sangat sibuk' adalah とても いそがしい, bukan ユーモアが ある.",
      "SALAH: 'sering pindah' memakai よく ひっこしします, bukan ユーモア.",
      "BENAR: ユーモアが ある ひと berarti orang yang humoris.",
      "SALAH: 'suka membuat robot' memakai ロボットを つくるのが すき, bukan ユーモア."
    ]
  },
  "b22-76": {
    qa: "Kamar bertatami = わしつ, area makan + dapur = ダイニングキッチン.",
    oe: [
      "BENAR: わしつ memiliki tatami dan ダイニングキッチン untuk tempat makan.",
      "SALAH: おしいれ adalah lemari dinding untuk futon (bukan ruang tatami), dan やちん adalah uang sewa (bukan tempat makan).",
      "SALAH: ダイニングキッチン bukan kamar bertatami, dan ふとん adalah kasur lipat.",
      "SALAH: ふとん adalah kasur lipat dan わしつ kamar bertatami (pasangannya tertukar)."
    ]
  },
  "b22-79": {
    qa: "つごうが いい berarti waktunya cocok / luang, sehingga cocok mengundang teman berkunjung.",
    oe: [
      "SALAH: つごうが わるい berarti berhalangan, bertentangan dengan ajakan main ke rumah.",
      "SALAH: やちんが いい berarti harga sewanya bagus/pas, tidak nyambung dengan waktu luang Sabtu.",
      "BENAR: つごうが いい berarti 'ada waktu luang / cocok waktunya'.",
      "SALAH: ようじが ある berarti ada urusan, jadi justru tidak bisa menerima tamu."
    ]
  }
};

const FURIGANA_PAIR_RE = /([0-9０-９,]*[\u4e00-\u9faf々ヶ]+)\[([\u3040-\u309f\u30a0-\u30ffー]+)\]/g;
function findBareKanji(str) {
  const stripped = String(str || "").replace(FURIGANA_PAIR_RE, "");
  return stripped.match(/[\u4e00-\u9faf々ヶ]+/g);
}

const data = JSON.parse(readFileSync(jsonPath, "utf8"));
if (!Array.isArray(data)) {
  console.error("GAGAL: root bab-22.json harus array");
  process.exit(1);
}

let updated = 0;
const errors = [];
for (const [key, val] of Object.entries(DATA)) {
  const q = data.find((x) => x.id === key);
  if (!q) { errors.push(`${key}: soal tidak ditemukan`); continue; }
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

const nonKosakata = data.filter((q) => !String(q.badge || "").includes("Kosakata"));
const covered = nonKosakata.filter(
  (q) => typeof q.quickAnswer === "string" && q.quickAnswer.trim() &&
    Array.isArray(q.optionExplains) && q.optionExplains.length === 4
);
if (covered.length !== nonKosakata.length) {
  errors.push(`cakupan belum penuh: ${covered.length}/${nonKosakata.length} soal non-kosakata`);
}

if (errors.length) {
  console.error(`GAGAL: ${errors.length} masalah:`);
  errors.slice(0, 50).forEach((e) => console.error(`  - ${e}`));
  process.exitCode = 1;
} else {
  writeFileSync(jsonPath, JSON.stringify(data, null, 2) + "\n", "utf8");
  console.log(`OK: ${updated} soal dilengkapi. Non-kosakata terisi: ${covered.length}/${nonKosakata.length}.`);
}
