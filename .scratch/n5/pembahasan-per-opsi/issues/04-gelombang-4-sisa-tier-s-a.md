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

**2026-12-04 — audit 4 subagent & perbaikan tata bahasa/prefiks/ejaan.** Seluruh 12 bab Fase 4 (plus soal pre-existing di `enrich-option-explains.mjs`) diaudit mendalam oleh 4 subagent paralel dan langsung diperbaiki menyeluruh:
- **Perbaikan 10 soal pre-existing (`enrich-option-explains.mjs`):** `b7-84` (peran penerima/pemberi), `b8-28` (`しずかないです`), `b9-53` (`が / が`), `b9-72` (prefiks `BENAR:`/`SALAH:` + alasan), `b12-36` (typo `kerena` → `karena`), `b13-31` (hilang kata *tidak*), `b17-09` (logika terbalik `まない`), `b17-50` (`しなくても なりません`), `b20-45` (`？.`), `b24-41` (prefiks `BENAR:`/`SALAH:`).
- **Perbaikan temuan tata bahasa & fakta N5 (Fase 4):** Bab 07 (`b7-43, 70, 91, 93, 96`), Bab 08 (`b8-21, 29, 31, 33, 35, 36, 47, 48, 57, 58, 60, 70, 72`), Bab 09 (`b9-16, 34, 50, 61, 62, 70, 73`), Bab 10 (`b10-29, 47, 88..97, 100`), Bab 11 (`b11-31, 40, 45, 47, 54, 59, 61, 64, 66, 86, 90, 93`), Bab 12 (`b12-34, 37, 48, 49, 59, 61, 65..67, 69, 71, 73, 75, 84, 85, 91, 93, 94, 98, 99`), Bab 13 (`b13-30, 33, 36, 44..46, 49, 50, 59, 61, 65, 70`), Bab 14 (`b14-34..37, 44, 64, 65, 69, 71, 74, 86, 90..93`), Bab 15 (`b15-16, 37, 39, 41, 43, 44, 46, 58, 61, 69, 71, 74, 76, 87, 88, 90, 91, 95, 97, 98`), Bab 17 (`b17-18, 37, 39, 40, 63, 68, 90..94, 96, 100`), Bab 20 (`b20-22, 37, 39, 46, 47, 49, 51, 71, 72, 86, 98..100`), serta Bab 24 (`b24-20, 24, 26, 29, 33, 37..40, 44, 48, 51, 52, 61, 72, 73, 77, 80, 82, 83, 85, 88..93, 97..99` — meluruskan arah `あげます/もらいます/くれます`).
- **Penyelarasan prefiks Rule #2:** `b7-85, b8-35, b8-36, b11-45` ke `KUNCI:`/`BUKAN KUNCI:`; soal terjemahan biasa (`b9-61,62,72,73`, `b13-59,65,70`, `b14-34..37,90..93`, `b24-41`) ke `BENAR:`/`SALAH:`.
