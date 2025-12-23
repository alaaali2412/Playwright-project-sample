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
import { NonWhitelistedBusinessPage } from '../src/pages/Cashflow/illustrationPages/nonWhitelistedBusinessPage';

let businessName: string;
let ownerEmail: string;
let contactEmail: string;
let loginToken: string;
let f5AccountNumber: string;
f5AccountNumber = RandomDataGenerator.generateRandomNumber(6);

let newTab;

test.describe('SSO login @SSOFeature', () => {
    test.describe.configure({ mode: 'serial' });
    test.beforeEach(async ({ }, testInfo) => {
        test.skip(testInfo.project.name !== 'chromium', 'SSO test is only run on chromium projects');
    });

    test.only('EE-1298, EE-1304, EE-1305, EE-1361, EE-1319, Verify SSO login flow for a pay owner and invited user with whitelisted f5 account number',
        async ({ mmsLoginPage, mmsOtpPage, mmsMerchantListingPage,
            mmsMerchantDetailsPage, mmsMerchantUsersPage, tempMailDropMailboxPage,
            loginPage, cpLoginPage, cpOtpPage, cpMobileRegistrationPage, authorizationSsoPage, dashboardPage,
        settingsPage, teamPage, rolesPage  }) => {

            businessName = 'Whitelisted Cashflow Auto ' + RandomDataGenerator.generateRandomFirstName() + RandomDataGenerator.generateRandomNumber(4);
            ownerEmail = "O" + RandomDataGenerator.generateRandomFirstName().toLowerCase() + RandomDataGenerator.generateRandomNumber(5) + '@maildrop.cc';
            contactEmail = "C" + RandomDataGenerator.generateRandomFirstName().toLowerCase() + RandomDataGenerator.generateRandomNumber(5) + '@maildrop.cc';
            await test.step('Navigate to MMS login Page URL', async () => {
                await mmsLoginPage.navigateToLoginPage();
            });

            await test.step('Login to MMS with valid credentials', async () => {
                await mmsLoginPage.setEmail(mmsData.mmsLoginEmail);
                await mmsLoginPage.setPassword(mmsData.mmsLoginPassword);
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
                await mmsMerchantListingPage.verifyMerchantIsAddedSuccessfully();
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

            await test.step('Add owner and contact personal information', async () => {
                await mmsMerchantDetailsPage.setOwnerFullName('Cashflow Owner ' + RandomDataGenerator.generateRandomFirstName());
                await mmsMerchantDetailsPage.setOwnerEmailAddress(ownerEmail);
                await mmsMerchantDetailsPage.setOwnerMobileNumber('50' + RandomDataGenerator.generateRandomNumber(7));
                await mmsMerchantDetailsPage.setOwnerNationalID(mmsData.ownerNationalID);
                await mmsMerchantDetailsPage.setContactName('Cashflow Contact ' + RandomDataGenerator.generateRandomFirstName());
                await mmsMerchantDetailsPage.setContactEmail(contactEmail);
                await mmsMerchantDetailsPage.setContactMobileNumber('50' + RandomDataGenerator.generateRandomNumber(7));
                await mmsMerchantDetailsPage.setContactNationalID(mmsData.contactNationalID);
                await mmsMerchantListingPage.clickOnSaveButton();
                await mmsMerchantDetailsPage.verifyMerchantInformationIsUpdatedSuccessfully();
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


            await test.step('Filter by contact email', async () => {
                await mmsMerchantUsersPage.clickOnFilterButton();
                await mmsMerchantUsersPage.setEmailFilter(contactEmail);
                await mmsMerchantUsersPage.clickOnApplyButton();
            });

            await test.step('Enable contact email', async () => {
                await mmsMerchantUsersPage.clickOnThreeDotsMenuButton(contactEmail);
                await mmsMerchantUsersPage.clickOnEnableButton();
                await mmsMerchantUsersPage.clickOnYesConfirmationButton();
                await mmsMerchantUsersPage.verifyOwnerIsEnabled();
            });

            await test.step('Request to reset owner password', async () => {
                await mmsMerchantUsersPage.clickOnThreeDotsMenuButton(contactEmail);
                await mmsMerchantUsersPage.clickOnResetPasswordButton();
                await mmsMerchantUsersPage.clickOnYesConfirmationButton();
                await mmsMerchantUsersPage.verifyOwnerPasswordIsUpdated();
            });


            await test.step('Navigate to maildrop owner mailbox', async () => {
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
                newTab.close();
            });

            await test.step('Navigate to maildrop contact mailbox', async () => {
                await tempMailDropMailboxPage.gotoTempMailbox(contactEmail);
            });

            await test.step('Verify that reset password email is received successfully', async () => {
                await tempMailDropMailboxPage.reloadInboxUntilEmailIsReceived(contactEmail);
                await tempMailDropMailboxPage.verifyResetPasswordEmailIsReceived('Reset Your Password');
            });

            await test.step('Click on reset password link in the email body and reset password', async () => {
                const newPagePromise = tempMailDropMailboxPage.page.context().waitForEvent('page');
                await tempMailDropMailboxPage.clickOnEmailBodyButton();
                newTab = await newPagePromise;
                const resetPasswordPage = new CPResetPasswordPage(newTab);
                await resetPasswordPage.setEmail(contactEmail)
                await resetPasswordPage.setNewPassword(mmsData.cpNewPassword);
                await resetPasswordPage.setConfirmNewPassword(mmsData.cpNewPassword);
                await resetPasswordPage.clickOnSubmitButton();
                await resetPasswordPage.verifyResetPasswordPageIsDisplayed();
                newTab.close();
            });

            await test.step('Whitelist f5 account number in cashflow', async () => {
                const apiLogin = new ApiLogin(mmsLoginPage.page.request);
                loginToken = await apiLogin.loginWithEmailEndpoint(userCredenials.ValidEmail);
                const whitelistAdd = new addWhitelist(mmsLoginPage.page.request);
                await whitelistAdd.addWhitelist(f5AccountNumber, loginToken);
            });

            await test.step('Navigate to cashflow login Page URL and click on sign in with pay', async () => {
                await loginPage.navigateAndVerifyLoginPage();
                await loginPage.clickLoginWithPayButton();
            });

            await test.step('Add Customer Portal credentials', async () => {
                await cpLoginPage.login(ownerEmail, mmsData.cpNewPassword);
            });

            await test.step('Add Customer Portal OTP', async () => {
                await cpOtpPage.verifyOtpTextTitleIsDisplayed();
                await cpOtpPage.setOtp(userCredenials.ValidOTP);
            });

            await test.step('Add Customer Portal mobile number', async () => {
                await cpMobileRegistrationPage.verifyMobileRegistrationPageIsDisplayed();
                await cpMobileRegistrationPage.setMobileNumber('50' + RandomDataGenerator.generateRandomNumber(7));
                await cpMobileRegistrationPage.clickOnSendOtpCodeButton();
            });

            await test.step('Add Customer Portal OTP', async () => {
                await cpOtpPage.verifyOtpTextTitleIsDisplayed();
                await cpOtpPage.setOtp(userCredenials.ValidOTP);
            });

            await test.step('Authorize SSO login request', async () => {
                await authorizationSsoPage.verifyAuthorizationPageIsDisplayed();
                await authorizationSsoPage.clickOnAuthorizeButton();
                await authorizationSsoPage.waitForAuthorizationToBeCompleted();
            });

            await test.step('Verify dashboard is displayed and click on settings page', async () => {
                await dashboardPage.verifyDashboardPageIsDisplayed();
                await dashboardPage.navigateToSettingsPage();
            });

            await test.step('Verify created user has admin and owner badge', async () => {
                await teamPage.verifyOwnerHasOwnerAndAdminBadge();
            });

            await test.step('Navigate to Roles page and verify admin role is added', async () => {
                await settingsPage.navigateToRolesPage();
                await rolesPage.verifyAdminRoleIsAdded();
            });

// await page.getByTestId('team-button-add').click();
// await page.getByRole('textbox', { name: 'name@business.com' }).click();
// await page.getByRole('textbox', { name: 'name@business.com' }).fill('cthora87498@maildrop.cc');
// await page.getByRole('textbox', { name: 'e.g. Islam Ahmed' }).click();
// await page.getByRole('textbox', { name: 'e.g. Islam Ahmed' }).fill('Cashflow Contact Era');
// await page.locator('.text-primary-300').first().click();
// await page.getByTestId('fdx-button').click();
// await expect(page.getByTestId('toast-item').getByRole('paragraph')).toContainText('Cashflow Contact Era has been invited');
// await page.getByTestId('nav-button-user-avatar').click();
// await page.getByTestId('nav-button-logout').click();
// await page.goto('https://cashflow-api-stg-01.foodics.dev/mailpit/');
// await page.getByRole('textbox', { name: 'Search' }).click();
// await page.getByRole('textbox', { name: 'Search' }).fill('cthora87498@maildrop.cc');
// await page.locator('form').getByRole('button').click();
// await page.getByRole('link', { name: 'Foodics Bank Team To:' }).click();
// await expect(page.getByRole('link', { name: 'Foodics Bank Team a minute' })).toBeVisible();
// const page1Promise = page.waitForEvent('popup');
//   await page.locator('#preview-html').contentFrame().getByRole('link', { name: 'Activate My Account' }).click();
//   const page1 = await page1Promise;
// await page1.getByRole('textbox', { name: 'Set a password' }).click();
// await page1.getByRole('textbox', { name: 'Set a password' }).press('CapsLock');
// await page1.getByRole('textbox', { name: 'Set a password' }).fill('Welcome@102203');
// await page1.getByRole('textbox', { name: '456 789 123' }).click();
// await page1.getByRole('textbox', { name: '456 789 123' }).fill('504994343');
// await page1.getByRole('button', { name: 'Sign in with Pay' }).click();

        });

    test('EE-1362, Verify user is directed to a holding page when f5 account number is not whitelisted', async ({ mmsLoginPage, mmsOtpPage, mmsMerchantListingPage,
        mmsMerchantDetailsPage, mmsMerchantUsersPage, tempMailDropMailboxPage }) => {
        businessName = 'NonWhitelisted Cashflow Auto ' + RandomDataGenerator.generateRandomFirstName() + RandomDataGenerator.generateRandomNumber(4);
        ownerEmail = RandomDataGenerator.generateRandomFirstName().toLowerCase() + RandomDataGenerator.generateRandomNumber(5) + '@maildrop.cc';

        await test.step('Navigate to MMS login Page URL', async () => {
            await mmsLoginPage.navigateToLoginPage();
        });

        await test.step('Login to MMS with valid credentials', async () => {
            await mmsLoginPage.setEmail(mmsData.mmsLoginEmail);
            await mmsLoginPage.setPassword(mmsData.mmsLoginPassword);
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

        await test.step('Verify non whitelisted holding page is displayed', async () => {
            const nonWhitelistedBusinessPage = new NonWhitelistedBusinessPage(newTab);
            await nonWhitelistedBusinessPage.verifyNonWhitelistedPageIsDisplayed();
        });

    });


});