import { Page, Locator, expect } from '@playwright/test';
import { ui, wait, assert } from '../../../utils/reusables';


export class NonWhitelistedBusinessPage {
    readonly page: Page;
    readonly thankYouImage: Locator;

    constructor(page: Page) {
        this.page = page;
        this.thankYouImage = page.getByRole('img', { name: 'Thank You' })
    }

    async verifyNonWhitelistedPageIsDisplayed() {
        await wait.waitForURLToBeLoaded(this.page, /.*thank-you-for-your-interest/);
        await assert.assertVisibleElement(this.thankYouImage);
    }

}