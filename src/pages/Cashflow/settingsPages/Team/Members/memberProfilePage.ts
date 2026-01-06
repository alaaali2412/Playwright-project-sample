import { Page, Locator, expect } from '@playwright/test';
import { ui, wait, assert } from '../../../../../utils/reusables';
import { t } from "../../../../../utils/translation"

export class MemberProfilePage {
    readonly page: Page;
    readonly profileTitle: Locator;
    readonly profileStatusBasgeValue: Locator;
    readonly profileNameValue: Locator;
    readonly profileEmailValue: Locator;
    readonly profileRoleValue: Locator;
    readonly changeRoleButton: Locator;
    readonly rolesList: Locator;

    constructor(page: Page) {
        this.page = page;
        this.profileTitle = page.locator(`h3:has-text("${t('settings.members.memberProfile.profileTitle')}")`);
        this.profileStatusBasgeValue = page.locator('.ms-auto span');
        this.profileNameValue = page.locator('span.text-gray-1000').first();
        this.profileEmailValue = page.locator('span.text-gray-1000').nth(1);
        this.profileRoleValue = page.locator('.mt-4 span');
        this.changeRoleButton = page.getByRole('button', { name: t('settings.members.memberProfile.changeRoleButton') });
        this.rolesList = page.locator('div.mt-4');
    }
    //UI Actions
    async clickOnChangeRoleButton() {
        await ui.click(this.page,this.changeRoleButton);
    }
    //Assertions
    async verifyMemberProfilePageIsDisplayed() {
        await wait.waitForVisibleElement(this.profileTitle);
        await assert.assertTextInElement(this.profileTitle, t('settings.members.memberProfile.profileTitle'));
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
}