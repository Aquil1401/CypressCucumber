Feature: Add New User

    Scenario: New User Created Successfully
        Given I open the add user page
        When I enter all details and click on save button
        Then I should be able to create a new user

    Scenario: New User Can't Be Created
        Given I open the add user page
        When I enter all details and clicking on cancel button
        Then I should redirect to the dashboard page and user can't be Created 