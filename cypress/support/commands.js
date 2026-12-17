// Custom commands: https://on.cypress.io/custom-commands

// Masks sensitive input (e.g. passwords) in the Cypress command log.
// Usage: cy.get('#password').type('superSecret123', { sensitive: true })
Cypress.Commands.overwrite('type', (originalFn, element, text, options) => {
  if (options && options.sensitive) {
    // turn off original log
    options.log = false;
    // create our own log with masked message
    Cypress.log({
      $el: element,
      name: 'type',
      message: '*'.repeat(text.length),
    });
  }

  return originalFn(element, text, options);
});

// Visits a page of the app behind HTTP basic auth.
Cypress.Commands.add('visitApp', (url = '/') => {
  cy.visit(url, {
    auth: {
      username: Cypress.expose('basicAuthUser'),
      password: Cypress.expose('basicAuthPassword'),
    },
  });
});

// Logs in through the UI with the given credentials.
Cypress.Commands.add('login', (email, password) => {
  cy.visitApp('/');
  cy.contains('button', 'Sign In').click();
  cy.get('app-signin-modal').should('be.visible');
  cy.get('#signinEmail').type(email);
  cy.get('#signinPassword').type(password, { sensitive: true });
  cy.get('app-signin-modal').contains('button', 'Login').click();
  cy.url().should('include', '/panel/garage');
});
