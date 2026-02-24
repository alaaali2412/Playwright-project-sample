import { Locator, Page, expect } from '@playwright/test';

export class BasePage {
    //MMS
    readonly mmsDropdownSearchInput: Locator;
    readonly mmsDropdownList: Locator;
    readonly page: Page;
    readonly mmsDropdownFirstSearchResult: Locator;
    readonly mmsRefreshTableButton: Locator;
    readonly mmsCloseButtonInToastMessage: Locator;
    readonly mmsSuccessToastMessage: Locator;

    constructor(page: Page) {
        this.page = page;
        //MMS COMMON LOCATORS
        this.mmsDropdownSearchInput = page.getByRole('textbox', { name: 'Type something to start' });
        this.mmsDropdownList = page.getByTestId('fdx-input-select-option-list');
        this.mmsDropdownFirstSearchResult = page.getByTestId('fdx-input-select-option').first();
        this.mmsRefreshTableButton = page.getByTestId('refreshItemsButton');
        this.mmsCloseButtonInToastMessage = page.locator('path[fill="currentColor"][d^="M7 4a1"]')
        this.mmsSuccessToastMessage = page.locator('.notificationBody.px-8');
    }

    async mmsSelectValueFromDropdown(dropdownLocator: Locator, value: string) {
        await dropdownLocator.click();
        await this.mmsDropdownSearchInput.fill(value);
        await this.mmsDropdownList.waitFor({ state: 'visible' });
        await this.mmsDropdownFirstSearchResult.click();
    }

    async mmsWaitForTableRefreshButtonToBeEnabledAfterLoading() {
        await this.mmsRefreshTableButton.waitFor({ state: 'attached' });
        await expect(this.mmsRefreshTableButton).toBeEnabled();
    }

    async mmsClickOnCloseButtonInToastMessage() {
        await expect(this.mmsCloseButtonInToastMessage).toBeVisible();
        await this.mmsCloseButtonInToastMessage.click();
    }

    async mmsVerifySuccessToastMessageIsDisplayed(expectedMessage: string) {
        await this.mmsSuccessToastMessage.waitFor({ state: 'visible' });
        await expect(this.mmsSuccessToastMessage).toContainText(expectedMessage);
        await this.mmsClickOnCloseButtonInToastMessage();
    }

    async waitForNewTabPageAfterAction(action: () => Promise<void>): Promise<Page> {
        const newPagePromise = this.page.context().waitForEvent('page');
        await action();
        return await newPagePromise;
    }
}

