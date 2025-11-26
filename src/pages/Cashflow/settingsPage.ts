import { Locator, Page, expect } from "@playwright/test";

export class SettingsPage {
    readonly page: Page;
    readonly settingsTextTitle: Locator;
    readonly unlockUserButton: Locator;
    readonly confirmUnlockButton: Locator;


    constructor(page: Page) {
        this.page = page;
        this.settingsTextTitle = page.locator('h2[data-testid="settings-sidebar-title"]');
        this.unlockUserButton = page.locator('button[data-testid="team-button-unlock"]');
        this.confirmUnlockButton = page.locator('(//button[@data-testid="fdx-button"])[2]');   
    }

    async verifySettingsPageIsDisplayed() {
        await expect(this.page).toHaveURL(/.*settings/);
    }

    async unlockUser(email) {
        const row = this.page.locator('tr').filter({
            has: this.page.locator(`td div div p:has-text("${email}")`)
        });
        const teamButton = row.locator('td div div button[data-testid="team-button-actions-toggle"]');
        await teamButton.click();
        
        await this.unlockUserButton.click();
        await this.confirmUnlockButton.click();

        await this.page.waitForLoadState('networkidle');
    }
}