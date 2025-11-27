// import { test as setup } from '../src/pages/pageObjectManager'
// import userCredenials from '../src/testData/userCredentials'


// setup('Save Login Session Data', async ({ loginPage, otpPage, page }) => {

//     await setup.step('Navigate to Login Page URL', async () => {
//         await loginPage.navigateToLoginPage();
//     });
//     await setup.step('Verify Login Page is Displayed', async () => {
//         await loginPage.verifyLoginPageIsDisplayed();
//     });

//     await setup.step('Enter Valid Credentials', async () => {
//         await loginPage.setEmail(userCredenials.ValidEmail);
//         await loginPage.setPassword(userCredenials.ValidPassword);
//     });
//     await setup.step('Click on Login Button', async () => {
//         await loginPage.clickOnLoginButton();
//     });

//     await setup.step('Verify OTP Page is Displayed', async () => {
//         await otpPage.verifyOtpPageIsDisplayed();
//     });

//     await setup.step('Add Valid OTP', async () => {
//         await otpPage.setOtp(userCredenials.ValidOTP);
//     });
//     await setup.step('Save login state to storage', async () => {
//         await page.context().storageState({ path: 'auth/login.json' });
//     });

// });
