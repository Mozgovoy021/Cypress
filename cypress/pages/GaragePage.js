class GaragePage {
  path = '/panel/garage';

  // Page elements
  get addCarButton() {
    return cy.contains('.panel-page_heading button', 'Add car');
  }

  get carItems() {
    return cy.get('.car-list .car-item');
  }

  get modal() {
    return cy.get('.modal-content');
  }

  // "Add a car" modal
  get brandSelect() {
    return this.modal.find('#addCarBrand');
  }

  get modelSelect() {
    return this.modal.find('#addCarModel');
  }

  get carMileageInput() {
    return this.modal.find('#addCarMileage');
  }

  // "Add an expense" modal
  get expenseMileageInput() {
    return this.modal.find('#addExpenseMileage');
  }

  get expenseLitersInput() {
    return this.modal.find('#addExpenseLiters');
  }

  get expenseTotalCostInput() {
    return this.modal.find('#addExpenseTotalCost');
  }

  get modalSubmitButton() {
    return this.modal.contains('.modal-footer button', 'Add');
  }

  carByName(name) {
    return cy.contains('.car-item', name);
  }

  // Actions
  visit() {
    cy.visitApp(this.path);
    return this;
  }

  addCar({ brand, model, mileage }) {
    this.addCarButton.click();
    this.brandSelect.select(brand);
    this.modelSelect.select(model);
    this.carMileageInput.type(mileage);
    this.modalSubmitButton.should('be.enabled').click();
    this.modal.should('not.exist');
    return this;
  }

  addFuelExpense(carName, { mileage, liters, totalCost }) {
    this.carByName(carName).contains('button', 'Add fuel expense').click();
    this.expenseMileageInput.clear();
    this.expenseMileageInput.type(mileage);
    this.expenseLitersInput.type(liters);
    this.expenseTotalCostInput.type(totalCost);
    this.modalSubmitButton.should('be.enabled').click();
    this.modal.should('not.exist');
    return this;
  }
}

export default new GaragePage();
