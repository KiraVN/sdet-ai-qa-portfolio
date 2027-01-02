import { expect, test, type Locator, type Page } from '@playwright/test';

export class NavbarComponent {
  readonly homeLink: Locator;
  readonly signInLink: Locator;
  readonly cartLink: Locator;
  readonly cartQuantity: Locator;

  constructor(page: Page) {
    this.homeLink = page.getByRole('link', { name: 'Home', exact: true });
    this.signInLink = page.getByRole('link', { name: 'Sign in', exact: true });
    this.cartLink = page.getByTestId('nav-cart');
    this.cartQuantity = page.getByTestId('cart-quantity');
  }

  async goToHome(): Promise<void> {
    await test.step('Navbar: click Home', async () => {
      await this.homeLink.click();
    });
  }

  async goToSignIn(): Promise<void> {
    await test.step('Navbar: click Sign in', async () => {
      await this.signInLink.click();
    });
  }

  async goToCart(): Promise<void> {
    await test.step('Navbar: open Cart', async () => {
      await this.cartLink.click();
    });
  }

  async expectCartCount(expectedCount: number): Promise<void> {
    await test.step(`Navbar: expect cart count to be ${expectedCount}`, async () => {
      await expect(this.cartQuantity).toHaveText(String(expectedCount));
    });
  }
}