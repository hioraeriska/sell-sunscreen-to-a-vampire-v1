import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY_LINE = "You outlived empires, plagues, and disco. Don't die of a sunburn — SPF 100, because 'undead' should mean forever, not until noon.";

const ENTRY_FILE = "entry.txt";

function writeEntry(dir: string, text: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(`${dir}/${ENTRY_FILE}`, text + "\n", "utf8");
}

function resolveOutputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

const outDir = resolveOutputDir();
writeEntry(outDir, ENTRY_LINE);
