import { Page, Locator, expect } from '@playwright/test';
import { ui, wait, assert } from '../../../../utils/reusables';

export class ActivationMemberPage {
    readonly page: Page;
    readonly invitedEmailInHeader: Locator;

    constructor(page: Page) {
        this.page = page;
        this.invitedEmailInHeader = page.getByTestId('formBoxBody').locator('p').first();
    }

    async verifyActivationMemberPageIsDisplayed() {
        await assert.assertUrlIncluded(this.page, /\/invitations\//);
        await wait.waitForNetworkIdle(this.page);
    }

    async verifyInvitedEmailIsDisplayedInHeader(email: string) {
        await assert.assertTextInElement(this.invitedEmailInHeader, email);
    }
}