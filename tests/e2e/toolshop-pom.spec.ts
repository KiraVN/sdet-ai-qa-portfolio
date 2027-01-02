import { test } from '@playwright/test';
import { CatalogPage } from '@pages/CatalogPage';
import { ProductDetailPage } from '@pages/ProductDetailPage';
import { LoginPage } from '@pages/LoginPage';

test.use({ baseURL: 'https://practicesoftwaretesting.com' });

test.describe('Toolshop E2E - ABT Page Objects & Components', () => {
  test('1. Search product, open detail and add to cart', async ({ page }) => {
    const catalogPage = new CatalogPage(page);
    const productDetailPage = new ProductDetailPage(page);

    await catalogPage.goto();
    await catalogPage.searchProduct('Thor Hammer');
    await catalogPage.expectResultCount(1);
    await catalogPage.openProduct('Thor Hammer');

    await productDetailPage.expectProductDetails('Thor Hammer');
    await productDetailPage.addToCart();
    await productDetailPage.navbar.expectCartCount(1);
  });

  test('2. Navigate via Navbar to Sign in and reject invalid credentials', async ({ page }) => {
    const catalogPage = new CatalogPage(page);
    const loginPage = new LoginPage(page);

    await catalogPage.goto();
    await catalogPage.navbar.goToSignIn();

    await loginPage.expectLoaded();
    await loginPage.login('invalid.user@example.com', 'WrongPass123!');
    await loginPage.expectLoginError(/Invalid email or password/i);
  });

  test('3. Filter catalog by Hammer category', async ({ page }) => {
    const catalogPage = new CatalogPage(page);

    await catalogPage.goto();
    await catalogPage.filterByCategory('Hammer');
    await catalogPage.expectProductVisible('Thor Hammer');
  });
});