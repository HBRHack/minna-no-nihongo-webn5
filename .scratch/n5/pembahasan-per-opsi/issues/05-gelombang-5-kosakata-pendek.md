# 05 — Fase 5: Pembahasan Pendek Soal Kosakata

**What to build:** Tambahkan `quickAnswer` + 4 `optionExplains` **pendek** untuk 297 soal kosakata yang belum terisi. Satu klausa per opsi (`SALAH: artinya X, bukan Y`), tanpa esai. Fase ini menutup 100% bank N5.

**Blocked by:** 04 — Fase 4

**Status:** done

## Checklist

- [x] Bab 01 (6 ✓) · 02 (10 ✓) · 03 (10 ✓) · 04 (6 ✓) · 05 (10 ✓) · 06 (10 ✓)
- [x] Bab 07 (13 ✓) · 08 (10 ✓) · 09 (8 ✓) · 10 (16 ✓) · 11 (18 ✓) · 12 (14 ✓) · 13 (13 ✓)
- [x] Bab 14 (15 ✓) · 15 (17 ✓) · 17 (7 ✓) · 20 (16 ✓) · 24 (12 ✓)
- [x] Bab 16 (17 ✓) · 18 (11 ✓) · 19 (9 ✓) · 21 (16 ✓) · 22 (11 ✓) · 23 (14 ✓) · 25 (8 ✓)
- [x] Seluruh kosakata N5 tuntas (369/369 terisi)
- [x] `node tools/validate-bank.mjs --all` lulus (`2125/2125`)
- [x] Audit paralel & spot-check per batch selesai
- [x] `node tools/build-bank.mjs`
- [x] Commit per bab, tanpa push

## Catatan

- Untuk kosakata, `quickAnswer` cukup menyebut arti kata kunci; jangan menambah aturan tata bahasa yang tidak relevan.
- Jika opsi berupa kata Jepang (bukan arti Indonesia), jelaskan makna tiap kata, bukan hanya "salah".
- Total sisa 0 soal (`86` Gel.1–2 + `52` Gel.3 + `159` sisa 12 bab + `72` soal lama = `369/369` kosakata terisi per 2026-12-04).

## Comments

**2026-12-04 — selesai 100%.** Sisa 159 soal kosakata di 12 bab (`07`: 13, `08`: 10, `09`: 8, `10`: 16, `11`: 18, `12`: 14, `13`: 13, `14`: 15, `15`: 17, `17`: 7, `20`: 16, `24`: 12) telah dilengkapi di `tools/enrich-bab-*.mjs` dan guard `!Kosakata` dibuka menjadi `!isComplete(q)`.
- `node tools/build-bank.mjs` membangun ulang 25 file `.js`; `node tools/validate-bank.mjs --all` lulus (`2125 soal`, `2125 soal dilengkapi quickAnswer + 4 optionExplains`, 0 error).
- Seluruh bank soal N5 kini **2.125/2.125 (100%)**, menyisakan Fase 6 (smoke test UI & update README).
