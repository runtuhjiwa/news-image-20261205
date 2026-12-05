/**
 * news-image-20261205 — "THE WORLD — Saturday, 5 December 2026"
 *
 * Validates the entry image and copies it deterministically to the output
 * directory. Node 22, standard library only.
 *
 * Usage:
 *   MAKEFUN_OUTPUT_DIR=out node main.ts
 *
 * The output directory defaults to /output when MAKEFUN_OUTPUT_DIR is unset.
 */
import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const SRC = new URL("./entry.png", import.meta.url);
const MAX_BYTES = 1_048_576;
const EXPECTED_WIDTH = 1024;
const EXPECTED_HEIGHT = 1024;

// PNG file signature: 89 50 4E 47 0D 0A 1A 0A
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

function main(): void {
  const stat = statSync(SRC, { throwIfNoEntry: false });
  if (!stat) {
    fail("entry.png is missing");
  }
  if (stat.size > MAX_BYTES) {
    fail(`entry.png is ${stat.size} bytes, over the 1 MiB limit (${MAX_BYTES})`);
  }

  const buf = readFileSync(SRC);
  if (buf.length < 33 || !buf.subarray(0, 8).equals(PNG_SIGNATURE)) {
    fail("entry.png is not a PNG file (bad signature)");
  }

  // IHDR chunk: length (4) + "IHDR" (4) + width (4, BE) + height (4, BE)
  // A well-formed IHDR chunk is always 13 bytes long.
  if (buf.readUInt32BE(8) !== 13) {
    fail("entry.png has a malformed IHDR chunk (length is not 13)");
  }
  if (buf.toString("ascii", 12, 16) !== "IHDR") {
    fail("entry.png has no IHDR chunk where expected");
  }
  const width = buf.readUInt32BE(16);
  const height = buf.readUInt32BE(20);
  if (width !== EXPECTED_WIDTH || height !== EXPECTED_HEIGHT) {
    fail(
      `entry.png is ${width}x${height}, expected ${EXPECTED_WIDTH}x${EXPECTED_HEIGHT}`,
    );
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const dest = join(outDir, "entry.png");
  copyFileSync(SRC, dest);

  // Confirm the copy is byte-identical to the source.
  const copied = readFileSync(dest);
  if (!copied.equals(buf)) {
    fail("copied entry.png differs from the source");
  }

  console.log(`ok: entry.png (${width}x${height}, ${stat.size} bytes) -> ${dest}`);
}

main();
