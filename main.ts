// The Perfect Iced Matcha Latte in Grams
// Writes one short recipe (under 500 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const recipe = [
  "Iced Matcha Latte (1 glass)",
  "4g ceremonial matcha, sifted; 60g water at 75-80°C; 150g cold whole milk; 12g simple syrup; 120g ice.",
  "1. Whisk matcha and water in fast M-shaped strokes, 20-30 seconds, until smooth, lump-free, lightly foamy.",
  "2. Fill a glass with ice, add milk and syrup, stir once.",
  "3. Pour matcha slowly over the ice (or a spoon's back) so it layers on top. Stir before drinking.",
  "Tip: water at 75-80°C, never boiling — hotter water makes matcha bitter and dull.",
].join("\n");

// Gate: UTF-8 text of 1-500 characters, not only white space.
if (recipe.trim().length === 0 || [...recipe].length > 500) {
  throw new Error(`recipe is ${[...recipe].length} characters, outside 1-500`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
