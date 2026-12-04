import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const dataDir = join(root, "web", "data", "bank");
const file = join(dataDir, "bab-01.json");

const FURIGANA_PAIR_RE = /([0-9０-９,]*[\u4e00-\u9faf々ヶ]+)\[([\u3040-\u309f\u30a0-\u30ffー]+)\]/g;

function findBareKanji(str) {
  const stripped = String(str || "").replace(FURIGANA_PAIR_RE, "");
  return stripped.match(/[\u4e00-\u9faf々ヶ]+/g);
}

const DATA = {
  "b1-05": {
    qa: "どなた adalah bentuk sopan dari だれ, cocok untuk あのかた.",
    oe: [
      "SALAH: どこ menanyakan tempat ('di mana'), bukan orang.",
      "BENAR: どなた menanyakan orang secara sopan, sepadan dengan あのかた.",
      "SALAH: なんさい menanyakan umur, bukan identitas.",
      "SALAH: なに menanyakan benda ('apa'), bukan orang secara sopan."
    ]
  },
  "b1-06": {
    qa: "Umur 20 tahun dibaca はたち, bukan にじゅうさい.",
    oe: [
      "SALAH: はたつ bukan bacaan untuk 20歳[はたち].",
      "SALAH: にじゅうさい berarti 'dua puluh tahun' biasa, bukan bacaan khusus はたち.",
      "BENAR: 20歳[はたち] dibaca はたち.",
      "SALAH: にじゅっさい masih 'dua puluh tahun' biasa, bukan bacaan khusus はたち."
    ]
  },
  "b1-07": {
    qa: "そうです berarti 'ya, benar begitu' sebagai jawaban singkat.",
    oe: [
      "BENAR: そう + です membentuk そうです, jawaban 'ya, benar'.",
      "SALAH: どの adalah kata penunjuk 'yang mana', tidak membentuk jawaban.",
      "SALAH: あの adalah kata penunjuk 'itu', tidak cocok setelah はい.",
      "SALAH: なん berarti 'apa', tidak dipakai sebagai jawaban konfirmasi."
    ]
  },
  "b1-08": {
    qa: "Kalimat kata benda positif non-lampau ditutup です.",
    oe: [
      "SALAH: じゃありません adalah negatif, bertentangan dengan 'Saya adalah'.",
      "BENAR: です menutup kalimat positif kata benda.",
      "SALAH: でしたか adalah bentuk lampau tanya, tidak sesuai kalimat positif sekarang.",
      "SALAH: ません hanya menempel pada kata kerja, bukan kata benda."
    ]
  },
  "b1-09": {
    qa: "の menghubungkan institusi dengan orang: さくらだいがくの ワットさん.",
    oe: [
      "SALAH: は menandai topik, tidak menghubungkan universitas dengan orangnya.",
      "BENAR: の menghubungkan さくらだいがく dengan ワットさん.",
      "SALAH: を menandai objek, tidak dipakai untuk afiliasi.",
      "SALAH: も berarti 'juga', tidak menyatakan afiliasi."
    ]
  },
  "b1-10": {
    qa: "も dipakai saat predikatnya sama dengan kalimat sebelumnya ('juga').",
    oe: [
      "SALAH: に menandai waktu/tempat/tujuan, bukan 'juga'.",
      "SALAH: は hanya menandai topik, tidak menambahkan makna 'juga'.",
      "SALAH: の menyatakan milik, bukan 'juga'.",
      "BENAR: も menggantikan は untuk menyatakan 'Yan juga mahasiswa'."
    ]
  },
  "b1-11": {
    qa: "Negatif kata benda non-lampau memakai じゃありません.",
    oe: [
      "BENAR: じゃありません menyangkal ぎんこういん.",
      "SALAH: です justru positif, bertentangan dengan 'BUKAN'.",
      "SALAH: でした adalah positif lampau, bukan negatif.",
      "SALAH: ません menempel pada kata kerja, tidak pada kata benda."
    ]
  },
  "b1-12": {
    qa: "Profesi adalah kata benda, jadi positifnya ditutup です.",
    oe: [
      "SALAH: でした adalah lampau ('adalah dulu'), tidak sesuai konteks sekarang.",
      "SALAH: ません tidak bisa menempel pada kata benda.",
      "SALAH: じゃありません negatif, bertentangan dengan 'adalah'.",
      "BENAR: です menutup kalimat positif kata benda."
    ]
  },
  "b1-13": {
    qa: "Jawaban negatif lengkap: いいえ、せんせいじゃありません.",
    oe: [
      "SALAH: そうですか berarti 'oh, begitu ya', bukan jawaban menyangkal.",
      "BENAR: いいえ + せんせいじゃありません menyangkal bahwa saya guru.",
      "SALAH: せんせいですか adalah pertanyaan, bukan jawaban.",
      "SALAH: せんせいです justru mengiyakan, bertentangan dengan いいえ."
    ]
  },
  "b1-14": {
    qa: "そうです membenarkan pertanyaan kata benda.",
    oe: [
      "SALAH: そうじゃありません menyangkal, bertentangan dengan はい.",
      "BENAR: はい、そうです berarti 'ya, benar'.",
      "SALAH: そうですか adalah pertanyaan balik, bukan jawaban.",
      "SALAH: ちがいます berarti 'salah/tidak', bertentangan dengan はい."
    ]
  },
  "b1-15": {
    qa: "Nama ditanyakan dengan なん: おなまえは なんですか.",
    oe: [
      "BENAR: なん dipakai dalam pola おなまえは なんですか ('nama Anda apa').",
      "SALAH: だれ menanyakan orang, bukan nama; polanya bukan おなまえは だれですか.",
      "SALAH: どなた juga menanyakan orang secara sopan, bukan nama.",
      "SALAH: どこ menanyakan tempat, bukan nama."
    ]
  },
  "b1-16": {
    qa: "Umur orang yang dihormati ditanyakan dengan おいくつ.",
    oe: [
      "SALAH: なん menanyakan benda/isi, bukan umur.",
      "SALAH: だれ menanyakan orang, bukan umur.",
      "BENAR: おいくつ adalah bentuk sopan untuk menanyakan umur.",
      "SALAH: いくら menanyakan harga, bukan umur."
    ]
  },
  "b1-17": {
    qa: "8歳[はっさい] dibaca はっさい dengan bunyi っ.",
    oe: [
      "BENAR: 8歳[はっさい] dibaca はっさい.",
      "SALAH: やっさい bukan bacaan 8歳[はっさい]; やっつ adalah 'delapan' untuk benda.",
      "SALAH: はちさい tidak memakai bunyi rangkap っ.",
      "SALAH: はちゅうさい tidak ada; akhiran さい tidak berubah seperti itu."
    ]
  },
  "b1-18": {
    qa: "1歳[いっさい] dibaca いっさい.",
    oe: [
      "SALAH: ひとつ berarti 'satu buah', bukan 'satu tahun'.",
      "SALAH: いちさい tidak memakai bunyi rangkap っ.",
      "SALAH: いっつ bukan bacaan umur; bentuk itu tidak dipakai untuk さい.",
      "BENAR: 1歳[いっさい] dibaca いっさい."
    ]
  },
  "b1-19": {
    qa: "10歳[じゅっさい] dibaca じゅっさい (atau じっさい).",
    oe: [
      "BENAR: 10歳[じゅっさい] dibaca じゅっさい.",
      "SALAH: とおさい bukan bacaan 10歳[じゅっさい]; とお adalah 'sepuluh' untuk benda.",
      "SALAH: じゅうさい kurang tepat karena tidak memakai bunyi rangkap っ.",
      "SALAH: じゅさい tidak ada; jumlah mora-nya kurang."
    ]
  },
  "b1-20": {
    qa: "Kebangsaan memakai ～じん, bukan ～ご.",
    oe: [
      "SALAH: インドネシアご berarti 'bahasa Indonesia', bukan orangnya.",
      "SALAH: ですか menjadikannya pertanyaan, bukan pernyataan.",
      "SALAH: じゃありません negatif, bertentangan dengan 'Saya orang Indonesia'.",
      "BENAR: インドネシアじん + です menyatakan kebangsaan secara positif."
    ]
  },
  "b1-21": {
    qa: "も berarti 'juga', dan せんせい berarti guru.",
    oe: [
      "SALAH: がくせい berarti mahasiswa, bukan guru.",
      "SALAH: じゃありません negatif, sedangkan yang diminta pernyataan positif.",
      "BENAR: キムラさんも せんせいです berarti 'Sdr. Kimura juga guru'.",
      "SALAH: ですか menjadikannya pertanyaan."
    ]
  },
  "b1-22": {
    qa: "か di akhir kalimat mengubah pernyataan menjadi pertanyaan.",
    oe: [
      "BENAR: あなたは ぎんこういんですか berarti 'apakah Anda pegawai bank?'.",
      "SALAH: も berarti 'juga' dan tanpa か, jadi bukan pertanyaan.",
      "SALAH: です tanpa か hanyalah pernyataan.",
      "SALAH: じゃありません adalah negatif, bukan pertanyaan."
    ]
  },
  "b1-23": {
    qa: "じゃありません adalah negatif dari です ('bukan').",
    oe: [
      "SALAH: 'Apakah dokter?' memerlukan ですか.",
      "SALAH: 'juga' memerlukan も.",
      "BENAR: じゃありません menyangkal, jadi 'bukan dokter'.",
      "SALAH: 'adalah dokter' adalah bentuk positif です."
    ]
  },
  "b1-24": {
    qa: "どなた adalah bentuk sopan dari だれ ('siapa').",
    oe: [
      "SALAH: menanyakan umur memakai なんさい/おいくつ.",
      "BENAR: あのかたは どなたですか = 'Beliau siapa?'.",
      "SALAH: どなた justru bentuk sopan, bukan bentuk biasa.",
      "SALAH: 'di mana' memakai どこ."
    ]
  },
  "b1-25": {
    qa: "あのかた adalah bentuk sopan dari あのひと.",
    oe: [
      "SALAH: あちら berarti 'ke arah sana / di sana', bukan orang.",
      "BENAR: あのかた adalah bentuk sopan あのひと.",
      "SALAH: どなた berarti 'siapa (sopan)', bukan 'orang itu'.",
      "SALAH: だれ berarti 'siapa (biasa)', bukan 'orang itu'."
    ]
  },
  "b1-26": {
    qa: "Jangan memakai ～さん, ～くん, atau ～ちゃん untuk nama sendiri.",
    oe: [
      "KUNCI: わたしは ミラーです sudah benar; nama sendiri tanpa gelar.",
      "BUKAN KUNCI: ～くん tidak dipakai untuk menyebut diri sendiri.",
      "BUKAN KUNCI: ～さん tidak dipakai untuk nama sendiri.",
      "BUKAN KUNCI: ～ちゃん tidak dipakai untuk diri sendiri dalam perkenalan formal."
    ]
  },
  "b1-27": {
    qa: "Partikel は ditulis ha tetapi dibaca wa.",
    oe: [
      "SALAH: ha adalah bacaan biasa huruf は, bukan saat menjadi partikel.",
      "BENAR: partikel は dibaca wa.",
      "SALAH: o adalah bacaan partikel を.",
      "SALAH: e adalah bacaan partikel へ."
    ]
  },
  "b1-28": {
    qa: "どなた adalah bentuk sopan dari だれ.",
    oe: [
      "SALAH: どれ berarti 'yang mana', bukan 'siapa'.",
      "BENAR: どなた adalah bentuk sopan だれ.",
      "SALAH: どこ berarti 'di mana'.",
      "SALAH: いくら berarti 'berapa (harga)'."
    ]
  },
  "b1-29": {
    qa: "おいくつ adalah bentuk sopan untuk menanyakan umur.",
    oe: [
      "BENAR: おいくつ adalah bentuk sopan dari なんさい.",
      "SALAH: いつつ berarti 'lima buah', bukan pertanyaan umur.",
      "SALAH: いくら menanyakan harga.",
      "SALAH: どちら berarti 'yang mana / arah mana'."
    ]
  },
  "b1-30": {
    qa: "Organisasi dihubungkan dengan の: IMC の しゃいん.",
    oe: [
      "SALAH: も berarti 'juga', bukan penghubung afiliasi.",
      "SALAH: は menandai topik, bukan pemilik/asal.",
      "BENAR: の menghubungkan IMC dengan しゃいん.",
      "SALAH: urutannya terbalik; しゃいんの IMC berarti 'IMC milik pegawai'."
    ]
  },
  "b1-31": {
    qa: "Institusi dihubungkan dengan の: さくらだいがくの がくせい.",
    oe: [
      "SALAH: は menandai topik, bukan afiliasi.",
      "BENAR: の menghubungkan universitas dengan mahasiswanya.",
      "SALAH: urutannya terbalik: 'universitas milik mahasiswa'.",
      "SALAH: も berarti 'juga', bukan penghubung afiliasi."
    ]
  },
  "b1-32": {
    qa: "Institusi dihubungkan dengan の: さくらだいがくの せんせい.",
    oe: [
      "BENAR: の menghubungkan universitas dengan dosennya.",
      "SALAH: がくせい berarti mahasiswa, bukan dosen.",
      "SALAH: も berarti 'juga', bukan penghubung afiliasi.",
      "SALAH: urutannya terbalik: 'universitas milik dosen'."
    ]
  },
  "b1-33": {
    qa: "じゃありません menyatakan negatif.",
    oe: [
      "BENAR: がくせいじゃありません = 'bukan mahasiswa'.",
      "SALAH: 'juga' memerlukan も.",
      "SALAH: pertanyaan memerlukan か.",
      "SALAH: positif memakai です."
    ]
  },
  "b1-34": {
    qa: "か di akhir kalimat menandakan pertanyaan.",
    oe: [
      "SALAH: 'bukan' memerlukan じゃありません.",
      "SALAH: 'juga' memerlukan も.",
      "BENAR: か menjadikannya pertanyaan 'apakah orang Brasil?'.",
      "SALAH: tanpa か hanyalah pernyataan."
    ]
  },
  "b1-35": {
    qa: "はい membenarkan, ブラジルじん = orang Brasil.",
    oe: [
      "SALAH: はい bukan 'bukan'.",
      "SALAH: 'Saya' tidak disebut; subjek mengikuti pertanyaan.",
      "BENAR: はい membenarkan dan ブラジルじんです berarti '(dia) orang Brasil'.",
      "SALAH: tidak ada か, jadi bukan pertanyaan."
    ]
  },
  "b1-36": {
    qa: "いいえ = tidak; そうじゃありません = bukan begitu.",
    oe: [
      "SALAH: 'oh, begitu ya' adalah そうですか.",
      "BENAR: いいえ、そうじゃありません = 'Tidak, bukan begitu'.",
      "SALAH: 'ya' adalah はい, bukan いいえ.",
      "SALAH: pertanyaan memerlukan か."
    ]
  },
  "b1-37": {
    qa: "Dengan intonasi turun, そうですか berarti 'oh, begitu ya'.",
    oe: [
      "SALAH: 'apakah begitu?' memakai intonasi naik.",
      "SALAH: 'bukan begitu' adalah そうじゃありません.",
      "SALAH: 'ya, begitu' adalah そうです.",
      "BENAR: intonasi turun menandakan paham, 'oh, begitu ya'."
    ]
  },
  "b1-44": {
    qa: "も menambahkan makna 'juga'.",
    oe: [
      "SALAH: 'bukan' memerlukan じゃありません.",
      "BENAR: も membuat 'Sdr. Tanaka juga pegawai bank'.",
      "SALAH: tanpa も kalimatnya hanya 'pegawai bank'.",
      "SALAH: pertanyaan memerlukan か."
    ]
  },
  "b1-45": {
    qa: "か di akhir kalimat membuatnya pertanyaan.",
    oe: [
      "SALAH: 'bukan' memerlukan じゃありません.",
      "SALAH: 'juga' memerlukan も.",
      "SALAH: tanpa か hanyalah pernyataan.",
      "BENAR: か menandakan 'apakah Anda orang Jepang?'."
    ]
  },
  "b1-46": {
    qa: "にほんじん = orang Jepang; です = adalah.",
    oe: [
      "SALAH: インドネシアじん berarti orang Indonesia.",
      "SALAH: pertanyaan memerlukan か.",
      "BENAR: わたしは にほんじんです adalah kalimat positif (です) yang berarti 'Saya orang Jepang'.",
      "SALAH: negatif memerlukan じゃありません."
    ]
  },
  "b1-47": {
    qa: "じゃありません menyangkal predikat.",
    oe: [
      "BENAR: アメリカじんじゃありません = 'bukan orang Amerika'.",
      "SALAH: 'juga' memerlukan も.",
      "SALAH: positif memakai です.",
      "SALAH: pertanyaan memerlukan か."
    ]
  },
  "b1-48": {
    qa: "だれ = siapa; あのひと = orang itu (biasa).",
    oe: [
      "SALAH: umur ditanyakan なんさい/おいくつ.",
      "SALAH: tempat ditanyakan どこ.",
      "BENAR: だれ menanyakan orang; あのひと adalah bentuk biasa.",
      "SALAH: bentuk sopan memakai あのかたは どなたですか."
    ]
  },
  "b1-49": {
    qa: "おいくつ adalah bentuk paling sopan untuk menanyakan umur.",
    oe: [
      "SALAH: どちら menanyakan pilihan/arah, bukan umur.",
      "SALAH: だれ menanyakan orang.",
      "SALAH: なんさい benar tetapi kurang sopan dibanding おいくつ.",
      "BENAR: おいくつですか adalah bentuk paling sopan."
    ]
  },
  "b1-50": {
    qa: "では ありません adalah versi formal dari じゃありません.",
    oe: [
      "SALAH: では あります justru positif, bukan negatif.",
      "SALAH: じゃ あります juga positif; negatifnya じゃ ありません.",
      "SALAH: くないです dipakai untuk kata sifat-i, bukan kata benda.",
      "BENAR: では ありません menyangkal kata benda secara formal."
    ]
  },
  "b1-38": {
    qa: "「dokter」 dalam bahasa Jepang adalah いしゃ.",
    oe: [
      "SALAH: けんきゅうしゃ berarti peneliti, bukan dokter.",
      "SALAH: せんせい berarti guru atau dosen, bukan dokter.",
      "SALAH: ぎんこういん berarti pegawai bank, bukan dokter.",
      "BENAR: いしゃ berarti dokter."
    ]
  },
  "b1-39": {
    qa: "「pegawai bank」 dalam bahasa Jepang adalah ぎんこういん.",
    oe: [
      "SALAH: いしゃ berarti dokter, bukan pegawai bank.",
      "SALAH: がくせい berarti mahasiswa atau pelajar.",
      "BENAR: ぎんこういん berarti pegawai bank (ぎんこう = bank + いん = anggota/staf).",
      "SALAH: かいしゃいん berarti pegawai perusahaan secara umum."
    ]
  },
  "b1-40": {
    qa: "「peneliti」 dalam bahasa Jepang adalah けんきゅうしゃ.",
    oe: [
      "SALAH: いしゃ berarti dokter, bukan peneliti.",
      "SALAH: きょうし berarti guru/pengajar (untuk diri sendiri).",
      "BENAR: けんきゅうしゃ berarti peneliti.",
      "SALAH: しゃいん berarti pegawai perusahaan (dipakai bersama nama perusahaan)."
    ]
  },
  "b1-41": {
    qa: "Profesi 「guru」 untuk menyebut diri sendiri adalah きょうし.",
    oe: [
      "SALAH: せんぱい berarti senior, bukan guru.",
      "SALAH: せんせい berarti guru saat memanggil atau menyebut orang lain.",
      "BENAR: きょうし dipakai untuk menyebut profesi guru bagi diri sendiri.",
      "SALAH: がくせい berarti mahasiswa/pelajar, bukan guru."
    ]
  },
  "b1-42": {
    qa: "「universitas」 dalam bahasa Jepang adalah だいがく.",
    oe: [
      "BENAR: だいがく berarti universitas.",
      "SALAH: ぎんこう berarti bank, bukan universitas.",
      "SALAH: びょういん berarti rumah sakit, bukan universitas.",
      "SALAH: かいしゃ berarti perusahaan, bukan universitas."
    ]
  },
  "b1-43": {
    qa: "「rumah sakit」 dalam bahasa Jepang adalah びょういん.",
    oe: [
      "SALAH: かいぎしつ berarti ruang rapat, bukan rumah sakit.",
      "SALAH: ぎんこう berarti bank, bukan rumah sakit.",
      "SALAH: だいがく berarti universitas, bukan rumah sakit.",
      "BENAR: びょういん berarti rumah sakit."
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
  if (!/^b1-\d+$/.test(key)) {
    errors.push(`${key}: id bukan bab 01`);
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
