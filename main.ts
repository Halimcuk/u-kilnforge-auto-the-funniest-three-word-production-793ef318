import { existsSync, mkdirSync, writeFileSync, accessSync, constants } from "node:fs";
import { join } from "node:path";

// Three-word outage alert: the pager as an inescapable hunter.
// Escalation in the parenthetical: PTO, then a cave, then 3:07 a.m.
// Exactly three words before the parenthesis; 48 characters in total.
const alert = "Pager Found Me (on PTO, in a cave, at 3:07 a.m.)";

function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv) return fromEnv;
  try {
    if (existsSync("/output")) {
      accessSync("/output", constants.W_OK);
      return "/output";
    }
  } catch {
    // /output exists but is not writable; fall through to local output.
  }
  return join(process.cwd(), "output");
}

const outDir = resolveOutputDir();
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), alert + "\n", "utf8");
console.log(alert);
