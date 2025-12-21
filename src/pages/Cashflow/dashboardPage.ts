import { Locator, Page, expect,test } from "@playwright/test";
import { t } from "../../translation";

export class DashboardPage {
    readonly page: Page;
    private locale: string;
    readonly avatarMenu: Locator;
    readonly languageOption: Locator;
    readonly englishLanguageOption: Locator;
    readonly arabicLanguageOption: Locator;
    dashboardTextTitle: Locator;
    readonly settingsButton: Locator;
    
    constructor(page: Page) {
        this.page = page;
        this.locale = test.info().project.use.locale || 'en';
        this.avatarMenu = page.getByTestId('nav-button-user-avatar');
        this.languageOption = page.locator('li button[data-testid="fdx-button"]');
        this.englishLanguageOption = page.getByTestId('nav-button-language-en');
        this.arabicLanguageOption = page.getByTestId('nav-button-language-ar');
        this.dashboardTextTitle = page.locator('[data-testid="dashboard-header-greeting"], [data-testid="dashboard-heading-greeting"]');
        this.settingsButton = page.locator('a[href="/settings"]');
    }

    async switchPageLanguage() {
        await this.avatarMenu.click();
        await this.languageOption.hover();
        if(this.locale == "en"){
            await this.englishLanguageOption.click();
        } else {
            await this.arabicLanguageOption.click();
        }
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