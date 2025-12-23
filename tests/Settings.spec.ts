import { test } from '../src/pages/Cashflow/pageObjectManager';
import userCredentials from '../src/testData/userCredentials';

test.describe('Settings Tests @SettingsFeature', () => {

    test('@loginPage Unlock locked user @UnlockUser', async ({ loginPage, cpLoginPage, cpOtpPage, sidebarPage, dashboardPage, settingsPage, teamPage }) => {

        await test.step('Login via Pay button', async () => {
            await loginPage.clickLoginWithPayButton();
        });

        await test.step('Authenticate as an Owner', async () => {
            await cpLoginPage.login(userCredentials.OwnerEmail, userCredentials.OwnerPassword);
            await cpOtpPage.verifyOtpPageIsDisplayed();
            await cpOtpPage.setOtp(userCredentials.ValidOTP);
        });

        await test.step('change language on Dashboard page', async () => {
            await sidebarPage.switchPageLanguage();
        });

        await test.step('Verify Dashboard Page is Displayed', async () => {
            await dashboardPage.verifyDashboardPageIsDisplayed();
        });

        await test.step('Navigate to Settings Page and verify it is displayed', async () => {
            await sidebarPage.navigateToSettings();
            await settingsPage.verifySettingsPageIsDisplayed();
        });

        await test.step('Unlock locked user by email', async () => {
            await teamPage.unlockUser(userCredentials.lockedEmail);
        });
    });

});