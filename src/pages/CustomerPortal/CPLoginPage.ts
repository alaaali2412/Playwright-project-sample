import { Page } from '@playwright/test';

export class CPLoginPage {
  readonly page: Page;
  readonly emailInput: any;
  readonly passwordInput: any;
  readonly loginButton: any;

  constructor(page: Page) {
    this.page = page;
    this.emailInput = page.locator('input#email'); // replace with actual selector
    this.passwordInput = page.locator('input[type="password"]');
    this.loginButton = page.getByRole('button', { name: 'Log in' });
  }

  async login(email: string, password: string) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}
