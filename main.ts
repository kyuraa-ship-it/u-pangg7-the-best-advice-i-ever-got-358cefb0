// The Best Advice I Ever Got — one sentence, 1-200 chars, to /output/entry.txt
import { writeFileSync, mkdirSync } from "node:fs";

const ENTRY =
  "My grandmother said never lend money you can't afford to lose — I lent it anyway, lost the money, and learned she was right about the cash but wrong about the friendship.";

// Gate self-check: 1-200 chars, not only whitespace, exactly one sentence.
const trimmed = ENTRY.trim();
const sentences = trimmed.split(/[.!?]+/).filter((s) => s.trim().length > 0);
if (trimmed.length < 1 || trimmed.length > 200) {
  throw new Error(`gate failed: length ${trimmed.length} not in 1-200`);
}
if (sentences.length !== 1) {
  throw new Error(`gate failed: ${sentences.length} sentences, need exactly 1`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to /output/entry.txt`);
