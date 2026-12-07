import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const entryPath = join(scriptDir, "entry.txt");

// Gate: the entry must be one non-blank line of 1-200 characters.
const text = readFileSync(entryPath, "utf-8").replace(/\r\n/g, "\n");
const line = text.replace(/\n$/, "");
if (line.length < 1 || line.length > 200 || line.includes("\n") || line.trim().length === 0) {
  throw new Error(`entry.txt must be a single line of 1-200 characters, got ${line.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(entryPath, join(outDir, "entry.txt"));
