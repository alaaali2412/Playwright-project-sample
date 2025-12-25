import { Locator, Page, expect, test } from "@playwright/test";
import { t } from "../../../translation";

export class SettingsPage {
    readonly page: Page;
    readonly locale: string;
    readonly confirmUnlockButton: Locator;
    readonly approvalRulesButton: Locator;
    readonly rolesButton: Locator;
    readonly membersButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.locale = test.info().project.use.locale || 'en';
        this.approvalRulesButton = page.getByTestId('settings-link-approval-rules');
        this.confirmUnlockButton = page.locator('(//button[@data-testid="fdx-button"])[2]');
        this.approvalRulesButton = page.getByTestId('settings-link-approval-rules');
        this.rolesButton = page.locator('a', { hasText: t('settings.roles.rolesButton', this.locale),});
        this.membersButton = page.locator('a', { hasText: t('settings.members.membersButton', this.locale),});
    }

    async verifySettingsPageIsDisplayed() {
        await expect(this.page).toHaveURL(/.*settings/);
    }

    async navigateToApprovalRulesPage() {
        await this.approvalRulesButton.click();
        await this.page.waitForTimeout(2000)
    }

    async navigateToRolesPage() {
        await this.rolesButton.click();
    }

    async navigateToMembersPage() {
        await this.membersButton.click();
        await this.page.waitForLoadState('networkidle');
    }

}