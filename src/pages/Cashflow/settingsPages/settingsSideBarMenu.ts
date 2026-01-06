import { Locator, Page, expect, test } from "@playwright/test";
import { translate } from "../../../utils/translation";
import { ui, wait, assert } from '../../../utils/reusables';


export class SettingsSideBarMenu {
    readonly page: Page;
    readonly teamButton: Locator
    readonly approvalRulesButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.approvalRulesButton = page.getByTestId('settings-link-approval-rules');
        this.teamButton = page.getByTestId('settings-link-team');
    }

    async verifySettingsPageIsDisplayed() {
        await assert.assertUrlIncluded(this.page, /.*settings/);
    }

    async navigateToApprovalRulesPage() {
        await ui.click(this.page, this.approvalRulesButton);
        await wait.waitForTimeout(this.page, 2);
    }

}