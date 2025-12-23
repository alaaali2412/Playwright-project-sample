import { test } from '../src/pages/Cashflow/pageObjectManager';
import { RandomDataGenerator } from '../src/utils/RandomDataGenerator';

test.describe('Approval Rules Tests @ApprovalRulesFeature', () => {

    test.use({ storageState: 'auth/login.json' });

    test('EE-165 EE-185 EE-188 EE-195 EE199 EE-215 Add Approval Rule @AddApprovalRule',
        async ({ dashboardPage, sidebarPage, settingsPage, approvalRulesPage }) => {

            await test.step('change language on Dashboard page', async () => {
                await sidebarPage.switchPageLanguage();
            });

            await test.step('Verify Dashboard Page is Displayed', async () => {
                await dashboardPage.verifyDashboardPageIsDisplayed();
            });
            await test.step('navigate and verify settings page', async () => {
                await sidebarPage.navigateToSettings();
                await settingsPage.verifySettingsPageIsDisplayed();
            });
            await test.step('Navigate and verify Approval Rules Page', async () => {
                await settingsPage.navigateToApprovalRulesPage();
                await approvalRulesPage.verifyApprovalRulesPageIsDisplayed();
            });
            await test.step('click add new approval rule button', async () => {
                await approvalRulesPage.clickOnAddNewRuleButton();
            });
            await test.step('check dimmed save rule button', async () => {
                await approvalRulesPage.checkDimmedSaveRuleButton();
            });
            await test.step('set invalid amount input for approval rule ', async () => {
                await approvalRulesPage.setAmountInput('-5000');
            });
            await test.step('verify error message', async () => {
                await approvalRulesPage.verifyAmountErrorMessage();
                await approvalRulesPage.checkDimmedSaveRuleButton();
            });
            await test.step('set random valid amount input for approval rule ', async () => {
                await approvalRulesPage.setAmountInput(RandomDataGenerator.generateRandomValidAmount());
            });
            await test.step('select approver for the approval rule', async () => {
                await approvalRulesPage.selectApproverForRule();
            });
            await test.step('click on save rule button', async () => {
                await approvalRulesPage.clickOnSaveRuleButton();
            });
            await test.step('verify approval rule saved successfully', async () => {
                await approvalRulesPage.verifyApprovalRuleSavedSuccessfully();
            });

        });
});