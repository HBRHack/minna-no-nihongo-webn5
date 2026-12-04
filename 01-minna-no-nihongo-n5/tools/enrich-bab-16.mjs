import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const dataDir = join(root, "web", "data", "bank");
const file = join(dataDir, "bab-16.json");

const DATA = {
  // ===== Urutan aksi V1-て、V2 =====
  "b16-15": {
    qa: "Kata kerja sebelum kata kerja terakhir dalam rangkaian aksi memakai Bentuk-て; おきます (Kelompok II) menjadi おきて.",
    oe: [
      "BENAR: おきて adalah Bentuk-て dari おきます (Kelompok II: buang ます lalu tambah て), sesuai urutan bangun lalu mandi.",
      "SALAH: おいて adalah Bentuk-て dari kata kerja lain おきます yang berarti 'meletakkan/menaruh', bukan 'bangun'.",
      "SALAH: おきました berbentuk lampau sopan, sehingga tidak bisa dirangkai dengan シャワーを あびて.",
      "SALAH: おきます adalah bentuk ます non-lampau, bukan bentuk sambung untuk rangkaian aksi."
    ]
  },
  "b16-16": {
    qa: "Dalam rangkaian V-て, tense ditentukan kata kerja terakhir; karena ada きのう, penutupnya みました.",
    oe: [
      "SALAH: みます non-lampau, bertentangan dengan keterangan waktu きのう (kemarin).",
      "SALAH: みて adalah Bentuk-て, sehingga kalimat tidak punya kata kerja penutup dan tense-nya menggantung.",
      "BENAR: みました lampau sopan menutup rangkaian dan sesuai dengan きのう.",
      "SALAH: みて います berarti 'sedang menonton', bukan kejadian lampau yang selesai."
    ]
  },
  "b16-17": {
    qa: "Pola 'setelah V1, V2' memakai V-てから; おわります (Kelompok I: り → って) menjadi おわってから.",
    oe: [
      "SALAH: おわりますから berarti 'karena pekerjaan selesai', bukan 'setelah selesai'.",
      "BENAR: おわってから benar: おわります → おわって, lalu ditambah から.",
      "SALAH: おわりてから salah karena Kelompok I tidak sekadar menambah て pada bentuk ます.",
      "SALAH: おわんでから salah; perubahan bunyi り pada Kelompok I bukan menjadi んで."
    ]
  },
  "b16-18": {
    qa: "かえります termasuk Kelompok I dengan perubahan り → って, jadi 'setelah pulang' adalah かえってから.",
    oe: [
      "SALAH: かえりますから berarti 'karena pulang', bukan 'setelah pulang'.",
      "SALAH: かえりてから salah karena Kelompok I tidak memakai り + て.",
      "SALAH: かえてから berasal dari kata lain かえます (mengganti), bukan かえります (pulang).",
      "BENAR: かえってから benar: かえります → かえって + から."
    ]
  },
  // ===== Sambung kata sifat =====
  "b16-19": {
    qa: "Kata sifat-い disambung dengan membuang い lalu menambah くて: ひろい → ひろくて.",
    oe: [
      "BENAR: ひろくて benar: ひろい dibuang い-nya lalu ditambah くて.",
      "SALAH: ひろいで salah karena kata sifat-い tidak disambung dengan で.",
      "SALAH: ひろいくて salah karena い tidak dibuang sebelum くて.",
      "SALAH: ひろで bukan bentuk sambung yang sah dari ひろい."
    ]
  },
  "b16-20": {
    qa: "いい adalah pengecualian: bentuk sambung ～くて-nya adalah よくて, bukan いくて.",
    oe: [
      "SALAH: いくて salah karena いい tidak dikonjugasi dari batang い-.",
      "SALAH: いいで salah karena で dipakai untuk kata sifat-な dan kata benda.",
      "BENAR: よくて adalah bentuk sambung baku dari いい (berakar よ-).",
      "SALAH: いいくて salah karena memakai いい utuh lalu menambah くて."
    ]
  },
  "b16-21": {
    qa: "おいしい adalah kata sifat-い; buang い lalu tambah くて menjadi おいしくて.",
    oe: [
      "SALAH: おいしいで salah karena kata sifat-い tidak memakai で.",
      "BENAR: おいしくて benar: おいしい → おいし + くて.",
      "SALAH: おいしいくて salah karena い tidak dibuang.",
      "SALAH: おいしで bukan bentuk sambung yang sah dari おいしい."
    ]
  },
  "b16-22": {
    qa: "Kata sifat-な disambung dengan で tanpa な: しずか → しずかで.",
    oe: [
      "SALAH: しずかくて salah karena くて hanya untuk kata sifat-い.",
      "SALAH: しずかなで salah karena な dan で tidak dipakai bersamaan.",
      "SALAH: しずかに adalah bentuk adverbia (keterangan cara), bukan penghubung dua sifat.",
      "BENAR: しずかで benar: kata sifat-な langsung ditambah で."
    ]
  },
  "b16-23": {
    qa: "しんせつ adalah kata sifat-な, sehingga bentuk sambungnya しんせつで.",
    oe: [
      "BENAR: しんせつで benar: kata sifat-な ditambah で untuk menyambung sifat berikutnya.",
      "SALAH: しんせつくて salah karena くて dipakai untuk kata sifat-い.",
      "SALAH: しんせつなで salah karena な tidak diperlukan sebelum で.",
      "SALAH: しんせつに adalah bentuk adverbia, bukan penghubung antarsifat."
    ]
  },
  "b16-24": {
    qa: "Kata benda disambung dengan で: ちゅうごくじん → ちゅうごくじんで.",
    oe: [
      "SALAH: ちゅうごくじんくて salah karena くて bukan penghubung kata benda.",
      "SALAH: ちゅうごくじんだで salah karena だ dan で dipakai bersamaan.",
      "BENAR: ちゅうごくじんで benar: kata benda ditambah で untuk menyambung klausa berikutnya.",
      "SALAH: ちゅうごくじんに salah karena に menandai waktu/tujuan, bukan penghubung sifat."
    ]
  },
  // ===== N1 は N2 が Adj =====
  "b16-25": {
    qa: "Pola N1 は N2 が + sifat menandai bagian/ciri dengan が: かみが ながいです.",
    oe: [
      "SALAH: は akan menjadikan かみ topik baru dan memutus pola N1 は N2 が.",
      "BENAR: が menandai bagian yang dijelaskan sifatnya, yaitu かみ (rambut).",
      "SALAH: を menandai objek kata kerja, sedangkan ながい adalah kata sifat.",
      "SALAH: で menandai alat atau tempat, bukan bagian tubuh yang bersifat panjang."
    ]
  },
  "b16-26": {
    qa: "Pola [tempat] は [hal] が [sifat] です: おおさかは たべものが おいしいです.",
    oe: [
      "BENAR: が menandai hal yang istimewa dari topik おおさか, yaitu たべもの.",
      "SALAH: は akan membuat dua topik bertumpuk dan memutus pola N1 は N2 が.",
      "SALAH: に menandai waktu, tujuan, atau penerima, tidak cocok di sini.",
      "SALAH: を menandai objek kata kerja, padahal おいしい adalah kata sifat."
    ]
  },
  "b16-27": {
    qa: "Untuk menanyakan cara atau rute ('bagaimana caranya'), dipakai どうやって.",
    oe: [
      "SALAH: どの harus langsung diikuti kata benda, sedangkan di sini tidak ada kata benda.",
      "SALAH: どれ dipakai untuk memilih benda ('yang mana'), bukan menanyakan cara.",
      "SALAH: どうして berarti 'mengapa', menanyakan alasan bukan cara pergi.",
      "BENAR: どうやって menanyakan cara/metode, cocok dengan jawaban でんしゃで."
    ]
  },
  "b16-28": {
    qa: "Karena langsung diikuti kata benda ひと, dipakai どの; どれ tidak boleh diikuti kata benda.",
    oe: [
      "SALAH: どれ berdiri sendiri dan tidak boleh langsung diikuti ひと.",
      "SALAH: どこ berarti 'di mana', menanyakan tempat bukan orang.",
      "BENAR: どの + kata benda membentuk どの ひと (orang yang mana).",
      "SALAH: どう berarti 'bagaimana', tidak bisa langsung diikuti ひと."
    ]
  },
  "b16-29": {
    qa: "Jika tidak diikuti kata benda sebelum です, 'yang mana' dipakai どれ.",
    oe: [
      "SALAH: どの membutuhkan kata benda sesudahnya, misalnya どの かさ.",
      "BENAR: どれ berdiri sendiri untuk memilih satu dari beberapa benda.",
      "SALAH: どうやって menanyakan cara, bukan memilih benda.",
      "SALAH: だれ menanyakan orang, sedangkan jawabannya adalah かさ (payung)."
    ]
  },
  // ===== Partikel kendaraan / masuk-keluar =====
  "b16-30": {
    qa: "Naik kendaraan memakai に: バスに のります.",
    oe: [
      "BENAR: に menandai kendaraan yang dinaiki pada のります.",
      "SALAH: を dipakai pada kata kerja turun (おります), bukan naik.",
      "SALAH: で menandai alat atau tempat tindakan, bukan kendaraan yang dinaiki.",
      "SALAH: が menandai subjek, bukan kendaraan tujuan naik."
    ]
  },
  "b16-31": {
    qa: "Turun dari kendaraan memakai を: でんしゃを おります.",
    oe: [
      "SALAH: に dipakai untuk naik (のります), bukan turun.",
      "SALAH: で menandai tempat atau alat, tidak dipakai pada おります.",
      "BENAR: を menandai kendaraan yang ditinggalkan pada おります.",
      "SALAH: へ menandai arah menuju sesuatu, bukan kendaraan yang dituruninya."
    ]
  },
  "b16-32": {
    qa: "Masuk sekolah atau universitas memakai に: だいがくに はいります.",
    oe: [
      "SALAH: を tidak dipakai pada はいります untuk menandai tempat yang dimasuki.",
      "SALAH: で menandai tempat berlangsungnya tindakan, bukan tujuan masuk.",
      "SALAH: が menandai subjek, bukan tempat yang dimasuki.",
      "BENAR: に menandai tujuan masuk pada はいります."
    ]
  },
  "b16-33": {
    qa: "Keluar atau lulus dari sekolah memakai を: だいがくを でます.",
    oe: [
      "SALAH: に dipakai untuk masuk (はいります), bukan keluar.",
      "BENAR: を menandai tempat yang ditinggalkan pada でます (keluar/lulus).",
      "SALAH: で menandai tempat tindakan, bukan tempat asal yang ditinggalkan.",
      "SALAH: へ menandai arah tujuan, padahal でます butuh titik asal."
    ]
  },
  // ===== Terjemahan / arti =====
  "b16-34": {
    qa: "いきます → いって, かります → かりて, dan karena きのう kata kerja akhir harus かえりました.",
    oe: [
      "BENAR: urutannya tepat: いって, かりて, lalu ditutup かえりました sesuai きのう.",
      "SALAH: いいて salah (いきます → いって), dan かって berarti 'membeli' bukan meminjam.",
      "SALAH: かりて sudah benar, tetapi かえります non-lampau bertentangan dengan きのう.",
      "SALAH: memakai tiga kalimat ました terpisah, bukan rangkaian Bentuk-て yang diminta."
    ]
  },
  "b16-35": {
    qa: "'Setelah makan siang' adalah たべてから; たべます (Kelompok II) → たべて + から.",
    oe: [
      "SALAH: たべますから berarti 'karena makan siang', bukan 'setelah makan siang'.",
      "SALAH: のんでから di akhir membuat kalimat menggantung dan tidak menutup dengan のみます.",
      "BENAR: たべてから、コーヒーを のみます adalah pola V-てから yang tepat.",
      "SALAH: たべってから salah; たべます termasuk Kelompok II sehingga menjadi たべて."
    ]
  },
  "b16-36": {
    qa: "Dua sifat searah dari kata sifat-い disambung くて: ひろい → ひろくて.",
    oe: [
      "SALAH: ひろいで salah karena kata sifat-い tidak disambung dengan で.",
      "SALAH: ひろいくて salah karena い tidak dibuang sebelum くて.",
      "SALAH: ですが menyatakan kontras, padahal luas dan terang sama-sama positif.",
      "BENAR: ひろくて、あかるいです benar untuk dua sifat searah."
    ]
  },
  "b16-37": {
    qa: "しずか adalah kata sifat-な sehingga disambung dengan で: しずかで、きれいです.",
    oe: [
      "SALAH: しずかくて salah karena くて hanya untuk kata sifat-い.",
      "BENAR: しずかで benar: kata sifat-な ditambah で.",
      "SALAH: しずかなで salah karena な dan で tidak dipakai bersamaan.",
      "SALAH: しずかに adalah bentuk adverbia, bukan penghubung dua sifat."
    ]
  },
  "b16-38": {
    qa: "Ciri bagian tubuh memakai pola N1 は N2 が Adj: カリナさんは めが おおきいです.",
    oe: [
      "BENAR: めが おおきいです mengikuti pola N1 は N2 が Adj dengan tepat.",
      "SALAH: めは memutus pola dan membuat め seolah topik baru.",
      "SALAH: を menandai objek kata kerja, sedangkan おおきい adalah kata sifat.",
      "SALAH: あります berarti 'ada', bukan menyatakan ukuran mata."
    ]
  },
  "b16-39": {
    qa: "まず = pertama-tama, いれて = masukkan, おします = tekan; jadi masukkan kartu lalu tekan nomor PIN.",
    oe: [
      "SALAH: いれて berarti memasukkan, bukan mengambil; あんしょうばんごう juga bukan nomor telepon.",
      "SALAH: いれて bukan 'mengeluarkan' (だします), dan おします bukan 'menulis'.",
      "BENAR: sesuai makna まず, キャッシュカードを いれて, dan あんしょうばんごうを おします.",
      "SALAH: まず bukan 'setelah', dan kalimat tidak menyebut tombol konfirmasi."
    ]
  },
  "b16-40": {
    qa: "みどりが おおい = banyak tanaman hijau; おおい (KS-い) → おおくて menyambung ke きれいな まち.",
    oe: [
      "SALAH: kalimat tidak menyebut たべもの (makanan) maupun やすい (murah).",
      "SALAH: tidak ada にぎやか (ramai) atau ゆうめい (terkenal) dalam kalimat.",
      "SALAH: みどり bukan 'gelap', dan しずか tidak disebutkan.",
      "BENAR: みどりが おおくて、きれいな まち = banyak tanaman hijau dan kota yang indah."
    ]
  },
  "b16-41": {
    qa: "おろしてから = setelah menarik uang; いきました = pergi berbelanja (bentuk lampau).",
    oe: [
      "SALAH: てから berarti 'setelah', bukan 'sebelum'; おろします juga menarik, bukan menabung.",
      "BENAR: setelah menarik uang di bank, lalu pergi berbelanja.",
      "SALAH: てから bukan 'karena', dan tidak ada penyangkalan dalam kalimat.",
      "SALAH: urutannya terbalik; かいものに いきました terjadi setelah おろしてから."
    ]
  },
  "b16-42": {
    qa: "せが たかくて、わかい ひと = orang yang badannya tinggi dan masih muda.",
    oe: [
      "BENAR: せが たかい (badan tinggi) dan わかい (muda) menjelaskan ひと.",
      "SALAH: tidak ada あたまが いい (pintar) atau しんせつ (ramah) dalam kalimat.",
      "SALAH: tidak ada かみが ながい (rambut panjang) atau あかるい (ceria).",
      "SALAH: たかくて adalah bentuk sambung 'tinggi dan...', bukan pertanyaan 'apakah tinggi'."
    ]
  },
  "b16-43": {
    qa: "いい berakar よ-, sehingga bentuk ～くて-nya adalah よくて.",
    oe: [
      "SALAH: いくて salah karena bukan bentuk konjugasi dari いい.",
      "SALAH: いいくて salah karena memakai いい utuh lalu menambah くて.",
      "BENAR: よくて adalah bentuk sambung baku dari いい.",
      "SALAH: いいで salah karena で dipakai untuk kata sifat-な dan kata benda."
    ]
  },
  "b16-44": {
    qa: "しずか adalah kata sifat-な; bentuk sambung yang benar hanya しずかで.",
    oe: [
      "BUKAN KUNCI: しずかなで salah karena な dan で tidak dipakai bersamaan.",
      "BUKAN KUNCI: しずかくて salah karena くて hanya untuk kata sifat-い.",
      "BUKAN KUNCI: しずかいで bukan bentuk sambung yang sah.",
      "KUNCI: しずかで、きれいな まちです adalah satu-satunya yang gramatikal."
    ]
  },
  "b16-45": {
    qa: "Sifat berlawanan (sempit tetapi bersih) dirangkai dengan が, bukan くて.",
    oe: [
      "SALAH: せまくて menyambung searah, sehingga kesan 'tetapi' hilang.",
      "BENAR: せまいですが、きれいです menyatakan kontras sempit tetapi bersih.",
      "SALAH: せまいで bukan bentuk sambung yang sah dari kata sifat-い.",
      "SALAH: せまから bukan bentuk sah, dan から menyatakan sebab bukan kontras."
    ]
  },
  "b16-46": {
    qa: "Pindah kendaraan memakai に: ちかてつに のりかえます.",
    oe: [
      "BENAR: に menandai kendaraan tujuan perpindahan pada のりかえます.",
      "SALAH: を dipakai saat turun kendaraan (おります), bukan saat pindah.",
      "SALAH: で menandai alat atau tempat, bukan kendaraan yang dinaiki.",
      "SALAH: が menandai subjek, bukan tujuan perpindahan kendaraan."
    ]
  },
  "b16-47": {
    qa: "Jawaban berisi langkah-langkah rute, jadi pertanyaannya どうやって いきますか.",
    oe: [
      "SALAH: どの membutuhkan kata benda sesudahnya.",
      "SALAH: どれ dipakai untuk memilih benda, bukan menanyakan cara.",
      "BENAR: どうやって menanyakan cara pergi, sesuai jawaban rute B.",
      "SALAH: どなた berarti 'siapa' (sopan), menanyakan orang."
    ]
  },
  "b16-48": {
    qa: "どれ tidak boleh langsung diikuti kata benda; untuk 'orang yang mana' wajib どの ひと.",
    oe: [
      "BUKAN KUNCI: どれですか benar karena どれ berdiri sendiri.",
      "BUKAN KUNCI: どの かばん benar karena どの langsung diikuti kata benda.",
      "BUKAN KUNCI: どの ひと benar untuk menanyakan orang.",
      "KUNCI: どれ ひと salah karena どれ tidak boleh diikuti kata benda."
    ]
  },
  "b16-49": {
    qa: "V-てから berarti 'setelah V selesai', sedangkan V-ますから berarti 'karena V'.",
    oe: [
      "SALAH: べんきょうしますから berarti 'karena belajar', bukan 'setelah belajar'.",
      "BENAR: べんきょうしてから、テレビを みます berarti setelah belajar lalu menonton TV.",
      "SALAH: べんきょうして いますから berarti 'karena sedang belajar'.",
      "SALAH: べんきょうして くださいから tidak gramatikal karena ください tidak dirangkai begitu."
    ]
  },
  "b16-50": {
    qa: "Saat dipuji, jawaban merendah yang lazim adalah いいえ、まだまだです.",
    oe: [
      "BENAR: まだまだです berarti 'masih belum seberapa', jawaban merendah yang sopan.",
      "SALAH: すごいですよ justru membenarkan pujian dan tidak merendah.",
      "SALAH: まず どうぞ berarti 'silakan dulu', dipakai untuk mempersilakan.",
      "SALAH: つぎに おねがいします berarti 'mohon berikutnya', tidak nyambung dengan pujian."
    ]
  },
  // ===== Latihan lanjutan =====
  "b16-58": {
    qa: "します termasuk Kelompok III dan berubah menjadi して untuk merangkai aksi berurutan.",
    oe: [
      "SALAH: しって adalah Bentuk-て dari しります (tahu), bukan dari します.",
      "BENAR: して adalah Bentuk-て dari します (Kelompok III).",
      "SALAH: します adalah bentuk ます non-lampau, bukan bentuk sambung.",
      "SALAH: すて bukan Bentuk-て yang sah dari します."
    ]
  },
  "b16-59": {
    qa: "Aksi sebelum kata kerja terakhir tetap Bentuk-て polos; hanya kata kerja akhir yang lampau.",
    oe: [
      "SALAH: たべました lampau, sehingga memutus rangkaian Bentuk-て.",
      "SALAH: たべって salah karena たべます termasuk Kelompok II.",
      "BENAR: たべて adalah Bentuk-て yang menyambung ke aksi berikutnya.",
      "SALAH: たべます non-lampau dan bukan Bentuk-て, jadi tidak bisa menyambung."
    ]
  },
  "b16-60": {
    qa: "Karena まいにち menyatakan kebiasaan, kata kerja terakhir memakai bentuk non-lampau いきます.",
    oe: [
      "BENAR: いきます non-lampau sopan menutup rangkaian kebiasaan まいにち.",
      "SALAH: いって membuat kalimat tanpa kata kerja penutup.",
      "SALAH: いきました lampau, tidak cocok dengan kebiasaan まいにち.",
      "SALAH: いいて salah; いきます berubah menjadi いって."
    ]
  },
  "b16-61": {
    qa: "Rangkaian V-て dapat ditutup dengan bentuk keinginan ～たいです.",
    oe: [
      "SALAH: たべて membuat kalimat menggantung tanpa penutup.",
      "SALAH: たべました lampau, padahal なつやすみ menyatakan rencana yang belum terjadi.",
      "SALAH: たべて います berarti 'sedang makan', bukan keinginan.",
      "BENAR: たべたいです menutup rangkaian dengan makna 'ingin makan sushi'."
    ]
  },
  "b16-62": {
    qa: "おします (Kelompok I: し → して) ditambah ください untuk menutup instruksi berurutan.",
    oe: [
      "SALAH: おして tanpa ください menggantung dan bukan instruksi sopan yang lengkap.",
      "BENAR: おして ください adalah instruksi sopan untuk menekan jumlah uang.",
      "SALAH: おしました lampau, bukan instruksi.",
      "SALAH: おって ください salah; bentuk itu dari おります, bukan おします."
    ]
  },
  "b16-63": {
    qa: "のりかえます adalah Kelompok II, sehingga Bentuk-て-nya のりかえて.",
    oe: [
      "SALAH: のりかえって memakai pola Kelompok I, padahal のりかえます Kelompok II.",
      "SALAH: のりかえます adalah bentuk ます yang tidak bisa menyambung aksi.",
      "BENAR: のりかえて adalah Bentuk-て dari のりかえます.",
      "SALAH: のりかえんで bukan bentuk sambung yang sah."
    ]
  },
  "b16-64": {
    qa: "Kata kerja terakhir menentukan tense; karena きのう, dipakai bentuk lampau かいました.",
    oe: [
      "BENAR: かいました lampau sopan menutup rangkaian sesuai きのう.",
      "SALAH: かって membuat kalimat menggantung tanpa penutup.",
      "SALAH: かいます non-lampau, bertentangan dengan きのう.",
      "SALAH: かいて adalah Bentuk-て dari かきます (menulis), bukan かいます (membeli)."
    ]
  },
  "b16-65": {
    qa: "あびます (Kelompok II) → あびて, lalu ditambah から menjadi あびてから.",
    oe: [
      "SALAH: あびってから salah karena memakai pola Kelompok I.",
      "SALAH: あびますから berarti 'karena mandi', bukan 'setelah mandi'.",
      "SALAH: あんでから bukan bentuk sambung yang sah dari あびます.",
      "BENAR: あびてから berarti setelah mandi shower, lalu tidur."
    ]
  },
  "b16-66": {
    qa: "でます (Kelompok II) → でて, lalu ditambah から menjadi でてから.",
    oe: [
      "SALAH: でますから berarti 'karena lulus', bukan 'setelah lulus'.",
      "BENAR: でてから berarti setelah lulus/keluar dari universitas.",
      "SALAH: でってから salah karena でます tidak berubah menjadi って.",
      "SALAH: でいてから bukan bentuk sambung yang sah."
    ]
  },
  "b16-67": {
    qa: "たべます (Kelompok II) → たべて, lalu ditambah から menjadi たべてから.",
    oe: [
      "SALAH: たべますから berarti 'karena makan', bukan 'setelah makan'.",
      "SALAH: たべってから salah karena たべます termasuk Kelompok II.",
      "BENAR: たべてから berarti setelah makan malam, lalu menonton TV.",
      "SALAH: たべて いますから berarti 'karena sedang makan'."
    ]
  },
  "b16-68": {
    qa: "きます (Kelompok III) → きて, lalu ditambah から menjadi きてから.",
    oe: [
      "BENAR: きてから berarti setelah datang ke Jepang.",
      "SALAH: きってから berasal dari きります (memotong), bukan きます (datang).",
      "SALAH: きますから berarti 'karena datang', bukan 'setelah datang'.",
      "SALAH: くてから bukan bentuk sambung yang sah dari きます."
    ]
  },
  "b16-69": {
    qa: "やめます (Kelompok II) → やめて, lalu ditambah から menjadi やめてから.",
    oe: [
      "SALAH: やめますから berarti 'karena berhenti', bukan 'setelah berhenti'.",
      "SALAH: やめってから salah karena やめます termasuk Kelompok II.",
      "SALAH: やみてから salah karena memakai pola Kelompok I.",
      "BENAR: やめてから berarti setelah berhenti dari perusahaan."
    ]
  },
  "b16-70": {
    qa: "あたらしい adalah kata sifat-い; buang い lalu tambah くて menjadi あたらしくて.",
    oe: [
      "SALAH: あたらしいで salah karena kata sifat-い tidak memakai で.",
      "SALAH: あたらしいくて salah karena い tidak dibuang.",
      "BENAR: あたらしくて benar: あたらしい → あたらし + くて.",
      "SALAH: あたらしで bukan bentuk sambung yang sah."
    ]
  },
  "b16-71": {
    qa: "ながい adalah kata sifat-い; buang い lalu tambah くて menjadi ながくて.",
    oe: [
      "SALAH: ながいで salah karena kata sifat-い tidak memakai で.",
      "BENAR: ながくて benar: ながい → なが + くて.",
      "SALAH: ながいくて salah karena い tidak dibuang.",
      "SALAH: ながで bukan bentuk sambung yang sah."
    ]
  },
  "b16-72": {
    qa: "わかい adalah kata sifat-い; buang い lalu tambah くて menjadi わかくて.",
    oe: [
      "BENAR: わかくて benar: わかい → わか + くて.",
      "SALAH: わかいで salah karena kata sifat-い tidak memakai で.",
      "SALAH: わかいくて salah karena い tidak dibuang.",
      "SALAH: わかで bukan bentuk sambung yang sah."
    ]
  },
  "b16-73": {
    qa: "かるい adalah kata sifat-い; buang い lalu tambah くて menjadi かるくて.",
    oe: [
      "SALAH: かるいで salah karena kata sifat-い tidak memakai で.",
      "SALAH: かるいくて salah karena い tidak dibuang.",
      "SALAH: かるで bukan bentuk sambung yang sah.",
      "BENAR: かるくて benar: かるい → かる + くて."
    ]
  },
  "b16-74": {
    qa: "きれい meski berakhiran い termasuk kata sifat-な, jadi bentuk sambungnya きれいで.",
    oe: [
      "SALAH: きれいくて salah karena きれい diperlakukan sebagai kata sifat-い.",
      "SALAH: きれいなで salah karena な dan で tidak dipakai bersamaan.",
      "BENAR: きれいで benar: kata sifat-な ditambah で.",
      "SALAH: きれくて salah karena membuang い dari きれい."
    ]
  },
  "b16-75": {
    qa: "ゆうめい adalah kata sifat-な, jadi disambung dengan で menjadi ゆうめいで.",
    oe: [
      "SALAH: ゆうめいくて salah karena ゆうめい diperlakukan sebagai kata sifat-い.",
      "BENAR: ゆうめいで benar: kata sifat-な ditambah で.",
      "SALAH: ゆうめいなで salah karena な tidak diperlukan sebelum で.",
      "SALAH: ゆうめくて salah karena membuang い dari ゆうめい."
    ]
  },
  "b16-76": {
    qa: "げんき adalah kata sifat-な, sehingga bentuk sambungnya げんきで.",
    oe: [
      "BENAR: げんきで benar: kata sifat-な ditambah で.",
      "SALAH: げんきくて salah karena くて hanya untuk kata sifat-い.",
      "SALAH: げんきなで salah karena な dan で tidak dipakai bersamaan.",
      "SALAH: げんきに adalah bentuk adverbia, bukan penghubung dua sifat."
    ]
  },
  "b16-77": {
    qa: "Kata benda disambung dengan で: にほんじん → にほんじんで.",
    oe: [
      "SALAH: にほんじんくて salah karena くて bukan penghubung kata benda.",
      "SALAH: にほんじんだで salah karena だ dan で dipakai bersamaan.",
      "SALAH: にほんじんに salah karena に menandai waktu/tujuan.",
      "BENAR: にほんじんで benar: kata benda ditambah で."
    ]
  },
  "b16-78": {
    qa: "Kata benda waktu seperti にちようび juga disambung dengan で.",
    oe: [
      "SALAH: にちようびくて salah karena くて bukan penghubung kata benda.",
      "SALAH: にちようびだで salah karena だ dan で dipakai bersamaan.",
      "BENAR: にちようびで benar: kata benda ditambah で.",
      "SALAH: にちようびに salah karena に menandai waktu, bukan menyambung sifat."
    ]
  },
  "b16-79": {
    qa: "Kesan berlawanan (ringan tetapi mahal) dirangkai dengan が, bukan くて.",
    oe: [
      "SALAH: くて menyambung dua sifat searah, sehingga kontrasnya hilang.",
      "BENAR: が menghubungkan dua klausa yang berlawanan: ringan tetapi mahal.",
      "SALAH: で bukan penghubung kontras antarklausa.",
      "SALAH: から menyatakan sebab, bukan pertentangan."
    ]
  },
  "b16-80": {
    qa: "Ciri bagian tubuh memakai pola N1 は N2 が Adj: ぞうは はなが ながいです.",
    oe: [
      "BENAR: が menandai bagian はな (belalai) yang dijelaskan ながい.",
      "SALAH: を menandai objek kata kerja, padahal ながい adalah kata sifat.",
      "SALAH: は akan membuat はな menjadi topik baru dan memutus pola.",
      "SALAH: で menandai alat atau tempat, bukan bagian tubuh."
    ]
  },
  "b16-81": {
    qa: "Pada pola N1 は N2 が Adj, bagian tubuh selalu ditandai が.",
    oe: [
      "SALAH: は memutus pola dan membuat みみ seolah topik baru.",
      "SALAH: を menandai objek kata kerja, bukan bagian tubuh.",
      "SALAH: に menandai waktu, tujuan, atau penerima.",
      "BENAR: が menandai bagian みみ yang dijelaskan おおきい."
    ]
  },
  "b16-82": {
    qa: "あたまが いい (pintar) mengikuti pola N1 は N2 が Adj dengan partikel が.",
    oe: [
      "SALAH: を menandai objek kata kerja, bukan bagian yang dijelaskan sifat.",
      "SALAH: で menandai alat atau tempat, tidak cocok dengan あたま.",
      "BENAR: が menandai あたま pada ungkapan あたまが いい.",
      "SALAH: に menandai waktu, tujuan, atau penerima."
    ]
  },
  "b16-83": {
    qa: "Tempat sebagai topik pada pola [tempat] は [hal] が [sifat] ditandai は.",
    oe: [
      "SALAH: を menandai objek kata kerja, bukan topik tempat.",
      "BENAR: は menandai にほん sebagai topik: にほんは やまが おおいです.",
      "SALAH: から menandai titik asal, bukan topik.",
      "SALAH: まで menandai batas akhir, bukan topik."
    ]
  },
  "b16-84": {
    qa: "Untuk menanyakan prosedur atau cara, dipakai どうやって.",
    oe: [
      "BENAR: どうやって menanyakan cara/prosedur, sesuai jawaban langkah ATM.",
      "SALAH: どれ dipakai untuk memilih benda, bukan menanyakan cara.",
      "SALAH: どの membutuhkan kata benda sesudahnya.",
      "SALAH: どちら berarti 'yang mana' (dari dua) atau 'arah mana'."
    ]
  },
  "b16-85": {
    qa: "Jawaban B berisi urutan cara pulang, jadi pertanyaannya どうやって かえりますか.",
    oe: [
      "SALAH: どの membutuhkan kata benda sesudahnya.",
      "SALAH: どれ dipakai untuk memilih benda.",
      "SALAH: どんな membutuhkan kata benda dan berarti 'seperti apa'.",
      "BENAR: どうやって menanyakan cara pulang ke rumah."
    ]
  },
  "b16-86": {
    qa: "Karena langsung diikuti kata benda じんじゃ, dipakai どの.",
    oe: [
      "SALAH: どれ berdiri sendiri dan tidak boleh diikuti kata benda.",
      "SALAH: どちら dipakai untuk memilih dari dua hal.",
      "BENAR: どの じんじゃ berarti 'kuil Shinto yang mana'.",
      "SALAH: どうやって menanyakan cara, bukan memilih kuil."
    ]
  },
  "b16-87": {
    qa: "Untuk memilih dari tiga benda tanpa mengulang kata bendanya, dipakai どれ.",
    oe: [
      "SALAH: どの membutuhkan kata benda sesudahnya.",
      "BENAR: どれ berdiri sendiri untuk memilih satu dari tiga かばん.",
      "SALAH: どちら dipakai untuk memilih dari dua hal.",
      "SALAH: どうやって menanyakan cara, bukan memilih benda."
    ]
  },
  "b16-88": {
    qa: "かいます → かって; karena きのう, kata kerja penutup harus のりました.",
    oe: [
      "KUNCI: かって + のりました benar: rangkaian Bentuk-て ditutup lampau.",
      "BUKAN KUNCI: のります non-lampau, tidak cocok dengan きのう.",
      "BUKAN KUNCI: dua kalimat ました terpisah, bukan rangkaian V-て.",
      "BUKAN KUNCI: かいて adalah Bentuk-て dari かきます (menulis), bukan かいます (membeli)."
    ]
  },
  "b16-89": {
    qa: "きれい adalah kata sifat-な, jadi bentuk きれいくて tidak boleh dipakai.",
    oe: [
      "BUKAN KUNCI: きれいで、しずかです benar karena kata sifat-な ditambah で.",
      "BUKAN KUNCI: ひろくて、あかるいです benar karena kata sifat-い dibuang い lalu ditambah くて.",
      "BUKAN KUNCI: わかくて、しんせつです benar dengan pola yang sama.",
      "KUNCI: きれいくて salah karena きれい adalah kata sifat-な, seharusnya きれいで."
    ]
  },
  "b16-90": {
    qa: "おります memakai を, sedangkan のります dan はいります memakai に.",
    oe: [
      "BUKAN KUNCI: バスに おります salah; おります menuntut partikel を.",
      "BUKAN KUNCI: でんしゃを のります salah; のります menuntut partikel に.",
      "KUNCI: バスを おります benar karena turun kendaraan memakai を.",
      "BUKAN KUNCI: だいがくを はいります salah; はいります menuntut partikel に."
    ]
  },
  "b16-91": {
    qa: "あびます (Kelompok II) → あびて, lalu ditutup kata kerja sopan のみます.",
    oe: [
      "SALAH: あびって salah karena あびます tidak memakai pola って.",
      "BENAR: あびて、コーヒーを のみます benar: Bentuk-て lalu penutup sopan.",
      "SALAH: あびます tidak menyambung, sehingga urutan aksi tidak terbentuk.",
      "SALAH: のんで di akhir menggantung dan bukan penutup sopan."
    ]
  },
  "b16-92": {
    qa: "Pola 'setelah ~' adalah V1-てから、V2: たべてから、べんきょうします.",
    oe: [
      "BENAR: たべてから、にほんごを べんきょうします sesuai pola V-てから.",
      "SALAH: たべますから berarti 'karena makan', bukan 'setelah makan'.",
      "SALAH: たべってから salah karena たべます termasuk Kelompok II.",
      "SALAH: たべて いますから berarti 'karena sedang makan'."
    ]
  },
  "b16-93": {
    qa: "しんせつ (KS-な) disambung で, lalu sifat kedua memakai あたまが いいです.",
    oe: [
      "SALAH: しんせつくて salah karena くて hanya untuk kata sifat-い.",
      "SALAH: しんせつなで salah karena な dan で tidak dipakai bersamaan.",
      "SALAH: ですが menyatakan kontras, padahal ramah dan pintar sama-sama positif.",
      "BENAR: しんせつで、あたまが いいです benar untuk dua sifat searah."
    ]
  },
  "b16-94": {
    qa: "'Bagaimana caranya' adalah どうやって, dan じんじゃ berarti kuil Shinto.",
    oe: [
      "SALAH: どの membutuhkan kata benda dan menanyakan pilihan, bukan cara.",
      "SALAH: どれ tidak boleh langsung diikuti kata benda seperti じんじゃ.",
      "BENAR: どうやって じんじゃへ いきますか menanyakan cara pergi ke kuil.",
      "SALAH: どうして berarti 'mengapa', menanyakan alasan."
    ]
  },
  "b16-95": {
    qa: "あたらしくて = baru dan..., lalu サービスが いいです = pelayanannya bagus.",
    oe: [
      "SALAH: あたらしくて bukan 'tetapi', dan いい tidak berarti buruk.",
      "BENAR: hotel ini baru dan pelayanannya bagus.",
      "SALAH: あたらしい berarti baru, bukan tua; kalimat juga tidak menyebut mahal.",
      "SALAH: tidak ada ひろい (luas) atau たべもの (makanan) dalam kalimat."
    ]
  },
  "b16-96": {
    qa: "しごとを やめてから = setelah berhenti kerja, lalu くにへ かえりました = pulang ke negara asal.",
    oe: [
      "BENAR: setelah berhenti bekerja, saya pulang ke negara asal.",
      "SALAH: urutannya terbalik, dan kalimat tidak menyebut はじめる (memulai).",
      "SALAH: てから bukan 'karena', dan kalimatnya afirmatif tanpa penyangkalan.",
      "SALAH: tidak ada pola ながら (sambil) dalam kalimat."
    ]
  },
  "b16-97": {
    qa: "あに = kakak laki-laki; せが たかくて = badan tinggi dan..., めが おおきいです = mata besar.",
    oe: [
      "SALAH: あに adalah kakak laki-laki, dan kalimat tidak menyebut かみ atau みみ.",
      "SALAH: あに bukan adik, dan tidak ada kata wajah tampan (かお) dalam kalimat.",
      "SALAH: tidak ada みじかい (pendek) atau あし (kaki) dalam kalimat.",
      "BENAR: kakak laki-laki saya badannya tinggi dan matanya besar."
    ]
  },
  "b16-98": {
    qa: "Urutan kalimat: bangun jam 6 → joging → setelah sarapan → naik kereta bawah tanah ke kampus.",
    oe: [
      "SALAH: sarapan diletakkan paling awal, padahal disebut setelah ジョギングを しました.",
      "SALAH: naik kereta diletakkan sebelum sarapan dan joging, urutannya kacau.",
      "BENAR: bangun jam 6, joging, sarapan, lalu naik kereta bawah tanah ke kampus.",
      "SALAH: bangun jam 6 diletakkan paling akhir, dan tidak ada 'pulang dari kampus'."
    ]
  },
  "b16-99": {
    qa: "Di bank, petugas menanyakan tujuan nasabah dengan おひきだしですか (mau menarik uang?).",
    oe: [
      "SALAH: おつり berarti 'uang kembalian', tidak ditanyakan sebelum transaksi.",
      "BENAR: おひきだしですか berarti 'apakah Anda mau menarik uang?', khas di depan ATM.",
      "SALAH: おでかけですか berarti 'apakah mau keluar/pergi?'.",
      "SALAH: ごちゅうもんですか berarti 'apakah sudah memesan?', dipakai di restoran."
    ]
  },
  "b16-100": {
    qa: "Dua sifat searah sebelum kata benda disambung くて: わかい → わかくて、せが たかい ひと.",
    oe: [
      "SALAH: わかい せが たかい salah karena わかい langsung diikuti frasa せが... tanpa sambungan.",
      "SALAH: わかいで salah karena kata sifat-い tidak disambung dengan で.",
      "SALAH: ですが menyatakan kontras, padahal muda dan tinggi sama-sama searah.",
      "BENAR: わかくて、せが たかい ひと benar untuk menggabungkan dua sifat searah."
    ]
  },

  // ===== Kosakata Bab 16 (17 soal) =====
  "b16-05": {
    qa: "りゅうがくせい berarti mahasiswa asing atau pelajar pertukaran.",
    oe: [
      "SALAH: 'guru universitas' adalah だいがくの せんせい, bukan りゅうがくせい.",
      "SALAH: 'karyawan perusahaan' adalah かいしゃいん, bukan りゅうがくせい.",
      "SALAH: 'peneliti' adalah けんきゅうしゃ, bukan りゅうがくせい.",
      "BENAR: りゅうがくせい berarti mahasiswa asing / pelajar pertukaran."
    ]
  },
  "b16-06": {
    qa: "かいしゃを やめます berarti berhenti atau keluar dari perusahaan.",
    oe: [
      "SALAH: 'masuk perusahaan' adalah かいしゃに はいります, bukan やめます.",
      "BENAR: やめます berarti berhenti atau keluar dari perusahaan.",
      "SALAH: やめます tidak berarti membangun perusahaan.",
      "SALAH: 'meninjau perusahaan' memakai けんがくします, bukan やめます."
    ]
  },
  "b16-07": {
    qa: "わかい berarti muda.",
    oe: [
      "SALAH: 'tinggi' adalah たかい, bukan わかい.",
      "SALAH: 'panjang' adalah ながい, bukan わかい.",
      "BENAR: わかい berarti muda.",
      "SALAH: 'ramah' adalah しんせつ, bukan わかい."
    ]
  },
  "b16-08": {
    qa: "あかるい berarti terang (cahaya/ruang) atau ceria (sifat).",
    oe: [
      "BENAR: あかるい berarti terang atau ceria.",
      "SALAH: 'gelap' adalah くらい (lawan kata あかるい).",
      "SALAH: 'pendek' adalah みじかい, bukan あかるい.",
      "SALAH: 'tenang' adalah しずか, bukan あかるい."
    ]
  },
  "b16-09": {
    qa: "せが たかい adalah ungkapan untuk postur tubuh yang tinggi.",
    oe: [
      "SALAH: 'harganya mahal' cukup memakai たかい tanpa せが.",
      "BENAR: せが たかい berarti badannya tinggi.",
      "SALAH: 'rambutnya panjang' adalah かみが ながい, bukan せが たかい.",
      "SALAH: 'pintar' adalah あたまが いい, bukan せが たかい."
    ]
  },
  "b16-10": {
    qa: "あたまが いい secara harfiah 'kepalanya bagus', berarti pintar / cerdas.",
    oe: [
      "SALAH: rambut memakai かみ, bukan あたま (kepala).",
      "SALAH: wajah memakai かお, bukan あたま.",
      "SALAH: tubuh sehat memakai からだ / げんき, bukan あたまが いい.",
      "BENAR: あたまが いい berarti pintar atau cerdas."
    ]
  },
  "b16-11": {
    qa: "かみ pada ciri tubuh (かみが ながいです) berarti rambut.",
    oe: [
      "BENAR: かみ (髪[かみ]) dalam ciri tubuh berarti rambut.",
      "SALAH: 'telinga' adalah みみ, bukan かみ.",
      "SALAH: 'gigi' adalah は, bukan かみ.",
      "SALAH: 'perut' adalah おなか, bukan かみ."
    ]
  },
  "b16-12": {
    qa: "あんしょうばんごう berarti nomor PIN (kode rahasia).",
    oe: [
      "SALAH: 'nomor telepon' adalah でんわばんごう, bukan あんしょうばんごう.",
      "SALAH: 'kartu ATM' adalah キャッシュカード, bukan あんしょうばんごう.",
      "BENAR: あんしょうばんごう berarti nomor PIN.",
      "SALAH: 'jumlah uang' adalah きんがく, bukan あんしょうばんごう."
    ]
  },
  "b16-13": {
    qa: "きんがく berarti jumlah uang atau nominal transaksi.",
    oe: [
      "SALAH: 'konfirmasi' adalah かくにん, bukan きんがく.",
      "BENAR: きんがく berarti jumlah uang / nominal.",
      "SALAH: 'uang kembalian' adalah おつり, bukan きんがく.",
      "SALAH: penarikan tunai memakai ひきだし / おろします, bukan きんがく."
    ]
  },
  "b16-14": {
    qa: "じんじゃ berarti kuil Shinto.",
    oe: [
      "SALAH: 'kuil Buddha' adalah おてら, bukan じんじゃ.",
      "SALAH: 'taman kota' adalah こうえん, bukan じんじゃ.",
      "SALAH: 'festival salju' adalah ゆきまつり, bukan じんじゃ.",
      "BENAR: じんじゃ (神社[じんじゃ]) berarti kuil Shinto."
    ]
  },
  "b16-51": {
    qa: "くらい berarti gelap (lawan kata あかるい).",
    oe: [
      "SALAH: 'terang' adalah あかるい, bukan くらい.",
      "SALAH: 'luas' adalah ひろい, bukan くらい.",
      "BENAR: くらい berarti gelap.",
      "SALAH: 'pendek' adalah みじかい, bukan くらい."
    ]
  },
  "b16-52": {
    qa: "みじかい berarti pendek (lawan kata ながい).",
    oe: [
      "BENAR: みじかい berarti pendek.",
      "SALAH: 'panjang' adalah ながい, bukan みじかい.",
      "SALAH: 'muda' adalah わかい, bukan みじかい.",
      "SALAH: 'tinggi' adalah たかい, bukan みじかい."
    ]
  },
  "b16-53": {
    qa: "けんがくします berarti berkunjung ke suatu tempat untuk meninjau atau belajar.",
    oe: [
      "SALAH: 'lulus' adalah そつぎょうします, bukan けんがくします.",
      "SALAH: 'berhenti' adalah やめます, bukan けんがくします.",
      "SALAH: 'mengajar' adalah おしえます, bukan けんがくします.",
      "BENAR: けんがくします berarti berkunjung untuk meninjau / belajar."
    ]
  },
  "b16-54": {
    qa: "からだ berarti tubuh atau badan.",
    oe: [
      "SALAH: 'wajah' adalah かお, bukan からだ.",
      "BENAR: からだ berarti tubuh atau badan.",
      "SALAH: 'kepala' adalah あたま, bukan からだ.",
      "SALAH: 'kaki' adalah あし, bukan からだ."
    ]
  },
  "b16-55": {
    qa: "おてら berarti kuil Buddha.",
    oe: [
      "SALAH: 'kuil Shinto' adalah じんじゃ, bukan おてら.",
      "SALAH: 'istana' bukan arti dari おてら.",
      "BENAR: おてら (お寺[てら]) berarti kuil Buddha.",
      "SALAH: 'taman kota' adalah こうえん, bukan おてら."
    ]
  },
  "b16-56": {
    qa: "かくにんします berarti mengonfirmasi atau mengecek ulang.",
    oe: [
      "BENAR: かくにんします berarti mengonfirmasi / mengecek ulang.",
      "SALAH: 'memasukkan kartu' memakai いれます, bukan かくにんします.",
      "SALAH: 'mengambil uang' memakai だします, bukan かくにんします.",
      "SALAH: 'menekan' memakai おします, bukan かくにんします."
    ]
  },
  "b16-57": {
    qa: "まず berarti 'pertama-tama' saat mengurutkan langkah.",
    oe: [
      "SALAH: 'berikutnya' adalah つぎに, bukan まず.",
      "SALAH: 'terakhir' adalah さいごに, bukan まず.",
      "SALAH: 'sebentar' adalah ちょっと / しばらく, bukan まず.",
      "BENAR: まず berarti 'pertama-tama'."
    ]
  }
};

const FURIGANA_PAIR_RE = /([0-9０-９,]*[\u4e00-\u9faf々ヶ]+)\[([\u3040-\u309f\u30a0-\u30ffー]+)\]/g;
function findBareKanji(str) {
  const stripped = String(str || "").replace(FURIGANA_PAIR_RE, "");
  return stripped.match(/[\u4e00-\u9faf々ヶ]+/g);
}

const data = JSON.parse(readFileSync(file, "utf8"));
const errors = [];
let updated = 0;

for (const [key, val] of Object.entries(DATA)) {
  if (!/^b16-\d+$/.test(key)) { errors.push(`${key}: id bukan bab 16`); continue; }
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

const targetIds = data
  .filter((q) => !String(q.badge || "").includes("Kosakata"))
  .map((q) => q.id);
const missing = targetIds.filter((id) => !DATA[id]);
if (missing.length) errors.push(`soal non-kosakata belum tercakup: ${missing.join(", ")}`);

if (errors.length) {
  console.error(`GAGAL: ${errors.length} masalah:`);
  errors.slice(0, 60).forEach((e) => console.error(`  - ${e}`));
  process.exitCode = 1;
} else {
  writeFileSync(file, JSON.stringify(data, null, 2) + "\n", "utf8");
  console.log(`OK: ${updated} soal dilengkapi quickAnswer + 4 optionExplains.`);
}
