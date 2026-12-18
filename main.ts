// Emberfall Duels hand-in program.
//
// The game itself is the static page in game/ — open it in a desktop
// browser and it plays offline, no build step, no network. This program
// is only the courier: it copies game/ and screenshots/ next to itself
// into the grader's /output (or $MAKEFUN_OUTPUT_DIR locally) and writes
// dossier.json there with the vendored make.fun library, which is the
// summary the judge reads. A plain copy plus the deterministic dossier
// builder means two runs write identical bytes.
//
// Local run:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Play:       node serve.ts   then open http://localhost:8080

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, DossierError, type DossierCaps } from "./vendor/makefun-game.ts";

const root = fileURLToPath(new URL(".", import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
cpSync(join(root, "game"), join(outDir, "game"), { recursive: true });
if (existsSync(join(root, "screenshots"))) {
  mkdirSync(join(outDir, "screenshots"), { recursive: true });
  cpSync(join(root, "screenshots"), join(outDir, "screenshots"), { recursive: true });
}

// Caps mirror the scorer's gate: at most 4 screenshots of 256 KiB each,
// at most 993 entries under game/ totalling 48 MiB, paths under 1000
// bytes. Only text_max_bytes shapes the dossier itself.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(outDir, "dossier.json"), buildDossier(outDir, caps));
  console.log("emberfall-duels: game and screenshots copied, dossier.json written");
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(`emberfall-duels: dossier refused: ${err.message}`);
  process.exitCode = 1;
}
