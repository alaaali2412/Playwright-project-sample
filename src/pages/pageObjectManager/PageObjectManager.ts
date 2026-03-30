import { test as base, Page } from '@playwright/test';

import { LoginPage } from '../Cashflow/loginPages/loginPage';
import { OtpPage } from '../Cashflow/loginPages/otpPage';
import { SidebarPage } from '../Cashflow/sidebarPage';
import { DashboardPage } from '../Cashflow/dashboardPage';
import { ForgotPasswordPage } from '../Cashflow/loginPages/forgotPasswordPage';
import { CPLoginPage } from '../CustomerPortal/CPLoginPage';
import { CPOtpPage } from '../CustomerPortal/CPOtpPage';
import { SettingsSideBarMenu } from '../Cashflow/settingsPages/settingsSideBarMenu';
import { MembersListingPage } from '../Cashflow/settingsPages/Team/Members/membersListingPage';
import { ApprovalRulesPage } from '../Cashflow/settingsPages/ApprovalRules/approvalRulesPage';
import { BeneficiariesPage } from '../Cashflow/beneficiariesPages/beneficiariesPage';
import { ViewBeneficiaryPage } from '../Cashflow/beneficiariesPages/viewBeneificiaryPage';
import { PaymentDetailsPage } from '../Cashflow/paymentsPages/paymentDetailsPage';
import { MMSLoginPage } from '../MMS/mmsLoginPage';
import { MMSOtpPage } from '../MMS/mmsOtpPage';
import { MMSMerchantListingPage } from '../MMS/mmsMerchantListing';
import { MMSMerchantDetailsPage } from '../MMS/mmsMerchantDetails';
import { MMSMerchantUsersPage } from '../MMS/mmsMerchantUsersListing';
import { TempMailDropMailboxPage } from '../MailBox/tempMailDropMailbox';
import { CPResetPasswordPage } from '../CustomerPortal/CPResetPasswordPage';
import { AuthorizationSsoPage } from '../CustomerPortal/authorizationSSOPage';
import { CPMobileRegistrationPage } from '../CustomerPortal/CPMobileRegistrationPage';
import { RolesPage } from '../Cashflow/settingsPages/Team/Roles/rolesPage';
import { AddMemberPage } from '../Cashflow/settingsPages/Team/Members/addMemberPage';
import { MailpitMailbox } from '../MailBox/mailpitMailbox';
import { ActivationMemberPage } from '../Cashflow/settingsPages/Team/Members/activationMemberPage';
import { NonWhitelistedBusinessPage } from '../Cashflow/illustrationPages/nonWhitelistedBusinessPage';
import { PaymentsPage } from '../Cashflow/paymentsPages/payments';
import { pendingApprovalTab } from '../Cashflow/paymentsPages/pendingApprovalTab';
import { ScheduledTab } from '../Cashflow/paymentsPages/scheduledTab';
import { AccountCreatedPage } from '../Cashflow/illustrationPages/accountCreatedPage';
import { TeamMenu } from '../Cashflow/settingsPages/Team/teamMenu';
import {MemberProfilePage} from "../Cashflow/settingsPages/Team/Members/memberProfilePage";
import { AddNewRolePage } from '../Cashflow/settingsPages/Team/Roles/addNewRolePage';

//Page Object Manager manages all page objects with lazy initialization without unneeded upfront creation

export class PageObjectManager {
  private page: Page;

  private _loginPage?: LoginPage;
  private _otpPage?: OtpPage;
  private _sidebarPage?: SidebarPage;
  private _dashboardPage?: DashboardPage;
  private _settingsSideBarMenu?: SettingsSideBarMenu;
  private _forgotPasswordPage?: ForgotPasswordPage;
  private _cpLoginPage?: CPLoginPage;
  private _cpOtpPage?: CPOtpPage;
  private _membersListingPage?: MembersListingPage;
  private _approvalRulesPage?: ApprovalRulesPage;
  private _beneficiariesPage?: BeneficiariesPage;
  private _viewBeneficiaryPage?: ViewBeneficiaryPage;
  private _paymentDetailsPage?: PaymentDetailsPage;
  private _mmsLoginPage?: MMSLoginPage;
  private _mmsOtpPage?: MMSOtpPage;
  private _mmsMerchantListingPage?: MMSMerchantListingPage;
  private _mmsMerchantDetailsPage?: MMSMerchantDetailsPage;
  private _mmsMerchantUsersPage?: MMSMerchantUsersPage;
  private _tempMailDropMailboxPage?: TempMailDropMailboxPage;
  private _cpResetPasswordPage?: CPResetPasswordPage;
  private _authorizationSsoPage?: AuthorizationSsoPage;
  private _cpMobileRegistrationPage?: CPMobileRegistrationPage;
  private _rolesPage?: RolesPage;
  private _addMemberPage?: AddMemberPage;
  private _mailpitMailbox?: MailpitMailbox;
  private _activationMemberPage?: ActivationMemberPage;
  private _nonWhitelistedBusinessPage?: NonWhitelistedBusinessPage;
  private _paymentsPage?: PaymentsPage;
  private _pendingApprovalTab?: pendingApprovalTab;
  private _scheduledTab?: ScheduledTab;
  private _accountCreatedPage?: AccountCreatedPage;
  private _teamMenu?: TeamMenu;
  private _memberProfilePage?: MemberProfilePage;
  private _addNewRolePage?: AddNewRolePage;

  constructor(page: Page) {
    this.page = page;
  }

  //newtab control methods

  private resetPageObjects(): void {
    Object.keys(this).forEach((key) => {
      if (key.startsWith('_')) {
        // @ts-ignore
        this[key] = undefined;
      }
    });
  }

  async switchToNewTab(action: () => Promise<void>): Promise<void> {
    const newPagePromise = this.page.context().waitForEvent('page');
    await action();
    const newPage = await newPagePromise;
    await newPage.waitForLoadState('domcontentloaded');
    await newPage.bringToFront();
    this.page = newPage;
    this.resetPageObjects();
  }

  async closeCurrentTabAndSwitchBack(): Promise<void> {
    const pages = this.page.context().pages();
    if (pages.length <= 1) {
      throw new Error('No other tab to switch back to.');
    }
    await this.page.close();
    const previousPage = pages[pages.length - 2];
    await previousPage.bringToFront();
    this.page = previousPage;
    this.resetPageObjects();
  }

  //getters

  get loginPage() {
    return this._loginPage ??= new LoginPage(this.page);
  }

  get otpPage() {
    return this._otpPage ??= new OtpPage(this.page);
  }

  get sidebarPage() {
    return this._sidebarPage ??= new SidebarPage(this.page);
  }

  get dashboardPage() {
    return this._dashboardPage ??= new DashboardPage(this.page);
  }

  get settingsSideBarMenu() {
    return this._settingsSideBarMenu ??= new SettingsSideBarMenu(this.page);
  }

  get forgotPasswordPage() {
    return this._forgotPasswordPage ??= new ForgotPasswordPage(this.page);
  }

  get cpLoginPage() {
    return this._cpLoginPage ??= new CPLoginPage(this.page);
  }

  get cpOtpPage() {
    return this._cpOtpPage ??= new CPOtpPage(this.page);
  }

  get membersListingPage() {
    return this._membersListingPage ??= new MembersListingPage(this.page);
  }

  get approvalRulesPage() {
    return this._approvalRulesPage ??= new ApprovalRulesPage(this.page);
  }

  get beneficiariesPage() {
    return this._beneficiariesPage ??= new BeneficiariesPage(this.page);
  }

  get viewBeneficiaryPage() {
    return this._viewBeneficiaryPage ??= new ViewBeneficiaryPage(this.page);
  }

  get paymentDetailsPage() {
    return this._paymentDetailsPage ??= new PaymentDetailsPage(this.page);
  }

  get mmsLoginPage() {
    return this._mmsLoginPage ??= new MMSLoginPage(this.page);
  }

  get mmsOtpPage() {
    return this._mmsOtpPage ??= new MMSOtpPage(this.page);
  }

  get mmsMerchantListingPage() {
    return this._mmsMerchantListingPage ??= new MMSMerchantListingPage(this.page);
  }

  get mmsMerchantDetailsPage() {
    return this._mmsMerchantDetailsPage ??= new MMSMerchantDetailsPage(this.page);
  }

  get mmsMerchantUsersPage() {
    return this._mmsMerchantUsersPage ??= new MMSMerchantUsersPage(this.page);
  }

  get tempMailDropMailboxPage() {
    return this._tempMailDropMailboxPage ??= new TempMailDropMailboxPage(this.page);
  }

  get cpResetPasswordPage() {
    return this._cpResetPasswordPage ??= new CPResetPasswordPage(this.page);
  }

  get authorizationSsoPage() {
    return this._authorizationSsoPage ??= new AuthorizationSsoPage(this.page);
  }

  get cpMobileRegistrationPage() {
    return this._cpMobileRegistrationPage ??= new CPMobileRegistrationPage(this.page);
  }

  get rolesPage() {
    return this._rolesPage ??= new RolesPage(this.page);
  }

  get addMemberPage() {
    return this._addMemberPage ??= new AddMemberPage(this.page);
  }

  get mailpitMailbox() {
    return this._mailpitMailbox ??= new MailpitMailbox(this.page);
  }

  get activationMemberPage() {
    return this._activationMemberPage ??= new ActivationMemberPage(this.page);
  }

  get nonWhitelistedBusinessPage() {
    return this._nonWhitelistedBusinessPage ??= new NonWhitelistedBusinessPage(this.page);
  }

  get paymentsPage() {
    return this._paymentsPage ??= new PaymentsPage(this.page);
  }

  get pendingApprovalTab() {
    return this._pendingApprovalTab ??= new pendingApprovalTab(this.page);
  }

  get scheduledTab() {
    return this._scheduledTab ??= new ScheduledTab(this.page);
  }

  get accountCreatedPage() {
    return this._accountCreatedPage ??= new AccountCreatedPage(this.page);
  }

  get teamMenu() {
    return this._teamMenu ??= new TeamMenu(this.page);
  }

  get memberProfilePage() {
    return this._memberProfilePage ??= new MemberProfilePage(this.page);
  }

  get addNewRolePage() {
    return this._addNewRolePage ??= new AddNewRolePage(this.page);
  }
}
type TestFixtures = {
  pom: PageObjectManager;
};

export const test = base.extend<TestFixtures>({
  pom: async ({ page }, use) => {
    await use(new PageObjectManager(page));
  }
});

export const expect = test.expect;