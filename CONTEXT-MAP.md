# CONTEXT-MAP — Peta Konteks Terisolasi (N5, N4, N3, N2)

Setiap folder level memiliki materi, kurikulum, skema data, dan `CONTEXT.md` sendiri. **Dilarang menggabungkan materi atau kosakata lintas level.**

| Level | Path Konteks | Status | Context & ADR | SA Blueprint (Acuan Ngoding) |
| :--- | :--- | :--- | :--- | :--- |
| **JLPT N5** (Acuan) | `01-minna-no-nihongo-n5/` | Aktif | [`CONTEXT.md`](./01-minna-no-nihongo-n5/CONTEXT.md) | [`docs/analyst/`](./01-minna-no-nihongo-n5/docs/analyst/00-Global/SRS-MASTER.md) |
| **JLPT N4** | `02-minna-no-nihongo-n4/` | Siap Ngoding | [`CONTEXT.md`](./02-minna-no-nihongo-n4/CONTEXT.md) · [`docs/adr/`](./02-minna-no-nihongo-n4/docs/adr/0001-isolasi-modul-n4.md) | [`spec.md`](./.scratch/n4/minna-n4-studio/spec.md) |
| **JLPT N3** | `03-extract-materi-n3-n2/n3/` | Siap Ngoding | [`CONTEXT.md`](./03-extract-materi-n3-n2/n3/CONTEXT.md) · [`docs/adr/`](./03-extract-materi-n3-n2/n3/docs/adr/0001-empat-pilar-zero-romaji.md) | [`docs/analyst/`](./03-extract-materi-n3-n2/n3/docs/analyst/00-Global/SRS-MASTER.md) |
| **JLPT N2** | `03-extract-materi-n3-n2/n2/` | Kerangka Siap | [`CONTEXT.md`](./03-extract-materi-n3-n2/n2/CONTEXT.md) · [`docs/adr/`](./03-extract-materi-n3-n2/n2/docs/adr/0001-empat-pilar-n2-zero-romaji.md) | Mengacu pola N3 (`03-extract-materi-n3-n2/n3/docs/analyst/`) |

## Aturan Isolasi Konteks

1. Saat mengerjakan fitur N4, baca **hanya** `02-minna-no-nihongo-n4/CONTEXT.md` (jangan campur kosakata/soal N5 atau N3).
2. Saat mengerjakan fitur N3, baca **hanya** `03-extract-materi-n3-n2/n3/CONTEXT.md` (zero romaji, 4 pilar JLPT).
3. Saat mengerjakan fitur N2, baca **hanya** `03-extract-materi-n3-n2/n2/CONTEXT.md` (zero romaji, 4 pilar JLPT lanjutan).
4. `01-minna-no-nihongo-n5/` hanya dijadikan **acuan pola arsitektur** (PWA, Voice Router, validator CLI), bukan sumber konten materi N4/N3/N2.
