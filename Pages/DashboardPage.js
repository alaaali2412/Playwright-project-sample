class DashboardPage {
    constructor(page) {
      this.page = page;
      this.greetingText = page.locator('xpath=//h2');
    }
  
    async getGreeting() {
      return this.greetingText.textContent();
    }
  }
  
  module.exports = DashboardPage;