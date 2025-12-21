import { test } from '../src/pages/Cashflow/pageObjectManager';
import userCredenials from '../src/testData/userCredentials'
import mmsData from '../src/testData/mmsData'
import { RandomDataGenerator } from '../src/utils/RandomDataGenerator'
import { CPResetPasswordPage } from '../src/pages/CustomerPortal/CPResetPasswordPage';
import { ApiLogin } from '../src/API/apiLogin'
import { addWhitelist } from '../src/API/addWhitelist';
import { LoginPage } from '../src/pages/Cashflow/loginPage';
import { CPLoginPage } from '../src/pages/CustomerPortal/CPLoginPage';
import { CPOtpPage } from '../src/pages/CustomerPortal/CPOtpPage';
import { CPMobileRegistrationPage } from '../src/pages/CustomerPortal/CPMobileRegistrationPage';
import { AuthorizationSsoPage } from '../src/pages/CustomerPortal/authorizationSSOPage';

let businessName: string;
businessName = 'Cashflow Automation ' + RandomDataGenerator.generateRandomFirstName() + RandomDataGenerator.generateRandomNumber(4);

let ownerEmail: string;
ownerEmail = RandomDataGenerator.generateRandomFirstName().toLowerCase() + RandomDataGenerator.generateRandomNumber(5) + '@maildrop.cc';
let loginToken: string;
let f5AccountNumber: string;
f5AccountNumber = RandomDataGenerator.generateRandomNumber(6);

let newTab;

test.describe('SSO login @SSOFeature', () => { 
    test.beforeEach(async ({}, testInfo) => {
        test.skip(testInfo.project.name !== 'chromium', 'SSO test is only run on chromium projects');
    });

    test('Login using SSO with a whitelisted f5 account number', async ({ mmsLoginPage, mmsOtpPage, mmsMerchantListingPage,
        mmsMerchantDetailsPage, mmsMerchantUsersPage, tempMailDropMailboxPage}) => {

        await test.step('Navigate to MMS login Page URL', async () => {
            await mmsLoginPage.navigateToLoginPage();
        });

        await test.step('Login to MMS with valid credentials', async () => {
            await mmsLoginPage.setEmail('n.jamal@foodics.com');
            await mmsLoginPage.setPassword('123456');
            await mmsLoginPage.clickOnLoginButton();
        });


        await test.step('Verify MMS OTP page is displayed', async () => {
            await mmsOtpPage.verifyMMSOtpPageIsDisplayed();
        });

        await test.step('Enter MMS OTP code', async () => {
            await mmsOtpPage.enterOtpCode(userCredenials.ValidOTP);
        });

        await test.step('Click on Add new Merchant Button', async () => {
            await mmsMerchantListingPage.clickOnAddMerchantButton();
        });

        await test.step('Create merchant with valid data', async () => {

            await mmsMerchantListingPage.setBusinessName(businessName);
            await mmsMerchantListingPage.selectBusinessType('Freelancer');
            await mmsMerchantListingPage.setUNN(7 + RandomDataGenerator.generateRandomNumber(9));
            await mmsMerchantListingPage.clickOnSaveButton();
        });

        await test.step('Verify merchant details page is displayed', async () => {
            await mmsMerchantDetailsPage.verifyBusinessNameIsDisplayed(businessName);
        });

        await test.step('Update merchant F5 account number', async () => {
            await mmsMerchantDetailsPage.clickOnUpdateMerchantInformationButton();
            await mmsMerchantDetailsPage.setF5AccountNumber(f5AccountNumber);
            await mmsMerchantListingPage.clickOnSaveButton();
            await mmsMerchantDetailsPage.verifyMerchantInformationIsUpdatedSuccessfully();
        });

        await test.step('Click on update personal nnformation button', async () => {
            await mmsMerchantDetailsPage.clickOnUpdatePersonalInformationButton();
        });

        await test.step('Add owner details data', async () => {
            await mmsMerchantDetailsPage.setOwnerFullName('Cashflow Owner ' + RandomDataGenerator.generateRandomFirstName());
            await mmsMerchantDetailsPage.setOwnerEmailAddress(ownerEmail);
            await mmsMerchantDetailsPage.setOwnerMobileNumber('50' + RandomDataGenerator.generateRandomNumber(7));
            await mmsMerchantDetailsPage.setOwnerNationalID(mmsData.ownerNationalID);
            await mmsMerchantDetailsPage.clickOnOwnerIsContactPerson();
            await mmsMerchantListingPage.clickOnSaveButton();
        });

        await test.step('Navigate to merchant users page', async () => {
            await mmsMerchantUsersPage.navigateToMerchantUsersPage();
        });

        await test.step('Filter by owner email', async () => {
            await mmsMerchantUsersPage.clickOnFilterButton();
            await mmsMerchantUsersPage.setEmailFilter(ownerEmail);
            await mmsMerchantUsersPage.clickOnApplyButton();
        });

        await test.step('Enable owner email', async () => {
            await mmsMerchantUsersPage.clickOnThreeDotsMenuButton(ownerEmail);
            await mmsMerchantUsersPage.clickOnEnableButton();
            await mmsMerchantUsersPage.clickOnYesConfirmationButton();
            await mmsMerchantUsersPage.verifyOwnerIsEnabled();
        });

        await test.step('Request to reset owner password', async () => {
            await mmsMerchantUsersPage.clickOnThreeDotsMenuButton(ownerEmail);
            await mmsMerchantUsersPage.clickOnResetPasswordButton();
            await mmsMerchantUsersPage.clickOnYesConfirmationButton();
            await mmsMerchantUsersPage.verifyOwnerPasswordIsUpdated();
        });

        await test.step('Navigate to maildrop mailbox', async () => {
            await tempMailDropMailboxPage.gotoTempMailbox(ownerEmail);
        });

        await test.step('Verify that reset password email is received successfully', async () => {
            await tempMailDropMailboxPage.reloadInboxUntilEmailIsReceived(ownerEmail);
            await tempMailDropMailboxPage.verifyResetPasswordEmailIsReceived('Reset Your Password');
        });

        await test.step('Click on reset password link in the email body and reset password', async () => {
            const newPagePromise = tempMailDropMailboxPage.page.context().waitForEvent('page');
            await tempMailDropMailboxPage.clickOnEmailBodyButton();
            newTab = await newPagePromise;
            const resetPasswordPage = new CPResetPasswordPage(newTab);
            await resetPasswordPage.setEmail(ownerEmail)
            await resetPasswordPage.setNewPassword(mmsData.cpNewPassword);
            await resetPasswordPage.setConfirmNewPassword(mmsData.cpNewPassword);
            await resetPasswordPage.clickOnSubmitButton();
            await resetPasswordPage.verifyResetPasswordPageIsDisplayed();

        });

        await test.step('Whitelist f5 account number in cashflow', async () => {
            const apiLogin = new ApiLogin(mmsLoginPage.page.request);
            loginToken = await apiLogin.loginWithEmailEndpoint(userCredenials.ValidEmail);
            const whitelistAdd = new addWhitelist(mmsLoginPage.page.request);
            await whitelistAdd.addWhitelist(f5AccountNumber, loginToken);
        });

        await test.step('Navigate to cashflow login Page URL and click on sign in with pay', async () => {
            const loginPage = new LoginPage(newTab);            
            await loginPage.navigateAndVerifyLoginPage();
            await loginPage.clickLoginWithPayButton();
        });

        await test.step('Add Customer Portal credentials', async () => {
            const cpLoginPage = new CPLoginPage(newTab);
            await cpLoginPage.login(ownerEmail, mmsData.cpNewPassword);
        });

        await test.step('Add Customer Portal OTP', async () => {
            const cpOtpPage = new CPOtpPage(newTab);
            await cpOtpPage.verifyOtpTextTitleIsDisplayed();
            await cpOtpPage.setOtp(userCredenials.ValidOTP);
        });

        await test.step('Add Customer Portal mobile number', async () => {
            const cpMobileRegistrationPage = new CPMobileRegistrationPage(newTab);
            await cpMobileRegistrationPage.verifyMobileRegistrationPageIsDisplayed();
            await cpMobileRegistrationPage.setMobileNumber('50' + RandomDataGenerator.generateRandomNumber(7));
            await cpMobileRegistrationPage.clickOnSendOtpCodeButton();
        });

        await test.step('Add Customer Portal OTP', async () => {
            const cpOtpPage = new CPOtpPage(newTab);
            await cpOtpPage.verifyOtpTextTitleIsDisplayed();
            await cpOtpPage.setOtp(userCredenials.ValidOTP);
        });

        await test.step('Authorize SSO login request', async () => { 
            const authorizationSsoPage = new AuthorizationSsoPage(newTab);
            await authorizationSsoPage.verifyAuthorizationPageIsDisplayed();
            await authorizationSsoPage.clickOnAuthorizeButton();
        });


    });

});