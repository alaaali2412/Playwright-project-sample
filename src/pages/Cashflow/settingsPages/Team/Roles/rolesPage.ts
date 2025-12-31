import { Page, expect, Locator } from "@playwright/test";
import { ui, wait, assert } from '../../../../../utils/reusables';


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
        await wait.waitForDetachedElement(this.rolesSkeletonLoading, 60);
    }

    async verifyAdminRoleIsAdded() {
        await assert.assertTextInElement(this.roleCardName, 'Admin');
        await assert.assertTextInElement(this.roleCardType, 'Default');
    }
}
