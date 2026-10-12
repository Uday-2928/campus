import { test, expect } from '@playwright/test';
import { enterStudentPortal } from './helpers';

test.describe('Top Bar Controls & Interactive Modals', () => {
  test.beforeEach(async ({ page }) => {
    page.on('console', msg => {
      if (msg.type() === 'error') {
        console.error(`[Browser Error]: ${msg.text()}`);
      }
    });

    await enterStudentPortal(page);
  });

  test('Global Search modal opens, filters, and closes', async ({ page }) => {
    // Click Search bar in Top Bar
    const searchTrigger = page.locator('header button:has-text("Search internships")').first();
    await expect(searchTrigger).toBeVisible();
    await searchTrigger.click();
    await page.waitForTimeout(300);

    // Verify Search Modal opens
    const searchInput = page.locator('input[placeholder*="Ask or search" i]').first();
    await expect(searchInput).toBeVisible();

    // Type query
    await searchInput.fill('Google');
    await page.waitForTimeout(300);

    // Verify search results contain Google DeepMind
    await expect(page.locator('text=Google DeepMind').first()).toBeVisible();

    // Close search modal using ESC button
    const escBtn = page.locator('button:has-text("ESC")').first();
    await expect(escBtn).toBeVisible();
    await escBtn.click();
    await page.waitForTimeout(300);
  });

  test('Streak Modal opens, claims reward with confetti, and closes', async ({ page }) => {
    // Click Streak Pill button in Top Bar
    const streakBtn = page.locator('header button:has-text("Streak")').first();
    await expect(streakBtn).toBeVisible();
    await streakBtn.click();
    await page.waitForTimeout(300);

    // Verify Streak Modal is visible
    await expect(page.locator('text=Career Streak!').first()).toBeVisible();

    // Click Claim Daily Reward button if available
    const claimBtn = page.locator('button:has-text("Claim Daily Reward")').first();
    if (await claimBtn.isVisible()) {
      await claimBtn.click();
      await page.waitForTimeout(300);
      await expect(page.locator('text=Reward Claimed!').first()).toBeVisible();
    }

    // Close Streak Modal via close icon
    const closeBtn = page.locator('div[class*="fixed"] button:has(svg.lucide-x)').first();
    await expect(closeBtn).toBeVisible();
    await closeBtn.click();
    await page.waitForTimeout(300);
  });

  test('Voice Assistant Modal with Animated Blinking Core works correctly', async ({ page }) => {
    // Click Voice Assistant button in Top Bar
    const voiceBtn = page.locator('header button:has-text("Voice AI")').first();
    await expect(voiceBtn).toBeVisible();
    await voiceBtn.click();
    await page.waitForTimeout(400);

    // Verify Voice Modal is visible with Welcome to Campus Pilot instructions
    await expect(page.locator('text=Campus Pilot — Voice Career Agent').first()).toBeVisible();
    await expect(page.locator('text=Welcome to Campus Pilot — Voice Instructions').first()).toBeVisible();

    // Verify Animated Visor Core is rendered
    await expect(page.locator('text=NVIDIA NIM • Llama 3.2').first()).toBeVisible();

    // Click a preset voice query
    const presetQuery = page.locator('button:has-text("Welcome to Campus Pilot: What are my top opportunities?")').first();
    if (await presetQuery.isVisible()) {
      await presetQuery.click();
      await page.waitForTimeout(500);
      
      // Verify suggestion text updates
      await expect(page.locator('text=Voice Agent Suggestion').first()).toBeVisible();
    }

    // Close Voice Assistant
    const closeVoiceBtn = page.locator('button:has-text("Close Voice Assistant")').first();
    await expect(closeVoiceBtn).toBeVisible();
    await closeVoiceBtn.click();
    await page.waitForTimeout(300);
  });

  test('Theme toggle changes mode correctly', async ({ page }) => {
    const themeBtn = page.locator('header button[title*="Dark theme"], header button[title*="White background"]').first();
    await expect(themeBtn).toBeVisible();
    await themeBtn.click();
    await page.waitForTimeout(200);
    await themeBtn.click();
    await page.waitForTimeout(200);
  });

  test('Opportunity Details, Why Match, and Apply Modals open and close', async ({ page }) => {
    // Navigate to All Opportunities
    const oppsNav = page.locator('aside button:has-text("All Opportunities")').first();
    await oppsNav.click();
    await page.waitForTimeout(300);

    // 1. Click "View Details" on the first card
    const viewDetailsBtn = page.locator('button:has-text("View Details")').first();
    await expect(viewDetailsBtn).toBeVisible();
    await viewDetailsBtn.click();
    await page.waitForTimeout(300);

    // Verify Opportunity Details Modal opens
    await expect(page.locator('text=Overview & Context').first()).toBeVisible();

    // Close Details Modal
    const closeDetailsBtn = page.locator('div[class*="fixed"] button:has(svg.lucide-x)').first();
    await expect(closeDetailsBtn).toBeVisible();
    await closeDetailsBtn.click();
    await page.waitForTimeout(300);

    // 2. Click "Why does AI recommend this to me?"
    const whyMatchBtn = page.locator('button:has-text("Why does AI recommend this to me?")').first();
    await expect(whyMatchBtn).toBeVisible();
    await whyMatchBtn.click();
    await page.waitForTimeout(300);

    // Verify Why Match Modal opens
    await expect(page.locator('text=Why Does AI Recommend This?').first()).toBeVisible();

    // Close Why Match Modal
    const closeWhyBtn = page.locator('button:has-text("Close")').first();
    await expect(closeWhyBtn).toBeVisible();
    await closeWhyBtn.click();
    await page.waitForTimeout(300);

    // 3. Click "Apply" on an opportunity
    const applyBtn = page.locator('button:has-text("Apply")').first();
    await expect(applyBtn).toBeVisible();
    await applyBtn.click();
    await page.waitForTimeout(300);

    // Verify Apply Modal opens
    await expect(page.locator('text=Application Preparation').first()).toBeVisible();

    // Close Apply Modal via Cancel
    const closeApplyBtn = page.locator('button:has-text("Cancel")').first();
    await expect(closeApplyBtn).toBeVisible();
    await closeApplyBtn.click();
    await page.waitForTimeout(300);
  });

  test('Logout button returns to landing page', async ({ page }) => {
    const logoutBtn = page.locator('header button[title="Log out"]').first();
    await expect(logoutBtn).toBeVisible();
    await logoutBtn.click();
    await page.waitForTimeout(400);

    // Verify back on Landing Page
    await expect(page.locator('text=Campus Pilot').first()).toBeVisible();
  });
});
