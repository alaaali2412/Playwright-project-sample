import {Page, expect, test, Locator} from "@playwright/test";
import { t } from "../../../../translation";

export class AddMemberPage {
    readonly page: Page;
    readonly locale:string;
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
        this.locale = test.info().project.use.locale || 'en';
        this.addMemberHeader = page.getByTestId('formBoxBody').locator('h3');
        this.emailInputField = page.getByRole('textbox', { name: 'name@business.com' })
        this.nameInputField = page.locator('input[name="name"]')
        this.firstRoleCheckbox = page.locator('.text-primary-300').first();
        this.sendInviteButton = page.getByRole('button', { name: t('settings.members.addNewMemberSendInviteButton', this.locale)});
        this.sendInviteButtonIconLoader = page.getByTestId('icon-loader');  
        this.successToastMessage = page.getByTestId('toast-item').locator('p');
        this.memberSkeletonLoader = page.getByTestId('team-loading-skeleton');
    }

    async verifyAddMemberPageIsDisplayed() {
        await expect(this.addMemberHeader).toBeVisible();
    }

    async setEmailInputField(email: string) {
        await this.emailInputField.fill(email);
    }

    async setNameInputField(name: string) {
        await this.nameInputField.fill(name);
    }

    async selectFirstRoleCheckbox() {
        await this.firstRoleCheckbox.click();
    }
    
    async clickOnSendInviteButton() {
        await this.sendInviteButton.waitFor({ state: 'visible' });
        await this.sendInviteButton.click();
        await this.sendInviteButtonIconLoader.waitFor({ state: 'hidden' });
    }

    async verifyMemberInvitedSuccessfullyToastMessageIsDisplayed() {
        await expect(this.successToastMessage).toBeVisible();
        await expect(this.successToastMessage).toContainText(t('settings.members.addNewMemberAddedToastMessage', this.locale));
    }

    async waitInvisibilityOfMemberSkeletonLoader() {
        await this.memberSkeletonLoader.waitFor({ state: 'hidden' });
    }
}