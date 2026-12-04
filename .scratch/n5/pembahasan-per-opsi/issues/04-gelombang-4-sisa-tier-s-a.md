# 04 — Fase 4: Sisa Pembahasan Bab Tier S & A (07–15, 17, 20, 24)

**What to build:** Tuntaskan sisa soal non-kosakata di 12 bab yang sudah dapat sampel 12–16 soal. Fase ini menutup semua bolong non-kosakata di bab prioritas. Total 778 soal.

**Blocked by:** 03 — Fase 3

**Status:** done

## Checklist

- [x] Bab 07 — 71 soal
- [x] Bab 08 — 49 soal
- [x] Bab 09 — 51 soal
- [x] Bab 10 — 68 soal
- [x] Bab 11 — 66 soal
- [x] Bab 12 — 70 soal
- [x] Bab 13 — 46 soal
- [x] Bab 14 — 69 soal
- [x] Bab 15 — 67 soal
- [x] Bab 17 — 81 soal
- [x] Bab 20 — 68 soal
- [x] Bab 24 — 72 soal
- [x] `node tools/validate-bank.mjs --all` lulus
- [x] Spot-check 5 soal per bab
- [x] `node tools/build-bank.mjs`
- [x] Commit per bab, tanpa push

## Catatan

- Setelah fase ini selesai, **semua** soal non-kosakata N5 (1.756) punya pembahasan per opsi.
- Jangan mengubah 12–16 soal yang sudah ada di tiap bab; script enrichment harus idempoten (lewati id yang sudah terisi atau tulis ulang dengan nilai sama).
- Sisa kosakata: 07 = 13, 08 = 10, 09 = 8, 10 = 16, 11 = 18, 12 = 14, 13 = 13, 14 = 15, 15 = 17, 17 = 7, 20 = 16, 24 = 12 (Fase 5).

## Comments

**2026-12-04 — selesai.** 778/778 soal non-kosakata di 12 bab terisi (`quickAnswer` + 4 `optionExplains`). Per bab: 07 = 87/87, 08 = 65/65, 09 = 67/67, 10 = 84/84, 11 = 82/82, 12 = 86/86, 13 = 62/62, 14 = 85/85, 15 = 83/83, 17 = 93/93, 20 = 84/84, 24 = 88/88 (termasuk sampel lama per bab).

- Validator per bab `--bab=07` s/d `--bab=24` (12 bab): OK. Validator global: `2125 soal (1914 dilengkapi) — OK`.
- Cakupan non-kosakata N5 kini **1756/1756 (100%)**; tinggal 211 soal kosakata untuk Fase 5.
- Prefiks `BENAR`/`SALAH` (atau `KUNCI`/`BUKAN KUNCI`) tepat pada indeks `answer` di seluruh 778 soal baru; spot-check 12 soal bertanda rawan (Kelompok I/II, とき, ぜんぜん, どちら/どれ, ほしい) sesuai `explain`.
- Commit: `feat(n5): pembahasan per opsi bab 07` … `bab 24` (12 commit, tanpa push).
