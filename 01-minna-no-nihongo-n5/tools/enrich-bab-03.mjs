import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const dataDir = join(root, "web", "data", "bank");
const file = join(dataDir, "bab-03.json");

const FURIGANA_PAIR_RE = /([0-9０-９,]*[\u4e00-\u9faf々ヶ]+)\[([\u3040-\u309f\u30a0-\u30ffー]+)\]/g;

function findBareKanji(str) {
  const stripped = String(str || "").replace(FURIGANA_PAIR_RE, "");
  return stripped.match(/[\u4e00-\u9faf々ヶ]+/g);
}

const DATA = {
  "b3-15": {
    qa: "いくら menanyakan harga.",
    oe: [
      "BENAR: いくらですか menanyakan harga.",
      "SALAH: どこ menanyakan tempat.",
      "SALAH: どちら menanyakan pilihan/arah secara sopan.",
      "SALAH: なんがい bukan kata tanya yang sah."
    ]
  },
  "b3-16": {
    qa: "は menandai ここ sebagai topik kalimat.",
    oe: [
      "SALAH: の menghubungkan kata benda, bukan menandai topik.",
      "SALAH: か membentuk pertanyaan.",
      "BENAR: ここは menandai 'di sini' sebagai topik.",
      "SALAH: も berarti 'juga', padahal tidak ada pembanding."
    ]
  },
  "b3-17": {
    qa: "N1 の N2 menyatakan asal produk: にほんの カメラ.",
    oe: [
      "SALAH: は menandai topik.",
      "SALAH: も berarti 'juga'.",
      "BENAR: にほんの カメラ = kamera buatan Jepang.",
      "SALAH: か membentuk pertanyaan."
    ]
  },
  "b3-18": {
    qa: "も menggantikan は untuk 'juga'.",
    oe: [
      "SALAH: の menyatakan milik/asal.",
      "SALAH: か membentuk pertanyaan.",
      "BENAR: ここも = 'di sini juga', predikatnya sama.",
      "SALAH: は hanya topik, tidak menambahkan 'juga'."
    ]
  },
  "b3-19": {
    qa: "か di akhir kalimat membentuk pertanyaan.",
    oe: [
      "SALAH: も berarti 'juga'.",
      "SALAH: の menyatakan milik/asal.",
      "BENAR: か mengubah pernyataan menjadi pertanyaan.",
      "SALAH: は menandai topik."
    ]
  },
  "b3-20": {
    qa: "は menandai topik yang ditanyakan.",
    oe: [
      "SALAH: の menyatakan milik.",
      "SALAH: も berarti 'juga'.",
      "SALAH: か membentuk pertanyaan, tetapi どこ sudah menjadi kata tanya.",
      "BENAR: わたしの へやは menandai kamar saya sebagai topik."
    ]
  },
  "b3-21": {
    qa: "も menunjukkan predikat yang sama: kantor juga di sana.",
    oe: [
      "SALAH: の menyatakan milik/asal.",
      "BENAR: じむしょも あそこです = 'kantor juga di sana'.",
      "SALAH: は tidak menyatakan 'juga'.",
      "SALAH: か membentuk pertanyaan."
    ]
  },
  "b3-22": {
    qa: "どこの N menanyakan asal produk.",
    oe: [
      "SALAH: も berarti 'juga'.",
      "SALAH: は menandai topik.",
      "BENAR: どこの かばん = tas buatan mana.",
      "SALAH: か membentuk pertanyaan, bukan penghubung asal."
    ]
  },
  "b3-23": {
    qa: "か di akhir kalimat menjadikannya pertanyaan.",
    oe: [
      "SALAH: も berarti 'juga'.",
      "SALAH: の menyatakan milik/asal.",
      "SALAH: は menandai topik.",
      "BENAR: そこです か menjadi 'apakah di situ?'."
    ]
  },
  "b3-24": {
    qa: "は menandai こちら sebagai topik.",
    oe: [
      "SALAH: か membentuk pertanyaan.",
      "SALAH: の menyatakan milik.",
      "SALAH: も berarti 'juga'.",
      "BENAR: こちらは menandai 'sebelah sini' sebagai topik."
    ]
  },
  "b3-25": {
    qa: "も dipakai karena predikatnya sama: いっかいです.",
    oe: [
      "SALAH: は tidak menyatakan 'juga'.",
      "SALAH: か membentuk pertanyaan.",
      "SALAH: の menyatakan milik.",
      "BENAR: きょうしつも いっかいです = 'ruang kelas juga di lantai satu'."
    ]
  },
  "b3-26": {
    qa: "の menghubungkan negara asal dengan produknya.",
    oe: [
      "SALAH: は menandai topik.",
      "BENAR: ドイツの くるま = mobil buatan Jerman.",
      "SALAH: も berarti 'juga'.",
      "SALAH: か membentuk pertanyaan."
    ]
  },
  "b3-27": {
    qa: "か mengubah pernyataan menjadi pertanyaan.",
    oe: [
      "SALAH: の menyatakan milik.",
      "SALAH: も berarti 'juga'.",
      "SALAH: は menandai topik.",
      "BENAR: しょくどうです か = 'apakah kantin?'."
    ]
  },
  "b3-28": {
    qa: "Pola N は Tempat です menempatkan きょうしつ sebagai topik.",
    oe: [
      "BENAR: きょうしつは ここです = 'ruang kelas ada di sini'.",
      "SALAH: も berarti 'juga'.",
      "SALAH: か membentuk pertanyaan.",
      "SALAH: の menyatakan milik."
    ]
  },
  "b3-29": {
    qa: "の menghubungkan asal dengan produk: インドネシアの コーヒー.",
    oe: [
      "BENAR: インドネシアの コーヒー = kopi dari Indonesia.",
      "SALAH: は menandai topik.",
      "SALAH: か membentuk pertanyaan.",
      "SALAH: も berarti 'juga'."
    ]
  },
  "b3-30": {
    qa: "も menggantikan は ketika predikatnya sama.",
    oe: [
      "SALAH: か membentuk pertanyaan.",
      "SALAH: は tidak menyatakan 'juga'.",
      "SALAH: の menyatakan milik.",
      "BENAR: あそこも きょうしつです = 'di sana juga ruang kelas'."
    ]
  },
  "b3-31": {
    qa: "こちら adalah bentuk sopan dari ここ.",
    oe: [
      "SALAH: あちら adalah sopan dari あそこ ('di sana').",
      "BENAR: こちら = 'sebelah sini (sopan)'.",
      "SALAH: そちら adalah sopan dari そこ ('di situ').",
      "SALAH: どちら = 'sebelah mana (sopan)'."
    ]
  },
  "b3-32": {
    qa: "そちら adalah bentuk sopan dari そこ.",
    oe: [
      "BENAR: そちら = 'sebelah situ (sopan)'.",
      "SALAH: どちら = 'sebelah mana'.",
      "SALAH: あちら = 'sebelah sana'.",
      "SALAH: こちら = 'sebelah sini'."
    ]
  },
  "b3-33": {
    qa: "あちら adalah bentuk sopan dari あそこ.",
    oe: [
      "BENAR: あちら = 'sebelah sana (sopan)'.",
      "SALAH: どちら = 'sebelah mana'.",
      "SALAH: こちら = 'sebelah sini'.",
      "SALAH: そちら = 'sebelah situ'."
    ]
  },
  "b3-34": {
    qa: "どちら adalah bentuk sopan dari どこ.",
    oe: [
      "SALAH: だれ = 'siapa'.",
      "SALAH: どれ = 'yang mana (benda)'.",
      "BENAR: どちら = 'sebelah mana (sopan)'.",
      "SALAH: どこ adalah bentuk biasa, bukan sopan."
    ]
  },
  "b3-35": {
    qa: "あちら adalah bentuk sopan dari あそこ.",
    oe: [
      "SALAH: あれ adalah kata tunjuk benda, bukan tempat.",
      "SALAH: あの wajib diikuti kata benda; あの です tidak sah.",
      "BENAR: トイレは あちらです = bentuk sopan 'toilet di sebelah sana'.",
      "SALAH: あそこです benar tetapi kurang sopan dibanding あちら."
    ]
  },
  "b3-36": {
    qa: "Tempat memakai ここ, bukan これ.",
    oe: [
      "BENAR: ここは きょうしつです = 'Di sini adalah ruang kelas'.",
      "SALAH: あそこ berarti 'di sana' (jauh).",
      "SALAH: これ menunjuk benda, bukan tempat.",
      "SALAH: そこ berarti 'di situ' (dekat lawan bicara)."
    ]
  },
  "b3-37": {
    qa: "あそこ menunjukkan tempat yang jauh dari keduanya.",
    oe: [
      "BENAR: トイレは あそこです = 'Toilet ada di sana'.",
      "SALAH: そこ berarti 'di situ'.",
      "SALAH: ここ berarti 'di sini'.",
      "SALAH: どこ adalah kata tanya 'di mana'."
    ]
  },
  "b3-38": {
    qa: "おくには どちらですか adalah cara sopan menanyakan negara asal.",
    oe: [
      "SALAH: どこ kurang sopan untuk pola おくには.",
      "BENAR: どちら adalah bentuk sopan untuk menanyakan asal.",
      "SALAH: だれ menanyakan orang.",
      "SALAH: いくら menanyakan harga."
    ]
  },
  "b3-39": {
    qa: "かいしゃは どちらですか menanyakan nama perusahaan secara sopan.",
    oe: [
      "SALAH: どこ lebih menanyakan lokasi dan kurang sopan di pola ini.",
      "SALAH: いくら menanyakan harga.",
      "SALAH: なん menanyakan benda/isi.",
      "BENAR: どちら menanyakan nama perusahaan secara sopan."
    ]
  },
  "b3-40": {
    qa: "どちら dipakai untuk menanyakan nama sekolah/institusi secara sopan.",
    oe: [
      "BENAR: がっこうは どちらですか menanyakan nama sekolah.",
      "SALAH: どこ menanyakan lokasi dan kurang sopan di pola ini.",
      "SALAH: なに menanyakan benda.",
      "SALAH: だれ menanyakan orang."
    ]
  },
  "b3-41": {
    qa: "どこの N menanyakan negara atau merek pembuat.",
    oe: [
      "SALAH: いつの menanyakan waktu ('kapan').",
      "SALAH: だれの menanyakan pemilik.",
      "BENAR: どこの くるま = mobil buatan mana.",
      "SALAH: なんの menanyakan jenis/isi."
    ]
  },
  "b3-42": {
    qa: "Sebelum kata benda wajib どこの, bukan どこ.",
    oe: [
      "SALAH: だれの menanyakan pemilik.",
      "BENAR: どこの ワイン = wine dari mana.",
      "SALAH: なんの menanyakan jenis.",
      "SALAH: どこ tanpa の tidak boleh langsung diikuti kata benda."
    ]
  },
  "b3-43": {
    qa: "いくら menanyakan harga.",
    oe: [
      "SALAH: いくつ menanyakan jumlah/umur.",
      "SALAH: どこ menanyakan tempat.",
      "BENAR: いくらですか menanyakan harga.",
      "SALAH: なんがい bukan kata tanya yang sah."
    ]
  },
  "b3-44": {
    qa: "Karena jawabannya harga, kata tanyanya いくら.",
    oe: [
      "SALAH: どちら menanyakan pilihan/arah.",
      "SALAH: いくつ menanyakan jumlah.",
      "SALAH: だれ menanyakan orang.",
      "BENAR: いくらですか menanyakan harga."
    ]
  },
  "b3-45": {
    qa: "3.000 dibaca さんぜん dan 800 dibaca はっぴゃく.",
    oe: [
      "SALAH: はちひゃく salah; 800 dibaca はっぴゃく.",
      "SALAH: さんせん salah; 3.000 dibaca さんぜん.",
      "BENAR: さんぜん はっぴゃくえん = 3.800 yen.",
      "SALAH: さんせん dan はちひゃく keduanya salah."
    ]
  },
  "b3-46": {
    qa: "600 dibaca ろっぴゃく.",
    oe: [
      "SALAH: ろくびゃく salah; ratusan memakai ぴゃく.",
      "SALAH: ろくひゃく kurang tepat karena tidak memakai bunyi rangkap っ.",
      "SALAH: ろっびゃく salah; setelah っ bunyinya ぴ.",
      "BENAR: 600 = ろっぴゃく."
    ]
  },
  "b3-47": {
    qa: "8.000 dibaca はっせん.",
    oe: [
      "SALAH: はせん tidak ada.",
      "BENAR: 8.000 = はっせん.",
      "SALAH: はちせん salah; memakai bunyi rangkap っ.",
      "SALAH: やっせん salah; 8 dibaca はち pada bilangan ini."
    ]
  },
  "b3-48": {
    qa: "10.000 wajib memakai いちまん.",
    oe: [
      "SALAH: じゅうせん salah; 10.000 bukan sepuluh ribu dalam pola ini.",
      "BENAR: 10.000 = いちまんえん.",
      "SALAH: じゅうまん berarti 100.000.",
      "SALAH: いっせん berarti 1.000."
    ]
  },
  "b3-49": {
    qa: "ここ = di sini; わたしの へや = kamar saya.",
    oe: [
      "SALAH: 'di situ' adalah そこ.",
      "SALAH: tidak ada kata tanya どこ.",
      "BENAR: ここは わたしの へやです memakai ここ (di sini) + わたしの へや (kamar saya).",
      "SALAH: 'di sana' adalah あそこ."
    ]
  },
  "b3-50": {
    qa: "うけつけ = resepsionis; あそこ = di sana.",
    oe: [
      "BENAR: うけつけは どこですか menanyakan lokasi resepsionis dan あそこです menjawab 'di sana'.",
      "SALAH: あそこ bukan 'di sini'.",
      "SALAH: うけつけ bukan kantin.",
      "SALAH: どこ menanyakan tempat, bukan 'apa'."
    ]
  },
  "b3-05": {
    qa: "うけつけ berarti resepsionis (meja penerima tamu).",
    oe: [
      "BENAR: うけつけ berarti resepsionis.",
      "SALAH: 'kantor' adalah じむしょ, bukan うけつけ.",
      "SALAH: 'toilet' adalah トイレ atau おてあらい, bukan うけつけ.",
      "SALAH: 'ruang rapat' adalah かいぎしつ, bukan うけつけ."
    ]
  },
  "b3-06": {
    qa: "「kamar」 dalam bahasa Jepang adalah へや.",
    oe: [
      "SALAH: じむしょ berarti kantor, bukan kamar.",
      "SALAH: しょくどう berarti kantin/ruang makan, bukan kamar.",
      "SALAH: トイレ berarti toilet, bukan kamar.",
      "BENAR: へや berarti kamar."
    ]
  },
  "b3-07": {
    qa: "トイレ berarti toilet.",
    oe: [
      "SALAH: 'resepsionis' adalah うけつけ, bukan トイレ.",
      "BENAR: トイレ berarti toilet (bentuk halus: おてあらい).",
      "SALAH: 'kamar' adalah へや, bukan トイレ.",
      "SALAH: 'kantin' adalah しょくどう, bukan トイレ."
    ]
  },
  "b3-08": {
    qa: "ここ berarti di sini (dekat pembicara).",
    oe: [
      "SALAH: 'di sana' adalah あそこ, bukan ここ.",
      "BENAR: ここ berarti di sini (dekat pembicara).",
      "SALAH: 'di situ' adalah そこ, bukan ここ.",
      "SALAH: 'di mana' adalah どこ, bukan ここ."
    ]
  },
  "b3-09": {
    qa: "そこ berarti di situ (dekat lawan bicara).",
    oe: [
      "BENAR: そこ berarti di situ (dekat lawan bicara).",
      "SALAH: 'di sini' adalah ここ, bukan そこ.",
      "SALAH: 'di mana' adalah どこ, bukan そこ.",
      "SALAH: 'di sana' adalah あそこ, bukan そこ."
    ]
  },
  "b3-10": {
    qa: "あそこ berarti di sana (jauh dari pembicara dan lawan bicara).",
    oe: [
      "SALAH: 'di mana' adalah どこ, bukan あそこ.",
      "SALAH: 'di sini' adalah ここ, bukan あそこ.",
      "BENAR: あそこ berarti di sana (jauh dari keduanya).",
      "SALAH: 'di situ' adalah そこ, bukan あそこ."
    ]
  },
  "b3-11": {
    qa: "こちら berarti sebelah sini (bentuk sopan dari ここ).",
    oe: [
      "BENAR: こちら berarti sebelah sini (sopan).",
      "SALAH: 'sebelah situ (sopan)' adalah そちら, bukan こちら.",
      "SALAH: 'sebelah sana (sopan)' adalah あちら, bukan こちら.",
      "SALAH: 'sebelah mana (sopan)' adalah どちら, bukan こちら."
    ]
  },
  "b3-12": {
    qa: "「sebelah situ (sopan)」 adalah そちら.",
    oe: [
      "SALAH: こちら berarti sebelah sini (sopan).",
      "BENAR: そちら adalah bentuk sopan dari そこ yang berarti sebelah situ.",
      "SALAH: あちら berarti sebelah sana (sopan).",
      "SALAH: どちら berarti sebelah mana (sopan)."
    ]
  },
  "b3-13": {
    qa: "あちら berarti sebelah sana (bentuk sopan dari あそこ).",
    oe: [
      "BENAR: あちら berarti sebelah sana (sopan).",
      "SALAH: 'sebelah situ (sopan)' adalah そちら, bukan あちら.",
      "SALAH: 'sebelah sini (sopan)' adalah こちら, bukan あちら.",
      "SALAH: 'sebelah mana (sopan)' adalah どちら, bukan あちら."
    ]
  },
  "b3-14": {
    qa: "どちら berarti sebelah mana atau di mana (bentuk sopan dari どこ).",
    oe: [
      "SALAH: 'sebelah sini (sopan)' adalah こちら, bukan どちら.",
      "BENAR: どちら berarti sebelah mana (sopan) dan juga menanyakan asal/instansi secara halus.",
      "SALAH: 'berapa harganya' adalah いくら, bukan どちら.",
      "SALAH: 'di mana' bentuk biasa adalah どこ, bukan bentuk sopan どちら."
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
  if (!/^b3-\d+$/.test(key)) {
    errors.push(`${key}: id bukan bab 03`);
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
