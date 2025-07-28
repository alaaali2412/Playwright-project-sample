class LoginPage {
    constructor(page) {
      this.page = page;
      this.emailInput = page.locator("[name='email']");
      this.passwordInput = page.locator("[name='password']");
      this.loginButton =  page.locator("//div[@class='flex justify-end']").getByRole('button', { name: 'Sign In' });
      this.errorMessage = page.locator('.border-red');
      this.otpInput = page.locator('[inputmode="numeric"]');
    }
  
    async goto() {
      await this.page.goto('https://cashflow-console-stg-01.foodics.dev/');
    }
  
    async login(email, password) {
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
      }
  
      async enterOtp(code) {
        const otpInputs = this.otpInput;
        for (let i = 0; i < code.length; i++) {
          await otpInputs.nth(i).fill(code[i]);
        }
      }

      async getErrorMessage() {
        return await this.errorMessage.textContent();
      }
  }
  
  module.exports = LoginPage;
  