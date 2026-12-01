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
    const dimensions = await page.evaluate(() => ({viewport: document.documentElement.clientWidth,document: Math.max(document.documentElement.scrollWidth, document.body.scrollWidth)}));
    expect(dimensions.document, `overflow orizzontale: ${dimensions.document}px su viewport ${dimensions.viewport}px`).toBeLessThanOrEqual(dimensions.viewport + 2);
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
    const dimensions = await page.evaluate(() => ({viewport: document.documentElement.clientWidth,document: Math.max(document.documentElement.scrollWidth, document.body.scrollWidth)}));
    expect(dimensions.document).toBeLessThanOrEqual(dimensions.viewport + 2);
  });
});
test.describe('Concept 09 — Pavone Future Warehouse', () => {
  test('magazzino immersivo: portone, corridoio, scaffali e reparti', async ({ page }) => {
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    const response = await page.goto('/futuro.html');
    expect(response && response.ok()).toBeTruthy();
    await expect(page).toHaveTitle(/PAVONE FUTURO.*magazzino/i);
    await expect(page.locator('.concept-bar a')).toHaveCount(12);
    await expect(page.locator('.concept-bar a[aria-current="page"]')).toContainText('09 FUTURO');
    await expect(page.locator('.hero h1')).toContainText('MAGAZZINO');
    await expect(page.locator('#doorLeaf')).toHaveCount(0);
    await expect(page.locator('.hero-warehouse')).toBeVisible();
    await expect(page.locator('.warehouse-stage')).toBeVisible();
    await expect(page.locator('.rack')).toHaveCount(2);
    await expect(page.locator('.chapter')).toHaveCount(6);
    await expect(page.locator('#forklift')).toHaveCount(0);
    await expect(page.locator('.aisle-sign')).toHaveCount(2);
    await expect(page.locator('.shelf-load .box-item')).toHaveCount(24);
    await expect(page.locator('#productCloseup')).toBeAttached();
    await expect(page.locator('.dept')).toHaveCount(6);
    await expect(page.locator('html')).toHaveAttribute('data-motion-engine', 'native-scroll');
    await expect(page.locator('canvas')).toHaveCount(0);
    const before = await page.locator('#rackLeft').evaluate(el => getComputedStyle(el).transform);
    await page.evaluate(() => document.querySelector('#percorso').scrollIntoView());
    await page.waitForTimeout(100);
    await page.evaluate(() => window.scrollBy(0, document.querySelector('#percorso').offsetHeight * 0.22));
    await page.waitForTimeout(100);
    const after = await page.locator('#rackLeft').evaluate(el => getComputedStyle(el).transform);
    expect(after).not.toBe(before);
    await expect(page.locator('.chapter.is-active')).toHaveCount(1);
    expect(errors).toEqual([]);
  });
  test('mobile: selettore, corsia e reparti senza overflow orizzontale', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/futuro.html');
    await expect(page.locator('.concept-bar')).toBeVisible();
    await expect(page.locator('.rack')).toHaveCount(2);
    const widths = await page.evaluate(() => ({viewport: document.documentElement.clientWidth,page: Math.max(document.documentElement.scrollWidth, document.body.scrollWidth)}));
    expect(widths.page).toBeLessThanOrEqual(widths.viewport + 2);
  });
});

test.describe('Concept 10 — Pavone Studio',()=>{test('editoriale con immagini e navigazione',async({page})=>{const errors=[];page.on('pageerror',e=>errors.push(e.message));const r=await page.goto('/studio.html');expect(r&&r.ok()).toBeTruthy();await expect(page).toHaveTitle(/PAVONE STUDIO/i);await expect(page.locator('.concept-bar a')).toHaveCount(12);await expect(page.locator('.concept-bar a[aria-current="page"]')).toContainText('10 STUDIO');await expect(page.locator('.tile')).toHaveCount(3);await expect(page.locator('.principle')).toHaveCount(3);expect(errors).toEqual([])});test('mobile senza overflow',async({page})=>{await page.setViewportSize({width:390,height:844});await page.goto('/studio.html');const d=await page.evaluate(()=>({w:document.documentElement.clientWidth,s:Math.max(document.documentElement.scrollWidth,document.body.scrollWidth)}));expect(d.s).toBeLessThanOrEqual(d.w+2)})});
test.describe('Concept 11 — Pavone Signal',()=>{test('filtri e richiesta email',async({page})=>{const errors=[];page.on('pageerror',e=>errors.push(e.message));const r=await page.goto('/signal.html');expect(r&&r.ok()).toBeTruthy();await expect(page).toHaveTitle(/PAVONE SIGNAL/i);await expect(page.locator('.concept-bar a')).toHaveCount(12);await expect(page.locator('.concept-bar a[aria-current="page"]')).toContainText('11 SIGNAL');await expect(page.locator('.request-card')).toHaveCount(5);await page.locator('[data-filter="air"]').click();await expect(page.locator('.request-card:visible')).toHaveCount(1);await page.locator('[data-filter="all"]').click();await page.locator('[data-topic="Pneumatica e fluidica"]').click();await expect(page.locator('#selected-topic')).toHaveText('Pneumatica e fluidica');await expect(page.locator('#mail-link')).toHaveAttribute('href',/subject=.*Pneumatica/);expect(errors).toEqual([])});test('mobile senza overflow',async({page})=>{await page.setViewportSize({width:390,height:844});await page.goto('/signal.html');const d=await page.evaluate(()=>({w:document.documentElement.clientWidth,s:Math.max(document.documentElement.scrollWidth,document.body.scrollWidth)}));expect(d.s).toBeLessThanOrEqual(d.w+2)})});

test.describe('Concept 12 — Pavone Others',()=>{test('directory competitor B2B e B2C e iframe selezionabile',async({page})=>{const errors=[];page.on('pageerror',e=>errors.push(e.message));const r=await page.goto('/others.html');expect(r&&r.ok()).toBeTruthy();await expect(page).toHaveTitle(/OTHERS.*Competitive landscape/i);await expect(page.locator('.concept-bar a')).toHaveCount(12);await expect(page.locator('.concept-bar a[aria-current="page"]')).toContainText('12 OTHERS');await expect(page.locator('.competitor')).toHaveCount(28);await expect(page.locator('.competitor[data-kind="B2B"]')).toHaveCount(16);await expect(page.locator('.competitor[data-kind="B2C"]')).toHaveCount(12);await page.locator('[data-filter="B2B"]').click();await expect(page.locator('.competitor:visible')).toHaveCount(16);await page.locator('[data-filter="B2C"]').click();await expect(page.locator('.competitor:visible')).toHaveCount(12);await page.locator('[data-filter="ALL"]').click();await page.locator('.competitor').first().click();await expect(page.locator('#competitor-frame')).toHaveAttribute('src',/^https:\/\//);await expect(page.locator('#external-link')).toBeVisible();expect(errors).toEqual([])});test('mobile: nessun overflow orizzontale',async({page})=>{await page.setViewportSize({width:390,height:844});await page.goto('/others.html');const d=await page.evaluate(()=>({w:document.documentElement.clientWidth,s:Math.max(document.documentElement.scrollWidth,document.body.scrollWidth)}));expect(d.s).toBeLessThanOrEqual(d.w+2)})});

test.describe('OTHERS — AI Pavone redesign mode',()=>{test('10 redesign originali nel concept e toggle nello stesso iframe',async({page})=>{const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto('/others.html');await expect(page.locator('.competitor[data-pavonize="true"]')).toHaveCount(10);await page.locator('.competitor[data-name="RS Italia"]').click();await page.locator('[data-mode="pavone"]').click();const frame=page.locator('#competitor-frame');await expect(frame).toBeVisible();await expect(frame).toHaveAttribute('srcdoc',/PAVONE/);const srcdoc=await frame.getAttribute('srcdoc');expect(srcdoc).toContain('RS Italia');expect(srcdoc).toContain('AI REMAKE / CONCEPT DEMO');await expect(page.locator('#viewer-kind')).toContainText('PAVONE AI REDESIGN');await page.locator('[data-mode="original"]').click();await expect(frame).toHaveAttribute('src','https://it.rs-online.com/');await expect(page.locator('#external-link')).toBeVisible();expect(errors).toEqual([])});test('un competitor fuori dai dieci resta originale e non finge un redesign',async({page})=>{await page.goto('/others.html');await page.locator('.competitor[data-name="Hoffmann Group"]').click();await page.locator('[data-mode="pavone"]').click();await expect(page.locator('#viewer-kind')).toContainText('NON DISPONIBILE');await expect(page.locator('#competitor-frame')).toBeHidden();await expect(page.locator('#external-link')).toBeVisible()})});
