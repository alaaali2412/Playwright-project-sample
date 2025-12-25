import { Locator, Page } from '@playwright/test';
import { BasePage } from '../../utils/Web/BasePage';
import mmsValidations from '../../testData/Pay/MMS/mmsValidations';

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
        await this.merchantUsersSidebarLink.click();
        await this.page.waitForURL('**/customer-portal-users');
    }

    async clickOnFilterButton() {
        await this.filterButton.click();
    }

    async setEmailFilter(email: string) {
        await this.emailFilterInput.fill(email);
    }

    async clickOnApplyButton() {
        await this.applyButton.click();
        await this.page.waitForTimeout(1000);
    }

    async clickOnThreeDotsMenuButton(email: string) {
        await this.mmsWaitForTableRefreshButtonToBeEnabledAfterLoading();
        await this.page.waitForTimeout(1000); 
        const rowLocator = this.merchantUsersTableRow.filter({ hasText: email });
        const actionCellLocator = rowLocator.locator('td:last-child');
        await actionCellLocator.scrollIntoViewIfNeeded();
        const threeDotsButtonLocator = rowLocator.getByRole('button').locator('svg');
        if (await threeDotsButtonLocator.isVisible()) {
            await threeDotsButtonLocator.click();
        } else {
            throw new Error('Three dots button is not visible or not found.');
        }
    }

    async clickOnEnableButton() {
        await this.threeDotsEnableButton.click();
    }

    async clickOnResetPasswordButton(){
        await this.threeDotsResetPasswordButton.click();
    }

    async clickOnYesConfirmationButton() {
        await this.yesConfirmationButton.click();
    }

    async verifyOwnerIsEnabled() {
        await this.mmsVerifySuccessToastMessageIsDisplayed(mmsValidations.merchantUserEnabledToastMessage);
    }

    async verifyOwnerPasswordIsUpdated() {
        await this.mmsVerifySuccessToastMessageIsDisplayed(mmsValidations.merchantUserResetPasswordToastMessage);
    }

}
