import { expect, test, type Locator, type Page } from '@playwright/test';

export class ToastComponent {
  readonly alert: Locator;

  constructor(page: Page) {
    this.alert = page.getByRole('alert');
  }

  async expectMessage(expectedText: string | RegExp): Promise<void> {
    await test.step(`Toast: verify message matches ${String(expectedText)}`, async () => {
      await expect(
        this.alert.filter({ hasText: expectedText }).first()
      ).toBeVisible();
    });
  }
}