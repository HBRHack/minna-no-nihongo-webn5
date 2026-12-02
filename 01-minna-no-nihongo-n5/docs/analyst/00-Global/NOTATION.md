# GLOBAL-00: Aturan Inti Pemilihan Notasi

> **Status:** Dikonfirmasi kickoff — 2026-11-26
> **Berlaku untuk:** seluruh dokumen desain proyek N5 (acuan langsung untuk N4 & N3)
> **Standar Rendering:** **100% Mermaid JS** (kotak ASCII/Unicode dilarang untuk diagram)

## PRINSIP DASAR

1. **Notasi dipilih berdasarkan JENIS INFORMASI yang digambarkan** — konsisten untuk tujuan yang sama di seluruh bab.
2. **Seluruh diagram WAJIB dirender dalam blok kode `mermaid` yang valid** (`flowchart LR/TD`, `sequenceDiagram`, `erDiagram`). Keyword ilegal (`usecaseDiagram`, `bpmn`) dilarang.

## MATRIKS KEPUTUSAN NOTASI (7 JENIS INFORMASI → MERMAID)

| # | Notasi | Kapan dipakai | Sintaks Mermaid wajib |
|---|--------|---------------|-----------------------|
| 1 | **FLOWCHART** | Alur proses linear 1 aktor tanpa handoff | `flowchart TD` (`["..."]` + `{"..."}`) |
| 2 | **BPMN** | Alur proses multi-aktor / ada handoff / async timer | `flowchart TD` + `subgraph LANE_X["Nama Aktor"]` |
| 3 | **SEQUENCE DIAGRAM** | Urutan pesan sync (`->>`) / async (`-)`) presisi | `sequenceDiagram` |
| 4 | **ACTIVITY DIAGRAM** | Urutan langkah 1 use case | `flowchart TD` (`((Start))` → `["Langkah"]` → `((End))`) |
| 5 | **USE CASE DIAGRAM** | Scope fungsional ("siapa bisa ngapain") | `flowchart LR` + `subgraph SYS["..."]` + `(["Verb + Noun"])` |
| 6 | **ERD** | Struktur data & relasi entitas | `erDiagram` (`\|\|--\|\|`, `\|\|--o{`, `\|\|--\|{`) |
| 7 | **ARCHITECTURE / COMPONENT** | Layer arsitektur & dependensi eksternal | `flowchart TB` / `flowchart LR` + `subgraph` |

## GUARDRAIL PARSER MERMAID

1. Jangan gunakan `usecaseDiagram` atau `bpmn`.
2. Bungkus label berkarakter khusus (`()`, `/`, `:`, spasi) dengan tanda petik ganda: `A1["Validasi Setup (Bab 1-25)"]`.
3. Gunakan `&lt;&lt;include&gt;&gt;` dan `&lt;&lt;extend&gt;&gt;` untuk stereotype UML.
4. Di `erDiagram`, `type` dan `name` satu token tanpa spasi/kurung (`int best_pct`, `string kana_id`), relasi berpetik ganda (`PROFILES \|\|--o{ CHAPTER_PROGRESS : "menyimpan"`).

## DRILL SCOPE

- **Topik:** Studio Belajar Minna no Nihongo I (N5) — Acuan Arsitektur untuk N4 & N3
- **Lensa:** analyst (`analyst-extract-code`)
- **Kedalaman:** Ringkas & developer-ready (fokus persiapan mode ngoding)
- **Status:** disepakati — 2026-11-26
