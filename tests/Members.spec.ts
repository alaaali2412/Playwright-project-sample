import { test } from '../src/pages/setup/setupTest';
import { RandomDataGenerator } from '../src/utils/RandomDataGenerator';
import memberData from '../src/testData/Cashflow/memberData';
import userCredentials from '../src/testData/Cashflow/userCredentials';
import { PageObjectManager } from '../src/pages/pageObjectManager/PageObjectManager';
import { ensureLoggedIn } from '../src/utils/auth';

let memberEmail: string;
let memberName: string;
let memberStatus: string;
let memberRole: string;

//comman members steps

export const clickOnFilterButtonStep = async (pom: PageObjectManager) => {
    await test.step('Click on filter button', async () => {
        await pom.membersListingPage.clickOnFilterButton();
    });
};

export const filterMembersByStatusStep = async (pom: PageObjectManager,
    status: 'active' | 'inactive' | 'invited' | 'locked',
) => {
    await test.step(`Filter by ${status} status`, async () => {
        await pom.membersListingPage.selectMemberFilterStatusByText(status);
        await pom.membersListingPage.waitInvisibilityOfMemberSkeletonLoading();
    });
};

export const uncheckFilterMembersByStatusStep = async (pom: PageObjectManager,
    status: 'active' | 'inactive' | 'invited' | 'locked',
) => {
    await test.step(`Uncheck Filter by ${status} status`, async () => {
        await pom.membersListingPage.selectMemberFilterStatusByText(status);
        await pom.membersListingPage.waitInvisibilityOfMemberSkeletonLoading();
    });
};

export const clickOnFirstMemberRowWithStatusStep = async (pom: PageObjectManager,
    status: 'active' | 'inactive' | 'expired' | 'locked' | 'pending',
) => {
    await test.step(`Click on first member row with ${status} status`, async () => {
        await pom.membersListingPage.clickFirstMemberRowWithStatus(status);
    });
}

export const verifyMemberProfileButtonIsDisplayedStep = async (pom: PageObjectManager) => {
    await test.step('Verify view profile option appears in actions menu', async () => {
        await pom.membersListingPage.verifyMemberProfileButtonIsDisplayed();
        await pom.teamMenu.navigateToMembersPage();
    });
}

export const clickOnFirstMemberRowStep = async (pom: PageObjectManager) => {
    await test.step('Click on first member row', async () => {
        await pom.membersListingPage.clickOnFirstMemberRow();
    });
}

export const getFirstMemberRowDetailsStep = async (pom: PageObjectManager) => {
    await test.step('Get first member row details', async () => {
        memberName = await pom.membersListingPage.getFirstMemberRowNameValue();
        memberEmail = await pom.membersListingPage.getFirstMemberRowEmailValue();
        memberStatus = await pom.membersListingPage.getFirstMemberRowStatusBadgeValue();
        memberRole = await pom.membersListingPage.getFirstMemberRowRoleBadgeValue();
    });
}

test.describe('Members Tests @MembersFeature', () => {

    test.use({ storageState: 'auth/login.json' });

    test.beforeEach(async ({ pom }) => {
        await ensureLoggedIn(pom);
        await test.step('change language on Dashboard page', async () => {
            await pom.sidebarPage.switchPageLanguage();
        });
        await test.step('Verify Dashboard Page is Displayed', async () => {
            await pom.dashboardPage.verifyDashboardPageIsDisplayed();
        });
        await test.step('Save Storage State after successful login', async () => {
            await pom.loginPage.saveStorageState();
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
            await pom.addMemberPage.setNameInputField(memberName);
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

    test('EE-2411, Verify that view profile option appears for all members status', async ({ pom }) => {

        await clickOnFilterButtonStep(pom);
        await filterMembersByStatusStep(pom, 'invited');
        await clickOnFirstMemberRowWithStatusStep(pom, 'pending');
        await verifyMemberProfileButtonIsDisplayedStep(pom);
        await clickOnFirstMemberRowWithStatusStep(pom, 'expired');
        await verifyMemberProfileButtonIsDisplayedStep(pom);

        await clickOnFilterButtonStep(pom);
        await uncheckFilterMembersByStatusStep(pom, 'invited');

        await clickOnFilterButtonStep(pom);
        await filterMembersByStatusStep(pom, 'active');
        await clickOnFirstMemberRowWithStatusStep(pom, 'active');
        await verifyMemberProfileButtonIsDisplayedStep(pom);

        await clickOnFilterButtonStep(pom);
        await uncheckFilterMembersByStatusStep(pom, 'active');

        await clickOnFilterButtonStep(pom);
        await filterMembersByStatusStep(pom, 'inactive');
        await clickOnFirstMemberRowWithStatusStep(pom, 'inactive');
        await verifyMemberProfileButtonIsDisplayedStep(pom);

        await clickOnFilterButtonStep(pom);
        await uncheckFilterMembersByStatusStep(pom, 'inactive');

        await clickOnFilterButtonStep(pom);
        await filterMembersByStatusStep(pom, 'locked');
        await clickOnFirstMemberRowWithStatusStep(pom, 'locked');
        await verifyMemberProfileButtonIsDisplayedStep(pom);
    });

    test('EE-3680, EE-2413, EE-2414,  Verify profile data matches member listing data and allow role change ', async ({ pom }) => {

        await clickOnFilterButtonStep(pom);

        await filterMembersByStatusStep(pom, 'active');

        await getFirstMemberRowDetailsStep(pom);

        await clickOnFirstMemberRowStep(pom);

        await test.step('Verify that profile page is displayed', async () => {
            await pom.memberProfilePage.verifyMemberProfilePageIsDisplayed();
        });

        await test.step('Verify that profile name matches member name selected from members listing page', async () => {
            await pom.memberProfilePage.verifyThatProfileNameEquals(memberName);
        });

        await test.step('Verify that profile email matches member email selected from members listing page', async () => {
            await pom.memberProfilePage.verifyThatProfileEmailEquals(memberEmail);
        });

        await test.step('verify that member status matches status selected from member listing', async () => {
            await pom.memberProfilePage.verifyThatProfileStatusBadgeEquals(memberStatus);
        });

        await test.step('verify that member role matches role selected from member listing', async () => {
            await pom.memberProfilePage.verifyThatProfileRoleEquals(memberRole);
        });

        await test.step('Click on change role button and role list is displayed', async () => {
            await pom.memberProfilePage.clickOnChangeRoleButton();
            await pom.memberProfilePage.verifyRolesListIsDisplayed();
        });
    });

});