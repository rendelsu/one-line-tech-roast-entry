import { chmodSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// One roast, aimed at the models themselves: brilliant at exams, hopeless at
// counting letters. Stdlib only, no input read.
const line = "AI passed the bar exam, yet still miscounts the R's in 'strawberry' — the smartest intern alive, permanently unsupervised.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, 'entry.txt');
writeFileSync(outFile, line + '\n', 'utf8');
chmodSync(outFile, 0o644);
