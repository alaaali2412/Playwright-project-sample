import { Page, Locator, expect } from '@playwright/test';
import { ui, wait, assert } from '../../../../utils/reusables';
import { BasePage } from '../../../../utils/Web/BasePage';

export class ActivationMemberPage extends BasePage{
    readonly invitedEmailInHeader: Locator;
    readonly nameInput: Locator;
    readonly passwordInput: Locator;
    readonly mobileNumberInput: Locator;
    readonly createAccountButton: Locator;

    constructor(page: Page) {
        super(page);
        this.invitedEmailInHeader = page.getByTestId('formBoxBody').locator('p').first();
        this.nameInput = page.locator('input[name="name"]');
        this.passwordInput = page.locator('input[name="password"]')
        this.mobileNumberInput = page.locator('input[name="phone_number"]');
        this.createAccountButton
    }

    async setName(name: string){
        await this.nameInput.fill(name);
    }

    async setPassword(password: string){
        await this.passwordInput.fill(password);
    }

    async setMobileNumber(mobileNumber: string){
        await this.mobileNumberInput.fill(mobileNumber);
    }

    async clickOnCreateAccountButton(){
        await this.createAccountButton.waitFor({ state: 'attached' });
        await this.page.waitForSelector('[aria-disabled="false"]');
        await this.createAccountButton.click();
        await this.page.pause();
    }

    async verifyActivationMemberPageIsDisplayed() {
        await assert.assertUrlIncluded(this.page, /\/invitations\//);
        await wait.waitForNetworkIdle(this.page);
    }

    async verifyInvitedEmailIsDisplayedInHeader(email: string) {
        await assert.assertTextInElement(this.invitedEmailInHeader, email);
    }
}