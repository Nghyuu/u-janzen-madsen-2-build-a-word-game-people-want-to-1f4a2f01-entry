// Rung Rush hand-in (Node 22, standard library only).
//
// The game is plain static files in game/ beside this file, and the
// screenshots the maker took are in screenshots/. This program copies both
// into the output directory the grader provides and writes dossier.json
// there with the vendored make.fun library, so the judge can read the entry.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   MAKEFUN_OUTPUT_DIR=/tmp/rung-out node main.ts
// The variable is required: without it the program refuses to guess where
// to write, instead of dropping files into some default folder.

import { chmodSync, cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error('MAKEFUN_OUTPUT_DIR is not set; refusing to write anywhere else.');
}

// Pre-flight: fail early with a plain message when the hand-in is
// incomplete, instead of letting the dossier builder report it later.
const gameDir = join(repoRoot, 'game');
const shotsDir = join(repoRoot, 'screenshots');
if (!existsSync(join(gameDir, 'index.html'))) {
  throw new Error('game/index.html is missing; nothing to hand in.');
}
if (!existsSync(shotsDir)) {
  throw new Error('screenshots/ is missing; the entry needs 3 or 4 screenshots.');
}
const shotCount = readdirSync(shotsDir).filter((name) => !name.startsWith('.')).length;
if (shotCount < 3 || shotCount > 4) {
  throw new Error(`screenshots/ holds ${shotCount} images; the entry needs 3 or 4.`);
}

// Make the output folder if it is missing, then copy the two handed-in
// trees into it. The output folder itself is never removed, and nothing
// already in it is deleted — only game/ and screenshots/ are refreshed.
mkdirSync(outDir, { recursive: true });
cpSync(gameDir, join(outDir, 'game'), { recursive: true });
cpSync(shotsDir, join(outDir, 'screenshots'), { recursive: true });

// The grader reads /output as another user, so every folder we created
// under it must be readable (0755) and every file readable (0644). Each
// chmod is guarded: a platform that forbids it still gets a dossier.
// The output folder itself is never chmodded, only what sits inside it.
function makeReadable(path: string): void {
  if (!existsSync(path)) return;
  const info = statSync(path);
  try {
    chmodSync(path, info.isDirectory() ? 0o755 : 0o644);
  } catch {
    // Read-only filesystem or restricted user: keep going.
  }
  if (info.isDirectory()) {
    for (const entry of readdirSync(path)) makeReadable(join(path, entry));
  }
}
makeReadable(join(outDir, 'game'));
makeReadable(join(outDir, 'screenshots'));

// The caps the scorer enforces: only the source-text cap shapes the
// dossier bytes; the rest refuse an entry the scorer would refuse.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(outDir, 'dossier.json'), buildDossier(outDir, caps));
  makeReadable(join(outDir, 'dossier.json'));
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`main.ts: no dossier.json written: ${err.message}`);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
console.log(`main.ts: handed in game/ + screenshots/ (${shotCount} shots) to ${outDir}`);
