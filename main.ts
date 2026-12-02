import { existsSync, mkdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, isAbsolute, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY = "I'm done navigating. You ignored every turn I gave you, so I'm letting you find it yourself now.";

const scriptDir = dirname(fileURLToPath(import.meta.url));

function resolveOutput(): string {
  if (process.env.MAKEFUN_OUTPUT_DIR) {
    return join(process.env.MAKEFUN_OUTPUT_DIR, "entry.txt");
  }
  if (process.env.OUTPUT_PATH) {
    return process.env.OUTPUT_PATH;
  }
  const arg = process.argv[2];
  if (arg) {
    const resolved = isAbsolute(arg) ? arg : join(scriptDir, arg);
    if (existsSync(resolved) && statSync(resolved).isDirectory()) {
      return join(resolved, "entry.txt");
    }
    return resolved;
  }
  return "/output/entry.txt";
}

const outputPath = resolveOutput();
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, ENTRY, "utf8");
