import { Locator, Page, test, expect } from "@playwright/test";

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
        await teamButton.click();
        // Click on Unlock User button
        await this.unlockUserButton.click();
        await this.confirmUnlockButton.click();
        // Wait for the user to be unlocked
        await this.page.waitForLoadState('networkidle');
    }

    async verifyOwnerHasOwnerAndAdminBadge() {
        await this.waitInvisibilityOfMemberSkeletonLoader();
        await expect(this.rolesBadge).toBeVisible();
        await expect(this.rolesBadge).toContainText('Owner');
        await expect(this.rolesBadge).toContainText('Admin');
    }

    async clickOnAddNewMemberButton() {
        await this.waitInvisibilityOfMemberSkeletonLoader()
        await this.addNewMemberButton.click();
    }

    async waitInvisibilityOfMemberSkeletonLoader() {
        await this.memberSkeletonLoader.waitFor({ state: 'hidden' });
    }

}