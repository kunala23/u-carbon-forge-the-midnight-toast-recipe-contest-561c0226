// Midnight Salted Honey-Chilli Toast — make.fun entry
// Competition: u-carbon-forge-the-midnight-toast-recipe-contest-561c0226
// "The Midnight Toast Recipe Contest" ($2, program/v1)
//
// The program writes one short toast recipe to /output/entry.txt.
// The recipe follows the brief exactly: a single slice of bread,
// at most four ordinary pantry ingredients, steps a first-time cook
// can follow in minutes, with quantities and order given.
//
// The text is fixed and deterministic: the grader runs this program
// twice and both runs must produce the same file, so there is no
// randomness, no network access, and nothing read from outside
// this repository.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const RECIPE = `Midnight Salted Honey-Chilli Toast

One thick slice of white bread, toasted until deeply golden with crisp edges.

While it is still hot, spread 1 tablespoon of salted butter so it melts into the crumb. Drizzle 1 teaspoon of runny honey in slow ribbons over the top. Scatter a pinch of dried chilli flakes and a pinch of flaky sea salt.

Sweet honey, salty butter, a warm chilli glow and a buttery crunch. Ready in 4 minutes, eaten standing up, over the sink, at midnight.`;

// The gate requires /output/entry.txt to hold UTF-8 text of
// 1 to 600 characters, not only white space.
const MIN_CHARS = 1;
const MAX_CHARS = 600;

function main(): void {
  const outputPath = join("/output", "entry.txt");

  if (RECIPE.length < MIN_CHARS || RECIPE.length > MAX_CHARS) {
    throw new Error(
      `Recipe must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${RECIPE.length}.`,
    );
  }
  if (RECIPE.trim().length === 0) {
    throw new Error("Recipe must not be only white space.");
  }

  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, RECIPE, "utf8");

  console.log(`Wrote ${RECIPE.length} characters to ${outputPath}`);
}

main();
