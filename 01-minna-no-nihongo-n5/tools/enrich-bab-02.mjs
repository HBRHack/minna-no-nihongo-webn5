import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const dataDir = join(root, "web", "data", "bank");
const file = join(dataDir, "bab-02.json");

const FURIGANA_PAIR_RE = /([0-9０-９,]*[\u4e00-\u9faf々ヶ]+)\[([\u3040-\u309f\u30a0-\u30ffー]+)\]/g;

function findBareKanji(str) {
  const stripped = String(str || "").replace(FURIGANA_PAIR_RE, "");
  return stripped.match(/[\u4e00-\u9faf々ヶ]+/g);
}

const DATA = {
  "b2-05": {
    qa: "その menunjuk benda dekat lawan bicara dan langsung diikuti kata benda.",
    oe: [
      "SALAH: どの menanyakan pilihan ('yang mana'), bukan menunjuk.",
      "SALAH: この menunjuk benda dekat pembicara, bukan dekat lawan bicara.",
      "SALAH: あの menunjuk benda jauh dari keduanya.",
      "BENAR: その menunjuk benda dekat lawan bicara: その かばん."
    ]
  },
  "b2-06": {
    qa: "あの menunjuk benda jauh dari pembicara dan lawan bicara.",
    oe: [
      "SALAH: その menunjuk benda dekat lawan bicara.",
      "SALAH: どの menanyakan pilihan, bukan menunjuk.",
      "BENAR: あの menunjuk benda jauh dari keduanya: あの くるま.",
      "SALAH: この menunjuk benda dekat pembicara."
    ]
  },
  "b2-07": {
    qa: "なん berarti 'apa' untuk menanyakan benda.",
    oe: [
      "BENAR: なんですか menanyakan benda: これは なんですか.",
      "SALAH: だれ menanyakan orang.",
      "SALAH: いくら menanyakan harga.",
      "SALAH: どこ menanyakan tempat."
    ]
  },
  "b2-08": {
    qa: "なんの N menanyakan isi/jenis: なんの ほん = buku apa.",
    oe: [
      "SALAH: だれの menanyakan pemilik.",
      "SALAH: いくら menanyakan harga, bukan jenis buku.",
      "SALAH: どこ menanyakan tempat.",
      "BENAR: なんの ほん menanyakan jenis/isi buku."
    ]
  },
  "b2-09": {
    qa: "だれの berarti 'milik siapa'.",
    oe: [
      "SALAH: なんの menanyakan jenis, bukan pemilik.",
      "SALAH: どこ menanyakan tempat.",
      "SALAH: いくら menanyakan harga.",
      "BENAR: だれの ですか menanyakan pemilik: milik siapa."
    ]
  },
  "b2-10": {
    qa: "だれの berarti 'milik siapa'.",
    oe: [
      "SALAH: どれ berarti 'yang mana', bukan pemilik.",
      "SALAH: なんの menanyakan jenis.",
      "BENAR: だれの ですか menanyakan pemilik jam.",
      "SALAH: どこ menanyakan tempat."
    ]
  },
  "b2-11": {
    qa: "これ = ini; わたしの かばん = tas saya.",
    oe: [
      "SALAH: 'itu' adalah それ/あれ, bukan これ.",
      "SALAH: あなたの berarti milik Anda, bukan saya.",
      "BENAR: これは わたしの かばんです = 'Ini tas saya'.",
      "SALAH: tidak ada か, jadi bukan pertanyaan."
    ]
  },
  "b2-12": {
    qa: "それ = itu dekat lawan bicara; あなたの = milik Anda.",
    oe: [
      "BENAR: それは あなたの じしょですか = 'Apakah itu kamus Anda?'.",
      "SALAH: 'ini' adalah これ, bukan それ.",
      "SALAH: じゃありません tidak ada; kalimat ini pertanyaan positif.",
      "SALAH: あなたの berarti milik Anda, bukan milik saya."
    ]
  },
  "b2-13": {
    qa: "あれ = itu jauh; ミラーさんの くるま = mobil Sdr. Miller.",
    oe: [
      "SALAH: tidak ada negatif じゃありません.",
      "SALAH: 'ini' adalah これ, bukan あれ.",
      "BENAR: あれは ミラーさんの くるまです = 'Itu mobil Sdr. Miller'.",
      "SALAH: tidak ada か, jadi bukan pertanyaan."
    ]
  },
  "b2-14": {
    qa: "わたしの です = milik saya; の tidak boleh dihilangkan.",
    oe: [
      "SALAH: わたしの ほんです berarti 'buku saya'; kalimat ini menegaskan kepemilikan dengan わたしのです.",
      "SALAH: tidak ada か, jadi bukan pertanyaan.",
      "SALAH: kalimat diakhiri です (positif), bukan bentuk negatif じゃありません.",
      "BENAR: この ほんは わたしのです = 'Buku ini milik saya'."
    ]
  },
  "b2-15": {
    qa: "その = itu dekat lawan bicara; だれの = milik siapa.",
    oe: [
      "SALAH: この berarti 'ini', bukan その.",
      "BENAR: その かさは だれのですか = 'Payung itu milik siapa?'.",
      "SALAH: なん menanyakan benda, bukan pemilik.",
      "SALAH: どこ menanyakan tempat."
    ]
  },
  "b2-16": {
    qa: "あの かぎ = kunci itu jauh; キムラさんのです = milik Sdr. Kimura.",
    oe: [
      "SALAH: tidak ada か, jadi bukan pertanyaan.",
      "BENAR: あの かぎは キムラさんのです = 'Kunci itu milik Sdr. Kimura'.",
      "SALAH: あの menunjuk jauh, bukan 'ini'.",
      "SALAH: kalimat diakhiri です (positif), bukan bentuk negatif じゃありません."
    ]
  },
  "b2-17": {
    qa: "Pertanyaan ～か、～か dijawab langsung dengan pilihan, tanpa はい/いいえ.",
    oe: [
      "SALAH: はい tidak dipakai menjawab pertanyaan pilihan ～か、～か.",
      "BENAR: ざっしです langsung memilih majalah.",
      "SALAH: いいえ tidak dipakai; pertanyaan ini meminta pilihan, bukan konfirmasi.",
      "SALAH: しんぶん berarti koran, bukan majalah."
    ]
  },
  "b2-18": {
    qa: "Jawab pertanyaan pilihan dengan menyebut pilihannya saja.",
    oe: [
      "BENAR: 「7」です langsung memilih angka 7.",
      "SALAH: 「8」 salah karena yang diminta angka 7.",
      "SALAH: はい tidak dipakai pada pertanyaan pilihan ～か、～か.",
      "SALAH: 「6」 bukan pilihan yang diminta."
    ]
  },
  "b2-19": {
    qa: "Saat benda disingkat, の tetap: サントスさんのです.",
    oe: [
      "SALAH: tanpa の, サントスさんです berarti 'adalah Sdr. Santos', bukan miliknya.",
      "SALAH: ですか membuatnya pertanyaan balik, bukan jawaban.",
      "SALAH: いいえ tidak dipakai pada pertanyaan pilihan ～か、～か.",
      "BENAR: サントスさんのです = '(milik) Sdr. Santos'."
    ]
  },
  "b2-20": {
    qa: "そうじゃありません berarti 'bukan begitu'.",
    oe: [
      "BENAR: いいえ、そうじゃありません menyangkal dengan tepat.",
      "SALAH: そうですか adalah pertanyaan balik.",
      "SALAH: ちがいますか berbentuk pertanyaan, bukan jawaban.",
      "SALAH: そうです justru mengiyakan, bertentangan dengan いいえ."
    ]
  },
  "b2-21": {
    qa: "そうです berarti 'ya, benar begitu'.",
    oe: [
      "SALAH: そうじゃありません menyangkal, bertentangan dengan はい.",
      "SALAH: ちがいます berarti 'salah/tidak'.",
      "SALAH: そうですか adalah pertanyaan balik.",
      "BENAR: はい、そうです mengiyakan."
    ]
  },
  "b2-22": {
    qa: "いいえ diikuti そうじゃありません untuk menyangkal.",
    oe: [
      "SALAH: そうですか adalah pertanyaan balik.",
      "SALAH: えきです justru mengiyakan bahwa itu stasiun.",
      "BENAR: いいえ、そうじゃありません = 'Tidak, bukan'.",
      "SALAH: そうです mengiyakan, bertentangan dengan いいえ."
    ]
  },
  "b2-23": {
    qa: "Intonasi turun pada そうですか berarti 'oh, begitu ya'.",
    oe: [
      "SALAH: 'apakah begitu?' memakai intonasi naik.",
      "SALAH: 'ya, begitu' adalah そうです.",
      "BENAR: intonasi turun menandakan paham.",
      "SALAH: 'bukan begitu' adalah そうじゃありません."
    ]
  },
  "b2-24": {
    qa: "この wajib langsung diikuti kata benda: この ほん.",
    oe: [
      "SALAH: あれ berdiri sendiri; あれ ほん tidak sah.",
      "SALAH: これ berdiri sendiri; これ ほん tidak sah.",
      "SALAH: それ berdiri sendiri; それ ほん tidak sah.",
      "BENAR: この + ほん = 'buku ini'."
    ]
  },
  "b2-25": {
    qa: "その + kata benda = benda itu dekat lawan bicara.",
    oe: [
      "SALAH: あの menunjuk benda jauh.",
      "SALAH: これ tidak boleh langsung diikuti kata benda.",
      "BENAR: その かばん = 'tas itu' dekat lawan bicara.",
      "SALAH: どの menanyakan pilihan ('tas yang mana')."
    ]
  },
  "b2-26": {
    qa: "あの + kata benda = benda itu yang jauh.",
    oe: [
      "SALAH: この menunjuk benda dekat pembicara.",
      "SALAH: その menunjuk benda dekat lawan bicara.",
      "SALAH: どの menanyakan pilihan.",
      "BENAR: あの くるま = 'mobil itu' yang jauh."
    ]
  },
  "b2-37": {
    qa: "なん berarti 'apa'.",
    oe: [
      "SALAH: いくら menanyakan harga.",
      "BENAR: なん = apa.",
      "SALAH: だれ = siapa.",
      "SALAH: どこ = di mana."
    ]
  },
  "b2-38": {
    qa: "これ = ini; なん = apa.",
    oe: [
      "BENAR: これは なんですか = 'Ini apa?'.",
      "SALAH: 'itu' memakai それ/あれ.",
      "SALAH: 'siapa' memakai だれ.",
      "SALAH: 'milik siapa' memakai だれの."
    ]
  },
  "b2-39": {
    qa: "なんの ほん menanyakan isi atau jenis buku.",
    oe: [
      "SALAH: harga ditanyakan いくら.",
      "BENAR: なんの ほん menanyakan jenis/isi buku.",
      "SALAH: pemilik ditanyakan だれの.",
      "SALAH: tempat ditanyakan どこ."
    ]
  },
  "b2-40": {
    qa: "だれの = milik siapa.",
    oe: [
      "SALAH: harga ditanyakan いくら.",
      "SALAH: 'apa' memakai なん.",
      "SALAH: tempat ditanyakan どこ.",
      "BENAR: だれの ですか = 'milik siapa?'."
    ]
  },
  "b2-41": {
    qa: "ちがいます = salah/bukan; ミラーさんのです = milik Sdr. Miller.",
    oe: [
      "BENAR: その ざっし (majalah itu) dan いいえ、ちがいます。ミラーさんのです (Tidak, salah. Milik Sdr. Miller) cocok dengan terjemahan ini.",
      "SALAH: pertanyaannya tentang 'Anda', bukan Sdr. Miller.",
      "SALAH: jawabannya いいえ, bukan はい.",
      "SALAH: その berarti 'itu', bukan 'ini'."
    ]
  },
  "b2-42": {
    qa: "あれ = itu jauh; なん = apa; じしょ = kamus.",
    oe: [
      "SALAH: あれ bukan 'ini'.",
      "SALAH: なん bukan 'siapa'.",
      "BENAR: あれは なんですか menanyakan 'Apa itu?' dan じしょです menjawab 'Itu kamus'.",
      "SALAH: なん bukan 'di mana'."
    ]
  },
  "b2-43": {
    qa: "これ = ini; わたしの とけい = jam saya.",
    oe: [
      "SALAH: あなたの berarti milik Anda.",
      "SALAH: tidak ada か, jadi bukan pertanyaan.",
      "SALAH: 'itu' memakai それ/あれ.",
      "BENAR: これは わたしの とけいです menggabungkan これ (ini) + わたしの とけい (jam saya)."
    ]
  },
  "b2-44": {
    qa: "はい membenarkan; わたしのです = milik saya.",
    oe: [
      "SALAH: はい bukan 'tidak'.",
      "SALAH: その berarti 'itu', bukan 'ini'.",
      "BENAR: その かぎは あなたのですか dijawab はい、わたしのです yang berarti 'Ya, milik saya'.",
      "SALAH: nama yang disebut tidak ada dalam dialog."
    ]
  },
  "b2-45": {
    qa: "この しんぶん = koran ini; だれの = milik siapa.",
    oe: [
      "BENAR: この しんぶんは だれのですか berarti 'Koran ini milik siapa?' dan dijawab ヤンさんのです (Milik Sdr. Yan).",
      "SALAH: だれの menanyakan pemilik, bukan jenis.",
      "SALAH: この berarti 'ini', bukan 'itu'.",
      "SALAH: だれの menanyakan pemilik, bukan tempat."
    ]
  },
  "b2-46": {
    qa: "いいえ、そうじゃありません = tidak, bukan begitu.",
    oe: [
      "SALAH: あの berarti 'itu', bukan 'ini'; jawabannya juga negatif.",
      "SALAH: いいえ berarti tidak, bukan ya.",
      "BENAR: あの ノートは あなたのですか dijawab いいえ、そうじゃありません yang berarti 'Tidak, bukan'.",
      "SALAH: nama Sdr. Miller tidak ada dalam dialog."
    ]
  },
  "b2-47": {
    qa: "Kepemilikan memakai の: わたしの じしょ.",
    oe: [
      "SALAH: dua kali は membuat わたし bukan penanda milik.",
      "BENAR: これは わたしの じしょです = 'Ini kamus saya'.",
      "SALAH: ですか menjadikannya pertanyaan.",
      "SALAH: tanpa の, わたし じしょ tidak sah."
    ]
  },
  "b2-48": {
    qa: "それ = itu dekat lawan bicara; の menghubungkan pemilik dan benda.",
    oe: [
      "BENAR: それ menunjuk benda dekat lawan bicara dan サントスさんの かさ menyatakan milik Sdr. Santos.",
      "SALAH: は pada サントスさん salah; kepemilikan butuh の.",
      "SALAH: ですか menjadikannya pertanyaan.",
      "SALAH: あれ menunjuk benda jauh, bukan dekat lawan bicara."
    ]
  },
  "b2-49": {
    qa: "あの + kata benda, lalu わたしのです untuk kepemilikan.",
    oe: [
      "SALAH: あれ tidak boleh langsung diikuti kata benda.",
      "BENAR: あの くるま menunjuk mobil yang jauh dan わたしのです menandai kepemilikan 'milik saya'.",
      "SALAH: tanpa の, kalimat berarti 'mobil itu adalah saya'.",
      "SALAH: この menunjuk dekat pembicara, bukan jauh."
    ]
  },
  "b2-50": {
    qa: "Pola pilihan memakai か dua kali: ～ですか、～ですか.",
    oe: [
      "SALAH: も berarti 'juga', bukan pilihan.",
      "SALAH: と menghubungkan benda, bukan pola pilihan.",
      "BENAR: ざっしですか、しんぶんですか = 'majalah atau koran?'.",
      "SALAH: が menandai subjek, bukan pilihan."
    ]
  },
  "b2-27": {
    qa: "「buku」 dalam bahasa Jepang adalah ほん.",
    oe: [
      "SALAH: じしょ berarti kamus, bukan buku.",
      "BENAR: ほん berarti buku.",
      "SALAH: しんぶん berarti koran, bukan buku.",
      "SALAH: ざっし berarti majalah, bukan buku."
    ]
  },
  "b2-28": {
    qa: "「kamus」 dalam bahasa Jepang adalah じしょ.",
    oe: [
      "BENAR: じしょ berarti kamus.",
      "SALAH: ノート berarti buku catatan, bukan kamus.",
      "SALAH: ざっし berarti majalah, bukan kamus.",
      "SALAH: ほん berarti buku, bukan kamus."
    ]
  },
  "b2-29": {
    qa: "「majalah」 dalam bahasa Jepang adalah ざっし.",
    oe: [
      "SALAH: ほん berarti buku, bukan majalah.",
      "SALAH: しんぶん berarti koran, bukan majalah.",
      "BENAR: ざっし berarti majalah.",
      "SALAH: じしょ berarti kamus, bukan majalah."
    ]
  },
  "b2-30": {
    qa: "「koran」 dalam bahasa Jepang adalah しんぶん.",
    oe: [
      "SALAH: ざっし berarti majalah, bukan koran.",
      "SALAH: ノート berarti buku catatan, bukan koran.",
      "BENAR: しんぶん berarti koran.",
      "SALAH: じしょ berarti kamus, bukan koran."
    ]
  },
  "b2-31": {
    qa: "「buku catatan」 dalam bahasa Jepang adalah ノート.",
    oe: [
      "BENAR: ノート berarti buku catatan.",
      "SALAH: ざっし berarti majalah, bukan buku catatan.",
      "SALAH: ほん berarti buku, bukan buku catatan.",
      "SALAH: しんぶん berarti koran, bukan buku catatan."
    ]
  },
  "b2-32": {
    qa: "「tas」 dalam bahasa Jepang adalah かばん.",
    oe: [
      "SALAH: かさ berarti payung, bukan tas.",
      "BENAR: かばん berarti tas.",
      "SALAH: かぎ berarti kunci, bukan tas.",
      "SALAH: とけい berarti jam, bukan tas."
    ]
  },
  "b2-33": {
    qa: "「kunci」 dalam bahasa Jepang adalah かぎ.",
    oe: [
      "SALAH: かさ berarti payung, bukan kunci.",
      "BENAR: かぎ berarti kunci.",
      "SALAH: とけい berarti jam, bukan kunci.",
      "SALAH: かばん berarti tas, bukan kunci."
    ]
  },
  "b2-34": {
    qa: "「jam」 dalam bahasa Jepang adalah とけい.",
    oe: [
      "SALAH: かさ berarti payung, bukan jam.",
      "SALAH: かぎ berarti kunci, bukan jam.",
      "SALAH: くるま berarti mobil, bukan jam.",
      "BENAR: とけい berarti jam (jam tangan/dinding)."
    ]
  },
  "b2-35": {
    qa: "「payung」 dalam bahasa Jepang adalah かさ.",
    oe: [
      "BENAR: かさ berarti payung.",
      "SALAH: かぎ berarti kunci, bukan payung.",
      "SALAH: かばん berarti tas, bukan payung.",
      "SALAH: とけい berarti jam, bukan payung."
    ]
  },
  "b2-36": {
    qa: "「mobil」 dalam bahasa Jepang adalah くるま.",
    oe: [
      "SALAH: かさ berarti payung, bukan mobil.",
      "BENAR: くるま berarti mobil.",
      "SALAH: とけい berarti jam, bukan mobil.",
      "SALAH: かばん berarti tas, bukan mobil."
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
  if (!/^b2-\d+$/.test(key)) {
    errors.push(`${key}: id bukan bab 02`);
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
