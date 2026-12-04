# 05 — Fase 5: Pembahasan Pendek Soal Kosakata

**What to build:** Tambahkan `quickAnswer` + 4 `optionExplains` **pendek** untuk 297 soal kosakata yang belum terisi. Satu klausa per opsi (`SALAH: artinya X, bukan Y`), tanpa esai. Fase ini menutup 100% bank N5.

**Blocked by:** 04 — Fase 4

**Status:** ready-for-agent

## Checklist

- [x] Bab 01 (6 ✓) · 02 (10 ✓) · 03 (10 ✓) · 04 (6 ✓) · 05 (10 ✓) · 06 (10 ✓)
- [ ] Bab 07 (13) · 08 (10) · 09 (8) · 10 (16) · 11 (18) · 12 (14) · 13 (13)
- [ ] Bab 14 (15) · 15 (17) · 17 (7) · 20 (16) · 24 (12)
- [x] Bab 16 (17 ✓) · 18 (11 ✓) · 19 (9 ✓) · 21 (16 ✓) · 22 (11 ✓) · 23 (14 ✓) · 25 (8 ✓)
- [ ] Sisa Bab 07–15, 17, 20, 24 (159 soal kosakata)
- [ ] `node tools/validate-bank.mjs --all` lulus
- [ ] Spot-check 5 soal per bab
- [ ] `node tools/build-bank.mjs`
- [ ] Commit per bab, tanpa push

## Catatan

- Untuk kosakata, `quickAnswer` cukup menyebut arti kata kunci; jangan menambah aturan tata bahasa yang tidak relevan.
- Jika opsi berupa kata Jepang (bukan arti Indonesia), jelaskan makna tiap kata, bukan hanya "salah".
- Total sisa 159 soal across 12 bab (`86` soal kosakata Gel.1–2 + `52` soal kosakata Gel.3 + `72` soal lama = `210/369` kosakata terisi per 2026-12-04).
