# GLOBAL-00: Aturan Inti Pemilihan Notasi — JLPT N3

> **Status:** Disepakati (acuan `01-minna-no-nihongo-n5/docs/analyst/00-Global/NOTATION.md`) — 2026-11-26
> **Standar Rendering:** **100% Mermaid JS** (dilarang ASCII box atau keyword ilegal `usecaseDiagram`/`bpmn`).

- Flowchart: `flowchart TD` | BPMN swimlane: `flowchart TD` + `subgraph LANE_X["..."]`
- Sequence: `sequenceDiagram` | Use Case: `flowchart LR` + `subgraph SYS["..."]` + `(["Verb + Noun"])`
- ERD: `erDiagram` (`type name` 1 token, relasi berpetik ganda)
