/**
 * Modul View Modals N5 (Zero-Build Native ES Module)
 * Diekstrak dari web/app.js (Fase 5):
 * - Modal Rumus Cepat (Per Bab & Master Cheat Sheet)
 * - Modal Profil Belajar, Audio Jepang, Mode, & Backup/Restore JSON
 * - refreshActiveView
 *
 * Pola arsitektur: Context Injection (0 circular import ke app.js).
 */
export function createModalsView(ctx) {
  const {
    esc,
    formatJpHtml,
    ensureExtendedProfileFields,
    clampKotobaQuizCount,
    sanitizeKotobaRecallCount,
    sanitizeKotobaBatchSize,
    sanitizeKotobaBatchByScope,
    validateAndSanitizeN5Import
  } = window.MNN_SHARED || {};

  const { state } = ctx;
  const { ALL_CHAPTERS, REFERENCES, getAllKotoba, getRecallAchSummary, getChapter } = ctx.data;
  const {
    profileStore,
    sanitizeFinalSetup,
    createEmptyProfile,
    ensureProfileKotoba,
    activeProfile,
    isDiagnosticUnlocked,
    isTemanMode,
    persistProfiles,
    persistPrefs,
    isMastered,
    ensureSeenBankCounts,
    getTotalWrongCount
  } = ctx.storage;
  const {
    voiceKeyOf,
    detectJaVoices,
    getJapaneseVoiceList,
    describeVoiceRouterStatus,
    speakJapanese
  } = ctx.audio;
  const { renderOverview, openReferences } = ctx.nav;
  const {
    applyRomajiState,
    updateTopProfileLabel,
    buildCheatSheetTablesHtml,
    renderSidebar,
    renderChapterView,
    renderKanaView,
    renderKotobaView,
    renderFinalExamView,
    renderReferencesView,
    renderKaiwaCasualView,
    renderFondasiView,
    renderStatsView
  } = ctx.ui;

  // ===== MODAL RUMUS CEPAT =====
  function openCheatModalForChapter(num) {
    const ch = getChapter(num);
    if (!ch || !ch.cheatSheet) return;
    document.getElementById("cheatModalEyebrow").textContent = `RUMUS CEPAT KHUSUS · BAB ${ch.num}`;
    document.getElementById("cheatModalTitle").innerHTML = formatJpHtml(ch.cheatSheet.title);
    document.getElementById("cheatModalBody").innerHTML = buildCheatSheetTablesHtml(ch.cheatSheet);
    document.getElementById("cheatModal").hidden = false;
  }

  function openMasterCheatModal() {
    document.getElementById("cheatModalEyebrow").textContent = "MASTER CHEAT SHEET · BAB 1 – 25";
    document.getElementById("cheatModalTitle").textContent = "Master Rumus Cepat N5: Partikel, Konjugasi 6 Bentuk, & Pola Kritis";
    const masterCs = {
      takeaway: "Peta lengkap partikel inti, 6 bentuk konjugasi kata kerja (ます形[けい]・て形[けい]・ない形[けい]・辞書形[じしょけい]・た形[けい]・普通形[ふつうけい]), dan pola kritis Bab 1–25. Buka Rumus Cepat tiap bab untuk rincian khusus bab tersebut.",
      tables: [
        {
          heading: "1. Peta Partikel Inti Bab 1–25",
          headers: ["Partikel", "Rumus", "Fungsi Utama", "Contoh & Romaji"],
          rows: [
            [
              "は (wa)",
              "[Topik / Subjek] ＋ は ＋ [Keterangan / Predikat]",
              "Penanda topik kalimat; juga dipakai untuk menekankan objek atau kontras.",
              "わたしは 学生[がくせい]です。 (Watashi wa gakusei desu. = Saya adalah pelajar.)"
            ],
            [
              "が (ga)",
              "[Objek Suka / Bisa / Ada] ＋ が ＋ 好[す]きです・できます・あります・います",
              "Penanda objek perasaan/kemampuan/keberadaan dan subjek pada anak kalimat.",
              "音楽[おんがく]が 好[す]きです。 (Ongaku ga suki desu. = Suka musik.) · 会議室[かいぎしつ]に 机[つくえ]が あります。 (Kaigishitsu ni tsukue ga arimasu. = Di ruang rapat ada meja.)"
            ],
            [
              "を (o)",
              "[Objek Langsung] ＋ を ＋ [Kata Kerja Aksi] · [Tempat Keluar/Lewat] ＋ を ＋ 出[で]ます",
              "Penanda objek langsung kata kerja transitif serta titik keluar atau tempat yang dilalui.",
              "ご飯[はん]を 食[た]べます。 (Gohan o tabemasu. = Makan nasi.) · 部屋[へや]を 出[で]ます。 (Heya o demasu. = Keluar dari kamar.)"
            ],
            [
              "に (ni)",
              "[Jam / Tanggal Spesifik] ＋ に · [Lokasi Keberadaan / Tujuan Masuk / Penerima] ＋ に",
              "Titik waktu pasti, tempat keberadaan (あります/います), tujuan masuk, dan penerima.",
              "6時[ろくじ]に 起[お]きます。 (Roku-ji ni okimasu. = Bangun jam 6.) · 友[とも]だちに 本[ほん]を あげます。 (Tomodachi ni hon o agemasu. = Memberi buku kepada teman.)"
            ],
            [
              "で (de)",
              "[Tempat Aksi] ＋ で · [Alat / Transportasi / Bahasa] ＋ で",
              "Lokasi terjadinya aksi aktif, sarana transportasi, alat bantu, dan bahasa yang digunakan.",
              "食堂[しょくどう]で 昼[ひる]ごはんを 食[た]べます。 (Shokudou de hirugohan o tabemasu. = Makan siang di kantin.) · 電車[でんしゃ]で 行[い]きます。 (Densha de ikimasu. = Pergi naik kereta.)"
            ],
            [
              "へ (e)",
              "[Tempat Tujuan] ＋ へ ＋ 行[い]きます・来[き]ます・帰[かえ]ります",
              "Penanda arah pergerakan menuju tempat tujuan.",
              "日本[にほん]へ 行[い]きます。 (Nihon e ikimasu. = Pergi ke Jepang.) · うちへ 帰[かえ]ります。 (Uchi e kaerimasu. = Pulang ke rumah.)"
            ],
            [
              "と (to)",
              "[Kata Benda] ＋ と ＋ [Kata Benda] · [Orang] ＋ と ＋ [Kata Kerja] · [Kalimat] ＋ と ＋ 思[おも]います・言[い]います",
              "Penghubung benda lengkap (dan), partner aksi (bersama), serta penanda isi pikiran/kutipan.",
              "友[とも]だちと 映画[えいが]を 見[み]ます。 (Tomodachi to eiga o mimasu. = Menonton film bersama teman.) · 明日[あした]は 雨[あめ]だと 思[おも]います。 (Ashita wa ame da to omoimasu. = Saya rasa besok hujan.)"
            ],
            [
              "から・まで・までに",
              "[Titik Awal] ＋ から ＋ [Titik Akhir] ＋ まで · [Batas Waktu] ＋ までに ＋ [Aksi Selesai]",
              "から (mulai dari), まで (berlangsung terus sampai), までに (paling lambat sebelum batas waktu).",
              "9時[くじ]から 5時[ごじ]まで 働[はたら]きます。 (Ku-ji kara go-ji made hatarakimasu. = Bekerja dari jam 9 sampai jam 5.) · 金曜日[きんようび]までに レポートを 出[だ]します。 (Kinyoubi made ni repooto o dashimasu. = Mengumpulkan laporan paling lambat Jumat.)"
            ]
          ]
        },
        {
          heading: "2. Peta Lengkap 6 Bentuk Kata Kerja N5",
          headers: [
            "Bentuk Kata Kerja",
            "Rumus Konjugasi (Golongan 1 · Golongan 2 · Golongan 3)",
            "Contoh Golongan 1 (Normal · い → わ · 行[い]って · あります)",
            "Contoh Golongan 2 & Golongan 3 (食[た]べます · します · 来[き]ます)"
          ],
          rows: [
            [
              "ます形[けい] (Bentuk Sopan)",
              "Golongan 1: [Akar bunyi -i] ＋ ます\nGolongan 2: [Akar bunyi -e / khusus -i] ＋ ます\nGolongan 3: します · 来[き]ます",
              "書[か]きます (kakimasu) · 飲[の]みます (nomimasu) · 買[か]います (kaimasu) · 行[い]きます (ikimasu) · あります (arimasu)",
              "Golongan 2: 食[た]べます (tabemasu) · 見[み]ます (mimasu)\nGolongan 3: します (shimasu) · 来[き]ます (kimasu)"
            ],
            [
              "て形[けい] (Bentuk -Te)",
              "Golongan 1: い・ち・り → って · み・び・に → んで · き → いて · ぎ → いで · し → して (khusus 行[い]きます → 行[い]って)\nGolongan 2: [Akar buang ます] ＋ て\nGolongan 3: し ＋ て · 来[き] ＋ て",
              "書[か]いて (kaite) · 飲[の]んで (nonde) · 買[か]って (katte) · 行[い]って (itte) · あって (atte)",
              "Golongan 2: 食[た]べて (tabete) · 見[み]て (mite)\nGolongan 3: して (shite) · 来[き]て (kite)"
            ],
            [
              "ない形[けい] (Bentuk -Nai)",
              "Golongan 1: [Bunyi -i → -a] ＋ ない (khusus い → わ ＋ ない · あります → ない)\nGolongan 2: [Akar buang ます] ＋ ない\nGolongan 3: し ＋ ない · 来[こ] ＋ ない",
              "書[か]かない (kakanai) · 飲[の]まない (nomanai) · 買[か]わない (kawanai) · 行[い]かない (ikanai) · ない (nai)",
              "Golongan 2: 食[た]べない (tabenai) · 見[み]ない (minai)\nGolongan 3: しない (shinai) · 来[こ]ない (konai)"
            ],
            [
              "辞書形[じしょけい] (Bentuk Kamus)",
              "Golongan 1: [Bunyi -i → -u]\nGolongan 2: [Akar buang ます] ＋ る\nGolongan 3: する · 来[く]る",
              "書[か]く (kaku) · 飲[の]む (nomu) · 買[か]う (kau) · 行[い]く (iku) · ある (aru)",
              "Golongan 2: 食[た]べる (taberu) · 見[み]る (miru)\nGolongan 3: する (suru) · 来[く]る (kuru)"
            ],
            [
              "た形[けい] (Bentuk -Ta)",
              "Golongan 1: Ikuti pola て形[けい], ganti て → た · で → だ (khusus 行[い]きます → 行[い]った)\nGolongan 2: [Akar buang ます] ＋ た\nGolongan 3: し ＋ た · 来[き] ＋ た",
              "書[か]いた (kaita) · 飲[の]んだ (nonda) · 買[か]った (katta) · 行[い]った (itta) · あった (atta)",
              "Golongan 2: 食[た]べた (tabeta) · 見[み]た (mita)\nGolongan 3: した (shita) · 来[き]た (kita)"
            ],
            [
              "普通形[ふつうけい] (Bentuk Biasa)",
              "Positif Kini: 辞書形[じしょけい] · Negatif Kini: ない形[けい]\nPositif Lampau: た形[けい] · Negatif Lampau: [Akar bentuk ない buang い] ＋ かった",
              "買[か]う・買[か]わない・買[か]った・買[か]わなかった (kau / kawanai / katta / kawanakatta) · ある・ない・あった・なかった (aru / nai / atta / nakatta)",
              "Golongan 2: 食[た]べる・食[た]べない・食[た]べた・食[た]べなかった (taberu / tabenai / tabeta / tabenakatta)\nGolongan 3: する・しない・した・しなかった (suru / shinai / shita / shinakatta) · 来[く]る・来[こ]ない・来[き]た・来[こ]なかった (kuru / konai / kita / konakatta)"
            ]
          ]
        },
        {
          heading: "3. Pola Kritis & Pembeda Utama Bab 11–25",
          headers: ["Pola & Bab", "Rumus", "Fungsi & Pembeda Utama", "Contoh & Romaji"],
          rows: [
            [
              "ほしい ／ ～たい (Bab 13)",
              "[Kata Benda] ＋ が ＋ ほしいです\n[Kata Kerja tanpa ます] ＋ たいです",
              "ほしい menyatakan ingin benda (partikel が). ～たい menyatakan ingin melakukan aksi (partikel を atau が; bentuk negatif ～たくないです).",
              "車[くるま]が ほしいです。 (Kuruma ga hoshii desu. = Saya ingin mobil.) · 日本[にほん]へ 行[い]きたいです。 (Nihon e ikitai desu. = Saya ingin pergi ke Jepang.)"
            ],
            [
              "～ても いい ／ ～ては いけない (Bab 15)",
              "[Kata Kerja bentuk て] ＋ も ＋ いいです\n[Kata Kerja bentuk て] ＋ は ＋ いけません",
              "～ても いいです = boleh atau meminta izin. ～ては いけません = dilarang atau tidak boleh dilakukan.",
              "写真[しゃしん]を 撮[と]っても いいですか。 (Shashin o totte mo ii desu ka. = Bolehkah saya memotret?) · ここで 吸[す]っては いけません。 (Koko de sutte wa ikemasen. = Dilarang merokok di sini.)"
            ],
            [
              "～なければ なりません ／ ～なくても いいです (Bab 17)",
              "[Kata Kerja bentuk ない buang い] ＋ ければ ＋ なりません\n[Kata Kerja bentuk ない buang い] ＋ くても ＋ いいです",
              "～なければ なりません = harus dilakukan. ～なくても いいです = tidak perlu dilakukan (jawaban negatif untuk pertanyaan keharusan).",
              "薬[くすり]を 飲[の]まなければ なりません。 (Kusuri o nomanakereba narimasen. = Harus minum obat.) · 明日[あした] 来[こ]なくても いいです。 (Ashita konakute mo ii desu. = Besok tidak perlu datang.)"
            ],
            [
              "あげます ／ もらいます ／ くれます (Bab 7 & 24)",
              "[Penerima] ＋ に ＋ あげます\n[Pemberi] ＋ に／から ＋ もらいます\n[Orang] ＋ は／が ＋ わたしに ＋ くれます",
              "あげます = memberi kepada orang lain. もらいます = menerima dari orang lain. くれます = orang lain memberi kepada saya atau keluarga saya (juga pada ～て くれます).",
              "友[とも]だちに 花[はな]を あげました。 (Tomodachi ni hana o agemashita. = Saya memberi bunga kepada teman.) · 母[はは]が わたしに セーターを くれました。 (Haha ga watashi ni seetaa o kuremashita. = Ibu memberi saya sweter.) · 佐藤[さとう]さんが 教[おし]えて くれました。 (Satou-san ga oshiete kuremashita. = Saudara Satou mengajari saya.)"
            ],
            [
              "辞書形[じしょけい] ／ た形[けい] ＋ とき (Bab 23)",
              "[Kata Kerja bentuk kamus] ＋ とき ＋ [Kalimat Utama]\n[Kata Kerja bentuk た] ＋ とき ＋ [Kalimat Utama]",
              "辞書形[じしょけい] ＋ とき = sebelum aksi selesai atau saat hendak melakukan. た形[けい] ＋ とき = sesudah aksi selesai atau setelah tiba.",
              "国[くに]へ 帰[かえ]る とき、お土産[みやげ]を 買[か]います。 (Kuni e kaeru toki, omiyage o kaimasu. = Saat hendak pulang ke negara asal, saya membeli oleh-oleh.) · 国[くに]へ 帰[かえ]った とき、写真[しゃしん]を 見[み]せます。 (Kuni e kaetta toki, shashin o misemasu. = Setelah pulang ke negara asal, saya memperlihatkan foto.)"
            ],
            [
              "～と ／ ～たら ／ ～ても (Bab 23 & 25)",
              "[Kata Kerja bentuk kamus / bentuk ない] ＋ と\n[Kata Kerja bentuk た] ＋ ら\n[Kata Kerja bentuk て] ＋ も",
              "～と = akibat pasti/alami/mesin/arah jalan (tanpa perintah atau ajakan). ～たら = pengandaian umum kalau/jika/setelah (bebas perintah/ajakan). ～ても = kontras walaupun/meskipun.",
              "右[みぎ]へ 曲[ま]がると、駅[えき]が あります。 (Migi e magaru to, eki ga arimasu. = Kalau belok kanan, ada stasiun.) · 雨[あめ]が 降[ふ]ったら、出[で]かけません。 (Ame ga futtara, dekakemasen. = Kalau hujan turun, saya tidak keluar.) · 高[たか]くても、買[か]います。 (Takakute mo, kaimasu. = Walaupun mahal, saya akan beli.)"
            ]
          ]
        }
      ]
    };
    document.getElementById("cheatModalBody").innerHTML = buildCheatSheetTablesHtml(masterCs);
    document.getElementById("cheatModal").hidden = false;
  }

  function closeCheatModal() {
    document.getElementById("cheatModal").hidden = true;
  }

  // ===== MODAL PROFIL, AUDIO JEPANG, MODE, & BACKUP JSON =====
  function openProfileModal(noticeMsg) {
    if (typeof noticeMsg === "string") state.profileFeedbackMsg = noticeMsg;
    else state.profileFeedbackMsg = "";
    state.confirmResetArmed = false;
    detectJaVoices();
    document.getElementById("profileModal").hidden = false;
    renderProfileModalBody();
  }

  function closeProfileModal() {
    document.getElementById("profileModal").hidden = true;
    state.confirmResetArmed = false;
  }

  function refreshActiveView() {
    updateTopProfileLabel();
    applyRomajiState();
    renderSidebar();
    if (state.view === "overview") renderOverview();
    else if (state.view === "chapter") renderChapterView();
    else if (state.view === "kana") renderKanaView();
    else if (state.view === "kotoba") renderKotobaView();
    else if (state.view === "references") renderReferencesView();
    else if (state.view === "final_exam") renderFinalExamView();
    else if (state.view === "fondasi") renderFondasiView();
    else if (state.view === "mensetsu") openReferences("mensetsu", "materi", { fromHistory: true });
    else if (state.view === "stats") renderStatsView();
    else if (state.view === "kaiwa_casual") renderKaiwaCasualView();
  }

  function renderProfileModalBody() {
    const body = document.getElementById("profileModalBody");
    const prof = activeProfile();
    ensureProfileKotoba(prof);
    const teman = isTemanMode();
    const masteredBab = ALL_CHAPTERS.filter((c) => isMastered(c.num)).length;
    const doneRef = REFERENCES.filter((r) => prof.refs[r.id] && prof.refs[r.id].bestPct >= 80).length;
    const kanaBest = prof.kana && prof.kana.all ? `${prof.kana.all.bestPct}%` : "0%";
    const finalBest = prof.finalExam ? `${prof.finalExam.bestPct}%` : "-";
    const wrongTotal = getTotalWrongCount();
    const allKotobaCount = getAllKotoba().length;
    const kotobaBabTuntas = ALL_CHAPTERS.filter((c) => prof.kotoba.chapterScores[c.num] && prof.kotoba.chapterScores[c.num].bestPct >= 80).length;
    const recallAchModal = getRecallAchSummary(prof);
    const allProfiles = Object.values(profileStore.profiles);

    const voiceNote = state.hasJaVoice === false
      ? "⚠️ Sistem perangkat ini belum melaporkan paket suara Jepang (`ja-JP`). Coba aktifkan Google Text-to-Speech Bahasa Jepang atau buka di Chrome Android / HP / Windows / macOS."
      : "✓ Web Speech API (`ja-JP`) siap dipakai langsung tanpa mengunduh audio eksternal.";

    body.innerHTML = `
      ${state.profileFeedbackMsg ? `<div class="cheatsheet-takeaway">${esc(state.profileFeedbackMsg)}</div>` : ""}

      <section class="profile-section">
        <h3>1. Ringkasan Skor Tersimpan (${esc(prof.name)})</h3>
        <div class="stat-mini-grid">
          <div class="stat-mini-box">
            <span class="stat-mini-val">${masteredBab}/25</span>
            <span class="stat-mini-lbl">Bab Tuntas (≥80%)</span>
          </div>
          <div class="stat-mini-box">
            <span class="stat-mini-val">${kotobaBabTuntas}/25 · ✍️ ${recallAchModal.babTuntasCount}/25</span>
            <span class="stat-mini-lbl">ABCD (${prof.kotoba.masteredIds.length}/${allKotobaCount}) · Isian 🏅 ${recallAchModal.unlockedCount}/${recallAchModal.totalAchievements}</span>
          </div>
          <div class="stat-mini-box">
            <span class="stat-mini-val">${esc(kanaBest)} · ${doneRef}/${REFERENCES.length}</span>
            <span class="stat-mini-lbl">Kana &amp; Ref Tuntas</span>
          </div>
          <div class="stat-mini-box">
            <span class="stat-mini-val">${esc(finalBest)}</span>
            <span class="stat-mini-lbl">Tes Akhir · ${wrongTotal} Salah</span>
          </div>
        </div>
        <p style="font-size: 12.5px; color: var(--color-ink-muted);">
          Saat web ini dibuka lewat Netlify/browser masing-masing, setiap HP atau laptop teman otomatis punya ruang <code>localStorage</code> sendiri — skor tidak akan saling tercampur!
        </p>
      </section>

      <section class="profile-section">
        <h3>2. Ubah Nama, Ganti, &amp; Tambah Profil Lokal</h3>
        <form class="profile-create-row" id="renameProfileForm" style="margin-bottom:10px;">
          <input type="text" class="profile-input" id="renameProfileInput" maxlength="30" value="${esc(prof.name)}" placeholder="Ubah nama profil aktif...">
          <button type="submit" class="btn-secondary">✏️ Ubah Nama</button>
        </form>
        <div class="profile-list">
          ${allProfiles.map((p) => {
            const isAct = p.id === prof.id;
            const babCnt = Object.keys(p.chapters || {}).length;
            return `
              <div class="profile-item ${isAct ? "is-active" : ""}">
                <div>
                  <strong>${esc(p.name)}</strong> ${isAct ? '<span class="zone-pill zone-green">Aktif</span>' : ""}
                  <div style="font-size: 12px; color: var(--color-ink-muted);">
                    ${isDiagnosticUnlocked() && p.userMode === "perbaikan" ? "Mode Diagnostik Pribadi · " : ""}${babCnt} bab tersimpan
                  </div>
                </div>
                <div style="display:flex; gap:6px;">
                  ${!isAct ? `<button type="button" class="pill-btn pill-btn-accent" data-switch-prof="${esc(p.id)}">Pakai Profil Ini</button>` : ""}
                  ${allProfiles.length > 1 && !isAct ? `<button type="button" class="pill-btn" data-del-prof="${esc(p.id)}">Hapus</button>` : ""}
                </div>
              </div>
            `;
          }).join("")}
        </div>
        <form class="profile-create-row" id="createProfileForm">
          <input type="text" class="profile-input" id="newProfileName" maxlength="30" placeholder="Nama teman / profil baru (mis. Budi)">
          <button type="submit" class="btn-primary">+ Buat Profil (0% Bersih)</button>
        </form>
      </section>

      <section class="profile-section">
        <h3>3. Pengaturan Audio Jepang (🔊), Suara Pria/Wanita, &amp; Romaji</h3>
        <div class="mode-switch-btns">
          <button type="button" class="pill-btn ${state.speechRate === 0.75 ? "pill-btn-accent" : ""}" data-rate="0.75">
            🐢 0.75× Lambat (Pemula)
          </button>
          <button type="button" class="pill-btn ${state.speechRate === 1.0 ? "pill-btn-accent" : ""}" data-rate="1.0">
            🐇 1.0× Normal Jepang
          </button>
          <button type="button" class="pill-btn ${state.voiceSwapGender ? "pill-btn-accent" : ""}" id="btnSwapVoiceGender">
            ${state.voiceSwapGender ? "⇄ Suara Ditukar (Aktif)" : "⇄ Tukar Suara Pria ↔ Wanita"}
          </button>
          <button type="button" class="btn-secondary" id="btnTestVoiceMale">
            👨🔊 Tes Pria #1
          </button>
          <button type="button" class="btn-secondary" id="btnTestVoiceMale2">
            👨🔊 Tes Pria #2
          </button>
          <button type="button" class="btn-secondary" id="btnTestVoiceFemale">
            👩🔊 Tes Wanita
          </button>
          <button type="button" class="pill-btn ${state.showRomaji ? "pill-btn-accent" : ""}" id="btnModalRomaji">
            Romaji: ${state.showRomaji ? "ON" : "OFF"}
          </button>
        </div>
        ${(() => {
          const jaVoices = getJapaneseVoiceList();
          const buildOpts = (curUri) => [
            `<option value=""${!curUri ? " selected" : ""}>Otomatis (3-Layer Router)</option>`,
            ...jaVoices.map((v) => {
              const key = voiceKeyOf(v);
              return `<option value="${esc(key)}"${curUri === key ? " selected" : ""}>${esc(v.name || key)}${v.lang ? ` (${esc(v.lang)})` : ""}</option>`;
            })
          ].join("");
          return `
            <div class="voice-select-grid">
              <label class="voice-select-field">
                <span>Pilih Suara Pria (Opsional)</span>
                <select class="voice-select" id="selVoiceMale">${buildOpts(state.voiceMaleURI)}</select>
              </label>
              <label class="voice-select-field">
                <span>Pilih Suara Wanita (Opsional)</span>
                <select class="voice-select" id="selVoiceFemale">${buildOpts(state.voiceFemaleURI)}</select>
              </label>
            </div>
          `;
        })()}
        <p style="font-size: 12.5px; color: var(--color-ink-muted); margin-top:8px;">${esc(voiceNote)}</p>
        <p style="font-size: 12px; color: var(--color-ink-subtle); margin-top:4px;">${esc(describeVoiceRouterStatus())}</p>
      </section>

      <section class="profile-section">
        <h3>4. ${isDiagnosticUnlocked() ? "Mode Belajar &amp; " : ""}Cadangan Data (.json)</h3>
        ${isDiagnosticUnlocked() ? `
          <div class="mode-switch-btns">
            <button type="button" class="pill-btn ${teman ? "pill-btn-accent" : ""}" data-set-mode="teman">
              🌱 Tampilan Normal (Bab 1–25)
            </button>
            <button type="button" class="pill-btn ${!teman ? "pill-btn-accent" : ""}" data-set-mode="perbaikan">
              🩺 Mode Diagnostik Pribadi
            </button>
          </div>
        ` : ""}
        <div class="mode-switch-btns">
          <button type="button" class="btn-secondary" id="btnExportJson">⬇️ Download Backup Skor (.json)</button>
          <button type="button" class="btn-secondary" id="btnImportJsonTrigger">⬆️ Import Backup Skor (.json)</button>
          <input type="file" id="importJsonInput" accept=".json,application/json" hidden>
          ${!state.confirmResetArmed
            ? `<button type="button" class="pill-btn chip-red" id="btnArmReset">🗑️ Reset Skor Profil Ini</button>`
            : `<button type="button" class="btn-primary" id="btnConfirmReset">⚠️ Klik Lagi: Konfirmasi Hapus Skor ${esc(prof.name)}</button>`
          }
        </div>
      </section>
    `;

    body.querySelectorAll("[data-switch-prof]").forEach((btn) => {
      btn.addEventListener("click", () => {
        profileStore.activeId = btn.dataset.switchProf;
        state.sortMode = isTemanMode() ? "book" : "priority";
        persistProfiles();
        persistPrefs();
        state.profileFeedbackMsg = `✓ Beralih ke profil "${activeProfile().name}".`;
        refreshActiveView();
        renderProfileModalBody();
      });
    });

    body.querySelectorAll("[data-del-prof]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.delProf;
        if (id !== profileStore.activeId && profileStore.profiles[id]) {
          const removedName = profileStore.profiles[id].name;
          delete profileStore.profiles[id];
          persistProfiles();
          state.profileFeedbackMsg = `Profil "${removedName}" dihapus.`;
          renderProfileModalBody();
        }
      });
    });

    const renameForm = document.getElementById("renameProfileForm");
    if (renameForm) {
      renameForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const input = document.getElementById("renameProfileInput");
        const nextName = (input && input.value ? input.value : "").trim();
        if (!nextName || nextName === activeProfile().name) return;
        activeProfile().name = nextName;
        persistProfiles();
        updateTopProfileLabel();
        state.profileFeedbackMsg = `✓ Nama profil diubah menjadi "${nextName}".`;
        refreshActiveView();
        renderProfileModalBody();
      });
    }

    document.getElementById("createProfileForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const input = document.getElementById("newProfileName");
      const name = (input.value || "").trim();
      if (!name) return;
      const newId = `p_${Date.now()}`;
      profileStore.profiles[newId] = createEmptyProfile(newId, name, "teman");
      profileStore.activeId = newId;
      state.sortMode = "book";
      persistProfiles();
      persistPrefs();
      state.profileFeedbackMsg = `✓ Profil baru "${name}" (0% bersih) dibuat & diaktifkan!`;
      refreshActiveView();
      renderProfileModalBody();
    });

    body.querySelectorAll("[data-rate]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.speechRate = Number(btn.dataset.rate) === 0.75 ? 0.75 : 1.0;
        persistPrefs();
        state.profileFeedbackMsg = `✓ Kecepatan audio disetel ke ${state.speechRate}×.`;
        refreshActiveView();
        renderProfileModalBody();
      });
    });

    const btnSwapGender = document.getElementById("btnSwapVoiceGender");
    if (btnSwapGender) {
      btnSwapGender.addEventListener("click", () => {
        state.voiceSwapGender = !state.voiceSwapGender;
        state.kaiwaLastError = "";
        persistPrefs();
        state.profileFeedbackMsg = state.voiceSwapGender
          ? "✓ Suara Pria ↔ Wanita ditukar."
          : "✓ Pengaturan tukar suara dikembalikan normal.";
        refreshActiveView();
        renderProfileModalBody();
      });
    }

    const selMale = document.getElementById("selVoiceMale");
    if (selMale) {
      selMale.addEventListener("change", () => {
        state.voiceMaleURI = selMale.value || "";
        state.kaiwaLastError = "";
        persistPrefs();
        state.profileFeedbackMsg = state.voiceMaleURI
          ? "✓ Suara Pria diatur secara manual."
          : "✓ Suara Pria dikembalikan ke Otomatis.";
        refreshActiveView();
        renderProfileModalBody();
      });
    }

    const selFemale = document.getElementById("selVoiceFemale");
    if (selFemale) {
      selFemale.addEventListener("change", () => {
        state.voiceFemaleURI = selFemale.value || "";
        state.kaiwaLastError = "";
        persistPrefs();
        state.profileFeedbackMsg = state.voiceFemaleURI
          ? "✓ Suara Wanita diatur secara manual."
          : "✓ Suara Wanita dikembalikan ke Otomatis.";
        refreshActiveView();
        renderProfileModalBody();
      });
    }

    const btnTestMale = document.getElementById("btnTestVoiceMale");
    if (btnTestMale) {
      btnTestMale.addEventListener("click", (e) => {
        speakJapanese("はじめまして。山田です。よろしく おねがいします。", e.currentTarget, { gender: "male", roleSlot: 0 });
      });
    }
    const btnTestMale2 = document.getElementById("btnTestVoiceMale2");
    if (btnTestMale2) {
      btnTestMale2.addEventListener("click", (e) => {
        speakJapanese("はじめまして。マイク・ミラーです。アメリカから 来ました。", e.currentTarget, { gender: "male", roleSlot: 1 });
      });
    }
    const btnTestFemale = document.getElementById("btnTestVoiceFemale");
    if (btnTestFemale) {
      btnTestFemale.addEventListener("click", (e) => {
        speakJapanese("おはよう ございます。佐藤 けい子です。どうぞ よろしく。", e.currentTarget, { gender: "female", roleSlot: 0 });
      });
    }

    document.getElementById("btnModalRomaji").addEventListener("click", () => {
      state.showRomaji = !state.showRomaji;
      applyRomajiState();
      persistPrefs();
      renderProfileModalBody();
    });

    body.querySelectorAll("[data-set-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeProfile().userMode = btn.dataset.setMode;
        state.sortMode = isTemanMode() ? "book" : "priority";
        persistProfiles();
        persistPrefs();
        state.profileFeedbackMsg = `✓ Mode tampilan diubah ke ${isTemanMode() ? "Mode Teman (Bersih)" : "Mode Diagnostik 47/100"}.`;
        refreshActiveView();
        renderProfileModalBody();
      });
    });

    document.getElementById("btnExportJson").addEventListener("click", () => {
      const payload = {
        app: "Minna no Nihongo I Studio",
        version: 3,
        exportedAt: new Date().toISOString(),
        profile: activeProfile(),
        prefs: {
          showRomaji: state.showRomaji,
          speechRate: state.speechRate,
          sortMode: state.sortMode,
          kotobaEmojiSize: state.kotobaEmojiSize,
          kotobaRomajiMode: state.kotobaRomajiMode,
          kotobaQuizCount: state.kotobaQuizCount,
          kotobaRecallCount: sanitizeKotobaRecallCount(state.kotobaRecallCount),
          kotobaPreferRare: Boolean(state.kotobaPreferRare),
          kotobaQuizEmojiOnId2Jp: Boolean(state.kotobaQuizEmojiOnId2Jp),
          kotobaBatchSize: state.kotobaBatchSize,
          kotobaBatchByScope: state.kotobaBatchByScope,
          kotobaAutoRequeue: state.kotobaAutoRequeue,
          kotobaAutoAudio: state.kotobaAutoAudio,
          voiceSwapGender: Boolean(state.voiceSwapGender),
          voiceMaleURI: state.voiceMaleURI || "",
          voiceFemaleURI: state.voiceFemaleURI || "",
          finalSetup: sanitizeFinalSetup(state.finalSetup)
        }
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `minna-progres-${activeProfile().name.toLowerCase().replace(/[^a-z0-9]+/g, "-") || "backup"}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      state.profileFeedbackMsg = "✓ File cadangan .json berhasil diunduh.";
      renderProfileModalBody();
    });

    const importInput = document.getElementById("importJsonInput");
    document.getElementById("btnImportJsonTrigger").addEventListener("click", () => importInput.click());
    importInput.addEventListener("change", () => {
      const file = importInput.files && importInput.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const data = JSON.parse(String(reader.result || "{}"));
          const clean = typeof validateAndSanitizeN5Import === "function"
            ? validateAndSanitizeN5Import(data)
            : null;
          if (!clean) {
            throw new Error("Format tidak valid");
          }
          const cur = activeProfile();
          cur.chapters = clean.chapters;
          cur.kana = clean.kana;
          cur.refs = clean.refs;
          cur.kotoba = clean.kotoba;
          ensureProfileKotoba(cur);
          cur.finalExam = clean.finalExam;
          cur.wrongBank = clean.wrongBank;
          cur.seenBankIds = clean.seenBankIds;
          cur.seenBankCounts = clean.seenBankCounts;
          ensureSeenBankCounts(cur);
          cur.history = clean.history;
          cur.kaiwa = clean.kaiwa;
          cur.choukai = clean.choukai;
          cur.dokkai = clean.dokkai;
          cur.jftHistory = clean.jftHistory;
          cur.jftSeenCounts = clean.jftSeenCounts;
          cur.finalSeenCounts = clean.finalSeenCounts;
          cur.mensetsu = clean.mensetsu;
          cur.kanaProgress = clean.kanaProgress;
          if (typeof ensureExtendedProfileFields === "function") ensureExtendedProfileFields(cur);
          if (clean.userMode === "perbaikan" || clean.userMode === "teman") {
            cur.userMode = clean.userMode;
          }
          if (data.prefs && typeof data.prefs === "object") {
            if (typeof data.prefs.showRomaji === "boolean") state.showRomaji = data.prefs.showRomaji;
            if (data.prefs.speechRate === 0.75 || data.prefs.speechRate === 1.0) state.speechRate = data.prefs.speechRate;
            if (["large", "normal", "off"].includes(data.prefs.kotobaEmojiSize)) state.kotobaEmojiSize = data.prefs.kotobaEmojiSize;
            if (["on", "back", "off"].includes(data.prefs.kotobaRomajiMode)) state.kotobaRomajiMode = data.prefs.kotobaRomajiMode;
            if (data.prefs.kotobaQuizCount) state.kotobaQuizCount = clampKotobaQuizCount(data.prefs.kotobaQuizCount);
            if (data.prefs.kotobaRecallCount !== undefined) state.kotobaRecallCount = sanitizeKotobaRecallCount(data.prefs.kotobaRecallCount);
            if (typeof data.prefs.kotobaPreferRare === "boolean") state.kotobaPreferRare = data.prefs.kotobaPreferRare;
            if (typeof data.prefs.kotobaQuizEmojiOnId2Jp === "boolean") state.kotobaQuizEmojiOnId2Jp = data.prefs.kotobaQuizEmojiOnId2Jp;
            if (data.prefs.kotobaBatchSize) state.kotobaBatchSize = sanitizeKotobaBatchSize(data.prefs.kotobaBatchSize);
            if (data.prefs.kotobaBatchByScope) state.kotobaBatchByScope = sanitizeKotobaBatchByScope(data.prefs.kotobaBatchByScope);
            if (typeof data.prefs.kotobaAutoRequeue === "boolean") state.kotobaAutoRequeue = data.prefs.kotobaAutoRequeue;
            if (typeof data.prefs.kotobaAutoAudio === "boolean") state.kotobaAutoAudio = data.prefs.kotobaAutoAudio;
            if (typeof data.prefs.voiceSwapGender === "boolean") state.voiceSwapGender = data.prefs.voiceSwapGender;
            if (typeof data.prefs.voiceMaleURI === "string") state.voiceMaleURI = data.prefs.voiceMaleURI;
            if (typeof data.prefs.voiceFemaleURI === "string") state.voiceFemaleURI = data.prefs.voiceFemaleURI;
            if (data.prefs.finalSetup) state.finalSetup = sanitizeFinalSetup(data.prefs.finalSetup);
            persistPrefs();
          }
          persistProfiles();
          state.profileFeedbackMsg = `✓ Progres berhasil di-import ke profil "${cur.name}"!`;
          refreshActiveView();
          renderProfileModalBody();
        } catch {
          state.profileFeedbackMsg = "✕ Gagal membaca file backup .json. Pastikan file berasal dari tombol Download Backup.";
          renderProfileModalBody();
        }
      };
      reader.readAsText(file);
    });

    const btnArm = document.getElementById("btnArmReset");
    if (btnArm) {
      btnArm.addEventListener("click", () => {
        state.confirmResetArmed = true;
        renderProfileModalBody();
      });
    }
    const btnConfirm = document.getElementById("btnConfirmReset");
    if (btnConfirm) {
      btnConfirm.addEventListener("click", () => {
        const cur = activeProfile();
        cur.chapters = {};
        cur.kana = {};
        cur.refs = {};
        cur.kotoba = {
          masteredIds: [],
          reviewIds: [],
          bestStreak: 0,
          totalPlayed: 0,
          chapterScores: {},
          wrongIdsByScope: {},
          seenCounts: { quiz: {}, recall: {}, final: {} },
          recallMasteredIds: [],
          recallChapterScores: {},
          recallBestStreak: 0,
          recallTotalClean: 0
        };
        cur.finalExam = null;
        cur.wrongBank = {};
        cur.seenBankIds = {};
        cur.seenBankCounts = {};
        cur.history = [];
        cur.kaiwa = {};
        cur.choukai = {};
        cur.dokkai = {};
        cur.jftHistory = [];
        cur.jftSeenCounts = {};
        cur.finalSeenCounts = {};
        cur.mensetsu = { practicedIds: [], quizBest: null };
        cur.kanaProgress = { writtenKana: {}, writtenKanji: {}, kanjiRead: {}, townPos: {}, readingDone: {} };
        state.confirmResetArmed = false;
        persistProfiles();
        state.profileFeedbackMsg = `✓ Semua skor pada profil "${cur.name}" telah di-reset ke 0%.`;
        refreshActiveView();
        renderProfileModalBody();
      });
    }
  }

  return {
    openCheatModalForChapter,
    openMasterCheatModal,
    closeCheatModal,
    openProfileModal,
    closeProfileModal,
    refreshActiveView,
    renderProfileModalBody
  };
}
