import { log } from 'console';
import { test } from '../src/pages/pageObjectManager'


test.describe('Login Tests @LoginFeature', () => {
    test('Valid Login Test @ValidLogin', async ({ loginPage,dashboardPage }) => {
        await test.step('Navigate to Login Page URL', async () => {
        await loginPage.navigateToLoginPage();

        });

        await test.step('Verify Dashboard Page is Displayed', async () => {
            await dashboardPage.verifyDashboardPageIsDisplayed();
        });

    });
})
