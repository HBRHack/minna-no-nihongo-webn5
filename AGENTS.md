# AGENTS.md — Repositori Belajar Bahasa Jepang (N5 → N4 → N3 → N2)

Repositori ini berisi 4 konteks level belajar yang **terpisah secara ketat** (materi, kosakata, bank soal, dan storage key tidak boleh dicampur antar level). Lihat [`CONTEXT-MAP.md`](./CONTEXT-MAP.md) untuk peta konteks tiap folder.

## Agent skills

### Issue tracker

Local markdown issue tracker under `.scratch/<context>/<feature>/` (isolated per level N4, N3, N2). See `docs/agents/issue-tracker.md`.

### Triage labels

Canonical 5 default triage labels (`needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`). See `docs/agents/triage-labels.md`.

### Domain docs

Multi-context layout via root `CONTEXT-MAP.md` pointing to isolated `CONTEXT.md` and `docs/adr/` per level (`01-minna-no-nihongo-n5`, `02-minna-no-nihongo-n4`, `03-extract-materi-n3-n2/n3`, `03-extract-materi-n3-n2/n2`). See `docs/agents/domain.md`.
