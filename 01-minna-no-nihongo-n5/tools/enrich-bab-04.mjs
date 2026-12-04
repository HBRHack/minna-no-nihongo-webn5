import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const dataDir = join(root, "web", "data", "bank");
const file = join(dataDir, "bab-04.json");

const FURIGANA_PAIR_RE = /([0-9０-９,]*[\u4e00-\u9faf々ヶ]+)\[([\u3040-\u309f\u30a0-\u30ffー]+)\]/g;

function findBareKanji(str) {
  const stripped = String(str || "").replace(FURIGANA_PAIR_RE, "");
  return stripped.match(/[\u4e00-\u9faf々ヶ]+/g);
}

const DATA = {
  "b4-11": {
    qa: "Waktu berupa jam spesifik memakai に.",
    oe: [
      "SALAH: で menandai tempat/alat.",
      "SALAH: へ menandai arah.",
      "BENAR: 6じに menandai waktu bangun.",
      "SALAH: を menandai objek."
    ]
  },
  "b4-12": {
    qa: "Hari dalam seminggu boleh memakai に.",
    oe: [
      "BENAR: にちようびに menandai hari bekerja.",
      "SALAH: で menandai tempat/alat.",
      "SALAH: と berarti 'dan/bersama'.",
      "SALAH: を menandai objek."
    ]
  },
  "b4-13": {
    qa: "Jam spesifik memakai に; あした tidak memakai に.",
    oe: [
      "SALAH: で menandai tempat/alat.",
      "SALAH: を menandai objek.",
      "BENAR: 9じに menandai waktu mulai.",
      "SALAH: と berarti 'dan/bersama'."
    ]
  },
  "b4-14": {
    qa: "3じ adalah waktu spesifik, jadi memakai に.",
    oe: [
      "BENAR: 3じに menandai waktu selesai.",
      "SALAH: と berarti 'dan/bersama'.",
      "SALAH: で menandai tempat/alat.",
      "SALAH: を menandai objek."
    ]
  },
  "b4-15": {
    qa: "まいにち tidak memakai に, tetapi jam tetap memakai に.",
    oe: [
      "SALAH: で menandai tempat/alat.",
      "BENAR: 11じに menandai waktu tidur.",
      "SALAH: へ menandai arah.",
      "SALAH: を menandai objek."
    ]
  },
  "b4-16": {
    qa: "から menandai titik awal: dari jam 9.",
    oe: [
      "BENAR: 9じから = 'dari jam 9'.",
      "SALAH: まで menandai titik akhir ('sampai').",
      "SALAH: に menandai waktu tertentu, bukan awal rentang.",
      "SALAH: と berarti 'dan/bersama'."
    ]
  },
  "b4-17": {
    qa: "から menunjukkan waktu mulai.",
    oe: [
      "SALAH: と berarti 'dan/bersama'.",
      "SALAH: に menandai waktu tertentu.",
      "SALAH: まで menandai titik akhir.",
      "BENAR: 12じから = 'dari jam 12'."
    ]
  },
  "b4-18": {
    qa: "まで menandai titik akhir: sampai jam 5.",
    oe: [
      "SALAH: と berarti 'dan/bersama'.",
      "SALAH: から menandai titik awal.",
      "BENAR: 5じまで = 'sampai jam 5'.",
      "SALAH: に menandai waktu tertentu."
    ]
  },
  "b4-19": {
    qa: "まで menunjukkan batas akhir waktu.",
    oe: [
      "SALAH: から menandai titik awal.",
      "BENAR: 10じまで = 'sampai jam 10'.",
      "SALAH: に menandai waktu tertentu.",
      "SALAH: と berarti 'dan/bersama'."
    ]
  },
  "b4-20": {
    qa: "と menghubungkan dua kata benda setara: Sabtu dan Minggu.",
    oe: [
      "BENAR: どようびと にちようび = 'Sabtu dan Minggu'.",
      "SALAH: も berarti 'juga', bukan 'dan'.",
      "SALAH: に menandai waktu.",
      "SALAH: から menandai awal rentang."
    ]
  },
  "b4-21": {
    qa: "と menggabungkan dua kata benda: 2じと 4じ.",
    oe: [
      "SALAH: も berarti 'juga'.",
      "SALAH: に menandai waktu.",
      "BENAR: 2じと 4じ = 'jam 2 dan jam 4'.",
      "SALAH: まで menandai batas akhir."
    ]
  },
  "b4-22": {
    qa: "あした adalah waktu relatif sehingga tidak memakai に; は menandai topik.",
    oe: [
      "SALAH: を menandai objek.",
      "SALAH: に tidak dipakai pada あした.",
      "SALAH: と berarti 'dan/bersama'.",
      "BENAR: あしたは menandai 'besok' sebagai topik."
    ]
  },
  "b4-23": {
    qa: "Negatif non-lampau dibentuk ～ません.",
    oe: [
      "BENAR: はたらきません = 'tidak bekerja' (sekarang/kebiasaan).",
      "SALAH: はたらきます positif.",
      "SALAH: はたらきませんでした negatif lampau.",
      "SALAH: はたらきました positif lampau."
    ]
  },
  "b4-24": {
    qa: "きのう menunjukkan lampau, jadi ～ました.",
    oe: [
      "SALAH: べんきょうします non-lampau.",
      "SALAH: negatif lampau, bertentangan dengan 'belajar'.",
      "SALAH: negatif non-lampau.",
      "BENAR: べんきょうしました = 'belajar' (lampau)."
    ]
  },
  "b4-25": {
    qa: "Negatif lampau memakai ～ませんでした.",
    oe: [
      "SALAH: おきます non-lampau positif.",
      "BENAR: おきませんでした = 'tidak bangun' (lampau).",
      "SALAH: おきません negatif non-lampau.",
      "SALAH: おきました positif lampau."
    ]
  },
  "b4-26": {
    qa: "Kejadian kemarin memakai ～ました.",
    oe: [
      "SALAH: ねません negatif non-lampau.",
      "SALAH: ねませんでした negatif lampau.",
      "BENAR: ねました = 'tidur' (lampau).",
      "SALAH: ねます non-lampau."
    ]
  },
  "b4-27": {
    qa: "Negatif non-lampau memakai ～ません.",
    oe: [
      "BENAR: おわりません = 'tidak selesai'.",
      "SALAH: おわりました positif lampau.",
      "SALAH: おわります positif non-lampau.",
      "SALAH: おわりませんでした negatif lampau."
    ]
  },
  "b4-28": {
    qa: "きのう menandakan lampau positif, jadi ～ました.",
    oe: [
      "BENAR: やすみました = 'libur/beristirahat' (lampau).",
      "SALAH: negatif lampau.",
      "SALAH: negatif non-lampau.",
      "SALAH: positif non-lampau."
    ]
  },
  "b4-29": {
    qa: "Kebiasaan non-lampau memakai ～ます.",
    oe: [
      "SALAH: negatif lampau.",
      "SALAH: negatif non-lampau.",
      "SALAH: positif lampau.",
      "BENAR: おきます = 'bangun' (kebiasaan)."
    ]
  },
  "b4-30": {
    qa: "きのう dan rentang waktu lampau menuntut ～ました.",
    oe: [
      "SALAH: negatif non-lampau.",
      "BENAR: はたらきました = 'bekerja' (lampau).",
      "SALAH: negatif lampau.",
      "SALAH: positif non-lampau."
    ]
  },
  "b4-31": {
    qa: "あした adalah masa depan, jadi negatifnya ～ません.",
    oe: [
      "SALAH: positif non-lampau.",
      "SALAH: positif lampau.",
      "SALAH: negatif lampau.",
      "BENAR: べんきょうしません = 'tidak belajar' (akan datang)."
    ]
  },
  "b4-32": {
    qa: "Peristiwa lampau negatif memakai ～ませんでした.",
    oe: [
      "SALAH: negatif non-lampau.",
      "SALAH: positif lampau.",
      "BENAR: ねませんでした = 'tidak tidur' (lampau).",
      "SALAH: positif non-lampau."
    ]
  },
  "b4-33": {
    qa: "Rapat yang sudah selesai dinyatakan dengan ～ました.",
    oe: [
      "BENAR: おわりました = 'selesai' (lampau).",
      "SALAH: おわります non-lampau.",
      "SALAH: おわりません negatif non-lampau.",
      "SALAH: おわりませんでした negatif lampau."
    ]
  },
  "b4-34": {
    qa: "Negatif lampau dibentuk ～ません + でした.",
    oe: [
      "SALAH: やすみません negatif non-lampau.",
      "SALAH: やすみますでした tidak sah; でした tidak menempel pada ます.",
      "SALAH: やすみました positif lampau.",
      "BENAR: やすみませんでした = negatif lampau."
    ]
  },
  "b4-35": {
    qa: "Lampau positif dibentuk ～ます → ～ました.",
    oe: [
      "BENAR: おきました = lampau positif.",
      "SALAH: おきます non-lampau.",
      "SALAH: おきませんでした negatif lampau.",
      "SALAH: おきません negatif non-lampau."
    ]
  },
  "b4-36": {
    qa: "Negatif non-lampau dibentuk ～ます → ～ません.",
    oe: [
      "BENAR: べんきょうしません = negatif non-lampau.",
      "SALAH: negatif lampau.",
      "SALAH: positif non-lampau.",
      "SALAH: positif lampau."
    ]
  },
  "b4-37": {
    qa: "なんじ menanyakan jam.",
    oe: [
      "SALAH: いつ menanyakan kapan (tanggal/hari).",
      "BENAR: なんじですか menanyakan jam.",
      "SALAH: なんぷん menanyakan menit.",
      "SALAH: なんにち menanyakan tanggal."
    ]
  },
  "b4-38": {
    qa: "はん diletakkan setelah jam: 9じはん.",
    oe: [
      "SALAH: はん9じ salah; はん tidak mendahului jam.",
      "SALAH: 9じ30はん tidak sah; はん sudah berarti 30 menit.",
      "SALAH: 10じはん berarti 10.30.",
      "BENAR: 9じはん = 09.30."
    ]
  },
  "b4-39": {
    qa: "Jam 4 dibaca よじ, bukan よんじ.",
    oe: [
      "SALAH: しじ bukan bacaan jam 4.",
      "BENAR: 4時[よじ] dibaca よじ.",
      "SALAH: よんじ salah untuk jam.",
      "SALAH: よんじか tidak ada; か bukan bagian bacaan jam."
    ]
  },
  "b4-40": {
    qa: "Jam 7 dibaca しちじ.",
    oe: [
      "SALAH: ななじか tidak ada.",
      "SALAH: ひちじ tidak ada.",
      "BENAR: 7時[しちじ] dibaca しちじ.",
      "SALAH: ななじ bukan bacaan baku untuk jam."
    ]
  },
  "b4-41": {
    qa: "Jam 9 dibaca くじ, bukan きゅうじ.",
    oe: [
      "SALAH: きゅうじ bukan bacaan baku jam 9.",
      "BENAR: 9時[くじ] dibaca くじ.",
      "SALAH: きゅじ tidak ada.",
      "SALAH: ここのじ tidak ada."
    ]
  },
  "b4-42": {
    qa: "1 menit dibaca いっぷん.",
    oe: [
      "SALAH: いちぷん salah; memakai bunyi rangkap っ.",
      "BENAR: 1分[いっぷん] dibaca いっぷん.",
      "SALAH: いちぶん berarti 'satu bagian'.",
      "SALAH: いちふん tidak ada."
    ]
  },
  "b4-43": {
    qa: "6 menit dibaca ろっぷん.",
    oe: [
      "SALAH: ろっふん salah; setelah っ menjadi ぷ.",
      "SALAH: ろくふん tidak memakai bunyi rangkap っ.",
      "BENAR: 6分[ろっぷん] dibaca ろっぷん.",
      "SALAH: ろくぷん salah."
    ]
  },
  "b4-44": {
    qa: "10 menit dibaca じゅっぷん.",
    oe: [
      "SALAH: じゅうぷん tidak memakai bunyi rangkap っ.",
      "BENAR: 10分[じゅっぷん] dibaca じゅっぷん.",
      "SALAH: じゅうぶん berarti 'cukup'.",
      "SALAH: じゅうふん tidak memakai ぷ."
    ]
  },
  "b4-45": {
    qa: "Karena jawabannya 6じに, pertanyaannya memakai なんじに.",
    oe: [
      "BENAR: なんじに menanyakan 'jam berapa (melakukan)'.",
      "SALAH: なんぷん menanyakan menit.",
      "SALAH: なんじ tanpa に tidak cocok dengan jawaban 6じに.",
      "SALAH: いつ menanyakan tanggal/hari, bukan jam."
    ]
  },
  "b4-46": {
    qa: "Rentang waktu memakai から (dari) dan まで (sampai).",
    oe: [
      "SALAH: と・も tidak menyatakan rentang.",
      "BENAR: 7じから 9じまで = 'dari jam 7 sampai jam 9'.",
      "SALAH: に・で tidak menyatakan rentang.",
      "SALAH: urutannya terbalik; まで・から bukan pola rentang."
    ]
  },
  "b4-47": {
    qa: "8 menit dibaca はっぷん.",
    oe: [
      "SALAH: はちふん tidak memakai bunyi rangkap っ.",
      "SALAH: はっふん salah; setelah っ menjadi ぷ.",
      "BENAR: 8分[はっぷん] dibaca はっぷん.",
      "SALAH: はちぷん salah."
    ]
  },
  "b4-48": {
    qa: "3 menit dibaca さんぷん.",
    oe: [
      "SALAH: さんふん salah; setelah ん menjadi ぷ.",
      "SALAH: さんぶん berarti 'tiga bagian'.",
      "SALAH: さっぷん salah; 3 dibaca さん, bukan さっ.",
      "BENAR: 3分[さんぷん] dibaca さんぷん."
    ]
  },
  "b4-49": {
    qa: "Pertanyaannya lampau, jadi jawaban negatifnya ～ませんでした.",
    oe: [
      "BENAR: べんきょうしませんでした = 'tidak belajar' (lampau).",
      "SALAH: べんきょうしません negatif non-lampau.",
      "SALAH: べんきょうします positif non-lampau.",
      "SALAH: べんきょうしました positif lampau."
    ]
  },
  "b4-50": {
    qa: "まいあさ = setiap pagi; 6じに おきます = bangun jam 6.",
    oe: [
      "SALAH: きのう berarti kemarin, bukan まいあさ.",
      "SALAH: おきます positif, bukan negatif.",
      "BENAR: まいあさ (setiap pagi) + 6じに (pada jam 6) + おきます (bangun) cocok seluruhnya.",
      "SALAH: おきます berarti bangun, bukan tidur."
    ]
  },
  "b4-05": {
    qa: "べんきょうします berarti belajar.",
    oe: [
      "SALAH: 'bekerja' adalah はたらきます, bukan べんきょうします.",
      "SALAH: 'tidur' adalah ねます, bukan べんきょうします.",
      "BENAR: べんきょうします berarti belajar.",
      "SALAH: 'selesai' adalah おわります, bukan べんきょうします."
    ]
  },
  "b4-06": {
    qa: "おわります berarti selesai.",
    oe: [
      "SALAH: 'bangun tidur' adalah おきます, bukan おわります.",
      "SALAH: 'belajar' adalah べんきょうします, bukan おわります.",
      "SALAH: 'bekerja' adalah はたらきます, bukan おわります.",
      "BENAR: おわります berarti selesai."
    ]
  },
  "b4-07": {
    qa: "いま berarti sekarang.",
    oe: [
      "SALAH: 'besok' adalah あした, bukan いま.",
      "BENAR: いま berarti sekarang.",
      "SALAH: 'setiap hari' adalah まいにち, bukan いま.",
      "SALAH: 'kemarin' adalah きのう, bukan いま."
    ]
  },
  "b4-08": {
    qa: "ごご berarti siang/sore setelah tengah hari (PM).",
    oe: [
      "SALAH: 'sekarang' adalah いま, bukan ごご.",
      "SALAH: 'kemarin' adalah きのう, bukan ごご.",
      "BENAR: ごご berarti siang/sore (PM), kebalikan dari ごぜん (AM).",
      "SALAH: 'pagi (AM)' adalah ごぜん, bukan ごご."
    ]
  },
  "b4-09": {
    qa: "きのう berarti kemarin.",
    oe: [
      "SALAH: 'besok' adalah あした, bukan きのう.",
      "SALAH: 'setiap hari' adalah まいにち, bukan きのう.",
      "SALAH: 'hari ini' adalah きょう, bukan きのう.",
      "BENAR: きのう berarti kemarin."
    ]
  },
  "b4-10": {
    qa: "「setiap pagi」 dalam bahasa Jepang adalah まいあさ.",
    oe: [
      "SALAH: まいばん berarti setiap malam, bukan setiap pagi.",
      "BENAR: まいあさ berarti setiap pagi (まい = setiap + あさ = pagi).",
      "SALAH: ごぜん berarti pagi/sebelum tengah hari (AM).",
      "SALAH: まいにち berarti setiap hari, bukan setiap pagi."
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
  if (!/^b4-\d+$/.test(key)) {
    errors.push(`${key}: id bukan bab 04`);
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
