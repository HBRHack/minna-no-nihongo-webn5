import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const dataDir = join(root, "web", "data", "bank");
const file = join(dataDir, "bab-08.json");

const FURIGANA_PAIR_RE = /([0-9０-９,]*[\u4e00-\u9faf々ヶ]+)\[([\u3040-\u309f\u30a0-\u30ffー]+)\]/g;

function findBareKanji(str) {
  const stripped = String(str || "").replace(FURIGANA_PAIR_RE, "");
  return stripped.match(/[\u4e00-\u9faf々ヶ]+/g);
}

const DATA = {
  "b8-11": {
    qa: "Dua sifat berlawanan dihubungkan partikel が ('tetapi').",
    oe: [
      "BENAR: が menghubungkan ひろい dengan ふるい secara kontras.",
      "SALAH: に menandai waktu/tujuan/penerima, bukan kontras.",
      "SALAH: で menandai alat atau tempat, bukan kontras.",
      "SALAH: を menandai objek, bukan penghubung klausa."
    ]
  },
  "b8-12": {
    qa: "Kontras 'tetapi' antara enak dan mahal memakai が.",
    oe: [
      "SALAH: と berarti 'dan/bersama', bukan kontras.",
      "SALAH: は hanya menandai topik, bukan kontras.",
      "BENAR: が menghubungkan おいしい dengan たかい sebagai kontras.",
      "SALAH: も berarti 'juga', bukan kontras."
    ]
  },
  "b8-13": {
    qa: "Sifat positif dan negatif dihubungkan が.",
    oe: [
      "BENAR: が menyatakan kontras しずか tetapi tidak praktis.",
      "SALAH: に bukan penghubung dua klausa.",
      "SALAH: で bukan penghubung kontras.",
      "SALAH: を menandai objek, bukan kontras."
    ]
  },
  "b8-14": {
    qa: "Penilaian berlawanan (menarik tetapi sulit) dihubungkan が.",
    oe: [
      "SALAH: へ menandai arah, bukan kontras.",
      "BENAR: が menghubungkan おもしろい dengan むずかしい.",
      "SALAH: と berarti 'dan/bersama', bukan kontras.",
      "SALAH: を menandai objek, bukan kontras."
    ]
  },
  "b8-18": {
    qa: "Kata sifat-な memakai な sebelum kata benda: しんせつな せんせい.",
    oe: [
      "BENAR: しんせつな せんせい = 'guru yang ramah'.",
      "SALAH: で adalah bentuk sambung, bukan penanda sebelum kata benda.",
      "SALAH: い hanya dipakai untuk kata sifat-い.",
      "SALAH: の tidak dipakai untuk kata sifat-な sebelum kata benda."
    ]
  },
  "b8-21": {
    qa: "Negatif dari おいしい adalah おいしくないです.",
    oe: [
      "SALAH: おいしいくないです masih mempertahankan い.",
      "SALAH: じゃありません dipakai untuk kata sifat-な atau kata benda.",
      "BENAR: い diganti くないです sehingga menjadi おいしくないです.",
      "SALAH: おいしないです salah karena suku し hilang."
    ]
  },
  "b8-22": {
    qa: "Negatif dari おもしろい adalah おもしろくないです.",
    oe: [
      "BENAR: おもしろい → おもしろくないです.",
      "SALAH: おもしろないです salah karena い dibuang tanpa く.",
      "SALAH: じゃありません bukan negatif kata sifat-い.",
      "SALAH: おもしろいないです masih mempertahankan い."
    ]
  },
  "b8-23": {
    qa: "Negatif dari いそがしい adalah いそがしくないです.",
    oe: [
      "SALAH: いそがしないです salah karena い dibuang tanpa く.",
      "BENAR: いそがしい → いそがしくないです.",
      "SALAH: いそがしいくないです masih mempertahankan い.",
      "SALAH: じゃありません bukan negatif kata sifat-い."
    ]
  },
  "b8-24": {
    qa: "Negatif dari さむい adalah さむくないです.",
    oe: [
      "SALAH: さむいないです masih mempertahankan い.",
      "SALAH: じゃありません bukan negatif kata sifat-い.",
      "SALAH: さむないです salah karena い dibuang tanpa く.",
      "BENAR: さむい → さむくないです."
    ]
  },
  "b8-25": {
    qa: "Negatif dari あつい adalah あつくないです.",
    oe: [
      "SALAH: あついないです masih mempertahankan い.",
      "SALAH: あつないです salah karena い dibuang tanpa く.",
      "SALAH: じゃありません bukan negatif kata sifat-い.",
      "BENAR: あつい → あつくないです."
    ]
  },
  "b8-27": {
    qa: "Negatif dari わるい adalah わるくないです.",
    oe: [
      "SALAH: わるないです salah karena い dibuang tanpa く.",
      "BENAR: わるい → わるくないです.",
      "SALAH: わるいないです masih mempertahankan い.",
      "SALAH: じゃありません bukan negatif kata sifat-い."
    ]
  },
  "b8-29": {
    qa: "Kata sifat-な dinegatifkan dengan じゃありません: にぎやかじゃありません.",
    oe: [
      "SALAH: にぎやかくないです memakai pola kata sifat-い.",
      "SALAH: にぎやかなじゃありません salah karena な tidak dipakai sebelum じゃ.",
      "BENAR: にぎやか + じゃありません = 'tidak ramai'.",
      "SALAH: にぎやかないです memakai pola kata sifat-い."
    ]
  },
  "b8-31": {
    qa: "ゆうめい adalah kata sifat-な, negatifnya ゆうめいじゃありません.",
    oe: [
      "SALAH: ゆうめいなじゃありません salah karena な tidak dipakai sebelum じゃ.",
      "BENAR: ゆうめい + じゃありません = 'tidak terkenal'.",
      "SALAH: ゆうめいないです memakai pola kata sifat-い.",
      "SALAH: ゆうめいくないです memakai pola kata sifat-い."
    ]
  },
  "b8-32": {
    qa: "ひま adalah kata sifat-な, negatifnya ひまじゃありません.",
    oe: [
      "SALAH: ひまくないです memakai pola kata sifat-い.",
      "SALAH: ひまかないです bukan bentuk yang sah.",
      "BENAR: ひま + じゃありません = 'tidak senggang'.",
      "SALAH: ひまなじゃありません salah karena な tidak dipakai sebelum じゃ."
    ]
  },
  "b8-33": {
    qa: "げんき adalah kata sifat-な, negatifnya げんきじゃありません.",
    oe: [
      "BENAR: げんき + じゃありません = 'tidak sehat'.",
      "SALAH: げんきなじゃありません salah karena な tidak dipakai sebelum じゃ.",
      "SALAH: げんきかないです memakai pola kata sifat-い.",
      "SALAH: げんきくないです memakai pola kata sifat-い."
    ]
  },
  "b8-35": {
    qa: "Kata sifat-い langsung menempel pada kata benda: あたらしい くるま.",
    oe: [
      "SALAH: の tidak dipakai setelah kata sifat-い sebelum kata benda.",
      "BENAR: あたらしい くるま = 'mobil baru'.",
      "SALAH: な hanya dipakai untuk kata sifat-な.",
      "SALAH: あたらしく adalah bentuk sambung, bukan penanda sebelum kata benda."
    ]
  },
  "b8-36": {
    qa: "Sebelum kata benda, いい tetap いい: いい ほん.",
    oe: [
      "SALAH: よいの tidak dipakai langsung sebelum kata benda.",
      "SALAH: な hanya dipakai untuk kata sifat-な.",
      "SALAH: いく bukan bentuk いい sebelum kata benda.",
      "BENAR: いい ほん = 'buku yang bagus'."
    ]
  },
  "b8-37": {
    qa: "Kalimat positif 'sangat enak' memakai とても.",
    oe: [
      "SALAH: あまり menuntut bentuk negatif.",
      "SALAH: ぜんぜん menuntut bentuk negatif.",
      "BENAR: とても おいしいです = 'sangat enak'.",
      "SALAH: どう menanyakan kesan, bukan berarti 'sangat'."
    ]
  },
  "b8-39": {
    qa: "Kesan umum ditanyakan dengan どうですか.",
    oe: [
      "SALAH: どれ berarti 'yang mana' untuk memilih benda.",
      "SALAH: どんな harus diikuti kata benda.",
      "SALAH: どの harus diikuti kata benda.",
      "BENAR: せいかつは どうですか = 'bagaimana kehidupanmu'."
    ]
  },
  "b8-41": {
    qa: "Sebelum kata benda まち dipakai どんな.",
    oe: [
      "SALAH: どれ berdiri sendiri, tidak diikuti kata benda.",
      "SALAH: どこ menanyakan tempat.",
      "SALAH: どう berdiri sendiri tanpa kata benda.",
      "BENAR: どんな まちですか = 'kota seperti apa'."
    ]
  },
  "b8-42": {
    qa: "Memilih satu benda di antara beberapa memakai どれ.",
    oe: [
      "SALAH: どんな harus diikuti kata benda.",
      "BENAR: どれですか = 'yang mana', dipilih dari beberapa tas.",
      "SALAH: どこ menanyakan tempat.",
      "SALAH: どう menanyakan kesan."
    ]
  },
  "b8-43": {
    qa: "きれい adalah kata sifat-な, jadi きれいな へや.",
    oe: [
      "SALAH: きれい tanpa な tidak bisa langsung menerangkan へや.",
      "SALAH: の tidak dipakai untuk kata sifat-な sebelum kata benda.",
      "BENAR: きれいな へや = 'kamar yang bersih'.",
      "SALAH: きれいい bukan bentuk yang sah."
    ]
  },
  "b8-44": {
    qa: "ゆうめい adalah kata sifat-な, jadi ゆうめいな やま.",
    oe: [
      "SALAH: ゆうめい tanpa な tidak bisa langsung menerangkan やま.",
      "BENAR: ゆうめいな やま = 'gunung yang terkenal'.",
      "SALAH: の tidak dipakai untuk kata sifat-な.",
      "SALAH: ゆうめいい bukan bentuk yang sah."
    ]
  },
  "b8-45": {
    qa: "あまり menuntut negatif; negatif いい adalah よくないです.",
    oe: [
      "SALAH: いいです positif, tidak cocok dengan あまり.",
      "SALAH: いくないです bukan bentuk negatif dari いい.",
      "BENAR: あまり よくないです = 'tidak terlalu bagus'.",
      "SALAH: いいじゃありません bukan bentuk negatif baku dari いい."
    ]
  },
  "b8-46": {
    qa: "Dua sifat searah dihubungkan そして ('dan juga').",
    oe: [
      "BENAR: そして menghubungkan ハンサム dan しんせつ yang searah.",
      "SALAH: どれ berarti 'yang mana'.",
      "SALAH: あまり menuntut bentuk negatif.",
      "SALAH: ですが menyatakan kontras, bukan penambahan."
    ]
  },
  "b8-47": {
    qa: "おいしいですが、たかいです = enak, tetapi mahal.",
    oe: [
      "SALAH: おいしい adalah positif 'enak', bukan 'tidak enak'.",
      "SALAH: が menyatakan kontras, bukan 'dan'.",
      "BENAR: enak (おいしい) tetapi (が) mahal (たかい).",
      "SALAH: urutan maknanya terbalik."
    ]
  },
  "b8-48": {
    qa: "Kata sifat-い langsung diikuti kata benda: たかい やま.",
    oe: [
      "SALAH: たかく adalah bentuk sambung, bukan sebelum kata benda.",
      "BENAR: たかい やま = 'gunung yang tinggi'.",
      "SALAH: の tidak dipakai setelah kata sifat-い.",
      "SALAH: な hanya dipakai untuk kata sifat-な."
    ]
  },
  "b8-49": {
    qa: "Kata sifat-な wajib memakai な sebelum kata benda: しんせつな ひと.",
    oe: [
      "BENAR: しんせつな ひと = 'orang yang ramah'.",
      "SALAH: の tidak dipakai untuk kata sifat-な.",
      "SALAH: しんせつい bukan bentuk yang sah.",
      "SALAH: tanpa な, kata sifat-な tidak bisa langsung menerangkan kata benda."
    ]
  },
  "b8-50": {
    qa: "きれい berarti bersih atau indah.",
    oe: [
      "SALAH: 'ramai' adalah にぎやかな.",
      "BENAR: きれいな まち = 'kota yang bersih/indah'.",
      "SALAH: 'tenang' adalah しずかな.",
      "SALAH: 'terkenal' adalah ゆうめいな."
    ]
  },
  "b8-55": {
    qa: "Negatif dari むずかしい adalah むずかしくないです.",
    oe: [
      "BENAR: むずかしい → むずかしくないです.",
      "SALAH: じゃありません bukan negatif kata sifat-い.",
      "SALAH: むずかしないです salah karena い dibuang tanpa く.",
      "SALAH: むずかしいくないです masih mempertahankan い."
    ]
  },
  "b8-56": {
    qa: "Negatif dari やすい adalah やすくないです.",
    oe: [
      "SALAH: じゃありません bukan negatif kata sifat-い.",
      "BENAR: やすい → やすくないです = 'tidak murah'.",
      "SALAH: やすないです salah karena い dibuang tanpa く.",
      "SALAH: やすいくないです masih mempertahankan い."
    ]
  },
  "b8-57": {
    qa: "べんり adalah kata sifat-な, negatifnya べんりじゃありません.",
    oe: [
      "SALAH: べんりくないです memakai pola kata sifat-い.",
      "SALAH: べんりなじゃありません salah karena な tidak dipakai sebelum じゃ.",
      "BENAR: べんり + じゃありません = 'tidak praktis'.",
      "SALAH: べんりないです memakai pola kata sifat-い."
    ]
  },
  "b8-58": {
    qa: "しんせつ adalah kata sifat-な, negatifnya しんせつじゃありません.",
    oe: [
      "SALAH: しんせつくないです memakai pola kata sifat-い.",
      "SALAH: しんせつなじゃありません salah karena な tidak dipakai sebelum じゃ.",
      "SALAH: しんせつないです memakai pola kata sifat-い.",
      "BENAR: しんせつ + じゃありません = 'tidak ramah'."
    ]
  },
  "b8-59": {
    qa: "Sebelum kata benda, kata sifat-な memakai な: にぎやかな まち.",
    oe: [
      "BENAR: にぎやかな まち = 'kota yang ramai'.",
      "SALAH: にぎやかい bukan bentuk yang sah.",
      "SALAH: tanpa な tidak bisa langsung menerangkan まち.",
      "SALAH: の tidak dipakai untuk kata sifat-な."
    ]
  },
  "b8-60": {
    qa: "Kata sifat-い langsung menerangkan kata benda: しろい くるま.",
    oe: [
      "SALAH: な hanya dipakai untuk kata sifat-な.",
      "BENAR: しろい くるま = 'mobil putih'.",
      "SALAH: の tidak dipakai setelah kata sifat-い.",
      "SALAH: しろく adalah bentuk sambung."
    ]
  },
  "b8-61": {
    qa: "あまり harus diikuti negatif, sedangkan とても harus diikuti positif.",
    oe: [
      "BUKAN KUNCI: とても + おもしろくないです salah karena とても butuh positif.",
      "BUKAN KUNCI: あまり + たかいです salah karena あまり butuh negatif.",
      "KUNCI: あまり おいしくないです benar: あまり + bentuk negatif.",
      "BUKAN KUNCI: とても + しずかじゃありません salah karena とても butuh positif."
    ]
  },
  "b8-62": {
    qa: "おおきい (kata sifat-い) langsung menempel pada うち; きれい dan ゆうめい butuh な.",
    oe: [
      "BUKAN KUNCI: きれい しゃしんです salah; きれい adalah KS-な, harus きれいな.",
      "BUKAN KUNCI: たかいな やまです salah; たかい adalah KS-い, tanpa な.",
      "BUKAN KUNCI: ゆうめいの ひとです salah; ゆうめい adalah KS-な, harus ゆうめいな.",
      "KUNCI: おおきい うちです benar: KS-い langsung menerangkan kata benda."
    ]
  },
  "b8-64": {
    qa: "Dua pernyataan searah dihubungkan そして.",
    oe: [
      "SALAH: あまり menuntut bentuk negatif.",
      "BENAR: そして menghubungkan おいしい dan きれい yang searah.",
      "SALAH: が menyatakan kontras.",
      "SALAH: とても berarti 'sangat', bukan penghubung."
    ]
  },
  "b8-65": {
    qa: "どうですか menanyakan kesan, dijawab dengan kata sifat: とても べんりです.",
    oe: [
      "SALAH: itu hanya menyebut mobil baru, bukan kesan.",
      "SALAH: itu menyangkal bahwa itu mobil, tidak menjawab kesan.",
      "BENAR: とても べんりです = 'sangat praktis', jawaban kesan.",
      "SALAH: itu menyebut pemilik, bukan kesan."
    ]
  },
  "b8-66": {
    qa: "どんな ところですか dijawab dengan sifat tempat: ふるいですが、きれいな ところです.",
    oe: [
      "SALAH: itu menjawab どこ, bukan sifat tempat.",
      "SALAH: itu menjawab waktu, bukan sifat.",
      "SALAH: itu menjawab pemilik, bukan sifat.",
      "BENAR: ふるいですが、きれいな ところです = 'tempat yang lama tetapi bersih'."
    ]
  },
  "b8-67": {
    qa: "Tanpa kata benda sesudahnya, kesan ditanyakan dengan どうですか.",
    oe: [
      "BENAR: おしごとは どうですか = 'bagaimana pekerjaanmu'.",
      "SALAH: どんな harus diikuti kata benda.",
      "SALAH: どれ berarti 'yang mana'.",
      "SALAH: なん berarti 'apa'."
    ]
  },
  "b8-68": {
    qa: "どんな ひとですか dijawab dengan sifat: げんきな ひとです.",
    oe: [
      "SALAH: itu menjawab asal, bukan sifat orang.",
      "BENAR: げんきな ひとです = 'orang yang energik'.",
      "SALAH: itu menjawab umur, bukan sifat.",
      "SALAH: itu menjawab status mahasiswa, bukan sifat."
    ]
  },
  "b8-69": {
    qa: "'Yang mana' untuk memilih benda memakai どれ.",
    oe: [
      "SALAH: どうですか menanyakan kesan.",
      "SALAH: どんな harus diikuti kata benda, bukan langsung です.",
      "BENAR: どれですか = 'yang mana', untuk memilih kamus.",
      "SALAH: どこですか menanyakan tempat."
    ]
  },
  "b8-70": {
    qa: "'Tidak begitu enak' = あまり + おいしくないです.",
    oe: [
      "SALAH: とても dengan negatif, dan maknanya 'sangat tidak enak'.",
      "SALAH: あまり harus diikuti negatif, bukan おいしい positif.",
      "SALAH: おいしいじゃありません bukan negatif kata sifat-い.",
      "BENAR: あまり おいしくないです = 'tidak begitu enak'."
    ]
  },
  "b8-71": {
    qa: "Kontras memakai が setelah です; 'bersih' tetap positif きれいです.",
    oe: [
      "BENAR: ちいさいですが、きれいです = 'kecil, tetapi bersih'.",
      "SALAH: きれいないです bukan bentuk sah; きれい adalah KS-な.",
      "SALAH: と menyatakan syarat/akibat ('kalau'), bukan kontras.",
      "SALAH: そして hanya untuk hal searah, bukan kontras."
    ]
  },
  "b8-72": {
    qa: "'Sangat mudah' = とても やさしいです.",
    oe: [
      "SALAH: あまり menuntut negatif, dan maknanya 'tidak terlalu'.",
      "BENAR: とても やさしいです = 'sangat mudah'.",
      "SALAH: itu berarti 'sangat tidak mudah'.",
      "SALAH: どんな tidak dipakai seperti itu sebelum kata sifat."
    ]
  },
  "b8-73": {
    qa: "Menolak tawaran dengan sopan memakai いいえ、けっこうです.",
    oe: [
      "SALAH: いただきます berarti 'saya terima', justru menerima.",
      "SALAH: はじめまして dipakai saat berkenalan.",
      "BENAR: けっこうです = 'tidak, cukup', menolak dengan sopan.",
      "SALAH: おげんきですか menanyakan kabar."
    ]
  },
  "b8-74": {
    qa: "Pamit pulang memakai そろそろ しつれいします.",
    oe: [
      "SALAH: ごめんください diucapkan saat tiba di pintu.",
      "SALAH: おあがり ください diucapkan tuan rumah.",
      "SALAH: おげんきですか menanyakan kabar.",
      "BENAR: しつれいします = 'permisi (pulang)'."
    ]
  },
  "b8-75": {
    qa: "Kehidupan sehari-hari 'menyenangkan' = たのしいです.",
    oe: [
      "SALAH: さむくないです berarti 'tidak dingin'.",
      "SALAH: ひくいです berarti 'rendah'.",
      "SALAH: つめたいです berarti 'dingin (untuk benda)'.",
      "BENAR: たのしいです = 'menyenangkan', cocok dengan とても."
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
  if (!/^b8-\d+$/.test(key)) {
    errors.push(`${key}: id bukan bab 08`);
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
