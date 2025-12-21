import { Page, Locator, expect } from '@playwright/test';

export class NonWhitelistedBusinessPage {
    readonly page: Page;
    readonly thankYouImage: Locator;

    constructor(page: Page) {
        this.page = page;
        this.thankYouImage = page.getByRole('img', { name: 'Thank You' })
    }

    async verifyNonWhitelistedPageIsDisplayed() {
        await this.page.waitForURL(/.*thank-you-for-your-interest/);
        await expect(this.thankYouImage).toBeVisible();
    }

}