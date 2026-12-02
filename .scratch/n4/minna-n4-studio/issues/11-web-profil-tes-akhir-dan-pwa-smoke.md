# 11 — Vertical Slice Web: Multi-Profil, Backup JSON, Tes Akhir 26–50, & PWA Smoke

**What to build:** Modal Profil lengkap (buat/ganti/hapus profil, Export/Import backup JSON v1 N4 dengan validasi skema ketat, Reset 2 klik), mesin **Tes Akhir Gabungan Bab 26–50** (kuota maks 10/bab, total maks 250, timer `none|per_q|total_60`, koreksi `drill|end`, dan exit guard), serta uji smoke browser penuh di port `8766` & Service Worker PWA.

**Blocked by:** 08 — Vertical Slice Web: Pipeline Bank Soal JSON→JS, Kuis Bab 26–50, & Wrong Bank; 09 — Vertical Slice Web: Kanji N4 Deck, Kotoba Flashcard/Recall, & Referensi N4; 10 — Vertical Slice Web: Kaiwa Auto-Play Bab 26–50, Strip Furigana TTS, & Voice Router.

**Status:** resolved

- [x] Export/Import JSON v1 N4 tervalidasi ketat tanpa merusak state aktif saat file invalid
- [x] Tes Akhir Bab 26–50 menegakkan seluruh batas konfigurasi dan memblokir keluar tanpa konfirmasi saat ujian berjalan
- [x] Unit test `allocateFinalExamCounts()`, `validateFinalSetup()`, & import JSON lulus 100%
- [x] Smoke check browser pada server lokal port `8766` bebas error konsol dan Service Worker hanya mem-precache aset JS/shell
