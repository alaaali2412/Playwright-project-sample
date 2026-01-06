import { Locator, Page, expect } from "@playwright/test";
import { translate } from "../../utils/translation";
import { ui, wait, assert } from '../../utils/reusables';

export class DashboardPage {
    readonly page: Page;
    dashboardTextTitle: Locator;
    
    constructor(page: Page) {
        this.page = page;
        this.dashboardTextTitle = page.locator('[data-testid="dashboard-header-greeting"], [data-testid="dashboard-heading-greeting"]');
    }

    async verifyDashboardPageIsDisplayed() {
        await wait.waitForNetworkIdle(this.page);
        await assert.assertTextInElement(this.dashboardTextTitle, translate('dashboard.welcomeMessage'));
    }

}