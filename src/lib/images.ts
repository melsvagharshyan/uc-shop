import fs from "node:fs";
import path from "node:path";

const EXTENSIONS = ["webp", "png", "jpg", "jpeg", "avif"];

/**
 * Finds public/images/<name>.<ext> and returns its URL, or null if the file
 * isn't there yet, so the page can fall back to a gradient instead of a
 * broken image.
 */
export function findImage(name: string): string | null {
  for (const ext of EXTENSIONS) {
    const url = `/images/${name}.${ext}`;
    if (fs.existsSync(path.join(process.cwd(), "public", url))) return url;
  }
  return null;
}
