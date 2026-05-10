/// <reference types="cypress" />

describe('API testing with Cypress', () => {
  it('should create car via UI, validate it via API, create expense via API and validate it in UI', () => {
    const carMileage = 3000;
    const expenseMileage = 3500;

    cy.loginWithEnvUser();

    cy.intercept('POST', '/api/cars').as('createCar');

    cy.contains('button', 'Add car').click();

    cy.get('#addCarBrand').select('Fiat');
    cy.get('#addCarModel').select('Panda');
    cy.get('#addCarMileage').clear().type(`${carMileage}`);

    cy.get('app-add-car-modal')
      .contains('button', 'Add')
      .should('not.be.disabled')
      .click();

    cy.wait('@createCar').then((interception) => {
      expect(interception.response.statusCode).to.eq(201);

      const carId = interception.response.body.data.id;

      cy.request('/api/cars').then((response) => {
        expect(response.status).to.eq(200);

        const createdCar = response.body.data.find((car) => car.id === carId);

        expect(createdCar).to.exist;
        expect(createdCar.brand).to.eq('Fiat');
        expect(createdCar.model).to.eq('Panda');
        expect(createdCar.initialMileage).to.eq(carMileage);
      });

      cy.request({
        method: 'POST',
        url: '/api/expenses',
        body: {
          carId,
          reportedAt: '2026-05-10',
          mileage: expenseMileage,
          liters: 10,
          totalCost: 50
        }
      }).then((expenseResponse) => {
        expect(expenseResponse.status).to.eq(200);

        expect(expenseResponse.body.data.carId).to.eq(carId);
        expect(expenseResponse.body.data.mileage).to.eq(expenseMileage);
        expect(expenseResponse.body.data.liters).to.eq(10);
        expect(expenseResponse.body.data.totalCost).to.eq(50);
      });

      cy.visit(`/panel/expenses?carId=${carId}`);

      cy.contains(`${expenseMileage}`).should('be.visible');
      cy.contains('10L').should('be.visible');
      cy.contains('50.00 USD').should('be.visible');
    });
  });
});