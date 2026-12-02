import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "You outlived empires, plagues, and disco. Don't die of a sunburn — SPF 100, because 'undead' should mean forever, not until noon.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE + "\n", "utf8");
