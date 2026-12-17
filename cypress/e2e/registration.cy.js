const ERROR_COLOR = 'rgb(220, 53, 69)';

const MESSAGES = {
  nameRequired: 'Name required',
  nameInvalid: 'Name is invalid',
  nameLength: 'Name has to be from 2 to 20 characters long',
  lastNameRequired: 'Last name required',
  lastNameInvalid: 'Last name is invalid',
  lastNameLength: 'Last name has to be from 2 to 20 characters long',
  emailRequired: 'Email required',
  emailIncorrect: 'Email is incorrect',
  passwordRequired: 'Password required',
  passwordInvalid:
    'Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter',
  repeatPasswordRequired: 'Re-enter password required',
  passwordsDoNotMatch: 'Passwords do not match',
};

const VALID_PASSWORD = 'Qwerty123';

// Unique email with a prefix to avoid collisions between test runs
const uniqueEmail = () => `aqa_mozgovoy_${Date.now()}@test.com`;

const field = {
  name: () => cy.get('#signupName'),
  lastName: () => cy.get('#signupLastName'),
  email: () => cy.get('#signupEmail'),
  password: () => cy.get('#signupPassword'),
  repeatPassword: () => cy.get('#signupRepeatPassword'),
};

const registerButton = () => cy.get('app-signup-modal').contains('button', 'Register');

const fillAndBlur = (getField, value, options = {}) => {
  getField().clear();
  if (value !== '') {
    getField().type(value, options);
  }
  getField().blur();
};

const triggerRequired = (getField) => {
  getField().focus().blur();
};

const shouldHaveError = (getField, message) => {
  getField().should('have.class', 'is-invalid').and('have.css', 'border-color', ERROR_COLOR);
  getField()
    .parent()
    .find('.invalid-feedback')
    .should('be.visible')
    .and('contain.text', message);
};

const shouldBeValid = (getField) => {
  getField().should('not.have.class', 'is-invalid');
  getField().parent().find('.invalid-feedback').should('not.exist');
};

describe('Registration', () => {
  beforeEach(() => {
    cy.visitApp('/');
    cy.contains('button', 'Sign up').click();
    cy.get('app-signup-modal').should('be.visible');
  });

  describe('Name field', () => {
    it('shows error when empty', () => {
      triggerRequired(field.name);
      shouldHaveError(field.name, MESSAGES.nameRequired);
    });

    it('shows error for non-English letters', () => {
      fillAndBlur(field.name, 'Іван');
      shouldHaveError(field.name, MESSAGES.nameInvalid);
    });

    it('shows error for digits and symbols', () => {
      fillAndBlur(field.name, 'John1!');
      shouldHaveError(field.name, MESSAGES.nameInvalid);
    });

    it('shows error for too short value (1 char)', () => {
      fillAndBlur(field.name, 'J');
      shouldHaveError(field.name, MESSAGES.nameLength);
    });

    it('shows error for too long value (21 chars)', () => {
      fillAndBlur(field.name, 'J'.repeat(21));
      shouldHaveError(field.name, MESSAGES.nameLength);
    });

    it('accepts boundary lengths (2 and 20 chars)', () => {
      fillAndBlur(field.name, 'Jo');
      shouldBeValid(field.name);
      fillAndBlur(field.name, 'J'.repeat(20));
      shouldBeValid(field.name);
    });
  });

  describe('Last name field', () => {
    it('shows error when empty', () => {
      triggerRequired(field.lastName);
      shouldHaveError(field.lastName, MESSAGES.lastNameRequired);
    });

    it('shows error for non-English letters', () => {
      fillAndBlur(field.lastName, 'Петренко');
      shouldHaveError(field.lastName, MESSAGES.lastNameInvalid);
    });

    it('shows error for digits and symbols', () => {
      fillAndBlur(field.lastName, 'Doe1!');
      shouldHaveError(field.lastName, MESSAGES.lastNameInvalid);
    });

    it('shows error for too short value (1 char)', () => {
      fillAndBlur(field.lastName, 'D');
      shouldHaveError(field.lastName, MESSAGES.lastNameLength);
    });

    it('shows error for too long value (21 chars)', () => {
      fillAndBlur(field.lastName, 'D'.repeat(21));
      shouldHaveError(field.lastName, MESSAGES.lastNameLength);
    });

    it('accepts boundary lengths (2 and 20 chars)', () => {
      fillAndBlur(field.lastName, 'Do');
      shouldBeValid(field.lastName);
      fillAndBlur(field.lastName, 'D'.repeat(20));
      shouldBeValid(field.lastName);
    });
  });

  describe('Email field', () => {
    it('shows error when empty', () => {
      triggerRequired(field.email);
      shouldHaveError(field.email, MESSAGES.emailRequired);
    });

    ['plainaddress', 'user@', '@test.com', 'user@test', 'user test@test.com'].forEach((email) => {
      it(`shows error for incorrect email "${email}"`, () => {
        fillAndBlur(field.email, email);
        shouldHaveError(field.email, MESSAGES.emailIncorrect);
      });
    });

    it('accepts a correct email', () => {
      fillAndBlur(field.email, 'user@test.com');
      shouldBeValid(field.email);
    });
  });

  describe('Password field', () => {
    it('shows error when empty', () => {
      triggerRequired(field.password);
      shouldHaveError(field.password, MESSAGES.passwordRequired);
    });

    [
      { title: 'too short (7 chars)', value: 'Qwert12' },
      { title: 'too long (16 chars)', value: 'Qwerty1234567890' },
      { title: 'without digit', value: 'Qwertyuiop' },
      { title: 'without capital letter', value: 'qwerty123' },
      { title: 'without small letter', value: 'QWERTY123' },
    ].forEach(({ title, value }) => {
      it(`shows error for password ${title}`, () => {
        fillAndBlur(field.password, value, { sensitive: true });
        shouldHaveError(field.password, MESSAGES.passwordInvalid);
      });
    });

    it('accepts boundary lengths (8 and 15 chars)', () => {
      fillAndBlur(field.password, 'Qwerty12', { sensitive: true });
      shouldBeValid(field.password);
      fillAndBlur(field.password, 'Qwerty123456789', { sensitive: true });
      shouldBeValid(field.password);
    });
  });

  describe('Re-enter password field', () => {
    it('shows error when empty', () => {
      fillAndBlur(field.password, VALID_PASSWORD, { sensitive: true });
      triggerRequired(field.repeatPassword);
      shouldHaveError(field.repeatPassword, MESSAGES.repeatPasswordRequired);
    });

    it('shows error when passwords do not match', () => {
      fillAndBlur(field.password, VALID_PASSWORD, { sensitive: true });
      fillAndBlur(field.repeatPassword, 'Qwerty1234', { sensitive: true });
      shouldHaveError(field.repeatPassword, MESSAGES.passwordsDoNotMatch);
    });

    it('accepts matching password', () => {
      fillAndBlur(field.password, VALID_PASSWORD, { sensitive: true });
      fillAndBlur(field.repeatPassword, VALID_PASSWORD, { sensitive: true });
      shouldBeValid(field.repeatPassword);
    });
  });

  describe('Register button', () => {
    it('is disabled when the form is empty', () => {
      registerButton().should('be.disabled');
    });

    it('is disabled when any field is invalid', () => {
      fillAndBlur(field.name, 'John');
      fillAndBlur(field.lastName, 'Doe');
      fillAndBlur(field.email, 'invalid-email');
      fillAndBlur(field.password, VALID_PASSWORD, { sensitive: true });
      fillAndBlur(field.repeatPassword, VALID_PASSWORD, { sensitive: true });
      registerButton().should('be.disabled');
    });
  });

  describe('Successful registration and login', () => {
    const user = {
      name: 'John',
      lastName: 'Doe',
      email: uniqueEmail(),
      password: VALID_PASSWORD,
    };

    it('registers a new user with valid data', () => {
      fillAndBlur(field.name, user.name);
      fillAndBlur(field.lastName, user.lastName);
      fillAndBlur(field.email, user.email);
      fillAndBlur(field.password, user.password, { sensitive: true });
      fillAndBlur(field.repeatPassword, user.password, { sensitive: true });

      registerButton().should('be.enabled').click();

      cy.url().should('include', '/panel/garage');
      cy.contains('Registration complete').should('be.visible');
    });

    it('logs in the created user via custom login() command', () => {
      cy.clearAllCookies();
      cy.login(user.email, user.password);
      cy.contains('h1', 'Garage').should('be.visible');
    });
  });
});
