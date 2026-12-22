import fs from "node:fs";
import path from "node:path";

/**
 * Returns the public URL of the first optional asset that exists in /public,
 * or null. Lets the page pick up a company logo as soon as the file is dropped in,
 * without code changes. Runs at build time only.
 */
export function findPublicAsset(candidates: string[]): string | null {
  const publicDir = path.join(process.cwd(), "public");
  const found = candidates.find((url) => fs.existsSync(path.join(publicDir, url)));
  return found ?? null;
}

/** Company logo for a slug, e.g. "sap" -> /static/logos/sap.svg, or null. */
export function findLogo(slug: string): string | null {
  return findPublicAsset(["svg", "png", "webp"].map((ext) => `/static/logos/${slug}.${ext}`));
}
