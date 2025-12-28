import { Locator, Page } from '@playwright/test';
import { BasePage } from '../../utils/Web/BasePage';
import { ui, wait, assert } from '../../utils/reusables';

export class MMSLoginPage extends BasePage{
    readonly emailInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;
    readonly mmsBaseUrl: string;

    constructor(page: Page) {
       super(page);
        this.emailInput = page.getByTestId('emailInput');
        this.passwordInput = page.locator('input[data-testid="passwordInput"]');
        this.loginButton = page.getByTestId('submitButton').first();

        this.mmsBaseUrl = process.env.PAY_MMS_BASE_URL || '';
        if (!this.mmsBaseUrl) {
            throw new Error('PAY_MMS_BASE_URL environment variable is not set');
        }
    }

    async navigateToLoginPage() {
        await ui.goToURL(this.page, this.mmsBaseUrl);
    }

    async setEmail(email: string) {
        await ui.fillText(this.page,this.emailInput, email);
    }

    async setPassword(password: string) {
        await ui.fillText(this.page,this.passwordInput, password);
    }

    async clickOnLoginButton() {
        await ui.click(this.page,this.loginButton);
    }
}