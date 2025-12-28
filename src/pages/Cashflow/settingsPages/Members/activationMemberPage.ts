import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../../../../utils/Web/BasePage';

export class ActivationMemberPage extends BasePage{
    readonly invitedEmailInHeader: Locator;

    constructor(page: Page) {
        super(page);
        this.invitedEmailInHeader = page.getByTestId('formBoxBody').locator('p').first();
    }

    async verifyActivationMemberPageIsDisplayed() {
        await expect(this.page).toHaveURL(/\/invitations\//);
        await this.page.waitForLoadState('networkidle');
    }

    async verifyInvitedEmailIsDisplayedInHeader(email: string) {
        await expect(this.invitedEmailInHeader).toContainText(email)
    }
}