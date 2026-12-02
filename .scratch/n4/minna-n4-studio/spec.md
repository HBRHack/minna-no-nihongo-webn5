# Spec: Studio Belajar Minna no Nihongo II (JLPT N4 — Bab 26–50)

Status: ready-for-agent
Context: `02-minna-no-nihongo-n4/` (terisolasi dari N5, N3, dan N2)
Acuan Arsitektur: Studi pola aplikasi N5 (`01-minna-no-nihongo-n5/`)

## Problem Statement

Pelajar yang telah menyelesaikan level N5 membutuhkan aplikasi belajar mandiri terstruktur untuk *Minna no Nihongo II* (Bab 26–50) dengan transisi bantuan baca menuju Furigana, latihan Kanji N4, konjugasi lanjutan (Potensial, Maksud, Perintah/Larangan, `ば`, Pasif, Kausatif, Keigo), bank soal anti-duplikat, dan audio dialog interaktif — tanpa bergantung pada backend maupun mencampur progres/materi dengan N5.

## Solution

Membangun Studio Web PWA offline-ready khusus **JLPT N4 (Bab 26–50)** dengan pola zero-bundler yang teruji di N5, dibersihkan dari utang teknis N5 (satu jalur bank soal JSON→JS, cache PWA bebas duplikasi `.json`, satu helper pencatat skor, dan stripping furigana sebelum TTS), serta terisolasi penuh pada namespace penyimpanan lokal dan port pengembangan tersendiri.

## User Stories

1. As a **Pelajar N4**, I want the app to boot offline via Service Worker and be served locally without stale cache, so that I can study Bab 26–50 reliably on laptop or mobile (`FR-001`, `FR-002`, `FR-003` / `UC-001`).
   - *AC:* Shell aplikasi dan seluruh modul data JS dimuat lokal; server pengembangan lokal mengirim header *no-cache*; Service Worker hanya mem-precache aset aplikasi dan data JS tanpa menduplikasi file JSON.
2. As a **Pelajar N4**, I want to manage isolated learning profiles and preferences (`readingAid`, `includeLegacyEdition`, theme, speech rate), so that multiple learners on one device never mix progress, can switch reading aid, and only test 1st-edition legacy items when explicitly triggered (`FR-004`, `FR-007` / `UC-002`, `UC-007`).
   - *AC:* Profil tersimpan di namespace `mnn_n4_*`; pembuatan profil baru mulai dari 0% bersih (`teman`), nama dibatasi 32 karakter, profil aktif tidak dapat dihapus, `includeLegacyEdition` default `false` (harus diaktifkan sadar oleh pengguna untuk menguji materi khusus Edisi 1), dan mode diagnostik opsional hanya terbuka lewat flag URL atau 5× ketuk judul profil.
3. As a **Pelajar N4**, I want to export and import my profile backup as JSON and reset progress with 2-step confirmation, so that I never lose or accidentally wipe my scores (`FR-005`, `FR-006` / `UC-003`, `UC-004`).
   - *AC:* Export menghasilkan bundel JSON profil + preferensi; Import memvalidasi struktur skema sebelum menimpa state; Reset memerlukan 2 klik konfirmasi; error `QuotaExceededError` saat menulis penyimpanan menampilkan peringatan yang jelas.
4. As a **Pelajar N4**, I want an overview map of Bab 26–50 with block filters (`26-37`, `38-50`, mastered `≥80%`, unfinished) and sorted progression, so that I can track mastery across the five syllabus blocks (`FR-008` / `UC-005`).
   - *AC:* Progres bar menampilkan rasio bab tuntas (`bestPct >= 80`) dari 25 bab (Bab 26–50); filter dan mode urut memperbarui daftar bab secara langsung.
5. As a **Pelajar N4**, I want each chapter's grammar, vocabulary, quick cheat sheet, and Furigana Toggle (`readingAid`) rendered cleanly, so that I can transition away from romaji toward natural Kanji reading (`FR-009` / `UC-006`, `UC-007`).
   - *AC:* Teks ber-markup `{漢字|かな}` dirender menjadi `<ruby>` setelah sanitasi karakter HTML; pengguna dapat beralih antara `furigana` (default), `kanji_only`, dan `romaji` (opsional pemula).
6. As a **Pelajar N4**, I want an interactive **Lab Konjugasi Lanjutan N4** across key grammar chapters (Potensial, Maksud, Perintah/Larangan, `ば`, Pasif, Kausatif, Keigo), so that I can drill complex verb/adjective transformations step by step (`FR-010` / `UC-006`).
   - *AC:* Bab yang memiliki data lab konjugasi menampilkan chip kata kerja, alur transformasi step-by-step, catatan jebakan, dan tombol audio per bentuk turunan.
7. As a **Pelajar N4**, I want chapter quizzes with **100 Edition-2 questions per chapter** (2,500 active Ed. 2 questions across Bab 26–50), unseen-first sampling (15–25 questions), full-100 mode, and automatic **Wrong Bank** drill, so that I practice authentic 2nd-edition items without legacy 1st-edition interference (`FR-011`, `FR-012` / `UC-008`, `UC-009`).
   - *AC:* Setiap bab `26..50` wajib memiliki tepat **100 soal Edisi 2 (`ed` memuat `2`)**; item khusus Edisi 1 (`ed: [1]` / `legacyOnly: true`) dikecualikan secara default kecuali `includeLegacyEdition: true`; sesi standar memprioritaskan ID soal di luar **Seen Bank**; jawaban salah masuk **Wrong Bank** dan otomatis terhapus saat dijawab benar; skor terbaik (`bestPct`) hanya diperbarui pada set penuh (100 soal) atau sampling 15–25 non-retry; ID usang dibersihkan saat boot.
8. As a **Pelajar N4**, I want a configurable Final Exam across Bab 26–50 (up to 250 questions, max 10 per chapter, timer and correction modes, exit guard), so that I can simulate comprehensive evaluation safely (`FR-013` / `UC-010`).
   - *AC:* Validasi menolak konfigurasi kosong atau melebihi batas (10/bab, 250 total, timer per soal 5–300 detik); navigasi keluar atau tutup tab saat ujian berjalan dicegat oleh konfirmasi keluar.
9. As a **Content Maintainer**, I want CLI tools to validate and compile Bab 26–50 question banks and Kaiwa scripts, so that broken schemas or duplicate prompts are caught before deployment (`FR-014`, `FR-021` / `UC-011`, `UC-018`).
   - *AC:* Validator bank memeriksa ID berurutan, bab `26..50`, 4 opsi unik berkarakter Jepang, `prompt` unik per bab, serta `prompt + answer` unik global; validator Kaiwa memeriksa minimal 2 peran, 7 baris unik, gender, tempo, dan 2 tips.
10. As a **Pelajar N4**, I want a **Kanji N4 Deck** (replacing N5 Kana Dasar) with On'yomi/Kun'yomi readings, jukugo examples, and reading quizzes, so that I master N4 Kanji alongside grammar (`FR-015` / `UC-012`).
    - *AC:* Kanji dapat difilter per blok bab, diputar audionya, dan diuji melalui kuis bacaan/arti dengan skor tersimpan per profil.
11. As a **Pelajar N4**, I want Kotoba Flashcards (Flip in waves with auto-requeue, MCQ, Recall typing, and chapter final quiz), so that I retain Bab 26–50 vocabulary (`FR-016`, `FR-017` / `UC-013`, `UC-014`).
    - *AC:* Kata belum hafal diprioritaskan di depan; tanda perlu ulang di mode flip menyisipkan ulang kartu 4 langkah di depan (maksimal 2× per sesi); mode recall menormalisasi input kana/kanji dan mengecualikan frasa ber-placeholder tanda baca.
12. As a **Pelajar N4**, I want N4 thematic Reference tables (Keigo Sonkeigo/Kenjougo/Teineigo, pasangan Transitif–Intransitif `自動詞・他動詞`, dan matriks konjugasi lengkap), so that I have quick lookup and drills (`FR-018` / `UC-015`).
    - *AC:* Setiap kategori referensi menyediakan tampilan ringkas materi ber-audio dan mode kuis tematik.
13. As a **Pelajar N4**, I want interactive Kaiwa playback for Bab 26–50 with Intro/Outro narrator, Listen & Repeat pause, role muting, and **3-Layer Voice Router**, so that I can practice realistic conversations offline (`FR-019`, `FR-020` / `UC-016`, `UC-017`).
    - *AC:* Pemutar menjalankan intro → baris dialog → outro dengan jeda 4 detik saat Listen & Repeat dan jeda hening 2,6 detik pada gender yang dibisukan; router suara memilih suara `ja-JP` pria/wanita dan membersihkan markup furigana (`<rt>` / `{Kanji|kana}`) atau memakai override `tts` sebelum memanggil Web Speech API dengan timeout pengaman 15–45 detik.
14. As a **Content Maintainer**, I want every 5-chapter block (`26–30`, `31–35`, `36–40`, `41–45`, `46–50`, plus `ringkasan-konjugasi-dan-keigo-n4.md`) to be researched via internet verification against **2nd Edition (`第2版`)** and executed in **2 Stages** (`Tahap 1`: author `.md` module then **PAUSE for user command**; `Tahap 2`: generate web Kotoba/Modul JS, Kaiwa JS, **100 Ed. 2 questions/bab** JSON→JS, and block-level Kanji/Lab/Ref entries).
    - *AC:* Setiap paket 5 bab menjalankan **Tahap 1** (`.md` terverifikasi internet + `Ref. Ed. 1` terpisah) lalu berhenti menunggu konfirmasi user sebelum **Tahap 2** menghasilkan data web Kotoba/Modul, Kaiwa (`validate-kaiwa --bab=...`), Bank 5×100 soal (`validate-bank --bab=...`), dan perintilan blok terkait.

## Implementation Decisions

- **Strict Context & Namespace Isolation (`Namespace mnn_n4_*`):** Seluruh state persisten memakai kunci khusus N4 (`mnn_n4_profiles_v1`, `mnn_n4_prefs_v1`, `mnn_n4_theme_mode_v1`, `mnn_n4_ui_mode`) dan server pengembangan lokal memakai port default `8766` agar dapat dijalankan paralel dengan N5 (`8765`).
- **Unified Data Pipeline:** Seluruh soal latihan Bab 26–50 bersumber tunggal dari JSON tervalidasi yang dikompilasi menjadi modul JS untuk aplikasi (menghilangkan modul soal ekstra terpisah dan file tes akhir statis legacy).
- **Single Asset Version & Non-Duplicated Cache:** Satu nilai versi aset mengontrol cache Service Worker, dan Service Worker hanya mem-precache berkas JS (bukan `.js` + `.json` ganda).
- **Dedicated `/mobile/` Shell & Feature Limitation (Paritas N5 v30):** Perangkat HP di-hard-override ke `/mobile/` (bahkan bila *Desktop Site* atau `?mode=desktop` dipakai), sementara Tablet dan PC boleh memilih dua mode. Mode `/mobile/` dibatasi hanya 6 tab touch-first (`kotoba`, `kquiz`, `mquiz`, `kaiwa`, `refs`, `kanji`); fitur berat (`materi`, `lab`, `cheatsheet`, `final_exam`) hanya tersedia di versi PC/Desktop.
- **Dual-Shell Service Worker & Redirect:** Service Worker memisahkan shell `/` dan `/mobile/` saat navigasi tanpa duplikasi precache `.json`, serta mendukung redirect `/MOBILE` ke `/mobile/`.
- **Safe Furigana Rendering & Speech Normalization:** Kontrak teks mendukung markup `漢字[かんじ]` (N5 v30) dan `{漢字|かな}`; fungsi sanitasi HTML dijalankan sebelum pembentukan tag `<ruby>`, sedangkan normalisasi audio menghapus bacaan furigana agar sintesis suara tidak membaca Kanji dua kali.

```text
// Decision-rich shape: APP_PREFERENCES (N4 delta over N5)
{
  readingAid: "furigana" | "kanji_only" | "romaji", // replaces showRomaji
  includeLegacyEdition: false, // default false: Ed. 1 items are reference-only unless explicitly enabled
  speechRate: 0.75 | 1.0,
  theme: "dark" | "light",
  voiceSwapGender: boolean,
  voiceMaleURI: string,
  voiceFemaleURI: string,
  finalSetup: { selectedBabs: number[], quotaPerBab: number, totalDesired: number, syncMode: string, timerMode: string, perQSeconds: number, correctionMode: string }
}
```

- **Consolidated Score Upsert & Quota Guard:** Logika penyimpanan skor terbaik (`correct`, `total`, `bestPct`, `attempts`) disatukan dalam satu fungsi pembantu untuk Bab, Kanji, Kotoba, Referensi, dan Tes Akhir; kegagalan penyimpanan akibat batas kuota browser ditangani dengan notifikasi agar pengguna dapat melakukan ekspor cadangan JSON.
- **Consolidated Profile ID Generation:** Pembuatan ID profil baru menggunakan UUID acak (dengan fallback timestamp + suffix acak) untuk mencegah tabrakan pada eksekusi cepat.

## Testing Decisions

- **Good Test Principle:** Pengujian hanya memverifikasi perilaku eksternal dan kontrak keluaran (hasil validasi CLI, state profil tersimpan, pemilihan soal, output DOM/markup bersih, resolusi router suara), bukan detail implementasi internal.
- **Minimal High-Level Testing Seams (3 Seams):**
  1. **Seam 1 — CLI Data & Schema Validator Boundary:** Menjalankan skrip validasi terhadap seluruh dataset bank soal Bab 26–50 dan dialog Kaiwa 26–50 untuk memastikan integritas skema, keunikan global, aturan jumlah soal, serta konsistensi peran/gender/tempo.
  2. **Seam 2 — Core Domain & State Engine Seam:** Menguji fungsi/modul murni untuk: (a) migrasi, validasi import/export JSON, dan penanganan kuota pada store profil; (b) parser `{Kanji|kana}` → `<ruby>` yang aman dari XSS dan fungsi pembersih teks sebelum TTS; (c) sampling unseen-first, pembaruan **Wrong Bank**, `upsertBestScore`, dan alokasi Tes Akhir Bab 26–50; (d) resolusi 3-Layer Voice Router terhadap daftar mock voice `ja-JP`.
  3. **Seam 3 — Local HTTP & PWA Smoke Seam:** Menjalankan server lokal zero-cache dan memverifikasi aplikasi termuat bersih di browser tanpa error konsol, navigasi antar modul berjalan, serta Service Worker hanya mem-precache aset yang diharapkan.
- **Prior Art:** Mengikuti pola validator CLI Node ESM pada N5 (`validate-bank` dan `validate-kaiwa`), diperluas dengan test runner Node built-in (`node:test`) untuk Seam 2.

## Out of Scope

- Backend API, autentikasi pengguna server-side, dan sinkronisasi database cloud.
- Build bundler JS/CSS (Webpack, Vite, TypeScript compilation step).
- Konten materi, kosakata, atau soal milik level N5 (Bab 1–25), N3, dan N2.
- Penulisan konten penuh 25 bab teks/soal **tanpa** verifikasi sumber internet (*Protokol Lihat Internet* wajib berjalan per blok bab sebelum masuk ke dataset aplikasi).

## Further Notes

- **Kebijakan Wajib Edisi 2 (`第2版`):** Konten primer & ujian memakai *Minna no Nihongo II 2nd Edition (第2版)* (`ed` memuat `2`). Materi khusus Edisi 1 (`ed: [1]` / `legacyOnly: true`) hanya tampil sebagai referensi dan baru ikut diuji jika pengguna mengaktifkan trigger `includeLegacyEdition: true` (*"Uji Materi Edisi Lama"*).
- **Ketetapan Kuota Bank Soal N4:** Wajib **100 soal Edisi 2 per bab** untuk seluruh Bab 26–50 (total **2.500 soal**, divalidasi ketat oleh validator CLI), mengikuti arsitektur N5 (sampling unseen-first 15–25 soal/sesi, mode semua 100 soal, & Tes Akhir gabungan).
- **Open Decision tersisa:** Ketersediaan materi mentah tambahan di folder bahan sumber N4 (jika user ingin menambahkan PDF lokal di luar riset internet).
- Dokumen ini diturunkan dari studi arsitektur N5 dan silabus N4 serta siap dipecah menjadi tiket implementasi melalui `/to-tickets`.
