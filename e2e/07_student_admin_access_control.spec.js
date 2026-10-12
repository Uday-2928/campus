import { test, expect } from '@playwright/test';

test.describe('Role-Based Access Control — Student Denied Admin Access', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('domcontentloaded');
  });

  test('When student logs in via Student Portal, the TopBar does NOT display the Admin Portal button', async ({ page }) => {
    // 1. Log in as student
    const studentPortalBtn = page.locator('header button:has-text("Student Portal")').first();
    await expect(studentPortalBtn).toBeVisible();
    await studentPortalBtn.click();
    await page.waitForTimeout(300);

    // Fill credentials & submit
    await page.locator('input[type="email"]').first().fill('aarav.sharma@campus.edu');
    await page.locator('input[type="password"]').first().fill('password123');
    const submitLoginBtn = page.locator('button:has-text("Sign In to Dashboard")').first();
    await expect(submitLoginBtn).toBeVisible();
    await submitLoginBtn.click();
    await page.waitForTimeout(400);

    // 2. Wait for student portal to render
    await expect(page.locator('text=CAMPUS PILOT').first()).toBeVisible();
    await expect(page.locator('text=Career OS').first()).toBeVisible();

    // 3. Verify student topbar controls are visible
    await expect(page.locator('header button:has-text("Search")').first()).toBeVisible();
    await expect(page.locator('header button:has-text("Voice AI")').first()).toBeVisible();
    
    // 4. CRITICAL VERIFICATION: "Admin Portal" button must NOT be present in student header
    const adminPortalHeaderBtn = page.locator('header button:has-text("Admin Portal")');
    await expect(adminPortalHeaderBtn).toHaveCount(0);
  });

  test('Direct exploration as student also strictly hides Admin Portal access', async ({ page }) => {
    // Click "Explore the workspace" on landing page
    const exploreBtn = page.locator('button:has-text("Explore the workspace")').first();
    await expect(exploreBtn).toBeVisible();
    await exploreBtn.click();
    await page.waitForTimeout(300);

    // Verify inside student dashboard
    await expect(page.locator('text=CAMPUS PILOT').first()).toBeVisible();

    // Verify Admin Portal button is NOT in header
    const adminPortalHeaderBtn = page.locator('header button:has-text("Admin Portal")');
    await expect(adminPortalHeaderBtn).toHaveCount(0);
  });

  test('Access Guard: Student session does not have access to Admin portal command center', async ({ page }) => {
    // 1. Log in as student
    const studentPortalBtn = page.locator('header button:has-text("Student Portal")').first();
    await studentPortalBtn.click();
    await page.locator('input[type="email"]').first().fill('aarav.sharma@campus.edu');
    await page.locator('input[type="password"]').first().fill('password123');
    await page.locator('button:has-text("Sign In to Dashboard")').first().click();
    await page.waitForTimeout(400);

    // 2. Verify student session is active
    await expect(page.locator('text=CAMPUS PILOT').first()).toBeVisible();

    // 3. Confirm student cannot see TPO Command Center elements
    const hasAdminGov = await page.locator('text=TPO Admin Governance').isVisible();
    expect(hasAdminGov).toBe(false);

    const hasCommandCenter = await page.locator('text=CAMPUS COMMAND CENTER').isVisible();
    expect(hasCommandCenter).toBe(false);
  });

  test('TPO Administrator can log in and access Admin Portal with official credentials, then log out', async ({ page }) => {
    // 1. Click Admin Login from Landing page
    const adminLoginBtn = page.locator('header button:has-text("Admin Login")').first();
    await expect(adminLoginBtn).toBeVisible();
    await adminLoginBtn.click();
    await page.waitForTimeout(300);

    // 2. Authenticate as Admin
    const authBtn = page.locator('button:has-text("Authenticate to Admin Portal")').first();
    await expect(authBtn).toBeVisible();
    await authBtn.click();
    await page.waitForTimeout(400);

    // 3. Verify Admin Command Center is rendered
    await expect(page.locator('text=CAMPUS COMMAND CENTER').first()).toBeVisible();
    await expect(page.locator('text=TPO Admin Governance').first()).toBeVisible();

    // 4. Verify Admin has Logout button
    const adminLogoutBtn = page.locator('header button[title="Log out as Admin"]');
    await expect(adminLogoutBtn).toBeVisible();
    await adminLogoutBtn.click();
    await page.waitForTimeout(400);

    // 5. Verify returned to Landing page
    await expect(page.locator('text=Campus Pilot').first()).toBeVisible();
    await expect(page.locator('header button:has-text("Admin Login")').first()).toBeVisible();
  });
});
