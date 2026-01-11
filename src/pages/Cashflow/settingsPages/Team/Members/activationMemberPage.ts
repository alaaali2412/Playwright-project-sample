import { Page, Locator, expect } from '@playwright/test';
import { ui, wait, assert } from '../../../../../utils/reusables';
import { BasePage } from '../../../../../utils/Web/BasePage';
import { translate } from '../../../../../utils/translation';

export class ActivationMemberPage extends BasePage {
    readonly invitedEmailInHeader: Locator;
    readonly nameInput: Locator;
    readonly passwordInput: Locator;
    readonly mobileNumberInput: Locator;
    readonly createAccountButton: Locator;
    readonly otpPopupTitle: Locator;
    readonly otpInput: Locator;

    constructor(page: Page) {
        super(page);
        this.invitedEmailInHeader = page.getByTestId('formBoxBody').locator('p').first();
        this.nameInput = page.locator('input[name="name"]');
        this.passwordInput = page.locator('input[name="password"]')
        this.mobileNumberInput = page.locator('input[name="phone_number"]');
        this.createAccountButton = page.getByRole('button', { name: translate('settings.members.memberActivationPage.createAccountButton') });
        this.otpPopupTitle = page.locator(`h3:has-text("${translate('settings.members.memberActivationPage.otpPopupTitle')}")`);
        this.otpInput = page.getByRole('textbox', { name: 'Enter PIN' }).first();
    }

    async setName(name: string) {
        await ui.fillText(this.page, this.nameInput, name);
    }

    async setPassword(password: string) {
        await ui.fillText(this.page, this.passwordInput, password);
    }

    async setMobileNumber(mobileNumber: string) {
        await ui.fillText(this.page, this.mobileNumberInput, mobileNumber);
    }

    async setOtp(otp: string) {
        await this.page.waitForTimeout(1000);
        await this.otpInput.pressSequentially(otp);
    }

    async clickOnCreateAccountButton() {
        await this.page.waitForSelector('[aria-disabled="false"]');
        await ui.click(this.page, this.createAccountButton);
    }

    async verifyActivationMemberPageIsDisplayed() {
        await assert.assertUrlIncluded(this.page, /\/invitations\//);
        await wait.waitForDomContentLoaded(this.page);
    }

    async verifyInvitedEmailIsDisplayedInHeader(email: string) {
        await assert.assertTextInElement(this.invitedEmailInHeader, email);
    }

    async verifyOtpPopupTitleIsDisplayed() {
        await assert.assertVisibleElement(this.otpPopupTitle);
    }
}