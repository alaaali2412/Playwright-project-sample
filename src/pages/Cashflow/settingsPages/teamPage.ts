import { Locator, Page, test, expect } from "@playwright/test";
import { ui, wait, assert } from '../../../utils/reusables';

export class TeamPage {
    readonly page: Page;
    readonly unlockUserButton: Locator;
    readonly confirmUnlockButton: Locator;
    readonly rolesBadge: Locator;
    readonly addNewMemberButton: Locator;
    readonly memberSkeletonLoader: Locator;

    constructor(page: Page) {
        this.page = page;
        this.unlockUserButton = page.getByTestId('team-button-unlock');
        this.confirmUnlockButton = page.locator('(//button[@data-testid="fdx-button"])[2]');
        this.rolesBadge = page.getByTestId('team-cell-roles');
        this.addNewMemberButton = page.getByTestId('team-button-add');
        this.memberSkeletonLoader = page.getByTestId('team-loading-skeleton');
    }

    async unlockUser(email) {
        // Locate the row with the specific email
        const row = this.page.locator('tr').filter({
            has: this.page.locator(`td div div p:has-text("${email}")`)
        });
        // Click on Actions button for the specific user
        const teamButton = row.locator('td div div button[data-testid="team-button-actions-toggle"]');
        await ui.click(this.page,teamButton);
        await ui.click(this.page,this.unlockUserButton);
        await ui.click(this.page,this.confirmUnlockButton);
        await wait.waitForNetworkIdle(this.page);
    }

    async verifyOwnerHasOwnerAndAdminBadge(){
        await wait.waitForHiddenElement(this.memberSkeletonLoader);
        await assert.assertTextInElement(this.rolesBadge, 'Owner');
        await assert.assertTextInElement(this.rolesBadge, 'Admin');
    }

    async clickOnAddNewMemberButton(){
        await wait.waitForHiddenElement(this.memberSkeletonLoader);
        await ui.click(this.page,this.addNewMemberButton);
    }


}