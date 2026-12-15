import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const entry = `Kitchen Perfumery: Inspired-by La Vie Est Belle — 100g
Original blend from its public notes: fruity top, powdery floral heart, sweet praline base. Use oils/absolutes named for each note.
TOP: blackcurrant 1.5g, pear 2.0g
HEART: iris 1.5g, jasmine 2.0g, orange blossom 1.5g
BASE: praline 4.0g, vanilla 3.0g, patchouli 2.0g, tonka bean 2.5g
CARRIER: perfumer's alcohol 80.0g (20g oils + 80g = 100g)
1. Tare a glass beaker on a precision kitchen scale.
2. Weigh in base, then heart, then top; stir 30 seconds.
3. Stir in alcohol slowly until clear.
4. Funnel into a dark spray bottle; cap, label, date it.
5. Macerate 14 days cool and dark, shaking gently daily in week 1, then leave still.
Patch-test first: dab inside your elbow, wait 24 hours, and don't wear it if skin feels irritated.
`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.txt");
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, entry, "utf8");
