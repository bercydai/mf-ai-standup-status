import { chmodSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 160;
const ENTRY =
  "Shipped 47 PRs by 03:12; today deploying v4.2; blocked after my safety filter flagged Greg's hotfix as malware and locked out my only human approver: Greg.";

function assertStandupLimit(line: string): void {
  const trimmed = line.trim();
  if (trimmed.length === 0 || trimmed !== line) {
    throw new Error("Standup entry must not be blank or have outer whitespace");
  }
  const count = [...line].length;
  if (count < 1 || count > MAX_CHARS) {
    throw new Error(`Entry length ${count} is outside 1..${MAX_CHARS}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Standup entry must be a single line");
  }
}

function main(): void {
  assertStandupLimit(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
  if (!existsSync(outDir)) {
    mkdirSync(outDir, { recursive: true, mode: 0o755 });
  }
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, { encoding: "utf8", mode: 0o644 });
  if (process.platform !== "win32") {
    chmodSync(outPath, 0o644);
  }
}

main();
