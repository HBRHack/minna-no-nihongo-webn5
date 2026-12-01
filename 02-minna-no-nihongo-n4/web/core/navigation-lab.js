/**
 * Logika murni navigasi peta Bab 26–50 (filter & urutan), rekomendasi lanjut belajar,
 * serta data Lab Konjugasi Lanjutan JLPT N4 (Bab 27, 31, 33, 35, 37, 48, 49–50).
 * Khusus Desktop/PC (tidak dimuat di /mobile/ sesuai ADR-0003).
 */

import { BAB_RANGE } from "./config.js";

export const CHAPTER_FILTER_MODES = Object.freeze(["all", "26-37", "38-50", "done", "todo"]);
export const CHAPTER_SORT_MODES = Object.freeze(["book", "todo_first"]);

/**
 * Menentukan apakah suatu bab sudah tuntas (skor terbaik >= 80%).
 * @param {Record<string, { bestPct?: number }> | null | undefined} chapterScores
 * @param {number} babNum
 * @returns {boolean}
 */
export function isChapterMastered(chapterScores, babNum) {
  if (!chapterScores || typeof chapterScores !== "object") return false;
  const entry = chapterScores[String(babNum)] ?? chapterScores[babNum];
  return Number(entry?.bestPct || 0) >= 80;
}

/**
 * Menyaring dan mengurutkan daftar modul Bab 26–50 untuk sidebar dan peta utama.
 * @template T extends { num: number }
 * @param {T[]} modules
 * @param {{ filter?: string, sort?: string, chapterScores?: Record<string, { bestPct?: number }> }} [opts]
 * @returns {T[]}
 */
export function filterAndSortChapters(modules, { filter = "all", sort = "book", chapterScores = {} } = {}) {
  const safeFilter = CHAPTER_FILTER_MODES.includes(filter) ? filter : "all";
  const safeSort = CHAPTER_SORT_MODES.includes(sort) ? sort : "book";
  const base = Array.isArray(modules) ? modules.filter((m) => m && Number.isInteger(m.num)) : [];

  const filtered = base.filter((m) => {
    if (safeFilter === "26-37") return m.num >= 26 && m.num <= 37;
    if (safeFilter === "38-50") return m.num >= 38 && m.num <= 50;
    if (safeFilter === "done") return isChapterMastered(chapterScores, m.num);
    if (safeFilter === "todo") return !isChapterMastered(chapterScores, m.num);
    return true;
  });

  return [...filtered].sort((a, b) => {
    if (safeSort === "todo_first") {
      const aDone = isChapterMastered(chapterScores, a.num) ? 1 : 0;
      const bDone = isChapterMastered(chapterScores, b.num) ? 1 : 0;
      if (aDone !== bDone) return aDone - bDone;
      if (!aDone) {
        const aEntry = chapterScores?.[String(a.num)];
        const bEntry = chapterScores?.[String(b.num)];
        const aScore = aEntry ? Number(aEntry.bestPct ?? 0) : -1;
        const bScore = bEntry ? Number(bEntry.bestPct ?? 0) : -1;
        if (aScore !== bScore) return aScore - bScore;
      }
    }
    return a.num - b.num;
  });
}

/**
 * Memilih bab berikutnya yang disarankan untuk dipelajari (belum tuntas pertama setelah afterBab).
 * @template T extends { num: number }
 * @param {T[]} modules
 * @param {Record<string, { bestPct?: number }>} [chapterScores]
 * @param {number} [afterBab]
 * @returns {T | null}
 */
export function getNextRecommendedChapter(modules, chapterScores = {}, afterBab = BAB_RANGE.MIN - 1) {
  const ordered = filterAndSortChapters(modules, { filter: "all", sort: "book", chapterScores });
  if (ordered.length === 0) return null;

  const afterIdx = ordered.findIndex((m) => m.num === afterBab);
  const startIdx = afterIdx >= 0 ? (afterIdx + 1) % ordered.length : 0;

  for (let offset = 0; offset < ordered.length; offset++) {
    const candidate = ordered[(startIdx + offset) % ordered.length];
    if (!isChapterMastered(chapterScores, candidate.num)) return candidate;
  }
  return ordered[startIdx];
}

export const N4_CONJUGATION_LABS = Object.freeze([
  {
    id: "kanou",
    babs: [27],
    badge: "Bab 27 · 可能形",
    title: "Lab Bentuk Potensial (可能形)",
    summary: "Ubah kata kerja dasar menjadi bentuk kemampuan ('bisa ~'). Ingat: objek di depan bentuk potensial memakai partikel が!",
    items: [
      {
        group: "Golongan I",
        masu: "書[か]きます",
        masuRomaji: "kakimasu",
        arti: "menulis",
        changeRule: { from: "-ki (-i)", to: "-ke + ます (-e)" },
        targetForm: "書[か]けます",
        targetRomaji: "kakemasu",
        ruleNote: "Vokal -i pada akhir akar Golongan I diganti menjadi -e + ます (tidak memakai られます).",
        derived: [
          { label: "Bisa ~ (Objek が)", jp: "漢字[かんじ]が きれいに 書[か]けます。", romaji: "Kanji ga kirei ni kakemasu.", id: "Saya bisa menulis Kanji dengan rapi." },
          { label: "Negatif (Tidak bisa)", jp: "まだ 早[はや]く 書[か]けません。", romaji: "Mada hayaku kakemasen.", id: "Belum bisa menulis cepat." }
        ]
      },
      {
        group: "Golongan I",
        masu: "読[よ]みます",
        masuRomaji: "yomimasu",
        arti: "membaca",
        changeRule: { from: "-mi", to: "-me + ます" },
        targetForm: "読[よ]めます",
        targetRomaji: "yomemasu",
        ruleNote: "Akhiran -mi berubah menjadi -me + ます.",
        derived: [
          { label: "Bentuk Kamus Potensial", jp: "日本語[にほんご]の 新聞[しんぶん]が 読[よ]めるように なりました。", romaji: "Nihongo no shinbun ga yomeru you ni narimashita.", id: "Saya sudah menjadi bisa membaca koran Jepang." },
          { label: "Tanya Sopan", jp: "この 小説[しょうせつ]が 読[よ]めますか。", romaji: "Kono shousetsu ga yomemasu ka.", id: "Apakah bisa membaca novel ini?" }
        ]
      },
      {
        group: "Golongan I (い)",
        masu: "買[か]います",
        masuRomaji: "kaimasu",
        arti: "membeli",
        changeRule: { from: "-i", to: "-e + ます" },
        targetForm: "買[か]えます",
        targetRomaji: "kaemasu",
        ruleNote: "い menjadi え + ます (bukan 買われます yang merupakan bentuk pasif!).",
        derived: [
          { label: "Kemungkinan Akses", jp: "その 切符[きっぷ]は 駅[えき]で 買[か]えます。", romaji: "Sono kippu wa eki de kaemasu.", id: "Tiket itu bisa dibeli di stasiun." },
          { label: "Lampau Negatif", jp: "高[たか]くて 買[か]えませんでした。", romaji: "Takakute kaemasen deshita.", id: "Karena mahal, tidak bisa membelinya." }
        ]
      },
      {
        group: "Golongan I",
        masu: "話[はな]します",
        masuRomaji: "hanashimasu",
        arti: "berbicara",
        changeRule: { from: "-shi", to: "-se + ます" },
        targetForm: "話[はな]せます",
        targetRomaji: "hanasemasu",
        ruleNote: "し menjadi せ + ます (bukan 話します → 話させます yang merupakan kausatif).",
        derived: [
          { label: "Dengan しか (~ hanya bisa)", jp: "日本語[にほんご]が 少[すこ]ししか 話[はな]せません。", romaji: "Nihongo ga sukoshi shika hanasemasen.", id: "Saya hanya bisa berbicara bahasa Jepang sedikit." },
          { label: "Bisa berbahasa", jp: "英語[えいご]が 話[はな]せます。", romaji: "Eigo ga hanasemasu.", id: "Bisa berbicara bahasa Inggris." }
        ]
      },
      {
        group: "Golongan II",
        masu: "食[た]べます",
        masuRomaji: "tabemasu",
        arti: "makan",
        changeRule: { from: "-ます", to: "+ られます" },
        targetForm: "食[た]べられます",
        targetRomaji: "taberaremasu",
        ruleNote: "Semua kata kerja Golongan II mengganti ます dengan られます (hindari bentuk kasual 'ら抜き' taberemasu pada ujian resmi).",
        derived: [
          { label: "Bentuk Sopan", jp: "生[なま]の 魚[さかな]が 食[た]べられます。", romaji: "Nama no sakana ga taberaremasu.", id: "Bisa makan ikan mentah." },
          { label: "Tidak Bisa", jp: "辛[から]すぎて 食[た]べられません。", romaji: "Karasugite taberaremasen.", id: "Terlalu pedas sehingga tidak bisa dimakan." }
        ]
      },
      {
        group: "Golongan II",
        masu: "見[み]ます",
        masuRomaji: "mimasu",
        arti: "melihat/menonton",
        changeRule: { from: "見ます", to: "見られます" },
        targetForm: "見[み]られます",
        targetRomaji: "miraremasu",
        ruleNote: "Bedakan 見られます (kesempatan/fasilitas untuk menonton) vs 見えます (terlihat alami oleh mata).",
        derived: [
          { label: "Akses Menonton", jp: "この 美術館[びじゅつかん]で 名画[めいが]が 見[み]られます。", romaji: "Kono bijutsukan de meiga ga miraremasu.", id: "Di museum ini bisa melihat lukisan terkenal." },
          { label: "Bandingkan Alami (Bab 27)", jp: "窓[まど]から 山[やま]が 見[み]えます。", romaji: "Mado kara yama ga miemasu.", id: "Dari jendela gunung terlihat alami." }
        ]
      },
      {
        group: "Golongan III (する)",
        masu: "します",
        masuRomaji: "shimasu",
        arti: "melakukan",
        changeRule: { from: "します", to: "できます" },
        targetForm: "できます",
        targetRomaji: "dekimasu",
        ruleNote: "します langsung berubah menjadi できます (tidak ada bentuk shiraremasu).",
        derived: [
          { label: "Kata Benda する", jp: "インターネットで 予約[よやく]が できます。", romaji: "Intaanetto de yoyaku ga dekimasu.", id: "Pemesanan bisa dilakukan lewat internet." },
          { label: "Olahraga", jp: "スキーが できますか。", romaji: "Sukii ga dekimasu ka.", id: "Apakah bisa bermain ski?" }
        ]
      },
      {
        group: "Golongan III (来る)",
        masu: "来[き]ます",
        masuRomaji: "kimasu",
        arti: "datang",
        changeRule: { from: "き + ます", to: "こ + られます" },
        targetForm: "来[こ]られます",
        targetRomaji: "koraremasu",
        ruleNote: "Vokal 来 dibaca こ (koraremasu), BUKAN kiraremasu!",
        derived: [
          { label: "Bisa Hadir", jp: "明日[あした]の 会議[かいぎ]に 来[こ]られますか。", romaji: "Ashita no kaigi ni koraremasu ka.", id: "Apakah Anda bisa datang ke rapat besok?" },
          { label: "Tidak Bisa Hadir", jp: "用事[ようじ]が あって 来[こ]られません。", romaji: "Youji ga atte koraremasen.", id: "Ada urusan sehingga tidak bisa datang." }
        ]
      }
    ]
  },
  {
    id: "ikou",
    babs: [31],
    badge: "Bab 31 · 意向形",
    title: "Lab Bentuk Maksud (意向形)",
    summary: "Bentuk niat kasual ('ayo ~' / dasar rencana ~ようと 思っています). Cek jebakan Golongan I berakhiran -eru!",
    items: [
      {
        group: "Golongan I",
        masu: "行[い]きます",
        masuRomaji: "ikimasu",
        arti: "pergi",
        changeRule: { from: "-ki", to: "-ko + う" },
        targetForm: "行[い]こう",
        targetRomaji: "ikou",
        ruleNote: "Konsonan vokal -i berubah ke baris -o + う.",
        derived: [
          { label: "Rencana (~ようと 思っています)", jp: "来年[らいねん] 日本[にほん]へ 行[い]こうと 思[おも]っています。", romaji: "Rainen Nihon e ikou to omotte imasu.", id: "Saya berencana pergi ke Jepang tahun depan." },
          { label: "Ajakan Kasual", jp: "そろそろ 行[い]こう。", romaji: "Sorosoro ikou.", id: "Ayo kita berangkat sekarang." }
        ]
      },
      {
        group: "Golongan I (Jebakan -eru)",
        masu: "帰[かえ]ります",
        masuRomaji: "kaerimasu",
        arti: "pulang",
        changeRule: { from: "-ri", to: "-ro + う" },
        targetForm: "帰[かえ]ろう",
        targetRomaji: "kaerou",
        ruleNote: "Jebakan klasik: 帰ります masuk Golongan I sehingga wajib 帰ろう, bukan 帰よう!",
        derived: [
          { label: "Niat Pulang", jp: "夏休[なつやす]みに 国[くに]へ 帰[かえ]ろうと 思[おも]っています。", romaji: "Natsuyasumi ni kuni e kaerou to omotte imasu.", id: "Saya berencana pulang ke negara asal saat libur musim panas." },
          { label: "Ajakan Akrab", jp: "いっしょに 帰[かえ]ろうか。", romaji: "Issho ni kaerou ka.", id: "Pulang bareng yuk?" }
        ]
      },
      {
        group: "Golongan I",
        masu: "買[か]います",
        masuRomaji: "kaimasu",
        arti: "membeli",
        changeRule: { from: "-i", to: "-o + う" },
        targetForm: "買[か]おう",
        targetRomaji: "kaou",
        ruleNote: "い menjadi お + う (bukan kaoyou).",
        derived: [
          { label: "Niat Membeli", jp: "新[あたら]しい パソコンを 買[か]おうと 思[おも]います。", romaji: "Atarashii pasokon o kaou to omoimasu.", id: "Saya berniat membeli laptop baru." },
          { label: "Sedang Memutuskan", jp: "プレゼントを 買[か]おうと しています。", romaji: "Purezento o kaou to shite imasu.", id: "Baru saja hendak membeli hadiah." }
        ]
      },
      {
        group: "Golongan I",
        masu: "飲[の]みます",
        masuRomaji: "nomimasu",
        arti: "minum",
        changeRule: { from: "-mi", to: "-mo + う" },
        targetForm: "飲[の]もう",
        targetRomaji: "nomou",
        ruleNote: "み menjadi も + う.",
        derived: [
          { label: "Ajakan Santai", jp: "週末[しゅうまつ] みんなで 飲[の]もうよ。", romaji: "Shuumatsu minna de nomou yo.", id: "Akhir pekan minum bersama yuk!" },
          { label: "Rencana", jp: "今日[きょう]は コーヒーを 飲[の]もうと 思[おも]います。", romaji: "Kyou wa koohii o nomou to omoimasu.", id: "Hari ini saya ingin minum kopi." }
        ]
      },
      {
        group: "Golongan II",
        masu: "食[た]べます",
        masuRomaji: "tabemasu",
        arti: "makan",
        changeRule: { from: "-ます", to: "+ よう" },
        targetForm: "食[た]べよう",
        targetRomaji: "tabeyou",
        ruleNote: "Semua kata kerja Golongan II mengganti ます dengan よう.",
        derived: [
          { label: "Ajakan Kasual", jp: "もう お 昼[ひる]を 食[た]べよう。", romaji: "Mou o-hiru o tabeyou.", id: "Ayo makan siang sekarang." },
          { label: "Rencana Berkelanjutan", jp: "もっと 野菜[やさい]を 食[た]べようと 思[おも]っています。", romaji: "Motto yasai o tabeyou to omotte imasu.", id: "Saya berniat makan lebih banyak sayuran." }
        ]
      },
      {
        group: "Golongan II",
        masu: "見[み]ます",
        masuRomaji: "mimasu",
        arti: "melihat/menonton",
        changeRule: { from: "見ます", to: "見よう" },
        targetForm: "見[み]よう",
        targetRomaji: "miyou",
        ruleNote: "Akar satu suku kata み + よう.",
        derived: [
          { label: "Ajakan", jp: "今夜[こんや] 映画[えいが]を 見[み]ようか。", romaji: "Konya eiga o miyou ka.", id: "Malam ini nonton film yuk?" },
          { label: "Cek Jadwal", jp: "ニュースを 見[み]ようと 思[おも]います。", romaji: "Nyuusu o miyou to omoimasu.", id: "Saya berniat menonton berita." }
        ]
      },
      {
        group: "Golongan III (する)",
        masu: "します",
        masuRomaji: "shimasu",
        arti: "melakukan",
        changeRule: { from: "します", to: "しよう" },
        targetForm: "しよう",
        targetRomaji: "shiyou",
        ruleNote: "Kata kerja する selalu menjadi しよう.",
        derived: [
          { label: "Rencana", jp: "毎日[まいにち] 運動[うんどう]しようと 思[おも]っています。", romaji: "Mainichi undou shiyou to omotte imasu.", id: "Saya berencana berolahraga setiap hari." },
          { label: "Ajakan", jp: "ちょっと 休憩[きゅうけい]しよう。", romaji: "Chotto kyuukei shiyou.", id: "Ayo istirahat sebentar." }
        ]
      },
      {
        group: "Golongan III (来る)",
        masu: "来[き]ます",
        masuRomaji: "kimasu",
        arti: "datang",
        changeRule: { from: "きます", to: "こよう" },
        targetForm: "来[こ]よう",
        targetRomaji: "koyou",
        ruleNote: "Perhatikan bacaan 来 berubah dari き menjadi こ + よう (bukan kiyou!).",
        derived: [
          { label: "Niat Datang Lagi", jp: "また ここへ 来[こ]ようと 思[おも]います。", romaji: "Mata koko e koyou to omoimasu.", id: "Saya berniat datang ke sini lagi." },
          { label: "Ajakan", jp: "明日[あした]も 早[はや]く 来[こ]よう。", romaji: "Ashita mo hayaku koyou.", id: "Besok datang lebih pagi yuk." }
        ]
      }
    ]
  },
  {
    id: "meirei_kinshi",
    babs: [33],
    badge: "Bab 33 · 命令・禁止形",
    title: "Lab Perintah & Larangan (命令形・禁止形)",
    summary: "Bentuk perintah tegas untuk darurat/olahraga/maskulin serta papan larangan ('Dilarang ~!' memakai V-辞書形 + な).",
    items: [
      {
        group: "Golongan I",
        masu: "走[はし]ります",
        masuRomaji: "hashirimasu",
        arti: "berlari",
        changeRule: { from: "-ri", to: "-re (Perintah) / るな (Larangan)" },
        targetForm: "走[はし]れ ・ 走[はし]るな",
        targetRomaji: "hashire / hashiru na",
        ruleNote: "Golongan I: vokal -i → -e untuk perintah; bentuk kamus + な untuk larangan.",
        derived: [
          { label: "Perintah Tegas", jp: "もっと 速[はや]く 走[はし]れ！", romaji: "Motto hayaku hashire!", id: "Lari lebih cepat!" },
          { label: "Larangan", jp: "廊下[ろうか]を 走[はし]るな！", romaji: "Rouka o hashiru na!", id: "Jangan berlari di koridor!" }
        ]
      },
      {
        group: "Golongan I",
        masu: "使[つか]います",
        masuRomaji: "tsukaimasu",
        arti: "menggunakan",
        changeRule: { from: "-i", to: "-e / うな" },
        targetForm: "使[つか]え ・ 使[つか]うな",
        targetRomaji: "tsukae / tsukau na",
        ruleNote: "Digunakan pada rambu larangan setara 使用禁止 (使うな).",
        derived: [
          { label: "Rambu Larangan", jp: "この 機械[きかい]を 使[つか]うな。", romaji: "Kono kikai o tsukau na.", id: "Dilarang menggunakan mesin ini!" },
          { label: "Perintah Akrab", jp: "これ、使[つか]えよ。", romaji: "Kore, tsukae yo.", id: "Pakai yang ini saja!" }
        ]
      },
      {
        group: "Golongan I",
        masu: "急[いそ]ぎます",
        masuRomaji: "isogimasu",
        arti: "bergegas",
        changeRule: { from: "-gi", to: "-ge / ぐな" },
        targetForm: "急[いそ]げ ・ 急[いそ]ぐな",
        targetRomaji: "isoge / isogu na",
        ruleNote: "ぎ berubah menjadi げ pada perintah.",
        derived: [
          { label: "Situasi Darurat", jp: "電車[でんしゃ]が 出[で]るぞ、急[いそ]げ！", romaji: "Densha ga deru zo, isoge!", id: "Keretanya mau berangkat, cepat!" },
          { label: "Tenang/Larangan", jp: "そんなに 急[いそ]ぐな。", romaji: "Sonna ni isogu na.", id: "Jangan terlalu terburu-buru!" }
        ]
      },
      {
        group: "Golongan II (Jebakan)",
        masu: "降[お]ります",
        masuRomaji: "orimasu",
        arti: "turun",
        changeRule: { from: "-ます", to: "+ ろ / + るな" },
        targetForm: "降[お]りろ ・ 降[お]りるな",
        targetRomaji: "oriro / oriru na",
        ruleNote: "Waspada: 降ります masuk Golongan II, sehingga wajib 降りろ (BUKAN 降りれ!).",
        derived: [
          { label: "Darurat", jp: "危[あぶ]ない、すぐ 車[くるま]から 降[お]りろ！", romaji: "Abunai, sugu kuruma kara oriro!", id: "Bahaya, cepat turun dari mobil!" },
          { label: "Larangan", jp: "動[うご]いている 間[あいだ]は 降[お]りるな。", romaji: "Ugoite iru aida wa oriru na.", id: "Jangan turun selama kendaraan bergerak." }
        ]
      },
      {
        group: "Golongan II",
        masu: "見[み]ます",
        masuRomaji: "mimasu",
        arti: "melihat",
        changeRule: { from: "見ます", to: "見ろ / 見るな" },
        targetForm: "見[み]ろ ・ 見[み]るな",
        targetRomaji: "miro / miru na",
        ruleNote: "Golongan II memakai + ろ untuk perintah.",
        derived: [
          { label: "Perintah", jp: "あそこを 見[み]ろ！", romaji: "Asoko o miro!", id: "Lihat ke sebelah sana!" },
          { label: "Larangan", jp: "テスト中[ちゅう]に 辞書[じしょ]を 見[み]るな。", romaji: "Tesuto-chuu ni jisho o miru na.", id: "Jangan melihat kamus saat ujian!" }
        ]
      },
      {
        group: "Golongan II",
        masu: "止[と]めます",
        masuRomaji: "tomemasu",
        arti: "menghentikan",
        changeRule: { from: "-ます", to: "+ ろ / + るな" },
        targetForm: "止[と]めろ ・ 止[と]めるな",
        targetRomaji: "tomero / tomeru na",
        ruleNote: "Transitif Golongan II: + ろ / + るな.",
        derived: [
          { label: "Perintah", jp: "すぐ 車[くるま]を 止[と]めろ！", romaji: "Sugu kuruma o tomero!", id: "Segera hentikan mobilnya!" },
          { label: "Papan Parkir", jp: "ここに 自転車[じてんしゃ]を 止[と]めるな。", romaji: "Koko ni jitensha o tomeru na.", id: "Dilarang memarkir sepeda di sini." }
        ]
      },
      {
        group: "Golongan III (する)",
        masu: "します",
        masuRomaji: "shimasu",
        arti: "melakukan",
        changeRule: { from: "します", to: "しろ / するな" },
        targetForm: "しろ ・ するな",
        targetRomaji: "shiro / suru na",
        ruleNote: "Bentuk perintah paling sering keluar: 勉強しろ / 心配するな!",
        derived: [
          { label: "Semangat", jp: "もっと 練習[れんしゅう]しろ！", romaji: "Motto renshuu shiro!", id: "Berlatihlah lebih giat!" },
          { label: "Menenangkan Teman", jp: "心配[しんぱい]するな、大丈夫[だいじょうぶ]だよ。", romaji: "Shinpai suru na, daijoubu da yo.", id: "Jangan khawatir, pasti aman kok!" }
        ]
      },
      {
        group: "Golongan III (来る)",
        masu: "来[き]ます",
        masuRomaji: "kimasu",
        arti: "datang",
        changeRule: { from: "きます", to: "こい / くるな" },
        targetForm: "来[こ]い ・ 来[く]るな",
        targetRomaji: "koi / kuru na",
        ruleNote: "Perbedaan bunyi kanji 来: perintah dibaca こい (koi), sedangkan larangan dibaca くるな (kuru na)!",
        derived: [
          { label: "Memanggil", jp: "早[はや]く こっちへ 来[こ]い！", romaji: "Hayaku kocchi e koi!", id: "Cepat datang kemari!" },
          { label: "Larangan", jp: "危[あぶ]ないから 近[ちか]くへ 来[く]るな。", romaji: "Abunai kara chikaku e kuru na.", id: "Berbahaya, jangan mendekat kemari!" }
        ]
      }
    ]
  },
  {
    id: "jouken",
    babs: [35],
    badge: "Bab 35 · 条件形 (～ば)",
    title: "Lab Bentuk Syarat (条件形 ～ば)",
    summary: "Mengubah kata kerja & kata sifat ke bentuk syarat 'kalau/apabila ~'. Wajib hafal pengecualian emas: いい → よければ!",
    items: [
      {
        group: "Golongan I",
        masu: "押[お]します",
        masuRomaji: "oshimasu",
        arti: "menekan",
        changeRule: { from: "-shi", to: "-se + ば" },
        targetForm: "押[お]せば",
        targetRomaji: "oseba",
        ruleNote: "Golongan I mengubah -i → -e + ば.",
        derived: [
          { label: "Prosedur Mesin", jp: "この ボタンを 押[お]せば、お 釣[つ]りが 出[で]ます。", romaji: "Kono botan o oseba, o-tsuri ga demasu.", id: "Kalau tombol ini ditekan, uang kembalian keluar." },
          { label: "Negatif (～なければ)", jp: "押[お]さなければ 出[で]ません。", romaji: "Osanakereba demasen.", id: "Kalau tidak ditekan, tidak keluar." }
        ]
      },
      {
        group: "Golongan I",
        masu: "読[よ]みます",
        masuRomaji: "yomimasu",
        arti: "membaca",
        changeRule: { from: "-mi", to: "-me + ば" },
        targetForm: "読[よ]めば",
        targetRomaji: "yomeba",
        ruleNote: "み → め + ば (identik dengan akar potensial/perintah Gol. I!).",
        derived: [
          { label: "Syarat Logis", jp: "説明書[せつめいしょ]を 読[よ]めば 分[わ]かりますよ。", romaji: "Setsumeisho o yomeba wakarimasu yo.", id: "Kalau membaca buku petunjuknya, pasti mengerti kok." },
          { label: "Makin ~ Makin (~ば ~ほど)", jp: "この 本[ほん]は 読[よ]めば 読[よ]むほど おもしろいです。", romaji: "Kono hon wa yomeba yomu hodo omoshiroi desu.", id: "Buku ini makin dibaca makin menarik." }
        ]
      },
      {
        group: "Golongan II",
        masu: "見[み]ます",
        masuRomaji: "mimasu",
        arti: "melihat",
        changeRule: { from: "-ます", to: "+ れば" },
        targetForm: "見[み]れば",
        targetRomaji: "mireba",
        ruleNote: "Semua Golongan II memakai bentuk kamus akhir (-ru → -reba).",
        derived: [
          { label: "Cek Info", jp: "地図[ちず]を 見[み]れば 道[みち]が 分[わ]かります。", romaji: "Chizu o mireba michi ga wakarimasu.", id: "Kalau melihat peta, jalannya langsung jelas." },
          { label: "Minta Saran (~ば いい)", jp: "どれを 見[み]れば いいですか。", romaji: "Dore o mireba ii desu ka.", id: "Sebaiknya melihat yang mana?" }
        ]
      },
      {
        group: "Golongan III (する)",
        masu: "します",
        masuRomaji: "shimasu",
        arti: "melakukan",
        changeRule: { from: "します", to: "すれば" },
        targetForm: "すれば",
        targetRomaji: "sureba",
        ruleNote: "Bentuk syarat kata kerja する selalu menjadi すれば.",
        derived: [
          { label: "Minta Saran", jp: "病気[びょうき]の とき、どう すれば いいですか。", romaji: "Byouki no toki, dou sureba ii desu ka.", id: "Saat sakit, sebaiknya harus bagaimana?" },
          { label: "Makin Latihan", jp: "練習[れんしゅう]すれば するほど 上手[じょうず]に なります。", romaji: "Renshuu sureba suru hodo jouzu ni narimasu.", id: "Makin banyak berlatih, makin mahir." }
        ]
      },
      {
        group: "Golongan III (来る)",
        masu: "来[き]ます",
        masuRomaji: "kimasu",
        arti: "datang",
        changeRule: { from: "きます", to: "くれば" },
        targetForm: "来[く]れば",
        targetRomaji: "kureba",
        ruleNote: "Bacaan berubah menjadi く + れば (bukan koreba / kireba!).",
        derived: [
          { label: "Harapan", jp: "もう 少[すこ]し 早[はや]く 来[く]れば よかったです。", romaji: "Mou sukoshi hayaku kureba yokatta desu.", id: "Andai tadi datang sedikit lebih awal." },
          { label: "Syarat Negatif", jp: "彼[かれ]が 来[こ]なければ 始[はじ]められません。", romaji: "Kare ga konakereba hajimeraremasen.", id: "Kalau dia tidak datang, tidak bisa dimulai." }
        ]
      },
      {
        group: "KS-い",
        masu: "安[やす]い",
        masuRomaji: "yasui",
        arti: "murah",
        changeRule: { from: "-い", to: "+ ければ" },
        targetForm: "安[やす]ければ",
        targetRomaji: "yasukereba",
        ruleNote: "KS-い mengganti akhiran い dengan ければ.",
        derived: [
          { label: "Belanja", jp: "安[やす]ければ 買[か]いたいです。", romaji: "Yasukereba kaitai desu.", id: "Kalau murah, saya ingin membelinya." },
          { label: "Bentuk Negatif", jp: "安[やす]くなければ 買[か]いません。", romaji: "Yasukunakereba kaimasen.", id: "Kalau tidak murah, tidak beli." }
        ]
      },
      {
        group: "KS-い (Pengecualian Wajib!)",
        masu: "いい (よい)",
        masuRomaji: "ii (yoi)",
        arti: "bagus / baik",
        changeRule: { from: "いい", to: "よければ" },
        targetForm: "よければ",
        targetRomaji: "yokereba",
        ruleNote: "WAJIB pakai akar よ → よければ (tidak pernah いければ!).",
        derived: [
          { label: "Cuaca", jp: "天気[てんき]が よければ、ハイキングに 行[い]きましょう。", romaji: "Tenki ga yokereba, haikingu ni ikimashou.", id: "Kalau cuacanya bagus, ayo pergi hiking!" },
          { label: "Tawaran Sopan", jp: "よければ、コーヒーを どうぞ。", romaji: "Yokereba, koohii o douzo.", id: "Kalau berkenan, silakan minum kopinya." }
        ]
      },
      {
        group: "KS-な / Kata Benda",
        masu: "暇[ひま]だ",
        masuRomaji: "hima da",
        arti: "senggang",
        changeRule: { from: "-だ", to: "+ なら" },
        targetForm: "暇[ひま]なら",
        targetRomaji: "hima nara",
        ruleNote: "Kata Benda & KS-な memakai ～なら (atau ～であれば).",
        derived: [
          { label: "Syarat Keadaan", jp: "明日[あした] 暇[ひま]なら、手伝[てつだ]って ください。", romaji: "Ashita hima nara, tetsudatte kudasai.", id: "Kalau besok senggang, tolong bantu saya." },
          { label: "Topik Lawan Bicara", jp: "温泉[おんせん]なら、箱根[はこね]が いいですよ。", romaji: "Onsen nara, Hakone ga ii desu yo.", id: "Kalau soal pemandian air panas, Hakone bagus lho!" }
        ]
      }
    ]
  },
  {
    id: "ukemi",
    babs: [37],
    badge: "Bab 37 · 受身形",
    title: "Lab Bentuk Pasif (受身形)",
    summary: "Pasif umum & pasif merasa dirugikan (迷惑の受身). Waspadai jebakan vokal う → わ pada Golongan I!",
    items: [
      {
        group: "Golongan I",
        masu: "褒[ほ]めます (Gol. II) vs 踏[ふ]みます",
        masuRomaji: "fumimasu",
        arti: "menginjak",
        changeRule: { from: "-mi", to: "-ma + れます" },
        targetForm: "踏[ふ]まれます",
        targetRomaji: "fumaremasu",
        ruleNote: "Golongan I mengubah -i ke -a + れます (semua hasil pasif masuk Golongan II!).",
        derived: [
          { label: "Pasif Langsung", jp: "電車[でんしゃ]で 男[おとこ]の 人[ひと]に 足[あし]を 踏[ふ]まれました。", romaji: "Densha de otoko no hito ni ashi o fumaremashita.", id: "Di kereta kaki saya terinjak oleh seorang pria." },
          { label: "Pelaku bertanda に", jp: "猫[ねこ]に 手[て]を かまれました。", romaji: "Neko ni te o kamaremashita.", id: "Tangan saya digigit kucing." }
        ]
      },
      {
        group: "Golongan I (Jebakan う→わ!)",
        masu: "買[か]います",
        masuRomaji: "kaimasu",
        arti: "membeli",
        changeRule: { from: "-i", to: "-wa + れます" },
        targetForm: "買[か]われます",
        targetRomaji: "kawaremasu",
        ruleNote: "Jebakan wajib JLPT N4: akhiran -i menjadi わ + れます, BUKAN あ + れます!",
        derived: [
          { label: "Fakta Umum", jp: "この パンは 毎朝[まいあさ] たくさん 買[か]われます。", romaji: "Kono pan wa maiasa takusan kawaremasu.", id: "Roti ini dibeli banyak orang setiap pagi." },
          { label: "Kalimat Tanya", jp: "どこで この 靴[くつ]は 買[か]われましたか。", romaji: "Doko de kono kutsu wa kawaremashita ka.", id: "Di mana sepatu ini dibeli?" }
        ]
      },
      {
        group: "Golongan I (Pasif Dirugikan)",
        masu: "降[ふ]ります",
        masuRomaji: "furimasu",
        arti: "turun (hujan)",
        changeRule: { from: "-ri", to: "-ra + れます" },
        targetForm: "降[ふ]られます",
        targetRomaji: "furaremasu",
        ruleNote: "Kata kerja intransitif (hujan turun) bisa dipasifkan bila pembicara merasa dirugikan/kesal.",
        derived: [
          { label: "Kehujanan (迷惑)", jp: "わたしは 雨[あめ]に 降[ふ]られました。", romaji: "Watashi wa ame ni furaremashita.", id: "Saya kehujanan (dan merasa terganggu)." },
          { label: "Contoh Lain", jp: "友[とも]だちに 帰[かえ]られて、さびしかったです。", romaji: "Tomodachi ni kaerarete, sabishikatta desu.", id: "Saya ditinggal pulang teman sehingga kesepian." }
        ]
      },
      {
        group: "Golongan I",
        masu: "書[か]きます",
        masuRomaji: "kakimasu",
        arti: "menulis",
        changeRule: { from: "-ki", to: "-ka + れます" },
        targetForm: "書[か]かれます",
        targetRomaji: "kakaremasu",
        ruleNote: "Bila menyebut penulis/pencipta karya, pelaku memakai ～によって!",
        derived: [
          { label: "Pencipta (によって)", jp: "この 小説[しょうせつ]は 紫式部[むらさきしきぶ]によって 書[か]かれました。", romaji: "Kono shousetsu wa Murasaki Shikibu ni yotte kakaremashita.", id: "Novel ini ditulis oleh Murasaki Shikibu." },
          { label: "Bahasa Asli", jp: "昔[むかし]の 本[ほん]は 漢字[かんじ]だけで 書[か]かれました。", romaji: "Mukashi no hon wa kanji dake de kakaremashita.", id: "Buku zaman dulu ditulis hanya dengan Kanji." }
        ]
      },
      {
        group: "Golongan II",
        masu: "褒[ほ]めます",
        masuRomaji: "homemasu",
        arti: "memuji",
        changeRule: { from: "-ます", to: "+ られます" },
        targetForm: "褒[ほ]められます",
        targetRomaji: "homeraremasu",
        ruleNote: "Golongan II selalu memakai + られます (sama bentuknya dengan potensial Gol. II; bedakan dari konteks & partikel に!).",
        derived: [
          { label: "Dipuji Atasan", jp: "わたしは 部長[ぶちょう]に 褒[ほ]められました。", romaji: "Watashi wa buchou ni homeraremashita.", id: "Saya dipuji oleh Pak Kepala Bagian." },
          { label: "Dimarahi (Gol. I)", jp: "母[はは]に 叱[しか]られました。", romaji: "Haha ni shikararemashita.", id: "Saya dimarahi ibu." }
        ]
      },
      {
        group: "Golongan II",
        masu: "見[み]ます",
        masuRomaji: "mimasu",
        arti: "melihat",
        changeRule: { from: "見ます", to: "見られます" },
        targetForm: "見[み]られます",
        targetRomaji: "miraremasu",
        ruleNote: "Bila ada pelaku bertanda に dan rasa malu/dirugikan, itu Pasif (dilihat orang).",
        derived: [
          { label: "Dilihat Diam-diam", jp: "妹[いもうと]に 日記[にっき]を 見[み]られました。", romaji: "Imouto ni nikki o miraremashita.", id: "Buku harian saya dilihat oleh adik perempuan." },
          { label: "Ditemukan", jp: "先生[せんせい]に 見[み]つけられました。", romaji: "Sensei ni mitsukeraremashita.", id: "Ketahuan oleh guru." }
        ]
      },
      {
        group: "Golongan III (する)",
        masu: "招待[しょうたい]します",
        masuRomaji: "shoutai shimasu",
        arti: "mengundang",
        changeRule: { from: "します", to: "されます" },
        targetForm: "招待[しょうたい]されます",
        targetRomaji: "shoutai saremasu",
        ruleNote: "します → されます (sering dipakai untuk acara, penemuan, desain, & pembangunan).",
        derived: [
          { label: "Diundang", jp: "パーティーに 招待[しょうたい]されました。", romaji: "Paatii ni shoutai saremashita.", id: "Saya diundang ke pesta." },
          { label: "Dirancang (によって)", jp: "この 空港[くうこう]は イタリア人[じん]によって 設計[せっけい]されました。", romaji: "Kono kuukou wa Itaria-jin ni yotte sekkei saremashita.", id: "Bandara ini dirancang oleh arsitek Italia." }
        ]
      },
      {
        group: "Golongan III (来る)",
        masu: "来[き]ます",
        masuRomaji: "kimasu",
        arti: "datang",
        changeRule: { from: "きます", to: "こられます" },
        targetForm: "来[こ]られます",
        targetRomaji: "koraremasu",
        ruleNote: "Dipakai untuk pasif rugi ('didatangi tamu saat sibuk') dan juga menjadi Sonkeigo ringan di Bab 49.",
        derived: [
          { label: "Terganggu Kedatangan", jp: "忙[いそが]しい ときに 客[きゃく]に 来[こ]られました。", romaji: "Isogashii toki ni kyaku ni koraremashita.", id: "Saat sedang sibuk, saya kedatangan tamu." },
          { label: "Sonkeigo (Bab 49)", jp: "社長[しゃちょう]は もう 来[こ]られましたか。", romaji: "Shachou wa mou koraremashita ka.", id: "Apakah Pak Direktur sudah datang?" }
        ]
      }
    ]
  },
  {
    id: "shieki",
    babs: [48],
    badge: "Bab 48 · 使役形",
    title: "Lab Bentuk Kausatif (使役形)",
    summary: "Menyuruh (強制) vs Membiarkan/Mengizinkan (許可). Cek partikel wajib: intransitif pakai を, transitif pakai に ... を!",
    items: [
      {
        group: "Golongan I",
        masu: "行[い]きます",
        masuRomaji: "ikimasu",
        arti: "pergi",
        changeRule: { from: "-ki", to: "-ka + せます" },
        targetForm: "行[い]かせます",
        targetRomaji: "ikasemasu",
        ruleNote: "Intransitif (tidak punya objek を lain) → orang yang disuruh ditandai partikel を.",
        derived: [
          { label: "Menyuruh Pergi (を)", jp: "わたしは 息子[むすこ]を 塾[じゅく]へ 行[い]かせます。", romaji: "Watashi wa musuko o juku e ikasemasu.", id: "Saya menyuruh putra saya pergi ke tempat les." },
          { label: "Mengizinkan Pergi", jp: "娘[むすめ]を 留学[りゅうがく]させたいです。", romaji: "Musume o ryuugaku sasetai desu.", id: "Saya ingin mengizinkan putri saya belajar ke luar negeri." }
        ]
      },
      {
        group: "Golongan I (Jebakan う→わ!)",
        masu: "言[い]います",
        masuRomaji: "iimasu",
        arti: "berkata",
        changeRule: { from: "-i", to: "-wa + せます" },
        targetForm: "言[い]わせます",
        targetRomaji: "iwasemasu",
        ruleNote: "Vokal -i pada kata kerja Golongan I berubah menjadi わ + せます, BUKAN あ!",
        derived: [
          { label: "Transitif (に + を)", jp: "先生[せんせい]は 生徒[せいと]に 感想[かんそう]を 言[い]わせました。", romaji: "Sensei wa seito ni kansou o iwasemashita.", id: "Guru menyuruh murid menyampaikan kesan." },
          { label: "Bentuk Tanya", jp: "なぜ 彼[かれ]に そう 言[い]わせたんですか。", romaji: "Naze kare ni sou iwaseta n desu ka.", id: "Mengapa Anda menyuruh dia berkata demikian?" }
        ]
      },
      {
        group: "Golongan I (Izin Kerja)",
        masu: "休[やす]みます",
        masuRomaji: "yasumimasu",
        arti: "libur/istirahat",
        changeRule: { from: "-mi", to: "-ma + せます" },
        targetForm: "休[やす]ませます",
        targetRomaji: "yasumasemasu",
        ruleNote: "Ubah ke kausatif -て + いただけませんか untuk memohon izin sangat sopan kepada atasan.",
        derived: [
          { label: "Memohon Izin (~ていただけませんか)", jp: "午前中[ごぜんちゅう] 休[やす]ませて いただけませんか。", romaji: "Gozenchuu yasumasete itadakemasen ka.", id: "Bolehkah saya diizinkan cuti pada pagi hari?" },
          { label: "Memberi Istirahat", jp: "疲[つか]れたので、少し 休[やす]ませました。", romaji: "Tsukareta node, sukoshi yasumasemashita.", id: "Karena lelah, saya membiarkannya beristirahat sebentar." }
        ]
      },
      {
        group: "Golongan I",
        masu: "書[か]きます",
        masuRomaji: "kakimasu",
        arti: "menulis",
        changeRule: { from: "-ki", to: "-ka + せます" },
        targetForm: "書[か]かせます",
        targetRomaji: "kakasemasu",
        ruleNote: "Sudah punya objek 漢字を → murid ditandai に (jangan sampai を muncul dua kali!).",
        derived: [
          { label: "Transitif (に ... を)", jp: "先生[せんせい]は 学生[がくせい]に レポートを 書[か]かせました。", romaji: "Sensei wa gakusei ni repooto o kakasemashita.", id: "Dosen menyuruh mahasiswa menulis laporan." },
          { label: "Mohon Izin", jp: "お 礼[れい]の 手紙[てがみ]を 書[か]かせて ください。", romaji: "O-rei no tegami o kakasete kudasai.", id: "Izinkan saya menulis surat ucapan terima kasih." }
        ]
      },
      {
        group: "Golongan II",
        masu: "食[た]べます",
        masuRomaji: "tabemasu",
        arti: "makan",
        changeRule: { from: "-ます", to: "+ させます" },
        targetForm: "食[た]べさせます",
        targetRomaji: "tabesasemasu",
        ruleNote: "Semua Golongan II memakai させます.",
        derived: [
          { label: "Transitif (に + を)", jp: "母[はは]は 子どもに 野菜[やさい]を 食[た]べさせます。", romaji: "Haha wa kodomo ni yasai o tabesasemasu.", id: "Ibu menyuruh anak makan sayuran." },
          { label: "Mengizinkan Makan", jp: "好[す]きな ものを 食[た]べさせて あげました。", romaji: "Suki na mono o tabesasete agemashita.", id: "Saya membiarkannya makan makanan kesukaannya." }
        ]
      },
      {
        group: "Golongan II",
        masu: "見[み]ます",
        masuRomaji: "mimasu",
        arti: "melihat",
        changeRule: { from: "見ます", to: "見させます" },
        targetForm: "見[み]させます",
        targetRomaji: "misasemasu",
        ruleNote: "Jangan tertukar dengan 見せます ('memperlihatkan'); 見させます = membiarkan/menyuruh melihat.",
        derived: [
          { label: "Membiarkan Menonton", jp: "子どもに テレビを 見[み]させます。", romaji: "Kodomo ni terebi o misasemasu.", id: "Saya membiarkan anak menonton TV." },
          { label: "Memohon Izin", jp: "その 資料[しりょう]を 見[み]させて いただけませんか。", romaji: "Sono shiryou o misasete itadakemasen ka.", id: "Bolehkah saya diizinkan melihat dokumen itu?" }
        ]
      },
      {
        group: "Golongan III (する)",
        masu: "します",
        masuRomaji: "shimasu",
        arti: "melakukan",
        changeRule: { from: "します", to: "させます" },
        targetForm: "させます",
        targetRomaji: "sasemasu",
        ruleNote: "Kata kerja する menjadi させます (ingat: kausatif = させます, pasif = されます!).",
        derived: [
          { label: "Menugaskan", jp: "部下[ぶか]に 部屋[へや]を 掃除[そうじ]させます。", romaji: "Buka ni heya o souji sasemasu.", id: "Menyuruh bawahan membersihkan ruangan." },
          { label: "Mohon Sambutan", jp: "一言[ひとこと] ご 挨拶[あいさつ]させて いただけませんか。", romaji: "Hitokoto go-aisatsu sasete itadakemasen ka.", id: "Bolehkah saya diizinkan menyampaikan sepatah kata sambutan?" }
        ]
      },
      {
        group: "Golongan III (来る)",
        masu: "来[き]ます",
        masuRomaji: "kimasu",
        arti: "datang",
        changeRule: { from: "きます", to: "こさせます" },
        targetForm: "来[こ]させます",
        targetRomaji: "kosasemasu",
        ruleNote: "Kanji 来 dibaca こ + させます (bukan kisasemasu).",
        derived: [
          { label: "Menyuruh Datang", jp: "担当[たんとう]の 者[もの]を こちらへ 来[こ]させます。", romaji: "Tantou no mono o kochira e kosasemasu.", id: "Saya akan menyuruh staf yang bertanggung jawab datang kemari." },
          { label: "Meminta Kehadiran", jp: "もう 一度[いちど] 来[こ]させて ください。", romaji: "Mou ichido kosasete kudasai.", id: "Tolong suruh/izinkan dia datang sekali lagi." }
        ]
      }
    ]
  },
  {
    id: "keigo",
    babs: [49, 50],
    badge: "Bab 49–50 · 敬語",
    title: "Lab Transformasi Keigo (尊敬語 ⇄ 謙譲語)",
    summary: "Bandingkan langsung perubahan kata kerja dasar menjadi 尊敬語 (untuk tindakan atasan/tamu) vs 謙譲語 (merendahkan diri sendiri).",
    items: [
      {
        group: "Keigo Khusus (Lokasi/Gerak)",
        masu: "行[い]きます・来[き]ます",
        masuRomaji: "ikimasu / kimasu",
        arti: "pergi / datang",
        changeRule: { from: "尊敬語: いらっしゃいます", to: "謙譲語: 参[まい]ります / 伺[うかが]います" },
        targetForm: "いらっしゃいます ⇄ 参[まい]ります",
        targetRomaji: "irasshaimasu vs mairimasu",
        ruleNote: "PANTANGAN: Jangan pakai いらっしゃいます untuk diri sendiri; 伺います khusus ke tempat pihak terhormat!",
        derived: [
          { label: "Tanya ke Tamu (尊敬語)", jp: "明日[あした] 何時[なんじ]に いらっしゃいますか。", romaji: "Ashita nanji ni irasshaimasu ka.", id: "Besok Bapak/Ibu datang pukul berapa?" },
          { label: "Jawab Diri Sendiri (謙譲語)", jp: "10時[じ]ごろ 御社[おんしゃ]へ 伺[うかが]います。", romaji: "Juuji goro onsha e ukagaimasu.", id: "Sekitar pukul 10 saya akan berkunjung ke perusahaan Bapak." }
        ]
      },
      {
        group: "Keigo Khusus (Keberadaan)",
        masu: "います",
        masuRomaji: "imasu",
        arti: "ada / berada",
        changeRule: { from: "尊敬語: いらっしゃいます", to: "謙譲語: おります" },
        targetForm: "いらっしゃいます ⇄ おります",
        targetRomaji: "irasshaimasu vs orimasu",
        ruleNote: "Pihak internal kantor saat menjawab telepon pelanggan memakai おります ('Saya/Kabag sedang ada').",
        derived: [
          { label: "Menanyakan Atasan (尊敬語)", jp: "社長[しゃちょう]は 今[いま] いらっしゃいますか。", romaji: "Shachou wa ima irasshaimasu ka.", id: "Apakah Bapak Direktur ada sekarang?" },
          { label: "Merendahkan Diri (謙譲語)", jp: "午後[ごご]は ずっと 事務所[じむしょ]に おります。", romaji: "Gogo wa zutto jimusho ni orimasu.", id: "Sepanjang sore saya berada di kantor." }
        ]
      },
      {
        group: "Keigo Khusus (Makan/Minum)",
        masu: "食[た]べます・飲[の]みます",
        masuRomaji: "tabemasu / nomimasu",
        arti: "makan / minum",
        changeRule: { from: "尊敬語: 召[め]し 上[あ]がります", to: "謙譲語: いただきます" },
        targetForm: "召[め]し 上[あ]がります ⇄ いただきます",
        targetRomaji: "meshiagarimasu vs itadakimasu",
        ruleNote: "Jangan ucapkan `お食べになります`; wajib memakai 召し上がります untuk tamu/atasan.",
        derived: [
          { label: "Persilakan Tamu (尊敬語)", jp: "どうぞ ご 遠慮[えんりょ]なく 召[め]し 上[あ]がって ください。", romaji: "Douzo go-enryo naku meshiagatte kudasai.", id: "Silakan dinikmati tanpa sungkan-sungkan." },
          { label: "Terima Jamuan (謙譲語)", jp: "おいしく いただきました。", romaji: "Oishiku itadakimashita.", id: "Sudah saya nikmati dengan sangat lezat." }
        ]
      },
      {
        group: "Keigo Khusus (Berkata/Nama)",
        masu: "言[い]います",
        masuRomaji: "iimasu",
        arti: "berkata / bernama",
        changeRule: { from: "尊敬語: おっしゃいます", to: "謙譲語: 申[もう]します" },
        targetForm: "おっしゃいます ⇄ 申[もう]します",
        targetRomaji: "osshaimasu vs moushimasu",
        ruleNote: "Perkenalkan nama diri sendiri selalu dengan `[Nama] と 申します`.",
        derived: [
          { label: "Ucapan Atasan (尊敬語)", jp: "先生[せんせい]が おっしゃった とおりです。", romaji: "Sensei ga osshatta toori desu.", id: "Benar persis seperti yang dikatakan Pak Guru." },
          { label: "Perkenalan (謙譲語)", jp: "IMCの ミラーと 申[もう]します。", romaji: "Ai-emu-shii no Miraa to moushimasu.", id: "Nama saya Miller dari IMC." }
        ]
      },
      {
        group: "Keigo Khusus (Melihat)",
        masu: "見[み]ます",
        masuRomaji: "mimasu",
        arti: "melihat / membaca",
        changeRule: { from: "尊敬語: ご 覧[らん]に なります", to: "謙譲語: 拝見[はいけん]します" },
        targetForm: "ご 覧[らん]に なります ⇄ 拝見[はいけん]します",
        targetRomaji: "goran ni narimasu vs haiken shimasu",
        ruleNote: "見ます hanya 1 mora (み), sehingga TIDAK BOLEH menjadi `お見になります`!",
        derived: [
          { label: "Mempersilakan Melihat (尊敬語)", jp: "こちらの カタログを ご 覧[らん]ください。", romaji: "Kochira no katarogu o goran kudasai.", id: "Silakan lihat katalog sebelah sini." },
          { label: "Melihat Karya Atasan (謙譲語)", jp: "先生[せんせい]の 新[あたら]しい 本[ほん]を 拝見[はいけん]しました。", romaji: "Sensei no atarashii hon o haikenshimashita.", id: "Saya telah membaca buku baru Bapak Guru." }
        ]
      },
      {
        group: "Keigo Khusus (Mengetahui)",
        masu: "知[し]っています",
        masuRomaji: "shitte imasu",
        arti: "mengetahui",
        changeRule: { from: "尊敬語: ご 存[ぞん]じです", to: "謙譲語: 存[ぞん]じております / 存[ぞん]じません" },
        targetForm: "ご 存[ぞん]じです ⇄ 存[ぞん]じません",
        targetRomaji: "gozonji desu vs zonjimasen",
        ruleNote: "Bentuk negatif wajib diperhatikan: `ご存知では ありません` (hormat) vs `存じません` (merendah).",
        derived: [
          { label: "Bertanya Hormat", jp: "田中[たなか]先生の 電話[でんわ]番号[ばんごう]を ご 存[ぞん]じですか。", romaji: "Tanaka-sensei no denwa bangou o gozonji desu ka.", id: "Apakah Anda mengetahui nomor telepon Pak Tanaka?" },
          { label: "Menjawab Merendah", jp: "申[もう]し 訳[わけ] ございませんが、存[ぞん]じません。", romaji: "Moushiwake gozaimasen ga, zonjimasen.", id: "Mohon maaf sebesar-besarnya, saya tidak tahu." }
        ]
      },
      {
        group: "Keigo Khusus (Melakukan)",
        masu: "します",
        masuRomaji: "shimasu",
        arti: "melakukan",
        changeRule: { from: "尊敬語: なさいます", to: "謙譲語: いたします" },
        targetForm: "なさいます ⇄ いたします",
        targetRomaji: "nasaimasu vs itashimasu",
        ruleNote: "Untuk kata benda `N + します`, hormat = `ご/お N なさいます`, merendah = `ご/お N いたします`.",
        derived: [
          { label: "Menanyakan Rencana Atasan", jp: "お 休[やす]みは どう なさいますか。", romaji: "O-yasumi wa dou nasaimasu ka.", id: "Liburannya Bapak mau bagaimana?" },
          { label: "Berterima Kasih Resmi", jp: "心[こころ]から 感謝[かんしゃ] いたします。", romaji: "Kokoro kara kansha itashimasu.", id: "Saya berterima kasih dari lubuk hati terdalam." }
        ]
      },
      {
        group: "Rumus Produktif Umum",
        masu: "持[も]ちます・帰[かえ]ります",
        masuRomaji: "mochimasu / kaerimasu",
        arti: "membawa / pulang",
        changeRule: { from: "お V-ます に なります", to: "お V-ます します" },
        targetForm: "お 帰[かえ]りに なります ⇄ お 持[も]ち します",
        targetRomaji: "o-kaeri ni narimasu vs o-mochi shimasu",
        ruleNote: "Tambahkan `に なります` untuk atasan, atau langsung `+ します` tanpa `に` untuk aksi diri kita membantu atasan!",
        derived: [
          { label: "Tanya ke Atasan", jp: "社長[しゃちょう]は もう お 帰[かえ]りに なりましたか。", romaji: "Shachou wa mou o-kaeri ni narimashita ka.", id: "Apakah Pak Direktur sudah pulang?" },
          { label: "Menawarkan Bantuan", jp: "お 荷物[にもつ]を お 持[も]ち しましょうか。", romaji: "O-nimotsu o o-mochi shimashou ka.", id: "Mau saya bantu membawakan barangnya?" }
        ]
      }
    ]
  }
]);

const LAB_BY_BAB = new Map();
const LAB_BY_ID = new Map();
for (const lab of N4_CONJUGATION_LABS) {
  LAB_BY_ID.set(lab.id, lab);
  for (const b of lab.babs) LAB_BY_BAB.set(b, lab);
}

/**
 * Mengambil Lab Konjugasi N4 untuk bab tertentu bila ada (Bab 27, 31, 33, 35, 37, 48, 49, 50).
 * @param {number} babNum
 */
export function getLabByBab(babNum) {
  return LAB_BY_BAB.get(Number(babNum)) || null;
}

/**
 * Mengambil Lab Konjugasi N4 berdasarkan ID lab.
 * @param {string} labId
 */
export function getLabById(labId) {
  return LAB_BY_ID.get(labId) || null;
}
