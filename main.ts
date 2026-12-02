// Letter Snake hand-in (Node 22, standard library only).
// Copies this folder's game/ and screenshots/ into the output directory
// named by MAKEFUN_OUTPUT_DIR and writes dossier.json there with the
// vendored make.fun dossier library. The output directory must be given
// by the environment; there is no fallback location.
//
// Local check:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, lstatSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';
import { DOSSIER_MAX_BYTES, DOSSIER_MAX_IMAGES, DossierError, INDEX_HTML_MAX_BYTES, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error('MAKEFUN_OUTPUT_DIR is not set: pass the output directory in the environment.');
}

mkdirSync(outDir, { recursive: true });
cpSync(join(here, 'game'), join(outDir, 'game'), { recursive: true });
mkdirSync(join(outDir, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(outDir, 'screenshots'), { recursive: true });
}

// The gate's own caps, so a local run refuses what the scorer would.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(outDir, 'dossier.json'), buildDossier(outDir, caps));
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(reportRefusals(outDir, caps, err));
  process.exitCode = 1;
}

// ---- refusal reporting: list every cap the entry breaks, briefly ----
// buildDossier stops at the first problem it meets, so this helper walks
// game/ and screenshots/ itself and prints each one, so a local run shows
// the whole list at once instead of one failure at a time.
function reportRefusals(out: string, caps: DossierCaps, err: Error): string {
  const problems: string[] = [];
  const gameDir = join(out, 'game');
  let entries = 0;
  let bytes = 0;
  let indexBytes = -1;
  const walk = (dir: string, rel: string): void => {
    let listing;
    try {
      listing = readdirSync(dir, { withFileTypes: true });
    } catch {
      problems.push(`game/${rel || ''} cannot be read`);
      return;
    }
    for (const item of listing) {
      const childRel = rel ? `${rel}/${item.name}` : item.name;
      entries++;
      if (Buffer.byteLength(childRel) > caps.game_path_max_bytes) {
        problems.push(`game/${childRel}: path is over ${caps.game_path_max_bytes} bytes`);
      }
      const childPath = join(dir, item.name);
      let stat;
      try {
        stat = lstatSync(childPath);
      } catch {
        problems.push(`game/${childRel}: cannot be read`);
        continue;
      }
      if (stat.isDirectory()) walk(childPath, childRel);
      else if (stat.isFile()) {
        bytes += stat.size;
        if (childRel === 'index.html') indexBytes = stat.size;
      } else {
        problems.push(`game/${childRel}: not a plain file (no links or special files)`);
      }
    }
  };
  if (!existsSync(gameDir)) problems.push('game/ is missing');
  else walk(gameDir, '');
  if (entries > caps.game_max_files) problems.push(`game/ has ${entries} entries (max ${caps.game_max_files})`);
  if (bytes > caps.game_max_bytes) problems.push(`game/ files total ${bytes} bytes (max ${caps.game_max_bytes})`);
  if (indexBytes < 0) problems.push('game/index.html is missing');
  else if (indexBytes > INDEX_HTML_MAX_BYTES) problems.push(`game/index.html is ${indexBytes} bytes (max ${INDEX_HTML_MAX_BYTES})`);

  const shotsDir = join(out, 'screenshots');
  const maxShots = Math.min(caps.screenshots?.max ?? DOSSIER_MAX_IMAGES, DOSSIER_MAX_IMAGES);
  const maxShotBytes = Math.min(caps.screenshots?.max_bytes ?? DOSSIER_MAX_BYTES, DOSSIER_MAX_BYTES);
  if (!existsSync(shotsDir)) {
    problems.push('screenshots/ is missing');
  } else {
    const names = readdirSync(shotsDir).filter((n) => !n.startsWith('.')).sort();
    if (names.length === 0) problems.push('screenshots/ holds no image');
    if (names.length > maxShots) problems.push(`screenshots/ has ${names.length} files (max ${maxShots})`);
    for (const name of names) {
      if (!/^[A-Za-z0-9_][A-Za-z0-9._-]{0,127}$/.test(name)) problems.push(`screenshots/${name}: bad file name`);
      const path = join(shotsDir, name);
      const size = lstatSync(path).size;
      if (size > maxShotBytes) problems.push(`screenshots/${name} is ${size} bytes (max ${maxShotBytes})`);
      const head = readFileSync(path).subarray(0, 3);
      const isPng = head[0] === 0x89 && head[1] === 0x50 && head[2] === 0x4e;
      const isJpeg = head[0] === 0xff && head[1] === 0xd8 && head[2] === 0xff;
      if (!isPng && !isJpeg) problems.push(`screenshots/${name} is neither PNG nor JPEG`);
    }
  }
  if (problems.length === 0) return `main.ts: no dossier.json written: ${err.message}`;
  return [
    `main.ts: no dossier.json written (${problems.length} problem${problems.length === 1 ? '' : 's'}):`,
    ...problems.map((p) => `  ${p}`),
    `(buildDossier stopped at: ${err.message})`,
  ].join('\n');
}
