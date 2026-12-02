# Business Rules — JLPT N3 Learning Studio

> **Acuan Referensi:** `01-minna-no-nihongo-n5/docs/analyst/business-rules.md`

| ID | Category | Rule Ringkas (Siap Implementasi) | Basis | Acuan |
|----|----------|----------------------------------|-------|-------|
| `BR-001` | CON | 1 sumber `ASSET_VERSION` untuk `sw.js`, `app.js`, & `index.html`; `sw.js` hanya precache `.js` | `derived` | N5 `BR-001` + Bug #1 |
| `BR-002` | VAL | Profil disimpan di `jlpt_n3_profiles_v1` (nama max 32 char, ID `crypto.randomUUID()`) | `derived` | N5 `BR-002` + Bug #6 |
| `BR-003` | AUTH | Tidak memakai mode diagnostik N5 kecuali diaktifkan opsional; seluruh profil baru mulai dari 0% | `derived` | N5 `BR-003` |
| `BR-004` | VAL | Import JSON v1 N3 wajib lolos validasi skema per pilar sebelum merge ke profil aktif | `derived` | N5 `BR-004` |
| `BR-005` | WF | Reset progres profil wajib konfirmasi 2 langkah (`confirmResetArmed`) | `derived` | N5 `BR-005` |
| `BR-051` | CALC | Kriteria tuntas per kategori/pilar (`isMastered`): `bestPct >= 80` | `derived` | N5 `BR-051` |
| `BR-052` | CALC | Pengelompokan Bunpou berdasarkan 5 kategori fungsi (`waktu\|alasan\|dugaan\|pasif_kausatif\|lisan`) + filter `sourceBook` | `derived` | `03-extract-materi-n3-n2/n3/README.md:10` |
| `BR-053` | CON | **Zero Romaji:** Semua teks JP dirender via `esc()` + parser `{漢字\|かな}` → `<ruby>`; `showFurigana = false` menyembunyikan `<rt>` | `derived` | `03-extract-materi-n3-n2/README.md:5` |
| `BR-101` | CALC | Kuis per pilar/kategori mengambil `15..25` soal `unseen-first` (atau `all`) | `derived` | N5 `BR-101` |
| `BR-102` | WF | `upsertBestScore()` memperbarui `bestPct` per `scope_key` hanya jika `!quizIsWrongRetry` & set valid | `derived` | N5 `BR-102` + Bug #7 |
| `BR-103` | WF | `wrongBank` & `pruneBankWrongBank()` aktif per scope pilar | `derived` | N5 `BR-103` |
| `BR-104` | VAL | Tryout Simulasi JLPT N3 membagi soal ke 3 seksi (`goi_kanji`, `bunpou_dokkai`, `choukai`) dengan bobot waktu opsi JLPT | `derived` | Blueprint N3 |
| `BR-105` | WF | `[inferred]` Guardrail `guardFinalExamExit()` + `beforeunload` aktif selama `finalPhase === "running"` | `inferred` | N5 `BR-105` |
| `BR-106` | VAL | `validate-bank.mjs` N3 memvalidasi `id` (`n3_{pilar}_{nn}`), `pilar`, 4 opsi unik, minimal 1 JP, **tanpa mewajibkan `promptRomaji`** | `derived` | N5 `BR-106` + No Romaji |
| `BR-151` | WF | Progres ±370 Kanji N3 & skor kuis Kanji disimpan di `profile.kanji` | `derived` | N3 README:9 |
| `BR-152` | WF | Flashcard Goi N3: belum hafal di depan, batch `5\|10\|15\|all`, auto-requeue `idx + 4` maks 2× | `derived` | N5 `BR-152` |
| `BR-153` | VAL | `[inferred]` Frasa berplaceholder `/[。？?～~－]/` dikecualikan dari mode ketik `recall` | `inferred` | N5 `BR-153` |
| `BR-154` | VAL | Pencocokan `recall` Goi/Kanji N3 membandingkan input Hiragana/Kanji (tanpa romaji) terhadap `acceptedForms` via `norm()` | `derived` | N5 `BR-154` + No Romaji |
| `BR-155` | CON | Dokkai Reader memetakan 1 `DOKKAI_PASSAGE` ke `1..N` soal MCQ terkait dengan penanda *setsuzokushi* tersorot | `derived` | `03-extract-materi-n3-n2/README.md:23` |
| `BR-201` | WF | Pemutar Choukai N3: `intro` → `lines[]` → `outro`, default **Blind Mode** (sembunyikan transkrip saat putar pertama) | `derived` | N5 `BR-201` + N3 README:24 |
| `BR-202` | WF | Mute role memberi jeda hening `2600ms` saat `line.gender === choukaiMuteGender` | `derived` | N5 `BR-202` |
| `BR-203` | CALC | 3-Layer Voice Router (`ja-JP`) wajib stripping markup `{漢字\|かな}` / `<rt>` atau membaca field `tts` sebelum `speechSynthesis.speak()` | `derived` | N5 `BR-203` |
| `BR-204` | CON | `[inferred]` Safety timeout `15000..45000ms` per segmen audio Choukai | `inferred` | N5 `BR-204` |
| `BR-205` | VAL | `validate-choukai.mjs` memvalidasi `intro`, `outro`, `roles` (≥2), `lines` unik (≥7), `gender`, `tempo`, & `contractions` (tanpa field `romaji`) | `derived` | N5 `BR-205` + No Romaji |
