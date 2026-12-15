import { test, expect } from '@playwright/test';

test('Homepage opens featured role details', async ({page}) => {
  await page.goto('/');
  const role = page.locator('.feature-row').first();
  const title = await role.locator('strong').innerText();
  await role.click();
  await expect(page.getByText('Apply Now', {exact:true})).toBeVisible();
  await expect(page.getByText(title, {exact:true}).last()).toBeVisible();
});

test('Student search, filters and saved listings', async ({page}) => {
  await page.goto('/');
  await page.getByRole('button', {name:'Browse opportunities'}).click();
  await page.getByRole('searchbox', {name:'Search opportunities'}).fill('nonexistent-test-role-5706');
  await expect(page.locator('.listing')).toHaveCount(0);
  await page.getByRole('button', {name:'Reset filters'}).click();
  const item = page.locator('.listing').first();
  const save = item.locator('button[aria-pressed]');
  const before = await save.getAttribute('aria-pressed');
  await save.click();
  await expect(save).toHaveAttribute('aria-pressed', before === 'true' ? 'false' : 'true');
  await save.click();
  await page.keyboard.press('Control+k');
  await expect(page.getByRole('dialog', {name:'Search opportunities'})).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('dialog.finder')).toBeHidden();
});

test('Mobile navigation reaches training and closes', async ({page}) => {
  await page.setViewportSize({width:375, height:812});
  await page.goto('/');
  await page.getByText('Explore the workspace').click();
  await page.getByRole('button', {name:'Open navigation'}).click();
  const menu = page.getByRole('dialog', {name:'Student menu'});
  await menu.getByText('Preparation', {exact:true}).click();
  await menu.getByText('Training & Prep', {exact:true}).click();
  await expect(menu).toBeHidden();
  await expect(page.locator('main h1')).toHaveText('Training & prep');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375);
});
