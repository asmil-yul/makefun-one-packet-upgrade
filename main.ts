// One packet, one genius upgrade: instant noodles, restaurant-grade,
// in a single English sentence of at most 180 characters.
//
// The judge is a chef weighing deliciousness first, then practicality,
// then vivid sensory detail. Variants weighed: peanut butter with chili
// crisp (glossy, nutty, fiery, but a known hack), a soft egg with a
// molten yolk (silky, but the most common upgrade of all), butter and
// lime (round and bright, a little plain), crushed peanuts and herbs
// (texture without transformation), and this one. Frying the seasoning
// packet itself is the genius move: the packet is already there, the
// hot sesame oil blooms its spices darker and more fragrant than hot
// water ever could, and a splash of broth turns it into a sauce that
// coats every curl with a smoky gloss. One pan, one packet, no extra
// shopping, and the result reads like a chef finished the bowl at the
// pass: dark, fragrant, glossy, and still unmistakably one packet.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Fry the seasoning packet in sesame oil until dark and fragrant, then toss the noodles with a splash of broth until every curl shines with smoky, savoury gloss.";

// The gate: one sentence, 1 to 180 characters.
function validate(entry: string): void {
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (entry.length < 1 || entry.length > 180) {
    throw new Error(`entry is ${entry.length} chars; the limit is 180`);
  }
}

validate(ENTRY);

// Write wherever the harness points us, from any working directory.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY + "\n", "utf8");

console.log(ENTRY);
