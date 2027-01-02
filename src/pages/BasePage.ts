import { test, type Page } from '@playwright/test';

export abstract class BasePage {
  protected readonly page: Page;
  protected abstract readonly path: string;

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Điều hướng tới `path` của page và kiểm chứng trang đã tải xong.
   */
  async goto(): Promise<void> {
    await test.step(`Open ${this.constructor.name} (${this.path})`, async () => {
      await this.page.goto(this.path);
      await this.expectLoaded();
    });
  }

  /**
   * Hợp đồng bắt buộc: mọi Page Object con phải tự định nghĩa
   * Web-first Assertion xác nhận trang đã sẵn sàng.
   */
  abstract expectLoaded(): Promise<void>;
}