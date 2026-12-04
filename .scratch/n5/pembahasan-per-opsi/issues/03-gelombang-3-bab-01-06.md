# 03 — Fase 3: Pembahasan per Opsi Bab 01–06

**What to build:** Lengkapi pembahasan per opsi untuk seluruh soal non-kosakata di Bab 1–6. Tiap bab baru punya 4 soal ber-pembahasan. Total 224 soal.

**Blocked by:** 02 — Fase 2

**Status:** done

## Checklist

- [x] Bab 01 — 40 soal non-kosakata
- [x] Bab 02 — 36 soal non-kosakata
- [x] Bab 03 — 36 soal non-kosakata
- [x] Bab 04 — 40 soal non-kosakata
- [x] Bab 05 — 36 soal non-kosakata
- [x] Bab 06 — 36 soal non-kosakata
- [x] `node tools/validate-bank.mjs --bab=01` s/d `--bab=06` lulus
- [x] Spot-check 5 soal per bab
- [x] `node tools/build-bank.mjs`
- [x] Commit per bab, tanpa push

## Catatan

- Kuota bank Bab 1–6 hanya 50 soal/bab (bukan 75/100), jadi lebih cepat selesai.
- Materi masih dasar (partikel `は/に/で/を`, jam, tanggal, konjugasi `ます`) — penjelasan opsi sebaiknya singkat dan tidak menambah istilah baru.
- Sisa kosakata: 01 = 6, 02 = 10, 03 = 10, 04 = 6, 05 = 10, 06 = 10 (Fase 5).

## Comments

**2026-12-04 — selesai.** 224/224 soal non-kosakata Bab 01–06 terisi (`quickAnswer` + 4 `optionExplains`). Per bab: 01 = 44/44, 02 = 40/40, 03 = 40/40, 04 = 44/44, 05 = 40/40, 06 = 40/40 (termasuk 4 soal lama per bab). Semua soal kosakata (52 soal) sengaja dilewati untuk Fase 5.

- Validator per bab `--bab=01` s/d `--bab=06`: OK. Validator global: `2125 soal (1136 dilengkapi) — OK`.
- Cek konsistensi prefiks: `BENAR`/`SALAH` (dan `KUNCI`/`BUKAN KUNCI` untuk soal "manakah yang benar") tepat pada indeks `answer`.
- Commit: `feat(n5): pembahasan per opsi bab 01` … `bab 06` (6 commit, tanpa push).
- Bank non-kosakata kini 978/1.756 terisi; sisa 778 soal ada di Fase 4.

**2026-12-04 — audit kualitas & melengkapi 52/52 kotoba.** Seluruh soal Gelombang 3 (Bab 01–06) diaudit ulang, diperbaiki kualitas pembahasannya, dan dilengkapi seluruh 52 soal kosakata (`01`: 6, `02`: 10, `03`: 10, `04`: 6, `05`: 10, `06`: 10) sehingga tiap bab mencapai **50/50** (300/300 total):
- Perbaikan kualitas 26 soal:
  - `b6-50` ("Manakah kalimat yang 100% benar?"): prefiks diseragamkan ke `KUNCI:` (indeks 1) dan `BUKAN KUNCI:` (indeks 0, 2, 3) lengkap dengan alasan partikel/polanya.
  - 21 baris `BENAR:` yang sebelumnya pasif/menyalin opsi + artefak titik ganda `.'.` ditulis ulang agar menjelaskan kata kunci, partikel, atau pola kalimat (`b1-35, 46`, `b2-41..46, 48, 49`, `b3-49, 50`, `b4-50`, `b5-42..46`, `b6-37, 38, 47, 48, 50`).
  - 3 baris `SALAH:` yang terlalu samar (`b2-14[2]`, `b2-16[3]`, `b6-41[2]`) dipertajam kontras tata bahasanya.
- Script `enrich-bab-01..06.mjs` juga diperbarui agar mewajibkan cakupan 100% soal termasuk kosakata (`!isComplete(q)`).
- Verifikasi: `build-bank.mjs` meregenerasi `bab-01.js`..`bab-06.js`, `validate-bank.mjs --all` lulus (`2125 soal`, `1966 soal dilengkapi quickAnswer + 4 optionExplains`), serta audit otomatis menunjukkan `0` bare kanji, `0` bad prefix, `0` JS/JSON out-of-sync, dan `0` perubahan pada field asli.
