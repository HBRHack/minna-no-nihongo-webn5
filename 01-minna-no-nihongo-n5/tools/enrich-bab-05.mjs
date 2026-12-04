import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const dataDir = join(root, "web", "data", "bank");
const file = join(dataDir, "bab-05.json");

const FURIGANA_PAIR_RE = /([0-9０-９,]*[\u4e00-\u9faf々ヶ]+)\[([\u3040-\u309f\u30a0-\u30ffー]+)\]/g;

function findBareKanji(str) {
  const stripped = String(str || "").replace(FURIGANA_PAIR_RE, "");
  return stripped.match(/[\u4e00-\u9faf々ヶ]+/g);
}

const DATA = {
  "b5-05": {
    qa: "で menandai alat transportasi: でんしゃで いきます.",
    oe: [
      "BENAR: で menunjukkan naik kereta listrik.",
      "SALAH: に menandai waktu/tujuan.",
      "SALAH: と berarti 'bersama'.",
      "SALAH: へ menandai arah tujuan."
    ]
  },
  "b5-06": {
    qa: "Kendaraan yang dipakai ditandai で.",
    oe: [
      "SALAH: に menandai waktu/tujuan.",
      "BENAR: ひこうきで = 'naik pesawat'.",
      "SALAH: と berarti 'bersama'.",
      "SALAH: を menandai objek."
    ]
  },
  "b5-07": {
    qa: "で menandai alat transportasi: タクシーで.",
    oe: [
      "SALAH: を menandai objek.",
      "SALAH: が menandai subjek.",
      "BENAR: タクシーで かえります = 'pulang naik taksi'.",
      "SALAH: へ menandai arah tujuan."
    ]
  },
  "b5-08": {
    qa: "で menandai alat transportasi: ちかてつで.",
    oe: [
      "BENAR: ちかてつで いきます = 'pergi naik kereta bawah tanah'.",
      "SALAH: へ menandai arah.",
      "SALAH: と berarti 'bersama'.",
      "SALAH: に menandai waktu/tujuan."
    ]
  },
  "b5-09": {
    qa: "と menandai orang yang menemani: かぞくと.",
    oe: [
      "SALAH: で menandai alat transportasi.",
      "SALAH: に menandai waktu/tujuan.",
      "SALAH: へ menandai arah.",
      "BENAR: かぞくと きました = 'datang bersama keluarga'."
    ]
  },
  "b5-10": {
    qa: "と berarti 'bersama': ともだちと.",
    oe: [
      "BENAR: ともだちと いきます = 'pergi bersama teman'.",
      "SALAH: を menandai objek.",
      "SALAH: が menandai subjek.",
      "SALAH: で menandai alat/tempat."
    ]
  },
  "b5-11": {
    qa: "Sendirian memakai ひとりで, bukan ひとりと.",
    oe: [
      "BENAR: ひとりで = 'sendirian'.",
      "SALAH: へ menandai arah.",
      "SALAH: ひとりと berarti 'bersama satu orang'.",
      "SALAH: に menandai waktu/tujuan."
    ]
  },
  "b5-12": {
    qa: "Berjalan kaki memakai あるいて tanpa partikel で.",
    oe: [
      "SALAH: あるいてに tidak sah; あるいて sudah bentuk -te.",
      "BENAR: あるいて いきます = 'pergi dengan berjalan kaki'.",
      "SALAH: あるいてで tidak sah; で tidak ditambahkan lagi.",
      "SALAH: あるいてを tidak sah."
    ]
  },
  "b5-13": {
    qa: "Tanggal spesifik ditandai に.",
    oe: [
      "BENAR: 24日[にじゅうよっか]に menandai tanggal kedatangan.",
      "SALAH: を menandai objek.",
      "SALAH: へ menandai arah.",
      "SALAH: で menandai tempat/alat."
    ]
  },
  "b5-14": {
    qa: "どこも + kata kerja negatif = tidak pergi ke mana pun.",
    oe: [
      "SALAH: で menandai tempat/alat.",
      "SALAH: は menandai topik.",
      "SALAH: と berarti 'bersama'.",
      "BENAR: どこも いきませんでした = 'tidak pergi ke mana pun'."
    ]
  },
  "b5-15": {
    qa: "Negatif sopan dari いきます adalah いきません.",
    oe: [
      "SALAH: いきます positif.",
      "SALAH: いきました positif lampau.",
      "BENAR: いきません = negatif non-lampau.",
      "SALAH: いきませんでした negatif lampau."
    ]
  },
  "b5-16": {
    qa: "Lampau sopan dari いきます adalah いきました.",
    oe: [
      "SALAH: いきません negatif.",
      "SALAH: いきませんでした negatif lampau.",
      "BENAR: いきました = lampau positif.",
      "SALAH: いきます non-lampau."
    ]
  },
  "b5-17": {
    qa: "Lampau negatif sopan dari いきます adalah いきませんでした.",
    oe: [
      "SALAH: いきました positif lampau.",
      "BENAR: いきませんでした = lampau negatif.",
      "SALAH: いきます non-lampau positif.",
      "SALAH: いきません negatif non-lampau."
    ]
  },
  "b5-18": {
    qa: "Lampau sopan dari きます adalah きました.",
    oe: [
      "SALAH: きませんでした negatif lampau.",
      "SALAH: きません negatif non-lampau.",
      "BENAR: きました = lampau positif.",
      "SALAH: きます non-lampau."
    ]
  },
  "b5-19": {
    qa: "Lampau negatif sopan dari きます adalah きませんでした.",
    oe: [
      "BENAR: きませんでした = lampau negatif.",
      "SALAH: きません negatif non-lampau.",
      "SALAH: きました positif lampau.",
      "SALAH: きます positif non-lampau."
    ]
  },
  "b5-20": {
    qa: "Lampau sopan dari かえります adalah かえりました.",
    oe: [
      "SALAH: かえりませんでした negatif lampau.",
      "SALAH: かえります non-lampau.",
      "BENAR: かえりました = lampau positif.",
      "SALAH: かえりません negatif non-lampau."
    ]
  },
  "b5-21": {
    qa: "Negatif sopan dari かえります adalah かえりません.",
    oe: [
      "SALAH: かえります positif.",
      "SALAH: かえりませんでした negatif lampau.",
      "BENAR: かえりません = negatif non-lampau.",
      "SALAH: かえりました positif lampau."
    ]
  },
  "b5-22": {
    qa: "Negatif sopan dari きます adalah きません.",
    oe: [
      "BENAR: きません = negatif non-lampau.",
      "SALAH: きました positif lampau.",
      "SALAH: きます positif non-lampau.",
      "SALAH: きませんでした negatif lampau."
    ]
  },
  "b5-33": {
    qa: "4月[しがつ] dibaca しがつ, bukan よんがつ.",
    oe: [
      "SALAH: よんがつ salah untuk bulan.",
      "SALAH: しげつ tidak ada.",
      "SALAH: よがつ tidak ada.",
      "BENAR: 4月[しがつ] dibaca しがつ."
    ]
  },
  "b5-34": {
    qa: "7月[しちがつ] dibaca しちがつ, bukan なながつ.",
    oe: [
      "SALAH: ひちがつ tidak ada.",
      "SALAH: なながつ bukan bacaan baku bulan.",
      "BENAR: 7月[しちがつ] dibaca しちがつ.",
      "SALAH: しちげつ salah; memakai がつ."
    ]
  },
  "b5-35": {
    qa: "9月[くがつ] dibaca くがつ, bukan きゅうがつ.",
    oe: [
      "BENAR: 9月[くがつ] dibaca くがつ.",
      "SALAH: ここのがつ tidak ada.",
      "SALAH: きゅうがつ bukan bacaan baku bulan.",
      "SALAH: くげつ salah; memakai がつ."
    ]
  },
  "b5-36": {
    qa: "Tanggal berakhiran 4 memakai よっか: 24日[にじゅうよっか].",
    oe: [
      "SALAH: にじゅうしにち salah; 4 pada tanggal dibaca よっか.",
      "BENAR: 24日[にじゅうよっか] dibaca にじゅうよっか.",
      "SALAH: にじゅうよんにち salah.",
      "SALAH: はつか adalah tanggal 20."
    ]
  },
  "b5-37": {
    qa: "20日[はつか] dibaca はつか.",
    oe: [
      "SALAH: はたち adalah bacaan umur 20 tahun.",
      "BENAR: 20日[はつか] dibaca はつか.",
      "SALAH: にじゅうか tidak ada.",
      "SALAH: にじゅうにち salah untuk tanggal 20."
    ]
  },
  "b5-38": {
    qa: "Tanggal 1 dibaca ついたち.",
    oe: [
      "SALAH: いちか tidak ada.",
      "BENAR: 1日[ついたち] dibaca ついたち.",
      "SALAH: いちにち berarti 'satu hari penuh'.",
      "SALAH: ついたちか tidak ada."
    ]
  },
  "b5-39": {
    qa: "14日[じゅうよっか] dibaca じゅうよっか.",
    oe: [
      "BENAR: 14日[じゅうよっか] dibaca じゅうよっか.",
      "SALAH: じゅうしにち salah; 4 pada tanggal dibaca よっか.",
      "SALAH: じゅうようか salah; 4 bukan よう.",
      "SALAH: じゅうよんにち salah."
    ]
  },
  "b5-40": {
    qa: "Kata tanya いつ tidak pernah diikuti partikel に.",
    oe: [
      "SALAH: いつで tidak sah; で tidak menempel pada いつ.",
      "SALAH: いつへ tidak sah.",
      "SALAH: いつに tidak sah; いつ tidak memakai に.",
      "BENAR: いつ にほんへ きましたか = 'Kapan datang ke Jepang?'."
    ]
  },
  "b5-41": {
    qa: "Bulan sebagai waktu spesifik pada jawaban ditandai に.",
    oe: [
      "SALAH: で menandai tempat/alat.",
      "SALAH: と berarti 'dan/bersama'.",
      "SALAH: を menandai objek.",
      "BENAR: 3月[さんがつ]に きました = 'datang pada bulan Maret'."
    ]
  },
  "b5-42": {
    qa: "Urutannya: orang と + kendaraan で + tujuan へ + いきます.",
    oe: [
      "BENAR: かぞくと (bersama keluarga) + しんかんせんで (alat) + きょうとへ (tujuan) memakai pasangan partikel yang tepat.",
      "SALAH: しんかんせんへ dan きょうとで partikelnya tertukar.",
      "SALAH: かぞくで dan しんかんせんと partikelnya tertukar.",
      "SALAH: かぞくへ dan きょうとと partikelnya tertukar."
    ]
  },
  "b5-43": {
    qa: "Kendaraan memakai で dan tujuan memakai へ.",
    oe: [
      "SALAH: じてんしゃに salah; kendaraan memakai で.",
      "SALAH: じてんしゃと berarti 'bersama sepeda'.",
      "BENAR: じてんしゃで menandai alat transportasi dan がっこうへ menandai arah tujuan.",
      "SALAH: がっこうで dan じてんしゃへ partikelnya tertukar."
    ]
  },
  "b5-44": {
    qa: "かぞくと = bersama keluarga; ひこうきで = naik pesawat; くにへ かえります = pulang ke negara asal.",
    oe: [
      "SALAH: かぞく bukan 'teman', dan くに = negara asal.",
      "SALAH: かえります berarti pulang, bukan datang.",
      "BENAR: かぞくと (bersama keluarga), ひこうきで (naik pesawat), dan くにへ かえります (pulang ke negara asal) sesuai semua.",
      "SALAH: かぞくと berarti bersama keluarga, bukan sendirian."
    ]
  },
  "b5-45": {
    qa: "Sendirian memakai ひとりで, dan berjalan kaki cukup あるいて.",
    oe: [
      "SALAH: ひとりに salah; memakai ひとりで.",
      "SALAH: あるいてで salah; で tidak ditambahkan.",
      "BENAR: ひとりで (sendirian, tanpa と) + あるいて (berjalan kaki, tanpa で) + えきへ tepat seluruhnya.",
      "SALAH: ひとりと dan あるいてで keduanya salah."
    ]
  },
  "b5-46": {
    qa: "どこも dengan kata kerja negatif berarti 'tidak ke mana pun'.",
    oe: [
      "SALAH: どこも + negatif justru menyangkal.",
      "BENAR: にちようび (hari Minggu) + どこへも いきません (tidak pergi ke mana pun) bermakna tepat.",
      "SALAH: bukan 'banyak tempat'.",
      "SALAH: かえりません berarti pulang, bukan pergi."
    ]
  },
  "b5-47": {
    qa: "Tanggal spesifik ditandai に.",
    oe: [
      "SALAH: と menghubungkan benda.",
      "SALAH: で menandai tempat/alat.",
      "SALAH: を menandai objek.",
      "BENAR: 4月[しがつ] 20日[はつか]に にほんへ きました."
    ]
  },
  "b5-48": {
    qa: "Pulang ke negara asal memakai かえります, bukan いきます.",
    oe: [
      "SALAH: きます berarti datang.",
      "BENAR: くにへ かえります = 'pulang ke negara asal'.",
      "SALAH: くにで salah; arah memakai へ.",
      "SALAH: いきます berarti pergi, bukan pulang."
    ]
  },
  "b5-49": {
    qa: "Datang ke tempat pembicara memakai きました.",
    oe: [
      "SALAH: いきました berarti pergi.",
      "BENAR: にほんへ きました = 'datang ke Jepang'.",
      "SALAH: かえりました berarti pulang.",
      "SALAH: にほんで salah; arah memakai へ."
    ]
  },
  "b5-50": {
    qa: "いつ menanyakan waktu dan tidak memerlukan partikel に.",
    oe: [
      "BENAR: いつ menanyakan 'kapan'.",
      "SALAH: どこ menanyakan tempat.",
      "SALAH: なに menanyakan benda.",
      "SALAH: だれ menanyakan orang."
    ]
  },
  "b5-23": {
    qa: "いきます berarti pergi.",
    oe: [
      "SALAH: 'datang' adalah きます, bukan いきます.",
      "SALAH: 'pulang' adalah かえります, bukan いきます.",
      "BENAR: いきます berarti pergi.",
      "SALAH: 'menunggu' adalah まちます, bukan いきます."
    ]
  },
  "b5-24": {
    qa: "きます berarti datang.",
    oe: [
      "SALAH: 'pergi' adalah いきます, bukan きます.",
      "SALAH: 'membeli' adalah かいます, bukan きます.",
      "BENAR: きます berarti datang.",
      "SALAH: 'pulang' adalah かえります, bukan きます."
    ]
  },
  "b5-25": {
    qa: "かえります berarti pulang.",
    oe: [
      "SALAH: 'naik' adalah のります, bukan かえります.",
      "SALAH: 'pergi' adalah いきます, bukan かえります.",
      "SALAH: 'datang' adalah きます, bukan かえります.",
      "BENAR: かえります berarti pulang."
    ]
  },
  "b5-26": {
    qa: "でんしゃ berarti kereta listrik.",
    oe: [
      "SALAH: 'pesawat' adalah ひこうき, bukan でんしゃ.",
      "BENAR: でんしゃ berarti kereta listrik.",
      "SALAH: 'kapal laut' adalah ふね, bukan でんしゃ.",
      "SALAH: 'sepeda' adalah じてんしゃ, bukan でんしゃ."
    ]
  },
  "b5-27": {
    qa: "ひこうき berarti pesawat.",
    oe: [
      "SALAH: 'sepeda' adalah じてんしゃ, bukan ひこうき.",
      "BENAR: ひこうき berarti pesawat.",
      "SALAH: 'taksi' adalah タクシー, bukan ひこうき.",
      "SALAH: 'kereta' adalah でんしゃ, bukan ひこうき."
    ]
  },
  "b5-28": {
    qa: "じてんしゃ berarti sepeda.",
    oe: [
      "SALAH: 'kereta bawah tanah' adalah ちかてつ, bukan じてんしゃ.",
      "SALAH: 'bus' adalah バス, bukan じてんしゃ.",
      "SALAH: 'motor' adalah バイク, bukan じてんしゃ.",
      "BENAR: じてんしゃ berarti sepeda."
    ]
  },
  "b5-29": {
    qa: "ちかてつ berarti kereta bawah tanah.",
    oe: [
      "SALAH: 'kereta cepat' adalah しんかんせん atau きゅうこう, bukan ちかてつ.",
      "SALAH: 'bus' adalah バス, bukan ちかてつ.",
      "SALAH: 'taksi' adalah タクシー, bukan ちかてつ.",
      "BENAR: ちかてつ berarti kereta bawah tanah."
    ]
  },
  "b5-30": {
    qa: "あるいて berarti dengan berjalan kaki.",
    oe: [
      "SALAH: 'sendirian' adalah ひとりで, bukan あるいて.",
      "BENAR: あるいて berarti dengan berjalan kaki.",
      "SALAH: 'dengan berlari' adalah はしって, bukan あるいて.",
      "SALAH: 'naik sepeda' adalah じてんしゃで, bukan あるいて."
    ]
  },
  "b5-31": {
    qa: "ひとりで berarti sendirian.",
    oe: [
      "SALAH: 'bersama keluarga' adalah かぞくと, bukan ひとりで.",
      "SALAH: 'berdua' adalah ふたりで, bukan ひとりで.",
      "SALAH: 'bersama teman' adalah ともだちと, bukan ひとりで.",
      "BENAR: ひとりで berarti sendirian."
    ]
  },
  "b5-32": {
    qa: "かぞく berarti keluarga.",
    oe: [
      "BENAR: かぞく berarti keluarga.",
      "SALAH: 'guru' adalah せんせい, bukan かぞく.",
      "SALAH: 'teman' adalah ともだち, bukan かぞく.",
      "SALAH: 'tetangga' bukan arti dari かぞく."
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
  if (!/^b5-\d+$/.test(key)) {
    errors.push(`${key}: id bukan bab 05`);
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
