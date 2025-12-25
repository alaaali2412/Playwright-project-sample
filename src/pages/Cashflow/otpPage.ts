import { Locator, Page, expect, test } from '@playwright/test';
import { t } from '../../translation';


export class OtpPage {
    readonly page: Page;
    readonly otpPageTitle: Locator;
    readonly otpTextTitle: Locator;
    readonly OtpInput: Locator;
    readonly errorMessage: Locator;
    readonly updatePhoneNumberLink: Locator;
    readonly confirmUpdatePhoneNumberButton: Locator;
    private locale: string;

    constructor(page: Page) {
        this.page = page;
        this.locale = test.info().project.use.locale || 'en';
        this.otpPageTitle = page.getByTestId('otp-modal-title');
        this.OtpInput = page.locator('input[inputmode="numeric"]');
        this.errorMessage = page.locator('(//li[@class="fdx-error-messages__list-item"])[1]');
        this.updatePhoneNumberLink = page.locator('(//p//button)[1]');
        this.confirmUpdatePhoneNumberButton = page.locator('(//p//button)[2]');
    }

    async verifyOtpPageIsDisplayed() {
        await this.page.waitForURL('**/verify-otp');
    }

    async verifyOtpWindowIsDisplayed() {
        await expect(this.otpPageTitle).toBeVisible();
    }

    async setOtp(otp: string) {
        for (let i = 0; i < otp.length; i++) {
            await this.OtpInput.nth(i).fill(otp[i]);
        }
        await this.page.waitForLoadState('networkidle');
    }

    async checkInvalidOtpError() {
        await expect(this.errorMessage).toBeVisible();
        await expect(this.errorMessage).toContainText(t('otp.invalidOtpError', this.locale));
    }

    async checkLockedAccountError() {
        await expect(this.errorMessage).toBeVisible();
        await expect(this.errorMessage).toContainText(t('login.lockedAccountError', this.locale));
    }

    async clickOnUpdatePhoneNumberLink() {
        await this.updatePhoneNumberLink.click();
        await this.confirmUpdatePhoneNumberButton.click();
    }

}