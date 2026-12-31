import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('homepage renders the learning and documentation paths', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('N#');
  await expect(page.getByRole('link', { name: 'Start learning' })).toHaveAttribute('href', '/learn/01-first-program/');
  await expect(page.getByRole('link', { name: 'Language reference', exact: true })).toHaveAttribute('href', '/reference/language/');
});

test('download links and binary digests match the published release snapshot', async ({ page, request }) => {
  const response = await request.get('/releases.json');
  expect(response.ok()).toBe(true);
  const snapshot = await response.json();
  expect(snapshot.assets).toHaveLength(4);
  await page.goto('/downloads/');
  const section = page.locator('[data-release-snapshot]');
  await expect(section).toHaveAttribute('data-release-tag', snapshot.tag);
  await expect(section).toHaveAttribute('data-release-source', snapshot.source);
  await expect(section.getByRole('link', { name: 'View the release notes and assets' })).toHaveAttribute('href', snapshot.url);
  for (const asset of snapshot.assets) {
    const link = section.locator(`[data-release-asset="${asset.name}"]`);
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute('href', asset.url);
    if (!asset.name.endsWith('.sha256')) {
      await expect(section.locator(`[data-release-digest="${asset.name}"]`)).toHaveText(asset.digest.slice(7));
    }
  }
  if (snapshot.source === 'cached') await expect(section.getByRole('status')).toContainText('cached');
  await page.goto('/');
  await expect(page.locator('[data-current-release]')).toHaveAttribute('data-release-tag', snapshot.tag);
  await page.goto('/reference/release-status/');
  await expect(page.locator('[data-current-release]')).toHaveAttribute('data-release-tag', snapshot.tag);
});

test('desktop page has no detectable accessibility violations', async ({ page }) => {
  await page.goto('/learn/01-first-program/');
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations).toEqual([]);
});

test('desktop page navigation cards keep readable width across sections', async ({ page }) => {
  await page.setViewportSize({ width: 1920, height: 1080 });
  for (const route of ['/', '/learn/', '/learn/01-first-program/', '/downloads/', '/reference/language/', '/tools/nsdk/', '/learn/21-capstone/']) {
    await page.goto(route);
    const cards = page.locator('.pagination-links a');
    await expect(cards.first(), `${route} should have a visible navigation card`).toBeVisible();
    const widths = await cards.evaluateAll(links => links.map(link => link.getBoundingClientRect().width));
    expect(widths.every(width => width >= 250), `${route} navigation card widths`).toBe(true);
  }
});

test('desktop sidebar can be hidden and restored across pages', async ({ page }) => {
  await page.setViewportSize({ width: 1920, height: 1080 });
  await page.goto('/learn/01-first-program/');
  const hide = page.getByRole('button', { name: 'Hide sidebar' });
  await expect(hide).toBeVisible();
  await expect(page.locator('#starlight__sidebar')).toBeVisible();
  await hide.click();
  await expect(page.locator('html')).toHaveAttribute('data-sidebar-hidden', '');
  await expect(page.locator('#starlight__sidebar')).toBeHidden();

  await page.goto('/tools/nsdk/');
  const show = page.getByRole('button', { name: 'Show sidebar' });
  await expect(show).toBeVisible();
  await expect(page.locator('#starlight__sidebar')).toBeHidden();
  await show.click();
  await expect(page.locator('html')).not.toHaveAttribute('data-sidebar-hidden');
  await expect(page.locator('#starlight__sidebar')).toBeVisible();
});

test('mobile lesson stays within the viewport and keeps controls usable', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/learn/01-first-program/');
  await expect(page.getByRole('button', { name: 'Hide sidebar' })).not.toBeVisible();
  const sizes = await page.evaluate(() => ({ viewport: document.documentElement.clientWidth, content: document.documentElement.scrollWidth }));
  expect(sizes.content).toBeLessThanOrEqual(sizes.viewport);
  await expect(page.getByRole('button', { name: 'Menu' })).toBeVisible();
  await page.getByRole('button', { name: 'Menu' }).click();
  await expect(page.locator('starlight-menu-button')).toHaveAttribute('aria-expanded', 'true');
  await expect(page.getByRole('link', { name: 'Documentation home' })).toBeVisible();
});

test('lesson progress, quiz answers, and editor controls work', async ({ page }) => {
  await page.goto('/learn/01-first-program/');
  const complete = page.getByRole('button', { name: 'Mark lesson complete' });
  await complete.click();
  await expect(page.getByRole('button', { name: 'Completed ✓' })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('.lesson-progress output')).toContainText('1 lesson completed');
  await page.getByText('Show answers', { exact: true }).click();
  const firstQuiz = page.locator('.sl-markdown-content ol li').first();
  await firstQuiz.getByRole('button', { name: 'Show answer' }).click();
  await expect(firstQuiz.locator('strong')).toBeVisible();
  const editor = page.locator('#nsharp-source');
  await editor.fill('changed');
  await page.getByRole('button', { name: 'Reset example' }).click();
  await expect(editor).toHaveValue(/#link main\.link/);
  await expect(page.getByRole('link', { name: 'Download project' })).toHaveAttribute('download', '');
});

test('custom not-found page is present', async ({ page }) => {
  const response = await page.goto('/does-not-exist/');
  expect(response?.status()).toBe(404);
  await expect(page.getByText('Page not found. Try the documentation index or use search.')).toBeVisible();
});
