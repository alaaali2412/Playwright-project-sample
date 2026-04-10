import { Locator, Page } from "@playwright/test";
import { translate, LANGUAGE } from "../../utils/translation";
import { ui, wait, assert } from '../../utils/reusables';

export class SidebarPage {
    readonly page: Page;
    readonly avatarMenu: Locator;
    readonly languageOption: Locator;
    readonly englishLanguageOption: Locator;
    readonly arabicLanguageOption: Locator;
    readonly sidebar: Locator;
    readonly dashboardLink: Locator;
    readonly transactionsLink: Locator;
    readonly paymentsLink: Locator;
    readonly beneficiariesLink: Locator;
    readonly settingsLink: Locator;
    readonly logoutButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.avatarMenu = page.getByTestId('nav-button-user-avatar');
        this.languageOption = page.locator('li button[data-testid="fdx-button"]');
        this.englishLanguageOption = page.getByTestId('nav-button-language-en');
        this.arabicLanguageOption = page.getByTestId('nav-button-language-ar');
        this.sidebar = page.locator('aside div');
        this.dashboardLink = this.sidebar.locator('a[href="/"]');
        this.transactionsLink = this.sidebar.locator('a[href="/transactions"]');
        this.paymentsLink = this.sidebar.locator('a[href="/payments"]');
        this.beneficiariesLink = this.sidebar.locator('a[href="/beneficiaries"]');
        this.settingsLink = this.sidebar.locator('a[href="/settings"]');
        this.logoutButton = page.getByTestId('nav-button-logout');
    }

    async switchPageLanguage() {
        await this.waitForOtpToBeRemoved(this.page);
        const currentLang = await this.page.evaluate(() => document.documentElement.lang);
        if ((LANGUAGE === currentLang))
            return;
        await ui.click(this.page, this.avatarMenu);
        await ui.hoverOnElement(this.page, this.languageOption);
        if (LANGUAGE === "en")
            await ui.click(this.page, this.englishLanguageOption);
        else
            await ui.click(this.page, this.arabicLanguageOption);
    }

    async navigateToDashboard() {
        await ui.click(this.page, this.dashboardLink);
    }

    async navigateToTransactions() {
        await ui.click(this.page, this.transactionsLink);
    }

    async navigateToPayments() {
        await ui.click(this.page, this.paymentsLink);
    }

    async navigateToBeneficiaries() {
        await ui.click(this.page, this.beneficiariesLink);
    }

    async navigateToSettings() {
        await ui.click(this.page, this.settingsLink);
    }

    async waitForOtpToBeRemoved(page: Page, timeout = 15000) {
        await page.waitForFunction(() => !window.location.href.includes('otp'), { timeout });
        await page.waitForLoadState('domcontentloaded');
    }

    async clickOnLogoutButton() {
        await this.avatarMenu.click();
        await this.logoutButton.click();
    }
}
