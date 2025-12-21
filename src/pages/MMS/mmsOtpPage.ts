import { Locator, Page } from '@playwright/test';

export class MMSOtpPage {

    readonly page: Page;
    readonly otpTitle: Locator;
    readonly otpInputBoxes: Locator;

    constructor(page: Page) {
        this.page = page;
        this.otpTitle = page.locator('h2').first();
        this.otpInputBoxes = page.getByRole('textbox').first();
    }

    async verifyMMSOtpPageIsDisplayed() {
        await this.page.waitForURL(/.*\/otp\/.*/);
        await this.otpTitle.waitFor({ state: 'visible' });
    }

    async enterOtpCode(otpCode: string) {
        await this.otpInputBoxes.pressSequentially(otpCode);
    }

}