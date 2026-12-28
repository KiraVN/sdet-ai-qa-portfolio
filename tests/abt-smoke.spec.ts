import { test, expect } from '@playwright/test';

test.describe('Playwright Docs - ABT Smoke Check - Verify Installation', () => {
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

test.describe('Playwright Docs - ABT Smoke Check - Verify Writing Tests', () => {
  test('Verify navigation to Writing Tests guide', async ({ page }) => {
    await test.step('Open Playwright homepage', async () => {
      await page.goto('https://playwright.dev/');
      await expect(page).toHaveTitle(/Playwright/);
    });

    await test.step('Navigate to Getting Started via Get started link', async () => {
      await page.getByRole('link', { name: 'Get started' }).click();
    });

     await test.step('Navigate to Writing tests', async () => {
      await page.getByRole('link', { name: 'Writing tests', exact: true }).click();
    });

    await test.step('Verify URl heading is visible', async () => {
      await expect(page).toHaveURL(/\/docs\/writing-tests/);
      await expect(
        page.getByRole('heading', { name: 'Writing tests' })
      ).toBeVisible();
    });
  });
});