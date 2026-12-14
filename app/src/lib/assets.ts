import fs from "node:fs";
import path from "node:path";

/**
 * Returns the public URL of the first optional asset that exists in /public,
 * or null. Lets the page pick up a portrait or logo as soon as the file is
 * dropped in, without code changes. Runs at build time only.
 */
export function findPublicAsset(candidates: string[]): string | null {
  const publicDir = path.join(process.cwd(), "public");
  const found = candidates.find((url) => fs.existsSync(path.join(publicDir, url)));
  return found ?? null;
}

export const PORTRAIT_SRC = findPublicAsset([
  "/static/images/portrait.webp",
  "/static/images/portrait.jpg",
  "/static/images/portrait.png",
]);

export const LOGO_SRC = findPublicAsset(["/static/images/logo.svg", "/static/images/logo.png"]);

/** Company logo for a slug, e.g. "sap" -> /static/logos/sap.svg, or null. */
export function findLogo(slug: string): string | null {
  return findPublicAsset(["svg", "png", "webp"].map((ext) => `/static/logos/${slug}.${ext}`));
}
