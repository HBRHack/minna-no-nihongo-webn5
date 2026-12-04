import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const dataDir = join(root, "web", "data", "bank");
const file = join(dataDir, "bab-10.json");

const FURIGANA_PAIR_RE = /([0-9０-９,]*[\u4e00-\u9faf々ヶ]+)\[([\u3040-\u309f\u30a0-\u30ffー]+)\]/g;

function findBareKanji(str) {
  const stripped = String(str || "").replace(FURIGANA_PAIR_RE, "");
  return stripped.match(/[\u4e00-\u9faf々ヶ]+/g);
}

const DATA = {
  "b10-05": {
    qa: "まえ berarti 'depan', kebalikan dari うしろ.",
    oe: [
      "SALAH: 'belakang' adalah うしろ, bukan まえ.",
      "BENAR: まえ berarti 'depan'.",
      "SALAH: 'luar' adalah そと, bukan まえ.",
      "SALAH: 'dalam' adalah なか, bukan まえ."
    ]
  },
  "b10-06": {
    qa: "うしろ berarti 'belakang', kebalikan dari まえ.",
    oe: [
      "SALAH: 'depan' adalah まえ, bukan うしろ.",
      "SALAH: 'atas' adalah うえ, bukan うしろ.",
      "BENAR: うしろ berarti 'belakang'.",
      "SALAH: 'bawah' adalah した, bukan うしろ."
    ]
  },
  "b10-07": {
    qa: "みぎ berarti 'kanan', kebalikan dari ひだり.",
    oe: [
      "SALAH: 'kiri' adalah ひだり, bukan みぎ.",
      "BENAR: みぎ berarti 'kanan'.",
      "SALAH: 'antara' adalah あいだ, bukan みぎ.",
      "SALAH: 'dekat' adalah ちかく, bukan みぎ."
    ]
  },
  "b10-08": {
    qa: "ひだり berarti 'kiri', kebalikan dari みぎ.",
    oe: [
      "SALAH: 'sebelah' adalah となり, bukan ひだり.",
      "SALAH: 'luar' adalah そと, bukan ひだり.",
      "SALAH: 'kanan' adalah みぎ, bukan ひだり.",
      "BENAR: ひだり berarti 'kiri'."
    ]
  },
  "b10-09": {
    qa: "なか berarti 'dalam', kebalikan dari そと.",
    oe: [
      "BENAR: なか berarti 'dalam'.",
      "SALAH: 'bawah' adalah した, bukan なか.",
      "SALAH: 'luar' adalah そと, bukan なか.",
      "SALAH: 'atas' adalah うえ, bukan なか."
    ]
  },
  "b10-10": {
    qa: "そと berarti 'luar', kebalikan dari なか.",
    oe: [
      "SALAH: 'depan' adalah まえ, bukan そと.",
      "SALAH: 'dalam' adalah なか, bukan そと.",
      "SALAH: 'belakang' adalah うしろ, bukan そと.",
      "BENAR: そと berarti 'luar'."
    ]
  },
  "b10-11": {
    qa: "となり berarti 'sebelah' (persis berdampingan).",
    oe: [
      "SALAH: 'antara' adalah あいだ, bukan となり.",
      "BENAR: となり berarti 'sebelah'.",
      "SALAH: 'dalam' adalah なか, bukan となり.",
      "SALAH: 'dekat' adalah ちかく, bukan となり."
    ]
  },
  "b10-12": {
    qa: "ちかく berarti 'dekat' atau sekitar.",
    oe: [
      "SALAH: 'jauh' adalah とおい, bukan ちかく.",
      "SALAH: 'sebelah' adalah となり, bukan ちかく.",
      "BENAR: ちかく berarti 'dekat' atau sekitar.",
      "SALAH: 'antara' adalah あいだ, bukan ちかく."
    ]
  },
  "b10-13": {
    qa: "あいだ berarti 'antara', dipakai dalam pola A と B の あいだ.",
    oe: [
      "SALAH: 'sebelah' adalah となり, bukan あいだ.",
      "SALAH: 'luar' adalah そと, bukan あいだ.",
      "SALAH: 'dekat' adalah ちかく, bukan あいだ.",
      "BENAR: あいだ berarti 'antara'."
    ]
  },
  "b10-14": {
    qa: "はこ berarti 'kotak'.",
    oe: [
      "SALAH: 'baterai' adalah でんち, bukan はこ.",
      "SALAH: 'pintu' adalah ドア, bukan はこ.",
      "BENAR: はこ berarti 'kotak'.",
      "SALAH: 'rak' adalah たな, bukan はこ."
    ]
  },
  "b10-16": {
    qa: "Posisi うえ diikuti に untuk menyatakan tempat benda berada.",
    oe: [
      "BENAR: うえに あります menandai posisi dengan に.",
      "SALAH: で dipakai untuk tempat tindakan, bukan keberadaan statis.",
      "SALAH: を menandai objek tindakan, bukan posisi.",
      "SALAH: と menghubungkan benda, bukan posisi."
    ]
  },
  "b10-17": {
    qa: "Tempat keberadaan anjing ditandai に, sedangkan が menandai いぬ.",
    oe: [
      "SALAH: が menandai いぬ, bukan tempat.",
      "BENAR: にわに いぬが います menandai lokasi dengan に.",
      "SALAH: を menandai objek tindakan, bukan lokasi.",
      "SALAH: で dipakai untuk tempat tindakan, bukan keberadaan."
    ]
  },
  "b10-18": {
    qa: "います memakai に untuk lokasi keberadaan orang.",
    oe: [
      "SALAH: へ menandai arah gerak, bukan lokasi keberadaan.",
      "SALAH: を menandai objek tindakan, bukan lokasi.",
      "BENAR: きょうしつに がくせいが います menandai lokasi dengan に.",
      "SALAH: で dipakai untuk tempat tindakan, bukan keberadaan."
    ]
  },
  "b10-19": {
    qa: "Pola なかに あります memakai に untuk lokasi.",
    oe: [
      "BENAR: なかに あります menandai lokasi dengan に.",
      "SALAH: の menghubungkan kata benda, bukan menandai lokasi.",
      "SALAH: で dipakai untuk tempat tindakan, bukan keberadaan.",
      "SALAH: を menandai objek tindakan, bukan lokasi."
    ]
  },
  "b10-23": {
    qa: "Benda yang ada ditandai が: ベッドが あります.",
    oe: [
      "SALAH: で menandai tempat tindakan, bukan subjek keberadaan.",
      "SALAH: に menandai lokasi, bukan ベッド.",
      "SALAH: を menandai objek tindakan, bukan subjek keberadaan.",
      "BENAR: ベッドが あります menandai benda yang ada dengan が."
    ]
  },
  "b10-24": {
    qa: "Subjek yang berada ditandai が: こどもが います.",
    oe: [
      "SALAH: を menandai objek tindakan, bukan subjek keberadaan.",
      "BENAR: こどもが います menandai orang yang ada dengan が.",
      "SALAH: で menandai tempat tindakan, bukan subjek.",
      "SALAH: に menandai lokasi, bukan こども."
    ]
  },
  "b10-25": {
    qa: "Orang yang menjadi topik ditandai は, sedangkan lokasinya memakai に.",
    oe: [
      "SALAH: へ menandai arah gerak, bukan topik.",
      "BENAR: ミラーさんは menandai Miller sebagai topik.",
      "SALAH: に menandai lokasi, bukan topik.",
      "SALAH: を menandai objek tindakan, bukan topik."
    ]
  },
  "b10-26": {
    qa: "Posisi まえ diikuti に untuk menyatakan tempat keberadaan.",
    oe: [
      "BENAR: まえに あります menandai posisi dengan に.",
      "SALAH: を menandai objek tindakan, bukan posisi.",
      "SALAH: で dipakai untuk tempat tindakan, bukan keberadaan.",
      "SALAH: が menandai ポスト, bukan posisi."
    ]
  },
  "b10-28": {
    qa: "Bentuk negatif います adalah いません, bukan ありません.",
    oe: [
      "BENAR: いません adalah negatif います.",
      "SALAH: いりません berarti 'tidak perlu', bukan negatif います.",
      "SALAH: ありません adalah negatif あります untuk benda.",
      "SALAH: います adalah bentuk positif."
    ]
  },
  "b10-29": {
    qa: "Bentuk lampau sopan あります adalah ありました.",
    oe: [
      "SALAH: あります adalah bentuk sekarang positif.",
      "BENAR: ありました adalah lampau sopan あります.",
      "SALAH: ありましょう bukan bentuk lampau, dan bentuk volisional dari あります ini tidak dipakai.",
      "SALAH: ありません adalah negatif sekarang."
    ]
  },
  "b10-30": {
    qa: "Bentuk lampau sopan います adalah いました.",
    oe: [
      "SALAH: います adalah bentuk sekarang positif.",
      "SALAH: いましょう adalah bentuk ajakan.",
      "BENAR: いました adalah lampau sopan います.",
      "SALAH: いません adalah negatif sekarang."
    ]
  },
  "b10-33": {
    qa: "き adalah tumbuhan yang tidak bergerak, jadi keberadaannya memakai あります.",
    oe: [
      "SALAH: いきます berarti 'pergi', bukan 'ada'.",
      "SALAH: います untuk makhluk hidup, sedangkan き adalah tumbuhan.",
      "SALAH: します berarti 'melakukan', bukan 'ada'.",
      "BENAR: きが あります dipakai untuk tumbuhan yang tidak bergerak."
    ]
  },
  "b10-34": {
    qa: "ねこ adalah hewan, jadi keberadaannya memakai います.",
    oe: [
      "BENAR: ねこが います karena kucing adalah hewan.",
      "SALAH: なります berarti 'menjadi', bukan 'ada'.",
      "SALAH: あります untuk benda mati, bukan hewan.",
      "SALAH: します berarti 'melakukan', bukan 'ada'."
    ]
  },
  "b10-35": {
    qa: "つくえの うえに berarti 'di atas meja'.",
    oe: [
      "SALAH: 'di bawah' adalah した, bukan うえ.",
      "SALAH: 'di dalam' adalah なか, bukan うえ.",
      "BENAR: つくえの うえに berarti 'di atas meja'.",
      "SALAH: 'di depan' adalah まえ, bukan うえ."
    ]
  },
  "b10-36": {
    qa: "いすの したに berarti 'di bawah kursi'.",
    oe: [
      "BENAR: いすの したに berarti 'di bawah kursi'.",
      "SALAH: 'di sebelah' adalah となり, bukan した.",
      "SALAH: 'di belakang' adalah うしろ, bukan した.",
      "SALAH: 'di atas' adalah うえ, bukan した."
    ]
  },
  "b10-37": {
    qa: "となりに berarti 'di sebelah'.",
    oe: [
      "SALAH: 'di belakang' adalah うしろ, bukan となり.",
      "SALAH: 'di dalam' adalah なか, bukan となり.",
      "BENAR: となりに berarti 'di sebelah'.",
      "SALAH: 'di depan' adalah まえ, bukan となり."
    ]
  },
  "b10-38": {
    qa: "Pola [orang] は [tempat] に います menyatakan lokasi orang berada.",
    oe: [
      "SALAH: 'pergi ke kantor' akan memakai いきます, bukan います.",
      "SALAH: 'tidak ada' akan memakai いません, bukan います.",
      "SALAH: subjeknya Miller, bukan kantornya.",
      "BENAR: ミラーさんは じむしょに います berarti Miller ada di kantor."
    ]
  },
  "b10-39": {
    qa: "まえ berarti 'depan', jadi えきの まえに.",
    oe: [
      "SALAH: なか berarti 'dalam', bukan 'depan'.",
      "SALAH: うしろ berarti 'belakang'.",
      "SALAH: した berarti 'bawah'.",
      "BENAR: まえ berarti 'depan', jadi えきの まえに."
    ]
  },
  "b10-40": {
    qa: "うしろ berarti 'belakang', jadi ビルの うしろに.",
    oe: [
      "SALAH: となり berarti 'sebelah'.",
      "BENAR: うしろ berarti 'belakang', jadi ビルの うしろに.",
      "SALAH: まえ berarti 'depan'.",
      "SALAH: うえ berarti 'atas'."
    ]
  },
  "b10-41": {
    qa: "そと berarti 'luar', jadi うちの そとに.",
    oe: [
      "SALAH: した berarti 'bawah'.",
      "SALAH: うえ berarti 'atas'.",
      "SALAH: なか berarti 'dalam'.",
      "BENAR: そと berarti 'luar', jadi うちの そとに."
    ]
  },
  "b10-42": {
    qa: "した berarti 'bawah', jadi テーブルの したに.",
    oe: [
      "BENAR: した berarti 'bawah', jadi テーブルの したに.",
      "SALAH: うえ berarti 'atas'.",
      "SALAH: となり berarti 'sebelah'.",
      "SALAH: まえ berarti 'depan'."
    ]
  },
  "b10-43": {
    qa: "うえ berarti 'atas', jadi テーブルの うえに.",
    oe: [
      "SALAH: あいだ berarti 'antara'.",
      "SALAH: そと berarti 'luar'.",
      "SALAH: した berarti 'bawah'.",
      "BENAR: うえ berarti 'atas', jadi テーブルの うえに."
    ]
  },
  "b10-44": {
    qa: "となり berarti 'sebelah', jadi ゆうびんきょくの となりに.",
    oe: [
      "BENAR: となり berarti 'sebelah', jadi ゆうびんきょくの となりに.",
      "SALAH: あいだ berarti 'antara'.",
      "SALAH: そと berarti 'luar'.",
      "SALAH: なか berarti 'dalam'."
    ]
  },
  "b10-45": {
    qa: "ちかく berarti 'dekat atau sekitar', tidak harus berdampingan.",
    oe: [
      "SALAH: となり berarti 'sebelah', lebih sempit dari 'dekat'.",
      "BENAR: ちかく berarti 'dekat atau sekitar'.",
      "SALAH: あいだ berarti 'antara'.",
      "SALAH: みぎ berarti 'kanan'."
    ]
  },
  "b10-47": {
    qa: "でんわ adalah benda mati, jadi jawabannya あります.",
    oe: [
      "SALAH: なります berarti 'menjadi', bukan 'ada'.",
      "SALAH: します berarti 'melakukan', bukan 'ada'.",
      "SALAH: います untuk makhluk hidup, sedangkan でんわ benda mati.",
      "BENAR: あります dipakai karena でんわ adalah benda mati di atas meja."
    ]
  },
  "b10-48": {
    qa: "Pertanyaan memakai います, jadi jawabannya juga います.",
    oe: [
      "SALAH: いきます berarti 'pergi', bukan 'ada'.",
      "BENAR: います menjawab pertanyaan yang memakai います.",
      "SALAH: あります untuk benda mati, bukan orang.",
      "SALAH: します berarti 'melakukan', bukan 'ada'."
    ]
  },
  "b10-51": {
    qa: "いろいろ[な] adalah kata sifat-な yang berarti 'bermacam-macam / berbagai'.",
    oe: [
      "BENAR: いろいろ[な] berarti 'bermacam-macam / berbagai'.",
      "SALAH: 'sedikit' adalah すこし atau すくない, bukan いろいろ.",
      "SALAH: 'sama sekali' adalah ぜんぜん, bukan いろいろ.",
      "SALAH: 'sangat' adalah とても, bukan いろいろ."
    ]
  },
  "b10-52": {
    qa: "でんち berarti 'baterai'.",
    oe: [
      "SALAH: 'sakelar' adalah スイッチ, bukan でんち.",
      "BENAR: でんち berarti 'baterai'.",
      "SALAH: 'kulkas' adalah れいぞうこ, bukan でんち.",
      "SALAH: 'kotak pos' adalah ポスト, bukan でんち."
    ]
  },
  "b10-53": {
    qa: "れいぞうこ berarti 'kulkas / lemari es'.",
    oe: [
      "SALAH: 'rak buku' adalah ほんだな, bukan れいぞうこ.",
      "SALAH: 'meja makan' adalah テーブル, bukan れいぞうこ.",
      "BENAR: れいぞうこ berarti 'kulkas / lemari es'.",
      "SALAH: 'tempat tidur' adalah ベッド, bukan れいぞうこ."
    ]
  },
  "b10-54": {
    qa: "きっさてん berarti 'kedai kopi / kafe'.",
    oe: [
      "SALAH: 'minimarket' adalah コンビニ, bukan きっさてん.",
      "SALAH: 'toko buku' adalah ほんや, bukan きっさてん.",
      "SALAH: 'taman' adalah こうえん, bukan きっさてん.",
      "BENAR: きっさてん berarti 'kedai kopi / kafe'."
    ]
  },
  "b10-55": {
    qa: "おとこの こ berarti 'anak laki-laki'.",
    oe: [
      "BENAR: おとこの こ berarti 'anak laki-laki'.",
      "SALAH: 'pria dewasa' adalah おとこの ひと, bukan おとこの こ.",
      "SALAH: 'anak perempuan' adalah おんなの こ, bukan おとこの こ.",
      "SALAH: 'wanita dewasa' adalah おんなの ひと, bukan おとこの こ."
    ]
  },
  "b10-56": {
    qa: "のりば berarti 'tempat naik / pangkalan', jadi タクシーのりば adalah pangkalan taksi.",
    oe: [
      "SALAH: 'tiket' adalah きっぷ, bukan のりば.",
      "BENAR: タクシーのりば berarti 'tempat naik / pangkalan taksi'.",
      "SALAH: のりば berarti tempat naik, bukan sopir taksi.",
      "SALAH: 'perusahaan' adalah かいしゃ, bukan のりば."
    ]
  },
  "b10-57": {
    qa: "Acara seperti しけん memakai あります.",
    oe: [
      "SALAH: います untuk makhluk hidup, bukan ujian.",
      "SALAH: いきます berarti 'pergi', bukan 'ada'.",
      "BENAR: しけんが あります berarti ada ujian.",
      "SALAH: きます berarti 'datang', bukan 'ada'."
    ]
  },
  "b10-58": {
    qa: "ようじ (urusan) memakai あります.",
    oe: [
      "SALAH: います untuk makhluk hidup, bukan ようじ.",
      "SALAH: します berarti 'melakukan', bukan 'ada'.",
      "SALAH: みます berarti 'melihat', bukan 'ada'.",
      "BENAR: ようじが あります berarti ada urusan."
    ]
  },
  "b10-59": {
    qa: "パンダ adalah hewan, jadi memakai います.",
    oe: [
      "BENAR: パンダが います karena panda adalah hewan.",
      "SALAH: あります untuk benda mati, bukan hewan.",
      "SALAH: します berarti 'melakukan', bukan 'ada'.",
      "SALAH: いきます berarti 'pergi', bukan 'ada'."
    ]
  },
  "b10-60": {
    qa: "ぞう adalah hewan, jadi keberadaannya memakai います.",
    oe: [
      "SALAH: あります untuk benda mati, bukan gajah.",
      "BENAR: ぞうが います karena gajah adalah hewan.",
      "SALAH: いきます berarti 'pergi', bukan 'ada'.",
      "SALAH: きます berarti 'datang', bukan 'ada'."
    ]
  },
  "b10-61": {
    qa: "おんなの ひと adalah manusia, jadi memakai います.",
    oe: [
      "SALAH: あります untuk benda mati, bukan orang.",
      "SALAH: します berarti 'melakukan', bukan 'ada'.",
      "BENAR: おんなの ひとが います karena orang memakai います.",
      "SALAH: いきます berarti 'pergi', bukan 'ada'."
    ]
  },
  "b10-62": {
    qa: "おとこの こ adalah anak laki-laki, jadi bentuk positifnya います.",
    oe: [
      "SALAH: あります untuk benda mati, bukan orang.",
      "SALAH: いません negatif, sedangkan kalimat positif.",
      "SALAH: ありません untuk benda dan negatif.",
      "BENAR: おとこの こが います karena anak laki-laki adalah manusia."
    ]
  },
  "b10-63": {
    qa: "スイッチ adalah benda mati, jadi memakai あります.",
    oe: [
      "BENAR: スイッチが あります karena sakelar benda mati.",
      "SALAH: います untuk makhluk hidup, bukan sakelar.",
      "SALAH: します berarti 'melakukan', bukan 'ada'.",
      "SALAH: いきます berarti 'pergi', bukan 'ada'."
    ]
  },
  "b10-64": {
    qa: "さくら adalah tumbuhan, jadi keberadaannya memakai あります.",
    oe: [
      "SALAH: います untuk makhluk hidup, bukan tumbuhan.",
      "BENAR: さくらが あります karena tumbuhan memakai あります.",
      "SALAH: いきます berarti 'pergi', bukan 'ada'.",
      "SALAH: します berarti 'melakukan', bukan 'ada'."
    ]
  },
  "b10-65": {
    qa: "きのう dan だれも menuntut bentuk lampau negatif いませんでした.",
    oe: [
      "SALAH: ありませんでした untuk benda, bukan orang.",
      "SALAH: いません adalah negatif sekarang, bukan lampau.",
      "BENAR: いませんでした adalah lampau negatif います.",
      "SALAH: いました adalah lampau positif, bertentangan dengan だれも."
    ]
  },
  "b10-66": {
    qa: "きのう dan なにも menuntut lampau negatif benda ありませんでした.",
    oe: [
      "SALAH: いませんでした untuk orang, bukan benda.",
      "SALAH: ありました adalah lampau positif, bertentangan dengan なにも.",
      "SALAH: ありません adalah negatif sekarang, bukan lampau.",
      "BENAR: ありませんでした adalah lampau negatif あります."
    ]
  },
  "b10-67": {
    qa: "けさ menandai lampau dan てがみ adalah benda, jadi ありました.",
    oe: [
      "BENAR: ありました adalah lampau あります untuk benda.",
      "SALAH: いました untuk makhluk hidup, bukan surat.",
      "SALAH: あります adalah bentuk sekarang, bukan lampau.",
      "SALAH: いませんでした untuk orang dan negatif."
    ]
  },
  "b10-68": {
    qa: "せんせい adalah orang dan きのう menandai lampau, jadi いました.",
    oe: [
      "SALAH: ありました untuk benda, bukan orang.",
      "BENAR: いました adalah lampau います untuk orang.",
      "SALAH: います adalah bentuk sekarang, bukan lampau.",
      "SALAH: あります untuk benda dan bukan lampau."
    ]
  },
  "b10-69": {
    qa: "みぎ berarti 'kanan', jadi ほんやの みぎに.",
    oe: [
      "SALAH: ひだり berarti 'kiri'.",
      "SALAH: あいだ berarti 'antara'.",
      "BENAR: みぎ berarti 'kanan', jadi ほんやの みぎに.",
      "SALAH: なか berarti 'dalam'."
    ]
  },
  "b10-70": {
    qa: "ひだり berarti 'kiri', jadi まどの ひだりに.",
    oe: [
      "SALAH: みぎ berarti 'kanan'.",
      "SALAH: うえ berarti 'atas'.",
      "SALAH: そと berarti 'luar'.",
      "BENAR: ひだり berarti 'kiri', jadi まどの ひだりに."
    ]
  },
  "b10-71": {
    qa: "Pola A と B の あいだに berarti 'di antara A dan B'.",
    oe: [
      "BENAR: A と B の あいだに berarti 'di antara A dan B'.",
      "SALAH: となり berarti 'sebelah', bukan 'antara'.",
      "SALAH: なか berarti 'dalam'.",
      "SALAH: うえ berarti 'atas'."
    ]
  },
  "b10-72": {
    qa: "なか berarti 'dalam', jadi かばんの なかに.",
    oe: [
      "SALAH: そと berarti 'luar'.",
      "BENAR: なか berarti 'dalam', jadi かばんの なかに.",
      "SALAH: うしろ berarti 'belakang'.",
      "SALAH: となり berarti 'sebelah'."
    ]
  },
  "b10-73": {
    qa: "おく berarti bagian dalam atau bagian belakang ruangan atau toko.",
    oe: [
      "SALAH: あいだ berarti 'antara'.",
      "SALAH: うえ berarti 'atas'.",
      "BENAR: おく berarti 'bagian dalam atau belakang ruangan'.",
      "SALAH: した berarti 'bawah'."
    ]
  },
  "b10-74": {
    qa: "いちばん うえ berarti 'paling atas'.",
    oe: [
      "SALAH: いちばん した berarti 'paling bawah'.",
      "SALAH: いちばん そと berarti 'paling luar'.",
      "SALAH: いちばん あいだ bukan ungkapan lazim.",
      "BENAR: いちばん うえ berarti 'paling atas'."
    ]
  },
  "b10-75": {
    qa: "いちばん したの たな berarti 'rak paling bawah'.",
    oe: [
      "BENAR: いちばん したの たな berarti 'rak paling bawah'.",
      "SALAH: 'rak paling atas' adalah いちばん うえ.",
      "SALAH: 'di sebelah rak' adalah たなの となり.",
      "SALAH: 'di belakang rak' adalah たなの うしろ."
    ]
  },
  "b10-76": {
    qa: "Jawaban なにが ありますか menyebut benda dengan が あります.",
    oe: [
      "SALAH: います untuk makhluk hidup, bukan pensil dan penghapus.",
      "BENAR: えんぴつや けしゴムなどが あります menjawab なにが ありますか.",
      "SALAH: はこの なかは えんぴつです tidak menjawab isi dengan pola yang tepat.",
      "SALAH: えんぴつを あります salah karena あります memakai が."
    ]
  },
  "b10-77": {
    qa: "Jawaban だれが いますか memakai [orang] が います.",
    oe: [
      "SALAH: あります untuk benda, bukan orang.",
      "SALAH: を tidak dipakai dengan います.",
      "BENAR: やまださんと リンさんが います menjawab だれが いますか.",
      "SALAH: に salah dan tidak menjawab dengan pola [orang] が います."
    ]
  },
  "b10-78": {
    qa: "Pertanyaan どこに ありますか dijawab [tempat] に あります.",
    oe: [
      "SALAH: なかが あります salah karena tempat harus memakai に.",
      "SALAH: なかで あります salah karena keberadaan memakai に.",
      "SALAH: なかに います salah karena ATM adalah benda mati.",
      "BENAR: コンビニの なかに あります menjawab [tempat] に あります."
    ]
  },
  "b10-79": {
    qa: "Lokasi keberadaan orang memakai [tempat] に います.",
    oe: [
      "BENAR: しょくどうに います menjawab lokasi orang dengan に います.",
      "SALAH: で います salah karena keberadaan memakai に.",
      "SALAH: に あります untuk benda, bukan orang.",
      "SALAH: しょくどうが います salah karena が menandai subjek, bukan tempat."
    ]
  },
  "b10-80": {
    qa: "Menanyakan benda yang ada memakai なにが ありますか.",
    oe: [
      "SALAH: だれ menanyakan orang, sedangkan jawabannya benda.",
      "BENAR: なに menanyakan benda, sesuai ベッドと つくえ.",
      "SALAH: どこ menanyakan tempat.",
      "SALAH: いつ menanyakan waktu."
    ]
  },
  "b10-81": {
    qa: "Menanyakan orang yang ada memakai だれが いますか.",
    oe: [
      "SALAH: なに menanyakan benda.",
      "SALAH: どこ menanyakan tempat.",
      "BENAR: だれ menanyakan orang, sesuai ちちと はは.",
      "SALAH: どれ menanyakan pilihan benda."
    ]
  },
  "b10-82": {
    qa: "Menanyakan lokasi keberadaan memakai どこに ありますか.",
    oe: [
      "SALAH: なに menanyakan benda.",
      "SALAH: だれ menanyakan orang.",
      "SALAH: どれ menanyakan pilihan.",
      "BENAR: どこ menanyakan lokasi, sesuai えきの ちかく."
    ]
  },
  "b10-83": {
    qa: "Tidak ada siapa pun dinyatakan dengan だれも いません.",
    oe: [
      "BENAR: だれも いません berarti tidak ada siapa pun.",
      "SALAH: なにも ありません untuk benda, bukan orang.",
      "SALAH: だれも ありません salah karena orang memakai いません.",
      "SALAH: だれが いません salah; seharusnya だれも いません."
    ]
  },
  "b10-84": {
    qa: "Tidak ada apa pun dinyatakan dengan なにも ありません.",
    oe: [
      "SALAH: だれも いません untuk orang, bukan isi kulkas.",
      "BENAR: なにも ありません berarti tidak ada apa pun.",
      "SALAH: なにも いません salah karena benda memakai ありません.",
      "SALAH: なにが ありません salah; seharusnya なにも ありません."
    ]
  },
  "b10-86": {
    qa: "いろいろ adalah kata sifat-な, jadi menerangkan kata benda dengan いろいろな.",
    oe: [
      "SALAH: いろいろ tanpa な tidak bisa langsung menerangkan kata benda.",
      "SALAH: いろいろの salah karena kata sifat-な memakai な.",
      "SALAH: いろいろに salah karena bukan keterangan cara.",
      "BENAR: いろいろな くだもの berarti bermacam-macam buah."
    ]
  },
  "b10-87": {
    qa: "Pola 'di antara A dan B' adalah A と B の あいだに.",
    oe: [
      "KUNCI: ほんやと きっさてんの あいだに あります benar untuk 'di antara'.",
      "BUKAN KUNCI: となりに berarti 'di sebelah', bukan 'di antara'.",
      "BUKAN KUNCI: あいだで dan います salah; harus あいだに あります.",
      "BUKAN KUNCI: ほんやの あいだ hanya menyebut satu pihak, bukan dua batas."
    ]
  },
  "b10-88": {
    qa: "Di sebelah kanan kulkas adalah れいぞうこの みぎに.",
    oe: [
      "BUKAN KUNCI: ひだり berarti 'kiri', bukan 'kanan'.",
      "KUNCI: れいぞうこの みぎに (di sebelah kanan kulkas) dan テーブルが あります (ada meja) tepat.",
      "BUKAN KUNCI: Posisi dan bendanya terbalik menjadi 'di sebelah kanan meja ada kulkas'.",
      "BUKAN KUNCI: います untuk meja salah; テーブル benda mati."
    ]
  },
  "b10-89": {
    qa: "Pola [benda] は [tempat] に あります dipakai untuk 'kunci ada di dalam kotak'.",
    oe: [
      "BUKAN KUNCI: かぎは ... います salah karena kunci benda mati, seharusnya あります.",
      "BUKAN KUNCI: Partikel に dan が tertukar; topik かぎ memakai は dan lokasi はこの なか memakai に.",
      "KUNCI: かぎは はこの なかに あります tepat memakai は untuk topik, に untuk lokasi, dan あります untuk benda mati.",
      "BUKAN KUNCI: あります sudah tepat untuk benda mati, tetapi partikelnya salah (seharusnya は dan に, bukan を dan で)."
    ]
  },
  "b10-90": {
    qa: "Tempat memakai に dan makhluk hidup memakai います.",
    oe: [
      "BUKAN KUNCI: あります salah karena anak laki-laki dan anjing adalah makhluk hidup; seharusnya います.",
      "BUKAN KUNCI: こうえんで salah untuk keberadaan; seharusnya に.",
      "BUKAN KUNCI: Partikel は dan に tertukar; tempat harus ditandai に dan subjek dengan が.",
      "KUNCI: Tempat memakai に, subjek ditandai が, dan makhluk hidup memakai います."
    ]
  },
  "b10-91": {
    qa: "Di dekat rumah adalah うちの ちかくに.",
    oe: [
      "KUNCI: うちの ちかくに はなやが あります benar untuk 'di dekat rumah'.",
      "BUKAN KUNCI: となり berarti 'sebelah', bukan 'dekat'.",
      "BUKAN KUNCI: ちかくで dan います salah; harus ちかくに あります.",
      "BUKAN KUNCI: Partikel に dan が tertukar antara posisi (うちの ちかく) dan benda (はなや)."
    ]
  },
  "b10-92": {
    qa: "Di belakang kursi adalah いすの うしろに.",
    oe: [
      "BUKAN KUNCI: まえ berarti 'depan', bukan 'belakang'.",
      "KUNCI: いすの うしろに (di belakang kursi) dan かばんが あります (ada tas) tepat.",
      "BUKAN KUNCI: います untuk tas salah; tas benda mati.",
      "BUKAN KUNCI: Posisi dan bendanya terbalik menjadi 'di belakang tas ada kursi'."
    ]
  },
  "b10-94": {
    qa: "Keberadaan benda memakai [tempat] に [benda] が あります.",
    oe: [
      "BUKAN KUNCI: へやで あります salah; keberadaan memakai に.",
      "BUKAN KUNCI: テレビを あります salah; あります memakai が.",
      "BUKAN KUNCI: テレビが います salah; TV benda mati.",
      "KUNCI: Memakai へやに (lokasi), テレビが (benda yang ada), dan あります (benda mati)."
    ]
  },
  "b10-95": {
    qa: "だれも wajib diikuti bentuk negatif, jadi だれも います salah.",
    oe: [
      "KUNCI: だれも います salah karena だれも menuntut negatif.",
      "BUKAN KUNCI: Kalimat ini benar karena だれも berpasangan dengan bentuk negatif いません.",
      "BUKAN KUNCI: Kalimat ini benar karena ミラーさん adalah orang dan memakai が います.",
      "BUKAN KUNCI: Kalimat ini benar karena パソコン benda mati dan memakai が あります."
    ]
  },
  "b10-96": {
    qa: "Kata benda dan posisi dihubungkan の, lalu に あります.",
    oe: [
      "BUKAN KUNCI: スーパー となりに kurang の.",
      "KUNCI: Kata benda dan posisi dihubungkan の, lokasi ditandai に, dan bank memakai あります.",
      "BUKAN KUNCI: となりで salah; keberadaan memakai に.",
      "BUKAN KUNCI: ぎんこうが います salah; bank benda mati."
    ]
  },
  "b10-97": {
    qa: "なにも wajib diikuti bentuk negatif, jadi なにも あります salah.",
    oe: [
      "BUKAN KUNCI: Kalimat ini benar karena なにも berpasangan dengan bentuk negatif ありません.",
      "BUKAN KUNCI: Kalimat ini benar karena しゃしん benda mati dan memakai が あります.",
      "KUNCI: なにも あります salah karena なにも menuntut negatif.",
      "BUKAN KUNCI: Kalimat ini benar memakai や ... など untuk daftar benda dengan が あります."
    ]
  },
  "b10-98": {
    qa: "Menunjukkan lokasi barang memakai [tempat] に あります.",
    oe: [
      "SALAH: コーナーに います untuk barang salah; ナンプラー benda mati.",
      "SALAH: ありませんでした berarti 'tadi tidak ada', bukan menunjukkan lokasi.",
      "SALAH: コーナーを あります salah partikel; tempat memakai に.",
      "BENAR: あちらの コーナーに あります menunjukkan lokasi barang."
    ]
  },
  "b10-99": {
    qa: "どうも すみません dipakai untuk berterima kasih atas bantuan orang lain.",
    oe: [
      "BENAR: どうも すみません dipakai untuk berterima kasih atas bantuan.",
      "SALAH: ごちそうさまでした diucapkan setelah makan.",
      "SALAH: はじめまして dipakai saat pertama berkenalan.",
      "SALAH: どう いたしまして adalah jawaban atas terima kasih."
    ]
  },
  "b10-100": {
    qa: "コンビニ adalah bangunan, jadi lokasinya dijawab dengan あります.",
    oe: [
      "SALAH: となりに います salah karena コンビニ adalah bangunan.",
      "BENAR: えきの となりに あります menjawab keberadaan benda dengan あります.",
      "SALAH: となりで あります salah; keberadaan memakai に.",
      "SALAH: となりは salah; lokasi keberadaan tempat harus memakai partikel に, bukan は."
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
  if (!/^b10-\d+$/.test(key)) {
    errors.push(`${key}: id bukan bab 10`);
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
