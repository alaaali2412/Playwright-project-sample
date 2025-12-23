import { Locator, Page, expect,test } from "@playwright/test";
import { t } from "../../utils/translation";

export class DashboardPage {
    readonly page: Page;
    private locale: string;
    dashboardTextTitle: Locator;
    
    constructor(page: Page) {
        this.page = page;
        this.locale = test.info().project.use.locale || 'en';
        this.dashboardTextTitle = page.locator('[data-testid="dashboard-header-greeting"], [data-testid="dashboard-heading-greeting"]');
    }

    async verifyDashboardPageIsDisplayed() {
        await this.page.waitForLoadState('networkidle')
        await expect(this.dashboardTextTitle).toContainText(t('dashboard.welcomeMessage', this.locale),{ timeout: 15000 });
    }

}