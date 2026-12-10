import garagePage from '../pages/GaragePage';
import expensesPage from '../pages/ExpensesPage';

describe('Garage and fuel expenses', () => {
  const car = { brand: 'Audi', model: 'TT', mileage: 100 };
  const carName = `${car.brand} ${car.model}`;
  const expense = { mileage: 250, liters: 20, totalCost: 100 };

  beforeEach(() => {
    cy.loginViaApi();
    cy.removeAllCars();
    garagePage.visit();
  });

  it('adds a car in the garage', () => {
    garagePage.addCar(car);

    garagePage.carItems.should('have.length', 1);
    garagePage.carByName(carName).should('be.visible');
    garagePage
      .carByName(carName)
      .find('input[name="miles"]')
      .should('have.value', String(car.mileage));
  });

  it('adds a fuel expense to the created car', () => {
    garagePage.addCar(car);
    garagePage.addFuelExpense(carName, expense);

    expensesPage.shouldBeOpened();
    expensesPage.carSelectDropdown.should('contain.text', carName);
    expensesPage.expenseRows.should('have.length', 1);
    expensesPage.expenseCell(0, 1).should('contain.text', expense.mileage);
    expensesPage.expenseCell(0, 2).should('contain.text', expense.liters);
    expensesPage.expenseCell(0, 3).should('contain.text', expense.totalCost);
  });
});
