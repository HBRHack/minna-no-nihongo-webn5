#!/usr/bin/env node
// Melengkapi quickAnswer + 4 optionExplains untuk soal NON-KOSAKATA Bab 21.
// Jalankan: node tools/enrich-bab-21.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const jsonPath = join(root, "web", "data", "bank", "bab-21.json");

const DATA = {
  "b21-14": {
    qa: "Karena bus sudah tidak ada, ungkapan 'tidak ada pilihan lain' adalah 「しかたが ありません」.",
    oe: [
      "SALAH: 「ひさしぶりですね」 berarti 'sudah lama tidak bertemu', tidak cocok untuk keadaan kehabisan bus.",
      "BENAR: 「しかたが ありません」 berarti 'mau bagaimana lagi', lalu diikuti ajakan berjalan kaki.",
      "SALAH: 「ほんとうに すごいですね」 memuji sesuatu sebagai hebat, bukan mengungkapkan ketiadaan pilihan.",
      "SALAH: 「やくに たちます」 berarti 'berguna', tidak menyatakan kepasrahan."
    ]
  },
  "b21-15": {
    qa: "Sebelum 「と おもいます」 kata kerja memakai Bentuk Kamus, jadi 「でる」.",
    oe: [
      "SALAH: 「でます」 adalah bentuk sopan; sebelum 「と おもいます」 wajib bentuk kamus.",
      "SALAH: 「でて」 adalah bentuk て dan tidak bisa menutup klausa sebelum 「と」.",
      "BENAR: 「でる」 adalah bentuk kamus kata kerja Kelompok II ini, tepat sebelum 「と おもいます」.",
      "SALAH: 「でるだ」 salah karena kata kerja tidak boleh diikuti 「だ」."
    ]
  },
  "b21-16": {
    qa: "Kata sifat-い memakai bentuk biasa langsung tanpa 「だ」: 「すごい と おもいます」.",
    oe: [
      "SALAH: kata sifat-い tidak boleh ditambah 「だ」, jadi 「すごいだ」 tidak gramatikal.",
      "SALAH: 「すごいです」 berbentuk sopan, bukan bentuk biasa yang dituntut pola ini.",
      "SALAH: 「すごな」 bukan bentuk yang sah; kata sifat-い tidak berubah menjadi 「な」.",
      "BENAR: 「すごい」 adalah bentuk biasa kata sifat-い, langsung diikuti 「と おもいます」 tanpa 「だ」."
    ]
  },
  "b21-17": {
    qa: "Kata sifat-な positif non-lampau wajib memakai 「だ」 sebelum 「と おもいます」: 「ふべんだと おもいます」.",
    oe: [
      "BENAR: 「ふべんだ」 memakai 「だ」 yang wajib ada pada kata sifat-な sebelum 「と おもいます」.",
      "SALAH: 「ふべんな」 adalah bentuk atributif untuk menerangkan kata benda, bukan bentuk sebelum 「と」.",
      "SALAH: 「ふべん」 tanpa 「だ」 tidak gramatikal untuk kata sifat-な di posisi ini.",
      "SALAH: 「ふべんです」 berbentuk sopan, bukan bentuk biasa yang dituntut pola ini."
    ]
  },
  "b21-18": {
    qa: "Kata benda positif non-lampau memakai 「だ」 sebelum 「と おもいます」: 「てんさいだと おもいます」.",
    oe: [
      "SALAH: 「てんさい」 tanpa 「だ」 tidak bisa langsung diikuti 「と おもいます」.",
      "BENAR: 「てんさいだ」 menambahkan 「だ」 yang wajib untuk kata benda sebelum 「と おもいます」.",
      "SALAH: 「てんさいな」 salah karena 「な」 dipakai kata sifat-な, bukan kata benda.",
      "SALAH: 「てんさいです」 berbentuk sopan, bukan bentuk biasa."
    ]
  },
  "b21-19": {
    qa: "Pendapat negatif memakai bentuk -ない di dalam klausa, bukan menegatifkan 「おもいます」.",
    oe: [
      "SALAH: 「くると おもいません」 menegatifkan 「おもいます」 sehingga bukan lagi 'saya rasa tidak datang'.",
      "SALAH: 「こないだ」 salah karena bentuk -ない tidak pernah diikuti 「だ」.",
      "BENAR: 「こない」 adalah bentuk -nai dari 「きます」 (Kelompok III), lalu diikuti 「と おもいます」.",
      "SALAH: 「きない」 salah karena 「きます」 berubah menjadi 「こない」, bukan 「きない」."
    ]
  },
  "b21-20": {
    qa: "Negatif kata sifat-な sebelum 「と おもいます」 memakai 「～じゃない」 tanpa 「だ」.",
    oe: [
      "SALAH: 「ふべんじゃないだ」 kelebihan 「だ」 karena 「じゃない」 sudah menjadi penutup negatif.",
      "SALAH: 「ふべんくない」 salah karena kata sifat-な tidak memakai bentuk 「～くない」.",
      "SALAH: 「ふべんなかった」 adalah bentuk lampau, padahal pertanyaannya non-lampau.",
      "BENAR: 「ふべんじゃない」 adalah negatif non-lampau kata sifat-な yang tepat sebelum 「と おもいます」."
    ]
  },
  "b21-21": {
    qa: "「そんなに」 hanya berpasangan dengan bentuk negatif, jadi 「むずかしくない」.",
    oe: [
      "BENAR: 「むずかしくない」 adalah bentuk negatif kata sifat-い yang dituntut 「そんなに」.",
      "SALAH: 「むずかしい」 positif, sehingga bertentangan dengan 「そんなに」.",
      "SALAH: 「むずかしいじゃない」 bukan bentuk negatif kata sifat-い; yang benar 「むずかしくない」.",
      "SALAH: 「むずかしくなかっただ」 salah ganda: bentuk lampau ditambah 「だ」."
    ]
  },
  "b21-22": {
    qa: "Untuk tidak sependapat dipakai 「わたしは そう おもいません」 tanpa partikel 「と」.",
    oe: [
      "SALAH: 「そう おもいます」 justru menyatakan setuju dengan pendapat lawan bicara.",
      "BENAR: 「そう おもいません」 adalah ungkapan baku untuk menyatakan tidak berpendapat demikian.",
      "SALAH: 「そう いいました」 melaporkan ucapan, bukan menyatakan pendapat sendiri.",
      "SALAH: 「ちがうと おもいません」 bukan ungkapan baku untuk menolak pendapat secara langsung."
    ]
  },
  "b21-23": {
    qa: "Karena menilai pidato kemarin, kata sifat-い 「いい」 berubah lampau menjadi 「よかった」 tanpa 「だ」.",
    oe: [
      "SALAH: 「いいだ」 salah karena kata sifat-い tidak memakai 「だ」 dan bentuknya bukan lampau.",
      "SALAH: 「いかった」 salah karena bentuk lampau dari 「いい」 adalah 「よかった」.",
      "BENAR: 「よかった」 adalah bentuk lampau biasa 「いい」, langsung diikuti 「と おもいます」.",
      "SALAH: 「よかっただ」 kelebihan 「だ」 karena bentuk lampau kata sifat-い tidak memakai 「だ」."
    ]
  },
  "b21-24": {
    qa: "Bentuk biasa lampau kata benda dari 「うそでした」 adalah 「うそだった」.",
    oe: [
      "SALAH: 「うそだ」 adalah bentuk non-lampau, padahal konteksnya lampau.",
      "SALAH: 「うそだっただ」 kelebihan 「だ」 karena 「だった」 sudah menjadi penutup lampau.",
      "SALAH: 「うそで」 bukan bentuk penutup klausa dan tidak menyatakan lampau.",
      "BENAR: 「うそだった」 adalah bentuk biasa lampau kata benda, tepat sebelum 「と おもいます」."
    ]
  },
  "b21-25": {
    qa: "Untuk menanyakan pendapat tentang suatu topik dipakai 「～に ついて どう おもいますか」.",
    oe: [
      "BENAR: 「について」 berarti 'tentang/mengenai' dan membentuk pola 「～に ついて どう おもいますか」.",
      "SALAH: 「によって」 berarti 'bergantung pada/oleh', bukan penanda topik.",
      "SALAH: 「とって」 (dari 「にとって」) berarti 'bagi', bukan 'mengenai'.",
      "SALAH: 「をして」 bukan pola yang sah untuk menandai topik."
    ]
  },
  "b21-26": {
    qa: "Kata tanya untuk menanyakan pendapat adalah 「どう」.",
    oe: [
      "SALAH: 「なに」 menanyakan benda, bukan pendapat.",
      "BENAR: 「どう」 berarti 'bagaimana' dan dipakai untuk menanyakan pendapat: 「どう おもいますか」.",
      "SALAH: 「どれ」 menanyakan satu pilihan di antara beberapa benda.",
      "SALAH: 「どんな」 menanyakan sifat dan harus langsung diikuti kata benda."
    ]
  },
  "b21-27": {
    qa: "Bentuk biasa dari 「あります」 adalah 「ある」, lalu diikuti 「と おもいます」.",
    oe: [
      "SALAH: 「あります」 adalah bentuk sopan, bukan bentuk biasa.",
      "SALAH: 「あるだ」 salah karena kata kerja tidak memakai 「だ」.",
      "BENAR: 「ある」 adalah bentuk kamus dari 「あります」, tepat sebelum 「と おもいます」.",
      "SALAH: 「あっている」 bukan bentuk biasa dari 「あります」 dan maknanya berbeda."
    ]
  },
  "b21-28": {
    qa: "「あまり ～ない」 berarti 'tidak begitu', dan 「と おもいます」 menandai pendapat pembicara.",
    oe: [
      "SALAH: 'sangat menarik' akan dinyatakan dengan 「とても おもしろい」, bukan 「あまり おもしろくない」.",
      "SALAH: tidak ada unsur 'tidak ingat' dalam kalimat ini.",
      "SALAH: 「ともだち」 (teman) tidak disebut; kalimat ini pendapat pembicara sendiri.",
      "BENAR: 「あまり おもしろくない」 + 「と おもいます」 tepat berarti 'menurut saya tidak begitu menarik'."
    ]
  },
  "b21-29": {
    qa: "Partikel kutipan untuk ucapan langsung maupun tidak langsung adalah 「と」.",
    oe: [
      "BENAR: 「と」 adalah partikel kutipan yang mengantar isi ucapan sebelum 「いいました」.",
      "SALAH: 「を」 menandai objek, bukan isi kutipan.",
      "SALAH: 「が」 menandai subjek, bukan kutipan.",
      "SALAH: 「に」 menandai arah/waktu/tujuan, bukan isi kutipan."
    ]
  },
  "b21-30": {
    qa: "Kutipan tidak langsung memakai Bentuk Biasa tanpa mengubah waktu: 「いきます」 → 「いく」.",
    oe: [
      "SALAH: 「いくます」 adalah bentuk salah, campuran bentuk kamus dan 「ます」.",
      "BENAR: 「いく」 adalah bentuk kamus dari 「いきます」, tepat untuk kutipan tidak langsung.",
      "SALAH: 「いった」 adalah lampau, padahal isi kutipannya 「あした」 (besok).",
      "SALAH: 「いって」 adalah bentuk て dan tidak bisa menutup klausa kutipan."
    ]
  },
  "b21-31": {
    qa: "Kata benda positif non-lampau wajib memakai 「だ」 sebelum 「と いいました」.",
    oe: [
      "SALAH: 「やすみ」 tanpa 「だ」 tidak bisa langsung diikuti 「と いいました」.",
      "SALAH: 「やすみな」 salah karena 「な」 untuk kata sifat-な, bukan kata benda.",
      "BENAR: 「やすみだ」 menambahkan 「だ」 yang wajib untuk kata benda sebelum 「と いいました」.",
      "SALAH: 「やすみだった」 adalah lampau, padahal isi kutipannya 「あした」."
    ]
  },
  "b21-32": {
    qa: "Bentuk biasa negatif non-lampau dari 「しません」 adalah 「しない」.",
    oe: [
      "SALAH: 「するない」 tidak gramatikal; bentuk negatif 「します」 adalah 「しない」.",
      "SALAH: 「しなかった」 adalah lampau, padahal isi kutipannya 「きょう」.",
      "SALAH: 「しないで」 adalah bentuk ない-で untuk 'tanpa melakukan', bukan penutup klausa.",
      "BENAR: 「しない」 adalah bentuk biasa negatif non-lampau yang tepat sebelum 「と いいました」."
    ]
  },
  "b21-33": {
    qa: "Bentuk biasa dari 「いそがしかったです」 adalah 「いそがしかった」 tanpa 「だ」.",
    oe: [
      "BENAR: 「いそがしかった」 adalah bentuk biasa lampau kata sifat-い, tepat sebelum 「と いいました」.",
      "SALAH: 「いそがしい」 adalah non-lampau, padahal isi kutipannya 「きのう」.",
      "SALAH: 「いそがしかっただ」 kelebihan 「だ」 karena bentuk lampau kata sifat-い tidak memakai 「だ」.",
      "SALAH: 「いそがしいだった」 salah bentuk; kata sifat-い tidak memakai 「だった」."
    ]
  },
  "b21-34": {
    qa: "「と いいました」 mengutip ucapan orang lain, dan 「らいねん」 tetap menunjuk tahun depan.",
    oe: [
      "SALAH: 'tahun lalu' tidak ada dalam kalimat; 「らいねん」 berarti tahun depan.",
      "BENAR: 「と いいました」 berarti 'berkata bahwa', dan isi ucapannya tentang belajar ke Amerika tahun depan.",
      "SALAH: 'Saya rasa' akan memakai 「と おもいます」, bukan 「と いいました」.",
      "SALAH: tidak ada makna 'batal' dalam kalimat ini."
    ]
  },
  "b21-35": {
    qa: "Kutipan langsung mempertahankan bentuk asli di dalam 「…」 lalu diikuti partikel 「と」.",
    oe: [
      "BUKAN KUNCI: isi kutipan diubah ke bentuk biasa dan ditambah 「だ」, padahal kutipan langsung harus persis.",
      "BUKAN KUNCI: partikel 「を」 salah karena kutipan memakai 「と」.",
      "KUNCI: bentuk sopan di dalam 「…」 dipertahankan persis, lalu diikuti 「と いいました」.",
      "BUKAN KUNCI: partikel 「に」 bukan partikel kutipan."
    ]
  },
  "b21-36": {
    qa: "「出[で]ない」 adalah bentuk negatif dari 「出[で]ます」, dan 「と いいました」 berarti 'berkata bahwa'.",
    oe: [
      "SALAH: bertentangan dengan 「出[で]ない」 yang negatif, jadi seharusnya tidak menghadiri.",
      "SALAH: 'Saya rasa' akan memakai 「と おもいます」, bukan 「と いいました」.",
      "SALAH: tidak ada makna 'batal mengatakan sesuatu' dalam kalimat ini.",
      "BENAR: 「出[で]ない」 (negatif dari 「出[で]ます」) + 「と いいました」 berarti berkata tidak akan hadir."
    ]
  },
  "b21-37": {
    qa: "Sebelum 「でしょう？」, 「だ」 pada kata sifat-な dan kata benda non-lampau dihapus: 「べんり でしょう？」.",
    oe: [
      "BENAR: 「べんり」 tanpa 「だ」 adalah bentuk yang tepat sebelum 「でしょう？」.",
      "SALAH: 「べんりだ」 kelebihan 「だ」 karena 「だ」 harus dihapus sebelum 「でしょう？」.",
      "SALAH: 「べんりな」 adalah bentuk atributif dan tidak dipakai sebelum 「でしょう」.",
      "SALAH: 「べんりです」 berbentuk sopan dan tidak dipakai sebelum 「でしょう」."
    ]
  },
  "b21-38": {
    qa: "Kata benda non-lampau langsung diikuti 「でしょう？」 tanpa 「だ」.",
    oe: [
      "SALAH: 「だでしょう」 kelebihan 「だ」 karena kata benda non-lampau tidak memakainya di sini.",
      "BENAR: 「でしょう」 langsung mengikuti 「テスト」 tanpa 「だ」.",
      "SALAH: 「なでしょう」 salah karena 「な」 bukan untuk kata benda.",
      "SALAH: 「のでしょう」 menambahkan 「の」 yang tidak diperlukan."
    ]
  },
  "b21-39": {
    qa: "Karena membicarakan 「あした」 (besok), kata kerja memakai Bentuk Kamus sebelum 「でしょう？」: 「いく でしょう？」.",
    oe: [
      "SALAH: 「いきます」 berbentuk sopan, bukan bentuk biasa sebelum 「でしょう」.",
      "SALAH: 「いった」 adalah lampau, padahal acaranya besok.",
      "BENAR: 「いく」 adalah bentuk kamus yang tepat untuk acara besok sebelum 「でしょう？」.",
      "SALAH: 「いくな」 bukan bentuk yang sah sebelum 「でしょう」."
    ]
  },
  "b21-40": {
    qa: "Lampau positif kata benda/kata sifat-な sebelum 「でしょう？」 memakai 「だった」: 「たいへんだった でしょう？」.",
    oe: [
      "SALAH: 「たいへんだ」 adalah non-lampau, padahal jawabannya 「たいへんでした」.",
      "SALAH: 「たいへん」 tanpa 「だった」 tidak menyatakan lampau.",
      "SALAH: 「たいへんです」 berbentuk sopan dan bukan bentuk biasa lampau.",
      "BENAR: 「たいへんだった」 adalah bentuk biasa lampau yang tepat sebelum 「でしょう？」."
    ]
  },
  "b21-41": {
    qa: "Bentuk biasa negatif non-lampau dari 「ほしい」 adalah 「ほしくない」.",
    oe: [
      "BENAR: 「ほしくない」 adalah bentuk negatif kata sifat-い yang tepat sebelum 「でしょう？」.",
      "SALAH: 「ほしいだ」 salah karena kata sifat-い tidak memakai 「だ」.",
      "SALAH: 「ほしくなかった」 adalah lampau, padahal konteksnya non-lampau.",
      "SALAH: 「ほしいじゃない」 bukan bentuk negatif kata sifat-い; yang benar 「ほしくない」."
    ]
  },
  "b21-42": {
    qa: "「でしょう？」 dengan intonasi naik meminta persetujuan, setara dengan '...kan?'.",
    oe: [
      "SALAH: tidak ada makna 'aneh' dalam kalimat ini.",
      "BENAR: 「おいしいでしょう？」 dengan intonasi naik berarti 'enak, kan?' untuk meminta persetujuan.",
      "SALAH: kalimat ini bukan perintah untuk membuat kue.",
      "SALAH: bukan kutipan 'katanya', karena tidak memakai 「と いいました」."
    ]
  },
  "b21-43": {
    qa: "Kata sifat-な 「きれい」 wajib memakai 「だ」 sebelum 「と おもいます」, tetapi 「だ」 dihapus sebelum 「でしょう？」.",
    oe: [
      "BUKAN KUNCI: 「きれい と おもいます」 kurang 「だ」, dan 「きれいだ でしょう？」 kelebihan 「だ」.",
      "BUKAN KUNCI: pasangan ini tidak keduanya benar; yang pertama kurang 「だ」 meskipun yang kedua tepat.",
      "KUNCI: 「きれいだ と おもいます」 benar, dan 「きれい でしょう？」 juga benar karena 「だ」 dihapus.",
      "BUKAN KUNCI: 「きれいな」 adalah bentuk atributif, tidak dipakai sebelum 「と おもいます」 maupun 「でしょう？」."
    ]
  },
  "b21-44": {
    qa: "Tempat berlangsungnya acara memakai partikel 「で」 dengan 「あります」.",
    oe: [
      "SALAH: 「に」 dipakai untuk keberadaan benda, bukan untuk acara.",
      "SALAH: 「を」 menandai objek, bukan tempat acara.",
      "SALAH: 「へ」 menandai arah perpindahan.",
      "BENAR: 「で」 menandai tempat berlangsungnya acara seperti 「てんじんまつり」."
    ]
  },
  "b21-45": {
    qa: "Acara seperti 「おまつり」 dan 「しあい」 memakai 「で」, sedangkan keberadaan benda memakai 「に」.",
    oe: [
      "KUNCI: 「おまつり」 adalah acara sehingga tepat memakai 「で ありました」.",
      "BUKAN KUNCI: acara tidak memakai 「に」; 「に」 untuk keberadaan benda.",
      "BUKAN KUNCI: 「つくえ」 adalah benda mati, seharusnya 「へやに つくえが あります」.",
      "BUKAN KUNCI: 「しあい」 adalah acara, seharusnya 「こうえんで しあいが あります」."
    ]
  },
  "b21-46": {
    qa: "Ungkapan 'harus segera pulang' dalam percakapan memakai 「V-ないと……」, di sini 「かえらないと……」.",
    oe: [
      "SALAH: 「かえりましょうと」 bukan pola yang menyatakan keharusan.",
      "BENAR: 「かえらないと……」 (dari 「かえらないと いけません」) menyatakan 'saya harus pulang'.",
      "SALAH: 「かえったと」 adalah kutipan tentang kejadian lampau.",
      "SALAH: 「かえると」 berarti 'kalau/karena pulang', bukan keharusan."
    ]
  },
  "b21-47": {
    qa: "Ajakan santai 'minum teh atau yang lain' memakai partikel 「でも」: 「おちゃでも のみませんか」.",
    oe: [
      "SALAH: 「だけ」 berarti 'hanya', sehingga ajakan terasa membatasi.",
      "SALAH: 「しか」 harus berpasangan dengan bentuk negatif dan berarti 'hanya'.",
      "BENAR: 「でも」 memberi contoh ringan sehingga ajakan tidak memaksa.",
      "SALAH: 「から」 menyatakan sebab atau titik awal."
    ]
  },
  "b21-48": {
    qa: "Kata sifat-い seperti 「さむい」 tidak boleh memakai 「だ」 sebelum 「と おもいます」.",
    oe: [
      "BUKAN KUNCI: 「ふる」 adalah bentuk kamus kata kerja dan tepat sebelum 「と おもいます」.",
      "BUKAN KUNCI: 「しんせつ」 adalah kata sifat-な sehingga 「だ」 justru wajib.",
      "BUKAN KUNCI: 「たつ」 adalah bentuk kamus dari 「たちます」, tepat sebelum 「でしょう」.",
      "KUNCI: 「さむいだ」 salah; kata sifat-い harus langsung menjadi 「さむいと おもいます」."
    ]
  },
  "b21-49": {
    qa: "Negatif dari 「むだ」 (kata sifat-な/kata benda) adalah 「むだじゃない」, lalu diikuti 「と おもいます」.",
    oe: [
      "BENAR: 「むだじゃない」 adalah negatif yang benar, lalu diikuti 「と おもいます」.",
      "SALAH: 「むだだ と おもいません」 menegatifkan 「おもいます」 dan bentuknya tidak sesuai maksud.",
      "SALAH: 「むだくない」 salah karena kata sifat-な tidak memakai bentuk 「～くない」.",
      "SALAH: 「むだじゃないだ」 kelebihan 「だ」 karena 「じゃない」 sudah negatif."
    ]
  },
  "b21-50": {
    qa: "Konser adalah acara sehingga memakai 「で」, dan 「あした」 menuntut bentuk non-lampau 「ある でしょう？」.",
    oe: [
      "SALAH: 「に」 salah untuk acara, dan 「あった」 adalah lampau padahal acaranya besok.",
      "BENAR: 「で」 menandai tempat acara dan 「ある でしょう？」 sesuai waktu 「あした」.",
      "SALAH: 「に」 salah untuk acara meskipun bentuk 「ある でしょう？」 sudah benar.",
      "SALAH: 「あるだでしょう」 kelebihan 「だ」 sebelum 「でしょう」."
    ]
  },
  "b21-51": {
    qa: "Kata kerja sebelum 「と おもいます」 memakai Bentuk Kamus: 「かちます」 → 「かつ」.",
    oe: [
      "BENAR: 「かつ」 adalah bentuk kamus dari 「かちます」, tepat sebelum 「と おもいます」.",
      "SALAH: 「かち」 adalah batang bentuk 「ます」, bukan bentuk kamus.",
      "SALAH: 「かちます」 berbentuk sopan, bukan bentuk biasa.",
      "SALAH: 「かつだ」 kelebihan 「だ」 karena kata kerja tidak memakainya."
    ]
  },
  "b21-52": {
    qa: "「たります」 termasuk kata kerja Kelompok II, sehingga bentuk kamusnya 「たりる」.",
    oe: [
      "SALAH: 「たる」 salah karena menganggap 「たります」 sebagai Kelompok I.",
      "SALAH: 「たります」 berbentuk sopan, bukan bentuk kamus.",
      "BENAR: 「たりる」 adalah bentuk kamus yang benar karena 「たります」 termasuk Kelompok II.",
      "SALAH: 「たりるだ」 kelebihan 「だ」 karena kata kerja tidak memakainya."
    ]
  },
  "b21-53": {
    qa: "「うごきます」 adalah Kelompok I: 「き」 → 「か」 + 「ない」, menjadi 「うごかない」.",
    oe: [
      "SALAH: 「うごきない」 salah karena 「き」 tidak diubah menjadi 「か」.",
      "BENAR: 「うごかない」 adalah bentuk negatif Kelompok I yang tepat sebelum 「と おもいます」.",
      "SALAH: 「うごくじゃない」 bukan bentuk negatif kata kerja.",
      "SALAH: 「うごきません」 berbentuk sopan, bukan bentuk biasa."
    ]
  },
  "b21-54": {
    qa: "Kata sifat-な positif non-lampau wajib memakai 「だ」 sebelum 「と おもいます」: 「たいせつだ」.",
    oe: [
      "SALAH: 「たいせつ」 tanpa 「だ」 tidak gramatikal sebelum 「と おもいます」.",
      "SALAH: 「たいせつな」 adalah bentuk atributif, bukan bentuk sebelum 「と」.",
      "SALAH: 「たいせつです」 berbentuk sopan, bukan bentuk biasa.",
      "BENAR: 「たいせつだ」 memakai 「だ」 yang wajib untuk kata sifat-な sebelum 「と おもいます」."
    ]
  },
  "b21-55": {
    qa: "Kata benda/kata sifat-な 「ほんとう」 positif non-lampau memakai 「だ」 sebelum 「と おもいます」.",
    oe: [
      "BENAR: 「ほんとうだ」 memakai 「だ」 yang wajib sebelum 「と おもいます」.",
      "SALAH: 「ほんとう」 tanpa 「だ」 tidak bisa langsung diikuti 「と おもいます」.",
      "SALAH: 「ほんとうな」 adalah bentuk atributif, bukan sebelum 「と」.",
      "SALAH: 「ほんとうです」 berbentuk sopan, bukan bentuk biasa."
    ]
  },
  "b21-56": {
    qa: "Kata sifat-い lampau dalam bentuk biasa menjadi 「たのしかった」 tanpa 「だ」.",
    oe: [
      "SALAH: 「たのしいだ」 salah ganda: bukan lampau dan memakai 「だ」.",
      "SALAH: 「たのしかっただ」 kelebihan 「だ」 karena bentuk lampau kata sifat-い tidak memakainya.",
      "BENAR: 「たのしかった」 adalah bentuk biasa lampau yang tepat sebelum 「と おもいます」.",
      "SALAH: 「たのしいだった」 bukan bentuk lampau kata sifat-い yang sah."
    ]
  },
  "b21-57": {
    qa: "Bentuk biasa lampau negatif kata benda adalah 「うそじゃなかった」.",
    oe: [
      "SALAH: 「うそじゃないだ」 kelebihan 「だ」 dan bentuknya non-lampau.",
      "BENAR: 「うそじゃなかった」 adalah bentuk biasa lampau negatif yang tepat sebelum 「と おもいます」.",
      "SALAH: 「うそくなかった」 salah karena kata benda tidak memakai bentuk 「～く」.",
      "SALAH: 「うそなかった」 tidak gramatikal karena kurang 「じゃ」."
    ]
  },
  "b21-58": {
    qa: "「そんなに」 menuntut bentuk negatif, dan kata sifat-い 「たかい」 → 「たかくない」.",
    oe: [
      "SALAH: 「たかいです」 positif dan berbentuk sopan.",
      "SALAH: 「たかい」 positif, sehingga bertentangan dengan 「そんなに」.",
      "SALAH: 「たかいじゃない」 bukan bentuk negatif kata sifat-い.",
      "BENAR: 「たかくない」 adalah bentuk negatif kata sifat-い yang dituntut 「そんなに」."
    ]
  },
  "b21-59": {
    qa: "Untuk menyetujui pendapat dipakai 「わたしも そう おもいます」 tanpa partikel 「と」.",
    oe: [
      "BENAR: 「わたしも そう おもいます」 adalah ungkapan baku untuk menyetujui pendapat.",
      "SALAH: 「わたしも そう いいました」 melaporkan ucapan, bukan menyatakan persetujuan.",
      "SALAH: 「わたしは そう おもいません」 justru menolak pendapat.",
      "SALAH: 「わたしも そうだ と おもいます」 menambahkan 「と」 dan 「だ」 sehingga tidak lazim untuk persetujuan langsung."
    ]
  },
  "b21-60": {
    qa: "Untuk memilih di antara dua pihak dipakai 「どちらが」.",
    oe: [
      "SALAH: 「どれが」 dipakai untuk tiga pilihan atau lebih.",
      "SALAH: 「だれが」 menanyakan orang, bukan pilihan tim.",
      "BENAR: 「どちらが」 menanyakan 'yang mana' di antara dua pihak.",
      "SALAH: 「どこが」 menanyakan tempat."
    ]
  },
  "b21-61": {
    qa: "Kata sifat-な seperti 「すてき」 wajib memakai 「だ」 sebelum 「と おもいます」.",
    oe: [
      "BUKAN KUNCI: 「しゅしょう」 adalah kata benda sehingga 「だ」 tepat sebelum 「と おもいます」.",
      "KUNCI: 「すてき」 adalah kata sifat-な, seharusnya 「すてきだと おもいます」.",
      "BUKAN KUNCI: 「ふらない」 adalah bentuk negatif biasa yang tepat sebelum 「と おもいます」.",
      "BUKAN KUNCI: 「くる」 adalah bentuk kamus yang tepat sebelum 「と おもいます」."
    ]
  },
  "b21-62": {
    qa: "「たちます」 adalah Kelompok I: 「ち」 → 「つ」, menjadi 「たつ」 lalu diikuti 「と おもいます」 tanpa 「だ」.",
    oe: [
      "SALAH: 「たちます」 berbentuk sopan, bukan bentuk biasa.",
      "SALAH: 「たつだ」 kelebihan 「だ」 karena kata kerja tidak memakainya.",
      "SALAH: 「たてる」 adalah bentuk potensial ('bisa'), bukan bentuk kamus 「たつ」.",
      "BENAR: 「たつ」 adalah bentuk kamus yang tepat sebelum 「と おもいます」."
    ]
  },
  "b21-63": {
    qa: "Pendapat negatif memakai 「やめない」 di dalam klausa, bukan menegatifkan 「おもいます」.",
    oe: [
      "SALAH: 「やめると おもいます」 berarti 'saya rasa akan berhenti' (positif).",
      "SALAH: 「やめないと おもいません」 menegatifkan ganda sehingga maksudnya kacau.",
      "BENAR: 「やめない」 + 「と おもいます」 berarti 'saya rasa tidak akan berhenti'.",
      "SALAH: 「やめるだ と おもいます」 kelebihan 「だ」 pada kata kerja."
    ]
  },
  "b21-64": {
    qa: "Kata sifat-な positif non-lampau pada kutipan tidak langsung wajib memakai 「だ」: 「べんりだ」.",
    oe: [
      "BENAR: 「べんりだ」 memakai 「だ」 yang wajib sebelum 「と いいました」.",
      "SALAH: 「べんり」 tanpa 「だ」 tidak gramatikal untuk kata sifat-な di sini.",
      "SALAH: 「べんりな」 adalah bentuk atributif, bukan sebelum 「と」.",
      "SALAH: 「べんりです」 berbentuk sopan; kutipan tidak langsung memakai bentuk biasa."
    ]
  },
  "b21-65": {
    qa: "Bentuk biasa dari 「すごかったです」 adalah 「すごかった」 tanpa 「だ」.",
    oe: [
      "SALAH: 「すごい」 adalah non-lampau, padahal isi kutipannya 「きのう」.",
      "BENAR: 「すごかった」 adalah bentuk biasa lampau kata sifat-い, tepat sebelum 「と いいました」.",
      "SALAH: 「すごかっただ」 kelebihan 「だ」 karena bentuk lampau kata sifat-い tidak memakainya.",
      "SALAH: 「すごいだった」 salah bentuk; kata sifat-い tidak memakai 「だった」."
    ]
  },
  "b21-66": {
    qa: "Bentuk biasa negatif non-lampau dari 「テストじゃ ありません」 adalah 「テストじゃない」.",
    oe: [
      "SALAH: 「テストだ」 adalah positif, bertentangan dengan kutipan negatif.",
      "SALAH: 「テストじゃなかった」 adalah lampau, padahal isi kutipannya 「きょう」.",
      "SALAH: 「テストじゃないだ」 kelebihan 「だ」 karena 「じゃない」 sudah negatif.",
      "BENAR: 「テストじゃない」 adalah bentuk biasa negatif yang tepat sebelum 「と いいました」."
    ]
  },
  "b21-67": {
    qa: "「あいます」 adalah Kelompok I: 「い」 → 「った」, sehingga bentuk lampaunya 「あった」.",
    oe: [
      "SALAH: 「あう」 adalah non-lampau, padahal isi kutipannya 「せんしゅう」.",
      "SALAH: 「あいました」 berbentuk sopan, bukan bentuk biasa.",
      "BENAR: 「あった」 adalah bentuk biasa lampau yang tepat sebelum 「と いいました」.",
      "SALAH: 「あいた」 bukan bentuk lampau dari 「あう」."
    ]
  },
  "b21-68": {
    qa: "「みます」 → 「みない」 → lampau negatif 「みなかった」.",
    oe: [
      "BENAR: 「みなかった」 adalah bentuk biasa lampau negatif yang tepat sebelum 「と いいました」.",
      "SALAH: 「みない」 adalah non-lampau, padahal isi kutipannya 「きのう」.",
      "SALAH: 「みません」 berbentuk sopan, bukan bentuk biasa.",
      "SALAH: 「みなかっただ」 kelebihan 「だ」 karena bentuk lampau negatif tidak memakainya."
    ]
  },
  "b21-69": {
    qa: "Kata tanya yang menjadi subjek memakai partikel 「が」: 「だれが ～と いいましたか」.",
    oe: [
      "SALAH: 「だれを」 menandai objek, bukan pelaku.",
      "BENAR: 「だれが」 menandai pelaku yang melakukan 「いいました」.",
      "SALAH: 「だれに」 menandai orang yang menjadi tujuan.",
      "SALAH: 「だれの」 menandai pemilik."
    ]
  },
  "b21-70": {
    qa: "Isi kutipan diubah ke bentuk biasa: 「ふります」 → 「ふる」.",
    oe: [
      "SALAH: 「ふります」 berbentuk sopan, bukan bentuk biasa.",
      "SALAH: 「ふった」 adalah lampau, padahal isi kutipannya 「あした」.",
      "SALAH: 「ふるだ」 kelebihan 「だ」 karena kata kerja tidak memakainya.",
      "BENAR: 「ふる」 adalah bentuk kamus yang tepat sebelum 「と いいました」."
    ]
  },
  "b21-71": {
    qa: "Pada kutipan tidak langsung, kata sifat-な seperti 「ひま」 wajib memakai 「だ」: 「ひまだと いいました」.",
    oe: [
      "BUKAN KUNCI: kutipan langsung dengan 「…」 boleh mempertahankan bentuk sopan 「いきます」.",
      "BUKAN KUNCI: 「いく」 adalah bentuk biasa yang tepat untuk kutipan tidak langsung.",
      "KUNCI: 「ひま」 tanpa 「だ」 salah; seharusnya 「ひまだと いいました」.",
      "BUKAN KUNCI: 「やすみ」 adalah kata benda sehingga 「だ」 tepat sebelum 「と いいました」."
    ]
  },
  "b21-72": {
    qa: "「かえらない」 adalah bentuk negatif dan 「と いいました」 berarti 'berkata bahwa', bukan pendapat pembicara.",
    oe: [
      "BENAR: 「かえらない」 + 「と いいました」 berarti Sdr. Yamada berkata tidak akan pulang.",
      "SALAH: 'menurut saya' akan memakai 「と おもいます」.",
      "SALAH: kalimat ini bukan pertanyaan izin.",
      "SALAH: 「らいげつ」 berarti bulan depan, bukan bulan lalu."
    ]
  },
  "b21-73": {
    qa: "Karena mengonfirmasi kejadian kemarin, kata kerja memakai bentuk biasa lampau tanpa 「だ」: 「みた でしょう？」.",
    oe: [
      "SALAH: 「みる」 adalah non-lampau, padahal kejadiannya 「きのう」.",
      "BENAR: 「みた」 adalah bentuk biasa lampau yang tepat sebelum 「でしょう？」.",
      "SALAH: 「みます」 berbentuk sopan, bukan bentuk biasa.",
      "SALAH: 「みただ」 kelebihan 「だ」 karena bentuk lampau kata kerja tidak memakainya."
    ]
  },
  "b21-74": {
    qa: "Sebelum 「でしょう？」, 「だ」 pada kata sifat-な non-lampau dihapus: 「たいせつ でしょう？」.",
    oe: [
      "SALAH: 「たいせつだ」 kelebihan 「だ」 karena harus dihapus sebelum 「でしょう？」.",
      "SALAH: 「たいせつな」 adalah bentuk atributif dan tidak dipakai sebelum 「でしょう」.",
      "SALAH: 「たいせつです」 berbentuk sopan dan tidak dipakai sebelum 「でしょう」.",
      "BENAR: 「たいせつ」 tanpa 「だ」 adalah bentuk yang tepat sebelum 「でしょう？」."
    ]
  },
  "b21-75": {
    qa: "Kata benda non-lampau langsung disambung 「でしょう？」 tanpa 「だ」 maupun 「の」.",
    oe: [
      "SALAH: 「だでしょう」 kelebihan 「だ」.",
      "SALAH: 「のでしょう」 menambahkan 「の」 yang tidak diperlukan.",
      "BENAR: 「でしょう」 langsung mengikuti 「たんじょうび」 tanpa 「だ」.",
      "SALAH: 「なでしょう」 salah karena 「な」 bukan untuk kata benda."
    ]
  },
  "b21-76": {
    qa: "Bentuk biasa lampau negatif kata benda adalah 「じゃなかった」, lalu diikuti 「でしょう？」.",
    oe: [
      "BENAR: 「じゃなかった」 adalah bentuk biasa lampau negatif yang tepat sebelum 「でしょう？」.",
      "SALAH: 「じゃないだ」 kelebihan 「だ」 dan bentuknya non-lampau.",
      "SALAH: 「だったの」 adalah positif dan menambahkan 「の」.",
      "SALAH: 「じゃありません」 berbentuk sopan, bukan bentuk biasa."
    ]
  },
  "b21-77": {
    qa: "Kata sifat-い langsung diikuti 「でしょう？」 tanpa 「です」 atau 「だ」: 「おもしろい でしょう？」.",
    oe: [
      "SALAH: 「おもしろいだ」 kelebihan 「だ」 karena kata sifat-い tidak memakainya.",
      "BENAR: 「おもしろい」 adalah bentuk biasa kata sifat-い yang tepat sebelum 「でしょう？」.",
      "SALAH: 「おもしろいな」 bukan bentuk yang sah untuk kata sifat-い.",
      "SALAH: 「おもしろいです」 berbentuk sopan dan tidak dipakai sebelum 「でしょう」."
    ]
  },
  "b21-78": {
    qa: "Lampau kata sifat-い dalam bentuk biasa adalah 「たのしかった」, langsung diikuti 「でしょう？」.",
    oe: [
      "SALAH: 「たのしい」 adalah non-lampau, padahal kejadiannya 「せんしゅう」.",
      "SALAH: 「たのしいだった」 salah bentuk; kata sifat-い tidak memakai 「だった」.",
      "SALAH: 「たのしかっただ」 kelebihan 「だ」 karena bentuk lampau kata sifat-い tidak memakainya.",
      "BENAR: 「たのしかった」 adalah bentuk biasa lampau yang tepat sebelum 「でしょう？」."
    ]
  },
  "b21-79": {
    qa: "Sebelum 「でしょう？」, 「だ」 pada kata benda/kata sifat-な non-lampau wajib dihapus.",
    oe: [
      "BUKAN KUNCI: 「にぎやか」 adalah kata sifat-な tanpa 「だ」, tepat sebelum 「でしょう？」.",
      "BUKAN KUNCI: 「かんたんだった」 adalah lampau, dan 「だった」 memang dipertahankan.",
      "KUNCI: 「あめだ でしょう？」 salah; seharusnya 「あめ でしょう？」 tanpa 「だ」.",
      "BUKAN KUNCI: 「あまくない」 adalah bentuk negatif kata sifat-い yang tepat sebelum 「でしょう？」."
    ]
  },
  "b21-80": {
    qa: "Konfirmasi dengan kata sifat-い memakai bentuk biasa + 「でしょう？」: 「おもしろい でしょう？」.",
    oe: [
      "BENAR: 「おもしろい でしょう？」 memakai bentuk biasa kata sifat-い tanpa 「だ」.",
      "SALAH: 「おもしろいだ でしょう？」 kelebihan 「だ」.",
      "SALAH: 「ですか」 adalah pertanyaan biasa, bukan konfirmasi '...kan?'.",
      "SALAH: 「と おもいます」 menyatakan pendapat, bukan meminta persetujuan."
    ]
  },
  "b21-81": {
    qa: "Kata sifat-な 「たいへん」 kehilangan 「だ」 di depan 「でしょう？」: 「たいへん でしょう？」.",
    oe: [
      "SALAH: 「たいへんだ でしょう？」 kelebihan 「だ」.",
      "BENAR: 「たいへん でしょう？」 membuang 「だ」 sesuai aturan kata sifat-な sebelum 「でしょう？」.",
      "SALAH: 「たいへんな でしょう？」 memakai bentuk atributif yang salah di sini.",
      "SALAH: 「たいへんで でしょう？」 memakai bentuk て yang tidak tepat."
    ]
  },
  "b21-82": {
    qa: "Pertanyaan konfirmasi 「さむい でしょう？」 dijawab setuju dengan 「ええ、とても さむいです」.",
    oe: [
      "SALAH: 「いいえ」 bertentangan, lalu 「さむいです」 tetap menyatakan dingin.",
      "SALAH: 「はい」 tetapi 「さむくありません」 menyangkal dingin.",
      "SALAH: 「いいえ、そう いいました」 tidak menjawab konfirmasi tentang cuaca.",
      "BENAR: 「ええ、とても さむいです」 menerima konfirmasi secara konsisten."
    ]
  },
  "b21-83": {
    qa: "Topik pembicaraan ditandai pola 「[Kata Benda] + に ついて」.",
    oe: [
      "SALAH: 「で」 menandai tempat atau cara.",
      "SALAH: 「を」 menandai objek.",
      "BENAR: 「について」 berarti 'tentang/mengenai' topik pidato.",
      "SALAH: 「から」 menandai asal atau sebab."
    ]
  },
  "b21-84": {
    qa: "Untuk 'mengenai' dipakai 「～に ついて」 sebelum kata kerja seperti 「かきます」.",
    oe: [
      "BENAR: 「について」 menghubungkan topik 「こうつう」 dengan 「レポートを かきます」.",
      "SALAH: 「と」 menyatakan 'dengan/dan', bukan 'mengenai'.",
      "SALAH: 「より」 menyatakan perbandingan.",
      "SALAH: 「でも」 menyatakan contoh atau penegasan."
    ]
  },
  "b21-85": {
    qa: "「～に ついて」 berarti 'tentang' atau 'mengenai'.",
    oe: [
      "SALAH: 'bersama dengan' dinyatakan dengan 「と いっしょに」.",
      "BENAR: 「～に ついて」 berarti 'tentang/mengenai'.",
      "SALAH: 'setelah' dinyatakan dengan 「あとで」.",
      "SALAH: 'hanya' dinyatakan dengan 「だけ」."
    ]
  },
  "b21-86": {
    qa: "Ajakan ringan yang tidak memaksa memakai 「でも」: 「アイスクリームでも たべませんか」.",
    oe: [
      "SALAH: 「に」 menandai waktu atau tujuan.",
      "SALAH: 「から」 menandai sebab atau titik awal.",
      "SALAH: 「が」 menandai subjek.",
      "BENAR: 「でも」 memberi contoh ringan sehingga ajakan terasa santai."
    ]
  },
  "b21-87": {
    qa: "Dalam 「[N] でも [V-ませんか]」, 「でも」 memberi contoh ringan untuk ajakan santai.",
    oe: [
      "SALAH: kontras 'tetapi' adalah fungsi 「が」 atau 「けれど」, bukan 「でも」 di sini.",
      "SALAH: 'hanya' dinyatakan dengan 「だけ」 atau 「しか」.",
      "BENAR: 「でも」 di sini memberi contoh ringan ('kopi atau minuman lain').",
      "SALAH: 'karena' dinyatakan dengan 「から」 atau 「ので」."
    ]
  },
  "b21-88": {
    qa: "Ajakan dengan 「でも」 berbentuk 「[N] でも のみませんか」, dijawab 「ええ、いいですね」.",
    oe: [
      "BENAR: 「おちゃでも のみませんか」 adalah ajakan standar yang tepat.",
      "SALAH: 「おちゃが のみませんか」 memakai 「が」 sehingga bukan ajakan yang lazim.",
      "SALAH: 「のみましたか」 menanyakan lampau, bukan mengajak.",
      "SALAH: 「おちゃと のみませんか」 memakai 「と」 ('dengan'), bukan 「でも」."
    ]
  },
  "b21-95": {
    qa: "Kata keterangan 'pasti' yang lazim dengan 「と おもいます」 adalah 「きっと」.",
    oe: [
      "SALAH: 「そんなに」 menuntut bentuk negatif.",
      "SALAH: 「あまり」 dipakai bersama bentuk negatif.",
      "BENAR: 「きっと」 berarti 'pasti' dan lazim dipasangkan dengan 「と おもいます」.",
      "SALAH: 「いちども」 berarti 'tidak sekali pun' dan butuh bentuk negatif."
    ]
  },
  "b21-96": {
    qa: "Ungkapan 'sudah lama tidak bertemu' adalah 「ひさしぶりですね」.",
    oe: [
      "BENAR: 「ひさしぶりですね」 dipakai saat menyapa orang yang sudah lama tidak bertemu.",
      "SALAH: 「しかたが ありません」 berarti 'mau bagaimana lagi'.",
      "SALAH: 「もちろん」 berarti 'tentu saja'.",
      "SALAH: 「おだいじに」 dipakai untuk mendoakan orang sakit."
    ]
  },
  "b21-97": {
    qa: "Ungkapan 'sudah harus pulang' memakai 「V-ないと……」, di sini 「かえらないと……」.",
    oe: [
      "SALAH: 「かえりませんと」 bukan pola keharusan yang lazim dalam percakapan.",
      "BENAR: 「かえらないと……」 menyatakan 'saya sudah harus pulang'.",
      "SALAH: 「かえると」 berarti 'kalau pulang', bukan keharusan.",
      "SALAH: 「かえったと」 adalah kutipan tentang kejadian lampau."
    ]
  },
  "b21-99": {
    qa: "Acara memakai 「あります」, dan bentuk kamusnya 「ある」 sebelum 「と おもいます」.",
    oe: [
      "SALAH: 「います」 dipakai untuk makhluk hidup, bukan acara.",
      "SALAH: 「いる」 dipakai untuk makhluk hidup, bukan acara.",
      "BENAR: 「ある」 adalah bentuk kamus dari 「あります」 untuk penyelenggaraan acara.",
      "SALAH: 「あっただ」 salah ganda: bentuk lampau ditambah 「だ」."
    ]
  },
  "b21-100": {
    qa: "Kalimat menyatakan kereta sangat padat, dan pembicara berpendapat transportasi mobil juga tidak praktis.",
    oe: [
      "SALAH: bertentangan dengan 「すごい」 yang di sini berarti 'luar biasa padat', bukan lancar.",
      "SALAH: tidak ada saran naik mobil dalam kalimat ini.",
      "SALAH: bukan ucapan teman, dan 「ふべん」 berarti 'tidak praktis', bukan 'praktis'.",
      "BENAR: 「ラッシュが すごい」 + 「じどうしゃの こうつうも ふべんだと おもいます」 sesuai arti ini."
    ]
  },

  // ===== Kosakata Bab 21 (16 soal) =====
  "b21-05": {
    qa: "Tempat kerja yang ditinggalkan pada やめます memakai partikel を: かいしゃを やめます.",
    oe: [
      "BENAR: かいしゃを やめます tepat untuk menyatakan berhenti/keluar dari perusahaan.",
      "SALAH: に tidak dipakai untuk menandai pekerjaan yang ditinggalkan pada やめます.",
      "SALAH: が menandai subjek, bukan perusahaan tempat berhenti.",
      "SALAH: で menandai tempat aktivitas, bukan objek pelepasan pada やめます."
    ]
  },
  "b21-06": {
    qa: "'Berhati-hati terhadap mobil' memakai きを つけます: くるまに きを つけて ください.",
    oe: [
      "SALAH: やくに たつ berarti berguna/bermanfaat, bukan berhati-hati.",
      "BENAR: きを つけて adalah ungkapan berhati-hati/waspada.",
      "SALAH: いけんを いう berarti menyampaikan pendapat, tidak cocok untuk bahaya mobil.",
      "SALAH: しあいを する berarti bertanding, tidak masuk akal untuk peringatan mobil."
    ]
  },
  "b21-07": {
    qa: "ふべん［な］ berarti tidak praktis / merepotkan (karena jauh dari stasiun).",
    oe: [
      "SALAH: むだ berarti sia-sia/boros, bukan tidak praktisnya jarak rumah.",
      "SALAH: すごい berarti hebat/luar biasa, bertentangan dengan konteks jauh dari stasiun.",
      "BENAR: ふべんです tepat berarti 'tidak praktis / merepotkan'.",
      "SALAH: おなじ berarti 'sama', tidak menggambarkan ketidaknyamanan lokasi."
    ]
  },
  "b21-08": {
    qa: "むだ berarti kesia-siaan/pemborosan; じかんの むだ = pemborosan waktu.",
    oe: [
      "SALAH: 'kekurangan waktu' lebih dekat ke じかんが たりない, bukan むだ.",
      "SALAH: 'penghematan' berlawanan makna dengan むだ (sia-sia).",
      "SALAH: 'ketepatan waktu' bukan arti dari むだ.",
      "BENAR: じかんの むだ berarti pemborosan atau kesia-siaan waktu."
    ]
  },
  "b21-09": {
    qa: "ラッシュ (rush hour) berarti jam sibuk atau kepadatan penumpang/lalu lintas.",
    oe: [
      "BENAR: ラッシュ berarti jam sibuk/padat penumpang kereta pada pagi hari.",
      "SALAH: デザイン berarti desain/rancangan, bukan kepadatan kereta.",
      "SALAH: ニュース berarti berita, bukan kondisi padat penumpang.",
      "SALAH: ユーモア berarti humor, tidak sesuai dengan konteks kereta jam 8 pagi."
    ]
  },
  "b21-10": {
    qa: "ユーモア berarti rasa humor (cocok dengan konteks sering melontarkan candaan/じょうだん).",
    oe: [
      "SALAH: せいじ berarti politik, tidak nyambung dengan melontarkan candaan lucu.",
      "BENAR: ユーモア berarti selera humor.",
      "SALAH: ほうそう berarti siaran TV/radio, bukan sifat suka bercanda.",
      "SALAH: こうつう berarti lalu lintas/transportasi."
    ]
  },
  "b21-11": {
    qa: "しゅしょう berarti perdana menteri dan だいとうりょう berarti presiden.",
    oe: [
      "SALAH: 'jenius' adalah てんさい dan bukan arti dari しゅしょう / だいとうりょう.",
      "SALAH: 'politik' adalah せいじ dan 'berita' adalah ニュース.",
      "BENAR: しゅしょう adalah perdana menteri dan だいとうりょう adalah presiden.",
      "SALAH: 'pidato' adalah スピーチ dan 'pendapat' adalah いけん."
    ]
  },
  "b21-12": {
    qa: "おなじ berarti 'sama' (わたしと おなじです = sama dengan saya).",
    oe: [
      "SALAH: うそ berarti kebohongan/bohong.",
      "SALAH: ゆめ berarti mimpi atau cita-cita.",
      "SALAH: てんさい berarti orang jenius.",
      "BENAR: おなじ berarti 'sama'."
    ]
  },
  "b21-13": {
    qa: "たぶん ('mungkin/barangkali') cocok dipakai untuk perkiraan dengan ～と おもいます.",
    oe: [
      "BENAR: たぶん berarti 'mungkin' untuk menyatakan dugaan pada ～と おもいます.",
      "SALAH: そんなに berarti 'tidak begitu', biasa dipakai bersama bentuk negatif.",
      "SALAH: ひさしぶり berarti 'sudah lama tidak bertemu', tidak cocok di kalimat cuaca.",
      "SALAH: うそ berarti 'bohong', bukan kata keterangan dugaan."
    ]
  },
  "b21-89": {
    qa: "Skor 0-3 dan merasa ざんねん (sayang sekali) berarti kalah: まけました.",
    oe: [
      "SALAH: かちました berarti 'menang', bertentangan dengan skor 0-3.",
      "BENAR: まけました berarti 'kalah' sesuai skor 0-3.",
      "SALAH: たりました berarti 'cukup', tidak dipakai untuk hasil menang/kalah.",
      "SALAH: うごきました berarti 'bergerak', bukan kalah pertandingan."
    ]
  },
  "b21-90": {
    qa: "ほうそう berarti siaran (TV atau radio).",
    oe: [
      "SALAH: 'pertandingan' adalah しあい, bukan ほうそう.",
      "SALAH: 'pendapat' adalah いけん, bukan ほうそう.",
      "SALAH: 'pidato' adalah スピーチ, bukan ほうそう.",
      "BENAR: ほうそう berarti siaran."
    ]
  },
  "b21-91": {
    qa: "ゆめ berarti mimpi atau cita-cita.",
    oe: [
      "SALAH: 'pendapat' adalah いけん, bukan ゆめ.",
      "SALAH: 'humor' adalah ユーモア, bukan ゆめ.",
      "BENAR: ゆめ berarti mimpi atau cita-cita.",
      "SALAH: 'berita' adalah ニュース, bukan ゆめ."
    ]
  },
  "b21-92": {
    qa: "ちきゅう berarti bumi dan つき berarti bulan.",
    oe: [
      "BENAR: ちきゅう berarti bumi dan つき berarti bulan.",
      "SALAH: 'matahari' adalah たいよう dan 'bintang' adalah ほし.",
      "SALAH: 'langit' adalah そら dan 'awan' adalah くも.",
      "SALAH: 'laut' adalah うみ dan 'gunung' adalah やま."
    ]
  },
  "b21-93": {
    qa: "いけん berarti pendapat atau opini (いけんを ききました = mendengarkan pendapat).",
    oe: [
      "SALAH: せいじ berarti politik, bukan pendapat semua peserta rapat.",
      "BENAR: いけん berarti pendapat atau opini.",
      "SALAH: ゆめ berarti mimpi/cita-cita.",
      "SALAH: うそ berarti kebohongan."
    ]
  },
  "b21-94": {
    qa: "アルバイト berarti kerja paruh waktu (biasa dilakukan mahasiswa di konbini).",
    oe: [
      "SALAH: スピーチ berarti berpidato, bukan bekerja di konbini setelah kuliah.",
      "SALAH: しあい berarti bertanding olahraga.",
      "SALAH: ほうそう berarti siaran TV/radio.",
      "BENAR: アルバイト berarti kerja paruh waktu."
    ]
  },
  "b21-98": {
    qa: "もちろん berarti 'tentu saja' untuk menjawab ajakan dengan yakin.",
    oe: [
      "SALAH: そんなに biasa diikuti kalimat negatif ('tidak sebegitunya').",
      "SALAH: たぶん berarti 'mungkin', kurang tegas dibanding penekanan '(Tentu saja saya pergi!)'.",
      "SALAH: しかたが ありません berarti 'mau bagaimana lagi / tidak ada pilihan'.",
      "BENAR: もちろん berarti 'tentu saja'."
    ]
  }
};

const FURIGANA_PAIR_RE = /([0-9０-９,]*[\u4e00-\u9faf々ヶ]+)\[([\u3040-\u309f\u30a0-\u30ffー]+)\]/g;
function bareKanji(str) {
  const stripped = String(str || "").replace(FURIGANA_PAIR_RE, "");
  const bare = stripped.match(/[\u4e00-\u9faf々ヶ]+/g);
  return bare ? bare.join(", ") : null;
}

const data = JSON.parse(readFileSync(jsonPath, "utf8"));
if (!Array.isArray(data)) throw new Error("bab-21.json harus array");

const byId = new Map(data.map((q) => [q.id, q]));
const problems = [];

for (const [id, entry] of Object.entries(DATA)) {
  const q = byId.get(id);
  if (!q) {
    problems.push(`${id}: id tidak ditemukan`);
    continue;
  }
  if (!Array.isArray(q.options) || q.options.length !== 4) {
    problems.push(`${id}: options.length bukan 4`);
    continue;
  }
  if (!entry.qa || typeof entry.qa !== "string") problems.push(`${id}: qa kosong`);
  if (!Array.isArray(entry.oe) || entry.oe.length !== 4) {
    problems.push(`${id}: oe.length bukan 4`);
    continue;
  }
  if (entry.oe.some((s) => typeof s !== "string" || !s.trim())) {
    problems.push(`${id}: ada oe kosong`);
  }
  const bkQa = bareKanji(entry.qa);
  if (bkQa) problems.push(`${id} qa: kanji telanjang (${bkQa})`);
  entry.oe.forEach((s, i) => {
    const bk = bareKanji(s);
    if (bk) problems.push(`${id} oe[${i}]: kanji telanjang (${bk})`);
  });
}

if (problems.length) {
  console.error("GAGAL validasi internal:");
  problems.forEach((p) => console.error(`  - ${p}`));
  process.exit(1);
}

for (const [id, entry] of Object.entries(DATA)) {
  const q = byId.get(id);
  q.quickAnswer = entry.qa;
  q.optionExplains = entry.oe.slice();
}

writeFileSync(jsonPath, JSON.stringify(data, null, 2) + "\n");
console.log(`OK: ${Object.keys(DATA).length} soal Bab 21 dilengkapi quickAnswer + 4 optionExplains.`);
