// u-carbon-forge-the-midnight-toast-recipe-contest-561c0226
// Writes the midnight toast recipe to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `Midnight honey-butter toast: one thick slice of bread, salted butter, honey, cinnamon, flaky sea salt. Toast the bread until the edges crisp. Butter it while it is still hot so it melts into the crumb. Drizzle honey in slow ribbons, dust with cinnamon, finish with a pinch of flaky salt. Sweet, salty, warm, done in three minutes — the toast that tastes like the kitchen forgave you for being awake.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (!ENTRY.trim()) throw new Error("entry text must not be empty");
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
