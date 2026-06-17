// Focused check: table header cell geometry (no overlaps) + cropped shots.
import { spawn } from "node:child_process";
import { mkdirSync } from "node:fs";
import { chromium } from "playwright-core";

const PORT = process.env.VERIFY_PORT || "3079";
const ROUTE = `http://localhost:${PORT}/launches`;
const SHOT_DIR = new URL("./screenshots/", import.meta.url).pathname;
mkdirSync(SHOT_DIR, { recursive: true });

function waitFor(url, t) {
  const s = Date.now();
  return new Promise((res, rej) => {
    const tick = async () => {
      try { if ((await fetch(url)).ok) return res(true); } catch {}
      if (Date.now() - s > t) return rej(new Error("timeout"));
      setTimeout(tick, 1000);
    };
    tick();
  });
}

const server = spawn("./node_modules/.bin/next", ["dev", "--port", PORT], {
  cwd: process.cwd(), stdio: "ignore",
});
let code = 0;
try {
  await waitFor(ROUTE, 120000);
  const browser = await chromium.launch();

  // 1440: header geometry + cropped table screenshot
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(ROUTE, { waitUntil: "networkidle" });
  await page.waitForTimeout(300);

  const headers = await page.evaluate(() => {
    const ths = [...document.querySelectorAll("thead th")];
    const rects = ths.map((th) => {
      const r = th.getBoundingClientRect();
      return { label: th.textContent.trim().replace(/\s+/g, " ").slice(0, 16), left: Math.round(r.left), right: Math.round(r.right) };
    });
    // detect any overlap (next.left < prev.right - 1)
    let overlap = false;
    for (let i = 1; i < rects.length; i++) {
      if (rects[i].left < rects[i - 1].right - 1) overlap = true;
    }
    // first body row: does View Log cell overlap the Launched cell?
    const firstRow = document.querySelector("tbody tr");
    const cells = firstRow ? [...firstRow.children].map((td) => {
      const r = td.getBoundingClientRect();
      return { right: Math.round(r.right), top: Math.round(r.top) };
    }) : [];
    return { rects, overlap, cellTops: cells.map((c) => c.top) };
  });

  // crop the table block
  const tableBox = await page.locator("table").first().boundingBox();
  if (tableBox) {
    await page.screenshot({
      path: `${SHOT_DIR}launches-table-wide.png`,
      clip: { x: tableBox.x, y: tableBox.y, width: tableBox.width, height: Math.min(tableBox.height, 420) },
    });
  }

  // Status color contrast spot check (amber/green/red/neutral text vs ground)
  const statusColors = await page.evaluate(() => {
    function lum(rgb) {
      const [r, g, b] = rgb.map((v) => {
        v /= 255;
        return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
      });
      return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    }
    function parse(c) {
      const m = c.match(/\d+(\.\d+)?/g).map(Number);
      return [m[0], m[1], m[2]];
    }
    function ratio(fg, bg) {
      const L1 = lum(parse(fg)), L2 = lum(parse(bg));
      const [hi, lo] = L1 > L2 ? [L1, L2] : [L2, L1];
      return (hi + 0.05) / (lo + 0.05);
    }
    const bg = getComputedStyle(document.body).backgroundColor;
    const out = {};
    const seen = new Set();
    document.querySelectorAll("tbody tr").forEach((tr) => {
      // status badge is the cell with uppercase status text
      const spans = tr.querySelectorAll("span");
      spans.forEach((s) => {
        const t = s.textContent.trim();
        if (["Presale live", "Claim open", "Vesting in progress", "Completed", "Paused"].includes(t) && !seen.has(t)) {
          seen.add(t);
          out[t] = +ratio(getComputedStyle(s).color, bg).toFixed(2);
        }
      });
    });
    return { bg, out };
  });

  console.log(JSON.stringify({ headers, statusColors }, null, 2));
  await browser.close();
} catch (e) {
  code = 1;
  console.error("FAIL:", e.message);
} finally {
  try { process.kill(server.pid); } catch {}
}
process.exit(code);
