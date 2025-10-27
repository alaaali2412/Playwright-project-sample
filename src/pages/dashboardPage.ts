import { Locator, Page, expect } from "@playwright/test";

export class DashboardPage {
    readonly page: Page;
    readonly dashboardTextTitle: Locator;

    constructor(page: Page) {
        this.page = page;
        this.dashboardTextTitle = page.getByRole('main');
    }

    async verifyDashboardPageIsDisplayed() {
        await expect(this.dashboardTextTitle).toContainText('Here is what\'s latest with your business.');
    }
}