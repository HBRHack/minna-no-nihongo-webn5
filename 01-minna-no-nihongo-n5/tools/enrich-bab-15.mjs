import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const dataDir = join(root, "web", "data", "bank");
const file = join(dataDir, "bab-15.json");

const FURIGANA_PAIR_RE = /([0-9０-９,]*[\u4e00-\u9faf々ヶ]+)\[([\u3040-\u309f\u30a0-\u30ffー]+)\]/g;

function findBareKanji(str) {
  const stripped = String(str || "").replace(FURIGANA_PAIR_RE, "");
  return stripped.match(/[\u4e00-\u9faf々ヶ]+/g);
}

const DATA = {
  "b15-05": {
    qa: "「おもいだします」 (Kelompok I) berarti teringat atau mengingat kembali.",
    oe: [
      "SALAH: Memberi tahu atau mengajar adalah 「おしえます」, bukan 「おもいだします」.",
      "SALAH: Memikirkan adalah 「かんがえます」, sedangkan 「おもいだします」 khusus untuk teringat kembali.",
      "BENAR: 「おもいだします」 berarti teringat kembali akan sesuatu yang sempat terlupa.",
      "SALAH: Mengenal seseorang adalah 「しって います」, bukan 「おもいだします」."
    ]
  },
  "b15-06": {
    qa: "「しりょう」 (資[し]料[りょう]) berarti bahan, dokumen, atau data.",
    oe: [
      "BENAR: 「しりょう」 berarti bahan, materi, dokumen, atau data.",
      "SALAH: Jadwal kereta adalah 「じこくひょう」, bukan 「しりょう」.",
      "SALAH: Produk pabrik adalah 「せいひん」, bukan 「しりょう」.",
      "SALAH: Kamus elektronik adalah 「でんしじしょ」, bukan 「しりょう」."
    ]
  },
  "b15-07": {
    qa: "「じこくひょう」 (時[じ]刻[こく]表[ひょう]) berarti jadwal keberangkatan transportasi.",
    oe: [
      "SALAH: Katalog barang adalah 「カタログ」, bukan 「じこくひょう」.",
      "BENAR: 「じこくひょう」 berarti jadwal keberangkatan kereta, bus, atau pesawat.",
      "SALAH: Peta stasiun memakai 「ちず」, bukan 「じこくひょう」.",
      "SALAH: Daftar harga bukan arti 「じこくひょう」 (「じこく」 = waktu atau jam)."
    ]
  },
  "b15-08": {
    qa: "「せいひん」 (製[せい]品[ひん]) berarti produk atau barang hasil produksi.",
    oe: [
      "SALAH: Perangkat lunak adalah 「ソフト」, bukan 「せいひん」.",
      "SALAH: Bidang keahlian adalah 「せんもん」, bukan 「せいひん」.",
      "SALAH: Pakaian adalah 「ふく」, bukan 「せいひん」.",
      "BENAR: 「せいひん」 berarti produk atau barang hasil produksi."
    ]
  },
  "b15-09": {
    qa: "「でんしじしょ」 (電[でん]子[し]辞[じ]書[しょ]) berarti kamus elektronik.",
    oe: [
      "SALAH: Komputer adalah 「パソコン」, bukan 「でんしじしょ」.",
      "SALAH: Kartu adalah 「カード」, bukan 「でんしじしょ」 (「じしょ」 = kamus).",
      "BENAR: 「でんしじしょ」 berarti kamus elektronik.",
      "SALAH: Telepon adalah 「でんわ」, bukan 「でんしじしょ」."
    ]
  },
  "b15-10": {
    qa: "「しやくしょ」 (市[し]役[やく]所[しょ]) berarti balai kota atau kantor pemerintah kota.",
    oe: [
      "BENAR: 「しやくしょ」 berarti balai kota atau kantor pemerintah kota.",
      "SALAH: Kantor pos adalah 「ゆうびんきょく」, bukan 「しやくしょ」.",
      "SALAH: Sekolah menengah atas adalah 「こうこう」, bukan 「しやくしょ」.",
      "SALAH: Klinik dokter gigi adalah 「はいしゃ」, bukan 「しやくしょ」."
    ]
  },
  "b15-11": {
    qa: "「はいしゃ」 (歯[は]医[い]者[しゃ]) berarti dokter gigi atau klinik gigi.",
    oe: [
      "SALAH: Tukang cukur bukan arti 「はいしゃ」 (「は」 = gigi, 「いしゃ」 = dokter).",
      "BENAR: 「はいしゃ」 berarti dokter gigi atau klinik gigi.",
      "SALAH: Perusahaan adalah 「かいしゃ」, bunyinya mirip tetapi berbeda dari 「はいしゃ」.",
      "SALAH: Obat adalah 「くすり」, bukan arti 「はいしゃ」."
    ]
  },
  "b15-12": {
    qa: "「でんしじしょ」 berarti kamus elektronik yang praktis dimiliki.",
    oe: [
      "SALAH: 「しやくしょ」 berarti balai kota, bukan benda yang dimiliki.",
      "BENAR: 「でんしじしょ」 berarti kamus elektronik, cocok dengan 「べんりな」 dan 「もって います」.",
      "SALAH: 「けいざい」 berarti ilmu ekonomi, bukan benda elektronik.",
      "SALAH: 「はいしゃ」 berarti dokter gigi, bukan kamus elektronik."
    ]
  },
  "b15-13": {
    qa: "「どくしん」 (独[どく]身[しん]) berarti lajang atau belum menikah.",
    oe: [
      "SALAH: Sudah menikah adalah 「けっこんして います」, lawan dari 「どくしん」.",
      "SALAH: Keluarga adalah 「かぞく」, bukan 「どくしん」.",
      "BENAR: 「どくしん」 berarti lajang atau belum menikah.",
      "SALAH: Karyawan perusahaan adalah 「かいしゃいん」, bukan 「どくしん」."
    ]
  },
  "b15-14": {
    qa: "「せんもん」 (専[せん]門[もん]) berarti bidang keahlian atau jurusan studi.",
    oe: [
      "BENAR: 「せんもん」 berarti bidang keahlian, spesialisasi, atau jurusan.",
      "SALAH: Ilmu ekonomi adalah 「けいざい」, yaitu salah satu contoh 「せんもん」.",
      "SALAH: Pelajaran adalah 「べんきょう」 atau 「じゅぎょう」, bukan 「せんもん」.",
      "SALAH: Kantor penelitian bukan arti 「せんもん」."
    ]
  },
  "b15-16": {
    qa: "あけます Kelompok II, jadi あけて + も いいですか.",
    oe: [
      "SALAH: あけます Kelompok II, bentuk-て-nya あけて, bukan あけって.",
      "SALAH: あけては membentuk larangan ～ては いけません, tidak cocok dengan いいですか.",
      "SALAH: あきても salah konjugasi; 開[あ]きます (terbuka) adalah Kelompok I sehingga bentuk-て-nya あいて (き → いて), sedangkan membuka memakai あけます Kelompok II → あけても.",
      "BENAR: あけて + も いいですか menjadi あけても いいですか."
    ]
  },
  "b15-17": {
    qa: "すわります Kelompok I, り berubah menjadi って.",
    oe: [
      "BENAR: すわります Kelompok I, り menjadi って, lalu + も いいですか.",
      "SALAH: すわりても tidak mengubah り menjadi って.",
      "SALAH: すわっては membentuk larangan, bukan permintaan izin.",
      "SALAH: すわってもは memakai も dan は sekaligus, tidak ada pola itu."
    ]
  },
  "b15-19": {
    qa: "たべます Kelompok II, jadi たべて + は いけません.",
    oe: [
      "SALAH: たべても menyatakan izin, bukan larangan.",
      "BENAR: たべて + は いけません menjadi たべては いけません.",
      "SALAH: たべます Kelompok II tidak memakai って.",
      "SALAH: ます tidak bisa langsung diikuti partikel は."
    ]
  },
  "b15-20": {
    qa: "はいります Kelompok I, り berubah menjadi って.",
    oe: [
      "SALAH: はいりては tidak mengubah り menjadi って.",
      "SALAH: はいっても menyatakan izin, bukan larangan.",
      "SALAH: はいては berasal dari はきます (memakai), bukan はいります.",
      "BENAR: はいります Kelompok I, り menjadi って, lalu + は いけません."
    ]
  },
  "b15-24": {
    qa: "Status menikah yang berlanjut dinyatakan けっこんして います.",
    oe: [
      "SALAH: けっこんします berarti akan menikah, bukan status saat ini.",
      "SALAH: けっこんして ください meminta orang lain menikah.",
      "SALAH: けっこんします Kelompok III, bentuk-て-nya けっこんして, bukan けっこんしって.",
      "BENAR: けっこんして います menyatakan status sudah menikah."
    ]
  },
  "b15-25": {
    qa: "もちます Kelompok I, ち berubah menjadi って.",
    oe: [
      "BENAR: もちます Kelompok I, ち menjadi って, lalu います.",
      "SALAH: もちて tidak mengubah ち menjadi って.",
      "SALAH: もんで salah karena ち bukan berubah menjadi ん.",
      "SALAH: もっていますか adalah pertanyaan, sedangkan prompt berupa pernyataan."
    ]
  },
  "b15-28": {
    qa: "はたらきます Kelompok I, き berubah menjadi いて.",
    oe: [
      "SALAH: はたらきって tidak mengubah き menjadi いて.",
      "SALAH: はたらいで salah karena き menjadi いて, bukan いで.",
      "SALAH: はたらきて tidak mengubah き menjadi いて.",
      "BENAR: はたらきます Kelompok I, き menjadi いて, lalu います."
    ]
  },
  "b15-29": {
    qa: "うります Kelompok I, り berubah menjadi って.",
    oe: [
      "BENAR: うります Kelompok I, り menjadi って, lalu います.",
      "SALAH: うりて tidak mengubah り menjadi って.",
      "SALAH: うんで salah karena り bukan berubah menjadi ん.",
      "SALAH: ういて tidak mengubah り menjadi って."
    ]
  },
  "b15-30": {
    qa: "つくります Kelompok I, り berubah menjadi って.",
    oe: [
      "SALAH: つくりて tidak mengubah り menjadi って.",
      "SALAH: つくんで salah karena り bukan berubah menjadi ん.",
      "BENAR: つくります Kelompok I, り menjadi って, lalu います.",
      "SALAH: つくいて tidak mengubah り menjadi って."
    ]
  },
  "b15-31": {
    qa: "けんきゅうします Kelompok III, jadi けんきゅうして います.",
    oe: [
      "SALAH: けんきゅうしって salah karena します menjadi して, bukan しって.",
      "BENAR: けんきゅうします Kelompok III menjadi けんきゅうして います.",
      "SALAH: けんきゅうしまして います tidak dipakai dalam pola ～て います.",
      "SALAH: けんきゅうすて bukan bentuk-て dari けんきゅうします."
    ]
  },
  "b15-32": {
    qa: "おしえます Kelompok II, jadi おしえて います.",
    oe: [
      "BENAR: おしえます Kelompok II, cukup buang ます lalu tambah て います.",
      "SALAH: おしえって salah karena Kelompok II tidak memakai って.",
      "SALAH: おして berasal dari おします (menekan), bukan おしえます.",
      "SALAH: おしえます います memakai ます dua kali, tidak valid."
    ]
  },
  "b15-34": {
    qa: "かえります Kelompok I, り menjadi って + も いいですか.",
    oe: [
      "SALAH: かえっては いけませんか menanyakan larangan, bukan meminta izin.",
      "SALAH: かえって ください meminta orang pulang, bukan minta izin.",
      "BENAR: かえります Kelompok I, り menjadi って, lalu + も いいですか.",
      "SALAH: かえりても tidak mengubah り menjadi って."
    ]
  },
  "b15-35": {
    qa: "とめます Kelompok II, jadi とめて + は いけません.",
    oe: [
      "SALAH: とめても いいです justru memberi izin memarkir.",
      "BENAR: とめます Kelompok II, とめて + は いけません menyatakan larangan.",
      "SALAH: とまっては berasal dari とまります (berhenti), bukan とめます.",
      "SALAH: とめっては salah karena Kelompok II tidak memakai って."
    ]
  },
  "b15-36": {
    qa: "Tempat tinggal memakai に + すんで います.",
    oe: [
      "BENAR: すんで います menyatakan keadaan tinggal, dan tempatnya memakai に.",
      "SALAH: で dipakai untuk lokasi aksi, bukan tempat tinggal tetap.",
      "SALAH: すみます berarti akan tinggal, bukan keadaan sekarang.",
      "SALAH: を menandai objek, tidak dipakai untuk tempat tinggal."
    ]
  },
  "b15-37": {
    qa: "Mengenal seseorang: を + しって いますか.",
    oe: [
      "SALAH: しりますか bukan bentuk lazim untuk menanyakan apakah sudah mengenal.",
      "SALAH: に しって いますか salah partikel; objek yang dikenal memakai を.",
      "SALAH: おもいだしますか berarti ingat kembali, bukan mengenal.",
      "BENAR: きむらさんを しって いますか tepat karena 'mengenal' memakai partikel を + しって います (keadaan tahu/kenal)."
    ]
  },
  "b15-38": {
    qa: "かりても いいですか berarti bolehkah saya meminjam.",
    oe: [
      "SALAH: tidak boleh meminjam adalah かりては いけません.",
      "SALAH: tolong pinjamkan adalah かして ください.",
      "BENAR: かりても いいですか meminta izin untuk meminjam.",
      "SALAH: apakah Anda mempunyai kamus adalah じしょを もって いますか."
    ]
  },
  "b15-39": {
    qa: "たべては いけません menyatakan larangan makan.",
    oe: [
      "SALAH: boleh makan adalah たべても いいです.",
      "BENAR: ここで たべては いけません tepat karena pola ～ては いけません menyatakan larangan ('tidak boleh makan di sini').",
      "SALAH: sedang makan adalah たべて います.",
      "SALAH: tolong makan adalah たべて ください."
    ]
  },
  "b15-40": {
    qa: "おとうと = adik laki-laki, はたらいて います = bekerja.",
    oe: [
      "BENAR: おとうと adalah adik laki-laki dan はたらいて います menyatakan pekerjaan tetap.",
      "SALAH: すんで います berarti tinggal, bukan bekerja.",
      "SALAH: kakak laki-laki adalah あに, bukan おとうと.",
      "SALAH: mencari perusahaan adalah かいしゃを さがして います, tidak ada di kalimat."
    ]
  },
  "b15-41": {
    qa: "しりません adalah bentuk negatif dari しって います (tahu).",
    oe: [
      "SALAH: tidak ingat adalah おもいだせません, bukan しりません.",
      "SALAH: tidak tinggal adalah すんで いません.",
      "SALAH: tidak boleh menulis adalah かいては いけません.",
      "BENAR: しりません tepat sebagai bentuk negatif khusus dari しって います ('tidak tahu alamatnya')."
    ]
  },
  "b15-42": {
    qa: "せんもん = bidang keahlian, けんきゅうして います = sedang meneliti.",
    oe: [
      "BUKAN KUNCI: kalimat tidak menyebut mencari pekerjaan.",
      "BUKAN KUNCI: tidak ada keterangan mengajar bahasa di SMA.",
      "KUNCI: せんもん adalah ekonomi dan pembicara meneliti ekonomi Asia.",
      "BUKAN KUNCI: けんきゅうして います justru menunjukkan pembicara meneliti, bukan belum tahu."
    ]
  },
  "b15-43": {
    qa: "Untuk mengizinkan, jawab ええ、いいですよ。どうぞ。",
    oe: [
      "SALAH: いいえ、すわりません berarti '(saya) tidak akan duduk', bukan bentuk penolakan izin (penolakan izin memakai すわっては いけません atau ちょっと……).",
      "BENAR: ええ、いいですよ。どうぞ。 adalah izin yang ramah.",
      "SALAH: ええ + すわっては いけません bertentangan: setuju tetapi melarang.",
      "SALAH: しりません berarti tidak tahu, tidak menjawab permintaan izin."
    ]
  },
  "b15-44": {
    qa: "Penolakan izin secara halus memakai ちょっと……",
    oe: [
      "BENAR: すみません、ちょっと…… menolak dengan halus.",
      "SALAH: いいですよ justru mengizinkan.",
      "SALAH: どうぞ justru mempersilakan.",
      "SALAH: しりません berarti 'tidak tahu', sehingga tidak menjawab permintaan izin meminta katalog."
    ]
  },
  "b15-46": {
    qa: "おきます (meletakkan) Kelompok I, jadi おいて.",
    oe: [
      "SALAH: おきて berasal dari おきます (bangun tidur) Kelompok II.",
      "BENAR: おきます (meletakkan) Kelompok I, き menjadi いて.",
      "SALAH: おって salah bunyi karena akhiran き menjadi いて (おいて), bukan って (おって berasal dari おります 'melipat').",
      "SALAH: おいで salah bunyi karena き berubah menjadi いて tanpa dakuten (おいで bukan bentuk-て dari おきます)."
    ]
  },
  "b15-49": {
    qa: "Belum menikah dapat dijawab まだ どくしんです.",
    oe: [
      "SALAH: せんもんです berarti bidang keahlian, tidak menjawab status pernikahan.",
      "SALAH: しりょうです berarti dokumen, tidak relevan.",
      "SALAH: けっこんします berarti akan menikah, tidak cocok dengan まだ.",
      "BENAR: どくしんです berarti masih lajang, sejalan dengan まだ."
    ]
  },
  "b15-50": {
    qa: "Menolak izin dengan いいえ memakai ～ては いけません.",
    oe: [
      "SALAH: コピーしても いいです justru mengizinkan.",
      "BENAR: コピーしては いけません melarang memfotokopi.",
      "SALAH: コピーして ください justru meminta memfotokopi.",
      "SALAH: コピーして います menyatakan sedang memfotokopi."
    ]
  },
  "b15-51": {
    qa: "「カタログ」 (katalog) berarti daftar atau buku berisi keterangan produk.",
    oe: [
      "SALAH: Jadwal kereta adalah 「じこくひょう」, bukan 「カタログ」.",
      "SALAH: Perangkat lunak adalah 「ソフト」, bukan 「カタログ」.",
      "BENAR: 「カタログ」 berasal dari kata 'catalog' yang berarti katalog barang/produk.",
      "SALAH: Kamus elektronik adalah 「でんしじしょ」, bukan 「カタログ」."
    ]
  },
  "b15-52": {
    qa: "「ふく」 (服[ふく]) berarti pakaian atau baju.",
    oe: [
      "BENAR: 「ふく」 berarti pakaian atau baju.",
      "SALAH: Sepatu adalah 「くつ」, bukan 「ふく」.",
      "SALAH: Tas adalah 「かばん」, bukan 「ふく」.",
      "SALAH: Topi adalah 「ぼうし」, bukan 「ふく」."
    ]
  },
  "b15-53": {
    qa: "「こうこう」 (高[こう]校[こう]) berarti Sekolah Menengah Atas (SMA).",
    oe: [
      "SALAH: Universitas adalah 「だいがく」, bukan 「こうこう」.",
      "SALAH: Balai kota adalah 「しやくしょ」, bukan 「こうこう」.",
      "SALAH: Klinik gigi adalah 「はいしゃ」, bukan 「こうこう」.",
      "BENAR: 「こうこう」 berarti SMA (Sekolah Menengah Atas)."
    ]
  },
  "b15-54": {
    qa: "すみます Kelompok I, み berubah menjadi んで.",
    oe: [
      "BENAR: すみます Kelompok I, み menjadi んで, lalu います.",
      "SALAH: すって berasal dari すいます (merokok), bukan すみます.",
      "SALAH: すいて berasal dari すきます (kosong), bukan すみます.",
      "SALAH: すみて tidak mengubah み menjadi んで."
    ]
  },
  "b15-55": {
    qa: "「ソフト」 dalam konteks Bab 15 berarti perangkat lunak (software).",
    oe: [
      "SALAH: Katalog barang adalah 「カタログ」, bukan 「ソフト」.",
      "SALAH: Jadwal kereta adalah 「じこくひょう」, bukan 「ソフト」.",
      "BENAR: 「ソフト」 (dari 'software') berarti perangkat lunak komputer.",
      "SALAH: Dokumen atau bahan adalah 「しりょう」, bukan 「ソフト」."
    ]
  },
  "b15-56": {
    qa: "「いらっしゃいます」 adalah bentuk hormat dari 「います」 (ada atau tinggal).",
    oe: [
      "BENAR: 「いらっしゃいます」 adalah bentuk hormat untuk 「います」 saat menyebut lawan bicara atau keluarganya.",
      "SALAH: 「しります」 berarti mengetahui/mengenal, bukan bentuk dasar 「いらっしゃいます」.",
      "SALAH: 「もちます」 berarti memegang/memiliki, bukan bentuk dasar 「いらっしゃいます」.",
      "SALAH: 「つくります」 berarti membuat, bukan bentuk dasar 「いらっしゃいます」."
    ]
  },
  "b15-57": {
    qa: "みます Kelompok II, jadi みて + も いいですか.",
    oe: [
      "SALAH: みては membentuk larangan, bukan permintaan izin.",
      "SALAH: みっても salah karena Kelompok II tidak memakai って.",
      "SALAH: みますも tidak valid; ます tidak langsung diikuti も.",
      "BENAR: みます Kelompok II, みて + も いいですか."
    ]
  },
  "b15-58": {
    qa: "けします Kelompok I, し berubah menjadi して.",
    oe: [
      "SALAH: けしては membentuk larangan, bukan permintaan izin.",
      "BENAR: けします Kelompok I, し menjadi して, lalu + も いいですか.",
      "SALAH: けっても salah karena し menjadi して, bukan って.",
      "SALAH: けいては salah bunyi (し menjadi して, bukan いて) dan memakai は yang membentuk larangan, bukan izin も."
    ]
  },
  "b15-59": {
    qa: "かきます Kelompok I, き berubah menjadi いて.",
    oe: [
      "SALAH: かいては membentuk larangan, bukan permintaan izin.",
      "SALAH: かっても salah karena き menjadi いて, bukan って.",
      "BENAR: かきます Kelompok I, き menjadi いて, lalu + も いいですか.",
      "SALAH: かきても tidak mengubah き menjadi いて."
    ]
  },
  "b15-60": {
    qa: "やすみます Kelompok I, み berubah menjadi んで.",
    oe: [
      "BENAR: やすみます Kelompok I, み menjadi んで, lalu + も いいですか.",
      "SALAH: やすみても tidak mengubah み menjadi んで.",
      "SALAH: やすんでは membentuk larangan, bukan permintaan izin.",
      "SALAH: やすっても salah karena み menjadi んで, bukan って."
    ]
  },
  "b15-61": {
    qa: "おきます (meletakkan) Kelompok I, jadi おいて + も.",
    oe: [
      "SALAH: おきても tidak mengubah き menjadi いて.",
      "SALAH: おっては salah bunyi (き menjadi いて, bukan って) dan memakai は yang membentuk larangan, bukan izin も.",
      "SALAH: おいては membentuk larangan, bukan permintaan izin.",
      "BENAR: おきます (meletakkan) Kelompok I, き menjadi いて, lalu + も いいですか."
    ]
  },
  "b15-62": {
    qa: "かけます Kelompok II, jadi かけても いいですか.",
    oe: [
      "SALAH: かけては membentuk larangan, bukan permintaan izin.",
      "BENAR: かけます Kelompok II, かけて + も いいですか.",
      "SALAH: かけっても salah karena Kelompok II tidak memakai って.",
      "SALAH: かかっても berasal dari かかります (membutuhkan waktu), bukan かけます."
    ]
  },
  "b15-63": {
    qa: "はいります Kelompok I, り berubah menjadi って.",
    oe: [
      "SALAH: はいりても tidak mengubah り menjadi って.",
      "SALAH: はいっては membentuk larangan, bukan permintaan izin.",
      "BENAR: はいります Kelompok I, り menjadi って, lalu + も いいですか.",
      "SALAH: はいても berasal dari はきます (memakai), bukan はいります."
    ]
  },
  "b15-64": {
    qa: "すわります Kelompok I, り menjadi って + は いけません.",
    oe: [
      "BENAR: すわります Kelompok I, り menjadi って, lalu + は いけません.",
      "SALAH: すわっても menyatakan izin, bukan larangan.",
      "SALAH: すわりては tidak mengubah り menjadi って.",
      "SALAH: すわいては bukan bentuk-て dari すわります."
    ]
  },
  "b15-65": {
    qa: "のみます Kelompok I, み berubah menjadi んで.",
    oe: [
      "SALAH: のみては tidak mengubah み menjadi んで.",
      "SALAH: のんでも menyatakan izin, bukan larangan.",
      "SALAH: のっては salah karena み menjadi んで, bukan って.",
      "BENAR: のみます Kelompok I, み menjadi んで, lalu + は いけません."
    ]
  },
  "b15-66": {
    qa: "はなします Kelompok I, し berubah menjadi して.",
    oe: [
      "SALAH: はなしても menyatakan izin, bukan larangan.",
      "BENAR: はなします Kelompok I, し menjadi して, lalu + は いけません.",
      "SALAH: はなっては salah karena し menjadi して, bukan って.",
      "SALAH: はないては bukan bentuk-て dari はなします."
    ]
  },
  "b15-67": {
    qa: "あけます Kelompok II, jadi あけて + は いけません.",
    oe: [
      "SALAH: あけても menyatakan izin, bukan larangan.",
      "SALAH: あけっては salah karena Kelompok II tidak memakai って.",
      "BENAR: あけます Kelompok II, あけて + は いけません.",
      "SALAH: あいては berasal dari あきます (terbuka), bukan あけます."
    ]
  },
  "b15-68": {
    qa: "つかいます Kelompok I, い berubah menjadi って.",
    oe: [
      "BENAR: つかいます Kelompok I, い menjadi って, lalu + は いけません.",
      "SALAH: つかいては tidak mengubah い menjadi って.",
      "SALAH: つかっても menyatakan izin, bukan larangan.",
      "SALAH: つかては kurang bunyi っ sehingga salah."
    ]
  },
  "b15-69": {
    qa: "おきます (meletakkan) Kelompok I, jadi おいて + は.",
    oe: [
      "SALAH: おきては berasal dari おきます (bangun tidur) Kelompok II.",
      "SALAH: おいても menyatakan izin, bukan larangan.",
      "SALAH: おっては salah bunyi karena akhiran き pada おきます berubah menjadi いて (おいては), bukan って.",
      "BENAR: おきます (meletakkan) Kelompok I, き menjadi いて, lalu + は いけません."
    ]
  },
  "b15-70": {
    qa: "でます Kelompok II, jadi でて + は いけません.",
    oe: [
      "SALAH: でても menyatakan izin, bukan larangan.",
      "BENAR: でます Kelompok II, でて + は いけません.",
      "SALAH: でっては salah karena Kelompok II tidak memakai って.",
      "SALAH: でいては bukan bentuk-て dari でます."
    ]
  },
  "b15-71": {
    qa: "すみます Kelompok I, jadi すんで います.",
    oe: [
      "SALAH: すみって salah; perubahan → って berlaku untuk akhiran い・ち・り, sedangkan すみます berakhiran み sehingga berubah menjadi んで (すんで).",
      "SALAH: すみて tidak mengubah み menjadi んで.",
      "BENAR: すみます Kelompok I, み menjadi んで, lalu います.",
      "SALAH: すんで あります tidak dipakai untuk menyatakan tempat tinggal."
    ]
  },
  "b15-72": {
    qa: "もちます Kelompok I, ち berubah menjadi って.",
    oe: [
      "BENAR: もちます Kelompok I, ち menjadi って, lalu います.",
      "SALAH: もちて tidak mengubah ち menjadi って.",
      "SALAH: もいて bukan bentuk-て dari もちます.",
      "SALAH: もんで salah karena ち bukan berubah menjadi ん."
    ]
  },
  "b15-73": {
    qa: "Status menikah ditanyakan けっこんして いますか.",
    oe: [
      "SALAH: けっこんしって salah; します menjadi して, bukan しって.",
      "SALAH: けっこんして ください meminta orang menikah.",
      "SALAH: けっこんしまして います tidak dipakai dalam pola ini.",
      "BENAR: けっこんして いますか menanyakan status sudah menikah."
    ]
  },
  "b15-74": {
    qa: "Negatif dari けっこんして います adalah けっこんして いません.",
    oe: [
      "SALAH: けっこんしません berarti tidak akan menikah, bukan negasi status.",
      "BENAR: けっこんして いません tepat karena menyangkal status pada けっこんして います ('belum menikah').",
      "SALAH: けっこんして ありません bukan bentuk negatif yang valid.",
      "SALAH: しりません berarti tidak tahu, tidak menjawab status pernikahan."
    ]
  },
  "b15-75": {
    qa: "「おもいだしました」 berarti baru saja teringat kembali setelah sebelumnya lupa.",
    oe: [
      "SALAH: 「しりません」 berarti tidak tahu, bertentangan dengan kontras 「きのうは わかりませんでしたが、いま…」.",
      "SALAH: 「けんきゅうしました」 berarti meneliti, tidak cocok dengan alamat.",
      "BENAR: 「おもいだしました」 berarti baru saja teringat kembali alamat Sdr. Yamada.",
      "SALAH: 「すみました」 berarti tinggal (lampau), tidak cocok untuk mengingat alamat."
    ]
  },
  "b15-76": {
    qa: "Bentuk negatif dari しって います adalah しりません.",
    oe: [
      "BENAR: しりません adalah bentuk negatif khusus dari しって います.",
      "SALAH: しって いません salah; bentuk negatifnya wajib しりません.",
      "SALAH: しって ありません bukan bentuk negatif yang valid.",
      "SALAH: しりて いません salah konjugasi (しります Kelompok I menjadi しって, bukan しりて) dan negatifnya wajib しりません."
    ]
  },
  "b15-77": {
    qa: "うります Kelompok I, り berubah menjadi って.",
    oe: [
      "SALAH: うりて tidak mengubah り menjadi って.",
      "SALAH: うんで salah karena り bukan berubah menjadi ん.",
      "SALAH: ういて tidak mengubah り menjadi って.",
      "BENAR: うります Kelompok I, り menjadi って, lalu います."
    ]
  },
  "b15-78": {
    qa: "つくります Kelompok I, jadi つくって います.",
    oe: [
      "SALAH: つくりて tidak mengubah り menjadi って.",
      "BENAR: つくります Kelompok I, り menjadi って, lalu います.",
      "SALAH: つくんで salah karena り bukan berubah menjadi ん.",
      "SALAH: つくいて tidak mengubah り menjadi って."
    ]
  },
  "b15-79": {
    qa: "はたらきます Kelompok I, き berubah menjadi いて.",
    oe: [
      "SALAH: はたらきて tidak mengubah き menjadi いて.",
      "SALAH: はたらって salah karena き menjadi いて, bukan って.",
      "BENAR: はたらきます Kelompok I, き menjadi いて, lalu います.",
      "SALAH: はたらいで salah karena き menjadi いて, bukan いで."
    ]
  },
  "b15-80": {
    qa: "おしえます Kelompok II, jadi おしえて います.",
    oe: [
      "BENAR: おしえます Kelompok II, おしえて + います.",
      "SALAH: おしえって salah karena Kelompok II tidak memakai って.",
      "SALAH: おして berasal dari おします (menekan), bukan おしえます.",
      "SALAH: おしえます います memakai ます dua kali, tidak valid."
    ]
  },
  "b15-81": {
    qa: "べんきょうします Kelompok III, jadi べんきょうして います.",
    oe: [
      "SALAH: べんきょうしって salah; します menjadi して, bukan しって.",
      "SALAH: べんきょうすて bukan bentuk-て dari べんきょうします.",
      "SALAH: べんきょうしまして います tidak dipakai dalam pola ini.",
      "BENAR: べんきょうします Kelompok III, べんきょうして います."
    ]
  },
  "b15-82": {
    qa: "Objek yang dikenal dengan しって います ditandai partikel を.",
    oe: [
      "SALAH: に menandai tempat, waktu, atau tujuan.",
      "BENAR: を menandai objek yang diketahui atau dikenal.",
      "SALAH: が menandai subjek, bukan objek yang dikenal.",
      "SALAH: で menandai lokasi aksi."
    ]
  },
  "b15-83": {
    qa: "Lokasi aksi はたらいて います memakai partikel で.",
    oe: [
      "SALAH: に dipakai untuk tempat tinggal すんで います.",
      "SALAH: を menandai objek.",
      "BENAR: で menandai lokasi tempat melakukan pekerjaan.",
      "SALAH: へ menandai arah, bukan lokasi aksi."
    ]
  },
  "b15-84": {
    qa: "いらっしゃいます adalah bentuk hormat います, tempatnya memakai に.",
    oe: [
      "BENAR: に menandai tempat keberadaan untuk いらっしゃいます.",
      "SALAH: で menandai lokasi aksi, bukan keberadaan.",
      "SALAH: を menandai objek.",
      "SALAH: が menandai subjek."
    ]
  },
  "b15-85": {
    qa: "Yang salah adalah しって いません; negatifnya しりません.",
    oe: [
      "BUKAN KUNCI: もって いません adalah negatif yang benar dari もって います.",
      "BUKAN KUNCI: けっこんして いません adalah negatif yang benar dari けっこんして います.",
      "BUKAN KUNCI: しりません adalah bentuk negatif yang benar.",
      "KUNCI: しって いません salah; bentuk negatif しって います adalah しりません."
    ]
  },
  "b15-87": {
    qa: "おきます (meletakkan) Kelompok I, jadi おいて + は いけません.",
    oe: [
      "SALAH: おきては berasal dari おきます (bangun tidur) Kelompok II.",
      "SALAH: おっては salah bunyi karena akhiran き pada おきます berubah menjadi いて (おいては), bukan って.",
      "BENAR: おきます (meletakkan) Kelompok I, き menjadi いて, lalu + は いけません.",
      "SALAH: おいても menyatakan izin, bukan larangan."
    ]
  },
  "b15-88": {
    qa: "つけます Kelompok II, jadi つけても いいですか.",
    oe: [
      "BENAR: つけます Kelompok II, つけて + も いいですか.",
      "SALAH: つけては いけませんか menanyakan larangan, bukan meminta izin.",
      "SALAH: つけって ください salah konjugasi (つけます Kelompok II menjadi つけて, bukan つけって) dan artinya meminta, bukan minta izin.",
      "SALAH: ついて いますか berasal dari つきます (menyala), bukan つけます."
    ]
  },
  "b15-89": {
    qa: "Lokasi merokok memakai で, dan すいます menjadi すって.",
    oe: [
      "SALAH: すっても いいです justru memberi izin merokok.",
      "SALAH: すいては berasal dari すきます (kosong), bukan すいます.",
      "SALAH: この へやに salah partikel; lokasi aksi memakai で.",
      "BENAR: この へやで + すっては いけません menyatakan larangan merokok."
    ]
  },
  "b15-90": {
    qa: "Bersama keluarga = かぞくと, tempat tinggal memakai に.",
    oe: [
      "SALAH: インドネシアで salah partikel untuk tempat tinggal.",
      "SALAH: かぞくに dan を salah; bersama keluarga memakai と.",
      "BENAR: かぞくと + インドネシアに + すんで います tepat karena pasangan memakai と, tempat tinggal memakai に, dan すみます (み → んで) + います.",
      "SALAH: すみます berarti akan tinggal, bukan keadaan sekarang."
    ]
  },
  "b15-91": {
    qa: "Tidak tahu wajib memakai しりません.",
    oe: [
      "SALAH: しって いません salah; negatif しって います adalah しりません.",
      "BENAR: しりません tepat sebagai bentuk negatif khusus dari しって います untuk menyatakan 'tidak tahu nomor telepon'.",
      "SALAH: おもいだします berarti ingat kembali, bukan tidak tahu.",
      "SALAH: もって いません berarti tidak memiliki, bukan tidak tahu."
    ]
  },
  "b15-92": {
    qa: "とめても いいですか berarti bolehkah saya memarkir.",
    oe: [
      "BENAR: とめても いいですか meminta izin memarkir mobil.",
      "SALAH: tidak boleh memarkir adalah とめては いけません.",
      "SALAH: tolong parkirkan adalah とめて ください.",
      "SALAH: apakah Anda punya mobil adalah くるまを もって いますか."
    ]
  },
  "b15-93": {
    qa: "コピーしても いいですか berarti bolehkah saya memfotokopi.",
    oe: [
      "SALAH: tidak boleh memfotokopi adalah コピーしては いけません.",
      "SALAH: tolong fotokopikan adalah コピーして ください.",
      "SALAH: sedang memfotokopi adalah コピーして います.",
      "BENAR: コピーしても いいですか meminta izin memfotokopi."
    ]
  },
  "b15-94": {
    qa: "つかっては いけません menyatakan larangan memakai.",
    oe: [
      "SALAH: boleh memakai adalah つかっても いいです.",
      "SALAH: tidak mempunyai komputer adalah もって いません.",
      "BENAR: つかっては いけません berarti tidak boleh memakai.",
      "SALAH: tolong pakai adalah つかって ください."
    ]
  },
  "b15-95": {
    qa: "あに = kakak laki-laki, はたらいて います = bekerja.",
    oe: [
      "SALAH: すんで います berarti tinggal, bukan bekerja.",
      "BENAR: あには しやくしょで はたらいて います tepat karena あに = kakak laki-laki, で = lokasi kerja, dan はたらいて います = bekerja.",
      "SALAH: adik laki-laki adalah おとうと, bukan あに.",
      "SALAH: sedang belajar adalah べんきょうして います."
    ]
  },
  "b15-96": {
    qa: "どくしん = lajang, すんで います = tinggal, つくって います = membuat.",
    oe: [
      "KUNCI: pembicara lajang, tinggal di Osaka, dan membuat software.",
      "BUKAN KUNCI: どくしん dan つくって います bertentangan dengan sudah menikah dan menjual pakaian.",
      "BUKAN KUNCI: tidak ada keterangan meneliti ekonomi atau SMA.",
      "BUKAN KUNCI: alamat kantor tidak dibahas dalam bacaan."
    ]
  },
  "b15-97": {
    qa: "Untuk keluarga sendiri dipakai います: インドネシアに います.",
    oe: [
      "SALAH: はい、しって います menjawab tahu, bukan tempat.",
      "SALAH: いいえ、どくしんです tidak menjawab pertanyaan tempat.",
      "SALAH: すみません、ちょっと…… adalah ungkapan menolak izin secara halus, tidak menjawab pertanyaan lokasi keluarga.",
      "BENAR: インドネシアに います menjawab tempat keberadaan keluarga sendiri."
    ]
  },
  "b15-98": {
    qa: "Menolak dengan alasan memakai ちょっと……",
    oe: [
      "SALAH: いいですよ justru mengizinkan.",
      "SALAH: どうぞ justru mempersilakan.",
      "BENAR: ちょっと…… menolak dengan halus karena sedang dipakai.",
      "SALAH: しりません berarti 'tidak tahu', tidak cocok untuk menolak permintaan meminjam dokumen yang sedang dipakai."
    ]
  },
  "b15-99": {
    qa: "「みなさん」 (皆[みな]さん) berarti semuanya atau kalian semua saat menyapa banyak orang.",
    oe: [
      "SALAH: 「ごかぞく」 berarti keluarga (orang lain), tidak dipakai guru untuk menyapa murid sekelas.",
      "BENAR: 「みなさん」 berarti 'semuanya / anak-anak sekalian', tepat untuk menyapa satu kelas.",
      "SALAH: 「ひとり」 berarti satu orang atau sendirian, bukan sapaan untuk seluruh kelas.",
      "SALAH: 「どくしん」 berarti lajang atau belum menikah, tidak nyambung sebagai sapaan kelas."
    ]
  },
  "b15-100": {
    qa: "～ては いけません selalu menyatakan larangan.",
    oe: [
      "SALAH: permintaan tolong memakai ～て ください.",
      "SALAH: izin memakai ～ても いいです.",
      "SALAH: keadaan sedang memakai ～て います.",
      "BENAR: ～ては いけません menyatakan larangan keras."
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
  if (!/^b15-\d+$/.test(key)) {
    errors.push(`${key}: id bukan bab 15`);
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
