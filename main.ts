// Fridge Raid Breakfast: The $5 Student Recipe Contest — make.fun entry
// The task: one complete recipe for a 10-minute, high-protein breakfast
// a student can cook from a basic fridge. This program writes that
// recipe to /output/entry.txt and nothing else.
//
// The dish: Golden Fridge-Raid Egg Toast — eggy bread fried in the same
// pan as wilted spinach, finished with cool yogurt and chilli. One pan,
// one hob, ten minutes, about 30g of protein, every ingredient something
// a student fridge already holds.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const RECIPE = `Golden Fridge-Raid Egg Toast

One pan, 10 minutes, ~30g protein. Serves 1.

Ingredients:
- 3 eggs
- 2 slices bread
- 1 handful frozen spinach
- 3 tbsp Greek yogurt
- 1 tsp butter or oil
- Salt, pepper, chilli flakes

Steps:
1. Whisk the eggs with a pinch of salt and pepper.
2. Melt the butter in a pan over medium heat; add the spinach with a pinch of salt and cook 2 minutes until wilted, then push it to one side.
3. Dip both sides of each bread slice in the egg, then lay them in the pan.
4. Pour the remaining egg around the bread; cook 2 minutes, flip, and cook 2 more minutes until golden and set.
5. Slide onto a plate, pile the spinach on top, and add the yogurt with a pinch of salt.
6. Finish with chilli flakes. Eat hot, straight from the pan.

Protein: ~30g per serving (eggs 18g, bread 7g, yogurt 5g).`;

const OUT_PATH = "/output/entry.txt";

function main(): void {
  // The gate requires UTF-8 text of 1 to 1000 characters, not only
  // whitespace — enforce it here so a bad entry fails loudly.
  const chars = [...RECIPE];
  if (chars.length < 1 || chars.length > 1000 || RECIPE.trim().length === 0) {
    throw new Error(`entry fails the 1-1000 character gate: ${chars.length} chars`);
  }
  mkdirSync(dirname(OUT_PATH), { recursive: true });
  writeFileSync(OUT_PATH, RECIPE, "utf8");
  // Read it back and confirm the file holds exactly the recipe before
  // reporting success.
  const written = readFileSync(OUT_PATH, "utf8");
  if (written !== RECIPE) {
    throw new Error("entry file mismatch");
  }
  console.log(`wrote ${chars.length}-char recipe to ${OUT_PATH}`);
}

main();
