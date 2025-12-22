import { Locator, Page, expect } from "@playwright/test";

export class SettingsPage {
    readonly page: Page;
   
    readonly confirmUnlockButton: Locator;
    readonly approvalRulesButton: Locator;
    readonly rolesButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.approvalRulesButton = page.getByTestId('settings-link-approval-rules');  
        this.confirmUnlockButton = page.locator('(//button[@data-testid="fdx-button"])[2]');
        this.approvalRulesButton = page.getByTestId('settings-link-approval-rules');
        this.rolesButton = page.locator('a').filter({ hasText: 'Roles' })
    }

    async verifySettingsPageIsDisplayed() {
        await expect(this.page).toHaveURL(/.*settings/);
    }

    async navigateToApprovalRulesPage() {
        await this.approvalRulesButton.click();
        await this.page.waitForTimeout(2000)
    }

    async navigateToRolesPage() {
        await this.rolesButton.click();
    }

}