import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const dataDir = join(root, "web", "data", "bank");
const file = join(dataDir, "bab-14.json");

const FURIGANA_PAIR_RE = /([0-9０-９,]*[\u4e00-\u9faf々ヶ]+)\[([\u3040-\u309f\u30a0-\u30ffー]+)\]/g;

function findBareKanji(str) {
  const stripped = String(str || "").replace(FURIGANA_PAIR_RE, "");
  return stripped.match(/[\u4e00-\u9faf々ヶ]+/g);
}

const DATA = {
  "b14-15": {
    qa: "かります adalah pengecualian Kelompok II meskipun berakhiran -ります.",
    oe: [
      "BENAR: かります termasuk Kelompok II, sehingga bentuk-て-nya かりて.",
      "SALAH: かえります termasuk Kelompok I, bentuk-て-nya かえって.",
      "SALAH: きります termasuk Kelompok I, bentuk-て-nya きって.",
      "SALAH: とります termasuk Kelompok I, bentuk-て-nya とって."
    ]
  },
  "b14-26": {
    qa: "ふります (Kelompok I, り → って) menjadi ふって います.",
    oe: [
      "SALAH: ふりて keliru karena り harus berubah menjadi って.",
      "BENAR: あめが ふって います berarti 'sedang turun hujan'.",
      "SALAH: ふんで keliru karena り bukan み, び, atau に.",
      "SALAH: ふいて keliru karena perubahan り bukan いて."
    ]
  },
  "b14-27": {
    qa: "かけます (Kelompok II) menjadi かけて います.",
    oe: [
      "BENAR: でんわを かけて います berarti 'sedang menelepon'.",
      "SALAH: かかって います berasal dari かかります (butuh waktu), bukan menelepon.",
      "SALAH: かいて います berasal dari かきます (menulis), bukan menelepon.",
      "SALAH: かけまして います keliru karena bentuk ます tidak dipakai dalam pola ini."
    ]
  },
  "b14-28": {
    qa: "たべます (Kelompok II) menjadi たべて います.",
    oe: [
      "SALAH: たべって います keliru karena Kelompok II cukup dibuang ます lalu ditambah て.",
      "SALAH: たべます います keliru karena bentuk ます tidak dipakai sebelum います.",
      "BENAR: ひるごはんを たべて います berarti 'sedang makan siang'.",
      "SALAH: たべ います keliru karena kurang partikel て."
    ]
  },
  "b14-29": {
    qa: "のみます (Kelompok I, み → んで) menjadi のんで います.",
    oe: [
      "SALAH: のみて keliru karena み harus berubah menjadi んで.",
      "SALAH: のって berasal dari のります (naik), bukan minum.",
      "SALAH: のいて keliru karena perubahan み bukan いて.",
      "BENAR: コーヒーを のんで います berarti 'sedang minum kopi'."
    ]
  },
  "b14-30": {
    qa: "Menawarkan bantuan memakai batang ます + ましょうか: もちましょうか.",
    oe: [
      "SALAH: もって ください justru meminta orang lain membawakan.",
      "BENAR: その にもつを もちましょうか berarti 'mau saya bawakan barang itu?'.",
      "SALAH: もって いますか menanyakan keadaan, bukan menawarkan bantuan.",
      "SALAH: もって ましょうか keliru karena bentuk-て tidak dipakai sebelum ましょうか."
    ]
  },
  "b14-31": {
    qa: "けします → batang けし + ましょうか = けしましょうか.",
    oe: [
      "SALAH: けして いますか menanyakan apakah sedang mematikan, bukan menawarkan.",
      "SALAH: けして ましょうか keliru karena bentuk-て tidak dipakai sebelum ましょうか.",
      "BENAR: エアコンを けしましょうか berarti 'mau saya matikan AC-nya?'.",
      "SALAH: けして ください justru meminta orang lain mematikan."
    ]
  },
  "b14-32": {
    qa: "てつだいます → batang てつだい + ましょうか = てつだいましょうか.",
    oe: [
      "BENAR: ちょっと てつだいましょうか berarti 'mau saya bantu sedikit?'.",
      "SALAH: てつだって ましょうか keliru karena bentuk-て tidak dipakai sebelum ましょうか.",
      "SALAH: てつだって ください justru meminta orang lain membantu.",
      "SALAH: てつだって います menyatakan sedang membantu, bukan menawarkan."
    ]
  },
  "b14-33": {
    qa: "Arah belok ditandai へ: みぎへ まがります.",
    oe: [
      "SALAH: を menandai titik yang dilalui (しんごうを), bukan arah belok.",
      "SALAH: で menandai tempat tindakan, bukan arah.",
      "SALAH: が menandai subjek, bukan arah.",
      "BENAR: みぎへ まがって ください berarti 'tolong belok ke kanan'."
    ]
  },
  "b14-34": {
    qa: "つけます (menyalakan, Kelompok II) menjadi つけて ください.",
    oe: [
      "BUKAN KUNCI: でんきを けして ください berarti 'tolong matikan lampu'.",
      "KUNCI: でんきを つけて ください berarti 'tolong nyalakan lampu'.",
      "BUKAN KUNCI: でんきを ついて ください keliru karena つきます kata kerja intransitif.",
      "BUKAN KUNCI: でんきを つけましょうか menawarkan diri menyalakan, bukan meminta."
    ]
  },
  "b14-35": {
    qa: "ききます (Kelompok I, き → いて) menjadi きいて います.",
    oe: [
      "BUKAN KUNCI: おんがくを きって います keliru karena きって berasal dari きります (memotong).",
      "BUKAN KUNCI: おんがくを ききます menyatakan kebiasaan atau akan mendengar, bukan sedang.",
      "KUNCI: いま おんがくを きいて います berarti 'sekarang saya sedang mendengarkan musik'.",
      "BUKAN KUNCI: きいて ください berarti 'tolong dengarkan', bukan sedang mendengarkan."
    ]
  },
  "b14-36": {
    qa: "しお = garam; とります (り → って) menjadi とって ください.",
    oe: [
      "KUNCI: その しおを とって ください berarti 'tolong ambilkan garam itu'.",
      "BUKAN KUNCI: さとう berarti gula, bukan garam.",
      "BUKAN KUNCI: とりて ください keliru karena り harus berubah menjadi って.",
      "BUKAN KUNCI: とりましょうか menawarkan diri mengambil, bukan meminta."
    ]
  },
  "b14-37": {
    qa: "Menawarkan bantuan memakai batang ます + ましょうか: よびましょうか.",
    oe: [
      "BUKAN KUNCI: よんで ください berarti 'tolong panggilkan', bukan menawarkan diri.",
      "BUKAN KUNCI: よんで いますか menanyakan apakah sedang memanggil.",
      "BUKAN KUNCI: よんで ましょうか keliru karena bentuk-て tidak dipakai sebelum ましょうか.",
      "KUNCI: タクシーを よびましょうか berarti 'mau saya panggilkan taksi?'."
    ]
  },
  "b14-38": {
    qa: "いま ～て います menyatakan kegiatan yang sedang berlangsung saat ini.",
    oe: [
      "SALAH: かいて ください adalah permintaan 'tolong tulis', bukan sedang menulis.",
      "BENAR: てがみを かいて います berarti 'sedang menulis surat'.",
      "SALAH: かきましょうか menawarkan diri menulis, bukan sedang menulis.",
      "SALAH: 'sudah selesai menulis' tidak dinyatakan dengan かいて います."
    ]
  },
  "b14-39": {
    qa: "あとで = nanti, もう いちど = sekali lagi, かけて ください = tolong telepon.",
    oe: [
      "BENAR: あとで もう いちど でんわを かけて ください berarti 'nanti tolong telepon sekali lagi'.",
      "SALAH: 'tutup teleponnya' akan memakai きって ください.",
      "SALAH: Kalimat ini tidak menyatakan pembicara sedang menelepon.",
      "SALAH: きいて ください berarti 'tolong dengarkan', bukan menelepon."
    ]
  },
  "b14-40": {
    qa: "あけます → あけましょうか menawarkan diri membuka jendela.",
    oe: [
      "SALAH: あけて ください adalah permintaan 'tolong buka jendelanya'.",
      "SALAH: あいて います menyatakan keadaan 'jendela sedang terbuka'.",
      "BENAR: まどを あけましょうか berarti 'mau saya bukakan jendelanya?'.",
      "SALAH: しめましょうか berarti menawarkan diri menutup, bukan membuka."
    ]
  },
  "b14-41": {
    qa: "すぐ = segera, こたえ = jawaban, かいて ください = tolong tulis.",
    oe: [
      "SALAH: よんで ください berarti 'tolong baca', bukan tulis.",
      "SALAH: Kalimat ini tidak memakai あとで atau てつだって.",
      "SALAH: かいて います berarti 'sedang menulis', bukan permintaan.",
      "BENAR: すぐ この もんだいの こたえを かいて ください berarti 'tolong segera tulis jawaban soal ini'."
    ]
  },
  "b14-42": {
    qa: "Meminta diambilkan garam lalu diperlihatkan peta.",
    oe: [
      "BENAR: しおを とって ください = minta garam, ちずも みせて ください = minta diperlihatkan peta.",
      "SALAH: さとう berarti gula, dan tidak ada tawaran menggambar peta.",
      "SALAH: Pembicara meminta, bukan menawarkan garam atau meminjamkan peta.",
      "SALAH: しお bukan alamat, dan みせて ください bukan menanyakan lokasi."
    ]
  },
  "b14-43": {
    qa: "Menerima tawaran bantuan dijawab すみません。おねがいします。",
    oe: [
      "SALAH: かしてください justru meminta pinjaman, bukan menerima tawaran.",
      "BENAR: すみません。おねがいします berarti 'maaf merepotkan, tolong ya'.",
      "SALAH: ええ、ふって います hanya mengulang fakta hujan, bukan menjawab tawaran.",
      "SALAH: かしましょうか justru mengulang tawaran, bukan menerima."
    ]
  },
  "b14-44": {
    qa: "Menolak tawaran bantuan secara halus memakai けっこうです.",
    oe: [
      "SALAH: おねがいします justru menerima bantuan.",
      "SALAH: いって ください tidak nyambung dengan tawaran memfotokopi.",
      "SALAH: コピーしましょうか mengulang tawaran, bukan menolak.",
      "BENAR: けっこうです berarti 'tidak usah, sudah cukup'."
    ]
  },
  "b14-45": {
    qa: "いきます adalah pengecualian: bentuk-て-nya いって, bukan いいて.",
    oe: [
      "BUKAN KUNCI: かきます → かいて sudah benar (き → いて).",
      "BUKAN KUNCI: およぎます → およいで sudah benar (ぎ → いで).",
      "KUNCI: いきます → いいて salah; seharusnya いって.",
      "BUKAN KUNCI: はなします → はなして sudah benar (し → して)."
    ]
  },
  "b14-47": {
    qa: "Menawarkan diri membantu memakai batang ます + ましょうか: もちましょうか.",
    oe: [
      "SALAH: もって ください justru menyuruh teman membawa barangnya.",
      "SALAH: もって います hanya menyatakan 'sedang membawa'.",
      "SALAH: もって ましょうか keliru karena bentuk-て tidak dipakai sebelum ましょうか.",
      "BENAR: にもつを もちましょうか berarti 'mau saya bawakan barangnya?'."
    ]
  },
  "b14-48": {
    qa: "いま menandakan aksi sedang berlangsung, jadi memakai たべて います.",
    oe: [
      "SALAH: たべます hanya menyatakan kebiasaan atau akan makan, bukan sedang.",
      "BENAR: いま ひるごはんを たべて います berarti 'sekarang sedang makan siang'.",
      "SALAH: たべて ください adalah permintaan 'tolong makan'.",
      "SALAH: たべましょうか menawarkan diri makan, bukan sedang makan."
    ]
  },
  "b14-49": {
    qa: "Fenomena alam seperti ゆき memakai partikel が dengan ふります.",
    oe: [
      "SALAH: を menandai objek kata kerja, bukan subjek fenomena alam.",
      "SALAH: に menandai waktu atau tujuan, bukan subjek.",
      "BENAR: ゆきが ふって います berarti 'sedang turun salju'.",
      "SALAH: へ menandai arah, bukan subjek."
    ]
  },
  "b14-50": {
    qa: "Kasir menyerahkan おつり, yaitu uang kembalian.",
    oe: [
      "BENAR: 200えんの おつりです berarti 'ini kembalian 200 yen'.",
      "SALAH: じゅうしょ berarti alamat, bukan uang kembalian.",
      "SALAH: こたえ berarti jawaban, bukan uang kembalian.",
      "SALAH: よみかた berarti cara baca, bukan uang kembalian."
    ]
  },
  "b14-56": {
    qa: "あれ？ dipakai saat merasa heran atau kaget karena hal tak terduga.",
    oe: [
      "BENAR: あれ？ berarti 'lho?' saat mendapati sesuatu yang aneh.",
      "SALAH: Ajakan memulai pelajaran memakai さあ.",
      "SALAH: Menyetujui permintaan memakai いいですよ.",
      "SALAH: Menyerahkan uang di kasir memakai これで おねがいします."
    ]
  },
  "b14-57": {
    qa: "かいます (Kelompok I, い → って) menjadi かって.",
    oe: [
      "SALAH: かいて berasal dari かきます (menulis), bukan かいます.",
      "BENAR: かいます → かって (membeli).",
      "SALAH: かんで keliru karena い bukan み, び, atau に.",
      "SALAH: かいって keliru karena い berubah menjadi って, bukan いって."
    ]
  },
  "b14-58": {
    qa: "たちます (Kelompok I, ち → って) menjadi たって.",
    oe: [
      "SALAH: たちて keliru karena ち harus berubah menjadi って.",
      "SALAH: たいて keliru karena perubahan ち bukan いて.",
      "SALAH: たんで keliru karena ち bukan み, び, atau に.",
      "BENAR: たちます → たって (berdiri)."
    ]
  },
  "b14-59": {
    qa: "すわります (Kelompok I, り → って) menjadi すわって.",
    oe: [
      "SALAH: すわりて keliru karena り harus berubah menjadi って.",
      "SALAH: すわんで keliru karena り bukan み, び, atau に.",
      "BENAR: すわります → すわって (duduk).",
      "SALAH: すわいて keliru karena perubahan り bukan いて."
    ]
  },
  "b14-60": {
    qa: "よみます (Kelompok I, み → んで) menjadi よんで.",
    oe: [
      "BENAR: よみます → よんで (membaca).",
      "SALAH: よって keliru karena み bukan い, ち, atau り.",
      "SALAH: よいて keliru karena perubahan み bukan いて.",
      "SALAH: よみて keliru karena み harus berubah menjadi んで."
    ]
  },
  "b14-61": {
    qa: "あそびます (Kelompok I, び → んで) menjadi あそんで.",
    oe: [
      "SALAH: あそびて keliru karena び harus berubah menjadi んで.",
      "BENAR: あそびます → あそんで (bermain).",
      "SALAH: あそって keliru karena び bukan い, ち, atau り.",
      "SALAH: あそいで keliru karena perubahan び bukan いで."
    ]
  },
  "b14-62": {
    qa: "およぎます (Kelompok I, ぎ → いで) menjadi およいで.",
    oe: [
      "SALAH: およいて keliru karena ぎ berubah menjadi いで dengan dakuten.",
      "SALAH: およぎて keliru karena ぎ harus berubah, bukan dipertahankan.",
      "SALAH: およんで keliru karena ぎ bukan み, び, atau に.",
      "BENAR: およぎます → およいで (berenang)."
    ]
  },
  "b14-63": {
    qa: "けします (Kelompok I, し → して) menjadi けして.",
    oe: [
      "SALAH: けって keliru karena し bukan い, ち, atau り.",
      "SALAH: けいて keliru karena perubahan し bukan いて.",
      "BENAR: けします → けして (mematikan).",
      "SALAH: けんで keliru karena し bukan み, び, atau に."
    ]
  },
  "b14-64": {
    qa: "おきます (bangun tidur) adalah Kelompok II, jadi bentuk-て-nya おきて.",
    oe: [
      "BENAR: おきます (bangun tidur) → おきて.",
      "SALAH: おいて berasal dari おきます yang berarti meletakkan, Kelompok I.",
      "SALAH: おって keliru karena き harus berubah menjadi きて.",
      "SALAH: おきって keliru karena Kelompok II tidak memakai って."
    ]
  },
  "b14-65": {
    qa: "べんきょうします (Kelompok III) menjadi べんきょうして.",
    oe: [
      "SALAH: べんきょうしって keliru karena します berubah menjadi して.",
      "BENAR: べんきょうします → べんきょうして.",
      "SALAH: べんきょうすて keliru karena akhiran します berubah menjadi して.",
      "SALAH: べんきょうしまして adalah bentuk sopan lampau, bukan bentuk-て biasa."
    ]
  },
  "b14-67": {
    qa: "すわります harus menjadi すわって, bukan すわいて.",
    oe: [
      "BUKAN KUNCI: たちます → たって sudah benar (ち → って).",
      "BUKAN KUNCI: はじめます → はじめて sudah benar karena Kelompok II.",
      "KUNCI: すわります → すわいて salah; seharusnya すわって.",
      "BUKAN KUNCI: あそびます → あそんで sudah benar (び → んで)."
    ]
  },
  "b14-68": {
    qa: "おしえます (Kelompok II) berubah menjadi おしえて.",
    oe: [
      "BUKAN KUNCI: いきます → いいて salah; seharusnya いって.",
      "KUNCI: おしえます → おしえて sudah benar karena Kelompok II.",
      "BUKAN KUNCI: よびます → よびて salah; seharusnya よんで.",
      "BUKAN KUNCI: まちます → まいて salah; seharusnya まって."
    ]
  },
  "b14-69": {
    qa: "あけます (Kelompok II) menjadi あけて ください.",
    oe: [
      "BENAR: まどを あけて ください berarti 'tolong buka jendelanya'.",
      "SALAH: あけって keliru karena Kelompok II tidak memakai って.",
      "SALAH: あきて berasal dari あきます (terbuka), bukan membuka.",
      "SALAH: あけいて keliru karena Kelompok II cukup ditambah て."
    ]
  },
  "b14-70": {
    qa: "すわります (り → って) menjadi すわって ください.",
    oe: [
      "SALAH: すわりて keliru karena り harus berubah menjadi って.",
      "SALAH: すわいて keliru karena perubahan り bukan いて.",
      "SALAH: すわんで keliru karena り bukan み, び, atau に.",
      "BENAR: この いすに すわって ください berarti 'silakan duduk di kursi ini'."
    ]
  },
  "b14-71": {
    qa: "みせます (Kelompok II) menjadi みせて ください.",
    oe: [
      "SALAH: みせって keliru karena Kelompok II tidak memakai って.",
      "SALAH: みして keliru karena batangnya みせ, bukan みし.",
      "BENAR: パスポートを みせて ください berarti 'tolong perlihatkan paspor'.",
      "SALAH: みせんて keliru karena bentuk negatif tidak dipakai di sini."
    ]
  },
  "b14-72": {
    qa: "とります (り → って) menjadi とって ください.",
    oe: [
      "SALAH: とりて keliru karena り harus berubah menjadi って.",
      "BENAR: その さとうを とって ください berarti 'tolong ambilkan gula itu'.",
      "SALAH: とんで berasal dari とびます (terbang), bukan mengambil.",
      "SALAH: といて keliru karena perubahan り bukan いて."
    ]
  },
  "b14-73": {
    qa: "ききます (き → いて) menjadi きいて ください.",
    oe: [
      "BENAR: CDを よく きいて ください berarti 'tolong dengarkan CD-nya baik-baik'.",
      "SALAH: きって berasal dari きります (memotong), bukan mendengarkan.",
      "SALAH: ききて keliru karena き harus berubah menjadi いて.",
      "SALAH: きいで keliru karena き berubah menjadi いて tanpa dakuten."
    ]
  },
  "b14-74": {
    qa: "きます (datang, Kelompok III) menjadi きて ください.",
    oe: [
      "SALAH: きって berasal dari きります (memotong), bukan datang.",
      "SALAH: くって berasal dari くいます, bukan きます.",
      "SALAH: きいて berasal dari ききます (mendengar), bukan datang.",
      "BENAR: あとで また きて ください berarti 'nanti tolong datang lagi'."
    ]
  },
  "b14-75": {
    qa: "まがります (り → って) menjadi まがって ください.",
    oe: [
      "SALAH: まがりて keliru karena り harus berubah menjadi って.",
      "SALAH: まがいて keliru karena perubahan り bukan いて.",
      "BENAR: ひだりへ まがって ください berarti 'tolong belok ke kiri'.",
      "SALAH: まがんで keliru karena り bukan み, び, atau に."
    ]
  },
  "b14-76": {
    qa: "およぎます (ぎ → いで) menjadi およいで います.",
    oe: [
      "SALAH: およぎて keliru karena ぎ harus berubah menjadi いで.",
      "BENAR: プールで およいで います berarti 'sedang berenang di kolam'.",
      "SALAH: およいて keliru karena ぎ berubah menjadi いで dengan dakuten.",
      "SALAH: およんで keliru karena ぎ bukan み, び, atau に."
    ]
  },
  "b14-77": {
    qa: "さんぽします (Kelompok III) menjadi さんぽして います.",
    oe: [
      "BENAR: こうえんを さんぽして います berarti 'sedang berjalan-jalan di taman'.",
      "SALAH: さんぽしって います keliru karena します berubah menjadi して.",
      "SALAH: さんぽします います keliru karena bentuk ます tidak dipakai sebelum います.",
      "SALAH: さんぽしまして います keliru karena まして bukan bentuk-て biasa."
    ]
  },
  "b14-78": {
    qa: "まちます (ち → って) menjadi まって います.",
    oe: [
      "SALAH: まちて keliru karena ち harus berubah menjadi って.",
      "SALAH: まいて keliru karena perubahan ち bukan いて.",
      "SALAH: まんで keliru karena ち bukan み, び, atau に.",
      "BENAR: タクシーを まって います berarti 'sedang menunggu taksi'."
    ]
  },
  "b14-79": {
    qa: "べんきょうします (Kelompok III) menjadi べんきょうして います.",
    oe: [
      "SALAH: べんきょうして ください adalah permintaan 'tolong belajar'.",
      "SALAH: べんきょうしましょうか menawarkan diri belajar.",
      "BENAR: かんじを べんきょうして います berarti 'sedang belajar kanji'.",
      "SALAH: べんきょうしって います keliru karena します berubah menjadi して."
    ]
  },
  "b14-80": {
    qa: "Menanyakan kegiatan yang sedang berlangsung memakai して いますか.",
    oe: [
      "SALAH: して ください adalah permintaan 'tolong lakukan'.",
      "BENAR: なにを して いますか berarti 'sedang melakukan apa?'.",
      "SALAH: しましょうか menawarkan diri melakukan sesuatu.",
      "SALAH: しましたか menanyakan kegiatan yang sudah selesai."
    ]
  },
  "b14-81": {
    qa: "コピーします (Kelompok III) menjadi コピーして います.",
    oe: [
      "BENAR: この ちずを コピーして います berarti 'sedang memfotokopi peta ini'.",
      "SALAH: コピーしって います keliru karena します berubah menjadi して.",
      "SALAH: コピーして ください adalah permintaan 'tolong fotokopi'.",
      "SALAH: コピーしましょうか menawarkan diri memfotokopi."
    ]
  },
  "b14-82": {
    qa: "つけます → batang つけ + ましょうか = つけましょうか.",
    oe: [
      "SALAH: つけて ましょうか keliru karena bentuk-て tidak dipakai sebelum ましょうか.",
      "SALAH: つけて ください justru meminta orang lain menyalakan.",
      "SALAH: つけて いますか menanyakan apakah sedang menyalakan.",
      "BENAR: でんきを つけましょうか berarti 'mau saya nyalakan lampunya?'."
    ]
  },
  "b14-83": {
    qa: "しめます → batang しめ + ましょうか = しめましょうか.",
    oe: [
      "SALAH: しめて ましょうか keliru karena bentuk-て tidak dipakai sebelum ましょうか.",
      "SALAH: しめて います menyatakan sedang menutup, bukan menawarkan.",
      "BENAR: まどを しめましょうか berarti 'mau saya tutupkan jendelanya?'.",
      "SALAH: しめて ください justru meminta orang lain menutup."
    ]
  },
  "b14-84": {
    qa: "かきます → batang かき + ましょうか = かきましょうか.",
    oe: [
      "SALAH: かいて ましょうか keliru karena bentuk-て tidak dipakai sebelum ましょうか.",
      "BENAR: ちずを かきましょうか berarti 'mau saya gambarkan petanya?'.",
      "SALAH: かいて ください adalah permintaan 'tolong gambar'.",
      "SALAH: かいて いますか menanyakan apakah sedang menggambar."
    ]
  },
  "b14-85": {
    qa: "おしえます → batang おしえ + ましょうか = おしえましょうか.",
    oe: [
      "BENAR: よみかたを おしえましょうか berarti 'mau saya beri tahu cara membacanya?'.",
      "SALAH: おしえて ましょうか keliru karena bentuk-て tidak dipakai sebelum ましょうか.",
      "SALAH: おしえて ください adalah permintaan 'tolong ajarkan'.",
      "SALAH: おしえて いますか menanyakan apakah sedang mengajar."
    ]
  },
  "b14-86": {
    qa: "ましょうか menempel langsung pada batang ます: しめましょうか.",
    oe: [
      "BUKAN KUNCI: しめて ましょうか keliru karena bentuk-て tidak dipakai sebelum ましょうか.",
      "BUKAN KUNCI: しめます ましょうか keliru karena bentuk ます utuh tidak dipakai.",
      "BUKAN KUNCI: しめって ましょうか keliru karena しめます bukan kata kerja berakhiran って.",
      "KUNCI: まどを しめましょうか sudah benar memakai batang しめ + ましょうか."
    ]
  },
  "b14-87": {
    qa: "Tujuan masuk pada はいります ditandai partikel に.",
    oe: [
      "SALAH: を dipakai untuk titik keluar seperti でます, bukan masuk.",
      "SALAH: で menandai tempat berlangsungnya tindakan, bukan tujuan masuk.",
      "BENAR: きっさてんに はいって います berarti 'sedang masuk ke kedai kopi'.",
      "SALAH: が menandai subjek, bukan tujuan masuk."
    ]
  },
  "b14-88": {
    qa: "Titik keluar pada でます ditandai partikel を.",
    oe: [
      "SALAH: に menandai tujuan atau waktu, bukan titik keluar.",
      "BENAR: かいしゃを でます berarti 'keluar dari kantor'.",
      "SALAH: へ menandai arah menuju, bukan titik keluar.",
      "SALAH: が menandai subjek, bukan titik keluar."
    ]
  },
  "b14-89": {
    qa: "Orang yang dipanggil dengan よびます ditandai partikel を.",
    oe: [
      "BENAR: がくせいを よんで います berarti 'sedang memanggil siswa'.",
      "SALAH: に menandai tujuan atau waktu, bukan objek panggilan.",
      "SALAH: で menandai tempat atau alat, bukan objek panggilan.",
      "SALAH: へ menandai arah, bukan objek panggilan."
    ]
  },
  "b14-90": {
    qa: "たちます (ち → って) menjadi たって ください.",
    oe: [
      "BUKAN KUNCI: すわって ください berarti 'tolong duduk'.",
      "BUKAN KUNCI: たって います menyatakan 'sedang berdiri'.",
      "BUKAN KUNCI: たちましょうか menawarkan diri berdiri.",
      "KUNCI: ちょっと たって ください berarti 'tolong berdiri sebentar'."
    ]
  },
  "b14-91": {
    qa: "まちます (ち → って) menjadi まって います.",
    oe: [
      "BUKAN KUNCI: まって ください adalah permintaan 'tolong tunggu'.",
      "BUKAN KUNCI: まちます menyatakan kebiasaan atau akan menunggu, bukan sedang.",
      "KUNCI: いま ともだちを まって います berarti 'sekarang saya sedang menunggu teman'.",
      "BUKAN KUNCI: まちましょうか menawarkan diri menunggu."
    ]
  },
  "b14-92": {
    qa: "あけます → batang あけ + ましょうか menawarkan diri membuka pintu.",
    oe: [
      "BUKAN KUNCI: ドアを あけて ください adalah permintaan 'tolong buka pintunya'.",
      "KUNCI: ドアを あけましょうか berarti 'mau saya bukakan pintunya?'.",
      "BUKAN KUNCI: ドアを しめましょうか berarti menawarkan diri menutup pintu.",
      "BUKAN KUNCI: ドアを あけて いますか menanyakan apakah pintunya sedang dibuka."
    ]
  },
  "b14-93": {
    qa: "Alat atau aksara memakai で; かきます → かいて ください.",
    oe: [
      "KUNCI: ここに カタカナで なまえを かいて ください berarti 'tolong tulis nama di sini dengan katakana'.",
      "BUKAN KUNCI: カタカナを なまえに keliru karena カタカナ adalah alat, ditandai で.",
      "BUKAN KUNCI: かって ください keliru karena かって berasal dari かいます (membeli).",
      "BUKAN KUNCI: かきましょうか menawarkan diri menulis, bukan meminta."
    ]
  },
  "b14-94": {
    qa: "もう すこし ゆっくり = sedikit lebih pelan; はなして ください = tolong bicara.",
    oe: [
      "SALAH: 'segera pergi' tidak ada dalam kalimat ini.",
      "SALAH: もう いちど berarti 'sekali lagi', bukan もう すこし.",
      "SALAH: Kalimat ini adalah permintaan, bukan pernyataan sedang berbicara.",
      "BENAR: もう すこし ゆっくり はなして ください berarti 'tolong bicara sedikit lebih pelan'."
    ]
  },
  "b14-95": {
    qa: "もう いっかい = sekali lagi; きて ください = tolong datang.",
    oe: [
      "SALAH: この じむしょへ きて ください berarti datang ke kantor ini, bukan pergi ke kantor itu.",
      "SALAH: Kalimat ini meminta orang lain datang, bukan menyatakan pembicara akan datang.",
      "BENAR: あした もう いっかい この じむしょへ きて ください berarti 'besok tolong datang sekali lagi ke kantor ini'.",
      "SALAH: Kalimat ini bukan tawaran mengantar."
    ]
  },
  "b14-96": {
    qa: "もちます (ち → って) + ください = tolong pegang atau bawakan.",
    oe: [
      "SALAH: もちましょうか menawarkan diri membawakan, bukan meminta.",
      "BENAR: この にもつを もって ください berarti 'tolong pegang atau bawakan barang ini'.",
      "SALAH: もって います berarti 'sedang membawa', bukan permintaan.",
      "SALAH: Kalimat ini meminta sekarang, bukan nanti."
    ]
  },
  "b14-97": {
    qa: "Siswa diminta menulis nama lalu menjawab soal nomor 1 sampai 10.",
    oe: [
      "BENAR: なまえを かいて ください lalu 1ばんから 10ばんまで こたえを かいて ください.",
      "SALAH: Menulis nama tetap diminta, dan soal harus dijawab, bukan hanya dibaca.",
      "SALAH: Tidak ada permintaan menulis alamat atau mengumpulkan kertas.",
      "SALAH: Instruksi ditujukan kepada siswa, bukan membantu teman."
    ]
  },
  "b14-98": {
    qa: "Menerima permintaan tolong dengan ramah dijawab はい、いいですよ.",
    oe: [
      "SALAH: あれ？ menyatakan heran, bukan menyetujui permintaan.",
      "SALAH: おつりです berarti 'ini uang kembalian', tidak nyambung.",
      "SALAH: けっこうです justru menolak dengan halus.",
      "BENAR: はい、いいですよ berarti 'ya, boleh / tentu saja'."
    ]
  },
  "b14-99": {
    qa: "さあ dipakai untuk mengajak memulai pelajaran bersama.",
    oe: [
      "SALAH: あれ menyatakan heran, bukan mengajak memulai.",
      "SALAH: すぐ berarti 'segera', bukan kata pembuka ajakan.",
      "SALAH: あとで berarti 'nanti', tidak cocok membuka pelajaran.",
      "BENAR: さあ、きょうの べんきょうを はじめましょう berarti 'nah, mari mulai pelajaran hari ini'."
    ]
  },
  "b14-100": {
    qa: "Memberi petunjuk arah memakai へ + まがって ください.",
    oe: [
      "SALAH: まがって います menyatakan sedang belok, bukan petunjuk.",
      "BENAR: あの しんごうを みぎへ まがって ください berarti 'tolong belok kanan di lampu itu'.",
      "SALAH: まがりましょうか menawarkan diri belok, bukan memberi petunjuk.",
      "SALAH: まがりて ください keliru karena り harus berubah menjadi って."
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
  if (!/^b14-\d+$/.test(key)) {
    errors.push(`${key}: id bukan bab 14`);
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
