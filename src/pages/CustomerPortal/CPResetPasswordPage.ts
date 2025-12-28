import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../../utils/Web/BasePage';
import { ui, wait, assert } from '../../utils/reusables';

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
        await ui.fillText(this.page,this.emailInput, email);
    }

    async setNewPassword(newPassword: string) {
        await ui.fillText(this.page,this.newPasswordInput, newPassword);
    }

    async setConfirmNewPassword(confirmNewPassword: string) {
        await ui.fillText(this.page,this.confirmNewPasswordInput, confirmNewPassword);
        await wait.waitForNetworkIdle(this.page);
 }

    async clickOnSubmitButton() {
        await ui.click(this.page,this.submitButton);
    }

    async verifyResetPasswordPageIsDisplayed() {
        await assert.assertTextInElement(this.passwordChangedMessage, 'Your password has been changed successfully');
    }

}