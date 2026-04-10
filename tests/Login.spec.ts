import { test } from '../src/pages/setup/setupTest';
import userCredentials from '../src/testData/fixtures/userCredentials';

test.describe('@loginPage Login Tests @LoginFeature', () => {

    test('Valid Login Test @ValidLogin', async ({ pom }) => {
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

    test('Invalid Login Test @InvalidLogin', async ({ pom }) => {
        await test.step('Attempt login with invalid credentials', async () => {
            await pom.loginPage.loginWithCredentials(pom.loginPage, userCredentials.InvalidEmail, userCredentials.InvalidPassword);
        });

        await test.step('Check invalid credentials error is displayed', async () => {
            await pom.loginPage.checkInvalidCredentialsError();
        });
    });

    test('Forgot Password link @ForgotPassword', async ({ pom }) => {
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

    test('Wrong OTP input @WrongOTP', async ({ pom }) => {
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

    test('Locked Account after multiple wrong OTP attempts @LockedAccount', async ({ pom }) => {
        await test.step('login with valid credentials', async () => {
            await pom.loginPage.loginWithCredentials(pom.loginPage, userCredentials.lockedEmail, userCredentials.lockedPassword);
        });

        await test.step('Enter Invalid OTP multiple times to lock account and verify locked account message', async () => {
            await pom.otpPage.verifyOtpPageIsDisplayed();
            const wrongOtps = ['101010', '202020', '303030', '404040', '505050', '606060', '707070', '808080', '909090', '111111'];
            for (let attempt = 0; attempt < wrongOtps.length; attempt++) {
                await pom.otpPage.setOtp(wrongOtps[attempt]);
                const isLocked = await pom.otpPage.isLockedErrorDisplayed();
                if (isLocked) break;
            }
        });

        await test.step('Check locked account error is displayed', async () => {
            await pom.otpPage.checkLockedAccountError();
        });
    });
});