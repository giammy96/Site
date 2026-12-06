const { test, expect } = require('@playwright/test');

for (const width of [320, 390, 768, 1024, 1440]) {
  test('homepage usable at ' + width + 'px', async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    const external = [];
    const failed = [];
    page.on('requestfailed', request => failed.push(request.url()));
    page.on('response', response => {
      if (response.status() >= 400) failed.push(response.url());
    });
    page.on('request', request => {
      if (!request.url().startsWith('http://127.0.0.1:4173/')) external.push(request.url());
    });
    const response = await page.goto('/');
    expect(response.ok()).toBeTruthy();
    await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Forniture per l’industria.');
    expect(await page.locator('h1').evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBeTruthy();
    await expect(page.locator('.families li')).toHaveCount(8);
    await expect(page.getByRole('img', { name: 'Marchio Pavone' })).toBeVisible();
    expect(await page.locator('.hero-brand img').evaluate(img => img.complete && img.naturalWidth > 0)).toBeTruthy();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy();
    expect(await page.locator('script').count()).toBe(0);
    expect(external).toEqual([]);
    expect(failed).toEqual([]);
    await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(245, 245, 242)');
    expect(errors).toEqual([]);
  });
}

test('local navigation and keyboard access', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Salta al contenuto' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#main$/);
  await expect(page.locator('main')).toBeFocused();
  for (const [label, target] of [['Forniture', 'forniture'], ['Azienda', 'azienda'], ['Contatti', 'contatti']]) {
    await page.getByRole('navigation', { name: 'Navigazione principale' }).getByRole('link', { name: label }).click();
    await expect(page).toHaveURL(new RegExp('#' + target + '$'));
    await expect(page.locator('#' + target)).toBeVisible();
  }
  await expect(page.getByRole('link', { name: 'Recapiti sul sito aziendale' })).toHaveAttribute('href', 'https://www.pavonearticolitecnici.it/contatti');
});

test('each feather has its own native category destination', async ({ page }) => {
  await page.goto('/');
  const links = page.getByRole('navigation', { name: 'Navigazione rapida per categoria' }).getByRole('link');
  await expect(links).toHaveCount(8);
  const targets = await links.evaluateAll(nodes => nodes.map(node => node.getAttribute('href')));
  expect(new Set(targets).size).toBe(8);
  for (let i = 0; i < targets.length; i++) {
    await links.nth(i).focus();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(new RegExp(targets[i] + '$'));
    await expect(page.locator(targets[i])).toBeFocused();
  }
});
