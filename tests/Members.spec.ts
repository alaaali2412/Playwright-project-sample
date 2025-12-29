import { test } from '../src/pages/setup/setupTest';
import { RandomDataGenerator } from '../src/utils/RandomDataGenerator';
import memberData from '../src/testData/Cashflow/memberData';

let memberEmail: string;
let memberName: string;

test.describe('Members Tests @MembersFeature', () => {

    test.use({ storageState: 'auth/login.json' });

    test('EE-3093, EE-408, EE-413, EE-439 Verify add new member and accepting invitation from email successfully', async ({ pom }) => {
        memberEmail = "auto-member" + RandomDataGenerator.generateRandomFirstName().toLowerCase() + RandomDataGenerator.generateRandomNumber(5) + '@foodics.com';
        memberName = RandomDataGenerator.generateRandomFirstName() + ' ' +  RandomDataGenerator.generateRandomLastName();   

        await test.step('change language on Dashboard page', async () => {
            await pom.sidebarPage.switchPageLanguage();
        });

        await test.step('Verify dashboard is displayed and click on settings page', async () => {
            await pom.dashboardPage.verifyDashboardPageIsDisplayed();
            await pom.sidebarPage.navigateToSettings();
        });

        await test.step('Click on add new member button', async () => {
            await pom.settingsPage.navigateToMembersPage();
            await pom.teamPage.clickOnAddNewMemberButton();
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
            await pom.mailpitMailbox.clickOnFirstEmailInMailbox();
        });

        await test.step('Open email body and click on activate account button', async () => {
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
            await pom.activationMemberPage.clickOnCreateAccountButton
        });


    });
});


