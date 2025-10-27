import { Locator, Page, expect } from '@playwright/test';


export class OtpPage {
    readonly page: Page;
    readonly otpTextTitle: Locator;
    readonly firstOtpInput: Locator

    constructor(page: Page) {
        this.page = page;
        this.otpTextTitle = page.getByRole('heading');
        this.firstOtpInput = page.getByRole('textbox', { name: 'Enter PIN' }).first();
    }

    async verifyOtpPageIsDisplayed() {
        await this.page.waitForURL('**/verify-otp');
        await  this.otpTextTitle.waitFor({ state: 'visible'});
        await expect(this.otpTextTitle).toContainText('Enter Code');
    }

    async setOtp(otp: string) {
        await this.firstOtpInput.fill(otp);
        await this.page.waitForLoadState('networkidle');
    }
}