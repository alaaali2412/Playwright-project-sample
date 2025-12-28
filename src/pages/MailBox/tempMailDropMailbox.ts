import { Page, expect, Locator } from '@playwright/test';
import 'dotenv/config';
import { BasePage } from '../../utils/Web/BasePage';
import { ui, wait, assert } from '../../utils/reusables';

export class TempMailDropMailboxPage extends BasePage {
  readonly emailIframe: Locator;
  readonly refreshMailboxButton: Locator;
  readonly emailbodyButton: Locator;
  readonly baseUrl: string;
  readonly iframe: Locator;

  constructor(page: Page) {
    super(page);
    this.baseUrl = process.env.PAY_MAILBOX_BASE_URL || '';
    if (!this.baseUrl) {
      throw new Error('PAY_MAILBOX_BASE_URL environment variable is not set');
    }

    this.emailIframe = page.frameLocator('iframe').locator('role=heading');
    this.refreshMailboxButton = page.getByRole('button', { name: /refresh mailbox/i });
    this.emailbodyButton = page.frameLocator('iframe').locator('role=link[name="Reset My Password"]');
    this.iframe = page.locator('iframe');
  }

  async gotoTempMailbox(email: string) {
    const mailbox =
      email.includes('@')
        ? email.split('@')[0]
        : email.trim();
    await ui.goToURL(this.page, `${this.baseUrl}${mailbox}`);
    await wait.waitForNetworkIdle(this.page);
  }

  async reloadInboxUntilEmailIsReceived(email: string, maxTries = 40) {
    await wait.waitForTimeout(this.page,1);
    const targetSentence = `The mailbox ${email} is currently empty.`;
    for (let i = 0; i < maxTries; i++) {
      if (!(await this.page.locator(`text="${targetSentence}"`).isVisible())) return;

      if (await this.refreshMailboxButton.isEnabled()) {
        await ui.click(this.page,this.refreshMailboxButton);
        await wait.waitForTimeout(this.page,1);
      } else {
        await wait.waitForTimeout(this.page,0.5);
      }
    }
    throw new Error(`Email not received after ${maxTries} refresh attempts.`);
  }

  async verifyResetPasswordEmailIsReceived(expectedText: string) {
    await assert.assertTextInElement(this.emailIframe, expectedText);     
  }

  async clickOnEmailBodyButton() {
    await wait.waitForVisibleElement(this.iframe);
    await ui.click(this.page,this.emailbodyButton);
  }
}
