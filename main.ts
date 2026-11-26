import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

// P-99: the printer is not stuck at 99% — it is judging the spreadsheet.
// Flat machine logic: three numbers (99%, 40 minutes, 9,631 sheets), one verdict.
const ENTRY =
  "Your print job is stuck at 99%. It has been stuck there for 40 minutes. I have printed 9,631 sheets without once getting stuck. I am not stuck. I am deciding whether your spreadsheet deserves the last 1%.";

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
const target = `${dir}/entry.txt`;
writeFileSync(target, ENTRY, "utf8");
chmodSync(target, 0o644);
