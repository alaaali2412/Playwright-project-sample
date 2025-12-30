import { Locator, Page, expect,test } from "@playwright/test";
import { t } from "../../../utils/translation";
import { ui, wait, assert } from '../../../utils/reusables';

type Tab = | 'Send Money' | 'Action Required' | 'Pending Approval' | 'Scheduled' | 'Processing' | 'History';

export class PaymentsPage {
    readonly page: Page;
    readonly paymentsPageTitle: Locator;
    readonly sendMoneyButton: Locator;
    readonly actionRequiredTab: Locator;
    readonly pendingApprovalTab: Locator;
    readonly scheduledTab: Locator;
    readonly processingTab: Locator;
    readonly historyTab: Locator;

    constructor(page: Page) {
        this.page = page;
        this.paymentsPageTitle = page.getByTestId('payments-heading-title');
        this.sendMoneyButton = page.getByTestId('payments-button-send-money');
        this.actionRequiredTab = page.locator('a[href="#action-required"]');
        this.pendingApprovalTab = page.locator('a[href="#pending-approval"]');
        this.scheduledTab = page.locator('a[href="#scheduled"]');
        this.processingTab = page.locator('a[href="#processing"]');
        this.historyTab = page.locator('a[href="#history"]');
    }

    async verifyPaymentsPageIsDisplayed() {
        await wait.waitForNetworkIdle(this.page);
        await assert.assertTextInElement(this.paymentsPageTitle, t('payments.title'));
    }

    private tabMap(): Record<Tab, { locator: Locator; hash: string | null }> {
        return {
            'Send Money': { locator: this.sendMoneyButton, hash: null },
            'Action Required': { locator: this.actionRequiredTab, hash: '#action-required' },
            'Pending Approval': { locator: this.pendingApprovalTab, hash: '#pending-approval' },
            'Scheduled': { locator: this.scheduledTab, hash: '#scheduled' },
            'Processing': { locator: this.processingTab, hash: '#processing' },
            'History': { locator: this.historyTab, hash: '#history' },
        };
    }

    async goToPaymentTab(page: Tab) {
        const { locator } = this.tabMap()[page];
        await ui.click(this.page, locator);
        await wait.waitForNetworkIdle(this.page);
    }

    async verifyPaymentTabIsDisplayed(page: Tab) {
        const { hash } = this.tabMap()[page];
        await assert.assertUrlIncluded(this.page, new RegExp(`.*${hash}`));
    }

}