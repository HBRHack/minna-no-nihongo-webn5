/* FONDASI LANJUTAN JLPT N4 (PENGGANTI BAB 0 PEMULA KHUSUS MINNA NO NIHONGO II)
 * Peta ringkas 6 konjugasi inti, Sonkeigo vs Kenjougo, Otomatis vs Sengaja, serta Aspek & Dugaan.
 * Seluruh kanji pada field jp memakai format furigana ketat 漢字[かな]; field audio bersih untuk TTS.
 */
window.MNN_N4_FONDASI = {
  title: "Fondasi Lanjutan JLPT N4 — Peta Konjugasi, Keigo & Jebakan Inti",
  subtitle: "Rangkuman visual wajib sebelum masuk Bab 26–50: 6 konjugasi kata kerja N4, pasangan Sonkeigo vs Kenjougo, 自動詞 vs 他動詞, serta aspek waktu dan 4 pola dugaan.",
  cards: [
    {
      id: "konjugasi6",
      badge: "Pilar 1 · 6 Konjugasi Inti",
      title: "Peta 6 Konjugasi Lanjutan N4 (Bab 27–48)",
      summary: "Kuasai rumus pembentukan Golongan I, Golongan II, dan Golongan III (する・来[く]る) untuk keenam bentuk kerja utama JLPT N4 beserta jebakan vokal dan partikelnya.",
      points: [
        {
          label: "1. Bentuk Potensial (可能形 · Bab 27) — Bisa / Mampu",
          jp: "Ⅰ: -i → -e+る (書[か]ける) ｜ Ⅱ: +られる (食[た]べられる) ｜ Ⅲ: する→できる・来[く]る→来[こ]られる",
          romaji: "I: -i -> -e+ru (kakeru) | II: +rareru (taberareru) | III: suru -> dekiru, kuru -> korareru",
          id: "Menyatakan kemampuan atau kemungkinan. Semua kata kerja potensial berubah menjadi Golongan II dan objeknya umumnya memakai partikel が.",
          note: "Jebakan: 見[み]えます / 聞[き]こえます (terlihat/terdengar alami tanpa usaha) berbeda dengan 見[み]られます / 聞[き]けます (bisa melihat/mendengar karena kesempatan atau izin).",
          audio: "かける。たべられる。できる。こられる。"
        },
        {
          label: "2. Bentuk Maksud / Volisional (意向形 · Bab 31) — Ayo / Niat",
          jp: "Ⅰ: -i → -o+う (行[い]こう) ｜ Ⅱ: +よう (食[た]べよう) ｜ Ⅲ: する→しよう・来[く]る→来[こ]よう",
          romaji: "I: -i -> -o+u (ikou) | II: +you (tabeyou) | III: suru -> shiyou, kuru -> koyou",
          id: "Bentuk ajakan kasual ('ayo...') sekaligus inti pola niat V-意向形[いこうけい] + と 思[おも]っています ('saya berniat...').",
          note: "Pada Golongan I, vokal -i berubah ke baris -o (い→お, き→こ, し→そ, ち→と, に→の, び→ぼ, み→も, り→ろ) lalu ditambah う.",
          audio: "いこう。たべよう。しよう。こよう。"
        },
        {
          label: "3. Bentuk Perintah & Larangan (命令形・禁止形 · Bab 33)",
          jp: "命令[めいれい]: Ⅰ(-e: 書[か]け)・Ⅱ(+ろ: 見[み]ろ)・Ⅲ(しろ・来[こ]い) ｜ 禁止[きんし]: 辞書形[じしょけい]+な (書[か]くな・するな・来[く]るな)",
          romaji: "Meirei: I(-e: kake), II(+ro: miro), III(shiro, koi) | Kinshi: Jishokei + na (kaku na, suru na, kuru na)",
          id: "Dipakai pada kondisi darurat, rambu keselamatan, sorakan, atau perintah tegas. Bentuk larangan langsung menempelkan な pada Bentuk Kamus.",
          note: "Jebakan: Untuk larangan, JANGAN ubah 来[く]る menjadi 来[こ]るな atau 来[こ]な — wajib Bentuk Kamus utuh 来[く]るな (kuru na).",
          audio: "かけ。みろ。しろ。こい。かくな。するな。くるな。"
        },
        {
          label: "4. Bentuk Syarat (条件形 ～ば & ～たら・～と・～なら · Bab 35)",
          jp: "～ば: Ⅰ(-e+ば: 押[お]せば)・Ⅱ(+れば: 見[み]れば)・Ⅲ(すれば・来[く]れば) ｜ いい→よければ ｜ ～たら / ～と / Nなら",
          romaji: "-ba: I(-e+ba: oseba), II(+reba: mireba), III(sureba, kureba) | ii -> yokereba | -tara / -to / N nara",
          id: "～ば untuk syarat logis & pola ～ば～ほど; ～たら untuk syarat setelah kejadian/lampau; ～と untuk akibat pasti/mekanis/petunjuk jalan; N なら untuk menanggapi topik atau saran.",
          note: "Pengecualian wajib: Kata sifat いい menjadi よければ (BUKAN いければ). Klausa belakang ～と dan ～ば (aksi sengaja) tidak boleh berisi perintah atau keinginan.",
          audio: "おせば。みれば。すれば。くれば。よければ。"
        },
        {
          label: "5. Bentuk Pasif (受身形 · Bab 37) — Dikenai / Dirugikan",
          jp: "Ⅰ: -i → -a+れる (書[か]かれる・買[か]われる) ｜ Ⅱ: +られる (褒[ほ]められる) ｜ Ⅲ: する→される・来[く]る→来[こ]られる",
          romaji: "I: -i -> -a+reru (kakareru, kawareru) | II: +rareru (homerareru) | III: suru -> sareru, kuru -> korareru",
          id: "Dipakai untuk pasif langsung, pasif dirugikan (迷惑[めいわく]の 受身[うけみ]: 雨[あめ]に 降[ふ]られる), dan pasif karya/benda (～によって 作[つく]られる).",
          note: "Jebakan Golongan I berakhiran い (買[か]います・言[い]います): wajib berubah menjadi わ (買[か]われる・言[い]われる), BUKAN あ.",
          audio: "かかれる。かわれる。ほめられる。される。こられる。"
        },
        {
          label: "6. Bentuk Kausatif & Kausatif-Pasif (使役形・使役受身形 · Bab 48)",
          jp: "使役[しえき]: Ⅰ(-a+せる: 書[か]かせる・買[か]わせる)・Ⅱ(+させる)・Ⅲ(させる・来[こ]させる) ｜ 使役受身[しえきうけみ]: +られる / Ⅰ singkat ～される",
          romaji: "Shieki: I(-a+seru: kakaseru, kawaseru), II(+saseru), III(saseru, kosaseru) | Shieki-ukemi: +rareru / I singkat -sareru",
          id: "使役形 menyatakan menyuruh atau mengizinkan (intransitif pakai を, transitif pakai に). 使役受身形 menyatakan terpaksa/disuruh melakukan oleh atasan (例: 待[ま]たされました / 書[か]かされました).",
          note: "Pola izin paling sopan di kantor: V-使役[しえき]て いただけませんか (Bolehkah saya diizinkan...). Untuk akhir す (話[はな]す), kausatif-pasif tidak disingkat: 話[はな]させられる.",
          audio: "かかせる。かわせる。させる。こさせる。またされました。"
        }
      ],
      examples: [
        {
          jp: "毎日[まいにち] 練習[れんしゅう]すれば、漢字[かんじ]が 書[か]けるように なります。",
          romaji: "Mainichi renshuu sureba, kanji ga kakeru you ni narimasu.",
          id: "Kalau berlatih setiap hari, Anda akan menjadi bisa menulis kanji.",
          audio: "まいにち れんしゅうすれば、かんじが かけるように なります。"
        },
        {
          jp: "来年[らいねん] 日本[にほん]で 働[はたら]こうと 思[おも]って います。",
          romaji: "Rainen Nihon de hatarakou to omotte imasu.",
          id: "Saya berniat bekerja di Jepang tahun depan.",
          audio: "らいねん にほんで はたらこうと おもっています。"
        },
        {
          jp: "危[あぶ]ないですから、動[うご]いている 機械[きかい]に 触[さわ]るな。",
          romaji: "Abunai desu kara, ugoite iru kikai ni sawaru na.",
          id: "Karena berbahaya, jangan menyentuh mesin yang sedang bergerak!",
          audio: "あぶないですから、うごいている きかいに さわるな。"
        },
        {
          jp: "社長[しゃちょう]に 仕事[しごと]を 褒[ほ]められて、とても うれしかったです。",
          romaji: "Shachou ni shigoto o homerarete, totemo ureshikatta desu.",
          id: "Saya sangat senang karena pekerjaan saya dipuji oleh Direktur.",
          audio: "しゃちょうに しごとを ほめられて、とても うれしかったです。"
        },
        {
          jp: "工場長[こうじょうちょう]は 新人[しんじん]に 安全[あんぜん]ルールを 覚[おぼ]えさせました。",
          romaji: "Koujouchou wa shinjin ni anzen ruuru o oboesasemashita.",
          id: "Kepala pabrik menyuruh karyawan baru menghafal aturan keselamatan.",
          audio: "こうじょうちょうは しんじんに あんぜんルールを おぼえさせました。"
        }
      ]
    },
    {
      id: "keigo",
      badge: "Pilar 2 · Keigo (Bab 49–50)",
      title: "Peta Sonkeigo vs Kenjougo (尊敬語・謙譲語)",
      summary: "Jangan pernah tertukar arah kesopanan: Sonkeigo meninggikan tindakan lawan bicara/atasan (Bab 49), sedangkan Kenjougo merendahkan tindakan diri sendiri saat berinteraksi dengan atasan/klien (Bab 50).",
      points: [
        {
          label: "1. Rumus Umum: お+V-ます+になる vs お+V-ます+する / ご+N+する",
          jp: "尊敬語[そんけいご]: お+V-ます+に なります ／ 謙譲語[けんじょうご]: お+V-ます+します ・ ご+N+します",
          romaji: "Sonkeigo: o + V-masu + ni narimasu / Kenjougo: o + V-masu + shimasu / go + N + shimasu",
          id: "Atasan melakukan V → お帰[かえ]りに なります (pulang). Kita melakukan V untuk atasan → お持[も]ちします (membawakan), ご案内[あんない]します (memandu).",
          note: "Kata kerja 1 suku kata (見[み]ます・寝[ね]ます・います) dan kelompok Nします tidak memakai お～になります; gunakan bentuk spesial atau ごNなさいます.",
          audio: "おかえりに なります。おもちします。ごあんないします。"
        },
        {
          label: "2. Ada / Pergi / Datang: いらっしゃる vs 参[まい]る・おる・伺[うかが]う",
          jp: "尊敬語[そんけいご]: いらっしゃいます ｜ 謙譲語[けんじょうご]: おります (ada) ・ 参[まい]ります (pergi/datang) ・ 伺[うかが]います (berkunjung)",
          romaji: "Sonkeigo: irasshaimasu | Kenjougo: orimasu, mairimasu, ukagaimasu",
          id: "Untuk atasan: いらっしゃいます. Untuk diri sendiri: おります (berada), 参[まい]ります (pergi/datang secara formal), dan 伺[うかが]います (datang ke tempat atasan/perusahaan klien).",
          note: "Dalam wawancara kerja, pakai 御社[おんしゃ]へ 伺[うかが]います dan インドネシアから 参[まい]りました.",
          audio: "いらっしゃいます。おります。まいります。うかがいます。"
        },
        {
          label: "3. Makan & Minum: 召[め]し上[あ]がる vs いただく",
          jp: "尊敬語[そんけいご]: 召[め]し上[あ]がります ｜ 謙譲語[けんじょうご]: いただきます",
          romaji: "Sonkeigo: meshiagarimasu | Kenjougo: itadakimasu",
          id: "Atasan/tamu makan atau minum memakai 召[め]し上[あ]がります. Diri sendiri makan, minum, atau menerima pemberian dari atasan memakai いただきます.",
          note: "Jebakan fatal: JANGAN pernah berkata わたしが 召[め]し上[あ]がります untuk diri sendiri.",
          audio: "めしあがります。いただきます。"
        },
        {
          label: "4. Berkata & Melakukan: おっしゃる vs 申[もう]す ／ なさる vs いたす",
          jp: "言[い]う: おっしゃいます ↔ 申[もう]します ｜ する: なさいます ↔ いたします",
          romaji: "iu: osshaimasu <-> moushimasu | suru: nasaimasu <-> itashimasu",
          id: "Atasan berkata = おっしゃいます; diri sendiri berkata/bernama = 申[もう]します. Atasan melakukan = なさいます; diri sendiri melakukan = いたします.",
          note: "Ungkapan pembuka wajib wawancara: ～と 申[もう]します。よろしく お願[ねが]いいたします。",
          audio: "おっしゃいます。もうします。なさいます。いたします。"
        },
        {
          label: "5. Melihat & Mengetahui: ご覧[らん]に なる vs 拝見[はいけん]する ／ ご存[ぞん]じ vs 存[ぞん]じる",
          jp: "見[み]る: ご覧[らん]に なります ↔ 拝見[はいけん]します ｜ 知[し]る: ご存[ぞん]じです ↔ 存[ぞん]じて おります (否定[ひてい]: 存[ぞん]じません)",
          romaji: "miru: goran ni narimasu <-> haiken shimasu | shiru: gozonji desu <-> zonjite orimasu (negatif: zonjimasen)",
          id: "Atasan melihat = ご覧[らん]に なります; saya melihat/membaca milik atasan = 拝見[はいけん]します. Atasan tahu = ご存[ぞん]じです; saya tahu/tidak tahu = 存[ぞん]じて おります / 存[ぞん]じません.",
          note: "Negatif Sonkeigo dari ご存[ぞん]じです adalah ご存[ぞん]じでは ありません (bukan ご存[ぞん]じません).",
          audio: "ごらんに なります。はいけんします。ごぞんじです。ぞんじて おります。ぞんじません。"
        },
        {
          label: "6. Memberi, Bertemu, & Bertanya: くださる・お目[め]に かかる・伺[うかが]う",
          jp: "くれる: くださいます ｜ 会[あ]う: お目[め]に かかります ｜ 聞[き]く: 伺[うかが]います ｜ です: ～で ございます",
          romaji: "kureru: kudasaimasu | au: o-me ni kakarimasu | kiku: ukagaimasu | desu: -de gozaimasu",
          id: "Atasan memberi kepada saya = くださいます. Saya bertemu atasan = お目[め]に かかります. Saya bertanya kepada atasan = 伺[うかが]います. Bentuk formal sangat sopan = ～で ございます / ございます.",
          note: "Arah bantuan: 部長[ぶちょう]が 教[おし]えて くださいました (subjek atasan) vs 部長[ぶちょう]に 教[おし]えて いただきました (subjek saya).",
          audio: "くださいます。おめに かかります。うかがいます。でございます。"
        }
      ],
      examples: [
        {
          jp: "田中[たなか]と 申[もう]します。本日[ほんじつ]は よろしく お願[ねが]いいたします。",
          romaji: "Tanaka to moushimasu. Honjitsu wa yoroshiku onegai itashimasu.",
          id: "Nama saya Tanaka. Hari ini mohon kerja sama dan bimbingannya.",
          audio: "たなかと もうします。ほんじつは よろしく おねがいいたします。"
        },
        {
          jp: "部長[ぶちょう]は もう お帰[かえ]りに なりましたか。",
          romaji: "Buchou wa mou o-kaeri ni narimashita ka.",
          id: "Apakah Bapak Kepala Bagian sudah pulang?",
          audio: "ぶちょうは もう おかえりに なりましたか。"
        },
        {
          jp: "お送[おく]りくださった 資料[しりょう]は すでに 拝見[はいけん]いたしました。",
          romaji: "O-okuri kudasatta shiryou wa sude ni haiken itashimashita.",
          id: "Dokumen yang Bapak/Ibu kirimkan sudah saya baca.",
          audio: "おおくりくださった しりょうは すでに はいけんいたしました。"
        },
        {
          jp: "重[おも]そうですね。わたしが お持[も]ちしましょうか。",
          romaji: "Omo sou desu ne. Watashi ga o-mochi shimashou ka.",
          id: "Kelihatannya berat ya. Bolehkah saya bantu membawakannya?",
          audio: "おもそうですね。わたしが おもちしましょうか。"
        }
      ]
    },
    {
      id: "jidoshi",
      badge: "Pilar 3 · Otomatis vs Sengaja",
      title: "Peta 自動詞 + ています vs 他動詞 + てあります vs ～ておきます (Bab 29–30)",
      summary: "Membedakan kondisi benda apa adanya yang terlihat mata (Bab 29), hasil perbuatan yang sengaja disiapkan orang lain (Bab 30), serta tindakan persiapan sekarang demi nanti (Bab 30).",
      points: [
        {
          label: "1. Keadaan Alami Tanpa Pelaku: N が [自動詞] ています (Bab 29)",
          jp: "窓[まど]が 開[あ]いています ／ 電気[でんき]が ついています ／ 機械[きかい]が 壊[こわ]れています",
          romaji: "Mado ga aite imasu / Denki ga tsuite imasu / Kikai ga kowarete imasu",
          id: "Menggambarkan kondisi benda yang tampak langsung saat ini (terbuka, menyala, pecah, rusak, terkunci) tanpa menyinggung siapa pelakunya. Wajib pakai kata kerja intransitif (自動詞[じどうし]) + ています.",
          note: "Kerusakan atau kejadian yang tampak mendadak (電灯[でんとう]が 消[き]えています, コップが 割[わ]れています) selalu memakai pola ini dengan partikel が.",
          audio: "まどが あいています。でんきが ついています。きかいが こわれています。"
        },
        {
          label: "2. Keadaan Hasil Disengaja: [Tempat] に N が [他動詞] てあります (Bab 30)",
          jp: "壁[かべ]に ポスターが 貼[は]ってあります ／ 窓[まど]が 開[あ]けてあります",
          romaji: "Kabe ni posutaa ga hatte arimasu / Mado ga akete arimasu",
          id: "Menyatakan benda dalam kondisi hasil perbuatan yang SENGAJA dilakukan seseorang demi tujuan tertentu. Wajib memakai kata kerja transitif (他動詞[たどうし]) + てあります, dan partikel objek を berubah menjadi が (atau は).",
          note: "Jebakan: Jangan menggabungkan 自動詞 dengan てあります (× 開[あ]いてあります salah → ✓ 開[あ]けてあります atau 開[あ]いています).",
          audio: "かべに ポスターが はってあります。まどが あけてあります。"
        },
        {
          label: "3. Tindakan Persiapan / Rapikan / Biarkan: V-て おきます (Bab 30)",
          jp: "事前[じぜん]に 確認[かくにん]しておきます ／ 使[つか]った あと しまっておきます ／ そのままに しておきます",
          romaji: "Jizen ni kakunin shite okimasu / Tsukatta ato shimatte okimasu / Sonomama ni shite okimasu",
          id: "Tiga makna V-ておきます: (1) melakukan persiapan sebelum kegiatan, (2) membereskan kembali setelah dipakai, (3) membiarkan kondisi tetap seperti adanya.",
          note: "Pembeda: ～てあります menggambarkan KEADAAN hasil yang sudah jadi; ～ておきます menggambarkan AKSI aktif menyiapkan sesuatu.",
          audio: "じぜんに かくにんしておきます。つかった あと しまっておきます。そのままに しておきます。"
        },
        {
          label: "4. Pasangan Kunci 自動詞 vs 他動詞 yang Sering Keluar",
          jp: "開[あ]く↔開[あ]ける ・ 閉[し]まる↔閉[し]める ・ つく↔つける ・ 消[き]える↔消[け]す ・ 並[なら]ぶ↔並[なら]べる",
          romaji: "aku <-> akeru | shimaru <-> shimeru | tsuku <-> tsukeru | kieru <-> kesu | narabu <-> naraberu",
          id: "Pola bantu: akhiran -aru cenderung 自動詞 (閉[し]まる, 止[と]まる, 集[あつ]まる), sedangkan akhiran -su (消[け]す, 壊[こわ]す, 出[だ]す) hampir pasti 他動詞.",
          note: "Hafalkan pasangan yang mirip namun berlawanan arah: 掛[か]かる (自動詞) ↔ 掛[か]ける (他動詞), 割[わ]れる (自動詞) ↔ 割[わ]る (他動詞).",
          audio: "あく、あける。しまる、しめる。つく、つける。きえる、けす。ならぶ、ならべる。"
        }
      ],
      examples: [
        {
          jp: "廊下[ろうか]の 電気[でんき]が 消[き]えています。電球[でんきゅう]が 切[き]れたのかも しれません。",
          romaji: "Rouka no denki ga kiete imasu. Denkyuu ga kireta no kamo shiremasen.",
          id: "Lampu koridornya mati. Mungkin bohlamnya putus.",
          audio: "ろうかの でんきが きえています。でんきゅうが きれたのかも しれません。"
        },
        {
          jp: "テーブルの 上[うえ]に 書類[しょるい]が 並[なら]べてあります。",
          romaji: "Teeburu no ue ni shorui ga narabete arimasu.",
          id: "Di atas meja dokumen-dokumen sudah disusun (oleh seseorang).",
          audio: "テーブルの うえに しょるいが ならべてあります。"
        },
        {
          jp: "明日[あした] 会議[かいぎ]が あるので、資料[しりょう]を コピーしておきます。",
          romaji: "Ashita kaigi ga aru node, shiryou o kopii shite okimasu.",
          id: "Karena besok ada rapat, saya fotokopi bahannya terlebih dahulu.",
          audio: "あした かいぎが あるので、しりょうを コピーしておきます。"
        },
        {
          jp: "まだ 使[つか]いますから、道具[どうぐ]は ここに 置[お]いておいて ください。",
          romaji: "Mada tsukaimasu kara, dougu wa koko ni oite oite kudasai.",
          id: "Karena masih akan dipakai, tolong biarkan peralatannya ditaruh di sini saja.",
          audio: "まだ つかいますから、どうぐは ここに おいておいて ください。"
        }
      ]
    },
    {
      id: "aspect_dugaan",
      badge: "Pilar 4 · Aspek & Dugaan",
      title: "Peta Aspek (～てみる・～ておく・～てしまう・～ばかり・～ところ) & Dugaan (Bab 40–47)",
      summary: "Pahami 5 nuansa aspek waktu dan penyelesaian aksi serta bedakan 4 pola dugaan N4 (～そうだ visual vs kabar, ～ようだ, ～らしい, ～はずだ) tanpa tertukar sambungan kata benda dan kata sifatnya.",
      points: [
        {
          label: "1. Aspek Aksi: ～てみる vs ～ておく vs ～てしまう (Bab 29, 30, 40)",
          jp: "やってみる (mencoba) ｜ 準備[じゅんび]しておく (siapkan dulu) ｜ 間違[まちが]えてしまう (terlanjur salah / tuntas)",
          romaji: "yatte miru | junbi shite oku | machigaete shimau",
          id: "～てみます (Bab 40) = mencoba melakukan untuk tahu rasanya/hasilnya. ～ておきます (Bab 30) = melakukan persiapan sebelumnya. ～てしまいます (Bab 29) = tuntas 100% atau penyesalan tak sengaja.",
          note: "Versi lisan kasual: ～ておく → ～とく (書[か]いとく), ～てしまう → ～ちゃう (忘[わす]れちゃう).",
          audio: "やってみる。じゅんびしておく。まちがえてしまう。"
        },
        {
          label: "2. Titik Waktu Persis (～ところ) vs Baru Saja Terasa (～ばかり) (Bab 46)",
          jp: "これから 始[はじ]めるところ ｜ 今[いま] 確認[かくにん]しているところ ｜ たった 今[いま] 終[お]わったところ ｜ 先月[せんげつ] 来[き]たばかり",
          romaji: "korekara hajimeru tokoro | ima kakunin shite iru tokoro | tatta ima owatta tokoro | sengetsu kita bakari",
          id: "～ところです menandai titik waktu persis sekarang (baru akan / sedang / baru detik-menit selesai). ～たばかりです menandai perasaan baru saja terjadi meski sudah lewat minggu lalu atau bulan lalu.",
          note: "Jebakan: Bersama keterangan minggu/bulan lalu (先週[せんしゅう]・先月[せんげつ]), wajib pakai ～たばかりです, bukan ～たところです.",
          audio: "これから はじめるところ。いま かくにんしているところ。たった いま おわったところ。せんげつ きたばかり。"
        },
        {
          label: "3. Dugaan Visual (Bab 43) vs Kabar Berita (Bab 47): ～そうです",
          jp: "Visual (Bab 43): 落[お]ちそう・おいしそう・よさそう ｜ Kabar (Bab 47): 降[ふ]るそう・おいしいそう・便利[べんり]だそう",
          romaji: "Visual: ochisou, oishisou, yosasou | Kabar: furu sou, oishii sou, benri da sou",
          id: "Visual ('kelihatannya') memangkas ます/い/な lalu + そうです (いい → よさそうです). Kabar berita ('katanya', sering dengan ～によると) memakai Bentuk Biasa lengkap + そうです (wajib だ untuk N/KS-な!).",
          note: "Bandingkan: 忙[いそが]しそうです (kelihatannya sibuk saat dilihat) vs 忙[いそが]しいそうです (katanya sibuk menurut informasi orang lain).",
          audio: "おちそう。おいしそう。よさそう。ふるそうです。おいしいそうです。べんりだそうです。"
        },
        {
          label: "4. Dugaan Indera (～ようです), Kabar/Ciri (～らしい), & Logika (～はずです)",
          jp: "風邪[かぜ]の ようです (indera) ｜ 明日[あした]は 休[やす]みらしい (info luar) ｜ もう 届[とど]いた はずです (logika/jadwal)",
          romaji: "Kaze no you desu | Ashita wa yasumi rashii | Mou todoita hazu desu",
          id: "～ようです (Bab 47) = dugaan pribadi berdasar tanda/indera (N の / KS-な な). ～らしい = dugaan dari info luar atau sifat khas (N / KS-な langsung + らしい tanpa だ). ～はずです (Bab 46) = keyakinan logis berdasar jadwal/fakta (N の / KS-な な).",
          note: "Jebakan partikel Kata Benda: 休[やす]みの ようです dan 休[やす]みの はずです wajib pakai の, sedangkan 休[やす]みだそうです dan 休[やす]みらしいです tidak memakai の.",
          audio: "かぜの ようです。あしたは やすみらしいです。もう とどいた はずです。"
        }
      ],
      examples: [
        {
          jp: "新[あたら]しい ヘルメットを かぶってみても いいですか。",
          romaji: "Atarashii herumetto o kabutte mite mo ii desu ka.",
          id: "Bolehkah saya mencoba memakai helm baru ini?",
          audio: "あたらしい ヘルメットを かぶってみても いいですか。"
        },
        {
          jp: "すみません、大切[たいせつ]な メモを 失[な]くしてしまいました。",
          romaji: "Sumimasen, taisetsu na memo o nakushite shimaimashita.",
          id: "Maaf, saya tidak sengaja menghilangkan catatan pentingnya.",
          audio: "すみません、たいせつな メモを なくしてしまいました。"
        },
        {
          jp: "たった 今[いま]、工場[こうじょう]に 着[つ]いた ところです。",
          romaji: "Tatta ima, koujou ni tsuita tokoro desu.",
          id: "Saya baru saja barusan tiba di pabrik.",
          audio: "たった いま、こうじょうに ついた ところです。"
        },
        {
          jp: "棚[たな]の 上[うえ]の 箱[はこ]が 今[いま]にも 落[お]ちそうですよ。",
          romaji: "Tana no ue no hako ga ima ni mo ochisou desu yo.",
          id: "Kotak di atas rak itu kelihatannya sebentar lagi mau jatuh lho.",
          audio: "たなの うえの はこが いまにも おちそうですよ。"
        },
        {
          jp: "ニュースによると、今夜[こんや]は 台風[たいふう]が 来[く]るそうです。",
          romaji: "Nyuusu ni yoru to, kon'ya wa taifuu ga kuru sou desu.",
          id: "Menurut berita, katanya malam ini akan datang angin topan.",
          audio: "ニュースによると、こんやは たいふうが くるそうです。"
        },
        {
          jp: "メールを 送[おく]りましたから、部長[ぶちょう]は もう 読[よ]んでいる はずです。",
          romaji: "Meeru o okurimashita kara, buchou wa mou yonde iru hazu desu.",
          id: "Karena sudah saya kirim emailnya, Bapak Kepala Bagian seharusnya sudah membacanya.",
          audio: "メールを おくりましたから、ぶちょうは もう よんでいる はずです。"
        }
      ]
    }
  ]
};
