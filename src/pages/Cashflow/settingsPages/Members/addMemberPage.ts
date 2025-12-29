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
    }

    async verifyAddMemberPageIsDisplayed() {
        await assert.assertVisible(this.addMemberHeader);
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
        await assert.assertHidden(this.sendInviteButtonIconLoader);
    }

    async verifyMemberInvitedSuccessfullyToastMessageIsDisplayed() {
        assert.assertContainText(this.successToastMessage, t('settings.members.addNewMemberAddedToastMessage'));
    }

    async waitInvisibilityOfMemberSkeletonLoader() {
        await this.memberSkeletonLoader.waitFor({ state: 'hidden' });
    }
}