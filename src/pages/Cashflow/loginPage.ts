import { Locator, Page, expect, test } from '@playwright/test';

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
        this.loginButton = page.locator('(//button[@data-testid="fdx-button"])[2]');
        this.forgotPasswordLink = page.locator('a[data-testid="auth-link-forgot-password"]');
        this.errorLocator = page.locator('li.fdx-error-messages__list-item');
        this.loginWithPayButton = page.locator('(//button[@data-testid="fdx-button"])[1]');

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
        await this.page.waitForLoadState('networkidle');
    }

    async clickLoginWithPayButton() {
        await this.loginWithPayButton.click();
        await this.page.waitForLoadState('networkidle');
    }
}