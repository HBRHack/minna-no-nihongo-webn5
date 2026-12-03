# 04 — Fase 4: Sisa Pembahasan Bab Tier S & A (07–15, 17, 20, 24)

**What to build:** Tuntaskan sisa soal non-kosakata di 12 bab yang sudah dapat sampel 12–16 soal. Fase ini menutup semua bolong non-kosakata di bab prioritas. Total 778 soal.

**Blocked by:** 03 — Fase 3

**Status:** ready-for-agent

## Checklist

- [ ] Bab 07 — 71 soal
- [ ] Bab 08 — 49 soal
- [ ] Bab 09 — 51 soal
- [ ] Bab 10 — 68 soal
- [ ] Bab 11 — 66 soal
- [ ] Bab 12 — 70 soal
- [ ] Bab 13 — 46 soal
- [ ] Bab 14 — 69 soal
- [ ] Bab 15 — 67 soal
- [ ] Bab 17 — 81 soal
- [ ] Bab 20 — 68 soal
- [ ] Bab 24 — 72 soal
- [ ] `node tools/validate-bank.mjs --all` lulus
- [ ] Spot-check 5 soal per bab
- [ ] `node tools/build-bank.mjs`
- [ ] Commit per bab, tanpa push

## Catatan

- Setelah fase ini selesai, **semua** soal non-kosakata N5 (1.756) punya pembahasan per opsi.
- Jangan mengubah 12–16 soal yang sudah ada di tiap bab; script enrichment harus idempoten (lewati id yang sudah terisi atau tulis ulang dengan nilai sama).
- Sisa kosakata: 07 = 13, 08 = 10, 09 = 8, 10 = 16, 11 = 18, 12 = 14, 13 = 13, 14 = 15, 15 = 17, 17 = 7, 20 = 16, 24 = 12 (Fase 5).
