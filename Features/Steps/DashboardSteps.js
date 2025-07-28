const { Then } = require('@cucumber/cucumber');
const expect = require('@playwright/test').expect;
const DashboardPage = require('../../Pages/DashboardPage');

Then('I should see a greeting with the name {string}', async function (expectedName) {
  const dashboardPage = new DashboardPage(this.page);
  const greeting = await dashboardPage.getGreeting();

  expect(greeting).toContain(expectedName);
  expect(greeting).toMatch(new RegExp(`Good Morning,\\s*\\(?${expectedName}\\)?`, 'i')); // regex match
});