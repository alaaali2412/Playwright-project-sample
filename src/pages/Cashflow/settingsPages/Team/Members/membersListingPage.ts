import { Locator, Page, test, expect } from "@playwright/test";
import { ui, wait, assert } from '../../../../../utils/reusables';

export class MembersListingPage {
    readonly page: Page;
    readonly memberSkeletonLoader: Locator;
    readonly addNewMemberButton: Locator;
    readonly unlockMemberButton: Locator;
    readonly confirmUnlockButton: Locator;
    readonly memberRowRolesBadge: Locator;

    constructor(page: Page) {
        this.page = page;
        this.memberSkeletonLoader = page.getByTestId('team-loading-skeleton');
        this.addNewMemberButton = page.getByTestId('team-button-add');
        this.unlockMemberButton = page.getByTestId('team-button-unlock');
        this.confirmUnlockButton = page.locator('(//button[@data-testid="fdx-button"])[2]');
        this.memberRowRolesBadge = page.getByTestId('team-cell-roles');
    }
    //UI Actions

    async clickOnAddNewMemberButton() {
        await wait.waitForHiddenElement(this.memberSkeletonLoader);
        await ui.click(this.page, this.addNewMemberButton);
    }

    async unlockUser(email) {
        // Locate the row with the specific email
        const row = this.page.locator('tr').filter({
            has: this.page.locator(`td div div p:has-text("${email}")`)
        });
        // Click on Actions button for the specific user
        const teamButton = row.locator('td div div button[data-testid="team-button-actions-toggle"]');
        await ui.click(this.page, teamButton);
        await ui.click(this.page, this.unlockMemberButton);
        await ui.click(this.page, this.confirmUnlockButton);
        await wait.waitForNetworkIdle(this.page);
    }

    //Assertions

    async verifyOwnerHasOwnerAndAdminBadge() {
        await wait.waitForHiddenElement(this.memberSkeletonLoader);
        await assert.assertTextInElement(this.memberRowRolesBadge, 'Owner');
        await assert.assertTextInElement(this.memberRowRolesBadge, 'Admin');
    }

    async waitInvisibilityOfMemberSkeletonLoader() {
        await wait.waitForHiddenElement(this.memberSkeletonLoader);
    }

}