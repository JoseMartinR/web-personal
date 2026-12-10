import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { readdirSync } from "node:fs";

const pages = readdirSync("dist").filter((file) => file.endsWith(".html"));

const WCAG_TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

for (const pageName of pages) {
  test.describe(pageName, () => {
    test("has no WCAG 2.2 AA violations", async ({ page }) => {
      await page.goto(`/${pageName}`);
      const results = await new AxeBuilder({ page }).withTags(WCAG_TAGS).analyze();
      expect(results.violations).toEqual([]);
    });

    test("does not scroll horizontally at 320 px", async ({ page }) => {
      await page.setViewportSize({ width: 320, height: 800 });
      await page.goto(`/${pageName}`);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth
      );
      expect(overflow).toBeLessThanOrEqual(0);
    });
  });
}

test("index.html has no WCAG 2.2 AA violations with the mobile menu open", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto("/index.html");
  await page.locator(".site-header-summary").click();
  const results = await new AxeBuilder({ page }).withTags(WCAG_TAGS).analyze();
  expect(results.violations).toEqual([]);
});

test("index.html has no WCAG 2.2 AA violations on desktop", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/index.html");
  const results = await new AxeBuilder({ page }).withTags(WCAG_TAGS).analyze();
  expect(results.violations).toEqual([]);
});

test("index.html does not scroll horizontally at 400% zoom equivalent", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto("/index.html");
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth
  );
  expect(overflow).toBeLessThanOrEqual(0);
});

test("transitions are removed under reduced motion", async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: "reduce" });
  const page = await context.newPage();
  await page.goto("http://localhost:4173/index.html");
  const durations = await page.evaluate(() =>
    [...document.querySelectorAll("*")]
      .map((el) => getComputedStyle(el).transitionDuration)
      .filter((d) => d.split(",").some((part) => part.trim() !== "0s"))
  );
  await context.close();
  expect(durations).toEqual([]);
});
