import { Locator, Page, expect,test } from "@playwright/test";
import { t } from "../../utils/translation";

export class DashboardPage {
    readonly page: Page;
    dashboardTextTitle: Locator;
    
    constructor(page: Page) {
        this.page = page;
        this.dashboardTextTitle = page.locator('[data-testid="dashboard-header-greeting"], [data-testid="dashboard-heading-greeting"]');
    }

    async verifyDashboardPageIsDisplayed() {
        await this.page.waitForLoadState('networkidle')
        await expect(this.dashboardTextTitle).toContainText(t('dashboard.welcomeMessage'),{ timeout: 15000 });
    }

}