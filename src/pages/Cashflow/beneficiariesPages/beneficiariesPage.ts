import { Locator, Page, expect, test } from "@playwright/test";
import { translate } from "../../../utils/translation";
import Testdata from "../../../testData/Cashflow/beneficiaryData";
import { ui, wait, assert } from '../../../utils/reusables';

export class BeneficiariesPage {
    readonly page: Page;
    readonly addBeneficiary: Locator;
    readonly benficiaryNameInput: Locator;
    readonly benficiaryIbanInput: Locator;
    readonly saveButton: Locator;
    readonly wrongNameErrorMessage: Locator;
    readonly wrongIbanErrorMessage: Locator;
    readonly successIbanValidationMessage: Locator;
    readonly successMessage: Locator;
    readonly viewedBeneficiary: Locator;
    readonly deletedBeneficiary: Locator;
    readonly searchBeneficiaryInput: Locator;
    readonly BeneficiaryName: Locator;
    readonly BeneficiaryAccountTitle: Locator;
    readonly BeneficiaryIban: Locator;

    constructor(page: Page) {
        this.page = page;
        this.addBeneficiary = page.getByTestId('beneficiaries-button-add');
        this.benficiaryNameInput = page.locator('input[name="name"]');
        this.benficiaryIbanInput = page.locator('input[name="beneficiaryIBAN"]');
        this.saveButton = page.getByTestId('beneficiaries-button-save');
        this.wrongNameErrorMessage = page.locator(`text=${translate('beneficiary.invalidNameError')}`);
        this.wrongIbanErrorMessage = page.locator(`text=${translate('beneficiary.invalidIbanError')}`);
        this.successIbanValidationMessage = page.locator(`text=${translate('beneficiary.validIbanMessage')}`);
        this.viewedBeneficiary = page.getByTestId('beneficiaries-item-name').filter({ hasText: Testdata.BeneficiaryHasPendingPayment }).first();
        this.deletedBeneficiary = page.getByTestId('beneficiaries-item-name').filter({ hasNotText: Testdata.BeneficiaryHasPendingPayment }).first();
        this.successMessage = page.locator('p.the-toaster__title');
        this.BeneficiaryName = page.getByTestId('beneficiaries-item-name');
        this.BeneficiaryAccountTitle = page.getByTestId('beneficiaries-item-account-title');
        this.BeneficiaryIban = page.getByTestId('beneficiaries-item-iban');
        this.searchBeneficiaryInput = page.getByTestId('beneficiaries-input-search');
    }

    async verifyBeneficiaryPageIsDisplayed() {
        await assert.assertUrlIncluded(this.page, /.*beneficiaries/);
    }

    async addNewBeneficiary() {
        await ui.click(this.page,this.addBeneficiary);
        await wait.waitForNetworkIdle(this.page);
    }

    async fillBeneficiaryName(beneficiaryName: string) {
        await ui.fillText(this.page,this.benficiaryNameInput, beneficiaryName);
    }

    async fillBeneficiaryIban(beneficiaryIban: string) {
        await ui.fillText(this.page,this.benficiaryIbanInput, beneficiaryIban);
    }

    async saveBeneficiary() {
        await ui.click(this.page,this.saveButton);
        await wait.waitForNetworkIdle(this.page);
    }

    async assertWrongNameErrorMessage() {
        await assert.assertVisibleElement(this.wrongNameErrorMessage);
    }

    async assertWrongIbanErrorMessage() {
        await assert.assertVisibleElement(this.wrongIbanErrorMessage);
    }

    async assertDimmedSaveButton() {
        await assert.assertDisabledElement(this.saveButton);
    }

    async successIbanValidation(beneficiaryIban: string) {
        await assert.assertVisibleElement(this.successIbanValidationMessage);
    }

    async verifyBeneficiaryAddedSuccessfully() {
        await assert.assertTextInElement(this.successMessage, translate('beneficiary.beneficiaryAddedToastMessage'));
    }

    async openBeneficiaryDetails(beneficiary: Locator) {
        await ui.click(this.page,beneficiary);
        await wait.waitForNetworkIdle(this.page);}

    async getFirstBeneficiaryData(): Promise<string[]> {
        let name = await ui.getTextFromElement(this.BeneficiaryName.first());
        let accountTitle = await ui.getTextFromElement(this.BeneficiaryAccountTitle.first());
        let accountData = await ui.getTextFromElement(this.BeneficiaryIban.first());
        const [bankName, iban] = accountData.split('•').map(part => part.trim());
        return [name, accountTitle, bankName, iban];
    }

    async searchBeneficiary(searchInput: string) {
        await ui.fillText(this.page,this.searchBeneficiaryInput, searchInput);
        await ui.pressKeyOnKeyboard(this.page,this.searchBeneficiaryInput, 'Enter');
        await wait.waitForTimeout(this.page, 5);
    }

    async assertSearchResult(searchInput: string, searchType: 'iban' | 'name' | 'bankName' | 'accountTitle') {
        const locatorBaseMap = {
        iban: this.BeneficiaryIban,
        bankName: this.BeneficiaryIban,
        name: this.BeneficiaryName,
        accountTitle: this.BeneficiaryAccountTitle,
    };
    const locator = locatorBaseMap[searchType].filter({ hasText: searchInput });
        if (searchType === 'iban') {
            await expect(locator).toHaveCount(1);
        } else {
            const count = await locator.count();
            await expect(count).toBeGreaterThan(0);
        }
    }

}