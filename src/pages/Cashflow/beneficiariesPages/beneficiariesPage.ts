import { Locator, Page, expect, test } from "@playwright/test";
import { t } from "../../../utils/translation";
import Testdata from "../../../testData/userCredentials";

export class BeneficiariesPage {
    readonly page: Page;
    private locale: string;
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
        this.locale = test.info().project.use.locale || 'en';
        this.addBeneficiary = page.getByTestId('beneficiaries-button-add');
        this.benficiaryNameInput = page.locator('input[name="name"]');
        this.benficiaryIbanInput = page.locator('input[name="beneficiaryIBAN"]');
        this.saveButton = page.getByTestId('beneficiaries-button-save');
        this.wrongNameErrorMessage = page.locator(`text=${t('beneficiary.error.invalidName', this.locale)}`);
        this.wrongIbanErrorMessage = page.locator(`text=${t('beneficiary.error.invalidIban', this.locale)}`);
        this.successIbanValidationMessage = page.locator(`text=${t('beneficiary.message.validIban', this.locale)}`);
        this.viewedBeneficiary = page.getByTestId('beneficiaries-item-name').filter({ hasText: Testdata.BeneficiaryHasPendingPayment }).first();
        this.deletedBeneficiary = page.getByTestId('beneficiaries-item-name').filter({ hasNotText: Testdata.BeneficiaryHasPendingPayment }).first();
        this.successMessage = page.locator('p.the-toaster__title');
        this.BeneficiaryName = page.getByTestId('beneficiaries-item-name');
        this.BeneficiaryAccountTitle = page.getByTestId('beneficiaries-item-account-title');
        this.BeneficiaryIban = page.getByTestId('beneficiaries-item-iban');
        this.searchBeneficiaryInput = page.getByTestId('beneficiaries-input-search');
    }

    async verifyBeneficiaryPageIsDisplayed() {
        await expect(this.page).toHaveURL(/.*beneficiaries/);
    }

    async addNewBeneficiary() {
        await this.addBeneficiary.click();
        await this.page.waitForLoadState('networkidle');
    }

    async fillBeneficiaryName(beneficiaryName: string) {
        await this.benficiaryNameInput.fill(beneficiaryName);
    }

    async fillBeneficiaryIban(beneficiaryIban: string) {
        await this.benficiaryIbanInput.fill(beneficiaryIban);
    }

    async saveBeneficiary() {
        await this.saveButton.click();
        await this.page.waitForLoadState('networkidle');
    }

    async assertWrongNameErrorMessage() {
        await expect(this.wrongNameErrorMessage).toBeVisible();
    }

    async assertWrongIbanErrorMessage() {
        await expect(this.wrongIbanErrorMessage).toBeVisible();
    }

    async assertDimmedSaveButton() {
        await expect(this.saveButton).toBeDisabled();
    }

    async successIbanValidation(beneficiaryIban: string) {
        await expect(this.successIbanValidationMessage).toBeVisible({ timeout: 10000 });
    }

    async verifyBeneficiaryAddedSuccessfully() {
        await expect(this.successMessage).toContainText(t('beneficiary.message.beneficiaryAdded', this.locale));
    }

    async openBeneficiaryDetails(beneficiary: Locator) {
        await beneficiary.click();
        await this.page.waitForLoadState('networkidle');
    }

    async getFirstBeneficiaryData(): Promise<string[]> {
        let name = await this.BeneficiaryName.first().innerText();
        let accountTitle = await this.BeneficiaryAccountTitle.first().innerText();
        let accountData = await this.BeneficiaryIban.first().innerText();
        const [bankName, iban] = accountData.split('•').map(part => part.trim());
        return [name, accountTitle, bankName, iban];
    }

    async searchBeneficiary(searchInput: string) {
        await this.searchBeneficiaryInput.fill(searchInput);
        await this.searchBeneficiaryInput.press('Enter');
        await this.page.waitForTimeout(5000);
    }

    async assertSearchResult(searchInput: string, searchType: string) {
        if (searchType === 'iban')
            await expect(await this.BeneficiaryIban.filter({ hasText: searchInput }).count()).toEqual(1);
        else if (searchType === 'name')
            await expect(await this.BeneficiaryName.filter({ hasText: searchInput }).count()).toBeGreaterThan(0);
        else if (searchType === 'bankName')
            await expect(await this.BeneficiaryIban.filter({ hasText: searchInput }).count()).toBeGreaterThan(0);
        else if (searchType === 'accountTitle')
            await expect(await this.BeneficiaryAccountTitle.filter({ hasText: searchInput }).count()).toBeGreaterThan(0);
    }

}