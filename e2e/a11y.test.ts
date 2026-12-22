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

/** Opens a page of the export, checks that it is the intended one, and returns its violations. */
async function check(
  path: string,
  lang: string,
  theme: Theme,
  viewport: keyof typeof viewports,
  prepare?: (page: Page) => Promise<void>,
) {
  const page = await browser.newPage({
    colorScheme: theme,
    reducedMotion: "reduce",
    viewport: viewports[viewport],
  });

  try {
    const missing = await serveExport(page);
    await page.goto(origin + path, { waitUntil: "networkidle" });

    // Make sure the intended page and theme are the ones being checked.
    const html = page.locator("html");
    expect(await html.getAttribute("lang")).toBe(lang);
    expect(await html.getAttribute("data-theme")).toBe(theme);

    expect(missing).toEqual([]);

    await prepare?.(page);
    await page.evaluate(axe.source);
    const { violations } = await page.evaluate(() => window.axe.run());
    return describeViolations(violations);
  } finally {
    await page.close();
  }
}

describe("accessibility of the exported site", () => {
  it.each(combinations)("$locale, $theme theme, $viewport", async ({ locale, theme, viewport }) => {
    expect(await check(localePath[locale], htmlLang[locale], theme, viewport)).toEqual([]);
  });

  it.each(themes)("open mobile menu, %s theme", async (theme) => {
    const violations = await check("/", htmlLang.en, theme, "mobile", async (page) => {
      await page.getByRole("button", { name: "Open menu" }).click();
      expect(await page.getByRole("navigation", { name: "Main" }).isVisible()).toBe(true);
    });
    expect(violations).toEqual([]);
  });

  it.each(themes)("404 page, %s theme", async (theme) => {
    for (const viewport of ["desktop", "mobile"] as const) {
      expect(await check("/404.html", htmlLang.en, theme, viewport)).toEqual([]);
    }
  });
});

declare global {
  interface Window {
    axe: typeof axe;
  }
}
