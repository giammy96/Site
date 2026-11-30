const { test, expect } = require('@playwright/test');

const sites = [
  { id: '01', file: 'index.html' },
  { id: '02', file: 'modello-02.html' },
  { id: '03', file: 'modello-03.html' },
  { id: '04', file: 'modello-04.html' },
  { id: '05', file: 'modello-05.html' },
  { id: '06', file: 'modello-06.html' },
  { id: '07', file: 'modello-07.html' }
];

for (const site of sites) {
  test.describe(`Modello ${site.id} — ${site.file}`, () => {
    test('si apre senza errori JavaScript e contiene le due viste', async ({ page }) => {
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      const response = await page.goto(`/${site.file}`);
      expect(response && response.ok()).toBeTruthy();
      await expect(page.locator('[data-tab="business"]')).toBeVisible();
      await expect(page.locator('[data-tab="warehouse"]')).toBeVisible();

      await page.locator('[data-tab="warehouse"]').click();
      await expect(page.locator('body')).toHaveAttribute('data-view', 'warehouse');
      await expect(page.locator('.inventory-explorer')).toBeVisible();
      await page.locator('[data-tab="business"]').click();
      await expect(page.locator('body')).toHaveAttribute('data-view', 'business');
      expect(errors).toEqual([]);
    });

    test('magazzino: 18 articoli, sei famiglie, ricerca e filtro funzionanti', async ({ page }) => {
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      await page.goto(`/${site.file}?view=warehouse`);

      const items = page.locator('[data-item]');
      await expect(items).toHaveCount(18);
      await expect(page.locator('[data-category-section]')).toHaveCount(6);
      await expect(page.locator('[data-search]')).toBeVisible();
      await expect(page.locator('[data-category-filter]')).toBeVisible();

      const firstTitle = (await items.first().locator('h4').innerText()).trim();
      await page.locator('[data-search]').fill(firstTitle);
      await expect(items.filter({ hasText: firstTitle })).toHaveCount(1);
      await expect(page.locator('[data-item]:visible')).toHaveCount(1);
      await expect(page.locator('[data-result-count]')).toContainText('1');

      await page.locator('[data-search]').fill('termine-che-non-esiste-qa');
      await expect(page.locator('[data-item]:visible')).toHaveCount(0);

      await page.locator('[data-search]').fill('');
      const filter = page.locator('[data-category-filter]');
      await filter.selectOption({ index: 1 });
      await expect(items.filter({ visible: true })).toHaveCount(3);
      await filter.selectOption('all');
      await expect(items.filter({ visible: true })).toHaveCount(18);
      expect(errors).toEqual([]);
    });

    test('ogni articolo mostra immagine e apre la scheda prodotto corretta', async ({ page }) => {
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      await page.goto(`/${site.file}?view=warehouse`);
      await expect(page.locator('.product-thumb')).toHaveCount(18);
      await expect(page.locator('.product-detail-link')).toHaveCount(18);

      const firstItem = page.locator('[data-item]').first();
      const expectedName = (await firstItem.locator('h4').innerText()).trim();
      const detailLink = firstItem.locator('.product-detail-link');
      await expect(detailLink).toHaveAttribute('href', /prodotto\.html\?site=/);
      await detailLink.click();

      await expect(page.locator('#name')).toHaveText(expectedName);
      await expect(page.locator('#photo')).toHaveAttribute('src', /^https:\/\//);
      await expect(page.locator('#description')).not.toBeEmpty();
      await expect(page.locator('#facts .fact')).toHaveCount(4);
      await expect(page.locator('#request')).toHaveAttribute('href', /^mailto:/);
      await expect(page.locator('#source')).toHaveAttribute('href', /^https:\/\//);
      await expect(page.locator('#back')).toHaveAttribute('href', new RegExp(site.file.replace('.', '\\.')));
      expect(errors).toEqual([]);
    });
  });
}

test.describe('Modello 07 — flusso richiesta acquisti', () => {
  test('aggiunta articolo aggiorna il carrello e la richiesta email', async ({ page }) => {
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto('/modello-07.html?view=warehouse');
    await page.locator('[data-add]').first().click();
    await expect(page.locator('[data-cart-count]')).toHaveText('1');
    await expect(page.locator('[data-cart-list] li')).toHaveCount(1);
    await expect(page.locator('[data-cart-mail]')).toHaveAttribute('href', /^mailto:/);
    expect(errors).toEqual([]);
  });
});

for (const site of sites) {
  test(`responsive mobile ${site.id}: nessuno scroll orizzontale indesiderato`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`/${site.file}?view=warehouse`);
    await expect(page.locator('.inventory-explorer')).toBeVisible();
    const dimensions = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      document: Math.max(document.documentElement.scrollWidth, document.body.scrollWidth)
    }));
    expect(dimensions.document, `overflow orizzontale: ${dimensions.document}px su viewport ${dimensions.viewport}px`)
      .toBeLessThanOrEqual(dimensions.viewport + 2);
  });
}

test('scheda prodotto gestisce i parametri e i link senza dati mancanti', async ({ page }) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/prodotto.html?site=01&code=QA-001&name=Prodotto%20QA&category=Test&description=Descrizione%20test');
  await expect(page.locator('#name')).toHaveText('Prodotto QA');
  await expect(page.locator('#code')).toContainText('QA-001');
  await expect(page.locator('#description')).not.toBeEmpty();
  await expect(page.locator('#photo')).toHaveAttribute('src', /^https:\/\//);
  await expect(page.locator('#manufacturer')).toHaveAttribute('href', /^https:\/\//);
  await expect(page.locator('#request')).toHaveAttribute('href', /^mailto:/);
  expect(errors).toEqual([]);
});


test.describe('Pavone Warehouse — esperienza 3D', () => {
  test('apre il magazzino interattivo con sei aree e controlli', async ({ page }) => {
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    const response = await page.goto('/futuro.html');
    expect(response && response.ok()).toBeTruthy();
    await expect(page).toHaveTitle(/PAVONE.*Warehouse/i);
    await expect(page.locator('#world')).toBeAttached();
    await expect(page.locator('#intro')).toBeVisible();
    await expect(page.locator('.zone')).toHaveCount(6);
    await expect(page.locator('#tour')).toBeVisible();
    await expect(page.locator('#overview')).toBeVisible();
    await page.locator('#enter').click();
    await expect(page.locator('#intro')).toHaveClass(/hidden/);
    await page.locator('[data-zone="bearings"]').click();
    await expect(page.locator('#zoneTitle')).toContainText('Rotazione');
    expect(errors).toEqual([]);
  });

  test('cliccando su una corsia si apre la scheda scaffale', async ({ page }) => {
    await page.goto('/futuro.html');
    await page.locator('#enter').click();
    await page.locator('[data-zone="materials"]').click();
    await expect(page.locator('#zoneTitle')).toContainText('Materiali');
    await expect(page.locator('#zoneAction')).toHaveAttribute('href', /modello-05\.html/);
  });

  test('mobile: pannelli accessibili e nessun overflow orizzontale', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/futuro.html');
    await expect(page.locator('#intro')).toBeVisible();
    await expect(page.locator('.zone').first()).toBeVisible();
    const dimensions = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      document: Math.max(document.documentElement.scrollWidth, document.body.scrollWidth)
    }));
    expect(dimensions.document).toBeLessThanOrEqual(dimensions.viewport + 2);
  });
});


test.describe('Magazzino immersivo — concept 08', () => {
  test('landing magazzino carica immagini, reparti e navigazione', async ({ page }) => {
    const response = await page.goto('/magazzino.html');
    expect(response && response.ok()).toBeTruthy();
    await expect(page).toHaveTitle(/PAVONE.*magazzino/i);
    await expect(page.locator('h1')).toContainText('Il magazzino');
    await expect(page.locator('.cat')).toHaveCount(6);
    await expect(page.locator('.cat img')).toHaveCount(6);
    await expect(page.locator('.rack-story')).toBeVisible();
    await expect(page.locator('#contatti')).toBeAttached();
    const broken = await page.locator('img').evaluateAll(imgs => imgs.filter(i => !i.complete || i.naturalWidth === 0).length);
    expect(broken).toBe(0);
  });

  test('mobile: magazzino leggibile senza overflow orizzontale', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/magazzino.html');
    await expect(page.locator('.hero')).toBeVisible();
    const dimensions = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      document: Math.max(document.documentElement.scrollWidth, document.body.scrollWidth)
    }));
    expect(dimensions.document, `overflow orizzontale: ${dimensions.document}px su viewport ${dimensions.viewport}px`)
      .toBeLessThanOrEqual(dimensions.viewport + 2);
  });
});
