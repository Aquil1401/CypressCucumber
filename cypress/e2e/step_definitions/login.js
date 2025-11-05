import { Given, When, Then, Before } from "@badeball/cypress-cucumber-preprocessor";
import loginElements from "../../fixtures/elements/loginElements.json";
import loginTestData from "../../fixtures/testdata/loginTestData.json";

let user_name, password;

Before(() => {
  user_name = Cypress.env("USER_NAME");
  password = Cypress.env("PASSWORD");
});

Given("I open the login page", () => {
  // clear previous login to avoid redirect
  cy.clearCookies();
  cy.clearLocalStorage();
  cy.visit(`${Cypress.env("BASE_URL")}/web/index.php/auth/login`);
});

When("I enter valid credentials", () => {
  cy.get(loginElements.usernameField).type(user_name);
  cy.get(loginElements.passwordField).type(password);
  cy.get(loginElements.loginButton).click();
});

Then("I should see the dashboard", () => {
  cy.url().should("include", "/dashboard");
});

Given("I click on profile icon", () => {
  cy.get(".oxd-userdropdown-tab").click();
});

When("I click on logout", () => {
  cy.contains("Logout").click();
});

Then("I should be redirected to login page", () => {
  cy.url().should("include", "/auth/login");
});

When("I enter invalid credentials", () => {
  cy.get(loginElements.usernameField).type(loginTestData.invalidUser.username);
  cy.get(loginElements.passwordField).type(loginTestData.invalidUser.password);
  cy.get(loginElements.loginButton).click();
});

Then("I should see an error message", () => {
  cy.get(loginElements.invalidMessage)
    .should("be.visible")
    .and("contain", loginTestData.invalidUser.expectedMessage);
});
