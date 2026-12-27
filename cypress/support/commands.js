const withBasicAuth = (callback) =>
  cy.env(['AUTH_USERNAME', 'AUTH_PASSWORD']).then(({ AUTH_USERNAME, AUTH_PASSWORD }) =>
    callback({ username: AUTH_USERNAME, password: AUTH_PASSWORD }),
  );

// cy.visit() with the basic auth credentials of the application
Cypress.Commands.add('visitApp', (path = '/') => withBasicAuth((auth) => cy.visit(path, { auth })));

// cy.request() with the basic auth credentials of the application
Cypress.Commands.add('apiRequest', (options) =>
  withBasicAuth((auth) => cy.request({ ...options, auth })),
);

// Signs in the user from the active config through the API (sets the session cookie)
Cypress.Commands.add('loginViaApi', () =>
  cy.env(['USER_EMAIL', 'USER_PASSWORD']).then(({ USER_EMAIL, USER_PASSWORD }) =>
    cy.apiRequest({
      method: 'POST',
      url: '/api/auth/signin',
      body: { email: USER_EMAIL, password: USER_PASSWORD, remember: false },
      log: false,
    }),
  ),
);

// Removes all cars of the signed-in user so every test starts with an empty garage
Cypress.Commands.add('removeAllCars', () =>
  cy.apiRequest({ url: '/api/cars' }).then(({ body }) => {
    body.data.forEach(({ id }) => cy.apiRequest({ method: 'DELETE', url: `/api/cars/${id}` }));
  }),
);

// Creates an expense through the API, body: { carId, reportedAt, mileage, liters, totalCost }
Cypress.Commands.add('createExpense', (expense) =>
  cy.apiRequest({ method: 'POST', url: '/api/expenses', body: expense }),
);
