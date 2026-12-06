// Renders the Λiworker brand SVG masters in assets/brand/ into every raster icon the repo ships.
// Needs Playwright with a Chromium build (`npm i -g playwright && npx playwright install chromium`) and ImageMagick (`convert`) for the .ico files.
// Run from the repo root: `node scripts/brand/render.mjs`.
import { createRequire } from "node:module";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const svg = (name) => readFileSync(join("assets/brand", name), "utf8");

// [svg master, output path, width, height]
const PNGS = [
  ["mark-tile.svg", "crates/librefang-api/dashboard/public/icon-192.png", 192, 192],
  ["mark-tile.svg", "crates/librefang-api/dashboard/public/icon-512.png", 512, 512],
  ["mark-tile.svg", "crates/librefang-api/static/logo.png", 128, 128],
  ["mark-tile.svg", "crates/librefang-desktop/icons/32x32.png", 32, 32],
  ["mark-tile.svg", "crates/librefang-desktop/icons/128x128.png", 128, 128],
  ["mark-tile.svg", "crates/librefang-desktop/icons/128x128@2x.png", 256, 256],
  ["mark-tile.svg", "crates/librefang-desktop/icons/icon.png", 512, 512],
  ["mark-tile.svg", "web/public/logo.png", 1072, 1072],
  ["lockup-stacked.svg", "public/assets/logo.png", 925, 570],
  ["lockup-stacked-dark.svg", "public/assets/logo-dark.png", 925, 570],
  ["lockup-stacked.svg", "public/assets/librefang-logo.png", 3250, 2001],
];

// [output path, sizes]
const ICOS = [
  ["crates/librefang-api/static/favicon.ico", [16, 32]],
  ["docs/src/app/favicon.ico", [16, 32, 48]],
  ["crates/librefang-desktop/icons/icon.ico", [16, 24, 32, 48, 64, 128, 256]],
];

const browser = await chromium.launch();
const page = await browser.newPage();

async function render(master, out, w, h) {
  await page.setViewportSize({ width: w, height: h });
  const src = `data:image/svg+xml;base64,${Buffer.from(svg(master)).toString("base64")}`;
  await page.setContent(`<html><body style="margin:0;background:transparent"><img src="${src}" style="display:block;width:${w}px;height:${h}px"></body></html>`);
  await page.locator("img").evaluate((img) => img.decode());
  await page.screenshot({ path: out, omitBackground: true, clip: { x: 0, y: 0, width: w, height: h } });
}

for (const [master, out, w, h] of PNGS) await render(master, out, w, h);

const tmp = mkdtempSync(join(tmpdir(), "brand-"));
for (const [out, sizes] of ICOS) {
  const parts = [];
  for (const s of sizes) {
    const p = join(tmp, `${s}.png`);
    await render("mark-tile.svg", p, s, s);
    parts.push(p);
  }
  execFileSync("convert", [...parts, out]);
}

await browser.close();
