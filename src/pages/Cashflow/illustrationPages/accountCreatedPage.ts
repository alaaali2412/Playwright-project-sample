import { Page, Locator, expect } from '@playwright/test';
import { ui, wait, assert } from '../../../utils/reusables';
import { translate } from '../../../utils/translation';

export class AccountCreatedPage {
    readonly page: Page;
    readonly accountCreatedTitle: Locator;

    constructor(page: Page) {
        this.page = page;
        this.accountCreatedTitle = page.getByRole('heading', { name: translate('settings.members.memberActivationPage.accountCreatedTitle') });
    }

    async verifyMemberIsCreatedSuccessfully() {
        await wait.waitForVisibleElement(this.accountCreatedTitle);
        await assert.assertVisibleElement(this.accountCreatedTitle);
    }
}