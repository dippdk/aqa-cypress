/// <reference types="cypress" />

describe('Fuel expenses tests', () => {
  beforeEach(() => {
    cy.loginWithEnvUser();
  });

  it('should add fuel expense for created car', () => {
    cy.contains('button', 'Add car').click();

    cy.get('#addCarBrand').select('Audi');
    cy.get('#addCarModel').select('TT');
    cy.get('#addCarMileage').clear().type('1');

    cy.get('app-add-car-modal')
      .contains('button', 'Add')
      .should('not.be.disabled')
      .click();

    cy.contains('button', 'Add fuel expense', { timeout: 10000 })
      .should('be.visible')
      .click();

    cy.get('#addExpenseMileage').clear().type('20');
    cy.get('#addExpenseLiters').clear().type('10');
    cy.get('#addExpenseTotalCost').clear().type('50');

    cy.get('app-add-expense-modal')
      .contains('button', 'Add')
      .should('not.be.disabled')
      .click();

    cy.url().should('include', '/panel/expenses');
  });
});