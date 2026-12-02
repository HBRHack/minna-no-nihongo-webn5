# 09 — Vertical Slice Web: Kanji N4 Deck, Kotoba Flashcard/Recall, & Referensi N4

**What to build:** UI **Kanji N4 Deck**, **Kotoba Flashcard & Kuis** (Flip bergelombang dengan auto-requeue maks 2×, MCQ, Recall ketik kana/kanji via `norm()`, Kuis Akhir Kotoba), dan **Referensi N4** (Tabel Keigo & pasangan `自動詞・他動詞` + kuis tematik) pada Desktop & `/mobile/` (tab `kotoba`, `kquiz`, `refs`, `kanji`), mengonsumsi dataset per blok dari Isu 02–06 Tahap 2.

**Blocked by:** 01 — Foundation: N4 PWA Shell, Storage Namespace, & Test Seams; 02–06 (Tahap 2 data Kotoba/Kanji/Referensi blok terkait); 07 — Vertical Slice Web: Peta Bab 26–50, Furigana Parser, & Lab Konjugasi N4.

**Status:** resolved

- [x] Kanji N4 Deck dan kuis Kanji tersimpan skornya di profil aktif
- [x] Kotoba Flashcard & Kuis mencakup seluruh kosakata Edisi 2 (`第2版`) Bab 26–50 dari `.md`, termasuk auto-requeue & normalisasi Recall; entri khusus Edisi 1 (`legacyOnly: true`) hanya tampil sebagai referensi dan tidak diuji kecuali `includeLegacyEdition: true`
- [x] Referensi N4 menampilkan tabel Keigo, `自動詞・他動詞`, dan ringkasan konjugasi beserta kuisnya
- [x] Unit test seam memverifikasi normalisasi Recall (`norm()`), batas auto-requeue, dan kuota kuis `1..50`
