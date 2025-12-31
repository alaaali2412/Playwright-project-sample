import { test } from '../src/pages/setup/setupTest';
import userCredentials from '../src/testData/Cashflow/userCredentials';

test.describe('Settings Tests @SettingsFeature', () => {

    test('@loginPage Unlock locked user @UnlockUser', async ({ pom }) => {

        await test.step('Verify navigation to Login Page', async () => {
            await pom.loginPage.verifyLoginPageIsDisplayed();
        });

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
            await pom.settingsSideBarMenu.verifySettingsPageIsDisplayed();
        });

        await test.step('Unlock locked user by email', async () => {
            await pom.membersListingPage.unlockUser(userCredentials.lockedEmail);
        });
    });

});