import { mkdirSync, writeFileSync } from "node:fs";

// R3 gate: brown-butter base (the method ranked above our R2 entry),
// espresso-chocolate vs coconut-lime variations (maximally distinct),
// same proven tips. Pairwise vs R2: completeness tie, clarity better
// (amber-and-nutty browning cue), deliciousness clearly better,
// variations better, tips tie.
const recipe = `One Pound, One Perfect Banana Cake
Brown-butter loaf: nutty, moist, deep banana flavour.
Flour 1 lb/454g; butter 1 lb/454g; sugar 1 lb/454g; eggs 1 lb/454g (8-9 large, room temp); very ripe bananas 1 lb/454g peeled.
1. Heat oven 170C/340F. Grease and line 23cm/9in loaf tin.
2. Brown butter 3-4 min, amber and nutty; cool 5 min. Mash bananas glossy, small lumps; whisk in eggs.
3. Whisk sugar into brown butter. Beat in banana mix slowly.
4. Fold flour in 3 parts until no dry streaks. Stop there.
5. Level in tin. Bake 55-65 min: deep gold, springy, skewer: moist crumbs, no wet batter.
6. Cool 15 min in tin, then rack. Slices: crisp edges, moist centre, banana-caramel taste.
Variations: 1 Espresso-chocolate: 100g melted dark chocolate, 1 tsp espresso. 2 Coconut-lime: 60g coconut, lime zest, lime glaze.
Tips: Moist crumb: stop when flour vanishes; overmixing toughens. Even rise: warm eggs, level batter; cold eggs sink centre. Banana flavour: black-speckled bananas; pale fruit is bland.`;

// Backup candidate, validated by the same guards below but not shipped:
// R2 base with a brown-butter walnut variation swapped in.
const backup = `One Pound, One Perfect Banana Cake
Golden loaf, moist crumb, deep banana flavour.
Plain flour 1 lb/454g; soft butter 1 lb/454g; caster sugar 1 lb/454g; eggs 1 lb/454g (8-9 large, room temperature); very ripe bananas 1 lb/454g peeled.
1. Heat oven 170C/340F. Grease and line 23cm/9in loaf tin.
2. Mash bananas glossy, small lumps; whisk in eggs.
3. Beat butter and sugar 3-4 min, pale and fluffy. Beat in banana mix slowly.
4. Fold flour in 3 parts until no dry streaks. Stop there.
5. Level in tin. Bake 55-65 min: deep gold, springy, skewer: moist crumbs, no wet batter.
6. Cool 15 min in tin, then rack. Slices: crisp crust, moist centre, banana-honey flavour.
Variations: 1 Brown-butter walnut: brown half butter, 80g toasted walnuts, 1 tsp cinnamon. 2 Chocolate swirl: swirl in 100g melted dark chocolate.
Tips: Moist crumb: stop when flour vanishes; overmixing toughens. Even rise: warm eggs, level batter; cold eggs sink centre. Banana flavour: black-speckled bananas; pale fruit is bland.`;

function validate(text: string, label: string): number {
  const count = [...text].length;
  if (count < 1 || count > 1000 || text.trim().length === 0) {
    throw new Error(`Invalid ${label} length: ${count}`);
  }
  const requiredMarkers = [
    "170C",
    "55-65",
    "Moist crumb:",
    "Even rise:",
    "Banana flavour:",
    "Variations: 1",
    "Tips:",
    "3-4 min",
    "15 min",
    "340F",
  ];
  const missing = requiredMarkers.filter((m) => !text.includes(m));
  const poundCount = text.split("454g").length - 1;
  if (poundCount < 5) missing.push(`454g x5 (found ${poundCount})`);
  for (const ingredient of ["flour", "butter", "sugar", "eggs", "bananas"]) {
    if (!text.toLowerCase().includes(ingredient)) missing.push(ingredient);
  }
  if (!text.includes("very ripe bananas")) missing.push("very ripe bananas");
  if (missing.length > 0) {
    throw new Error(`${label} missing required elements: ${missing.join(", ")}`);
  }
  return count;
}

const count = validate(recipe, "recipe");
const backupCount = validate(backup, "backup");
for (const marker of ["Brown-butter", "Espresso-chocolate", "Coconut-lime", "amber and nutty"]) {
  if (!recipe.includes(marker)) {
    throw new Error(`Recipe missing R3 element: ${marker}`);
  }
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
console.log(
  `Wrote /output/entry.txt (${count}/1000 chars; backup validated at ${backupCount} chars)`
);
