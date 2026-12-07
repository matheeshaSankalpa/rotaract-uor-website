import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
const base = process.env.TEST_BASE_URL || 'http://127.0.0.1:5174';
const reportPath = process.env.TEST_QUICK
  ? 'test-results/interaction-report.json'
  : 'test-results/report.json';
await fs.mkdir('test-results', { recursive: true });
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const context = await browser.newContext({
  viewport: { width: 1440, height: 1000 },
  reducedMotion: 'reduce',
});
const page = await context.newPage();
const issues = [];
page.on('pageerror', (e) => issues.push(e.message));
page.on('console', (msg) => {
  if (msg.type() === 'error') issues.push(msg.text());
});
async function ready(route) {
  await page.goto(base + route);
  await page.locator('main h1').waitFor();
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(150);
}
async function screenshot(file) {
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 700) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 45));
    }
    await Promise.all([...document.images].map((img) => img.decode().catch(() => {})));
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(150);
  await page.screenshot({ path: `test-results/${file}`, fullPage: true });
}
async function cards(count) {
  await page.waitForFunction((n) => document.querySelectorAll('.project-card').length === n, count);
}
const results = {
  routes: [],
  widths: [],
  accessibility: [],
  interactions: [],
  consoleErrors: issues,
};
process.on('uncaughtException', async (error) => {
  results.failure = error.stack;
  await fs.writeFile(reportPath, JSON.stringify(results, null, 2));
  await browser.close();
  console.error(error);
  process.exit(1);
});
const routes = [
  '/',
  '/about',
  '/avenues',
  '/avenues/community-service',
  '/avenues/it-avenue',
  '/projects',
  '/projects/eduqour-6-0',
  '/projects/uni-three-4-0',
  '/board',
  '/news',
  '/gallery',
  '/contact',
  '/join',
  '/not-a-page',
  '/projects/not-real',
  '/avenues/not-real',
  '/news/not-real',
];
for (const route of process.env.TEST_QUICK ? [] : routes) {
  await ready(route);
  assert.equal(await page.locator('main h1').count(), 1, route);
  const broken = await page
    .locator('img')
    .evaluateAll((imgs) =>
      imgs.filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.src),
    );
  assert.deepEqual(broken, [], route);
  results.routes.push({ route, title: await page.title() });
  if (!route.includes('not-'))
    await screenshot(`${route === '/' ? 'home' : route.slice(1).replaceAll('/', '-')}-desktop.png`);
}
for (const width of process.env.TEST_QUICK ? [] : [1920, 1440, 1280, 1024, 768, 390, 360]) {
  await page.setViewportSize({ width, height: 1000 });
  for (const route of ['/', '/avenues', '/projects', '/contact', '/join']) {
    await ready(route);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    assert.equal(overflow, false, `${route} overflows at ${width}`);
  }
  results.widths.push(width);
  await ready('/');
  await screenshot(`home-${width}.png`);
}
await page.setViewportSize({ width: 1440, height: 1000 });
await ready('/projects');
await page.getByRole('button', { name: 'Completed', exact: true }).click();
await cards(1);
assert.match(await page.locator('.project-card').innerText(), /EDUQOUR/);
await page.getByRole('button', { name: 'Clear filters' }).click();
await page.getByLabel('Search projects', { exact: true }).fill('Cyber');
await cards(1);
await page.getByLabel('Search projects', { exact: true }).fill('no-such-project');
await page.getByRole('heading', { name: 'A fresh search, perhaps?' }).waitFor();
await page.getByRole('button', { name: 'Clear filters' }).click();
await page.getByLabel('Filter by avenue', { exact: true }).selectOption('public-relations');
await cards(4);
results.interactions.push('Status, avenue, search, empty state and reset filters');
await page.locator('.project-card h3 a').first().click();
await page.getByRole('heading', { name: 'Pixora', exact: true }).waitFor();
await page.waitForFunction(() => window.scrollY === 0);
assert.match(page.url(), /\/projects\/pixora/);
assert.equal(await page.evaluate(() => window.scrollY), 0);
await page.goBack();
await page.getByLabel('Filter by avenue', { exact: true }).waitFor();
assert.equal(
  await page.getByLabel('Filter by avenue', { exact: true }).inputValue(),
  'public-relations',
);
await page.goForward();
await page.getByRole('heading', { name: 'Pixora', exact: true }).waitFor();
results.interactions.push(
  'Project navigation, URL filter restoration, back/forward and scroll reset',
);
await ready('/about');
const avenueMenu = page.getByRole('navigation', { name: 'Main navigation' }).locator('summary');
await avenueMenu.focus();
await page.keyboard.press('Enter');
await page
  .getByRole('navigation', { name: 'Main navigation' })
  .getByRole('link', { name: 'IT Avenue', exact: true })
  .waitFor();
await page.keyboard.press('Escape');
assert.equal(await avenueMenu.evaluate((el) => el === document.activeElement), true);
results.interactions.push('Desktop avenue menu Enter/Escape and focus return');
const pdf = await page.request.get(base + '/documents/uni-three-partnership.pdf');
assert.equal(pdf.status(), 200);
assert.equal((await pdf.body()).subarray(0, 4).toString(), '%PDF');
results.interactions.push('Public partnership PDF download response');
await ready('/gallery');
const opener = page.locator('.gallery-image').first();
await opener.click();
await page.getByRole('dialog').waitFor();
await page.keyboard.press('ArrowRight');
assert.match(await page.locator('.lightbox-caption').innerText(), /2 \/ /);
await page.keyboard.press('ArrowLeft');
await page.keyboard.press('Escape');
await page.locator('dialog').waitFor({ state: 'detached' });
assert.equal(await page.locator('dialog').count(), 0);
assert.equal(await opener.evaluate((el) => el === document.activeElement), true);
results.interactions.push('Gallery opening, next, previous, Escape and focus restoration');
await ready('/contact');
let requests = 0;
page.on('request', (r) => {
  if (r.method() === 'POST') requests++;
});
await page.getByRole('button', { name: 'Check my details' }).click();
assert.ok((await page.locator('.field-error').count()) >= 4);
await page.getByLabel('Full name').fill('Test Visitor');
await page.getByLabel('Email address').fill('visitor@example.org');
await page.getByLabel('Subject', { exact: false }).fill('Partnership enquiry');
await page
  .getByLabel('Your message')
  .fill('I would like to learn more about supporting a community project.');
await page.getByRole('button', { name: 'Check my details' }).click();
await page.getByText('Your details passed validation.', { exact: false }).waitFor();
assert.equal(requests, 0);
results.interactions.push('Contact validation and honest demo feedback, zero network submissions');
await ready('/join');
await page.getByRole('button', { name: 'Check my details' }).click();
assert.ok((await page.locator('.field-error').count()) >= 5);
await page.getByLabel('Full name').fill('Test Member');
await page.getByLabel('Email address').fill('member@example.org');
await page.getByLabel('Faculty', { exact: false }).fill('Science');
await page.getByLabel('Interested avenue').selectOption('it-avenue');
await page
  .getByLabel('What brings you to Rotaract?')
  .fill('I want to contribute to community initiatives and grow as a leader.');
await page.getByRole('button', { name: 'Check my details' }).click();
await page.getByText('Your details passed validation.', { exact: false }).waitFor();
assert.equal(requests, 0);
results.interactions.push('Membership validation and demo feedback');
for (const route of ['/', '/projects', '/contact', '/join', '/gallery']) {
  await ready(route);
  const axe = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze();
  results.accessibility.push({
    route,
    violations: axe.violations.map((v) => ({
      id: v.id,
      impact: v.impact,
      nodes: v.nodes.map((n) => n.target),
    })),
  });
}
await page.setViewportSize({ width: 390, height: 844 });
for (const route of ['/contact', '/join']) {
  await ready(route);
  const axe = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze();
  results.accessibility.push({
    route: route + ' (390px)',
    violations: axe.violations.map((v) => ({
      id: v.id,
      impact: v.impact,
      nodes: v.nodes.map((n) => n.target),
    })),
  });
}
await ready('/');
await page.getByRole('button', { name: 'Open navigation' }).click();
assert.equal(await page.evaluate(() => document.body.style.overflow), 'hidden');
await page.getByRole('dialog').getByText('Avenues', { exact: true }).click();
await page.getByRole('dialog').getByRole('link', { name: 'IT Avenue', exact: true }).click();
await page.getByRole('heading', { name: /IT Avenue/ }).waitFor();
await page.getByRole('dialog').waitFor({ state: 'detached' });
assert.equal(await page.getByRole('dialog').count(), 0);
assert.notEqual(await page.evaluate(() => document.body.style.overflow), 'hidden');
results.interactions.push('Mobile navigation, avenue submenu, route changes and scroll unlock');
await page.getByRole('button', { name: 'Open navigation' }).click();
await page.keyboard.press('Escape');
assert.equal(
  await page
    .getByRole('button', { name: 'Open navigation' })
    .evaluate((el) => el === document.activeElement),
  true,
);
await context.close();
// Test the actual package on a fine-pointer desktop, separately from reduced-motion QA.
const fxContext = await browser.newContext({
  viewport: { width: 1440, height: 1000 },
  reducedMotion: 'no-preference',
});
const fx = await fxContext.newPage();
const fxErrors = [];
fx.on('pageerror', (e) => fxErrors.push(e.message));
await fx.goto(base);
await fx.locator('iframe.tubes-cursor').waitFor();
const frame = fx.frameLocator('iframe');
await frame.locator('html[data-effect]').waitFor({ timeout: 30000 });
results.cursor = {
  state: await frame.locator('html').getAttribute('data-effect'),
  errors: fxErrors,
};
await fx.mouse.move(360, 380);
await fx.mouse.move(460, 470, { steps: 15 });
await fx.waitForTimeout(1200);
await fx.screenshot({ path: 'test-results/home-cursor.png' });
await fx
  .getByRole('navigation', { name: 'Main navigation' })
  .getByRole('link', { name: 'About', exact: true })
  .click();
await fx.locator('iframe.tubes-cursor').waitFor({ state: 'detached' });
assert.equal(await fx.locator('iframe.tubes-cursor').count(), 0);
results.cursor.routeCleanup = true;
await fxContext.close();
await browser.close();
await fs.writeFile(reportPath, JSON.stringify(results, null, 2));
console.log(JSON.stringify(results, null, 2));
assert.deepEqual(issues, [], 'Browser console errors');
assert.equal(
  results.accessibility.flatMap((x) => x.violations).length,
  0,
  'Accessibility violations',
);
