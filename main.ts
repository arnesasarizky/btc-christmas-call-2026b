// Christmas Day Bitcoin Call — entry program.
//
// Writes the forecast text (a short English BTC analysis ending with a
// concrete Christmas Day 2026 price call) to /output/entry.txt.
// Deterministic: same input, same output, every run. No dependencies.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: 619 chars of reasoned forecast, ending in one headline call
// ($52,000 on Christmas Day), a range, a stated confidence, and the
// condition that would prove it wrong.
const ENTRY =
  "Bitcoin trades $48,300 on 7 December, up 10% in a day and 15% off the $42,000 low printed on 4 December, when a leverage flush knocked it from $53,000 in under 24 hours. The snapback, not the crash, is the signal: forced sellers are out, spot absorbed the dip, and the April 2024 halving still caps new supply at 450 BTC a day while year-end tax-loss selling fades. The risk is a second flush if funding turns deeply negative again or spot ETF flows reverse for several straight sessions. Call: $52,000 on Christmas Day, range $46,000-$56,000, confidence 55%. Wrong if BTC closes a day below $44,000 before 20 December.";

const GATE_MIN = 1;
const GATE_MAX = 800;

function validateEntry(text: string): void {
  if (text.length < GATE_MIN || text.length > GATE_MAX) {
    throw new Error(
      `entry must be ${GATE_MIN}-${GATE_MAX} chars, got ${text.length}`,
    );
  }
  if (text.trim() === "" || text.includes("\n")) {
    throw new Error("entry must be a single non-blank line");
  }
}

validateEntry(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

const written = readFileSync(outPath, "utf8");
if (written !== ENTRY) {
  throw new Error("written entry does not match the intended text");
}
console.log(`wrote ${ENTRY.length} chars to ${outPath}`);
