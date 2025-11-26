import { Locator, Page, expect } from "@playwright/test";

export class DashboardPage {
    readonly page: Page;
    readonly dashboardTextTitle: Locator;
    readonly settingsButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.dashboardTextTitle = page.getByText("Here is what's latest with your business.");
        this.settingsButton = page.locator('a[data-testid="nav-link-settings"]');
    }

    async verifyDashboardPageIsDisplayed() {
        await this.dashboardTextTitle.waitFor({ state: 'visible',timeout: 30000 });
    }

    async navigateToSettingsPage(){
        await this.settingsButton.click();
        await this.page.waitForLoadState('networkidle');

    }
}