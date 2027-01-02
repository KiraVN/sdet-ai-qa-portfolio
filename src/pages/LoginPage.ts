import { expect, test, type Locator, type Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';

export class LoginPage extends BasePage {
  protected readonly path = '/auth/login';
  readonly navbar: NavbarComponent;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly loginError: Locator;

  constructor(page: Page) {
    super(page);
    this.navbar = new NavbarComponent(page);
    this.emailInput = page.getByLabel('Email address');
    this.passwordInput = page.getByLabel(/^Password/i);
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.loginError = page.getByTestId('login-error');
  }

  async expectLoaded(): Promise<void> {
    await Promise.all([
      expect(this.page).toHaveURL(/\/auth\/login/),
      expect(this.emailInput).toBeVisible(),
    ]);
  }

  async login(email: string, password: string): Promise<void> {
    await test.step(`Login: submit credentials for "${email}"`, async () => {
      await this.emailInput.fill(email);
      await this.passwordInput.fill(password);
      await this.loginButton.click();
    });
  }

  async expectLoginError(expectedMessage: string | RegExp): Promise<void> {
    await test.step('Login: verify authentication error alert', async () => {
      await expect(this.loginError).toBeVisible();
      await expect(this.loginError).toContainText(expectedMessage);
    });
  }
}