import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "I'm late because my snooze button and I opened negotiations at 6:00, settled at 8:15, and the pillow signed before I saw the terms.";

if (entry.trim().length === 0) throw new Error("Entry must not be empty.");
const characterCount = Array.from(entry).length;
if (characterCount > 140) throw new Error("Entry must be at most 140 characters.");
// Preserve the supplied entry's exact length as well as the bounty limit.
if (characterCount !== 131) throw new Error("Expected the supplied 131-character entry.");
if (/[\r\n\u0085\u2028\u2029]/u.test(entry)) throw new Error("Entry must not contain line breaks.");
if (!/^[^.!?]+[.!?]$/u.test(entry)) throw new Error("Entry must be exactly one sentence.");

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
