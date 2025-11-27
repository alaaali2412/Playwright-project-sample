import { Locator, Page, expect,test } from "@playwright/test";
import { t } from '../../translation';

export class ForgotPasswordPage {
    readonly page: Page;
    
    readonly pageTitle: Locator;
    readonly emailInput: Locator;
    readonly submitButton: Locator;
    readonly successMessage: Locator;
    private locale: string;


    constructor(page: Page) {
        this.page = page;
        this.locale = test.info().project.use.locale || 'en';
        this.pageTitle = page.locator('h1');
        this.emailInput = page.locator('[name="email"]')
        this.submitButton = page.locator('button[data-testid="fdx-button"]');
        this.successMessage = page.locator('p.text-body b');
        
    }

    async verifyForgotPasswordPageIsDisplayed() {
        await expect(this.pageTitle).toBeVisible();
        await expect(this.pageTitle).toContainText(t('forgotPassword.title', this.locale));
    }

    async setEmail(email: string) {
        await this.emailInput.fill(email);
    }

    async clickOnSubmitButton() {
        await this.submitButton.click();
    }

    async verifySuccessMessageIsDisplayed(email: string) {
        await expect(this.successMessage).toHaveText(email);
    }
}