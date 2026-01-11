import { Locator, Page, expect, test } from "@playwright/test";
import { translate } from "../../../../utils/translation";
import { ui, wait, assert } from '../../../../utils/reusables';
import userCredentials from "../../../../testData/Cashflow/userCredentials";

export class ApprovalRulesPage {
    readonly page: Page;
    private locale: string;
    readonly approvalRulesPageTitle: Locator;
    addNewRuleButton: Locator;
    readonly saveRuleButton: Locator;
    readonly amountInput: Locator;
    readonly amountErrorMessage: Locator;
    readonly approverDropdown: Locator;
    readonly approverOption: Locator;
    readonly successMessage: Locator;
    readonly listedApprovalRules: Locator;
    readonly approvalRuleAmount: Locator;

    constructor(page: Page) {
        this.page = page;
        this.locale = test.info().project.use.locale || 'en';
        this.approvalRulesPageTitle = page.getByTestId('approval-rules-heading-title'); 
        this.addNewRuleButton = page.locator('[data-testid="approval-rule-button-add"], [data-testid="approval-rules-button-add-first"]');
        this.saveRuleButton = page.locator('(//button[@data-testid="fdx-button"])[2]');
        this.amountInput = page.locator('input[name="threshold"]');
        this.amountErrorMessage = page.locator('li.fdx-error-messages__list-item');
        this.approverDropdown = page.getByTestId('fdx-input-select-trigger');
        this.approverOption = page.locator('li[data-testid="fdx-input-select-option"]');
        this.successMessage= page.locator('p.the-toaster__title');
        this.listedApprovalRules = page.locator('[data-testid*="approval-rule-card"]');
        this.approvalRuleAmount = page.locator('span[data-v-1edb77b4]');
    }

    async verifyApprovalRulesPageIsDisplayed() {
        await assert.assertTextInElement(this.approvalRulesPageTitle, translate('settings.approvalRules.approvalRulesTitle'));
        await wait.waitForNetworkIdle(this.page);
    }

    async clickOnAddNewRuleButton() {
        await ui.click(this.page,this.addNewRuleButton);
    }

    async checkDimmedSaveRuleButton() {
        await assert.assertDisabledElement(this.saveRuleButton);
    }

    async setAmountInput(amount: string) {
        await ui.fillText(this.page,this.amountInput, amount);
    }

    async clickOnSaveRuleButton() {
        await ui.click(this.page,this.saveRuleButton);
    }

    async verifyAmountErrorMessage() {
        await assert.assertTextInElement(this.amountErrorMessage, translate('settings.approvalRules.approvalRulesAmountErrorMessage'));
    }

    async selectApproverForRule(){
        await ui.click(this.page,this.approverDropdown);
        await wait.waitForTimeout(this.page,0.5);
        await ui.click(this.page,this.approverOption.filter({ hasText: userCredentials.validMemberName}).first());
        await wait.waitForTimeout(this.page,0.5);
        await ui.click(this.page,this.approverDropdown);
    }

    async verifyApprovalRuleSavedSuccessfully() {
        await assert.assertTextInElement(this.successMessage, translate('settings.approvalRules.approvalRulesAddedMessage'));
    }

    async takeFirstApprovalRuleAmount(){
        return await ui.getTextFromElement(this.approvalRuleAmount.first());
    }

    async verifyAtLeastOneApprovalRuleExists() {
        let approvalRuleAmount="1000";
        if (await this.listedApprovalRules.count() === 0) {
            await this.clickOnAddNewRuleButton();
            await this.setAmountInput(approvalRuleAmount);
            await this.selectApproverForRule();
            await this.clickOnSaveRuleButton();
            await this.verifyApprovalRuleSavedSuccessfully();
        }
        else {
            approvalRuleAmount= await this.takeFirstApprovalRuleAmount();
        }
        return approvalRuleAmount;
    }

    
        async takeTheLeastAmountFromApprovalRules() {
        // Get all approval rule amount elements
        const elements = await this.approvalRuleAmount.all();
        // Get their text content as strings
        const texts = await Promise.all(elements.map(el => el.textContent()));
        // Convert to numbers, filtering out non-numeric values
        const amounts = texts.map(text => Number(text?.replace(/[^\d.]/g, ''))).filter(n => !isNaN(n));
        // Return the least amount
        return (Math.min(...amounts)-1).toString();
    }

    async getLessAmountThanApprovalRules(){
        let approvalRuleAmount= "1";
        if (await this.listedApprovalRules.count() === 0) {
            await this.clickOnAddNewRuleButton();
            await this.setAmountInput(approvalRuleAmount);
            await this.selectApproverForRule();
            await this.clickOnSaveRuleButton();
            await this.verifyApprovalRuleSavedSuccessfully();
        }
        else {
            approvalRuleAmount = await this.takeTheLeastAmountFromApprovalRules();
        }
        return approvalRuleAmount;
    }

}