import { Locator, Page, expect,test } from "@playwright/test";
import { translate } from '../../../utils/translation';
import { ui, wait, assert } from '../../../utils/reusables';


export class ForgotPasswordPage {
    readonly page: Page;
    readonly pageTitle: Locator;
    readonly emailInput: Locator;
    readonly submitButton: Locator;
    readonly successMessage: Locator;
    constructor(page: Page) {
        this.page = page;
        this.pageTitle = page.locator('h1');
        this.emailInput = page.locator('[name="email"]')
        this.submitButton = page.locator('button[data-testid="fdx-button"]');
        this.successMessage = page.locator('p.text-body b');
    }

    async verifyForgotPasswordPageIsDisplayed() {
        await assert.assertVisibleElement(this.pageTitle);
        await assert.assertTextInElement(this.pageTitle, translate('login.forgotPasswordTitle'));
    }

    async setEmail(email: string) {
        await ui.fillText(this.page,this.emailInput, email);
    }

    async clickOnSubmitButton() {
        await ui.click(this.page,this.submitButton);
    }

    async verifySuccessMessageIsDisplayed(email: string) {
        await assert.assertTextInElement(this.successMessage, email);
    }
    
}