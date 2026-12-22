import { existsSync } from "node:fs";
import { join } from "node:path";
import axe from "axe-core";
import { chromium, type Browser, type Page } from "playwright";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { htmlLang, locales, localePath } from "@/lib/i18n/config";
import type { Theme } from "@/lib/theme";

/**
 * Runs every default axe-core rule, contrast included, on the exported site in `out/`.
 * Run `npm run build` first.
 */
const outDir = join(process.cwd(), "out");
const origin = "http://portfolio.test";

const themes: readonly Theme[] = ["light", "dark"];
const viewports = {
  desktop: { width: 1280, height: 800 },
  mobile: { width: 390, height: 844 },
};

const combinations = locales.flatMap((locale) =>
  themes.flatMap((theme) =>
    (["desktop", "mobile"] as const).map((viewport) => ({ locale, theme, viewport })),
  ),
);

let browser: Browser;

beforeAll(async () => {
  if (!existsSync(join(outDir, "index.html"))) {
    throw new Error(
      "out/index.html not found. Run `npm run build` before the accessibility check.",
    );
  }
  // CHROMIUM_PATH is optional: it selects an installed Chromium instead of Playwright's own.
  browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
});

afterAll(async () => {
  await browser?.close();
});

/**
 * Answers requests with files from `out/`, so the check needs no web server or free port.
 * Returns the paths that were not found: a page without its CSS would pass for the wrong reason.
 */
async function serveExport(page: Page): Promise<string[]> {
  const missing: string[] = [];
  await page.route(`${origin}/**`, (route) => {
    const { pathname } = new URL(route.request().url());
    const file = join(outDir, pathname.endsWith("/") ? `${pathname}index.html` : pathname);
    if (existsSync(file)) return route.fulfill({ path: file });
    missing.push(pathname);
    return route.fulfill({ status: 404 });
  });
  return missing;
}

function describeViolations(violations: axe.Result[]): string[] {
  return violations.flatMap(({ id, nodes }) =>
    nodes.map((node) => `${id}: ${node.html}\n${node.failureSummary}`),
  );
}

describe("accessibility of the exported site", () => {
  it.each(combinations)("$locale, $theme theme, $viewport", async ({ locale, theme, viewport }) => {
    const page = await browser.newPage({
      colorScheme: theme,
      reducedMotion: "reduce",
      viewport: viewports[viewport],
    });

    try {
      const missing = await serveExport(page);
      await page.goto(origin + localePath[locale], { waitUntil: "networkidle" });

      // Make sure the intended page and theme are the ones being checked.
      const html = page.locator("html");
      expect(await html.getAttribute("lang")).toBe(htmlLang[locale]);
      expect(await html.getAttribute("data-theme")).toBe(theme);

      expect(missing).toEqual([]);

      await page.evaluate(axe.source);
      const { violations } = await page.evaluate(() => window.axe.run());

      expect(describeViolations(violations)).toEqual([]);
    } finally {
      await page.close();
    }
  });
});

declare global {
  interface Window {
    axe: typeof axe;
  }
}
