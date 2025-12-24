import { Locator, Page, expect,test } from "@playwright/test";
import { t } from "../../../utils/translation";

export class paymentsPage {
    readonly page: Page;
    private locale: string;
    private paymentsPageTitle: Locator;
    private sendMoneyButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.locale = test.info().project.use.locale || 'en';
        this.paymentsPageTitle = page.getByTestId('payments-heading-title');
        this.sendMoneyButton = page.getByTestId('payments-button-send-money');
    }

    async verifyPaymentsPageIsDisplayed() {
        await this.page.waitForLoadState('networkidle')
        await expect(this.paymentsPageTitle).toContainText(t('payments.title'),{ timeout: 15000 });
    }

    async clickOnSendMoneyButton() {
        await this.sendMoneyButton.click();
        await this.page.waitForLoadState('networkidle');
    }

}