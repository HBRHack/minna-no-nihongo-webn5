import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const dataDir = join(root, "web", "data", "bank");
const file = join(dataDir, "bab-11.json");

const FURIGANA_PAIR_RE = /([0-9０-９,]*[\u4e00-\u9faf々ヶ]+)\[([\u3040-\u309f\u30a0-\u30ffー]+)\]/g;

function findBareKanji(str) {
  const stripped = String(str || "").replace(FURIGANA_PAIR_RE, "");
  return stripped.match(/[\u4e00-\u9faf々ヶ]+/g);
}

const DATA = {
  "b11-05": {
    qa: "りょうしん berarti 'orang tua' (ayah dan ibu).",
    oe: [
      "SALAH: 'saudara kandung' adalah きょうだい, bukan りょうしん.",
      "SALAH: 'anak' adalah こども, bukan りょうしん.",
      "SALAH: 'kakek dan nenek' bukan arti りょうしん; りょうしん adalah ayah dan ibu.",
      "BENAR: りょうしん berarti 'orang tua'."
    ]
  },
  "b11-06": {
    qa: "きょうだい berarti 'saudara kandung'.",
    oe: [
      "SALAH: 'orang tua' adalah りょうしん, bukan きょうだい.",
      "SALAH: 'teman kerja' adalah かいしゃの ひと atau どうりょう, bukan きょうだい.",
      "SALAH: 'keluarga besar' adalah かぞく, bukan きょうだい.",
      "BENAR: きょうだい berarti 'saudara kandung'."
    ]
  },
  "b11-07": {
    qa: "あに berarti 'kakak laki-laki' (untuk keluarga sendiri).",
    oe: [
      "SALAH: 'kakak perempuan' adalah あね, bukan あに.",
      "BENAR: あに berarti 'kakak laki-laki'.",
      "SALAH: 'adik perempuan' adalah いもうと, bukan あに.",
      "SALAH: 'adik laki-laki' adalah おとうと, bukan あに."
    ]
  },
  "b11-08": {
    qa: "あね berarti 'kakak perempuan' (untuk keluarga sendiri).",
    oe: [
      "BENAR: あね berarti 'kakak perempuan'.",
      "SALAH: 'adik laki-laki' adalah おとうと, bukan あね.",
      "SALAH: 'adik perempuan' adalah いもうと, bukan あね.",
      "SALAH: 'kakak laki-laki' adalah あに, bukan あね."
    ]
  },
  "b11-09": {
    qa: "おとうと berarti 'adik laki-laki'.",
    oe: [
      "SALAH: 'kakak perempuan' adalah あね, bukan おとうと.",
      "SALAH: 'kakak laki-laki' adalah あに, bukan おとうと.",
      "SALAH: 'adik perempuan' adalah いもうと, bukan おとうと.",
      "BENAR: おとうと berarti 'adik laki-laki'."
    ]
  },
  "b11-10": {
    qa: "いもうと berarti 'adik perempuan'.",
    oe: [
      "SALAH: 'kakak perempuan' adalah あね, bukan いもうと.",
      "SALAH: 'adik laki-laki' adalah おとうと, bukan いもうと.",
      "SALAH: 'kakak laki-laki' adalah あに, bukan いもうと.",
      "BENAR: いもうと berarti 'adik perempuan'."
    ]
  },
  "b11-11": {
    qa: "どのくらい menanyakan 'berapa lama atau berapa banyak'.",
    oe: [
      "BENAR: どのくらい berarti 'berapa lama atau berapa banyak'.",
      "SALAH: 'berapa harga' adalah いくら, bukan どのくらい.",
      "SALAH: 'hari apa' adalah なんようび, bukan どのくらい.",
      "SALAH: 'jam berapa' adalah なんじ, bukan どのくらい."
    ]
  },
  "b11-12": {
    qa: "ぜんぶで berarti 'seluruhnya, total'.",
    oe: [
      "SALAH: 'hanya' adalah だけ, bukan ぜんぶで.",
      "BENAR: ぜんぶで berarti 'seluruhnya, total'.",
      "SALAH: 'kira-kira' adalah ぐらい, bukan ぜんぶで.",
      "SALAH: ぜんぶ berarti semua, bukan sebagian."
    ]
  },
  "b11-13": {
    qa: "ぐらい diletakkan setelah jumlah dan berarti 'kira-kira'.",
    oe: [
      "SALAH: ぐらい menyatakan perkiraan, bukan sama dengan.",
      "BENAR: ぐらい berarti 'kira-kira'.",
      "SALAH: ぐらい berarti perkiraan sekitar jumlah itu, bukan lebih dari.",
      "SALAH: 'hanya' adalah だけ, bukan ぐらい."
    ]
  },
  "b11-14": {
    qa: "こどもが います dipakai untuk menyatakan 'mempunyai anak'.",
    oe: [
      "SALAH: 'tidur' adalah ねます, bukan います.",
      "SALAH: 'sakit' adalah びょうきです, bukan います.",
      "SALAH: 'pergi' adalah いきます, bukan います.",
      "BENAR: こどもが います berarti 'mempunyai anak'."
    ]
  },
  "b11-15": {
    qa: "とお adalah hitungan untuk 'sepuluh buah' tanpa akhiran つ.",
    oe: [
      "SALAH: 'delapan buah' adalah やっつ, bukan とお.",
      "SALAH: 'sepuluh orang' adalah じゅうにん, bukan とお.",
      "BENAR: とお berarti 'sepuluh buah'.",
      "SALAH: 'sembilan buah' adalah ここのつ, bukan とお."
    ]
  },
  "b11-16": {
    qa: "なんにん menanyakan jumlah 'berapa orang'.",
    oe: [
      "SALAH: 'berapa buah' adalah いくつ, bukan なんにん.",
      "BENAR: なんにん berarti 'berapa orang'.",
      "SALAH: 'berapa kali' adalah なんかい, bukan なんにん.",
      "SALAH: 'berapa lembar' adalah なんまい, bukan なんにん."
    ]
  },
  "b11-18": {
    qa: "だけ membatasi にちようび sebagai satu-satunya hari libur.",
    oe: [
      "SALAH: が menandai subjek, bukan membatasi makna menjadi hanya.",
      "SALAH: も berarti juga, bukan hanya.",
      "SALAH: に menandai waktu atau tempat, tidak membatasi.",
      "BENAR: だけ setelah にちようび berarti hanya hari Minggu."
    ]
  },
  "b11-20": {
    qa: "から menandai titik awal perjalanan dari negara asal.",
    oe: [
      "BENAR: から menandai titik awal dan berpasangan dengan まで.",
      "SALAH: まで menandai titik akhir, sedangkan にほんまで sudah ada di belakang.",
      "SALAH: で menandai alat atau cara, bukan titik awal.",
      "SALAH: より menandai pembanding, bukan titik awal."
    ]
  },
  "b11-21": {
    qa: "まで menandai titik akhir perjalanan, berpasangan dengan から.",
    oe: [
      "BENAR: まで menandai titik akhir dan berpasangan dengan くにから.",
      "SALAH: を menandai objek, bukan titik akhir.",
      "SALAH: に menandai tujuan keberadaan, bukan batas rentang.",
      "SALAH: から menandai titik awal, sedangkan titik awal sudah dipakai di depan."
    ]
  },
  "b11-22": {
    qa: "ぜんぶで berarti totalnya dan memakai partikel で.",
    oe: [
      "SALAH: に tidak membentuk ungkapan total seperti ぜんぶに.",
      "BENAR: ぜんぶで berarti totalnya.",
      "SALAH: が menandai subjek, bukan jumlah total.",
      "SALAH: を menandai objek, tidak dipakai setelah ぜんぶ."
    ]
  },
  "b11-23": {
    qa: "Objek りんご ditandai を, lalu kata bilangan diletakkan sebelum kata kerja.",
    oe: [
      "SALAH: に menandai waktu atau tujuan, bukan objek.",
      "SALAH: が menandai subjek, sedangkan りんご adalah objek.",
      "BENAR: を menandai りんご sebagai objek yang dibeli.",
      "SALAH: で menandai tempat, sedangkan スーパーで sudah ada di depan."
    ]
  },
  "b11-24": {
    qa: "います memakai が untuk menandai orang yang keberadaannya disebut.",
    oe: [
      "SALAH: で menandai tempat kegiatan, bukan penanda keberadaan orang.",
      "BENAR: が menandai せんせい sebagai pihak yang ada pada います.",
      "SALAH: に menandai tempat keberadaan, sedangkan がっこうに sudah ada.",
      "SALAH: を menandai objek kata kerja transitif, bukan います."
    ]
  },
  "b11-26": {
    qa: "6かい dibaca ろっかい dengan perubahan bunyi く menjadi っ.",
    oe: [
      "SALAH: ろくまい memakai satuan まい untuk benda tipis.",
      "BENAR: 6かい dibaca ろっかい dengan bunyi く berubah menjadi っ.",
      "SALAH: むっかい memakai むっ yang salah untuk angka 6.",
      "SALAH: ろくかい tidak memakai bunyi rangkap っ."
    ]
  },
  "b11-27": {
    qa: "8かい dibaca はっかい dengan bunyi ち menjadi っ.",
    oe: [
      "SALAH: はちかい tidak memakai bunyi rangkap っ.",
      "SALAH: やっかい memakai やっ yang salah untuk angka 8.",
      "BENAR: 8かい dibaca はっかい.",
      "SALAH: はちまい memakai satuan まい, bukan かい."
    ]
  },
  "b11-28": {
    qa: "10かい dibaca じゅっかい, bukan じゅうかい.",
    oe: [
      "SALAH: じゅうまい memakai satuan まい untuk benda tipis.",
      "SALAH: とおかい memakai とお yang salah untuk angka 10.",
      "SALAH: じゅうかい kurang tepat karena tidak memakai bunyi っ.",
      "BENAR: 10かい dibaca じゅっかい."
    ]
  },
  "b11-30": {
    qa: "Satu orang dibaca ひとり, dan dua orang dibaca ふたり.",
    oe: [
      "SALAH: ひとつ menghitung benda, bukan orang.",
      "SALAH: ふたり berarti dua orang.",
      "BENAR: 1にん dibaca ひとり.",
      "SALAH: いちにん bukan bacaan yang dipakai untuk satu orang."
    ]
  },
  "b11-31": {
    qa: "Empat buah dalam seri ～つ adalah よっつ.",
    oe: [
      "SALAH: よっかい bukan bentuk yang benar; empat kali dibaca よんかい, sedangkan empat buah adalah よっつ.",
      "SALAH: しつ bukan satuan untuk buah.",
      "SALAH: よんつ bukan bentuk ～つ yang benar.",
      "BENAR: Empat buah dibaca よっつ."
    ]
  },
  "b11-32": {
    qa: "Tiga buah dibaca みっつ, bukan さんつ.",
    oe: [
      "BENAR: Tiga buah dibaca みっつ.",
      "SALAH: みつ bukan bentuk ～つ yang lengkap.",
      "SALAH: さんかい menghitung kali, bukan buah.",
      "SALAH: さんつ bukan bentuk yang dipakai untuk buah."
    ]
  },
  "b11-34": {
    qa: "まい adalah satuan untuk benda tipis seperti perangko.",
    oe: [
      "SALAH: にん menghitung orang.",
      "SALAH: かい menghitung kali atau lantai.",
      "SALAH: だい menghitung kendaraan atau mesin.",
      "BENAR: きって adalah benda tipis sehingga dihitung dengan まい."
    ]
  },
  "b11-35": {
    qa: "だい adalah satuan untuk mesin dan kendaraan seperti くるま.",
    oe: [
      "BENAR: くるま dihitung dengan だい.",
      "SALAH: まい menghitung benda tipis.",
      "SALAH: にん menghitung orang.",
      "SALAH: つ menghitung benda umum, bukan kendaraan."
    ]
  },
  "b11-36": {
    qa: "Jumlah orang memakai ～にん, dan empat orang dibaca よにん.",
    oe: [
      "SALAH: つ menghitung benda, bukan anggota keluarga.",
      "BENAR: 4にん dibaca よにん untuk empat orang.",
      "SALAH: まい menghitung benda tipis.",
      "SALAH: だい menghitung kendaraan."
    ]
  },
  "b11-37": {
    qa: "かい menyatakan frekuensi atau jumlah kali.",
    oe: [
      "SALAH: まい menghitung lembar.",
      "BENAR: かい menyatakan frekuensi dua kali.",
      "SALAH: にん menghitung orang.",
      "SALAH: だい menghitung kendaraan."
    ]
  },
  "b11-38": {
    qa: "Durasi satu tahun adalah 1ねん dan tidak memakai partikel に.",
    oe: [
      "SALAH: がつ berarti bulan dalam kalender, bukan durasi.",
      "BENAR: 1ねん menyatakan durasi satu tahun.",
      "SALAH: じかん menyatakan durasi jam.",
      "SALAH: しゅうかん menyatakan durasi minggu."
    ]
  },
  "b11-40": {
    qa: "2じかんはん berarti dua setengah jam.",
    oe: [
      "SALAH: ねん menyatakan tahun, sedangkan perjalanan Tokyo–Osaka membutuhkan satuan jam (じかん).",
      "SALAH: かい menyatakan kali.",
      "SALAH: がつ adalah nama bulan.",
      "BENAR: 2じかんはん berarti dua setengah jam."
    ]
  },
  "b11-41": {
    qa: "どのくらい かかりますか menanyakan lama waktu yang diperlukan.",
    oe: [
      "SALAH: あります menyatakan keberadaan benda.",
      "SALAH: います menyatakan keberadaan orang atau hewan.",
      "BENAR: かかります dipakai untuk waktu yang diperlukan.",
      "SALAH: します tidak menyatakan lamanya waktu."
    ]
  },
  "b11-42": {
    qa: "ぐらい berarti kira-kira dan diletakkan setelah jumlah.",
    oe: [
      "BENAR: ぐらい setelah jumlah berarti kira-kira.",
      "SALAH: から menandai titik awal.",
      "SALAH: まで menandai titik akhir.",
      "SALAH: だけ berarti hanya."
    ]
  },
  "b11-43": {
    qa: "1ねんに 4かい berarti empat kali dalam satu tahun.",
    oe: [
      "SALAH: Empat tahun tinggal bukan arti pola frekuensi ini.",
      "SALAH: Pulang setelah empat tahun bukan arti 4かい.",
      "BENAR: 1ねんに 4かい berarti empat kali dalam satu tahun.",
      "SALAH: Selama empat tahun sekali salah arah antara tahun dan kali."
    ]
  },
  "b11-45": {
    qa: "Kata bilangan diletakkan sebelum kata kerja: かみを 2まい かいました.",
    oe: [
      "BUKAN KUNCI: Partikel を keliru diletakkan pada kata bilangan 2まい, seharusnya pada objek かみ (かみを 2まい).",
      "BUKAN KUNCI: Partikel を pada objek かみ hilang dan 2まいに memakai に yang tidak diperlukan.",
      "KUNCI: かみを 2まい かいました menandai objek dengan を lalu meletakkan kata bilangan sebelum kata kerja.",
      "BUKAN KUNCI: を dipakai dua kali sehingga kalimatnya salah."
    ]
  },
  "b11-46": {
    qa: "だけ membatasi jumlah menjadi hanya satu apel.",
    oe: [
      "SALAH: あります berarti ada, bukan tidak ada.",
      "SALAH: だけ tidak berarti dan satu lagi.",
      "SALAH: ひとつだけ bukan berarti banyak.",
      "BENAR: だけ berarti hanya, jadi hanya ada satu apel."
    ]
  },
  "b11-47": {
    qa: "Pola kurun waktu に jumlah かい menyatakan frekuensi.",
    oe: [
      "BENAR: Pola 1しゅうかんに 3かい berarti tiga kali dalam satu minggu.",
      "SALAH: 'setiap tiga hari' salah karena 1しゅうかん berarti satu minggu dan 3かい berarti tiga kali.",
      "SALAH: Posisi minggu dan kali terbalik.",
      "SALAH: 3かい bukan durasi tiga minggu."
    ]
  },
  "b11-48": {
    qa: "かかります juga dipakai untuk biaya yang diperlukan.",
    oe: [
      "SALAH: あります menyatakan keberadaan benda.",
      "SALAH: います menyatakan keberadaan orang atau hewan.",
      "BENAR: かかります dipakai untuk biaya.",
      "SALAH: なります berarti menjadi."
    ]
  },
  "b11-49": {
    qa: "Kemeja dihitung dengan まい karena termasuk benda tipis.",
    oe: [
      "BENAR: シャツ dihitung dengan まい.",
      "SALAH: にん menghitung orang.",
      "SALAH: かい menghitung kali atau lantai.",
      "SALAH: だい menghitung kendaraan."
    ]
  },
  "b11-50": {
    qa: "どのくらい menanyakan lama durasi, bukan tempat atau frekuensi.",
    oe: [
      "BENAR: どのくらい menanyakan berapa lama tinggal.",
      "SALAH: Tempat ditanyakan dengan どこ.",
      "SALAH: Sejak kapan ditanyakan dengan いつから.",
      "SALAH: Frekuensi ditanyakan dengan なんかい."
    ]
  },
  "b11-51": {
    qa: "ふなびん (船便[ふなびん]) berarti 'pos laut'.",
    oe: [
      "BENAR: ふなびん berarti 'pos laut'.",
      "SALAH: 'pos udara' adalah こうくうびん (エアメール), bukan ふなびん.",
      "SALAH: ふなびん dikirim lewat kapal laut, bukan layanan pos kilat.",
      "SALAH: ふなびん berarti pengiriman via pos laut, bukan pos tercatat."
    ]
  },
  "b11-52": {
    qa: "こうくうびん (航空便[こうくうびん]) atau エアメール berarti 'pos udara'.",
    oe: [
      "SALAH: 'pos laut' adalah ふなびん, bukan こうくうびん.",
      "BENAR: こうくうびん（エアメール） berarti 'pos udara'.",
      "SALAH: 'kartu pos' adalah はがき, bukan こうくうびん.",
      "SALAH: 'amplop' adalah ふうとう, bukan こうくうびん."
    ]
  },
  "b11-53": {
    qa: "クラス berarti 'kelas', cocok untuk tempat adanya mahasiswa asing.",
    oe: [
      "BENAR: クラス berarti 'kelas'.",
      "SALAH: ガイド berarti 'pemandu wisata', bukan kelas.",
      "SALAH: エレベーター berarti 'lift', bukan kelas.",
      "SALAH: デパート berarti 'toserba', bukan kelas."
    ]
  },
  "b11-54": {
    qa: "いって きます diucapkan saat berpamitan hendak pergi keluar rumah.",
    oe: [
      "SALAH: Setelah makan dipakai ごちそうさま.",
      "BENAR: いって きます diucapkan saat pamit pergi.",
      "SALAH: Meminta maaf memakai すみません.",
      "SALAH: Saat menerima barang diucapkan ありがとうございます (どうぞ dipakai saat memberi/menawarkan)."
    ]
  },
  "b11-55": {
    qa: "あに dipakai untuk kakak laki-laki sendiri, sedangkan おにいさん untuk milik orang lain.",
    oe: [
      "BENAR: あに untuk kakak laki-laki sendiri; おにいさん untuk kakak laki-laki orang lain.",
      "SALAH: Fungsinya terbalik antara あに (keluarga sendiri) dan おにいさん (orang lain).",
      "SALAH: Keduanya berarti kakak laki-laki; adik laki-laki adalah おとうと.",
      "SALAH: あに dipakai untuk kakak sendiri saat bercerita kepada orang lain."
    ]
  },
  "b11-56": {
    qa: "がいこく (外国[がいこく]) berarti 'luar negeri / negara asing'.",
    oe: [
      "SALAH: 'negara asal' adalah くに, bukan がいこく.",
      "BENAR: がいこく berarti 'luar negeri / negara asing'.",
      "SALAH: がいこく berarti negara asing, bukan perusahaan.",
      "SALAH: 'mahasiswa asing' adalah りゅうがくせい, bukan がいこく."
    ]
  },
  "b11-57": {
    qa: "2つ dibaca ふたつ, sedangkan ふたり berarti dua orang.",
    oe: [
      "SALAH: につ bukan bacaan untuk 2つ.",
      "SALAH: ふたり berarti dua orang.",
      "BENAR: 2つ dibaca ふたつ.",
      "SALAH: ふっか bukan bacaan untuk 2つ."
    ]
  },
  "b11-58": {
    qa: "5つ dibaca いつつ, sedangkan いつか adalah tanggal 5.",
    oe: [
      "SALAH: ごつ bukan bacaan untuk 5つ.",
      "SALAH: いつか adalah tanggal 5 atau lima hari.",
      "SALAH: ごにん berarti lima orang.",
      "BENAR: 5つ dibaca いつつ."
    ]
  },
  "b11-59": {
    qa: "6つ dibaca むっつ dengan konsonan rangkap っ.",
    oe: [
      "BENAR: 6つ dibaca むっつ.",
      "SALAH: ろくつ salah karena seri ～つ memakai angka asli Jepang むっつ, bukan on'yomi ろく.",
      "SALAH: むいか adalah tanggal 6.",
      "SALAH: むつ kurang satu mora dari むっつ."
    ]
  },
  "b11-60": {
    qa: "7つ dibaca ななつ.",
    oe: [
      "SALAH: しちつ bukan bacaan untuk 7つ.",
      "BENAR: 7つ dibaca ななつ.",
      "SALAH: なのか adalah tanggal 7.",
      "SALAH: なっつ bukan bacaan yang dipakai."
    ]
  },
  "b11-61": {
    qa: "8つ dibaca やっつ.",
    oe: [
      "SALAH: はちつ salah karena seri ～つ memakai angka asli Jepang やっつ, bukan on'yomi はち.",
      "SALAH: ようか adalah tanggal 8.",
      "BENAR: 8つ dibaca やっつ.",
      "SALAH: やつ kurang bunyi っ."
    ]
  },
  "b11-62": {
    qa: "9つ dibaca ここのつ.",
    oe: [
      "SALAH: きゅうつ bukan bacaan untuk 9つ.",
      "SALAH: ここのか adalah tanggal 9.",
      "SALAH: くつ berarti sepatu.",
      "BENAR: 9つ dibaca ここのつ."
    ]
  },
  "b11-63": {
    qa: "Dua orang dibaca ふたり, bukan ににん.",
    oe: [
      "BENAR: 2にん dibaca ふたり.",
      "SALAH: ににん bukan bacaan yang dipakai.",
      "SALAH: ふたつ berarti dua buah.",
      "SALAH: ひとり berarti satu orang."
    ]
  },
  "b11-64": {
    qa: "1かげつ dibaca いっかげつ dengan perubahan bunyi ち menjadi っ (dari いち + かげつ).",
    oe: [
      "SALAH: いちかげつ tidak memakai bunyi rangkap っ.",
      "BENAR: 1かげつ dibaca いっかげつ.",
      "SALAH: ひとつき adalah bacaan khusus satu bulan, bukan bacaan 1かげつ yang diminta.",
      "SALAH: いちがつ berarti bulan Januari."
    ]
  },
  "b11-65": {
    qa: "6かげつ dibaca ろっかげつ.",
    oe: [
      "SALAH: ろくかげつ tidak memakai bunyi rangkap っ.",
      "SALAH: むっかげつ memakai むっ yang salah untuk angka 6.",
      "BENAR: 6かげつ dibaca ろっかげつ.",
      "SALAH: ろくがつ berarti bulan Juni."
    ]
  },
  "b11-66": {
    qa: "1しゅうかん dibaca いっしゅうかん.",
    oe: [
      "SALAH: いちしゅうかん tidak memakai bunyi rangkap っ.",
      "SALAH: ひとしゅうかん bukan bacaan yang dipakai.",
      "SALAH: いっしゅう tidak lengkap untuk menyatakan durasi '1 minggu' yang wajib diakhiri かん (いっしゅうかん).",
      "BENAR: 1しゅうかん dibaca いっしゅうかん."
    ]
  },
  "b11-67": {
    qa: "3かい dibaca さんかい, bukan みっかい.",
    oe: [
      "BENAR: 3かい dibaca さんかい.",
      "SALAH: みっかい bukan bacaan untuk 3かい.",
      "SALAH: さんまい menghitung lembar.",
      "SALAH: さっかい bukan bacaan yang dipakai."
    ]
  },
  "b11-71": {
    qa: "Frekuensi berapa kali ditanyakan dengan なんかい.",
    oe: [
      "BENAR: なんかい menanyakan berapa kali.",
      "SALAH: なんだい menanyakan jumlah kendaraan.",
      "SALAH: なんまい menanyakan jumlah lembar.",
      "SALAH: いくつ menanyakan jumlah benda."
    ]
  },
  "b11-72": {
    qa: "じてんしゃ adalah kendaraan sehingga memakai satuan ～だい.",
    oe: [
      "SALAH: まい menghitung benda tipis.",
      "BENAR: じてんしゃ dihitung dengan だい.",
      "SALAH: にん menghitung orang.",
      "SALAH: かい menghitung kali atau lantai."
    ]
  },
  "b11-73": {
    qa: "はがき adalah benda tipis sehingga memakai satuan ～まい.",
    oe: [
      "SALAH: だい menghitung kendaraan.",
      "SALAH: にん menghitung orang.",
      "BENAR: はがき dihitung dengan まい.",
      "SALAH: つ menghitung benda umum, kurang tepat untuk kartu pos."
    ]
  },
  "b11-74": {
    qa: "Jumlah orang memakai satuan ～にん, jadi 3にん adalah さんにん.",
    oe: [
      "SALAH: つ menghitung benda, bukan orang.",
      "SALAH: だい menghitung kendaraan.",
      "SALAH: まい menghitung benda tipis.",
      "BENAR: 3にん dibaca さんにん untuk tiga orang."
    ]
  },
  "b11-75": {
    qa: "Satu buah makanan atau benda umum dihitung dengan ひとつ.",
    oe: [
      "BENAR: ひとつ menghitung satu benda atau makanan.",
      "SALAH: ひとり berarti satu orang.",
      "SALAH: いちだい menghitung satu kendaraan.",
      "SALAH: いっかい berarti satu kali."
    ]
  },
  "b11-76": {
    qa: "Tidak masuk kerja atau sekolah memakai partikel を: かいしゃを やすみます.",
    oe: [
      "SALAH: に menandai waktu atau tujuan.",
      "BENAR: かいしゃを やすみます berarti tidak masuk kerja.",
      "SALAH: で menandai tempat berlangsungnya kegiatan.",
      "SALAH: へ menandai arah gerak."
    ]
  },
  "b11-77": {
    qa: "Durasi jam memakai ～じかん, sedangkan ～じ menyatakan pukul.",
    oe: [
      "SALAH: じ menyatakan pukul, bukan durasi.",
      "SALAH: かい menyatakan kali.",
      "BENAR: じかん menyatakan durasi jam.",
      "SALAH: がつ adalah nama bulan."
    ]
  },
  "b11-78": {
    qa: "Menanyakan lama durasi memakai どのくらい かかりますか.",
    oe: [
      "SALAH: いくつ menanyakan jumlah benda.",
      "SALAH: なんかい menanyakan frekuensi.",
      "SALAH: なんじ menanyakan pukul.",
      "BENAR: どのくらい menanyakan lama waktu."
    ]
  },
  "b11-79": {
    qa: "Durasi minggu memakai ～しゅうかん, jadi 2しゅうかん berarti dua minggu.",
    oe: [
      "BENAR: 2しゅうかん berarti dua minggu.",
      "SALAH: かい menyatakan kali.",
      "SALAH: じかん menyatakan jam.",
      "SALAH: がつ adalah nama bulan."
    ]
  },
  "b11-80": {
    qa: "だけ berarti hanya dan diletakkan setelah jumlah: 2つだけ.",
    oe: [
      "SALAH: ぐらい berarti kira-kira.",
      "BENAR: だけ berarti hanya dua.",
      "SALAH: ぜんぶで berarti total.",
      "SALAH: みんな berarti semua."
    ]
  },
  "b11-81": {
    qa: "ぜんぶで menyatakan jumlah total keseluruhan barang atau harga.",
    oe: [
      "SALAH: だけ berarti hanya.",
      "SALAH: ぐらい berarti kira-kira.",
      "BENAR: ぜんぶで menyatakan total harga.",
      "SALAH: ひとりで berarti sendiri."
    ]
  },
  "b11-82": {
    qa: "みんな berarti 'semua orang / semuanya' dalam suatu kelompok.",
    oe: [
      "SALAH: ぜんぶで dipakai untuk menyebut angka total, bukan subjek orang.",
      "SALAH: だけ berarti 'hanya' dan menempel setelah kata benda/jumlah.",
      "SALAH: ぐらい berarti 'kira-kira' setelah jumlah.",
      "BENAR: みんな berarti 'semuanya' untuk 10 siswa tersebut."
    ]
  },
  "b11-83": {
    qa: "Satu orang adalah ひとり; ひとつ untuk benda dan ふたり untuk dua orang.",
    oe: [
      "BENAR: ひとり berarti satu orang.",
      "SALAH: ひとつ menghitung benda.",
      "SALAH: いちにん bukan bacaan yang dipakai.",
      "SALAH: ふたり berarti dua orang."
    ]
  },
  "b11-84": {
    qa: "これだけです berarti hanya ini saja.",
    oe: [
      "SALAH: など berarti dan lain-lain.",
      "BENAR: これだけです berarti hanya ini.",
      "SALAH: ぐらい berarti kira-kira.",
      "SALAH: ぜんぶで berarti total."
    ]
  },
  "b11-85": {
    qa: "Subjek dengan います memakai が dan dua orang dibaca ふたり.",
    oe: [
      "BUKAN KUNCI: ふたつ menghitung benda, bukan orang.",
      "BUKAN KUNCI: ににん bukan bacaan yang dipakai.",
      "KUNCI: ふたり dengan が menandai dua orang mahasiswa.",
      "BUKAN KUNCI: を tidak dipakai bersama います."
    ]
  },
  "b11-86": {
    qa: "ぜんぶで berarti total semuanya dan 8 buah adalah やっつ tanpa partikel.",
    oe: [
      "BUKAN KUNCI: だけ berarti 'hanya' yang bertentangan dengan makna 'semuanya total' (ぜんぶで), serta salah posisi.",
      "BUKAN KUNCI: ななつ berarti tujuh buah.",
      "BUKAN KUNCI: を tidak dipakai bersama あります.",
      "KUNCI: ぜんぶで やっつ あります menyatakan total delapan buah."
    ]
  },
  "b11-87": {
    qa: "Berapa lama waktu yang diperlukan dinyatakan dengan どのくらい かかりますか.",
    oe: [
      "KUNCI: どのくらい かかりますか menanyakan lama waktu.",
      "BUKAN KUNCI: いくつ menanyakan jumlah.",
      "BUKAN KUNCI: なんじ menanyakan pukul.",
      "BUKAN KUNCI: あります tidak menyatakan waktu yang diperlukan."
    ]
  },
  "b11-88": {
    qa: "Pola frekuensi memakai kurun waktu に jumlah かい.",
    oe: [
      "BUKAN KUNCI: で tidak dipakai untuk kurun waktu frekuensi.",
      "KUNCI: 1しゅうかんに 3かい berarti tiga kali dalam seminggu.",
      "BUKAN KUNCI: まい menghitung lembar.",
      "BUKAN KUNCI: を tidak dipakai untuk kurun waktu."
    ]
  },
  "b11-89": {
    qa: "だけ menggantikan partikel が pada ぎゅうにゅうが あります.",
    oe: [
      "BUKAN KUNCI: を だけ salah karena だけ langsung menempel pada kata benda.",
      "BUKAN KUNCI: います untuk makhluk hidup, bukan susu.",
      "KUNCI: ぎゅうにゅうだけ あります berarti hanya ada susu.",
      "BUKAN KUNCI: ぐらい berarti kira-kira."
    ]
  },
  "b11-90": {
    qa: "Transportasi memakai で, kira-kira memakai ぐらい, dan biaya memakai かかります.",
    oe: [
      "BUKAN KUNCI: だけ berarti hanya, bukan kira-kira.",
      "BUKAN KUNCI: あります tidak menyatakan biaya.",
      "BUKAN KUNCI: タクシーに salah karena alat transportasi memakai で.",
      "KUNCI: タクシーで (dengan taksi) + 1000えんぐらい かかります (memakan biaya kira-kira 1.000 yen) tepat."
    ]
  },
  "b11-91": {
    qa: "Durasi seperti 2ねん tidak memakai partikel に, dan keberadaan memakai にほんに います.",
    oe: [
      "KUNCI: Durasi 2ねん tidak memakai に dan tempat keberadaan memakai にほんに.",
      "BUKAN KUNCI: 2ねんに salah karena durasi tidak memakai に.",
      "BUKAN KUNCI: 2ねんを salah karena durasi tidak memakai を.",
      "BUKAN KUNCI: にほんで salah karena keberadaan memakai に."
    ]
  },
  "b11-93": {
    qa: "Kata bilangan diletakkan sebelum kata kerja tanpa partikel tambahan.",
    oe: [
      "BUKAN KUNCI: を dipakai dua kali sehingga kalimatnya salah.",
      "BUKAN KUNCI: 5まいに memakai に yang tidak diperlukan.",
      "KUNCI: きってを 5まい かいました menempatkan kata bilangan 5まい tepat sebelum kata kerja tanpa partikel.",
      "BUKAN KUNCI: が salah karena きって adalah objek yang dibeli."
    ]
  },
  "b11-94": {
    qa: "Untuk keluarga sendiri saat berbicara kepada orang lain dipakai あに, bukan おにいさん.",
    oe: [
      "BUKAN KUNCI: おにいさん dipakai untuk kakak orang lain, bukan kakak sendiri.",
      "BUKAN KUNCI: ひとつ menghitung benda, bukan orang.",
      "BUKAN KUNCI: あります tidak dipakai untuk orang.",
      "KUNCI: あに untuk kakak sendiri dan です menutup kalimat kata benda."
    ]
  },
  "b11-96": {
    qa: "いって きます dibalas dengan いってらっしゃい.",
    oe: [
      "SALAH: いらっしゃいませ dipakai petugas toko.",
      "BENAR: いってらっしゃい membalas いって きます.",
      "SALAH: かしこまりました menjawab permintaan.",
      "SALAH: いただきます diucapkan sebelum makan."
    ]
  },
  "b11-97": {
    qa: "ちょっと ～まで adalah jawaban alami saat disapa tetangga sebelum pergi.",
    oe: [
      "SALAH: ふなびんで おねがいします tidak menjawab pertanyaan tentang keluar rumah.",
      "SALAH: かしこまりました adalah jawaban petugas.",
      "BENAR: ええ、ちょっと ゆうびんきょくまで menjawab bahwa mau ke kantor pos.",
      "SALAH: いってらっしゃい diucapkan kepada orang yang pergi."
    ]
  },
  "b11-98": {
    qa: "かしこまりました adalah ungkapan sopan petugas saat menerima permintaan.",
    oe: [
      "SALAH: おでかけですか bukan jawaban petugas untuk permintaan pengiriman.",
      "SALAH: いって きます diucapkan oleh orang yang pergi.",
      "SALAH: どう いたしまして membalas terima kasih.",
      "BENAR: かしこまりました berarti baik, dimengerti."
    ]
  },
  "b11-99": {
    qa: "Es krim dihitung dengan satuan benda umum: ふたつ.",
    oe: [
      "SALAH: ふたり menghitung orang.",
      "SALAH: にまい menghitung lembar.",
      "BENAR: アイスクリーム dihitung dengan ふたつ.",
      "SALAH: にかい berarti dua kali atau lantai dua."
    ]
  },
  "b11-100": {
    qa: "Orang memakai ～にん, keluarga sendiri memakai あに dan いもうと, dan keberadaannya memakai います.",
    oe: [
      "SALAH: みっつ menghitung benda, dan おにいさん serta いもうとさん dipakai untuk keluarga orang lain.",
      "BENAR: 3にん, あに, いもうと, dan います semuanya tepat.",
      "SALAH: だい menghitung kendaraan dan あります tidak dipakai untuk orang.",
      "SALAH: あります tidak dipakai untuk menyatakan keberadaan orang."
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
  if (!/^b11-\d+$/.test(key)) {
    errors.push(`${key}: id bukan bab 11`);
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
