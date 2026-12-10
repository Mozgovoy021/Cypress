class ExpensesPage {
  path = '/panel/expenses';

  // Page elements
  get carSelectDropdown() {
    return cy.get('#carSelectDropdown');
  }

  get expenseRows() {
    return cy.get('table.expenses_table tbody tr');
  }

  // Columns: 0 - date, 1 - mileage, 2 - liters used, 3 - total cost
  expenseCell(rowIndex, columnIndex) {
    return this.expenseRows.eq(rowIndex).find('td').eq(columnIndex);
  }

  // Actions
  visit() {
    cy.visitApp(this.path);
    return this;
  }

  shouldBeOpened() {
    cy.location('pathname').should('eq', this.path);
    return this;
  }
}

export default new ExpensesPage();
