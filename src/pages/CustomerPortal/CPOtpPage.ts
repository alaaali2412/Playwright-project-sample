import { Locator, Page, expect, test } from '@playwright/test';
import { t } from '../../utils/translation';

export class CPOtpPage {
    readonly page: Page;
    readonly otpTextTitle: Locator;
    readonly OtpInput: Locator;
    readonly errorMessage: Locator;
    private locale: string;

    constructor(page: Page) {
        this.page = page;
        this.locale = test.info().project.use.locale || 'en';
        this.OtpInput = page.getByRole('textbox').first();
        this.errorMessage = page.locator('div#error-messages');
        this.otpTextTitle = page.locator('h3', { hasText: 'Enter your 6-digit verification code' })
    }

    async verifyOtpTextTitleIsDisplayed() {
        await expect(this.otpTextTitle).toContainText('Enter your 6-digit verification code');
    }

    async verifyOtpPageIsDisplayed() {
        await expect(this.page).toHaveURL(/otp?\//);
        await this.page.waitForLoadState('networkidle');
    }

    async setOtp(otp: string) {
        await this.OtpInput.pressSequentially(otp);
        await this.page.waitForLoadState('networkidle');

    }

    async checkInvalidOtpError() {
        await expect(this.errorMessage).toBeVisible();
        await expect(this.errorMessage).toContainText(t('otp.invalidOtp', this.locale));
    }

}