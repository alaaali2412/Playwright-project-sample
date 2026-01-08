import { test } from '../src/pages/setup/setupTest';
import { RandomDataGenerator } from '../src/utils/RandomDataGenerator';
import { ensureLoggedIn } from '../src/utils/auth';

test.describe('Approval Rules Tests @ApprovalRulesFeature', () => {

    test.use({ storageState: 'auth/login.json' });
    test.beforeEach(async ({ pom }) => {await ensureLoggedIn(pom);});

    test('EE-165 EE-185 EE-188 EE-195 EE199 EE-215 Add Approval Rule @AddApprovalRule',
        async ({ pom }) => {

            await test.step('change language on Dashboard page', async () => {
                await pom.sidebarPage.switchPageLanguage();
            });

            await test.step('Verify Dashboard Page is Displayed', async () => {
                await pom.dashboardPage.verifyDashboardPageIsDisplayed();
            });
            await test.step('navigate and verify settings page', async () => {
                await pom.sidebarPage.navigateToSettings();
                await pom.settingsSideBarMenu.verifySettingsPageIsDisplayed();
            });
            await test.step('Navigate and verify Approval Rules Page', async () => {
                await pom.settingsSideBarMenu.navigateToApprovalRulesPage();
                await pom.approvalRulesPage.verifyApprovalRulesPageIsDisplayed();
            });
            await test.step('click add new approval rule button', async () => {
                await pom.approvalRulesPage.clickOnAddNewRuleButton();
            });
            await test.step('check dimmed save rule button', async () => {
                await pom.approvalRulesPage.checkDimmedSaveRuleButton();
            });
            await test.step('set invalid amount input for approval rule ', async () => {
                await pom.approvalRulesPage.setAmountInput('-5000');
            });
            await test.step('verify error message', async () => {
                await pom.approvalRulesPage.verifyAmountErrorMessage();
                await pom.approvalRulesPage.checkDimmedSaveRuleButton();
            });
            await test.step('set random valid amount input for approval rule ', async () => {
                await pom.approvalRulesPage.setAmountInput(RandomDataGenerator.generateRandomValidAmount(1, 75000));
            });
            await test.step('select approver for the approval rule', async () => {
                await pom.approvalRulesPage.selectApproverForRule();
            });
            await test.step('click on save rule button', async () => {
                await pom.approvalRulesPage.clickOnSaveRuleButton();
            });
            await test.step('verify approval rule saved successfully', async () => {
                await pom.approvalRulesPage.verifyApprovalRuleSavedSuccessfully();
            });

        });
});