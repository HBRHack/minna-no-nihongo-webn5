# Glossary: Studio Minna no Nihongo I (JLPT N5)

Kamus istilah domain belajar bahasa Jepang & kontrak konsep aplikasi untuk menjaga konsistensi lintas level N5 → N4 → N3.

## Document Info

| Field | Value |
|-------|-------|
| **Version** | 1.0.0 (Extracted from N5 v23) |
| **Last Updated** | 2026-11-26 |
| **Domain** | EdTech / JLPT Japanese Self-Study PWA |
| **Owner** | Maintainer Repositori `belajar jepang` |

## Terms by Category

### Domain Pembelajaran (Bahasa Jepang)

| Term | Definition | Context | Avoid | Source |
|------|------------|---------|-------|--------|
| **Bab (課 / Module)** | Satu unit kurikulum Minna no Nihongo I (Bab 1–25) | Navigasi utama, kuis bab, kotoba, kaiwa | "Lesson" terpisah dari nomor bab | `web/app.js:69-85` |
| **Kotoba (言葉)** | Kosakata per bab beserta kana, kanji, romaji, arti, & opsional emoji | Flashcard Flip/MCQ/Recall (`MNN_KOTOBA`) | Mencampur istilah dengan "Bunpou" | `web/data/kotoba-1-25.js:1-35` |
| **Bunpou (文法)** | Pola kalimat & aturan tata bahasa per bab | Tab Materi & Kuis Bab | Menganggap sama dengan Referensi | `web/app.js:1973-1988` |
| **Kaiwa (会話)** | Naskah percakapan ber-aktor dengan narator CD intro/outro & Voice Router | Tab 5 pada tiap bab (`MNN_KAIWA`) | Audio MP3 eksternal | `web/data/kaiwa-01-05.js:1-45` |
| **Kana** | Sistem aksara dasar 46 Hiragana + 46 Katakana + aturan bunyi | Modul Kana Dasar (`MNN_KANA_DATA`) | Kanji | `web/data/kana-dasar.js:1-10` |
| **Romaji** | Transliterasi alfabet Latin; di N5 bisa di-toggle ON/OFF (`showRomaji`) | Bantuan baca pemula N5 (bertransisi ke Furigana di N4 & hilang di N3) | Menjadikan wajib di N3 | `web/app.js:216,514` |

### Entitas & Mekanik Aplikasi

| Term | Definition | Context | Avoid | Source |
|------|------------|---------|-------|--------|
| **Active Profile** | Ruang progres belajar terisolasi dalam `localStorage` (`mnn_profiles_v3`) | Multi-user di 1 perangkat / backup JSON | Menyimpan progres di global root | `web/app.js:254-267,425` |
| **Mode Teman vs Diagnostik** | `userMode`: `"teman"` (urut Bab 1–25, 0% bersih) vs `"perbaikan"` (prioritas zona merah-hijau, tersembunyi di balik `?diagnostik=1` / 5× tap) | Sorting sidebar & banner skor lama | Membuka mode diagnostik secara default | `web/app.js:18-23,439-450` |
| **Wrong Bank** | Daftar ID soal yang terakhir dijawab salah per scope (`ch_N`, `kana_*`, `ref_*`, `final_exam`) dan terhapus otomatis saat dijawab benar | Drill pengulangan soal salah | Menghapus manual sebelum dijawab benar | `web/app.js:947-970` |
| **Seen Bank (`seenBankIds`)** | Daftar ID soal bank yang sudah pernah dikerjakan per bab untuk mode *Kuras Soal Baru* | Anti-duplikat per profil pada bank 50–100 soal | Menganggap skor bab ikut ter-reset saat reset riwayat | `web/app.js:90-111,1039-1056` |
| **Mastered Bab (Tuntas)** | Status bab yang skor terbaik kuisnya mencapai `bestPct >= 80` | Progress bar sidebar & filter `Tuntas (≥80%)` | Menganggap 100% sebagai syarat tuntas | `web/app.js:538-540` |
| **3-Layer Voice Router** | Pemilih suara TTS `ja-JP` 3 tingkat: (1) regex nama pria/wanita atau override manual, (2) 2+ suara berbeda, (3) fallback 1 suara via pitch/rate | Pemutar `🔊` & Kaiwa Auto-Play | Mengandalkan voice URI statis lintas OS | `web/app.js:651-789` |
