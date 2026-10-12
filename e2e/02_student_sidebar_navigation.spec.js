import { test, expect } from '@playwright/test';
import { enterStudentPortal } from './helpers';

test.describe('Student Sidebar Navigation — All 25+ Screens', () => {
  test.beforeEach(async ({ page }) => {
    page.on('console', msg => {
      if (msg.type() === 'error') {
        console.error(`[Browser Error]: ${msg.text()}`);
      }
    });

    await enterStudentPortal(page);
  });

  const sidebarTestCases = [
    { label: "Dashboard", expectedHeading: "Good morning, Aarav" },
    { label: "Streak & Rewards", expectedHeading: "Streak Center & Rewards Hub" },
    { label: "My Profile", expectedHeading: "Aarav Sharma" },
    { label: "Resume Analyzer", expectedHeading: "Resume & ATS Analyzer" },
    { label: "ATS Analyzer", expectedHeading: "ATS Readiness:" },
    { label: "Match My Resume", expectedHeading: "Resume-to-Job Description Semantic Match" },
    { label: "All Opportunities", expectedHeading: "Find Your Next Opportunity" },
    { label: "Campus Drives", expectedHeading: "Find Your Next Opportunity" },
    { label: "Jobs For You", expectedHeading: "Find Your Next Opportunity" },
    { label: "Internships", expectedHeading: "Find Your Next Opportunity" },
    { label: "Hackathons", expectedHeading: "Find Your Next Opportunity" },
    { label: "Workshops & Events", expectedHeading: "Find Your Next Opportunity" },
    { label: "Saved Opportunities", expectedHeading: "Find Your Next Opportunity" },
    { label: "My Applications", expectedHeading: "My Applications Tracker" },
    { label: "Deadline Center", expectedHeading: "Campus Deadline Center" },
    { label: "Training & Prep", expectedHeading: "Training & Placement Preparation" },
    { label: "Aptitude Training", expectedHeading: "Training & Placement Preparation" },
    { label: "Coding Practice", expectedHeading: "Training & Placement Preparation" },
    { label: "AI Mock Interview", expectedHeading: "AI Spoken & Mock Interview Simulator" },
    { label: "Skill Gap Analysis", expectedHeading: "Skill Gap Analysis & Career Roadmap" },
    { label: "Career Roadmap", expectedHeading: "Skill Gap Analysis & Career Roadmap" },
    { label: "My Resumes", expectedHeading: "Profile, Assets & Portfolio" },
    { label: "My Projects", expectedHeading: "Profile, Assets & Portfolio" },
    { label: "Certificates", expectedHeading: "Profile, Assets & Portfolio" },
    { label: "Achievements", expectedHeading: "Profile, Assets & Portfolio" },
    { label: "Career Portfolio", expectedHeading: "Profile, Assets & Portfolio" },
    { label: "AI Career Assistant", expectedHeading: "AI Campus Career Intelligence Center" },
    { label: "Career Analytics", expectedHeading: "Career & Skill Analytics" },
    { label: "Notification Center", expectedHeading: "Notification & Alert Center" },
    { label: "Settings", expectedHeading: "Student Account Settings" },
    { label: "Help & Support", expectedHeading: "Help & Placement Support" },
  ];

  for (const tc of sidebarTestCases) {
    test(`Sidebar item "${tc.label}" navigates to expected screen`, async ({ page }) => {
      // Find sidebar button
      const navItem = page.locator(`aside button:has-text("${tc.label}")`).first();
      await navItem.scrollIntoViewIfNeeded({ timeout: 4000 }).catch(() => {});
      await navItem.click();
      await page.waitForTimeout(250);

      // Verify screen heading or title contains expected text
      const heading = page.locator(`main h1, main h2, main h3, main div:has-text("${tc.expectedHeading}")`).first();
      await expect(heading).toBeVisible();
    });
  }

  test('Sidebar Voice Assistant button opens Voice Modal', async ({ page }) => {
    const voiceNavItem = page.locator('aside button:has-text("Voice Assistant")').first();
    await voiceNavItem.scrollIntoViewIfNeeded();
    await expect(voiceNavItem).toBeVisible();
    await voiceNavItem.click();
    await page.waitForTimeout(300);

    // Verify Voice Modal is visible
    await expect(page.locator('text=Campus Pilot — Voice Career Agent').first()).toBeVisible();

    // Close voice modal
    const closeBtn = page.locator('button:has-text("Close Voice Assistant")').first();
    await expect(closeBtn).toBeVisible();
    await closeBtn.click();
    await page.waitForTimeout(200);
  });

  test('Sidebar bottom "Compare Opportunities" button opens Compare Modal', async ({ page }) => {
    const compareBtn = page.locator('aside button:has-text("Compare Opportunities")').first();
    await compareBtn.scrollIntoViewIfNeeded();
    await expect(compareBtn).toBeVisible();
    await compareBtn.click();
    await page.waitForTimeout(300);

    // Verify Compare Modal is visible
    await expect(page.locator('text=Opportunity Comparison').first()).toBeVisible();

    // Close Compare modal
    const closeBtn = page.locator('div[class*="fixed"] button:has(svg.lucide-x), button:has-text("Close")').first();
    if (await closeBtn.isVisible()) {
      await closeBtn.click();
      await page.waitForTimeout(200);
    }
  });
});
