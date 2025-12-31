import { Page, Locator } from "@playwright/test";
import { t } from "../../../../utils/translation";
import { ui, wait, assert } from '../../../../utils/reusables';

export class TeamMenu {
    readonly page: Page;
    readonly rolesTabButton: Locator;
    readonly membersTabButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.rolesTabButton = page.locator('a', { hasText: t('settings.roles.rolesButton') });
        this.membersTabButton = page.locator('a', { hasText: t('settings.members.membersButton') });
    }

    async navigateToRolesPage() {
        await ui.click(this.page, this.rolesTabButton);
    }

    async navigateToMembersPage() {
        await ui.click(this.page, this.membersTabButton);
        await wait.waitForNetworkIdle(this.page);
    }
}