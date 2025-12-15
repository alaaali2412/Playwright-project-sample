import { Locator, Page, expect,test } from "@playwright/test";
import { t } from "../../translation";

export class DashboardPage {
    readonly page: Page;
    readonly dashboardTextTitle: Locator;
    readonly settingsButton: Locator;
    private locale: string;
    

    constructor(page: Page) {
        this.page = page;
        this.dashboardTextTitle = page.getByTestId('dashboard-heading-greeting');
        this.settingsButton = page.getByTestId('nav-link-settings');
        this.locale = test.info().project.use.locale || 'en';
    }

    async verifyDashboardPageIsDisplayed() {
        await this.page.waitForLoadState('networkidle')
        await expect(this.dashboardTextTitle).toContainText(t('dashboard.welcomeMessage', this.locale),{ timeout: 15000 });
    }

    async navigateToSettingsPage(){
        await this.settingsButton.click();
        await this.page.waitForLoadState('networkidle');
    }
}