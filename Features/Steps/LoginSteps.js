const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const LoginPage = require('../../Pages/LoginPage');
const testData = require('../TestData/loginData.json');

let loginPage;

Given('I am on the login page', async function () {
  loginPage = new LoginPage(this.page);
  await loginPage.goto();
});

When('I login as {string}', async function (userKey) {
  const user = testData[userKey];
  if (!user) throw new Error(`No user found for key: ${userKey}`);
  await loginPage.login(user.email, user.password);
});

When('I enter the OTP {string}', async function (otp) {
  await loginPage.enterOtp(otp);
});

Then('I should see an error message {string}', async function (expectedMessage) {
  const actual = await loginPage.getErrorMessage();
  expect(actual).toContain(expectedMessage);
});
