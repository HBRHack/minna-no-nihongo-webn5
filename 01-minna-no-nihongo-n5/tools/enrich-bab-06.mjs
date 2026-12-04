import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const dataDir = join(root, "web", "data", "bank");
const file = join(dataDir, "bab-06.json");

const FURIGANA_PAIR_RE = /([0-9０-９,]*[\u4e00-\u9faf々ヶ]+)\[([\u3040-\u309f\u30a0-\u30ffー]+)\]/g;

function findBareKanji(str) {
  const stripped = String(str || "").replace(FURIGANA_PAIR_RE, "");
  return stripped.match(/[\u4e00-\u9faf々ヶ]+/g);
}

const DATA = {
  "b6-05": {
    qa: "Olahraga dan permainan memakai を bersama します.",
    oe: [
      "BENAR: テニスを します = 'bermain tenis'.",
      "SALAH: で menandai tempat/alat.",
      "SALAH: が menandai subjek.",
      "SALAH: と berarti 'bersama'."
    ]
  },
  "b6-06": {
    qa: "で menandai tempat terjadinya aksi aktif.",
    oe: [
      "SALAH: を menandai objek.",
      "SALAH: に menandai waktu/keberadaan.",
      "BENAR: しょくどうで たべます = 'makan di kantin'.",
      "SALAH: へ menandai arah."
    ]
  },
  "b6-07": {
    qa: "Membaca adalah aksi aktif, jadi tempatnya ditandai で.",
    oe: [
      "SALAH: を menandai objek (ほん).",
      "BENAR: としょかんで よみます = 'membaca di perpustakaan'.",
      "SALAH: に menandai keberadaan, bukan tempat aksi.",
      "SALAH: が menandai subjek."
    ]
  },
  "b6-08": {
    qa: "で menandai tempat aksi membeli.",
    oe: [
      "SALAH: と berarti 'bersama'.",
      "SALAH: に menandai keberadaan/waktu.",
      "BENAR: スーパーで かいます = 'membeli di supermarket'.",
      "SALAH: へ menandai arah."
    ]
  },
  "b6-09": {
    qa: "Mengambil foto adalah aksi aktif, jadi tempatnya ditandai で.",
    oe: [
      "SALAH: に menandai keberadaan.",
      "SALAH: へ menandai arah.",
      "BENAR: にわで とりました = 'mengambil foto di halaman'.",
      "SALAH: を menandai objek."
    ]
  },
  "b6-10": {
    qa: "Kata kerja あいます memakai に untuk orang yang ditemui.",
    oe: [
      "SALAH: を tidak dipakai pada あいます.",
      "SALAH: へ menandai arah.",
      "SALAH: で menandai tempat (えきで sudah memakainya).",
      "BENAR: ミラーさんに あいました = 'bertemu Sdr. Miller'."
    ]
  },
  "b6-11": {
    qa: "Orang yang ditemui ditandai に, bukan を.",
    oe: [
      "SALAH: へ menandai arah.",
      "SALAH: を tidak dipakai pada あいます.",
      "SALAH: で menandai tempat.",
      "BENAR: ともだちに あいます = 'bertemu teman'."
    ]
  },
  "b6-12": {
    qa: "なにも + bentuk negatif = 'tidak ... apa pun'.",
    oe: [
      "SALAH: なんも bukan bentuk baku di sini.",
      "BENAR: なにも たべませんでした = 'tidak makan apa pun'.",
      "SALAH: なにか berarti 'sesuatu' (positif).",
      "SALAH: なにを menanyakan objek, bukan penyangkalan."
    ]
  },
  "b6-13": {
    qa: "Sebelum partikel を dipakai なに, bukan なん.",
    oe: [
      "SALAH: なんを salah; sebelum を dipakai なに.",
      "BENAR: なにを たべますか = 'makan apa?'.",
      "SALAH: なにに menanyakan tujuan/waktu.",
      "SALAH: なにが menandai subjek."
    ]
  },
  "b6-14": {
    qa: "を menandai objek langsung: たばこを すいます.",
    oe: [
      "SALAH: に menandai waktu/tujuan.",
      "SALAH: で menandai tempat/alat.",
      "BENAR: たばこを すいます = 'merokok'.",
      "SALAH: が menandai subjek."
    ]
  },
  "b6-15": {
    qa: "Negatif sopan dari たべます adalah たべません.",
    oe: [
      "SALAH: たべませんでした negatif lampau.",
      "BENAR: たべません = negatif non-lampau.",
      "SALAH: たべました positif lampau.",
      "SALAH: たべます positif non-lampau."
    ]
  },
  "b6-16": {
    qa: "Lampau sopan dari たべます adalah たべました.",
    oe: [
      "SALAH: たべます non-lampau.",
      "SALAH: たべません negatif.",
      "SALAH: たべませんでした negatif lampau.",
      "BENAR: たべました = lampau positif."
    ]
  },
  "b6-17": {
    qa: "Lampau negatif sopan dari たべます adalah たべませんでした.",
    oe: [
      "SALAH: たべます positif non-lampau.",
      "BENAR: たべませんでした = lampau negatif.",
      "SALAH: たべました positif lampau.",
      "SALAH: たべません negatif non-lampau."
    ]
  },
  "b6-18": {
    qa: "Bentuk ajakan 'ayo' dibentuk ます → ましょう.",
    oe: [
      "SALAH: のみません negatif.",
      "SALAH: のみました lampau positif.",
      "SALAH: のみませんか adalah pertanyaan ajakan, bukan 'ayo'.",
      "BENAR: のみましょう = 'ayo minum'."
    ]
  },
  "b6-19": {
    qa: "Ajakan sopan 'maukah' memakai V-ませんか.",
    oe: [
      "SALAH: のみましょう berarti 'ayo minum'.",
      "BENAR: のみませんか = 'maukah minum?'.",
      "SALAH: のみましたか menanyakan lampau.",
      "SALAH: のみません hanyalah negatif."
    ]
  },
  "b6-20": {
    qa: "みます → みましょう (ayo menonton).",
    oe: [
      "SALAH: みません negatif.",
      "SALAH: みます non-lampau.",
      "BENAR: みましょう = 'ayo menonton'.",
      "SALAH: みました lampau positif."
    ]
  },
  "b6-21": {
    qa: "かいます → かいましょう (ayo membeli).",
    oe: [
      "SALAH: かいました lampau positif.",
      "SALAH: かいません negatif.",
      "SALAH: かいます non-lampau.",
      "BENAR: かいましょう = 'ayo membeli'."
    ]
  },
  "b6-22": {
    qa: "きます → きましょう (ayo datang).",
    oe: [
      "BENAR: きましょう = 'ayo datang'.",
      "SALAH: きません negatif.",
      "SALAH: きました lampau positif.",
      "SALAH: きます non-lampau."
    ]
  },
  "b6-33": {
    qa: "Sebelum です dipakai なん: なんですか.",
    oe: [
      "SALAH: だれ menanyakan orang.",
      "SALAH: どこ menanyakan tempat.",
      "SALAH: なに dipakai sebelum partikel, bukan sebelum です.",
      "BENAR: なんですか menanyakan benda."
    ]
  },
  "b6-34": {
    qa: "Sebelum の dipakai なん: なんの ほん.",
    oe: [
      "BENAR: なんの ほん = 'buku apa'.",
      "SALAH: だれの menanyakan pemilik.",
      "SALAH: どこの menanyakan asal.",
      "SALAH: なにの salah; sebelum の dipakai なん."
    ]
  },
  "b6-35": {
    qa: "Sebelum partikel を dipakai なに: なにを しますか.",
    oe: [
      "SALAH: なんが salah; sebelum が dipakai なに.",
      "BENAR: なにを しますか = 'melakukan apa?'.",
      "SALAH: なにが menandai subjek.",
      "SALAH: なんを salah; sebelum を dipakai なに."
    ]
  },
  "b6-36": {
    qa: "なに dipakai sebelum を: なにを かいましたか.",
    oe: [
      "SALAH: なにが menandai subjek.",
      "SALAH: なんを salah; sebelum を dipakai なに.",
      "BENAR: なにを かいましたか = 'membeli apa?'.",
      "SALAH: なにに menanyakan tujuan/waktu."
    ]
  },
  "b6-37": {
    qa: "なんの ほん menanyakan isi atau tema buku.",
    oe: [
      "BENAR: これは なんの ほんですか menggunakan なんの ほん yang berarti 'buku tentang apa?'.",
      "SALAH: 'yang mana' memakai どの.",
      "SALAH: 'siapa' memakai だれの.",
      "SALAH: harga memakai いくら."
    ]
  },
  "b6-38": {
    qa: "V-ませんか adalah ajakan sopan 'maukah ~?', bukan larangan.",
    oe: [
      "SALAH: bentuk lampau negatif, bukan ajakan.",
      "SALAH: bukan larangan; larangan memakai ないでください.",
      "BENAR: いっしょに (bersama) + コーヒーを のみませんか (maukah minum kopi?) berarti ajakan sopan.",
      "SALAH: subjeknya 'kita', bukan 'saya'."
    ]
  },
  "b6-39": {
    qa: "Ajakan sopan 'maukah' memakai V-ませんか.",
    oe: [
      "SALAH: いきません hanyalah negatif.",
      "SALAH: いきましょう berarti 'ayo pergi' (ajakan langsung).",
      "BENAR: いきませんか = 'maukah pergi?'.",
      "SALAH: いきましたか menanyakan lampau."
    ]
  },
  "b6-40": {
    qa: "Tempat aksi memakai で dan ajakan sopan memakai ませんか.",
    oe: [
      "BENAR: しょくどうで ... たべませんか = 'maukah makan di kantin?'.",
      "SALAH: たべません hanyalah negatif.",
      "SALAH: しょくどうに salah; tempat aksi memakai で.",
      "SALAH: たべましょう berarti 'ayo makan', bukan 'maukah'."
    ]
  },
  "b6-41": {
    qa: "V-ましょう menyatakan ajakan langsung 'ayo ~'.",
    oe: [
      "SALAH: 'maukah' memakai ませんか.",
      "SALAH: ました menyatakan lampau.",
      "SALAH: ましょう menyatakan ajakan ('ayo'), bukan larangan.",
      "BENAR: やすみましょう = 'ayo istirahat'."
    ]
  },
  "b6-42": {
    qa: "Persetujuan atas ませんか dijawab dengan ましょう.",
    oe: [
      "BENAR: ええ、のみましょう = 'Ya, ayo minum'.",
      "SALAH: のみません negatif, bukan persetujuan.",
      "SALAH: のみませんでした negatif lampau.",
      "SALAH: のみました menyatakan sudah minum."
    ]
  },
  "b6-43": {
    qa: "Ajakan langsung memakai ましょう dan tempat aksi memakai で.",
    oe: [
      "SALAH: うちに salah; tempat aksi memakai で.",
      "SALAH: みました adalah lampau, bukan ajakan.",
      "BENAR: うちで ... みましょう = 'ayo menonton di rumah saya'.",
      "SALAH: みます hanyalah non-lampau, bukan ajakan."
    ]
  },
  "b6-44": {
    qa: "Tempat aksi memakai で dan それから berarti 'setelah itu'.",
    oe: [
      "SALAH: デパートに salah; tempat aksi memakai で.",
      "SALAH: しかし berarti 'tetapi', tidak menyatakan urutan.",
      "SALAH: いつも berarti 'selalu', tidak menyatakan urutan.",
      "BENAR: デパートで ... それから ... = 'beli sepatu, setelah itu nonton'."
    ]
  },
  "b6-45": {
    qa: "Tempat aksi ditanyakan dengan どこで.",
    oe: [
      "SALAH: どこに menanyakan tujuan/keberadaan.",
      "SALAH: なにで menanyakan alat.",
      "SALAH: だれで bukan kata tanya yang sah.",
      "BENAR: どこで かいますか = 'membeli di mana?'."
    ]
  },
  "b6-46": {
    qa: "Orang yang ditemui ditanyakan dengan だれに.",
    oe: [
      "SALAH: なにに menanyakan benda/tujuan.",
      "SALAH: どこに menanyakan tempat/keberadaan.",
      "SALAH: だれを tidak dipakai pada あいます.",
      "BENAR: だれに あいましたか = 'bertemu siapa?'."
    ]
  },
  "b6-47": {
    qa: "なにも + bentuk negatif menyatakan 'tidak ... apa pun'.",
    oe: [
      "BENAR: けさ (tadi pagi) + なにも + bentuk negatif lampau たべませんでした berarti 'tidak makan apa pun'.",
      "SALAH: なにを menanyakan objek, bukan penyangkalan.",
      "SALAH: たべました positif, bertentangan dengan なにも.",
      "SALAH: なんも bukan bentuk baku di sini."
    ]
  },
  "b6-48": {
    qa: "えきで = di stasiun; しんぶんを かいました = membeli koran.",
    oe: [
      "SALAH: えき berarti stasiun, bukan sekolah.",
      "SALAH: しんぶん berarti koran, bukan majalah.",
      "BENAR: えきで (di stasiun) + しんぶんを (koran) + かいました (membeli, lampau) cocok seluruhnya.",
      "SALAH: かいました berarti membeli, bukan membaca."
    ]
  },
  "b6-49": {
    qa: "Partikel を ditulis wo tetapi dibaca o.",
    oe: [
      "SALAH: e adalah bacaan partikel へ.",
      "BENAR: partikel を dibaca o.",
      "SALAH: wo adalah tulisan, bukan bunyi yang diucapkan.",
      "SALAH: wa adalah bacaan partikel は."
    ]
  },
  "b6-50": {
    qa: "Tempat aksi memakai で, objek memakai を, ajakan memakai ましょう.",
    oe: [
      "BUKAN KUNCI: ほんが salah; objek kata kerja memakai partikel を.",
      "KUNCI: としょかんで (tempat aksi で) + ほんを (objek を) + よみましょう (ajakan ましょう) semuanya tepat.",
      "BUKAN KUNCI: よむましょう tidak sah; bentuk ajakan dari よみます adalah よみましょう.",
      "BUKAN KUNCI: としょかんに salah; tempat aksi memakai partikel で."
    ]
  },
  "b6-23": {
    qa: "たべます berarti makan.",
    oe: [
      "BENAR: たべます berarti makan.",
      "SALAH: 'melihat' adalah みます, bukan たべます.",
      "SALAH: 'minum' adalah のみます, bukan たべます.",
      "SALAH: 'membaca' adalah よみます, bukan たべます."
    ]
  },
  "b6-24": {
    qa: "のみます berarti minum.",
    oe: [
      "SALAH: 'makan' adalah たべます, bukan のみます.",
      "BENAR: のみます berarti minum.",
      "SALAH: 'menghisap' adalah すいます, bukan のみます.",
      "SALAH: 'membeli' adalah かいます, bukan のみます."
    ]
  },
  "b6-25": {
    qa: "すいます berarti menghisap (misalnya たばこを すいます).",
    oe: [
      "BENAR: すいます berarti menghisap (rokok).",
      "SALAH: 'mendengar' adalah ききます, bukan すいます.",
      "SALAH: 'minum' adalah のみます, bukan すいます.",
      "SALAH: 'menulis' adalah かきます, bukan すいます."
    ]
  },
  "b6-26": {
    qa: "みます berarti melihat atau menonton.",
    oe: [
      "SALAH: 'mendengar' adalah ききます, bukan みます.",
      "SALAH: 'menulis' adalah かきます, bukan みます.",
      "SALAH: 'membaca' adalah よみます, bukan みます.",
      "BENAR: みます berarti melihat atau menonton."
    ]
  },
  "b6-27": {
    qa: "ききます berarti mendengar.",
    oe: [
      "SALAH: 'berbicara' adalah はなします, bukan ききます.",
      "BENAR: ききます berarti mendengar.",
      "SALAH: 'melihat' adalah みます, bukan ききます.",
      "SALAH: 'membaca' adalah よみます, bukan ききます."
    ]
  },
  "b6-28": {
    qa: "よみます berarti membaca.",
    oe: [
      "SALAH: 'mengambil' adalah とります, bukan よみます.",
      "SALAH: 'membeli' adalah かいます, bukan よみます.",
      "BENAR: よみます berarti membaca.",
      "SALAH: 'menulis' adalah かきます, bukan よみます."
    ]
  },
  "b6-29": {
    qa: "かきます berarti menulis.",
    oe: [
      "SALAH: 'mendengar' adalah ききます, bukan かきます.",
      "SALAH: 'bertemu' adalah あいます, bukan かきます.",
      "SALAH: 'membaca' adalah よみます, bukan かきます.",
      "BENAR: かきます berarti menulis."
    ]
  },
  "b6-30": {
    qa: "かいます berarti membeli.",
    oe: [
      "SALAH: 'mengambil' adalah とります, bukan かいます.",
      "BENAR: かいます berarti membeli.",
      "SALAH: 'meminjam' adalah かります, bukan かいます.",
      "SALAH: 'menjual' adalah うります, bukan かいます."
    ]
  },
  "b6-31": {
    qa: "とります berarti mengambil (misalnya foto: しゃしんを とります).",
    oe: [
      "BENAR: とります berarti mengambil (foto).",
      "SALAH: 'menulis' adalah かきます, bukan とります.",
      "SALAH: 'bertemu' adalah あいます, bukan とります.",
      "SALAH: 'membeli' adalah かいます, bukan とります."
    ]
  },
  "b6-32": {
    qa: "あいます berarti bertemu (orang yang ditemui memakai partikel に).",
    oe: [
      "SALAH: 'pulang' adalah かえります, bukan あいます.",
      "SALAH: 'makan' adalah たべます, bukan あいます.",
      "BENAR: あいます berarti bertemu.",
      "SALAH: 'pergi' adalah いきます, bukan あいます."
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
  if (!/^b6-\d+$/.test(key)) {
    errors.push(`${key}: id bukan bab 06`);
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
