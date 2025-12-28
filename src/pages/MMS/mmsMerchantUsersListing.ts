import { Locator, Page } from '@playwright/test';
import { BasePage } from '../../utils/Web/BasePage';
import mmsValidations from '../../testData/Pay/MMS/mmsValidations';
import { ui, wait, assert } from '../../utils/reusables';

export class MMSMerchantUsersPage extends BasePage {

    readonly merchantUsersSidebarLink: Locator;
    readonly filterButton: Locator;
    readonly emailFilterInput: Locator;
    readonly applyButton: Locator;
    readonly threeDotsEnableButton: Locator;
    readonly threeDotsResetPasswordButton: Locator;
    readonly yesConfirmationButton: Locator;
    readonly merchantUsersTableRow: Locator;


    constructor(page: Page) {
        super(page);
        this.merchantUsersSidebarLink = page.getByTestId('merchantUsers');
        this.filterButton = page.getByTestId('filterButton');
        this.emailFilterInput = page.getByTestId('email');
        this.applyButton = page.getByTestId('applyButton');
        this.threeDotsEnableButton = page.getByRole('button', { name: 'Enable' });
        this.threeDotsResetPasswordButton = page.getByRole('button', { name: 'Reset Password' });
        this.yesConfirmationButton = page.getByTestId('alert-confirmation-yes');
        this.merchantUsersTableRow = page.getByTestId('listingTable').locator('tr');

    }

    async navigateToMerchantUsersPage() {
        await ui.click(this.page,this.merchantUsersSidebarLink);
        await wait.waitForURLToBeLoaded(this.page,'**/customer-portal-users');
    }

    async clickOnFilterButton() {
        await ui.click(this.page,this.filterButton);
    }

    async setEmailFilter(email: string) {
        await ui.fillText(this.page,this.emailFilterInput,email);
    }

    async clickOnApplyButton() {
        await ui.click(this.page,this.applyButton);
        await wait.waitForTimeout(this.page,1);
    }

    async clickOnThreeDotsMenuButton(email: string) {
        await this.mmsWaitForTableRefreshButtonToBeEnabledAfterLoading();
        await wait.waitForTimeout(this.page,1);
        const rowLocator = this.merchantUsersTableRow.filter({ hasText: email });
        const actionCellLocator = rowLocator.locator('td:last-child');
        await actionCellLocator.scrollIntoViewIfNeeded();
        const threeDotsButtonLocator = rowLocator.getByRole('button').locator('svg');
        if (await threeDotsButtonLocator.isVisible()) {
            await ui.click(this.page,threeDotsButtonLocator);
        } else {
            throw new Error('Three dots button is not visible or not found.');
        }
    }

    async clickOnEnableButton() {
        await ui.click(this.page,this.threeDotsEnableButton);
    }

    async clickOnResetPasswordButton(){
        await ui.click(this.page,this.threeDotsResetPasswordButton);
    }

    async clickOnYesConfirmationButton() {
        await ui.click(this.page,this.yesConfirmationButton);
    }

    async verifyOwnerIsEnabled() {
        await this.mmsVerifySuccessToastMessageIsDisplayed(mmsValidations.merchantUserEnabledToastMessage);
    }

    async verifyOwnerPasswordIsUpdated() {
        await this.mmsVerifySuccessToastMessageIsDisplayed(mmsValidations.merchantUserResetPasswordToastMessage);
    }

}
