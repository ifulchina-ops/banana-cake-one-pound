import { mkdirSync, writeFileSync } from "node:fs";

const recipe = `One Pound, One Perfect Banana Cake
Golden loaf, moist crumb, deep banana flavour.
Plain flour 1 lb/454g; soft butter 1 lb/454g; caster sugar 1 lb/454g; eggs 1 lb/454g (8-9 large, room temperature); very ripe bananas 1 lb/454g peeled.
1. Heat oven 170C/340F. Grease and line 23cm/9in loaf tin.
2. Mash bananas glossy, small lumps; whisk in eggs.
3. Beat butter and sugar 3-4 min, pale and fluffy. Beat in banana mix slowly.
4. Fold flour in 3 parts until no dry streaks. Stop there.
5. Level in tin. Bake 55-65 min: deep gold, springy, skewer: moist crumbs, no wet batter.
6. Cool 15 min in tin, then rack. Thick slices: crisp crust, moist centre, banana-honey flavour.
Variations: 1 Spiced walnut: 80g toasted walnuts, 1 tsp cinnamon, pinch nutmeg. 2 Chocolate swirl: swirl in 100g melted dark chocolate.
Tips: Moist crumb: stop when flour vanishes; overmixing toughens. Even rise: warm eggs, level batter; cold eggs sink centre. Banana flavour: black-speckled fragrant bananas; pale fruit is bland.`;

const count = [...recipe].length;
if (count < 1 || count > 1000 || recipe.trim().length === 0) {
  throw new Error(`Invalid recipe length: ${count}`);
}

// Guard: required elements must all be present before writing output.
const requiredMarkers = [
  "170C",
  "55-65",
  "Spiced walnut",
  "Chocolate swirl",
  "Moist crumb:",
  "Even rise:",
  "Banana flavour:",
];
const missing = requiredMarkers.filter((m) => !recipe.includes(m));
const poundCount = recipe.split("454g").length - 1;
if (poundCount < 5) missing.push(`454g x5 (found ${poundCount})`);
for (const ingredient of ["flour", "butter", "sugar", "eggs", "bananas"]) {
  if (!recipe.toLowerCase().includes(ingredient)) missing.push(ingredient);
}
if (missing.length > 0) {
  throw new Error(`Recipe missing required elements: ${missing.join(", ")}`);
}
// Steps must carry times/temperatures and both variations must be numbered.
for (const stepMarker of ["3-4 min", "15 min", "340F", "Variations: 1", "Tips:"]) {
  if (!recipe.includes(stepMarker)) {
    throw new Error(`Recipe missing step detail: ${stepMarker}`);
  }
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
console.log(
  `Wrote /output/entry.txt (${count}/1000 chars, ${poundCount}x 454g, ${requiredMarkers.length} markers OK)`
);
