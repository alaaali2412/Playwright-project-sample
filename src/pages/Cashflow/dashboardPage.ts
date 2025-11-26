import { Locator, Page, expect } from "@playwright/test";
import { time } from "console";

export class DashboardPage {
    readonly page: Page;
    readonly dashboardTextTitle: Locator;
    readonly settingsButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.dashboardTextTitle = page.locator('h2[data-testid="dashboard-heading-greeting"]');
        this.settingsButton = page.locator('a[data-testid="nav-link-settings"]');
    }

    async verifyDashboardPageIsDisplayed() {
        await expect(this.dashboardTextTitle).toContainText(/Good|مساء/,{ timeout: 15000 });
    }

    async navigateToSettingsPage(){
        await this.settingsButton.click();
        await this.page.waitForLoadState('networkidle');
    }
}