import { test, expect } from '@playwright/test';

// Override baseURL riêng cho file này để không làm vỡ 8 tests cũ trên playwright.dev
test.use({ baseURL: 'https://practicesoftwaretesting.com' });

test.describe('Toolshop - Semantic Locators & Web-first Assertions Lab', () => {
  test('1. Search product, filter card & verify detail page without waitForTimeout', async ({ page }) => {
    await test.step('Open Toolshop homepage', async () => {
      await page.goto('/');
      await expect(page).toHaveTitle(/Practice Software Testing/);
    });

    await test.step('Search for "Thor Hammer" using semantic locators', async () => {
      const searchInput = page.getByPlaceholder('Search');
      await searchInput.fill('Thor Hammer');
      await expect(searchInput).toHaveValue('Thor Hammer');

      await page.getByRole('button', { name: 'Search' }).click();
    });

    await test.step('Wait automatically via Web-first Assertions and open matching card', async () => {
      // Thor Hammer không nằm ở vị trí #1 ban đầu -> toContainText sẽ tự động retry cho tới khi API search trả về!
      const productNames = page.getByTestId('product-name');
      await expect(productNames).toHaveCount(1);
      await expect(productNames.first()).toContainText('Thor Hammer');

      // Chaining + .filter() thay cho XPath/CSS phức tạp
      await page.getByRole('link').filter({ hasText: 'Thor Hammer' }).click();
    });

    await test.step('Verify product detail page contract', async () => {
      await Promise.all([
        expect(page).toHaveURL(/\/product\//),
        expect(page.getByRole('heading', { name: 'Thor Hammer', exact: true })).toBeVisible(),
        expect(page.getByTestId('unit-price')).toContainText(/\d+\.\d{2}/),
        expect(page.getByRole('button', { name: 'Add to cart' })).toBeEnabled(),
      ]);
    });
  });

  test('2. Sign-in form negative validation using getByLabel & getByRole', async ({ page }) => {
    await test.step('Navigate to Sign in page', async () => {
      await page.goto('/');
      await page.getByRole('link', { name: 'Sign in' }).click();
      await expect(page).toHaveURL(/\/auth\/login/);
    });

    await test.step('Submit invalid credentials', async () => {
      await page.getByLabel('Email address').fill('invalid.user@example.com');
      await page.getByLabel(/^Password/i).fill('WrongPass123!');
      await page.getByRole('button', { name: 'Login' }).click();
    });

    await test.step('Verify error alert via Web-first Assertion', async () => {
      const errorAlert = page.getByTestId('login-error');
      await expect(errorAlert).toBeVisible();
      await expect(errorAlert).toContainText(/Invalid email or password/i);
    });
  });

  test('3. Filter catalog by category checkbox using getByRole(checkbox)', async ({ page }) => {
    await page.goto('/');

    await test.step('Select Hammer category checkbox', async () => {
      const hammerCheckbox = page.getByRole('checkbox', { name: 'Hammer' });
      await hammerCheckbox.check();
      await expect(hammerCheckbox).toBeChecked();
    });

    await test.step('Verify filtered product list contains Hammer items', async () => {
      await expect(
        page.getByTestId('product-name').filter({ hasText: 'Thor Hammer' })
      ).toBeVisible();
    });
  });
});