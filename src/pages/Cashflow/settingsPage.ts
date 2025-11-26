import { Locator, Page, expect } from "@playwright/test";

export class SettingsPage {
    readonly page: Page;
    readonly settingsTextTitle: Locator;


    constructor(page: Page) {
        this.page = page;
        this.settingsTextTitle = page.getByRole('heading', { name: 'Settings' });
    }

    async verifySettingsPageIsDisplayed() {
        await expect(this.settingsTextTitle).toBeVisible();
    }

    async unlockUser(email) {
        const row = this.page.locator('tr').filter({
            has: this.page.locator(`td div div p:has-text("${email}")`)
        });
        const teamButton = row.locator('td div div button[data-testid="team-button-actions-toggle"]');
        await teamButton.click();

        const unlockButton = this.page.locator('button[data-testid="team-button-unlock"]');
        await unlockButton.click();

        const confirmUnlockButton = this.page.getByRole('button', { name: 'Yes, Unlock' });
        await confirmUnlockButton.click();

        await this.page.waitForLoadState('networkidle');
    }
}