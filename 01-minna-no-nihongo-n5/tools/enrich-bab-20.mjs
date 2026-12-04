import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const dataDir = join(root, "web", "data", "bank");
const file = join(dataDir, "bab-20.json");

const FURIGANA_PAIR_RE = /([0-9０-９,]*[\u4e00-\u9faf々ヶ]+)\[([\u3040-\u309f\u30a0-\u30ffー]+)\]/g;

function findBareKanji(str) {
  const stripped = String(str || "").replace(FURIGANA_PAIR_RE, "");
  return stripped.match(/[\u4e00-\u9faf々ヶ]+/g);
}

const DATA = {
  "b20-16": {
    qa: "Bentuk biasa negatif non-lampau dari みます adalah みない.",
    oe: [
      "SALAH: みない sudah bentuk negatif; menambah だ keliru karena kata kerja tidak memakai だ.",
      "SALAH: みます adalah Kelompok II, jadi negatifnya みない, bukan みらない.",
      "SALAH: みなかった adalah lampau negatif, padahal konteksnya あした (nanti).",
      "BENAR: みます (Kel. II) menjadi みない, tanpa だ."
    ]
  },
  "b20-17": {
    qa: "いります termasuk Kelompok I, jadi bentuk biasa negatifnya いらない.",
    oe: [
      "BENAR: いります (Kel. I) menjadi いらない; り berubah menjadi ら + ない.",
      "SALAH: いない berasal dari います (ada), bukan いります (memerlukan).",
      "SALAH: いりない keliru karena いります bukan Kelompok II.",
      "SALAH: いらなかった adalah lampau negatif, padahal konteksnya rencana nanti."
    ]
  },
  "b20-18": {
    qa: "きのう menuntut bentuk lampau biasa でんわした.",
    oe: [
      "SALAH: でんわする adalah bentuk kamus (non-lampau).",
      "BENAR: でんわしました menjadi でんわした (bentuk biasa lampau).",
      "SALAH: でんわして adalah bentuk-て, bukan penutup kalimat.",
      "SALAH: でんわしない adalah negatif non-lampau."
    ]
  },
  "b20-21": {
    qa: "きます berubah menjadi こない, sehingga lampau negatifnya こなかった.",
    oe: [
      "BENAR: きませんでした menjadi こなかった (きます, こない, こなかった).",
      "SALAH: きなかった keliru karena akar きます berubah menjadi こ, bukan き.",
      "SALAH: こない adalah negatif non-lampau, bukan lampau.",
      "SALAH: きた adalah positif lampau ('datang')."
    ]
  },
  "b20-22": {
    qa: "あります adalah pengecualian: lampau positifnya あった.",
    oe: [
      "SALAH: ある adalah bentuk kamus (non-lampau).",
      "BENAR: ありました menjadi あった (bentuk biasa lampau dari あります).",
      "SALAH: ない adalah negatif non-lampau.",
      "SALAH: あるだった keliru karena kata kerja tidak memakai だ."
    ]
  },
  "b20-25": {
    qa: "KS-い lampau positif biasa cukup membuang です: おもしろかった.",
    oe: [
      "BENAR: おもしろかったです menjadi おもしろかった.",
      "SALAH: KS-い tidak memakai だった; だった hanya untuk KS-な dan kata benda.",
      "SALAH: おもしろくなかった adalah lampau negatif.",
      "SALAH: おもしろい adalah bentuk non-lampau."
    ]
  },
  "b20-26": {
    qa: "Lampau negatif KS-い biasa: むずかしくなかった, tanpa だ.",
    oe: [
      "SALAH: menambah だ setelah なかった keliru; KS-い tidak memakai だ.",
      "BENAR: むずかしくなかったです menjadi むずかしくなかった.",
      "SALAH: むずかしくないだった keliru; だった tidak dipakai pada KS-い.",
      "SALAH: むずかしくない adalah negatif non-lampau."
    ]
  },
  "b20-28": {
    qa: "Negatif dari いい memakai akar よい: よくない.",
    oe: [
      "SALAH: いくない keliru; いい berkonjugasi dengan akar よい.",
      "SALAH: いいじゃない bukan bentuk negatif baku dari いい; bentuknya よくない.",
      "SALAH: いかった keliru; lampau positifnya よかった.",
      "BENAR: よくないです menjadi よくない."
    ]
  },
  "b20-31": {
    qa: "KS-な lampau positif biasa memakai だった: しずかだった.",
    oe: [
      "SALAH: しずかだ adalah non-lampau positif.",
      "SALAH: しずかじゃない adalah negatif non-lampau.",
      "BENAR: しずかでした menjadi しずかだった (きのう = lampau).",
      "SALAH: しずかじゃなかった adalah lampau negatif."
    ]
  },
  "b20-32": {
    qa: "Kata benda lampau negatif biasa: じゃなかった.",
    oe: [
      "SALAH: だった adalah lampau positif.",
      "SALAH: じゃない adalah negatif non-lampau.",
      "SALAH: じゃありません masih bentuk sopan, bukan bentuk biasa.",
      "BENAR: やすみじゃ ありませんでした menjadi やすみじゃなかった."
    ]
  },
  "b20-34": {
    qa: "Dalam percakapan santai して いる disingkat menjadi してる.",
    oe: [
      "SALAH: した adalah lampau ('tadi'), tidak sesuai いま.",
      "BENAR: して いる menjadi してる, bentuk progresif kasual 'sedang melakukan'.",
      "SALAH: する adalah bentuk kamus, bukan 'sedang'.",
      "SALAH: しない adalah negatif."
    ]
  },
  "b20-35": {
    qa: "Tanya kasual membuang partikel を dan か: おさけ、のむ？",
    oe: [
      "SALAH: か tidak dipakai dalam tanya kasual akrab.",
      "SALAH: のみます adalah bentuk sopan, tidak cocok dengan jawaban kasual のまない.",
      "BENAR: のむ (bentuk kamus) + intonasi naik berarti 'minum?'.",
      "SALAH: kata kerja tidak memakai だ di akhir."
    ]
  },
  "b20-36": {
    qa: "けど adalah penghubung kasual bermakna 'tetapi'.",
    oe: [
      "SALAH: から berarti 'karena', bukan pertentangan.",
      "SALAH: と berarti 'dan/dengan', bukan pertentangan.",
      "SALAH: も berarti 'juga'.",
      "BENAR: せまいけど、きれいだ berarti 'sempit, tetapi cantik'."
    ]
  },
  "b20-37": {
    qa: "の？ menandai pertanyaan kasual: 'Sudah mau pulang ke negara asal?'.",
    oe: [
      "BENAR: もう くにへ かえるの？ berarti 'Sudah mau pulang ke negara asal?'.",
      "SALAH: 'kapan' memerlukan いつ.",
      "SALAH: bentuk negatifnya かえらないの？.",
      "SALAH: 'bagaimana caranya' memerlukan どうやって."
    ]
  },
  "b20-38": {
    qa: "どう するの？ berarti 'mau bagaimana / mau ngapain?'.",
    oe: [
      "SALAH: どこ menanyakan tempat, tidak cocok dengan する.",
      "BENAR: ひるごはん、どう するの？ berarti 'makan siang mau bagaimana?'.",
      "SALAH: だれ menanyakan orang.",
      "SALAH: どちら menanyakan pilihan arah, bukan cara."
    ]
  },
  "b20-39": {
    qa: "どう しようかな mengungkapkan kebingungan saat menimbang pilihan.",
    oe: [
      "SALAH: 'sudah selesai dan lega' bukan makna どう しようかな.",
      "SALAH: ini bukan penolakan, melainkan sedang berpikir.",
      "BENAR: 'Harus bagaimana ya enaknya?' saat bingung memilih.",
      "SALAH: tidak ada ajakan pulang dalam ungkapan ini."
    ]
  },
  "b20-40": {
    qa: "うん berarti 'ya' kasual, sedangkan ううん berarti 'tidak'.",
    oe: [
      "SALAH: ううん berarti 'tidak', bertentangan dengan いくよ.",
      "SALAH: いいえ adalah bentuk sopan, tidak cocok dengan gaya kasual.",
      "SALAH: ちがう berarti 'salah/bukan', bukan 'ya'.",
      "BENAR: うん berarti 'ya', sesuai いくよ."
    ]
  },
  "b20-41": {
    qa: "Pertanyaan lampau dan jawaban ううん menuntut lampau negatif おもしろくなかった.",
    oe: [
      "BENAR: きのうの えいが menuntut lampau negatif おもしろくなかった.",
      "SALAH: おもしろくない adalah negatif non-lampau.",
      "SALAH: おもしろかった positif, bertentangan dengan ううん.",
      "SALAH: おもしろいじゃない bukan bentuk baku KS-い."
    ]
  },
  "b20-42": {
    qa: "'Tahu sekarang' dinyatakan しって います, disingkat しってる.",
    oe: [
      "SALAH: しる adalah bentuk kamus; untuk 'tahu sekarang' dipakai しって いる.",
      "BENAR: しって います menjadi しってる (bentuk kasual).",
      "SALAH: しった berarti 'tadi tahu', bukan keadaan sekarang.",
      "SALAH: しらない berarti 'tidak tahu', bertentangan dengan これだよ."
    ]
  },
  "b20-46": {
    qa: "このあいだ berarti beberapa hari lalu; かった berarti membeli (lampau).",
    oe: [
      "SALAH: かった adalah lampau, bukan 'nanti mau membeli'.",
      "BENAR: 'Beberapa hari lalu aku membeli kimono, dan indah sekali'.",
      "SALAH: かった berarti 'membeli', bukan 'memperbaiki'.",
      "SALAH: kalimatnya positif, bukan 'tidak jadi membeli'."
    ]
  },
  "b20-47": {
    qa: "いった berarti pergi (lampau); こなかった berarti tidak datang (lampau).",
    oe: [
      "SALAH: ぼくは いった justru berarti 'aku pergi'.",
      "SALAH: こなかった berarti 'tidak datang', bukan 'datang'.",
      "BENAR: 'Aku pergi, tapi kamu tidak datang, ya'.",
      "SALAH: いった adalah lampau, bukan 'akan pergi'."
    ]
  },
  "b20-48": {
    qa: "せんしゅう menuntut lampau; negatif kasualnya べんきょうしなかった.",
    oe: [
      "SALAH: べんきょうしない adalah negatif non-lampau.",
      "SALAH: べんきょうした adalah positif lampau.",
      "SALAH: べんきょうしませんでした masih bentuk sopan.",
      "BENAR: べんきょうしなかった berarti 'tidak belajar' (lampau, kasual)."
    ]
  },
  "b20-49": {
    qa: "Kata benda + きのう menuntut lampau negatif あめじゃなかった.",
    oe: [
      "BENAR: きのうは あめじゃなかった berarti 'kemarin tidak hujan'.",
      "SALAH: あめじゃない adalah negatif non-lampau.",
      "SALAH: あめだった adalah positif lampau.",
      "SALAH: あめじゃありませんでした masih bentuk sopan."
    ]
  },
  "b20-50": {
    qa: "Jawaban 'enggak, enggak butuh' adalah ううん、いらない.",
    oe: [
      "SALAH: うん berarti 'ya', bertentangan dengan 'enggak'.",
      "BENAR: ううん ('tidak') + いらない ('tidak butuh').",
      "SALAH: いない berasal dari います (ada), bukan いります.",
      "SALAH: いらなかった adalah lampau, padahal pertanyaannya sekarang."
    ]
  },
  "b20-51": {
    qa: "かえります (Kel. I) menjadi かえらない.",
    oe: [
      "BENAR: かえります menjadi かえらない (り berubah menjadi ら + ない).",
      "SALAH: かえない berasal dari かいます (membeli).",
      "SALAH: かえりない keliru karena かえります bukan Kelompok II.",
      "SALAH: かえらなかった adalah lampau negatif."
    ]
  },
  "b20-52": {
    qa: "します menjadi しない lalu しなかった (lampau negatif biasa).",
    oe: [
      "SALAH: しない adalah negatif non-lampau.",
      "SALAH: した adalah positif lampau.",
      "BENAR: しませんでした menjadi しなかった.",
      "SALAH: しますなかった tidak ada; bentuknya しなかった."
    ]
  },
  "b20-53": {
    qa: "きます (Kel. III) bentuk kamusnya くる.",
    oe: [
      "SALAH: きる adalah kata kerja lain ('memakai/memotong').",
      "BENAR: きます menjadi くる (bentuk kamus).",
      "SALAH: きた adalah lampau positif.",
      "SALAH: こない adalah negatif."
    ]
  },
  "b20-54": {
    qa: "います (ada) termasuk Kelompok II, jadi negatifnya いない.",
    oe: [
      "SALAH: いらない berasal dari いります (memerlukan).",
      "SALAH: いなかった adalah lampau negatif, padahal いま.",
      "SALAH: いる adalah positif.",
      "BENAR: いません menjadi いない; だれも いない berarti 'tidak ada siapa pun'."
    ]
  },
  "b20-55": {
    qa: "かきます (き menjadi いた) berubah menjadi かいた pada lampau biasa.",
    oe: [
      "BENAR: かきました menjadi かいた.",
      "SALAH: かった berasal dari かいます (membeli).",
      "SALAH: かく adalah bentuk kamus.",
      "SALAH: かかない adalah negatif."
    ]
  },
  "b20-56": {
    qa: "まちます menjadi またない lalu またなかった.",
    oe: [
      "SALAH: またない adalah negatif non-lampau.",
      "SALAH: まらなかった keliru; まちます berubah menjadi また, bukan まら.",
      "BENAR: まちませんでした menjadi またなかった.",
      "SALAH: まちなかった keliru karena ち berubah menjadi た."
    ]
  },
  "b20-57": {
    qa: "わかります (Kel. I) menjadi わからない, tanpa だ.",
    oe: [
      "SALAH: kata kerja tidak memakai だ di akhir.",
      "BENAR: わかります menjadi わからない.",
      "SALAH: わからなかった adalah lampau negatif.",
      "SALAH: わかりない keliru karena わかります bukan Kelompok II."
    ]
  },
  "b20-58": {
    qa: "しらべます (Kel. II) lampau biasanya しらべた.",
    oe: [
      "SALAH: しらべる adalah bentuk kamus.",
      "SALAH: しらべない adalah negatif.",
      "SALAH: しらべった keliru; Kelompok II cukup ditambah た.",
      "BENAR: しらべました menjadi しらべた."
    ]
  },
  "b20-59": {
    qa: "なおします (Kel. I) bentuk kamusnya なおす.",
    oe: [
      "BENAR: なおします menjadi なおす.",
      "SALAH: なおしる tidak ada; Kelompok I tidak memakai しる.",
      "SALAH: なおした adalah lampau, padahal あとで (nanti).",
      "SALAH: なおさない adalah negatif."
    ]
  },
  "b20-60": {
    qa: "～たい berkonjugasi seperti KS-い; たべたくなかったです menjadi たべたくなかった.",
    oe: [
      "SALAH: たべたい adalah positif non-lampau.",
      "SALAH: たべたくない adalah negatif non-lampau.",
      "BENAR: たべたくなかった berarti 'tidak ingin makan' (lampau).",
      "SALAH: たべたかった adalah positif lampau."
    ]
  },
  "b20-61": {
    qa: "ふって いません menjadi ふって いない (negatif progresif biasa).",
    oe: [
      "SALAH: ～て ある bukan bentuk progresif negatif.",
      "BENAR: ふって いません menjadi ふって いない.",
      "SALAH: ふって いた adalah positif lampau.",
      "SALAH: ふらなかった berarti 'tidak turun (sekali)', bukan 'sedang tidak turun'."
    ]
  },
  "b20-62": {
    qa: "いい memakai akar よい: lampau negatifnya よくなかった.",
    oe: [
      "SALAH: いくなかった keliru; いい berkonjugasi dengan よい.",
      "SALAH: いいじゃなかった bukan bentuk baku.",
      "SALAH: よかった adalah positif lampau.",
      "BENAR: よくなかったです menjadi よくなかった."
    ]
  },
  "b20-63": {
    qa: "Negatif non-lampau KS-い biasa: さむくない, tanpa だ.",
    oe: [
      "SALAH: KS-い tidak memakai だ.",
      "SALAH: さむくなかった adalah lampau negatif.",
      "BENAR: さむくないです menjadi さむくない.",
      "SALAH: さむいじゃない bukan bentuk baku KS-い."
    ]
  },
  "b20-64": {
    qa: "KS-い lampau positif biasa: いそがしかった.",
    oe: [
      "BENAR: いそがしかったです menjadi いそがしかった.",
      "SALAH: KS-い tidak memakai だった.",
      "SALAH: いそがしくなかった adalah lampau negatif.",
      "SALAH: いそがしい adalah non-lampau."
    ]
  },
  "b20-65": {
    qa: "KS-な positif non-lampau biasa: です diganti だ, jadi きれいだ.",
    oe: [
      "SALAH: きれいじゃない adalah negatif.",
      "BENAR: きれいです menjadi きれいだ.",
      "SALAH: きれいだった adalah lampau.",
      "SALAH: きれいな hanya bentuk sebelum kata benda."
    ]
  },
  "b20-66": {
    qa: "きらい adalah KS-な, jadi negatifnya きらいじゃない.",
    oe: [
      "SALAH: きらいくない keliru; KS-な tidak memakai く.",
      "SALAH: きらいだ adalah positif.",
      "SALAH: きらいじゃなかった adalah lampau negatif.",
      "BENAR: きらいじゃ ありません menjadi きらいじゃない."
    ]
  },
  "b20-67": {
    qa: "KS-な lampau negatif biasa: べんりじゃなかった.",
    oe: [
      "SALAH: べんりだった adalah lampau positif.",
      "SALAH: べんりじゃない adalah negatif non-lampau.",
      "BENAR: べんりじゃ ありませんでした menjadi べんりじゃなかった.",
      "SALAH: べんりくなかった keliru; KS-な tidak memakai く."
    ]
  },
  "b20-68": {
    qa: "Kata benda + でした menjadi だった: びょうきだった.",
    oe: [
      "BENAR: びょうきでした menjadi びょうきだった (せんしゅう = lampau).",
      "SALAH: びょうきだ adalah non-lampau.",
      "SALAH: びょうきじゃない adalah negatif non-lampau.",
      "SALAH: びょうきじゃなかった adalah lampau negatif."
    ]
  },
  "b20-69": {
    qa: "Kata benda positif non-lampau biasa: です diganti だ.",
    oe: [
      "SALAH: かいしゃいんだった adalah lampau.",
      "BENAR: かいしゃいんです menjadi かいしゃいんだ.",
      "SALAH: かいしゃいんの bukan penutup predikat.",
      "SALAH: かいしゃいんじゃない adalah negatif."
    ]
  },
  "b20-70": {
    qa: "Tanya kasual pengalaman: ～た こと ある？",
    oe: [
      "SALAH: こと あります masih bentuk sopan.",
      "SALAH: ことが あった adalah lampau; pertanyaannya pengalaman umum.",
      "SALAH: こと だ tidak membentuk pola pengalaman.",
      "BENAR: たべた こと ある？ berarti 'pernah makan?' (kasual)."
    ]
  },
  "b20-71": {
    qa: "Tanya kasual kata benda membuang だ dan か: やすみ？",
    oe: [
      "SALAH: だ tidak dipakai dalam tanya kasual kata benda.",
      "SALAH: か tidak dipakai dalam tanya kasual akrab.",
      "BENAR: きょうは やすみ？ dengan intonasi naik.",
      "SALAH: penambahan の setelah kata benda tidak sesuai pola tanya kasual di sini."
    ]
  },
  "b20-72": {
    qa: "Tanya kasual lampau KS-な mempertahankan だった: たいへんだった？",
    oe: [
      "BENAR: きのうの テスト menuntut たいへんだった？ (だった + intonasi naik).",
      "SALAH: たいへんだ？ adalah non-lampau.",
      "SALAH: か tidak dipakai dalam tanya kasual akrab.",
      "SALAH: たいへんかった keliru; KS-な memakai だった, bukan かった."
    ]
  },
  "b20-73": {
    qa: "すき adalah KS-な; tanya kasual non-lampau membuang だ dan か.",
    oe: [
      "SALAH: だ dibuang dalam tanya kasual.",
      "BENAR: りょうり、すき？ berarti 'suka masakan Jepang?'.",
      "SALAH: か tidak dipakai dalam tanya kasual akrab.",
      "SALAH: すきな hanya bentuk sebelum kata benda."
    ]
  },
  "b20-74": {
    qa: "Tanya kasual kata kerja memakai bentuk biasa tanpa か: いく？",
    oe: [
      "SALAH: か tidak dipakai dalam tanya kasual.",
      "SALAH: kata kerja tidak memakai だ.",
      "SALAH: いきます adalah bentuk sopan.",
      "BENAR: いく？ dengan intonasi naik."
    ]
  },
  "b20-75": {
    qa: "Ajakan kasual ～ませんか menjadi bentuk -ない: のまない？",
    oe: [
      "SALAH: のむか bukan pola ajakan.",
      "SALAH: のみます adalah bentuk sopan.",
      "BENAR: コーヒー のまない？ berarti 'mau minum kopi?' (ajakan kasual).",
      "SALAH: のんだ adalah lampau, bukan ajakan."
    ]
  },
  "b20-76": {
    qa: "けさ menuntut lampau; tanya kasual tanpa か: たべた？",
    oe: [
      "BENAR: けさ、あさごはん たべた？ berarti 'pagi ini sudah makan?'.",
      "SALAH: たべる adalah non-lampau.",
      "SALAH: たべない adalah negatif.",
      "SALAH: か tidak dipakai dalam tanya kasual."
    ]
  },
  "b20-77": {
    qa: "Tanya kasual kata benda membuang だ: これ、きみの かばん？",
    oe: [
      "BUKAN KUNCI: たべた？ sudah benar, kata kerja bentuk biasa tanpa か.",
      "KUNCI: かばんだ？ salah karena だ harus dibuang pada tanya kasual kata benda.",
      "BUKAN KUNCI: さむい？ sudah benar, KS-い tanpa だ.",
      "BUKAN KUNCI: しずかだった？ sudah benar, lampau KS-な mempertahankan だった."
    ]
  },
  "b20-78": {
    qa: "Partikel ringan は, を, dan が paling sering dihilangkan dalam percakapan kasual.",
    oe: [
      "SALAH: に, で, へ menandai tempat/waktu dan umumnya tetap dipakai.",
      "SALAH: から, まで, より tetap dipakai karena maknanya penting.",
      "SALAH: と, や, の bukan kelompok yang paling sering hilang.",
      "BENAR: は (topik), を (objek), dan が (subjek) sering dihilangkan."
    ]
  },
  "b20-79": {
    qa: "Partikel で penanda alat transportasi tetap dipakai: なにで いく？",
    oe: [
      "SALAH: が menandai subjek, bukan alat.",
      "SALAH: を menandai objek.",
      "BENAR: なにで いく？ berarti 'pergi dengan apa?'.",
      "SALAH: は menandai topik, bukan alat."
    ]
  },
  "b20-80": {
    qa: "ううん (dua う) adalah 'tidak' kasual.",
    oe: [
      "BENAR: ううん berarti 'tidak', sesuai ぜんぜん わからない.",
      "SALAH: うん berarti 'ya', bertentangan dengan わからない.",
      "SALAH: はい adalah bentuk sopan.",
      "SALAH: そう berarti 'begitu', bukan 'tidak'."
    ]
  },
  "b20-81": {
    qa: "うん (satu う) adalah 'ya' kasual.",
    oe: [
      "SALAH: ううん berarti 'tidak', bertentangan dengan いくよ.",
      "BENAR: うん berarti 'ya', sesuai あさ 9じに いくよ.",
      "SALAH: いいえ adalah bentuk sopan.",
      "SALAH: だめ berarti 'tidak boleh'."
    ]
  },
  "b20-82": {
    qa: "けど berarti 'tetapi' dalam gaya kasual.",
    oe: [
      "SALAH: から berarti 'karena'.",
      "SALAH: と berarti 'dan/dengan'.",
      "SALAH: より berarti 'daripada'.",
      "BENAR: ふるいけど、しずかだ berarti 'tua, tetapi tenang'."
    ]
  },
  "b20-83": {
    qa: "KS-い tidak memakai だ; が kasual menjadi けど.",
    oe: [
      "SALAH: KS-い tidak memakai だ, dan が diganti けど.",
      "SALAH: から berarti 'karena', bukan 'tetapi'.",
      "BENAR: むずかしいけど、おもしろい (tanpa だ).",
      "SALAH: おもしろいだ keliru karena KS-い tidak memakai だ."
    ]
  },
  "b20-84": {
    qa: "けど menghubungkan keinginan dengan kenyataan yang berlawanan.",
    oe: [
      "BENAR: かえりたいけど、おかねが ない berarti 'ingin pulang, tapi tidak ada uang'.",
      "SALAH: から berarti 'karena', bukan pertentangan.",
      "SALAH: に menandai waktu/tempat/tujuan.",
      "SALAH: で menandai tempat/alat."
    ]
  },
  "b20-85": {
    qa: "みて いる disingkat menjadi みてる dalam percakapan kasual.",
    oe: [
      "SALAH: みる adalah bentuk kamus, bukan 'sedang'.",
      "BENAR: テレビを みてる berarti 'sedang menonton TV'.",
      "SALAH: みた adalah lampau.",
      "SALAH: みない adalah negatif."
    ]
  },
  "b20-86": {
    qa: "すんで いますか menjadi すんでる？ dalam gaya kasual.",
    oe: [
      "SALAH: すんだ adalah lampau ('dulu tinggal').",
      "SALAH: すむ adalah bentuk kamus, bukan 'sedang tinggal'.",
      "SALAH: すまない adalah negatif.",
      "BENAR: すんで います menjadi すんでる？"
    ]
  },
  "b20-93": {
    qa: "V-て ください kasual cukup V-て: これ みて！",
    oe: [
      "SALAH: みる bukan bentuk permintaan.",
      "BENAR: みて！ berarti 'lihat ini!' (permintaan kasual).",
      "SALAH: みた adalah lampau.",
      "SALAH: みない adalah negatif."
    ]
  },
  "b20-94": {
    qa: "しずか adalah KS-な, jadi negatif lampaunya しずかじゃなかった.",
    oe: [
      "BUKAN KUNCI: にぎやかだった benar, KS-な lampau positif.",
      "BUKAN KUNCI: たかくなかった benar, KS-い lampau negatif.",
      "BUKAN KUNCI: がくせいじゃない benar, kata benda negatif.",
      "KUNCI: しずかくなかった salah; KS-な memakai しずかじゃなかった."
    ]
  },
  "b20-95": {
    qa: "いい berkonjugasi dengan akar よい, jadi いくない salah.",
    oe: [
      "BUKAN KUNCI: よくない benar (negatif).",
      "BUKAN KUNCI: よかった benar (lampau positif).",
      "KUNCI: いくない salah; bentuk negatifnya よくない.",
      "BUKAN KUNCI: よくなかった benar (lampau negatif)."
    ]
  },
  "b20-96": {
    qa: "きょう (hari ini) memakai negatif non-lampau よくない.",
    oe: [
      "BENAR: あまり よくない berarti 'tidak begitu bagus' (sekarang).",
      "SALAH: いくない keliru; いい memakai akar よい.",
      "SALAH: いいじゃない bukan bentuk baku negatif いい.",
      "SALAH: よくなかった adalah lampau, padahal きょう."
    ]
  },
  "b20-97": {
    qa: "きのう menuntut lampau positif: しゅうりした.",
    oe: [
      "SALAH: しゅうりする adalah non-lampau.",
      "BENAR: しゅうりしました menjadi しゅうりした.",
      "SALAH: しゅうりしない adalah negatif non-lampau.",
      "SALAH: しゅうりしなかった adalah lampau negatif."
    ]
  },
  "b20-98": {
    qa: "Tanya kasual membuang だ dan か; jawaban positif memakai うん + ひまだよ.",
    oe: [
      "SALAH: ひまだ？ keliru karena だ dibuang, dan jawaban ひま tanpa だ kurang lengkap.",
      "SALAH: ひまか？ keliru karena か tidak dipakai dalam tanya kasual.",
      "SALAH: ううん berarti 'tidak', bertentangan dengan ひまだよ.",
      "BENAR: あした、ひま？ lalu うん、ひまだよ。"
    ]
  },
  "b20-99": {
    qa: "ううん、まだ berarti belum; いっしょに たべない？ adalah ajakan makan bersama.",
    oe: [
      "SALAH: ううん、まだ berarti belum makan.",
      "SALAH: tidak ada pernyataan tidak suka apel.",
      "BENAR: B belum makan dan mengajak A makan bersama kalau mau.",
      "SALAH: tidak ada permintaan membeli apel lagi."
    ]
  },
  "b20-100": {
    qa: "どう するの？ menanyakan rencana; どう しようかな berarti 'bagaimana ya enaknya'.",
    oe: [
      "SALAH: tidak ada pertanyaan 'pergi ke mana' maupun jawaban pulang.",
      "SALAH: tidak ada pertanyaan 'kapan mulai'.",
      "SALAH: どう するの？ bukan tentang tahun lalu.",
      "BENAR: 'Liburan musim panas nanti mau ngapain?' lalu 'Hmm, bagaimana ya... belum tahu'."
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
  if (!/^b20-\d+$/.test(key)) {
    errors.push(`${key}: id bukan bab 20`);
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
