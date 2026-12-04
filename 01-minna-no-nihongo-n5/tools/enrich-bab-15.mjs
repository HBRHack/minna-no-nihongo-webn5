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
  "b15-16": {
    qa: "あけます Kelompok II, jadi あけて + も いいですか.",
    oe: [
      "SALAH: あけます Kelompok II, bentuk-て-nya あけて, bukan あけって.",
      "SALAH: あけては membentuk larangan ～ては いけません, tidak cocok dengan いいですか.",
      "SALAH: あきても berasal dari あきます (terbuka), bukan kata kerja yang diminta.",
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
      "BENAR: きむらさんを しって いますか berarti apakah Anda mengenal Sdr. Kimura."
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
      "BENAR: ～ては いけません berarti tidak boleh makan di sini.",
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
      "BENAR: しりません berarti tidak tahu alamatnya."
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
      "SALAH: いいえ、すわりません menolak, bukan mengizinkan.",
      "BENAR: ええ、いいですよ。どうぞ。 adalah izin yang ramah.",
      "SALAH: ええ + すわっては いけません bertentangan: setuju tetapi melarang.",
      "SALAH: しりません berarti tidak tahu, tidak menjawab permintaan izin."
    ]
  },
  "b15-44": {
    qa: "Penolakan izin secara halus memakai ちょっと…….",
    oe: [
      "BENAR: すみません、ちょっと…… menolak dengan halus.",
      "SALAH: いいですよ justru mengizinkan.",
      "SALAH: どうぞ justru mempersilakan.",
      "SALAH: しりません tidak relevan dengan permintaan izin."
    ]
  },
  "b15-46": {
    qa: "おきます (meletakkan) Kelompok I, jadi おいて.",
    oe: [
      "SALAH: おきて berasal dari おきます (bangun tidur) Kelompok II.",
      "BENAR: おきます (meletakkan) Kelompok I, き menjadi いて.",
      "SALAH: おって bukan bentuk-て dari おきます.",
      "SALAH: おいで bukan bentuk-て yang diminta."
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
  "b15-54": {
    qa: "すみます Kelompok I, み berubah menjadi んで.",
    oe: [
      "BENAR: すみます Kelompok I, み menjadi んで, lalu います.",
      "SALAH: すって berasal dari すいます (merokok), bukan すみます.",
      "SALAH: すいて berasal dari すきます (kosong), bukan すみます.",
      "SALAH: すみて tidak mengubah み menjadi んで."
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
      "SALAH: けいては bukan bentuk-て dari けします."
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
      "SALAH: おっては bukan bentuk yang benar untuk おきます.",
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
      "SALAH: おっては bukan bentuk yang benar untuk おきます.",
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
      "SALAH: すみって salah; すみます bukan Kelompok I berakhiran り.",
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
      "BENAR: けっこんして いません berarti belum menikah.",
      "SALAH: けっこんして ありません bukan bentuk negatif yang valid.",
      "SALAH: しりません berarti tidak tahu, tidak menjawab status pernikahan."
    ]
  },
  "b15-76": {
    qa: "Bentuk negatif dari しって います adalah しりません.",
    oe: [
      "BENAR: しりません adalah bentuk negatif khusus dari しって います.",
      "SALAH: しって いません salah; bentuk negatifnya wajib しりません.",
      "SALAH: しって ありません bukan bentuk negatif yang valid.",
      "SALAH: しりて いません salah konjugasi."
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
      "SALAH: おっては bukan bentuk yang benar untuk おきます.",
      "BENAR: おきます (meletakkan) Kelompok I, き menjadi いて, lalu + は いけません.",
      "SALAH: おいても menyatakan izin, bukan larangan."
    ]
  },
  "b15-88": {
    qa: "つけます Kelompok II, jadi つけても いいですか.",
    oe: [
      "BENAR: つけます Kelompok II, つけて + も いいですか.",
      "SALAH: つけては いけませんか menanyakan larangan, bukan meminta izin.",
      "SALAH: つけって ください salah konjugasi.",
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
      "BENAR: かぞくと + インドネシアに + すんで います.",
      "SALAH: すみます berarti akan tinggal, bukan keadaan sekarang."
    ]
  },
  "b15-91": {
    qa: "Tidak tahu wajib memakai しりません.",
    oe: [
      "SALAH: しって いません salah; negatif しって います adalah しりません.",
      "BENAR: しりません berarti tidak tahu nomor telepon.",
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
      "BENAR: あには しやくしょで はたらいて います berarti kakak laki-laki bekerja di balai kota.",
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
      "SALAH: すみません、ちょっと…… tidak relevan.",
      "BENAR: インドネシアに います menjawab tempat keberadaan keluarga sendiri."
    ]
  },
  "b15-98": {
    qa: "Menolak dengan alasan memakai ちょっと…….",
    oe: [
      "SALAH: いいですよ justru mengizinkan.",
      "SALAH: どうぞ justru mempersilakan.",
      "BENAR: ちょっと…… menolak dengan halus karena sedang dipakai.",
      "SALAH: しりません tidak relevan dengan permintaan izin."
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

const targets = data.filter(
  (q) => !String(q.badge || "").includes("Kosakata") && !isComplete(q)
);
const missing = targets.filter((q) => !DATA[q.id]);
if (missing.length) {
  errors.push(`soal non-kosakata belum tercakup: ${missing.map((q) => q.id).join(", ")}`);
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
