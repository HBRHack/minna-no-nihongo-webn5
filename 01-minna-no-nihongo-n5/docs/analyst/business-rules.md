# Business Rules — Studio Minna no Nihongo I (JLPT N5)

Katalog aturan bisnis hasil ekstraksi `web/app.js`, `tools/*.mjs`, dan `web/sw.js` (Mode B: `Basis` + `Source` `file:line`, memakai blok ID dari `NUMBERING-LOG.md`).

---

## BAB-1: Profil, Preferensi & PWA (`BR-001` – `BR-050`)

### BR-001: Konsistensi Versi Cache Aset PWA
| Field | Value |
|-------|-------|
| **ID** | BR-001 |
| **Category** | Constraint (CON) |
| **Priority** | Must |
| **Status** | [x] Confirmed |
| **Source** | `web/sw.js:2-3`, `web/app.js:131`, `web/index.html:14-237` |
| **Basis** | `observed` |

- **Rule:** Seluruh penanda versi aset (`CACHE_VERSION`, `ASSET_VERSION`, dan query `?v=`) harus seragam saat pembaruan rilis agar Service Worker dan browser membuang cache lama.
- **When:** File JS/CSS/data di `web/` diperbarui dan dideploy.
- **Then:** `CACHE_NAME` baru (`mnn-n5-{CACHE_VERSION}`) diinstal dan `activate` menghapus seluruh cache key lama.
- **Else:** Browser atau Service Worker menyajikan skrip/data versi usang.
- **Related:** `UC-001`, `FR-002`, `FR-003`

### BR-002: Isolasi Multi-Profil & Batas Nama
| Field | Value |
|-------|-------|
| **ID** | BR-002 |
| **Category** | Validation (VAL) |
| **Priority** | Must |
| **Status** | [x] Confirmed |
| **Source** | `web/app.js:254-267,5700,5710-5718` |
| **Basis** | `observed` |

- **Rule:** Nama profil dipotong maksimal 32 karakter (`slice(0, 32)`), profil aktif tidak dapat dihapus, dan pembuatan profil baru wajib memakai `userMode = "teman"` (0% bersih).
- **When:** User membuat, mengganti, atau menghapus profil di modal Profil.
- **Then:** Profil baru dibuat dengan ID `p_${Date.now()}` dan diaktifkan otomatis.
- **Else:** Input kosong diabaikan (`if (!name) return`); tombol hapus disembunyikan pada profil aktif / profil tunggal.
- **Related:** `UC-002`, `FR-004`, `PROFILE`

### BR-003: Pembukaan Mode Diagnostik Tersembunyi
| Field | Value |
|-------|-------|
| **ID** | BR-003 |
| **Category** | Authorization (AUTH) |
| **Priority** | Could |
| **Status** | [x] Confirmed |
| **Source** | `web/app.js:439-450,5999-6012` |
| **Basis** | `observed` |

- **Rule:** Mode Diagnostik (`perbaikan`, menampilkan skor tes lama 47/100 & zona merah–hijau) terkunci secara default dan hanya terbuka jika query URL memuat `?diagnostik=1` atau judul modal profil diklik 5× berturut-turut.
- **When:** `isTemanMode()` dievaluasi saat render sidebar, overview, atau profil.
- **Then:** Selama `diagnosticUnlocked === false`, sistem memaksa tampilan Mode Teman (`true`).
- **Else:** Jika terbuka, pengguna dapat beralih antara mode `teman` dan `perbaikan`.
- **Related:** `UC-002`, `FR-004`, `FR-007`

### BR-004: Validasi Import Backup JSON Profil
| Field | Value |
|-------|-------|
| **ID** | BR-004 |
| **Category** | Validation (VAL) |
| **Priority** | Must |
| **Status** | [x] Confirmed |
| **Source** | `web/app.js:5853-5900` |
| **Basis** | `observed` |

- **Rule:** File backup `.json` yang di-import wajib berupa objek JSON yang memiliki properti `chapters` bertipe `object` (baik langsung maupun di dalam `data.profile`).
- **When:** Pengguna mengunggah file `.json` pada tombol Import Backup.
- **Then:** State `chapters`, `kana`, `refs`, `kotoba`, `finalExam`, `wrongBank`, `seenBankIds`, dan `prefs` (jika ada) ditimpa ke profil aktif lalu disimpan ke `localStorage`.
- **Else:** Menangkap error dan menampilkan pesan gagal membaca file backup tanpa merusak state aktif.
- **Related:** `UC-003`, `FR-005`, `PROFILE`

### BR-005: Konfirmasi Dua Langkah Reset Skor Profil
| Field | Value |
|-------|-------|
| **ID** | BR-005 |
| **Category** | Workflow (WF) |
| **Priority** | Should |
| **Status** | [x] Confirmed |
| **Source** | `web/app.js:5677-5680,5904-5929` |
| **Basis** | `observed` |

- **Rule:** Penghapusan seluruh skor profil aktif wajib melewati 2 klik (`btnArmReset` → `confirmResetArmed = true` → `btnConfirmReset`).
- **When:** Pengguna mengklik tombol Reset Skor Profil Ini.
- **Then:** Klik pertama hanya mengaktifkan tombol konfirmasi; klik kedua mengosongkan `chapters`, `kana`, `refs`, `kotoba`, `finalExam`, `wrongBank`, dan `seenBankIds`.
- **Else:** Menutup modal me-reset `confirmResetArmed = false` (`web/app.js:5520`).
- **Related:** `UC-004`, `FR-006`

---

## BAB-2: Navigasi, Modul & Materi (`BR-051` – `BR-100`)

### BR-051: Kriteria Ketuntasan Bab (`≥80%`)
| Field | Value |
|-------|-------|
| **ID** | BR-051 |
| **Category** | Calculation (CALC) |
| **Priority** | Must |
| **Status** | [x] Confirmed |
| **Source** | `web/app.js:538-540` |
| **Basis** | `observed` |

- **Rule:** Suatu bab dianggap **Tuntas (`isMastered`)** apabila skor terbaik kuis bab tersebut `bestPct >= 80`.
- **When:** Menghitung progres bar sidebar (`0 / 25 bab`), filter `done`/`todo`, dan rekomendasi `getNextChapter()`.
- **Then:** Bab masuk kategori tuntas (badge hijau).
- **Else:** Bab tetap berstatus belum tuntas.
- **Related:** `UC-005`, `FR-008`, `CHAPTER_PROGRESS`

### BR-052: Urutan Bab Berdasarkan Mode & Zona Prioritas
| Field | Value |
|-------|-------|
| **ID** | BR-052 |
| **Category** | Calculation (CALC) |
| **Priority** | Should |
| **Status** | [x] Confirmed |
| **Source** | `web/app.js:18-23,1084-1096` |
| **Basis** | `observed` |

- **Rule:** Pada Mode Teman atau `sortMode === "book"`, bab diurutkan menaik `1..25`; pada Mode Diagnostik `sortMode === "priority"`, bab diurutkan berdasarkan rank zona (`red:1 < orange:2 < amber:3 < green:4`) dengan Bab 17 diprioritaskan pertama dalam rank yang sama.
- **When:** `getSortedChapters()` dipanggil saat merender sidebar dan overview.
- **Then:** Mengembalikan salinan terurut `ALL_CHAPTERS`.
- **Else:** — (total fallback ke urutan `a.num - b.num`).
- **Related:** `UC-005`, `FR-008`

### BR-053: Penggabungan Utuh Modul Bab 17 dari Sumber Asli
| Field | Value |
|-------|-------|
| **ID** | BR-053 |
| **Category** | Constraint (CON) |
| **Priority** | Must |
| **Status** | [x] Confirmed |
| **Source** | `web/app.js:26-72`, `web/data/bab-17.js:1-10` |
| **Basis** | `observed` |

- **Rule:** Bab 17 tidak boleh diduplikasi ke `modul-11-16.js` atau `modul-18-25.js`; ia digabung saat boot dari `window.BAB17_DATA` via `mergeBab17FromOriginal()` dengan `isMergedBab17 = true` untuk mengaktifkan Lab Konjugasi & filter 4 tema.
- **When:** `app.js` menginisialisasi `ALL_CHAPTERS`.
- **Then:** `window.BAB17_DATA` di-wrap menjadi objek chapter bernomor `17`.
- **Else:** Jika `window.BAB17_DATA` tidak termuat, Bab 17 tidak muncul di daftar bab.
- **Related:** `UC-006`, `FR-010`

---

## BAB-3: Bank Soal, Kuis & Tes Akhir (`BR-101` – `BR-150`)

### BR-101: Sampling Kuis Bab Unseen-First (`15..25` Soal)
| Field | Value |
|-------|-------|
| **ID** | BR-101 |
| **Category** | Calculation (CALC) |
| **Priority** | Must |
| **Status** | [x] Confirmed |
| **Source** | `web/app.js:75-111` |
| **Basis** | `observed` |

- **Rule:** Jika bab memiliki bank soal (`ch.bankSize`), sesi standar mengambil ukuran target acak antara `15` (`QUIZ_SAMPLE_MIN`) sampai `25` (`QUIZ_SAMPLE_MAX`) dengan memprioritaskan ID soal yang belum ada di `seenBankIds[bab]`, baru melengkapi dari soal yang sudah pernah dilihat bila sisa `unseen` kurang.
- **When:** `pickSampleIndices(ch, mode)` dipanggil tanpa `mode === "all"`.
- **Then:** Menghasilkan daftar indeks acak unik anti-duplikat per sesi.
- **Else:** Jika `mode === "all"`, mengacak seluruh soal di bank bab tersebut.
- **Related:** `UC-008`, `FR-011`, `SEEN_BANK_ENTRY`

### BR-102: Syarat Penyimpanan Skor Kuis Bab (`saveQuizScore`)
| Field | Value |
|-------|-------|
| **ID** | BR-102 |
| **Category** | Workflow (WF) |
| **Priority** | Must |
| **Status** | [x] Confirmed |
| **Source** | `web/app.js:972-1031` |
| **Basis** | `observed` |

- **Rule:** Skor kuis hanya disimpan ke `profile.chapters[bab]` apabila sesi BUKAN mode pengulangan soal salah (`!quizIsWrongRetry`) DAN jumlah soal yang dikerjakan adalah set penuh (`total === ch.questions.length`) atau set sampling valid (`15..25`).
- **When:** Kuis selesai (`state.currentStep >= total`).
- **Then:** `bestPct` diperbarui dengan `Math.max(prev.bestPct, pct)` dan `attempts` bertambah 1.
- **Else:** Sesi drill wrong-bank atau filter subset (mis. Bab 17 per 1 tema) tidak menimpa skor resmi bab.
- **Related:** `UC-009`, `FR-012`

### BR-103: Pengelolaan Otomatis Wrong Bank
| Field | Value |
|-------|-------|
| **ID** | BR-103 |
| **Category** | Workflow (WF) |
| **Priority** | Must |
| **Status** | [x] Confirmed |
| **Source** | `web/app.js:955-970,1059-1077` |
| **Basis** | `observed` |

- **Rule:** Jawaban salah menambahkan `qId` ke `wrongBank[scopeKey]`; jawaban benar pada soal yang ada di `wrongBank` langsung menghapusnya; ID usang yang tak lagi ada di bank dibersihkan saat boot via `pruneBankWrongBank()`.
- **When:** Pengguna menjawab soal atau aplikasi boot (`init()`).
- **Then:** Daftar `wrongBank` selalu akurat dan hanya berisi soal aktif yang masih salah.
- **Else:** —
- **Related:** `UC-009`, `FR-012`

### BR-104: Batas Keras Konfigurasi Tes Akhir (`≤250`, `≤10/bab`)
| Field | Value |
|-------|-------|-------|
| **ID** | BR-104 |
| **Category** | Validation (VAL) |
| **Priority** | Must |
| **Status** | [x] Confirmed |
| **Source** | `web/app.js:132-133,4075-4128` |
| **Basis** | `observed` |

- **Rule:** Tes Akhir wajib memilih `≥1` bab dari `1..25`, kuota per bab `1..10` (`FINAL_MAX_PER_BAB`), total soal `1..250` (`FINAL_HARD_CAP`) dan `<= k * 10`, serta bila `timerMode === "per_q"` durasi harus `5..300` detik.
- **When:** `validateFinalSetup(setup)` dijalankan sebelum memulai ujian.
- **Then:** Menolak start jika `errors.length > 0` dan menampilkan seluruh pesan error.
- **Else:** `allocateFinalExamCounts()` membagi rata lalu mendistribusikan sisa secara acak tanpa melewati cap `10/bab`.
- **Related:** `UC-010`, `FR-013`, `FINAL_SETUP`

### BR-105: [inferred] Proteksi Keluar Sesi Tes Akhir Berjalan
| Field | Value |
|-------|-------|
| **ID** | BR-105 |
| **Category** | Workflow (WF) |
| **Priority** | Must |
| **Status** | [ ] Pending |
| **Source** | `web/app.js:3922-3952,6020-6046` |
| **Basis** | `inferred` (`web/app.js:3945` `guardFinalExamExit`) |

- **Rule:** `[inferred]` Navigasi keluar saat `finalPhase === "running"` harus dicegat oleh dialog konfirmasi (`exitExamModal` / `beforeunload`) agar progres ujian aktif tidak hilang tanpa sengaja.
- **When:** Pengguna mengklik menu topbar/mobile nav atau me-refresh tab saat Tes Akhir berjalan.
- **Then:** Memunculkan modal konfirmasi; bila dikonfirmasi keluar, timer dihentikan dan `finalSession` direset ke `null`.
- **Else:** Klik Stay melanjutkan ujian.
- **Related:** `UC-010`, `FR-013`

### BR-106: Integritas Bank Soal & Validator CLI (`validate-bank.mjs`)
| Field | Value |
|-------|-------|
| **ID** | BR-106 |
| **Category** | Validation (VAL) |
| **Priority** | Must |
| **Status** | [x] Confirmed |
| **Source** | `tools/validate-bank.mjs:20-24,66-140`, `BANK-SOAL-SPEC.md:78-89` |
| **Basis** | `observed` |

- **Rule:** Setiap `bab-XX.json` wajib berjumlah tepat `50` (Bab 1–6), `75` (Bab 8, 9, 13), atau `100` (Bab 7, 10–12, 14–25) soal `mcq` dengan `id` berurutan (`b{bab}-{nn}`), 4 opsi unik berkarakter Jepang, `prompt` unik per bab, serta pasangan `prompt||answer` unik secara global lintas 25 bab.
- **When:** `node tools/validate-bank.mjs --all` dijalankan sebelum/sesudah `build-bank.mjs`.
- **Then:** Exit code `0` bila seluruh aturan terpenuhi.
- **Else:** Exit code `1` dan mencetak daftar error maksimal 80 item.
- **Related:** `UC-011`, `FR-014`

---

## BAB-4: Kana, Kotoba & Referensi (`BR-151` – `BR-200`)

### BR-151: Filter & Skor Terpisah Kuis Kana
| Field | Value |
|-------|-------|
| **ID** | BR-151 |
| **Category** | Workflow (WF) |
| **Priority** | Should |
| **Status** | [x] Confirmed |
| **Source** | `web/app.js:2259-2281,977-988` |
| **Basis** | `observed` |

- **Rule:** Kuis Kana dapat difilter menjadi `all` (40), `hiragana`, `katakana`, `kembar`, atau `kata`, dan skor terbaik disimpan terpisah per set pada `profile.kana[kanaSet]`.
- **When:** `startKanaQuiz(setKey)` dan `saveQuizScore()` dijalankan.
- **Then:** Memperbarui `bestPct` & `attempts` pada `prof.kana[kKey]`.
- **Else:** —
- **Related:** `UC-012`, `FR-015`

### BR-152: Batas Gelombang & Auto-Requeue Flashcard Kotoba
| Field | Value |
|-------|-------|
| **ID** | BR-152 |
| **Category** | Workflow (WF) |
| **Priority** | Must |
| **Status** | [x] Confirmed |
| **Source** | `web/app.js:2651-2666,2760-2767` |
| **Basis** | `observed` |

- **Rule:** Pada mode `flip`, kartu yang belum dikuasai ditaruh sebelum yang sudah dikuasai, dibagi per ukuran gelombang (`5 | 10 | 15 | all`), dan kartu yang ditandai *perlu ulang* saat `kotobaAutoRequeue === true` disisipkan kembali 4 langkah di depan (`idx + 4`) maksimal 2 kali per sesi.
- **When:** `markKotobaCard(false)` dijalankan pada mode `flip`.
- **Then:** Kartu masuk `reviewIds` dan di-requeue ke `kotobaDeck` jika `cnt < 2`.
- **Else:** Jika `cnt >= 2`, kartu tidak lagi disisipkan ulang dalam sesi yang sama.
- **Related:** `UC-013`, `FR-016`, `KOTOBA_PROGRESS`

### BR-153: [inferred] Pengecualian Kata Simbol/Tanya pada Mode Recall Ketik
| Field | Value |
|-------|-------|
| **ID** | BR-153 |
| **Category** | Validation (VAL) |
| **Priority** | Should |
| **Status** | [ ] Pending |
| **Source** | `web/app.js:2646-2649,2672-2677` |
| **Basis** | `inferred` (`web/app.js:2647,2673` regex `/[。？?～~－]/`) |

- **Rule:** `[inferred]` Kotoba yang mengandung tanda baca/placeholder frasa (`。`, `？`, `～`, `－`) disaring keluar dari mode `recall` (ketik jawaban) dan dialihkan ke `mcq`/`emoji` pada mode `final` karena sulit diketik persis oleh user.
- **When:** Pool mode `recall` disusun atau `kotobaFinalKinds` ditetapkan.
- **Then:** Hanya kata bersih tanpa tanda placeholder yang mendapat tipe soal `recall`.
- **Else:** Soal menjadi bertipe `mcq` atau `emoji`.
- **Related:** `UC-014`, `FR-017`

### BR-154: Normalisasi & Multi-Bentuk Jawaban Recall Kotoba
| Field | Value |
|-------|-------|
| **ID** | BR-154 |
| **Category** | Validation (VAL) |
| **Priority** | Must |
| **Status** | [x] Confirmed |
| **Source** | `web/app.js:1119-1125,2522-2565,2797-2810` |
| **Basis** | `observed` |

- **Rule:** Pencocokan jawaban `recall` memakai `norm()` (lowercase, trim, hapus tanda baca Jepang/Latin) serta membandingkan varian tanpa spasi/tanda hubung terhadap seluruh variasi bentuk kana/romaji yang diterima oleh `getAcceptedKotobaForms(card)`.
- **When:** Pengguna mengirim jawaban pada kuis `recall`.
- **Then:** Jawaban cocok jika salah satu bentuk diterima sama persis (`===`) dengan `cleaned` atau `cleanedNoSpace`.
- **Else:** Kartu ditandai salah dan masuk `kotoba.wrongIdsByScope[scope]`.
- **Related:** `UC-014`, `FR-017`

### BR-155: Batas Kuota Kuis Kotoba (`1..50`)
| Field | Value |
|-------|-------|
| **ID** | BR-155 |
| **Category** | Constraint (CON) |
| **Priority** | Should |
| **Status** | [x] Confirmed |
| **Source** | `web/app.js:195-198,2667-2669` |
| **Basis** | `observed` |

- **Rule:** Jumlah soal per sesi kuis kotoba dibatasi (`clampKotobaQuizCount`) antara `1` dan `50` (default `20`).
- **When:** Preferensi dimuat atau pengguna memilih jumlah soal kuis kotoba.
- **Then:** Deck kuis dipotong maksimal `Math.min(pool.length, maxQ)`.
- **Else:** Mode `wrongRetry` memakai seluruh ID salah tanpa dipotong kuota.
- **Related:** `UC-014`, `FR-017`

---

## BAB-5: Kaiwa & Audio TTS (`BR-201` – `BR-250`)

### BR-201: Urutan Putar Kaiwa Auto-Play & Mode Listen-and-Repeat
| Field | Value |
|-------|-------|
| **ID** | BR-201 |
| **Category** | Workflow (WF) |
| **Priority** | Must |
| **Status** | [x] Confirmed |
| **Source** | `web/app.js:1589-1713` |
| **Basis** | `observed` |

- **Rule:** Pemutaran otomatis Kaiwa mengikuti urutan `intro` (jika `kaiwaWithIntro`) → `lines[0..N-1]` → `outro`, dengan jeda antar baris `420ms` (normal) atau `4000ms` (jika `kaiwaRepeatMode` aktif).
- **When:** Pengguna menekan tombol Putar Kaiwa (`startKaiwaAutoPlay`).
- **Then:** Tiap segmen memanggil `speakJapanese()` dan menggeser sorotan baris aktif (`kaiwaLineIdx`).
- **Else:** Berpindah tab/bab atau klik Hentikan memicu `stopKaiwaPlayback()` yang menaikkan `kaiwaRunToken` untuk membatalkan timer tertunda.
- **Related:** `UC-016`, `FR-019`

### BR-202: Simulasi Hening pada Peran yang Dibisukan (`Mute Role`)
| Field | Value |
|-------|-------|
| **ID** | BR-202 |
| **Category** | Workflow (WF) |
| **Priority** | Should |
| **Status** | [x] Confirmed |
| **Source** | `web/app.js:1660-1666` |
| **Basis** | `observed` |

- **Rule:** Baris dialog milik gender yang cocok dengan `state.kaiwaMuteGender` tidak memanggil TTS melainkan memberi jeda hening tetap `2600ms` agar pelajar dapat berlatih membaca perannya sendiri.
- **When:** `playStep(idx)` menemui `line.gender === state.kaiwaMuteGender`.
- **Then:** Menunggu `2600ms` lalu lanjut ke `idx + 1`.
- **Else:** Memutar suara TTS normal.
- **Related:** `UC-016`, `FR-019`

### BR-203: 3-Layer Japanese Voice Router
| Field | Value |
|-------|-------|
| **ID** | BR-203 |
| **Category** | Calculation (CALC) |
| **Priority** | Must |
| **Status** | [x] Confirmed |
| **Source** | `web/app.js:651-789` |
| **Basis** | `observed` |

- **Rule:** Pemilihan suara `ja-JP` mengikuti 3 prioritas berurutan setelah cek manual URI & opsi tukar gender (`voiceSwapGender`): (1) regex suara spesifik Pria/Wanita, (2) pemasangan ≥2 suara `ja-JP` berbeda, (3) fallback 1 suara tunggal dengan pembeda pitch (`male: 0.85/0.72`, `female: 1.12/1.24`) dan rate clamp `0.55..1.5`.
- **When:** `resolveJapaneseVoice(gender, roleSlot, roleTempo)` dipanggil sebelum `speechSynthesis.speak()`.
- **Then:** Mengembalikan `{ voice, pitch, rate, tier, label }`.
- **Else:** Jika daftar suara `ja-JP` kosong (`hasJaVoice === false`), mengembalikan `voice: null` dan `tier: 3`.
- **Related:** `UC-017`, `FR-020`

### BR-204: [inferred] Safety Timeout Anti-Hang `speechSynthesis.onend`
| Field | Value |
|-------|-------|
| **ID** | BR-204 |
| **Category** | Constraint (CON) |
| **Priority** | Must |
| **Status** | [ ] Pending |
| **Source** | `web/app.js:1583-1587,1693-1701` |
| **Basis** | `inferred` (`web/app.js:1693` komentar safety fallback) |

- **Rule:** `[inferred]` Setiap segmen audio Kaiwa wajib memasang timeout pengaman `clamp(round(len * 320 / rate) + 8000, 15000, 45000)` ms agar pemutaran otomatis tidak macet selamanya jika event `utterance.onend` browser gagal terpicu.
- **When:** `playNarrator()` atau `playStep()` mulai memanggil `speakJapanese()`.
- **Then:** Callback `doneFn`/`advance` diikat `idempotent` (`doneFlag`/`advanced`) sehingga hanya dieksekusi sekali baik oleh `onend` maupun timeout.
- **Else:** —
- **Related:** `UC-017`, `FR-020`

### BR-205: Validitas Skema & Konsistensi Peran Kaiwa (`validate-kaiwa.mjs`)
| Field | Value |
|-------|-------|
| **ID** | BR-205 |
| **Category** | Validation (VAL) |
| **Priority** | Must |
| **Status** | [x] Confirmed |
| **Source** | `tools/validate-kaiwa.mjs:19-22,74-204` |
| **Basis** | `observed` |

- **Rule:** Setiap objek `MNN_KAIWA[1..25]` wajib memiliki `intro`, `outro`, minimal `2` roles dengan `gender` (`male`/`female`) dan `tempo` (`berwibawa|tenang|normal|lincah`), minimal `7` lines dengan `jp` unik per bab & `speakerId` + `gender` konsisten dengan `roles`, serta minimal `2` tips.
- **When:** `node tools/validate-kaiwa.mjs --all` dijalankan.
- **Then:** Exit code `0` apabila semua bab valid.
- **Else:** Exit code `1` dengan daftar pelanggaran.
- **Related:** `UC-018`, `FR-021`
