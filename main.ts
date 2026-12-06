import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My last $100 buys my dad the steak dinner he never orders for himself \u2014 he spent twenty years eating the burnt ends so we could have the good cuts, so this time the good cut is his.";

const MIN_LENGTH = 1;
const MAX_LENGTH = 280;

function validateEntry(line: string): void {
  if (line.length < MIN_LENGTH || line.length > MAX_LENGTH) {
    throw new Error(
      `entry must be ${MIN_LENGTH}-${MAX_LENGTH} characters, got ${line.length}`,
    );
  }
  if (line.includes("\n")) {
    throw new Error("entry must be a single line");
  }
}

validateEntry(LINE);

function main(): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", LINE, "utf8");
}

main();
