// Entry point for The Last Light of Emberwick (Node 22, standard library
// only). It hands the game in: it copies this repository's game/ and
// screenshots/ into the output directory and writes dossier.json there with
// the vendored make.fun library.
//
// The output directory is never deleted or emptied — only created and
// copied into — because the grader runs as uid 65534 with a read-only
// repository directory, where deleting /output fails. Running it twice
// writes byte-identical output.
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { chmodSync, cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Create the output directory if it is not there; never remove anything.
mkdirSync(out, { recursive: true });

// Copy the game in whole: plain static files, no build step.
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });

// Copy the screenshots the game itself rendered.
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// cpSync copies the source files' permission bits, so a read-only
// repository would leave read-only copies behind: a second run into the
// same output directory could then not overwrite them. Make every copied
// file and directory owner-writable, so runs stay repeatable anywhere.
makeWritable(join(out, 'game'));
makeWritable(join(out, 'screenshots'));

/** Add the owner-write bit to every file and directory under `dir`. */
function makeWritable(dir: string): void {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    const mode = statSync(path).mode | 0o200;
    chmodSync(path, mode);
    if (entry.isDirectory()) makeWritable(path);
  }
}

// The caps the gate scores against: the dossier text cap, at most 4
// screenshots of 256 KiB, at most 993 game files of 48 MiB, paths under
// 1000 bytes.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`main.ts: no dossier.json written: ${err.message}`);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
