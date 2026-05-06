/// <reference types="cypress" />

describe('Garage tests', () => {
  beforeEach(() => {
    cy.loginWithEnvUser();
  });

  it('should add a car to garage', () => {
    cy.contains('button', 'Add car').click();

    cy.get('#addCarBrand').select('Audi');
    cy.get('#addCarModel').select('TT');
    cy.get('#addCarMileage').clear().type(`${Date.now()}`.slice(-4));

    cy.get('app-add-car-modal')
      .contains('button', 'Add')
      .should('not.be.disabled')
      .click();

    cy.contains('Audi TT', { timeout: 10000 }).should('exist');
  });
});