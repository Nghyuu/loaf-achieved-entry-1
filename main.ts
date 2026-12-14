// Loaf Achieved: A Flour-Dusted Robot's First Sourdough
//
// A tiny kitchen robot lost its fight with a bag of flour and won
// something better: its first sourdough, hoisted overhead like a
// trophy even as the loaf sags off the edge of the board. One eye
// squints with pride; the other sparkles. The flour sack lies
// toppled at its feet, and there is a floury handprint on its apron.
//
// This program delivers that portrait — entry.png, sitting beside
// this file — into the output directory the grader provides. Before
// copying, it sanity-checks the PNG header so a missing or malformed
// asset fails loudly here rather than silently downstream.

import { chmodSync, copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const EXPECTED_WIDTH = 1024;
const EXPECTED_HEIGHT = 1024;
const MAX_BYTES = 1024 * 1024; // 1 MiB gate

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set; nowhere to deliver the loaf");
}

// --- Verify the portrait before presenting it ---------------------------
// PNG layout: 8-byte signature, then the IHDR chunk whose data starts
// with width and height as big-endian uint32s at offsets 16 and 20.
const bytes = readFileSync(source);
const pngSignature = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const isPng =
  bytes.length > 24 && pngSignature.every((byte, i) => bytes[i] === byte);
if (!isPng) {
  throw new Error("entry.png is not a PNG file");
}
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width !== EXPECTED_WIDTH || height !== EXPECTED_HEIGHT) {
  throw new Error(
    `entry.png is ${width}x${height}, expected ${EXPECTED_WIDTH}x${EXPECTED_HEIGHT}`,
  );
}
if (bytes.length > MAX_BYTES) {
  throw new Error(`entry.png is ${bytes.length} bytes, over the 1 MiB gate`);
}

// --- Deliver -------------------------------------------------------------
mkdirSync(outDir, { recursive: true });

const destination = join(outDir, "entry.png");
copyFileSync(source, destination);
chmodSync(destination, 0o644);

const delivered = statSync(destination).size;
if (delivered !== bytes.length) {
  throw new Error(
    `copied ${delivered} bytes but the source is ${bytes.length} bytes`,
  );
}

console.log(
  `Loaf achieved: entry.png (${width}x${height}, ${delivered} bytes) delivered.`,
);
