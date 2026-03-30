import { Page, Locator, expect } from '@playwright/test';
import { ui, assert } from '../../../../../utils/reusables';
import { translate } from "../../../../../utils/translation"
import { BasePage } from '../../../../../utils/Web/BasePage';

export class AddNewRolePage extends BasePage {
    readonly addNewRoleButton: Locator;
    readonly createNewRoleTitleInSideDrawer: Locator;
    readonly roleNameTitleInSideDrawer: Locator;
    readonly roleNameInputField: Locator;
    readonly permissionsSectionList: Locator;
    readonly pageAccessRolesPermissionTitle: Locator;
    readonly paymentsRolesPermissionTitle: Locator;
    readonly permissionCheckboxLabel: (label: string) => Locator;
    readonly roleInfoIcon: (roleName: string) => Locator;
    readonly saveRoleButton: Locator;
    readonly roleSideDrawerMenuOptionsList: Locator;
    readonly deleteRoleOptionInSideDrawerMenu: Locator;
    readonly deleteRolePopupTitle: Locator;
    readonly deleteRolePopupConfirmButton: Locator;

    constructor(page: Page) {
        super(page);
        this.addNewRoleButton = page.locator('span').filter({ hasText: translate('settings.members.memberProfile.addNewRoleButton') });
        this.createNewRoleTitleInSideDrawer = page.getByText(translate('settings.roles.createNewRoleTitleSideDrawer'));
        this.roleNameTitleInSideDrawer = page.locator('h3.text-footnote.text-gray-1000');
        this.roleNameInputField = page.locator('input[name="name"]');
        this.permissionsSectionList = page.locator('.fdx-checkbox-group__content');
        this.pageAccessRolesPermissionTitle = page.getByText('Page Access', { exact: true })
        this.paymentsRolesPermissionTitle = page.locator('span').filter({ hasText: 'Payments' }).last();
        this.permissionCheckboxLabel = (label: string) => page.locator('label.fdx-input-checkbox__container').filter({ hasText: label });
        this.roleInfoIcon = (roleName: string) => page.locator('label').filter({ hasText: roleName }).locator('button');
        this.saveRoleButton = page.getByRole('button', { name: translate('settings.roles.saveRoleButton') });
        this.roleSideDrawerMenuOptionsList = page.getByTestId('roles-button-actions-toggle');
        this.deleteRoleOptionInSideDrawerMenu = page.getByTestId('roles-button-delete');
        this.deleteRolePopupTitle = page.getByTestId('roles-modal-delete').getByTestId('confirmation-modal-title');
        this.deleteRolePopupConfirmButton = page.getByTestId('roles-modal-delete').getByTestId('confirmation-modal-button-confirm');
    }

    //UI Actions
    async clickOnAddNewRoleButton() {
        await ui.click(this.page, this.addNewRoleButton);
    }

    async fillRoleNameInputField(roleName: string) {
        await ui.fillText(this.page, this.roleNameInputField, roleName);
    }

    async expandPageAccessSection() {
        await ui.click(this.page, this.pageAccessRolesPermissionTitle);
    }

    async expandPaymentsSection() {
        await ui.click(this.page, this.paymentsRolesPermissionTitle);
    }

    async clickOnPermissionCheckboxByLabel(label: string) {
        await ui.click(this.page, this.permissionCheckboxLabel(label));
    }

    async selectRolesPermissionsByName(permissionsName) {
        switch (permissionsName) {
            case 'All':
                await this.expandPageAccessSection();
                await this.clickOnPermissionCheckboxByLabel('View Transactions');
                await this.clickOnPermissionCheckboxByLabel('View Dashboard');
                await this.expandPaymentsSection();
                await this.clickOnPermissionCheckboxByLabel('Make Payments');
                break;

            case 'PageAccessOnly':
                await this.expandPageAccessSection();
                await this.clickOnPermissionCheckboxByLabel('View Transactions');
                await this.clickOnPermissionCheckboxByLabel('View Dashboard');
                break;

            case 'PaymentOnly':
                await this.expandPaymentsSection();
                await this.clickOnPermissionCheckboxByLabel('Make Payments');
                break;

            case 'DashboardOnly':
                await this.expandPageAccessSection();
                await this.clickOnPermissionCheckboxByLabel('View Dashboard');
                break;

            case 'TransactionsOnly':
                await this.expandPageAccessSection();
                await this.clickOnPermissionCheckboxByLabel('View Transactions');
                break;

            case 'TransactionsAndPaymentsOnly':
                await this.expandPageAccessSection();
                await this.clickOnPermissionCheckboxByLabel('View Transactions');
                await this.expandPaymentsSection();
                await this.clickOnPermissionCheckboxByLabel('Make Payments');
                break;

            case 'DashboardAndPaymentsOnly':
                await this.expandPageAccessSection();
                await this.clickOnPermissionCheckboxByLabel('View Dashboard');
                await this.expandPaymentsSection();
                await this.clickOnPermissionCheckboxByLabel('Make Payments');
                break;

            default:
                throw new Error(`Invalid permissions name: ${permissionsName}`);
        }
    }

    async clickOnRoleInfoIconByRoleName(roleName: string) {
        await ui.click(this.page, this.roleInfoIcon(roleName));
    }

    async clickOnSaveRoleButton() {
        await ui.click(this.page, this.saveRoleButton);
    }

    async clickOnSideDrawerMenuButton() {
        await ui.click(this.page, this.roleSideDrawerMenuOptionsList);
    }

    async clickOnDeleteRoleOptionInSideDrawerMenu() {
        await ui.click(this.page, this.deleteRoleOptionInSideDrawerMenu);
    }

    async confirmDeleteRoleAction() {
        await ui.click(this.page, this.deleteRolePopupConfirmButton);
    }

    //Assertions
    async verifyCreateNewRoleTitleInSideDrawerIsDisplayed() {
        await assert.assertVisibleElement(this.createNewRoleTitleInSideDrawer);
    }

    async verifyRoleNameTitleIsDisplayedInSideDrawer(roleName: string) {
        await assert.assertTextInElement(this.roleNameTitleInSideDrawer,roleName)
    }

    async verifyPermissionsSectionIsDisplayed() {
        await assert.assertVisibleElement(this.permissionsSectionList);
        await this.permissionsSectionList.waitFor({ timeout: 2000 })
    }

    async verifyNewCreatedRoleToastMessageIsDisplayed() {
        await this.verifySuccessToastMessageIsDisplayed(translate('settings.roles.roleSavedToastMessage'));
    }

    async verifyDeleteRolePopupTitleIsDisplayed() {
        await assert.assertVisibleElement(this.deleteRolePopupTitle);
     }

     async verifyDeleteRoleToastMessageIsDisplayed() {
        await this.verifySuccessToastMessageIsDisplayed(translate('settings.roles.deleteRoleToastMessage'));
     }
}