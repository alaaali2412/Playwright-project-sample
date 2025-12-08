import { Locator, Page, expect, test } from '@playwright/test';
import { getFirstExistingLocator } from "../../helpers/locatorHelper";
 
export class LoginPage {
    readonly page: Page;
    readonly welcomeTextTitle: Locator
    readonly emailInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;
    readonly invalidCredentialsError: Locator;
    readonly errorLocator: Locator;
    readonly forgotPasswordLink: Locator;
    loginWithPayButton: Locator;
    readonly loginWithPayButton1: Locator;
    readonly loginWithPayButton2: Locator;

    constructor(page: Page) {
        this.page = page
        this.emailInput = page.locator('input[data-testid="auth-input-email"]')
        this.passwordInput = page.locator('input[data-testid="auth-input-password"]');
        this.loginButton = page.getByTestId('auth-form-login').getByTestId('fdx-button');
        this.forgotPasswordLink = page.locator('a[data-testid="auth-link-forgot-password"]');
        this.errorLocator = page.locator('li.fdx-error-messages__list-item');
        this.loginWithPayButton1 = page.getByRole('button', { name: 'Sign in with Pay' });
        this.loginWithPayButton2 = page.getByRole('button', { name: 'تسجيل الدخول عبر فودكس Pay' })
    }

    async navigateAndVerifyLoginPage() {
        await test.step('Navigate and verify Login Page URL', async () => {
            await this.page.goto('/');
            await this.page.waitForLoadState('networkidle');
            await this.verifyLoginPageIsDisplayed();
        });
    }

    async verifyLoginPageIsDisplayed() {
        await expect(this.page).toHaveURL(/.*login/);
    }

    async setEmail(email: string) {
        await this.emailInput.fill(email);
    }

    async setPassword(password: string) {
        await this.passwordInput.fill(password);
    }

    async clickOnLoginButton() {
        await this.loginButton.click();
    }

    loginWithCredentials = async (loginPage, email, password) => {
        await loginPage.setEmail(email);
        await loginPage.setPassword(password);
        await loginPage.clickOnLoginButton();
    };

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
        await expect(this.errorLocator).toBeVisible({ timeout: 10000 });
        await expect(this.page).toHaveURL(/login/);
    }

    async verifyForgotPasswordLinkIsVisible() {
        await expect(this.forgotPasswordLink).toBeVisible();
    }

    async clickOnForgotPasswordLink() {
        await this.forgotPasswordLink.click();
        await this.page.waitForLoadState('networkidle');
    }

    async clickLoginWithPayButton() {
        this.loginWithPayButton = await getFirstExistingLocator(this.loginWithPayButton1, this.loginWithPayButton2);
        await this.loginWithPayButton.click();
        await this.page.waitForLoadState('networkidle');
    }

}