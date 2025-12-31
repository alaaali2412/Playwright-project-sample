import {Page, expect, test, Locator} from "@playwright/test";
import { t } from "../../../../utils/translation";
import { ui, wait, assert } from '../../../../utils/reusables';

export class AddMemberPage {
    readonly page: Page;
    readonly addMemberHeader: Locator;
    readonly emailInputField: Locator
    readonly nameInputField: Locator
    readonly firstRoleCheckbox: Locator
    readonly sendInviteButton: Locator;
    readonly sendInviteButtonIconLoader: Locator;
    readonly successToastMessage: Locator;
    readonly memberSkeletonLoader: Locator;
    readonly roleSubText: Locator;
    readonly firstRoleInfoButton: Locator;
    readonly adminRoleNameTitleSidePanel: Locator;

    constructor(page: Page) {
        this.page = page;
        this.addMemberHeader = page.getByTestId('formBoxBody').locator('h3');
        this.emailInputField = page.getByRole('textbox', { name: 'name@business.com' })
        this.nameInputField = page.locator('input[name="name"]')
        this.firstRoleCheckbox = page.locator('.text-primary-300').first();
        this.sendInviteButton = page.getByRole('button', { name: t('settings.members.addNewMemberSendInviteButton') });
        this.sendInviteButtonIconLoader = page.getByTestId('icon-loader');
        this.successToastMessage = page.getByTestId('toast-item').locator('p');
        this.memberSkeletonLoader = page.getByTestId('team-loading-skeleton');
        this.roleSubText = page.getByText(t('settings.members.roleSubText'));
        this.firstRoleInfoButton = page.getByTestId('fdx-radio-group-options').getByRole('button').first();
        this.adminRoleNameTitleSidePanel = page.getByRole('heading', { name: 'Admin' }).first();
    }

    async verifyAddMemberPageIsDisplayed() {
        await assert.assertVisibleElement(this.addMemberHeader);
    }

    async setEmailInputField(email: string) {
        await ui.fillText(this.page,this.emailInputField, email);
    }

    async setNameInputField(name: string) {
        await ui.fillText(this.page,this.nameInputField, name);
    }

    async selectFirstRoleCheckbox() {
        await ui.click(this.page,this.firstRoleCheckbox);
    }
    
    async clickOnSendInviteButton() {
        await ui.click(this.page,this.sendInviteButton);
        await assert.assertHiddenElement(this.sendInviteButtonIconLoader);
    }

    async clickOnFirstRoleInfoButton() {
        await ui.click(this.page,this.firstRoleInfoButton);
    }

    async verifyMemberInvitedSuccessfullyToastMessageIsDisplayed() {
        assert.assertTextInElement(this.successToastMessage, t('settings.members.addNewMemberAddedToastMessage'));
    }

    async waitInvisibilityOfMemberSkeletonLoader() {
        await this.memberSkeletonLoader.waitFor({ state: 'hidden' });
    }

    async verifyRoleSubTextIsDisplayed() {
        await assert.assertVisibleElement(this.roleSubText);
    }

    async verifyAdminRoleNameTitleIsDisplayedInSidePanel() {
        await assert.assertVisibleElement(this.adminRoleNameTitleSidePanel);
    }
}