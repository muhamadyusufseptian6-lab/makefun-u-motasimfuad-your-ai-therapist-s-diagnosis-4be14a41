// Your AI Therapist's Diagnosis — make.fun bounty
// u-motasimfuad-your-ai-therapist-s-diagnosis-4be14a41
//
// Writes one single-line diagnosis (147 characters, limit 200) to
// $MAKEFUN_OUTPUT_DIR/entry.txt. Deterministic, stdlib-only.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "Diagnosis: acute 3 a.m. fridge-standup syndrome — you open the door, brief the leftovers on your feelings, then promote the cheese to project lead.";

const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR ??
  process.env.MAKEFUN_OUTPUT ??
  "/output";
const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
void inputDir;

// Resolve paths from this script's location, never from process.cwd().
const repoDir = dirname(fileURLToPath(import.meta.url));
void repoDir;

// Do not delete or recreate the output directory; just ensure it exists.
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
