Feature: Login Functionality

Scenario: Login with valid credentials
    Given I am on the login page
    When I login as "validUser"
    When I enter the OTP "12345"
    Then I should see a greeting with the name "Alveraa"

  Scenario: Login with invalid credentials
    Given I am on the login page
    When I login as "invalidUser"
    Then I should see an error message "These credentials do not match our records."