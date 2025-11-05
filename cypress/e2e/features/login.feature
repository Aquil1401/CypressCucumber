Feature: Login Functionality

  Scenario: Successful login
    Given I open the login page
    When I enter valid credentials
    Then I should see the dashboard

  Scenario: Successful logout
    Given I click on profile icon
    When I click on logout
    Then I should see the login page

  Scenario: Unsuccessful login
    Given I open the login page
    When I enter invalid credentials
    Then I should see an error message
