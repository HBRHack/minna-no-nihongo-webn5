# Domain Docs

How the engineering skills should consume this repo's domain documentation when exploring the codebase.

## Before exploring, read these

- **`CONTEXT-MAP.md`** at the repo root — points to one isolated `CONTEXT.md` per level (`01-minna-no-nihongo-n5`, `02-minna-no-nihongo-n4`, `03-extract-materi-n3-n2/n3`, `03-extract-materi-n3-n2/n2`). Read **only** the `CONTEXT.md` relevant to the level being worked on.
- **`docs/adr/`** inside the active level folder (e.g. `02-minna-no-nihongo-n4/docs/adr/`, `03-extract-materi-n3-n2/n3/docs/adr/`, `03-extract-materi-n3-n2/n2/docs/adr/`).
- **`docs/analyst/`** inside the active level folder for SA specifications, schemas, and business rules.

If any of these files don't exist, **proceed silently**. Don't flag their absence; don't suggest creating them upfront. The `/domain-modeling` skill creates them lazily when terms or decisions actually get resolved.

## File structure

Multi-context repo (isolated per JLPT level — materials must NEVER be mixed):

```text
/
├── AGENTS.md
├── CONTEXT-MAP.md
├── docs/agents/
├── 01-minna-no-nihongo-n5/
│   ├── CONTEXT.md
│   └── docs/analyst/
├── 02-minna-no-nihongo-n4/
│   ├── AGENTS.md
│   ├── CONTEXT.md
│   └── docs/{adr/, analyst/}
└── 03-extract-materi-n3-n2/
    ├── n3/
    │   ├── AGENTS.md
    │   ├── CONTEXT.md
    │   └── docs/{adr/, analyst/}
    └── n2/
        ├── AGENTS.md
        ├── CONTEXT.md
        └── docs/adr/
```

## Use the glossary's vocabulary

When your output names a domain concept (in an issue title, a refactor proposal, a hypothesis, a test name), use the term as defined in the active level's `CONTEXT.md` and `docs/analyst/00-Global/GLOSSARY.md`.

## Flag ADR conflicts

If your output contradicts an existing ADR, surface it explicitly rather than silently overriding:

> _Contradicts ADR-0001 — but worth reopening because…_
