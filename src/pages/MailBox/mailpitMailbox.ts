import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../../utils/Web/BasePage';

export class MailpitMailbox extends BasePage {
    readonly mailpitUrl: string;
    readonly searchBarInput: Locator;
    readonly searchIconButton: Locator;
    readonly emailSubject: Locator;
    readonly firstEmailRow: Locator;
    readonly loadingSpinner: Locator;
    readonly emailBodybutton: Locator;

    constructor(page: Page) {
        super(page);
        this.mailpitUrl = process.env.CASHFLOW_MAIPIT_BASE_URL || '';
        if (!this.mailpitUrl) {
            throw new Error('CASHFLOW_MAIPIT_BASE_URL environment variable is not set');
        }
        this.searchBarInput = page.getByRole('textbox', { name: 'Search' })
        this.searchIconButton = page.locator('i.bi.bi-search')
        this.emailSubject = page.locator(".subject.text-truncate")
        this.firstEmailRow = page.locator('a.row');
        this.loadingSpinner = page.locator('div.spinner-border');
        this.emailBodybutton = page.locator('#preview-html').contentFrame().locator('.button_block a');
    }

    async navigateToMailpitMailbox() {
        await this.page.goto(this.mailpitUrl);
    }

    async verifyMailpitMailboxPageIsDisplayed() {
        await expect(this.page).toHaveURL(/.*mailpit/);
    }

    async reloadInboxUntilEmailIsReceived(email: string, maxTries = 40) {
        const targetSentence = `No results for ${email}`;
        for (let i = 0; i < maxTries; i++) {
            if (!(await this.page.locator(`text="${targetSentence}"`).isVisible())) {
                return;
            }
            await this.searchIconButton.click();
            await this.page.waitForTimeout(1000);
        }
        throw new Error(`Email not received after ${maxTries} refresh attempts.`);
    }

    async searchForEmailInMailpitMailbox(email: string) {
        await this.searchBarInput.fill(email);
        await this.searchIconButton.click();
        await this.waitForInvisibilityOfLoadingSpinner();
    }

    async verifyEmailIsReceivedInMailpitMailbox(expectedText: string) {
        await expect(this.emailSubject).toContainText(expectedText);
    }

    async waitForInvisibilityOfLoadingSpinner() {
        await this.loadingSpinner.waitFor({ state: 'hidden' });
    }

    async clickOnFirstEmailInMailbox() {
        await this.firstEmailRow.click();
        await this.waitForInvisibilityOfLoadingSpinner();
    }

    async clickOnEmailBodyButton() {
        await this.emailBodybutton.click();
    }
}