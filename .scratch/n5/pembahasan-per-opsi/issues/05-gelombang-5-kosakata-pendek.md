# 05 — Fase 5: Pembahasan Pendek Soal Kosakata

**What to build:** Tambahkan `quickAnswer` + 4 `optionExplains` **pendek** untuk 297 soal kosakata yang belum terisi. Satu klausa per opsi (`SALAH: artinya X, bukan Y`), tanpa esai. Fase ini menutup 100% bank N5.

**Blocked by:** 04 — Fase 4

**Status:** ready-for-agent

## Checklist

- [ ] Bab 01 (6) · 02 (10) · 03 (10) · 04 (6) · 05 (10) · 06 (10)
- [ ] Bab 07 (13) · 08 (10) · 09 (8) · 10 (16) · 11 (18) · 12 (14) · 13 (13)
- [ ] Bab 14 (15) · 15 (17) · 16 (17) · 17 (7) · 18 (11) · 19 (9) · 20 (16)
- [ ] Bab 21 (16) · 22 (11) · 23 (14) · 24 (12) · 25 (8)
- [ ] `node tools/validate-bank.mjs --all` lulus
- [ ] Spot-check 5 soal per bab
- [ ] `node tools/build-bank.mjs`
- [ ] Commit per bab, tanpa push

## Catatan

- Untuk kosakata, `quickAnswer` cukup menyebut arti kata kunci; jangan menambah aturan tata bahasa yang tidak relevan.
- Jika opsi berupa kata Jepang (bukan arti Indonesia), jelaskan makna tiap kata, bukan hanya "salah".
- Total 297 soal = 25 bab, tidak ada bab yang nol.
