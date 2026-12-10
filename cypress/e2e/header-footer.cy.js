describe('Home page: header and footer elements', () => {
  beforeEach(() => {
    // Basic auth credentials come from cypress.env.json / CYPRESS_* variables
    cy.env(['AUTH_USERNAME', 'AUTH_PASSWORD']).then(({ AUTH_USERNAME, AUTH_PASSWORD }) => {
      cy.visit('/', {
        auth: { username: AUTH_USERNAME, password: AUTH_PASSWORD },
      });
    });
  });

  context('Header', () => {
    beforeEach(() => {
      cy.get('header.header').as('header');
    });

    it('finds the logo link', () => {
      cy.get('@header')
        .find('a.header_logo')
        .should('be.visible')
        .and('have.attr', 'href', '/');
    });

    it('finds the "Home" button', () => {
      cy.get('@header')
        .find('.header_nav')
        .contains('a.header-link', 'Home')
        .should('be.visible')
        .and('have.attr', 'href', '/');
    });

    it('finds the "About" button', () => {
      cy.get('@header')
        .find('.header_nav')
        .contains('button.header-link', 'About')
        .should('be.visible')
        .and('be.enabled');
    });

    it('finds the "Contacts" button', () => {
      cy.get('@header')
        .find('.header_nav')
        .contains('button.header-link', 'Contacts')
        .should('be.visible')
        .and('be.enabled');
    });

    it('finds the "Guest log in" button', () => {
      cy.get('@header')
        .find('button.header-link.-guest')
        .should('be.visible')
        .and('be.enabled')
        .and('have.text', 'Guest log in');
    });

    it('finds the "Sign In" button', () => {
      cy.get('@header')
        .find('button.header_signin')
        .should('be.visible')
        .and('be.enabled')
        .and('have.text', 'Sign In');
    });
  });

  context('Footer', () => {
    const socialLinks = [
      { name: 'Facebook', icon: 'icon-facebook', href: 'facebook.com' },
      { name: 'Telegram', icon: 'icon-telegram', href: 't.me' },
      { name: 'YouTube', icon: 'icon-youtube', href: 'youtube.com' },
      { name: 'Instagram', icon: 'icon-instagram', href: 'instagram.com' },
      { name: 'LinkedIn', icon: 'icon-linkedin', href: 'linkedin.com' },
    ];

    beforeEach(() => {
      cy.get('#contactsSection').scrollIntoView().as('contacts');
    });

    it('finds all social links', () => {
      cy.get('@contacts')
        .find('.contacts_socials a.socials_link')
        .should('have.length', socialLinks.length)
        .each(($link) => {
          cy.wrap($link).should('be.visible').and('have.attr', 'target', '_blank');
        });
    });

    socialLinks.forEach(({ name, icon, href }) => {
      it(`finds the ${name} link`, () => {
        cy.get('@contacts')
          .find(`.socials_icon.${icon}`)
          .parent('a.socials_link')
          .should('be.visible')
          .and('have.attr', 'href')
          .and('include', href);
      });
    });

    it('finds the "ithillel.ua" link', () => {
      cy.get('@contacts')
        .contains('a.contacts_link', 'ithillel.ua')
        .should('be.visible')
        .and('have.attr', 'href', 'https://ithillel.ua');
    });

    it('finds the "support@ithillel.ua" link', () => {
      cy.get('@contacts')
        .contains('a.contacts_link', 'support@ithillel.ua')
        .should('be.visible')
        .and('have.attr', 'href')
        .and('match', /^mailto:/);
    });

    it('finds the footer logo', () => {
      cy.get('footer.footer')
        .scrollIntoView()
        .find('a.footer_logo')
        .should('be.visible');
    });
  });
});
