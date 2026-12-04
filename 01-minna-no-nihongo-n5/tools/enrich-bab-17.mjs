import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const dataDir = join(root, "web", "data", "bank");
const file = join(dataDir, "bab-17.json");

const FURIGANA_PAIR_RE = /([0-9０-９,]*[\u4e00-\u9faf々ヶ]+)\[([\u3040-\u309f\u30a0-\u30ffー]+)\]/g;

function findBareKanji(str) {
  const stripped = String(str || "").replace(FURIGANA_PAIR_RE, "");
  return stripped.match(/[\u4e00-\u9faf々ヶ]+/g);
}

const DATA = {
  "b17-10": {
    qa: "はいります Kelompok I, り berubah menjadi ら + ない.",
    oe: [
      "BENAR: はいります Kelompok I, り menjadi ら, lalu + ない.",
      "SALAH: はいない menghilangkan り, bukan mengubahnya menjadi ら.",
      "SALAH: はいりない tidak mengubah り menjadi ら.",
      "SALAH: はいわない salah karena り bukan berubah menjadi わ."
    ]
  },
  "b17-11": {
    qa: "します Kelompok III selalu berubah menjadi しない.",
    oe: [
      "SALAH: ざんぎょうさない salah; します tidak berubah menjadi さない.",
      "BENAR: ざんぎょうします Kelompok III menjadi ざんぎょうしない.",
      "SALAH: ざんぎょうこない adalah bentuk dari きます (datang), bukan します.",
      "SALAH: ざんぎょうすない bukan bentuk -Nai yang valid."
    ]
  },
  "b17-13": {
    qa: "なくします berarti menghilangkan atau kehilangan.",
    oe: [
      "SALAH: 'mengingat / menghafal' adalah おぼえます, bukan なくします.",
      "SALAH: 'mengembalikan' adalah かえします, bukan なくします.",
      "SALAH: 'menyerahkan laporan' adalah レポートを だします, bukan なくします.",
      "BENAR: なくします berarti menghilangkan atau kehilangan (misalnya パスポートを なくします)."
    ]
  },
  "b17-14": {
    qa: "もって いきます ('membawa pergi') bentuk-ない nya もって いかない.",
    oe: [
      "SALAH: もって いない berasal dari もって います ('memiliki / sedang membawa').",
      "SALAH: もって こない berasal dari もって きます ('membawa datang').",
      "SALAH: もって いきない salah konjugasi karena き pada いきます berubah menjadi か.",
      "BENAR: もって いきます (Kelompok I, き menjadi か) menjadi もって いかない."
    ]
  },
  "b17-15": {
    qa: "とります Kelompok I, り menjadi ら + ないで ください.",
    oe: [
      "SALAH: とりないで tidak mengubah り menjadi ら.",
      "BENAR: とります Kelompok I, り menjadi ら, lalu + ないで ください.",
      "SALAH: とらなくて memakai なくて, bukan ないで untuk ください.",
      "SALAH: とってないで memakai bentuk-て lalu ない, tidak valid."
    ]
  },
  "b17-16": {
    qa: "なくします Kelompok I, し menjadi さ + ないで ください.",
    oe: [
      "SALAH: なくしないで tidak mengubah し menjadi さ.",
      "SALAH: なくさなくて memakai なくて, bukan ないで.",
      "BENAR: なくします Kelompok I, し menjadi さ, lalu + ないで ください.",
      "SALAH: なくすないで memakai bentuk kamus lalu ない, tidak valid."
    ]
  },
  "b17-17": {
    qa: "しんぱいします Kelompok III menjadi しんぱいしないで ください.",
    oe: [
      "BENAR: しんぱいします Kelompok III, しんぱいしない + で ください.",
      "SALAH: さないで salah; します tidak berubah menjadi さない.",
      "SALAH: しなくて memakai なくて, bukan ないで.",
      "SALAH: せないで bukan bentuk -Nai dari しんぱいします."
    ]
  },
  "b17-18": {
    qa: "はいります Kelompok I, り menjadi ら + ないで ください.",
    oe: [
      "SALAH: はいりないで tidak mengubah り menjadi ら.",
      "SALAH: はいらなくて memakai なくて, bukan ないで.",
      "SALAH: はいれないで adalah bentuk-ない dari bentuk potensial ('tidak bisa masuk'), bukan bentuk-ない biasa dari はいります.",
      "BENAR: はいります Kelompok I, り menjadi ら, lalu + ないで ください."
    ]
  },
  "b17-19": {
    qa: "すいます Kelompok I, い berubah menjadi わ + ないで.",
    oe: [
      "SALAH: すいないで tidak mengubah い menjadi わ.",
      "BENAR: すいます Kelompok I, い menjadi わ, lalu + ないで ください.",
      "SALAH: すあないで salah karena い bukan berubah menjadi あ.",
      "SALAH: すわなくて memakai なくて, bukan ないで."
    ]
  },
  "b17-20": {
    qa: "Objek yang dipindah ke depan menjadi topik dengan partikel は.",
    oe: [
      "SALAH: で menandai tempat atau cara.",
      "SALAH: が menandai subjek.",
      "BENAR: は menjadikan にもつ topik penekanan di awal kalimat.",
      "SALAH: に menandai waktu atau tujuan."
    ]
  },
  "b17-21": {
    qa: "わすれます Kelompok II, jadi わすれないで ください.",
    oe: [
      "BENAR: わすれます Kelompok II, わすれない + で ください.",
      "SALAH: わすらないで salah karena わすれます bukan Kelompok I.",
      "SALAH: わすれなくて memakai なくて, bukan ないで.",
      "SALAH: わすれなければ adalah bentuk keharusan, bukan permintaan."
    ]
  },
  "b17-22": {
    qa: "Saran saat demam: おふろに はいらないで ください.",
    oe: [
      "SALAH: はいらなければ なりません berarti harus masuk, bertentangan dengan saran.",
      "SALAH: はいりないで salah konjugasi; り harus menjadi ら.",
      "BENAR: はいらないで ください meminta agar tidak berendam.",
      "SALAH: はいって ください justru menyuruh masuk."
    ]
  },
  "b17-23": {
    qa: "ないで ください = permintaan halus; ては いけません = larangan keras.",
    oe: [
      "BENAR: ないで ください adalah imbauan halus, sedangkan ては いけません adalah larangan atau aturan.",
      "SALAH: tidak perlu adalah なくても いいです, bukan ないで ください.",
      "SALAH: keduanya tidak dibedakan oleh waktu lampau atau masa depan.",
      "SALAH: ては いけません bukan ajakan sopan."
    ]
  },
  "b17-24": {
    qa: "うわぎ berarti jaket/baju luar; ぬがないで ください berarti tolong jangan melepas.",
    oe: [
      "SALAH: ぬがないで ください berarti 'tolong jangan melepas', bukan 'jangan lupa membawa'.",
      "SALAH: 'tidak perlu dilepas' adalah ぬがなくても いいです, bukan ぬがないで ください.",
      "SALAH: うわぎ berarti jaket/baju luar (pakaian dalam adalah したぎ) dan polanya larangan, bukan keharusan.",
      "BENAR: うわぎ (jaket/jas) + ぬがないで ください ('tolong jangan melepas')."
    ]
  },
  "b17-25": {
    qa: "あぶない berarti berbahaya.",
    oe: [
      "BENAR: あぶない adalah kata sifat-い yang berarti berbahaya.",
      "SALAH: たいせつな berarti penting atau berharga, bukan berbahaya.",
      "SALAH: だいじょうぶな berarti tidak apa-apa atau aman, bukan berbahaya.",
      "SALAH: いたい berarti sakit, bukan berbahaya."
    ]
  },
  "b17-26": {
    qa: "Bentuk yang benar: でかけないで ください.",
    oe: [
      "BUKAN KUNCI: でかけなくて ください salah; pola ください memakai ないで.",
      "KUNCI: でかけないで ください adalah pola tolong jangan yang benar.",
      "BUKAN KUNCI: でかけないて ください salah; tidak ada bentuk ないて.",
      "BUKAN KUNCI: でかけなければ ください salah; なければ untuk keharusan."
    ]
  },
  "b17-27": {
    qa: "ださない dicoret い lalu + ければ なりません.",
    oe: [
      "SALAH: ださないければ salah karena い tidak dicoret.",
      "SALAH: ださなくても いいです berarti tidak perlu, bukan harus.",
      "BENAR: ださない menjadi ださなければ + なりません.",
      "SALAH: ださないで ください berarti tolong jangan mengumpulkan."
    ]
  },
  "b17-28": {
    qa: "のみます Kelompok I, み menjadi ま + なければ なりません.",
    oe: [
      "BENAR: のみます Kelompok I, み menjadi ま, lalu のまなければ なりません.",
      "SALAH: のみなければ tidak mengubah み menjadi ま.",
      "SALAH: のまなくても いいです berarti tidak perlu, bukan harus.",
      "SALAH: のまないければ salah karena い tidak dicoret."
    ]
  },
  "b17-29": {
    qa: "しゅっちょうします Kelompok III menjadi しなければ なりません.",
    oe: [
      "SALAH: しゅっちょうさなければ salah; します tidak menjadi さなければ.",
      "BENAR: しゅっちょうします Kelompok III, しない menjadi しなければ なりません.",
      "SALAH: しなくても いいです berarti tidak perlu.",
      "SALAH: しないければ salah karena い tidak dicoret."
    ]
  },
  "b17-30": {
    qa: "かえします Kelompok I, し menjadi さ + なければ なりません.",
    oe: [
      "SALAH: かえらなければ berasal dari かえります (pulang), bukan かえします.",
      "SALAH: かえしなければ tidak mengubah し menjadi さ.",
      "SALAH: かえさなくても いいです berarti tidak perlu.",
      "BENAR: かえします Kelompok I, し menjadi さ, lalu かえさなければ なりません."
    ]
  },
  "b17-31": {
    qa: "Batas waktu paling lambat dinyatakan dengan までに.",
    oe: [
      "SALAH: まで berarti sampai, untuk aksi yang berlangsung terus-menerus.",
      "BENAR: までに menyatakan tenggat waktu paling lambat jam 5.",
      "SALAH: から berarti dari atau sejak.",
      "SALAH: ごろ berarti sekitar, bukan batas waktu."
    ]
  },
  "b17-33": {
    qa: "それから dipakai untuk menambahkan keluhan lain.",
    oe: [
      "BENAR: それから berarti lalu atau selain itu, menambah daftar gejala.",
      "SALAH: ですから berarti oleh karena itu, menyatakan sebab-akibat.",
      "SALAH: おだいじに adalah ungkapan semoga lekas sembuh.",
      "SALAH: いいです tidak cocok untuk menambahkan keluhan."
    ]
  },
  "b17-34": {
    qa: "ですから menghubungkan sebab dengan akibat.",
    oe: [
      "SALAH: それから berarti lalu atau selain itu, bukan sebab-akibat.",
      "SALAH: おだいじに adalah ungkapan semoga lekas sembuh.",
      "BENAR: ですから berarti oleh karena itu, menghubungkan ujian dengan keharusan belajar.",
      "SALAH: どうしましたか berarti ada apa, bukan penghubung."
    ]
  },
  "b17-35": {
    qa: "けんこうほけんしょう berarti kartu asuransi kesehatan.",
    oe: [
      "SALAH: 'kartu mahasiswa' adalah がくせいしょう, bukan けんこうほけんしょう.",
      "BENAR: けんこうほけんしょう berarti kartu asuransi kesehatan.",
      "SALAH: bukan 'resep obat dari dokter', melainkan kartu asuransi kesehatan.",
      "SALAH: bukan 'kamar pasien di rumah sakit', melainkan kartu asuransi kesehatan."
    ]
  },
  "b17-36": {
    qa: "はらいます Kelompok I, い menjadi わ + なければ なりません.",
    oe: [
      "SALAH: はらいなければ tidak mengubah い menjadi わ.",
      "SALAH: はらあなければ salah karena い bukan berubah menjadi あ.",
      "SALAH: はらわなくても berarti tidak perlu, bukan harus.",
      "BENAR: はらいます Kelompok I, い menjadi わ, lalu はらわなければ なりません."
    ]
  },
  "b17-37": {
    qa: "おぼえます Kelompok II menjadi おぼえなければ なりません.",
    oe: [
      "SALAH: おぼえないければ salah karena い tidak dicoret.",
      "SALAH: おぼえなくても いいです berarti tidak perlu menghafal.",
      "SALAH: salah konjugasi dan pola; おぼえます Kelompok II menjadi おぼえないで (bukan おぼらないで) dan pola 'jangan' bukan 'harus'.",
      "BENAR: おぼえます Kelompok II, おぼえない menjadi おぼえなければ なりません."
    ]
  },
  "b17-38": {
    qa: "かぜ dalam konteks kesehatan berarti flu atau masuk angin.",
    oe: [
      "SALAH: sakit gigi adalah はが いたい.",
      "BENAR: かぜを ひきました berarti terkena flu atau masuk angin.",
      "SALAH: patah tulang adalah ほねが おれました.",
      "SALAH: obat tidur adalah すいみんやく."
    ]
  },
  "b17-39": {
    qa: "きます Kelompok III menjadi こない, coret い + くても いいです → こなくても いいです.",
    oe: [
      "SALAH: きなくても salah; きます berubah menjadi こない.",
      "SALAH: こなければ なりません berarti harus datang.",
      "BENAR: きます menjadi こない, lalu こなくても いいです.",
      "SALAH: こないで ください berarti tolong jangan datang."
    ]
  },
  "b17-40": {
    qa: "ぬぎます Kelompok I, ぎ menjadi が + なくても いいです.",
    oe: [
      "BENAR: ぬぎます Kelompok I, ぎ menjadi が, lalu ぬがなくても いいです.",
      "SALAH: ぬぎなくても tidak mengubah ぎ menjadi が.",
      "SALAH: ぬがなければ なりません berarti harus melepas.",
      "SALAH: salah konjugasi dan pola; ぬぎます menjadi ぬがないで (pakai dakuten が, bukan か) dan pola 'jangan' bukan 'tidak perlu'."
    ]
  },
  "b17-41": {
    qa: "なくても いいです berarti tidak perlu atau tidak usah.",
    oe: [
      "SALAH: harus lembur adalah ざんぎょうしなければ なりません.",
      "SALAH: dilarang lembur adalah ざんぎょうしては いけません.",
      "SALAH: tolong jangan lembur adalah ざんぎょうしないで ください.",
      "BENAR: ざんぎょうしなくても いいです berarti tidak perlu lembur."
    ]
  },
  "b17-42": {
    qa: "のみます Kelompok I, み menjadi ま + なくても いいです.",
    oe: [
      "SALAH: のまなければ なりません berarti harus minum.",
      "BENAR: のみます Kelompok I, み menjadi ま, lalu のまなくても いいです.",
      "SALAH: のみなくても tidak mengubah み menjadi ま.",
      "SALAH: のまないで ください berarti tolong jangan minum."
    ]
  },
  "b17-43": {
    qa: "もって いきます Kelompok I, き menjadi か + なくても いいです.",
    oe: [
      "BENAR: もって いきます Kelompok I, き menjadi か, lalu いかなくても いいです.",
      "SALAH: もって いかなければ なりません berarti harus membawa.",
      "SALAH: もって いって ください justru meminta membawa pergi.",
      "SALAH: もって こないで ください berarti tolong jangan membawa datang."
    ]
  },
  "b17-44": {
    qa: "Jawaban いいえ untuk pertanyaan keharusan memakai なくても いいです.",
    oe: [
      "SALAH: ざんぎょうしなければ なりません berarti harus lembur, bertentangan dengan いいえ.",
      "SALAH: ざんぎょうしなくては いけません juga berarti harus lembur.",
      "BENAR: ざんぎょうしなくても いいです berarti tidak perlu lembur.",
      "SALAH: ざんぎょうしないで ください berarti tolong jangan lembur."
    ]
  },
  "b17-45": {
    qa: "かきます Kelompok I, き menjadi か + なくても いいです.",
    oe: [
      "SALAH: かかなければ なりません berarti harus menulis.",
      "SALAH: かきなくても tidak mengubah き menjadi か.",
      "SALAH: かかないで ください berarti tolong jangan menulis.",
      "BENAR: かきます Kelompok I, き menjadi か, lalu かかなくても いいです."
    ]
  },
  "b17-46": {
    qa: "おだいじに berarti semoga lekas sembuh.",
    oe: [
      "SALAH: sampai jumpa besok adalah また あした.",
      "BENAR: おだいじに diucapkan kepada orang sakit, artinya semoga lekas sembuh.",
      "SALAH: selamat beristirahat adalah ゆっくり やすんで ください.",
      "SALAH: terima kasih atas bantuannya adalah ありがとう ございました."
    ]
  },
  "b17-47": {
    qa: "だいじょうぶ berarti tidak apa-apa / baik-baik saja / sudah aman.",
    oe: [
      "BENAR: だいじょうぶ［な］ berarti tidak apa-apa, baik-baik saja, atau sudah aman.",
      "SALAH: 'berbahaya' adalah あぶない, kebalikan dari だいじょうぶ.",
      "SALAH: 'sakit' adalah いたい, bukan だいじょうぶ.",
      "SALAH: 'sibuk' adalah いそがしい, bukan だいじょうぶ."
    ]
  },
  "b17-48": {
    qa: "はらいます Kelompok I, い menjadi わ + なくても いいです.",
    oe: [
      "SALAH: はらわなければ berarti harus membayar.",
      "SALAH: はらわないで tidak cocok dengan いいです.",
      "BENAR: はらいます Kelompok I, い menjadi わ, lalu はらわなくても いいです.",
      "SALAH: はらいなくても tidak mengubah い menjadi わ."
    ]
  },
  "b17-49": {
    qa: "かえします Kelompok I, し menjadi さ + なくても いいです.",
    oe: [
      "SALAH: かえさなければ なりません berarti harus mengembalikan.",
      "BENAR: かえします Kelompok I, し menjadi さ, lalu かえさなくても いいです.",
      "SALAH: かえさないで ください berarti tolong jangan mengembalikan.",
      "SALAH: かえらなくても いいです berasal dari かえります (pulang), artinya tidak perlu pulang."
    ]
  },
  "b17-51": {
    qa: "あいます Kelompok I, い berubah menjadi わ + ない.",
    oe: [
      "BENAR: あいます Kelompok I, い menjadi わ, lalu + ない.",
      "SALAH: ああない salah karena い bukan berubah menjadi あ.",
      "SALAH: あいない tidak mengubah い menjadi わ.",
      "SALAH: あらない salah karena い bukan berubah menjadi ら."
    ]
  },
  "b17-52": {
    qa: "てつだいます Kelompok I, い berubah menjadi わ + ない.",
    oe: [
      "SALAH: てつだあない salah karena い bukan berubah menjadi あ.",
      "SALAH: てつだいない tidak mengubah い menjadi わ.",
      "SALAH: てつだない menghilangkan い, bukan mengubahnya.",
      "BENAR: てつだいます Kelompok I, い menjadi わ, lalu + ない."
    ]
  },
  "b17-53": {
    qa: "もちます Kelompok I, ち berubah menjadi た + ない.",
    oe: [
      "SALAH: もちない tidak mengubah ち menjadi た.",
      "BENAR: もちます Kelompok I, ち menjadi た, lalu + ない.",
      "SALAH: もつない salah karena ち bukan berubah menjadi つ.",
      "SALAH: もわない salah karena ち bukan berubah menjadi わ."
    ]
  },
  "b17-54": {
    qa: "たちます Kelompok I, ち berubah menjadi た + ない.",
    oe: [
      "SALAH: たちない tidak mengubah ち menjadi た.",
      "SALAH: たつない salah karena ち bukan berubah menjadi つ.",
      "BENAR: たちます Kelompok I, ち menjadi た, lalu + ない.",
      "SALAH: たわない salah karena ち bukan berubah menjadi わ."
    ]
  },
  "b17-55": {
    qa: "およぎます Kelompok I, ぎ berubah menjadi が + ない.",
    oe: [
      "BENAR: およぎます Kelompok I, ぎ menjadi が, lalu + ない.",
      "SALAH: およかない menghilangkan dakuten, padahal ぎ menjadi が.",
      "SALAH: およぎない tidak mengubah ぎ menjadi が.",
      "SALAH: およぐない salah karena ぎ bukan berubah menjadi ぐ."
    ]
  },
  "b17-56": {
    qa: "よびます Kelompok I, び berubah menjadi ば + ない.",
    oe: [
      "SALAH: よびない tidak mengubah び menjadi ば.",
      "SALAH: よぱない salah karena び bukan berubah menjadi ぱ.",
      "SALAH: よぶない salah karena び bukan berubah menjadi ぶ.",
      "BENAR: よびます Kelompok I, び menjadi ば, lalu + ない."
    ]
  },
  "b17-57": {
    qa: "はなします Kelompok I, し berubah menjadi さ + ない.",
    oe: [
      "SALAH: はなしない tidak mengubah し menjadi さ.",
      "SALAH: はなすない salah karena し bukan berubah menjadi す.",
      "BENAR: はなします Kelompok I, し menjadi さ, lalu + ない.",
      "SALAH: はなわない salah karena し bukan berubah menjadi わ."
    ]
  },
  "b17-58": {
    qa: "かえります Kelompok I, り berubah menjadi ら + ない.",
    oe: [
      "SALAH: かえりない tidak mengubah り menjadi ら.",
      "BENAR: かえります Kelompok I, り menjadi ら, lalu + ない.",
      "SALAH: かえない menghilangkan り, bukan mengubahnya.",
      "SALAH: かえさない berasal dari かえします (mengembalikan)."
    ]
  },
  "b17-59": {
    qa: "おります Kelompok II, cukup buang ます lalu + ない.",
    oe: [
      "BENAR: おります Kelompok II, おり + ない menjadi おりない.",
      "SALAH: おらない menganggapnya Kelompok I, padahal おります Kelompok II.",
      "SALAH: おれない bukan bentuk -Nai dari おります.",
      "SALAH: おわない bukan bentuk -Nai dari おります."
    ]
  },
  "b17-60": {
    qa: "あびます Kelompok II, jadi あびない.",
    oe: [
      "SALAH: あばない menganggapnya Kelompok I, padahal あびます Kelompok II.",
      "SALAH: あぶない adalah kata sifat berarti berbahaya.",
      "SALAH: あわない bukan bentuk -Nai dari あびます.",
      "BENAR: あびます Kelompok II, あび + ない menjadi あびない."
    ]
  },
  "b17-61": {
    qa: "しんぱいします Kelompok III menjadi しんぱいしない.",
    oe: [
      "SALAH: しんぱいさない salah; します tidak berubah menjadi さない.",
      "SALAH: しんぱいこない adalah bentuk dari きます (datang).",
      "BENAR: しんぱいします Kelompok III, しんぱいしない.",
      "SALAH: しんぱいすない bukan bentuk -Nai yang valid."
    ]
  },
  "b17-62": {
    qa: "おきます (bangun) Kelompok II = おきない; (meletakkan) Kelompok I = おかない.",
    oe: [
      "BUKAN KUNCI: おかない untuk keduanya salah karena bangun tidur Kelompok II.",
      "KUNCI: おきない untuk bangun tidur dan おかない untuk meletakkan.",
      "BUKAN KUNCI: おきない untuk keduanya salah karena meletakkan Kelompok I.",
      "BUKAN KUNCI: urutannya terbalik; bangun tidur おきない, meletakkan おかない."
    ]
  },
  "b17-63": {
    qa: "とめます Kelompok II, jadi とめないで ください.",
    oe: [
      "BENAR: とめます Kelompok II, とめない + で ください.",
      "SALAH: とまらないで berasal dari とまります (berhenti), bukan とめます.",
      "SALAH: とめなくて memakai なくて, bukan ないで.",
      "SALAH: とめってないで salah konjugasi karena とめます Kelompok II tidak memakai って maupun てないで, harusnya とめないで."
    ]
  },
  "b17-64": {
    qa: "けします Kelompok I, し menjadi さ + ないで ください.",
    oe: [
      "SALAH: けしないで tidak mengubah し menjadi さ.",
      "SALAH: けさなくて memakai なくて, bukan ないで.",
      "SALAH: けしてないで memakai bentuk-て lalu ない, tidak valid.",
      "BENAR: けします Kelompok I, し menjadi さ, lalu + ないで ください."
    ]
  },
  "b17-65": {
    qa: "あけます Kelompok II, jadi あけないで ください.",
    oe: [
      "SALAH: あけなくて memakai なくて, bukan ないで.",
      "SALAH: あかないで berasal dari あきます (terbuka), bukan あけます.",
      "BENAR: あけます Kelompok II, あけない + で ください.",
      "SALAH: あきないで bukan bentuk -Nai dari あけます."
    ]
  },
  "b17-66": {
    qa: "つかいます Kelompok I, い menjadi わ + ないで ください.",
    oe: [
      "SALAH: つかいないで tidak mengubah い menjadi わ.",
      "BENAR: つかいます Kelompok I, い menjadi わ, lalu + ないで ください.",
      "SALAH: つかあないで salah karena い bukan berubah menjadi あ.",
      "SALAH: つかわなくて memakai なくて, bukan ないで."
    ]
  },
  "b17-67": {
    qa: "のみます Kelompok I, み menjadi ま + ないで ください.",
    oe: [
      "BENAR: のみます Kelompok I, み menjadi ま, lalu + ないで ください.",
      "SALAH: のみないで tidak mengubah み menjadi ま.",
      "SALAH: のまなくて memakai なくて, bukan ないで.",
      "SALAH: のわないで salah karena み bukan berubah menjadi わ."
    ]
  },
  "b17-68": {
    qa: "みせます Kelompok II, jadi みせないで ください.",
    oe: [
      "SALAH: みさなくて salah konjugasi dan memakai なくて.",
      "SALAH: みせなくて memakai なくて, bukan ないで.",
      "SALAH: みしなくて salah konjugasi (みせます Kelompok II menjadi みせない, bukan みし) dan memakai なくて.",
      "BENAR: みせます Kelompok II, みせない + で ください."
    ]
  },
  "b17-69": {
    qa: "いそぎます Kelompok I, ぎ menjadi が + ないで ください.",
    oe: [
      "SALAH: いそぎないで tidak mengubah ぎ menjadi が.",
      "SALAH: いそかないで menghilangkan dakuten, padahal ぎ menjadi が.",
      "BENAR: いそぎます Kelompok I, ぎ menjadi が, lalu + ないで ください.",
      "SALAH: いそがなくて memakai なくて, bukan ないで."
    ]
  },
  "b17-70": {
    qa: "きます Kelompok III menjadi こないで ください.",
    oe: [
      "SALAH: きないで salah; きます berubah menjadi こない.",
      "BENAR: きます Kelompok III, こない + で ください.",
      "SALAH: かないで bukan bentuk -Nai dari きます.",
      "SALAH: こなくて memakai なくて, bukan ないで."
    ]
  },
  "b17-71": {
    qa: "いれます Kelompok II, jadi いれないで ください.",
    oe: [
      "BENAR: いれます Kelompok II, いれない + で ください.",
      "SALAH: いらなくて berasal dari いります (perlu), bukan いれます.",
      "SALAH: いらないで berasal dari いります (perlu).",
      "SALAH: いれなくて memakai なくて, bukan ないで."
    ]
  },
  "b17-72": {
    qa: "します Kelompok III menjadi しないで ください.",
    oe: [
      "SALAH: さないで salah; します tidak berubah menjadi さない.",
      "SALAH: しなくて memakai なくて, bukan ないで.",
      "SALAH: すないで bukan bentuk -Nai yang valid.",
      "BENAR: します Kelompok III, しない + で ください."
    ]
  },
  "b17-73": {
    qa: "すわります Kelompok I, り menjadi ら + ないで ください.",
    oe: [
      "SALAH: すわりないで tidak mengubah り menjadi ら.",
      "BENAR: すわります Kelompok I, り menjadi ら, lalu + ないで ください.",
      "SALAH: すわらなくても いいです berarti tidak perlu duduk.",
      "SALAH: すわって ください justru meminta duduk."
    ]
  },
  "b17-74": {
    qa: "よまないで ください berarti tolong jangan membaca.",
    oe: [
      "SALAH: tidak perlu dibaca adalah よまなくても いいです.",
      "SALAH: harus dibaca adalah よまなければ なりません.",
      "BENAR: よまないで ください berarti tolong jangan membaca surat ini.",
      "SALAH: tolong baca nanti adalah あとで よんで ください."
    ]
  },
  "b17-75": {
    qa: "Bentuk yang benar: かかないで ください.",
    oe: [
      "BUKAN KUNCI: かきないで salah; き harus menjadi か.",
      "BUKAN KUNCI: かかなくて ください salah; pola ください memakai ないで.",
      "BUKAN KUNCI: かかないて ください salah; tidak ada bentuk ないて.",
      "KUNCI: かきます Kelompok I, き menjadi か, lalu かかないで ください."
    ]
  },
  "b17-76": {
    qa: "もって いきます Kelompok I, き menjadi か + なければ なりません.",
    oe: [
      "SALAH: もって いきなければ tidak mengubah き menjadi か.",
      "SALAH: もって いかなくても いいです berarti tidak perlu membawa.",
      "SALAH: もって いかないければ salah karena い tidak dicoret.",
      "BENAR: もって いきます Kelompok I, き menjadi か, lalu いかなければ なりません."
    ]
  },
  "b17-77": {
    qa: "もって きます Kelompok III menjadi こなければ なりません.",
    oe: [
      "SALAH: もって きなければ salah; きます berubah menjadi こない.",
      "BENAR: もって きます Kelompok III, こない menjadi こなければ なりません.",
      "SALAH: もって こなくても いいです berarti tidak perlu membawa datang.",
      "SALAH: もって こないければ salah karena い tidak dicoret."
    ]
  },
  "b17-78": {
    qa: "ざんぎょうします Kelompok III menjadi しなければ なりません.",
    oe: [
      "SALAH: ざんぎょうさなければ salah; します tidak menjadi さなければ.",
      "SALAH: ざんぎょうしなくても いいです berarti tidak perlu lembur.",
      "BENAR: ざんぎょうします Kelompok III, しない menjadi しなければ なりません.",
      "SALAH: ざんぎょうしないで ください berarti tolong jangan lembur."
    ]
  },
  "b17-79": {
    qa: "いきます Kelompok I, き menjadi か + なければ なりません.",
    oe: [
      "BENAR: いきます Kelompok I, き menjadi か, lalu いかなければ なりません.",
      "SALAH: いきなければ tidak mengubah き menjadi か.",
      "SALAH: いかないければ salah karena い tidak dicoret.",
      "SALAH: いかなくても いいです berarti tidak perlu pergi."
    ]
  },
  "b17-80": {
    qa: "かいます Kelompok I, い menjadi わ + なければ なりません.",
    oe: [
      "SALAH: かいなければ tidak mengubah い menjadi わ.",
      "SALAH: かあなければ salah karena い bukan berubah menjadi あ.",
      "SALAH: かわなくても いいです berarti tidak perlu membeli.",
      "BENAR: かいます Kelompok I, い menjadi わ, lalu かわなければ なりません."
    ]
  },
  "b17-81": {
    qa: "おきます (bangun) Kelompok II menjadi おきなければ なりません.",
    oe: [
      "SALAH: おかなければ berasal dari おきます (meletakkan) Kelompok I.",
      "BENAR: おきます (bangun tidur) Kelompok II, おきない menjadi おきなければ なりません.",
      "SALAH: おきなくても いいです berarti tidak perlu bangun.",
      "SALAH: おきないければ salah karena い tidak dicoret."
    ]
  },
  "b17-82": {
    qa: "のりかえます Kelompok II menjadi のりかえなければ なりません.",
    oe: [
      "SALAH: のりかえらなければ salah karena のりかえます Kelompok II.",
      "SALAH: のりかえなくても いいです berarti tidak perlu pindah.",
      "BENAR: のりかえます Kelompok II, のりかえない menjadi のりかえなければ なりません.",
      "SALAH: のりかえないければ salah karena い tidak dicoret."
    ]
  },
  "b17-83": {
    qa: "おしえます Kelompok II menjadi おしえなければ なりません.",
    oe: [
      "BENAR: おしえます Kelompok II, おしえない menjadi おしえなければ なりません.",
      "SALAH: おしえらなければ salah karena おしえます Kelompok II.",
      "SALAH: おしえなくても いいです berarti tidak perlu memberi tahu.",
      "SALAH: おしえないければ salah karena い tidak dicoret."
    ]
  },
  "b17-84": {
    qa: "やすみます Kelompok I, み menjadi ま + なければ なりません.",
    oe: [
      "SALAH: やすみなければ tidak mengubah み menjadi ま.",
      "SALAH: やすまなくても いいです berarti tidak perlu libur.",
      "SALAH: やすまないければ salah karena い tidak dicoret.",
      "BENAR: やすみます Kelompok I, み menjadi ま, lalu やすまなければ なりません."
    ]
  },
  "b17-85": {
    qa: "Rasa sakit pada bagian tubuh memakai pola [bagian tubuh] が いたいです.",
    oe: [
      "SALAH: を menandai objek, bukan bagian tubuh yang sakit.",
      "BENAR: が menandai bagian tubuh yang sakit, あたまが いたいです.",
      "SALAH: は menandai topik, bukan penanda rasa sakit.",
      "SALAH: に tidak dipakai dalam pola ini."
    ]
  },
  "b17-86": {
    qa: "2、3にち berarti dua atau tiga hari.",
    oe: [
      "SALAH: tanda koma pada 2、3にち bermakna perkiraan '2 atau 3', bukan 23 hari.",
      "SALAH: tanggal 23 adalah 23にち tanpa koma, sedangkan 2、3にち bermakna rentang.",
      "BENAR: 2、3～ + kata bantu bilangan berarti 'dua atau tiga ~', jadi 2、3にち = dua atau tiga hari.",
      "SALAH: 3 minggu adalah 3しゅうかん; 2、3にち berarti dua atau tiga hari."
    ]
  },
  "b17-87": {
    qa: "Tenggat memakai までに, dan きます menjadi こなければ なりません.",
    oe: [
      "BENAR: までに menyatakan paling lambat, dan きます menjadi こなければ なりません.",
      "SALAH: まで bukan tenggat, dan きなければ salah karena きます menjadi こない.",
      "SALAH: こなくても いいです berarti tidak perlu datang.",
      "SALAH: いかないで ください berarti tolong jangan pergi."
    ]
  },
  "b17-88": {
    qa: "Bentuk yang benar: かえらなければ なりません.",
    oe: [
      "BUKAN KUNCI: かえらないければ salah karena い tidak dicoret.",
      "BUKAN KUNCI: かえりなければ tidak mengubah り menjadi ら.",
      "BUKAN KUNCI: かえらなくて なりません salah; pola keharusan memakai なければ.",
      "KUNCI: かえります Kelompok I, り menjadi ら, lalu かえらなければ なりません."
    ]
  },
  "b17-89": {
    qa: "いそぎます Kelompok I, ぎ menjadi が + なくても いいです.",
    oe: [
      "SALAH: いそぎなくても tidak mengubah ぎ menjadi が.",
      "SALAH: いそがなければ なりません berarti harus bergegas.",
      "BENAR: いそぎます Kelompok I, ぎ menjadi が, lalu いそがなくても いいです.",
      "SALAH: いそかなくても menghilangkan dakuten, padahal ぎ menjadi が."
    ]
  },
  "b17-90": {
    qa: "もって きます Kelompok III menjadi こない, coret い + くても いいです → こなくても いいです.",
    oe: [
      "BENAR: もって きます Kelompok III, こない menjadi こなくても いいです.",
      "SALAH: もって きなくても salah; きます berubah menjadi こない.",
      "SALAH: もって こなければ なりません berarti harus membawa datang.",
      "SALAH: もって こないで ください berarti tolong jangan membawa datang."
    ]
  },
  "b17-91": {
    qa: "みます Kelompok II menjadi みない, coret い + くても いいです → みなくても いいです.",
    oe: [
      "SALAH: みなければ なりません berarti harus melihat.",
      "SALAH: まないで ください salah konjugasi (みます Kelompok II menjadi みない, bukan ま) dan memakai pola larangan ないで ください.",
      "SALAH: みらなくても salah karena みます Kelompok II.",
      "BENAR: みます Kelompok II, みない menjadi みなくても いいです."
    ]
  },
  "b17-92": {
    qa: "コピーします Kelompok III menjadi コピーしなくても いいです.",
    oe: [
      "SALAH: コピーしなければ なりません berarti harus memfotokopi.",
      "BENAR: コピーします Kelompok III, コピーしない menjadi コピーしなくても いいです.",
      "SALAH: コピーさなくても salah; します tidak berubah menjadi さない.",
      "SALAH: コピーしないくても menyisakan huruf い pada bentuk-ない, padahal い harus dicoret sebelum ditambah くても (～なくても いいです)."
    ]
  },
  "b17-93": {
    qa: "だします Kelompok I, し menjadi さ + なくても いいです.",
    oe: [
      "SALAH: ださなければ なりません berarti harus menyerahkan.",
      "SALAH: だしなくても tidak mengubah し menjadi さ.",
      "BENAR: だします Kelompok I, し menjadi さ, lalu ださなくても いいです.",
      "SALAH: ださないくても menyisakan huruf い pada bentuk-ない, padahal い harus dicoret sebelum ditambah くても (～なくても いいです)."
    ]
  },
  "b17-94": {
    qa: "けします Kelompok I, し menjadi さ + なくても いいです.",
    oe: [
      "BENAR: けします Kelompok I, し menjadi さ, lalu けさなくても いいです.",
      "SALAH: けしなくても tidak mengubah し menjadi さ.",
      "SALAH: けさなければ なりません berarti harus mematikan.",
      "SALAH: けさないくても menyisakan huruf い pada bentuk-ない, padahal い harus dicoret sebelum ditambah くても (～なくても いいです)."
    ]
  },
  "b17-95": {
    qa: "かいます Kelompok I, い menjadi わ + なくても いいです.",
    oe: [
      "SALAH: かいなくても tidak mengubah い menjadi わ.",
      "SALAH: かわなければ なりません berarti harus membeli.",
      "SALAH: かあなくても salah karena い bukan berubah menjadi あ.",
      "BENAR: かいます Kelompok I, い menjadi わ, lalu かわなくても いいです."
    ]
  },
  "b17-96": {
    qa: "おきます (meletakkan) Kelompok I menjadi おかなくても いいです.",
    oe: [
      "SALAH: おきなくても berasal dari おきます (bangun tidur) Kelompok II.",
      "BENAR: おきます (meletakkan) Kelompok I, き menjadi か, lalu おかなくても いいです.",
      "SALAH: おかなければ なりません berarti harus meletakkan.",
      "SALAH: おかないくても menyisakan huruf い pada bentuk-ない, padahal い harus dicoret sebelum ditambah くても (～なくても いいです)."
    ]
  },
  "b17-97": {
    qa: "Jawaban いいえ untuk pertanyaan keharusan memakai なくても いいです.",
    oe: [
      "BENAR: ださなくても いいです berarti tidak perlu mengumpulkan hari ini.",
      "SALAH: ださなければ なりません berarti harus mengumpulkan.",
      "SALAH: ださないで ください berarti tolong jangan mengumpulkan.",
      "SALAH: だしては いけません berarti dilarang mengumpulkan."
    ]
  },
  "b17-98": {
    qa: "Tidak wajib diungkapkan dengan でなくても いいです.",
    oe: [
      "SALAH: でないで ください berarti tolong jangan ikut.",
      "SALAH: でては いけません berarti dilarang ikut.",
      "BENAR: でなくても いいです berarti tidak wajib ikut, boleh ikut atau tidak.",
      "SALAH: でなければ なりません berarti harus ikut."
    ]
  },
  "b17-99": {
    qa: "よびます Kelompok I, び menjadi ば + なくても いいです.",
    oe: [
      "SALAH: よびなくても tidak mengubah び menjadi ば.",
      "BENAR: よびます Kelompok I, び menjadi ば, lalu よばなくても いいです.",
      "SALAH: よばなければ なりません berarti harus memanggil.",
      "SALAH: よばないで ください berarti tolong jangan memanggil."
    ]
  },
  "b17-100": {
    qa: "Bentuk yang benar: こなくても いいです.",
    oe: [
      "KUNCI: きます Kelompok III, こない menjadi こなくても いいです.",
      "BUKAN KUNCI: きなくても salah; きます berubah menjadi こない.",
      "BUKAN KUNCI: こないくても menyisakan huruf い pada bentuk-ない; い harus dicoret sebelum ditambah くても (～なくても いいです).",
      "BUKAN KUNCI: こなくては いいです salah; pola yang benar なくても いいです."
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
  if (!/^b17-\d+$/.test(key)) {
    errors.push(`${key}: id bukan bab 17`);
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
