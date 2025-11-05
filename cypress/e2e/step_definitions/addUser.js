import { Given, When, Then, Before } from "@badeball/cypress-cucumber-preprocessor";
import loginElements from '../../fixtures/elements/loginElements.json';
import loginTestData from '../../fixtures/testdata/loginTestData.json';
import '../../support/commands.js';

let user_name, password;

Before(() => {
    cy.login(Cypress.env("USER_NAME"), Cypress.env("PASSWORD"));

    // ✅ Wait until dashboard is fully loaded (not just redirected)
    cy.get("h6.oxd-text--h6", { timeout: 10000 })
        .should("contain.text", "Dashboard");
});

Given("I open the add user page"), () => {
    cy.visit("/web/index.php/admin/viewAdminModule");
};

When("I enter all details and click on save button"), () => {
    // Add code to enter user details and save
};

Then("I should be able to create a new user"), () => {
    // Add code to verify user creation
}
