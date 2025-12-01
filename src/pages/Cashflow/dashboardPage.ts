import { Locator, Page, expect,test } from "@playwright/test";
import { time } from "console";
import { t } from "../../translation";

export class DashboardPage {
    readonly page: Page;
    private locale: string;
    readonly dashboardTextTitle: Locator;
    readonly settingsButton: Locator;
    
    constructor(page: Page) {
        this.page = page;
        this.locale = test.info().project.use.locale || 'en';
        this.dashboardTextTitle = page.getByTestId('dashboard-header-greeting');
        this.settingsButton = page.locator('a[href="/settings"]');
    }

    async verifyDashboardPageIsDisplayed() {
        await expect(this.dashboardTextTitle).toContainText(t('dashboard.welcomeMessage', this.locale),{ timeout: 15000 });
    }

    async navigateToSettingsPage(){
        await this.settingsButton.click();
        await this.page.waitForLoadState('networkidle');
    }
    
}