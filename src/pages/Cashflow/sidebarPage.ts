import { Locator, Page } from "@playwright/test";
import { t , LANGUAGE } from "../../utils/translation";

export class SidebarPage {
    readonly page: Page;
    readonly avatarMenu: Locator;
    readonly languageOption: Locator;
    readonly englishLanguageOption: Locator;
    readonly arabicLanguageOption: Locator;
    readonly dashboardLink: Locator;
    readonly transactionsLink: Locator;
    readonly paymentsLink: Locator;
    readonly beneficiariesLink: Locator;
    readonly settingsLink: Locator;

    constructor(page: Page) {
        this.page = page;
        this.avatarMenu = page.getByTestId('nav-button-user-avatar');
        this.languageOption = page.locator('li button[data-testid="fdx-button"]');
        this.englishLanguageOption = page.getByTestId('nav-button-language-en');
        this.arabicLanguageOption = page.getByTestId('nav-button-language-ar');
        this.dashboardLink = page.locator(`[data-v-c2119697] a text=${t('dashboard.title')}`);
        this.transactionsLink = page.locator(`[data-v-c2119697] a text=${t('transactions.title')}`);
        this.paymentsLink = page.locator('[data-v-c2119697] a[href="/payments"], [data-testid="nav-link-payments"]');
        this.beneficiariesLink = page.locator('[data-v-c2119697] a[href="/beneficiaries"], [data-testid="nav-link-beneficiaries"]');
        this.settingsLink = page.locator('[data-v-c2119697] a[href="/settings"], [data-testid="nav-link-settings"], a[href="/settings"]');
    }

    async switchPageLanguage() {
        await this.waitForOtpToBeRemoved(this.page);
        const currentLang = await this.page.evaluate(() => document.documentElement.lang);
        if ((LANGUAGE === "en" && currentLang === "en") || (LANGUAGE === "ar" && currentLang === "ar"))
            return;
        await this.avatarMenu.click();
        await this.languageOption.hover();
        if (LANGUAGE === "en")
            await this.englishLanguageOption.click();
        else
            await this.arabicLanguageOption.click();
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

    async waitForOtpToBeRemoved(page: Page, timeout = 15000) {
    await page.waitForFunction(() => !window.location.href.includes('otp'), { timeout });
    await page.waitForLoadState('networkidle');
    }
    
}
