import { Page } from '@playwright/test';

import { LoginPage } from '../app/loginPages/loginPage';
import { OtpPage } from '../app/loginPages/otpPage';
import { SidebarPage } from '../app/sidebarPage';
import { DashboardPage } from '../app/dashboardPage';
import { ForgotPasswordPage } from '../app/loginPages/forgotPasswordPage';

/**
 * Lazy page-object registry: pages are created on first access (`??=`).
 * Extend this class when you add new specs and page objects.
 */
export class PageObjectManager {
  private page: Page;

  private _loginPage?: LoginPage;
  private _otpPage?: OtpPage;
  private _sidebarPage?: SidebarPage;
  private _dashboardPage?: DashboardPage;
  private _forgotPasswordPage?: ForgotPasswordPage;

  constructor(page: Page) {
    this.page = page;
  }

  get loginPage() {
    return (this._loginPage ??= new LoginPage(this.page));
  }

  get otpPage() {
    return (this._otpPage ??= new OtpPage(this.page));
  }

  get sidebarPage() {
    return (this._sidebarPage ??= new SidebarPage(this.page));
  }

  get dashboardPage() {
    return (this._dashboardPage ??= new DashboardPage(this.page));
  }

  get forgotPasswordPage() {
    return (this._forgotPasswordPage ??= new ForgotPasswordPage(this.page));
  }
}
