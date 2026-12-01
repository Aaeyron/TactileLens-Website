// Full-page screenshots of the site from a running server, at three widths.
// Usage: node scripts/screenshots.mjs [label] [baseUrl]
//   label   — subfolder name, e.g. "before" or "after" (default: "latest")
//   baseUrl — default: http://localhost:3000
// Output: screenshots/<label>/home-<width>.png (gitignored)
import { mkdir } from "node:fs/promises";
import { chromium } from "playwright";

const label = process.argv[2] ?? "latest";
const baseUrl = process.argv[3] ?? "http://localhost:3000";
const widths = [1280, 375, 320];
const outDir = `screenshots/${label}`;

await mkdir(outDir, { recursive: true });
const browser = await chromium.launch();

for (const width of widths) {
  // Reduced motion stops the float animation so screenshots are steady.
  const context = await browser.newContext({ viewport: { width, height: 800 }, reducedMotion: "reduce" });
  const page = await context.newPage();
  await page.goto(baseUrl, { waitUntil: "networkidle" });

  // Scroll to the bottom so lazy-loaded images load, then back to the top.
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 600) {
      window.scrollTo(0, y);
      await new Promise((resolve) => setTimeout(resolve, 100));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForLoadState("networkidle");

  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  await page.screenshot({ path: `${outDir}/home-${width}.png`, fullPage: true });
  console.log(`home @ ${width}px${overflow > 0 ? `  ⚠ horizontal overflow ${overflow}px` : ""}`);
  await context.close();
}

await browser.close();
