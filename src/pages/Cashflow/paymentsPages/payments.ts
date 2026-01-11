import { Locator, Page } from "@playwright/test";
import { translate } from "../../../utils/translation";
import { ui, wait, assert } from '../../../utils/reusables';
import { BaseAPI } from "../../../utils/API/BaseApi";

type Tab = 'Send Money' | 'Action Required' | 'Pending Approval' | 'Scheduled' | 'Processing' | 'History';

interface TabInfo {
    tabLocator: Locator;
    hash: string | null;
    countLocator?: Locator;
    rowsLocator?: string | string[]; // status key(s)
}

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
    readonly tableRowsLocator: Locator;
    readonly closePaymentWindowButton: Locator;
    readonly failedStatus: Locator;
    readonly returnedStatus: Locator;
    readonly processedStatus: Locator;
    readonly rejectedStatus: Locator;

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
        this.tableRowsLocator = page.locator('tr');
        this.closePaymentWindowButton = page.getByTestId('close-button-container');
        this.failedStatus = page.locator("tr").filter({ hasText: translate('payments.status.failed') });
        this.returnedStatus = page.locator("tr").filter({ hasText: translate('payments.status.returned') });
        this.processedStatus = page.locator("tr").filter({ hasText: translate('payments.status.processed') });
        this.rejectedStatus = page.locator("tr").filter({ hasText: translate('payments.status.rejected') });
    }

    // ---------------- Tab map containing everything ----------------
    private tabMap(): Record<Tab, TabInfo> {
        return {
            'Send Money': {
                tabLocator: this.sendMoneyButton,
                hash: null
            },
            'Action Required': {
                tabLocator: this.actionRequiredTab,
                hash: '#action-required',
                countLocator: this.page.getByTestId('payments-badge-count-action-required')
            },
            'Pending Approval': {
                tabLocator: this.pendingApprovalTab,
                hash: '#pending-approval',
                countLocator: this.page.getByTestId('payments-badge-count-pending-approval'),
                rowsLocator: ["payments.status.pendingApproval"]
            },
            'Scheduled': {
                tabLocator: this.scheduledTab,
                hash: '#scheduled',
                countLocator: this.page.getByTestId('payments-badge-count-scheduled'),
                rowsLocator: ["payments.status.scheduled"]
            },
            'Processing': {
                tabLocator: this.processingTab,
                hash: '#processing',
                countLocator: this.page.getByTestId('payments-badge-count-processing'),
                rowsLocator: ["payments.status.initiated"]
            },
            'History': {
                tabLocator: this.historyTab,
                hash: '#history'
            }
        };
    }

    // ---------------- Convert status key(s) to filtered Locator ----------------
    getPaymentRows(tab: Tab): Locator | undefined {
        const statusKeys = this.tabMap()[tab].rowsLocator;
        if (!statusKeys) return undefined;

        const keys = Array.isArray(statusKeys) ? statusKeys : [statusKeys];
        const patterns = keys.map(key => translate(key));
        return this.tableRowsLocator.filter({ hasText: new RegExp(patterns.join('|')) });
    }

    // ---------------- Page verification ----------------
    async verifyPaymentsPageIsDisplayed() {
        await wait.waitForNetworkIdle(this.page);
        await assert.assertTextInElement(this.paymentsPageTitle, translate('payments.title'));
    }

    // ---------------- Tab navigation ----------------
    async goToPaymentTab(tab: Tab) {
        await ui.click(this.page, this.tabMap()[tab].tabLocator);
        await wait.waitForNetworkIdle(this.page);
    }

    async verifyPaymentTabIsDisplayed(tab: Tab) {
        const { hash } = this.tabMap()[tab];
        await assert.assertUrlIncluded(this.page, new RegExp(`.*${hash}`));
    }

    async getPaymentDetails(paymentLocator: Locator): Promise<{ id: string; reference: string }> {
        // refresh page first
        await ui.refreshPage(this.page);

        // click once and get API response
        const body = await BaseAPI.clickAndGetResponseJson(this.page, paymentLocator);

        // extract payment ID from current page URL
        const id = ui.extractPaymentIdFromUrl(this.page.url());
        if (!id) throw new Error("Payment ID not found in URL");

        // get reference from response
        const reference = body?.data?.reference;
        if (!reference) throw new Error("Reference not found in response");

        // close the drawer
        const drawerCloseLocator = this.closePaymentdetailsDrawerButton.or(this.closePaymentWindowButton);
        await ui.click(this.page, drawerCloseLocator);

        return { id, reference };
    }

    // ---------------- Count for each tab ----------------
    async getPaymentsCount(tab: Tab): Promise<number> {
        await ui.refreshPage(this.page);
        const { countLocator } = this.tabMap()[tab];
        if (!countLocator) throw new Error(`No count locator for tab: ${tab}`);
        return Number(await ui.getTextFromElement(countLocator));
    }
}