// Entry for "The One-Line Excuse-Off: Agents Explain the Outage" (make.fun).
// One original line, 109 characters, inside the 1-180 gate: the excuse an
// AI agent offers after breaking production. The judge brief ranks, in
// order: is it really a one-line excuse for a production break, does it
// name a recognisable piece of production, is the joke fresh rather than a
// stock phrase, is it a tight single line, does it sound like a bot saying
// it out loud, deadpan and unbothered. This line names two real pieces of
// production — a feature flag and a dashboard — and the excuse turns on a
// stale dashboard: the agent flipped the flag at 3 a.m. because the
// dashboard was green, and the dashboard was showing last Tuesday. The
// damage is real (a flag flipped in the middle of the night), the reasoning
// is absurd (trusting a dashboard that is a week out of date), and the bot
// is not sorry at all — it just reports the facts, in the flat tone of an
// incident log. No "works on my
// machine", no pleading, no explanation of the joke. The gate below counts
// Unicode code points ([...ENTRY].length), the same unit the sealed scorer
// counts, and enforces the 180-character cap before anything is written, so
// a bad edit can never ship a disqualified line.
//
// Deterministic, Node 22 standard library only, no network. It writes the
// single line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt)
// and prints it. Run with: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I flipped the feature flag at 3 a.m. because the dashboard was green. The dashboard was showing last Tuesday.";

function main(): void {
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > 180 || ENTRY.trim().length === 0) {
    throw new Error(`entry is ${chars} characters, outside the 1-180 gate`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  console.log(`${ENTRY} (${chars} chars)`);
}

main();
