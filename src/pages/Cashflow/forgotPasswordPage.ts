import { Locator, Page, expect } from "@playwright/test";

export class ForgotPasswordPage {
    readonly page: Page;
    readonly pageTitle: Locator;
    readonly emailInput: Locator;
    readonly submitButton: Locator;
    readonly successMessage: Locator;

    constructor(page: Page) {
        this.page = page;
        this.pageTitle = page.getByText('Forgot Password?');
        this.emailInput = page.locator('input[name="email"]');
        this.submitButton = page.locator('button[data-testid="fdx-button"]');
        this.successMessage = page.getByText('Password reset link sent');
    }

    async verifyForgotPasswordPageIsDisplayed() {
        await expect(this.pageTitle).toBeVisible();
    }

    async setEmail(email: string) {
        await this.emailInput.fill(email);
    }

    async clickOnSubmitButton() {
        await this.submitButton.click();
    }

    async verifySuccessMessageIsDisplayed() {
        await expect(this.successMessage).toBeVisible();
    }
}