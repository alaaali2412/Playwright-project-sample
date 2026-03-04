import { Page, Locator } from '@playwright/test';
import { ui, wait, assert } from '../../../../../utils/reusables';
import { translate } from "../../../../../utils/translation"
import { BasePage } from '../../../../../utils/Web/BasePage';

export class MemberProfilePage extends BasePage {
    readonly profileTitle: Locator;
    readonly profileStatusBasgeValue: Locator;
    readonly profileNameValue: Locator;
    readonly profileEmailValue: Locator;
    readonly profileRoleValue: Locator;
    readonly changeRoleButton: Locator;
    readonly rolesList: Locator;
    readonly assignNewRoleButton: Locator;
    readonly assignNewRolePopup: Locator
    readonly assignNewRolePopupConfirmButton: Locator;
    readonly roleTextInRolesList: Locator;
    selectedRoleName: string = '';



    constructor(page: Page) {
        super(page);
        this.profileTitle = page.locator(`h3:has-text("${translate('settings.members.memberProfile.profileTitle')}")`);
        this.profileStatusBasgeValue = page.locator('.ms-auto span');
        this.profileNameValue = page.locator('span.text-gray-1000').first();
        this.profileEmailValue = page.locator('span.text-gray-1000').nth(1);
        this.profileRoleValue = page.locator('.mt-4 span');
        this.changeRoleButton = page.getByRole('button', { name: translate('settings.members.memberProfile.changeRoleButton') });
        this.rolesList = page.getByTestId('fdx-radio-group-options');
        this.assignNewRoleButton = page.getByRole('button', { name: translate('settings.members.memberProfile.assignNewRoleButton') });
        this.assignNewRolePopup = page.getByTestId('confirmation-modal');
        this.assignNewRolePopupConfirmButton = page.getByTestId('confirmation-modal-button-confirm');

    }
    //UI Actions
    async clickOnChangeRoleButton() {
        await ui.click(this.page, this.changeRoleButton);
    }

    async clickRoleByIndex(index: number) {
        await this.rolesList.waitFor({ state: 'visible' });
        await this.rolesList.locator('label').nth(index).click();
      
        await this.getRoleTextByIndex(index);
      
        const isCurrentRole = this.selectedRoleName === translate('settings.roles.currentRoleTag');
        if (isCurrentRole) {
          await this.getRoleTextByIndex(index + 1);
        }
      
        return this.selectedRoleName;
      }

    async clickOnAssignNewRoleButton() {
        await ui.click(this.page, this.assignNewRoleButton);
    }

    async confirmAssignNewRole() {
        await ui.click(this.page, this.assignNewRolePopupConfirmButton);
    }

    async getRoleTextByIndex(index: number) {
        return this.selectedRoleName = await this.rolesList.locator('label').locator('span').nth(index).innerText();
    }

    //Assertions
    async verifyMemberProfilePageIsDisplayed() {
        await wait.waitForVisibleElement(this.profileTitle);
        await assert.assertTextInElement(this.profileTitle, translate('settings.members.memberProfile.profileTitle'));
    }

    async verifyThatProfileNameEquals(name: string) {
        await assert.assertTextInElement(this.profileNameValue, name);
    }

    async verifyThatProfileEmailEquals(email: string) {
        await assert.assertTextInElement(this.profileEmailValue, email);
    }

    async verifyThatProfileStatusBadgeEquals(status: string) {
        await assert.assertTextInElement(this.profileStatusBasgeValue, status);
    }

    async verifyThatProfileRoleEquals(role: string) {
        await assert.assertTextInElement(this.profileRoleValue, role);
    }

    async verifyRolesListIsDisplayed() {
        await assert.assertVisibleElement(this.rolesList);
    }

    async verifyNewRoleAssignedSuccessfullyToastMessageIsDisplayed() {
        await this.verifySuccessToastMessageIsDisplayed(translate('settings.members.memberProfile.roleUpdatedToastMessage'));
    }

    async verifyUpdatedAssignedRoleIsSavedInProfileSuccessfully(){
        await this.verifyThatProfileRoleEquals(this.selectedRoleName);        
    }

}