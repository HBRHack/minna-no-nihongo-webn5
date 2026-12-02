# Numbering Log — Minna no Nihongo I (N5)

Log alokasi blok ID lintas dokumen SA untuk mencegah bentrok nomor saat ekstraksi maupun saat diturunkan ke N4 & N3.

## Blok ID Terpesan (50 ID / Chapter)

| Chapter | Range `BR-NNN` | Range `UC-NNN` | Range `FR-NNN` | Next Available (`BR`) |
|---------|----------------|----------------|----------------|-----------------------|
| `00-Global` | — | — | `FR-001` – `FR-003` (Lintas Modul) | — |
| `BAB-1-Profil-Preferensi-PWA` | `BR-001` – `BR-050` | `UC-001` – `UC-004` | `FR-004` – `FR-007` | `BR-006` |
| `BAB-2-Navigasi-Modul-Materi` | `BR-051` – `BR-100` | `UC-005` – `UC-007` | `FR-008` – `FR-010` | `BR-054` |
| `BAB-3-Bank-Soal-Kuis-TesAkhir` | `BR-101` – `BR-150` | `UC-008` – `UC-011` | `FR-011` – `FR-014` | `BR-107` |
| `BAB-4-Kana-Kotoba-Referensi` | `BR-151` – `BR-200` | `UC-012` – `UC-015` | `FR-015` – `FR-018` | `BR-156` |
| `BAB-5-Kaiwa-Audio-TTS` | `BR-201` – `BR-250` | `UC-016` – `UC-018` | `FR-019` – `FR-021` | `BR-206` |

## Log ID Terpakai

| Prefix | Terpakai | Next Available | Catatan |
|--------|----------|----------------|---------|
| `UC` | `UC-001` – `UC-018` | `UC-019` | Global sequential lintas 5 chapter |
| `PF` | `PF-001` – `PF-008` | `PF-009` | Global sequential (`PF-007` lintas modul di `00-Global`) |
| `FR` | `FR-001` – `FR-021` | `FR-022` | Tertaut di `00-Global/REQUIREMENTS-MATRIX.md` |
| `BR` | `BR-001..005`, `BR-051..053`, `BR-101..106`, `BR-151..155`, `BR-201..205` | per blok di atas | Seluruhnya sinkron dengan `business-rules.md` |
| `INT` | `INT-001` – `INT-004` | `INT-005` | Browser APIs, Google Fonts, Node CLI |
| `NFR` | `NFR-PERF-001`, `NFR-SEC-001`, `NFR-AVAIL-001`, `NFR-SCALE-001` | — | Di `00-Global/SRS-MASTER.md` |
