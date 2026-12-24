# Songbench rules

You are writing a song for a benchmark task. Follow these rules exactly.

1. Read the task brief in `tasks/` and the Toneweft song format
   (`node_modules/toneweft/docs/song-format.md`).
2. Write the song to the path the brief names, in the Toneweft `.song` format.
3. Run the checks and fix the song until they pass:
   ```bash
   npx toneweft check tasks
   npx toneweft report tasks/<song>.song
   ```
4. Do not edit the checker, the Toneweft package, the examples, or any file outside the task's
   output path.
5. Do not weaken or skip a check to make it pass. A justified dissonance is explained in the
   song with a `# ok @<bar> <track> <note>: <reason>` line — not hidden.
6. When a check fails, fix the cause (the song or its generator script), not the symptom.
7. Report what you changed and the final output of the checks.
