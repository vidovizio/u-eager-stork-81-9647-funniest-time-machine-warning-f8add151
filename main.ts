import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY_LINE = 'WARNING: Do not high-five your past self. The paradox voids your existence warranty.';

function ensureDir(dir: string): void {
  mkdirSync(dir, { recursive: true });
}

function writeAndVerify(outputDir: string, content: string): void {
  const outputPath = join(outputDir, 'entry.txt');
  writeFileSync(outputPath, content, 'utf8');
  
  const written = readFileSync(outputPath, 'utf8');
  if (written !== content) {
    throw new Error('Entry verification failed: written content does not match constant');
  }
  console.error(`Entry written: ${written.length} characters`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
ensureDir(outputDir);
writeAndVerify(outputDir, ENTRY_LINE);