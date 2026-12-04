import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const dataDir = join(root, "web", "data", "bank");
const file = join(dataDir, "bab-09.json");

const FURIGANA_PAIR_RE = /([0-9０-９,]*[\u4e00-\u9faf々ヶ]+)\[([\u3040-\u309f\u30a0-\u30ffー]+)\]/g;

function findBareKanji(str) {
  const stripped = String(str || "").replace(FURIGANA_PAIR_RE, "");
  return stripped.match(/[\u4e00-\u9faf々ヶ]+/g);
}

const DATA = {
  "b9-05": {
    qa: "Kata kerja わかります berarti mengerti atau paham, dengan objek berpartikel が.",
    oe: [
      "SALAH: 'menulis' adalah かきます, bukan わかります.",
      "SALAH: 'membeli' adalah かいます, bukan わかります.",
      "SALAH: 'memiliki' adalah あります, bukan わかります.",
      "BENAR: わかります berarti mengerti atau paham."
    ]
  },
  "b9-06": {
    qa: "Kata benda りょうり berarti masakan atau hidangan.",
    oe: [
      "SALAH: 'musik' adalah おんがく, bukan りょうり.",
      "BENAR: りょうり berarti masakan atau makanan olahan.",
      "SALAH: 'minuman' adalah のみもの, bukan りょうり.",
      "SALAH: 'lagu' adalah うた, bukan りょうり."
    ]
  },
  "b9-07": {
    qa: "Kata benda おんがく berarti musik.",
    oe: [
      "SALAH: 'dansa' adalah ダンス, bukan おんがく.",
      "BENAR: おんがく berarti musik.",
      "SALAH: 'lagu' adalah うた, bukan おんがく.",
      "SALAH: 'olahraga' adalah スポーツ, bukan おんがく."
    ]
  },
  "b9-08": {
    qa: "Kata keterangan ぜんぜん berarti 'sama sekali' dan selalu diikuti bentuk negatif.",
    oe: [
      "BENAR: ぜんぜん berarti 'sama sekali' (dipakai bersama kalimat negatif).",
      "SALAH: 'banyak' adalah たくさん, bukan ぜんぜん.",
      "SALAH: 'sedikit' adalah すこし, bukan ぜんぜん.",
      "SALAH: 'sangat' adalah とても, bukan ぜんぜん."
    ]
  },
  "b9-09": {
    qa: "Kata keterangan たくさん berarti banyak (untuk jumlah benda atau waktu).",
    oe: [
      "SALAH: 'kira-kira' adalah だいたい, bukan たくさん.",
      "SALAH: 'sedikit' adalah すこし, bukan たくさん.",
      "BENAR: たくさん berarti banyak.",
      "SALAH: 'cepat' adalah はやい, bukan たくさん."
    ]
  },
  "b9-10": {
    qa: "Kata keterangan だいたい berarti kira-kira atau secara garis besar.",
    oe: [
      "SALAH: 'dengan baik' adalah よく, bukan だいたい.",
      "SALAH: 'sama sekali' adalah ぜんぜん, bukan だいたい.",
      "SALAH: 'sedikit' adalah すこし, bukan だいたい.",
      "BENAR: だいたい berarti kira-kira atau secara garis besar."
    ]
  },
  "b9-14": {
    qa: "へたです menandai bidang yang tidak dikuasai dengan partikel が.",
    oe: [
      "SALAH: で menandai tempat atau alat, bukan bidang keahlian.",
      "SALAH: を menandai objek tindakan, bukan bidang pada へたです.",
      "BENAR: うたが へたです berarti payah menyanyi.",
      "SALAH: に menandai waktu atau tujuan, bukan bidang pada へたです."
    ]
  },
  "b9-16": {
    qa: "あります menandai benda yang ada atau dimiliki dengan partikel が.",
    oe: [
      "SALAH: で menandai tempat atau alat, bukan benda yang ada.",
      "SALAH: に menandai tempat atau waktu, bukan benda yang dimiliki.",
      "BENAR: partikel が menandai benda yang dimiliki atau ada sebelum あります (こまかい おかねが ありますか = 'apakah punya uang receh?').",
      "SALAH: を menandai objek tindakan, bukan benda pada あります."
    ]
  },
  "b9-19": {
    qa: "ようじ adalah hal yang ada, jadi ditandai が sebelum あります.",
    oe: [
      "SALAH: を menandai objek tindakan, bukan ようじ pada あります.",
      "SALAH: で menandai tempat atau alat, bukan penanda ようじ.",
      "BENAR: ようじが ありますから berarti 'karena ada urusan'.",
      "SALAH: に menandai waktu atau tempat, bukan ようじ pada あります."
    ]
  },
  "b9-21": {
    qa: "から diletakkan setelah klausa alasan, lalu diikuti klausa akibat.",
    oe: [
      "BENAR: から setelah klausa alasan berarti 'karena'.",
      "SALAH: が bisa berarti 'tetapi', bukan alasan di sini.",
      "SALAH: より menandai pembanding, bukan alasan.",
      "SALAH: まで berarti 'sampai', bukan alasan."
    ]
  },
  "b9-22": {
    qa: "から menghubungkan alasan 'tidak ada waktu' dengan akibatnya.",
    oe: [
      "SALAH: が berarti 'tetapi', bukan alasan.",
      "SALAH: で menandai tempat atau alat, bukan penghubung alasan.",
      "BENAR: ありませんから menghubungkan alasan dengan akibatnya.",
      "SALAH: と menghubungkan benda atau syarat, bukan alasan."
    ]
  },
  "b9-23": {
    qa: "Objek dari すきです ditandai partikel が, bukan を.",
    oe: [
      "SALAH: へ menandai arah gerak, bukan objek kesukaan.",
      "SALAH: を tidak dipakai dengan すきです.",
      "SALAH: に menandai waktu atau tujuan, bukan objek kesukaan.",
      "BENAR: コーヒーが すきです berarti suka kopi."
    ]
  },
  "b9-24": {
    qa: "わかります memakai が untuk hal yang dimengerti, meski ada よく.",
    oe: [
      "SALAH: で menandai tempat atau alat, bukan hal yang dimengerti.",
      "SALAH: を tidak dipakai dengan わかります.",
      "BENAR: かんじが よく わかります berarti mengerti kanji dengan baik.",
      "SALAH: に menandai waktu atau tujuan, bukan hal yang dimengerti."
    ]
  },
  "b9-25": {
    qa: "すき adalah kata sifat-な, jadi negatifnya すきじゃありません.",
    oe: [
      "BENAR: すきじゃありません adalah negatif kata sifat-な すき.",
      "SALAH: すきでした adalah lampau positif, bukan negatif.",
      "SALAH: すきません mencampur kata sifat-な dengan bentuk kata kerja.",
      "SALAH: すきくないです memakai pola kata sifat-い, tidak cocok untuk すき."
    ]
  },
  "b9-26": {
    qa: "きらい adalah kata sifat-な, jadi negatifnya きらいじゃありません.",
    oe: [
      "SALAH: きらいくないです memakai pola kata sifat-い, tidak cocok.",
      "SALAH: きらいでした adalah lampau positif.",
      "SALAH: きらいません mencampur kata sifat-な dengan kata kerja.",
      "BENAR: きらいじゃありません adalah negatif きらい."
    ]
  },
  "b9-27": {
    qa: "わかります adalah kata kerja, jadi negatif sopannya わかりません.",
    oe: [
      "SALAH: わかりましょう adalah bentuk ajakan, bukan negatif.",
      "SALAH: わかります adalah bentuk positif.",
      "SALAH: わかりました adalah lampau positif.",
      "BENAR: わかりません adalah negatif sopan わかります."
    ]
  },
  "b9-29": {
    qa: "じょうず adalah kata sifat-な, jadi negatifnya じょうずじゃありません.",
    oe: [
      "SALAH: じょうずません mencampur kata sifat-な dengan kata kerja.",
      "SALAH: じょうずでした adalah lampau positif.",
      "BENAR: じょうずじゃありません adalah negatif じょうず.",
      "SALAH: じょうずくないです memakai pola kata sifat-い."
    ]
  },
  "b9-30": {
    qa: "へた adalah kata sifat-な, jadi negatifnya へたじゃありません.",
    oe: [
      "SALAH: へたません mencampur kata sifat-な dengan kata kerja.",
      "BENAR: へたじゃありません adalah negatif へた.",
      "SALAH: へたでした adalah lampau positif.",
      "SALAH: へたくないです memakai pola kata sifat-い."
    ]
  },
  "b9-31": {
    qa: "どうして berarti 'mengapa' dan dijawab dengan からです.",
    oe: [
      "SALAH: どこ berarti 'di mana'.",
      "SALAH: だれ berarti 'siapa'.",
      "BENAR: どうして berarti 'mengapa'.",
      "SALAH: いつ berarti 'kapan'."
    ]
  },
  "b9-32": {
    qa: "Jawaban どうして ditutup dengan pola ～からです.",
    oe: [
      "BENAR: からです menutup jawaban どうして dengan alasan.",
      "SALAH: がです tidak membentuk pola alasan.",
      "SALAH: にです bukan penutup jawaban alasan.",
      "SALAH: までです berarti 'sampai', bukan alasan."
    ]
  },
  "b9-34": {
    qa: "すこし dipakai dengan bentuk positif: すこし わかります.",
    oe: [
      "SALAH: ぜんぜん adalah kata keterangan ('sama sekali', untuk kalimat negatif), bukan kata kerja predikat yang dibutuhkan rumpang ini.",
      "BENAR: わかります adalah kata kerja ('mengerti') yang melengkapi predikat kalimat setelah kata keterangan すこし (すこし わかります).",
      "SALAH: たくさん adalah kata keterangan jumlah benda ('banyak'), bukan kata kerja predikat, dan tidak dipakai untuk tingkat pemahaman (わかります).",
      "SALAH: だいたい adalah kata keterangan ('kira-kira / garis besar'), bukan kata kerja predikat untuk melengkapi すこし."
    ]
  },
  "b9-35": {
    qa: "よく menyatakan tingkat pemahaman 'dengan baik'.",
    oe: [
      "SALAH: あまり menuntut negatif dan berarti 'tidak terlalu'.",
      "SALAH: ぜんぜん menuntut negatif dan berarti 'sama sekali tidak'.",
      "SALAH: たくさん dipakai untuk jumlah benda, bukan tingkat pemahaman.",
      "BENAR: よく わかります berarti mengerti dengan baik."
    ]
  },
  "b9-36": {
    qa: "たくさん menyatakan jumlah benda yang banyak.",
    oe: [
      "BENAR: たくさん あります berarti ada banyak.",
      "SALAH: ぜんぜん tidak cocok dengan あります positif.",
      "SALAH: よく dengan あります tidak lazim untuk menyatakan jumlah.",
      "SALAH: だいたい berarti 'kira-kira', bukan 'banyak'."
    ]
  },
  "b9-37": {
    qa: "だいたい berarti 'kira-kira' atau 'secara garis besar'.",
    oe: [
      "SALAH: ぜんぜん menuntut negatif.",
      "BENAR: だいたい わかります berarti mengerti secara garis besar.",
      "SALAH: あまり menuntut negatif.",
      "SALAH: たくさん dipakai untuk jumlah benda, bukan tingkat pemahaman."
    ]
  },
  "b9-38": {
    qa: "すこし berarti 'sedikit' dan dipakai dengan bentuk positif.",
    oe: [
      "BENAR: すこし あります berarti ada sedikit.",
      "SALAH: よく tidak menyatakan jumlah sedikit.",
      "SALAH: あまり menuntut negatif.",
      "SALAH: ぜんぜん menuntut negatif."
    ]
  },
  "b9-39": {
    qa: "りょうりが すきです berarti 'suka masakan', bukan pandai memasak.",
    oe: [
      "SALAH: 'pandai memasak' akan memakai じょうず, bukan すき.",
      "BENAR: イタリアりょうりが すきです berarti suka masakan Italia.",
      "SALAH: 'payah' akan memakai へた, bukan すき.",
      "SALAH: 'tidak suka' akan memakai すきじゃありません, bukan すきです."
    ]
  },
  "b9-40": {
    qa: "サッカーが じょうずです berarti pandai sepak bola.",
    oe: [
      "BENAR: サッカーが じょうずです berarti pandai sepak bola.",
      "SALAH: 'sedang bermain' akan memakai しています, bukan じょうずです.",
      "SALAH: 'payah' akan memakai へた, bukan じょうず.",
      "SALAH: 'tidak suka' akan memakai すきじゃありません, bukan じょうずです."
    ]
  },
  "b9-41": {
    qa: "ぜんぜん わかりません berarti sama sekali tidak mengerti.",
    oe: [
      "SALAH: 'suka' akan memakai すきです, bukan わかりません.",
      "BENAR: ぜんぜん わかりません berarti sama sekali tidak mengerti.",
      "SALAH: 'pandai' akan memakai じょうずです.",
      "SALAH: 'sedikit mengerti' akan memakai すこし わかります."
    ]
  },
  "b9-42": {
    qa: "から pada klausa pertama menyatakan alasan 'karena'.",
    oe: [
      "SALAH: 'meskipun' akan memakai が, bukan から.",
      "BENAR: から menandai alasan 'karena tidak ada waktu'.",
      "SALAH: 'setelah' tidak dinyatakan dengan から di sini.",
      "SALAH: 'ada waktu' akan memakai あります, bukan ありません."
    ]
  },
  "b9-43": {
    qa: "Urutan yang benar adalah klausa alasan + から, lalu klausa akibat.",
    oe: [
      "BUKAN KUNCI: から salah karena diletakkan di awal kalimat, bukan setelah klausa alasan.",
      "BUKAN KUNCI: まで salah karena berarti 'sampai', bukan alasan.",
      "BUKAN KUNCI: で salah karena bukan penghubung alasan.",
      "KUNCI: ありますから lalu klausa akibat adalah urutan alasan-akibat yang benar."
    ]
  },
  "b9-44": {
    qa: "Jawaban どうして memakai pola ～からです di akhir.",
    oe: [
      "SALAH: がです bukan pola jawaban alasan.",
      "SALAH: にです bukan pola jawaban alasan.",
      "SALAH: までです berarti 'sampai', bukan alasan.",
      "BENAR: ありましたからです menutup jawaban どうして dengan alasan."
    ]
  },
  "b9-45": {
    qa: "Kalimat benar harus memakai かんじが dan ぜんぜん + negatif.",
    oe: [
      "BUKAN KUNCI: ぜんぜん すきです salah karena ぜんぜん menuntut negatif.",
      "BUKAN KUNCI: かんじを わかりません salah karena わかります memakai が.",
      "KUNCI: かんじが ぜんぜん わかりません benar: partikel が dan bentuk negatif.",
      "BUKAN KUNCI: ぜんぜん わかります salah karena ぜんぜん menuntut negatif."
    ]
  },
  "b9-46": {
    qa: "Lawan kata きらい (benci) adalah すき (suka).",
    oe: [
      "SALAH: じょうず berarti 'pandai', bukan lawan きらい.",
      "SALAH: へた berarti 'payah', bukan lawan きらい.",
      "BENAR: すき (suka) adalah lawan kata きらい (benci).",
      "SALAH: わかります berarti 'mengerti', bukan lawan きらい."
    ]
  },
  "b9-47": {
    qa: "Objek sebelum すきです ditandai partikel が.",
    oe: [
      "SALAH: に menandai waktu atau tujuan, bukan objek すきです.",
      "SALAH: で menandai tempat atau alat, bukan objek すきです.",
      "BENAR: が dipakai sebelum すきです untuk objek kesukaan.",
      "SALAH: を tidak dipakai dengan すきです."
    ]
  },
  "b9-48": {
    qa: "Alasan pada jawaban ditandai から setelah すきです.",
    oe: [
      "SALAH: より menandai pembanding, bukan alasan.",
      "SALAH: まで berarti 'sampai', bukan alasan.",
      "SALAH: が berarti 'tetapi', bukan alasan.",
      "BENAR: すきですから berarti 'karena saya suka bahasa Jepang'."
    ]
  },
  "b9-49": {
    qa: "よく わかります berarti mengerti dengan baik.",
    oe: [
      "SALAH: 'sedikit' akan memakai すこし, bukan よく.",
      "SALAH: 'suka' akan memakai すきです, bukan わかります.",
      "BENAR: よく わかります berarti mengerti dengan baik.",
      "SALAH: 'sama sekali tidak' akan memakai ぜんぜん わかりません."
    ]
  },
  "b9-50": {
    qa: "たくさん あります berarti 'ada banyak'.",
    oe: [
      "SALAH: たくさん berarti 'banyak' jumlahnya, sedangkan 'cepat' adalah はやい.",
      "SALAH: 'sedikit' akan memakai すこし.",
      "SALAH: 'tidak ada' akan memakai ありません.",
      "BENAR: たくさん あります berarti ada banyak waktu."
    ]
  },
  "b9-51": {
    qa: "ごしゅじん adalah sebutan sopan untuk suami orang lain.",
    oe: [
      "BENAR: ごしゅじん dipakai untuk menyebut suami orang lain secara sopan.",
      "SALAH: suami sendiri disebut しゅじん atau おっと, bukan ごしゅじん.",
      "SALAH: istri orang lain disebut おくさん, bukan ごしゅじん.",
      "SALAH: anak sendiri disebut こども, bukan ごしゅじん."
    ]
  },
  "b9-52": {
    qa: "Sebutan untuk istri sendiri saat berbicara dengan orang lain adalah かない.",
    oe: [
      "SALAH: おくさん berarti 'istri orang lain/Anda', bukan istri sendiri.",
      "BENAR: かない berarti 'istri saya' saat berbicara kepada orang lain.",
      "SALAH: ごしゅじん berarti 'suami orang lain/Anda', bukan istri saya.",
      "SALAH: おかあさん berarti 'ibu orang lain/Anda' (atau panggilan ibu sendiri di keluarga), bukan istri."
    ]
  },
  "b9-55": {
    qa: "Hal yang dimengerti oleh わかります ditandai partikel が.",
    oe: [
      "BENAR: ローマじと ひらがなが わかります menandai hal yang dimengerti dengan が.",
      "SALAH: を tidak dipakai dengan わかります.",
      "SALAH: に menandai waktu atau tujuan, bukan hal yang dimengerti.",
      "SALAH: で menandai tempat atau alat, bukan hal yang dimengerti."
    ]
  },
  "b9-56": {
    qa: "やくそく adalah hal yang ada, jadi ditandai が sebelum あります.",
    oe: [
      "SALAH: を menandai objek tindakan, bukan やくそく pada あります.",
      "BENAR: やくそくが あります berarti ada janji.",
      "SALAH: で menandai tempat atau alat, bukan penanda やくそく.",
      "SALAH: に menandai waktu atau tempat, bukan penanda やくそく."
    ]
  },
  "b9-57": {
    qa: "Dalam どんな スポーツが すきですか, objek kesukaan tetap memakai が.",
    oe: [
      "SALAH: を tidak dipakai dengan すきですか.",
      "SALAH: に menandai waktu atau tujuan, bukan objek kesukaan.",
      "BENAR: どんな スポーツが すきですか menanyakan olahraga yang disukai.",
      "SALAH: で menandai tempat atau alat, bukan objek kesukaan."
    ]
  },
  "b9-58": {
    qa: "あまり harus diikuti bentuk negatif dan berarti 'tidak terlalu'.",
    oe: [
      "SALAH: よく berarti 'sering/dengan baik', bukan 'tidak terlalu'.",
      "SALAH: だいたい berarti 'kira-kira', bukan 'tidak terlalu'.",
      "SALAH: たくさん dipakai untuk jumlah, bukan tingkat.",
      "BENAR: あまり + negatif berarti 'tidak terlalu'."
    ]
  },
  "b9-59": {
    qa: "よく dengan kata kerja aksi seperti みます berarti 'sering'.",
    oe: [
      "BENAR: よく みます berarti sering menonton.",
      "SALAH: だいたい berarti 'kira-kira', bukan 'sering'.",
      "SALAH: たくさん dipakai untuk jumlah benda, bukan frekuensi.",
      "SALAH: ぜんぜん menuntut negatif."
    ]
  },
  "b9-60": {
    qa: "Untuk jumlah benda yang banyak dipakai たくさん, bukan よく.",
    oe: [
      "SALAH: よく berarti 'sering', bukan jumlah benda banyak.",
      "BENAR: たくさん かいました berarti membeli banyak.",
      "SALAH: だいたい berarti 'kira-kira', bukan 'banyak'.",
      "SALAH: あまり menuntut negatif."
    ]
  },
  "b9-61": {
    qa: "だいたい dipakai dengan bentuk positif untuk 'secara garis besar'.",
    oe: [
      "SALAH: ぜんぜん わかります salah karena ぜんぜん menuntut bentuk negatif.",
      "SALAH: たくさん わかります salah karena たくさん untuk jumlah benda, bukan tingkat pemahaman.",
      "BENAR: だいたい ('secara garis besar') dipakai dengan bentuk positif わかります dan objek ditandai が.",
      "SALAH: あまり わかります salah karena あまり menuntut bentuk negatif."
    ]
  },
  "b9-62": {
    qa: "ぜんぜん menuntut negatif, dan ありません memakai partikel が.",
    oe: [
      "SALAH: ぜんぜん あります salah karena ぜんぜん menuntut bentuk negatif.",
      "SALAH: じかんを ありません salah karena ありません menandai benda dengan partikel が, bukan を.",
      "SALAH: たくさん tidak dipasangkan dengan bentuk negatif (ありません), lagi pula artinya 'banyak', bukan 'sama sekali tidak'.",
      "BENAR: じかんが ぜんぜん ありません memakai partikel が untuk ありません dan ぜんぜん berpasangan dengan bentuk negatif."
    ]
  },
  "b9-63": {
    qa: "Hanya kalimat dengan ぜんぜん + negatif yang penggunaan keterangannya benar.",
    oe: [
      "KUNCI: ぜんぜん じょうずじゃありません benar: ぜんぜん diikuti negatif.",
      "BUKAN KUNCI: おかねが よく あります salah karena よく tidak menyatakan jumlah.",
      "BUKAN KUNCI: にほんごが たくさん わかります salah karena たくさん bukan tingkat pemahaman.",
      "BUKAN KUNCI: ぜんぜん たべます salah karena ぜんぜん menuntut negatif."
    ]
  },
  "b9-64": {
    qa: "Karena jawabannya memakai から, kata tanya yang tepat adalah どうして.",
    oe: [
      "SALAH: いつ menanyakan waktu, bukan alasan.",
      "BENAR: どうして menanyakan alasan, sesuai jawaban から.",
      "SALAH: どんな menanyakan sifat dan butuh kata benda.",
      "SALAH: どれ menanyakan pilihan benda."
    ]
  },
  "b9-65": {
    qa: "から diletakkan setelah klausa alasan あついです.",
    oe: [
      "SALAH: が berarti 'tetapi', bukan alasan.",
      "SALAH: と menghubungkan benda atau syarat, bukan alasan.",
      "BENAR: あついですから berarti 'karena panas'.",
      "SALAH: まで berarti 'sampai', bukan alasan."
    ]
  },
  "b9-66": {
    qa: "Dua pernyataan berlawanan dihubungkan dengan が ('tetapi').",
    oe: [
      "SALAH: から menyatakan alasan, sedangkan kalimat ini kontras.",
      "SALAH: と menghubungkan benda atau syarat, bukan kontras.",
      "SALAH: を menandai objek, bukan penghubung kontras.",
      "BENAR: が menyatakan 'tetapi' pada dua pernyataan berlawanan."
    ]
  },
  "b9-67": {
    qa: "Karena ada tiket Kabuki, kelanjutan logisnya adalah mengajak いっしょに いきませんか.",
    oe: [
      "BENAR: ありますから diikuti ajakan いっしょに いきませんか.",
      "SALAH: ぜんぜん わかりません tidak nyambung dengan alasan punya tiket.",
      "SALAH: ざんねんですが、だめです justru menolak, tidak logis.",
      "SALAH: おかねが ありません tidak nyambung dengan alasan punya tiket."
    ]
  },
  "b9-68": {
    qa: "ちょっと…… adalah ungkapan halus untuk menolak ajakan.",
    oe: [
      "SALAH: いいですよ menerima ajakan, bukan menolak.",
      "BENAR: ちょっと…… adalah cara halus menolak ajakan.",
      "SALAH: そうですか hanya menanggapi informasi.",
      "SALAH: どう いたしまして adalah jawaban terima kasih."
    ]
  },
  "b9-69": {
    qa: "ざんねんですね berarti 'sayang sekali ya' saat menanggapi teman yang berhalangan.",
    oe: [
      "SALAH: いいですよ berarti 'boleh/silakan', bukan simpati.",
      "SALAH: いただきます diucapkan sebelum makan.",
      "BENAR: ざんねんですね berarti 'sayang sekali ya'.",
      "SALAH: すてきですね berarti 'bagus ya', bukan simpati."
    ]
  },
  "b9-70": {
    qa: "Untuk meminta pinjam barang dipakai かして ください.",
    oe: [
      "SALAH: みせて ください berarti 'tolong tunjukkan'.",
      "SALAH: おあがり ください dipakai tuan rumah untuk mempersilakan tamu masuk ke dalam rumah.",
      "SALAH: いらっしゃって ください berarti 'silakan datang'.",
      "BENAR: かして ください berarti 'tolong pinjamkan'."
    ]
  },
  "b9-71": {
    qa: "もしもし adalah sapaan pembuka saat menelepon.",
    oe: [
      "BENAR: もしもし adalah sapaan pembuka di telepon.",
      "SALAH: ごめんください dipakai saat bertamu.",
      "SALAH: いらっしゃいませ adalah sambutan di toko.",
      "SALAH: ごちそうさまでした diucapkan setelah makan."
    ]
  },
  "b9-73": {
    qa: "ありません memakai が, dan alasan dihubungkan dengan から.",
    oe: [
      "SALAH: おかねを ありません salah karena ありません menandai benda dengan partikel が, bukan を.",
      "SALAH: ありますから berarti 'karena ada', bertentangan dengan makna 'tidak ada uang'.",
      "BENAR: おかねが ありませんから memakai partikel が untuk ありません serta から di akhir klausa alasan.",
      "SALAH: が menyatakan kontras ('tetapi'), bukan alasan ('karena')."
    ]
  },
  "b9-74": {
    qa: "やくそく memakai が bersama あります, dan jawaban どうして ditutup からです.",
    oe: [
      "SALAH: やくそくを あります salah karena あります memakai が.",
      "SALAH: までです bukan penutup jawaban alasan.",
      "SALAH: にです bukan penutup jawaban alasan.",
      "BENAR: やくそくが ありますからです sesuai pola alasan."
    ]
  },
  "b9-75": {
    qa: "Kalimat benar memakai しけんが あります dan から setelah klausa alasan.",
    oe: [
      "KUNCI: しけんが ありますから lalu べんきょうします adalah urutan yang benar.",
      "BUKAN KUNCI: しけんを あります salah karena あります memakai が.",
      "BUKAN KUNCI: から di awal kalimat salah posisi.",
      "BUKAN KUNCI: まで salah karena berarti 'sampai', bukan alasan."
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
  if (!/^b9-\d+$/.test(key)) {
    errors.push(`${key}: id bukan bab 09`);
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
