import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const dataDir = join(root, "web", "data", "bank");
const jsonPath = join(dataDir, "bab-25.json");

const DATA = {
  "b25-11": {
    qa: "「いろいろ おせわに なりました」 adalah salam perpisahan untuk berterima kasih atas segala bantuan selama ini.",
    oe: [
      "SALAH: 'Semoga kita segera bertemu lagi besok' adalah また あした, bukan ungkapan terima kasih perpisahan.",
      "BENAR: 「いろいろ おせわに なりました」 berarti terima kasih banyak atas segala bantuan Anda selama ini.",
      "SALAH: 'Maaf saya sudah merepotkan' adalah もうしわけありません, bukan おせわに なりました yang justru berterima kasih.",
      "SALAH: 'Mari kita minum bersama malam ini' adalah こんや のみましょう, bukan ungkapan perpisahan ini."
    ]
  },
  "b25-12": {
    qa: "「どうぞ おげんきで」 berarti semoga sehat selalu, diucapkan saat berpisah lama.",
    oe: [
      "SALAH: 'Selamat makan' adalah いただきます atau どうぞ めしあがって, bukan おげんきで.",
      "SALAH: 'Tolong tunggu sebentar' adalah ちょっと まって ください, bukan doa perpisahan.",
      "BENAR: 「どうぞ おげんきで」 berarti semoga Anda sehat selalu saat berpisah jauh.",
      "SALAH: 'Sampai jumpa nanti malam' bukan makna おげんきで yang berisi doa kesehatan."
    ]
  },
  "b25-14": {
    qa: "～たら dibentuk dari bentuk lampau biasa (V-た) + ら, sehingga あります menjadi あったら.",
    oe: [
      "BENAR: あります → bentuk lampau あった + ら = あったら, berarti 'kalau ada'.",
      "SALAH: あるたら salah karena ある adalah bentuk kamus, bukan bentuk lampau; harus あった.",
      "SALAH: ありたら salah karena ます diganti たら tidak menghasilkan bentuk lampau.",
      "SALAH: あっても memakai ～ても yang berarti 'walaupun ada', bukan pengandaian 'kalau ada'."
    ]
  },
  "b25-15": {
    qa: "つきます termasuk Kelompok I berakhiran -きます, bentuk lampaunya ついた, sehingga ついたら.",
    oe: [
      "SALAH: つくたら salah karena memakai bentuk kamus つく, bukan bentuk lampau ついた.",
      "BENAR: つきます → ついた + ら = ついたら, berarti 'begitu atau setelah tiba'.",
      "SALAH: つきたら salah karena Kelompok I tidak memakai き + たら; bentuk lampaunya ついた.",
      "SALAH: ついても berarti 'walaupun tiba', bukan urutan 'setelah tiba'."
    ]
  },
  "b25-16": {
    qa: "きます Kelompok III: bentuk-ない こない, lampau negatif こなかった, ditambah ら menjadi こなかったら.",
    oe: [
      "SALAH: きなかったら salah karena bentuk-ない dari きます adalah こない, bukan きない.",
      "SALAH: こないたら salah karena ない harus diubah ke bentuk lampau なかった lebih dulu.",
      "BENAR: こなかったら = kalau teman tidak datang; berasal dari こない → こなかった + ら.",
      "SALAH: きませんたら salah karena bentuk ません tidak bisa langsung ditambah たら."
    ]
  },
  "b25-17": {
    qa: "Kata sifat いい bentuk lampaunya よかった, sehingga bentuk ～たら wajib よかったら.",
    oe: [
      "SALAH: いかったら salah karena いい tidak berubah menjadi いかった; bentuk lampaunya よかった.",
      "SALAH: いいだったら salah karena mencampur いい dengan だった yang khusus kata benda dan KS-な.",
      "SALAH: いいったら salah karena bentuk lampau いい bukan いいった.",
      "BENAR: いい → よかった + ら = よかったら, berarti 'kalau cuacanya bagus'."
    ]
  },
  "b25-18": {
    qa: "KS-い mengganti い akhir dengan かった lalu ditambah ら: やすい → やすかったら.",
    oe: [
      "BENAR: やすい → やすかった + ら = やすかったら, berarti 'kalau harganya murah'.",
      "SALAH: やすいだったら salah karena だった hanya untuk kata benda dan KS-な.",
      "SALAH: やすくたら salah karena bentuk lampau KS-い adalah やすかった, bukan やすくた.",
      "SALAH: やすくても berarti 'walaupun murah', bukan pengandaian 'kalau murah'."
    ]
  },
  "b25-19": {
    qa: "KS-な dan kata benda memakai bentuk lampau biasa だった + ら: ひま → ひまだったら.",
    oe: [
      "SALAH: ひまなたら salah karena KS-な tidak memakai な sebelum たら.",
      "BENAR: ひま → ひまだった + ら = ひまだったら, berarti 'kalau senggang'.",
      "SALAH: ひまかったら salah karena かった hanya untuk KS-い, bukan KS-な.",
      "SALAH: ひまでも berarti 'walaupun senggang', bukan pengandaian 'kalau senggang'."
    ]
  },
  "b25-20": {
    qa: "Kata benda memakai bentuk lampau biasa だった + ら: あめ → あめだったら.",
    oe: [
      "SALAH: あめのたら salah karena kata benda tidak memakai の sebelum たら.",
      "SALAH: あめかったら salah karena かった khusus KS-い, bukan kata benda.",
      "BENAR: あめ → あめだった + ら = あめだったら, berarti 'kalau besok hujan'.",
      "SALAH: あめでも berarti 'walaupun hujan', bukan pengandaian 'kalau hujan'."
    ]
  },
  "b25-21": {
    qa: "Negatif kata benda やすみじゃない → lampau やすみじゃなかった + ら = やすみじゃなかったら.",
    oe: [
      "SALAH: ないたら salah karena ない harus diubah ke なかった lebih dulu.",
      "SALAH: ありなかったら salah karena mencampur あり dan なかった; bentuk negatifnya じゃなかった.",
      "SALAH: なかった hanya bentuk lampau negatif tanpa ら, sehingga klausa belum lengkap.",
      "BENAR: やすみじゃなかったら = kalau besok bukan hari libur."
    ]
  },
  "b25-22": {
    qa: "～ても untuk kata kerja memakai bentuk-て + も: ふります → ふって → ふっても.",
    oe: [
      "BENAR: ふります → ふって + も = ふっても, berarti 'walaupun hujan turun'.",
      "SALAH: ふったら berarti 'kalau hujan turun', bukan kontras 'walaupun'.",
      "SALAH: ふるても salah karena bentuk kamus ふる tidak dipakai sebelum ても.",
      "SALAH: ふりても salah karena ます diganti ても bukan cara membentuk bentuk-て."
    ]
  },
  "b25-23": {
    qa: "かんがえます Kelompok II: bentuk-て かんがえて + も = かんがえても.",
    oe: [
      "SALAH: かんがえたら berarti 'kalau berpikir', bukan 'seberapa pun berpikir'.",
      "BENAR: かんがえて + も = かんがえても, berpasangan dengan いくら.",
      "SALAH: かんがえるても salah karena bentuk kamus tidak dipakai sebelum ても.",
      "SALAH: かんがえでも salah karena Kelompok II memakai て, bukan で."
    ]
  },
  "b25-24": {
    qa: "～ても negatif kata kerja: bentuk-ない いかない → ganti い dengan くても → いかなくても.",
    oe: [
      "SALAH: いかないても salah karena ない tidak langsung ditambah ても.",
      "SALAH: いかなかったら berarti 'kalau tidak pergi', bukan 'walaupun tidak pergi'.",
      "BENAR: いかない → いかなくても, berarti 'walaupun tidak pergi, tidak apa-apa'.",
      "SALAH: いきなくても salah karena bentuk-ない dari いきます adalah いかない, bukan いきない."
    ]
  },
  "b25-25": {
    qa: "KS-い membentuk ～ても dengan mengganti い dengan くても: やすい → やすくても.",
    oe: [
      "SALAH: やすいでも salah karena でも dipakai KS-な dan kata benda.",
      "SALAH: やすかったら berarti 'kalau murah', bukan 'semurah apa pun'.",
      "SALAH: やすいとても salah karena とても bukan bagian konjugasi.",
      "BENAR: やすい → やすくても, berpasangan dengan いくら."
    ]
  },
  "b25-26": {
    qa: "Kata sifat いい berakar よ-, sehingga ～ても menjadi よくても.",
    oe: [
      "BENAR: いい → よくて + も = よくても, berarti 'walaupun pintar'.",
      "SALAH: いくても salah karena akar いい adalah よ-, bukan い-.",
      "SALAH: いいても salah karena いい tidak memakai bentuk いいて.",
      "SALAH: よかったら berarti 'kalau bagus', bukan kontras 'walaupun'."
    ]
  },
  "b25-27": {
    qa: "KS-な membentuk kontras dengan menambahkan でも langsung: ふべん → ふべんでも.",
    oe: [
      "SALAH: ふべんくても salah karena くても khusus KS-い.",
      "BENAR: ふべん + でも = ふべんでも, berarti 'walaupun tidak praktis'.",
      "SALAH: ふべんなても salah karena KS-な tidak memakai な sebelum でも.",
      "SALAH: ふべんだったら berarti 'kalau tidak praktis', bukan 'walaupun'."
    ]
  },
  "b25-28": {
    qa: "Kata benda membentuk kontras dengan でも: こども → こどもでも.",
    oe: [
      "SALAH: こどものも salah karena の tidak dipakai untuk membentuk kontras.",
      "SALAH: こどもくても salah karena くても khusus KS-い.",
      "BENAR: こども + でも = こどもでも, berarti 'walaupun anak-anak'.",
      "SALAH: こどもだったら berarti 'kalau anak-anak', bukan 'walaupun'."
    ]
  },
  "b25-29": {
    qa: "もし berpasangan dengan ～たら untuk menegaskan pengandaian.",
    oe: [
      "SALAH: いくら berpasangan dengan ～ても, bukan ～たら.",
      "SALAH: とても berarti 'sangat', tidak menandai pengandaian.",
      "SALAH: かならず berarti 'pasti', bukan penanda pengandaian.",
      "BENAR: もし dengan あったら membentuk 'seandainya ada kesempatan'."
    ]
  },
  "b25-30": {
    qa: "いくら berpasangan dengan ～ても untuk menegaskan 'seberapa pun'.",
    oe: [
      "BENAR: いくら dengan たかくても berarti 'seberapa pun mahalnya'.",
      "SALAH: もし berpasangan dengan ～たら, bukan ～ても.",
      "SALAH: だれか berarti 'seseorang', tidak menandai kontras.",
      "SALAH: もうすぐ berarti 'sebentar lagi', tidak berpasangan dengan ～ても."
    ]
  },
  "b25-31": {
    qa: "おわります Kelompok I, bentuk lampaunya おわった, sehingga おわったら.",
    oe: [
      "SALAH: おわるたら salah karena memakai bentuk kamus, bukan おわった.",
      "BENAR: おわった + ら = おわったら, berarti 'setelah pekerjaan selesai'.",
      "SALAH: おわりたら salah karena Kelompok I tidak memakai り + たら.",
      "SALAH: おわっても berarti 'walaupun selesai', bukan urutan 'setelah'."
    ]
  },
  "b25-32": {
    qa: "あります bentuk negatifnya ない, dan bentuk ～ても nya なくても.",
    oe: [
      "SALAH: なかったら berarti 'kalau tidak ada', bukan 'walaupun tidak ada'.",
      "SALAH: ないても salah karena ない tidak langsung ditambah ても.",
      "BENAR: ない → なくても, berarti 'walaupun tidak ada uang'.",
      "SALAH: ありなくても salah karena bentuk negatif あります adalah ない, bukan ありない."
    ]
  },
  "b25-33": {
    qa: "なかったら berarti 'kalau tidak ada', dan タクシーで いって ください berarti 'silakan pergi naik taksi'.",
    oe: [
      "SALAH: なかったら bukan 'walaupun', dan opsi ini tidak menyebut naik taksi.",
      "SALAH: なかったら adalah bentuk negatif ('tidak ada'), bukan 'karena ada waktu'.",
      "SALAH: Tidak ada makna 'sebelum waktunya habis' maupun larangan naik taksi.",
      "BENAR: Kalau tidak ada waktu, silakan pergi naik taksi."
    ]
  },
  "b25-34": {
    qa: "～なくても menyatakan kontradiksi 'walaupun tidak', bukan sebab-akibat.",
    oe: [
      "BENAR: おかねが なくても berarti 'walaupun tidak punya uang'.",
      "SALAH: 'Karena tidak punya uang' akan memakai から, bukan なくても.",
      "SALAH: 'Kalau tidak punya uang' akan memakai なかったら.",
      "SALAH: なくても tidak berarti 'saat masih punya uang'."
    ]
  },
  "b25-35": {
    qa: "なったら berarti 'kalau atau setelah menjadi', dan いなかへ かえりたいです berarti ingin pulang ke kampung.",
    oe: [
      "SALAH: なったら tidak berarti 'meskipun', dan kalimat tidak menyebut tetap bekerja.",
      "BENAR: Setelah berumur 60 tahun, ingin pulang ke kampung halaman.",
      "SALAH: なったら bukan 'sebelum', dan arahnya pulang ke desa, bukan dari desa.",
      "SALAH: Subjeknya saya, bukan keluarga yang pindah ke kota."
    ]
  },
  "b25-36": {
    qa: "いくら いそがしくても berarti 'sesibuk apa pun', dan かならず たべます berarti 'pasti makan'.",
    oe: [
      "SALAH: Kalimat justru menyatakan tetap sarapan, bukan tidak sempat.",
      "SALAH: Tidak ada makna 'setelah pekerjaan selesai' dalam kalimat.",
      "BENAR: Sesibuk apa pun, saya pasti makan sarapan pagi.",
      "SALAH: いくら いそがしくても bukan 'ketika tidak sibuk'."
    ]
  },
  "b25-37": {
    qa: "Pengandaian 'kalau sudah jam 10' memakai なったら, bukan なると atau なるたら.",
    oe: [
      "SALAH: なるたら salah karena memakai bentuk kamus なる, bukan なった.",
      "SALAH: なっても berarti 'walaupun sudah jam 10', bukan syarat.",
      "SALAH: なると tidak dipakai sebelum ajakan ～ましょう.",
      "BENAR: 10じに なったら、かえりましょう = kalau sudah jam 10, mari pulang."
    ]
  },
  "b25-38": {
    qa: "Kata benda にちようび + でも = にちようびでも, berarti walaupun hari Minggu.",
    oe: [
      "BENAR: にちようびでも berarti 'walaupun hari Minggu, saya bekerja'.",
      "SALAH: にちようびくても salah karena くても khusus KS-い.",
      "SALAH: にちようびだったら berarti 'kalau hari Minggu', bukan 'walaupun'.",
      "SALAH: にちようびても salah karena kata benda memerlukan でも."
    ]
  },
  "b25-39": {
    qa: "おいしくない → おいしくなくて + も = おいしくなくても.",
    oe: [
      "SALAH: おいしくないても salah karena ない tidak langsung ditambah ても.",
      "BENAR: おいしくなくても = walaupun tidak enak, tetap diminum karena obat.",
      "SALAH: おいしくなかったら berarti 'kalau tidak enak', bukan 'walaupun'.",
      "SALAH: おいしくても berarti 'walaupun enak', kebalikan dari makna."
    ]
  },
  "b25-40": {
    qa: "いくら たかくても berarti 'semahal apa pun', dan いつも おきゃくさんが おおい berarti 'selalu banyak tamu'.",
    oe: [
      "SALAH: Kalimat menyatakan restoran ramai, bukan sepi.",
      "SALAH: Tidak ada syarat 'kalau murah'; kontrasnya justru harga mahal.",
      "BENAR: Semahal apa pun selalu ramai karena masakannya sangat enak.",
      "SALAH: Tidak ada keterangan diskon dalam kalimat."
    ]
  },
  "b25-41": {
    qa: "わかります → わからなかったら; karena diikuti permintaan, pakai ～たら bukan ～と.",
    oe: [
      "SALAH: わかりなかったら salah karena bentuk-ない dari わかります adalah わからない.",
      "SALAH: わからなくても berarti 'walaupun tidak mengerti', bukan syarat.",
      "SALAH: わからないと tidak boleh diikuti permintaan きいて ください.",
      "BENAR: わからなかったら、せんせいに きいて ください = kalau tidak mengerti, tanyakan ke guru."
    ]
  },
  "b25-42": {
    qa: "としを とったら berarti 'nanti setelah bertambah tua', dan すみたいと かんがえています berarti 'berpikir ingin tinggal'.",
    oe: [
      "BENAR: Ingin tinggal santai di desa setelah bertambah tua nanti.",
      "SALAH: Kalimat justru menyatakan ingin tinggal di desa, bukan menolak.",
      "SALAH: Tidak ada penyesalan maupun keterangan pindah saat muda.",
      "SALAH: Tidak ada hubungan antara tinggal di desa dan umur panjang."
    ]
  },
  "b25-43": {
    qa: "Kalimat keinginan ～たいです harus memakai ～たら, bukan ～と.",
    oe: [
      "BUKAN KUNCI: あると tidak boleh diikuti keinginan のみたいです.",
      "KUNCI: あったら、のみたいです benar karena keinginan boleh mengikuti ～たら.",
      "BUKAN KUNCI: あるたら salah konjugasi; seharusnya あったら.",
      "BUKAN KUNCI: あっても berarti 'walaupun ada waktu', tidak logis untuk keinginan ini."
    ]
  },
  "b25-44": {
    qa: "KS-い harus membuang い akhir sebelum くても: いそがしい → いそがしくても.",
    oe: [
      "BUKAN KUNCI: よかったら benar karena いい → よかった + ら.",
      "BUKAN KUNCI: しずかでも benar karena KS-な しずか + でも.",
      "KUNCI: いそがしいくても salah karena い akhir tidak dibuang; seharusnya いそがしくても.",
      "BUKAN KUNCI: かえっても benar karena かえります → かえって + も."
    ]
  },
  "b25-45": {
    qa: "Syarat 'kalau ada kue' memakai あったら dari あります.",
    oe: [
      "SALAH: あっても berarti 'walaupun ada', bukan syarat pengandaian.",
      "SALAH: なかったら berarti 'kalau tidak ada', kebalikan dari makna.",
      "SALAH: あるたら salah karena memakai bentuk kamus, bukan あった.",
      "BENAR: あったら = kalau ada kue yang enak, saya makan sedikit."
    ]
  },
  "b25-46": {
    qa: "Urutan masa depan 'setelah pergi ke Osaka' memakai いったら.",
    oe: [
      "BENAR: いったら = setelah nanti pergi ke Osaka, tolong hubungi lagi.",
      "SALAH: いっても berarti 'walaupun pergi', bukan urutan masa depan.",
      "SALAH: いくたら salah karena memakai bentuk kamus, bukan いった.",
      "SALAH: いかなかったら berarti 'kalau tidak pergi', kebalikan makna."
    ]
  },
  "b25-47": {
    qa: "いくら berpasangan dengan ～ても: しらべます → しらべて + も = しらべても.",
    oe: [
      "SALAH: しらべたら berarti 'kalau mencari', bukan 'seberapa pun dicari'.",
      "BENAR: しらべても = seberapa pun dicari di kamus, semua kanji tetap tidak mengerti.",
      "SALAH: しらべるても salah karena bentuk kamus tidak dipakai sebelum ても.",
      "SALAH: しらべなくても berarti 'walaupun tidak mencari', bukan 'seberapa pun dicari'."
    ]
  },
  "b25-48": {
    qa: "～たら menyatakan syarat, sedangkan ～ても menyatakan hasil yang berlawanan dengan harapan.",
    oe: [
      "SALAH: Keduanya bukan pembeda masa lalu dan masa depan.",
      "SALAH: Hanya kalimat kedua yang berarti 'walaupun menekan sakelar'.",
      "BENAR: Pertama 'kalau ditekan bekerja', kedua 'walaupun ditekan tetap tidak bekerja'.",
      "SALAH: おしたら sah dipakai untuk mesin, jadi pernyataan ini keliru."
    ]
  },
  "b25-49": {
    qa: "たります Kelompok II → たりない → たりなかった + ら = たりなかったら.",
    oe: [
      "SALAH: たらなかったら salah karena bentuk-ない dari たります adalah たりない.",
      "SALAH: たりなくても berarti 'walaupun tidak cukup', bukan syarat.",
      "SALAH: たりたら salah karena memakai ます + たら, bukan bentuk lampau たりなかった.",
      "BENAR: たりなかったら = kalau tidak cukup, saya akan bilang lagi."
    ]
  },
  "b25-50": {
    qa: "Syarat 'kalau ada kesempatan' memakai あったら.",
    oe: [
      "BENAR: チャンスが あったら、ぜひ いきたいです = kalau ada kesempatan, tentu ingin pergi.",
      "SALAH: あっても berarti 'walaupun ada', bukan syarat pengandaian.",
      "SALAH: あると tidak dipakai sebelum keinginan いきたいです.",
      "SALAH: なかったら berarti 'kalau tidak ada', kebalikan dari makna."
    ]
  },
  "b25-51": {
    qa: "いい → negatif よくない → lampau よくなかった + ら = よくなかったら.",
    oe: [
      "SALAH: いくなかったら salah karena negatif いい adalah よくない, bukan いくない.",
      "BENAR: よくなかったら = kalau cuacanya tidak bagus.",
      "SALAH: よくないたら salah karena ない harus diubah ke なかった lebih dulu.",
      "SALAH: いいじゃなかったら salah karena negatif いい bukan いいじゃない."
    ]
  },
  "b25-52": {
    qa: "かえります Kelompok I, bentuk lampaunya かえった, sehingga かえったら.",
    oe: [
      "SALAH: かえるたら salah karena memakai bentuk kamus, bukan かえった.",
      "SALAH: かえりたら salah karena Kelompok I tidak memakai り + たら.",
      "BENAR: かえったら = setelah pulang ke rumah, langsung cuci tangan.",
      "SALAH: かえっても berarti 'walaupun pulang', bukan urutan 'setelah'."
    ]
  },
  "b25-53": {
    qa: "たべます Kelompok II, bentuk lampaunya たべた, sehingga たべたら.",
    oe: [
      "SALAH: たべるたら salah karena memakai bentuk kamus, bukan たべた.",
      "SALAH: たべても berarti 'walaupun makan', bukan 'setelah makan'.",
      "SALAH: たべった salah karena Kelompok II tidak memakai った; bentuk lampaunya たべた.",
      "BENAR: たべたら = setelah makan siang, langsung berangkat."
    ]
  },
  "b25-54": {
    qa: "のみます Kelompok I berakhiran -み, bentuk lampaunya のんだ, sehingga のんだら.",
    oe: [
      "BENAR: のんだら = kalau atau setelah minum obat ini, langsung sembuh.",
      "SALAH: のむたら salah karena memakai bentuk kamus, bukan のんだ.",
      "SALAH: のみたら salah karena Kelompok I tidak memakai み + たら.",
      "SALAH: のんでも berarti 'walaupun minum', bukan syarat."
    ]
  },
  "b25-55": {
    qa: "かんがえます Kelompok II, bentuk lampaunya かんがえた, sehingga かんがえたら.",
    oe: [
      "SALAH: かんがえるたら salah karena memakai bentuk kamus, bukan かんがえた.",
      "BENAR: かんがえたら = kalau berpikir baik-baik, pasti tahu jawabannya.",
      "SALAH: かんがえても berarti 'walaupun berpikir', bukan syarat.",
      "SALAH: かんがえった salah karena Kelompok II tidak memakai った."
    ]
  },
  "b25-56": {
    qa: "きます Kelompok III, bentuk lampaunya きた, sehingga きたら.",
    oe: [
      "SALAH: くるたら salah karena memakai bentuk kamus, bukan きた.",
      "SALAH: こたら salah karena bentuk lampau きます adalah きた, bukan こた.",
      "BENAR: きたら = kalau datang ke Jepang, silakan mampir ke rumah saya.",
      "SALAH: きても berarti 'walaupun datang', bukan syarat."
    ]
  },
  "b25-57": {
    qa: "します Kelompok III, bentuk lampaunya した, sehingga したら.",
    oe: [
      "SALAH: するたら salah karena memakai bentuk kamus, bukan した.",
      "SALAH: したても salah karena た + ても tidak membentuk kontras.",
      "SALAH: しても berarti 'walaupun mengerjakan', bukan 'setelah mengerjakan'.",
      "BENAR: したら = setelah mengerjakan PR, boleh menonton TV."
    ]
  },
  "b25-58": {
    qa: "のみます → のまない → のまなかった + ら = のまなかったら.",
    oe: [
      "BENAR: のまなかったら = kalau tidak minum obat, penyakit tidak akan membaik.",
      "SALAH: のまないたら salah karena ない harus diubah ke なかった lebih dulu.",
      "SALAH: のみなかったら salah karena bentuk-ない dari のみます adalah のまない.",
      "SALAH: のまなくても berarti 'walaupun tidak minum', bukan syarat."
    ]
  },
  "b25-59": {
    qa: "ふります → ふらない → ふらなかった + ら = ふらなかったら.",
    oe: [
      "SALAH: ふりなかったら salah karena bentuk-ない dari ふります adalah ふらない.",
      "BENAR: ふらなかったら = kalau besok tidak turun hujan, bermain bola di taman.",
      "SALAH: ふらないたら salah karena ない harus diubah ke なかった lebih dulu.",
      "SALAH: ふらなくても berarti 'walaupun tidak turun', bukan syarat."
    ]
  },
  "b25-60": {
    qa: "きれい KS-な → negatif きれいじゃない → lampau きれいじゃなかった + ら.",
    oe: [
      "SALAH: きれいくなかったら salah karena くない khusus KS-い.",
      "SALAH: きれいじゃないたら salah karena ない harus diubah ke なかった lebih dulu.",
      "BENAR: きれいじゃなかったら = kalau kamar ini tidak begitu bersih.",
      "SALAH: きれいじゃなくても berarti 'walaupun tidak bersih', bukan syarat."
    ]
  },
  "b25-61": {
    qa: "Kata benda memakai だった + ら: にちようび → にちようびだったら.",
    oe: [
      "SALAH: にちようびのたら salah karena kata benda tidak memakai の sebelum たら.",
      "SALAH: にちようびかったら salah karena かった khusus KS-い.",
      "SALAH: にちようびでも berarti 'walaupun hari Minggu', bukan syarat.",
      "BENAR: にちようびだったら = kalau besok hari Minggu."
    ]
  },
  "b25-62": {
    qa: "おもい KS-い → おもかった + ら = おもかったら.",
    oe: [
      "BENAR: おもかったら = kalau tas ini berat, saya tidak membelinya.",
      "SALAH: おもいたら salah karena bentuk lampau おもい adalah おもかった.",
      "SALAH: おもくても berarti 'walaupun berat', bukan syarat.",
      "SALAH: おもいだったら salah karena だった khusus kata benda dan KS-な."
    ]
  },
  "b25-63": {
    qa: "できます Kelompok II → できない → できなかった + ら = できなかったら.",
    oe: [
      "SALAH: できないたら salah karena ない harus diubah ke なかった lebih dulu.",
      "BENAR: できなかったら = kalau tidak bisa melakukannya sendiri, beri tahu saya.",
      "SALAH: できなくても berarti 'walaupun tidak bisa', bukan syarat.",
      "SALAH: できませんたら salah karena ません tidak bisa langsung ditambah たら."
    ]
  },
  "b25-64": {
    qa: "しります Kelompok I → しらない → しらなかった + ら = しらなかったら.",
    oe: [
      "SALAH: しりなかったら salah karena bentuk-ない dari しります adalah しらない.",
      "SALAH: しらないたら salah karena ない harus diubah ke なかった lebih dulu.",
      "BENAR: しらなかったら = kalau tidak tahu bahasa Vietnam, bacalah buku ini.",
      "SALAH: しらなくても berarti 'walaupun tidak tahu', bukan syarat."
    ]
  },
  "b25-65": {
    qa: "いくら berpasangan dengan ～ても: たべます → たべて + も = たべても.",
    oe: [
      "SALAH: たべたら berarti 'kalau makan', bukan 'seberapa pun makan'.",
      "SALAH: たべるても salah karena bentuk kamus tidak dipakai sebelum ても.",
      "SALAH: たべでも salah karena Kelompok II memakai て, bukan で.",
      "BENAR: たべても = seberapa pun makan, perut tidak menjadi kenyang."
    ]
  },
  "b25-66": {
    qa: "つかれます Kelompok II → つかれて + も = つかれても.",
    oe: [
      "BENAR: つかれても = seberapa pun lelahnya, tetap berlatih bahasa Jepang tiap hari.",
      "SALAH: つかれたら berarti 'kalau lelah', bukan 'seberapa pun lelah'.",
      "SALAH: つかれるても salah karena bentuk kamus tidak dipakai sebelum ても.",
      "SALAH: つかれなくても berarti 'walaupun tidak lelah', bukan makna kalimat."
    ]
  },
  "b25-67": {
    qa: "かきます Kelompok I -きます, bentuk-て nya かいて, ditambah も menjadi かいても.",
    oe: [
      "SALAH: かきたら berarti 'kalau menulis', bukan 'walaupun menulis'.",
      "BENAR: かいても = walaupun menulis berkali-kali, kanji ini tetap tidak hafal.",
      "SALAH: かきても salah karena Kelompok I -きます memakai いて, bukan きて.",
      "SALAH: かいたら berarti 'kalau atau setelah menulis', bukan kontras."
    ]
  },
  "b25-68": {
    qa: "のみます bentuk-て nya のんで, ditambah も menjadi のんでも.",
    oe: [
      "SALAH: のんだら berarti 'kalau minum', bukan 'walaupun minum'.",
      "SALAH: のみても salah karena Kelompok I -みます memakai んで, bukan みて.",
      "BENAR: のんでも = walaupun minum obat, kepala masih sakit.",
      "SALAH: のまなくても berarti 'walaupun tidak minum', kebalikan makna."
    ]
  },
  "b25-69": {
    qa: "おきます Kelompok II → おきて + も = おきても.",
    oe: [
      "SALAH: おきたら berarti 'kalau bangun', bukan 'walaupun bangun'.",
      "SALAH: おきるても salah karena bentuk kamus tidak dipakai sebelum ても.",
      "SALAH: おきでも salah karena Kelompok II memakai て, bukan で.",
      "BENAR: おきても = walaupun bangun pagi-pagi, tetap tidak dapat naik bus jam 8."
    ]
  },
  "b25-70": {
    qa: "します → しない → しなくて + も = しなくても.",
    oe: [
      "BENAR: しなくても いいです = walaupun tidak belajar hari ini, tidak apa-apa.",
      "SALAH: しないても salah karena ない tidak langsung ditambah ても.",
      "SALAH: しなかったら berarti 'kalau tidak belajar', bukan 'walaupun'.",
      "SALAH: しても berarti 'walaupun belajar', kebalikan makna."
    ]
  },
  "b25-71": {
    qa: "KS-い membentuk ～ても dengan くても: たかい → たかくても.",
    oe: [
      "SALAH: たかかったら berarti 'kalau mahal', bukan 'semahal apa pun'.",
      "BENAR: たかくても = semahal apa pun, komputer ini tetap ingin dibeli.",
      "SALAH: たかいでも salah karena でも khusus KS-な dan kata benda.",
      "SALAH: たかいくても salah karena い akhir harus dibuang sebelum くても."
    ]
  },
  "b25-72": {
    qa: "KS-な negatif べんりじゃない → べんりじゃなくても.",
    oe: [
      "SALAH: べんりくなくても salah karena くない khusus KS-い.",
      "SALAH: べんりじゃなかったら berarti 'kalau tidak praktis', bukan 'walaupun'.",
      "BENAR: べんりじゃなくても = walaupun transportasinya tidak praktis, kotanya tetap tenang.",
      "SALAH: べんりないても salah karena bentuk negatif KS-な adalah じゃない."
    ]
  },
  "b25-73": {
    qa: "たいへん KS-な + でも = たいへんでも, berpasangan dengan いくら.",
    oe: [
      "SALAH: たいへんくても salah karena くても khusus KS-い.",
      "SALAH: たいへんだったら berarti 'kalau berat', bukan 'seberat apa pun'.",
      "SALAH: たいへんなても salah karena KS-な tidak memakai な sebelum でも.",
      "BENAR: たいへんでも = seberat apa pun pekerjaannya, hari libur tetap bermain dengan keluarga."
    ]
  },
  "b25-74": {
    qa: "Kata benda びょうき + でも = びょうきでも, berarti walaupun sakit.",
    oe: [
      "BENAR: びょうきでも = walaupun sakit, harus menghadiri rapat penting ini.",
      "SALAH: びょうきくても salah karena くても khusus KS-い.",
      "SALAH: びょうきだったら berarti 'kalau sakit', bukan 'walaupun'.",
      "SALAH: びょうきのても salah karena kata benda memerlukan でも."
    ]
  },
  "b25-75": {
    qa: "すき KS-な → negatif すきじゃない → すきじゃなくても.",
    oe: [
      "BENAR: すきじゃなくても = walaupun tidak terlalu suka sayur, makanlah sedikit.",
      "SALAH: すきくなくても salah karena くない khusus KS-い.",
      "SALAH: すきじゃなかったら berarti 'kalau tidak suka', bukan 'walaupun'.",
      "SALAH: すきでも berarti 'walaupun suka', kebalikan makna."
    ]
  },
  "b25-76": {
    qa: "いくら berpasangan dengan ～ても untuk menegaskan 'seberapa pun'.",
    oe: [
      "SALAH: もし berpasangan dengan ～たら, bukan ～ても.",
      "SALAH: たぶん berarti 'mungkin', tidak menandai kontras.",
      "BENAR: いくら むずかしくても = seberapa pun sulitnya.",
      "SALAH: もうすぐ berarti 'sebentar lagi', tidak berpasangan dengan ～ても."
    ]
  },
  "b25-77": {
    qa: "なおします Kelompok I -します, bentuk-て nya なおして, ditambah も menjadi なおしても.",
    oe: [
      "SALAH: なおしたら berarti 'kalau diperbaiki', bukan 'seberapa pun diperbaiki'.",
      "SALAH: なおすても salah karena bentuk kamus tidak dipakai sebelum ても.",
      "SALAH: なおさなくても berarti 'walaupun tidak diperbaiki', kebalikan makna.",
      "BENAR: なおしても = seberapa pun diperbaiki, jam ini tetap tidak berjalan."
    ]
  },
  "b25-78": {
    qa: "とります Kelompok I -ります, bentuk-て nya とって, ditambah も menjadi とっても.",
    oe: [
      "BENAR: としを とっても = walaupun sudah bertambah tua, tetap bisa memulai pelajaran baru.",
      "SALAH: としを とったら berarti 'kalau atau setelah bertambah tua', bukan 'walaupun'.",
      "SALAH: としを とりても salah karena Kelompok I -ります memakai って, bukan りて.",
      "SALAH: としを とらなくても berarti 'walaupun tidak bertambah tua', tidak logis."
    ]
  },
  "b25-79": {
    qa: "Tempat tiba memakai に, dan karena diikuti permintaan dipakai ついたら.",
    oe: [
      "SALAH: つくと tidak boleh diikuti permintaan でんわを かけて ください.",
      "BENAR: くうこうに ついたら、でんわを かけて ください tepat karena に menandai tujuan tiba dan ～たら boleh diikuti permintaan.",
      "SALAH: くうこうを salah karena tempat tiba memakai に, bukan を.",
      "SALAH: ついても berarti 'walaupun tiba', bukan urutan masa depan."
    ]
  },
  "b25-80": {
    qa: "いそがしい → いそがしくない → いそがしくなくても.",
    oe: [
      "SALAH: いそがしくなかったら berarti 'kalau tidak sibuk', bukan 'meskipun'.",
      "SALAH: いそがしいじゃなくても salah karena KS-い memakai くない, bukan じゃない.",
      "BENAR: いそがしくなくても = meskipun tidak sibuk, hari ini tidak pergi ke mana-mana.",
      "SALAH: いそがしくても berarti 'meskipun sibuk', kebalikan makna."
    ]
  },
  "b25-81": {
    qa: "Kata benda やすみ → negatif lampau やすみじゃなかった + ら.",
    oe: [
      "SALAH: やすみじゃないたら salah karena ない harus diubah ke なかった lebih dulu.",
      "SALAH: やすみじゃなくても berarti 'walaupun bukan hari libur', bukan syarat.",
      "SALAH: やすみくなかったら salah karena kata benda memakai じゃなかった.",
      "BENAR: やすみじゃなかったら = kalau besok bukan hari libur, harus belajar."
    ]
  },
  "b25-82": {
    qa: "もし berpasangan dengan ～たら, dan keinginan ～たいです tidak boleh mengikuti ～と.",
    oe: [
      "BENAR: もし dengan あったら lalu ベトナムへ いきたいです membentuk pengandaian yang tepat.",
      "SALAH: あっても berarti 'walaupun ada', bukan pengandaian.",
      "SALAH: いくら harus berpasangan dengan ～ても, bukan ～たら.",
      "SALAH: あると tidak boleh diikuti keinginan いきたいです."
    ]
  },
  "b25-83": {
    qa: "Urutan masa depan diikuti ajakan ～ましょう wajib memakai ～たら: おわったら.",
    oe: [
      "SALAH: おわっても berarti 'walaupun selesai', bukan urutan 'setelah'.",
      "BENAR: しごとが おわったら、いっぱい のみましょう.",
      "SALAH: おわると tidak dipakai sebelum ajakan ～ましょう.",
      "SALAH: おわるたら salah karena memakai bentuk kamus, bukan おわった."
    ]
  },
  "b25-84": {
    qa: "いったら berarti 'kalau atau setelah pergi', dan みせなければ なりません berarti 'harus memperlihatkan'.",
    oe: [
      "SALAH: Kalimat justru menyatakan kewajiban menunjukkan paspor, bukan tidak perlu.",
      "SALAH: Tidak ada makna 'sebelum berangkat' maupun 'mencari paspor'.",
      "BENAR: Kalau pergi ke kedutaan, harus memperlihatkan paspor.",
      "SALAH: Kalimat tidak menyebut lupa membawa paspor."
    ]
  },
  "b25-85": {
    qa: "かんがえたら berarti 'kalau memikirkan', dan ちょっと しんぱいです berarti 'agak khawatir'.",
    oe: [
      "SALAH: Kalimat justru menyatakan khawatir, dan tidak memakai ～ても.",
      "SALAH: Tidak ada makna 'sebelum mutasi dimulai'.",
      "SALAH: Tidak ada syarat 'kalau tidak jadi mutasi'.",
      "BENAR: Kalau memikirkan hal mutasi, saya merasa agak khawatir."
    ]
  },
  "b25-86": {
    qa: "もし dengan あったら berarti 'seandainya punya', dan はじめたいです berarti 'ingin memulai'.",
    oe: [
      "BENAR: Seandainya punya 100 juta yen, ingin pulang ke desa dan membuka toko baru.",
      "SALAH: Kalimat memakai あったら sebagai syarat, bukan 'walaupun'.",
      "SALAH: あったら bukan 'karena sudah punya'; ini pengandaian.",
      "SALAH: Tidak ada angka 10 juta yen maupun syarat toko laku."
    ]
  },
  "b25-87": {
    qa: "いくら れんしゅうしても berarti 'seberapa pun berlatih', dan なかなか じょうずに なりません berarti 'tidak kunjung mahir'.",
    oe: [
      "SALAH: Kalimat menyatakan tetap tidak mahir, bukan cepat mahir.",
      "BENAR: Seberapa pun berlatih, kelompok ini tetap tidak kunjung mahir.",
      "SALAH: Tidak ada keterangan menolak berlatih karena sudah mahir.",
      "SALAH: Tidak ada makna 'setelah selesai berlatih semua menjadi pandai'."
    ]
  },
  "b25-89": {
    qa: "Hanya ふったら yang berkonjugasi benar; bentuk lain salah pada kata kerja atau kata sifat.",
    oe: [
      "BUKAN KUNCI: かえるたら salah; seharusnya かえったら.",
      "BUKAN KUNCI: ひまなったら salah; seharusnya ひまだったら.",
      "BUKAN KUNCI: よかったたら salah; seharusnya よかったら.",
      "KUNCI: あめが ふったら、やまへ いきません benar karena ふります → ふった + ら."
    ]
  },
  "b25-90": {
    qa: "Permintaan ～てください tidak boleh mengikuti ～と, jadi つくと salah.",
    oe: [
      "KUNCI: つくと、でんわして ください salah; seharusnya ついたら.",
      "BUKAN KUNCI: あったら diikuti さんぽに いきましょう benar karena ajakan boleh mengikuti ～たら.",
      "BUKAN KUNCI: なると diikuti できます benar karena ～と boleh untuk kemampuan atau keadaan.",
      "BUKAN KUNCI: いくら さむくても benar karena KS-い さむい → さむくても."
    ]
  },
  "b25-91": {
    qa: "Kata benda memakai でも, bukan くても yang khusus KS-い.",
    oe: [
      "BUKAN KUNCI: のんでも benar karena のみます → のんで + も.",
      "KUNCI: にちようびくても salah; seharusnya にちようびでも.",
      "BUKAN KUNCI: ひまでも benar karena KS-な ひま + でも.",
      "BUKAN KUNCI: とおくても benar karena KS-い とおい → とおくても."
    ]
  },
  "b25-92": {
    qa: "～ても menyatakan kontradiksi 'meskipun', sedangkan ～たら menyatakan syarat 'kalau'.",
    oe: [
      "SALAH: Justru terbalik; kalimat pertama memakai ～ても.",
      "SALAH: Keduanya berbeda makna, bukan sama persis.",
      "BENAR: Pertama 'meskipun sulit tetap berjuang', kedua 'kalau sulit bertanya kepada guru'.",
      "SALAH: ～たら tidak khusus untuk kejadian minggu lalu."
    ]
  },
  "b25-93": {
    qa: "たります Kelompok II → たりない → たりなかった + ら = たりなかったら.",
    oe: [
      "BUKAN KUNCI: たらなかったら salah karena bentuk-ない dari たります adalah たりない.",
      "BUKAN KUNCI: たりないたら salah karena ない harus diubah ke なかった lebih dulu.",
      "BUKAN KUNCI: たりなかったと salah karena と tidak dipakai untuk permintaan.",
      "KUNCI: たりなかったら、また いれて ください benar dan sesuai permintaan."
    ]
  },
  "b25-94": {
    qa: "いくら berpasangan dengan ～ても (やすくても) untuk menyatakan 'semurah apa pun'.",
    oe: [
      "BENAR: いくら やすくても = semurah apa pun, ukurannya tetap tidak cukup.",
      "SALAH: もし berpasangan dengan ～たら, bukan ～ても.",
      "SALAH: たぶん berarti 'mungkin', tidak menandai kontras.",
      "SALAH: きっと berarti 'pasti', tidak berpasangan dengan ～ても."
    ]
  },
  "b25-95": {
    qa: "おせわに なりました adalah ungkapan terima kasih atas bantuan selama ini.",
    oe: [
      "SALAH: ごちそうさまでした diucapkan setelah makan, bukan saat berpisah.",
      "BENAR: いろいろ おせわに なりました = terima kasih atas segala bantuan selama ini.",
      "SALAH: おめでとうございます dipakai untuk mengucapkan selamat.",
      "SALAH: おさがしですか berarti 'sedang mencari sesuatu?', bukan salam perpisahan."
    ]
  },
  "b25-96": {
    qa: "どうぞ おげんきで diucapkan kepada orang yang akan pergi jauh.",
    oe: [
      "SALAH: いっぱい のみましょう adalah ajakan minum, bukan doa perpisahan.",
      "SALAH: もしもし dipakai saat menelepon, tidak cocok sebagai balasan.",
      "BENAR: どうぞ おげんきで = semoga sehat selalu.",
      "SALAH: おさきに しつれいします dipakai saat meninggalkan ruangan lebih dulu."
    ]
  },
  "b25-97": {
    qa: "Pertanyaan でたら、どう しますか menanyakan rencana setelah lulus, jadi dijawab dengan keinginan.",
    oe: [
      "SALAH: Kalimat ini menceritakan masa lalu sebelum masuk universitas, tidak menjawab rencana.",
      "SALAH: Kalimat ini tentang tidak lulus, tidak nyambung dengan rencana setelah lulus.",
      "SALAH: Kalimat ini tidak logis karena sudah lulus tetapi memakai でないと.",
      "BENAR: にほんの かいしゃで はたらきたいです = ingin bekerja di perusahaan Jepang."
    ]
  },
  "b25-98": {
    qa: "Pengandaian あめだったら dijawab dengan pola sama あめだったら + ajakan.",
    oe: [
      "SALAH: あめでも berarti 'walaupun hujan', bukan menjawab syarat だったら.",
      "BENAR: あめだったら、びじゅつかんへ いきましょう = kalau hujan, mari ke museum.",
      "SALAH: あめと salah karena kata benda tidak langsung dihubungkan と untuk pengandaian ini.",
      "SALAH: あめのたら salah karena kata benda memakai だったら."
    ]
  },
  "b25-99": {
    qa: "Karena diikuti permintaan, urutan 'setelah tiba' memakai ついたら.",
    oe: [
      "SALAH: ついても berarti 'walaupun tiba', bukan urutan masa depan.",
      "BENAR: えきに ついたら、すぐ でんわして ください.",
      "SALAH: つくと tidak boleh diikuti permintaan.",
      "SALAH: ついたと salah karena と tidak dipakai untuk permintaan."
    ]
  },
  "b25-100": {
    qa: "おわったら diikuti ajakan yang wajar, yaitu みんなで いっぱい のみましょう.",
    oe: [
      "SALAH: おせわに なりました adalah salam perpisahan, tidak cocok sebagai ajakan setelah selesai kerja.",
      "SALAH: どうぞ おげんきで adalah doa perpisahan, bukan ajakan.",
      "BENAR: みんなで いっぱい のみましょう = mari kita minum bersama.",
      "SALAH: としを とりましょう berarti 'mari menjadi tua', tidak wajar di sini."
    ]
  },

  // ===== Kosakata Bab 25 (8 soal) =====
  "b25-05": {
    qa: "いなか berarti pedesaan atau kampung halaman.",
    oe: [
      "SALAH: てんきん berarti pindah tugas/mutasi kerja, bukan pedesaan.",
      "SALAH: チャンス berarti kesempatan/peluang.",
      "SALAH: たいしかん berarti kedutaan besar.",
      "BENAR: いなか berarti pedesaan atau kampung halaman."
    ]
  },
  "b25-06": {
    qa: "たいしかん berarti kedutaan besar.",
    oe: [
      "BENAR: たいしかん berarti kedutaan besar.",
      "SALAH: 'balai kota' adalah しやくしょ, bukan たいしかん.",
      "SALAH: 'universitas luar negeri' memakai がいこくの だいがく, bukan たいしかん.",
      "SALAH: 'kantor imigrasi' bukan arti dari たいしかん."
    ]
  },
  "b25-07": {
    qa: "てんきんします berarti pindah tugas atau mutasi kerja ke kota/cabang lain.",
    oe: [
      "SALAH: 'pindah rumah biasa' adalah ひっこしします, sedangkan てんきん khusus mutasi tugas kerja.",
      "BENAR: てんきんします berarti pindah tugas / mutasi kerja.",
      "SALAH: 'berlibur' adalah りょこうします / やすみます, bukan てんきんします.",
      "SALAH: 'belajar di luar negeri' adalah りゅうがくします, bukan てんきんします."
    ]
  },
  "b25-08": {
    qa: "りゅうがくします berarti belajar atau kuliah di luar negeri.",
    oe: [
      "SALAH: がんばります berarti berusaha sebaik mungkin, bukan belajar di luar negeri.",
      "SALAH: てんきんします berarti mutasi kerja, bukan kuliah di luar negeri.",
      "BENAR: りゅうがくします berarti belajar / kuliah di luar negeri.",
      "SALAH: さんぽします berarti berjalan-jalan santai."
    ]
  },
  "b25-09": {
    qa: "１おく berarti seratus juta (100.000.000), jadi １おくえん = seratus juta yen.",
    oe: [
      "SALAH: 'seratus ribu yen' adalah １０まんえん, bukan １おくえん.",
      "SALAH: 'satu juta yen' adalah １００まんえん, bukan １おくえん.",
      "SALAH: 'sepuluh juta yen' adalah １０００まんえん, bukan １おくえん.",
      "BENAR: １おくえん berarti seratus juta yen."
    ]
  },
  "b25-10": {
    qa: "チャンス berarti kesempatan atau peluang.",
    oe: [
      "BENAR: チャンス (chance) berarti kesempatan atau peluang.",
      "SALAH: グループ berarti grup atau kelompok.",
      "SALAH: サイズ berarti ukuran.",
      "SALAH: ホームステイ berarti tinggal bersama keluarga angkat (homestay)."
    ]
  },
  "b25-13": {
    qa: "がんばります berarti berusaha sebaik mungkin atau berjuang.",
    oe: [
      "SALAH: 'menghentikan' memakai やめます, bukan がんばります.",
      "SALAH: 'mengulangi' memakai やりなおします / ふくしゅうします, bukan がんばります.",
      "SALAH: 'memikirkan' memakai かんがえます, bukan がんばります.",
      "BENAR: がんばります berarti berusaha sebaik mungkin / berjuang."
    ]
  },
  "b25-88": {
    qa: "Jika membuka percakapan telepon dalam bahasa Jepang diucapkan もしもし ('Halo').",
    oe: [
      "SALAH: もし berarti 'jika / seandainya', bukan sapaan telepon.",
      "SALAH: いくら berarti 'berapa (harga)', tidak dipakai menyapa saat mengangkat telepon.",
      "BENAR: もしもし adalah ungkapan 'Halo' khusus saat menelepon.",
      "SALAH: どうぞ berarti 'silakan', bukan pembuka sapaan telepon."
    ]
  }
};

const FURIGANA_PAIR_RE = /([0-9０-９,]*[\u4e00-\u9faf々ヶ]+)\[([\u3040-\u309f\u30a0-\u30ffー]+)\]/g;
function findBareKanji(str) {
  const stripped = String(str || "").replace(FURIGANA_PAIR_RE, "");
  return stripped.match(/[\u4e00-\u9faf々ヶ]+/g);
}

const data = JSON.parse(readFileSync(jsonPath, "utf8"));

let updated = 0;
const errors = [];
for (const [key, val] of Object.entries(DATA)) {
  const m = key.match(/^b(\d+)-(\d+)$/);
  if (!m) { errors.push(`${key}: id tidak valid`); continue; }
  if (Number(m[1]) !== 25) { errors.push(`${key}: bukan bab 25`); continue; }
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
  const isKeyType = /Deteksi Kesalahan|Deteksi Kalimat Benar|manakah kalimat dengan|Manakah kalimat dengan/.test(
    `${q.badge} ${q.prompt}`
  );
  const [good, bad] = isKeyType ? ["KUNCI: ", "BUKAN KUNCI: "] : ["BENAR: ", "SALAH: "];
  val.oe.forEach((text, i) => {
    const expected = i === q.answer ? good : bad;
    if (!text.startsWith(expected)) {
      errors.push(`${key} [${i}]: harus diawali "${expected}"`);
    }
  });
  q.quickAnswer = val.qa;
  q.optionExplains = val.oe;
  updated++;
}

if (errors.length) {
  console.error(`GAGAL: ${errors.length} masalah:`);
  errors.slice(0, 50).forEach((e) => console.error(`  - ${e}`));
  process.exitCode = 1;
} else {
  writeFileSync(jsonPath, JSON.stringify(data, null, 2) + "\n", "utf8");
  console.log(`OK: ${updated} soal bab 25 dilengkapi quickAnswer + 4 optionExplains.`);
}
