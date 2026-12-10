import { readdirSync, readFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const DEVICES = ["mobile", "desktop"];
const CATEGORIES = ["performance", "accessibility", "best-practices", "seo"];
const METRICS = {
  "first-contentful-paint": "FCP",
  "largest-contentful-paint": "LCP",
  "total-blocking-time": "TBT",
  "cumulative-layout-shift": "CLS",
  "speed-index": "SI",
};

console.log("\nLighthouse scores");
for (const device of DEVICES) {
  const dir = join(".lighthouseci", device);
  if (!existsSync(dir)) continue;
  const reports = readdirSync(dir).filter((file) => file.endsWith(".report.json"));
  for (const file of reports) {
    const report = JSON.parse(readFileSync(join(dir, file), "utf8"));
    const page = new URL(report.finalDisplayedUrl).pathname;
    const scores = CATEGORIES.map((id) => `${id} ${Math.round(report.categories[id].score * 100)}`);
    const metrics = Object.entries(METRICS).map(
      ([id, label]) => `${label} ${report.audits[id].displayValue}`
    );
    console.log(`  ${page} (${device}): ${scores.join(" | ")}`);
    console.log(`    ${metrics.join(" | ")}`);
  }
}
