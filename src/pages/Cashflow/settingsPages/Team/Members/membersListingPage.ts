import { Locator, Page, test, expect } from "@playwright/test";
import { ui, wait, assert } from '../../../../../utils/reusables';
import { translate } from "../../../../../utils/translation";

export class MembersListingPage {
    readonly page: Page;
    //filter 
    readonly filterButton: Locator;
    readonly filterDropdownItemsList: Locator;
    readonly filterDropdownItem: Locator
    //member table
    readonly memberTableSkeletonLoader: Locator;
    readonly addNewMemberButton: Locator;
    readonly memberRowRoleBadge: Locator;
    readonly memberRowStatusBadge: Locator;
    readonly membersTable: Locator;
    readonly membersTableRow: Locator;
    readonly emailRowValue: Locator;
    readonly nameRowValue: Locator;
    //actions dots menu opions
    readonly actionsMenuDottedButton: Locator
    readonly unlockMemberButton: Locator;
    readonly confirmUnlockButton: Locator;
    readonly viewProfileButton: Locator;

    constructor(page: Page) {
        this.page = page;
        //filter 
        this.filterButton = page.getByTestId('team-filters').locator('.v-popper');
        this.filterDropdownItemsList = page.locator('div.v-popper__inner');
        this.filterDropdownItem = this.filterDropdownItemsList.locator('li');
        //member table
        this.memberTableSkeletonLoader = page.getByTestId('team-loading-skeleton');
        this.addNewMemberButton = page.getByTestId('team-button-add');
        this.memberRowRoleBadge = page.getByTestId('team-cell-roles');
        this.memberRowStatusBadge = page.locator('[data-testid^="team-badge-status-"]');
        this.membersTable = page.getByTestId('team-table').locator('tbody');
        this.membersTableRow = this.membersTable.locator('tr');
        this.emailRowValue = page.getByTestId('team-cell-email');
        this.nameRowValue = page.getByTestId('team-cell-name');
        //actions dots menu opions
        this.actionsMenuDottedButton = page.getByTestId('team-button-actions-toggle');
        this.unlockMemberButton = page.getByTestId('team-button-unlock');
        this.confirmUnlockButton = page.locator('(//button[@data-testid="fdx-button"])[2]');
        this.viewProfileButton = page.getByTestId('team-button-view-profile');
    }
    //UI Actions
    async clickOnAddNewMemberButton() {
        await ui.click(this.page, this.addNewMemberButton);
    }

    async unlockUser(email: string) {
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
        await ui.click(this.page, this.filterButton);
        await wait.waitForVisibleElement(this.filterDropdownItemsList);
    }

    async selectMemberFilterStatusByText(statusText: string) {
        await wait.waitForTimeout(this.page, 2);
        const localizedFilterOption = `settings.members.filterDropdownStatusList.${statusText}Status`;
        const itemsCount = await this.filterDropdownItem.count();
        for (let i = 1; i < itemsCount; i++) {
            const listItem = this.filterDropdownItem.nth(i);
            const itemText = (await listItem.locator('span').textContent())?.trim();
            if (!itemText) continue; //skip if child is not found
            if (itemText === translate(localizedFilterOption)) {
                const checkbox = listItem.locator('svg');
                await checkbox.waitFor({ state: 'visible' });
                await checkbox.click();
                break;
            }
        }
    }

    async clickFirstMemberRowWithStatus(statusText: string) {
        const rowCount = await this.membersTableRow.count();
        const localizedStatus = `settings.members.memberStatusBadge.${statusText}Status`;
        for (let i = 0; i < rowCount; i++) {
            const badgeText = (await this.memberRowStatusBadge.nth(i).innerText()).trim();
            if (badgeText.includes(translate(localizedStatus))) {
                await this.actionsMenuDottedButton.nth(i).click();
                await this.waitInvisibilityOfMemberSkeletonLoading();
                return;
            }
        }
    }

    async clickOnFirstMemberRow() {
        await ui.click(this.page, this.membersTableRow.first());
    }

    async getFirstMemberRowEmailValue() {
        return await ui.getTextFromElement(this.emailRowValue.first());
    }

    async getFirstMemberRowNameValue() {
        return await ui.getTextFromElement(this.nameRowValue.first());
    }

    async getFirstMemberRowStatusBadgeValue() {
        return await ui.getTextFromElement(this.memberRowStatusBadge.first());
    }

    async getFirstMemberRowRoleBadgeValue() {
        return await ui.getTextFromElement(this.memberRowRoleBadge.first());
    }
    //Assertions

    async verifyOwnerHasOwnerAndAdminBadge() {
        await wait.waitForHiddenElement(this.memberTableSkeletonLoader);
        await assert.assertTextInElement(this.memberRowRoleBadge, 'Owner');
        await assert.assertTextInElement(this.memberRowRoleBadge, 'Admin');
    }

    async waitInvisibilityOfMemberSkeletonLoading() {
        await wait.waitForHiddenElement(this.memberTableSkeletonLoader);
    }

    async verifyMemberProfileButtonIsDisplayed() {
        await assert.assertVisibleElement(this.viewProfileButton);
    }
}