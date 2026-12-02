# Extraction & Adaptation Report — JLPT N3 Learning Studio

**Generated:** 2026-11-26 | **Mode:** Reference-Adapted Blueprint (Acuan: `01-minna-no-nihongo-n5/`)
**Target Path:** `03-extract-materi-n3-n2/n3/` | **Target Stack:** Vanilla JS + HTML5/CSS3 PWA + Python `serve.py` + Node.js ESM `tools/`

## 1. Summary & Readiness untuk Mode Ngoding

| Item | Count | Catatan |
|------|-------|---------|
| Entities Blueprint | 19 | Fokus 4 Pilar JLPT (`BUNPOU_PATTERN`, `PATTERN_COMPARISON`, `DOKKAI_PASSAGE`, `CHOUKAI_SCRIPT`, `KANJI_ITEM`, `GOI_ITEM`) |
| Use Cases (`UC-001`–`UC-018`) | 18 | Mencakup Goi/Kanji, Bunpou Fungsi+Komparasi, Dokkai Reader, Choukai Blind Mode, & Tryout 3 Seksi |
| Business Rules (`BR-NNN`) | 24 (`21` derived, `3` `[inferred]` dari N5) | Blok ID `BR-001..250`, Zero Romaji |
| Pre-Coding Guardrails | 5 | Menyesuaikan validator & TTS N5 untuk Kanji+Furigana penuh |

## 2. Coverage & Status Sumber

| Path | Status | Keterangan |
|------|--------|------------|
| `03-extract-materi-n3-n2/README.md`, `n3/README.md`, `bahan-sumber/README.md` | ✅ Discanned | Prinsip 4 pilar JLPT & tanpa romaji |
| `01-minna-no-nihongo-n5/**` (Acuan) | ✅ Discanned | Referensi arsitektur PWA, `localStorage`, Voice Router, & validator CLI |
| `03-extract-materi-n3-n2/bahan-sumber/*` | `unknown` (kosong) | Menunggu file PDF/teks sumber N3 dari user |

## 3. Struktur Folder Target Saat Ngoding N3

```text
03-extract-materi-n3-n2/n3/
├── 01-goi-kanji-n3.md / 02-bunpou-n3.md / 03-dokkai-choukai-n3.md  ← hasil ekstrak markdown
├── serve.py                     ← default port 8767
├── tools/
│   ├── build-bank.mjs           ← compile data/bank/n3-*.json -> .js
│   ├── validate-bank.mjs        ← validasi soal 4 pilar (no romaji required)
│   └── validate-choukai.mjs     ← validasi skrip audio Choukai N3
└── web/
    ├── index.html / styles.css / app.js / sw.js / manifest.webmanifest
    └── data/
        ├── kanji-n3.js / goi-n3.js
        ├── bunpou-n3.js / dokkai-n3.js / choukai-n3.js
        └── bank/n3-goi-kanji.json, n3-bunpou.json, n3-dokkai.json, n3-choukai.json (+ .js)
```

## 4. Phase 7a Gate Check (Blueprint N3)

| Gate | Status | Temuan |
|------|--------|--------|
| 1–7 (Redundancy, `[inferred]` tags, Matrix, UC Overlap, Numbering, Value Lists, 100% Mermaid) | ⚠️ WARNING (3 `[inferred]` diwarisi dari N5: `BR-105`, `BR-153`, `BR-204`) | Semua diagram Mermaid valid & `NUMBERING-LOG.md` sinkron; 2 pertanyaan terbuka di `00-Global/REQUIREMENTS-MATRIX.md` (buku sumber & input IME recall) |
