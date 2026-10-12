const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  
  page.on('pageerror', err => console.log('PAGE ERROR:', err.message));
  page.on('console', msg => {
    if (msg.type() === 'error') console.log('CONSOLE ERROR:', msg.text());
  });
  
  try {
    await page.goto('http://127.0.0.1:5173/');
    await page.click('text=Student Portal');
    await page.waitForTimeout(1000);
    
    await page.click('button:has-text("Sign In")');
    await page.waitForTimeout(2000);
    
    console.log('Clicking Resume Analyzer (Update Resume)...');
    await page.click('button:has-text("Update Resume")');
    await page.waitForTimeout(2000);
    
    console.log('Test finished.');
  } catch (e) {
    console.error('Test script error:', e);
  } finally {
    await browser.close();
  }
})();
