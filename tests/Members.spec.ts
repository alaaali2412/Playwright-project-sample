import { test } from '../src/pages/setup/setupTest';
import { RandomDataGenerator } from '../src/utils/RandomDataGenerator';
import memberData from '../src/testData/Cashflow/memberData';
import userCredentials from '../src/testData/Cashflow/userCredentials';
import { t } from '../src/utils/translation';

let memberEmail: string;
let memberName: string;

test.describe('Members Tests @MembersFeature', () => {

    test.use({ storageState: 'auth/login.json' });

    test.beforeEach(async ({ pom }) => {

        await test.step('change language on Dashboard page', async () => {
            //remove this line after finalizing the test
            //await pom.loginPage.saveStorageState()
            await pom.sidebarPage.switchPageLanguage();
        });

        await test.step('Verify Dashboard Page is Displayed', async () => {
            await pom.dashboardPage.verifyDashboardPageIsDisplayed();
        });
        await test.step('Navigate to settings page', async () => {
            await pom.sidebarPage.navigateToSettings();
        });
        await test.step('Verify settings and members page are displayed', async () => {
            await pom.settingsSideBarMenu.verifySettingsPageIsDisplayed();
            await pom.membersListingPage.waitInvisibilityOfMemberSkeletonLoading();
        });
    });

    test('EE-3093, EE-408, Verify add new member and accepting invitation from email successfully', async ({ pom }) => {

        memberEmail = "auto-member" + RandomDataGenerator.generateRandomFirstName().toLowerCase() + RandomDataGenerator.generateRandomNumber(5) + '@foodics.com';
        memberName = RandomDataGenerator.generateRandomFirstName() + ' ' + RandomDataGenerator.generateRandomLastName();

        await test.step('Click on add new member button', async () => {
            await pom.membersListingPage.clickOnAddNewMemberButton();
        });

        await test.step('Add new member details and invite him', async () => {
            await pom.addMemberPage.verifyAddMemberPageIsDisplayed();
            await pom.addMemberPage.setEmailInputField(memberEmail);
            await pom.addMemberPage.selectFirstRoleCheckbox();
            await pom.addMemberPage.clickOnSendInviteButton();
            await pom.addMemberPage.verifyMemberInvitedSuccessfullyToastMessageIsDisplayed();
        });

        await test.step('Logout from cashflow', async () => {
            await pom.sidebarPage.clickOnLogoutButton();
            await pom.loginPage.verifyLoginPageIsDisplayed();
        });

        await test.step('Navigate to cashflow mailbox', async () => {
            await pom.mailpitMailbox.navigateToMailpitMailbox();
            await pom.mailpitMailbox.verifyMailpitMailboxPageIsDisplayed();
        });

        await test.step('Verify that member invitation email is received successfully', async () => {
            await pom.mailpitMailbox.searchForEmailInMailpitMailbox(memberEmail);
            await pom.mailpitMailbox.reloadInboxUntilEmailIsReceived(memberEmail);
            await pom.mailpitMailbox.verifyEmailIsReceivedInMailpitMailbox('Welcome to Foodics Bank!')
        });

        await test.step('Open email body and click on activate account button', async () => {
            await pom.mailpitMailbox.clickOnFirstEmailInMailbox();
            await pom.switchToNewTab(async () => {
                await pom.mailpitMailbox.clickOnEmailBodyButton();
            });
        });

        await test.step('Verifiy member activation page is displayed with invited email', async () => {
            await pom.activationMemberPage.verifyActivationMemberPageIsDisplayed();
            await pom.activationMemberPage.verifyInvitedEmailIsDisplayedInHeader(memberEmail);
        });

        await test.step('Add member details', async () => {
            await pom.activationMemberPage.setName(memberName)
            await pom.activationMemberPage.setPassword(memberData.newMemberPassword);
            await pom.activationMemberPage.setMobileNumber(memberData.newMemberMobileNumber);
            await pom.activationMemberPage.clickOnCreateAccountButton();
        });

        await test.step('Add valid OTP', async () => {
            await pom.activationMemberPage.verifyOtpPopupTitleIsDisplayed();
            await pom.activationMemberPage.setOtp(userCredentials.ValidOTP);
        });

        await test.step('Verify new member is created successfully.', async () => {
            await pom.accountCreatedPage.verifyMemberIsCreatedSuccessfully();
        });

        await test.step('Re-login as admin and save storage state after logout', async () => {
            await pom.loginPage.verifyLoginPageIsDisplayed();
            await pom.loginPage.checkDimmedLoginButton();
            await pom.loginPage.loginWithCredentials(pom.loginPage, userCredentials.ValidEmail, userCredentials.ValidPassword);
            await pom.otpPage.verifyOtpPageIsDisplayed();
            await pom.otpPage.setOtp(userCredentials.ValidOTP);
            await pom.dashboardPage.verifyDashboardPageIsDisplayed();
            await pom.loginPage.saveStorageState();

        });
    });

    test('EE-413, EE-439, Verify role details inside add member page', async ({ pom }) => {

        await test.step('Click on add new member button', async () => {
            await pom.membersListingPage.clickOnAddNewMemberButton();
        });

        await test.step('Verify role sub text is displayed on add member page', async () => {
            await pom.addMemberPage.verifyAddMemberPageIsDisplayed();
            await pom.addMemberPage.verifyRoleSubTextIsDisplayed();
        });

        await test.step('Click on admin role to verify its details', async () => {
            await pom.addMemberPage.clickOnFirstRoleInfoButton();
            await pom.addMemberPage.verifyAdminRoleNameTitleIsDisplayedInSidePanel();
        });
    });

    test.only('EE2411, Verify that view profile option appears for all members status', async ({ pom }) => {

        // test.step('click on All filter button', async () => {
        //     await pom.teamMenu.navigateToRolesPage();
        // });

        // // test.step('select active filter option', async () => {
        // //     await pom.membersListingPage.selectMemberFilterOptionByText(t('settings.members.activeFilterOption'));
        // // });
    });
});