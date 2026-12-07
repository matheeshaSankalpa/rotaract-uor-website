import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
const base = process.env.TEST_BASE_URL || 'http://127.0.0.1:4173';
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const report = {};
try {
  for (const [label, options] of Object.entries({
    touch: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true },
    reduced: { viewport: { width: 1440, height: 1000 }, reducedMotion: 'reduce' },
  })) {
    const context = await browser.newContext(options);
    const page = await context.newPage();
    await page.goto(base);
    await page.getByRole('heading', { level: 1 }).waitFor();
    await page.waitForTimeout(400);
    assert.equal(await page.locator('iframe.tubes-cursor').count(), 0);
    report[label] = 'Native pointer / photograph-led hero; effect not loaded';
    await context.close();
  }
  const context = await browser.newContext({
    viewport: { width: 1440, height: 1000 },
    reducedMotion: 'no-preference',
  });
  await context.addInitScript(() => {
    Object.defineProperty(navigator, 'gpu', { value: undefined });
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type, ...args) {
      if (type === 'webgl' || type === 'webgl2' || type === 'experimental-webgl') return null;
      return original.call(this, type, ...args);
    };
  });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(base);
  const frame = page.frameLocator('iframe');
  await frame.locator('html[data-effect]').waitFor();
  await page.waitForTimeout(1000);
  report.noGpu = { state: await frame.locator('html').getAttribute('data-effect'), errors };
  await context.close();
  const measured = await browser.newContext({
    viewport: { width: 1440, height: 1000 },
    reducedMotion: 'reduce',
  });
  const p = await measured.newPage();
  await p.goto(base + '/about');
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(300);
  report.interior = await p.evaluate(() => ({
    gpuBundlesLoaded: performance
      .getEntriesByType('resource')
      .filter((r) => /cursor-[^/]+\.js/.test(r.name))
      .map((r) => r.name),
    navigation: performance
      .getEntriesByType('navigation')
      .map((n) => ({
        domContentLoadedMs: Math.round(n.domContentLoadedEventEnd),
        loadMs: Math.round(n.loadEventEnd),
      })),
  }));
  assert.equal(report.interior.gpuBundlesLoaded.length, 0);
  await measured.close();
} finally {
  await browser.close();
  await fs.writeFile('test-results/cursor-report.json', JSON.stringify(report, null, 2));
}
console.log(JSON.stringify(report, null, 2));
assert.equal(report.noGpu.state, 'unavailable');
assert.deepEqual(report.noGpu.errors, []);
