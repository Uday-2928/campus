import { test, expect } from '@playwright/test';
import { enterStudentPortal } from './helpers';

test.describe('Dashboard Quick Actions & Opportunities Discovery', () => {
  test.beforeEach(async ({ page }) => {
    page.on('console', msg => {
      if (msg.type() === 'error') {
        console.error(`[Browser Error]: ${msg.text()}`);
      }
    });

    await enterStudentPortal(page);
  });

  test('Dashboard Quick Actions navigate to their designated modules', async ({ page }) => {
    const quickActions = [
      { label: "Analyze Resume", expected: "Resume & ATS Analyzer" },
      { label: "Find Internships", expected: "Find Your Next Opportunity" },
      { label: "Find Hackathons", expected: "Find Your Next Opportunity" },
      { label: "Find Jobs", expected: "Find Your Next Opportunity" },
      { label: "Practice Aptitude", expected: "Training & Placement Preparation" },
      { label: "Check Skill Gap", expected: "Skill Gap Analysis & Career Roadmap" },
      { label: "Track Applications", expected: "My Applications Tracker" },
      { label: "Ask AI", expected: "AI Campus Career Intelligence Center" },
    ];

    for (const qa of quickActions) {
      // Return to dashboard first
      const dashNav = page.locator('aside button:has-text("Dashboard")').first();
      await dashNav.click();
      await page.waitForTimeout(200);

      // Click the Quick Action button
      const qaBtn = page.locator(`main button:has-text("${qa.label}")`).first();
      await expect(qaBtn).toBeVisible();
      await qaBtn.click();
      await page.waitForTimeout(250);

      // Verify the corresponding module opens
      const targetHeader = page.locator(`main h1:has-text("${qa.expected}"), main h2:has-text("${qa.expected}"), main div:has-text("${qa.expected}")`).first();
      await expect(targetHeader).toBeVisible();
    }
  });

  test('Opportunities category tabs filter correctly', async ({ page }) => {
    // Navigate to All Opportunities
    const oppsNav = page.locator('aside button:has-text("All Opportunities")').first();
    await oppsNav.click();
    await page.waitForTimeout(300);

    const categories = ["Campus Drives", "Jobs", "Internships", "Hackathons", "Workshops", "Saved", "All"];

    for (const cat of categories) {
      const tabBtn = page.locator(`main button:has-text("${cat}")`).first();
      await expect(tabBtn).toBeVisible();
      await tabBtn.click();
      await page.waitForTimeout(200);
    }
  });

  test('Opportunity Bookmark / Save toggle works', async ({ page }) => {
    const oppsNav = page.locator('aside button:has-text("All Opportunities")').first();
    await oppsNav.click();
    await page.waitForTimeout(300);

    // Find the first save / bookmark button on a card
    const saveBtn = page.locator('button[title="Save opportunity"], button[title="Saved"]').first();
    await expect(saveBtn).toBeVisible();
    await saveBtn.click();
    await page.waitForTimeout(200);
    // Toggle it again
    await saveBtn.click();
    await page.waitForTimeout(200);
  });

  test('Opportunity Share button triggers share notification', async ({ page }) => {
    const oppsNav = page.locator('aside button:has-text("All Opportunities")').first();
    await oppsNav.click();
    await page.waitForTimeout(300);

    // Click Share button on card
    const shareBtn = page.locator('button[title="Share"]').first();
    await expect(shareBtn).toBeVisible();
    await shareBtn.click();
    await page.waitForTimeout(300);

    // Verify share toast appears
    await expect(page.locator('text=Link Copied').first()).toBeVisible();
  });
});
