import loginElements from '../fixtures/elements/loginElements.json';

Cypress.Commands.add('login', (user_name, password) => {
    cy.visit(Cypress.env('BASE_URL'));
    cy.get(loginElements.usernameField).type(user_name);
    cy.get(loginElements.passwordField).type(password);
    cy.get(loginElements.loginButton).click();
});