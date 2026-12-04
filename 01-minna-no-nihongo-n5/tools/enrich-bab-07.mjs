import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const dataDir = join(root, "web", "data", "bank");
const file = join(dataDir, "bab-07.json");

const FURIGANA_PAIR_RE = /([0-9０-９,]*[\u4e00-\u9faf々ヶ]+)\[([\u3040-\u309f\u30a0-\u30ffー]+)\]/g;

function findBareKanji(str) {
  const stripped = String(str || "").replace(FURIGANA_PAIR_RE, "");
  return stripped.match(/[\u4e00-\u9faf々ヶ]+/g);
}

const DATA = {
  "b7-05": {
    qa: "Kata kerja おしえます berarti mengajar atau memberitahu.",
    oe: [
      "SALAH: 'menelepon' adalah でんわを かけます, bukan おしえます.",
      "BENAR: おしえます berarti mengajar atau memberitahu kepada orang lain.",
      "SALAH: 'mengirim' adalah おくります, bukan おしえます.",
      "SALAH: 'belajar dari orang' adalah ならいます, kebalikan dari おしえます."
    ]
  },
  "b7-06": {
    qa: "Kata kerja ならいます berarti belajar sesuatu dari seseorang.",
    oe: [
      "BENAR: ならいます berarti belajar dari seseorang, seperti せんせいに ならいます.",
      "SALAH: 'mengajar' adalah おしえます, kebalikan dari ならいます.",
      "SALAH: 'meminjam' adalah かります, bukan ならいます.",
      "SALAH: 'memberi' adalah あげます, bukan ならいます."
    ]
  },
  "b7-07": {
    qa: "Ungkapan でんわを かけます berarti menelepon.",
    oe: [
      "SALAH: 'memotong' adalah きります, bukan makna かけます di ungkapan ini.",
      "SALAH: 'mengirim surat' adalah てがみを おくります, bukan でんわを かけます.",
      "BENAR: でんわを かけます adalah ungkapan tetap yang berarti menelepon.",
      "SALAH: 'menerima' adalah もらいます atau うけます, bukan でんわを かけます."
    ]
  },
  "b7-08": {
    qa: "Kata benda プレゼント berarti hadiah atau kado.",
    oe: [
      "SALAH: 'uang' adalah おかね, bukan プレゼント.",
      "SALAH: 'barang bawaan' adalah にもつ, bukan プレゼント.",
      "BENAR: プレゼント berarti hadiah, sering dipakai bersama あげます atau もらいます.",
      "SALAH: 'tiket' adalah きっぷ atau チケット, bukan プレゼント."
    ]
  },
  "b7-09": {
    qa: "Kata benda にもつ berarti barang bawaan atau paket.",
    oe: [
      "SALAH: 'hadiah' adalah プレゼント, bukan にもつ.",
      "SALAH: 'uang' adalah おかね, bukan にもつ.",
      "BENAR: にもつ berarti barang atau paket yang dibawa atau dikirim.",
      "SALAH: 'surat' adalah てがみ, bukan にもつ."
    ]
  },
  "b7-10": {
    qa: "もう berarti 'sudah', sedangkan まだ berarti 'belum'.",
    oe: [
      "BENAR: もう berarti 'sudah' dan まだ berarti 'belum'.",
      "SALAH: urutannya terbalik; もう adalah 'sudah' dan まだ adalah 'belum'.",
      "SALAH: まだ tidak berarti 'sudah'; artinya 'belum'.",
      "SALAH: もう tidak berarti 'belum'; artinya 'sudah'."
    ]
  },
  "b7-12": {
    qa: "Alat seperti ナイフ ditandai partikel で.",
    oe: [
      "SALAH: を menandai objek; パンを sudah menjadi objek kalimat.",
      "SALAH: へ menandai arah tujuan, bukan alat.",
      "SALAH: に menandai waktu/tujuan/penerima, bukan alat.",
      "BENAR: で menandai alat, sehingga ナイフで きります."
    ]
  },
  "b7-13": {
    qa: "Bahasa pengantar ditandai partikel で.",
    oe: [
      "SALAH: に menandai waktu/tujuan/penerima, bukan bahasa.",
      "SALAH: を menandai objek; レポートを sudah menjadi objek.",
      "BENAR: にほんごで かきます = 'menulis dalam bahasa Jepang'.",
      "SALAH: と menandai teman/penyerta, bukan bahasa."
    ]
  },
  "b7-14": {
    qa: "Bahasa yang dipakai berbicara ditandai で.",
    oe: [
      "SALAH: に bukan penanda bahasa percakapan.",
      "SALAH: へ menandai arah gerak.",
      "BENAR: えいごで はなします = 'berbicara dalam bahasa Inggris'.",
      "SALAH: が menandai subjek, bukan sarana bahasa."
    ]
  },
  "b7-15": {
    qa: "Sarana pengiriman seperti メール ditandai で.",
    oe: [
      "SALAH: を menandai objek; しゃしんを sudah menjadi objek.",
      "SALAH: に menandai penerima/tujuan, bukan sarana.",
      "BENAR: メールで おくります = 'mengirim lewat email'.",
      "SALAH: と menandai penyerta ('bersama'), bukan sarana."
    ]
  },
  "b7-16": {
    qa: "Sarana komunikasi seperti でんわ ditandai で.",
    oe: [
      "BENAR: でんわで はなします = 'berbicara lewat telepon'.",
      "SALAH: へ menandai arah, bukan sarana.",
      "SALAH: を menandai objek, bukan sarana komunikasi.",
      "SALAH: に menandai penerima/tujuan, bukan sarana."
    ]
  },
  "b7-20": {
    qa: "Penerima pada あげます ditandai に.",
    oe: [
      "SALAH: を menandai objek; プレゼントを sudah menjadi objek.",
      "SALAH: から menandai asal/pemberi, bukan penerima.",
      "BENAR: ともだちに あげます = 'memberi kepada teman'.",
      "SALAH: で menandai alat atau tempat, bukan penerima."
    ]
  },
  "b7-21": {
    qa: "Barang yang dikirim ditandai を.",
    oe: [
      "BENAR: てがみを おくります = 'mengirim surat'.",
      "SALAH: と menandai penyerta, bukan objek.",
      "SALAH: に sudah dipakai untuk penerima はは.",
      "SALAH: で menandai sarana, bukan objek."
    ]
  },
  "b7-22": {
    qa: "Gabungan alat tetap diakhiri partikel で.",
    oe: [
      "SALAH: を menandai objek; ごはんを sudah menjadi objek.",
      "SALAH: と di sini hanya menghubungkan dua alat, belum menandai pemakaiannya.",
      "SALAH: に bukan penanda alat.",
      "BENAR: はしと スプーンで たべます = 'makan dengan sumpit dan sendok'."
    ]
  },
  "b7-23": {
    qa: "Penerima pinjaman pada かします ditandai に.",
    oe: [
      "SALAH: で menandai alat atau tempat, bukan penerima.",
      "BENAR: リーさんに かしました = 'meminjamkan kepada Sdr. Lee'.",
      "SALAH: を menandai objek; かさを sudah menjadi objek.",
      "SALAH: から menandai asal, bukan tujuan pemberian."
    ]
  },
  "b7-24": {
    qa: "Sumber belajar pada ならいます ditandai に.",
    oe: [
      "SALAH: へ menandai arah gerak, bukan sumber belajar.",
      "SALAH: を menandai objek; にほんごを sudah menjadi objek.",
      "BENAR: せんせいに ならいました = 'belajar dari guru'.",
      "SALAH: で menandai alat atau tempat aksi."
    ]
  },
  "b7-25": {
    qa: "Bentuk lampau sopan あげます adalah あげました.",
    oe: [
      "SALAH: あげて adalah bentuk て, bukan lampau sopan.",
      "BENAR: ます diganti ました sehingga menjadi あげました.",
      "SALAH: あげません adalah negatif non-lampau.",
      "SALAH: あげます masih bentuk non-lampau."
    ]
  },
  "b7-26": {
    qa: "Bentuk lampau sopan もらいます adalah もらいました.",
    oe: [
      "SALAH: もらいます masih bentuk non-lampau.",
      "SALAH: もらました kehilangan suku い dari もらい.",
      "SALAH: もらって adalah bentuk て, bukan lampau sopan.",
      "BENAR: もらいました = 'sudah menerima'."
    ]
  },
  "b7-27": {
    qa: "Bentuk lampau sopan かします adalah かしました.",
    oe: [
      "SALAH: かして adalah bentuk て, bukan lampau sopan.",
      "BENAR: かしました = 'sudah meminjamkan'.",
      "SALAH: かしりました tidak ada; ます langsung diganti ました.",
      "SALAH: かします masih bentuk non-lampau."
    ]
  },
  "b7-28": {
    qa: "Bentuk lampau sopan かります adalah かりました.",
    oe: [
      "SALAH: かります masih bentuk non-lampau.",
      "BENAR: かりました = 'sudah meminjam'.",
      "SALAH: かりて adalah bentuk て, bukan lampau sopan.",
      "SALAH: かました salah karena suku り hilang."
    ]
  },
  "b7-29": {
    qa: "Bentuk lampau sopan おしえます adalah おしえました.",
    oe: [
      "SALAH: おしえて adalah bentuk て, bukan lampau sopan.",
      "SALAH: おししました salah; ます diganti ました tanpa membuang え.",
      "BENAR: おしえました = 'sudah mengajar'.",
      "SALAH: おしえます masih bentuk non-lampau."
    ]
  },
  "b7-30": {
    qa: "Bentuk lampau sopan ならいます adalah ならいました.",
    oe: [
      "SALAH: ならって adalah bentuk て, bukan lampau sopan.",
      "SALAH: ならいましだ salah karena memakai だ, bukan た.",
      "SALAH: ならいます masih bentuk non-lampau.",
      "BENAR: ならいました = 'sudah belajar dari orang'."
    ]
  },
  "b7-31": {
    qa: "Bentuk lampau sopan おくります adalah おくりました.",
    oe: [
      "SALAH: おくります masih bentuk non-lampau.",
      "BENAR: おくりました = 'sudah mengirim'.",
      "SALAH: おくって adalah bentuk て, bukan lampau sopan.",
      "SALAH: おくました salah karena suku り hilang."
    ]
  },
  "b7-32": {
    qa: "Bentuk lampau sopan きります adalah きりました.",
    oe: [
      "BENAR: きりました = 'sudah memotong'.",
      "SALAH: きります masih bentuk non-lampau.",
      "SALAH: きって adalah bentuk て, bukan lampau sopan.",
      "SALAH: きりません adalah negatif non-lampau."
    ]
  },
  "b7-33": {
    qa: "Bentuk lampau sopan かけます adalah かけました.",
    oe: [
      "BENAR: かけました = 'sudah menelepon'.",
      "SALAH: かけて adalah bentuk て, bukan lampau sopan.",
      "SALAH: かけます masih bentuk non-lampau.",
      "SALAH: かきました berasal dari かきます (menulis), bukan かけます."
    ]
  },
  "b7-34": {
    qa: "Lampau negatif sopan おくります adalah おくりませんでした.",
    oe: [
      "SALAH: おくります adalah positif non-lampau.",
      "SALAH: おくりません adalah negatif non-lampau.",
      "BENAR: ません + でした membentuk おくりませんでした.",
      "SALAH: おくりました adalah positif lampau."
    ]
  },
  "b7-39": {
    qa: "Subjek mengajari orang lain, jadi dipakai おしえました.",
    oe: [
      "BENAR: ともだちに にほんごを おしえました = 'mengajari teman bahasa Jepang'.",
      "SALAH: もらいました berarti 'menerima', arahnya terbalik.",
      "SALAH: かりました berarti 'meminjam', bukan mengajari.",
      "SALAH: ならいました berarti 'belajar dari', bukan mengajari."
    ]
  },
  "b7-40": {
    qa: "Subjek belajar dari Sdr. Wang, jadi dipakai ならいました.",
    oe: [
      "SALAH: おしえました berarti 'mengajari', arahnya terbalik.",
      "BENAR: ワンさんに ちゅうごくごを ならいました = 'belajar bahasa Mandarin dari Sdr. Wang'.",
      "SALAH: かしました berarti 'meminjamkan', bukan belajar.",
      "SALAH: あげました berarti 'memberi', bukan belajar."
    ]
  },
  "b7-41": {
    qa: "Jawaban 'sudah makan' adalah はい、もう たべました.",
    oe: [
      "SALAH: たべません adalah negatif non-lampau.",
      "BENAR: もう + たべました menyatakan sudah makan.",
      "SALAH: まだ tidak dipasangkan dengan bentuk positif lampau.",
      "SALAH: まだです berarti 'belum', bertentangan dengan はい."
    ]
  },
  "b7-42": {
    qa: "Untuk 'belum' dipakai いいえ、まだです.",
    oe: [
      "SALAH: もうです bukan bentuk yang sah; もう tidak diikuti です begitu.",
      "SALAH: かきませんでした menyatakan 'tidak menulis', bukan jawaban もう～ましたか.",
      "SALAH: そうです berarti 'ya, begitu', bertentangan dengan いいえ.",
      "BENAR: まだです = 'belum', lalu dilanjutkan これから かきます."
    ]
  },
  "b7-43": {
    qa: "'Sudah mengirim' dibentuk dengan もう + おくりました.",
    oe: [
      "SALAH: おくりません negatif, tidak berarti 'sudah mengirim'.",
      "SALAH: まだ tidak cocok dengan bentuk positif lampau.",
      "BENAR: もう にもつを おくりました = 'sudah mengirim paket'.",
      "SALAH: まだ～ませんでした tidak alami/tidak sah di N5 Bab 7 untuk 'belum' (pakai まだです), lagi pula soal meminta 'sudah' (もう～ました)."
    ]
  },
  "b7-44": {
    qa: "Keadaan belum mengirim dijawab いいえ、まだです.",
    oe: [
      "SALAH: はい、もう おくりました menyatakan sudah mengirim.",
      "SALAH: いいえ lalu もう おくりました saling bertentangan.",
      "SALAH: はい、まだです bertentangan karena はい membenarkan.",
      "BENAR: いいえ、まだです。これから おくります = 'Belum, akan mengirim sekarang'."
    ]
  },
  "b7-45": {
    qa: "Karena jawabannya nama orang, kata tanyanya だれ.",
    oe: [
      "BENAR: だれに もらいましたか = 'dari siapa menerima'.",
      "SALAH: いつ menanyakan waktu.",
      "SALAH: どこ menanyakan tempat.",
      "SALAH: なに menanyakan benda."
    ]
  },
  "b7-46": {
    qa: "Karena jawabannya benda, kata tanyanya なに.",
    oe: [
      "BENAR: なにを おくりましたか = 'mengirim apa'.",
      "SALAH: どこ menanyakan tempat.",
      "SALAH: だれ menanyakan orang.",
      "SALAH: いつ menanyakan waktu."
    ]
  },
  "b7-47": {
    qa: "あげました = memberi; カリナさんに = kepada Karina.",
    oe: [
      "SALAH: Subjeknya わたし, jadi sayalah yang memberi.",
      "BENAR: わたしは カリナさんに はなを あげました = 'Saya memberi bunga kepada Karina'.",
      "SALAH: あげました bukan 'meminjam'.",
      "SALAH: 'menerima' adalah もらいました."
    ]
  },
  "b7-48": {
    qa: "もらいました = menerima; やまださんに = dari Sdr. Yamada.",
    oe: [
      "BENAR: わたしは やまださんに ほんを もらいました = 'Saya menerima buku dari Sdr. Yamada'.",
      "SALAH: Subjeknya わたし, bukan Sdr. Yamada.",
      "SALAH: 'memberi' adalah あげました.",
      "SALAH: 'meminjamkan' adalah かしました."
    ]
  },
  "b7-49": {
    qa: "かしました = meminjamkan; ミラーさんに = kepada Sdr. Miller.",
    oe: [
      "SALAH: 'memberi' adalah あげました, bukan かしました.",
      "SALAH: Subjeknya わたし, jadi sayalah yang meminjamkan.",
      "SALAH: 'meminjam' adalah かりました.",
      "BENAR: わたしは ミラーさんに かさを かしました = 'Saya meminjamkan payung kepada Sdr. Miller'."
    ]
  },
  "b7-50": {
    qa: "Pola [bahasa] で なんですか memakai で.",
    oe: [
      "SALAH: の menyatakan milik atau menghubungkan kata benda.",
      "SALAH: に menandai waktu/tujuan/penerima.",
      "SALAH: を menandai objek.",
      "BENAR: えいごで なんですか = 'dalam bahasa Inggris apa'."
    ]
  },
  "b7-51": {
    qa: "'Dengan apa' untuk menanyakan alat adalah なにで.",
    oe: [
      "BENAR: なにで きりますか = 'memotong dengan apa'.",
      "SALAH: を menandai objek; かみを sudah menjadi objek.",
      "SALAH: に bukan penanda alat.",
      "SALAH: と menandai penyerta, bukan alat."
    ]
  },
  "b7-52": {
    qa: "Alat makan pasangan garpu (フォーク) adalah pisau (ナイフ).",
    oe: [
      "SALAH: はさみ berarti 'gunting' (alat memotong kertas/kain), bukan alat makan.",
      "SALAH: けしゴム berarti 'penghapus karet', bukan alat makan.",
      "BENAR: ナイフ berarti 'pisau' dan berpasangan dengan フォーク (garpu) untuk makan daging.",
      "SALAH: ホッチキス berarti 'stapler/steples', bukan alat makan."
    ]
  },
  "b7-53": {
    qa: "パソコン adalah sarana, jadi memakai で.",
    oe: [
      "SALAH: を menandai objek; メールを sudah menjadi objek.",
      "BENAR: パソコンで メールを かきます = 'menulis email dengan laptop'.",
      "SALAH: に bukan penanda sarana.",
      "SALAH: へ menandai arah, bukan sarana."
    ]
  },
  "b7-54": {
    qa: "Bahasa sebagai sarana menulis ditandai で.",
    oe: [
      "SALAH: えいごに bukan penanda bahasa; に menandai tujuan/waktu.",
      "SALAH: えいごを menjadikan bahasa objek, padahal objeknya てがみ.",
      "BENAR: えいごで てがみを かきます = 'menulis surat dalam bahasa Inggris'.",
      "SALAH: えいごと berarti 'bersama bahasa Inggris'."
    ]
  },
  "b7-55": {
    qa: "'Terima kasih' dalam bahasa Jepang adalah ありがとう.",
    oe: [
      "BENAR: 「ありがとう」です = 'Terima kasih'.",
      "SALAH: すみません berarti 'maaf/permisi'.",
      "SALAH: さようなら berarti 'selamat tinggal'.",
      "SALAH: いただきます diucapkan sebelum makan."
    ]
  },
  "b7-56": {
    qa: "Tangan sebagai alat makan ditandai で: てで.",
    oe: [
      "SALAH: てを menjadikan tangan objek, padahal objeknya パン.",
      "SALAH: てに bukan penanda alat.",
      "BENAR: てで たべます = 'makan dengan tangan'.",
      "SALAH: てと berarti 'bersama tangan'."
    ]
  },
  "b7-57": {
    qa: "Sarana pengiriman laporan secara elektronik adalah メール (surel).",
    oe: [
      "BENAR: メール berarti 'surel (email)', sarana untuk mengirim laporan ke kantor.",
      "SALAH: はさみ berarti 'gunting', bukan sarana mengirim laporan.",
      "SALAH: けしゴム berarti 'penghapus karet', bukan sarana pengiriman.",
      "SALAH: スプーン berarti 'sendok', bukan sarana mengirim laporan."
    ]
  },
  "b7-58": {
    qa: "Kata benda ホッチキス berarti stapler atau steples.",
    oe: [
      "SALAH: 'penghapus karet' adalah けしゴム, bukan ホッチキス.",
      "BENAR: ホッチキス berarti stapler atau steples untuk menjepit kertas.",
      "SALAH: 'pelubang kertas' adalah パンチ, bukan ホッチキス.",
      "SALAH: 'selotip' adalah セロテープ, bukan ホッチキス."
    ]
  },
  "b7-59": {
    qa: "Kata benda けしゴム berarti penghapus karet.",
    oe: [
      "SALAH: 'kertas' adalah かみ, bukan けしゴム.",
      "SALAH: 'gunting' adalah はさみ, bukan けしゴム.",
      "SALAH: 'pelubang kertas' adalah パンチ, bukan けしゴム.",
      "BENAR: けしゴム berarti penghapus karet."
    ]
  },
  "b7-60": {
    qa: "Kata benda セロテープ berarti selotip atau lakban bening.",
    oe: [
      "BENAR: セロテープ berarti selotip atau lakban bening.",
      "SALAH: 'kertas' adalah かみ, bukan セロテープ.",
      "SALAH: 'stapler' adalah ホッチキス, bukan セロテープ.",
      "SALAH: 'pengolah kata' bukan arti セロテープ (alat perekat kertas)."
    ]
  },
  "b7-61": {
    qa: "Kata benda ねんがじょう berarti kartu ucapan Tahun Baru.",
    oe: [
      "SALAH: 'kartu nama' adalah めいし, bukan ねんがじょう.",
      "BENAR: ねんがじょう adalah kartu ucapan Tahun Baru di Jepang.",
      "SALAH: 'oleh-oleh' adalah おみやげ, bukan ねんがじょう.",
      "SALAH: 'surat' secara umum adalah てがみ, bukan ねんがじょう."
    ]
  },
  "b7-62": {
    qa: "りょこうを します berarti melakukan perjalanan atau berwisata.",
    oe: [
      "SALAH: 'mengirim surat' akan memakai てがみを おくりました, bukan りょこうを しました.",
      "SALAH: 'bekerja' akan memakai はたらきました, bukan りょこうを しました.",
      "BENAR: ヨーロッパへ りょこうを しました berarti 'Saya berwisata ke Eropa'.",
      "SALAH: 'menerima oleh-oleh' akan memakai おみやげを もらいました, bukan りょこうを しました."
    ]
  },
  "b7-63": {
    qa: "Penggunaan で yang benar adalah penanda bahasa: にほんごで メールを かきました.",
    oe: [
      "BUKAN KUNCI: はしに salah; alat makan memakai で (はしで).",
      "KUNCI: にほんごで メールを かきました benar karena で menandai bahasa.",
      "BUKAN KUNCI: きむらさんで salah; penerima memakai に.",
      "BUKAN KUNCI: ともだちで salah; 'bersama teman' memakai と."
    ]
  },
  "b7-64": {
    qa: "Alat ナイフ ditandai で, objek くだもの ditandai を.",
    oe: [
      "SALAH: dua を membuat ナイフ seolah objek, padahal itu alat.",
      "SALAH: ナイフに bukan penanda alat.",
      "SALAH: terbalik; くだもの adalah objek, bukan alat.",
      "BENAR: ナイフで くだものを きります = 'memotong buah dengan pisau'."
    ]
  },
  "b7-66": {
    qa: "Karina meminjamkan, maka Watt meminjam: かりました.",
    oe: [
      "SALAH: あげました berarti 'memberi', bukan meminjam.",
      "BENAR: ワットさんは カリナさんに CDを かりました = Watt meminjam CD dari Karina.",
      "SALAH: おしえました berarti 'mengajari'.",
      "SALAH: かしました berarti 'meminjamkan', arahnya terbalik."
    ]
  },
  "b7-67": {
    qa: "Yamada mengajari, maka Lee belajar: ならいました.",
    oe: [
      "SALAH: かしました berarti 'meminjamkan'.",
      "SALAH: あげました berarti 'memberi'.",
      "BENAR: イーさんは やまださんに にほんごを ならいました = Lee belajar dari Yamada.",
      "SALAH: おしえました mengulang sudut pandang pengajar."
    ]
  },
  "b7-68": {
    qa: "Lee meminjam, maka Santos meminjamkan: かしました.",
    oe: [
      "SALAH: もらいました berarti 'menerima', bukan meminjamkan.",
      "SALAH: ならいました berarti 'belajar'.",
      "SALAH: かりました berarti 'meminjam', arahnya terbalik.",
      "BENAR: サントスさんは リーさんに じしょを かしました = Santos meminjamkan kamus kepada Lee."
    ]
  },
  "b7-69": {
    qa: "Ayah sendiri disebut ちち saat berbicara dengan orang lain.",
    oe: [
      "BENAR: ちち = 'ayah saya' kepada orang lain.",
      "SALAH: おとうさん dipakai untuk ayah orang lain.",
      "SALAH: はは berarti 'ibu saya'.",
      "SALAH: おかあさん berarti 'ibu Anda/orang lain'."
    ]
  },
  "b7-70": {
    qa: "Ibu orang lain disebut おかあさん.",
    oe: [
      "SALAH: はは berarti 'ibu saya'.",
      "SALAH: おとうさん berarti 'ayah Anda/orang lain' (berbeda dari ちち 'ayah saya'), bukan ibu.",
      "BENAR: おかあさん = 'ibu Anda' (sopan).",
      "SALAH: ちち berarti 'ayah saya'."
    ]
  },
  "b7-71": {
    qa: "Santos sebagai pemberi pinjaman memakai かしました.",
    oe: [
      "SALAH: かりました berarti Santos meminjam, arahnya terbalik.",
      "BENAR: サントスさんは やまださんに くるまを かしました = Santos meminjamkan mobil kepada Yamada.",
      "SALAH: partikelnya tertukar; やまださん harus に dan くるま harus を.",
      "SALAH: やまださんで salah; penerima memakai に."
    ]
  },
  "b7-72": {
    qa: "'Menerima dari Karina' = カリナさんに もらいました.",
    oe: [
      "SALAH: あげました berarti 'memberi', arahnya terbalik.",
      "SALAH: partikel tertukar; pemberi memakai に.",
      "BENAR: わたしは カリナさんに チョコレートを もらいました = 'Saya menerima cokelat dari Karina'.",
      "SALAH: subjeknya Karina, jadi artinya Karina menerima dari saya."
    ]
  },
  "b7-73": {
    qa: "Pihak tempat meminjam ditandai に, kata kerjanya かりました.",
    oe: [
      "SALAH: かしました berarti 'meminjamkan', arahnya terbalik.",
      "SALAH: ともだちと berarti 'bersama teman'.",
      "SALAH: ともだちで salah; で bukan penanda sumber pinjaman.",
      "BENAR: わたしは ともだちに カメラを かりました = 'Saya meminjam kamera dari teman'."
    ]
  },
  "b7-74": {
    qa: "Belajar dari Pak Watt = ワットさんに ならいました.",
    oe: [
      "BENAR: わたしは ワットさんに にほんごを ならいました = 'Saya belajar bahasa Jepang dari Pak Watt'.",
      "SALAH: おしえました berarti 'mengajari', arahnya terbalik.",
      "SALAH: ワットさんを にほんごに salah; sumber belajar memakai に.",
      "SALAH: ワットさんで salah; で bukan penanda sumber belajar."
    ]
  },
  "b7-75": {
    qa: "Pemberi berupa institusi ditandai から.",
    oe: [
      "SALAH: を menandai objek; パソコンを sudah menjadi objek.",
      "BENAR: かいしゃから もらいました = 'menerima dari perusahaan'.",
      "SALAH: で menandai alat atau tempat.",
      "SALAH: へ menandai arah."
    ]
  },
  "b7-76": {
    qa: "Penerima ditanyakan dengan だれに.",
    oe: [
      "SALAH: だれを salah; を menandai objek.",
      "SALAH: だれで salah; で menandai alat.",
      "BENAR: だれに あげましたか = 'memberi kepada siapa'.",
      "SALAH: だれへ salah; へ menandai arah, bukan penerima."
    ]
  },
  "b7-77": {
    qa: "Dasi itu diterima dari ibu: ははに もらいました.",
    oe: [
      "SALAH: あげました berarti 'memberi kepada ibu', arahnya terbalik.",
      "BENAR: ははに もらいました = 'menerima dari ibu'.",
      "SALAH: おしえました berarti 'mengajari ibu'.",
      "SALAH: かけました berarti 'menelepon/menggantung'."
    ]
  },
  "b7-78": {
    qa: "Bolpoin diterima dari guru: せんせいに もらいました.",
    oe: [
      "SALAH: あげました berarti 'memberi kepada guru'.",
      "SALAH: おしえました berarti 'mengajari guru'.",
      "SALAH: おくりました berarti 'mengirim', bukan menerima.",
      "BENAR: せんせいに もらいました = 'menerima dari guru'."
    ]
  },
  "b7-79": {
    qa: "Orang yang ditelepon ditandai に.",
    oe: [
      "BENAR: かぞくに でんわを かけます = 'menelepon keluarga'.",
      "SALAH: を menandai objek; でんわを sudah menjadi objek.",
      "SALAH: で menandai alat atau sarana.",
      "SALAH: から menandai asal, bukan tujuan panggilan."
    ]
  },
  "b7-80": {
    qa: "Ayah sendiri = ちち, menelepon = でんわを かけました.",
    oe: [
      "SALAH: おとうさん dipakai untuk ayah orang lain, dan かきました berarti 'menulis'.",
      "BENAR: ちちに でんわを かけました = 'menelepon ayah saya'.",
      "SALAH: partikel tertukar; ちち harus に dan でんわ harus を.",
      "SALAH: あげました berarti 'memberi', bukan menelepon."
    ]
  },
  "b7-81": {
    qa: "Negatif sopan かします adalah かしません.",
    oe: [
      "SALAH: かりません berasal dari かります (meminjam).",
      "SALAH: かしませんでした adalah negatif lampau.",
      "SALAH: かしました adalah positif lampau.",
      "BENAR: かしません = 'tidak meminjamkan'."
    ]
  },
  "b7-82": {
    qa: "Lampau negatif ならいます adalah ならいませんでした.",
    oe: [
      "SALAH: ならいません adalah negatif non-lampau.",
      "SALAH: ならいました adalah positif lampau.",
      "BENAR: ならいませんでした = 'dulu tidak belajar'.",
      "SALAH: おしえませんでした berasal dari おしえます (mengajari)."
    ]
  },
  "b7-83": {
    qa: "Rencana あした memakai bentuk non-lampau かけます.",
    oe: [
      "SALAH: かけました adalah lampau, tidak cocok dengan あした.",
      "SALAH: かけませんでした adalah lampau negatif.",
      "SALAH: かきました berasal dari かきます (menulis).",
      "BENAR: あした でんわを かけます = 'besok akan menelepon'."
    ]
  },
  "b7-85": {
    qa: "Jawaban 'belum' atas もう～ましたか adalah いいえ、まだです.",
    oe: [
      "BUKAN KUNCI: かきませんでした tidak lazim sebagai jawaban pertanyaan もう～ましたか.",
      "BUKAN KUNCI: いいえ lalu もう かきました saling bertentangan ('tidak, sudah menulis').",
      "KUNCI: いいえ、まだです adalah jawaban baku untuk menyatakan 'belum' atas もう～ましたか.",
      "BUKAN KUNCI: はい、まだです bertentangan karena はい membenarkan, sedangkan まだです berarti 'belum'."
    ]
  },
  "b7-86": {
    qa: "'Ya, sudah makan' = はい、もう たべました.",
    oe: [
      "SALAH: まだです berarti 'belum'.",
      "SALAH: たべません adalah negatif non-lampau.",
      "SALAH: たべます adalah non-lampau, belum menyatakan selesai.",
      "BENAR: もう たべました = 'sudah makan'."
    ]
  },
  "b7-87": {
    qa: "'Sebentar lagi' dinyatakan dengan これから.",
    oe: [
      "BENAR: これから かいます = 'akan membeli mulai sekarang'.",
      "SALAH: もう berarti 'sudah', tidak cocok setelah まだです.",
      "SALAH: きのう berarti 'kemarin'.",
      "SALAH: おととい berarti 'kemarin dulu'."
    ]
  },
  "b7-88": {
    qa: "'Sudah' sebelum bentuk lampau adalah もう.",
    oe: [
      "SALAH: まだ berarti 'belum'.",
      "BENAR: もう しました = 'sudah melakukannya'.",
      "SALAH: これから berarti 'mulai sekarang'.",
      "SALAH: ちょっと berarti 'sedikit/sebentar'."
    ]
  },
  "b7-89": {
    qa: "'Belum' = まだです; 'sebentar lagi menelepon' = これから でんわを かけます.",
    oe: [
      "SALAH: もうです bukan bentuk sah untuk 'belum'.",
      "SALAH: まだ かけませんでした tidak sesuai pola jawaban もう～ましたか.",
      "BENAR: まだです。これから でんわを かけます = 'Belum. Sebentar lagi saya menelepon'.",
      "SALAH: きのう かけました berarti 'kemarin sudah menelepon'."
    ]
  },
  "b7-90": {
    qa: "Belum pergi dijawab いいえ、まだです.",
    oe: [
      "SALAH: はい、もう いきました berarti 'sudah pergi'.",
      "SALAH: いきませんでした tidak sesuai pola jawaban もう～ましたか.",
      "SALAH: はい、まだです bertentangan karena はい membenarkan.",
      "BENAR: いいえ、まだです = 'belum pergi'."
    ]
  },
  "b7-91": {
    qa: "Menawarkan minuman memakai いかがですか.",
    oe: [
      "BENAR: コーヒーは いかがですか dipakai untuk menawarkan kopi kepada tamu ('Bagaimana kalau kopi?').",
      "SALAH: ごちそうさまでした diucapkan setelah makan.",
      "SALAH: しつれいします dipakai saat masuk atau pamit.",
      "SALAH: おめでとうございます dipakai untuk memberi selamat."
    ]
  },
  "b7-92": {
    qa: "Tuan rumah mempersilakan masuk dengan どうぞ おあがり ください.",
    oe: [
      "SALAH: いただきます diucapkan sebelum makan.",
      "BENAR: どうぞ おあがり ください = 'silakan masuk'.",
      "SALAH: ごちそうさまでした diucapkan setelah makan.",
      "SALAH: はじめまして dipakai saat berkenalan."
    ]
  },
  "b7-93": {
    qa: "Menawarkan teh memakai いかがですか.",
    oe: [
      "SALAH: なんですか menanyakan benda.",
      "SALAH: だれですか menanyakan orang.",
      "BENAR: おちゃは いかがですか dipakai untuk menawarkan teh kepada tamu ('Bagaimana kalau teh?').",
      "SALAH: どこですか menanyakan tempat."
    ]
  },
  "b7-94": {
    qa: "Setelah makan diucapkan ごちそうさまでした.",
    oe: [
      "SALAH: いただきます diucapkan sebelum makan.",
      "SALAH: おあがり ください diucapkan tuan rumah kepada tamu.",
      "SALAH: しつれいします dipakai saat masuk atau pamit.",
      "BENAR: ごちそうさまでした = 'terima kasih atas hidangannya'."
    ]
  },
  "b7-95": {
    qa: "Tamu menjawab persilaan masuk dengan しつれいします.",
    oe: [
      "BENAR: しつれいします = 'permisi' saat masuk rumah orang.",
      "SALAH: いらっしゃい adalah sapaan tuan rumah.",
      "SALAH: ごめんください diucapkan tamu saat tiba di pintu, bukan jawaban persilaan.",
      "SALAH: どう いたしまして = 'terima kasih kembali'."
    ]
  },
  "b7-96": {
    qa: "おくりました = mengirim; カリナさんに = kepada Karina.",
    oe: [
      "SALAH: 'menerima' adalah もらいました.",
      "SALAH: 'bersama' memakai と (bukan に), dan kata kerja 'menulis' (かきました) salah karena soal memakai おくりました (mengirim).",
      "SALAH: Subjeknya わたし, jadi sayalah yang mengirim.",
      "BENAR: わたしは カリナさんに メールを おくりました = 'Saya mengirim email kepada Karina'."
    ]
  },
  "b7-97": {
    qa: "ならいました = belajar; きむらさんに = dari Kimura.",
    oe: [
      "SALAH: 'memberi' adalah あげました.",
      "SALAH: 'menerima' adalah もらいました.",
      "BENAR: わたしは きむらさんに はなを ならいました = 'Saya belajar merangkai bunga dari Kimura'.",
      "SALAH: 'mengajari' adalah おしえました."
    ]
  },
  "b7-100": {
    qa: "Sarana pengiriman メール ditandai で.",
    oe: [
      "SALAH: に menandai penerima/tujuan.",
      "BENAR: メールで おくりました = 'mengirim lewat email'.",
      "SALAH: を menandai objek; レポートを sudah menjadi objek.",
      "SALAH: へ menandai arah."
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
  if (!/^b7-\d+$/.test(key)) {
    errors.push(`${key}: id bukan bab 07`);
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
