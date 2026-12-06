import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { access } from "node:fs/promises";
import { join } from "node:path";
import { after, before, test } from "node:test";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const port = 4173;
const baseUrl = `http://127.0.0.1:${port}`;
let browser;
let preview;
let previewOutput = "";

async function existingPath(candidates) {
  for (const candidate of candidates) {
    try {
      await access(candidate);
      return candidate;
    } catch {
      // Try the next explicitly known local browser.
    }
  }
  return undefined;
}

async function browserOptions() {
  if (process.env.CVUSD_BROWSER_EXECUTABLE) {
    return { headless: true, executablePath: process.env.CVUSD_BROWSER_EXECUTABLE };
  }
  if (process.platform === "win32") {
    const executablePath = await existingPath([
      join(process.env.ProgramFiles ?? "C:\\Program Files", "Google", "Chrome", "Application", "chrome.exe"),
      join(process.env["ProgramFiles(x86)"] ?? "C:\\Program Files (x86)", "Microsoft", "Edge", "Application", "msedge.exe"),
    ]);
    if (executablePath) return { headless: true, executablePath };
  }
  return { headless: true };
}

async function waitForPreview() {
  const deadline = Date.now() + 20_000;
  while (Date.now() < deadline) {
    if (preview.exitCode !== null) throw new Error(`Vite preview exited early:\n${previewOutput}`);
    try {
      const response = await fetch(baseUrl);
      if (response.ok) return;
    } catch {
      // The preview process is still starting.
    }
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  throw new Error(`Timed out waiting for Vite preview:\n${previewOutput}`);
}

before(async () => {
  const viteCli = fileURLToPath(new URL("../node_modules/vite/bin/vite.js", import.meta.url));
  preview = spawn(process.execPath, [viteCli, "preview", "--host", "127.0.0.1", "--port", String(port), "--strictPort"], {
    cwd: new URL("..", import.meta.url),
    stdio: ["ignore", "pipe", "pipe"],
  });
  preview.stdout.on("data", (chunk) => { previewOutput += chunk; });
  preview.stderr.on("data", (chunk) => { previewOutput += chunk; });
  await waitForPreview();
  browser = await chromium.launch(await browserOptions());
});

after(async () => {
  await browser?.close();
  if (preview && preview.exitCode === null) {
    preview.kill();
    await Promise.race([
      new Promise((resolve) => preview.once("exit", resolve)),
      new Promise((resolve) => setTimeout(resolve, 2_000)),
    ]);
  }
});

test("real browser covers loading, filters, pagination, empty state, details, and focus", async () => {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  await page.route("**/data/cvusd_events.json", async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 250));
    await route.continue();
  });
  await page.goto(baseUrl);
  assert.equal(await page.getByText(/Gathering the district calendar/i).isVisible(), true);
  await page.getByRole("heading", { name: "1,052 events" }).waitFor();
  assert.equal(await page.locator(".event-card").count(), 60);

  await page.getByRole("button", { name: /Show 60 more events/i }).click();
  assert.equal(await page.locator(".event-card").count(), 120);

  const search = page.getByLabel("Search events");
  await search.fill("this query must never match a CVUSD event 7f6f6d");
  await page.getByRole("heading", { name: "0 events" }).waitFor();
  assert.equal(await page.getByRole("heading", { name: /No dates match/i }).isVisible(), true);
  await page.getByRole("button", { name: "Show every event" }).click();
  await page.getByRole("heading", { name: "1,052 events" }).waitFor();

  const firstEvent = page.locator(".event-card").first();
  await firstEvent.focus();
  await firstEvent.press("Enter");
  const dialog = page.getByRole("dialog");
  await dialog.waitFor();
  assert.equal(await page.getByRole("button", { name: "Close event details" }).evaluate((element) => element === document.activeElement), true);
  for (let index = 0; index < 6; index += 1) {
    await page.keyboard.press("Tab");
    assert.equal(await dialog.evaluate((element) => element.contains(document.activeElement)), true, "focus escaped the modal");
  }
  await page.keyboard.press("Escape");
  await dialog.waitFor({ state: "detached" });
  assert.equal(await firstEvent.evaluate((element) => element === document.activeElement), true);
  await page.close();
});

test("real browser distinguishes a dataset failure from an empty result", async () => {
  const page = await browser.newPage();
  await page.route("**/data/cvusd_events.json", (route) => route.fulfill({ status: 503, body: "unavailable" }));
  await page.goto(baseUrl);
  await page.getByRole("heading", { name: /couldn.t load the event dataset/i }).waitFor();
  assert.equal(await page.getByText(/Dataset request failed \(503\)/i).isVisible(), true);
  await page.close();
});

test("WCAG 2.2 AA automation, 200% reflow, narrow layout, and reduced motion pass", async () => {
  const context = await browser.newContext({ reducedMotion: "reduce", viewport: { width: 640, height: 900 } });
  const page = await context.newPage();
  await page.goto(baseUrl);
  await page.getByRole("heading", { name: "1,052 events" }).waitFor();

  const noHorizontalOverflow = await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1);
  assert.equal(noHorizontalOverflow, true, "the 200% reflow viewport has horizontal overflow");
  await page.setViewportSize({ width: 320, height: 800 });
  assert.equal(
    await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1),
    true,
    "the narrow layout has horizontal overflow",
  );

  const transitionSeconds = await page.locator(".event-card").first().evaluate((element) => {
    const raw = getComputedStyle(element).transitionDuration.split(",")[0].trim();
    return raw.endsWith("ms") ? Number.parseFloat(raw) / 1000 : Number.parseFloat(raw);
  });
  assert.ok(transitionSeconds <= 0.001, `reduced motion left a ${transitionSeconds}s transition`);

  await page.setViewportSize({ width: 1280, height: 900 });
  await page.addScriptTag({ path: fileURLToPath(new URL("../node_modules/axe-core/axe.min.js", import.meta.url)) });
  const results = await page.evaluate(async () => window.axe.run(document, {
    runOnly: {
      type: "tag",
      values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"],
    },
  }));
  assert.deepEqual(
    results.violations.map(({ id, impact, nodes }) => ({
      id,
      impact,
      targets: nodes.map((node) => node.target.join(" ")),
    })),
    [],
    "axe found WCAG A/AA violations",
  );
  await context.close();
});
