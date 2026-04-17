const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.goto('https://example.com', { waitUntil: 'domcontentloaded', timeout: 30000 });
  const title = await page.title();
  const h1 = await page.locator('h1').textContent();
  console.log(JSON.stringify({ title, h1 }, null, 2));
  await browser.close();
})();
