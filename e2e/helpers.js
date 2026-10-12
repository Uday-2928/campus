import { expect } from '@playwright/test';

/**
 * Log into the Student Portal reliably
 */
export async function enterStudentPortal(page) {
  await page.goto('/');

  // If already in Student Portal (e.g. sidebar exists), return
  const sidebar = page.locator('aside');
  if (await sidebar.isVisible()) {
    return;
  }

  // Quick direct explore from landing page
  const exploreLiveBtn = page.locator('button:has-text("Explore the workspace")').first();
  if (await exploreLiveBtn.isVisible()) {
    await exploreLiveBtn.click();
    await page.waitForTimeout(300);
    return;
  }

  // Fallback: Student Portal header button -> Login submit
  const studentPortalBtn = page.locator('button:has-text("Student Portal"), button:has-text("Get started")').first();
  if (await studentPortalBtn.isVisible()) {
    await studentPortalBtn.click();
    await page.waitForTimeout(300);

    const submitLoginBtn = page.locator('button:has-text("Sign In to Dashboard")').first();
    if (await submitLoginBtn.isVisible()) {
      await submitLoginBtn.click();
      await page.waitForTimeout(400);
    }
  }
}
