# 02 — Fase 2: Pembahasan per Opsi Bab Tipis (18, 19)

**What to build:** Lengkapi pembahasan per opsi untuk seluruh soal non-kosakata di Bab 18 dan 19. Keduanya baru punya 4 soal ber-pembahasan (sampel lama), sehingga masih terasa tambal-sulam. Total 172 soal.

**Blocked by:** 01 — Fase 1

**Status:** resolved (2026-12-04)

## Checklist

- [x] Bab 18 — 85 soal non-kosakata
- [x] Bab 19 — 87 soal non-kosakata
- [x] `node tools/validate-bank.mjs --bab=18` dan `--bab=19` lulus
- [x] Spot-check 5 soal per bab
- [x] `node tools/build-bank.mjs`
- [x] Commit per bab, tanpa push (push setelah review)

## Catatan

- Bab 18 (Bentuk Kamus, `ことが できます`, `しゅみは～ことです`, `まえに`) dan Bab 19 (Bentuk `-Ta`, pengalaman `～たことが あります`, `～たり～たり`, `なります`) banyak soal konjugasi — pastikan penjelasan menyebut perubahan bunyi yang tepat.
- Sisa kosakata: Bab 18 = 0 (11 terisi), Bab 19 = 0 (9 terisi).

## Comments

**2026-12-04 — selesai.** 172/172 soal non-kosakata terisi. Cakupan per bab: Bab 18 = 89/89, Bab 19 = 91/91 (termasuk 4 soal lama per bab). Validator global: `2125 soal (826 dilengkapi) — OK`. Commit: `feat(n5): pembahasan per opsi bab 18 (85 soal non-kosakata)` dan `... bab 19 (87 soal non-kosakata)`.

**2026-12-04 — update kosakata.** 20/20 soal kosakata Bab 18 & 19 ikut dilengkapi + pemolesan alasan gramatika (kedua bab kini penuh `100/100`).
