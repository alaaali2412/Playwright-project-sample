import { Page } from '@playwright/test';

export class CPLoginPage {
  readonly page: Page;
  readonly emailInput: any;
  readonly passwordInput: any;
  readonly loginButton: any;

  constructor(page: Page) {
    this.page = page;
    this.emailInput = page.locator('input#email');
    this.passwordInput = page.locator('input[type="password"]');
    this.loginButton = page.locator('div[data-testid="formBoxBody"] button.btn-primary');
  }

  async setEmail(email: string) {
    await this.emailInput.fill(email);
  }

  async setPassword(password: string) {
    await this.passwordInput.fill(password);
  }

  async clickOnLoginButton() {
    await this.loginButton.click();
  }

  async login(email: string, password: string) {
    await this.setEmail(email);
    await this.setPassword(password);
    await this.clickOnLoginButton();
  }
  
}
