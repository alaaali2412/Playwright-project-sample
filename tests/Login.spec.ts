import { test } from '../src/pages/Cashflow/pageObjectManager';
import userCredentials from '../src/testData/userCredentials';

test.describe('@loginPage Login Tests @LoginFeature', () => {

    test('EE-321 EE-365 EE-390 Valid Login Test @ValidLogin', async ({ loginPage, otpPage, sidebarPage, dashboardPage }) => {
        await test.step('Check Login Button is Disabled by default', async () => {
            await loginPage.checkDimmedLoginButton();
        });

        await test.step('Login with valid credentials and verify OTP page displayed', async () => {
            await loginPage.loginWithCredentials(loginPage, userCredentials.ValidEmail, userCredentials.ValidPassword);
            await otpPage.verifyOtpPageIsDisplayed();
        });

        await test.step('Enter Valid OTP on OTP page', async () => {

            await otpPage.setOtp(userCredentials.ValidOTP);
        });

        await test.step('change language on Dashboard page', async () => {
            await sidebarPage.switchPageLanguage();
        });

        await test.step('Verify Dashboard Page is Displayed', async () => {
            await dashboardPage.verifyDashboardPageIsDisplayed();
        });
    });

    test('EE-386 Invalid Login Test @InvalidLogin', async ({ loginPage }) => {
        test.step('Attempt login with invalid credentials', async () => {
            await loginPage.loginWithCredentials(loginPage, userCredentials.InvalidEmail, userCredentials.InvalidPassword);
        });

        await test.step('Check invalid credentials error is displayed', async () => {
            await loginPage.checkInvalidCredentialsError();
        });
    });

    test('EE-380 Forgot Password link @ForgotPassword', async ({ loginPage, forgotPasswordPage }) => {
        await test.step('Click on Forgot Password link and verify it is visible', async () => {
            await loginPage.verifyForgotPasswordLinkIsVisible();
            await loginPage.clickOnForgotPasswordLink();
            await forgotPasswordPage.verifyForgotPasswordPageIsDisplayed();
        });

        await test.step('Submit email for password reset', async () => {
            await forgotPasswordPage.setEmail(userCredentials.ValidEmail);
            await forgotPasswordPage.clickOnSubmitButton();
        });

        await test.step('Verify success message is displayed', async () => {
            await forgotPasswordPage.verifySuccessMessageIsDisplayed(userCredentials.ValidEmail);
        });
    });

    test('EE-370 Wrong OTP input @WrongOTP', async ({ loginPage, otpPage }) => {
        await test.step('Check Login Button is Disabled by default', async () => {
            await loginPage.checkDimmedLoginButton();
        });

        await test.step('Login with valid credentials and verify OTP page displayed', async () => {
            await loginPage.loginWithCredentials(loginPage, userCredentials.lockedEmail, userCredentials.lockedPassword);
            await otpPage.verifyOtpPageIsDisplayed();
        });

        await test.step('Enter Invalid OTP', async () => {
            await otpPage.setOtp(userCredentials.InvalidOTP);
        });

        await test.step('Verify invalid OTP error message is displayed', async () => {
            await otpPage.checkInvalidOtpError();
        });
    });

    test('EE-395 Locked Account after multiple wrong OTP attempts @LockedAccount', async ({ loginPage, otpPage }) => {
        await test.step('login with valid credentials', async () => {
            await loginPage.loginWithCredentials(loginPage, userCredentials.lockedEmail, userCredentials.lockedPassword);
        });

        await test.step('Enter Invalid OTP multiple times to lock account and verify locked account message', async () => {
            await otpPage.verifyOtpPageIsDisplayed();
            for (let attempt = 0; attempt < 3; attempt++) {
                await otpPage.setOtp(userCredentials.InvalidOTP);
            }
        });

        await test.step('Check locked account error is displayed', async () => {
            await otpPage.checkLockedAccountError();
        });
    });
});