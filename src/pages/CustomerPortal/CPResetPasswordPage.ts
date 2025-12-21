import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../../utils/Web/BasePage';


export class CPResetPasswordPage extends BasePage {
    readonly emailInput: Locator;
    readonly newPasswordInput: Locator;
    readonly confirmNewPasswordInput: Locator;
    readonly submitButton: Locator;
    readonly passwordChangedMessage: Locator;

    constructor(page: Page) {
        super(page);
        this.emailInput = page.getByTestId('email');
        this.newPasswordInput = page.getByRole('textbox', { name: 'Enter New Password' });
        this.confirmNewPasswordInput = page.getByRole('textbox', { name: 'Enter confirm password' });
        this.submitButton = page.getByTestId('resetPassword');
        this.passwordChangedMessage = page.locator('#main-authorized')
    }

    async setEmail(email: string) {
        await this.emailInput.fill(email);
    }

    async setNewPassword(newPassword: string) {
        await this.newPasswordInput.fill(newPassword);
    }

    async setConfirmNewPassword(confirmNewPassword: string) {
        await this.confirmNewPasswordInput.fill(confirmNewPassword);
        await this.page.waitForLoadState('networkidle');
    }

    async clickOnSubmitButton() {
        await this.submitButton.click();
    }

    async verifyResetPasswordPageIsDisplayed() {
        await this.passwordChangedMessage.waitFor({ state: 'visible' });
        await expect(this.passwordChangedMessage).toContainText('Your password has been changed successfully');
    }

}