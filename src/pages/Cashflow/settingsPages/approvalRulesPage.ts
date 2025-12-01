import { Locator, Page, expect, test } from "@playwright/test";
import { t } from "../../../translation";
import { getFirstExistingLocator } from "../../../helpers/locatorHelper";
import { assert } from "console";


export class ApprovalRulesPage {
    readonly page: Page;
    private locale: string;
    readonly approvalRulesPageTitle: Locator;
    addNewRuleButton: Locator;
    readonly addNewRuleButton1: Locator;
    readonly addNewRuleButton2: Locator;
    readonly saveRuleButton: Locator;
    readonly amountInput: Locator;
    readonly amountErrorMessage: Locator;
    readonly approverDropdown: Locator;
    readonly approverOption: Locator;
    readonly successMessage: Locator;

    constructor(page: Page) {
        this.page = page;
        this.locale = test.info().project.use.locale || 'en';
        this.approvalRulesPageTitle = page.getByTestId('approval-rules-heading-title');  
        this.addNewRuleButton1 = page.getByTestId('approval-rule-button-add');
        this.addNewRuleButton2 = page.getByTestId('approval-rules-button-add-first');
        this.saveRuleButton = page.locator('(//button[@data-testid="fdx-button"])[2]');
        this.amountInput = page.locator('input[name="threshold"]');
        this.amountErrorMessage = page.locator('li.fdx-error-messages__list-item');
        this.approverDropdown = page.getByTestId('fdx-input-select-trigger');
        this.approverOption = page.locator('li[data-testid="fdx-input-select-option"]');
        this.successMessage= page.locator('p.the-toaster__title');

    }

    async verifyApprovalRulesPageIsDisplayed() {
        await expect(this.approvalRulesPageTitle).toHaveText(t('settings.approvalRules.title', this.locale), { timeout: 15000 });
        await this.page.waitForLoadState('networkidle');
    }

    async clickOnAddNewRuleButton() {
        this.addNewRuleButton = await getFirstExistingLocator(this.addNewRuleButton1, this.addNewRuleButton2);
        await this.addNewRuleButton.click();
    }

    async checkDimmedSaveRuleButton() {
        await expect(this.saveRuleButton).toBeDisabled();
    }

    async setAmountInput(amount: string) {
        await this.amountInput.fill(amount);
    }

    async clickOnSaveRuleButton() {
        await this.saveRuleButton.click();
    }

    async verifyAmountErrorMessage() {
        await expect(this.amountErrorMessage).toContainText(t('settings.approvalRules.amountErrorMessage', this.locale), { timeout: 15000 });
    }

    async selectApproverForRule(){
        await this.approverDropdown.click();
        await this.page.waitForTimeout(500);
        await this.approverOption.first().click();
        await this.page.waitForTimeout(500);
        await this.approverDropdown.click();
    }

    async verifyApprovalRuleSavedSuccessfully() {
        await expect(this.successMessage).toContainText(t('settings.approvalRules.ruleAddedMessage', this.locale));
    }

    

}