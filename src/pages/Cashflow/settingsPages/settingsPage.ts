import { Locator, Page, expect } from "@playwright/test";

export class SettingsPage {
    readonly page: Page;
    readonly approvalRulesButton: Locator;

    constructor(page: Page) {
        this.page = page;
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