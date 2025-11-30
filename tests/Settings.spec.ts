import { test } from '../src/pages/Cashflow/pageObjectManager';
import userCredentials from '../src/testData/userCredentials';

test.describe('Settings Tests @SettingsFeature', () => {

    test('Unlock locked user @UnlockUser', async ({ loginPage, cpLoginPage, cpOtpPage, dashboardPage, settingsPage }) => {
        await test.step('Login via Pay button', async () => {
            await loginPage.clickLoginWithPayButton();
        });

        await test.step('Authenticate as an Owner and verify Dashboard is displayed', async () => {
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
            await settingsPage.unlockUser(userCredentials.lockedEmail);
        });
    });
});     
