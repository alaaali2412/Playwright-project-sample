import { Page, expect, Locator } from '@playwright/test';
import 'dotenv/config';
import { BasePage } from '../../utils/Web/BasePage';

export class TempMailDropMailboxPage extends BasePage {
  readonly emailIframe: Locator;
  readonly refreshMailboxButton: Locator;
  readonly emailbodyButton: Locator;
  readonly baseUrl: string;

  constructor(page: Page) {
    super(page);
    this.baseUrl = process.env.PAY_MAILBOX_BASE_URL || '';
    if (!this.baseUrl) {
      throw new Error('PAY_MAILBOX_BASE_URL environment variable is not set');
    }

    this.emailIframe = page.frameLocator('iframe').locator('role=heading');
    this.refreshMailboxButton = page.getByRole('button', { name: /refresh mailbox/i });
    this.emailbodyButton = page.frameLocator('iframe').locator('role=link[name="Reset My Password"]');
  }

  async gotoTempMailbox(email: string) {
    const mailbox =
      email.includes('@')
        ? email.split('@')[0]
        : email.trim();
    await this.page.goto(`${this.baseUrl}${mailbox}`);
    await this.page.waitForLoadState('networkidle');
  }

  async reloadInboxUntilEmailIsReceived(email: string, maxTries = 40) {
    await this.page.waitForTimeout(1000);
    const targetSentence = `The mailbox ${email} is currently empty.`;
    for (let i = 0; i < maxTries; i++) {
      if (!(await this.page.locator(`text="${targetSentence}"`).isVisible())) return;

      if (await this.refreshMailboxButton.isEnabled()) {
        await this.refreshMailboxButton.click();
        await this.page.waitForTimeout(1000);
      } else {
        await this.page.waitForTimeout(500);
      }
    }
    throw new Error(`Email not received after ${maxTries} refresh attempts.`);
  }

  async verifyResetPasswordEmailIsReceived(expectedText: string) {
    await expect(this.emailIframe).toContainText(expectedText);
  }

  async clickOnEmailBodyButton() {
    await this.page.waitForSelector('iframe');
    await this.emailbodyButton.waitFor({ state: 'visible' });
    await this.emailbodyButton.click();
  }
}
