import { test, expect } from '@playwright/test';
import { enterStudentPortal } from './helpers';

test.describe('AI Modules, Interview Simulator & ATS Analyzer', () => {
  test.beforeEach(async ({ page }) => {
    page.on('console', msg => {
      if (msg.type() === 'error') {
        console.error(`[Browser Error]: ${msg.text()}`);
      }
    });

    await enterStudentPortal(page);
  });

  test('Full-screen AI Career Assistant handles prompt starters, text queries, and reset', async ({ page }) => {
    // Navigate to AI Career Assistant
    const aiNav = page.locator('aside button:has-text("AI Career Assistant")').first();
    await aiNav.click();
    await page.waitForTimeout(300);

    // Verify AI Intelligence Center is visible
    await expect(page.locator('text=AI Campus Career Intelligence Center').first()).toBeVisible();

    // Click a prompt starter chip
    const promptStarter = page.locator('button:has-text("Evaluate Campus Drives")').first();
    await expect(promptStarter).toBeVisible();
    await promptStarter.click();

    // Verify response appeared or chatInput is enabled
    const chatInput = page.locator('input[placeholder*="Ask NVIDIA Llama 3.2" i]').first();
    await expect(chatInput).toBeEnabled({ timeout: 25000 });
    await expect(page.locator('text=Google DeepMind').or(page.locator('text=Analyze my eligibility')).or(page.locator('text=Texas Instruments')).first()).toBeVisible();

    // Type a custom query in the input
    await chatInput.fill('What is the minimum CGPA required for Google DeepMind?');
    const sendBtn = page.locator('button:has-text("Ask AI")').first();
    await sendBtn.click();
    await expect(chatInput).toBeEnabled({ timeout: 25000 });

    // Test Reset Chat button
    const resetBtn = page.locator('button:has-text("Reset Chat")').first();
    await expect(resetBtn).toBeVisible();
    await resetBtn.click();
    await page.waitForTimeout(300);
    await expect(page.locator('text=Conversation refreshed!').first()).toBeVisible();
  });

  test('Floating AI Assistant drawer opens, submits question, and closes', async ({ page }) => {
    // Find floating assistant trigger button (in bottom right)
    const floatingBtn = page.locator('button[title*="Open AI Career Agent" i]').first();
    await expect(floatingBtn).toBeVisible();
    await floatingBtn.click();
    await page.waitForTimeout(300);

    // Verify Floating Drawer is open
    await expect(page.locator('text=Career Agent AI').first()).toBeVisible();

    // Type question and send
    const drawerInput = page.locator('input[placeholder*="Ask Career AI anything" i]').first();
    if (await drawerInput.isVisible()) {
      await drawerInput.fill('Recommend top internships');
      await drawerInput.press('Enter');
      await page.waitForTimeout(800);
    }

    // Close floating drawer
    const closeBtn = page.locator('div.fixed button:has(svg.lucide-x)').first();
    if (await closeBtn.isVisible()) {
      await closeBtn.click();
      await page.waitForTimeout(300);
    }
  });

  test('AI Mock Interview Simulator runs through questions and response evaluation', async ({ page }) => {
    // Navigate to AI Mock Interview
    const interviewNav = page.locator('aside button:has-text("AI Mock Interview")').first();
    await interviewNav.click();
    await page.waitForTimeout(300);

    // Verify Mock Interview title
    await expect(page.locator('text=AI Spoken & Mock Interview Simulator').first()).toBeVisible();

    // Click "Start Mock Interview"
    const startBtn = page.locator('button:has-text("Start Mock Interview")').first();
    await expect(startBtn).toBeVisible();
    await startBtn.click();
    await page.waitForTimeout(300);

    // Fill answer in textarea
    const answerInput = page.locator('textarea[placeholder*="Speak or type" i]').first();
    await expect(answerInput).toBeVisible();
    await answerInput.fill('I implemented INT8 quantization on NVIDIA Jetson Nano using TensorRT, reducing latency from 68ms to 24ms while maintaining 97% mAP detection accuracy.');

    // Click "Evaluate Response"
    const evalBtn = page.locator('button:has-text("Evaluate Response")').first();
    await expect(evalBtn).toBeVisible();
    await evalBtn.click();
    await page.waitForTimeout(1200);

    // Verify AI Evaluation Card appears with scoring
    await expect(page.locator('text=AI Evaluation & Scoring').or(page.locator('text=Candidate Score')).first()).toBeVisible({ timeout: 15000 });

    // Click Proceed to Next Question
    const nextQBtn = page.locator('button:has-text("Proceed to Next Question")').first();
    await expect(nextQBtn).toBeVisible();
    await nextQBtn.click();
    await page.waitForTimeout(300);

    // Verify Question 2 is displayed
    await expect(page.locator('text=Question 2 of').first()).toBeVisible();
  });

  test('Resume Analyzer & ATS tab role selection and semantic match work', async ({ page }) => {
    // Navigate to Resume Analyzer
    const resumeNav = page.locator('aside button:has-text("Resume Analyzer")').first();
    await resumeNav.click();
    await page.waitForTimeout(300);

    // Switch to ATS Analysis Tab
    const atsTab = page.locator('button:has-text("ATS Analysis")').first();
    await expect(atsTab).toBeVisible();
    await atsTab.click();
    await page.waitForTimeout(300);
    await expect(page.locator('text=ATS Readiness:').first()).toBeVisible();

    // Switch to Match Resume to JD Tab
    const matchJobTab = page.locator('button:has-text("Match Resume to JD")').first();
    await expect(matchJobTab).toBeVisible();
    await matchJobTab.click();
    await page.waitForTimeout(300);

    // Select Sample JD: AI Systems
    const sampleJdBtn = page.locator('button:has-text("AI Systems")').first();
    if (await sampleJdBtn.isVisible()) {
      await sampleJdBtn.click();
      await page.waitForTimeout(200);
    }

    // Click "Analyze Match Against My Resume"
    const runMatchBtn = page.locator('button:has-text("Analyze Match Against My Resume")').first();
    await expect(runMatchBtn).toBeVisible();
    await runMatchBtn.click();

    // Verify semantic match result card
    await expect(page.locator('text=Semantic Match Result').first()).toBeVisible({ timeout: 15000 });
  });

  test('Gamification Hub claims daily quests and displays leaderboard', async ({ page }) => {
    // Navigate to Streak & Rewards
    const streakNav = page.locator('aside button:has-text("Streak & Rewards")').first();
    await streakNav.click();
    await page.waitForTimeout(300);

    // Verify Gamification Hub title
    await expect(page.locator('text=Streak Center & Rewards Hub').first()).toBeVisible();

    // Click Claim XP button on quest if claimable
    const claimQuestBtn = page.locator('button:has-text("Claim")').first();
    if (await claimQuestBtn.isVisible()) {
      await claimQuestBtn.click();
      await page.waitForTimeout(300);
    }

    // Verify Leaderboard is displayed
    await expect(page.locator('text=Department Leaderboard').or(page.locator('text=Aarav Sharma')).first()).toBeVisible();
  });
});
