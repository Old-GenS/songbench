#!/usr/bin/env node
// Run the objective gates over tasks/*.song and print a per-song summary.
// Scaffolding: check + report now; balance (browser) and the no-cheat diff check come later.
import { readdirSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { join } from 'node:path';

const dir = 'tasks';
const songs = readdirSync(dir).filter((f) => f.endsWith('.song'));
if (songs.length === 0) {
  console.log('No songs in tasks/ yet.');
  process.exit(0);
}

let failed = 0;
for (const song of songs) {
  const path = join(dir, song);
  const check = spawnSync('npx', ['toneweft', 'check', path], { encoding: 'utf8' });
  const report = spawnSync('npx', ['toneweft', 'report', path], { encoding: 'utf8' });
  const parseOk = check.status === 0;
  if (!parseOk) failed += 1;

  const summary = (check.stdout + check.stderr).trim().split('\n').slice(-3).join(' | ');
  const load = (report.stdout.match(/load[^\n]*/i) ?? [''])[0].trim();

  console.log(`${song}: ${parseOk ? 'PARSE OK' : 'PARSE FAIL'} — ${summary}${load ? ' — ' + load : ''}`);
}
process.exit(failed ? 1 : 0);
