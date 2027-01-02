import { expect, test, type Locator, type Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';

export class CatalogPage extends BasePage {
  protected readonly path = '/';
  readonly navbar: NavbarComponent;
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly productNames: Locator;

  constructor(page: Page) {
    super(page);
    this.navbar = new NavbarComponent(page);
    this.searchInput = page.getByPlaceholder('Search');
    this.searchButton = page.getByRole('button', { name: 'Search' });
    this.productNames = page.getByTestId('product-name');
  }

  async expectLoaded(): Promise<void> {
    await expect(this.searchInput).toBeVisible();
  }

  async searchProduct(keyword: string): Promise<void> {
    await test.step(`Catalog: search product "${keyword}"`, async () => {
      await this.searchInput.fill(keyword);
      await expect(this.searchInput).toHaveValue(keyword);
      await this.searchButton.click();
    });
  }

  async filterByCategory(categoryName: string): Promise<void> {
    await test.step(`Catalog: filter by category "${categoryName}"`, async () => {
      const checkbox = this.page.getByRole('checkbox', { name: categoryName });
      await checkbox.check();
      await expect(checkbox).toBeChecked();
    });
  }

  async openProduct(productName: string): Promise<void> {
    await test.step(`Catalog: open product "${productName}"`, async () => {
      await this.page.getByRole('link').filter({ hasText: productName }).first().click();
    });
  }

  async expectResultCount(count: number): Promise<void> {
    await expect(this.productNames).toHaveCount(count);
  }

  async expectProductVisible(productName: string): Promise<void> {
    await expect(this.productNames.filter({ hasText: productName })).toBeVisible();
  }
}