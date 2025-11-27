import { Locator, Page, expect, test } from '@playwright/test';
import { t } from '../../translation';



export class CPOtpPage {
    readonly page: Page;
    readonly otpTextTitle: Locator;
    readonly OtpInput: Locator;
    readonly errorMessage: Locator;
    private locale: string;


    constructor(page: Page) {
        this.page = page;
        this.locale = test.info().project.use.locale || 'en';
        this.OtpInput = page.locator('input.input');
        this.errorMessage = page.locator('div#error-messages');
    }

    async verifyOtpPageIsDisplayed() {
        await expect(this.page).toHaveURL(/otp?\//);
        await this.page.waitForLoadState('networkidle');
    }

    async setOtp(otp: string) {
        for (let i = 0; i < otp.length; i++) {
            await this.OtpInput.nth(i).fill(otp[i]);
        }
        await this.page.waitForLoadState('networkidle');
        
    }

    async checkInvalidOtpError() {
        await expect(this.errorMessage).toBeVisible();
        await expect(this.errorMessage).toContainText(t('otp.invalidOtp', this.locale));
    }

}