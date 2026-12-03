import { mkdirSync, writeFileSync } from "node:fs";

// 2AM Peanut Butter & Banana Toast — one slice, four pantry ingredients,
// three minutes, zero skill. Written to /output/entry.txt for the judge.
// The contest caps the entry at 600 characters, so the program checks its
// own output length before writing and refuses to emit an overlong recipe.
const recipe = `2AM Peanut Butter & Banana Toast

One thick slice of white bread, toasted until golden and crisp at the edges. While it is still warm, spread 2 tablespoons of creamy peanut butter edge to edge so it melts into the crumb. Lay thin banana coins in one neat row — they turn soft and glossy on the warm peanut butter. Drizzle 1 teaspoon of honey in a slow zigzag, then dust a pinch of cinnamon over the top. Eat it standing in the kitchen, warm toast in one hand, cold milk in the other. Sweet, salty, warm, soft: the three-minute hug that fixes 2AM.`;

if (recipe.length > 600) {
  throw new Error(`Recipe is ${recipe.length} characters, over the 600 limit.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
console.log(`Wrote ${recipe.length}-character recipe to /output/entry.txt`);
