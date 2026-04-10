import { Locator, Page, expect } from '@playwright/test';
import { baseUrl } from '../../setup/setupTest';
import { ui, wait, assert } from '../../../utils/reusables';

export class LoginPage {
    readonly page: Page;
    readonly welcomeTextTitle: Locator
    readonly emailInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;
    readonly invalidCredentialsError: Locator;
    readonly errorLocator: Locator;
    readonly forgotPasswordLink: Locator;
    readonly loginWithPayButton: Locator;

    constructor(page: Page) {
        this.page = page
        this.emailInput = page.locator('input[data-testid="auth-input-email"]')
        this.passwordInput = page.locator('input[data-testid="auth-input-password"]');
        this.loginButton = page.getByTestId('auth-form-login').getByTestId('fdx-button');
        this.forgotPasswordLink = page.locator('a[data-testid="auth-link-forgot-password"]');
        this.errorLocator = page.locator('li.fdx-error-messages__list-item');
        this.loginWithPayButton = page.locator('button:has-text("Sign in with Pay"), button:has-text("تسجيل الدخول عبر Pay")');
    }

    async navigateToLoginPage() {
        for (let attempt = 0; attempt < 3; attempt++) {
            await ui.goToURL(this.page, baseUrl || '/');
            await wait.waitForNetworkIdle(this.page);
            if (!this.page.url().includes('about:blank')) break;
            await wait.waitForTimeout(this.page, 2);
        }
    }

    async verifyLoginPageIsDisplayed() {
        await assert.assertUrlIncluded(this.page, /.*login/);
    }

    async setEmail(email: string) {
        await ui.fillText(this.page, this.emailInput, email);
    }

    async setPassword(password: string) {
        await ui.fillText(this.page, this.passwordInput, password);
    }

    async clickOnLoginButton() {
        await assert.assertEnabledElement(this.loginButton);
        await ui.click(this.page, this.loginButton);
    }

    async loginWithCredentials(loginPage, email, password) {
        await loginPage.setEmail(email);
        await loginPage.setPassword(password);
        await loginPage.clickOnLoginButton();
    }

    async checkDimmedLoginButton() {
        await expect(this.loginButton).toBeDisabled();
    }

    async checkInvalidCredentialsError() {
        // Wait for the response to ensure the error message is displayed after the failed login attempt
        const [response] = await Promise.all([
            this.page.waitForResponse(res =>
                res.url().includes('/login') && res.status() === 401
            ),
            this.clickOnLoginButton(),
        ]);
        // Assert that the response status is 401 Unauthorized
        expect(response.status()).toBe(401);
        // Assert that the error message is displayed
        await assert.assertVisibleElement(this.errorLocator);
        await assert.assertUrlIncluded(this.page, /login/);
    }

    async verifyForgotPasswordLinkIsVisible() {
        await assert.assertVisibleElement(this.forgotPasswordLink);
    }

    async clickOnForgotPasswordLink() {
        await ui.click(this.page, this.forgotPasswordLink);
        await wait.waitForNetworkIdle(this.page);
    }

    async clickLoginWithPayButton() {
        await ui.click(this.page, this.loginWithPayButton);
        await wait.waitForNetworkIdle(this.page);
    }

    /// Save the current browser context's storage state to a file
    async saveStorageState() {
        await this.page.context().storageState({ path: 'auth/login.json' });
    }
}