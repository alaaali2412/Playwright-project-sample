import { Page, Locator, expect } from '@playwright/test';

export class ActivationMemberPage {
    readonly page: Page;
    readonly invitedEmailInHeader: Locator;

    constructor(page: Page) {
        this.page = page;
        this.invitedEmailInHeader = page.getByTestId('formBoxBody').locator('p').first();
    }

    async verifyActivationMemberPageIsDisplayed() {
        await expect(this.page).toHaveURL(/\/invitations\//);
        await this.page.waitForLoadState('networkidle');
    }

    async verifyInvitedEmailIsDisplayedInHeader(email :string) {
        await expect(this.invitedEmailInHeader).toContainText(email)
    }


}