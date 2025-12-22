import { Page, expect, Locator } from "@playwright/test";

export class RolesPage {
    readonly page: Page
    readonly rolesSkeletonLoading: Locator;
    readonly roleCardName: Locator;
    readonly roleCardType: Locator;

    constructor(page: Page) {
        this.page = page;
        this.rolesSkeletonLoading = page.getByTestId('roles-grid');
        this.roleCardName = page.getByTestId('roles-card-name');
        this.roleCardType = page.getByTestId('roles-card-type');
    }

    async waitInvisibilityOfRolesSkeletonLoading() {
        await this.rolesSkeletonLoading.waitFor({ state: 'detached', timeout: 60000 });
    }

    async verifyAdminRoleIsAdded() {
        await expect(this.roleCardName).toContainText('Admin');
        await expect(this.roleCardType).toContainText('Default');
    }
}
