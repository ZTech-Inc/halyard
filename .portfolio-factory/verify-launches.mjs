// One-shot fidelity-floor verification for /launches.
// Spawns its own dev server on a unique port, screenshots at 1440/834/375,
// runs DOM diagnostics, then tears down. Self-contained so it is immune to
// other parallel runners cycling the shared dev server.
import { spawn } from "node:child_process";
import { mkdirSync } from "node:fs";
import { chromium } from "playwright-core";

const PORT = process.env.VERIFY_PORT || "3077";
const BASE = `http://localhost:${PORT}`;
const ROUTE = `${BASE}/launches`;
const SHOT_DIR = new URL("./screenshots/", import.meta.url).pathname;
mkdirSync(SHOT_DIR, { recursive: true });

function waitFor(url, timeoutMs) {
  const start = Date.now();
  return new Promise((resolve, reject) => {
    const tick = async () => {
      try {
        const r = await fetch(url);
        if (r.ok) return resolve(true);
      } catch {}
      if (Date.now() - start > timeoutMs) return reject(new Error("timeout"));
      setTimeout(tick, 1000);
    };
    tick();
  });
}

const server = spawn(
  "./node_modules/.bin/next",
  ["dev", "--port", PORT],
  { cwd: process.cwd(), stdio: "ignore", detached: false }
);

let exitCode = 0;
try {
  await waitFor(ROUTE, 120000);
  const browser = await chromium.launch();
  const widths = [
    { w: 1440, h: 900, name: "wide" },
    { w: 834, h: 1100, name: "mid" },
    { w: 375, h: 900, name: "narrow" },
  ];

  const report = {};
  for (const { w, h, name } of widths) {
    const page = await browser.newPage({ viewport: { width: w, height: h } });
    await page.goto(ROUTE, { waitUntil: "networkidle" });
    await page.waitForTimeout(400);
    await page.screenshot({
      path: `${SHOT_DIR}launches-${name}.png`,
      fullPage: true,
    });

    const diag = await page.evaluate(() => {
      const vw = document.documentElement.clientWidth;
      const overflow = document.documentElement.scrollWidth - vw;
      const wideEls = [...document.querySelectorAll("main *")]
        .filter((el) => el.getBoundingClientRect().right > vw + 1)
        .slice(0, 6)
        .map((el) => ({
          tag: el.tagName,
          text: el.textContent.trim().slice(0, 28),
          right: Math.round(el.getBoundingClientRect().right),
        }));
      const testnet = [...document.querySelectorAll("*")].filter(
        (el) => el.children.length === 0 && el.textContent.trim() === "testnet"
      ).length;
      const legend = document.querySelector("main header dl");
      const legendGap = legend
        ? getComputedStyle(legend).columnGap
        : "n/a";
      const count = document
        .querySelector('[role="status"]')
        ?.textContent.trim();
      return { vw, overflow, wideEls, testnet, legendGap, count };
    });
    report[name] = diag;
    await page.close();
  }

  // Functional check: toggle a chip and confirm URL updates + result narrows.
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(ROUTE, { waitUntil: "networkidle" });
  const beforeRows = await page.evaluate(
    () => document.querySelectorAll("tbody tr").length
  );
  // Click the Solana chain chip
  const solanaChip = page.locator('button[aria-pressed]', { hasText: "Solana" }).first();
  await solanaChip.click();
  await page.waitForTimeout(400);
  const afterUrl = page.url();
  const afterRows = await page.evaluate(
    () => document.querySelectorAll("tbody tr").length
  );
  // Now also click Staking stage to trigger the honest empty state
  const stakingChip = page.locator('button[aria-pressed]', { hasText: "Staking" }).first();
  await stakingChip.click();
  await page.waitForTimeout(400);
  const emptyText = await page.evaluate(() => {
    const el = document.querySelector('[role="status"]');
    // find the empty panel headline if present
    const panel = [...document.querySelectorAll("div")].find((d) =>
      /No .*launches yet/i.test(d.textContent || "")
    );
    return {
      countLine: el?.textContent.trim(),
      emptyHeadline: panel
        ? panel.querySelector("p")?.textContent.trim().slice(0, 80)
        : null,
    };
  });
  await page.screenshot({
    path: `${SHOT_DIR}launches-empty-state.png`,
    fullPage: true,
  });
  report.functional = {
    beforeRows,
    afterUrlHasSolana: afterUrl.includes("chain=solana"),
    afterRows,
    emptyAfterSolanaStaking: emptyText,
  };
  await page.close();

  await browser.close();
  console.log(JSON.stringify(report, null, 2));
} catch (err) {
  exitCode = 1;
  console.error("VERIFY FAILED:", err.message);
} finally {
  try {
    process.kill(server.pid);
  } catch {}
}
process.exit(exitCode);
