import { Locator, Page, expect, test } from "@playwright/test";
import { t } from "../../../utils/translation";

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
        await expect(this.approvalRulesPageTitle).toHaveText(t('settings.approvalRules.approvalRulesTitle'), { timeout: 15000 });
        await this.page.waitForLoadState('networkidle');
    }

    async clickOnAddNewRuleButton() {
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
        await expect(this.amountErrorMessage).toContainText(t('settings.approvalRules.approvalRulesAmountErrorMessage'), { timeout: 15000 });
    }

    async selectApproverForRule(){
        await this.approverDropdown.click();
        await this.page.waitForTimeout(500);
        await this.approverOption.first().click();
        await this.page.waitForTimeout(500);
        await this.approverDropdown.click();
    }

    async verifyApprovalRuleSavedSuccessfully() {
        await expect(this.successMessage).toContainText(t('settings.approvalRules.approvalRulesAddedMessage'));
    }

    async takeFirstApprovalRuleAmount(){
        return await this.approvalRuleAmount.first().innerText();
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

}