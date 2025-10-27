import { Locator, Page, expect } from '@playwright/test';

export class LoginPage {

    readonly page: Page;
    readonly welcomeTextTitle: Locator
    readonly emailInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;

    constructor(page: Page) {
        this.page = page
        this.welcomeTextTitle = page.locator('h2')
        this.emailInput = page.locator('input[name="email"]')
        this.passwordInput = page.locator('input[name="password"]')
        this.loginButton = page.getByTestId('formBoxBody').getByTestId('fdx-button')
    }

    async navigateToLoginPage() {
        await this.page.goto('/');
    }

    async verifyLoginPageIsDisplayed() {
        await this.welcomeTextTitle.waitFor({ state: 'visible'});
        await expect(this.welcomeTextTitle).toContainText('Your all-in-one platform for seamless financial management and business growth');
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

}