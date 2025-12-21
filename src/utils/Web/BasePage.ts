import { Locator, Page, expect } from '@playwright/test';

export class BasePage {

    readonly mmsDropdownSearchInput: Locator;
    readonly mmsDropdownList: Locator;
    readonly page: Page;
    readonly mmsDropdownFirstSearchResult: Locator;
    readonly refreshItemButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.mmsDropdownSearchInput = page.getByRole('textbox', { name: 'Type something to start' });
        this.mmsDropdownList = page.locator('.dropdown-content');
        this.mmsDropdownFirstSearchResult = page.locator('.dropdown-content a').first();
        this.refreshItemButton = page.getByTestId('refreshItemsButton');
    }

    async selectValueFromDropdown(dropdownLocator: Locator, value: string) {
        await dropdownLocator.click();
        await this.mmsDropdownSearchInput.fill(value);
        await this.mmsDropdownList.waitFor({ state: 'visible' });
        await this.mmsDropdownFirstSearchResult.click();
    }

    async waitForTableRefreshButtonToBeEnabledAfterLoading() {
        await this.refreshItemButton.waitFor({ state: 'attached' });
        await expect(this.refreshItemButton).toBeEnabled();
    }

}

