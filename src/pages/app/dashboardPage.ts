import { Locator, Page } from "@playwright/test";
import { assert } from '../../utils/reusables';

export class DashboardPage {
    readonly page: Page;
    dashboardTextTitle: Locator;
    
    constructor(page: Page) {
        this.page = page;
        this.dashboardTextTitle = page.locator('[data-testid="dashboard-header-greeting"], [data-testid="dashboard-heading-greeting"]');
    }

    async verifyDashboardPageIsDisplayed() {
        await assert.assertVisibleElement(this.dashboardTextTitle);
    }

}