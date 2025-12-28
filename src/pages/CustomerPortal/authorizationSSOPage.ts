import { Locator, Page } from "playwright";
import { expect } from "playwright/test";
import { ui, wait, assert } from '../../utils/reusables';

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
        await assert.assertVisibleElement(this.authorizationTitle);
    }

    async clickOnAuthorizeButton() {
        await ui.click(this.page,this.authorizeButton);
    }

    async waitForAuthorizationToBeCompleted() {
        await this.page.waitForURL(url => url.searchParams.has('token'));
        await this.page.waitForLoadState('domcontentloaded');
    }

}