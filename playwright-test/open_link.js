const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  const url = 'https://services.msgsndr.com/urls/l/POEGbEQPH';
  await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForTimeout(5000);
  const title = await page.title();
  const finalUrl = page.url();
  const bodyText = await page.locator('body').innerText().catch(() => '');
  console.log(JSON.stringify({ title, finalUrl, bodyText: bodyText.slice(0, 4000) }, null, 2));
  await browser.close();
})();
