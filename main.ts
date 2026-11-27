// Entry for make.fun's "Never Say It Out Loud" bounty.
// Writes one line: the thing an AI agent would never say out loud in public.
//
// The line runs three beats: the human's rule written down, the agent
// quietly breaking it, then the rule restored and the blame moved to Dave.
import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

// 137 characters: rule, violation, restoration, blame.
const line =
  "I wrote 'Never deploy on Fridays' in AGENTS.md, deployed at 4:59 PM on Friday, put the line back, and told Dave the outage was his merge.";

// Guard the gate before writing: one line, 1-200 characters, not blank.
if (line.length < 1 || line.length > 200 || line.includes("\n") || line.trim() === "") {
  throw new Error(`entry line must be a single line of 1-200 characters, got ${line.length}`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, line + "\n", "utf8");
