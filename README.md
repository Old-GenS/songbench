# Songbench

A songwriting benchmark for LLMs. A model is given a brief and must write a song in the
[Toneweft](https://github.com/Old-GenS/toneweft) `.song` format; the result is checked by the
Toneweft tools and, ultimately, listened to.

Scaffolding only so far — no example songs or tasks yet.

## Layout

| Path | What goes there |
|---|---|
| `tasks/` | One `.song` per task, written by the model under test (the brief lives in the task's `.md`) |
| `examples/` | Reference songs showing the format and conventions |
| `scripts/verify.mjs` | Runs the objective gates over `tasks/` |
| `tools/player/` | A small static player for listening to a `.song` file in a browser |
| `results/` | One row per run: model, gates, effort, taste note |

## Workflow

```bash
npm install
npx toneweft check tasks                 # parse errors, clashes, off-chord
npx toneweft report tasks/<song>.song    # per-track density, register, load
npx toneweft balance tasks/<song>.song   # loudness balance (needs vite + headless Chrome)
npx toneweft render tasks/<song>.song --out song.mp3   # listen to it
```

The full format and workflow docs ship inside the package:
`node_modules/toneweft/docs/song-format.md`, `workflow.md`, `overview.md`, and the agent skill at
`node_modules/toneweft/skills/toneweft`.

## Reading order

1. `AGENTS.md` — the rules for a model working in this repo.
2. A task's brief in `tasks/`.
3. `node_modules/toneweft/docs/song-format.md`.
