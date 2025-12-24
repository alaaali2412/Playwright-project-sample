import { Locator, Page, test } from "@playwright/test";
import { t } from "../../translation";

export class SidebarPage {
    readonly page: Page;
    private locale: string;
    readonly avatarMenu: Locator;
    readonly languageOption: Locator;
    readonly englishLanguageOption: Locator;
    readonly arabicLanguageOption: Locator;
    readonly dashboardLink: Locator;
    readonly transactionsLink: Locator;
    readonly paymentsLink: Locator;
    readonly beneficiariesLink: Locator;
    readonly settingsLink: Locator;
    readonly logoutButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.locale = test.info().project.use.locale || 'en';
        this.avatarMenu = page.getByTestId('nav-button-user-avatar');
        this.languageOption = page.locator('li button[data-testid="fdx-button"]');
        this.englishLanguageOption = page.getByTestId('nav-button-language-en');
        this.arabicLanguageOption = page.getByTestId('nav-button-language-ar');
        this.dashboardLink = page.locator(`[data-v-c2119697] a text=${t('sidebar.dashboardTitle', this.locale)}`);
        this.transactionsLink = page.locator(`[data-v-c2119697] a text=${t('sidebar.transactionsTitle', this.locale)}`);
        this.paymentsLink = page.locator('[data-v-c2119697] a[href="/payments"], [data-testid="nav-link-payments"]');
        this.beneficiariesLink = page.locator('[data-v-c2119697] a[href="/beneficiaries"], [data-testid="nav-link-beneficiaries"]');
        this.settingsLink = page.locator('[data-v-c2119697] a[href="/settings"], [data-testid="nav-link-settings"], a[href="/settings"]');
        this.logoutButton = page.getByTestId('nav-button-logout');
    }

    async switchPageLanguage() {
        await this.avatarMenu.click();
        await this.languageOption.hover();
        if (this.locale == "en") {
            await this.englishLanguageOption.click();
        } else {
            await this.arabicLanguageOption.click();
        }
    }

    async navigateToDashboard() {
        await this.dashboardLink.click();
    }

    async navigateToTransactions() {
        await this.transactionsLink.click();
    }

    async navigateToPayments() {
        await this.paymentsLink.click();
    }

    async navigateToBeneficiaries() {
        await this.beneficiariesLink.click();
    }

    async navigateToSettings() {
        await this.settingsLink.click();
    }

    async clickOnLogoutButton() {
        await this.avatarMenu.click();
        await this.logoutButton.click();
    }

}
