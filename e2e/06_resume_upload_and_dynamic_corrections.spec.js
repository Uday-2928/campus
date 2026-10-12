import { test, expect } from '@playwright/test';

test.describe('Dynamic Candidate Input, Resume Upload & AI Corrections', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForTimeout(300);
  });

  test('Registration wizard captures student input and resume, customizing the entire portal', async ({ page }) => {
    // 1. Click "Student Portal" from Landing header
    const studentPortalBtn = page.locator('header button:has-text("Student Portal")').first();
    await expect(studentPortalBtn).toBeVisible();
    await studentPortalBtn.click();
    await page.waitForTimeout(300);

    // 2. Switch to "Create Account" tab
    const createAccountTab = page.locator('button:has-text("Create Account")').first();
    await expect(createAccountTab).toBeVisible();
    await createAccountTab.click();
    await page.waitForTimeout(300);

    // Step 1: Candidate details
    await expect(page.locator('text=Step 1 of 5').first()).toBeVisible();
    const nameInput = page.locator('input[value="Aarav Sharma"]').first();
    await nameInput.fill('Kiran Patel');

    const emailInput = page.locator('input[type="email"]').first();
    await emailInput.fill('kiran.patel@campus.edu');

    // Click Continue to Step 2
    await page.locator('button:has-text("Continue")').first().click();
    await page.waitForTimeout(300);

    // Step 2: Academic information
    await expect(page.locator('text=Step 2 of 5').first()).toBeVisible();
    const branchInput = page.locator('input[value*="Electronics"]').first();
    await branchInput.fill('Computer Science & Engineering (CSE)');

    const cgpaInput = page.locator('input[value="8.84"]').first();
    await cgpaInput.fill('9.45');

    // Click Continue to Step 3
    await page.locator('button:has-text("Continue")').first().click();
    await page.waitForTimeout(300);

    // Step 3: Career profile & add custom skill
    await expect(page.locator('text=Step 3 of 5').first()).toBeVisible();
    const goalInput = page.locator('input[value*="AI Systems Engineer"]').first();
    await goalInput.fill('Full Stack Cloud Developer');

    const skillInput = page.locator('input[placeholder*="React, Docker"]').first();
    await skillInput.fill('TypeScript');
    await page.locator('button:has-text("Add Skill")').first().click();
    await expect(page.locator('text=TypeScript')).toBeVisible();

    // Click Continue to Step 4
    await page.locator('button:has-text("Continue")').first().click();
    await page.waitForTimeout(300);

    // Step 4: Resume upload and text paste options
    await expect(page.locator('text=Step 4 of 5').first()).toBeVisible();
    await expect(page.locator('text=Drag & Drop Resume (PDF, DOC, DOCX, TXT)')).toBeVisible();
    await expect(page.locator('button:has-text("Paste Text")')).toBeVisible();

    // Switch to Paste Text mode
    await page.locator('button:has-text("Paste Text")').click();
    const resumeTextarea = page.locator('textarea[placeholder*="Paste your resume text"]').first();
    await expect(resumeTextarea).toBeVisible();
    await resumeTextarea.fill('Candidate: Kiran Patel\nSkills: TypeScript, React, Python, Cloud Microservices\nProject: Built high scale distributed web app.');

    // Click Continue to Step 5
    await page.locator('button:has-text("Continue")').first().click();
    await page.waitForTimeout(300);

    // Step 5: Finish registration
    await expect(page.locator('text=Step 5 of 5').first()).toBeVisible();
    const enterDashboardBtn = page.locator('button:has-text("Enter My Career Dashboard")').first();
    await expect(enterDashboardBtn).toBeVisible();
    await enterDashboardBtn.click();
    await page.waitForTimeout(800);

    // Verify Dashboard is customized to Kiran Patel
    await expect(page.locator('text=Good morning, Kiran Patel').first()).toBeVisible({ timeout: 10000 });
  });

  test('Resume & ATS Analyzer provides upload options, text paste, and concrete AI corrections', async ({ page }) => {
    // Directly enter portal from Landing
    const exploreLiveBtn = page.locator('button:has-text("Explore the workspace")').first();
    await expect(exploreLiveBtn).toBeVisible();
    await exploreLiveBtn.click();
    await page.waitForTimeout(500);

    // Navigate to Resume Analyzer
    const resumeNav = page.locator('aside button:has-text("Resume Analyzer")').first();
    await expect(resumeNav).toBeVisible();
    await resumeNav.click();
    await page.waitForTimeout(400);

    // 1. Verify Resume Upload & Input Controls are prominent
    await expect(page.locator('text=Resume Input & AI Analysis Controls').first()).toBeVisible();
    await expect(page.locator('button:has-text("Upload Document")').first()).toBeVisible();
    await expect(page.locator('button:has-text("Paste Resume Text")').first()).toBeVisible();
    await expect(page.locator('button:has-text("Upload Your Resume")').first()).toBeVisible();

    // 2. Click Paste Resume Text tab
    await page.locator('button:has-text("Paste Resume Text")').first().click();
    await page.waitForTimeout(200);

    const resumeEditor = page.locator('textarea[placeholder*="Paste your resume sections"]').first();
    await expect(resumeEditor).toBeVisible();

    // Enter custom resume content with weak bullet points to test corrections
    await resumeEditor.fill(
      `Candidate Name: Ananya Sen
Degree: B.Tech Computer Science (CGPA: 9.10)
Skills: React, Node.js, Python, PostgreSQL, Docker, AWS
Experience:
- Made web pages using React and CSS for student club.
- Handled database tables and wrote SQL queries for backend.
- Used Git and GitHub to commit code.`
    );

    // 3. Click "Analyze & Generate Corrections"
    const analyzeBtn = page.locator('button:has-text("Analyze & Generate Corrections")').first();
    await expect(analyzeBtn).toBeVisible();
    await analyzeBtn.click();
    await page.waitForTimeout(1000);

    // 4. Verify AI Line-by-Line Bullet Point Corrections (Before & After) are generated
    await expect(page.locator('text=AI Line-by-Line Bullet Point Corrections (Before & After)').first()).toBeVisible({ timeout: 20000 });
    await expect(page.locator('text=Original:').first()).toBeVisible();
    await expect(page.locator('text=AI Rewrite:').first()).toBeVisible();

    // 5. Test Copy button on the AI Rewrite
    const copyBtn = page.locator('button[title="Copy rewrite"]').first();
    if (await copyBtn.isVisible()) {
      await copyBtn.click();
      await page.waitForTimeout(300);
      await expect(page.locator('text=Copied').or(page.locator('text=Copied corrected bullet')).first()).toBeVisible();
    }

    // 6. Verify Dynamic Strengths and Areas to Improve
    await expect(page.locator('text=Resume Strengths (Based on Your Inputs)').first()).toBeVisible();
    await expect(page.locator('text=Key Areas to Improve & Corrections').first()).toBeVisible();

    // 7. Verify ATS Tab shows dynamic keywords
    const atsTab = page.locator('button:has-text("ATS Analysis")').first();
    await atsTab.click();
    await page.waitForTimeout(300);

    await expect(page.locator('text=Keywords Matched').first()).toBeVisible();
    await expect(page.locator('text=Missing Role Keywords').first()).toBeVisible();
  });
});
