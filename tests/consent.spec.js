import { test, expect } from "@playwright/test";

const ANALYTICS_HOSTS = [
  "googletagmanager.com",
  "google-analytics.com",
  "analytics.google.com",
  "clarity.ms",
];

const VISITOR_USER_AGENT =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36";

const isAnalyticsUrl = (url) => ANALYTICS_HOSTS.some((host) => url.includes(host));

// Playwright is flagged as a bot by analytics.js (navigator.webdriver and HeadlessChrome
// in the user agent). This context behaves like a regular visitor, so the module runs
// the same way it does in production.
async function newVisitorContext(browser) {
  const context = await browser.newContext({ userAgent: VISITOR_USER_AGENT });
  await context.addInitScript(() => {
    Object.defineProperty(navigator, "webdriver", { get: () => false });
  });
  return context;
}

const COLLECTION_PATTERNS = [
  "google-analytics.com/g/collect",
  "google-analytics.com/collect",
  "analytics.google.com/g/collect",
  "clarity.ms/collect",
];

const isCollectionUrl = (url) => COLLECTION_PATTERNS.some((pattern) => url.includes(pattern));

test("no analytics data is sent before consent", async ({ browser }) => {
  const context = await newVisitorContext(browser);
  const page = await context.newPage();
  const collections = [];
  page.on("request", (req) => {
    if (isCollectionUrl(req.url())) collections.push(req.url());
  });
  await page.goto("/index.html");
  await page.waitForLoadState("networkidle");
  await context.close();
  expect(collections).toEqual([]);
});

test("analytics loads after accepting", async ({ browser }) => {
  const context = await newVisitorContext(browser);
  const page = await context.newPage();
  await page.goto("/index.html");
  const accept = page.locator('[data-decision="accept"]');
  await expect(accept).toBeVisible();
  const analyticsRequest = page.waitForRequest((req) => isAnalyticsUrl(req.url()));
  await accept.click();
  const request = await analyticsRequest;
  await context.close();
  expect(isAnalyticsUrl(request.url())).toBe(true);
});

test("GA4 collects data after accepting, when configured in GTM", async ({ browser }) => {
  test.skip(!process.env.EXPECT_GA4, "GA4 is not configured in GTM yet");
  const context = await newVisitorContext(browser);
  const page = await context.newPage();
  await page.goto("/index.html");
  const accept = page.locator('[data-decision="accept"]');
  await expect(accept).toBeVisible();
  const ga4Request = page.waitForRequest((req) =>
    req.url().includes("google-analytics.com/g/collect")
  );
  await accept.click();
  await ga4Request;
  await context.close();
});
