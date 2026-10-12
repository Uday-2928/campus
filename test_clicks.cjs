const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  
  page.on('pageerror', err => console.log('PAGE ERROR:', err.message));
  page.on('console', msg => {
    if (msg.type() === 'error') console.log('CONSOLE ERROR:', msg.text());
  });
  
  await page.goto('http://127.0.0.1:5173/');
  await page.waitForTimeout(2000);
  
  console.log('Clicking buttons...');
  const buttons = await page.locator('button').all();
  for (let i = 0; i < buttons.length; i++) {
    try {
      await buttons[i].click({ timeout: 500, force: true });
      await page.waitForTimeout(200);
    } catch(e) {}
  }
  
  await page.waitForTimeout(1000);
  await browser.close();
})();
