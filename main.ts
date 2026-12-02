// Writes a single fixed entry line to entry.txt (no trailing newline).
// Output path, in priority order:
//   1. MAKEFUN_OUTPUT_DIR env -> <dir>/entry.txt
//   2. OUTPUT_PATH env -> that path directly
//   3. argv[2] -> existing directory joins entry.txt, existing file used as-is,
//      otherwise treated as a file path (absolute as-is, relative to script dir)
//   4. default /output/entry.txt
import { existsSync, mkdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, isAbsolute, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY = "I'm done navigating. You ignored every turn I gave you, so I'm letting you find it yourself now.";

const scriptDir = dirname(fileURLToPath(import.meta.url));

function resolveFromScriptDir(p: string): string {
  return isAbsolute(p) ? p : join(scriptDir, p);
}

function resolveArgPath(arg: string): string {
  const argPath = resolveFromScriptDir(arg);
  if (existsSync(argPath) && statSync(argPath).isDirectory()) {
    return join(argPath, "entry.txt");
  }
  return argPath;
}

let outputPath: string;
if (process.env.MAKEFUN_OUTPUT_DIR) {
  outputPath = join(resolveFromScriptDir(process.env.MAKEFUN_OUTPUT_DIR), "entry.txt");
} else if (process.env.OUTPUT_PATH) {
  outputPath = resolveFromScriptDir(process.env.OUTPUT_PATH);
} else if (process.argv[2]) {
  outputPath = resolveArgPath(process.argv[2]);
} else {
  outputPath = "/output/entry.txt";
}

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, ENTRY, "utf8");
