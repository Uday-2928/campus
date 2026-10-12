import { test, expect } from '@playwright/test';
import { enterStudentPortal } from './helpers';

test.describe('Achievements Button & Full Milestones View', () => {
  test.beforeEach(async ({ page }) => {
    await enterStudentPortal(page);
  });

  test('1. Sidebar "Achievements" button opens dedicated Achievements view with metrics', async ({ page }) => {
    // Locate and click Achievements button in sidebar
    const achievementsSidebarBtn = page.locator('aside nav button:has-text("Achievements")').first();
    await achievementsSidebarBtn.scrollIntoViewIfNeeded().catch(() => {});
    await expect(achievementsSidebarBtn).toBeVisible();
    await achievementsSidebarBtn.click();
    await page.waitForTimeout(400);

    // Verify on Achievements tab
    await expect(page.locator('text=Student Achievements & Honors').first()).toBeVisible();
    await expect(page.locator('text=Verified Career Milestones & Badges').first()).toBeVisible();

    // Verify key metrics cards are visible
    await expect(page.locator('text=Total Career XP').first()).toBeVisible();
    await expect(page.locator('text=3450 XP').first()).toBeVisible();
    await expect(page.locator('text=Current Standing').first()).toBeVisible();
    await expect(page.locator('text=Placement Prodigy').first()).toBeVisible();
  });

  test('2. Tab switcher in Profile & Portfolio allows switching to and from Achievements', async ({ page }) => {
    // Navigate to My Profile first
    const profileBtn = page.locator('aside nav button:has-text("My Profile")').first();
    await profileBtn.click();
    await page.waitForTimeout(300);

    // Click Achievements tab button in top tab bar
    const achTabBtn = page.locator('button:has-text("Achievements")').first();
    await expect(achTabBtn).toBeVisible();
    await achTabBtn.click();
    await page.waitForTimeout(300);

    // Verify achievements content is shown
    await expect(page.locator('text=Student Achievements & Honors').first()).toBeVisible();

    // Click Certificates tab button
    const certTabBtn = page.locator('button:has-text("Certificates")').first();
    await expect(certTabBtn).toBeVisible();
    await certTabBtn.click();
    await page.waitForTimeout(300);

    // Verify certificates content is shown
    await expect(page.locator('text=Verified Professional Credentials').first()).toBeVisible();

    // Switch back to Achievements tab
    await achTabBtn.click();
    await page.waitForTimeout(300);
    await expect(page.locator('text=Student Achievements & Honors').first()).toBeVisible();
  });

  test('3. Filter buttons (All, Unlocked, In Progress) filter achievement cards', async ({ page }) => {
    const achievementsSidebarBtn = page.locator('aside nav button:has-text("Achievements")').first();
    await achievementsSidebarBtn.click();
    await page.waitForTimeout(400);

    // Click "Unlocked" filter
    const unlockedFilterBtn = page.locator('button:has-text("Unlocked")').first();
    await expect(unlockedFilterBtn).toBeVisible();
    await unlockedFilterBtn.click();
    await page.waitForTimeout(300);

    // Verify an unlocked achievement is visible (e.g., 7-Day Streak Master)
    await expect(page.locator('text=7-Day Streak Master').first()).toBeVisible();

    // Click "In Progress" filter
    const inProgressFilterBtn = page.locator('button:has-text("In Progress")').first();
    await expect(inProgressFilterBtn).toBeVisible();
    await inProgressFilterBtn.click();
    await page.waitForTimeout(300);

    // Verify a locked achievement is visible (e.g., Interview Maestro or Offer Magnet)
    await expect(page.locator('text=Interview Maestro').first()).toBeVisible();

    // Reset back to All Achievements
    const allFilterBtn = page.locator('button:has-text("All Achievements")').first();
    await allFilterBtn.click();
    await page.waitForTimeout(300);
    await expect(page.locator('text=7-Day Streak Master').first()).toBeVisible();
  });

  test('4. Share Milestone button copies achievement credentials to clipboard', async ({ page }) => {
    const achievementsSidebarBtn = page.locator('aside nav button:has-text("Achievements")').first();
    await achievementsSidebarBtn.click();
    await page.waitForTimeout(400);

    // Find first Share button on an unlocked card
    const shareBtn = page.locator('button[title="Share Achievement"]').first();
    await expect(shareBtn).toBeVisible();
    await shareBtn.click();
    await page.waitForTimeout(300);

    // Verify notification toast or "Copied" status appears
    await expect(page.locator('text=Copied').or(page.locator('text=copied to clipboard')).first()).toBeVisible();
  });
});
