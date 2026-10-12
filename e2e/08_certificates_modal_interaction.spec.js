import { test, expect } from '@playwright/test';

test.describe('Certificates Section & Interactive Details Modal', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('domcontentloaded');

    // Click "Explore the workspace" or sign in to reach the student dashboard
    const exploreBtn = page.locator('button:has-text("Explore the workspace")').first();
    await expect(exploreBtn).toBeVisible();
    await exploreBtn.click();
    await page.waitForTimeout(400);

    // Verify inside student portal
    await expect(page.locator('text=CAMPUS PILOT').first()).toBeVisible();

    // Navigate to Certificates screen via Sidebar
    const certSidebarItem = page.locator('aside nav button:has-text("Certificates")').first();
    await certSidebarItem.scrollIntoViewIfNeeded().catch(() => {});
    await expect(certSidebarItem).toBeVisible();
    await certSidebarItem.click();
    await page.waitForTimeout(400);

    // Verify Certificates tab is active
    await expect(page.locator('text=Verified Professional Credentials').first()).toBeVisible();
  });

  test('Certificate 1: Deep Learning Specialization (#DL-8823) opens correct details and closes via X button', async ({ page }) => {
    // Locate card by ID DL-8823 or title
    const dlCard = page.locator('div[role="button"]:has-text("Deep Learning Specialization")').first();
    await expect(dlCard).toBeVisible();
    await expect(dlCard).toHaveCSS('cursor', 'pointer');

    // Click certificate card
    await dlCard.click();
    await page.waitForTimeout(300);

    // Verify Modal is opened
    const modal = page.locator('div[role="dialog"]');
    await expect(modal).toBeVisible();

    // Verify Certificate 1 details
    await expect(modal.locator('text=Deep Learning Specialization')).toBeVisible();
    await expect(modal.locator('text=DeepLearning.AI').first()).toBeVisible();
    await expect(modal.locator('text=#DL-8823').first()).toBeVisible();
    await expect(modal.locator('text=Verified Credential').first()).toBeVisible();
    await expect(modal.locator('text=August 18, 2026').or(modal.locator('text=Aug 2026')).first()).toBeVisible();
    
    // Verify skills
    await expect(modal.locator('text=TensorFlow').first()).toBeVisible();
    await expect(modal.locator('text=PyTorch').first()).toBeVisible();
    await expect(modal.locator('text=CNNs').first()).toBeVisible();

    // Verify description section
    await expect(modal.locator('text=Credential Curriculum & Scope')).toBeVisible();

    // Click the X Close button in the modal header
    const closeBtn = modal.locator('button[aria-label="Close"]').first();
    await expect(closeBtn).toBeVisible();
    await closeBtn.click();
    await page.waitForTimeout(300);

    // Verify modal is closed
    await expect(modal).not.toBeVisible();
  });

  test('Certificate 2: Certified Embedded Developer (#ARM-9941) opens correct details and closes via Escape key', async ({ page }) => {
    // Locate card by title
    const armCard = page.locator('div[role="button"]:has-text("Certified Embedded Developer")').first();
    await expect(armCard).toBeVisible();
    await expect(armCard).toHaveCSS('cursor', 'pointer');

    // Click certificate card
    await armCard.click();
    await page.waitForTimeout(300);

    // Verify Modal is opened
    const modal = page.locator('div[role="dialog"]');
    await expect(modal).toBeVisible();

    // Verify Certificate 2 details
    await expect(modal.locator('text=Certified Embedded Developer')).toBeVisible();
    await expect(modal.locator('text=ARM University').first()).toBeVisible();
    await expect(modal.locator('text=#ARM-9941').first()).toBeVisible();
    await expect(modal.locator('text=Verified Credential').first()).toBeVisible();

    // Verify skills
    await expect(modal.locator('text=ARM Cortex-M').first()).toBeVisible();
    await expect(modal.locator('text=Embedded C').first()).toBeVisible();
    await expect(modal.locator('text=FreeRTOS').first()).toBeVisible();

    // Close via Escape key
    await page.keyboard.press('Escape');
    await page.waitForTimeout(300);

    // Verify modal is closed
    await expect(modal).not.toBeVisible();
  });

  test('Certificate 3: NVIDIA TensorRT Fundamentals (#NV-4412) opens details and handles action buttons safely', async ({ page }) => {
    // Locate card by title
    const nvCard = page.locator('div[role="button"]:has-text("NVIDIA TensorRT Fundamentals")').first();
    await expect(nvCard).toBeVisible();
    await expect(nvCard).toHaveCSS('cursor', 'pointer');

    // Click certificate card
    await nvCard.click();
    await page.waitForTimeout(300);

    // Verify Modal is opened
    const modal = page.locator('div[role="dialog"]');
    await expect(modal).toBeVisible();

    // Verify Certificate 3 details
    await expect(modal.locator('text=NVIDIA TensorRT Fundamentals')).toBeVisible();
    await expect(modal.locator('text=NVIDIA DLI').first()).toBeVisible();
    await expect(modal.locator('text=#NV-4412').first()).toBeVisible();
    await expect(modal.locator('text=Verified Credential').first()).toBeVisible();

    // Verify skills
    await expect(modal.locator('text=TensorRT').first()).toBeVisible();
    await expect(modal.locator('text=CUDA Acceleration').first()).toBeVisible();

    // Test View Certificate button (should show institutional access message safely, not invent fake link)
    const viewBtn = modal.locator('button:has-text("View Certificate")').first();
    await expect(viewBtn).toBeVisible();
    await viewBtn.click();
    await page.waitForTimeout(200);
    await expect(modal.locator('text=Resource Restricted').first()).toBeVisible();

    // Test Verify Credential button (should show cryptographic validation confirmation)
    const verifyBtn = modal.locator('button:has-text("Verify Credential")').first();
    await expect(verifyBtn).toBeVisible();
    await verifyBtn.click();
    await page.waitForTimeout(200);
    await expect(modal.locator('text=Verification Authenticated').first()).toBeVisible();

    // Test Download Certificate button (should show vault archive message safely, not invent fake PDF)
    const downloadBtn = modal.locator('button:has-text("Download Certificate")').first();
    await expect(downloadBtn).toBeVisible();
    await downloadBtn.click();
    await page.waitForTimeout(200);
    await expect(modal.locator('text=Official Document Archived').first()).toBeVisible();

    // Test Footer Close button
    const footerCloseBtn = modal.locator('button:has-text("Close")').last();
    await expect(footerCloseBtn).toBeVisible();
    await footerCloseBtn.click();
    await page.waitForTimeout(300);

    // Verify modal is closed
    await expect(modal).not.toBeVisible();
  });

  test('Keyboard navigation: pressing Enter on a focused card opens the details popup', async ({ page }) => {
    // Focus first certificate card
    const firstCard = page.locator('div[role="button"]:has-text("Deep Learning Specialization")').first();
    await firstCard.focus();

    // Press Enter to trigger keyboard activation
    await page.keyboard.press('Enter');
    await page.waitForTimeout(300);

    // Verify modal opened via keyboard
    const modal = page.locator('div[role="dialog"]');
    await expect(modal).toBeVisible();
    await expect(modal.locator('text=Deep Learning Specialization')).toBeVisible();

    // Close with Escape
    await page.keyboard.press('Escape');
    await page.waitForTimeout(300);
    await expect(modal).not.toBeVisible();
  });
});
