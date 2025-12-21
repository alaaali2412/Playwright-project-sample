import { Locator, Page } from "playwright";
import { expect } from "playwright/test";

export class AuthorizationSsoPage {
    readonly page: Page;
    readonly authorizationTitle: Locator;
    readonly authorizeButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.authorizationTitle = page.getByRole('heading', { name: 'Authorization Request' });
        this.authorizeButton = page.getByRole('button', { name: 'Authorize' });
    }

    async verifyAuthorizationPageIsDisplayed() {
        await expect(this.authorizationTitle).toBeVisible();
    }

    async clickOnAuthorizeButton() {
        await this.authorizeButton.click();
    }

    async waitForAuthorizationToBeCompleted() {
        await this.page.waitForURL(url => url.searchParams.has('token'));
        await this.page.waitForLoadState('domcontentloaded');
    }

}