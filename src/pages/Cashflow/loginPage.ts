import { Locator, Page, expect } from '@playwright/test';
import { CPLoginPage } from '../CustomerPortal/CPLoginPage';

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
        this.welcomeTextTitle = page.getByText('Your all-in-one platform for seamless financial management and business growth')
        this.emailInput = page.locator('input[data-testid="auth-input-email"]')
        this.passwordInput = page.locator('input[data-testid="auth-input-password"]');
        this.loginButton = page.locator('button', { hasText: /^Sign In$/ });
        this.forgotPasswordLink = page.locator('a[data-testid="auth-link-forgot-password"]');
        this.errorLocator = this.page.locator('li:has-text("These credentials do not match our records.")');
        this.loginWithPayButton = page.locator('button', { hasText: 'Sign in with Pay' });


    }

    async navigateToLoginPage() {
        await this.page.goto('/');
    }

    async verifyLoginPageIsDisplayed() {
        await this.welcomeTextTitle.waitFor({ state: 'visible' });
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

    async checkDimmedLoginButton() {
        await expect(this.loginButton).toBeDisabled();
    }

    async checkInvalidCredentialsError() {
        const [response] = await Promise.all([
            this.page.waitForResponse(res =>
                res.url().includes('/login') && res.status() === 401
            ),
            this.clickOnLoginButton(),
        ]);
        expect(response.status()).toBe(401);
        await expect(this.errorLocator).toBeVisible({ timeout: 10000 });
        await expect(this.page).toHaveURL(/login/);
    }

    async verifyForgotPasswordLinkIsVisible() {
        await expect(this.forgotPasswordLink).toBeVisible();
    }

    async clickOnForgotPasswordLink() {
        await this.forgotPasswordLink.click();
    }

    async clickLoginWithPayButton() {
        await this.loginWithPayButton.click();
        await this.page.waitForLoadState('networkidle');
    }
}