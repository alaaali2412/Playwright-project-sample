import { Page, Locator, expect } from '@playwright/test';
import cpTextContents from '../../testData/Pay/CP/cpTextContents'

export class CPLoginPage {
  readonly page: Page;
  readonly loginHeader: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly baseUrl: string;

  constructor(page: Page) {
    this.page = page;
    this.baseUrl = process.env.PAY_CP_BASE_URL || '';
    if (!this.baseUrl) {
      throw new Error('PAY_CP_BASE_URL environment variable is not set');
    }
    this.loginHeader = page.getByText(cpTextContents.loginPageHeader);
    this.emailInput = page.locator('input#email');
    this.passwordInput = page.locator('input[type="password"]');
    this.loginButton = page.locator('div[data-testid="formBoxBody"] button.btn-primary');
  }

  async verifyCPLoginPageIsDisplayed() {
    await this.loginHeader.waitFor({ state: 'visible' });
    await expect(this.loginHeader).toBeVisible();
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

  async logoutInCP() {
    await this.page.goto(this.baseUrl + '/logout');
  }

}
