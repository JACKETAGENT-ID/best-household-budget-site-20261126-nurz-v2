// Program penyerahan entri "Year in Budget" (Node 22, stdlib saja).
// Menyalin app/ dan screenshots/ dari repo ini ke direktori output lalu
// menulis /output/dossier.json dengan pustaka make.fun yang divendor.
// Di luar grader, MAKEFUN_OUTPUT_DIR menggantikan /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function copyTree(name) {
  const src = join(repoRoot, name);
  if (!existsSync(src)) return;
  mkdirSync(join(outDir, name), { recursive: true });
  cpSync(src, join(outDir, name), { recursive: true });
}

mkdirSync(outDir, { recursive: true });
copyTree('app');
copyTree('screenshots');

// Batas yang sama dengan yang dipakai scorer: teks dossier 160 KiB,
// maksimal 4 screenshot @ 256 KiB, app/ maksimal 993 entri / 16 MiB.
writeFileSync(
  join(outDir, 'dossier.json'),
  buildDossier(outDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
