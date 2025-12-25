import { test } from '../src/pages/Cashflow/pageObjectManager';
import userCredentials from '../src/testData/Cashflow/userCredentials';

test.describe('Settings Tests @SettingsFeature', () => {

    test('Unlock locked user @UnlockUser', async ({ pom }) => {

        await test.step('Login via Pay button', async () => {
            await pom.loginPage.clickLoginWithPayButton();
        });

        await test.step('Authenticate as an Owner', async () => {
            await pom.cpLoginPage.login(userCredentials.OwnerEmail, userCredentials.OwnerPassword);
            await pom.cpOtpPage.verifyOtpPageIsDisplayed();
            await pom.cpOtpPage.setOtp(userCredentials.ValidOTP);
        });

        await test.step('change language on Dashboard page', async () => {
            await pom.sidebarPage.switchPageLanguage();
        });

        await test.step('Verify Dashboard Page is Displayed', async () => {
            await pom.dashboardPage.verifyDashboardPageIsDisplayed();
        });

        await test.step('Navigate to Settings Page and verify it is displayed', async () => {
            await pom.sidebarPage.navigateToSettings();
            await pom.settingsPage.verifySettingsPageIsDisplayed();
        });

        await test.step('Unlock locked user by email', async () => {
            await pom.teamPage.unlockUser(userCredentials.lockedEmail);
        });
    });

});