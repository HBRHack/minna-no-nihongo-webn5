# 01 — Fase 1: Pembahasan per Opsi Bab Kosong (16, 21, 22, 23, 25)

**What to build:** Tambahkan `quickAnswer` + 4 `optionExplains` untuk **seluruh soal non-kosakata** di lima bab yang saat ini nol pembahasan: Bab 16, 21, 22, 23, 25. Total 414 soal. Gaya penuh (sebut aturan/konjugasi/partikel), bukan sekadar mengulang `explain`.

**Blocked by:** —

**Status:** ready-for-agent

## Checklist

- [ ] Bab 16 — 79 soal non-kosakata
- [ ] Bab 21 — 80 soal non-kosakata
- [ ] Bab 22 — 85 soal non-kosakata
- [ ] Bab 23 — 82 soal non-kosakata
- [ ] Bab 25 — 88 soal non-kosakata
- [ ] `node tools/validate-bank.mjs --bab=16` s/d `--bab=25` lulus
- [ ] Spot-check 5 soal per bab
- [ ] `node tools/build-bank.mjs`
- [ ] Commit per bab, tanpa push

## Catatan

- Bab ini paling terlihat "bolong" karena tidak ada satu pun soal ber-pembahasan.
- Kosakata di bab-bab ini **tidak** dikerjakan di fase ini; masuk Fase 5.
- Sisa kosakata: Bab 16 = 17, Bab 21 = 16, Bab 22 = 11, Bab 23 = 14, Bab 25 = 8.
