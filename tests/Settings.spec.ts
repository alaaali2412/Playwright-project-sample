import { test } from '../src/pages/Cashflow/pageObjectManager';
import userCredentials from '../src/testData/userCredentials';

test.describe('Settings Tests @SettingsFeature', () => {
        const navigateAndVerifyLoginPage = async (loginPage) => {
        await test.step('Navigate to Login Page URL and verify page is displayed', async () => {
            await loginPage.navigateToLoginPage();
            await loginPage.verifyLoginPageIsDisplayed();
        });
    };
    test('Unlock locked user @UnlockUser', async ({ loginPage,cpLoginPage, cpOtpPage, dashboardPage, settingsPage }) => {
        await navigateAndVerifyLoginPage(loginPage);
        
        await test.step('Login via Pay button', async () => {
            await loginPage.clickLoginWithPayButton();
            await cpLoginPage.login(userCredentials.OwnerEmail, userCredentials.OwnerPassword);
            await cpOtpPage.verifyOtpPageIsDisplayed();
            await cpOtpPage.setOtp(userCredentials.ValidOTP);
            await dashboardPage.verifyDashboardPageIsDisplayed();
        });

        await test.step('Navigate to Settings Page and verify it is displayed', async () => {
            await dashboardPage.navigateToSettingsPage();
            await settingsPage.verifySettingsPageIsDisplayed();
        });
        
        await test.step('Unlock locked user by email', async () => {
            await settingsPage.unlockUser(userCredentials.ValidEmail);
        });
    });
});     
