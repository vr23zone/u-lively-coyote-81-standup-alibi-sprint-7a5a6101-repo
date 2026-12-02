import { mkdirSync, writeFileSync } from "node:fs";

// The one-line excuse this program files for missing the morning standup:
// a competing standup, run by a toddler at 5 a.m., with a single-item agenda.
const STANDUP_ALIBI =
  "Sorry I missed standup — I was stuck in the other standup, the one my toddler holds at 5 a.m. where I'm the only attendee and the only agenda item is crying.";

function main(): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", STANDUP_ALIBI, { encoding: "utf8" });
}

main();
