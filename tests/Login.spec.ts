import { test } from '../src/pages/setup/setupTest';
import userCredentials from '../src/testData/Cashflow/userCredentials';

test.describe('@loginPage Login Tests @LoginFeature', () => {

    test('EE-321 EE-365 EE-390 Valid Login Test @ValidLogin', async ({ pom}) => {
        await test.step('Verify navigation to Login Page', async () => {
            await pom.loginPage.verifyLoginPageIsDisplayed();
        });

        await test.step('Check Login Button is Disabled by default', async () => {
            await pom.loginPage.checkDimmedLoginButton();
        });

        await test.step('Login with valid credentials and verify OTP page displayed', async () => {
            await pom.loginPage.loginWithCredentials(pom.loginPage, userCredentials.ValidEmail, userCredentials.ValidPassword);
            await pom.otpPage.verifyOtpPageIsDisplayed();
        });

        await test.step('Enter Valid OTP on OTP page', async () => {

            await pom.otpPage.setOtp(userCredentials.ValidOTP);
        });

        await test.step('change language on Dashboard page', async () => {
            await pom.sidebarPage.switchPageLanguage();
        });

        await test.step('Verify Dashboard Page is Displayed', async () => {
            await pom.dashboardPage.verifyDashboardPageIsDisplayed();
        });

        await test.step('Save Storage State after successful login', async () => {
            await pom.loginPage.saveStorageState();
        });
        
    });

    test('EE-386 Invalid Login Test @InvalidLogin', async ({ pom }) => {
        test.step('Attempt login with invalid credentials', async () => {
            await pom.loginPage.loginWithCredentials(pom.loginPage, userCredentials.InvalidEmail, userCredentials.InvalidPassword);
        });

        await test.step('Check invalid credentials error is displayed', async () => {
            await pom.loginPage.checkInvalidCredentialsError();
        });
    });

    test('EE-380 Forgot Password link @ForgotPassword', async ({ pom }) => {
        await test.step('Click on Forgot Password link and verify it is visible', async () => {
            await pom.loginPage.verifyForgotPasswordLinkIsVisible();
            await pom.loginPage.clickOnForgotPasswordLink();
            await pom.forgotPasswordPage.verifyForgotPasswordPageIsDisplayed();
        });

        await test.step('Submit email for password reset', async () => {
            await pom.forgotPasswordPage.setEmail(userCredentials.ValidEmail);
            await pom.forgotPasswordPage.clickOnSubmitButton();
        });

        await test.step('Verify success message is displayed', async () => {
            await pom.forgotPasswordPage.verifySuccessMessageIsDisplayed(userCredentials.ValidEmail);
        });
    });

    test('EE-370 Wrong OTP input @WrongOTP', async ({ pom }) => {
        await test.step('Check Login Button is Disabled by default', async () => {
            await pom.loginPage.checkDimmedLoginButton();
        });

        await test.step('Login with valid credentials and verify OTP page displayed', async () => {
            await pom.loginPage.loginWithCredentials(pom.loginPage, userCredentials.lockedEmail, userCredentials.lockedPassword);
            await pom.otpPage.verifyOtpPageIsDisplayed();
        });

        await test.step('Enter Invalid OTP', async () => {
            await pom.otpPage.setOtp(userCredentials.InvalidOTP);
        });

        await test.step('Verify invalid OTP error message is displayed', async () => {
            await pom.otpPage.checkInvalidOtpError();
        });
    });

    test('EE-395 Locked Account after multiple wrong OTP attempts @LockedAccount', async ({ pom }) => {
        await test.step('login with valid credentials', async () => {
            await pom.loginPage.loginWithCredentials(pom.loginPage, userCredentials.lockedEmail, userCredentials.lockedPassword);
        });

        await test.step('Enter Invalid OTP multiple times to lock account and verify locked account message', async () => {
            await pom.otpPage.verifyOtpPageIsDisplayed();
            for (let attempt = 0; attempt < 3; attempt++) {
                await pom.otpPage.setOtp(userCredentials.InvalidOTP);
            }
        });

        await test.step('Check locked account error is displayed', async () => {
            await pom.otpPage.checkLockedAccountError();
        });
    });
});