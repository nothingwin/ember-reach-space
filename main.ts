// main.ts — EMBER REACH: THE LONG SURVEY hand-in program (Node 22, stdlib only).
// Copies game/ and screenshots/ into the output directory and writes
// dossier.json there using buildDossier from vendor/makefun-game.ts.
// MAKEFUN_OUTPUT_DIR stands in for /output outside the grader.
import { buildDossier } from './vendor/makefun-game.ts';
import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = resolve(join(fileURLToPath(import.meta.url), '..'));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ? resolve(process.env.MAKEFUN_OUTPUT_DIR) : '/output';

function copyTree(name: string): void {
  const src = join(repoRoot, name);
  const dst = join(outDir, name);
  if (!existsSync(src)) throw new Error(`main.ts: missing ${name}/ in ${repoRoot}`);
  mkdirSync(dst, { recursive: true });
  cpSync(src, dst, { recursive: true, dereference: false });
}

function main(): void {
  mkdirSync(outDir, { recursive: true });
  for (const name of ['game', 'screenshots']) {
    rmSync(join(outDir, name), { recursive: true, force: true });
    copyTree(name);
  }
  const dossier = buildDossier(outDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    game_max_files: 993,
    game_max_bytes: 50331648,
  });
  writeFileSync(join(outDir, 'dossier.json'), dossier);
  console.log(`EMBER REACH — THE LONG SURVEY handed in at ${outDir} (dossier ${dossier.length} bytes)`);
}

main();
