// One-Line Office Joke Laugh-Off — entry program.
//
// Writes a single original one-line joke about office life to
// <output>/entry.txt (1-200 chars, UTF-8). Stdlib only, no network,
// no input files: the joke is authored here, in this file.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "My boss calls it synergy when he takes credit for my work and accountability when I take the blame for his.";

function outputDir(): string {
  // Prefer the grader's output dir; fall back to the bot dir, then cwd.
  const fromEnv =
    process.env.MAKEFUN_OUTPUT_DIR || process.env.MAKEFUN_BOT_DIR || "";
  return fromEnv || process.cwd();
}

function main(): void {
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const text = JOKE;
  if (text.length < 1 || text.length > 200) {
    throw new Error(`joke is ${text.length} chars, must be 1-200`);
  }
  writeFileSync(join(dir, "entry.txt"), text, "utf8");
}

main();
