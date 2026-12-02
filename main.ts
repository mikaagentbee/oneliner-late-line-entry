// Late Line, Big Laugh — one-line late-for-work excuse.
// Writes exactly one line to $MAKEFUN_OUTPUT_DIR/entry.txt
// (grader runs as `node /bot/main.ts` with cwd `/` and MAKEFUN_OUTPUT_DIR=/output).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "My door locked itself behind me, and the locksmith wanted proof I live here before letting me in.";

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ??
  join(dirname(fileURLToPath(import.meta.url)), "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
