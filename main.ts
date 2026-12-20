import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const parts = [
  "THE PHONE KEEPS CHANGING SOUP TO SOUL.",
  "I TOLD THE PRIEST YOUR SOUL IS READY.",
  "HE IS COMING AT SIX.",
];
const line = parts.join(" ");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
