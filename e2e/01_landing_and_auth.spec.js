import { test, expect } from '@playwright/test';

test.describe('Landing Page & Authentication Flow', () => {
  test.beforeEach(async ({ page }) => {
    page.on('console', msg => {
      if (msg.type() === 'error') {
        console.error(`[Browser Error]: ${msg.text()}`);
      }
    });
    await page.goto('/');
  });

  test('Landing Page buttons and navigation links work correctly', async ({ page }) => {
    // Verify brand heading
    await expect(page.locator('text=Campus Pilot').first()).toBeVisible();

    // Check Header CTA buttons
    const studentPortalHeaderBtn = page.locator('header button:has-text("Student Portal")').first();
    const adminLoginHeaderBtn = page.locator('header button:has-text("Admin Login")').first();
    await expect(studentPortalHeaderBtn).toBeVisible();
    await expect(adminLoginHeaderBtn).toBeVisible();

    // Check Hero CTA buttons
    const getStartedBtn = page.locator('button:has-text("Get started")').first();
    const exploreLiveBtn = page.locator('button:has-text("Explore the workspace")').first();
    await expect(getStartedBtn).toBeVisible();
    await expect(exploreLiveBtn).toBeVisible();

    // Test anchor navigation links in header
    const howItWorksLink = page.locator('nav a[href="#how-it-works"]').first();
    const oppsLink = page.locator('nav a[href="#opportunities"]').first();
    const trainingLink = page.locator('nav a[href="#training"]').first();
    await expect(howItWorksLink).toBeVisible();
    await expect(oppsLink).toBeVisible();
    await expect(trainingLink).toBeVisible();

    // Click "Explore Opportunities Live" button to enter student portal directly
    await exploreLiveBtn.click();
    await page.waitForTimeout(400);

    // Verify main student portal dashboard is displayed
    await expect(page.locator('text=Good morning, Aarav').first()).toBeVisible();
  });

  test('Student Login and Authentication flow works correctly', async ({ page }) => {
    // Click Student Portal button from landing page header
    const studentPortalBtn = page.locator('header button:has-text("Student Portal")').first();
    await expect(studentPortalBtn).toBeVisible();
    await studentPortalBtn.click();
    await page.waitForTimeout(300);

    // Verify Student Auth screen appears
    await expect(page.locator('text=Welcome back, Student').first()).toBeVisible();
    await expect(page.locator('button:has-text("Sign In to Dashboard")').first()).toBeVisible();

    // Fill credentials
    const emailInput = page.locator('input[type="email"]').first();
    const passwordInput = page.locator('input[type="password"]').first();
    await emailInput.fill('aarav.sharma@campus.edu');
    await passwordInput.fill('password123');

    // Click Login Submit Button
    const submitLoginBtn = page.locator('button:has-text("Sign In to Dashboard")').first();
    await submitLoginBtn.click();
    await page.waitForTimeout(400);

    // Verify transition to Student Main Dashboard
    await expect(page.locator('text=Good morning, Aarav').first()).toBeVisible();
  });

  test('Student Multi-step Registration wizard completes 5 steps', async ({ page }) => {
    // Open Student Auth from landing
    const studentPortalBtn = page.locator('header button:has-text("Student Portal")').first();
    await studentPortalBtn.click();
    await page.waitForTimeout(300);

    // Switch to Register / Create Account tab
    const registerTabBtn = page.locator('button:has-text("Create Account")').first();
    await expect(registerTabBtn).toBeVisible();
    await registerTabBtn.click();
    await page.waitForTimeout(300);

    // Step 1: Basic Info
    await expect(page.locator('text=Step 1 of 5').first()).toBeVisible();
    const continueBtn1 = page.locator('button:has-text("Continue")').first();
    await expect(continueBtn1).toBeVisible();
    await continueBtn1.click();
    await page.waitForTimeout(300);

    // Step 2: Academic Details
    await expect(page.locator('text=Step 2 of 5').first()).toBeVisible();
    const continueBtn2 = page.locator('button:has-text("Continue")').first();
    await continueBtn2.click();
    await page.waitForTimeout(300);

    // Step 3: Career Goals & Specialization
    await expect(page.locator('text=Step 3 of 5').first()).toBeVisible();
    const continueBtn3 = page.locator('button:has-text("Continue")').first();
    await continueBtn3.click();
    await page.waitForTimeout(300);

    // Step 4: Resume Verification
    await expect(page.locator('text=Step 4 of 5').first()).toBeVisible();
    const continueBtn4 = page.locator('button:has-text("Continue")').first();
    await continueBtn4.click();
    await page.waitForTimeout(300);

    // Step 5: Opportunity Preferences
    await expect(page.locator('text=Step 5 of 5').first()).toBeVisible();
    const enterDashboardBtn = page.locator('button:has-text("Enter My Career Dashboard")').first();
    await expect(enterDashboardBtn).toBeVisible();
    await enterDashboardBtn.click();
    await page.waitForTimeout(400);

    // Verify successful registration entry to Dashboard
    await expect(page.locator('text=Good morning, Aarav').first()).toBeVisible();
  });

  test('Admin Login switch and authentication works correctly', async ({ page }) => {
    // Click Admin Login from landing page header
    const adminLoginBtn = page.locator('header button:has-text("Admin Login")').first();
    await expect(adminLoginBtn).toBeVisible();
    await adminLoginBtn.click();
    await page.waitForTimeout(300);

    // Verify Admin Portal Auth screen
    await expect(page.locator('text=Campus Command Center').first()).toBeVisible();
    await expect(page.locator('text=Official TPO Admin Email').first()).toBeVisible();

    // Click Login as TPO / Admin
    const enterAdminBtn = page.locator('button:has-text("Authenticate to Admin Portal")').first();
    await expect(enterAdminBtn).toBeVisible();
    await enterAdminBtn.click();
    await page.waitForTimeout(400);

    // Verify Admin Command Center is rendered
    await expect(page.locator('text=CAMPUS COMMAND CENTER').first()).toBeVisible();

    // Verify button to switch back to Student Portal works
    const exitToStudentBtn = page.locator('button:has-text("Exit to Student Portal")').first();
    await expect(exitToStudentBtn).toBeVisible();
    await exitToStudentBtn.click();
    await page.waitForTimeout(400);

    // Verify back on Student Portal
    await expect(page.locator('text=Good morning, Aarav').first()).toBeVisible();
  });

  test('Step 4 Resume Upload interactive controls (remove file, browse, previous and continue)', async ({ page }) => {
    // Navigate to student registration
    const studentPortalBtn = page.locator('header button:has-text("Student Portal")').first();
    await studentPortalBtn.click();
    await page.waitForTimeout(300);

    const registerTabBtn = page.locator('button:has-text("Create Account")').first();
    await registerTabBtn.click();
    await page.waitForTimeout(300);

    // Advance to Step 4
    await page.locator('button:has-text("Continue")').first().click(); // step 1 -> 2
    await page.waitForTimeout(200);
    await page.locator('button:has-text("Continue")').first().click(); // step 2 -> 3
    await page.waitForTimeout(200);
    await page.locator('button:has-text("Continue")').first().click(); // step 3 -> 4
    await page.waitForTimeout(200);

    // Verify Step 4 Resume upload elements
    await expect(page.locator('text=Step 4 of 5').first()).toBeVisible();
    await expect(page.locator('text=Aarav_Sharma_Resume_2026.pdf (Analyzed)').first()).toBeVisible();

    // Test Remove resume button
    const removeBtn = page.locator('button[title="Remove file"]').first();
    await expect(removeBtn).toBeVisible();
    await removeBtn.click();
    await page.waitForTimeout(200);

    // Verify file is removed and "Browse Computer" button appears
    await expect(page.locator('button:has-text("Browse Computer")').first()).toBeVisible();

    // Test Previous button navigates back to Step 3
    const prevBtn = page.locator('button:has-text("Previous")').first();
    await expect(prevBtn).toBeVisible();
    await prevBtn.click();
    await page.waitForTimeout(200);
    await expect(page.locator('text=Step 3 of 5').first()).toBeVisible();

    // Return to Step 4
    await page.locator('button:has-text("Continue")').first().click();
    await page.waitForTimeout(200);
    await expect(page.locator('text=Step 4 of 5').first()).toBeVisible();

    // Proceed to Step 5 and complete registration
    await page.locator('button:has-text("Continue")').first().click();
    await page.waitForTimeout(200);
    await expect(page.locator('text=Step 5 of 5').first()).toBeVisible();
  });
});

