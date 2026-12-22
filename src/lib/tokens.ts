import { readFileSync } from "node:fs";
import { join } from "node:path";

export type ThemedColor = { light: string; dark: string };

const css = readFileSync(join(process.cwd(), "src/styles/tokens.css"), "utf8");

/**
 * Color from `styles/tokens.css`, for output that cannot use CSS variables: the social image and
 * the browser's theme color. Build time only. Unknown names fall back to the ink, as in the CSS.
 */
export function colorToken(name: string): ThemedColor {
  const match = new RegExp(`--${name}: light-dark\\((#\\w+), (#\\w+)\\);`).exec(css);
  if (match) return { light: match[1], dark: match[2] };
  if (name === "ink") throw new Error("--ink not found in src/styles/tokens.css");
  return colorToken("ink");
}
