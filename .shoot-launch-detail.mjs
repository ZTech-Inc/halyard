// One-shot fidelity-floor screenshot pass for the launch-detail route.
// Renders three slugs across three viewports, light is the only theme (the
// surface is committed blueprint-dark and does not invert). Saves PNGs to
// .portfolio-factory/screenshots/ and logs any console errors + a few layout
// probes (overflow detection) per viewport.
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const BASE = process.env.BASE_URL || "http://localhost:3199";
const OUT = ".portfolio-factory/screenshots";
mkdirSync(OUT, { recursive: true });

const VIEWPORTS = [
  { name: "375", width: 375, height: 900 },
  { name: "834", width: 834, height: 1100 },
  { name: "1440", width: 1440, height: 1200 },
];

// Representative slugs: flagship multichain w/ staking + live-ish, steep-cliff,
// presale-only (honest omissions), paused (incident), and the bad-slug 404.
const ROUTES = [
  { slug: "launches/meridian-protocol", tag: "meridian" },
  { slug: "launches/ferro-grid", tag: "ferro-cliff" },
  { slug: "launches/vantage-fields", tag: "vantage-presaleonly" },
  { slug: "launches/tidewater-dao", tag: "tidewater-paused" },
  { slug: "launches/northwind-protocol", tag: "northwind-nocliff" },
  { slug: "launches/does-not-exist-xyz", tag: "404" },
];

const errors = [];
const probes = [];

const browser = await chromium.launch();
for (const vp of VIEWPORTS) {
  const ctx = await browser.newContext({
    viewport: { width: vp.width, height: vp.height },
    deviceScaleFactor: 1,
  });
  const page = await ctx.newPage();
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(`[${vp.name}] console.error: ${m.text()}`);
  });
  page.on("pageerror", (e) => errors.push(`[${vp.name}] pageerror: ${e.message}`));

  for (const r of ROUTES) {
    const url = `${BASE}/${r.slug}`;
    const resp = await page.goto(url, { waitUntil: "networkidle", timeout: 60000 }).catch((e) => {
      errors.push(`[${vp.name}] goto ${r.slug} failed: ${e.message}`);
      return null;
    });
    await page.waitForTimeout(350);
    // Horizontal-overflow probe: does the document scroll wider than the viewport?
    const overflow = await page.evaluate(() => {
      const de = document.documentElement;
      return {
        scrollW: de.scrollWidth,
        clientW: de.clientWidth,
        bodyScrollW: document.body.scrollWidth,
      };
    });
    const overflowing = overflow.scrollW > overflow.clientW + 1;
    probes.push(
      `[${vp.name}] ${r.tag}: status=${resp ? resp.status() : "ERR"} scrollW=${overflow.scrollW} clientW=${overflow.clientW}${overflowing ? "  <-- H-OVERFLOW" : ""}`
    );
    await page.screenshot({
      path: `${OUT}/launch-detail-${r.tag}-${vp.name}.png`,
      fullPage: true,
    });
  }
  await ctx.close();
}
await browser.close();

console.log("=== LAYOUT PROBES ===");
probes.forEach((p) => console.log(p));
console.log("\n=== CONSOLE / PAGE ERRORS ===");
if (errors.length === 0) console.log("none");
else errors.forEach((e) => console.log(e));
