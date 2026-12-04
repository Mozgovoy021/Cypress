describe('Smoke test', () => {
  it('opens home page', () => {
    cy.visit('/');
    cy.contains('h1', 'Kitchen Sink').should('be.visible');
  });
});
