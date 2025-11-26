import { test } from '../src/pages/Cashflow/pageObjectManager';
import userCredentials from '../src/testData/userCredentials';

test.describe('Login Tests @LoginFeature', () => {

    const navigateAndVerifyLoginPage = async (loginPage) => {
        await test.step('Navigate to Login Page URL and verify page is displayed', async () => {
            await loginPage.navigateToLoginPage();
            await loginPage.verifyLoginPageIsDisplayed();
        });
    };

    const loginWithCredentials = async (loginPage, email, password) => {
        await test.step(`Enter credentials and click on Login Button (Email: ${email})`, async () => {
            await loginPage.setEmail(email);
            await loginPage.setPassword(password);
            await loginPage.clickOnLoginButton();
        });
    };

    test('EE-321 EE-365 EE-390 Valid Login Test @ValidLogin', async ({ loginPage, otpPage, dashboardPage }) => {
        await navigateAndVerifyLoginPage(loginPage);

        await test.step('Check Login Button is Disabled by default', async () => {
            await loginPage.checkDimmedLoginButton();
        });

        await loginWithCredentials(loginPage, userCredentials.ValidEmail, userCredentials.ValidPassword);

        await test.step('Enter Valid OTP on OTP Page', async () => {
            await otpPage.verifyOtpPageIsDisplayed();
            await otpPage.setOtp(userCredentials.ValidOTP);
        });

        await test.step('Verify Dashboard Page is Displayed', async () => {
            await dashboardPage.verifyDashboardPageIsDisplayed();
        });
    });

    test('EE-386 Invalid Login Test @InvalidLogin', async ({ loginPage }) => {
        await navigateAndVerifyLoginPage(loginPage);

        await loginWithCredentials(loginPage, userCredentials.InvalidEmail, userCredentials.InvalidPassword);

        await test.step('Check invalid credentials error is displayed', async () => {
            await loginPage.checkInvalidCredentialsError();
        });
    });

    test('EE-380 Forgot Password link @ForgotPassword', async ({ loginPage, forgotPasswordPage }) => {
        await navigateAndVerifyLoginPage(loginPage);

        await test.step('Click on Forgot Password and submit email', async () => {
            await loginPage.verifyForgotPasswordLinkIsVisible();
            await loginPage.clickOnForgotPasswordLink();
            await loginPage.page.waitForLoadState('networkidle');

            await forgotPasswordPage.verifyForgotPasswordPageIsDisplayed();
            await forgotPasswordPage.setEmail(userCredentials.ValidEmail);
            await forgotPasswordPage.clickOnSubmitButton();
            await forgotPasswordPage.verifySuccessMessageIsDisplayed(userCredentials.ValidEmail);
        });
    });

    test('EE-370 Wrong OTP input @WrongOTP', async ({ loginPage, otpPage }) => {
        await navigateAndVerifyLoginPage(loginPage);

        await test.step('Check Login Button is Disabled by default', async () => {
            await loginPage.checkDimmedLoginButton();
        });

        await loginWithCredentials(loginPage, userCredentials.ValidEmail, userCredentials.ValidPassword);

        await test.step('Enter Invalid OTP and verify error message', async () => {
            await otpPage.verifyOtpPageIsDisplayed();
            await otpPage.setOtp(userCredentials.InvalidOTP);
            await otpPage.checkInvalidOtpError();
        });
    });

    test('EE-395 Locked Account after multiple wrong OTP attempts @LockedAccount', async ({ loginPage, otpPage }) => {
        await navigateAndVerifyLoginPage(loginPage);
        await loginWithCredentials(loginPage, userCredentials.ValidEmail, userCredentials.ValidPassword);

        await test.step('Enter Invalid OTP multiple times to lock account and verify locked account message', async () => {
            await otpPage.verifyOtpPageIsDisplayed();
            for (let attempt = 0; attempt < 3; attempt++) {
                await otpPage.setOtp(userCredentials.InvalidOTP);
            }
            await otpPage.checkLockedAccountError();
        });
    });
});