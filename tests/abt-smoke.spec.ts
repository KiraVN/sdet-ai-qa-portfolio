import { test, expect } from '@playwright/test';

test.describe('Playwright Docs - ABT Smoke Check', () => {
  test('Verify navigation to Installation guide', async ({ page }) => {
    await test.step('Open Playwright homepage', async () => {
      await page.goto('https://playwright.dev/');
      await expect(page).toHaveTitle(/Playwright/);
    });

    await test.step('Navigate to Getting Started via Get started link', async () => {
      await page.getByRole('link', { name: 'Get started' }).click();
    });

    await test.step('Verify Installation heading is visible', async () => {
      await expect(
        page.getByRole('heading', { name: 'Installation' })
      ).toBeVisible();
    });
  });
});