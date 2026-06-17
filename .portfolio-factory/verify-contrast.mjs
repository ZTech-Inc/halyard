// Real pixel-based contrast check: resolve any CSS color (oklch/lab/rgb) to
// sRGB via a canvas round-trip in the page, then compute WCAG ratios for the
// status text colors, the chalk body text, and pale-cyan secondary text, all
// against the cyanotype ground.
import { spawn } from "node:child_process";
import { chromium } from "playwright-core";

const PORT = process.env.VERIFY_PORT || "3081";
const ROUTE = `http://localhost:${PORT}/launches`;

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
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(ROUTE, { waitUntil: "networkidle" });
  await page.waitForTimeout(300);

  const result = await page.evaluate(() => {
    // Resolve any CSS color string to [r,g,b] 0-255 using a canvas.
    const cv = document.createElement("canvas");
    cv.width = cv.height = 1;
    const ctx = cv.getContext("2d");
    function toRGB(css) {
      ctx.clearRect(0, 0, 1, 1);
      ctx.fillStyle = "#000";
      ctx.fillStyle = css;
      ctx.fillRect(0, 0, 1, 1);
      const d = ctx.getImageData(0, 0, 1, 1).data;
      return [d[0], d[1], d[2]];
    }
    function lum([r, g, b]) {
      const a = [r, g, b].map((v) => {
        v /= 255;
        return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
      });
      return 0.2126 * a[0] + 0.7152 * a[1] + 0.0722 * a[2];
    }
    function ratio(fg, bg) {
      const L1 = lum(toRGB(fg)), L2 = lum(toRGB(bg));
      const [hi, lo] = L1 > L2 ? [L1, L2] : [L2, L1];
      return +((hi + 0.05) / (lo + 0.05)).toFixed(2);
    }
    const ground = getComputedStyle(document.body).backgroundColor;

    // Gather one rendered element per status, plus body text + a pale-cyan label.
    const out = { groundRGB: toRGB(ground), statuses: {}, text: {} };
    const labels = ["Presale live", "Claim open", "Vesting in progress", "Completed", "Paused"];
    document.querySelectorAll("tbody tr span").forEach((s) => {
      const t = s.textContent.trim();
      if (labels.includes(t) && !out.statuses[t]) {
        out.statuses[t] = ratio(getComputedStyle(s).color, ground);
      }
    });
    // chalk body: the H1
    const h1 = document.querySelector("h1");
    if (h1) out.text["h1 chalk"] = ratio(getComputedStyle(h1).color, ground);
    // pale-cyan subhead paragraph
    const sub = document.querySelector("main header p");
    if (sub) out.text["subhead pale-cyan"] = ratio(getComputedStyle(sub).color, ground);
    // a column header label (pale-cyan on ground)
    const th = document.querySelector("thead th button, thead th");
    if (th) out.text["col header"] = ratio(getComputedStyle(th).color, ground);
    // amber CTA: dark text on amber fill
    const cta = [...document.querySelectorAll("a,button")].find((e) => /start a launch/i.test(e.textContent));
    if (cta) {
      const cs = getComputedStyle(cta);
      out.text["CTA text-on-amber"] = ratio(cs.color, cs.backgroundColor);
    }
    return out;
  });

  console.log(JSON.stringify(result, null, 2));
  await browser.close();
} catch (e) {
  code = 1;
  console.error("FAIL:", e.message);
} finally {
  try { process.kill(server.pid); } catch {}
}
process.exit(code);
