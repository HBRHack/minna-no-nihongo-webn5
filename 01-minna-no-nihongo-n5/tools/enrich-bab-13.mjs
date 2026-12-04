import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const dataDir = join(root, "web", "data", "bank");
const file = join(dataDir, "bab-13.json");

const FURIGANA_PAIR_RE = /([0-9０-９,]*[\u4e00-\u9faf々ヶ]+)\[([\u3040-\u309f\u30a0-\u30ffー]+)\]/g;

function findBareKanji(str) {
  const stripped = String(str || "").replace(FURIGANA_PAIR_RE, "");
  return stripped.match(/[\u4e00-\u9faf々ヶ]+/g);
}

const DATA = {
  "b13-14": {
    qa: "Kata tanya なに menjadi subjek pola ほしい, sehingga memakai が.",
    oe: [
      "SALAH: で menandai tempat atau alat, bukan subjek keinginan.",
      "BENAR: なにが いちばん ほしいですか berarti 'apa yang paling ingin Anda miliki?'.",
      "SALAH: へ menandai arah gerak, bukan subjek keinginan.",
      "SALAH: を menandai objek kata kerja, tidak dipakai dengan ほしい."
    ]
  },
  "b13-16": {
    qa: "ともだち adalah objek dari むかえに いきます, sehingga memakai を.",
    oe: [
      "SALAH: で menandai tempat atau alat, bukan orang yang dijemput.",
      "SALAH: に menandai waktu atau tujuan, bukan objek penjemputan.",
      "BENAR: ともだちを むかえに いきます berarti pergi menjemput teman.",
      "SALAH: が menandai subjek, bukan orang yang dijemput."
    ]
  },
  "b13-18": {
    qa: "Kegiatan tujuan べんきょう ditandai に sebelum きました.",
    oe: [
      "SALAH: で menandai tempat atau alat, bukan tujuan kegiatan.",
      "SALAH: を menandai objek kata kerja, bukan tujuan datang.",
      "SALAH: へ menandai arah menuju tempat, bukan isi kegiatan.",
      "BENAR: べんきょうに きました berarti datang untuk belajar."
    ]
  },
  "b13-19": {
    qa: "Tempat tujuan pergerakan いきたい ditandai partikel へ.",
    oe: [
      "SALAH: で menandai tempat berlangsungnya tindakan, bukan arah tujuan.",
      "SALAH: を menandai objek atau tempat yang dilalui, bukan tujuan.",
      "SALAH: が menandai subjek, bukan arah tujuan.",
      "BENAR: どこへ いきたいですか berarti 'ingin pergi ke mana?'."
    ]
  },
  "b13-20": {
    qa: "Kata benda kegiatan かいもの ditambah に untuk menyatakan tujuan pergi.",
    oe: [
      "SALAH: を menandai objek kata kerja, bukan tujuan kegiatan.",
      "SALAH: で menandai tempat atau alat, bukan tujuan.",
      "BENAR: かいものに いきます berarti pergi untuk berbelanja.",
      "SALAH: が menandai subjek, bukan tujuan kegiatan."
    ]
  },
  "b13-22": {
    qa: "のみます → のみ + たいです menjadi のみたいです.",
    oe: [
      "SALAH: のみますたいです keliru karena ます harus dibuang lebih dulu.",
      "SALAH: のむたいです keliru karena bentuk kamus tidak dipakai sebelum たい.",
      "SALAH: のみたいでした keliru karena たい membentuk lampau dengan かった.",
      "BENAR: のみたいです berarti 'ingin minum'."
    ]
  },
  "b13-23": {
    qa: "いきます → いき + たいです menjadi いきたいです.",
    oe: [
      "SALAH: いってたいです keliru karena いって adalah bentuk-て, bukan batang ます.",
      "SALAH: いきますたいです keliru karena ます belum dibuang.",
      "SALAH: いくたいです keliru karena bentuk kamus tidak dipakai sebelum たい.",
      "BENAR: いきたいです berarti 'ingin pergi'."
    ]
  },
  "b13-24": {
    qa: "かいます → かい + たいです menjadi かいたいです.",
    oe: [
      "SALAH: かうたいです keliru karena bentuk kamus tidak dipakai sebelum たい.",
      "SALAH: かいますたいです keliru karena ます harus dibuang.",
      "SALAH: かってたいです keliru karena かって adalah bentuk-て.",
      "BENAR: かいたいです berarti 'ingin membeli'."
    ]
  },
  "b13-25": {
    qa: "あいます → あい + たいです menjadi あいたいです.",
    oe: [
      "SALAH: あいますたいです keliru karena ます belum dibuang.",
      "BENAR: あいたいです berarti 'ingin bertemu'.",
      "SALAH: あうたいです keliru karena bentuk kamus tidak dipakai sebelum たい.",
      "SALAH: あってたいです keliru karena あって adalah bentuk-て."
    ]
  },
  "b13-26": {
    qa: "ねます → ね + たいです menjadi ねたいです.",
    oe: [
      "SALAH: ねてたいです keliru karena ねて adalah bentuk-て.",
      "BENAR: ねたいです berarti 'ingin tidur'.",
      "SALAH: ねますたいです keliru karena ます harus dibuang.",
      "SALAH: ねるたいです keliru karena bentuk kamus tidak dipakai sebelum たい."
    ]
  },
  "b13-27": {
    qa: "みます → み + たいです menjadi みたいです.",
    oe: [
      "SALAH: みますたいです keliru karena ます belum dibuang.",
      "BENAR: みたいです berarti 'ingin menonton'.",
      "SALAH: みるたいです keliru karena bentuk kamus tidak dipakai sebelum たい.",
      "SALAH: みてたいです keliru karena みて adalah bentuk-て."
    ]
  },
  "b13-28": {
    qa: "します → し + たいです menjadi したいです.",
    oe: [
      "SALAH: してたいです keliru karena して adalah bentuk-て.",
      "SALAH: しますたいです keliru karena ます harus dibuang.",
      "SALAH: するたいです keliru karena bentuk kamus tidak dipakai sebelum たい.",
      "BENAR: したいです berarti 'ingin melakukan'."
    ]
  },
  "b13-30": {
    qa: "いきます → いき + たくないです menjadi いきたくないです.",
    oe: [
      "BENAR: いきたくないです berarti 'tidak ingin pergi'.",
      "SALAH: いきませんたいです keliru karena ません dan たい tidak digabung begitu.",
      "SALAH: いきたいじゃありません keliru karena negatif たい memakai たくない.",
      "SALAH: いかなくないです keliru karena itu negatif biasa, bukan negatif keinginan."
    ]
  },
  "b13-32": {
    qa: "かいます → かい + たかったです menjadi かいたかったです.",
    oe: [
      "BENAR: かいたかったです berarti 'dulu ingin membeli'.",
      "SALAH: かいたいでした keliru karena lampau たい memakai かった, bukan でした.",
      "SALAH: かいたくなかったです justru berarti 'dulu tidak ingin membeli'.",
      "SALAH: かいましたたいです keliru karena bentuk ました dan たい tidak digabung."
    ]
  },
  "b13-33": {
    qa: "ねます → ね + たくなかったです menjadi ねたくなかったです.",
    oe: [
      "BENAR: ねたくなかったです berarti 'dulu tidak ingin tidur'.",
      "SALAH: ねませんでしたたいです keliru karena ませんでした dan たい tidak digabung.",
      "SALAH: ねたかったじゃありません keliru karena たかった adalah bentuk positif lampau.",
      "SALAH: ねたくないでした keliru karena negatif lampau memakai くなかったです."
    ]
  },
  "b13-35": {
    qa: "ほしい adalah kata sifat-i, jadi lampaunya ほしかったです.",
    oe: [
      "SALAH: ほしくかったです keliru karena ほしい berubah menjadi ほしかった, bukan ほしくかった.",
      "BENAR: ほしかったです berarti 'dulu ingin'.",
      "SALAH: ほしかったでした keliru karena かった sudah mengandung makna lampau.",
      "SALAH: ほしいでした keliru karena kata sifat-i tidak dilampaukan dengan でした."
    ]
  },
  "b13-36": {
    qa: "Lampau negatif ほしい adalah ほしくなかったです.",
    oe: [
      "SALAH: ほしかったじゃありません keliru karena ほしかった adalah bentuk positif lampau.",
      "SALAH: ほしくなかったでした keliru karena くなかった sudah bermakna lampau.",
      "SALAH: ほしくないでした keliru karena negatif lampau memakai くなかったです.",
      "BENAR: ほしくなかったです berarti 'dulu tidak ingin'."
    ]
  },
  "b13-37": {
    qa: "Pola [benda] が ほしいです menyatakan ingin memiliki kamera baru.",
    oe: [
      "SALAH: Kalimat ini positif, bukan 'tidak ingin'.",
      "BENAR: あたらしい カメラが ほしいです berarti 'saya ingin kamera baru'.",
      "SALAH: かいました berarti 'sudah membeli', bukan keinginan.",
      "SALAH: かりたい berarti 'ingin meminjam', bukan ingin memiliki."
    ]
  },
  "b13-38": {
    qa: "たべたくないです menyatakan 'tidak ingin makan'.",
    oe: [
      "SALAH: 'tidak suka' dinyatakan dengan きらいです, bukan たくない.",
      "BENAR: たべたくないです berarti 'tidak ingin makan natto'.",
      "SALAH: Kalimat ini negatif, bukan 'ingin makan'.",
      "SALAH: 'sudah makan' dinyatakan dengan たべました."
    ]
  },
  "b13-39": {
    qa: "みたかったです menyatakan keinginan menonton pada masa lampau.",
    oe: [
      "SALAH: 'sudah menonton' dinyatakan dengan みました, bukan みたかったです.",
      "BENAR: きのう、えいがを みたかったです berarti 'kemarin saya ingin menonton film'.",
      "SALAH: Bentuk negatifnya adalah みたくなかったです.",
      "SALAH: きのう menandakan lampau, bukan keinginan sekarang."
    ]
  },
  "b13-40": {
    qa: "なにか のみたいですか menanyakan apakah ingin minum sesuatu.",
    oe: [
      "SALAH: たべたい berarti 'ingin makan', bukan minum.",
      "BENAR: なにか のみたいですか berarti 'apakah Anda ingin minum sesuatu?'.",
      "SALAH: Bentuk negatifnya adalah なにも のみたくないですか.",
      "SALAH: 'sudah minum' dinyatakan dengan のみました."
    ]
  },
  "b13-42": {
    qa: "かります → かり + に いきます menyatakan tujuan meminjam.",
    oe: [
      "SALAH: かりますに keliru karena bentuk ます tidak langsung ditambah に.",
      "SALAH: かりてに keliru karena かりて adalah bentuk-て.",
      "SALAH: かりるに keliru karena bentuk kamus tidak dipakai pada pola tujuan ini.",
      "BENAR: ほんを かりに いきます berarti pergi untuk meminjam buku."
    ]
  },
  "b13-43": {
    qa: "たべます → たべ + に いきます menyatakan tujuan makan.",
    oe: [
      "SALAH: たべてに keliru karena たべて adalah bentuk-て.",
      "BENAR: ひるごはんを たべに いきます berarti pergi untuk makan siang.",
      "SALAH: たべるに keliru karena bentuk kamus tidak dipakai pada pola tujuan ini.",
      "SALAH: たべますに keliru karena bentuk ます tidak langsung ditambah に."
    ]
  },
  "b13-44": {
    qa: "Kata benda kegiatan べんきょう langsung ditambah に untuk tujuan.",
    oe: [
      "BENAR: にほんごの べんきょうに きました berarti datang untuk belajar bahasa Jepang.",
      "SALAH: べんきょうで keliru karena で menandai tempat atau alat.",
      "SALAH: べんきょうを keliru karena を menandai objek kata kerja.",
      "SALAH: べんきょうするに keliru karena kata benda kegiatan tidak perlu ditambah する."
    ]
  },
  "b13-45": {
    qa: "さんぽ adalah kata benda kegiatan, sehingga memakai さんぽに.",
    oe: [
      "SALAH: さんぽで keliru karena で menandai tempat atau alat.",
      "BENAR: こうえんへ さんぽに いきませんか berarti 'mau pergi ke taman untuk jalan-jalan?'.",
      "SALAH: さんぽするに keliru karena kata benda kegiatan tidak perlu ditambah する.",
      "SALAH: さんぽを keliru karena を menandai objek kata kerja."
    ]
  },
  "b13-46": {
    qa: "かいもの adalah kata benda kegiatan, sehingga memakai かいものに.",
    oe: [
      "SALAH: かいものするに keliru karena kata benda kegiatan tidak perlu ditambah する.",
      "SALAH: かいものを keliru karena を menandai objek kata kerja.",
      "SALAH: かいもので keliru karena で menandai tempat atau alat.",
      "BENAR: スーパーへ かいものに いきます berarti pergi ke supermarket untuk berbelanja."
    ]
  },
  "b13-47": {
    qa: "みます → み + に いきます menyatakan tujuan menonton.",
    oe: [
      "SALAH: みてに keliru karena みて adalah bentuk-て.",
      "SALAH: みますに keliru karena bentuk ます tidak langsung ditambah に.",
      "BENAR: えいがを みに いきます berarti pergi untuk menonton film.",
      "SALAH: みるに keliru karena bentuk kamus tidak dipakai pada pola tujuan ini."
    ]
  },
  "b13-48": {
    qa: "むかえます → むかえ + に いきます menyatakan tujuan menjemput.",
    oe: [
      "SALAH: むかえてに keliru karena むかえて adalah bentuk-て.",
      "SALAH: むかえるに keliru karena bentuk kamus tidak dipakai pada pola tujuan ini.",
      "BENAR: ともだちを むかえに いきます berarti pergi menjemput teman.",
      "SALAH: むかえますに keliru karena bentuk ます tidak langsung ditambah に."
    ]
  },
  "b13-49": {
    qa: "Jawaban mengikuti pertanyaan いきたいですか, sehingga memakai いきたいです.",
    oe: [
      "SALAH: いきますたいです keliru karena ます harus dibuang sebelum たい.",
      "SALAH: いくたいです keliru karena bentuk kamus tidak dipakai sebelum たい.",
      "BENAR: おきなわへ いきたいです berarti 'saya ingin pergi ke Okinawa'.",
      "SALAH: いきたいでした keliru karena keinginan sekarang memakai たいです."
    ]
  },
  "b13-50": {
    qa: "Jawaban mengikuti pertanyaan たべたいですか, sehingga memakai たべたいです.",
    oe: [
      "SALAH: たべたいでした keliru karena bentuk sekarang memakai たいです.",
      "BENAR: すしが たべたいです berarti 'saya ingin makan sushi'.",
      "SALAH: たべますたいです keliru karena ます harus dibuang sebelum たい.",
      "SALAH: たべるたいです keliru karena bentuk kamus tidak dipakai sebelum たい."
    ]
  },
  "b13-51": {
    qa: "のどが かわきました berarti 'saya haus' (tenggorokan kering).",
    oe: [
      "BENAR: のどが かわきました secara harfiah berarti tenggorokan menjadi kering, yaitu haus.",
      "SALAH: 'saya lapar' adalah おなかが すきました.",
      "SALAH: 'saya kenyang' adalah おなかが いっぱいです.",
      "SALAH: 'saya lelah' adalah つかれました."
    ]
  },
  "b13-52": {
    qa: "おなかが すきました berarti 'saya lapar'.",
    oe: [
      "SALAH: 'saya haus' adalah のどが かわきました.",
      "BENAR: おなかが すきました berarti perut menjadi kosong, yaitu lapar.",
      "SALAH: 'saya kenyang' adalah おなかが いっぱいです.",
      "SALAH: 'saya kesepian' adalah さびしいです."
    ]
  },
  "b13-59": {
    qa: "Menginginkan benda memakai pola [benda] が ほしいです.",
    oe: [
      "KUNCI: わたしは おおきい くるまが ほしいです sudah benar dengan partikel が.",
      "BUKAN KUNCI: くるまを ほしいです keliru karena ほしい memakai が, bukan を.",
      "BUKAN KUNCI: くるまが たいです keliru karena たい menempel pada kata kerja, bukan kata benda.",
      "BUKAN KUNCI: くるまに ほしいです keliru karena に bukan partikel objek keinginan."
    ]
  },
  "b13-60": {
    qa: "あまり diikuti bentuk negatif; negatif ほしい adalah ほしくないです.",
    oe: [
      "SALAH: ほしいじゃありません keliru karena pola じゃありません untuk kata benda atau kata sifat-な.",
      "BENAR: ほしくないです berarti 'tidak (terlalu) menginginkannya'.",
      "SALAH: ほしたくないです keliru karena たい tidak menempel pada ほしい.",
      "SALAH: ほしかったです adalah bentuk positif lampau, bukan negatif."
    ]
  },
  "b13-61": {
    qa: "きのう menuntut bentuk lampau, sehingga memakai たべたくなかったです.",
    oe: [
      "SALAH: たべたくないです adalah bentuk sekarang, tidak sesuai きのう.",
      "SALAH: たべたかったです justru berarti 'dulu ingin makan'.",
      "BENAR: たべたくなかったです berarti 'dulu tidak ingin makan'.",
      "SALAH: たべませんでしたたいです keliru karena ませんでした dan たい tidak digabung."
    ]
  },
  "b13-62": {
    qa: "あいます → あい + に かえります menyatakan tujuan bertemu keluarga.",
    oe: [
      "SALAH: あいますに keliru karena bentuk ます tidak langsung ditambah に.",
      "SALAH: あいたいに keliru karena たい tidak dipakai pada pola tujuan ini.",
      "SALAH: あいを keliru karena を menandai objek, bukan tujuan.",
      "BENAR: かぞくに あいに かえります berarti pulang untuk bertemu keluarga."
    ]
  },
  "b13-63": {
    qa: "あそびます → あそび + に きます menyatakan tujuan bermain.",
    oe: [
      "BENAR: あそびに きます berarti datang untuk bermain.",
      "SALAH: あそびたいに keliru karena たい tidak dipakai pada pola tujuan ini.",
      "SALAH: あそびますに keliru karena bentuk ます tidak langsung ditambah に.",
      "SALAH: あそびを keliru karena を menandai objek, bukan tujuan."
    ]
  },
  "b13-64": {
    qa: "およぎます → およぎ + に いきます menyatakan tujuan berenang.",
    oe: [
      "SALAH: およぎたいに keliru karena たい tidak dipakai pada pola tujuan ini.",
      "BENAR: プールへ およぎに いきます berarti pergi ke kolam untuk berenang.",
      "SALAH: およぎますに keliru karena bentuk ます tidak langsung ditambah に.",
      "SALAH: およぎを keliru karena を menandai objek, bukan tujuan."
    ]
  },
  "b13-65": {
    qa: "Tujuan tempat memakai へ dan kegiatan つり memakai に.",
    oe: [
      "BUKAN KUNCI: つりを いきます keliru karena を tidak dipakai untuk tujuan kegiatan.",
      "BUKAN KUNCI: かわで つりに いきます keliru karena で bukan penanda tujuan tempat.",
      "KUNCI: かわへ つりに いきます berarti pergi ke sungai untuk memancing.",
      "BUKAN KUNCI: つりしに いきます keliru karena つり adalah kata benda kegiatan, tanpa し."
    ]
  },
  "b13-66": {
    qa: "Kata benda kegiatan かいもの langsung ditambah に, tanpa し.",
    oe: [
      "SALAH: かいものしに keliru karena kata benda kegiatan tidak perlu ditambah し.",
      "SALAH: かいものを keliru karena を menandai objek kata kerja.",
      "SALAH: かいものしますに keliru karena bentuk ます tidak langsung ditambah に.",
      "BENAR: デパートへ かいものに いきませんか berarti 'mau pergi ke department store untuk berbelanja?'."
    ]
  },
  "b13-69": {
    qa: "ごろ dipakai setelah titik waktu untuk 'kira-kira pukul 12'.",
    oe: [
      "SALAH: ぐらい dipakai untuk durasi atau jumlah, bukan titik waktu.",
      "SALAH: だけ berarti 'hanya', tidak menyatakan perkiraan waktu.",
      "BENAR: 12じごろ berarti 'kira-kira pukul 12'.",
      "SALAH: より berarti 'daripada', bukan perkiraan waktu."
    ]
  },
  "b13-70": {
    qa: "Tujuan tempat memakai へ dan kegiatan スキー memakai に.",
    oe: [
      "BUKAN KUNCI: スキーを いきます keliru karena を tidak dipakai untuk tujuan kegiatan.",
      "BUKAN KUNCI: やまで スキーに いきます keliru karena で bukan penanda tujuan tempat.",
      "BUKAN KUNCI: スキーしますに いきます keliru karena bentuk ます tidak langsung ditambah に.",
      "KUNCI: やまへ スキーに いきます berarti pergi ke gunung untuk bermain ski."
    ]
  },
  "b13-71": {
    qa: "Benda yang diinginkan pada pola ほしい memakai partikel が.",
    oe: [
      "KUNCI: しろい じてんしゃが ほしいです sudah benar dengan partikel が.",
      "BUKAN KUNCI: じてんしゃを ほしいです keliru karena ほしい memakai が, bukan を.",
      "BUKAN KUNCI: じてんしゃに ほしいです keliru karena に bukan partikel objek keinginan.",
      "BUKAN KUNCI: ほしたいです keliru karena ほしい tidak berubah menjadi ほしたい."
    ]
  },
  "b13-72": {
    qa: "Bentuk tujuan yang salah adalah およぎますに, seharusnya およぎに.",
    oe: [
      "BUKAN KUNCI: プールへ およぎに いきました sudah benar memakai batang ます + に.",
      "KUNCI: プールへ およぎますに いきました salah karena bentuk ます tidak langsung ditambah に.",
      "BUKAN KUNCI: こうえんへ あそびに いきました sudah benar memakai batang ます + に.",
      "BUKAN KUNCI: レストランへ しょくじに いきました sudah benar karena しょくじ kata benda kegiatan + に."
    ]
  },
  "b13-74": {
    qa: "Saat ditanya ごちゅうもんは, sebutkan pesanan lalu おねがいします.",
    oe: [
      "SALAH: おなかが いっぱいです berarti 'saya kenyang', bukan jawaban pesanan.",
      "SALAH: ごちそうさまでした diucapkan setelah selesai makan.",
      "SALAH: ていしょくが ほしいでした salah bentuk dan bukan cara memesan di restoran.",
      "BENAR: ていしょくと ぎゅうどんを おねがいします berarti 'saya pesan set menu dan gyudon'."
    ]
  },
  "b13-75": {
    qa: "そう しましょう dipakai untuk menyetujui ajakan atau usulan.",
    oe: [
      "SALAH: いいえ、まだです berarti 'belum', tidak menyetujui ajakan.",
      "SALAH: しょうしょう おまち ください adalah ungkapan pelayan, bukan jawaban ajakan.",
      "SALAH: べつべつに おねがいします berarti 'tolong dipisah', tidak nyambung dengan ajakan.",
      "BENAR: ええ、そう しましょう berarti 'ya, ayo lakukan begitu'."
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
  if (!/^b13-\d+$/.test(key)) {
    errors.push(`${key}: id bukan bab 13`);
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
