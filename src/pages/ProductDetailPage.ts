import { expect, test, type Locator, type Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ToastComponent } from '@components/ToastComponent';

export class ProductDetailPage extends BasePage {
  protected readonly path = '/product';
  readonly navbar: NavbarComponent;
  readonly toast: ToastComponent;
  readonly unitPrice: Locator;
  readonly addToCartButton: Locator;

  constructor(page: Page) {
    super(page);
    this.navbar = new NavbarComponent(page);
    this.toast = new ToastComponent(page);
    this.unitPrice = page.getByTestId('unit-price');
    this.addToCartButton = page.getByRole('button', { name: 'Add to cart' });
  }

  async expectLoaded(): Promise<void> {
    await Promise.all([
      expect(this.page).toHaveURL(/\/product\//),
      expect(this.unitPrice).toBeVisible(),
      expect(this.addToCartButton).toBeEnabled(),
    ]);
  }

  async expectProductDetails(productName: string): Promise<void> {
    await test.step(`ProductDetail: verify "${productName}" details`, async () => {
      await Promise.all([
        expect(this.page).toHaveURL(/\/product\//),
        expect(
          this.page.getByRole('heading', { name: productName, exact: true })
        ).toBeVisible(),
        expect(this.unitPrice).toContainText(/\d+\.\d{2}/),
        expect(this.addToCartButton).toBeEnabled(),
      ]);
    });
  }

  async addToCart(): Promise<void> {
    await test.step('ProductDetail: click Add to cart and verify toast', async () => {
      await this.addToCartButton.click();
      await this.toast.expectMessage(/added to shopping cart/i);
    });
  }
}