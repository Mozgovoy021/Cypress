import garagePage from '../pages/GaragePage';
import expensesPage from '../pages/ExpensesPage';

describe('Car and expense via API', () => {
  const car = { brand: 'BMW', model: 'X5', mileage: 150 };
  const carName = `${car.brand} ${car.model}`;
  const expense = {
    reportedAt: new Date().toISOString().slice(0, 10),
    mileage: 300,
    liters: 25,
    totalCost: 120,
  };
  let carId;

  before(() => {
    cy.loginViaApi();
    cy.removeAllCars();
  });

  beforeEach(() => {
    cy.loginViaApi();
  });

  it('creates a car in UI and gets its id from the response', () => {
    cy.intercept('POST', '/api/cars').as('createCar');

    garagePage.visit();
    garagePage.addCar(car);

    cy.wait('@createCar').then(({ response }) => {
      expect(response.statusCode).to.eq(201);
      carId = response.body.data.id;
    });
  });

  it('returns the created car in the cars list', () => {
    cy.apiRequest({ url: '/api/cars' }).then(({ status, body }) => {
      expect(status).to.eq(200);

      const createdCar = body.data.find(({ id }) => id === carId);
      expect(createdCar).to.include({
        brand: car.brand,
        model: car.model,
        mileage: car.mileage,
        initialMileage: car.mileage,
      });
    });
  });

  it('creates an expense for the car via API', () => {
    cy.createExpense({ carId, ...expense }).then(({ status, body }) => {
      expect(status).to.eq(200);
      expect(body.status).to.eq('ok');
      expect(body.data.id).to.be.a('number');
      expect(body.data).to.include({ carId, ...expense });
    });
  });

  it('shows the created expense in UI', () => {
    const date = expense.reportedAt.split('-').reverse().join('.');

    garagePage.visit();
    garagePage
      .carByName(carName)
      .find('input[name="miles"]')
      .should('have.value', String(expense.mileage));

    expensesPage.visit();
    expensesPage.carSelectDropdown.should('contain.text', carName);
    expensesPage.expenseRows.should('have.length', 1);
    expensesPage.expenseCell(0, 0).should('have.text', date);
    expensesPage.expenseCell(0, 1).should('have.text', String(expense.mileage));
    expensesPage.expenseCell(0, 2).should('contain.text', expense.liters);
    expensesPage.expenseCell(0, 3).should('contain.text', expense.totalCost);
  });
});
