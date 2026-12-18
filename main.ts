// Three-word outage alert: exactly three words before the parenthesis.
// The laugh is the deadpan personification — staging, which was fine
// all along, politely sending its regards to the production fire.
import { mkdirSync, writeFileSync } from "node:fs";

const alert = "Prod Is Down (staging sends its regards)";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, alert);
