import { Locator, Page, expect,test } from "@playwright/test";
import { t } from "../../../utils/translation";
import { ui, wait, assert } from '../../../utils/reusables';
import { BaseAPI } from "../../../utils/API/BaseApi";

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
    readonly closePaymentdetailsDrawerButton: Locator;
    readonly initiatedPaymentsRows: Locator;
    readonly actionRequiredCountLocator: Locator;
    readonly pendingApprovalCountLocator: Locator;
    readonly scheduledCountLocator: Locator;
    readonly processingCountLocator: Locator;

    constructor(page: Page) {
        this.page = page;
        this.paymentsPageTitle = page.getByTestId('payments-heading-title');
        this.sendMoneyButton = page.getByTestId('payments-button-send-money');
        this.actionRequiredTab = page.locator('a[href="#action-required"]');
        this.pendingApprovalTab = page.locator('a[href="#pending-approval"]');
        this.scheduledTab = page.locator('a[href="#scheduled"]');
        this.processingTab = page.locator('a[href="#processing"]');
        this.historyTab = page.locator('a[href="#history"]');
        this.closePaymentdetailsDrawerButton = page.locator("[data-testid='payments-drawer-details'] [data-testid='close-button-container']");
        this.initiatedPaymentsRows = page.locator("tr").filter({ hasText: t("payments.initiatedStatus") });
        this.actionRequiredCountLocator = page.getByTestId('payments-badge-count-action-required');
        this.pendingApprovalCountLocator = page.getByTestId('payments-badge-count-pending-approval');
        this.scheduledCountLocator = page.getByTestId('payments-badge-count-scheduled');
        this.processingCountLocator = page.getByTestId('payments-badge-count-processing');

    }

    async verifyPaymentsPageIsDisplayed() {
        await wait.waitForNetworkIdle(this.page);
        await assert.assertTextInElement(this.paymentsPageTitle, t('payments.title'));
    }

    private tabMap(): Record<Tab, { locator: Locator; hash: string | null; countLocator?: Locator }> {
        return {
            'Send Money': { locator: this.sendMoneyButton, hash: null },
            'Action Required': { locator: this.actionRequiredTab, hash: '#action-required', countLocator: this.actionRequiredCountLocator },
            'Pending Approval': { locator: this.pendingApprovalTab, hash: '#pending-approval', countLocator: this.pendingApprovalCountLocator },
            'Scheduled': { locator: this.scheduledTab, hash: '#scheduled', countLocator: this.scheduledCountLocator },
            'Processing': { locator: this.processingTab, hash: '#processing', countLocator: this.processingCountLocator },
            'History': { locator: this.historyTab, hash: '#history' }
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

    async getPaymentId(paymentLocator: Locator) {
        await wait.waitForTimeout(this.page, 2);
        await ui.refreshPage(this.page);
        await ui.click(this.page, paymentLocator);
        const url = await this.page.url();
        const id = ui.extractPaymentIdFromUrl(url);
        await ui.click(this.page, this.closePaymentdetailsDrawerButton);
        return id;
    }

    async getPaymentReference(paymentLocator: Locator): Promise<string> {
        await wait.waitForTimeout(this.page, 2);
        await ui.refreshPage(this.page);

        const body = await BaseAPI.clickAndGetResponseJson(this.page, paymentLocator);
        const reference = body?.data?.reference;

        await ui.click(this.page, this.closePaymentdetailsDrawerButton);

        if (!reference) {
            throw new Error("Reference not found in response");
        }

        return reference;
    }

    async getPaymentsCount(tab: Tab): Promise<number> {
        await ui.refreshPage(this.page);
        const { countLocator } = this.tabMap()[tab];
        if (!countLocator) throw new Error(`No count locator for tab: ${tab}`);
        const text = await ui.getTextFromElement(countLocator);
        return Number(text);
    }

}