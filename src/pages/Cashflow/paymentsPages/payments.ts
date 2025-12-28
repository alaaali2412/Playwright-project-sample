import { Locator, Page, expect,test } from "@playwright/test";
import { t } from "../../../utils/translation";
import { ui, wait, assert } from '../../../utils/reusables';

export class PaymentsPage {
    readonly page: Page;
    readonly paymentsPageTitle: Locator;
    readonly sendMoneyButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.paymentsPageTitle = page.getByTestId('payments-heading-title');
        this.sendMoneyButton = page.getByTestId('payments-button-send-money');
    }

    async verifyPaymentsPageIsDisplayed() {
        await wait.waitForNetworkIdle(this.page);
        await assert.assertTextInElement(this.paymentsPageTitle, t('payments.title'));
    }

    async clickOnSendMoneyButton() {
        await ui.click(this.page, this.sendMoneyButton);
        await wait.waitForNetworkIdle(this.page);
    }

}