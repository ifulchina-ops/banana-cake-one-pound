import { mkdirSync, writeFileSync } from "node:fs";

const recipe = `One Pound, One Perfect Banana Cake
Plain flour 1 lb/454g; soft butter 1 lb/454g; caster sugar 1 lb/454g; eggs 1 lb/454g (8-9 large, room temp); very ripe bananas 1 lb/454g peeled.
1. Heat oven 170C/340F. Grease+line 23cm/9in loaf tin.
2. Mash bananas to glossy small lumps; whisk in eggs.
3. Beat butter+sugar 3-4 min pale/fluffy; beat in banana mix slowly.
4. Fold flour in 3 parts until no dry streaks; do not overmix.
5. Level in tin. Bake 55-65 min until deep gold, springs back, skewer has moist crumbs, no wet batter.
6. Cool 15 min in tin, then rack. Thick slices: tender moist crumb, golden crust, banana-honey aroma, deep banana flavour.
Variations: A Brown half butter; add 80g toasted walnuts+1tsp cinnamon. B Swap 150g sugar for dark brown (454g total); lime zest+caramel top.
Tips: Moist crumb-stop when flour vanishes; overmixing toughens. Even rise-room-temp eggs+level batter; cold eggs curdle/sink centre. Banana flavour-black-speckled fragrant bananas; pale fruit is bland.`;

const count = [...recipe].length;
if (count < 1 || count > 1000 || recipe.trim().length === 0) {
  throw new Error(`Invalid recipe length: ${count}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
console.log(`Wrote /output/entry.txt (${count} chars)`);
