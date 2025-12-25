import { Locator, Page } from '@playwright/test';
import { ui, wait, assert } from '../../utils/reusables';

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
        await wait.waitForURL(this.page, /.*\/otp\/.*/);
        await wait.waitForVisible(this.otpTitle);
    }

    async enterOtpCode(otpCode: string) {
        await ui.pressSequentially(this.page,this.otpInputBoxes, otpCode);
    }

}