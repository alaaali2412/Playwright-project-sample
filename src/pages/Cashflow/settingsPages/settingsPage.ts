import { Locator, Page, expect, test } from "@playwright/test";
import { t } from "../../../utils/translation";
import { ui, wait, assert } from '../../../utils/reusables';


export class SettingsPage {
    readonly page: Page;
    readonly confirmUnlockButton: Locator;
    readonly approvalRulesButton: Locator;
    readonly rolesButton: Locator;
    readonly membersButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.approvalRulesButton = page.getByTestId('settings-link-approval-rules');
        this.confirmUnlockButton = page.locator('(//button[@data-testid="fdx-button"])[2]');
        this.approvalRulesButton = page.getByTestId('settings-link-approval-rules');
        this.rolesButton = page.locator('a', { hasText: t('settings.roles.rolesButton') });
        this.membersButton = page.locator('a', { hasText: t('settings.members.membersButton') });
    }

    async verifySettingsPageIsDisplayed() {
        await assert.assertUrlIncluded(this.page, /.*settings/);
    }

    async navigateToApprovalRulesPage() {
        await ui.click(this.page,this.approvalRulesButton);
        await wait.waitForTimeout(this.page,2);
    }

    async navigateToRolesPage() {
        await ui.click(this.page,this.rolesButton);
    }

    async navigateToMembersPage() {
        await ui.click(this.page,this.membersButton);
        await wait.waitForNetworkIdle(this.page);
    }

}