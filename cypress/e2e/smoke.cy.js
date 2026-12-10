describe('Smoke test', () => {
  it('opens home page', () => {
    cy.visit('https://example.cypress.io');
    cy.contains('h1', 'Kitchen Sink').should('be.visible');
  });
});
