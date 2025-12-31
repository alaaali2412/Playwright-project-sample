import { test } from '../src/pages/setup/setupTest';
import userCredenials from '../src/testData/Cashflow/userCredentials'
import mmsCredentials from '../src/testData/Pay/MMS/mmsCredentials';
import cpCredentials from '../src/testData/Pay/CP/cpCredentials';
import { RandomDataGenerator } from '../src/utils/RandomDataGenerator'
import { ApiLogin } from '../src/API/apiLogin'
import { addWhitelist } from '../src/API/addWhitelist';

let businessName: string;
let ownerEmail: string;
let contactEmail: string;
let loginToken: string;
let f5AccountNumber: string;
f5AccountNumber = RandomDataGenerator.generateRandomNumber(6);

test.describe('SSO login @SSOFeature', () => {
    test.describe.configure({ mode: 'serial' });
    test.beforeEach(async ({ pom }) => {

        await test.step('Navigate to MMS login Page URL', async () => {
            await pom.mmsLoginPage.navigateToLoginPage();
        });

        await test.step('Login to MMS with valid credentials', async () => {
            await pom.mmsLoginPage.setEmail(mmsCredentials.loginEmail);
            await pom.mmsLoginPage.setPassword(mmsCredentials.loginPassword);
            await pom.mmsLoginPage.clickOnLoginButton();
        });

        await test.step('Verify MMS OTP page is displayed', async () => {
            await pom.mmsOtpPage.verifyMMSOtpPageIsDisplayed();
        });

        await test.step('Enter MMS OTP code', async () => {
            await pom.mmsOtpPage.enterOtpCode(mmsCredentials.loginOtp);
        });

        await test.step('Click on Add new Merchant Button', async () => {
            await pom.mmsMerchantListingPage.clickOnAddMerchantButton();
        });

    });

    test('EE-1298, EE-1304, EE-1305, EE-1361, EE-1319, Verify SSO login flow for a pay owner and invited user with whitelisted f5 account number',
        async ({ pom }) => {

            businessName = 'Whitelisted Cashflow Auto ' + RandomDataGenerator.generateRandomFirstName() + RandomDataGenerator.generateRandomNumber(4);
            ownerEmail = "owner-" + RandomDataGenerator.generateRandomFirstName().toLowerCase() + RandomDataGenerator.generateRandomNumber(5) + '@maildrop.cc';
            contactEmail = "contact-" + RandomDataGenerator.generateRandomFirstName().toLowerCase() + RandomDataGenerator.generateRandomNumber(5) + '@maildrop.cc';

            await test.step('Create merchant with valid data', async () => {
                await pom.mmsMerchantListingPage.setBusinessName(businessName);
                await pom.mmsMerchantListingPage.selectBusinessType('Freelancer');
                await pom.mmsMerchantListingPage.setUNN(7 + RandomDataGenerator.generateRandomNumber(9));
                await pom.mmsMerchantListingPage.clickOnSaveButton();
                await pom.mmsMerchantListingPage.verifyMerchantIsAddedSuccessfully();
            });

            await test.step('Verify merchant details page is displayed', async () => {
                await pom.mmsMerchantDetailsPage.verifyBusinessNameIsDisplayed(businessName);
            });

            await test.step('Update merchant F5 account number', async () => {
                await pom.mmsMerchantDetailsPage.clickOnUpdateMerchantInformationButton();
                await pom.mmsMerchantDetailsPage.setF5AccountNumber(f5AccountNumber);
                await pom.mmsMerchantListingPage.clickOnSaveButton();
                await pom.mmsMerchantDetailsPage.verifyMerchantInformationIsUpdatedSuccessfully();
            });

            await test.step('Click on update personal nnformation button', async () => {
                await pom.mmsMerchantDetailsPage.clickOnUpdatePersonalInformationButton();
            });

            await test.step('Add owner and contact personal information', async () => {
                await pom.mmsMerchantDetailsPage.setOwnerFullName(RandomDataGenerator.generateRandomFirstName() + ' Cashflow Owner');
                await pom.mmsMerchantDetailsPage.setOwnerEmailAddress(ownerEmail);
                await pom.mmsMerchantDetailsPage.setOwnerMobileNumber('50' + RandomDataGenerator.generateRandomNumber(7));
                await pom.mmsMerchantDetailsPage.setOwnerNationalID(mmsCredentials.ownerNationalID);
                await pom.mmsMerchantDetailsPage.setContactName(RandomDataGenerator.generateRandomFirstName() + ' Cashflow Contact');
                await pom.mmsMerchantDetailsPage.setContactEmail(contactEmail);
                await pom.mmsMerchantDetailsPage.setContactMobileNumber('50' + RandomDataGenerator.generateRandomNumber(7));
                await pom.mmsMerchantDetailsPage.setContactNationalID(mmsCredentials.contactNationalID);
                await pom.mmsMerchantListingPage.clickOnSaveButton();
                await pom.mmsMerchantDetailsPage.verifyMerchantInformationIsUpdatedSuccessfully();
            });

            await test.step('Navigate to merchant users page', async () => {
                await pom.mmsMerchantUsersPage.navigateToMerchantUsersPage();
            });

            await test.step('Filter by owner email', async () => {
                await pom.mmsMerchantUsersPage.clickOnFilterButton();
                await pom.mmsMerchantUsersPage.setEmailFilter(ownerEmail);
                await pom.mmsMerchantUsersPage.clickOnApplyButton();
            });

            await test.step('Enable owner email', async () => {
                await pom.mmsMerchantUsersPage.clickOnThreeDotsMenuButton(ownerEmail);
                await pom.mmsMerchantUsersPage.clickOnEnableButton();
                await pom.mmsMerchantUsersPage.clickOnYesConfirmationButton();
                await pom.mmsMerchantUsersPage.verifyOwnerIsEnabled();
            });

            await test.step('Request to reset owner password', async () => {
                await pom.mmsMerchantUsersPage.clickOnThreeDotsMenuButton(ownerEmail);
                await pom.mmsMerchantUsersPage.clickOnResetPasswordButton();
                await pom.mmsMerchantUsersPage.clickOnYesConfirmationButton();
                await pom.mmsMerchantUsersPage.verifyOwnerPasswordIsUpdated();
            });

            await test.step('Filter by contact email', async () => {
                await pom.mmsMerchantUsersPage.clickOnFilterButton();
                await pom.mmsMerchantUsersPage.setEmailFilter(contactEmail);
                await pom.mmsMerchantUsersPage.clickOnApplyButton();
            });

            await test.step('Enable contact email', async () => {
                await pom.mmsMerchantUsersPage.clickOnThreeDotsMenuButton(contactEmail);
                await pom.mmsMerchantUsersPage.clickOnEnableButton();
                await pom.mmsMerchantUsersPage.clickOnYesConfirmationButton();
                await pom.mmsMerchantUsersPage.verifyOwnerIsEnabled();
            });

            await test.step('Request to reset owner password', async () => {
                await pom.mmsMerchantUsersPage.clickOnThreeDotsMenuButton(contactEmail);
                await pom.mmsMerchantUsersPage.clickOnResetPasswordButton();
                await pom.mmsMerchantUsersPage.clickOnYesConfirmationButton();
                await pom.mmsMerchantUsersPage.verifyOwnerPasswordIsUpdated();
            });

            await test.step('Navigate to maildrop owner mailbox', async () => {
                await pom.tempMailDropMailboxPage.gotoTempMailbox(ownerEmail);
            });

            await test.step('Verify that reset password email is received successfully', async () => {
                await pom.tempMailDropMailboxPage.reloadInboxUntilEmailIsReceived(ownerEmail);
                await pom.tempMailDropMailboxPage.verifyResetPasswordEmailIsReceived('Reset Your Password');
            });

            await test.step('Click on owner reset password link in the email body and reset password', async () => {
                await pom.switchToNewTab(async () => {
                    await pom.tempMailDropMailboxPage.clickOnEmailBodyButton();
                });
                await pom.cpResetPasswordPage.setEmail(ownerEmail);
                await pom.cpResetPasswordPage.setNewPassword(cpCredentials.newPassword);
                await pom.cpResetPasswordPage.setConfirmNewPassword(cpCredentials.newPassword);
                await pom.cpResetPasswordPage.clickOnSubmitButton();
                await pom.cpResetPasswordPage.verifyResetPasswordPageIsDisplayed();
                await pom.closeCurrentTabAndSwitchBack();            
            });

            await test.step('Navigate to maildrop contact mailbox', async () => {
                await pom.tempMailDropMailboxPage.gotoTempMailbox(contactEmail);
            });

            await test.step('Verify that reset password email is received successfully', async () => {
                await pom.tempMailDropMailboxPage.reloadInboxUntilEmailIsReceived(contactEmail);
                await pom.tempMailDropMailboxPage.verifyResetPasswordEmailIsReceived('Reset Your Password');
            });

            await test.step('Click on contact reset password link in the email body and reset password', async () => {
                await pom.switchToNewTab(async () => {
                    await pom.tempMailDropMailboxPage.clickOnEmailBodyButton();
                });
                await pom.cpResetPasswordPage.setEmail(contactEmail);
                await pom.cpResetPasswordPage.setNewPassword(cpCredentials.newPassword);
                await pom.cpResetPasswordPage.setConfirmNewPassword(cpCredentials.newPassword);
                await pom.cpResetPasswordPage.clickOnSubmitButton();
                await pom.cpResetPasswordPage.verifyResetPasswordPageIsDisplayed();
                await pom.closeCurrentTabAndSwitchBack();
            });

            await test.step('Whitelist f5 account number in cashflow', async () => {
                const apiLogin = new ApiLogin(pom.mmsLoginPage.page.request);
                loginToken = await apiLogin.loginWithEmailEndpoint(userCredenials.ValidEmail);
                const whitelistAdd = new addWhitelist(pom.mmsLoginPage.page.request);
                await whitelistAdd.addWhitelist(f5AccountNumber, loginToken);
            });

            await test.step('Navigate to cashflow login Page URL and click on sign in with pay', async () => {
                await pom.loginPage.navigateToLoginPage();
                await pom.loginPage.verifyLoginPageIsDisplayed();
                await pom.loginPage.clickLoginWithPayButton();
            });

            await test.step('Add Customer Portal credentials', async () => {
                await pom.cpLoginPage.login(ownerEmail, cpCredentials.newPassword);
            });

            await test.step('Add Customer Portal OTP', async () => {
                await pom.cpOtpPage.verifyOtpTextTitleIsDisplayed();
                await pom.cpOtpPage.setOtp(cpCredentials.loginOtp);
            });

            await test.step('Add Customer Portal mobile number', async () => {
                await pom.cpMobileRegistrationPage.verifyMobileRegistrationPageIsDisplayed();
                await pom.cpMobileRegistrationPage.setMobileNumber('50' + RandomDataGenerator.generateRandomNumber(7));
                await pom.cpMobileRegistrationPage.clickOnSendOtpCodeButton();
            });

            await test.step('Add Customer Portal OTP', async () => {
                await pom.cpOtpPage.verifyOtpTextTitleIsDisplayed();
                await pom.cpOtpPage.setOtp(cpCredentials.loginOtp);
            });

            await test.step('Authorize SSO login request', async () => {
                await pom.authorizationSsoPage.verifyAuthorizationPageIsDisplayed();
                await pom.authorizationSsoPage.clickOnAuthorizeButton();
                await pom.authorizationSsoPage.waitForAuthorizationToBeCompleted();
            });

            await test.step('Verify dashboard is displayed and click on settings page', async () => {
                await pom.dashboardPage.verifyDashboardPageIsDisplayed();
                await pom.sidebarPage.navigateToSettings();
            });

            await test.step('Verify created user has admin and owner badge', async () => {
                await pom.membersListingPage.verifyOwnerHasOwnerAndAdminBadge();
            });

            await test.step('Navigate to Roles page and verify admin role is added', async () => {
                await pom.teamMenu.navigateToRolesPage();
                await pom.rolesPage.verifyAdminRoleIsAdded();
            });

            await test.step('Click on add new member button', async () => {
                await pom.teamMenu.navigateToMembersPage();
                await pom.membersListingPage.clickOnAddNewMemberButton();
            });

            await test.step('Add pay contact user information and invite him', async () => {
                await pom.addMemberPage.verifyAddMemberPageIsDisplayed();
                await pom.addMemberPage.setEmailInputField(contactEmail);
                await pom.addMemberPage.selectFirstRoleCheckbox();
                await pom.addMemberPage.clickOnSendInviteButton();
                await pom.addMemberPage.verifyMemberInvitedSuccessfullyToastMessageIsDisplayed();
            });

            await test.step('Logout from cashflow and pay', async () => {
                await pom.sidebarPage.clickOnLogoutButton();
                await pom.loginPage.verifyLoginPageIsDisplayed();
                await pom.cpLoginPage.logoutInCP();
                await pom.cpLoginPage.verifyCPLoginPageIsDisplayed();
            });

            await test.step('Navigate to cashflow mailbox', async () => {
                await pom.mailpitMailbox.navigateToMailpitMailbox();
                await pom.mailpitMailbox.verifyMailpitMailboxPageIsDisplayed();
            });
    
            await test.step('Verify that member invitation email is received successfully', async () => {
                await pom.mailpitMailbox.searchForEmailInMailpitMailbox(contactEmail);
                await pom.mailpitMailbox.reloadInboxUntilEmailIsReceived(contactEmail);
                await pom.mailpitMailbox.verifyEmailIsReceivedInMailpitMailbox('Welcome to Foodics Bank!')
                await pom.mailpitMailbox.clickOnFirstEmailInMailbox();
            });
    
            await test.step('Open email body and click on activate account button', async () => {
                await pom.switchToNewTab(async () => {
                    await pom.mailpitMailbox.clickOnEmailBodyButton();
                });
            });
    
            await test.step('verifiy member activation page is displayed with invited email', async () => {
                await pom.activationMemberPage.verifyActivationMemberPageIsDisplayed();
                await pom.activationMemberPage.verifyInvitedEmailIsDisplayedInHeader(contactEmail);
            });
    
            await test.step('Click on sign in with pay button', async () => {
                await pom.loginPage.clickLoginWithPayButton();
            });

            await test.step('Add Customer Portal credentials', async () => {
                await pom.cpLoginPage.login(contactEmail, cpCredentials.newPassword);
            });

            await test.step('Add Customer Portal OTP', async () => {
                await pom.cpOtpPage.verifyOtpTextTitleIsDisplayed();
                await pom.cpOtpPage.setOtp(cpCredentials.loginOtp);
            });

            await test.step('Add Customer Portal mobile number', async () => {
                await pom.cpMobileRegistrationPage.verifyMobileRegistrationPageIsDisplayed();
                await pom.cpMobileRegistrationPage.setMobileNumber('50' + RandomDataGenerator.generateRandomNumber(7));
                await pom.cpMobileRegistrationPage.clickOnSendOtpCodeButton();
            });

            await test.step('Add Customer Portal OTP', async () => {
                await pom.cpOtpPage.verifyOtpTextTitleIsDisplayed();
                await pom.cpOtpPage.setOtp(cpCredentials.loginOtp);
            });

            await test.step('Authorize SSO login request', async () => {
                await pom.authorizationSsoPage.verifyAuthorizationPageIsDisplayed();
                await pom.authorizationSsoPage.clickOnAuthorizeButton();
                await pom.authorizationSsoPage.clickOnAuthorizeButton();
                await pom.authorizationSsoPage.waitForAuthorizationToBeCompleted();
            });

            await test.step('Verify dashboard is displayed and click on settings page', async () => {
                await pom.dashboardPage.verifyDashboardPageIsDisplayed();
                await pom.sidebarPage.navigateToSettings();
            });
        });

    test('EE-1362, Verify user is directed to a holding page when f5 account number is not whitelisted', async ({ pom }) => {
        businessName = 'NonWhitelisted Cashflow Auto ' + RandomDataGenerator.generateRandomFirstName() + RandomDataGenerator.generateRandomNumber(4);
        ownerEmail = RandomDataGenerator.generateRandomFirstName().toLowerCase() + RandomDataGenerator.generateRandomNumber(5) + '@maildrop.cc';

        await test.step('Create merchant with valid data', async () => {
            await pom.mmsMerchantListingPage.setBusinessName(businessName);
            await pom.mmsMerchantListingPage.selectBusinessType('Freelancer');
            await pom.mmsMerchantListingPage.setUNN(7 + RandomDataGenerator.generateRandomNumber(9));
            await pom.mmsMerchantListingPage.clickOnSaveButton();
        });

        await test.step('Verify merchant details page is displayed', async () => {
            await pom.mmsMerchantDetailsPage.verifyBusinessNameIsDisplayed(businessName);
        });

        await test.step('Click on update personal nnformation button', async () => {
            await pom.mmsMerchantDetailsPage.clickOnUpdatePersonalInformationButton();
        });

        await test.step('Add owner details data', async () => {
            await pom.mmsMerchantDetailsPage.setOwnerFullName('Cashflow Owner ' + RandomDataGenerator.generateRandomFirstName());
            await pom.mmsMerchantDetailsPage.setOwnerEmailAddress(ownerEmail);
            await pom.mmsMerchantDetailsPage.setOwnerMobileNumber('50' + RandomDataGenerator.generateRandomNumber(7));
            await pom.mmsMerchantDetailsPage.setOwnerNationalID(mmsCredentials.ownerNationalID);
            await pom.mmsMerchantDetailsPage.clickOnOwnerIsContactPerson();
            await pom.mmsMerchantListingPage.clickOnSaveButton();
        });

        await test.step('Navigate to merchant users page', async () => {
            await pom.mmsMerchantUsersPage.navigateToMerchantUsersPage();
        });

        await test.step('Filter by owner email', async () => {
            await pom.mmsMerchantUsersPage.clickOnFilterButton();
            await pom.mmsMerchantUsersPage.setEmailFilter(ownerEmail);
            await pom.mmsMerchantUsersPage.clickOnApplyButton();
        });

        await test.step('Enable owner email', async () => {
            await pom.mmsMerchantUsersPage.clickOnThreeDotsMenuButton(ownerEmail);
            await pom.mmsMerchantUsersPage.clickOnEnableButton();
            await pom.mmsMerchantUsersPage.clickOnYesConfirmationButton();
            await pom.mmsMerchantUsersPage.verifyOwnerIsEnabled();
        });

        await test.step('Request to reset owner password', async () => {
            await pom.mmsMerchantUsersPage.clickOnThreeDotsMenuButton(ownerEmail);
            await pom.mmsMerchantUsersPage.clickOnResetPasswordButton();
            await pom.mmsMerchantUsersPage.clickOnYesConfirmationButton();
            await pom.mmsMerchantUsersPage.verifyOwnerPasswordIsUpdated();
        });

        await test.step('Navigate to maildrop mailbox', async () => {
            await pom.tempMailDropMailboxPage.gotoTempMailbox(ownerEmail);
        });

        await test.step('Verify that reset password email is received successfully', async () => {
            await pom.tempMailDropMailboxPage.reloadInboxUntilEmailIsReceived(ownerEmail);
            await pom.tempMailDropMailboxPage.verifyResetPasswordEmailIsReceived('Reset Your Password');
        });

        await test.step('Click on reset password link in the email body and reset password', async () => {
            await pom.switchToNewTab(async () => {
                await pom.tempMailDropMailboxPage.clickOnEmailBodyButton();
            });
            await pom.cpResetPasswordPage.setEmail(ownerEmail);
            await pom.cpResetPasswordPage.setNewPassword(cpCredentials.newPassword);
            await pom.cpResetPasswordPage.setConfirmNewPassword(cpCredentials.newPassword);
            await pom.cpResetPasswordPage.clickOnSubmitButton();
            await pom.cpResetPasswordPage.verifyResetPasswordPageIsDisplayed();
            await pom.closeCurrentTabAndSwitchBack();
        });

        await test.step('Navigate to cashflow login Page URL and click on sign in with pay', async () => {
            await pom.loginPage.navigateToLoginPage();
            await pom.loginPage.verifyLoginPageIsDisplayed();
            await pom.loginPage.clickLoginWithPayButton();
        });

        await test.step('Add Customer Portal credentials', async () => {
            await pom.cpLoginPage.login(ownerEmail, cpCredentials.newPassword);
        });

        await test.step('Add Customer Portal OTP', async () => {
            await pom.cpOtpPage.verifyOtpTextTitleIsDisplayed();
            await pom.cpOtpPage.setOtp(cpCredentials.loginOtp);
        });

        await test.step('Add Customer Portal mobile number', async () => {
            await pom.cpMobileRegistrationPage.verifyMobileRegistrationPageIsDisplayed();
            await pom.cpMobileRegistrationPage.setMobileNumber('50' + RandomDataGenerator.generateRandomNumber(7));
            await pom.cpMobileRegistrationPage.clickOnSendOtpCodeButton();
        });

        await test.step('Add Customer Portal OTP', async () => {
            await pom.cpOtpPage.verifyOtpTextTitleIsDisplayed();
            await pom.cpOtpPage.setOtp(cpCredentials.loginOtp);
        });

        await test.step('Authorize SSO login request', async () => {
            await pom.authorizationSsoPage.verifyAuthorizationPageIsDisplayed();
            await pom.authorizationSsoPage.clickOnAuthorizeButton();
        });

        await test.step('Verify non whitelisted holding page is displayed', async () => {
            await pom.nonWhitelistedBusinessPage.verifyNonWhitelistedPageIsDisplayed();
        });

    });
});