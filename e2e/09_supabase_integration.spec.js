import { test, expect } from '@playwright/test';
import { enterStudentPortal } from './helpers';

test.describe('Supabase Full Stack Integration & Operations', () => {
  test('1. Supabase Client & Service Module Initialization', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('load');
    await page.waitForTimeout(500);

    // Verify brand heading on landing page
    await expect(page.locator('text=Campus Pilot').first()).toBeVisible();

    // Verify Supabase library and service exports are healthy
    const supabaseServiceHealth = await page.evaluate(async () => {
      try {
        const clientMod = await import('/src/lib/supabase.js');
        const serviceMod = await import('/src/services/supabaseService.js');
        return {
          hasClient: Boolean(clientMod.supabase),
          isConfigured: clientMod.isSupabaseConfigured(),
          hasCrudFunctions: Boolean(
            serviceMod.fetchOpportunities &&
            serviceMod.createOpportunity &&
            serviceMod.fetchApplications &&
            serviceMod.updateApplicationStage &&
            serviceMod.deleteApplication &&
            serviceMod.upsertStudentProfile &&
            serviceMod.fetchCertificates
          )
        };
      } catch (e) {
        return { error: e.message };
      }
    });

    expect(supabaseServiceHealth.hasClient).toBe(true);
    expect(supabaseServiceHealth.hasCrudFunctions).toBe(true);
    expect(typeof supabaseServiceHealth.isConfigured).toBe('boolean');
  });

  test('2. Student Applications Tracker CRUD — Change Stage and Delete Application', async ({ page }) => {
    await enterStudentPortal(page);

    // Navigate to Applications tracker
    const appTrackerNav = page.locator('aside nav button:has-text("My Applications")').first();
    await appTrackerNav.scrollIntoViewIfNeeded().catch(() => {});
    await expect(appTrackerNav).toBeVisible();
    await appTrackerNav.click();
    await page.waitForTimeout(400);

    // Verify on Application Tracker page
    await expect(page.locator('text=My Applications Tracker').first()).toBeVisible();

    // Find initial total active count
    const totalBadge = page.locator('text=Total Active:').first();
    await expect(totalBadge).toBeVisible();

    // Locate first application stage select dropdown
    const firstStageSelect = page.locator('select.bg-slate-100').first();
    await expect(firstStageSelect).toBeVisible();
    
    // Change stage to "Selected"
    await firstStageSelect.selectOption('Selected');
    await page.waitForTimeout(300);

    // Find delete application button
    const deleteBtn = page.locator('button[title="Delete Application"]').first();
    await expect(deleteBtn).toBeVisible();
    await deleteBtn.click();
    await page.waitForTimeout(400);

    // Verify application tracker is still operational and reflects changes
    await expect(totalBadge).toBeVisible();
  });

  test('3. Student Profile CRUD — Update and Save Profile Details', async ({ page }) => {
    await enterStudentPortal(page);

    // Navigate to Profile
    const profileNav = page.locator('aside nav button:has-text("My Profile")').first();
    await profileNav.scrollIntoViewIfNeeded().catch(() => {});
    await expect(profileNav).toBeVisible();
    await profileNav.click();
    await page.waitForTimeout(400);

    // Verify on Profile page
    await expect(page.locator('text=Profile, Assets & Portfolio').first()).toBeVisible();

    // Click "Edit Profile"
    const editBtn = page.locator('button:has-text("Edit Profile")').first();
    await expect(editBtn).toBeVisible();
    await editBtn.click();
    await page.waitForTimeout(300);

    // Locate full name input and update name
    const updatedName = 'Aarav Sharma (Verified)';
    const nameInput = page.locator('input[value="Aarav Sharma"]').first();
    if (await nameInput.isVisible()) {
      await nameInput.fill(updatedName);
    }

    // Click "Save Changes"
    const saveBtn = page.locator('button:has-text("Save Changes")').first();
    await expect(saveBtn).toBeVisible();
    await saveBtn.click();
    await page.waitForTimeout(400);

    // Verify saved profile name is updated in the header
    await expect(page.locator(`text=${updatedName}`).first()).toBeVisible();
    // Verify edit mode exited
    await expect(page.locator('button:has-text("Edit Profile")').first()).toBeVisible();
  });

  test('4. Admin Opportunities CRUD — Create New Opportunity and Delete', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('domcontentloaded');

    // Click Admin Login
    const adminLoginBtn = page.locator('header button:has-text("Admin Login")').first();
    await expect(adminLoginBtn).toBeVisible();
    await adminLoginBtn.click();
    await page.waitForTimeout(300);

    // Authenticate
    const authBtn = page.locator('button:has-text("Authenticate to Admin Portal")').first();
    await expect(authBtn).toBeVisible();
    await authBtn.click();
    await page.waitForTimeout(400);

    // Verify inside Admin Command Center
    await expect(page.locator('text=CAMPUS COMMAND CENTER').first()).toBeVisible();

    // Navigate to "Create Opportunity" tab in top nav
    const createOppTab = page.locator('header button:has-text("Create Opportunity")').first();
    await expect(createOppTab).toBeVisible();
    await createOppTab.click();
    await page.waitForTimeout(300);

    // Fill form
    const driveTitle = `Cloud Native Architect ${Date.now()}`;
    await page.locator('input[placeholder="e.g. Associate Software Engineer"]').first().fill(driveTitle);
    await page.locator('input[placeholder="e.g. Cisco Systems"]').first().fill('Supabase Cloud Technologies');

    // Click "Publish Drive"
    const publishBtn = page.locator('button:has-text("Publish Drive")').first();
    await expect(publishBtn).toBeVisible();
    await publishBtn.click();
    await page.waitForTimeout(400);

    // Verify opportunity is now displayed in the Opportunities management table
    await expect(page.locator(`text=${driveTitle}`).first()).toBeVisible();

    // Find and click Delete button for this opportunity
    const oppRow = page.locator(`tr:has-text("${driveTitle}")`).first();
    const deleteBtn = oppRow.locator('button[title="Delete Opportunity"]').first();
    await expect(deleteBtn).toBeVisible();
    await deleteBtn.click();
    await page.waitForTimeout(300);

    // Verify the newly created opportunity was deleted
    await expect(page.locator(`text=${driveTitle}`)).toHaveCount(0);
  });

  test('5. Bookmark / Save Opportunity Integration', async ({ page }) => {
    await enterStudentPortal(page);

    // Navigate to All Opportunities
    const oppsNav = page.locator('aside button:has-text("All Opportunities")').first();
    await oppsNav.click();
    await page.waitForTimeout(300);

    // Find the save / bookmark button on the first card
    const saveBtn = page.locator('button[title="Save opportunity"], button[title="Saved"]').first();
    await expect(saveBtn).toBeVisible();

    // Toggle save
    await saveBtn.click();
    await page.waitForTimeout(300);

    // Toggle back
    await saveBtn.click();
    await page.waitForTimeout(300);
  });
});
