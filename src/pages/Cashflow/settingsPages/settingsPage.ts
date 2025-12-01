import { Locator, Page, expect } from "@playwright/test";

export class SettingsPage {
    readonly page: Page;
    readonly unlockUserButton: Locator;
    readonly confirmUnlockButton: Locator;
    readonly approvalRulesButton: Locator;


    constructor(page: Page) {
        this.page = page;
        this.unlockUserButton = page.getByTestId('team-button-unlock');
        this.confirmUnlockButton = page.locator('(//button[@data-testid="fdx-button"])[2]');
        this.approvalRulesButton = page.getByTestId('settings-link-approval-rules');

    }

    async verifySettingsPageIsDisplayed() {
        await expect(this.page).toHaveURL(/.*settings/);
    }

    async navigateToApprovalRulesPage() {
        await this.approvalRulesButton.click();
        await this.page.waitForTimeout(2000)
    }




}