import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const dataDir = join(root, "web", "data", "bank");
const file = join(dataDir, "bab-12.json");

const FURIGANA_PAIR_RE = /([0-9０-９,]*[\u4e00-\u9faf々ヶ]+)\[([\u3040-\u309f\u30a0-\u30ffー]+)\]/g;

function findBareKanji(str) {
  const stripped = String(str || "").replace(FURIGANA_PAIR_RE, "");
  return stripped.match(/[\u4e00-\u9faf々ヶ]+/g);
}

const DATA = {
  "b12-05": {
    qa: "はやい berarti 'cepat'.",
    oe: [
      "SALAH: 'kuat' adalah つよい, bukan はやい.",
      "BENAR: はやい berarti 'cepat'.",
      "SALAH: 'lambat' adalah おそい, bukan はやい.",
      "SALAH: 'lemah' adalah よわい, bukan はやい."
    ]
  },
  "b12-06": {
    qa: "おそい berarti 'lambat'.",
    oe: [
      "SALAH: 'cepat' adalah はやい, bukan おそい.",
      "BENAR: おそい berarti 'lambat'.",
      "SALAH: 'dingin' adalah さむい atau つめたい, bukan おそい.",
      "SALAH: 'panas' adalah あつい, bukan おそい."
    ]
  },
  "b12-07": {
    qa: "おおい berarti 'banyak' (untuk jumlah orang atau benda).",
    oe: [
      "SALAH: 'sedikit' adalah すくない, bukan おおい.",
      "SALAH: 'besar' adalah おおきい, bukan おおい.",
      "SALAH: 'kecil' adalah ちいさい, bukan おおい.",
      "BENAR: おおい berarti 'banyak'."
    ]
  },
  "b12-08": {
    qa: "すくない berarti 'sedikit', kebalikan dari おおい.",
    oe: [
      "SALAH: 'panjang' adalah ながい, bukan すくない.",
      "BENAR: すくない berarti 'sedikit'.",
      "SALAH: 'banyak' adalah おおい, bukan すくない.",
      "SALAH: 'pendek' adalah みじかい, bukan すくない."
    ]
  },
  "b12-09": {
    qa: "あたたかい berarti 'hangat'.",
    oe: [
      "SALAH: 'sangat panas' adalah あつい, bukan あたたかい.",
      "SALAH: 'dingin' adalah さむい atau つめたい, bukan あたたかい.",
      "BENAR: あたたかい berarti 'hangat'.",
      "SALAH: 'sejuk' adalah すずしい, bukan あたたかい."
    ]
  },
  "b12-10": {
    qa: "すずしい berarti 'sejuk'.",
    oe: [
      "SALAH: 'hangat' adalah あたたかい, bukan すずしい.",
      "BENAR: すずしい berarti 'sejuk'.",
      "SALAH: 'sangat dingin' adalah さむい, bukan すずしい.",
      "SALAH: 'panas' adalah あつい, bukan すずしい."
    ]
  },
  "b12-14": {
    qa: "の中[なか]で berarti di antara suatu kelompok.",
    oe: [
      "SALAH: に menandai waktu atau tempat, bukan lingkup kelompok.",
      "SALAH: と menghubungkan dua pilihan, bukan lingkup.",
      "BENAR: で dalam の なかで menandai lingkup di antara kelompok.",
      "SALAH: を menandai objek, bukan lingkup."
    ]
  },
  "b12-15": {
    qa: "Pola A と B と どちらが memakai と untuk kedua pilihan.",
    oe: [
      "BENAR: と menghubungkan dua pilihan dalam pola どちらが.",
      "SALAH: より menandai pembanding, bukan pilihan.",
      "SALAH: が menandai subjek, bukan penghubung pilihan.",
      "SALAH: の menyatakan milik, bukan pilihan."
    ]
  },
  "b12-16": {
    qa: "は menandai topik yang dibandingkan.",
    oe: [
      "SALAH: で menandai tempat atau cara.",
      "SALAH: を menandai objek.",
      "BENAR: は menandai topik この くるま yang dibandingkan.",
      "SALAH: に menandai waktu atau tujuan."
    ]
  },
  "b12-17": {
    qa: "どちらも berarti keduanya.",
    oe: [
      "SALAH: どちらが menanyakan pilihan, bukan menyatakan keduanya.",
      "BENAR: どちらも berarti keduanya.",
      "SALAH: を menandai objek.",
      "SALAH: は menandai topik."
    ]
  },
  "b12-18": {
    qa: "Subjek yang paling disukai ditandai partikel が.",
    oe: [
      "SALAH: を menandai objek kata kerja transitif.",
      "BENAR: が menandai subjek yang paling disukai.",
      "SALAH: は menandai topik, bukan subjek pada すき.",
      "SALAH: に menandai waktu atau tempat."
    ]
  },
  "b12-21": {
    qa: "かんたん adalah KS-な sehingga lampau positifnya でした.",
    oe: [
      "SALAH: じゃありませんでした adalah negatif, padahal kalimatnya positif.",
      "SALAH: かったです dipakai untuk KS-い.",
      "SALAH: くなかったです adalah lampau negatif KS-い.",
      "BENAR: かんたん adalah KS-な sehingga lampau positifnya でした."
    ]
  },
  "b12-22": {
    qa: "しずか adalah KS-な sehingga lampau positifnya しずかでした.",
    oe: [
      "BENAR: しずか adalah KS-な sehingga lampau positifnya でした.",
      "SALAH: かったです dipakai untuk KS-い.",
      "SALAH: ででした tidak ada dalam tata bahasa Jepang.",
      "SALAH: かったでした tidak ada dalam tata bahasa Jepang."
    ]
  },
  "b12-23": {
    qa: "KS-な lampau negatif dibentuk dengan じゃありませんでした.",
    oe: [
      "SALAH: じゃありません adalah negatif sekarang, bukan lampau.",
      "SALAH: くなかったです dipakai untuk KS-い.",
      "SALAH: でした adalah positif, padahal kalimatnya negatif.",
      "BENAR: じゃありませんでした adalah lampau negatif KS-な."
    ]
  },
  "b12-25": {
    qa: "KS-い lampau negatif: buang い lalu tambah くなかったです.",
    oe: [
      "SALAH: くないでした tidak baku.",
      "SALAH: じゃありませんでした dipakai untuk KS-な.",
      "BENAR: あつい menjadi あつくなかったです.",
      "SALAH: かったです adalah positif, padahal あまり menuntut negatif."
    ]
  },
  "b12-26": {
    qa: "さむい menjadi さむかったです pada lampau positif.",
    oe: [
      "SALAH: いでした tidak ada dalam tata bahasa Jepang.",
      "BENAR: さむい menjadi さむかったです.",
      "SALAH: でした dipakai untuk KS-な atau kata benda.",
      "SALAH: くなかったです negatif, padahal とても menandakan positif."
    ]
  },
  "b12-27": {
    qa: "さむい menjadi さむくなかったです pada lampau negatif.",
    oe: [
      "BENAR: さむい menjadi さむくなかったです.",
      "SALAH: じゃありませんでした dipakai untuk KS-な.",
      "SALAH: くないでした tidak baku.",
      "SALAH: かったです positif, padahal あまり menuntut negatif."
    ]
  },
  "b12-28": {
    qa: "たのしい menjadi たのしかったです pada lampau positif.",
    oe: [
      "BENAR: たのしい menjadi たのしかったです.",
      "SALAH: でした dipakai untuk KS-な.",
      "SALAH: いでした tidak ada dalam tata bahasa Jepang.",
      "SALAH: くなかったです negatif, padahal とても menandakan positif."
    ]
  },
  "b12-29": {
    qa: "たのしい menjadi たのしくなかったです pada lampau negatif.",
    oe: [
      "BENAR: たのしい menjadi たのしくなかったです.",
      "SALAH: かったです positif, padahal あまり menuntut negatif.",
      "SALAH: くないでした tidak baku.",
      "SALAH: でした dipakai untuk KS-な."
    ]
  },
  "b12-30": {
    qa: "いそがしい menjadi いそがしかったです pada lampau positif.",
    oe: [
      "SALAH: いでした tidak ada dalam tata bahasa Jepang.",
      "BENAR: いそがしい menjadi いそがしかったです.",
      "SALAH: くなかったです negatif, padahal とても menandakan positif.",
      "SALAH: でした dipakai untuk KS-な."
    ]
  },
  "b12-31": {
    qa: "いそがしい menjadi いそがしくなかったです pada lampau negatif.",
    oe: [
      "SALAH: じゃありませんでした dipakai untuk KS-な.",
      "BENAR: いそがしい menjadi いそがしくなかったです.",
      "SALAH: かったです positif, padahal あまり menuntut negatif.",
      "SALAH: くないでした tidak baku."
    ]
  },
  "b12-33": {
    qa: "Lampau negatif dari いい adalah よくなかったです.",
    oe: [
      "BENAR: いい berubah menjadi よく, lalu よくなかったです.",
      "SALAH: よくないでした tidak baku.",
      "SALAH: よかったです positif, padahal あまり menuntut negatif.",
      "SALAH: いくなかったです salah karena いい berubah menjadi よく."
    ]
  },
  "b12-34": {
    qa: "おいしい menjadi おいしかったです pada lampau positif.",
    oe: [
      "BENAR: おいしい menjadi おいしかったです.",
      "SALAH: おいしいでした tidak baku untuk KS-い.",
      "SALAH: おいしかったでした memakai penanda lampau ganda; ～かった sudah lampau sehingga cukup ditutup です, bukan でした.",
      "SALAH: おいしくかったです salah karena menambahkan く sebelum かった; cukup buang い menjadi おいしかったです."
    ]
  },
  "b12-35": {
    qa: "やすい menjadi やすくなかったです pada lampau negatif.",
    oe: [
      "SALAH: やすかったです positif, padahal あまり menuntut negatif.",
      "SALAH: やすくないでした tidak baku.",
      "SALAH: やすいでした tidak baku untuk KS-い.",
      "BENAR: やすい menjadi やすくなかったです."
    ]
  },
  "b12-37": {
    qa: "ずっと memperkuat perbandingan menjadi jauh lebih.",
    oe: [
      "SALAH: より menyatakan perbandingan, bukan sama besar.",
      "SALAH: ずっと おおきい berarti jauh lebih besar, bukan sedikit lebih kecil.",
      "SALAH: Arah perbandingannya terbalik antara Rusia dan Jepang.",
      "BENAR: Pola ロシアは にほんより + ずっと おおきいです berarti Rusia jauh lebih besar daripada Jepang."
    ]
  },
  "b12-38": {
    qa: "Jawaban perbandingan dua hal memakai のほうが.",
    oe: [
      "SALAH: より menandai pembanding, bukan pilihan yang dipilih.",
      "SALAH: のなかで dipakai untuk superlatif.",
      "SALAH: が いちばん dipakai untuk superlatif, bukan dua pilihan.",
      "BENAR: ふゆの ほうが すきです menandai pilihan yang lebih disukai."
    ]
  },
  "b12-39": {
    qa: "のほうが menandai pilihan yang lebih baik di antara dua hal.",
    oe: [
      "SALAH: まで menandai batas.",
      "SALAH: ほど menyatakan perkiraan atau derajat.",
      "SALAH: ぐらい menyatakan kira-kira.",
      "BENAR: コーヒーの ほうが いいです menandai pilihan yang lebih baik."
    ]
  },
  "b12-40": {
    qa: "どちらも berarti keduanya untuk dua pilihan.",
    oe: [
      "SALAH: いちばん dipakai untuk superlatif tiga hal atau lebih.",
      "SALAH: どれも dipakai untuk tiga pilihan atau lebih.",
      "SALAH: ずっと memperkuat perbandingan.",
      "BENAR: どちらも すきです berarti suka keduanya."
    ]
  },
  "b12-41": {
    qa: "Untuk hal atau benda dipakai なに.",
    oe: [
      "BENAR: なに menanyakan benda atau hal.",
      "SALAH: どこ menanyakan tempat.",
      "SALAH: だれ menanyakan orang.",
      "SALAH: いつ menanyakan waktu."
    ]
  },
  "b12-42": {
    qa: "Untuk tempat dipakai どこ.",
    oe: [
      "SALAH: いつ menanyakan waktu.",
      "SALAH: だれ menanyakan orang.",
      "SALAH: なに menanyakan benda atau hal.",
      "BENAR: どこ menanyakan tempat seperti きょうと."
    ]
  },
  "b12-43": {
    qa: "Untuk orang dipakai だれ.",
    oe: [
      "SALAH: なに menanyakan benda.",
      "SALAH: どれ menanyakan benda dari suatu pilihan.",
      "BENAR: だれ menanyakan orang seperti ヤンさん.",
      "SALAH: どこ menanyakan tempat."
    ]
  },
  "b12-44": {
    qa: "Untuk waktu atau bulan dipakai いつ.",
    oe: [
      "SALAH: どこ menanyakan tempat.",
      "SALAH: なに menanyakan benda.",
      "BENAR: いつ menanyakan waktu atau bulan.",
      "SALAH: だれ menanyakan orang."
    ]
  },
  "b12-46": {
    qa: "Superlatif memakai の中[なか]で ... が いちばん.",
    oe: [
      "BUKAN KUNCI: スポーツで dan より salah untuk menyatakan superlatif.",
      "KUNCI: スポーツの なかで サッカーが いちばん おもしろいです adalah pola superlatif yang benar.",
      "BUKAN KUNCI: より membandingkan dua hal, bukan menyatakan paling.",
      "BUKAN KUNCI: より salah posisi dan tidak diperlukan dalam superlatif."
    ]
  },
  "b12-48": {
    qa: "Pola の中[なか]で ... が いちばん menyatakan yang paling di antara kelompok.",
    oe: [
      "KUNCI: くだものの なかで りんごが いちばん すきです adalah pola superlatif yang benar.",
      "BUKAN KUNCI: くだものが りんごの ほうが いちばん mencampur penanda subjek ganda dan のほうが (untuk dua pilihan) dengan いちばん.",
      "BUKAN KUNCI: より membandingkan dua hal, bukan menyatakan paling.",
      "BUKAN KUNCI: どちらが salah untuk superlatif."
    ]
  },
  "b12-49": {
    qa: "A は B より あつい berarti A lebih panas daripada B.",
    oe: [
      "SALAH: Arah perbandingan terbalik antara musim panas dan semi.",
      "SALAH: Kalimatnya positif, bukan berarti tidak sepanas.",
      "BENAR: Pola なつは はるより あついです berarti musim panas lebih panas daripada musim semi.",
      "SALAH: より menyatakan perbedaan, bukan sama panasnya."
    ]
  },
  "b12-51": {
    qa: "あまい berarti 'manis', kebalikan dari からい.",
    oe: [
      "BENAR: あまい berarti 'manis'.",
      "SALAH: 'pedas' adalah からい, bukan あまい.",
      "SALAH: 'hangat' adalah あたたかい, bukan あまい.",
      "SALAH: 'ringan' adalah かるい, bukan あまい."
    ]
  },
  "b12-52": {
    qa: "からい berarti 'pedas'.",
    oe: [
      "SALAH: 'manis' adalah あまい, bukan からい.",
      "BENAR: からい berarti 'pedas'.",
      "SALAH: 'berat' adalah おもい, bukan からい.",
      "SALAH: 'sejuk' adalah すずしい, bukan からい."
    ]
  },
  "b12-53": {
    qa: "おもい berarti 'berat', kebalikan dari かるい.",
    oe: [
      "SALAH: 'ringan' adalah かるい, bukan おもい.",
      "SALAH: 'jauh' adalah とおい, bukan おもい.",
      "BENAR: おもい berarti 'berat'.",
      "SALAH: 'cepat' adalah はやい, bukan おもい."
    ]
  },
  "b12-54": {
    qa: "かるい berarti 'ringan', kebalikan dari おもい.",
    oe: [
      "SALAH: 'berat' adalah おもい, bukan かるい.",
      "SALAH: 'lambat' adalah おそい, bukan かるい.",
      "SALAH: 'dekat' adalah ちかい, bukan かるい.",
      "BENAR: かるい berarti 'ringan'."
    ]
  },
  "b12-55": {
    qa: "きせつ (季節[きせつ]) berarti 'musim' (はる・なつ・あき・ふゆ).",
    oe: [
      "BENAR: きせつ berarti 'musim'.",
      "SALAH: 'cuaca' adalah てんき, bukan きせつ.",
      "SALAH: 'dunia' adalah せかい, bukan きせつ.",
      "SALAH: 'festival' adalah おまつり, bukan きせつ."
    ]
  },
  "b12-56": {
    qa: "くもり berarti 'mendung / berawan'.",
    oe: [
      "SALAH: 'salju' adalah ゆき, bukan くもり.",
      "BENAR: くもり berarti 'mendung / berawan'.",
      "SALAH: 'hujan' adalah あめ, bukan くもり.",
      "SALAH: 'hangat' adalah あたたかい, bukan くもり."
    ]
  },
  "b12-57": {
    qa: "もみじ (紅葉[もみじ]) berarti 'daun maple / daun musim gugur'.",
    oe: [
      "SALAH: 'bunga sakura' adalah さくら, bukan もみじ.",
      "SALAH: 'merangkai bunga' adalah いけばな, bukan もみじ.",
      "BENAR: もみじ berarti 'daun maple / daun musim gugur'.",
      "SALAH: 'festival tradisional' adalah おまつり, bukan もみじ."
    ]
  },
  "b12-58": {
    qa: "はじめて (初[はじ]めて) berarti 'untuk pertama kalinya'.",
    oe: [
      "SALAH: 'jauh lebih' adalah ずっと, bukan はじめて.",
      "SALAH: 'paling' adalah いちばん, bukan はじめて.",
      "SALAH: 'keduanya' adalah どちらも, bukan はじめて.",
      "BENAR: はじめて berarti 'untuk pertama kalinya'."
    ]
  },
  "b12-59": {
    qa: "KS-い lampau positif: buang い lalu tambah かったです.",
    oe: [
      "BENAR: むずかしい menjadi むずかしかったです.",
      "SALAH: むずかしいでした tidak baku.",
      "SALAH: むずかしくなかったです negatif, padahal とても menandakan positif.",
      "SALAH: むずかしいかったです tidak membuang huruf い sebelum menambahkan かったです."
    ]
  },
  "b12-60": {
    qa: "むずかしい lampau negatifnya menjadi むずかしくなかったです.",
    oe: [
      "SALAH: Positif, padahal あまり menuntut negatif.",
      "BENAR: むずかしい menjadi むずかしくなかったです.",
      "SALAH: むずかしいじゃありませんでした salah untuk KS-い.",
      "SALAH: むずかしくないでした tidak baku."
    ]
  },
  "b12-61": {
    qa: "とおい menjadi とおかったです pada kala lampau positif.",
    oe: [
      "SALAH: とおいでした tidak baku.",
      "SALAH: Negatif, padahal kalimatnya positif.",
      "BENAR: とおい menjadi とおかったです.",
      "SALAH: とおかったでした memakai penanda lampau ganda; ～かった sudah lampau sehingga cukup ditutup です, bukan でした."
    ]
  },
  "b12-62": {
    qa: "ちかい menjadi ちかくなかったです pada kala lampau negatif.",
    oe: [
      "SALAH: Positif, padahal あまり menuntut negatif.",
      "SALAH: ちかくないでした tidak baku.",
      "SALAH: ちかいじゃありませんでした salah untuk KS-い.",
      "BENAR: ちかい menjadi ちかくなかったです."
    ]
  },
  "b12-63": {
    qa: "あたたかい adalah KS-い, jadi lampaunya あたたかかったです.",
    oe: [
      "BENAR: あたたかい menjadi あたたかかったです.",
      "SALAH: あたたかいでした tidak baku.",
      "SALAH: Negatif, padahal とても menandakan positif.",
      "SALAH: じゃありませんでした dipakai untuk KS-な."
    ]
  },
  "b12-64": {
    qa: "すずしい menjadi すずしくなかったです pada kala lampau negatif.",
    oe: [
      "SALAH: Positif, padahal あまり menuntut negatif.",
      "BENAR: すずしい menjadi すずしくなかったです.",
      "SALAH: すずしくないでした tidak baku.",
      "SALAH: すずしいでした tidak baku."
    ]
  },
  "b12-65": {
    qa: "からい menjadi からかったです pada kala lampau positif.",
    oe: [
      "SALAH: からいでした tidak baku.",
      "SALAH: Negatif, padahal とても menandakan positif.",
      "BENAR: からい menjadi からかったです.",
      "SALAH: からかったでした memakai penanda lampau ganda; ～かった sudah lampau sehingga cukup ditutup です, bukan でした."
    ]
  },
  "b12-66": {
    qa: "おおい adalah KS-い, sehingga lampau positifnya おおかったです.",
    oe: [
      "SALAH: おおいでした tidak baku.",
      "SALAH: おおいくなかったです tidak membuang い (seharusnya おおくなかったです) dan maknanya negatif.",
      "SALAH: おおいかったです tidak membuang huruf い sebelum menambahkan かったです.",
      "BENAR: おおい menjadi おおかったです."
    ]
  },
  "b12-67": {
    qa: "すくない adalah KS-い; buang い lalu tambah かったです.",
    oe: [
      "BENAR: すくない menjadi すくなかったです.",
      "SALAH: すくないでした tidak baku.",
      "SALAH: すくないかったです tidak membuang huruf い sebelum menambahkan かったです.",
      "SALAH: すくなくかったです menyisipkan く secara keliru sebelum かった; cukup buang い menjadi すくなかったです."
    ]
  },
  "b12-68": {
    qa: "わるい menjadi わるくなかったです pada lampau negatif.",
    oe: [
      "SALAH: Positif, padahal あまり menuntut negatif.",
      "BENAR: わるい menjadi わるくなかったです.",
      "SALAH: わるいでした tidak baku.",
      "SALAH: わるくないでした tidak baku."
    ]
  },
  "b12-69": {
    qa: "にぎやか adalah KS-な sehingga lampau positifnya にぎやかでした.",
    oe: [
      "SALAH: にぎやかかったです salah untuk KS-な.",
      "SALAH: Negatif, padahal とても menandakan positif.",
      "BENAR: にぎやか adalah KS-な sehingga lampau positifnya でした.",
      "SALAH: にぎやかなでした menyelipkan な sebelum でした; KS-な langsung diikuti でした."
    ]
  },
  "b12-70": {
    qa: "KS-な lampau negatif memakai じゃありませんでした.",
    oe: [
      "SALAH: Positif, padahal あまり menuntut negatif.",
      "SALAH: Negatif sekarang, bukan lampau.",
      "SALAH: にぎやかくなかったです salah untuk KS-な.",
      "BENAR: にぎやかじゃありませんでした adalah lampau negatif KS-な."
    ]
  },
  "b12-71": {
    qa: "べんり adalah KS-な sehingga lampau positifnya べんりでした.",
    oe: [
      "BENAR: べんり adalah KS-な sehingga lampau positifnya でした.",
      "SALAH: べんりかったです salah untuk KS-な.",
      "SALAH: べんりくなかったです salah mengonjugasikan KS-な memakai akhiran KS-い ～くなかった, selain maknanya negatif.",
      "SALAH: べんりなでした menyelipkan な sebelum でした; KS-な langsung diikuti でした."
    ]
  },
  "b12-72": {
    qa: "べんり adalah KS-な sehingga lampau negatifnya べんりじゃありませんでした.",
    oe: [
      "SALAH: べんりくなかったです salah untuk KS-な.",
      "BENAR: べんりじゃありませんでした adalah lampau negatif KS-な.",
      "SALAH: Positif, padahal あまり menuntut negatif.",
      "SALAH: Negatif sekarang, bukan lampau."
    ]
  },
  "b12-73": {
    qa: "ゆうめい meskipun berakhiran い adalah KS-な, jadi lampau positifnya ゆうめいでした.",
    oe: [
      "SALAH: ゆうめいかったです salah meskipun berakhiran い.",
      "SALAH: ゆうめいくなかったです salah mengonjugasikan KS-な memakai akhiran KS-い ～くなかった, selain maknanya negatif.",
      "BENAR: ゆうめい adalah KS-な sehingga lampau positifnya でした.",
      "SALAH: ゆうめいかったでした salah mengonjugasikan KS-な dengan かった sekaligus menambah でした."
    ]
  },
  "b12-74": {
    qa: "すき adalah KS-な, sehingga lampau negatifnya すきじゃありませんでした.",
    oe: [
      "SALAH: すきくなかったです salah untuk KS-な.",
      "SALAH: Positif, padahal あまり menuntut negatif.",
      "SALAH: Negatif sekarang, bukan lampau.",
      "BENAR: すきじゃありませんでした adalah lampau negatif KS-な."
    ]
  },
  "b12-75": {
    qa: "ゆき adalah kata benda, jadi bentuk lampau positifnya memakai でした.",
    oe: [
      "BENAR: ゆき adalah kata benda sehingga lampau positifnya でした.",
      "SALAH: ゆきかったです salah untuk kata benda.",
      "SALAH: ゆきくなかったです salah mengonjugasikan kata benda memakai akhiran KS-い ～くなかった.",
      "SALAH: ゆきです adalah bentuk sekarang, bukan lampau."
    ]
  },
  "b12-76": {
    qa: "やすみ adalah kata benda sehingga bentuk lampau negatifnya やすみじゃありませんでした.",
    oe: [
      "SALAH: Positif, padahal でも menandakan pertentangan.",
      "BENAR: やすみ adalah kata benda sehingga lampau negatifnya じゃありませんでした.",
      "SALAH: Negatif sekarang, bukan lampau.",
      "SALAH: やすみくなかったです salah untuk kata benda."
    ]
  },
  "b12-77": {
    qa: "Membandingkan musim dingin tahun lalu memakai bentuk lampau さむかったです.",
    oe: [
      "SALAH: Bentuk sekarang, padahal konteksnya tahun lalu.",
      "SALAH: さむいでした tidak baku.",
      "BENAR: さむい menjadi さむかったです untuk tahun lalu.",
      "SALAH: Negatif, padahal kalimatnya positif."
    ]
  },
  "b12-78": {
    qa: "ずっと dipakai dalam perbandingan untuk menyatakan jauh lebih.",
    oe: [
      "SALAH: いちばん dipakai untuk superlatif.",
      "SALAH: あまり dipakai bersama bentuk negatif.",
      "SALAH: どちら menanyakan pilihan.",
      "BENAR: ずっと berarti jauh lebih."
    ]
  },
  "b12-79": {
    qa: "Untuk membandingkan dua hal dipakai どちらが.",
    oe: [
      "BENAR: どちらが membandingkan dua pilihan.",
      "SALAH: どれが dipakai untuk tiga pilihan atau lebih.",
      "SALAH: なにが menanyakan benda.",
      "SALAH: いつが menanyakan waktu."
    ]
  },
  "b12-80": {
    qa: "Menjawab pertanyaan どちらが memakai pilihan のほうが.",
    oe: [
      "SALAH: より menandai pembanding, bukan pilihan yang dipilih.",
      "BENAR: すきやきの ほうが おいしかったです menandai pilihan yang lebih.",
      "SALAH: で いちばん dipakai untuk superlatif.",
      "SALAH: どちらも berarti keduanya."
    ]
  },
  "b12-81": {
    qa: "Lingkup superlatif seperti せかいで ditandai partikel で.",
    oe: [
      "SALAH: に menandai waktu atau tempat keberadaan.",
      "SALAH: より menandai pembanding.",
      "BENAR: で menandai lingkup superlatif seperti せかいで.",
      "SALAH: を menandai objek."
    ]
  },
  "b12-82": {
    qa: "Pertanyaan だれが いちばん dijawab dengan orang が いちばん.",
    oe: [
      "SALAH: のほうが dipakai untuk dua pilihan, bukan superlatif.",
      "SALAH: より いちばん mencampur dua pola.",
      "SALAH: ははで いちばん salah karena で bukan penanda orang.",
      "BENAR: ははが いちばん じょうずです menjawab だれが いちばん."
    ]
  },
  "b12-83": {
    qa: "Menanyakan waktu atau musim dalam setahun memakai いつ.",
    oe: [
      "BENAR: いつ menanyakan waktu atau musim.",
      "SALAH: どこ menanyakan tempat.",
      "SALAH: だれ menanyakan orang.",
      "SALAH: どちら membandingkan dua pilihan."
    ]
  },
  "b12-84": {
    qa: "Pertanyaan どちらが いいですか dijawab dengan pilihan のほうが いいです.",
    oe: [
      "SALAH: Negatif, bertentangan dengan jawaban yang memilih.",
      "BENAR: のほうが いいです menjawab どちらが いいですか.",
      "SALAH: いちばん dipakai untuk superlatif.",
      "SALAH: より menandai pembanding (lebih dari), bukan predikat yang bisa mengikuti のほうが."
    ]
  },
  "b12-85": {
    qa: "Pola A は B より ずっと berarti A jauh lebih daripada B.",
    oe: [
      "BUKAN KUNCI: いちばん salah untuk perbandingan dua hal.",
      "BUKAN KUNCI: Kalimat ini berarti 'kapal laut jauh lebih cepat daripada pesawat' karena ふねは ひこうきより membalik arah perbandingan.",
      "KUNCI: ひこうきは ふねより ずっと はやいです menyatakan pesawat jauh lebih cepat.",
      "BUKAN KUNCI: Partikel と ... と dipakai bersama どちらが, bukan dengan ずっと はやいです (seharusnya は ... より)."
    ]
  },
  "b12-86": {
    qa: "Lingkup memakai で, tempat memakai どこ, dan superlatif memakai いちばん.",
    oe: [
      "BUKAN KUNCI: どちら membandingkan dua pilihan, bukan menanyakan tempat.",
      "BUKAN KUNCI: せかいに salah karena lingkup memakai で.",
      "BUKAN KUNCI: だれ menanyakan orang.",
      "KUNCI: せかいで どこが いちばん ゆうめいですか memakai で, どこ, dan いちばん."
    ]
  },
  "b12-87": {
    qa: "Lampau positif dari いい adalah よかったです.",
    oe: [
      "KUNCI: いい berubah menjadi よ, lalu よかったです.",
      "BUKAN KUNCI: いいかったです salah karena いい berubah menjadi よ.",
      "BUKAN KUNCI: いいでした tidak baku.",
      "BUKAN KUNCI: よくなかったです negatif, padahal cuacanya sangat bagus."
    ]
  },
  "b12-88": {
    qa: "きれい adalah KS-な sehingga lampau negatifnya きれいじゃありませんでした.",
    oe: [
      "BUKAN KUNCI: きれいくなかったです salah untuk KS-な.",
      "KUNCI: きれい adalah KS-な sehingga lampau negatifnya じゃありませんでした.",
      "BUKAN KUNCI: Positif, padahal kalimatnya tidak bersih.",
      "BUKAN KUNCI: Negatif sekarang, bukan lampau."
    ]
  },
  "b12-89": {
    qa: "Untuk menyatakan menyukai kedua pilihan dipakai A も B も どちらも.",
    oe: [
      "BUKAN KUNCI: いちばん dipakai untuk superlatif, bukan keduanya.",
      "BUKAN KUNCI: のほうが memilih salah satu, bukan keduanya.",
      "KUNCI: はるも あきも どちらも すきです menyatakan suka keduanya.",
      "BUKAN KUNCI: より mencampur perbandingan dengan どちらも."
    ]
  },
  "b12-90": {
    qa: "はじめて berarti untuk pertama kalinya.",
    oe: [
      "BUKAN KUNCI: ずっと berarti terus atau jauh lebih.",
      "BUKAN KUNCI: いちばん berarti paling.",
      "BUKAN KUNCI: どちらも berarti keduanya.",
      "KUNCI: はじめて berarti untuk pertama kalinya."
    ]
  },
  "b12-91": {
    qa: "Bentuk lampau sopan dari いいです adalah よかったです.",
    oe: [
      "KUNCI: いい berubah menjadi よ, lalu よかったです.",
      "BUKAN KUNCI: いいかったです salah karena いい berubah menjadi よ.",
      "BUKAN KUNCI: いいでした tidak baku.",
      "BUKAN KUNCI: よかったでした memakai penanda lampau ganda; ～かった sudah lampau sehingga cukup ditutup です, bukan でした."
    ]
  },
  "b12-93": {
    qa: "かんたん adalah KS-な, jadi lampau negatifnya かんたんじゃありませんでした.",
    oe: [
      "BUKAN KUNCI: かんたんくなかったです salah untuk KS-な.",
      "BUKAN KUNCI: かんたんくないでした salah mengonjugasikan KS-な memakai ～くない serta menambahkan でした tidak baku.",
      "KUNCI: かんたん adalah KS-な sehingga lampau negatifnya じゃありませんでした.",
      "BUKAN KUNCI: じゃありません adalah negatif sekarang, bukan lampau."
    ]
  },
  "b12-94": {
    qa: "Untuk dua pilihan harus memakai どちらが, bukan どれが.",
    oe: [
      "BUKAN KUNCI: どちらが benar untuk dua pilihan.",
      "BUKAN KUNCI: より benar untuk membandingkan dua hal.",
      "BUKAN KUNCI: Pola A の ほうが B より すきです benar untuk menyatakan A lebih disukai daripada B.",
      "KUNCI: どれが salah untuk dua pilihan karena seharusnya どちらが."
    ]
  },
  "b12-95": {
    qa: "あめ adalah kata benda sehingga lampau positifnya あめでした, bukan あめかったです.",
    oe: [
      "KUNCI: あめ adalah kata benda, seharusnya あめでした, bukan あめかったです.",
      "BUKAN KUNCI: あめでした benar untuk kata benda lampau.",
      "BUKAN KUNCI: あつかったです benar sebagai KS-い lampau.",
      "BUKAN KUNCI: ひまじゃありませんでした benar sebagai KS-な lampau negatif."
    ]
  },
  "b12-96": {
    qa: "ただいま selalu dibalas dengan おかえりなさい.",
    oe: [
      "SALAH: いってらっしゃい membalas いって きます.",
      "BENAR: おかえりなさい membalas ただいま.",
      "SALAH: しつれいします dipakai saat pamit keluar ruangan.",
      "SALAH: ごちそうさま diucapkan setelah makan."
    ]
  },
  "b12-97": {
    qa: "Pertanyaan lampau どうでしたか dijawab dengan bentuk lampau にぎやかでした.",
    oe: [
      "SALAH: にぎやかです adalah bentuk sekarang, bukan lampau.",
      "SALAH: にぎやかかったです salah untuk KS-な.",
      "BENAR: にぎやかでした menjawab pertanyaan どうでしたか.",
      "SALAH: のほうが いいです tidak menjawab pertanyaan tentang keadaan lampau."
    ]
  },
  "b12-98": {
    qa: "Menanggapi keramaian paling alami dengan ええ、とても にぎやかですね.",
    oe: [
      "SALAH: だれも いません berarti tidak ada orang, bertentangan dengan keramaian.",
      "SALAH: ひま berarti sepi atau luang, bertentangan dengan keramaian.",
      "SALAH: すくなかったですね salah makna (すくない = sedikit, bertentangan dengan keramaian) sekaligus salah kala (lampau).",
      "BENAR: にぎやかですね menanggapi すごい ひとですね dengan tepat."
    ]
  },
  "b12-99": {
    qa: "Untuk menjawab bahwa kedua pilihan sama-sama baik dipakai どちらも いいです.",
    oe: [
      "SALAH: どれが dipakai untuk tiga pilihan atau lebih.",
      "SALAH: どちらも より mencampur ungkapan 'keduanya' (どちらも) dengan partikel pembanding より.",
      "BENAR: どちらも いいです berarti keduanya baik.",
      "SALAH: いちばん tidak menjawab pilihan antara dua hal."
    ]
  },
  "b12-100": {
    qa: "でも berarti tetapi dan menyatakan pertentangan.",
    oe: [
      "SALAH: それから berarti setelah itu.",
      "SALAH: そして berarti dan.",
      "SALAH: ずっと berarti terus atau jauh lebih.",
      "BENAR: でも berarti tetapi dan menyatakan pertentangan."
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
  if (!/^b12-\d+$/.test(key)) {
    errors.push(`${key}: id bukan bab 12`);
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
