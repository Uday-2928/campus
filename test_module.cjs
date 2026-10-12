const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  
  page.on('pageerror', err => console.log('PAGE ERROR:', err.message));
  page.on('console', msg => {
    if (msg.type() === 'error') console.log('CONSOLE ERROR:', msg.text());
  });
  
  try {
    console.log('Navigating...');
    await page.goto('http://127.0.0.1:5173/');
    await page.waitForTimeout(2000);
    
    console.log('Logging in...');
    const studentLoginBtn = await page.locator('button:has-text("Student Login")');
    if (await studentLoginBtn.count() > 0) {
       await studentLoginBtn.click();
    } else {
       console.log('No Student Login button found. Current content:');
       console.log(await page.content());
    }
    await page.waitForTimeout(1000);
    
    const signInBtn = await page.locator('button', { hasText: 'Sign In' }).first();
    if (await signInBtn.count() > 0) {
      await signInBtn.click();
    }
    await page.waitForTimeout(2000);
    
    console.log('Clicking ATS Analyzer module...');
    const atsBtn = await page.locator('button', { hasText: 'ATS Analyzer' }).first();
    if (await atsBtn.count() > 0) {
        await atsBtn.click();
    } else {
        console.log('Could not find ATS Analyzer button');
    }
    await page.waitForTimeout(2000);
    
    // Take screenshot
    await page.screenshot({ path: 'debug.png' });
    
    console.log('Test finished successfully.');
  } catch (e) {
    console.error('Test script error:', e);
  } finally {
    await browser.close();
  }
})();
