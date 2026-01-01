import { Locator, Page, test, expect } from "@playwright/test";
import { ui, wait, assert } from '../../../../../utils/reusables';
import { t } from "../../../../../utils/translation";

export class MembersListingPage {
    readonly page: Page;
    readonly filterButton: Locator;
    readonly memberSkeletonLoader: Locator;
    readonly addNewMemberButton: Locator;
    readonly unlockMemberButton: Locator;
    readonly confirmUnlockButton: Locator;
    readonly memberRowRolesBadge: Locator;

    constructor(page: Page) {
        this.page = page;
        this.filterButton= page.locator('div.flex.px-4.py-2.cursor-pointer.items-center.justify-between.rounded-lg.border.border-gray-500');
        //this.filterButton = page.getByText(t('settings.members.filterButtonText'), { exact: true })
        this.memberSkeletonLoader = page.getByTestId('team-loading-skeleton');
        this.addNewMemberButton = page.getByTestId('team-button-add');
        this.unlockMemberButton = page.getByTestId('team-button-unlock');
        this.confirmUnlockButton = page.locator('(//button[@data-testid="fdx-button"])[2]');
        this.memberRowRolesBadge = page.getByTestId('team-cell-roles');
    }
    //UI Actions

    async clickOnAddNewMemberButton() {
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

    async clickOnFilterButton() {
        await this.page.pause();
        await ui.click(this.page, this.filterButton);
    }

    async selectMemberFilterOptionByText(text: string) {
        const listLocator = this.page.locator('ul.flex.flex-col.gap-y-2');
        await wait.waitForVisibleElement(listLocator);
        const listItemLocator = listLocator.locator('li');

        const count = await listItemLocator.count();
        for (let i = 0; i < count; i++) {
            const listItem =  listItemLocator.nth(i);
            const listItemText = await listItem.textContent();

            if (listItemText?.trim() === text) {
                const checkbox = listItem.locator("//*[name()='svg']");
                await checkbox.click();
                break;
            }
        }
        await this.page.pause();
    }

    //Assertions

    async verifyOwnerHasOwnerAndAdminBadge() {
        await wait.waitForHiddenElement(this.memberSkeletonLoader);
        await assert.assertTextInElement(this.memberRowRolesBadge, 'Owner');
        await assert.assertTextInElement(this.memberRowRolesBadge, 'Admin');
    }

    async waitInvisibilityOfMemberSkeletonLoading() {
        await wait.waitForHiddenElement(this.memberSkeletonLoader);
    }

}